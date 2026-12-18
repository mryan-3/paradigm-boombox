import { BoxGeometry, CylinderGeometry, Group, type Color } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { DoodleKit } from "../doodle-kit";
import { palette } from "../palette";
import { addScrews } from "./screws";

// Sizes follow the Elyx drawing: 1 unit = 100px of resources/assets/doodles/boombox-tuner.svg.
export const CASE = { width: 5.3, height: 2.45, depth: 1.5 } as const;
export const FRONT_Z = CASE.depth / 2;
const BACK_Z = -CASE.depth / 2;

// A knurled knob with a white index line, turned around the axis that faces out of the front.
function knob(kit: DoodleKit, x: number, y: number, colour: Color) {
  const body = kit.part(new CylinderGeometry(0.1, 0.105, 0.12, 14), colour, { line: 0.018 });
  body.rotation.x = Math.PI / 2;
  body.position.set(x, y, FRONT_Z + 0.06);
  const index = kit.part(new BoxGeometry(0.022, 0.01, 0.075), palette.ink, { line: 0 });
  index.position.set(0, 0.062, -0.04);
  body.add(index);
  return body;
}

function buildBackDoor(kit: DoodleKit) {
  const door = new Group();
  door.position.set(0, -0.1, BACK_Z - 0.012);
  door.rotation.y = Math.PI;
  door.add(kit.part(new RoundedBoxGeometry(2.6, 1.25, 0.04, 2, 0.06), palette.bubblegum, { line: 0.016 }));
  const groove = new BoxGeometry(0.5, 0.03, 0.02);
  for (const y of [-0.3, -0.18, -0.06]) {
    const line = kit.part(groove, palette.ink, { line: 0 });
    line.position.set(0, y, 0.025);
    door.add(line);
  }
  addScrews(kit, door, [[-1.12, 0.45], [1.12, 0.45], [-1.12, -0.45], [1.12, -0.45]], 0.03);
  return door;
}

// The pink body with its feet, trim line, knobs, power light, volume slider and the battery door on the back.
export function buildCase(kit: DoodleKit) {
  const group = new Group();
  group.add(kit.part(new RoundedBoxGeometry(CASE.width, CASE.height, CASE.depth, 5, 0.24), palette.bubblegum, { line: 0.04 }));

  const footGeometry = new RoundedBoxGeometry(0.5, 0.14, 0.9, 2, 0.05);
  for (const x of [-1.9, 1.9]) {
    const foot = kit.part(footGeometry, palette.paper, { line: 0.02 });
    foot.position.set(x, -CASE.height / 2 - 0.06, 0);
    group.add(foot);
  }

  const divider = kit.part(new BoxGeometry(5.0, 0.035, 0.02), palette.ink, { line: 0 });
  divider.position.set(0, 0.76, FRONT_Z + 0.01);
  group.add(divider);

  const tuningKnob = knob(kit, 1.86, 0.99, palette.tangerine);
  const volumeKnob = knob(kit, 2.18, 0.99, palette.mint);
  group.add(tuningKnob, volumeKnob);

  const light = kit.part(new CylinderGeometry(0.05, 0.05, 0.04, 16), palette.ink, { line: 0.012 });
  light.rotation.x = Math.PI / 2;
  light.position.set(-0.62, -0.92, FRONT_Z + 0.02);

  const sliderSlot = kit.part(new RoundedBoxGeometry(0.8, 0.08, 0.03, 2, 0.015), palette.ink, { line: 0 });
  sliderSlot.position.set(0.12, -0.92, FRONT_Z + 0.01);
  const volumeSlider = kit.part(new RoundedBoxGeometry(0.12, 0.2, 0.1, 2, 0.03), palette.busYellow, { line: 0.016 });
  volumeSlider.position.set(0.3, -0.92, FRONT_Z + 0.06);
  group.add(light, sliderSlot, volumeSlider);

  addScrews(kit, group, [[-2.38, -0.98], [2.38, -0.98]], FRONT_Z + 0.005);
  group.add(buildBackDoor(kit));

  return { group, tuningKnob, volumeKnob, volumeSlider, light };
}
