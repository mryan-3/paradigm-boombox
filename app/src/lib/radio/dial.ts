import { STATIONS, type Genre, type Station } from "./stations";

export const DIAL_LOW = 88;
export const DIAL_HIGH = 108;
const TUNED_WITHIN = 0.2;
const SNAP_WITHIN = 0.5;
const MIN_GAP = 1;

export type DialStation = Station & { mhz: number };

function hash(text: string) {
  let h = 2166136261;
  for (const char of text) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

const round = (mhz: number) => Math.round(mhz * 10) / 10;
const oddTenth = (mhz: number) => round(Math.round((mhz - 0.1) / 0.2) * 0.2 + 0.1);

// Online-only and AM stations get a made-up FM spot, spread over the gaps between real ones.
// The jitter comes from the id so a station keeps its spot between visits.
export function layoutDial(stations: Station[]): DialStation[] {
  const taken = stations.flatMap((s) => (s.frequency ? [s.frequency] : []));
  const loose = stations.filter((s) => !s.frequency);
  const span = DIAL_HIGH - DIAL_LOW - 1;
  const placed = new Map<string, number>();
  loose.forEach((station, i) => {
    const target = DIAL_LOW + 0.5 + ((i + 0.2 + hash(station.id) * 0.6) / loose.length) * span;
    for (let step = 0; step < 100; step++) {
      const offset = (step % 2 ? 1 : -1) * Math.ceil(step / 2) * 0.2;
      const mhz = oddTenth(target + offset);
      if (mhz < DIAL_LOW + 0.3 || mhz > DIAL_HIGH - 0.3) continue;
      if (taken.every((t) => Math.abs(t - mhz) >= MIN_GAP)) {
        taken.push(mhz);
        placed.set(station.id, mhz);
        break;
      }
    }
  });
  return stations
    .map((s) => ({ ...s, mhz: s.frequency ?? placed.get(s.id) ?? DIAL_LOW }))
    .sort((a, b) => a.mhz - b.mhz);
}

const dials = new Map<Genre, DialStation[]>();
export function dialFor(genre: Genre) {
  if (!dials.has(genre)) dials.set(genre, layoutDial(STATIONS.filter((s) => s.genre === genre)));
  return dials.get(genre)!;
}

function nearest(dial: DialStation[], needle: number) {
  let best = dial[0];
  for (const s of dial) if (Math.abs(s.mhz - needle) < Math.abs(best.mhz - needle)) best = s;
  return best;
}

export function stationAt(dial: DialStation[], needle: number) {
  const s = nearest(dial, needle);
  return s && Math.abs(s.mhz - needle) <= TUNED_WITHIN + 1e-6 ? s : null;
}

export function snapNeedle(dial: DialStation[], needle: number) {
  const s = nearest(dial, needle);
  return s && Math.abs(s.mhz - needle) <= SNAP_WITHIN ? s.mhz : round(needle);
}

// The two stations either side of the needle, for the "between X and Y" card.
export function neighbours(dial: DialStation[], needle: number) {
  const below = [...dial].reverse().find((s) => s.mhz < needle) ?? null;
  const above = dial.find((s) => s.mhz > needle) ?? null;
  return { below, above };
}

export function stepStation(dial: DialStation[], needle: number, direction: 1 | -1) {
  if (direction === 1) return dial.find((s) => s.mhz > needle + 0.05) ?? dial[0];
  return [...dial].reverse().find((s) => s.mhz < needle - 0.05) ?? dial[dial.length - 1];
}

const CLEAR_WITHIN = 0.06;
const SIGNAL_REACH = 0.4;

// How well the needle picks up the nearest station: 1 right on it, fading to 0 by SIGNAL_REACH away.
// In between you hear the station through the static, like a real dial.
export function signalAt(dial: DialStation[], needle: number) {
  const s = nearest(dial, needle);
  if (!s) return { station: null, strength: 0 };
  const off = Math.abs(s.mhz - needle);
  const strength = Math.max(0, Math.min(1, 1 - (off - CLEAR_WITHIN) / (SIGNAL_REACH - CLEAR_WITHIN)));
  return { station: strength > 0 ? s : null, strength: Math.round(strength * 100) / 100 };
}
