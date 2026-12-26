// What sculpts look like on wide keys, modelled by eye from archive photos. See wide.js for how these work.

import { add, begin, disc, dist, egg, limb, melt, paint, smax, smooth, swell, unrollY } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { along, long, wide } from './wide.js';

const { PI, abs, cos, floor, hypot, max, min, sin } = Math;

// --- Jelly Key: the koi of the Zen Ponds ---
// Every wide pond has several koi and no two swim alike, so they share one koi: a spine that bends from snout to tail,
// with the body, the fins and a trailing veil of a tail laid out along it.

const pondSteps = 14, pondTurn = PI / 180;

/** A koi: its middle, where that part of it heads (degrees, 0 = right, 90 = away), its length, how far body and tail bend, how long the tail is, and its markings. */
const pondKoi = ([x, y, head, size, bend = 0, sway = 0, veil = 0.5, marks = 0], fat = 1) => {
  const ds = (1 + veil) / pondSteps, px = [0], py = [0];
  let a = (head + 180 - bend / 2) * pondTurn, mx = 0, my = 0;
  for (let i = 0; i < pondSteps; i++) {
    const s = (i + 0.5) * ds;
    a += (s < 1 ? bend * ds : (sway * ds) / veil) * pondTurn;
    px.push(px[i] + cos(a) * ds); py.push(py[i] + sin(a) * ds);
    if (s < 0.5) { mx = px[i + 1]; my = py[i + 1]; }
  }
  let far = 0;
  for (let i = 0; i <= pondSteps; i++) { px[i] -= mx; py[i] -= my; far = max(far, hypot(px[i], py[i])); }
  return { x, y, size, fat, veil, marks, ds, px, py, far: (far + 0.34) * size, seed: x * 3.1 + y * 7.7 };
};

let pondS = 0, pondQ = 0, pondD = 0;
/** Finds the nearest spot on a koi's spine: how far along (snout 0, root of the tail 1), how far to the side, and how far away. */
const pondAlong = (f, x, y) => {
  const { px, py, ds } = f, u = (x - f.x) / f.size, v = (y - f.y) / f.size;
  pondD = 1e9;
  for (let i = 0; i < pondSteps; i++) {
    const ex = (px[i + 1] - px[i]) / ds, ey = (py[i + 1] - py[i]) / ds, wx = u - px[i], wy = v - py[i];
    let t = wx * ex + wy * ey;
    t = max(i ? 0 : -1, min(i < pondSteps - 1 ? ds : 1, t));
    const d = hypot(wx - ex * max(0, t), wy - ey * max(0, t));
    if (d < pondD) { pondD = d; pondS = i * ds + t; pondQ = ex * wy - ey * wx; }
  }
};

/** Half the width of a koi's body. */
const pondWide = (s) => 0.145 * smooth(-0.14, 0.24, s) * (1 - 0.74 * smooth(0.36, 1, s));

/** Is this spot of the body in the second color? 0 bands over head and back, 1 a cap on the head, 2 blotches, 3 a band behind the head and one before the tail. */
const pondMark = (f, s, q) => {
  const w = 0.07 * sin(q * 26 + f.seed) + 0.05 * sin(s * 17 + f.seed * 3);
  switch (f.marks) {
    case 0: return (s > 0.03 && s < 0.2 + w) || (s > 0.34 + w && s < 0.58 - w) || (s > 0.74 + w && s < 0.92);
    case 1: return hypot(s - 0.15, q) < 0.085;
    case 2: return noise(s * 6.5 + f.seed, q * 7, 1, 5) > 0.55;
    case 3: return (s > 0.24 + w && s < 0.4 - w) || (s > 0.62 + w && s < 0.74);
    default: return false;
  }
};

/** Lays koi over whatever surface is there. `m` are the numbers of body, marks, fins and the folds between them, `high` is how far the koi stand out. */
const pondSwim = (list, x, y, m, high = 0.07) => {
  for (const f of list) {
    if (hypot(x - f.x, y - f.y) > f.far) continue;
    pondAlong(f, x, y);
    const { size, veil, fat } = f, s = pondS, q = pondQ, aq = abs(q), b = dist(), side = aq + 0.1 - 0.1 * fat;
    if (s > 0.9) {
      // The tail opens like a wet cloth, forked and split into strands towards its end.
      const t = (s - 0.9) / (veil + 0.1), w = 0.04 + (0.1 + 0.2 * veil) * smooth(0, 0.6, t), fold = sin((q / w) * 5.5 + 2.2 * t + f.seed);
      const d = max(aq - w - 0.02 * sin(s * 15 + f.seed), t - 0.8 - 0.2 * min(1, aq / w) - 0.09 * fold, t > 0.66 ? -0.35 - fold * 0.6 : -1) * size;
      add(smax(d * 0.8, b - 0.035 - 0.02 * fold, 0.02), fold < -0.45 ? m[3] : m[2]);
    }
    if (s > 0.18 && s < 0.95) {
      const fin = min(limb(s, side, 0, 0.27, 0.1, 0, 0.46, 0.27, 0, 0.03, 0.075), limb(s, side, 0, 0.62, 0.06, 0, 0.76, 0.16, 0, 0.025, 0.045)) * size;
      add(smax(fin * 0.8, b - 0.035, 0.02), m[2]);
    }
    const d = (pondD - pondWide(s) * fat) * size;
    if (s < 1.06) add(smax(d * 0.85, b - high * (0.45 + 0.55 * smooth(0, -0.09 * size, d)), 0.02), s > 0 && pondMark(f, s, q) ? m[1] : m[0]);
  }
};
/** The first list for a width that is not less than `u`, or the last there is. */
const pondFor = (u, lists) => (lists.find(([w]) => u <= w) ?? lists[lists.length - 1])[1];
/** The koi for a cap. Their x is a share of `h`. */
const pondStock = (h, u, lists, fat) => pondFor(u, lists).map(([x, ...rest]) => pondKoi([x * h, ...rest], fat));

/** Tendrils of paint that climb the sides from the bottom: 0 none, 1 here. `u` runs along the side. */
const pondTendril = (u, z, gap, low, tall, seed) => {
  const k = u / gap + 0.4 * sin(z * 6 + u * 3), n = floor(k), reach = low + tall * noise(n * 3.7, seed, 1, 7), c = abs(k - n - 0.5);
  return z < reach ? c < 0.47 - 0.2 * max(0, z / reach) : hypot(c, (z - reach) / gap * 0.8) < 0.36;
};
/** Ribbons of poured resin, drawn out along the cap. */
const pondRibbon = (x, y, z, seed) => {
  const w = noise(x * 1.1, y * 2 + z, z * 1.4, seed);
  return abs(noise(x * 1.6 + 3 * w, y * 3.2 + 2 * w, z * 4 - 3 * w, seed + 1) - 0.5);
};

// --- Jelly Key: Zen Pond: Eden Flow ---
// A long pillow of clear resin. Big koi with veils as long as themselves: one on the smallest, two on Enter, five down the space bar.

const EDENFLOW_KOI = [
  [1.25, [[0.1, -0.26, 190, 1.25, 150, 140, 0.75, 0]]],
  [1.5, [[0.3, -0.1, 0, 1.25, 70, 100, 0.8, 0]]],
  [1.75, [[-0.36, 0.12, 165, 1.35, -40, 80, 0.75, 2]]],
  [2, [[-0.56, 0.0, 120, 1.1, 90, 80, 0.6, 0], [0.42, -0.22, 180, 1.2, 95, 150, 0.7, 2]]],
  [2.25, [[-0.56, 0.22, 170, 1.3, -30, 40, 0.75, 2], [0.5, -0.32, 184, 1.35, 125, 165, 0.8, 0]]],
  [3, [[-0.72, -0.06, 160, 1.05, 90, 80, 0.75, 0], [0.04, 0.06, 172, 1.3, -25, -30, 0.5, 2], [0.7, -0.24, 180, 1.1, 130, 150, 0.7, 0]]],
  [9, [[-0.86, -0.02, 165, 1.05, 80, 90, 0.7, 0], [-0.46, -0.1, -10, 1.15, 30, 30, 0.7, 2], [-0.07, 0.02, -8, 1.15, -25, 40, 0.7, 0], [0.32, 0.08, 165, 1.2, -35, -30, 0.7, 2], [0.83, -0.24, 180, 1.1, 125, 150, 0.7, 0]]],
];

wide('edenflow', (h, u) => {
  const koi = pondStock(h, u, EDENFLOW_KOI, 1.15);
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.76, 0.3, 0), 0);
    melt(egg(along(x, h), y, z - 0.56, 0.92, 0.92, 0.68), 0.2, 0);
    if (dist() > 0.12) return dist() - 0.04;
    paint(z - 0.24 - 0.2 * noise(x * 4 + 9, y * 4, z * 4, 3), 3);
    const w = pondRibbon(x, y, z, 8);
    paint(w - (z > 0.9 ? 0.045 : 0.07), 4);
    paint(0.24 - w, 3);
    if (z > 0.6) pondSwim(koi, x, y, [1, 2, 1, 4], 0.09);
    return dist();
  };
}, { step: 0.75 });

// --- Jelly Key: Zen Pond: Serene Waters ---
// A crisp clear block, tinted at the front, where paint splashes up the side. On Enter two big koi face each other, their tails curling round
// the ends; the space bar has a string of six.

const SERENEWATERS_KOI = [
  [1.25, [[0.0, 0.16, 5, 1.15, 100, 80, 0.8, 0]]],
  [1.5, [[0.14, 0.16, 8, 1.3, 70, 110, 0.75, 0]]],
  [1.75, [[0.28, 0.14, 12, 1.35, 35, 60, 0.8, 0]]],
  [2, [[-0.42, 0.14, -15, 1.15, -50, 40, 0.7, 0], [0.52, 0.0, 120, 1.15, -110, -70, 0.7, 2]]],
  [2.25, [[-0.46, -0.1, 4, 1.4, -80, -140, 0.75, 0], [0.32, 0.18, 172, 1.4, -40, -150, 0.8, 3]]],
  [3, [[-0.68, -0.1, -170, 1.2, -80, -90, 0.8, 2], [0.02, 0.0, -160, 1.3, 40, -60, 0.7, 0], [0.66, 0.16, 15, 1.2, 60, -60, 0.8, 3]]],
  [9, [[-0.86, -0.06, 8, 1.1, -70, -120, 0.7, 0], [-0.57, 0.08, 140, 1.05, 40, 40, 0.7, 2], [-0.24, 0.08, 165, 1.15, -20, 50, 0.7, 0], [0.14, 0.0, -8, 1.2, 25, -60, 0.75, 3], [0.48, 0.06, 170, 1.1, 40, -50, 0.7, 0], [0.82, 0.08, 175, 1.1, -60, -100, 0.7, 2]]],
];

wide('serenewaters', (h, u) => {
  const koi = pondStock(h, u, SERENEWATERS_KOI, 1.2);
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.66, 0.03, 0), 0);
    if (dist() > 0.12) return dist();
    // The tint of the front half, with a crown of splashes along its top.
    const tide = z + 0.55 * y + 0.16 * noise(x * 2.4, 2, 1, 4);
    if (tide < 0.42) paint(-1, 3);
    if (z < 0.99 && pondTendril(x, tide, 0.17, 0.36, 0.34, 3) && tide > 0.3) paint(-1, 4);
    if (z > 0.7) pondSwim(koi, x, y, [2, 1, 2, 4], 0.1);
    return dist();
  };
}, { step: 0.48 });

// --- Jelly Key: Zen Pond: Lost then found ---
// A streaky riverbed under a clear lid with small slender koi scattered over it: two on the short caps, four on Enter, nine down the space bar.

const LOSTFOUND_KOI = [
  [1.5, [[-0.34, 0.14, 70, 0.72, 50, -60, 0.6, 0], [0.36, -0.12, 165, 0.75, 30, 70, 0.6, 0]]],
  [1.75, [[-0.42, 0.1, -70, 0.75, -40, 60, 0.65, 0], [0.38, -0.1, 170, 0.78, 20, 60, 0.65, 0]]],
  [2, [[-0.5, 0.32, 175, 0.68, 30, -40, 0.5, 0], [-0.14, -0.22, 140, 0.7, -30, 50, 0.6, 2], [0.18, 0.32, 160, 0.66, -40, -30, 0.5, 0], [0.5, -0.26, 178, 0.72, 40, 50, 0.6, 0]]],
  [2.25, [[-0.6, 0.02, -68, 0.76, 25, 65, 0.65, 0], [-0.1, 0.26, 12, 0.66, -10, 30, 0.6, 0], [0.18, -0.04, 200, 0.72, -60, -30, 0.65, 0], [0.62, -0.2, 165, 0.74, 20, 60, 0.7, 2]]],
  [3, [[-0.66, 0.1, -50, 0.8, 40, 60, 0.65, 0], [-0.06, 0.02, 150, 0.8, 80, 60, 0.65, 0], [0.36, -0.14, 160, 0.78, -30, -50, 0.65, 2], [0.7, -0.02, 190, 0.76, 30, 40, 0.6, 0]]],
  [9, [[-0.89, 0.1, -20, 0.72, 40, 40, 0.6, 0], [-0.69, -0.02, 120, 0.7, -40, -50, 0.65, 2], [-0.48, 0.24, 178, 0.7, 15, -30, 0.6, 1], [-0.3, -0.12, 135, 0.72, 40, 40, 0.65, 0], [-0.08, 0.12, -30, 0.74, 20, 40, 0.65, 0], [0.16, 0.2, 172, 0.7, -25, -30, 0.6, 2], [0.38, -0.16, 20, 0.74, 25, 40, 0.65, 0], [0.62, 0.1, -25, 0.74, -40, 50, 0.65, 2], [0.86, -0.02, 160, 0.72, 50, 50, 0.6, 0]]],
];

wide('k2348e758', (h, u) => {
  const koi = pondStock(h, u, LOSTFOUND_KOI, 1.15);
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.8, 0.32, 0, 1.16), 0);
    const d = dist();
    if (d > 0.1) return d - 0.03;
    // Rock runs down the sides in streaks and lies in ripples on the bed.
    const w = z < 0.95 ? noise(x * 5, y * 5, z * 1.7, 3) - 0.12 * z : noise(x * 3.2, y * 9 + 2 * noise(x * 2, y * 2, 1, 6), 1, 3) - 0.1;
    if (w > 0.5) paint(-1, 3);
    if (z > 0.7) pondSwim(koi, x, y, [1, 2, 4, 4], 0.07);
    return dist();
  };
}, { step: 0.75 });

// --- Jelly Key: Zen Pond IV ---
// Paint poured over a clear block in three bands, the front one running down in tendrils, with rafts of foam along the seams. Stout koi
// crowd the middle: two on the short caps, four on Enter, ten down the space bar.

const PONDFOUR_KOI = [
  [1.25, [[-0.36, 0.34, 175, 0.72, 40, 40, 0.35, 2], [0.14, -0.14, 160, 0.95, 60, 50, 0.45, 0]]],
  [1.75, [[-0.4, 0.2, 165, 0.82, -40, -40, 0.4, 2], [0.4, -0.08, 150, 0.88, 110, 60, 0.4, 0]]],
  [2, [[-0.58, 0.1, 80, 0.82, 40, 40, 0.4, 2], [-0.1, 0.26, 165, 0.78, -30, -40, 0.4, 0], [0.18, -0.26, 20, 0.8, 40, 30, 0.35, 0], [0.56, 0.02, 135, 0.86, -40, 40, 0.4, 2]]],
  [2.25, [[-0.62, 0.18, -25, 0.86, -80, 30, 0.4, 0], [-0.2, -0.18, 130, 0.84, -45, 30, 0.4, 2], [0.12, 0.3, 172, 0.84, -45, 40, 0.4, 0], [0.56, -0.16, 128, 0.94, 25, 50, 0.4, 2]]],
  [3, [[-0.72, 0.16, -30, 0.84, -60, 30, 0.4, 0], [-0.38, -0.1, 140, 0.82, -40, 30, 0.4, 2], [-0.02, 0.3, 172, 0.8, 30, 40, 0.35, 2], [0.32, -0.16, 120, 0.9, 50, 40, 0.4, 0], [0.72, 0.0, 160, 0.86, -40, 40, 0.4, 0]]],
  [9, [[-0.89, 0.16, -30, 0.76, -40, 40, 0.4, 0], [-0.75, -0.24, 20, 0.76, 30, -30, 0.4, 1], [-0.56, 0.2, 110, 0.76, 50, 40, 0.4, 2], [-0.38, -0.08, 95, 0.8, 40, -30, 0.45, 0], [-0.19, 0.22, 175, 0.76, 40, 40, 0.35, 2], [-0.04, -0.24, 160, 0.78, -30, 40, 0.4, 2], [0.2, 0.12, 150, 0.8, -50, 40, 0.4, 0], [0.43, -0.18, 35, 0.78, 60, 30, 0.4, 0], [0.63, 0.18, 165, 0.78, -40, 30, 0.4, 2], [0.85, -0.06, 140, 0.8, 70, 40, 0.4, 0]]],
];

wide('k5d62a629', (h, u) => {
  const koi = pondStock(h, u, PONDFOUR_KOI, 1.3);
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.84, 0.13, 0.01, 1.08), 0);
    if (dist() > 0.12) return dist();
    // Bands from front to back: tendrils up the front, clear pond, a paler strip behind.
    const w = noise(x * 1.5, y * 1.5, z * 1.5, 4), v = unrollY(y, z) + 0.5 * (w - 0.5), foam = noise(x * 6, y * 6, z * 5, 11);
    if (y < 0 ? pondTendril(x, v + 1.5, 0.15, 0.62, 0.42, 5) : v > 0.62) paint(-1, 3);
    if (z < 0.96) paint(noise(x * 6, 1, z * 1.7 + 3 * w, 9) < 0.24 ? -1 : 1, 4);
    else if (foam > 0.62 && min(abs(v + 0.6), abs(v - 0.6)) < 0.13) { paint(-1, 4); swell(0.02); }
    if (z > 0.8) pondSwim(koi, x, y, [1, 2, 1, 4], 0.09);
    return dist();
  };
}, { step: 0.55 });

// --- Jelly Key: Zen Pond III: Cherry Circle of Life ---
// Two waters meet across the middle in a line of foam and fall down every side in long strokes. Little koi swim on top: three on the
// short caps, five on Enter, nine down the space bar.

const CHERRY_KOI = [
  [1.5, [[-0.36, 0.28, 130, 0.56, 20, 20, 0.35, 1], [0.08, -0.16, -80, 0.6, 20, 20, 0.3, 0], [0.42, 0.2, 100, 0.58, -20, 20, 0.3, 0]]],
  [1.75, [[-0.5, 0.2, 105, 0.56, 30, 20, 0.35, 1], [-0.16, -0.16, -75, 0.62, 25, 20, 0.3, 0], [0.22, 0.3, 170, 0.56, 25, 20, 0.3, 2], [0.46, -0.2, 15, 0.58, 20, 20, 0.35, 0]]],
  [2, [[-0.48, 0.28, 170, 0.6, 20, 20, 0.3, 2], [0.18, 0.3, 125, 0.56, 40, 20, 0.35, 1], [-0.12, -0.24, -30, 0.62, 25, 20, 0.35, 0], [0.48, -0.06, 170, 0.6, -20, 20, 0.35, 0]]],
  [2.25, [[-0.52, 0.02, -62, 0.68, 10, 20, 0.4, 1], [-0.24, 0.36, -70, 0.52, 25, 20, 0.25, 2], [-0.12, -0.2, -65, 0.64, 25, 30, 0.3, 0], [0.32, 0.26, 4, 0.58, 20, 20, 0.3, 0], [0.42, -0.24, 175, 0.72, -20, 25, 0.4, 0]]],
  [3, [[-0.6, 0.2, 120, 0.6, 30, 20, 0.35, 2], [-0.28, -0.14, 150, 0.64, -30, 20, 0.35, 0], [0.04, 0.26, 20, 0.58, 20, 20, 0.35, 1], [0.24, -0.18, 172, 0.7, -35, 25, 0.35, 0], [0.62, 0.1, -10, 0.6, 20, 20, 0.35, 0]]],
  [9, [[-0.87, 0.22, 170, 0.56, 20, 20, 0.3, 2], [-0.76, -0.16, 8, 0.62, 20, 20, 0.35, 0], [-0.55, 0.12, -40, 0.58, 30, 20, 0.35, 1], [-0.14, 0.2, -60, 0.58, 25, 20, 0.35, 2], [0.06, -0.2, -20, 0.64, 20, 20, 0.35, 0], [0.24, 0.24, 175, 0.56, 20, 20, 0.3, 0], [0.45, -0.1, 15, 0.62, 30, 20, 0.35, 0], [0.62, 0.26, 150, 0.56, 20, 20, 0.35, 1], [0.8, -0.12, -70, 0.64, 25, 20, 0.3, 2]]],
];

wide('ked9d508', (h, u) => {
  const koi = pondStock(h, u, CHERRY_KOI, 1.25);
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.66, 0.08, 0.02, 1.12), 0);
    if (dist() > 0.12) return dist();
    // Where the two waters meet, with foam along the line.
    const side = abs(along(x, h)) > abs(y), s = side ? y : x, meet = x + 0.1 * h + 0.35 * y + 0.8 * (noise(x * 2, y * 2.6, z * 1.6, 6) - 0.5);
    if (meet > 0) paint(-1, 3);
    if (z < 1.02) {
      // Paint running down the sides in long streaks.
      const w = noise(s * 7, z * 1.1, side ? 3 : 7, 4) + 0.35 * noise(s * 19, z * 2.2, 2, 9);
      if (w < 0.42) paint(-1, 4); else if (w > 0.94 || (abs(meet) < 0.2 && w > 0.66)) paint(-1, 5);
      if (dist() < 0.04) swell(0.02 * w);
      return dist();
    }
    // Pebbles of paint along the seam and here and there by the edge, and eddies in the water.
    const e = min(0.7 - abs(y - 0.04), h - 0.3 - abs(x)), p = noise(x * 6.5, y * 6.5, 1, 12), eddy = noise(x * 1.5, y * 1.5, 1, 5);
    if (p > 0.5 && (abs(meet) < 0.26 || (e < 0.22 && eddy > 0.5))) { paint(-1, 5); swell(0.02); } else if (abs(sin(eddy * 30 + 3 * p)) < 0.2) paint(-1, 4);
    pondSwim(koi, x, y, [1, 2, 1, 1], 0.07);
    return dist();
  };
}, { step: 0.75 });

// --- Jelly Key: Zen Pond II: A Story of Everything ---
// Slender koi with whips of tails under a smooth clear top: two up to Enter, three on the long Shift, four down the space bar, in drifts of
// little round leaves, with weed painted up the sides.

const STORY_KOI = [
  [1.5, [[-0.36, 0.0, -75, 0.86, -35, 60, 0.45, 0], [0.4, 0.02, 115, 0.86, -45, 50, 0.45, 4]]],
  [2, [[-0.42, 0.02, -65, 0.92, -40, 60, 0.45, 0], [0.38, 0.0, 120, 0.94, -50, 50, 0.45, 4]]],
  [2.25, [[-0.36, 0.12, 178, 1.05, -30, 15, 0.5, 0], [0.4, -0.02, 120, 0.98, -50, 40, 0.5, 4]]],
  [3, [[-0.58, 0.22, 172, 1.0, -30, 30, 0.45, 4], [-0.42, -0.24, 5, 0.94, -25, -30, 0.45, 0], [0.55, -0.02, 122, 1.0, -45, 40, 0.5, 0]]],
  [9, [[-0.72, 0.06, -45, 0.96, -45, 40, 0.5, 0], [-0.1, 0.04, 172, 0.98, -45, 30, 0.5, 4], [0.34, -0.08, -65, 0.94, 35, -40, 0.5, 0], [0.56, 0.04, 118, 0.98, -45, 30, 0.5, 4]]],
];

wide('ke39da103', (h, u) => {
  const koi = pondStock(h, u, STORY_KOI), pads = [];
  // Drifts of leaves: thick along the back and the front right, none under the koi.
  const any = (i) => { const v = sin(i * 127.1 + 3) * 43758.5; return v - floor(v); };
  for (let i = 0; i < h * 34; i++) {
    const x = (any(i) * 2 - 1) * (h - 0.42), y = (any(i + 500) * 2 - 1) * 0.6, r = 0.045 + 0.06 * any(i + 900) ** 2;
    if (noise(x * 1.3, y * 1.3, 1, 21) + 0.18 * (y > 0.3) < 0.46) continue;
    if (koi.some((f) => { pondAlong(f, x, y); return pondD * f.size < 0.24 + r; }) || pads.some((p) => hypot(p[0] - x, p[1] - y) < p[2] + r)) continue;
    pads.push([x, y, r]);
  }
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.7, 0.08, 0.02, 1.2), 0);
    if (dist() > 0.12) return dist();
    if (z < 1.13) {
      // Weed in long strands, in clumps.
      const side = abs(along(x, h)) > abs(y), s = side ? y : x;
      paint(-1, z < 0.3 + 0.16 * noise(s * 4, 1, side ? 2 : 6, 5) ? 3 : 1);
      if (pondTendril(s, z, side ? 0.18 : 0.13, 0.1, 0.35 + 1.5 * smooth(0.4, 0.75, noise(s * 1.1, side ? 3 : 5, 1, 13)), side ? 2.2 : 8.1)) { paint(-1, 2); swell(0.008); }
      return dist();
    }
    for (const [a, b, r] of pads) { const d = hypot(x - a, y - b) - r; if (d < 0.05) add(smax(d, dist() - 0.015, 0.02), 9); }
    for (const f of koi) {
      if (hypot(x - f.x, y - f.y) > f.far) continue;
      pondAlong(f, x, y);
      const { size } = f, s = pondS, q = pondQ, aq = abs(q), b = dist(), pale = f.marks !== 4, own = pale ? 4 : 7;
      // The tail is a narrow whip that forks at its end, the side fins are broad.
      const t = max(0, s - 0.95), tail = max(abs(aq - 0.3 * t * t) - 0.05 + 0.03 * t, 0.9 - s, s - 1 - f.veil);
      const fin = min(limb(s, aq, 0, 0.26, 0.09, 0, 0.42, 0.27, 0, 0.035, 0.07), limb(s, aq, 0, 0.6, 0.06, 0, 0.72, 0.14, 0, 0.025, 0.035));
      add(smax(min(tail, fin) * size * 0.8, b - 0.035, 0.02), own);
      const d = (pondD - pondWide(s)) * size;
      if (d < 0.05 && s < 1.06) {
        const w = 0.05 * sin(q * 25 + s * 9);
        add(smax(d * 0.85, b - 0.03 - 0.06 * smooth(0, -0.1, d), 0.02), pale ? (s > 0.05 && s < 0.24 + w ? 5 : s > 0.4 + w && s < 0.72 - w ? 6 : 4) : (s > 0.3 + w && s < 0.5 - w) || (s > 0.7 + w && s < 0.88) ? 6 : 7);
        if (hypot(s - 0.1, aq - 0.088) < 0.04) paint(-1, 8);
      }
    }
    return dist();
  };
}, { step: 0.7 });

// --- Jelly Key: A Betta Saga ---
// Fighting fish with ruffled fins among craggy rocks: two fish alone on the smallest cap, two and rocks at both ends on Enter,
// three on the long Shift.

// Colors of a fish: body, tail and the fins along its sides.
const SAGA_FISH = [
  [1.25, [[-0.36, -0.04, -55, 0.95, 30, -30, 0.6, 0], [0.38, 0.06, 130, 0.95, 40, 30, 0.6, 1]]],
  [2.25, [[-0.2, 0.0, 200, 1.1, 20, 40, 0.65, 0], [0.36, 0.26, 172, 1.0, -25, -25, 0.6, 1]]],
  [3, [[-0.36, 0.04, 160, 1.0, -80, -40, 0.55, 0], [0.04, 0.14, -66, 0.95, 20, 40, 0.55, 2], [0.36, -0.08, 122, 1.05, -30, 30, 0.6, 1]]],
];
const SAGA_PARTS = [[4, 6, 7], [4, 5, 3], [7, 6, 3]];
// Rocks: x as a share of h, y, half-widths, turn.
const SAGA_ROCKS = [
  [1.25, []],
  [2.25, [[-0.74, 0.44, 0.4, 0.2, 0.1], [-0.74, -0.02, 0.24, 0.28, 0.5], [0.14, -0.42, 0.22, 0.27, -0.3], [0.72, -0.34, 0.36, 0.28, 0.9]]],
  [3, [[-0.78, 0.06, 0.48, 0.3, -0.3], [-0.6, 0.48, 0.3, 0.2, 0.2], [0.6, 0.26, 0.34, 0.26, 0.2], [0.76, -0.2, 0.36, 0.32, 0.9]]],
];

wide('ke0ab6dde', (h, u) => {
  const fish = pondStock(h, u, SAGA_FISH), rocks = pondFor(u, SAGA_ROCKS), drops = [];
  // Drops of foam in the water, wherever there is room.
  for (let i = 0; i < h * 9; i++) {
    const any = (n) => { const v = sin(i * 91.7 + n) * 43758.5; return v - floor(v); }, x = (any(1) * 2 - 1) * (h - 0.4), y = (any(2) * 2 - 1) * 0.6;
    if (fish.some((f) => { pondAlong(f, x, y); return pondD * f.size < 0.36; }) || rocks.some(([a, b, p, q]) => hypot(x - a * h, y - b) < max(p, q) + 0.04)) continue;
    drops.push([x, y, 0.04 + 0.035 * any(3)]);
  }
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.7, 0.17, 0.03, 1.2), 0);
    if (dist() > 0.16) return dist() - 0.03;
    if (z < 1.02) {
      const side = abs(along(x, h)) > abs(y), s = side ? y : x;
      paint(-1, 1);
      if (pondTendril(s, z, side ? 0.17 : 0.13, 0.16, 0.3 + 1.1 * smooth(0.42, 0.72, noise(s * 1.2, side ? 3 : 5, 1, 14)), side ? 5.2 : 1.1)) { paint(-1, 3); swell(0.008); }
    } else if (noise(x * 7 + 2 * noise(x * 2, y * 2, 1, 4), y * 9, 1, 15) > 0.64) paint(-1, 2);
    if (z < 0.85) return dist();
    for (const [a, b, r] of drops) { const d = hypot(x - a, y - b) - r; if (d < 0.05) add(smax(d, dist() - 0.02, 0.02), 9); }
    for (const [a, b, p, q, turn] of rocks) {
      const X = x - a * h, Y = y - b, c = cos(turn), s = sin(turn), v = X * c + Y * s, w = Y * c - X * s;
      if (hypot(X, Y) > max(p, q) + 0.15) continue;
      // Layered crags.
      const lump = noise(x * 6, y * 6, 2, 17), d = disc(v, w, p, q) - 0.16 * (lump - 0.45), crag = abs(sin(w * 17 + 5 * lump)), base = dist();
      add(smax(d * 0.6, base - 0.07 - 0.05 * crag, 0.03), crag < 0.35 ? 1 : 2);
    }
    for (const f of fish) {
      if (hypot(x - f.x, y - f.y) > f.far + 0.1) continue;
      pondAlong(f, x, y);
      const { size, veil } = f, [body, tail, trim] = SAGA_PARTS[f.marks], s = pondS, q = pondQ, aq = abs(q), b = dist();
      // The tail is a wide ruffled fan, the fins a frill down either side of the body.
      if (s > 0.6) {
        const t = (s - 0.6) / (veil + 0.4), w = 0.08 + 0.3 * smooth(0, 0.6, t), ray = sin((q / w) * 8 + f.seed);
        const d = max(aq - w - 0.025 * sin(s * 24), t - 0.88 - 0.06 * ray + 0.16 * (aq / w) ** 2);
        add(smax(d * size * 0.75, b - 0.045 - 0.018 * ray, 0.02), tail === 6 && t > 0.72 + 0.06 * ray ? 7 : tail);
      }
      const frill = max(aq - 0.15 - 0.13 * smooth(0.24, 0.6, s) - 0.02 * sin(s * 40), 0.24 - s, s - 0.78);
      add(smax(frill * size * 0.75, b - 0.035 - 0.012 * sin(s * 40), 0.02), trim);
      const d = (pondD - 1.15 * pondWide(s * 1.15)) * size;
      if (s < 0.92) add(smax(d * 0.85, b - 0.04 - 0.05 * smooth(0, -0.1, d), 0.02), body);
      if (hypot(s - 0.1, aq - 0.1) < 0.045) paint(-1, 8);
    }
    return dist();
  };
}, { step: 0.45 });
