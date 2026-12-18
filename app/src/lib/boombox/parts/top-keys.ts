import { Group, PlaneGeometry } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { createKeyTexture, type KeyGlyph } from "../detail-textures";
import type { DoodleKit } from "../doodle-kit";
import { palette } from "../palette";
import { CASE } from "./case";

const TOP = CASE.height / 2;
const GLYPHS: KeyGlyph[] = ["rewind", "play", "forward", "stop"];
const KEY = { width: 0.4, height: 0.16, depth: 0.46, gap: 0.06 };
export const KEY_REST_Y = 0.17;

// The tape-deck piano keys on top. The play key stays pressed down while music plays.
export function buildTopKeys(kit: DoodleKit) {
  const group = new Group();
  group.position.set(0, TOP, 0.18);

  const deckWidth = GLYPHS.length * (KEY.width + KEY.gap) + 0.12;
  const deck = kit.part(new RoundedBoxGeometry(deckWidth, 0.12, 0.6, 3, 0.05), palette.paper, { line: 0.02 });
  deck.position.y = 0.03;
  group.add(deck);

  const keyGeometry = new RoundedBoxGeometry(KEY.width, KEY.height, KEY.depth, 3, 0.045);
  const glyphGeometry = new PlaneGeometry(0.15, 0.15);
  const textures = GLYPHS.map(createKeyTexture);
  const keys = GLYPHS.map((glyph, i) => {
    const key = kit.part(keyGeometry, palette.paper, { line: 0.018 });
    key.position.set((i - (GLYPHS.length - 1) / 2) * (KEY.width + KEY.gap), KEY_REST_Y, 0.04);
    const face = kit.part(glyphGeometry, palette.paper, { line: 0, map: textures[i] });
    face.position.z = KEY.depth / 2 + 0.003;
    key.add(face);
    group.add(key);
    return [glyph, key] as const;
  });

  return { group, keys: Object.fromEntries(keys) as Record<KeyGlyph, (typeof keys)[number][1]>, textures };
}
