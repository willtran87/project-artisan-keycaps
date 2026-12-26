// Sculpts that were only ever made for wide keys, modelled from archive photos. Their colors are in data/photocolors.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, lerp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { raise, sink, model } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { along, bar, count, long, nth, which } from './wide.js';
import { cast } from './cast.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

const w1H = 2.3166;                                      // half of 2.25u

// --- Archetype: Boom Box ------------------------------------------------
// A boom box lying on its back: two speakers and two tweeters round the cassette door, the radio dial above it;
// the handle, three buttons and two knobs on the back side, the row of tape keys on the front side.
const w1Boom = () => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(long(x, y, z, w1H, 0.8, 0.08, 0, 1.0), 0);
  if (dist() > 0.4) return dist() - 0.2;
  // On the back side: a dark hollow between two blocks, with the handle lying across it.
  if (y > 0.5) {
    const s = y - 1 + 0.17 * z;                          // how far out of the slope
    carve(max(abs(x - 0.02) - 0.72, 0.62 - z, -s - 0.12, z - 0.98), 0.02, 9);
    add(limb(x, y, z, -1.72, 1.0, 0.56, 1.72, 1.0, 0.56, 0.085), 9);
    add(limb(ax, y, z, 1.72, 1.0, 0.56, 1.72, 0.9, 0.34, 0.085), 9);
    const b = abs(x - 0.1) < 0.24 ? 0.1 : x < 0 ? -0.36 : 0.56;
    add(egg(x - b, y - 0.8, z - 0.93, b === 0.1 ? 0.15 : 0.12, 0.13, 0.1), 10);
    add(limb(x, y, z, -1.28, 0.8, 0.9, -1.28, 0.95, 0.9, 0.09), 9);
    add(limb(x, y, z, -1.0, 0.8, 0.9, -1.0, 0.92, 0.9, 0.065), 9);
  }
  // On the front side: a block with six tape keys, and the feet.
  if (y < -0.5) {
    add(box(x - 0.08, y + 0.86, z - 0.68, 0.84, 0.18, 0.15, 0.04), 0);
    if (dist() < 0.05 && abs(x - 0.08) < 0.76 && abs(z - 0.68) < 0.1 && y < -0.95) {
      const c = (x + 0.68) / 0.2533, f = abs(c - floor(c) - 0.5) - 0.36;
      if (f < 0) { paint(-1, 11); swell(0.03); }
    }
    add(limb(ax, y, z, 1.86, -0.84, 0.8, 1.86, -0.9, 0.8, 0.055), 12);
    add(limb(ax, y, z, 1.98, -0.9, 0.22, 1.98, -0.98, 0.22, 0.055), 12);
  }
  if (z < 0.7) return dist();
  // The front plate.
  const v = y - 0.04;
  add(slab(rect(x, v, 2.03, 0.72, 0.16), z, 0.8, 1.05, 0.05), 0);
  const sx = ax - 1.28, sy = v + 0.12, r = hypot(sx, sy);
  if (r < 0.62) {
    carve(max(r - 0.47, 0.84 + 0.42 * r - z), 0.02, 2);
    add(hypot(r - 0.5, z - 1.05) - 0.075, 1);
    add(ball(sx, sy, z - 0.9, 0.185), 3);
  }
  const t = hypot(ax - 1.8, v - 0.5);
  if (t < 0.3) { carve(max(t - 0.12, 0.8 - z), 0.02, 5); add(hypot(t - 0.145, z - 1.05) - 0.05, 4); }
  if (z < 0.9) return dist();
  // The dial with its row of studs, and the scale beside it.
  if (v > 0.36) {
    const d = min(rect(x + 0.53, v - 0.52, 0.92, 0.12, 0.01), rect(x - 0.95, v - 0.52, 0.5, 0.12, 0.01));
    carve(max(d, 0.97 - z), 0.02, 6);
    const i = clamp(round((x + 0.4) / 0.17), -3, 4), k = hypot(x + 0.4 - i * 0.17, abs(v - 0.52) - 0.05);
    add(max(k - 0.045, z - 1.03, 0.9 - z), 0);
    add(max(rect(x - 1.05, abs(v - 0.52) - 0.05, 0.3, 0.022), z - 1.02, 0.9 - z), 0);
    add(max(rect(x + 1.2, v - 0.52, 0.1, 0.07), z - 1.02, 0.9 - z), 0);
  }
  // The cassette door with its two reels, the tape counter's ribs below.
  if (ax < 0.7 && v < 0.4) {
    carve(max(abs(rect(x, v + 0.05, 0.5, 0.35, 0.03)) - 0.022, 0.99 - z), 0.02, 6);
    carve(max(rect(x, v + 0.1, 0.32, 0.22, 0.03), 0.985 - z), 0.02, 6);
    add(max(rect(x, v + 0.1, 0.27, 0.17, 0.03), z - 1.03, 0.9 - z), 0);
    add(max(hypot(ax - 0.15, v + 0.1) - 0.055, z - 1.055, 0.9 - z), 7);
    const g = rect(x, v + 0.5, 0.52, 0.11, 0.02);
    carve(max(g, 0.96 - z), 0.02, 8);
    const c = x / 0.104, f = abs(c - floor(c) - 0.5) * 0.104;
    add(max(f - 0.026, g + 0.015, z - 1.03, 0.9 - z), 8);
  }
  return dist();
};
cast('f1eb7078', 'Archetype', 'Boom Box', 'body ring cone dome tweeter hole dial reel grill handle button key foot', { cone: 'body', dial: 'body', key: 'body', reel: 'tweeter', hole: 'handle', foot: 'tweeter' }, w1Boom, { step: 0.7 });

// --- Creasi Workshop: The Whale ------------------------------------------------
// A night sky sunk into the top of a dark block, under a rim of clouds: a whale curls round with its nose against
// a planet and its tail in the air, bands of three colors come in from both ends, with stars, moons and puffs between.
// Outlines are traced off the photos in hundredths of the top face, from its back left corner.
const w1Sky = (v) => v.map((c, i) => (i & 1 ? 0.04 + (1 - c / 50) * 0.86 : (c / 50 - 1) * 2.18));
const w1Bands = [
  [2, w1Sky([11, 12, 11, 22, 7.5, 31, 6, 42, 7, 55, 8.5, 66, 8, 76, 4.5, 68, 2.5, 54, 1.5, 38, 1.5, 26, 6, 20, 9, 12])],
  [3, w1Sky([11, 12, 14.5, 12, 13, 30, 9.5, 38, 8, 46, 9.5, 55, 11.5, 64, 15, 74, 18, 86, 10, 84, 8, 74, 8.5, 66, 7, 55, 6, 42, 7.5, 31, 11, 22])],
  [4, w1Sky([14.5, 12, 18.5, 14, 18, 28, 15.5, 36, 12, 42, 11, 48, 14.5, 55, 18.5, 66, 22, 76, 27, 80, 31, 90, 18, 90, 15, 74, 11.5, 64, 9.5, 55, 8, 46, 9.5, 38, 13, 30])],
  [2, w1Sky([86, 18, 90, 22, 93, 31, 94, 45, 96, 58, 98, 70, 98, 80, 94, 87, 90, 94, 85.5, 94, 89.5, 84, 92.5, 74, 93, 64, 91, 55, 89.5, 45, 88.5, 32])],
  [3, w1Sky([84, 18, 86, 18, 88.5, 32, 89.5, 45, 91, 55, 93, 64, 92.5, 74, 89.5, 84, 85.5, 94, 81.5, 94, 85, 80, 86, 70, 87.5, 60, 86.5, 50, 85, 38, 86.5, 29])],
  [4, w1Sky([77, 16, 84, 18, 86.5, 29, 85, 38, 86.5, 50, 87.5, 60, 86, 70, 85, 80, 81.5, 94, 77, 87, 79.5, 76, 82, 67, 83.5, 58, 82, 45, 81.5, 34, 78, 27])],
];
const w1Field = w1Sky([9, 6, 6, 20, 1.5, 26, 1.5, 38, 2.5, 54, 4.5, 68, 8, 76, 10, 84, 18, 96, 90, 96, 94, 87, 98, 80, 98, 70, 96, 58, 94, 45, 93, 31, 90, 22, 85, 6]);
const w1Glow = w1Sky([22, 70, 32, 62, 38, 54, 42, 62, 52, 70, 62, 72, 66, 80, 58, 94, 30, 94, 26, 84]);
const w1Fluke = w1Sky([75, 44, 70, 41, 64.5, 34, 61, 14, 66.5, 18, 71.5, 28, 74, 31, 76, 21, 80, 13, 80.5, 28, 77.5, 40]), w1Fin = w1Sky([40, 58, 46, 62, 45, 74, 42.5, 87, 40, 82, 38.5, 68]);
// The whale from nose to tail, and the small things: [across, down, size, part].
const w1Back = [36, 36, 1.0, 0.24, 42, 42, 1.06, 0.29, 50, 52, 1.06, 0.31, 58, 58, 1.02, 0.26, 66, 56, 0.98, 0.18, 72, 48, 0.98, 0.1, 75, 38, 1.0, 0.06];
const w1Whale = w1Back.map((c, i) => (i % 4 === 0 ? (c / 50 - 1) * 2.18 : i % 4 === 1 ? 0.04 + (1 - c / 50) * 0.86 : c));
const w1Bits = [[20, 26, 0.07, 9], [44, 22, 0.055, 9], [60, 40, 0.07, 9], [30, 76, 0.07, 9], [36, 84, 0.06, 9], [78, 29, 0.06, 10], [77, 43, 0.065, 10], [10, 66, 0.065, 10], [90, 71, 0.075, 11], [74, 66, 0.075, 11], [67, 80, 0.055, 11], [19, 62, 0.1, 11]]
  .map(([a, b, r, m]) => [...w1Sky([a, b]), r, m]);
const w1Puffs = [[16, 46, 1], [56, 26, 1], [84, 58, 1]].map(([a, b]) => w1Sky([a, b])), w1Corners = [[...w1Sky([5, 13]), 18], [...w1Sky([95, 89]), 19]];
/** A star with five points, r from the middle to a tip. */
const w1Star = (x, y, r) => { const s = PI / 2.5; let a = atan2(x, y); a = abs(a - s * round(a / s)); const q = hypot(x, y); return (q * cos(a) + q * sin(a) * 1.38 - r) * 0.58; };
// `puffy`: the rim is heaped up from round clouds; otherwise it is flat with a wavy edge.
const w1Sea = (puffy) => (x, y, z) => {
  begin();
  add(long(x, y, z, w1H, 0.88, 0.07, 0, 1.0), 0);
  if (dist() > 0.5) return dist() - 0.25;
  // A wavy band of clear resin between the rim and the foot, all the way round.
  const run = abs(y) > 0.86 ? x : y * 1.3, wave = 0.05 * sin(run * 4.2) + 0.025 * sin(run * 9.1 + 1);
  const v = y - 0.04, ax = abs(x), thick = puffy ? 0.15 : abs(y) > 0.86 ? 0.15 * (1 - (x / 1.75) ** 2) : 0.08;
  if (z < 0.85) {
    if (dist() < 0.05) { if (abs(z - 0.42 - wave) < thick) { paint(-1, 12); swell(-0.025); } else if (z > 0.42 + wave) paint(-1, 1); }
    if (z < 0.7) return dist();
  } else paint(-1, 1);
  // The rim's inner edge: scallops at the back and front, and a step above them at the back.
  const b = abs(sin(x * 4.6)) * 0.07, back = v - 0.56 - b, front = -v - 0.72 + abs(sin(x * 5.2 + 0.7)) * 0.07;
  const sky = max(back, front, dist() < 0.3 || ax > 1.4 ? poly(x, y, w1Field) : -9);
  if (v > 0.6 && z > 0.9) {
    sink(abs(back - 0.12) - 0.025, puffy ? 0.07 : 0.05, 1, 0.02);
    if (puffy) sink(abs(back - 0.12 + 0.07 * cos(x * 9.2)) - 0.02, 0.05, 1, 0.02);
  }
  if (puffy && v < -0.4 && sky > -0.12) {
    const i = clamp(round(x / 0.3), -6, 6), j = clamp(round(x / 0.3 - 0.5), -7, 6) + 0.5, q = sin(i * 12.9), k = sin(j * 7.3);
    melt(egg(x - i * 0.3, v + 0.74 + 0.03 * q, z - 0.96, 0.17 + 0.03 * q, 0.12, 0.13), 0.04, 1);
    melt(egg(x - j * 0.3, v + 0.82, z - 0.93, 0.18 + 0.02 * k, 0.1, 0.12), 0.04, 1);
    if (ax > 1.35) melt(egg(ax - 1.72, v + 0.6, z - 0.94, 0.2, 0.12, 0.12), 0.04, 1);
  }
  carve(max(sky, 0.84 - z), 0.03, 5);
  if (sky < 0.02 && z < 0.96 && dist() < 0.08) {
    if (dist() < 0.05 && poly(x, y, w1Glow) + 0.1 * (noise(x * 4, y * 4, 1, 3) - 0.5) < 0) paint(-1, 6);
    if (ax > 0.85) for (let i = x < 0 ? 0 : 3, e = i + 3; i < e; i++) {
      const d = poly(x, y, w1Bands[i][1]);
      if (d < 0.1) add(max(d, sky, z - 0.875 - 0.02 * (i % 3), 0.7 - z), w1Bands[i][0]);
    }
  }
  if (z < 0.78) return dist();
  // Planet, with three wavy layers in its lower half.
  const px = x + 0.88, py = y - 0.21, p = ball(px, py, z - 0.86, 0.35);
  add(p, 7);
  if (dist() === p && p < 0.05) { const l = (py - 0.35 * px + 0.03 * sin(px * 16)) / 0.13, f = l - floor(l); if (l < -0.2 && f < 0.3) { paint(-1, 8); swell(-0.012); } else if (l < -1.2) paint(-1, 8); }
  // The whale: grooves run along its body, and the belly is paler.
  const w = tube(x, y, z, w1Whale);
  if (w < 0.25) {
    const q = y + 0.1 - 0.45 * (x - 0.4) ** 2, g = sin(q * 42);
    melt(limb(x, y, z, w1Whale[0], w1Whale[1], 1.0, w1Whale[0] - 0.12, w1Whale[1] + 0.12, 0.98, 0.22, 0.16), 0.08, 13);
    melt(w - 0.012 * g, 0.05, q < -0.06 && g > 0 && x > -0.2 ? 14 : x < -0.3 + 0.12 * g ? 13 : 15);
  } else add(w, 15);
  const fl = poly(x, y, w1Fluke), fi = poly(x, y, w1Fin);
  add(smax(fl, abs(z - 1.0 - 0.1 * (y - 0.3)) - 0.045, 0.04), 16);
  add(smax(fi, abs(z - 0.92) - 0.05, 0.04), 16);
  // Puffs, balls and stars.
  for (const [a, c] of w1Puffs) {
    const dx = x - a, dy = y - c;
    if (abs(dx) < 0.4 && abs(dy) < 0.3) { add(egg(dx, dy, z - 0.92, 0.2, 0.1, 0.09), 17); add(egg(dx + 0.06, dy - 0.05, z - 0.95, 0.1, 0.08, 0.08), 17); add(limb(dx, dy, z, -0.3, -0.07, 0.9, 0.2, -0.09, 0.9, 0.03), 0); }
  }
  for (const [a, c, r, m] of w1Bits) {
    const dx = x - a, dy = y - c;
    if (dx * dx + dy * dy < 0.06) add(m === 9 ? max(w1Star(dx, dy, r * 1.35), z - 0.93, 0.8 - z) : ball(dx, dy, z - 0.89, r), m);
  }
  for (const [a, c, m] of w1Corners) {
    const dx = x - a, dy = y - c;
    if (dx * dx + dy * dy < 0.12) add(max(w1Star(dx, dy, 0.14), z - 1.08, 0.9 - z), m);
  }
  return dist();
};
cast('91271c93', 'Creasi Workshop', 'The Whale', 'body rim red teal gold sky glow planet layer star orb ball wave whale belly back fin puff spark spark2', { rim: 'body', glow: 'sky', layer: 'planet', back: 'whale', fin: 'back', orb: 'body', ball: 'planet', spark: 'gold', spark2: 'spark', star: 'gold', wave: 'body' }, () => w1Sea(false), {
  step: 0.6, shapes: { heaped: { map: w1Sea(true), step: 0.6, of: (name, at) => at === 1 } },
});

// --- DustyCaps: Keeb ------------------------------------------------
// A whole keyboard, as small as an Enter key: a box with a seam round it, and five rows of keys sunk into the top.
// Rows from the back, each key as [width in units, part, how many]; part 1 is bare case.
const w1Rows = {
  sixty: [
    [[1, 6], [1, 4, 12], [2, 8]],
    [[1.5, 5], [1, 4, 12], [1.5, 5]],
    [[1.75, 5], [1, 4, 11], [2.25, 7]],
    [[2.25, 5], [1, 4, 10], [2.75, 5]],
    [[1.25, 5, 2], [1.25, 9], [6.25, 10], [1.25, 9], [1.25, 5, 3]],
  ],
  hhkb: [
    [[1, 6], [1, 4, 13], [1, 8]],
    [[1.5, 5], [1, 4, 12], [1.5, 5]],
    [[1.75, 5], [1, 4, 11], [2.25, 7]],
    [[2.25, 5], [1, 4, 10], [1.75, 5], [1, 5]],
    [[1.5, 1], [1, 5], [1.5, 9], [7, 10], [1.5, 9], [1, 5], [1.5, 1]],
  ],
  sixtyFive: [
    [[1, 6], [1, 4, 12], [2, 8], [1, 5]],
    [[1.5, 5], [1, 4, 12], [1.5, 5], [1, 5]],
    [[1.75, 5], [1, 4, 11], [2.25, 7], [1, 5]],
    [[2.25, 5], [1, 4, 10], [1.75, 5], [1, 5, 2]],
    [[1.25, 5, 2], [1.25, 9], [6.25, 10], [1, 9], [1, 5, 5]],
  ],
};
w1Rows.blocked = [...w1Rows.sixtyFive.slice(0, 4), [[1.25, 5, 2], [1.25, 9], [6.25, 10], [1.25, 9], [1.25, 5], [0.5, 1], [1, 5, 3]]];

const w1Wide = 2.15, w1Deep = 0.32, w1Edge = 0.86;         // half the width of the keys, the depth of a row, the back edge of the first
const w1Keeb = (rows) => () => {
  const units = rows[0].reduce((s, [w, , n = 1]) => s + w * n, 0), pitch = (2 * w1Wide) / units;
  // Every row cut into quarters of a unit, each knowing its key: [middle, half width, part].
  const cells = rows.map((row) => {
    const out = []; let at = 0;
    for (const [w, m, n = 1] of row) for (let i = 0; i < n; i++, at += w) {
      const key = [(at + w / 2) * pitch - w1Wide, (w / 2) * pitch, m];
      for (let q = 0; q < w * 4; q++) out.push(key);
    }
    return out;
  });
  const bare = rows[4].some((k) => k[1] === 1) ? [...new Set(cells[4])].filter((k) => k[2] === 1) : [];
  return (x, y, z) => {
    begin();
    add(long(x, y, z, w1H, 0.95, 0.04, 0, 0.82), 0);
    if (dist() > 0.4) return dist() - 0.2;
    if (abs(z - 0.5) < 0.035 && dist() > -0.1) { swell(-0.045); paint(-1, 3); }
    if (z < 0.58) return dist();
    if (z > 0.785) paint(-1, 1);
    // The well, but not where the plate is bare.
    let f = rect(x, y - 0.06, w1Wide + 0.02, 0.815, 0.02);
    for (const [c, a] of bare) f = max(f, -rect(x - c, y + 0.6, a + (abs(c) > 1.5 ? 0.05 : -0.012), 0.17));
    carve(max(f, 0.66 - z), 0.015, 2);
    const row = clamp(floor((w1Edge - y) / w1Deep), 0, 4), dy = y - w1Edge + (row + 0.5) * w1Deep, line = cells[row];
    const i = clamp(floor(((x + w1Wide) / pitch) * 4), 0, line.length - 1), key = line[i];
    const one = ([c, a, m]) => {
      if (m === 1) return;
      const t = clamp((z - 0.66) / 0.3), qx = abs(x - c) - a + 0.008 + 0.024 * t + 0.02, qy = abs(dy - 0.012 * t) - w1Deep / 2 + 0.008 + 0.03 * t + 0.02;
      add(smax((hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - 0.02) * 0.97, z - 0.96, 0.03), m);
    };
    one(key);
    if (key[2] === 1) for (const k of line) if (abs(x - k[0]) - k[1] < 0.3) one(k);
    return dist();
  };
};
const w1Parts = 'body rim well seam key mod esc enter back alt space', w1Falls = { rim: 'body', well: 'body', seam: 'body', mod: 'key', esc: 'mod', enter: 'mod', back: 'mod', alt: 'mod', space: 'key' };
cast('59e5b9fe', 'DustyCaps', 'Keeb 60%', w1Parts, w1Falls, w1Keeb(w1Rows.sixty), { step: 0.7 });
// The same with the bare front corners of a Happy Hacking Keyboard.
cast('3af05dfd', 'DustyCaps', 'Keeb HHKB', w1Parts, w1Falls, w1Keeb(w1Rows.hhkb), { step: 0.7 });
// With a column more at the right, and arrows.
cast('24924dbb', 'DustyCaps', 'Keeb 65%', w1Parts, w1Falls, w1Keeb(w1Rows.sixtyFive), { step: 0.7 });
// The arrows set apart by a strip of bare case.
cast('de7f5099', 'DustyCaps', 'Keeb 65% Blocked', w1Parts, w1Falls, w1Keeb(w1Rows.blocked), { step: 0.7 });
