// The season as the music of a film from 1985, with a car in it: arpeggios, a bass that
// never stops, and a snare drum in a very large room. How a tune is written is in tunes.js.
// The title is the tune of the film again.

import { PARADE, THEME, tune } from './tunes.js';

const each = (n, f) => Array.from({ length: n }, (_, i) => f(i));
// Bass lines: sixteenths that gallop, eighths that jump an octave, and one long note.
const ENGINE = [each(16, (i) => [i / 4, 0.18, i % 4 === 2 ? 12 : 0])], JUMP = [each(8, (i) => [i / 2, 0.36, i % 2 ? 12 : 0])], LONG = [[[0, 3.7, 0]]];
const UP = '0123456543210123', ROLL = '0246024613571357', FALL = '6543210.6543210.';

/** The drum machine. The toms fall down the stairs at the end of every eight bars. */
const machine = (band, bar, n, { kick = 'x.......x.......', level = 1, hat = '..x...x...x...x.' } = {}) => {
  band.drum(bar, n, 'punch', kick, 0.8 * level);
  band.drum(bar, n, 'gated', '....x.......x...', 0.6 * level);
  band.drum(bar, n, 'hat', hat, 2.2 * level);
  for (let b = bar + 7; b < bar + n; b += 8) ['A3', 'A3', 'F3', 'F3', 'D3', 'D3'].forEach((note, i) => band.line(b, 'tom', `${`- `.repeat(10 + i)}${note}`, { level: 0.6 * level, step: 0.25 }));
};

export const synthwave = () => ({
  title: tune('Cast in neon', { bpm: 96, bars: 32, tight: true, soft: 8000, gain: 0.9 }, (band) => {
    const { line, pad, bass, arp } = band, A = 'Dm Bb Gm A', B = 'F C Dm Bb F C Gm A', all = `${A} ${A} ${A} ${A} ${B} ${A} ${A}`;
    pad(0, all, 0.9, 1100);
    arp(0, all, 'arp', UP, { level: 0.5, up: 12, bright: 2000 });
    bass(4, all.split(' ').slice(4, 8).join(' '), JUMP, { play: 'bass', level: 0.4 });
    bass(8, all.split(' ').slice(8).join(' '), ENGINE, { play: 'bass', level: 0.45 });
    band.drum(4, 4, 'punch', 'x...x...x...x...', 0.5);
    machine(band, 8, 24);
    line(4, 'glass', THEME, { level: 0.8 });
    line(8, 'saw', THEME, { level: 1 });
    line(12, 'saw', THEME, { level: 1 });
    line(16, 'saw', 'A5:3 G5 F5:2 C5:2 | E5:6 C5:2 | F5:3 E5 D5:2 F5:2 | D5:6 -:2 | A5:3 C6 F6:4 | E6:3 D6 C6:4 | Bb5:3 A5 G5:2 D5:2 | E5:4 C#5:4', { level: 1.1 });
    line(24, 'saw', THEME, { level: 1 });
    line(24, 'glass', THEME, { level: 0.8, up: -12 });
    line(28, 'saw', THEME, { level: 0.8 });
    line(28, 'saw', 'D5:8 | D5:8 | Bb4:8 | C#5:8', { level: 0.8 });
  }),

  // One purple tube light, and it hums.
  story: tune('Blacklight', { bpm: 76, bars: 16, tight: true, soft: 5500, gain: 0.95 }, ({ drum, line, pad, bass, arp }) => {
    const all = 'Dm Dm Bb Bb F F C C Gm Gm Dm Dm Bb Bb A A';
    pad(0, all, 1.1, 800);
    arp(0, all, 'arp', '0.2.4.2.1.3.5.3.', { level: 0.45, up: 12, bright: 1500 });
    bass(4, all.split(' ').slice(4).join(' '), LONG, { play: 'bass', level: 0.3 });
    drum(4, 12, 'tap', 'x..x............', 0.7);
    line(0, 'glass', 'D5:6 A5:2 | F5:8 | D5:6 F5:2 | Bb5:6 A5:2 | C6:6 A5:2 | F5:8 | G5:6 E5:2 | C5:8 | Bb4:4 D5:4 | G5:6 F5:2 | A5:6 F5:2 | D5:8 | D5:4 F5:4 | Bb5:4 D6:4 | C#6:6 A5:2 | E5:8', { level: 0.95 });
    line(8, 'saw', 'G4:8 | Bb4:8 | A4:8 | F4:8 | F4:8 | D5:8 | E5:8 | C#5:8', { level: 0.6 });
  }),

  // 00:00:09. 00:00:08.
  drops: tune('Countdown timer', { bpm: 104, bars: 32, tight: true, soft: 6500, gain: 0.85 }, (band) => {
    const { drum, line, pad, bass, arp } = band, A = 'Dm F C Gm Dm F C A', B = 'Bb C Dm Dm Bb C A A', all = `${A} ${A} ${B} ${A}`;
    const HEAD = '-:4 D5:2 F5:2 | A5:6 G5 F5 | G5:6 E5 D5 | D5:8 | -:4 F5:2 A5:2 | C6:6 A5 G5 | G5:4 E5:4 | E5:4 C#5:4';
    arp(0, all, 'arp', ROLL, { level: 0.55, up: 12 });
    pad(0, all, 0.7, 900);
    drum(0, 32, 'tick', 'x...x...x...x...', 0.7);
    bass(4, all.split(' ').slice(4).join(' '), ENGINE, { play: 'bass', level: 0.45 });
    machine(band, 8, 24, { level: 0.9 });
    line(8, 'saw', HEAD, { level: 0.95 });
    line(16, 'saw', 'D6:4 Bb5:2 F5:2 | E6:4 C6:2 G5:2 | F6:3 E6 D6:4 | A5:8 | D6:4 F6:4 | E6:4 G5:4 | E6:3 C#6 A5:4 | A5:2 C#6:2 E6:4', { level: 0.9 });
    line(24, 'saw', HEAD, { level: 0.95 });
    line(24, 'glass', 'D6 - A5 - F5 - A5 - | C6 - A5 - F5 - A5 - | E6 - C6 - G5 - C6 - | D6 - Bb5 - G5 - Bb5 - | D6 - A5 - F5 - A5 - | C6 - A5 - F5 - A5 - | E6 - C6 - G5 - C6 - | C#6 - A5 - E5 - A5 -', { level: 0.5 });
  }),

  // Nine stops away.
  mail: tune('Out for delivery', { bpm: 112, bars: 24, tight: true, soft: 7500, gain: 0.8 }, (band) => {
    const { line, pad, bass, arp } = band, A = 'F C Dm Bb F C Bb C', B = 'Bb F Gm Dm Bb F C C', all = `${A} ${B} ${A}`;
    const HEAD = 'F5 A5 C6 A5 F5:2 C5:2 | E5 G5 C6 G5 E5:2 C5:2 | D5 F5 A5 F5 D5:2 A4:2 | D5:3 F5 Bb5:4 | F5 A5 C6 F6 C6:2 A5:2 | G5 C6 E6 C6 G5:2 E5:2 | D5 F5 Bb5 D6 Bb5:2 F5:2 | E5:2 G5:2 C6:4';
    pad(0, all, 0.6, 1400);
    arp(0, all, 'arp', UP, { level: 0.4, up: 12, bright: 3000 });
    bass(0, all, JUMP, { play: 'bass', level: 0.42 });
    machine(band, 4, 20, { kick: 'x...x...x...x...', level: 0.85 });
    line(0, 'glass', HEAD, { level: 0.95 });
    line(8, 'saw', 'D6:4 F6:4 | C6:6 A5:2 | Bb5:4 D6:4 | A5:6 F5:2 | D6:4 Bb5:4 | A5:4 C6:4 | G5:4 C6:4 | E6:8', { level: 0.9 });
    line(16, 'saw', HEAD, { level: 0.9 });
    line(16, 'glass', HEAD, { level: 0.6 });
  }),

  // They have seen your listing. They have not said anything.
  market: tune('Price check', { bpm: 100, bars: 32, tight: true, soft: 6500, gain: 0.85 }, (band) => {
    const { line, pad, bass, arp } = band, A = 'Gm Eb Bb F Gm Eb Cm D', B = 'Eb F Gm Gm Eb F D D', all = `${A} ${A} ${B} ${A}`;
    const HEAD = 'G5:3 D5 Bb4:2 D5:2 | Eb5:3 G5 Bb5:4 | F5:3 D5 Bb4:2 D5:2 | C5:3 F5 A5:4 | G5:3 D5 Bb4:2 D5:2 | Eb5:3 G5 Bb5:2 C6:2 | C6:3 G5 Eb5:4 | D5:2 F#5:2 A5:4';
    pad(0, all, 0.7, 950);
    arp(0, all, 'arp', FALL, { level: 0.5, up: 12, bright: 2200 });
    bass(0, all, [[[0, 0.6, 0], [0.75, 0.6, 0], [1.5, 0.4, 0], [2, 0.6, 0], [2.75, 0.6, 12], [3.5, 0.4, 0]]], { play: 'bass', level: 0.48 });
    machine(band, 0, 32, { kick: 'x.....x...x.....', level: 0.85 });
    line(8, 'saw', HEAD, { level: 0.95 });
    line(16, 'saw', 'Bb5:4 G5:4 | C6:4 A5:4 | D6:3 Bb5 G5:4 | D5:6 -:2 | G5:4 Bb5:4 | A5:4 C6:4 | D6:4 C6:2 A5:2 | F#5:8', { level: 1 });
    line(24, 'saw', HEAD, { level: 0.85 });
    line(24, 'glass', HEAD, { level: 0.75, up: -12 });
  }),

  // Sixteen million colours, all of them on.
  meetup: tune('Full RGB', { bpm: 118, bars: 32, tight: true, soft: 9000, gain: 0.9 }, (band) => {
    const { drum, line, pad, bass, arp } = band, A = 'Dm Dm Bb Bb F F C C', B = 'Gm Bb F C Gm Bb A A', all = `${A} ${A} ${B} ${A}`;
    const HEAD = 'D5 D5 A5 D5 C6 D5 A5 F5 | D5 D5 A5 D5 G5:2 F5 E5 | D5 D5 F5 D5 Bb5 D5 A5 F5 | D5 D5 F5 D5 A5:2 F5 D5 | C5 C5 F5 C5 A5 C5 G5 F5 | C5 C5 F5 C5 C6:2 A5 G5 | C5 C5 E5 C5 G5 C5 E5 D5 | C5:2 E5:2 G5:2 C6:2';
    pad(0, all, 0.65, 1500);
    bass(0, all, ENGINE, { play: 'bass', level: 0.45 });
    arp(8, all.split(' ').slice(8).join(' '), 'arp', ROLL, { level: 0.4, up: 12, bright: 3200 });
    machine(band, 0, 32, { kick: 'x...x...x...x...', level: 0.9 });
    drum(8, 24, 'open', '..x...x...x...x.', 0.6);
    line(0, 'arp', HEAD, { level: 1 });
    line(8, 'saw', HEAD, { level: 0.9 });
    line(16, 'saw', 'D6:6 Bb5:2 | F6:6 D6:2 | C6:6 A5:2 | G5:6 E5:2 | D6:6 Bb5:2 | F6:4 D6:4 | E6:6 C#6:2 | A5:8', { level: 1 });
    line(24, 'saw', HEAD, { level: 0.85 });
    line(24, 'glass', HEAD, { level: 0.75 });
  }),

  won: tune('One of one', { bpm: 108, bars: 16, tight: true, soft: 9000, gain: 0.95 }, (band) => {
    const { line, pad, bass, arp } = band, all = 'F C Dm Bb F C Bb C';
    pad(0, `${all} ${all}`, 0.8, 1800);
    bass(0, `${all} ${all}`, JUMP, { play: 'bass', level: 0.45 });
    arp(8, all, 'arp', UP, { level: 0.4, up: 12, bright: 3200 });
    machine(band, 0, 16, { kick: 'x...x...x...x...' });
    line(0, 'glass', `${PARADE} | C6 A5 F5 A5 C6 - F6 - | E6 C6 G5 C6 E6 - C6 - | D6:2 F6:2 D6:2 A5:2 | C6:4 E6:4`, { level: 1 });
    line(8, 'saw', 'A5:6 C6:2 | G5:6 E5:2 | F5:6 A5:2 | D5:4 F5:4 | A5:6 C6:2 | G5:6 C6:2 | D6:4 C6:2 A5:2 | G5:4 C6:4', { level: 1 });
    line(8, 'saw', 'F5:6 A5:2 | E5:6 C5:2 | D5:6 F5:2 | Bb4:4 D5:4 | F5:6 A5:2 | E5:6 G5:2 | F5:4 A5:2 F5:2 | E5:4 G5:4', { level: 0.7 });
  }),

  // Everybody drives home the same way for a while.
  closing: tune('Tail lights', { bpm: 78, bars: 16, tight: true, soft: 4800 }, ({ line, pad, bass, arp }) => {
    const all = 'Bb C Am Dm Bb C F F Gm C F Dm Bb C F F';
    pad(0, all, 1.2, 800);
    bass(0, all, LONG, { play: 'bass', level: 0.3 });
    arp(4, all.split(' ').slice(4).join(' '), 'arp', '0...2...4...2...', { level: 0.4, up: 12, bright: 1500 });
    line(0, 'saw', 'D5:4 F5:4 | G5:6 E5:2 | C5:4 E5:4 | F5:6 D5:2 | D5:4 F5:4 | C6:6 G5:2 | A5:8 | -:4 A5:2 C6:2 | D6:6 Bb5:2 | C6:6 G5:2 | A5:6 F5:2 | D5:8 | D5:4 F5:4 | G5:6 E5:2 | F5:8 | -:8', { level: 0.85 });
  }),
});
