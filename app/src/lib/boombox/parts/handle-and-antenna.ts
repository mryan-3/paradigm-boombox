import { CatmullRomCurve3, CylinderGeometry, Group, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { DoodleKit } from "../doodle-kit";
import { palette } from "../palette";
import { CASE } from "./case";

const TOP = CASE.height / 2;
const HANDLE_TOP = TOP + 0.72;
const SEGMENTS = [
  { length: 0.56, radius: 0.046 },
  { length: 0.5, radius: 0.037 },
  { length: 0.46, radius: 0.029 },
  { length: 0.42, radius: 0.021 },
];

function buildHandle(kit: DoodleKit) {
  const group = new Group();
  const path = new CatmullRomCurve3([
    new Vector3(-1.5, TOP + 0.08, 0),
    new Vector3(-1.5, TOP + 0.5, 0),
    new Vector3(-1.3, HANDLE_TOP, 0),
    new Vector3(1.3, HANDLE_TOP, 0),
    new Vector3(1.5, TOP + 0.5, 0),
    new Vector3(1.5, TOP + 0.08, 0),
  ]);
  group.add(kit.part(new TubeGeometry(path, 80, 0.085, 12), palette.mint, { line: 0.026 }));

  const mount = new RoundedBoxGeometry(0.34, 0.2, 0.34, 3, 0.05);
  for (const x of [-1.5, 1.5]) {
    const block = kit.part(mount, palette.cobalt, { line: 0.02 });
    block.position.set(x, TOP + 0.06, 0);
    group.add(block);
  }

  const grip = kit.part(new CylinderGeometry(0.11, 0.11, 1.1, 16), palette.tangerine, { line: 0.02 });
  grip.rotation.z = Math.PI / 2;
  grip.position.y = HANDLE_TOP;
  const band = new TorusGeometry(0.112, 0.03, 8, 24);
  group.add(grip);
  for (const x of [-0.55, 0.55]) {
    const wrap = kit.part(band, palette.busYellow, { line: 0.012 });
    wrap.rotation.y = Math.PI / 2;
    wrap.position.set(x, HANDLE_TOP, 0);
    group.add(wrap);
  }
  return group;
}

// A telescoping antenna: each section thinner than the last, a collar at every joint, a ball on the tip.
function buildAntenna(kit: DoodleKit) {
  const antenna = new Group();
  antenna.position.set(1.72, TOP + 0.1, -0.35);
  antenna.rotation.z = -0.88;
  antenna.add(kit.part(new SphereGeometry(0.075, 16, 12), palette.tangerine, { line: 0.014 }));
  let y = 0.04;
  for (const { length, radius } of SEGMENTS) {
    const rod = kit.part(new CylinderGeometry(radius, radius, length, 12), palette.cobalt, { line: 0.01 });
    rod.position.y = y + length / 2;
    const collar = kit.part(new CylinderGeometry(radius + 0.014, radius + 0.014, 0.05, 12), palette.busYellow, { line: 0.01 });
    collar.position.y = y + 0.025;
    antenna.add(rod, collar);
    y += length - 0.03;
  }
  const tip = kit.part(new SphereGeometry(0.065, 16, 12), palette.tangerine, { line: 0.012 });
  tip.position.y = y + 0.06;
  antenna.add(tip);
  return antenna;
}

export function buildHandleAndAntenna(kit: DoodleKit) {
  const group = new Group();
  const swivel = kit.part(new CylinderGeometry(0.1, 0.12, 0.12, 16), palette.cobalt, { line: 0.016 });
  swivel.position.set(1.72, TOP + 0.04, -0.35);
  const antenna = buildAntenna(kit);
  group.add(buildHandle(kit), swivel, antenna);
  return { group, antenna };
}
