import assert from "node:assert/strict";
import { test } from "node:test";
import { createBeatDetector } from "./beat";

function run(bassAt: (ms: number) => number, untilMs: number) {
  const update = createBeatDetector();
  const kicks: number[] = [];
  for (let ms = 0; ms <= untilMs; ms += 16) {
    const { kick } = update(bassAt(ms), 0.5, ms);
    kicks.push(kick);
  }
  return kicks;
}

test("a steady hum never kicks", () => {
  assert.ok(run(() => 0.6, 3000).every((kick) => kick < 0.05));
});

test("a drum every half second kicks every time, then fades", () => {
  const kicks = run((ms) => (ms % 500 < 32 && ms > 1000 ? 0.9 : 0.35), 3900);
  const peaks = kicks.filter((kick, i) => kick > 0.4 && !(kicks[i - 1] > 0.4));
  assert.ok(peaks.length >= 5, `got ${peaks.length} kicks`);
  assert.ok(kicks.at(-1)! < 0.3);
});

test("quiet static doesn't kick", () => {
  assert.ok(run((ms) => 0.12 + Math.sin(ms) * 0.05, 3000).every((kick) => kick === 0));
});
