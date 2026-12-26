// Sculpts that were only ever made for wide keys, such as space bars and Enter keys, modelled by eye from archive
// photos, with their colorways (same format as in colorways.js) and painted artwork (same format as in art.js).

import {
  add, ball, begin, box, carve, clamp, disc, dist, egg, lerp, limb, line, melt, paint, rect,
  smax, smooth, swell, tube,
} from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { along, bar, long } from './wide.js';
import { cast } from './cast.js';

const { PI, abs, atan2, cos, floor, hypot, max, min, round, sin, sqrt } = Math;

export const MATCHED37 = {}, ART37 = {};

// --- Jelly Key: bits that several of the wide caps share ---
/** Round blobs strewn over a plane, one or none to a cell: how far x, y is from the edge of the nearest, below 0 inside. `keep` is how many cells have one. */
const jellyLot = (i, j, s) => { const v = sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return v - floor(v); };
const jellyDots = (x, y, cell, s, keep, small, big) => {
  const u = x / cell, v = y / cell, I = floor(u), J = floor(v);
  let d = 9;
  for (let i = I - 1; i < I + 2; i++) for (let j = J - 1; j < J + 2; j++) {
    if (jellyLot(i, j, s) > keep) continue;
    d = min(d, hypot(u - i - 0.2 - 0.6 * jellyLot(i, j, s + 1), v - j - 0.2 - 0.6 * jellyLot(i, j, s + 2)) - small - (big - small) * jellyLot(i, j, s + 3));
  }
  return d * cell;
};
/** Threads of pigment that sank down the sides of a resin cap: more of them near the foot. */
const jellyThreads = (x, y, z, s) => {
  const along = abs(y) > 0.77 ? x : y;
  return noise(along * 13 + 0.5 * sin(z * 4 + along * 2), 1, z * 1.1, s) + 0.42 * (noise(along * 1.7, 2, 1, s + 1) - 0.5) - 0.16 * z;
};

// --- Jelly Key: Dragons of Eden enter/backspace/shift ---
// One long dragon in clear resin: its head at the left end, the body dipping in and out of white foam, the tail curled up at the right end.
// Backspace is 2u and has a shorter dragon with a loop for a tail; the 2.25u one is that of the right Shift.
const edenWideLong = {
  head: [-1.58, -0.26, atan2(-0.62, -0.78)], mane: [-1.14, 0.12, 0.42, 0.62, 0.3],
  horns: [[-1.5, 0.0, 1.2, 0.055, -1.42, 0.3, 1.24, 0.05, -1.2, 0.56, 1.2, 0.03], [-1.38, -0.3, 1.18, 0.05, -1.08, -0.28, 1.2, 0.045, -0.84, -0.12, 1.16, 0.03]],
  body: [
    [-0.8, 0.3, 0.9, 0.15, -0.9, 0.04, 1.06, 0.2, -0.6, -0.2, 1.1, 0.23, -0.14, -0.4, 1.06, 0.23, 0.24, -0.56, 0.84, 0.19],
    [0.2, -0.24, 0.86, 0.14, 0.32, 0.12, 1.05, 0.18, 0.68, 0.34, 1.1, 0.2, 1.08, 0.22, 1.06, 0.18, 1.34, -0.06, 0.86, 0.15],
    [1.56, 0.4, 0.9, 0.12, 1.8, 0.46, 1.06, 0.14, 2.0, 0.12, 1.06, 0.12, 1.88, -0.32, 1.04, 0.09, 1.7, -0.52, 1.02, 0.07],
  ],
  fins: [[1.74, -0.48, 1.32, -0.42], [1.74, -0.5, 1.26, -0.6], [1.76, -0.54, 1.42, -0.74], [1.9, -0.3, 2.02, -0.62]],
};
const edenWideShort = {
  head: [-1.4, 0.06, atan2(-0.2, -1)], mane: [-0.86, 0.2, 0.06, 0.54, 0.24],
  horns: [[-1.3, 0.2, 1.2, 0.05, -1.08, 0.42, 1.22, 0.045, -0.78, 0.52, 1.18, 0.025], [-1.28, -0.06, 1.19, 0.05, -1.0, -0.12, 1.2, 0.045, -0.7, -0.04, 1.16, 0.03]],
  body: [
    [-0.7, -0.04, 0.88, 0.14, -0.6, -0.34, 1.04, 0.19, -0.2, -0.3, 1.1, 0.22, 0.2, -0.06, 1.1, 0.22, 0.62, -0.08, 1.07, 0.2, 0.92, -0.36, 0.9, 0.17],
    [1.46, 0.52, 1.05, 0.07, 1.24, 0.3, 1.07, 0.12, 1.14, -0.02, 1.05, 0.11, 1.28, -0.34, 1.04, 0.09, 1.52, -0.3, 1.05, 0.08, 1.62, 0.04, 1.04, 0.05],
  ],
  fins: [[1.32, 0.34, 1.6, 0.58], [1.28, 0.36, 1.34, 0.64], [1.56, -0.24, 1.72, 0.18], [1.5, -0.3, 1.46, 0.02]],
};
let edenS = 0, edenT = 0, edenR = 0;
/** As tube(), and says how far along it is, how far to the left of the way it goes, and how thick it is there. */
const edenTrail = (x, y, z, v) => {
  let d = 9, run = 0;
  for (let i = 0; i < v.length - 4; i += 4) {
    const ax = v[i], ay = v[i + 1], az = v[i + 2], dx = v[i + 4] - ax, dy = v[i + 5] - ay, dz = v[i + 6] - az, l = sqrt(dx * dx + dy * dy + dz * dz);
    const t = clamp(((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (l * l)), r = lerp(v[i + 3], v[i + 7], t), e = hypot(x - ax - dx * t, y - ay - dy * t, z - az - dz * t) - r;
    if (e < d) { d = e; edenT = run + l * t; edenS = ((y - ay) * dx - (x - ax) * dy) / l; edenR = r; }
    run += l;
  }
  return d;
};

cast('99cd6e9a', 'Jelly Key', 'Dragons of Eden enter/backspace/shift (2019/08/01)', 'body swirl deep foam dragon mane head horn eye mouth', { swirl: 'body', deep: 'body', foam: 'swirl', mane: 'dragon', head: 'dragon', horn: 'mane' }, (h, u) => {
  const { head: [hx, hy, turn], mane: [mx, my, lean, ml, mw], horns, body, fins } = u < 2.1 ? edenWideShort : edenWideLong, c = cos(turn), s = sin(turn), C = cos(lean), S = sin(lean);
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.76, 0.08, 0, 1.08), 0);
    if (dist() > 0.5) return dist() - 0.25;
    if (dist() < 0.06) {
      if (z < 1.0) { const t = jellyThreads(x, y, z, 5); if (t > 0.5) paint(-1, 1); }
      else {
        paint(rect(x, y - 0.04, h - 0.42, 0.56, 0.2) + 0.5 * (noise(x * 3, y * 3, 1, 4) - 0.5), 2);
        const f = min(jellyDots(x, y, 0.42, 3, 0.5, 0.22, 0.5), jellyDots(x, y, 0.17, 8, 0.4, 0.2, 0.46)) + 0.3 * (noise(x * 1.6, y * 1.6, 2, 9) - 0.42), g = u > 2.1 ? min(f, disc(x - 1.36, y + 0.3, 0.3, 0.2) + 0.2 * (noise(x * 5, y * 5, 1, 3) - 0.5)) : f;
        if (max(g, rect(x, y - 0.04, h - 0.32, 0.68, 0.1)) < 0) { paint(-1, 3); swell(0.05 * smooth(0, -0.08, g)); }
      }
    }
    if (z < 0.72) return dist();
    for (const way of body) {
      const b = edenTrail(x, y, z, way);
      if (b > 0.3) { add(b, 4); continue; }
      // Scales, and a fringe of spikes down its back.
      const k = edenT * 7.5, saw = k - floor(k), fringe = edenS / edenR - 0.42 - 0.3 * saw;
      add(b - (fringe > 0 ? 0.05 * (1 - saw) : 0.012 * sin(edenT * 44) * cos(edenS * 40)), fringe > 0 ? 5 : 4);
    }
    for (const [ax, ay, bx, by] of fins) add(limb(x, y, z, ax, ay, 1.06, bx, by, 1.05, 0.055, 0.025), 5);
    // The mane streams back from the head in locks of two colors.
    const n = (x - mx) * C + (y - my) * S, m = (y - my) * C - (x - mx) * S, lock = sin(m * 38 + 2 * sin(n * 4));
    const w = egg(n, m, z - 1.06, ml, mw * clamp(1.1 - 0.35 * n, 0.6, 1.3), 0.17);
    add(w * 0.8 + 0.02 * lock + (n > 0.2 ? 0.1 * (n - 0.2) * (1 + lock) : 0), lock < -0.1 ? 5 : 4);
    const p = (x - hx) * c + (y - hy) * s, q = (y - hy) * c - (x - hx) * s, a = abs(q);
    add(egg(p + 0.04, q, z - 1.14, 0.25, 0.2, 0.17), 6);
    melt(egg(p - 0.26, q, z - 1.14, 0.2, 0.12, 0.1), 0.06, 6);
    add(egg(p - 0.32, q, z - 1.04, 0.24, 0.16, 0.06), 9);
    add(limb(x, y, z, hx + c * 0.1, hy + s * 0.1, 0.99, hx + c * 0.44, hy + s * 0.44, 0.98, 0.13, 0.07), 6);
    add(ball(p - 0.42, a - 0.06, z - 1.21, 0.045), 6);
    add(limb(p, a, z, 0.06, 0.1, 1.28, -0.14, 0.24, 1.3, 0.05, 0.03), 5);
    add(ball(p - 0.13, a - 0.12, z - 1.24, 0.055), 8);
    for (const v of horns) add(tube(x, y, z, v), 7);
    return dist();
  };
}, { step: 0.65, defaults: { eye: '#e8342c', mouth: '#d02c34' } });

MATCHED37.k99cd6e9a = [
  { name: 'Backspace - II', finish: { body: { c: '#6c707c', clear: 0.35 }, swirl: { c: '#a8acb8', clear: 0.6 }, deep: '#2c2c34', foam: '#d4d8e0', dragon: '#e07c14', mane: '#f4b43c', head: '#e88c1c', horn: '#f4dca0', eye: '#7c2010', mouth: '#a83018' } },
  { name: 'Backspace - III', finish: { body: { c: ['#a8d4d8', '#e8a4dc', '#b4dce0', '#c4dcd8'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#dcecec', clear: 0.6 }, deep: '#8cb4b8', foam: '#f4f8f8', dragon: '#2ca4e4', mane: '#1c4c7c', head: '#54c0ec', horn: '#8c5838', eye: '#f4f4f0', mouth: '#1c5c94' } },
  { name: 'Right-shift - I', finish: { body: { c: '#64c8ec', clear: 0.4 }, swirl: { c: '#b4f0ff', clear: 0.6 }, deep: '#2490b8', foam: '#f6faf8', dragon: '#50b428', mane: '#e4dc2c', head: '#6cc434', horn: '#3c7c34' } },
  { name: 'Right-shift - II', finish: { body: { c: ['#8ce4e0', '#2c94dc', '#d06ce0', '#2c8cd8'], mix: 'marble', scale: 0.55, clear: 0.35 }, swirl: { c: '#8cd8ec', clear: 0.6 }, deep: '#1c6cb4', foam: '#e8f8f4', dragon: '#8c9098', mane: '#dcdcdc', head: '#b8bcc4', horn: '#94482c' } },
  { name: 'Right-shift - V', finish: { body: { c: '#d4d4cc', clear: 0.3 }, swirl: { c: '#ecece6', clear: 0.6 }, deep: '#a4a49c', foam: '#fbfbf8', dragon: '#2c84d4', mane: '#4c4844', head: '#54a4e0', horn: '#a88c6c' } },
  { name: 'Backspace - I', finish: { body: { c: ['#8cc87c', '#a8e0d8', '#74b04c', '#b4e4dc'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#d4f0ec', clear: 0.6 }, deep: '#3c7c2c', foam: '#e4f8f4', dragon: '#1c4c8c', mane: '#2c6cb0', head: '#245c9c', horn: '#94b4d4' } },
  { name: 'Backspace - IV', finish: { body: { c: ['#8c8c98', '#e070b0', '#4c4c58', '#c8c8d0'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#d8d4e0', clear: 0.6 }, deep: { c: ['#2c2a34', '#d0509c', '#5c5c68', '#34323c'], mix: 'marble' }, foam: '#ecebf0', dragon: '#1e1c22', mane: '#5c4438', head: '#2c2a30', horn: '#a88468' } },
  { name: 'Enter - I', finish: { body: { c: ['#2c9cc4', '#3cb8cc', '#c884d4', '#2c8cb8'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#a4ecdc', clear: 0.6 }, deep: '#1c6c98', foam: '#c4f0e4', dragon: '#6ca8c0', mane: '#4c88a8', head: '#7cb8cc', horn: '#a4c8d4' } },
  { name: 'Enter - II', finish: { body: { c: ['#3c2430', '#d870a8', '#5c2c44', '#c05c94'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#f0a0cc', clear: 0.6 }, deep: '#1e1418', foam: '#f4b4d4', dragon: '#e0641c', mane: '#e88c34', head: '#e8702c', horn: '#f0b058' } },
  { name: 'Enter - III', finish: { body: { c: ['#5c9c3c', '#a8d484', '#4c8c30', '#94c46c'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#d0ecc0', clear: 0.6 }, deep: '#2c6c20', foam: '#e4f4e0', dragon: '#3c2c44', mane: '#c84c94', head: '#4c4454', horn: '#b45c8c' } },
  { name: 'Enter - IV', finish: { body: { c: ['#5cbce0', '#8cd8ec', '#4cacd4'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#c4f0f8', clear: 0.6 }, deep: '#1c74a8', foam: '#f0f8f8', dragon: '#3c9c2c', mane: '#b05c2c', head: '#4cac34', horn: '#c87c3c' } },
  { name: 'Enter - V', finish: { body: { c: ['#e0502c', '#f08858', '#cc3c20'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#f8c8b0', clear: 0.6 }, deep: '#a02818', foam: '#f4e8e0', dragon: '#3c2418', mane: '#e8782c', head: '#f08c3c', horn: '#2c1c18' } },
  { name: 'Enter - VI', finish: { body: { c: ['#e46c64', '#f0a090', '#d84c50'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#f8d8c4', clear: 0.6 }, deep: '#b42c34', foam: '#f4e4d0', dragon: '#4c3818', mane: '#8c6c2c', head: '#5c4420', horn: '#a88844' } },
  { name: 'Right-shift - III', finish: { body: { c: ['#a4dcd4', '#c8ece4', '#8cd0cc'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#e4f8f4', clear: 0.6 }, deep: '#6cb8b4', foam: '#fafcfa', dragon: '#3c9424', mane: '#5cac24', head: '#4ca428', horn: '#d8d42c' } },
  { name: 'Right-shift - IV', finish: { body: { c: ['#5c5c6c', '#7c7c8c', '#4c4a58'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#a4a4b4', clear: 0.6 }, deep: '#2c2a34', foam: '#dcdce4', dragon: '#c4641c', mane: '#b04c18', head: '#cc6c20', horn: '#e49c3c' } },
  { name: 'Right-shift - VI', finish: { body: { c: ['#7c8c88', '#a4b0ac', '#64746f'], mix: 'marble', scale: 0.7, clear: 0.35 }, swirl: { c: '#d0dcd8', clear: 0.6 }, deep: '#34403c', foam: '#f0f4f0', dragon: '#3c3a30', mane: '#a89c74', head: '#4c4a3c', horn: '#c8bc94' } },
];

// --- Jelly Key: Zen Pond Spacebar/Enter/Shift ---
// A pond in clear resin with a school of koi, no two alike: five on Enter and Shift, eleven on a space bar, at both ends of the 6.25u one
// and all the way along the 7u one. Lily pads and blossoms between them, threads of pigment down the sides.
// Each koi: where, which way it heads in degrees, half its length, and its kind: 0 white with a red head, 1 red on white, 2 black on white, 3 black on red, 4 black.
const zenWide = {
  2.25: [[-1.28, 0.3, 214, 0.58, 0], [-1.42, -0.42, -28, 0.4, 1], [-0.36, 0.06, 152, 0.42, 1], [0.68, -0.32, 160, 0.56, 2], [1.24, 0.3, 176, 0.38, 3]],
  6.25: [[-5.62, 0.28, 12, 0.52, 3], [-4.86, 0.16, 168, 0.4, 2], [-4.0, -0.22, 6, 0.52, 0], [1.05, 0.04, 158, 0.38, 2], [1.98, 0.32, 166, 0.52, 3], [2.2, -0.34, 150, 0.36, 1], [3.36, -0.24, 170, 0.6, 1], [3.96, 0.38, 172, 0.5, 2], [4.62, 0.0, 78, 0.38, 0], [5.44, 0.34, 116, 0.38, 3], [5.38, -0.3, 128, 0.44, 4]],
  7: [[-6.5, 0.0, 236, 0.5, 3], [-5.72, 0.42, 170, 0.42, 2], [-5.2, -0.28, 10, 0.62, 0], [-3.72, 0.3, 112, 0.4, 1], [-1.12, 0.04, 146, 0.54, 1], [0.2, 0.36, 168, 0.54, 2], [1.36, -0.08, 122, 0.42, 4], [2.8, -0.04, -66, 0.5, 1], [4.06, 0.02, -28, 0.4, 3], [5.3, 0.36, 160, 0.42, 1], [6.16, -0.02, 38, 0.54, 3]],
};
/** What of a koi is at p along it (1 at the nose, -1 at the tail) and q beside it: nothing, 5 skin, 6 and 7 its patches, 8 fins. */
const zenKoi = (p, q, kind) => {
  const a = abs(q), b = min(disc(p - 0.26, q, 0.7, 0.3), line(p, q, 0, 0, -0.62, 0, 0.12 + 0.12 * clamp(p + 0.6)));
  if (b > 0) {
    const t = -p - 0.52;
    if ((t > 0 && t < 0.48 && a < 0.08 + 0.62 * t && a > 0.9 * (t - 0.3)) || line(p, a, 0.44, 0.2, 0.2, 0.5, 0.09) < 0) return kind === 4 ? 7 : 8;
    return 0;
  }
  if (kind === 0) return disc(p - 0.66, q, 0.18, 0.2) < 0 ? 6 : 5;
  if (kind === 4) return disc(p - 0.62, q, 0.13, 0.14) < 0 ? 5 : 7;
  // Saddles of color, each a different size and to another side.
  const patch = min(disc(p - 0.6, q - 0.04, 0.17, 0.2), disc(p - 0.14, q + 0.1, 0.22, 0.27), disc(p + 0.3, q - 0.06, 0.16, 0.2)) < 0;
  if (kind === 3) return min(disc(p - 0.38, q - 0.16, 0.14, 0.18), disc(p + 0.02, q + 0.14, 0.17, 0.2), disc(p + 0.42, q, 0.1, 0.2)) < 0 ? 7 : disc(p - 0.16, q - 0.16, 0.14, 0.12) < 0 ? 5 : 6;
  return patch ? kind === 1 ? 6 : 7 : 5;
};

cast('d6b9672e', 'Jelly Key', 'Zen Pond Spacebar/Enter/Shift (2018/12/15)', 'body swirl edge deep pad fish spot ink fin', { swirl: 'body', edge: 'swirl', deep: 'body', pad: 'swirl', ink: 'spot', fin: 'fish' }, (h, u) => {
  const school = zenWide[u].map(([a, b, t, l, k]) => [a, b, cos((t * PI) / 180) / l, sin((t * PI) / 180) / l, k]), one = u < 3 ? long : bar;
  return (x, y, z) => {
    begin();
    add(one(x, y, z, h, 0.76, 0.12, u < 3 ? 0 : 0.08, 1.08), 0);
    if (dist() > 0.06) return dist();
    // The bed: dark in the middle, tinted patches along the back and at the ends, threads down the sides.
    const top = z > 0.94;
    const tint = noise(x * 1.1, y * 1.3 + 4, z * 0.8, 6) + (y > 0.5 ? 0.14 : 0) + (x < 0.7 - h ? 0.1 : 0) > 0.6;
    if (top && rect(x, y - 0.04, h - 0.44, 0.52, 0.2) + 0.5 * (noise(x * 2.4, y * 2.4, 1, 4) - 0.5) + (tint ? 0.16 : 0) < 0) paint(-1, 3);
    else if (tint) paint(-1, 2);
    if (!top) { if (jellyThreads(x, y, z, 7) > 0.48) paint(-1, 1); }
    else if (noise(x * 7 + 2 * sin(y * 4), y * 2.6, 1, 12) > 0.7) paint(-1, 1);
    if (z > 0.86) {
      const f = max(min(jellyDots(x, y, 0.44, 5, 0.42, 0.14, 0.36), jellyDots(x, y, 0.2, 2, 0.34, 0.16, 0.4)), 0.42 - noise(x * 1.3, y * 1.5, 3, 11), abs(y - 0.02) - 0.72);
      if (f < 0) { paint(-1, 4); swell(0.03 * smooth(0, -0.05, f)); }
      for (const [a, b, c, s, kind] of school) {
        const dx = x - a, dy = y - b;
        if (dx * dx + dy * dy > 0.42) continue;
        const p = dx * c + dy * s, q = dy * c - dx * s, m = zenKoi(p, q + 0.16 * p * p - 0.05, kind);
        if (m) { paint(-1, m); swell(0.05 * smooth(0.5, 0.1, abs(q))); break; }
      }
    }
    return dist();
  };
}, { step: 0.7, defaults: { fish: '#f6f2ea', spot: '#e0381c', ink: '#1c1a20', fin: '#e8e0d4' } });

// The rainbow of Chrome goes from end to end: blue, green, yellow, orange, pink.
ART37.zenChrome = {
  paints: Object.fromEntries(['#2ca4d4', '#2cb8b4', '#2cb464', '#a4d42c', '#f8c834', '#fc8c44', '#fc6458', '#fc549c'].flatMap((c, i) => [['b' + i, { c, clear: 0.4 }], ['s' + i, { c: ['#8cdcec', '#8ce4dc', '#8ce4a4', '#dcf08c', '#fce89c', '#fcc49c', '#fcb0a4', '#fcb0d4'][i], clear: 0.5 }]])),
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'swirl' && m !== 'edge' && m !== 'deep') return undefined;
    const t = x + 0.9 * (noise(x * 2, y * 2, z * 2, 3) - 0.5);
    return (m === 'swirl' ? 's' : 'b') + (t < -4.4 ? 0 : t < -2.8 ? 1 : t < -1.1 ? 2 : t < -0.1 ? 3 : t < 0.7 ? 4 : t < 2.9 ? 5 : t < 4.4 ? 6 : 7);
  },
};
// Boreal turns purple at its left end, and at the back towards the right.
ART37.zenBoreal = {
  paints: { dusk: { c: ['#9444b4', '#5c50a8', '#c444b8'], mix: 'marble', clear: 0.3 }, bloom: '#c890dc' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'swirl' && m !== 'edge' && m !== 'deep') return undefined;
    const n = noise(x * 1.8, y * 1.8, z * 1.8, 5);
    if (x + 1.6 * n > -5 && hypot((x - 4.9) / 1.1, (y - 0.7) / 0.5) + 1.2 * n > 1.4) return undefined;
    return m === 'swirl' ? n > 0.5 ? 'bloom' : undefined : 'dusk';
  },
};
MATCHED37.kd6b9672e = [
  { name: 'Nocturnal Sakura / Enter, Left shift (2.25u)', finish: { body: { c: '#6c3450', clear: 0.3 }, swirl: { c: '#fc80b0', clear: 0.5 }, edge: { c: '#d8203c', clear: 0.3 }, deep: '#3c2838', pad: '#f8a4c8', ink: '#e0381c' } },
  { name: 'Cinder / Enter, Left shift (2.25u)', finish: { body: { c: '#5c6078', clear: 0.3 }, swirl: { c: '#949ab4', clear: 0.5 }, edge: { c: '#464a5e', clear: 0.3 }, deep: '#2e303c', pad: '#a8aec4', ink: '#e0381c' } },
  { name: 'Lotus Pond / Spacebar (6.25u)', finish: { body: { c: '#f8b4c0', clear: 0.45 }, swirl: { c: '#fc90c8', clear: 0.4 }, edge: { c: '#d0d07c', clear: 0.45 }, deep: '#f8b4bc', pad: '#f0f0a8' } },
  { name: 'Chrome / Spacebar (6.25u)', art: 'zenChrome', finish: { body: { c: '#2cb464', clear: 0.4 }, swirl: { c: '#8ce4a4', clear: 0.5 }, pad: '#f4f4c4' } },
  { name: 'Boreal / Spacebar (7u)', art: 'zenBoreal', finish: { body: { c: '#2cb4a4', clear: 0.35 }, swirl: { c: '#7cdcc8', clear: 0.5 }, edge: { c: '#28b4cc', clear: 0.35 }, deep: '#1c9494', pad: '#d4f0c4' } },
  { name: 'Verdancy / Spacebar (6.25u)', finish: { body: { c: ['#1c9c74', '#34b48c', '#2ca47c'], mix: 'marble', clear: 0.35 }, swirl: { c: '#8ce4c0', clear: 0.5 }, edge: { c: '#a4d43c', clear: 0.35 }, deep: '#48a848', pad: '#d4f4e0' } },
  { name: 'Scarlet Dynasty / Spacebar (6.25u)', finish: { body: { c: ['#f0503c', '#f8784c', '#e83c40'], mix: 'marble', clear: 0.35 }, swirl: { c: '#fcb484', clear: 0.5 }, edge: { c: '#f86c7c', clear: 0.35 }, deep: '#f48454', pad: '#fcd8b4', fish: '#fce4d0', ink: '#d83c28' } },
  { name: 'Verdancy / Enter, Left shift (2.25u)', finish: { body: { c: '#2c9434', clear: 0.35 }, swirl: { c: '#8ce4c4', clear: 0.5 }, edge: { c: '#1c6c2c', clear: 0.35 }, deep: '#4c9c1c', pad: '#b4ecc4' } },
  { name: 'Scarlet Dynasty / Enter, Left shift (2.25u)', finish: { body: { c: '#ec3c3c', clear: 0.35 }, swirl: { c: '#fcb484', clear: 0.5 }, edge: { c: '#f05484', clear: 0.35 }, deep: '#e4404c', pad: '#fcc49c', spot: '#1c1a20' } },
];

// --- Jelly Key: Artifact series: Ethereal Reign (Enter/Shift) ---
// A valley cut from thin layers of wood: a river with side arms runs the length of the cap between terraced hills grown over with moss.
// Below it the block shows its layers, brown with pale seams.
const reignWater = [[-2.4, 0.2, -1.3, 0.34, 0.14], [-1.3, 0.34, -0.3, 0.1, 0.18], [-0.3, 0.1, 0.36, 0.16, 0.3], [0.36, 0.2, 0.9, 0.62, 0.12], [0.9, 0.62, 1.2, 1.1, 0.09], [-0.3, 0.1, -1.0, -0.44, 0.15], [-1.0, -0.44, -1.6, -1.1, 0.16], [1.9, 0.5, 2.4, 0.7, 0.08], [1.5, -0.8, 1.9, -1.1, 0.06]];
cast('124ed6da', 'Jelly Key', 'Artifact series – Ethereal Reign (Enter/Shift) (2018/10/08)', 'body seam moss shade bloom water deep foam rock', { shade: 'moss', bloom: 'moss', deep: 'water', foam: 'seam', rock: 'body' }, (h) => (x, y, z) => {
  begin();
  const e = long(x, y, z, h, 0.74, 0.16, 0, 1.26);
  if (e > 0.3) return e - 0.1;
  const wx = x + 0.3 * (noise(x * 2.2, y * 2.2, 1, 5) - 0.5), wy = y + 0.34 * (noise(x * 2.2, y * 2.2, 7, 6) - 0.5);
  let r = 9;
  for (const [ax, ay, bx, by, w] of reignWater) r = min(r, line(wx, wy, ax, ay, bx, by, w));
  // Hills in steps, up from the banks.
  const f = r / 0.13 + 1.6 * (noise(x * 2.6, y * 2.6, 2, 9) - 0.5), i = clamp(floor(f * 0.7), 0, 3), c = f * 0.7 - i, top = r < 0 ? 0.82 : 0.88 + 0.1 * i;
  add(smax(e, (z - top) * 0.5, 0.03), 0);
  if (dist() > 0.05) return dist();
  if (r < 0 && z > 0.5 - 0.3 * noise(x * 3, y * 3, 1, 2)) {
    paint(-1, r < -0.17 ? 6 : 5);
    if (abs(noise(x * 2.4, y * 3.4, 1, 14) - 0.5) < 0.035) paint(-1, 7);
    return dist();
  }
  // Moss hangs over the edge of the block here and there.
  const hang = 0.66 + 0.3 * (noise(x * 3.4, y * 3.4, 1, 21) - 0.5);
  if (z < hang || z < top - 0.04) { const k = z / 0.2, g = k - floor(k); paint(-1, g < 0.4 ? 1 : 0); if (g < 0.4) swell(0.01); return dist(); }
  const n = noise(x * 5, y * 5, z * 3, 3);
  if (c > 0.76 && i < 3 && n < 0.6) paint(-1, 1);
  else { paint(-1, n > 0.66 ? 4 : n < 0.36 ? 3 : 2); swell(0.018 * noise(x * 12, y * 12, z * 12, 2)); if (noise(x * 3.4, y * 3.4, 5, 17) > 0.74) paint(-1, 8); }
  return dist();
}, { step: 0.55, defaults: { seam: '#fcecd4' } });
MATCHED37.k124ed6da = [
  { name: 'Autumn', finish: { body: '#8c6854', seam: '#fcecd4', moss: '#ccc42c', shade: '#988c24', bloom: '#e06c34', water: '#78e838', deep: '#44bc34', foam: '#d8f070', rock: '#e0d49c' } },
  { name: 'Winter', finish: { body: '#8c6048', seam: '#fcece0', moss: '#fafcfa', shade: '#4c8c40', bloom: '#e0e6e2', water: '#3c88f8', deep: '#2468e4', foam: '#94bcfc', rock: '#ccd2ce' } },
  { name: 'Summer', finish: { body: '#8c6048', seam: '#fcecd8', moss: '#a0b424', shade: '#648420', bloom: '#c4d048', water: '#2cc8dc', deep: '#18a4c4', foam: '#b8f0f0', rock: '#d4cc9c' } },
  { name: 'Spring', finish: { body: '#94705c', seam: '#fcecdc', moss: '#8cb41c', shade: '#587c14', bloom: '#b4d44c', water: '#1c9cb4', deep: '#146c94', foam: '#a4e4e0', rock: '#e4dcb8' } },
];

// --- Jelly Key: Jelly Cakeboard Backspace ---
// A tiny keyboard on a cake: marshmallow keys in a tray of icing, on roughly spread cream with sprinkles, on a slab of sponge.
const cakeRow = (y, from, ...keys) => { let x = from; return keys.map(([w, m]) => { x += w; return [x - w / 2, y, w / 2 - 0.028, m]; }); };
cast('8302508d', 'Jelly Key', 'Jelly Cakeboard Backspace (2018/03/07)', 'body key esc del mod enter bar fn arrow cream cake dot1 dot2 dot3', { esc: 'key', del: 'mod', mod: 'body', enter: 'mod', bar: 'body', fn: 'key', arrow: 'key' }, (h) => {
  const K = [0.43, 1], keys = [
    ...cakeRow(0.5, -1.72, [0.34, 2], K, K, K, K, K, K, [0.52, 3]),
    ...cakeRow(0.06, -1.72, [0.52, 4], K, K, K, K, K, [0.77, 5]),
    ...cakeRow(-0.38, -1.62, [0.46, 7], K, [1.16, 6], [0.4, 8], K, [0.4, 8]),
  ];
  return (x, y, z) => {
    begin();
    const v = y - 0.02, slab_ = rect(x, v, h - 0.03, 0.98, 0.4);
    if (slab_ > 0.5) return slab_ - 0.2;
    // Sponge, then cream spread in long strokes, thicker in some places than in others.
    add(smax(slab_ - 0.03 + 0.04 * noise(x * 9, y * 9, z * 9, 2), max(z - 0.5, -z), 0.08), 10);
    const stroke = 0.03 * sin(z * 46 + 5 * noise(x * 1.6, y * 1.6, 1, 4)) + 0.07 * (noise(x * 3, y * 3, z * 5, 7) - 0.5);
    add(smax(slab_ + 0.03 + 0.5 * max(0, z - 0.6) * (z - 0.6) + stroke, abs(z - 0.68 - 0.03 * sin(x * 3)) - 0.18, 0.12) * 0.8, 9);
    if (dist() < 0.05 && z > 0.5) {
      const a = abs(y) > 0.8 || abs(x) < h - 0.5 ? x : 7 + y, d = jellyDots(a, z, 0.19, 5, 0.42, 0.2, 0.32);
      if (d < 0) paint(-1, 11 + floor(jellyLot(floor(a / 0.38), 3, 6) * 3));
    }
    if (z > 0.6) {
      const t = rect(x, v - 0.02, h - 0.17, 0.82, 0.32);
      add(smax(t, abs(z - 0.85) - 0.12, 0.08), 0);
      add(hypot(t + 0.09, z - 0.98) - 0.09, 0);
      if (t < 0.1) for (const [a, b, w, m] of keys) add(box(x - a, y - b, z - 1.06, w, 0.19, 0.14, 0.09), m);
    }
    return dist();
  };
}, { step: 0.7, defaults: { cake: { c: ['#fcc454', '#f4b43c'], mix: 'marble', scale: 2, matte: true, clear: 0.4 }, dot1: '#e4447c', dot2: '#3494d8', dot3: '#2c9470' } });
MATCHED37.k8302508d = [
  { name: 'Pink Hooligan', finish: { body: { c: '#ff88c8', clear: 0.3 }, key: '#fce4c4', esc: '#9c9cdc', mod: '#9c9cdc', bar: { c: '#ff80cc', clear: 0.2 }, fn: '#fce4c4', arrow: '#9c9cdc', cream: { c: '#fff4dc', clear: 0.6 } } },
  { name: 'Brownie Hooligan', finish: { body: '#5c3430', key: '#f8ecd0', del: '#5c3430', mod: '#fc9c7c', bar: '#fc9c7c', fn: '#fc9c7c', arrow: '#f8ecd0', cream: { c: '#fff4dc', clear: 0.6 } } },
];

// --- Jelly Key: Retro TV series: Blue Little Dot Enter Key, and the 2.25u limited edition ---
// A television as wide as Enter: a low shell with three keys and a row of slots in front, a colored bead round one long bulging glass. Under the glass
// the Earth, seen from the Moon with a flag on it; or nothing but the Moon; or nothing but stars.
const dotFar = [[-1.72, 0.3, 0.17], [-1.5, -0.24, 0.22], [-1.14, 0.5, 0.12], [-0.98, 0.08, 0.19], [-0.92, -0.42, 0.13], [-0.56, 0.38, 0.2], [-0.44, -0.2, 0.17], [-1.3, 0.16, 0.08], [-0.1, 0.6, 0.12], [-0.14, 0.12, 0.11], [-1.86, -0.08, 0.09], [-0.62, -0.02, 0.08]];
const dotNear = [[0.3, 0.02, 0.17], [0.62, 0.42, 0.2], [0.7, -0.3, 0.2], [1.1, 0.12, 0.23], [1.22, 0.58, 0.14], [1.14, -0.42, 0.13], [1.54, -0.18, 0.17], [1.62, 0.36, 0.18], [0.3, -0.46, 0.1], [0.36, 0.7, 0.09], [0.9, 0.7, 0.08], [1.82, 0.08, 0.1], [0.72, 0.06, 0.08], [1.4, 0.32, 0.07]];
/** 0 bare ground, 1 the shaded side of a crater, 2 its sunny rim. */
const dotCrater = (x, y, list) => {
  for (const [a, b, r] of list) {
    const d = hypot(x - a, y - b) / r;
    if (d > 1.12) continue;
    const side = (y - b - x + a) / r;
    return d > 0.78 ? side < -0.2 ? 2 : side > 0.5 ? 1 : 0 : side > 0.1 ? 1 : 0;
  }
  return noise(x * 6, y * 6, 1, 4) > 0.68 ? 2 : 0;
};
const dotPicture = (x, y) => {
  // The Earth, half in cloud.
  const e = hypot(x + 1.16, y - 0.0);
  if (e < 0.29) { const n = noise(x * 6.4 + 3, y * 6.4, 1, 8); return n > 0.56 ? 8 : noise(x * 5, y * 5, 2, 15) > 0.5 ? 7 : 6; }
  // The flag, on a bent pole planted in the Moon.
  const p = (x + 0.12) * 0.97 + (y - 0.5) * 0.24, q = (y - 0.5) * 0.97 - (x + 0.12) * 0.24;
  if (rect(p, q, 0.19, 0.14) < 0) return p < -0.02 && q > -0.02 ? 11 : floor((q + 0.14) / 0.056) & 1 ? 9 : 10;
  if (line(x, y, 0.02, 0.36, 0.44, 0.22, 0.024) < 0) return 12;
  const moon = x > 1.2 ? -1 : hypot(x - 1.18, y + 0.14) - 1.22 + 0.07 * (noise(y * 7, 1, 1, 3) - 0.5);
  return moon < 0 ? 3 + dotCrater(x, y, dotNear) : [2, 17, 18][dotCrater(x, y, dotFar)];
};
const dotScene = (h) => (x, y, z) => {
  begin();
  const v = y - 0.02, t = clamp(z / 0.86), foot = rect(x, v, h - 0.12 * t, 0.98 - 0.1 * t, 0.36);
  if (foot > 0.5) return foot - 0.2;
  add(smax(foot, max(z - 0.82, -z), 0.14), 0);
  if (z > 0.1 && z < 0.95 && y < -0.5) {
    // Three keys in a notch, then slots.
    const k = x + h - 0.86;
    if (abs(k) < 0.7) {
      carve(box(k, y + 0.98, z - 0.8, 0.52, 0.17, 0.17, 0.05), 0.04, 0);
      const i = clamp(round(k / 0.3), -1, 1);
      add(box(k - i * 0.3, y + 0.86, z - 0.7, 0.13, 0.13, 0.13, 0.04), 14 + i);
    }
    const s = x - h + 0.98, i = clamp(round(s / 0.16), -3, 3);
    if (dist() < 0.05 && rect(s - i * 0.16, z - 0.42, 0.045, 0.27, 0.04) < 0) { paint(-1, 16); swell(-0.05); }
  }
  const g = rect(x, y - 0.09, h - 0.24, 0.72, 0.36);
  add(smax(abs(g + 0.03) - 0.055, abs(z - 0.82) - 0.09, 0.05), 1);
  const w = (y - 0.09) / 0.74, l = x / h;
  add(smax(g + 0.07, (z - 1.2 + 0.26 * w * w + 0.12 * l * l) * 0.9, 0.16), 2);
  if (dist() < 0.05 && g < -0.07 && z > 0.8) paint(-1, dotPicture(x, y));
  return dist();
};
const dotMats = 'body rim space moon pit peak globe land cloud flag stripe canton pole key key2 key3 vent hole rise', dotFallback = { space: 'body', moon: 'space', pit: 'moon', peak: 'moon', globe: 'space', land: 'globe', cloud: 'globe', flag: 'space', stripe: 'flag', canton: 'flag', pole: 'flag', key2: 'key', key3: 'key', vent: 'body', hole: 'space', rise: 'space' };
const dotPlanet = { space: { c: '#1c1c22', flake: '#8c909c', density: 0.03 }, moon: '#b4b4b4', pit: '#80807f', peak: '#dcdcda', globe: '#2474a8', land: '#d4d45c', cloud: '#f2f4f0', flag: '#f4ece8', stripe: '#e05848', canton: '#2c3c74', pole: '#54545a' };
const dotStars = { space: { c: '#1c1c22', flake: '#d8dce4', density: 0.12 } };
const dotNight = { space: { c: '#1a1a1e', flake: '#74787f', density: 0.04 } };
const dotLunar = { space: '#b4b4b4', hole: '#80807f', rise: '#dcdcda', moon: '#b4b4b4', pit: '#80807f', peak: '#dcdcda' };
cast('453b516f', 'Jelly Key', 'Retro TV Series – Blue Little Dot Enter Key (2017/10/5)', dotMats, dotFallback, dotScene, { step: 0.7, defaults: { key: '#f4f2ee' } });
MATCHED37.k453b516f = [
  { name: 'Orange (never sale before)', finish: { body: '#ffa45c', rim: '#80848c', key: '#f4f2ee', vent: '#d8501c', ...dotStars } },
  { name: 'Cyan/Magenta - Blue Little Dot', finish: { body: '#a4f4e4', rim: '#fc48b4', key: '#f4f2ee', vent: '#2c9c90', ...dotPlanet } },
  { name: 'Cyan/Magenta / Lunar Crust Sonata', finish: { body: '#a4f4e4', rim: '#fc48b4', key: '#f4f2ee', vent: '#2c9c90', ...dotLunar } },
  { name: 'Periwinkle/Yellow - Blue Little Dot', finish: { body: '#5c64e4', rim: '#fcd42c', key: '#f4f2ee', vent: '#24287c', ...dotPlanet } },
  { name: 'Black/red - Blue Little Dot', finish: { body: '#38383c', rim: '#e4281c', key: '#f4f2ee', vent: '#141418', ...dotPlanet, moon: '#c8bcae', pit: '#94887c', peak: '#ece2d6' } },
  { name: 'Orange (never sale before)', finish: { body: '#ffa45c', rim: '#80848c', key: '#f4f2ee', vent: '#d8501c', ...dotPlanet } },
  { name: 'Orange (never sale before)', finish: { body: '#ffa45c', rim: '#80848c', key: '#f4f2ee', vent: '#d8501c', ...dotLunar } },
  { name: 'Cyan/Magenta - Infinity & Beyond', finish: { body: '#a4f4e4', rim: '#fc48b4', key: '#f4f2ee', vent: '#2c9c90', ...dotNight } },
  { name: 'Periwinkle/Yellow - Infinity & Beyond', finish: { body: '#5c64e4', rim: '#fcd42c', key: '#f4f2ee', vent: '#24287c', ...dotNight } },
  { name: 'Periwinkle/Yellow - Lunar Crust Sonata', finish: { body: '#5c64e4', rim: '#fcd42c', key: '#f4f2ee', vent: '#24287c', ...dotLunar } },
  { name: 'Black/red - Infinity & Beyond', finish: { body: '#38383c', rim: '#e4281c', key: '#f4f2ee', vent: '#141418', ...dotStars } },
  { name: 'Black/red - Lunar Crust Sonata', finish: { body: '#38383c', rim: '#e4281c', key: '#f4f2ee', vent: '#141418', ...dotLunar } },
];
cast('8f99c936', 'Jelly Key', 'Retro TV series – 2.25u limited edition (2017/12/29)', dotMats, dotFallback, dotScene, { step: 0.7 });
// Three of one name, in the archive's order.
MATCHED37.k8f99c936 = [dotLunar, dotStars, dotPlanet].map((scene) => ({ name: 'Retro TV - 2.25u limited edition', finish: { body: '#f8e8cc', rim: '#f8f8f8', key: '#1ca4e0', key2: '#fcc41c', key3: '#e42c34', vent: '#a48c64', ...scene } }));

// --- Jelly Key: Constellation Enter The Star ---
// A sharp-edged block of dark, clear resin, packed with crumpled foil that catches the light at every angle.
cast('3b095ec7', 'Jelly Key', 'Constellation Enter The Star (2016/4/5)', 'body foil bright spark', { foil: 'body', bright: 'foil', spark: 'bright' }, (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.72, 0.04, 0, 1.08), 0);
  if (dist() > 0.05) return dist();
  // Each scrap of foil is creased into facets, some turned to the light.
  const u = x * 3.4 + 0.5 * sin(y * 5), v = y * 3.6 + z * 3.2, I = floor(u), J = floor(v);
  let d = 9, second = 9, a = 0, b = 0;
  for (let i = I - 1; i < I + 2; i++) for (let j = J - 1; j < J + 2; j++) {
    const e = hypot(u - i - jellyLot(i, j, 1), v - j - jellyLot(i, j, 2));
    if (e < d) { second = d; d = e; a = i; b = j; } else if (e < second) second = e;
  }
  const lot = jellyLot(a, b, 3), crease = noise(x * 9, y * 9, z * 9, 7) + 0.3 * (jellyLot(a, b, 4) - 0.5);
  if (lot < 0.12 || second - d < 0.1) return dist();
  paint(-1, crease > 0.68 ? 3 : crease > 0.52 ? 2 : crease > 0.3 ? 1 : 0);
  return dist();
}, { step: 0.8 });
MATCHED37.k3b095ec7 = [
  { name: 'Enter The Star / Blue', finish: { body: { c: '#0c1868', clear: 0.3 }, foil: '#1c5ce0', bright: '#2ca0f4', spark: '#a4ecfc' } },
  { name: 'Enter The Star / Brown', finish: { body: { c: '#44200c', clear: 0.2 }, foil: '#5c2c10', bright: '#74380f', spark: '#fcbc5c' } },
  { name: 'Enter The Star / Green', finish: { body: { c: '#14541c', clear: 0.3 }, foil: '#2c9420', bright: '#5ccc38', spark: '#d4f4a4' } },
  { name: 'Enter The Star / Violet', finish: { body: { c: '#1a0c74', clear: 0.3 }, foil: '#3c1cb4', bright: '#7444e8', spark: '#d8c4fc' } },
  { name: 'Enter The Star / Red', finish: { body: { c: '#8c0c1c', clear: 0.3 }, foil: '#d4182c', bright: '#f43c4c', spark: '#fcb4b4' } },
];

// --- Nubbinator: Stepped Control, Enter ---
// Plain, crisp keycaps in poured resin, two colors running into each other. Control has a raised left half and a lower right one, with a rounded step between.
cast('a154b65', 'Nubbinator', 'Stepped Control', 'body top step', { top: 'body', step: 'top' }, (h) => (x, y, z) => {
  begin();
  const k = smooth(-0.02, 0.14, x), high = 1.06 - 0.17 * k;
  add(smax(long(x, y, z, h, 0.72, 0.06, 0, 1.06), z - high, 0.05) * 0.9, 0);
  if (dist() < 0.05 && z > high - 0.05) paint(-1, k > 0.1 && k < 0.98 ? 2 : 1);
  return dist();
}, { step: 0.7 });
// Seconds are poured from what was left over: yellow over teal over crimson.
ART37.nubbinSeconds = {
  paints: { yellow: '#f8e48c', teal: '#2ca4b4', pale: '#8cd8dc', crimson: '#d0245c' },
  mark(x, y, z) {
    if (x < -1.5 + 0.1 * z || hypot((x - 1.42) / 0.26, (y - 0.42) / 0.44) < 1) return 'crimson';
    if (z < 0.86) return y < -0.6 && z < 0.5 + 0.06 * sin(x * 4) ? 'crimson' : y < -0.6 ? z < 0.6 ? 'yellow' : 'pale' : 'yellow';
    const edge = x < 0.05 ? -0.42 + 0.34 * smooth(-0.5, -1.3, x) + 0.12 * smooth(-0.4, 0, x) : -0.6 + 0.4 * smooth(0.2, 1.0, x);
    return y < edge ? 'teal' : 'yellow';
  },
};
// A dark cloud in the red, just past the step.
ART37.nubbinSmudge = {
  paints: { smudge: '#6c4a44', haze: '#8c4240' },
  mark(x, y, z) {
    const d = disc(x - 0.36, y - 0.22, 0.34, 0.26) + 0.24 * (noise(x * 5, y * 5, 1, 6) - 0.5);
    return z < 0.8 || d > 0.08 ? undefined : d < -0.08 ? 'smudge' : 'haze';
  },
};
MATCHED37.ka154b65 = [
  { name: 'Unnamed 2', finish: { body: { c: ['#7cb428', '#84a878', '#6c84b4', '#5c6cc8'], mix: 'fade', axis: 'x', clear: 0.4 } } },
  { name: 'Unnamed 3', finish: { body: { c: ['#147480', '#54305c', '#c01c30'], mix: 'fade', axis: 'x', clear: 0.35 }, top: { c: ['#54348c', '#74309c', '#b42c80', '#c42864'], mix: 'fade', axis: 'x', flake: '#c49ce4', density: 0.14 }, step: '#7c1c4c' } },
  { name: 'Unnamed 4', finish: { body: { c: ['#382c84', '#6c7484', '#d0e07c', '#e0ec84'], mix: 'fade', axis: 'x', clear: 0.35 }, step: '#d4ecc4' } },
  { name: 'Unnamed 5', finish: { body: { c: ['#1c80c0', '#2c9cbc', '#6cc48c', '#b4dc3c'], mix: 'fade', axis: 'x', clear: 0.4 }, step: '#3c8c94' } },
  { name: 'Seconds', art: 'nubbinSeconds', finish: { body: '#f8e48c' } },
  { name: 'Unnamed 1', finish: { body: { c: ['#98202a', '#a82c34', '#881a22'], mix: 'marble', clear: 0.3 }, top: '#a8403f', step: '#8c3638' }, art: 'nubbinSmudge' },
  { name: 'Unnamed 6', finish: { body: { c: ['#1c6478', '#3c3484', '#a41c5c', '#b01c50'], mix: 'fade', axis: 'x', clear: 0.35 }, top: { c: ['#6c7c94', '#9468c4', '#8c60b4', '#a8588c'], mix: 'fade', axis: 'x', flake: '#c8b0e4', density: 0.16 }, step: { c: '#9c70a0', flake: '#c8b0e4', density: 0.12 } } },
];
// Through the cloudier ones the round post under the top shows as a dark spot.
cast('872e6008', 'Nubbinator', 'Enter', 'body top post', { top: 'body', post: 'top' }, (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.73, 0.05, 0.04, 1.06), 0);
  if (dist() < 0.05 && z > 0.98) paint(-1, hypot(x + 0.05, y + 0.02) < 0.27 ? 2 : 1);
  return dist();
}, { step: 0.8 });
MATCHED37.k872e6008 = [
  { name: 'Unnamed 1', finish: { body: { c: '#d41c34', clear: 0.35 }, top: { c: ['#d85450', '#e06460', '#e4505c'], mix: 'marble', flake: '#f0a890', density: 0.1 } } },
  { name: 'Unnamed 2', finish: { body: { c: ['#9cbc2c', '#9cac74', '#7870b4', '#7464c0'], mix: 'fade', axis: 'x', clear: 0.35 }, top: { c: ['#b4cc84', '#a8bca4', '#9ca4c0', '#8c88cc'], mix: 'fade', axis: 'x', clear: 0.2 }, post: '#84a88c' } },
  { name: 'Unnamed 3', finish: { body: { c: ['#148c9c', '#18889c', '#3c6484', '#c01c54'], mix: 'fade', axis: 'x', clear: 0.35 }, post: '#1c5c70' } },
  { name: 'Unnamed 4', finish: { body: { c: ['#5444ac', '#6454b4', '#98a4a4', '#d0e08c'], mix: 'fade', axis: 'x', clear: 0.35 }, top: { c: ['#6450b8', '#7868bc', '#a8b8a8', '#c8e4a4'], mix: 'fade', axis: 'x' } } },
  { name: 'Unnamed 5', finish: { body: { c: ['#1c6cac', '#189ca8', '#2cac7c', '#a8cc34'], mix: 'fade', axis: 'x', clear: 0.35 }, top: { c: ['#189cac', '#1cacac', '#3cb47c', '#b4d04c'], mix: 'fade', axis: 'x', clear: 0.2 }, post: '#146c5c' } },
];
