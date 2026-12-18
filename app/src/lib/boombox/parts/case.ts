import { BoxGeometry, CylinderGeometry, Group, SphereGeometry } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { DoodleKit } from "../doodle-kit";
import { palette } from "../palette";

// Sizes follow the Elyx drawing: 1 unit = 100px of resources/assets/doodles/boombox-tuner.svg.
export const CASE = { width: 5.3, height: 2.45, depth: 1.5 } as const;
export const FRONT_Z = CASE.depth / 2;

/** The pink body, its feet, the line under the tuner, the two knobs and the slider under the disc. */
export function buildCase(kit: DoodleKit) {
  const group = new Group();

  const body = kit.part(new RoundedBoxGeometry(CASE.width, CASE.height, CASE.depth, 5, 0.24), palette.bubblegum, { line: 0.04 });
  group.add(body);

  const footGeometry = new BoxGeometry(0.45, 0.14, 0.9);
  for (const x of [-1.9, 1.9]) {
    const foot = kit.part(footGeometry, palette.paper);
    foot.position.set(x, -CASE.height / 2 - 0.06, 0);
    group.add(foot);
  }

  const divider = kit.part(new BoxGeometry(5.0, 0.035, 0.02), palette.ink, { line: 0 });
  divider.position.set(0, 0.76, FRONT_Z + 0.01);
  group.add(divider);

  const knobGeometry = new CylinderGeometry(0.1, 0.1, 0.12, 20);
  const knobs = [1.86, 2.18].map((x) => {
    const knob = kit.part(knobGeometry, palette.paper, { line: 0.02 });
    knob.rotation.x = Math.PI / 2;
    knob.position.set(x, 0.99, FRONT_Z + 0.06);
    group.add(knob);
    return knob;
  });

  const sliderTrack = kit.part(new BoxGeometry(0.78, 0.05, 0.02), palette.ink, { line: 0 });
  sliderTrack.position.set(0, -0.9, FRONT_Z + 0.01);
  const sliderKnob = kit.part(new SphereGeometry(0.08, 16, 12), palette.ink, { line: 0 });
  sliderKnob.position.set(0, -0.9, FRONT_Z + 0.05);
  group.add(sliderTrack, sliderKnob);

  return { group, tuningKnob: knobs[0], volumeKnob: knobs[1], volumeSlider: sliderKnob };
}
