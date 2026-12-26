// The season on a sound chip with room for four voices: two pulses, a triangle for the
// bass, and noise. There is no echo in it. How a tune is written is in tunes.js. The title
// is the tune of the film again.

import { PARADE, THEME, tune } from './tunes.js';

const FAT = { duty: 0.5 }, THIN = { duty: 0.125 };
const OCTAVES = [[[0, 0.4, 0], [0.5, 0.4, 12], [1, 0.4, 0], [1.5, 0.4, 12], [2, 0.4, 0], [2.5, 0.4, 12], [3, 0.4, 7], [3.5, 0.4, 12]]], MARCH = [[[0, 0.8, 0], [1, 0.8, 7], [2, 0.8, 12], [3, 0.8, 7]]], GALLOP = [[[0, 0.4, 0], [0.5, 0.2, 0], [0.75, 0.2, 0], [1, 0.4, 0], [1.5, 0.2, 12], [1.75, 0.2, 0], [2, 0.4, 0], [2.5, 0.2, 0], [2.75, 0.2, 0], [3, 0.4, 12], [3.5, 0.4, 7]]];
const CHORD = '0120120120120120';                         // so fast that the notes of a chord run together

/** The noise channel. */
const noise = (drum, bar, n, { kick = 'x.......x.......', snare = '....x.......x...', hat = 'x.o.x.o.x.o.x.oo', level = 1 } = {}) => {
  drum(bar, n, 'bump', kick, 0.9 * level);
  drum(bar, n, 'crunch', snare, 0.9 * level);
  drum(bar, n, 'blip', hat, level);
};
/** The same melody on the other pulse, a little later and quieter. That is how a chip makes an echo. */
const twice = (line, bar, words, { level = 1, up = 0, late = 0.25 } = {}) => { line(bar, 'pulse', words, { level, up }); line(bar + late / 4, 'beep', words, { level: level * 0.42, up }); };

export const chiptune = () => ({
  title: tune('Press any key', { bpm: 128, bars: 32, tight: true, soft: 9000, gain: 1.35 }, ({ drum, line, bass, arp }) => {
    const A = 'Dm Bb Gm A', B = 'F C Dm Bb F C Gm A', all = `${A} ${A} ${B} ${A} ${A} ${A} ${A}`;
    line(0, 'pulse', THEME, { level: 1 });
    bass(0, A, [[[0, 3.6, 0]]], { play: 'tri', level: 0.8 });
    twice(line, 4, THEME);
    bass(4, all.split(' ').slice(4).join(' '), OCTAVES, { play: 'tri', level: 0.85 });
    noise(drum, 4, 28);
    arp(4, all.split(' ').slice(4).join(' '), 'beep', CHORD, { level: 0.6 });
    line(8, 'pulse', 'A5:3 G5 F5:2 C5:2 | E5:3 D5 C5:4 | F5:3 E5 D5:2 F5:2 | D5:6 -:2 | A5 C6 F6 C6 A5:2 F5:2 | G5 C6 E6 C6 G5:2 E5:2 | Bb5:2 A5 G5 D5:2 G5:2 | E5:2 A5:2 C#6:4', { level: 1.05, ...FAT });
    twice(line, 16, THEME);
    twice(line, 20, 'D6:3 C6 A5:2 F5:2 | D5 F5 Bb5 D6 F6:4 | D6 Bb5 G5 Bb5 D5:2 G5:2 | C#5 E5 A5 C#6 E6:4');
    twice(line, 24, THEME, { up: 0 });
    line(24, 'pulse', THEME, { level: 0.6, up: -12, ...FAT });
    twice(line, 28, THEME);
  }),

  // The game is saved. You can turn it off now.
  story: tune('Extra life in a bag', { bpm: 88, bars: 16, tight: true, soft: 6500, gain: 1.3 }, ({ drum, line, bass, arp }) => {
    const all = 'Dm Bb F C Gm Dm Bb A Dm Bb F C Gm Dm Bb A';
    const HEAD = 'A5:4 F5:2 D5:2 | F5:4 D5:4 | C6:4 A5:2 F5:2 | G5:6 -:2 | Bb5:4 G5:2 D5:2 | A5:4 F5:4 | D5:2 F5:2 Bb5:2 D6:2 | C#6:4 A5:4';
    arp(0, all, 'beep', '0.1.2.1.', { level: 0.75 });
    bass(0, all, [[[0, 1.8, 0], [2, 1.8, 7]]], { play: 'tri', level: 0.75 });
    drum(8, 8, 'blip', '....x.......x.o.', 0.8);
    twice(line, 0, HEAD, { level: 0.85, late: 0.5 });
    twice(line, 8, HEAD, { level: 0.85, late: 0.5 });
    line(8, 'pulse', 'F5:4 D5:2 A4:2 | D5:4 Bb4:4 | A5:4 F5:2 C5:2 | E5:6 -:2 | G5:4 D5:2 Bb4:2 | F5:4 D5:4 | Bb4:2 D5:2 F5:2 Bb5:2 | A5:4 E5:4', { level: 0.5, ...THIN });
  }),

  // One credit, nine raffles.
  drops: tune('Insert coin', { bpm: 138, bars: 32, tight: true, soft: 8000, gain: 1.2 }, ({ drum, line, bass, arp }) => {
    const A = 'Dm Dm Bb Bb Gm Gm A A', B = 'F C Dm Bb F C A A', all = `${A} ${A} ${B} ${A}`;
    const HEAD = 'D5 F5 A5 F5 D6 A5 F5 D5 | E5 F5 G5 E5 F5:2 D5:2 | Bb5 F5 D5 F5 Bb5 D6 Bb5 F5 | G5 F5 D5 F5 Bb4:4 | G5 D5 Bb4 D5 G5 Bb5 A5 G5 | D5:2 G5:2 Bb5:2 D6:2 | C#6:2 A5:2 E5:2 G5:2 | A5:6 -:2';
    bass(0, all, OCTAVES, { play: 'tri', level: 0.85 });
    arp(0, all, 'beep', CHORD, { level: 0.6 });
    noise(drum, 0, 32, { kick: 'x.....x.x.......' });
    twice(line, 8, HEAD);
    twice(line, 16, 'C6:3 A5 F5:4 | G5:3 E5 C5:4 | A5:3 F5 D5:2 F5:2 | D5:2 F5:2 Bb5:4 | C6:3 F6 C6:4 | E6:3 C6 G5:4 | E5 A5 C#6 E6 C#6 A5 E5 A5 | C#6:4 E6:4', { late: 0.5 });
    twice(line, 24, HEAD);
    line(24, 'pulse', HEAD, { level: 0.55, up: -12, ...FAT });
  }),

  // You hold it over your head.
  mail: tune('You got a small parcel', { bpm: 146, bars: 24, tight: true, soft: 9000, gain: 1.2 }, ({ drum, line, bass, arp }) => {
    const A = 'F Dm Bb C F Dm Gm C', B = 'Bb C Am Dm Bb C F F', all = `${A} ${B} ${A}`;
    const HEAD = 'F5 F5 A5 C6 - C6 A5 F5 | D5 F5 A5:2 F5:4 | Bb5 Bb5 D6 F6 - D6 Bb5 F5 | G5 C6 E6:2 C6:4 | F5 F5 A5 C6 - F6 C6 A5 | D6 C6 A5 F5 D5:4 | G5 Bb5 D6 Bb5 G5 F5 D5 F5 | E5:2 G5:2 C5:4';
    bass(0, all, MARCH, { play: 'tri', level: 0.85 });
    arp(0, all, 'beep', '..0...1...0...2.', { level: 0.85, held: 0.7 });
    noise(drum, 0, 24, { hat: '..x...x...x...x.' });
    twice(line, 0, HEAD);
    line(8, 'pulse', 'D6:3 C6 Bb5:2 F5:2 | E6:3 D6 C6:2 G5:2 | C6:3 A5 E5:4 | F5 A5 D6 A5 F5:4 | D6:3 C6 Bb5:2 D6:2 | E6:2 C6:2 G5:2 E5:2 | F5 A5 C6 F6 A6 F6 C6 A5 | F6:4 -:4', { level: 0.95, ...FAT });
    twice(line, 16, HEAD);
    line(16, 'pulse', 'C5:4 A4:4 | A4:4 D5:4 | D5:4 F5:4 | E5:4 G5:4 | C5:4 A4:4 | A4:4 F4:4 | Bb4:4 D5:4 | C5:4 E5:4', { level: 0.5, ...FAT });
  }),

  // It is a secret to everybody what he paid for these.
  market: tune('The keycap shop', { bpm: 116, bars: 32, tight: true, lilt: 1 / 3, soft: 8000, gain: 1.25 }, ({ drum, line, bass, arp }) => {
    const A = 'F D Gm C F D Gm C', B = 'Bb Bb F F Gm C F C', all = `${A} ${A} ${B} ${A}`;
    const HEAD = 'A5:2 C6 A5 F5:2 C5:2 | F#5:2 A5 F#5 D5:4 | G5:2 Bb5 G5 D5:2 Bb4:2 | E5 G5 C6 G5 E5:2 C5:2 | A5:2 C6 A5 F5:2 A5:2 | D6:2 C6 A5 F#5:4 | G5 A5 Bb5 D6 Bb5:2 G5:2 | C6:2 G5:2 E5:4';
    bass(0, all, MARCH, { play: 'tri', level: 0.85 });
    arp(0, all, 'beep', '.0.2.1.2', { level: 0.85, step: 0.5, held: 0.5 });
    drum(0, 32, 'blip', '....x.....o.x...', 1.2);
    drum(8, 24, 'bump', 'x.......x.......', 0.7);
    drum(8, 24, 'crunch', '....x.......x...', 0.45);
    twice(line, 0, HEAD, { level: 0.9, late: 0.5 });
    twice(line, 8, HEAD, { late: 0.5 });
    line(8, 'pulse', 'F5:4 A4:4 | D5:4 A4:4 | Bb4:4 G4:4 | G4:4 C5:4 | F5:4 C5:4 | A4:4 D5:4 | Bb4:4 D5:4 | E5:4 C5:4', { level: 0.5, ...FAT });
    line(16, 'pulse', '- D5 F5 Bb5 - Bb5 F5 D5 | D6:3 Bb5 F5:4 | - C5 F5 A5 - A5 F5 C5 | C6:3 A5 F5:4 | D5 G5 Bb5 G5 D5:2 G5:2 | E5 G5 C6 G5 E5:2 G5:2 | A5 C6 F6 C6 A5:2 F5:2 | G5:2 E5:2 C5:4', { level: 1, ...FAT });
    twice(line, 24, HEAD, { late: 0.5 });
  }),

  // He has a full board and two forms.
  meetup: tune('Boss table', { bpm: 158, bars: 32, tight: true, soft: 9500, gain: 1.25 }, ({ drum, line, bass, arp }) => {
    const A = 'Dm Dm Bb C Dm Dm Bb A', B = 'Gm Gm Dm Dm Bb Bb A A', all = `${A} ${A} ${B} ${A}`;
    const HEAD = 'D5 D5 D6 D5 C6 D5 A5 D5 | F5 G5 A5 F5 D5:4 | Bb4 D5 F5 Bb5 F5 D5 F5 Bb5 | C5 E5 G5 C6 G5 E5 G5 C6 | D5 D5 D6 D5 C6 D5 A5 D5 | F5 A5 D6 F6 D6:4 | Bb5 F6 D6 Bb5 F5 Bb5 D6 F6 | E6 C#6 A5 E5 A5:4';
    bass(0, all, GALLOP, { play: 'tri', level: 0.9 });
    arp(0, all, 'beep', CHORD, { level: 0.6 });
    noise(drum, 0, 32, { kick: 'x..x..x.x..x..x.', snare: '....x.......x..o' });
    line(0, 'pulse', HEAD, { level: 0.8, ...THIN });
    twice(line, 8, HEAD);
    twice(line, 16, 'G5:3 Bb5 D6:4 | Bb5:3 G5 D5:4 | F5:3 A5 D6:4 | A5:3 F5 D5:4 | D5:3 F5 Bb5:4 | D6:3 Bb5 F5:4 | E5:3 A5 C#6:4 | E6:4 C#6:4', { late: 0.5 });
    line(16, 'pulse', 'Bb4:3 D5 G5:4 | G5:3 D5 Bb4:4 | A4:3 D5 F5:4 | F5:3 D5 A4:4 | Bb4:3 D5 F5:4 | Bb5:3 F5 D5:4 | C#5:3 E5 A5:4 | C#6:4 A5:4', { level: 0.55, ...FAT });
    twice(line, 24, HEAD);
    line(24, 'pulse', HEAD, { level: 0.6, up: -12, ...FAT });
  }),

  won: tune('One hundred percent', { bpm: 136, bars: 16, tight: true, soft: 9500, gain: 1.5 }, ({ drum, line, bass, arp }) => {
    const all = 'F C Dm Bb F C Bb C', HEAD = `${PARADE} | C6 A5 F5 A5 C6 - F6 - | E6 C6 G5 C6 E6 - C6 - | D6:2 F6:2 D6:2 A5:2 | C6:4 E6:4`;
    bass(0, `${all} ${all}`, OCTAVES, { play: 'tri', level: 0.85 });
    arp(0, `${all} ${all}`, 'beep', CHORD, { level: 0.55 });
    noise(drum, 0, 16, { snare: '....x.......x.xx' });
    twice(line, 0, HEAD);
    twice(line, 8, HEAD, { level: 0.9 });
    line(8, 'pulse', 'A5:6 C6:2 | G5:6 E5:2 | F5:6 A5:2 | D5:4 F5:4 | A5:6 C6:2 | G5:6 C6:2 | D6:4 C6:2 A5:2 | G5:4 C6:4', { level: 0.7, ...FAT });
  }),

  // The credits, with everybody you met.
  closing: tune('Thank you for playing', { bpm: 92, bars: 16, tight: true, soft: 5500, gain: 1.45 }, ({ line, bass, arp }) => {
    const all = 'Bb C Am Dm Bb C F F Gm C F Dm Bb C F F';
    arp(0, all, 'beep', '0.1.2.1.', { level: 0.6 });
    bass(0, all, [[[0, 3.7, 0]]], { play: 'tri', level: 0.7 });
    twice(line, 0, 'D5:3 F5 Bb5:4 | G5:3 E5 C5:4 | C5:3 E5 A5:4 | F5:3 A5 D5:4 | D5:3 F5 Bb5:4 | C6:3 G5 E5:4 | A5:3 C6 F5:4 | -:4 A5:2 C6:2 | D6:3 Bb5 G5:4 | C6:3 G5 E5:4 | A5:3 F5 C5:4 | D5:6 -:2 | D5 F5 Bb5 D6 Bb5:4 | C6:3 G5 E5:4 | F5:6 -:2 | -:8', { level: 0.85, late: 0.5 });
  }),
});
