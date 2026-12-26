// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models29.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Goldenstar Keycap: Manecorn ----------------------------------------------------------------------------------------
// A plush unicorn kitten, all head: round, with a muzzle as wide as its cheeks, seams down the middle and a bead for a
// nose. A thick mane falls in locks from the crown over the brow, the sides and the back, buttons sewn into it. A short
// horn, cat's ears, and small paws under the chin, one of them up like a lucky cat's.

const MANECORN_LOCKS = [
  [-0.06, 0.84, 0.42, 0.18, -0.24, 0.64, 0.5, 0.18, -0.28, 0.44, 0.5, 0.13, -0.16, 0.32, 0.48, 0.05],
  [-0.26, 0.82, 0.38, 0.18, -0.56, 0.66, 0.4, 0.18, -0.82, 0.44, 0.24, 0.16, -0.98, 0.12, 0.06, 0.13, -0.94, -0.16, 0.04, 0.05],
  [0.12, 0.84, 0.42, 0.2, 0.26, 0.6, 0.52, 0.19, 0.16, 0.38, 0.54, 0.14, 0.26, 0.16, 0.5, 0.05],
  [0.28, 0.82, 0.38, 0.19, 0.58, 0.64, 0.4, 0.18, 0.84, 0.42, 0.22, 0.16, 0.99, 0.1, 0.04, 0.13, 0.95, -0.2, 0.02, 0.05],
];

model('929d117d', 'Goldenstar Keycap', 'Manecorn', 'body muzzle nose hair lock horn ear inner eye brow pad button bell', { muzzle: 'body', lock: 'hair', ear: 'body', pad: 'inner', button: 'horn', bell: 'horn', brow: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Head: nearly a ball, its face leaning back.
  const head = smax(box(x, y - 0.04, z - 0.76, 0.92, 0.88, 0.62, 0.54), n - 0.44, 0.4);
  if (head > 0.9) return head - 0.7;
  add(head, 0);
  add(box(x, y - 0.06, z - 0.2, 0.88, 0.88, 0.2, 0.18), 6);
  // The mane: locks that run out from the crown and hang down the sides and the back.
  const a = atan2(y - 0.12, x), top = 0.56 - v - 0.1 * ax, back = 0.62 * ax + n - 0.5;
  const puff = 0.1 + (z > 1 ? 0.1 * max(0, 1 - 1.4 * (x * x + (y - 0.2) ** 2)) : 0);
  if (head < 0.3) add(smax(head - puff, min(top, max(back, 0.12 - z)), 0.08) + (head < 0.25 ? 0.032 * sin(a * 13 + 1.6 * sin((z + 0.5 * hypot(x, y)) * 7)) : 0), x < 0.02 && n > -0.1 ? 4 : 3);
  // Ears, upright at the back corners.
  if (z > 0.9) for (const s of [-1, 1]) {
    const q = y - 0.36, w = (z - 1.16) * 0.94 + q * 0.34, m = q * 0.94 - (z - 1.16) * 0.34, u = s * x - 0.7 - 0.14 * w, e = smax(abs(u) * 0.87 + 0.5 * w - 0.26, -w - 0.2, 0.08);
    add(smax(e, abs(m) - 0.11, 0.06), 6);
    carve(max(e + 0.09, m + 0.05), 0.02, 7);
  }
  if (n > -0.1) {
    // Muzzle: the lower half of the face, full and round, sewn up the middle.
    melt(egg(x, v + 0.42, n - 0.3, 0.84, 0.46, 0.36), 0.12, 0);
    if (material() === 0) paint(max(disc(x, v + 0.56, 0.86, 0.48), 0.1 - n), 1);
    if (dist() < 0.05 && v < -0.08 && ax < 0.04) swell(-0.035 * smooth(0.035, 0.01, ax));
    add(ball(x, v + 0.08, n - 0.64, 0.15), 2);
    add(egg(ax - 0.58, v - 0.09, n - 0.4, 0.18, 0.23, 0.09), 8);
    add(limb(ax, v, n, 0.38, 0.37, 0.5, 0.64, 0.36, 0.44, 0.06, 0.045), 9);
    // Fringe in four locks, the outer two hanging past the eyes.
    let i = 0;
    if (v > -0.35) for (const p of MANECORN_LOCKS) {
      const d = tube(x, v, n, p);
      add(d < 0.12 ? d - 0.032 * sin((i & 1 ? hypot(ax - 0.2, v + 0.1) : x + v * (i ? -0.3 : 0.4)) * 32 + 2 * sin(v * 6)) : d, i < 2 ? 4 : 3);
      i++;
    }
  }
  // Horn, wound in a spiral.
  const q = y - 0.1, h = (z - 1.3) * 0.92 + q * 0.39, k = q * 0.92 - (z - 1.3) * 0.39, t = clamp(h / 0.62);
  if (h > -0.1) add((hypot(x, k) - 0.22 * (1 - t) - 0.025 + 0.026 * sin(h * 36 + atan2(k, x))) * 0.8 + max(0, h - 0.62), 5);
  // Buttons.
  for (const [p, c, r] of [[-0.44, 0.72, 0.56], [0.36, 0.62, 0.7], [0.62, 0.56, 0.54], [0.52, 0.86, 0.5]]) {
    const e = hypot(x - p, v - c), g = n - r;
    if (e < 0.3 && abs(g) < 0.3) { add(smax(e - 0.12, abs(g) - 0.06, 0.03), 11); carve(max(e - 0.08, 0.03 - g), 0.01, 11); add(max(min(abs(x - p + v - c), abs(x - p - v + c)) - 0.025, e - 0.08, abs(g) - 0.045), 11); }
  }
  // Paws: one raised, two with their pads showing. A bell under the chin.
  if (y > 0.2 || z > 1.4) return dist();
  add(tube(x, y, z, [-0.88, -0.42, 0.3, 0.15, -0.94, -0.6, 0.54, 0.15, -0.88, -0.72, 0.74, 0.16]), 6);
  if (z < 0.9) for (const s of [-1, 1]) {
    const px = s * x - 0.72, py = y + 0.86, pz = z - 0.24;
    add(egg(px, py, pz, 0.22, 0.2, 0.22), 6);
    paint(max(min(disc(px, pz + 0.04, 0.1, 0.085), hypot(abs(px) - 0.055, pz - 0.12) - 0.045, hypot(abs(px) - 0.15, pz - 0.05) - 0.045), py), 10);
  }
  add(ball(x, y + 0.95, z - 0.17, 0.15), 12);
  return dist();
}, { step: 0.7 });

// --- Grimey as Fuck: Grimace v1 -----------------------------------------------------------------------------------------
// The first of the family: beads rolling at the foot of two ribbed sockets, a clawed bone above the nose, a jaw like
// a railing under it, and lips that hang from its posts and curl up at the edges of the key.

model('be905c75', 'Grimey as Fuck', 'Grimace v1', 'body bone jaw lip eye tooth gum throat lining ear mouth', { jaw: 'bone', lip: 'jaw', gum: 'throat', lining: 'throat', ear: 'bone' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.12, 1.12, 0.32, 0.16);
  if (b > 0.7) return b - 0.52;
  add(b, 0);
  // Layers of skin round the foot.
  if (b < 0.09 && v < -0.5) swell(0.036 * cos((z + 0.06 * x * x + 0.02 * sin(x * 7)) * 44) * smooth(-0.62, -0.74, v));
  // An ear on each side, an open loop.
  const e = disc(y + 0.22, z - 0.52, 0.2, 0.3);
  add(hypot(e, ax - 0.99) - 0.085, 9);
  paint(max(e, 0.8 - ax), 10);
  if (n > -0.3) {
    const u = ax - 0.63;
    // Sockets: a thick rim, ribs on the back wall, the eye at the bottom.
    const r = rect(u + 0.05 * v, v - 0.36, 0.2, 0.38, 0.18);
    carve(max(r + 0.04, -b - 0.16), 0.03, 8);
    if (r < 0 && dist() < 0.06) swell(0.03 * cos(v * 34));
    add(hypot(r - 0.045, b - 0.03) - 0.095, 0);
    add(egg(u, v - 0.06, b - 0.02, 0.27, 0.22, 0.14), 0);
    add(ball(u, v - 0.1, b - 0.14, 0.155), 4);
    // Throat and the hollow of the nose.
    paint(max(rect(x, v - 0.06, 0.3, 0.32, 0.08), -b - 0.2), 7);
    if (ax < 0.4) {
      carve(egg(ax - 0.08, v - 0.11, b, 0.09, 0.14, 0.16), 0.03, 7);
      melt(egg(x, v - 0.21, b, 0.045, 0.1, 0.06), 0.02, 7);
    }
    // The claw: an arch with two windows, prongs hanging from it.
    add(tube(ax, v, b, [0, 0.86, 0.06, 0.09, 0.17, 0.82, 0.1, 0.09, 0.28, 0.62, 0.12, 0.1, 0.3, 0.4, 0.13, 0.095, 0.29, 0.24, 0.12, 0.05]), 1);
    add(tube(ax, v, b, [0, 0.84, 0.1, 0.05, 0, 0.6, 0.14, 0.06, 0.12, 0.54, 0.15, 0.085, 0.28, 0.54, 0.12, 0.08]), 1);
    add(limb(ax, v, b, 0.095, 0.52, 0.16, 0.09, 0.36, 0.14, 0.085, 0.045), 1);
    // The jaw: posts, a rail and small teeth standing on it.
    add(tube(ax, v, b, [0, -0.3, 0.13, 0.085, 0.26, -0.28, 0.13, 0.095, 0.33, -0.16, 0.13, 0.085, 0.35, -0.03, 0.12, 0.05]), 2);
    add(limb(every(x, 4, 0.125), v, b, 0, -0.26, 0.15, 0, -0.15, 0.14, 0.055, 0.03), 2);
    add(limb(ax, v, b, 0.29, -0.3, 0.12, 0.33, -0.6, 0.12, 0.09, 0.08), 2);
    add(tube(ax, v, b, [0.33, -0.6, 0.12, 0.08, 0.45, -0.7, 0.12, 0.08, 0.7, -0.72, 0.11, 0.08, 0.92, -0.66, 0.06, 0.08, 1.0, -0.44, -0.02, 0.06]), 3);
    // Three teeth over a rolled gum.
    if (ax > 0.36) {
      paint(max(rect(ax - 0.68, v + 0.38, 0.27, 0.26, 0.1), -b - 0.2), 10);
      const g = tube(ax, v, b, [0.45, -0.3, 0.06, 0.08, 0.5, -0.5, 0.08, 0.1, 0.68, -0.56, 0.1, 0.1, 0.86, -0.5, 0.06, 0.1, 0.92, -0.32, 0.02, 0.07]);
      add(g + 0.012 * cos(atan2(v + 0.3, ax - 0.68) * 26), 6);
      for (const [a, c, h] of [[0.5, -0.27, 0.14], [0.665, -0.29, 0.16], [0.82, -0.27, 0.12]]) add(egg(ax - a, v - c, b - h, 0.088, 0.145, 0.09), 5);
    }
  }
  return dist();
}, { step: 0.55, defaults: { mouth: '#1c181e' } });

// --- Grimey as Fuck: Garbo Puss v4 --------------------------------------------------------------------------------------
// The stray again, neater: three eyes stitched shut, a wet nose, a lip that runs from one edge of the key to the other,
// and everything it ate coming back out in one thick curtain with rings stuck in it.

const GARBO4_DRIPS = [[-0.7, -0.6, -0.84, 0.13], [-0.4, -0.6, -0.98, 0.14], [-0.1, -0.6, -0.78, 0.14], [0.2, -0.6, -0.92, 0.14], [0.48, -0.6, -0.8, 0.13], [0.72, -0.6, -0.96, 0.12], [-0.56, -0.98, -1.2, 0.12], [-0.22, -0.94, -1.2, 0.13], [0.06, -1.0, -1.2, 0.1], [0.4, -0.96, -1.2, 0.13]];
const GARBO4_RINGS = [[-0.66, -0.74], [0.42, -0.74], [-0.04, -0.93], [-0.5, -1.06], [0.68, -1.04]];

// Short hair, combed away from a point on the face.
const garboFur = (x, y, z, p, q, s) => sin(atan2(q, p) * 38 + 6 * noise(x * 4, y * 4, z * 4, s)) * smooth(0.2, 0.6, hypot(p, q)) * (1.5 * noise(x * 7, y * 7, z * 7, s + 3) - 0.2);

model('1c89abcb', 'Grimey as Fuck', 'Garbo Puss v4', 'body mask muzzle cheek nose eye third goo ring ear inner tooth', { mask: 'body', muzzle: 'body', cheek: 'muzzle', third: 'eye', ear: 'body', inner: 'ear', tooth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.16, 1.12, 0.32, 0.2);
  if (b > 0.7) return b - 0.52;
  add(b, 0);
  const u = ax - 0.74, w = v - 0.76;
  add(smax(egg(u, w, n - 0.12, 0.23, 0.25, 0.2), abs(n - 0.12) - 0.12, 0.07), 9);
  carve(egg(u + 0.02, w + 0.03, n - 0.28, 0.13, 0.15, 0.14), 0.03, 10);
  paint(max(0.62 - ax, v + 0.25, y + 0.4), 3);
  melt(tube(ax, v, b, [0.9, -0.36, 0.03, 0.08, 0.93, -0.62, 0.0, 0.08, 0.95, -1.1, 0.0, 0.08]), 0.06, 3);
  if (n > -0.2) {
    paint(max(disc((ax - 0.62) * 0.94 + (v - 0.1) * 0.34, (v - 0.1) * 0.94 - (ax - 0.62) * 0.34, 0.36, 0.28), 0.1 - n), 1);
    melt(egg(x, v + 0.1, b, 0.42, 0.4, 0.13), 0.1, 0);
    // Brow ridges running up to the eye in the forehead.
    melt(hypot(disc(x, v - 0.46, 0.26, 0.19), b - 0.03) - 0.06, 0.06, 0);
    add(egg(x, v - 0.46, b - 0.04, 0.24, 0.165, 0.12), 6);
    melt(hypot(disc(ax - 0.6, v - 0.03, 0.26, 0.21), b - 0.03) - 0.06, 0.06, 1);
    add(egg(ax - 0.6, v - 0.03, b - 0.06, 0.25, 0.2, 0.16), 5);
  }
  if (dist() < 0.06 && (material() < 2 || material() === 3)) swell(0.02 * garboFur(x, y, z, x, v + 0.2, 5));
  if (n > -0.2) {
    // The curtain first, then the lip over it.
    add(smax(max(ax - 0.86, v + 0.5), b - 0.08, 0.05), 7);
    if (v < -0.3) {
      for (const [a, p, q, r] of GARBO4_DRIPS) add(limb(x, v, b, a, p, p > -0.8 ? 0.05 : 0.01, a + 0.02, q, p > -0.8 ? 0.05 : 0.01, r, r), 7);
      for (const [a, c] of GARBO4_RINGS) { const d = hypot(x - a, v - c); add(smax(d - 0.095, abs(b - 0.23) - 0.045, 0.03), 8); carve(max(d - 0.038, 0.22 - b), 0.01, 7); }
    }
    add(tube(ax, v, b, [0, -0.44, 0.18, 0.15, 0.2, -0.48, 0.2, 0.15, 0.42, -0.42, 0.18, 0.13, 0.64, -0.29, 0.15, 0.105, 0.84, -0.27, 0.09, 0.09, 0.92, -0.42, 0.04, 0.09]), 2);
    melt(egg(x, v + 0.22, b - 0.12, 0.3, 0.2, 0.18), 0.08, 2);
    paint(max(disc(x, v + 0.26, 0.46, 0.27), -b - 0.1, -0.5 - v), 2);
    add(limb(ax, v, b, 0.7, -0.41, 0.16, 0.7, -0.6, 0.2, 0.115, 0.06), 11);
    // Nose.
    add(smax(egg(x, v + 0.24, b - 0.3, 0.26, 0.2, 0.15), abs(x) * 0.7 - (v + 0.45), 0.06), 4);
    carve(egg(ax - 0.105, v + 0.26, b - 0.44, 0.055, 0.06, 0.06), 0.02, 4);
    carve(limb(x, v, b, 0, -0.3, 0.45, 0, -0.44, 0.42, 0.012), 0.02, 4);
  }
  return dist();
}, { step: 0.55, defaults: { nose: '#1b181c', eye: '#efece6' } });

// --- Grimey as Fuck: Grimace v4 -----------------------------------------------------------------------------------------
// Three mouths in one head. A skull's nose sits over the middle one, coiled lids over the other two, and the skin hangs
// from the chin in folds that part over a patch of fur.

const grimace4Fur = (x, y, z, s) => sin((abs(y) > abs(x) ? x : y) * 34 + 6 * noise(x * 4, y * 4, z * 4, s)) * sin(z * 20 + 8 * noise(x * 5, y * 5, z * 5, s + 2));

model('cefaa8fa', 'Grimey as Fuck', 'Grimace v4', 'body fur bone cheek fold gap eye tooth tongue mouth stripe patch', { bone: 'body', cheek: 'body', fold: 'body', gap: 'fur', stripe: 'fur', patch: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.12, 1.08, 0.32, 0.16);
  if (b > 0.7) return b - 0.52;
  add(b, 1);
  if (b < 0.06) swell(0.025 * grimace4Fur(x, y, z, 6));
  // Folds from the chin out to the corners.
  if (v < -0.3 && b < 0.3) {
    const s = v + 0.2 * ax + 0.02 * sin(ax * 9), k = cos(s * 30);
    add(smax(smax(max(v + 0.42, 0.55 * (-0.5 - v) - ax), b - 0.045 - 0.04 * k, 0.03), y + 0.5, 0.04), k < -0.6 ? 5 : 4);
  }
  // Feelers along the top edges, banded.
  add(tube(ax, y, z, [0.8, -0.12, 1.05, 0.13, 0.84, 0.3, 1.08, 0.135, 0.84, 0.82, 1.04, 0.12]) - 0.012 * cos(y * 36), cos(y * 18 + 0.6) > 0.1 ? 0 : 10);
  // A loop low on each side.
  const e = disc(y - 0.02, z - 0.52, 0.19, 0.2);
  add(hypot(e, ax - 0.97) - 0.08, 0);
  paint(max(e, 0.8 - ax), 11);
  if (n > -0.25) {
    // Lids in coils.
    const r = hypot(ax - 0.53, v - 0.32);
    add(smax(r - 0.37, b - 0.1, 0.06), 0);
    add(hypot(r - 0.34, b - 0.08) - 0.06, 0);
    add(hypot(r - 0.21, b - 0.15) - 0.08, 0);
    carve(max(r - 0.15, 0.0 - b), 0.03, 9);
    add(ball(ax - 0.53, v - 0.32, b - 0.06, 0.135), 6);
    add(tube(ax, v, b, [0.34, 0.06, 0.13, 0.07, 0.6, -0.02, 0.14, 0.075, 0.82, 0.06, 0.1, 0.07]), 0);
    // The ring at the front end of each feeler, a smaller one by the cheek.
    for (const [p, q, h, R] of [[0.78, 0.66, 0.12, 0.1], [0.9, 0.0, 0.1, 0.07]]) { const d = hypot(ax - p, v - q); add(hypot(d - R, b - h) - 0.055, 0); paint(max(d - R + 0.03, 0.02 - b), 10); }
    // Cheeks, each with a mouth of its own.
    const c = disc(ax - 0.61, v + 0.29, 0.26, 0.26);
    add(hypot(c - 0.15, b - 0.05) - 0.065, 3);
    add(hypot(c - 0.03, b - 0.14) - 0.1 + 0.11 * (v + 0.29), 3);
    carve(max(c + 0.05, -b - 0.04), 0.03, 9);
    add(egg(ax - 0.61, v + 0.46, b - 0.05, 0.16, 0.08, 0.1), 8);
    add(egg(ax - 0.52, v + 0.33, b - 0.12, 0.092, 0.12, 0.09), 7);
    add(egg(ax - 0.7, v + 0.31, b - 0.12, 0.088, 0.11, 0.09), 7);
    // The middle mouth.
    add(smax(rect(ax, v - 0.06, 0.25, 0.46, 0.1), b - 0.08, 0.04), 2);
    carve(max(rect(ax, v + 0.06, 0.19, 0.25, 0.05), -b - 0.04), 0.02, 9);
    add(tube(ax, v, b, [0, -0.16, 0.02, 0.05, 0.075, -0.11, 0.02, 0.045, 0.085, 0.02, 0.0, 0.035]), 8);
    add(tube(ax, v, b, [0.18, 0.46, 0.14, 0.085, 0.265, 0.24, 0.15, 0.075, 0.25, 0.0, 0.14, 0.07, 0.23, -0.22, 0.12, 0.06]), 2);
    add(egg(ax - 0.095, v - 0.24, b - 0.16, 0.1, 0.14, 0.1), 7);
    add(egg(ax - 0.088, v + 0.36, b - 0.14, 0.09, 0.115, 0.09), 7);
    // Nose of a skull.
    add(smax(poly(ax, v, [-0.1, 0.92, 0.1, 0.9, 0.2, 0.66, 0.24, 0.42, 0.1, 0.36, -0.1, 0.36]) - 0.02, abs(b - 0.12) - 0.1, 0.07), 2);
    carve(egg(ax - 0.1, v - 0.62, b - 0.22, 0.055, 0.15, 0.13), 0.03, 9);
    add(hypot(disc(ax - 0.1, v - 0.62, 0.075, 0.17), b - 0.2) - 0.045, 2);
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#efebe2', mouth: '#1a171c', fur: '#26242a' } });

// --- Grimey as Fuck: Garblank v2 ----------------------------------------------------------------------------------------
// Garbo Puss pressed into an ordinary keycap. The top is its face; the front is what comes out of its mouth.

const GARBLANK2_DRIPS = [[-0.66, 0.62, 0.13], [-0.36, 0.4, 0.14], [-0.06, 0.66, 0.14], [0.24, 0.44, 0.14], [0.5, 0.62, 0.13], [0.72, 0.4, 0.11]];
const GARBLANK2_UNDER = [[-0.74, 0.12], [-0.52, 0.12], [-0.12, 0.14], [0.1, 0.12], [0.44, 0.13], [0.66, 0.12]];
const GARBLANK2_RINGS = [[-0.18, 0.76], [0.42, 0.5], [-0.6, 0.24], [0.14, 0.2], [0.76, 0.26]];

model('c1fbfa2f', 'Grimey as Fuck', 'Garblank v2', 'body mask muzzle cheek nose eye third goo ring ear inner tooth', { mask: 'body', muzzle: 'body', cheek: 'muzzle', third: 'eye', ear: 'body', inner: 'ear', tooth: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.78, 0.1, 0, 1.1);
  if (b > 0.7) return b - 0.52;
  add(b, 0);
  paint(max(y + 0.5 + 0.12 * z, z - 1.02), 3);
  // Round ears folded over the back corners.
  const u = ax - 0.6, w = y * C + (z - 0.6) * S - 0.8, n = (z - 0.6) * C - y * S;
  add(smax(egg(u, w, n - 0.02, 0.21, 0.22, 0.2), abs(n - 0.02) - 0.11, 0.06), 9);
  carve(egg(u + 0.01, w + 0.03, n - 0.16, 0.115, 0.125, 0.12), 0.03, 10);
  if (z > 0.8) {
    paint(max(disc((ax - 0.52) * 0.94 + (y + 0.08) * 0.34, (y + 0.08) * 0.94 - (ax - 0.52) * 0.34, 0.32, 0.25), 0.9 - z), 1);
    melt(egg(x, y - 0.28, z - 1.06, 0.38, 0.32, 0.12), 0.06, 0);
    add(egg(x, y - 0.28, z - 1.12, 0.23, 0.18, 0.12), 6);
    melt(hypot(disc(ax - 0.5, y + 0.16, 0.24, 0.2), z - 1.1) - 0.05, 0.05, 1);
    add(egg(ax - 0.51, y + 0.16, z - 1.12, 0.225, 0.19, 0.14), 5);
  }
  if (dist() < 0.06 && (material() < 2 || material() === 3)) swell(0.018 * (z > 1 ? garboFur(x, y, z, x, y + 0.1, 5) : sin((z * 0.8 - y * 0.6) * 44 + 7 * noise(x * 4, y * 4, z * 4, 5)) * (1.5 * noise(x * 7, y * 7, z * 7, 8) - 0.2)));
  if (y < -0.2) {
    // Curtain down the front.
    const edge = 0.94 - 0.2 * z;
    add(smax(smax(max(ax - edge, z - 0.98), b - 0.06, 0.04), -z, 0.02), 7);
    for (const [a, r] of GARBLANK2_UNDER) add(max(limb(x, z, b, a * 0.92, 0.7, -0.03, a * 1.1, -0.1, -0.03, r, r), -z), 7);
    for (const [a, q, r] of GARBLANK2_DRIPS) add(limb(x, z, b, a * 0.95, 0.8, 0.06, a * (1.12 - 0.2 * q), q, 0.06, r, r), 7);
    for (const [a, c] of GARBLANK2_RINGS) { const d = hypot(x - a, z - c); add(smax(d - 0.09, abs(b - 0.19) - 0.04, 0.03), 8); carve(max(d - 0.035, 0.19 - b), 0.01, 7); }
    // Lip, fangs, nose.
    add(tube(ax, y, z, [0, -0.44, 1.14, 0.12, 0.18, -0.58, 1.14, 0.14, 0.4, -0.6, 1.08, 0.115, 0.6, -0.56, 1.04, 0.09, 0.82, -0.62, 0.9, 0.08]), 2);
    add(tube(ax, y, z, [0.8, -0.62, 0.92, 0.08, 0.9, -0.8, 0.5, 0.085, 0.98, -0.92, 0.08, 0.08]), 3);
    add(limb(ax, y, z, 0.54, -0.7, 1.04, 0.54, -0.84, 0.86, 0.115, 0.06), 11);
    add(smax(egg(x, y + 0.27, z - 1.24, 0.2, 0.17, 0.12), abs(x) * 0.7 - (y + 0.46), 0.05), 4);
    carve(ball(ax - 0.085, y + 0.3, z - 1.35, 0.05), 0.02, 4);
  }
  return dist();
}, { step: 0.55, defaults: { nose: '#1b181c', eye: '#efece6' } });

// --- Grimey as Fuck: Grimblank v2 ---------------------------------------------------------------------------------------
// The Grimace on an ordinary keycap: its three mouths fill the top, and the folds of its chin run down the two front
// corners with fur between them.

model('7bfc26c2', 'Grimey as Fuck', 'Grimblank v2', 'body fur bone cheek fold gap eye tooth tongue mouth stripe patch', { bone: 'body', cheek: 'body', fold: 'body', gap: 'fold', stripe: 'fur', patch: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.78, 0.07, 0, 1.0);
  if (b > 0.7) return b - 0.52;
  add(b, 1);
  if (b < 0.06) swell(0.022 * grimace4Fur(x, y, z, 6));
  if (y < -0.3 && b < 0.3) {
    // Folds: slack loops from the middle of the chin to the corners.
    const s = z + 0.22 * ax * (y + 0.8 * ax < 0 ? 1 : 0.8) + 0.015 * sin(ax * 9), k = cos(s * 34);
    add(smax(smax(max(0.44 * (0.86 - z) - ax, z - 0.98), b - 0.05 - 0.035 * k, 0.03), y + 0.56, 0.05), cos(s * 17 + 0.8) < 0 ? 5 : 4);
  }
  add(tube(ax, y, z, [0.7, 0.42, 1.0, 0.1, 0.76, 0.6, 0.96, 0.1, 0.8, 0.8, 0.7, 0.1, 0.84, 0.9, 0.4, 0.09]) - 0.01 * cos((y - z) * 30), cos((y - z) * 15) > 0 ? 0 : 10);
  // A lidded patch on each side, a pale roll of skin above it.
  const e = disc((y + 0.05) * 0.9 + (z - 0.5) * 0.4, (z - 0.5) * 0.9 - (y + 0.05) * 0.4, 0.22, 0.15), g = ax - 1.02 + 0.22 * z;
  add(hypot(e - 0.03, g) - 0.075, 0);
  paint(max(e, 0.5 - ax), 11);
  add(tube(ax, y, z, [0.8, -0.2, 0.86, 0.06, 0.87, 0.1, 0.84, 0.07, 0.9, 0.45, 0.74, 0.06, 0.93, 0.7, 0.5, 0.045]), 7);
  if (z > 0.7) {
    const h = z - 1.0;
    // Eyes: flat discs in two rolled lids.
    const r = hypot(ax - 0.47, y - 0.27);
    add(hypot(r - 0.29, h - 0.03) - 0.055, 0);
    add(hypot(r - 0.215, h - 0.09) - 0.065, 0);
    add(smax(r - 0.19, abs(h - 0.02) - 0.07, 0.04), 6);
    add(tube(ax, y, h, [0.3, 0.02, 0.08, 0.06, 0.5, -0.06, 0.1, 0.065, 0.7, 0.02, 0.05, 0.06]), 0);
    for (const [p, q, R] of [[0.56, 0.66, 0.08], [0.72, -0.08, 0.055]]) { const d = hypot(ax - p, y - q); add(hypot(d - R, h - 0.07) - 0.045, 0); paint(max(d - R + 0.025, -h), 10); }
    // Cheeks: square cups with the teeth standing in them.
    const c = rect(ax - 0.5, y + 0.46, 0.2, 0.22, 0.12);
    carve(max(c, -0.06 - h), 0.03, 9);
    add(smax(hypot(c - 0.03, h - 0.09) - 0.09, y + 0.26 - 0.3 * (ax - 0.5), 0.06), 3);
    add(smax(hypot(c - 0.13, h) - 0.055, y + 0.4, 0.06), 3);
    add(egg(ax - 0.42, y + 0.42, h - 0.09, 0.078, 0.105, 0.085), 7);
    add(egg(ax - 0.57, y + 0.4, h - 0.09, 0.078, 0.105, 0.085), 7);
    add(egg(ax - 0.5, y + 0.56, h, 0.13, 0.06, 0.07), 8);
    // The middle.
    carve(max(rect(ax, y + 0.16, 0.14, 0.2, 0.04), -0.05 - h), 0.02, 9);
    add(tube(ax, y, h, [0, -0.24, 0.02, 0.04, 0.06, -0.2, 0.02, 0.038, 0.065, -0.08, 0.02, 0.034]), 8);
    add(tube(ax, y, h, [0.15, 0.36, 0.1, 0.065, 0.19, 0.14, 0.1, 0.06, 0.18, -0.1, 0.1, 0.055, 0.18, -0.4, 0.08, 0.055]), 2);
    add(egg(ax - 0.075, y - 0.13, h - 0.12, 0.082, 0.13, 0.09), 7);
    add(egg(ax - 0.068, y + 0.41, h - 0.09, 0.068, 0.085, 0.075), 7);
    add(smax(poly(ax, y, [-0.1, 0.76, 0.1, 0.74, 0.17, 0.56, 0.18, 0.32, -0.1, 0.32]) - 0.02, abs(h - 0.08) - 0.09, 0.06), 2);
    carve(egg(ax - 0.085, y - 0.54, h - 0.17, 0.045, 0.12, 0.1), 0.02, 9);
    add(hypot(disc(ax - 0.085, y - 0.54, 0.062, 0.135), h - 0.15) - 0.035, 2);
    add(tube(ax, y, h, [0, -0.62, 0.08, 0.07, 0.14, -0.66, 0.06, 0.06, 0.3, -0.76, 0.02, 0.05]), 4);
    paint(max(hypot(x, y + 0.64) - 0.035, 0.08 - h), 9);
  }
  return dist();
}, { step: 0.55, defaults: { tooth: '#efebe2', mouth: '#1a171c', fur: '#26242a' } });

// --- Grimey as Fuck: Fvccboi v2 & 2.1 -----------------------------------------------------------------------------------
// The second Fvccboi: thick square glasses he can hardly hold up, a brim in one clean hoop above them, a small lumpy
// nose, and an underbite with the bottom lip pushed out over a heavy chin.

model('abf2fd1c', 'Grimey as Fuck', 'Fvccboi v2 & 2.1', 'body hat brim frame lens pupil tooth mouth gum brow drip', { hat: 'body', brim: 'hat', gum: 'mouth', brow: 'hat', drip: 'body', pupil: 'lens' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const head = wedge(x, y, z, 0.9, 0.14, 1.14, 0.22, 0.16);
  if (head > 0.7) return head - 0.5;
  add(head, 0);
  add(egg(ax - 0.98, y - 0.08, z - 0.5, 0.12, 0.18, 0.24), 0);
  carve(egg(ax - 1.1, y - 0.05, z - 0.52, 0.06, 0.1, 0.14), 0.03, 0);
  add(smax(head - 0.05, max(0.42 - v, 0.0 - y), 0.04), 1);
  if (n > 0) {
    // Jowls folding at the corners, one smooth chin between them.
    melt(egg(x, v + 0.68, n - 0.12, 0.82, 0.34, 0.36), 0.12, 0);
    melt(tube(ax, v, n, [0.66, -0.12, 0.38, 0.07, 0.8, -0.42, 0.31, 0.085, 0.72, -0.74, 0.3, 0.08, 0.46, -0.94, 0.26, 0.06]), 0.03, 0);
    melt(tube(ax, v, n, [0.88, -0.24, 0.22, 0.07, 0.95, -0.6, 0.12, 0.08, 0.84, -1.0, 0.08, 0.07]), 0.03, 0);
    // The brim.
    const h = disc(x, v - 0.3, 0.88, 0.62);
    paint(h + 0.04, 0);
    add(smax(smax(abs(h) - 0.075, 0.36 - v, 0.05), abs(n - 0.32) - 0.17, 0.07), 2);
    const p = (ax - 0.42) * 0.96 + (v - 0.56) * 0.28, q = (v - 0.56) * 0.96 - (ax - 0.42) * 0.28;
    add(egg(p, q, n - 0.26, 0.2, 0.085, 0.12) + 0.012 * sin(p * 50 + q * 30), 9);
    // Mouth: corners pulled down, dark behind the teeth.
    const w = v + 0.4 + 0.4 * x * x, m = rect(x, w, 0.56, 0.14, 0.13);
    melt(hypot(m - 0.03, n - 0.44) - 0.07, 0.05, 0);
    carve(max(m, 0.24 - n), 0.04, 7);
    add(limb(x, w, n, -0.3, 0.08, 0.38, 0.3, 0.08, 0.38, 0.07), 8);
    for (const [a, r, l] of [[-0.35, 0.1, 0.11], [-0.125, 0.13, 0.145], [0.13, 0.13, 0.145], [0.36, 0.1, 0.11]]) add(egg(x - a, w - 0.01, n - 0.48, r, l, 0.11), 6);
    // The bottom lip, and what runs from it.
    melt(tube(ax, v, n, [0, -0.63, 0.53, 0.12, 0.26, -0.64, 0.49, 0.11, 0.48, -0.68, 0.38, 0.07]), 0.04, 0);
    paint(max(disc(x, v + 0.61, 0.42, 0.12), 0.3 - n), 10);
    // Glasses.
    const g = rect((ax - 0.47) * 0.995 - (v - 0.12) * 0.08, (v - 0.12) * 0.995 + (ax - 0.47) * 0.08, 0.39, 0.29, 0.13);
    add(smax(g, abs(n - 0.28) - 0.12, 0.03), 4);
    add(egg(ax - 0.46, v - 0.12, n - 0.4, 0.29, 0.21, 0.15), 4);
    paint(max(hypot(x + 0.4, v - 0.12) - 0.1, 0.3 - n), 5);
    paint(max(hypot(x - 0.42, v - 0.1) - 0.1, 0.3 - n), 5);
    add(smax(abs(g) - 0.082, abs(n - 0.46) - 0.13, 0.06), 3);
    add(limb(x, v, n, -0.12, 0.24, 0.52, 0.12, 0.24, 0.52, 0.075), 3);
    // Nose: a narrow bridge, a button and two wings.
    melt(tube(x, v, n, [0, 0.16, 0.5, 0.1, 0, -0.02, 0.66, 0.135]), 0.03, 0);
    melt(ball(ax - 0.16, v + 0.07, n - 0.58, 0.105), 0.03, 0);
    carve(ball(ax - 0.07, v + 0.13, n - 0.66, 0.04), 0.02, 0);
  }
  add(limb(ax, v, n, 0.86, 0.22, 0.42, 0.98, 0.24, -0.04, 0.08, 0.06), 3);
  return dist();
}, { step: 0.6, defaults: { mouth: '#1b181b', tooth: '#f3f1ec', lens: '#ecebe4' } });

// --- Grimey as Fuck: Dead Flipper (MX) ----------------------------------------------------------------------------------
// A plain keycap with a leaping dolphin let into its top, in a raised outline, a cross where its eye was.

const DEADFLIPPER = [-0.54, -0.2, -0.54, -0.25, -0.47, -0.27, -0.38, -0.2, -0.27, -0.15, -0.17, -0.12, -0.12, -0.18, -0.05, -0.25, 0.035, -0.29, 0.035, -0.18, 0.08, -0.09, 0.155, -0.08, 0.22, -0.13, 0.245, -0.21, 0.21, -0.3, 0.14, -0.38, 0.12, -0.49, 0.245, -0.43, 0.38, -0.4, 0.52, -0.41, 0.48, -0.33, 0.41, -0.27, 0.39, -0.2, 0.4, -0.05, 0.355, 0.12, 0.245, 0.25, 0.08, 0.33, 0.07, 0.42, 0.11, 0.5, -0.04, 0.46, -0.15, 0.38, -0.2, 0.27, -0.33, 0.225, -0.44, 0.14, -0.5, 0.035, -0.47, -0.07];

model('41b72341', 'Grimey as Fuck', 'Dead Flipper (MX)', 'body top line fish tail cross', { top: 'body', tail: 'fish', cross: 'line' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.09, 0.03, 1.02), 0);
  if (z > 0.8) {
    paint(max(rect(x, y - 0.04, 0.73, 0.73, 0.14), 0.94 - z), 1);
    const d = poly(x, y - 0.03, DEADFLIPPER);
    if (d < 0.2) {
      raise(d - 0.085, 0.035, 2, 0.03);
      const u = x + 0.33, w = y - 0.07;
      raise(d, 0.02, x > 0.02 + 0.5 * (y - 0.03) ? 4 : 3, 0.05);
      paint(max(min(line(u, w, -0.075, 0.05, 0.08, -0.05, 0.03), line(u, w, -0.045, -0.08, 0.045, 0.08, 0.03)), 0.9 - z), 5);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Grimey as Fuck: Typebeast v3 ---------------------------------------------------------------------------------------
// A shaggy cube that is mostly mouth. Three eyes roll about in rings that are far too big for them, the snout is pushed
// up between them, and the jaw hangs open on a jumble of teeth.

const TYPEBEAST3_TEETH = [[0.1, -0.12, 0.28, 0.105, 0.14], [0.3, -0.18, 0.25, 0.108, 0.15], [0.47, -0.31, 0.2, 0.11, 0.16], [0.65, -0.36, 0.13, 0.1, 0.14], [0.42, -0.66, 0.16, 0.1, 0.13], [0.58, -0.58, 0.16, 0.112, 0.15], [0.74, -0.58, 0.1, 0.085, 0.11]];

model('31adf70f', 'Grimey as Fuck', 'Typebeast v3', 'body face rim socket eye nose tooth tongue mouth ear inner lip', { face: 'body', rim: 'face', ear: 'body', inner: 'ear', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.93, 0.13, 1.1, 0.3, 0.18);
  if (b > 0.7) return b - 0.52;
  add(b, 0);
  paint(max(-0.06 - b, v - 0.3 + 0.3 * ax, -0.8 - v, 0.1 - n), 1);
  if (dist() < 0.06) swell(0.02 * garboFur(x, y, z, x, v + 0.3, 7));
  // Ears laid against the top corners.
  const eu = ax - 0.86 - 0.1 * (v - 0.7), ew = v - 0.66, e = smax(abs(eu) * 0.9 + 0.38 * ew - 0.17, -ew - 0.26, 0.14);
  add(smax(e, abs(n - 0.08) - 0.13, 0.06), 9);
  carve(max(e + 0.08, 0.13 - n), 0.03, 10);
  if (n > -0.2) {
    // Rings with the eyes loose in them.
    for (const [a, c, h, R] of [[0, 0.5, 0.14, 0.24], [0.55, 0.2, 0.12, 0.25]]) {
      const r = hypot(ax - a, v - c);
      add(smax(r - R - 0.05, b - h + 0.02, 0.05), 2);
      add(hypot(r - R, b - h) - 0.085, 2);
      carve(max(r - R + 0.07, 0.02 - b), 0.02, 3);
    }
    // The mouth, one hole from corner to corner.
    const m = smin(egg(x, v + 0.4, b, 0.42, 0.42, 0.28), limb(ax, v, b, 0.4, -0.45, 0, 0.86, -0.46, 0, 0.18, 0.12), 0.08);
    carve(m, 0.05, 8);
    // Snout, thrust up and out over it.
    melt(tube(x, v, b, [0, 0.3, 0.08, 0.16, 0, 0.12, 0.24, 0.2]), 0.08, 1);
    add(tube(ax, v, b, [0, 0.02, 0.28, 0.125, 0.26, -0.03, 0.24, 0.11, 0.5, -0.14, 0.14, 0.095, 0.76, -0.22, 0.09, 0.085, 0.96, -0.36, 0.02, 0.085]), 1);
    add(tube(ax, v, b, [0.96, -0.36, 0.02, 0.085, 0.95, -0.56, 0.02, 0.08, 0.7, -0.72, 0.1, 0.095, 0.4, -0.84, 0.12, 0.1, 0, -0.86, 0.14, 0.1]) - 0.03 * sin(x * 9 + 1), 11);
    add(ball(x, v - 0.45, b - 0.15, 0.17), 4);
    add(ball(ax - 0.51, v - 0.15, b - 0.14, 0.18), 4);
    for (const [a, c, h, p, q] of TYPEBEAST3_TEETH) add(egg(ax - a, v - c, b - h, p, q, 0.09), 6);
    add(smax(egg(x, v - 0.21, b - 0.42, 0.29, 0.185, 0.17), abs(x) * 0.6 - (v - 0.01), 0.06), 5);
    carve(ball(ax - 0.11, v - 0.17, b - 0.55, 0.045), 0.02, 5);
    add(tube(x, v, b, [0, -0.44, -0.02, 0.16, -0.01, -0.62, 0.12, 0.22, -0.03, -0.74, 0.2, 0.2]) + 0.02 * clamp(1 - ax / 0.04), 7);
  }
  return dist();
}, { step: 0.55, defaults: { socket: '#17151a', mouth: '#1c161a', tooth: '#f1eee6', nose: '#1b181c' } });

// --- Grimey as Fuck: Garbo Puss v2 --------------------------------------------------------------------------------------
// The square one: small ears, a scowl under three stitched eyes, and a mouth that opens at both ends like a pair of
// goggles, a fang in each, with a lumpy bottom lip that is running off its chin.

const GARBO2_DRIPS = [[-0.78, -0.84, 0.11], [-0.46, -1.0, 0.12], [-0.2, -0.86, 0.1], [0.14, -0.92, 0.12], [0.52, -1.06, 0.11], [0.8, -0.9, 0.1]];

model('f5ea0efe', 'Grimey as Fuck', 'Garbo Puss v2', 'body mask muzzle rim nose eye third goo bead ear inner tooth mouth', { mask: 'body', muzzle: 'body', rim: 'muzzle', third: 'eye', goo: 'muzzle', bead: 'nose', ear: 'body', inner: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.94, 0.14, 1.12, 0.28, 0.18);
  if (b > 0.7) return b - 0.52;
  add(b, 0);
  const u = ax - 0.75, w = v - 0.74;
  add(smax(egg(u, w, n - 0.1, 0.24, 0.27, 0.2), abs(n - 0.1) - 0.13, 0.06), 9);
  carve(egg(u + 0.03, w + 0.05, n - 0.27, 0.14, 0.16, 0.14), 0.03, 10);
  if (n > -0.2) {
    const p = (ax - 0.62) * 0.94 - (v - 0.2) * 0.34, q = (v - 0.2) * 0.94 + (ax - 0.62) * 0.34;
    paint(max(disc(p, q, 0.38, 0.3), 0.05 - n), 1);
    melt(tube(ax, v, b, [0, 0.12, 0.08, 0.12, 0.3, 0.26, 0.08, 0.1, 0.62, 0.44, 0.05, 0.1]), 0.08, 0);
    add(egg(p, q, b - 0.07, 0.29, 0.2, 0.17), 5);
    melt(hypot(disc(x, v - 0.54, 0.24, 0.16), b - 0.02) - 0.05, 0.05, 0);
    add(egg(x, v - 0.54, b - 0.05, 0.25, 0.16, 0.12), 6);
  }
  if (dist() < 0.06 && material() < 2) swell(0.02 * garboFur(x, y, z, x, v + 0.15, 9));
  if (n > -0.2) {
    // The bottom lip with everything on it, then the holes, then the muzzle.
    add(smax(max(ax - 0.92, v + 0.58, -0.84 - v), b - 0.09, 0.05), 7);
    if (v < -0.4) for (const [a, d, r] of GARBO2_DRIPS) melt(limb(x, v, b, a, -0.7, 0.04, a, d, 0.03, r + 0.03, r), 0.06, 7);
    const h = disc(ax - 0.57, v + 0.42 - 0.1 * (ax - 0.57), 0.3, 0.24);
    paint(max(ax - 0.4, abs(v + 0.44) - 0.1, -b), 12);
    carve(max(h, -b - 0.06), 0.04, 12);
    add(tube(ax, v, b, [0, -0.6, 0.12, 0.085, 0.16, -0.57, 0.14, 0.09, 0.32, -0.64, 0.15, 0.09, 0.57, -0.72, 0.15, 0.095, 0.82, -0.62, 0.1, 0.09, 0.93, -0.42, 0.04, 0.085]), 7);
    add(tube(ax, v, b, [0.93, -0.42, 0.04, 0.085, 0.86, -0.23, 0.1, 0.09, 0.6, -0.14, 0.16, 0.095, 0.34, -0.2, 0.18, 0.1]), 3);
    add(egg(ax - 0.17, v + 0.26, b - 0.16, 0.21, 0.15, 0.16), 2);
    melt(egg(x, v + 0.02, b - 0.1, 0.24, 0.24, 0.16), 0.08, 2);
    add(limb(ax, v, b, 0.56, -0.24, 0.12, 0.53, -0.5, 0.18, 0.13, 0.03), 11);
    add(smax(egg(x, v + 0.0, b - 0.3, 0.23, 0.16, 0.13), abs(x) * 0.6 - (v + 0.17), 0.05), 4);
    add(ball(x, v + 0.56, b - 0.25, 0.075), 8);
  }
  return dist();
}, { step: 0.55, defaults: { nose: '#1b181c', eye: '#efece6', mouth: '#1a1518', tooth: '#f3f0ea' } });

// --- Grimey as Fuck: Trash Panda v3 -------------------------------------------------------------------------------------
// The cute one. Two ears stand clear of the key, four eyes crowd round a small round muzzle with its tongue out, and
// a thick white bib of fur hangs down over most of the front.

model('f38b5202', 'Grimey as Fuck', 'Trash Panda v3', 'body mask blaze muzzle bib ear inner white eye nose tongue goo mouth foot', { mask: 'body', blaze: 'body', muzzle: 'bib', bib: 'body', ear: 'body', inner: 'ear', white: 'mask', foot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.82, 0.14, 1.1, 0.32, 0.2);
  if (b > 0.7) return b - 0.52;
  add(b, 0);
  paint(max(y + 0.55, z - 0.3), 13);
  // Ears.
  const u = ax - 0.6 - 0.18 * (v - 0.8), w = v - 0.92, e = smax(egg(u, w, 0, 0.24, 0.32, 0.4), -w - 0.3, 0.06);
  add(smax(e, abs(n - 0.06) - 0.11, 0.07), 5);
  carve(egg(u, w + 0.02, n - 0.2, 0.13, 0.2, 0.14), 0.03, 6);
  if (n > -0.3) {
    const a = atan2(v - 0.1, x), r = hypot(x, v - 0.1), fray = 0.03 * sin(a * 34) + 0.03 * sin(a * 11 + 1);
    // Bib: swells out from the cheeks and ends in points.
    const d = max(disc(x, v + 0.2, 0.96, 0.6) + fray, v - 0.1 - 0.12 * ax);
    add(smax(d, b - 0.1 + 0.06 * max(0, r - 0.5), 0.08), 4);
    paint(max(disc((ax - 0.42) * 0.95 + (v - 0.38) * 0.3, (v - 0.38) * 0.95 - (ax - 0.42) * 0.3, 0.3, 0.4), 0.05 - n), 1);
    paint(max(ax - 0.06 - 0.3 * max(0, v - 0.3) + 0.4 * max(0, v - 0.68), 0.2 - v), 2);
    if (dist() < 0.07) { const m = material(); if (m < 1 || m === 4 || m === 13) swell((m === 4 ? 0.03 : 0.02) * garboFur(x, y, z, x, v - 0.1, 4)); }
    // Eyes in soft lids, whites showing on the outside.
    for (const [p, q, R] of [[0.36, 0.62, 0.13], [0.48, 0.28, 0.17]]) {
      const e = hypot(ax - p, v - q);
      add(hypot(e - R - 0.015, b - 0.05) - 0.055, 1);
      add(egg(ax - p, v - q, b - 0.04, R, R, 0.13), 7);
      add(egg(ax - p + 0.035, v - q, b - 0.09, R * 0.78, R * 0.8, 0.13), 8);
    }
    // Muzzle.
    carve(egg(x, v + 0.28, b - 0.24, 0.23, 0.15, 0.22), 0.03, 12);
    melt(egg(x, v - 0.12, b - 0.2, 0.24, 0.24, 0.25), 0.05, 3);
    add(egg(ax - 0.15, v + 0.02, b - 0.32, 0.21, 0.175, 0.18), 3);
    melt(tube(ax, v, b, [0.3, -0.14, 0.2, 0.06, 0.19, -0.37, 0.22, 0.07, 0, -0.43, 0.24, 0.07]), 0.03, 4);
    add(egg(x, v - 0.2, b - 0.45, 0.18, 0.13, 0.13), 9);
    carve(ball(ax - 0.075, v - 0.18, b - 0.57, 0.04), 0.02, 9);
    add(egg(x, v + 0.29, b - 0.34, 0.14, 0.14, 0.1), 10);
    // Drool, and a small fang beside it.
    add(limb(ax, v, b, 0.36, -0.14, 0.26, 0.38, -0.38, 0.22, 0.055, 0.075), 11);
    add(limb(ax, v, b, 0.47, -0.14, 0.2, 0.5, -0.27, 0.18, 0.05, 0.055), 11);
    add(limb(ax, v, b, 0.26, -0.12, 0.34, 0.26, -0.27, 0.34, 0.06, 0.03), 7);
  } else if (dist() < 0.06) swell(0.02 * garboFur(x, y, z, abs(x) > abs(y) ? y : x, z - 1.3, 4));
  return dist();
}, { step: 0.55, defaults: { white: '#f1efec', eye: '#17151a', nose: '#17151a', tongue: '#e88aa0', mouth: '#2c1c20' } });

// --- Grimey as Fuck: Garbo Puss v3 ------------------------------------------------------------------------------------
// The badger-faced one: a broad snout over a mouth so full of guts that they hang down to the foot of the key,
// round eyes with a star scratched into each, a third one on the forehead and a fang in one corner.

const GARBO3_GUTS = [
  [-0.62, -0.56, 0.32, 0.1, -0.82, -0.68, 0.2, 0.12, -0.84, -0.88, 0.14, 0.11, -0.64, -0.92, 0.22, 0.11, -0.6, -0.76, 0.28, 0.09],
  [-0.42, -0.48, 0.38, 0.12, -0.46, -0.72, 0.36, 0.13, -0.4, -1.02, 0.24, 0.12],
  [-0.2, -0.46, 0.43, 0.12, -0.2, -0.62, 0.44, 0.15, -0.15, -0.8, 0.38, 0.12],
  [-0.22, -1.0, 0.27, 0.12, 0.02, -0.9, 0.34, 0.13, 0.2, -1.02, 0.25, 0.12],
  [0.05, -0.46, 0.42, 0.11, 0.08, -0.72, 0.43, 0.13],
  [0.27, -0.46, 0.4, 0.13, 0.3, -0.66, 0.4, 0.15, 0.36, -0.88, 0.3, 0.13],
  [0.5, -0.52, 0.35, 0.1, 0.55, -0.66, 0.34, 0.12, 0.6, -1.0, 0.18, 0.13],
  [0.66, -0.58, 0.28, 0.1, 0.82, -0.66, 0.18, 0.12, 0.88, -0.86, 0.1, 0.11],
];
const GARBO3_CUPS = [[-0.44, -0.8, 0.47], [0.07, -0.68, 0.56], [0.57, -0.74, 0.45], [0.0, -0.95, 0.46], [-0.72, -0.98, 0.3]];

model('82ed3e68', 'Grimey as Fuck', 'Garbo Puss v3', 'body mask muzzle nose eye star mouth tooth guts cup ear', { mask: 'body', muzzle: 'body', guts: 'muzzle', cup: 'guts', ear: 'body', tooth: 'eye', star: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.18, 0.28, 0.24), 0);
  if (dist() > 0.6) return dist() - 0.35;
  // Ears: thick rims on the back corners.
  const u = ax - 0.78, w = v - 0.74;
  add(smax(egg(u, w, n - 0.04, 0.24, 0.28, 0.2), abs(n - 0.04) - 0.13, 0.08), 0);
  carve(egg(u + 0.03, w + 0.04, n - 0.2, 0.13, 0.17, 0.14), 0.03, 10);
  if (n > 0) {
    melt(egg(x, v - 0.3, n - 0.02, 0.86, 0.64, 0.38), 0.12, 0);
    // Lower half of the face, cheeks and all.
    paint(0.06 + 0.35 * max(0, ax - 0.5) + v, 2);
    const e = hypot(ax - 0.44, v - 0.27);
    melt(hypot(e - 0.23, n - 0.32) - 0.07, 0.08, 1);
    paint(min(e - 0.33, rect(ax - 0.5, v - 0.25, 0.5, 0.13 + 0.08 * ax, 0.1)) - 0.03 * sin(atan2(v - 0.27, ax - 0.44) * 13), 1);
  }
  if (dist() < 0.06) swell(0.014 * sin(atan2(v + 0.1, x) * 30 + 9 * noise(x * 3, v * 3, z * 3, 5)) * smooth(0.45, 0.7, hypot(x, v + 0.1)) * smooth(-0.5, -0.3, v));
  if (n > 0) {
    add(ball(ax - 0.45, v - 0.27, n - 0.33, 0.235), 4);
    const p = ax - 0.42, q = v - 0.27;
    paint(max(min(abs(p + q) / 0.045 + abs(p - q) / 0.19, abs(p - q) / 0.045 + abs(p + q) / 0.19) - 1, 0.4 - n), 5);
    melt(egg(x, v - 0.72, n - 0.2, 0.24, 0.2, 0.14), 0.06, 0);
    add(egg(x, v - 0.72, n - 0.27, 0.19, 0.15, 0.14), 4);
    paint(max(disc(x, v - 0.72, 0.05, 0.05), 0.35 - n), 5);
    // The mouth, open right up into the cheeks.
    carve(tube(ax, v, n, [0.2, -0.46, 0.46, 0.09, 0.58, -0.38, 0.4, 0.1, 0.82, -0.18, 0.28, 0.07]), 0.04, 6);
    melt(tube(ax, v, n, [0.56, -0.6, 0.26, 0.09, 0.8, -0.48, 0.22, 0.1, 0.94, -0.2, 0.14, 0.08]), 0.06, 2);
    if (x < 0) add(limb(x, v, n, -0.64, -0.24, 0.32, -0.6, -0.42, 0.38, 0.09, 0.03), 7);
    // Snout: two fat jowls and a wide nose.
    melt(tube(ax, v, n, [0.12, -0.18, 0.48, 0.2, 0.36, -0.2, 0.42, 0.17, 0.62, -0.1, 0.3, 0.11]), 0.07, 2);
    melt(egg(x, v - 0.02, n - 0.42, 0.26, 0.2, 0.22), 0.1, 2);
    add(smax(egg(x, v + 0.03, n - 0.64, 0.24, 0.16, 0.13), 0.6 * ax - v - 0.17, 0.06), 3);
    carve(egg(ax - 0.11, v + 0.05, n - 0.75, 0.05, 0.04, 0.06), 0.02, 3);
    // Guts.
    if (v < -0.3) {
      let d = 9;
      for (const g of GARBO3_GUTS) d = min(d, tube(x, v, n, g));
      add(d, 8);
      for (const [a, b, h] of GARBO3_CUPS) {
        const r = hypot(x - a, v - b);
        add(smax(r - 0.075, abs(n - h) - 0.04, 0.03), 9);
        carve(max(r - 0.03, h - 0.02 - n), 0.01, 6);
      }
    }
  }
  return dist();
}, { step: 0.55, defaults: { nose: '#1a181b', eye: '#efece2', mouth: '#1c1418' } });

// --- Grimey as Fuck: Grimace Cubed (MX) -------------------------------------------------------------------------------
// The knotted head pressed flat into a tall square key: two ribbed pipes with an eye at the end of each, a bone plate
// between them, a wide mouth with paired teeth, and a robe with a shaggy beard down the front.

const GRIMACE3_MOUTH = [-0.1, 0.04, 0.24, 0.04, 0.3, -0.18, 0.64, -0.26, 0.66, -0.44, 0.36, -0.44, 0.26, -0.36, -0.1, -0.32];
const GRIMACE3_EAR = [-0.24, 0.46, -0.22, 0.72, -0.02, 0.86, 0.46, 0.98, 0.34, 0.68, 0.14, 0.36, -0.08, 0.24];

model('ee2208a1', 'Grimey as Fuck', 'Grimace Cubed (MX)', 'body side ear plate rib eye mouth tongue tooth gum robe beard', { side: 'body', ear: 'body', plate: 'body', rib: 'body', robe: 'body', beard: 'robe', gum: 'mouth', tongue: 'mouth', tooth: 'eye' }, (x, y, z) => {
  const ax = abs(x), h = 1.2 + 0.1 * y, t = z - h, w = 1 - 0.24 * z / 1.2;
  begin();
  add(smax(cap(x, y, z, 0.76, 0.06, 0, 1.4), t, 0.12), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (dist() < 0.12) {
    const front = -y - w + 0.04 * z, side = ax - w;
    if (t > -0.16) {
      // Ribbed pipes with a rim round them.
      const r = rect(ax - 0.45, y - 0.27, 0.23, 0.5, 0.21);
      carve(max(r + 0.05, -0.12 - t), 0.03, 4);
      add(smax(r + 0.05, abs(t + 0.08 - 0.05 * abs(cos((y + 0.7 * (ax - 0.45) ** 2) * 24))) - 0.06, 0.02), 4);
      // Mouth: a hollow from one side to the other, under the plate.
      carve(max(poly(ax, y, GRIMACE3_MOUTH) - 0.03, -0.17 - t), 0.03, 6);
      add(hypot(hypot(ax - 0.07, (y + 0.08) * 0.8) - 0.07, t + 0.07) - 0.045, 7);
      // Bone plate with two curled slots and two prongs.
      const p = min(rect(x, y - 0.44, 0.19 - 0.05 * y, 0.32, 0.08), rect(ax - 0.14, y - 0.09, 0.045, 0.12, 0.04));
      carve(max(p - 0.03, -0.1 - t), 0.02, 6);
      add(smax(p, abs(t + 0.06) - 0.1, 0.05), 3);
      carve(max(min(abs(hypot(ax - 0.075, y - 0.52) - 0.05) - 0.018, rect(x, y - 0.3, 0.1, 0.018)), -0.01 - t), 0.01, 6);
      raise(abs(r - 0.01) - 0.035, 0.07, 0);
      add(egg(ax - 0.45, y - 0.03, t - 0.02, 0.17, 0.2, 0.18), 5);
      // Two thin barbs stand up from the lip.
      add(limb(ax, y, t, 0.24, -0.34, 0.02, 0.21, -0.14, 0.05, 0.05, 0.015), 0);
      // Gum pockets with two teeth each; the lip between them.
      const g = rect(ax - 0.49, y + 0.52, 0.22, 0.19, 0.14);
      carve(max(g, -0.12 - t), 0.03, 9);
      for (const [a, b] of [[0.4, -0.47], [0.57, -0.44]]) add(limb(ax, y, t, a, b + 0.02, 0, a + 0.01, b - 0.1, 0.06, 0.085, 0.055), 8);
      melt(tube(ax, y, t, [0.24, -0.62, -0.02, 0.07, 0.24, -0.4, 0, 0.055]), 0.03, 0);
    }
    if (y < -0.4 && -y > ax - 0.12) {
      // Robe: folds running down from the lip to both sides, the beard hanging in the gap.
      const f = ax - 0.3 - 0.22 * (h - z), b = ax - 0.05 - 0.36 * max(0, 1 - z);
      const k = rect(x, z - 0.42, 0.66 + 0.2 * (0.5 - z), 0.62, 0.2);
      if (z < 1.02) {
        carve(max(k, front * -1 - 0.06), 0.03, 10);
        add(smax(k + 0.02, abs(front + 0.08) - 0.05, 0.03) - 0.07 * abs(sin((z * 0.9 + 0.5 * ax) * 12)), 10);
        add(smax(max(b, z - 0.82), abs(front - 0.01) - 0.07, 0.03) - 0.025 * sin(x * 22 + 4 * sin(z * 13)) * cos(z * 17 + 5 * x), 11);
      }
      add(tube(ax, z, front, [0, 1.08, -0.04, 0.15, 0.08, 0.95, 0.0, 0.11]), 10);
      if (f > 0.4 && z < 1) swell(0.03 * sin(z * 34));
    } else if (side > -0.2) {
      // Wrinkled hide and a pointed ear on each side.
      if (z < 1.0 && y > -0.62 && y < 0.72) {
        paint(max(rect(y - 0.05, z - 0.45, 0.62 + 0.1 * (0.5 - z), 0.5, 0.06), -0.2 - side), 1);
        if (material() === 1) swell(-0.03 + 0.022 * sin(y * 21 + 5 * sin(z * 9)) * sin(z * 24 + 4 * sin(y * 7)));
      }
      const e = poly(y, z, GRIMACE3_EAR) - 0.05;
      add(smax(e, abs(side) - 0.09, 0.05), 2);
      carve(max(e + 0.11, -0.01 - side), 0.03, 2);
      add(max(disc(y + 0.04, z - 0.58, 0.05, 0.12), abs(side) - 0.07), 2);
    }
  }
  return dist();
}, { step: 0.55, defaults: { mouth: '#241a1e', eye: '#ecebe4' } });

// --- Grimey as Fuck: Fvccblank ----------------------------------------------------------------------------------------
// A man at the end of his rope: a cap with its brim pushed up, heavy square glasses, wide eyes, gritted teeth in a
// crooked mouth with something running out of it, and a neck in rolls down to the foot of the key.

model('8c5bfdea', 'Grimey as Fuck', 'Fvccblank', 'body hat brim strap glasses eye pupil brow mouth tooth gum goo shirt nose', { brim: 'hat', strap: 'hat', shirt: 'body', nose: 'body', brow: 'hat', goo: 'mouth', gum: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.76, 0.2, 1.2, 0.34, 0.16), 0);
  if (dist() > 0.5) return dist() - 0.3;
  // The back of the cap is a box of its own, corduroy all over.
  add(smax(cap(x, y, z, 0.8, 0.1, 0, 1.24), max(0.36 - 0.35 * (z - 0.6) - y, 0.3 - z), 0.05) - (dist() < 0.1 ? 0.012 * sin(z * 50) : 0) - 0.03, 1);
  // Ears on the sides.
  add(smax(egg(ax - 0.86, y + 0.04, z - 0.55, 0.14, 0.17, 0.22), abs(ax - 0.9) - 0.12, 0.05), 0);
  carve(egg(ax - 1.02, y + 0.06, z - 0.57, 0.08, 0.09, 0.13), 0.03, 0);
  // Rolls of neck below the chin.
  if (dist() < 0.12 && v < -0.5 && z < 0.72 && y < 0.3) {
    paint(z - 0.27, 12);
    swell(0.03 - 0.035 * cos((v + 0.5) * 28));
  }
  if (n > 0) {
    // Forehead, cheeks and chin.
    melt(egg(x, v + 0.36, n - 0.2, 0.68, 0.34, 0.24), 0.08, 0);
    // Brim, folded up over the forehead from one temple to the other.
    add(tube(ax, v, n, [0, 0.98, 0.2, 0.1, 0.3, 0.96, 0.18, 0.1, 0.56, 0.84, 0.14, 0.1, 0.72, 0.58, 0.1, 0.09]), 2);
    add(tube(ax, v, n, [0, 1.02, 0.02, 0.13, 0.36, 1.0, 0.0, 0.13, 0.68, 0.84, -0.04, 0.12, 0.84, 0.56, -0.08, 0.1]), 3);
    paint(max(disc(x, v - 0.56, 0.62, 0.36), 0.05 - n), material() === 1 ? 0 : material());
    // Brows, bushy, under the brim.
    add(tube(ax, v, n, [0.22, 0.56, 0.36, 0.07, 0.4, 0.66, 0.34, 0.09, 0.58, 0.58, 0.3, 0.06]) - 0.015 * sin(ax * 60 + v * 30), 7);
    // Glasses over popping eyes.
    const p = (ax - 0.4) * 0.98 + (v - 0.27) * 0.16, q = (v - 0.27) * 0.98 - (ax - 0.4) * 0.16;
    const g = rect(p, q, 0.31, 0.23, 0.13);
    carve(max(g, 0.22 - n), 0.02, 5);
    add(egg(p, q, n - 0.27, 0.27, 0.2, 0.19), 5);
    paint(max(abs(hypot(ax - 0.36, v - 0.26) - 0.055) - 0.03, 0.3 - n), 6);
    add(smax(abs(g) - 0.06, abs(n - 0.38) - 0.1, 0.05), 4);
    add(limb(x, v, n, -0.12, 0.33, 0.43, 0.12, 0.33, 0.43, 0.065), 4);
    add(limb(ax, y, z, 0.7, -0.14, 0.9, 0.86, 0.24, 0.78, 0.09, 0.08), 4);
    // Nose: narrow bridge, wide wings.
    melt(tube(x, v, n, [0, 0.26, 0.34, 0.07, 0, 0.04, 0.5, 0.11]), 0.04, 13);
    melt(egg(ax - 0.11, v - 0.02, n - 0.42, 0.09, 0.075, 0.09), 0.03, 13);
    // A mouth pulled down on one side and up on the other, dark in the corners.
    const u = x * 0.96 + (v + 0.32) * 0.27, k = (v + 0.32) * 0.96 - x * 0.27 + 0.3 * x * x;
    const m = rect(u, k, 0.5, 0.14 + 0.06 * (0.4 - abs(u)), 0.12);
    melt(hypot(max(m, 0), n - 0.36) - 0.08, 0.05, 0);
    carve(max(m, 0.2 - n), 0.02, 8);
    add(max(rect(u, k - 0.1, 0.4, 0.05, 0.04), abs(n - 0.33) - 0.06), 10);
    for (let i = 0; i < 4; i++) add(egg(u + 0.27 - 0.18 * i, k - 0.0, n - 0.39, 0.095, 0.12, 0.08), 9);
    // What runs out of it.
    const o = smin(smin(disc(x - 0.02, v + 0.5, 0.24, 0.08), line(x, v, -0.1, -0.5, -0.12, -0.68, 0.05), 0.05), line(x, v, 0.08, -0.5, 0.09, -0.78, 0.05), 0.05);
    if (dist() < 0.1) raise(o, 0.045, 11);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f2f0ea', pupil: '#17151a', mouth: '#1d1518', tooth: '#f2efe6' } });

// --- Lo-Ki Caps: KaiBuu -----------------------------------------------------------------------------------------------
// A pillow of a head shouting with its eyes screwed shut: a stub of a horn that trails off over the back, steam holes
// on both sides of it, and a broad tongue that spills over the front edge.

model('d644cd4a', 'Lo-Ki Caps', 'KaiBuu', 'body eye mouth tongue horn ear hole', { horn: 'body', ear: 'body', hole: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.32, 1.14, 0.28, 0.3), 0);
  // Ears: small cups on the upper corners.
  melt(egg(ax - 0.88, v - 0.52, n + 0.1, 0.17, 0.18, 0.18), 0.05, 5);
  carve(egg(ax - 0.96, v - 0.54, n - 0.04, 0.09, 0.1, 0.1), 0.03, 5);
  // The horn: a flat stub that stands up out of the crown, then trails away to the right.
  melt(tube(x, v, n, [0.02, 0.62, 0.06, 0.24, 0.02, 0.86, 0.16, 0.23, 0.02, 1.0, 0.1, 0.22]), 0.08, 4);
  melt(tube(x, y, z, [0.1, 0.8, 1.06, 0.14, 0.42, 0.86, 1.04, 0.12, 0.72, 0.7, 1.02, 0.09]), 0.05, 4);
  if (n > 0) {
    // Puffed cheeks running into the lip.
    melt(egg(ax - 0.56, v + 0.24, n - 0.12, 0.42, 0.44, 0.28), 0.16, 0);
    melt(egg(x, v - 0.14, n - 0.1, 0.66, 0.42, 0.26), 0.2, 0);
    if (dist() < 0.1) for (const [a, b] of [[0.42, 0.56], [0.48, 0.7], [0.44, 0.84]]) sink(hypot(ax - a, v - b) - 0.045, 0.06, 6);
    // Eyes, squeezed into two short slanted creases.
    const e = min(line(ax, v, 0.28, -0.04, 0.38, 0.09, 0.045), line(ax, v, 0.38, 0.09, 0.55, 0.15, 0.04));
    if (dist() < 0.1) sink(e, 0.05, 1, 0.02);
    // Mouth like a bone lying down, a raised lip all round.
    const m = smin(disc(ax - 0.36, v + 0.46, 0.2, 0.17), rect(x, v + 0.42 + 0.1 * x * x, 0.34, 0.1, 0.08), 0.1);
    melt(hypot(max(m, 0), n - 0.36) - 0.1, 0.1, 0);
    carve(max(m, 0.32 - n), 0.03, 2);
    // Tongue: narrow at the lip, wide and hollow-ended where it hangs.
    const b = 0.2 + 0.17 * smooth(-0.7, -1.05, v);
    add(smax(max(ax - b, v + 0.46 + 0.3 * x * x, -1.06 - v - 0.25 * (0.12 - x * x)), abs(n - 0.42 + 0.26 * max(0, -0.68 - v) - 0.1 * x * x) - 0.1, 0.07), 3);
  }
  return dist();
}, { step: 0.65, defaults: { mouth: '#231a1c', tongue: '#d62c28' } });

// --- Lo-Ki Caps: Sushi the Sluggo -------------------------------------------------------------------------------------
// A hooded slug: five eyes in a horseshoe round a drooping snout, folds down its flanks, and an arched mouth at the
// foot of the key with a pebbled tongue in it.

const SUSHI_EYES = [[-0.36, 0.44, 0.32], [-0.56, 0.1, 0.3], [0.04, 0.42, 0.38], [0.42, 0.4, 0.3], [0.56, 0.06, 0.28]];

model('5f94dd00', 'Lo-Ki Caps', 'Sushi the Sluggo', 'body eye nose tongue blaze', { nose: 'body', blaze: 'body', tongue: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const w = wedge(x, y, z, 0.8, 0.34, 1.22, 0.34, 0.3);
  add(smax(w, v + 0.42 * ax * ax - 0.98, 0.24), 0);
  if (dist() > 0.5) return dist() - 0.3;
  melt(egg(x, v - 0.56, n - 0.08, 0.6, 0.42, 0.3), 0.24, 0);
  melt(egg(x - 0.04, v - 0.86, n - 0.1, 0.16, 0.14, 0.14), 0.14, 0);
  if (dist() < 0.08) swell(0.03 * sin(atan2(y, ax) * 8 + 3 * z) * smooth(0.6, 0.85, max(ax, y)) * smooth(1.1, 0.7, z));
  if (n > 0) {
    // Snout.
    melt(tube(x, v, n, [0.03, 0.26, 0.24, 0.14, 0.03, -0.04, 0.36, 0.2]), 0.18, 4);
    melt(egg(x - 0.03, v + 0.16, n - 0.46, 0.25, 0.19, 0.17), 0.06, 2);
    carve(egg(abs(x - 0.03) - 0.1, v + 0.28, n - 0.62, 0.035, 0.05, 0.05), 0.03, 2);
    // Mouth arch under a thick lip; the tongue in it is all pebbles, in staggered rows.
    const m = disc(x, v + 1.16, 0.64, 0.58);
    if (z > 0.05) melt(hypot(max(m, 0) - 0.08, w + 0.02) - 0.09, 0.14, 0);
    carve(max(m, -0.2 - w), 0.05, 0);
    if (m < 0.1) {
      const a = x / 0.17, b = v / 0.15, r = round(b), o = (r & 1) * 0.5, c = round(a - o) + o;
      add(smax(m - 0.03, w + 0.05 - 0.05 * (1 - 3.4 * min(0.3, (a - c) ** 2 + (b - r) ** 2)), 0.04), 3);
    }
    // Eyes, cut like gems.
    for (const [p, q, h] of SUSHI_EYES) {
      melt(egg(x - p, v - q, n - h + 0.06, 0.2, 0.18, 0.14), 0.05, 0);
      add(egg(x - p, v - q, n - h - 0.03, 0.17, 0.145, 0.15), 1);
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Lo-Ki Caps: SonBuu -----------------------------------------------------------------------------------------------
// A lean, sneering face that fills the key, soft as wax: a round crown that runs down between the brows, a lobe over each
// temple, ears at the widest point, brows in a deep V, slanted eyes under them, a sharp nose and a small mouth pulled up
// at one corner.

model('1b26cb64', 'Lo-Ki Caps', 'SonBuu', 'body eye mouth crown brow nose ear', { crown: 'body', brow: 'body', nose: 'body', ear: 'body', mouth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.5, 0.98, 0.14, 0.36), 0);
  // Crown and temples: three lobes with furrows between them.
  melt(egg(ax - 0.55, y - 0.32, z - 0.94, 0.43, 0.5, 0.39), 0.1, 0);
  melt(egg(x, v - 0.7, n - 0.1, 0.48, 0.48, 0.34), 0.05, 3);
  // Ears at the sides.
  melt(egg(ax - 0.95, y - 0.04, z - 0.64, 0.19, 0.28, 0.26), 0.1, 6);
  if (n > 0) {
    // Cheeks and jaw: one smooth egg, then cheekbones and chin.
    melt(egg(x, v + 0.16, n - 0.12, 0.85, 0.75, 0.36), 0.24, 0);
    melt(egg(ax - 0.5, v + 0.08, n - 0.32, 0.26, 0.2, 0.16), 0.14, 0);
    melt(egg(x, v + 0.58, n - 0.32, 0.3, 0.18, 0.16), 0.2, 0);
    // Brows, high over the eyes and turned down at the temples.
    melt(tube(ax, v, n, [0.07, 0.24, 0.48, 0.08, 0.34, 0.43, 0.45, 0.11, 0.62, 0.48, 0.36, 0.12, 0.88, 0.33, 0.18, 0.1]), 0.07, 4);
    // Slanted eyes, a flat edge above and a curve below.
    const p = (ax - 0.42) * 0.96 + (v - 0.17) * 0.28, q = (v - 0.17) * 0.96 - (ax - 0.42) * 0.28;
    const e = smax(disc(p, q - 0.05, 0.3, 0.17), q - 0.07, 0.03);
    carve(max(e - 0.03, 0.3 - n), 0.05, 0);
    add(smax(e, abs(n - 0.34) - 0.1, 0.04), 1);
    // Nose.
    melt(tube(x, v, n, [0, 0.26, 0.44, 0.06, 0, -0.1, 0.57, 0.085]), 0.06, 5);
    melt(egg(ax - 0.09, v + 0.12, n - 0.5, 0.07, 0.055, 0.07), 0.04, 5);
    // Lips.
    const u = x + 0.03, k = v + 0.36 - 0.16 * u;
    melt(egg(u, k, n - 0.42, 0.3, 0.17, 0.13), 0.06, 0);
    const m = disc(u, k + 0.5 * u * u, 0.18, 0.07);
    if (dist() < 0.1) sink(m, 0.05, 2, 0.02);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#1b191c' } });

// --- Lo-Ki Caps: KiBuu V2 ---------------------------------------------------------------------------------------------
// The bully grown up: a square head with every edge melted round, the horn slicked back over the crown until it is one
// more soft lobe that trails off to the right, brows rolled into a V, big slanted eyes that open wide at the outer end,
// ears low on the sides and a wide grin with a fang at each end of the upper teeth.

const KIBUU_EYE = [0.1, -0.04, 0.3, 0.16, 0.66, 0.38, 0.78, 0.26, 0.7, 0.02, 0.42, -0.1];

model('ad5e4534', 'Lo-Ki Caps', 'KiBuu V2', 'body brow horn eye pupil tooth mouth tongue ear base', { brow: 'body', horn: 'body', ear: 'body', base: 'body', mouth: 'body', pupil: 'eye', tongue: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.4, 1.04, 0.2, 0.34), 0);
  // Temples, then the horn between them: a broad low lobe that starts between the brows and ends as a tail at the back.
  melt(egg(ax - 0.54, y - 0.34, z - 0.92, 0.42, 0.48, 0.38), 0.12, 0);
  melt(egg(x, v - 0.68, n - 0.1, 0.42, 0.46, 0.29), 0.07, 2);
  melt(tube(x, y, z, [0.1, 0.66, 1.02, 0.24, 0.46, 0.74, 1.04, 0.2, 0.74, 0.64, 1.0, 0.15]), 0.08, 2);
  // Ears.
  melt(egg(ax - 0.95, y + 0.04, z - 0.56, 0.16, 0.24, 0.22), 0.07, 8);
  if (n > 0) {
    melt(egg(x, v - 0.04, n - 0.08, 0.86, 0.8, 0.34), 0.2, 0);
    // Brows: a roll from the root of the nose up over each eye to the temple.
    melt(tube(ax, v, n, [0.05, 0.16, 0.46, 0.08, 0.32, 0.43, 0.42, 0.12, 0.62, 0.6, 0.3, 0.13, 0.86, 0.48, 0.12, 0.1]), 0.08, 1);
    // Eyes.
    const e = poly(ax, v, KIBUU_EYE) - 0.02;
    carve(max(e - 0.02, 0.26 - n), 0.05, 0);
    add(smax(e, abs(n - 0.33 + 0.16 * ax * ax) - 0.1, 0.05), 3);
    paint(max(disc(ax - 0.44, v - 0.12, 0.08, 0.1), 0.3 - n, e + 0.02), 4);
    // A flat nose, hardly more than two nostrils.
    melt(egg(x, v + 0.08, n - 0.38, 0.22, 0.11, 0.12), 0.1, 0);
    if (dist() < 0.1) sink(disc(ax - 0.08, v + 0.1, 0.05, 0.03), 0.04, 0);
    // The grin: turned up at the corners, soft lips round it, teeth above and below, tongue between.
    const w = v + 0.45 - 0.25 * x * x, h = n - 0.32 - 0.16 * min(0, w), m = smax(disc(x, w - 0.1, 0.5, 0.42), w - 0.16, 0.06);
    melt(hypot(max(m, 0), h) - 0.08, 0.08, 0);
    carve(max(m, -0.17 - h), 0.03, 6);
    add(egg(x, w + 0.06, h + 0.13, 0.27, 0.13, 0.12), 7);
    add(smax(max(m, 0.05 - w), abs(h) - 0.08, 0.03), 5);
    add(limb(ax, w, h, 0.38, 0.1, 0.02, 0.35, -0.12, 0.06, 0.09, 0.02), 5);
    add(smax(max(m, w + 0.18, ax - 0.24), abs(h) - 0.08, 0.03), 5);
  }
  // The skirt: a strip along the front edge, the whole of the flanks and the back.
  if (material() === 0) paint(v + 0.84 - 3 * max(0, 0.12 - n), 9);
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#1b191c', tooth: '#f3f1ec' } });

// --- Lo-Ki Caps: Metall Cap (Met) -------------------------------------------------------------------------------------
// A little fellow under a big round hard hat with a cross on the front, two staring eyes below the brim, a small
// round mouth, and a body that slumps out over the corners of the key.

model('84b02b9a', 'Lo-Ki Caps', 'Metall Cap (Met)', 'body helmet cross knob eye pupil mouth', { helmet: 'body', cross: 'helmet', knob: 'helmet', mouth: 'eye', pupil: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The body: a low cushion with creases pulled in from the corners.
  add(cap(x, y, z, 0.6, 0.3, 0, 0.86), 0);
  if (dist() < 0.1 && z < 0.8) swell(0.045 * sin(z * 13 + 2.6 * ax * ax + 1.4 * x) * smooth(0.1, 0.5, z) * smooth(0.8, 0.5, z));
  melt(egg(x, y - 0.06, z - 0.72, 0.72, 0.68, 0.52), 0.16, 0);
  // Hard hat, tipped well back so that the face shows, its brim rolled.
  const f = 0.867 * v + 0.498 * n - 0.45, g = 0.498 * v - 0.867 * n;
  add(smax(egg(x, g, f, 0.88, 0.84, 0.76), -f - 0.05, 0.07), 1);
  if (material() === 1 && dist() < 0.1 && f < 0.2) swell(0.018 * sin(f * 42 + 3 * x));
  add(limb(ax, g, f, 0.8, -0.24, 0.3, 0.76, 0.2, 0.38, 0.11, 0.09), 3);
  if (n > 0) {
    // Cross, standing proud on the front of the hat.
    const c = (v - 0.62) * 0.99 + x * 0.1, a = x * 0.99 - (v - 0.62) * 0.1;
    if (material() === 1 && dist() < 0.2) raise(min(rect(a, c, 0.11, 0.3, 0.03), rect(a, c, 0.3, 0.11, 0.03)), 0.06, 2);
    melt(egg(x, v + 0.3, n - 0.26, 0.66, 0.5, 0.42), 0.1, 0);
    melt(egg((ax - 0.54) * 0.92 + (v + 0.8) * 0.4, (v + 0.8) * 0.92 - (ax - 0.54) * 0.4, n - 0.24, 0.42, 0.2, 0.2), 0.07, 0);
    // Eyes joined like goggles.
    if (v < 0.1) {
      const e = smin(disc(ax - 0.27, v + 0.25, 0.26, 0.21), rect(x, v + 0.28, 0.12, 0.07, 0.04), 0.06);
      add(smax(e, abs(n - 0.68 + 0.4 * x * x) - 0.14, 0.06), 4);
      paint(max(disc(ax - 0.23, v + 0.23, 0.08, 0.15), 0.5 - n), 5);
    }
    // The mouth is a short pipe.
    const m = hypot(x - 0.02, v + 0.66);
    add(smax(m - 0.14, abs(n - 0.6) - 0.14, 0.05), 6);
    carve(max(m - 0.05, 0.5 - n), 0.02, 5);
  }
  return dist();
}, { step: 0.65 });

// --- Lo-Ki Caps: SkullCap ---------------------------------------------------------------------------------------------
// A toadstool with a skull for a cap: three beads in each eye socket, two nose holes, and a thick folded stem that
// makes up the lower half of the key.

model('8e455181', 'Lo-Ki Caps', 'SkullCap', 'body stem eye pupil nose', { stem: 'body', nose: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Stem, in folds that gather under the cap.
  add(smax(wedge(x, y, z, 0.88, 0.2, 1.0, 0.24, 0.2), v + 0.1 - 0.3 * x * x, 0.1), 1);
  if (dist() < 0.1) {
    const u = -y > ax ? x : 5 + y;
    swell(0.045 * (abs(sin(u * 11 + 1.2 * sin(u * 4) + 0.5 * z)) - 0.5) * smooth(-0.1, 0.2, z));
  }
  // Cap: a blunt pyramid, a ridge down the middle, the edge lower in front than at the sides.
  const rim = v + 0.36 - 0.34 * x * x + 0.03 * sin(x * 13);
  let d = wedge(x, y, z, 0.94, 0.14, 1.32, 0.4, 0.2) - 0.075;
  d = smax(d, (n - 0.5) + 0.34 * ax, 0.14);
  d = smax(d, (v + 0.32 * ax - 1.02) * 0.95, 0.12);
  d = smax(d, max(-rim, 0.3 - z), 0.08);
  add(d, 0);
  if (n > 0) {
    // Brow, cheeks and the snout between the sockets.
    melt(egg(x, v - 0.08, n - 0.34, 0.24, 0.3, 0.2), 0.14, 0);
    const a = ax - 0.46, b = v - 0.24;
    melt(hypot(hypot(a, b) - 0.27, n - 0.34) - 0.05, 0.08, 0);
    carve(egg(a, b, n - 0.46, 0.26, 0.25, 0.16), 0.05, 0);
    for (const [p, q] of [[-0.05, 0.13], [0.15, 0.0], [-0.05, -0.13]]) {
      add(ball(a - p, b - q, n - 0.4, 0.155), 2);
      paint(ball(a - p + 0.01, b - q, n - 0.56, 0.085), 3);
    }
    carve(egg(ax - 0.095, v + 0.06, n - 0.54, 0.075, 0.085, 0.12), 0.03, 4);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Lo-Ki Caps: Potion -----------------------------------------------------------------------------------------------
// A round glass jar lying on its back, mouth to the rear: a barrel with soft shoulders, a pinched neck, a thick rolled
// rim as wide as the body, and an arch scooped out of the foot.

model('ac469407', 'Lo-Ki Caps', 'Potion', 'body lip', { lip: 'body' }, (x, y, z) => {
  begin();
  // Every ring of the jar is round on top; the body stands on straight sides, the rim is round below as well.
  const a = 0.05 * x * x, r = rect(x, z + a, 1, 1.12, 0.62);
  add(smax(smax(r + 0.01 + 0.03 * (y + 1), y - 0.58, 0.42), -y - 0.98 + 0.08 * z, 0.34), 0);
  carve(egg(x, y + 1.1, z + 0.02, 0.78, 0.26, 0.5), 0.05, 0);
  melt(max(r + 0.17, abs(y - 0.6) - 0.24), 0.05, 0);
  add(smax(rect(x, z - 0.66 + a, 1.04, 0.52, 0.46), abs(y - 0.87) - 0.15, 0.14), 1);
  return max(dist(), -z);
}, { step: 0.75 });

// --- Lo-Ki Caps: ScreenCap --------------------------------------------------------------------------------------------
// A tall key with a picture set in clear resin on top: a frame, and the screen swelling out of it.

model('1e23b8a9', 'Lo-Ki Caps', 'ScreenCap', 'body frame screen', { frame: 'body' }, (x, y, z) => {
  begin();
  const t = z - 1.18 - 0.1 * y;
  add(smax(cap(x, y, z, 0.76, 0.1, 0, 1.4), t, 0.08), 0);
  const u = y - 0.05;
  if (t > -0.3) {
    add(smax(rect(x, u, 0.66, 0.66, 0.15), t - 0.12 + 0.08 * (x * x + u * u), 0.06), 1);
    paint(rect(x, u, 0.55, 0.55, 0.13), 2);
  }
  return dist();
}, { step: 0.85, defaults: { screen: '#8a94a0' } });

// --- Lo-Ki Caps: Purr ------------------------------------------------------------------------------------
// A square-headed cat on four fat paws: the face is one big sloping plate with ridged jowls,
// button eyes, a wedge of a nose and two tusks that grow up out of the lower lip.

model('ca170cd2', 'Lo-Ki Caps', 'Purr', 'body ear eye nose muzzle tusk paw', { muzzle: 'body', ear: 'body', nose: 'body', paw: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.42, 0.42, 0.12), 0);
  // The ears are the corners of the key pulled up; the edge sags between them.
  if (v > 0.4) {
    melt(tube(ax, v, n, [0.58, 0.64, 0.22, 0.2, 0.7, 0.9, 0.3, 0.14, 0.77, 1.1, 0.34, 0.045]), 0.12, 0);
    if (n > 0.2) raise(poly(ax, v, [0.46, 0.68, 0.76, 0.62, 0.75, 1.0]) - 0.02, 0.025, 1);
  }
  if (n > 0.1) {
    // Jowls: three steps round the lower half of the face, each a little further out.
    const low = smooth(0.35, -0.15, v), r = rect(x, v + 0.02, 0.8, 0.82, 0.24);
    swell(low * (0.05 * smooth(0.0, -0.05, r) + 0.05 * smooth(-0.13, -0.18, r) + 0.05 * smooth(-0.26, -0.31, r)));
    melt(egg(ax - 0.2, v + 0.3, n - 0.54, 0.25, 0.22, 0.15), 0.03, 4);
    add(limb(ax, v, n, 0.5, -0.56, 0.52, 0.56, -0.32, 0.62, 0.085, 0.045), 5);
    add(ball(ax - 0.33, v - 0.34, n - 0.44, 0.21), 2);
    add(smax(poly(ax, v, [-0.2, 0.08, 0.14, 0.08, 0.17, 0.02, 0.06, -0.16, -0.2, -0.16]) - 0.03, hypot(x * 0.5, v + 0.04, n - 0.42) - 0.3, 0.06), 3);
  }
  // Paws with three toes each, and the stub of a tail at the back.
  if (z < 0.5 && y < -0.6) {
    add(egg(ax - 0.42, y + 0.98, z - 0.16, 0.26, 0.16, 0.14), 6);
    add(egg(every(ax - 0.42, 3, 0.17), y + 1.07, z - 0.13, 0.092, 0.12, 0.1), 6);
  }
  if (y > 0.7) add(egg(x, y - 0.94, z - 1.3, 0.16, 0.14, 0.17), 6);
  return dist();
}, { step: 0.7, defaults: { tusk: '#f6f4f0' } });

// --- Lo-Ki Caps: Majin Blank --------------------------------------------------------------------------------
// A plain key whose top has been clawed over like old hide, with the wizard's big M cut deep into it.

const majinM = [
  [-0.36, 0.54, 0.02, -0.28, 0.24, 0.05, -0.18, -0.04, 0.065, 0.0, -0.14, 0.065, 0.12, 0.02, 0.06, 0.23, 0.22, 0.055],
  [-0.2, 0.0, 0.06, -0.3, -0.26, 0.055, -0.46, -0.45, 0.05, -0.6, -0.3, 0.02],
  [0.36, 0.56, 0.02, 0.24, 0.22, 0.055, 0.21, -0.1, 0.06, 0.28, -0.36, 0.06, 0.42, -0.47, 0.05, 0.54, -0.4, 0.035, 0.6, -0.26, 0.02],
];
const majinCuts = [[-0.06, 0.46, 0.08, 0.36, 0.045], [0.5, 0.24, 0.6, 0.06, 0.022], [-0.58, 0.32, -0.5, 0.14, 0.022], [-0.56, 0.02, -0.46, -0.08, 0.02], [-0.34, -0.5, -0.14, -0.54, 0.03], [-0.08, -0.34, 0.06, -0.48, 0.025], [0.12, -0.6, 0.32, -0.56, 0.022], [0.42, 0.02, 0.54, 0.0, 0.018], [-0.58, -0.58, -0.46, -0.62, 0.022]];
const majinStroke = (x, y) => {
  let d = 9;
  for (const p of majinM) for (let i = 3; i < p.length; i += 3) {
    const a = p[i - 3], b = p[i - 2], e = p[i] - a, f = p[i + 1] - b, t = clamp(((x - a) * e + (y - b) * f) / (e * e + f * f));
    d = min(d, hypot(x - a - e * t, y - b - f * t) - lerp(p[i - 1], p[i + 2], t));
  }
  return d;
};

model('87c10321', 'Lo-Ki Caps', 'Majin Blank', 'body top mark', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.12, 0.05, 1.12), 0);
  if (z > 0.7 && dist() < 0.12) {
    const w = noise(x * 5, y * 5, z * 5, 7);
    swell(0.045 * (noise(x * 3.4, y * 3.4, 2, 4) - 0.5) * smooth(0.8, 1.0, z));
    if (z > 0.9 + 0.12 * w) paint(-1, 1);
    if (z > 0.95) {
      let c = 9;
      for (const [a, b, e, f, r] of majinCuts) c = min(c, line(x, y - 0.03, a, b, e, f, r));
      const h = z - 1.1;
      carve(smax(c, -h - 0.05, 0.03), 0.04, 1);
      const m = majinStroke(x, y - 0.03);
      if (m < 0.09) swell(0.03 * smooth(0.09, 0.02, m));
      carve(max(m, -h - 0.1), 0.02, 2);
      if (h > -0.14) paint(m - 0.012, 2);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Lo-Ki Caps: Duality ----------------------------------------------------------------------------------------
// Yin and yang laid over the square top of a tall key: one half stands proud, brushed like wet plaster,
// with a hole for its eye; the other half is the key itself, with a thick coin for an eye.

const dualityHalf = [-0.7, 0.8, 0.06, 0.8, 0.22, 0.66, 0.34, 0.48, 0.37, 0.28, 0.31, 0.08, 0.17, -0.1, 0.03, -0.26, -0.07, -0.44, -0.1, -0.8, -0.7, -0.8];

model('7fb102ab', 'Lo-Ki Caps', 'Duality', 'body yin', { }, (x, y, z) => {
  begin();
  const k = cap(x, y, z, 0.68, 0.05, 0.02, 1.12);
  add(k, 0);
  if (z > 0.9 && k < 0.2) {
    const Y = y - 0.04, w = noise(x * 2.6, Y * 2.6, 1, 5), ridge = 0.011 * sin(x * 16 + Y * 38 + 11 * w) * smooth(0.25, 0.6, noise(x * 5, Y * 3, 2, 8));
    const top = max(k - 0.09, 0.98 - z), half = smax(poly(x, Y, dualityHalf), 0.13 - hypot(x + 0.14, Y - 0.3), 0.03);
    add(smax(half, top, 0.07) - (half < 0.02 ? ridge * smooth(0, -0.08, half) : 0), 1);
    add(smax(hypot(x - 0.36, (Y + 0.38) * 0.95) - 0.215 - 0.01 * sin(atan2(Y + 0.38, x - 0.36) * 5), max(k - 0.12, 0.98 - z), 0.06), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Bro Caps: Lycan -------------------------------------------------------------------------------------------------
// A werewolf's head pressed up out of a flat square key: ears in the back corners, fur streaming to the edges,
// and a snarling muzzle that stands well clear of the top.

model('94a0a2ee', 'Bro Caps', 'Lycan', 'body eye nose jaw mouth tooth ear', { jaw: 'body', nose: 'body', tooth: 'jaw', ear: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.8, v = y * 0.94 + Z * 0.341, n = Z * 0.94 - y * 0.341;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.14, 0, 1.3), n - 0.1, 0.16), 0);
  if (z > 0.15) {
    // Skull, cheeks and the ruff under the jaw.
    melt(egg(x, v - 0.22, n - 0.06, 0.66, 0.6, 0.34), 0.2, 0);
    melt(egg(ax - 0.5, v + 0.12, n - 0.08, 0.34, 0.56, 0.22), 0.15, 0);
    if (dist() < 0.06 && n > -0.6) {
      // Fur: long locks that part on the brow and stream outwards and down.
      const r = hypot(x, v - 0.2), a = atan2(ax, v - 0.2 + 0.5 * r), w = noise(x * 2.4, v * 2.4, n * 2.4, 3);
      swell(smooth(0.3, 0.52, r) * (0.018 * sin(a * 34 + 16 * w + 3 * sin(r * 5)) + 0.018 * sin(a * 15 - 14 * w + r * 7)));
    }
    // Ears cupped in the corners.
    const p = (ax - 0.72) * 0.84 - (v - 0.72) * 0.54, q = (v - 0.72) * 0.84 + (ax - 0.72) * 0.54;
    melt(smax(smax(abs(p) * 0.86 + q * 0.5 - 0.2, hypot(p, q + 0.02) - 0.27, 0.06), abs(n - 0.2) - 0.12, 0.1), 0.06, 0);
    carve(smax(abs(p) * 0.86 + q * 0.5 - 0.08, max(-q - 0.12, 0.2 - n), 0.08), 0.05, 6);
  }
  if (n > 0) {
    // Brows driven down into the nose.
    melt(tube(ax, v, n, [0.07, 0.3, 0.44, 0.1, 0.3, 0.52, 0.44, 0.11, 0.6, 0.58, 0.26, 0.06]), 0.08, 0);
    carve(egg(ax - 0.36, v - 0.29, n - 0.54, 0.24, 0.12, 0.2), 0.05, 4);
    add(egg((ax - 0.36) * 0.94 + (v - 0.3) * 0.34, (v - 0.3) * 0.94 - (ax - 0.36) * 0.34, n - 0.34, 0.17, 0.088, 0.1), 1);
    melt(tube(ax, v, n, [0.22, 0.15, 0.44, 0.06, 0.4, 0.13, 0.4, 0.06, 0.6, 0.27, 0.3, 0.04]), 0.05, 0);
    // Upper jaw: a short thick muzzle, wrinkled over the nose, lips pulled up at the sides.
    melt(limb(x, v, n, 0, 0.3, 0.42, 0, -0.05, 0.78, 0.18, 0.23), 0.08, 0);
    melt(tube(ax, v, n, [0.12, -0.13, 0.78, 0.14, 0.32, -0.2, 0.58, 0.11, 0.46, -0.3, 0.36, 0.07]), 0.05, 0);
    if (dist() < 0.05 && v > 0.02 && v < 0.28 && ax < 0.24) swell(0.014 * sin(v * 50 + ax * 14));
    add(egg(x, v + 0.01, n - 0.98, 0.19, 0.14, 0.12), 2);
    carve(egg(ax - 0.09, v + 0.07, n - 1.09, 0.045, 0.045, 0.06), 0.02, 4);
    // The mouth, wide open, inside a lower jaw like a scoop.
    melt(tube(ax, v, n, [0.45, -0.3, 0.32, 0.09, 0.4, -0.58, 0.4, 0.1, 0.22, -0.77, 0.46, 0.12, 0, -0.81, 0.48, 0.13]), 0.06, 3);
    carve(egg(x, v + 0.46, n - 0.7, 0.34, 0.26, 0.48), 0.03, 4);
    add(egg(x, v + 0.6, n - 0.28, 0.15, 0.17, 0.12), 3);
    // Fangs, and the small teeth between them.
    add(limb(ax, v, n, 0.23, -0.2, 0.72, 0.2, -0.52, 0.7, 0.07, 0.022), 5);
    add(limb(ax, v, n, 0.24, -0.7, 0.5, 0.24, -0.48, 0.58, 0.06, 0.022), 5);
    add(limb(every(x, 4, 0.085), v, n, 0, -0.22, 0.8, 0, -0.31, 0.8, 0.045, 0.034), 5);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#17151a' } });

// --- Bro Caps: Cherokey -------------------------------------------------------------------------------------------------
// The head of a chief, stern and lined, lying in the round fan of his feather headdress. Rosettes over the ears,
// a plume hanging from each, and a breastplate of bone pipes with a stone set in it.

model('3227c7e8', 'Bro Caps', 'Cherokey', 'body face eye feather fluff band rosette plume pipe stone', { face: 'body', eye: 'face', feather: 'body', fluff: 'body', band: 'body', rosette: 'body', plume: 'body', pipe: 'body', stone: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.86 + Z * 0.51, n = Z * 0.86 - y * 0.51;
  begin();
  // A thick slab, round over the top and square at the bottom.
  const arch = v > 0 ? (ax ** 2.6 + (v * 0.94) ** 2.6) ** 0.385 - 0.98 : ax - 0.98;
  add(smax(smax(cap(x, y, z, 0.96, 0.12, 0, 1.6), n - 0.18, 0.16), arch, 0.14), 0);
  if (n > -0.3) {
    melt(egg(x, v - 0.02, n + 0.06, 0.86, 0.9, 0.36), 0.12, 0);
    const r = hypot(x, v + 0.12), a = atan2(ax, v + 0.12);
    if (dist() < 0.1 && r > 0.4) {
      // Feathers: broad blades that fan out from the band, then hang down in long rows at the sides.
      const foot = smooth(0.16, 0.34, z), top = a < 1.7, t = top ? a * 3.4 + 0.5 : (ax - 0.72) * 5.2, f = t - round(t), g = abs(f);
      swell(foot * (top ? 0.1 * smooth(0.5, 0.2, g) - 0.03 * smooth(0.09, 0.03, g) : 0.07 * smooth(0.5, 0.2, g) + 0.02 * sin((v - g * 0.3) * 26)));
      if (a < 0.95 && v > 0.3) paint(-1, r > 0.9 ? 3 : 4);
    }
  }
  if (n > 0) {
    // Beaded band round the forehead.
    const u = hypot(x, v + 0.08);
    melt(max(hypot((u - 0.6) * 1.15, n - 0.4) - 0.11, 0.1 - v), 0.02, 5);
    if (material() === 5 && dist() < 0.04) { const s = atan2(x, v + 0.08) * 5, b = abs(s - round(s)) * 2; swell(-0.03 * smooth(0.22, 0.08, abs(b - (u - 0.52) * 5))); }
    // Breastplate and stone.
    if (v < -0.4) {
      add(max(ax - 0.5, v + 0.62, -v - 1.1, n - 0.34), 8);
      if (material() === 8) swell(0.03 * sin(v * 36) - 0.05 * smooth(0.05, 0.01, abs(ax - 0.2)));
      add(egg(x - 0.22, v + 0.79, n - 0.36, 0.14, 0.18, 0.11), 8);
      add(egg(x - 0.22, v + 0.79, n - 0.43, 0.085, 0.12, 0.09), 9);
    }
    // The face: long, broad in the cheekbone, square in the chin.
    melt(egg(x, v - 0.06, n - 0.34, 0.45, 0.54, 0.34), 0.01, 1);
    if (material() === 1 || dist() < 0.15) {
      melt(egg(ax - 0.27, v + 0.04, n - 0.5, 0.18, 0.13, 0.16), 0.08, 1);
      melt(box(x, v + 0.44, n - 0.42, 0.26, 0.19, 0.22, 0.14), 0.12, 1);
      // Deep-set eyes under a straight heavy brow.
      carve(egg(ax - 0.19, v - 0.13, n - 0.8, 0.16, 0.085, 0.15), 0.04, 1);
      add(egg(ax - 0.19, v - 0.13, n - 0.62, 0.105, 0.05, 0.06), 2);
      melt(limb(ax, v, n, 0.06, 0.23, 0.74, 0.36, 0.27, 0.58, 0.06, 0.045), 0.04, 1);
      melt(tube(x, v, n, [0, 0.24, 0.7, 0.055, 0, 0.02, 0.86, 0.07, 0, -0.07, 0.86, 0.09]), 0.04, 1);
      melt(egg(ax - 0.1, v + 0.09, n - 0.76, 0.07, 0.055, 0.07), 0.03, 1);
      // Folds from the nose, then a hard mouth turned down.
      carve(tube(ax, v, n, [0.17, -0.08, 0.76, 0.02, 0.28, -0.26, 0.68, 0.03, 0.28, -0.42, 0.62, 0.015]), 0.05, 1);
      melt(limb(ax, v, n, 0, -0.24, 0.76, 0.18, -0.29, 0.66, 0.06, 0.03), 0.02, 1);
      melt(limb(ax, v, n, 0, -0.38, 0.74, 0.14, -0.37, 0.66, 0.06, 0.03), 0.02, 1);
      carve(limb(ax, v, n, 0, -0.305, 0.82, 0.21, -0.345, 0.7, 0.024), 0.02, 2);
    }
    if (v > 0.12 && n > 0.3) carve(abs(u - 0.505) - 0.02, 0.03);
    // Rosettes and plumes.
    const p = ax - 0.62, q = v + 0.02;
    add(egg(p, q, n - 0.38, 0.18, 0.18, 0.12) - 0.014 * cos(atan2(q, p) * 8), 6);
    add(ball(p, q, n - 0.5, 0.065), 6);
    const h = poly(ax, v, [0.54, -0.16, 0.72, -0.16, 0.82, -0.5, 0.7, -0.84, 0.55, -0.52]);
    add(smax(h, abs(n - 0.3) - 0.12, 0.06) - (h < 0 ? 0.014 * sin(v * 30 + abs(ax - 0.67) * 40) : 0), 7);
  }
  return dist();
}, { step: 0.5 });

// --- Bro Caps: Reaper V2 ----------------------------------------------------------------------------------------------------
// The machine under the cowl: a steel skull with one lens and one empty socket, its broken-off jaw below it,
// sunk into the mouth of a tall eight-sided block that slopes down towards the typist.

const reaperEight = (x, y, a, b, k) => max(abs(x) - a, abs(y) - b, (abs(x) + abs(y) - a - b + k) * 0.707);

model('2ee34289', 'Bro Caps', 'Reaper V2', 'body rim hollow skull lens socket clasp', { rim: 'body', hollow: 'body', skull: 'body', lens: 'skull', socket: 'hollow', clasp: 'rim' }, (x, y, z) => {
  const Z = z - 0.7, v = y * 0.88 + Z * 0.475, n = Z * 0.88 - y * 0.475, t = z * 0.05, K = 1.24;
  begin();
  add(smax(smax(reaperEight(x, y, 1.0 - t, 1.02 - t, 0.46), n - 0.22, 0.06), -z, 0.04), 0);
  if (n > -0.4) {
    const o = rect(x, v - 0.02, 0.76, 0.84, 0.46);
    paint(max(-0.1 - n, 0.02 - o), 1);
    carve(max(o, -0.14 - n), 0.04, 2);
    // Clasp at the top of the frame, two seams at the bottom.
    add(box(x, v - 0.94, n - 0.22, 0.14, 0.15, 0.1, 0.03), 6);
    add(box(x, v - 0.82, n - 0.18, 0.09, 0.1, 0.13, 0.03), 6);
    if (v < -0.8) carve(max(abs(abs(x) - 0.12) - 0.014, 0.14 - n), 0.015, 1);
    if (o < 0.15 && n > -0.18) {
      // The skull is turned a little; p and q are its own axes, h comes out of it.
      const p = (x * 0.985 + v * 0.17) / K, q = (v * 0.985 - x * 0.17) / K, h = (n + 0.06) / K, ap = abs(p);
      let d = egg(p, q - 0.24, h - 0.06, 0.53, 0.42, 0.4);
      d = smin(d, tube(ap, q, h, [0.4, 0.14, 0.3, 0.12, 0.5, -0.04, 0.28, 0.09, 0.48, -0.2, 0.26, 0.075, 0.38, -0.28, 0.28, 0.05]), 0.04);
      d = smin(d, box(p, q + 0.04, h - 0.2, 0.25, 0.2, 0.24, 0.1), 0.05);
      if (d < 0.15) {
        // Plates on the skullcap, the bridge of the nose, a bar over the right socket.
        if (q > 0.4) d += 0.03 * smooth(0.022, 0.008, min(abs(ap - 0.17), abs(q - 0.55 + 0.3 * ap)));
        d = smin(d, tube(p, q, h, [0.02, 0.38, 0.46, 0.05, 0.0, 0.18, 0.54, 0.05, 0.13, 0.0, 0.46, 0.06]), 0.04);
        d = smin(d, limb(p, q, h, 0.08, 0.4, 0.48, 0.46, 0.38, 0.34, 0.06, 0.05), 0.03);
      }
      add(d * K, 3);
      carve(box(p - 0.27, q - 0.22, h - 0.5, 0.15, 0.115, 0.22, 0.04) * K, 0.03, 5);
      carve(max(poly(ap, q, [0, 0.14, 0.1, -0.06, 0.05, -0.1, 0, -0.03]), 0.34 - h) * K, 0.02, 5);
      // The lens in its ring.
      const e = hypot(p + 0.27, q - 0.24);
      add(max(e - 0.2, abs(h - 0.36) - 0.13) * K, 3);
      add((hypot(e - 0.17, h - 0.49) - 0.045) * K, 3);
      add(egg(p + 0.27, q - 0.24, h - 0.47, 0.13, 0.13, 0.1) * K, 4);
      // A row of big flat teeth on a curved gum.
      const s = p / 0.11, f = abs(s - round(s)), w = q + 0.22 - 0.3 * p * p;
      add(smax(box(p, w, h - 0.34, 0.27, 0.08, 0.13, 0.04), 0.03 - (0.5 - f) * 0.11, 0.03) * K, 3);
      // The jaw hangs loose: a crescent on its own, ends up, chin in the middle, tipped the other way.
      const a = p * 0.99 - (q + 0.6) * 0.14, b = q + 0.58 + p * 0.12;
      let j = tube(a, b, h, [-0.47, 0.18, 0.26, 0.06, -0.42, 0.02, 0.28, 0.1, -0.18, -0.08, 0.32, 0.13, 0.16, -0.08, 0.32, 0.13, 0.4, 0.02, 0.28, 0.1, 0.47, 0.2, 0.26, 0.06]);
      j = smin(j, egg(a, b - 0.05, h - 0.36, 0.23, 0.12, 0.13), 0.05);
      if (j < 0.05) j += 0.03 * smooth(0.028, 0.01, abs(hypot(a, b + 0.04) - 0.085));
      add(j * K, 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { socket: '#17151a' } });

// --- Bro Caps: Ribbit --------------------------------------------------------------------------------------------------------
// The first of the frogs: a wide smiling mouth over a deep chest, bead eyes on two bumps,
// a lumpy back and haunches folded at the rear corners.

model('6ecb8ee7', 'Bro Caps', 'Ribbit', 'body eye nostril', { nostril: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.68, 0.26, 0, 0.92), 0);
  if (dist() > 0.8) return dist() - 0.45;
  // Back, highest behind the eyes, dented along the spine.
  melt(egg(x, y - 0.22, z - 0.7, 0.72, 0.7, 0.62), 0.16, 0);
  melt(egg(x, y + 0.3, z - 0.84, 0.8, 0.58, 0.34), 0.1, 0);
  melt(limb(ax, y, z, 0.36, 0.04, 1.17, 0.42, 0.56, 1.04, 0.14, 0.12), 0.14, 0);
  // Haunches at the back corners, forelegs folded under the chin with a crease above them.
  melt(egg(ax - 0.78, y - 0.4, z - 0.32, 0.27, 0.46, 0.36), 0.07, 0);
  melt(egg(ax - 0.86, y - 0.1, z - 0.1, 0.2, 0.3, 0.14), 0.04, 0);
  if (y < 0) {
    melt(tube(ax, y, z, [0.3, -0.9, 0.12, 0.13, 0.72, -0.82, 0.2, 0.17, 0.82, -0.44, 0.44, 0.13]), 0.16, 0);
    carve(tube(ax, y, z, [0.24, -1.0, 0.4, 0.01, 0.56, -0.96, 0.48, 0.02, 0.88, -0.7, 0.6, 0.01]), 0.14, 0);
  }
  if (dist() < 0.05 && z > 0.8 && y > -0.2) { const w = noise(x * 14, y * 14, z * 14, 4); if (w < 0.3) swell(-0.05 * (0.3 - w)); }
  if (y < 0.15) {
    // Eyes: beads on the front of two bumps.
    melt(ball(ax - 0.42, y + 0.16, z - 1.12, 0.23), 0.1, 0);
    add(ball(ax - 0.47, y + 0.3, z - 1.21, 0.175), 1);
    melt(egg(x, y + 0.5, z - 0.94, 0.42, 0.42, 0.24), 0.16, 0);
    carve(ball(ax - 0.15, y + 0.82, z - 1.08, 0.055), 0.03, 2);
    // The smile runs from haunch to haunch, turned up at the ends, over a rolled lower lip.
    const t = atan2(x, 0.1 - y), a = abs(t), m = z - 0.72 - 0.15 * t * t, skin = dist();
    if (a < 1.25 && skin < 0.12) {
      melt(max(hypot(m + 0.09, skin) - 0.045 * smooth(1.1, 0.6, a), a - 1.1), 0.08, 0);
      carve(max(hypot(m, max(0, skin) * 0.6) - 0.036, a - 1.05), 0.03, 2);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#141216' } });

// --- Bro Caps: Zombro II ----------------------------------------------------------------------------------------------------
// A dead man's face stretched over the whole key: heavy angry brows, one eye bulging and one squinting, deep folds
// down the cheeks, and an upper row of teeth that hangs over nothing, because the jaw is gone.

const zombroTeeth = [[-0.42, -0.62, 0.075], [-0.28, -0.545, 0.085], [-0.11, -0.505, 0.095], [0.08, -0.5, 0.095], [0.26, -0.52, 0.085], [0.55, -0.6, 0.075]];

model('f77b5747', 'Bro Caps', 'Zombro II', 'body eye pupil tooth gum stump', { tooth: 'body', gum: 'body', stump: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.24, 1.44, 0.44, 0.2), 0);
  if (n < -0.7 || dist() > 0.45) return dist() - (n < -0.7 ? 0 : 0.2);
  // Hollow temples and cheeks, an ear flat against the side.
  carve(egg(ax - 1.04, v - 0.36, n - 0.2, 0.2, 0.22, 0.3), 0.12, 0);
  melt(egg(ax - 0.9, v - 0.06, n + 0.24, 0.1, 0.2, 0.13), 0.04, 0);
  carve(egg(ax - 1.0, v - 0.08, n + 0.22, 0.05, 0.1, 0.06), 0.03, 0);
  if (n > 0) {
    // Forehead and brows.
    melt(egg(x, v - 0.74, n - 0.36, 0.72, 0.3, 0.2), 0.2, 0);
    melt(tube(ax, v, n, [0.1, 0.42, 0.62, 0.09, 0.32, 0.58, 0.6, 0.1, 0.62, 0.6, 0.46, 0.09, 0.76, 0.44, 0.34, 0.07]), 0.08, 0);
    carve(tube(ax, v, n, [0.05, 0.42, 0.74, 0.02, 0.1, 0.66, 0.64, 0.02]), 0.05, 0);
    // Eyes in baggy rims, the left one bigger.
    const k = x < 0 ? 1 : 0.86, e = ax - 0.4, w = v - 0.33;
    carve(egg(e, w, n - 0.62, 0.25, 0.2, 0.2), 0.05, 0);
    melt(tube(ax, v, n, [0.18, 0.28, 0.5, 0.04, 0.3, 0.13, 0.52, 0.05, 0.5, 0.13, 0.5, 0.05, 0.64, 0.28, 0.42, 0.04]), 0.04, 0);
    melt(tube(ax, v, n, [0.24, 0.06, 0.5, 0.04, 0.42, 0.0, 0.5, 0.05, 0.62, 0.1, 0.42, 0.04]), 0.05, 0);
    add(ball(e, w, n - 0.45, 0.17 * k), 1);
    paint(max(0.45 - n, hypot(e + sign(x) * -0.01, w - 0.01) - 0.07), 2);
    // Cheekbones, then the nose with two dark nostrils.
    melt(egg(ax - 0.6, v + 0.08, n - 0.36, 0.22, 0.14, 0.16), 0.1, 0);
    melt(tube(x, v, n, [0, 0.4, 0.56, 0.08, 0.02, 0.1, 0.72, 0.09, 0.02, -0.06, 0.78, 0.14]), 0.07, 0);
    melt(egg(ax - 0.13, v + 0.1, n - 0.62, 0.09, 0.09, 0.1), 0.04, 0);
    carve(egg(ax - 0.08, v + 0.17, n - 0.76, 0.05, 0.06, 0.1), 0.02, 5);
    // Folds that run from the nose round the mouth.
    carve(tube(ax, v, n, [0.2, 0.02, 0.62, 0.02, 0.36, -0.18, 0.56, 0.035, 0.52, -0.42, 0.5, 0.04, 0.62, -0.7, 0.4, 0.03]), 0.08, 0);
    melt(tube(ax, v, n, [0.34, -0.02, 0.56, 0.05, 0.54, -0.26, 0.48, 0.07, 0.7, -0.56, 0.36, 0.07]), 0.08, 0);
    // Upper lip and gum above the teeth; below them everything has been bitten away.
    melt(tube(x, v, n, [-0.5, -0.5, 0.42, 0.08, -0.2, -0.36, 0.52, 0.1, 0.2, -0.36, 0.52, 0.1, 0.58, -0.46, 0.42, 0.08]), 0.08, 4);
  }
  const arch = v + 0.56 + 0.42 * x * x;
  if (arch < 0.4 && n > 0.0) carve(max(arch, ax - 0.76, 0.24 - n + (arch < 0.1 && dist() < 0.4 ? 0.04 * noise(x * 8, v * 8, 1, 3) : 0)), 0.05, 5);
  if (n > 0.1 && v < -0.3) for (const [a, b, r] of zombroTeeth) add(box(x - a, v - b + 0.06, n - 0.44, r, 0.13, 0.12, 0.05), 3);
  return dist();
}, { step: 0.55, defaults: { pupil: '#17151a' } });

// --- Bro Caps: Bronin --------------------------------------------------------------------------------------------------------
// A masterless bro: the smooth front of a keycap is the mask, a wrap of creased cloth covers the back of the head,
// and two narrow eyes look out of the slit between them.

model('7c3ff22c', 'Bro Caps', 'Bronin', 'body wrap slit eye', { wrap: 'body', slit: 'body', eye: 'slit' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Mask: a soft plain key, a little lifted along the edge under the eyes.
  add(cap(x, y, z, 0.7, 0.24, 0.02, 1.0), 0);
  const s = y - 0.1 - 0.1 * x * x;
  if (z > 0.6) {
    melt(limb(ax, y, z, 0, -0.16, 0.96, 0.62, -0.1, 0.9, 0.1, 0.09), 0.14, 0);
    // The slit, with the bridge of the nose between two slanted eyes.
    carve(max(abs(s) - 0.17, 0.82 - z, ax - 0.8), 0.04, 2);
    if (abs(s) < 0.5) {
      melt(limb(x, y, z, 0, -0.1, 0.84, 0, 0.26, 0.98, 0.055, 0.1), 0.05, 2);
      const e = ax - 0.37, w = s - 0.01;
      add(egg(e * 0.95 - w * 0.3, w * 0.95 + e * 0.3, z - 0.87, 0.26, 0.11, 0.1), 3);
      melt(limb(ax, y, z, 0.76, -0.02, 0.74, 0.82, 0.3, 0.84, 0.05, 0.08), 0.05, 2);
    }
  }
  // Cloth wound round the head and down the sides, its front edge rolled over the slit.
  const edge = 0.29 + 0.1 * x * x - 0.1 * smooth(1.0, 0.3, z);
  if (y > 0.0) {
    const h = smax(egg(x, y - 0.24, z - 0.36, 1.06, 0.9, 0.99), max(ax, y + 0.02) - 1.05 + 0.1 * z, 0.14);
    const g = smax(smax(h, edge - y, 0.12), -z, 0.04);
    if (g < 0.1) {
      const w = noise(x * 1.5, y * 1.5, z * 1.5, 6), f = (y - edge) * 0.9 + (1.1 - z) * 0.12 * ax;
      add(g - 0.04 * sin(f * 32 + 5 * w + 1.6 * sin(x * 2.6 + 0.6)) * smooth(0.0, 0.3, z), 1);
    } else add(g - 0.04, 1);
  }
  return dist();
}, { step: 0.55 });

// --- Bro Caps: Smooth Blanks ----------------------------------------------------------------------------------------------
// The plain one: a steep sculpted key with a shallow trough down the top. Some are cast in two colors, one over the other.

model('f3b522ab', 'Bro Caps', 'Smooth Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.05, 0.09, 1.1), 0);
  paint(0.56 - z, 1);
  return dist();
}, { step: 0.8 });

// --- Bro Caps: BroBot: BBV2: Trios ----------------------------------------------------------------------------------------
// One of three robots cast as a set. The face is let into the top of a tall key: slanted brow plates, narrow eyes,
// a bar for a nose, a crest over the back edge, a mouth over the front one, and a round ear on either side.

const triosWell = [-0.4, 0.62, 0.66, 0.62, 0.66, 0.02, 0.5, -0.04, 0.46, -0.24, -0.4, -0.24], triosEye = [0.13, 0.14, 0.13, 0.28, 0.6, 0.4, 0.6, 0.2], triosBrow = [0.11, 0.26, 0.11, 0.6, 0.62, 0.66, 0.68, 0.42];
const triosNotch = [0.44, -0.24, 0.5, -0.03, 0.74, 0.08, 0.74, -0.24];

model('f02979eb', 'Bro Caps', 'BroBot - BBV2 - Trios', 'body eye', { eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04;
  begin();
  const c = cap(x, y, z, 0.7, 0.03, 0, 1.2);
  add(c, 0);
  if (c > 0.3) return dist();
  if (z > 0.9) {
    carve(max(poly(ax, Y, triosWell), 1.1 - z), 0.02, 0);
    carve(max(poly(ax, Y, triosNotch) + 0.02, 0.98 - z), 0.01, 0);
    carve(max(poly(ax, Y, triosEye), 0.99 - z), 0.01, 1);
    add(max(poly(ax, Y, triosBrow), abs(z - 1.12) - 0.11 + 0.04 * ax), 0);
    add(box(x, Y - 0.14, z - 1.1, 0.065, 0.2, 0.12, 0.02), 0);
  }
  // Crest and mouth, folded over the edges of the key.
  add(max(c - 0.09, ax - 0.2, 0.44 - Y, 0.8 - z), 0);
  add(max(c - 0.1, ax - 0.19, Y + 0.47, 0.76 - z), 0);
  // Ears: a flat disc on a bar.
  if (ax > 0.6) {
    add(max(c - 0.05, abs(Y - 0.1) - 0.2, 0.3 - z, z - 1.12), 0);
    add(max(c - 0.12, hypot(Y - 0.08, z - 0.66) - 0.34), 0);
  }
  return dist();
}, { name: 'BroBot: BBV2: Trios', step: 0.7 });

// --- Bro Caps: Zombro ---------------------------------------------------------------------------------
// A dead brute's head as big as the key: one bulging eye, one empty socket, no nose, and a lower jaw
// that juts out like a drawer with a single tooth standing in it.

const ZOMBRO_NOSE = [0.0, 0.34, 0.16, 0.04, 0.07, 0.0, 0.0, 0.05, -0.08, 0.0, -0.16, 0.04];

model('76e8eb0a', 'Bro Caps', 'Zombro', 'body eye socket tooth', { tooth: 'body', eye: 'body', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.34, 1.34, 0.46, 0.22), hypot(x * 0.84, y * 0.84, z * 0.4) - 1.02, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.3;
  if (n > 0) {
    // The skull: heavy brow, cheekbones out to the edge, a hollow under each before the jaw starts.
    melt(egg(x, v - 0.46, n - 0.2, 0.86, 0.44, 0.42), 0.12, 0);
    melt(egg(ax - 0.66, v - 0.12, n - 0.4, 0.25, 0.17, 0.2), 0.1, 0);
    carve(limb(ax, v, n, 0.88, -0.06, 0.46, 0.84, -0.42, 0.5, 0.075), 0.05, 2);
    carve(egg(x, v + 0.02, n - 0.74, 0.5, 0.14, 0.2), 0.08, 0);
    // The living eye in a ring of slack skin.
    carve(egg(x + 0.4, v - 0.42, n - 0.66, 0.26, 0.24, 0.17), 0.05, 0);
    melt(hypot(hypot(x + 0.4, v - 0.42) - 0.27, n - 0.56) - 0.045, 0.06, 0);
    add(ball(x + 0.4, v - 0.42, n - 0.55, 0.195), 1);
    // The empty one, its upper edge slanting down to the nose.
    const p = (x - 0.42) * 0.93 + (v - 0.4) * 0.36, q = (v - 0.4) * 0.93 - (x - 0.42) * 0.36;
    melt(limb(p, q, n, -0.2, 0.27, 0.52, 0.24, 0.3, 0.46, 0.07), 0.12, 0);
    carve(smax(egg(p, q + 0.01, n - 0.62, 0.3, 0.26, 0.4), q - 0.2, 0.1), 0.03, 2);
    carve(max(poly(x, v, ZOMBRO_NOSE), 0.28 - n), 0.03, 2);
    // The jaw: a thick block with one long rolled lip on top, dented under the middle.
    melt(box(x, v + 0.55, n - 0.34, 0.76, 0.36, 0.36, 0.2), 0.07, 0);
    melt(tube(x, v, n, [-0.66, -0.26, 0.54, 0.13, -0.32, -0.17, 0.72, 0.145, 0.06, -0.2, 0.77, 0.135, 0.36, -0.19, 0.73, 0.15, 0.66, -0.17, 0.54, 0.12]), 0.04, 0);
    carve(tube(x, v, n, [-0.62, -0.39, 0.64, 0.02, -0.2, -0.35, 0.78, 0.035, 0.12, -0.4, 0.79, 0.045, 0.6, -0.33, 0.66, 0.02]), 0.06, 0);
    carve(egg(x + 0.06, v + 0.62, n - 0.78, 0.16, 0.09, 0.07), 0.08, 0);
    const a = x - 0.45 - 0.2 * (v + 0.03), b = v + 0.02;
    add(box(a, b - 0.03, n - 0.7, 0.11 + 0.12 * b, 0.15, 0.09, 0.035), 3);
  }
  if (dist() < 0.05 && material() === 0) {
    // Knobbly temples and the odd wrinkle.
    swell(0.05 * (noise(x * 3.4, y * 3.4, z * 3.4, 8) - 0.5) * smooth(0.5, 0.8, ax));
    swell(0.014 * (noise(x * 9, y * 9, z * 9, 3) - 0.5));
  }
  return dist();
}, { step: 0.7 });

// --- Bro Caps: Jolly Roger ----------------------------------------------------------------------------
// A pirate's skull on a slab of stone: a three-cornered hat wider than the key, its brim turned up in two flaps with a
// notch between them and drooping at the ends; a bandana under it with a long loose end, a patch over one eye, a string
// of beads on one side, and two bones sticking out from under the jaw.

const ROGER_PATCH = [-0.58, 0.4, -0.28, 0.45, -0.02, 0.41, -0.06, 0.2, -0.18, 0.02, -0.34, -0.02, -0.56, 0.06];
const ROGER_HAT = [0, 0.7, 0.46, 0.67, 0.84, 0.47, 1.0, 0.2, 1.02, 0.36, 0.94, 0.7, 0.72, 0.96, 0.44, 1.05, 0.2, 0.96, 0, 0.74];
const ROGER_NOSE = [0.06, 0.12, 0.14, -0.07, 0.18, -0.17, 0.07, -0.11, -0.04, -0.17, -0.02, -0.07];

model('c9f971bd', 'Bro Caps', 'Jolly Roger', 'body hat band patch skull bone socket bead', { hat: 'body', band: 'body', patch: 'body', skull: 'body', bone: 'skull', socket: 'body', bead: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const slab0 = wedge(x, y, z, 0.88, 0.12, 1.16, 0.4, 0.1);
  if (slab0 > 0.6) return slab0 - 0.4;
  add(slab0 + (slab0 < 0.06 ? 0.035 * noise(x * 7, y * 7, z * 7, 5) : 0), 0);
  if (n > 0) {
    // Bones first, then the skull on top of them.
    add(tube(x, v, n, [-0.2, -0.4, 0.42, 0.1, -0.6, -0.68, 0.42, 0.11]), 5);
    melt(min(ball(x + 0.74, v + 0.66, n - 0.44, 0.115), ball(x + 0.6, v + 0.82, n - 0.44, 0.115)), 0.05, 5);
    add(tube(x, v, n, [0.3, -0.36, 0.42, 0.1, 0.72, -0.56, 0.42, 0.12]), 5);
    melt(min(ball(x - 0.85, v + 0.5, n - 0.42, 0.115), ball(x - 0.76, v + 0.68, n - 0.42, 0.12)), 0.05, 5);
    if (material() === 5 && dist() < 0.05) swell(0.012 * sin((v + 0.6 * abs(x)) * 60));
    // The skull, a size larger than the space it has, in measures of its own.
    const k = 1.16, X = (x - 0.05) / k, V = (v + 0.02) / k, N = (n - 0.42) / k;
    add(egg(X, V - 0.12, N + 0.08, 0.48, 0.44, 0.3) * k, 4);
    melt(egg(X + 0.42, V + 0.13, N + 0.02, 0.13, 0.14, 0.15) * k, 0.1, 4);
    melt(egg(X - 0.43, V + 0.08, N + 0.02, 0.16, 0.12, 0.14) * k, 0.1, 4);
    melt(limb(X, V, N, 0.01, 0.22, 0.17, 0.02, 0.05, 0.23, 0.09) * k, 0.08, 4);
    melt(egg(X, V + 0.27, N - 0.02, 0.27, 0.25, 0.23) * k, 0.09, 4);
    melt(limb(X, V, N, 0.12, 0.31, 0.17, 0.44, 0.27, 0.1, 0.06) * k, 0.05, 4);
    carve(egg(X - 0.27, V - 0.15, N - 0.22, 0.17, 0.13, 0.26) * k, 0.035, 6);
    carve(max(poly(X + 0.05, V + 0.03, ROGER_NOSE), 0.07 - N) * k, 0.02, 6);
    // Six teeth, longer than teeth should be, over a dark gap.
    const t = every(X, 6, 0.088);
    carve(max(abs(V + 0.54) - 0.05, abs(X) - 0.27, 0.0 - N) * k, 0.02, 6);
    add(box(t, V + 0.44 - 0.3 * X * X, N - 0.2 + 1.1 * X * X, 0.037, 0.1, 0.05, 0.025) * k, 4);
    // The patch hangs from a strap that crosses the forehead.
    add(smax(poly(x, v, ROGER_PATCH) - 0.02, abs(n - 0.64 + 0.35 * (x + 0.24) * (x + 0.24)) - 0.06, 0.05), 3);
    add(tube(x, v, n, [-0.05, 0.38, 0.66, 0.03, 0.24, 0.48, 0.66, 0.03, 0.5, 0.5, 0.54, 0.03]), 3);
    // Bandana: two folds under the hat, a knot at the temple, a long loose end down the cheek.
    add(tube(x, v, n, [-0.8, 0.2, 0.42, 0.08, -0.4, 0.46, 0.56, 0.09, 0.05, 0.54, 0.62, 0.08, 0.46, 0.48, 0.58, 0.09, 0.74, 0.26, 0.46, 0.09]), 2);
    add(egg(x - 0.76, v - 0.18, n - 0.46, 0.12, 0.11, 0.1), 2);
    add(tube(x, v, n, [0.72, 0.16, 0.44, 0.09, 0.82, -0.08, 0.44, 0.12, 0.9, -0.34, 0.38, 0.06]), 2);
    add(tube(x, v, n, [0.66, 0.1, 0.44, 0.06, 0.7, -0.1, 0.46, 0.08, 0.72, -0.3, 0.44, 0.04]), 2);
    if (material() === 2 && dist() < 0.05) swell(0.014 * sin((x * 0.9 + v * 0.3) * (v < 0.2 ? 62 : 0)));
    // A string of beads with a tassel.
    add(min(ball(x + 0.74, v - 0.27, n - 0.42, 0.085), ball(x + 0.75, v - 0.12, n - 0.42, 0.085), ball(x + 0.75, v + 0.03, n - 0.42, 0.085), ball(x + 0.74, v + 0.18, n - 0.42, 0.08)), 7);
    add(limb(x, v, n, -0.72, -0.27, 0.42, -0.64, -0.42, 0.44, 0.05, 0.085), 2);
  }
  if (v > -0.1) {
    // The hat: its crown behind, the turned-up brim in front, bowed forward and thinning to the edge.
    melt(egg(x, v - 0.72, n - 0.1, 0.8, 0.34, 0.36), 0.06, 1);
    const X = abs(x - 0.03), bow = n - 0.42 + 0.3 * X * X;
    add(smax(poly(X, v, ROGER_HAT) - 0.11, abs(bow) - 0.24 + 0.16 * max(0, v - 0.7), 0.14), 1);
    if (material() === 1 && dist() < 0.1) {
      // The furrow at the notch, and creases that fan out from it.
      carve(tube(X, v, n, [0, 1.1, 0.46, 0.14, 0, 0.86, 0.62, 0.09, 0, 0.66, 0.72, 0.03]), 0.06, 1);
      carve(tube(X, v, bow, [0.12, 0.76, 0.27, 0.03, 0.4, 0.84, 0.27, 0.035, 0.74, 0.8, 0.26, 0.02]), 0.06, 1);
      carve(tube(X, v, bow, [0.34, 0.68, 0.27, 0.02, 0.66, 0.6, 0.26, 0.035, 0.92, 0.36, 0.25, 0.02]), 0.06, 1);
    }
    // The hem.
    melt(tube(X, v, bow, [0, 0.66, 0.2, 0.06, 0.46, 0.62, 0.2, 0.07, 0.8, 0.44, 0.18, 0.07, 1.02, 0.14, 0.1, 0.06]), 0.05, 1);
  }
  return dist();
}, { step: 0.6 });

// --- LazyCaps: Arthur Wiz-Bang! -----------------------------------------------------------------------
// A square head of folded flesh: glass eyes, eyebrows like caterpillars, the tongue hanging out of a
// letterbox mouth, and the ends of a bow tie showing under the cheeks.

model('a3685305', 'LazyCaps', 'Arthur Wiz-Bang!', 'body brow hair iris ring pupil mouth tongue tie knot', { hair: 'brow', ring: 'iris', tongue: 'body', knot: 'tie', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.34, 0.46, 0.18), 0);
  if (dist() > 0.6) return dist() - 0.3;
  // Small ears, low on the sides.
  melt(egg(ax - 0.95, y + 0.1, z - 0.78, 0.12, 0.15, 0.2), 0.04, 0);
  if (v > 0.6) add(min(egg(x + 0.22, v - 0.95, n - 0.34, 0.27, 0.2, 0.24), egg(x - 0.12, v - 0.96, n - 0.36, 0.24, 0.17, 0.22)) + 0.022 * sin(x * 30 - v * 14), 2);
  if (n > 0) {
    // Cheeks that hang to the bottom edge, wrinkled all the way down.
    melt(egg(ax - 0.54, v + 0.26, n - 0.34, 0.4, 0.44, 0.27), 0.08, 0);
    if (dist() < 0.05 && v < 0.24) swell(0.014 * sin(ax * 24 + 5 * noise(x * 2.5, v * 3, 1, 6) + 4 * v) * smooth(0.24, 0.02, v) * smooth(0.1, 0.24, n));
    // The tie shows below them.
    carve(max(abs(v + 0.84) - 0.13, 0.36 - n, ax - 0.7), 0.05, 0);
    add(egg(ax - 0.4, v + 0.83, n - 0.42, 0.3, 0.13, 0.15), 8);
    add(egg(x, v + 0.86, n - 0.5, 0.12, 0.13, 0.13), 9);
    // Eyes: glass domes, the iris painted underneath.
    const e = hypot(ax - 0.36, v - 0.34);
    carve(egg(ax - 0.36, v - 0.34, n - 0.62, 0.35, 0.35, 0.2), 0.04, 0);
    add(egg(ax - 0.36, v - 0.34, n - 0.46, 0.325, 0.325, 0.2), 3);
    if (e < 0.34) { paint(e - 0.18, 4); paint(e - 0.095, 5); }
    // Brows and the bridge between them, running down into a nose with a flat tip.
    melt(limb(x, v, n, 0, 0.6, 0.48, 0, 0.2, 0.6, 0.09, 0.1), 0.07, 0);
    melt(egg(x, v - 0.1, n - 0.62, 0.2, 0.12, 0.17), 0.05, 0);
    add(tube(ax, v, n, [0.1, 0.62, 0.62, 0.08, 0.34, 0.78, 0.62, 0.12, 0.62, 0.77, 0.54, 0.115, 0.86, 0.6, 0.42, 0.06]) + (n > 0.3 ? 0.01 * sin((ax - v * 0.6) * 40) : 0), 1);
    // The mouth, a slot with a square lip, and the tongue.
    melt(box(x, v + 0.17, n - 0.52, 0.26, 0.17, 0.13, 0.05), 0.05, 0);
    carve(box(x, v + 0.15, n - 0.66, 0.19, 0.115, 0.2, 0.03), 0.02, 6);
    add(box(x, v + 0.42, n - 0.66 - 0.12 * (v + 0.42), 0.18, 0.29, 0.08, 0.06), 7);
    if (material() === 7) carve(max(ax - 0.022, abs(v + 0.4) - 0.17, 0.66 - n), 0.03, 7);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a' } });

// --- Archetype: Thump! --------------------------------------------------------------------------------
// A loudspeaker for a keycap: big cone on top, two bass ports and two knobs below it, a grip cut into each side.

model('f9efd208', 'Archetype', 'Thump!', 'body panel ring cone dome hole knob port', { panel: 'body', cone: 'panel', dome: 'ring', hole: 'panel', knob: 'panel', port: 'body' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.03;
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0, 1.12), 0);
  if (dist() > 0.4) return dist() - 0.15;
  if (z > 0.8) {
    // The front plate, a hair above the case.
    add(slab(rect(x, Y, 0.665, 0.675, 0.14), z, 1.0, 1.15, 0.03), 1);
    const r = hypot(x, Y - 0.17);
    carve(max(r - 0.45, 0.88 + 0.3 * r - z), 0.02, 3);
    add(hypot(max(0, abs(r - 0.445) - 0.03), z - 1.155) - 0.042, 2);
    add(egg(x, Y - 0.17, z - 0.96, 0.155, 0.155, 0.17), 4);
    carve(max(hypot(ax - 0.5, Y + 0.5) - 0.105, 0.85 - z), 0.025, 5);
    add(smax(hypot(ax - 0.14, Y + 0.5) - 0.078, z - 1.2, 0.03), 6);
  }
  if (ax > 0.6 && z < 1) {
    // Two slots in a sunken square.
    const s = (ax - 1 + 0.232 * z) * 0.974, q = z - 0.56, p = y - 0.02;
    carve(max(rect(p, q, 0.3, 0.31, 0.05), -s - 0.04), 0.02, 0);
    paint(max(rect(abs(p) - 0.125, q, 0.095, 0.24, 0.02), -s - 0.2), 7);
  }
  return dist();
}, { step: 0.8 });

// --- Archetype: Klō -----------------------------------------------------------------------------------
// A clawed hand coming up out of a hut of bamboo, closed round a ball, with a mouth in its palm
// and a string of small skulls round the wrist.

const KLO_FINGERS = [
  [-0.4, 0.66, 0.7, 0.2, -0.4, 0.66, 1.2, 0.2, -0.27, 0.42, 1.48, 0.185],
  [0.02, 0.76, 0.7, 0.2, 0.04, 0.76, 1.28, 0.2, 0.08, 0.5, 1.56, 0.19],
  [0.44, 0.66, 0.7, 0.2, 0.46, 0.64, 1.22, 0.2, 0.43, 0.38, 1.48, 0.185],
  [0.76, 0.34, 0.66, 0.2, 0.8, 0.26, 1.08, 0.2, 0.69, 0.04, 1.32, 0.18],
  [-0.72, 0.2, 0.66, 0.22, -0.84, 0.04, 1.02, 0.21, -0.63, -0.1, 1.28, 0.19],
];
// Where each claw sits and which way it points: towards the middle of the ball.
const KLO_CLAWS = [[-0.24, 0.34, 1.6, 0.42, -0.9], [0.08, 0.42, 1.69, 0, -1], [0.41, 0.3, 1.6, -0.45, -0.89], [0.62, -0.02, 1.43, -0.86, -0.5], [-0.55, -0.13, 1.4, 0.95, 0.3]];
const KLO_SKULLS = [[-0.5, -0.9, 0], [0.34, -0.92, 0], [0.95, -0.42, 1], [0.96, 0.3, 1], [-0.95, -0.3, 1], [-0.95, 0.42, 1]];
const KLO_BEADS = [-0.92, -0.72, -0.76, -0.88, -0.24, -0.95, -0.08, -0.97, 0.08, -0.95, 0.6, -0.9, 0.76, -0.82, 0.9, -0.68, 0.97, -0.16, 0.98, -0.04, 0.97, 0.08, 0.96, 0.56, 0.9, 0.72, -0.97, -0.04, -0.97, 0.12, -0.94, 0.66];

model('17152962', 'Archetype', 'Klō', 'body claw orb mouth tooth skull hole base', { orb: 'claw', hole: 'body', base: 'body', skull: 'base' }, (x, y, z) => {
  begin();
  const h = cap(x, y, z, 0.76, 0.1, 0, 0.66);
  const far = min(h - 0.32, ball(x, y - 0.1, z - 1, 1.12));
  if (far > 0.15) return far;
  // Bamboo: canes from the top down to the edge, tied round three times.
  let cane = 0;
  if (h < 0.12) {
    const side = abs(x) > abs(y) ? y / (0.4 + abs(x)) : x / (0.4 + abs(y));
    cane = 0.07 * sqrt(abs(cos(side * 11.5))) + 0.03 * smooth(0.3, 1, abs(cos(z * 13)));
  }
  add(h + 0.05 - cane, 7);
  // The palm.
  add(egg(x, y - 0.02, z - 0.74, 0.84, 0.82, 0.42), 0);
  melt(egg(x - 0.02, y + 0.5, z - 0.82, 0.62, 0.36, 0.3), 0.1, 0);
  for (const f of KLO_FINGERS) if (hypot(x - f[4], y - f[5], z - f[6]) - 0.75 < dist()) {
    melt(tube(x, y, z, f), 0.06, 0);
    if (dist() < 0.3) melt(ball(x - f[8], y - f[9], z - f[10], f[11] + 0.015), 0.03, 0);
  }
  // The mouth, wide and lopsided, between the ball and a fat lower lip.
  if (y < 0 && dist() < 0.3) {
    const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v + 0.27 - 0.14 * x - 0.32 * x * x;
    carve(max(disc(x - 0.04, w, 0.44, 0.15), 0.36 - n), 0.05, 3);
    melt(tube(x, v, n, [-0.44, -0.28, 0.6, 0.07, -0.2, -0.43, 0.72, 0.09, 0.14, -0.43, 0.74, 0.09, 0.48, -0.22, 0.62, 0.07]), 0.04, 0);
    if (n > 0.2) add(min(limb(x, v, n, -0.2, -0.13, 0.66, -0.17, -0.27, 0.72, 0.065, 0.02), limb(x, v, n, 0.26, -0.09, 0.66, 0.23, -0.25, 0.72, 0.07, 0.02), limb(x, v, n, -0.04, -0.4, 0.66, -0.05, -0.27, 0.74, 0.06, 0.02), limb(x, v, n, 0.12, -0.4, 0.66, 0.11, -0.3, 0.72, 0.05, 0.02)), 4);
  }
  add(ball(x - 0.04, y + 0.02, z - 1.06, 0.45), 2);
  if (z > 1 && dist() < 0.3) for (const [cx, cy, cz, dx, dy] of KLO_CLAWS) {
    // An almond, round at the root and sharp where it touches the ball.
    const a = x - cx, b = y - cy, u = a * dx + b * dy, w = a * dy - b * dx, l = z - cz + 0.45 * u;
    if (abs(u) < 0.3) add(egg(u, w, l, 0.18, 0.125 - 0.28 * max(u, 0), 0.085) * 0.75, 1);
  }
  if (z < 0.9 && dist() < 0.4 && square(x, y) > 0.7) {
    let d = 9;
    for (let i = 0; i < KLO_BEADS.length; i += 2) d = min(d, ball(x - KLO_BEADS[i], y - KLO_BEADS[i + 1], z - 0.5, 0.082));
    add(d, 5);
    for (const [sx, sy, side] of KLO_SKULLS) {
      const a = side ? y - sy : x - sx, out = side ? (x - sx) * sign(sx) : -(y - sy), up = z - 0.52;
      if (abs(a) > 0.4 || out < -0.4) continue;
      const v = up * 0.8 - out * 0.6 - 0.02, n = out * 0.8 + up * 0.6;
      add(egg(a, v - 0.03, n - 0.02, 0.19, 0.17, 0.16), 5);
      melt(box(a, v + 0.17, n - 0.04, 0.1, 0.085, 0.09, 0.04), 0.04, 5);
      carve(egg(abs(a) - 0.082, v + 0.02, n - 0.16, 0.065, 0.062, 0.09), 0.015, 6);
    }
  }
  return dist();
}, { step: 0.65, defaults: { mouth: '#1f1c20', tooth: '#f1efec' } });

// --- Archetype: Jinx ----------------------------------------------------------------------------------
// A low square plate with a head on it that fills it to the front edge: one big eye under a thick lid, below it a gaping
// mouth with fangs and a heavy lower lip. Ram's horns start as two blunt stumps on the crown, hug the sides down to the
// plate and come round to end in tusks that point up beside the mouth.

let jinxAlong = 0;
/** A tube through points, as tube() makes it, that also remembers how far along it the spot lies. */
const jinxTube = (x, y, z, v) => {
  let d = 9, s = 0;
  for (let i = 0; i < v.length - 4; i += 4) {
    const px = x - v[i], py = y - v[i + 1], pz = z - v[i + 2], dx = v[i + 4] - v[i], dy = v[i + 5] - v[i + 1], dz = v[i + 6] - v[i + 2], l = dx * dx + dy * dy + dz * dz, t = clamp((px * dx + py * dy + pz * dz) / l), L = sqrt(l);
    const e = hypot(px - dx * t, py - dy * t, pz - dz * t) - lerp(v[i + 3], v[i + 7], t);
    if (e < d) { d = e; jinxAlong = s + t * L; }
    s += L;
  }
  return d;
};
const JINX_HORN = [0.3, 0.3, 1.3, 0.22, 0.52, 0.44, 1.32, 0.225, 0.78, 0.42, 1.14, 0.215, 0.94, 0.2, 0.86, 0.2, 0.98, -0.1, 0.62, 0.19, 0.93, -0.42, 0.48, 0.18, 0.8, -0.68, 0.5, 0.165, 0.68, -0.8, 0.64, 0.14];
const JINX_TIP = [0.68, -0.8, 0.64, 0.14, 0.64, -0.8, 0.84, 0.12, 0.68, -0.72, 1.02, 0.085, 0.76, -0.62, 1.16, 0.025];

model('e1c83bf9', 'Archetype', 'Jinx', 'body horn tip lid eye iris pupil mouth tooth tongue', { tip: 'horn', lid: 'body' }, (x, y, z) => {
  const ax = abs(x), far = box(x, y + 0.05, z - 0.78, 1.2, 1.08, 0.8, 0.3);
  begin();
  if (far > 0.35) return far - 0.15;
  add(cap(x, y, z, 0.93, 0.06, 0, 0.3), 0);
  // The head: a skull behind, a muzzle that reaches the front edge.
  melt(egg(x, y - 0.12, z - 0.6, 0.78, 0.8, 0.7), 0.12, 0);
  melt(egg(x, y + 0.38, z - 0.5, 0.68, 0.58, 0.44), 0.16, 0);
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > -0.1) {
    // The eye: an almond, corners a little below the middle, under a thick lid.
    const e = v - 0.34, lid = max(disc(ax, e + 0.17, 0.52, 0.44), disc(ax, e - 0.2, 0.52, 0.4));
    carve(max(lid, 0.3 - n), 0.05, 0);
    add(smax(egg(x, e, n - 0.24, 0.5, 0.4, 0.36), lid + 0.01, 0.03), 4);
    if (material() === 4) { const r = hypot(x, e - 0.02); paint(r - 0.17, 5); paint(r - 0.085, 6); }
    add(hypot(lid - 0.02, n - 0.54 + 0.5 * ax * ax) - 0.05, 3);
    melt(limb(ax, v, n, 0.08, 0.66, 0.52, 0.42, 0.52, 0.42, 0.08), 0.1, 0);
    // The mouth: an arch, wide at the bottom, with gums and teeth top and bottom.
    const w = v + 0.34, arch = smax(disc(ax, w + 0.16, 0.5, 0.42), -(w + 0.27 + 0.16 * ax), 0.06);
    carve(max(arch, 0.24 - n), 0.05, 7);
    add(egg(x, w + 0.14, n - 0.34, 0.22, 0.12, 0.14), 9);
    if (abs(w) < 0.5 && ax < 0.6) {
      add(limb(ax, w, n, 0.24, 0.18, 0.54, 0.25, -0.1, 0.62, 0.08, 0.02), 8);
      add(limb(ax, w, n, 0.36, -0.28, 0.5, 0.37, -0.07, 0.56, 0.068, 0.02), 8);
      const t = every(x, 3, 0.11);
      add(egg(t, w - 0.2, n - 0.54, 0.052, 0.075, 0.05), 8);
      const b = every(x, 4, 0.11);
      add(egg(b, w + 0.26, n - 0.53, 0.052, 0.065, 0.05), 8);
    }
    melt(tube(ax, v, n, [0, -0.67, 0.5, 0.1, 0.22, -0.7, 0.52, 0.13, 0.52, -0.62, 0.38, 0.09]), 0.06, 0);
  }
  if (ax > 0.05 && z > 0.1) {
    const d = jinxTube(ax, y, z, JINX_HORN);
    add(d - (d < 0.08 ? 0.055 * sqrt(abs(sin(jinxAlong * 14.5))) - 0.03 : 0), 1);
    add(tube(ax, y, z, JINX_TIP), 2);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1efec', pupil: '#17151a', mouth: '#1f1a1e', tooth: '#f1efec', tongue: '#a83038' } });

// --- Archetype: the octopus arms ----------------------------------------------------------------------
// Arms rolled up in tapering spirals, each in a plane of its own, for the three that follow.

/** Where a rolled-up arm sits: its centre, the way it faces, its size, and which way it turns. */
const kolktrioArm = (cx, cy, cz, yaw, pitch, R, turns, thick, phase = 0, flip = 1) => [cx, cy, cz, cos(yaw) * flip, sin(yaw) * flip, -sin(yaw) * sin(pitch), cos(yaw) * sin(pitch), cos(pitch), sin(yaw) * cos(pitch), -cos(yaw) * cos(pitch), sin(pitch), R, turns, thick, phase];
let kolktrioP = 0, kolktrioQ = 0, kolktrioN = 0, kolktrioT = 0;
/** Moves to an arm's plane. Returns a distance that is never too long. */
const kolktrioNear = (x, y, z, f) => {
  const a = x - f[0], b = y - f[1], c = z - f[2];
  kolktrioP = a * f[3] + b * f[4];
  kolktrioQ = a * f[5] + b * f[6] + c * f[7];
  kolktrioN = a * f[8] + b * f[9] + c * f[10];
  return hypot(max(0, hypot(kolktrioP, kolktrioQ) - f[11]), kolktrioN) - f[13] * 1.3;
};
/** The arm itself, thin at the tip. */
const kolktrioRoll = (f) => {
  const turns = f[12], pitch = f[11] / turns, r = hypot(kolktrioP, kolktrioQ);
  let a = atan2(kolktrioQ, kolktrioP) / (2 * PI) + f[14];
  a -= floor(a);
  let k = floor(r / pitch - a + 0.5);
  if (k + a > turns) k = floor(turns - a);
  if (k < 0) k = 0;
  kolktrioT = (k + a) / turns;
  return hypot(r - (k + a) * pitch, kolktrioN) - f[13] * (0.55 + 0.45 * kolktrioT);
};
/** Cups along the arm just measured: n to a turn, size r, side = how far off the middle, out = how far up its flank. */
const kolktrioCups = (f, n, r, side, out) => {
  const s = (2 * PI) / n, turns = f[12], pitch = f[11] / turns, a = atan2(kolktrioQ, kolktrioP), i = round(a / s), h = hypot(kolktrioP, kolktrioQ);
  let u = (i * s) / (2 * PI) + f[14];
  u -= floor(u);
  let k = floor(h / pitch - u + 0.5);
  if (k + u > turns) k = floor(turns - u);
  if (k < 0) k = 0;
  const t = (k + u) / turns, w = 0.55 + 0.45 * t, o = h - (k + u) * pitch;
  return t < 0.2 ? 9 : hypot(o - side * w * f[13], h * (a - i * s), kolktrioN - out * w * f[13]) - r * w;
};
/** Spots spaced evenly along a run of points, for loose cups. */
const kolktrioSpots = (p, gap) => {
  const o = [];
  for (let i = 0; i < p.length - 3; i += 3) {
    const l = hypot(p[i + 3] - p[i], p[i + 4] - p[i + 1], p[i + 5] - p[i + 2]), n = max(1, round(l / gap));
    for (let j = 0; j < n; j++) o.push(lerp(p[i], p[i + 3], j / n), lerp(p[i + 1], p[i + 4], j / n), lerp(p[i + 2], p[i + 5], j / n));
  }
  return o;
};
const kolktrioBalls = (x, y, z, o, r) => { let d = 9; for (let i = 0; i < o.length; i += 3) { const e = hypot(x - o[i], y - o[i + 1], z - o[i + 2]); if (e < d) d = e; } return d - r; };

// --- Archetype: Kolkrabba (Soldier) -------------------------------------------------------------------
// The octopus in a guard's hood: a round mask of black mesh with a sign on the forehead, a seam across it
// and two ribs down to the arms. Which sign it wears depends on the colorway.

const SOLDIERROLLS = [
  kolktrioArm(-0.62, -0.76, 0.58, -0.4, 0.75, 0.42, 1.3, 0.165, 0.05, -1),
  kolktrioArm(0.62, -0.8, 0.5, 0.4, 0.7, 0.4, 1.3, 0.16, 0, 1),
  kolktrioArm(0.0, -0.98, 0.32, 0, 0.55, 0.26, 1.15, 0.13, 0.2, -1),
  kolktrioArm(0.9, 0.0, 0.5, 1.4, 0.6, 0.33, 1.3, 0.14, 0, -1),
  kolktrioArm(0.88, 0.62, 0.52, 1.7, 0.55, 0.33, 1.4, 0.135, 0.3, -1),
  kolktrioArm(-0.92, 0.0, 0.5, -1.45, 0.5, 0.34, 1.3, 0.14, 0, -1),
  kolktrioArm(-0.86, 0.62, 0.52, -1.6, 0.5, 0.33, 1.4, 0.135, 0, 1),
];
const SOLDIERLOOP = [-0.4, -0.6, 0.84, 0.13, -0.14, -0.8, 0.72, 0.15, 0.14, -0.86, 0.66, 0.15, 0.32, -0.94, 0.5, 0.13];
const SOLDIERLEFT = [-0.5, -0.1, 1.0, 0.18, -0.82, -0.3, 0.94, 0.16, -0.94, -0.62, 0.84, 0.15];
const SOLDIERRIGHT = [0.5, -0.1, 1.0, 0.18, 0.8, -0.34, 0.92, 0.16, 0.66, -0.66, 0.84, 0.14, 0.4, -0.78, 0.78, 0.1];

model('1e6d9c21', 'Archetype', 'Kolkrabba (Soldier)', 'body mask strap base', { strap: 'mask', base: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.12, 0, 0.7), 3);
  if (dist() > 1.25) return dist() - 1.1;
  add(egg(x, y + 0.3, z - 0.56, 0.62, 0.56, 0.26), 0);
  for (const f of SOLDIERROLLS) if (kolktrioNear(x, y, z, f) < dist()) melt(kolktrioRoll(f), 0.03, 0);
  melt(min(tube(x, y, z, SOLDIERLOOP), tube(x, y, z, SOLDIERLEFT), tube(x, y, z, SOLDIERRIGHT)), 0.04, 0);
  if (z > 0.3) {
    const v = y * C + (z - 0.6) * S, n = (z - 0.6) * C - y * S;
    // The mask is a ball of its own, the hood a skin drawn over it down to a hem.
    const ballD = egg(x, y - 0.1, z - 0.98, 0.7, 0.72, 0.68), open = disc(x, v - 0.12, 0.66, 0.76);
    const mask = ballD + 0.02;
    if (n > 0 && mask < dist() + 0.1) {
      add(mask - (mask < 0.05 ? 0.01 * sin(x * 58) * sin(v * 58) : 0), 1);
      const seam = v - 0.08 - 0.22 * x * x;
      add(hypot(seam * 0.9, mask) - 0.055, 2);
      add(max(hypot(abs(x) - 0.08, mask) - 0.05, seam), 2);
    }
    const hood0 = ballD - 0.05 - 0.035 * smooth(0.12, 0, open);
    melt(smax(hood0, n > 0 ? -open : -1, 0.05), 0.06, 0);
  }
  return dist();
}, { step: 0.7 });

// --- Archetype: Kolkrabba (SA Profile) ----------------------------------------------------------------
// The octopus on a tall block: a smooth head heaped up behind two horned brows, small lidded eyes,
// and arms piled in loops and spirals halfway down, every one of them set with cups.

const KOLKSAROLLS = [
  kolktrioArm(-0.24, -0.92, 0.72, -0.15, 0.55, 0.42, 1.5, 0.125, 0, -1),
  kolktrioArm(0.76, -0.7, 0.72, 0.8, 0.5, 0.34, 1.4, 0.115, 0.05, 1),
  kolktrioArm(0.88, 0.1, 0.7, 1.45, 0.45, 0.32, 1.4, 0.11, 0, -1),
  kolktrioArm(0.8, 0.66, 0.74, 1.8, 0.45, 0.3, 1.4, 0.11, 0.3, 1),
  kolktrioArm(-0.86, -0.42, 0.74, -1.2, 0.45, 0.32, 1.4, 0.115, 0, -1),
  kolktrioArm(-0.86, 0.34, 0.72, -1.5, 0.45, 0.32, 1.4, 0.115, 0, 1),
  kolktrioArm(0.34, 0.86, 0.72, PI, 0.4, 0.28, 1.4, 0.11),
  kolktrioArm(-0.4, 0.86, 0.72, PI, 0.4, 0.28, 1.4, 0.11, 0, -1),
];
const KOLKSALOOP = [0.14, -0.62, 1.06, 0.12, 0.34, -0.86, 0.9, 0.125, 0.4, -0.98, 0.62, 0.12, 0.26, -1.03, 0.44, 0.105, 0.1, -1.0, 0.56, 0.085];
const KOLKSACORNER = [-0.46, -0.5, 1.06, 0.12, -0.7, -0.74, 0.94, 0.125, -0.8, -0.88, 0.66, 0.115, -0.68, -0.96, 0.46, 0.1, -0.52, -0.96, 0.54, 0.08];
const KOLKSASIDE = [0.5, -0.1, 1.2, 0.15, 0.76, -0.34, 1.08, 0.14, 0.84, -0.62, 1.02, 0.12];
const KOLKSABACK = [0.42, 0.3, 1.22, 0.16, 0.74, 0.32, 1.12, 0.15, 0.9, 0.2, 1.0, 0.13];
const KOLKSACUPS = kolktrioSpots([0.24, -0.76, 1.12, 0.42, -0.94, 0.94, 0.48, -1.06, 0.64, 0.32, -1.12, 0.42], 0.155).concat(kolktrioSpots([-0.56, -0.64, 1.12, -0.74, -0.84, 0.98, -0.88, -0.96, 0.68, -0.72, -1.06, 0.44], 0.155), kolktrioSpots([0.6, -0.24, 1.3, 0.8, -0.46, 1.16, 0.88, -0.72, 1.08], 0.155));

model('fb849653', 'Archetype', 'Kolkrabba (SA Profile)', 'body head eye slit cup base', { head: 'body', cup: 'body', base: 'body', slit: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const block = cap(x, y, z, 0.62, 0.12, 0, 1.2);
  add(block + (block < 0.05 ? 0.03 * noise(x * 4, y * 4, z * 4, 9) : 0), 5);
  if (dist() > 0.85) return dist() - 0.75;
  for (const f of KOLKSAROLLS) if (kolktrioNear(x, y, z, f) < dist() + 0.03) {
    melt(kolktrioRoll(f), 0.03, 0);
    if (dist() < 0.12) add(kolktrioCups(f, 9, 0.066, -0.35, 0.86), 4);
  }
  melt(min(tube(x, y, z, KOLKSALOOP), tube(x, y, z, KOLKSACORNER), tube(x, y, z, KOLKSASIDE), tube(ax, y, z, KOLKSABACK)), 0.03, 0);
  if (dist() < 0.12) add(kolktrioBalls(x, y, z, KOLKSACUPS, 0.062), 4);
  if (z > 0.6) {
    melt(egg(x, y - 0.26, z - 1.34, 0.62, 0.64, 0.56), 0.05, 1);
    melt(limb(x, y, z, 0, -0.12, 1.5, 0, -0.74, 1.08, 0.32, 0.19), 0.14, 1);
    melt(limb(ax, y, z, 0.32, -0.26, 1.74, 0.48, -0.06, 1.66, 0.12, 0.09), 0.12, 1);
    if (dist() < 0.4 && y < 0.2) {
      carve(egg(ax - 0.47, y + 0.46, z - 1.42, 0.19, 0.18, 0.12), 0.05, 1);
      add(egg(ax - 0.43, y + 0.42, z - 1.42, 0.17, 0.165, 0.125), 2);
      const u = (ax - 0.43) * 0.72 + (y + 0.4) * 0.69, w = (z - 1.38) * 0.8 + (y + 0.4) * 0.42 - (ax - 0.43) * 0.42;
      paint(max(abs(w + 0.25 * u - 0.03) - 0.024, abs(u) - 0.1, ball(ax - 0.46, y + 0.45, z - 1.41, 0.17)), 3);
      melt(limb(ax, y, z, 0.3, -0.62, 1.24, 0.6, -0.26, 1.27, 0.045), 0.05, 1);
    }
  }
  if (dist() < 0.06 && material() < 2) swell(0.02 * (noise(x * 8, y * 8, z * 8, 4) - 0.5));
  return dist();
}, { step: 0.65, defaults: { eye: '#1c1a1e' } });

// --- Archetype: Endokolk ------------------------------------------------------------------------------
// The octopus as a machine: arms of jointed plate rolled up in big spirals, worn pale along their ridges, and
// a smooth helmet of a head with a slanted dark visor on either side. The later ones have it torn open on one side,
// and the works show: fins, two lenses and pipes.

const ENDOROLLS = [
  kolktrioArm(-0.55, -0.68, 0.62, -0.12, 0.95, 0.52, 1.95, 0.125, 0.6, -1),
  kolktrioArm(0.86, -0.52, 0.6, 0.55, 0.9, 0.36, 1.5, 0.12, 0.2, 1),
  kolktrioArm(0.92, 0.24, 0.52, 1.5, 0.55, 0.34, 1.4, 0.12, 0, -1),
  kolktrioArm(-0.92, 0.14, 0.62, -1.3, 0.8, 0.34, 1.5, 0.115, 0, -1),
  kolktrioArm(-0.8, 0.7, 0.54, -1.7, 0.5, 0.31, 1.5, 0.115, 0, 1),
  kolktrioArm(0.6, 0.86, 0.5, 2.8, 0.4, 0.3, 1.5, 0.12),
  kolktrioArm(-0.04, -0.9, 0.92, 0.05, 0.95, 0.23, 1.2, 0.1, 0.45, 1),
];
// The arm that ends in the small curl, and the two with a bolt through the joint.
const ENDOHOOK = [0.19, -0.92, 0.84, 0.1, 0.18, -1.03, 0.6, 0.115, 0.06, -1.08, 0.36, 0.12, -0.08, -1.08, 0.22, 0.1];
const ENDOBOLT = [0.4, -0.78, 0.6, 0.1, 0.44, -1.02, 0.44, 0.11, 0.34, -1.1, 0.24, 0.1];
const ENDOSIDE = [0.5, -0.1, 1.0, 0.15, 0.78, -0.16, 0.92, 0.14, 1.0, -0.36, 0.78, 0.12];
const ENDOBACK = [-0.5, 0.3, 1.0, 0.16, -0.8, 0.34, 0.92, 0.15, -0.96, 0.3, 0.8, 0.12];

const ENDOVISOR = [-0.36, 1.42, -0.18, 1.34, 0, 1.3, 0.14, 1.22, 0.42, 1.12, 0.46, 0.92, 0.14, 0.94, -0.04, 1.1, -0.36, 1.26];
const ENDOPIPES = [[-0.74, 0.22, 0.86, 0.06, -0.72, -0.1, 0.84, 0.06, -0.5, -0.5, 0.82, 0.06, -0.24, -0.8, 0.84, 0.05], [-0.62, 0.1, 0.96, 0.05, -0.62, -0.16, 0.94, 0.05, -0.4, -0.5, 0.94, 0.05]];

const endokolk = (torn) => (x, y, z) => {
  const far = max(abs(x) - 1.2, abs(y) - 1.2, z - 1.72, hypot(x, y, z - 0.6) - 1.5);
  if (far > 0.12) return far;
  begin();
  add(slab(rect(x, y, 1, 1, 0.12), z, 0, 0.15, 0.04), 6);
  add(cap(x, y, z, 0.6, 0.2, 0, 0.72), 4);
  for (const f of ENDOROLLS) if (kolktrioNear(x, y, z, f) < dist()) {
    const d = kolktrioRoll(f), t = kolktrioT, r = hypot(kolktrioP, kolktrioQ), w = f[13] * (0.55 + 0.45 * t), o = (r - t * f[11]) / w;
    const s = t * t * f[12] * f[11] * PI / 0.46, seam = abs(s - round(s)) * 0.46 < 0.018 && t > 0.45;
    // A dark floor between the turns, a ridge along each, seams only on the outer one.
    add(max(r - f[11] * (t + 1 / f[12] <= 1 ? 0.96 : t), abs(kolktrioN + 0.06) - 0.04), 4);
    const ridge = kolktrioN > 0 && abs(o - 0.3) < 0.2;
    add(d - (ridge ? 0.008 : 0) + (seam ? 0.016 : 0), seam ? 4 : ridge ? 2 : 0);
  }
  for (const p of [ENDOHOOK, ENDOBOLT, ENDOSIDE, ENDOBACK]) { const d = tube(x, y, z, p); if (d < dist() + 0.05) add(d, 0); }
  add(min(ball(x - 0.45, y + 1.06, z - 0.55, 0.062), ball(x - 0.66, y + 0.84, z - 0.6, 0.062)), 5);
  if (z > 0.35) {
    // The head is turned a little so that the open side faces out.
    const X = x * 0.94 + y * 0.34, Y = y * 0.94 - x * 0.34, aX = abs(X - 0.06 + 0.12 * min(0, Y));
    const dome = smin(egg(X, Y - 0.16, z - 1.02, 0.72, 0.74, 0.64), limb(X, Y, z, 0.08, -0.22, 1.26, 0.16, -0.9, 0.7, 0.3, 0.16), 0.14);
    const gap = torn ? egg(X + 0.46, Y + 0.2, z - 1.18, 0.7, 0.68, 0.62) + (dome < 0.15 ? 0.06 * noise(X * 7, Y * 7, z * 7, 4) : 0) : 9;
    // A raised plate runs from the crown down to the snout.
    let shell = dome;
    if (dome < 0.1) {
      shell -= 0.03 * smooth(0.24, 0.18, aX);
      if (abs(Y + 0.42 - 0.4 * aX) < 0.018) shell += 0.022;
    }
    add(smax(shell, -gap, 0.03), 1);
    // The torn lip, thick and worn.
    if (gap < 0.2 && dome < 0.2) {
      const lip = hypot(dome - 0.01, gap - 0.02) - 0.06;
      add(lip, gap < 0.035 ? 2 : 1);
    }
    if (dist() < 0.05 && material() === 1 && abs(aX - 0.21) < 0.02) paint(-1, 2);
    if (gap < 0.2) {
      // Inside: a dark hollow, fins fanned over the crown, two lenses that look out and pipes along the foot.
      const a = atan2(z - 1.0, Y - 0.1), f = a * 4.6;
      add(max(dome + 0.24, gap - 0.1), 4);
      add(max(dome + 0.1 + 0.32 * abs(f - round(f)) * 0.5, 0.02 - (z - 1.0) - 0.5 * (Y + 0.1), gap - 0.06), 3);
      for (const [p, q, r] of [[-0.28, 1.2, 0.17], [-0.58, 1.06, 0.12]]) {
        const l = hypot(Y - p, z - q);
        add(max(l - r, abs(dome + 0.1) - 0.1, gap - 0.04), 3);
        paint(max(l - r * 0.62, -0.03 - dome), 4);
        paint(max(l - r * 0.3, -0.03 - dome), 7);
      }
      for (const p of ENDOPIPES) add(max(tube(X, Y, z, p), gap - 0.1), 3);
    }
    if (!torn && dome < 0.1 && Y < 0.6) {
      // A visor sunk in either side, slanting down to the snout, with the eye on its upper edge.
      const s = -0.6 * aX - 0.8 * Y, w = max(poly(s, z, ENDOVISOR), 0.2 - aX);
      carve(max(w, -0.05 - dome), 0.02, 4);
      paint(max(w - 0.025, dome - 0.06), 4);
      paint(max(abs(s + 0.05 - 0.4 * (z - 1.18)) - 0.02, w - 0.05), 1);
      if (w < 0.1) add(max(disc(s - 0.14, z - 1.17 + 0.4 * (s - 0.14), 0.12, 0.055), abs(dome + 0.02) - 0.03), 7);
    }
    // Two holes at the end of the snout.
    if (aX < 0.4 && Y < -0.5) carve(egg(aX - 0.09, Y + 1.0, z - 0.9, 0.045, 0.09, 0.055), 0.02, 4);
  }
  return dist();
};

model('ac00a66d', 'Archetype', 'Endokolk', 'body shell edge core dark rivet base eye', { shell: 'body', edge: 'body', rivet: 'edge', eye: 'core' }, endokolk(false), {
  step: 0.55, defaults: { dark: '#17161a', base: '#1e1d22' },
  shapes: { torn: { map: endokolk(true), of: (name) => /Circuitron|Titanex|Aquavolt|Techtide|Nectronix|Vorteks|Deepstrike/.test(name) } },
});

// --- Archetype: :pepekolk: varients (Dr. Peptavius) ---------------------------------------------------
// The smug octopus frog as a mad scientist: bowl haircut, round goggles, a long coat buttoned at the side,
// and arms of steel segments, one of them raised with a claw at the end.

const PEPTAVIUSARMS = [
  [0.46, -0.74, 0.68, 0.15, 0.16, -0.9, 0.64, 0.155, -0.12, -0.96, 0.46, 0.16, -0.38, -1.0, 0.3, 0.16, -0.68, -0.94, 0.32, 0.16, -0.9, -0.8, 0.54, 0.15, -0.9, -0.7, 0.8, 0.135, -0.88, -0.68, 0.94, 0.12],
  [-0.66, -0.46, 0.78, 0.14, -0.44, -0.7, 0.66, 0.145, -0.1, -0.74, 0.66, 0.145, 0.2, -0.66, 0.76, 0.14],
  [0.02, -1.0, 0.24, 0.13, 0.22, -1.04, 0.16, 0.13, 0.44, -1.0, 0.26, 0.135, 0.42, -0.9, 0.48, 0.13],
  [-0.92, 0.3, 0.4, 0.15, -1.0, -0.1, 0.34, 0.15, -1.0, -0.42, 0.28, 0.14],
  [0.68, -0.66, 0.56, 0.14, 0.86, -0.78, 0.42, 0.14, 0.8, -0.94, 0.22, 0.135],
];

model('302045e2', 'Archetype', ':pepekolk: varients', 'body hair frame lens lip coat arm joint button base', { frame: 'body', coat: 'body', arm: 'body', joint: 'arm', button: 'coat', base: 'arm' }, (x, y, z) => {
  const ax = abs(x), v = y * C + (z - 0.6) * S, n = (z - 0.6) * C - y * S;
  const far = max(ax - 1.16, abs(y) - 1.18, z - 1.85);
  if (far > 0.12) return far;
  begin();
  const plinth = cap(x, y, z, 0.9, 0.06, 0, 0.2);
  add(plinth + (plinth < 0.06 ? 0.03 * sin(9 * y + 5 * noise(x * 3, y * 3, 1, 2) + 14 * z) : 0), 9);
  // The coat, open at the front, with a tall collar behind the head.
  const coat = smax(smin(egg(x, y - 0.12, z - 0.46, 0.94, 0.86, 0.6), cap(x, y, z, 0.7, 0.2, 0, 0.9), 0.1), -y - 0.52 - 0.35 * smooth(0.35, 0.65, x), 0.1);
  add(coat, 5);
  add(tube(x, y, z, [0.6, -0.4, 0.96, 0.1, 0.78, -0.08, 1.12, 0.11, 0.72, 0.34, 1.28, 0.11, 0.4, 0.62, 1.34, 0.11, -0.4, 0.62, 1.34, 0.11, -0.74, 0.3, 1.16, 0.11, -0.74, -0.2, 0.96, 0.1]), 5);
  if (x > 0.5) {
    // Three buttons down the flap at the side.
    for (let i = 0; i < 3; i++) add(ball(x - 0.95 + 0.06 * i * i, y + 0.3 - 0.06 * i, z - 0.34 - 0.23 * i, 0.09), 8);
  }
  for (const f of PEPTAVIUSARMS) {
    const d = jinxTube(x, y, z, f), s = jinxAlong / 0.18, b = abs(s - round(s)) * 0.18;
    if (d < dist() + 0.05) add(d + (b < 0.02 ? 0.03 : 0), b < 0.02 ? 7 : 6);
  }
  // The claw: three blunt fingers.
  add(min(limb(x, y, z, -0.88, -0.68, 0.98, -1.1, -0.56, 1.22, 0.1, 0.045), limb(x, y, z, -0.88, -0.68, 0.98, -0.86, -0.36, 1.32, 0.1, 0.045), limb(x, y, z, -0.88, -0.68, 0.98, -0.7, -0.76, 1.16, 0.085, 0.045)), 6);
  // A sleeve with its cuff, over the arm at the front.
  add(tube(x, y, z, [0.74, -0.34, 0.84, 0.17, 0.5, -0.7, 0.74, 0.19]), 5);
  add(limb(x, y, z, 0.5, -0.7, 0.74, 0.45, -0.75, 0.72, 0.215), 5);
  add(ball(x - 0.54, y + 0.86, z - 0.86, 0.08), 8);
  if (z > 0.6) {
    add(egg(x, v - 0.4, n - 0.3, 0.74, 0.62, 0.58), 0);
    if (n > 0.1 && dist() < 0.4) {
      // A wide muzzle under the goggles, lips from ear to ear, turned up at the ends.
      melt(egg(x, v - 0.16, n - 0.52, 0.66, 0.32, 0.34), 0.1, 0);
      add(tube(ax, v, n, [0, -0.0, 0.88, 0.07, 0.34, 0.04, 0.8, 0.07, 0.66, 0.24, 0.54, 0.05]), 4);
      add(tube(ax, v, n, [0, -0.13, 0.84, 0.075, 0.34, -0.09, 0.76, 0.075, 0.62, 0.12, 0.52, 0.05]), 4);
      // Heavy lids, and goggles in front of them.
      melt(egg(ax - 0.3, v - 0.58, n - 0.58, 0.28, 0.2, 0.24), 0.05, 0);
      const p = ax - 0.29, q = v - 0.47 - 0.1 * p, m = n - 0.86 + 0.5 * p + 0.2 * (v - 0.45), r = disc(p, q, 0.215, 0.15);
      add(hypot(max(r, 0), m) - 0.05, 2);
      add(max(r, abs(m) - 0.062), 3);
      add(limb(ax, v, n, 0, 0.49, 0.9, 0.1, 0.48, 0.9, 0.05), 2);
      add(limb(ax, v, n, 0.48, 0.5, 0.74, 0.74, 0.52, 0.36, 0.055), 2);
    }
    // Hair: a bowl of thick strands with a ragged fringe.
    if (v > 0.2) {
      const k = 9.5 * x / (0.55 + 0.75 * max(0, 1.06 - v)), e = k - round(k);
      const hem = 0.73 + 0.03 * cos(round(k) * 4.1) + 0.14 * e * e - 0.42 * smooth(0.5, 0.8, ax);
      const hair = smax(egg(x, v - 0.5, n - 0.24, 0.8, 0.64, 0.66), hem - v, 0.06);
      add(hair + (hair < 0.08 && ax < 0.9 ? 0.05 * smooth(0.25, 0.5, abs(e)) : 0), 1);
    }
  }
  return dist();
}, { step: 0.6, defaults: { hair: '#5a3a28', lens: '#17151a', lip: '#c8302c' } });

/// --- Archetype: Space Peepo variants (Norman) ---------------------------------------------------------
// A frog-faced goblin in a space helmet: a plain key with round corners whose sloping top is one big opening with a thick
// rim and arches behind it, round ear cups at the sides, long pointed ears over the rim, wide lips and two coiled arms.

const PEEPO_EAR = [0.34, 0.5, 0.64, 0.5, 1.06, 0.6, 0.86, 0.3, 0.6, 0.12, 0.34, 0.14];

/** A coiled arm lying on the slope, with cups round its outer edge. */
const normanCoil = (a, b, h, R) => {
  add(ring(a, b, h, R, 0.085), 6);
  const s = PI / 5, t = atan2(b, a), i = t - s * round(t / s), r = hypot(a, b);
  add(egg(r * cos(i) - R - 0.055, r * sin(i), h - 0.05, 0.05, 0.05, 0.05), 7);
};

model('f96493fa', 'Archetype', 'Space Peepo variants', 'body skin cowl eye mouth tooth arm cup bomb grille lamp lip rim', { skin: 'body', cowl: 'body', arm: 'skin', cup: 'arm', bomb: 'arm', grille: 'rim', lamp: 'rim', tooth: 'skin', lip: 'skin', rim: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * C + (z - 0.6) * S, n = (z - 0.6) * C - y * S;
  begin();
  // The key, cut to a slope and round at the top like a helmet.
  const suit = smax(smax(cap(x, y, z, 0.86, 0.34, 0, 1.75), n - 0.58, 0.05), hypot(max(0, ax - 0.34), max(0, v - 0.36)) - 0.6, 0.1);
  if (suit > 0.6) return suit - 0.35;
  add(suit, 0);
  const hole = rect(x, v - 0.14, 0.76, 0.72, 0.54);
  carve(max(hole, 0.08 - n), 0.04, 2);
  if (n > -0.1) {
    // Rim with a badge in front, and arches inside it behind the head.
    add(hypot(hole - 0.03, n - 0.58) - 0.095, 12);
    add(box(x, v + 0.6, n - 0.68, 0.2, 0.05, 0.05, 0.02), 9);
    if (v > 0.1) add(min(hypot(hole + 0.1, n - 0.5) - 0.075, hypot(hole + 0.22, n - 0.4) - 0.08), 12);
    // Chest in folds, with two round things in its lap.
    if (v < 0.1) {
      add(egg(x, v + 0.32, n - 0.38, 0.5, 0.32, 0.28) + 0.018 * sin(ax * 34), 2);
      add(ball(ax - 0.145, v + 0.42, n - 0.66, 0.13), 8);
      normanCoil(ax - 0.5, v + 0.27, n - 0.62, 0.15);
    }
    // The face: broad and flat, eyes on bulges under heavy lids, lips from cheek to cheek.
    add(egg(x, v - 0.3, n - 0.52, 0.54, 0.48, 0.4), 1);
    melt(egg(x, v - 0.02, n - 0.62, 0.52, 0.24, 0.32), 0.1, 1);
    const ear = smax(poly(ax, v, PEEPO_EAR) - 0.03, abs(n - 0.8 + 0.12 * (ax - 0.4)) - 0.06, 0.05);
    add(ear, 1);
    if (material() === 1 && ax > 0.5) carve(max(poly(ax, v, PEEPO_EAR) + 0.05, 0.8 - n), 0.04, 1);
    melt(ball(ax - 0.21, v - 0.42, n - 0.76, 0.2), 0.08, 1);
    add(egg(ax - 0.215, v - 0.385, n - 0.88, 0.18, 0.125, 0.12), 3);
    melt(limb(ax, v, n, 0.06, 0.49, 0.94, 0.4, 0.56, 0.8, 0.065), 0.04, 1);
    add(tube(ax, v, n, [0, -0.08, 0.89, 0.075, 0.28, -0.08, 0.83, 0.075, 0.5, 0.03, 0.64, 0.05]), 4);
    add(tube(ax, v, n, [0, 0.03, 0.92, 0.09, 0.28, 0.02, 0.86, 0.09, 0.56, 0.12, 0.62, 0.05]), 11);
    add(tube(ax, v, n, [0, -0.18, 0.9, 0.09, 0.26, -0.17, 0.84, 0.09, 0.53, -0.03, 0.62, 0.05]), 11);
    add(egg(ax - 0.19, v + 0.075, n - 0.93, 0.045, 0.06, 0.04), 5);
  }
  // Ear cups at the sides.
  if (ax > 0.7) add(smax(hypot(y + 0.14, z - 0.98) - 0.2 + (hypot(y + 0.14, z - 0.98) < 0.1 ? 0.03 : 0), ax - 1.05, 0.05), 10);
  return dist();
}, { step: 0.55, defaults: { mouth: '#1a171a' } });

/// --- Archetype: Xiro (Pharaoh) ------------------------------------------------------------------------------
// The round bird in a pharaoh's striped headcloth: a face as wide as the key with two big domed eyes, painted lines,
// full cheeks and a small beak, a coiled cobra on the brow, a ribbed false beard.

const PHARAOH_TOES = [[0.6, 0.06], [0.72, 0.07], [0.84, 0.12]];
const PHARAOH_FLAP = [0.8, 0.26, 1.02, 0.22, 1.03, -0.18, 0.93, -0.52, 0.7, -0.8, 0.34, -0.95, 0.2, -0.72, 0.46, -0.6, 0.68, -0.38, 0.78, -0.1];
const PHARAOH_LINE = [0.3, -0.15, 0.66, 0.05, 0.58, -0.12, 0.58, 0.06, 0.82, -0.12, 0.44, 0.045];

model('a7a13d2b', 'Archetype', 'Xiro (Pharaoh)', 'body head cloth stripe rim eye beak beard collar snake wing claw', { head: 'body', cloth: 'head', rim: 'stripe', beak: 'rim', snake: 'rim', wing: 'body', claw: 'beak', collar: 'stripe', beard: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.34, 1.0, 0.1, 0.26), 0);
  // Folded wings along each flank.
  {
    const p = y - 0.26 + 0.3 * (z - 0.5), q = z - 0.48, r = egg(ax - 0.94 + 0.1 * z, p, q, 0.18, 0.6, 0.4);
    if (r < 0.3) add(r + 0.05 * abs(sin((q + 0.36 * p) * 9)), 10);
  }
  const w = v - 0.18, r = hypot(x, w * 1.12), a = atan2(ax, w);
  add(egg(x, w, n - 0.08, 0.92, 0.84, 0.58), 1);
  // The headcloth: a striped shell over the crown, then two flaps that run down past the cheeks onto the chest.
  const q = hypot(x / 0.82, (v - 0.06) / 0.58);
  if (w > -0.35) {
    const d = smax(smax(egg(x, w - 0.05, n - 0.08, 1.0, 0.95, 0.72), (1 - q) * 0.7, 0.05), a - 1.62, 0.05);
    const t = abs(a - 0.13 - 0.26 * round((a - 0.13) / 0.26)) * max(r, 0.3), s = smooth(0.07, 0.03, t);
    if (d < 0.1) add(d - 0.035 * s, t < 0.05 ? 3 : 2); else add(d - 0.035, 2);
    if (a < 1.6) add(hypot((q - 1.0) * 0.72, n - 0.65 + 0.32 * ax * ax) - 0.062, 3);
  }
  let far = 9; // the nearest part left out of the sum here
  if (v > 0.55 || n > 0.85 || n < -0.4) far = max(v - 0.32, n - 0.55, -0.25 - n);
  else {
    const d = smax(poly(ax, v, PHARAOH_FLAP), abs(n - 0.2 + 0.18 * ax) - 0.24, 0.06);
    const g = atan2(ax, v - 0.12), t = abs(g - 0.17 * round(g / 0.17)) * hypot(ax, v - 0.12), s = smooth(0.06, 0.03, t);
    if (d < 0.1) add(d - 0.03 * s, t < 0.042 ? 3 : 2); else add(d - 0.03, 2);
  }
  if (n > 0) {
    if (v < -0.62) far = min(far, -0.36 - v);
    else {
      // Eyes like marbles, outlined, the lower line running on towards the temple.
      melt(egg(ax - 0.39, v - 0.14, n - 0.36, 0.35, 0.34, 0.26), 0.06, 1);
      add(ball(ax - 0.39, v - 0.12, n - 0.5, 0.265), 5);
      add(hypot(hypot(ax - 0.39, v - 0.12) - 0.285, n - 0.61 + 0.35 * (ax - 0.39)) - 0.06, 4);
      add(tube(ax, v, n, PHARAOH_LINE), 4);
      // Fat cheeks and a short hooked beak between them.
      melt(egg(ax - 0.29, v + 0.33 - 0.12 * ax, n - 0.38, 0.44, 0.31, 0.34), 0.16, 1); melt(egg(x, v + 0.42, n - 0.4, 0.36, 0.2, 0.3), 0.1, 1);
      melt(limb(x, v, n, 0, 0.02, 0.66, 0, -0.17, 0.82, 0.11, 0.045), 0.02, 6);
    }
    // The false beard hangs on the chest.
    if (v < -0.2) {
      const h = v + 0.8, b = box(x, h, n - 0.42 + 0.1 * h, 0.15 - 0.08 * h, 0.27, 0.2, 0.06);
      add(b + 0.022 * abs(sin(h * 34 + ax * 6)), h > 0.16 ? 8 : 7);
    }
    // Feet at the front corners, three toes each.
    if (z > 0.55) far = min(far, z - 0.32);
    else for (const [c, b] of PHARAOH_TOES) {
      melt(limb(ax, y, z, c, -0.7 + b, 0.2, c * 1.02, -0.88 + b, 0.12, 0.085, 0.08), 0.02, 0);
      add(egg(ax - c * 1.03, y + 0.95 - b, z - 0.07, 0.045, 0.06, 0.05), 11);
    }
    // The cobra, coiled over the brow.
    if (v < 0.3) far = min(far, 0.5 - v);
    else {
      add(hypot(hypot(x, (v - 0.74) * 0.95) - 0.11, n - 0.71) - 0.06, 9);
      add(egg(x - 0.02, v - 0.73, n - 0.77, 0.065, 0.085, 0.08), 9);
      add(limb(ax, v, n, 0.1, 0.68, 0.72, 0.0, 0.52, 0.72, 0.05, 0.055), 9);
    }
  }
  return min(dist(), far);
}, { step: 0.6, defaults: { eye: '#1b1a1f' } });

// --- Artkey: Korizu -----------------------------------------------------------------------------------------
// A whale that has turned into a reef: a wide lip with a pleated throat, an eye at each front corner, flippers
// along the foot, and its back overgrown with tube sponges, brain corals and beads. The tail folds over the top.

const korizuBody = (x, y, z) => smax(cap(x, y, z, 0.88, 0.5, 0, 1.28), egg(x, y - 0.02, z - 0.12, 1.14, 1.14, 1.16), 0.2);

/** Where a growth sits on the back: a point, two directions along the skin and one out of it. */
const korizuSeat = (x, y) => {
  let a = 0.2, b = 1.6;
  for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (korizuBody(x, y, m) < 0) a = m; else b = m; }
  const e = 0.01, g = [korizuBody(x + e, y, a) - korizuBody(x - e, y, a), korizuBody(x, y + e, a) - korizuBody(x, y - e, a), korizuBody(x, y, a + e) - korizuBody(x, y, a - e)];
  const l = hypot(...g), c = g.map((q) => q / l), k = hypot(c[0], c[2]), u = [c[2] / k, 0, -c[0] / k];
  return [x, y, a, u, [c[1] * u[2] - c[2] * u[1], c[2] * u[0] - c[0] * u[2], c[0] * u[1] - c[1] * u[0]], c];
};
// x, y, size, kind: 0 open tube, 1 the same in the second color, 2 brain coral, 3 rose, 4 bead, 5 bead in the second color
const KORIZU_REEF = [
  [0.1, 0.24, 0.21, 0], [0.44, 0.06, 0.19, 1], [0.04, -0.2, 0.18, 0], [0.44, -0.38, 0.18, 0], [-0.5, 0.2, 0.17, 1], [0.7, 0.28, 0.16, 0], [-0.22, 0.44, 0.13, 1], [-0.62, -0.31, 0.15, 0], [0.68, -0.2, 0.12, 1],
  [-0.26, 0.1, 0.23, 2], [-0.28, -0.38, 0.18, 3], [0.74, 0.04, 0.14, 2], [-0.7, 0.0, 0.16, 2], [0.18, -0.56, 0.14, 3],
  [-0.52, -0.54, 0.085, 4], [-0.4, -0.64, 0.08, 5], [-0.26, -0.65, 0.09, 4], [-0.1, -0.58, 0.09, 4], [0.03, -0.67, 0.075, 5], [0.36, -0.66, 0.09, 4], [0.52, -0.6, 0.08, 5], [0.64, -0.45, 0.08, 4], [-0.44, -0.13, 0.09, 4],
  [0.22, 0.0, 0.085, 5], [0.24, -0.29, 0.08, 4], [-0.12, -0.15, 0.075, 4], [-0.02, 0.06, 0.07, 5], [0.32, 0.3, 0.09, 4], [0.58, 0.2, 0.08, 4], [-0.38, 0.36, 0.09, 5], [-0.48, -0.29, 0.08, 5], [0.78, -0.36, 0.07, 4],
].map(([x, y, r, k]) => [...korizuSeat(x, y), r, k]);
// Which growths come near each spot, looking straight down.
const KORIZU_NEAR = Array.from({ length: 676 }, (_, i) => { const x = (i % 26) / 10 - 1.25, y = floor(i / 26) / 10 - 1.25; return KORIZU_REEF.filter(([a, b, , , , , r]) => hypot(a - x, b - y) < r + 0.36); });
const KORIZU_DOTS = [[-0.9, 0.1, 0.05], [-0.62, -0.62, 0.05], [0.86, 0.02, 0.045], [-0.74, -0.46, 0.045], [0.74, -0.44, 0.045]].map(([x, y, r]) => [...korizuSeat(x, y), r, 5]);
const korizuStar = korizuSeat(-0.82, -0.26);

model('c6114f79', 'Artkey', 'Korizu', 'body lip rib eye pupil fin tail tube bead brain rose star', { lip: 'body', rib: 'body', fin: 'body', tail: 'body', bead: 'tube', brain: 'tube', rose: 'brain', star: 'bead' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = korizuBody(x, y, z);
  add(b, 0);
  if (b > 0.42) return b - 0.28;
  // The mouth: a groove, a thick lip from eye to eye, and the pleats of the throat below it.
  if (y < 0) {
    const m = 0.6 - 0.16 * x * x;
    if (z < 0.75 && ax < 0.95) {
      sink(max(abs(z - m - 0.12) - 0.035, ax - 0.74), 0.07, 0, 0.03);
      add(smax(smax(b - 0.12, abs(z - m + 0.02) - 0.085 + 0.04 * x * x, 0.1), ax - 0.86, 0.08), 1);
      const t = atan2(x, -y), i = clamp(round(t / 0.142 + 0.5), -5, 6) - 0.5, e = (t - i * 0.142) * hypot(x, y);
      add(smax(smax(b - 0.075, abs(e) - 0.045, 0.05), max(z - m + 0.14, 0.07 - z), 0.05), 2);
    }
    // Eyes look out from the corners.
    const p = ax - 0.8, o = p * 0.72 - (y + 0.62) * 0.6 + (z - 0.56) * 0.35, s = hypot(p, y + 0.62, z - 0.56);
    if (s < 0.5) {
      const f = sqrt(max(0, s * s - o * o));
      add(hypot(f - 0.105, o - 0.06) - 0.062, 3); add(smax(f - 0.1, abs(o - 0.045) - 0.05, 0.03), 4);
    }
  }
  // Flippers lie along the foot, just behind the eyes.
  { const f = y + 0.3, g = max(0, -0.4 - y); add(smax(egg(0, f, z - 0.26 - 0.1 * f, 1, 0.52, 0.2) * 0.8, abs(ax - 1.0 + 0.12 * z + 0.7 * g * g) - 0.09, 0.08), 5); }
  // The tail: a pleated stem up the back, two lobes folded forward over the top.
  if (y > 0) {
    if (dist() < 0.3) add(smax(smax(b - 0.09, ax - 0.1 - 0.42 * max(0, 1 - z), 0.06) + 0.02 * abs(sin(x * 22)), 0.1 - z, 0.04), 6);
    const f = z - 1.24 + 0.1 * y;
    add(smin(limb(x, y, f, 0, 0.8, -0.16, 0, 0.56, 0.02, 0.15, 0.1), egg((ax - 0.22) * 0.88 + (y - 0.47) * 0.47, (y - 0.47) * 0.88 - (ax - 0.22) * 0.47, f - 0.05, 0.27, 0.13, 0.085), 0.1), 6);
  }
  if (z > 0.55) {
    // Smaller growth fills the gaps.
    if (b < 0.12) { const e = disc(x - 0.04, y - 0.02, 0.8, 0.68); if (e < 0.05) { const i = round(x * 8.5 + 0.5 * (round(y * 9) & 1)) - 0.5 * (round(y * 9) & 1), s = hypot(x * 8.5 - i, y * 9 - round(y * 9)); add(max(b - 0.075 + 0.1 * s * s, e), (i * 2 + round(y * 9)) % 5 === 0 ? 7 : 8); } }
    const near = KORIZU_NEAR[clamp(round(x * 10 + 12.5), 0, 25) + 26 * clamp(round(y * 10 + 12.5), 0, 25)];
    for (const [cx, cy, cz, U, V, N, r, kind] of near) {
      const X = x - cx, Y = y - cy, W = z - cz, far = hypot(X, Y, W);
      if (far - r - 0.12 > dist()) continue;
      const p = X * U[0] + W * U[2], q = X * V[0] + Y * V[1] + W * V[2], h = X * N[0] + Y * N[1] + W * N[2];
      if (kind < 2) { const d = hypot(p, q); add(smax(abs(d - r * 0.66) - r * 0.36, abs(h - 0.03) - r * 0.62, r * 0.32), kind ? 8 : 7); add(smax(d - r * 0.6, h - 0.02, 0.02), kind ? 8 : 7); }
      else if (kind === 2) add(egg(p, q, h - 0.02, r, r * 0.9, r * 0.75) + 0.014 * sin(p * 62 + 4 * q), 9);
      else if (kind === 3) add(egg(p, q, h - 0.01, r, r, r * 0.7) + 0.016 * sin(hypot(p, q) * 70 + atan2(q, p)), 10);
      else add(ball(p, q, h - 0.025, r), kind === 4 ? 8 : 7);
    }
  }
  if (b < 0.2) {
    for (const [cx, cy, cz, , , , r] of KORIZU_DOTS) add(ball(x - cx, y - cy, z - cz, r), 8);
    const [cx, cy, cz, U, V, N] = korizuStar, X = x - cx, Y = y - cy, W = z - cz;
    const p = X * U[0] + W * U[2], q = X * V[0] + Y * V[1] + W * V[2], h = X * N[0] + Y * N[1] + W * N[2] - 0.03, a = atan2(p, q), t = abs(a - 1.2566 * round(a / 1.2566)), R = hypot(p, q);
    add(smax(R * cos(t) * 0.35 + R * sin(t) - 0.09, abs(h) - 0.07, 0.05), 11);
  }
  return dist();
}, { step: 0.55, defaults: { pupil: '#17151a' } });

// --- Artkey: Dragonrider ------------------------------------------------------------------------------------
// A scowling knight, visor up, peering over his dragon: he holds the reins in both fists, and the beast's
// bulldog jaw takes up the bottom of the key. Its wings are folded along the sides.

const DRAGONRIDER_VISOR = [0, 0.32, 0.45, 0.4, 0.86, 0.54, 0.84, 0.82, 0.5, 0.96, 0, 1.13, -0.05, 0.6];
const DRAGONRIDER_BROW = [0.12, 0.29, 0.44, 0.06, 0.34, 0.35, 0.42, 0.09, 0.6, 0.3, 0.34, 0.1, 0.74, 0.14, 0.22, 0.09];
const DRAGONRIDER_REIN = [0.68, -0.42, 0.74, 0.05, 0.7, -0.66, 0.74, 0.05, 0.64, -0.88, 0.74, 0.05, 0.48, -0.97, 0.74, 0.045];
const DRAGONRIDER_LIP = [0.03, -0.03, 0.58, 0.075, 0.26, -0.03, 0.54, 0.09, 0.47, -0.11, 0.42, 0.05];
const DRAGONRIDER_GUARD = [0, -0.18, 0.54, 0.045, 0.36, -0.22, 0.48, 0.045, 0.62, -0.14, 0.36, 0.045];
const DRAGONRIDER_WING = [-0.7, 0.05, -0.55, 0.62, 0.1, 0.98, 0.5, 0.5, 0.72, 0.05];

model('c028b046', 'Artkey', 'Dragonrider', 'body helm visor trim slit hair skin eye pupil glove dragon jaw tusk rein wing', { helm: 'body', visor: 'helm', trim: 'visor', glove: 'helm', jaw: 'dragon', rein: 'trim', wing: 'dragon' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.12, 1.36, 0.08, 0.1), z > 0.72 ? 1 : 0);
  // Parts far from this point are left out; far says how close the nearest of them may be.
  let far = max(n - 1.05, ax - 1.2, abs(v) - 1.2);
  if (far > 0.3) return min(dist(), far);
  far = 9;
  // Wings: ribbed leather behind each arm.
  if (ax > 0.75) {
    const d = poly(y, z, DRAGONRIDER_WING), k = atan2(z - 1.3, y - 0.1);
    add(smax(d, abs(ax - 1.04 + 0.06 * z) - 0.07 - 0.035 * sin(k * 15), 0.05), 14);
  }
  if (n > -0.2) {
    // Side of the helmet with its hinge.
    if (v < 0) far = 0.26 - v;
    else {
      add(box(ax - 0.88, v - 0.4, n - 0.08, 0.09, 0.42, 0.24, 0.05), 1);
      add(smax(hypot(ax - 0.92, v - 0.62) - 0.11, abs(n - 0.3) - 0.07, 0.05), 3);
      // Visor: a keeled plate with three slits on each side.
      const p = poly(ax, v, DRAGONRIDER_VISOR), top = 0.58 - 0.34 * ax - 0.2 * max(0, v - 0.55);
      add(smax(p, max(n - top, -0.1 - n), 0.05), p > -0.065 || ax < 0.04 ? 3 : 2);
      if (n > 0) {
        const i = clamp(round((ax - 0.2) / 0.19), 0, 2), s = rect(ax - 0.2 - 0.19 * i, v - 0.72 + 0.015 * i, 0.042, 0.19 - 0.035 * i, 0.03);
        carve(max(s, top - 0.09 - n), 0.015, 4);
      }
    }
    if (n > 0) {
      if (v > 0.72) far = min(far, v - 0.46);
      else if (v < -0.48) far = min(far, -0.24 - v);
      else {
        // The face: hooded eyes, a broad nose, brows and moustache like hanks of rope.
        add(egg(x, v - 0.1, n - 0.08, 0.8, 0.4, 0.36), 6);
        melt(egg(ax - 0.44, v + 0.02, n - 0.36, 0.22, 0.12, 0.14), 0.06, 6);
        add(egg(ax - 0.31, v - 0.12, n - 0.43, 0.165, 0.1, 0.13), 7);
        paint(hypot(ax - 0.29, v - 0.13) - 0.062, 8);
        melt(limb(ax, v, n, 0.16, 0.2, 0.48, 0.48, 0.23, 0.42, 0.04, 0.035), 0.015, 6);
        melt(limb(x, v, n, 0, 0.26, 0.4, 0, 0.1, 0.53, 0.06, 0.085), 0.05, 6);
        melt(egg(ax - 0.1, v - 0.08, n - 0.5, 0.07, 0.06, 0.07), 0.03, 6);
        add(tube(ax, v, n, DRAGONRIDER_BROW) - 0.014 * sin(ax * 34 + v * 26), 5);
        add(tube(ax, v, n, DRAGONRIDER_LIP) - 0.01 * sin(v * 60 + ax * 20), 5);
        // Chin guard above the dragon's head.
        add(tube(ax, v, n, DRAGONRIDER_GUARD), 3);
      }
      // The dragon: heavy brow, small eyes, a broad lumpy snout, then the lower jaw with its tusks.
      if (v > 0.1) far = min(far, v + 0.12);
      else {
        add(egg(x, v + 0.42, n - 0.38, 0.64, 0.27, 0.34), 10);
        melt(limb(ax, v, n, 0.08, -0.31, 0.66, 0.42, -0.26, 0.54, 0.07, 0.07), 0.04, 10);
        add(ball(ax - 0.35, v + 0.38, n - 0.61, 0.07), 7);
        paint(hypot(ax - 0.34, v + 0.38) - 0.03, 8);
        melt(egg(x, v + 0.48, n - 0.68, 0.42, 0.16, 0.28), 0.05, 10);
        add(egg(ax - 0.19, v + 0.43, n - 0.86, 0.17, 0.12, 0.14), 10);
        melt(egg(ax - 0.31, v + 0.55, n - 0.74, 0.16, 0.12, 0.18), 0.04, 10);
        carve(limb(ax, v, n, 0.14, -0.39, 1.0, 0.21, -0.43, 0.98, 0.034, 0.024), 0.02, 4);
        carve(egg(x, v + 0.66, n - 0.84, 0.48, 0.05, 0.3), 0.02, 4);
        add(egg(x, v + 0.86, n - 0.44, 0.84, 0.27, 0.48), 11);
        melt(egg(x, v + 0.77, n - 0.8, 0.58, 0.12, 0.2), 0.05, 11);
        add(limb(ax, v, n, 0.5, -0.77, 0.82, 0.53, -0.51, 0.84, 0.09, 0.035), 12);
      }
      // Fists, four fingers each, holding the reins.
      if (v > 0.32) far = min(far, v - 0.1);
      else {
        add(limb(ax, v, n, 1.0, -0.1, 0.14, 0.78, -0.26, 0.42, 0.18, 0.18), 9);
        { const i = clamp(round((ax - 0.78) / 0.12 + 1.5), 0, 3), c = 0.78 + 0.12 * (i - 1.5); add(tube(ax, v, n, [c, -0.16, 0.6 - 0.04 * i, 0.07, c - 0.02, -0.32, 0.7 - 0.06 * i, 0.072, c - 0.03, -0.44, 0.58 - 0.05 * i, 0.062]), 9); }
        add(tube(ax, v, n, DRAGONRIDER_REIN), 13);
      }
    }
  }
  return min(dist(), far);
}, { step: 0.6, defaults: { slit: '#1b1a1f', pupil: '#17151a', tusk: '#efe9da' } });

// --- Artkey: Cosmo Killer -----------------------------------------------------------------------------------
// A cat lost in virtual reality: the glass takes up half the key, with ears over it, a muzzle under it, a ruff
// of fur and two paws folded on the boots.

const COSMO_EAR = [0.14, 0.6, 0.5, 1.12, 0.68, 1.15, 0.96, 0.6], COSMO_EARIN = [0.46, 0.6, 0.58, 0.96, 0.65, 0.97, 0.76, 0.6];

model('ac5e4737', 'Artkey', 'Cosmo Killer', 'body strap pad rim lens fur inner ruff muzzle nose paw cuff boot', { strap: 'body', pad: 'strap', rim: 'lens', inner: 'strap', ruff: 'fur', muzzle: 'fur', paw: 'fur', cuff: 'pad', boot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.2, 0.08, 0.2), 0);
  if (n > -0.35) {
    // Head strap over the top, a pad at each side.
    add(box(x, v - 0.96, n - 0.0, 0.42, 0.12, 0.24, 0.09), 1);
    add(box(ax - 0.99, v - 0.34, n - 0.08, 0.1, 0.42, 0.26, 0.08), 2);
    // Ears, dark inside, furred at the edge.
    const e = poly(ax, v, COSMO_EAR) - 0.02;
    if (e < 0.4) {
      add(smax(e, abs(n - 0.12) - 0.2, 0.1), 5);
      carve(max(poly(ax, v, COSMO_EARIN), 0.2 - n), 0.03, 6);
    }
  }
  if (n > 0) {
    add(egg(x, v - 0.2, n - 0.06, 0.84, 0.66, 0.4), 5);
    // The ruff: long fur combed away from the muzzle, ragged along its lower edge.
    const a = atan2(x, -(v + 0.02)), r = hypot(x, v + 0.02);
    add(egg(x, v + 0.24, n - 0.24, 0.92, 0.52, 0.44) + 0.024 * sin(a * 21 + 2 * sin(r * 9)) * smooth(0.25, 0.6, r), 7);
    // Boots and sleeves, half hidden by the paws.
    add(smax(box(ax - 0.56, v + 0.97, n - 0.12, 0.46, 0.13, 0.26, 0.05), (0.16 - ax) * 0.7 - (v + 0.98) * 0.7, 0.04), 12);
    add(box(every(ax - 0.52, 6, 0.16), v + 0.8, n - 0.16, 0.068, 0.09, 0.3, 0.03), 11);
    // Paws, folded in towards the middle.
    const f = 0.01 * sin((ax * 0.7 + v) * 40);
    add(limb(ax, v, n, 0.88, -0.5, 0.2, 0.68, -0.68, 0.36, 0.17, 0.18) + f, 10);
    melt(egg(ax - 0.57, v + 0.74, n - 0.44, 0.24, 0.17, 0.2), 0.08, 10);
    if (material() === 10 && dist() < 0.05) for (const c of [0.46, 0.6]) swell(-0.03 * smooth(0.03, 0, abs(ax - c + 0.3 * (v + 0.72))) * smooth(-0.74, -0.82, v));
    // Muzzle: two soft pads and a chin under a small nose.
    add(egg(ax - 0.19, v + 0.25, n - 0.62, 0.28, 0.23, 0.26), 8);
    melt(egg(x, v + 0.06, n - 0.64, 0.2, 0.18, 0.24), 0.08, 8);
    melt(egg(x, v + 0.5, n - 0.5, 0.2, 0.1, 0.18), 0.05, 8);
    // The glass, a thick bent block with a clear edge.
    const t = n - 0.46 + 0.24 * x * x + 0.1 * (v - 0.36) ** 2, d = smax(rect(x, v - 0.4 + 0.09 * x * x, 0.9 - 0.05 * (v - 0.36), 0.38, 0.16), 0.2 - hypot(x, v + 0.13), 0.05);
    add(smax(d, abs(t) - 0.26, 0.1), d > -0.055 ? 3 : 4);
    add(limb(x, v, n, 0, -0.18, 0.86, 0, -0.34, 0.8, 0.02), 6);
    add(smax(poly(ax, v, [0, -0.19, 0.05, -0.15, 0.16, -0.02, 0.1, 0.05, -0.05, 0.05]) - 0.02, abs(n - 0.82) - 0.1, 0.06), 9);
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#3a3438' } });

// --- Artkey: Bearlot ----------------------------------------------------------------------------------------
// A chubby bear at the controls: leather flying helmet, big bent goggles, fat cheeks, both paws on the yoke.

const BEARLOT_ARC = [0, -0.18, 0.7, 0.09, 0.19, -0.22, 0.7, 0.09, 0.35, -0.36, 0.67, 0.08];

model('90a8fc1f', 'Artkey', 'Bearlot', 'body leather frame lens face ear nose yoke hole', { leather: 'body', ear: 'face', yoke: 'frame', nose: 'yoke' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.34, 1.14, 0.1, 0.28), 0);
  if (dist() < 0.06) swell(0.022 * sin(18 * (x + y) + 5 * sin(z * 9)) * sin(z * 13 + 3 * sin(x * 7 - y * 7)));
  if (n > -0.4) {
    // Ears poke out through the helmet.
    add(egg(ax - 0.74, v - 0.76, n - 0.04, 0.25, 0.25, 0.2), 5);
    carve(egg(ax - 0.76, v - 0.76, n - 0.28, 0.14, 0.15, 0.16), 0.04, 5);
    // Helmet, seamed down the middle, with a flap over each cheek.
    add(egg(x, v - 0.4, n - 0.06, 0.88, 0.62, 0.42), 1);
    if (dist() < 0.05 && v > 0.55) swell(0.03 * smooth(0.035, 0, abs(ax - 0.075)) - 0.03 * smooth(0.03, 0, ax));
  }
  if (n > -0.05) {
    // Cheeks and muzzle, one soft mass.
    add(egg(x, v + 0.14, n - 0.18, 0.88, 0.46, 0.4), 4);
    melt(egg(ax - 0.26, v + 0.12, n - 0.38, 0.32, 0.2, 0.22), 0.1, 4);
    const f = smax(poly(ax, v, [0.74, 0.34, 0.98, 0.3, 1.0, -0.12, 0.88, -0.3, 0.78, -0.14]) - 0.03, abs(n - 0.18 + 0.2 * (ax - 0.8)) - 0.16, 0.06);
    add(f, 1);
    carve(max(poly(ax, v, [0.84, -0.06, 0.94, -0.06, 0.89, -0.2]), 0.2 - n), 0.02, 8);
    // Jacket collar at the foot.
    add(egg((ax - 0.24) * 0.9 + (v + 0.9) * 0.3, (v + 0.9) * 0.9 - (ax - 0.24) * 0.3, n - 0.3, 0.3, 0.13, 0.2), 1);
    // Arms like bolsters, fingers closed round the yoke.
    add(limb(ax, v, n, 0.82, -0.44, 0.22, 0.46, -0.54, 0.46, 0.27, 0.2), 4);
    melt(egg(ax - 0.36, v + 0.48, n - 0.57, 0.15, 0.17, 0.14), 0.05, 4);
    if (dist() < 0.05 && ax < 0.42) swell(-0.03 * smooth(0.03, 0, abs(every(v + 0.45, 3, 0.1) ) - 0.02) * smooth(0.42, 0.3, ax) * 0.6);
    // The yoke: a bound grip, two spokes and a hub.
    add(tube(ax, v, n, BEARLOT_ARC) + 0.008 * sin(atan2(x, v + 0.5) * 24), 7);
    add(limb(ax, v, n, 0.21, -0.26, 0.7, 0.07, -0.68, 0.72, 0.062, 0.07), 7);
    add(smax(hypot(x, v + 0.7) - 0.135, abs(n - 0.66) - 0.13, 0.05), 7);
    carve(smax(hypot(x, v + 0.7) - 0.055, 0.7 - n, 0.02), 0.02, 8);
    add(egg(x, v - 0.03, n - 0.62, 0.12, 0.1, 0.11), 6);
    // Goggles: a bent band of glass in a thick frame, buckled at each end.
    const g = rect(x, v - 0.45 + 0.32 * x * x, 0.75, 0.3 + 0.05 * ax, 0.27) * 0.9, t = n - 0.5 + 0.22 * x * x;
    add(smax(g, abs(t + 0.12) - 0.18, 0.05), 2);
    add(hypot(g + 0.03, t - 0.02) - 0.07, 2);
    if (g < 0) add(smax(g + 0.05, t - 0.03 - 0.06 * smooth(0, -0.25, g), 0.03), 3);
    add(box(ax - 0.84, v - 0.2, n - 0.3, 0.12, 0.05, 0.08, 0.03), 2);
    add(box(ax - 0.84, v - 0.2, n - 0.3, 0.035, 0.11, 0.1, 0.03), 2);
  }
  return dist();
}, { step: 0.6, defaults: { hole: '#1d1a1c' } });

// --- Artkey: Neuphik ----------------------------------------------------------------------------------------
// A toad of a creature, worn out: three hooded eyes, a pushed-up nose, a few big teeth, a gum like a caterpillar
// and a tongue lolling onto a warty belly.

const neuphikWarts = (x, v, k) => { v += 0.05 * sin(x * 7); const p = x * k + 0.5 * (round(v * k) & 1), i = round(p), j = round(v * k); return hypot(p - i, v * k - j) + 0.3 * abs(sin(i * 3.1 + j * 1.7)); };
const NEUPHIK_TEETH = [[-0.68, 0.13, 0.1, 0.16], [0.08, 0.14, 0.105, 0.13], [0.31, 0.18, 0.115, 0.15], [0.54, 0.13, 0.105, 0.13]];
const NEUPHIK_SPOTS = [[0.02, -0.3, 0.06], [0.22, -0.42, 0.075], [0.36, -0.3, 0.06], [-0.08, -0.48, 0.055], [0.4, -0.5, 0.05], [0.12, -0.24, 0.045]];
const NEUPHIK_LIDS = [[-0.46, 0.64, 0.42, 0.34, 0.2, 0.3], [0.48, 0.66, 0.42, 0.34, -0.12, 0.3], [0, 0.98, 0.26, 0.19, 0, 0.2]];
const NEUPHIK_GUM = [-0.8, -0.04, 0.4, 0.075, -0.6, -0.09, 0.52, 0.085, 0.0, -0.1, 0.62, 0.095, 0.64, -0.07, 0.48, 0.095];
const NEUPHIK_TONGUE = [-0.24, 0.12, 0.62, 0.18, -0.31, -0.08, 0.74, 0.24, -0.31, -0.32, 0.7, 0.28];
const NEUPHIK_ARM = [0.9, 0.34, 0.02, 0.18, 1.0, -0.06, 0.08, 0.18, 0.92, -0.5, 0.18, 0.16];

model('b43a6d0d', 'Artkey', 'Neuphik', 'body lid eye pupil nose tooth tongue gum belly arm bump spot', { lid: 'body', nose: 'lid', tongue: 'body', gum: 'body', belly: 'body', arm: 'body', bump: 'belly', spot: 'belly', eye: 'lid', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.4, 1.2, 0.14, 0.34), hypot(x * 0.76, y * 0.76, z * 0.4) - 0.98, 0.2), 0);
  // Parts far from this point are left out; far says how close the nearest of them may be.
  let far = max(n - 1.05, ax - 1.18, abs(v) - 1.2);
  if (far > 0.3) return min(dist(), far);
  far = 9;
  if (n > -0.35 && ax > 0.55) {
    // Ears, and arms hugging the sides.
    add(egg((ax - 0.98) * 0.94 + (v - 0.55) * 0.34, (v - 0.55) * 0.94 - (ax - 0.98) * 0.34, n - 0.08, 0.09, 0.26, 0.13), 0);
    const f = tube(ax, v, n, NEUPHIK_ARM);
    add(f < 0.06 ? f - 0.03 * smooth(0.45, 0.1, neuphikWarts(ax + n, v, 7)) : f, 9);
  }
  if (n > -0.1) {
    // The belly takes up the lower half.
    const b = smax(egg(x, v + 0.44, n - 0.14, 1.12, 0.8, 0.46), box(x, v + 0.44, n, 0.93, 0.64, 0.8, 0.34), 0.12);
    add(b < 0.06 ? b - 0.024 * smooth(0.5, 0.15, neuphikWarts(x, v, 8.5)) : b, 8);
    if (n > 0) {
      // Dark of the mouth, upper lip, then the three eyes under wrinkled lids.
      carve(egg(x - 0.02, v - 0.04, n - 0.62, 0.74, 0.15, 0.2), 0.04, 3);
      melt(egg(x, v - 0.36, n - 0.3, 0.76, 0.16, 0.28), 0.06, 0);
      if (v < -0.05) far = 0.16 - v;
      else for (const [cx, cv, a, b1, tilt, m] of NEUPHIK_LIDS) {
        const p = (x - cx) + (v - cv) * tilt * 0.6, q = (v - cv) - (x - cx) * tilt, d = egg(p, q, n - m, a, b1, 0.36);
        if (d > 0.2) { add(d - 0.06, 1); continue; }
        const low = -b1 * 0.42;
        add(d + 0.012 * sin(q * 48 + 6 * p * p), 1);
        // The eye shows as a slit between the lids.
        const slit = disc(p, q - low, a * 0.78, a * 0.24);
        carve(max(slit, 0.2 - n), 0.03, 2);
        add(max(egg(p, q, n - m, a * 0.97, b1 * 0.97, 0.335), slit + 0.01), 2);
        paint(max(disc(p + 0.02, q - low, a * 0.24, a * 0.3), slit), 3);
        // Heavy bag below.
        melt(tube(p, q, n, [-a * 0.7, low - 0.02, m + 0.2, 0.035, 0, low - a * 0.28, m + 0.33, 0.045, a * 0.7, low - 0.02, m + 0.2, 0.035]), 0.03, 1);
      }
      // Nose: a snout with two holes.
      if (v > 0.08 && v < 0.95) {
        melt(limb(x, v, n, 0, 0.62, 0.46, 0, 0.45, 0.64, 0.13, 0.14), 0.05, 4);
        melt(egg(ax - 0.12, v - 0.4, n - 0.6, 0.08, 0.075, 0.08), 0.03, 4);
        carve(egg(ax - 0.055, v - 0.44, n - 0.78, 0.034, 0.05, 0.07), 0.02, 3);
      }
      // Lower lip: a ribbed gum, broken by the tongue.
      if (v > 0.6) far = min(far, v - 0.36);
      else {
        add(tube(x, v, n, NEUPHIK_GUM) + 0.016 * sin(x * 64), 7);
        for (const [a, b1, w, h] of NEUPHIK_TEETH) add(box(x - a, v - b1 + 0.03, n - 0.62 + 0.2 * a * a, w, h, 0.1, 0.085), 5);
        add(tube(x, v, n, NEUPHIK_TONGUE) + 0.01 * sin(x * 22) * sin(v * 20), 6);
        // Belly button, a coiled bump.
        add(smax(hypot(x - 0.2, v + 0.66) - 0.15, abs(n - 0.54) - 0.1, 0.08) - 0.015 * sin(hypot(x - 0.2, v + 0.66) * 60), 10);
        if (material() === 8 && dist() < 0.05) for (const [a, b1, w] of NEUPHIK_SPOTS) paint(hypot(x - a, v - b1) - w, 11);
      }
    }
  }
  return min(dist(), far);
}, { step: 0.5, defaults: { pupil: '#17151a' } });

// --- Artkey: Ursa -------------------------------------------------------------------------------------------
// A round bear behind one big domed glass, headphones over the ears, hugging a piece of honeycomb.

const ursaComb = (p, q) => { const a = q / 0.105, j = round(a), b = p / 0.12 + 0.5 * (j & 1), i = round(b); return hypot((b - i) * 0.12, (a - j) * 0.105); };

model('f7c0e0f9', 'Artkey', 'Ursa', 'body band cup pad tuft ear lens patch muzzle nose claw comb', { band: 'body', cup: 'band', pad: 'ear', tuft: 'body', ear: 'body', patch: 'body', muzzle: 'body', claw: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.4, 1.2, 0.1, 0.3), hypot(x * 0.88, y * 0.88, z * 0.5) - 1, 0.2), 0);
  if (n > -0.45) {
    // Ears behind the band, the tuft of hair in front of it.
    add(egg(ax - 0.69, v - 0.69, n + 0.02, 0.24, 0.24, 0.18), 5);
    carve(egg(ax - 0.71, v - 0.71, n - 0.2, 0.13, 0.13, 0.12), 0.03, 5);
    // Headphones: a flat band over the head and a round cup at each side.
    const r = hypot(x / 0.98, (v - 0.02) / 0.93);
    add(smax(smax(abs(r - 1) * 0.94 - 0.055, abs(n - 0.06) - 0.2, 0.05), -v + 0.05, 0.05), 1);
    const c = hypot(v - 0.08, n - 0.02);
    add(smax(c - 0.3, abs(ax - 1.0) - 0.1, 0.06), 2);
    add(smax(c - 0.19, abs(ax - 1.06) - 0.08, 0.04), 3);
    add(tube(x, v, n, [-0.17, 0.9, 0.22, 0.13, 0.05, 0.96, 0.26, 0.15, 0.2, 0.9, 0.22, 0.12]) + 0.015 * sin(x * 26 + v * 20), 4);
  }
  if (n > -0.05) {
    // Head and cheeks, the muzzle with its nose.
    add(egg(x, v - 0.12, n - 0.1, 0.9, 0.72, 0.42), 0);
    add(egg(ax - 0.52, v + 0.2, n - 0.32, 0.34, 0.27, 0.32) + 0.008 * sin(atan2(ax - 0.3, v + 0.2) * 22), 0);
    paint(egg(ax - 0.58, v + 0.2, n - 0.52, 0.23, 0.17, 0.4), 7);
    add(egg(x, v + 0.3, n - 0.5, 0.34, 0.31, 0.32), 8);
    add(egg(x, v + 0.18, n - 0.78, 0.2, 0.14, 0.13), 9);
    add(limb(ax, v, n, 0, -0.42, 0.79, 0.1, -0.45, 0.74, 0.016, 0.012), 9);
    // Arms and feet, then the honeycomb held between the paws.
    add(limb(ax, v, n, 0.84, -0.34, 0.12, 0.7, -0.72, 0.28, 0.26, 0.26) + 0.01 * sin((ax + v) * 40), 0);
    add(egg(ax - 0.58, v + 1.02, n - 0.32, 0.26, 0.16, 0.24), 0);
    const p = (x + 0.05) * 0.96 - (v + 0.76) * 0.28, q = (v + 0.76) * 0.96 + (x + 0.05) * 0.28;
    add(smax(rect(p, q, 0.44, 0.23, 0.06), abs(n - 0.44) - 0.2, 0.06), 11);
    if (dist() < 0.06 && material() === 11) swell(-0.05 * smooth(0.05, 0.025, ursaComb(p, q)));
    // One paw over the top corner, the other under the bottom one.
    add(limb(x, v, n, -0.78, -0.58, 0.36, -0.5, -0.52, 0.6, 0.17, 0.15), 0);
    add(limb(x, v, n, 0.74, -0.7, 0.36, 0.46, -0.84, 0.58, 0.17, 0.15), 0);
    { const k = clamp(round((x + 0.44) / 0.105 - 0.5) + 0.5, -1.5, 1.5); add(limb(x + 0.44 - k * 0.105, v, n, 0, -0.56, 0.72, 0, -0.68, 0.66, 0.05, 0.035), 10); }
    { const k = clamp(round((x - 0.4) / 0.1 - 0.5) + 0.5, -1.5, 1.5); add(limb(x - 0.4 - k * 0.1, v, n, 0, -0.84, 0.7, -0.02, -0.94, 0.62, 0.05, 0.035), 10); }
    // The glass: a dome cut off straight above the muzzle.
    const g = smax(disc(x, v + 0.06, 0.86, 0.87), -v - 0.02 - 0.06 * x * x, 0.1);
    add(smax(g, n - 0.62 + 0.3 * x * x + 0.22 * (v - 0.3) ** 2, 0.14), 6);
  }
  return dist();
}, { step: 0.55, defaults: { nose: '#2a2628' } });

// --- Artkey: Feather'born -----------------------------------------------------------------------------------
// A square nest of twisted rope with three eggs in it, blossom tucked round the outside, and a bird sitting in
// the back corner with its beak over the eggs.

const featherbornRope = (q, a, z, h, R, r, wave, m) => {
  const near = hypot(q - R, z - h) * 0.95 - r;
  if (near > 0.2) { add(near - 0.07, m); return; }
  const e = hypot((q - R) * 0.95, z - h - wave * sin(a * 3 + h * 23)) - r;
  add(e > 0.1 ? e - 0.02 : e + 0.013 * sin(a * 9 + 6 * atan2(z - h, q - R) + 40 * h), m);
};
let featherbornFar = 9;
/** Five petals round a berry, on a side of the nest. p along it, q up it, o out of it. */
const featherbornBloom = (p, q, o, r) => {
  const a = atan2(p, q), k = a - 1.2566 * round(a / 1.2566), R = hypot(p, q);
  if (R > r * 3 || abs(o) > r * 2) { featherbornFar = min(featherbornFar, max(R - r * 1.8, abs(o) - r * 0.6)); return; }
  add(egg(R * cos(k) - r * 0.95, R * sin(k), o, r * 0.72, r * 0.48, r * 0.42), 9);
  add(ball(p, q, o - r * 0.12, r * 0.45), 10);
};

model('b30bbca', 'Artkey', 'Feather’born', 'body coil rim inner bird breast beak eye egg bloom berry', { coil: 'body', rim: 'coil', inner: 'body', breast: 'bird', berry: 'bloom', egg: 'bird' }, (x, y, z) => {
  featherbornFar = 9;
  begin();
  add(cap(x, y, z, 0.86, 0.2, 0, 0.8), 0);
  if (z > 0.55) carve(smax(square(x, y) - 0.66, 0.72 - z, 0.1), 0.06, 3);
  const q = square(x, y);
  if (q > 0.4 && z < 1.4) {
    const a = atan2(y, x);
    featherbornRope(q, a, z, 0.12, 0.94, 0.15, 0.01, 0); featherbornRope(q, a, z, 0.33, 0.93, 0.15, 0.03, 0);
    featherbornRope(q, a, z, 0.54, 0.9, 0.16, 0.05, 1); featherbornRope(q, a, z, 0.74, 0.87, 0.16, 0.04, 1);
    featherbornRope(q, a, z, 0.9, 0.85, 0.14, 0.05, 2); featherbornRope(q, a, z, 0.98, 0.73, 0.13, 0.05, 2);
  }
  // Blossom on the front, on the right side and just inside the rim.
  if (y < -0.6) featherbornBloom(x + 0.12, z - 0.5 - 0.3 * (y + 1.05), -y - 1.07, 0.21);
  if (x > 0.6) featherbornBloom(y + 0.1, z - 0.6, x - 1.06, 0.2);
  if (z > 0.7) {
    featherbornBloom(x - 0.06, y + 0.52, z - 1.02, 0.14); featherbornBloom(y - 0.42, x - 0.62, z - 1.1, 0.16);
    // Three eggs.
    add(min(egg(x + 0.22, y + 0.18, z - 1.0, 0.25, 0.24, 0.26), egg(x - 0.28, y + 0.12, z - 1.0, 0.24, 0.24, 0.26), egg(x - 0.12, y - 0.3, z - 1.06, 0.25, 0.25, 0.27)), 8);
    // The bird: a plump body on the rim, a round head turned to the right.
    const away = max(x - 0.05, -0.02 - y, 0.6 - z);
    if (away > 0.2) featherbornFar = min(featherbornFar, away);
    else {
      const X = x + 0.62, Y = y - 0.56;
      add(egg(X * 0.94 + (z - 1.05) * 0.3, Y, (z - 1.05) * 0.94 - X * 0.3, 0.38, 0.34, 0.36), 4);
      add(ball(x + 0.52, y - 0.48, z - 1.48, 0.265), 4);
      melt(egg(x + 0.42, y - 0.42, z - 1.16, 0.26, 0.28, 0.24), 0.08, 5);
      if (dist() < 0.05 && (material() === 4 || material() === 5)) swell(0.012 * sin(z * 34 + 3 * sin(x * 22 + y * 14)) * smooth(1.45, 1.2, z));
      add(limb(x, y, z, -0.36, 0.34, 1.46, -0.1, 0.2, 1.39, 0.12, 0.035), 6);
      add(ball(x + 0.36, y - 0.25, z - 1.57, 0.065), 7);
    }
  }
  return min(dist(), featherbornFar);
}, { step: 0.5, defaults: { eye: '#17151a' } });

// --- Artkey: Screamson --------------------------------------------------------------------------------------
// A square little fellow with a rucksack, arms hanging straight down, a big round face and two strips of tape
// crossed over the mouth.

const SCREAMSON_STRAP = [0.38, 1.0, 0.2, 0.1, 0.52, 0.8, 0.34, 0.1, 0.74, 0.4, 0.32, 0.08, 0.78, -0.1, 0.34, 0.075, 0.64, -0.46, 0.4, 0.09];

model('1200f8b3', 'Artkey', 'Screamson', 'body pack strap button face hair eye shine tape arm hand trousers foot', { pack: 'body', strap: 'body', button: 'strap', hair: 'face', arm: 'body', hand: 'arm', trousers: 'body', foot: 'trousers' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The rucksack is the back of the key; he sits in front of it.
  add(wedge(x, y, z, 0.88, 0.16, 1.26, -0.08, 0.12), 1);
  if (n < -0.3) return dist();
  {
    const d = smax(box(x, v - 0.02, n - 0.04, 0.8, 0.94, 0.36, 0.2), 0.16 - hypot(x, v + 1.0), 0.06);
    add(d, v < -0.62 ? (v < -0.86 && ax > 0.2 ? 12 : 11) : 0);
  }
  // Arms: a round shoulder, a straight sleeve, a boxy hand.
  add(limb(ax, v, n, 0.92, 0.56, 0.0, 0.97, 0.0, 0.16, 0.2, 0.18), 9);
  add(box(ax - 0.98, v + 0.34, n - 0.2, 0.17, 0.44, 0.18, 0.09), v < -0.5 ? 10 : 9);
  if (n > 0) {
    add(tube(ax, v, n, SCREAMSON_STRAP), v > 0.62 ? 2 : 0);
    if (v < -0.1) { add(smax(hypot(ax - 0.64, v + 0.5) - 0.12, abs(n - 0.44) - 0.08, 0.05), 0); add(smax(hypot(ax - 0.64, v + 0.5) - 0.06, abs(n - 0.5) - 0.05, 0.03), 3); }
    // The face, a smooth egg set into the hood, with a fringe cut in points.
    const w = v - 0.1, f = egg(x, w, n - 0.28, 0.7 + 0.06 * w, 0.7, 0.4);
    add(f, 4);
    const edge = 0.36 - 0.3 * x * x - 0.13 * abs(((x * 4.6 + 0.3 * sin(x * 7)) % 1 + 1) % 1 - 0.5);
    if (w > 0.1) { add(max(f - 0.018, edge - w), 5); }
    // Eyes: tall ovals with a glint.
    raise(disc(ax - 0.19, v - 0.16, 0.075, 0.115), 0.015, 6, 0.02);
    paint(max(disc(ax - 0.19 + (x > 0 ? 0.02 : -0.02), v - 0.2, 0.026, 0.036), 0.5 - n), 7);
    // Tape: one strip up to the right, the other laid across it.
    const p = v + 0.16, t = n - 0.68 + 0.4 * x * x + 0.25 * p * p;
    add(smax(rect(x * 0.927 + p * 0.375, p * 0.927 - x * 0.375, 0.5, 0.09, 0.02), abs(t) - 0.05, 0.03), 8);
    add(smax(rect(x * 0.927 - p * 0.375, p * 0.927 + x * 0.375, 0.48, 0.09, 0.02), abs(t - 0.09) - 0.08, 0.03), 8);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1d1b20', shine: '#f4f2f0' } });

// --- Artkey: Gift Caps --------------------------------------------------------------------------------------
// A square parcel with a floppy bow: two full loops standing up at the back, ribbon ends over both sides, a paper
// tag on a string.

let giftCapFar = 9;
/** A loop or a loose end lying from (0, 0) along angle a: narrow at the knot, creased, plump by depth. */
const giftCapBow = (x, y, h, a, long, wide, rise, plump, m) => {
  const u = x * cos(a) + y * sin(a), w = y * cos(a) - x * sin(a), t = clamp(u / long);
  const gap = max(-0.1 - u, u - long - 0.05, abs(w) - wide - 0.1, h - 0.5, -0.12 - h);
  if (gap > 0.15) { giftCapFar = min(giftCapFar, gap); return; }
  const half = 0.06 + wide * smooth(0, 0.85, t), g = h - 0.1 - rise * t;
  const d = smax(max(-u, u - long + 0.7 * wide * (w / half) ** 2 * (plump > 0.1 ? 1 : 0.2)), hypot(w / half, g / plump) * min(half, plump) - min(half, plump), 0.06);
  add(d * 0.8 + 0.016 * sin((w / half) * 9 + 1.5) * smooth(1, 0.5, t), m);
};

model('bd772248', 'Artkey', 'Gift Caps', 'body ribbon tag', { tag: 'body' }, (x, y, z) => {
  giftCapFar = 9;
  begin();
  add(cap(x, y, z, 0.88, 0.07, 0.01, 1.1), 0);
  // Folded paper on the sides: a flap that comes down to a point, creases running in from the corners.
  if (dist() < 0.06 && z < 1.0) {
    const s = abs(y) > abs(x) ? x : y, e = line(abs(s), z, 0.9, 0.95, 0.0, 0.34, 0), c = line(abs(s), z, 0.95, 0.1, 0.42, 0.62, 0);
    swell(0.035 * smooth(-0.02, 0.05, (z - 0.34) - 0.68 * abs(s)) - 0.04 * smooth(0.06, 0, min(e, c)));
  }
  if (z > 0.6) {
    const X = x - 0.02, Y = y - 0.26, h = z - 1.09;
    // Ends first, then the loops over them, then the knot.
    giftCapBow(X, Y, h, 3.3, 1.0, 0.13, -0.06, 0.09, 1); giftCapBow(X, Y, h, 3.72, 0.86, 0.15, -0.04, 0.1, 1);
    giftCapBow(X, Y, h, -0.1, 0.98, 0.12, -0.06, 0.09, 1); giftCapBow(X, Y, h, -0.5, 0.74, 0.13, -0.04, 0.1, 1);
    giftCapBow(X, Y, h, 2.2, 0.86, 0.23, 0.3, 0.16, 1); giftCapBow(X, Y, h, 0.86, 0.86, 0.23, 0.3, 0.16, 1);
    add(egg(X, Y, h - 0.14, 0.13, 0.17, 0.16) + 0.014 * sin(X * 50), 1);
    // The tag and its string.
    add(tube(X, Y, h, [0.06, -0.14, 0.08, 0.035, 0.2, -0.28, 0.05, 0.035, 0.3, -0.42, 0.06, 0.035]), 2);
    const p = (X - 0.42) * 0.86 - (Y + 0.55) * 0.5, q = (Y + 0.55) * 0.86 + (X - 0.42) * 0.5;
    const t = smax(poly(p, q, [-0.17, -0.2, 0.17, -0.2, 0.17, 0.08, 0, 0.24, -0.17, 0.08]) - 0.02, abs(h - 0.02) - 0.07, 0.03);
    add(smax(t, 0.045 - hypot(p, q - 0.08), 0.02), 2);
  }
  // Ribbon running down over both sides.
  if (abs(x) > 0.7 && z > 0.72) add(smax(dist() - 0.05, abs(y - 0.24 + (x > 0 ? 0.08 : 0.02)) - 0.12, 0.03) + 0.01 * sin(y * 50), 1);
  return min(dist(), giftCapFar);
}, { step: 0.6 });
