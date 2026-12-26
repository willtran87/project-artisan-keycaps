// Sculpts modelled by eye from archive photos, like those in models14.js: the last of the archive, many of them
// mixed bags with a shape for each cap. This set is in models80.js to models89.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smooth, ball, egg,
  limb, ring, disc, rect, line, poly, down, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, bones } from '../parts.js';
import { onKey, face, across, along, traced } from '../art/faces.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise } from './models14.js';
import { borrow, lend } from '../borrow.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- shirouu.kaps: Customs / Commissions, places 0 to 41 ---------------------------------------------
// One glossy key whose back edge rises into two cat ears, with a face painted on it for every customer.
// Parts by number: 0 body, 1 and 2 ears (left, right), 3 and 4 patch round each ear, 5 flower or forehead mark, 6 dots,
// 7 nose, 8 eye, 9 mouth, 10 whiskers, 11 eye ring, 12 muzzle, 13 eyepatch, 14 print on it, 15 belly, 16 bow, 17 stripes,
// 18 mask or coat, 19 mark on the flank, 20 hood, 21 paw pads, brow or blush, 22 glint,
// 23 the flat of the face: the body's color without the glare, so that the painting stays readable from every side (as in h02.js).

/** Paint in outlines: [part, kind, …]. A capital draws it on both sides. l line (half width, points), d disc, o ring, p outline (growth, points), f plum blossom. */
const H01_KINDS = {
  l: (x, y, v) => { let d = 9; for (let i = 1; i < v.length - 2; i += 2) d = min(d, line(x, y, v[i], v[i + 1], v[i + 2], v[i + 3], v[0])); return d; },
  d: (x, y, v) => disc(x - v[0], y - v[1], v[2], v[3] ?? v[2]),
  o: (x, y, v) => abs(disc(x - v[0], y - v[1], v[2], v[3])) - v[4],
  p: (x, y, v) => poly(x, y, v.slice(1)) - v[0],
  f: (x, y, v) => { const r = hypot(x - v[0], y - v[1]) / v[2], a = atan2(x - v[0], y - v[1]), k = a - round(a / 1.2566) * 1.2566; return min(r - 1, hypot(r * cos(k) - 1.42, r * sin(k)) - 0.86) * v[2]; },
};
const h01Paint = (list = []) => {
  const pens = list.map(([m, kind, ...v]) => { const f = H01_KINDS[kind.toLowerCase()], both = kind < 'a'; return kind === 'p' || kind === 'P' ? [m, both, (x, y, o = v.slice(1)) => poly(x, y, o) - v[0], v.slice(1)] : [m, both, (x, y) => f(x, y, v)]; });
  return (x, y) => { for (const [m, both, f, o] of pens) paint(f(both ? abs(x) : x, y, o), m); };
};

/** The key itself: peaks 'ears' (two at the back), 'horn' (one in the middle) or none. */
const h01Blank = (x, y, z, peaks) => {
  const ax = abs(x), t = clamp(z / 1.3), w = 1 - 0.2 * t - 0.02 * t * t, r = 0.22;
  const p = ax - w + r, q = abs(y - 0.02) - w + r, side = (hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.95;
  const b = (ax - 0.52) / 0.28, c = hypot(x, (y - 0.52) * (y < 0.52 ? 1.15 : 1)) / 0.36;
  const up = peaks === 'ears' ? 0.3 * Math.exp(-b * b) * smooth(0.04, 0.68, y) : peaks === 'horn' ? 0.5 * Math.exp(-c * c) : 0;
  return smax(smax(side, (z - 1.0 - 0.36 * y - up) * (peaks === 'horn' ? 0.62 : 0.8), 0.15), -z, 0.04);
};

/** The flat of the face, where nothing shines. */
const h01Flat = (x, y) => rect(x, y + 0.31, 0.71, 0.45, 0.16);
const H01_PATCH = [0.12, 0.0, 0.84, -0.1, 0.86, -0.24, 0.53, -0.72, 0.45, -0.7];

/** A little hood lying over the back of the head: two small ears side by side, a flap over each edge, a pompom behind it. */
const h01Hood = (x, y, z) => {
  const ax = abs(x), d = dist(), edge = 0.3 + 0.05 * cos(ax * 5) - 0.2 * smooth(0.5, 0.95, ax);
  melt(egg(ax - 0.8, y - 0.42, z - 0.42, 0.17, 0.4, 0.36), 0.1, 0);
  add(smax(smax(d - 0.06, edge - y, 0.08), 0.8 - z, 0.1), 20);
  melt(egg(x, y - 0.62, z - 1.22, 0.42, 0.28, 0.24), 0.14, 20);
  melt(limb(ax, y, z, 0.17, 0.56, 1.3, 0.2, 0.56, 1.6, 0.17, 0.12), 0.07, 20);
  if (y < 0.5) paint(egg(ax - 0.19, y - 0.4, z - 1.52, 0.075, 0.2, 0.15), 1);
  add(ball(x - 0.4, y - 0.93, z - 1.2, 0.2), 3);
};

/** One cat: caps = patch round the ears (0 none, 1 round, 2 square, 3 square on the right only), top, front and side = paint, coat = colour areas, patch = eyepatch with its print. */
const h01Cat = ({ peaks = 'ears', ears = peaks === 'ears', hood, caps = 0, coat, top, front, side, patch, print }) => {
  const T = h01Paint(top), R = h01Paint(front), L = h01Paint(side), P = h01Paint(print);
  return (x, y, z) => {
    const ax = abs(x);
    begin();
    add(h01Blank(x, y, z, peaks), 0);
    if (dist() > 0.5) return dist() - (hood ? 0.4 : 0);
    if (hood) h01Hood(x, y, z);
    if (dist() < 0.14) {
      const onTop = z > 0.6 && y > -0.9 && (y < 0.76 || z > 0.92), flat = onTop ? h01Flat(x, y) : 9;
      paint(flat, 23);
      if (coat) coat(x, y, z, ax, flat);
      if (onTop) {
        if (caps && (caps < 3 || x > 0)) paint(caps === 1 ? disc(ax - 0.5, y - 0.58, 0.28, 0.33) : rect(ax - 0.51, y - 0.62, 0.29, 0.34, 0.1), x < 0 ? 3 : 4);
        if (ears) paint(max((abs(ax - 0.52 + 0.1 * (y - 0.28)) - 0.17 * (0.46 - y) / 0.2) * 0.76, 0.26 - y) - 0.03, x < 0 ? 1 : 2);
        T(x, y);
      } else if (y < -0.6) R(x, z);
      if (side && ax > 0.72 && ax > abs(y)) L(sign(x) * y, z);
      if (patch && z > 0.55 && y > -0.86) { raise(min(line(x, y, -0.8, 0.15, 0.8, -0.06, 0.06), poly(x, y, H01_PATCH) - 0.02), 0.05, 13); P(x, y); }
    }
    return dist();
  };
};

// Festival fox mask: plum blossom with petals, shut eyes and a wavering mouth in one line, two brush strokes on each cheek.
const H01_BLOOM = [[5, 'f', 0, 0.06, 0.078], [6, 'D', 0.28, 0.04, 0.056, 0.082], [6, 'D', 0.45, 0.0, 0.05, 0.046], [7, 'd', 0, -0.19, 0.055, 0.045]];
const H01_SMILE = [[8, 'L', 0.045, 0.43, -0.24, 0.6, -0.17], [9, 'L', 0.045, 0, -0.36, 0.16, -0.5, 0.32, -0.36]];
const H01_STROKES = [[10, 'L', 0.046, 0.76, -0.22, 0.73, -0.36, 0.63, -0.45, 0.51, -0.43], [10, 'L', 0.046, 0.74, -0.59, 0.63, -0.67, 0.51, -0.63]];
const h01Fox = h01Cat({ top: [...H01_BLOOM, ...H01_SMILE, ...H01_STROKES] });

// The cat with the eyepatch: a cord across the brow, one narrowed eye, a turned-down mouth.
const H01_SCOWL = [[21, 'd', -0.32, -0.08, 0.12, 0.06], [21, 'd', -0.26, -0.13, 0.065, 0.065], [8, 'd', -0.3, -0.42, 0.115, 0.15], [8, 'l', 0.05, -0.54, -0.29, -0.3, -0.33], [7, 'd', 0.04, -0.37, 0.06, 0.048], [10, 'l', 0.042, -0.72, -0.44, -0.6, -0.49], [10, 'l', 0.042, -0.7, -0.7, -0.58, -0.64]];
const H01_FROWN = [9, 'l', 0.045, -0.09, -0.65, 0.05, -0.51, 0.2, -0.65];
const H01_SWIRL = [[14, 'l', 0.042, 0.51, -0.2, 0.55, -0.27, 0.65, -0.32, 0.67, -0.42, 0.59, -0.51, 0.49, -0.47, 0.51, -0.39], [14, 'd', 0.4, -0.2, 0.04], [14, 'd', 0.32, -0.12, 0.036], [14, 'd', 0.74, -0.22, 0.04]];
const h01Rogue = (caps, print = H01_SWIRL, more = {}) => h01Cat({ caps, top: [...H01_SCOWL, H01_FROWN], patch: true, print, ...more });

// Wide eyes in a ring.
const h01Wide = (r, w, y = -0.24) => [[11, 'D', 0.44, y, r], [8, 'D', 0.44, y, r - w]];
const H01_DASHES = [[10, 'L', 0.038, 0.62, -0.56, 0.74, -0.54], [10, 'L', 0.038, 0.6, -0.72, 0.72, -0.74]];
const H01_BOW = [[16, 'O', 0.15, 0.4, 0.1, 0.075, 0.034], [16, 'd', 0, 0.39, 0.05], [16, 'L', 0.034, 0.03, 0.37, 0.14, 0.26]];
const H01_MUZZLE = [[12, 'D', 0.115, -0.28, 0.125, 0.105], [12, 'd', 0, -0.21, 0.13, 0.11]];
const H01_TABBY = [[17, 'L', 0.055, 0.12, 0.95, 0.12, 0.32], [17, 'L', 0.055, 0.95, -0.22, 0.65, -0.22], [17, 'L', 0.055, 0.95, -0.46, 0.65, -0.46]];
const h01Dots = (r, y = -0.22) => [8, 'D', 0.41, y, r];

// Calico cat with a big brown mask: beige fur over the back and the left cheek, a white blaze down to the chin.
const H01_BEIGE = [-1.3, 1.3, 1.3, 1.3, 1.1, 0.12, 0.6, 0.2, 0, 0.3, -0.4, -0.2, -0.72, -0.6, -1.3, -0.5];
const h01Calico = h01Cat({
  caps: 2, coat: (x, y, z, ax, flat) => { if (z > 0.66) { const d = poly(x, y, H01_BEIGE); paint(d, 18); paint(max(d, flat), 19); } },
  top: [[17, 'd', 0.02, -0.01, 0.64, 0.4], [23, 'p', 0.02, -0.03, 0.3, 0.04, 0.3, 0.08, -0.1, 0.3, -0.5, -0.3, -0.5, -0.08, -0.1], [8, 'D', 0.4, -0.16, 0.1, 0.12], [7, 'd', 0.01, -0.15, 0.075, 0.055], [10, 'L', 0.036, 0.62, -0.3, 0.75, -0.27], [10, 'L', 0.036, 0.6, -0.43, 0.73, -0.43]],
});

// Birman kitten: brown ears, a beige smudge round the muzzle, a brown bridge and small pale paws at the foot.
const h01Birman = h01Cat({
  caps: 2,
  top: [[18, 'd', 0, -0.22, 0.54, 0.34], [18, 'D', 0.44, -0.4, 0.22, 0.14], [18, 'd', 0, 0.1, 0.26, 0.16], [23, 'L', 0.036, 0.58, -0.32, 0.74, -0.32], [23, 'L', 0.036, 0.58, -0.45, 0.74, -0.48], [8, 'D', 0.36, -0.14, 0.06], [12, 'D', 0.1, -0.34, 0.13, 0.11], [12, 'd', 0, -0.25, 0.13, 0.12], [7, 'p', 0.025, -0.1, -0.08, 0.1, -0.08, 0, 0.13], [9, 'd', 0, -0.14, 0.06, 0.045]],
  front: [[21, 'D', 0.42, 0.22, 0.035, 0.05], [21, 'D', 0.54, 0.22, 0.035, 0.05]],
});

// No-Face in a black cat's coat: a white oval mask with lilac marks above and below the eyes.
const h01NoFace = h01Cat({
  ears: false,
  top: [[1, 'p', 0.02, -0.64, 0.16, -0.38, 0.2, -0.58, 0.42], [2, 'p', 0.025, 0.64, 0.16, 0.38, 0.2, 0.58, 0.42], [18, 'd', 0, -0.36, 0.67, 0.44], [21, 'D', 0.35, -0.08, 0.05, 0.1], [21, 'D', 0.37, -0.56, 0.05, 0.12], [8, 'D', 0.37, -0.31, 0.066], [9, 'l', 0.04, -0.2, -0.36, -0.12, -0.46, 0, -0.39, 0.12, -0.46, 0.2, -0.36]],
});

// Tiger: a barred spine, dot eyes, white muzzle with two fangs and white cheeks.
const h01Tiger = h01Cat({
  top: [[17, 'l', 0.05, 0, 1, 0, 0.06], [17, 'L', 0.052, 0.12, 0.42, 0.24, 0.42], [17, 'L', 0.052, 0.12, 0.16, 0.18, 0.16], [17, 'L', 0.045, 0.1, 0.8, 0.3, 0.8], [17, 'L', 0.055, 0.82, -0.02, 0.76, -0.2, 0.6, -0.3], [17, 'L', 0.04, 0.76, -0.2, 0.56, -0.32], [15, 'P', 0.02, 0.76, -0.46, 0.55, -0.55, 0.36, -0.88, 0.62, -0.88, 0.78, -0.78], [22, 'P', 0.01, 0.1, -0.42, 0.2, -0.42, 0.15, -0.54], [12, 'D', 0.12, -0.32, 0.14, 0.12], [12, 'd', 0, -0.23, 0.15, 0.12], [7, 'd', 0, -0.17, 0.07, 0.04], [8, 'D', 0.38, -0.27, 0.062]],
  front: [[21, 'd', 0, 0, 0.6, 0.2]],
});

// Night-blue cat with bored, half-shut eyes, a winged brooch under the chin and feathers on the flanks.
const h01Bored = h01Cat({
  top: [[11, 'P', 0.025, 0.17, -0.18, 0.7, -0.18, 0.68, -0.36, 0.56, -0.49, 0.42, -0.53, 0.27, -0.46, 0.18, -0.33], [8, 'L', 0.05, 0.43, -0.2, 0.43, -0.42], [7, 'p', 0.03, 0, -0.36, -0.07, -0.42, 0.07, -0.42], [9, 'L', 0.05, 0, -0.46, 0.11, -0.54]],
  front: [[16, 'P', 0.02, 0.08, 0.35, 0.28, 0.36, 0.5, 0.52, 0.6, 0.46, 0.48, 0.36, 0.54, 0.26, 0.36, 0.2, 0.2, 0.25], [22, 'd', 0, 0.31, 0.12, 0.1]],
  side: [[19, 'd', 0.1, 0.5, 0.12, 0.28], [19, 'd', 0.33, 0.42, 0.09, 0.2]],
});

// Grey cat in heavy half-rimmed glasses, blushing.
const h01Glasses = h01Cat({
  top: [[8, 'D', 0.26, 0.13, 0.062], [21, 'D', 0.62, -0.68, 0.12, 0.06], [17, 'P', 0.08, 0.2, -0.13, 0.74, -0.13, 0.7, -0.4, 0.58, -0.49, 0.36, -0.49, 0.24, -0.4], [22, 'P', 0.01, 0.2, -0.12, 0.74, -0.12, 0.7, -0.4, 0.58, -0.49, 0.36, -0.49, 0.24, -0.4], [11, 'P', 0.01, 0.29, -0.08, 0.65, -0.08, 0.62, -0.31, 0.55, -0.38, 0.39, -0.38, 0.32, -0.31], [17, 'l', 0.045, -0.16, -0.17, 0, -0.11, 0.16, -0.17], [17, 'L', 0.045, 0.76, -0.16, 0.8, -0.15], [7, 'd', 0, -0.28, 0.06, 0.04]],
  front: [[15, 'd', 0, 0, 0.62, 0.4]],
});

// Calico pirate: brown fur over the brow, orange round the right ear, bared teeth under the eyepatch.
const h01Pirate = h01Rogue(0, H01_SWIRL, {
  coat: (x, y, z, ax, flat) => { if (z > 0.62) { const d = -0.1 + 0.05 * sin(x * 13) - y, e = disc(x - 0.6, y - 0.14, 0.24, 0.3); paint(d, 18); paint(e, 0); paint(max(d, flat), 19); paint(max(e, flat), 23); } },
  top: [[8, 'd', -0.36, -0.42, 0.13, 0.13], [8, 'l', 0.05, -0.56, -0.33, -0.36, -0.36], [10, 'l', 0.04, -0.7, -0.44, -0.58, -0.49], [10, 'l', 0.04, -0.66, -0.7, -0.56, -0.6], [12, 'p', 0.03, -0.16, -0.51, 0.24, -0.51, 0.19, -0.65, -0.1, -0.65], [9, 'l', 0.016, -0.06, -0.45, -0.05, -0.7], [9, 'l', 0.016, 0.04, -0.45, 0.04, -0.7], [9, 'l', 0.016, 0.14, -0.45, 0.13, -0.7]],
  front: [[15, 'd', 0, 0, 0.6, 0.26]],
});

// Dark cat with yellow rings on ears, brow and flanks and big red eyes.
const h01Rings = h01Cat({
  ears: false,
  top: [[11, 'D', 0.53, 0.53, 0.29, 0.3], [0, 'D', 0.53, 0.58, 0.15, 0.13], [5, 'o', 0, 0.18, 0.12, 0.19, 0.048], [21, 'D', 0.49, -0.26, 0.22], [8, 'D', 0.49, -0.26, 0.155], [22, 'd', -0.57, -0.17, 0.055], [22, 'd', 0.41, -0.17, 0.055], [7, 'd', 0, -0.29, 0.075, 0.042]],
  side: [[19, 'o', -0.05, 0.42, 0.12, 0.17, 0.048]],
});

const H01_BIB = [-0.74, -1, -0.6, -0.76, -0.34, -0.64, 0.36, -0.64, 0.62, -0.76, 0.74, -1];
// Black tortoiseshell cat: orange blaze and streaks, green eyes, a white bib that folds over the front edge.
const h01Tortie = h01Cat({
  coat: (x, y, z) => { if (y < -0.5) paint(z > 0.6 ? poly(x, y, H01_BIB) : disc(x, z - 0.66, 0.68, 0.36), 15); },
  top: [[5, 'p', 0.02, -0.02, 0.3, -0.1, 0.06, -0.05, -0.15, 0.03, -0.13, 0.03, 0.1], [5, 'd', -0.02, 0.42, 0.045], [5, 'd', 0.12, -0.13, 0.042, 0.065], [5, 'd', 0.3, -0.02, 0.1, 0.05], [7, 'd', -0.01, -0.22, 0.055, 0.042], [12, 'p', 0.03, -0.18, -0.5, -0.06, -0.34, 0.05, -0.34, 0.18, -0.49, 0.1, -0.55, -0.1, -0.55], [8, 'P', 0.025, 0.31, -0.13, 0.57, -0.13, 0.55, -0.28, 0.43, -0.36, 0.33, -0.28], [10, 'L', 0.04, 0.65, -0.42, 0.78, -0.37], [10, 'L', 0.04, 0.65, -0.57, 0.78, -0.59], [19, 'p', 0.02, 0.5, 0.12, 0.7, -0.04, 0.9, 0.12, 0.95, 0.5, 0.82, 0.14, 0.7, 0.05]],
  side: [[19, 'p', 0.03, 0.2, 1.1, 0.12, 0.75, 0.22, 0.5, 0.28, 0.78], [19, 'l', 0.05, -0.8, 0.5, -0.6, 0.3, -0.62, 0.12]],
});

// Panda with button eyes crossed out in white, clown marks above and below them and a stitched-up mouth.
const h01Panda = h01Cat({
  caps: 2,
  top: [[11, 'D', 0.52, -0.22, 0.235], [8, 'D', 0.52, -0.22, 0.165], [22, 'L', 0.036, 0.43, -0.13, 0.61, -0.31], [22, 'L', 0.036, 0.61, -0.13, 0.43, -0.31], [17, 'P', 0.02, 0.41, 0.09, 0.63, 0.09, 0.57, 0.14, 0.52, 0.25, 0.47, 0.14], [17, 'P', 0.02, 0.4, -0.52, 0.64, -0.52, 0.58, -0.62, 0.55, -0.76, 0.46, -0.62], [7, 'd', 0, -0.26, 0.075, 0.05]],
  front: [[16, 'l', 0.045, -0.3, 0.5, 0.3, 0.16], [16, 'l', 0.045, -0.28, 0.14, 0.28, 0.5]],
});

// Hooded kittens: a small animal's hood pulled over the back of the head.
const H01_KITTEN = [[12, 'D', 0.13, -0.24, 0.13, 0.115], [12, 'd', 0, -0.2, 0.14, 0.1], [7, 'd', 0, -0.13, 0.07, 0.042], [6, 'D', 0.31, 0.0, 0.055], [8, 'D', 0.45, -0.2, 0.06], [10, 'L', 0.042, 0.72, -0.34, 0.86, -0.32], [10, 'L', 0.042, 0.72, -0.5, 0.86, -0.52]];
// Pink kitten in a dark cat's hood and a dinner jacket with white collar and bow tie.
const h01Butler = h01Cat({
  peaks: 'none', hood: true,
  coat: (x, y, z, ax) => { if (y < 0.24 || z < 0.8) paint(y < -0.55 && ax < 0.9 ? z - 0.72 + 0.85 * ax * ax : -0.75 + 1.25 * z - y, 18); },
  top: [...H01_KITTEN, [21, 'D', 0.62, -0.4, 0.1], [14, 'l', 0.034, 0.6, 0.44, 0.8, 0.36], [14, 'l', 0.034, 0.62, 0.52, 0.8, 0.5], [14, 'l', 0.034, 0.66, 0.6, 0.82, 0.64]],
  front: [[15, 'p', 0.02, -0.3, 0.75, 0.3, 0.75, 0.36, 0.42, 0.2, 0.38, 0.14, 0.2, 0, 0.34, -0.14, 0.2, -0.2, 0.38, -0.36, 0.42], [16, 'P', 0.025, 0, 0.5, 0.19, 0.61, 0.19, 0.38, 0, 0.47]],
});
// Violet kitten in a white bunny's hood: gold crescent on the brow, white belly, two paws with pink pads.
const h01Bunny = h01Cat({
  peaks: 'none', hood: true,
  coat: (x, y, z) => { if (z < 0.8) paint(z - (y < -0.6 ? 0.6 - 0.08 * x + 0.05 * sin(x * 5 + 2.6) : 0.42 + 0.12 * y * y), 15); },
  top: [...H01_KITTEN, [5, 'd', 0, 0.03, 0.105], [23, 'd', 0, 0.08, 0.07], [14, 'd', 0.72, 0.42, 0.045], [14, 'd', 0.82, 0.36, 0.036], [14, 'd', 0.64, 0.34, 0.036], [14, 'd', 0.8, 0.52, 0.036], [14, 'd', -0.76, 0.42, 0.036, 0.055], [14, 'd', -0.66, 0.5, 0.036, 0.055]],
  front: [[21, 'D', 0.36, 0.25, 0.1, 0.07], [21, 'D', 0.24, 0.36, 0.04, 0.045], [21, 'D', 0.36, 0.4, 0.042, 0.048], [21, 'D', 0.48, 0.36, 0.04, 0.045]],
});

const h01At = (...at) => (name, i) => at.includes(i);
const h01Shape = (map, ...at) => ({ map, step: 0.7, of: h01At(...at) });

export const H01 = {
  first: h01Fox, step: 0.7, // places 0 to 4 and 9 to 18
  shapes: {
    h01Fox: h01Shape(h01Fox, 0, 1, 2, 3, 4, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18),
    h01Rogue: h01Shape(h01Rogue(1), 5, 6, 7),
    h01Bow: h01Shape(h01Cat({ top: [...h01Wide(0.2, 0.045), [7, 'd', 0, -0.24, 0.06, 0.05], ...H01_DASHES], front: H01_BOW }), 8), // Tsuneko in white with a bow
    h01Tabby: h01Shape(h01Cat({ top: [...H01_TABBY, h01Dots(0.06), ...H01_MUZZLE, [7, 'd', 0, -0.15, 0.06, 0.042]], front: [[15, 'd', 0, 0, 0.56, 0.42], [16, 'l', 0.045, -0.56, 0.2, -0.25, 0.12, 0.25, 0.12, 0.56, 0.2]] }), 19, 23, 26), // small eyes, white muzzle, striped brow and cheeks
    h01Calico: h01Shape(h01Calico, 20),
    h01Owl: h01Shape(h01Cat({ top: [...h01Wide(0.205, 0.055), [7, 'd', 0, -0.27, 0.075, 0.036], [10, 'L', 0.036, 0.7, -0.5, 0.83, -0.46], [10, 'L', 0.036, 0.7, -0.63, 0.83, -0.63], [10, 'L', 0.036, 0.7, -0.76, 0.82, -0.8]], front: [[15, 'd', 0, 0.24, 0.54, 0.26], [15, 'D', 0.44, 0.42, 0.2, 0.08], [15, 'D', 0.46, 0.14, 0.2, 0.1]] }), 21), // black, gold-ringed eyes, ruffled white bib
    h01Birman: h01Shape(h01Birman, 22),
    h01Bandit: h01Shape(h01Rogue(2), 24), // square patches round the ears
    h01Moon: h01Shape(h01Cat({ top: [[17, 'L', 0.055, 0.12, 0.95, 0.12, 0.3], ...h01Wide(0.24, 0.055, -0.28), [7, 'd', 0, -0.33, 0.08, 0.045], [10, 'L', 0.042, 0.7, -0.58, 0.8, -0.55], [10, 'L', 0.042, 0.68, -0.72, 0.78, -0.74]], front: [[16, 'd', 0, 0.36, 0.2, 0.2], [15, 'D', 0.38, 0.28, 0.24, 0.1], [15, 'D', 0.32, 0.4, 0.13, 0.11], [15, 'D', 0.58, 0.2, 0.16, 0.07]] }), 25), // plum eyes, a moon between clouds on the front
    h01Pond: h01Shape(h01Cat({ caps: 2, top: [...h01Wide(0.215, 0.05), [22, 'D', 0.44, -0.31, 0.12, 0.075], [7, 'd', 0, -0.26, 0.06, 0.035], [10, 'L', 0.045, 0.64, -0.57, 0.76, -0.55], [10, 'L', 0.045, 0.62, -0.71, 0.74, -0.73]], front: [[16, 'p', 0.03, -0.27, 0.12, 0.27, 0.12, 0, 0.46], [15, 'D', 0.42, 0.38, 0.1, 0.07]], side: [[19, 'd', 0.36, 0.72, 0.13, 0.2]] }), 27), // blue ear patches, red eyes
    h01NoFace: h01Shape(h01NoFace, 28),
    h01Tiger: h01Shape(h01Tiger, 29),
    h01Bored: h01Shape(h01Bored, 30),
    h01Glasses: h01Shape(h01Glasses, 31),
    h01Candy: h01Shape(h01Rogue(2, [[14, 'd', 0.66, -0.26, 0.13, 0.1], [14, 'd', 0.55, -0.36, 0.08, 0.08]]), 32), // eyepatch with a blot on it
    h01Butler: h01Shape(h01Butler, 33),
    h01Bunny: h01Shape(h01Bunny, 34),
    h01Pirate: h01Shape(h01Pirate, 35),
    h01Shiba: h01Shape(h01Rogue(3, [], { top: [...H01_SCOWL.filter(([m]) => m !== 7), [12, 'd', 0.1, -0.56, 0.23, 0.15], [9, 'l', 0.042, -0.02, -0.52, 0.03, -0.6, 0.11, -0.56, 0.2, -0.59, 0.24, -0.5], [9, 'd', 0.11, -0.49, 0.055, 0.045]] }), 36), // one white ear, white muzzle, plain eyepatch
    h01Horn: h01Shape(h01Cat({ peaks: 'horn', top: [[8, 'D', 0.4, -0.2, 0.066], [21, 'D', 0.62, -0.22, 0.09, 0.055], [9, 'l', 0.045, -0.54, -0.36, -0.4, -0.48, -0.26, -0.36, -0.13, -0.47, 0, -0.36, 0.13, -0.47, 0.27, -0.36, 0.41, -0.48, 0.55, -0.37]] }), 37), // one blunt horn and a long wavering mouth
    h01Rings: h01Shape(h01Rings, 38),
    h01Tortie: h01Shape(h01Tortie, 39),
    h01Panda: h01Shape(h01Panda, 40),
    h01Wince: h01Shape(h01Cat({ top: [...H01_BLOOM, [8, 'L', 0.046, 0.64, -0.12, 0.45, -0.25, 0.62, -0.4], H01_SMILE[1], [10, 'L', 0.046, 0.84, -0.3, 0.8, -0.44, 0.7, -0.53, 0.54, -0.53], [10, 'L', 0.046, 0.8, -0.66, 0.68, -0.73, 0.54, -0.7]] }), 41), // the fox mask with eyes squeezed shut
  },
};

// --- shirouu.kaps: Customs / Commissions, places 42 to 83 ------------------------------------------
// One glossy key whose back edge swells into two small ears, painted as a different animal each time.
// Parts: 1 patch round the ear, 2 inside of the ear, 3 ring of the eye, 4 eye, 5 glint, 6 nose, 7 mouth, 8 whiskers, 9 belly, 10 bow, 11 up: what only this one wears,
// 23 the flat of the face: the body's color without the glare, so that the painting stays readable from every side.

const h02Blank = (x, y, z, high) => {
  const ax = abs(x), t = clamp(z / 1.3), w = 1 - 0.2 * t - 0.02 * t * t, r = 0.22;
  const p = ax - w + r, q = abs(y - 0.02) - w + r, side = (hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.95;
  const b = (ax - 0.54) / 0.27, ear = high * Math.exp(-b * b) * smooth(0.02, 0.66, y);
  const roof = (z - 1.0 - 0.38 * y - ear) * 0.84;
  return smax(smax(side, roof, 0.15), -z, 0.04);
};
/** A stroke through the points of v, 2r wide. */
const h02Pen = (x, y, v, r = 0.034) => { let d = 9; for (let i = 2; i < v.length; i += 2) d = min(d, line(x, y, v[i - 2], v[i - 1], v[i], v[i + 1], r)); return d; };
/** The bright triangle in an ear: foot at height b, h tall, w to each side. */
const h02Tri = (ax, y, b, h, w) => max((abs(ax - 0.545 - 0.2 * (y - b)) - w * (1 - (y - b) / h)) * 0.84, b - y) - 0.03;
/** Cat's mouth: two hanging arcs of radius r, side by side. */
const h02Cat = (ax, y, cy, r = 0.12, t = 0.03) => min(max(abs(hypot(ax - r, y - cy) - r) - t, y - cy), hypot(ax, y - cy) - t, hypot(ax - 2 * r, y - cy) - t);
/** A moon lying on its back. */
const h02Moon = (x, y, r) => max(hypot(x, y) - r, r * 0.72 - hypot(x, y - r * 0.6));
/** Bows on the chest: thin loops, or a solid tie with tails. */
const h02Loops = (x, ax, w) => min(abs(disc(ax - 0.16, w - 0.02, 0.115, 0.08)) - 0.032, disc(x, w, 0.05), line(ax, w, 0.03, -0.02, 0.14, -0.13, 0.032));
const h02Tie = (x, ax, w, k = 1) => min(max(ax - 0.3 * k, abs(w) - (0.05 + 0.32 * ax) * k, 0.07 * k - ax) - 0.02, disc(x, w, 0.055 * k, 0.05 * k), line(ax, w, 0.08 * k, -0.12 * k, 0.15 * k, -0.19 * k, 0.034));
const h02Whisker = [0.74, -0.5, 0.61, -0.55, 0.73, -0.73, 0.61, -0.69];

const h02Key = ({ high = 0.2, ear = [0.15, 0.25, 0.125], patch, eye, glint = [-0.07, 0.07, 0.055], nose, mouth, whisker, belly, under, over, front, flank, solid }) => (x, y, z) => {
  const ax = abs(x), s = x < 0 ? -1 : 1;
  begin();
  add(h02Blank(x, y, z, high), 0);
  if (dist() < 0.06) {
    if (z > 0.62 && y > -0.86) {
      paint(rect(x, y + 0.31, 0.71, 0.45, 0.16), 23);
      if (patch) paint(rect(ax - 0.52, y - 0.5, 0.28, 0.32, 0.1), 1);
      under?.(x, y, ax, z);
      if (ear) paint(h02Tri(ax, y, ear[0], ear[1], ear[2]), 2);
      if (eye) {
        const [ex, ey, r, R = 0, k = 1] = eye, e = ax - ex, v = y - ey;
        if (R) paint(disc(e, v, R, R), 3);
        paint(disc(e, v, r, r * k), 4);
        if (glint) paint(disc(x - s * ex - glint[0], v - glint[1], glint[2], glint[2]), 5);
      }
      if (nose) paint(disc(x, y - nose[0], nose[1], nose[2]), 6);
      if (mouth) paint(mouth[0] === 'cat' ? h02Cat(ax, y, mouth[1], mouth[2]) : line(ax, y, 0, mouth[1], mouth[2], mouth[1] - mouth[2] * 0.8, 0.032), 7);
      if (whisker) paint(min(line(ax, y, whisker[0], whisker[1], whisker[2], whisker[3], 0.034), line(ax, y, whisker[4], whisker[5], whisker[6], whisker[7], 0.034)), 8);
      over?.(x, y, ax, s);
    } else if (y < -0.72) {
      if (belly) paint(disc(x, z, belly[0], belly[1]), 9);
      front?.(x, z, ax);
    } else flank?.(x, y, z);
  }
  solid?.(x, y, z, ax);
  return dist();
};

/** The eyepatch cats: a strap across the brow, a pointed patch hanging from it, one narrowed eye. mark() paints the patch. */
const h02Patch = [-0.2, 0.0, 0.8, -0.16, 0.82, -0.32, 0.42, -0.8, 0.32, -0.8];
const h02Pirate = (patch, mark, front) => h02Key({
  patch, front,
  over: (x, y) => {
    paint(min(disc(x + 0.44, y + 0.5, 0.11, 0.15), line(x, y, -0.64, -0.35, -0.44, -0.4, 0.045)), 4);
    paint(max(abs(hypot(x + 0.43, y + 0.52) - 0.06) - 0.03, y + 0.5), 3);
    paint(min(disc(x + 0.44, y + 0.2, 0.09, 0.06), disc(x + 0.38, y + 0.24, 0.055)), 11);
    paint(disc(x + 0.05, y + 0.53, 0.055, 0.045), 6);
    paint(line(abs(x + 0.05), y, 0, -0.64, 0.14, -0.76, 0.036), 7);
    paint(min(line(x, y, -0.78, -0.48, -0.68, -0.52, 0.034), line(x, y, -0.77, -0.68, -0.67, -0.66, 0.034)), 8);
  },
  solid: (x, y, z) => {
    if (z < 0.55 || y > 0.4 || y < -0.9 || dist() > 0.14) return;
    raise(min(line(x, y, -0.82, 0.07, 0.8, -0.18, 0.055), poly(x, y, h02Patch) - 0.02), 0.05, 14);
    if (material() === 14) mark(x, y);
  },
});
/** Red rings round the foot of the key. */
const h02Rings = (z) => paint(min(abs(z - 0.07) - 0.022, abs(z - 0.15) - 0.018), 16);

/** The spirit-masked cats; front paints what one of them holds. */
const h02Spirit = (front) => h02Key({
  ear: [0.15, 0.32, 0.145], eye: [0.37, -0.34, 0.07, 0, 0.85], glint: 0, mouth: ['cat', -0.37, 0.12], front,
  under: (x, y, ax) => { paint(rect(x, y + 0.33, 0.73, 0.4, 0.36), 11); paint(max(disc(ax - 0.37, y + 0.33, 0.055, 0.25), 0.09 - abs(y + 0.34)), 12); },
});

const h02Mane = [0, 0.85, 0.2, 0.85, 0.17, 0.32, 0.25, 0.28, 0.31, 0.15, 0.2, 0.13, 0.22, 0.02, 0.1, 0.03, 0, -0.1];
const h02Claw = [0.88, 0.3, 0.76, 0.18, 0.56, 0.05, 0.78, 0.04, 0.9, 0.12];
const h02Lock = [-0.23, -0.03, -0.18, -0.17, -0.06, -0.27, 0.11, -0.30, 0.30, -0.33, 0.26, -0.26, 0.35, -0.18, 0.22, -0.19, 0.21, -0.08, 0.10, -0.15, -0.02, -0.01, -0.04, -0.12];
const h02Ragged = [-0.65, 0.34, -0.58, 0.19, -0.46, 0.17, -0.38, 0.28, -0.28, 0.18, -0.2, 0.18, -0.1, 0.29, 0, 0.19, 0.09, 0.19, 0.16, 0.3, 0.25, 0.19, 0.36, 0.17, 0.48, 0.34, 0.55, 0.2, 0.57, 0.08, 0.65, -0.08, 0.68, -0.32, 0.61, -0.51, 0.47, -0.55, 0.23, -0.52, 0.04, -0.54, -0.15, -0.59, -0.37, -0.62, -0.55, -0.57, -0.67, -0.43, -0.69, -0.17, -0.63, 0.05];

export const H02 = {
  shapes: {
    // Blue cat, blue ears, pink plaster crossed beside one of them, black bow.
    h02Plaster: { step: 0.75, of: (n, at) => at === 42, map: h02Key({
      patch: 1, eye: [0.44, -0.25, 0.15, 0.225], glint: 0, nose: [-0.29, 0.06, 0.04], whisker: h02Whisker,
      over: (x, y, ax) => {
        paint(max(disc(ax - 0.44, y + 0.25, 0.15, 0.15), y + 0.24), 11);
        paint(min(line(x, y, 0.42, 0.2, 0.64, 0.03, 0.035), line(x, y, 0.42, 0.03, 0.64, 0.2, 0.035)), 12);
      },
      front: (x, z, ax) => { paint(line(ax, z, 0.58, 0.42, 0.42, 0.26, 0.06), 13); paint(h02Loops(x, ax, z - 0.36), 10); },
      flank: (x, y, z) => { if (x > 0) paint(min(line(y, z, 0.2, 0.62, 0, 0.42, 0.05), line(y, z, 0, 0.62, 0.2, 0.42, 0.05), disc(y + 0.2, z - 0.45, 0.07)), 12); },
    }) },
    // Pink cat with pale blue rings round its eyes, a yellow brush on its flank, two paw spots on the front.
    h02Brush: { step: 0.75, of: (n, at) => at === 43, map: h02Key({
      eye: [0.43, -0.25, 0.165, 0.225], nose: [-0.31, 0.06, 0.036], whisker: [0.73, -0.56, 0.62, -0.6, 0.73, -0.76, 0.62, -0.72],
      front: (x, z, ax) => paint(disc(ax - 0.42, z - 0.34, 0.22, 0.15), 9),
      flank: (x, y, z) => { if (x > 0) { paint(rect(y - 0.05, z - 0.55, 0.21, 0.1, 0.03), 11); paint(line(y, z, -0.2, 0.55, -0.55, 0.42, 0.04), 12); } },
    }) },
    // Coral cat with yellow ears and a turquoise bow on one of them, a white scalloped collar.
    h02Collar: { step: 0.75, of: (n, at) => at === 44, map: h02Key({
      eye: [0.42, -0.25, 0.165, 0.225], glint: 0, nose: [-0.29, 0.065, 0.04], whisker: h02Whisker,
      over: (x, y) => { const u = x - 0.6, w = y - 0.17; paint(min(max(abs(u) - 0.2, abs(w) - 0.05 - 0.45 * abs(u), 0.03 - abs(u)) - 0.015, line(abs(u), w, 0.03, -0.08, 0.1, -0.2, 0.035)), 11); },
      front: (x, z, ax) => {
        paint(max(ax - 0.34, abs(z - 0.38) - 0.1), 12);
        paint(min(disc(ax - 0.66, z - 0.36, 0.22, 0.14), disc(ax - 0.4, z - 0.26, 0.2, 0.12), disc(x, z - 0.2, 0.3, 0.07)), 9);
        paint(min(max(ax - 0.22, abs(z - 0.25) - 0.02 - 0.35 * ax), disc(x, z - 0.25, 0.05)), 10);
      },
    }) },
    // Teal cat in round pink spectacles.
    h02Spectacles: { step: 0.75, of: (n, at) => at === 45, map: h02Key({
      eye: [0.43, -0.28, 0.14, 0.195], glint: 0, belly: [0.6, 0.24],
      over: (x, y, ax) => {
        paint(disc(ax - 0.2, y - 0.03, 0.065, 0.065), 11);
        paint(h02Pen(ax, y, [0.8, -0.24, 0.74, -0.3, 0.72, -0.5, 0.64, -0.57, 0.3, -0.57, 0.22, -0.5, 0.19, -0.36, 0.1, -0.29, 0, -0.29], 0.036), 12);
      },
    }) },
    // Slate cat with red ears, a throwing star on its eyepatch, red rings round the foot.
    h02Ninja: { step: 0.65, of: (n, at) => at === 46, map: ((cat) => (x, y, z) => { cat(x, y, z); if (z < 0.24 && dist() < 0.05) h02Rings(z); return dist(); })(h02Pirate(1, (x, y) => {
      const u = x - 0.4, w = y + 0.4, a = atan2(w, u) + 0.35, k = a - round(a / 1.5708) * 1.5708, r = hypot(u, w);
      paint(max(abs(r * sin(k)) - 0.1 * (1 - r * cos(k) / 0.28), -1), 15);
    })) },
    // Grey cat with black ears, a white scroll and dots on its eyepatch.
    h02Scroll: { step: 0.65, of: (n, at) => at === 47, map: h02Pirate(1, (x, y) => {
      paint(min(abs(disc(x - 0.38, y + 0.52, 0.1, 0.1)) - 0.034, line(x, y, 0.47, -0.52, 0.5, -0.3, 0.034), disc(x - 0.12, y + 0.18, 0.05), disc(x - 0.3, y + 0.26, 0.042), disc(x - 0.68, y + 0.36, 0.045)), 15);
    }) },
    // Pink cat with a cherry blossom on its red eyepatch, petals scattered on the front.
    h02Blossom: { step: 0.65, of: (n, at) => at === 75, map: h02Pirate(0, (x, y) => {
      const u = x - 0.44, w = y + 0.45, a = atan2(u, w), k = a - round(a / 1.2566) * 1.2566, r = hypot(u, w);
      paint(min(hypot(r * cos(k) - 0.115, r * sin(k)) - 0.066, disc(x - 0.12, y + 0.22, 0.05)), 15);
      paint(r - 0.045, 14);
    }, (x, z) => paint(min(disc(x + 0.62, z - 0.34, 0.09, 0.04), disc(x + 0.3, z - 0.28, 0.08, 0.045), disc(x - 0.02, z - 0.4, 0.06, 0.035), disc(x - 0.3, z - 0.2, 0.08, 0.04), disc(x - 0.6, z - 0.32, 0.09, 0.035)), 12)) },
    // White cat drawn in ink: pointed ears, a raised arch of a brow, almond eyes; gold star at the ear, blue bow with a gold bat.
    h02Ink: { step: 0.75, of: (n, at) => at === 48, map: h02Key({
      ear: 0, mouth: ['cat', -0.44, 0.09],
      over: (x, y, ax) => {
        paint(h02Tri(ax, y, 0.2, 0.28, 0.16), 2); paint(max(y - 0.36 + 1.5 * abs(ax - 0.55), 0.34 - ax), 0);
        paint(h02Pen(x, y, [-0.43, 0.06, -0.3, 0.17, -0.13, 0.22, 0.03, 0.19, 0.18, 0.09], 0.052), 11);
        const e = max(hypot(ax - 0.4, y + 0.42) - 0.3, hypot(ax - 0.4, y + 0.06) - 0.3);
        paint(e - 0.03, 4); paint(e + 0.02, 3); paint(disc(ax - 0.4, y + 0.24, 0.12, 0.16), 4);
        const u = x - 0.68, w = y - 0.42, a = atan2(u, w), k = a - round(a / 1.2566) * 1.2566, r = hypot(u, w);
        paint(r * (1 + 0.5 * abs(k)) - 0.12, 12);
      },
      front: (x, z, ax) => { paint(min(max(ax - 0.5, abs(z - 0.38) - 0.05 - 0.17 * ax), line(ax, z, 0.05, 0.3, 0.2, 0.22, 0.05)), 10); paint(min(disc(x, z - 0.38, 0.1, 0.07), line(ax, z, 0.05, 0.42, 0.13, 0.5, 0.03)), 12); },
    }) },
    // Mint cat, white from the belly down, moon on its brow, a round tail behind.
    h02Mochi: { step: 0.7, of: (n, at) => at === 49, map: h02Key({
      ear: [0.1, 0.27, 0.115], eye: [0.36, -0.38, 0.06], glint: 0, whisker: [0.78, -0.34, 0.68, -0.36, 0.76, -0.5, 0.67, -0.51],
      under: (x, y, ax) => { paint(disc(ax - 0.1, y + 0.45, 0.13, 0.1), 11); paint(disc(ax - 0.24, y + 0.15, 0.06, 0.06), 11); paint(disc(ax - 0.5, y + 0.53, 0.09, 0.075), 12); },
      over: (x, y) => { paint(disc(x, y + 0.39, 0.055, 0.04), 6); paint(max(hypot(x, y - 0.0) - 0.12, 0.085 - hypot(x - 0.07, y)), 13); },
      front: (x, z, ax) => { paint(z - 0.45 - 0.09 * cos(x * 4), 9); paint(h02Tie(x, ax, z - 0.27, 1.05), 10); },
      flank: (x, y, z) => paint(min(z - 0.3, max(z - 0.52, abs(y + 0.62) - 0.34)) - 0.06 * sin(y * 6), 9),
      solid: (x, y, z) => { if (y > 0.3 && z > 0.5) melt(ball(x, y - 0.84, z - 1.24, 0.21), 0.08, 0); },
    }) },
    // Pug: brown flaps for ears, brown mask, wet eyes, tongue out.
    h02Pug: { step: 0.65, of: (n, at) => at === 50, map: h02Key({
      high: 0.1, ear: 0, eye: [0.4, -0.3, 0.14], glint: 0, nose: [-0.36, 0.06, 0.042],
      under: (x, y, ax) => {
        paint(min(disc(ax - 0.4, y + 0.29, 0.25, 0.23), rect(ax - 0.12, y + 0.36, 0.2, 0.15, 0.08), disc(ax - 0.07, y + 0.19, 0.045)), 1);
        paint(disc(ax - 0.18, y - 0.06, 0.07, 0.07), 1);
        paint(max(disc(x + 0.01, y + 0.53, 0.09, 0.12), y + 0.49), 7);
      },
      over: (x, y, ax, s) => {
        paint(disc(ax - 0.4, y + 0.375, 0.1, 0.05), 11);
        paint(disc(x - s * 0.4 + 0.05, y + 0.23, 0.05, 0.05), 5);
      },
      solid: (x, y, z, ax) => { if (z > 0.7 && y > -0.1 && dist() < 0.3) raise(poly(ax, y, [0.24, 0.62, 0.3, 0.36, 0.52, 0.18, 0.66, 0.16, 0.74, 0.3, 0.76, 0.6, 0.6, 0.68, 0.34, 0.68]) - 0.03, 0.1, 2, 0.09); },
    }) },
    // Tortoiseshell cat: brindled orange over dark brown, green rings round its eyes.
    h02Tortie: { step: 0.75, of: (n, at) => at === 51, map: h02Key({
      eye: [0.42, -0.29, 0.155, 0.215], glint: 0, nose: [-0.34, 0.06, 0.04], whisker: [0.72, -0.56, 0.61, -0.53, 0.73, -0.72, 0.62, -0.7],
      under: (x, y, ax) => {
        paint(h02Pen(x, y, [0.02, 0.62, 0.04, 0.5, -0.04, 0.3], 0.06), 1);
        paint(min(line(x, y, 0.05, 0.14, 0.04, -0.2, 0.045), disc(x - 0.27, y - 0.03, 0.075, 0.08), disc(x - 0.11, y + 0.56, 0.07, 0.08)), 1);
        paint(min(h02Pen(x, y, [-0.84, -0.1, -0.76, -0.38, -0.62, -0.58], 0.07), h02Pen(x, y, [0.84, 0, 0.78, -0.4, 0.64, -0.58], 0.09), disc(x - 0.7, y + 0.8, 0.16, 0.1)), 1);
      },
      front: (x, z) => paint(min(disc(x - 0.66, z - 0.45, 0.2, 0.18), disc(x + 0.05, z - 0.16, 0.2, 0.06)), 1),
      flank: (x, y, z) => paint(min(disc(y + 0.35, z - 0.62, 0.3, 0.16), disc(y - 0.4, z - 0.75, 0.14, 0.12)), 1),
    }) },
    // White and tan cat in a brown and red hood, with black goggles pushed up on it.
    h02Goggles: { step: 0.75, of: (n, at) => at === 52, map: h02Key({
      eye: [0.45, -0.11, 0.14, 0.2], glint: 0, nose: [-0.14, 0.07, 0.05], whisker: [0.73, -0.36, 0.63, -0.38, 0.72, -0.49, 0.62, -0.49], ear: [0.38, 0.16, 0.08],
      under: (x, y, ax) => {
        paint(max(min(disc(ax - 0.5, y + 0.2, 0.33, 0.35), rect(ax - 0.2, y + 0.02, 0.26, 0.12, 0.05)), -disc(x, y + 0.42, 0.13, 0.34)), 11);
        paint(0.28 - y + 0.02 * sin(ax * 40), 1);
        paint(max(0.28 - y, ax - 0.17), 12);
      },
      over: (x, y, ax) => { const g = disc(ax - 0.33, y - 0.25, 0.2, 0.115); paint(min(g - 0.035, line(ax, y, 0.5, 0.27, 0.95, 0.24, 0.04)), 13); paint(g + 0.035, 14); },
      flank: (x, y, z) => { paint(0.2 - y - 0.5 * (0.7 - z), 1); if (y > 0.8) paint(abs(x) - 0.17, 12); else if (z > 0.5) paint(abs(y - 0.25) - 0.045, 13); },
    }) },
    // Ginger tabby with crosses shining in its green eyes and a white neckerchief.
    h02Tabby: { step: 0.75, of: (n, at) => at === 53, map: h02Key({
      eye: [0.43, -0.2, 0.15, 0.215], glint: 0, nose: [-0.17, 0.055, 0.04], mouth: ['frown', -0.27, 0.11], whisker: h02Whisker,
      under: (x, y, ax) => { paint(max(abs(ax - 0.11) - 0.055, 0.28 - y), 1); paint(max(min(abs(y + 0.1), abs(y + 0.3)) - 0.05, 0.66 - ax), 1); },
      over: (x, y, ax) => paint(min(rect(ax - 0.43, y + 0.2, 0.1, 0.034, 0.02), rect(ax - 0.43, y + 0.2, 0.034, 0.1, 0.02)), 11),
      front: (x, z, ax) => { paint(max(ax * 0.62 - (z - 0.14), z - 0.62), 9); paint(h02Loops(x, ax, z - 0.42), 10); },
      flank: (x, y, z) => paint(max(min(abs(y + 0.1), abs(y + 0.32)) - 0.06, 0.5 - z), 1),
    }) },
    // Cream beast with two dark knobs for ears and a ragged brown mask.
    h02Knobs: { step: 0.7, of: (n, at) => at === 54, map: h02Key({
      high: 0.03, ear: 0, eye: [0.37, -0.12, 0.066], glint: 0, nose: [-0.11, 0.2, 0.075], belly: [0.66, 0.46],
      under: (x, y, ax) => {
        paint(poly(x, y, h02Ragged), 1);
        paint(min(rect(x, y - 0.75, 0.085, 0.24, 0.02), poly(ax, y, [0, 0.66, 0.16, 0.62, 0.13, 0.5, 0, 0.42])), 1);
      },
      solid: (x, y, z, ax) => { if (z > 0.8 && y > 0) melt(egg(ax - 0.52, y - 0.56, z - 1.28, 0.19, 0.19, 0.24), 0.05, 2); },
    }) },
    // White dragon: yellow horns, green mane, barred lilac chest and claw marks on its sides.
    h02Dragon: { step: 0.65, of: (n, at) => at === 55, map: h02Key({
      eye: [0.42, -0.2, 0.125], glint: [0.03, 0.05, 0.045],
      under: (x, y, ax) => {
        paint(max(y + 0.42 + 0.1 * cos((ax - 0.38) * 7.5) * -1, -9), 13);
        paint(poly(ax, y, h02Mane), 1);
      },
      over: (x, y, ax) => {
        paint(line(ax, y, 0.3, -0.06, 0.46, 0.02, 0.034), 11);
        paint(max(ax - 0.17 - 0.25 * (y + 0.3), abs(y + 0.27) - 0.12, 0.018 - abs(every(y + 0.27, 2, 0.08))), 9);
        paint(disc(ax - 0.62, y + 0.34, 0.09, 0.05), 12);
        paint(min(disc(ax - 0.05, y + 0.52, 0.06, 0.055), max(ax - 0.1 - (y + 0.52) * 0.8, y + 0.52)), 12);
      },
      front: (x, z, ax) => {
        paint(max(ax - 0.44 + 0.16 * z, 0.022 - abs(every(z - 0.31, 3, 0.16))), 9);
        for (const b of [0.31, 0.02]) { const m = poly(ax, z - b, h02Claw); paint(m - 0.02, 1); paint(m + 0.04, 0); }
      },
      solid: (x, y, z, ax) => { if (z > 0.8 && y > 0.1) melt(limb(ax, y, z, 0.2, 0.5, 1.2, 0.19, 0.72, 1.44, 0.1, 0.085), 0.04, 14); },
    }) },
    // Shiba: gold above, white muzzle and chest, a blue drop on its tongue.
    h02Shiba: { step: 0.75, of: (n, at) => at === 56, map: h02Key({
      eye: [0.47, -0.38, 0.17, 0, 0.92], glint: [-0.03, 0.06, 0.05],
      under: (x, y, ax) => { paint(min(disc(x, y + 0.66, 0.31, 0.25), y + 0.57 + 0.04 * ax), 9); paint(line(ax, y, 0.26, -0.12, 0.36, -0.06, 0.05), 11); },
      over: (x, y, ax) => { paint(max(disc(x, y + 0.74, 0.09, 0.1), y + 0.72), 12); paint(disc(x - 0.02, y + 0.81, 0.06, 0.05), 13); paint(disc(x, y + 0.5, 0.075, 0.04), 6); paint(h02Cat(ax, y, -0.67, 0.12, 0.032), 7); },
      front: (x, z) => paint(-1, 9),
      flank: (x, y, z) => paint(max(y + 0.6 - 0.2 * (0.6 - z), z - 0.7), 9),
    }) },
    // Tiger roaring: black stripes on the brow, red mouth with two fangs, white belly.
    h02Tiger: { step: 0.75, of: (n, at) => at === 57, map: h02Key({
      eye: [0.41, -0.22, 0.155, 0.2], glint: [0.05, 0.05, 0.055], belly: [0.66, 0.44],
      over: (x, y, ax) => {
        paint(min(line(x, y, 0, 0.78, 0, 0.1, 0.055), line(ax, y, 0, 0.54, 0.24, 0.58, 0.055), line(ax, y, 0, 0.29, 0.18, 0.26, 0.055)), 11);
        paint(max(ax - 0.27, y + 0.48, -0.8 - y - 0.05 * cos(ax * 24)), 12);
        paint(max(abs(ax - 0.21) - 0.05 - 0.6 * (y + 0.5), y + 0.47, -0.6 - y), 5);
        paint(min(disc(x, y + 0.38, 0.07, 0.05), h02Cat(ax, y, -0.45, 0.14, 0.036)), 7);
        paint(min(h02Pen(ax, y, [0.62, -0.42, 0.7, -0.42, 0.8, -0.34], 0.042), h02Pen(ax, y, [0.6, -0.68, 0.7, -0.69, 0.8, -0.62], 0.042)), 8);
      },
    }) },
    // Pink cat with red ears, a white band over its brow, plain green eyes, two crosses for a bow.
    h02Band: { step: 0.75, of: (n, at) => at === 58, map: h02Key({
      eye: [0.44, -0.31, 0.175, 0.2, 0.92], glint: 0, nose: [-0.37, 0.06, 0.036], whisker: [0.8, -0.58, 0.67, -0.6, 0.79, -0.77, 0.67, -0.74], ear: [0.24, 0.24, 0.12],
      under: (x, y, ax) => paint(min(h02Pen(ax, y, [0, 0.29, 0.4, 0.24, 0.62, 0.17], 0.045), line(ax, y, 0.5, 0.18, 0.46, 0.1, 0.035)), 11),
      front: (x, z, ax) => paint(min(line(ax, z, 0.02, 0.3, 0.2, 0.46, 0.036), line(ax, z, 0.02, 0.46, 0.2, 0.3, 0.036)), 10),
    }) },
    // Pale yellow pup with white ear patches, amber tears, a red bow and a pink belly.
    h02Tears: { step: 0.75, of: (n, at) => at === 59, map: h02Key({
      patch: 1, ear: [0.24, 0.18, 0.09], eye: [0.43, -0.21, 0.145], glint: [0.05, 0.05, 0.05], nose: [-0.27, 0.07, 0.042], belly: [0.62, 0.36],
      under: (x, y, ax) => { paint(min(disc(x, y + 0.48, 0.31, 0.25), disc(ax - 0.52, y + 0.42, 0.2, 0.2), disc(ax - 0.26, y + 0.01, 0.075, 0.09)), 1); paint(line(ax, y, 0.5, -0.36, 0.45, -0.58, 0.055), 11); },
      over: (x, y, ax) => { paint(max(disc(x, y + 0.5, 0.08, 0.09), y + 0.47), 12); paint(h02Pen(ax, y, [0, -0.46, 0.1, -0.44, 0.18, -0.38], 0.038), 7); },
      front: (x, z, ax) => paint(h02Tie(x, ax, z - 0.4, 1.0), 10),
    }) },
    // Yellow hamster of a cat: round ears drawn in black, a tuft on its crown, a cream snout and belly.
    h02Tuft: { step: 0.7, of: (n, at) => at === 60, map: h02Key({
      ear: 0, eye: [0.45, -0.1, 0.075], glint: 0, belly: [0.6, 0.5], whisker: [0.76, -0.22, 0.6, -0.27, 0.75, -0.42, 0.6, -0.45],
      under: (x, y, ax) => {
        const e = max(disc(ax - 0.55, y - 0.44, 0.165, 0.2), 0.34 - y);
        paint(e, 2); paint(disc(ax - 0.55, y - 0.41, 0.1, 0.135), 1);
        paint(min(disc(ax - 0.18, y + 0.24, 0.19, 0.16), disc(x, y + 0.13, 0.2, 0.12)), 11);
      },
      over: (x, y) => paint(disc(x, y + 0.06, 0.09, 0.05), 6),
      solid: (x, y, z) => { if (z > 0.8 && y > -0.1) melt(min(limb(x, y, z, -0.15, 0.4, 1.14, -0.02, 0.55, 1.2, 0.08, 0.1), limb(x, y, z, 0.02, 0.4, 1.14, 0.12, 0.62, 1.23, 0.07, 0.1)), 0.05, 0); },
    }) },
    // Cream pup with pink ears and a small flat mouth.
    h02Cream: { step: 0.75, of: (n, at) => at === 61, map: h02Key({
      ear: [0.2, 0.24, 0.12], eye: [0.42, -0.27, 0.065], glint: 0, nose: [-0.18, 0.06, 0.035],
      under: (x, y, ax) => paint(min(disc(x, y + 0.31, 0.27, 0.18), disc(ax - 0.29, y + 0.07, 0.07, 0.055)), 11),
      over: (x, y) => paint(line(x, y, -0.15, -0.34, 0.15, -0.34, 0.036), 7),
      front: () => paint(-1, 9),
    }) },
    // Black cat laughing with its fangs showing, lilac ears, red bow.
    h02Laugh: { step: 0.75, of: (n, at) => at === 62, map: h02Key({
      ear: [0.15, 0.33, 0.165], eye: [0.41, -0.16, 0.15, 0.24], glint: 0, nose: [-0.27, 0.065, 0.045], whisker: [0.78, -0.46, 0.6, -0.5, 0.78, -0.7, 0.6, -0.66],
      over: (x, y, ax) => {
        const m = max(disc(x, y + 0.48, 0.42, 0.28), y + 0.42);
        paint(m, 7); paint(max(disc(x, y + 0.72, 0.25, 0.12), m + 0.02), 11);
        paint(max(abs(ax - 0.23) - 0.03 - 0.5 * (y + 0.56), y + 0.42, -0.58 - y), 12);
      },
      front: (x, z, ax) => paint(h02Tie(x, ax, z - 0.36, 1.2), 10),
    }) },
    // White terrier with heavy brows, a black nose and curls drawn on its cheeks.
    h02Terrier: { step: 0.75, of: (n, at) => at === 63, map: h02Key({
      eye: [0.36, -0.14, 0.075], glint: 0,
      under: (x, y, ax) => { paint(disc(ax - 0.46, y + 0.31, 0.09, 0.065), 11); paint(max(disc(x, y + 0.5, 0.11, 0.16), y + 0.46), 12); },
      over: (x, y, ax) => {
        paint(line(ax, y, 0.27, -0.06, 0.5, 0.05, 0.042), 13); paint(disc(x, y + 0.31, 0.095, 0.075), 6);
        paint(min(h02Cat(ax, y, -0.42, 0.18, 0.036), line(x, y, 0, -0.3, 0, -0.42, 0.034)), 7);
        paint(h02Pen(ax, y, [0.68, -0.32, 0.74, -0.37, 0.7, -0.47, 0.76, -0.53, 0.71, -0.62, 0.74, -0.7], 0.034), 8);
      },
    }) },
    // Charcoal cat with a white face, red eyes and pink blushes.
    h02Mask: { step: 0.75, of: (n, at) => at === 64, map: h02Key({
      ear: [0.24, 0.23, 0.11], mouth: ['cat', -0.36, 0.13],
      under: (x, y) => paint(rect(x, y + 0.29, 0.7, 0.46, 0.4), 11),
      over: (x, y, ax) => { const e = disc(ax - 0.33, y + 0.17, 0.1, 0.08); paint(e, 4); paint(e + 0.03, 3); paint(e + 0.062, 4); paint(h02Pen(ax, y, [0.42, -0.34, 0.56, -0.29, 0.68, -0.32, 0.76, -0.38], 0.04), 12); },
    }) },
    // Green bear: ears drawn as black arches, yellow-green snout and belly, claws on its flanks.
    h02Bear: { step: 0.75, of: (n, at) => at === 65, map: h02Key({
      ear: 0, eye: [0.44, -0.16, 0.15, 0, 0.88], glint: [-0.03, 0.05, 0.05],
      under: (x, y, ax) => { paint(max(abs(hypot(ax - 0.56, y - 0.33) - 0.14) - 0.036, 0.29 - y), 11); paint(disc(x, y + 0.39, 0.32, 0.22), 9); paint(disc(x, y + 0.92, 0.52, 0.22), 9); paint(max(disc(x, y + 0.37, 0.11, 0.12), y + 0.33), 12); },
      over: (x, y, ax) => paint(min(h02Pen(ax, y, [0, -0.23, 0.09, -0.31, 0.22, -0.28], 0.034)), 7),
      front: (x, z, ax) => paint(ax - 0.54, 9),
      flank: (x, y, z) => paint(min(line(y, z, -0.28, 0.5, -0.4, 0.38, 0.035), line(y, z, 0, 0.5, -0.12, 0.38, 0.035), line(y, z, 0.28, 0.5, 0.16, 0.38, 0.035)), 11),
    }) },
    // Purple cat dribbling green slime, green ears and belly.
    h02Slime: { step: 0.75, of: (n, at) => at === 66, map: h02Key({
      eye: [0.43, -0.25, 0.18, 0.23], glint: [-0.09, 0.08, 0.05], nose: [-0.34, 0.055, 0.035], belly: [0.66, 0.36], whisker: [0.8, -0.54, 0.65, -0.57, 0.79, -0.75, 0.65, -0.7],
      under: (x, y, ax) => paint(max(abs(ax - 0.14) - 0.055, 0.26 - y), 1),
      over: (x, y, ax) => { paint(max(ax - 0.2, y + 0.5, -0.7 - y - 0.06 * cos(x * 32)), 11); paint(h02Cat(ax, y, -0.46, 0.11, 0.034), 7); },
    }) },
    // Brown beaver: cream mask, dark snout, two teeth, a black ribbon and folded paws.
    h02Beaver: { step: 0.75, of: (n, at) => at === 67, map: h02Key({
      ear: 0, belly: [0.58, 0.28],
      under: (x, y, ax) => { paint(min(disc(x, y + 0.13, 0.46, 0.36), disc(ax - 0.42, y + 0.22, 0.27, 0.3)), 11); paint(disc(x, y + 0.56, 0.44, 0.2), 12); },
      over: (x, y, ax, s) => {
        paint(disc(ax - 0.42, y + 0.26, 0.08, 0.13), 4); paint(disc(x - s * 0.42 + 0.01, y + 0.2, 0.045, 0.045), 5);
        paint(max(ax - 0.05 - 0.6 * (y + 0.47), abs(y + 0.44) - 0.05), 6);
        paint(max(ax - 0.12 - 0.3 * (y + 0.72), abs(y + 0.74) - 0.09), 5); paint(h02Cat(ax, y, -0.6, 0.13, 0.028), 7);
      },
      front: (x, z, ax) => { paint(h02Loops(x, ax, z - 0.5), 10); paint(h02Pen(ax, z, [0.48, 0.4, 0.56, 0.34, 0.68, 0.34, 0.8, 0.44, 0.88, 0.4], 0.036), 13); },
    }) },
    // White cat with brown ear patches, brown eyes and a sad mouth; a winged gold brooch on the front.
    h02Brooch: { step: 0.75, of: (n, at) => at === 68, map: h02Key({
      patch: 1, eye: [0.4, -0.32, 0.155], nose: [-0.29, 0.045, 0.03], mouth: ['frown', -0.43, 0.14],
      under: (x, y, ax) => paint(disc(ax - 0.29, y + 0.03, 0.065, 0.055), 11),
      front: (x, z, ax) => { paint(poly(ax, z, [0.16, 0.34, 0.6, 0.44, 0.5, 0.3, 0.2, 0.26]) - 0.015, 12); paint(disc(x, z - 0.32, 0.13, 0.07), 10); },
    }) },
    // The moon cat, awake: violet, or white with a paler moon and no bow.
    h02Moonlit: { step: 0.75, of: (n, at) => at === 69 || at === 70, map: h02Key({
      ear: [0.11, 0.26, 0.135], eye: [0.44, -0.37, 0.165, 0, 0.92], nose: [-0.44, 0.05, 0.036], mouth: ['cat', -0.53, 0.125], whisker: h02Whisker,
      over: (x, y) => paint(h02Moon(x, y + 0.04, 0.18), 11),
      front: (x, z, ax) => paint(h02Loops(x, ax, z - 0.34), 10),
    }) },
    // Brown cat with orange ear patches, gold blossoms in its eyes, a gold drop on its brow, gold on its sides.
    h02Amber: { step: 0.75, of: (n, at) => at === 71, map: h02Key({
      patch: 1, ear: [0.27, 0.16, 0.095], eye: [0.42, -0.29, 0.165], glint: 0, nose: [-0.27, 0.04, 0.032], mouth: ['frown', -0.38, 0.13], whisker: h02Whisker,
      over: (x, y, ax, s) => { paint(min(disc(x, y - 0.08, 0.075, 0.07), max(ax - (0.24 - y) * 0.55, 0.09 - y)), 11); const u = abs(x - s * 0.42 + 0.05), w = abs(y + 0.24); paint(hypot(u - 0.036, w - 0.036) - 0.036, 11); },
      front: (x, z, ax) => { const d = abs(ax - 0.56) * 0.6 + abs(z - 0.33) - 0.15; paint(d, 11); paint(d + 0.06, 0); paint(d + 0.12, 11); paint(h02Loops(x, ax, z - 0.35), 10); },
      flank: (x, y, z) => { const d = disc(y - 0.15, z - 0.58, 0.36, 0.13); paint(d - 0.03, 10); paint(d + 0.02, 11); },
    }) },
    // The moon cat asleep, lilac, with a winged bow.
    h02Dozing: { step: 0.75, of: (n, at) => at === 72, map: h02Key({
      ear: [0.11, 0.26, 0.135], mouth: ['cat', -0.5, 0.1], nose: [-0.38, 0.05, 0.034], whisker: [0.7, -0.42, 0.56, -0.46, 0.7, -0.62, 0.56, -0.61],
      over: (x, y, ax) => { paint(h02Moon(x, y, 0.18), 11); paint(disc(ax - 0.3, y + 0.12, 0.07, 0.055), 12); paint(line(ax, y, 0.3, -0.38, 0.43, -0.42, 0.042), 4); },
      front: (x, z, ax) => { paint(min(poly(ax, z, [0.2, 0.32, 0.52, 0.46, 0.56, 0.36, 0.24, 0.26]) - 0.02, line(ax, z, 0.26, 0.24, 0.42, 0.18, 0.035)), 10); paint(disc(x, z - 0.32, 0.15, 0.08), 13); },
    }) },
    // Yellow cat with outlined almond eyes, tongue out, long arms drawn round the front.
    h02Lanky: { step: 0.75, of: (n, at) => at === 73, map: h02Key({
      ear: 0,
      over: (x, y, ax) => {
        const e = max(hypot(ax - 0.4, y + 0.52) - 0.34, hypot(ax - 0.4, y + 0.2) - 0.34);
        paint(e, 7); paint(e + 0.045, 3); paint(disc(ax - 0.4, y + 0.36, 0.125, 0.19), 4);
        const t = max(ax - 0.13, disc(x, y + 0.68, 0.14, 0.17), y + 0.6);
        paint(t - 0.025, 7); paint(t + 0.025, 11); paint(h02Cat(ax, y, -0.57, 0.1, 0.034), 7);
      },
      front: (x, z, ax) => paint(h02Pen(ax, z, [1, 0.42, 0.8, 0.34, 0.3, 0.3, 0.24, 0.23, 0.3, 0.17, 0.8, 0.18, 1, 0.26], 0.03), 12),
      flank: (x, y, z) => { if (x > 0) paint(min(h02Pen(y, z, [-0.9, 0.42, -0.72, 0.5, 0.1, 0.55], 0.03), h02Pen(y, z, [-0.9, 0.26, -0.66, 0.36, 0.1, 0.4], 0.03)), 12); },
    }) },
    // Water cat: blue blots over its ears, falling drops, a yellow moon and yellow pupils.
    h02Rain: { step: 0.75, of: (n, at) => at === 74, map: h02Key({
      ear: [0.18, 0.21, 0.12], eye: [0.45, -0.38, 0.18, 0.25], glint: 0, nose: [-0.4, 0.06, 0.036], whisker: [0.76, -0.62, 0.62, -0.66, 0.75, -0.8, 0.63, -0.77],
      under: (x, y, ax) => {
        paint(min(disc(ax - 0.62, y - 0.4, 0.4, 0.24), disc(ax - 0.42, y - 0.62, 0.27, 0.24), disc(ax - 0.44, y - 0.2, 0.17, 0.14)), 1);
        const drop = (u, w, r) => min(disc(u, w, r, r), max(abs(u) - (r * 2.6 - w) * 0.38, -w));
        paint(min(drop(ax - 0.73, y + 0.04, 0.065), drop(ax - 0.27, y - 0.04, 0.045)), 1);
      },
      over: (x, y, ax, s) => { paint(h02Moon(x, y - 0.05, 0.17), 11); paint(disc(ax - 0.45, y + 0.38, 0.075, 0.075), 11); paint(disc(x - s * 0.45 + 0.1, y + 0.29, 0.06, 0.055), 5); },
      front: (x, z, ax) => paint(disc(ax - 0.55, z, 0.42, 0.13), 12),
    }) },
    // White cat with pale yellow halos round its black eyes, a small round mouth, a black ribbon.
    h02Halo: { step: 0.75, of: (n, at) => at === 76, map: h02Key({
      ear: [0.13, 0.25, 0.13], eye: [0.43, -0.32, 0.185, 0.225], glint: 0, nose: [-0.35, 0.05, 0.028], whisker: h02Whisker,
      over: (x, y) => { paint(h02Moon(x, y + 0.01, 0.17), 11); paint(disc(x, y + 0.54, 0.085, 0.06), 7); },
      front: (x, z, ax) => { paint(disc(ax - 0.62, z - 0.3, 0.16, 0.08), 12); paint(h02Loops(x, ax, z - 0.34), 10); },
      flank: (x, y, z) => paint(min(disc(y - 0.3, z - 0.6, 0.16, 0.08), disc(y + 0.3, z - 0.35, 0.2, 0.08)), 12),
    }) },
    // Red cat with stars in its eyes, a blue stream down one cheek, gold diamonds on a black front.
    h02Stream: { step: 0.75, of: (n, at) => at === 77, map: h02Key({
      ear: [0.11, 0.29, 0.14], eye: [0.43, -0.38, 0.185, 0.245], glint: 0, nose: [-0.4, 0.06, 0.04],
      over: (x, y, ax, s) => {
        const u = abs(x - s * 0.43 + 0.09), w = abs(y + 0.31); paint(min(u, w) * 2.2 + max(u, w) - 0.1, 5);
        paint(line(ax, y, 0.68, -0.62, 0.54, -0.67, 0.036), 8);
        paint(h02Pen(x, y, [0.34, -0.62, 0.42, -0.7, 0.52, -0.73, 0.66, -0.84], 0.05), 11);
      },
      front: (x, z) => { paint(-1, 9); paint(0.52 - x + 1.5 * (z - 0.1), 12); paint(min(abs(every(x + 0.05, 4, 0.44)) * 0.75 + abs(z - 0.42), abs(x - 0.1) * 0.75 + abs(z - 0.17)) - 0.11, 10); },
      flank: (x, y, z) => { if (x > 0) paint(max(z - 0.45 - 0.6 * (-0.4 - y), y + 0.1), 12); },
    }) },
    // Pink cat with blank white eyes ringed in violet and a red ball on its brow.
    h02Pearl: { step: 0.75, of: (n, at) => at === 78, map: h02Key({
      ear: [0.07, 0.24, 0.125], eye: [0.46, -0.43, 0.19, 0.245], glint: 0, nose: [-0.49, 0.05, 0.03], whisker: [0.75, -0.68, 0.6, -0.73, 0.74, -0.84, 0.62, -0.81],
      over: (x, y) => { paint(disc(x, y + 0.13, 0.1, 0.1), 11); paint(disc(x + 0.035, y + 0.09, 0.034, 0.034), 5); },
    }) },
    // Half white with one black eye, half black with a grey ear and a red bat where the other eye would be.
    h02Halves: { step: 0.75, of: (n, at) => at === 79, map: h02Key({
      ear: [0.11, 0.21, 0.13],
      under: (x, y) => { paint(0.04 - x, 1); paint(disc(x - 0.08, y + 0.38, 0.2, 0.17), 23); },
      over: (x, y) => {
        if (x < 0.04 && material() === 2) paint(-1, 0);
        paint(disc(x + 0.42, y + 0.36, 0.165, 0.165), 4); paint(disc(x - 0.07, y + 0.33, 0.055, 0.034), 6);
        const u = abs(x - 0.55), w = y + 0.36; paint(max(u - 0.2, w - 0.04 - 0.5 * u, -0.1 - w + 0.05 * cos(u * 40)), 11);
      },
      front: (x, z) => { paint(max(0.04 - x, 0.2 - z + 0.12 * max(0, x)), 1); paint(line(x, z, 0.1, 0.12, 0.24, 0.12, 0.034), 4); },
      flank: (x, y, z) => { if (x > 0) paint(-1, 1); },
      solid: (x, y, z) => { if (y > 0.7 && dist() < 0.05) paint(0.04 - x, 1); },
    }) },
    // White festival cat: violet ears, a golden forelock, pink and blue brush strokes, red flashes on the front.
    h02Festival: { step: 0.75, of: (n, at) => at === 80, map: h02Key({
      ear: [0.04, 0.26, 0.125], eye: [0.42, -0.14, 0.065], glint: 0,
      over: (x, y, ax) => {
        paint(poly(x, y, h02Lock) - 0.012, 11);
        paint(disc(ax - 0.56, y + 0.18, 0.045, 0.04), 12); paint(line(ax, y, 0.32, -0.39, 0.42, -0.36, 0.036), 13);
        paint(h02Pen(ax, y, [0.32, -0.49, 0.28, -0.56, 0.14, -0.57, 0, -0.62], 0.036), 7);
        paint(h02Pen(ax, y, [0.72, -0.32, 0.69, -0.44, 0.58, -0.51, 0.44, -0.51], 0.042), 12);
        paint(h02Pen(ax, y, [0.68, -0.66, 0.56, -0.7, 0.43, -0.65], 0.036), 8);
      },
      front: (x, z, ax) => paint(h02Pen(ax, z, [0.18, 0.24, 0.46, 0.38, 0.4, 0.26, 0.7, 0.42], 0.034), 10),
    }) },
    // Brown cat glowering from an olive mask, dark tufts over its green eyes.
    h02Glower: { step: 0.75, of: (n, at) => at === 81, map: h02Key({
      ear: [0.13, 0.25, 0.135], mouth: ['frown', -0.51, 0.11], belly: [0.66, 0.26],
      under: (x, y, ax) => { paint(disc(ax - 0.52, y - 0.48, 0.24, 0.2), 1); paint(min(disc(x, y + 0.4, 0.6, 0.28), disc(x, y + 0.2, 0.27, 0.22)), 1); },
      over: (x, y, ax) => {
        const e = disc(ax - 0.36, y + 0.36, 0.18, 0.2), lid = y + 0.36 - 0.35 * (ax - 0.36) - 0.06;
        paint(max(e, lid), 3); paint(max(disc(ax - 0.36, y + 0.32, 0.115, 0.15), lid), 4);
        paint(min(line(ax, y, 0.2, -0.24, 0.56, -0.2, 0.042), line(ax, y, 0.26, -0.18, 0.42, -0.04, 0.04)), 4);
        paint(disc(ax - 0.13, y + 0.28, 0.05, 0.06), 11); paint(disc(x, y + 0.41, 0.045, 0.028), 6);
        paint(min(line(ax, y, 0.5, -0.6, 0.58, -0.7, 0.036), line(ax, y, 0.38, -0.64, 0.46, -0.76, 0.036)), 8);
      },
    }) },
    // Black cat behind a white spirit mask with lilac streaks; the second one holds out a lump of gold.
    h02Spirit: { step: 0.75, of: (n, at) => at === 82, map: h02Spirit() },
    h02Gold: { step: 0.75, of: (n, at) => at === 83, map: h02Spirit((x, z, ax) => { paint(line(ax, z, 0.66, 0.38, 0.4, 0.26, 0.1), 9); paint(rect(x, z - 0.32, 0.34, 0.14, 0.03), 10); }) },
  },
};

// --- shirouu.kaps: Customs / Commissions, places 84 to 119 ------------------------------------------
// A glossy key whose back edge rises into two small ears, with a face painted on the sloping top and a belly, bow or
// paws on the front. One blank, five kinds of ears; every place has its own painting.

// Height, half width, distance from the middle, and where along the key the ears start and are full grown.
const h03Ears = { cat: [0.29, 0.25, 0.51, 0.02, 0.66], low: [0.13, 0.27, 0.51, 0.1, 0.66], frog: [0.34, 0.34, 0.45, -0.05, 0.62], none: [0, 1, 0, 0, 1], peak: [0.3, 0.3, 0, -0.1, 0.7] };
/** Height of the top above (x, y). */
const h03Roof = ([h, w, c, a, b], ax, y) => { const k = (ax - c) / w; return 0.99 + 0.35 * y + h * Math.exp(-k * k) * smooth(a, b, y); };
const h03Blank = (ear, x, y, z) => {
  const ax = abs(x), t = clamp(z / 1.3), w = 1 - 0.25 * t - 0.02 * t * t, r = 0.22;
  const p = ax - w + r, q = abs(y - 0.02) - w + r, side = (hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.95;
  return smax(smax(side, (z - h03Roof(ear, ax, y)) * 0.8, 0.13), -z, 0.04);
};

/**
 * A painting: rows of [0, part, x, y, a, b] oval, [1, part, r, x, y, …] stroke, [2, part, x, y, …] outline, later ones on top.
 * It lies unrolled on the key: the top as it is seen from above, and the four sides folded out round it.
 */
const h03Ink = (list) => {
  const rows = list.map(([kind, m, ...v]) => {
    const o = kind === 1 ? 1 : 0, r = kind === 1 ? v[0] : 0, X = [], Y = [];
    if (kind === 0) X.push(v[0] - v[2], v[0] + v[2]), Y.push(v[1] - v[3], v[1] + v[3]); else for (let i = o; i < v.length; i += 2) X.push(v[i]), Y.push(v[i + 1]);
    return { kind, m, v, x0: min(...X) - r, x1: max(...X) + r, y0: min(...Y) - r, y1: max(...Y) + r };
  });
  return (x, y) => {
    for (const { kind, m, v, x0, x1, y0, y1 } of rows) {
      if (x < x0 || x > x1 || y < y0 || y > y1) continue;
      if (kind === 0) paint(hypot((x - v[0]) / v[2], (y - v[1]) / v[3]) - 1, m);
      else if (kind === 2) paint(poly(x, y, v), m);
      else for (let i = 1; i < v.length - 2; i += 2) paint(line(x, y, v[i], v[i + 1], v[i + 2], v[i + 3], v[0]), m);
    }
  };
};
/**
 * The key with its ears and its painting; `lid` lets the color of the top run over the edge, `more` adds what stands proud.
 * `flat` is the part for the flat of the face: the body's color without the glare, so that the painting stays readable from every side.
 */
const h03Key = (kind, ink, { lid, more, flat = 23 } = {}) => (x, y, z) => {
  const ear = h03Ears[kind];
  begin();
  add(h03Blank(ear, x, y, z), 0);
  if (dist() < 0.05) {
    const fall = max(0, h03Roof(ear, abs(x), y) - z), side = abs(x) > abs(y);
    if (lid && fall < lid) paint(-1, 12);
    if (fall < 0.12) paint(kind === 'none' ? rect(x, y + 0.03, 0.7, 0.72, 0.16) : rect(x, y + 0.31, 0.7, 0.46, 0.16), flat);
    ink(side ? x + sign(x) * fall : x, side ? y : y + sign(y) * fall);
  }
  if (more) more(x, y, z);
  return dist();
};

// The slime ends in a point with a dark stalk curling off it.
const h03Stalk = (x, y, z) => { if (y > 0.2 && z > 1.1) add(tube(x, y, z, [0, 0.62, 1.4, 0.07, -0.02, 0.62, 1.58, 0.045, -0.12, 0.6, 1.64, 0.04, -0.24, 0.56, 1.62, 0.03]), 2); };
// The eyepatch: a cord slung across the brow and a three-cornered patch with hearts on it.
const H03_SLING = [0.02, 0.0, 0.72, -0.1, 0.44, -0.7], H03_HEARTS = [0.2, -0.12, 0.42, -0.1, 0.6, -0.16, 0.32, -0.28, 0.5, -0.3, 0.42, -0.46];
const h03Sling = (x, y, z) => {
  if (y > 0.4 || y < -0.85 || z < 0.5 || dist() > 0.12) return;
  const p = poly(x, y, H03_SLING) - 0.03;
  raise(p, 0.04, 14);
  if (p < 0) {
    paint(max(-0.055 - p, y + 0.62 - 1.5 * x), 13);
    for (let i = 0; i < 12; i += 2) { const u = abs(x - H03_HEARTS[i]), v = y - H03_HEARTS[i + 1]; paint(min(hypot(u - 0.036, v - 0.025) - 0.045, max(u * 0.75 + abs(v) * 0.6 - 0.05, v - 0.02)), 15); }
  }
  raise(line(x, y, -0.8, 0.12, 0.8, -0.03, 0.06), 0.07, 13);
};
// Place 106: a pink seal in a rabbit's hood, seen from the front: the hood lies on the brow, a white bib and a red tie below.
const h03Rabbit = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.66, 0.2, 1.16, 0.32, 0.24), 0);
  if (dist() > 0.7) return dist() - 0.3;
  melt(ball(x, y - 0.62, z - 1.16, 0.2), 0.1, 0);
  const edge = 0.26 - 0.28 * x * x;
  if (z > 0.6) {
    raise(max(edge - v, y - 0.34, ax - 0.86) - 0.03, 0.07, 2, 0.09);
    const e = limb(ax, y, z, 0.17, 0.08, 1.12, 0.22, 0.12, 1.5, 0.16, 0.2);
    melt(e, 0.08, 2);
    if (e < 0.03) paint(max(disc(ax - 0.22, v - 0.76, 0.075, 0.13), 0.05 - n), 1);
  }
  if (y < 0 && n > 0 && dist() < 0.06 && material() === 0) {
    paint(rect(x, v + 0.12, 0.84, 0.36, 0.14), 23);
    paint(disc(ax - 0.5, v + 0.2, 0.14, 0.125), 10);
    paint(min(disc(ax - 0.1, v + 0.16, 0.14, 0.12), disc(x, v + 0.13, 0.12, 0.1)), 4);
    paint(rect(x, v + 0.07, 0.05, 0.035, 0.01), 7);
    paint(disc(ax - 0.38, v + 0.05, 0.062), 5);
    paint(disc(ax - 0.27, v - 0.09, 0.055), 4);
    paint(min(line(ax, v, 0.7, 0.0, 0.82, 0.02, 0.036), line(ax, v, 0.71, -0.12, 0.83, -0.12, 0.036)), 4);
  }
  if (z < 0.5) {
    if (y < -0.4 && ax < 0.96 + 0.05 * z) paint(z - 0.34 + 1.6 * max(0, 0.22 - ax) ** 1.5 + 0.12 * ax * ax, 12);
    if (y < -0.5) paint(min(max(abs(x) - 0.05 - 0.25 * max(0, 0.32 - z), z - 0.36), disc(x, z - 0.36, 0.07, 0.06)), 13);
  }
  return dist();
};

// The paintings, traced from the photos.
// A black cat: mauve ears, ringed eyes, a red bow on the front.
const h03Jiji = h03Ink([
  [2, 1, -0.52, 0.47, -0.31, 0.19, -0.66, 0.13], [2, 1, 0.54, 0.47, 0.67, 0.14, 0.31, 0.2], [0, 4, -0.43, -0.22, 0.28, 0.22], [0, 5, -0.43, -0.21, 0.21, 0.16], [0, 4, 0.42, -0.22, 0.28, 0.22], [0, 5, 0.42, -0.22, 0.21, 0.16], [1, 7, 0.04, -0.03, -0.25, 0.04, -0.25], [1, 9, 0.04, -0.75, -0.43, -0.62, -0.47], [1, 9, 0.04, -0.77, -0.6, -0.62, -0.58], [1, 9, 0.04, 0.58, -0.48, 0.77, -0.43], [1, 9, 0.04, 0.58, -0.58, 0.77, -0.62], [2, 13, -0.57, -0.96, -0.34, -1, -0.12, -1.17, -0.15, -1.27, -0.31, -1.38, -0.53, -1.4, -0.51, -1.18], [2, 13, 0.53, -1.01, 0.33, -1, 0.15, -1.17, 0.18, -1.28, 0.33, -1.38, 0.52, -1.38, 0.49, -1.19], [0, 13, 0.01, -1.18, 0.08, 0.1],
]);
// A soot sprite on an earless key: two goggling eyes, stars round the sides.
const h03Soot = h03Ink([
  [0, 4, -0.31, -0.01, 0.27, 0.24], [0, 4, 0.31, -0.03, 0.27, 0.23], [0, 5, -0.2, -0.01, 0.09, 0.08], [0, 5, 0.22, -0.02, 0.09, 0.08], [0, 9, -0.59, -0.31, 0.04, 0.07], [0, 9, -0.72, -0.32, 0.04, 0.07], [0, 9, 0.51, -0.3, 0.04, 0.07], [0, 9, 0.64, -0.3, 0.04, 0.07], [2, 13, -0.32, -1.1, -0.14, -1.11, -0.03, -0.95, 0.04, -1.1, 0.22, -1.12, 0.11, -1.25, 0.19, -1.42, 0.04, -1.39, -0.06, -1.49, -0.13, -1.39, -0.31, -1.43, -0.24, -1.25], [0, 7, -0.42, -0.99, 0.04, 0.06], [0, 7, -0.77, -1.23, 0.04, 0.06], [0, 7, 0.52, -1.16, 0.04, 0.06], [2, 14, 1.39, 0.36, 1.28, 0.41, 1.27, 0.52, 1.2, 0.44, 1.08, 0.46, 1.14, 0.36, 1.08, 0.26, 1.2, 0.28, 1.27, 0.2, 1.28, 0.31], [2, 15, 1.45, -0.42, 1.34, -0.37, 1.33, -0.26, 1.26, -0.34, 1.14, -0.32, 1.2, -0.42, 1.14, -0.52, 1.26, -0.5, 1.33, -0.58, 1.34, -0.47], [2, 13, -1.05, 0.36, -1.16, 0.41, -1.17, 0.52, -1.24, 0.44, -1.36, 0.46, -1.3, 0.36, -1.36, 0.26, -1.24, 0.28, -1.17, 0.2, -1.16, 0.31], [0, 7, 1, 0, 0.04, 0.04], [0, 7, 1.45, 0.1, 0.04, 0.04], [0, 7, 1.42, -0.75, 0.04, 0.04], [0, 7, -1.1, -0.1, 0.04, 0.04], [0, 7, -1.4, -0.4, 0.04, 0.04], [0, 7, -1, -0.55, 0.04, 0.04],
]);
// An orange tiger with a second face, a brown one, in its open mouth.
const h03Tiger = h03Ink([
  [1, 11, 0.06, -0.17, 0.76, -0.14, 0.31], [1, 11, 0.06, 0, 0.77, 0.01, 0.25], [1, 11, 0.05, 0.18, 0.77, 0.12, 0.36], [2, 1, -0.37, 0.26, -0.38, 0.21, -0.41, 0.18, -0.46, 0.17, -0.54, 0.17, -0.59, 0.18, -0.62, 0.21, -0.63, 0.26, -0.61, 0.31, -0.58, 0.34, -0.53, 0.35, -0.45, 0.35, -0.4, 0.34, -0.37, 0.31], [2, 1, 0.68, 0.31, 0.66, 0.26, 0.63, 0.23, 0.58, 0.21, 0.5, 0.21, 0.45, 0.23, 0.42, 0.26, 0.42, 0.31, 0.43, 0.36, 0.46, 0.38, 0.51, 0.4, 0.59, 0.4, 0.64, 0.38, 0.67, 0.36], [2, 11, -0.85, 0.06, -0.64, 0.07, -0.55, 0.02, -0.64, -0.03, -0.86, -0.06], [1, 11, 0.04, -0.84, -0.15, -0.62, -0.14], [2, 11, 0.9, 0.11, 0.72, 0.13, 0.61, 0.08, 0.7, 0.01, 0.9, -0.01], [1, 11, 0.04, 0.68, -0.1, 0.89, -0.09], [1, 5, 0.04, -0.32, 0.07, -0.26, 0.09], [1, 5, 0.04, 0.29, 0.09, 0.35, 0.08], [2, 4, 0.2, 0.01, 0.18, -0.07, 0.13, -0.11, 0.06, -0.13, -0.07, -0.13, -0.14, -0.11, -0.18, -0.07, -0.19, 0.01, -0.17, 0.08, -0.12, 0.12, -0.04, 0.15, 0.08, 0.15, 0.15, 0.12, 0.19, 0.08], [0, 11, 0.01, 0.09, 0.05, 0.03], [2, 2, 0.59, -0.32, 0.53, -0.48, 0.4, -0.57, 0.17, -0.61, -0.19, -0.61, -0.4, -0.57, -0.52, -0.48, -0.56, -0.32, -0.5, -0.17, -0.36, -0.08, -0.14, -0.03, 0.22, -0.03, 0.44, -0.08, 0.56, -0.17], [0, 10, -0.34, -0.45, 0.14, 0.11], [0, 10, 0.35, -0.45, 0.14, 0.11], [0, 5, -0.24, -0.29, 0.05, 0.06], [0, 5, 0.28, -0.29, 0.05, 0.06], [1, 8, 0.04, -0.15, -0.36, -0.11, -0.41, -0.04, -0.4, 0.01, -0.35, 0.07, -0.4, 0.13, -0.41, 0.19, -0.36], [2, 12, 0.55, -1.7, 0.52, -1.95, 0.38, -2.14, 0.16, -2.24, -0.11, -2.24, -0.34, -2.14, -0.49, -1.95, -0.55, -1.7, -0.51, -1.45, -0.36, -1.26, -0.15, -1.16, 0.11, -1.16, 0.33, -1.26, 0.49, -1.45], [1, 11, 0.04, -0.83, -0.71, -0.82, -0.96, -0.69, -1.22], [1, 11, 0.04, -0.95, -0.93, -0.86, -1.34, -0.63, -1.55], [1, 11, 0.04, 0.89, -0.6, 0.85, -0.89, 0.64, -1.22], [1, 11, 0.04, 0.94, -0.87, 0.85, -1.34, 0.62, -1.55],
]);
// A festival mask in brown, mint and sky blue.
const h03Mask = h03Ink([
  [2, 1, -0.49, 0.45, -0.25, 0.14, -0.64, 0.04], [2, 1, 0.54, 0.44, 0.65, 0.05, 0.27, 0.14], [0, 11, 0.02, -0.08, 0.07, 0.07], [0, 11, 0.02, -0.01, 0.06, 0.06], [0, 11, 0.09, -0.06, 0.06, 0.06], [0, 11, 0.06, -0.14, 0.06, 0.06], [0, 11, -0.02, -0.14, 0.06, 0.06], [0, 11, -0.05, -0.06, 0.06, 0.06], [0, 2, -0.24, -0.1, 0.05, 0.07], [0, 2, -0.4, -0.13, 0.04, 0.04], [0, 3, 0.27, -0.1, 0.05, 0.07], [0, 3, 0.45, -0.14, 0.04, 0.04], [1, 2, 0.04, -0.64, -0.28, -0.61, -0.39, -0.52, -0.45, -0.38, -0.45], [1, 2, 0.04, -0.65, -0.61, -0.53, -0.65, -0.38, -0.61], [1, 3, 0.04, 0.7, -0.29, 0.66, -0.39, 0.57, -0.45, 0.43, -0.45], [1, 3, 0.04, 0.44, -0.59, 0.56, -0.64, 0.71, -0.62], [1, 5, 0.04, -0.37, -0.32, -0.27, -0.35], [1, 5, 0.04, 0.32, -0.35, 0.42, -0.32], [0, 7, 0.03, -0.33, 0.04, 0.03], [1, 8, 0.04, -0.2, -0.41, -0.08, -0.52, 0.03, -0.41, 0.15, -0.52, 0.26, -0.42],
]);
// A brown bear looking out of a frog suit, with sprinkles on the left side.
const h03Frog = h03Ink([
  [0, 2, -0.38, 0.32, 0.08, 0.08], [0, 2, 0.5, 0.32, 0.08, 0.07], [0, 2, 0, 0.27, 0.03, 0.03], [0, 2, 0.1, 0.26, 0.03, 0.03], [1, 2, 0.04, -0.2, 0.18, -0.13, 0.11, -0.04, 0.11, 0.06, 0.2, 0.15, 0.11, 0.26, 0.11, 0.33, 0.18], [2, 3, 0.63, -0.32, 0.59, -0.5, 0.46, -0.61, 0.24, -0.67, -0.11, -0.67, -0.33, -0.62, -0.46, -0.5, -0.49, -0.32, -0.44, -0.15, -0.31, -0.04, -0.1, 0.02, 0.23, 0.02, 0.45, -0.03, 0.58, -0.14], [2, 4, 0.31, -0.35, 0.29, -0.42, 0.23, -0.47, 0.14, -0.49, 0.01, -0.49, -0.08, -0.47, -0.14, -0.42, -0.16, -0.36, -0.14, -0.29, -0.08, -0.24, 0.01, -0.22, 0.14, -0.22, 0.23, -0.24, 0.29, -0.28], [0, 5, -0.25, -0.31, 0.05, 0.05], [0, 5, 0.4, -0.32, 0.06, 0.05], [2, 8, 0, -0.27, 0.15, -0.26, 0.08, -0.34], [1, 8, 0.04, 0.08, -0.32, 0.08, -0.35], [1, 8, 0.04, -0.06, -0.4, 0.01, -0.41, 0.08, -0.35, 0.14, -0.4, 0.22, -0.41], [2, 12, 0.71, -1.66, 0.67, -1.9, 0.51, -2.08, 0.25, -2.18, -0.07, -2.18, -0.34, -2.08, -0.52, -1.9, -0.58, -1.66, -0.52, -1.44, -0.36, -1.27, -0.11, -1.18, 0.18, -1.18, 0.44, -1.27, 0.62, -1.44], [1, 13, 0.04, 0.06, -1.4, -0.04, -1.31, -0.14, -1.31, -0.13, -1.46, -0.03, -1.47, 0.06, -1.4], [1, 13, 0.04, 0.08, -1.4, 0.18, -1.29, 0.28, -1.31, 0.3, -1.46, 0.19, -1.48, 0.08, -1.4], [1, 13, 0.04, 0.06, -1.42, -0.08, -1.57], [1, 13, 0.04, 0.09, -1.42, 0.27, -1.58], [0, 14, -1.18, 0.34, 0.16, 0.09], [2, 2, -1.12, 0, -1.24, -0.02, -1.24, 0.1, -1.12, 0.12], [0, 15, -1.2, -0.28, 0.07, 0.06], [0, 15, -1.24, -0.5, 0.1, 0.08],
]);
// A white cat with grey tabby patches, big dark eyes and a cherry blossom on the front.
const h03Tabby = h03Ink([
  [2, 2, -0.82, 1, -0.1, 1, 0.03, 0.31, -0.04, 0.08, -0.1, -0.07, -0.24, -0.06, -0.41, -0.11, -0.56, -0.15, -0.69, -0.05, -0.81, 0.15, -0.88, 0.39, -0.89, 1], [2, 2, 0.03, 0.31, -0.06, 1, 0.59, 1, 0.67, 0.35, 0.8, -0.12, 0.69, -0.18, 0.59, -0.13, 0.37, -0.12, 0.22, -0.06, 0.12, 0.13], [1, 3, 0.04, -0.13, 0.69, -0.16, 0.28, -0.17, 0.05], [1, 3, 0.04, -0.06, 0.43, -0.05, 0.14], [1, 3, 0.04, 0.11, 0.68, 0.18, 0.13], [1, 3, 0.04, 0.19, 0.36, 0.25, 0.22, 0.35, 0.05], [0, 3, -0.37, 0.06, 0.04, 0.05], [0, 3, -0.6, -0.03, 0.04, 0.04], [1, 3, 0.04, 0.61, 0.01, 0.76, 0.03], [2, 1, -0.48, 0.46, -0.25, 0.23, -0.56, 0.12], [2, 1, 0.58, 0.41, 0.67, 0.07, 0.38, 0.2], [0, 4, -0.29, -0.26, 0.25, 0.22], [0, 5, -0.29, -0.26, 0.18, 0.18], [0, 6, -0.43, -0.15, 0.06, 0.07], [0, 4, 0.48, -0.28, 0.22, 0.2], [0, 5, 0.48, -0.29, 0.17, 0.16], [0, 6, 0.35, -0.19, 0.06, 0.06], [2, 7, 0.1, -0.36, 0.12, -0.34, 0.14, -0.34, 0.16, -0.36, 0.16, -0.37, 0.13, -0.4, 0.11, -0.41, 0.08, -0.4, 0.05, -0.37, 0.05, -0.36, 0.06, -0.34, 0.09, -0.34], [1, 9, 0.04, -0.51, -0.51, -0.36, -0.54], [1, 9, 0.04, -0.48, -0.68, -0.34, -0.65], [1, 9, 0.04, 0.63, -0.55, 0.75, -0.55], [1, 9, 0.04, 0.63, -0.65, 0.75, -0.69], [0, 13, 0.15, -1.12, 0.1, 0.13], [0, 13, -0.08, -1.27, 0.14, 0.1], [0, 13, 0.1, -1.42, 0.11, 0.11], [0, 13, 0.34, -1.26, 0.12, 0.1], [0, 3, -1.14, 0.22, 0.17, 0.17], [0, 3, -1.14, -0.48, 0.12, 0.12],
]);
// A cross black and white cat; the white runs over the edge of a black key.
const h03Cross = h03Ink([
  [2, 2, -0.84, 1, -0.56, 1, -0.17, 1, -0.13, 0.38, -0.25, 0.12, -0.43, 0.08, -0.61, 0.08, -0.76, 0.19, -0.84, 0.39], [2, 2, 0.17, 1, 0.59, 1, 0.7, 0.58, 0.78, 0.11, 0.56, 0.08, 0.35, 0.17, 0.21, 0.39], [2, 1, -0.48, 0.46, -0.28, 0.21, -0.61, 0.18], [2, 1, 0.6, 0.47, 0.73, 0.21, 0.38, 0.24], [2, 5, -0.1, -0.29, -0.11, -0.34, -0.14, -0.39, -0.19, -0.44, -0.25, -0.47, -0.31, -0.48, -0.38, -0.48, -0.45, -0.47, -0.5, -0.44, -0.55, -0.4, -0.58, -0.35, -0.58, -0.3, -0.58, -0.14, -0.1, -0.17], [2, 4, -0.15, -0.29, -0.16, -0.33, -0.18, -0.37, -0.22, -0.41, -0.27, -0.43, -0.32, -0.44, -0.37, -0.45, -0.43, -0.43, -0.47, -0.41, -0.51, -0.38, -0.53, -0.34, -0.54, -0.29, -0.54, -0.14, -0.15, -0.17], [2, 5, -0.19, -0.29, -0.2, -0.32, -0.22, -0.35, -0.25, -0.38, -0.28, -0.4, -0.32, -0.41, -0.37, -0.41, -0.41, -0.4, -0.44, -0.38, -0.47, -0.36, -0.49, -0.33, -0.49, -0.29, -0.49, -0.14, -0.19, -0.16], [1, 5, 0.04, -0.58, -0.14, -0.1, -0.17], [0, 6, -0.44, -0.26, 0.06, 0.05], [2, 5, 0.73, -0.27, 0.71, -0.33, 0.68, -0.38, 0.63, -0.42, 0.57, -0.45, 0.5, -0.47, 0.43, -0.47, 0.37, -0.46, 0.31, -0.43, 0.27, -0.39, 0.24, -0.34, 0.23, -0.28, 0.24, -0.17, 0.74, -0.11], [2, 4, 0.68, -0.27, 0.67, -0.32, 0.64, -0.36, 0.6, -0.39, 0.55, -0.42, 0.5, -0.43, 0.44, -0.43, 0.39, -0.42, 0.35, -0.4, 0.31, -0.37, 0.29, -0.33, 0.28, -0.28, 0.29, -0.17, 0.69, -0.11], [2, 5, 0.63, -0.28, 0.62, -0.31, 0.6, -0.34, 0.57, -0.37, 0.54, -0.39, 0.49, -0.4, 0.45, -0.4, 0.41, -0.39, 0.38, -0.37, 0.35, -0.35, 0.33, -0.31, 0.33, -0.28, 0.33, -0.16, 0.64, -0.12], [1, 5, 0.04, 0.24, -0.17, 0.74, -0.11], [0, 6, 0.43, -0.24, 0.06, 0.05], [0, 7, 0.07, -0.29, 0.05, 0.03], [1, 8, 0.04, 0.01, -0.45, 0.08, -0.38, 0.16, -0.45], [1, 9, 0.04, -0.58, -0.52, -0.42, -0.53], [1, 9, 0.04, -0.57, -0.66, -0.42, -0.62], [1, 9, 0.04, 0.65, -0.5, 0.77, -0.53], [1, 9, 0.04, 0.62, -0.6, 0.74, -0.62], [2, 13, -0.11, -1.07, -0.08, -0.88, 0, -0.84, 0.14, -0.98, 0.24, -0.87, 0.34, -0.87, 0.38, -1.02, 0.33, -1.17, 0.25, -1.2, 0.29, -1.3, 0.16, -1.19, 0.08, -1.35, 0.09, -1.17, -0.04, -1.23],
]);
// A cream cat with black ears, slit eyes and a gold coin on its brow.
const h03Meowth = h03Ink([
  [2, 2, -0.7, 0.52, -0.63, 1, -0.2, 1, -0.19, 0.35, -0.26, 0.2, -0.43, 0.16, -0.6, 0.17, -0.73, 0.26], [2, 2, 0.18, 0.45, 0.18, 1, 0.66, 1, 0.75, 0.45, 0.72, 0.17, 0.52, 0.17, 0.3, 0.27], [2, 1, -0.5, 0.4, -0.31, 0.16, -0.62, 0.16], [2, 1, 0.48, 0.41, 0.59, 0.17, 0.28, 0.19], [2, 11, 0.17, 0.07, 0.16, -0.06, 0.13, -0.12, 0.07, -0.15, -0.06, -0.15, -0.12, -0.12, -0.15, -0.06, -0.16, 0.07, -0.15, 0.19, -0.12, 0.25, -0.06, 0.28, 0.06, 0.28, 0.12, 0.25, 0.15, 0.2], [1, 8, 0.04, -0.08, 0.18, 0.08, 0.18], [1, 8, 0.04, -0.11, 0.06, 0.1, 0.06], [1, 8, 0.04, -0.07, -0.05, 0.08, -0.05], [0, 5, -0.43, -0.31, 0.27, 0.23], [0, 4, -0.43, -0.31, 0.22, 0.17], [1, 5, 0.04, -0.43, -0.23, -0.43, -0.41], [0, 5, 0.45, -0.27, 0.27, 0.22], [0, 4, 0.45, -0.27, 0.22, 0.17], [1, 5, 0.04, 0.44, -0.19, 0.45, -0.37], [1, 8, 0.04, -0.17, -0.54, -0.08, -0.53, 0.01, -0.45, 0.11, -0.53, 0.2, -0.53], [1, 8, 0.04, -0.11, -0.54, -0.11, -0.57], [1, 8, 0.04, 0.14, -0.54, 0.14, -0.57], [1, 9, 0.04, -0.69, -0.55, -0.57, -0.6], [1, 9, 0.04, -0.7, -0.72, -0.55, -0.7], [1, 9, 0.04, 0.61, -0.55, 0.73, -0.51], [1, 9, 0.04, 0.62, -0.66, 0.74, -0.68],
]);
// A green slime with gold crosses for eyes.
const h03Slime = h03Ink([
  [0, 5, -0.41, -0.27, 0.13, 0.12], [1, 6, 0.04, -0.5, -0.27, -0.33, -0.27], [1, 6, 0.04, -0.41, -0.19, -0.41, -0.35], [0, 5, 0.44, -0.25, 0.13, 0.12], [1, 6, 0.04, 0.36, -0.25, 0.52, -0.25], [1, 6, 0.04, 0.44, -0.17, 0.43, -0.33], [1, 8, 0.04, -0.22, -0.38, -0.16, -0.46, -0.06, -0.46, 0.04, -0.36, 0.12, -0.45, 0.21, -0.45, 0.29, -0.39],
]);
// A dark beast with violet ears, white eyes, one in a round glass, and a pale belly.
const h03BunnyDark = h03Ink([
  [2, 2, -0.65, 1, -0.2, 1, -0.2, 0.19, -0.49, 0.15, -0.75, 0.09, -0.73, 0.38], [2, 2, 0.2, 1, 0.75, 1, 0.84, 0.25, 0.77, 0.11, 0.51, 0.15, 0.19, 0.21], [1, 1, 0.04, -0.66, 0.38, -0.53, 0.25, -0.3, 0.23], [1, 1, 0.04, -0.41, 0.42, -0.47, 0.25], [1, 1, 0.04, 0.34, 0.21, 0.55, 0.26, 0.64, 0.36], [1, 1, 0.04, 0.44, 0.43, 0.51, 0.26], [0, 4, -0.47, -0.3, 0.18, 0.15], [0, 6, 0.43, -0.03, 0.08, 0.06], [0, 6, 0.41, -0.52, 0.08, 0.07], [0, 6, 0.42, -0.28, 0.28, 0.23], [0, 5, 0.42, -0.28, 0.22, 0.17], [0, 4, 0.42, -0.28, 0.16, 0.13], [1, 8, 0.04, -0.25, -0.47, -0.17, -0.52, -0.08, -0.51, -0.03, -0.45, 0.03, -0.5, 0.11, -0.51, 0.17, -0.47], [1, 10, 0.05, -0.72, -0.56, -0.6, -0.55], [1, 10, 0.05, 0.57, -0.54, 0.68, -0.54], [2, 12, 0.55, -1.73, 0.47, -1.96, 0.3, -2.11, 0.06, -2.19, -0.21, -2.18, -0.42, -2.08, -0.55, -1.92, -0.59, -1.71, -0.53, -1.49, -0.37, -1.33, -0.14, -1.23, 0.14, -1.23, 0.37, -1.33, 0.51, -1.5],
]);
// The same beast in pink with dark eyes.
const h03BunnyLens = h03Ink([
  [2, 2, -0.69, 1, -0.18, 1, -0.2, 0.23, -0.54, 0.1, -0.84, 0.01, -0.8, 0.29], [2, 2, 0.17, 1, 0.75, 1, 0.84, 0.08, 0.56, 0.13, 0.17, 0.21], [1, 1, 0.04, -0.71, 0.3, -0.59, 0.18, -0.32, 0.15], [1, 1, 0.04, -0.42, 0.38, -0.51, 0.18], [1, 1, 0.04, 0.29, 0.18, 0.56, 0.22, 0.7, 0.34], [1, 1, 0.04, 0.46, 0.4, 0.52, 0.22], [0, 4, -0.48, -0.34, 0.25, 0.2], [0, 5, -0.48, -0.34, 0.2, 0.15], [0, 6, 0.46, -0.06, 0.08, 0.06], [0, 6, 0.43, -0.52, 0.07, 0.05], [0, 6, 0.45, -0.29, 0.28, 0.22], [0, 5, 0.45, -0.29, 0.21, 0.16], [1, 8, 0.04, -0.21, -0.45, -0.16, -0.5, -0.09, -0.49, -0.03, -0.43, 0.04, -0.49, 0.12, -0.5, 0.18, -0.45], [1, 10, 0.05, -0.74, -0.6, -0.65, -0.6], [1, 10, 0.05, 0.6, -0.56, 0.7, -0.56], [2, 12, 0.57, -1.66, 0.48, -1.84, 0.31, -1.98, 0.08, -2.05, -0.19, -2.05, -0.42, -1.98, -0.57, -1.85, -0.63, -1.66, -0.56, -1.46, -0.39, -1.3, -0.13, -1.22, 0.17, -1.22, 0.41, -1.31, 0.55, -1.46],
]);
// The pink one without its glass.
const h03Bunny = h03Ink([
  [2, 2, -0.72, 1, -0.14, 1, -0.15, 0.15, -0.45, 0.13, -0.75, 0.05, -0.74, 0.49], [2, 2, 0.15, 1, 0.7, 1, 0.75, 0.07, 0.46, 0.14, 0.15, 0.16], [1, 1, 0.04, -0.64, 0.33, -0.54, 0.2, -0.3, 0.16], [1, 1, 0.04, -0.37, 0.42, -0.45, 0.21], [1, 1, 0.04, 0.25, 0.17, 0.49, 0.2, 0.64, 0.34], [1, 1, 0.04, 0.39, 0.41, 0.46, 0.21], [0, 4, -0.39, -0.3, 0.22, 0.19], [0, 5, -0.39, -0.3, 0.18, 0.14], [0, 4, 0.39, -0.3, 0.22, 0.19], [0, 5, 0.39, -0.3, 0.18, 0.14], [1, 8, 0.04, -0.15, -0.44, -0.1, -0.49, -0.04, -0.48, 0.01, -0.43, 0.05, -0.48, 0.11, -0.49, 0.16, -0.44], [1, 10, 0.05, -0.61, -0.57, -0.52, -0.57], [1, 10, 0.05, 0.5, -0.57, 0.6, -0.57], [2, 12, 0.54, -1.63, 0.49, -1.87, 0.33, -2.04, 0.11, -2.13, -0.16, -2.12, -0.39, -2.02, -0.54, -1.85, -0.59, -1.62, -0.53, -1.39, -0.38, -1.22, -0.16, -1.13, 0.11, -1.13, 0.34, -1.23, 0.49, -1.4],
]);
// A pale cat in thin grey lines, two brush-drawn paws on the front.
const h03Scarf = h03Ink([
  [2, 1, -0.49, 0.47, -0.29, 0.18, -0.69, 0.08], [2, 1, 0.46, 0.5, 0.57, 0.1, 0.23, 0.19], [0, 4, -0.41, -0.26, 0.24, 0.21], [0, 6, -0.41, -0.26, 0.17, 0.14], [0, 4, 0.4, -0.24, 0.24, 0.2], [0, 6, 0.4, -0.24, 0.17, 0.13], [1, 7, 0.04, -0.04, -0.27, 0.03, -0.27], [1, 9, 0.04, -0.7, -0.5, -0.56, -0.51], [1, 9, 0.04, -0.71, -0.69, -0.57, -0.64], [1, 9, 0.04, 0.57, -0.5, 0.69, -0.45], [1, 9, 0.04, 0.59, -0.62, 0.71, -0.64], [1, 13, 0.04, -0.07, -1.06, -0.06, -1.26, -0.11, -1.4, -0.25, -1.5, -0.53, -1.54, -0.45, -1.34, -0.32, -1.21, -0.18, -1.13, -0.17, -1.24, -0.23, -1.29], [1, 13, 0.04, 0.11, -1.06, 0.13, -1.26, 0.22, -1.42, 0.38, -1.5, 0.55, -1.52, 0.46, -1.31, 0.33, -1.17, 0.21, -1.11, 0.23, -1.26, 0.3, -1.3],
]);
// A festival fox mask in pink and black.
const h03Fox = h03Ink([
  [2, 1, -0.5, 0.45, -0.28, 0.12, -0.69, 0.04], [2, 1, 0.52, 0.47, 0.62, 0.11, 0.27, 0.16], [0, 11, -0.02, -0.04, 0.08, 0.08], [0, 11, -0.02, 0.04, 0.06, 0.06], [0, 11, 0.06, -0.01, 0.06, 0.06], [0, 11, 0.02, -0.1, 0.06, 0.06], [0, 11, -0.07, -0.1, 0.06, 0.06], [0, 11, -0.09, -0.01, 0.06, 0.06], [0, 11, -0.32, -0.08, 0.06, 0.08], [0, 11, 0.26, -0.06, 0.05, 0.08], [0, 11, -0.53, -0.12, 0.04, 0.04], [0, 11, 0.45, -0.09, 0.04, 0.04], [0, 7, -0.03, -0.29, 0.05, 0.03], [1, 10, 0.04, -0.71, -0.29, -0.68, -0.44, -0.57, -0.5, -0.39, -0.46], [1, 10, 0.04, -0.78, -0.67, -0.64, -0.71, -0.45, -0.65], [1, 10, 0.04, 0.64, -0.24, 0.6, -0.37, 0.5, -0.45, 0.34, -0.44], [1, 10, 0.04, 0.34, -0.59, 0.47, -0.64, 0.64, -0.63], [1, 5, 0.04, -0.42, -0.33, -0.32, -0.36], [1, 5, 0.04, 0.26, -0.33, 0.37, -0.3], [1, 8, 0.04, -0.25, -0.41, -0.15, -0.49, -0.03, -0.38, 0.09, -0.48, 0.2, -0.38],
]);
// The cat with the eyepatch, in pink.
const h03Patch = h03Ink([
  [2, 1, -0.47, 0.46, -0.29, 0.23, -0.6, 0.11], [2, 2, 0.54, 0.41, 0.62, 0.1, 0.28, 0.19], [2, 10, -0.51, -0.14, -0.43, -0.12, -0.33, -0.2, -0.34, -0.26, -0.4, -0.27, -0.48, -0.22], [0, 5, -0.37, -0.48, 0.11, 0.13], [1, 5, 0.04, -0.54, -0.34, -0.37, -0.42], [0, 7, 0.01, -0.43, 0.04, 0.03], [1, 8, 0.04, -0.13, -0.61, 0.02, -0.52, 0.16, -0.61], [1, 9, 0.04, -0.7, -0.43, -0.58, -0.45], [1, 9, 0.04, -0.7, -0.6, -0.57, -0.58],
]);
// A spotted puppy: one black ear, a brown stripe, a bone on the front.
const h03Puppy = h03Ink([
  [2, 2, -0.78, 1, -0.08, 1, -0.07, 0.45, -0.14, 0.26, -0.35, 0.07, -0.48, -0.01, -0.4, -0.05, -0.42, -0.2, -0.52, -0.36, -0.67, -0.53, -0.85, -0.8, -0.9, -0.32, -0.78, 0.24], [1, 14, 0.06, -0.89, -0.54, -0.59, -0.4], [2, 2, 0.23, 0.49, 0.32, 1, 0.64, 1, 0.7, 0.46, 0.53, 0.41, 0.46, 0.28, 0.35, 0.11, 0.22, 0.15, 0.15, 0.32], [2, 1, -0.57, 0.41, -0.38, 0.15, -0.59, 0.08], [2, 1, 0.54, 0.5, 0.68, 0.14, 0.25, 0.1], [0, 5, -0.43, -0.3, 0.14, 0.12], [0, 4, 0.41, -0.27, 0.18, 0.14], [0, 5, 0.41, -0.27, 0.13, 0.11], [2, 7, -0.15, -0.33, -0.04, -0.34, 0.06, -0.33, 0.02, -0.41, -0.05, -0.44, -0.1, -0.41], [1, 8, 0.04, -0.21, -0.49, -0.16, -0.54, -0.09, -0.52, -0.05, -0.43, -0.01, -0.52, 0.07, -0.54, 0.11, -0.49], [0, 10, -0.07, -0.61, 0.09, 0.05], [1, 13, 0.08, -0.33, -1.25, 0.22, -1.25], [0, 13, -0.35, -1.15, 0.09, 0.1], [0, 13, -0.35, -1.39, 0.09, 0.11], [0, 13, 0.24, -1.14, 0.09, 0.1], [0, 13, 0.25, -1.38, 0.09, 0.11], [0, 2, 1, 0.62, 0.2, 0.16], [0, 2, 1.72, 0.45, 0.32, 0.24], [0, 2, 1.62, -0.45, 0.3, 0.26], [0, 2, -1.62, 0.4, 0.3, 0.26], [0, 2, 0.35, 1.7, 0.3, 0.26], [0, 2, -0.5, 1.5, 0.26, 0.22],
]);
// A night-blue cat with stars in its eyes; two curls and a plus on the front.
const h03Star = h03Ink([
  [2, 1, -0.49, 0.39, -0.3, 0.11, -0.65, -0.02], [2, 1, 0.51, 0.44, 0.65, 0.03, 0.28, 0.11], [0, 4, -0.46, -0.35, 0.25, 0.21], [2, 5, -0.45, -0.16, -0.4, -0.27, -0.28, -0.29, -0.36, -0.38, -0.35, -0.5, -0.46, -0.45, -0.57, -0.5, -0.55, -0.38, -0.63, -0.29, -0.51, -0.27], [0, 4, 0.4, -0.32, 0.26, 0.21], [2, 5, 0.4, -0.11, 0.46, -0.24, 0.59, -0.26, 0.49, -0.36, 0.51, -0.49, 0.39, -0.43, 0.26, -0.5, 0.29, -0.36, 0.19, -0.26, 0.33, -0.24], [1, 7, 0.04, -0.08, -0.38, -0.01, -0.38], [1, 9, 0.04, -0.75, -0.57, -0.63, -0.62], [1, 9, 0.04, -0.76, -0.76, -0.63, -0.74], [1, 9, 0.04, 0.51, -0.62, 0.66, -0.56], [1, 9, 0.04, 0.51, -0.71, 0.64, -0.73], [1, 13, 0.04, 0.45, -1.17, 0.42, -1.1, 0.36, -1.07, 0.3, -1.1, 0.27, -1.17, 0.3, -1.24, 0.36, -1.26, 0.42, -1.24, 0.45, -1.17], [1, 13, 0.04, 0.28, -1.17, 0.28, -1.32, 0.38, -1.42], [1, 13, 0.04, 0.45, -1.17, 0.56, -1.13], [1, 13, 0.04, -0.45, -1.17, -0.42, -1.1, -0.36, -1.07, -0.3, -1.1, -0.27, -1.17, -0.3, -1.24, -0.36, -1.26, -0.42, -1.24, -0.45, -1.17], [1, 13, 0.04, -0.28, -1.17, -0.28, -1.32, -0.38, -1.42], [1, 13, 0.04, -0.45, -1.17, -0.56, -1.13], [1, 13, 0.04, -0.1, -1.22, 0.1, -1.22], [1, 13, 0.04, 0, -1.33, 0, -1.11], [0, 9, 1.08, 0.42, 0.04, 0.05], [0, 9, 1.3, -0.12, 0.04, 0.05], [0, 9, 1, -0.3, 0.04, 0.05], [0, 9, 1.75, -0.62, 0.04, 0.05], [0, 9, 1.7, 0.7, 0.04, 0.05], [1, 9, 0.03, 1.5, 0.22, 1.5, 0.38], [1, 9, 0.03, 1.42, 0.3, 1.58, 0.3], [1, 9, 0.03, 1.32, -0.7, 1.32, -0.54], [1, 9, 0.03, 1.24, -0.62, 1.4, -0.62], [0, 9, -1.08, 0.42, 0.04, 0.05], [0, 9, -1.3, -0.12, 0.04, 0.05], [0, 9, -1, -0.3, 0.04, 0.05], [0, 9, -1.75, -0.62, 0.04, 0.05], [0, 9, -1.7, 0.7, 0.04, 0.05], [1, 9, 0.03, -1.5, 0.22, -1.5, 0.38], [1, 9, 0.03, -1.58, 0.3, -1.42, 0.3], [1, 9, 0.03, -1.32, -0.7, -1.32, -0.54], [1, 9, 0.03, -1.4, -0.62, -1.24, -0.62],
]);
// A grey-brown cat under a pale knitted blanket, both paws on the hem, its tongue out.
const h03Snug = h03Ink([
  [2, 1, -0.5, 0.46, -0.29, 0.11, -0.65, 0.06], [2, 1, 0.5, 0.46, 0.6, 0.08, 0.26, 0.14], [0, 5, -0.4, -0.27, 0.06, 0.06], [0, 5, 0.34, -0.26, 0.06, 0.06], [0, 4, -0.12, -0.36, 0.12, 0.09], [0, 4, 0.08, -0.37, 0.12, 0.09], [0, 4, -0.02, -0.31, 0.14, 0.08], [0, 7, -0.02, -0.25, 0.06, 0.03], [2, 13, -0.12, -0.46, -0.02, -0.41, 0.06, -0.47, -0.02, -0.55], [0, 13, 0.12, -0.53, 0.04, 0.04], [1, 9, 0.04, -0.69, -0.36, -0.45, -0.36], [1, 9, 0.04, -0.68, -0.47, -0.45, -0.48], [1, 9, 0.04, 0.37, -0.37, 0.62, -0.37], [1, 9, 0.04, 0.38, -0.47, 0.62, -0.49], [2, 12, -0.82, -0.71, -0.71, -0.55, -0.55, -0.51, -0.4, -0.56, -0.29, -0.64, -0.05, -0.68, 0.19, -0.64, 0.34, -0.54, 0.51, -0.51, 0.68, -0.56, 0.81, -0.69, 0.9, -1.02, 1.03, -1.83, -1.07, -1.83, -0.93, -1.09], [2, 2, -0.4, -0.82, -0.43, -1.03, -0.49, -1.14, -0.57, -1.2, -0.72, -1.2, -0.8, -1.14, -0.83, -1.03, -0.83, -0.82, -0.81, -0.67, -0.76, -0.61, -0.68, -0.57, -0.53, -0.57, -0.45, -0.61, -0.4, -0.67], [2, 2, 0.79, -0.78, 0.75, -0.98, 0.69, -1.08, 0.59, -1.13, 0.42, -1.13, 0.33, -1.08, 0.29, -0.98, 0.29, -0.78, 0.31, -0.66, 0.36, -0.6, 0.46, -0.57, 0.62, -0.57, 0.71, -0.6, 0.77, -0.66], [1, 9, 0.04, -0.67, -0.71, -0.62, -0.66], [1, 9, 0.04, -0.54, -0.72, -0.49, -0.67], [1, 9, 0.04, 0.4, -0.66, 0.44, -0.72], [1, 9, 0.04, 0.53, -0.64, 0.58, -0.7], [0, 9, -0.29, -0.81, 0.04, 0.11], [0, 9, -0.15, -0.81, 0.04, 0.11], [0, 9, -0.02, -0.81, 0.04, 0.11], [0, 9, 0.11, -0.81, 0.04, 0.11], [0, 9, 0.24, -0.81, 0.04, 0.11],
]);
// The same without the tongue.
const h03SnugTwo = h03Ink([
  [2, 1, -0.5, 0.46, -0.29, 0.11, -0.65, 0.06], [2, 1, 0.5, 0.46, 0.6, 0.08, 0.26, 0.14], [0, 5, -0.4, -0.27, 0.06, 0.06], [0, 5, 0.34, -0.26, 0.06, 0.06], [0, 4, -0.12, -0.36, 0.12, 0.09], [0, 4, 0.08, -0.37, 0.12, 0.09], [0, 4, -0.02, -0.31, 0.14, 0.08], [0, 7, -0.02, -0.25, 0.06, 0.03], [1, 9, 0.04, -0.69, -0.36, -0.45, -0.36], [1, 9, 0.04, -0.68, -0.47, -0.45, -0.48], [1, 9, 0.04, 0.37, -0.37, 0.62, -0.37], [1, 9, 0.04, 0.38, -0.47, 0.62, -0.49], [2, 12, -0.82, -0.71, -0.71, -0.55, -0.55, -0.51, -0.4, -0.56, -0.29, -0.64, -0.05, -0.68, 0.19, -0.64, 0.34, -0.54, 0.51, -0.51, 0.68, -0.56, 0.81, -0.69, 0.9, -1.02, 1.03, -1.83, -1.07, -1.83, -0.93, -1.09], [2, 2, -0.4, -0.82, -0.43, -1.03, -0.49, -1.14, -0.57, -1.2, -0.72, -1.2, -0.8, -1.14, -0.83, -1.03, -0.83, -0.82, -0.81, -0.67, -0.76, -0.61, -0.68, -0.57, -0.53, -0.57, -0.45, -0.61, -0.4, -0.67], [2, 2, 0.79, -0.78, 0.75, -0.98, 0.69, -1.08, 0.59, -1.13, 0.42, -1.13, 0.33, -1.08, 0.29, -0.98, 0.29, -0.78, 0.31, -0.66, 0.36, -0.6, 0.46, -0.57, 0.62, -0.57, 0.71, -0.6, 0.77, -0.66], [1, 9, 0.04, -0.67, -0.71, -0.62, -0.66], [1, 9, 0.04, -0.54, -0.72, -0.49, -0.67], [1, 9, 0.04, 0.4, -0.66, 0.44, -0.72], [1, 9, 0.04, 0.53, -0.64, 0.58, -0.7], [0, 9, -0.29, -0.81, 0.04, 0.11], [0, 9, -0.15, -0.81, 0.04, 0.11], [0, 9, -0.02, -0.81, 0.04, 0.11], [0, 9, 0.11, -0.81, 0.04, 0.11], [0, 9, 0.24, -0.81, 0.04, 0.11],
]);
// A grey cat with huge green-rimmed eyes and a turned-down mouth.
const h03Grump = h03Ink([
  [2, 2, -0.67, 1, -0.24, 1, -0.16, 0.25, -0.51, 0.09, -0.71, 0.09, -0.7, 0.41], [2, 2, 0.25, 1, 0.63, 1, 0.77, 0.39, 0.84, 0.1, 0.51, 0.17, 0.23, 0.17, 0.2, 0.38], [2, 1, -0.51, 0.44, -0.31, 0.22, -0.64, 0.17], [2, 1, 0.52, 0.5, 0.68, 0.23, 0.36, 0.22], [0, 4, -0.49, -0.28, 0.3, 0.23], [0, 5, -0.49, -0.28, 0.22, 0.17], [0, 4, 0.42, -0.25, 0.3, 0.22], [0, 5, 0.42, -0.25, 0.22, 0.16], [0, 7, -0.04, -0.33, 0.06, 0.04], [1, 8, 0.04, -0.19, -0.52, -0.05, -0.43, 0.08, -0.51], [1, 9, 0.04, -0.84, -0.65, -0.76, -0.53], [1, 9, 0.04, -0.72, -0.67, -0.65, -0.59], [1, 9, 0.04, 0.53, -0.59, 0.58, -0.66], [1, 9, 0.04, 0.65, -0.52, 0.74, -0.61],
]);
// A striped orange cat with a wide grin.
const h03Bus = h03Ink([
  [2, 2, -0.79, 1, 0.8, 1, 0.82, 0.35, 0.67, 0.2, 0.33, 0.21, 0.32, -0.01, 0.24, -0.07, -0.19, -0.07, -0.28, 0.1, -0.31, 0.2, -0.63, 0.2, -0.8, 0.29], [1, 2, 0.05, -0.85, 0.04, -0.67, -0.04], [1, 2, 0.05, -0.85, -0.34, -0.69, -0.23], [2, 1, -0.51, 0.41, -0.29, 0.14, -0.64, 0.12], [2, 1, 0.5, 0.41, 0.68, 0.12, 0.3, 0.16], [0, 4, -0.46, -0.26, 0.24, 0.22], [0, 5, -0.46, -0.26, 0.17, 0.16], [0, 4, 0.53, -0.27, 0.24, 0.21], [0, 5, 0.53, -0.27, 0.17, 0.16], [0, 7, 0.03, -0.29, 0.08, 0.04], [2, 6, -0.18, -0.36, 0.22, -0.36, 0.2, -0.49, 0.11, -0.57, -0.04, -0.57, -0.14, -0.49], [1, 8, 0.02, -0.08, -0.36, -0.06, -0.55], [1, 8, 0.02, 0.02, -0.36, 0.03, -0.55], [1, 8, 0.02, 0.11, -0.36, 0.12, -0.55], [1, 9, 0.04, -0.72, -0.48, -0.63, -0.52], [1, 9, 0.04, -0.71, -0.71, -0.61, -0.67], [1, 9, 0.04, 0.7, -0.52, 0.8, -0.5], [1, 9, 0.04, 0.7, -0.64, 0.8, -0.7], [2, 12, 0.75, -1.67, 0.66, -1.89, 0.47, -2.06, 0.19, -2.15, -0.13, -2.15, -0.39, -2.06, -0.56, -1.89, -0.61, -1.67, -0.53, -1.44, -0.33, -1.27, -0.05, -1.17, 0.28, -1.17, 0.54, -1.27, 0.71, -1.44], [1, 2, 0.1, 0.86, 0.36, 1.3, 0.3, 1.62, 0.44], [1, 2, 0.1, 0.86, 0.04, 1.3, 0, 1.66, 0.12], [1, 2, 0.1, 0.9, -0.26, 1.28, -0.3, 1.5, -0.2], [1, 2, 0.1, -0.86, 0.36, -1.3, 0.3, -1.62, 0.44], [1, 2, 0.1, -0.86, 0.04, -1.3, 0, -1.66, 0.12], [1, 2, 0.1, -0.9, -0.26, -1.28, -0.3, -1.5, -0.2],
]);
// A white animal with big round pink cheeks and a leaf on its brow.
const h03Blush = h03Ink([
  [2, 1, -0.52, 0.46, -0.23, 0.14, -0.65, 0.05], [2, 1, 0.52, 0.47, 0.67, 0.1, 0.28, 0.18], [1, 11, 0.04, -0.06, 0.26, 0.02, 0.17, 0.09, 0.26], [1, 11, 0.04, 0.02, 0.17, 0.03, 0.08], [0, 5, -0.4, -0.27, 0.06, 0.05], [0, 5, 0.44, -0.24, 0.05, 0.04], [1, 8, 0.04, 0.03, -0.21, 0.03, -0.32], [1, 8, 0.04, -0.08, -0.32, 0.13, -0.32], [0, 10, -0.47, -0.53, 0.2, 0.16], [0, 10, 0.49, -0.5, 0.19, 0.16],
]);
// A pale yellow fox with leaves for ears, brow and chest.
const h03Leaf = h03Ink([
  [2, 2, -0.68, 1, -0.31, 1, -0.29, 0.51, -0.34, 0.37, -0.5, 0.33, -0.65, 0.36, -0.69, 0.5], [2, 2, 0.28, 1, 0.65, 1, 0.7, 0.47, 0.68, 0.34, 0.45, 0.32, 0.32, 0.39, 0.28, 0.51], [2, 1, -0.53, 0.46, -0.3, 0.14, -0.68, 0.1], [2, 1, 0.52, 0.44, 0.68, 0.08, 0.27, 0.15], [2, 11, -0.04, 0.31, 0.08, 0.13, 0.12, 0.01, -0.05, 0.07, -0.07, 0.18], [2, 14, -0.05, 0.08, 0.12, 0.04, 0.14, -0.09, 0.02, -0.05], [0, 4, -0.42, -0.25, 0.18, 0.14], [0, 5, -0.41, -0.25, 0.08, 0.07], [0, 6, -0.5, -0.2, 0.05, 0.04], [0, 4, 0.44, -0.27, 0.17, 0.13], [0, 5, 0.44, -0.27, 0.08, 0.06], [0, 6, 0.36, -0.22, 0.04, 0.04], [0, 7, 0.01, -0.33, 0.05, 0.03], [2, 13, -0.42, -1.29, -0.25, -1.22, -0.2, -1.09, -0.06, -1.19, 0.05, -1.27, 0.16, -1.26, 0.43, -1.23, 0.34, -1.38, 0.15, -1.53, -0.03, -1.51, -0.21, -1.57, -0.3, -1.5, -0.42, -1.45, -0.28, -1.38], [0, 2, -1.05, 0.34, 0.09, 0.15], [0, 2, -1.2, -0.5, 0.08, 0.13],
]);
// A striped dark cat with staring eyes and a checked red bow tie.
const h03Bowtie = h03Ink([
  [2, 1, -0.49, 0.46, -0.29, 0.12, -0.64, 0.08], [2, 1, 0.56, 0.49, 0.68, 0.09, 0.27, 0.12], [1, 11, 0.04, -0.21, 0.07, -0.23, -0.15], [1, 11, 0.04, -0.08, 0.1, -0.09, -0.2], [1, 11, 0.04, 0.1, 0.12, 0.11, -0.17], [1, 11, 0.04, 0.26, 0.11, 0.29, -0.11], [0, 4, -0.44, -0.29, 0.25, 0.22], [0, 5, -0.38, -0.29, 0.13, 0.13], [0, 6, -0.39, -0.33, 0.08, 0.05], [0, 4, 0.42, -0.29, 0.26, 0.23], [0, 5, 0.36, -0.29, 0.13, 0.14], [0, 6, 0.36, -0.32, 0.08, 0.05], [0, 7, -0.03, -0.58, 0.05, 0.06], [1, 9, 0.04, -0.74, -0.6, -0.75, -0.71], [1, 9, 0.04, -0.62, -0.6, -0.62, -0.71], [1, 9, 0.04, 0.49, -0.6, 0.5, -0.71], [1, 9, 0.04, 0.63, -0.6, 0.63, -0.71], [2, 13, -0.47, -1.08, -0.29, -1.14, -0.09, -1.21, -0.06, -1.31, -0.22, -1.4, -0.34, -1.5, -0.39, -1.33], [2, 13, 0.49, -1.06, 0.31, -1.12, 0.13, -1.21, 0.11, -1.33, 0.29, -1.41, 0.44, -1.49, 0.43, -1.28], [1, 14, 0.04, -0.34, -1.14, -0.26, -1.4], [1, 14, 0.04, -0.2, -1.18, -0.14, -1.34], [1, 14, 0.04, 0.26, -1.15, 0.19, -1.35], [1, 14, 0.04, 0.4, -1.1, 0.32, -1.41], [0, 13, 0.01, -1.26, 0.08, 0.08],
]);
// A white fox wound in ribbon, a blue bow with a gold bell on the front.
const h03Ribbon = h03Ink([
  [2, 2, -0.81, -0.81, -0.79, -0.38, -0.55, -0.42, -0.26, -0.61, -0.02, -0.75, 0.24, -0.55, 0.53, -0.43, 0.81, -0.41, 0.83, -0.78, 1.01, -1.73, -1.09, -1.75], [2, 1, -0.49, 0.48, -0.29, 0.12, -0.6, 0.06], [2, 1, 0.57, 0.51, 0.68, 0.04, 0.31, 0.12], [2, 11, 0.03, 0.44, 0.1, 0.34, 0.04, 0.22, -0.02, 0.12, -0.06, 0.25, -0.04, 0.37], [1, 3, 0.04, -0.66, -0.06, -0.32, -0.06], [1, 3, 0.04, -0.5, 0.1, -0.5, -0.2], [0, 14, -0.5, -0.06, 0.05, 0.06], [0, 5, 0.03, -0.02, 0.07, 0.08], [0, 5, 0.03, -0.17, 0.07, 0.07], [0, 5, -0.04, -0.1, 0.07, 0.07], [0, 5, 0.11, -0.1, 0.07, 0.08], [0, 4, 0.03, -0.05, 0.05, 0.05], [0, 4, 0.03, -0.15, 0.05, 0.05], [0, 4, -0.02, -0.1, 0.05, 0.05], [0, 4, 0.08, -0.1, 0.05, 0.05], [0, 5, -0.24, -0.15, 0.07, 0.08], [0, 6, -0.24, -0.15, 0.04, 0.05], [0, 5, 0.3, -0.14, 0.08, 0.08], [0, 6, 0.3, -0.14, 0.04, 0.05], [1, 9, 0.04, -0.35, -0.38, -0.26, -0.38], [1, 9, 0.04, 0.26, -0.41, 0.37, -0.37], [1, 8, 0.04, -0.16, -0.4, -0.13, -0.48, -0.06, -0.48, 0, -0.41, 0.06, -0.48, 0.15, -0.48, 0.18, -0.42], [1, 13, 0.04, -0.78, -0.66, -0.34, -0.62, -0.02, -0.75, 0.5, -1.05, 0.87, -1.59], [1, 13, 0.04, -0.79, -0.38, -0.53, -0.42, -0.26, -0.61, -0.02, -0.75], [1, 13, 0.04, -0.84, -1.59, -0.59, -1.23, -0.21, -0.89, -0.02, -0.75, 0.26, -0.66, 0.63, -0.7, 0.82, -0.73], [1, 13, 0.04, -0.02, -0.75, 0.24, -0.55, 0.53, -0.43, 0.81, -0.41], [2, 15, -0.24, -1.15, -0.02, -1.08, 0.07, -1.27, -0.04, -1.44, -0.21, -1.38], [2, 15, 0.43, -1.17, 0.21, -1.09, 0.1, -1.27, 0.17, -1.44, 0.37, -1.39], [2, 16, -0.21, -1.36, -0.01, -1.39, -0.03, -1.48, -0.19, -1.47], [2, 16, 0.16, -1.4, 0.36, -1.37, 0.37, -1.44, 0.17, -1.48], [1, 15, 0.04, 0.02, -1.42, -0.08, -1.63], [1, 15, 0.04, 0.11, -1.42, 0.28, -1.63], [0, 17, 0.07, -1.34, 0.07, 0.11], [2, 2, 0.8, -0.2, 0.95, -0.12, 1.3, -0.24, 1.75, -0.7, 2, -1.2, 0.7, -1.2], [1, 13, 0.04, 0.78, -0.18, 0.98, -0.12, 1.3, -0.24, 1.62, -0.55, 1.8, -1], [1, 13, 0.04, 0.8, -0.5, 1.1, -0.66, 1.4, -0.9], [2, 2, -0.8, -0.2, -0.95, -0.12, -1.3, -0.24, -1.75, -0.7, -2, -1.2, -0.7, -1.2], [1, 13, 0.04, -0.78, -0.18, -0.98, -0.12, -1.3, -0.24, -1.62, -0.55, -1.8, -1], [1, 13, 0.04, -0.8, -0.5, -1.1, -0.66, -1.4, -0.9], [2, 18, 1, 0.34, 1.16, 0.44, 1.38, 0.3, 1.2, 0.24, 1.1, 0.12],
]);
// A yellow mouse with black ear tips and an open mouth.
const h03Pika = h03Ink([
  [2, 2, -0.73, 0.4, -0.76, 1, -0.3, 1, -0.33, 0.41, -0.53, 0.33], [2, 2, 0.29, 1, 0.74, 1, 0.74, 0.32, 0.42, 0.39, 0.31, 0.52], [0, 5, -0.41, -0.27, 0.17, 0.13], [0, 5, 0.43, -0.24, 0.17, 0.13], [0, 6, -0.51, -0.21, 0.05, 0.05], [0, 6, 0.35, -0.19, 0.05, 0.04], [1, 7, 0.04, -0.03, -0.29, 0.04, -0.28], [0, 8, 0.01, -0.49, 0.16, 0.12], [0, 13, 0.01, -0.49, 0.11, 0.07], [0, 10, -0.57, -0.5, 0.14, 0.1], [0, 10, 0.58, -0.48, 0.14, 0.1],
]);
// A pink rabbit's hood round a white face, a yellow bow on one side.
const h03Melody = h03Ink([
  [2, 4, 0.6, -0.32, 0.54, -0.51, 0.4, -0.61, 0.17, -0.67, -0.18, -0.68, -0.41, -0.63, -0.55, -0.52, -0.61, -0.34, -0.56, -0.16, -0.42, -0.04, -0.18, 0.03, 0.19, 0.03, 0.43, -0.02, 0.57, -0.14], [0, 10, -0.54, -0.54, 0.12, 0.08], [0, 10, 0.56, -0.52, 0.12, 0.07], [0, 5, -0.38, -0.33, 0.13, 0.15], [0, 6, -0.41, -0.28, 0.05, 0.05], [0, 14, -0.34, -0.41, 0.05, 0.04], [0, 5, 0.39, -0.36, 0.13, 0.15], [0, 6, 0.35, -0.3, 0.05, 0.05], [0, 14, 0.41, -0.43, 0.05, 0.04], [0, 7, -0.05, -0.34, 0.05, 0.04], [2, 13, -0.42, 0.25, -0.22, 0.41, -0.13, 0.14, -0.19, 0.08, -0.41, 0.11], [2, 13, -0.8, 0.09, -0.56, 0.13, -0.52, 0.02, -0.62, -0.12, -0.74, -0.08], [0, 6, -0.47, 0.08, 0.07, 0.07], [2, 12, 0.49, -1.62, 0.44, -1.81, 0.31, -1.95, 0.11, -2.03, -0.11, -2.03, -0.3, -1.96, -0.44, -1.83, -0.49, -1.64, -0.46, -1.45, -0.33, -1.3, -0.13, -1.21, 0.12, -1.2, 0.32, -1.28, 0.45, -1.43],
]);
// A cream squirrel with a yellow quiff and a sideways glare.
const h03Marshal = h03Ink([
  [2, 2, -0.66, 0.27, -0.65, 0.33, -0.63, 0.38, -0.59, 0.42, -0.54, 0.45, -0.48, 0.46, -0.43, 0.45, -0.38, 0.42, -0.34, 0.38, -0.32, 0.33, -0.31, 0.27, -0.33, 0.17, -0.65, 0.17], [2, 1, -0.6, 0.25, -0.59, 0.29, -0.57, 0.32, -0.55, 0.35, -0.52, 0.36, -0.49, 0.37, -0.45, 0.36, -0.42, 0.35, -0.4, 0.32, -0.39, 0.29, -0.38, 0.25, -0.39, 0.17, -0.59, 0.17], [2, 2, 0.35, 0.27, 0.35, 0.33, 0.38, 0.38, 0.42, 0.42, 0.47, 0.45, 0.52, 0.46, 0.58, 0.45, 0.62, 0.42, 0.66, 0.38, 0.69, 0.33, 0.69, 0.27, 0.68, 0.17, 0.35, 0.17], [2, 1, 0.41, 0.25, 0.42, 0.29, 0.43, 0.32, 0.46, 0.35, 0.49, 0.36, 0.52, 0.37, 0.55, 0.36, 0.58, 0.35, 0.61, 0.32, 0.62, 0.29, 0.63, 0.25, 0.62, 0.17, 0.41, 0.17], [2, 11, -0.26, 0.13, -0.11, 0.13, -0.07, 0.24, 0.05, 0.14, 0.1, 0.25, 0.18, 0.15, 0.26, 0.17, 0.28, 0.04, 0.34, -0.07, 0.18, -0.05, 0.16, -0.14, 0.07, -0.08, -0.08, -0.2, -0.11, -0.04, -0.2, 0], [2, 5, -0.6, -0.12, -0.17, -0.29, -0.21, -0.46, -0.36, -0.48, -0.53, -0.38], [2, 4, -0.55, -0.18, -0.35, -0.26, -0.37, -0.43, -0.48, -0.35], [2, 5, 0.56, -0.13, 0.12, -0.33, 0.19, -0.47, 0.39, -0.51, 0.56, -0.41], [2, 4, 0.18, -0.36, 0.36, -0.28, 0.37, -0.47, 0.23, -0.44], [1, 5, 0.04, -0.59, -0.12, -0.19, -0.3], [1, 5, 0.04, 0.14, -0.33, 0.55, -0.15], [1, 8, 0.04, -0.2, -0.6, -0.02, -0.5, 0.14, -0.61], [0, 10, -0.64, -0.52, 0.11, 0.11], [0, 10, 0.58, -0.55, 0.11, 0.11],
]);
// A teal animal with a sprout on its brow and an oval mark on its side.
const h03Teal = h03Ink([
  [2, 11, -0.2, 0.16, -0.07, 0.14, 0.01, 0.09, 0.12, 0.15, 0.24, 0.14, 0.2, 0.05, 0.1, 0.01, 0.04, -0.08, -0.03, -0.03, -0.05, 0.02, -0.16, 0.06], [0, 5, -0.46, -0.25, 0.14, 0.15], [0, 5, 0.42, -0.25, 0.14, 0.14], [1, 8, 0.04, -0.2, -0.4, -0.15, -0.44, -0.08, -0.43, -0.03, -0.38, 0.02, -0.43, 0.09, -0.44, 0.13, -0.4], [0, 10, -0.68, -0.41, 0.12, 0.08], [0, 10, 0.59, -0.42, 0.12, 0.07], [0, 14, 1.42, 0.05, 0.13, 0.36], [0, 2, 1.42, 0.05, 0.09, 0.3],
]);
// A pink cat with hearts in its eyes.
const h03Hearts = h03Ink([
  [2, 1, -0.49, 0.49, -0.26, 0.07, -0.63, 0.06], [2, 1, 0.52, 0.53, 0.66, 0.07, 0.27, 0.13], [0, 4, -0.45, -0.3, 0.28, 0.23], [2, 5, -0.44, -0.23, -0.39, -0.17, -0.32, -0.17, -0.26, -0.23, -0.27, -0.29, -0.35, -0.38, -0.45, -0.46, -0.54, -0.39, -0.62, -0.3, -0.63, -0.24, -0.57, -0.18, -0.5, -0.18], [0, 4, 0.36, -0.28, 0.26, 0.22], [2, 5, 0.37, -0.23, 0.42, -0.17, 0.49, -0.17, 0.54, -0.22, 0.53, -0.28, 0.45, -0.37, 0.37, -0.43, 0.28, -0.37, 0.2, -0.29, 0.19, -0.23, 0.25, -0.18, 0.32, -0.18], [0, 7, -0.03, -0.31, 0.06, 0.04], [0, 9, -0.67, -0.61, 0.05, 0.07], [0, 9, -0.53, -0.63, 0.05, 0.07], [0, 9, 0.41, -0.62, 0.05, 0.07], [0, 9, 0.55, -0.62, 0.05, 0.07], [0, 4, 1.4, 0, 0.3, 0.2], [0, 9, 1.52, -0.02, 0.12, 0.1],
]);
// One half sage, one half black over yellow, a black band across the eyes.
const h03Half = h03Ink([
  [2, 3, 0.01, -0.45, 0.01, -1.1, 0.05, -1.83, 1.36, -1.75, 1.13, -0.46], [2, 3, 0.7, -0.9, 0.7, 1, 2.6, 1.2, 2.6, -1.2, 0.8, -1.2], [2, 2, 0.03, 0.86, 0.09, -0.56, 0.39, -0.55, 0.7, -0.52, 1.15, -0.41, 1.07, 0.86], [2, 2, 0.6, 1.2, 0.6, -0.5, 0.9, -0.36, 1.06, -0.06, 1, 0.3, 1.1, 0.5, 1.34, 0.56, 1.3, 0.72, 1.5, 0.82, 1.4, 1.2], [2, 2, 0.02, 0.7, 0.9, 0.7, 1.2, 1.5, 1.2, 3, 0.02, 3], [2, 2, -1, -0.05, 0.07, -0.03, 0.09, -0.43, -0.99, -0.4], [2, 1, -0.47, 0.42, -0.29, 0.19, -0.59, 0.14], [2, 4, 0.5, 0.39, 0.62, 0.11, 0.32, 0.16], [1, 8, 0.05, -0.25, -0.59, 0.01, -0.6], [2, 2, -0.7, -0.03, -2.6, 0.02, -2.6, -0.35, -0.7, -0.38],
]);
// A grey cat with a grin, a green leaf on its brow and a tan belly.
const h03Totoro = h03Ink([
  [2, 11, 0.01, 0.37, 0.14, 0.15, 0.13, -0.01, 0.01, -0.15, -0.15, -0.09, -0.21, 0.07, -0.11, 0.21], [1, 8, 0.04, -0.02, -0.02, -0.02, 0.18], [1, 8, 0.04, -0.12, 0.04, -0.02, 0.18, 0.08, 0.07], [0, 4, -0.47, -0.27, 0.27, 0.21], [0, 5, -0.47, -0.27, 0.19, 0.15], [0, 4, 0.39, -0.29, 0.26, 0.21], [0, 5, 0.39, -0.29, 0.19, 0.15], [0, 7, -0.04, -0.32, 0.05, 0.03], [2, 6, -0.25, -0.4, 0.14, -0.39, 0.11, -0.52, -0.04, -0.58, -0.19, -0.53], [1, 14, 0.02, -0.15, -0.41, -0.15, -0.56], [1, 14, 0.02, -0.05, -0.4, -0.05, -0.56], [1, 14, 0.02, 0.04, -0.4, 0.04, -0.56], [1, 9, 0.04, -0.74, -0.45, -0.61, -0.53], [1, 9, 0.04, -0.75, -0.67, -0.61, -0.62], [1, 9, 0.04, 0.49, -0.55, 0.64, -0.51], [1, 9, 0.04, 0.48, -0.66, 0.59, -0.7], [2, 12, 0.66, -1.7, 0.6, -1.97, 0.42, -2.19, 0.16, -2.34, -0.15, -2.37, -0.42, -2.28, -0.61, -2.09, -0.67, -1.81, -0.6, -1.52, -0.41, -1.29, -0.14, -1.15, 0.18, -1.13, 0.44, -1.23, 0.61, -1.43], [1, 13, 0.04, -0.45, -1.56, -0.34, -1.44, -0.25, -1.54], [1, 13, 0.04, -0.1, -1.53, -0.01, -1.41, 0.09, -1.52], [1, 13, 0.04, 0.24, -1.51, 0.33, -1.39, 0.43, -1.49],
]);
// A black cat with shining eyes, its paws over a white scarf.
const h03Scarfed = h03Ink([
  [2, 1, -0.48, 0.39, -0.3, 0.14, -0.61, 0.08], [2, 1, 0.52, 0.41, 0.64, 0.09, 0.34, 0.14], [0, 4, -0.38, -0.33, 0.25, 0.21], [0, 5, -0.38, -0.33, 0.18, 0.15], [0, 6, -0.38, -0.38, 0.11, 0.06], [0, 4, -0.49, -0.24, 0.05, 0.05], [0, 4, 0.41, -0.32, 0.25, 0.2], [0, 5, 0.41, -0.32, 0.18, 0.15], [0, 6, 0.41, -0.37, 0.11, 0.06], [0, 4, 0.3, -0.23, 0.05, 0.05], [0, 7, 0.03, -0.33, 0.04, 0.03], [2, 13, -0.92, -0.98, -0.88, -0.69, -0.76, -0.59, 0.79, -0.58, 0.93, -0.68, 0.96, -1.06, 0.66, -0.9, -0.61, -0.9], [1, 14, 0.04, -0.84, -0.67, -0.8, -0.75, -0.74, -0.65], [2, 13, 0.7, -0.5, 1, -0.6, 1.02, -1.2, 0.7, -1.2], [2, 13, -0.7, -0.5, -1, -0.6, -1.02, -1.2, -0.7, -1.2], [2, 2, -0.1, -0.77, -0.12, -0.96, -0.19, -1.11, -0.28, -1.19, -0.4, -1.19, -0.49, -1.12, -0.55, -0.98, -0.57, -0.78, -0.55, -0.68, -0.49, -0.61, -0.39, -0.57, -0.27, -0.57, -0.18, -0.6, -0.12, -0.67], [2, 2, 0.62, -0.76, 0.59, -0.94, 0.52, -1.09, 0.42, -1.16, 0.3, -1.17, 0.21, -1.1, 0.16, -0.96, 0.14, -0.77, 0.16, -0.67, 0.22, -0.6, 0.32, -0.56, 0.44, -0.56, 0.53, -0.6, 0.6, -0.67],
]);
// A pale violet cat with a white headband, yellow eyes and blue brush-drawn arms.
const h03Dream = h03Ink([
  [2, 12, -1.06, 0.08, 1, 0.14, 1.01, -0.18, -1.03, -0.19], [2, 12, 0.7, 0.18, 2.6, 0.3, 2.6, -0.05, 0.7, -0.14], [2, 12, -0.7, 0.18, -2.6, 0.3, -2.6, -0.05, -0.7, -0.14], [2, 1, -0.48, 0.46, -0.26, 0.16, -0.55, 0.05], [2, 1, 0.53, 0.45, 0.66, 0.13, 0.27, 0.15], [1, 11, 0.04, -0.54, -0.01, -0.43, 0.06, -0.31, 0, -0.48, -0.02], [1, 11, 0.04, 0.42, -0.02, 0.53, 0.05, 0.58, -0.02, 0.67, 0.01], [0, 4, -0.3, -0.35, 0.23, 0.19], [0, 5, -0.3, -0.35, 0.17, 0.15], [0, 14, -0.3, -0.41, 0.11, 0.06], [0, 6, -0.4, -0.27, 0.05, 0.04], [0, 4, 0.46, -0.37, 0.23, 0.2], [0, 5, 0.46, -0.37, 0.18, 0.15], [0, 14, 0.47, -0.43, 0.11, 0.06], [0, 6, 0.36, -0.29, 0.05, 0.04], [0, 7, 0.09, -0.36, 0.05, 0.03], [2, 13, -0.02, -0.6, 0.17, -0.5, 0.19, -0.59, 0.1, -0.7, -0.01, -0.75], [1, 9, 0.04, -0.5, -0.89, -0.37, -0.67, -0.21, -0.6, -0.08, -0.68, -0.02, -0.86, -0.06, -1.03], [1, 9, 0.04, 0.68, -0.88, 0.51, -0.67, 0.34, -0.59, 0.22, -0.68, 0.27, -0.86, 0.29, -1.02],
]);
// A green frog-lipped cat in a blue pullover, holding a heart; a buckle with two letters.
const h03Hood = h03Ink([
  [2, 2, -1.58, -0.58, 0.73, -0.59, 0.77, -0.78, 1.53, -1.83, -1.55, -1.84], [2, 2, 0.7, -0.58, 1, -0.5, 1.4, -0.3, 2.8, 0.2, 2.8, -1.3, 0.7, -1.3], [2, 2, -0.7, -0.58, -1, -0.5, -1.4, -0.3, -2.8, 0.2, -2.8, -1.3, -0.7, -1.3], [2, 2, -1.3, 1.8, 1.3, 1.8, 1.3, 3.2, -1.3, 3.2], [2, 1, -0.57, 0.46, -0.37, 0.15, -0.68, 0.07], [2, 1, 0.54, 0.44, 0.63, 0.11, 0.2, 0.13], [0, 4, -0.34, -0.13, 0.2, 0.18], [0, 5, -0.34, -0.13, 0.13, 0.12], [0, 4, 0.31, -0.14, 0.15, 0.13], [0, 5, 0.31, -0.15, 0.09, 0.08], [1, 9, 0.04, -0.74, -0.21, -0.59, -0.26], [1, 9, 0.04, -0.75, -0.4, -0.58, -0.38], [1, 9, 0.04, 0.52, -0.21, 0.67, -0.2], [1, 9, 0.04, 0.51, -0.31, 0.66, -0.35], [2, 8, -0.5, -0.32, 0.38, -0.27, 0.46, -0.36, 0.43, -0.45, -0.43, -0.49, -0.54, -0.44], [1, 9, 0.04, -0.46, -0.39, 0.37, -0.35], [2, 3, -0.76, -1.28, -0.77, -1.11, -0.62, -1.07, -0.53, -0.96, -0.5, -0.78, -0.38, -0.7, -0.26, -0.73, -0.21, -0.85, -0.27, -1.06, -0.44, -1.24], [2, 3, 0.66, -1.29, 0.63, -1.1, 0.48, -1.01, 0.36, -0.8, 0.21, -0.7, 0.06, -0.73, 0.05, -0.84, 0.16, -1.04, 0.37, -1.24], [1, 9, 0.04, -0.96, -1.01, -0.82, -1.09, -0.64, -1.08, -0.54, -0.97, -0.51, -0.78, -0.38, -0.68, -0.26, -0.72, -0.2, -0.85, -0.25, -1.06, -0.43, -1.25, -0.68, -1.32, -0.95, -1.27], [1, 9, 0.04, 0.94, -1.03, 0.83, -1.09, 0.64, -1.1, 0.48, -1, 0.36, -0.79, 0.21, -0.69, 0.06, -0.72, 0.04, -0.84, 0.16, -1.05, 0.37, -1.25, 0.65, -1.32, 0.95, -1.26], [2, 13, -0.09, -0.57, -0.02, -0.51, 0.07, -0.51, 0.13, -0.57, 0.12, -0.63, 0.02, -0.72, -0.08, -0.79, -0.2, -0.72, -0.29, -0.63, -0.31, -0.56, -0.24, -0.51, -0.15, -0.51], [0, 4, -0.39, -0.65, 0.04, 0.04], [0, 4, -0.28, -0.67, 0.04, 0.04], [0, 4, -0.19, -0.73, 0.04, 0.04], [0, 4, 0.01, -0.72, 0.04, 0.04], [0, 4, 0.11, -0.65, 0.04, 0.04], [0, 4, 0.23, -0.65, 0.04, 0.04], [2, 14, -0.47, -1.56, -0.33, -1.1, 0.35, -1.1, 0.56, -1.56], [2, 9, -0.36, -1.48, -0.25, -1.18, 0.28, -1.18, 0.44, -1.48], [1, 6, 0.04, -0.16, -1.24, -0.16, -1.44, -0.07, -1.42, -0.01, -1.34, -0.06, -1.26, -0.16, -1.24], [1, 6, 0.04, 0.24, -1.28, 0.16, -1.24, 0.08, -1.28, 0.08, -1.38, 0.15, -1.44, 0.24, -1.4],
]);
// The festival fox for the hat below: one ear only, brighter paint.
const h03Festive = h03Ink([
  [2, 1, -0.5, 0.45, -0.28, 0.12, -0.69, 0.04], [0, 2, -0.02, -0.04, 0.08, 0.08], [0, 2, -0.02, 0.04, 0.06, 0.06], [0, 2, 0.06, -0.01, 0.06, 0.06], [0, 2, 0.02, -0.1, 0.06, 0.06], [0, 2, -0.07, -0.1, 0.06, 0.06], [0, 2, -0.09, -0.01, 0.06, 0.06], [0, 3, -0.32, -0.08, 0.06, 0.08], [0, 3, 0.26, -0.06, 0.05, 0.08], [0, 3, -0.53, -0.12, 0.04, 0.04], [0, 3, 0.45, -0.09, 0.04, 0.04], [0, 2, -0.03, -0.29, 0.05, 0.03], [1, 5, 0.04, -0.71, -0.29, -0.68, -0.44, -0.57, -0.5, -0.39, -0.46], [1, 5, 0.04, -0.78, -0.67, -0.64, -0.71, -0.45, -0.65], [1, 5, 0.04, 0.64, -0.24, 0.6, -0.37, 0.5, -0.45, 0.34, -0.44], [1, 5, 0.04, 0.34, -0.59, 0.47, -0.64, 0.64, -0.63], [1, 4, 0.04, -0.42, -0.33, -0.32, -0.36], [1, 4, 0.04, 0.26, -0.33, 0.37, -0.3], [1, 4, 0.04, -0.25, -0.41, -0.15, -0.49, -0.03, -0.38, 0.09, -0.48, 0.2, -0.38],
]);
// A blushing face with raised brows and a flat mouth.
const h03Flushed = h03Ink([
  [0, 14, -0.49, -0.37, 0.22, 0.16], [0, 14, 0.56, -0.37, 0.21, 0.16], [0, 9, -0.29, -0.15, 0.24, 0.2], [0, 10, -0.3, -0.15, 0.16, 0.13], [0, 9, 0.37, -0.15, 0.24, 0.2], [0, 10, 0.37, -0.15, 0.15, 0.13], [1, 13, 0.04, -0.56, 0.06, -0.47, 0.15, -0.29, 0.19], [1, 13, 0.04, 0.32, 0.19, 0.47, 0.16, 0.57, 0.07], [1, 4, 0.05, -0.08, -0.52, 0.2, -0.52],
]);

// Place, name of the shape, ears, painting, extras.
const h03List = [
  [84, 'Jiji', 'cat', h03Jiji], [85, 'Soot', 'none', h03Soot], [86, 'Tiger', 'low', h03Tiger], [87, 'Mask', 'cat', h03Mask],
  [88, 'Frog', 'frog', h03Frog], [89, 'Tabby', 'cat', h03Tabby], [90, 'Cross', 'cat', h03Cross, { lid: 0.16 }], [91, 'Meowth', 'cat', h03Meowth],
  [92, 'Slime', 'peak', h03Slime, { more: h03Stalk }], [93, 'BunnyDark', 'cat', h03BunnyDark], [94, 'BunnyLens', 'cat', h03BunnyLens], [95, 'Scarf', 'cat', h03Scarf],
  [96, 'Fox', 'cat', h03Fox], [97, 'Patch', 'cat', h03Patch, { more: h03Sling }], [98, 'Puppy', 'cat', h03Puppy], [99, 'Star', 'cat', h03Star],
  [100, 'Snug', 'cat', h03Snug], [101, 'SnugTwo', 'cat', h03SnugTwo], [102, 'Grump', 'cat', h03Grump], [103, 'Bus', 'cat', h03Bus],
  [104, 'Blush', 'cat', h03Blush], [105, 'Leaf', 'cat', h03Leaf], [107, 'Bowtie', 'cat', h03Bowtie], [108, 'Ribbon', 'cat', h03Ribbon],
  [109, 'Pika', 'cat', h03Pika], [110, 'Bunny', 'cat', h03Bunny], [111, 'Melody', 'low', h03Melody], [112, 'Marshal', 'low', h03Marshal],
  [113, 'Teal', 'cat', h03Teal], [114, 'Hearts', 'cat', h03Hearts], [115, 'Half', 'cat', h03Half], [116, 'Totoro', 'cat', h03Totoro],
  [117, 'Scarfed', 'cat', h03Scarfed], [118, 'Dream', 'cat', h03Dream], [119, 'Hood', 'cat', h03Hood],
];

export const H03 = {
  shapes: {
    ...Object.fromEntries(h03List.map(([place, name, ears, ink, extras]) => [`h03${name}`, { map: h03Key(ears, ink, extras), step: 0.7, of: (_, at) => at === place }])),
    h03Rabbit: { map: h03Rabbit, step: 0.65, of: (_, at) => at === 106 },
  },
};

// --- shirouu.kaps: One-offs / Special -----------------------------------------------------------------
// The festival fox mask with a Santa hat pulled over one ear: a red bobble cap in a ring of white fur, a pompom at its tip.
model('d59d555d', 'shirouu.kaps', 'One-offs / Special', 'body ear flower dot mouth whisker hat fur pom ring eye nose bow brow cheek face', { face: 'body', flower: 'ear', dot: 'flower', whisker: 'dot', pom: 'fur', nose: 'ear', bow: 'eye', brow: 'mouth', cheek: 'body', hat: 'ear', fur: 'body', ring: 'body', eye: 'mouth' }, h03Key('cat', h03Festive, {
  flat: 15,
  more: (x, y, z) => {
    if (x < -0.1 || y < -0.3 || z < 0.7) return;
    const X = x - 0.46, Y = y - 0.36, p = Y * 0.92 + (z - 1.24) * 0.4, n = (z - 1.24) * 0.92 - Y * 0.4, a = atan2(p, X);
    add(ring(X, p, n, 0.36 + 0.012 * sin(a * 9), 0.095 + 0.012 * sin(a * 13)), 7);
    melt(egg(X, p, n - 0.02, 0.34, 0.33, 0.3), 0.03, 6);
    melt(limb(X, p, n, 0.02, 0, 0.24, 0.16, -0.16, 0.24, 0.13, 0.08), 0.1, 6);
    add(ball(X - 0.2, p + 0.22, n - 0.23, 0.085), 8);
  },
}), {
  step: 0.7, shapes: {
    tsuneko: borrow('k378686e3', (_, at) => at === 1),
    // A blushing emoji face with wide grey eyes on the low-eared key.
    flushed: { map: h03Key('low', h03Flushed, { flat: 15 }), step: 0.7, of: (_, at) => at === 2 },
  },
});

// --- shirouu.kaps: Etc. / Personal Projects -------------------------------------------------------------
// The blobby animals: a glossy squashed head on a plain key, a snout of two beads, bead eyes and cheeks, small ears and a bow of
// two green leaves on the crown. `drizzle` runs chocolate over the brow.
const h03Blob = (drizzle) => (x, y, z) => {
  const ax = abs(x), Y = y + 0.05, Z = z - 1.08;
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0, 0.62), 1);
  if (z < 0.4) return dist();
  add(egg(x, Y, Z, 0.96, 0.84, 0.67), 0);
  const v = Z * 0.8 + Y * 0.6, n = Z * 0.6 - Y * 0.8;
  if (n > 0) {
    if (dist() < 0.05) paint(max(-0.2 - x + 0.5 * v * v, -0.5 - v + 0.25 * x), 11);
    if (drizzle) raise(ax < 0.45 ? max(abs(v - 0.27 - 0.15 * sin(x * 17)) * 0.36 - 0.022, ax - 0.36) : 9, 0.03, 12, 0.02);
    add(egg(ax - 0.17, v + 0.18, n - 0.74, 0.19, 0.17, 0.16), 2);
    add(egg(x, v + 0.05, n - 0.86, 0.09, 0.075, 0.08), 3);
    add(ball(ax - 0.5, v + 0.1, n - 0.67, 0.07), 4);
    add(ball(ax - 0.7, v + 0.22, n - 0.47, 0.11), 5);
  }
  // Ears: beads drawn out to a soft point.
  const p = (ax - 0.72) * 0.8 - (z - 1.55) * 0.6, q = (ax - 0.72) * 0.6 + (z - 1.55) * 0.8;
  add(smax(egg(p, y - 0.14, q, 0.24, 0.17, 0.27), (abs(p) + 0.55 * q - 0.21) * 0.85, 0.12), x < 0 ? 6 : 7);
  if (drizzle) add(egg(ax - 0.62, y + 0.02, z - 1.48, 0.11, 0.08, 0.1), 8);
  // Leaves, with a pale stroke near the root.
  const up = (z - 1.6) * 0.9 + (y - 0.05) * 0.44, out = (z - 1.6) * 0.44 - (y - 0.05) * 0.9, a = up * 0.72 + (ax - 0.07) * 0.69 - 0.23, b = (ax - 0.07) * 0.72 - up * 0.69;
  const l = hypot(max(smax(hypot(a, b + 0.09) - 0.31, hypot(a, b - 0.09) - 0.31, 0.04) + 0.12, 0), out) - 0.12;
  if (l < dist()) { add(l, 9); if (out > 0) paint(line(ax, up, 0.13, 0.06, 0.28, 0.21, 0.05), 10); }
  return dist();
};
const H03_FLOWER = 1.0472, H03_CURL = [0.57, -0.07, 0.42, -0.06, 0.4, -0.17, 0.54, -0.2, 0.53, -0.33, 0.41, -0.35];
model('6e6a2245', 'shirouu.kaps', 'Etc. / Personal Projects', 'body block snout nose eye cheek earl earr inear leaf shine patch drizzle beak wing petal heart bow stripe innerl innerr brow mouth whisker gold ear flower', { block: 'body', earr: 'earl', patch: 'body', inear: 'snout', shine: 'leaf', wing: 'body', heart: 'bow' }, h03Blob(false), {
  step: 0.7, defaults: { eye: '#22222a' }, shapes: {
    drizzled: { map: h03Blob(true), step: 0.6, of: (_, at) => at === 4 },
    // A bear pressed out of clay on a square key: ears, snout, cheeks and a bow with a heart all stand up from the top.
    clay: {
      map: (x, y, z) => {
        const ax = abs(x), lift = z - 0.98;
        begin();
        add(cap(x, y, z, 0.78, 0.16, 0, 1.0), 0);
        if (z < 0.6) return dist();
        add(egg(ax - 0.52, y - 0.52, lift - 0.04, 0.23, 0.24, 0.24), 6);
        add(limb(ax, y, lift, 0.18, 0.74, -0.03, 0.17, 0.44, 0.02, 0.06, 0.045), 18);
        add(egg(x, y - 0.03, lift, 0.27, 0.23, 0.17), 2);
        add(egg(x, y - 0.17, lift - 0.12, 0.075, 0.07, 0.07), 3);
        add(ball(ax - 0.43, y + 0.02, lift - 0.01, 0.06), 4);
        add(ball(ax - 0.59, y + 0.13, lift, 0.09), 5);
        melt(egg((ax - 0.27) * 0.98, y + 0.45, lift, 0.2, 0.17 + 0.05 * clamp((ax - 0.15) * 4), 0.13), 0.02, 17);
        const u = ax - 0.065, w = y + 0.42;
        add(smax(min(hypot(u, w - 0.03) - 0.085, max(ax * 0.72 + abs(w) * 0.69 - 0.115, w - 0.03)), abs(lift - 0.05) - 0.12, 0.05), 16);
        return dist();
      }, step: 0.7, of: (_, at) => at === 0,
    },
    // A round white bird on a white key: yellow bill, a round wing on either side and a flower of six beads on its crown.
    borb: {
      map: (x, y, z) => {
        const ax = abs(x), Z = z - 1.1, v = Z * 0.94 + y * 0.34, n = Z * 0.34 - y * 0.94;
        begin();
        add(cap(x, y, z, 0.62, 0.04, 0, 0.72), 1);
        if (z < 0.4) return dist();
        add(egg(x, y, Z, 0.88, 0.76, 0.66), 0);
        add(smax(hypot(y, Z - 0.02) - 0.34, abs(ax - 0.91) - 0.09, 0.08), 14);
        if (n > 0) {
          add(egg(x, v - 0.02, n - 0.72, 0.26, 0.13, 0.17), 13);
          add(ball(ax - 0.47, v - 0.03, n - 0.61, 0.07), 4);
          paint(egg(ax - 0.66, v + 0.09, n - 0.5, 0.09, 0.12, 0.2), 5);
        }
        if (z > 1.5) {
          let a = atan2(y - 0.02, x); a -= H03_FLOWER * round(a / H03_FLOWER);
          const r = hypot(x, y - 0.02);
          add(egg(r * cos(a) - 0.24, r * sin(a), z - 1.78, 0.16, 0.135, 0.11), 15);
          add(egg(x, y - 0.02, z - 1.81, 0.13, 0.13, 0.1), 24);
        }
        return dist();
      }, step: 0.75, of: (_, at) => at === 5,
    },
    // The first Nekomata, with a gold curl on the eyepatch.
    neko: {
      map: (x, y, z) => {
        const d = lend('k5d5f23e8')(x, y, z);
        if (d > 0.3) return d;
        if (material() === 5 && y < 0.02 && dist() < 0.05) {
          for (let i = 0; i < 10; i += 2) paint(line(x, y, H03_CURL[i], H03_CURL[i + 1], H03_CURL[i + 2], H03_CURL[i + 3], 0.036), 11);
          paint(min(disc(x - 0.24, y + 0.03, 0.035, 0.06), disc(x - 0.6, y + 0.07, 0.035, 0.06)), 11);
        }
        return dist();
      }, step: 0.7, mats: 'body earl earr innerl innerr patch eye brow nose mouth whisker gold'.split(' '), of: (_, at) => at === 6,
    },
    kitsune: borrow('kee05ffca', (_, at) => at === 7),
  },
});

// --- Archetype: Blindbag Jan 25 -----------------------------------------------------------------------
// A mixed bag of the maker's own sculpts in one-off resins: above all the Kolkrabba, an octopus with a heavy
// smooth head, its arms rolled up on the walls of the key. The other caps in the bag are borrowed further down.

// The arms are drawn unrolled: s runs round the block (0 the middle of the front, 1.8 the middle of the right side), h up it.
const h04Spot = (s, H, o = 0) => {
  const h = 0.09 + 0.94 * H, t = (s * PI) / 3.6, c = cos(t), k = sin(t), w = (1.08 - 0.45 * h + o) / (c ** 4 + k ** 4) ** 0.25;
  return [w * k, 0.03 - w * c, h];
};
const H04ARMS = [
  // The big spiral on the left front corner.
  [-0.34, 0.07, 0.12, -0.36, 0.3, 0.145, -0.36, 0.58, 0.15, -0.52, 0.85, 0.155, -0.82, 0.95, 0.155, -1.12, 0.84, 0.15, -1.24, 0.56, 0.145, -1.08, 0.3, 0.14, -0.82, 0.28, 0.135, -0.68, 0.46, 0.13, -0.82, 0.62, 0.125, -0.92, 0.5, 0.11],
  // Two that hump over on the left side and end in a ring near the foot, and a stump behind them.
  [-0.7, 1.12, 0.15, -1.2, 1.14, 0.155, -1.58, 1.0, 0.155, -1.68, 0.74, 0.145, -1.52, 0.5, 0.135, -1.46, 0.28, 0.12, -1.6, 0.12, 0.11, -1.82, 0.18, 0.1, -1.82, 0.37, 0.08, -1.68, 0.38, 0.06],
  [-1.3, 1.22, 0.15, -1.8, 1.14, 0.155, -2.12, 0.94, 0.15, -2.1, 0.66, 0.14, -1.98, 0.44, 0.13, -2.08, 0.22, 0.12, -2.32, 0.22, 0.11, -2.4, 0.44, 0.1, -2.24, 0.54, 0.07],
  [-2.0, 1.2, 0.15, -2.5, 1.08, 0.155, -2.74, 0.82, 0.15, -2.74, 0.5, 0.14, -2.6, 0.34, 0.12],
  // In front: a curl beside the trunk that runs on into a wide loop.
  [0.1, 0.4, 0.06, 0.0, 0.52, 0.085, 0.04, 0.7, 0.105, 0.22, 0.74, 0.12, 0.33, 0.58, 0.13, 0.34, 0.36, 0.13, 0.48, 0.17, 0.13, 0.7, 0.18, 0.13, 0.84, 0.36, 0.13, 0.8, 0.58, 0.13],
  // The right front corner: over from the back, a sharp turn under the eye, back again and down into a ring.
  [1.75, 1.18, 0.15, 1.3, 1.06, 0.155, 0.86, 1.02, 0.155, 0.64, 0.86, 0.15, 0.76, 0.7, 0.145, 1.06, 0.7, 0.145, 1.34, 0.72, 0.145, 1.54, 0.54, 0.14, 1.5, 0.28, 0.125, 1.28, 0.16, 0.11, 1.1, 0.28, 0.095, 1.16, 0.44, 0.07],
  [1.5, 1.24, 0.15, 2.0, 1.12, 0.155, 2.26, 0.88, 0.15, 2.18, 0.62, 0.14, 1.98, 0.44, 0.13, 1.96, 0.22, 0.12, 2.2, 0.13, 0.11, 2.42, 0.3, 0.095, 2.3, 0.46, 0.065],
  [2.2, 1.2, 0.15, 2.7, 1.04, 0.155, 2.86, 0.74, 0.145, 2.72, 0.42, 0.13, 2.86, 0.2, 0.11],
  [3.2, 1.1, 0.15, 3.42, 0.8, 0.15, 3.3, 0.45, 0.13, 3.45, 0.2, 0.11], [3.7, 1.1, 0.15, 4.0, 0.8, 0.15, 3.9, 0.45, 0.13, 4.05, 0.2, 0.11],
];
/** Rounds the arms off and cuts them into short runs, each with the ball it fits in, its number, and the cups on it. */
const H04RIG = H04ARMS.flatMap((a, arm) => {
  const p = [], out = [], at = (i, j) => a[clamp(i, 0, a.length / 3 - 1) * 3 + j];
  for (let i = 0; i < a.length / 3 - 1; i++) for (let j = 0; j < 3; j++) {
    const t = j / 3, q = [0, 1, 2].map((k) => { const b = at(i - 1, k), c = at(i, k), d = at(i + 1, k), e = at(i + 2, k); return 0.5 * (2 * c + (d - b) * t + (2 * b - 5 * c + 4 * d - e) * t * t + (3 * c - b - 3 * d + e) * t * t * t); });
    p.push([...h04Spot(q[0], q[1]), q[2], q[0], q[1]]);
  }
  p.push([...h04Spot(at(1e9, 0), at(1e9, 1)), at(1e9, 2), at(1e9, 0), at(1e9, 1)]);
  let run = 0;
  for (let i = 0; i < p.length - 1; i += 3) {
    const r = p.slice(i, i + 4), c = [0, 1, 2].map((k) => r.reduce((s, e) => s + e[k], 0) / r.length), cups = [];
    // A cup every so often along one flank, turned outwards.
    r.slice(1).forEach((e, j) => {
      const q = r[j], l = hypot(e[0] - q[0], e[1] - q[1], e[2] - q[2]);
      for (; run < l; run += 0.155) {
        const t = run / l, m = [0, 1, 2, 3, 4, 5].map((k) => q[k] + (e[k] - q[k]) * t), f = h04Spot(m[4], m[5], 0.1), n = [f[0] - m[0], f[1] - m[1], f[2] - m[2]].map((w) => w * 10), d = [0, 1, 2].map((k) => (e[k] - q[k]) / l);
        const b = [d[1] * n[2] - d[2] * n[1], d[2] * n[0] - d[0] * n[2], d[0] * n[1] - d[1] * n[0]];
        cups.push(...[0, 1, 2].map((k) => m[k] + m[3] * (0.72 * n[k] - 0.62 * b[k])), 0.03 + 0.2 * m[3]);
      }
      run -= l;
    });
    out.push({ arm, c, cups, r: max(...r.map((e) => hypot(e[0] - c[0], e[1] - c[1], e[2] - c[2]) + e[3])), v: r.slice(1).flatMap((e, j) => { const q = r[j], d = [0, 1, 2, 3].map((k) => e[k] - q[k]); return [q[0], q[1], q[2], q[3], ...d, 1 / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)]; }) });
  }
  return out;
});
let h04Run = H04RIG[0];
/** The nearest arm, if one is nearer than d; h04Run is the run it was found in. */
const h04Near = (x, y, z, d) => {
  for (const g of H04RIG) {
    const { c, r, v } = g, a = x - c[0], b = y - c[1], e = z - c[2], q = d + r;
    if (q <= 0 || a * a + b * b + e * e >= q * q) continue;
    for (let i = 0; i < v.length; i += 9) {
      const X = x - v[i], Y = y - v[i + 1], Z = z - v[i + 2], t = clamp((X * v[i + 4] + Y * v[i + 5] + Z * v[i + 6]) * v[i + 8]), f = X - v[i + 4] * t, k = Y - v[i + 5] * t, h = Z - v[i + 6] * t;
      const w = sqrt(f * f + k * k + h * h) - v[i + 3] - v[i + 7] * t;
      if (w < d) { d = w; h04Run = g; }
    }
  }
  return d;
};

/** A line of slime lying over the arms: [s, h, thickness, …] in the unrolled drawing, out = how far off the wall. */
const h04Slime = (p, out = 0.1) => { const o = []; for (let i = 0; i < p.length; i += 3) o.push(...h04Spot(p[i], p[i + 1], out), p[i + 2]); return o; };

/** The octopus. `tall`: on the high round-edged SA block, `cups`: suckers on the arms, `brick`: a foot of stone blocks,
 * `arms`: a part for each arm, `goo`: runs of slime, `rough`: weathered stone, `seams`: stitched plates,
 * `mark(x, y, z, ax, v)`: another part to paint on whatever is there, or nothing. */
const h04Kolk = ({ tall, cups, brick, arms, goo, mark, rough, seams } = {}) => (X, Y, Z) => {
  const k = tall ? 0.96 : 1, x = X / k, y = Y / k, z = (Z - (tall ? 0.24 : 0)) / k, ax = abs(x);
  begin();
  const b = tall ? cap(X, Y, Z, 0.5, 0.12, 0, 1.3) / k : cap(x, y, z, 0.66, 0.06, 0, 1.0);
  if (b > 0.9) return (b - 0.75) * k;
  if (brick && b < 0.06 && z < 0.8) {
    const c = floor(z / 0.17), v = min(z - c * 0.17, 0.17 - z + c * 0.17), a = ax > abs(y) ? y : x, j = 0.17 - abs(every(a + (c & 1 ? 0.17 : 0), 9, 0.34));
    add(b + 0.028 * smooth(0.03, 0.005, min(v, j)) - 0.01, 3);
  } else add(b, 3);
  const d = h04Near(x, y, z, dist() + 0.02);
  if (d < dist()) {
    add(d, arms ? arms[h04Run.arm] : 0);
    if (cups && dist() < 0.1) { const q = h04Run.cups; let e = 9; for (let i = 0; i < q.length; i += 4) e = min(e, ball(x - q[i], y - q[i + 1], z - q[i + 2], q[i + 3])); add(e, 4); }
  }
  if (z > 0.3) {
    melt(egg(x, y - 0.18, z - 1.04, 0.68, 0.68, 0.6), 0.03, 1);
    melt(limb(x, y, z, 0, -0.26, 1.28, 0, -0.86, 0.74, 0.33, 0.21), 0.14, 1);
    melt(egg(ax - 0.42, y + 0.22, z - 1.4, 0.24, 0.24, 0.17), 0.16, 1);
    if (dist() < 0.5 && y < 0.4) {
      // An eye: u runs outwards along it, w up, n out of the head.
      const a = ax - 0.45, c = y + 0.4, e = z - 1.3, u = 0.844 * a + 0.537 * c, w = -0.332 * a + 0.522 * c + 0.786 * e, n = 0.42 * a - 0.66 * c + 0.62 * e;
      carve(egg(u, w, n - 0.1, 0.22, 0.15, 0.16), 0.05, 7);
      add(egg(u, w - 0.01, n + 0.02, 0.18, 0.15, 0.15), 2);
      melt(tube(u, w, n, [-0.24, 0.04, 0.08, 0.05, 0, 0.14, 0.1, 0.06, 0.22, 0.08, 0.02, 0.05]), 0.05, 1);
      melt(tube(u, w, n, [-0.2, -0.06, 0.08, 0.035, 0, -0.14, 0.07, 0.045, 0.2, -0.08, 0.0, 0.035]), 0.04, 1);
    }
  }
  if (dist() < 0.05 && material() !== 2) {
    if (rough) swell(rough * (noise(x * 7, y * 7, z * 7, 4) - 0.5));
    if (seams && material() < 2) {
      // Double seams: up the middle of the head, across it over the eyes, and along the back of every arm.
      const s = material() === 1 ? min(abs(ax - 0.05), abs(z - 1.36 + 0.3 * ax), abs(y - 0.3 - 0.2 * ax)) : abs(d - dist()) > 0.02 ? 9 : h04Along(x, y, z);
      if (s < 0.05) swell(-0.03 * smooth(0.05, 0.015, s));
    }
  }
  if (goo && dist() < 0.3) for (const g of goo) melt(tube(x, y, z, g) - 0.06 * (noise(x * 5, y * 5, z * 5, 2) - 0.5), 0.05, 6);
  if (mark && dist() < 0.008) { const m = mark(x, y, z, ax, y * C + (z - 0.6) * S); if (m !== undefined) paint(-1, m); }
  return max(dist() * k, -Z);
};
/** How far a spot on an arm is from the middle line of its back. */
const h04Along = (x, y, z) => {
  const { v } = h04Run;
  let best = 9, o = 9;
  for (let i = 0; i < v.length; i += 9) {
    const X = x - v[i], Y = y - v[i + 1], Z = z - v[i + 2], t = clamp((X * v[i + 4] + Y * v[i + 5] + Z * v[i + 6]) * v[i + 8]), f = X - v[i + 4] * t, k = Y - v[i + 5] * t, h = Z - v[i + 6] * t, e = hypot(f, k, h);
    if (e < best) { best = e; const px = v[i] + v[i + 4] * t, py = v[i + 1] + v[i + 5] * t, l = hypot(px, py), out = (f * px + k * py) / l * 0.92 + h * 0.4; o = out > 0 ? sqrt(max(0, e * e - out * out)) : 9; }
  }
  return o;
};

// What is painted on the octopus. Each of these looks at a spot and names a part, or says nothing.
const h04Dice = (x, y, z, q, s) => noise(floor(x * q), floor(y * q), floor(z * q), s);
/** The first that has something to say. */
const h04First = (...f) => (...p) => { for (const g of f) { const m = g(...p); if (m !== undefined) return m; } };
/** Ragged patches [x, y, z, size, …] on part `on` (or on every part up to number -on); `foil`: torn into flakes of leaf. A few glints in them. */
const h04Patch = (list, { on = 1, m = 5, foil = 0, glint = 0.08 } = {}) => (x, y, z) => {
  if (material() === 2 || (on >= 0 ? material() !== on : material() > -on)) return;
  for (let i = 0; i < list.length; i += 4) if (hypot(x - list[i], y - list[i + 1], z - list[i + 2]) < list[i + 3] + 0.5 * list[i + 3] * (noise(x * 5, y * 5, z * 5, 6) - 0.5)) {
    if (foil && noise(x * 7.5, y * 7.5, z * 7.5, 11) < foil) return;
    return h04Dice(x, y, z, 11, 5) < glint ? 9 : m;
  }
};
/** Loose glitter in two colors, thicker upwards from z0 to z1. */
const h04Glitter = (share, z0, z1, on) => (x, y, z) => {
  if (material() === 2 || (on !== undefined && material() !== on)) return;
  const h = h04Dice(x, y, z, 14, 3), s = share * smooth(z0, z1, z) * (0.5 + noise(x * 3, y * 3, z * 3, 8));
  return h < s * 0.62 ? 8 : h < s ? 9 : undefined;
};
/** Color poured over the face, running back over the crown in fingers. */
const h04Face = (x, y, z) => (material() === 1 && y < 0.02 + 0.26 * sqrt(max(0, sin(9 * atan2(x, z - 0.95)))) ? 5 : undefined);
/** Cells round scattered points: how far to the nearest and the next, and the number of the nearest. */
let h04F1 = 0, h04F2 = 0, h04Id = 0;
const h04Cells = (x, y, z, q, s) => {
  const X = x * q, Y = y * q, Z = z * q, a = floor(X), b = floor(Y), c = floor(Z);
  h04F1 = h04F2 = 9;
  for (let i = a - 1; i < a + 2; i++) for (let j = b - 1; j < b + 2; j++) for (let k = c - 1; k < c + 2; k++) {
    const d = hypot(X - i - noise(i, j, k, s), Y - j - noise(i, j, k, s + 1), Z - k - noise(i, j, k, s + 2));
    if (d < h04F1) { h04F2 = h04F1; h04F1 = d; h04Id = noise(i, j, k, s + 3); } else if (d < h04F2) h04F2 = d;
  }
};
// Dots of paint all over the head, fewer on the arms.
const h04Confetti = (x, y, z) => {
  if (material() === 2 || material() === 3) return;
  h04Cells(x, y, z, 3, 27);
  if (h04Id < smooth(1.5, 0.5, z) * 0.9) return;
  return [5, 6, 8, 9, 10][floor(h04Id * 997) % 5];
};
// Broad slanting stripes over head and arms.
const h04Stripes = (x, y, z) => {
  if (material() === 2 || material() === 3) return;
  const c = (0.4 * x - 0.8 * y - 0.35 * z + 0.2 * noise(x * 2, y * 2, z * 2, 3)) / 0.5;
  return c - floor(c) < 0.42 ? 5 : h04Dice(x, y, z, 14, 3) < 0.05 ? 8 : undefined;
};
// A glaze that has cracked: fine lines on the head.
const h04Crackle = (x, y, z) => { if (material() !== 1) return; h04Cells(x, y, z, 3.4, 5); return h04F2 - h04F1 < 0.085 ? 5 : undefined; };
// Dark blots on the arms.
const h04Blots = (x, y, z) => (material() === 0 && noise(x * 6, y * 6, z * 6, 9) > 0.62 ? 7 : undefined);
// A thick mask of paint that ends in drips on the trunk, with a dark pool round each eye.
const h04Mask = (x, y, z, ax, v) => {
  if (material() !== 1) return;
  const a = ax - 0.45, c = y + 0.4, e = z - 1.3, u = 0.844 * a + 0.537 * c, w = -0.332 * a + 0.522 * c + 0.786 * e;
  return hypot(u, w * 1.25) < 0.3 ? 7 : v < -0.5 + 0.12 * sin(x * 16) ? 7 : undefined;
};
// Resin poured in threads: light and dark streaks that wind down the cap, on parts up to number `last` from `first`.
const h04Threads = (first, last, thin = 0.62) => (x, y, z) => {
  if (material() < first || material() > last) return;
  const s = sin(24 * noise(x * 2.4, y * 2.4, z * 1.3, 14) + 5 * noise(x * 6, y * 6, z * 3, 15));
  const w = thin + (material() === 1 && !first ? 0.2 : 0);
  return s > w ? 8 : s < -w - 0.1 ? 9 : undefined;
};
// Glints of two colors deep in dark resin, mostly in the head.
const h04Embers = (x, y, z) => {
  if (material() > 1) return;
  const w = material() === 1 ? 0.61 : 0.78;
  return noise(x * 5, y * 6, z * 8, 41) > w ? 8 : noise(x * 5, y * 6, z * 8, 47) > w + 0.04 ? 9 : undefined;
};
// Slices of glass cane set into the head, flowers in rings.
const H04CANES = [[-0.5, 0.42, 1.36, 10, 9, 12], [-0.2, -0.36, 1.52, 6, 8, 5], [-0.2, -0.74, 1.08, 10, 9, 11], [0.42, -0.1, 1.6, 6, 6, 6], [0.5, 0.45, 1.36, 6, 9, 5]];
const h04Canes = (x, y, z) => {
  if (material() > 1) return;
  for (const [a, b, c, i, j, k] of H04CANES) {
    const X = x - a, Y = y - b, Z = z - c, r = hypot(X, Y, Z);
    if (r > 0.34) continue;
    const t = cos(5 * atan2(X - Y, Z * 1.4 + 0.3 * (X + Y)));
    if (r < 0.31 + 0.03 * t) return r < 0.09 ? i : r < 0.19 + 0.035 * t ? j : k;
  }
};
// An octopus of many colors, inked: slots behind the eyes, two stripes down the trunk, pink tips.
const h04Inked = (x, y, z, ax, v) => {
  const t = min(hypot(x - H04TIPS[0][0], y - H04TIPS[0][1], z - H04TIPS[0][2]) - 0.21, hypot(x - H04TIPS[1][0], y - H04TIPS[1][1], z - H04TIPS[1][2]) - 0.2);
  if (material() > 9) return t < 0 && material() !== 10 ? 10 : noise(x * 5, y * 5, z * 5, 12) > 0.79 ? 7 : undefined;
  if (material() !== 1) return;
  if (v < 0.24 && v > -0.42 && y < -0.4 && x < 0.32) { const p = x - 0.12; if (abs(p) < 0.07) return 10; if (abs(p) < 0.17) return 11; if (abs(p) < 0.2) return 7; }
  for (const c of [-0.08, 0.08, 0.24]) if (disc(y - c, z - 1.24 - 0.1 * c, 0.05, 0.09) < 0 && ax > 0.4) return 7;
};
const H04TIPS = [h04Spot(-0.8, 0.5, 0.1), h04Spot(0.05, 0.5, 0.1)];
// Black splash with a white star in it, on the trunk.
const h04Splash = (x, y, z, ax, v) => {
  if (material() !== 1 || y > -0.3) return;
  const p = x - 0.06, q = v - 0.02, a = atan2(q, p), r = hypot(p, q * 0.8);
  return r < 0.11 + 0.06 * sin(5 * a + 1) ? 9 : r < 0.25 + 0.05 * sin(7 * a) ? 6 : undefined;
};
const H04RUNS = [h04Slime([-0.62, 1.08, 0.1, -1.1, 1.12, 0.08, -1.42, 0.96, 0.08, -1.45, 0.7, 0.07, -1.72, 0.5, 0.07]), h04Slime([-0.62, 1.08, 0.11, -0.32, 0.92, 0.11, -0.16, 0.7, 0.09, -0.16, 0.4, 0.09, -0.2, 0.2, 0.11, -0.24, 0.08, 0.08]), h04Slime([0.5, 1.0, 0.09, 0.6, 0.8, 0.07])];

// --- What is done to the borrowed caps ---
/** A finished sculpt with something added: its own parts first, then `more`; `after` gets the spot, the distance, and
 * paints or builds on. */
const h04On = (id, of, more, after) => {
  const b = borrow(id, of), base = lend(id);
  return { of, map: (x, y, z) => { const r = base(x, y, z); return after(x, y, z, r) ?? r; }, get step() { return b.step; }, get mats() { return [...b.mats, ...more]; }, get fallback() { return b.fallback; }, get defaults() { return b.defaults; }, get allParts() { return b.allParts; } };
};
/** Slime poured over a sculpt in runs [x, y, z, r, …]; m is its part, also(x, y, z) whatever else is done to the skin. */
const h04Pour = (runs, m, also) => {
  // Each run with the ball it fits in, so that far ones are passed over.
  const list = runs.map((p) => {
    const at = [0, 1, 2].map((k) => { let s = 0; for (let i = k; i < p.length; i += 4) s += p[i]; return (s * 4) / p.length; });
    let R = 0;
    for (let i = 0; i < p.length; i += 4) R = max(R, hypot(p[i] - at[0], p[i + 1] - at[1], p[i + 2] - at[2]) + p[i + 3]);
    return { p, at, R };
  });
  return (x, y, z, r) => {
    if (r > 0.32) return r - 0.2;
    if (also && r < 0.05) also(x, y, z);
    let g = 0.3;
    for (const { p, at, R } of list) if (hypot(x - at[0], y - at[1], z - at[2]) - R < g) g = min(g, tube(x, y, z, p));
    if (g < 0.3) g -= 0.08 * (noise(x * 5, y * 5, z * 5, 2) - 0.45);
    if (r > 0.12) return min(r, g);
    melt(g, 0.05, m);
    return max(dist(), -z);
  };
};
const H04AKKGOO = [[-0.96, -0.42, 0.8, 0.06, -0.78, -0.78, 0.92, 0.1, -0.5, -0.93, 0.8, 0.1, -0.34, -1.0, 0.52, 0.09, -0.3, -1.04, 0.24, 0.1, -0.36, -1.08, 0.08, 0.06], [-0.8, -0.86, 0.56, 0.09, -0.7, -0.95, 0.44, 0.1], [0.1, -0.95, 0.56, 0.06, 0.3, -0.94, 0.68, 0.09, 0.58, -0.88, 0.66, 0.08, 0.7, -0.62, 0.8, 0.07], [0.3, 0.2, 1.32, 0.08, 0.5, 0.14, 1.3, 0.09], [-0.56, 0.1, 1.24, 0.06, -0.4, -0.06, 1.34, 0.07]];
const H04ONIGOO = [[-0.68, -0.44, 0.92, 0.06, -0.62, -0.68, 0.6, 0.08, -0.46, -0.9, 0.34, 0.08, -0.3, -1.02, 0.1, 0.07], [0.7, -0.5, 0.86, 0.06, 0.6, -0.76, 0.52, 0.08, 0.36, -0.94, 0.28, 0.08, 0.28, -1.03, 0.08, 0.05], [-0.46, -0.9, 0.34, 0.05, 0, -0.92, 0.3, 0.07, 0.4, -0.94, 0.3, 0.05], [0.38, -0.02, 1.3, 0.05, 0.66, -0.1, 1.16, 0.06], [-0.7, -0.14, 1.12, 0.05, -0.5, -0.3, 1.2, 0.06]];
const H04GEODEGOO = [[-1.02, 0.25, 0.68, 0.05, -0.94, -0.05, 0.94, 0.07, -0.8, -0.44, 0.96, 0.07, -0.56, -0.8, 0.86, 0.08, -0.26, -0.96, 0.7, 0.06, -0.24, -1.02, 0.4, 0.06], [-0.3, -0.16, 1.3, 0.07, -0.24, -0.46, 1.24, 0.07, -0.3, -0.72, 1.08, 0.05], [0.3, -0.62, 1.2, 0.06, 0.44, -0.84, 0.94, 0.09, 0.54, -0.98, 0.62, 0.1, 0.56, -1.04, 0.32, 0.1], [-0.56, 0.22, 1.28, 0.06, -0.62, -0.1, 1.16, 0.06]];
const H04ZEDGOO = [[0.06, 0.25, 1.32, 0.05, 0.08, -0.12, 1.2, 0.07, 0.06, -0.46, 0.96, 0.08, 0.12, -0.76, 0.6, 0.11, 0.28, -0.94, 0.34, 0.14, 0.32, -1.02, 0.12, 0.11], [0.8, -0.2, 1.02, 0.06, 0.66, -0.5, 0.86, 0.09, 0.78, -0.76, 0.5, 0.08, 0.5, -0.92, 0.4, 0.09]];
// The forehead of the skull laid open: folds of brain.
const h04Brain = (x, y, z) => { const v = y * C + (z - 0.6) * S; if (material() === 1 && v > 0.12) swell(-0.05 * smooth(0.45, 0.1, abs(sin(13 * v + 7 * noise(x * 4.5, v * 4.5, 1, 7))))); };
/** The guard's mask with its sign: 0 a triangle, 1 a ring, 2 a cross. */
const h04Sign = (kind) => (x, y, z, r) => {
  if (r > 0.05) return;
  const v = y * C + (z - 0.6) * S - 0.44, p = abs(x);
  if (material() === 1 && y < 0.4) {
    const d = kind === 0 ? abs(max(0.866 * p + 0.5 * v, -v) - 0.13) - 0.035 : kind === 1 ? abs(hypot(x, v) - 0.2) - 0.045 : min(line(x, v, -0.2, 0.2, 0.2, -0.2, 0.05), line(x, v, -0.2, -0.2, 0.2, 0.2, 0.05));
    if (d < 0) { swell(0.025); paint(-1, 4); }
  } else if (kind === 0 && material() === 0 && x > 0.1 && y < -0.35 && z < 0.8) paint(-1, 3);
  return r < 0.04 ? max(min(r, dist()), -z) : r;
};
/** Only paint: what a mark says, on the skin of a borrowed cap. */
const h04Dab = (mark) => (x, y, z, r) => { if (r < 0.008) { const m = mark(x, y, z); if (m !== undefined) paint(-1, m); } };
// The same poured paint on the skull's skin: over the brow in fingers, and a tongue of it down the edge.
const h04Tongue = (x, y, z) => (material() < 2 && (z > 1.15 && x < 0.5 && y < -0.02 + 0.24 * sqrt(max(0, sin(9 * atan2(x, z - 0.9)))) || tube(x, y, z, [0.4, -0.3, 1.5, 0.2, 0.62, -0.42, 1.2, 0.17, 0.68, -0.62, 0.9, 0.19, 0.66, -0.8, 0.66, 0.17]) < 0) ? 7 : undefined);
const h04Leopard = (x, y, z) => { if (material() !== 3) return; return noise(x * 9, y * 9, z * 9, 31) > 0.5 ? 5 : undefined; };
/** The owl as a sugar skull: scalloped petals round marble eyes, dots on the brow, beads for feet. */
const h04Sugar = (x, y, z, r) => {
  if (r > 0.4) return;
  const ax = abs(x), v = y * C + (z - 0.6) * S, n = (z - 0.6) * C - y * S, p = ax - 0.38, q = v - 0.12, h = hypot(p, q), a = atan2(q, p);
  if (n > 0) {
    if (material() === 4 || material() === 5) paint(-1, 3);
    add(smax(h - 0.385 - 0.03 * cos(9 * a), abs(n - 0.58 + 0.25 * p) - 0.1, 0.05), 2);
    carve(max(h - 0.28, 0.5 - n), 0.02, 12);
    add(ball(p, q, n - 0.52, 0.225), 3);
    for (const [c, d, e] of [[0, 0.42, 0.09], [0.13, 0.55, 0.08], [0, 0.68, 0.1], [0.27, 0.68, 0.09]]) melt(ball(ax - c, v - d, n - 0.5 + 0.35 * max(0, d - 0.5), e), 0.02, 2);
  }
  if (z < 0.5 && y < -0.5) for (const [c, d, e] of [[0.62, -1.0, 0.1], [0.78, -1.0, 0.1], [0.94, -0.94, 0.1], [0.68, -0.96, 0.26], [0.86, -0.92, 0.26], [0.76, -0.88, 0.4]]) add(ball(ax - c, y - d, z - e, 0.095), 10);
  return max(min(r, dist()), -z);
};

model('2fb7d26f', 'Archetype', 'Blindbag Jan 25', 'body head eye base cup patch goo lid fleck spark arm coil loop curl socket tip skull tentacle thread mask strap pupil lip sucker beak beard crest shine wing foot claw cheek cloth stripe rim collar snake face horn third nose tusk mouth mane tooth under crystal stache crack hood hole sign', {
  head: 'body', eye: 'head', base: 'body', cup: 'body', patch: 'head', goo: 'body', lid: 'head', fleck: 'body', spark: 'fleck', arm: 'body', coil: 'body', loop: 'body', curl: 'body',
}, h04Kolk(), { step: 0.7, shapes: {
  cups: { map: h04Kolk({ cups: true }), step: 0.65, of: (name, at) => at === 15 || at === 79 || at === 81 || at === 86 },
  tall: { map: h04Kolk({ tall: true }), step: 0.7, of: (name, at) => at === 43 },
  tallface: { map: h04Kolk({ tall: true, mark: h04Face }), step: 0.7, of: (name, at) => at === 41 },
  tallstar: { map: h04Kolk({ tall: true, cups: true, mark: h04First(h04Splash, h04Face) }), step: 0.65, of: (name, at) => at === 42 },
  tallcups: { map: h04Kolk({ tall: true, cups: true }), step: 0.65, of: (name, at) => at === 44 },
  confetti: { map: h04Kolk({ mark: h04Confetti }), step: 0.7, of: (name, at) => at === 10 },
  stripes: { map: h04Kolk({ mark: h04Stripes }), step: 0.7, of: (name, at) => at === 11 },
  crackle: { map: h04Kolk({ cups: true, mark: h04Crackle }), step: 0.65, of: (name, at) => at === 67 },
  mask: { map: h04Kolk({ cups: true, mark: h04First(h04Mask, h04Blots) }), step: 0.65, of: (name, at) => at === 54 || at === 68 || at === 69 },
  canes: { map: h04Kolk({ mark: h04Canes }), step: 0.7, of: (name, at) => at === 77 },
  inked: { map: h04Kolk({ arms: [11, 10, 12, 13, 12, 11, 10, 12, 13, 11], mark: h04Inked }), step: 0.7, of: (name, at) => at === 82 },
  slime: { map: h04Kolk({ brick: true, rough: 0.05, goo: H04RUNS }), step: 0.6, of: (name, at) => at === 38 },
  slimecups: { map: h04Kolk({ cups: true, rough: 0.05, goo: H04RUNS }), step: 0.6, of: (name, at) => at === 32 },
  slimeseams: { map: h04Kolk({ seams: true, goo: H04RUNS.slice(1) }), step: 0.6, of: (name, at) => at === 39 },
  glitter: { map: h04Kolk({ mark: h04Glitter(0.34, 0.35, 1.2) }), step: 0.7, of: (name, at) => at === 16 || at === 56 || at === 57 || at === 58 },
  threads: { map: h04Kolk({ mark: h04Threads(0, 1) }), step: 0.7, of: (name, at) => at === 7 || at === 8 || at === 48 || at === 49 || at === 62 || at === 64 },
  armthreads: { map: h04Kolk({ mark: h04Threads(0, 0, 0.45) }), step: 0.7, of: (name, at) => at === 66 },
  embers: { map: h04Kolk({ mark: h04Embers }), step: 0.7, of: (name, at) => at === 55 },
  drips: { map: h04Kolk({ mark: h04Mask }), step: 0.7, of: (name, at) => at === 14 },
  blotch: { map: h04Kolk({ cups: true, mark: h04First(h04Patch([0, 0.05, 1.62, 0.26], { glint: 0 }), h04Blots) }), step: 0.65, of: (name, at) => at === 78 },
  redarm: { map: h04Kolk({ arms: [0, 10, 0, 0, 0, 0, 0, 0, 0, 0], mark: h04Patch([0, -0.34, 1.54, 0.24, 0.05, -0.6, 1.3, 0.13], { foil: 0.35, glint: 0.2 }) }), step: 0.7, of: (name, at) => at === 12 },
  drops: { map: h04Kolk({ mark: h04Patch([-0.08, -0.06, 1.62, 0.12, 0.3, -0.5, 1.4, 0.08, -0.74, 0.3, 1.0, 0.09, 0.34, -1.0, 0.6, 0.14, 0.72, -0.8, 0.8, 0.13, 0.96, -0.6, 0.4, 0.12, 0.8, 0.1, 1.0, 0.12, -0.5, 0.5, 1.4, 0.1], { on: -5, glint: 0 }) }), step: 0.7, of: (name, at) => at === 65 },
  trunkleaf: { map: h04Kolk({ mark: h04Patch([-0.05, -0.2, 1.56, 0.26, 0.1, -0.5, 1.4, 0.24, 0.05, -0.8, 1.0, 0.26], { foil: 0.45, glint: 0.12 }) }), step: 0.7, of: (name, at) => at === 50 || at === 52 || at === 53 || at === 87 },
  sideleaf: { map: h04Kolk({ mark: h04Patch([-0.5, 0.1, 1.4, 0.36, -0.2, -0.1, 1.55, 0.2], { foil: 0.45, glint: 0.12 }) }), step: 0.7, of: (name, at) => at === 60 || at === 80 },
  copper: { map: h04Kolk({ cups: true, mark: h04Patch([-0.55, 0.2, 1.3, 0.34, -0.2, -0.36, 1.5, 0.3, 0.1, -0.7, 1.15, 0.28, 0.4, -0.2, 1.5, 0.2], { foil: 0.45, glint: 0.06 }) }), step: 0.65, of: (name, at) => at === 84 },
  steps: { map: h04Kolk({ brick: true, mark: h04Patch([-0.6, 0.25, 1.2, 0.24, -0.62, -0.1, 1.24, 0.16], { on: -1, foil: 0.5, glint: 0.06 }) }), step: 0.7, of: (name, at) => at === 85 },
  goldcoil: { map: h04Kolk({ mark: (x, y, z) => (material() === 0 && hypot(x + 0.72, y + 0.76, z - 0.7) < 0.42 && h04Dice(x, y, z, 14, 3) < 0.45 ? 8 : undefined) }), step: 0.7, of: (name, at) => at === 71 },
  front: { map: h04Kolk({ mark: h04Patch([0.14, 0.1, 1.62, 0.32, 0, -0.1, 1.56, 0.3, -0.12, -0.42, 1.4, 0.3, 0, -0.7, 1.18, 0.24]) }), step: 0.7, of: (name, at) => at === 9 || at === 59 || at === 61 },
  // The rest of the bag, borrowed.
  triangle: h04On('k1e6d9c21', (name, at) => at === 0, ['sign'], h04Sign(0)),
  circle: h04On('k1e6d9c21', (name, at) => at === 1, ['sign'], h04Sign(1)),
  cross: h04On('k1e6d9c21', (name, at) => at === 2, ['sign'], h04Sign(2)),
  akkrabba: borrow('k2dee7503', (name, at) => at > 3 && at < 7 || at === 75),
  slimeakk: h04On('k2dee7503', (name, at) => at === 3, ['goo'], h04Pour(H04AKKGOO, 6)),
  pepe: borrow('kf0d6784a', (name, at) => at === 13),
  skull: borrow('kba01da0b', (name, at) => at === 18 || at === 23 || at === 24 || at > 26 && at < 31),
  skullleaf: h04On('kba01da0b', (name, at) => at === 17, ['patch', 'fleck'], h04Dab(h04First(h04Patch([-0.3, -0.55, 1.25, 0.5, 0.05, -0.75, 0.9, 0.3], { on: 4, m: 7, foil: 0.5, glint: 0 }), h04Patch([0, 0.1, 1.5, 0.6, 0.8, -0.1, 0.7, 0.3], { on: -1, m: 8, foil: 0.62, glint: 0 })))),
  skullspots: h04On('kba01da0b', (name, at) => at === 21, ['patch'], h04Dab(h04Patch([-0.42, 0.05, 1.5, 0.15, -0.16, -0.06, 1.62, 0.15, 0.16, -0.2, 1.64, 0.13, 0.44, -0.36, 1.5, 0.1, 0.84, 0.1, 0.92, 0.09, 0.9, -0.2, 0.6, 0.08, 0.96, 0.3, 0.3, 0.12], { on: -1, m: 7, glint: 0 }))),
  skulltongue: h04On('kba01da0b', (name, at) => at === 25 || at === 26, ['patch'], h04Dab(h04Tongue)),
  stitches: borrow('ke2bddd7a', (name, at) => at === 19 || at === 20),
  stitchglitter: h04On('ke2bddd7a', (name, at) => at === 22, ['patch', 'fleck', 'spark'], h04Dab(h04Glitter(0.16, -1, 0))),
  zed: borrow('k5e74e265', (name, at) => at === 31),
  slimezed: h04On('k5e74e265', (name, at) => at === 47, ['goo'], h04Pour(H04ZEDGOO, 5, h04Brain)),
  xiro: borrow('kf59c67', (name, at) => at === 34 || at === 70),
  sugar: h04On('kf59c67', (name, at) => at === 33, ['rim'], h04Sugar),
  pharaoh: borrow('ka7a13d2b', (name, at) => at === 35),
  oni: borrow('k4a53c100', (name, at) => at === 37 || at === 46 || at === 74),
  slimeoni: h04On('k4a53c100', (name, at) => at === 36, ['goo'], h04Pour(H04ONIGOO, 9)),
  slimegeode: h04On('k1a129d75', (name, at) => at === 40, ['goo'], h04Pour(H04GEODEGOO, 5)),
  clifford: borrow('kc8753fa8', (name, at) => at === 73),
  leopard: h04On('kc8753fa8', (name, at) => at === 45, ['patch'], h04Dab(h04Leopard)),
  horus: borrow('k62d222e8', (name, at) => at === 76),
  reaperleaf: h04On('kf9bbfb7a', (name, at) => at === 88, ['patch'], h04Dab(h04Patch([-0.4, 0.4, 1.3, 0.35, 0, 0.1, 1.5, 0.4, 0.5, 0.0, 1.3, 0.4], { on: 1, m: 5, foil: 0.5, glint: 0 }))),
} });

// Pictures traced from the photos: face, part, outline, face, part, outline, …
const h05Bolt = traced([
  0, 2, [-0.42, 0.39, -0.27, 0.22, -0.12, 0.1, 0.03, 0.06, 0.21, 0.18, 0.28, 0.24, 0.2, 0.31, 0.1, 0.22, 0, 0.16, -0.14, 0.24, -0.34, 0.45],
  0, 2, [-0.39, 0.1, -0.27, -0.01, -0.25, -0.09, -0.28, -0.16, -0.5, -0.33, -0.54, -0.36, -0.47, -0.44, -0.27, -0.28, -0.17, -0.19, -0.15, -0.15, -0.16, -0.01, -0.21, 0.08, -0.32, 0.17],
  0, 2, [0.52, 0.33, 0.34, 0.19, 0.24, 0.1, 0.17, -0.03, 0.18, -0.17, 0.24, -0.26, 0.29, -0.29, 0.35, -0.35, 0.42, -0.27, 0.3, -0.17, 0.28, -0.12, 0.29, -0.03, 0.37, 0.07, 0.48, 0.17, 0.55, 0.21, 0.59, 0.25],
  0, 2, [-0.15, -0.48, -0.05, -0.34, 0.04, -0.32, 0.25, -0.52, 0.35, -0.63, 0.43, -0.57, 0.34, -0.46, 0.27, -0.4, 0.18, -0.3, 0.11, -0.25, 0.01, -0.22, -0.08, -0.24, -0.12, -0.26, -0.16, -0.3, -0.24, -0.43],
]);
const h05Dune = traced([
  0, 2, [-0.61, -0.01, -0.42, -0.01, -0.42, 0.04, -0.6, 0.04],
  0, 2, [-0.49, 0.01, -0.38, -0.08, -0.34, -0.04, -0.45, 0.05],
  0, 2, [-0.41, -0.02, -0.41, -0.15, -0.36, -0.15, -0.36, -0.02],
  0, 2, [-0.38, -0.09, -0.5, -0.18, -0.46, -0.21, -0.35, -0.13],
  0, 2, [-0.43, -0.16, -0.61, -0.15, -0.61, -0.2, -0.43, -0.21],
  0, 2, [-0.31, 0.04, -0.32, -0.14, -0.26, -0.14, -0.25, 0.04],
  0, 2, [-0.33, -0.11, -0.24, -0.22, -0.19, -0.19, -0.28, -0.08],
  0, 2, [-0.26, -0.21, -0.13, -0.21, -0.13, -0.16, -0.26, -0.16],
  0, 2, [-0.15, -0.22, -0.05, -0.12, -0.09, -0.08, -0.19, -0.19],
  0, 2, [-0.07, -0.14, -0.06, 0.03, -0.11, 0.03, -0.12, -0.14],
  0, 2, [0.04, -0.2, 0.05, -0.03, 0, -0.03, -0.01, -0.2],
  0, 2, [0.03, -0.09, 0.12, 0.02, 0.08, 0.05, -0.02, -0.05],
  0, 2, [0.06, -0.01, 0.19, -0.01, 0.19, 0.04, 0.06, 0.04],
  0, 2, [0.13, 0.02, 0.21, -0.09, 0.26, -0.06, 0.17, 0.05],
  0, 2, [0.19, -0.03, 0.18, -0.2, 0.24, -0.21, 0.25, -0.03],
  0, 2, [0.56, 0.03, 0.38, 0.04, 0.37, -0.01, 0.56, -0.02],
  0, 2, [0.41, 0.05, 0.29, -0.04, 0.33, -0.08, 0.44, 0.01],
  0, 2, [0.3, -0.02, 0.3, -0.15, 0.35, -0.15, 0.36, -0.02],
  0, 2, [0.29, -0.13, 0.39, -0.22, 0.43, -0.18, 0.33, -0.09],
  0, 2, [0.36, -0.21, 0.54, -0.21, 0.55, -0.16, 0.37, -0.16],
  0, 2, [0.3, -0.11, 0.53, -0.11, 0.53, -0.06, 0.3, -0.06],
]);
const h05Slime = traced([
  0, 4, [-0.7, 0.55, -0.66, 0.58, -0.54, 0.61, -0.45, 0.6, -0.39, 0.53, -0.39, 0.49, -0.45, 0.42, -0.57, 0.35, -0.65, 0.36, -0.68, 0.38, -0.71, 0.46],
  0, 4, [0.22, 0.54, 0.41, 0.6, 0.53, 0.6, 0.61, 0.57, 0.65, 0.48, 0.67, 0.34, 0.67, 0.2, 0.65, 0.11, 0.62, 0.08, 0.57, 0.09, 0.41, 0.18, 0.32, 0.26, 0.22, 0.43, 0.2, 0.49],
  0, 3, [-0.4, 0.57, -0.17, 0.59, 0.08, 0.57, 0.12, 0.54, 0.12, 0.51, 0.1, 0.47, 0.06, 0.44, -0.11, 0.4, -0.29, 0.39, -0.35, 0.43, -0.4, 0.48, -0.42, 0.53],
  0, 3, [0.25, 0.15, 0.3, 0.19, 0.39, 0.2, 0.47, 0.18, 0.53, 0.14, 0.56, 0.05, 0.57, -0.07, 0.56, -0.2, 0.54, -0.29, 0.5, -0.33, 0.44, -0.36, 0.37, -0.35, 0.32, -0.31, 0.28, -0.22, 0.25, -0.08, 0.24, 0.05],
  0, 3, [-0.59, 0.06, -0.55, 0.08, -0.42, 0.09, -0.37, 0.06, -0.34, 0.01, -0.31, -0.15, -0.32, -0.2, -0.37, -0.22, -0.45, -0.23, -0.52, -0.22, -0.58, -0.19, -0.6, -0.14, -0.61, 0.01],
  0, 5, [-0.68, -0.33, -0.57, -0.26, -0.5, -0.24, -0.41, -0.27, -0.34, -0.38, -0.33, -0.44, -0.36, -0.56, -0.44, -0.65, -0.55, -0.66, -0.65, -0.61, -0.69, -0.47],
  0, 4, [0.24, -0.35, 0.29, -0.32, 0.45, -0.31, 0.51, -0.33, 0.54, -0.39, 0.55, -0.56, 0.53, -0.62, 0.49, -0.65, 0.42, -0.66, 0.31, -0.63, 0.27, -0.57, 0.24, -0.49, 0.23, -0.4],
  0, 2, [-0.41, 0.3, -0.28, 0.36, 0.01, 0.41, 0.2, 0.38, 0.42, 0.31, 0.4, 0.25, 0.24, 0.22, 0.22, 0.14, 0.25, 0.01, 0.23, -0.08, 0.14, -0.11, 0.24, -0.17, 0.29, -0.29, 0.24, -0.4, 0.14, -0.51, -0.07, -0.56, -0.22, -0.51, -0.28, -0.39, -0.28, -0.24, -0.18, -0.2, -0.23, -0.11, -0.26, 0.05, -0.34, 0.05, -0.32, 0.17],
  0, 6, [-0.04, -0.03, -0.06, -0.09, -0.11, -0.12, -0.16, -0.11, -0.21, -0.07, -0.22, 0, -0.2, 0.05, -0.16, 0.08, -0.1, 0.07, -0.06, 0.03],
  0, 6, [0.22, 0.02, 0.2, -0.02, 0.15, -0.04, 0.1, -0.04, 0.05, -0.01, 0.04, 0.03, 0.07, 0.07, 0.11, 0.09, 0.17, 0.09, 0.21, 0.06],
  0, 6, [-0.1, -0.13, 0.12, -0.23, 0.14, -0.32, 0.04, -0.4, 0.02, -0.4, 0.04, -0.47, 0.13, -0.45, 0.17, -0.43, 0.19, -0.4, 0.22, -0.38, 0.24, -0.28, 0.22, -0.21, 0.17, -0.15, -0.03, -0.06, -0.06, -0.06],
  0, 6, [-0.04, -0.34, -0.07, -0.4, -0.12, -0.42, -0.18, -0.42, -0.23, -0.38, -0.24, -0.32, -0.22, -0.27, -0.17, -0.24, -0.11, -0.25, -0.06, -0.28],
  0, 2, [-0.27, -0.58, 0.18, -0.57, 0.17, -0.62, -0.26, -0.63],
]);
const h05Psi = traced([
  0, 2, [-0.02, 0.6, -0.03, -0.5, 0.1, -0.5, 0.1, 0.6],
  0, 2, [-0.37, 0.43, -0.38, 0.22, -0.31, -0.05, -0.23, -0.14, -0.18, -0.18, -0.07, -0.22, 0.1, -0.23, 0.27, -0.16, 0.36, -0.06, 0.42, 0.05, 0.45, 0.19, 0.46, 0.47, 0.33, 0.46, 0.33, 0.2, 0.26, -0.01, 0.12, -0.11, 0.01, -0.12, -0.15, -0.06, -0.2, 0.01, -0.25, 0.16, -0.26, 0.31, -0.25, 0.43],
]);
const h05Fox = traced([
  0, 2, [-0.55, 0.48, -0.35, 0.42, -0.18, 0.3, 0.02, 0.31, 0.22, 0.3, 0.39, 0.41, 0.57, 0.48, 0.6, 0.32, 0.58, 0.21, 0.51, 0.09, 0.64, -0.03, 0.6, -0.07, 0.64, -0.13, 0.53, -0.26, 0.35, -0.4, 0.15, -0.49, 0, -0.52, -0.15, -0.49, -0.36, -0.39, -0.51, -0.26, -0.61, -0.15, -0.54, -0.09, -0.6, -0.07, -0.47, 0.08, -0.55, 0.2, -0.59, 0.33],
  0, 3, [-0.52, 0.42, -0.35, 0.37, -0.19, 0.26, 0.21, 0.26, 0.4, 0.37, 0.52, 0.42, 0.54, 0.32, 0.52, 0.22, 0.45, 0.1, 0.56, -0.01, 0.35, 0.01, 0.2, 0, 0.1, -0.06, 0.03, -0.21, -0.04, -0.06, -0.13, 0, -0.26, 0.02, -0.4, -0.01, -0.51, -0.05, -0.41, 0.07, -0.49, 0.2, -0.52, 0.33],
  0, 4, [-0.54, -0.16, -0.4, -0.08, -0.25, -0.05, -0.14, -0.07, -0.06, -0.16, 0.01, -0.29, 0.09, -0.15, 0.2, -0.06, 0.33, -0.04, 0.49, -0.07, 0.58, -0.13, 0.46, -0.26, 0.29, -0.38, 0.13, -0.46, 0, -0.48, -0.15, -0.45, -0.33, -0.35, -0.46, -0.25],
  0, 5, [-0.48, 0.39, -0.38, 0.35, -0.28, 0.26, -0.42, 0.14, -0.47, 0.25],
  0, 5, [0.32, 0.3, 0.5, 0.39, 0.5, 0.28, 0.44, 0.15, 0.31, 0.25],
  0, 2, [-0.34, -0.15, -0.25, -0.14, -0.15, -0.2, -0.11, -0.16, -0.23, -0.09, -0.34, -0.09],
  0, 2, [0.21, -0.2, 0.28, -0.15, 0.39, -0.14, 0.39, -0.09, 0.25, -0.1, 0.16, -0.16],
  0, 2, [-0.08, -0.29, 0.12, -0.29, 0.11, -0.35, 0.02, -0.4, -0.06, -0.35],
  0, 2, [-0.06, -0.46, 0.02, -0.42, 0.13, -0.45, 0.15, -0.42, 0.02, -0.38, -0.08, -0.42],
]);
const h05Moon = traced([
  0, 2, [-0.11, 0.38, -0.25, 0.31, -0.37, 0.18, -0.41, 0.1, -0.42, -0.04, -0.41, -0.1, -0.32, -0.23, -0.24, -0.29, -0.05, -0.36, 0.05, -0.38, 0.24, -0.37, 0.39, -0.3, 0.46, -0.23, 0.52, -0.15, 0.53, -0.11, 0.47, -0.12, 0.38, -0.17, 0.28, -0.2, 0.13, -0.17, -0.01, -0.11, -0.08, -0.06, -0.13, 0, -0.16, 0.06, -0.18, 0.2, -0.11, 0.35],
  0, 3, [-0.19, 0.23, -0.22, 0.15, -0.23, 0.08, -0.22, 0.01, -0.19, -0.06, -0.14, -0.12, 0, -0.22, 0.19, -0.27, 0.28, -0.27, 0.37, -0.23, 0.5, -0.14, 0.28, -0.2, 0.13, -0.17, -0.01, -0.11, -0.08, -0.06, -0.13, 0, -0.16, 0.06, -0.18, 0.2, -0.13, 0.34],
]);
const h05Pad = traced([
  0, 2, [-0.58, 0.28, -0.43, 0.31, -0.35, 0.39, -0.21, 0.49, -0.06, 0.54, 0.09, 0.51, 0.2, 0.45, 0.29, 0.35, 0.45, 0.3, 0.52, 0.19, 0.55, 0.01, 0.53, -0.2, 0.45, -0.45, 0.35, -0.61, 0.26, -0.59, 0.2, -0.42, 0.03, -0.41, -0.15, -0.41, -0.29, -0.43, -0.37, -0.51, -0.42, -0.64, -0.51, -0.55, -0.6, -0.3, -0.64, -0.04, -0.63, 0.15],
  0, 3, [-0.25, 0.41, -0.28, 0.19, -0.27, 0.07, -0.23, 0, -0.17, -0.06, -0.09, -0.09, 0, -0.09, 0.12, -0.03, 0.2, 0.08, 0.22, 0.2, 0.22, 0.4, 0.17, 0.4, 0.17, 0.14, 0.09, 0, -0.01, -0.05, -0.11, -0.04, -0.19, 0.02, -0.22, 0.08, -0.23, 0.19, -0.21, 0.41],
  0, 4, [-0.19, 0.28, 0.09, 0.29, 0.09, 0.07, -0.18, 0.06],
  0, 5, [-0.38, 0.11, -0.43, 0.07, -0.5, 0.06, -0.56, 0.08, -0.59, 0.14, -0.58, 0.2, -0.54, 0.24, -0.47, 0.25, -0.41, 0.23, -0.38, 0.17],
  0, 5, [-0.5, -0.15, -0.28, -0.15, -0.28, -0.07, -0.5, -0.07],
  0, 5, [-0.44, -0.02, -0.43, -0.22, -0.34, -0.21, -0.36, -0.01],
  0, 6, [0.4, 0.15, 0.37, 0.12, 0.32, 0.12, 0.29, 0.15, 0.3, 0.19, 0.33, 0.22, 0.37, 0.22, 0.4, 0.19],
  0, 7, [0.28, 0.05, 0.25, 0.02, 0.21, 0.03, 0.18, 0.06, 0.18, 0.09, 0.21, 0.12, 0.25, 0.12, 0.28, 0.09],
  0, 8, [0.51, 0.05, 0.48, 0.03, 0.43, 0.03, 0.41, 0.06, 0.41, 0.1, 0.44, 0.12, 0.48, 0.12, 0.51, 0.09],
  0, 9, [0.39, -0.05, 0.36, -0.08, 0.32, -0.08, 0.29, -0.05, 0.29, -0.01, 0.32, 0.02, 0.37, 0.01, 0.39, -0.02],
]);
const h05Eva = traced([
  0, 2, [-0.37, 0.31, -0.22, 0.38, -0.12, 0.39, 0.09, 0.36, 0.16, 0.31, 0.21, 0.25, 0.24, 0.16, 0.23, -0.11, 0.2, -0.35, 0.16, -0.43, 0.1, -0.48, 0.02, -0.51, -0.18, -0.52, -0.28, -0.49, -0.37, -0.44, -0.44, -0.38, -0.47, -0.32, -0.48, -0.12, -0.47, 0.11, -0.45, 0.2, -0.42, 0.26],
  0, 1, [-0.21, -0.07, -0.23, 0.01, -0.23, 0.19, -0.2, 0.26, -0.15, 0.29, -0.08, 0.3, -0.03, 0.28, 0.01, 0.24, 0.01, 0.18, -0.01, 0.12, -0.16, -0.04],
  0, 1, [-0.26, -0.38, -0.25, -0.32, -0.22, -0.25, -0.07, -0.11, -0.02, -0.09, -0.01, -0.24, -0.04, -0.37, -0.1, -0.41, -0.22, -0.42],
  0, 2, [0.29, 0.21, 0.54, 0.27, 0.56, 0.06, 0.55, -0.26, 0.53, -0.57, 0.39, -0.56, 0.41, -0.21, 0.41, 0.07, 0.31, 0.09],
]);
const h05Wheel = traced([
  0, 2, [0.53, -0.24, 0.47, -0.38, 0.37, -0.49, 0.24, -0.57, 0.08, -0.6, -0.08, -0.59, -0.23, -0.54, -0.35, -0.44, -0.44, -0.31, -0.49, -0.16, -0.48, -0.01, -0.42, 0.13, -0.31, 0.25, -0.18, 0.32, -0.02, 0.36, 0.14, 0.34, 0.29, 0.28, 0.41, 0.18, 0.5, 0.05, 0.54, -0.1],
  0, 3, [0.04, 0.34, 0.16, 0.09, 0.06, 0.05, -0.08, 0.08],
  0, 3, [0.45, 0.11, 0.21, 0.09, 0.21, 0, 0.26, -0.09],
  0, 3, [0.43, -0.35, 0.17, -0.31, 0.22, -0.23, 0.27, -0.14],
  0, 3, [0.01, -0.57, -0.13, -0.32, 0, -0.29, 0.12, -0.33],
  0, 3, [-0.43, -0.32, -0.2, -0.11, -0.16, -0.21, -0.11, -0.29],
  0, 3, [-0.41, 0.13, -0.12, 0.09, -0.16, 0, -0.21, -0.08],
  0, 3, [0.2, -0.16, 0.08, -0.28, -0.09, -0.24, -0.14, -0.08, -0.02, 0.04, 0.15, 0],
  0, 2, [0.09, -0.14, 0.06, -0.17, 0.01, -0.18, -0.04, -0.15, -0.05, -0.1, -0.02, -0.06, 0.04, -0.06, 0.08, -0.09],
]);
const h05Scrawl = traced([
  0, 3, [0.01, 0.27, 0.06, 0.23, 0.06, 0.24, -0.01, 0.22, -0.04, 0.27, -0.02, 0.32, 0.02, 0.36, 0.09, 0.35, 0.15, 0.32, 0.17, 0.26, 0.15, 0.19, 0.09, 0.14, 0.01, 0.11, -0.03, 0.11, -0.11, 0.15, -0.14, 0.18, -0.16, 0.25, -0.15, 0.32, -0.1, 0.39, -0.02, 0.44, 0.06, 0.46, 0.14, 0.46, 0.14, 0.53, 0, 0.52, -0.1, 0.47, -0.19, 0.39, -0.22, 0.34, -0.23, 0.24, -0.22, 0.19, -0.16, 0.11, -0.05, 0.06, 0.01, 0.05, 0.07, 0.06, 0.21, 0.17, 0.23, 0.21, 0.23, 0.31, 0.17, 0.38, 0.11, 0.41, 0.06, 0.42, -0.04, 0.39, -0.1, 0.31, -0.11, 0.27, -0.08, 0.2, -0.05, 0.17, 0.03, 0.16, 0.1, 0.2, 0.12, 0.23, 0.11, 0.27, 0.05, 0.31],
  0, 3, [0.18, 0.17, 0.3, 0.17, 0.3, 0.22, 0.18, 0.22],
  0, 3, [-0.17, 0.13, -0.19, 0.03, -0.13, 0.02, -0.11, 0.12],
  0, 4, [-0.33, 0.05, -0.38, 0.02, -0.43, 0.02, -0.47, 0.06, -0.47, 0.11, -0.43, 0.15, -0.37, 0.14, -0.33, 0.11],
  0, 4, [0.46, 0.05, 0.42, 0.02, 0.36, 0.02, 0.32, 0.06, 0.33, 0.11, 0.37, 0.14, 0.43, 0.14, 0.47, 0.1],
]), h05Teeth = [
  [2, [-0.56, -0.18, -0.46, -0.13, -0.36, -0.17, -0.38, -0.35, -0.48, -0.36, -0.55, -0.3]],
  [2, [-0.34, -0.18, -0.2, -0.19, -0.19, -0.35, -0.36, -0.35]],
  [2, [-0.16, -0.2, 0.02, -0.2, 0.02, -0.36, -0.18, -0.35]],
  [2, [0.03, -0.2, 0.2, -0.19, 0.22, -0.36, 0.03, -0.36]],
  [2, [0.22, -0.18, 0.38, -0.16, 0.4, -0.35, 0.23, -0.36]],
  [2, [0.4, -0.14, 0.55, -0.13, 0.57, -0.32, 0.42, -0.33]],
  [2, [-0.48, -0.36, -0.38, -0.36, -0.38, -0.45, -0.47, -0.42]],
  [2, [-0.35, -0.36, -0.2, -0.37, -0.19, -0.52, -0.32, -0.48]],
  [2, [-0.16, -0.37, 0.02, -0.38, 0, -0.54, -0.18, -0.52]],
  [2, [0.05, -0.38, 0.21, -0.37, 0.22, -0.51, 0.05, -0.53]],
  [2, [0.24, -0.39, 0.4, -0.36, 0.42, -0.46, 0.26, -0.52]],
  [2, [0.42, -0.35, 0.53, -0.35, 0.5, -0.43, 0.43, -0.42]],
];
const h05Tako = traced([
  0, 2, [0.26, 0.41, 0.21, 0.37, 0.13, 0.34, -0.08, 0.33, -0.17, 0.35, -0.24, 0.38, -0.27, 0.42, -0.26, 0.47, -0.21, 0.51, -0.13, 0.54, 0.08, 0.55, 0.17, 0.53, 0.24, 0.5, 0.27, 0.46],
  0, 1, [0.2, 0.43, 0.16, 0.4, 0.1, 0.38, -0.13, 0.39, -0.21, 0.43, -0.2, 0.46, -0.1, 0.5, 0.06, 0.51, 0.13, 0.5, 0.18, 0.48, 0.21, 0.45],
  0, 2, [-0.3, 0.23, -0.39, 0.28, -0.42, 0.25, -0.31, 0.2],
  0, 2, [-0.4, 0.28, -0.45, 0.3, -0.5, 0.3, -0.49, 0.26, -0.42, 0.25],
  0, 2, [-0.51, 0.29, -0.55, 0.27, -0.57, 0.24, -0.53, 0.22, -0.52, 0.24, -0.48, 0.26],
  0, 2, [-0.57, 0.23, -0.57, 0.2, -0.55, 0.16, -0.51, 0.17, -0.53, 0.2, -0.53, 0.23],
  0, 2, [-0.55, 0.15, -0.53, 0.12, -0.49, 0.1, -0.47, 0.13, -0.49, 0.14, -0.51, 0.17],
  0, 2, [-0.49, 0.1, -0.46, 0.09, -0.45, 0.07, -0.41, 0.09, -0.43, 0.12, -0.47, 0.13],
  0, 2, [-0.45, 0.09, -0.48, -0.02, -0.43, -0.03, -0.41, 0.03, -0.41, 0.08],
  0, 2, [-0.48, -0.02, -0.52, -0.16, -0.47, -0.17, -0.46, -0.1, -0.43, -0.03],
  0, 2, [-0.52, -0.16, -0.55, -0.29, -0.51, -0.3, -0.47, -0.17],
  0, 2, [-0.55, -0.28, -0.58, -0.32, -0.62, -0.35, -0.58, -0.38, -0.51, -0.3],
  0, 2, [-0.62, -0.35, -0.64, -0.39, -0.64, -0.42, -0.59, -0.42, -0.6, -0.4, -0.58, -0.37],
  0, 2, [-0.64, -0.43, -0.61, -0.46, -0.58, -0.47, -0.56, -0.44, -0.6, -0.41],
  0, 2, [-0.57, -0.48, -0.49, -0.47, -0.5, -0.44, -0.57, -0.44],
  0, 2, [-0.49, -0.47, -0.4, -0.47, -0.39, -0.43, -0.49, -0.44],
  0, 2, [-0.4, -0.47, -0.3, -0.48, -0.29, -0.45, -0.39, -0.43],
  0, 2, [-0.3, -0.48, -0.22, -0.51, -0.2, -0.47, -0.29, -0.45],
  0, 2, [-0.21, -0.51, -0.16, -0.51, -0.1, -0.49, -0.12, -0.46, -0.21, -0.47],
  0, 2, [-0.1, -0.49, 0.01, -0.45, 0, -0.42, -0.06, -0.43, -0.12, -0.46],
  0, 2, [0, -0.45, 0.14, -0.48, 0.15, -0.44, 0.01, -0.42],
  0, 2, [0.14, -0.48, 0.22, -0.49, 0.29, -0.47, 0.28, -0.44, 0.22, -0.45, 0.15, -0.44],
  0, 2, [0.29, -0.47, 0.42, -0.44, 0.41, -0.4, 0.28, -0.44],
  0, 2, [0.41, -0.44, 0.53, -0.46, 0.55, -0.43, 0.42, -0.4],
  0, 2, [0.54, -0.46, 0.59, -0.47, 0.63, -0.45, 0.61, -0.42, 0.54, -0.43],
  0, 2, [0.64, -0.44, 0.66, -0.41, 0.66, -0.38, 0.62, -0.37, 0.62, -0.4, 0.6, -0.43],
  0, 2, [0.66, -0.37, 0.62, -0.27, 0.58, -0.29, 0.61, -0.34, 0.62, -0.38],
  0, 2, [0.62, -0.28, 0.59, -0.22, 0.58, -0.17, 0.53, -0.18, 0.58, -0.29],
  0, 2, [0.58, -0.17, 0.55, -0.07, 0.5, -0.08, 0.53, -0.18],
  0, 2, [0.54, -0.06, 0.49, 0.05, 0.45, 0.03, 0.5, -0.08],
  0, 2, [0.49, 0.05, 0.49, 0.08, 0.51, 0.1, 0.48, 0.13, 0.44, 0.09, 0.45, 0.04],
  0, 2, [0.5, 0.1, 0.55, 0.11, 0.59, 0.14, 0.56, 0.17, 0.49, 0.13],
  0, 2, [0.6, 0.14, 0.62, 0.22, 0.58, 0.23, 0.56, 0.16],
  0, 2, [0.62, 0.23, 0.61, 0.27, 0.58, 0.29, 0.55, 0.26, 0.57, 0.25, 0.58, 0.22],
  0, 2, [0.57, 0.29, 0.49, 0.3, 0.49, 0.26, 0.56, 0.25],
  0, 2, [0.48, 0.3, 0.4, 0.25, 0.42, 0.22, 0.46, 0.25, 0.5, 0.26],
  0, 2, [0.4, 0.25, 0.36, 0.24, 0.32, 0.26, 0.31, 0.22, 0.36, 0.21, 0.42, 0.22],
  0, 2, [0.32, 0.25, 0.21, 0.3, 0.19, 0.27, 0.3, 0.22],
  0, 2, [0.2, 0.3, 0.04, 0.33, 0.04, 0.29, 0.19, 0.27],
  0, 2, [0.04, 0.33, -0.1, 0.32, -0.09, 0.29, 0.04, 0.29],
  0, 2, [-0.1, 0.32, -0.2, 0.29, -0.18, 0.25, -0.09, 0.29],
  0, 2, [-0.2, 0.29, -0.28, 0.24, -0.25, 0.21, -0.18, 0.26],
  0, 2, [-0.27, 0.25, -0.3, 0.24, -0.35, 0.25, -0.36, 0.22, -0.31, 0.2, -0.26, 0.21],
  0, 2, [-0.28, -0.48, -0.37, -0.49, -0.42, -0.48, -0.45, -0.46, -0.45, -0.44, -0.41, -0.42, -0.31, -0.43, -0.28, -0.45],
  0, 2, [0.11, -0.45, 0.03, -0.49, -0.06, -0.48, -0.06, -0.46, -0.04, -0.43, 0.07, -0.42, 0.1, -0.43],
  0, 2, [0.49, -0.43, 0.46, -0.46, 0.35, -0.47, 0.31, -0.46, 0.3, -0.43, 0.39, -0.39, 0.49, -0.4],
  0, 3, [-0.32, -0.09, -0.15, -0.03, -0.17, 0.01, -0.34, -0.04],
  0, 3, [0.13, -0.04, 0.31, -0.09, 0.33, -0.04, 0.15, 0.01],
  0, 3, [-0.11, -0.14, -0.04, -0.12, 0.02, -0.14, 0.11, -0.13, 0.11, -0.1, 0.02, -0.11, -0.04, -0.08, -0.12, -0.1],
]);
const h05Glyph = traced([
  0, 3, [0.2, 0.44, -0.05, 0.25, -0.01, 0.21, 0.24, 0.4],
  0, 3, [0.04, 0.25, -0.18, 0.45, -0.23, 0.42, -0.01, 0.21],
  0, 3, [-0.19, 0.38, 0.02, 0.54, -0.02, 0.58, -0.23, 0.42],
  0, 3, [-0.06, 0.54, 0.11, 0.4, 0.15, 0.44, -0.02, 0.58],
  0, 3, [0.11, 0.48, -0.04, 0.37, 0, 0.33, 0.15, 0.44],
  0, 3, [0.05, 0.37, -0.06, 0.46, -0.1, 0.42, 0, 0.33],
  0, 4, [-0.33, 0.03, -0.36, 0.01, -0.41, 0, -0.44, 0.02, -0.46, 0.06, -0.45, 0.1, -0.42, 0.12, -0.37, 0.13, -0.33, 0.11, -0.31, 0.07],
  0, 4, [0.41, 0.04, 0.38, 0.01, 0.29, 0.02, 0.28, 0.06, 0.29, 0.1, 0.32, 0.12, 0.37, 0.13, 0.41, 0.11, 0.42, 0.07],
]), h05Fangs = [
  [2, [-0.55, -0.18, -0.48, -0.14, -0.37, -0.16, -0.39, -0.33, -0.51, -0.34, -0.54, -0.27]],
  [2, [-0.35, -0.18, -0.2, -0.19, -0.21, -0.34, -0.36, -0.34]],
  [2, [-0.18, -0.2, -0.03, -0.21, -0.03, -0.38, -0.2, -0.35]],
  [2, [0, -0.21, 0.16, -0.19, 0.17, -0.35, -0.01, -0.37]],
  [2, [0.19, -0.17, 0.33, -0.16, 0.34, -0.34, 0.18, -0.35]],
  [2, [0.35, -0.16, 0.47, -0.15, 0.47, -0.32, 0.36, -0.34]],
  [2, [0.49, -0.2, 0.54, -0.25, 0.52, -0.34, 0.47, -0.35]],
  [2, [-0.46, -0.34, -0.38, -0.35, -0.41, -0.42, -0.47, -0.41]],
  [2, [-0.38, -0.37, -0.25, -0.36, -0.21, -0.43, -0.24, -0.52, -0.34, -0.5, -0.4, -0.43]],
  [2, [-0.19, -0.36, -0.02, -0.37, -0.05, -0.53, -0.13, -0.54, -0.22, -0.5]],
  [2, [0.01, -0.38, 0.16, -0.37, 0.18, -0.5, 0.05, -0.54, -0.02, -0.5]],
  [2, [0.2, -0.36, 0.36, -0.36, 0.36, -0.44, 0.23, -0.51, 0.19, -0.47]],
  [2, [0.38, -0.35, 0.46, -0.35, 0.46, -0.42, 0.38, -0.43]],
];
const h05Diamond = traced([
  0, 2, [-0.4, 0.37, -0.34, 0.36, -0.22, 0.31, -0.04, 0.3, 0.17, 0.31, 0.26, 0.31, 0.47, 0.4, 0.5, 0.26, 0.51, 0.14, 0.61, 0.01, 0.62, -0.13, 0.59, -0.2, 0.48, -0.32, 0.28, -0.4, 0.17, -0.43, -0.05, -0.44, -0.28, -0.39, -0.45, -0.29, -0.54, -0.14, -0.55, -0.07, -0.52, 0.01, -0.41, 0.13, -0.4, 0.19, -0.41, 0.32],
  0, 3, [0.04, 0.26, 0.14, 0.12, 0.04, 0.01, -0.07, 0.12],
  0, 3, [0, -0.05, -0.01, -0.28, 0.04, -0.28, 0.05, -0.05],
  0, 3, [-0.01, -0.38, -0.04, -0.39, -0.07, -0.37, -0.08, -0.33, -0.07, -0.27, -0.04, -0.23, 0, -0.22, 0.03, -0.24, 0.04, -0.29],
]);
const h05Goose = traced([
  0, 4, [-0.19, -0.33, -0.1, -0.33, -0.1, -0.49, -0.02, -0.55, -0.27, -0.54, -0.21, -0.49],
  0, 4, [0.05, -0.33, 0.13, -0.33, 0.13, -0.48, 0.23, -0.54, -0.04, -0.53, 0.04, -0.48],
  0, 2, [-0.51, -0.11, -0.45, -0.06, -0.37, -0.02, -0.1, 0.04, -0.02, 0.05, 0.03, 0.15, 0.02, 0.21, 0.03, 0.26, 0.07, 0.31, 0.13, 0.35, 0.19, 0.36, 0.25, 0.35, 0.3, 0.31, 0.33, 0.25, 0.31, 0.18, 0.27, 0.1, 0.26, 0.05, 0.27, -0.01, 0.34, -0.13, 0.35, -0.2, 0.33, -0.28, 0.28, -0.34, 0.2, -0.39, 0.1, -0.41, -0.03, -0.41, -0.15, -0.39, -0.27, -0.34, -0.42, -0.23, -0.48, -0.17],
  0, 2, [0.25, 0.33, 0.48, 0.3, 0.47, 0.2, 0.28, 0.15],
  0, 3, [-0.41, -0.13, -0.36, -0.09, -0.1, -0.02, -0.03, -0.01, 0.02, 0.01, 0.07, 0.13, 0.09, 0.25, 0.16, 0.28, 0.22, 0.27, 0.25, 0.2, 0.19, 0.07, 0.22, -0.05, 0.27, -0.17, 0.27, -0.23, 0.24, -0.28, 0.2, -0.31, 0.04, -0.34, -0.16, -0.33, -0.24, -0.29, -0.34, -0.21],
  0, 2, [0.2, 0.21, 0.17, 0.19, 0.15, 0.2, 0.14, 0.22, 0.16, 0.24, 0.19, 0.24],
  1, 2, [-0.12, 0.26, 0.09, 0.27, 0.09, 0.38, 0.04, 0.4, 0.04, 0.84, 0.1, 0.82, 0.13, 0.68, 0.18, 0.68, 0.16, 0.95, -0.09, 0.94, -0.1, 0.86, -0.05, 0.84, -0.06, 0.4, -0.12, 0.37],
]);
const h05Word = traced([
  0, 2, [-0.43, 0.11, -0.43, 0.29, -0.34, 0.29, -0.34, 0.11],
  0, 2, [-0.39, 0.18, -0.47, 0.28, -0.4, 0.33, -0.33, 0.24],
  0, 2, [-0.37, 0.23, -0.56, 0.23, -0.56, 0.31, -0.37, 0.31],
  0, 2, [-0.46, 0.29, -0.51, 0.16, -0.59, 0.19, -0.54, 0.33],
  0, 2, [-0.49, 0.26, -0.49, 0.04, -0.58, 0.04, -0.58, 0.26],
  0, 2, [-0.53, 0.14, -0.32, -0.08, -0.39, -0.14, -0.6, 0.08],
  0, 2, [-0.34, -0.04, -0.34, -0.26, -0.43, -0.26, -0.43, -0.04],
  0, 2, [-0.33, -0.19, -0.38, -0.33, -0.46, -0.29, -0.41, -0.16],
  0, 2, [-0.37, -0.31, -0.56, -0.31, -0.56, -0.23, -0.37, -0.23],
  0, 2, [-0.52, -0.33, -0.59, -0.24, -0.53, -0.18, -0.45, -0.28],
  0, 2, [-0.58, -0.29, -0.58, -0.11, -0.49, -0.11, -0.49, -0.29],
  0, 2, [-0.1, 0.23, -0.33, 0.23, -0.33, 0.31, -0.1, 0.31],
  0, 2, [-0.25, 0.31, -0.25, -0.31, -0.33, -0.31, -0.33, 0.31],
  0, 2, [-0.33, -0.23, -0.1, -0.23, -0.1, -0.31, -0.33, -0.31],
  0, 2, [-0.33, 0.04, -0.12, 0.04, -0.12, -0.04, -0.33, -0.04],
  0, 2, [-0.08, -0.31, -0.08, 0.31, -0.01, 0.31, -0.01, -0.31],
  0, 2, [-0.02, 0.32, 0.15, -0.3, 0.08, -0.32, -0.09, 0.3],
  0, 2, [0.07, -0.31, 0.07, 0.31, 0.14, 0.31, 0.14, -0.31],
  0, 2, [0.31, 0.11, 0.31, 0.29, 0.39, 0.29, 0.39, 0.11],
  0, 2, [0.34, 0.18, 0.27, 0.28, 0.33, 0.33, 0.41, 0.24],
  0, 2, [0.37, 0.23, 0.18, 0.23, 0.18, 0.31, 0.37, 0.31],
  0, 2, [0.28, 0.29, 0.22, 0.16, 0.14, 0.19, 0.2, 0.33],
  0, 2, [0.24, 0.26, 0.24, 0.04, 0.16, 0.04, 0.16, 0.26],
  0, 2, [0.2, 0.14, 0.41, -0.08, 0.35, -0.14, 0.14, 0.08],
  0, 2, [0.39, -0.04, 0.39, -0.26, 0.31, -0.26, 0.31, -0.04],
  0, 2, [0.41, -0.19, 0.35, -0.33, 0.27, -0.29, 0.33, -0.16],
  0, 2, [0.37, -0.31, 0.18, -0.31, 0.18, -0.23, 0.37, -0.23],
  0, 2, [0.22, -0.33, 0.14, -0.24, 0.21, -0.18, 0.28, -0.28],
  0, 2, [0.16, -0.29, 0.16, -0.11, 0.24, -0.11, 0.24, -0.29],
  0, 2, [0.51, 0.32, 0.51, -0.32, 0.41, -0.32, 0.41, 0.32],
]);
const h05Ball = traced([
  0, 2, [-0.13, 0.26, -0.23, 0.18, -0.3, 0.07, -0.33, -0.01, -0.33, -0.16, -0.28, -0.16, -0.28, -0.06, -0.25, 0.05, -0.21, 0.12, -0.09, 0.23],
  0, 2, [0.21, 0.15, 0.3, 0.05, 0.33, -0.15, 0.32, -0.2, 0.37, -0.2, 0.38, -0.05, 0.35, 0.07, 0.3, 0.14, 0.25, 0.18],
  0, 2, [-0.27, 0.04, -0.06, 0.04, -0.06, 0.08, -0.27, 0.07],
  0, 2, [-0.32, -0.08, -0.11, -0.07, -0.11, -0.03, -0.32, -0.04],
  0, 2, [-0.02, 0.14, -0.01, 0.26, -0.07, 0.26, -0.07, 0.14],
  0, 2, [0, 0.24, -0.11, 0.3, -0.14, 0.26, -0.03, 0.2],
  0, 2, [-0.09, 0.24, -0.05, 0.37, -0.1, 0.39, -0.14, 0.25],
  0, 2, [-0.11, 0.33, 0.45, 0.31, 0.45, 0.36, -0.11, 0.38],
  0, 2, [0.4, 0.36, 0.4, 0.23, 0.46, 0.24, 0.45, 0.36],
  0, 2, [0.45, 0.29, 0.23, 0.23, 0.25, 0.18, 0.46, 0.25],
  0, 2, [0.26, 0.24, 0.18, 0.11, 0.22, 0.09, 0.3, 0.22],
  0, 2, [-0.34, -0.14, -0.31, -0.29, -0.25, -0.28, -0.28, -0.13],
  0, 2, [-0.3, -0.23, -0.41, -0.43, -0.36, -0.45, -0.25, -0.24],
  0, 2, [-0.34, -0.39, -0.57, -0.42, -0.56, -0.47, -0.34, -0.44],
  0, 2, [-0.54, -0.41, -0.67, -0.56, -0.62, -0.58, -0.5, -0.43],
  0, 2, [-0.66, -0.57, 0.35, -0.6, 0.36, -0.56, -0.65, -0.53],
  0, 2, [0.34, -0.61, 0.6, -0.16, 0.56, -0.14, 0.3, -0.59],
  0, 2, [0.6, -0.16, 0.43, -0.1, 0.41, -0.14, 0.58, -0.2],
  0, 2, [0.42, -0.11, 0.24, -0.27, 0.17, -0.31, 0.06, -0.34, -0.01, -0.34, -0.03, -0.35, -0.03, -0.39, 0.11, -0.38, 0.27, -0.31, 0.46, -0.15],
  0, 2, [-0.07, 0.11, 0.19, 0.11, 0.05, -0.1, -0.1, -0.43, 0.1, -0.44, 0.32, -0.34, 0.45, -0.18, 0.51, -0.2, 0.32, -0.51, -0.52, -0.5, -0.47, -0.46, -0.31, -0.44, -0.19, -0.19],
  0, 1, [-0.16, -0.02, 0.15, -0.02, 0.15, 0.02, -0.16, 0.02],
]);
const h05Mask = traced([
  0, 2, [-0.58, -0.02, 0.1, 0.24, 0.07, 0.29, -0.6, 0.02],
  0, 2, [0.01, 0.24, 0.59, -0.08, 0.63, -0.03, 0.05, 0.29],
  0, 2, [0.59, -0.08, 0.7, 0.07, 0.65, 0.1, 0.54, -0.05],
  0, 2, [0.61, 0.07, 0.73, -0.08, 0.79, -0.05, 0.67, 0.1],
  0, 2, [0.72, -0.02, 0.63, -0.34, 0.69, -0.34, 0.78, -0.02],
  0, 2, [0.7, -0.29, 0.44, -0.31, 0.45, -0.35, 0.7, -0.34],
  0, 2, [0.52, -0.31, 0.14, -0.21, 0.12, -0.25, 0.49, -0.36],
  0, 2, [0.13, -0.22, 0.16, -0.46, 0.22, -0.45, 0.19, -0.21],
  0, 2, [0.23, -0.43, 0.1, -0.33, 0.06, -0.36, 0.19, -0.47],
  0, 2, [0.08, -0.33, -0.05, -0.64, 0, -0.65, 0.14, -0.35],
  0, 2, [0.02, -0.64, -0.13, -0.29, -0.19, -0.31, -0.03, -0.65],
  0, 2, [-0.14, -0.29, -0.34, -0.4, -0.31, -0.44, -0.11, -0.33],
  0, 2, [-0.28, -0.44, -0.22, -0.23, -0.28, -0.21, -0.34, -0.42],
  0, 2, [-0.23, -0.22, -0.49, -0.24, -0.48, -0.29, -0.22, -0.27],
  0, 2, [-0.42, -0.28, -0.55, 0.04, -0.6, 0.03, -0.48, -0.29],
  0, 2, [0.54, -0.34, 0.64, -0.13, 0.58, -0.11, 0.48, -0.32],
  0, 2, [-0.24, 0.1, -0.03, 0, -0.13, -0.17, -0.36, -0.07],
  0, 3, [-0.21, 0.02, -0.11, -0.02, -0.15, -0.11, -0.27, -0.06],
  0, 2, [0.03, -0.02, 0.26, 0.09, 0.32, -0.05, 0.09, -0.15],
  0, 3, [0.12, -0.04, 0.22, 0.02, 0.25, -0.03, 0.15, -0.08],
]);
const h05Grin = traced([
  0, 2, [-0.58, 0.43, -0.26, 0.31, -0.01, 0.26, 0.28, 0.34, 0.57, 0.43, 0.54, 0.21, 0.38, 0.08, 0.19, 0.11, -0.01, 0.19, -0.17, 0.09, -0.36, 0.04, -0.51, 0.2],
  0, 2, [-0.59, 0.04, -0.42, -0.15, -0.23, -0.27, 0.03, -0.31, 0.28, -0.26, 0.48, -0.1, 0.62, 0.05, 0.57, -0.19, 0.35, -0.38, 0.03, -0.46, -0.29, -0.4, -0.5, -0.22],
]);
const h05Tails = traced([
  0, 4, [-0.17, -0.19, 0.1, -0.21, 0.12, -0.37, 0.33, -0.62, -0.4, -0.56, -0.18, -0.35],
  0, 4, [0.15, -0.11, 0.08, -0.24, -0.04, -0.28, -0.16, -0.23, -0.23, -0.1, -0.22, 0.06, -0.15, 0.19, -0.03, 0.23, 0.09, 0.18, 0.16, 0.05],
  0, 2, [-0.44, 0.43, -0.36, 0.45, -0.26, 0.43, -0.18, 0.32, -0.03, 0.26, -0.19, 0.14, -0.22, 0.04, -0.23, -0.06, -0.21, -0.18, -0.21, -0.29, -0.26, -0.38, -0.33, -0.44, -0.41, -0.46, -0.48, -0.45, -0.52, -0.37, -0.53, -0.27, -0.47, -0.12, -0.57, 0.03, -0.48, 0.2, -0.47, 0.33],
  0, 3, [-0.09, 0.39, 0.02, 0.43, 0.16, 0.45, 0.3, 0.45, 0.41, 0.42, 0.45, 0.32, 0.46, 0.08, 0.48, -0.03, 0.56, -0.11, 0.63, -0.2, 0.63, -0.33, 0.59, -0.45, 0.5, -0.48, 0.4, -0.47, 0.33, -0.4, 0.28, -0.33, 0.14, -0.27, 0.17, -0.04, 0.12, 0.15, -0.03, 0.26, -0.08, 0.32],
  0, 5, [-0.18, -0.01, -0.08, -0.03, -0.07, 0.01, -0.16, 0.03],
  0, 5, [0.02, -0.04, 0.12, -0.03, 0.11, 0.02, 0.01, 0.01],
  0, 6, [-0.1, -0.2, 0.02, -0.21, 0.03, -0.16, -0.1, -0.15],
]);
const h05Core = traced([
  0, 2, [0.38, -0.4, 0.23, -0.53, 0.05, -0.62, -0.14, -0.65, -0.32, -0.64, -0.48, -0.56, -0.58, -0.44, -0.62, -0.28, -0.59, -0.1, -0.48, 0.07, -0.31, 0.21, -0.1, 0.3, 0.11, 0.33, 0.29, 0.29, 0.43, 0.2, 0.52, 0.07, 0.53, -0.09, 0.48, -0.25],
  0, 3, [0.37, -0.32, 0.24, -0.45, 0.18, -0.39, 0.28, -0.29],
  0, 3, [0.11, -0.53, -0.08, -0.58, -0.06, -0.49, 0.08, -0.45],
  0, 3, [-0.21, -0.58, -0.38, -0.53, -0.29, -0.45, -0.17, -0.49],
  0, 3, [-0.47, -0.45, -0.53, -0.31, -0.4, -0.27, -0.36, -0.39],
  0, 3, [-0.52, -0.18, -0.44, -0.01, -0.33, -0.05, -0.4, -0.18],
  0, 3, [-0.33, 0.11, -0.14, 0.21, -0.11, 0.11, -0.25, 0.03],
  0, 3, [0.01, 0.25, 0.2, 0.24, 0.15, 0.13, 0, 0.14],
  0, 3, [0.32, 0.18, 0.42, 0.07, 0.32, 0.01, 0.24, 0.09],
  0, 3, [0.45, -0.04, 0.43, -0.2, 0.32, -0.2, 0.34, -0.08],
  0, 1, [-0.49, 0, 0.41, 0.11, 0.05, -0.57],
  0, 2, [-0.35, -0.04, 0.28, 0.02, 0.04, -0.45],
  0, 1, [-0.13, -0.1, 0.13, -0.08, 0.03, -0.27],
]);
const h05Shield = traced([
  0, 2, [0.55, -0.3, 0.43, -0.43, 0.27, -0.53, 0.07, -0.59, -0.13, -0.59, -0.32, -0.54, -0.49, -0.44, -0.61, -0.3, -0.67, -0.14, -0.67, 0.04, -0.61, 0.2, -0.49, 0.34, -0.32, 0.44, -0.12, 0.5, 0.08, 0.49, 0.28, 0.44, 0.44, 0.34, 0.55, 0.2, 0.61, 0.04, 0.61, -0.13],
  0, 3, [0.46, -0.26, 0.36, -0.37, 0.22, -0.46, 0.06, -0.5, -0.11, -0.51, -0.27, -0.46, -0.41, -0.38, -0.51, -0.26, -0.57, -0.12, -0.57, 0.02, -0.51, 0.16, -0.41, 0.28, -0.27, 0.37, -0.11, 0.41, 0.07, 0.41, 0.23, 0.36, 0.37, 0.28, 0.46, 0.16, 0.52, 0.02, 0.51, -0.12],
  0, 2, [0.35, -0.21, 0.27, -0.3, 0.16, -0.36, 0.04, -0.4, -0.09, -0.4, -0.22, -0.37, -0.32, -0.3, -0.4, -0.21, -0.44, -0.11, -0.44, 0.01, -0.4, 0.11, -0.32, 0.2, -0.21, 0.27, -0.09, 0.3, 0.05, 0.3, 0.17, 0.27, 0.28, 0.2, 0.35, 0.11, 0.39, 0.01, 0.39, -0.1],
  0, 4, [0.29, -0.18, 0.22, -0.26, 0.13, -0.31, 0.03, -0.34, -0.08, -0.34, -0.18, -0.31, -0.27, -0.26, -0.34, -0.19, -0.37, -0.1, -0.37, 0, -0.34, 0.09, -0.27, 0.16, -0.18, 0.22, -0.08, 0.24, 0.03, 0.24, 0.14, 0.21, 0.23, 0.16, 0.29, 0.08, 0.32, 0, 0.32, -0.1],
  0, 2, [-0.06, 0.26, 0.07, 0.07, 0.33, 0.05, 0.14, -0.09, 0.2, -0.32, -0.02, -0.2, -0.21, -0.33, -0.15, -0.12, -0.36, 0.02, -0.12, 0.05],
]);
const h05Druid = traced([
  0, 2, [-0.07, 0.49, 0, 0.5, 0.1, 0.49, 0.19, 0.5, 0.28, 0.48, 0.33, 0.42, 0.36, 0.33, 0.37, 0.14, 0.34, 0.04, 0.3, -0.04, 0.23, -0.09, 0.16, -0.11, 0.07, -0.11, -0.02, -0.09, -0.09, -0.04, -0.14, 0.03, -0.17, 0.11, -0.18, 0.21, -0.17, 0.29, -0.11, 0.44],
  0, 1, [0.01, 0.4, 0.07, 0.43, 0.13, 0.44, 0.19, 0.42, 0.24, 0.38, 0.27, 0.31, 0.28, 0.23, 0.27, 0.14, 0.24, 0.05, 0.2, 0, 0.14, -0.04, 0.07, -0.03, 0.01, 0.01, -0.03, 0.06, -0.06, 0.14, -0.07, 0.21, -0.06, 0.29],
  0, 2, [0.12, 0.31, 0.16, 0.3, 0.19, 0.26, 0.2, 0.13, 0.16, 0.04, 0.11, 0.04, 0.07, 0.07, 0.05, 0.12, 0.05, 0.18, 0.08, 0.26],
  0, 2, [-0.4, 0.03, -0.41, -0.02, -0.4, -0.12, -0.41, -0.2, -0.36, -0.34, -0.31, -0.4, -0.23, -0.47, -0.04, -0.58, 0.05, -0.61, 0.14, -0.62, 0.23, -0.6, 0.31, -0.56, 0.47, -0.41, 0.6, -0.25, 0.67, -0.06, 0.67, 0.02, 0.64, 0.04, 0.59, 0.02, 0.54, -0.02, 0.35, -0.23, 0.18, -0.32, -0.01, -0.31, -0.1, -0.29, -0.26, -0.19, -0.32, -0.12],
]);
const h05Hook = traced([
  0, 2, [-0.53, -0.07, -0.59, -0.12, -0.61, -0.15, -0.61, -0.2, -0.57, -0.25, -0.5, -0.28, -0.42, -0.28, -0.36, -0.26, -0.29, -0.17, -0.3, 0.02, -0.35, 0.2, -0.4, 0.19, -0.38, -0.09, -0.4, -0.19, -0.43, -0.21, -0.48, -0.21, -0.53, -0.18, -0.54, -0.16, -0.49, -0.1],
  0, 2, [-0.39, 0.24, -0.23, 0.11, -0.05, -0.12, -0.03, -0.37, -0.1, -0.37, -0.17, -0.16, -0.3, 0.02, -0.36, 0.01],
  0, 2, [-0.09, -0.37, -0.05, -0.16, 0.15, 0.04, 0.49, 0.25, 0.52, 0.2, 0.22, -0.03, 0.06, -0.21],
  0, 2, [0.43, 0.23, 0.33, 0.1, 0.26, -0.06, 0.24, -0.19, 0.27, -0.26, 0.3, -0.29, 0.39, -0.31, 0.49, -0.29, 0.53, -0.26, 0.59, -0.16, 0.53, -0.14, 0.41, -0.22, 0.36, -0.22, 0.35, -0.12, 0.39, 0.02, 0.49, 0.2],
]);
const h05Nap = traced([
  0, 2, [-0.42, 0.3, -0.45, 0.48, -0.38, 0.49, -0.14, 0.35, 0.06, 0.39, 0.25, 0.34, 0.52, 0.5, 0.56, 0.48, 0.52, 0.28, 0.55, 0.17, 0.56, 0.03, 0.55, -0.07, 0.65, -0.1, 0.7, -0.22, 0.64, -0.31, 0.51, -0.29, 0.36, -0.29, 0.28, -0.24, 0.09, -0.26, -0.09, -0.26, -0.29, -0.23, -0.39, -0.3, -0.51, -0.28, -0.57, -0.21, -0.54, -0.14, -0.44, -0.11, -0.44, -0.06, -0.48, 0.05, -0.46, 0.18],
  0, 3, [-0.32, 0.02, -0.25, 0.04, -0.14, 0, -0.11, 0.04, -0.23, 0.08, -0.33, 0.07],
  0, 3, [0.16, -0.04, 0.24, 0.01, 0.35, 0.03, 0.34, 0.07, 0.21, 0.05, 0.12, -0.01],
  0, 3, [-0.04, -0.01, -0.02, -0.09, 0.05, -0.08, 0.04, 0],
  0, 3, [-0.14, -0.13, -0.04, -0.16, 0.02, -0.11, 0.07, -0.14, 0.16, -0.13, 0.16, -0.1, 0.08, -0.11, 0.01, -0.07, -0.05, -0.12, -0.12, -0.1],
  0, 4, [-0.51, -0.38, -0.32, -0.38, -0.31, -0.33, -0.5, -0.33],
  0, 4, [-0.57, -0.53, -0.26, -0.53, -0.26, -0.48, -0.57, -0.48],
  0, 4, [-0.57, -0.62, -0.25, -0.63, -0.24, -0.58, -0.57, -0.57],
  0, 4, [-0.17, -0.46, 0.12, -0.46, 0.13, -0.42, -0.17, -0.41],
  0, 4, [-0.16, -0.56, 0.13, -0.57, 0.13, -0.52, -0.16, -0.52],
  0, 4, [-0.06, -0.37, -0.01, -0.66, 0.06, -0.65, 0, -0.36],
  0, 4, [0.23, -0.48, 0.36, -0.44, 0.54, -0.45, 0.56, -0.46, 0.56, -0.49, 0.54, -0.51, 0.29, -0.55, 0.29, -0.59, 0.5, -0.57, 0.6, -0.53, 0.62, -0.49, 0.62, -0.46, 0.6, -0.43, 0.46, -0.39, 0.29, -0.41, 0.21, -0.44],
]);
const h05Hat = traced([
  0, 2, [-0.35, 0.16, -0.32, 0.2, -0.14, 0.22, -0.02, 0.24, 0.17, 0.24, 0.23, 0.23, 0.28, 0.17, 0.3, 0.1, 0.29, 0.01, 0.23, -0.07, 0.05, -0.1, -0.15, -0.11, -0.32, -0.11, -0.44, -0.08, -0.44, -0.04, -0.38, 0.06],
  0, 3, [-0.46, -0.11, -0.22, -0.13, 0.04, -0.11, 0.29, -0.08, 0.28, -0.04, 0.1, -0.07, -0.16, -0.09, -0.42, -0.07, -0.46, -0.07],
  0, 2, [-0.66, -0.2, -0.64, -0.16, -0.58, -0.12, -0.39, -0.11, -0.14, -0.12, 0.08, -0.1, 0.33, -0.07, 0.51, -0.03, 0.53, -0.07, 0.5, -0.13, 0.42, -0.18, 0.31, -0.22, 0.17, -0.25, 0.01, -0.28, -0.14, -0.29, -0.29, -0.3, -0.53, -0.27, -0.61, -0.24],
  0, 3, [0.48, 0.08, 0.46, 0.03, 0.42, 0, 0.35, 0, 0.3, 0.02, 0.27, 0.07, 0.29, 0.12, 0.34, 0.15, 0.4, 0.16, 0.46, 0.13],
  0, 3, [0.46, -0.02, 0.44, -0.07, 0.4, -0.1, 0.34, -0.11, 0.28, -0.08, 0.26, -0.04, 0.27, 0.01, 0.32, 0.04, 0.38, 0.05, 0.44, 0.02],
  0, 3, [0.34, -0.06, 0.32, -0.11, 0.27, -0.15, 0.21, -0.15, 0.16, -0.13, 0.13, -0.08, 0.15, -0.03, 0.19, 0, 0.26, 0.01, 0.31, -0.02],
  0, 3, [0.23, 0, 0.22, -0.05, 0.17, -0.08, 0.11, -0.09, 0.05, -0.06, 0.02, -0.02, 0.04, 0.03, 0.08, 0.07, 0.15, 0.07, 0.2, 0.05],
  0, 3, [0.25, 0.11, 0.23, 0.06, 0.18, 0.02, 0.12, 0.02, 0.07, 0.04, 0.04, 0.09, 0.05, 0.14, 0.1, 0.18, 0.16, 0.18, 0.22, 0.16],
  0, 3, [0.37, 0.15, 0.36, 0.1, 0.31, 0.07, 0.25, 0.06, 0.19, 0.09, 0.17, 0.14, 0.18, 0.19, 0.23, 0.22, 0.29, 0.23, 0.35, 0.2],
  0, 2, [0.61, 0.03, 0.6, -0.01, 0.56, -0.04, 0.5, -0.05, 0.46, -0.02, 0.43, 0.02, 0.44, 0.07, 0.48, 0.1, 0.54, 0.1, 0.59, 0.08],
  0, 4, [0.45, 0.08, 0.44, 0.05, 0.4, 0.02, 0.36, 0.02, 0.32, 0.04, 0.31, 0.07, 0.32, 0.11, 0.35, 0.13, 0.43, 0.12],
  0, 4, [0.43, -0.03, 0.42, -0.06, 0.39, -0.08, 0.34, -0.09, 0.31, -0.07, 0.29, -0.04, 0.3, 0, 0.33, 0.02, 0.41, 0.01],
  0, 4, [0.3, -0.1, 0.22, -0.13, 0.18, -0.11, 0.16, -0.08, 0.17, -0.05, 0.21, -0.02, 0.25, -0.02, 0.29, -0.04],
  0, 4, [0.2, 0, 0.19, -0.04, 0.16, -0.06, 0.07, -0.05, 0.06, 0.02, 0.14, 0.05, 0.18, 0.03],
  0, 4, [0.21, 0.11, 0.2, 0.07, 0.13, 0.04, 0.09, 0.06, 0.07, 0.09, 0.08, 0.13, 0.11, 0.15, 0.16, 0.16, 0.2, 0.14],
  0, 4, [0.34, 0.15, 0.33, 0.11, 0.3, 0.09, 0.21, 0.1, 0.2, 0.14, 0.21, 0.17, 0.24, 0.2, 0.28, 0.2, 0.32, 0.18],
  0, 4, [0.36, 0.04, 0.35, -0.01, 0.3, -0.05, 0.23, -0.05, 0.17, -0.03, 0.14, 0.02, 0.16, 0.08, 0.21, 0.12, 0.28, 0.12, 0.34, 0.09],
  0, 5, [0.32, 0.04, 0.31, 0.01, 0.24, -0.02, 0.2, 0, 0.18, 0.03, 0.19, 0.06, 0.23, 0.08, 0.3, 0.07],
]);
const h05Sphynx = traced([
  0, 2, [-0.35, 0.35, -0.27, 0.33, -0.16, 0.16, -0.03, 0, -0.21, -0.12, -0.35, -0.26, -0.44, -0.2, -0.52, -0.08, -0.52, 0.07, -0.47, 0.22],
  0, 2, [0.48, 0.35, 0.6, 0.32, 0.71, 0.32, 0.77, 0.28, 0.79, 0.11, 0.76, -0.07, 0.71, -0.24, 0.65, -0.37, 0.62, -0.25, 0.52, -0.19, 0.39, -0.06, 0.22, -0.01, 0.34, 0.19],
  0, 2, [-0.31, -0.18, -0.17, -0.06, -0.08, -0.02, 0.1, 0.01, 0.18, 0.01, 0.33, -0.03, 0.39, -0.07, 0.44, -0.12, 0.48, -0.24, 0.47, -0.3, 0.29, -0.51, 0.15, -0.54, 0.01, -0.51, -0.15, -0.52, -0.22, -0.49, -0.32, -0.39, -0.35, -0.34, -0.36, -0.29],
  0, 2, [-0.17, -0.61, 0.02, -0.57, 0.28, -0.53, 0.4, -0.53, 0.31, -0.59, 0.07, -0.64],
  0, 3, [-0.37, 0.26, -0.3, 0.11, -0.23, -0.02, -0.36, -0.12, -0.32, -0.14, -0.18, -0.02, -0.25, 0.12, -0.32, 0.27],
  0, 3, [0.45, 0.29, 0.39, 0.13, 0.37, 0.01, 0.47, -0.07, 0.51, -0.05, 0.42, 0.03, 0.43, 0.12, 0.49, 0.28],
  0, 3, [0.18, -0.39, 0.25, -0.44, 0.34, -0.45, 0.36, -0.42, 0.27, -0.41, 0.22, -0.36],
  0, 3, [0, -0.27, 0.03, -0.49, 0.19, -0.46, 0.18, -0.27, 0.14, -0.27, 0.15, -0.45, 0.07, -0.48, 0.04, -0.27],
  0, 4, [-0.24, -0.25, -0.05, -0.26, 0.02, -0.33, -0.11, -0.34],
  0, 4, [0.17, -0.32, 0.23, -0.23, 0.36, -0.22, 0.3, -0.31],
]);
const h05Three = traced([
  0, 2, [-0.08, 0.18, -0.5, -0.16, -0.52, -0.21, -0.06, -0.53, -0.03, -0.5, -0.05, -0.34, -0.29, -0.16, -0.07, 0.02],
  0, 3, [-0.04, 0.16, 0.18, 0.2, 0.25, 0.2, 0.38, 0.15, 0.43, 0.05, 0.44, 0, 0.42, -0.05, 0.39, -0.07, 0.37, -0.1, 0.47, -0.21, 0.49, -0.27, 0.47, -0.34, 0.43, -0.4, 0.36, -0.46, 0.28, -0.49, 0.1, -0.52, 0.01, -0.51, -0.02, -0.45, -0.01, -0.38, 0.13, -0.34, 0.27, -0.32, 0.29, -0.27, 0.29, -0.23, 0.1, -0.2, 0.09, -0.15, 0.11, -0.09, 0.26, -0.06, 0.29, -0.02, 0.29, 0.01, 0.26, 0.04, 0.19, 0.05, -0.03, 0.02, -0.06, 0.08],
]);
const h05Duck = traced([
  0, 3, [0.36, 0.18, 0.52, 0.19, 0.54, 0.12, 0.47, 0.05, 0.39, 0.03, 0.34, 0.03],
  0, 2, [-0.24, 0.09, -0.2, 0.08, -0.16, 0.05, -0.13, 0.01, -0.08, -0.02, 0, -0.03, 0.07, -0.01, 0.06, 0.03, 0.02, 0.08, 0.02, 0.18, 0.05, 0.23, 0.1, 0.27, 0.15, 0.29, 0.27, 0.28, 0.32, 0.26, 0.36, 0.22, 0.38, 0.18, 0.39, 0.12, 0.38, 0.06, 0.35, -0.02, 0.4, -0.14, 0.4, -0.19, 0.35, -0.3, 0.3, -0.34, 0.09, -0.4, -0.09, -0.39, -0.23, -0.35, -0.28, -0.31, -0.32, -0.26, -0.35, -0.12, -0.35, -0.05, -0.31, 0.04],
  0, 4, [0.28, 0.16, 0.26, 0.14, 0.19, 0.15, 0.19, 0.18, 0.21, 0.21, 0.25, 0.21, 0.28, 0.19],
]);
const h05Flr = traced([
  0, 3, [-0.3, -0.05, -0.5, -0.21, -0.61, -0.14, -0.68, -0.06, -0.68, 0.06, -0.42, 0.15, -0.33, 0.06],
  0, 3, [0.73, -0.09, 0.64, -0.18, 0.54, -0.23, 0.43, -0.21, 0.37, 0.05, 0.48, 0.11, 0.58, 0.1, 0.7, 0.05],
  0, 3, [0.06, -0.24, 0.03, -0.32, -0.08, -0.33, -0.18, -0.32, -0.23, -0.25, -0.14, -0.09, -0.03, -0.11, 0.05, -0.15],
  0, 2, [-0.46, 0.19, -0.54, -0.18, -0.46, -0.2, -0.38, 0.17],
  0, 2, [-0.46, 0.15, -0.19, 0.16, -0.2, 0.21, -0.46, 0.2],
  0, 2, [-0.45, -0.02, -0.28, -0.02, -0.28, 0.03, -0.45, 0.04],
  0, 2, [-0.58, -0.23, -0.41, -0.22, -0.42, -0.17, -0.58, -0.18],
  0, 2, [-0.15, 0.2, -0.22, -0.21, -0.13, -0.22, -0.07, 0.19],
  0, 2, [-0.22, -0.25, 0.06, -0.24, 0.06, -0.19, -0.22, -0.2],
  0, 2, [0.17, 0.16, 0.09, -0.22, 0.17, -0.24, 0.25, 0.14],
  0, 2, [0.15, 0.12, 0.34, 0.14, 0.36, 0.13, 0.38, 0.07, 0.34, 0.02, 0.3, 0, 0.19, 0, 0.18, -0.07, 0.31, -0.07, 0.35, -0.06, 0.42, 0, 0.45, 0.08, 0.45, 0.12, 0.4, 0.18, 0.36, 0.2, 0.3, 0.21, 0.14, 0.19],
  0, 2, [0.24, -0.05, 0.36, -0.16, 0.48, -0.25, 0.53, -0.18, 0.41, -0.1, 0.3, 0.01],
]);
const h05Lux = traced([
  0, 3, [0, 0.3, 0.18, 0.32, 0.38, 0.3, 0.43, 0.27, 0.42, 0.19, 0.44, 0.05, 0.43, -0.09, 0.35, -0.13, 0.25, -0.12, 0.17, -0.07, 0.1, 0.02, 0.02, 0.17],
  0, 2, [-0.07, 0.35, -0.02, 0.16, 0.08, -0.04, 0.2, -0.23, 0.13, -0.25, 0.01, -0.07, -0.06, 0.04, -0.14, -0.07, -0.29, -0.26, -0.35, -0.23, -0.22, -0.04, -0.11, 0.15],
  0, 2, [-0.22, -0.18, -0.06, -0.37, 0.11, -0.17, 0.07, -0.13, -0.06, -0.31, -0.18, -0.14],
  0, 2, [-0.2, -0.14, -0.36, -0.13, -0.5, -0.07, -0.52, -0.12, -0.37, -0.19, -0.21, -0.2],
  0, 2, [-0.52, -0.13, -0.37, -0.28, -0.21, -0.39, -0.18, -0.35, -0.34, -0.24, -0.48, -0.09],
  0, 2, [0.09, -0.19, 0.26, -0.17, 0.41, -0.1, 0.39, -0.05, 0.25, -0.12, 0.09, -0.14],
  0, 2, [0.38, -0.07, 0.24, -0.22, 0.09, -0.34, 0.12, -0.39, 0.27, -0.27, 0.42, -0.11],
]);
const h05Sign = traced([
  0, 3, [-0.16, 0.1, -0.01, 0.17, 0.17, 0.12, 0.26, 0.08, 0.33, 0.02, 0.36, -0.03, 0.36, -0.08, 0.25, -0.15, 0.2, -0.31, 0.14, -0.34, 0.06, -0.35, -0.03, -0.32, -0.1, -0.27, -0.19, -0.14, -0.22, -0.07, -0.23, 0, -0.21, 0.05],
  0, 4, [-0.1, -0.05, -0.02, -0.16, -0.05, -0.24, 0, -0.26, 0.04, -0.15, -0.05, -0.02],
  0, 4, [0.07, -0.07, 0.12, -0.16, 0.07, -0.26, 0.12, -0.28, 0.18, -0.16, 0.12, -0.04],
  0, 2, [-0.42, -0.04, -0.03, 0.03, 0.35, 0.15, 0.32, 0.23, -0.05, 0.11, -0.43, 0.04],
  0, 2, [0.19, 0.46, 0.05, 0.22, -0.06, -0.08, -0.13, -0.38, -0.05, -0.4, 0.02, -0.11, 0.13, 0.19, 0.26, 0.42],
  0, 2, [0.01, 0, 0.18, 0.02, 0.23, -0.02, 0.19, -0.09, 0.09, -0.19, 0.01, -0.25, -0.06, -0.32, -0.12, -0.36, -0.07, -0.41, 0.14, -0.24, 0.27, -0.09, 0.29, -0.05, 0.28, 0.03, 0.21, 0.08, 0.12, 0.09, -0.01, 0.06],
]);
const h05Loud = traced([
  0, 2, [-0.68, 0.33, -0.4, 0.33, 0.69, 0.05, 0.69, -0.17, -0.38, -0.48, -0.67, -0.48],
  0, 1, [-0.4, 0.15, 0.43, -0.05, -0.39, -0.27],
  2, 3, [-0.33, -0.1, 0.48, -0.1, 0.48, 0.13, -0.33, 0.13],
  4, 3, [-0.2, -0.1, 0.02, -0.1, 0.02, 0.13, -0.2, 0.13],
]);
const h05Horde = traced([
  0, 2, [-0.09, -0.47, -0.19, -0.37, -0.24, -0.24, -0.15, -0.19, -0.18, -0.13, -0.27, -0.1, -0.38, -0.01, -0.4, 0.11, -0.3, 0.06, -0.27, 0.08, -0.39, 0.22, -0.28, 0.32, -0.23, 0.38, -0.24, 0.47, -0.15, 0.44, -0.06, 0.46, 0.02, 0.54, 0.13, 0.48, 0.21, 0.42, 0.3, 0.46, 0.33, 0.33, 0.44, 0.19, 0.44, 0.11, 0.47, -0.01, 0.38, -0.11, 0.3, -0.09, 0.22, -0.09, 0.14, -0.16, 0.1, -0.29, 0.13, -0.36, 0.19, -0.39, 0.08, -0.64, 0.02, -0.67, 0, -0.6, 0.01, -0.45, 0, -0.32, 0.04, -0.17, 0.14, -0.03, 0.19, 0.07, 0.21, 0.18, 0.16, 0.27, 0.03, 0.31, -0.08, 0.26, -0.14, 0.16, -0.14, 0.03, -0.1, -0.08, -0.05, -0.34],
  0, 2, [-0.09, 0.15, 0.01, 0.25, 0.1, 0.16, 0.1, 0.04, 0, -0.04],
]);
const h05Lion = traced([
  0, 2, [-0.55, 0.32, -0.42, 0.32, -0.34, 0.44, -0.19, 0.45, -0.07, 0.55, 0.03, 0.5, 0.2, 0.51, 0.28, 0.42, 0.45, 0.37, 0.44, 0.27, 0.56, 0.19, 0.5, 0.08, 0.56, -0.04, 0.52, -0.22, 0.45, -0.28, 0.44, -0.35, 0.31, -0.41, 0.28, -0.49, 0.13, -0.51, 0.12, -0.6, 0.01, -0.66, -0.07, -0.59, -0.15, -0.61, -0.21, -0.52, -0.32, -0.49, -0.36, -0.4, -0.5, -0.36, -0.49, -0.25, -0.57, -0.2, -0.53, -0.11, -0.62, 0, -0.54, 0.08],
  0, 1, [-0.06, -0.09, -0.07, -0.16, -0.11, -0.19, -0.17, -0.18, -0.22, -0.14, -0.24, -0.07, -0.24, -0.01, -0.2, 0.03, -0.14, 0.02, -0.09, -0.03],
  0, 1, [0.15, -0.12, 0.1, -0.17, 0.03, -0.18, -0.03, -0.15, -0.05, -0.08, -0.04, -0.01, 0.01, 0.05, 0.08, 0.06, 0.14, 0.03, 0.16, -0.04],
  0, 1, [0.06, -0.26, 0.04, -0.3, -0.08, -0.33, -0.13, -0.31, -0.14, -0.28, -0.12, -0.24, 0, -0.21, 0.05, -0.23],
  0, 1, [0.48, 0.13, 0.48, 0.08, 0.45, 0.06, 0.42, 0.06, 0.38, 0.1, 0.36, 0.15, 0.36, 0.2, 0.39, 0.22, 0.43, 0.21, 0.46, 0.18],
  0, 1, [0.33, -0.09, 0.42, -0.23, 0.48, -0.2, 0.39, -0.06],
  0, 1, [0.1, 0.4, 0.21, 0.32, 0.26, 0.36, 0.15, 0.45],
  0, 1, [-0.51, 0.21, -0.55, 0.05, -0.52, -0.13, -0.42, -0.26, -0.38, -0.24, -0.47, -0.12, -0.5, 0.04, -0.46, 0.2],
  0, 1, [-0.29, 0.13, -0.2, 0.06, -0.19, -0.04, -0.11, -0.03, -0.13, 0.09, -0.24, 0.18],
  0, 1, [0.09, 0.23, 0.1, 0.16, 0.03, 0.09, 0.09, 0.05, 0.18, 0.13, 0.18, 0.24],
  0, 1, [-0.23, -0.48, -0.14, -0.57, -0.09, -0.53, -0.19, -0.45],
  0, 3, [-0.23, 0.24, -0.12, 0.15, -0.08, 0.19, -0.19, 0.28],
  0, 3, [-0.01, 0.31, -0.05, 0.2, 0.01, 0.19, 0.05, 0.3],
  0, 3, [-0.11, -0.43, 0, -0.51, 0.04, -0.47, -0.07, -0.39],
  0, 3, [0.14, -0.33, 0.23, -0.38, 0.27, -0.34, 0.17, -0.29],
]);
const h05Bow = traced([
  0, 3, [0.21, -0.21, 0.11, -0.32, -0.04, -0.36, -0.2, -0.32, -0.29, -0.22, -0.29, -0.09, -0.2, 0.02, -0.04, 0.06, 0.11, 0.02, 0.21, -0.08],
  0, 2, [-0.39, 0.22, -0.28, 0.28, -0.07, 0.31, 0.01, 0.3, 0.16, 0.23, 0.35, 0.01, 0.4, -0.13, 0.39, -0.24, 0.34, -0.36, 0.22, -0.52, 0.27, -0.55, 0.42, -0.34, 0.46, -0.21, 0.43, -0.01, 0.34, 0.14, 0.15, 0.3, 0.07, 0.34, -0.11, 0.37, -0.3, 0.34, -0.43, 0.27],
  0, 2, [-0.42, 0.28, -0.39, -0.05, -0.33, -0.04, -0.36, 0.28],
  0, 2, [-0.4, 0, -0.34, -0.32, -0.28, -0.31, -0.34, 0.01],
  0, 2, [-0.36, -0.31, 0.26, -0.55, 0.28, -0.51, -0.33, -0.26],
  0, 2, [-0.4, -0.38, 0.38, 0.16, 0.34, 0.2, -0.43, -0.34],
  0, 2, [0.32, 0.28, 0.48, 0.27, 0.47, 0.12, 0.4, 0.12, 0.3, 0.21],
  0, 2, [-0.56, -0.4, -0.45, -0.37, -0.39, -0.31, -0.33, -0.35, -0.42, -0.45, -0.48, -0.49, -0.49, -0.43],
]);
const h05Beard = traced([
  0, 2, [-0.02, 0.35, -0.03, 0.1, 0.06, 0.09, 0.07, 0.34],
  0, 2, [0.02, 0.36, 0.01, 0.34, -0.02, 0.32, -0.08, 0.35, -0.09, 0.38, -0.08, 0.41, -0.01, 0.42],
  0, 2, [0.12, 0.37, 0.11, 0.34, 0.05, 0.33, 0.02, 0.35, 0.01, 0.38, 0.02, 0.41, 0.09, 0.42],
  0, 2, [-0.55, -0.15, -0.14, -0.15, -0.15, -0.08, -0.56, -0.07],
  0, 2, [-0.54, -0.08, -0.55, -0.11, -0.61, -0.12, -0.64, -0.1, -0.65, -0.07, -0.64, -0.04, -0.57, -0.03],
  0, 2, [-0.52, -0.15, -0.54, -0.18, -0.6, -0.19, -0.63, -0.17, -0.64, -0.14, -0.63, -0.11, -0.56, -0.1, -0.53, -0.12],
  0, 2, [0.19, -0.16, 0.73, -0.13, 0.71, -0.06, 0.18, -0.09],
  0, 2, [0.79, -0.05, 0.74, -0.09, 0.68, -0.06, 0.67, -0.03, 0.71, 0.01, 0.78, -0.02],
  0, 2, [0.8, -0.16, 0.78, -0.18, 0.72, -0.15, 0.71, -0.12, 0.75, -0.08, 0.79, -0.09, 0.8, -0.11],
  0, 2, [-0.07, -0.36, -0.04, -0.61, 0.05, -0.61, 0.01, -0.36],
  0, 2, [0.02, -0.66, 0.01, -0.68, -0.02, -0.7, -0.08, -0.67, -0.09, -0.64, -0.08, -0.62, -0.05, -0.6, -0.01, -0.61],
  0, 2, [0.15, -0.66, 0.14, -0.69, 0.07, -0.7, 0.04, -0.65, 0.05, -0.62, 0.11, -0.61, 0.14, -0.63],
  0, 2, [0.03, 0.17, 0.11, 0.15, 0.18, 0.11, 0.23, 0.06, 0.26, -0.05, 0.25, -0.1, 0.22, -0.15, 0.18, -0.19, 0.16, -0.24, 0.18, -0.42, 0.11, -0.43, 0.02, -0.42, -0.07, -0.43, -0.14, -0.42, -0.15, -0.28, -0.22, -0.07, -0.23, 0, -0.21, 0.07, -0.17, 0.13, -0.11, 0.16],
  0, 2, [-0.38, 0.11, -0.27, -0.03, -0.15, -0.09, -0.15, -0.19, -0.28, -0.15, -0.38, -0.04],
  0, 2, [0.41, 0.14, 0.34, 0.01, 0.24, -0.07, 0.28, -0.16, 0.41, -0.09, 0.47, 0.03],
  0, 3, [-0.15, -0.02, -0.04, -0.07, -0.02, -0.03, -0.13, 0.02],
  0, 3, [0.12, -0.06, 0.2, 0, 0.15, 0.04, 0.08, -0.02],
  0, 3, [-0.09, -0.29, 0.08, -0.29, 0.08, -0.25, -0.1, -0.25],
]);
const h05Yuumi = traced([
  0, 2, [-0.51, 0.03, -0.42, 0.06, -0.34, 0.21, -0.21, 0.24, -0.12, 0.15, 0.07, 0.13, 0.29, 0.22, 0.31, 0.02, 0.28, -0.14, 0.2, -0.31, 0.03, -0.42, -0.16, -0.47, -0.33, -0.39, -0.5, -0.41, -0.53, -0.33, -0.42, -0.21, -0.56, -0.04],
  0, 3, [0.26, -0.17, 0.38, -0.19, 0.45, -0.15, 0.48, -0.24, 0.45, -0.33, 0.33, -0.36, 0.23, -0.41, 0.13, -0.51, 0.08, -0.6, 0.47, -0.55, 0.23, -0.71, 0, -0.8, -0.21, -0.8, -0.37, -0.72, -0.22, -0.61, -0.34, -0.43, -0.13, -0.42, 0.1, -0.28],
  0, 4, [-0.14, -0.26, -0.18, -0.28, -0.29, -0.25, -0.31, -0.21, -0.3, -0.17, -0.19, -0.16, -0.14, -0.19, -0.12, -0.22],
  0, 4, [0.21, -0.21, 0.18, -0.24, 0.12, -0.27, 0.06, -0.26, 0.02, -0.24, 0.02, -0.2, 0.05, -0.17, 0.11, -0.14, 0.17, -0.14, 0.21, -0.17],
  0, 4, [-0.02, -0.33, -0.05, -0.34, -0.08, -0.32, -0.08, -0.29, -0.04, -0.27, -0.01, -0.29],
  0, 5, [-0.17, 0.1, -0.21, 0.08, -0.27, 0.08, -0.31, 0.11, -0.33, 0.15, -0.31, 0.18, -0.27, 0.21, -0.17, 0.18, -0.16, 0.14],
  0, 4, [-0.03, -0.54, -0.06, -0.56, -0.08, -0.54, -0.08, -0.51, -0.04, -0.49, -0.02, -0.51],
  0, 4, [-0.04, -0.71, -0.07, -0.73, -0.09, -0.71, -0.09, -0.68, -0.05, -0.66, -0.03, -0.68],
]);

/** A key with a picture on its top. Part 1 is the top face inside a narrow rim; `up` are outlines that stand `rise` above it. */
const h05Key = (art, { top = 0.7, soft = 0.07, dish = 0, h = 1.05, edge = 0.58, up, rise = 0.05, lid = h - dish - 0.05, more } = {}) => (x, y, z) => {
  begin();
  add(cap(x, y, z, top, soft, dish, h), 0);
  if (dist() > 0.14) return dist() - (up ? rise : 0);
  onKey(x, y, z, top, h, lid);
  if (face() === 0) {
    const u = across(), v = along();
    paint(rect(u, v, edge, edge, 0.12), 1);
    more?.(u, v, x, y, z);
    if (up) for (const [m, line] of up) raise(poly(u, v, line) + 0.01, rise, m, 0.07);
  }
  art(x, y, z);
  return dist();
};
const h05Is = (...places) => (name, at) => places.includes(at);

export const H05 = {
  // Laniaq: four bent strokes that shy away from each other, in pink and purple resin.
  first: h05Key(h05Bolt),
  shapes: {
    // The film title in four thin open letters.
    h05Dune: { map: h05Key(h05Dune), of: h05Is(1) },
    // A slime wearing a mortarboard, dark in glowing resin.
    h05Slime: { map: h05Key(h05Slime), of: h05Is(2) },
    // A white psi on a worn black panel.
    h05Psi: { map: h05Key(h05Psi, { edge: 0, more: (u, v, x, y, z) => paint(rect(u, v, 0.56, 0.56, 0.1) + 0.22 * (noise(x * 7, y * 7, z * 7, 5) - 0.42), 1) }), of: h05Is(3) },
    // A fox head.
    h05Fox: { map: h05Key(h05Fox), of: h05Is(4) },
    // The Esc key of the set: a crescent moon.
    h05Moon: { map: h05Key(h05Moon), of: h05Is(5) },
    // The pad of a games console, with its little screen.
    h05Pad: { map: h05Key(h05Pad), of: h05Is(6) },
    // A tall key with a slashed zero and a one.
    h05Eva: { map: h05Key(h05Eva, { top: 0.66, soft: 0.12, dish: 0.05, h: 1.25 }), of: h05Is(7) },
    // A black disc with a six-pointed red wheel.
    h05Wheel: { map: h05Key(h05Wheel), of: h05Is(8) },
    // Two rows of teeth, two small eyes and a scribbled spiral.
    h05Spiral: { map: h05Key(h05Scrawl, { up: h05Teeth }), step: 0.8, of: h05Is(9, 10) },
    // A halo over a small round creature, drawn in line.
    h05Tako: { map: h05Key(h05Tako), of: h05Is(11) },
    // Big teeth, red eyes and a square spiral.
    h05Spirit: { map: h05Key(h05Glyph, { up: h05Fangs }), step: 0.8, of: h05Is(12) },
    // A cream cat's head with a diamond and a needle.
    h05Diamond: { map: h05Key(h05Diamond), of: h05Is(13) },
    // A goose standing in clear resin, with an L on the front.
    h05Goose: { map: h05Key(h05Goose), of: h05Is(14) },
    // The word SENSI.
    h05Word: { map: h05Key(h05Word), of: h05Is(15) },
    // A slanted gold L in front of a basketball.
    h05Ball: { map: h05Key(h05Ball), of: h05Is(16) },
    // An angular beaked mask in gold line.
    h05Mask: { map: h05Key(h05Mask), of: h05Is(17) },
    // A white mask and grin.
    h05Grin: { map: h05Key(h05Grin), of: h05Is(18) },
    // A head with one blue and one pink pigtail.
    h05Tails: { map: h05Key(h05Tails), of: h05Is(19) },
    // A red triangle in a ring of blue lights.
    h05Core: { map: h05Key(h05Core), of: h05Is(20) },
    // A round shield with a star.
    h05Shield: { map: h05Key(h05Shield), of: h05Is(21) },
    // A ringed drop over a wide crescent.
    h05Druid: { map: h05Key(h05Druid), of: h05Is(22) },
    // A hooked M.
    h05Hook: { map: h05Key(h05Hook), of: h05Is(23) },
    // A sleeping cat's head, its paws over the edge, with Japanese letters below.
    h05Nap: { map: h05Key(h05Nap), of: h05Is(24) },
    // A sun hat with a flower.
    h05Hat: { map: h05Key(h05Hat), of: h05Is(25) },
    // A hairless cat's head.
    h05Sphynx: { map: h05Key(h05Sphynx), of: h05Is(26) },
    // A heart typed as <3.
    h05Three: { map: h05Key(h05Three), of: h05Is(27) },
    // A white duck.
    h05Duck: { map: h05Key(h05Duck), of: h05Is(28) },
    // Three black serif letters over pink blooms.
    h05Flr: { map: h05Key(h05Flr), of: h05Is(29) },
    // The sign of Elementalist Lux: a spire with two wings.
    h05Lux: { map: h05Key(h05Lux), of: h05Is(30) },
    // A signature over a grey print.
    h05Sign: { map: h05Key(h05Sign), of: h05Is(31) },
    // A green arrowhead on its side, wrapped over both edges.
    h05Loud: { map: h05Key(h05Loud), of: h05Is(32) },
    // The red sign of the Horde.
    h05Horde: { map: h05Key(h05Horde), of: h05Is(33) },
    // The golden lion of the Alliance.
    h05Lion: { map: h05Key(h05Lion), of: h05Is(34) },
    // Bow and arrow.
    h05Bow: { map: h05Key(h05Bow), of: h05Is(35) },
    // A skull with a crescent moustache on crossed bones.
    h05Beard: { map: h05Key(h05Beard), of: h05Is(36) },
    // A pink cat that turns lavender, floating in clear resin.
    h05Yuumi: { map: h05Key(h05Yuumi), of: h05Is(37) },
  },
};
