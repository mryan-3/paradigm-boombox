import { Group } from "three";
import type { DoodleKit } from "./doodle-kit";
import { buildCase } from "./parts/case";
import { buildFrontPanel, type PanelFonts } from "./parts/front-panel";
import { buildHandleAndAntenna } from "./parts/handle-and-antenna";
import { buildSpeakers } from "./parts/speakers";

export type Boombox = ReturnType<typeof buildBoombox>;

/** Puts every part together and hands back the pieces that move. */
export function buildBoombox(kit: DoodleKit, fonts: PanelFonts) {
  const root = new Group();
  const caseParts = buildCase(kit);
  const speakers = buildSpeakers(kit);
  const top = buildHandleAndAntenna(kit);
  const panel = buildFrontPanel(kit, fonts);
  root.add(caseParts.group, speakers.group, top.group, panel.group);

  return {
    root,
    disc: panel.disc,
    cones: speakers.cones,
    antenna: top.antenna,
    tuningKnob: caseParts.tuningKnob,
    drawDial: panel.drawDial,
    drawDisc: panel.drawDisc,
    textures: panel.textures,
  };
}
