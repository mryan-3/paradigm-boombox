export type Pulse = { level: number; kick: number };

const KICK_FADE_S = 0.14;
const MIN_GAP_MS = 180;

// Spots kick drums: a jump in bass well above its recent average. Each kick starts at up to 1
// and fades over KICK_FADE_S, which is what makes the speakers punch rather than just wobble.
export function createBeatDetector() {
  let average = 0;
  let kick = 0;
  let last: number | null = null;
  let lastKick = -Infinity;

  return function update(bass: number, level: number, now: number): Pulse {
    if (last === null) average = bass;
    const dt = last === null ? 0 : Math.min(0.1, (now - last) / 1000);
    last = now;
    kick *= Math.exp(-dt / KICK_FADE_S);
    if (bass > 0.3 && bass > average * 1.2 && now - lastKick > MIN_GAP_MS) {
      kick = Math.max(kick, Math.min(1, 0.4 + (bass / Math.max(average, 0.01) - 1.2) * 2));
      lastKick = now;
    }
    average += (bass - average) * Math.min(1, dt * 1.5);
    return { level, kick };
  };
}
