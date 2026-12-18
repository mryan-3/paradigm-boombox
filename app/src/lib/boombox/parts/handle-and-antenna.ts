import { CatmullRomCurve3, CylinderGeometry, Group, SphereGeometry, TubeGeometry, Vector3 } from "three";
import type { DoodleKit } from "../doodle-kit";
import { palette } from "../palette";
import { CASE } from "./case";

const TOP = CASE.height / 2;

/** The carry handle on top, and the antenna on a pivot so it can sway. */
export function buildHandleAndAntenna(kit: DoodleKit) {
  const group = new Group();

  const handlePath = new CatmullRomCurve3([
    new Vector3(-1.5, TOP - 0.05, 0),
    new Vector3(-1.5, TOP + 0.5, 0),
    new Vector3(-1.3, TOP + 0.72, 0),
    new Vector3(1.3, TOP + 0.72, 0),
    new Vector3(1.5, TOP + 0.5, 0),
    new Vector3(1.5, TOP - 0.05, 0),
  ]);
  const handle = kit.part(new TubeGeometry(handlePath, 64, 0.09, 12), palette.paper, { line: 0.03 });
  group.add(handle);

  // The antenna leans out to the right from a pivot at its base, like the drawing.
  const antenna = new Group();
  antenna.position.set(1.72, TOP, -0.35);
  antenna.rotation.z = -0.88;
  const rod = kit.part(new CylinderGeometry(0.03, 0.04, 1.75, 10), palette.ink, { line: 0.012 });
  rod.position.y = 0.875;
  const tip = kit.part(new SphereGeometry(0.08, 16, 12), palette.ink, { line: 0.015 });
  tip.position.y = 1.78;
  antenna.add(rod, tip);
  group.add(antenna);

  return { group, antenna };
}
