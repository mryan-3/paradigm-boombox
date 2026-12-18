import { CylinderGeometry, Group, SphereGeometry, TorusGeometry } from "three";
import type { DoodleKit } from "../doodle-kit";
import { palette } from "../palette";
import { FRONT_Z } from "./case";
import { addScrews, ring } from "./screws";

const SPEAKER_X = 1.52;
const SPEAKER_Y = -0.19;

// Two blue speakers in a screwed-on rim. Each returns a `cone` that the music can pump in and out.
export function buildSpeakers(kit: DoodleKit) {
  const group = new Group();
  const bezelGeometry = new TorusGeometry(0.83, 0.04, 10, 56);
  const rimGeometry = new CylinderGeometry(0.8, 0.8, 0.08, 56);
  const ringGeometry = new TorusGeometry(0.64, 0.035, 10, 48);
  const coneGeometry = new CylinderGeometry(0.3, 0.6, 0.18, 40, 1, true);
  const ridgeGeometry = new TorusGeometry(0.45, 0.012, 6, 40);
  const capGeometry = new SphereGeometry(0.15, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2);

  const speakers = [-SPEAKER_X, SPEAKER_X].map((x) => {
    const speaker = new Group();
    speaker.position.set(x, SPEAKER_Y, FRONT_Z);

    const bezel = kit.part(bezelGeometry, palette.paper, { line: 0.014 });
    bezel.position.z = 0.03;

    const rim = kit.part(rimGeometry, palette.cobalt, { line: 0.035 });
    rim.rotation.x = Math.PI / 2;
    rim.position.z = 0.03;

    const innerRing = kit.part(ringGeometry, palette.cobalt, { line: 0.015 });
    innerRing.position.z = 0.08;
    addScrews(kit, speaker, ring(6, 0.73, Math.PI / 6), 0.08);

    const cone = new Group();
    const coneSkin = kit.part(coneGeometry, palette.cobalt, { line: 0, doubleSided: true });
    coneSkin.rotation.x = -Math.PI / 2;
    coneSkin.position.z = 0.06;
    const ridge = kit.part(ridgeGeometry, palette.ink, { line: 0 });
    ridge.position.z = 0.09;
    const cap = kit.part(capGeometry, palette.ink, { line: 0 });
    cap.rotation.x = Math.PI / 2;
    cap.position.z = 0.14;
    cone.add(coneSkin, ridge, cap);

    speaker.add(bezel, rim, innerRing, cone);
    group.add(speaker);
    return { speaker, cone };
  });

  return { group, speakers: speakers.map((s) => s.speaker), cones: speakers.map((s) => s.cone) };
}
