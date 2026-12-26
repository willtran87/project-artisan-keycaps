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

// --- GTB: 3D2U ----------------------------------------------------------------------------------------
// A plain two-unit key with a pair of cardboard 3D glasses folded over it: the bar lies along the top, notched for the
// nose, its arms go down over both ends, and each window holds a glossy pane.

const W3GLASS = [-1, 0.61, 3, 0.61, 3, -0.5, 1.72, -0.5, 1.62, -0.74, 0.5, -0.74, 0.25, -0.31, 0.14, -0.22, -1, -0.22];
/** `art` draws on a pane: side is -1 or 1, p and q run from its middle. */
const w3Glasses = (art) => (x, y, z) => {
  const ax = abs(x), h = 2.0533;
  begin();
  add(long(x, y, z, h, 0.77, 0.06, 0, 0.96), 0);
  const b = dist();
  if (b > 0.2 || z < 0.3) return b > 0.2 ? b - 0.1 : b;
  add(smax(smax(b - 0.095, poly(ax, y, W3GLASS), 0.04), 0.44 - z, 0.04), 1);
  if (z > 0.8 && ax < 1.7) {
    const p = ax - 0.95, q = y + 0.06, d = rect(p, q, 0.6, 0.45, 0.1);
    carve(max(d, 0.985 - z), 0.02, 1);
    add(smax(d + 0.015, z - 1.05 + 0.08 * p * p + 0.15 * q * q, 0.03), x < 0 ? 2 : 3);
    if (art && d < 0 && material() > 1) art(p * sign(x), q, sign(x));
  }
  return dist();
};
/** One arm of a spiral, wound the other way round on the other side. */
const w3Spiral = (p, q, side) => { const a = atan2(q, -p * side) / (2 * PI) - hypot(p, q) / 0.27 + 0.4; paint(abs(a - floor(a) - 0.5) - 0.25, 4); };
/** A sun over the sea, with a palm tree in front of it. */
const w3Palm = (p, q) => {
  const v = q + 0.02, u = abs(p - 0.05);
  paint(max(hypot(p, v) - 0.41, v < -0.1 ? 0.035 - abs(((v + 1.03) % 0.14) - 0.07) : -1), 4);
  if (u < 0.32 && v < 0.34) paint(min(line(p, v, 0.0, -0.42, 0.05, 0.1, 0.034), line(u, v, 0, 0.12, 0.16, 0.25, 0.034), line(u, v, 0.02, 0.12, 0.22, 0.05, 0.034)), 5);
};

cast('895d1ab2', 'GTB', '3D2U', 'body frame left right ink palm', { frame: 'body', left: 'frame', right: 'left', ink: 'left', palm: 'left' }, () => w3Glasses(), {
  step: 0.8,
  shapes: {
    palm: { map: w3Glasses(w3Palm), of: (name, at) => at === 7 },
    spiral: { map: w3Glasses(w3Spiral), of: (name, at) => at === 8 || at === 10 },
    rings: { map: w3Glasses((p, q) => { const r = hypot(p, q) / 0.15; paint(max(abs(r - floor(r) - 0.5) - 0.25, hypot(p, q) - 0.52), 4); }), of: (name, at) => at === 11 },
  },
});

// --- Hunger Work Studio: Space Bear -------------------------------------------------------------------
// A space bar in relief: a planet with its continents, cut off by the back edge, a bear in full stride towards the right,
// one forepaw reaching out over the front edge, and two four-pointed stars.

const W3LAND = [
  [-5.2, 0.9, -4.88, 0.9, -5.0, 0.55, -5.12, 0.38, -5.22, 0.33, -5.25, 0.1, -5.35, -0.15, -5.46, 0.0, -5.48, 0.3, -5.38, 0.6],
  [-4.54, 0.9, -3.96, 0.9, -3.87, 0.5, -4.05, 0.35, -4.2, 0.1, -4.5, -0.28, -4.58, -0.1, -4.55, 0.13, -4.7, 0.3, -4.55, 0.46],
];
const w3Star = (x, y, w, h) => ((abs(x) / w) ** 0.62 + (abs(y) / h) ** 0.62) ** 1.613 * 0.14 - 0.14;

cast('f22dff90', 'Hunger Work Studio', 'Space Bear', 'body bear planet land star haunch post eye', { bear: 'body', planet: 'bear', land: 'planet', star: 'bear', haunch: 'bear', post: 'body', eye: 'bear' }, (h) => (x, y, z) => {
  begin();
  add(bar(x, y, z, h, 0.77, 0.05, 0.03, 1.0), 0);
  if (z < 0.45 || dist() > 0.5) return z < 0.45 ? dist() : dist() - 0.3;
  if (z > 0.9) paint(min(hypot(x + 5.68, y + 0.02), hypot(x - 4.72, y + 0.02), hypot(x - 5.72, y + 0.02)) - 0.25, 6);
  if (x < -3.6) {
    const r = hypot(x + 4.68, y - 0.2);
    if (r < 1) {
      add(smax(egg(x + 4.68, y - 0.2, z - 0.96, 0.83, 0.83, 0.19), y - 0.74, 0.04), 2);
      const d = min(poly(x, y, W3LAND[0]), poly(x, y, W3LAND[1]), disc(x + 4.9, y + 0.42, 0.28, 0.15));
      if (material() === 2 && dist() < 0.1) { paint(d, 3); swell(0.05 * smooth(0.03, -0.05, d)); }
    }
  } else if (x > 4) {
    raise(min(w3Star(x - 4.72, y - 0.2, 0.4, 0.5), w3Star(x - 5.72, y + 0.12, 0.33, 0.38)), 0.07, 4, 0.03);
  } else if (x > -2.2 && x < 3.4) {
    const f = z - 1.0;
    // The legs on the far side first, then the trunk, the near legs, and the head.
    add(tube(x, y, f, [-1.05, 0.34, 0.02, 0.17, -1.6, 0.3, 0.02, 0.13, -1.74, -0.08, 0.03, 0.13]), 1);
    add(tube(x, y, f, [1.3, -0.26, 0.0, 0.24, 1.84, -0.54, 0.0, 0.22, 2.3, -0.8, -0.08, 0.19]), 1);
    add(smax(egg(x - 0.55, y - 0.16, f, 1.45, 0.6, 0.25), y - 0.74, 0.05), 1);
    melt(egg(x - 1.3, y - 0.12, f - 0.03, 0.72, 0.64, 0.28), 0.08, 1);
    add(egg(x + 0.5, y - 0.18, f - 0.02, 0.6, 0.58, 0.31), 5);
    melt(limb(x, y, f, -0.86, 0.1, 0.05, -1.22, -0.3, 0.06, 0.28, 0.2), 0.08, 5);
    melt(limb(x, y, f, -1.22, -0.3, 0.06, -1.24, -0.56, 0.04, 0.2, 0.19), 0.04, 5);
    melt(egg(x + 1.02, y - 0.6, f, 0.13, 0.13, 0.13), 0.05, 5);
    add(tube(x, y, f, [1.0, 0.12, 0.05, 0.36, 0.76, -0.4, 0.05, 0.28, 0.6, -0.78, -0.04, 0.22]), 1);
    add(egg(x - 1.98, y - 0.22, f - 0.05, 0.62, 0.44, 0.3), 1);
    melt(limb(x, y, f, 2.2, 0.2, 0.08, 2.84, 0.17, 0.05, 0.3, 0.2), 0.08, 1);
    melt(limb(x, y, f, 1.7, 0.46, 0.2, 1.52, -0.36, 0.16, 0.12, 0.08), 0.05, 1);
    melt(egg(x - 1.76, y - 0.56, f - 0.2, 0.18, 0.15, 0.12), 0.04, 1);
    carve(ball(x - 2.42, y - 0.36, f - 0.3, 0.075), 0.02, 7);
    if (dist() < 0.05 && material() !== 0) swell(0.012 * sin(9 * (y + 0.5 * x) + 5 * noise(x * 4, y * 4, z * 4, 5)));
  }
  return dist();
}, { step: 0.8 });

// --- Jelly Key: The First Frontier --------------------------------------------------------------------
// A plain black space bar with the maker's mark on the right: a white seal and the name in handwriting.

const W3SCRIPT = [
  [3.42, -0.3, 3.58, 0.18, 3.52, -0.02], [3.58, 0.18, 3.36, -0.32], [3.62, -0.04, 3.72, 0.06, 3.66, -0.1, 3.8, -0.08],
  [3.8, -0.08, 4.0, 0.3, 3.92, -0.08], [3.96, -0.08, 4.18, 0.32, 4.1, -0.08], [4.24, 0.06, 4.28, -0.06, 4.4, 0.06, 4.24, -0.34],
  [4.52, -0.1, 4.68, 0.34], [4.56, 0.0, 4.74, 0.06, 4.66, 0.0, 4.78, -0.1], [4.84, -0.02, 4.96, 0.06, 4.88, -0.1, 5.04, -0.06],
  [5.06, 0.06, 5.12, -0.06, 5.24, 0.06, 5.08, -0.34],
];
cast('7dc36099', 'Jelly Key', 'The First Frontier', 'body mark script', { script: 'mark' }, (h) => (x, y, z) => {
  begin();
  add(bar(x, y, z, h, 0.68, 0.03, 0.02, 1.02), 0);
  if (z > 0.9 && x > 2 && dist() < 0.05) {
    const u = x - 2.72, v = y - 0.04, r = hypot(u, v);
    // The seal: a dark figure in a white disc, bright below.
    paint(max(r - 0.37, -max(hypot(u, v - 0.02) - 0.22, -hypot(u - 0.05, v + 0.22) + 0.16)), 1);
    for (const s of W3SCRIPT) for (let i = 0; i < s.length - 2; i += 2) paint(line(x, y - 0.04, s[i], s[i + 1], s[i + 2], s[i + 3], 0.03), 2);
  }
  return dist();
}, { step: 0.9 });

// --- Gaia’s Creature: Otter Mom & Son -----------------------------------------------------------------
// A mother otter afloat on her back in a block of clear resin, her head filling the left end and both paws held up to
// the pup asleep across her belly. Her feet stick out of the weed at the right end.

const W3DAISY = [-1.62, 0.42, -0.5, 0.22, 0.66, 0.26, 1.86, 0.34, 1.2, 0.5, -1.0, 0.52];
/** Fur combed away from (cx, cy): fine ridges, broken up into tufts. */
const w3Fur = (x, y, z, cx, cy, n, h) => {
  const u = x - cx, v = y - cy, r = hypot(u, v, z - 1.2);
  swell(h * sin(atan2(v, u) * n + 2.4 * sin(r * 11 + 5 * noise(x * 3, y * 3, z * 3, 6))));
};
/** The mother's near and far arm, held up; `glove` is a paw without claws. */
const w3Arm = (x, y, Z, cx, cy, arm, hand, claw) => {
  const u = x - cx, v = y - cy, z = Z + 0.34;
  if (hypot(u, v) > 0.5) return;
  melt(limb(u, v, z, -0.04, 0, 0.7, 0.02, 0.02, 1.2, 0.26, 0.21), 0.05, arm);
  if (material() === arm && dist() < 0.05) swell(0.014 * sin(u * 46 + 3 * v));
  melt(egg(u - 0.05, v - 0.04, z - 1.37, 0.17, 0.17, 0.15), 0.04, hand);
  if (claw) for (let i = -1; i < 2; i++) add(ball(u - 0.05 - 0.11 * i, v + 0.02, z - 1.49 + 0.02 * i * i, 0.05), claw);
};
/** The pup: its big round head on her chest, back arched, hind foot and tail hanging down her side. */
const w3Pup = (x, y, z, bros) => {
  const f = bros ? z + 0.1 : z;
  if (x < -0.65 || x > 1.95 || f < 0.7) return;
  add(egg(x - 0.86, y - 0.06, f - 1.38, 0.68, 0.56, 0.48), 11);
  melt(egg(x - 1.08, y + 0.3, f - 1.2, 0.36, 0.3, 0.34), 0.08, 11);
  melt(limb(x, y, f, 0.4, -0.3, 1.32, 0.42, -0.5, 1.06, 0.17, 0.13), 0.06, 11);
  if (material() === 11 && dist() < 0.05) w3Fur(x, y, f, 0.1, 0, 40, 0.006);
  melt(limb(x, y, f, 1.42, -0.26, 1.24, 1.58, -0.7, 0.94, 0.2, 0.13), 0.08, 17);
  add(egg(x - 0.66, y + 0.55, f - 1.07, 0.2, 0.12, 0.09), 16);
  add(egg(x + 0.04, y + 0.02, f - 1.41, 0.55, 0.54, 0.46), 11);
  if (x > 0.75 || dist() > 0.4) return;
  // Its face looks past the mother's paw, down and to the left: q runs across it, w out of it.
  const q = 0.88 * (x + 0.04) - 0.475 * (y + 0.02), w = -0.475 * (x + 0.04) - 0.88 * (y + 0.02);
  if (bros) {
    // Dressed up as a green dinosaur: white cheeks, a soft snout and three red spines.
    add(egg(q, w - 0.46, f - 1.22, 0.27, 0.2, 0.16), 11);
    if (material() === 11) paint(min(ball(x + 0.02, y + 0.36, f - 1.74, 0.15), ball(x + 0.24, y + 0.48, f - 1.48, 0.15), max(f - 1.18, y + 0.2)), 20);
    add(min(ball(x + 0.36, y - 0.26, f - 1.78, 0.1), ball(x + 0.52, y - 0.12, f - 1.64, 0.12), ball(x + 0.56, y + 0.08, f - 1.5, 0.1)), 32);
  } else {
    add(egg(q, w - 0.49, f - 1.35, 0.23, 0.16, 0.14), 21);
    add(egg(q, w - 0.6, f - 1.45, 0.115, 0.09, 0.09), 14);
    // Eyes shut.
    const e = abs(q) - 0.25;
    if (w > 0 && material() === 11) paint(max(abs(f - 1.56 - 3 * e * e) - 0.036, abs(e) - 0.12), 15);
    if (f > 1.7 && material() === 11) paint(disc(x - 0.02, y - 0.1, 0.17, 0.15), 13);
  }
  add(egg(x - 0.4, y + 0.3, f - 1.54, 0.19, 0.18, 0.26), 12);
  if (material() === 12 && !bros && dist() < 0.04) swell(0.012 * sin(x * 50 + 8 * f));
};
/** Her face, turned up and a little away: eyes, nose, and two whiskers on each cheek. */
const w3Eyes = (x, ay) => (z) => add(egg(x + 1.18, ay - 0.29, z - 1.31, 0.1, 0.095, 0.1), 7);

const w3Otter = (x, y, z) => {
  const h = 2.3166, ay = abs(y - 0.08);
  begin();
  add(long(x, y, z, h, 0.92, 0.02, 0.08, 0.78), 0);
  if (dist() > 1.2) return dist() - 1.0;
  if (dist() < 0.04) {
    swell(0.012 * noise(x * 3, y * 3, z * 3, 2));
    if (x > 1.55) paint(1.86 + 0.5 * (noise(x * 3, y * 3, z * 3, 4) - 0.5) - x, 1);
    paint(min(ball(x + 2.2, y + 0.9, z - 0.1, 0.42), ball(x + 2.2, y - 0.8, z - 0.4, 0.3)) + 0.3 * (noise(x * 5, y * 5, z * 5, 7) - 0.5), 3);
    if (y < -0.8) for (let i = 0; i < 12; i += 2) { const u = x - W3DAISY[i], v = z - W3DAISY[i + 1], r = hypot(u, v); if (r < 0.2) paint(r - 0.13 * (0.75 + 0.25 * cos(5 * atan2(v, u) + i)), 2); }
    if (x < -2) { const u = y + 0.6, v = z - 0.55, r = hypot(u, v); if (r < 0.2) paint(r - 0.13 * (0.75 + 0.25 * cos(5 * atan2(v, u))), 2); }
  }
  if (z < 0.4) return dist();
  // Trunk, with a pale belly, then feet and weed.
  add(egg(x - 0.42, y, z - 0.55, 1.6, 0.82, 0.58), 4);
  if (dist() < 0.05 && material() === 4) { paint(disc(x - 0.1, y, 1.0, 0.95), 5); if (x > 0) swell(0.007 * sin(y * 40 + 4 * sin(x * 7))); }
  if (x > 1.2) {
    add(egg(x - 1.84, y - 0.44, z - 1.0, 0.2, 0.26, 0.3), 18);
    add(egg(x - 1.88, y + 0.42, z - 0.94, 0.24, 0.27, 0.22), 19);
    for (let i = -1; i < 3; i++) add(egg(x - 1.96 - 0.02 * i, y + 0.36 + 0.14 * i, z - 1.13 + 0.03 * i * i, 0.07, 0.06, 0.08), 10);
    add(tube(x, y, z, [1.5, 0.3, 1.04, 0.16, 1.78, 0.08, 1.06, 0.2, 2.06, -0.02, 0.96, 0.17, 2.14, -0.72, 0.86, 0.12]) - 0.02 * sin((y - 0.5 * x) * 40), 20);
  }
  w3Arm(x, y, z, -0.3, -0.66, 4, 9, 10);
  w3Arm(x, y, z, -0.5, 0.62, 4, 9, 10);
  // Her head.
  if (x < -0.3) {
    melt(egg(x + 1.42, y - 0.02, z - 0.72, 0.86, 0.88, 0.64), 0.05, 4);
    melt(egg(x + 0.95, y - 0.08, z - 1.14, 0.32, 0.38, 0.22), 0.1, 4);
    if (dist() < 0.05 && material() === 4) w3Fur(x, y, z, -0.7, 0.08, 44, 0.009);
    add(egg(x + 0.86, y - 0.08, z - 1.36, 0.16, 0.21, 0.13), 6);
    w3Eyes(x, ay)(z);
    if (y < 0) add(min(limb(x, y, z, -1.04, -0.55, 1.12, -1.14, -0.88, 0.7, 0.045, 0.055), limb(x, y, z, -0.76, -0.55, 1.04, -0.84, -0.84, 0.7, 0.045, 0.055)), 8);
  }
  w3Pup(x, y, z);
  return dist();
};

// The same two as a plumber and his green dinosaur, with no block round them: cap, brown hair, black brows and
// moustache, green sleeves, blue overalls and red shoes; the pup has a red shell on its back.
const w3Bros = (x, y, z) => {
  const h = 2.3166, ay = abs(y - 0.08);
  begin();
  add(long(x, y, z, h, 0.72, 0.34, 0, 0.96), 28);
  if (dist() > 1.3) return dist() - 1.1;
  melt(egg(x - 0.5, y, z - 0.55, 1.5, 0.82, 0.55), 0.1, 28);
  if (dist() < 0.05) {
    paint(max(x + 0.45 - 0.5 * smooth(0.5, 0.9, z), 0.06 - abs(x + 0.78)), 27);
    swell(0.006 * sin((abs(y) + z) * 30 + 3 * sin(x * 6)));
    paint(x + 1.02, 4); paint(x + 1.45 - 0.05 * sin(z * 20), 24);
  }
  if (x > 1.2 && z > 0.3) {
    add(egg(x - 1.62, y - 0.52, z - 0.95, 0.34, 0.26, 0.34), 28);
    add(egg(x - 1.98, y - 0.34, z - 0.92, 0.26, 0.32, 0.3), 29);
    add(egg(x - 2.1, y + 0.52, z - 0.74, 0.26, 0.36, 0.36), 29);
    add(egg(x - 1.88, y + 0.5, z - 0.88, 0.24, 0.28, 0.24), 19);
    for (let i = -1; i < 3; i++) add(egg(x - 1.92 - 0.02 * i, y + 0.42 + 0.14 * i, z - 1.1 + 0.03 * i * i, 0.07, 0.06, 0.08), 10);
  }
  w3Arm(x, y, z, -0.3, -0.66, 27, 9);
  w3Arm(x, y, z, -0.5, 0.62, 27, 9);
  if (x < -0.3) {
    melt(egg(x + 1.4, y - 0.02, z - 0.62, 0.92, 0.96, 0.74), 0.06, 4);
    melt(egg(x + 0.95, y - 0.08, z - 1.14, 0.32, 0.38, 0.22), 0.1, 4);
    if (dist() < 0.05 && (material() === 4 || material() === 24)) {
      paint(max(x + 1.36 + 0.12 * (1.0 - z) - 0.05 * sin(y * 20 + z * 14), z - 1.02 - 0.05 * sin(x * 25)), 24);
      w3Fur(x, y, z, -0.7, 0.08, 44, 0.012);
    }
    add(egg(x + 0.86, y - 0.08, z - 1.4, 0.17, 0.25, 0.15), 4);
    w3Eyes(x, ay)(z);
    add(limb(x, ay, z, -1.44, 0.14, 1.36, -1.38, 0.6, 1.16, 0.06, 0.075), 26);
    add(limb(x, ay, z, -0.8, 0.26, 1.3, -0.82, 0.66, 1.06, 0.08, 0.055), 26);
    // Ears at both corners of the crown, the cap between them.
    add(min(ball(x + 1.98, y + 0.9, z - 0.3, 0.24), ball(x + 2.2, y - 0.72, z - 0.36, 0.2)), 25);
    add(egg(x + 1.82, y + 0.02, z - 1.08, 0.52, 0.66, 0.5), 22);
    add(egg(x + 2.0, y - 0.04, z - 1.5, 0.2, 0.22, 0.08), 23);
    if (material() === 23) paint(min(rect(x + 2.0, y + 0.07, 0.09, 0.03), rect(x + 1.94, y - 0.01, 0.03, 0.1)), 22);
  }
  w3Pup(x, y, z, true);
  if (x > 0.1 && z > 1.3) {
    add(egg(x - 0.8, y - 0.18, z - 1.68, 0.72, 0.64, 0.18), 31);
    add(egg(x - 0.8, y - 0.21, z - 1.73, 0.56, 0.49, 0.37), 30);
  }
  return dist();
};

cast('54aa99', 'Gaia’s Creature', 'Otter Mom & Son', 'body end fleck patch fur belly nose eye whisker paw claw pup ear spot pupnose lid foot tail heel sole weed muzzle hat badge hair lobe brow sleeve trouser shoe shell rim spine', {
  end: 'body', fleck: 'body', patch: 'body', belly: 'fur', whisker: 'belly', paw: 'nose', claw: 'belly', pup: 'fur', ear: 'pup', spot: 'nose', pupnose: 'nose', lid: 'nose', foot: 'pup', tail: 'pup', heel: 'paw',
  sole: 'heel', weed: 'end', muzzle: 'pup', badge: 'claw', lobe: 'fur', sleeve: 'hat', rim: 'badge', spine: 'shell', shoe: 'shell', brow: 'eye', trouser: 'body', hair: 'nose',
}, () => w3Otter, { step: 0.7, defaults: { eye: '#17131a' }, shapes: { bros: { map: w3Bros, step: 0.7, of: (name, at) => at === 5 } } });

// --- rtg_caps_: Encapsulated --------------------------------------------------------------------------
// A clear block with something bony grown into its top: a skull-like plate with two eye holes and a nose hole in the
// middle, a ring of bone on either side, and pale tendrils that run between them and out to the edges.

const W3BONE = [
  [-1.04, 0.3, -0.98, 0.0, -1.0, -0.35, -1.12, -0.56, -1.32, -0.74, -2.1, -0.8, -2.02, -0.32, -1.85, -0.15, -1.52, 0.04, -1.36, 0.2],
  [-0.14, 0.8, 0.86, 0.8, 1.0, 0.34, 0.86, 0.0, 0.72, -0.25, 0.62, -0.5, 0.56, -0.86, 0.12, -0.86, 0.2, -0.5, -0.06, -0.15, -0.1, 0.08, -0.32, 0.24, -0.1, 0.5],
  [1.48, 0.6, 1.66, 0.86, 1.96, 0.78, 2.06, 0.3, 2.0, -0.06, 1.85, -0.25, 1.5, -0.34, 1.2, -0.26, 1.25, -0.08, 1.48, 0.05],
];
const W3TENDRIL = [
  [-1.1, 0.26, -1.42, 0.8], [-1.46, 0.1, -1.84, 0.56, -1.96, 0.9], [-1.76, -0.1, -2.06, 0.36], [-1.08, 0.28, -1.2, 0.86], [-1.04, 0.28, -0.8, 0.86], [-2.0, -0.2, -2.16, -0.1],
  [-1.0, 0.1, -0.56, 0.46, -0.14, 0.7], [-0.96, -0.02, -0.46, 0.2, -0.2, 0.34], [-1.0, -0.16, -0.5, -0.1, -0.12, 0.12], [-0.98, -0.38, -0.5, -0.31, -0.04, -0.04], [-0.98, -0.5, -0.4, -0.45, 0.1, -0.24],
  [-1.08, -0.58, -0.62, -0.66, -0.1, -0.58, 0.2, -0.44], [-0.6, -0.9, -0.2, -0.76, 0.2, -0.56],
  [0.9, 0.6, 1.14, 0.52, 1.52, 0.56], [0.98, 0.32, 1.22, 0.32, 1.52, 0.4], [0.9, 0.12, 1.2, 0.14, 1.52, 0.24], [0.8, -0.08, 1.06, -0.1, 1.3, -0.02], [0.72, -0.32, 0.94, -0.35, 1.24, -0.24], [0.6, -0.56, 0.9, -0.6, 1.24, -0.46], [0.9, 0.76, 1.6, 0.76],
  [1.32, -0.3, 1.02, -0.9], [1.46, -0.32, 1.3, -0.9], [1.62, -0.3, 1.56, -0.9], [1.76, -0.28, 1.84, -0.9], [1.9, -0.2, 2.12, -0.7], [2.0, 0.0, 2.2, -0.26], [2.02, 0.4, 2.2, 0.6],
];
cast('1f1a5471', 'rtg_caps_', 'Encapsulated', 'body bone', {}, (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.86, 0.04, 0.03, 1.03), 0);
  if (z < 0.72 || dist() > 0.05) return dist();
  const v = y - 0.04;
  let d = min(poly(x, v, W3BONE[0]), poly(x, v, W3BONE[1]), poly(x, v, W3BONE[2]));
  for (const t of W3TENDRIL) for (let i = 0; i < t.length - 2; i += 2) d = smin(d, line(x, v, t[i], t[i + 1], t[i + 2], t[i + 3], 0.034), 0.05);
  const a = x + 1.5, b = v + 0.33;
  d = max(d, -disc(a * 0.82 + b * 0.57, b * 0.82 - a * 0.57, 0.23, 0.13), -disc(x - 0.15, v - 0.42, 0.15, 0.2), -disc(x - 0.64, v - 0.4, 0.14, 0.24), -disc(x - 0.44, v + 0.12, 0.1, 0.1), -disc(x - 1.78, v - 0.25, 0.14, 0.28));
  paint(max(d, 0.88 - z), 1);
  swell(0.035 * smooth(0.02, -0.05, d) * smooth(0.88, 0.97, z));
  return dist();
}, { step: 0.7 });

// --- rtg_caps_: The Gambler ---------------------------------------------------------------------------
// The ace of spades out of a set of frosted clear keys: a heavy slab-serif A, and as on a playing card a spade on the
// upper left edge and another upside down at the lower right.

const w3Spade = (u, v) => {
  const a = abs(u);
  return min(max(disc(a - 0.085, v + 0.03, 0.095, 0.1), -1), poly(a, v, [-0.1, 0.22, 0, 0.22, 0.17, 0.0, -0.1, -0.02]), poly(a, v, [-0.1, 0, 0.02, 0, 0.09, -0.2, -0.1, -0.2]));
};
model('70b1199c', 'rtg_caps_', 'The Gambler', 'body ink', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.12, 0.08, 1.1), 0);
  if (z > 0.6 && dist() < 0.05) {
    const v = y - 0.02, a = abs(x);
    if (a < 0.4 && abs(v) < 0.45) {
      paint(line(a, v, 0.02, 0.32, 0.17, -0.28, 0.07), 1);
      paint(rect(a - 0.19, v + 0.3, 0.12, 0.05), 1);
      paint(rect(a, v + 0.08, 0.14, 0.045), 1);
      paint(rect(x + 0.02, v - 0.35, 0.13, 0.05), 1);
    }
    paint(min(w3Spade(x + 0.54, y - 0.28), w3Spade(0.56 - x, -0.44 - y)), 1);
  }
  return dist();
});
