import { BoxGeometry, CylinderGeometry, Group, type Object3D } from "three";
import type { DoodleKit } from "../doodle-kit";
import { palette } from "../palette";

const head = new CylinderGeometry(0.042, 0.046, 0.03, 14);
const slot = new BoxGeometry(0.064, 0.012, 0.012);

// Small slotted screw heads facing +z, each slot turned a different way like real ones.
export function addScrews(kit: DoodleKit, parent: Object3D, points: [number, number][], z: number) {
  points.forEach(([x, y], i) => {
    const screw = new Group();
    screw.position.set(x, y, z);
    const cap = kit.part(head, palette.paper, { line: 0.008 });
    cap.rotation.x = Math.PI / 2;
    const cut = kit.part(slot, palette.ink, { line: 0 });
    cut.position.z = 0.017;
    cut.rotation.z = (i * 1.37) % Math.PI;
    screw.add(cap, cut);
    parent.add(screw);
  });
}

export function ring(count: number, radius: number, start = 0): [number, number][] {
  return Array.from({ length: count }, (_, i) => {
    const a = start + (i / count) * Math.PI * 2;
    return [Math.cos(a) * radius, Math.sin(a) * radius];
  });
}
