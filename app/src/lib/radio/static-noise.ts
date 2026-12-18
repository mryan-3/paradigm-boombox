// Two seconds of radio hiss with the odd crackle, looped, and filtered so it sounds like a
// speaker rather than pure white noise.
export function createStatic(ctx: AudioContext) {
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let brown = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    brown = (brown + 0.02 * white) / 1.02;
    const crackle = Math.random() < 0.0004 ? (Math.random() * 2 - 1) * 0.9 : 0;
    data[i] = white * 0.55 + brown * 2.5 + crackle;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 1800;
  band.Q.value = 0.5;
  source.connect(band);
  source.start();
  return band;
}
