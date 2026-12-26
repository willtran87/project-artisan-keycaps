// The season as a record from Tokyo in 1983: slap bass, bright electric piano and brass.
// How a tune is written is in tunes.js. The title is the tune of the film again.

import { PARADE, THEME, tune } from './tunes.js';

// Bass lines, and when the piano comes in ahead of the beat.
const FUNK = [[[0, 0.4, 0], [0.75, 0.2, 0], [1.5, 0.3, 12], [2, 0.4, 0], [2.75, 0.2, 7], [3.25, 0.2, 10], [3.5, 0.3, 12]], [[0, 0.4, 0], [0.75, 0.2, 12], [1.75, 0.4, 0], [2.5, 0.3, 7], [3, 0.2, 12], [3.5, 0.3, 7]]];
const EASY = [[[0, 1.2, 0], [1.5, 0.4, 0], [2.5, 0.9, 7], [3.5, 0.3, 12]]];
const DISCO = [[[0, 0.35, 0], [0.5, 0.25, 12], [1, 0.35, 0], [1.5, 0.25, 12], [2, 0.35, 0], [2.5, 0.25, 12], [3, 0.35, 7], [3.5, 0.25, 12]]];
const AHEAD = [[[0, 0.9], [1.5, 0.35], [2.75, 1]], [[0.5, 0.4], [1.5, 0.9], [3, 0.4]]];

/** The drum machine: a clap with the snare, a hat that opens before the beat, and somebody's muted guitar. */
const groove = (drum, bar, n, kick = 'x.....x.x.......x..x....x.....x.', level = 1) => {
  drum(bar, n, 'punch', kick, 0.75 * level);
  drum(bar, n, 'crack', '....x.......x...', 0.75 * level);
  drum(bar, n, 'clap', '....x.......x...', 0.35 * level);
  drum(bar, n, 'hat', 'x.o.x.o.x.o.x...', 2.2 * level);
  drum(bar, n, 'open', '..............x.', 0.8 * level);
};
const guitar = (arp, bar, chords, level = 0.6) => arp(bar, chords, 'strum', '..2.3.2...3.2.3.', { level, up: 12 });

export const citypop = () => ({
  title: tune('Plastic Lyfe', { bpm: 108, bars: 32, swing: 0.12, soft: 8500, gain: 0.9 }, ({ drum, line, comp, pad, bass, arp }) => {
    const A = 'Dm9 Bbj Gm9 A7', B = 'Bbj C9 Am7 Dm9 Bbj C9 F9 F9';
    const CHORUS = 'D5 F5 A5 D6 -:2 C6 A5 | G5:3 E5 C5:2 D5 E5 | G5:3 E5 -:2 C5 E5 | F5:3 A5 D5:4 | D5 F5 A5 D6 -:2 C6 D6 | E6:3 C6 G5:2 A5 Bb5 | A5:3 G5 F5:2 G5:2 | A5:6 -:2';
    pad(0, `${A} ${A}`, 0.7, 1200);
    line(0, 'glass', THEME, { level: 0.9 });
    line(4, 'glass', THEME, { level: 0.9 });
    bass(4, A, EASY, { play: 'slap', level: 0.8 });
    drum(4, 4, 'hat', 'x.o.x.o.x.o.x.o.', 2);
    comp(8, `${B} ${A} ${A} ${B}`, AHEAD, 0.7, 'glass');
    bass(8, `${B} ${A} ${A} ${B}`, FUNK, { play: 'slap', level: 0.85 });
    groove(drum, 8, 24);
    guitar(arp, 8, `${B} ${A} ${A} ${B}`);
    line(8, 'saw', CHORUS, { level: 0.95 });
    line(16, 'glass', THEME, { level: 0.95 });
    line(20, 'brass', THEME, { level: 0.85 });
    comp(16, `${A} ${A}`, [[[3.5, 0.3]], [[0, 0.3], [1.5, 0.3]]], 0.5, 'brass');
    pad(24, B, 0.5, 1500);
    line(24, 'saw', CHORUS, { level: 1 });
    comp(24, B, [[[0, 0.3]], [[3, 0.25], [3.5, 0.3]]], 0.5, 'brass');
  }),

  // The last bus, with your forehead on the glass.
  story: tune('Window seat', { bpm: 84, bars: 16, swing: 0.15, soft: 6000, gain: 0.95 }, ({ drum, line, comp, pad, bass }) => {
    const all = 'Bbj Am7 Gm9 C9 F9 Dm9 Em7 A7 Bbj Am7 Gm9 C9 F9 Dm9 Gm9 C9';
    pad(0, all, 0.75, 900);
    comp(0, all, [[[0, 1.6], [2.5, 1.2]]], 0.5, 'glass');
    bass(4, all.split(' ').slice(4).join(' '), EASY, { play: 'slap', level: 0.6 });
    drum(4, 12, 'punch', 'x.........x.....', 0.5);
    drum(4, 12, 'crack', '....x.......x...', 0.35);
    drum(0, 16, 'shaker', 'x.o.x.o.x.o.x.oo', 0.6);
    line(0, 'glass', '-:2 F5 A5 D6:3 C6 | G5:4 E5:4 | -:2 D5 F5 Bb5:3 A5 | G5:6 -:2 | -:2 C5 F5 A5:3 G5 | F5:3 E5 D5:4 | E5:2 G5:2 Bb5:3 G5 | A5:6 -:2', { level: 0.95 });
    line(8, 'saw', 'D5:4 F5:4 | E5:6 -:2 | F5:4 D5:4 | E5:6 -:2 | A5:4 G5:4 | F5:6 -:2 | Bb5:3 A5 F5:2 D5:2 | G5:4 E5:4', { level: 0.7 });
    line(8, 'glass', '-:4 A5 F5 D5:2 | -:4 G5 E5 C5:2 | -:4 A5 F5 D5:2 | -:4 G5 E5 C5:2 | -:4 C6 A5 F5:2 | -:4 A5 F5 D5:2 | -:8 | -:4 D5 E5 G5:2', { level: 0.55 });
  }),

  // Card details at 11:59.
  drops: tune('Midnight checkout', { bpm: 100, bars: 32, swing: 0.15, soft: 7000, gain: 0.85 }, ({ drum, line, comp, bass, arp }) => {
    const A = 'Dm9 Dm9 Gm9 Gm9 Bbj A7 Dm9 A7', B = 'Bbj C9 Am7 Dm9 Gm9 C9 F9 A7';
    const VERSE = '-:3 A5 C6:2 A5 G5 | F5:2 D5 F5 -:4 | -:3 Bb5 D6:2 Bb5 A5 | G5:2 D5 F5 -:4 | F5:3 D5 F5:2 A5:2 | G5:3 E5 C#5:4 | D5 F5 A5 C6 -:2 A5:2 | G5:2 E5:2 C#5:4';
    comp(0, `${A} ${A} ${B} ${A}`, AHEAD, 0.65, 'glass');
    bass(0, `${A} ${A} ${B} ${A}`, FUNK, { play: 'slap', level: 0.85 });
    groove(drum, 0, 32, 'x......xx.......x..x..x.x.......', 0.9);
    guitar(arp, 0, `${A} ${A} ${B} ${A}`, 0.7);
    line(8, 'glass', VERSE, { level: 0.95 });
    line(16, 'saw', 'D6:3 C6 A5:2 F5:2 | G5:3 E5 C5:4 | C6:3 G5 E5:4 | F5:2 A5:2 D6:4 | Bb5:3 A5 F5:2 D5:2 | E5:3 G5 C6:4 | A5:3 C6 G5:4 | E5:2 G5:2 A5:4', { level: 0.9 });
    comp(16, B, [[[0, 0.3]], [[2.5, 0.25], [3.5, 0.25]]], 0.45, 'brass');
    line(24, 'glass', VERSE, { level: 0.9 });
    line(24, 'brass', '-:8 | -:4 A5 C6 -:2 | -:8 | -:4 Bb5 D6 -:2 | -:8 | -:8 | -:4 F5 A5 -:2 | -:8', { level: 0.7 });
  }),

  // Slippers on, down the stairs.
  mail: tune('Doorstep', { bpm: 116, bars: 24, swing: 0.1, soft: 8000, gain: 0.8 }, ({ drum, line, comp, bass, arp }) => {
    const A = 'F9 Bbj Am7 Dm9 Gm9 C9 F9 C9', B = 'Bbj Bbm F9 D7 Gm9 C9 F9 C9';
    const VERSE = 'C6:2 A5 F5 -:2 G5 A5 | D6:3 C6 A5:2 F5:2 | G5:2 E5 C5 -:2 D5 E5 | F5:3 A5 D5:4 | Bb5:2 A5 G5 F5:2 D5:2 | E5 G5 C6 D6 E6:2 D6:2 | C6:3 A5 G5:2 F5:2 | G5:6 -:2';
    comp(0, `${A} ${B} ${A}`, AHEAD, 0.65, 'glass');
    bass(0, `${A} ${B} ${A}`, FUNK, { play: 'slap', level: 0.8 });
    drum(0, 4, 'hat', 'x.o.x.o.x.o.x.o.', 2);
    groove(drum, 4, 20, 'x.....x.x.....x.', 0.9);
    guitar(arp, 4, `${A} ${B} ${A}`.split(' ').slice(4).join(' '));
    line(0, 'glass', VERSE, { level: 0.95 });
    line(8, 'saw', 'D6:3 F6 D6:2 A5:2 | C#6:3 F6 C#6:2 Bb5:2 | C6:3 A5 G5:4 | F#5:3 A5 C6:4 | Bb5:3 D6 A5:4 | G5:3 E5 D5:2 C5:2 | F5:2 A5:2 C6:2 E6:2 | D6:2 G5:2 C6:4', { level: 0.85 });
    line(16, 'glass', VERSE, { level: 0.9 });
    line(16, 'brass', 'A5:2 F5 C5 -:4 | A5:6 -:2 | E5:2 C5 G4 -:4 | D5:6 -:2 | D5:2 F5:2 A5:4 | G5:6 -:2 | A5:3 F5 E5:2 C5:2 | E5:6 -:2', { level: 0.6 });
  }),

  // Would you take a trade plus thirty?
  market: tune('Cash or trade', { bpm: 112, bars: 32, swing: 0.12, soft: 7000, gain: 0.85 }, ({ drum, line, comp, bass, arp }) => {
    const A = 'Gm9 C9 Am7 Dm9 Gm9 C9 F9 D7', B = 'Bbj C9 Am7 D7 Gm9 A7 Dm9 D7';
    const VERSE = 'D5 D5 F5 G5 -:2 Bb5 A5 | G5:2 E5:2 C5:4 | C5 C5 E5 G5 -:2 A5 G5 | F5:2 D5:2 A4:4 | D5 D5 F5 G5 -:2 Bb5 D6 | C6:2 Bb5 G5 E5:4 | A5:3 G5 F5:2 C5:2 | F#5:2 A5:2 C6:4';
    comp(0, `${A} ${A} ${B} ${A}`, AHEAD, 0.65, 'glass');
    bass(0, `${A} ${A} ${B} ${A}`, FUNK, { play: 'slap', level: 0.85 });
    groove(drum, 0, 32, 'x..x..x.....x...x..x..x...x.....', 0.9);
    guitar(arp, 0, `${A} ${A} ${B} ${A}`, 0.7);
    line(8, 'brass', VERSE, { level: 0.9 });
    line(16, 'saw', 'D6:4 A5:2 F5:2 | E5:3 G5 C6:4 | G5:4 E5:2 C5:2 | F#5:3 A5 C6:4 | Bb5:4 A5:2 F5:2 | E5:3 G5 A5:4 | F5:3 A5 D6:4 | C6:3 A5 F#5:4', { level: 0.9 });
    line(24, 'glass', VERSE, { level: 0.9 });
    line(24, 'brass', '-:8 | -:4 C6 G5 -:2 | -:8 | -:4 D6 A5 -:2 | -:8 | -:4 C6 E6 -:2 | -:8 | -:4 D6 A5 -:2', { level: 0.7 });
  }),

  // Every table has a lamp on it.
  meetup: tune('Saturday in colour', { bpm: 120, bars: 32, swing: 0.08, soft: 9000, gain: 0.95 }, ({ drum, line, comp, pad, bass, arp }) => {
    const A = 'Bbj C9 Am7 Dm9 Bbj C9 F9 F9', B = 'Gm9 Am7 Bbj C9 Gm9 Am7 Bbj C9', all = `${A} ${A} ${B} ${A}`;
    const VERSE = 'F5 A5 D6 C6 -:2 A5:2 | G5 C6 E6 D6 -:2 C6:2 | G5 C6 E6 C6 -:2 G5:2 | F5 A5 D6 A5 -:2 F5:2 | D5 F5 Bb5 A5 -:2 F5:2 | E5 G5 C6 D6 -:2 E6:2 | C6:6 A5:2 | C6:4 -:4';
    comp(0, all, AHEAD, 0.6, 'glass');
    bass(0, all, DISCO, { play: 'slap', level: 0.8 });
    groove(drum, 0, 32, 'x...x...x...x...');
    drum(0, 32, 'open', '..x...x...x.....', 0.7);
    guitar(arp, 0, all, 0.7);
    line(8, 'glass', VERSE, { level: 0.95 });
    line(8, 'saw', VERSE, { level: 0.5, up: -12 });
    pad(16, B, 0.6, 1800);
    line(16, 'saw', 'D6:4 Bb5:4 | C6:4 G5:4 | D6:4 F6:4 | E6:6 -:2 | D6:4 Bb5:4 | C6:4 E6:4 | F6:4 D6:4 | E6:4 G5:4', { level: 0.9 });
    comp(16, B, [[[0, 0.3], [0.75, 0.25]], [[2.5, 0.25], [3.5, 0.25]]], 0.45, 'brass');
    line(24, 'brass', VERSE, { level: 0.85 });
    line(24, 'glass', VERSE, { level: 0.7 });
  }),

  won: tune('Top of the escalator', { bpm: 112, bars: 16, swing: 0.1, soft: 9000 }, ({ drum, line, comp, pad, bass, arp }) => {
    const all = 'F9 C9 Dm9 Bbj F9 C9 Bbj C9';
    pad(0, `${all} ${all}`, 0.6, 1800);
    comp(0, `${all} ${all}`, AHEAD, 0.6, 'glass');
    bass(0, `${all} ${all}`, FUNK, { play: 'slap', level: 0.8 });
    groove(drum, 0, 16, 'x...x...x...x...');
    guitar(arp, 0, `${all} ${all}`);
    line(0, 'glass', `${PARADE} | C6 A5 F5 A5 C6 - F6 - | E6 C6 G5 C6 E6 - C6 - | D6:2 F6:2 D6:2 A5:2 | C6:4 E6:4`, { level: 0.95 });
    line(8, 'brass', `${PARADE} | C6 A5 F5 A5 C6 - F6 - | E6 C6 G5 C6 E6 - C6 - | D6:2 F6:2 D6:2 A5:2 | C6:4 E6:4`, { level: 0.75 });
    line(8, 'saw', 'A5:6 C6:2 | G5:6 E5:2 | F5:6 A5:2 | D5:4 F5:4 | A5:6 C6:2 | G5:6 C6:2 | D6:4 C6:2 A5:2 | G5:4 C6:4', { level: 0.75 });
  }),

  // There was one after all, and there are seats.
  closing: tune('Caught the last train', { bpm: 84, bars: 16, swing: 0.15, soft: 5200, gain: 0.9 }, ({ drum, line, comp, pad, bass }) => {
    const all = 'Bbj C9 Am7 Dm9 Bbj C9 F9 F9 Gm9 C9 F9 Dm9 Bbj C9 F9 F9';
    pad(0, all, 0.7, 900);
    comp(0, all, [[[0, 1.7], [2.5, 1.3]]], 0.5, 'glass');
    bass(0, all, [[[0, 2.2, 0], [2.5, 1.3, 7]]], { play: 'slap', level: 0.55 });
    drum(4, 11, 'punch', 'x.........x.....', 0.4);
    drum(4, 11, 'rim', '....x.......x...', 0.35);
    line(0, 'glass', 'D5:2 F5:2 A5:3 F5 | G5:3 E5 C5:4 | C5:2 E5:2 G5:3 E5 | F5:3 E5 D5:4 | D5:2 F5:2 A5:3 C6 | C6:3 A5 G5:4 | A5:6 -:2 | -:4 A5:2 C6:2 | D6:3 C6 Bb5:4 | C6:3 A5 G5:4 | A5:3 G5 F5:4 | D5:6 -:2 | D5:2 F5:2 A5:2 C6:2 | Bb5:3 A5 G5:4 | F5:6 -:2 | -:8', { level: 1 });
  }),
});
