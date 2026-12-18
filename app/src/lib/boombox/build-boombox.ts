import { Group, Mesh, MeshBasicMaterial, PlaneGeometry } from "three";
import { createShadowTexture } from "./detail-textures";
import type { DoodleKit } from "./doodle-kit";
import { buildCase, CASE } from "./parts/case";
import { buildFrontPanel, type PanelFonts } from "./parts/front-panel";
import { buildHandleAndAntenna } from "./parts/handle-and-antenna";
import { buildSpeakers } from "./parts/speakers";
import { buildTopKeys } from "./parts/top-keys";

export type Boombox = ReturnType<typeof buildBoombox>;

function buildShadow() {
  const texture = createShadowTexture();
  const material = new MeshBasicMaterial({ map: texture, transparent: true, opacity: 0.55, depthWrite: false });
  const shadow = new Mesh(new PlaneGeometry(7, 2.8), material);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0.25, -CASE.height / 2 - 0.14, 0.1);
  return { shadow, texture, material };
}

// Puts every part together and hands back the pieces that move.
export function buildBoombox(kit: DoodleKit, fonts: PanelFonts) {
  const root = new Group();
  const caseParts = buildCase(kit);
  const speakers = buildSpeakers(kit);
  const top = buildHandleAndAntenna(kit);
  const keys = buildTopKeys(kit);
  const panel = buildFrontPanel(kit, fonts);
  const { shadow, texture: shadowTexture, material: shadowMaterial } = buildShadow();
  root.add(caseParts.group, speakers.group, top.group, keys.group, panel.group, shadow);

  return {
    root,
    disc: panel.disc,
    cones: speakers.cones,
    speakers: speakers.speakers,
    antenna: top.antenna,
    keys: keys.keys,
    light: caseParts.light,
    tuningKnob: caseParts.tuningKnob,
    drawDial: panel.drawDial,
    drawDisc: panel.drawDisc,
    textures: [...panel.textures, ...keys.textures, shadowTexture],
    extraMaterials: [shadowMaterial],
  };
}
