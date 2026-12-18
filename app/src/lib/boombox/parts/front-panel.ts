import { BoxGeometry, CircleGeometry, CylinderGeometry, Group, TorusGeometry } from "three";
import type { DoodleKit } from "../doodle-kit";
import { createDialTexture, createDiscTexture } from "../label-textures";
import { palette } from "../palette";
import { FRONT_Z } from "./case";
import { addScrews, ring } from "./screws";

export type PanelFonts = { display: string; body: string };

// The tuning window across the top and the disc slot in the middle, where the genre sticker spins.
export function buildFrontPanel(kit: DoodleKit, fonts: PanelFonts) {
  const group = new Group();

  const dial = createDialTexture(fonts.body);
  const window = kit.part(new BoxGeometry(3.9, 0.3, 0.06), palette.mint, { line: 0.025, map: dial.texture });
  window.position.set(-0.35, 0.99, FRONT_Z + 0.02);
  group.add(window);

  const slot = kit.part(new CylinderGeometry(0.62, 0.62, 0.06, 48), palette.paper, { line: 0.03 });
  slot.rotation.x = Math.PI / 2;
  slot.position.set(0, -0.1, FRONT_Z + 0.01);
  group.add(slot);
  const slotScrews = new Group();
  slotScrews.position.set(0, -0.1, FRONT_Z + 0.04);
  addScrews(kit, slotScrews, ring(4, 0.7, Math.PI / 4), 0);
  group.add(slotScrews);

  const discLabel = createDiscTexture(fonts.display);
  const disc = new Group();
  disc.position.set(0, -0.1, FRONT_Z + 0.06);
  const discBody = kit.part(new CylinderGeometry(0.54, 0.54, 0.04, 48), palette.ink, { line: 0.015 });
  discBody.rotation.x = Math.PI / 2;
  const face = kit.part(new CircleGeometry(0.54, 48), palette.ink, { line: 0, map: discLabel.texture });
  face.position.z = 0.022;
  const spindle = kit.part(new TorusGeometry(0.09, 0.028, 8, 24), palette.paper, { line: 0.01 });
  spindle.position.z = 0.04;
  const hole = kit.part(new CircleGeometry(0.06, 20), palette.ink, { line: 0 });
  hole.position.z = 0.03;
  disc.add(discBody, face, spindle, hole);
  group.add(disc);

  return { group, disc, drawDial: dial.draw, drawDisc: discLabel.draw, textures: [dial.texture, discLabel.texture] };
}
