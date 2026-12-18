import { Clock, Mesh, PerspectiveCamera, Scene, ShaderMaterial, WebGLRenderer } from "three";
import { buildBoombox } from "./build-boombox";
import { createDoodleKit } from "./doodle-kit";
import type { Pulse } from "../radio/beat";
import type { DialState } from "./label-textures";
import { palette } from "./palette";
import { KEY_REST_Y } from "./parts/top-keys";
import { attachSpinControl } from "./spin-control";

export type BoomboxScene = ReturnType<typeof createBoomboxScene>;

const FOV = 28;
const REST_YAW = -0.32;

function cssFont(variable: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}

/** Mounts the boombox into `container` and returns the handles the page uses to drive it. */
export function createBoomboxScene(container: HTMLElement) {
  const fonts = { display: cssFont("--font-bagel", "sans-serif"), body: cssFont("--font-bricolage", "sans-serif") };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  renderer.domElement.style.display = "block";

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);
  const kit = createDoodleKit();
  kit.shared.uPixelRatio.value = renderer.getPixelRatio();
  const boombox = buildBoombox(kit, fonts);
  scene.add(boombox.root);
  const spin = attachSpinControl(renderer.domElement, boombox.root, REST_YAW);

  let dial: DialState = { stations: [], needle: 90.7 };
  const redrawLabels = () => {
    boombox.drawDial(dial);
    boombox.drawDisc();
  };
  redrawLabels();
  document.fonts.load(`700 30px ${fonts.body}`).then(redrawLabels, () => undefined);

  const state = { colourTarget: 0, playing: false, level: 0, kick: 0 };
  let pulseSource: (() => Pulse) | null = null;
  let heartPressedAt = -Infinity;

  function resize() {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    const halfFov = Math.tan(((FOV / 2) * Math.PI) / 180);
    const distance = Math.max(2.3 / halfFov, 3.65 / (halfFov * camera.aspect));
    // A little above the boombox, so the keys on top and the shadow underneath both show.
    camera.position.set(0.15, 0.5 + distance * 0.22, distance);
    camera.lookAt(0.3, 0.45, 0);
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  const clock = new Clock();
  let frame = 0;
  function tick() {
    frame = requestAnimationFrame(tick);
    const delta = Math.min(clock.getDelta(), 0.1);
    const time = clock.elapsedTime;
    const colour = kit.shared.uColourIn;
    colour.value += Math.sign(state.colourTarget - colour.value) * Math.min(Math.abs(state.colourTarget - colour.value), delta * 0.9);
    if (!reducedMotion) kit.shared.uSeed.value = (Math.floor(time / 0.14) % 6) * 1.7;
    if (state.playing) boombox.disc.rotation.z -= delta * (reducedMotion ? 0.6 : 2.6);
    const heard = state.playing && pulseSource && !reducedMotion ? pulseSource() : { level: 0, kick: 0 };
    state.level += (Math.min(1, heard.level * 1.6) - state.level) * Math.min(1, delta * 14);
    state.kick = heard.kick;
    // The boom: cones punch out and the speakers swell on each kick, the whole boombox swells a touch.
    boombox.cones.forEach((cone) => (cone.position.z = state.level * 0.07 + state.kick * 0.2));
    boombox.speakers.forEach((speaker) => speaker.scale.setScalar(1 + state.kick * 0.07));
    boombox.root.scale.set(1 + state.kick * 0.012, 1 + state.kick * 0.02, 1 + state.kick * 0.012);
    const playKey = boombox.keys.play;
    const keyTarget = KEY_REST_Y - (state.playing ? 0.07 : 0);
    playKey.position.y += (keyTarget - playKey.position.y) * Math.min(1, delta * 18);
    const heartKey = boombox.keys.favourite;
    const heartTarget = KEY_REST_Y - (time - heartPressedAt < 0.22 ? 0.07 : 0);
    heartKey.position.y += (heartTarget - heartKey.position.y) * Math.min(1, delta * 18);
    boombox.antenna.rotation.z = -0.88 + (reducedMotion ? 0 : Math.sin(time * 1.3) * 0.03 + state.kick * 0.06);
    spin.update(delta);
    renderer.render(scene, camera);
  }
  tick();

  return {
    /** `instant` skips the marker fill, for first paint or when nothing should animate. */
    setColourIn(amount: number, instant = false) {
      state.colourTarget = Math.min(1, Math.max(0, amount));
      if (instant) kit.shared.uColourIn.value = state.colourTarget;
    },
    setPlaying(playing: boolean) {
      state.playing = playing;
      (boombox.light.material as ShaderMaterial).uniforms.uTint.value = playing ? palette.tangerine : palette.ink;
    },
    setDial(next: DialState) {
      dial = next;
      boombox.drawDial(dial);
      boombox.tuningKnob.rotation.y = -((dial.needle - 88) / 20) * Math.PI * 3;
    },
    pressHeart() {
      heartPressedAt = clock.elapsedTime;
    },
    setPulseSource(source: (() => Pulse) | null) {
      pulseSource = source;
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      spin.detach();
      scene.traverse((object) => { if (object instanceof Mesh) object.geometry.dispose(); });
      boombox.textures.forEach((texture) => texture.dispose());
      boombox.extraMaterials.forEach((material) => material.dispose());
      kit.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
