// A tiny synthesized blip (Web Audio, no audio file) for hover feedback.
// Pitch steps through a small scale so hovering different items feels like
// a mini synth run. Respects prefers-reduced-motion (no sound).

let ctx: AudioContext | null = null;

type WindowWithWebkitAudio = Window & {
  webkitAudioContext?: typeof AudioContext;
};

const SCALE = [523, 587, 659, 784, 880, 988]; // C major-ish, pleasant + short

export function playBlip(step = 0) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const Ctx = window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
  if (!Ctx) return;

  ctx ??= new Ctx();
  if (ctx.state === "suspended") ctx.resume();

  const freq = SCALE[((step % SCALE.length) + SCALE.length) % SCALE.length];
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0.06, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);

  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.12);
}
