// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, pointEar, paw, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { cast } from '../wide/cast.js';
import { MORE } from './models59.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Latrialum: Flakes: Glacial (Blue) ---------------------------------------------------------------
// The tall Flakes key in icy blue resin, with a thin stream of dark, glittering flakes down the middle.

const glacialKey = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + (corner - 0.08) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  const u = x / tx, roof = z - h - tip * w + dish * (1 - min(1, u * u));
  return smax(smax(side, roof * 0.97, edge), -z, 0.04);
};
const glacialFlakes = (x, y, z) => {
  begin();
  add(glacialKey(x, y, z, 0.7, 0.73, 1.18, 0.05, 0.05, 0.12, 0.14, 0.07, 0.05), 0);
  paint(max(rect(x, y - 0.05, 0.64, 0.68, 0.13), 1.05 - z), 1);
  return dist();
};
/** The lower key with a flat clear block set in its top, for pictures and poured patterns. */
const glacialBlock = (x, y, z) => {
  begin();
  add(glacialKey(x, y, z, 0.74, 0.76, 1.06, 0.06, 0.06, 0.05, 0.14, 0.05, 0.012), 0);
  paint(max(rect(x, y - 0.06, 0.69, 0.71, 0.12), 0.94 - z), 1);
  return dist();
};

model('8f9c2114', 'Latrialum', 'Flakes: Glacial (Blue)', 'body top', { top: 'body' }, glacialFlakes, { step: 0.75 });

// --- Latrialum: Flakes: Immortal ---------------------------------------------------------------------
// The tall Flakes key in blood red, with torn black leaf crowding the far end of the top.

model('6ca7fd54', 'Latrialum', 'Flakes: Immortal', 'body top', { top: 'body' }, glacialFlakes, { step: 0.75 });

// --- Latrialum: Flakes: Ephemeral (Pink Technicolor) -------------------------------------------------
// The tall Flakes key in rolling purple smoke, with a trickle of pink and copper flakes.

model('63c8cae8', 'Latrialum', 'Flakes: Ephemeral (Pink Technicolor)', 'body top', { top: 'body' }, glacialFlakes, { step: 0.75 });

// --- Latrialum: Flakes: ------------------------------------------------------------------------------
// The two Regal colours of the tall Flakes key: lavender resin with dark violet flakes.

model('3243d87e', 'Latrialum', 'Flakes:', 'body top', { top: 'body' }, glacialFlakes, { step: 0.75 });

// --- Latrialum: Flakes: Euphoric (Three Toned) -------------------------------------------------------
// The tall Flakes key in purple, with small heaps of flakes that flash violet, blue and pink.

model('36c248be', 'Latrialum', 'Flakes: Euphoric (Three Toned)', 'body top', { top: 'body' }, glacialFlakes, { step: 0.75 });

// --- Latrialum: Encapsulated: Heartbreak -------------------------------------------------------------
// A big flat heart with crossed-out eyes, sunk in the clear block. It stands straight or leans to the right.

const heartbreakSide = (notch) => [-0.05, notch - 0.04, 0, notch, 0.1, 0.7, 0.24, 0.81, 0.42, 0.85, 0.6, 0.81, 0.74, 0.7, 0.81, 0.54, 0.8, 0.36, 0.7, 0.12, 0.5, -0.2, 0.26, -0.53, 0.07, -0.76, 0, -0.79, -0.05, -0.79];
const heartbreakKey = (tilt, size, cx, cy, notch, thick) => {
  const half = heartbreakSide(notch), c = cos(tilt), s = sin(tilt);
  return (x, y, z) => {
    glacialBlock(x, y, z);
    if (z > 0.9) {
      const p = x / 0.69 - cx, q = (y - 0.06) / 0.71 - cy, u = (p * c - q * s) / size, w = (p * s + q * c) / size, a = abs(u);
      if (poly(a, w, half) < 0) {
        paint(-1, 2);
        if (min(line(a, w, 0.2, 0.1, 0.59, 0.49, thick), line(a, w, 0.21, 0.47, 0.58, 0.12, thick)) < 0) paint(-1, 3);
      }
    }
    return dist();
  };
};

model('a2266ed2', 'Latrialum', 'Encapsulated: Heartbreak', 'body glass heart cross', { glass: 'body', cross: 'glass' }, heartbreakKey(0, 1, 0, 0.02, 0.55, 0.034), {
  step: 0.85, shapes: { leaning: { map: heartbreakKey(0.17, 1.07, -0.02, 0, 0.4, 0.044), of: (name) => name === 'Diamond Supply (Heartbreak Collab)' } },
});

// --- Latrialum: Encapsulated: Gudako -----------------------------------------------------------------
// A crest floating in the clear block: a masked blade under a spearhead, held in a pair of long horns.

const gudakoHorns = [0.93, 0.42, 0.72, 0.36, 0.56, 0.23, 0.45, 0.06, 0.38, -0.2, 0.3, -0.32, 0, -0.49, -0.05, -0.49, -0.05, -0.64, 0, -0.64, 0.19, -0.48, 0.34, -0.42, 0.54, -0.53, 0.46, -0.35, 0.45, -0.14, 0.54, 0.07, 0.72, 0.27];
const gudakoBlade = [0.6, 0.39, 0.25, 0.31, 0.14, 0.21, 0.05, 0.22, -0.05, 0.19, -0.05, -0.42, 0.01, -0.42, 0.06, -0.2, 0.12, -0.08, 0.06, 0.03, 0.19, 0.06, 0.36, 0.2];
const gudakoSpear = [-0.05, 0.74, 0.0, 0.73, 0.09, 0.54, 0.035, 0.38, 0, 0.26, -0.05, 0.26];

model('504256aa', 'Latrialum', 'Encapsulated: Gudako', 'body glass crest', { glass: 'body' }, (x, y, z) => {
  glacialBlock(x, y, z);
  if (z > 0.9) {
    const a = abs(x) / 0.69, w = (y - 0.06) / 0.71;
    if (a < 0.95 && abs(w - 0.05) < 0.72) {
      const eye = poly(a, w, [0.045, 0.2, 0.2, 0.2, 0.13, 0.07, 0.05, 0.05]);
      paint(max(min(poly(a, w, gudakoHorns), poly(a, w, gudakoBlade), poly(a, w, gudakoSpear) + 0.012) - 0.022, -eye), 2);
    }
  }
  return dist();
}, { step: 0.85 });

// --- Latrialum: SA Profile(All) ----------------------------------------------------------------------
// The tall, round-shouldered SA key: walls that bulge on their way up and a small, dished top.

model('f3bea514', 'Latrialum', 'SA Profile(All)', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(glacialKey(x, y, z, 0.6, 0.62, 1.42, 0.05, 0.03, 0.55, 0.26, 0.13, 0), 0);
  carve(ball(x, y - 0.04, z - 3.82, 2.46), 0.1);
  paint(max(rect(x, y - 0.04, 0.58, 0.6, 0.18), 1.2 - z), 1);
  return dist();
}, { step: 0.7 });

// --- Latrialum: Textured: Quake ----------------------------------------------------------------------
// The clear block split by a jagged crack that comes in from the left edge and stops short of the right.

const quakeCrack = [-1.2, 0.05, -1.05, 0.0, -0.9, -0.08, -0.77, 0.08, -0.72, -0.1, -0.5, -0.13, -0.19, -0.2, 0.05, -0.17, 0.22, -0.08, 0.27, 0.12, 0.33, 0.46, 0.4, 0.12, 0.47, -0.04, 0.6, -0.08, 0.7, 0.01, 0.85, -0.01, 0.95, -0.12,
  0.96, -0.24, 0.88, -0.34, 0.7, -0.33, 0.55, -0.38, 0.47, -0.52, 0.4, -0.72, 0.35, -0.5, 0.26, -0.4, 0.05, -0.47, -0.15, -0.49, -0.3, -0.44, -0.49, -0.46, -0.65, -0.35, -0.82, -0.31, -0.89, -0.4, -0.95, -0.28, -1.1, -0.3, -1.2, -0.28];

model('1c2cdac', 'Latrialum', 'Textured: Quake', 'body glass crack', { glass: 'body' }, (x, y, z) => {
  glacialBlock(x, y, z);
  if (z > 0.8 && x < 0.69) paint(poly(x / 0.69, (y - 0.06) / 0.71, quakeCrack), 2);
  return dist();
}, { step: 0.85 });

// --- Latrialum: Flakes: Seasonal & Misc. -------------------------------------------------------------
// The tall Flakes key again, in the one-off colours made for holidays and other sets.

// Clouds of torn leaf in up to three colors: middle, half width, half height, turn, material.
const b7Leaf = (clouds) => (x, y, z) => {
  glacialFlakes(x, y, z);
  if (z > 1 && dist() < 0.05) {
    const g = 0.62 * noise(x * 13, y * 13, 1, 5) + 0.38 * noise(x * 27, y * 27, 1, 8);
    for (const [a, b, w, h, t, m] of clouds) {
      const p = x - a, q = y - b, r = hypot((p * cos(t) + q * sin(t)) / w, (q * cos(t) - p * sin(t)) / h);
      if (r < 1 && g > 0.47 + 0.2 * r * r) paint(-1, m);
    }
  }
  return dist();
};

model('9eccd827', 'Latrialum', 'Flakes: Seasonal & Misc.', 'body top flakea flakeb flakec', { top: 'body', flakea: 'top', flakeb: 'top', flakec: 'top' }, glacialFlakes, { step: 0.75, shapes: {
  xmas: { map: b7Leaf([[-0.42, 0.5, 0.26, 0.36, 0, 2], [-0.6, 0.3, 0.17, 0.17, 0, 2], [-0.36, -0.02, 0.24, 0.3, 0.2, 3], [0.02, 0.5, 0.24, 0.22, 0, 3], [0.12, 0.28, 0.27, 0.26, 0, 2], [0.14, 0.24, 0.13, 0.14, 0, 4]]), of: (name, at) => at === 0 },
  virtuous: { map: b7Leaf([[-0.42, 0.5, 0.28, 0.32, 0, 2], [-0.4, 0.1, 0.18, 0.24, 0, 2], [0.02, 0.36, 0.26, 0.34, 0, 3], [0.14, 0.0, 0.2, 0.42, 0.35, 3], [-0.14, 0.16, 0.12, 0.2, 0, 3], [-0.16, -0.36, 0.07, 0.12, 0, 2]]), of: (name, at) => at === 3 },
  glare: { map: b7Leaf([[-0.02, 0.5, 0.2, 0.3, 0, 2], [-0.04, 0.06, 0.18, 0.46, 0, 2], [-0.04, -0.42, 0.1, 0.24, 0, 2], [0.18, 0.4, 0.12, 0.14, 0, 2]]), of: (name, at) => at === 4 },
} });

// --- Latrialum: Encapsulated: ResinWriting -----------------------------------------------------------
// The clear block with something written into it in liquid resin: a serpent, a swirl, a rose, dots, a ring.

/** A picture traced on the top of the block: material, outline, material, outline, … Later ones cover earlier ones.
 *  `rim` draws a line round every piece of the listed materials, `fat` makes the pieces a little wider. */
const b7Inks = (list, fat = 0, rim = 0, rimmed = [], size = 1) => (x, y, z) => {
  glacialBlock(x, y, z);
  if (z > 0.95 && dist() < 0.05) for (let i = 0; i < list.length; i += 2) {
    const d = poly(x * 0.93 / size, (y - 0.06) * 0.9 / size, list[i + 1]) - fat;
    if (rim && rimmed.includes(list[i])) paint(d - rim, 2);
    paint(d, list[i]);
  }
  return dist();
};
const b7Liu = [
  2, [0.46, 0.65, 0.48, 0.44, 0.41, 0.35, 0.33, 0.3, 0.02, 0.31, -0.27, 0.28, -0.19, 0.13, 0.05, 0.22, 0.36, 0.2, 0.56, 0.22, 0.61, 0.4, 0.65, 0.61],
  2, [-0.29, 0.29, -0.53, 0.16, -0.59, -0.12, -0.58, -0.35, -0.5, -0.51, -0.44, -0.52, -0.4, -0.38, -0.33, -0.2, -0.23, 0, -0.14, 0.16],
  2, [0.36, 0.24, 0.43, 0.03, 0.41, -0.1, 0.34, -0.23, 0.23, -0.27, 0.18, -0.15, 0.12, -0.17, 0.2, -0.32, 0.39, -0.28, 0.53, -0.16, 0.6, 0.03, 0.5, 0.27],
  2, [-0.69, 0.21, -0.74, -0.06, -0.67, -0.39, -0.58, -0.65, -0.42, -0.75, -0.3, -0.62, -0.3, -0.46, -0.37, -0.46, -0.36, -0.6, -0.44, -0.7, -0.51, -0.63, -0.54, -0.39, -0.55, -0.08, -0.59, 0.2],
  2, [-0.78, -0.12, -0.8, -0.34, -0.69, -0.37, -0.67, -0.14],
];
const b7Akai = [
  4, [-0.28, 0.37, -0.38, 0.26, -0.47, 0.15, -0.45, -0.02, -0.28, -0.11, -0.12, -0.05, -0.06, -0.01, -0.01, -0.08, 0.01, -0.16, 0.12, -0.13, 0.09, -0.04, -0.02, 0.08, -0.17, 0.04, -0.27, -0.01, -0.35, 0.03, -0.36, 0.12, -0.28, 0.2, -0.19, 0.31],
  4, [0.05, 0.16, 0.18, 0.17, 0.33, 0.21, 0.42, 0.32, 0.35, 0.36, 0.28, 0.27, 0.17, 0.25, 0.04, 0.24],
  4, [-0.03, 0.07, 0.18, 0.03, 0.31, 0.1, 0.43, 0.16, 0.52, 0.14, 0.55, 0.23, 0.41, 0.25, 0.26, 0.17, 0.17, 0.12, -0.01, 0.16],
  4, [0.24, 0.1, 0.28, -0.04, 0.31, -0.17, 0.3, -0.32, 0.16, -0.29, -0.01, -0.32, -0.09, -0.33, -0.16, -0.29, -0.21, -0.35, -0.11, -0.41, 0.01, -0.39, 0.16, -0.37, 0.36, -0.38, 0.4, -0.17, 0.37, -0.02, 0.33, 0.12],
  4, [-0.23, -0.39, -0.16, -0.47, -0.05, -0.5, -0.03, -0.44, -0.11, -0.42, -0.17, -0.35],
  2, [-0.25, 0.35, -0.35, 0.25, -0.44, 0.14, -0.42, -0.01, -0.28, -0.09, -0.12, -0.05, -0.05, 0.01, 0.02, -0.07, 0.04, -0.15, 0.09, -0.14, 0.06, -0.05, -0.03, 0.06, -0.17, 0.04, -0.27, -0.03, -0.37, 0.02, -0.38, 0.13, -0.31, 0.22, -0.21, 0.33],
  2, [0.05, -0.11, -0.1, -0.13, -0.08, -0.21, 0.07, -0.16],
  2, [0.05, 0.18, 0.18, 0.18, 0.32, 0.22, 0.4, 0.33, 0.37, 0.35, 0.29, 0.26, 0.17, 0.24, 0.04, 0.22],
  2, [0.04, 0.08, 0.18, 0.06, 0.3, 0.11, 0.43, 0.17, 0.53, 0.17, 0.54, 0.2, 0.41, 0.24, 0.27, 0.16, 0.17, 0.1, 0.05, 0.12],
  2, [0.25, 0.1, 0.3, -0.04, 0.33, -0.17, 0.31, -0.33, 0.16, -0.31, 0, -0.34, -0.09, -0.34, -0.17, -0.31, -0.19, -0.34, -0.11, -0.4, 0.01, -0.38, 0.16, -0.35, 0.35, -0.37, 0.38, -0.17, 0.35, -0.03, 0.32, 0.11],
  2, [-0.22, -0.38, -0.15, -0.46, -0.05, -0.49, -0.03, -0.46, -0.12, -0.43, -0.18, -0.36],
  2, [0.42, -0.09, 0.41, -0.18, 0.46, -0.19, 0.47, -0.1],
  3, [0.08, 0.21, 0.04, 0.15, -0.03, 0.12, -0.11, 0.13, -0.17, 0.16, -0.2, 0.22, -0.2, 0.28, -0.16, 0.34, -0.09, 0.37, -0.01, 0.37, 0.05, 0.33, 0.08, 0.28],
];

model('2d0758f9', 'Latrialum', 'Encapsulated: ResinWriting', 'body glass ink sun haze', { glass: 'body', ink: 'glass', sun: 'ink', haze: 'glass' }, glacialBlock, { step: 0.85, shapes: {
  liu: { map: b7Inks(b7Liu), of: (name, at) => at === 1 },
  akai: { map: b7Inks(b7Akai, 0, 0, [], 1.1), of: (name, at) => at === 5 },
} });

// --- Latrialum: Textured: Chibi ---------------------------------------------------------------------
// The low key with a flat, clouded block set in its top; the little faces are inlaid on it.

const chibiKey = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + (corner - 0.08) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  const u = x / tx, roof = z - h - tip * w + dish * (1 - min(1, u * u));
  return smax(smax(side, roof * 0.97, edge), -z, 0.04);
};
const chibiBlock = (x, y, z) => {
  begin();
  add(chibiKey(x, y, z, 0.74, 0.76, 1.06, 0.06, 0.06, 0.05, 0.14, 0.05, 0.012), 0);
  paint(max(rect(x, y - 0.06, 0.69, 0.71, 0.12), 0.94 - z), 1);
  return dist();
};

// The little spirit with cat ears, bows and two bushy tails.
const b7Chibi = [
  3, [-0.31, -0.13, -0.24, -0.2, -0.21, -0.27, -0.25, -0.31, -0.19, -0.38, -0.28, -0.41, -0.39, -0.35, -0.46, -0.31, -0.45, -0.22, -0.39, -0.15],
  3, [0.24, -0.16, 0.35, -0.16, 0.42, -0.25, 0.43, -0.35, 0.36, -0.41, 0.25, -0.45, 0.17, -0.42, 0.23, -0.37, 0.15, -0.34, 0.19, -0.27, 0.18, -0.2],
  6, [-0.57, -0.08, -0.45, -0.05, -0.36, -0.01, -0.33, -0.08, -0.36, -0.15, -0.48, -0.12],
  6, [-0.51, 0.07, -0.43, 0.08, -0.35, 0.07, -0.4, 0.01, -0.45, -0.02, -0.49, 0.02],
  6, [0.28, 0.04, 0.39, 0.09, 0.45, 0.04, 0.42, -0.02, 0.35, -0.03],
  6, [0.27, -0.02, 0.36, -0.08, 0.54, -0.09, 0.42, -0.15, 0.27, -0.16, 0.25, -0.09],
  4, [0.15, -0.12, 0.06, -0.18, -0.06, -0.19, -0.17, -0.15, -0.23, -0.06, -0.22, 0.03, -0.14, 0.09, -0.02, 0.1, 0.09, 0.06, 0.16, -0.03],
  3, [-0.32, -0.02, -0.26, -0.02, -0.22, -0.13, -0.15, -0.24, -0.23, -0.2, -0.28, -0.11],
  3, [0.18, -0.02, 0.25, -0.03, 0.21, -0.16, 0.1, -0.25, 0.13, -0.14],
  3, [-0.31, 0.41, -0.19, 0.28, -0.03, 0.29, 0.1, 0.28, 0.19, 0.41, 0.27, 0.25, 0.27, 0.09, 0.27, 0.01, 0.17, 0.03, 0.08, 0.1, 0.04, 0.13, -0.04, -0.01, -0.09, 0.05, -0.11, 0.12, -0.18, 0.1, -0.25, 0.03, -0.34, 0.02, -0.34, 0.08, -0.3, 0.14, -0.35, 0.26, -0.33, 0.36],
  5, [-0.13, -0.04, -0.15, -0.06, -0.18, -0.06, -0.2, -0.04, -0.19, 0, -0.17, 0.03, -0.15, 0.03, -0.13, 0],
  5, [0.12, -0.04, 0.1, -0.07, 0.07, -0.07, 0.06, -0.04, 0.06, 0, 0.08, 0.02, 0.11, 0.02, 0.12, -0.01],
  2, [0.02, -0.14, -0.01, -0.15, -0.06, -0.14, -0.1, -0.12, -0.1, -0.1, -0.07, -0.09, -0.02, -0.1, 0.02, -0.12],
  7, [-0.28, 0.15, -0.3, 0.14, -0.34, 0.14, -0.36, 0.16, -0.36, 0.19, -0.33, 0.21, -0.3, 0.2, -0.28, 0.18],
  7, [-0.37, 0.1, -0.4, 0.08, -0.43, 0.09, -0.45, 0.11, -0.45, 0.14, -0.43, 0.15, -0.39, 0.15, -0.37, 0.13],
  7, [0.28, 0.15, 0.25, 0.13, 0.22, 0.13, 0.2, 0.15, 0.2, 0.18, 0.22, 0.2, 0.26, 0.2, 0.28, 0.18],
  7, [0.37, 0.09, 0.35, 0.07, 0.31, 0.08, 0.29, 0.1, 0.29, 0.13, 0.31, 0.15, 0.35, 0.14, 0.37, 0.12],
];

model('6ff620d6', 'Latrialum', 'Textured: Chibi', 'body glass line hair skin eye bow bead', { glass: 'body', line: 'glass', hair: 'glass', skin: 'hair', eye: 'line', bow: 'hair', bead: 'bow' }, chibiBlock, { step: 0.85, shapes: {
  spirit: { map: b7Inks(b7Chibi, 0, 0.036, [3, 4, 6, 7], 1.14), of: (name, at) => at === 3 || at === 4 },
} });

// --- Latrialum: Textured: Symbols -------------------------------------------------------------------
// The same block with a single sign on it: a wolf, a number, a fox mask, a spirit wheel, two crossed letters.

// A bird-of-paradise flower in red and black shards, and a petal that is red on pink and pink on red.
const b7Strelitzia = [
  4, [-0.48, -0.37, -0.11, -0.13, 0.15, -0.04, 0.42, -0.01, 0.52, -0.14, 0.02, -0.26],
  4, [0.27, 0.39, 0.24, 0.25, 0.2, 0.21, 0.15, 0.27],
  3, [-0.37, 0.28, -0.09, 0.14, 0.11, -0.03, -0.14, 0.07],
  3, [-0.47, -0.24, -0.1, -0.07, 0.01, -0.09, -0.13, -0.17],
  3, [0.04, 0.32, 0.15, 0.16, 0.14, 0.04, 0.07, 0.16],
  2, [-0.32, 0.06, -0.09, 0.03, 0.04, -0.05, -0.17, -0.04],
  2, [-0.04, 0.28, 0.09, 0.11, 0.11, -0.03, 0.01, 0.06],
  2, [0.42, 0.16, 0.27, 0, 0.17, -0.03, 0.23, 0.07],
];
const b7PetalPink = [
  2, [-0.04, 0.42, 0.03, 0.41, 0.11, 0.28, 0.13, 0.07, 0.12, -0.13, 0.05, -0.32, -0.03, -0.4, -0.13, -0.38, -0.18, -0.26, -0.23, -0.04, -0.19, 0.05, -0.11, 0.12, -0.09, 0.29],
  3, [-0.01, 0.35, 0.01, 0.37, 0.06, 0.26, 0.09, 0.08, 0.07, -0.11, 0.01, -0.28, -0.06, -0.36, -0.1, -0.32, -0.01, -0.24, 0.04, -0.08, 0.05, 0.1, 0.03, 0.25],
];
const b7PetalRed = [
  2, [-0.02, 0.43, 0.08, 0.43, 0.08, 0.26, 0.14, 0.14, 0.21, -0.01, 0.2, -0.17, 0.12, -0.36, 0.04, -0.44, -0.04, -0.43, -0.13, -0.3, -0.18, -0.09, -0.17, 0.12, -0.11, 0.3],
  3, [0.02, 0.39, -0.05, 0.26, -0.08, 0.11, -0.08, -0.07, -0.03, -0.24, 0.06, -0.33, 0.02, -0.39, -0.04, -0.36, -0.1, -0.23, -0.13, -0.05, -0.12, 0.13, -0.07, 0.3],
];

model('f3c8acf7', 'Latrialum', 'Textured: Symbols', 'body glass ink shard leaf', { glass: 'body', ink: 'glass', shard: 'ink', leaf: 'ink' }, chibiBlock, { step: 0.85, shapes: {
  flower: { map: b7Inks(b7Strelitzia, 0.012, 0, [], 1.16), of: (name, at) => at === 4 },
  petal: { map: b7Inks(b7PetalPink), of: (name, at) => at === 6 },
  petalred: { map: b7Inks(b7PetalRed), of: (name, at) => at === 7 },
} });

// --- Zouabi Co.: Whimsikey --------------------------------------------------------------------------
// A cotton sprite: heaps of fluff round a small brown face with orange eyes, round leaf ears, two dark paws
// and a brown belly running down between the two big puffs at the front.

const whimsikeyFluff = [
  [-0.38, -0.08, 0.42, 0.2, 0.16], [-0.02, -0.2, 0.47, 0.22, 0.14], [0.37, -0.11, 0.42, 0.2, 0.16],
  [0, 0.84, 0.3, 0.54, 0.31], [-0.5, 0.72, 0.28, 0.2, 0.2], [0.52, 0.7, 0.28, 0.21, 0.22], [-0.32, 1.02, 0.16, 0.24, 0.2], [0.26, 1.04, 0.14, 0.26, 0.2],
];

model('3dc927a3', 'Zouabi Co.', 'Whimsikey', 'body skin eye shine mouth leaf paw', { paw: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.36, 1.12, 0.24, 0.3), 0);
  if (dist() > 0.85) return dist() - 0.68;
  melt(egg(ax - 0.6, v + 0.6, n - 0.24, 0.41, 0.46, 0.4), 0.05, 0);
  melt(egg(ax - 0.76, v - 0.28, n - 0.02, 0.32, 0.34, 0.36), 0.05, 0);
  melt(egg(ax - 0.62, v - 0.72, n + 0.1, 0.36, 0.34, 0.36), 0.05, 0);
  if (n > -0.3) {
    // Belly, widening to two feet at the bottom.
    add(smax(poly(ax, v, [-0.1, -0.22, 0.24, -0.2, 0.25, -0.5, 0.31, -0.84, 0.31, -1.05, 0.14, -0.99, -0.1, -0.96]) - 0.02, abs(n - 0.2) - 0.3, 0.1), 1);
    add(egg(x, v - 0.21, n - 0.3, 0.48, 0.38, 0.28), 1);
    for (const [a, b, c, r, h] of whimsikeyFluff) add(egg(x - a, v - b, n - c, r, h, r * 0.5 + 0.1), 0);
    const p = (ax - 0.29) * 0.96 - (v - 0.35) * 0.28, q = (v - 0.35) * 0.96 + (ax - 0.29) * 0.28;
    add(egg(p, q, n - 0.52, 0.115, 0.17, 0.09), 2);
    if (material() === 2) paint(disc(p + 0.01, q - 0.02, 0.062, 0.11), 3);
    if (material() === 1 && v > 0) paint(poly(ax, v, [-0.1, 0.18, 0.1, 0.19, 0.08, 0.07, 0, 0.03, -0.1, 0.05]) - 0.02, 4);
    add(egg(ax - 0.65, v - 0.28, n - 0.36, 0.19, 0.22, 0.17), 5);
    add(ball(ax - 0.68, v + 0.09, n - 0.44, 0.15), 6);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#e8861c', shine: '#f4ece4', mouth: '#eca4ac' } });

// --- Zouabi Co.: Explosive Karp Dragon ---------------------------------------------------------------
// A sea serpent roaring straight up out of a plain skirt: one square, fat-lipped mouth takes up the whole face,
// with two glaring eyes and a ragged crest squeezed in above it.

const karpCrest = [-0.08, 0.6, 0.42, 0.66, 0.54, 0.82, 0.48, 0.92, 0.34, 0.88, 0.32, 1.02, 0.22, 1.05, 0.14, 0.96, 0.08, 1.12, -0.08, 1.12];
const karpScales = [[0.9, 0.42, 0.78, 0.2], [0.98, 0.1, 0.62, 0.17], [0.92, 0.66, 0.55, 0.2], [0.99, 0.36, 0.42, 0.18], [0.78, 0.6, 0.95, 0.2], [0.86, 0.12, 0.88, 0.15]];

model('1e3db645', 'Zouabi Co.', 'Explosive Karp Dragon', 'body lip mouth palate tongue tooth eye pupil crest', { crest: 'body', palate: 'mouth', tooth: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v + 0.05;
  begin();
  add(wedge(x, y, z, 0.78, 0.26, 1.2, 0.46, 0.2), 0);
  if (dist() > 0.85) return dist() - 0.68;
  for (const [a, b, c, r] of karpScales) melt(egg(ax - a, y - b, z - c, 0.13, r, r), 0.05, 0);
  add(smax(poly(ax, v, karpCrest) - 0.03, abs(n - 0.2 + 0.5 * max(0, v - 0.7)) - 0.17, 0.12), 8);
  if (n > 0) {
    // Mouth: a rounded square, a little narrower above, dented in the middle of the lower lip.
    const half = 0.5 - 0.07 * w, dent = 0.09 * max(0, 1 - (x / 0.2) ** 2), low = w < 0 ? w - dent * 0.6 : w;
    const m = rect(x, low, half, 0.42, 0.17);
    melt(egg(x, v - 0.6, n - 0.42, 0.46, 0.2, 0.2), 0.12, 0);
    carve(max(m, 0.08 - n), 0.04, 2);
    if (material() === 2) paint(max(rect(x, w - 0.12, 0.33, 0.17, 0.08), n - 0.16), 3);
    add(egg(x - 0.03, w + 0.24 - 0.12 * (x > 0 ? x : 0), n - 0.2, 0.36, 0.2, 0.18), 4);
    add(hypot(m, n - 0.47) - 0.092, 1);
    add(min(limb(ax, w, n, 0.27, 0.4, 0.46, 0.25, 0.27, 0.46, 0.085, 0.05), limb(ax, w, n, 0.4, -0.38, 0.46, 0.36, -0.23, 0.48, 0.09, 0.055)), 5);
    // Eyes under a heavy brow.
    add(egg(ax - 0.28, v - 0.62, n - 0.47, 0.215, 0.19, 0.15), 6);
    if (material() === 6) paint(disc(ax - 0.25, v - 0.6, 0.1, 0.12), 7);
    add(limb(ax, v, n, 0.02, 0.72, 0.54, 0.52, 0.93, 0.36, 0.1, 0.06), 0);
    melt(limb(ax, v, n, 0.62, -0.02, 0.46, 0.76, -0.52, 0.4, 0.05, 0.03), 0.05, 0);
  }
  return dist();
}, { step: 0.65, defaults: { mouth: '#17120f', tongue: '#e0545c', eye: '#efe0d4', pupil: '#8c6420' } });

// --- Zouabi Co.: Kakapo -----------------------------------------------------------------------------
// A round parrot sitting on the key: a smooth, feathered dome with two black bead eyes and a stout hooked beak.

const kakapoDome = (x, y, z, h, bow) => { const q = max(0, z / h), r = lerp((x ** 4 + y ** 4) ** 0.25, hypot(x, y), clamp(0.1 + 0.9 * q)); return smax((sqrt(r * r + q ** bow) - 1) * 0.88, -z, 0.04); };

model('5db22e65', 'Zouabi Co.', 'Kakapo', 'body beak eye', {}, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(kakapoDome(x, y, z, 1.6, 2), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (dist() < 0.06 && z < 1.12) swell(0.07 * (scales(atan2(x, -y) * 0.9, z, 0.34, 0.26) - 0.8) * smooth(0.1, 0.3, z) * smooth(1.12, 0.9, z));
  if (y < 0) {
    add(ball(ax - 0.48, y + 0.45, z - 1.12, 0.215), 2);
    // Beak: two nostril lobes, a broad ridge that hooks over, the lower half tucked beneath.
    add(egg(x, y + 0.9, z - 0.82, 0.17, 0.15, 0.17), 1);
    add(limb(x, y, z, 0, -0.56, 1.29, 0, -0.84, 1.13, 0.22, 0.21), 1);
    melt(limb(x, y, z, 0, -0.84, 1.13, 0, -1.0, 0.91, 0.21, 0.1), 0.05, 1);
    melt(ball(ax - 0.12, y + 0.54, z - 1.37, 0.15), 0.04, 1);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#131114' } });

// --- Zouabi Co.: Krrr V2 ----------------------------------------------------------------------------
// A furball flattened into a key: a ragged-edged top with two big round eyes, pleated shaggy sides and a clawed
// paw hanging over each front corner.

const krrrTop = [
  -0.78, 0.5, -0.7, 0.6, -0.74, 0.76, -0.5, 0.74, -0.42, 0.91, -0.22, 0.78, -0.08, 0.94, 0.08, 0.8, 0.27, 0.92, 0.36, 0.76, 0.6, 0.83, 0.64, 0.66, 0.82, 0.66, 0.77, 0.42, 0.86, 0.28, 0.78, 0.06, 0.86, -0.12, 0.77, -0.35,
  0.84, -0.62, 0.62, -0.76, 0.44, -0.67, 0.38, -0.86, 0.22, -0.68, 0.1, -0.92, -0.03, -0.7, -0.14, -0.86, -0.27, -0.66, -0.42, -0.82, -0.6, -0.7, -0.84, -0.62, -0.77, -0.32, -0.86, -0.12, -0.78, 0.08, -0.86, 0.28,
];

model('ef764749', 'Zouabi Co.', 'Krrr V2', 'body side white iris paw claw', { side: 'body', claw: 'white' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.78, 0.06, 0, 0.94), 1);
  if (dist() > 0.5) return dist() - 0.25;
  if (z < 0.9 && dist() < 0.12) { const u = abs(x) * 0.94 > abs(y - 0.03) ? y * 3.3 + 1.3 : x * 3.3 + 0.2, f = abs(u - round(u)) * 2; swell(0.085 * (f - 0.45) + 0.02 * sin(u * 2.1)); }
  add(slab(poly(x, y, krrrTop), z, 0.82, 0.99, 0.03), 0);
  if (z > 0.6) {
    const p = ax - 0.37, q = y - 0.25, r = hypot(p, q), dx = x > 0 ? p : -p;
    add(smax(r - 0.31, z - 1.09 + 0.25 * r * r, 0.05), 2);
    add(smax(max(r - 0.24, dx * 0.45 - abs(q) * 0.89), z - 1.115 + 0.25 * r * r, 0.03), 3);
  }
  // Paws, three claws laid over the front of each.
  add(egg(ax - 0.7, y + 0.68, z - 0.92, 0.23, 0.23, 0.27), 4);
  const g = ax - 0.72, k = every(g, 3, 0.135);
  add(egg(k, y + 0.86, z - 0.95, 0.08, 0.12, 0.15), 5);
  return dist();
}, { step: 0.6 });

// --- Zouabi Co.: Blanks -----------------------------------------------------------------------------
// A plain key with a poured block in the top: a pale moon with a dancing figure, or two big eyes in the dark.

model('5bfb8b90', 'Zouabi Co.', 'Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(chibiKey(x, y, z, 0.74, 0.77, 1.12, 0.05, 0.05, 0.06, 0.18, 0.08, 0), 0);
  paint(max(rect(x, y - 0.05, 0.69, 0.72, 0.16), 0.98 - z), 1);
  return dist();
}, { step: 0.85 });

// --- Zouabi Co.: Bahh -------------------------------------------------------------------------------
// A sheep looking up out of its own wool: a round brown face with huge ringed eyes, a braid of three grey locks
// down each side, stubby black horns and small ears sticking out sideways.

const bahhWool = [[0.17, 0.68, 0.28, 0.28], [0.52, 0.62, 0.2, 0.27], [0, 0.96, 0.06, 0.3], [0.38, 0.9, 0.02, 0.32], [0.74, 0.74, -0.06, 0.32], [0.82, 0.32, -0.12, 0.3]];

model('1fc58399', 'Zouabi Co.', 'Bahh', 'body wool face ring eye shine nose lock horn', { wool: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.4, 1.12, 0.14, 0.32), 0);
  if (dist() > 0.85) return dist() - 0.68;
  paint(-0.35 - v, 1);
  melt(egg(ax - 0.52, v + 0.84, n - 0.02, 0.42, 0.26, 0.3), 0.3, 0);
  melt(egg(x, v + 0.8, n - 0.08, 0.46, 0.24, 0.32), 0.24, 0);
  for (const [a, b, c, r] of bahhWool) melt(ball(ax - a, v - b, n - c, r), 0.05, 1);
  if (n > -0.4) {
    add(egg(x, v - 0.02, n - 0.2, 0.68, 0.62, 0.42), 2);
    add(egg(ax - 0.41, v - 0.24, n - 0.48, 0.25, 0.29, 0.14), 3);
    add(egg(ax - 0.425, v - 0.245, n - 0.52, 0.195, 0.235, 0.14), 4);
    if (n > 0.3) {
      const p = (ax - 0.45) * 0.98 - (v - 0.3) * 0.2, q = (v - 0.3) * 0.98 + (ax - 0.45) * 0.2;
      add(egg(p, q, n - 0.67, 0.145, 0.085, 0.085), 5);
      add(smax(poly(ax, v, [0, -0.15, 0.03, -0.12, 0.08, -0.06, 0.06, -0.025, 0, -0.035]) - 0.012, n - 0.65, 0.04), 6);
      if (material() === 2) carve(tube(ax, v, n, [0, -0.19, 0.61, 0.018, 0.055, -0.245, 0.6, 0.022, 0.14, -0.18, 0.58, 0.02]), 0.02, 4);
    }
    // Locks: two round knots and a square end.
    add(egg(ax - 0.79, v - 0.2, n - 0.3, 0.19, 0.19, 0.2), 7);
    add(egg(ax - 0.83, v + 0.1, n - 0.34, 0.205, 0.21, 0.21), 7);
    const g = (ax - 0.7) * 0.9 + (v + 0.4) * 0.42, h = (v + 0.4) * 0.9 - (ax - 0.7) * 0.42;
    add(box(g, h, n - 0.38, 0.2 - 0.16 * h, 0.18, 0.16, 0.09), 7);
  }
  add(limb(ax, v, n, 0.88, 0.32, 0.2, 1.12, 0.4, 0.26, 0.11, 0.07), 7);
  add(limb(ax, v, n, 0.5, 0.94, 0.3, 0.58, 1.12, 0.42, 0.13, 0.04), 8);
  return dist();
}, { step: 0.65, defaults: { eye: '#1a1a1e', horn: '#1e1e22', shine: { c: '#c4cad2', matte: true }, nose: '#f09490' } });

// --- Zouabi Co.: Fruit ------------------------------------------------------------------------------
// A cube-shaped fruit covered in fat raised swirls, with a twisted stalk curling over the back edge.

// Swirls on the top (0), the front (1) and the two sides (2): centre, radius, turns, start, which way round.
const fruitSwirls = [
  [0, 0.03, 0.0, 0.36, 1.5, 0.3, 1], [0, -0.58, -0.3, 0.32, 1.35, 0.1, 1], [0, -0.55, 0.33, 0.3, 1.3, 0.55, -1], [0, 0.58, 0.45, 0.27, 1.3, 0.9, -1], [0, 0.34, -0.58, 0.28, 1.35, 0.4, -1], [0, 0.12, 0.6, 0.23, 1.2, 0.6, 1], [0, 0.68, -0.12, 0.24, 1.2, 0.2, 1], [0, -0.24, -0.68, 0.22, 1.2, 0.8, 1],
  [1, -0.55, 0.72, 0.33, 1.4, 0.2, -1], [1, 0.12, 0.62, 0.36, 1.5, 0.7, 1], [1, 0.72, 0.72, 0.28, 1.3, 0.1, -1], [1, -0.2, 0.25, 0.28, 1.3, 0.5, -1], [1, 0.52, 0.26, 0.3, 1.3, 0.9, 1], [1, -0.72, 0.24, 0.24, 1.2, 0.3, 1],
  [2, -0.55, 0.72, 0.33, 1.4, 0.6, 1], [2, 0.1, 0.8, 0.31, 1.4, 0.1, -1], [2, 0.66, 0.66, 0.31, 1.4, 0.4, 1], [2, -0.15, 0.27, 0.3, 1.3, 0.9, 1], [2, 0.46, 0.24, 0.26, 1.3, 0.3, -1], [2, -0.7, 0.24, 0.24, 1.2, 0.7, -1],
];
const fruitStalk = [-0.62, 1.06, 0.02, 0.08, -0.38, 1.13, 0.04, 0.1, -0.08, 1.11, 0.04, 0.1, 0.18, 1.2, 0.06, 0.09, 0.42, 1.33, 0.08, 0.085, 0.63, 1.26, 0.08, 0.08, 0.64, 1.08, 0.08, 0.075, 0.48, 1.0, 0.08, 0.07, 0.36, 1.1, 0.08, 0.06];

model('b66feb18', 'Zouabi Co.', 'Fruit', 'body stalk', {}, (x, y, z) => {
  begin();
  const t = clamp(z / 1.2), w = 0.93 - 0.1 * t;
  const g = box(x, y, z - 0.5, w, w, 0.7, 0.26);
  add(max(g + 0.05, -z), 0);
  if (dist() < 0.3) {
    // Each face carries its own swirls; close to an edge both neighbours count, so that they run into each other.
    const face = [z - 1.16, -y - w, abs(x) - w], out = max(face[0] * 0.9, face[1], face[2]) - 0.14, h = g + 0.03;
    for (const [k, a, b, R, turns, phase, way] of fruitSwirls) {
      if (face[k] * (k ? 1 : 0.9) < out) continue;
      const u = ((k === 2 ? (x > 0 ? y : -y) : x) - a) * way, s = (k ? z : y) - b;
      if (hypot(u, s) < R + 0.2) add(max(coil(u, s, h, R, turns * 0.78, 0.145, phase), g - 0.09) * 0.9, 0);
    }
    if (z < 0) return max(dist(), -z);
  }
  if (y > 0.3 && z > 0.9) { const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S; add(tube(x, v, n, fruitStalk), 1); add(limb(x, v, n, -0.06, 1.1, 0.04, -0.05, 0.86, 0.06, 0.08, 0.15), 1); }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Zouabi Co.: Greed ------------------------------------------------------------------------------
// A green jar with a face: half-shut red eyes, a wide grin in red lips, a yellow cord round its neck and blue
// flourishes on the cheeks, above the rolled foot of the jar.

const greedMouth = [-0.68, 0.16, -0.5, 0.06, -0.24, -0.02, 0, 0.0, 0.24, -0.02, 0.5, 0.06, 0.68, 0.16, 0.6, -0.12, 0.36, -0.27, 0, -0.32, -0.36, -0.27, -0.6, -0.12];
const greedFlourish = [
  [-0.92, 0.12, -0.8, 0.02, -0.86, -0.12, -0.74, -0.2, -0.72, -0.38, -0.56, -0.46, -0.42, -0.42], [-0.86, 0.4, -0.74, 0.34, -0.68, 0.42],
  [-0.1, -0.36, -0.02, -0.42, 0.14, -0.42, 0.32, -0.38, 0.46, -0.48, 0.6, -0.38, 0.72, -0.5], [0.72, 0.1, 0.84, 0.02, 0.76, -0.1, 0.84, -0.24, 0.74, -0.28], [0.9, 0.16, 0.86, -0.02], [0.84, -0.4, 0.8, -0.5],
];

model('262b3eb0', 'Zouabi Co.', 'Greed', 'body lip teeth eye cord flourish gap', { gap: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.92, v = y * 0.949 + Z * 0.315, n = Z * 0.949 - y * 0.315, skin = 0.1 - 0.07 * x * x;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.16, 0, 1.3), n - skin, 0.16), 0);
  if (dist() > 0.6) return dist() - 0.35;
  // Rolled foot along the front, then the neck and its cord at the back.
  const foot = v + 0.56 + 0.34 * x * x;
  if (foot < 0.3) carve(hypot(foot, n - skin - 0.06) - 0.11, 0.05, 0);
  if (n > -0.2) {
    const arch = v - 0.72 + 0.16 * x * x, u = x * 9;
    melt(smax(hypot(arch - 0.17, n - skin) - 0.11, ax - 0.84, 0.1), 0.06, 0);
    if (ax < 0.68) add(hypot(arch + 0.025 * sin(u * 3), n - skin - 0.02) - 0.07, 4);
    const w = v - 0.02, m = poly(x, w, greedMouth);
    melt(egg(x, v - 0.2, n - 0.14, 0.12, 0.1, 0.12), 0.05, 0);
    add(smax(m - 0.05, abs(n - 0.12) - 0.13, 0.08), 1);
    carve(max(m + 0.065, 0.14 - n), 0.03, 6);
    const mid = -0.12 + 0.36 * x * x, row = w - mid > 0 ? 1 : -1, k = every(x + row * 0.02, 11, 0.105);
    if (m < -0.04) add(max(egg(k, w - mid - row * 0.055, n - 0.14, 0.056, 0.07, 0.09), m + 0.06), 2);
    // Eyes, the lid pulled half over them.
    const e = ball(ax - 0.31, v - 0.38, n - 0.1, 0.19);
    add(e, 3);
    if (material() === 3) paint(v - 0.41 + (ax - 0.31) * 0.15, 0);
    if (v < 0.42) add(ball(ax - 0.31, v - 0.38, n - 0.1, 0.205), 0);
    let d = 9;
    for (const p of greedFlourish) for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], 0.04));
    raise(d, 0.04, 5, 0.03);
  }
  return dist();
}, { step: 0.65, defaults: { teeth: '#ece8e4', eye: '#c02018', cord: '#d8c828', flourish: '#1c48b4' } });

// --- Zouabi Co.: LechonKey --------------------------------------------------------------------------
// A roast pig lying on the key: a dark, round back with four trotters in the air and, over the front edge, a brown
// face with a red brow, a three-cornered pink snout and sleepy eyes under yellow brows.

model('7c6e24f9', 'Zouabi Co.', 'LechonKey', 'body face brow snout nostril eye pupil lash hoof', { hoof: 'snout' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(kakapoDome(x, y, z, 1.24, 2.3), 0);
  if (dist() > 0.8) return dist() - 0.45;
  // Trotters: stubs leaning outwards, pink on the front half of the sole.
  if (z > 0.7) {
    const b = y > 0.27 ? 0.56 : -0.02, s = limb(ax, y, z, 0.44, b, 0.8, 0.6, b * 1.15, 1.6, 0.22, 0.2), k = (z - 1.35) * 0.97 + (ax - 0.57) * 0.22;
    add(smax(s, k, 0.05), 0);
    if (k > -0.06 && s < 0.02) paint(y - b * 1.15 + 0.02 - (ax - 0.57) * 0.5, 8);
  }
  if (n > -0.1 && y < 0.1) {
    const f = v + 0.07;
    melt(egg(x, f + 0.28, n - 0.36, 0.72, 0.62, 0.42), 0.06, 1);
    if (material() === 0) paint(egg(x, f + 0.3, n - 0.4, 0.8, 0.78, 0.7), 1);
    add(egg(x, f - 0.06, n - 0.62, 0.3, 0.27, 0.24), 2);
    // Snout: a rounded triangle standing on its point.
    const q = f + 0.32, t = poly(ax, q, [-0.1, 0.19, 0.3, 0.18, 0.06, -0.26, -0.1, -0.26]) - 0.07;
    add(smax(t, abs(n - 0.72) - 0.24, 0.08), 3);
    if (material() === 3 && n > 0.8) paint(disc(ax - 0.13 - 0.06 * q, q - 0.05, 0.07, 0.13), 4);
    add(egg(ax - 0.56, f + 0.37, n - 0.6, 0.24, 0.21, 0.16), 5);
    if (material() === 5) paint(max(disc(ax - 0.52, f + 0.31, 0.15, 0.14), f + 0.31, -disc(ax - 0.52, f + 0.27, 0.13, 0.08)), 6);
    add(tube(ax, f, n, [0.34, -0.2, 0.74, 0.07, 0.54, -0.15, 0.74, 0.08, 0.74, -0.2, 0.62, 0.06]), 7);
    add(ball(ax - 0.85, f + 0.23, n - 0.52, 0.1), 7);
  }
  return dist();
}, { step: 0.65, defaults: { nostril: '#151214', eye: '#e4e2de', pupil: '#17161a' } });

// --- Zouabi Co.: Mahh --------------------------------------------------------------------------------------
// A woolly lamb: a smooth blue ball of a face with button eyes, sunk in big soft tufts, and striped cones for ears.

const mahhWool = [
  [0.14, 0.9, 0.2, 0.36], [-0.42, 0.82, 0.0, 0.3], [0.7, 0.72, -0.04, 0.3], [-0.82, 0.42, -0.06, 0.29], [0.9, 0.2, 0.0, 0.29], [0.76, -0.24, 0.16, 0.28],
  [-0.78, -0.3, 0.12, 0.37], [0.6, -0.66, 0.18, 0.38], [-0.5, -0.8, 0.12, 0.38], [0.06, -0.78, 0.24, 0.36], [0.88, -0.8, -0.08, 0.27], [-0.84, -0.82, -0.08, 0.27],
];

model('47a693cf', 'Zouabi Co.', 'Mahh', 'body face eye shine ear stripe nostril', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.32, 1.1, 0.06, 0.28), 0);
  if (dist() > 0.9) return dist() - 0.6;
  for (const [a, b, c, r] of mahhWool) melt(ball(x - a, v - b, n - c, r), 0.1, 0);
  add(egg(x, v - 0.12, n - 0.3, 0.61, 0.62, 0.52), 1);
  if (n > 0) {
    add(egg(ax - 0.085, v + 0.1, n - 0.77, 0.042, 0.055, 0.06), 6);
    // Eyes like buttons, each with a white button on it.
    const e = ax - 0.32, f = v - 0.4, h = n - 0.62;
    add(egg(e, f, h, 0.18, 0.19, 0.16), 2);
    add(egg(e + 0.01, f - 0.06, h - 0.1, 0.105, 0.095, 0.1), 3);
    const l = limb(ax, v, n, 0.64, 0.48, 0.42, 0.94, 0.58, 0.58, 0.19, 0.06);
    add(l, 4);
    if (material() === 4) paint(abs((ax - 0.82) * 0.88 + (n - 0.54) * 0.46) - 0.055, 5);
  }
  return dist();
}, { step: 0.68, defaults: { eye: '#1b1a1e', ear: '#1b1a1e', shine: '#f2f2f4', nostril: '#2c6c94' } });

// --- Zouabi Co.: Merry -------------------------------------------------------------------------------------
// A ship's ram: the whole key is the head, with big round eyes bulging at the upper corners, a puffy muzzle that
// smiles between them, and curled horns behind.

const merryHorn = [0.44, 0.8, -0.08, 0.15, 0.72, 0.94, -0.12, 0.17, 0.98, 0.8, -0.1, 0.17, 1.05, 0.52, -0.04, 0.15, 0.98, 0.28, 0.04, 0.12, 0.86, 0.2, 0.14, 0.05];

model('deb9148d', 'Zouabi Co.', 'Merry', 'body eye pupil horn crease', { crease: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.74, 0.32, 1.2, 0.2, 0.32), 0);
  if (dist() > 0.9) return dist() - 0.6;
  melt(egg(x, v - 0.22, n + 0.02, 0.8, 0.76, 0.58), 0.24, 0);
  if (n > -0.1) {
    // Eyes face a little outwards: a white ball, a pale rim, a tall black pupil.
    const p = (ax - 0.58) * 0.88 - (n - 0.32) * 0.475, h = (n - 0.32) * 0.88 + (ax - 0.58) * 0.475, q = v - 0.46;
    add(egg(p, q, h, 0.33, 0.36, 0.25), 1);
    if (h > 0) paint(disc(p + 0.01, q, 0.25, 0.285), 2);
    if (v < 0.4 && ax < 0.7) {
      // Nose pad over two full cheeks, each closed by the curl of the smile.
      melt(egg(ax - 0.25, v + 0.14, n - 0.4, 0.32, 0.26, 0.22), 0.16, 0);
      melt(egg(x, v - 0.08, n - 0.48, 0.24, 0.15, 0.15), 0.12, 0);
      sink(min(line(ax, v, 0, -0.04, 0, -0.18, 0.022), line(ax, v, 0, -0.02, 0.17, 0.07, 0.02), max(abs(disc(ax - 0.25, v + 0.1, 0.255, 0.25)) - 0.022, v + 0.12 - 0.6 * max(0, ax - 0.25))), 0.05, 4, 0.03);
    }
  }
  if (v > -0.1) add(tube(ax, v, n, merryHorn), 3);
  return dist();
}, { step: 0.7, defaults: { eye: '#f2efea', pupil: '#1a181b' } });

// --- Zouabi Co.: Sunny -------------------------------------------------------------------------------------
// A ship's lion that is also a sun: a round yellow head in a ring of red petals, a pale ball of a muzzle with a
// button nose and a mouth that turns down.

model('a23b6db8', 'Zouabi Co.', 'Sunny', 'body mane muzzle nose eye pupil mouth', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.7, 0.32, 1.16, 0.2, 0.32), 0);
  if (dist() > 0.9) return dist() - 0.55;
  melt(egg(x, v - 0.1, n + 0.02, 0.78, 0.76, 0.56), 0.22, 0);
  // Petals overlap from the crown down to the front corners.
  const s = 0.58, w = v - 0.06, a = atan2(x, w), r = hypot(x, w);
  for (const i of [clamp(floor(a / s), -4, 4), clamp(floor(a / s) + 1, -4, 4)]) {
    const t = a - i * s, p = r * cos(t), q = r * sin(t);
    add(limb(p, q, (n + 0.06 - 0.03 * abs(i)) * 1.1, 0.8, 0, 0, 1.03, 0.04, 0.12, 0.32, 0.12) * 0.85, 1);
  }
  if (n > 0) {
    add(egg(ax - 0.52, v - 0.44, n - 0.36, 0.19, 0.2, 0.17), 4);
    paint(max(disc(ax - 0.5, v - 0.44, 0.125, 0.14), 0.4 - n), 5);
    const m = egg(x, v - 0.0, n - 0.46, 0.4, 0.38, 0.34);
    add(m, 2);
    if (m < 0.1) sink(max(abs(disc(x, v + 0.4, 0.34, 0.38)) - 0.026, -0.22 - v), 0.05, 6, 0.02);
    add(egg(x, v - 0.2, n - 0.74, 0.11, 0.08, 0.08), 3);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f0ea', pupil: '#1a181b' } });

// --- Zouabi Co.: Time Wizawd -------------------------------------------------------------------------------
// An alarm clock with a face: a round dial, blue over yellow, two green hands for a nose, white fists in gold
// cuffs at the upper corners and a red button in a gold ruffle between them.

const wizawdYellow = (x, w) => min(disc(x + 0.3, w + 0.36, 0.36, 0.3), disc(x - 0.33, w + 0.32, 0.34, 0.36), w + 0.32);

model('ffb30b17', 'Zouabi Co.', 'Time Wizawd', 'body dial lower eye pupil hand fist cuff button', { button: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v + 0.02;
  begin();
  add(wedge(x, y, z, 0.92, 0.42, 1.26, 0.34, 0.26), 0);
  if (dist() > 1.0) return dist() - 0.7;
  if (n > 0) {
    const d = hypot(x, w) - 0.7;
    melt(hypot(d - 0.1, n - 0.32) - 0.13, 0.12, 0);
    carve(max(d, 0.3 - n), 0.03, 0);
    add(max(d + 0.01, n - 0.36 + 0.04 * (x * x + w * w)), 1);
    if (d < 0.05) {
      raise(max(wizawdYellow(x, w), d + 0.01), 0.035, 2, 0.015);
      const e = ax - 0.29, f = w - 0.27;
      raise(hypot(e, f) - 0.18, 0.05, 3);
      if (material() === 3) paint(hypot(e, f) - 0.125, 4);
      // Two hands hang from the pivot, each with a spade for a tip.
      const q = x < 0 ? line(x, w, 0, 0.04, -0.15, -0.16, 0.045) : line(x, w, 0, 0.04, 0.2, -0.13, 0.045);
      const t = x < 0 ? poly(x, w, [-0.2, -0.38, -0.27, -0.12, -0.03, -0.2]) : poly(x, w, [0.38, -0.26, 0.24, -0.02, 0.12, -0.22]);
      raise(min(q, t - 0.02), 0.07, 5);
      add(ball(x, w - 0.05, n - 0.42, 0.115), 5);
    }
  }
  if (v > 0.4) {
    const g = limb(ax, v, n, 0.6, 0.72, 0.04, 0.8, 0.9, 0.06, 0.1, 0.19);
    if (g < 0.1) { const u = (ax - 0.7) * 0.74 + (v - 0.81) * 0.67, p = (v - 0.81) * 0.74 - (ax - 0.7) * 0.67; add(max(g + 0.02 * cos(atan2(p, n - 0.05) * 11), u - 0.04), 7); } else add(g, 7);
    // A closed fist: a ball with three knuckles.
    const f = egg(ax - 0.86, v - 0.95, n - 0.08, 0.19, 0.18, 0.19);
    add(f, 6);
    for (const i of [-0.1, 0, 0.1]) melt(ball(ax - 0.9 + 0.5 * abs(i), v - 1.03, n - 0.1 - i, 0.1), 0.03, 6);
    const b = v - 0.9, r = hypot(x, n + 0.02);
    add(smax(r - 0.25 - 0.022 * cos(atan2(x, n + 0.02) * 14), abs(b) - 0.07, 0.03), 7);
    add(smax(r - 0.17, abs(b - 0.1) - 0.09, 0.05), 8);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f2f0ec', pupil: '#1a181b' } });

// --- Creasi Workshop: shared by Elysia, Aeris, Clova, Nemesis 00, TAS08 and Nami -----------------------------
// Quick forms of the basic shapes, curves that know how far along and to the side a point lies (hair, plaits,
// horns), feathers, short cylinders, and the plain face under several of the sculpts.

const aerisLen = (a, b, c = 0) => sqrt(a * a + b * b + c * c);
const aerisEgg = (x, y, z, a, b, c) => {
  const p = x / a, q = y / b, r = z / c, k = sqrt(p * p + q * q + r * r);
  if (k < 1e-4) return -min(a, b, c);
  const s = p / a, t = q / b, w = r / c;
  return (k * (k - 1)) / sqrt(s * s + t * t + w * w);
};
let aerisAt = 0;
const aerisLimb = (x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const a = bx - ax, b = by - ay, c = bz - az, px = x - ax, py = y - ay, pz = z - az;
  const t = clamp((px * a + py * b + pz * c) / (a * a + b * b + c * c)), i = px - a * t, j = py - b * t, k = pz - c * t;
  aerisAt = t;
  return sqrt(i * i + j * j + k * k) - r1 - (r2 - r1) * t;
};
/** A feather or leaf: thin at the root, full past the middle, pointed at the tip. */
const aerisLeaf = (x, y, z, ax, ay, az, bx, by, bz, r) => { const d = aerisLimb(x, y, z, ax, ay, az, bx, by, bz, 0), t = aerisAt; return (d - r * (t < 0.62 ? 0.45 + 0.9 * t : 1.008 * (1 - ((t - 0.62) / 0.4) ** 2))) * 0.85; };
/** A cylinder with flat ends. */
const aerisCan = (x, y, z, ax, ay, az, bx, by, bz, r, k = 0.03) => {
  const a = bx - ax, b = by - ay, c = bz - az, l = aerisLen(a, b, c), px = x - ax, py = y - ay, pz = z - az, t = (px * a + py * b + pz * c) / l;
  aerisAt = t / l;
  return smax(sqrt(max(0, px * px + py * py + pz * pz - t * t)) - r, abs(t - l / 2) - l / 2, k);
};
/** A smooth curve through points x, v, n, radius; k pieces between two points. */
const aerisCurve = (p, k = 3) => {
  const m = p.length / 4, q = [], s = [], at = (i, j) => p[clamp(i, 0, m - 1) * 4 + j];
  for (let i = 0; i < m - 1; i++) for (let u = 0; u < k; u++) { const t = u / k; q.push([0, 1, 2, 3].map((j) => { const a = at(i - 1, j), b = at(i, j), c = at(i + 1, j), d = at(i + 2, j); return j === 3 ? lerp(b, c, t) : b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); })); }
  q.push(p.slice(-4));
  const mid = [0, 1, 2].map((j) => { const l = q.map((e) => e[j]); return (max(...l) + min(...l)) / 2; });
  let r = 0, far = 0; for (const e of q) r = max(r, aerisLen(e[0] - mid[0], e[1] - mid[1], e[2] - mid[2]) + e[3]);
  for (let i = 1; i < q.length; i++) { const [a, b, c, e] = q[i - 1], x = q[i][0] - a, y = q[i][1] - b, z = q[i][2] - c, l = aerisLen(x, y, z); s.push(a, b, c, x, y, z, 1 / (l * l), e, q[i][3] - e, far, l, 1 / (aerisLen(x, y) + 1e-6)); far += l; }
  return { s: Float64Array.from(s), x: mid[0], y: mid[1], z: mid[2], r };
};
let aerisFar = 0, aerisLat = 0;
const aerisPath = (x, y, z, { s }) => {
  let best = 9, at = 0, on = 0;
  for (let i = 0; i < s.length; i += 12) {
    const px = x - s[i], py = y - s[i + 1], pz = z - s[i + 2], a = s[i + 3], b = s[i + 4], c = s[i + 5];
    let t = (px * a + py * b + pz * c) * s[i + 6]; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const u = px - a * t, v = py - b * t, w = pz - c * t, d = sqrt(u * u + v * v + w * w) - s[i + 7] - s[i + 8] * t;
    if (d < best) { best = d; at = i; on = t; }
  }
  aerisFar = s[at + 9] + s[at + 10] * on; aerisLat = ((x - s[at]) * s[at + 4] - (y - s[at + 1]) * s[at + 3]) * s[at + 11];
  return best;
};
const aerisNear = (d) => d < dist() + 0.06;
/** True when a curve is too far away to matter here; a far one only counts as its ball. */
const aerisSkip = (x, v, n, c, m) => { const a = x - c.x, b = v - c.y, e = n - c.z, g = sqrt(a * a + b * b + e * e) - c.r; if (g > dist()) return true; if (g > 0.12) { add(g, m); return true; } return false; };
/** A lock of hair: grooves run along it. */
const aerisLock = (x, v, n, c, m, deep = 0.018, fine = 40) => { if (aerisSkip(x, v, n, c, m)) return; const d = aerisPath(x, v, n, c); add(d < 0.06 && deep ? d + deep * cos(aerisLat * fine) : d, m); };
/** A plait. */
const aerisCord = (x, v, n, c, m, pitch = 0.13, deep = 0.045) => { if (aerisSkip(x, v, n, c, m)) return; const d = aerisPath(x, v, n, c); if (d > 0.08) return add(d, m); const f = (aerisFar + 0.8 * abs(aerisLat)) / pitch, g = 2 * abs(f - floor(f) - 0.5); add(d + deep * g * g, m); };
/** A face without paint: eyes on v = 0.1 at e to each side, chin at -0.62. */
const aerisFace = (u, v, n, m, e = 0.24) => {
  const a = abs(u);
  add(aerisEgg(u, v - 0.12, n - 0.04, 0.5, 0.56, 0.42), m);
  melt(aerisEgg(u, v + 0.3, n - 0.12, 0.35, 0.33, 0.33), 0.24, m);
  if (n < 0.2) return;
  if (e) carve(aerisEgg(a - e, v - 0.12, n - 0.58, 0.17, 0.09, 0.13), 0.08, m);
  melt(aerisLimb(u, v, n, 0, 0.1, 0.43, 0, -0.08, 0.5, 0.03, 0.055), 0.1, m);
  melt(aerisEgg(u, v + 0.31, n - 0.43, 0.13, 0.075, 0.08), 0.06, m);
};
const aerisLips = (u, v, k = 1) => min(max(disc(abs(u) - 0.045 * k, v + 0.27, 0.085 * k, 0.04 * k), abs(u) - 0.13 * k), disc(u, v + 0.335, 0.095 * k, 0.05 * k));
const aerisStroke = (x, v, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

// --- Creasi Workshop: Elysia --------------------------------------------------------------------------------
// A key for 2u that is a bed: a winged girl lies along it with her head to the right, one knee drawn up, her
// gown slipped off the shoulder, curling waves and leaves around her bare feet.

const elysiaHair = [[0.76, 0.3, 0.92, 0.06, 0.92, 0.42, 0.96, 0.1, 1.1, 0.34, 0.9, 0.1, 1.14, 0.12, 0.8, 0.08], [0.8, 0.28, 0.98, 0.05, 0.68, 0.12, 0.92, 0.07, 0.76, -0.08, 0.84, 0.08, 0.9, -0.14, 0.76, 0.07], [0.8, 0.34, 0.88, 0.07, 0.66, 0.26, 0.82, 0.08, 0.6, 0.12, 0.74, 0.05]].map((p) => aerisCurve(p));
const elysiaWave = [[-0.42, 0.36, 0.62, 0.07, -0.66, 0.46, 0.66, 0.075, -0.94, 0.42, 0.64, 0.065, -1.1, 0.28, 0.62, 0.05], [-0.5, -0.2, 0.62, 0.07, -0.74, -0.38, 0.66, 0.075, -1.0, -0.36, 0.64, 0.06, -1.12, -0.22, 0.62, 0.045]].map((p) => aerisCurve(p));
const elysiaWaveTwo = [[-0.44, 0.24, 0.62, 0.06, -0.66, 0.3, 0.7, 0.07, -0.88, 0.22, 0.68, 0.055, -0.98, 0.1, 0.62, 0.04], [-0.46, -0.36, 0.6, 0.06, -0.7, -0.5, 0.6, 0.065, -0.96, -0.5, 0.6, 0.055, -1.12, -0.42, 0.6, 0.04]].map((p) => aerisCurve(p));
const elysiaLeaves = [[-0.36, 0.5, -0.52, 0.58], [-0.86, 0.54, -1.02, 0.6], [-0.5, -0.06, -0.66, -0.16], [-0.3, -0.5, -0.46, -0.58], [-0.86, -0.12, -0.98, -0.2], [1.0, -0.12, 1.14, -0.2]];

cast('ac800060', 'Creasi Workshop', 'Elysia', 'body wing skin hair dress band wave wavetwo leaf ink lip', { wavetwo: 'wave', leaf: 'band' }, (h) => (X, Y, Z) => {
  // She was modelled 2.36 long and 1.28 deep, on a slab from 0.14 to 0.6 high.
  const x = X * (1.18 / h), y = Y * 0.64, z = 0.14 + Z / 1.6, real = 1.5;
  const far = box(x, y, z - 0.68, 1.2, 0.68, 0.62);
  if (far > 0.14) return (far - 0.03) * real;
  begin();
  const t = clamp(z / 0.62);
  add(max(smax(rect(x, y, 1.18 - 0.05 * t, 0.64 - 0.06 * t, 0.08), z - 0.6, 0.06), 0.14 - z), 0);
  if (z < 0.4) return dist() * real;
  // Wings: one lies along the back edge, the other fans out in front of her shoulder.
  for (const [a, b, c, d, r] of [[0.66, 0.42, -0.56, 0.46, 0.12], [0.7, 0.5, -0.3, 0.6, 0.11], [0.76, 0.52, 0.12, 0.67, 0.1]]) add(aerisLeaf(x, y, (z - 0.68) * 1.4, a, b, 0, c, d, 0.06, r), 1);
  for (const [a, b, c, d, r] of [[0.2, -0.3, 1.18, -0.26, 0.12], [0.14, -0.38, 1.16, -0.4, 0.12], [0.1, -0.44, 1.04, -0.55, 0.12], [0.08, -0.5, 0.78, -0.66, 0.1]]) add(aerisLeaf(x, y, (z - 0.7) * 1.3, a, b, 0.03, c, d, 0.02, r), 1);
  for (const c of elysiaWave) aerisLock(x, y, z, c, 6, 0);
  for (const c of elysiaWaveTwo) aerisLock(x, y, z, c, 7, 0);
  for (const [a, b, c, d] of elysiaLeaves) add(aerisLeaf(x, y, z, a, b, 0.62, c, d, 0.7, 0.075), 8);
  // Legs: the far one stretched out, the near one with its knee drawn up over the edge.
  add(aerisLimb(x, y, z, -0.1, 0.14, 0.8, -0.62, 0.1, 0.78, 0.14, 0.095), 2);
  add(min(aerisLimb(x, y, z, -0.62, 0.1, 0.78, -1.02, 0.02, 0.7, 0.09, 0.05), aerisLimb(x, y, z, -1.02, 0.02, 0.7, -1.15, -0.04, 0.68, 0.05, 0.035)), 2);
  add(aerisLimb(x, y, z, 0.0, -0.12, 0.8, -0.36, -0.36, 0.82, 0.16, 0.115), 2);
  add(min(aerisLimb(x, y, z, -0.36, -0.36, 0.82, -0.72, -0.08, 0.74, 0.105, 0.06), aerisLimb(x, y, z, -0.72, -0.08, 0.74, -0.88, -0.04, 0.7, 0.05, 0.035)), 2);
  add(max(aerisLimb(x, y, z, -0.1, 0.14, 0.8, -0.62, 0.1, 0.78, 0.165, 0.13), abs(x + 0.4) - 0.055), 5);
  // Gown: hips and skirt in folds, a narrow waist, the bodice.
  melt(aerisEgg(x - 0.06, y - 0.0, z - 0.8, 0.3, 0.32, 0.22), 0.02, 4);
  melt(aerisLimb(x, y, z, 0.1, -0.16, 0.8, -0.08, -0.36, 0.76, 0.17, 0.14), 0.08, 4);
  melt(aerisLimb(x, y, z, 0.16, 0.06, 0.82, 0.58, 0.06, 0.86, 0.17, 0.17), 0.08, 4);
  if (material() === 4 && dist() < 0.05) swell(0.022 * sin(x * 26 + y * 16));
  // Shoulders, neck, arms: one hand on the hip, the other across the waist.
  add(aerisEgg(x - 0.68, y - 0.08, z - 0.88, 0.13, 0.2, 0.12), 2);
  add(aerisLimb(x, y, z, 0.7, 0.12, 0.9, 0.86, 0.18, 0.94, 0.065), 2);
  add(min(aerisLimb(x, y, z, 0.66, -0.1, 0.92, 0.42, -0.26, 0.92, 0.075, 0.06), aerisLimb(x, y, z, 0.42, -0.26, 0.92, 0.1, -0.24, 1.02, 0.06, 0.05), aerisLimb(x, y, z, 0.1, -0.24, 1.02, -0.02, -0.26, 1.0, 0.055, 0.035)), 2);
  add(min(aerisLimb(x, y, z, 0.66, 0.24, 0.9, 0.42, 0.2, 1.02, 0.07, 0.055), aerisLimb(x, y, z, 0.42, 0.2, 1.02, 0.26, -0.06, 1.06, 0.055, 0.045)), 2);
  // Head turned to the reader, hair spread round it.
  const p = (x - 0.9) * 1.1, q = y - 0.16, n = z - 0.98;
  if (aerisNear(aerisLen(p, q, n) - 0.4)) {
    add(aerisEgg(p - 0.05, q - 0.06, n + 0.05, 0.23, 0.22, 0.18), 3);
    add(aerisEgg(p, q + 0.065, n - 0.06, 0.165, 0.15, 0.16), 2);
    if (material() === 2) {
      // The crown points right, so the face reads from right to left.
      paint(min(disc(p - 0.02, q + 0.015, 0.03, 0.034), disc(p - 0.02, q + 0.13, 0.03, 0.034)), 9);
      paint(disc(p + 0.085, q + 0.072, 0.03, 0.045), 10);
    }
    for (const c of elysiaHair) aerisLock(x, y, z, c, 3, 0.012, 60);
  }
  return dist() * real;
}, { step: 0.7, defaults: { ink: '#2a2028', lip: '#d0484c' } });

// --- Creasi Workshop: Aeris ---------------------------------------------------------------------------------
// A faun-eared girl with ram's horns wound in ribbon. Her hair is parted off centre: a heavy wave falls over one
// brow, the other side lies flat, and a collar of pointed feathers opens either side of the chin.

const aerisHorn = aerisCurve([0.26, 0.92, 0.28, 0.13, 0.5, 1.09, 0.2, 0.17, 0.8, 1.05, 0.14, 0.17, 0.97, 0.82, 0.18, 0.145, 0.93, 0.58, 0.28, 0.12, 0.77, 0.56, 0.36, 0.1, 0.71, 0.72, 0.38, 0.075, 0.81, 0.8, 0.38, 0.05]);
const aerisWave = [[0.2, 0.88, 0.5, 0.05, -0.1, 0.86, 0.56, 0.13, -0.4, 0.66, 0.58, 0.16, -0.66, 0.36, 0.5, 0.16, -0.92, 0.18, 0.4, 0.1], [0.2, 0.83, 0.54, 0.04, -0.04, 0.72, 0.62, 0.09, -0.28, 0.48, 0.64, 0.11, -0.52, 0.2, 0.58, 0.11, -0.84, 0.02, 0.46, 0.05]].map((p) => aerisCurve(p));
const aerisStreak = aerisCurve([0.2, 0.92, 0.46, 0.05, -0.1, 0.98, 0.46, 0.11, -0.52, 0.84, 0.4, 0.13, -0.86, 0.54, 0.3, 0.12, -0.96, 0.22, 0.28, 0.05]);
const aerisFlat = [[0.2, 0.9, 0.5, 0.05, 0.42, 0.84, 0.52, 0.13, 0.68, 0.62, 0.46, 0.15, 0.86, 0.3, 0.36, 0.12, 0.9, -0.02, 0.28, 0.05], [0.22, 0.84, 0.55, 0.04, 0.42, 0.7, 0.58, 0.09, 0.62, 0.48, 0.54, 0.1, 0.78, 0.22, 0.44, 0.03]].map((p) => aerisCurve(p));
const aerisCurl = aerisCurve([-0.76, 0.02, 0.5, 0.04, -0.75, -0.18, 0.54, 0.075, -0.64, -0.32, 0.6, 0.065, -0.44, -0.34, 0.66, 0.012]), aerisTress = aerisCurve([0.74, 0.24, 0.48, 0.04, 0.78, 0.02, 0.5, 0.07, 0.74, -0.16, 0.52, 0.055, 0.6, -0.36, 0.58, 0.012]);
// Root and tip of each feather, how far forward it lies, its colour.
const aerisPlumes = [
  [0.38, -0.92, 1.04, -0.72, 0.14, 0], [0.4, -0.9, 1.02, -0.54, 0.16, 1], [0.44, -0.86, 0.97, -0.38, 0.2, 2], [0.46, -0.84, 0.86, -0.26, 0.24, 0],
  [0.24, -1.04, 1.0, -0.94, 0.26, 1], [0.26, -1.0, 0.94, -0.78, 0.3, 2], [0.3, -0.96, 0.86, -0.62, 0.34, 1], [0.34, -0.92, 0.75, -0.48, 0.38, 0],
  [0.2, -1.04, 0.78, -0.94, 0.4, 0], [0.22, -1.0, 0.7, -0.78, 0.44, 2],
];

model('fa015566', 'Creasi Workshop', 'Aeris', 'body skin eye ink lip hair streak lock horn band plume plumetwo plumethree gem white', { streak: 'hair', lock: 'body', horn: 'body', plumetwo: 'plume', plumethree: 'plumetwo', band: 'plume', gem: 'plumethree' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.86, 0.22, 1.1, 0.0, 0.2), 0);
  melt(aerisEgg(x, v - 0.24, n + 0.12, 0.88, 0.76, 0.48), 0.12, 0);
  if (dist() > 1.0) return dist() - 0.85;
  if (n > -0.1 && aerisNear(box(x, v + 0.1, n - 0.3, 0.7, 0.8, 0.55))) {
    const u = x / 1.32, w = (v + 0.04) / 1.24, h = (n - 0.06) / 1.2;
    aerisFace(u, w, h, 1, 0.28);
    if (h > 0.2 && material() === 1) {
      // Large eyes under a heavy lash, thick straight brows.
      const e = abs(u) - 0.285, f = w - 0.12 - 0.12 * e;
      paint(disc(e, f, 0.155, 0.095), 14);
      paint(disc(e + 0.01, f, 0.095, 0.1), 2);
      paint(aerisLen(e + 0.01, f + 0.005) - 0.045, 3);
      paint(max(disc(e - 0.01, f - 0.012, 0.185, 0.125), 0.062 - f + 0.6 * max(0, e - 0.05) ** 1.5), 3);
      paint(aerisStroke(abs(u), w, [0.12, 0.27, 0.24, 0.325, 0.44, 0.3], 0.03), 3);
      paint(aerisLips(u, w, 1.1), 4);
    }
  }
  // Ears lie back along the cheeks, tips up.
  if (ax > 0.55 && v < 0.5 && v > -0.7) { const e = aerisLimb(ax, v, n, 0.7, -0.34, 0.34, 1.04, 0.14, 0.24, 0.16, 0.02); melt(e, 0.03, 1); }
  if (v < -0.2 && n > -0.2) {
    // The feather collar, with a knot of two jewels under the chin.
    add(aerisEgg(x, v + 0.92, n - 0.2, 0.62, 0.22, 0.24), 0);
    for (const [a, b, c, d, e, m] of aerisPlumes) add(aerisLeaf(ax, v, n, a, b, e, c, d, e - 0.02, 0.105), 10 + m);
    if (ax < 0.5) {
      add(min(aerisLimb(ax, v, n, 0, -0.86, 0.48, 0.36, -0.78, 0.44, 0.05, 0.03), aerisLimb(ax, v, n, 0, -0.9, 0.48, 0.3, -1.04, 0.42, 0.05)), 7);
      add(aerisEgg(ax - 0.17, v + 0.95, n - 0.46, 0.09, 0.06, 0.07), 13);
    }
  }
  if (n > -0.1 && v > -0.5) {
    aerisLock(x, v, n, aerisStreak, 6, 0.02, 42);
    for (const p of aerisWave) aerisLock(x, v, n, p, 5, 0.02, 42);
    for (const p of aerisFlat) aerisLock(x, v, n, p, 0, 0.018, 42);
    aerisLock(x, v, n, aerisCurl, 7, 0); aerisLock(x, v, n, aerisTress, 7, 0);
  }
  if (v > 0.2 && !aerisSkip(ax, v, n, aerisHorn, 8)) {
    // Horns, ringed, with three ribbons round the thick end.
    const d = aerisPath(ax, v, n, aerisHorn), g = aerisFar;
    add(d + 0.012 * sin(g * 40), g > 0.3 && g < 0.42 ? 10 : g > 0.44 && g < 0.54 ? 12 : g > 0.56 && g < 0.66 ? 9 : 8);
    if (material() > 8 && dist() < 0.05) swell(0.025);
  }
  return dist();
}, { step: 0.7, defaults: { ink: '#2a2028', lip: '#e0484c', eye: '#5a4450', white: '#f4e4e0' } });

// --- Creasi Workshop: Clova ---------------------------------------------------------------------------------
// A scowling jester: a long painted face, black lips running down in drips, spiky hair swept up off the brow with
// three pompoms in it, heavy curls at the sides, a quilted collar over a pleated skirt.

const clovaSpikes = [
  [-0.02, 0.6, 0.52, 0.06, -0.04, 0.9, 0.54, 0.18, 0.04, 1.18, 0.42, 0.15, 0.18, 1.46, 0.26, 0.012], [-0.12, 0.6, 0.51, 0.06, -0.27, 0.88, 0.5, 0.17, -0.42, 1.08, 0.42, 0.13, -0.6, 1.28, 0.28, 0.012],
  [0.12, 0.6, 0.51, 0.06, 0.29, 0.86, 0.5, 0.17, 0.5, 1.06, 0.42, 0.13, 0.78, 1.24, 0.28, 0.012], [-0.24, 0.58, 0.48, 0.06, -0.5, 0.73, 0.46, 0.16, -0.7, 0.82, 0.42, 0.12, -0.96, 0.94, 0.32, 0.012],
  [0.24, 0.58, 0.48, 0.06, 0.52, 0.71, 0.46, 0.16, 0.74, 0.78, 0.42, 0.12, 1.0, 0.86, 0.32, 0.012], [-0.42, 0.46, 0.44, 0.05, -0.6, 0.44, 0.47, 0.13, -0.78, 0.46, 0.42, 0.1, -0.98, 0.56, 0.36, 0.012],
  [0.42, 0.46, 0.44, 0.05, 0.62, 0.42, 0.47, 0.13, 0.8, 0.42, 0.42, 0.1, 1.0, 0.48, 0.36, 0.012], [-0.5, 0.3, 0.46, 0.05, -0.62, 0.18, 0.44, 0.11, -0.76, 0.12, 0.42, 0.08, -0.92, 0.16, 0.38, 0.012],
  [0.5, 0.3, 0.46, 0.05, 0.62, 0.18, 0.44, 0.11, 0.76, 0.1, 0.42, 0.08, 0.92, 0.12, 0.38, 0.012],
].map((p) => aerisCurve(p, 2));
const clovaCurls = [[0.8, 0.92, 0.04, 0.24], [0.94, 0.6, 0.06, 0.24], [0.95, 0.28, 0.08, 0.22], [0.92, -0.02, 0.12, 0.17], [0.7, 0.82, -0.26, 0.26], [0.94, 0.46, -0.26, 0.22]];
const clovaMouth = [0, -0.25, 0.05, -0.225, 0.1, -0.255, 0.18, -0.235, 0.27, -0.2, 0.32, -0.23, 0.31, -0.43, 0.275, -0.34, 0.2, -0.38, 0, -0.4];

model('d7d40679', 'Creasi Workshop', 'Clova', 'body stripe collar gem hem curl knob knobtwo hair skin ink eye ball balltwo ballthree', { knob: 'curl', knobtwo: 'curl', hem: 'collar', balltwo: 'ball', ballthree: 'balltwo' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.2, 0.06, 0.16), 2);
  if (dist() > 0.9) return dist() - 0.75;
  // The pleated skirt round the foot, and the collar's rolled edge above it.
  const f = (abs(y) > ax ? x : y) * 15, e = rect(x, y, 0.92, 0.92, 0.16);
  if (z < 1.0) {
    add(max(smax(e - 0.07 + 0.07 * z, z - 0.4, 0.04), -z), 0);
    if (material() === 0 && dist() < 0.06) { swell(0.024 * cos(f)); if (cos(f) > 0.1) paint(-1, 1); }
    add(aerisLen(e + 0.02, z - 0.42 - 0.03 * cos(f * 0.5)) - 0.08, 4);
  }
  if (aerisLen(ax - 0.86, v - 0.46, n + 0.06) - 0.86 < dist()) for (const [a, b, c, r] of clovaCurls) melt(aerisLen(ax - a, v - b, n - c) - r, 0.09, 5);
  if (material() === 5 && dist() < 0.05) swell(0.022 * sin(v * 16 + 2 * sin(n * 6 + ax * 4)));
  if (n < -0.2) return dist();
  if (material() === 2 && v < 0.2 && dist() < 0.06) {
    // Quilting on the collar, some patches of another cloth.
    const a = (ax + v + 0.02) * 3.5, b = (ax - v + 0.13) * 3.5, i = floor(a), j = floor(b), g = min(abs(a - round(a)), abs(b - round(b)));
    swell(0.06 * min(g, 0.3));
    if ((i + 2 * j + 12) % 4 === 0 && g > 0.1) paint(-1, 3);
  }
  const k = aerisLen(ax - 0.86, v + 0.16, n - 0.28) - 0.17;
  add(k, x < 0 ? 6 : 7);
  if (k < 0.05 && dist() > -0.05 && material() > 5 && material() < 8) swell(-0.025 * (0.5 + 0.5 * cos(aerisLen(ax - 0.9, v + 0.12) * 42 + atan2(v + 0.12, ax - 0.9))));
  if (aerisNear(box(x, v + 0.1, n - 0.38, 0.7, 1.0, 0.64))) {
    const u = x / 1.24, w = (v - 0.0) / 1.32, h = (n - 0.14) / 1.2;
    aerisFace(u, w, h, 9, 0.23);
    if (h > 0.1 && dist() < 0.5) {
      // A hard brow drawn down to the nose, cheekbones, a bigger nose and chin.
      melt(aerisLimb(abs(u), w, h, 0.07, 0.215, 0.5, 0.38, 0.27, 0.34, 0.055, 0.05), 0.05, 9);
      melt(aerisLimb(abs(u), w, h, 0.26, -0.04, 0.4, 0.42, 0.08, 0.26, 0.07, 0.05), 0.08, 9);
      melt(aerisLimb(u, w, h, 0, 0.16, 0.5, 0, -0.1, 0.61, 0.05, 0.075), 0.05, 9);
      melt(aerisEgg(abs(u) - 0.08, w + 0.12, h - 0.53, 0.06, 0.05, 0.07), 0.03, 9);
      melt(aerisEgg(u, w + 0.53, h - 0.42, 0.2, 0.13, 0.12), 0.08, 9);
      melt(min(aerisLimb(abs(u), w, h, 0.05, -0.27, 0.5, 0.2, -0.28, 0.42, 0.045, 0.03), aerisLimb(abs(u), w, h, 0, -0.345, 0.5, 0.13, -0.335, 0.45, 0.05, 0.035)), 0.04, 9);
      if (material() === 9) {
        const a = abs(u) - 0.23, b = w - 0.09 - 0.14 * a;
        paint(disc(a, b, 0.13, 0.048), 11);
        paint(max(disc(a, b - 0.01, 0.15, 0.075), 0.012 - b), 10);
        paint(min(poly(abs(u), w, clovaMouth) - 0.012, line(u, w, -0.09, -0.38, -0.09, -0.44, 0.04), line(u, w, 0.07, -0.38, 0.08, -0.48, 0.035)), 10);
      }
      if (material() === 10 && w < -0.2) carve(max(abs(w + 0.305 - 0.3 * u * u) - 0.012, abs(u) - 0.25, 0.3 - h), 0.03, 10);
    }
  }
  if (v > -0.3) {
    if (v > 0.2) add(aerisEgg(x, v - 0.78, n - 0.2, 0.62, 0.36, 0.32), 8);
    for (const p of clovaSpikes) aerisLock(x, v, n, p, 8, 0.015, 40);
    add(aerisLen(x + 0.32, v - 1.08, n - 0.58) - 0.155, 12);
    add(aerisLen(x - 0.56, v - 1.0, n - 0.56) - 0.155, 13);
    add(aerisLen(x + 0.72, v - 0.52, n - 0.52) - 0.135, 14);
  }
  return dist();
}, { step: 0.78, defaults: { ink: '#3a2c36', eye: '#241c22' } });

// --- Creasi Workshop: Nemesis 00 ----------------------------------------------------------------------------
// A pilot in a helmet: a great curved visor marked 00 covers the eyes and arches over the nose, two round clamps
// hold it on each side, two hoses run in on one side and a microphone sits by the lips on the other.

const nemesisVisor = [-1, 0.14, 0, 0.14, 0.12, 0.11, 0.28, -0.03, 0.44, -0.16, 0.62, -0.22, 0.78, -0.2, 0.89, -0.06, 0.86, 0.48, 0.74, 0.82, 0.54, 0.95, 0, 1.0, -1, 1.0], nemesisWing = [0, 0.38, 0.12, 0.32, 0.26, 0.14, 0.5, -0.04, 0.68, -0.05];
const nemesisStrap = aerisCurve([0.76, -0.14, 0.3, 0.08, 0.7, -0.54, 0.42, 0.085, 0.42, -0.88, 0.5, 0.085, 0, -0.99, 0.54, 0.085]);
const nemesisHose = [[-0.4, -0.2, 0.56, 0.05, -0.52, -0.42, 0.66, 0.06, -0.74, -0.62, 0.56, 0.06, -0.96, -0.74, 0.3, 0.06], [-0.54, -0.2, 0.52, 0.05, -0.68, -0.36, 0.6, 0.06, -0.88, -0.52, 0.46, 0.06, -1.04, -0.62, 0.24, 0.06]].map((p) => aerisCurve(p));

model('7c58a1ef', 'Creasi Workshop', 'Nemesis 00', 'body shell visor num knob skin lip strap hose mic patch star seam', { seam: 'lip', num: 'shell', knob: 'shell', strap: 'shell', patch: 'body', mic: 'strap' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.88, 0.22, 1.1, 0.0, 0.2), 0);
  if (dist() > 1.0) return dist() - 0.85;
  add(aerisEgg(x, v - 0.24, n + 0.04, 0.94, 0.84, 0.62), 1);
  if (material() === 1 && dist() < 0.05 && v > 0.5) {
    // Rows of small holes over the crown.
    const p = (ax - 0.36) * 8, q = (n - 0.1) * 8; if (ax > 0.2 && ax < 0.62 && abs(n - 0.1) < 0.2) paint(aerisLen(p - round(p), q - round(q)) - 0.24, 4);
  }
  if (n < -0.15) return dist();
  if (v < 0.2) {
    // Mouth and chin.
    add(aerisEgg(x, v + 0.22, n - 0.12, 0.62, 0.68, 0.5), 5);
    melt(aerisEgg(x, v + 0.56, n - 0.3, 0.46, 0.34, 0.33), 0.15, 5);
    if (n > 0.2 && material() === 5) {
      melt(aerisLimb(x, v, n, 0, 0.1, 0.62, 0, -0.2, 0.72, 0.06, 0.08), 0.12, 5);
      melt(aerisEgg(ax - 0.1, v + 0.24, n - 0.65, 0.07, 0.055, 0.08), 0.04, 5);
      melt(aerisEgg(x, v + 0.8, n - 0.54, 0.18, 0.11, 0.12), 0.08, 5);
      melt(aerisEgg(x, v + 0.52, n - 0.62, 0.24, 0.14, 0.1), 0.1, 5);
      paint(max(min(disc(ax - 0.08, v + 0.47, 0.17, 0.06), disc(x, v + 0.565, 0.19, 0.08)), -0.66 - v), 6);
      paint(max(abs(v + 0.495 + 0.1 * ax * ax) - 0.019, ax - 0.25), 12);
    }
    aerisLock(ax, v, n, nemesisStrap, 7, 0);
    // Badge with a star on the shoulder, a clamp on the other.
    if (v < -0.4) {
      const p = x + 0.7, q = v + 0.82, a = atan2(p, q), t = abs(a / 1.2566 - round(a / 1.2566)) * 1.2566, r = aerisLen(p, q);
      add(smax(rect(p, q, 0.2, 0.17, 0.05), abs(n - 0.3 + 0.2 * p) - 0.1, 0.03), 10);
      if (r < 0.3) add(max(r * cos(t - 0.0) * 0.55 + r * sin(t) * 0.83 - 0.075, abs(n - 0.36 + 0.2 * p) - 0.09), 11);
      add(aerisEgg(x - 0.86, v + 0.72, n - 0.24, 0.13, 0.16, 0.13), 4);
    }
    if (x > 0.1) { add(aerisLimb(x, v, n, 0.64, -0.56, 0.52, 0.34, -0.74, 0.64, 0.075, 0.085), 9); if (material() === 9) { const g = (x - 0.3) * 9; if (dist() < 0.04) swell(0.014 * cos(g * 6.28)); } }
  }
  // Clamps.
  for (const b of [0.44, -0.06]) {
    const p = (ax - 0.93) * 0.8 - (n - 0.22) * 0.6, h = (n - 0.22) * 0.8 + (ax - 0.93) * 0.6, r = aerisLen(p, v - b);
    add(smax(r - 0.155, abs(h) - 0.12, 0.05), 4);
    if (material() === 4 && h > 0) carve(max(r - 0.1, abs(p + v - b) - 0.024, 0.05 - h), 0.02, 4);
  }
  const g = n - 0.72 + 0.46 * x * x + 0.16 * (v - 0.2) ** 2;
  add(max(smax(poly(ax, v, nemesisVisor) - 0.02, g, 0.07), -0.34 - g), 2);
  if (material() === 2 && dist() < 0.08) {
    raise(max(aerisStroke(ax, v, nemesisWing, 0.02), -g - 0.1), 0.022, 2, 0.03);
    raise(max(abs(rect(ax - 0.165, v - 0.69, 0.1, 0.15, 0.03)) - 0.036, -g - 0.1), 0.045, 3, 0.02);
  }
  if (x < 0) for (const c of nemesisHose) aerisLock(x, v, n, c, 8, 0);
  return dist();
}, { step: 0.7, defaults: {} });

// --- Creasi Workshop: TAS08 ---------------------------------------------------------------------------------
// A dead astronaut climbing out of the key: a skull in an open helmet marked 08, four glass canisters on the back,
// ear pods, bent arms with banded fingers at the front corners, punched plates round the foot.

const tasPlate = [-1, 0.36, 0.3, 0.38, 0.5, 0.54, 0.54, 0.78, 0.38, 0.95, -1, 0.98], tasSeam = [0.52, 0.66, 0.66, 0.62, 0.68, 0.42, 0.6, 0.26, 0.64, 0.06], tasGuard = [0, -0.62, 0.2, -0.58, 0.38, -0.44, 0.48, -0.42, 0.46, -0.6, 0.28, -0.78, 0, -0.84];
const tasTrim = aerisCurve([0.46, -0.9, 0.42, 0.03, 0.54, -0.64, 0.54, 0.035, 0.66, -0.36, 0.5, 0.035, 0.9, -0.22, 0.34, 0.035, 1.0, -0.26, 0.2, 0.03]);

model('cea9272f', 'Creasi Workshop', 'TAS08', 'body helm num skull void pod tank ring cuff finger chin line', { pod: 'helm', cuff: 'ring', line: 'cuff', chin: 'finger' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.8, 0.14, 0.86, -0.1, 0.12), 0);
  if (dist() > 1.1) return dist() - 0.95;
  if (dist() < 0.06 && z < 0.5 && (ax > 0.84 || y > 0.8)) {
    // Holes in the plates round the foot.
    const a = (ax > abs(y) ? y : x) * 5.4 + 0.5, b = z * 5.4; if (a > -0.6) paint(aerisLen(a - round(a), b - round(b)) - 0.22, 4);
  }
  melt(aerisEgg(ax - 0.62, v + 0.24, n - 0.0, 0.36, 0.42, 0.36), 0.08, 0);
  // Canisters: two on each side of the back.
  for (const [a, b, c, d, e, f, r] of [[0.34, 0.86, 0.0, 0.66, 1.2, -0.06, 0.18], [0.66, 0.42, -0.3, 1.04, 0.56, -0.38, 0.19]]) {
    const t = aerisCan(ax, v, n, a, b, c, d, e, f, r), q = aerisAt;
    add(q > 0.78 || q < 0.3 ? t - 0.02 : t, q > 0.78 || q < 0.3 ? 7 : 6);
  }
  // Helmet with its opening, and the skull looking out.
  add(aerisEgg(x, v - 0.24, n - 0.06, 0.8, 0.76, 0.66), 1);
  if (n > -0.1) {
    melt(smax(rect(ax, v + 0.12, 0.6, 0.52, 0.2), abs(n - 0.3) - 0.24, 0.08), 0.06, 1);
    if (n > 0) {
      const o = smax(disc(x, v + 0.12, 0.54, 0.56), v - 0.24, 0.1);
      carve(max(o, 0.12 - n), 0.03, 4);
      if (o < 0.15) {
        const u = x, w = v + 0.1;
        add(aerisEgg(u, w - 0.18, n - 0.28, 0.44, 0.42, 0.32), 3);
        melt(aerisEgg(ax - 0.27, w + 0.12, n - 0.36, 0.14, 0.12, 0.18), 0.06, 3);
        melt(box(u, w + 0.36, n - 0.36, 0.23, 0.16, 0.16, 0.1), 0.06, 3);
        if (n > 0.3) {
          carve(aerisEgg(ax - 0.2, w - 0.06, n - 0.62, 0.145, 0.13, 0.2), 0.03, 4);
          carve(max(poly(ax, w, [0, -0.06, 0.075, -0.2, 0.03, -0.23, 0, -0.19]), 0.3 - n), 0.02, 4);
          carve(max(min(abs(w + 0.36) - 0.016, max(abs(ax * 11 - round(ax * 11)) / 11 - 0.012, abs(w + 0.36) - 0.075)), ax - 0.22, 0.3 - n), 0.015, 4);
        }
      }
      // Plate with the number over the brow, seams either side of it.
      if (v > 0.25) {
        const p = poly(ax, v, tasPlate);
        if (material() === 1 && dist() < 0.06) { raise(p + 0.02, 0.05, 1, 0.03); sink(min(abs(p) - 0.02, aerisStroke(ax, v, tasSeam, 0.018)), 0.035, 7, 0.02); }
        const zero = abs(rect(x + 0.17, v - 0.67, 0.095, 0.15, 0.03)) - 0.03, eight = min(abs(rect(x - 0.17, v - 0.75, 0.085, 0.07, 0.02)) - 0.03, abs(rect(x - 0.17, v - 0.6, 0.095, 0.08, 0.02)) - 0.03);
        if (min(zero, eight) < 0.1) raise(min(zero, eight), 0.045, 2, 0.02);
      }
      if (v < -0.3) add(smax(poly(ax, v, tasGuard), abs(n - 0.42 + 0.3 * ax * ax) - 0.14, 0.04), 10);
    }
  }
  // Ear pods with three holes.
  const p = ax - 0.82, q = v - 0.2, h = n - 0.16;
  add(smax(aerisLen(q, h) - 0.24 + 0.1 * q, abs(p) - 0.15, 0.06), 5);
  if (material() === 5 && p > 0.05) paint(min(aerisLen(q - 0.08, h), aerisLen(q + 0.07, h - 0.08), aerisLen(q + 0.07, h + 0.08)) - 0.048, 4);
  if (v < 0.1 && ax > 0.4) {
    aerisLock(ax, v, n, tasTrim, 11, 0);
    // Arms reach out over the front corners.
    add(aerisLimb(ax, v, n, 0.88, -0.2, 0.2, 0.88, -0.46, 0.4, 0.16, 0.17), 0);
    const t = aerisCan(ax, v, n, 0.89, -0.42, 0.36, 0.8, -0.63, 0.48, 0.2, 0.05), g = aerisAt; add(t - 0.015 * cos(g * 20), 8);
    for (const a of [-0.13, 0, 0.13]) { const d = aerisLimb(ax, v, n, 0.79 + a, -0.63, 0.5 - 0.6 * abs(a), 0.78 + 1.1 * a, -0.98, 0.46 - 0.6 * abs(a), 0.072, 0.066), e = aerisAt; add(e > 0.42 && e < 0.68 ? d - 0.022 : d, e > 0.42 && e < 0.68 ? 8 : 9); }
  }
  return dist();
}, { step: 0.7, defaults: { void: '#1c1a1e', ring: '#28272b' } });

// --- Creasi Workshop: Nami ----------------------------------------------------------------------------------
// A small girl with enormous eyes, wrapped to the nose in a scarf, a shiba asleep on her head. One thick plait
// runs down the side of her loose hair, a hood lies round the face and ends in a curl.

const namiPlait = aerisCurve([0.2, 0.02, 1.22, 0.1, 0.52, -0.06, 1.22, 0.15, 0.84, -0.16, 1.02, 0.18, 1.0, -0.26, 0.76, 0.18, 1.03, -0.3, 0.48, 0.18, 1.02, -0.28, 0.24, 0.11]);
const namiHood = [[0.02, 0.62, 0.5, 0.07, 0.42, 0.5, 0.5, 0.1, 0.68, 0.18, 0.44, 0.11, 0.66, -0.18, 0.48, 0.1, 0.48, -0.42, 0.62, 0.075, 0.26, -0.42, 0.72, 0.075], [-0.06, 0.62, 0.5, 0.07, -0.44, 0.54, 0.48, 0.1, -0.72, 0.24, 0.42, 0.11, -0.82, -0.12, 0.42, 0.1, -0.92, -0.38, 0.4, 0.05]].map((p) => aerisCurve(p));
const namiFall = [[0.74, 0.34, 0.24, 0.12, 0.92, -0.1, 0.24, 0.17, 0.92, -0.54, 0.26, 0.16, 0.8, -0.88, 0.28, 0.12, 0.92, -1.0, 0.2, 0.06], [-0.78, 0.36, 0.16, 0.12, -0.96, -0.06, 0.16, 0.15, -0.98, -0.5, 0.14, 0.14, -0.94, -0.94, 0.12, 0.08]].map((p) => aerisCurve(p));

model('9332c35f', 'Creasi Workshop', 'Nami', 'body plait hood scarf tie skin eye ink white dog fluff nose', {}, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  // Loose hair: a smooth dome over the key.
  add(wedge(x, y, z, 0.86, 0.2, 0.9, -0.16, 0.2), 0);
  melt(aerisEgg(x, y - 0.3, z - 0.52, 0.94, 0.7, 0.74), 0.1, 0);
  if (dist() > 1.0) return dist() - 0.8;
  if (material() === 0 && dist() < 0.05) swell(0.014 * sin(atan2(x, z - 0.2) * 22));
  if (n > 0 && v < 0.8) {
    // Face: two huge eyes and a dot of a nose above the scarf.
    add(aerisEgg(x + 0.04, v - 0.06, n - 0.26, 0.7, 0.62, 0.46), 5);
    if (material() === 5) {
      melt(aerisEgg(x + 0.04, v + 0.12, n - 0.66, 0.2, 0.15, 0.12), 0.1, 5);
      const e = abs(x + 0.04) - 0.32, f = v - 0.07;
      paint(disc(e, f, 0.225, 0.235), 7);
      paint(disc(e - 0.0, f - 0.01, 0.19, 0.2), 8);
      paint(disc(e + 0.02, f, 0.15, 0.175), 6);
      paint(disc(e + 0.02, f, 0.075, 0.09), 7);
      paint(disc(x + 0.04 - (x + 0.04 > 0 ? 0.24 : -0.34), f - 0.09, 0.045, 0.045), 8);
      paint(aerisStroke(abs(x + 0.04), v, [0.14, 0.35, 0.3, 0.41, 0.5, 0.35], 0.034), 1);
    }
    for (const c of namiHood) aerisLock(x, v, n, c, 2, 0.012, 34);
  }
  if (n > -0.1) for (const c of namiFall) aerisLock(x, v, n, c, 0, 0.016, 34);
  if (v < 0 && n > -0.2) {
    // Scarf in three folds, tied in front; the coat falls away below it.
    for (const [b, c, r] of [[-0.42, 0.5, 0.12], [-0.58, 0.54, 0.13], [-0.74, 0.5, 0.12]]) { const d = aerisLen(n - c + 0.55 * x * x, v - b - 0.22 * x * x) * 0.85 - r; add(max(d, ax - 0.86) + 0.01 * cos(v * 60), 3); }
    add(smax(aerisEgg(x, v + 0.96, n - 0.2, 0.8, 0.26, 0.36), -z, 0.04) + (dist() < 0.3 ? 0.022 * sin(x * 24) : 0), 2);
    add(aerisLen(x + 0.12, (v + 0.44) * 0.8, n - 0.62) - 0.12 + 0.014 * cos(v * 50), 4);
  }
  if (z > 0.9) aerisCord(x, y, z, namiPlait, 1, 0.17, 0.06);
  else if (x > 0.5) aerisCord(x, y, z, namiPlait, 1, 0.17, 0.06);
  if (z > 1.0) {
    // The dog: head on its paws, eyes shut, body curled behind.
    add(aerisEgg(x - 0.28, y - 0.48, z - 1.4, 0.46, 0.36, 0.29), 9);
    melt(aerisEgg(x - 0.58, y - 0.34, z - 1.34, 0.24, 0.3, 0.25), 0.03, 9);
    const p = x + 0.32, Y = y - 0.24, H = z - 1.56, q = Y * 0.85 - H * 0.53, h = Y * 0.53 + H * 0.85;
    if (aerisNear(aerisLen(p, q, h) - 0.6)) {
      add(aerisEgg(p, q, h, 0.36, 0.29, 0.3), 9);
      const e = abs(p + 0.02) - 0.21, g = h - 0.27;
      add(max(aerisLimb(e, q - 0.05, g, 0, 0, -0.06, 0.05, 0.0, 0.18, 0.13, 0.02), 0.0 - q - 0.02), 9);
      if (material() === 9 && q < 0.08 && g > -0.02) paint(aerisLimb(e, 0, g, 0.0, 0, -0.02, 0.04, 0, 0.12, 0.06, 0.01), 10);
      melt(aerisEgg(p + 0.02, q + 0.2, h + 0.1, 0.17, 0.17, 0.13), 0.04, 9);
      if (q < 0 && dist() < 0.05) {
        // White cheeks and jaw, dark nose, closed eyes, pale spots for brows.
        paint(min(aerisEgg(p + 0.02, q + 0.24, h + 0.13, 0.21, 0.2, 0.13), aerisEgg(abs(p + 0.02) - 0.2, q + 0.16, h + 0.15, 0.14, 0.2, 0.12)), 10);
        paint(max(abs(aerisLen(abs(p + 0.02) - 0.17, h - 0.0) - 0.07) - 0.022, 0.0 - h), 11);
      }
      add(aerisEgg(p + 0.02, q + 0.37, h + 0.05, 0.065, 0.05, 0.045), 11);
    }
    for (const [a, b, c] of [[0.08, 0.02, 1.33], [0.5, 0.14, 1.36], [-0.52, 0.0, 1.29]]) add(aerisEgg(x - a, y - b, z - c, 0.12, 0.15, 0.1), 10);
  }
  return dist();
}, { step: 0.65, defaults: { ink: '#1e2238', white: '#f2f2f6', fluff: '#f4f0ec', nose: '#1f1c24' } });

// --- Creasi Workshop: Pelaga ---------------------------------------------------------------------------------------
// A girl wearing an octopus: its googly eyes stand on her crown, one arm frames her face round a little skull, the others
// curl down her side with their cups out, starfish and a white shell between them.

const pelagaLen = (a, b, c = 0) => sqrt(a * a + b * b + c * c);
/** A smooth curve through points x, v, n, radius; k pieces between two points. */
const pelagaCurve = (p, k = 3) => {
  const m = p.length / 4, q = [], s = [], at = (i, j) => p[clamp(i, 0, m - 1) * 4 + j];
  for (let i = 0; i < m - 1; i++) for (let u = 0; u < k; u++) { const t = u / k; q.push([0, 1, 2, 3].map((j) => { const a = at(i - 1, j), b = at(i, j), c = at(i + 1, j), d = at(i + 2, j); return j === 3 ? lerp(b, c, t) : b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); })); }
  q.push(p.slice(-4));
  const mid = [0, 1, 2].map((j) => { const l = q.map((e) => e[j]); return (max(...l) + min(...l)) / 2; });
  let r = 0, far = 0; for (const e of q) r = max(r, pelagaLen(e[0] - mid[0], e[1] - mid[1], e[2] - mid[2]) + e[3]);
  // Each piece: start, direction, one over its length squared, radius and its change, way so far, length, one over its flat length.
  for (let i = 1; i < q.length; i++) { const [a, b, c, e] = q[i - 1], x = q[i][0] - a, y = q[i][1] - b, z = q[i][2] - c, l = pelagaLen(x, y, z); s.push(a, b, c, x, y, z, 1 / (l * l), e, q[i][3] - e, far, l, 1 / (pelagaLen(x, y) + 1e-6)); far += l; }
  return { s: Float64Array.from(s), x: mid[0], y: mid[1], z: mid[2], r, q };
};
let pelagaFar = 0, pelagaLat = 0;
const pelagaPath = (x, y, z, { s }) => {
  let best = 9, at = 0, on = 0;
  for (let i = 0; i < s.length; i += 12) {
    const px = x - s[i], py = y - s[i + 1], pz = z - s[i + 2], a = s[i + 3], b = s[i + 4], c = s[i + 5];
    let t = (px * a + py * b + pz * c) * s[i + 6]; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const u = px - a * t, v = py - b * t, w = pz - c * t, d = sqrt(u * u + v * v + w * w) - s[i + 7] - s[i + 8] * t;
    if (d < best) { best = d; at = i; on = t; }
  }
  pelagaFar = s[at + 9] + s[at + 10] * on; pelagaLat = ((x - s[at]) * s[at + 4] - (y - s[at + 1]) * s[at + 3]) * s[at + 11];
  return best;
};
/** True when a curve is too far away to matter here; a far one only counts as its ball. */
const pelagaSkip = (x, v, n, c, m) => { const g = pelagaLen(x - c.x, v - c.y, n - c.z) - c.r; if (g > dist()) return true; if (g > 0.12) { add(g, m); return true; } return false; };
/** An arm or a lock of hair: grooves run along it. */
const pelagaLock = (x, v, n, c, m, deep = 0, fine = 40) => { if (pelagaSkip(x, v, n, c, m)) return; const d = pelagaPath(x, v, n, c); add(d < 0.06 && deep ? d + deep * cos(pelagaLat * fine) : d, m); };
/** A plait. */
const pelagaCord = (x, v, n, c, m, pitch = 0.13, deep = 0.045) => { if (pelagaSkip(x, v, n, c, m)) return; const d = pelagaPath(x, v, n, c); if (d > 0.08) return add(d, m); const f = (pelagaFar + 0.8 * abs(pelagaLat)) / pitch, g = 2 * abs(f - floor(f) - 0.5); add(d + deep * g * g, m); };
/** Places for cups along a curve, a step apart, pushed to one side of it. */
const pelagaRow = (c, step, side, r) => {
  const out = []; let left = step * 0.5;
  for (let i = 1; i < c.q.length; i++) { const a = c.q[i - 1], b = c.q[i], l = pelagaLen(b[0] - a[0], b[1] - a[1], b[2] - a[2]), f = pelagaLen(b[0] - a[0], b[1] - a[1]) + 1e-6; while (left < l) { const t = left / l, R = lerp(a[3], b[3], t); out.push([lerp(a[0], b[0], t) + side * R * 0.7 * (b[1] - a[1]) / f, lerp(a[1], b[1], t) - side * R * 0.7 * (b[0] - a[0]) / f, lerp(a[2], b[2], t) + R * 0.72, r * (0.6 + 4 * R)]); left += step; } left -= l; }
  return out;
};
const pelagaCups = (x, v, n, row, m, hole) => { for (const [a, b, c, r] of row) { const p = x - a, q = v - b, h = n - c, d = pelagaLen(p, q, h); if (d - r > dist()) continue; add(d - r, m); if (hole !== undefined && d < r + 0.05) paint(max(p * p + q * q - r * r * 0.22, -h), hole); } };
/** Five arms round a boss, seen flat. */
const pelagaStar = (p, q, r, turn) => { let a = atan2(p, q) + turn; const s = (2 * PI) / 5; a -= s * round(a / s); const l = hypot(p, q), u = l * cos(a), w = abs(l * sin(a)); return (w * 0.94 + (u - r) * 0.34); };

const pelagaFrame = pelagaCurve([0.12, 0.72, 0.56, 0.2, -0.3, 0.86, 0.44, 0.2, -0.76, 0.62, 0.42, 0.18, -0.84, 0.24, 0.5, 0.16, -0.66, -0.08, 0.6, 0.13, -0.5, -0.26, 0.64, 0.08]);
const pelagaBrow = pelagaCurve([0.08, 0.72, 0.62, 0.18, -0.06, 0.52, 0.72, 0.13, -0.22, 0.32, 0.72, 0.07]);
const pelagaArms = [
  [-0.4, 1.0, 0.12, 0.12, -0.86, 0.86, 0.12, 0.15, -1.04, 0.44, 0.18, 0.15, -1.03, 0.04, 0.26, 0.14, -0.96, -0.34, 0.36, 0.13, -0.7, -0.42, 0.5, 0.11, -0.62, -0.2, 0.54, 0.08],
  [-0.52, 0.04, 0.58, 0.1, -0.44, -0.26, 0.68, 0.12, -0.42, -0.58, 0.64, 0.13, -0.56, -0.9, 0.54, 0.12, -0.8, -0.98, 0.46, 0.1, -0.9, -0.76, 0.42, 0.07],
].map((p) => pelagaCurve(p));
const pelagaRows = [pelagaRow(pelagaArms[0], 0.155, 1, 0.062), pelagaRow(pelagaArms[1], 0.145, -1, 0.066)];
const pelagaHair = [[0.56, 0.8, 0.22, 0.14, 0.86, 0.5, 0.2, 0.17, 0.93, 0.1, 0.24, 0.15, 0.84, -0.28, 0.3, 0.14, 0.94, -0.6, 0.26, 0.09, 1.04, -0.62, 0.2, 0.03], [0.74, 0.84, -0.06, 0.16, 1.0, 0.4, -0.06, 0.16, 1.02, -0.1, 0.0, 0.15, 0.92, -0.56, 0.12, 0.12, 0.84, -0.86, 0.24, 0.1, 0.96, -1.0, 0.24, 0.03]].map((p) => pelagaCurve(p));

model('146d0c04', 'Creasi Workshop', 'Pelaga', 'body arm cup skin brow ink white star core hair base lip', { arm: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.18, 1.05, 0.0, 0.18), 10);
  if (dist() < 0.05) swell(0.016 * sin((x + y) * 26));
  add(egg(x - 0.2, v - 0.24, n + 0.08, 0.86, 0.78, 0.5), 9);
  if (dist() > 1.0) return dist() - 0.85;
  if (material() === 9 && dist() < 0.05) swell(0.025 * sin(x * 24 + 3 * sin(v * 7)));
  // The octopus lies over her crown.
  melt(egg(x + 0.16, v - 0.68, n - 0.12, 0.66, 0.42, 0.46), 0.05, 0);
  if (n > -0.1) {
    const k = 1.24, u = (x - 0.15) / k, w = (v + 0.1) / k, h = (n - 0.06) / k, a = abs(u);
    const f = egg(u, w - 0.12, h - 0.04, 0.5, 0.56, 0.42) * k;
    add(f, 3);
    if (f < 0.4) {
      melt(egg(u, w + 0.3, h - 0.12, 0.35, 0.33, 0.33) * k, 0.24, 3);
      if (h > 0.2) {
        carve(egg(a - 0.25, w - 0.12, h - 0.58, 0.17, 0.09, 0.13) * k, 0.08, 3);
        melt(limb(u, w, h, 0, 0.1, 0.43, 0, -0.08, 0.5, 0.03, 0.055) * k, 0.1, 3);
        melt(egg(u, w + 0.31, h - 0.43, 0.13, 0.075, 0.08) * k, 0.06, 3);
        if (material() === 3) {
          // Heavy lids with a wing, turquoise brows, a small full mouth.
          const e = a - 0.25, g = w - 0.11 - 0.12 * e;
          paint(disc(e, g, 0.14, 0.085), 6);
          paint(disc(e + 0.015 * (u < 0 ? 1 : -1), g, 0.06, 0.085), 5);
          paint(max(disc(e - 0.015, g - 0.008, 0.18, 0.115), 0.045 - g + 0.5 * max(0, e - 0.05) ** 1.5), 5);
          paint(min(line(a, w, 0.13, 0.26, 0.25, 0.32, 0.042), line(a, w, 0.25, 0.32, 0.39, 0.3, 0.03)), 4);
          paint(min(max(disc(a - 0.045, w + 0.27, 0.085, 0.04), a - 0.13), disc(u, w + 0.335, 0.095, 0.05)), 11);
        }
      }
    }
  }
  for (const c of pelagaHair) pelagaLock(x, v, n, c, 9, 0.028, 34);
  if (x < 0.5) {
    for (let i = 0; i < 2; i++) { pelagaLock(x, v, n, pelagaArms[i], 1); pelagaCups(x, v, n, pelagaRows[i], 2, 5); }
    pelagaLock(x, v, n, pelagaFrame, 0); pelagaLock(x, v, n, pelagaBrow, 0);
    if (n > 0.2) {
      // The skull sits in a cup of its own.
      const p = x + 0.48, q = v - 0.4, d = hypot(p, q);
      add(smax(d - 0.27, abs(n - 0.56) - 0.12, 0.08), 1);
      add(min(egg(p, q - 0.03, n - 0.68, 0.18, 0.17, 0.15), box(p + 0.01, q + 0.14, n - 0.7, 0.09, 0.07, 0.08, 0.04)), 6);
      if (material() === 6 && d < 0.3) { paint(hypot(abs(p) - 0.075, (q + 0.01) * 1.1) - 0.052, 5); paint(hypot(p, q + 0.085) - 0.022, 5); paint(max(abs(every(p, 3, 0.05)) - 0.01, abs(q + 0.17) - 0.03), 5); }
      for (const [a, b, c, r, t] of [[-0.92, 0.16, 0.62, 0.26, 0.3], [-0.6, -0.6, 0.8, 0.29, -0.2]]) {
        const g = hypot(x - a, v - b); if (g > 0.4) continue;
        add(smax(pelagaStar(x - a, v - b, r, t), abs(n - c + 0.25 * g) - 0.06, 0.05), 7);
        if (material() === 7) paint(g - 0.075, 8);
      }
      // A white shell, wound up like a rose.
      const i = x + 0.16, j = v + 0.8, l = hypot(i, j);
      add(egg(i, j, n - 0.62, 0.17, 0.16, 0.14), 6);
      if (material() === 6 && l < 0.2 && v < -0.5) swell(-0.03 * smooth(0.3, 1, sin(l * 60 - atan2(j, i))));
    }
  }
  // Its eyes, squinting past each other.
  if (v > 0.4) for (const [a, b, c, i, j] of [[-0.02, 1.0, 0.44, 0.1, 0.06], [0.34, 0.86, 0.56, 0.1, 0.0]]) { const d = ball(x - a, v - b, n - c, 0.235); if (d > dist()) continue; add(d, 6); paint(hypot(x - a - i, v - b - j, n - c - 0.2) - 0.095, 5); }
  return dist();
}, { step: 0.75, defaults: { ink: '#1c181e', white: '#f6f1e8' } });

// --- Creasi Workshop: Pirapus --------------------------------------------------------------------------------------
// An old sea captain grown half into an octopus: a scowling wrinkled face, a beard of arms and open pipes, a red coral on
// one cheek, and a blue hat with a notch in its peak, piped in orange.

const pirapusHat = [-0.92, 0.0, -0.94, 0.34, -0.66, 0.68, -0.26, 1.14, -0.12, 0.9, 0.14, 1.12, 0.6, 0.74, 0.92, 0.3, 0.9, -0.04];
const pirapusTrim = [-0.95, 0.3, 0.22, 0.06, -0.66, 0.68, 0.36, 0.06, -0.26, 1.14, 0.46, 0.065, -0.12, 0.9, 0.52, 0.055, 0.14, 1.12, 0.46, 0.065, 0.6, 0.74, 0.38, 0.06, 0.94, 0.28, 0.22, 0.06];
const pirapusBand = [-0.86, -0.06, 0.34, 0.07, -0.56, 0.18, 0.58, 0.07, -0.1, 0.32, 0.7, 0.075, 0.36, 0.24, 0.64, 0.085, 0.72, 0.02, 0.46, 0.09, 0.88, -0.14, 0.32, 0.08];
const pirapusSwirl = [-0.05, 0.7, -0.05, 0.58, -0.16, 0.54, -0.27, 0.62, -0.27, 0.74, -0.12, 0.82, 0.12, 0.82, 0.24, 0.75, 0.32, 0.79, 0.44, 0.7, 0.54, 0.62];
const pirapusBeard = [
  [-0.12, -0.34, 0.74, 0.2, -0.16, -0.62, 0.74, 0.19, -0.02, -0.9, 0.62, 0.16, 0.22, -1.02, 0.52, 0.1], [-0.32, -0.42, 0.66, 0.15, -0.5, -0.68, 0.62, 0.15, -0.42, -0.94, 0.52, 0.13, -0.22, -1.04, 0.48, 0.08],
  [0.1, -0.36, 0.68, 0.16, 0.34, -0.56, 0.66, 0.15, 0.4, -0.84, 0.54, 0.13, 0.62, -1.02, 0.42, 0.08], [-0.84, -0.12, 0.2, 0.14, -0.98, -0.36, 0.24, 0.18, -0.98, -0.66, 0.26, 0.2, -0.84, -0.96, 0.32, 0.17, -0.6, -1.0, 0.42, 0.1],
  [-0.74, -0.42, 0.44, 0.1, -0.82, -0.56, 0.48, 0.14, -0.78, -0.72, 0.48, 0.15, -0.64, -0.86, 0.5, 0.1], [0.72, -0.1, 0.26, 0.17, 0.96, -0.42, 0.2, 0.18, 0.98, -0.8, 0.22, 0.16, 0.84, -1.02, 0.28, 0.1],
].map((p) => pelagaCurve(p));
const pirapusCurl = pelagaCurve([0.84, -0.2, 0.36, 0.08, 1.0, -0.06, 0.34, 0.1, 1.06, 0.22, 0.28, 0.1, 0.94, 0.4, 0.3, 0.05]);

const pirapusStroke = (x, v) => { let d = 9; for (let i = 2; i < pirapusSwirl.length; i += 2) d = min(d, line(x, v, pirapusSwirl[i - 2], pirapusSwirl[i - 1], pirapusSwirl[i], pirapusSwirl[i + 1], 0.046)); return d; };

model('83a2ed26', 'Creasi Workshop', 'Pirapus', 'body face hat trim band swirl star coral eye white hole', { face: 'body', star: 'trim', coral: 'band' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.2, 1.05, 0.12, 0.2), v - 0.4, 0.2), v > 0.1 && y > -0.2 ? 2 : 0);
  if (dist() > 1.0) return dist() - 0.85;
  // Hat: a bowl over the skull with a tall flap in front.
  add(smax(egg(x, v - 0.36, n - 0.02, 0.92, 0.62, 0.62), 0.1 - 0.4 * x * x - v, 0.06), 2);
  if (n > -0.3) {
    const h = 0.56 - 0.42 * x * x - 0.12 * max(0, v - 0.5);
    add(smax(max(poly(x, v, pirapusHat), 0.36 - 0.52 * x * x - v), abs(n - h) - 0.1, 0.05) * 0.9, 2);
    if (material() === 2 && dist() < 0.05) {
      swell(0.05 * (noise(x * 11, v * 11, n * 11, 3) - 0.5) * smooth(0.3, 0.6, abs(x - 0.06)));
      raise(pirapusStroke(x, v), 0.05, 5, 0.02);
    }
    if (abs(poly(x, v, pirapusHat)) < dist() + 0.1) add(tube(x, v, n, pirapusTrim) + 0.012 * sin((x + v) * 60), 3);
    const g = hypot(x + 0.84, v - 0.36);
    if (g < 0.4) add(smax(pelagaStar(x + 0.84, v - 0.36, 0.25, 0.3), abs(n - 0.4 + 0.2 * g) - 0.07, 0.05), 6);
  }
  if (n > 0 && v < 0.5) {
    // The face: brow bent low, bags under sunken eyes, a nose as broad as a wedge.
    const f = x + 0.08, a = abs(f);
    add(egg(f, v + 0.02, n - 0.29, 0.8, 0.52, 0.5), 1);
    melt(limb(a, v, n, 0.06, 0.08, 0.76, 0.52, 0.24, 0.6, 0.085, 0.1), 0.06, 1);
    carve(egg(a - 0.34, v - 0.02, n - 0.8, 0.2, 0.11, 0.16), 0.05, 1);
    add(egg(a - 0.34, v - 0.01, n - 0.6, 0.15, 0.1, 0.09), 9);
    if (material() === 9) { paint(hypot(f + (f < 0 ? 0.37 : -0.31), v + 0.0) - 0.07, 8); paint(0.045 + 0.3 * (a - 0.34) - v, 1); paint(v + 0.055, 1); }
    melt(ring((a - 0.34) * 0.8, (v + 0.02) * 1.2, n - 0.6, 0.17, 0.04), 0.05, 1);
    melt(tube(f, v, n, [0, 0.14, 0.76, 0.08, -0.03, -0.1, 0.92, 0.11, -0.03, -0.27, 0.97, 0.15]), 0.08, 1);
    melt(egg(a - 0.16, v + 0.28, n - 0.84, 0.14, 0.12, 0.13), 0.06, 1);
    if (material() === 1 && dist() < 0.04) swell(0.014 * sin(v * 46 + 5 * sin(f * 5)) * smooth(0.06, 0.2, a));
  }
  if (abs(v - 0.1) < dist() + 0.36) add(tube(x, v, n, pirapusBand) + 0.014 * sin((x - v) * 50), 4);
  for (const c of pirapusBeard) { if (pelagaSkip(x, v, n, c, 0)) continue; const d = pelagaPath(x, v, n, c); add(d < 0.06 ? d + 0.014 * sin(pelagaFar * 44) : d, 0); }
  pelagaLock(x, v, n, pirapusCurl, 3);
  if (n > 0.2 && v < 0) {
    // Two open pipes and the coral.
    for (const [a, b, c, r] of [[-0.64, -0.52, 0.72, 0.14], [0.22, -0.6, 0.84, 0.13]]) { const d = hypot(x - a, v - b); add(smax(d - r, abs(n - c + 0.06) - 0.12, 0.05), 0); paint(max(d - r * 0.62, c - 0.04 - n), 10); carve(max(d - r * 0.55, c - 0.06 - n), 0.02, 10); }
    const b = ball(x - 0.68, v + 0.36, n - 0.56, 0.28);
    add(b < 0.06 ? b + 0.022 * sin(atan2(v + 0.36, x - 0.68) * 14) + 0.02 * sin(hypot(x - 0.68, v + 0.36) * 40) : b, 7);
    if (material() === 7) sink(line(x, v, 0.64, -0.42, 0.8, -0.32, 0.03), 0.06, 10, 0.02);
    add(limb(x, v, n, 0.7, -0.62, 0.5, 0.74, -0.86, 0.5, 0.13, 0.15), 1);
  }
  return dist();
}, { step: 0.72, defaults: { eye: '#1c181c', white: '#f0e4d0', hole: '#5a2a1c', swirl: '#98a0a8' } });

// --- Creasi Workshop: Sparate --------------------------------------------------------------------------------------
// The skull of a pirate, scowling: crosses for eyes, a turned-down mouth over a big chin, orange plaits on both sides, a red
// headscarf and a tall black hat with skull and crossbones.

const sparateHat = [-1.12, 0.28, -0.98, 0.52, -0.6, 0.84, -0.2, 1.12, 0.12, 1.2, 0.42, 1.12, 0.72, 0.84, 0.98, 0.54, 1.12, 0.3, 0.7, 0.42, 0, 0.5, -0.7, 0.42];
const sparateTrim = [-1.12, 0.3, 0.1, 0.07, -0.96, 0.54, 0.22, 0.07, -0.58, 0.86, 0.4, 0.07, -0.2, 1.13, 0.46, 0.07, 0.12, 1.21, 0.46, 0.07, 0.42, 1.13, 0.44, 0.07, 0.72, 0.86, 0.34, 0.07, 0.98, 0.54, 0.2, 0.07, 1.12, 0.32, 0.1, 0.07];
const sparatePlaits = [
  [-0.56, 0.22, 0.6, 0.08, -0.64, -0.12, 0.62, 0.11, -0.62, -0.48, 0.6, 0.11, -0.8, -0.86, 0.5, 0.1, -0.92, -0.98, 0.46, 0.05], [-0.5, 0.0, 0.66, 0.05, -0.47, -0.34, 0.68, 0.085, -0.46, -0.7, 0.62, 0.09, -0.6, -0.98, 0.52, 0.06],
  [0.6, 0.24, 0.52, 0.08, 0.74, -0.1, 0.46, 0.13, 0.8, -0.5, 0.42, 0.13, 0.76, -0.84, 0.42, 0.09], [0.52, 0.1, 0.62, 0.05, 0.56, -0.28, 0.62, 0.09, 0.6, -0.62, 0.56, 0.1, 0.5, -0.94, 0.52, 0.07],
].map((p) => pelagaCurve(p));
const sparateLocks = [[-0.6, 0.3, 0.44, 0.08, -0.84, 0.14, 0.4, 0.13, -1.04, 0.1, 0.3, 0.08, -1.16, 0.18, 0.24, 0.01], [-0.62, 0.2, 0.46, 0.1, -0.84, -0.08, 0.42, 0.15, -1.02, -0.2, 0.32, 0.1, -1.18, -0.16, 0.24, 0.01], [-0.62, 0.1, 0.46, 0.1, -0.8, -0.28, 0.44, 0.15, -0.98, -0.52, 0.36, 0.1, -1.12, -0.56, 0.3, 0.01]].map((p) => pelagaCurve(p));
const sparateDark = pelagaCurve([0.6, -0.16, 0.6, 0.06, 0.68, -0.46, 0.6, 0.07, 0.74, -0.72, 0.56, 0.05]);

model('354fc9c', 'Creasi Workshop', 'Sparate', 'body bone hat trim scarf hair dark cross emblem hook bead', { emblem: 'bone', cross: 'bone', hook: 'bone', trim: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.16, 1.05, 0.1, 0.18), v - 0.42, 0.2), 0);
  if (dist() > 1.0) return dist() - 0.85;
  if (material() === 0 && dist() < 0.05) swell(0.016 * sin((x * 0.6 + z) * 18));
  // Hat: a crown, and the front of the brim standing up as one tall flap.
  add(smax(egg(x, v - 0.42, n - 0.06, 0.8, 0.62, 0.5), 0.3 - v, 0.06), 2);
  if (v > 0) {
    const h = 0.52 - 0.32 * x * x + 0.05 * sin(x * 9);
    add(smax(poly(x, v, sparateHat) - 0.02, abs(n - h) - 0.09, 0.05) * 0.9, 2);
    if (abs(poly(x, v, sparateHat)) < dist() + 0.1) add(tube(x, v, n, sparateTrim), 3);
    if (n > 0.3 && ax < 0.5) {
      // Skull and crossbones.
      const q = v - 0.82;
      add(min(limb(ax, q, n, 0, 0, 0.6, 0.23, 0.17, 0.58, 0.042), limb(ax, q, n, 0, 0, 0.6, 0.23, -0.17, 0.58, 0.042), hypot(ax - 0.24, abs(q) - 0.2, n - 0.58) - 0.058, hypot(ax - 0.27, abs(q) - 0.14, n - 0.58) - 0.055), 8);
      add(min(egg(x, q - 0.03, n - 0.62, 0.15, 0.13, 0.1), box(x, q + 0.1, n - 0.63, 0.085, 0.07, 0.07, 0.03)), 8);
      if (material() === 8 && ax < 0.13) { paint(poly(ax, q, [0.02, -0.02, 0.05, -0.05, 0.12, -0.01, 0.1, 0.05]) - 0.008, 6); paint(hypot(x, q + 0.06) - 0.018, 6); }
    }
    // Headscarf in folds.
    const e = tube(ax, v, n, [0, 0.4, 0.68, 0.12, 0.42, 0.32, 0.58, 0.12, 0.74, 0.18, 0.34, 0.1]);
    add(e < 0.06 ? e + 0.016 * sin((v + 0.3 * x * x) * 44 + 2 * sin(x * 4)) : e, 4);
  }
  for (const c of sparateLocks) pelagaLock(x, v, n, c, 5, 0.025, 38);
  if (n > 0 && v < 0.5) {
    // The skull.
    add(egg(x, v - 0.08, n - 0.26, 0.54, 0.48, 0.46), 1);
    melt(limb(ax, v, n, 0.24, -0.17, 0.66, 0.5, -0.06, 0.44, 0.09, 0.075), 0.06, 1);
    melt(limb(ax, v, n, 0.5, -0.1, 0.36, 0.36, -0.6, 0.46, 0.06, 0.09), 0.05, 1);
    melt(box(x, v + 0.44, n - 0.5, 0.27, 0.26, 0.24, 0.14), 0.05, 1);
    melt(egg(x, v + 0.68, n - 0.56, 0.32, 0.17, 0.24), 0.08, 1);
    melt(limb(ax, v, n, 0.04, 0.05, 0.8, 0.42, 0.2, 0.62, 0.07, 0.075), 0.05, 1);
    carve(egg(ax - 0.4, v + 0.34, n - 0.62, 0.075, 0.19, 0.16), 0.05, 6);
    carve(egg(ax - 0.25, v - 0.03, n - 0.76, 0.155, 0.11, 0.17), 0.03, 6);
    if (material() === 6 && v > -0.12) { const p = abs(ax - 0.25), q = abs(v - 0.03); add(max(abs(p - q) * 0.7 - 0.02, hypot(p, q) - 0.085, abs(n - 0.62) - 0.03), 7); }
    // A blunt nose, then lips of bone drawn down at the corners.
    melt(tube(x, v, n, [0, 0.08, 0.74, 0.05, 0, -0.08, 0.86, 0.075, 0, -0.17, 0.88, 0.09]), 0.05, 1);
    carve(egg(ax - 0.05, v + 0.235, n - 0.88, 0.03, 0.04, 0.05), 0.02, 6);
    if (material() === 1 && v < -0.24 && v > -0.72) {
      const m = v + 0.38 + 1.5 * x * x;
      sink(max(abs(m) - 0.02, ax - 0.25), 0.06, 6, 0.02);
      sink(max(abs(every(x, 5, 0.105)) - 0.014, abs(m) - 0.12, ax - 0.25), 0.03, 1, 0.03);
      sink(max(abs(v + 0.62 + 0.9 * x * x) - 0.012, ax - 0.16), 0.04, 1, 0.03);
    }
  }
  for (const c of sparatePlaits) pelagaCord(x, v, n, c, 5, 0.12, 0.05);
  if (n > 0 && v < 0) {
    pelagaCord(x, v, n, sparateDark, 6, 0.1, 0.03);
    add(limb(x, v, n, 0.86, -0.72, 0.46, 0.88, -0.86, 0.44, 0.12, 0.12), 10);
    add(limb(x, v, n, -0.83, -0.86, 0.5, -0.87, -0.92, 0.48, 0.115, 0.11), 4);
    // Knotted cloth and a white hook at the collar.
    add(egg(x - 0.16, v + 0.96, n - 0.4, 0.42, 0.16, 0.24), 4);
    add(tube(x, v, n, [-0.26, -0.98, 0.56, 0.06, -0.1, -0.88, 0.66, 0.075, 0.12, -0.9, 0.68, 0.075, 0.28, -0.82, 0.66, 0.07, 0.36, -0.9, 0.62, 0.06]), 9);
  }
  return dist();
}, { step: 0.72, defaults: { dark: '#2c1c1c', bead: '#eca03c', scarf: '#c02430' } });

// --- Creasi Workshop: Spedo ----------------------------------------------------------------------------------------
// A stubby space van seen from its side: a big fan in a ring, a square window, glowing gills, a wind-blown roof, a horn of an
// exhaust standing up behind, and on its nose two lamps, number plate 46 and a scaly bumper between fat wheels.

const spedoRoof = [-1.3, 1.3, -0.5, 1.3, -0.34, 1.2, -0.2, 1.22, 0.04, 1.14, 0.2, 1.0, 0.36, 1.18, 0.62, 1.2, 0.9, 1.34, 0.9, 1.9, -1.3, 1.9];

const spedoHose = [-0.62, 0.7, 0.72, 0.05, -0.5, 0.86, 0.5, 0.06, -0.38, 0.95, 0.3, 0.06, -0.26, 0.98, 0.2, 0.06];
const spedoGill = [-0.1, 0.52, 0.12, 0.52, 0.4, 0.74, 0.34, 0.82, 0.08, 0.72];

/** f runs to the nose, s out of the side that carries the fan. The cabin leans back on its wheels, a little turned, so F, T and H are its own axes. */
const spedoVan = (f, s, z, F, T, H) => {
  const as = abs(s), aT = abs(T), near = (d) => d < dist();
  // Undertray and flanks.
  add(box(f, s, z - 0.12, 0.99, 0.94, 0.13, 0.08), 0);
  add(box(f + 0.06, s, z - 0.4, 0.8, 0.7, 0.32, 0.12), 3);
  // Wheels: one flat on the side at the back, two broad ones that face forward.
  const b = hypot(f + 0.76, z - 0.38);
  add(smax(b - 0.26, abs(as - 0.82) - 0.16, 0.07), 2);
  add(hypot(b - 0.21, as - 0.96) - 0.065, 2); add(egg(f + 0.76, z - 0.38, as - 0.94, 0.17, 0.17, 0.1), 0);
  const c = hypot(as - 0.66, z - 0.4);
  add(smax(c - 0.35 - 0.015 * sin(f * 30), abs(f - 0.72) - 0.34, 0.08), 4);
  if (f > 0.7 && c < 0.5) { add(hypot(c - 0.29, f - 1.05) - 0.07, 5); carve(max(c - 0.24, 0.86 - f), 0.03, 2); add(max(c - 0.09, abs(f - 0.93) - 0.07), 4); if (c < 0.2) add(hypot(c - 0.14, f - 0.88) - 0.035, 4); }
  if (f > 0.3) { const g = box(f - 0.74, s, z - 0.38, 0.28, 0.4, 0.32, 0.08); add(g < 0.08 ? g - 0.09 * (scales(s, z, 0.2, 0.17) - 0.6) : g, 4); }
  // Hose and label along the sill.
  if (near(box(f + 0.3, as - 0.86, z - 0.44, 0.4, 0.2, 0.4))) add(tube(f, as, z, spedoHose), 6);
  add(box(f + 0.02, as - 0.92, z - 0.2, 0.2, 0.1, 0.1, 0.04), 6);
  add(box(f + 0.06, as - 0.84, z - 0.38, 0.1, 0.08, 0.1, 0.03), 2);
  // The cabin: a barrel lying across, with a nose in front.
  const far = max(T, 0.32 - T);
  add(smax(hypot(F + 0.18, H - 1.0) - 0.6, far - 0.7, 0.16), 0);
  melt(box(F - 0.42, T, H - 0.92, 0.44, 0.62, 0.36, 0.24), 0.1, 0);
  add(box(F - 0.44, T, H - 0.64, 0.46, 0.68, 0.1, 0.1), 5);
  // Roof, its edge hanging in waves with a strap below.
  const e = smax(smin(hypot(F + 0.12, H - 0.98) - 0.67, box(F - 0.32, T, H - 1.1, 0.46, 0.9, 0.3, 0.2), 0.12), far - 0.76, 0.14), r = poly(F, H, spedoRoof);
  add(max(e, r) * 0.9, 1);
  add(max(e - 0.02, abs(r) - 0.035) * 0.9, 2);
  if (T > 0.4 && dist() < 0.45) {
    if (material() === 0) paint(max(hypot(F + 0.18, H - 0.98) - 0.56, 0.58 - aT), 3);
    // Fan, window, and the gills that let the fire out.
    const q = hypot(F + 0.4, H - 0.88), t = atan2(F + 0.4, H - 0.88), w = rect(F - 0.16, H - 1.0, 0.19, 0.2, 0.08);
    paint(max(poly(F, H, spedoGill), -w, 0.6 - aT), 3);
    if (material() === 3) paint(max(abs(hypot(F + 0.18, H - 0.98) - 0.47) - 0.05, H - 0.9 + F), 5);
    add(box(F + 0.02, aT - 0.74, H - 1.26, 0.1, 0.06, 0.075, 0.03), 2);
    add(smax(w, aT - 0.81, 0.04), 6);
    add(smax(w + 0.065, aT - 0.85, 0.03) + 0.03 * smooth(0.035, 0, min(abs(F - 0.16), abs(H - 1.0))), 2);
    add(max(q - 0.32, aT - 0.7), 3);
    if (material() === 3 && q < 0.34) paint(-sin(t * 9 + q * 4) - 0.1, 7);
    add(egg(F + 0.4, H - 0.88, aT - 0.8, 0.09, 0.09, 0.07), 2);
    add(hypot(q - 0.36, aT - 0.8) - 0.075, 2);
  }
  if (F > 0.4 && dist() < 0.5) {
    // Plate, bolted on, and the lamps above it.
    add(box(F - 0.92, T, H - 0.9, 0.08, 0.46, 0.17, 0.06), 8);
    if (material() === 8) paint(max(hypot(aT - 0.38, abs(H - 0.9) - 0.08) - 0.022, 0.9 - F), 2);
    const l = hypot(aT - 0.36, H - 1.24);
    add(smax(l - 0.17, abs(F - 0.8) - 0.12, 0.05), 2); add(hypot(l - 0.115, F - 0.92) - 0.055, 2); if (material() === 2) paint(max(l - 0.085, 0.82 - F), 9);
  }
  // The horn at the back, and the lamp in front of it.
  add(ball(f + 0.98, s - 0.3, z - 0.98, 0.17), 9);
  if (!near(box(f + 0.72, s + 0.1, z - 1.24, 0.44, 0.5, 0.74))) return;
  add(limb(f, s, z, -0.74, -0.16, 0.7, -0.74, -0.18, 1.4, 0.22, 0.18), 3);
  const p = f + 0.68, o = s + 0.14, k = z - 1.6;
  add(egg(p, o, k, 0.42, 0.36, 0.3), 4);
  add(hypot(max(0, hypot(p * 0.9, o) - 0.3), k + 0.14 - 0.08 * sin(p * 6)) - 0.07, 4);
  carve(egg(p, o - 0.2, k - 0.22, 0.2, 0.1, 0.1), 0.05, 2);
  
};

model('3f20a1de', 'Creasi Workshop', 'Spedo', 'body roof trim fire tire rust frame blade plate lamp', { trim: 'tire', blade: 'trim', frame: 'plate', plate: 'roof', rust: 'body' }, (x, y, z) => {
  const Z = z - 0.6, s = Z * 0.44 - y * 0.9;
  begin();
  spedoVan(x, -y, z, x * 0.91 + s * 0.42 - 0.08, s * 0.91 - x * 0.42, Z * 0.9 + y * 0.44 + 0.6);
  return max(dist(), -z);
}, { step: 0.8 });

// --- Creasi Workshop: The Cats -------------------------------------------------------------------------------------
// A heap of cats on one key: a startled pink one with a bell, a lilac one goggling over its shoulder, a grumpy dark one in
// front of them, and two more squeezed in behind.

/** A cat's face looking along n: k its size, h how far its cheeks stand out. Eyes are balls, so they goggle. */
const thecatsEar = (p, q, h, a, b, r, m, inner) => { add(egg(p - a, q - b, h, r, r * 1.05, r * 0.7), m); paint(max(hypot(p - a, q - b + r * 0.2) - r * 0.55, -h), inner); };
/** Tufts: short thick locks that hang down. */
const thecatsFur = (p, q, k, deep) => { const i = floor(q * k), a = p * k * 1.3 + 0.5 * (i & 1), f = a - floor(a) - 0.5, g = q * k - i; return deep * (1 - g) * (1 - 4 * f * f); };
const thecatsPaw = (x, y, z, a, b, r) => { const p = x - a, q = y - b; if (hypot(p, q, z - r) > dist() + 0.3) return; add(min(ball(p, q - r * 0.6, z - r, r), ball(abs(p) - r * 0.7, q, z - r * 0.9, r * 0.8), ball(p, q + r * 0.25, z - r * 0.8, r * 0.75)), 7); };

model('260d64ab', 'Creasi Workshop', 'The Cats', 'body lilac dark muzzle nose white pupil paw collar back lid', { back: 'lilac', paw: 'white', collar: 'dark', lid: 'dark' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const far = box(x, y, z - 0.75, 1.06, 1.06, 0.8, 0.5);
  if (far > 0.4) return far - 0.22;
  begin();
  // Bodies.
  add(egg(x + 0.52, y + 0.12, z - 0.5, 0.46, 0.62, 0.62), 0);
  if (material() === 0 && dist() < 0.06) swell(thecatsFur(x + 0.3 * y, z, 6, 0.06));
  add(egg(x - 0.46, y + 0.02, z - 0.6, 0.5, 0.56, 0.7), 1);
  add(egg(x - 0.16, y - 0.56, z - 0.82, 0.56, 0.42, 0.7), 9);
  if (material() === 9 && dist() < 0.1) swell(0.09 * abs(sin(x * 7 + z * 3)) * abs(sin(z * 7 - x * 2)));
  add(egg(x - 0.84, y + 0.16, z - 0.42, 0.33, 0.46, 0.5), 0);
  add(egg(x - 0.12, y + 0.5, z - 0.38, 0.56, 0.52, 0.42), 2);
  // The pink one: a broad head, cheeks like two pillows.
  let p = x + 0.42, q = v - 0.44, h = n - 0.36;
  if (hypot(p, q, h) - 0.7 < dist()) {
    const e = egg(p, q, h, 0.54, 0.46, 0.43);
    add(e < 0.08 ? e - thecatsFur(q, abs(p), 5, 0.07) * smooth(0.36, 0.5, abs(p)) : e, 0);
    thecatsEar(abs(p), q, h, 0.3, 0.4, 0.12, 0, 0);
    if (h > 0) {
      melt(egg(abs(p) - 0.14, q + 0.13, h - 0.3, 0.24, 0.16, 0.18), 0.04, 3);
      melt(egg(p, q + 0.24, h - 0.24, 0.24, 0.12, 0.18), 0.04, 3);
      if (material() === 3) sink(min(line(p, q, 0, -0.04, 0, -0.16, 0.012), line(abs(p), q, 0, -0.16, 0.07, -0.2, 0.014)), 0.04, 6, 0.02);
      add(egg(p, q - 0.03, h - 0.45, 0.085, 0.055, 0.06), 6);
      for (const a of [-0.15, 0.15]) { add(ball(p - a, q - 0.19, h - 0.34, 0.125), 5); paint(hypot(p - a - 0.05, q - 0.22) - 0.034, 6); }
    }
  }
  // Collar and bell.
  add(tube(x, v, n, [-0.96, 0.02, 0.34, 0.035, -0.72, -0.1, 0.62, 0.035, -0.4, -0.14, 0.68, 0.035]), 8);
  add(ball(x + 0.38, v + 0.13, n - 0.72, 0.095), 8);
  // The lilac one, turned to the right.
  p = (x - 0.42) * 0.9 - (n - 0.3) * 0.44; q = v - 0.28; h = (n - 0.3) * 0.9 + (x - 0.42) * 0.44;
  if (hypot(p, q, h) - 0.72 < dist()) {
    const e = egg(p, q, h, 0.44, 0.46, 0.42);
    add(e < 0.08 ? e - thecatsFur(p, q, 6, 0.075) * smooth(0.02, -0.12, q) : e, 1);
    thecatsEar(p, q, h - 0.1, -0.36, 0.14, 0.13, 1, 2);
    add(min(limb(p, q, h, -0.02, 0.42, 0.1, 0.1, 0.56, 0.08, 0.1, 0.02), limb(p, q, h, 0.14, 0.36, 0.1, 0.26, 0.46, 0.08, 0.09, 0.02)), 1);
    if (h > 0) {
      melt(egg(abs(p - 0.08) - 0.1, q + 0.18, h - 0.32, 0.19, 0.2, 0.16), 0.04, 3);
      if (material() === 3) sink(line(p, q, 0.08, -0.04, 0.08, -0.3, 0.014), 0.05, 1, 0.02);
      add(egg(p - 0.08, q - 0.02, h - 0.46, 0.07, 0.07, 0.06), 4);
      for (const [a, b, r] of [[-0.12, 0.1, 0.165], [0.25, 0.2, 0.15]]) { add(ball(p - a, q - b, h - 0.3, r), 5); paint(hypot(p - a - 0.01, q - b) - 0.028, 4); }
    }
  }
  // One more pink face squeezed out at the side.
  add(ball(x - 0.96, y + 0.36, z - 0.92, 0.2), 0); add(ball(x - 1.03, y + 0.5, z - 0.95, 0.085), 5); add(ball(x - 1.09, y + 0.48, z - 0.8, 0.075), 3);
  // The dark one: ears flat, lids at a slant.
  p = (x - 0.05) / 1.1; q = (v + 0.4) / 1.1; h = (n - 0.5) / 1.1;
  if (hypot(p, q, h) - 0.7 < dist()) {
    add(egg(p, q, h, 0.5, 0.4, 0.36), 2);
    add(egg(p, q - 0.19, h - 0.08, 0.38, 0.2, 0.3), 10);
    for (const a of [-1, 1]) add(limb(p, q, h, a * 0.22, 0.24, 0.16, a * 0.42, 0.28, 0.2, 0.11, 0.05), 10);
    if (h > 0) {
      melt(egg(abs(p) - 0.12, q + 0.14, h - 0.26, 0.22, 0.14, 0.16), 0.03, 3);
      melt(egg(p, q + 0.24, h - 0.2, 0.2, 0.1, 0.16), 0.03, 3);
      if (material() === 3) { if (dist() < 0.05) swell(0.012 * sin(atan2(p, q - 0.1) * 26)); sink(min(line(p, q, 0, -0.06, 0, -0.16, 0.012), line(abs(p), q, 0, -0.16, 0.08, -0.2, 0.014)), 0.04, 2, 0.02); }
      const a = abs(p) - 0.2, b = q - 0.08;
      if (abs(a) < 0.25 && abs(b) < 0.2) {
        const d = max(disc(a, b, 0.18, 0.135), b - 0.035 - 0.5 * a);
        raise(d - 0.045, 0.03, 6, 0.02); raise(d, 0.05, 5, 0.02); if (material() === 5) paint(hypot(a + 0.02, b + 0.03) - 0.024, 4);
      }
      add(egg(p, q + 0.05, h - 0.45, 0.085, 0.065, 0.07), 4);
    }
  }
  for (const [a, b, r] of [[-1.0, -0.36, 0.08], [-0.78, -0.66, 0.085], [-0.42, -0.88, 0.085], [0.1, -1.04, 0.09], [0.86, -0.68, 0.075]]) thecatsPaw(x, y, z, a, b, r);
  return max(dist(), -z);
}, { step: 0.7, defaults: { white: '#f6f3ee', pupil: '#3a2450', nose: '#f07884' } });

// --- D.Slime: Abaddon ----------------------------------------------------------------------------------------------
// A chubby little devil of a pig, sitting down with all four trotters towards you: stub horns, small wings behind the
// shoulders, a tuft of spikes on the crown, a big flat snout and a belly button shaped like another one.

const abaddonWing = [0.62, 0.44, 0.6, 0.72, 0.78, 0.8, 0.9, 0.92, 1.11, 0.94, 1.04, 0.82, 1.1, 0.68, 0.98, 0.6, 0.98, 0.4, 0.82, 0.3];

model('c3536878', 'D.Slime', 'Abaddon', 'body horn wing snout nostril hoof eye spike crest', { wing: 'horn', hoof: 'horn', nostril: 'snout', spike: 'snout', crest: 'spike' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Haunches, belly, and a head as wide as both.
  add(box(x, y - 0.08, z - 0.36, 0.9, 0.84, 0.4, 0.34), 0);
  melt(egg(x, y + 0.42, z - 0.4, 0.56, 0.6, 0.42), 0.08, 0);
  melt(egg(x, v - 0.28, n - 0.06, 0.84, 0.72, 0.74), 0.06, 0);
  melt(egg(ax - 0.3, v + 0.1, n - 0.42, 0.44, 0.36, 0.36), 0.16, 0);
  // Legs stretched forward, a cleft hoof on each.
  melt(limb(ax, y, z, 0.76, 0.1, 0.42, 0.75, -0.86, 0.27, 0.32, 0.23), 0.07, 0);
  add(egg(abs(ax - 0.75) - 0.075, y + 0.95, z - 0.43, 0.1, 0.13, 0.1), 5);
  if (y < 0) {
    melt(limb(ax, v, n, 0.7, -0.4, 0.3, 0.38, -0.62, 0.64, 0.17, 0.12), 0.04, 0);
    add(egg(abs(ax - 0.33) - 0.055, v + 0.64, n - 0.72, 0.075, 0.1, 0.09), 5);
    if (z < 0.7 && z > 0.1) {
      raise(disc(x, z - 0.42, 0.13, 0.1), 0.045, 3, 0.02);
      if (material() === 3) sink(disc(ax - 0.05, z - 0.42, 0.022, 0.055), 0.05, 4, 0.02);
    }
  }
  if (n > 0.2) {
    add(egg(ax - 0.45, v - 0.1, n - 0.68, 0.08, 0.105, 0.075), 6);
    // Snout: a flat plate, wider below, with a rolled edge and two slanted nostrils.
    const s = disc(x, v + 0.02, 0.28 - 0.1 * (v + 0.02), 0.24), h = n - 0.93;
    add(smax(s, abs(h + 0.08) - 0.13, 0.06), 3);
    if (material() === 3) {
      carve(max(s + 0.06, 0.03 - h), 0.03, 3);
      carve(max(line(ax, v, 0.055, 0.03, 0.1, -0.09, 0.034), -0.03 - h), 0.02, 4);
    }
  }
  // Horns in a ring of skin.
  melt(limb(ax, v, n, 0.42, 0.56, 0.44, 0.43, 0.62, 0.58, 0.22, 0.2), 0.05, 0);
  add(limb(ax, v, n, 0.42, 0.6, 0.6, 0.47, 0.98, 0.8, 0.175, 0.035), 1);
  // Spikes from the crown down the back.
  for (const [a, c, h, m] of [[0.3, 1.52, 0.24, 7], [0.5, 1.44, 0.26, 8], [0.7, 1.28, 0.24, 7]]) add(limb(x, y, z, 0, a, c, 0, a + 0.05, c + h, 0.11, 0.02), m);
  add(smax(poly(ax, v, abaddonWing) - 0.02, abs(n + 0.12 + 0.2 * (ax - 0.7)) - 0.075, 0.05), 2);
  if (material() === 2 && dist() < 0.05) sink(min(line(ax, v, 0.74, 0.5, 1.1, 0.92, 0.012), line(ax, v, 0.76, 0.46, 1.06, 0.7, 0.012)), 0.03, 2, 0.02);
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- D.Slime: Pixel --------------------------------------------------------------------------------------------------
// A puppy whose long ears are the two halves of a game pad, cross and stick on one, buttons and stick on the other. It
// sits with its tongue out and a second pad in its paws.

model('804e186', 'D.Slime', 'Pixel', 'body left right muzzle nose cross button ring ring2 foot pad toy tongue', { right: 'left', cross: 'nose', button: 'nose', ring2: 'ring', foot: 'body', toy: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(box(x, y - 0.06, z - 0.4, 0.88, 0.9, 0.44, 0.24), n - 0.42, 0.12), 0);
  add(box(x, v - 0.3 + 0.12 * x * x, n + 0.02, 0.5, 0.68, 0.56, 0.24), 0);
  const e = ax - 0.69 + 0.08 * (v - 0.3);
  add(box(e, v - 0.22, n - 0.06, 0.345 - 0.05 * v, 0.78, 0.56, 0.26), x < 0 ? 1 : 2);
  if (n > 0) {
    add(box(x, v + 0.18, n - 0.5, 0.46, 0.43, 0.38, 0.27), 3);
    add(egg(ax - 0.14, v - 0.62, n - 0.53, 0.08, 0.085, 0.07), 4);
    if (material() === 3) sink(line(x, v, 0, -0.2, 0, -0.62, 0.012), 0.04, 3, 0.03);
    add(smax(egg(x, v + 0.05, n - 0.86, 0.24, 0.18, 0.13), v + 0.01, 0.06), 4);
    // The controls.
    if (x < 0) raise(min(rect(x + 0.7, v - 0.2, 0.19, 0.068, 0.02), rect(x + 0.7, v - 0.2, 0.068, 0.19, 0.02)), 0.08, 5);
    else raise(min(hypot(x - 0.7, abs(v - 0.21) - 0.15), hypot(abs(x - 0.7) - 0.15, v - 0.21)) - 0.073, 0.08, 6);
    const r = hypot(ax - 0.71, v + 0.26);
    raise(r - 0.165, 0.05, x < 0 ? 7 : 8);
    raise(r - 0.1, 0.06, 4);
    // Belly, arms and the pad they hold.
    add(egg(x, v + 0.8, n - 0.18, 0.38, 0.42, 0.34), 3);
    add(egg(x + 0.16, v + 0.62, n - 0.62, 0.13, 0.16, 0.07), 12);
    add(limb(ax, v, n, 0.44, -0.62, 0.34, 0.33, -0.92, 0.48, 0.13, 0.12), 0);
    add(min(box(x, v + 0.95, n - 0.5, 0.26, 0.1, 0.09, 0.07), egg(ax - 0.22, v + 1.0, n - 0.5, 0.1, 0.13, 0.09)), 11);
    if (material() === 11) { sink(disc(ax - 0.13, v + 0.95, 0.05), 0.03, 11, 0.02); }
    // Soles with their pads.
    add(egg(ax - 0.75, v + 0.84, n - 0.38, 0.23, 0.22, 0.16), 9);
    raise(disc(ax - 0.75, v + 0.94, 0.12, 0.085), 0.04, 10);
    raise(min(hypot(ax - 0.75, v + 0.75), hypot(abs(ax - 0.75) - 0.13, v + 0.79)) - 0.056, 0.05, 10);
  }
  return dist();
}, { step: 0.7, defaults: { nose: '#1a181c' } });

// --- D.Slime: Kami ---------------------------------------------------------------------------------------------------
// A cat as round as a bun, tucked up in a woven basket with the blanket folded over its edge; it looks sideways and
// keeps both paws on the rim. One wears a beret and a bow, the other is painted with glowing signs.

const kamiRow = 0.19, kamiLong = 0.5;

const kamiCat = (beret) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.07, n = Z * C - y * S - 0.09;
  begin();
  // The basket: thick strands laid like bricks.
  add(box(x, y, z - 0.34, 0.9, 0.9, 0.38, 0.16), 10);
  if (dist() < 0.08) {
    const u = ax > abs(y) ? y : x, k = floor(z / kamiRow), f = z / kamiRow - k - 0.5, c = u / kamiLong + 0.5 * (k & 1), g = c - floor(c) - 0.5;
    swell(0.08 * (1 - (2 * f) ** 4) * (1 - (2 * g) ** 8) - 0.03);
  }
  // The blanket, then the cat.
  add(box(x, y, z - 0.74, 1.0, 0.99, 0.18, 0.3 - 0.12), 9);
  if (dist() < 0.05) swell(0.014 * sin(x * 5 + y * 3 + z * 14));
  add(box(x, y - 0.04, z - 0.96, 0.76, 0.76, 0.5, 0.42), 0);
  melt(egg(x, y - 0.06, z - 0.98, 0.7, 0.7, 0.62), 0.12, 0);
  pointEar(ax, y, z, 0.54, 0.5, 1.32, 0.29, 0.36, 0.22, 0, 1);
  if (n > 0) {
    for (const a of [-0.32, 0.34]) {
      const p = x - a, q = v + 0.04 - 0.1 * p, d = disc(p, q + 0.25 * p * p, 0.225, 0.14);
      raise(d, 0.035, 2, 0.02);
      paint(d + 0.042, 3);
      raise(disc(p - 0.11, q, 0.09, 0.1), 0.05, 4, 0.02);
      paint(hypot(p - 0.13, q - 0.04) - 0.025, 3);
    }
    raise(max(abs(hypot(x - 0.02, v + 0.18) - 0.085) - 0.022, v + 0.18), 0.04, 5, 0.015);
    raise(disc(ax - 0.62, v + 0.2, 0.1, 0.09), 0.03, 6);
    const p = ax - 0.68, q = v + 0.5, h = n - 0.68;
    add(min(egg(p, q, h, 0.13, 0.11, 0.12), ball(abs(p) - 0.09, q + 0.03, h - 0.02, 0.085), ball(p, q - 0.09, h, 0.09)), 7);
    if (beret) {
      const b = v + 0.54, w = 0.075 + 0.02 * cos(ax * 40);
      add(box(x, b, n - 0.82, 0.22, w, 0.07, 0.05), 8);
      add(box(x, b, n - 0.86, 0.06, 0.07, 0.07, 0.04), 8);
    } else add(egg(x - 0.06, v + 0.52, n - 0.8, 0.12, 0.125, 0.1), 8);
  }
  if (beret) {
    // A pleated beret, set at the back and a little to one side.
    const a = x - 0.12, b = v - 0.7, c = n - 0.54, t = atan2(a, b - 0.12), r = hypot(a, b - 0.12);
    add(egg(a, b, c, 0.47, 0.44, 0.32) + 0.03 * abs(sin(t * 4)) * smooth(0.05, 0.3, r), 11);
    add(ball(a, b - 0.12, c - 0.31, 0.08), 2);
  }
  return dist();
};

model('d1bef01e', 'D.Slime', 'Kami', 'body ear line white pupil smile blush paw bow blanket basket beret', { ear: 'body', pupil: 'line', smile: 'line', blush: 'ear', beret: 'body' }, kamiCat(true), {
  step: 0.7, defaults: { line: '#1b191d', white: '#f4f1ec' }, shapes: { painted: { map: kamiCat(false), of: (name) => name === 'Mictlan' } },
});

// --- D.Slime: One Pieces’s serial --------------------------------------------------------------------------------------
// Three brothers, each bursting out of his own key: Sabo in a top hat with goggles, one gloved claw raised; Ace under a
// cowboy hat with two smiling badges, two fingers up; Luffy half black haired and scowling, half white haired and grinning.

/** A tongue of flame every so often: the block all three stand in. */
const onepieceBlock = (x, y, z, n) => {
  add(wedge(x, y, z, 0.86, 0.14, 1.0, 0.22, 0.16), 0);
  if (dist() < 0.14) { const a = atan2(y, x), t = sin(a * 9 + 3 * sin(z * 4 + a * 2)) * 0.5 + 0.5; swell(0.09 * t * t * smooth(0.05, 0.5, z) - 0.02); }
};
/** A fist k wide: p right, q up, h out of the knuckles. */
const onepieceFist = (p, q, h, k, m) => {
  const b = box(p, q, h + 0.05 * k, 0.52 * k, 0.44 * k, 0.42 * k, 0.24 * k);
  add(b, m);
  if (b > 0.3) return;
  add(limb(every(p, 4, 0.27 * k), q, h, 0, 0.3 * k, 0.26 * k, 0, -0.24 * k, 0.38 * k, 0.145 * k, 0.13 * k), m);
  add(limb(p, q, h, -0.52 * k, -0.16 * k, 0.16 * k, 0.02 * k, -0.42 * k, 0.42 * k, 0.14 * k, 0.13 * k), m);
};
const onepieceHex = [-0.2, 0.02, -0.12, 0.17, 0.12, 0.17, 0.2, 0.02, 0.12, -0.14, -0.12, -0.14];
const onepieceBlond = [-0.26, 0.32, 0.58, 0.09, -0.36, 0.2, 0.62, 0.11, -0.4, -0.08, 0.56, 0.1, -0.3, -0.3, 0.52, 0.04];

const onepieceSabo = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  onepieceBlock(x, y, z, n);
  if (dist() > 1.1) return dist() - 0.95;
  for (const [a, c, h, b, e] of [[-0.8, 0.1, 0.2, -1.0, 0.62], [-0.62, 0.4, 0.1, -0.78, 0.92], [0.86, 0.3, 0.1, 1.06, 0.98], [0.6, 0.7, -0.05, 0.86, 1.22]]) melt(limb(x, v, n, a, c, h, b, e, h + 0.12, 0.22, 0.02) - 0.02 * sin(v * 16 + a * 9), 0.1, 0);
  // Head, turned a little to his left.
  add(smax(egg(x - 0.12, v + 0.02, n - 0.34, 0.5, 0.54, 0.46), v - 0.38, 0.05), 1);
  if (n > 0.3) {
    melt(limb(x, v, n, 0.24, 0.12, 0.76, 0.27, -0.06, 0.84, 0.04, 0.065), 0.06, 1);
    for (const [a, c] of [[-0.09, 0.1], [0.46, 0.13]]) { const d = hypot(x - a, v - c); if (material() === 1) { paint(d - 0.135, 11); paint(d - 0.085, 12); } }
    if (material() === 1) paint(line(x, v, 0.14, -0.27, 0.34, -0.25, 0.022), 12);
    add(tube(x, v, n, onepieceBlond) - 0.012 * sin(x * 50), 4);
    // Cravat.
    add(smax(poly(x, v, [-0.16, -0.5, 0.06, -0.5, 0.36, -0.66, 0.34, -0.78, 0.0, -0.66, -0.12, -1.0, -0.32, -0.92]) - 0.03, abs(n - 0.42) - 0.12, 0.05), 10);
  }
  // Top hat: the brim dips over the brow and curls up at both ends.
  const e = x - 0.12, w = v - 0.44 - 0.24 * e * e - 0.1 * e + 0.3 * (n - 0.3);
  add(smax(disc(e, n - 0.16, 1.02, 0.78), abs(w) - 0.05, 0.05), 2);
  const c = disc(e, n - 0.14, 0.57 + 0.12 * (v - 0.4), 0.45 + 0.06 * (v - 0.4));
  add(smax(c, max(0.4 - v, v - 1.13 + 0.1 * (n - 0.2)), 0.06), 2);
  if (n > 0.2 && v > 0.55) {
    raise(max(abs(v - 0.84 - 0.1 * e) - 0.05, abs(e) - 0.7), 0.05, 6);
    for (const a of [-0.28, 0.28]) {
      const d = poly((e - a) * 0.92, v - 0.84 - 0.1 * e, onepieceHex);
      raise(d - 0.05, 0.1, 6);
      raise(d + 0.02, 0.05, 7, 0.05);
    }
  }
  // The claw, and a fist round a length of pipe.
  if (x > 0.2) {
    add(limb(x, v, n, 1.0, -0.8, 0.2, 0.86, -0.5, 0.6, 0.2, 0.22), 3);
    melt(egg(x - 0.84, v + 0.42, n - 0.68, 0.32, 0.26, 0.2), 0.05, 3);
    for (const [a, b] of [[0.58, 0.0], [0.73, 0.06], [0.88, 0.02], [1.02, -0.08]]) add(tube(x, v, n, [a, b - 0.32, 0.7, 0.09, a - 0.01, b, 0.75, 0.085, a - 0.01, b - 0.04, 0.9, 0.08, a, b - 0.14, 0.93, 0.065]), 3);
    add(tube(x, v, n, [0.62, -0.52, 0.72, 0.11, 0.47, -0.4, 0.86, 0.09, 0.5, -0.3, 0.98, 0.065]), 3);
  } else {
    onepieceFist(x + 0.68, v + 0.2, n - 0.56, 0.44, 3);
    add(limb(x, v, n, -0.72, -0.36, 0.6, -0.86, -0.78, 0.5, 0.09, 0.19), 6);
  }
  return dist();
};

const onepieceCurl = [-0.36, 0.34, 0.62, 0.1, -0.62, 0.3, 0.6, 0.15, -0.76, 0.02, 0.56, 0.17, -0.7, -0.26, 0.56, 0.15, -0.46, -0.3, 0.64, 0.05];

const onepieceAce = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  onepieceBlock(x, y, z, n);
  if (dist() > 1.1) return dist() - 0.95;
  add(smax(egg(x - 0.12, v + 0.14, n - 0.36, 0.52, 0.56, 0.46), v - 0.32, 0.05), 1);
  if (n > 0.2) {
    melt(limb(x, v, n, 0.24, 0.0, 0.78, 0.29, -0.2, 0.86, 0.04, 0.07), 0.06, 1);
    if (material() === 1) {
      for (const [a, c] of [[-0.12, 0.02], [0.48, 0.05]]) { const d = hypot(x - a, v - c); paint(d - 0.12, 11); paint(d - 0.085, 12); }
      paint(max(abs(hypot(x - 0.24, v + 0.26) - 0.2) - 0.022, v + 0.34), 12);
    }
    // Hair: a thick ringlet on one cheek, a loose lock on the other.
    const c = tube(x, v, n, onepieceCurl);
    add(c - 0.02 * sin(atan2(v, x + 0.42) * 12), 4);
    add(tube(x, v, n, [0.54, 0.34, 0.6, 0.09, 0.7, 0.1, 0.58, 0.1, 0.66, -0.2, 0.56, 0.02]), 4);
  }
  // The hat: brim low over the brow and swept up high on both sides.
  const e = x - 0.12, w = v - 0.32 - 0.46 * e * e - 0.04 * e + 0.25 * (n - 0.4);
  add(smax(disc(e + 0.06, n - 0.18, 0.98, 0.76), abs(w) - 0.055, 0.05) * 0.9, 2);
  const c = disc(e, n - 0.06, 0.62 - 0.12 * (v - 0.4), 0.56 - 0.1 * (v - 0.4));
  add(smax(c, max(0.3 - v, v - 1.14 + 0.22 * e * e - 0.12 * smooth(0, 0.35, abs(e))), 0.14), 2);
  if (n > 0.2 && v > 0.3) {
    for (const [a, b, h] of [[-0.24, 0.66, 0.54], [0.44, 0.7, 0.54]]) {
      const p = x - a, q = v - b, d = hypot(p, q), g = n - h;
      add(smax(d - 0.215, abs(g) - 0.1, 0.05), 7);
      if (material() === 7 && g > 0) { raise(abs(d - 0.18) - 0.03, 0.03, 7, 0.02); paint(max(d - 0.14, q + 0.02 - 0.3 * abs(p)), 11); paint(line(abs(p), q, 0.05, 0.05, 0.1, 0.08, 0.026), 12); }
    }
    add(min(ball(x - 0.1, v - 0.6, n - 0.6, 0.12), ball(x + 0.5, v - 0.62, n - 0.4, 0.1), ball(x - 0.7, v - 0.68, n - 0.42, 0.1)), 8);
  }
  // One fist low in front with a green band, the other hand high beside the hat.
  if (x < 0.4) {
    add(limb(x, v, n, -0.82, -0.36, 0.3, -0.5, -0.72, 0.5, 0.17, 0.2), 1);
    const t = (x + 0.66) * 0.62 - (v + 0.55) * 0.7;
    if (material() === 1 && v < -0.3 && x < -0.42) { const b = abs(t - 0.02) - 0.13; paint(b, 9); }
    onepieceFist(x + 0.34, v + 0.84, n - 0.56, 0.52, 1);
  }
  if (x > 0.5) {
    const c = (n - 0.3 - 0.4 * (v + 0.8)) * 0.93, d = hypot(x - 1.0, c);
    add(limb(x, v, n, 1.0, -0.8, 0.3, 1.0, -0.06, 0.6, 0.15, 0.13), 1);
    add(smax(d - 0.195, abs(v + 0.36) - 0.075, 0.03), sin(atan2(x - 1.0, c) * 6) > 0 ? 8 : 11);
    add(smax(d - 0.195, abs(v + 0.56) - 0.095, 0.03), 7);
    add(egg(x - 0.98, v - 0.04, n - 0.68, 0.21, 0.22, 0.17), 1);
    add(limb(x, v, n, 0.88, 0.12, 0.72, 0.8, 0.7, 0.8, 0.08, 0.065), 1);
    add(limb(x, v, n, 1.0, 0.14, 0.72, 0.97, 0.74, 0.76, 0.08, 0.065), 1);
    add(tube(x, v, n, [1.1, 0.08, 0.66, 0.075, 1.12, 0.3, 0.72, 0.075, 1.1, 0.14, 0.86, 0.065]), 1);
    add(limb(x, v, n, 0.82, -0.04, 0.76, 1.02, 0.08, 0.88, 0.075, 0.065), 1);
  }
  // Fire licking up behind the raised hand.
  for (const [a, c, h, b, e2] of [[0.8, 0.3, 0.1, 0.72, 1.12], [0.98, 0.1, 0.14, 1.12, 0.7], [-0.78, 0.3, 0.0, -0.96, 0.6]]) melt(limb(x, v, n, a, c, h, b, e2, h + 0.1, 0.2, 0.02) - 0.02 * sin(v * 16 + a * 9), 0.06, 0);
  return dist();
};

const onepieceSpikes = [[-0.62, 0.3, 0.44, 0.14, -0.84, 0.44, 0.38, 0.17, -0.98, 0.36, 0.28, 0.02], [-0.56, 0.42, 0.5, 0.15, -0.74, 0.74, 0.42, 0.2, -0.8, 0.98, 0.26, 0.03], [-0.38, 0.44, 0.56, 0.15, -0.52, 0.8, 0.48, 0.21, -0.52, 1.1, 0.28, 0.03], [-0.18, 0.42, 0.6, 0.14, -0.28, 0.82, 0.5, 0.21, -0.2, 1.13, 0.3, 0.03], [0.0, 0.5, 0.56, 0.12, -0.08, 0.86, 0.46, 0.18, 0.06, 1.16, 0.3, 0.03], [-0.68, 0.12, 0.36, 0.12, -0.86, -0.04, 0.34, 0.14, -0.96, -0.24, 0.26, 0.02]].map((p) => pelagaCurve(p));
const onepieceSwirls = [[0.26, 0.86, 0.46, 0.3, 0], [0.66, 0.66, 0.4, 0.32, 0.4], [0.3, 0.42, 0.6, 0.26, 0.7], [0.58, 0.92, 0.2, 0.24, 0.2], [0.78, 0.4, 0.22, 0.24, 0.5], [0.62, 0.24, 0.5, 0.25, 0.1]];

const onepieceLuffy = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.16, 1.0, 0.22, 0.16), x < 0 ? 0 : 5);
  if (dist() > 1.1) return dist() - 0.95;
  if (dist() < 0.06) swell(0.03 * sin(x * 9 + z * 6 + 2 * sin(y * 5)));
  add(egg(x + 0.12, v + 0.16, n - 0.32, 0.6, 0.62, 0.48), 1);
  if (n > 0.3) {
    // Scowl on one side, a round merry eye on the other, one wide grin.
    melt(limb(x, v, n, -0.1, -0.12, 0.76, -0.1, -0.28, 0.84, 0.03, 0.055), 0.05, 1);
    melt(limb(x, v, n, -0.2, 0.06, 0.78, -0.56, 0.24, 0.6, 0.07, 0.09), 0.08, 1);
    if (material() === 1) {
      const a = x + 0.4, b = v + 0.04;
      paint(poly(x, v, [-0.16, -0.06, -0.3, 0.05, -0.5, 0.16, -0.72, 0.24, -0.66, 0.08, -0.76, 0.0, -0.64, -0.08, -0.68, -0.22, -0.5, -0.2, -0.3, -0.18]), 4);
      paint(max(hypot(a, b + 0.02) - 0.115, b - 0.05 + 0.5 * a), 11);
      paint(max(hypot(a - 0.02, b + 0.02) - 0.055, b - 0.05 + 0.5 * a), 12);
      paint(hypot(x - 0.22, v + 0.02) - 0.12, 11);
      paint(hypot(x - 0.21, v + 0.02) - 0.08, 12);
      paint(min(line(x, v, -0.66, 0.36, -0.38, 0.22, 0.045), line(x, v, -0.38, 0.22, -0.16, 0.1, 0.035), line(x, v, -0.42, 0.42, -0.16, 0.28, 0.04), line(x, v, -0.16, 0.28, -0.04, 0.1, 0.03)), 8);
    }
    const g = max(disc(x + 0.14, v + 0.36, 0.44, 0.27), v + 0.4 - 0.5 * (x + 0.14) ** 2 - 0.06 * x);
    raise(g - 0.035, 0.03, 1, 0.03);
    if (material() === 1) { paint(g - 0.03, 12); paint(g, 11); }
  }
  // Black hair with brown streaks, combed up and away.
  if (x < 0.3) for (const c of onepieceSpikes) { if (pelagaSkip(x, v, n, c, 4)) continue; const d = pelagaPath(x, v, n, c), g = sin(pelagaLat * 42); add(d < 0.06 ? d + 0.022 * g : d, g > 0.55 && pelagaFar < 0.75 ? 3 : 4); }
  // White hair: a cloud of curls.
  add(egg(x - 0.5, v - 0.56, n - 0.12, 0.56, 0.62, 0.42), 5);
  if (x > -0.3) for (const [a, b, c, q, f] of onepieceSwirls) {
    const p = x - a, w = v - b, h = n - c, l = hypot(p, w, h) - q - 0.12;
    if (l > 0.1) { add(l, 5); continue; }
    add(coil(p, w, h, q, 1.6, 0.1, f), 5); add(egg(p, w, h + 0.06, q, q, 0.16), 5);
  }
  add(tube(x, v, n, [0.04, 0.62, 0.58, 0.1, 0.1, 0.36, 0.72, 0.1, 0.02, 0.16, 0.78, 0.07, 0.12, 0.08, 0.8, 0.03]), 5);
  // A dark fist drawn back, a great pale one thrown forward.
  onepieceFist(x + 0.84, v - 0.64, n - 0.22, 0.48, 3);
  add(limb(x, v, n, 0.82, -0.1, 0.12, 0.64, -0.48, 0.44, 0.3, 0.31), 5);
  onepieceFist(x - 0.55, v + 0.58, n - 0.55, 0.73, 1);
  return dist();
};

model('70f277ae', 'D.Slime', 'One Pieces’s serial', 'body skin hat glove hair curl frame lens bead band scarf white eye', { glove: 'hat' }, onepieceSabo, {
  step: 0.6, defaults: { eye: '#17151a', white: '#f4f0ea', hair: '#1c1a1e', curl: '#eef2f8', bead: '#cc2c24', band: '#5a9c34', lens: '#2c68b4', frame: '#d8d4d0', scarf: '#6a3ca0', hat: '#2a2624' },
  shapes: { ace: { map: onepieceAce, of: (name) => name === 'ACE - Inferno Legacy' }, luffy: { map: onepieceLuffy, of: (name) => name === 'Luffy - Noir Radiance' } },
});

// --- D.Slime: Sleeping Beauty ------------------------------------------------------------------------------------
// A fat white duck flat on its back in a black tray: round belly, big head on a pink pillow, orange beak pointing at the
// ceiling, eyes shut to two short lines, the soles of its feet against the front edge.

const sleepingBeautyBeak = [0, 0.16, 0.2, 0.13, 0.36, 0.0, 0.42, -0.14, 0.3, -0.18, 0.16, -0.32, 0.07, -0.42, 0, -0.44];

model('5cc8a9e6', 'D.Slime', 'Sleeping Beauty', 'body beak eye foot pillow rim base', { foot: 'beak' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(box(x, y, z - 0.27, 1.02, 1.02, 0.27, 0.03), 6);
  if (z > 0.4) { carve(box(x, y, z - 0.6, 0.92, 0.92, 0.12, 0.03), 0.02, 5); paint(0.46 - z, 5); }
  if (z < 0.36) return dist();
  // Pillow, then the head sunk into it, then the belly.
  add(box(x, y - 0.62, z - 0.62, 0.9, 0.3, 0.17, 0.1) - 0.02 * sin(x * 5), 4);
  add(egg(x, y - 0.24, z - 0.86, 0.82, 0.56, 0.6), 0);
  melt(egg(x, y + 0.46, z - 0.78, 0.84, 0.48, 0.62), 0.07, 0);
  melt(egg(ax - 0.5, y + 0.76, z - 0.56, 0.3, 0.2, 0.22), 0.1, 0);
  add(egg((ax - 0.84) * 0.9 + (y + 0.2) * 0.3, (y + 0.2) * 0.9 - (ax - 0.84) * 0.3, z - 0.66, 0.14, 0.24, 0.17), 0);
  add(egg(ax - 0.62, y + 0.86, z - 0.7, 0.2, 0.13, 0.24), 3);
  if (z > 1) {
    // Beak: a broad root across the face, a ridge, a tip lying on the belly.
    const b = poly(ax, y, sleepingBeautyBeak) - 0.03;
    if (b < 0.3) {
      add(smax(b, z - 1.6 + 0.9 * ax * ax + 0.35 * max(0, -y - 0.2) + 0.25 * max(0, y), 0.1), 1);
      if (material() === 1) paint(disc(ax - 0.12, y - 0.02, 0.045, 0.03), 2);
    }
    if (material() === 0) paint(line(ax, y, 0.32, 0.24, 0.56, 0.2, 0.042), 2);
    if (material() === 0) paint(line(x, y, -0.09, 0.58, 0.03, 0.6, 0.03), 2);
  }
  return dist();
}, { step: 0.7 });

// --- D.Slime: Bubble MCfin ----------------------------------------------------------------------------------------
// A little shark in a spotted hood that is nearly all grin: a pink snout over crooked round teeth, slatted party glasses
// pushed up on the forehead, fins out to the sides and a cup with a ball in it for a hat.

const bubbleMcfinMouth = [-0.66, 0.24, -0.62, -0.32, -0.38, -0.47, 0, -0.52, 0.4, -0.46, 0.62, -0.3, 0.66, 0.24, 0.5, 0.2, 0.3, 0.0, 0, -0.1, -0.3, 0.0, -0.5, 0.2];
const BUBBLE_MCFIN_TEETH = [
  [-0.53, 0.0, 0.085, 0.13], [-0.2, -0.2, 0.22, 0.1], [0.24, -0.18, 0.21, 0.11], [0.53, 0.08, 0.1, 0.16],
  [-0.5, -0.29, 0.13, 0.1], [-0.17, -0.42, 0.2, 0.11], [0.22, -0.4, 0.19, 0.12], [0.5, -0.24, 0.12, 0.13],
];

model('2e2b3945', 'D.Slime', 'Bubble MCfin', 'body head face mouth tooth shade slat cup ball', { mouth: 'face', slat: 'shade' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.96, 0.8, 1.24, 0.34, 0.3), hypot(x * 1.02, y) - 1.13, 0.25), 0);
  add(egg(x, v - 0.3, n - 0.12, 0.84, 0.72, 0.54), 1);
  // Fins, the right one held higher.
  add(egg(x + 0.95, v + 0.02, n - 0.14, 0.24, 0.17, 0.15), 1);
  add(egg(x - 0.95, v - 0.16, n - 0.14, 0.24, 0.17, 0.15), 1);
  if (n > 0) {
    // The jaws: a thick pink slab, hollowed out, with the snout hanging into it.
    const f = rect(x, v + 0.16, 0.84 - 0.06 * v, 0.6, 0.3);
    if (f < 0.4) {
      add(smax(f, n - 0.66 + 0.16 * x * x + 0.1 * v * v, 0.16), 2);
      const m = poly(x, v, bubbleMcfinMouth);
      carve(max(m, 0.48 - n), 0.05, 3);
      melt(egg(x, v - 0.13, n - 0.52, 0.58, 0.29, 0.29), 0.06, 2);
      if (m < 0.3) for (let i = 0; i < BUBBLE_MCFIN_TEETH.length; i++) { const t = BUBBLE_MCFIN_TEETH[i]; add(egg(x - t[0], v - t[1], n - (i < 4 ? 0.62 : 0.58) + 0.16 * t[0] * t[0], t[2], t[3], 0.12), 4); }
    }
    if (v > 0.2) {
      // Glasses: two lenses with slats, a bridge, arms round the head.
      const p = x * 0.998 + (v - 0.62) * 0.06, q = (v - 0.62) * 0.998 - x * 0.06, ap = abs(p), e = egg(x, v - 0.3, n - 0.12, 0.84, 0.72, 0.54);
      const lens = smax(disc(ap - 0.38, q - 0.02, 0.33, 0.24), q - 0.17 - 0.05 * ap, 0.06);
      const g = min(lens, line(ap, q, 0, 0.09, 0.14, 0.1, 0.045), line(ap, q, 0.66, 0.08, 0.95, -0.06, 0.06));
      add(smax(g, e - 0.13, 0.03), 5);
      if (material() === 5 && lens < -0.07) { const s = abs(every(q - 0.02, 3, 0.125)) - 0.022; if (s < 0.03) carve(max(s, 0.09 - e), 0.015, 6); }
    }
  }
  if (v > 0.8) {
    // The cup, with a ball sitting in it.
    const h = v - 1.02, p = x + 0.22, q = n - 0.08, r = hypot(p, q);
    add(smax(r - 0.23 - 0.3 * h, abs(h) - 0.15, 0.04), 7);
    carve(max(r - 0.19 - 0.3 * h, -h), 0.02, 7);
    add(egg(p, h - 0.13, q, 0.18, 0.15, 0.18), 8);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- D.Slime: Buns ------------------------------------------------------------------------------------------------
// A shiba for a burger patty: cheeks bulging out between the buns, tongue out, eyes shut with glee, paws on the lettuce.

const BUNS_SEEDS = [[-0.62, 0.1], [-0.3, 0.24], [-0.02, 0.1], [0.28, 0.24], [0.56, 0.08], [0.02, 0.36], [-0.48, 0.36], [0.5, 0.36]];

model('61d61e81', 'D.Slime', 'Buns', 'body fur cream lettuce cheese seed eye nose tongue brow paw', { paw: 'fur', brow: 'cream' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.25, 1.0, 1.0, 0.25, 0.17), 0);
  // Lettuce hanging over the lower bun in waves.
  if (z > 0.2 && z < 0.95) {
    const a = atan2(y, x), w = sin(a * 13 + 2 * sin(a * 3));
    add(smax(rect(x, y, 1.0 + 0.05 * w, 1.0 + 0.05 * w, 0.24), abs(z - 0.55 - 0.05 * sin(a * 13 + 1.3 + 2 * sin(a * 3))) - 0.055, 0.05), 3);
  }
  // The dog: a head as wide as the bun, two great cheeks, a double muzzle.
  const w0 = v + 0.12;
  add(egg(x, w0 - 0.06, n - 0.02, 0.86, 0.66, 0.54), 2);
  melt(egg(ax - 0.5, w0 + 0.12, n - 0.34, 0.45, 0.36, 0.32), 0.1, 2);
  if (n > 0) {
    // Tan mask over the brow and round the eyes.
    melt(egg(x, w0 - 0.34, n - 0.44, 0.58, 0.32, 0.22), 0.08, 1);
    if (material() === 2) paint(max(disc(x, w0 - 0.28, 0.5, 0.27), 0.2 - n), 1);
    melt(egg(ax - 0.13, w0 - 0.0, n - 0.72, 0.2, 0.18, 0.17), 0.04, 2);
    if (material() === 1) paint(max(egg(ax - 0.13, w0 - 0.0, n - 0.72, 0.21, 0.19, 0.19), 0.5 - n), 2);
    add(egg(x, w0 - 0.16, n - 0.83, 0.12, 0.075, 0.08), 7);
    add(egg(x - 0.02, w0 + 0.22, n - 0.7, 0.16, 0.14, 0.12), 8);
    if (material() < 3 && material() > 0) paint(max(abs(w0 - 0.26 - 0.15 * (ax - 0.38) + 2.6 * (ax - 0.38) * (ax - 0.38)) - 0.05, abs(ax - 0.38) - 0.16), 6);
    add(egg((ax - 0.18) * 0.94 + (w0 - 0.46) * 0.3, (w0 - 0.46) * 0.94 - (ax - 0.18) * 0.3, n - 0.63, 0.1, 0.075, 0.07), 9);
    // Ears folded out flat under the cheese.
    melt(egg((ax - 0.66) * 0.92 - (w0 - 0.38) * 0.4, (w0 - 0.38) * 0.92 + (ax - 0.66) * 0.4, n - 0.5, 0.22, 0.13, 0.12), 0.03, 1);
    // Paws.
    add(egg(ax - 0.52, w0 + 0.44, n - 0.56, 0.2, 0.16, 0.18), 10);
    if (material() === 10) carve(limb(abs(ax - 0.52) - 0.06, w0, n, 0, -0.62, 0.7, 0, -0.44, 0.78, 0.02), 0.04, 10);
  }
  // Upper half, tipped back: cheese, more lettuce, the seeded bun.
  const p = v * 0.94 + n * 0.34 - 0.06, q = n * 0.94 - v * 0.34;
  if (p > 0.4) {
    add(smax(rect(x, q + 0.12, 0.93, 0.6, 0.12), abs(p - 0.69 + 0.1 * x * x - 0.02 * sin(x * 5)) - 0.12, 0.05), 4);
    const w = sin(x * 17 + 2 * sin(x * 4));
    add(smax(rect(x, q + 0.14, 0.95 + 0.03 * w, 0.62 + 0.05 * w, 0.2), abs(p - 0.87 + 0.08 * x * x - 0.05 * sin(x * 17 + 1.2 + 2 * sin(x * 4))) - 0.055, 0.05), 3);
    const b = smax(egg(x, p - 0.86, q + 0.24, 0.93, 0.28, 0.58), 0.86 - p, 0.05);
    add(b, 0);
    if (b < 0.2) for (let i = 0; i < BUNS_SEEDS.length; i++) {
      const s = BUNS_SEEDS[i], u = x - s[0], t = q + 0.24 - 0.36 + 1.3 * (s[1] - 0.1);
      if (hypot(u, t) < 0.3) add(smax(egg(u, 0, t, 0.09, 1, 0.065), abs(b) - 0.045, 0.03), 5);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#2a2020' } });

// --- D.Slime: Dippy -----------------------------------------------------------------------------------------------
// A keycap that is a monster's head: thick lips with peg teeth all along the front, goggle eyes on its flanks, three
// balls down the middle of the crown and a sticking plaster on its brow.

const dippyLipTop = [0, -0.9, 0.72, 0.075, 0.5, -0.9, 0.71, 0.075, 0.84, -0.88, 0.76, 0.08, 0.97, -0.68, 0.86, 0.085, 0.99, -0.52, 0.8, 0.075];
const dippyLipLow = [0, -1.08, 0.36, 0.085, 0.55, -1.07, 0.35, 0.085, 0.92, -1.0, 0.41, 0.085, 1.04, -0.76, 0.56, 0.08, 0.99, -0.52, 0.78, 0.075];

model('c91f8383', 'D.Slime', 'Dippy', 'body mouth tooth eye pupil plaster pad ball middle', { mouth: 'body', pad: 'plaster' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Skirt below, head above, its brow sloping back.
  add(cap(x, y, z, 0.8, 0.06, 0, 1.0), 0);
  melt(smax(cap(x, y, z, 0.76, 0.24, 0, 1.38), -(y + 0.93) * 0.88 + (z - 0.7) * 0.47, 0.12), 0.05, 0);
  if (y < -0.3 && z < 1.05) {
    // Gums between the lips, two rows of pegs.
    const g = max(abs(z - 0.55) - 0.16, abs(ax) - 0.93, -(y + 0.96) * 0.9 + (z - 0.55) * 0.4);
    if (g < 0.2) { add(g, 1); }
    if (material() === 0 && z < 0.72 && z > 0.38 && dist() < 0.05) paint(max(abs(z - 0.55) - 0.17, y + 0.6), 1);
    add(tube(ax, y, z, dippyLipTop), 0);
    add(tube(ax, y, z, dippyLipLow), 0);
    const p = every(x, 6, 0.3), q = every(x, 7, 0.28);
    add(limb(p, y, z, 0, -0.96, 0.67, 0, -1.02, 0.57, 0.08, 0.05), 2);
    add(limb(q, y, z, 0, -1.04, 0.42, 0, -1.05, 0.51, 0.08, 0.05), 2);
  }
  // Eyes.
  add(egg(ax - 0.84, y + 0.42, z - 1.04, 0.22, 0.26, 0.26), 3);
  paint(ball(ax - 0.84 - 0.13, y + 0.42 + 0.14, z - 1.04 - 0.17, 0.07), 4);
  if (z > 1.1) {
    add(ball(x + 0.04, y + 0.34, z - 1.42, 0.2), 7);
    add(ball(x + 0.02, y - 0.02, z - 1.42, 0.18), 8);
    add(ball(x, y - 0.36, z - 1.41, 0.17), 7);
  }
  if (y < -0.3 && z > 0.7) {
    // The plaster: two crossed strips, a dimpled pad where they meet.
    const w = (z - 1.02) * 0.88 + (y + 0.74) * 0.47, u = x - 0.24, a = u * 0.9 - w * 0.43, b = w * 0.9 + u * 0.43;
    raise(min(rect(a, b, 0.1, 0.32, 0.04), rect(a, b, 0.32, 0.1, 0.04)), 0.05, 5, 0.025);
    if (material() === 5) paint(rect(a, b, 0.075, 0.075, 0.02), 6);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#17161c' } });

// --- D.Slime: Panko -----------------------------------------------------------------------------------------------
// A red panda in a ball: shining eyes, a white muzzle, black paws folded over a ringed tail, both hind feet stuck out
// with the pads showing.

model('d2916a9f', 'D.Slime', 'Panko', 'body dark white eye glint nose cheek pad claw', { cheek: 'body', claw: 'white' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.42, 1.2, 0.36, 0.26), 0);
  // Ears: black behind, tufts of white inside.
  {
    const p = (ax - 0.72) * 0.82 - (v - 0.7) * 0.57, q = (v - 0.7) * 0.82 + (ax - 0.72) * 0.57, e = smax((abs(p) - 0.34 * (0.42 - q)) * 0.92 - 0.12, max(-q - 0.28, q - 0.28), 0.14);
    add(smax(e, abs(n - 0.24) - 0.14, 0.1), 1);
    paint(max(e + 0.05 + 0.03 * sin(q * 26 + p * 14) + 0.12 * max(0, q), 0.2 - n), 2);
  }
  if (n > -0.1) {
    melt(egg(x, v - 0.2, n - 0.18, 0.86, 0.62, 0.42), 0.12, 0);
    if (dist() < 0.05 && material() === 0) swell(0.022 * (noise(atan2(x, v - 0.1) * 11, hypot(x, v) * 3, 1, 5) - 0.5));
    // White patch, black band, rust cheek, from the outside in.
    add(egg(ax - 0.67, v - 0.1, n - 0.44, 0.24, 0.24, 0.16), 2);
    add(egg((ax - 0.51) * 0.94 + (v - 0.04) * 0.34, (v - 0.04) * 0.94 - (ax - 0.51) * 0.34, n - 0.5, 0.155, 0.21, 0.15), 1);
    melt(egg(x, v - 0.06, n - 0.48, 0.42, 0.26, 0.2), 0.05, 0);
    add(egg(ax - 0.36, v - 0.02, n - 0.57, 0.17, 0.13, 0.13), 6);
    add(egg(ax - 0.29, v - 0.29, n - 0.55, 0.18, 0.17, 0.13), 3);
    paint(max(disc((x < 0 ? x + 0.29 : x - 0.29) - 0.05, v - 0.34, 0.052, 0.056), 0.4 - n), 4);
    add(egg(ax - 0.17, v - 0.53, n - 0.54, 0.085, 0.105, 0.07), 2);
    add(egg(x, v - 0.05, n - 0.66, 0.185, 0.175, 0.17), 2);
    add(egg(x, v - 0.14, n - 0.81, 0.075, 0.045, 0.04), 5);
    if (v < 0.1) {
      // The tail curled up in front, ringed black.
      const r = hypot(x / 0.98, (v + 0.58) * 1.1), t = egg(x, v + 0.66, n - 0.34, 0.5, 0.36, 0.3);
      add(t - 0.02 * cos((r - 0.3) * 34), r < 0.225 || (r > 0.33 && r < 0.42) ? 0 : 1);
      // Hind legs and feet.
      add(egg(ax - 0.76, v + 0.62, n - 0.3, 0.24, 0.3, 0.26), 1);
      add(egg(ax - 0.55, v + 0.66, n - 0.48, 0.2, 0.25, 0.2), 1);
      if (abs(ax - 0.55) < 0.35 && n > 0.4) {
        add(egg(ax - 0.53, v + 0.79, n - 0.65, 0.095, 0.08, 0.05), 7);
        add(egg(abs(ax - 0.55) - 0.045, v + 0.625, n - 0.68, 0.04, 0.05, 0.035), 7);
        add(egg(abs(ax - 0.55) - 0.125, v + 0.68, n - 0.65, 0.038, 0.045, 0.035), 7);
        add(egg(abs(ax - 0.55) - 0.065, v + 0.5, n - 0.63, 0.03, 0.045, 0.035), 8);
        add(egg(abs(ax - 0.55) - 0.16, v + 0.57, n - 0.59, 0.03, 0.042, 0.035), 8);
      }
      // Folded forepaws.
      add(egg((ax - 0.3) * 0.92 - (v + 0.28) * 0.4, (v + 0.28) * 0.92 + (ax - 0.3) * 0.4, n - 0.54, 0.27, 0.165, 0.18), 1);
      add(min(egg(ax - 0.075, v + 0.36, n - 0.65, 0.03, 0.042, 0.04), egg(ax - 0.19, v + 0.42, n - 0.65, 0.03, 0.042, 0.04)), 8);
    }
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#1b1c26', nose: '#4a4850', glint: '#ffffff' } });

// --- D.Slime: Raijin ----------------------------------------------------------------------------------------------
// The thunder god, red in the face with effort: white hair and beard, black horns, curling brows, tusks, a drumstick
// swung up in one fist and one held down in the other, his ring of drums around him on a blue key.

const raijinBrowLeft = [-0.7, 0.15, 0.5, 0.045, -0.58, 0.04, 0.58, 0.07, -0.42, 0.02, 0.62, 0.07, -0.23, -0.1, 0.65, 0.09];
const raijinBrowRight = [0.07, -0.1, 0.65, 0.09, 0.2, -0.03, 0.63, 0.07, 0.36, -0.04, 0.6, 0.07, 0.54, 0.09, 0.5, 0.045];
const RAIJIN_DRUMS = [[-0.25, 0.54, 0.54, 0.26], [0.8, 0.36, 0.4, 0.27], [-0.97, -0.1, 0.12, 0.22]];
const RAIJIN_BEARD = [[-0.76, -0.24, -0.93, -0.34], [-0.76, -0.42, -0.92, -0.56], [-0.68, -0.6, -0.82, -0.76], [-0.5, -0.74, -0.58, -0.92], [-0.32, -0.8, -0.37, -1.02], [-0.14, -0.83, -0.16, -1.06], [0.04, -0.82, 0.05, -1.05], [0.56, -0.38, 0.76, -0.46], [0.56, -0.22, 0.8, -0.26]];

model('9fede86e', 'D.Slime', 'Raijin', 'body hair base horn eye drum hole fist fang lip', { fang: 'hair', fist: 'drum' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.08, 1.0, 0.26, 0.1), 2);
  // Hair: a thick mane over the crown, combed back in locks.
  const h = egg(x + 0.04, v - 0.42, n - 0.02, 0.96, 0.7, 0.5);
  add(h < 0.1 ? h - 0.035 * sin((x - 0.35 * (v - 0.4) * (x + 0.2)) * 17 + 2 * sin(v * 4)) : h, 1);
  // Face: broad, flat, chin tucked down over the beard.
  add(smax(disc(x + 0.07, v + 0.2, 0.73, 0.7), n - 0.61 + 0.3 * (x + 0.06) * (x + 0.06) + 0.12 * (v + 0.3) * (v + 0.3), 0.2), 0);
  if (dist() > 0.8) return dist() - 0.45;
  // Arms: the left one raised, the right one bent down to the front.
  melt(limb(x, v, n, -0.72, -0.12, 0.22, -0.78, 0.5, 0.32, 0.17, 0.2), 0.06, 0);
  melt(limb(x, v, n, 0.5, -0.02, 0.22, 0.86, 0.08, 0.2, 0.16, 0.14), 0.06, 0);
  add(limb(x, v, n, 0.84, -0.3, 0.12, 0.8, -0.76, 0.32, 0.17, 0.18), 0);
  if (n > -0.2) {
    if (v < 0.1) for (let i = 0; i < RAIJIN_BEARD.length; i++) { const t = RAIJIN_BEARD[i]; add(limb(x, v, n, t[0], t[1], 0.32, t[2], t[3], 0.3, 0.145, 0.065), 1); }
    // Drumsticks: a round knob on a flared collar.
    if (v > 0.3 && x < -0.3) add(smin(ball(x + 0.77, v - 0.84, n - 0.36, 0.225), smax(hypot(x + 0.78, n - 0.36) - 0.18 - 0.5 * max(0, 0.68 - v), abs(v - 0.64) - 0.08, 0.03), 0.04), 7);
    if (v < -0.4 && x > 0) add(smin(ball(x - 0.42, v + 0.86, n - 0.46, 0.25), smax(hypot(v + 0.82, n - 0.44) - 0.18 - 0.6 * max(0, x - 0.62), abs(x - 0.66) - 0.08, 0.03), 0.04), 7);
    // Drums: a red shell, a scalloped rim, three commas cut in the skin.
    for (let i = 0; i < RAIJIN_DRUMS.length; i++) {
      const t = RAIJIN_DRUMS[i], p = x - t[0], q = v - t[1], r = hypot(p, q);
      if (r > 0.7) continue;
      const a = atan2(q, p), m = n - t[2];
      add(egg(p - 0.03, q - 0.09, m + 0.1, t[3] * 0.98, t[3] * 0.98, 0.17), 0);
      add(smax(r - t[3] * (1 + 0.045 * cos(a * 8)), abs(m) - 0.1, 0.05), 5);
      if (m > 0 && r < t[3]) {
        const s = a - 0.5, g = s - (2 * PI / 3) * round(s / (2 * PI / 3)), u = r * cos(g), w = r * sin(g), k = t[3];
        carve(max(min(hypot(u - k * 0.46, w) - k * 0.2, line(u, w, k * 0.5, k * 0.12, k * 0.36, k * 0.42, k * 0.09)), 0.02 - m), 0.015, 6);
      }
    }
  }
  if (n > 0) {
    // Horns, in a ring of skin.
    melt(min(ring(x + 0.52, v - 0.2, n - 0.42, 0.13, 0.05), ring(x - 0.34, v - 0.2, n - 0.48, 0.14, 0.05)), 0.05, 0);
    add(min(limb(x, v, n, -0.52, 0.22, 0.42, -0.58, 0.47, 0.52, 0.145, 0.05), limb(x, v, n, 0.34, 0.22, 0.48, 0.44, 0.48, 0.54, 0.155, 0.05)), 3);
    // Eyes, brows, a small flat nose, one long mouth with tusks rising from its ends.
    add(egg(abs(x + 0.08) - 0.29, v + 0.24, n - 0.57, 0.12, 0.12, 0.09), 4);
    melt(egg(x + 0.08, v + 0.4, n - 0.62, 0.14, 0.08, 0.1), 0.06, 0);
    const e = v + 0.57 + 0.2 * (x + 0.05) * (x + 0.05);
    if (material() === 0) { melt(egg(x + 0.06, v + 0.5, n - 0.52, 0.5, 0.07, 0.14), 0.06, 0); carve(max(abs(e) - 0.024, abs(x + 0.04) - 0.52, 0.2 - n), 0.03, 9); }
    add(min(tube(x, v, n, raijinBrowLeft), tube(x, v, n, raijinBrowRight)), 1);
    add(egg((x + 0.5) * 0.96 - (v + 0.47) * 0.2, (v + 0.47) * 0.96 + (x + 0.5) * 0.2, n - 0.56, 0.12, 0.17, 0.1), 8);
    add(egg((x - 0.4) * 0.96 + (v + 0.5) * 0.2, (v + 0.5) * 0.96 - (x - 0.4) * 0.2, n - 0.52, 0.12, 0.165, 0.09), 8);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1c1b1f', horn: '#242327', lip: '#8a1c1a' } });

// --- D.Slime: Red-eyes Toon Dragon --------------------------------------------------------------------------------
// The blue-eyed one's dark twin, facing right: a stone claw flung up on the left, a ruffled crest, one bloodshot eye
// under a rolled lid, jaws agape over the edge, lava glowing through every crack.

const redEyesLid = [0.3, 0.24, 0.42, 0.05, 0.42, 0.4, 0.52, 0.085, 0.62, 0.47, 0.56, 0.095, 0.82, 0.38, 0.56, 0.09, 0.93, 0.2, 0.54, 0.075, 0.94, 0.06, 0.52, 0.06];
const redEyesJaw = [0.34, 0.06, 0.36, 0.1, 0.26, -0.22, 0.46, 0.11, 0.28, -0.56, 0.52, 0.12, 0.5, -0.78, 0.54, 0.13, 0.84, -0.84, 0.5, 0.1];
const RED_EYES_TEETH = [
  [0.46, -0.08, 0.6, 0.46, -0.24, 0.66, 0.07], [0.68, -0.1, 0.66, 0.67, -0.28, 0.72, 0.075], [0.9, -0.2, 0.64, 0.86, -0.34, 0.68, 0.06],
  [0.34, -0.42, 0.56, 0.45, -0.38, 0.62, 0.055], [0.42, -0.66, 0.6, 0.52, -0.55, 0.66, 0.06], [0.68, -0.76, 0.6, 0.72, -0.63, 0.66, 0.06], [0.9, -0.78, 0.54, 0.9, -0.67, 0.6, 0.05],
];
const redEyesTongue = [0.92, -0.38, 0.44, 0.05, 0.7, -0.36, 0.46, 0.1, 0.58, -0.46, 0.48, 0.12, 0.66, -0.6, 0.5, 0.1, 0.82, -0.66, 0.5, 0.06];
const RED_EYES_FINGERS =[[-0.78, 0.66, -0.96, 0.86, -1.04, 0.98], [-0.66, 0.74, -0.76, 1.0, -0.76, 1.16], [-0.44, 0.7, -0.42, 0.96, -0.4, 1.12], [-0.86, 0.46, -1.0, 0.56, -1.08, 0.66]];
const RED_EYES_RIBS = [
  [-0.62, 0.02, 0.3, 0.09, -0.44, -0.2, 0.44, 0.075, -0.38, -0.55, 0.48, 0.05], [-0.92, -0.12, 0.26, 0.1, -0.68, -0.32, 0.42, 0.075, -0.46, -0.62, 0.5, 0.05],
  [-1.0, -0.42, 0.24, 0.13, -0.72, -0.52, 0.44, 0.13, -0.4, -0.76, 0.5, 0.09],
];
const RED_EYES_CURLS = [[0.82, -0.8, 0.44, 0.22, 0.1], [0.92, -0.3, 0.42, 0.2, 0.6], [-0.84, -0.8, 0.42, 0.22, 0.4]];

model('6ae8319', 'D.Slime', 'Red-eyes Toon Dragon', 'body claw plate lava tooth tongue mouth eye iris smoke tile', { claw: 'body', plate: 'body', tooth: 'plate' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.11, 1.0, 1.0, 0.11, 0.03), 10);
  const far = box(x, y, z - 0.95, 1.22, 1.14, 0.95); if (far > 0.25) return far + 0.02;
  // Glowing core, smoke curling at the corners, slabs of rock along the front.
  add(box(x, y, z - 0.3, 0.88, 0.88, 0.22, 0.08), 3);
  if (z < 0.85 && z > 0.15) {
    if (y < -0.4) {
      add(box(x + 0.6, y + 0.84, z - 0.36 + 0.03 * x, 0.27, 0.16, 0.13, 0.03), 2);
      add(box(x + 0.08, y + 0.86, z - 0.31 - 0.05 * x, 0.21, 0.17, 0.11, 0.03), 2);
      add(box(x - 0.38, y + 0.84, z - 0.33, 0.2, 0.16, 0.12, 0.03), 2);
    }
    for (let i = 0; i < RED_EYES_CURLS.length; i++) {
      const c = RED_EYES_CURLS[i], p = x - c[0], t = y - c[1], k = p * p + t * t;
      if (k < 0.2) { add(egg(p, t, z - c[2] + 0.1, 0.24, 0.24, 0.2), 9); add(coil(p, t, z - c[2] - 0.1 + 1.4 * k, c[3], 1.5, 0.062, c[4]), 9); }
    }
  }
  add(egg(x, v + 0.12, n - 0.04, 0.82, 0.72, 0.38), 3);
  add(egg(x, y - 0.5, z - 0.6, 0.86, 0.46, 0.5), 0);
  add(box(x, y - 0.5, z - 0.38, 0.95, 0.47, 0.24, 0.14) - 0.03 * sin(x * 11 + y * 7), 9);
  // Ribs of smoke running down into the ground, with the glow between them.
  if (dist() > 0.95) return dist() - 0.7;
  if (n > -0.1 && v < 0.3) for (let i = 0; i < 3; i++) add(tube(x, v, n, RED_EYES_RIBS[i]), 9);
  // Chest, shoulder plates and the leg under them.
  add(limb(x, v, n, -0.08, 0.16, 0.26, -0.16, -0.24, 0.42, 0.27, 0.14), 2);
  add(limb(x, v, n, -0.14, -0.24, 0.42, -0.14, -0.74, 0.5, 0.15, 0.13), 2);
  if (material() === 2 && v > -0.3 && dist() < 0.05) swell(-0.03 * smooth(0.75, 1, abs(sin((x + 0.1 + 0.2 * v) * 13))));
  add(min(egg(x + 0.24, v - 0.34, n - 0.32, 0.17, 0.2, 0.18), egg(x - 0.06, v - 0.38, n - 0.32, 0.17, 0.2, 0.18)), 1);
  // Crest: a fan with a torn edge.
  if (v > 0.1) {
    const p = x - 0.18, q = v - 0.42, a = atan2(q, p), r = hypot(p, q * 0.92);
    add(smax(r - 0.44 - 0.035 * sin(a * 15) - 0.03 * sin(a * 6 + 1), abs(n - 0.08) - 0.14 - 0.03 * sin(r * 26 + a * 5), 0.08), 9);
  }
  // Arm and stone claw.
  add(limb(x, v, n, -0.4, 0.12, 0.2, -0.84, 0.12, 0.16, 0.18, 0.17), 9);
  add(limb(x, v, n, -0.8, 0.16, 0.18, -0.64, 0.44, 0.24, 0.17, 0.2), 0);
  if (x < 0 && v > 0.1) {
    add(egg(x + 0.64, v - 0.56, n - 0.28, 0.3, 0.27, 0.2), 2);
    if (material() === 2) swell(-0.025 * smooth(0.7, 1, abs(sin((x + 0.64) * 12 - (v - 0.56) * 3))));
    for (let i = 0; i < 4; i++) { const f = RED_EYES_FINGERS[i]; add(limb(x, v, n, f[0], f[1], 0.28, f[2], f[3], 0.3, 0.125, 0.135), 2); add(limb(x, v, n, f[2], f[3], 0.32, f[4], f[5], 0.36, 0.135, 0.05), 1); }
  }
  // Head: skull, hooked snout, crest behind the brow, wide open mouth.
  if (x > 0) {
    if (v > 0) add(limb(x, v, n, 0.82, 0.36, 0.14, 0.98, 0.54, 0.08, 0.2, 0.13) - 0.05 * (noise(x * 9, v * 9, n * 9, 4) - 0.4), 1);
    add(smin(egg(x - 0.64, v - 0.2, n - 0.26, 0.4, 0.3, 0.34), limb(x, v, n, 0.62, 0.04, 0.42, 0.98, -0.04, 0.5, 0.17, 0.19), 0.12), 0);
    melt(limb(x, v, n, 1.0, -0.06, 0.5, 1.03, -0.24, 0.54, 0.18, 0.09), 0.06, 0);
    add(egg(x - 0.66, v + 0.42, n - 0.2, 0.42, 0.42, 0.24), 6);
    add(tube(x, v, n, redEyesJaw), 0);
    add(tube(x, v, n, redEyesTongue), 5);
    if (v < 0.1 && n > 0.2) for (let i = 0; i < RED_EYES_TEETH.length; i++) { const t = RED_EYES_TEETH[i]; if (abs(x - t[0]) + abs(v - t[1]) < 0.5) add(limb(x, v, n, t[0], t[1], t[2], t[3], t[4], t[5], t[6], 0.02), 4); }
    if (v > -0.1 && n > 0.2) {
      add(egg(x - 0.64, v - 0.2, n - 0.54, 0.24, 0.22, 0.15), 7);
      paint(max(hypot(x - 0.7, v - 0.18) - 0.175, 0.5 - n), 8);
      add(tube(x, v, n, redEyesLid), 0);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f6f0f4' } });

// --- D.Slime: Taro ------------------------------------------------------------------------------------------------
// A shiba asleep on its feet, head down on a pleated cushion, great round rump in the air, a green scarf with a knot
// between the two and a tail rolled up like a bun.

const taroScarf = [-0.05, 0.6, 0.1, 0.6, 0.11, 0.2, 0.16, -0.12, 0.34, -0.46, -0.3, -0.46, -0.1, -0.12, -0.03, 0.2];

model('fdfd1c7c', 'D.Slime', 'Taro', 'body white eye nose ear scarf cushion', { ear: 'nose' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Cushion, gathered into pleats on the front.
  const c = box(x, y, z - 0.28, 1.0, 1.0, 0.28, 0.13);
  add(c < 0.1 ? c - 0.028 * sin(x * 10 + 2.4 * sin(x * 3.1 + 1) + z * 5) - 0.02 * sin(y * 8) : c, 6);
  // Rump, tail, a hind foot tucked under.
  add(egg(x - 0.5, v - 0.16, n - 0.14, 0.52, 0.6, 0.5), 0);
  const p = x - 0.4, q = v - 0.76, t = egg(p, q, n + 0.02, 0.29, 0.29, 0.28);
  add(t < 0.06 ? t + 0.03 * smooth(0.75, 1, cos(hypot(p - 0.03, q + 0.02) * 38 - atan2(q, p))) : t, 0);
  add(egg(x - 0.42, v + 0.33, n - 0.5, 0.2, 0.13, 0.14), 1);
  // Head, laid over on its side: a runs along the eyes, b up between the ears.
  const X = x + 0.42, a = X * 0.7 + v * 0.71, b = v * 0.7 - X * 0.71, aa = abs(a);
  if (hypot(a, b, n - 0.4) > 1.3) return max(dist(), -z);
  add(egg(a, b - 0.07, n - 0.3, 0.5, 0.42, 0.42), 0);
  if (b > 0) {
    const e = smax((abs(aa - 0.29 - 0.1 * (b - 0.3)) - 0.24 * (1 - (b - 0.3) / 0.46)) * 0.88, 0.16 - b, 0.05);
    add(smax(e, abs(n - 0.38) - 0.09, 0.07), 0);
    paint(max(e + 0.07, 0.38 - n, 0.34 - b), 4);
  }
  if (n > 0) {
    melt(egg((aa - 0.4) * 0.8 + (b + 0.02) * 0.6, (b + 0.02) * 0.8 - (aa - 0.4) * 0.6, n - 0.46, 0.33, 0.19, 0.22), 0.05, 1);
    melt(egg(a, b + 0.14, n - 0.6, 0.18, 0.13, 0.17), 0.05, 1);
    melt(egg(aa - 0.09, b + 0.18, n - 0.68, 0.115, 0.1, 0.12), 0.03, 1);
    add(egg(a, b + 0.075, n - 0.79, 0.07, 0.055, 0.055), 3);
    add(egg(aa - 0.155, b - 0.03, n - 0.685, 0.075, 0.09, 0.05), 2);
    add(egg(aa - 0.15, b - 0.22, n - 0.62, 0.08, 0.085, 0.06), 1);
  }
  // Scarf, its folds fanning out below the knot.
  const s = poly(x, v, taroScarf);
  if (s < 0.4) add(smax(s, abs(n - 0.42 - 0.2 * v * v + 0.018 * sin(x * 30 / (1.1 - v))) - 0.16, 0.08), 5);
  add(egg(x - 0.02, v - 0.63, n - 0.42, 0.13, 0.1, 0.13), 5);
  add(egg(x + 0.12, v - 0.62, n - 0.4, 0.07, 0.06, 0.08), 5);
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#231c1c' } });

// --- MOZIcaps: Lepanthes ------------------------------------------------------------------------------------------
// A tall blank with a flat top and crisp edges, torn leaf metal and glitter sunk in near-black resin.

const lepanthesKey = (x, y, z, tx, ty, h, r, k) => {
  const t = clamp(z / h), b = lerp(0.1, r, t), a = abs(x) - 1 - (tx - 1) * t + b, c = abs(y - 0.04 * t) - 1 - (ty - 1) * t + b;
  return smax(smax((hypot(max(a, 0), max(c, 0)) + min(max(a, c), 0) - b) * 0.94, z - h, k), -z, 0.04);
};

model('351a25f1', 'MOZIcaps', 'Lepanthes', 'body', {}, (x, y, z) => {
  begin();
  add(lepanthesKey(x, y, z, 0.74, 0.76, 1.2, 0.16, 0.05), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Altisse --------------------------------------------------------------------------------------------
// The tall blank again with rounder shoulders, milky as smoke in a glass, with shards of holographic foil under the top.

model('b11111dd', 'MOZIcaps', 'Altisse', 'body', {}, (x, y, z) => {
  begin();
  add(lepanthesKey(x, y, z, 0.7, 0.8, 1.2, 0.14, 0.09), 0);
  return dist();
}, { step: 0.8 });
