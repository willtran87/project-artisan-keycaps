// Every sound in the game comes from one keyboard. A thock is three things at
// once: the click of the stem, the knock of the case, and a low note under it.

const SAVE = 'grail-season-sound';

export const LOUDEST = 5;
let audio = null, out = null, hiss = null, knob = null;
let level = LOUDEST;
try {
  const kept = localStorage.getItem(SAVE);             // 'on' and 'off' are from when there was only a switch
  level = kept === null || kept === 'on' ? LOUDEST : Math.min(LOUDEST, Math.max(0, Number(kept) || 0));
} catch { /* no storage: leave it on */ }

export const volume = () => level;                     // 0 is silent
const gainOf = (steps) => 0.95 * (steps / LOUDEST) ** 1.6;
export function setVolume(steps) {
  level = Math.min(LOUDEST, Math.max(0, steps));
  if (knob) knob.gain.value = gainOf(level);
  try { localStorage.setItem(SAVE, String(level)); } catch { /* not remembered */ }
}

/** Build the speaker chain on any audio context, live or offline. */
function wire(ctx) {
  const squash = ctx.createDynamicsCompressor(), gain = ctx.createGain();
  gain.gain.value = gainOf(LOUDEST);
  squash.connect(gain).connect(ctx.destination);
  const noise = ctx.createBuffer(1, ctx.sampleRate / 4, ctx.sampleRate), data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return [squash, noise, gain];
}

/** Browsers only allow sound after a click or key press, so call this from one. */
export function wake() {
  if (!level) return;
  if (!audio) { audio = new AudioContext(); [out, hiss, knob] = wire(audio); knob.gain.value = gainOf(level); }
  if (audio.state === 'suspended') audio.resume();
}

/** The speaker chain, for other sounds to play through. `out` evens out what is loud, and `knob` is only the volume. Null when the sound is off, or before the first key press. */
export const speaker = () => (level && out ? { ctx: audio, out, hiss, knob } : null);

export function strike(ctx, to, noise, { at = 0, pitch = 1, gain = 1, deep = 0 }) {
  const t = ctx.currentTime + at, tune = pitch * (0.97 + Math.random() * 0.06);
  const part = (source, level, length, ...chain) => {
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(level * gain, t + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, t + length);
    [source, ...chain, env, to].reduce((a, b) => a.connect(b));
    source.start(t);
    source.stop(t + length + 0.02);
  };
  const rasp = (type, freq, q) => {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    s.buffer = noise;
    f.type = type;
    f.frequency.value = freq * tune;
    f.Q.value = q;
    return [s, f];
  };
  const [click, high] = rasp('highpass', 3200, 0.5);
  part(click, 0.16, 0.014, high);
  const [knock, body] = rasp('bandpass', 430 - deep * 150, 1.6);
  part(knock, 0.9, 0.055 + deep * 0.03, body);
  const note = ctx.createOscillator();
  note.frequency.setValueAtTime((190 - deep * 60) * tune, t);
  note.frequency.exponentialRampToValueAtTime((120 - deep * 40) * tune, t + 0.06);
  part(note, 0.55 + deep * 0.3, 0.08 + deep * 0.06);
}

/** `deep` 0 is a letter key, 1 is the space bar. `at` is a delay in seconds. */
export function thock(how = {}) {
  if (level && audio?.state !== 'closed' && out) strike(audio, out, hiss, how);
}

/** A run up the board, for good news. */
export function roll(count = 6, at = 0) {
  for (let i = 0; i < count; i++) thock({ at: at + i * 0.055, pitch: 1 + i * 0.13, gain: 0.55 + i * 0.06 });
}

/** One flat hit, for bad news. */
export const thud = (at = 0) => thock({ at, pitch: 0.62, deep: 1, gain: 1.1 });

/** Render a thock without playing it. Used to check levels. */
export async function sample(how) {
  const ctx = new OfflineAudioContext(1, 44100 * 0.4, 44100);
  const [to, noise] = wire(ctx);
  strike(ctx, to, noise, how);
  return (await ctx.startRendering()).getChannelData(0);
}
