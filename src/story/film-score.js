// The music and sound effects of the opening film, made on the spot. The drums are the
// game's own keyboard: the space bar is the kick, Enter is the snare and the letters
// are the hats. Under them are a bass, a pad and a music box. The band is in band.js.
//
// The score is a list of notes with times in beats, so tests can read it without
// making a sound. It is recorded a few bars ahead, away from the page: every sound
// started live has to wait for the one before it, which holds up the picture.

import { record } from '../sound/band.js';

export const BPM = 96, BEAT = 60 / BPM;

const CHORDS = { Dm: ['D3', 'A3', 'C4', 'F4'], Bb: ['Bb2', 'F3', 'A3', 'D4'], Gm: ['G2', 'D3', 'F3', 'Bb3'], A: ['A2', 'E3', 'G3', 'D4'], F: ['F3', 'A3', 'C4', 'G4'], C: ['C3', 'G3', 'Bb3', 'E4'] };
const ROOT = { Dm: 'D2', Bb: 'Bb1', Gm: 'G1', A: 'A1', F: 'F2', C: 'C2' };

export const SCORE = (() => {
  const s = [], put = (at, play, how = {}) => s.push({ at, play, ...how });
  const pad = (at, chord, long, gain = 1, bright = 700) => CHORDS[chord].forEach((n) => put(at, 'pad', { note: n, long, gain, bright }));
  const box = (at, notes, step = 0.5, gain = 1) => notes.split(' ').forEach((n, i) => n !== '-' && put(at + i * step, 'box', { note: n, gain }));
  const kick = (at, gain = 1) => put(at, 'kick', { gain }), snare = (at, gain = 1) => put(at, 'snare', { gain }), key = (at, how = {}) => put(at, 'thock', how);
  /** A bar of drums. `busy` adds more of the letters. */
  const beat = (at, busy = 1, gain = 1) => {
    kick(at, gain); kick(at + 1.75, gain * 0.7); kick(at + 2.5, gain);
    snare(at + 1, gain); snare(at + 3, gain);
    for (let i = 0; i < 8; i++) put(at + i / 2, 'hat', { gain: (i % 2 ? 0.8 : 0.45) * gain });
    if (busy > 1) for (let i = 0; i < 16; i++) if ([3, 6, 7, 10, 11, 14, 15].includes(i)) key(at + i / 4, { pitch: 1.25 + ((i * 7) % 5) * 0.12, gain: 0.4 * gain });
  };
  const bass = (at, chord, gain = 1) => [[0, 0.7], [0.75, 0.2], [1.75, 0.6], [2.5, 0.9], [3.5, 0.4]].forEach(([d, long]) => put(at + d, 'bass', { note: ROOT[chord], long, gain }));

  // The bench. A lamp clicks on, and the tune starts by itself.
  put(0, 'hum', { long: 12, gain: 0.5 });
  key(2, { pitch: 1.35, gain: 0.9 }); key(2.12, { pitch: 1.6, gain: 0.35 });
  pad(2, 'Dm', 6, 0.7); pad(8, 'Bb', 4.4, 0.7);
  box(4, 'D5 A5 F5 C6 A5 - F5 - D5 F5 Bb5 A5 F5 - D5 -', 0.5, 0.75);
  // Pouring.
  put(12, 'pour', { long: 7, gain: 0.8 });
  pad(12, 'Gm', 4.4, 0.8, 800); pad(16, 'A', 4.4, 0.8, 1000);
  box(12, 'G5 Bb5 D6 F6 D6 Bb5 G5 - A5 C6 E6 G6 E6 C6 A5 -', 0.5, 0.7);
  key(15, { pitch: 0.8, gain: 0.55 }); key(17, { pitch: 0.9, gain: 0.55 });         // another cap under the same stream
  // The caps turn in the light.
  put(18, 'rise', { long: 2, gain: 0.35 });
  put(20, 'boom', { gain: 0.8 });
  pad(20, 'Dm', 4.4, 0.9, 1100); pad(24, 'Bb', 4.2, 0.9, 1400);
  box(20, 'D5 F5 A5 D6 F6 A6 F6 D6 Bb5 D6 F6 A6 - F6 D6 -', 0.5, 0.9);
  for (const at of [23, 24.5, 26]) { kick(at, 0.55); key(at, { pitch: 0.75, gain: 0.5 }); }
  kick(27, 0.4);
  // A photo, and then everyone knows.
  put(28, 'shutter', { gain: 1 });
  kick(28); bass(28, 'Gm', 0.7);
  for (let i = 0; i < 12; i++) key(29 + i / 4, { pitch: 1 + i * 0.07, gain: 0.25 + i * 0.03 });
  put(30, 'rise', { long: 2, gain: 0.4 });
  for (const [bar, chord] of [[32, 'Dm'], [36, 'Bb']]) { beat(bar, bar > 32 ? 2 : 1, 0.8); bass(bar, chord, 0.8); pad(bar, chord, 4.2, 0.7, 1300); }
  // Phones going off all over town, always on a note of the chord.
  const PINGS = ['D6', 'F6', 'A6', 'C6', 'A6', 'F6', 'Bb5', 'D6'];
  for (let i = 0; i < 26; i++) put(32 + (i / 26) ** 0.62 * 7.4, 'ping', { note: PINGS[(i * 5) % PINGS.length], gain: 0.16 + (i % 3) * 0.05, pan: ((i * 7) % 11) / 5 - 1 });
  put(38.4, 'rise', { long: 1.6, gain: 0.35 });
  // One of the windows. Only the clock, and somebody typing.
  put(40, 'boom', { gain: 0.5 });
  pad(40, 'Dm', 8, 0.65, 520);
  for (let i = 0; i < 8; i++) put(40 + i, 'tick', { gain: i % 2 ? 0.35 : 0.5 });
  for (const [i, d] of [0.3, 0.55, 0.75, 1.1, 1.3, 1.45, 1.9, 2.1, 2.35, 2.5, 2.9, 3.2, 3.35, 3.6, 4.4, 4.6, 4.75].entries()) key(40 + d, { pitch: 1 + ((i * 3) % 5) * 0.08, gain: 0.32 });
  box(44, 'A5 - F5 - D5 - C5 -', 0.5, 0.5);
  // A finger over Enter, and a heart.
  for (const b of [48, 49, 49.9, 50.7]) { put(b, 'heart', { gain: 0.8 }); put(b + 0.28, 'heart', { gain: 0.55 }); }
  put(48, 'rise', { long: 3.4, gain: 0.4 });
  key(52, { deep: 1, pitch: 0.85, gain: 1.5 }); put(52, 'boom', { gain: 1.1 }); snare(52, 0.7);
  // Weeks of it.
  const WEEKS = ['Dm', 'Bb', 'Gm', 'A'];
  for (let i = 0; i < 3; i++) { beat(54 + i * 4, 2, 1); bass(54 + i * 4, WEEKS[i]); pad(54 + i * 4, WEEKS[i], 4.1, 0.6, 1500); box(54 + i * 4, ['D5 - F5 - A5 - F5 -', 'D5 - F5 - Bb5 - F5 -', 'D5 - G5 - Bb5 - G5 -'][i], 0.5, 0.6); }
  for (const c of [54, 56, 58, 60, 62, 63.5, 65, 66, 67]) put(c, 'loss', { gain: 0.8 });
  kick(66); kick(67); bass(66, 'A', 0.8);
  // Everything stops for one letter.
  put(68, 'hum', { long: 8, gain: 0.45 });
  for (const b of [68.6, 69.2, 69.8]) key(b, { pitch: 1.2, gain: 0.3 });
  put(71, 'ping', { note: 'A6', gain: 0.5, pan: 0 }); put(71.25, 'ping', { note: 'D6', gain: 0.4, pan: 0 });
  key(72, { deep: 0.7, gain: 1 });
  box(72, 'D5 A5 D6 F6', 0.25, 1); pad(72, 'Bb', 2, 0.9, 1500);
  put(74, 'thud', { gain: 1 }); put(74, 'print', { long: 1.2, gain: 0.5 });
  // The parcel.
  pad(76, 'F', 4.4, 0.7, 700); pad(80, 'C', 4.4, 0.75, 900); pad(84, 'Dm', 4.4, 0.9, 1300);
  box(76, 'C6 - A5 - F5 - A5 -', 0.5, 0.6);
  put(80, 'rip', { gain: 0.9 });
  for (const b of [80.9, 81.3, 81.8]) put(b, 'flap', { gain: 0.6 });
  box(82, 'C5 E5 G5 C6 D5 F5 A5 D6 F5 A5 D6 F6', 0.5, 0.85);
  put(85, 'rise', { long: 3, gain: 0.35 });
  // Down on to the switch.
  put(88, 'hum', { long: 7.6, gain: 0.4 });
  pad(88, 'Bb', 4.2, 0.6, 700); pad(92, 'A', 3.4, 0.7, 1000);
  for (const b of [88, 90, 92, 94, 95]) { put(b, 'heart', { gain: 0.6 }); put(b + 0.28, 'heart', { gain: 0.4 }); }
  key(96, { deep: 1, pitch: 0.92, gain: 1.7 }); put(96, 'boom', { gain: 1.3 });
  for (let i = 0; i < 14; i++) key(96.6 + i * 0.2, { pitch: 0.9 + i * 0.06, gain: 0.22 + i * 0.02 });
  put(97.5, 'rise', { long: 2.5, gain: 0.5 });
  pad(96.5, 'C', 3.6, 0.8, 1800);
  // Everybody wants to see it.
  const UP = ['F', 'C', 'Dm', 'Bb', 'F', 'C'];
  put(100, 'crowd', { long: 12.5, gain: 0.8 });
  UP.forEach((chord, i) => { const at = 100 + i * 4; beat(at, 2, 1.05); bass(at, chord, 1.05); pad(at, chord, 4.1, 0.75, 2200); });
  box(100, 'C6 A5 F5 A5 C6 - F6 - E6 C6 G5 C6 E6 - G6 - F6 D6 A5 D6 F6 - A6 -', 0.5, 0.9);
  box(112, 'D6 F6 Bb6 F6 D6 F6 Bb6 F6 C6 F6 A6 F6 C6 F6 A6 F6 E6 G6 C6 G6 E6 G6 C6 G6', 0.5, 0.75);
  for (let i = 0; i < 12; i++) key(112 + i, { deep: 0.6, pitch: 0.8 + (i % 4) * 0.16, gain: 1 });
  put(121, 'rise', { long: 3, gain: 0.45 });
  // And then one more.
  put(124, 'boom', { gain: 0.9 });
  put(126, 'thud', { gain: 0.7 }); put(126, 'hum', { long: 9.8, gain: 0.45 });
  pad(126, 'Gm', 5.2, 0.6, 700); pad(131, 'A', 5, 0.75, 1100);
  box(127, 'D5 - A5 - F5 - C6 - A5 - - - D6 - F6 - E6 -', 0.5, 0.8);
  put(136, 'thud', { gain: 1 });
  return s.sort((a, b) => a.at - b.at);
})();

// --- recording it ----------------------------------------------------------------------------------

const PART = 8, AHEAD = 20;                            // beats, and seconds
/** The score cut into parts of two bars. A part rings on over the ones after it, and they add up to the same sound. */
export const PARTS = [];
for (const n of SCORE) { const i = Math.floor(n.at / PART); while (PARTS.length <= i) PARTS.push({ from: PARTS.length * PART * BEAT, notes: [] }); PARTS[i].notes.push(n); }

/** The whole score as a tape that is recorded while it plays. */
export function tape(strike) {
  const rolls = PARTS.map((p) => ({ ...p, sound: null, node: null, past: false }));
  let main = null, began = null, busy = false, gone = false, at = 0;
  const halt = () => { for (const r of rolls) { const { node } = r; r.node = null; try { node?.stop(); } catch { /* it had already stopped */ } } };
  const self = {
    /** Record what is needed next, one part after the other. */
    async ahead(t) {
      at = t;
      const next = !busy && !gone && rolls.find((r) => !r.sound && !r.past);
      if (!next || next.from > at + AHEAD) return;
      busy = true;
      try { next.sound = await record({ ...next, beat: BEAT }, strike); } catch (e) { console.warn('The film goes on without some of its sound.', e); next.past = true; }
      busy = false;
      self.ahead(at);
    },
    /** Play along with a picture that is `t` seconds in, and return where the picture should be: sound cannot be hurried, so the picture follows it. */
    follow({ ctx, out }, t) {
      if (!main) { main = ctx.createGain(); main.connect(out); }
      began ??= ctx.currentTime - t;
      const now = ctx.currentTime - began, off = now - t;
      for (const r of rolls) {
        const wait = r.from - now;
        if (!r.sound || r.node || wait > 0.6) continue;
        if (-wait >= r.sound.duration) { r.past = true; r.sound = null; continue; }
        const node = (r.node = ctx.createBufferSource()), soft = ctx.createGain();
        node.buffer = r.sound;
        if (wait < 0) { soft.gain.setValueAtTime(0, ctx.currentTime); soft.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.03); }     // joining in halfway should not click
        node.connect(soft).connect(main);
        node.start(ctx.currentTime + Math.max(0, wait), Math.max(0, -wait));
        node.onended = () => { if (r.node === node) { r.past = true; r.sound = null; } };
      }
      return t + (Math.abs(off) > 0.12 ? off : off * 0.06);
    },
    /** The sound has been cut off. It joins in again where the picture is then. */
    lose() { if (began !== null) { began = null; halt(); } },
    stop(fade = 0.35) {
      gone = true;
      if (!main) return;
      const t = main.context.currentTime;
      main.gain.setValueAtTime(1, t);
      main.gain.linearRampToValueAtTime(0.0001, t + fade);
      setTimeout(() => { halt(); main.disconnect(); }, fade * 1000 + 60);
    },
  };
  return self;
}
