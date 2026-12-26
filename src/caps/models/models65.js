// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, pointEar, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models64.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- LazyCaps: Necronomicon -------------------------------------------------------------------------------
// The Book of the Dead: a thick cover of wrinkled skin with a howling face stretched over it, an ear near the
// back corner, and a clear hinge set into the black spine on the right.

const NECRO_MOUTH = [-0.84, -0.66, -0.78, -0.4, -0.58, -0.22, -0.32, -0.26, -0.08, -0.4, 0.14, -0.54, 0.3, -0.78, 0.1, -0.84, -0.04, -0.74, -0.18, -0.7, -0.32, -0.54, -0.46, -0.52, -0.56, -0.64, -0.7, -0.62];
/** The hollows of the face, tilted a little as on the cover: eyes, nostrils and the mouth. */
const necroHollows = (x, y) => min(
  disc((x + 0.5) * 0.96 - (y - 0.58) * 0.26, (y - 0.58) * 0.96 + (x + 0.5) * 0.26, 0.21, 0.13),
  disc((x - 0.12) * 0.9 - (y - 0.46) * 0.43, (y - 0.46) * 0.9 + (x - 0.12) * 0.43, 0.19, 0.13),
  line(x, y, -0.34, 0.24, -0.42, 0.08, 0.045), line(x, y, -0.2, 0.22, -0.17, 0.05, 0.045), poly(x, y, NECRO_MOUTH));

model('130e4a7b', 'LazyCaps', 'Necronomicon', 'body skin hole spine hinge', { skin: 'body', spine: 'hole' }, (x, y, z) => {
  begin();
  // The block of the book, then the cover that lies over it.
  add(box(x + 0.02, y, z - 0.4, 0.9, 0.92, 0.42, 0.06), 3);
  add(box(x + 0.04, y, z - 0.56, 0.98, 0.98, 0.4, 0.12), 0);
  if (z > 0.5 && dist() < 0.3) {
    const h = necroHollows(x, y);
    // Swollen skin round every hollow, a brow between the eyes, an ear at the back corner.
    melt(max(hypot(h - 0.07, z - 0.95) - 0.1, 0.8 - z), 0.12, 0);
    melt(limb(x, y, z, -0.22, 0.56, 0.98, -0.28, 0.14, 1.02, 0.08, 0.1), 0.1, 0);
    const e = disc((x - 0.62) * 0.9 + (y - 0.66) * 0.4, (y - 0.66) * 0.9 - (x - 0.62) * 0.4, 0.14, 0.24);
    melt(max(hypot(e, z - 0.96) - 0.065, 0.8 - z), 0.05, 0);
    if (dist() < 0.1) {
      // Wrinkles run out from between the eyes and from the mouth.
      const a = y > -0.1 ? atan2(y - 0.42, x + 0.2) : atan2(y + 0.6, x + 0.3), g = noise(x * 5, y * 5, z * 5, 4);
      const w = sin(a * 19 + 5 * g + 3 * hypot(x, y)), k = smooth(0.42, 0.06, abs(h - 0.06));
      swell(0.018 * w + 0.03 * (g - 0.5));
      if (z > 0.86 || h < 0.3) { if (x < 0.86 && (k * 0.8 + 0.42 * w + 0.9 * (g - 0.5) > 0.44 || abs(e) < 0.05)) paint(-1, 1); }
      else if (x < 0.8 && g + 0.16 * w > 0.64) paint(-1, 1);
    }
    carve(max(h, 0.76 - z), 0.03, 2);
  }
  if (x > 0.6) {
    // The cover stops short of the spine; in it the hinge, a long clear plate with a second step in the middle, windows and a black roll at the back.
    carve(box(x - 1.12, y, z - 0.3, 0.24, 1.3, 0.38, 0.02), 0.03, 3);
    add(box(x - 1.0, y + 0.06, z - 0.5, 0.15, 0.8, 0.1, 0.03), 4);
    add(box(x - 1.07, y + 0.04, z - 0.34, 0.13, 0.36, 0.14, 0.03), 4);
    add(limb(x, y, z, 1.02, 0.86, 0.5, 1.04, 0.9, 0.3, 0.12, 0.12), 3);
    if (dist() < 0.03) paint(z > 0.5 ? min(rect(y - 0.5, x - 1.05, 0.1, 0.06), rect(y - 0.04, x - 1.05, 0.12, 0.045), rect(y + 0.56, x - 1.05, 0.12, 0.06), max(abs(abs(y + 0.04) - 0.36) - 0.022, 0.9 - x)) : abs(z - 0.42) - 0.03, 3);
  }
  return dist();
}, { step: 0.5, defaults: { hole: '#17141a' } });

import { onKey as b7Key, traced as b7Traced } from '../art/faces.js';

// --- LazyCaps: DSA Blanks ---------------------------------------------------------------------------------
// The low DSA blank with straight sloping sides and a shallow round dish, poured in patches; the top is grained and sparkles.

const lazyDsaTop = (x, y, z) => max(rect(x, y - 0.03, 0.64, 0.64, 0.15), 0.7 - z);

// Two poured in patches: pink and lilac with a blue pool on top, and a jigsaw of light blue, red and yellow.
const b7DsaSwirl = [
  0, 2, [-0.28, 0.38, -0.05, 0.12, 0.17, -0.13, 0.28, -0.38, -0.06, -0.6, -0.32, -0.45, -0.31, -0.18, -0.3, 0.07],
  0, 3, [0.16, -0.14, 0.33, -0.16, 0.54, -0.26, 0.8, -0.47, 0.68, -0.57, 0.37, -0.49, 0.27, -0.35],
  0, 3, [-0.29, 0.38, -0.16, 0.58, -0.08, 0.56, -0.2, 0.35],
  1, 4, [-0.58, 0.73, -0.41, 0.83, -0.24, 0.74, -0.02, 0.82, 0.16, 0.62, 0.36, 0.6, 0.57, 0.59, 0.55, 0.94, 0.53, 1.13, 0.17, 1.07, -0.2, 1.06, -0.55, 1.06],
  1, 3, [0.04, 0.96, 0.02, 1.07, -0.03, 1.09, -0.07, 1.04, -0.09, 0.91, -0.07, 0.79, -0.02, 0.75, 0.03, 0.83],
  1, 5, [0.55, 0.62, 0.65, 0.53, 0.65, 1.06, 0.55, 1.07],
  4, 4, [-0.64, 1.06, -0.54, 0.9, -0.25, 0.84, -0.07, 1.05, 0.22, 0.64, 0.48, 0.79, 0.51, 0.98, 0.58, 1.01, 0.23, 1.11],
  4, 3, [0.17, 0.57, 0.38, 0.65, 0.44, 0.84, 0.23, 0.97, -0.03, 0.98, -0.08, 0.82],
  4, 2, [0.12, 1.07, 0.07, 1.02, 0.06, 0.92, 0.08, 0.84, 0.13, 0.82, 0.18, 0.88, 0.19, 0.98, 0.16, 1.05],
  4, 5, [-0.63, 0.55, -0.53, 0.73, -0.62, 1.03],
  3, 4, [0.58, 0.73, 0.41, 0.83, 0.24, 0.74, 0.02, 0.82, -0.16, 0.62, -0.36, 0.6, -0.57, 0.59, -0.55, 0.94, -0.53, 1.13, -0.17, 1.07, 0.2, 1.06, 0.55, 1.06],
  3, 3, [-0.04, 0.96, -0.02, 1.07, 0.03, 1.09, 0.07, 1.04, 0.09, 0.91, 0.07, 0.79, 0.02, 0.75, -0.03, 0.83],
  3, 5, [-0.55, 0.62, -0.65, 0.53, -0.65, 1.06, -0.55, 1.07],
  2, 4, [0.64, 1.06, 0.54, 0.9, 0.25, 0.84, 0.07, 1.05, -0.22, 0.64, -0.48, 0.79, -0.51, 0.98, -0.58, 1.01, -0.23, 1.11],
  2, 3, [-0.17, 0.57, -0.38, 0.65, -0.44, 0.84, -0.23, 0.97, 0.03, 0.98, 0.08, 0.82],
  2, 2, [-0.12, 1.07, -0.07, 1.02, -0.06, 0.92, -0.08, 0.84, -0.13, 0.82, -0.18, 0.88, -0.19, 0.98, -0.16, 1.05],
  2, 5, [0.63, 0.55, 0.53, 0.73, 0.62, 1.03],
];
const b7DsaPatch = [
  0, 3, [0.33, 0.45, 0.75, 0.43, 0.73, -0.04, 0.32, -0.02],
  0, 2, [0.32, -0.03, 0.65, -0.03, 0.65, -0.59, 0.5, -0.64, 0.29, -0.23],
  0, 2, [-0.15, 0.53, 0.33, 0.33, 0.33, 0, 0.29, -0.2, -0.06, -0.27, -0.26, -0.15, -0.3, 0.11, -0.24, 0.41],
  0, 4, [-0.35, 0.11, -0.26, -0.16, -0.06, -0.27, 0.29, -0.21, 0.09, -0.53, -0.25, -0.29, -0.53, -0.31, -0.56, -0.6, -0.8, -0.56, -0.8, -0.28, -0.69, -0.08],
  0, 2, [-0.53, -0.32, -0.25, -0.3, 0.09, -0.54, 0.07, -0.68, -0.52, -0.68],
  0, 3, [0.29, -0.27, 0.5, -0.64, 0.53, -0.76, 0.09, -0.76, 0.09, -0.54],
  1, 3, [0.08, -0.15, 0.53, -0.15, 0.49, 0.74, 0.09, 0.74],
  1, 3, [-0.71, 0.82, -0.62, 0.82, -0.55, 1.12, -0.64, 1.12],
  1, 4, [0.12, 0.63, 0.09, 0.73, 0.05, 0.74, 0.02, 0.66, 0.02, 0.52, 0.04, 0.41, 0.08, 0.4, 0.11, 0.49],
  2, 6, [-0.66, 0, -0.04, -0.05, 0.13, 0.46, 0.58, 0.59, 0.63, 1.15, -0.64, 1.15],
  2, 4, [0.02, -0.05, 0.59, -0.1, 0.48, 0.52, 0.21, 0.67],
  3, 6, [0.67, -0.04, -0.39, -0.04, -0.26, 1.14, 0.64, 1.14],
  3, 4, [-0.23, 0.86, -0.2, 0.78, -0.15, 0.75, -0.09, 0.78, -0.06, 0.86, -0.06, 0.95, -0.09, 1.01, -0.14, 1.04, -0.19, 1.02, -0.22, 0.95],
  3, 4, [-0.37, 0.88, -0.56, 0.61, -0.75, 0.61, -0.62, 1.14, -0.39, 1.14],
  4, 4, [0.71, 0.28, 0.52, 1.12, 0.18, 1.05, 0.24, 0.74],
  4, 3, [0.47, -0.06, 0.3, 0.74, 0.19, 0.82, -0.03, 0.45, -0.03, -0.07],
];
const b7Dsa = (list, rough) => {
  const pour = list && b7Traced(list);
  return (x, y, z) => {
    begin();
    add(cap(x, y, z, 0.7, 0.07, 0, 0.88), 0);
    carve(ball(x, y - 0.03, z - 3.18, 2.42), 0.05, 0);
    paint(lazyDsaTop(x, y, z), 1);
    if (list && dist() < 0.05) { b7Key(x, y, z, 0.7, 0.88, 0.74); pour(x, y, z, rough); }
    return dist();
  };
};

model('2329817c', 'LazyCaps', 'DSA Blanks', 'body top patcha patchb patchc patchd patche', { top: 'body', patcha: 'top', patchb: 'top', patchc: 'top', patchd: 'top', patche: 'body' }, b7Dsa(), { step: 0.8, shapes: {
  swirl: { map: b7Dsa(b7DsaSwirl, 0.16), of: (name, at) => at === 3 },
  patch: { map: b7Dsa(b7DsaPatch, 0.08), of: (name, at) => at === 5 },
} });

// --- LazyCaps: SA Blanks ----------------------------------------------------------------------------------
// The tall SA blank: sides that bow outwards, a front leaning well back and a deep round dish.

model('889221da', 'LazyCaps', 'SA Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  const t = clamp(z / 1.34), q = t - 0.4 * t * (1 - t), w = y - 0.05 * t;
  const a = abs(x) - 1 + 0.38 * q + 0.14, b = abs(w) - 1 + 0.36 * q + 0.14;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - 0.14) * 0.94;
  add(smax(smax(side, z - 1.34 + 0.13 * (1 - min(1, hypot(x, w) / 0.68) ** 2), 0.09), -z, 0.04), 0);
  paint(max(rect(x, w, 0.5, 0.52, 0.18), 1.1 - z), 1);
  return dist();
}, { step: 0.7 });

// --- M1K ART: Jilt ----------------------------------------------------------------------------------------
// A girl in a fat white bear suit: a small face with heart eyes and yellow curls in a frilled window, a bow
// tie, two buttons, four paws turned pads out, little wings on the flanks and a tiny top hat between the ears.

/** A heart s high, middle at 0. */
const jiltHeart = (u, w, s) => {
  const a = abs(u) / s, b = w / s + 0.55, m = 0.5 * max(a + b, 0);
  return s * (a + b > 1 ? hypot(a - 0.25, b - 0.75) - 0.3536 : sqrt(min(a * a + (b - 1) ** 2, (a - m) ** 2 + (b - m) ** 2)) * sign(a - b));
};

model('aead898', 'M1K ART', 'Jilt', 'body rim hair face eye tongue bow button pad hat band wing', { rim: 'body', wing: 'body', tongue: 'pad' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.5, 1.4, 0.32, 0.36), rect(x, y, 1, 1, 0.42), 0.12), 0);
  if (dist() > 0.6) return dist() - 0.42;
  if (v > 0.6) {
    melt(egg(ax - 0.75, v - 0.92, n - 0.1, 0.27, 0.26, 0.18), 0.06, 0);
    carve(max(disc(ax - 0.74, v - 0.93, 0.15, 0.14), 0.22 - n), 0.05, 5);
    // Hat, tipped to the left and back.
    const p = (x + 0.2) * 0.97 + (v - 1.0) * 0.24, q = (v - 1.0) * 0.97 - (x + 0.2) * 0.24, r = hypot(p, n - 0.16);
    add(smax(r - 0.27, abs(q) - 0.035, 0.03), 9);
    add(smax(r - 0.16 - 0.16 * max(q, 0), abs(q - 0.17) - 0.17, 0.04), q < 0.15 ? 10 : 9);
  }
  if (ax > 0.7) {
    // Wings: a leaf with its tip up and back.
    add(limb(ax, y, z, 0.92, 0.2, 0.7, 1.04, 0.5, 0.96, 0.14, 0.05), 11);
    // Upper paws, low on the flank, with three beans along the edge.
    melt(egg(ax - 0.88, v + 0.1, n - 0.12, 0.24, 0.24, 0.2), 0.12, 0);
  }
  if (n > 0) {
    add(ball(ax - 0.74, v + 0.17, n - 0.34, 0.085), 8);
    add(ball(ax - 0.9, v + 0.05, n - 0.26, 0.09), 8);
    add(ball(ax - 1.03, v - 0.02, n - 0.12, 0.085), 8);
    const V = v - 0.3, e = disc(x, V, 0.8, 0.56);
    // The window with its frill.
    if (v > -0.55) {
      melt(hypot(e - 0.02, n - 0.32) - 0.08 - 0.016 * sin(atan2(V, x) * 24), 0.05, 1);
      carve(max(e + 0.05, 0.22 - n), 0.03, 2);
      add(smax(egg(x, V - 0.02, n + 0.1, 0.9, 0.9, 0.61), e + 0.02, 0.06), 3);
      // Curls: a roll on the forehead, locks down the sides, a snail at the end of each.
      add(limb(ax, V, n, 0.16, 0.44, 0.34, 0.5, 0.3, 0.34, 0.13, 0.15), 2);
      add(limb(ax, V, n, 0.64, 0.2, 0.32, 0.68, -0.06, 0.32, 0.14, 0.12), 2);
      add(egg(ax - 0.56, V + 0.24, n - 0.38, 0.17, 0.17, 0.14), 2);
      if (material() === 2 && V < -0.08) sink(abs(hypot(ax - 0.56, V + 0.24) - 0.085) - 0.016, 0.035, 2, 0.02);
      add(egg(x, V - 0.38, n - 0.42, 0.18, 0.17, 0.14), 2);
      if (material() === 2 && ax < 0.16) sink(abs(hypot(x, V - 0.38) - 0.09) - 0.016, 0.035, 2, 0.02);
      // Face.
      add(smax(jiltHeart(ax - 0.31, V - 0.08, 0.37), abs(n - 0.52) - 0.09, 0.07), 4);
      add(ball(x, V + 0.08, n - 0.54, 0.06), 8);
      const s = max(disc(x, V + 0.17, 0.21, 0.25), V + 0.17 - 0.04 * smooth(0, 0.18, ax));
      add(smax(s, abs(n - 0.47) - 0.06, 0.02), 10);
      add(egg(x, V + 0.34, n - 0.5, 0.13, 0.09, 0.06), 5);
    }
    if (v < 0.2) {
      // Bow tie and buttons.
      add(smax(max(ax - 0.39, abs(v + 0.31) - 0.06 - 0.3 * ax), abs(n - 0.4) - 0.12, 0.08), 6);
      add(egg(x, v + 0.31, n - 0.5, 0.11, 0.12, 0.08), 5);
      add(egg(x, v + 0.6, n - 0.33, 0.085, 0.085, 0.07), 7);
      add(egg(x, v + 0.84, n - 0.31, 0.085, 0.085, 0.07), 7);
      // Lower paws.
      melt(egg(ax - 0.66, v + 0.66, n - 0.3, 0.26, 0.29, 0.18), 0.06, 0);
      add(egg(ax - 0.66, v + 0.74, n - 0.45, 0.15, 0.15, 0.07), 8);
      add(ball(ax - 0.46, v + 0.55, n - 0.43, 0.065), 8);
      add(ball(ax - 0.65, v + 0.46, n - 0.44, 0.07), 8);
      add(ball(ax - 0.84, v + 0.53, n - 0.36, 0.065), 8);
    }
  }
  return dist();
}, { step: 0.65 });

// --- M1K ART: Perttie -------------------------------------------------------------------------------------
// The shouting girl in a brown bear hood: the bear's muzzle hangs over her fringe, buttons for its eyes, ears behind.
// Heart eyes, a wide open mouth, thick yellow locks that end in snails, both hands up, a pink dress with frill and bow.

/** An open hand, r big, fingers up; the thumb points to -u. */
const perttieHand = (u, w, q, r, m) => {
  add(egg(u, w, q, r * 0.74, r * 0.72, r * 0.46), m);
  const i = clamp(round(u / (r * 0.4) + 1), 0, 2), o = (i - 1) * r * 0.42;
  melt(limb(u, w, q, o * 0.9, r * 0.3, 0, o * 1.4, r * (i === 1 ? 1.22 : 1.08), r * 0.1, r * 0.23, r * 0.2), r * 0.14, m);
  melt(limb(u, w, q, -r * 0.4, -r * 0.1, r * 0.1, -r * 0.98, r * 0.4, r * 0.16, r * 0.24, r * 0.2), r * 0.14, m);
};

model('b4dcdb8c', 'M1K ART', 'Perttie', 'body face hair eye mouth muzzle nose button cross dress bow wing', { cross: 'face', wing: 'face', muzzle: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.88, 0.2, 0, 0.46), 9);
  add(smax(smax(wedge(x, y, z, 0.94, 0.5, 1.42, 0.24, 0.4), rect(x, y - 0.04, 0.98, 0.96, 0.46), 0.12), 0.26 - z - 0.14 * y, 0.16), 0);
  if (dist() > 0.9) return dist() - 0.5;
  if (z > 1) { melt(egg(ax - 0.77, v - 0.95, n - 0.1, 0.26, 0.26, 0.17), 0.05, 0); carve(max(disc(ax - 0.76, v - 0.95, 0.15, 0.15), 0.2 - n), 0.05, 0); }
  if (ax > 0.7) {
    // Small wings behind the arms.
    add(tube(ax, y, z, [0.93, -0.1, 0.3, 0.12, 1.0, 0.22, 0.48, 0.15, 1.03, 0.52, 0.78, 0.05]), 11);
  }
  if (n > -0.1) {
    const V = v + 0.2;
    // Hair: a thick arch of locks, then the snails beside the cheeks.
    const e = disc(x, V, 0.78, 0.66), a = atan2(V + 0.1, ax);
    if (V > -0.14) melt(hypot(e, (n - 0.26) * 0.9) - 0.2 - 0.034 * sin(a * 18), 0.03, 2);
    add(egg(ax - 0.8, V + 0.18, n - 0.28, 0.22, 0.27, 0.22), 2);
    if (material() === 2 && V < 0.08) { const r = hypot(ax - 0.8, V + 0.17); sink(abs(r - 0.1 - 0.012 * atan2(V + 0.17, ax - 0.8)) - 0.016, 0.04, 2, 0.02); }
    // Face, broad in the cheeks.
    add(smax(egg(x, V, n + 0.1, 0.96, 1.0, 0.68), disc(x, V, 0.74, 0.62), 0.24), 1);
    melt(egg(ax - 0.34, V + 0.24, n - 0.32, 0.32, 0.26, 0.24), 0.12, 1);
    add(smax(jiltHeart((ax - 0.33) * 0.98 - (V - 0.2) * 0.1, V - 0.2, 0.42), abs(n - 0.54) - 0.08, 0.07), 3);
    add(ball(x, V - 0.14, n - 0.57, 0.055), 5);
    melt(hypot(disc(x, V + 0.12, 0.17, 0.17), n - 0.54) - 0.05, 0.08, 1);
    carve(egg(x, V + 0.12, n - 0.68, 0.14, 0.15, 0.24), 0.04, 4);
    // The muzzle over the fringe, and button eyes.
    add(egg(x, v - 0.72, n - 0.36, 0.34, 0.25, 0.28), 5);
    if (material() === 5) sink(min(line(ax, v, 0, 0.76, 0, 0.64, 0.016), line(ax, v, 0, 0.64, 0.13, 0.57, 0.016)), 0.04, 4, 0.02);
    add(egg(x, v - 0.88, n - 0.56, 0.15, 0.09, 0.1), 6);
    const b = hypot(ax - 0.56, v - 0.76);
    add(smax(b - 0.21, abs(n - 0.24) - 0.1, 0.04), 7);
    if (material() === 7 && n > 0.28) { sink(b - 0.14, 0.03, 7, 0.02); paint(min(line(ax - 0.56, v - 0.76, -0.07, -0.07, 0.07, 0.07, 0.028), line(ax - 0.56, v - 0.76, -0.07, 0.07, 0.07, -0.07, 0.028)), 8); }
  }
  if (y < 0) {
    // Frill, bow and sleeves; the hands lean on the hem of the hood.
    const f = z - 0.36, k = every(x, 5, 0.18);
    if (ax < 0.5) add(egg(k, y + 0.98, f, 0.1, 0.12, 0.09), 9);
    add(min(egg(ax - 0.16, y + 1.02, z - 0.23, 0.15, 0.07, 0.065), limb(ax, y, z, 0.03, -1.02, 0.2, 0.13, -1.05, 0.07, 0.045)), 10);
    add(limb(ax, y, z, 0.92, -0.5, 0.3, 0.72, -0.9, 0.36, 0.2, 0.17), 9);
    perttieHand(ax - 0.68, (y + 0.98) * 0.4 + (z - 0.48) * 0.92, (z - 0.48) * 0.4 - (y + 0.98) * 0.92, 0.25, 1);
  }
  return dist();
}, { step: 0.6 });

// --- M1K ART: Yuni ----------------------------------------------------------------------------------------
// One sleepy girl, three costumes: a white unicorn hood with a purple fringe over one eye; the monk Sanzou with a
// tall gilt crown on the white hood and black beads; a soldier in a green sun helmet with a checked scarf.

/** The white hood both animals share, with small ears and a window for the face. */
const yuniHood = (x, y, z, ax, v, n) => {
  add(smax(wedge(x, y, z, 0.92, 0.44, 1.38, 0.3, 0.32), rect(x, y, 0.98, 0.98, 0.4), 0.1), 0);
  if (z > 0.9) pointEar(ax, y, z, 0.76, 0.46, 1.3, 0.24, 0.35, 0.2, 0, 5);
};
/** Shut eyes: a lash that sags in the middle. */
const yuniLash = (u, w, r) => max(abs(hypot(u, w - r) - r) - 0.03, w - 0.1);

const yuniUnicorn = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  yuniHood(x, y, z, ax, v, n);
  if (dist() > 0.9) return dist() - 0.5;
  if (z > 0.9) {
    // Horn, with a heap of colored curls behind it.
    const t = clamp((z - 1.3) / 0.42);
    add((hypot(x, y - 0.2 - 0.1 * t) - 0.17 + 0.12 * t) * 0.9 + 0.012 * sin(z * 50) + max(0, z - 1.72), 7);
    const p = every(x, 4, 0.2);
    add(egg(p, y - 0.48, z - 1.36, 0.13, 0.17, 0.15), 9);
    add(egg(every(x, 3, 0.2), y - 0.74, z - 1.36, 0.13, 0.16, 0.13), 9);
  }
  if (n > 0) {
    // A window low on the face, the hood rolled round it.
    const V = v + 0.24, e = disc(x, V, 0.7, 0.48);
    melt(hypot(e - 0.02, n - 0.32) - 0.09, 0.1, 0);
    carve(max(e + 0.05, 0.16 - n), 0.04, 0);
    add(smax(egg(x, V - 0.05, n + 0.1, 0.86, 0.9, 0.55), e + 0.04, 0.08), 1);
    // The unicorn's eyes, wide apart, and its broad muzzle.
    add(egg(ax - 0.74, v - 0.42, n - 0.27, 0.15, 0.19, 0.1), 0);
    add(egg(ax - 0.75, v - 0.42, n - 0.35, 0.09, 0.13, 0.06), 3);
    add(egg(x, v - 0.4, n - 0.36, 0.42, 0.19, 0.26), 6);
    carve(egg(ax - 0.15, v - 0.46, n - 0.62, 0.05, 0.035, 0.08), 0.02, 4);
    // The fringe: one great swoop to the right, a short one to the left.
    const g = tube(x, v, n, [0.0, 0.26, 0.4, 0.15, 0.22, 0.08, 0.48, 0.24, 0.46, -0.16, 0.42, 0.25, 0.68, -0.36, 0.34, 0.12, 0.86, -0.36, 0.3, 0.03]);
    const l = tube(x, v, n, [0.02, 0.22, 0.44, 0.13, -0.26, 0.15, 0.44, 0.16, -0.54, 0.05, 0.37, 0.12, -0.8, 0.02, 0.3, 0.03]);
    const f = min(g, l);
    if (f < 0.1) add(f - 0.02 * sin(g < l ? 24 * (v + x * 0.75) : 26 * (v - x * 0.2)), 2); else add(f, 2);
    if (x < 0) {
      raise(yuniLash(x + 0.3, v + 0.26, 0.15), 0.03, 3, 0.02);
      raise(jiltHeart(x + 0.4, v + 0.44, 0.16), 0.03, 4, 0.02);
    }
    raise(disc(x + 0.04, v + 0.54, 0.05, 0.04), 0.02, 4, 0.02);
  }
  if (v < -0.3) perttieHand(ax - 0.62, v + 0.86, n - 0.4, 0.21, 8);
  return dist();
};

const YUNI_CROWN = [0, 0.8, 0.12, 0.7, 0.19, 0.5, 0.25, 0.56, 0.37, 0.67, 0.48, 0.55, 0.53, 0.38, 0.62, 0.46, 0.74, 0.38, 0.8, 0.2, 0.8, 0.04, -0.1, -0.02, -0.1, 0.8];

const yuniMonk = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  yuniHood(x, y, z, ax, v, n);
  if (dist() > 0.9) return dist() - 0.5;
  if (dist() < 0.05) { paint(z - 0.42 - 0.1 * y, 11); if (material() === 11 && abs(sin(9 * (z * 1.2 + ax * 0.5 + y * 0.5))) > 0.86) paint(-1, 7); }
  if (n > -0.1 && v > 0.6) {
    // The horse's muzzle and eyes above the crown, black forelock.
    add(egg(x, v - 0.92, n - 0.3, 0.36, 0.17, 0.2), 6);
    add(egg(ax - 0.62, v - 0.84, n - 0.18, 0.1, 0.12, 0.1), 3);
    add(egg(ax - 0.27, v - 0.72, n - 0.38, 0.13, 0.13, 0.12), 10);
  }
  if (n > 0) {
    const V = v + 0.26;
    carve(max(disc(x, V, 0.7, 0.46), 0.18 - n), 0.05, 0);
    add(smax(egg(x, V - 0.05, n + 0.1, 0.86, 0.9, 0.57), disc(x, V, 0.66, 0.47), 0.1), 1);
    // White cloth hanging down either side of the face.
    add(limb(ax, v, n, 0.62, 0.1, 0.34, 0.66, -0.46, 0.34, 0.11, 0.12), 0);
    // Crown: five points, each a gilt arch round a pink stone.
    const c = poly(ax, v, YUNI_CROWN), D = abs(n - 0.42 + 0.22 * x * x) - 0.12;
    add(smax(c, D, 0.05), 9);
    if (material() === 9 && dist() < 0.04) {
      const s = min(disc(ax, v - 0.42, 0.1, 0.26), disc(ax - 0.37, v - 0.4, 0.07, 0.17), disc(ax - 0.66, v - 0.3, 0.05, 0.1));
      raise(v > 0.16 ? abs(s) - 0.024 : min(abs(v - 0.15) - 0.02, abs(v - 0.08 - 0.03 * sin(x * 24)) - 0.02), 0.025, 7, 0.02);
      if (v > 0.18) paint(s + 0.02, 4);
    }
    raise(yuniLash(ax - 0.3, v + 0.16, 0.16), 0.03, 3, 0.02);
    raise(disc(x, v + 0.42, 0.05, 0.045), 0.02, 4, 0.02);
    // A string of black beads, big tassels of it at the shoulders.
    const a = clamp(round(atan2(x, -(v - 0.3)) / 0.17), -4, 4) * 0.17;
    add(ball(x - 0.96 * sin(a), v - 0.3 + 0.96 * cos(a), n - 0.4, 0.1), 10);
    add(egg(ax - 0.84, v + 0.42, n - 0.24, 0.18, 0.17, 0.2), 10);
  }
  if (v < -0.2) perttieHand(ax - 0.72, v + 0.8, n - 0.42, 0.22, 8);
  return dist();
};

const yuniSoldier = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.3, 1.2, 0.1, 0.2), rect(x, y, 0.96, 0.96, 0.36), 0.1), 0);
  if (dist() > 1.1) return dist() - 0.8;
  if (dist() < 0.05) paint(max(z - 0.24, 0.08 - z), 11);
  // Long black hair down both sides.
  if (v < 0.5) add(tube(ax, v, n, [0.78, 0.2, 0.1, 0.24, 0.9, -0.16, 0.06, 0.22, 0.96, -0.5, 0.02, 0.1]), 2);
  if (n > -0.1) {
    add(smax(egg(x, v - 0.1, n + 0.1, 0.9, 1.0, 0.68), disc(x, v + 0.02, 0.7, 0.5), 0.12), 1);
    add(tube(x, v, n, [0.0, 0.32, 0.5, 0.1, 0.28, 0.16, 0.5, 0.2, 0.52, -0.06, 0.4, 0.22, 0.72, -0.34, 0.26, 0.08]), 2);
    add(tube(x, v, n, [0.0, 0.34, 0.5, 0.09, -0.36, 0.28, 0.48, 0.09, -0.68, 0.06, 0.32, 0.08]), 2);
  }
  if (material() === 2 && dist() < 0.05) swell(0.012 * sin(40 * (x - 0.4 * v)));
  // Helmet, tipped back with the face: a dome, a dark band with a badge and a belt of cartridges, a brim over the eyes.
  if (v > 0) {
    const q = v - 0.4 + 0.12 * x * x + 0.05 * n, h = n - 0.02;
    add(smax(egg(x, v - 0.3, h, 0.93, 0.84, 0.66), 0.38 - v - 0.12 * x * x, 0.04), 0);
    if (material() === 0 && dist() < 0.06 && q > 0.1 && q < 0.38) { paint(-1, q > 0.14 && q < 0.34 ? 9 : 0); swell(0.025); }
    melt(smax(disc(x, h, 1.06, 0.82), abs(q) - 0.045, 0.05), 0.04, 0);
    const w = v - 0.66, s = hypot(x, w);
    add(smax(s - 0.18, abs(n - 0.62) - 0.09, 0.03), 7);
    if (material() === 7 && n > 0.66) { paint(s - 0.14, 4); const t = atan2(x, w), k = t - 1.2566 * round(t / 1.2566); paint(s - 0.055 - 0.08 * max(0, 1 - abs(k) * 2), 7); }
    if (x > 0.4) { const X = 0.55 + 0.11 * clamp(round((x - 0.55) / 0.11), 0, 3), H = 0.05 + 0.66 * sqrt(max(0, 0.92 - X * X * 1.156)); add(limb(x, v, n, X, 0.46 - 0.1 * X, H, X, 0.72 - 0.1 * X, H - 0.05, 0.044, 0.032), 7); }
  }
  if (n > -0.3) {
    if (x < 0.1) raise(yuniLash(x + 0.26, v - 0.02, 0.17), 0.03, 3, 0.02);
    raise(disc(x - 0.02, v + 0.26, 0.055, 0.045), 0.02, 4, 0.02);
    // Scarf, wound once and knotted.
    add(limb(ax, v, n, 0, -0.5, 0.44, 0.52, -0.38, 0.32, 0.13, 0.13), 10);
    add(egg(x, v + 0.66, n - 0.46, 0.15, 0.13, 0.12), 10);
    add(limb(ax, v, n, 0.05, -0.74, 0.42, 0.13, -0.9, 0.36, 0.08, 0.09), 10);
    // Sleeves and fists.
    add(limb(ax, v, n, 0.9, -0.66, 0.06, 0.68, -0.7, 0.3, 0.23, 0.21), 0);
    add(egg(ax - 0.56, v + 0.6, n - 0.44, 0.18, 0.2, 0.16), 8);
    if (ax < 0.6) melt(limb(ax, every(v + 0.6, 4, 0.09), n, 0.4, 0, 0.52, 0.54, 0, 0.59, 0.046), 0.02, 8);
  }
  return dist();
};

model('c4a74a6', 'M1K ART', 'Yuni', 'body face hair lash lip ear snout horn hand crown bead robe', { hand: 'body', robe: 'body', crown: 'body', bead: 'hair', snout: 'body', ear: 'snout', lip: 'snout' }, yuniUnicorn, {
  step: 0.6, shapes: {
    monk: { map: yuniMonk, of: (name) => name === 'Sanzou' },
    soldier: { map: yuniSoldier, of: (name) => name === 'BodoiCuHo' },
  },
});

// --- NibbNubb Keycaps: Catly ------------------------------------------------------------------------------
// A square kitten: the whole key is the head, ears on the back corners, a white blaze and chin under a dark mask, round blue
// eyes, and two fat paws held up in front with every pad showing.

model('dbf1d31e', 'NibbNubb Keycaps', 'Catly', 'body white ear eye pupil shine nose pad', { white: 'body', pad: 'nose', ear: 'pad' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.24, 0.26, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Ears: broad triangles on the corners, tips outwards.
  if (v > 0.3) {
    const e = poly(ax, v, [0.4, 0.68, 0.9, 1.02, 0.96, 0.98, 0.98, 0.5, 0.6, 0.44]) - 0.06;
    melt(smax(e, abs(n - 0.12) - 0.13, 0.08), 0.08, 0);
    paint(max(poly(ax, v, [0.5, 0.7, 0.9, 0.95, 0.93, 0.56, 0.72, 0.46]), 0.14 - n), 2);
  }
  if (n > 0) {
    // Muzzle: two puffs and a chin.
    melt(egg(x, v + 0.12, n - 0.26, 0.26, 0.34, 0.2), 0.12, 0);
    melt(egg(ax - 0.17, v + 0.3, n - 0.35, 0.24, 0.18, 0.2), 0.04, 0);
    melt(egg(x, v + 0.46, n - 0.28, 0.17, 0.1, 0.14), 0.05, 0);
  }
  // White: a blaze that widens to the cheeks, and everything below the mask.
  if (n > 0.05) paint(min(ax - 0.1 - 0.42 * max(0, 0.18 - v) - 0.06 * smooth(0.44, 0.2, v) + 1.2 * max(0, v - 0.36), v + 0.24 - 0.34 * max(0, ax - 0.66)), 1);
  else paint(z - 0.62, 1);
  if (n > 0) {
    carve(egg(ax - 0.47, v - 0.16, n - 0.42, 0.24, 0.24, 0.16), 0.05, 4);
    add(ball(ax - 0.47, v - 0.16, n - 0.18, 0.215), 3);
    if (material() === 3) { const d = hypot(ax - 0.47, v - 0.16); paint(d - 0.135, 4); paint(hypot(x - (x > 0 ? 0.51 : -0.43), v - 0.24) - 0.05, 5); }
    add(smax(poly(ax, v, [-0.1, 0.05, 0.13, 0.05, 0.13, 0, 0.03, -0.14, -0.1, -0.14]) - 0.03, abs(n - 0.44) - 0.08, 0.05), 6);
    // Paws.
    add(egg(ax - 0.62, v + 0.68, n - 0.34, 0.37, 0.36, 0.2), 1);
    const p = ax - 0.6, q = v + 0.68;
    add(egg(p, q + 0.12, n - 0.51, 0.19, 0.17, 0.08), 7);
    add(egg(p + 0.29, q + 0.01, n - 0.46, 0.1, 0.12, 0.07), 7);
    add(egg(p + 0.12, q - 0.2, n - 0.49, 0.11, 0.12, 0.07), 7);
    add(egg(p - 0.14, q - 0.19, n - 0.48, 0.11, 0.12, 0.07), 7);
    add(egg(p - 0.3, q + 0.01, n - 0.43, 0.095, 0.12, 0.07), 7);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#15141a', shine: '#f4f4f6' } });

// --- NibbNubb Keycaps: Juice Pack -------------------------------------------------------------------------
// A purple key with a green battery pack lying slantwise across it, dressed as an old hand-held game with a cross and
// buttons, and green rings like bubbles set into the top round it.

const JUICE_BUBBLES = [-0.32, 0.54, 0.17, -0.57, 0.14, 0.12, 0.44, -0.18, 0.145, 0.1, -0.48, 0.11, 0.48, -0.56, 0.085];

model('446b62fb', 'NibbNubb Keycaps', 'Juice Pack', 'body ring pack ink juice', { juice: 'ring' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.045, 0, 1.0), 0);
  if (z < 0.85) return dist();
  let b = 9;
  for (let i = 0; i < 15; i += 3) b = min(b, abs(hypot(x - JUICE_BUBBLES[i], y - JUICE_BUBBLES[i + 1]) - JUICE_BUBBLES[i + 2]) - 0.036);
  raise(b, 0.02, 1, 0.02);
  // t runs up the pack from its round end, s across it.
  const p = x + 0.6, q = y + 0.58, t = p * 0.63 + q * 0.777, s = p * 0.777 - q * 0.63, as = abs(s);
  const tank = max(rect(s, t - 0.5, 0.215, 0.62, 0.13), t - 1.06), head = rect(s, t - 1.42, 0.24, 0.15, 0.05), neck = rect(s, t - 1.16, 0.19, 0.12, 0.02);
  const d = min(tank, head, neck);
  add(slab(d - 0.05, z, 0.9, 1.1, 0.03), 3);
  add(slab(d, z, 0.95, 1.15, 0.03), 2);
  if (material() === 2 && z > 1.08) {
    if (t < 1.06) {
      if (t > 0.08) paint(tank + 0.025, t > 0.12 ? 4 : 3);
      paint(max(as - 0.055, abs(t - 0.52) - 0.16), 3);
      paint(max(as - 0.16, abs(t - 0.52) - 0.055), 3);
      if (t > 0.8) { paint(max(0.86 + 0.04 * sin(s * 22) - t, as - 0.19), 3); paint(min(hypot(s + 0.08, t - 0.98) - 0.05, hypot(s - 0.09, t - 0.93) - 0.05), 4); }
    } else {
      paint(min(abs(t - 1.07), abs(t - 1.16), abs(t - 1.26)) - 0.022, 3);
      paint(max(abs(t - 1.41) - 0.022, as - 0.2), 3);
      paint(hypot(s - 0.09, t - 1.34) - 0.045, 4);
    }
  }
  return dist();
}, { step: 0.7 });

// --- NibbNubb Keycaps: Cherry Blanks ----------------------------------------------------------------------
// The low Cherry blank with crisp edges, poured in two layers, with chips of color set in the top.

const NIBB_CHIPS = [-0.34, 0.42, 0.42, 0.36, -0.4, -0.3, 0.3, -0.42];

// The commissions are poured all over: white paint running down over black, a rainbow in slanting stripes, and two marbles.
const b7NibbDrips = [
  0, 3, [-0.65, 0.7, -0.34, 0.33, -0.29, 0.01, -0.2, 0.1, -0.35, -0.32, -0.14, -0.19, -0.29, -0.58, -0.61, -0.72, -0.53, -0.33, -0.4, -0.09, -0.6, 0.34],
  0, 0, [-0.37, -0.47, -0.38, -0.54, -0.42, -0.59, -0.48, -0.59, -0.51, -0.54, -0.5, -0.48, -0.45, -0.43, -0.4, -0.43],
  0, 3, [-0.04, -0.67, 0.09, -0.46, 0.34, -0.55, 0.55, -0.71, 0.28, -0.73],
  0, 3, [0.28, 0.02, 0.39, 0.11, 0.55, 0.03, 0.56, 0.21, 0.73, 0.24, 0.64, 0.64, 0.43, 0.39, 0.34, 0.18, 0.33, -0.1, 0.47, -0.5, 0.68, -0.65],
  1, 3, [-0.66, 0.01, 0.68, -0.01, 0.67, 1.09, -0.65, 1.11],
  1, 0, [-0.69, -0.03, -0.64, 0.26, -0.47, 0.28, -0.27, 0.2, -0.13, 0.63, -0.07, 0.62, -0.08, 0.27, 0.02, 0.26, 0.02, 0.56, 0.24, 0.76, 0.41, 1.02, 0.47, 1.09, 0.57, 1.07, 0.49, 0.77, 0.35, 0.38, 0.39, 0.28, 0.56, 0.55, 0.67, 0.53, 0.67, -0.09],
  1, 0, [-0.34, 0.36, -0.35, 0.44, -0.39, 0.46, -0.44, 0.42, -0.46, 0.33, -0.45, 0.25, -0.41, 0.23, -0.37, 0.28],
  1, 0, [-0.23, 0.59, -0.24, 0.64, -0.27, 0.66, -0.31, 0.63, -0.33, 0.57, -0.32, 0.51, -0.28, 0.5, -0.25, 0.53],
  1, 0, [-0.47, 0.69, -0.52, 1.01, -0.39, 1.02, -0.33, 0.71],
  1, 0, [-0.22, 0.82, 0.08, 0.71, 0.05, 0.85, -0.03, 0.93],
  1, 0, [0.28, 1, 0.25, 1.07, 0.18, 1.11, 0.12, 1.11, 0.06, 1.07, 0.05, 1, 0.08, 0.92, 0.15, 0.88, 0.22, 0.88, 0.27, 0.93],
  1, 0, [0.64, 0.62, 0.6, 0.68, 0.54, 0.7, 0.49, 0.68, 0.49, 0.63, 0.52, 0.57, 0.58, 0.54, 0.63, 0.56],
  4, 3, [-0.64, -0.03, 0.69, 0, 0.67, 1.07, -0.64, 1.08],
  4, 0, [-0.22, 0.04, 0.34, 0.17, 0.36, 0.49, 0.09, 0.69, 0.03, 0.89, 0.03, 0.56],
  4, 0, [-0.64, -0.03, -0.23, 0.6, -0.17, 1, -0.27, 0.96, -0.57, 0.49],
  4, 0, [0.43, 1.01, 0.38, 1.05, 0.29, 1.05, 0.2, 1, 0.15, 0.93, 0.2, 0.88, 0.3, 0.89, 0.4, 0.95],
  4, 0, [0.56, 0.97, 0.5, 1, 0.45, 0.99, 0.44, 0.94, 0.49, 0.89, 0.55, 0.86, 0.6, 0.88, 0.61, 0.93],
  4, 0, [-0.35, 1, -0.41, 1.01, -0.5, 0.99, -0.57, 0.95, -0.58, 0.9, -0.52, 0.88, -0.42, 0.91, -0.35, 0.96],
  3, 3, [0.66, 0.01, -0.68, -0.01, -0.67, 1.09, 0.65, 1.11],
  3, 0, [0.69, -0.03, 0.64, 0.26, 0.47, 0.28, 0.27, 0.2, 0.13, 0.63, 0.07, 0.62, 0.08, 0.27, -0.02, 0.26, -0.02, 0.56, -0.24, 0.76, -0.41, 1.02, -0.47, 1.09, -0.57, 1.07, -0.49, 0.77, -0.35, 0.38, -0.39, 0.28, -0.56, 0.55, -0.67, 0.53, -0.67, -0.09],
  3, 0, [0.34, 0.36, 0.35, 0.44, 0.39, 0.46, 0.44, 0.42, 0.46, 0.33, 0.45, 0.25, 0.41, 0.23, 0.37, 0.28],
  3, 0, [0.23, 0.59, 0.24, 0.64, 0.27, 0.66, 0.31, 0.63, 0.33, 0.57, 0.32, 0.51, 0.28, 0.5, 0.25, 0.53],
  3, 0, [0.47, 0.69, 0.52, 1.01, 0.39, 1.02, 0.33, 0.71],
  3, 0, [0.22, 0.82, -0.08, 0.71, -0.05, 0.85, 0.03, 0.93],
  3, 0, [-0.28, 1, -0.25, 1.07, -0.18, 1.11, -0.12, 1.11, -0.06, 1.07, -0.05, 1, -0.08, 0.92, -0.15, 0.88, -0.22, 0.88, -0.27, 0.93],
  3, 0, [-0.64, 0.62, -0.6, 0.68, -0.54, 0.7, -0.49, 0.68, -0.49, 0.63, -0.52, 0.57, -0.58, 0.54, -0.63, 0.56],
  2, 3, [0.64, -0.03, -0.69, 0, -0.67, 1.07, 0.64, 1.08],
  2, 0, [0.22, 0.04, -0.34, 0.17, -0.36, 0.49, -0.09, 0.69, -0.03, 0.89, -0.03, 0.56],
  2, 0, [0.64, -0.03, 0.23, 0.6, 0.17, 1, 0.27, 0.96, 0.57, 0.49],
  2, 0, [-0.43, 1.01, -0.38, 1.05, -0.29, 1.05, -0.2, 1, -0.15, 0.93, -0.2, 0.88, -0.3, 0.89, -0.4, 0.95],
  2, 0, [-0.56, 0.97, -0.5, 1, -0.45, 0.99, -0.44, 0.94, -0.49, 0.89, -0.55, 0.86, -0.6, 0.88, -0.61, 0.93],
  2, 0, [0.35, 1, 0.41, 1.01, 0.5, 0.99, 0.57, 0.95, 0.58, 0.9, 0.52, 0.88, 0.42, 0.91, 0.35, 0.96],
];
const b7NibbPour = (pour) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.03, 0.94), 0);
  if (dist() < 0.05) pour(x, y, z);
  return dist();
};
const b7Drips = b7Traced(b7NibbDrips);
// Lower edges of blue, purple, red, orange, yellow and green on the unrolled key; the bare key shows between them at the right.
const b7Stripes = [0.76, 0.44, 0.14, -0.32, -0.8, -1.45];
const b7Rainbow = (x, y, z) => {
  const low = max(0, 0.86 - z) * 1.1, left = abs(x) > abs(y), u = x + (left ? sign(x) * low : 0), v = y - (left ? 0 : sign(y) * low);
  const s = v + 0.72 * u + 0.16 * (noise(x * 4, y * 4, z * 4, 3) - 0.5);
  for (let i = 0; i < 6; i++) if (s > b7Stripes[i]) { if (s - b7Stripes[i] > 0.75 * (u - 0.22)) paint(-1, i + 3); return; }
};
/** Veins that wind round the far right corner: k how close together, dark and light how wide, rough how torn. */
const b7Marble = (k, dark, light, rough) => (x, y, z) => {
  const w = noise(x * 1.5, y * 1.5, z * 1.5, 4), g = noise(x * 5 + 3 * w, y * 5, z * 7, 7), low = smooth(0.9, 0.3, z);
  const t = (hypot(x - 0.55, y - 0.3, (z - 0.9) * 1.4) + 1.5 * w + rough * g) * k, f = t - floor(t);
  if (f < dark * (0.05 + 1.1 * g + low * (x < 0 ? 1.5 : 0.7))) paint(-1, 3); else if (abs(f - 0.66) < light * (0.2 + g)) paint(-1, 4);
};

model('131609ea', 'NibbNubb Keycaps', 'Cherry Blanks', 'body base chip poura pourb pourc pourd poure pourf', { base: 'body', chip: 'body', poura: 'body', pourb: 'body', pourc: 'body', pourd: 'body', poure: 'body', pourf: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.03, 0.94), 0);
  paint(z - 0.5 - 0.02 * sin(x * 4 + y * 3), 1);
  if (z > 0.8) for (let i = 0; i < 8; i += 2) { const p = x - NIBB_CHIPS[i], q = y - NIBB_CHIPS[i + 1], k = i & 2 ? 0.5 : -0.4; paint(max(abs(p + k * q) - 0.12, abs(q) - 0.095), 2); }
  return dist();
}, { step: 0.8, shapes: {
  drips: { map: b7NibbPour((x, y, z) => { b7Key(x, y, z, 0.72, 0.94); b7Drips(x, y, z); }), of: (name, at) => at === 1 },
  rainbow: { map: b7NibbPour(b7Rainbow), of: (name, at) => at === 2 },
  marble: { map: b7NibbPour(b7Marble(2.1, 0.36, 0.24, 0.34)), of: (name, at) => at === 3 },
  cloud: { map: b7NibbPour(b7Marble(1.7, 0.3, 0.24, 1.1)), of: (name, at) => at === 4 },
} });

// --- Raw Studio: 90s --------------------------------------------------------------------------------------
// A robot made of a ghetto blaster: a wide dark screen on a block that juts out over the control panel, one big
// speaker, a knob and a row of keys, ears and ribbed arms on the sides, a little dome with two aerials, and feet.

model('2de1cb97', 'Raw Studio', '90s', 'body screen trim panel white key arm', { panel: 'body', arm: 'trim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Lower half, then the head block on top of it.
  add(smax(wedge(x, y, z, 0.9, 0.1, 1.3, 0.16, 0.08), v - 0.05, 0.05), 3);
  add(smax(smax(wedge(x, y, z, 0.93, 0.12, 1.43, 0.34, 0.1), 0.02 - v, 0.1), ax - 0.94, 0.1), 0);
  if (dist() > 0.9) return dist() - 0.6;
  if (v > 0.6) {
    // Dome and aerials, one short and one long.
    add(egg(x, v - 1.08, n - 0.2, 0.4, 0.21, 0.22), 2);
    add(limb(x, v, n, -0.18, 1.18, 0.24, -0.26, 1.34, 0.3, 0.055, 0.08), 2);
    add(limb(x, v, n, 0.2, 1.16, 0.24, 0.29, 1.4, 0.3, 0.08, 0.055), 2);
  }
  if (ax > 0.75) {
    // Ears: a ring round a white cone.
    const r = hypot(v - 0.44, n + 0.02);
    add(smax(abs(r - 0.18) - 0.05, ax - 1.08, 0.03), 2);
    add(smax(r - 0.13 + 0.8 * max(0, ax - 0.98), ax - 1.1, 0.03), 4);
    // Arms: a white shoulder with a slot, a ribbed sleeve under it.
    add(box(ax - 1.02, v + 0.3, n + 0.08, 0.1, 0.2, 0.15, 0.03), 4);
    if (material() === 4 && v < 0) paint(max(abs(every(v + 0.3, 3, 0.1)) - 0.025, abs(n + 0.08) - 0.06), 5);
    add(box(ax - 1.0, v + 0.7, n + 0.06, 0.12 + 0.03 * sin(v * 48), 0.22, 0.14, 0.06), 6);
  }
  // Feet.
  add(egg(ax - 0.52, y + 0.98, z - 0.09, 0.32, 0.15, 0.09), 2);
  if (n > 0) {
    const s = rect(x, v - 0.52, 0.8, 0.32, 0.07);
    carve(max(s, 0.28 - n), 0.02, 1);
    add(smax(egg(x, v - 0.52, n - 0.1, 1.3, 0.6, 0.27), s + 0.02, 0.03), 1);
    // Speaker.
    const r = hypot(x + 0.32, v + 0.44);
    add(smax(r - 0.35, abs(n - 0.16) - 0.09, 0.03), 4);
    carve(max(r - 0.27, 0.2 - n), 0.02, 2);
    add(smax(r - 0.26 + 0.3 * max(0, n - 0.18), n - 0.21, 0.02), 2);
    if (material() === 2 && dist() < 0.03) sink(abs(r - 0.18) - 0.016, 0.03, 2, 0.01);
    add(ball(x + 0.32, v + 0.44, n - 0.2, 0.1), 5);
    // Knob, three dark keys and a white one.
    const k = hypot(x - 0.5, v + 0.24);
    add(smax(k - 0.19 - 0.012 * sin(atan2(v + 0.24, x - 0.5) * 14), abs(n - 0.18) - 0.1, 0.03), 5);
    add(smax(k - 0.1, abs(n - 0.24) - 0.07, 0.03), 2);
    add(box(every(x - 0.29, 3, 0.17), v + 0.66, n - 0.18, 0.066, 0.13, 0.08, 0.02), 5);
    add(box(x - 0.72, v + 0.64, n - 0.18, 0.095, 0.13, 0.09, 0.02), 4);
  }
  return dist();
}, { step: 0.65 });

// --- Raw Studio: Brim ------------------------------------------------------------------------------
// An ape under a flat cap, its brim pulled down where the eyes would be. Two hands hold the mouth wide
// open: thick lips, a few square teeth, pitted cheeks and a combed beard on the chin.

const BRIM_HAT = [-0.98, 0.4, 0.98, 0.4, 1.0, 0.68, 0.76, 0.96, 0.08, 1.02, -0.7, 0.99, -1.0, 0.7];
const BRIM_LEFT = [
  [-0.86, -0.16, 0.34, 0.1, -0.64, -0.17, 0.58, 0.085, -0.34, -0.24, 0.66, 0.07], [-0.88, -0.35, 0.34, 0.1, -0.66, -0.35, 0.6, 0.085, -0.36, -0.4, 0.66, 0.07],
  [-0.86, -0.54, 0.32, 0.1, -0.66, -0.53, 0.56, 0.085, -0.38, -0.56, 0.62, 0.07], [-0.86, -0.72, 0.3, 0.09, -0.66, -0.7, 0.48, 0.08, -0.4, -0.71, 0.54, 0.065],
  [-0.84, -0.08, 0.36, 0.1, -0.76, 0.04, 0.48, 0.085, -0.62, 0.14, 0.56, 0.07],
];
const BRIM_RIGHT = [
  [0.88, -0.26, 0.36, 0.11, 0.72, -0.1, 0.54, 0.09, 0.46, -0.02, 0.68, 0.08], [0.88, -0.42, 0.34, 0.1, 0.68, -0.29, 0.6, 0.085, 0.4, -0.27, 0.66, 0.07],
  [0.88, -0.6, 0.32, 0.1, 0.68, -0.48, 0.57, 0.085, 0.4, -0.45, 0.63, 0.07], [0.86, -0.78, 0.3, 0.09, 0.68, -0.67, 0.5, 0.08, 0.41, -0.63, 0.56, 0.065],
];
const BRIM_UPPER = [-0.6, -0.12, 0.5, 0.06, -0.34, -0.05, 0.6, 0.095, 0, -0.1, 0.66, 0.1, 0.24, -0.07, 0.64, 0.1, 0.46, 0.0, 0.52, 0.055];
const BRIM_LOWER = [-0.34, -0.57, 0.52, 0.07, -0.12, -0.63, 0.6, 0.11, 0.14, -0.63, 0.6, 0.11, 0.32, -0.58, 0.52, 0.07];

model('f04a91ac', 'Raw Studio', 'Brim', 'body hat band button lip tooth gum beard nail pit hand', { hand: 'body', button: 'band', lip: 'band', beard: 'hat', gum: 'beard', nail: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const far = box(x, v + 0.04, n + 0.18, 1.18, 1.2, 1.0);
  if (far > 0.12) return far;
  add(wedge(x, y, z, 0.86, 0.14, 1.1, 0.26, 0.2), 0);
  // Ears flat against the sides.
  if (ax > 0.7) {
    add(egg(ax - 1.0, v + 0.02, n - 0.12, 0.14, 0.32, 0.22), 10);
    carve(egg(ax - 1.06, v + 0.0, n - 0.3, 0.07, 0.2, 0.16), 0.04, 0);
  }
  if (v > 0.2) {
    // The cap: a flat crown with its corners pushed out, then the brim.
    const h = smax(poly(x, v, BRIM_HAT) - 0.02, max(n - 0.46 + 0.16 * ax * ax + 0.3 * max(0, v - 0.6), y - 1.02), 0.1);
    add(h, 1);
    if (h < 0.04 && material() === 1 && n > 0) swell(-0.03 * smooth(0.05, 0, abs(x - 0.12 * (v - 0.6))));
    add(tube(ax, v, n, [0, 0.42, 0.56, 0.14, 0.56, 0.4, 0.48, 0.14, 0.92, 0.33, 0.24, 0.13, 1.02, 0.34, -0.1, 0.09]), 2);
    add(egg(x + 0.02, y - 0.58, z - 1.52, 0.16, 0.14, 0.08), 3);
  }
  if (n > -0.1 && v < 0.5) {
    melt(egg(x, v + 0.25, n - 0.06, 0.84, 0.72, 0.42), 0.1, 0);
    // Pitted cheeks.
    melt(egg(ax - 0.58, v - 0.18, n - 0.4, 0.26, 0.2, 0.17), 0.05, 0);
    if (dist() < 0.05 && material() === 0 && ax > 0.34 && ax < 0.76 && v > -0.02 && v < 0.32) { const h = noise(x * 15, v * 15, 3, 5); if (h > 0.64) { swell(-0.03); paint(-1, 9); } }
    // Wide nose with two nostrils that look at you.
    melt(egg(x, v - 0.19, n - 0.56, 0.18, 0.2, 0.2), 0.05, 0);
    melt(egg(ax - 0.19, v - 0.12, n - 0.58, 0.15, 0.14, 0.15), 0.04, 0);
    carve(egg(ax - 0.14, v - 0.07, n - 0.73, 0.075, 0.07, 0.12), 0.02, 9);
    if (v < 0.1) {
      // Beard, combed down from the lip.
      melt(egg(x - 0.02, v + 0.86, n - 0.3, 0.47, 0.26, 0.26), 0.04, 7);
      if (material() === 7 && dist() < 0.05) swell(0.024 * sin(atan2(x - 0.02, v + 0.2) * 34));
      // Mouth: dark gum behind square teeth.
      carve(max(rect(x - 0.02, v + 0.31, 0.4, 0.24, 0.1), 0.34 - n), 0.03, 6);
      add(min(box(x + 0.12, v + 0.25, n - 0.48, 0.115, 0.09, 0.12, 0.05), box(x - 0.15, v + 0.24, n - 0.48, 0.12, 0.09, 0.12, 0.05)), 5);
      add(min(box(x + 0.12, v + 0.47, n - 0.48, 0.115, 0.09, 0.12, 0.05), box(x - 0.15, v + 0.46, n - 0.48, 0.125, 0.09, 0.12, 0.05)), 5);
      if (n > 0.3) { add(tube(x, v, n, BRIM_UPPER), 4); add(tube(x, v, n, BRIM_LOWER), 4); }
      // Hands: a thick wrist each side, fingers hooked over the lips.
      if (ax > 0.1 && v < 0.3) {
        melt(tube(ax, v, n, [0.86, -1.0, 0.1, 0.2, 0.9, -0.6, 0.24, 0.2, 0.86, -0.3, 0.28, 0.17]), 0.05, 10);
        if (box(ax - 0.62, v + 0.3, n - 0.46, 0.42, 0.56, 0.32) < dist()) for (const f of x < 0 ? BRIM_LEFT : BRIM_RIGHT) {
          add(tube(x, v, n, f), 10);
        }
        add(egg(x + 0.61, v - 0.15, n - 0.63, 0.065, 0.065, 0.05), 8);
        add(egg(x - 0.45, v + 0.0, n - 0.74, 0.08, 0.06, 0.05), 8);
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { pit: '#17161a' } });

// --- Raw Studio: Snawfus ---------------------------------------------------------------------------
// The first Snawfus, opened up for an anatomy lesson: a deer split down the nose, skin on one side and
// cracked skull on the other, with branching antlers, curled knobs and scrolls round the foot.

const SNAWFUSONE_CRACK = [0.12, 0.5, 0.3, 0.44, 0.38, 0.52, 0.5, 0.62, 0.62, 0.6, 0.72, 0.7], SNAWFUSONE_CRACKB = [0.6, 0.6, 0.74, 0.5, 0.9, 0.52];
const snawfusonePath = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

model('bc07dd34', 'Raw Studio', 'Snawfus', 'body antler seam socket nostril scroll', { antler: 'body', socket: 'body', scroll: 'body', nostril: 'seam' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const far = box(x, v - 0.12, n + 0.05, 1.12, 1.36, 1.14);
  if (far > 0.12) return far;
  add(smax(wedge(x, y, z, 0.8, 0.12, 0.8, 0.24, 0.16), -z, 0.04), 0);
  if (v > 0.35 && box(ax - 0.58, v - 0.88, n - 0.5, 0.5, 0.56, 0.36) < dist()) {
    // Antlers: a tall tine inside, a long one swung out to the side, wood grain and rings near the tips.
    let t = smin(tube(ax, v, n, [0.28, 0.5, 0.3, 0.18, 0.34, 0.76, 0.42, 0.19, 0.3, 1.28, 0.54, 0.13, 0.29, 1.46, 0.55, 0.045]),
      tube(ax, v, n, [0.36, 0.68, 0.42, 0.17, 0.62, 0.83, 0.52, 0.15, 0.77, 0.99, 0.58, 0.12, 0.82, 1.17, 0.6, 0.04]), 0.08);
    if (t < 0.05) t -= 0.012 * sin(atan2(n - 0.34, ax - 0.4) * 9 + v * 14);
    add(t, 1);
    if (x > 0) add(ring(ax - 0.3, n - 0.54, v - 1.22, 0.14, 0.045), 1);
    add(limb(ax, v, n, 0.73, 1.06, 0.59, 0.85, 1.0, 0.59, 0.09, 0.08), 1);
    add(coil(ax - 0.54, v - 0.7, n - 0.62, 0.13, 1.2, 0.038, 0.3), 1);
    if (x < 0) add(coil(ax - 0.22, v - 1.2, n - 0.66, 0.11, 1.2, 0.036, 0.1), 1);
  }
  if (n > -0.1) {
    // Long muzzle, the key's whole height, ending in a blunt nose that sticks out.
    melt(egg(x, v - 0.3, n - 0.12, 0.78, 0.52, 0.34), 0.12, 0);
    melt(tube(x, v, n, [0, 0.62, 0.3, 0.27, 0, 0.1, 0.54, 0.24, 0, -0.36, 0.78, 0.27]), 0.1, 0);
    melt(egg(ax - 0.17, v + 0.42, n - 0.8, 0.21, 0.23, 0.24), 0.06, 0);
    // Corner scrolls and a curled foot.
    if (v < 0.2 && box(ax - 0.56, v + 0.5, n - 0.33, 0.46, 0.64, 0.12) < dist()) {
      add(coil(ax - 0.7, v + 0.74, n - 0.34, 0.2, 1.4, 0.055, 0.1), 5);
      add(coil(ax - 0.28, v + 0.9, n - 0.36, 0.14, 1.2, 0.05, 0.4), 5);
      add(tube(ax, v, n, [0.9, -0.66, 0.28, 0.05, 0.93, -0.36, 0.28, 0.06, 0.86, -0.12, 0.28, 0.05, 0.93, 0.06, 0.22, 0.04]), 5);
    }
    if (x > 0) {
      // Bone: a deep round socket with a rim, broken plates over the nose, cracks, and a row of teeth.
      melt(egg(x - 0.56, v - 0.18, n - 0.24, 0.32, 0.3, 0.2), 0.08, 0);
      melt(ring(x - 0.56, v - 0.16, n - 0.42, 0.24, 0.05), 0.04, 0);
      carve(egg(x - 0.56, v - 0.16, n - 0.5, 0.2, 0.19, 0.34), 0.02, 3);
      if (dist() < 0.3) {
        sink(snawfusonePath(x, v, SNAWFUSONE_CRACK, 0.016), 0.04, 2, 0.02);
        sink(snawfusonePath(x, v, SNAWFUSONE_CRACKB, 0.014), 0.035, 2, 0.02);
        raise(poly(x, v, [0.04, 0.56, 0.13, 0.5, 0.17, 0.2, 0.12, -0.1, 0.05, -0.06]), 0.05, 0);
        raise(poly(x, v, [0.18, 0.4, 0.28, 0.3, 0.26, 0.02, 0.2, -0.06]), 0.04, 0);
        carve(egg((x - 0.17) * 0.9 + (v + 0.22) * 0.3, (v + 0.22) * 0.9 - (x - 0.17) * 0.3, n - 0.98, 0.07, 0.14, 0.16), 0.02, 4);
        carve(egg(x - 0.34, v - 0.0, n - 0.5, 0.04, 0.1, 0.1), 0.02, 4);
        raise(line(x, v, 0.36, -0.42, 0.84, -0.32, 0.06), 0.07, 0);
        if (x > 0.36 && x < 0.86 && abs(v + 0.37 - 0.2 * (x - 0.6)) < 0.08) swell(-0.025 * smooth(0.5, 0.95, abs(sin(x * 26))));
      }
    } else {
      // Skin: flat planes down the brow, a ringed eye and one nostril.
      raise(poly(ax, v, [0.03, 0.72, 0.22, 0.6, 0.16, 0.1, 0.03, -0.06]), 0.045, 0, 0.02);
      sink(snawfusonePath(ax, v, [0.03, 0.36, 0.18, 0.24, 0.3, 0.3], 0.014), 0.03, 2, 0.02);
      melt(egg(ax - 0.56, v - 0.18, n - 0.22, 0.3, 0.26, 0.18), 0.06, 0);
      carve(egg(ax - 0.56, v - 0.18, n - 0.44, 0.21, 0.16, 0.12), 0.03, 3);
      add(egg(ax - 0.56, v - 0.18, n - 0.32, 0.14, 0.11, 0.11), 0);
      carve(egg((ax - 0.2) * 0.9 - (v + 0.4) * 0.4, (v + 0.4) * 0.9 + (ax - 0.2) * 0.4, n - 1.04, 0.07, 0.1, 0.1), 0.03, 4);
    }
    // The cut down the middle.
    if (v < 0.86) carve(max(abs(x - 0.01) - 0.028, abs(v - 0.1) - 0.78, 0.3 - n), 0.015, 2);
    carve(tube(ax, v, n, [0, -0.68, 0.86, 0.035, 0.26, -0.66, 0.74, 0.035, 0.5, -0.54, 0.4, 0.03]), 0.03, 4);
  }
  return dist();
}, { step: 0.55, defaults: { seam: '#1c1210' } });

// --- T-Art Universe: Minnie ------------------------------------------------------------------------
// A small horned dragon that sits with both soles towards you: one starry eye and one wink, a tongue out
// between two fangs, spots on the cheeks and a tiny crown worn to one side.

const minnieFoot = (ax, v, n, skin, sole, claw) => {
  const p = ax - 0.76, q = v + 0.56, h = n - 0.42;
  add(ball(p, q, h, 0.3), skin);
  if (h > 0.05) { const s = min(disc(p + 0.02, q + 0.04, 0.2, 0.19), 9); add(smax(s, ball(p, q, h, 0.33), 0.03), sole); }
  for (const a of [0.25, 0.95, 1.65]) add(limb(p, q, h, 0.26 * cos(a), 0.26 * sin(a), 0.06, 0.4 * cos(a), 0.4 * sin(a), 0.08, 0.075, 0.015), claw);
};

model('b50af4a2', 'T-Art Universe', 'Minnie', 'body horn eye pupil shine crown fang tongue sole claw spot dot', { crown: 'fang', sole: 'fang', dot: 'fang', tongue: 'horn', claw: 'horn', spot: 'horn', shine: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(egg(x, y - 0.06, z - 0.3, 0.86, 0.88, 0.8), -z, 0.05), 0);
  if (dist() > 1.2) return dist() - 1;
  melt(egg(x, v - 0.36, n - 0.02, 0.89, 0.6, 0.56), 0.16, 0);
  if (v > 0.5) {
    // Horns, and the crown between them.
    add(tube(ax, v, n, [0.62, 0.7, 0.1, 0.2, 0.76, 0.86, 0.14, 0.13, 0.82, 1.0, 0.18, 0.03]), 1);
    const p = x + 0.26, q = v - 0.98, h = n - 0.26, r = hypot(p, h), a = atan2(h, p);
    add(max(abs(r - 0.15) - 0.035, q - 0.08 - 0.09 * abs(((a / 1.2566 + 10) % 1) - 0.5) * 2, -q - 0.1), 5);
  }
  if (n > -0.1) {
    // Cheeks run into a wide flat snout.
    melt(egg(x, v - 0.08, n - 0.36, 0.72, 0.3, 0.34), 0.14, 0);
    melt(egg(x, v - 0.02, n - 0.58, 0.42, 0.2, 0.26), 0.12, 0);
    if (v < 0.1) {
      carve(tube(ax, v, n, [0, -0.2, 0.86, 0.03, 0.24, -0.19, 0.78, 0.03, 0.46, -0.08, 0.62, 0.02]), 0.03, 0);
      melt(egg(x, v + 0.26, n - 0.5, 0.36, 0.13, 0.26), 0.05, 0);
      add(smax(egg(x + 0.02, v + 0.25, n - 0.74, 0.19, 0.22, 0.09), v + 0.2, 0.03), 7);
      add(limb(ax, v, n, 0.36, -0.2, 0.7, 0.46, -0.05, 0.76, 0.085, 0.015), 6);
      // Two short arms between the feet.
      melt(limb(ax, v, n, 0.21, -0.42, 0.42, 0.2, -0.76, 0.48, 0.17, 0.15), 0.06, 0);
      for (const t of [0.1, 0.21, 0.32]) add(ball(ax - t, v + 0.86, n - 0.55, 0.065), 0);
      add(ball(x, v + 0.76, n - 0.42, 0.1), 11);
    }
    // Eyes: round and white, standing well proud of the head.
    add(egg(ax - 0.46, v - 0.42, n - 0.4, 0.3, 0.3, 0.25), 2);
    if (material() === 2 && n > 0.4) {
      const p = x + 0.44, q = v - 0.44;
      paint(hypot(p, q) - 0.2, 3);
      paint(min(hypot(p + 0.07, q - 0.07) - 0.07, hypot(p + 0.05, q + 0.1) - 0.045, hypot(p - 0.08, q - 0.09) - 0.04), 4);
      paint(min(line(x, v, 0.36, 0.42, 0.57, 0.53, 0.045), line(x, v, 0.36, 0.42, 0.56, 0.31, 0.045)), 3);
    }
    if (material() === 0) {
      paint(min(disc(ax - 0.15, v - 0.03, 0.075, 0.055), n < 0.7 ? disc(ax - 0.21, v - 0.76, 0.09, 0.075) : 9), 10);
      paint(disc(ax - 0.76, v - 0.12, 0.1, 0.1), 11);
      paint(disc(ax - 0.7, v + 0.08, 0.07, 0.06), 10);
    }
    minnieFoot(ax, v, n, 0, 8, 9);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { pupil: '#17151a' } });

// --- T-Art Universe: Winnie ------------------------------------------------------------------------
// The same dragon off to the pool: hanging over a striped swim ring with a mask pushed up on its head and
// a snorkel down one side.

model('1747d55f', 'T-Art Universe', 'Winnie', 'body horn eye iris rim lens snorkel cuff ring stripe fang spot', { rim: 'horn', cuff: 'horn', ring: 'horn', iris: 'horn', spot: 'horn', fang: 'snorkel', stripe: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(egg(x, y - 0.04, z - 0.4, 0.9, 0.86, 0.8), -z, 0.05), 0);
  if (dist() > 1.2) return dist() - 1;
  // Swim ring round the foot, striped.
  if (z < 0.9) {
    add(ring(x, y, z - 0.29, 0.8, 0.28), 8);
    if (material() === 8) { const a = atan2(x, -y) / 0.62 + 20.62; paint(abs(a - round(a)) - 0.17, 9); }
  }
  melt(egg(x, v - 0.3, n - 0.04, 0.9, 0.64, 0.56), 0.1, 0);
  if (v > 0.4) {
    add(tube(ax, v, n, [0.7, 0.66, 0.06, 0.2, 0.84, 0.84, 0.08, 0.13, 0.92, 1.02, 0.1, 0.03]), 1);
    if (material() === 1 && v > 0.87) paint(-1, 6);
    // Mask lying on the crown of the head, its glass looking up.
    const p = x + 0.02, q = v - 0.84, h = n - 0.32, u = q * 0.6 + h * 0.8, w = q * 0.8 - h * 0.6;
    const g = disc(p, w, 0.5, 0.17);
    add(egg(p, w, u, 0.5, 0.18, 0.13), 5);
    add(smax(abs(g) - 0.055, abs(u) - 0.08, 0.05), 4);
  }
  if (n > -0.1) {
    // Fat cheeks and a wide angular snout.
    melt(egg(ax - 0.72, v - 0.02, n - 0.18, 0.32, 0.27, 0.3), 0.12, 0);
    melt(egg(x, v + 0.06, n - 0.5, 0.5, 0.26, 0.36), 0.12, 0);
    melt(egg(ax - 0.16, v - 0.06, n - 0.74, 0.17, 0.13, 0.14), 0.12, 0);
    melt(egg(x, v + 0.4, n - 0.42, 0.34, 0.16, 0.28), 0.06, 0);
    add(egg(ax - 0.45, v - 0.4, n - 0.4, 0.29, 0.28, 0.24), 2);
    if (material() === 2 && n > 0.4) {
      // Bean-shaped eyes that both look the same way.
      const e = min(hypot(x + 0.5, v - 0.36) - 0.13, hypot(x + 0.38, v - 0.44) - 0.12, hypot(x - 0.4, v - 0.44) - 0.12, hypot(x - 0.51, v - 0.36) - 0.14);
      paint(e, 3);
    }
    if (material() === 0) paint(rect((ax - 0.17) * 0.95 + (v - 0.04) * 0.3, (v - 0.04) * 0.95 - (ax - 0.17) * 0.3, 0.08, 0.045, 0.03), 11);
    add(limb(x, v, n, -0.24, -0.2, 0.72, -0.27, -0.36, 0.8, 0.105, 0.05), 10);
    // Paws over the ring.
    melt(tube(ax, v, n, [0.7, -0.2, 0.2, 0.2, 0.7, -0.42, 0.44, 0.19, 0.62, -0.56, 0.58, 0.16]), 0.06, 0);
    for (const t of [-0.13, 0, 0.13]) add(ball(ax - 0.62 - t, v + 0.68, n - 0.64, 0.07), 0);
    // Flippers show behind the paws.
    add(min(egg(ax - 0.98, v + 0.66, n - 0.2, 0.12, 0.1, 0.09), egg(ax - 1.0, v + 0.52, n - 0.14, 0.08, 0.12, 0.09)), 6);
  }
  if (x > 0.3) {
    add(tube(x, v, n, [0.62, 1.04, 0.34, 0.085, 0.74, 0.66, 0.48, 0.085, 0.78, 0.3, 0.58, 0.085, 0.7, 0.08, 0.64, 0.085, 0.54, -0.12, 0.7, 0.085]), 6);
    add(limb(x, v, n, 0.69, 0.07, 0.64, 0.66, 0.03, 0.655, 0.125, 0.125), 7);
    add(limb(x, v, n, 0.56, -0.1, 0.7, 0.52, -0.14, 0.71, 0.125, 0.125), 7);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- T-Art Universe: Samurai (Magnetic Keycap) -----------------------------------------------------
// A helmet that takes swappable faces, here with the oni in it: a wavy crest, a visor, a turned-back flap
// with a rivet on each side, cords that end in tassels, and a dark mask with round eyes and long fangs.

const SAMURAI_CREST = [-0.92, 0.94, -0.62, 1.04, -0.3, 1.02, -0.02, 0.92, 0.26, 1.02, 0.58, 1.04, 0.92, 0.94, 0.74, 0.62, 0.3, 0.7, -0.3, 0.7, -0.74, 0.62];

// The Oni wears a tall cap notched in the middle, with a band and a red brim, plain spoon-shaped flaps on long cords, and has
// a round black face with bare red eyes, a red spot on the nose and a chin guard like a broad grin.
const b7OniCap = [-0.98, 1.1, -0.52, 1.2, -0.2, 1.19, 0, 1.05, 0.2, 1.19, 0.52, 1.2, 0.98, 1.1, 0.74, 0.72, 0.36, 0.8, -0.36, 0.8, -0.74, 0.72];
const b7Oni = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.24, 1.0, 0.12, 0.2), -z, 0.04), 0);
  if (dist() > 1.1) return dist() - 0.9;
  if (v > 0.2) {
    const q = 0.4 - 0.16 * x * x;
    add(smax(egg(x, v - 0.46, n - 0.06, 0.76, 0.42, 0.5), 0.36 - v, 0.05), 0);
    add(smax(poly(x, v, b7OniCap), abs(n - q + 0.42 * (v - 0.8)) - 0.09, 0.06), 5);
    add(tube(ax, v, n, [0, 0.56, 0.6, 0.075, 0.36, 0.5, 0.55, 0.075, 0.64, 0.4, 0.42, 0.07, 0.8, 0.3, 0.22, 0.06]), 6);
  }
  if (ax > 0.5) {
    const p = (ax - 1.0) * 0.95 + (v - 0.6) * 0.3, q = (v - 0.6) * 0.95 - (ax - 1.0) * 0.3;
    add(smax(smin(disc(p, q, 0.18, 0.26), line(ax, v, 0.9, 0.4, 0.86, 0.14, 0.09), 0.12), abs(n - 0.26) - 0.08, 0.06), 7);
    if (n > 0.26 && material() === 7) sink(disc(p, q, 0.1, 0.17), 0.03, 7, 0.05);
    add(limb(ax, v, n, 0.88, 0.2, 0.3, 0.92, -0.28, 0.34, 0.08), 9);
    add(limb(ax, v, n, 0.92, -0.34, 0.34, 0.92, -0.76, 0.3, 0.1, 0.12), 10);
  }
  if (n > 0 && v < 0.5) {
    add(egg(x, v + 0.12, n - 0.08, 0.8, 0.6, 0.46), 1);
    melt(tube(ax, v, n, [0.06, 0.14, 0.56, 0.07, 0.32, 0.26, 0.52, 0.08, 0.64, 0.2, 0.38, 0.07]), 0.08, 1);
    if (v > 0 && ax < 0.24 && material() === 1) swell(0.02 * sin(v * 38));
    melt(egg(x, v + 0.18, n - 0.56, 0.34, 0.2, 0.16), 0.08, 1);
    carve(egg(ax - 0.17, v + 0.13, n - 0.72, 0.05, 0.04, 0.08), 0.02, 0);
    add(egg(x, v + 0.03, n - 0.68, 0.085, 0.09, 0.07), 3);
    add(egg((ax - 0.45) * 0.97 + (v - 0.07) * 0.2, (v - 0.07) * 0.97 - (ax - 0.45) * 0.2, n - 0.5, 0.17, 0.12, 0.09), 2);
    // Teeth over the chin guard.
    if (v < -0.2) {
      add(limb(ax, v, n, 0.4, -0.46, 0.56, 0.43, -0.3, 0.6, 0.05, 0.015), 4);
      add(tube(ax, v, n, [0, -0.62, 0.56, 0.12, 0.34, -0.56, 0.5, 0.12, 0.62, -0.42, 0.36, 0.12, 0.76, -0.22, 0.24, 0.07]), 11);
    }
  }
  return max(dist(), -z);
};

model('1b46f4da', 'T-Art Universe', 'Samurai (Magnetic Keycap)', 'body face eye mark fang crest brim flap rivet cord tassel collar', { face: 'body', mark: 'eye', crest: 'eye', brim: 'crest', tassel: 'crest', rivet: 'flap', cord: 'flap', fang: 'flap', collar: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.24, 1.1, 0.12, 0.2), -z, 0.04), 0);
  if (dist() > 1.1) return dist() - 0.9;
  if (v > 0.2) {
    // Helmet bowl, crest and visor.
    melt(egg(x, v - 0.5, n + 0.02, 0.84, 0.44, 0.52), 0.1, 0);
    const q = 0.42 + 0.1 * x * x;
    add(smax(poly(x, v, SAMURAI_CREST), abs(n - q + 0.3 * (v - 0.7)) - 0.06, 0.05), 5);
    add(tube(ax, v, n, [0, 0.62, 0.66, 0.085, 0.36, 0.57, 0.6, 0.085, 0.64, 0.46, 0.45, 0.08, 0.82, 0.34, 0.24, 0.06]), 6);
  }
  if (ax > 0.5) {
    // Flaps with a rivet, then cord and tassel.
    const p = (ax - 0.98) * 0.96 + (v - 0.6) * 0.28, q = (v - 0.6) * 0.96 - (ax - 0.98) * 0.28;
    const e = smin(disc(p, q, 0.2, 0.27), line(ax, v, 0.92, 0.42, 0.88, 0.2, 0.1), 0.1);
    add(smax(e, abs(n - 0.26) - 0.07, 0.05), 7);
    if (n > 0.26 && material() === 7) sink(max(disc(p, q, 0.14, 0.2), 0.1 - hypot(p, q - 0.05)), 0.03, 7);
    add(egg(p, q - 0.05, n - 0.33, 0.095, 0.095, 0.06), 8);
    add(tube(ax, v, n, [0.89, 0.24, 0.3, 0.085, 0.92, -0.1, 0.34, 0.085, 0.92, -0.2, 0.34, 0.085]), 9);
    add(limb(ax, v, n, 0.92, -0.2, 0.34, 0.92, -0.6, 0.32, 0.1, 0.115), 10);
  }
  if (v < -0.4) add(smax(rect(x, v + 0.76, 0.76, 0.09, 0.08), abs(n - 0.2) - 0.32 + 0.24 * x * x, 0.06), 11);
  if (n > 0 && v < 0.55) {
    // The mask: heavy brow, hollow cheeks, a broad nose.
    add(egg(x, v + 0.1, n - 0.06, 0.8, 0.62, 0.46), 1);
    melt(tube(ax, v, n, [0.06, 0.2, 0.58, 0.08, 0.3, 0.34, 0.54, 0.09, 0.66, 0.26, 0.38, 0.08]), 0.08, 1);
    melt(tube(x, v, n, [0, 0.24, 0.56, 0.09, 0, -0.04, 0.68, 0.13]), 0.07, 1);
    melt(egg(ax - 0.14, v + 0.1, n - 0.62, 0.11, 0.09, 0.1), 0.05, 1);
    melt(egg(ax - 0.5, v + 0.24, n - 0.38, 0.26, 0.16, 0.18), 0.07, 1);
    carve(egg(ax - 0.42, v - 0.08, n - 0.6, 0.25, 0.2, 0.14), 0.05, 1);
    add(egg(ax - 0.43, v - 0.07, n - 0.46, 0.2, 0.17, 0.16), 2);
    if (material() === 1) {
      paint(line(ax, v, 0.2, 0.36, 0.54, 0.34, 0.055), 3);
      paint(line(ax, v, 0.52, -0.2, 0.76, -0.14, 0.06), 3);
    }
    // Open mouth: a bar above and below, a curved fang at each corner.
    if (v < 0) {
      melt(egg(x, v + 0.4, n - 0.44, 0.42, 0.18, 0.2), 0.05, 1);
      carve(egg(x, v + 0.38, n - 0.68, 0.3, 0.08, 0.16), 0.03, 0);
      add(limb(ax, v, n, 0, -0.27, 0.7, 0.24, -0.28, 0.66, 0.05, 0.05), 4);
      add(limb(ax, v, n, 0, -0.47, 0.68, 0.24, -0.46, 0.64, 0.05, 0.05), 4);
      add(tube(ax, v, n, [0.28, -0.46, 0.64, 0.055, 0.34, -0.36, 0.64, 0.07, 0.38, -0.24, 0.62, 0.05]), 4);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, shapes: {
  oni: { map: b7Oni, of: (name, at) => at === 1 },
} });

// --- Archetype: Sýn (Crowns) -----------------------------------------------------------------------
// Only the crown: the smooth lid that takes the place of the brain on a Sýn. A rounded loaf, cut flat at
// the back, with a thin lip round its open edges.

model('e4e3afcb', 'Archetype', 'Sýn (Crowns)', 'body lip', { lip: 'body' }, (x, y, z) => {
  begin();
  const f = y + 0.1 - 0.12 * z;
  const b = box(x, min(f, 0.2), z - 0.02, 1.06 - 0.05 * z, 0.76, 1.02, 0.5) * 0.95;
  add(smax(smax(b, y - 0.66, 0.05), -z, 0.05), 0);
  const e = max(b - 0.02, -z);
  add(min(max(e, abs(y - 0.63) - 0.03), max(e, z - 0.05, y - 0.66)), 1);
  return dist();
}, { step: 0.7 });

// --- Archetype: Ocho -------------------------------------------------------------------------------
// A plain key with a window in the top and an octopus squeezed in behind it: one arm winds past a black
// hole, the other rolls up in the corner, suckers showing where they turn.

const ochoPath = (list, h) => list.flatMap(([u, w, r]) => [0.61 * u, 0.05 + 0.62 * w, h - 0.6 * r, 0.6 * r]);
const OCHO_ARM = ochoPath([[-0.72, 0.95, 0.3], [-0.66, 0.45, 0.32], [-0.42, 0.14, 0.27], [-0.76, -0.2, 0.22], [-0.8, -0.58, 0.21], [-0.5, -0.8, 0.21], [-0.12, -0.72, 0.2], [0.0, -0.36, 0.17]], 1.13);
const OCHO_LOOP = ochoPath([[-0.02, -0.4, 0.17], [-0.12, 0.02, 0.16], [-0.18, 0.4, 0.17], [0.08, 0.74, 0.19], [0.5, 0.82, 0.18], [0.84, 0.58, 0.15]], 1.14);
const OCHO_LID = ochoPath([[0.9, 0.75, 0.16], [0.86, 0.3, 0.16], [0.52, 0.02, 0.12], [0.1, 0.04, 0.1]], 1.08);
const OCHO_ROLL = ochoPath([[0.96, -0.12, 0.15], [0.56, -0.1, 0.17], [0.2, -0.28, 0.17], [0.08, -0.62, 0.16], [0.24, -0.86, 0.15]], 1.12);
const OCHO_CUPS = [[-0.4, 0.92], [-0.42, 0.68], [-0.3, 0.5], [-0.2, -0.1], [-0.26, -0.3], [-0.58, -0.46], [-0.4, -0.52], [-0.24, -0.46], [0.24, -0.46], [0.32, -0.28], [0.5, -0.22], [0.68, -0.28], [0.8, -0.44], [0.84, -0.62]].map(([u, w]) => [0.61 * u, 0.05 + 0.62 * w]);

model('cd98d00d', 'Archetype', 'Ocho', 'body arm cup pit', { arm: 'body', cup: 'pit' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.75, 0.03, 0, 1.12), 0);
  const w = rect(x, y - 0.05, 0.61, 0.62, 0.12);
  if (z > 0.6 && w < 0.3) {
    carve(max(w, 0.72 - z), 0.02, 0);
    if (material() === 0) paint(max(w + 0.01, z - 0.8), 1);
    let d = min(tube(x, y, z, OCHO_ARM), tube(x, y, z, OCHO_LOOP), tube(x, y, z, OCHO_LID), tube(x, y, z, OCHO_ROLL));
    d = min(d, coil(x - 0.31, y + 0.34, z - 1.03, 0.19, 1.6, 0.066, 0.2), smax(hypot(x - 0.31, y + 0.34) - 0.2, z - 0.98, 0.03), z - 0.88);
    add(smax(d, w + 0.012, 0.03), 1);
    for (const [a, b] of OCHO_CUPS) {
      const r = hypot(x - a, y - b);
      if (r < 0.14) { add(smax(r - 0.068, abs(z - 0.93) - 0.1, 0.03), 2); carve(max(r - 0.03, 0.99 - z), 0.01, 3); }
    }
    carve(max(disc(x - 0.23, y - 0.29, 0.2, 0.15), 0.84 - z), 0.01, 3);
    add(egg(x - 0.23, y - 0.29, z - 0.8, 0.21, 0.17, 0.16), 3);
  }
  return dist();
}, { step: 0.6, defaults: { pit: '#1b1817' } });

// --- Doohickeys: Fuzzball --------------------------------------------------------------------------
// A monster hacked out of a block of stone: one big ball on the brow over two bulging eyes, a snub nose,
// a furry muzzle from edge to edge with two buck teeth, and beads set into the corners.

model('fb72f664', 'Doohickeys', 'Fuzzball', 'body fur nose eye iris pupil orb orbring tooth mouth bead belly', { nose: 'fur', iris: 'eye', orb: 'bead', orbring: 'orb', belly: 'bead', tooth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.08, 1.22, 0.2, 0.12), 0);
  if (dist() > 0.8) return dist() - 0.55;
  // Beads held between the rocks of the frame.
  if (v > -0.1) {
    melt(egg(ax - 0.84, v - 0.88, n - 0.02, 0.22, 0.16, 0.22), 0.05, 0);
    melt(egg(ax - 0.9, v - 0.47, n - 0.12, 0.16, 0.1, 0.2), 0.05, 0);
    add(ball(ax - 0.94, v - 0.67, n - 0.1, 0.125), 10);
    add(ball(ax - 0.98, v - 0.26, n - 0.08, 0.115), 10);
  }
  // Belly plate on the foot, inside a raised edge.
  if (y < -0.6 && z < 0.7) {
    add(egg(x, y + 0.9, z - 0.27, 0.64, 0.17, 0.21), 11);
    melt(smax(abs(disc(x, z - 0.25, 0.68, 0.23)) - 0.06, abs(y + 0.93) - 0.1, 0.06), 0.03, 0);
  }
  if (n > -0.1) {
    if (v > -0.1) {
      // Brow of rock with three sockets in it.
      melt(egg(x, v - 0.42, n - 0.18, 0.86, 0.5, 0.26), 0.08, 0);
      melt(ring(ax - 0.49, v - 0.3, n - 0.42, 0.28, 0.085), 0.05, 0);
      melt(ring(x - 0.03, v - 0.74, n - 0.36, 0.34, 0.08), 0.05, 0);
      carve(ball(ax - 0.49, v - 0.3, n - 0.46, 0.25), 0.03, 0);
      carve(ball(x - 0.03, v - 0.74, n - 0.44, 0.32), 0.03, 0);
      add(ball(ax - 0.49, v - 0.3, n - 0.42, 0.215), 3);
      if (material() === 3 && n > 0.5) { const p = hypot(ax - 0.47, v - 0.3); paint(p - 0.14, 4); paint(p - 0.062, 5); }
      add(ball(x - 0.03, v - 0.74, n - 0.46, 0.3), 6);
      if (material() === 6 && n > 0.5) { const p = hypot(x - 0.02, v - 0.72); paint(p - 0.215, 7); paint(p - 0.135, 6); paint(p - 0.065, 7); }
    }
    if (v < 0.3) {
      // Jaw: a thick shelf of stone under the fur.
      melt(tube(ax, v, n, [0, -0.77, 0.42, 0.11, 0.6, -0.81, 0.36, 0.12, 0.88, -0.66, 0.2, 0.12]), 0.05, 0);
      let f = smin(egg(ax - 0.42, v + 0.32, n - 0.34, 0.47, 0.32, 0.27), egg(x, v + 0.29, n - 0.42, 0.42, 0.3, 0.26), 0.08);
      f = smin(f, box(ax - 0.62, v + 0.43, n - 0.28, 0.25, 0.23, 0.16, 0.08), 0.08);
      if (f < 0.06) f -= 0.05 * (noise(x * 20, v * 7 + ax * 6, n * 9, 6) - 0.4);
      add(f, 1);
      // Crooked mouth, wider than it is high, two teeth hanging into it.
      carve(egg(x - 0.05, v + 0.34 - 0.12 * x, n - 0.72, 0.34, 0.125, 0.2), 0.02, 9);
      add(min(box(x + 0.03, v + 0.26, n - 0.66, 0.07, 0.085, 0.06, 0.03), box(x - 0.13, v + 0.24, n - 0.66, 0.07, 0.085, 0.06, 0.03)), 8);
      melt(egg(x, v - 0.06, n - 0.66, 0.17, 0.13, 0.13), 0.01, 2);
      melt(egg(ax - 0.08, v - 0.02, n - 0.74, 0.09, 0.08, 0.07), 0.03, 2);
      carve(egg(ax - 0.07, v - 0.03, n - 0.82, 0.034, 0.046, 0.06), 0.01, 9);
    }
  }
  if (material() === 0 && dist() < 0.06) swell(0.05 * (noise(x * 3.4, y * 3.4, z * 3.4, 8) - 0.5) + 0.02 * (noise(x * 9, y * 9, z * 9, 9) - 0.5));
  return max(dist(), -z);
}, { step: 0.55, defaults: { pupil: '#141317', mouth: '#1c1a1e' } });

// --- Doohickeys: Collaborations --------------------------------------------------------------------
// The one made with Mastonon: a lich's face laid over a grey key, half of it bare skull and half still
// covered in dead skin, with a mouth that does not line up.

const lichFlesh = [-0.64, 0.92, -0.04, 0.88, 0.02, 0.6, -0.12, 0.3, 0.03, 0.0, 0.0, -0.14, -0.32, -0.14, -0.32, -0.32, 0.05, -0.39, 0.05, -0.64, -0.26, -0.75, -0.6, -0.66, -0.64, -0.12, -0.74, 0.74];
const lichMouth = [-0.34, -0.14, 0.02, -0.14, 0.05, 0.05, 0.36, 0.08, 0.45, -0.08, 0.43, -0.32, 0.62, -0.42, 0.58, -0.62, 0.04, -0.6, 0.04, -0.38, -0.34, -0.33];

model('a110fa4c', 'Doohickeys', 'Collaborations', 'body skin flesh eye iris pupil glow gum tooth fringe', { fringe: 'skin' }, (x, y, z) => {
  const tilt = 0.24, Z = z - 0.92, v = y * cos(tilt) + Z * sin(tilt), n = Z * cos(tilt) - y * sin(tilt);
  begin();
  add(smax(cap(x, y, z, 0.76, 0.04, 0, 1.3), n + 0.04, 0.03), 0);
  if (n > -0.5) {
    // The face hangs over the edges of the key, frayed along the bottom.
    const f = rect(x, v - 0.02, 0.84, 0.9, 0.16);
    if (f > 0.6) return dist();
    const rag = 0.2 * (noise(x * 7, v * 7, 2, 3) - 0.5);
    add(smax(f + 0.02 * n, max(n - 0.1, -0.2 - n + rag), 0.07), 1);
    if (n < -0.08 || (v < -0.72 && n < 0.05)) paint(-1, 9);
    if (material() === 9 && dist() < 0.05) swell(0.045 * (noise(x * 13, v * 13, n * 5, 4) - 0.4));
    if (n > -0.1) {
      melt(egg(x, v - 0.1, n - 0.04, 0.76, 0.8, 0.14), 0.06, 1);
      // Bare socket on the right, ringed by folds, with a green point deep inside.
      melt(ring(x - 0.34, v - 0.5, n - 0.16, 0.24, 0.06), 0.05, 1);
      carve(egg(x - 0.34, v - 0.5, n - 0.26, 0.18, 0.155, 0.24), 0.02, 5);
      add(ball(x - 0.35, v - 0.5, n - 0.08, 0.075), 6);
      // Mouth cut through to the gums.
      const m = poly(x, v, lichMouth);
      carve(max(m, -0.04 - n), 0.02, 7);
      add(smax(m + 0.03, abs(n + 0.06) - 0.05, 0.03), 7);
      // Skin that is left.
      const s = poly(x, v, lichFlesh) - 0.03;
      add(smax(s, n - 0.24 + 0.05 * v * v, 0.07), 2);
      melt(egg(x + 0.14, v - 0.02, n - 0.2, 0.2, 0.12, 0.1), 0.05, 2);
      melt(ring(x + 0.34, v - 0.5, n - 0.2, 0.25, 0.05), 0.06, 2);
      add(ball(x + 0.34, v - 0.5, n - 0.17, 0.215), 3);
      if (material() === 3 && n > 0.25) { const p = hypot(x + 0.33, v - 0.5); paint(p - 0.105, 5); paint(p - 0.068, 4); }
      // Hole of the nose, then teeth: three above, five below.
      carve(max(poly(x, v, [-0.13, 0.12, 0.0, 0.34, 0.08, 0.12]), 0.08 - n), 0.02, 5);
      melt(egg(x - 0.02, v - 0.12, n - 0.2, 0.09, 0.05, 0.05), 0.02, 1);
      for (let i = 0; i < 3; i++) add(box(x - 0.12 - i * 0.11, v + 0.07 - i * 0.02, n - 0.1, 0.042, 0.07, 0.07, 0.025), 8);
      for (let i = 0; i < 5; i++) add(box(x - 0.1 - i * 0.095, v + 0.44, n - 0.1, 0.038, 0.052, 0.07, 0.022), 8);
    }
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17161a' } });

// --- DRiiiP Keys: Blank ----------------------------------------------------------------------------
// The maker's own blank: a tall key with soft edges and a thick triangle, point up, set on the top.

model('13d50b2c', 'DRiiiP Keys', 'Blank', 'body top mark', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.73, 0.08, 0.03, 1.2), 0);
  if (z > 0.55) paint(-1, 1);
  if (z > 0.9) {
    const h = z - 1.18, t = poly(x, y, [-0.58, -0.36, 0.58, -0.36, 0, 0.66]);
    add(smax(t - 0.02, max(-0.1 - h, h - 0.17), 0.05), 2);
  }
  return dist();
}, { step: 0.75 });

// --- DRiiiP Keys: Bleblublubleu v2 ---------------------------------------------------------------------------------
// The second Bleblublubleu: pebbled hide on the sides, and three eyes in teardrop hollows that all fan out from the
// nose. The mouth sags at one corner.

const bleblu2Lips = [-0.78, -0.24, -0.5, -0.1, 0.04, -0.12, 0.55, -0.06, 0.86, -0.14, 0.96, -0.38, 0.88, -0.7, 0.56, -0.62, 0.05, -0.47, -0.45, -0.55, -0.72, -0.62, -0.86, -0.44];

model('a7988e0c', 'DRiiiP Keys', 'Bleblublubleu v2', 'body mouth tooth gold eye pupil patch', { mouth: 'body', patch: 'body', tooth: 'eye', gold: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.12, 0.3, 0.14), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (n < 0.14 && dist() < 0.05) {
    const a = z > 1.05 ? x : ax > abs(y) ? y : x, b = z > 1.05 ? y : z;
    swell((z > 1.05 ? 0.012 : 0.022) * sin(a * 29 + (sin(b * 29) > 0 ? 1.5 : 0)) * sin(b * 29));
  }
  if (n > 0) {
    // The snout runs down from between the eyes into the upper lip.
    melt(limb(x, v, n, 0, 0.34, 0.24, 0, 0.02, 0.26, 0.12, 0.2), 0.2, 0);
    const e = poly(x, v, bleblu2Lips);
    melt(hypot(max(e - 0.03, 0), n - 0.32) - 0.15, 0.08, 0);
    melt(egg(x, v - 0.86, n - 0.12, 0.27, 0.24, 0.26), 0.1, 0);
    if (v > 0.02) {
      const side = limb(ax, v, 0, 0.5, 0.3, 0, 0.84, 0.42, 0, 0.13, 0.19), mid = limb(x, v, 0, 0, 0.58, 0, 0, 0.88, 0, 0.12, 0.19), d = min(side, mid);
      melt(hypot(d - 0.02, n - 0.32) - 0.065, 0.05, 0);
      carve(max(d + 0.03, (mid < side ? 0.24 : 0.2) - n), 0.03, 6);
      if (material() === 6) swell(0.008 * sin((mid < side ? x : v) * 60));
      add(ball(x + 0.54, v - 0.3, n - 0.33, 0.165), 4);
      add(ball(x - 0.52, v - 0.3, n - 0.33, 0.165), 4);
      add(ball(x, v - 0.6, n - 0.33, 0.155), 4);
      if (material() === 4) paint(max(min(hypot(x + 0.53, v - 0.32), hypot(x - 0.51, v - 0.32), hypot(x, v - 0.62)) - 0.066, 0.4 - n), 5);
    } else if (e < 0.25) {
      carve(max(e, 0.02 - n), 0.05, 1);
      const a = every(x - 0.03, 7, 0.205), i = round((x - 0.03) / 0.205), h = 0.14 + 0.02 * sin(i * 2.3);
      add(box(a, v + 0.29 + 0.1 * x * x + 0.012 * sin(i * 4), n - 0.2 + 0.1 * x * x, 0.098, h + 0.02, 0.14, 0.04), i === -2 || i === 3 ? 3 : 2);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f2ee', pupil: '#17151a' } });

// --- Fraktal Kaps: Micro Birb ----------------------------------------------------------------------------------------
// A little glass bird: round body, round head with bulging eyes, stub wings and a ribbed tail held up behind.

model('398101f5', 'Fraktal Kaps', 'Micro Birb', 'body head eye beak wing tail', { head: 'body', eye: 'head', beak: 'eye', wing: 'body', tail: 'wing' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(egg(x, y + 0.3, z - 0.55, 0.62, 0.64, 0.56), 0);
  melt(limb(x, y, z, 0, 0.0, 0.68, 0, 0.42, 0.9, 0.42, 0.16), 0.15, 0);
  // Tail: a fan that opens backwards and up.
  const p = (y - 0.36) * 0.86 + (z - 0.9) * 0.51, q = (z - 0.9) * 0.86 - (y - 0.36) * 0.51;
  if (p > -0.15) {
    const fan = max(limb(x, p, 0, 0, 0.0, 0, 0, 0.46, 0, 0.12, 0.4), -p);
    melt(smax(fan, abs(q) - 0.075 - 0.025 * cos(x / (0.12 + 0.6 * p) * 7), 0.06), 0.08, 5);
  }
  melt(ball(x, y + 0.46, z - 1.24, 0.45), 0.08, 1);
  // Wings lie along the flanks, tips up.
  const a = (y - 0.06) * 0.9 + (z - 0.62) * 0.44, b = (z - 0.62) * 0.9 - (y - 0.06) * 0.44;
  melt(egg(ax - 0.55 + 0.25 * a, a, b, 0.13, 0.33, 0.2), 0.03, 4);
  melt(ball(ax - 0.34, y + 0.7, z - 1.3, 0.165), 0.03, 2);
  melt(limb(x, y, z, 0, -0.84, 1.18, 0, -1.14, 1.2, 0.165, 0.045), 0.03, 3);
  return max(dist(), -z);
}, { step: 0.75 });

// --- Fraktal Kaps: Sunken SkEarleton ----------------------------------------------------------------------------------
// SkEarleton’s split head, sunk into the glossy top of a plain key: a smoky face with one eye and half a moustache on
// the left, the skull with its square socket on the right, black gaps below.

const skearlSkull = [-0.09, 0.7, 0.62, 0.7, 0.66, 0.1, 0.62, -0.16, 0.36, -0.14, 0.24, -0.3, 0.2, -0.72, 0.02, -0.72, 0.0, -0.55, -0.09, -0.5];
const skearlTache = [-0.09, 0.0, -0.28, 0.03, -0.42, -0.05, -0.62, 0.02, -0.56, -0.1, -0.62, -0.13, -0.54, -0.2, -0.6, -0.25, -0.36, -0.26, -0.24, -0.2, -0.09, -0.24];

model('57b27c9', 'Fraktal Kaps', 'Sunken SkEarleton', 'body skin skull socket eye tache tip tooth pad hem', { skull: 'body', socket: 'skull', tache: 'eye', tip: 'tache', tooth: 'eye', pad: 'body', hem: 'body' }, (x, y, z) => {
  const q = clamp(z / 1.12), r = 0.1 + 0.05 * q, w = y - 0.05 * q, a = abs(x) - 1 + 0.27 * q + r, b = abs(w) - 1 + 0.25 * q + r;
  begin();
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.9, (z - 1.12 - 0.05 * w) * 0.95, 0.07), -z, 0.04), 0);
  if (dist() > 0.1) return dist();
  // The clear hem, with the black running into it.
  paint(z - 0.15 - 0.05 * sin(x * 5 + y * 3) - 0.04 * sin(x * 13 - y * 9), 9);
  // Skull color also bleeds over the right edge.
  if (z < 1.08 && x > abs(y) && noise(y * 3, z * 2.2, 1, 5) + 0.25 * noise(y * 11, z * 11, 1, 6) > 0.8 - 0.2 * z + 0.45 * w) paint(0.3 - z, 2);
  if (z > 1.0 && rect(x, w, 0.67, 0.69, 0.08) < 0) {
    if (x < -0.09 && w > -0.62) paint(-1, 1);
    paint(poly(x, w, skearlSkull), 2);
    // Socket and brow bone.
    const s = rect(x - 0.24, w - 0.2, 0.2, 0.19, 0.07);
    if (material() === 2) { raise(abs(s - 0.03) - 0.03, 0.03, 2); sink(s, 0.07, 3); }
    // Eye between its lids.
    const e = max(disc(x + 0.36, w - 0.03, 0.22, 0.2), disc(x + 0.36, w - 0.29, 0.22, 0.2));
    sink(max(e - 0.03, -e - 0.02), 0.04, 0, 0.02);
    raise(disc(x + 0.36, w - 0.16, 0.13, 0.1), 0.03, 4);
    paint(max(hypot(x + 0.36, w - 0.17) - 0.045, 1.05 - z), 0);
    raise(poly(x, w, skearlTache), 0.04, x < -0.36 ? 6 : 5);
    // Teeth, big and uneven.
    const tooth = min(rect(x + 0.46, w + 0.42, 0.06, 0.08, 0.04), rect(x + 0.26, w + 0.45, 0.12, 0.13, 0.06), rect(x - 0.02, w + 0.4, 0.12, 0.1, 0.05), rect(x - 0.21, w + 0.36, 0.05, 0.09, 0.04), rect(x - 0.02, w + 0.6, 0.1, 0.06, 0.04));
    sink(max(tooth - 0.035, -tooth), 0.03, 0, 0.02);
    raise(tooth, 0.045, 7);
    raise(rect(x + 0.61, w + 0.26, 0.08, 0.3, 0.07), 0.04, 8);
  }
  return dist();
}, { step: 0.7 });

// --- Klaykaps: Brownie ------------------------------------------------------------------------------------------------
// A square of brownie: crumbly sides, a thin shiny crust that hangs over the edge and a crack in the middle.
// The other one comes with a scoop of ice cream, chocolate sauce and nuts.

const brownieCake = (x, y, z) => {
  const f = noise(x * 8, y * 8, z * 8, 5), g = noise(x * 2.2, y * 2.2, z * 2.2, 9);
  add(smax(rect(x, y, 0.94, 0.94, 0.08), z - 0.86, 0.05), 0);
  if (dist() > 0.14) return;
  if (dist() < 0.09) { swell(0.13 * (f - 0.5) + 0.07 * (g - 0.5)); if (f < 0.42) paint(-1, 1); }
  // Crust.
  const edge = rect(x, y, 0.955, 0.955, 0.1) - 0.07 * (noise(x * 3, y * 3, 1, 4) - 0.5) - 0.03 * (f - 0.5), low = 0.8 + 0.12 * (noise(x * 5, y * 5, 2, 8) - 0.5);
  add(smax(smax(edge, z - 0.97 - 0.05 * (g - 0.5) - 0.05 * (noise(x * 4, y * 4, 3, 2) - 0.5) - 0.012 * (noise(x * 10, y * 10, 3, 6) - 0.5), 0.05), low - z, 0.03), 2);
};
const BROWNIE_SAUCE = [-0.5, -0.28, -0.38, -0.02, -0.16, 0.2, 0.12, 0.24, 0.3, 0.1];
const BROWNIE_SAUCE2 = [-0.36, -0.04, -0.1, -0.08, 0.2, -0.16, 0.38, -0.12, 0.48, -0.34, 0.42, -0.56];
const BROWNIE_NUTS = [[-0.3, 0.16], [0.02, 0.2], [0.27, 0.19], [-0.2, -0.02], [0.02, -0.17], [0.3, -0.07], [0.51, -0.26], [-0.42, -0.2], [0.12, 0.04]];
const brownieLine = (x, y, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, y, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

const browniePlain = (x, y, z) => {
  begin();
  brownieCake(x, y, z);
  if (z > 0.8 && dist() < 0.1) {
    // The crack in the middle and a chip out of one edge.
    const k = 0.07 * (noise(x * 9, y * 9, 1, 3) - 0.5);
    carve(max(min(disc(x - 0.02, y - 0.06, 0.15, 0.12), disc(x - 0.8, y + 0.02, 0.17, 0.06), line(x, y, -0.02, 0.1, -0.12, 0.3, 0.02)) + k, 0.88 - z), 0.03, 1);
  }
  return max(dist(), -z);
};
const brownieScoop = (x, y, z) => {
  begin();
  brownieCake(x, y, z);
  if (z > 0.4) {
    const r = hypot(x, y - 0.04), a = atan2(y - 0.04, x), h = z - 0.97, f = noise(x * 6, y * 6, z * 6, 3);
    // Melted puddle, the scoop in two rough tiers, and one drip over the corner.
    const flow = max(0, 1 - 2.4 * abs(a + 0.72));
    add(smax(r - 0.76 - 0.05 * sin(a * 4 + 0.6) - 0.04 * sin(a * 7 + 2) - 0.5 * flow * flow, abs(h) - 0.06, 0.06), 3);
    melt(egg(x, y - 0.04, h - 0.02, 0.66, 0.64, 0.5), 0.1, 3);
    melt(egg(x + 0.02, y - 0.08, h - 0.44, 0.44, 0.42, 0.5), 0.12, 3);
    add(tube(x, y, z, [0.96, -0.78, 0.98, 0.09, 1.0, -0.8, 0.78, 0.055, 1.01, -0.8, 0.5, 0.05]), 3);
    if (dist() < 0.08 && material() === 3 && h > 0.12) swell(0.1 * (f - 0.5) + 0.04 * (noise(x * 13, y * 13, z * 13, 8) - 0.5));
    if (dist() < 0.12 && h > 0.05) {
      raise(min(brownieLine(x, y, BROWNIE_SAUCE, 0.062), brownieLine(x, y, BROWNIE_SAUCE2, 0.062)), 0.04, 4);
      for (const [i, j] of BROWNIE_NUTS) if (abs(x - i) < 0.1 && abs(y - j) < 0.1) raise(disc(x - i, y - j, 0.045), 0.08, 5, 0.02);
    }
  }
  return max(dist(), -z);
};

model('95b2fde7', 'Klaykaps', 'Brownie', 'body crumb crust cream sauce nut', { crumb: 'body', sauce: 'crumb' }, browniePlain, { step: 0.4, defaults: { cream: '#f2ece0', nut: '#d8a860' }, shapes: {
  scoop: { map: brownieScoop, of: (name) => name === 'Oomphy' },
} });

// --- Klaykaps: Tori-o-nigiri --------------------------------------------------------------------------------------------
// The rice-ball chick: a round coral beak high up, a black tuft on the forehead, wing tips holding on to a wide sheet of nori.

model('a40cc42d', 'Klaykaps', 'Tori-o-nigiri', 'body nori beak eye tuft wing', { eye: 'nori', tuft: 'nori', wing: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.18, 1.12, 0.22, 0.18), 0);
  if (n > -0.4) {
    raise(rect(x, v + 0.76, 0.7, 0.7, 0.06), 0.045, 1);
    if (material() === 1 && dist() < 0.05) swell(0.02 * (noise(x * 9, v * 9, 1, 6) - 0.5));
    // Beak: round, with a slit across it.
    add(egg(x, v - 0.34, n - 0.24, 0.34, 0.31, 0.22), 2);
    if (material() === 2) carve(max(abs(v - 0.32 - 0.25 * x * x) - 0.012, 0.24 - n), 0.05, 2);
    add(egg(ax - 0.61, v - 0.27, n - 0.21, 0.14, 0.11, 0.09), 3);
    // Tuft: two lobes that meet in a point.
    add(limb(x, v, n, -0.32, 0.93, 0.19, -0.1, 0.85, 0.25, 0.1, 0.13), 4);
    add(limb(x, v, n, 0.06, 0.98, 0.18, -0.08, 0.85, 0.25, 0.12, 0.12), 4);
    add(limb(ax, v, n, 0.9, -0.3, 0.12, 0.56, -0.25, 0.27, 0.14, 0.135), 5);
  }
  return dist();
}, { step: 0.75, defaults: { nori: '#17171b' } });

// --- Lilith Project: Sachiel ----------------------------------------------------------------------------------------------
// A two-color key, the top color dripping down the front, and on it the round mask with the bent beak, turned aside.

const SACHIEL_DRIPS = [[-0.78, 0.66, 0.1], [-0.55, 0.52, 0.09], [-0.3, 0.63, 0.1], [-0.08, 0.47, 0.085], [0.16, 0.6, 0.1], [0.4, 0.5, 0.09], [0.66, 0.68, 0.1]];

model('77fe847', 'Lilith Project', 'Sachiel', 'body base mask hole', { base: 'body', mask: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0.03, 1.16), 1);
  if (dist() < 0.12) {
    let d = 1.0 - z;
    if (y < -0.6 && z > 0.3) { d = 0.83 - z; for (const [a, b, r] of SACHIEL_DRIPS) d = min(d, line(x + 0.12 * (0.7 - z), z, a, 0.95, a, b + 0.04, r)); }
    raise(d, 0.022, 0, 0.02);
  }
  if (z > 0.9) {
    const X = x - 0.1, Y = y - 0.17, p = X * 0.83 - Y * 0.56, q = Y * 0.83 + X * 0.56, h = z - 1.12;
    add(egg(p, q, h, 0.54, 0.47, 0.34), 2);
    // Beak: a ridge that starts between the eyes and hooks to one side.
    melt(limb(p, q, h, 0.02, -0.06, 0.14, 0.0, -0.4, 0.08, 0.2, 0.15), 0.14, 2);
    melt(limb(p, q, h, 0.0, -0.38, 0.07, -0.07, -0.86, 0.04, 0.155, 0.04), 0.08, 2);
    const a = abs(p + 0.01) - 0.25;
    carve(max(hypot(a, q + 0.02) - 0.095, 0.08 - h), 0.03, 3);
  }
  return dist();
}, { step: 0.7, defaults: { hole: '#1a1014' } });

// --- Lilith Project: Sachiel: V2 --------------------------------------------------------------------------------------------
// The mask half melted into a dished key: one eye left, the beak running down into a corner, ink in every crack and a
// black gap where the other half was.

const SACHIEL2_GAP = [0.02, 0.46, 0.16, 0.42, 0.26, 0.24, 0.42, 0.08, 0.6, 0.0, 1.2, -0.06, 1.2, -1.1, 0.72, -1.1, 0.56, -0.72, 0.4, -0.38, 0.22, -0.06, 0.12, 0.24];
const SACHIEL2_CRACK = [-0.6, 0.36, -0.62, 0.14, -0.55, -0.02, -0.52, 0.12, -0.46, 0.3, -0.5, 0.08, -0.52, -0.1, -0.58, -0.1, -0.52, -0.26, -0.4, -0.44, -0.45, -0.24, -0.5, -0.06, -0.54, 0.02, -0.58, 0.14];
const SACHIEL2_FOLD = [-0.4, 0.0, -0.24, -0.2, 0.02, -0.28, 0.28, -0.36, 0.42, -0.5];

model('a034166c', 'Lilith Project', 'Sachiel - V2', 'body mask ink', { mask: 'body' }, (x, y, z) => {
  const w = y - 0.03;
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.1, 1.18), 0);
  if (z > 0.7) {
    const h = z - 1.08;
    melt(egg(x + 0.14, w - 0.14, h + 0.02, 0.4, 0.4, 0.3), 0.04, 1);
    melt(tube(x, w, h, [-0.02, 0.36, 0.12, 0.09, 0.14, 0.12, 0.17, 0.12, 0.3, -0.24, 0.1, 0.1, 0.5, -0.64, 0.01, 0.05]), 0.07, 1);
    sink(max(abs(hypot(x + 0.14, w - 0.14) - 0.42) - 0.03, x - 0.05), 0.04, 0, 0.04);
    carve(max(hypot(x + 0.13, w - 0.08) - 0.105, 0.0 - h), 0.02, 2);
    if (dist() < 0.06) {
      const g = 0.05 * (noise(x * 9, w * 9, 1, 4) - 0.5);
      sink(poly(x, w, SACHIEL2_GAP) + g, 0.05, 2);
      sink(poly(x, w, SACHIEL2_CRACK) + g, 0.03, 2);
      let d = 9; for (let i = 2; i < SACHIEL2_FOLD.length; i += 2) d = min(d, line(x, w, SACHIEL2_FOLD[i - 2], SACHIEL2_FOLD[i - 1], SACHIEL2_FOLD[i], SACHIEL2_FOLD[i + 1], 0.022));
      sink(min(d, disc(x + 0.04, w + 0.42, 0.035)) + g, 0.03, 2);
    }
  }
  return dist();
}, { name: 'Sachiel: V2', step: 0.7, defaults: { ink: '#121014' } });

// --- Lo-Ki Caps: Squidroe ------------------------------------------------------------------------------------------------------
// A squid that is all mantle: a tall blunt cone, two narrow cross eyes, and folds that fan out into a hem of stubby arms.

const SQUIDROE_SIDE = [-0.9, 1.28, 0.08, 1.28, 0.22, 1.2, 0.42, 0.94, 0.64, 0.5, 0.82, 0.12, 0.91, -0.24, 0.9, -0.55, 0.8, -0.78, 0.4, -0.86, -0.9, -0.86];
// Arms: x, how far down, depth of the tip.
const SQUIDROE_HEM = [[0.12, -0.9, 0.14], [0.36, -0.88, 0.11], [0.59, -0.8, 0.05], [0.79, -0.63, 0.0]].map(([a, b, c]) => {
  const at = (x, v, r) => [x, v, 0.455 - 0.32 * x * x - 0.12 * v * v - r, r];
  return [...at(a * 0.6, -0.06, 0.07), ...at(a * 0.86, b * 0.55, 0.125), a, b, c, 0.155];
});

model('9648735c', 'Lo-Ki Caps', 'Squidroe', 'body eye tear', { eye: 'body', tear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const side = poly(ax, v, SQUIDROE_SIDE), top = 0.44 - 0.32 * ax * ax - 0.12 * v * v;
  add(smax(smax(side, (n - top) * 0.8, 0.28), max(-z, y - 0.98), 0.05), 0);
  if (dist() > 0.4) return dist() * 0.8;
  // The arms: rounded folds that start under the eyes and widen towards the hem.
  if (v < 0.2) for (const p of SQUIDROE_HEM) melt(tube(ax, v, n, p), 0.05, 0);
  if (n > 0) {
    // Eyes: a slit under a sharp lid, inner ends low.
    const p = (ax - 0.3) * 0.94 + (v - 0.29) * -0.34, q = (v - 0.29) * 0.94 + (ax - 0.3) * 0.34;
    melt(limb(p, q, n, -0.2, 0.09, 0.36, 0.2, 0.09, 0.32, 0.05), 0.06, 0);
    carve(max(disc(p, q, 0.2, 0.07), q - 0.05, 0.28 - n), 0.02, 1);
    paint(disc(ax - 0.68, v - 0.12, 0.11, 0.13), 2);
  }
  return dist() * 0.9;
}, { step: 0.7 });

// --- Lo-Ki Caps: TiKey -----------------------------------------------------------------------------------------------------------
// A tiki carved from a block: rhinestone eyes, a gaping mouth with a fat red tongue, and a white headdress that comes
// down to a point on the forehead, with two slabs of wood set into it.

const TIKEYC = cos(1), TIKEYS = sin(1);
const TIKEY_SLAB = [0.2, 0.88, 0.14, 0.5, 0.26, 0.22, 0.52, 0.1, 0.92, 0.26, 0.9, 0.5, 0.64, 0.8];
const TIKEY_CUTS = [[-0.86, 0.3, -0.84, -0.5], [-0.3, 0.38, -0.27, 0.02], [-0.12, 0.34, -0.14, -0.02], [0.12, 0.34, 0.1, 0.0], [0.27, 0.4, 0.24, 0.05], [0.66, -0.12, 0.56, -0.95], [0.8, 0.2, 0.7, -0.6], [-0.64, -0.2, -0.62, -0.9], [0.9, -0.1, 0.86, -0.9]];

model('52ba968f', 'Lo-Ki Caps', 'TiKey', 'body white slab eye shine mouth tongue', { slab: 'body', shine: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * TIKEYC + Z * TIKEYS, n = Z * TIKEYC - y * TIKEYS;
  begin();
  const w = 1 - 0.08 * z, side = rect(x, y, w, w, 0.1);
  add(smax(smax(side, z - 1.34, 0.08), max(n - 0.5, -z), 0.1), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (dist() < 0.06) swell(0.036 * (noise(ax > 0.9 && n < 0.4 ? y * 10 : x * 10, z * 1.5, 1, 7) - 0.5));
  // Headdress.
  if (z > 0.7) {
    const hem = n > 0.3 ? 0.22 + min(1.1 * ax, 0.3 + 0.08 * ax) - v : 0.94 + 0.08 * sin(y * 4 + 1) - z;
    raise(hem, 0.055, 1, 0.05);
    if (material() === 1 && dist() < 0.05 && ax > 0.6) swell(0.02 * sin(y * 30));
    if (z > 1.1) {
      raise(poly(ax, y, TIKEY_SLAB) + 0.02, 0.1, 2, 0.1);
      if (material() === 2) sink(abs(every(ax - 0.6 + 0.15 * y, 5, 0.15)) - 0.012, 0.04, 2, 0.02);
    }
  }
  if (n > 0.2) {
    for (const [a, b, c, d] of TIKEY_CUTS) if (abs(x - a) < 0.2 && material() === 0) sink(line(x, v, a, b, c, d, 0.016), 0.05, 0, 0.03);
    // Mouth: a ragged hole, the tongue to the left in it.
    const m = max(disc(x + 0.02, v + 0.56, 0.46, 0.4), -v - 0.92) + 0.03 * sin(x * 21);
    melt(hypot(max(m, 0) - 0.03, n - 0.5) - 0.05, 0.05, 0);
    carve(max(m, 0.24 - n), 0.03, 5);
    add(smax(rect(x + 0.13, v + 0.68, 0.32, 0.38, 0.28), abs(n - 0.42) - 0.13 + 0.25 * (x + 0.13) * (x + 0.13), 0.12), 6);
    if (material() === 6) sink(min(abs(x + 0.14) - 0.01, abs(abs(x + 0.14) - 0.14) - 0.008), 0.02, 6, 0.02);
    // Rhinestones.
    const e = hypot(ax - 0.6, v - 0.14);
    add(smax(e - 0.22, abs(n - 0.52) - 0.09 + 0.3 * max(e - 0.1, 0), 0.02), 3);
    if (material() === 3) paint(max(poly(x < 0 ? x + 0.6 : x - 0.6, v - 0.14, [0.02, 0.02, -0.26, 0.1, -0.24, -0.14, -0.04, -0.24]), 0.4 - n), 4);
  }
  return dist();
}, { step: 0.6, defaults: { white: '#f4f1ec', mouth: '#2a1410' } });

// --- Mad Labs Keycaps: Visitor V2 --------------------------------------------------------------------------------------------------
// The alien is behind glass now: a bulging many-sided window with a pane grid, almond eyes low down in it, slats over
// the top and two horns on the back corners of the capsule.

const VISITOR2_PANE = [-0.1, 0.72, 0.44, 0.72, 0.68, 0.26, 0.7, 0.0, 0.42, -0.6, -0.1, -0.6];

model('4c2ab5ff', 'Mad Labs Keycaps', 'Visitor V2', 'body frame head eye plate glass', { frame: 'body', head: 'body', eye: 'head', plate: 'frame', glass: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.9, 0.04, 1.2, 0.34, 0.06);
  if (b > 0.7) return b - 0.55;
  add(b, 0);
  if (dist() < 0.08) {
    if (ax > 0.86 && n < 0.3) {
      // Sides: the round vent, a box under it and plates.
      const r = hypot(y - 0.12, z - 0.56), a = atan2(z - 0.56, y - 0.12);
      if (r < 0.4) swell(r > 0.3 ? 0.05 : r > 0.25 ? -0.05 : r < 0.1 ? 0.03 : abs(sin(a * 3)) < 0.35 ? 0.02 : -0.05);
      else swell(abs(z - 0.3 - 0.1 * y) < 0.03 || abs(y + 0.42) < 0.03 ? -0.05 : rect(y + 0.62, z - 0.34, 0.14, 0.16) < 0 ? 0.05 : 0);
    } else if (y < -0.7 && n < 0.2) swell(abs(ax - 0.55) < 0.05 ? 0.05 : abs(z - 0.42) < 0.025 ? -0.04 : 0);
  }
  if (n > -0.35) {
    const h = poly(ax, v, VISITOR2_PANE);
    if (n > 0) {
      add(smax(h - 0.13, abs(n - 0.32) - 0.12, 0.04), 1);
      // Ribs fan over the lower corners.
      const q = ax - 0.78, w = v + 0.52, d = rect(q * 0.86 - w * 0.5, w * 0.86 + q * 0.5, 0.12, 0.27, 0.04), s = (w * 0.86 + q * 0.5) * 52;
      add(smax(d, abs(n - 0.3) - 0.1 - 0.024 * sin(s), 0.03), 1);
      // The latch at the bottom.
      add(smax(rect(x, v + 0.78, 0.36, 0.13, 0.03), n - 0.5, 0.03), 4);
      if (material() === 4) sink(max(abs(rect(x, v + 0.78, 0.22, 0.07, 0.02)) - 0.016, 0.3 - n), 0.04, 4, 0.02);
    }
    // Horns on the back corners.
    add(smax(rect(ax - 0.82, v - 0.86, 0.11, 0.3, 0.08), abs(n - 0.2) - 0.3, 0.1), 1);
    melt(limb(ax, v, n, 0.82, 0.9, 0.36, 0.86, 1.14, 0.46, 0.12, 0.07), 0.06, 1);
    // Slats between them.
    if (v > 0.76 && ax < 0.7 && dist() < 0.06) swell(0.03 * sin((v - 0.76) * 48));
    if (h < 0.1) {
      const t = 0.34 + 0.16 * smooth(0.75, 0.0, hypot(x, v * 0.9)) - n;
      carve(max(h, -0.22 - n), 0.02, 5);
      add(max(h, -t), 2);
      if (material() === 2 && n > 0.2) {
        // The clear strip at the top, the panes, the eyes.
        if (v > 0.44) { paint(-1, 5); }
        const g = min(abs(ax - 0.36 + 0.1 * v), abs(v - 0.42), max(abs(v - 0.06 - 0.12 * ax), ax - 0.36)) - 0.014;
        const p = (ax - 0.3) * 0.96 + (v + 0.17) * 0.28, q = (v + 0.17) * 0.96 - (ax - 0.3) * 0.28, e = disc(p, q, 0.21, 0.115);
        if (e < 0) paint(-1, 3); else if (g < 0) paint(-1, 5);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Jelly Key: Dessert Boutique ----------------------------------------------------------------------------------------------------
// Little square glasses, each filled with another dessert: a soda with ice, mint and berries, a cake under rosettes of
// cream, or a whipped smoothie. All of them stand in the same thick glass with rounded corners.

const dessertGlass = (x, y, z, waist, flutes) => {
  const w = 0.97 - waist * sin(clamp(z / 1.16) * PI), side = rect(x, y, w, w, 0.34);
  add(smax(smax(side, z - 1.16, 0.09), -z, 0.05), 0);
  if (flutes && z < 0.62 && z > 0.12 && dist() < 0.05) swell(-0.05 * smooth(0.06, 0.0, abs(every(abs(x) > abs(y) ? y : x, 4, 0.42) - 0.21)) * smooth(0.62, 0.5, z));
  return side;
};
/** A leaf from one point to another: pointed, toothed at the edge, creased along the middle. */
const dessertLeaf = (x, y, z, [a, b, c, dx, dy, dz, wide]) => {
  const len = hypot(dx, dy, dz), flat = hypot(dx, dy), px = x - a, py = y - b, pz = z - c;
  const t = (px * dx + py * dy + pz * dz) / len, s = (px * dy - py * dx) / flat, u = (pz * flat - ((px * dx + py * dy) / flat) * dz) / len;
  const k = clamp(t / len), h = wide * sin(PI * k ** 0.8) * (1 + 0.1 * sin(k * 28));
  add(smax(max((abs(s) - h) * 0.7, -t, t - len), abs(u - 0.35 * abs(s) + 0.1 * k * k) * 0.9 - 0.035, 0.02), 3);
  if (material() === 3 && abs(s) < 0.02 && dist() < 0.03) swell(-0.02);
};
const DESSERT_MINT = [[-0.36, 0.12, 1.14, -0.36, 0.56, 0.62, 0.25], [-0.32, 0.12, 1.16, 0.5, 0.42, 0.36, 0.19], [-0.36, 0.14, 1.16, -0.42, -0.2, 0.1, 0.15]];
const DESSERT_ICE = [[-0.47, -0.36, 1.04, 0.45, 0.4, 0.27], [0.46, 0.46, 1.16, 0.35, -0.55, 0.28], [0.52, -0.2, 1.02, 0.95, 0.35, 0.25], [0.12, 0.04, 1.02, 0.25, 0.3, 0.21], [0.06, 0.56, 1.06, 0.8, 0.3, 0.22], [0.42, -0.6, 0.98, 0.2, 0.25, 0.18]];
/** A berry with its little crown turned to the front. */
const dessertBerry = (x, y, z, r) => {
  add(ball(x, y, z, r), 4);
  const p = y + 0.42 * r, q = z - 0.85 * r;
  if (material() === 4) { const e = hypot(x, p, q); if (e < r * 0.42) { paint(-1, 5); swell(e < r * 0.24 ? -0.03 : 0.012); } }
};

const dessertSoda = (x, y, z) => {
  begin();
  const side = dessertGlass(x, y, z, 0, true);
  if (z < 1.1 && z > 0.6 + 0.03 * sin(x * 7 + y * 5) && side > -0.12) paint(-1, 2);
  if (z < 0.85) return dist();
  carve(max(rect(x, y, 0.82, 0.82, 0.26), 1.04 + 0.012 * sin(x * 9) * sin(y * 8) - z), 0.05, 1);
  for (const [a, b, c, turn, tip, r] of DESSERT_ICE) {
    const X = x - a, Y = y - b, Q = z - c, p = X * cos(turn) + Y * sin(turn), w = Y * cos(turn) - X * sin(turn), q = w * cos(tip) + Q * sin(tip), h = Q * cos(tip) - w * sin(tip);
    if (abs(X) < 0.5 && abs(Y) < 0.5) add(box(p, q, h, r, r, r * 0.9, 0.05), 6);
  }
  for (const l of DESSERT_MINT) dessertLeaf(x, y, z, l);
  dessertBerry(x + 0.12, y - 0.12, z - 1.2, 0.16);
  dessertBerry(x - 0.14, y + 0.5, z - 1.16, 0.19);
  return dist();
};

const DESSERT_BLACK = [[-0.24, 0.22], [0.25, 0.16], [-0.2, -0.22]];
const dessertCake = (x, y, z) => {
  begin();
  const side = dessertGlass(x, y, z, 0, false);
  // Layers of cake behind the glass.
  if (z > 0.6 && z < 1.06 && side > -0.12) { const w = z + 0.015 * sin(x * 6 + y * 4); paint(-1, abs(w - 0.86) < 0.055 || w > 1.02 ? 7 : 9); }
  if (z < 0.85) return dist();
  carve(max(rect(x, y, 0.83, 0.83, 0.28), 1.06 - z), 0.04, 9);
  // Red crumb in the middle, cream round it, a thin red edge.
  const crumb = rect(x, y, 0.36, 0.36, 0.1);
  if (dist() < 0.06 && material() === 9 && z > 1.03 && side < -0.16) { if (crumb < 0) swell(0.08 * (noise(x * 13, y * 13, 1, 4) - 0.2)); else if (side < -0.2) paint(-1, 7); }
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (i || j) {
    // Eight rosettes, piped in a spiral, a pink dot on each.
    const X = x - i * 0.535, Y = y - j * 0.535, r = hypot(X, Y);
    if (r > 0.5) continue;
    add(egg(X, Y, z - 1.08, 0.285, 0.285, 0.24) - 0.026 * cos(atan2(Y, X) + r * 40), 7);
    paint(max(disc(X, Y, 0.09, 0.065), 1.2 - z), 8);
  }
  for (const [a, b] of DESSERT_BLACK) if (hypot(x - a, y - b) < 0.4) add(ball(x - a, y - b, z - 1.2, 0.135) - 0.022 * sin((x - a) * 36) * sin((y - b) * 36) * sin(z * 36), 4);
  return dist();
};

const DESSERT_BLUE = [[-0.32, 0.44, 1.5, 0.13], [-0.08, 0.54, 1.52, 0.13], [0.14, 0.4, 1.56, 0.13], [0.34, 0.46, 1.48, 0.125], [-0.14, 0.26, 1.6, 0.14], [-0.48, 0.18, 1.46, 0.13], [-0.72, 0.06, 1.28, 0.12], [-0.42, -0.12, 1.49, 0.135]];
const DESSERT_SPRIG = [[-0.42, 0.4, 1.46, -0.3, 0.34, 0.36, 0.19], [-0.38, 0.44, 1.5, 0.32, 0.36, 0.2, 0.14]];
const dessertSwirl = (x, y, z) => {
  begin();
  dessertGlass(x, y, z, 0.07, true);
  if (z < 0.85) return dist();
  carve(max(rect(x, y, 0.84, 0.84, 0.3), 1.0 - z), 0.05, 1);
  // The whipped top: ropes that wind up to a peak.
  const r = hypot(x, y + 0.02), a = atan2(y + 0.02, x);
  add(smax(egg(x, y + 0.02, z - 1.0, 0.92, 0.92, 0.5) - 0.09 * sqrt(abs(cos(a + r * 6))), rect(x, y, 0.87, 0.87, 0.36), 0.08), 1);
  melt(limb(x, y, z, 0.06, 0.02, 1.4, 0.0, 0.02, 1.58, 0.17, 0.07), 0.08, 1);
  for (const [p, q, h, s] of DESSERT_BLUE) if (hypot(x - p, y - q) < 0.4) dessertBerry(x - p, y - q, z - h, s);
  for (const l of DESSERT_SPRIG) dessertLeaf(x, y, z, l);
  return dist();
};

// Eight more glasses, laid out from one shelf of things: strawberries, scoops, rosettes, fruit cubes, orange slices, carrots.

/** A strawberry: middle, size, the way its tip points; m its flesh, dots of the material s. The crown sits at the other end. */
const a4Straw = (x, y, z, [a, b, c, r, i0, j0, k0], m, s) => {
  const X = x - a, Y = y - b, Z = z - c;
  if (hypot(X, Y, Z) > r * 2 + 0.1) return;
  const g = hypot(i0, j0, k0), i = i0 / g, j = j0 / g, k = k0 / g, f = hypot(i, j), p = X * i + Y * j + Z * k, u = (X * j - Y * i) / f, w = Z * f - k * (X * i + Y * j) / f;
  const t = clamp((p + 0.3 * r) / (0.95 * r)), l = hypot(u, w), e = atan2(u, w), d = hypot(p + 0.3 * r - 0.95 * r * t, l) - r * (0.88 - 0.46 * t);
  add(d, m);
  if (material() === m && d < 0.03) { const n = round(5.5 * r / 0.2) * 2, q = p / 0.13, h = round(q); if (abs(q - h) < 0.26 && cos(e * n / 2 + (h & 1) * PI) > 0.72) { paint(-1, s); swell(-0.015); } }
  if (k < 0.5) add(smax(l - r * (0.42 + 0.5 * abs(cos(e * 2.5))), abs(p + 1.16 * r - 0.42 * l * l / r) - 0.035, 0.03) * 0.8, 3);
};
/** A scoop of ice cream, scraped into rough ridges. */
const a4Scoop = (x, y, z, r, m, dark = m) => {
  const d = egg(x, y, z, r, r, r * 0.9);
  if (d > 0.1) { add(d - 0.04, m); return; }
  const g = abs(sin(z * 13 + 1.6 * sin(x * 7 + y * 4) + 2 * noise(x * 5, y * 5, z * 5, 7)));
  add(d - 0.045 * g - 0.02 * noise(x * 15, y * 15, z * 15, 3), g < 0.3 ? dark : m);
};
/** A dab of cream piped in a spiral. */
const a4Dab = (x, y, z, r, h, m, turn = 40) => { const l = hypot(x, y); add(l > r + 0.2 ? egg(x, y, z, r, r, h) : egg(x, y, z, r, r, h) - 0.1 * r * cos(atan2(y, x) + l * turn), m); };
/** A round slice of fruit standing up: middle, radius, the way its face looks, half of it gone when `half`. 10 peel, 7 pith, 11 flesh. */
const a4Slice = (x, y, z, [a, b, c, r, turn, half]) => {
  const X = x - a, Y = y - b, Q = z - c, p = X * cos(turn) + Y * sin(turn), N = Y * cos(turn) - X * sin(turn), n = N * 0.88 - Q * 0.47, q = Q * 0.88 + N * 0.47, l = hypot(p, q);
  if (l > r + 0.4 || abs(n) > 0.5) return;
  const d = max(l - r, half === 1 ? -p : half === 2 ? -q : half === 3 ? p : -9), e = atan2(q, p);
  add(smax(d, abs(n) - 0.09, 0.04), 10);
  if (material() === 10 && dist() < 0.05 && l < r * 0.86) { const o = half && half !== 2 ? abs(p) : half ? abs(q) : 9; paint(-1, l > r * 0.74 || abs(sin(e * 2.5 + 0.8)) * l < 0.035 || o < 0.03 ? 7 : 11); }
};
/** A carrot with rings scored round it and a tuft of green: from its thick end to its tip. */
const a4Carrot = (x, y, z, [a, b, c, i, j, k, r]) => {
  const d = limb(x, y, z, a, b, c, i, j, k, r, r * 0.55), t = ((x - a) * (i - a) + (y - b) * (j - b) + (z - c) * (k - c)) / hypot(i - a, j - b, k - c);
  add(d < 0.06 ? d + 0.03 * smooth(0.55, 1, abs(cos(t * 18 + 2 * (x + y)))) : d, 4);
  const p = x - a + (i - a) * 0.75, q = y - b + (j - b) * 0.75, h = z - c + (k - c) * 0.75, e = ball(p, q, h, 0.13);
  add(e < 0.08 ? e - 0.04 * sin(x * 30) * sin(y * 30) * sin(z * 30) : e, 3);
};
const a4Cube = (x, y, z, [a, b, c, r, turn], m) => { const X = x - a, Y = y - b, p = X * cos(turn) + Y * sin(turn), q = Y * cos(turn) - X * sin(turn), h = z - c + 0.3 * p; if (hypot(X, Y, z - c) < r * 2 + 0.3) add(box(p, q, h, r, r * 0.8, r * 0.75, 0.05), m); };
/** The glass filled up to z = level; tint is what shows through the wall down to z = low. */
const a4Glass = (x, y, z, waist, flutes, low, tint, level, fill) => {
  const side = dessertGlass(x, y, z, waist, flutes);
  if (z < 1.09 && z > low + 0.03 * sin(x * 7 + y * 5) && side > -0.12) paint(-1, tint);
  if (z > 0.8) carve(max(rect(x, y, 0.84, 0.84, 0.3), level - z), 0.05, fill);
  return side;
};

const A4_STRAWS = [[-0.17, 0.42, 1.3, 0.4, 0.15, -0.5, -0.3], [-0.5, -0.2, 1.3, 0.31, -0.12, 0.75, -0.5], [0.6, 0.48, 1.26, 0.3, -0.2, -0.7, -0.6], [0.36, -0.42, 1.12, 0.36, 0.05, 0.3, 0.9], [0.68, 0.0, 1.06, 0.28, 0, 0.3, 0.9], [-0.12, -0.6, 1.0, 0.22, 0.1, 0.4, 0.9]];
const A4_STRAWLEAF = [[-0.6, -0.42, 1.2, -0.3, -0.3, 0.02, 0.17], [-0.62, -0.36, 1.2, -0.34, 0.12, 0.1, 0.15], [-0.56, -0.5, 1.2, 0.02, -0.34, -0.02, 0.15]];
/** Strawberries in folds of pink cream, a ribbon of syrup over them. */
const a4Strawberry = (x, y, z) => {
  begin();
  a4Glass(x, y, z, 0.05, true, 1.0, 2, 1.0, 1);
  if (z < 0.85) return dist();
  const f = x * 0.4 + y * 0.92 + 0.2 * sin(x * 4);
  add(smax(egg(x, y, z - 0.96, 0.96, 0.96, 0.32) - 0.06 * abs(cos(f * 6)), rect(x, y, 0.86, 0.86, 0.34), 0.06), 1);
  if (material() === 1 && dist() < 0.05) paint(min(abs(x - 0.36 + 0.4 * y * y - 0.1 * sin(y * 4)) - 0.07, max(abs(x + 0.3 - 0.4 * y) - 0.05, -y)), 12);
  for (const s of A4_STRAWS) a4Straw(x, y, z, s, 4, 8);
  for (const l of A4_STRAWLEAF) dessertLeaf(x, y, z, l);
  return dist();
};

const A4_AVOROPE = [-0.86, 0.1, 1.12, 0.1, -0.76, -0.34, 1.14, 0.2, -0.36, -0.68, 1.12, 0.25, 0.2, -0.68, 1.14, 0.27, 0.62, -0.34, 1.2, 0.26, 0.6, 0.2, 1.22, 0.25, 0.2, 0.62, 1.16, 0.2, -0.4, 0.7, 1.1, 0.16];
const A4_AVOMINT = [[0.38, 0.26, 1.38, 0.06, 0.32, 0.24, 0.19], [0.44, 0.2, 1.36, 0.42, 0.1, 0.18, 0.2], [0.42, 0.26, 1.34, 0.32, 0.28, 0.08, 0.16]];
/** A fan of avocado slices in a rope of green cream, a wedge of orange and mint behind. */
const a4Avocado = (x, y, z) => {
  begin();
  a4Glass(x, y, z, 0.05, true, 1.0, 2, 1.0, 1);
  if (z < 0.8) return dist();
  add(max(egg(x, y, z - 0.96, 0.84, 0.84, 0.3), 0.9 - z), 1);
  { const d = tube(x, y, z, A4_AVOROPE); add(d < 0.08 ? d - 0.028 * sin(atan2(y, x) * 5 + z * 20 + hypot(x, y) * 14) - 0.012 : d, 1); if (material() === 1 && d < 0.06) paint(-sin(atan2(y, x) * 5 + z * 20 + hypot(x, y) * 14) - 0.55, 9); }
  // Slices like shells, one inside the other, round a pit at the right.
  const d = egg(x + 0.14, y - 0.12, z - 1.14, 0.66, 0.64, 0.56), c = hypot(x - 0.42, y + 0.16, z - 1.3) / 0.13, i = c - floor(c);
  add(d - 0.035 * (1 - i), i > 0.72 ? 3 : i > 0.52 ? 1 : 11);
  a4Slice(x, y, z, [-0.6, 0.46, 1.16, 0.56, 0.5, 2]);
  for (const l of A4_AVOMINT) dessertLeaf(x, y, z, l);
  return dist();
};

const A4_MATCHALEAF = [[-0.14, 0.42, 1.2, 0.0, 0.18, 0.62, 0.16], [-0.3, -0.1, 1.36, 0.2, -0.3, -0.02, 0.14], [-0.3, 0.0, 1.34, 0.1, 0.26, 0.1, 0.13]];
/** Three scoops of matcha, chocolate sauce, a white dab with a green hat, and blocks of white chocolate with syrup. */
const a4Matcha = (x, y, z) => {
  begin();
  a4Glass(x, y, z, 0.03, true, 0.98, 2, 1.0, 12);
  if (z < 0.8) return dist();
  add(smax(egg(x - 0.2, y - 0.1, z - 1.02, 0.66, 0.66, 0.2), rect(x, y, 0.86, 0.86, 0.34), 0.05), 12);
  // White chocolate at the right front, two bands of syrup on it.
  add(smax(max(rect(x, y, 0.86, 0.86, 0.34), 0.28 + 0.6 * (y - 0.1) - x + (y < -0.4 ? 0.3 : 0)), z - 1.12 - 0.03 * sin(x * 9), 0.06), 7);
  if (material() === 7 && dist() < 0.05) paint(min(abs(x + 0.3 * y - 0.0) - 0.09, abs(y - 0.18 + 0.3 * x) - 0.12), 11);
  a4Scoop(x + 0.46, y - 0.42, z - 1.18, 0.46, 1, 5); a4Scoop(x + 0.44, y + 0.44, z - 1.12, 0.45, 1, 5); a4Scoop(x - 0.5, y - 0.56, z - 1.16, 0.4, 1, 5);
  a4Dab(x - 0.2, y - 0.08, z - 1.24, 0.42, 0.3, 13, 6);
  const X = x - 0.2, Y = y - 0.12, h = clamp((z - 1.36) / 0.5), r = hypot(X, Y);
  if (z > 1.2) add(smax(r - 0.31 * (1 - h ** 1.6) - 0.05 * abs(cos(atan2(Y, X) * 4 + h * 2)), max(1.36 - z, z - 1.86), 0.05) * 0.8, 10);
  if (material() === 10 && dist() < 0.04) paint(abs(cos(atan2(Y, X) * 4 + h * 2)) - 0.35, 3);
  for (const l of A4_MATCHALEAF) dessertLeaf(x, y, z, l);
  return dist();
};

const A4_CHOCLEAF = [[-0.44, -0.34, 1.26, -0.12, -0.12, 0.34, 0.17], [-0.42, -0.38, 1.24, 0.16, -0.26, 0.16, 0.15]];
/** Chocolate ice cream ringed by eight rosettes with a blueberry on each, a piece of a bar, white beans and two striped wafers. */
const a4Choco = (x, y, z) => {
  begin();
  a4Glass(x, y, z, 0.05, false, 1.04, 2, 1.02, 7);
  if (z < 0.85) return dist();
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (i || j) { const X = x - i * 0.56, Y = y - j * 0.56; if (hypot(X, Y) < 0.5) { a4Dab(X, Y, z - 1.12, 0.3, 0.2, 7); dessertBerry(X, Y, z - 1.38, 0.13); } }
  a4Scoop(x - 0.14, y + 0.24, z - 1.18, 0.32, 1, 12); a4Scoop(x + 0.22, y + 0.1, z - 1.2, 0.32, 1, 12); a4Scoop(x - 0.24, y - 0.16, z - 1.2, 0.32, 1, 12); a4Scoop(x + 0.02, y - 0.02, z - 1.26, 0.28, 1, 12);
  // The bar, standing on one corner behind the ice cream: p and q run along its edges.
  { const n = (y - x - 0.42) * 0.61 - 0.5 * (z - 1.53), s = (x + y) * 0.707, h = (z - 1.53) * 0.86 + (y - x - 0.42) * 0.35, p = (s + h) * 0.707, q = (h - s) * 0.707, g = max(abs(every(p, 3, 0.21)), abs(every(q, 3, 0.21))) - 0.08; if (abs(n) < 0.5) add(smax(max(abs(p), abs(q)) - 0.31, abs(n) - 0.09, 0.03) + 0.04 * smooth(-0.01, 0.015, g), g > 0 ? 12 : 9); }
  for (const [a, b, c] of [[-0.1, 0.08, 1.56], [0.08, 0.06, 1.54], [0.02, -0.12, 1.53]]) add(egg((x - a) * 0.8 + (y - b) * 0.6, (y - b) * 0.8 - (x - a) * 0.6, z - c, 0.11, 0.07, 0.06), 13);
  for (const [a, b, c, d, h] of [[-0.6, 0.2, -0.64, 0.24, 1.68], [-0.2, 0.6, -0.16, 0.66, 1.74]]) { const e = limb(x, y, z, a, b, 1.1, c, d, h, 0.105); add(max(e, z - h), sin(z * 26 + atan2(y - b, x - a)) > 0 ? 10 : 13); }
  for (const l of A4_CHOCLEAF) dessertLeaf(x, y, z, l);
  return dist();
};

const A4_MANGOS = [[-0.5, 0.02, 1.42, 0.22, 0.4], [-0.38, 0.62, 1.34, 0.26, 1.2], [0.02, 0.72, 1.36, 0.22, 0.2], [0.68, -0.12, 1.18, 0.24, 0.7], [0.5, -0.4, 1.12, 0.2, 0.2], [-0.02, -0.78, 1.1, 0.1, 0.5]];
const A4_MANGOLEAF = [[-0.66, 0.1, 1.2, -0.36, -0.12, 0.2, 0.19], [0.5, 0.5, 1.2, -0.06, 0.34, 0.42, 0.2], [0.56, 0.44, 1.2, 0.3, 0.14, 0.3, 0.19], [0.56, 0.38, 1.18, 0.38, -0.14, 0.1, 0.17]];
/** Mango ice cream with cubes of mango, slices of orange, blueberries, a strawberry, and cream with a cherry. */
const a4Mango = (x, y, z) => {
  begin();
  a4Glass(x, y, z, 0.05, false, 0.98, 2, 1.0, 1);
  if (z < 0.8) return dist();
  { const d = smax(egg(x, y, z - 0.96, 0.98, 0.98, 0.22), rect(x, y, 0.86, 0.86, 0.34), 0.05); add(d - 0.03 * noise(x * 12, y * 12, z * 12, 4), 1); }
  a4Scoop(x + 0.42, y + 0.34, z - 1.14, 0.44, 1); a4Scoop(x + 0.3, y - 0.5, z - 1.12, 0.4, 1);
  for (const c of A4_MANGOS) a4Cube(x, y, z, c, 6);
  a4Slice(x, y, z, [-0.28, 0.22, 1.42, 0.25, 0.4, 2]);
  a4Slice(x, y, z, [-0.36, -0.72, 1.2, 0.25, 0.35, 2]);
  a4Dab(x - 0.22, y - 0.28, z - 1.24, 0.4, 0.26, 7, 14);
  if (material() === 7 && z > 1.2 && dist() < 0.04) paint(abs(x * 0.5 + y - 0.42) - 0.045, 12);
  add(ball(x - 0.22, y - 0.26, z - 1.54, 0.13), 8);
  for (const l of A4_MANGOLEAF) dessertLeaf(x, y, z, l);
  a4Straw(x, y, z, [0.16, -0.62, 1.18, 0.2, 0.06, 0.8, -0.6], 8, 12);
  dessertBerry(x + 0.72, y - 0.32, z - 1.44, 0.14); dessertBerry(x - 0.4, y + 0.24, z - 1.24, 0.12); dessertBerry(x - 0.5, y + 0.58, z - 1.2, 0.12); dessertBerry(x - 0.3, y + 0.38, z - 1.22, 0.11);
  return dist();
};

const A4_LIMEICE = [[-0.44, -0.42, 1.0, 0.25, 0.3, 0.29], [0.42, -0.4, 0.98, -0.3, 0.25, 0.28], [0.44, 0.38, 1.02, 0.4, 0.3, 0.28], [-0.46, 0.4, 1.0, 0.9, 0.3, 0.27], [0.0, -0.1, 0.94, 0.6, 0.2, 0.24]];
const A4_LIMEMINT = [[-0.34, -0.06, 1.14, -0.14, 0.5, 0.5, 0.27], [-0.22, 0.1, 1.14, 0.24, 0.42, 0.42, 0.2], [-0.38, -0.1, 1.14, -0.42, 0.14, 0.22, 0.19]];
/** Lime soda: clear below, green above, ice, mint and half a slice of orange. */
const a4Lime = (x, y, z) => {
  begin();
  const side = dessertGlass(x, y, z, 0, true);
  if (z > 0.58 + 0.03 * sin(x * 7 + y * 5) && side > -0.12) paint(-1, 2);
  if (z < 0.8) return dist();
  carve(max(rect(x, y, 0.82, 0.82, 0.26), 1.06 + 0.012 * sin(x * 9) * sin(y * 8) - z), 0.05, 1);
  for (const [a, b, c, turn, tip, r] of A4_LIMEICE) { const X = x - a, Y = y - b, p = X * cos(turn) + Y * sin(turn), q = Y * cos(turn) - X * sin(turn), h = z - c + tip * q * 0.6; if (hypot(X, Y) < 0.6) add(box(p, q, h, r, r, r * 0.8, 0.07), 6); }
  for (const l of A4_LIMEMINT) dessertLeaf(x, y, z, l);
  a4Slice(x, y, z, [0.5, -0.06, 1.4, 0.44, 0.12, 3]);
  return dist();
};

/** Carrot cake: crumb breaking through white cream, two marzipan carrots, orange syrup. */
const a4CarrotCake = (x, y, z) => {
  begin();
  a4Glass(x, y, z, 0, false, 0.62, 2, 1.0, 9);
  if (material() === 2 && dist() < 0.04) paint(0.52 - noise(x * 6, y * 6, z * 6, 4), 9);
  if (z < 0.8) return dist();
  const n = noise(x * 2.6 + 3, y * 2.6, 1, 5), r = hypot(x, y);
  add(smax(egg(x, y, z - 0.98, 1.04, 1.04, 0.28), rect(x, y, 0.84, 0.84, 0.32), 0.05) - 0.03 * smooth(0.52, 0.42, n) - (n > 0.5 ? 0.05 * noise(x * 14, y * 14, z * 14, 3) - 0.03 : 0), 7);
  if (material() === 7 && dist() < 0.05) {
    if (n > 0.6 && r > 0.55 || r > 1.02) paint(-1, 9);
    else paint(min(abs(x * 0.7 + y * 0.72 - 0.3 - 0.12 * sin((x - y) * 4)) - 0.065, max(abs(x - 0.52 + 0.1 * sin(y * 6)) - 0.075, y), abs(y - 0.3 * x - 0.5) - 0.05), 12);
  }
  a4Carrot(x, y, z, [0.26, 0.06, 1.3, -0.22, -0.42, 1.24, 0.2]);
  a4Carrot(x, y, z, [-0.5, 0.36, 1.42, -0.32, 0.22, 1.14, 0.15]);
  if (z < 1.4) add(limb(x, y, z, -0.3, 0.2, 1.2, -0.52, 0.38, 1.38, 0.24, 0.16) - 0.012 * cos(z * 40), 4);
  return dist();
};

const A4_GRAPES = [[-0.62, 0.42, 1.3, 0.2], [-0.4, 0.7, 1.3, 0.21], [-0.66, 0.12, 1.24, 0.16], [0.1, 0.7, 1.32, 0.19], [0.44, 0.6, 1.34, 0.21], [-0.62, -0.24, 1.26, 0.15], [-0.5, -0.5, 1.22, 0.15]];
const A4_CREAMS = [[-0.18, 0.24, 1.16, 0.4, 0.34], [-0.7, -0.62, 1.1, 0.26, 0.18], [-0.24, -0.6, 1.1, 0.3, 0.2], [0.24, -0.62, 1.12, 0.34, 0.22], [0.62, -0.34, 1.12, 0.32, 0.24], [0.6, 0.18, 1.14, 0.36, 0.26], [0.2, -0.16, 1.12, 0.34, 0.24], [-0.6, -0.16, 1.08, 0.28, 0.18], [0.0, 0.62, 1.1, 0.3, 0.2], [-0.62, 0.62, 1.06, 0.26, 0.16]];
const A4_GRAPELEAF = [[0.24, 0.24, 1.32, 0.3, 0.16, 0.06, 0.13], [0.3, 0.2, 1.32, 0.06, -0.3, 0.0, 0.12], [-0.5, -0.3, 1.3, 0.26, -0.18, 0.02, 0.14], [-0.5, -0.3, 1.3, -0.04, -0.28, 0.02, 0.12]];
/** Mille-feuille: pastry, cream and rounds of kiwi seen through the glass, whipped cream, green grapes and lime syrup on top. */
const a4Grape = (x, y, z) => {
  begin();
  const side = dessertGlass(x, y, z, 0, false);
  if (z > 0.5 && z < 1.06 && side > -0.12) {
    const u = abs(x) > abs(y) ? y : x, w = z + 0.02 * sin(u * 6), c = every(u, 3, 0.56), k = hypot(c, z - 0.76);
    paint(-1, abs(w - 0.77) < 0.085 ? 7 : abs(sin(w * 60)) < 0.3 ? 2 : 9);
    if (k < 0.18) paint(-1, k > 0.145 ? 10 : k < 0.055 ? 13 : abs(k - 0.085) < 0.02 && cos(atan2(z - 0.76, c) * 6) > 0 ? 5 : 11);
  }
  if (z < 0.85) return dist();
  carve(max(rect(x, y, 0.84, 0.84, 0.3), 1.04 - z), 0.04, 9);
  for (const [a, b, c, r, h] of A4_CREAMS) { const l = hypot(x - a, y - b); if (l < r + 0.3) a4Dab(x - a, y - b, z - c, r, h, 7, 22); }
  if (material() === 7 && z > 1.1 && dist() < 0.04) paint(min(abs(y + 0.35 * x - 0.02 - 0.08 * sin(x * 6)) - 0.045, abs(x * 0.8 - y - 0.55 - 0.06 * sin(y * 7)) - 0.04), 12);
  for (const [a, b, c, r] of A4_GRAPES) add(ball(x - a, y - b, z - c, r), 4);
  for (const l of A4_GRAPELEAF) dessertLeaf(x, y, z, l);
  return dist();
};

model('326daf14', 'Jelly Key', 'Dessert Boutique artisan keycaps (2024/11/17)', 'body drink wall leaf berry crown ice cream dot cake peel flesh sauce bean', { wall: 'drink', ice: 'drink', crown: 'berry', cake: 'drink', peel: 'leaf', flesh: 'drink', sauce: 'drink', bean: 'cream' }, dessertSoda, {
  name: 'Dessert Boutique', step: 0.65, defaults: { drink: '#c05cb0', leaf: '#3cb034', berry: '#2c3468', cream: '#f2e8d2', dot: '#ec7484' }, shapes: {
    straw: { map: a4Strawberry, of: (name, at) => at === 0 }, avocado: { map: a4Avocado, of: (name, at) => at === 1 }, matcha: { map: a4Matcha, of: (name, at) => at === 3 }, choco: { map: a4Choco, of: (name, at) => at === 4 },
    mango: { map: a4Mango, of: (name, at) => at === 5 }, lime: { map: a4Lime, of: (name, at) => at === 7 }, carrot: { map: a4CarrotCake, of: (name, at) => at === 10 }, grape: { map: a4Grape, of: (name, at) => at === 11 },
    cake: { map: dessertCake, of: (name) => name === 'Red Velvet Cake' },
    swirl: { map: dessertSwirl, of: (name) => name === 'Blueberry Smoothie' },
  } });

/** A stroke through a list of points: x, y, x, y, … */
const stroke40 = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

// --- Mad Labs Keycaps: Snitch V2 ---------------------------------------------------------------------
// The stitched-up plush head again, rounder and with a proper button nose: white eyes in a furious slant, loose
// stitches fanned round the muzzle, one torn ear, a mended seam on the forehead and a rope round the foot.

const SNITCH2_TICKS = [-0.86, -0.17, -0.6, -0.2, -0.68, -0.47, -0.47, -0.35, -0.36, -0.62, -0.28, -0.47, 0.04, -0.69, 0.04, -0.54, 0.26, -0.6, 0.46, -0.44, 0.44, -0.64, 0.28, -0.4, 0.62, -0.32, 0.8, -0.44];

const SNITCH2_EAR = [0.46, 0.82, 0.62, 0.98, 0.82, 1.06, 0.98, 0.99, 0.97, 0.74, 0.76, 0.58];

model('63eebd62', 'Mad Labs Keycaps', 'Snitch V2', 'body eye nose stitch rope inner mend slit', { nose: 'eye', stitch: 'eye', rope: 'stitch', inner: 'body', mend: 'body', slit: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.96, 0.06, 0, 0.6), z - 0.34, 0.05), 0);
  // The rope: two strands laid round the foot, knotted at the front corner.
  const sq = rect(x, y, 0.95, 0.95, 0.28), rope = hypot(sq, z - 0.32) - 0.066;
  add(rope < 0.05 ? rope - 0.02 * sin((x + y) * 26 + z * 40) : rope, 4);
  add(smax(wedge(x, y, z, 0.84, 0.36, 1.26, 0.36, 0.36), 0.36 - z, 0.12), 0);
  if (dist() > 0.62) return dist() - 0.46;
  melt(egg(x, v + 0.36, n - 0.16, 0.95, 0.52, 0.48), 0.16, 0);
  if (v > 0.3) {
    const e = poly(ax, v, SNITCH2_EAR), d = smax(e - 0.05, abs(n - 0.08 - 0.25 * (ax - 0.8)) - 0.17, 0.1);
    melt(d, 0.05, 0);
    if (n > 0) carve(max(e + 0.045, 0.14 - n), 0.08, 5);
    if (x > 0) carve(max(poly(x, v, [0.9, 0.96, 0.82, 1.4, 1.02, 1.4]), -0.4 - n), 0.02, 5);
  }
  if (n > 0 && dist() < 0.5) {
    // Full cheeks, brows rolled into a deep V, folds swept back over the forehead.
    melt(egg(ax - 0.44, v + 0.4, n - 0.36, 0.48, 0.34, 0.34), 0.16, 0);
    melt(tube(ax, v, n, [0.06, 0.14, 0.46, 0.13, 0.2, 0.15, 0.52, 0.13, 0.42, 0.3, 0.46, 0.16, 0.62, 0.44, 0.32, 0.12]), 0.18, 0);
    melt(egg(x, v - 0.62, n - 0.06, 0.66, 0.44, 0.36), 0.16, 0);
    melt(tube(ax, v, n, [0.07, 0.34, 0.46, 0.06, 0.18, 0.5, 0.43, 0.07, 0.3, 0.62, 0.36, 0.04]), 0.14, 0);
    sink(poly(ax, v, [0.12, -0.11, 0.38, 0.09, 0.74, 0.4, 0.78, 0.16, 0.62, -0.1, 0.36, -0.2]) - 0.02, 0.06, 1, 0.03);
    // Stitches of white cord, one of them crossed.
    if (v < 0) { let d = 9; for (let i = 0; i < SNITCH2_TICKS.length; i += 4) d = min(d, line(x, v, SNITCH2_TICKS[i], SNITCH2_TICKS[i + 1], SNITCH2_TICKS[i + 2], SNITCH2_TICKS[i + 3], 0.042)); raise(d, 0.05, 3, 0.03); }
    if (v > 0.5) {
      let d = line(x, v, -0.36, 1.0, -0.06, 0.7, 0.022);
      for (const t of [0.1, 0.45, 0.8]) d = min(d, line(x, v, -0.36 + 0.3 * t - 0.09, 1.0 - 0.3 * t - 0.07, -0.36 + 0.3 * t + 0.09, 1.0 - 0.3 * t + 0.05, 0.026));
      raise(d, 0.04, 6, 0.02);
    }
    melt(limb(x, v, n, 0, 0.1, 0.54, 0, -0.08, 0.64, 0.08, 0.1), 0.06, 0);
    add(egg(x, v + 0.12, n - 0.68, 0.21, 0.18, 0.15), 2);
  }
  if (v > 0.5) carve(max(poly(x, v, [0.3, 0.66, 0.24, 0.92, 0.42, 1.2, 0.38, 0.9]), -dist() - 0.12), 0.02, 7);
  return dist();
}, { step: 0.66 });

// --- Mastonon.kaps: Mugiwara ---------------------------------------------------------------------------
// A grinning skull in a straw hat with a red band, its jaw thrust out over the front of the key.

const MUGI_TOP = [[0.08, 0.085, 0.13], [0.23, 0.08, 0.12], [0.36, 0.068, 0.105], [0.46, 0.05, 0.085]];

model('7f8a7645', 'Mastonon.kaps', 'Mugiwara', 'body skull socket nose tooth gum hat band', { skull: 'body', socket: 'skull', nose: 'socket', tooth: 'skull', gum: 'socket', hat: 'body', band: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.05, 1.24, 0.06, 0.1), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Brow and cheekbones as wide as the key; the jaw narrower and further forward.
  melt(box(x, v - 0.26, n - 0.12, 0.86, 0.4, 0.42, 0.3), 0.04, 1);
  melt(tube(ax, v, n, [0.3, -0.12, 0.44, 0.15, 0.6, -0.08, 0.36, 0.16, 0.82, 0.0, 0.14, 0.12]), 0.12, 1);
  add(smax(egg(x, v + 0.5, n - 0.14, 0.66, 0.62, 0.52), v + 0.06, 0.1), 1);
  if (n > 0.1) {
    melt(tube(ax, v, n, [0, 0.34, 0.48, 0.1, 0.24, 0.42, 0.48, 0.1, 0.5, 0.42, 0.42, 0.1, 0.74, 0.3, 0.28, 0.08]), 0.1, 1);
    // Round sockets with the eyeball still in them.
    carve(egg(ax - 0.45, v - 0.2, n - 0.52, 0.225, 0.2, 0.22), 0.04, 2);
    add(egg(ax - 0.45, v - 0.2, n - 0.34, 0.17, 0.155, 0.13), 2);
    // The nose: an upturned heart with a bone down the middle.
    melt(limb(x, v, n, 0, 0.26, 0.5, 0, 0.0, 0.54, 0.09, 0.15), 0.1, 1);
    carve(max(poly(ax, v, [0, 0.2, 0.07, 0.12, 0.17, -0.12, 0.12, -0.19, 0.03, -0.15, 0, -0.16]), 0.5 - n), 0.03, 3);
    // The grin, wider at the top, two rows of long teeth.
    const w = v + 0.5 - 0.1 * x * x;
    if (v < -0.1) {
      carve(max(rect(x, w, 0.53, 0.24, 0.16), 0.36 - n), 0.04, 5);
      const h = 0.62 - 0.55 * x * x;
      let d = 9;
      for (const [a, r, q] of MUGI_TOP) { d = min(d, egg(ax - a, w - 0.1, n - h + 0.04, r, q + 0.02, 0.1)); }
      for (const [a, r, q] of MUGI_TOP) if (a < 0.4) d = min(d, egg(ax - a * 0.92, w + 0.13, n - h + 0.06, r * 0.9, q * 0.95, 0.1));
      add(d, 4);
    }
    melt(egg(x, v + 0.92, n - 0.42, 0.34, 0.13, 0.17), 0.1, 1);
  }
  // Straw hat: a flat dome, the band, and a ragged brim dipping at both ends.
  if (v > 0.3) {
    const u = hypot(x, 1.08 * n + 0.12), dome = smax(egg(x, v - 0.62, n + 0.12, 0.92, 0.56, 0.78), 0.6 - v, 0.04);
    add(dome - 0.012 * sin(x * 34) * sin((v + n) * 30), 6);
    add(smax(egg(x, v - 0.62, n + 0.12, 0.97, 0.7, 0.83), abs(v - 0.75) - 0.1, 0.04), 7);
    add(smax(u - 1.08 - 0.02 * sin(x * 21) - 0.015 * sin(x * 47), abs(v - 0.6 + 0.09 * x * x) - 0.05, 0.04), 6);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Mastonon.kaps: Klassic Kustomz Blanks -------------------------------------------------------------
// A plain sculpted key wrapped in printed foil, rubbed through along the edges.

model('d38a322', 'Mastonon.kaps', 'Klassic Kustomz Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.05, 1.05), 0);
  return dist();
}, { step: 0.8 });

// --- Nork: Stella Witch ----------------------------------------------------------------------------------
// Stella dressed up: a floppy hat with cat ears, its brim hanging down past both cheeks, a smug face under a spiky
// fringe, two gathered tufts at the lower corners and a little animal's head for a brooch at the neck.

model('4cb92b5a', 'Nork', 'Stella Witch', 'body hat brim ear hair skin eye iris line lip tuft brooch', { hat: 'body', brim: 'hat', ear: 'hat', hair: 'hat', skin: 'body', eye: 'skin', iris: 'eye', line: 'iris', lip: 'skin', tuft: 'body', brooch: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.12, 1.28, 0.08, 0.12), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (n > -0.5) {
    // Hair down both sides, then a full round face.
    const h = tube(ax, v, n, [0.5, 0.5, 0.18, 0.2, 0.7, 0.1, 0.2, 0.16, 0.62, -0.36, 0.2, 0.16]);
    add(h < 0.06 ? h - 0.018 * sin(ax * 44 + v * 6) : h, 4);
    add(egg(x, v - 0.02, n - 0.22, 0.7, 0.62, 0.42), 5);
    melt(egg(x, v + 0.24, n - 0.34, 0.44, 0.26, 0.25), 0.12, 5);
    if (n > 0.2) {
      const p = ax - 0.29, q = v - 0.06 - 0.36 * p;
      carve(egg(p, q, n - 0.7, 0.23, 0.135, 0.13), 0.06, 5);
      add(egg(p, q, n - 0.51, 0.2, 0.105, 0.12), 6);
      if (material() === 6) { paint(disc(ax - 0.27, q - 0.01, 0.105, 0.12), 7); paint(disc(ax - 0.3, q - 0.035, 0.03, 0.032), 6); if (q > 0.05) paint(-disc(p, q, 0.2, 0.12) - 0.05, 8); }
      // Heavy lids, cross brows.
      melt(limb(ax, v, n, 0.1, 0.085, 0.63, 0.48, 0.25, 0.5, 0.04, 0.032), 0.03, 5);
      melt(limb(ax, v, n, 0.09, 0.17, 0.6, 0.46, 0.34, 0.48, 0.05, 0.035), 0.05, 5);
      melt(limb(x, v, n, 0, 0.08, 0.6, 0, -0.08, 0.66, 0.045, 0.07), 0.07, 5);
      add(min(limb(ax, v, n, 0, -0.235, 0.63, 0.13, -0.21, 0.58, 0.036, 0.024), egg(x, v + 0.3, n - 0.6, 0.09, 0.035, 0.05)), 9);
    }
    // Fringe in separate spikes, cut short.
    if (v > 0.1 && v < 0.7) {
      const s = 1 - abs(((x * 5.2 + 40.5) % 1) - 0.5) * 2;
      add(smax(egg(x, v - 0.34, n - 0.24, 0.68, 0.4, 0.44), (0.36 - 0.14 * s - 0.1 * x * x - v) * 0.8, 0.03) - 0.02 * s, 4);
    }
    // The hat, soft and lopsided, and its brim, broadest where it hangs beside the cheeks.
    add(smax(egg(x - 0.05, v - 0.64, n - 0.02, 0.84, 0.6, 0.62), 0.54 - 0.3 * x * x - v, 0.05), 1);
    add(tube(ax, v, n, [0, 0.6, 0.62, 0.07, 0.38, 0.55, 0.54, 0.075, 0.72, 0.36, 0.36, 0.09, 0.88, 0.1, 0.22, 0.12, 0.92, -0.16, 0.18, 0.1]), 2);
    // Cat ears on the hat.
    if (v > 0.5) {
      const u = ax - 0.86, w = v - 0.79, e = smax(hypot(u - 0.13 - 0.3 * w, w) - 0.36, hypot(u + 0.2 - 0.3 * w, w) - 0.36, 0.05);
      add(smax(e, abs(n - 0.2) - 0.14, 0.1), 3);
      carve(max(e + 0.09, 0.22 - n), 0.05, 3);
    }
    if (v < -0.2) {
      // Tufts: gathered at the chin and fanned out to a scalloped edge.
      const px = ax - 0.3, pv = v + 0.46, a = atan2(pv, px), r = hypot(px, pv);
      const t = egg((px - 0.32) * 0.75 - (pv + 0.24) * 0.66, (px - 0.32) * 0.66 + (pv + 0.24) * 0.75, n - 0.32, 0.39, 0.32, 0.24);
      add(t < 0.1 ? t + 0.075 * smooth(-0.1, -0.9, sin(a * 13)) * smooth(0.1, 0.3, r) : t, 10);
      // The brooch: ears, two eyes and a snout.
      add(egg(x, v + 0.76, n - 0.44, 0.17, 0.17, 0.16), 11);
      melt(egg(x, v + 0.83, n - 0.56, 0.085, 0.07, 0.08), 0.03, 11);
      melt(limb(ax, v, n, 0.1, -0.64, 0.46, 0.14, -0.55, 0.44, 0.055, 0.025), 0.03, 11);
      carve(ball(ax - 0.07, v + 0.74, n - 0.61, 0.048), 0.02, 8);
    }
  }
  return max(dist(), -z);
}, { step: 0.66 });

// --- Nork: Church ------------------------------------------------------------------------------------------
// A cat in a festival mask looking out of a robe, with a twisted rope round the back of its neck: painted ridges for
// brows and whiskers, a crest between the ears, and a jagged upper lip.

const CHURCH_EAR = [0.32, 0.64, 0.88, 0.46, 0.94, 0.82, 0.89, 1.1, 0.77, 1.13, 0.55, 0.94];
const CHURCH_CREST = [0.04, 0.24, 0.13, 0.3, 0.24, 0.42, 0.6, 0.45, 0.62, 0.52, 0.38, 0.58, 0.24, 0.66, 0.15, 0.66, 0.17, 0.5, 0.1, 0.38, 0.04, 0.33];
const churchMark = (ax, v) => min(
  line(ax, v, 0.055, 0.04, 0.06, 0.26, 0.046), poly(ax, v, CHURCH_CREST) - 0.015,
  stroke40(ax, v, [0.66, 0.16, 0.6, 0.02, 0.45, -0.07, 0.3, -0.05, 0.2, 0.0], 0.046),
  stroke40(ax, v, [0.23, -0.08, 0.32, -0.26, 0.34, -0.46, 0.28, -0.64, 0.16, -0.74], 0.046));
const churchStripe = (ax, v) => min(
  stroke40(ax, v, [0.18, 0.14, 0.27, 0.27, 0.44, 0.31, 0.7, 0.35], 0.05),
  line(ax, v, 0.5, -0.1, 0.76, -0.06, 0.035 + 0.09 * max(0, ax - 0.45)), line(ax, v, 0.48, -0.24, 0.72, -0.27, 0.035 + 0.09 * max(0, ax - 0.45)), line(ax, v, 0.45, -0.37, 0.62, -0.47, 0.035 + 0.1 * max(0, ax - 0.4)));

model('1448aaca', 'Nork', 'Church', 'body head mark stripe nose gem rope trim mouth eye inner', { mark: 'body', stripe: 'mark', nose: 'mark', gem: 'head', rope: 'mark', trim: 'body', inner: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const robe = wedge(x, y, z, 0.94, 0.22, 1.24, 0.08, 0.16);
  add(robe < 0.06 ? robe - 0.022 * sin(z * 15 + 3 * noise(x * 2, y * 2, z * 2, 4) + abs(x + y) * 3) : robe, 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Rope behind the head and down both sides.
  const r = tube(ax, v, n, [0, 0.86, -0.02, 0.12, 0.42, 0.84, -0.02, 0.12, 0.8, 0.56, 0.0, 0.12, 0.93, 0.16, 0.06, 0.12, 0.9, -0.2, 0.14, 0.09]);
  add(r < 0.06 ? r - 0.022 * sin((ax * 0.7 - v) * 13 + n * 16) : r, 6);
  if (n > -0.35) {
    if (v > 0.35) {
      const e = poly(ax, v, CHURCH_EAR) - 0.07;
      add(smax(e, abs(n - 0.16) - 0.19, 0.16), 1);
      carve(max(poly(ax, v, CHURCH_EAR) + 0.085, 0.22 - n), 0.08, 10);
    }
    // The face: broad across the eyes, down to a small chin.
    melt(smax(egg(x, v - 0.06, n - 0.08, 0.86, 0.8, 0.46), ax - 0.62 - 0.32 * (v + 0.5), 0.2), 0.05, 1);
    // Collar of the robe under the chin.
    add(tube(ax, v, n, [0.93, -0.16, 0.2, 0.07, 0.72, -0.56, 0.36, 0.075, 0.38, -0.8, 0.47, 0.075, 0, -0.88, 0.5, 0.075]), 7);
    if (n > 0.1 && dist() < 0.4) {
      melt(egg(x, v + 0.46, n - 0.4, 0.34, 0.36, 0.24), 0.1, 1);
      // Slits of eyes under the brows.
      const p = ax - 0.38, q = v - 0.1 - 0.16 * p;
      sink(disc(p, q, 0.21, 0.1), 0.06, 8, 0.03);
      add(egg(p, q + 0.01, n - 0.43, 0.12, 0.075, 0.06), 9);
      raise(churchMark(ax, v), 0.06, 2, 0.05);
      raise(churchStripe(ax, v), 0.06, 3, 0.05);
      // Muzzle with whisker pits, its lower edge torn into points, dark below.
      if (v < -0.3) {
        sink(disc(x, v + 0.64, 0.235, 0.13), 0.04, 8, 0.03);
        const lip = v + 0.66 - 0.12 * abs(((x * 6 + 20) % 1) - 0.5) * 2;
        raise(max(disc(x, v + 0.42, 0.27, 0.28), -lip), 0.06, 2, 0.03);
        paint(max(min(disc(ax - 0.1, v + 0.45, 0.026), disc(ax - 0.19, v + 0.43, 0.026)), 0.4 - n), 8);
      }
      melt(limb(x, v, n, 0, 0.02, 0.5, 0, -0.26, 0.58, 0.12, 0.13), 0.05, 2);
      add(egg(x, v + 0.33, n - 0.67, 0.13, 0.065, 0.06), 4);
      add(egg(x, v - 0.46, n - 0.53, 0.14, 0.09, 0.09), 5);
      // Tufts of hair between the ears.
      if (v > 0.55 && ax < 0.36) raise(smax(max(ax - 0.05 - 0.36 * (v - 0.4), 0.62 - v), v - 0.86, 0.04) , 0.05 + 0.03 * sin(atan2(x, v - 0.2) * 26), 3, 0.04);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { mouth: '#241a28', eye: '#8a8e94' } });

// --- Phage Caps: Salvation ---------------------------------------------------------------------------------
// The tall Phage blank with a cross let into its top. A later cast carries a six-pointed star of one line over the cross.

const salvationBlank = (x, y, z) => { add(cap(x, y, z, 0.71, 0.05, 0.06, 1.12), 0); if (z > 0.8) melt(limb(abs(x), y, z, 0, 0.7, 1.08, 0.5, 0.7, 1.09, 0.06), 0.08, 0); };
const phageStar = (x, y, r, w) => { const ax = abs(x) / r, v = y / r; return min(line(ax, v, 0, 1, 0.87, -0.5, w), line(ax, v, 0, -1, 0.87, 0.5, w), line(ax, v, 0, 0, 0.87, 0.5, w), line(ax, v, 0, 0, 0.87, -0.5, w)) * r; };

model('b6f4771e', 'Phage Caps', 'Salvation', 'body cross star', { star: 'body' }, (x, y, z) => {
  begin();
  salvationBlank(x, y, z);
  if (z > 0.9) paint(min(rect(x, y - 0.02, 0.085, 0.6), rect(x, y - 0.28, 0.4, 0.085)), 1);
  return dist();
}, { step: 0.7, shapes: {
  star: { map: (x, y, z) => {
    begin();
    salvationBlank(x, y, z);
    if (z > 0.9) {
      paint(min(rect(x, y + 0.06, 0.1, 0.66), rect(x, y - 0.1, 0.52, 0.1)), 1);
      raise(phageStar(x, y - 0.1, 0.42, 0.085), 0.045, 2, 0.02);
    }
    return dist();
  }, of: (name) => ['Purple Cap'].includes(name) },
} });

// --- Phage Caps: Oops Abomination ----------------------------------------------------------------------------
// What was left of two ideas on one blank: a broken cross let into the top and the one-line star standing on it.

model('233b2c59', 'Phage Caps', 'Oops Abomination', 'body star bar', { bar: 'star' }, (x, y, z) => {
  begin();
  salvationBlank(x, y, z);
  if (z > 0.9) {
    paint(min(rect(x - 0.02, y - 0.16, 0.1, 0.36), rect(x - 0.13, y + 0.52, 0.34, 0.11)), 2);
    raise(phageStar(x - 0.02, y - 0.1, 0.48, 0.1), 0.08, 1, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- Resin Party: Horror v1 ------------------------------------------------------------------------------------
// A low key bound in something like skin: a rolled strap across the back and front of the top, pricked with holes, the front pulled
// into folds, and on the panel between them two ringed eyes over a mouth that runs.

model('39b8ebf0', 'Resin Party', 'Horror v1', 'body pit strap', { pit: 'body', strap: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.77, 0.07, 0, 0.9);
  // Folds hanging down the front.
  add(b < 0.08 && y < -0.7 && z < 0.8 ? b - 0.02 * sin(x * 30 + 5 * noise(x * 3, z * 1.5, 1, 7)) * smooth(0.02, 0.2, z) * smooth(0.8, 0.6, z) : b, 0);
  if (z > 0.55) {
    for (const s of [-0.58, 0.56]) {
      melt(box(x, y - s, z - 0.88, 0.82 - 0.03 * sin(y * 9), 0.13, 0.1, 0.09), 0.04, 2);
    }
    const e = min(...[-0.58, 0.56].map((s) => hypot(x - round(x / 0.3) * 0.3, y - s + 0.04 * sin(x * 7))));
    if (z > 0.93 && ax < 0.74) carve(e - 0.026, 0.01, 1);
    if (z > 0.75 && abs(y) < 0.5) {
      // Eyes: a ring in a ring, with a hole through the middle.
      const g = hypot(x + 0.235, y - 0.2), h = hypot(x - 0.225, y - 0.23);
      for (const r of [g, h]) {
        melt(hypot(r - 0.155, z - 0.93) - 0.065, 0.03, 0);
        carve(max(r - 0.065, 0.84 - z), 0.03, 1);
      }
      // The mouth: three hollows inside a sagging lip, with two strings hanging through it.
      sink(min(disc(x + 0.29, y + 0.21, 0.12, 0.11), disc(x, y + 0.2, 0.1, 0.13), disc(x - 0.29, y + 0.2, 0.12, 0.12)), 0.07, 1, 0.03);
      const l = min(stroke40(x, y, [-0.22, -0.38, -0.36, -0.38, -0.46, -0.28, -0.45, -0.13, -0.3, -0.05, -0.13, -0.04, 0.02, 0.0, 0.14, -0.04, 0.3, -0.02, 0.44, -0.1, 0.46, -0.26, 0.38, -0.37], 0.048), stroke40(x, y, [-0.15, -0.06, -0.14, -0.24, -0.05, -0.43], 0.05), stroke40(x, y, [0.14, -0.06, 0.15, -0.26, 0.08, -0.42], 0.045));
      melt(hypot(max(0, l + 0.048), z - 0.92) - 0.055, 0.03, 0);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Resin Party: Nope. Prototype ------------------------------------------------------------------------------
// The first try at the key that says no: sharp sides, the whole top scooped out between four points, typewriter letters in front.

const NOPE0_LINES = [
  [-0.56, 0.62, -0.46, 0.62, -0.46, 0.36], [-0.56, 0.36, -0.37, 0.36], [-0.46, 0.56, -0.36, 0.63, -0.27, 0.58, -0.27, 0.36], [-0.32, 0.36, -0.19, 0.36],
  [-0.02, 0.63, -0.11, 0.57, -0.11, 0.42, -0.02, 0.35, 0.07, 0.42, 0.07, 0.57, -0.02, 0.63],
  [0.14, 0.62, 0.22, 0.62, 0.22, 0.2], [0.14, 0.2, 0.31, 0.2], [0.22, 0.57, 0.32, 0.63, 0.41, 0.56, 0.41, 0.43, 0.32, 0.36, 0.22, 0.42],
  [0.51, 0.5, 0.71, 0.5, 0.7, 0.58, 0.61, 0.63, 0.52, 0.57, 0.51, 0.43, 0.6, 0.35, 0.71, 0.39],
];
const nope0Text = (x, z) => { let d = hypot(x - 0.83, z - 0.37) - 0.05; for (const p of NOPE0_LINES) d = min(d, stroke40(x, z, p, 0.036)); return d; };

model('b9617b35', 'Resin Party', 'Nope. Prototype', 'body ink scoop edge', { ink: 'body', scoop: 'body', edge: 'body' }, (x, y, z) => {
  const ax = abs(x), t = clamp(z / 1.1), w = 1 - 0.35 * t, qx = ax - w + 0.05, qy = abs(y) - w + 0.05;
  begin();
  const side = (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - 0.05) * 0.94;
  const roof = z - 0.8 - 0.36 * (x * x + y * y);
  add(smax(smax(side, roof * 0.8, 0.02), -z, 0.03), 0);
  // Rubbed edges: the four corners and the rim of the scoop.
  if (abs(ax - abs(y)) < 0.13 && side > -0.06) paint(-1, 3);
  if (abs(roof) < 0.07 && side > -0.05) paint(-1, 3);
  if (roof * 0.8 > side && side < -0.03) paint(-1, 2);
  if (y < -0.5 && dist() < 0.1 && ax < 0.8) sink(nope0Text((x + 0.06) * 1.2, (z - 0.42) * 1.02 + 0.42), 0.03, 1, 0.01);
  return dist();
}, { step: 0.7 });

// --- shirouu.kaps: Nisagi --------------------------------------------------------------------------------------
// A round-faced little seal in a rabbit's hood: glazed like china, the hood draped over the brow with two stub ears standing up, a
// ball of a tail behind, and two paws set into the pale belly.

model('2bc5d633', 'shirouu.kaps', 'Nisagi', 'body hood ear belly eye muzzle blush pad fleck flower mark', { hood: 'belly', muzzle: 'belly', fleck: 'belly', mark: 'belly', flower: 'blush', ear: 'body', pad: 'blush' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.7, 0.26, 1.14, 0.3, 0.3), 0);
  const rim = 0.46 + 0.02 * sin(x * 5) - (y > 0 ? 0.08 * y : 0) + 0.03 * sin(y * 4);
  if (z < rim) paint(-1, 3);
  // Tail.
  melt(ball(x, y - 0.68, z - 1.12, 0.2), 0.12, 0);
  if (z > 0.55) {
    // The hood lies on the brow like a cloth and falls to a point at each side.
    const edge = 0.3 - 0.45 * x * x, d = max(edge - v, y - 0.52 + 0.3 * ax, ax - 0.9);
    raise(d - 0.02, 0.055, 1, 0.07);
    // Two stub ears grown together at the foot.
    const e = limb(ax, y, z, 0.17, 0.2, 1.05, 0.21, 0.26, 1.42, 0.19, 0.2);
    melt(e, 0.08, 1);
    if (e < 0.03) paint(max(disc(ax - 0.21, v - 0.74, 0.1, 0.15), 0.05 - n), 2);
  }
  if (n > 0 && dist() < 0.06) {
    const on = material() === 0;
    if (on) {
      paint(min(disc(ax - 0.1, v + 0.17, 0.15, 0.12), disc(x, v + 0.13, 0.11, 0.1)), 5);
      paint(disc(x, v + 0.08, 0.055, 0.036), 6);
      paint(disc(ax - 0.41, v + 0.06, 0.066, 0.072), 4);
      paint(disc(ax - 0.24, v - 0.12, 0.06), 8);
      paint(disc(ax - 0.57, v + 0.23, 0.1, 0.09), 6);
      paint(min(line(ax, v, 0.74, -0.04, 0.86, -0.02, 0.04), line(ax, v, 0.74, -0.18, 0.86, -0.17, 0.04)), 10);
    }
    if (material() === 1 && ax > 0.4) { for (let i = 0; i < 5; i++) paint(disc(ax - 0.68 - 0.065 * sin(i * 1.257), v - 0.27 - 0.065 * cos(i * 1.257), 0.04), 9); paint(disc(ax - 0.47, v - 0.36, 0.04), 9); }
  }
  // Paws, let into the belly.
  if (y < -0.5 && z < 0.5) {
    const p = ax - 0.3, q = z - 0.24;
    raise(disc(p, q, 0.155, 0.14), 0.045, 3, 0.05);
    if (dist() < 0.05) paint(min(disc(p, q + 0.035, 0.07, 0.05), disc(abs(p) - 0.035, q - 0.055, 0.026, 0.03), disc(abs(p) - 0.092, q - 0.015, 0.024, 0.03)), 7);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- shirouu.kaps: Animal Cube ---------------------------------------------------------------------------------
// A soft white china key with a seal's sleepy face painted on the top and a flipper on each side.

model('9eb902c4', 'shirouu.kaps', 'Animal Cube', 'body muzzle eye blush flipper', { flipper: 'muzzle' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.76, 0.2, 0.05, 1.0), 0);
  if (z > 0.8) {
    paint(disc(ax - 0.1, y + 0.01, 0.145, 0.12), 1);
    paint(disc(ax - 0.28, y - 0.24, 0.056), 1);
    paint(line(ax, y, 0.32, 0.06, 0.42, 0.02, 0.046), 2);
    paint(disc(x, y - 0.085, 0.065, 0.036), 2);
    paint(disc(ax - 0.55, y + 0.03, 0.068), 3);
  } else if (ax > 0.7) paint(min(line(y, z, -0.06, 0.8, 0.07, 0.64, 0.045), line(y, z, 0.07, 0.64, 0.0, 0.42, 0.045)), 4);
  return dist();
}, { step: 0.75, defaults: { eye: '#1c1a1e' } });

// --- 1of1Keycaps: Blanks ---------------------------------------------------------------------------------------
// A plain key in polymer clay, shaped by hand from a rolled cane, so the colors run right through it.

model('ee783e31', '1of1Keycaps', 'Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.09, 0.04, 1.02), 0);
  return dist();
}, { step: 0.8 });

// --- 1of1Keycaps: Commission --------------------------------------------------------------------
// A shark's head coming straight up out of the key, seen from its side: blunt blue snout, two bored eyes
// under one heavy lid, and a white jaw full of crooked teeth.

const megSnout = [-0.2, 0, 0, 0.72, -0.34, 0, 0.7, 0.62, -0.54, 0, 1.56, 0.54];
const megUpper = [0.6, 0.38, 0.74, 0.94, 0.24, 0.68, 1.29, 0.12, 0.6, 1.6, 0.04, 0.48, 1.8, 0.02, 0.2];
const megLower = [0.66, 0.72, 0.7, 0.88, 0.73, 0.67, 1.1, 0.74, 0.62, 1.33, 0.76, 0.56, 1.54, 0.78, 0.46, 1.66, 0.8, 0.2];

model('6c51890b', '1of1Keycaps', 'Commission', 'body jaw tooth maw eye pupil', { tooth: 'jaw' }, (x, y, z) => {
  const ay = abs(y);
  begin();
  add(tube(x, y * 0.82, z, megSnout), 0);
  melt(box(x + 0.22, y, z - 0.2, 0.68, 0.85, 0.24, 0.12), 0.12, 0);
  const lip = z < 0.65 ? lerp(0.46, 0.2, z / 0.65) : lerp(0.2, -0.04, clamp((z - 0.65) / 0.7));
  paint(lip - x, 1);
  // Mouth: a red hollow between the upper jaw and a long plate of a lower one.
  add(box(x - 0.2, y, z - 0.9, 0.44, 0.48, 0.66, 0.1), 3);
  const w = lerp(0.84, 0.5, clamp(z / 1.9)), p = x - 0.8 - 0.05 * z;
  add(box(p, y, z - 0.88, 0.14, w, 0.9, 0.12), 1);
  melt(box(x - 0.52, y, z - 0.18, 0.42, 0.84, 0.22, 0.12), 0.12, 1);
  // The gum the upper teeth hang from.
  melt(tube(x, ay, z, [0.46, 0.74, 0.36, 0.1, 0.28, 0.7, 0.76, 0.11, 0.12, 0.6, 1.26, 0.11, 0.02, 0.46, 1.62, 0.1, 0.0, 0.0, 1.82, 0.1]), 0.05, 1);
  if (z > 0.35 && x > -0.3) {
    for (let i = 0; i < 15; i += 3) { const a = megUpper[i], b = megUpper[i + 1], c = megUpper[i + 2], l = 0.3 - 0.03 * (i % 2); add(limb(x, ay, z, b, c, a, b + l, c - 0.02, a - 0.05, 0.125, 0.045), 2); }
    for (let i = 0; i < 18; i += 3) { const a = megLower[i], b = megLower[i + 1], c = megLower[i + 2]; add(limb(x, ay, z, b, c, a, b - 0.15 - 0.04 * (i % 2), c, a, 0.1, 0.06), 2); }
  }
  if (z < 1.1) {
    // Eyes side by side near the foot, half under the lid.
    add(egg(x + 0.34, ay - 0.84, z - 0.28, 0.23, 0.2, 0.2), 4);
    add(egg(x + 0.34, ay - 0.76, z - 0.7, 0.25, 0.24, 0.24), 4);
    if (material() === 4) paint(min(line(x, z, -0.44, 0.39, -0.26, 0.37, 0.026), line(x, z, -0.44, 0.84, -0.24, 0.81, 0.03)), 5);
    melt(limb(x, ay, z, -0.7, 0.74, 0.2, -0.66, 0.68, 0.9, 0.14, 0.2), 0.04, 0);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#cfe2b4', pupil: '#1c2420', maw: '#6a1824' } });

// --- ALMONDcaps: Cup Keyke ------------------------------------------------------------------------
// A cupcake that looks back at you: a pleated paper case, a round head with two big button eyes and stubby
// arms, and icing running down over it in uneven drips.

const cupIcing = [-180, 1.35, -125, 1.42, -92, 1.2, -72, 1.1, -54, 1.1, -26, 1.52, -8, 1.52, 16, 1.26, 36, 1.26, 52, 1.55, 60, 1.55, 82, 1.0, 100, 1.0, 132, 1.45, 180, 1.35];
const cupEdge = (a) => { let i = 0; while (i < 26 && a > cupIcing[i + 2]) i += 2; return lerp(cupIcing[i + 1], cupIcing[i + 3], smooth(cupIcing[i], cupIcing[i + 2], a)); };

model('9fa3f01e', 'ALMONDcaps', 'Cup Keyke', 'body icing eye cup', { icing: 'body', eye: 'body', cup: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The paper case, wider at the top, folded into sharp pleats.
  const u = abs(x) > abs(y) ? y : x, f = u / 0.41 + 0.2, t = abs(f - floor(f) - 0.5) * 2, w = 0.88 + 0.16 * clamp(z / 0.7);
  const wall = (rect(x, y, w, w, 0.3) + 0.14 * t) * 0.8, brim = 0.7 - 0.05 * t + 0.03 * sin(u * 5 + 1);
  add(smax(wall, z - brim, 0.05), 3);
  carve(max(wall + 0.12, 0.6 - z), 0.03, 3);
  // Head, thrown back a little so that it looks up.
  const dy = y - 0.12, dz = z - 0.92, Y = dy * 0.9 - dz * 0.436, H = dy * 0.436 + dz * 0.9 + 0.88;
  const h = egg(x, Y, H - 0.88, 0.82, 0.82, 0.92);
  add(h, 0);
  if (z > 0.4) {
    melt(limb(ax, Y, H, 0.72, -0.3, 1.0, 0.94, -0.46, 0.82, 0.14, 0.15), 0.08, 0);
    add(egg(ax - 0.44 + 0.4 * (Y + 0.7), Y + 0.75, H - 0.9, 0.29, 0.13, 0.3), 2);
    if (h < 0.3) add(smax(smax(h - 0.085, -h - 0.05, 0.02), (cupEdge(atan2(x, -Y) * 57.3) - H) * 0.6, 0.12), 1);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- ALMONDcaps: Fly High -------------------------------------------------------------------------
// A stern bird puffed up over a square key: knob of a beak, slanting brows, a ruff of round scales,
// a big jagged leaf held against its belly and two small feet.

const highLeaf = [-0.1, 0.1, 0, 0.17, 0.1, -0.02, 0.17, -0.18, 0.12, -0.38, 0.34, -0.22, 0.62, -0.14, 0.52, -0.4, 0.24, -0.6, 0.46, -0.66, 0.32, -0.82, 0.06, -0.9, 0.04, -1.04, -0.1, -1.04];
const highRuff = [0, 0.1, 0.15, 0.28, 0.12, 0.155, 0.57, 0.17, 0.15, 0.82, 0.28, 0.13, 0.98, 0.43, 0.1, 0.14, 0.3, 0.085, 0.42, 0.33, 0.09, 0.69, 0.41, 0.085, 0.87, 0.53, 0.075];
/** How far out the bird's front stands at a point of its face. */
const highOut = (x, v) => max(0.02 + 0.72 * sqrt(max(0, 1 - x * x - ((v + 0.2) / 0.98) ** 2)), v > 0.1 ? 0.24 + 0.5 * sqrt(max(0, 1 - (x / 0.95) ** 2 - ((v - 0.56) / 0.6) ** 2)) : 0);

// One of them has black lids and no feet.
const b7Owl = (feet) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.06, 0, 0.72), 0);
  melt(egg(x, v + 0.2, n - 0.02, 1.0, 0.98, 0.72), 0.06, 0);
  melt(egg(ax - 0.84, v - 0.0, n - 0.2, 0.34, 0.3, 0.32), 0.18, 0);
  if (n > -0.3) {
    add(egg(x, v - 0.56, n - 0.24, 0.95, 0.6, 0.5), 1);
    paint(0.18 + 0.3 * x * x - v, 1);
    if (material() === 1) paint(v - 0.12 - 0.3 * x * x, 0);
  }
  if (dist() > 0.4) return dist() - 0.25;
  if (n > 0.1) {
    if (v > -0.15 && v < 0.75) for (let i = 0; i < 27; i += 3) { const a = highRuff[i], b = highRuff[i + 1], r = highRuff[i + 2]; add(egg(ax - a, v - b, n - highOut(a, b), r, r * 1.05, r * 0.85), 2); }
    if (v > 0.35) {
      // Eyes with a lid curling under them, brows, and the fan of the forehead over the beak.
      const q = n - highOut(0.5, 0.74);
      add(egg(ax - 0.49, v - 0.75, q - 0.04, 0.165, 0.14, 0.12), 4);
      add(tube(ax, v, q, [0.76, 0.76, -0.12, 0.04, 0.68, 0.61, 0.0, 0.055, 0.5, 0.55, 0.06, 0.055, 0.34, 0.62, 0.1, 0.035]), 8);
      add(tube(ax, v, n, [0.24, 0.9, 0.7, 0.055, 0.44, 0.93, 0.62, 0.07, 0.64, 1.08, 0.48, 0.05]), 3);
      add(smax(max(ax - 0.05 - 0.16 * (v - 0.78), abs(v - 0.96) - 0.19), abs(n - 0.68 + 0.3 * (v - 0.8)) - 0.08, 0.04), 3);
      add(egg(x, v - 0.69, n - 0.8, 0.185, 0.175, 0.16), 5);
      if (material() === 5) carve(limb(x, v, n, -0.2, 0.67, 0.95, 0.2, 0.67, 0.95, 0.02), 0.04, 5);
    }
    if (v < 0.25) {
      const d = poly(ax, v, highLeaf) - 0.012 + 0.022 * sin((ax * 1.3 + v) * 42);
      raise(d * 0.8, 0.1, 6, 0.05);
      if (material() === 6 && dist() < 0.05) sink(min(line(ax, v, 0, -0.9, 0, 0.1, 0.012), line(ax, v, 0, -0.78, 0.54, -0.2, 0.012), line(ax, v, 0, -0.86, 0.38, -0.7, 0.012)), 0.04, 6);
      // Feet turned out, four toes each.
      if (feet && v < -0.4) add(min(egg(ax - 0.58, v + 0.9, n - 0.44, 0.14, 0.16, 0.13), limb(ax, v, n, 0.54, -0.84, 0.52, 0.46, -0.6, 0.62, 0.055, 0.045), limb(ax, v, n, 0.6, -0.82, 0.5, 0.62, -0.5, 0.58, 0.06, 0.05), limb(ax, v, n, 0.64, -0.84, 0.46, 0.79, -0.53, 0.48, 0.06, 0.05), limb(ax, v, n, 0.66, -0.9, 0.42, 0.88, -0.7, 0.36, 0.055, 0.045)), 7);
    }
  }
  return max(dist(), -z);
};

model('d830755b', 'ALMONDcaps', 'Fly High', 'body face ruff brow eye beak leaf foot lid', { face: 'body', ruff: 'body', brow: 'body', eye: 'body', beak: 'eye', leaf: 'body', foot: 'ruff', lid: 'brow' }, b7Owl(true), { step: 0.6, shapes: {
  footless: { map: b7Owl(false), of: (name, at) => at === 2 },
} });

// --- Atelier Rng: Freaky Clown --------------------------------------------------------------------
// The clown nobody booked: furrowed bald forehead, curls at the sides, sunken yellow eyes and a painted grin
// full of long teeth, over a pleated ruff and a crumpled suit.

const freakyLips = [-0.1, 0.0, 0.16, 0.04, 0.34, 0.0, 0.52, 0.09, 0.48, -0.18, 0.37, -0.48, 0.22, -0.64, -0.1, -0.68];
const freakyBite = [-0.1, -0.09, 0.2, -0.07, 0.4, -0.04, 0.37, -0.24, 0.26, -0.48, -0.1, -0.56];

/** The crumpled suit and the block of curls behind the face. */
const freakyBust = (x, y, z) => {
  add(cap(x, y, z, 0.92, 0.14, 0, 0.8), 2);
  if (dist() < 0.12 && z < 0.8) swell(0.1 * abs(sin(noise(x * 1.7, y * 1.7, z * 2.2, 5) * 11)) - 0.07);
  const h = smax(smax(box(x, y - 0.14, z - 0.82, 0.98, 0.84, 0.5 + 0.1 * abs(x), 0.3), (z - 0.6) * C - y * S - 0.34, 0.16), 0.5 - z + 0.3 * y, 0.1);
  add(h, 1);
  if (dist() < 0.14 && material() === 1) swell(0.17 * (noise(x * 4.6, y * 4.6, z * 4.6, 7) - 0.45) + 0.05 * sin(noise(x * 3, y * 3, z * 3, 2) * 24));
};

model('d353f7cb','Atelier Rng', 'Freaky Clown', 'body hair suit ruff lip tooth nose eye socket', { nose: 'lip' }, (X, y, z) => {
  // The head is drawn an eighth larger than its numbers.
  const Z = z - 0.6, x = X / 1.12, ax = abs(x), v = (y * C + Z * S - 0.1) / 1.12 + 0.12, n = (Z * C - y * S - 0.16) / 1.12 + 0.16;
  begin();
  freakyBust(X, y, z);
  if (n > -0.2) {
    // Pleated ruff in an arc below the chin.
    const a = atan2(x, -(v + 0.02)), r = hypot(x * 0.98, v + 0.02);
    if (abs(a) < 1.8) add((hypot(r - 0.79 - 0.045 * sin(a * 14), (n - 0.48 + 0.07 * a * a - 0.08 * cos(a * 14)) * 0.7) - 0.17) * 0.7, 3);
    // Long head, broad at the jaw, big ears.
    add(egg(x, v - 0.17, n - 0.16, 0.71, 0.88, 0.66), 0);
    melt(egg(x, v + 0.32, n - 0.34, 0.64, 0.48, 0.4), 0.1, 0);
    melt(egg(ax - 0.8, v - 0.05, n - 0.42, 0.16, 0.27, 0.13), 0.04, 0);
    carve(egg(ax - 0.84, v - 0.07, n - 0.55, 0.07, 0.17, 0.09), 0.04, 0);
  }
  if (dist() > 0.45) return dist() - 0.25;
  if (n > 0.2 && ax < 0.75) {
    melt(egg(ax - 0.42, v + 0.02, n - 0.56, 0.18, 0.2, 0.2), 0.1, 0);
    melt(egg(x, v + 0.3, n - 0.5, 0.52, 0.46, 0.34), 0.12, 0);
    melt(egg(x, v + 0.68, n - 0.56, 0.24, 0.13, 0.2), 0.1, 0);
    // Furrows, then the scowl.
    if (v > 0.5) for (let i = 0; i < 4; i++) { const q = v - 0.62 - 0.12 * i - (i < 2 ? 0.1 : 0.04) * cos(ax * 7) * (i % 2 ? 1 : 0.6); carve(max(hypot(q, dist()) - 0.028, ax - 0.44 + 0.05 * i), 0.05, 0); }
    carve(egg(ax - 0.29, v - 0.26, n - 0.86, 0.21, 0.14, 0.2), 0.05, 8);
    add(egg(ax - 0.29, v - 0.25, n - 0.73, 0.11, 0.1, 0.09), 7);
    melt(tube(ax, v, n, [0.08, 0.4, 0.86, 0.07, 0.28, 0.48, 0.82, 0.085, 0.52, 0.44, 0.62, 0.07]), 0.04, 0);
    // Lines from the nose out round the cheeks.
    carve(tube(ax, v, n, [0.2, 0.12, 0.88, 0.02, 0.42, 0.13, 0.78, 0.025, 0.58, 0.16, 0.6, 0.02]), 0.05, 0);
    const lips = v < 0.35 ? poly(ax, v, freakyLips) : 9;
    if (lips < 0.2) {
      const bite = poly(ax, v, freakyBite);
      raise(lips, 0.08, 4, 0.06);
      sink(bite, 0.1, 8, 0.03);
      if (bite < 0) { raise(bite + 0.02, 0.09, 5, 0.04); if (material() === 5) { const k = x * (1 - 0.4 * (v + 0.1)) / 0.13; sink(max(0.5 - abs(k - floor(k) - 0.5) - 0.08, abs(v + 0.3) - 0.17) * 0.13, 0.035, 8, 0.02); } }
    }
    add(ball(x, v - 0.17, n - 0.94, 0.17), 6);
    melt(egg(ax - 0.13, v - 0.13, n - 0.88, 0.08, 0.075, 0.08), 0.04, 6);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { socket: '#2a1a18', eye: '#f6dc1c' } });

// --- Atelier Rng: Skulleater ----------------------------------------------------------------------
// A head that is mostly mouth: domed skull, narrow eyes, and round the open jaws a second frame of flesh
// with a claw at each corner. The neck is all ribs.

model('d7360cc1', 'Atelier Rng', 'Skulleater', 'body dome neck claw tooth eye maw', { dome: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Neck: a square column wrapped in sagging folds, heavier bars at the foot.
  add(smax(cap(x, y, z, 0.88, 0.08, 0, 1.2), n - 0.36, 0.1), 2);
  if (dist() < 0.12) { const s = abs(x) > abs(y) ? y : x, q = (z - 0.24 * s * s) / 0.15; swell(z > 0.3 ? 0.06 * abs(sin(q * PI)) - 0.04 : 0.07 * noise(s * 4, z * 6, 1, 4) - 0.04); }
  // Skull, with a skirt of thick scales over the neck.
  const top = egg(x, y - 0.1, z - 1.12, 1.0, 0.98, 0.86);
  add(smax(smax(top, 1.02 - z, 0.12), n - 0.72, 0.2), 0);
  if (dist() < 0.1 && material() === 0) { const a = atan2(x, y) * 3.2; swell(z < 1.35 ? 0.1 * sqrt(abs(cos(a))) - 0.07 : 0.05 * (noise(x * 6, y * 6, z * 6, 3) - 0.5)); }
  paint(max(disc(x, v - 0.86, 0.72, 0.42), 1.2 - z), 1);
  if (dist() > 0.8) return dist() - 0.55;
  if (n > 0) {
    // Upper face: a scowl that folds down to the nose, a long lip arched over the teeth.
    melt(egg(x, v - 0.36, n - 0.48, 0.74, 0.3, 0.34), 0.1, 0);
    melt(tube(ax, v, n, [0.0, 0.36, 0.9, 0.1, 0.3, 0.46, 0.82, 0.1, 0.62, 0.52, 0.58, 0.09]), 0.05, 0);
    add(tube(ax, v, n, [0, 0.2, 0.92, 0.09, 0.22, 0.15, 0.88, 0.085, 0.46, 0.02, 0.74, 0.08]), 0);
    carve(egg(ax - 0.34, v - 0.32, n - 0.86, 0.19, 0.08, 0.14), 0.03, 6);
    const p = (ax - 0.34) * 0.95 + (v - 0.31) * -0.3, q = (v - 0.31) * 0.95 + (ax - 0.34) * -0.3;
    add(egg(p, q + 0.2 * p, n - 0.8, 0.16, 0.085, 0.08), 5);
    // The hole of the throat, gums and teeth.
    add(box(x, v + 0.24, n - 0.3, 0.6, 0.5, 0.26, 0.1), 0);
    if (n > 0.15) {
      carve(egg(x, v + 0.17, n - 0.62, 0.3, 0.36, 0.36), 0.03, 6);
      carve(limb(ax, v, n, 0.56, -0.02, 0.62, 0.5, -0.44, 0.62, 0.07), 0.04, 6);
    }
    add(tube(ax, v, n, [0, 0.13, 0.76, 0.07, 0.26, 0.07, 0.68, 0.07]), 4);
    add(tube(ax, v, n, [0, -0.54, 0.72, 0.12, 0.24, -0.5, 0.66, 0.1]), 4);
    if (abs(v + 0.2) < 0.42 && ax < 0.45) {
      add(limb(ax, v, n, 0.27, 0.05, 0.78, 0.25, -0.2, 0.84, 0.085, 0.025), 4);
      add(limb(abs(x) < 0.17 ? every(x, 4, 0.1) : 9, v, n, 0, 0.09, 0.82, 0, -0.03, 0.84, 0.05, 0.03), 4);
      add(limb(every(x, 5, 0.115), v, n, 0, -0.48, 0.78, 0, -0.37 + 0.2 * ax, 0.82, 0.055, 0.03), 4);
    }
    // The frame: two posts, joined under the chin.
    add(tube(ax, v, n, [0.62, 0.36, 0.56, 0.13, 0.8, 0.12, 0.76, 0.17, 0.76, -0.22, 0.82, 0.11, 0.68, -0.58, 0.8, 0.15, 0.34, -0.72, 0.82, 0.11, 0, -0.72, 0.84, 0.11]), 0);
    // Claws, big ones above, small ones below.
    add(tube(ax, v, n, [0.86, 0.16, 0.84, 0.16, 0.74, 0.08, 1.04, 0.12, 0.52, -0.1, 1.08, 0.02]), 3);
    add(tube(ax, v, n, [0.7, -0.62, 0.9, 0.115, 0.66, -0.48, 1.02, 0.09, 0.56, -0.24, 1.04, 0.02]), 3);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { maw: '#2a0c0c', eye: '#f2c41c' } });

// --- Avocaps: AstroHux ----------------------------------------------------------------------------
// A small astronaut on its back: round helmet with a knob for each ear, a glowing rim round the glass,
// and the soles of two paws below.

model('38223df9', 'Avocaps', 'AstroHux', 'body rim glass bean ear', { rim: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v - 0.3;
  begin();
  add(cap(x, y, z, 0.82, 0.2, 0, 0.72), 0);
  melt(egg(x, v + 0.42, n - 0.1, 0.84, 0.56, 0.56), 0.12, 0);
  add(egg(x, w, n - 0.24, 0.8, 0.74, 0.56), 0);
  if (n > 0) {
    add(ball(ax - 0.52, v - 0.92, n - 0.36, 0.13), 4);
    const r = hypot(x, w);
    melt(smax(r - 0.68, abs(n - 0.62) - 0.12, 0.08), 0.05, 0);
    add(hypot(r - 0.54, (n - 0.76) * 0.9) - 0.085, 1);
    add(egg(x, w, n - 0.68, 0.5, 0.5, 0.32), 2);
    // Paws, soles up: three toes and a broad pad.
    if (v < -0.3) {
      const p = ax - 0.44, q = v + 0.74;
      add(egg(p, q, n - 0.56, 0.25, 0.25, 0.2), 0);
      add(egg(p, q + 0.08, n - 0.74, 0.12, 0.085, 0.05), 3);
      add(ball(p, q - 0.12, n - 0.73, 0.055), 3);
      add(ball(abs(p) - 0.13, q - 0.055, n - 0.7, 0.05), 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.75 });

// --- Avocaps: Shibum ------------------------------------------------------------------------------
// The back end of a shiba on a plain key: a curl of tail, two round buns and the soles of two feet.

model('89b1dca9', 'Avocaps', 'Shibum', 'body fur bun tail swirl pad', { bun: 'fur', tail: 'bun', swirl: 'fur' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.03;
  begin();
  add(cap(x, y, z, 0.82, 0.1, 0.02, 1.0), 0);
  if (z > 0.8) {
    // Back, seen as a broad arch over the tail.
    add(egg(x, w - 0.2, z - 0.94, 0.66, 0.6, 0.27), 1);
    // Buns, tapering to the feet.
    add(egg(ax - 0.29, w + 0.06, z - 0.96, 0.35, 0.42, 0.28), 2);
    melt(limb(ax, w, z, 0.29, -0.06, 1.0, 0.2, -0.54, 1.0, 0.24, 0.2), 0.08, 2);
    carve(limb(x, w, z, 0, 0.1, 1.33, 0, -0.66, 1.22, 0.025), 0.07, 2);
    // Tail: a pale curl over the back, darker on the inside of the bend, its tip tucked in below.
    const p = x + 0.02, q = w - 0.38;
    add(egg(p, q, z - 1.12, 0.37, 0.34, 0.22), 3);
    if (material() === 3 && dist() < 0.08) {
      paint(max(hypot(p + 0.06, q + 0.02) - 0.25, 0.2 - hypot(p + 0.02, q + 0.17)), 4);
      carve(max(abs(hypot(p + 0.02, q + 0.17) - 0.185) - 0.014, 1.15 - z), 0.03, 3);
    }
    // Black pads, toes towards the typist.
    if (w < -0.2) {
      const k = ax - 0.2, t = w + 0.52;
      paint(min(disc(k, t - 0.05, 0.1, 0.07), disc(k - 0.125, t + 0.04, 0.036, 0.042), disc(k + 0.125, t + 0.04, 0.036, 0.042), disc(k - 0.05, t + 0.115, 0.038, 0.042), disc(k + 0.055, t + 0.115, 0.038, 0.042)), 5);
    }
  }
  return dist();
}, { step: 0.75, defaults: { pad: '#1e1a1a' } });

// --- Bhomass Caps: Frugge -------------------------------------------------------------------------
// A frog keeping warm: the key is a stitched jumper with a fat rolled collar, and only the head, with its
// blank round eyes, sticks out at the top.

model('b5118ff0', 'Bhomass Caps', 'Frugge', 'body frog eye', { frog: 'body', eye: 'frog' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  add(cap(x, y, z, 0.91, 0.16, 0, 1.08), 0);
  if (dist() < 0.05) {
    swell(0.022 * (noise(x * 3, y * 3, z * 3, 5) - 0.5));
    // Running stitches down the four corner seams.
    if (z < 1.0 && z > 0.15) { const k = z / 0.13, s = max(abs(min(ax, ay) - 0.72 + 0.06 * z) - 0.018, abs(k - floor(k) - 0.5) * 0.13 - 0.035); carve(max(s, -dist() - 0.04), 0.03, 0); }
  }
  // Collar, folded over once, ribbed.
  if (z > 0.8) {
    const r = hypot(x, y - 0.06), t = z - 1.2 - 0.12 * y;
    const c = egg(r - 0.5, 0, t, 0.3, 1, 0.26);
    add(c, 0);
    if (c < 0.05) { const a = atan2(x, y) * 7; swell(0.03 * abs(sin(a + 0.6 * sin(a * 0.7))) - 0.015); }
    carve(egg(x, y - 0.06, z - 1.6, 0.52, 0.52, 0.34), 0.05, 0);
  }
  if (z > 1.0) {
    // Head, looking up: broad flat snout, eyes bulging at the front corners.
    const dy = y - 0.12, dz = z - 1.42, Y = dy * 0.88 - dz * 0.475, H = dy * 0.475 + dz * 0.88;
    add(egg(x, Y, H, 0.56, 0.52, 0.4), 1);
    melt(egg(x, Y + 0.28, H + 0.06, 0.5, 0.32, 0.26), 0.08, 1);
    melt(egg(ax - 0.33, Y + 0.12, H - 0.3, 0.25, 0.27, 0.24), 0.08, 1);
    carve(egg(ax - 0.35, Y + 0.38, H - 0.28, 0.22, 0.14, 0.2), 0.03, 1);
    add(ball(ax - 0.35, Y + 0.28, H - 0.28, 0.205), 2);
    carve(ball(ax - 0.075, Y + 0.6, H - 0.04, 0.05), 0.03, 1);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- Bhomass Caps: Raw ehg ------------------------------------------------------------------------
// The egg before anybody cooked it: the bare key with its lumpy corners, a round moat, and the
// yolk in it with the same worried mouth.

const rawEhgMouth = [-0.23, -0.02, -0.15, 0.04, -0.03, 0.015, 0.08, 0.04, 0.23, 0.0, 0.2, -0.06, 0.06, -0.045, -0.04, -0.065, -0.18, -0.055];

model('6026a9ca', 'Bhomass Caps', 'Raw ehg', 'body yolk', { yolk: 'body' }, (x, y, z) => {
  begin();
  const p = x, q = y - 0.03, t = z - 0.9, r = hypot(p, q);
  const side = abs(x) > abs(y), u = side ? y * sign(x) : -x * sign(y);
  add(cap(x, y, z, 0.86, 0.14, 0, 1.0) + 0.02 * cos(u * 5.2 + (side ? 0.6 : 0)) * smooth(0.2, 0.8, z), 0);
  if (dist() > 0.5) return dist() - 0.2;
  melt(ball(abs(x) - 0.68, abs(y - 0.03) - 0.68, z - 0.9, 0.13), 0.18, 0);
  if (z > 0.6) {
    carve(egg(p, q, t - 0.18, 0.78, 0.78, 0.24), 0.05, 0);
    add(egg(p, q, t + 0.08, 0.69, 0.69, 0.5), 1);
    if (r < 0.6) {
      const ap = abs(p), top = -0.08 + 0.5 * sqrt(max(0, 1 - (r * r) / 0.476));
      // Eyes that have hardly set, a small nose, a wavy mouth.
      const e = hypot(ap - 0.3, q - 0.12);
      melt(hypot(e - 0.1, t - top) - 0.028, 0.03, 1);
      melt(egg(ap - 0.3, q - 0.12, t - top, 0.05, 0.05, 0.035), 0.02, 1);
      const m = poly(p, q + 0.16, rawEhgMouth);
      melt(hypot(max(m - 0.035, -0.05), t - top) - 0.035, 0.04, 1);
      carve(max(m, top - 0.06 - t), 0.02, 1);
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Clackeys: Hoots ------------------------------------------------------------------------------
// A tidy little owl on a branch: the brow runs from ear to ear in one sharp V, the eyes are loose
// googly ones, the wings are folded flat.

model('22a7912b', 'Clackeys', 'Hoots', 'body eye pupil claw log', { claw: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The branch.
  const l = limb(x, y, z, -0.98, -0.82, 0.19, 0.98, -0.8, 0.19, 0.19);
  add(smax(l, abs(x) - 0.98, 0.04), 4);
  if (dist() < 0.06) swell(0.05 * noise(x * 2, y * 16, z * 16, 3) - 0.02);
  // Body, widest at the wings, the breast leaning back; the crown is dished and dips to a V in front.
  const w = z < 0.95 ? lerp(0.84, 0.98, smooth(0.1, 0.9, z)) : lerp(0.98, 0.84, smooth(0.95, 1.8, z));
  const front = -0.8 + 0.62 * smax(0, z - 0.45, 0.3), mid = (front + 0.82) / 2, deep = (0.82 - front) / 2;
  const far = clamp((y - front) / 0.4), roof = 1.48 + 0.6 * (sqrt(x * x + 0.004 + 0.14 * far) - 0.06) - 0.23 * far;
  const s = rect(x, y - mid, w, deep, 0.32) * 0.8;
  add(smax(smax(s, (z - roof) * 0.8, 0.03), 0.06 - z, 0.06), 0);
  if (y < mid && s < 0.4) {
    if (z > 0.3) {
      // A ledge under the brow, the beak, the wings folded in towards the feet.
      const b = roof - 0.06 - z;
      add(smax(s - 0.07, abs(b) - 0.06, 0.05), 0);
      add(limb(x, y, z, 0, -0.26, 1.34, 0, -0.52, 1.0, 0.14, 0.05) * 0.9, 0);
      const g = 0.7 - 0.38 * smooth(1.0, 0.3, z);
      add(smax(smax(s - 0.065, g - ax, 0.03), z - 0.95 - 0.3 * (ax - 0.7), 0.05), 0);
    }
    // Googly eyes: a clear cup with a loose dark disc, turned a little outwards.
    if (z > 0.7) {
      const dz = z - 1.3, dy = y + 0.3 - 0.25 * (ax - 0.45), q = dz * 0.85 + dy * 0.527, o = dz * 0.527 - dy * 0.85;
      const e = hypot(ax - 0.47, q);
      add(smax(e - 0.29, abs(o) - 0.12, 0.08), 1);
      if (material() === 1 && o > 0) paint(hypot(ax - 0.46, q + 0.02) - 0.18, 2);
    }
    // Three claws a foot, hooked over the branch.
    if (z < 0.6) add(tube(every(ax - 0.36, 3, 0.17), y, z, [0, -0.76, 0.42, 0.075, 0, -0.96, 0.37, 0.07, 0, -1.06, 0.18, 0.02]), 3);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#c4d0d6', pupil: '#4a5358', log: '#6a5a50' } });
