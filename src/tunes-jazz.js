// The season as a jazz trio plays it, with a clarinet and a set of vibes that drop in.
// How a tune is written is in tunes.js. The title is the tune of the film again.

import { PARADE, THEME, tune } from './tunes.js';

const SWING = 1 / 3;
const CHARLESTON = [[[0, 0.55], [1.5, 0.5]], [[0.5, 0.4], [2, 0.6]], [[0, 0.55], [1.5, 0.5], [3.5, 0.4]], [[1, 0.4], [2.5, 0.8]]];
const TWO = [[[0, 1.8, 0], [2, 1.8, 7]]];

/** The drummer: a ride cymbal, a hat under the foot on two and four, and a kick you feel more than hear. */
const swing = (drum, bar, n, level = 1) => {
  drum(bar, n, 'ride', 'x...x.o.x...x.o.', 0.85 * level);
  drum(bar, n, 'hat', '....x.......x...', 2 * level);
  drum(bar, n, 'tap', 'x...x...x...x...', 0.3 * level);
  drum(bar, n, 'brush', '......o.........o.............o...............o...........o.o...', 0.55 * level);
};
/** The same drummer with brushes, going round and round. */
const brushes = (drum, bar, n, level = 1) => {
  drum(bar, n, 'brush', 'o...x...o...x.o.', 0.4 * level);
  drum(bar, n, 'hat', '....x.......x...', 1.6 * level);
};

export const jazz = () => ({
  title: tune('Live at the Blue Switch', { bpm: 126, bars: 32, lilt: SWING, soft: 7000, gain: 1.05 }, ({ drum, line, comp, bass, walk }) => {
    const A = 'Dm9 Bbj Gm9 A7 Dm9 Bbj Em7 A7', B = 'F9 C9 Dm9 Bbj Gm9 C9 Em7 A7';
    const HEAD = `${THEME} | D6:3 C6 A5:2 F5:2 | D5 F5 A5 C6 D6:4 | Bb5:2 G5 E5 D5:4 | C#5:3 E5 G5:4`;
    comp(0, A, [[[0, 1.6]], [[0, 0.5], [1.5, 1.6]]], 0.6, 'grand');
    bass(0, A, TWO, { play: 'upright' });
    brushes(drum, 0, 8);
    line(0, 'vibes', HEAD, { level: 0.8 });
    walk(8, `${A} ${B} ${A}`);
    comp(8, `${A} ${B} ${A}`, CHARLESTON, 0.62, 'grand');
    swing(drum, 8, 24);
    line(8, 'reed', HEAD, { level: 0.95 });
    line(16, 'grand', 'A5:3 G5 F5:2 C5:2 | E5:3 D5 C5:4 | F5:3 E5 D5:2 A4:2 | D5:6 -:2 | D5 F5 A5 Bb5 D6:2 Bb5:2 | G5:3 E5 C5:4 | Bb4 D5 E5 G5 Bb5:2 G5:2 | A5:3 G5 E5:2 C#5:2', { level: 1.15 });
    line(24, 'vibes', HEAD, { level: 0.8 });
    line(24, 'reed', '-:4 A4 D5 F5:2 | F5:6 -:2 | D5:4 G5:4 | E5:4 C#5:4 | -:4 F5:2 A5:2 | D5:6 -:2 | G5:4 E5:4 | E5:4 C#5:4', { level: 0.6 });
  }),

  // The bag on the desk, and nobody else is up.
  story: tune('Two in a bag', { bpm: 72, bars: 16, lilt: SWING, soft: 5500 }, ({ drum, line, comp, bass }) => {
    const all = 'Dm9 Gm9 C9 F9 Bbj Em7 A7 Dm9 Gm9 C9 Am7 D7 Gm9 C9 Em7 A7';
    comp(0, all, [[[0, 3.4]], [[0, 1.8], [2.5, 1.3]]], 0.55, 'grand');
    bass(2, all.split(' ').slice(2).join(' '), TWO, { play: 'upright', level: 0.8 });
    brushes(drum, 4, 12, 0.9);
    line(0, 'vibes', 'A5:3 F5 E5:2 D5:2 | Bb5:3 A5 F5:4 | G5:3 E5 D5:2 C5:2 | A5:6 -:2 | D6:3 C6 A5:2 F5:2 | G5:3 E5 D5:4 | C#5:2 E5:2 G5:2 A5:2 | F5:6 -:2', { level: 0.8 });
    line(8, 'reed', 'D5:3 F5 A5:4 | G5:3 E5 Bb4:4 | C5:3 E5 G5:4 | F#5:3 A5 C6:4 | Bb5:3 A5 F5:2 D5:2 | E5:3 G5 C5:4 | D5:2 E5:2 G5:2 Bb5:2 | A5:4 G5:2 E5:2', { level: 0.8 });
    line(8, 'vibes', '-:4 D6:2 A5:2 | -:8 | -:4 C6:2 G5:2 | -:8 | -:4 D6:2 A5:2 | -:8 | -:4 D6:2 G5:2 | -:8', { level: 0.4 });
  }),

  // Six raffles at four percent each.
  drops: tune('Odds against me', { bpm: 114, bars: 32, lilt: SWING, soft: 6000, gain: 0.95 }, ({ drum, line, comp, bass, walk }) => {
    const A = 'Dm9 Dm9 Gm9 A7 Dm9 Bbj Em7 A7', B = 'Gm9 C9 F9 Bbj Gm9 C9 Em7 A7';
    const HEAD = '-:2 D5 F5 A5:3 G5 | F5:2 D5:2 -:4 | -:2 G5 A5 Bb5:3 A5 | G5:2 E5:2 C#5:4 | -:2 D5 F5 A5:3 C6 | D6:3 A5 F5:4 | E5 G5 Bb5 G5 E5:2 D5:2 | C#5:2 E5:2 A4:4';
    bass(0, A, TWO, { play: 'upright' });
    brushes(drum, 0, 8);
    walk(8, `${A} ${B} ${A}`);
    swing(drum, 8, 24, 0.9);
    comp(0, `${A} ${A} ${B} ${A}`, CHARLESTON, 0.6, 'grand');
    line(0, 'vibes', HEAD, { level: 0.8 });
    line(8, 'reed', HEAD, { level: 0.85, up: -12 });
    line(8, 'vibes', '-:8 | -:4 A5 C6 D6:2 | -:8 | -:4 E5 G5 A5:2 | -:8 | -:8 | -:8 | -:4 C#6 E6 A5:2', { level: 0.6 });
    line(16, 'grand', 'Bb5:3 A5 G5:2 F5:2 | E5:3 G5 Bb5:4 | A5:3 G5 F5:2 E5:2 | D5:6 -:2 | D5 F5 A5 Bb5 D6:4 | C6:3 Bb5 G5:2 E5:2 | D5 E5 G5 Bb5 D6:2 Bb5:2 | A5:6 -:2', { level: 1.15 });
    line(24, 'vibes', HEAD, { level: 0.75 });
    line(24, 'reed', HEAD, { level: 0.6, up: -12 });
  }),

  // Twelve bars, twice round. The parcel has been in Memphis since Tuesday.
  mail: tune('Tracking number blues', { bpm: 134, bars: 24, lilt: SWING, soft: 7000, gain: 0.95 }, ({ drum, line, comp, walk }) => {
    const BLUES = 'F7 Bb7 F7 F7 Bb7 Bb7 F7 D7 Gm9 C9 F7 C9';
    walk(0, `${BLUES} ${BLUES}`);
    comp(0, `${BLUES} ${BLUES}`, CHARLESTON, 0.6, 'grand');
    brushes(drum, 0, 4);
    swing(drum, 4, 20);
    line(0, 'reed', 'C5 D5 F5 Ab5 G5 F5 D5:2 | F5:3 Ab5 F5:2 D5:2 | C5 D5 F5 Ab5 G5 F5 D5:2 | F5:4 -:4 | C5 D5 F5 Ab5 G5 F5 D5:2 | Ab5:3 F5 D5:4 | C5 D5 F5 Ab5 G5 F5 D5:2 | A5:3 F#5 D5:4 | Bb5:3 G5 F5:2 D5:2 | E5:3 G5 Bb5:4 | A5 C6 D6 C6 A5 F5 D5:2 | C5:2 E5:2 G5:4', { level: 0.9 });
    line(12, 'vibes', 'F5:2 A5 C6 D6:2 C6 A5 | Ab5 F5 D5 F5 Ab5:4 | A5 C6 D6 F6 D6 C6 A5:2 | G5 F5 Eb5 D5 C5:4 | D5 F5 Ab5 Bb5 D6:2 Bb5:2 | Ab5:3 F5 D5:4 | C5 F5 A5 C6 A5 F5 D5:2 | F#5 A5 C6 Eb6 D6:4 | D6:3 Bb5 G5:2 F5:2 | E5 G5 Bb5 D6 C6:4 | A5:3 G5 F5:2 D5:2 | G5:2 E5:2 C5:4', { level: 0.8 });
  }),

  // Only taken out of the box once.
  market: tune('Lightly used', { bpm: 152, bars: 32, lilt: SWING, soft: 6500, gain: 0.95 }, ({ drum, line, comp, walk }) => {
    const A = 'Gm9 C9 F9 Bbj Em7 A7 Dm9 D7', B = 'Em7 A7 Dm9 Dm9 Gm9 C9 F9 D7';
    const HEAD = 'D6 C6 Bb5 A5 G5:2 D5:2 | E5 G5 Bb5 D6 C6:4 | C6 Bb5 A5 G5 F5:2 C5:2 | D5 F5 A5 C6 Bb5:4 | Bb5 A5 G5 F5 E5:2 Bb4:2 | C#5 E5 G5 Bb5 A5:4 | A5 G5 F5 E5 D5:2 A4:2 | C5 Eb5 F#5 A5 C6:4';
    walk(0, `${A} ${A} ${B} ${A}`);
    comp(0, `${A} ${A} ${B} ${A}`, CHARLESTON, 0.58, 'grand');
    swing(drum, 0, 32, 0.9);
    line(0, 'vibes', '-:4 D6:2 A5:2 | -:8 | -:4 C6:2 G5:2 | -:8 | -:4 Bb5:2 E5:2 | -:8 | -:4 A5:2 E5:2 | -:4 F#5 A5 C6:2', { level: 0.7 });
    line(8, 'reed', HEAD, { level: 0.95 });
    line(16, 'vibes', '-:2 E5 G5 Bb5:2 D6:2 | C#6:3 A5 G5:4 | -:2 D5 F5 A5:2 C6:2 | A5:6 -:2 | -:2 G5 Bb5 D6:2 F6:2 | E6:3 C6 G5:4 | A5:3 C6 E6:2 C6:2 | F#5:2 A5:2 C6:2 Eb6:2', { level: 0.8 });
    line(24, 'grand', HEAD, { level: 0.95 });
    line(24, 'reed', HEAD, { level: 0.7, up: -12 });
  }),

  // Somebody has pushed all the tables together.
  meetup: tune('Table for twelve', { bpm: 172, bars: 32, lilt: SWING, soft: 7500, gain: 1.1 }, ({ drum, line, comp, walk }) => {
    const A = 'F9 Dm9 Gm9 C9 F9 Dm9 Gm9 C9', B = 'Bbj Bbj Am7 D7 Gm9 Gm9 C9 C9';
    const HEAD = 'C6:2 A5 C6 -:2 A5 G5 | F5:2 A5:2 D5:4 | D5 F5 A5 Bb5 -:2 A5 G5 | E5:2 G5:2 C5:4 | C6:2 A5 C6 -:2 A5 G5 | F5:2 A5:2 D6:4 | Bb5 A5 G5 F5 D5:2 F5:2 | G5:2 E5:2 C5:4';
    walk(0, `${A} ${A} ${B} ${A}`);
    comp(0, `${A} ${A} ${B} ${A}`, CHARLESTON, 0.55, 'grand');
    swing(drum, 0, 32);
    line(0, 'grand', HEAD, { level: 1 });
    line(8, 'reed', HEAD, { level: 0.95 });
    line(8, 'brass', '-:8 | -:4 F5 A5 -:2 | -:8 | -:4 E5 G5 -:2 | -:8 | -:4 F5 A5 -:2 | -:8 | -:4 G5 E5 -:2', { level: 0.8 });
    line(16, 'vibes', 'D6:3 C6 Bb5:2 F5:2 | A5:6 -:2 | C6:3 A5 G5:2 E5:2 | F#5:6 -:2 | Bb5:3 A5 G5:2 D5:2 | F5:6 -:2 | E5 G5 Bb5 D6 E6:2 D6:2 | C6:4 Bb5:2 G5:2', { level: 0.8 });
    comp(16, B, [[[0, 0.4], [1.5, 0.4]], [[2.5, 0.4]]], 0.45, 'brass');
    line(24, 'reed', HEAD, { level: 0.9 });
    line(24, 'brass', HEAD, { level: 0.75, up: -12 });
  }),

  won: tune('Standing ovation', { bpm: 118, bars: 16, lilt: SWING, soft: 8000, gain: 1.15 }, ({ drum, line, comp, walk }) => {
    const all = 'F9 C9 Dm9 Bbj F9 C9 Bbj C9';
    walk(0, `${all} ${all}`);
    comp(0, `${all} ${all}`, CHARLESTON, 0.6, 'grand');
    comp(0, `${all} ${all}`, [[[0, 0.5]], [[1.5, 0.4], [2, 0.5]]], 0.45, 'brass');
    swing(drum, 0, 16);
    line(0, 'vibes', `${PARADE} | C6 A5 F5 A5 C6 - F6 - | E6 C6 G5 C6 E6 - C6 - | D6:2 F6:2 D6:2 A5:2 | C6:4 E6:4`, { level: 0.85 });
    line(8, 'reed', 'A5:6 C6:2 | G5:6 E5:2 | F5:6 A5:2 | D5:4 F5:4 | A5:6 C6:2 | G5:6 C6:2 | D6:4 C6:2 A5:2 | G5:4 C6:4', { level: 0.95 });
    line(8, 'brass', 'F5:6 A5:2 | E5:6 C5:2 | D5:6 F5:2 | Bb4:4 D5:4 | F5:6 A5:2 | E5:6 G5:2 | F5:4 A5:2 F5:2 | E5:4 G5:4', { level: 0.7 });
  }),

  // The chairs are up, and the piano is still going.
  closing: tune('One more, then we go', { bpm: 72, bars: 16, lilt: SWING, soft: 4600, gain: 0.88 }, ({ drum, line, comp, bass }) => {
    const all = 'Bbj C9 Am7 Dm9 Bbj C9 F9 F9 Gm9 C9 F9 Dm9 Bbj C9 F9 F9';
    comp(0, all, [[[0, 3.5]], [[0, 1.8], [2, 1.7]]], 0.55, 'grand');
    bass(0, all, [[[0, 3.4, 0]], [[0, 1.8, 0], [2, 1.7, 7]]], { play: 'upright', level: 0.75 });
    drum(4, 12, 'brush', 'o...x...o...x.o.', 0.35);
    line(0, 'grand', 'D5:3 F5 A5:4 | G5:3 E5 C5:4 | E5:3 G5 C5:4 | F5:3 E5 D5:4 | D5:3 F5 A5:4 | C6:3 A5 G5:4 | A5:3 G5 F5:4 | C5:6 -:2', { level: 1.1 });
    line(8, 'reed', 'D5:3 F5 Bb5:4 | G5:3 E5 C5:4 | A5:3 G5 F5:4 | D5:6 -:2 | D5:3 F5 A5:4 | Bb5:3 A5 G5:4 | F5:6 -:2 | -:8', { level: 0.8 });
    line(14, 'grand', '-:4 C5 F5 A5:2 | C6:6 -:2', { level: 0.9 });
  }),
});
