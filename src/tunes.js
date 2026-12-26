// The tunes of the season: one for the title, one for each part of a week, and one for
// each way it can end. Like the film's score they are lists of notes with times in beats,
// for the band in band.js. music.js decides when to play them, and plays them round and round.
//
// These are the lo-fi ones. Every other genre has as many tunes, for the same screens, in a
// file of its own. They are written with `tune` from here, and genres.js lists them.
//
// They are all in F or D minor, and the tune of the film is hidden in most of them.
// Every week is in another key, so that week 7 does not sound like week 1.

import { midi } from './band.js';

// A bass note, and what the piano plays over it. The piano leaves the root out, because the bass has it.
const CHORDS = {
  F9: 'F2 E3 A3 C4 G4', Gm9: 'G2 F3 A3 Bb3 D4', Am7: 'A1 G3 C4 E4 G4', Bbj: 'Bb1 D3 A3 C4 F4', C9: 'C2 E3 Bb3 D4 G4',
  Dm9: 'D2 F3 A3 C4 E4', D7: 'D2 F#3 C4 Eb4 A4', Em7: 'E2 G3 Bb3 D4 E4', A7: 'A1 G3 C#4 F4 A4',
  // A blues, and the chord that city pop borrows.
  F7: 'F2 Eb3 A3 D4 G4', Bb7: 'Bb1 Ab3 C4 D4 F4', Bbm: 'Bb1 G3 C#4 F4',
  // Plain ones, for the synths and the chips.
  Dm: 'D2 A3 D4 F4', Bb: 'Bb1 Bb3 D4 F4', F: 'F2 A3 C4 F4', C: 'C2 G3 C4 E4', Gm: 'G2 G3 Bb3 D4', A: 'A1 A3 C#4 E4', Am: 'A1 A3 C4 E4',
  D: 'D2 A3 D4 F#4', Eb: 'Eb2 G3 Bb3 Eb4', Cm: 'C2 G3 C4 Eb4',
};
const chordOf = (name) => { const [root, ...over] = CHORDS[name].split(' ').map(midi); return { root, over }; };

/** How far each week's music is moved, in semitones. */
const KEYS = [0, 2, -2, 3, -1, 1, -3, 4];
export const keyOf = (week) => KEYS[(week - 1) % KEYS.length];

/**
 * A tune of so many bars of four. `swing` is how late every other sixteenth is, as part of a
 * sixteenth, and `lilt` the same for eighths. `tight` is for machines, which do play exactly in time. `soft` keeps its high notes down, so the keys you press stay clear of it, and
 * `gain` makes it as loud as the others. `write` puts the notes in.
 */
export function tune(name, { bpm, bars, swing = 0, lilt = 0, tight = false, soft = 5000, gain = 1 }, write) {
  const notes = [], long = bars * 4;
  // Nobody plays exactly in time. This is always wrong by the same amount, so a tune is the same every time.
  const loose = (i) => (tight ? 0 : (((i * 7919) % 101) / 101 - 0.5) * 0.024);
  const put = (at, play, how = {}) => {
    const step = Math.round(at * 4), off = step % 2 ? swing / 4 : step % 4 === 2 ? lilt / 2 : 0;
    notes.push({ at: Math.max(0, at + off + loose(notes.length)), play, ...how });
  };
  const band = {
    put,
    /** Drums, one character for each sixteenth: x is a hit, o a softer one. It goes on for `n` bars. */
    drum(bar, n, play, hits, level = 1) {
      for (let i = 0; i < n * 16; i++) { const c = hits[i % hits.length]; if (c !== '.') put(bar * 4 + i / 4, play, { gain: level * (c === 'x' ? 1 : 0.55) }); }
    },
    /** A melody. `A5:3` is held for three steps, `-` is a rest, and a step is an eighth unless `step` says otherwise. */
    line(bar, play, words, { level = 1, step = 0.5, up = 0 } = {}) {
      let at = bar * 4;
      for (const word of words.replaceAll('|', ' ').trim().split(/\s+/)) {
        const [note, n = 1] = word.split(':'), beats = Number(n) * step;
        if (note !== '-') put(at, play, { note: midi(note) + up, long: beats * 0.95, gain: level });
        at += beats;
      }
      return at / 4;                                   // the bar it ends in
    },
    /** One chord a bar. `hits` are when to play it and for how long, for one bar or for several that take turns. */
    comp(bar, chords, hits, level = 1, play = 'keys', more = {}) {
      chords.split(' ').forEach((c, i) => {
        for (const [d, held] of hits[i % hits.length]) chordOf(c).over.forEach((note, k) => put((bar + i) * 4 + d + k * 0.018, play, { note, long: held, gain: level * (k ? 0.85 : 1), ...more }));
      });
    },
    pad(bar, chords, level = 1, bright = 700) { band.comp(bar, chords, [[[0, 4.1]]], level, 'pad', { bright }); },
    /** A bass line: 0 is the root, 7 the fifth and 12 the octave. `lean` ends each bar a semitone away from the next root. */
    bass(bar, chords, steps, { level = 1, play = 'low', lean = false } = {}) {
      const all = chords.split(' ');
      all.forEach((c, i) => {
        const { root } = chordOf(c), next = chordOf(all[(i + 1) % all.length]).root;
        for (const [d, held, over] of steps[i % steps.length]) put((bar + i) * 4 + d, play, { note: root + over, long: held, gain: level });
        if (lean && next !== root) put((bar + i) * 4 + 3.5, play, { note: next + (next > root ? -1 : 1), long: 0.42, gain: level * 0.75 });
      });
    },
    /** A bass that walks: four notes a bar, the last of them right beside the root it is going to. */
    walk(bar, chords, { level = 1, play = 'upright' } = {}) {
      const all = chords.split(' ');
      all.forEach((c, i) => {
        const { root, over } = chordOf(c), next = chordOf(all[(i + 1) % all.length]).root, has = (n) => over.some((o) => (o - root) % 12 === n);
        const third = has(3) ? 3 : 4, fifth = has(6) && !has(7) ? 6 : 7, last = next === root ? fifth : next + (i % 2 ? 1 : -1) - root;
        [[0, third, fifth, last], [0, fifth, 12, last], [12, fifth, third, last], [0, third, fifth, last]][i % 4].forEach((n, k) => put((bar + i) * 4 + k, play, { note: root + n, long: 0.86, gain: level * (k % 2 ? 0.9 : 1) }));
      });
    },
    /** The notes of each chord one after the other. `order` counts them from the lowest, 4 is the lowest an octave up, and `.` is a rest. */
    arp(bar, chords, play, order, { level = 1, step = 0.25, up = 0, held = 0.9, ...more } = {}) {
      chords.split(' ').forEach((c, i) => {
        const { over } = chordOf(c);
        for (let k = 0; k < 4 / step; k++) {
          const n = order[(i * (4 / step) + k) % order.length];
          if (n !== '.') put((bar + i) * 4 + k * step, play, { note: over[n % over.length] + 12 * Math.floor(n / over.length) + up, long: step * held, gain: level * (k % 4 ? 0.82 : 1), ...more });
        }
      });
    },
  };
  write(band);
  return { name, bpm, bars, soft, gain, beat: 60 / bpm, long, notes: notes.sort((a, b) => a.at - b.at) };
}

export const THEME = 'D5 A5 F5 C6 A5 - F5 - | D5 F5 Bb5 A5 F5 - D5 - | G5 Bb5 D6 F6 D6 Bb5 G5 - | A5 C#6 E6 G6 E6 C#6 A5 -';       // from the film
export const PARADE = 'C6 A5 F5 A5 C6 - F6 - | E6 C6 G5 C6 E6 - G6 - | F6 D6 A5 D6 F6 - A6 - | F6 D6 Bb5 D6 F6 - D6 -';          // and this too

export const TUNES = {
  title: tune('Resin Lyfe', { bpm: 80, bars: 24, soft: 6500 }, ({ drum, line, comp, pad, bass }) => {
    const A = 'Dm9 Bbj Gm9 A7', B = 'F9 C9 Dm9 Bbj F9 C9 Gm9 A7', walk = [[[0, 1.6, 0], [2.5, 1.2, 7]]];
    pad(0, `${A} ${A} ${B} ${A} ${A}`, 0.75, 800);
    line(0, 'box', THEME, { level: 0.8 });
    bass(2, 'Gm9 A7', [[[0, 3.4, 0]]], { level: 0.7 });
    line(4, 'box', THEME, { level: 0.85 });
    bass(4, A, walk, { lean: true });
    comp(4, A, [[[0, 1.8], [2.5, 1.2]]], 0.55);
    drum(4, 4, 'tap', 'x.........o.....', 0.7);
    drum(4, 4, 'shaker', 'o.x.', 0.5);
    line(8, 'box', PARADE, { level: 0.6 });
    line(12, 'lead', 'A5:4 C6:4 | G5:6 E5:2 | D5:4 Bb5:4 | A5:4 C#5:4', { level: 0.9 });
    line(12, 'box', 'F5 C5 A4 C5 F5 - A5 - | E5 C5 G4 C5 E5 - G5 - | D5 Bb4 G4 Bb4 D5 - G5 - | C#5 A4 G4 A4 C#5 - E5 -', { level: 0.5 });
    bass(8, B, walk, { lean: true });
    comp(8, B, [[[0, 1.4], [1.5, 0.7], [2.5, 1.2]]], 0.6);
    drum(8, 12, 'tap', 'x......o..x.....', 0.85);
    drum(8, 12, 'brush', '....x.......x...', 0.7);
    drum(8, 12, 'shaker', 'o.x.o.xo', 0.55);
    line(16, 'box', THEME, { level: 0.9 });
    line(16, 'pluck', 'A4:3 D5:3 F5:2 | F4:3 A4:3 D5:2 | A4:3 D5:3 G5:2 | A4:3 C#5:3 E5:2', { level: 0.6 });
    bass(16, A, walk, { lean: true });
    comp(16, A, [[[0, 1.4], [1.5, 0.7], [2.5, 1.2]]], 0.6);
    line(20, 'lead', 'A5:8 | F5:8 | D5:4 A4:4 | C#5:8', { level: 0.8 });
    bass(20, A, [[[0, 3.6, 0]]], { level: 0.7 });
    comp(20, A, [[[0, 3.6]]], 0.55);
  }),

  // You come home with a blind bag, and stay up far too late.
  story: tune('Blind bag', { bpm: 70, bars: 16, soft: 5500, gain: 1.1 }, ({ drum, line, comp, pad, bass }) => {
    const all = 'Dm9 Bbj F9 C9 Dm9 Bbj Gm9 A7 Bbj C9 Am7 Dm9 Gm9 C9 F9 A7';
    pad(0, all, 0.8, 620);
    comp(0, all, [[[0, 3.4]]], 0.45);
    bass(4, all.split(' ').slice(4).join(' '), [[[0, 3.2, 0]], [[0, 1.8, 0], [2, 1.6, 7]]], { level: 0.7 });
    drum(0, 16, 'tick', '....x.......o...', 2);          // the clock on the wall
    line(0, 'box', 'D5:3 A5:5 | F5:3 D5:5 | C5:3 A5:3 G5:2 | E5:6 -:2 | D5:3 A5:3 C6:2 | A5:3 F5:5 | G5:2 F5:2 D5:4 | C#5:6 -:2', { level: 0.75 });
    line(8, 'box', 'D5:2 F5:2 A5:4 | G5:3 E5:5 | E5:2 G5:2 C6:4 | A5:6 -:2 | Bb5:3 A5:3 F5:2 | G5:3 E5:5 | G5:3 C5:3 A4:2 | C#5:2 E5:2 G5:4', { level: 0.8 });
    line(8, 'lead', '-:4 F5:4 | E5:6 -:2 | G5:4 E5:4 | F5:6 -:2 | D5:8 | E5:4 Bb4:4 | A4:8 | -:8', { level: 0.55 });
  }),

  // Late in the evening, looking through the drops.
  drops: tune('One more raffle', { bpm: 82, bars: 32, swing: 0.3, soft: 4200, gain: 0.85 }, ({ drum, line, comp, pad, bass }) => {
    const A = 'Bbj A7 Dm9 C9 Bbj Am7 Gm9 C9', B = 'Gm9 C9 F9 Dm9 Gm9 A7 Dm9 Dm9';
    const lazy = [[[0, 1.5, 0], [1.75, 0.6, 0], [2.5, 0.9, 7]]], piano = [[[0, 1.6], [2.5, 1.2]], [[0, 0.7], [1.5, 2.1]]];
    comp(0, `${A} ${A} ${B} ${A}`, piano, 0.95);
    bass(0, `${A} ${A} ${B}`, lazy, { lean: true });
    bass(24, 'Bbj A7 Dm9 C9', [[[0, 3.2, 0]]], { level: 0.8 });
    bass(28, 'Bbj Am7 Gm9 C9', lazy, { lean: true });
    for (const [bar, n] of [[0, 24], [28, 4]]) {
      drum(bar, n, 'tap', 'x......x..x.....', 0.95);
      drum(bar, n, 'brush', '....x.......x...', 0.85);
      drum(bar, n, 'shaker', 'x.o.x.o.x.o.x.oo', 0.6);
    }
    line(8, 'box', '-:2 D5 F5 A5:2 F5:2 | G5:3 F5 E5:2 C#5:2 | D5 A5 F5 C6 A5:4 | -:2 G5 E5 D5:4 | -:2 D5 F5 A5:2 C6:2 | G5:3 E5 C5:4 | Bb4 D5 F5 A5 F5:2 D5:2 | E5:4 -:4', { level: 0.75 });
    line(16, 'lead', 'D5:3 F5 A5:4 | G5:3 E5 D5:4 | C5:3 E5 G5:4 | F5:2 E5:2 C5:2 A4:2 | A4:2 D5:2 F5:2 A5:2 | G5:3 F5 E5:2 C#5:2 | D5:6 -:2 | -:8', { level: 0.95 });
    line(23, 'box', 'D5 A5 F5 C6 A5 - F5 -', { level: 0.6 });
    pad(24, 'Bbj A7 Dm9 C9', 0.8, 700);
    line(24, 'box', 'D5:4 A5:4 | G5:6 -:2 | D5 A5 F5 C6 A5:4 | G5:3 E5:5', { level: 0.65 });
    line(28, 'pluck', '-:2 F4 A4 D5:4 | -:2 E4 G4 C5:4 | -:2 F4 Bb4 D5:4 | -:2 E4 G4 Bb4:4', { level: 0.6 });
  }),

  // Ten in the morning, and the post is here.
  mail: tune('Sunday post', { bpm: 94, bars: 24, soft: 5500, gain: 1.05 }, ({ drum, line, comp, bass }) => {
    const A = 'F9 Dm9 Gm9 C9 F9 Am7 Bbj C9', B = 'Bbj Am7 Gm9 F9 Bbj A7 Dm9 C9', two = [[[0, 1.2, 0], [2, 1.2, 7]], [[0, 1.2, 0], [2, 0.9, 7], [3, 0.5, 12]]];
    const TUNE = 'C5 F5 A5 C6 A5:2 G5:2 | F5:2 A5 F5 E5:2 D5:2 | D5 G5 Bb5 D6 Bb5:2 A5:2 | G5:2 E5 G5 D5:4 | C5 F5 A5 C6 A5:2 G5:2 | E5:2 G5 E5 C5:4 | D5 F5 Bb5 A5 F5:2 D5:2 | E5:2 G5:2 C5:4';
    comp(0, `${A} ${B} ${A}`, [[[1, 0.45], [3, 0.45]], [[1, 0.45], [2.5, 0.3], [3, 0.6]]], 0.75);
    bass(0, `${A} ${B} ${A}`, two, { level: 0.9 });
    line(0, 'pluck', TUNE, { level: 0.95 });
    line(8, 'box', 'D6:3 C6 A5:2 F5:2 | C6:3 A5 G5:2 E5:2 | Bb5:3 A5 F5:2 D5:2 | A5:4 G5:2 C5:2 | D6:3 C6 A5:2 F5:2 | E5:2 G5:2 C#6:4 | D6:4 A5:2 F5:2 | G5:2 E5:2 D5:4', { level: 0.75 });
    line(16, 'pluck', TUNE, { level: 0.9 });
    line(16, 'lead', 'A4:8 | F4:4 A4:4 | Bb4:8 | G4:8 | A4:8 | G4:8 | F4:4 Bb4:4 | G4:8', { level: 0.7 });
    drum(0, 24, 'shaker', 'x.o.', 0.6);
    drum(4, 20, 'tap', 'x.......x.o.....', 0.75);
    drum(4, 20, 'rim', '....x.......x...', 0.5);
  }),

  // After dinner, and everyone is selling something.
  market: tune('What\'s your best price', { bpm: 104, bars: 32, soft: 5000, gain: 0.9 }, ({ drum, line, comp, bass }) => {
    const A = 'Gm9 C9 F9 Bbj Em7 A7 Dm9 D7', B = 'Bbj C9 Am7 Dm9 Gm9 C9 F9 D7', all = `${A} ${A} ${B} ${A}`;
    const SLY = '- D5 F5 D5 A5:3 F5 | G5:3 E5:5 | - C5 E5 C5 G5:3 E5 | F5:3 D5:5 | - Bb4 D5 Bb4 G5:3 E5 | F5:3 C#5:5 | D5:2 E5:2 F5:2 A5:2 | F#5:3 Eb5 C5:4';
    comp(0, all, [[[0, 1.2], [1.5, 0.4], [2.5, 1.2]], [[0.5, 0.4], [1.5, 1], [3, 0.8]]], 0.8);
    bass(0, all, [[[0, 1.4, 0], [1.5, 0.4, 7], [2, 1.4, 7], [3.5, 0.4, 0]]], { level: 0.9 });
    drum(0, 32, 'tap', 'x.....o.x.....o.', 0.7);
    drum(0, 32, 'rim', 'x.....x.....x.......x.....x.....', 0.45);
    drum(0, 32, 'shaker', 'x.ooo.oo', 0.55);
    line(8, 'lead', SLY, { level: 1 });
    line(16, 'pluck', 'D5:2 F5 A5:2 F5 D5:2 | E5:2 G5 Bb5:2 G5 E5:2 | C5:2 E5 G5:2 E5 C5:2 | F5:2 A5 C6:2 A5 F5:2 | D5:2 F5 A5:2 Bb5 D6:2 | C6:2 Bb5 G5:2 E5 D5:2 | C5:3 A4:5 | -:4 F#5 A5 C6 Eb6', { level: 0.95 });
    line(24, 'lead', SLY, { level: 0.9 });
    line(24, 'pluck', '-:4 D5 F5 - - | -:4 E5 G5 - - | -:4 C5 E5 - - | -:4 D5 F5 - - | -:4 Bb4 D5 - - | -:4 C#5 E5 - - | -:4 F5 A5 - - | -:8', { level: 0.6 });
  }),

  // Saturday night at the meetup.
  meetup: tune('Show and tell', { bpm: 112, bars: 32, soft: 7000, gain: 0.9 }, ({ drum, line, comp, pad, bass }) => {
    const A = 'Bbj C9 Am7 Dm9 Bbj C9 F9 F9', B = 'Gm9 C9 F9 Dm9 Gm9 Am7 Bbj C9', all = `${A} ${A} ${B} ${A}`;
    const TUNE = 'C6 A5 F5 A5 C6 - F6 - | E6 C6 G5 C6 E6 - G6 - | C6 G5 E5 G5 C6 - E6 - | D6 A5 F5 A5 D6 - F6 - | F6:2 D6:2 C6:2 A5:2 | G5:2 C6:2 E6:4 | C6:6 -:2 | -:4 C5 F5 A5 C6';
    pad(0, all, 0.5, 1100);
    comp(0, all, [[[0, 0.5], [0.75, 0.3], [1.5, 0.6], [2.5, 0.5], [3.25, 0.5]], [[0, 0.5], [0.75, 0.3], [1.5, 0.6], [2.75, 1]]], 0.7, 'keys', { bright: 2600 });
    bass(0, all, [[[0, 0.42, 0], [0.5, 0.3, 12], [1.5, 0.3, 12], [2, 0.42, 0], [2.5, 0.3, 12], [3.5, 0.3, 7]]], { play: 'bass', level: 0.6 });
    drum(0, 32, 'kick', 'x...x...x...x...', 0.5);
    drum(4, 28, 'snare', '....x.......x...', 0.5);
    drum(0, 32, 'hat', '..x...x...x...xo', 3.2);
    drum(8, 24, 'shaker', 'oooo', 0.55);
    line(8, 'box', TUNE, { level: 0.75 });
    line(16, 'lead', 'D5:3 F5 Bb5:4 | A5:3 G5 E5:4 | C5:3 E5 A5:4 | G5:3 F5 D5:4 | D5:3 F5 Bb5:4 | C6:3 G5 E5:4 | D5:2 F5:2 A5:2 C6:2 | D6:4 E6:4', { level: 1.1 });
    line(24, 'box', TUNE, { level: 0.75 });
    line(24, 'pluck', TUNE, { level: 0.5, up: -12 });
  }),

  // Eight weeks, and the convention at the end of them.
  won: tune('The convention', { bpm: 96, bars: 16, soft: 8000, gain: 0.9 }, ({ drum, line, comp, pad, bass }) => {
    const all = 'F9 C9 Dm9 Bbj F9 C9 Bbj C9';
    pad(0, `${all} ${all}`, 0.7, 1800);
    comp(0, `${all} ${all}`, [[[0, 1.6], [1.75, 0.6], [2.5, 1.4]]], 0.6);
    bass(0, `${all} ${all}`, [[[0, 0.7, 0], [0.75, 0.2, 0], [1.75, 0.6, 0], [2.5, 0.9, 7], [3.5, 0.4, 12]]], { play: 'bass', level: 0.65 });
    drum(0, 16, 'kick', 'x......o..x.....', 0.6);
    drum(0, 16, 'snare', '....x.......x...', 0.6);
    drum(0, 16, 'hat', 'o.x.', 2.6);
    line(0, 'box', `${PARADE} | C6 A5 F5 A5 C6 - F6 - | E6 C6 G5 C6 E6 - C6 - | D6:2 F6:2 D6:2 A5:2 | C6:4 E6:4`, { level: 0.9 });
    line(8, 'lead', 'A5:6 C6:2 | G5:6 E5:2 | F5:6 A5:2 | D5:4 F5:4 | A5:6 C6:2 | G5:6 C6:2 | D6:4 C6:2 A5:2 | G5:4 C6:4', { level: 1.1 });
    line(8, 'box', 'F5 C5 A4 C5 F5 - A5 - | E5 C5 G4 C5 E5 - G5 - | F5 D5 A4 D5 F5 - A5 - | F5 D5 Bb4 D5 F5 - D5 - | F5 C5 A4 C5 F5 - A5 - | E5 C5 G4 C5 E5 - G5 - | D5 F5 Bb5 F5 D5 F5 Bb5 F5 | E5 G5 C6 G5 E5 G5 C6 G5', { level: 0.6 });
  }),

  // The last night of your first season: the tune of the meetups, slowly, on a piano. Then a music box joins in.
  closing: tune('Same table next year', { bpm: 69, bars: 16, soft: 4600, gain: 0.9 }, ({ line, comp, pad, bass }) => {
    const all = 'Bbj C9 Am7 Dm9 Bbj C9 F9 F9 Gm9 C9 F9 Dm9 Bbj C9 F9 F9';
    pad(0, all, 0.6, 700);
    comp(0, all, [[[0, 3.5]], [[0, 1.8], [2, 1.7]]], 0.65);
    bass(0, all, [[[0, 3.4, 0]], [[0, 1.9, 0], [2, 1.8, 7]]], { level: 0.7 });
    line(0, 'keys', 'D5:2 F5:2 A5:4 | G5:3 E5:5 | C5:2 E5:2 G5:4 | F5:3 D5:5 | D5:2 F5:2 A5:4 | C6:3 G5:5 | A5:6 -:2 | -:4 A5:2 C6:2 | D6:3 Bb5:5 | C6:3 G5:5 | A5:3 F5:5 | D5:6 -:2 | D5:2 F5:2 A5:2 C6:2 | Bb5:3 G5:5 | F5:8 | -:8', { level: 1.2 });
    line(8, 'box', '-:4 D6 F6 -:2 | -:4 E6 G6 -:2 | -:4 C6 F6 -:2 | -:4 A5 D6 -:2 | -:4 D6 F6 -:2 | -:4 E6 G6 -:2 | F6 C6 A5 C6 F5:4 | -:8', { level: 0.55 });
  }),
};

const PART = 8;                                        // beats
/** A tune cut into parts of two bars, to be recorded one at a time. Each rings on over the next. */
export function partsOf({ long, beat, notes }) {
  const parts = Array.from({ length: Math.ceil(long / PART) }, (_, i) => ({ from: i * PART * beat, notes: [] }));
  for (const n of notes) parts[Math.min(parts.length - 1, Math.floor(n.at / PART))].notes.push(n);
  return parts;
}
