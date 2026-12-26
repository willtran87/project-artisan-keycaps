// How people sound when there is a speech bubble over them. Nobody says real words: every syllable of
// the text becomes a short hum with the vowel that is written there, and everybody has a voice of
// their own, so somebody you know sounds the same wherever you meet them. They are small people with
// round heads, so they sound like it: high, soft and short, and each line hops about on a little
// tune. It goes through the speaker of sound.js, so the volume of the sound is also theirs.

import { dice, hash } from '../season/chance.js';
import { speaker } from './sound.js';

const { max, min, sqrt, PI } = Math;
// The two lowest tones of the mouth for each vowel, in Hz.
const VOWELS = { a: [780, 1250], e: [520, 1850], i: [340, 2250], o: [500, 900], u: [350, 780], y: [330, 2000] };
// The steps a line hops about on, in semitones. Any two of these sound well together, and with the music.
const STEPS = [-5, -3, 0, 0, 2, 4, 7], TOP = 760;     // nobody squeaks higher than that, in Hz
export const LONGEST = 2.4;                           // seconds. A long line trails off, because reading it is quicker

const kept = new Map();
/** Somebody's voice: `pitch` in Hz, `size` of the mouth (a small one is above 1), `pace`, how far it hops up and down (`lilt`), and the `reed` it is made with. */
export function voiceOf(who) {
  if (!kept.has(who)) {
    const d = dice(hash(`voice/${who}`)), high = d.next();
    kept.set(who, { pitch: 235 * 2 ** high, size: 1.12 + high * 0.2 + d.in(-0.04, 0.04), pace: d.in(0.95, 1.15), lilt: d.in(0.6, 1), reed: d.pick(['triangle', 'square', 'triangle']) });
  }
  return kept.get(who);
}

/**
 * What a line sounds like: [{ at, long, pitch, mouth, loud, hiss }] with the times in seconds. A question goes up at the end,
 * a full stop goes down, a word in capitals is louder and higher, and numbers are read out figure by figure.
 */
export function babble(text, who, most = LONGEST) {
  const voice = voiceOf(who), d = dice(hash(`${who}/${text}`)), out = [];
  let at = 0;
  for (const phrase of text.replace(/['\u2019]/g, '').match(/[^.,:;?!]+[.,:;?!]*/g) ?? []) {
    const end = phrase.match(/[?!.]/)?.[0], words = phrase.match(/[\p{L}]+|\d/gu) ?? [], from = out.length;
    for (const word of words) {
      const shout = word.length > 1 && word === word.toUpperCase() && !/\d/.test(word);
      const parts = /\d/.test(word) ? [word === '7' || word === '0' ? 'e' : 'o'] : word.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '').replace(/([^aeiouy])e$/, '$1').match(/[^aeiouy]*[aeiouy]+/g) ?? ['e'];
      for (const part of parts) {
        const long = (0.08 + d.in(0, 0.03) + (part.match(/[aeiouy]+/)[0].length > 1 ? 0.025 : 0)) / voice.pace;
        out.push({ at, long, pitch: voice.pitch * 2 ** (d.pick(STEPS) * voice.lilt / 12) * (shout ? 1.2 : 1), mouth: VOWELS[part.match(/[aeiouy]/)[0]].map((f) => f * voice.size), loud: shout ? 1 : 0.8, hiss: /^[^aeiouy]*[cfhkpstxz]/.test(part) });
        at += long;
      }
      at += 0.028 / voice.pace;
    }
    const said = out.slice(from), last = said.at(-1);
    if (last) { last.pitch = voice.pitch; last.long *= 1.35; at += last.long * 0.26; }
    said.slice(-3).forEach((s, i, tail) => { s.pitch *= end === '?' ? 1 + 0.16 * (i + 1) : end === '!' ? 1.12 : 1 - 0.05 * (i + 1 + (3 - tail.length)); });
    at += end ? 0.14 : 0.07;
  }
  for (const s of out) s.pitch = min(TOP, s.pitch);
  return out.filter((s) => s.at + s.long <= most);
}

// Two filters side by side make the vowel, and a little of the hum itself keeps it warm. How sharp each of them is, and how much there is of it.
const MOUTH = [[3.5, 1], [5, 0.45]], CHEST = [700, 0.3], SOFT = 2800;        // and nothing sharp above that, in Hz
const PARTIALS = { square: (n) => (n % 2 ? 4 / (PI * n) : 0), triangle: (n) => (n % 2 ? 8 / (PI * n) ** 2 : 0) };
/**
 * How strong a hum comes out of that mouth, to somebody's ear, which hears low tones less. Otherwise a high voice that happens to
 * hit a vowel would be five times as loud as a low one.
 */
export function strength(reed, pitch, tones) {
  let sum = 0;
  for (let n = 1; n * pitch < 5000; n++) {
    const f = n * pitch, through = tones.reduce((a, tone, i) => a + (MOUTH[i][1] ** 2) / (1 + (MOUTH[i][0] * (f / tone - tone / f)) ** 2), CHEST[1] ** 2 / (1 + (f / CHEST[0]) ** 4)) / (1 + (f / SOFT) ** 4), ear = f ** 2 / (f ** 2 + 600 ** 2);
    sum += (PARTIALS[reed](n) ** 2 / 2) * through * ear;
  }
  return sqrt(sum);
}

/** Put a line on any audio context. Returns a way to stop it. */
function utter(ctx, to, noise, line, { reed, pace }, wait, gain) {
  if (!line.length) return () => {};
  const t0 = ctx.currentTime + 0.03 + wait, end = t0 + line.at(-1).at + line.at(-1).long + 0.15, master = ctx.createGain(), hum = ctx.createOscillator(), breath = ctx.createBufferSource(), env = ctx.createGain(), puff = ctx.createGain(), high = ctx.createBiquadFilter(), soft = ctx.createBiquadFilter();
  master.gain.value = gain;
  master.connect(to);
  hum.type = reed;
  env.gain.value = puff.gain.value = 0;
  const mouth = MOUTH.map(([q, much]) => { const f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'bandpass'; f.Q.value = q; g.gain.value = much; hum.connect(f).connect(g).connect(env); return f; });
  const chest = ctx.createBiquadFilter(), low = ctx.createGain();
  chest.type = 'lowpass';
  chest.frequency.value = CHEST[0];
  low.gain.value = CHEST[1];
  hum.connect(chest).connect(low).connect(env);
  soft.type = 'lowpass';
  soft.frequency.value = SOFT;
  env.connect(soft).connect(master);
  breath.buffer = noise;
  breath.loop = true;
  high.type = 'bandpass';
  high.frequency.value = 5200;
  breath.connect(high).connect(puff).connect(master);
  for (const { at, long, pitch, mouth: tones, loud, hiss } of line) {
    const t = t0 + at;
    // A little hop in each: up quickly, and down again.
    hum.frequency.setValueAtTime(pitch * 0.88, t);
    hum.frequency.linearRampToValueAtTime(pitch * 1.05, t + long * 0.4);
    hum.frequency.linearRampToValueAtTime(pitch * 0.97, t + long);
    tones.forEach((f, i) => mouth[i].frequency.setTargetAtTime(f, t, 0.012));
    env.gain.setTargetAtTime(loud / max(0.05, strength(reed, pitch, tones)), t, 0.011);
    env.gain.setTargetAtTime(0, t + long * 0.5, 0.02 / pace);
    if (hiss) { puff.gain.setTargetAtTime(0.18, max(t0, t - 0.02), 0.005); puff.gain.setTargetAtTime(0, t + 0.008, 0.008); }
  }
  for (const s of [hum, breath]) { s.start(t0); s.stop(end); }
  hum.onended = () => master.disconnect();
  return () => { master.gain.setTargetAtTime(0, ctx.currentTime, 0.02); for (const s of [hum, breath]) s.stop(min(end, ctx.currentTime + 0.12)); };
}

const LOUD = 0.029;                                   // a little under the music
let talking = [];
/**
 * Say a line in somebody's voice. `wait` is how long until then, in seconds, `most` the longest it may take, and `far` is for
 * somebody across the room. Unless it goes `along` with the others, whoever was talking stops first.
 */
export function speak(text, who, { wait = 0, most = LONGEST, far = false, along = false } = {}) {
  if (!along) hushVoices();
  const s = speaker();
  if (!text || !s || document.hidden) return;
  talking.push(utter(s.ctx, s.out, s.hiss, babble(text, who, most), voiceOf(who), wait, LOUD * (far ? 0.45 : 1)));
}
/** Everybody stops talking. */
export function hushVoices() { for (const stop of talking) { try { stop(); } catch { /* it was over already */ } } talking = []; }

/** Render a line without playing it. Used to check levels. */
export async function sampleVoice(text, who, rate = 24000) {
  const ctx = new OfflineAudioContext(1, rate * (LONGEST + 0.4), rate), noise = ctx.createBuffer(1, rate / 4, rate), data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  utter(ctx, ctx.destination, noise, babble(text, who), voiceOf(who), 0, LOUD);
  return (await ctx.startRendering()).getChannelData(0);
}
