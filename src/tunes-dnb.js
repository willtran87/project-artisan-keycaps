// The season at 170 beats a minute, where the drums run and everything else takes its time.
// A chord lasts for two bars here, and most melodies are written in quarter notes, so eight
// bars of melody go over sixteen of drums. How a tune is written is in tunes.js. The title
// is the tune of the film again.

import { PARADE, THEME, tune } from './tunes.js';

/** Every chord twice. */
const slow = (chords) => chords.split(' ').flatMap((c) => [c, c]).join(' ');
const SUB = [[[0, 1.4, 0], [2.5, 1.3, 0]], [[0, 0.9, 0], [1.5, 0.8, 0], [3, 0.8, 7]]], DEEP = [[[0, 3.8, 0]]], HOP = [[[0, 0.7, 0], [1.25, 0.6, 0], [2.5, 0.4, 12], [3, 0.8, 0]], [[0, 0.7, 0], [1.75, 0.6, 7], [2.5, 1.2, 0]]];
const Q = { step: 1 };

/** A break: the snare on two and four, and the ghosts of other snares around it. Every eighth bar it trips over itself. */
const run = (drum, bar, n, level = 1) => {
  for (let b = 0; b < n; b += 8) {
    const most = Math.min(7, n - b), at = bar + b;
    drum(at, most, 'punch', 'x.........x.....x.x.......x.....', 0.75 * level);
    drum(at, most, 'crack', '....x..o.o..x..o....x..o....x.o.', 0.72 * level);
    drum(at, most, 'hat', 'x.o.x.o.x.o.x.oo', 2.3 * level);
    if (n - b < 8) continue;
    drum(at + 7, 1, 'punch', 'x.x.......x..x..', 0.75 * level);
    drum(at + 7, 1, 'crack', '....x..x..x.xoxx', 0.7 * level);
    drum(at + 7, 1, 'hat', 'x.o.x.o.x.o.x...', 2.3 * level);
  }
  drum(bar, n, 'ride', 'x...o...x...o...', 0.4 * level);
};

export const dnb = () => ({
  title: tune('Fast cure', { bpm: 170, bars: 48, tight: true, soft: 8500, gain: 0.8 }, ({ drum, line, comp, pad, bass, arp }) => {
    const A = slow('Dm9 Bbj Gm9 A7'), B = slow('F9 C9 Dm9 Bbj Gm9 C9 Em7 A7'), all = `${A} ${A} ${A} ${B} ${A}`;
    pad(0, all, 0.9, 1100);
    line(0, 'box', THEME, { level: 0.85, ...Q });
    drum(4, 4, 'hat', 'x.o.x.o.x.o.x.o.', 2);
    run(drum, 8, 40);
    bass(8, all.split(' ').slice(8).join(' '), SUB, { play: 'sub', level: 0.85 });
    line(8, 'vibes', THEME, { level: 0.95, ...Q });
    line(16, 'vibes', 'D6:3 C6 A5:2 F5:2 | D5 F5 A5 C6 D6:4 | Bb5:2 G5 D5 F5:4 | C#5:3 E5 G5:4', { level: 0.95, ...Q });
    comp(8, `${A} ${A}`, [[[0, 0.3], [1.5, 0.3]], [[2.5, 0.3]]], 0.5, 'stab');
    line(24, 'lead', 'A5:3 G5 F5:2 C5:2 | E5:3 D5 C5:4 | F5:3 E5 D5:2 A4:2 | D5:6 -:2 | D5:2 A5:2 D6:2 Bb5:2 | G5:3 E5 C5:4 | D5:2 G5:2 Bb5:2 G5:2 | A5:3 G5 E5:2 C#5:2', { level: 1, ...Q });
    arp(24, B, 'box', '0.2.4.3.1.3.5.3.', { level: 0.3, up: 12 });
    line(40, 'vibes', THEME, { level: 0.95, ...Q });
    line(40, 'box', THEME, { level: 0.5, up: -12, ...Q });
  }),

  // Half as fast, or twice as slow. Only the lamp is on.
  story: tune('Under the desk lamp', { bpm: 164, bars: 32, tight: true, soft: 6000, gain: 0.8 }, ({ drum, line, pad, bass, comp }) => {
    const all = slow('Dm9 Bbj F9 C9 Gm9 Dm9 Bbj A7');
    pad(0, `${all} ${all}`, 1, 850);
    comp(0, `${all} ${all}`, [[[0, 3]], [[2, 1.6]]], 0.45);
    bass(8, `${all} ${all}`.split(' ').slice(8).join(' '), DEEP, { play: 'sub', level: 0.6 });
    drum(8, 24, 'tap', 'x.....................x.........', 0.7);
    drum(8, 24, 'rim', '........x.......', 0.5);
    drum(0, 32, 'shaker', 'x.o.x.o.x.o.x.oo', 0.45);
    line(0, 'vibes', 'A5:3 F5 D5:4 | D6:3 A5 F5:4 | C6:3 A5 G5:4 | E5:6 -:2 | D5:3 F5 Bb5:4 | A5:3 F5 E5:4 | D5:3 F5 A5:4 | G5:2 E5:2 C#5:4', { level: 0.95, ...Q });
    line(16, 'box', 'A5:3 F5 D5:4 | D6:3 A5 F5:4 | C6:3 A5 G5:4 | E5:6 -:2 | D5:3 F5 Bb5:4 | A5:3 F5 E5:4 | D5:3 F5 A5:4 | G5:2 E5:2 C#5:4', { level: 0.85, ...Q });
    line(16, 'lead', 'D5:8 | F5:8 | A5:8 | G5:8 | D5:8 | F5:4 E5:4 | D5:8 | E5:4 C#5:4', { level: 0.55, ...Q });
  }),

  // You had it in the basket.
  drops: tune('Nine seconds left', { bpm: 172, bars: 48, tight: true, soft: 7000, gain: 0.75 }, ({ drum, line, comp, pad, bass }) => {
    const A = slow('Dm9 Dm9 Bbj A7'), B = slow('Gm9 Dm9 Bbj A7'), all = `${A} ${A} ${A} ${B} ${B} ${A}`;
    const HEAD = '-:2 D5 F5 A5:4 | G5:2 F5:2 D5:4 | F5:3 A5 D6:4 | C#6:2 G5:2 E5:4';
    pad(0, all, 0.75, 900);
    comp(0, all, [[[0.5, 0.3], [2, 0.3]], [[1.5, 0.3]]], 0.65, 'stab');
    drum(0, 8, 'tick', 'x...x...x...x...', 0.8);
    drum(4, 4, 'hat', 'x.o.x.o.x.o.x.o.', 2);
    run(drum, 8, 40, 0.95);
    bass(8, all.split(' ').slice(8).join(' '), HOP, { play: 'sub', level: 0.8 });
    bass(8, all.split(' ').slice(8).join(' '), HOP, { play: 'reese', level: 0.5 });
    line(8, 'vibes', HEAD, { level: 0.9, ...Q });
    line(16, 'vibes', HEAD, { level: 0.9, ...Q });
    line(24, 'lead', 'D6:4 Bb5:2 G5:2 | A5:6 -:2 | D5:2 F5:2 Bb5:2 D6:2 | C#6:4 A5:4', { level: 0.9, ...Q });
    line(32, 'lead', 'Bb5:4 D6:2 Bb5:2 | A5:3 F5 D5:4 | F5:2 D5:2 A5:2 F5:2 | E5:4 C#5:4', { level: 0.9, ...Q });
    line(40, 'vibes', HEAD, { level: 0.9, ...Q });
    line(40, 'pluck', 'D5 A5 F5 C6 A5 - F5 - | - - A5 F5 D5 - - - | D5 A5 F5 C6 A5 - F5 - | - - A5 F5 D5 - - - | D5 F5 Bb5 A5 F5 - D5 - | - - D6 A5 F5 - - - | C#5 E5 G5 E5 A5 - G5 - | - - E5 C#5 A4 - - -', { level: 0.5 });
  }),

  // The van does not stop for long.
  mail: tune('Signed for', { bpm: 168, bars: 48, tight: true, soft: 8000, gain: 0.8 }, ({ drum, line, comp, pad, bass, arp }) => {
    const A = slow('F9 Dm9 Bbj C9'), B = slow('Bbj Am7 Gm9 C9'), all = `${A} ${A} ${A} ${B} ${B} ${A}`;
    const HEAD = 'C6:3 A5 G5:2 A5:2 | F5:3 A5 C6:4 | D6:3 C6 A5:2 F5:2 | G5:3 E5 D5:4', MORE = 'A5:3 C6 E6:4 | D6:3 C6 A5:4 | F5:3 A5 C6:2 D6:2 | E6:4 C6:4';
    pad(0, all, 0.7, 1400);
    comp(0, all, [[[0, 0.8], [1.5, 0.6]], [[0.5, 0.5], [2.5, 1]]], 0.6);
    arp(0, A, 'pluck', '0.2.4.3.1.3.5.3.', { level: 0.4, up: 12 });
    drum(0, 8, 'shaker', 'x.o.x.o.x.o.x.oo', 0.5);
    run(drum, 8, 40, 0.9);
    bass(8, all.split(' ').slice(8).join(' '), SUB, { play: 'sub', level: 0.8 });
    line(8, 'vibes', HEAD, { level: 0.95, ...Q });
    line(16, 'vibes', MORE, { level: 0.95, ...Q });
    line(24, 'lead', 'D6:4 F5:4 | E5:3 G5 C6:4 | Bb5:3 A5 F5:4 | E5:6 -:2', { level: 0.9, ...Q });
    line(32, 'lead', 'F5:2 A5:2 D6:4 | C6:3 G5 E5:4 | D5:3 F5 A5:4 | G5:4 E5:4', { level: 0.9, ...Q });
    line(40, 'vibes', HEAD, { level: 0.95, ...Q });
    arp(40, A, 'pluck', '0.2.4.3.1.3.5.3.', { level: 0.4, up: 12 });
  }),

  // Sold. Sold. Pending. Sold.
  market: tune('Price drop', { bpm: 172, bars: 48, tight: true, soft: 7000, gain: 0.75 }, ({ drum, line, comp, pad, bass }) => {
    const A = slow('Gm9 C9 Am7 D7'), B = slow('Gm9 C9 F9 A7'), all = `${A} ${B} ${A} ${B} ${A} ${B}`;
    const HEAD = 'D5:2 F5:2 A5:2 Bb5:2 | G5:3 E5 C5:4 | E5:2 G5:2 C6:2 G5:2 | F#5:3 A5 C6:4', MORE = 'Bb5:3 A5 F5:2 D5:2 | E5:3 G5 Bb5:2 D6:2 | C6:3 A5 G5:4 | E5:2 G5:2 C#6:4';
    pad(0, all, 0.6, 1000);
    comp(0, all, [[[0, 0.6], [0.75, 0.4], [2.5, 0.8]], [[1, 0.5], [2.5, 0.4]]], 0.65);
    run(drum, 0, 48, 0.9);
    bass(0, all, HOP, { play: 'sub', level: 0.8 });
    bass(16, all.split(' ').slice(16).join(' '), HOP, { play: 'reese', level: 0.4 });
    line(8, 'pluck', MORE, { level: 0.9, ...Q });
    line(16, 'lead', HEAD, { level: 1, ...Q });
    line(24, 'lead', MORE, { level: 1, ...Q });
    comp(24, B, [[[0.5, 0.3]], [[1.5, 0.3], [3, 0.3]]], 0.5, 'stab');
    line(32, 'vibes', HEAD, { level: 0.95, ...Q });
    line(40, 'vibes', MORE, { level: 0.95, ...Q });
    line(32, 'pluck', '- D5 F5 A5 - - F5 - | - A5 F5 D5 - - - - | - E5 G5 Bb5 - - G5 - | - Bb5 G5 E5 - - - - | - C5 E5 G5 - - E5 - | - G5 E5 C5 - - - - | - C5 F#5 A5 - - F#5 - | - A5 F#5 C5 - - - -', { level: 0.5 });
  }),

  // Pull one switch out, push another in, and nobody misses a beat.
  meetup: tune('Hot swap', { bpm: 174, bars: 48, tight: true, soft: 9000, gain: 0.75 }, ({ drum, line, comp, pad, bass, arp }) => {
    const A = slow('Dm9 Dm9 Gm9 A7'), B = slow('Bbj C9 Am7 Dm9'), all = `${A} ${A} ${B} ${B} ${A} ${A}`;
    const HEAD = 'D5 D5 A5 D5 C6 D5 A5 F5 | - - D6 C6 A5:2 F5:2 | D5 D5 A5 D5 C6 D5 A5 F5 | - - F5 G5 A5:4 | G5 G5 D6 G5 Bb5 G5 D6 Bb5 | - - A5 G5 F5:2 D5:2 | A5 A5 G5 E5 C#5 E5 G5 A5 | - - C#6 E6 A5:4';
    pad(0, all, 0.5, 1500);
    comp(0, all, [[[0, 0.3], [1.5, 0.3], [2.5, 0.3]], [[1, 0.3], [2.75, 0.3]]], 0.7, 'stab');
    run(drum, 0, 48);
    drum(16, 16, 'open', '..x...x...x...x.', 0.6);
    bass(0, all, HOP, { play: 'sub', level: 0.8 });
    bass(0, all, HOP, { play: 'reese', level: 0.7 });
    line(8, 'pluck', HEAD, { level: 1.1 });
    line(16, 'lead', 'D6:3 C6 A5:2 F5:2 | E5:3 G5 C6:4 | C6:3 G5 E5:2 G5:2 | A5:6 -:2', { level: 1.1, ...Q });
    line(24, 'lead', 'F5:2 A5:2 D6:2 F6:2 | E6:3 D6 C6:4 | E6:3 C6 G5:4 | A5:2 C6:2 D6:4', { level: 1.1, ...Q });
    arp(16, `${B} ${B}`, 'box', '0.2.4.3.1.3.5.3.', { level: 0.35, up: 12 });
    line(32, 'pluck', HEAD, { level: 1.1 });
    line(40, 'pluck', HEAD, { level: 1.1 });
    line(40, 'vibes', 'D6:8 | D6:4 A5:4 | Bb5:8 | A5:4 E5:4', { level: 0.8, ...Q });
  }),

  won: tune('Hands up, caps down', { bpm: 172, bars: 32, tight: true, soft: 9000, gain: 0.85 }, ({ drum, line, comp, pad, bass, arp }) => {
    const A = slow('F9 C9 Dm9 Bbj'), all = `${A} ${A} ${A} ${A}`;
    pad(0, all, 0.8, 1800);
    comp(0, all, [[[0, 0.8], [1.5, 0.5]], [[0.5, 0.5], [2.5, 1]]], 0.6);
    run(drum, 0, 32);
    bass(0, all, SUB, { play: 'sub', level: 0.8 });
    line(0, 'vibes', PARADE, { level: 0.95, ...Q });
    line(8, 'vibes', PARADE, { level: 0.95, ...Q });
    arp(8, `${A} ${A} ${A}`, 'box', '0.2.4.3.1.3.5.3.', { level: 0.3, up: 12 });
    line(16, 'lead', 'A5:6 C6:2 | G5:6 E5:2 | F5:6 A5:2 | D5:4 F5:4', { level: 1.1, ...Q });
    line(24, 'lead', 'C6:6 A5:2 | E6:6 C6:2 | D6:4 A5:4 | F5:4 A5:4', { level: 1.1, ...Q });
    line(24, 'vibes', PARADE, { level: 0.8, ...Q });
  }),

  // The bass has stopped, and you can still feel it.
  closing: tune('Ears still ringing', { bpm: 164, bars: 32, tight: true, soft: 5200, gain: 0.85 }, ({ drum, line, comp, pad, bass }) => {
    const all = slow('Bbj C9 Am7 Dm9 Bbj C9 F9 F9 Gm9 C9 F9 Dm9 Bbj C9 F9 F9');
    pad(0, all, 1.1, 800);
    comp(0, all, [[[0, 3.6]], [[1, 2.5]]], 0.5);
    bass(8, all.split(' ').slice(8).join(' '), DEEP, { play: 'sub', level: 0.6 });
    drum(8, 22, 'rim', '........x.......', 0.4);
    drum(8, 22, 'shaker', 'x.o.x.o.x.o.x.oo', 0.35);
    line(0, 'vibes', 'D5:2 F5:2 A5:4 | G5:3 E5 C5:4 | C5:2 E5:2 G5:4 | F5:3 E5 D5:4 | D5:2 F5:2 A5:4 | C6:3 A5 G5:4 | A5:6 -:2 | -:4 A5:2 C6:2 | D6:3 C6 Bb5:4 | C6:3 A5 G5:4 | A5:3 G5 F5:4 | D5:6 -:2 | D5:2 F5:2 A5:2 C6:2 | Bb5:3 A5 G5:4 | F5:6 -:2 | -:8', { level: 0.9, ...Q });
  }),
});
