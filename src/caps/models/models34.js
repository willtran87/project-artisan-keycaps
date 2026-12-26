// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands, bowTie, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models33.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- PhangKey: Fukubo Glaring ----------------------------------------------------------------------------
// A horned owl that is the whole key: brows run down from the ear tufts and meet in the beak, over two round eyes.

const fukuboMarks = [[0, -0.6, 0.055, 0.16], [0.27, -0.5, 0.035, 0.1]];

model('430b6917', 'PhangKey', 'Fukubo Glaring', 'body brow beak eye pupil rim cheek mask mark', { brow: 'body', beak: 'brow', rim: 'body', cheek: 'brow', mask: 'body', mark: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.93, 0.2, 1.34, 0.46, 0.16), v - 0.86 - 0.12 * ax, 0.12), 0);
  // Ear tufts on the corners.
  melt(tube(ax, v, n, [0.66, 0.52, 0.3, 0.24, 0.82, 0.84, 0.3, 0.13, 0.93, 1.08, 0.26, 0.03]), 0.12, 1);
  if (dist() > 0.35) return dist() - 0.15;
  if (n > -0.05) {
    const lid = v - 0.06 - 0.44 * ax, ex = ax - 0.46, ev = v - 0.06, er = hypot(ex, ev);
    paint(max(-lid, -v + 0.1), 1);
    paint(max(disc(ax - 0.34, v - 0.04, 0.48, 0.34), lid), 7);
    if (v > -0.45 && v < 0.5) {
      // Eyes: a ring, a ball, and a big pupil.
      carve(egg(ex, ev, n - 0.6, 0.31, 0.3, 0.2), 0.05, 7);
      melt(hypot(er - 0.255, n - 0.45) - 0.05, 0.03, 5);
      add(egg(ex, ev, n - 0.4, 0.245, 0.245, 0.2), 3);
      paint(max(hypot(ex + 0.02, ev - 0.01) - 0.145, 0.3 - n), 4);
    }
    if (v > -0.1) {
      // Brows, hung over the top of the eyes, and the ridges that run up to the tufts.
      melt(tube(ax, v, n, [0.03, 0.2, 0.6, 0.12, 0.3, 0.3, 0.6, 0.1, 0.62, 0.45, 0.52, 0.1, 0.88, 0.66, 0.34, 0.07]), 0.05, 1);
      melt(tube(ax, v, n, [0.06, 0.42, 0.56, 0.1, 0.4, 0.6, 0.48, 0.07, 0.86, 0.96, 0.34, 0.05]), 0.06, 1);
      melt(egg(x, v - 0.62, n - 0.46, 0.17, 0.26, 0.13), 0.08, 1);
    }
    // The beak carries on from between them.
    melt(tube(x, v, n, [0, 0.3, 0.64, 0.11, 0, 0.02, 0.7, 0.1, 0, -0.3, 0.6, 0.03]), 0.05, 2);
    // Tufts under the eyes, turned up at the ends.
    melt(tube(ax, v, n, [0.34, -0.24, 0.46, 0.035, 0.6, -0.27, 0.46, 0.075, 0.84, -0.12, 0.36, 0.07, 0.95, 0.06, 0.28, 0.02]), 0.04, 6);
    if (v < -0.3) for (const [a, b, w, h] of fukuboMarks) paint(max(disc(ax - a, v - b, w, h), 0.1 - n), 8);
  }
  if (dist() < 0.06) {
    const m = material();
    if (m === 0 || m === 8 || m === 7) {
      // Downy feathers: short uneven strokes that hang down and spread outwards.
      const s = n > 0.1 ? x * (1.1 - 0.25 * v) : x + y, t = n > 0.1 ? v : z * 0.9;
      swell(0.07 * (noise(s * 9, t * 5.5 + 0.9 * abs(sin(s * 7)), 1, 4) - 0.5) * (m === 7 ? 0.5 : 1));
    } else if (m === 1) swell(0.013 * sin(atan2(v + 0.4, ax) * 34));
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8c020' } });

// --- Slime Scholar: GARBL3 (3.0) -------------------------------------------------------------------------------
// A round-shouldered key with a dished mouth on top, two ball eyes on the back edge and pock marks down the sides.

// A key whose top leans towards the typist by t.
const garbleBlock = (x, y, z, top, soft, h, t, k) => smax(cap(x, y, z, top, soft, 0, h + 0.4), (z - h) * cos(t) - y * sin(t), k);

const garblePits = [-0.5, 0.78, 0.091, -0.28, 0.86, 0.072, -0.02, 0.74, 0.104, 0.22, 0.88, 0.078, 0.4, 0.7, 0.098, -0.4, 0.56, 0.072, -0.14, 0.52, 0.091, 0.14, 0.6, 0.065, 0.52, 0.46, 0.078, -0.58, 0.34, 0.065, 0.3, 0.38, 0.065, 0.02, 0.34, 0.065];

model('496dfab7', 'Slime Scholar', 'GARBL3 (3.0)', 'body eye mouth lip pit pupil', { mouth: 'body', lip: 'body', pit: 'body', pupil: 'eye' }, (x, y, z) => {
  const c = 0.953, s = 0.302, q = y * c + (z - 1.02) * s, n = (z - 1.02) * c - y * s, a = x + 0.06, b = q - 0.08;
  begin();
  add(garbleBlock(x, y, z, 0.76, 0.34, 1.02, 0.307, 0.3), 0);
  if (dist() > 0.6) return dist() - 0.1;
  // Pock marks on both sides.
  if (abs(x) > 0.6 && dist() < 0.15) for (let i = 0; i < 36; i += 3) carve(ball(abs(x) - 1.02 + 0.25 * garblePits[i + 1], x > 0 ? y - garblePits[i] : y + garblePits[i] * 0.9, z - garblePits[i + 1], garblePits[i + 2]), 0.02, 4);
  if (n > -0.4) {
    const r = hypot(a, b);
    melt(hypot(r - 0.45, n + 0.02) - 0.07, 0.1, 3);
    carve(egg(a, b, n - 0.1, 0.42, 0.42, 0.34), 0.05, 2);
    paint(max(r - 0.56, -n - 0.1, 0.4 - r), 3);
    add(ball(x + 0.42, q - 0.6, n - 0.1, 0.21), 1);
    add(ball(x - 0.22, q - 0.68, n - 0.14, 0.27), 1);
    paint(ball(x + 0.46, q - 0.45, n - 0.24, 0.13), 5);
    paint(ball(x - 0.17, q - 0.49, n - 0.32, 0.16), 5);
  }
  return dist();
}, { step: 0.75 });

// --- Slime Scholar: GARBLE v2.5 --------------------------------------------------------------------------------
// The mouth takes up the whole top; two equal ball eyes sit on the back corners.

model('8cd6821c', 'Slime Scholar', 'GARBLE v2.5', 'body eye mouth lip pit eyeb', { mouth: 'body', lip: 'body', pit: 'body', eyeb: 'eye' }, (x, y, z) => {
  const c = 0.969, s = 0.247, q = y * c + (z - 0.98) * s, n = (z - 0.98) * c - y * s, b = q - 0.02, r = hypot(x, b);
  begin();
  add(garbleBlock(x, y, z, 0.8, 0.12, 0.98, 0.25, 0.14), 0);
  if (dist() > 0.6) return dist() - 0.1;
  if (abs(x) > 0.6 && dist() < 0.15) for (let i = 0; i < 36; i += 3) carve(ball(abs(x) - 1.02 + 0.2 * garblePits[i + 1], x > 0 ? y - garblePits[i] : y + garblePits[i] * 0.9, z - garblePits[i + 1], garblePits[i + 2] * 0.9), 0.02, 4);
  if (n > -0.45) {
    melt(hypot(r - 0.62, n + 0.02) - 0.07, 0.08, 3);
    carve(egg(x, b, n - 0.1, 0.58, 0.58, 0.4), 0.05, 2);
    paint(max(r - 0.72, -n - 0.12, 0.555 - r), 3);
    add(ball(x + 0.46, q - 0.7, n - 0.14, 0.22), 1);
    add(ball(x - 0.46, q - 0.7, n - 0.14, 0.22), 5);
  }
  return dist();
}, { step: 0.75 });

// --- Slime Scholar: Garble v1-2/ Prototypes ----------------------------------------------------------------------
// The first Garbles: eyes sunk in under heavy lids, the left one bigger, over a howling oval mouth with a fat lip.

model('1d06a51f', 'Slime Scholar', 'Garble v1-2/ Prototypes', 'body eye mouth lip pit', { mouth: 'body', lip: 'body', pit: 'body' }, (x, y, z) => {
  const c = 0.921, s = 0.389, q = y * c + (z - 0.98) * s, n = (z - 0.98) * c - y * s, b = q + 0.23;
  begin();
  add(garbleBlock(x, y, z, 0.84, 0.2, 0.98, 0.4, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.1;
  if (abs(x) > 0.6 && dist() < 0.15) for (let i = 0; i < 36; i += 3) carve(ball(abs(x) - 1.02 + 0.16 * garblePits[i + 1], x > 0 ? y - garblePits[i] : y + garblePits[i] * 0.9, z - garblePits[i + 1], garblePits[i + 2] * 0.8), 0.02, 4);
  if (n > -0.5) {
    const m = disc(x - 0.02, b, 0.61, 0.46);
    // Brow and lids.
    melt(egg(x + 0.02, q - 0.52, n + 0.02, 0.68, 0.3, 0.16), 0.12, 3);
    melt(hypot(m, n) - 0.13, 0.12, 3);
    carve(egg(x - 0.02, b, n - 0.12, 0.59, 0.44, 0.52), 0.06, 2);
    carve(egg(x + 0.32, q - 0.5, n - 0.2, 0.27, 0.22, 0.16), 0.05, 3);
    carve(egg(x - 0.3, q - 0.52, n - 0.2, 0.22, 0.17, 0.16), 0.05, 3);
    add(ball(x + 0.32, q - 0.49, n - 0.05, 0.225), 1);
    add(ball(x - 0.3, q - 0.51, n - 0.07, 0.175), 1);
    melt(tube(x, q, n, [-0.6, 0.62, 0.1, 0.05, -0.32, 0.75, 0.2, 0.06, 0, 0.64, 0.2, 0.06, 0.28, 0.73, 0.2, 0.055, 0.54, 0.6, 0.1, 0.05]), 0.05, 3);
  }
  return dist();
}, { step: 0.7 });

// --- Deathcaps: Necromancer -----------------------------------------------------------------------------------------
// A bearded old head lying on a low pyramid, split down the forehead: one half alive, the other gone to the bone.

model('aa0ee181', 'Deathcaps', 'Necromancer', 'body face beard socket lip', { face: 'body', beard: 'face', socket: 'face', lip: 'face' }, (x, y, z) => {
  const c = 0.854, s = 0.52, q = y + 0.02, w = z - 1.02, v = q * c + w * s, n = w * c - q * s;
  begin();
  add(cap(x, y, z, 0.56, 0.08, 0, 0.98), 0);
  const e = egg(x, v - 0.04, n - 0.02, 0.8 - 0.06 * v, 1.02, 0.56);
  if (e > 0.42) { add(e - 0.15, 1); return dist(); }
  add(smax(e, -n - 0.3, 0.1), 1);
  if (n > -0.1) {
    // Jaw and beard on the living side, a bare cheekbone on the other.
    melt(egg(x + 0.32, v + 0.5, n - 0.24, 0.44, 0.48, 0.36), 0.12, 2);
    melt(egg(x - 0.4, v + 0.06, n - 0.42, 0.26, 0.17, 0.18), 0.1, 1);
    melt(egg(x + 0.42, v + 0.04, n - 0.42, 0.24, 0.16, 0.17), 0.1, 1);
    if (v > -0.05) {
      // The skull steps down where it is split.
      melt(egg(x - 0.28, v - 0.62, n - 0.16, 0.5, 0.42, 0.4), 0.16, 1);
      melt(egg(x + 0.32, v - 0.58, n - 0.13, 0.48, 0.4, 0.38), 0.16, 1);
      carve(limb(x, v, n, -0.02, 1.06, 0.3, 0.0, 0.42, 0.66, 0.035, 0.02), 0.04, 3);
      // Eyes: one looking out from under its brow, one empty.
      carve(egg(x + 0.32, v - 0.26, n - 0.68, 0.23, 0.14, 0.2), 0.05, 1);
      add(egg(x + 0.32, v - 0.25, n - 0.5, 0.15, 0.1, 0.1), 1);
      melt(tube(x, v, n, [-0.62, 0.3, 0.42, 0.06, -0.36, 0.42, 0.58, 0.08, -0.1, 0.36, 0.62, 0.06]), 0.07, 1);
      carve(egg(x - 0.34, v - 0.28, n - 0.66, 0.22, 0.17, 0.3), 0.05, 3);
      melt(tube(x, v, n, [0.08, 0.4, 0.6, 0.05, 0.34, 0.5, 0.52, 0.06, 0.6, 0.36, 0.4, 0.06]), 0.09, 1);
    }
    // Half a nose.
    melt(tube(x, v, n, [-0.02, 0.36, 0.6, 0.07, -0.03, 0.1, 0.72, 0.09, -0.05, -0.06, 0.76, 0.12]), 0.05, 1);
    carve(egg(x - 0.09, v - 0.02, n - 0.72, 0.08, 0.14, 0.2), 0.02, 3);
    if (v < 0.15) {
      // Mouth, dragged up to the right, with a moustache over one end and a thick bare lip under the other.
      carve(tube(x, v, n, [-0.2, -0.36, 0.66, 0.1, 0.12, -0.42, 0.7, 0.12, 0.5, -0.24, 0.52, 0.09]), 0.03, 3);
      melt(tube(x, v, n, [-0.5, -0.36, 0.5, 0.1, -0.26, -0.2, 0.64, 0.12, 0, -0.2, 0.68, 0.08]), 0.05, 2);
      melt(tube(x, v, n, [0.04, -0.24, 0.68, 0.07, 0.18, -0.25, 0.66, 0.08]), 0.03, 4);
      melt(tube(x, v, n, [-0.02, -0.6, 0.6, 0.1, 0.28, -0.6, 0.58, 0.12, 0.54, -0.42, 0.46, 0.1, 0.64, -0.18, 0.34, 0.07]), 0.04, 4);
      if (dist() < 0.05 && material() === 2) swell(0.05 * (noise(x * 13 - v * 3, v * 5 + x * 2, n * 5, 7) - 0.5) + 0.014 * sin(x * 44 + 7 * noise(x * 3, v * 5, 1, 9)));
    }
  }
  return dist();
}, { step: 0.65 });

// --- Deathcaps: Koshka ------------------------------------------------------------------------------------------------
// A stern cat in a knitted hat, pulled down to its brows, with a stitched label on the band.

model('5486960d', 'Deathcaps', 'Koshka', 'body hat tag cross eye pupil nose muzzle ear', { muzzle: 'body', ear: 'body', cross: 'hat', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const block = smax(wedge(x, y, z, 0.86, 0.28, 1.3, 0.42, 0.24), v - 1.0, 0.2);
  add(block, 0);
  if (block > 0.5) return block - 0.2;
  if (n > 0 && v < 0.62) {
    // A broad face, a wide nose bridge and two fat pads.
    melt(egg(x, v + 0.18, n - 0.26, 0.8, 0.66, 0.3), 0.12, 0);
    carve(egg(ax - 0.42, v - 0.06, n - 0.66, 0.22, 0.15, 0.2), 0.08, 0);
    melt(limb(x, v, n, 0, 0.26, 0.4, 0, -0.26, 0.62, 0.19, 0.19), 0.12, 0);
    melt(egg(ax - 0.24, v + 0.48, n - 0.58, 0.31, 0.24, 0.23), 0.06, 7);
    melt(egg(x, v + 0.74, n - 0.48, 0.24, 0.14, 0.17), 0.05, 7);
    melt(tube(ax, v, n, [0.14, 0.16, 0.57, 0.045, 0.42, 0.235, 0.56, 0.055, 0.68, 0.22, 0.42, 0.04]), 0.06, 0);
    add(egg(ax - 0.42, v - 0.045 - 0.1 * (ax - 0.42), n - 0.49, 0.17, 0.13, 0.11), 4);
    paint(max(hypot(ax - 0.41, v - 0.045) - 0.06, 0.4 - n), 5);
    // Nose, the line under it and the corners of the mouth.
    carve(tube(ax, v, n, [0, -0.36, 0.84, 0.022, 0.01, -0.56, 0.8, 0.022, 0.2, -0.65, 0.72, 0.022, 0.38, -0.62, 0.6, 0.015]), 0.03, 7);
    add(smax(poly(ax, v, [-0.1, -0.2, 0.15, -0.22, 0.13, -0.3, 0.05, -0.36, 0.04, -0.46, -0.1, -0.46]) - 0.02, abs(n - 0.78) - 0.08, 0.05), 6);
  }
  // Fur, combed back and down from the nose.
  if (dist() < 0.05 && material() === 0) swell(0.012 * sin(atan2(v + 0.1, x) * 44 + 11 * noise(x * 5, v * 5, n * 5, 4)) * smooth(0.5, 0.85, hypot(x, v + 0.2)) * smooth(-1.1, -0.5, v) + 0.03 * (noise(x * 10, v * 6, n * 8, 6) - 0.5));
  // Ears poke out behind the hat.
  melt(limb(ax, y, z, 0.84, 0.42, 0.86, 1.08, 0.3, 1.22, 0.26, 0.06), 0.05, 8);
  carve(egg(ax - 1.06, y - 0.16, z - 1.06, 0.1, 0.12, 0.14), 0.03, 8);
  // The hat: a shell over the top, back and sides.
  const edge = v - 0.36 + 0.3 * x * x, h = smax(block - 0.09, -edge, 0.07);
  if (h < 0.08) {
    const s = ax > 0.8 && n < 0.3 ? n : x + 0.11, p = abs(s / 0.27 - round(s / 0.27)) * 2;
    add(h + 0.02 - 0.05 * (1 - p ** 4) * (0.62 + 0.38 * sin((v - 0.13 * p) * 36)), 1);
  } else add(h, 1);
  if (n > 0) {
    const tx = x + 0.44, tv = v - 0.66;
    raise(rect(tx, tv, 0.13, 0.22, 0.03), 0.08, 2);
    paint(max(min(rect(tx, tv, 0.032, 0.15), rect(tx, tv + 0.05, 0.085, 0.032)), 0.2 - n), 3);
  }
  return dist();
}, { step: 0.65 });

// --- Deathcaps: Oculon v2 ---------------------------------------------------------------------------------------------
// A smaller eye than the first one, high up in a taller key: bags hang under it, and the skin is dragged round the corner.

model('2470d75', 'Deathcaps', 'Oculon v2', 'body eye iris pupil', { eye: 'body', iris: 'eye', pupil: 'iris' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, a = x + 0.04, b = v - 0.32;
  begin();
  add(wedge(x, y, z, 0.84, 0.26, 1.3, 0.42, 0.24), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (dist() < 0.12) {
    // Rings below the eye, slanting strokes further down and round the sides.
    const r = hypot(a * 0.82, b + 0.02), side = x + 0.35 * max(0, -n);
    const rings = sin(r * 22 - 1.4), drag = sin((v + 0.5 * n - 0.46 * side - 0.2 * side * side) * 23 + 5 * noise(x * 2.5, y * 2.5, z * 2.5, 4));
    const t = smooth(0.62, 0.86, r + 0.12 * a), up = smooth(0.0, 0.3, b);
    swell(0.045 * lerp(rings * (1 - 0.7 * up), drag * (1 - 0.6 * up), t) * smooth(0, 0.2, z) - 0.02);
  }
  if (n > 0) {
    const lid = max(hypot(a, b + 0.34) - 0.53, hypot(a, b - 0.3) - 0.49);
    // Bag below, hood above, folded over at the outer corner.
    melt(tube(a, b, n, [-0.44, -0.02, 0.42, 0.05, -0.26, -0.22, 0.46, 0.07, 0.04, -0.29, 0.47, 0.08, 0.32, -0.2, 0.45, 0.06, 0.48, -0.02, 0.4, 0.04]), 0.06, 0);
    melt(tube(a, b, n, [-0.5, 0.02, 0.42, 0.06, -0.26, 0.24, 0.5, 0.09, 0.06, 0.31, 0.5, 0.1, 0.34, 0.18, 0.48, 0.08, 0.54, -0.08, 0.4, 0.05]), 0.05, 0);
    melt(tube(a, b, n, [-0.6, 0.26, 0.38, 0.04, -0.2, 0.48, 0.42, 0.07, 0.3, 0.44, 0.42, 0.07, 0.6, 0.2, 0.36, 0.04]), 0.08, 0);
    carve(max(lid, 0.3 - n), 0.04, 1);
    add(smax(egg(a, b, n - 0.2, 0.46, 0.34, 0.24), lid - 0.01, 0.02), 1);
    paint(max(hypot(a + 0.02, b - 0.03) - 0.165, 0.25 - n), 2);
    paint(max(hypot(a + 0.02, b - 0.03) - 0.07, 0.25 - n), 3);
  }
  return dist();
}, { step: 0.6 });

// --- Destroyer Caps: Fisherman's Friend ----------------------------------------------------------------------------------
// A pop-eyed face squeezed out through a hood, mouth wide open and a fat tongue hanging down the front.

model('a7e08605', 'Destroyer Caps', 'Fisherman\'s Friend', 'body face eye lip mouth tongue groove eyeb', { face: 'body', eye: 'face', eyeb: 'eye', lip: 'face', mouth: 'face', tongue: 'face', groove: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.36, 1.34, 0.48, 0.3), hypot(x * 0.96, max(v, 0) * 1.02) - 0.98, 0.16), 0);
  if (dist() > 0.5) return dist() - 0.25;
  if (n > 0) {
    // The hood's edge, a trench inside it, then the face.
    const w = max(v - 0.02, 0) * 0.92 + min(v + 0.4, 0) * 0.7, u = hypot(x, w);
    melt(max(hypot(u - 0.83, n - 0.42) - 0.09, -v - 0.8), 0.1, 0);
    carve(max(hypot(u - 0.7, n - 0.56) - 0.11, -v - 0.78), 0.05, 6);
    melt(egg(x, v + 0.04, n - 0.26, 0.66, 0.88, 0.44), 0.03, 1);
    // Mouth: a deep hole under an arched lip.
    melt(tube(ax, v, n, [0, 0.34, 0.72, 0.13, 0.24, 0.27, 0.7, 0.13, 0.44, 0.04, 0.62, 0.11, 0.48, -0.26, 0.52, 0.08]), 0.08, 3);
    carve(egg(x, v - 0.04, n - 0.72, 0.36, 0.23, 0.38), 0.04, 4);
    // Tongue: broad and round at the end, with a shallow dent down the middle.
    melt(smax(smin(egg(x, v + 0.44, n - 0.44, 0.34, 0.4, 0.38), box(x, v + 0.24, n - 0.5, 0.27, 0.26, 0.24, 0.16), 0.1), -n + 0.1, 0.05), 0.02, 5);
    carve(tube(x, v, n, [0, -0.1, 0.8, 0.03, 0, -0.4, 0.88, 0.035, 0, -0.62, 0.84, 0.02]), 0.09, 5);
    // Ball eyes.
    add(ball(x + 0.44, v - 0.56, n - 0.6, 0.215), 2);
    add(ball(x - 0.44, v - 0.56, n - 0.6, 0.215), 7);
  }
  return dist();
}, { step: 0.65 });

// --- Destroyer Caps: Elo Havel ----------------------------------------------------------------------------------------------
// Hollow eyes and a howling mouth, all rimmed in one thick band, the tongue out, and a second snout below on the front.

model('4a216557', 'Destroyer Caps', 'Elo Havel', 'body face socket mouth tongue snout hole', { face: 'body', socket: 'body', mouth: 'socket', tongue: 'face', snout: 'face', hole: 'socket' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.34, 0.44, 0.2), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (dist() < 0.1 && n < 0.35) swell(0.06 * (noise(x * 3, y * 3, z * 3, 8) - 0.5));
  if (n > 0) {
    const bow = v - 0.02 + 0.45 * x * x, m = disc(x, bow, 0.58, 0.31);
    // One mask: forehead, cheeks, lips.
    melt(smax(rect(x, v - 0.34, 0.78, 0.6, 0.3), n - 0.52, 0.12), 0.06, 1);
    melt(limb(ax, v, n, 0.06, 0.92, 0.46, 0.08, 0.56, 0.56, 0.08, 0.08), 0.05, 1);
    // Eyes.
    const ex = ax - 0.41, ev = v - 0.6, er = disc(ex, ev, 0.22, 0.25);
    melt(hypot(er, n - 0.52) - 0.075, 0.06, 1);
    carve(egg(ex, ev, n - 0.6, 0.22, 0.25, 0.26), 0.04, 2);
    melt(hypot(hypot(ex + 0.02, ev + 0.02) - 0.1, n - 0.4) - 0.04, 0.03, 2);
    carve(ball(ex + 0.02, ev + 0.02, n - 0.42, 0.07), 0.02, 6);
    // Mouth.
    melt(hypot(m, n - 0.54) - 0.105, 0.05, 1);
    carve(egg(x, bow, n - 0.6, 0.55, 0.28, 0.46), 0.05, 3);
    melt(limb(x, v, n, 0, 0.12, 0.24, 0, 0.0, 0.34, 0.09, 0.06), 0.03, 3);
    const lick = n - 0.44 - 0.2 * smooth(0.02, -0.24, v) + 0.12 * smooth(-0.34, -0.56, v);
    melt(smax(rect(x, v + 0.25, 0.25 - 0.07 * smooth(-0.2, 0.1, v), 0.33, 0.19), abs(lick) - 0.12, 0.13), 0.02, 4);
    carve(max(abs(x) - 0.012, abs(v + 0.22) - 0.22, 0.02 - lick), 0.07, 4);
  }
  // The snout under the chin.
  if (y < -0.4) {
    const p = z - 0.35;
    melt(egg(x, p, y + 0.9, 0.64, 0.27, 0.19), 0.05, 5);
    carve(egg(ax - 0.23, p, y + 1.09, 0.17, 0.12, 0.15), 0.03, 6);
  }
  return dist();
}, { step: 0.65 });

// --- Destroyer Caps: Yarp ------------------------------------------------------------------------------------------------------
// One huge eye set in a ring, and one snaggle tooth in a turned-down mouth.

model('40fd6e6e', 'Destroyer Caps', 'Yarp', 'body eye rim mouth tooth', { rim: 'body', mouth: 'body', tooth: 'mouth' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, r = hypot(x, v - 0.3);
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.4, 1.32, 0.44, 0.28), hypot(x * 0.82, max(v, 0) * 0.86) - 0.94, 0.24), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (n > -0.3) {
    // Mouth: an arch cut back under a swollen lip.
    const m = disc(x, v + 1.12, 0.8, 0.52);
    melt(max(hypot(m, n - 0.3) - 0.13, -v - 1.0), 0.1, 0);
    carve(smax(m, 0.1 - n, 0.03), 0.04, 3);
    add(tube(x, v, n, [-0.4, -0.7, 0.28, 0.12, -0.4, -0.82, 0.32, 0.1, -0.43, -1.0, 0.3, 0.045]), 4);
    // Eye.
    melt(hypot(r - 0.62, n - 0.42) - 0.075, 0.05, 2);
    carve(max(r - 0.6, 0.38 - n), 0.02, 2);
    add(egg(x, v - 0.3, n - 0.3, 0.57, 0.57, 0.24), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Hunger Work Studio: Hunger v2 “Sphynx” ------------------------------------------------------------------
// A hairless cat's head thrown right back: staring eyes low on the front, the nose above them, and the upper lip
// with its teeth standing up like a wall. Behind it the whole back half is mouth: a ridged palate, clumps of big teeth
// in the corners of the lower jaw and a rough tongue that lolls out over the back edge.

/** Lower teeth, right half: root, tip, thickness at both ends. */
const SPHYNX_TEETH = [[0.77, 0.4, 0.7, 0.7, 0.38, 0.99, 0.09, 0.065], [0.78, 0.62, 0.74, 0.67, 0.58, 1.15, 0.13, 0.085], [0.67, 0.83, 0.74, 0.58, 0.77, 1.15, 0.13, 0.09], [0.46, 0.89, 0.68, 0.43, 0.84, 0.99, 0.1, 0.07]];

model('951292a6', 'Hunger Work Studio', 'Hunger v2 “Sphynx”', 'body eye tooth tongue mouth jaw face', { jaw: 'body', face: 'body' }, (x, y, z) => {
  // The face is a steep plane: v runs up it from the front edge to the lip, n comes out of it.
  const ax = abs(x), v = (y + 0.95) * 0.545 + (z - 0.3) * 0.839, n = (z - 0.3) * 0.545 - (y + 0.95) * 0.839;
  begin();
  const lip = 0.02 + 0.3 * x * x, rim = 0.8 + 0.14 * smooth(0.1, 0.75, y) - 0.14 * smooth(0.55, 0.1, ax) * smooth(0.4, 0.9, y);
  const head = smax(smax(cap(x, y, z, 0.96, 0.2, 0, 1.9), n + 0.12 * x * x, 0.14), (ax - 1.0 + 0.56 * max(0, z - 0.72)) * 0.87, 0.14);
  add(smax(smax(head, z - 1.54 + 0.4 * x * x, 0.08), -smax(rim - z, lip - y, 0.24), 0.1), 0);
  if (dist() > 0.6) return dist() - 0.35;
  // The back half of the hide hangs in long curved folds.
  if (dist() < 0.05 && y > -0.1 && z < 0.95) {
    swell(0.013 * sin(z * 26 + 7 * (y - 0.3) ** 2 + 5 * noise(x * 2, y * 2, z * 2, 9)) * smooth(0.95, 0.75, z) * smooth(0.02, 0.3, z));
    if (y + 0.3 * noise(x * 4, y * 4, z * 4, 6) > 0.12 + 0.5 * z * z) paint(-1, 5);
  }
  if (z > 0.3 && y > -0.7) {
    // The hollow of the mouth, from wall to wall and up under the lip.
    carve(box(x, y - 0.44, z - 1.1, 0.8, 0.43, 0.66, 0.24), 0.05, 4);
    carve(egg(x, y - 0.14, z - 0.98, 0.64, 0.36, 0.5), 0.06, 4);
    if (material() === 4 && y < 0.2) swell(0.018 * sin((z + 0.35 * ax * ax) * 40));
    // The tongue: two broad lobes with a crease between them, up out of the throat and over the jaw.
    const t = smin(tube(ax, y, z, [0.2, 0.26, 0.5, 0.18, 0.21, 0.44, 0.98, 0.2, 0.22, 0.74, 1.12, 0.22, 0.2, 0.98, 0.94, 0.18, 0.13, 1.02, 0.74, 0.12]), tube(x, y, z, [0, 0.26, 0.5, 0.14, 0, 0.46, 0.94, 0.15, 0, 0.76, 1.09, 0.16, 0, 0.99, 0.9, 0.14, 0, 1.03, 0.68, 0.1]), 0.05);
    add(t - (t < 0.06 ? 0.04 * noise(x * 19, y * 19, z * 19, 5) - 0.016 : 0), 3);
    // Small blunt teeth along the lip, big ones in the corners of the jaw.
    const u = every(x, 8, 0.15), c = x - u, k = 0.03 * sin(c * 23) + 0.05 * smooth(0.4, 0.5, abs(c)), cy = 0.3 * c * c - 0.08, cz = 1.46 - 0.4 * c * c;
    add(limb(u, y, z, 0, cy, cz, 0, cy + 0.08, cz + 0.16 + k, 0.078, 0.048), 2);
    for (const [a, b, d, e, f, g, r, s] of SPHYNX_TEETH) add(limb(ax, y, z, a, b, d, e, f, g, r, s), 2);
  }
  if (n > -0.4 && y < 0) {
    const p = ax - 0.43, q = v - 0.5, r = hypot(p, q), w = hypot(ax, v - 1.12);
    // Cheekbones that stick out at the sides, and the bony ridge up to the nose.
    melt(egg(p, q, n + 0.05, 0.42, 0.38, 0.14), 0.12, 0);
    melt(limb(ax, v, n, 0.6, 0.78, -0.06, 0.86, 0.72, -0.12, 0.14, 0.13), 0.12, 0);
    melt(limb(x, v, n, 0, 0.55, -0.03, 0, 1.15, 0.0, 0.09, 0.12), 0.14, 0);
    if (dist() < 0.05 && material() === 0) {
      // Fine wrinkles: they run from the nose over the cheeks, and in rings round the eyes.
      const g = noise(x * 2.2, v * 2.2, 1, 3), e = smooth(0.5, 0.36, r);
      swell(0.009 * (e * sin(r * 50 + 9 * g) * smooth(0.29, 0.34, r) + (1 - e) * sin(w * 40 + 9 * g) * smooth(0.14, 0.24, w)) * (0.3 + noise(x * 3, v * 3, 4, 2)) * smooth(0.02, 0.3, z));
      if (n > -0.3 && ax < 0.84 - 0.24 * smooth(0.9, 1.3, v) && v > 0.12 && v < 1.26) paint(-1, 6);
    }
    melt(hypot(r - 0.25, n - 0.075) - 0.02, 0.04, material() === 6 ? 6 : 0);
    carve(max(r - 0.23, -0.2 - n), 0.04, material() === 6 ? 6 : 0);
    add(egg(p, q, n + 0.14, 0.215, 0.215, 0.1), 1);
    // Nose: a small knob with two slanting slits.
    melt(egg(x, v - 1.06, n - 0.09, 0.15, 0.12, 0.09), 0.05, material());
    carve(limb(ax, v, n, 0.045, 1.0, 0.2, 0.1, 1.1, 0.18, 0.035), 0.02, 4);
  }
  // Ears folded against the sides, open towards them.
  if (ax > 0.6) {
    melt(egg(ax - 0.9, y + 0.28, z - 0.5, 0.14, 0.3, 0.33), 0.08, 0);
    carve(egg((ax - 1.08), (y + 0.2) * 0.9 - (z - 0.5) * 0.3, (z - 0.5) * 0.9 + (y + 0.2) * 0.3, 0.15, 0.16, 0.23), 0.04, 5);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { tooth: '#f2ece0', mouth: '#4a1c24' } });

// --- Hunger Work Studio: Lion Keyng V2 -----------------------------------------------------------------------
// The second lion: a low round head lying on top of a plain sloping key. One broad blunt snout stands out in the
// middle, narrow eyes beside it, and rows of short pointed locks run out from the face to the hem of the mane.

model('ef8126ba', 'Hunger Work Studio', 'Lion Keyng V2', 'body base', { base: 'body' }, (x, y, z) => {
  const Y = y - 0.08, Z = z - 0.84, v = Y * 0.94 + Z * 0.34, n = Z * 0.94 - Y * 0.34, a = abs(x);
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0, 0.84), 1);
  if (z > 0.3) {
    const r = hypot(x, v - 0.1), t = atan2(v - 0.1, x);
    let d = egg(x, v, n - 0.02, 0.98, 0.95, 0.52);
    // Mane: two rows of long locks, the upper one ending in points that lie over the lower, whose own points make the hem.
    if (d < 0.16) {
      const u = 3.82 * (t + 0.12 * sin(r * 7 + 2 * sin(t * 3))), f = 2 * abs(u - round(u)), g = 1 - f, edge = r + 0.06 * sin(t * 5);
      const low = 0.07 * sqrt(f) - 0.05 - 0.4 * max(0, edge + 0.3 * g - 1.02), top = 0.08 * sqrt(g) - 1.2 * max(0, edge + 0.3 * f - 0.86);
      d -= smooth(0.42, 0.56, r) * max(low, top);
    }
    add(d * 0.9, 0);
    // Small pointed ears at the far corners.
    melt(limb(a, v, n, 0.6, 0.6, 0.16, 0.77, 0.79, 0.21, 0.17, 0.05), 0.05, 0);
    carve(egg((a - 0.71) * 0.7 + (v - 0.71) * 0.7, (v - 0.71) * 0.7 - (a - 0.71) * 0.7, n - 0.36, 0.1, 0.045, 0.1), 0.04, 0);
    if (n > 0.2) {
      // A frown: brows run down to a knot over the nose, narrow eyes under them, cheeks beside the muzzle.
      melt(egg(x, v - 0.2, n - 0.3, 0.6, 0.46, 0.26), 0.06, 0);
      melt(tube(a, v, n, [0.07, 0.44, 0.58, 0.09, 0.3, 0.5, 0.55, 0.1, 0.56, 0.44, 0.4, 0.07]), 0.07, 0);
      const p = (a - 0.42) * 0.94 + (v - 0.33) * 0.34, q = (v - 0.33) * 0.94 - (a - 0.42) * 0.34;
      carve(egg(p, q, n - 0.62, 0.17, 0.085, 0.15), 0.03, 0);
      add(egg(p + 0.02, q + 0.01, n - 0.5, 0.1, 0.055, 0.07), 0);
      // One broad blunt snout: a wide bridge, whisker pads that run together, creased towards the cheeks.
      melt(limb(x * 0.8, v, n, 0, 0.58, 0.5, 0, 0.18, 0.72, 0.12, 0.17), 0.08, 0);
      melt(box(x, v - 0.01, n - 0.54, 0.45, 0.28, 0.32, 0.18), 0.05, 0);
      if (a > 0.17 && dist() < 0.05 && abs(v) < 0.2) swell(0.016 * sin((v + 0.3 * a) * 40) * smooth(0.17, 0.26, a) * smooth(0.2, 0.12, abs(v)));
      // A wide nose pad on its front edge, wings at the sides, the groove down from its point.
      melt(smax(poly(a, v, [0, 0.27, 0.15, 0.27, 0.24, 0.19, 0.21, 0.12, 0.1, 0.09, 0, 0.03]) - 0.025, abs(n - 0.83) - 0.11, 0.07), 0.015, 0);
      carve(egg(a - 0.15, v - 0.12, n - 0.93, 0.05, 0.035, 0.07), 0.02, 0);
      carve(max(a - 0.018, abs(v + 0.08) - 0.12, 0.62 - n), 0.03, 0);
      // Mouth: a row of small teeth under the snout, over a full lower lip.
      melt(egg(x, v + 0.42, n - 0.32, 0.44, 0.24, 0.26), 0.06, 0);
      const m = v + 0.31 - 0.15 * a * a;
      carve(max(abs(m) - 0.065, a - 0.34, 0.42 - n), 0.03, 0);
      add(limb(every(x, 5, 0.115), m, n, 0, 0.07, 0.62 - 0.5 * a * a, 0, -0.01, 0.62 - 0.5 * a * a, 0.05, 0.035), 0);
      melt(tube(a, v, n, [0, -0.45, 0.6, 0.095, 0.2, -0.43, 0.56, 0.09, 0.38, -0.33, 0.44, 0.06]), 0.02, 0);
      // The crease that runs from the nose round the whole muzzle.
      carve(tube(a, v, n, [0.4, 0.3, 0.58, 0.03, 0.52, 0.12, 0.52, 0.045, 0.56, -0.14, 0.46, 0.05, 0.5, -0.4, 0.42, 0.035]), 0.06, 0);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Hunger Work Studio: Garbage Keyng (GAF x HWS) -----------------------------------------------------------
// A temple lion on a square block: heavy brows, round eyes with a third between them, a fat snout over a
// wide open mouth, a scallop and a snail in its corners, and a crown of rubbish on top.

const GARBAGE_BROW = [0.17, 0.28, 0.24, 0.2, 0.5, 0.35, 0.76, 0.48, 0.74, 0.62, 0.32, 0.64, 0.18, 0.5];

model('47594f0b', 'Hunger Work Studio', 'Garbage Keyng (GAF x HWS)', 'body mane crown eye pupil gem nose shell lip tongue tooth mouth', { mane: 'body', crown: 'body', eye: 'body', pupil: 'eye', gem: 'crown', nose: 'body', shell: 'body', lip: 'body', tongue: 'lip', tooth: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * 0.9 + (z - 0.85) * 0.435, n = (z - 0.85) * 0.9 - y * 0.435;
  begin();
  const far = box(x, y, z - 0.7, 1.12, 1.12, 0.95);
  if (far > 0.25) return far - 0.05;
  // The block, its sides covered in locks of mane.
  add(smax(cap(x, y, z, 0.9, 0.14, 0, 1.4), n - 0.06, 0.14), 1);
  if (dist() < 0.08 && n < 0.02) { const s = ax > abs(y) ? y : x; swell(0.035 * sin((s + 0.12 * sin(z * 8)) * 26) * smooth(1.2, 0.9, z)); }
  add(min(ball(every(x, 7, 0.29), y + 1.0, z - 0.09, 0.11), ball(ax - 1.0, every(y, 7, 0.29), z - 0.09, 0.11)), 1);
  if (n > -0.4 && dist() < 0.7) {
    melt(smax(rect(x, v - 0.06, 0.84, 0.82, 0.24), abs(n - 0.04) - 0.1, 0.1), 0.06, 0);
    // Ears.
    add(egg(ax - 0.86, v - 0.72, n - 0.06, 0.16, 0.16, 0.13), 0);
    carve(ball(ax - 0.87, v - 0.71, n - 0.2, 0.09), 0.03, 0);
    if (v > 0.35) {
      // Crown: a crumpled heap with a ragged edge.
      const p = x - 0.02;
      add(smax(egg(p, v - 0.9, n - 0.12, 0.42, 0.25, 0.36), 0.67 + 0.1 * abs(sin(p * 9.5)) - v, 0.04) - 0.035 * sin(p * 23) * smooth(1.1, 0.8, v), 2);
    }
    // Snout: a bridge widening into two pads.
    melt(limb(x, v, n, 0, 0.1, 0.16, 0, -0.14, 0.3, 0.2, 0.24), 0.1, 0);
    melt(egg(ax - 0.62, v + 0.12, n - 0.1, 0.26, 0.24, 0.2), 0.1, 0);
    if (v > -0.3) {
      // Eyes under the brows.
      carve(egg((ax - 0.5) * 0.95 + (v - 0.2) * 0.3, (v - 0.2) * 0.95 - (ax - 0.5) * 0.3, n - 0.24, 0.29, 0.2, 0.12), 0.04, 0);
      add(egg(ax - 0.5, v - 0.2, n - 0.14, 0.2, 0.175, 0.16), 3);
      if (n > 0.1) paint(disc(ax - 0.48, v - 0.21, 0.115), 4);
      melt(smax(poly(ax, v, GARBAGE_BROW) - 0.06, abs(n - 0.2) - 0.15, 0.16), 0.05, 0);
      melt(egg(ax - 0.27, v - 0.38, n - 0.24, 0.13, 0.1, 0.08), 0.06, 0);
      // The third eye in its triangle.
      carve(smax(poly(ax, v, [0, 0.6, 0.15, 0.32, 0, 0.3]), 0.12 - n, 0.03), 0.03, 0);
      add(egg(x, v - 0.42, n - 0.15, 0.09, 0.1, 0.09), 5);
    }
    if (v < 0.3) {
      // Mouth, lower lip, tongue.
      carve(smax(rect(x, v + 0.55, 0.64, 0.17, 0.12), -0.08 - n, 0.04), 0.04, 11);
      add(tube(ax, v, n, [0, -0.81, 0.13, 0.085, 0.5, -0.79, 0.12, 0.085, 0.73, -0.68, 0.1, 0.08, 0.77, -0.48, 0.09, 0.07]), 8);
      add(limb(x, v, n, 0, -0.56, 0.04, 0, -0.77, 0.2, 0.12, 0.13), 9);
      melt(egg(ax - 0.22, v + 0.3, n - 0.32, 0.25, 0.21, 0.23), 0.05, 0);
      if (n > 0.3) carve(max(ax - 0.02, abs(v + 0.34) - 0.16), 0.03, 0);
      add(limb(ax, v, n, 0.33, -0.46, 0.34, 0.34, -0.6, 0.32, 0.07, 0.03), 10);
      add(smax(poly(ax, v, [0, 0.02, 0.2, 0.0, 0.17, -0.09, 0.05, -0.17, 0.04, -0.26, 0, -0.26]) - 0.03, abs(n - 0.52) - 0.12, 0.07), 6);
      // Scallop on the left, snail on the right.
      const fx = x + 0.58, fv = v + 0.54, fr = hypot(fx, fv), fa = atan2(fv, fx) - 2.2, ff = abs(fa) < PI ? fa : fa + 2 * PI;
      add(smax(max(fr - 0.37 + 0.05 * ff * ff, abs(ff) * fr * 0.9 - 0.05 - fr * 0.78), abs(n - 0.25 - 0.14 * fr + 0.4 * ff * ff * fr) - 0.09, 0.05) + 0.03 * cos(ff * 11) * smooth(0.06, 0.2, fr), 7);
      const g = coil(x - 0.7, v + 0.42, n - 0.25, 0.19, 1.5, 0.08, 0.2);
      add(smin(g, egg(x - 0.7, v + 0.42, n - 0.2, 0.19, 0.19, 0.12), 0.02), 7);
      add(limb(x, v, n, 0.6, -0.56, 0.24, 0.9, -0.5, 0.2, 0.06, 0.075), 7);
    }
  }
  return max(dist(), -z);
}, { step: 0.55 });

// --- KrakenKap: Void Owl -------------------------------------------------------------------------------------
// A cross owl squeezed into a block: two sweeping horned brows that meet over the beak, round eyes glaring out
// from under them, and long loose feathers all over.

const VOIDOWL_BROW = [0, -0.1, 0.13, 0.02, 0.3, 0.24, 0.6, 0.41, 0.96, 0.64, 1.02, 0.86, 0.74, 0.86, 0.4, 0.96, 0, 1.0];

/** Loose feathers in columns, each column at its own height. Highest at the tips. */
const voidOwlPlume = (u, w) => {
  const p = u / 0.18 + 1.1 * noise(u * 2, w * 2.4, 4, 9), i = floor(p), f = p - i - 0.5, h = w / 0.5 + 0.5 * noise(i * 3.3, 1, 2, 4) + 0.43 * (i & 1), g = h - floor(h);
  return (1 - 3.2 * f * f) * (1 - 0.75 * g);
};

model('606d0eef', 'KrakenKap', 'Void Owl', 'body brow eye pupil beak', { brow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.36, 1.24, 0.42, 0.26), hypot(x * 0.8, y * 0.8, z * 0.3) - 1.06, 0.2), 0);
  if (dist() < 0.12) {
    const side = n < 0.24 && ax > 0.78, back = n < 0.2 && y > 0.4;
    const u = side ? y : x + 0.05 * sin(v * 5 + x * 3), w = side ? z * 1.1 : back ? z - y : v;
    swell(0.075 * voidOwlPlume(u + (side ? 0 : 0.14 * x * (0.2 - v)), w) - 0.02);
  }
  if (n > -0.3) {
    // Eyes, with the sockets sunk round them.
    carve(egg(ax - 0.5, v - 0.12, n - 0.6, 0.34, 0.32, 0.2), 0.05, 0);
    add(egg(ax - 0.5, v - 0.12, n - 0.4, 0.295, 0.285, 0.17), 2);
    if (n > 0.3) paint(disc(ax - 0.45, v - 0.19, 0.17), 3);
    // Brows: one shield of feathers, its corners drawn out into horns.
    const s = poly(ax, v, VOIDOWL_BROW) - 0.06, lift = 0.5 - 0.3 * smooth(0.5, 1.05, ax) - 0.22 * smooth(0.55, 1.0, v) + 0.06 * smooth(0.4, 0, v);
    const a = atan2(v + 0.5, x);
    let d = smax(s, abs(n - lift) - 0.17, 0.14);
    if (d < 0.1) d -= 0.03 * sin(a * 26 + 2 * sin(hypot(x, v) * 8)) * smooth(-0.14, 0.02, s + 0.14);
    add(d, 1);
    melt(limb(ax, v, n, 0.72, 0.72, 0.16, 1.0, 0.92, 0.04, 0.16, 0.09), 0.08, 1);
    // Beak: a smooth drop.
    add(tube(x, v, n, [0, -0.12, 0.5, 0.14, 0, -0.29, 0.61, 0.17, 0, -0.5, 0.59, 0.1]), 4);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#f2f0ec', pupil: '#1c1b1f', beak: '#3a3a40' } });

// --- KrakenKap: Kraken ---------------------------------------------------------------------------------------
// A long key, twice as deep as it is wide: the octopus's head at the far end with a siphon like a figure 8,
// and three ropy arms trailing down the length of it over broken ground.

const KRAKEN_ARM = [-0.1, 0.5, 0.56, 0.14, -0.02, 0.16, 0.6, 0.145, 0.03, -0.1, 0.6, 0.14, -0.04, -0.42, 0.58, 0.125, -0.26, -0.75, 0.55, 0.105, -0.36, -0.98, 0.51, 0.09, -0.25, -1.13, 0.48, 0.08, -0.09, -1.08, 0.52, 0.07, -0.1, -0.93, 0.55, 0.055];
const KRAKEN_SIDE = [0.34, 0.42, 0.54, 0.13, 0.4, 0.1, 0.57, 0.125, 0.38, -0.3, 0.56, 0.11, 0.3, -0.75, 0.53, 0.095, 0.32, -1.05, 0.48, 0.085, 0.47, -1.12, 0.45, 0.07];
const KRAKEN_LEFT = [-0.3, 0.46, 0.52, 0.14, -0.4, 0.14, 0.52, 0.14, -0.5, -0.24, 0.44, 0.12, -0.55, -0.62, 0.32, 0.1, -0.52, -0.9, 0.2, 0.08];
const KRAKEN_CUP = [[0.12, 0.32, 0.72], [0.16, 0.16, 0.7], [0.18, -0.06, 0.69], [0.16, -0.27, 0.67], [0.08, -0.47, 0.65], [-0.06, -0.63, 0.62], [-0.2, -0.79, 0.59], [0.53, 0.16, 0.58], [0.54, -0.06, 0.57], [0.51, -0.28, 0.56], [0.46, -0.5, 0.55], [0.42, -0.7, 0.54], [-0.23, 0.02, 0.6], [-0.3, -0.14, 0.58], [-0.36, -0.31, 0.54], [-0.41, -0.48, 0.48], [-0.44, -0.65, 0.42]];

/** An arm through a list of points, ringed like rope along its length. */
const krakenRope = (x, y, z, v) => {
  let d = 9, l = 0, s = 0;
  for (let i = 0; i < v.length - 4; i += 4) {
    const dx = v[i + 4] - v[i], dy = v[i + 5] - v[i + 1], dz = v[i + 6] - v[i + 2], px = x - v[i], py = y - v[i + 1], pz = z - v[i + 2];
    const k = dx * dx + dy * dy + dz * dz, q = sqrt(k), t = clamp((px * dx + py * dy + pz * dz) / k), a = px - dx * t, b = py - dy * t, c = pz - dz * t, e = sqrt(a * a + b * b + c * c) - lerp(v[i + 3], v[i + 7], t);
    if (e < d) { d = e; s = l + q * t; }
    l += q;
  }
  return d < 0.08 ? d + 0.016 * sin(s * 58) : d;
};

model('c012decd', 'KrakenKap', 'Kraken', 'body sucker siphon eye ground', { siphon: 'sucker', eye: 'sucker', ground: 'body' }, (x, y, z) => {
  const ax = abs(x), t = clamp(z / 0.6), far = box(x, y, z - 0.42, 0.68, 1.22, 0.54);
  if (far > 0.12) return far - 0.02;
  begin();
  add(smax(smax(rect(x, y, 0.59 - 0.07 * t, 1.16 - 0.08 * t, 0.12), z - 0.52 + 0.07 * y * y, 0.16), -z, 0.04), 4);
  if (dist() < 0.06 && z > 0.3) swell(0.05 * noise(x * 9, y * 9, z * 9, 3) - 0.03);
  // Head: a lumpy block with a brow over each eye.
  add(smax(smax(rect(x, y - 0.78, 0.55, 0.38, 0.16), z - 0.72, 0.16), -z, 0.04), 0);
  melt(egg(x + 0.08, y - 0.6, z - 0.6, 0.3, 0.24, 0.24), 0.08, 0);
  melt(limb(x, y, z, -0.42, 0.5, 0.7, -0.12, 0.34, 0.72, 0.1, 0.09), 0.08, 0);
  melt(limb(ax, y, z, 0.1, 0.92, 0.76, 0.4, 0.98, 0.7, 0.09, 0.08), 0.06, 0);
  melt(egg(ax - 0.42, y - 0.42, z - 0.5, 0.16, 0.2, 0.2), 0.06, 0);
  if (dist() < 0.05 && z > 0.5 && y > 0.5) swell(0.05 * noise(x * 8, y * 8, 1, 6) - 0.03);
  // Arms, ringed like rope.
  add(min(krakenRope(x, y, z, KRAKEN_ARM), krakenRope(x, y, z, KRAKEN_SIDE), krakenRope(x, y, z, KRAKEN_LEFT)), 0);
  if (z > 0.3) {
    const o = abs(x - 0.06) - 0.27;
    carve(egg(o, y - 0.84, z - 0.84, 0.13, 0.09, 0.1), 0.04, 0);
    add(egg(o, y - 0.84, z - 0.79, 0.1, 0.075, 0.07), 3);
    // Siphon: two rings side by side.
    const p = (x - 0.13) * 0.9 + (y - 0.54) * 0.43, q = (y - 0.54) * 0.9 - (x - 0.13) * 0.43;
    add(min(ring(p, q - 0.085, z - 0.86, 0.075, 0.045), ring(p, q + 0.085, z - 0.84, 0.075, 0.045)), 2);
    let s = 9;
    for (const c of KRAKEN_CUP) s = min(s, (x - c[0]) ** 2 + (y - c[1]) ** 2 + (z - c[2]) ** 2);
    add(sqrt(s) - 0.066, 1);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- KrakenKap: Threadward v2 --------------------------------------------------------------------------------
// The sewn-up head again, now with a button where one eye was: a heavy brow sagging over the other, a sharp
// little nose, crosses of thick thread along the mouth and staples holding the scalp together.

const THREADWARD_V2_SIDE = [[-1.0, -0.02, 0.1, -0.78, -0.36, 0.42], [-1.04, -0.36, 0.06, -0.72, -0.08, 0.44], [0.62, -0.3, 0.52, 0.72, -0.62, 0.5], [0.98, -0.2, 0.16, 0.76, -0.62, 0.48], [1.04, -0.62, 0.0, 0.98, -0.34, 0.16]];

model('b098f7f0', 'KrakenKap', 'Threadward v2', 'body jaw thread knot eye pupil button inset cross staple', { jaw: 'body', knot: 'thread', inset: 'button', cross: 'thread', staple: 'thread' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const far = box(x, y, z - 0.75, 1.14, 1.12, 0.95);
  if (far > 0.25) return far - 0.05;
  add(smax(wedge(x, y, z, 0.94, 0.36, 1.26, 0.42, 0.26), hypot(x * 0.8, y * 0.8, z * 0.3) - 1.07, 0.2), 0);
  const mouth = v + 0.27 + 0.2 * x - 0.1 * x * x;
  if (n > -0.3) {
    // The upper lip hangs over the jaw.
    melt(smax(egg(x, v - 0.06, n - 0.22, 0.92, 0.6, 0.34), -mouth, 0.08), 0.08, 0);
    melt(smax(egg(x, v + 0.56, n - 0.16, 0.86, 0.36, 0.32), mouth + 0.05, 0.08), 0.06, 1);
    if (n > 0.1) carve(max(abs(mouth + 0.03) - 0.03, 0.3 - n), 0.05, 1);
  }
  if (mouth < -0.03 && y < 0.7) paint(mouth + 0.03, 1);
  if (n > 0) {
    // Brow: one fold hangs over the eye and runs down into the nose.
    melt(limb(x, v, n, -0.74, 0.58, 0.32, -0.26, 0.34, 0.56, 0.2, 0.17), 0.08, 0);
    melt(limb(x, v, n, -0.12, 0.6, 0.44, -0.1, 0.02, 0.72, 0.12, 0.16), 0.1, 0);
    melt(egg(abs(x + 0.09) - 0.14, v + 0.03, n - 0.6, 0.1, 0.085, 0.11), 0.04, 0);
    carve(egg(x + 0.56, v - 0.18, n - 0.62, 0.24, 0.15, 0.17), 0.04, 0);
    add(egg(x + 0.56, v - 0.19, n - 0.47, 0.21, 0.155, 0.13), 4);
    paint(max(disc(x + 0.5, v - 0.21, 0.1), 0.5 - n), 5);
    carve(egg(abs(x + 0.09) - 0.09, v + 0.11, n - 0.62, 0.05, 0.05, 0.1), 0.03, 0);
    // Seam from the crown down to the nose.
    carve(max(min(abs(x + 0.02 + 0.03 * sin(v * 9)), abs(x + 0.14 + 0.02 * sin(v * 7))) - 0.012, 0.36 - v), 0.03, 0);
  }
  if (dist() < 0.06) swell(0.016 * sin(x * 24 + 5 * noise(x * 2, v * 2, 1, 4)) * noise(x * 4, v * 3, z * 3, 3));
  if (n > 0) {
    // Button with a raised rim, tied on with a cross.
    const p = x - 0.5, q = v - 0.22, r = hypot(p, q);
    add(smax(r - 0.36, abs(n - 0.46) - 0.13, 0.05), 6);
    if (r < 0.265) { carve(smax(r - 0.255, 0.53 - n, 0.02), 0.02, 7); if (material() === 6) paint(r - 0.255, 7); }
    add(min(limb(p, q, n, -0.13, 0.1, 0.57, 0.13, -0.1, 0.57, 0.065, 0.065), limb(p, q, n, -0.09, -0.13, 0.59, 0.1, 0.13, 0.59, 0.065, 0.065)), 8);
    // The middle cross.
    add(min(limb(x, v, n, -0.42, -0.06, 0.64, -0.06, -0.62, 0.6, 0.1, 0.1), limb(x, v, n, 0.12, -0.2, 0.66, -0.46, -0.52, 0.62, 0.1, 0.1)), 3);
  }
  let t = 9;
  for (const s of THREADWARD_V2_SIDE) t = min(t, limb(x, v, n, s[0], s[1], s[2], s[3], s[4], s[5], 0.1, 0.1));
  add(t, 2);
  // Staples: one over the seam, three along the right-hand edge of the crown.
  if (v > 0.4) add(min(box(x + 0.06, v - 0.84, n - 0.36, 0.16, 0.075, 0.08, 0.04), box(x - 0.5, v - 0.86, n - 0.3, 0.075, 0.1, 0.09, 0.04), box(x - 0.74, v - 0.74, n - 0.26, 0.08, 0.1, 0.09, 0.04), box(x - 0.9, v - 0.5, n - 0.18, 0.09, 0.09, 0.1, 0.04)), 9);
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#f1efec', pupil: '#1c1b1f' } });

// --- Rubrehose: Lucy -----------------------------------------------------------------------------------------
// A cartoon devil on a wide key: tall eyes run together over a crooked grin and a ball of a nose, a pair of
// curled horns, and gloved hands gripping the key from either side.

const LUCY_HORN_L = [-0.34, 0.34, 0.76, 0.13, -0.62, 0.36, 0.78, 0.135, -0.88, 0.44, 0.78, 0.125, -0.99, 0.62, 0.78, 0.105, -0.88, 0.76, 0.8, 0.08, -0.72, 0.74, 0.84, 0.05];
const LUCY_HORN_R = [0.42, 0.3, 0.76, 0.13, 0.68, 0.32, 0.78, 0.135, 0.93, 0.4, 0.78, 0.125, 1.05, 0.58, 0.78, 0.105, 0.96, 0.73, 0.8, 0.08, 0.8, 0.74, 0.84, 0.05];
const LUCY_CHIN = [-0.42, 0.02, -0.3, -0.18, -0.06, -0.27, 0.2, -0.25, 0.4, -0.12, 0.46, 0.04, 0.3, 0.12, -0.3, 0.12];
const LUCY_GRIN = [-0.3, 0.06, -0.24, -0.08, -0.06, -0.16, 0.16, -0.15, 0.34, -0.03, 0.36, 0.04, 0.2, 0.0, -0.06, -0.01];

model('5385fd72', 'Rubrehose', 'Lucy', 'body face eye horn glove mouth tongue band gloveR', { face: 'body', glove: 'body', gloveR: 'glove', horn: 'body' }, (x, y, z) => {
  const t = clamp(z / 0.62), w = y - 0.02;
  begin();
  add(smax(smax(rect(x, y, 1.19 - 0.09 * t, 0.8 - 0.1 * t, 0.1), z - 0.6, 0.1), -z, 0.04), 0);
  if (dist() > 0.8) return dist() - 0.5;
  // Pleats round the foot of the key, up and down the jumper in the middle.
  if (dist() < 0.05 && abs(x) > 0.5) swell(0.016 * sin(z * 44));
  const rib = smax(smax(abs(x - 0.02) - 0.54, abs(w) - 0.8, 0.12), z - 0.7 - 0.05 * smooth(-0.9, 0, w), 0.14);
  add(max(rib, -z) - (rib < 0.08 ? 0.026 * sin(x * 42 + 0.6 * sin(w * 6)) : 0), 0);
  if (z > 0.3) {
    const h = min(tube(x, w, z, LUCY_HORN_L), tube(x, w, z, LUCY_HORN_R));
    if (h < 0.2) add(h - 0.018 * sin(atan2(w - 0.62, abs(x) - 0.72) * 13), 3);
    // Three fingers and a thumb on each side.
    const f = w - 0.02, i = clamp(round((f + 0.24) / 0.25), -1, 1), q = f + 0.24 - i * 0.25;
    add(tube(x + 0.0, q, z, [-0.56 + 0.05 * i, 0, 0.72, 0.12, -0.8, 0, 0.78, 0.15, -1.06, 0, 0.56, 0.12, -1.08, 0, 0.3, 0.1]), 4);
    add(limb(x, w, z, -1.03, 0.26, 0.62, -1.06, 0.46, 0.72, 0.12, 0.085), 4);
    add(tube(x, q + 0.06, z, [0.58 - 0.05 * i, 0, 0.72, 0.12, 0.84, 0, 0.78, 0.15, 1.07, 0, 0.56, 0.12, 1.09, 0, 0.3, 0.1]), 8);
    add(limb(x, w, z, 1.05, 0.18, 0.62, 1.07, 0.38, 0.72, 0.12, 0.085), 8);
    add(limb(x, w, z, -0.93, 0.27, 0.86, -0.8, 0.3, 0.88, 0.085, 0.085), 7);
    // Face: two tall lobes, a chin, the nose at the left corner of the mouth.
    const u = x - 0.02;
    const e = min(rect(u + 0.18, w - 0.33, 0.205, 0.38, 0.2), rect(u - 0.205, w - 0.32, 0.205, 0.38, 0.2));
    add(smax(e, abs(z - 0.76) - 0.15, 0.1), 1);
    melt(smax(poly(u, w, LUCY_CHIN) - 0.04, abs(z - 0.76) - 0.16, 0.1), 0.05, 1);
    if (z > 0.78) {
      carve(max(poly(u, w, LUCY_GRIN) - 0.025, 0.8 - z), 0.03, 5);
      if (material() === 5) paint(disc(u + 0.02, w + 0.13, 0.19, 0.085), 6);
      // Pie-cut eyes.
      const p = u < 0.015 ? u + 0.16 : u - 0.2, r = w - (u < 0.015 ? 0.36 : 0.35);
      paint(max(disc(p, r, 0.095, 0.215), -poly(p, r, [0.0, 0.0, -0.16, 0.09, -0.16, -0.06])), 2);
    }
    add(ball(x + 0.44, w - 0.05, z - 0.88, 0.18), 1);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b1a1e', mouth: '#1f1a1e', tongue: '#e88c98', horn: '#1f1e22', band: '#2c9c94' } });

// --- Rubrehose: Wolf with a Pearl Necklace -------------------------------------------------------------------
// The girl with the pearl, as a cartoon wolf: looking back over a shoulder in a framed window, two ends of a
// headscarf hanging behind.

const PEARLWOLF_EAR = [-0.34, 0.24, -0.37, 0.52, -0.3, 0.55, -0.1, 0.38];
const PEARLWOLF_EAR_R = [0.08, 0.36, 0.33, 0.47, 0.4, 0.42, 0.3, 0.14];
const PEARLWOLF_BEAD = [[-0.21, -0.24], [-0.14, -0.31], [-0.055, -0.335], [0.03, -0.32], [0.11, -0.28], [0.18, -0.22]];

model('f76a1ea2', 'Rubrehose', 'Wolf with a Pearl Necklace', 'body back wolf mask dress pearl scarf eye ear', { wolf: 'body', ear: 'wolf' }, (x, y, z) => {
  const w = y - 0.06, t = clamp(z / 1.06);
  begin();
  add(smax(smax(rect(x, y - 0.05 * t, 1 - 0.34 * t, 1 - 0.23 * t, 0.12) * 0.96, z - 1.06, 0.08), -z, 0.04), 0);
  if (z > 0.6) {
    const f = rect(x, w, 0.54, 0.66, 0.13);
    carve(max(f, 0.83 - z), 0.05, 0);
    if (z < 0.9 && f < 0) paint(f + 0.02, 1);
    if (f < 0.1) {
      // Scarf: a knot at the back of the head, two flat ends.
      add(tube(x, w, (z - 0.94) * 1.3, [0.2, 0.34, 0.03, 0.11, 0.29, 0.1, 0.0, 0.07, 0.31, -0.42, -0.02, 0.075]), 6);
      add(tube(x, w, (z - 0.92) * 1.3, [0.28, 0.32, 0.0, 0.09, 0.4, 0.04, -0.02, 0.06, 0.43, -0.36, -0.03, 0.065]), 6);
      // Shoulder and arm.
      add(smax(egg(x + 0.02, w + 0.62, z - 0.84, 0.34, 0.42, 0.24), -w - 0.66, 0.04), 4);
      melt(tube(x, w, z, [-0.1, -0.38, 0.96, 0.12, -0.25, -0.62, 0.94, 0.11]), 0.06, 4);
      add(limb(x, w, z, 0, -0.14, 0.92, 0, -0.3, 0.92, 0.12, 0.13), 2);
      for (const b of PEARLWOLF_BEAD) add(ball(x - b[0], w - b[1], z - 1.06, 0.052), 5);
      // Head: dark cap of hair, an ear up, an ear out behind.
      add(egg(x - 0.02, w - 0.18, z - 0.96, 0.285, 0.29, 0.18), 2);
      add(smax(poly(x, w, PEARLWOLF_EAR) - 0.03, abs(z - 1.0) - 0.09, 0.05), 8);
      add(smax(poly(x, w, PEARLWOLF_EAR_R) - 0.035, abs(z - 1.03) - 0.1, 0.05), 8);
      // White face: both eyes run together, a muzzle to the left, a full cheek.
      add(egg(x + 0.125, w - 0.25, z - 1.08, 0.175, 0.185, 0.12), 3);
      melt(egg(x + 0.16, w - 0.03, z - 1.12, 0.19, 0.12, 0.12), 0.05, 3);
      melt(egg(x - 0.05, w + 0.02, z - 1.08, 0.15, 0.115, 0.12), 0.05, 3);
      add(egg(x + 0.3, w - 0.085, z - 1.2, 0.085, 0.062, 0.07), 7);
      if (z > 1.08) {
        paint(min(disc(x + 0.21, w - 0.27, 0.038, 0.098), disc(x + 0.075, w - 0.26, 0.042, 0.1)), 7);
        paint(line(x, w, -0.2, -0.045, -0.04, -0.035, 0.018), 7);
      }
    }
  }
  return dist();
}, { step: 0.8, defaults: { eye: '#17151a', mask: '#f2efec', pearl: '#ecebf0' } });

// --- Rubrehose: Loosette -------------------------------------------------------------------------------------
// A plain key with a tired cartoon face on top: heavy round lids over two tall windows with a cross in each,
// ball cheeks at the ends of a wide open grin.

const LOOSETTE_LIP = [-0.39, -0.2, -0.28, -0.29, 0, -0.35, 0.28, -0.29, 0.39, -0.2, 0.37, -0.4, 0.24, -0.55, 0, -0.63, -0.24, -0.55, -0.37, -0.4];

model('3eafce0a', 'Rubrehose', 'Loosette', 'body face cheek eye cross mouth tongue lip', { face: 'body', cheek: 'face', lip: 'cheek', tongue: 'cross' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.1;
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0, 1.06), 0);
  if (z > 0.7) {
    // Lids and the panel round the eyes.
    const e = disc(ax - 0.235, w - 0.3, 0.235, 0.32), g = rect(ax - 0.24, w - 0.06, 0.22, 0.3, 0.12);
    add(smax(min(e, g), abs(z - 1.05) - 0.12, 0.08), 1);
    melt(egg(ax - 0.235, w - 0.4, z - 1.1, 0.21, 0.19, 0.17), 0.04, 1);
    // Windows, round at the foot, straight at the top.
    const p = ax - 0.235, q = w - 0.06, hole = smax(rect(p, q, 0.145, 0.22, 0.11), q - 0.17, 0.02);
    carve(max(hole, 1.06 - z), 0.02, 3);
    if (hole < 0.02 && z < 1.12) paint(min(max(abs(p) - 0.03, abs(q + 0.01) - 0.17), max(abs(q - 0.0) - 0.03, abs(p) - 0.105)), 4);
    // Mouth: a rolled lip round a deep hole with the tongue in it.
    const l = poly(x, w, LOOSETTE_LIP);
    add(smax(l - 0.07, abs(z - 1.03) - 0.14, 0.08), 7);
    carve(max(l + 0.012, 1.0 - z), 0.03, 5);
    if (l < 0.02) add(smax(egg(ax - 0.085, w + 0.52, z - 1.03, 0.11, 0.105, 0.1), l + 0.01, 0.02), 6);
    add(ball(ax - 0.5, w + 0.24, z - 1.1, 0.185), 2);
  }
  return dist();
}, { step: 0.8, defaults: { eye: '#1b1a1e', cross: '#f0a4a0', mouth: '#1f1a1e' } });

// --- Zy.cap: Hogwig ------------------------------------------------------------------------------------------
// A stout owl in round spectacles, flying goggles pushed up on its forehead, a scarf wound round its neck
// and its wings folded down the sides of the key.

const HOGWIG_GOGGLE = [0, 0.8, 0.1, 0.78, 0.26, 0.64, 0.6, 0.62, 0.72, 0.72, 0.7, 0.96, 0.56, 1.04, 0, 1.06];

model('4a9516de', 'Zy.cap', 'Hogwig', 'body head disc brow goggle lens frame eye beak ear scarf trim', { head: 'body', disc: 'brow', brow: 'head', ear: 'brow', trim: 'body', lens: 'goggle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The key, covered in small overlapping feathers.
  add(cap(x, y, z, 0.86, 0.12, 0, 0.66), 0);
  if (dist() < 0.08 && z < 0.6) { const s = ax > abs(y) ? y : x; swell(0.09 * scales(s, z + 0.1, 0.26, 0.19) - 0.05); if (z < 0.12) paint(-1, 11); }
  const far = min(dist(), egg(x, y - 0.06, z - 0.95, 1.1, 1.02, 0.95));
  if (far > 0.4) return far - 0.1;
  // Scarf, thick and a little slack.
  const sq = (x ** 4 + y ** 4) ** 0.25;
  add(hypot(sq - 0.9, (z - 0.6 - 0.03 * sin(x * 5)) * 0.8) - 0.112, 10);
  add(egg(x, y - 0.1, z - 0.72, 0.88, 0.82, 0.44), 1);
  melt(egg(x, v - 0.2, n - 0.12, 0.84, 0.78, 0.42), 0.1, 1);
  if (dist() < 0.06 && material() === 1) swell(0.024 * sin((ax > 0.7 ? y * 1.2 : x) * 34 + 2 * sin(v * 9)) * smooth(0.6, 0.2, v));
  if (n > -0.3) {
    // The round of feathers about each eye, its edge in separate tips.
    const p = ax - 0.42, q = v - 0.16, r = hypot(p, q), a = atan2(q, p);
    const w = hypot(p, v - 0.09), e = w - 0.5 - 0.055 * abs(sin(atan2(v - 0.09, p) * 8));
    add(smax(e, abs(n - 0.5 + 0.25 * r * r) - 0.14, 0.05) - 0.014 * sin(a * 16 + 1.5), 2);
    // Brows, swept up and out from between the eyes.
    const b = tube(ax, v, n, [0, 0.36, 0.64, 0.13, 0.16, 0.56, 0.62, 0.13, 0.46, 0.62, 0.54, 0.12, 0.76, 0.46, 0.4, 0.11, 0.88, 0.2, 0.28, 0.07]);
    add(b < 0.08 ? b - 0.02 * sin(r * 46 + 1.5 * sin(ax * 14)) : b, 3);
    // Spectacles.
    add(egg(p, q, n - 0.6, 0.31, 0.31, 0.13), 7);
    add(hypot(r - 0.31, (n - 0.7) * 0.9) - 0.062, 6);
    add(limb(ax, v, n, 0, 0.24, 0.78, 0.14, 0.22, 0.74, 0.06, 0.06), 6);
    add(ball(ax - 0.78, v - 0.22, n - 0.62, 0.07), 6);
    // Beak.
    add(tube(x, v, n, [0, 0.12, 0.78, 0.11, 0, -0.02, 0.9, 0.14, 0, -0.2, 0.84, 0.06]), 8);
    // Goggles: a padded frame with a notch over the beak, one long pane.
    const g = poly(ax, v, HOGWIG_GOGGLE);
    add(smax(g - 0.07, abs(n - 0.42) - 0.16, 0.06), 4);
    if (g < 0.1) { carve(max(g + 0.045, 0.5 - n), 0.02, 5); }
    add(tube(ax, v, n, [0.72, 0.84, 0.36, 0.1, 0.9, 0.56, 0.16, 0.08, 0.96, 0.2, -0.02, 0.07]), 4);
  }
  // Ears, short and blunt.
  add(limb(ax, v, n, 0.94, 0.48, 0.14, 1.06, 0.64, 0.2, 0.15, 0.08), 9);
  return max(dist(), -z);
}, { step: 0.6, defaults: { goggle: '#3a2a28', frame: '#28262a', eye: '#f2f0ec' } });

// --- Zy.cap: Lago the Fox ------------------------------------------------------------------------------
// A fox caught out: eyes wide open, both paws up to its mouth, a pale mask that runs out to the sides in tufts of fur.

const LAGO_CLAWS = [[0.24, -0.24, 0.14, -0.2], [0.29, -0.16, 0.2, -0.07], [0.38, -0.11, 0.33, 0.0], [0.48, -0.13, 0.46, -0.02]];

model('7aa2adfb', 'Zy.cap', 'Lago the Fox', 'body mask muzzle inner ring pupil nose claw band zip foot', { mask: 'body', muzzle: 'mask', inner: 'mask', claw: 'nose', band: 'body', zip: 'body', foot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.08, 0.32, 0.24), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Ears: broad triangles with soft tips, open to the front.
  if (v > 0.5) {
    const p = (ax - 0.62) * 0.96 - (v - 0.7) * 0.28, q = (v - 0.7) * 0.96 + (ax - 0.62) * 0.28, e = smax(abs(p) * 0.86 + q * 0.5 - 0.27, -q - 0.2, 0.05) + 0.4 * max(0, q - 0.36);
    melt(smax(e, abs(n - 0.2) - 0.13, 0.12), 0.06, 0);
    carve(smax(e + 0.12, 0.26 - n, 0.05), 0.03, 3);
  }
  melt(egg(x, v - 0.36, n - 0.08, 0.84, 0.56, 0.42), 0.14, 0);
  // The mask: round the eyes, over the muzzle, and out to the flanks with a ragged upper edge.
  const tuft = 0.06 * abs(sin(v * 9 + ax * 4));
  const flank = max(0.42 - ax, v - 0.22 + 0.3 * (ax - 0.5) + tuft, -0.62 - v + 0.2 * (1 - ax));
  if (n > -0.5) paint(min(disc(ax - 0.37, v - 0.42, 0.4, 0.36), disc(x, v + 0.02, 0.44, 0.34), flank), 1);
  paint(z - 0.14 - 0.05 * sin(5 * (x + y)), 10);
  if (n > 0) {
    if (ax < 0.12 && v < -0.2) paint(abs(x - 0.02) - 0.055, 9);
    melt(egg(ax - 0.14, v - 0.03, n - 0.48, 0.23, 0.18, 0.2), 0.06, 2);
    melt(egg(x, v + 0.13, n - 0.42, 0.14, 0.08, 0.18), 0.04, 2);
    // Eyes: a white ball, a dark pupil and two spots of light.
    add(egg(ax - 0.37, v - 0.42, n - 0.42, 0.225, 0.225, 0.16), 4);
    const p = x < 0 ? x + 0.36 : x - 0.38;
    paint(max(disc(p, v - 0.41, 0.17), 0.4 - n), 5);
    paint(max(min(disc(p + 0.055, v - 0.475, 0.05), disc(p - 0.06, v - 0.35, 0.036)), 0.4 - n), 4);
    add(egg(x, v - 0.17, n - 0.68, 0.17, 0.13, 0.13), 6);
  }
  // Arms, thick as the muzzle, from the front corners up to the mouth.
  const arm = limb(ax, v, n, 0.68, -0.78, 0.2, 0.4, -0.3, 0.5, 0.27, 0.2);
  melt(arm, 0.03, 0);
  if (arm < 0.02) { const t = (ax - 0.68) * -0.5 + (v + 0.78) * 0.87; paint(abs(t - 0.28) - 0.06, 8); }
  if (n > 0.3) for (const [a, b, c, d] of LAGO_CLAWS) add(limb(ax, v, n, a, b, 0.6, c, d, 0.7, 0.052, 0.028), 7);
  return dist();
}, { step: 0.65, defaults: { ring: '#f4f3f0', pupil: '#17151a', nose: '#1d1c20' } });

// --- Zy.cap: No Internet Dino ----------------------------------------------------------------------------
// An old television playing the game a browser shows when it is offline: a pixel dinosaur, three cactuses and a flying reptile.

const DINO_PIXELS = [
  '...........########.', '..........##########', '..........##..######', '..........##..######', '..........##########', '..........##########', '..........#####.....', '..........########..',
  '#........#####......', '#......#######......', '##....##########....', '###..#########.#....', '##############......', '##############......', '.############.......', '..###########.......',
  '...#########........', '....#######.........', '.....###.##.........', '.....##...#.........', '.....#....#.........', '.....##...##........'];
const DINO_BIRD = [-0.25, 0.08, -0.13, 0.06, -0.12, 0.14, 0.0, 0.05, 0.24, 0.07, 0.24, 0.0, 0.1, -0.02, 0.02, -0.18, -0.06, -0.02, -0.16, 0.0];

const dinoRow = (x, y, k) => { const i = floor(x / k), j = floor(y / k); return j >= 0 && j < 22 && i >= 0 && i < 20 && DINO_PIXELS[21 - j][i] === '#'; };
const dinoCactus = (u, w, h) => min(line(u, w, 0, 0, 0, h, 0.026), line(u, w, 0, h * 0.42, -0.08, h * 0.42, 0.018), line(u, w, -0.08, h * 0.42, -0.08, h * 0.8, 0.018), line(u, w, 0, h * 0.3, 0.08, h * 0.3, 0.018), line(u, w, 0.08, h * 0.3, 0.08, h * 0.66, 0.018));

model('e2607280', 'Zy.cap', 'No Internet Dino', 'body frame screen dino cactus cactus2 ground bird knob dial button letter slot grille', {
  frame: 'body', cactus: 'dino', cactus2: 'cactus', ground: 'cactus', bird: 'cactus', dial: 'knob', button: 'dial', letter: 'dino', slot: 'letter', grille: 'slot',
}, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  // A squarish box whose sides bulge, with a groove round it under the lid.
  const side = rect(x * (1 + 0.05 * y * y), y * (1 + 0.05 * x * x), 0.98, 0.98, 0.34);
  add(smax(side + 0.05 * smooth(0.5, 1.0, z), max(z - 1.0, -z), 0.1), 0);
  if (dist() > 0.4) return dist();
  paint(abs(z - 0.62) - 0.038, 1);
  if (z > 0.76) {
    paint(0.8 - z, 1);
    const w = y - 0.18, s = rect(x * (1 + 0.08 * w * w), w * (1 + 0.1 * x * x), 0.76, 0.66, 0.24);
    if (s < 0.05) {
      carve(max(s, 0.9 - z), 0.02, 2);
      add(max(s + 0.01, z - 1.0 + 0.09 * (x * x + w * w)), 2);
      if (s < -0.02 && material() === 2) {
        paint(max(abs(y + 0.24) - 0.026, ax - 0.7), 6);
        for (const [a, b] of [[-0.5, -0.36], [-0.08, -0.38], [0.22, -0.34], [0.52, -0.37]]) paint(rect(x - a, y - b, 0.075, 0.024), 6);
        paint(dinoCactus(x - 0.1, y + 0.24, 0.26), 4);
        paint(dinoCactus(x - 0.34, y + 0.24, 0.36), 5);
        paint(dinoCactus(x - 0.57, y + 0.24, 0.42), 4);
        paint(poly(x - 0.36, y - 0.56, DINO_BIRD), 7);
        if (dinoRow(x + 0.67, (y + 0.31) * 0.86, 0.037)) paint(-1, 3);
      }
    }
    // Two dials with a bar across them, four buttons between.
    add(slab(disc(ax - 0.66, y + 0.68, 0.14), z, 0.9, 1.05, 0.03), 9);
    add(slab(rect((ax - 0.66) * 0.97 - (y + 0.68) * 0.24 * sign(x), (y + 0.68) * 0.97 + (ax - 0.66) * 0.24 * sign(x), 0.05, 0.13, 0.03), z, 0.9, 1.11, 0.03), 8);
    add(slab(disc(every(x, 4, 0.22), y + 0.74, 0.075), z, 0.9, 1.06, 0.04), 10);
  }
  if (z < 0.5) {
    // Front: a rod in a slot, and the maker's letters.
    if (y < -0.7) {
      const f = max(rect(x, z - 0.29, 0.76, 0.2, 0.04), -0.09 - (0.98 - ay));
      carve(max(f, ay - 1.2), 0.02, 0);
      add(max(rect(x + 0.34, z - 0.25, 0.34, 0.075, 0.05), ay - 0.97), 12);
      const u = x - 0.23, q = x - 0.55, w = z - 0.29;
      const zy = min(line(u, w, -0.1, 0.14, 0.1, 0.14, 0.028), line(u, w, 0.1, 0.14, -0.1, -0.14, 0.028), line(u, w, -0.1, -0.14, 0.1, -0.14, 0.028), line(q, w, -0.12, 0.15, 0, 0, 0.028), line(q, w, 0.12, 0.15, 0, 0, 0.028), line(q, w, 0, 0, 0, -0.15, 0.028));
      add(max(zy, ay - 1.0), 11);
    }
    // Left side: a grille of slanting bars.
    if (x < -0.7) {
      const g = rect(y - 0.1, z - 0.28, 0.4, 0.2, 0.05);
      carve(max(g, 0.9 - ax), 0.02, 13);
      const b = (z + 0.35 * y) / 0.085;
      add(max(g + 0.02, abs(b - round(b)) * 0.085 - 0.024, ax - 0.96), 13);
    }
  }
  return dist();
}, { step: 0.7, defaults: { screen: '#17151a' } });

/** Distance to a path drawn on the face, given as x, v, x, v, … */
const rngPath = (x, v, p) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], 0)); return d; };

// --- Atelier Rng: Devil Cat ---------------------------------------------------------------------------------
// A cat with a smug grin from ear to ear, a pentagram on its brow, glass eyes over heavy lids, and curly fur on every side.

/** Loose curls of fur: ridges that wander. */
const devilFur = (a, b, seed) => sin(b * 17 + 5 * noise(a * 4, b * 3, 1, seed) + 2.5 * sin(a * 9 + 3 * noise(a * 2, b * 5, 2, seed)));

const devilStar = (x, w, r) => { let d = 9; for (let i = 0; i < 5; i++) { const a = PI / 2 + (i * 4 * PI) / 5, b = a + (4 * PI) / 5; d = min(d, line(x, w, r * cos(a), r * sin(a), r * cos(b), r * sin(b), 0.017)); } return d; };

const DEVIL_BROW = [0.15, 0.12, 0.24, 0.36, 0.48, 0.44, 0.7, 0.36, 0.82, 0.16];
const DEVIL_GRIN = [0, -0.6, 0.28, -0.63, 0.52, -0.5, 0.68, -0.26, 0.7, -0.08];
const DEVIL_DOTS = [[0.26, -0.36], [0.35, -0.44], [0.38, -0.34]];

model('42bc1576', 'Atelier Rng', 'Devil Cat', 'body face line eye', { face: 'body', line: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.08, 1.24, 0.42, 0.16), 0);
  if (dist() > 0.5) return dist() - 0.2;
  if (dist() < 0.06) {
    const u = abs(x) > abs(y) ? y : x;
    if (n < 0.36 || v < -0.72) swell(0.018 * (z > 1.1 ? devilFur(x, y, 4) : devilFur(u * 1.2, z * 1.4, 7)));
  }
  if (n > -0.2) {
    melt(smax(egg(x, v - 0.08, n - 0.08, 0.86, 0.98, 0.5), -0.92 - v, 0.1), 0.06, 1);
    // Small ears on the back corners, hollow in front.
    if (v > 0.45) {
      const p = (ax - 0.68) * 0.94 - (v - 0.72) * 0.34, q = (v - 0.72) * 0.94 + (ax - 0.68) * 0.34, e = max(abs(p) * 0.86 + q * 0.5 - 0.17, -q - 0.13);
      melt(smax(e, abs(n - 0.34) - 0.16, 0.1), 0.06, 1);
      carve(smax(e + 0.075, 0.36 - n, 0.04), 0.02, 2);
    }
    // Brow: a wide arch over each eye.
    raise(rngPath(ax, v, DEVIL_BROW) - 0.045, 0.07, 1, 0.07);
    // Eyes sit deep, each on a fat lower lid.
    carve(egg(ax - 0.49, v - 0.16, n - 0.62, 0.25, 0.18, 0.22), 0.04, 2);
    add(egg(ax - 0.49, v - 0.15, n - 0.39, 0.225, 0.17, 0.16), 3);
    melt(tube(ax, v, n, [0.3, 0.06, 0.5, 0.06, 0.48, -0.03, 0.5, 0.09, 0.7, 0.04, 0.38, 0.06]), 0.03, 1);
    // A long narrow nose over a puffed-up muzzle.
    melt(limb(x, v, n, 0, 0.16, 0.54, 0, -0.18, 0.68, 0.07, 0.1), 0.05, 1);
    melt(egg(x, v + 0.24, n - 0.72, 0.15, 0.09, 0.1), 0.03, 1);
    melt(egg(ax - 0.26, v + 0.39, n - 0.5, 0.31, 0.21, 0.24), 0.05, 1);
    melt(egg(x, v + 0.68, n - 0.42, 0.3, 0.1, 0.16), 0.05, 1);
    // The grin runs up both cheeks, with a fold outside it.
    melt(tube(ax, v, n, [0.4, -0.76, 0.42, 0.08, 0.7, -0.52, 0.38, 0.1, 0.84, -0.2, 0.3, 0.1, 0.8, 0.0, 0.3, 0.07]), 0.05, 1);
    sink(rngPath(ax, v, DEVIL_GRIN) - 0.034, 0.08, 2, 0.02);
    sink(line(ax, v, 0, -0.3, 0, -0.58, 0.02), 0.06, 2, 0.02);
    for (const [a, b] of DEVIL_DOTS) sink(hypot(ax - a, v - b) - 0.03, 0.05, 2, 0.01);
    // The medal on its brow.
    if (v > 0.2 && ax < 0.4) {
      const m = disc(x, v - 0.67, 0.29);
      add(smax(m, abs(n - 0.48) - 0.12, 0.03), 1);
      carve(max(min(abs(m + 0.04) - 0.014, devilStar(x, v - 0.67, 0.225)), 0.55 - n), 0.01, 2);
    }
    if (dist() < 0.05 && v < -0.66) swell(0.02 * devilFur(x * 1.2, v * 1.4, 3) * smooth(-0.7, -0.8, v));
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1d1c20' } });

// --- Atelier Rng: Cursed Goat ----------------------------------------------------------------------------------
// A goat with ram's horns rolled right round its bulging glass eyes, a stone set in its forehead and a long wrinkled nose.

const GOAT_MOUTH = [0, -0.76, 0.2, -0.75, 0.36, -0.64];
const GOAT_HORN = [0.14, 0.84, 0.4, 0.15, 0.4, 0.9, 0.36, 0.19, 0.68, 0.78, 0.3, 0.21, 0.84, 0.46, 0.28, 0.21, 0.86, 0.1, 0.3, 0.2, 0.74, -0.2, 0.38, 0.18, 0.52, -0.32, 0.5, 0.14, 0.34, -0.2, 0.6, 0.07, 0.3, -0.04, 0.6, 0.03];

model('8a04d1d8', 'Atelier Rng', 'Cursed Goat', 'body horn face eye gem hole', { horn: 'body', face: 'body', gem: 'eye', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.1, 1.22, 0.36, 0.16), 0);
  if (dist() > 0.75) return dist() - 0.62;
  if (dist() < 0.06) { const u = abs(x) > abs(y) ? y : x; swell(0.02 * devilFur(u * 0.8, z * 1.3, 5)); }
  if (n > -0.25) {
    // Fleece in heavy waves below the jaw.
    if (v < -0.2) { const wool = egg(x, v + 0.62, n - 0.12, 0.9, 0.4, 0.38); melt(wool - (wool < 0.08 && (v < -0.5 || ax > 0.4) ? 0.024 * devilFur(x * 0.8, v * 1.5, 2) : 0), 0.08, 0); }
    melt(egg(x, v - 0.3, n - 0.14, 0.7, 0.6, 0.42), 0.1, 2);
    // Horns: from the stone, over the corner, down the side and in towards the nose.
    const horn = tube(ax, v, n, GOAT_HORN), a = atan2(v - 0.2, ax - 0.46);
    add((horn - (horn < 0.1 ? 0.02 * sin(a * 21) : 0.02)) * 0.8, 1);
    // Eyes like marbles, lids in rings around them.
    const e = hypot(ax - 0.45, v - 0.16);
    melt(hypot(e - 0.24, n - 0.52) - 0.06, 0.05, 2);
    melt(hypot(e - 0.33, n - 0.44) - 0.05, 0.04, 2);
    add(ball(ax - 0.45, v - 0.16, n - 0.56, 0.21), 3);
    // Nose: narrow between the eyes, creased crossways, wide at the end.
    const nose = tube(x, v, n, [0, 0.4, 0.5, 0.17, 0, 0.0, 0.6, 0.18, 0, -0.42, 0.62, 0.2]);
    melt(nose - 0.012 * sin(v * 42) * smooth(-0.42, -0.3, v), 0.06, 2);
    melt(egg(x, v + 0.52, n - 0.66, 0.34, 0.23, 0.22), 0.05, 2);
    carve(egg(ax - 0.135, v + 0.48, n - 0.88, 0.06, 0.09, 0.1), 0.015, 5);
    melt(egg(x, v + 0.86, n - 0.5, 0.3, 0.12, 0.22), 0.04, 2);
    carve(max(rngPath(ax, v, GOAT_MOUTH) - 0.026, 0.5 - n), 0.015, 5);
    // The stone in its collar.
    melt(hypot(hypot(x, v - 0.72) - 0.21, n - 0.5) - 0.055, 0.04, 2);
    add(ball(x, v - 0.72, n - 0.54, 0.205), 4);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1d1c20' } });

// --- Atelier Rng: Lecoq -------------------------------------------------------------------------------------------
// A rooster's head: a comb down the middle, eyes in fleshy rings on either side, a hooked beak and a folded wattle.

/** Narrow feathers in rows, all pointing away from the beak. Returns 0…1, highest at each tip. */
const lecoqFeather = (x, y, z) => {
  const p = y + 0.5, q = z - 0.8, r = hypot(x, p, q), a = atan2(p * 0.77 + q * 0.64 + 0.2, x), k = r * 3.9 + 0.8 * noise(x * 4, y * 4, z * 4, 3), i = floor(k), t = a * (4.5 + 1.3 * i) + 0.5 * (i & 1) + 0.5 * noise(x * 3, y * 3, z * 3, 7), j = floor(t), f = k - i, s = abs(t - j - 0.5) * 2;
  return clamp(f * 1.2 - 0.5 * s * s);
};

const LECOQ_SPIKES = [[0.86, 0.6, 1.0, 0.92], [0.62, 0.76, 0.66, 1.08], [0.36, 0.82, 0.34, 1.06]];

model('6da6288c', 'Atelier Rng', 'Lecoq', 'body comb ring beak wattle eye pupil tip mouth', { mouth: 'beak', ring: 'comb', wattle: 'comb', pupil: 'eye', tip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.1, 1.2, 0.34, 0.16), 0);
  if (dist() > 0.95) return dist() - 0.82;
  if (n > -0.2) melt(egg(x, v - 0.1, n - 0.1, 0.7, 0.86, 0.5), 0.2, 0);
  if (dist() < 0.07) {
    // Feathers point away from the face.
    const f = lecoqFeather(x, y, z);
    swell(0.05 * (f - 0.4));
    if (f > 0.5) paint(-1, 7);
  }
  if (n > 0) {
    // Rings of bare skin, turned outwards.
    const p = ax - 0.55, q = v - 0.22, h = n - 0.42, s = p * 0.88 - h * 0.48, t = h * 0.88 + p * 0.48;
    melt(egg(s, q, t, 0.36, 0.36, 0.18), 0.05, 2);
    carve(egg(s, q, t - 0.25, 0.22, 0.23, 0.16), 0.04, 2);
    add(egg(s, q, t - 0.09, 0.19, 0.2, 0.15), 5);
    paint(max(disc(s - 0.02, q, 0.085, 0.11), -t), 6);
    // Comb: a tall blade in the middle, lower lobes beside it.
    melt(egg(ax - 0.2, v - 0.62, n - 0.46, 0.17, 0.34, 0.16), 0.05, 1);
    melt(egg(ax - 0.16, v - 0.3, n - 0.6, 0.12, 0.13, 0.14), 0.04, 1);
    add(tube(x, v, n, [0, 0.9, 0.5, 0.12, 0, 0.7, 0.68, 0.14, 0, 0.42, 0.78, 0.13, 0, 0.2, 0.76, 0.1]), 1);
    for (const [a, b, c, d] of LECOQ_SPIKES) add(limb(x, v, n, 0, a, b, 0, c, d, 0.13, 0.05), 1);
    // Beak: broad at the root, hooked over the lower half; the corners of the mouth turn down.
    melt(egg(x, v + 0.72, n - 0.44, 0.45, 0.25, 0.26) - 0.022 * sin(ax * 20 + 6 * v), 0.04, 4);
    add(egg(x, v + 0.36, n - 0.52, 0.4, 0.19, 0.3), 3);
    const beak = smin(egg(x, v + 0.12, n - 0.56, 0.52, 0.27, 0.36), tube(x, v, n, [0, 0.08, 0.74, 0.23, 0, -0.16, 0.98, 0.2, 0, -0.38, 1.08, 0.12, 0, -0.54, 1.04, 0.05]), 0.14);
    carve(beak - 0.045, 0.02, 8);
    add(beak, 3);
    melt(egg(ax - 0.42, v + 0.36, n - 0.56, 0.11, 0.12, 0.14), 0.06, 3);
    carve(egg(ax - 0.17, v + 0.02, n - 0.94, 0.045, 0.07, 0.1), 0.015, 8);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1d1c20' } });

// --- KeyForge: Mayhem ------------------------------------------------------------------------------------------------
// A reaper in a cloak of ragged feathers. A smooth hem arches over a grinning skull and falls lower on the right.

/** Long overlapping feathers that run down both sides of the hood. Returns 0…1, highest at each tip. */
const mayhemPlumes = (x, v, y, z) => {
  const r = hypot(x, v), a = atan2(abs(x), v), k = 1.9 * a + 0.7 * noise(x * 3, v * 3, y * 2, 4), q = (r - 0.28 * z) * 5.4 + 0.6 * sin(a * 3 + (x > 0 ? 1 : 0)) + 1.1 * noise(x * 4, v * 4, y * 3, 9);
  const i = floor(q), b = k + (i & 1) * 0.5 + 0.37 * i, f = b - floor(b), s = abs(q - i - 0.5) * 2;
  return clamp(0.25 + f * 0.9 - 0.75 * s * s * (0.5 + f));
};

const MAYHEM_HEM = [-0.78, -0.2, 0.3, 0.06, -0.62, 0.0, 0.4, 0.08, -0.5, 0.3, 0.44, 0.09, -0.3, 0.6, 0.46, 0.1, -0.06, 0.72, 0.46, 0.105, 0.18, 0.66, 0.46, 0.1, 0.42, 0.42, 0.46, 0.095, 0.58, 0.14, 0.44, 0.09, 0.7, -0.12, 0.38, 0.08, 0.88, -0.32, 0.26, 0.05];
const MAYHEM_MOUTH = [-0.06, 0.66, -0.3, 0.52, -0.48, 0.26, -0.58, -0.04, -0.62, -0.3, -0.46, -0.56, -0.16, -0.7, 0.2, -0.7, 0.5, -0.58, 0.68, -0.4, 0.62, -0.12, 0.5, 0.16, 0.36, 0.4, 0.16, 0.6];

model('7a80c62f', 'KeyForge', 'Mayhem', 'body plume rim skull hollow eye', { plume: 'body', rim: 'plume', skull: 'rim', hollow: 'body', eye: 'hollow' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.94, 0.42, 1.18, 0.36, 0.3), 0);
  if (dist() > 0.4) return dist() - 0.2;
  const o = poly(x, v, MAYHEM_MOUTH);
  if (dist() < 0.1) {
    const f = mayhemPlumes(x, v, y, z);
    swell(0.06 * (f - 0.45) * smooth(-0.06, 0.1, n > 0 ? o : 1));
    if (f > 0.45) paint(-1, 1);
  }
  if (n > -0.1) {
    melt(tube(x, v, n, MAYHEM_HEM), 0.06, 2);
    carve(smax(o, 0.0 - n, 0.12), 0.05, 4);
    if (o < 0.12) {
      // Skull: high brow, hollow cheeks, a wide jaw with both rows of teeth.
      const u = x + 0.02, au = abs(u);
      melt(egg(u, v - 0.26, n - 0.08, 0.4, 0.38, 0.3), 0.02, 3);
      melt(tube(au, v, n, [0.06, 0.22, 0.4, 0.06, 0.2, 0.36, 0.38, 0.06, 0.38, 0.3, 0.24, 0.055]), 0.05, 3);
      melt(tube(au, v, n, [0.12, 0.0, 0.34, 0.07, 0.3, 0.02, 0.32, 0.075, 0.44, 0.1, 0.16, 0.05]), 0.05, 3);
      melt(box(u, v + 0.2, n - 0.16, 0.21, 0.19, 0.22, 0.09), 0.04, 3);
      add(tube(au, v, n, [0.4, 0.0, 0.1, 0.05, 0.38, -0.28, 0.16, 0.06, 0.24, -0.46, 0.28, 0.08, 0, -0.52, 0.32, 0.1]), 3);
      carve(egg(au - 0.2, v - 0.18, n - 0.44, 0.145, 0.115, 0.22), 0.03, 4);
      add(ball(au - 0.2, v - 0.17, n - 0.22, 0.1), 5);
      carve(max(disc(au - 0.045, v - 0.02, 0.05, 0.085), 0.2 - n), 0.02, 4);
      const w = v + 0.24 - 0.35 * u * u;
      carve(max(abs(w) - 0.018, au - 0.27, 0.12 - n), 0.015, 4);
      carve(max(abs(abs(every(u, 6, 0.088)) - 0.044) - 0.011, abs(w) - 0.1, au - 0.24, 0.24 - n), 0.01, 4);
    }
  }
  return dist();
}, { step: 0.55, defaults: { hollow: '#1a181c' } });

// --- KeyForge: Snakey ----------------------------------------------------------------------------------------------------
// A snake asleep in a loose pile on a key paved with stones, its head laid over its own coils at the front.

const SNAKEY_LOW = [0.34, -0.06, 1.2, 0.145, 0.06, -0.32, 1.12, 0.145, -0.34, -0.26, 1.08, 0.145, -0.6, -0.04, 1.08, 0.14, -0.6, 0.26, 1.08, 0.14, -0.38, 0.46, 1.1, 0.14, 0.0, 0.52, 1.1, 0.14, 0.38, 0.42, 1.08, 0.14, 0.66, 0.16, 1.06, 0.14, 0.68, -0.18, 1.05, 0.14, 0.46, -0.5, 1.04, 0.14, 0.12, -0.68, 1.04, 0.135, -0.28, -0.66, 1.05, 0.12, -0.56, -0.48, 1.07, 0.1, -0.72, -0.24, 1.1, 0.07];
const SNAKEY_HIGH = [-0.12, -0.36, 1.42, 0.1, 0.1, -0.1, 1.36, 0.11, 0.2, 0.1, 1.3, 0.13, 0.1, 0.25, 1.27, 0.14, -0.2, 0.22, 1.26, 0.145, -0.5, 0.18, 1.3, 0.145, -0.7, 0.32, 1.28, 0.145, -0.62, 0.58, 1.26, 0.145, -0.3, 0.74, 1.24, 0.145, 0.1, 0.78, 1.26, 0.145, 0.44, 0.72, 1.28, 0.145, 0.6, 0.46, 1.3, 0.145, 0.52, 0.18, 1.26, 0.145, 0.34, -0.06, 1.2, 0.145];
const SNAKEY_STONES = Array.from({ length: 225 }, (_, i) => [0.5 + 0.34 * sin(i * 12.9 + 1), 0.5 + 0.34 * sin(i * 78.2 + 2)]).flat();

/** Paving: distance to the nearest joint between two stones. */
const snakeyJoint = (u, w) => {
  const i = floor(u), j = floor(w); let a = 9, b = 9;
  for (let p = i - 1; p < i + 2; p++) for (let q = j - 1; q < j + 2; q++) { const k = 2 * ((p + 150) % 15 + 15 * ((q + 150) % 15)), d = hypot(p + SNAKEY_STONES[k] - u, q + SNAKEY_STONES[k + 1] - w); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
  return b - a;
};

model('4c3d2741', 'KeyForge', 'Snakey', 'body snake eye', { snake: 'body', eye: 'snake' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.12, 0, 0.96), 0);
  if (dist() > 0.75) return dist() - 0.6;
  if (dist() < 0.06) {
    const [u, w] = z > 0.93 ? [x, y] : abs(x) > abs(y) ? [y + 7, z] : [x + 3, z];
    swell(0.045 * smooth(0.02, 0.32, snakeyJoint(u * 3.4, w * 3.4)) - 0.03);
  }
  if (z > 0.7) {
    const s = min(tube(x, y, z, SNAKEY_LOW), tube(x, y, z, SNAKEY_HIGH));
    add(s < 0.05 ? s - 0.004 * sin((x + y) * 46) * sin((x - y) * 46) : s, 1);
    // Head: a flat wedge with a blunt nose, pointing down to the left.
    const p = (x + 0.2) * 0.86 - (y + 0.5) * 0.5, q = (x + 0.2) * 0.5 + (y + 0.5) * 0.86, h = z - 1.46 - 0.2 * q;
    melt(smax(rect(p, q + 0.01, 0.14 + 0.12 * smooth(-0.3, 0.1, q), 0.34, 0.13), abs(h) - 0.13, 0.13), 0.04, 1);
    melt(limb(abs(p), q, h, 0.15, 0.12, 0.07, 0.09, -0.16, 0.06, 0.085, 0.06), 0.04, 1);
    add(ball(abs(p) - 0.17, q + 0.07, h - 0.09, 0.055), 2);
  }
  return dist();
}, { step: 0.6 });

// --- KeyForge: Sabre ----------------------------------------------------------------------------------------------------------
// A sabre-toothed cat: a mane of thick tufts that hangs over the edges of a plain key, a flat nose, screwed-up eyes and two long fangs.

/** The mane: tufts fan out from the bridge of the nose. */
const sabreMane = (x, v, r, a) => { const t = a * (r > 0.66 ? 3.9 : 3.1) + 0.8 * noise(x * 2.2, v * 2.2, 1, 4) + (r > 0.66 ? 0.5 : 0), i = round(t), e = abs(t - i) * 2; return [1 - e * e, 0.5 + 0.5 * sin(i * 7.3), sin(t * 18 + r * 3)]; };

model('9a786869', 'KeyForge', 'Sabre', 'body mane face fang hollow', { mane: 'body', face: 'mane', fang: 'face', hollow: 'mane' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0, 0.94), 0);
  const w = v + 0.04, r = hypot(x, w), a = atan2(x, w);
  const far = egg(x, w, n - 0.12, 1.2, 1.12, 0.62);
  if (far > 0.4) return min(dist(), far - 0.2);
  // Head and mane in one, its edge torn into locks.
  const [lock, long, fine] = sabreMane(x, w, r, a), R = 0.86 + 0.12 * lock * (0.4 + 0.6 * long) + 0.04 * smooth(0.1, -0.7, w);
  const out = smooth(0.34, 0.56, r) * (1 - 0.8 * smooth(0.16, 0, abs(r - 0.66)));
  add(egg(x / R, w / R, n - 0.12, 1.14, 1.06, 0.56) * 0.7 - out * (0.055 * lock + 0.014 * fine), 1);
  if (v > 0.3) {
    melt(smax(hypot(ax - 0.7, v - 0.7) - 0.2, abs(n - 0.32) - 0.12, 0.1), 0.05, 1);
    carve(egg(ax - 0.68, v - 0.69, n - 0.47, 0.09, 0.09, 0.07), 0.04, 4);
  }
  if (n > 0.2) {
    // Face: a broad bridge between flat cheeks, the brow pulled down hard over narrow eyes.
    melt(egg(ax - 0.36, v - 0.02, n - 0.54, 0.28, 0.24, 0.16), 0.1, 2);
    melt(tube(x, v, n, [0, 0.5, 0.56, 0.12, 0, 0.32, 0.68, 0.18, 0, 0.06, 0.8, 0.2]), 0.14, 2);
    melt(tube(ax, v, n, [0.12, 0.27, 0.78, 0.1, 0.32, 0.38, 0.66, 0.13, 0.54, 0.46, 0.5, 0.1]), 0.14, 2);
    sink(disc((ax - 0.35) * 0.94 + (v - 0.17) * 0.34, (v - 0.17) * 0.94 - (ax - 0.35) * 0.34, 0.19, 0.066), 0.1, 4, 0.04);
    // Nose, then two round whisker pads.
    melt(box(ax, v - 0.0, n - 0.92, 0.22 - 0.5 * max(0, 0.02 - v), 0.1, 0.1, 0.07), 0.05, 2);
    carve(ball(ax - 0.12, v + 0.05, n - 1.04, 0.05), 0.02, 4);
    add(box(x, v + 0.52, n - 0.66, 0.2, 0.2, 0.06, 0.05), 4);
    add(limb(ax, v, n, 0.22, -0.34, 0.86, 0.21, -0.8, 0.8, 0.125, 0.08), 3);
    melt(egg(ax - 0.22, v + 0.24, n - 0.82, 0.245, 0.21, 0.24), 0.02, 2);
    // Lower lip and the beard on its chin.
    add(egg(x, v + 0.76, n - 0.52, 0.34, 0.2, 0.26) - 0.02 * sin(x * 30 + 6 * v), 1);
  }
  return dist();
}, { step: 0.55 });

// --- PrimeCaps: Eggcelsior -----------------------------------------------------------------------------------------------------
// A plain face with a crooked smile, looking out of a window in the top of a tall key.

const eggcelC = cos(0.24), eggcelS = sin(0.24);

model('c39e9211', 'PrimeCaps', 'Eggcelsior', 'body face eye rim inside', { face: 'body', eye: 'face', rim: 'body', inside: 'rim' }, (x, y, z) => {
  const ax = abs(x), t = z / 1.25, p = (y - 0.1) * eggcelC + (z - 1.22) * eggcelS, q = (z - 1.22) * eggcelC - (y - 0.1) * eggcelS;
  begin();
  add(smax(rect(x, y - 0.09 * t, 1 - 0.36 * t, 1 - 0.24 * t, 0.17) * 0.94, max(q, -z), 0.05), 0);
  if (q < -0.45 || dist() > 0.4) return dist();
  const r = rect(x, p, 0.53, 0.63, 0.15);
  paint(max(r - 0.09, -0.04 - q), 3);
  carve(max(r, -0.24 - q), 0.02, 4);
  if (r < 0.1) {
    add(smax(rect(x, p, 0.56, 0.66, 0.15), abs(q + 0.2) - 0.08, 0.06), 1);
    // Forehead, cheeks, brow, nose; the smile hangs a little to one side; a round chin.
    const h = q + 0.06;
    melt(egg(x, p - 0.42, h + 0.06, 0.46, 0.24, 0.1), 0.12, 1);
    melt(egg(ax - 0.3, p + 0.14, h + 0.05, 0.2, 0.26, 0.1), 0.12, 1);
    melt(tube(ax, p, h, [0.09, 0.27, 0.0, 0.03, 0.26, 0.32, 0.0, 0.03, 0.42, 0.26, -0.03, 0.02]), 0.08, 1);
    carve(egg(ax - 0.25, p - 0.14, h - 0.13, 0.22, 0.12, 0.08), 0.06, 1);
    add(egg(ax - 0.25, p - 0.14, h - 0.01, 0.175, 0.088, 0.045), 2);
    melt(limb(x, p, h, 0, 0.24, 0.02, 0, -0.01, 0.1, 0.03, 0.05), 0.06, 1);
    melt(ball(ax - 0.06, p + 0.035, h - 0.05, 0.042), 0.03, 1);
    melt(egg(x, p + 0.28, h, 0.27, 0.13, 0.12), 0.06, 1);
    melt(egg(x, p + 0.49, h, 0.17, 0.1, 0.11), 0.05, 1);
    carve(max(abs(p + 0.26 - 0.03 * sin(x * 9)) - 0.024, ax - 0.27, 0.0 - h), 0.02, 1);
    carve(ball(ax - 0.28, p + 0.26, h - 0.08, 0.05), 0.03, 1);
    carve(max(abs(p + 0.385) - 0.018, ax - 0.12, 0.03 - h), 0.03, 1);
  }
  return dist();
}, { step: 0.7 });

/// --- PrimeCaps: Winston ------------------------------------------------------------------------------------------------------------
// A lizard's head as wide as the key: a broad flat snout slopes from the back to the front edge and ends in a round tip, thick lips
// run round it and up under two bulging eyes at the back corners, a bead sits between them. Below the mouth the skin hangs in pleats.

const WINSTON_SMILE = [0, -0.82, 0.24, -0.78, 0.44, -0.6, 0.57, -0.3, 0.73, -0.02, 0.98, 0.14];
const winstonSmile = (a) => (a < 0.24 ? -0.82 + 0.17 * a : a < 0.44 ? -0.78 + 0.9 * (a - 0.24) : a < 0.57 ? -0.6 + 2.3 * (a - 0.44) : a < 0.73 ? -0.3 + 1.75 * (a - 0.57) : -0.02 + 0.64 * (a - 0.73));
const winstonC = cos(0.36), winstonS = sin(0.36);

model('c1acca44', 'PrimeCaps', 'Winston', 'body head snout bill lip throat eye lid bead side', { head: 'body', snout: 'head', bill: 'snout', lip: 'body', throat: 'body', lid: 'head', bead: 'lid', side: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.8, v = y * winstonC + Z * winstonS, n = Z * winstonC - y * winstonS, under = winstonSmile(ax) - v;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.12, 0, 1.36), n - 0.17, 0.14), 0);
  if (dist() > 0.5) return dist() - 0.2;
  // Everything above the smile belongs to the head; flat side panels start behind a line down from the eye, the throat fills the rest.
  const panel = max(0.94 - 0.06 * z - ax, -y - 0.42 - 0.16 * z);
  if (under < 0) paint(-n - 0.3, 1);
  else if (panel > 0) {
    if (dist() < 0.12) swell(smooth(0, 0.08, panel) * (0.02 * sin(atan2(x, -y) * 32 + 6 * ax * z + 2 * noise(x * 3, y * 3, z * 2, 3)) * smooth(0.22, 0.42, under) * smooth(0.1, 0.35, z) - 0.05 * smooth(0.1, 0.35, z)));
    if (y < 0.5) paint(-1, 5);
  }
  if (y > -0.5) paint(panel, 9);
  if (n > -0.35) {
    // Lips: two folds that follow the snout and climb to the eyes.
    const smile = rngPath(ax, v, WINSTON_SMILE);
    if (smile < 0.3 && dist() < 0.2) {
      const h = smooth(0.3, 0.17, smile) * smooth(0.5, 0.75, z) * smooth(0.3, 0.05, y);
      swell(h * (0.055 + 0.035 * cos(smile * 33)) * (under > 0 ? 1 : smooth(0.14, 0.05, smile)) * (1 - 0.6 * smooth(0.8, 0.95, ax)));
      if (h > 0.4 && under > -0.08) paint(-1, 4);
    }
    // Snout: a flat plate between the eyes, as broad at the front, where it ends round.
    const s = v > -0.24 ? ax - 0.43 - 0.05 * smooth(0.6, 0, v) : disc(x, v + 0.24, 0.48, 0.43);
    if (s < 0.3) melt(smax(s, max(n - 0.27 + 0.12 * x * x + 0.1 * max(0, -0.3 - v), -0.1 - n, y - 0.84), 0.12), 0.03, 2);
    if (material() === 2) paint(v + 0.4 - 0.4 * x * x, 3);
    if (v > 0.3) {
      const p = ax - 0.72, q = v - 0.66, e = hypot(p, q), r = n - 0.2 + 0.35 * p;
      melt(egg(p, q, r, 0.28, 0.28, 0.19), 0.08, 7);
      melt(hypot(e - 0.18, r - 0.14) - 0.04, 0.04, 7);
      add(ball(p, q, r - 0.08, 0.155), 6);
      melt(egg(x, v - 0.7, n - 0.26, 0.09, 0.09, 0.05), 0.03, 8);
      add(ball(x, v - 0.7, n - 0.31, 0.055), 8);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- PrimeCaps: Nerdvana ---------------------------------------------------------------------------------
// A small shaggy yeti with three eyes and taped glasses, both palms up and a heart on its belly.

const nerdvanaHood = [-0.66, 0.16, 0.24, 0.1, -0.56, 0.6, 0.26, 0.1, -0.24, 0.92, 0.32, 0.11, 0.06, 1.16, 0.38, 0.07, 0.36, 0.92, 0.32, 0.11, 0.7, 0.6, 0.26, 0.1, 0.8, 0.16, 0.24, 0.1];
const nerdvanaTeeth = [[-0.13, 0.01, 0.07], [-0.01, -0.02, 0.09], [0.12, -0.02, 0.09], [0.25, 0.01, 0.07]];

model('3bd0bb87', 'PrimeCaps', 'Nerdvana', 'body skin hood frame tape eye third tooth heart hand mouth', { skin: 'body', hood: 'body', third: 'eye', tape: 'frame', hand: 'skin', mouth: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, u = x - 0.07, au = abs(u);
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.3, 0.14, 0.14), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Shaggy coat, combed down.
  if (dist() < 0.1) { const a = n > 0.04 || abs(y) > ax ? x : y, w = n > 0.04 ? v : z; swell(0.085 * (scales(a + 0.1 * noise(a * 4, w * 4, 1, 3), w + 0.12 * noise(a * 5, w * 3, 2, 3), 0.2, 0.26) - 0.35)); }
  if (v > 0.3 && n < 0.24) paint(0.3 - v, 2);
  if (n > -0.1) {
    // Head and belly.
    melt(egg(u, v - 0.46, n - 0.12, 0.66, 0.58, 0.3), 0.04, 1);
    melt(egg(u, v + 0.58, n - 0.06, 0.68, 0.42, 0.36), 0.04, 1);
    melt(egg(u, v - 0.02, n - 0.32, 0.44, 0.27, 0.24), 0.08, 1);
    melt(tube(x, v, n, nerdvanaHood), 0.04, 2);
  }
  if (n > 0) {
    if (v > -0.3) {
      // Eyes with heavy lids, deep behind the glasses.
      carve(egg(au - 0.41, v - 0.42, n - 0.58, 0.27, 0.24, 0.18), 0.06, 1);
      add(egg(au - 0.38, v - 0.4, n - 0.36, 0.2, 0.17, 0.13), 1);
      add(ball(au - 0.37, v - 0.42, n - 0.46, 0.1), 5);
      add(egg(u, v - 0.8, n - 0.39, 0.09, 0.09, 0.08), 6);
      // Thick square glasses, wider at the top, with arms that run back into the fur.
      const w = v - 0.44, f = rect(au - 0.43 + 0.08 * min(0, w), w, 0.345, 0.295, 0.17);
      add(smax(abs(f) - 0.07, abs(n - 0.54 + 0.12 * au) - 0.08, 0.05), 3);
      add(limb(ax, v, n, 0.88, 0.56, 0.42, 1.0, 0.5, -0.1, 0.075, 0.06), 3);
      add(box(u, v - 0.58, n - 0.55, 0.1, 0.1, 0.1, 0.04), 4);
      // Snub nose, wide grin.
      melt(egg(u, v - 0.29, n - 0.5, 0.13, 0.11, 0.11), 0.04, 1);
      carve(ball(au - 0.05, v - 0.27, n - 0.61, 0.03), 0.02, 10);
      const grin = v + 0.03 - 0.5 * u * u;
      carve(max(disc(u, grin, 0.32, 0.13), 0.4 - n), 0.03, 10);
      for (const [a, b, h] of nerdvanaTeeth) add(box(x - a - 0.01, v - b, n - 0.52, 0.054, h, 0.05, 0.02), 7);
      melt(tube(u, v, n, [-0.3, -0.08, 0.44, 0.03, 0, -0.18, 0.54, 0.045, 0.3, -0.08, 0.44, 0.03]), 0.04, 1);
      melt(egg(au - 0.36, v - 0.06, n - 0.38, 0.1, 0.11, 0.1), 0.06, 1);
    }
    if (v < 0.1) {
      const p = u, q = v + 0.58;
      raise(min(disc(abs(p) - 0.125, q - 0.075, 0.145), poly(abs(p), q, [0, 0.12, 0.24, 0.0, 0, -0.26, -0.1, 0])), 0.09, 8, 0.07);
      // Palms, a thumb and three finger lines on each.
      const h = ax - 0.8;
      if (h > -0.4) {
        add(egg(h * 0.96 - (v + 0.4) * 0.2, v + 0.42, n - 0.26, 0.19, 0.29, 0.17), 9);
        if (material() === 9 && v > -0.42) swell(-0.035 * smooth(0.6, 1, cos((h + 0.02) * 46)));
        if (material() === 9) swell(-0.07 * smooth(0.13, 0, hypot(h, v + 0.46)));
        melt(limb(ax, v, n, 0.66, -0.5, 0.34, 0.62, -0.24, 0.4, 0.065, 0.045), 0.03, 9);
      }
    }
  }
  return dist();
}, { step: 0.55 });

// --- Ato Works: Wax Stamp --------------------------------------------------------------------------------
// The maker's mark stamped into wax, which runs down the sides of a plain key.

const waxstampFront = [[-0.36, 0.66, 0.04], [-0.05, 0.47, 0.065], [0.16, 0.64, 0.045], [0.36, 0.58, 0.05]];
const waxstampSide = [[-0.52, 0.58, 0.05], [-0.28, 0.68, 0.045], [-0.02, 0.52, 0.06], [0.24, 0.68, 0.045], [0.5, 0.56, 0.05]];
const waxstampMark = [
  [-0.44, 0.31, 0.05, -0.12, 0.44, 0.06], [-0.21, 0.14, 0.06, -0.43, -0.45, 0.05], [-0.19, 0.14, 0.06, -0.02, -0.42, 0.065], [-0.42, -0.18, 0.045, 0.08, -0.04, 0.05],
  [0.0, 0.2, 0.055, 0.42, 0.4, 0.06], [0.42, 0.4, 0.06, 0.29, 0.02, 0.05],
];

model('3154c4aa', 'Ato Works', 'Wax Stamp', 'body lid drip logo', { lid: 'body', drip: 'lid', logo: 'lid' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), d = cap(x, y, z, 0.76, 0.1, 0, 1.12);
  begin();
  add(d, 0);
  if (d > 0.4 || z < 0.2) return dist();
  const side = ax > ay, u = side ? y : x;
  let e = 0.82 - z;
  for (const [a, b, r] of side ? waxstampSide : waxstampFront) e = smin(e, line(u, z, a, 0.86, a, b, r), 0.12);
  melt(smax(d - 0.055, e, 0.09), 0.02, 1);
  // A long run at every corner.
  melt(tube(ax, y < 0 ? -y : y - 0.06, z, [0.75, 0.72, 0.94, 0.085, 0.8, 0.77, 0.64, 0.065, 0.86, 0.83, 0.4, 0.085]), 0.07, 1);
  if (material() === 1) paint(z - 0.86, 2);
  if (z > 0.95) {
    const w = y - 0.04;
    carve(max(rect(x, w, 0.55, 0.56, 0.07), 1.115 - z), 0.03, 1);
    let l = max(disc(x - 0.31, w + 0.22, 0.23, 0.24), -disc(x - 0.31, w + 0.22, 0.12, 0.13));
    for (const [a, b, r, c, f, s] of waxstampMark) { const t = clamp(((x - a) * (c - a) + (w - b) * (f - b)) / ((c - a) ** 2 + (f - b) ** 2)); l = min(l, hypot(x - a - (c - a) * t, w - b - (f - b) * t) - lerp(r, s, t)); }
    add(smax(l, abs(z - 1.1) - 0.075, 0.04), 3);
  }
  return dist();
}, { step: 0.8 });

// --- Bogan Caps: Koala-Gare ------------------------------------------------------------------------------
// A worn-out koala the size of the key: swollen lids, bags under the eyes, a long nose and two front teeth.

const koalagareEar = [0.6, 0.93, 0.1, 0.07, 0.88, 0.94, 0.08, 0.1, 0.98, 0.7, 0.08, 0.1, 0.96, 0.36, 0.1, 0.075, 0.86, 0.12, 0.14, 0.05];

model('403a6cff', 'Bogan Caps', 'Koala-Gare', 'body face eye nose tooth fur mouth ear', { face: 'body', nose: 'face', tooth: 'eye', fur: 'body', mouth: 'body', ear: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.12, 0.2, 0.12), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Fur everywhere but on the smooth chest.
  if (n < 0 || v > -0.4 || ax > 0.3 - 0.75 * (v + 0.45)) {
    paint(dist() - 0.1, 5);
    if (dist() < 0.08) { const a = n > 0.05 || abs(y) > ax ? x : y, w = n > 0.05 ? v : z, t = n > 0.05 ? sign(x) * 0.9 * w : 0; swell(0.06 * (scales((a + t) * 1.0 + 0.07 * noise(a * 6, w * 6, 1, 4), w + 0.1 * noise(a * 7, w * 5, 2, 6), 0.11, 0.24) - 0.4) + 0.05 * (noise(a * 8, w * 5, 3, 2) - 0.5)); }
  }
  if (n > -0.2) {
    melt(tube(ax, v, n, koalagareEar), 0.05, 7);
    melt(egg(x, v - 0.24, n - 0.06, 0.74, 0.52, 0.24), 0.08, 1);
  }
  if (n > 0) {
    if (v > -0.05) {
      // Lids like halved plums, a slit of eye, folds below.
      const l = x < 0 ? 1 : 0, p = ax - 0.45, q = v - (l ? 0.46 : 0.5);
      melt(egg(p, q + 0.02, n - 0.28, 0.27, l ? 0.27 : 0.24, 0.24), 0.03, 1);
      carve(max(disc(p, q + 0.02, 0.23, l ? 0.14 : 0.115), 0.38 - n), 0.02, 1);
      add(egg(p, q + 0.02, n - 0.32, 0.21, 0.13, 0.19), 2);
      melt(tube(p, q, n, [-0.23, 0.03, 0.38, 0.04, 0, 0.2, 0.5, 0.07, 0.23, 0.04, 0.38, 0.04]), 0.03, 1);
      melt(tube(p, q, n, [-0.23, -0.04, 0.38, 0.035, 0, -0.16, 0.48, 0.055, 0.23, -0.04, 0.38, 0.035]), 0.03, 1);
      melt(tube(p, q, n, [-0.25, -0.16, 0.3, 0.03, -0.02, -0.3, 0.38, 0.05, 0.24, -0.17, 0.3, 0.03]), 0.03, 1);
    }
    if (v < 0.3) {
      // Cheeks, a muzzle in two halves, teeth.
      melt(egg(ax - 0.62, v + 0.08, n - 0.2, 0.27, 0.24, 0.24), 0.05, 1);
      melt(egg(ax - 0.23, v + 0.3, n - 0.32, 0.29, 0.18, 0.24), 0.04, 1);
      melt(egg(x, v + 0.5, n - 0.2, 0.2, 0.1, 0.16), 0.06, 0);
      carve(egg(x, v + 0.46, n - 0.4, 0.15, 0.05, 0.12), 0.03, 6);
      add(box(ax - 0.075, v + 0.55, n - 0.38, 0.068, 0.095, 0.06, 0.035), 4);
    }
    add(egg(x - 0.01, v - 0.1, n - 0.42 + 0.12 * v, 0.235 - 0.08 * v, 0.38, 0.27), 3);
    if (material() === 3) carve(egg(ax - 0.1, v + 0.17, n - 0.62, 0.04, 0.03, 0.06), 0.02, 3);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f2ee' } });

// --- Bogan Caps: Old Mate --------------------------------------------------------------------------------
// An old drinker in a flat cap, his face sliding down the key in folds round a gap-toothed grin.

const oldmateTeeth = [[-0.3, 0.01, 0.075, 0.085], [-0.14, -0.02, 0.045, 0.05], [0.05, -0.04, 0.075, 0.1], [0.21, -0.02, 0.07, 0.095]];

model('cfca1547', 'Bogan Caps', 'Old Mate', 'body hat brim hair eye tooth mouth mole left right', { brim: 'hat', eye: 'body', mole: 'body', left: 'body', right: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.18, 1.24, 0.24, 0.14), 0);
  if (dist() > 0.9) return dist() - 0.7;
  if (n > -0.3) {
    // Jowls: the face bulges, and its skin runs down in terraces.
    melt(egg(x, v + 0.12, n - 0.08, 0.86, 0.72, 0.42), 0.1, 0);
    if (dist() < 0.08 && v < 0.24) { const r = hypot(x * 0.96, (v + 0.12) * 1.05) + 0.17 * noise(x * 2.4, v * 2.4, 1, 5); if (r > 0.6) swell(0.034 * sin(r * 30) * smooth(0.6, 0.72, r) * smooth(1.5, 1.2, r) * smooth(0.24, 0.05, v) * smooth(0.05, 0.2, z)); }
  } else if (dist() < 0.08) swell(0.02 * sin(z * 20 + 5 * noise(x * 2, y * 2, z, 3)) * smooth(0.9, 0.6, z) * smooth(0.1, 0.3, z));
  // The flat cap: puffy, pulled down over the hair, with a button on top.
  add(box(x, y - 0.66, z - 1.08 - 0.12 * (y - 0.66), 0.9 - 0.12 * smooth(1.0, 1.35, z), 0.32, 0.22, 0.17) + 0.07 * noise(x * 3.4, y * 3.4, z * 3, 7) - 0.02, 1);
  add(egg(x + 0.02, y - 0.64, z - 1.32, 0.11, 0.1, 0.07), 1);
  if (ax > 0.6) {
    const h = egg(ax - 0.84, v - 0.5, n + 0.02, 0.15, 0.24, 0.34);
    if (h < 0.1) add(h - 0.07 * (noise(ax * 9, v * 12, n * 5, 2) - 0.2), 3);
    melt(egg(ax - 0.98, v - 0.04, n - 0.1, 0.13, 0.28, 0.2), 0.02, 0);
    carve(egg(ax - 1.03, v - 0.06, n - 0.26, 0.075, 0.17, 0.13), 0.03, 0);
  }
  if (n > 0) {
    if (v > 0.1) {
      // Eyes half shut in deep bags.
      carve(egg(ax - 0.31, v - 0.38, n - 0.62, 0.24, 0.17, 0.2), 0.06, x < 0 ? 8 : 9);
      paint(max(disc(ax - 0.31, v - 0.36, 0.23, 0.19), 0.15 - n), x < 0 ? 8 : 9);
      add(egg(ax - 0.31, v - 0.36, n - 0.45, 0.15, 0.1, 0.12), x < 0 ? 8 : 4);
      melt(tube(ax, v, n, [0.15, 0.39, 0.46, 0.03, 0.31, 0.46, 0.52, 0.045, 0.48, 0.38, 0.44, 0.03]), 0.03, x < 0 ? 8 : 9);
      melt(tube(ax, v, n, [0.16, 0.29, 0.48, 0.03, 0.33, 0.2, 0.5, 0.045, 0.52, 0.3, 0.42, 0.03]), 0.03, x < 0 ? 8 : 9);
      // Visor, bent down at the ends.
      const w = v - 0.71 + 0.2 * x * x + 0.1 * (n - 0.3);
      add(smax(disc(x, n - 0.2, 0.8, 0.56), abs(w) - 0.07, 0.07), 2);
    }
    // Nose like a potato, cheeks pushed up by the grin.
    melt(limb(x, v, n, -0.01, 0.42, 0.46, -0.03, 0.12, 0.64, 0.075, 0.15), 0.04, 0);
    melt(egg(abs(x + 0.03) - 0.16, v - 0.09, n - 0.54, 0.1, 0.085, 0.1), 0.02, 0);
    melt(egg(ax - 0.52, v - 0.06, n - 0.38, 0.23, 0.19, 0.17), 0.05, 0);
    if (v < 0.3) {
      const g = v + 0.2 - 0.75 * (x - 0.02) ** 2;
      melt(max(disc(x - 0.01, g, 0.5, 0.23), 0.3 - n, n - 0.52), 0.12, 0);
      carve(max(disc(x - 0.01, g, 0.39, 0.125), 0.36 - n), 0.03, 6);
      for (const [a, b, r, h] of oldmateTeeth) add(box(x - a, g - b - 0.01, n - 0.44, r, h, 0.06, 0.03), 5);
      melt(egg(x + 0.05, v + 0.58, n - 0.4, 0.3, 0.15, 0.2), 0.06, 0);
      add(ball(x + 0.66, v - 0.06, n - 0.4, 0.065), 7);
      add(ball(x + 0.52, v + 0.42, n - 0.46, 0.065), 7);
    }
  }
  return dist();
}, { step: 0.55, defaults: { tooth: '#f0ece0', mouth: '#2a1c1e' } });

// --- Bogan Caps: Bludger ---------------------------------------------------------------------------------
// A square head behind big taped glasses, one eye half shut, the mouth turned down hard over crooked teeth.

const bludgerLip = [-0.76, -0.92, 0.3, 0.06, -0.54, -0.74, 0.42, 0.09, -0.22, -0.56, 0.5, 0.1, 0.04, -0.5, 0.52, 0.09, 0.3, -0.56, 0.48, 0.09, 0.56, -0.8, 0.38, 0.07, 0.66, -0.98, 0.28, 0.045];
const bludgerTeeth = [[-0.53, -0.88, 0.07, 0.085, 0.3], [-0.35, -0.8, 0.085, 0.105, 0.16], [-0.14, -0.75, 0.095, 0.125, 0.05], [0.08, -0.72, 0.09, 0.105, -0.08], [0.27, -0.75, 0.07, 0.085, -0.25]];

model('ef1e1dea', 'Bogan Caps', 'Bludger', 'body hair frame tape eye tooth nose wart mouth lip', { hair: 'body', tape: 'frame', nose: 'body', wart: 'body', mouth: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.2, 0.24, 0.12), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Hair in fat curls behind the forehead.
  if (y > 0.3) {
    melt(ball(every(x, 5, 0.36), y - 0.72, z - 1.12 + 0.05 * cos(x * 7), 0.2), 0.05, 1);
    if (y > 0.62) paint(-1, 1);
  }
  add(egg(ax - 0.98, v + 0.34, n - 0.06, 0.12, 0.18, 0.16), x > 0 ? 7 : 0);
  if (n > 0) {
    // Forehead bulging over the glasses.
    melt(tube(x, v, n, [-0.72, 0.74, 0.14, 0.13, -0.3, 0.86, 0.2, 0.15, 0, 0.8, 0.22, 0.12, 0.34, 0.86, 0.2, 0.15, 0.74, 0.74, 0.14, 0.13]), 0.08, 0);
    if (v > -0.2) {
      const l = x < 0.0, p = l ? x + 0.5 : x - 0.52, q = v - 0.36;
      carve(egg(p, q, n - 0.46, 0.4, 0.34, 0.26), 0.05, 0);
      // The left eye wide, the right one half shut.
      add(egg(p - 0.02, q, n - 0.24, 0.23, 0.19, 0.17), 0);
      add(egg(p - 0.02, q + 0.05, n - 0.31, 0.17, l ? 0.1 : 0.085, 0.13), 4);
      melt(tube(p, q, n, [-0.2, 0.0, 0.34, 0.03, 0, l ? 0.1 : 0.06, 0.44, 0.05, 0.22, 0.0, 0.34, 0.03]), 0.02, 0);
      melt(tube(p, q, n, [-0.22, -0.08, 0.32, 0.03, 0, -0.18, 0.38, 0.045, 0.24, -0.08, 0.32, 0.03]), 0.03, 0);
      // One lens round, one square.
      const f = l ? rect(p + 0.02 + 0.1 * q, q, 0.47, 0.37, 0.33) : rect(p - 0.02 - 0.05 * q, q, 0.47, 0.36, 0.2);
      add(smax(abs(f) - 0.085, abs(n - 0.54 + 0.14 * ax * ax) - 0.09, 0.07), 2);
      add(box(x + 0.01, v - 0.62, n - 0.55, 0.13, 0.13, 0.11, 0.05), 3);
    }
    // Nose hung from the tape.
    if (v > -0.45) {
      melt(limb(x, v, n, -0.01, 0.42, 0.46, -0.05, -0.06, 0.62, 0.1, 0.19), 0.04, 6);
      melt(egg(abs(x + 0.05) - 0.21, v + 0.1, n - 0.48, 0.13, 0.11, 0.14), 0.03, 6);
      carve(egg(abs(x + 0.05) - 0.12, v + 0.22, n - 0.6, 0.055, 0.05, 0.09), 0.02, 0);
    }
    if (v < 0) {
      // Cheeks dragged down past the mouth.
      melt(egg(ax - 0.66, v + 0.4, n - 0.18, 0.28, 0.4, 0.2), 0.1, 0);
      melt(egg(x, v + 0.66, n - 0.16, 0.74, 0.4, 0.3), 0.1, 0);
      const m = v + 0.52 + 0.75 * (x + 0.02) ** 2;
      carve(max(m, ax - 0.62, 0.32 - n), 0.04, 8);
      melt(tube(x, v, n, bludgerLip), 0.05, 0);
      for (const [a, b, r, h, t] of bludgerTeeth) add(box((x - a) + (v - b) * t, v - b - (x - a) * t, n - 0.42, r, h, 0.08, 0.035), 5);
      melt(tube(x, v, n, [-0.6, -1.06, 0.3, 0.06, -0.2, -1.0, 0.4, 0.085, 0.2, -0.99, 0.4, 0.085, 0.56, -1.06, 0.3, 0.05]), 0.03, 9);
    }
  }
  if (ax > 0.7) add(box(ax - 0.99, v - 0.5, n - 0.12, 0.07, 0.1, 0.4, 0.05), 2);
  return dist();
}, { step: 0.6 });

// --- Ato Works: Haiku ------------------------------------------------------------------------------------
// A pale face half hidden behind a broken oni mask, hair falling over one shoulder, a robe crossed below
// and blossoms on both sides of the key.

const haikuMask = [-0.6, 0.72, -0.3, 0.9, 0.08, 0.86, 0.16, 0.62, 0.08, 0.42, 0.22, 0.18, 0.12, 0.02, 0.0, -0.06, 0.08, -0.2, 0.0, -0.46, -0.24, -0.46, -0.44, -0.28, -0.5, -0.02, -0.66, 0.2, -0.62, 0.46];
const haikuHair = [
  [0.08, 0.92, 0.36, 0.1, 0.4, 0.78, 0.38, 0.11, 0.55, 0.42, 0.42, 0.1, 0.54, 0.02, 0.44, 0.1, 0.42, -0.36, 0.46, 0.08, 0.28, -0.6, 0.46, 0.03],
  [0.1, 1.0, 0.24, 0.1, 0.52, 0.9, 0.28, 0.12, 0.72, 0.5, 0.32, 0.12, 0.72, 0.06, 0.34, 0.12, 0.58, -0.36, 0.38, 0.1, 0.4, -0.64, 0.4, 0.03],
];

model('28d4139b', 'Ato Works', 'Haiku', 'body mask brow horn stub tusk face hair robe hollow flower eye', { mask: 'body', brow: 'mask', horn: 'mask', stub: 'horn', tusk: 'horn', face: 'body', hair: 'body', robe: 'body', hollow: 'mask', flower: 'body', eye: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.26, 1.26, 0.16, 0.18), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Two blossoms on each flank.
  if (ax > 0.7 && n < 0.24) {
    const q = v < 0.24 ? v + 0.08 : v - 0.54, R = hypot(q, n + 0.1), A = atan2(n + 0.1, q);
    raise(max(R - 0.23 - 0.05 * cos(A * 5), 0.66 - ax), 0.1 - 0.14 * smooth(0.09, 0, R), 10, 0.08);
  }
  if (n > -0.2) {
    if (v < 0 && n > 0 && dist() < 0.2) {
      // The robe, folded left over right: each layer has a thick upper edge.
      const a = v - 0.46 * x + 0.62, b = v + 0.56 * x + 0.6, f = a < 0, k = f ? a : b;
      if (k < 0) { const t = -k / 0.25, e = t - floor(t); if (k > -0.5) paint(-1, 8); swell(((f ? 0.08 : 0.03) + 0.1 * min(1 - e, e * 5)) * smooth(0, 0.04, -k) * (0.35 + 0.65 * smooth(1.08, 0.86, ax) * smooth(0, 0.3, z))); }
    }
    if (x > -0.1) {
      for (const p of haikuHair) melt(tube(x, v, n, p), 0.03, 7);
      if (material() === 7 && dist() < 0.05) swell(0.02 * sin(hypot(x + 0.1, v - 0.1) * 46));
    }
  }
  if (n > 0) {
    // The face behind.
    add(egg(x - 0.2, v - 0.16, n - 0.18, 0.34, 0.66, 0.26), 6);
    if (material() === 6) {
      carve(egg(x - 0.31, v - 0.34, n - 0.5, 0.14, 0.08, 0.12), 0.05, 6);
      melt(tube(x, v, n, [0.18, 0.33, 0.4, 0.02, 0.3, 0.29, 0.4, 0.03, 0.42, 0.33, 0.34, 0.02]), 0.02, 6);
    }
    // The mask, thick, with the broken edge down the right side.
    const m = poly(x, v, haikuMask), top = 0.56 - 0.5 * (x + 0.16) ** 2 - 0.12 * v * v;
    if (m < 0.5) {
      add(smax(m, max(n - top - 0.06 * smooth(0, -0.2, m), 0.2 - n), 0.07), 1);
      if (v > -0.05) {
        carve(egg(x + 0.32, v - 0.29, n - 0.66, 0.22, 0.13, 0.14), 0.03, 9);
        add(egg(x + 0.31, v - 0.28, n - 0.5, 0.165, 0.09, 0.1), 11);
        if (material() === 11) paint(disc(x + 0.28, v - 0.28, 0.06), 9);
        melt(tube(x, v, n, [-0.58, 0.56, 0.46, 0.08, -0.38, 0.56, 0.54, 0.13, -0.16, 0.45, 0.6, 0.12, -0.06, 0.36, 0.64, 0.06]), 0.04, 2);
        melt(tube(x, v, n, [-0.5, 0.2, 0.52, 0.03, -0.3, 0.17, 0.6, 0.045, -0.12, 0.24, 0.62, 0.03]), 0.03, 1);
        // Nose with a wrinkled bridge.
        melt(limb(x, v, n, 0.07, 0.6, 0.58, 0.05, 0.4, 0.66, 0.07, 0.08), 0.06, 2);
        melt(limb(x, v, n, 0.05, 0.4, 0.62, 0.05, 0.19, 0.7, 0.07, 0.125), 0.04, 1);
        melt(egg(abs(x - 0.04) - 0.13, v - 0.15, n - 0.63, 0.1, 0.08, 0.1), 0.02, 1);
        carve(egg(abs(x - 0.04) - 0.07, v - 0.09, n - 0.77, 0.04, 0.035, 0.06), 0.02, 1);
        if (material() < 3 && x > -0.08 && v > 0.26 && v < 0.6 && dist() < 0.04) swell(0.016 * sin(v * 60));
        melt(egg(x + 0.46, v - 0.1, n - 0.46, 0.17, 0.12, 0.13), 0.04, 1);
      }
      if (v < 0.15) {
        // A mouth pulled back from the tusks.
        carve(egg(x + 0.17, v + 0.14, n - 0.66, 0.26, 0.1, 0.17), 0.03, 9);
        melt(tube(x, v, n, [-0.46, -0.1, 0.5, 0.035, -0.24, -0.02, 0.64, 0.045, 0.06, 0.0, 0.66, 0.04]), 0.02, 1);
        melt(tube(x, v, n, [-0.4, -0.24, 0.5, 0.035, -0.2, -0.26, 0.62, 0.05, 0.03, -0.24, 0.62, 0.04]), 0.02, 1);
        melt(egg(x + 0.13, v + 0.4, n - 0.54, 0.13, 0.09, 0.1), 0.04, 1);
      }
    }
    if (v < 0.2 && v > -0.6 && x < 0.1) {
      add(tube(x, v, n, [-0.2, 0.0, 0.62, 0.075, -0.4, -0.08, 0.72, 0.085, -0.6, -0.08, 0.74, 0.06, -0.78, 0.02, 0.72, 0.015]), 5);
      add(tube(x, v, n, [-0.13, -0.02, 0.68, 0.06, -0.27, -0.12, 0.76, 0.06, -0.4, -0.13, 0.78, 0.02]), 5);
      add(tube(x, v, n, [-0.2, -0.34, 0.64, 0.055, -0.36, -0.44, 0.7, 0.05, -0.48, -0.42, 0.72, 0.02]), 5);
    }
  }
  if (v > 0.45 && x < 0.3) {
    // Two horns, sawn off flat.
    const a = limb(x, v, n, -0.44, 0.7, 0.36, -0.68, 1.0, 0.46, 0.11, 0.15), b = limb(x, v, n, -0.04, 0.72, 0.5, -0.08, 1.02, 0.6, 0.1, 0.13);
    add(smax(a, v - 0.4 * x - 1.2, 0.02), 3);
    add(smax(b, v - 0.98 + 0.3 * (n - 0.5), 0.02), 4);
  }
  return dist();
}, { step: 0.5 });

// --- Ato Works: Kai --------------------------------------------------------------------------------------
// A temple guardian: horned, tusked, with scrolls for brows and a goatee, in a mane of tight curls.

const kaiBrow = [0.1, 0.4, 0.62, 0.05, 0.2, 0.52, 0.62, 0.09, 0.36, 0.57, 0.57, 0.11, 0.54, 0.66, 0.46, 0.1, 0.62, 0.82, 0.34, 0.06];
const kaiFolds = [[0.2, 0.14, 0.6, 0.04, 0.42, 0.13, 0.54, 0.05, 0.64, 0.24, 0.42, 0.05, 0.76, 0.36, 0.34, 0.02], [0.2, 0.04, 0.6, 0.045, 0.42, -0.02, 0.54, 0.055, 0.6, 0.04, 0.42, 0.05, 0.72, 0.14, 0.34, 0.02]];

model('1a0379fd', 'Ato Works', 'Kai', 'body face brow eye horn tusk mouth tooth beard', { face: 'body', brow: 'face', horn: 'face', tusk: 'horn', mouth: 'face', tooth: 'face', beard: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.24, 0.12, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Curls: a bump for each lock, with a spiral cut into it.
  if (dist() < 0.12) {
    const f = n > 0.02, a = f || abs(y) > ax ? x : y, w = f ? v : z, j = round(w / 0.28), o = (j & 1) * 0.16, i = round((a - o) / 0.32);
    const p = a - o - i * 0.32 + 0.08 * (noise(i * 3.7, j * 5.1, 1, 3) - 0.5), q = w - j * 0.28 + 0.08 * (noise(i * 4.3, j * 2.9, 2, 3) - 0.5), r = hypot(p, q);
    swell((0.11 * (1 - (r / 0.2) ** 2) + 0.024 * cos(r * 50 - atan2(q, p) * (i & 1 ? 1 : -1))) * smooth(0, 0.18, z) - 0.02);
  }
  if (n > -0.1) {
    // Horns, hollow in front.
    if (v > 0.5) {
      add(tube(ax, v, n, [0.28, 0.76, 0.3, 0.15, 0.33, 1.0, 0.36, 0.12, 0.4, 1.24, 0.42, 0.025]), 4);
      carve(tube(ax, v, n, [0.3, 0.9, 0.52, 0.07, 0.37, 1.12, 0.52, 0.04]), 0.02, 4);
    }
    // Skull, cheeks and jaw.
    add(egg(x, v - 0.4, n - 0.14, 0.64, 0.58, 0.42), 1);
    melt(egg(x, v + 0.1, n - 0.18, 0.62, 0.44, 0.38), 0.08, 1);
  }
  if (n > 0) {
    // Goatee, cut into strands.
    const b = egg(x, v + 0.56, n - 0.28, 0.5 + 0.34 * min(0, v + 0.56), 0.4, 0.3);
    melt(b, 0.04, 8);
    if (material() === 8 && dist() < 0.05) swell(0.024 * sin((x / (1.15 + 0.7 * (v + 0.56))) * 44 + 2 * noise(x * 4, v * 3, 1, 3)));
    if (v > 0.1) {
      carve(egg((ax - 0.31) * 0.95 + (v - 0.36) * 0.3, (v - 0.36) * 0.95 - (ax - 0.31) * 0.3, n - 0.6, 0.22, 0.11, 0.17), 0.05, 6);
      add(egg((ax - 0.3) * 0.95 + (v - 0.35) * 0.3, (v - 0.35) * 0.95 - (ax - 0.3) * 0.3, n - 0.46, 0.13, 0.062, 0.09), 3);
      // Brows that rise from the nose and roll up into scrolls on the forehead.
      melt(tube(ax, v, n, kaiBrow), 0.02, 2);
      melt(limb(ax, v, n, 0.1, 0.44, 0.6, 0.06, 0.66, 0.56, 0.05, 0.06), 0.02, 2);
      add(ring(ax - 0.16, v - 0.79, n - 0.52, 0.1, 0.055), 2);
      add(ball(ax - 0.17, v - 0.78, n - 0.53, 0.055), 2);
    }
    // Broad nose, folds running from it to the ears.
    melt(limb(x, v, n, 0, 0.42, 0.56, 0, 0.18, 0.74, 0.08, 0.13), 0.05, 1);
    melt(egg(ax - 0.16, v - 0.14, n - 0.64, 0.11, 0.09, 0.11), 0.03, 1);
    carve(egg(ax - 0.09, v - 0.07, n - 0.76, 0.045, 0.035, 0.07), 0.02, 1);
    for (const p of kaiFolds) melt(tube(ax, v, n, p), 0.03, 1);
    if (v < 0.15) {
      // The mouth, open on a row of teeth, corners down.
      const w = v + 0.15 + 0.5 * x * x;
      carve(max(rect(x, w, 0.42, 0.12, 0.07), 0.38 - n), 0.03, 6);
      add(max(box(every(x, 8, 0.1), w - 0.04, n - 0.52 + 0.3 * x * x, 0.043, 0.065, 0.05, 0.02), ax - 0.4), 7);
      melt(tube(ax, v, n, [0, 0.0, 0.62, 0.045, 0.22, -0.02, 0.6, 0.05, 0.42, -0.12, 0.5, 0.05, 0.48, -0.22, 0.44, 0.03]), 0.02, 1);
      melt(tube(ax, v, n, [0, -0.3, 0.62, 0.065, 0.24, -0.32, 0.58, 0.06, 0.44, -0.3, 0.46, 0.04]), 0.03, 1);
      add(tube(ax, v, n, [0.5, -0.03, 0.46, 0.085, 0.68, 0.0, 0.5, 0.065, 0.86, 0.1, 0.5, 0.02]), 5);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8e6e4' } });

// --- Symbio Keys: Jormund --------------------------------------------------------------------------------
// The serpent as a dragon: a wrinkled snout over an open mouth, brows swept back into prongs, plates on the
// cheeks and a mane that breaks like surf at the corners.

const jormundCrest = [[0, 0.54, 0.5, 0, 1.04, 0.28], [0.13, 0.62, 0.46, 0.17, 1.02, 0.24], [0.26, 0.8, 0.38, 0.32, 1.02, 0.18]];
const jormundUpper = [[0.07, -0.17, 0.1, 0.055], [0.19, -0.17, 0.2, 0.07], [0.31, -0.14, 0.13, 0.055]];
const jormundLower = [[0.07, -0.58, 0.09, 0.055], [0.19, -0.58, 0.1, 0.055], [0.31, -0.54, 0.19, 0.065]];
const jormundTuft = [[0.62, -0.9, 0.26, 0.12, 0.76, -0.62, 0.36, 0.14, 0.92, -0.3, 0.32, 0.1, 0.88, -0.02, 0.26, 0.02], [0.78, -0.96, 0.1, 0.12, 0.98, -0.64, 0.2, 0.12, 1.12, -0.36, 0.16, 0.02], [0.6, -0.72, 0.34, 0.07, 0.68, -0.42, 0.42, 0.1, 0.72, -0.14, 0.38, 0.02]];

model('e5d12744', 'Symbio Keys', 'Jormund', 'body tuft face crest horn prong eye lash plate bridge lip gum tooth', { tuft: 'body', crest: 'face', prong: 'horn', horn: 'face', lash: 'horn', plate: 'face', bridge: 'face', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.2, 0.1, 0.16), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // The mane boils round the sides.
  if (dist() < 0.1) swell((0.12 * (noise(x * 5, y * 5, z * 4, 3) - 0.5) + 0.03 * sin((ax > abs(y) ? y : x) * 20 + 9 * noise(x * 2, y * 2, z * 2.4, 5))) * smooth(0.02, 0.3, z));
  if (n > -0.1) {
    for (const p of jormundTuft) if (v < 0.2 && ax > 0.4) add(tube(ax, v, n, p), 1);
    if (material() === 1 && dist() < 0.07) swell(0.1 * (noise(ax * 8, v * 4 - ax * 3, n * 6, 7) - 0.45) + 0.022 * sin(v * 26 - ax * 20 + 5 * noise(ax * 3, v * 3, 1, 5)));
    melt(egg(x, v - 0.46, n - 0.1, 0.78, 0.56, 0.36), 0.03, 2);
  }
  if (n > 0) {
    // Lower jaw and the hollow of the mouth.
    melt(box(x, v + 0.36, n - 0.2, 0.54, 0.42, 0.32, 0.2), 0.06, 10);
    carve(max(rect(x, v + 0.36, 0.38, 0.24, 0.1), 0.28 - n), 0.04, 11);
    if (v > 0.2) {
      for (const [a, b, c, d, e, f] of jormundCrest) melt(limb(ax, v, n, a, b, c, d, e, f, 0.055, 0.075), 0.02, 3);
      const p = (ax - 0.42) * 0.9 + (v - 0.5) * 0.43, q = (v - 0.5) * 0.9 - (ax - 0.42) * 0.43;
      carve(egg(p, q + 0.02, n - 0.56, 0.25, 0.15, 0.17), 0.04, 2);
      add(egg(p, q + 0.02, n - 0.45, 0.19, 0.12, 0.11), 6);
      if (ax > 0.55) add(egg(every(ax - 0.8, 2, 0.15), every(v - 0.55 + 0.2 * (ax - 0.8), 3, 0.135), n - 0.32 + 0.35 * (ax - 0.7), 0.075, 0.062, 0.1), 8);
      // Brow: one prong straight up, one swept out to the side.
      add(tube(ax, v, n, [0.16, 0.42, 0.62, 0.05, 0.27, 0.62, 0.64, 0.12, 0.38, 0.84, 0.6, 0.15, 0.45, 1.04, 0.6, 0.09, 0.44, 1.2, 0.6, 0.02]), 5);
      add(tube(ax, v, n, [0.32, 0.6, 0.58, 0.08, 0.56, 0.76, 0.52, 0.13, 0.8, 0.8, 0.44, 0.12, 0.98, 0.94, 0.44, 0.05]), 4);
      add(tube(ax, v, n, [0.15, 0.42, 0.62, 0.04, 0.32, 0.34, 0.6, 0.045, 0.52, 0.4, 0.5, 0.045, 0.7, 0.36, 0.44, 0.02]), 7);
      add(tube(ax, v, n, [0.34, 0.35, 0.6, 0.035, 0.5, 0.24, 0.54, 0.015]), 7);
    }
    if (v > -0.2) {
      // Snout, creased across, with flared nostrils.
      melt(limb(x, v, n, 0, 0.6, 0.48, 0, 0.12, 0.78, 0.12, 0.2), 0.03, 9);
      melt(egg(ax - 0.21, v - 0.1, n - 0.76, 0.16, 0.13, 0.15), 0.03, 9);
      if (material() === 9 && dist() < 0.04 && v > 0.14) swell(0.022 * sin(v * 52 + ax * 16));
      carve(egg(ax - 0.22, v - 0.05, n - 0.91, 0.065, 0.055, 0.08), 0.02, 11);
      // The upper lip curls up past the cheeks.
      melt(tube(ax, v, n, [0, -0.06, 0.74, 0.09, 0.26, -0.07, 0.7, 0.14, 0.5, 0.04, 0.58, 0.15, 0.72, 0.22, 0.46, 0.11, 0.88, 0.26, 0.36, 0.04]), 0.02, 10);
    }
    if (v < 0.15) {
      melt(tube(ax, v, n, [0, -0.72, 0.58, 0.11, 0.28, -0.71, 0.56, 0.12, 0.46, -0.56, 0.52, 0.1, 0.5, -0.26, 0.5, 0.08, 0.56, 0.02, 0.48, 0.06]), 0.03, 10);
      for (const [a, b, h, r] of jormundUpper) add(limb(ax, v, n, a, b, 0.63 - 0.4 * a * a, a, b - h, 0.66 - 0.4 * a * a, r, 0.022), 12);
      for (const [a, b, h, r] of jormundLower) add(limb(ax, v, n, a, b, 0.54 - 0.3 * a * a, a, b + h, 0.6 - 0.3 * a * a, r, 0.022), 12);
    }
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#3c1418', gum: '#3a1418', tooth: '#f2eee4' } });

// --- Symbio Keys: Mir ------------------------------------------------------------------------------------
// A shaggy beast grinning out of a round mane, one eye squeezed shut under a tuft, a big round monocle over
// the other.

const mirgrinMouth = [-0.56, -0.2, -0.3, -0.29, 0.06, -0.3, 0.24, -0.2, 0.14, -0.42, -0.1, -0.53, -0.38, -0.46];
const mirgrinLocks = [[-0.42, 0.62, 0.32, 0.09, -0.66, 0.5, 0.32, 0.1, -0.8, 0.26, 0.3, 0.09, -0.8, 0.04, 0.28, 0.02], [0.04, 0.72, 0.36, 0.1, -0.24, 0.52, 0.42, 0.1, -0.44, 0.48, 0.4, 0.07, -0.58, 0.5, 0.36, 0.02], [0.0, 0.94, 0.26, 0.12, 0.4, 0.94, 0.24, 0.12, 0.74, 0.78, 0.18, 0.12, 0.94, 0.5, 0.12, 0.05]];
const mirgrinClips = [2.6, 3.05, 3.5];

model('17342e9c', 'Symbio Keys', 'Mir', 'body mane face tuft mouth tooth disc clip ring lens small horn', { mane: 'body', tuft: 'mane', disc: 'ring', clip: 'ring', small: 'lens', horn: 'disc' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 1.16, 0.1, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (dist() < 0.08 && ax + abs(v) > 0.9) { const u = n > 0.02 || abs(y) > ax ? x : y, w = n > 0.02 ? v : z; swell(0.08 * (scales(u + 0.12 * noise(u * 4, w * 4, 1, 3), w + 0.05 * sin(u * 17), 0.2, 0.3) - 0.4) * smooth(-0.1, 0.15, z)); }
  if (n > -0.4) {
    // The mane: a thick wreath of locks, all combed outwards.
    const p = x + 0.02, q = v + 0.02, R = hypot(p, q), A = atan2(p, -q);
    const d = hypot((R - 0.86) * 1.05, (n - 0.1) * 0.8) - 0.17;
    if (d < 0.14) { const t = (A * 19) / (2 * PI) + 2.6 * (R - 0.7) + 1.5 * noise(p * 2.2, q * 2.2, 1, 4), f = t - floor(t), g = noise(floor(t) * 3.7, 1, 2, 9); add((d - (0.05 + 0.07 * g) * (1 - abs(2 * f - 1) ** 1.5)) * 0.8, 1); } else add(d - 0.09, 1);
    add(egg(x + 0.86, v - 0.62, n - 0.16, 0.12, 0.13, 0.14), 11);
  }
  if (n > 0) {
    for (const l of mirgrinLocks) melt(tube(x, v, n, l), 0.03, 1);
    // A curl on the crown.
    const c = hypot(x + 0.3, v - 0.78);
    if (c < 0.4) { add(egg(x + 0.3, v - 0.78, n - 0.24, 0.29, 0.24, 0.18) - 0.026 * cos(c * 60 - atan2(v - 0.78, x + 0.3)), 1); }
    // Broad face, squashed nose.
    melt(egg(x + 0.12, v + 0.04, n - 0.12, 0.74, 0.7, 0.34), 0.02, 2);
    melt(egg(x + 0.5, v + 0.06, n - 0.34, 0.17, 0.13, 0.13), 0.06, 2);
    melt(egg(x + 0.14, v + 0.0, n - 0.42, 0.2, 0.11, 0.14), 0.05, 2);
    carve(egg(abs(x + 0.14) - 0.085, v + 0.05, n - 0.56, 0.045, 0.04, 0.07), 0.02, 4);
    melt(tube(x, v, n, [-0.3, 0.12, 0.44, 0.03, -0.14, 0.15, 0.5, 0.045, 0.0, 0.12, 0.48, 0.03]), 0.03, 2);
    if (v < 0) {
      // A crooked grin, a plate of teeth, one fang.
      const m = poly(x, v, mirgrinMouth);
      melt(smax(m - 0.05, n - 0.44, 0.08), 0.06, 2);
      carve(max(m, 0.32 - n), 0.03, 4);
      add(smax(max(m + 0.01, -0.39 - 0.1 * (x + 0.2) - v), abs(n - 0.4) - 0.06, 0.03), 5);
      add(limb(x, v, n, -0.4, -0.27, 0.45, -0.41, -0.42, 0.5, 0.06, 0.015), 5);
    }
    // The shut eye and the tuft that covers it.
    carve(tube(x, v, n, [-0.62, 0.16, 0.44, 0.03, -0.46, 0.12, 0.5, 0.035, -0.32, 0.18, 0.5, 0.03]), 0.03, 2);
    add(tube(x, v, n, [-0.16, 0.36, 0.48, 0.06, -0.34, 0.32, 0.52, 0.09, -0.5, 0.2, 0.5, 0.075, -0.6, 0.06, 0.46, 0.05, -0.56, -0.05, 0.44, 0.015]), 3);
    add(tube(x, v, n, [-0.36, 0.36, 0.48, 0.07, -0.58, 0.36, 0.45, 0.065, -0.72, 0.26, 0.38, 0.02]), 3);
    // Monocle: a wide disc, a ring clamped on it, the lens, and a smaller lens on the rim.
    const p = x - 0.42, q = v - 0.3, R = hypot(p, q);
    if (R < 0.85) {
      add(slab(R - 0.5, n, 0.2, 0.52, 0.05), 6);
      add(ring(p, q, (n - 0.58) * 0.8, 0.22, 0.08), 8);
      for (const a of mirgrinClips) add(limb(p, q, n, 0.22 * cos(a), 0.22 * sin(a), 0.61, 0.37 * cos(a), 0.37 * sin(a), 0.55, 0.05, 0.05), 7);
      add(egg(p, q, n - 0.54, 0.17, 0.17, 0.1), 9);
      add(slab(hypot(p - 0.32, q - 0.42) - 0.19, n, 0.3, 0.62, 0.05), 8);
      add(egg(p - 0.32, q - 0.42, n - 0.6, 0.12, 0.12, 0.07), 10);
      add(egg(p - 0.48, q + 0.12, n - 0.44, 0.09, 0.12, 0.12), 11);
    }
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#241618', tooth: '#f0ece2' } });

// --- Symbio Keys: Fenrir ---------------------------------------------------------------------------------
// A wolf lying over the whole key: a spiked mask on top, a coat that hangs to a point at every corner, and
// a rippled chest between two long fangs.

const fenrironeC = cos(0.42), fenrironeS = sin(0.42);
const fenrironeMask = [0, 0.3, 0.12, 0.44, 0.24, 0.42, 0.36, 0.74, 0.5, 0.42, 0.78, 0.5, 0.68, 0.2, 0.96, 0.06, 0.72, -0.1, 0.88, -0.42, 0.6, -0.36, 0.52, -0.66, 0.32, -0.5, 0.16, -0.62, 0, -0.62];
const fenrironeHem = [0, 0.26, 0.26, 0.52, 0.48, 0.3, 0.68, 0.46, 0.8, 0.26, 1, 0.0];

model('c942ec2d', 'Symbio Keys', 'Fenrir', 'body fringe mask patch brow eye nose bead chest ear', { fringe: 'body', patch: 'mask', brow: 'mask', eye: 'brow', nose: 'mask', bead: 'fringe', chest: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), p = y * fenrironeC + (z - 1) * fenrironeS, q = (z - 1) * fenrironeC - y * fenrironeS;
  begin();
  const d = cap(x, y, z, 0.6, 0.16, 0, 1.04);
  add(d, 1);
  if (d > 0.7) return d - 0.45;
  const side = ax > ay, u = side ? y : x, t = min(1, abs(u) / max(ax, ay, 0.01));
  // Under-fur, hanging in strands.
  if (d < 0.1) swell((0.06 * sin(u * 34 + 3 * noise(u * 3, z * 2, 1, 4)) - 0.01) * smooth(0.75, 0.5, z));
  // The coat, with a scalloped hem.
  let hem = 0;
  for (let i = 0; i < 10; i += 2) if (t >= fenrironeHem[i]) { const k = (t - fenrironeHem[i]) / (fenrironeHem[i + 2] - fenrironeHem[i]); hem = lerp(fenrironeHem[i + 1], fenrironeHem[i + 3], k); }
  if (d < 0.3) add(smax(d - 0.075 - 0.03 * cos(t * 24) * smooth(1, 0.5, z), (hem - z) * 0.7, 0.04), 0);
  melt(limb(ax, ay, z, 0.56, 0.58, 1.0, 0.97, 0.99, 0.12, 0.1, 0.035), 0.12, 0);
  // Head on top.
  melt(egg(x, p + 0.02, q + 0.06, 0.74, 0.62, 0.3), 0.12, 0);
  if (y < 0) {
    // Chest between the fangs.
    melt(egg(x, y + 0.56, z - 0.52, 0.5, 0.34, 0.5), 0.06, 8);
    if (material() === 8 && dist() < 0.06) swell(0.036 * sin(hypot(x * 1.15, (z - 0.44) * 0.8) * 44) * smooth(0.95, 0.7, z));
    add(tube(ax, y, z, [0.5, -0.74, 0.78, 0.05, 0.54, -0.88, 0.58, 0.07, 0.56, -0.93, 0.42, 0.055, 0.58, -1.02, 0.22, 0.08]), 7);
  }
  if (q > -0.25) {
    // The mask, bent down over the sides.
    const m = poly(ax, p, fenrironeMask), top = 0.34 - 0.42 * ax * ax - 0.12 * p * p;
    add(smax(m, max(q - top, top - 0.2 - q), 0.05), 2);
    melt(limb(x, p, q, 0, 0.2, 0.31, 0, -0.42, 0.38, 0.08, 0.14), 0.08, 2);
    melt(egg(ax - 0.13, p + 0.52, q - 0.27, 0.17, 0.14, 0.12), 0.05, 2);
    if (q > 0) {
      const a = (ax - 0.36) * 0.9 + (p + 0.02) * 0.43, b = (p + 0.02) * 0.9 - (ax - 0.36) * 0.43;
      paint(max(disc(a - 0.02, b + 0.12, 0.2, 0.12), 0.1 - q), 3);
      carve(egg(a, b, q - 0.36, 0.22, 0.1, 0.12), 0.03, 2);
      add(egg(a, b, q - 0.23, 0.17, 0.075, 0.09), 5);
      add(tube(ax, p, q, [0.14, -0.02, 0.36, 0.05, 0.34, 0.17, 0.36, 0.065, 0.56, 0.24, 0.24, 0.035]), 4);
      add(egg(x, p + 0.42, q - 0.49, 0.14, 0.11, 0.11), 6);
    }
    // Ears behind the brow.
    add(limb(ax, p, q, 0.42, 0.42, 0.06, 0.52, 0.72, 0.24, 0.14, 0.02), 9);
  }
  return dist();
}, { step: 0.55 });

// --- Bowbie: Sealbie -----------------------------------------------------------------------------
// A seal pup's face painted between the layers of a clear key: a white muzzle, round eyes, cheeks out at the edges.

model('4e2bf56', 'Bowbie', 'Sealbie', 'body glass eye glint nose muzzle tongue cheek', { glass: 'body', tongue: 'nose', cheek: 'muzzle' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.09, 0.02, 1.1), 0);
  if (z > 0.98) {
    // The colour stops short of the edge: what is left is clear resin.
    paint(-rect(x, y - 0.0, 0.66, 0.62, 0.14), 1);
    raise(disc(ax - 0.54, y + 0.05, 0.16, 0.1), 0.012, 7);
    raise(rect(x, y + 0.36, 0.085, 0.12, 0.08), 0.012, 6);
    raise(min(disc(ax - 0.14, y + 0.1, 0.2, 0.175), disc(x, y + 0.02, 0.19, 0.18)), 0.03, 5);
    raise(disc(x, y - 0.13, 0.105, 0.075), 0.05, 4);
    raise(disc(ax - 0.37, y - 0.16, 0.1, 0.105), 0.03, 2);
    paint(hypot(x - (x > 0 ? 0.4 : -0.34), y - 0.2) - 0.05, 3);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a1e', glint: '#f4f4f2', nose: '#1c1a1e' } });

// --- Bowbie: Toe Beans ---------------------------------------------------------------------------
// The underside of a cat's paw set into the top of a clear key, with a small painting on the front.

model('31fe8318', 'Bowbie', 'Toe Beans', 'body glass paw bean toe', { glass: 'body', toe: 'bean' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.73, 0.09, 0.02, 1.16), 0);
  if (z > 1.0) {
    paint(-rect(x, y, 0.65, 0.62, 0.14), 1);
    const p = ax < 0.29 ? ax - 0.15 : ax - 0.42, q = y - (ax < 0.29 ? 0.4 : 0.27);
    const toe = disc(p, q, 0.1, 0.12), pad = disc(x, y + 0.14, 0.41, 0.25);
    raise(min(disc(ax - 0.15, y - 0.4, 0.17, 0.18), disc(ax - 0.42, y - 0.27, 0.17, 0.19), rect(x, y + 0.09, 0.58, 0.38, 0.32)), 0.025, 2);
    raise(pad, 0.03, 3);
    raise(toe, 0.03, 4);
  }
  return dist();
}, { step: 0.7 });

// --- Bowbie: Blanks ------------------------------------------------------------------------------
// A plain clear key. What tells one from the next is the little picture cast inside it.

model('dc4d16d7', 'Bowbie', 'Blanks', 'body glass', { glass: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.02, 1.0), 0);
  if (z > 0.85) paint(max(abs(rect(x, y - 0.03, 0.66, 0.66, 0.12)) - 0.028, 0.9 - z), 1);
  return dist();
}, { step: 0.8 });

// --- Keyzen: Vermillion --------------------------------------------------------------------------
// An eagle's head as wide as its key: brows of long feathers from the beak to the back corners, a small eye under
// each, feathered cheeks, and a big hooked beak hanging over the front.

model('1eb0ae85', 'Keyzen', 'Vermillion', 'body crown brow beak mask eye cheek spot line', { crown: 'body', brow: 'body', mask: 'body', cheek: 'body', spot: 'crown', line: 'mask' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const roof = (z - 1.08 - 0.34 * y) * 0.947;
  // The front corners fall away to the cheeks.
  add(smax(smax(cap(x, y, z, 0.86, 0.1, 0, 1.7), roof, 0.12), (0.5 * ax - 0.6 * y + 0.63 * z - 1.13) * 0.98, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.45;
  paint(max(ax - 0.3 - 0.62 * (y + 0.4), 0.9 - z), 1);
  if (dist() < 0.05) {
    // Feathers: fanning out from the beak on top, hanging down on the front.
    if (material() === 1) { const a = atan2(x, y + 0.9), r = hypot(x, y + 0.9), t = r * 3.2 - 0.6 * abs(sin(a * 11)); swell(0.012 * sin(a * 44) + 0.035 * (t - floor(t)) * smooth(0.7, 0.9, r)); }
    else if (y < -0.6 && z < 0.5) swell(0.014 * sin(x * 30 + 6 * ax * z) * smooth(0.5, 0.35, z));
  }
  if (z > 0.2 && y < 0.95) {
    // Skin between the brows and round the base of the beak.
    melt(egg(x, y + 0.3, z - 0.9, 0.42, 0.34, 0.2), 0.06, 4);
    // Cheeks: a fan of feathers swept back below the eye.
    if (ax > 0.25 && y < 0.4) {
      const p = ax - 0.3, q = y + 0.36, a = atan2(q, p), r = hypot(p, q);
      raise(max(r - 0.68 - 0.07 * cos(a * 10), 0.1 - r, a - 0.5, -1.0 - a) * 0.8, 0.055 + 0.022 * sin(a * 30), 6);
    }
    // Eye, then the brow over it with a curl at the inner end.
    carve(ball(ax - 0.62, y + 0.17, z - 1.1, 0.17), 0.06, 8);
    add(ball(ax - 0.6, y + 0.16, z - 0.98, 0.14), 5);
    const w = tube(ax, y, z, [0.33, -0.22, 1.02, 0.13, 0.46, 0.0, 1.07, 0.15, 0.7, 0.2, 1.13, 0.16, 0.85, 0.48, 1.22, 0.14, 0.9, 0.82, 1.35, 0.08]);
    melt(w - (w < 0.05 ? 0.024 * sin(ax * 26 + y * 34) * smooth(0.0, 0.15, y) : 0), 0.03, 2);
    add(ball(ax - 0.36, y + 0.26, z - 1.06, 0.115), 2);
    // Beak: a heavy upper half that hooks over a short lower one.
    if (y < 0.1) {
      add(limb(x, y, z, 0, -0.5, 0.5, 0, -0.86, 0.4, 0.33, 0.16), 3);
      add(tube(x * 0.9, y, z, [0, -0.36, 0.86, 0.31, 0, -0.6, 0.86, 0.33, 0, -0.82, 0.76, 0.3, 0, -0.98, 0.54, 0.2, 0, -1.03, 0.34, 0.12]) - 0.025 * smooth(0.16, 0, ax), 3);
      melt(tube(ax, y, z, [0.2, -0.9, 0.5, 0.05, 0.36, -0.72, 0.58, 0.07, 0.5, -0.54, 0.7, 0.07]), 0.04, 3);
      carve(limb(ax, y, z, 0.2, -0.56, 1.1, 0.24, -0.68, 1.03, 0.045), 0.02, 8);
    }
  }
  if (roof > -0.05) raise(disc(x - 0.02, y - 0.42, 0.12, 0.16), 0.05, 7);
  return dist();
}, { step: 0.65, defaults: { eye: '#ecebe4' } });

// --- Keyzen: Usami -------------------------------------------------------------------------------
// A plump rabbit filling its key, ears straight up, two horn buds, a bow tie and paws resting on the corners.

model('a897a5b5', 'Keyzen', 'Usami', 'body ear horn eye pupil mouth bow bean blush', { ear: 'body', horn: 'bow', pupil: 'eye', mouth: 'bow', bean: 'bow', blush: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const s = smax(smax(cap(x, y, z, 0.94, 0.4, 0, 1.3), egg(x, y, z - 0.2, 1.16, 1.16, 1.06), 0.2), n - 0.56, 0.4);
  add(s, 0);
  if (n > -0.4 && v > 0.4) melt(tube(ax, v, n, [0.39, 0.62, 0.2, 0.17, 0.48, 0.96, 0.26, 0.21, 0.55, 1.17, 0.26, 0.25]), 0.05, 1);
  if (n > 0.1) {
    const f = (d, t = 0.05) => smax(d, s - t, 0.04);
    add(limb(ax, v, n, 0.52, 0.36, 0.42, 0.6, 0.47, 0.46, 0.1, 0.03), 2);
    // Oval eyes that lean outwards, a small curled mouth between them.
    const p = (ax - 0.45) * 0.95 + (v + 0.02) * 0.3, q = (v + 0.02) * 0.95 - (ax - 0.45) * 0.3;
    add(f(disc(p, q, 0.165, 0.215), 0.07), 3);
    paint(max(disc(ax - 0.41, v - 0.03, 0.07, 0.08), 0.2 - n), 4);
    add(f(min(max(abs(hypot(ax - 0.09, v - 0.0) - 0.085) - 0.034, v), line(ax, v, 0.175, 0, 0.2, 0.05, 0.034)), 0.06), 5);
    add(f(disc(ax - 0.68, v + 0.27, 0.105, 0.07), 0.04), 8);
    add(f(bowTie(x, v + 0.4, 0.25) - 0.01, 0.1), 6);
    // Paws: a round lump on each corner, three toes along the top and a pad under them.
    add(egg(ax - 0.78, v + 0.72, n - 0.34, 0.27, 0.25, 0.26), 0);
    add(egg(every(ax - 0.78, 3, 0.15), v + 0.66 + 0.7 * (ax - 0.78) ** 2, n - 0.58 + 0.8 * (ax - 0.78) ** 2, 0.078, 0.078, 0.06), 7);
    add(egg(ax - 0.78, v + 0.85, n - 0.54, 0.14, 0.07, 0.05), 7);
  }
  return dist();
}, { step: 0.7, defaults: {} });

// --- Keyzen: Yongsu V2 ---------------------------------------------------------------------------
// A square-headed puppy with one ear folded down and one up, a tuft on the forehead, its tongue out and its arms
// folded on the front edge.

model('c26f7ff8', 'Keyzen', 'Yongsu V2', 'body ear tuft face eye glint nose tongue cheek arm belly', { ear: 'body', tuft: 'body', face: 'body', glint: 'eye', tongue: 'nose', cheek: 'nose', arm: 'body', belly: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const s = smax(cap(x, y, z, 0.94, 0.26, 0, 1.16), n - 0.4, 0.2);
  add(s, 0);
  if (n > -0.6) {
    // Left ear: a flap lying over the corner. Right ear: a peak with a hollow in it.
    if (x < 0) {
      melt(tube(x, v, n, [-0.3, 0.84, 0.2, 0.14, -0.62, 0.92, 0.2, 0.19, -0.88, 0.72, 0.2, 0.17]), 0.05, 1);
      carve(egg((x + 0.6) * 0.85 - (v - 0.66) * 0.45, (v - 0.66) * 0.85 + (x + 0.6) * 0.45, n - 0.5, 0.22, 0.08, 0.12), 0.08, 1);
    } else {
      melt(limb(x, v, n, 0.6, 0.62, 0.06, 0.8, 1.18, 0.12, 0.3, 0.07), 0.07, 1);
      carve(egg((x - 0.64) * 0.95 - (v - 0.82) * 0.3, (v - 0.82) * 0.95 + (x - 0.64) * 0.3, n - 0.42, 0.1, 0.2, 0.14), 0.08, 1);
    }
  }
  if (n > 0) {
    const f = (d, t = 0.05) => smax(d, dist() - t, 0.04);
    // The lower half of the face swells out into two soft jowls.
    melt(egg(ax - 0.3, v + 0.24, n - 0.32, 0.44, 0.24, 0.2), 0.08, 3);
    paint(max(min(disc(ax - 0.3, v + 0.3, 0.42, 0.28), disc(ax - 0.62, v + 0.18, 0.27, 0.23)), 0.1 - n), 3);
    paint(max(ax - 0.42, v + 0.46), 10);
    add(f(min(line(x, v, -0.12, 0.62, 0.0, 0.5, 0.05), line(x, v, 0.02, 0.66, 0.02, 0.5, 0.06), line(x, v, 0.12, 0.58, 0.03, 0.49, 0.04)), 0.05), 2);
    add(f(disc(ax - 0.42, v - 0.14, 0.165, 0.215), 0.05), 4);
    paint(max(min(disc(ax - 0.44 + 0.06, v - 0.22, 0.075, 0.08), disc(ax - 0.42 - 0.05, v - 0.04, 0.04, 0.045)), 0.2 - n), 5);
    add(egg(x, v + 0.0, n - 0.5, 0.125, 0.08, 0.07), 6);
    add(egg(x, v + 0.4, n - 0.49, 0.13, 0.12, 0.07), 7);
    add(f(disc(ax - 0.72, v + 0.2, 0.09, 0.075), 0.04), 8);
    // Arms folded in from the corners.
    melt(tube(ax, v, n, [0.98, -0.52, 0.16, 0.15, 0.84, -0.74, 0.34, 0.17, 0.46, -0.8, 0.44, 0.12]), 0.05, 9);
  }
  return dist();
}, { step: 0.7, defaults: {} });

// --- rtg_caps_: LogJam ---------------------------------------------------------------------------
// A boxy monster with one big eye on top, four little ones beside it, and a log jammed crosswise in its mouth.

model('dbcb3bd7', 'rtg_caps_', 'LogJam', 'body eye pupil lip tooth log core ear', { lip: 'body', core: 'log', ear: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.94, 0.08, 0, 1.24), n - 0.42, 0.12), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (v > -0.1) {
    // The eye pushes up a fold of skin; two small eyes on each side.
    melt(egg(x, v - 0.5, n - 0.3, 0.56, 0.42, 0.26), 0.12, 0);
    add(ball(x, v - 0.64, n - 0.46, 0.31), 1);
    paint(max(hypot(x - 0.03, v - 0.61) - 0.12, 0.5 - n), 2);
    add(ball(ax - 0.62, v - 0.78, n - 0.38, 0.13), 1);
    add(ball(ax - 0.75, v - 0.58, n - 0.4, 0.125), 1);
  }
  if (dist() < 0.05 && material() === 0) swell(0.03 * (noise(x * 5, y * 5, z * 5, 3) - 0.5) + 0.012 * sin(z * 24 + 5 * noise(x * 3, y * 3, z * 3, 8)) * smooth(0.6, 0.9, ax));
  // Ears are flat rings on the sides.
  add(max(hypot(hypot(y - 0.2, z - 0.7) - 0.16, (ax - 0.97) * 0.8) - 0.07, 0.9 - ax), 7);
  if (v < 0.4 && n > -0.3) {
    // Mouth, with a lip rolled round it.
    const o = rect(x, v + 0.55, 0.9, 0.45, 0.14);
    carve(max(o, 0.0 - n), 0.04, 3);
    add(hypot(max(abs(o) - 0.02, 0), n - 0.42) - 0.07, 3);
    // The brow hangs over it in a thick fold.
    melt(limb(x, v, n, -0.78, 0.04, 0.4, 0.78, 0.04, 0.4, 0.14), 0.08, 0);
    // The log, with a cut branch pointing out at the front right.
    let g = smax(limb(x, v, n, -0.6, -0.52, 0.34, 0.66, -0.54, 0.34, 0.35), abs(x) - 0.87, 0.06);
    g = smin(g, limb(x, v, n, 0.66, -0.66, 0.4, 0.78, -0.8, 0.62, 0.2, 0.18), 0.1);
    if (g < 0.07) g -= 0.03 * sin(v * 32 + 8 * noise(x * 2, v * 3, 1, 5)) * (1 - smooth(0.6, 0.7, n) * smooth(0.5, 0.62, x));
    add(g, 5);
    paint(max(hypot(x - 0.8, v + 0.82) - 0.085, 0.66 - n), 6);
    paint(max(hypot(v + 0.53, n - 0.34) - 0.2, 0.84 - ax), 6);
    // Two fangs over it, blunt teeth under it.
    add(limb(x < -0.04 ? x + 0.4 : x - 0.32, v, n, 0, -0.06, 0.66, 0, -0.4, 0.78, 0.115, 0.045), 4);
    add(box(every(x + 0.08, 2, 0.32), v + 0.96, n - 0.42, 0.14, 0.08, 0.1, 0.03), 4);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1f0ec', tooth: '#f1f0ec', pupil: '#17151a' } });

// --- rtg_caps_: Old Birdo ------------------------------------------------------------------------
// An old bird with hollow eyes in thick round rims, a beak that covers most of its front and wings folded down the sides.

const birdoBeak = [-0.5, 0.58, 0.03, 0.58, 0.36, 0.18, 0.4, -0.06, 0.3, -0.52, 0.17, -0.86, 0.05, -0.97, -0.5, -0.97];

model('eaecaf2c', 'rtg_caps_', 'Old Birdo', 'body rim socket beak under wing', { rim: 'body', socket: 'body', beak: 'body', under: 'beak', wing: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.24, 0, 1.24), n - 0.36, 0.3), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (n > -0.45) {
    // Goggle eyes: a thick rim round a shallow dish.
    const p = (ax - 0.45) * 0.94 + (v - 0.66) * 0.34, q = (v - 0.66) * 0.94 - (ax - 0.45) * 0.34;
    melt(egg(p, q, n - 0.2, 0.44, 0.37, 0.3), 0.08, 1);
    carve(egg(p, q, n - 0.58, 0.29, 0.235, 0.26), 0.05, 2);
    melt(limb(x, v, n, 0, 0.84, 0.3, 0, 0.5, 0.46, 0.12, 0.1), 0.06, 1);
  }
  if (n > 0) {
    // Lower half of the beak, a gap, then the broad upper half: flat on top with steep sides.
    const k = poly(ax, v, birdoBeak);
    melt(smax(k - 0.05, n - 0.5, 0.06), 0.04, 4);
    add(smax(smax(k + 0.35 * (n - 0.6), n - 0.77 + 0.06 * v + 0.4 * x * x, 0.03), 0.55 - n, 0.04), 3);
    melt(smax(k + 0.05, n - 0.6, 0.02), 0.02, 4);
  }
  // Wings lie along the sides and end in three feathers that stand off the front corners.
  if (ax > 0.4) {
    melt(limb(ax, v, n, 0.8, 0.24, 0.08, 0.9, -0.2, 0.12, 0.12, 0.2), 0.06, 5);
    for (let i = 0; i < 3; i++) melt(limb(ax, v, n, 0.8 + 0.05 * i, -0.06, 0.26 - 0.07 * i, 0.76 + 0.125 * i, -0.62 - 0.15 * i, 0.41 - 0.12 * i, 0.19, 0.08), i ? 0.015 : 0.1, 5);
  }
  return dist();
}, { step: 0.65 });

// --- rtg_caps_: Walter ---------------------------------------------------------------------------
// A tired old man's face on a square key: brush eyebrows over round eyes, a nose like a brick and a wide moustache.

model('1d7af084', 'rtg_caps_', 'Walter', 'body brow eye nose stache crease', { brow: 'body', eye: 'body', nose: 'body', stache: 'brow', crease: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.1, 0, 1.14), n - 0.4, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (n > -0.5) {
    if (dist() < 0.06 && n > 0.05) {
      // Sagging skin runs down and outwards from the eyes.
      const a = ax * 0.92 - v * 0.38, w = smooth(0.42, 0.55, ax) * smooth(0.5, 0.35, v) * smooth(-0.75, -0.45, v);
      swell(0.034 * w * sin(a * 34 + 3 * noise(x * 3, v * 3, 1, 4)));
    }
    // Eyes in deep corners beside the nose, a bag under each.
    carve(egg(ax - 0.46, v - 0.6, n - 0.46, 0.27, 0.2, 0.16), 0.08, 5);
    melt(tube(ax, v, n, [0.3, 0.38, 0.36, 0.05, 0.5, 0.33, 0.36, 0.06, 0.7, 0.42, 0.3, 0.05]), 0.05, 0);
    add(ball(ax - 0.48, v - 0.55, n - 0.45, 0.185), 2);
    // Brows: thick arched brushes that stand up over the back edge.
    const b = tube(ax, v, n, [0.2, 0.82, 0.54, 0.14, 0.44, 0.96, 0.48, 0.18, 0.78, 0.82, 0.32, 0.14]);
    add(b - (b < 0.05 ? 0.028 * sin(ax * 50 + v * 6) : 0), 1);
  }
  if (n > 0) {
    // Nose: a wedge with a flat front, wider and higher towards the bottom.
    const w = 0.19 + 0.17 * smooth(0.85, 0.0, v), t = 0.6 + 0.22 * smooth(0.9, 0.0, v);
    add(smax(smax((ax - w - 0.5 * (t - n)) * 0.86, n - t, 0.03), max(-0.02 - 0.4 * (t - n) - v, v - 0.92), 0.04), 3);
    // Moustache, combed straight down, and the lip under it.
    const m = smax(tube(ax, v, n, [0, -0.3, 0.46, 0.28, 0.36, -0.33, 0.44, 0.27, 0.6, -0.4, 0.4, 0.2]), abs(v + 0.3 + 0.24 * ax * ax) - 0.24 - 0.03 * sin(x * 17), 0.06);
    add(m - (m < 0.05 ? 0.028 * sin(x * 44 + 3 * sin(x * 5 + v * 3)) : 0), 4);
    melt(limb(ax, v, n, 0, -0.67, 0.44, 0.36, -0.7, 0.4, 0.105, 0.07), 0.04, 0);
    carve(limb(ax, v, n, 0, -0.83, 0.45, 0.36, -0.83, 0.43, 0.04), 0.03, 5);
  }
  return dist();
}, { step: 0.6 });

// --- Unknown Keycaps: Poser “BrainHead” -----------------------------------------------------------
// The Poser in a cap moulded like a brain: ridges running back over it in rows, a clear brim, round eyes behind
// thick glasses, tongue out under the moustache, hands standing up in very wide sleeves.

model('b0014793', 'Unknown Keycaps', 'Poser “BrainHead”', 'body hat brim glass eye pupil stache beard hand sleeve tongue collar', { brim: 'hat', beard: 'stache', hand: 'body', collar: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.34, 0, 1.02), n - 0.2, 0.3), 7);
  if (dist() > 0.9) return dist() - 0.6;
  if (dist() < 0.04) swell(0.016 * sin(x * 24 + y * 9) * sin(z * 25 + y * 19));
  if (z > 0.1) {
    add(egg(x, v + 0.22, n - 0.06, 0.8, 0.78, 0.46), 0);
    // The cap: rows of folds from front to back, with a seam ridge between them.
    const dome = smax(smax(egg(x, v - 0.38, n + 0.06, 0.95, 0.64, 0.7), 0.26 - v, 0.08), n - 0.5 + 0.35 * (v - 0.4), 0.2);
    add(dome, 1);
    if (dome < 0.05 && material() === 1) {
      const r = round(x / 0.38), c = x - 0.38 * r;
      swell(0.035 * smooth(0.07, 0.02, abs(c)) + 0.026 * sin(v * 24 - n * 14 + r * 2.4) * smooth(0.05, 0.1, abs(c)));
    }
    add(smax(rect(x, v - 0.42, 0.94, 0.15, 0.08), abs(n - 0.46 + 0.14 * x * x) - 0.2, 0.06), 2);
    if (n > 0) {
      const p = ax - 0.4, q = v - 0.0;
      // Round eyes, both turned the same way.
      add(egg(p, q, n - 0.46, 0.24, 0.23, 0.16), 4);
      paint(max(disc(x > 0 ? x - 0.47 : x + 0.33, q + 0.03, 0.09, 0.095), 0.45 - n), 5);
      add(smax(abs(rect(p, q, 0.36, 0.28, 0.16)) - 0.055, abs(n - 0.54 + 0.18 * ax * ax) - 0.08, 0.04), 3);
      add(limb(x, v, n, -0.06, 0.06, 0.6, 0.06, 0.06, 0.6, 0.07), 3);
      add(ball(ax - 0.9, v - 0.15, n - 0.44, 0.1), 3);
      // Nose, moustache, tongue.
      melt(egg(x, v + 0.27, n - 0.52, 0.085, 0.14, 0.13), 0.04, 0);
      melt(egg(ax - 0.09, v + 0.36, n - 0.52, 0.07, 0.05, 0.08), 0.03, 0);
      add(egg(x + 0.02, v + 0.71, n - 0.5, 0.115, 0.17, 0.09), 10);
      const m = tube(ax, v, n, [0, -0.47, 0.55, 0.095, 0.2, -0.5, 0.52, 0.11, 0.42, -0.63, 0.42, 0.075]);
      add(m - (m < 0.04 ? 0.016 * sin(x * 36) * sin(v * 30) : 0), 6);
      add(tube(ax, v, n, [0, -1.02, 0.34, 0.07, 0.36, -0.96, 0.3, 0.07, 0.6, -0.82, 0.2, 0.06]), 11);
    }
    // Wide sleeves open towards the front, a hand standing in each.
    if (ax > 0.4) {
      const u = limb(ax, v, n, 0.84, -0.96, 0.0, 0.84, -0.62, 0.42, 0.2, 0.325), cut = (v + 0.6) * 0.1 + (n - 0.56);
      add(max(u, cut), 9);
      carve(limb(ax, v, n, 0.84, -0.64, 0.42, 0.84, -0.6, 0.8, 0.23, 0.25), 0.02, 9);
      add(egg(ax - 0.84, v + 0.66, n - 0.38, 0.19, 0.12, 0.15), 8);
      add(limb(every(ax - 0.84, 4, 0.1), v, n, 0, -0.66, 0.42, 0, -0.46 - 0.9 * (ax - 0.84) ** 2, 0.52, 0.06, 0.054), 8);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1efec', pupil: '#17151a', stache: '#3c2c24', tongue: '#f04c9c' } });

// --- Unknown Keycaps: Stoner “PlainHead” ----------------------------------------------------------
// The Stoner's face on the front of a plain clear key with a drawing under the top: glasses, heavy lids, a ring in
// the nose, a cigarette in the moustache, a ribbed collar and two bony hands.

model('2726f8af', 'Unknown Keycaps', 'Stoner “PlainHead”', 'body top face glass eye lid pupil ring stache smoke hand sleeve collar base', {
  top: 'body', glass: 'face', lid: 'face', ring: 'smoke', hand: 'face', sleeve: 'face', collar: 'face', base: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.74, 0.08, 0.02, 1.28), n - 0.5, 0.08), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (z > 1.2) paint(rect(x, y - 0.24, 0.6, 0.46, 0.1), 1);
  if (z < 0.22) paint(z - 0.2, 13);
  if (n > 0) {
    // The face stands on the front of the key and hangs a little over its sides.
    add(smax(smax(rect(x, v + 0.2, 0.94 - 0.16 * smooth(-0.3, -0.9, v), 0.68, 0.4), n - 0.56 + 0.2 * x * x, 0.12), v - 0.3, 0.1), 2);
    melt(egg(x, v + 0.7, n - 0.46, 0.44, 0.19, 0.26), 0.08, 2);
    const c = tube(ax, v, n, [0, -0.96, 0.4, 0.09, 0.34, -0.92, 0.38, 0.09, 0.62, -0.78, 0.32, 0.08]);
    add(c - 0.015 - (c < 0.07 ? 0.012 * sin(x * 42) : 0), 12);
    const p = ax - 0.45, q = v - 0.12, d = hypot(p, q, n - 0.42);
    add(d - 0.33, 4);
    paint(max(hypot(p + 0.03, q + 0.07) - 0.1, 0.48 - n), 6);
    add(max(d - 0.365, 0.03 - q + 0.12 * p), 5);
    const g = rect(p, q, 0.42, 0.38, 0.26) + 0.05 * q;
    add(smax(abs(g) - 0.06, abs(n - 0.62 + 0.16 * ax * ax) - 0.1, 0.04), 3);
    add(box(x, v - 0.28, n - 0.64, 0.1, 0.075, 0.1, 0.03), 3);
    add(ball(ax - 0.95, v - 0.36, n - 0.48, 0.1), 3);
    add(limb(ax, v, n, 0.95, 0.28, 0.36, 1.0, -0.3, 0.0, 0.08, 0.1), 3);
    // Nose with a ring through it.
    add(limb(x, v, n, 0, 0.0, 0.58, 0, -0.22, 0.74, 0.08, 0.12), 2);
    melt(egg(ax - 0.11, v + 0.26, n - 0.68, 0.08, 0.075, 0.09), 0.04, 2);
    add(hypot(hypot(x + 0.17, v + 0.2) - 0.085, n - 0.78) - 0.045, 7);
    // Moustache over a pouting lip, cigarette in the corner.
    add(tube(ax, v, n, [0, -0.38, 0.7, 0.1, 0.17, -0.41, 0.69, 0.14, 0.4, -0.53, 0.56, 0.085]) - 0.016 * sin(ax * 34 + v * 12), 8);
    add(limb(ax, v, n, 0, -0.6, 0.6, 0.22, -0.57, 0.56, 0.065, 0.045), 2);
    add(limb(x, v, n, 0.2, -0.53, 0.64, 0.27, -0.59, 0.84, 0.085, 0.085), 9);
  }
  // Sleeves stand out of the front corners; the hands hang limp.
  if (ax > 0.4 && y < 0.3) {
    const s = limb(ax, v, n, 0.84, -0.82, 0.08, 0.86, -0.56, 0.42, 0.2, 0.24);
    add(max(s, (v + 0.56) * 0.5 + (n - 0.42) * 0.86 - 0.1), 11);
    carve(ball(ax - 0.87, v + 0.5, n - 0.54, 0.175), 0.02, 11);
    add(limb(ax, v, n, 0.86, -0.54, 0.44, 0.88, -0.4, 0.62, 0.1, 0.11), 10);
    for (let i = 0; i < 3; i++) add(tube(ax, v, n, [0.86 + 0.04 * i, -0.36 - i * 0.05, 0.66, 0.06, 0.88 + 0.1 * i, -0.2 - i * 0.08, 0.72, 0.055, 0.88 + 0.13 * i, -0.05 - i * 0.12, 0.66, 0.05]), 10);
    add(limb(ax, v, n, 0.82, -0.42, 0.62, 0.72, -0.3, 0.76, 0.055, 0.05), 10);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#ecebe4', pupil: '#17151a', stache: '#d8d6d0', smoke: '#f1efec' } });
