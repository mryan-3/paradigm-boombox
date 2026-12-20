import { createBeatDetector, type Pulse } from "./beat";
import { apiUrl } from "./api-url";
import { createStatic } from "./static-noise";

export type ReceiverStatus = "idle" | "tuning" | "playing" | "off-air";
export type Receiver = ReturnType<typeof createReceiver>;

const SWITCH_AFTER_MS = 300;
const DROP_AFTER_MS = 2000;
const STATIC_VOLUME = 0.22;

// The radio itself. Station audio and static both run through one analyser, so the speakers
// move to whatever you're hearing. Audio comes through /api/stream so the analyser may read it.
export function createReceiver(onStatus: (status: ReceiverStatus) => void) {
  const audio = new Audio();
  audio.crossOrigin = "anonymous";
  audio.preload = "none";

  const ctx = new AudioContext();
  const stationGain = ctx.createGain();
  const staticGain = ctx.createGain();
  const analyser = ctx.createAnalyser();
  const master = ctx.createGain();
  analyser.fftSize = 1024;
  analyser.smoothingTimeConstant = 0.5;
  ctx.createMediaElementSource(audio).connect(stationGain).connect(analyser);
  createStatic(ctx).connect(staticGain).connect(analyser);
  analyser.connect(master).connect(ctx.destination);
  staticGain.gain.value = 0;
  stationGain.gain.value = 0;

  const bins = new Uint8Array(analyser.frequencyBinCount);
  const beat = createBeatDetector();
  const silent: Pulse = { level: 0, kick: 0 };
  let pulse = silent;
  let readAt = 0;
  const band = (from: number, to: number) => {
    let sum = 0;
    for (let i = from; i <= to; i++) sum += bins[i];
    return sum / ((to - from + 1) * 255);
  };
  let playing = false;
  let wanted: string | null = null;
  let strength = 0;
  let loaded: string | null = null;
  let status: ReceiverStatus = "idle";
  let timer: ReturnType<typeof setTimeout> | undefined;

  const setStatus = (next: ReceiverStatus) => {
    if (next !== status) onStatus((status = next));
  };
  const ramp = (gain: GainNode, value: number) => gain.gain.setTargetAtTime(value, ctx.currentTime, 0.06);

  function mix() {
    const clear = status === "playing" ? strength : 0;
    ramp(stationGain, playing ? clear : 0);
    ramp(staticGain, playing ? (1 - clear) * STATIC_VOLUME : 0);
  }

  function unload() {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    loaded = null;
  }

  function load(id: string) {
    loaded = id;
    setStatus("tuning");
    audio.src = apiUrl(`/api/stream?id=${encodeURIComponent(id)}&t=${Date.now()}`);
    audio.play().catch(() => loaded === id && setStatus("off-air"));
  }

  function follow() {
    clearTimeout(timer);
    if (!playing || wanted === loaded) return mix();
    if (wanted === null) {
      timer = setTimeout(() => (unload(), setStatus("idle")), DROP_AFTER_MS);
      return mix();
    }
    setStatus("tuning");
    mix();
    const id = wanted;
    timer = setTimeout(() => load(id), SWITCH_AFTER_MS);
  }

  audio.addEventListener("playing", () => (setStatus("playing"), mix()));
  audio.addEventListener("waiting", () => (setStatus("tuning"), mix()));
  audio.addEventListener("ended", () => playing && loaded && load(loaded));
  audio.addEventListener("error", () => loaded && (setStatus("off-air"), mix()));

  return {
    play() {
      playing = true;
      void ctx.resume();
      follow();
    },
    pause() {
      playing = false;
      clearTimeout(timer);
      unload();
      setStatus("idle");
      mix();
    },
    tune(stationId: string | null, signal: number) {
      strength = signal;
      if (stationId !== wanted) {
        wanted = stationId;
        follow();
      } else mix();
    },
    setMuted(muted: boolean) {
      ramp(master, muted ? 0 : 1);
    },
    // Both the speakers and the page ask every frame, so it's read once per frame and shared.
    // Chrome stops refreshing an analyser once its input goes silent, so a paused radio would
    // keep reporting its last loud moment.
    pulse(): Pulse {
      if (!playing) return silent;
      const now = performance.now();
      if (now - readAt < 8) return pulse;
      readAt = now;
      analyser.getByteFrequencyData(bins);
      const binHz = ctx.sampleRate / analyser.fftSize;
      const bass = band(1, Math.max(2, Math.round(140 / binHz)));
      return (pulse = beat(bass, band(1, Math.round(4000 / binHz)), now));
    },
    dispose() {
      clearTimeout(timer);
      unload();
      void ctx.close();
    },
  };
}
