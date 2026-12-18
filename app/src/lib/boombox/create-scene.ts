import { Clock, Mesh, PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { buildBoombox } from "./build-boombox";
import { createDoodleKit } from "./doodle-kit";
import type { DialState } from "./label-textures";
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
  let genre = "";
  const redrawLabels = () => {
    boombox.drawDial(dial);
    boombox.drawDisc(genre);
  };
  redrawLabels();
  document.fonts.load(`110px ${fonts.display}`).then(redrawLabels, () => undefined);

  const state = { colourTarget: 0, playing: false };

  function resize() {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    const halfFov = Math.tan(((FOV / 2) * Math.PI) / 180);
    camera.position.set(0, 0.25, Math.max(2.9 / halfFov, 3.7 / (halfFov * camera.aspect)));
    camera.lookAt(0, 0.25, 0);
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
    if (state.playing) {
      boombox.disc.rotation.z -= delta * (reducedMotion ? 0.6 : 2.6);
      const beat = reducedMotion ? 0 : Math.max(0, Math.sin(time * 9.4)) * 0.08;
      boombox.cones.forEach((cone) => (cone.position.z = beat));
    }
    boombox.antenna.rotation.z = -0.88 + (reducedMotion ? 0 : Math.sin(time * 1.3) * 0.03);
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
    setPlaying(playing: boolean) { state.playing = playing; },
    setDial(next: DialState) { dial = next; boombox.drawDial(dial); },
    setGenre(next: string) { genre = next; boombox.drawDisc(genre); },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      spin.detach();
      scene.traverse((object) => { if (object instanceof Mesh) object.geometry.dispose(); });
      boombox.textures.forEach((texture) => texture.dispose());
      kit.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
