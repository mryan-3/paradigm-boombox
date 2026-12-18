import { Group, PlaneGeometry } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { createKeyTexture, type KeyGlyph } from "../detail-textures";
import type { DoodleKit } from "../doodle-kit";
import { hex, palette } from "../palette";
import { CASE } from "./case";

const TOP = CASE.height / 2;
const GLYPHS: KeyGlyph[] = ["rewind", "play", "forward", "favourite"];
const KEY_COLOURS = {
  rewind: { body: palette.cobalt, glyph: hex.paper },
  play: { body: palette.mint, glyph: hex.ink },
  forward: { body: palette.tangerine, glyph: hex.ink },
  favourite: { body: palette.busYellow, glyph: hex.ink },
} as const;
const KEY = { width: 0.4, height: 0.16, depth: 0.46, gap: 0.06 };
export const KEY_REST_Y = 0.2;

// The tape-deck piano keys on top: rewind, play, forward and a heart for saving the song.
// The play key stays pressed down while music plays.
export function buildTopKeys(kit: DoodleKit) {
  const group = new Group();
  group.position.set(0, TOP, 0.18);

  const deckWidth = GLYPHS.length * (KEY.width + KEY.gap) + 0.12;
  const deck = kit.part(new RoundedBoxGeometry(deckWidth, 0.12, 0.6, 3, 0.05), palette.ink, { line: 0.02 });
  deck.position.y = 0.03;
  group.add(deck);

  const keyGeometry = new RoundedBoxGeometry(KEY.width, KEY.height, KEY.depth, 3, 0.045);
  const glyphGeometry = new PlaneGeometry(0.34, 0.34);
  const textures = GLYPHS.map((glyph) => createKeyTexture(glyph, KEY_COLOURS[glyph].glyph));
  const keys = GLYPHS.map((glyph, i) => {
    const key = kit.part(keyGeometry, KEY_COLOURS[glyph].body, { line: 0.018 });
    key.position.set((i - (GLYPHS.length - 1) / 2) * (KEY.width + KEY.gap), KEY_REST_Y, 0.04);
    key.rotation.x = 0.5;
    const face = kit.part(glyphGeometry, KEY_COLOURS[glyph].body, { line: 0, map: textures[i] });
    face.rotation.x = -Math.PI / 2;
    face.position.y = KEY.height / 2 + 0.003;
    key.add(face);
    group.add(key);
    return [glyph, key] as const;
  });

  return { group, keys: Object.fromEntries(keys) as Record<KeyGlyph, (typeof keys)[number][1]>, textures };
}
