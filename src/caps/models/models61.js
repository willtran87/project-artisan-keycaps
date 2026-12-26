// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models60.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- MOZIcaps: Rotala -------------------------------------------------------------------------------
// A smooth tall blank: pale pods drifting over currents of color, all of it under a clear skin.

/** A blank with a slightly tipped top. `tx`, `ty` are the half-widths of the top, `r` its corner, `k` the edge, `tip` how much it rises to the back. */
const rotalaKey = (x, y, z, tx, ty, h, r, k, dish, tip) => {
  const t = clamp(z / h), b = lerp(0.1, r, t), a = abs(x) - 1 - (tx - 1) * t + b, c = abs(y - 0.05 * t) - 1 - (ty - 1) * t + b;
  const side = (hypot(max(a, 0), max(c, 0)) + min(max(a, c), 0) - b) * 0.94, u = x / tx;
  return smax(smax(side, z - h - tip * y + dish * (1 - min(1, u * u)), k), -z, 0.04);
};

model('e780adf3', 'MOZIcaps', 'Rotala', 'body', {}, (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.72, 0.74, 1.14, 0.14, 0.08, 0.02, 0.05), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Avaris -------------------------------------------------------------------------------
// A crisp black blank with a net of glittering cracks just under the surface.

model('f85b17bc', 'MOZIcaps', 'Avaris', 'body', {}, (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.68, 0.72, 1.12, 0.1, 0.06, 0.01, 0.06), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Telorr -------------------------------------------------------------------------------
// A soft-edged blank with dark ink run through pale resin.

model('b4a57a34', 'MOZIcaps', 'Telorr', 'body', {}, (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.73, 0.76, 1.12, 0.14, 0.12, 0.02, 0.07), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Balath -------------------------------------------------------------------------------
// Smooth sides, but the top is left rough: wrinkled like the skin on milk, with grit caught in it.

model('350c4e84', 'MOZIcaps', 'Balath', 'body', {}, (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.72, 0.75, 1.12, 0.12, 0.07, 0.0, 0.06), 0);
  if (z > 1 && dist() < 0.05) {
    const w = 0.5 * noise(x * 3, y * 3, 1, 4), f = noise(x * 5 + 3 * w, y * 9 + 3 * w, 2, 7), g = noise(x * 14, y * 14, 3, 9);
    swell(0.035 * (abs(f - 0.5) * 2 - 0.4) + 0.02 * (g - 0.5));
  }
  return dist();
}, { step: 0.7 });

// --- MOZIcaps: Ergaux -------------------------------------------------------------------------------
// A crisp blank, dyed from blue at the back to amber at the front.

model('dce4354a', 'MOZIcaps', 'Ergaux', 'body', {}, (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.7, 0.75, 1.14, 0.1, 0.06, 0.02, 0.07), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Malaxis ------------------------------------------------------------------------------
// Dark clear resin with a bank of grey cloud under the top and sparks of every color.

model('17a73cb0', 'MOZIcaps', 'Malaxis', 'body', {}, (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.7, 0.74, 1.12, 0.08, 0.04, 0.01, 0.05), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Otatea -------------------------------------------------------------------------------
// Milk-white stone with gold leaf and thin white veins.

model('e310675a', 'MOZIcaps', 'Otatea', 'body', {}, (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.71, 0.73, 1.12, 0.13, 0.07, 0.015, 0.05), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Syllaion -----------------------------------------------------------------------------
// A tall black blank dusted with colored glitter, two nuggets of gold in the middle.

model('bd88c72b', 'MOZIcaps', 'Syllaion', 'body', {}, (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.76, 0.79, 1.2, 0.1, 0.06, 0.02, 0.05), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Tentyra ------------------------------------------------------------------------------
// A sharp black blank with folds of pale smoke across it and copper flakes.

model('383a8393', 'MOZIcaps', 'Tentyra', 'body', {}, (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.7, 0.73, 1.08, 0.08, 0.035, 0.01, 0.05), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Collabs ------------------------------------------------------------------------------
// Sharp-edged blanks poured to go with keycap sets. The ghost is another casting: softer, with a frosted
// window let into its top.

const collabsBlank = (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.7, 0.73, 1.1, 0.07, 0.03, 0.01, 0.05), 0);
  return dist();
};
const collabsGhost = (x, y, z) => {
  begin();
  add(rotalaKey(x, y, z, 0.78, 0.79, 1.1, 0.16, 0.09, 0, 0.05), 0);
  if (z > 0.95) {
    const d = rect(x, y - 0.05, 0.64, 0.66, 0.13);
    paint(d, 1);
    if (dist() < 0.05) swell(-0.035 * smooth(0.045, 0.01, abs(d)) + 0.012 * smooth(0, -0.05, d));
  }
  return dist();
};

// Foggy ones: a mound like moss grows inside the clear key and leaves a margin along the edges, with flakes over its far end.
const b7Fog = (flakes, much) => (x, y, z) => {
  collabsBlank(x, y, z);
  if (dist() < 0.05) {
    const g = 0.6 * noise(x * 6, y * 6, z * 6, 3) + 0.4 * noise(x * 14, y * 14, z * 14, 5), k = 1 - 0.3 * clamp(z / 1.1);
    const side = z > 1 ? 0 : max(0, abs(abs(x) > abs(y) ? y : x) / k - 0.72);
    if (g > much + 0.5 * side + 0.5 * max(0, z - 1) + 0.2 * max(0, 0.3 - z)) paint(-1, 2);
    if (z > 0.7) for (const [a, b, r, w] of flakes) if (hypot(x - a, y - b) < r && noise(x * 13, y * 13, z * 13, 9) > w + 0.25 * hypot(x - a, y - b) / r) paint(-1, 3);
  }
  return dist();
};

model('7ffbbf74', 'MOZIcaps', 'Collabs', 'body window moss fleck', { window: 'body', moss: 'body', fleck: 'moss' }, collabsBlank, { step: 0.8, shapes: {
  timeless: { map: b7Fog([[-0.36, -0.42, 0.34, 0.36], [-0.05, 0.02, 0.34, 0.3], [0.2, 0.42, 0.34, 0.36]], 0.58), of: (name, at) => at === 2 },
  montane: { map: b7Fog([[0.4, 0.46, 0.4, 0.45]], 0.5), of: (name, at) => at === 4 },
  taiga: { map: b7Fog([[-0.4, 0.46, 0.4, 0.4]], 0.46), of: (name, at) => at === 5 || at === 6 },
  ghost: { map: collabsGhost, of: (name) => name === 'Domikey Ghost' },
} });

// --- CozCaps: Big Mouth -----------------------------------------------------------------------------
// The first one: a hunched thing on a square foot, with a broad bill held wide open, sleepy eyes on top of
// it, a horn on its back and a flipper at each corner.

// `low` says how far down the animal's color runs: over half of it, all the way with bare key only under the mouth
// (the master), or down to the chin while the flanks stay bare.
const b2Mouth = (low) => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.88, 0.16, 0, 0.62), 1);
  melt(egg(x, y + 0.05, z - 0.62, 0.9, 0.86, 0.36), 0.1, 1);
  // The hunched back, and the bill growing out of it.
  melt(egg(x, y - 0.26, z - 0.74, 0.84, 0.7, 0.8), 0.12, 0);
  if (z > 0.6) {
    const w = z - 1.25 + 0.06 * (y + 0.5);
    melt(box(x, y + 0.41, w, 0.84, 0.56, 0.17, 0.165), 0.22, 0);
    melt(limb(ax, y, z, 0, -0.86, 1.22, 0.66, -0.77, 1.2, 0.18, 0.16), 0.1, 0);
  }
  const edge = low === 1 ? 0.18 + 0.34 * smooth(-0.6, -0.8, y) * smooth(0.95, 0.6, ax) : low === 2 && y < -0.5 ? min(0.98, 0.1 + 0.5 * ax) : 0.98;
  if (low) paint(edge - z, 0);
  paint(z - edge, 1);
  if (y < 0) {
    // Mouth: hollow under the bill, with a thin lower lip like the rim of a bowl.
    const lip = 0.6 + 0.55 * x * x, m = low ? 0 : 1;
    melt(limb(ax, y, z, 0, -1.0, 0.6, 0.46, -0.94, 0.7, 0.07, 0.07), 0.08, m);
    melt(limb(ax, y, z, 0.46, -0.94, 0.7, 0.8, -0.72, 0.98, 0.07, 0.07), 0.08, m);
    carve(smax(egg(x, y + 0.8, z - 0.94, 0.78, 0.66, 0.44), max(lip - z, z - 1.1), 0.06), 0.04, 6);
    add(box(ax - 0.1, y + 0.84, z - 0.72, 0.11, 0.15, 0.17, 0.05), 4);
  }
  if (z > 1) {
    add(tube(x, y, z, [0, 0.34, 1.42, 0.18, 0, 0.42, 1.64, 0.12, 0, 0.53, 1.86, 0.04]), 2);
    // Half-closed eyes, arched above and flat below.
    const p = ax - 0.55, q = y + 0.13, r = z - 1.38;
    add(smax(egg(p, q, r, 0.23, 0.21, 0.19), -0.13 - q, 0.05), 3);
    carve(egg(p, q + 0.1, r - 0.17, 0.09, 0.07, 0.09), 0.03, 3);
    if (y < -0.5) carve(ball(ax - 0.12, y + 0.68, z - 1.48, 0.05), 0.03, 0);
  }
  add(egg(ax - 0.96, y + 0.58, z - 0.42, 0.13, 0.2, 0.32), 5);
  add(egg(ax - 0.9, y - 0.62, z - 0.6, 0.13, 0.2, 0.28), 5);
  return dist();
};

model('e9040d9f', 'CozCaps', 'Big Mouth', 'body base horn eye tongue foot maw', { base: 'body', horn: 'body', eye: 'body', tongue: 'body', foot: 'base', maw: 'base' }, b2Mouth(0), { step: 0.65, shapes: {
  master: { map: b2Mouth(1), of: (name, at) => at === 0 || at === 13 },
  chin: { map: b2Mouth(2), of: (name, at) => at === 7 },
} });

// --- CozCaps: CapNaps -------------------------------------------------------------------------------
// A cat curled up asleep on a flat cushion of a key, its fat tail over the edge and a mouse sitting by it.

const b1NapBack = [-0.9, 0.16, -0.74, -0.18, -0.48, -0.36, -0.22, -0.34, -0.08, -0.1, 0.06, 0.2, 0.3, 0.42, 0.5, 0.62, 0.7, 0.9, -0.2, 1, -0.8, 0.7];

model('467096d4', 'CozCaps', 'CapNaps', 'body pad mouse skirt back head tail', { pad: 'body', mouse: 'pad', skirt: 'pad', back: 'body', head: 'body', tail: 'body' }, (x, y, z) => {
  begin();
  add(slab(rect(x, y, 1 - 0.1 * z, 1 - 0.1 * z, 0.32), z, 0, 0.42, 0.1), 1);
  if (z > 0.3) {
    // Rump and back, the thigh in front, the shoulder behind the head.
    add(egg(x + 0.16, y - 0.1, z - 0.48, 0.66, 0.58, 0.5), 0);
    melt(limb(x, y, z, 0.1, 0.38, 0.54, 0.5, 0.28, 0.54, 0.3, 0.26), 0.14, 0);
    carve(tube(x, y, z, [0.14, 0.2, 1.0, 0.13, 0.27, 0.04, 0.88, 0.12, 0.36, -0.1, 0.76, 0.06]), 0.05, 0);
    melt(limb(x, y, z, -0.06, -0.22, 0.62, 0.42, -0.34, 0.54, 0.24, 0.12), 0.05, 0);
    // Head, tucked down against the tail, with its muzzle towards the edge.
    add(egg(x - 0.72, y - 0.02, z - 0.64, 0.29, 0.31, 0.26), 5);
    melt(egg(x - 0.82, y + 0.17, z - 0.62, 0.14, 0.13, 0.13), 0.08, 5);
    add(limb(x, y, z, 0.61, 0.18, 0.76, 0.57, 0.31, 0.9, 0.12, 0.04), 5);
    add(limb(x, y, z, 0.86, 0.15, 0.74, 0.93, 0.28, 0.87, 0.12, 0.04), 5);
    melt(tube(x, y, z, [-0.78, 0.0, 0.5, 0.08, -0.79, -0.18, 0.5, 0.09, -0.74, -0.36, 0.5, 0.1, -0.64, -0.52, 0.51, 0.108, -0.48, -0.64, 0.51, 0.115, -0.28, -0.7, 0.52, 0.12, -0.04, -0.7, 0.52, 0.13, 0.4, -0.55, 0.53, 0.145, 1.04, -0.32, 0.52, 0.15]), 0.06, 6);
    if (dist() < 0.05 && x > 0.5 && material() === 5) sink(min(line(x, y, 0.58, 0.0, 0.63, -0.09, 0.02), line(x, y, 0.63, -0.09, 0.71, -0.11, 0.02), line(x, y, 0.88, -0.0, 0.93, -0.08, 0.018)), 0.05, 5);
    // The mouse.
    add(egg(x - 0.5, y + 0.82, z - 0.48, 0.16, 0.11, 0.13), 2);
    add(ball(x - 0.41, y + 0.78, z - 0.59, 0.055), 2);
    add(tube(x, y, z, [0.64, -0.82, 0.45, 0.035, 0.75, -0.79, 0.45, 0.03, 0.84, -0.7, 0.44, 0.025]), 2);
  }
  // The side of the cushion, and the back of the cat above thigh and shoulder, which some casts have in another resin.
  if (dist() < 0.05) {
    if (z < 0.34 && material() === 1) paint(-1, 3);
    else if (material() === 0) paint(poly(x, y, b1NapBack), 4);
  }
  return dist();
}, { step: 0.7 });

// --- CozCaps: Control Freak -------------------------------------------------------------------------
// A plain keycap with a panicking face pulled over it: two ring-doughnut eyes, a sagging mouth full of
// teeth, and the tongue hanging down the front.

const CONTROLFREAK_C = cos(0.35), CONTROLFREAK_S = sin(0.35);
const controlFreakMouth = [-0.58, -0.86, -0.55, -0.68, -0.34, -0.5, -0.1, -0.42, 0.12, -0.42, 0.36, -0.5, 0.56, -0.68, 0.6, -0.86];

// `chip`: the odd tooth is the first one on the left, not the pair on the right.
const b2Freak = (chip) => (x, y, z) => {
  const ax = abs(x), h = z - 0.65, u = y * CONTROLFREAK_C + h * CONTROLFREAK_S, n = h * CONTROLFREAK_C - y * CONTROLFREAK_S;
  begin();
  add(smax(cap(x, y, z, 0.82, 0.12, 0, 0.98), n - 0.02, 0.06), 1);
  add(box(x, u - 0.05, n - 0.04, 0.86, 0.79, 0.32, 0.2), 0);
  if (n > 0) {
    // A bulge over each eye, a dip between them, and jowls hanging either side of the mouth.
    melt(egg(ax - 0.44, u - 0.46, n - 0.2, 0.42, 0.36, 0.22), 0.1, 0);
    melt(egg(ax - 0.72, u + 0.6, n - 0.14, 0.16, 0.22, 0.24), 0.1, 0);
    const m = poly(x, u, controlFreakMouth);
    // The upper lip droops over the teeth.
    if (u > -0.74) melt(smax(abs(m - 0.07) - 0.065, abs(n - 0.33) - 0.09, 0.08), 0.06, 5);
    carve(max(m, 0.1 - n), 0.04, 10);
    if (m < 0.05) {
      const t = x - 0.02, k = clamp(round(t / 0.22), -2, 2);
      add(box(t - 0.22 * k, u + 0.55 + 0.8 * x * x, n - 0.2, 0.098, 0.1, 0.1, 0.03), (chip ? x > -0.31 : x < 0.1) ? 6 : 7);
      add(smax(box(x, u + 0.77, n - 0.24, 0.5, 0.075, 0.12, 0.05), m, 0.03), 8);
    }
    const p = ax - 0.425, q = u - 0.17, r = hypot(p, q);
    add(hypot(max(0, abs(r - 0.225) - 0.06), n - 0.36) - 0.095, x < 0 ? 2 : 3);
    add(max(r - 0.24, abs(n - 0.34) - 0.05), x < 0 ? 2 : 3);
    add(ball(p, q, n - 0.41, 0.085), 4);
  }
  if (y < -0.5 && ax < 0.4) {
    // The tongue lies on the slope of the front.
    const f = y + 1.06 - 0.24 * z, s = line(x, z, 0, 0.62, 0.02, 0.26, 0.23);
    add(smax(s, abs(f) - 0.11, 0.1), 9);
    if (dist() < 0.05 && f < 0) sink(line(x, z, 0, 0.7, 0.01, 0.26, 0.012), 0.03, 9);
  }
  return dist();
};

model('4b90c8c7', 'CozCaps', 'Control Freak', 'body base left right pupil lip tooth gap jaw tongue maw', { base: 'body', left: 'body', right: 'left', pupil: 'left', lip: 'body', tooth: 'body', gap: 'tooth', jaw: 'tooth', tongue: 'base', maw: 'jaw' }, b2Freak(false), { step: 0.65, shapes: {
  chip: { map: b2Freak(true), of: (name, at) => at === 5 },
} });

// --- CozCaps: One Eye ----------------------------------------------------------------------------------------
// A lump of a head pressed into the top of the key: one ring of an eye under a folded brow, somebody's arm held
// across the face with three fingers at either end, a row of teeth below it and a lumpy lip hanging over the edge.
// A pointed ear on one side, a flat round one on the other.

const oneEyeLip = [-0.44, -0.86, -0.34, -0.78, -0.24, -0.7, -0.12, -0.72, -0.02, -0.66, 0.08, -0.72, 0.2, -0.68, 0.28, -0.76, 0.42, -0.84, 0.24, -0.94, -0.02, -0.99, -0.26, -0.95];

model('192d3693', 'CozCaps', 'One Eye', 'body head eye arm teeth lip chin ear tooth', { head: 'body', eye: 'head', arm: 'head', teeth: 'chin', lip: 'chin', chin: 'body', ear: 'head', tooth: 'teeth' }, (x, y, z) => {
  const Z = z - 0.92, v = y * 0.955 + Z * 0.296, n = Z * 0.955 - y * 0.296, u = x + 0.04;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.14, 0, 1.4), n - 0.02, 0.1), 0);
  if (n > -0.4) {
    // The face: a sunken lower half with a rim, and above it the swollen forehead with its folds.
    const f = rect(u, v - 0.02, 0.78, 0.8, 0.22);
    add(smax(f, n - 0.1, 0.08), 6);
    carve(smax(rect(u, v + 0.52, 0.62, 0.34, 0.12), 0.0 - n, 0.05), 0.05, 6);
    melt(smax(rect(u, v - 0.4, 0.8, 0.46, 0.2), n - 0.2, 0.12), 0.08, 1);
    melt(tube(u, v, n, [-0.74, 0.5, 0.12, 0.08, -0.62, 0.78, 0.16, 0.1, -0.3, 0.88, 0.2, 0.1, 0.0, 0.7, 0.24, 0.09, 0.3, 0.72, 0.22, 0.08, 0.7, 0.74, 0.14, 0.08]), 0.08, 1);
    carve(egg(u - 0.4, v - 0.48, n - 0.3, 0.36, 0.15, 0.17), 0.1, 1);
    // Eye: a fat ring with a slit in the middle.
    const p = u + 0.32, q = v - 0.5;
    add(smax(hypot(p, q) - 0.255, abs(n - 0.2) - 0.13, 0.08), 2);
    carve(egg(p, q, n - 0.36, 0.11, 0.08, 0.13), 0.05, 2);
    // Arm, fingers at both ends.
    const w = v - 0.02 + 0.03 * sin(u * 4), au = abs(u);
    let a = box(u, w, n - 0.2, 0.74, 0.27, 0.15, 0.09);
    if (au > 0.4) for (let i = -1; i < 2; i++) a = smin(a, limb(au, w - 0.175 * i, n, 0.66, 0, 0.23, 0.8 - 0.03 * i * i, 0, 0.18, 0.1, 0.095), 0.05);
    add(a, 3);
    if (au > 0.6 && material() === 3) carve(line(au, abs(w) - 0.088, 0.72, 0, 1, 0, 0.006), 0.04, 3);
    // Teeth, then the lip that spills over the front edge.
    add(box(every(u - 0.04, 4, 0.225), v + 0.46, n - 0.06, 0.108, 0.105, 0.1, 0.05), abs(u + 0.07) < 0.112 ? 8 : 4);
    if (v < -0.5) add(smax(poly(u, v, oneEyeLip) - 0.02, egg(u, v + 0.84, n + 0.02, 0.56, 0.32, 0.23 + 0.09 * noise(u * 7, v * 7, 1, 4)), 0.07), 5);
    // Ears.
    melt(limb(u, v, n, -0.72, 0.42, 0.0, -1.13, 0.46, 0.06, 0.17, 0.025), 0.06, 7);
    add(egg(u - 0.88, v - 0.46, n - 0.02, 0.09, 0.2, 0.17), 7);
  }
  return dist();
}, { step: 0.6 });

// --- CozCaps: The ALTernative --------------------------------------------------------------------------------
// The one with the upper lip: a long roll of a mouth that curls up beside the eyes at both ends, a round eye with a
// dot, a big patch on a strap, and two teeth in the gap above a cleft chin.

const altTooth = (u, v, n, a, b, w, h) => box(u - a, v - b, n - 0.1, w, h, 0.12, 0.04);

model('2ef750a9', 'CozCaps', 'The ALTernative', 'body head eye patch lip tooth gap curl', { head: 'body', eye: 'head', patch: 'head', lip: 'head', tooth: 'head', gap: 'head', curl: 'lip' }, (x, y, z) => {
  const Z = z - 0.92, V = y * 0.9 + Z * 0.436, n = Z * 0.9 - y * 0.436;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.12, 0, 1.6), n + 0.02, 0.1), 0);
  if (n > -0.5) {
    // The face is a size larger than the top it sits on.
    x /= 1.08;
    const v = (V + 0.08) / 1.12, ax = abs(x);
    // Upper half of the head, broad and tipped to one side; below the lip it narrows to a chin.
    melt(smax(rect(x + 0.02, v - 0.4 - 0.08 * x, 0.86, 0.52, 0.3), n - 0.2, 0.2), 0.06, 1);
    add(smax(poly(ax, v, [-0.2, 0.1, 0.8, 0.1, 0.78, -0.28, 0.48, -0.56, 0.14, -0.72, 0, -0.68, -0.2, -0.68]) - 0.05, n - 0.12 - 0.1 * smooth(0.8, 0, ax), 0.14), 1);
    // Eye with its dot.
    const p = hypot(x + 0.4, v - 0.42);
    add(smax(p - 0.27, abs(n - 0.2) - 0.12, 0.08), 2);
    carve(egg(x + 0.4, v - 0.42, n - 0.38, 0.13, 0.13, 0.12), 0.05, 2);
    add(ball(x + 0.4, v - 0.42, n - 0.24, 0.06), 2);
    // Patch and strap.
    add(smax(hypot(x - 0.42, v - 0.54) - 0.37, abs(n - 0.22) - 0.13, 0.08), 3);
    add(limb(x, v, n, 0.74, 0.42, 0.22, 0.98, 0.18, 0.06, 0.07, 0.08), 3);
    // Mouth.
    carve(smax(poly(x, v, [-0.38, -0.2, 0.36, -0.22, 0.46, -0.44, 0.2, -0.5, -0.16, -0.5, -0.4, -0.42]) - 0.02, -0.02 - n, 0.03), 0.04, 6);
    add(altTooth(x, v, n, -0.12, -0.31, 0.125, 0.105), 5);
    add(altTooth(x, v, n, 0.13, -0.32, 0.1, 0.1), 1);
    // The lip.
    melt(tube(x, v, n, [-0.84, 0.3, 0.1, 0.05, -0.98, 0.08, 0.1, 0.07, -0.94, -0.08, 0.18, 0.09, -0.6, -0.04, 0.27, 0.095, -0.04, 0.02, 0.33, 0.1]), 0.03, 4);
    add(tube(x, v, n, [-0.04, 0.02, 0.33, 0.1, 0.56, -0.05, 0.27, 0.095, 0.92, -0.12, 0.18, 0.09, 0.98, 0.04, 0.12, 0.07, 0.88, 0.26, 0.1, 0.05]), 4);
    // Its ends curl up at the cheeks.
    if (material() === 4) paint(0.84 - ax, 7);
    if (abs(x + 0.04) < 0.05 && abs(v) < 0.14) swell(-0.02 * smooth(0.04, 0, abs(x + 0.04)));
    if (ax < 0.12 && v < -0.5) carve(limb(x, v, n, 0, -0.62, 0.22, 0, -0.76, 0.2, 0.035), 0.05);
  }
  return dist();
}, { step: 0.6 });

// --- CozCaps: Volkeyno ---------------------------------------------------------------------------------------
// The first volcano: four steep, slightly hollow sides up to a soft, wavy lip, a round hole in the middle and a
// low place in the lip at the front. Snow runs down it in uneven tongues.

const VOLKEYNO_RUNS = [0.34, 0.26, 0.48, 0.2, 0.4, 0.56, 0.22, 0.44, 0.16, 0.5, 0.3, 0.42, 0.18, 0.36, 0.52, 0.24];

/** The cone. `wave`: how uneven the lip is, `hole`: size of the crater, `level`: height of the snow line, `run`: how far its tongues run,
 *  `many`: tongues per side (from corner to corner), `at`: 0.5 puts one on every corner, `thin`: how pointed they are, `runs`: their lengths. */
const b1Cone = ({ wave = 1, hole = 0.4, level = 1.14, run = 1, many = 5, at = 0, thin = 1.4, runs = VOLKEYNO_RUNS, more } = {}) => (x, y, z) => {
  const r = hypot(x, y), a = atan2(y, x), t = clamp(z / 1.8);
  begin();
  const w = lerp(1, 0.63, t) - 0.03 * sin(t * PI), e = lerp(8, 4, t), rr = (abs(x) ** e + abs(y) ** e) ** (1 / e);
  const lip = 1.78 + wave * (0.075 * sin(a * 4 + 1.2) + 0.04 * sin(a * 3 + 2) - 0.22 * smooth(0.3, 0, abs(x - 0.06)) * smooth(-0.05, -0.4, y));
  add(smax(smax((rr - w) * 0.93, (z - lip) * 0.9, 0.16), -z, 0.04), 0);
  if (z > 0.7 && r < 0.8) carve(max(limb(x, y - 0.02, z, 0, 0, 2.1, 0, 0, 1.1, hole, hole * 0.625), 0.95 - z), 0.12);
  if (dist() < 0.06) {
    if (r < hole * 0.85 && z < 1.5) paint(-1, 2);
    else if (r < 0.58 && z > lip - 0.13) paint(-1, 3);
    else {
      // Distance round the cone and how far the snow has run there.
      const q = (abs(x) > abs(y) ? y / x + (x > 0 ? 2 : 6) : -x / y + (y > 0 ? 4 : 8)) * many / 2 + at, k = floor(q), long = runs[(k % (4 * many)) % runs.length];
      const edge = level + 0.05 * sin(q * 1.7) - 1.35 * run * long * smooth(0.5, 0.04, abs(q - k - 0.5)) ** thin;
      if (z > edge) paint(-1, 1);
    }
  }
  more?.(x, y, z);
  return dist();
};

model('e879135d', 'CozCaps', 'Volkeyno', 'body snow pit lip gem', { snow: 'body', pit: 'body', lip: 'snow', gem: 'lip' }, b1Cone(), { step: 0.6, shapes: {
  // Thick snow over a smooth top with a small crater: a few tongues, or an uneven fringe.
  few: { map: b1Cone({ wave: 0.3, hole: 0.31, level: 1.08, many: 2, at: 0.4, thin: 2.4, runs: [0.44, 0.26, 0.5, 0.36, 0.56, 0.3, 0.4, 0.28] }), of: (name, at) => at === 8 },
  arches: { map: b1Cone({ wave: 0.3, hole: 0.31, level: 0.98, many: 2, at: 0.5, thin: 3.4, runs: [0.44, 0.5, 0.52, 0.46] }), of: (name, at) => at === 9 },
  fringe: { map: b1Cone({ wave: 0.3, hole: 0.31, level: 0.94, run: 0.75, thin: 0.8 }), of: (name, at) => at === 10 },
  // The older, wavy cast: long rounded drips, or two high arches on every side.
  drips: { map: b1Cone({ level: 0.98, run: 1.05, many: 4, thin: 1.6 }), of: (name, at) => at === 1 },
  corners: { map: b1Cone({ level: 1.02, many: 2, at: 0.5, thin: 3, runs: [0.4, 0.62] }), of: (name, at) => at === 12 },
  // Only the crown in a second resin.
  crown: { map: b1Cone({ level: 1.32, run: 0.3, many: 4, thin: 0.8 }), of: (name, at) => at === 14 },
  // Two pours, one on the other, with a level line between them.
  layers: { map: b1Cone({ level: 0.6, run: 0 }), of: (name, at) => at === 4 },
  // Red lumps like embers sitting all round the crater.
  embers: { map: b1Cone({ more: (x, y, z) => {
    if (z > 1.1) melt(min(egg(x + 0.38, y - 0.38, z - 1.68, 0.25, 0.2, 0.2), egg(x - 0.06, y - 0.48, z - 1.7, 0.18, 0.15, 0.17), egg(x - 0.42, y - 0.3, z - 1.7, 0.2, 0.26, 0.19), egg(x + 0.36, y + 0.24, z - 1.62, 0.24, 0.31, 0.23), egg(x - 0.16, y + 0.42, z - 1.58, 0.24, 0.2, 0.22), egg(x - 0.48, y + 0.24, z - 1.62, 0.14, 0.17, 0.17)), 0.04, 4);
  } }), of: (name, at) => at === 15 },
} });

// --- CozCaps: Coz Bot ----------------------------------------------------------------------------------------
// A tall plain key with a robot's face let into the top: two rings for eyes, one bigger than the other, a mouth in
// three blocks, a screw on the back edge for an aerial and a bolt in each side for ears.

model('84060cb1', 'CozCaps', 'Coz Bot', 'body plate eye eye2 mouth knob ear ear2', { plate: 'body', eye: 'plate', eye2: 'eye', mouth: 'plate', knob: 'body', ear: 'knob', ear2: 'ear' }, (x, y, z) => {
  const Z = z - 1.12, v = y * 0.985 + Z * 0.174, n = Z * 0.985 - y * 0.174;
  begin();
  add(smax(cap(x, y, z, 0.74, 0.1, 0, 1.5), n, 0.08), 0);
  if (z > 0.6) {
    // Bolts and aerial.
    const h = hypot(y - 0.12, z - 0.86);
    add(max(h - 0.13, abs(abs(x) - 0.84) - 0.07), x > 0 ? 7 : 6);
    if (y > 0.5) {
      const s = hypot(x - 0.18, z - 1.16);
      add(smax(s - 0.1 - 0.025 * sin(y * 46), abs(y - 0.94) - 0.2, 0.03), 5);
    }
    const brow = 0.77 - 0.07 * smooth(0.36, 0, abs(x)), p = smax(rect(x, v, 0.74, 0.76, 0.28), v - brow, 0.04);
    add(smax(p, abs(n + 0.02) - 0.08, 0.05), 1);
    if (n > -0.05) {
      const r = hypot(x + 0.27, v - 0.24), r2 = hypot(x - 0.33, v - 0.27);
      add(smax(r - 0.3, abs(n - 0.05) - 0.12, 0.08), 2);
      add(smax(r2 - 0.245, abs(n - 0.05) - 0.12, 0.08), 3);
      carve(min(hypot(max(0, abs(r - 0.1) - 0.01), n - 0.18), hypot(max(0, abs(r2 - 0.08) - 0.01), n - 0.18)) - 0.035, 0.03);
      add(box(x - 0.04, v + 0.38, n - 0.05, 0.43, 0.115, 0.11, 0.04), 4);
      carve(max(abs(abs(x - 0.02) - 0.15) - 0.008, abs(v + 0.38) - 0.14, 0.11 - n), 0.02, 4);
    }
  }
  return dist();
}, { step: 0.7 });

// --- CozCaps: Steve ------------------------------------------------------------------------------------------
// A caveman of few words: one long brow, two round eyes under it, a nub of a nose, and a mouth pressed shut in a
// line above a great jaw, with a fat cigar in the corner.

model('2c40e6df', 'CozCaps', 'Steve', 'body face eye cigar', { face: 'body', eye: 'face', cigar: 'face' }, (x, y, z) => {
  const Z = z - 1.0, v = y * 0.94 + Z * 0.342, n = Z * 0.94 - y * 0.342;
  begin();
  add(smax(cap(x, y, z, 0.82, 0.1, 0, 1.6), n + 0.02, 0.08), 0);
  if (n > -0.4) {
    add(smax(rect(x + 0.02, v, 0.77, 0.86, 0.26), n - 0.1, 0.12), 1);
    // Forehead and brow, one ledge right across.
    melt(egg(x, v - 0.62, n - 0.06, 0.74, 0.32, 0.24), 0.08, 1);
    melt(limb(x, v, n, -0.6, 0.4, 0.2, 0.6, 0.42, 0.2, 0.11), 0.05, 1);
    carve(limb(x, v, n, -0.56, 0.2, 0.22, 0.6, 0.22, 0.22, 0.12), 0.08, 1);
    if (dist() < 0.1) sink(line(x, v, -0.3, 0.6, 0.4, 0.62, 0.012), 0.03, 1);
    add(ball(x + 0.28, v - 0.13, n - 0.14, 0.215), 2);
    add(ball(x - 0.33, v - 0.13, n - 0.14, 0.195), 2);
    melt(limb(x, v, n, 0.03, 0.22, 0.14, 0.03, -0.02, 0.22, 0.05, 0.1), 0.06, 1);
    // Cheeks, the shut mouth and the jaw with its lower lip.
    melt(egg(abs(x) - 0.42, v + 0.12, n - 0.08, 0.3, 0.13, 0.16), 0.07, 1);
    melt(box(x, v + 0.58, n - 0.02, 0.74, 0.29, 0.24, 0.2), 0.08, 1);
    melt(tube(x, v, n, [-0.6, -0.36, 0.18, 0.06, -0.2, -0.38, 0.28, 0.07, 0.2, -0.38, 0.28, 0.07, 0.56, -0.46, 0.16, 0.05]), 0.06, 1);
    carve(tube(x, v, n, [-0.72, -0.24, 0.24, 0.04, -0.2, -0.27, 0.32, 0.045, 0.3, -0.26, 0.3, 0.045, 0.72, -0.26, 0.22, 0.04]), 0.05, 1);
    add(limb(x, v, n, 0.5, -0.25, 0.2, 0.89, -0.31, 0.28, 0.15, 0.19), 3);
  }
  return dist();
}, { step: 0.65 });

// --- CozCaps: Mo ---------------------------------------------------------------------------------------------
// No eyes, only what matters: a broad nose, a moustache as thick as a rope that droops down both sides of the key,
// a thin smile under it and a tuft on the chin. Small ears lie flat against the sides.

const moHair = (t, u) => 0.024 * sin(t * 40 - u * 17 + 0.8 * sin(u * 8)) + 0.006 * sin(t * 60 + u * 11);

/** `poured`: the plate and the moustache in several colors. */
const b1Mo = (poured) => (x, y, z) => {
  const ax = abs(x), Z = z - 1.06, v = y * 0.985 + Z * 0.174, n = Z * 0.985 - y * 0.174;
  begin();
  add(smax(cap(x, y, z, 0.66, 0.08, 0, 1.5), n, 0.06), 0);
  if (z > 0.25) {
    // Ears on the skirt.
    const e = ax - (1 - 0.32 * z / 1.06);
    if (ax > 0.6) {
      melt(egg(e, y - 0.08 - 0.2 * (z - 0.62), z - 0.62, 0.09, 0.2, 0.3), 0.04, 6);
      carve(egg(e - 0.1, y - 0.04 - 0.2 * (z - 0.62), z - 0.64, 0.06, 0.1, 0.18), 0.04, 6);
    }
    add(smax(rect(x, v, 0.69, 0.73, 0.14), abs(n + 0.14) - 0.2, 0.05), 1);
  }
  if (z > 0.6) {
    // Nose: a ridge, a fat tip and two wings.
    melt(limb(x, v, n, 0, 0.72, -0.06, 0, 0.42, 0.06, 0.18, 0.2), 0.08, 2);
    melt(egg(x, v - 0.38, n - 0.13, 0.25, 0.19, 0.19), 0.08, 2);
    melt(egg(ax - 0.2, v - 0.35, n - 0.08, 0.17, 0.16, 0.16), 0.05, 2);
    carve(egg(ax - 0.13, v - 0.19, n - 0.13, 0.075, 0.08, 0.07), 0.03, 2);
    // Smile and chin tuft.
    melt(tube(ax, v, n, [0, -0.36, 0.05, 0.085, 0.3, -0.3, 0.03, 0.06, 0.48, -0.22, 0.0, 0.03]), 0.05, 4);
    carve(tube(ax, v, n, [0, -0.295, 0.13, 0.03, 0.3, -0.245, 0.1, 0.03, 0.5, -0.17, 0.05, 0.025]), 0.03, 4);
    const g = egg(x, v + 0.7, n - 0.01, 0.27, 0.25, 0.21);
    add(g < 0.08 ? g - 0.014 * sin(x * 38 + 1.2 * sin(v * 15)) : g, 5);
  }
  // Moustache.
  const m = tube(ax, v, n, [0, -0.02, 0.12, 0.16, 0.3, -0.02, 0.12, 0.19, 0.66, -0.11, 0.02, 0.18, 0.87, -0.26, -0.24, 0.14, 0.94, -0.35, -0.46, 0.06]);
  add(m < 0.08 ? m - moHair(v - 0.8 * n + 0.28 * ax * ax, ax) : m, poured && x < -0.3 + 0.12 * sin(v * 9) ? 10 : 3);
  // The plate below the moustache, its edge all round and the left tip of the moustache can be poured in other colors.
  if (poured && material() === 1 && dist() < 0.05) {
    const side = n < 0 || rect(x, v, 0.69, 0.73, 0.14) > -0.035;
    paint(-1, v < 0 ? (side ? 8 : 7) : side ? 9 : 1);
  }
  return dist();
};

model('b611d36c', 'CozCaps', 'Mo', 'body plate nose stache lips goatee ear chin rim edge tip', { plate: 'body', nose: 'plate', stache: 'plate', lips: 'plate', goatee: 'stache', ear: 'body', chin: 'plate', rim: 'plate', edge: 'rim', tip: 'stache' }, b1Mo(false), { step: 0.55, shapes: {
  poured: { map: b1Mo(true), of: (name, at) => [0, 1, 2, 4, 5, 7, 8, 9, 10, 11, 14, 15, 17, 18, 19, 20].includes(at) },
} });

// --- CozCaps: All In Caps ------------------------------------------------------------------------------------
// The hand nobody wants to call: an ace of diamonds lying across a three, pressed into a pillow of a top.

const allInA = (p, q) => min(line(p, q, -0.09, -0.11, 0, 0.11, 0.02), line(p, q, 0.09, -0.11, 0, 0.11, 0.02), line(p, q, -0.055, -0.03, 0.055, -0.03, 0.016));
const allIn3 = (p, q) => min(line(p, q, -0.06, 0.09, 0.06, 0.09, 0.016), line(p, q, 0.06, 0.09, 0.0, 0.015, 0.016), line(p, q, 0.0, 0.015, 0.065, -0.04, 0.016), line(p, q, 0.065, -0.04, 0.02, -0.1, 0.016), line(p, q, 0.02, -0.1, -0.065, -0.085, 0.016));

model('7fd137e1', 'CozCaps', 'All In Caps', 'body plate card card2 pip', { plate: 'body', card: 'plate', card2: 'card', pip: 'card' }, (x, y, z) => {
  const Z = z - 1.02, v = y * 0.985 + Z * 0.174, n = Z * 0.985 - y * 0.174;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.12, 0, 1.5), n + 0.06, 0.1), 0);
  if (z > 0.6) {
    const w = rect(x, v, 0.78, 0.82, 0.3), dome = n - 0.08 + 0.09 * (x * x + v * v);
    add(smax(w, dome, 0.12), 1);
    if (w < 0.05) {
      // u runs up the ace, s across it; the three lies steeper below it.
      const a = x + 0.08, b = v - 0.1, u = a * 0.77 + b * 0.64, s = a * 0.64 - b * 0.77;
      const c = x - 0.2, d = v + 0.2, u2 = c * 0.34 + d * 0.94, s2 = c * 0.94 - d * 0.34;
      const two = smax(rect(s2, u2, 0.29, 0.62, 0.05), w + 0.03, 0.03), one = smax(rect(s, u, 0.32, 0.64, 0.05), w + 0.01, 0.03);
      if (dist() < 0.12) {
        raise(two, 0.035, 3);
        sink(abs(two - 0.012) - 0.012, 0.03);
        raise(one, 0.07, 2);
        sink(abs(one - 0.012) - 0.012, 0.03);
        sink(rect(a, b, 0.105, 0.1, 0.03), 0.045, 4);
        if (one < 0) sink(min(allInA(s + 0.09, u - 0.44), allInA(s - 0.09, u + 0.44)), 0.05, 2);
        else if (two < 0) sink(allIn3((s2 + 0.02) / 1.2, (u2 + 0.42) / 1.2), 0.05, 3);
      }
    }
  }
  return dist();
}, { step: 0.65 });

// --- Artkey: Mastiv ------------------------------------------------------------------------------------------
// One bulldog, three lives: hanging jowls, a pushed-in nose, headphones and two paws over the edge. The first has his
// brain under a cracked glass dome, the second a cream hat pulled over one eye and a cigar, the third has been
// taken over by a fly.

const mastivRib = (t) => 0.018 * sin(t * 44);

/** What all three share. The fly has arms of his own in place of the paws. */
const mastivDog = (x, y, z, ax, v, n, paws = true) => {
  add(wedge(x, y, z, 0.92, 0.3, 1.04, 0.1, 0.3), 0);
  melt(egg(x, v - 0.1, n - 0.02, 0.86, 0.9, 0.46), 0.1, 1);
  melt(egg(ax - 0.52, v + 0.34, n - 0.1, 0.42, 0.44, 0.34), 0.1, 1);
  // Headphones.
  const h = hypot(v + 0.02, n + 0.02);
  add(smax(h - 0.37, abs(ax - 0.92) - 0.15, 0.08), 9);
  add(smax(h - 0.25, abs(ax - 1.05) - 0.07, 0.04), 10);
  // The band over the top, behind the ears.
  if (v > 0.1 && abs(n) < 0.6) add(tube(ax, v, n, [0.9, 0.26, 0, 0.1, 0.82, 0.7, 0.0, 0.1, 0.44, 0.97, 0.0, 0.09, 0, 1.04, 0.0, 0.09]), 9);
  if (n < -0.1 || dist() > 0.7) return;
  // Mouth, open under the flaps.
  carve(egg(x, v + 0.52, n - 0.6, 0.34, 0.27, 0.3), 0.05, 6);
  // Hoses along the lower lip and paws in front.
  if (v < 0) add(tube(ax, v, n, [0, -0.8, 0.42, 0.09, 0.42, -0.7, 0.42, 0.1, 0.76, -0.42, 0.26, 0.1]) - mastivRib(ax + 0.6 * v), 7);
  if (paws && v < 0) {
    const p = egg(ax - 0.44, v + 0.86, n - 0.4, 0.25, 0.16, 0.2);
    add(p < 0.1 ? p + 0.03 * smooth(0.05, 0, abs(abs(ax - 0.44) - 0.08)) * smooth(0.4, 0.55, n) : p, 8);
  }
  // Flaps.
  if (v < 0.5) melt(tube(ax, v, n, [0.07, 0.06, 0.56, 0.14, 0.26, -0.12, 0.58, 0.2, 0.42, -0.36, 0.5, 0.21, 0.36, -0.52, 0.48, 0.13]), 0.05, 2);
  melt(limb(x, v, n, 0, 0.34, 0.4, 0, 0.08, 0.58, 0.12, 0.14), 0.08, 1);
};

const mastivReanimated = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  mastivDog(x, y, z, ax, v, n);
  // Ears, a dark slot in each.
  add(egg((ax - 0.72) * 0.9 - (v - 0.84) * 0.43, (v - 0.84) * 0.9 + (ax - 0.72) * 0.43, n + 0.02, 0.18, 0.26, 0.15), 11);
  add(egg((ax - 0.74) * 0.9 - (v - 0.86) * 0.43, (v - 0.86) * 0.9 + (ax - 0.74) * 0.43, n - 0.09, 0.06, 0.13, 0.08), 6);
  if (n > 0 && dist() < 0.5) {
    // Brain, thick folds, two halves.
    const e = egg(x, v - 0.56, n - 0.12, 0.6, 0.36, 0.46);
    if (e < 0.1) add(max(e - 0.05 * abs(sin(noise(ax * 2.6, v * 2.6, n * 2.6, 6) * 12 + ax * 4)) ** 0.7, 0.012 - ax), 12); else add(e, 12);
    // Bone studs along the back of the dome.
    const k = every(x, 5, 0.27);
    add(egg(k, v - 0.94 + 0.35 * x * x, n - 0.16, 0.06, 0.1, 0.09), 11);
    // Eyes, wide open in dark hollows.
    melt(ring(ax - 0.35, v - 0.22, n - 0.47, 0.21, 0.07), 0.06, 1);
    carve(egg(ax - 0.35, v - 0.22, n - 0.62, 0.21, 0.19, 0.2), 0.03, 6);
    add(ball(ax - 0.34, v - 0.22, n - 0.46, 0.155), 3);
    paint(ball(ax - 0.32, v - 0.22, n - 0.62, 0.065), 4);
    add(tube(ax, v, n, [0.13, 0.43, 0.52, 0.05, 0.33, 0.46, 0.54, 0.065, 0.58, 0.3, 0.44, 0.05]), 1);
    if (dist() > 0.3) return max(dist(), -z);
    // Nose, with one long run of slime.
    add(egg(x, v - 0.06, n - 0.74, 0.19, 0.1, 0.1), 5);
    carve(ball(ax - 0.07, v - 0.06, n - 0.82, 0.035), 0.02, 5);
    add(tube(x, v, n, [0.08, 0.0, 0.72, 0.05, 0.16, -0.16, 0.76, 0.07, 0.24, -0.36, 0.72, 0.075, 0.27, -0.5, 0.66, 0.055]), 14);
    // Ribbed plate in the mouth.
    add(egg(x, v + 0.55, n - 0.3, 0.28, 0.2, 0.16) - 0.02 * sin(v * 34 - ax * 8), 7);
    // Edge of the glass: over the crown, and ragged under the eyes.
    add(tube(ax, v, n, [0, 1.02, 0.12, 0.035, 0.42, 0.95, 0.12, 0.035, 0.74, 0.66, 0.16, 0.035, 0.84, 0.3, 0.2, 0.035, 0.8, -0.1, 0.32, 0.035]), 13);
    add(tube(ax, v, n, [0.8, -0.1, 0.32, 0.04, 0.68, -0.2, 0.48, 0.045, 0.56, -0.08, 0.6, 0.04, 0.42, -0.16, 0.74, 0.045, 0.26, -0.06, 0.8, 0.04, 0.2, 0.12, 0.76, 0.035, 0.0, 0.26, 0.6, 0.035]), 13);
  }
  return max(dist(), -z);
};

const mastivGodfather = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  mastivDog(x, y, z, ax, v, n);
  // The one ear left in sight.
  add(egg((x - 0.76) * 0.9 - (v - 0.8) * 0.43, (v - 0.8) * 0.9 + (x - 0.76) * 0.43, n + 0.02, 0.18, 0.24, 0.14), 11);
  if (n > 0) {
    // Grey fur over the shoulders and cheeks.
    if (v < -0.3 && dist() < 0.08 && material() === 1) { paint(-1, 15); swell(0.03 * noise(x * 9, v * 9, n * 9, 3)); }
    // Eye with heavy lids, and the hollow where the other hides in the shade.
    melt(ring(x - 0.36, v - 0.16, n - 0.48, 0.17, 0.065), 0.05, 1);
    carve(egg(ax - 0.36, v - 0.16, n - 0.62, 0.16, 0.14, 0.18), 0.03, 6);
    add(ball(x - 0.36, v - 0.16, n - 0.46, 0.14), 3);
    paint(ball(x - 0.36, v - 0.15, n - 0.6, 0.065), 4);
    melt(limb(x, v, n, 0.0, 0.32, 0.52, 0.1, 0.04, 0.68, 0.07, 0.06), 0.03, 15);
    add(egg(x, v + 0.04, n - 0.74, 0.17, 0.12, 0.1), 5);
    add(limb(x, v, n, 0.24, -0.34, 0.56, 0.5, -0.2, 0.92, 0.075, 0.085), 4);
    add(ball(x - 0.52, v + 0.19, n - 0.95, 0.1), 14);
  }
  // The hat, tipped towards the far side: brim, crown with a dent, dark band.
  const a = x + 0.2, b = v - 0.5, c = n - 0.26, h = -0.36 * a + 0.82 * b + 0.445 * c, r = sqrt(max(0, a * a + b * b + c * c - h * h));
  add(smax(r - 0.76, abs(h - 0.12 * smooth(0.5, 0.8, r)) - 0.045, 0.06), 12);
  add(smax(r - 0.6 + 0.12 * h, abs(h - 0.26) - 0.27, 0.12), h > 0.03 && h < 0.23 ? 13 : 12);
  carve(egg(a + 0.36 * 0.6, b - 0.82 * 0.6, c - 0.445 * 0.6, 0.36, 0.2, 0.3), 0.1, 12);
  return max(dist(), -z);
};

const mastivFly = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  mastivDog(x, y, z, ax, v, n, false);
  // Spikes standing off the brow all the way round.
  const a = atan2(ax, v - 0.36), k = 0.36, b = a - k * clamp(round(a / k), 0, 6), r = hypot(ax * 0.86, v - 0.36);
  add(limb(r * cos(b), r * sin(b), n, 0.7, 0, 0.12, 0.93, 0, 0.2, 0.1, 0.015), 12);
  melt(egg(x, v - 0.42, n - 0.06, 0.82, 0.52, 0.42), 0.06, 12);
  if (n > 0) {
    // Compound eyes, with a hairy ridge between them.
    add(egg((ax - 0.48) * 0.94 + (v - 0.44) * 0.34, (v - 0.44) * 0.94 - (ax - 0.48) * 0.34, n - 0.32, 0.4, 0.36, 0.32), 3);
    melt(tube(ax, v, n, [0.12, 0.02, 0.6, 0.07, 0.5, 0.04, 0.54, 0.07, 0.8, 0.22, 0.34, 0.06]), 0.04, 12);
    melt(limb(x, v, n, 0, 0.86, 0.36, 0, 0.1, 0.58, 0.07, 0.1) - 0.02 * sin(v * 40), 0.04, 12);
    // Feelers: bone below, pale and curved above.
    add(tube(ax, v, n, [0.12, -0.04, 0.68, 0.05, 0.15, 0.22, 0.74, 0.07, 0.19, 0.46, 0.72, 0.075]), 13);
    add(tube(ax, v, n, [0.19, 0.46, 0.72, 0.055, 0.25, 0.76, 0.66, 0.055, 0.36, 1.02, 0.56, 0.055]), 11);
    // Arms: a fan of green ribs, an elbow, a red claw held inwards.
    if (ax > 0.1) {
      const f = egg(ax - 0.64, v + 0.12, n - 0.5, 0.22, 0.2, 0.2);
      add(f < 0.1 ? f - 0.03 * sin((v + 0.5 * (ax - 0.64) ** 2) * 46) : f, 8);
      add(tube(ax, v, n, [0.68, -0.22, 0.54, 0.1, 0.84, -0.4, 0.56, 0.1]), 8);
      add(tube(ax, v, n, [0.86, -0.42, 0.58, 0.11, 0.66, -0.56, 0.68, 0.11, 0.42, -0.58, 0.7, 0.03]), 14);
    }
    // Lip that glows, over a dark furry chest.
    add(egg(x, v + 0.84, n - 0.12, 0.72, 0.2, 0.34) - 0.012 * sin(x * 40 + 4 * sin(v * 20)), 1);
    add(tube(ax, v, n, [0, -0.78, 0.5, 0.06, 0.4, -0.7, 0.5, 0.085, 0.78, -0.46, 0.34, 0.07]), 7);
  }
  return max(dist(), -z);
};

model('fbdc556b', 'Artkey', 'Mastiv', 'body skin jowl eye pupil nose mouth hose paw can light ear crown trim drip fur', { skin: 'body', jowl: 'skin', nose: 'mouth', hose: 'mouth', paw: 'skin', can: 'body', light: 'can', ear: 'skin', crown: 'skin', trim: 'crown', drip: 'eye', fur: 'skin', pupil: 'mouth' }, mastivReanimated, {
  step: 0.66, defaults: { mouth: '#17151a', eye: '#e8e2d4' }, shapes: {
    hat: { map: mastivGodfather, of: (name) => name === 'The Dogfather' },
    fly: { map: mastivFly, of: (name) => name === 'Swarm Sovereign' },
  },
});

// --- Artkey: Leo ---------------------------------------------------------------------------------------------
// A lion with a film star's hair: a tall sweep of dark strands, a gold star over one eye, a neat moustache and
// beard, and ornate headphones pushed down to his jaw above a patterned collar.

const leoStar = (p, q) => {
  // Folded onto one half of one ray; the upright rays are the longer ones.
  const r = hypot(p, q), k = PI / 2, t = atan2(q, p) - 0.22, i = round(t / k), a = abs(t - k * i), R = i & 1 ? 0.42 : 0.31, L = hypot(R - 0.09, 0.09);
  return ((r * cos(a) - R) * 0.09 + r * sin(a) * (R - 0.09)) / L;
};

model('afa894f5', 'Artkey', 'Leo', 'body skin hair star nose muzzle eye pupil teeth can ring hub collar gold ear', { hair: 'body', star: 'body', nose: 'skin', muzzle: 'skin', teeth: 'muzzle', can: 'muzzle', ring: 'star', hub: 'body', collar: 'can', gold: 'star', ear: 'skin' }, (x, y, z) => {
  const Z = z - 0.6;
  let ax = abs(x), v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.0, 0.02, 0.2), 0);
  // Ears peep out from behind the hair.
  add(egg(ax - 0.74, v - 0.9, n + 0.12, 0.17, 0.17, 0.13), 14);
  carve(ball(ax - 0.75, v - 0.92, n - 0.02, 0.1), 0.03, 4);
  if (n > -0.5) {
    // Hair, combed up and back in thick strands that fan out from the brow.
    const h = smin(egg(x, v - 0.72, n - 0.08, 0.98, 0.38, 0.54), egg(ax - 0.74, v - 0.3, n + 0.08, 0.28, 0.52, 0.44), 0.15);
    if (h < 0.14) {
      const a = atan2(x * 0.8, v + 0.12);
      add(h - 0.055 * abs(sin(a * 9 + 0.5 * sin(n * 5 + a * 3))) - 0.02 * sin(a * 37 + n * 6), 2);
    } else add(h, 2);
  }
  const big = n > 0;
  if (big) {
    // Face, a size larger than the rest. Everything on it lies close to it.
    v = (v + 0.02) / 1.14; x /= 1.14; ax /= 1.14; n = (n - 0.06) / 1.08;
    add(egg(x, v - 0.08, n - 0.22, 0.64, 0.5, 0.42), 1);
    melt(egg(x, v + 0.24, n - 0.22, 0.46, 0.34, 0.36), 0.1, 1);
  }
  if (n > 0 && dist() < 0.4) {
    melt(egg(ax - 0.36, v + 0.06, n - 0.42, 0.17, 0.14, 0.16), 0.08, 1);
    melt(limb(x, v, n, 0, 0.3, 0.52, 0, 0.1, 0.62, 0.09, 0.08), 0.07, 1);
    carve(egg(ax - 0.28, v - 0.18, n - 0.68, 0.15, 0.12, 0.13), 0.05, 1);
    add(ball(ax - 0.28, v - 0.18, n - 0.51, 0.125), 6);
    paint(ball(ax - 0.26, v - 0.19, n - 0.63, 0.06), 7);
    add(tube(ax, v, n, [0.12, 0.31, 0.62, 0.04, 0.3, 0.4, 0.58, 0.05, 0.52, 0.29, 0.46, 0.03]), 2);
    // Muzzle, moustache, teeth, beard.
    melt(egg(ax - 0.12, v + 0.08, n - 0.62, 0.14, 0.125, 0.13), 0.03, 5);
    add(egg(x, v - 0.06, n - 0.72, 0.12, 0.085, 0.09), 4);
    add(tube(ax, v, n, [0.04, -0.17, 0.68, 0.05, 0.2, -0.22, 0.64, 0.06, 0.34, -0.12, 0.54, 0.035]), 2);
    carve(box(x, v + 0.3, n - 0.66, 0.17, 0.05, 0.14, 0.04), 0.03, 7);
    add(box(x, v + 0.3, n - 0.48, 0.16, 0.05, 0.08, 0.03), 8);
    add(egg(x, v + 0.43, n - 0.5, 0.17, 0.08, 0.11), 2);
    // Star.
    const s = leoStar(x + 0.29, v - 0.19);
    add(max(s * 0.8 + (n - 0.64) * 0.6, 0.56 - n), 3);
  }
  if (big) { v = v * 1.14 - 0.02; x *= 1.14; ax *= 1.14; n = n * 1.08 + 0.06; }
  // Collar and the breastplate under it.
  if (v < 0) add(tube(ax, v, n, [0, -0.72, 0.4, 0.13, 0.4, -0.68, 0.3, 0.13, 0.76, -0.56, 0.0, 0.12]), 12);
  add(smax(egg(x, v + 0.86, n - 0.08, 0.78, 0.24, 0.36), -z, 0.02), 13);
  // Headphones, turned a little to the front.
  const p = ax - 0.84, q = v + 0.44, o = n - 0.2, f = p * 0.72 + o * 0.69, g = o * 0.72 - p * 0.69, r = hypot(q, g);
  add(smax(r - 0.38, abs(f) - 0.14, 0.05), 9);
  add(smax(abs(r - 0.19) - 0.055, abs(f - 0.12) - 0.09, 0.03), 10);
  add(smax(r - 0.14, abs(f - 0.1) - 0.07, 0.03), 11);
  paint(max(abs(r - 0.265) - 0.02, 0.1 - f), 11);
  if (r < 0.9) add(tube(p, q, o, [0.13, 0.0, 0.13, 0.055, 0.02, 0.26, 0.02, 0.06, -0.02, 0.5, -0.3, 0.06]), 9);
  return max(dist(), -z);
}, { step: 0.62, defaults: { eye: '#dcd6cc', pupil: '#1c1719' } });

// --- Artkey: Nanoform Beowulf --------------------------------------------------------------------------------
// The small, flat Beowulf: a stitched teddy bear tucked into a denim key with red headphones on, paws over the edge
// and a pocket on the front.

const nanoBeowulfDash = (d, t, w = 0.07) => max(d, abs(t / w - round(t / w)) * w - w * 0.33);
const NANO_BEOWULF_PATCH = [0.0, 0.16, 0.05, 0.07, 0.15, 0.08, 0.09, -0.01, 0.13, -0.11, 0.03, -0.07, -0.05, -0.14, -0.07, -0.04, -0.16, -0.02, -0.08, 0.04, -0.09, 0.13];

model('36808346', 'Artkey', 'Nanoform Beowulf', 'body skin panel ear muzzle nose cheek paw cup patch stitch seam button', { skin: 'body', panel: 'skin', ear: 'panel', muzzle: 'panel', cheek: 'skin', paw: 'panel', cup: 'body', patch: 'muzzle', nose: 'stitch', seam: 'body', button: 'cup' }, (x, y, z) => {
  const Z = z - 0.86;
  let ax = abs(x), v = y * 0.94 + Z * 0.342, n = Z * 0.94 - y * 0.342;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.1, 0, 1.6), n - 0.02, 0.1), 0);
  // Seams: along the edge of the top, and the pocket on the front.
  if (dist() < 0.03) {
    if (n > -0.03 && nanoBeowulfDash(abs(rect(x, v, 0.82, 0.9, 0.12)) - 0.02, ax > abs(v) ? v : x, 0.16) < 0) paint(-1, 11);
    if (y < -0.7) {
      const d = poly(ax, z, [-0.1, 0.42, 0.44, 0.42, 0.44, 0.2, 0.3, 0.1, -0.1, 0.1]);
      if (abs(d) < 0.02) paint(-1, 11);
    }
  }
  add(egg(ax - 0.42, y + 0.94, z - 0.44, 0.12, 0.08, 0.09), 12);
  // Headphones: a cup on each side.
  add(box(ax - 1.0, v - 0.04, n + 0.06, 0.17, 0.4, 0.3, 0.13), 8);
  if (n > -0.2) {
    // The bear is a size larger than the top it sits on.
    x /= 1.14; ax /= 1.14; v = (v + 0.12) / 1.14; n /= 1.14;
    // Ears, then the head in three panels.
    add(egg(ax - 0.6, v - 0.68, n - 0.12, 0.27, 0.25, 0.16), 3);
    carve(egg(ax - 0.6, v - 0.66, n - 0.3, 0.17, 0.15, 0.13), 0.05, 1);
    const w = x < 0 ? x + 0.2 + 0.36 * max(0, v) ** 1.5 : 1;
    add(egg(x, v - 0.16, n - 0.02, 0.76, 0.68, 0.44), w < 0 ? 2 : 1);
    if (n > 0.15) {
      raise(min(nanoBeowulfDash(abs(w) - 0.034, v, 0.1), nanoBeowulfDash(line(x, v, 0.2, 0.05, 0.16, 0.52, 0.034), v, 0.1)), 0.02, 10);
      // Patch, sewn on with a stitch at every point.
      const p = x - 0.16, q = v - 0.54;
      raise(poly(p, q, NANO_BEOWULF_PATCH) - 0.05, 0.03, 9);
      const a = atan2(q, p) + 0.3, k = (2 * PI) / 6, b = a - k * round(a / k), r = hypot(p, q);
      raise(max(abs(r * sin(b)) - 0.026, abs(r - 0.19) - 0.05), 0.045, 10);
    }
    // Cheeks, muzzle, nose, eyes, paws.
    add(egg(ax - 0.46, v + 0.36, n - 0.06, 0.28, 0.19, 0.24), 6);
    add(egg(ax - 0.17, v + 0.35, n - 0.28, 0.21, 0.24, 0.26), 4);
    add(egg(x, v + 0.58, n - 0.2, 0.12, 0.07, 0.14), 4);
    add(egg(x, v + 0.15, n - 0.5, 0.13, 0.085, 0.09), 5);
    add(egg(ax - 0.32, v - 0.02, n - 0.4, 0.105, 0.15, 0.1), 5);
    if (dist() > -0.02) paint(ball(ax - 0.29, v - 0.08, n - 0.5, 0.036), 9);
    add(egg((ax - 0.74) * 0.94 + (v + 0.66) * 0.34, (v + 0.66) * 0.94 - (ax - 0.74) * 0.34, n - 0.08, 0.17, 0.25, 0.18), 7);
  }
  return dist();
}, { step: 0.6, defaults: { stitch: '#1d1716' } });

// --- Artkey: the Nanoform Snuggle Squad -----------------------------------------------------------------------
// Stuffed animals mended with thread, tucked into the bib of a pair of dungarees that is the key itself: a pocket
// and two brass buttons on the front, paws over the edge, and red headphones with a cross on each cup.

const nanoPocket = [-0.36, 0.13, 0.36, 0.13, 0.33, -0.12, 0.2, -0.24, -0.2, -0.24, -0.33, -0.12];

/** Dungarees, bib, buttons and pocket. 0 body, 3 cup, 4 black thread, 5 pale thread, 6 button. */
const nanoSuit = (x, y, z, ax, v, n) => {
  add(wedge(x, y, z, 0.9, 0.16, 1.12, 0.36, 0.1), 0);
  if (dist() < 0.04 && ax < 0.98) {
    // Down the slope and on over the edge, as one sheet.
    const w = n > 0.33 ? v : y < -0.7 ? -0.88 - (0.32 - z) : 9;
    if (w < 0) paint(abs(poly(x, w + 0.9, nanoPocket)) - 0.022, 5);
    if (w < 9) paint(max(abs(w + 0.62 + 0.1 * x * x) - 0.016, 0.4 - ax, ax - 0.86), 5);
    if (n < 0.33 && ax > 0.8) paint(max(min(abs(y - 0.62), abs(y + 0.8)) - 0.022, abs(every(z, 9, 0.17)) - 0.055), 5);
    if (z > 1.05) paint(max(abs(y - 0.68) - 0.02, abs(every(x, 11, 0.17)) - 0.055), 5);
  }
};

/** Paws over the edge of the bib, buttons and headphones, drawn over the head. */
const nanoGear = (x, y, z, ax, v, n) => {
  raise(max(abs(v + 0.47 - 0.12 * x * x) - 0.035, ax - 0.6), 0.03, 0);
  add(egg(ax - 0.29, v + 0.56, n - 0.43, 0.085, 0.075, 0.06), 6);
  // Cups that face half forwards.
  const p = (ax - 0.88) * 0.8 + (n - 0.34) * 0.6, q = (n - 0.34) * 0.8 - (ax - 0.88) * 0.6, r = hypot(q * 1.08, (v - 0.2) * 0.84);
  if (r < 0.7) {
    add(smax(r - 0.34, abs(p + 0.02) - 0.13, 0.1), 3);
    if (p > 0.05) paint(min(line(q, v - 0.2, -0.13, 0.17, 0.11, -0.17, 0.026), line(q, v - 0.2, 0.13, 0.13, -0.12, -0.14, 0.026)), 4);
  }
};

/** A stuffed head: round on top and wide below. */
const nanoHead = (x, v, n) => smax(box(x, v - 0.3, n - 0.2, 0.82, 0.68, 0.54, 0.48), egg(x, v - 0.2, n - 0.12, 0.92, 0.82, 0.66), 0.12);

const nanoPaw = (ax, v, n, fur, light) => {
  add(limb(ax, v, n, 0.84, -0.2, 0.36, 0.7, -0.44, 0.48, 0.16, 0.2), fur);
  paint(ball(ax - 0.66, v + 0.56, n - 0.54, 0.27), light);
};

/** Stitches: short bars across a seam that runs from a to b. */
const nanoSeam = (u, w, ax, ay, bx, by, count, half) => {
  const L = hypot(bx - ax, by - ay), c = (bx - ax) / L, s = (by - ay) / L, p = (u - ax) * c + (w - ay) * s - L / 2, q = (w - ay) * c - (u - ax) * s;
  return min(max(abs(p) - L / 2, abs(q) - 0.014), rect(every(p, count, L / count), q, 0.022, half, 0.01));
};

// --- Artkey: Nanoform Hipo ---

const nanoHipoPatch = [-0.52, 0.5, -0.4, 0.44, -0.3, 0.5, -0.14, 0.5, -0.18, 0.6, -0.06, 0.68, -0.18, 0.74, -0.3, 0.7, -0.44, 0.74, -0.42, 0.62];

model('b9f50d7', 'Artkey', 'Nanoform Hipo', 'body fur light cup mark thread knob snout inner button lash patch', { light: 'fur', snout: 'light', inner: 'light', patch: 'light' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  nanoSuit(x, y, z, ax, v, n);
  if (n > -0.1) {
    // Round ears folded over at the corners.
    add(smax(egg(ax - 0.58, v - 0.9, n - 0.3, 0.23, 0.21, 0.18), -egg(ax - 0.59, v - 0.88, n - 0.5, 0.14, 0.13, 0.11), 0.05), 1);
    paint(egg(ax - 0.59, v - 0.88, n - 0.47, 0.15, 0.14, 0.15), 8);
    // Head, and the pale jowls below it.
    add(nanoHead(x, v, n), 1);
    add(egg(ax - 0.32, v + 0.09, n - 0.42, 0.46, 0.28, 0.38), 2);
    // A broad snout in two lobes, with nostrils on top.
    add(egg(x, v - 0.02, n - 0.62, 0.36, 0.22, 0.24), 7);
    melt(egg(ax - 0.19, v + 0.1, n - 0.68, 0.23, 0.21, 0.24), 0.06, 7);
    melt(ball(ax - 0.2, v - 0.17, n - 0.74, 0.11), 0.05, 7);
    carve(egg(ax - 0.2, v - 0.18, n - 0.86, 0.055, 0.05, 0.08), 0.02, 4);
    if (dist() < 0.05) {
      paint(max(egg(ax - 0.55, v - 0.0, n - 0.6, 0.12, 0.09, 0.25), 0.3 - n), 3);
      if (v > 0.4) {
        raise(poly(x + 0.04, v - 0.08, nanoHipoPatch) - 0.03, 0.03, 11, 0.02);
        paint(min(line(x, v, -0.58, 0.62, -0.46, 0.6, 0.028), line(x, v, -0.4, 0.86, -0.38, 0.74, 0.028), line(x, v, -0.2, 0.64, -0.08, 0.6, 0.028), line(x, v, -0.44, 0.48, -0.36, 0.6, 0.028), line(x, v, -0.16, 0.84, -0.22, 0.74, 0.028)), 4);
      }
      paint(nanoSeam(x, v, 0.06, 0.92, 0.2, 0.42, 4, 0.095), 4);
    }
    // One eye shut under a white lid, a button sewn on for the other.
    raise(line(x, v, -0.48, 0.33, -0.32, 0.28, 0.06), 0.04, 10);
    raise(line(x, v, -0.52, 0.26, -0.26, 0.19, 0.03), 0.035, 4);
    const bx = x - 0.36, bv = v - 0.3, r = hypot(bx, bv);
    if (r < 0.4) {
      add(smax(r - 0.2, abs(n - 0.68) - 0.07, 0.04), 4);
      add(hypot(r - 0.165, n - 0.75) - 0.04, 4);
      add(coil(bx, bv, n - 0.74, 0.13, 1.6, 0.028), 9);
    }
    nanoPaw(ax, v, n, 1, 2);
    if (x < 0) paint(min(line(x, v, -0.8, -0.24, -0.68, -0.3, 0.02), line(x, v, -0.72, -0.2, -0.76, -0.34, 0.02)), 4);
    nanoGear(x, y, z, ax, v, n);
  }
  return dist();
}, { step: 0.8, defaults: { mark: '#1d1512', lash: '#efe6dc' } });

// --- Artkey: Nanoform Sirius ---

const nanoSiriusEar = [-0.2, -0.16, -0.12, 0.12, 0.03, 0.34, 0.16, 0.08, 0.2, -0.2];
const nanoSiriusPatch = [0.12, 0.36, 0.84, 0.78, 0.96, 0.1, 0.62, 0.0, 0.34, 0.1];

model('b81af018', 'Artkey', 'Nanoform Sirius', 'body fur light cup mark thread knob muzzle inner spot patch tongue', { light: 'fur', muzzle: 'light', inner: 'fur', spot: 'light', patch: 'fur', tongue: 'cup' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  nanoSuit(x, y, z, ax, v, n);
  if (n > -0.1) {
    // Pointed ears that lean outwards.
    const eu = (ax - 0.62) * 0.94 - (v - 0.86) * 0.34, ev = (v - 0.86) * 0.94 + (ax - 0.62) * 0.34, e = poly(eu, ev, nanoSiriusEar) - 0.03;
    add(smax(e, abs(n - 0.36) - 0.12, 0.07), 1);
    paint(max(e + 0.075, 0.38 - n), 8);
    // A smooth round head and fat pale cheeks.
    add(nanoHead(x, v, n), 1);
    add(egg(ax - 0.32, v + 0.09, n - 0.4, 0.43, 0.28, 0.37), 2);
    if (dist() < 0.05) {
      if (v < 0.7 && material() === 1) paint(max(poly(x, v, nanoSiriusPatch), 0.3 - n), 10);
      paint(max(egg(ax - 0.58, v - 0.02, n - 0.6, 0.12, 0.09, 0.25), 0.3 - n), 3);
      if (x < 0) paint(nanoSeam(x, v, -0.6, 0.68, -0.28, 0.86, 4, 0.07), 4);
    }
    // The seam from the brow to the ear, in thick black thread.
    if (x > 0) raise(nanoSeam(x, v, 0.1, 0.34, 0.72, 0.68, 7, 0.1), 0.035, 4);
    // Heavy-lidded eyes under a pale spot.
    raise(disc(ax - 0.33, v - 0.42, 0.11, 0.075), 0.03, 9);
    add(egg(ax - 0.33, v - 0.25, n - 0.68, 0.16, 0.095, 0.09), 4);
    add(limb(ax, v, n, 0.18, 0.32, 0.7, 0.48, 0.34, 0.66, 0.035, 0.035), 1);
    paint(ball(ax - 0.38, v - 0.255, n - 0.77, 0.04), 7);
    // Muzzle, nose and tongue.
    add(egg(x, v + 0.29, n - 0.7, 0.12, 0.13, 0.12), 11);
    add(egg(ax - 0.165, v + 0.06, n - 0.7, 0.19, 0.175, 0.19), 7);
    add(egg(x, v - 0.11, n - 0.82, 0.14, 0.095, 0.1), 4);
    nanoPaw(ax, v, n, 2, 2);
    if (x < 0) paint(min(line(x, v, -0.78, -0.24, -0.66, -0.32, 0.02), line(x, v, -0.68, -0.22, -0.76, -0.36, 0.02)), 4);
    nanoGear(x, y, z, ax, v, n);
  }
  return dist();
}, { step: 0.7, defaults: { mark: '#17120f' } });

// --- Artkey: Nanoform Tusk ---

const nanoTuskEar = [-0.18, -0.2, -0.2, 0.1, 0.02, 0.24, 0.22, 0.22, 0.2, -0.04, 0.12, -0.22];
const nanoTuskTrunk = [0.02, 0.22, 0.6, 0.21, -0.05, 0.04, 0.74, 0.22, -0.07, -0.18, 0.8, 0.17, 0.08, -0.34, 0.78, 0.14, 0.3, -0.31, 0.76, 0.12, 0.38, -0.12, 0.76, 0.1, 0.25, -0.05, 0.8, 0.08];
const nanoTuskBlue = [0.14, 0.24, 0.12, 0.38, 0.26, 0.48, 0.48, 0.48, 0.62, 0.38, 0.6, 0.22, 0.34, 0.18];
const nanoTuskGrey = [-0.96, 0.0, -0.96, 0.74, -0.62, 0.74, -0.24, 0.2, -0.36, 0.0];

model('282c753e', 'Artkey', 'Nanoform Tusk', 'body fur light cup mark thread knob patch inner grey tusk', { light: 'fur', patch: 'body', inner: 'light', grey: 'light' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  nanoSuit(x, y, z, ax, v, n);
  if (n > -0.1) {
    // Small ears folded forwards at the tip.
    const e = poly(ax - 0.66, v - 0.88, nanoTuskEar) - 0.03;
    add(smax(e, abs(n - 0.36) - 0.12, 0.07), 1);
    if (n > 0.4) carve(e + 0.09, 0.03, 8);
    melt(limb(ax, v, n, 0.54, 0.98, 0.46, 0.74, 1.04, 0.44, 0.05, 0.05), 0.04, 1);
    add(nanoHead(x, v, n), 1);
    add(egg(ax - 0.3, v + 0.12, n - 0.38, 0.42, 0.24, 0.34), 2);
    if (dist() < 0.05) {
      if (x < 0) {
        paint(max(poly(x, v, nanoTuskGrey), 0.2 - n), 9);
        paint(nanoSeam(x, v, -0.64, 0.72, -0.44, 0.44, 4, 0.08), 4);
      }
      paint(nanoSeam(x, v, 0.12, 0.94, 0.16, 0.5, 4, 0.085), 4);
      paint(max(egg(ax - 0.58, v - 0.04, n - 0.6, 0.12, 0.08, 0.25), 0.3 - n, -x), 3);
    }
    // One black eye; over the other a blue patch, held by stitches, with a cross on it.
    raise(poly(x, v, nanoTuskBlue) - 0.03, 0.05, 7);
    raise(min(line(x, v, 0.3, 0.42, 0.44, 0.26, 0.03), line(x, v, 0.44, 0.42, 0.3, 0.26, 0.03)), 0.03, 4);
    for (const [a, b, c, d] of [[0.04, 0.42, 0.18, 0.38], [0.06, 0.3, 0.2, 0.29], [0.54, 0.46, 0.66, 0.51], [0.56, 0.34, 0.7, 0.35]]) raise(line(x, v, a, b, c, d, 0.024), 0.03, 4);
    add(egg(x + 0.42, v - 0.26, n - 0.68, 0.125, 0.14, 0.09), 4);
    paint(ball(x + 0.39, v - 0.32, n - 0.76, 0.042), 10);
    // The trunk comes down between the tusks, rolls up to the right and is wrinkled all the way.
    const t = tube(x, v, n, nanoTuskTrunk);
    add(t < 0.05 && v > -0.1 ? t - 0.008 * sin(v * 40) : t, 2);
    add(limb(x, v, n, -0.24, -0.04, 0.7, -0.32, -0.26, 0.82, 0.11, 0.06), 10);
    add(limb(x, v, n, 0.52, -0.12, 0.66, 0.53, 0.1, 0.84, 0.095, 0.05), 10);
    nanoPaw(ax, v, n, 1, 2);
    if (x < 0) paint(min(line(x, v, -0.78, -0.24, -0.66, -0.32, 0.02), line(x, v, -0.68, -0.22, -0.76, -0.36, 0.02)), 4);
    nanoGear(x, y, z, ax, v, n);
  }
  return dist();
}, { step: 0.65, defaults: { mark: '#1b1311', tusk: '#efe6dc' } });

// --- Artkey: Droplet Bros --------------------------------------------------------------------------------------
// Four brothers who live in a soft block of slime. It has run down round a hole in the front, and a face looks out
// of it: Veilo with four sleepy lids, Fumio with one cross eye, Plumo with two, Wiiso a pale mask. The slime piles up
// into a different curl on each of them, gloves hold on to the front corners and a number is printed between them.

const dropletRim = (x, w) => { const a = atan2(w, x); return disc(x, w, 0.6, 0.53) - 0.05 * sin(a * 6 + 0.6) - 0.045 * sin(a * 3 - 1.2); };
const dropletZero = [0, -0.7, 0, 0.7, 0.3, 1, 0.7, 1, 1, 0.7, 1, -0.7, 0.7, -1, 0.3, -1, 0, -0.7];
const dropletDigit = {
  0: dropletZero, 1: [0.1, 0.6, 0.55, 1, 0.55, -1, 0.1, -1, 1, -1],
  2: [0, 0.6, 0.2, 1, 0.8, 1, 1, 0.7, 1, 0.2, 0, -0.6, 0, -1, 1, -1],
};
const dropletNumber = (x, w, word) => {
  let d = 9;
  for (let i = 0; i < word.length; i++) { const p = dropletDigit[word[i]], u = (x + 0.27 - i * 0.31) / 0.21, q = w / 0.14; for (let j = 2; j < p.length; j += 2) d = min(d, line(u, q, p[j - 2], p[j - 1], p[j], p[j + 1], 0.2)); }
  return d * 0.14;
};

// Slime on the crown: x, v, n, radius, …
const dropletCurl = {
  veilo(x, v, n) {
    melt(tube(x, v, n, [-0.5, 0.6, 0.3, 0.09, -0.1, 0.72, 0.34, 0.12, 0.3, 0.72, 0.38, 0.17, 0.6, 0.6, 0.34, 0.2, 0.74, 0.26, 0.28, 0.14, 0.74, -0.1, 0.26, 0.1]), 0.1, 0);
    melt(tube(x, v, n, [0.6, 0.62, 0.3, 0.2, 0.62, 0.86, 0.24, 0.18, 0.5, 1.02, 0.22, 0.12]), 0.1, 1);
    melt(ball(x - 0.42, v - 1.0, n - 0.26, 0.12), 0.05, 1);
    melt(ball(x - 0.7, v - 1.0, n - 0.18, 0.12), 0.05, 1);
  },
  fumio(x, v, n) {
    melt(tube(x, v, n, [-0.66, 0.68, 0.24, 0.18, 0.5, 0.76, 0.28, 0.15]), 0.08, 0);
    for (let i = 0; i < 4; i++) melt(ball(x + 0.44 - i * 0.31, v - 0.74 - 0.05 * (i & 1), n - 0.38, 0.19 + 0.03 * (i & 1)), 0.05, 0);
    melt(tube(x, v, n, [-0.68, 0.7, 0.24, 0.17, -0.84, 0.78, 0.22, 0.12, -0.88, 0.94, 0.2, 0.11]), 0.06, 1);
    melt(tube(x, v, n, [0.46, 0.8, 0.28, 0.17, 0.62, 0.96, 0.22, 0.14, 0.48, 1.08, 0.2, 0.1]), 0.06, 1);
  },
  plumo(x, v, n, tick = 1) {
    melt(tube(x, v, n, [-0.5, 0.56, 0.3, 0.09, -0.1, 0.66, 0.36, 0.13, 0.2, 0.62, 0.44, 0.2, 0.36, 0.84, 0.36, 0.25, 0.22, 1.02, 0.24, 0.16]), 0.08, 0);
    melt(ball(x - 0.12, v - 1.04, n - 0.24, 0.14), 0.05, 1);
    melt(ball(x - 0.4, v - 0.62, n - 0.52, 0.16), 0.08, 0);
    // A green tick across the drop.
    if (tick) paint(max(min(line(x, v, 0.2, 0.86, 0.42, 0.68, 0.04), line(x, v, 0.42, 0.68, 0.56, 0.9, 0.04)), 0.4 - n), 6);
  },
  wiiso(x, v, n) {
    melt(tube(x, v, n, [-0.56, 0.52, 0.3, 0.1, -0.2, 0.7, 0.38, 0.14, 0.1, 0.72, 0.42, 0.18, 0.5, 0.62, 0.36, 0.13, 0.62, 0.3, 0.3, 0.1]), 0.08, 0);
    add(tube(x, v, n, [0.06, 0.74, 0.38, 0.2, -0.12, 0.96, 0.3, 0.17, 0.0, 1.12, 0.24, 0.13, 0.18, 1.06, 0.26, 0.11, 0.18, 0.94, 0.32, 0.08]), 1);
  },
};

const dropletFace = {
  veilo(x, w, n, ax) {
    // Two tall eyes with a band across, and a sleeping lid above and below it.
    const e = egg(ax - 0.2, w, n - 0.24, 0.16, 0.26, 0.14);
    add(e, 3);
    paint(max(abs(w) - 0.04, e - 0.02), 4);
    paint(max(min(line(ax, w, 0.1, 0.15, 0.2, 0.1, 0.02), line(ax, w, 0.2, 0.1, 0.3, 0.15, 0.02), line(ax, w, 0.1, -0.11, 0.2, -0.16, 0.02), line(ax, w, 0.2, -0.16, 0.3, -0.11, 0.02)), e - 0.02), 5);
    add(ball(x - 0.48, w - 0.16, n - 0.28, 0.08), 0);
  },
  fumio(x, w, n) {
    const e = ball(x, w, n - 0.12, 0.33);
    add(e, 3);
    paint(max(min(line(x, w, -0.16, -0.0, 0.2, 0.17, 0.028), max(disc(x, w - 0.01, 0.095, 0.085), w - 0.07 - 0.48 * x)), e - 0.02), 5);
    add(ball(x + 0.48, w - 0.14, n - 0.34, 0.1), 0);
  },
  plumo(x, w, n, ax) {
    add(limb(ax, w, n, 0.27, 0.12, 0.32, 0.32, 0.34, 0.36, 0.04, 0.035), 4);
    const e = egg(ax - 0.205, w + 0.05, n - 0.26, 0.2, 0.165, 0.15);
    add(e, 3);
    paint(max(min(line(ax, w, 0.0, -0.04, 0.36, 0.08, 0.022), disc(ax - 0.17, w + 0.05, 0.05, 0.045)), e - 0.02), 5);
    add(egg(x - 0.46, w - 0.18, n - 0.36, 0.09, 0.13, 0.08), 0);
  },
  wiiso(x, w, n, ax) {
    carve(egg(ax - 0.19, w - 0.08, n - 0.3, 0.115, 0.23, 0.12), 0.04, 5);
    if (n > 0.1) paint(line(ax, w, 0, -0.29, 0.07, -0.22, 0.022), 5);
  },
};

const dropletBro = (who, word) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v - 0.12;
  begin();
  add(wedge(x, y, z, 0.88, 0.32, 1.12, 0.3, 0.2), 0);
  // Knobs on both flanks.
  const kp = (ax - 0.86) * 0.86 + (n - 0.18) * 0.51, kq = (n - 0.18) * 0.86 - (ax - 0.86) * 0.51, kv = v - 0.24, k = hypot(kq, kv);
  if (k < 0.4) {
    add(smax(k - 0.17, abs(kp) - 0.1, 0.05), 6);
    if (kp > 0.04) paint(who === 'fumio' ? line(kq, kv, -0.1, -0.05, 0.1, 0.07, 0.035) : disc(kq, kv, who === 'veilo' ? 0.07 : 0.09, 0.105), 7);
  }
  if (n < -0.2) return dist();
  dropletCurl[who](x, v, n);
  // The hole, its fat wavy rim, and the face that fills it.
  const q = dropletRim(x, w);
  melt(hypot(q - 0.07, (n - 0.33) * 0.8) - 0.095 - 0.02 * sin(atan2(w, x) * 4), 0.1, 0);
  carve(max(q, 0.02 - n), 0.05, 2);
  if (q < 0.12) {
    add(smax(egg(x, w, n + 0.06, 0.62, 0.6, 0.3), q - 0.04, 0.03), 2);
    if (who === 'fumio' || who === 'veilo') if (dist() < 0.04 && material() === 2) sink(abs(ax - 0.12 + w * 0.62) - 0.014 + (w > -0.2 ? 1 : 0), 0.03, 5);
    dropletFace[who](x, w, n, ax);
  }
  // Drips off the lower lip.
  melt(tube(x, v, n, [0.12, -0.4, 0.38, 0.1, 0.3, -0.42, 0.36, 0.1]), 0.1, 0);
  // Gloves, a cuff and the start of an arm at each lower corner.
  const g = limb(ax, v, n, 0.84, -0.36, 0.24, 0.62, -0.76, 0.32, 0.13, 0.17), t = (ax - 0.84) * -0.48 + (v + 0.36) * -0.88 + 0.3 * abs(n - 0.4);
  if (g < 0.1) {
    melt(g, 0.03, t < 0.06 ? 8 : 9);
    if (material() >= 8) { paint(abs(t - 0.09) - 0.035, 10); }
  }
  if (dist() < 0.04 && v < -0.4 && ax < 0.5) {
    if (who === 'wiiso') { paint(disc(x, v + 0.72, 0.26, 0.15), 4); paint(max(abs(abs(v + 0.72 - 0.25 * ax) - 0.09) - 0.02, abs(ax - 0.3) - 0.14), 11); }
    else paint(dropletNumber(x, v + 0.76, word), 11);
  }
  return dist();
};

// Two more sets of brothers. In the first, Veilo is player 99 in a track suit with striped sleeves, a boy with a black
// fringe and tall staring eyes, and the others are guards: a black mask with a circle, triangle or square, and cords
// that run from the knobs down to the foot. The second set is clear candy with bare faces, sparkling eyes and a name plate.
const a3Star = (u, w, r) => hypot(u, w) - r * (0.68 + 0.32 * cos(5 * atan2(u, w)));
const a3Spark = (u, w, r) => (abs(u) ** 0.6 + abs(w) ** 0.6 - r ** 0.6) * 0.4;

const a3DropFace = {
  boy(x, w, n, ax) {
    const e = egg(ax - 0.19, w - 0.02, n - 0.2, 0.185, 0.265, 0.12);
    add(e, 5);
    paint(max(-w - 0.12, disc(ax - 0.19, w - 0.0, 0.2, 0.25)), 2);
    paint(disc(ax - 0.19, w - 0.04, 0.135, 0.2), 3);
    paint(disc(ax - 0.17, w - 0.09, 0.05, 0.055), 5);
    // A fringe cut in spikes, longer at the temples.
    if (material() === 2) paint(0.2 + 0.15 * abs(((x * 5.2 + 9.5) % 1) - 0.5) * 2 + 0.1 * cos(x * 6) - w, 5);
  },
  guard: (sign) => (x, w, n, ax) => {
    add(egg(x, w, n - 0.12, 0.42, 0.42, 0.2), 2);
    raise(sign(x, w, ax), 0.02, 3, 0.02);
  },
  // Half closed glossy eyes and red cheeks.
  sleepy(x, w, n, ax) {
    paint(disc(ax - 0.42, w + 0.2, 0.1, 0.12), 12);
    add(egg(ax - 0.2, w, n - 0.22, 0.19, 0.145, 0.12), 5);
    if (material() === 5) { paint(max(disc(ax - 0.2, w - 0.05, 0.14, 0.075), 0.02 - w), 3); paint(disc(x + (x > 0 ? -0.24 : 0.17), w + 0.065, 0.05, 0.035), 15); }
  },
  // One big eye with two stars and a heart in it.
  dreamy(x, w, n) {
    const e = ball(x, w, n - 0.12, 0.34), px = x - 0.05;
    add(e, 3);
    if (material() !== 3) return;
    paint(max(x + 0.14, disc(x, w, 0.33)), 4);
    paint(disc(px, w, 0.24), 5);
    paint(min(a3Star(px + 0.05, w - 0.13, 0.115), a3Star(px + 0.05, w + 0.13, 0.115)), 13);
    paint(min(disc(px + 0.17, w, 0.04), min(hypot(px - 0.075, w - 0.035) - 0.045, hypot(px - 0.145, w - 0.035) - 0.045, poly(px, w, [0.03, 0.02, 0.19, 0.02, 0.11, -0.09]))), 14);
  },
  // Tall dark eyes with a spark in each, over pink cheeks.
  sparkling(x, w, n, ax) {
    paint(disc(ax - 0.4, w + 0.3, 0.22, 0.16), 12);
    add(egg(ax - 0.175, w - 0.02, n - 0.22, 0.155, 0.25, 0.12), 5);
    if (material() !== 5) return;
    const u = x - (x > 0 ? 0.2 : -0.15);
    paint(a3Spark(u, w + 0.02, 0.17), 13);
    paint(min(disc(u + 0.05, w - 0.16, 0.05, 0.045), disc(u, w + 0.17, 0.06, 0.03)), 14);
  },
  // Tall eyes full of stars, pink and gold.
  starry(x, w, n, ax) {
    paint(disc(ax - 0.44, w + 0.18, 0.12, 0.1), 12);
    add(egg(ax - 0.19, w - 0.02, n - 0.22, 0.165, 0.25, 0.12), 5);
    if (material() !== 5) return;
    const u = x - (x > 0 ? 0.19 : -0.19);
    paint(a3Star(u + 0.035, w + 0.08, 0.11), 15);
    paint(a3Star(u - 0.075, w - 0.05, 0.075), 13);
    paint(disc(u + 0.03, w - 0.16, 0.06, 0.05), 14);
  },
};
const a3Signs = {
  circle: (x, w) => abs(hypot(x, w) - 0.27) - 0.035,
  triangle: (x, w, ax) => abs(max(ax * 0.87 + (w - 0.3) * 0.5, -w - 0.2) + 0.03) - 0.035,
  square: (x, w) => abs(rect(x, w, 0.27, 0.25, 0.02)) - 0.035,
};

/** One of the two nines on the track suit. */
const a3Nine = (u, w) => min(line(u, w, -0.1, 0.15, 0.1, 0.15, 0.027), line(u, w, 0.1, 0.15, 0.1, -0.15, 0.027), line(u, w, -0.1, 0.15, -0.1, 0.01, 0.027), line(u, w, -0.1, 0.01, 0.1, 0.01, 0.027), line(u, w, -0.1, -0.15, 0.1, -0.15, 0.027));

const a3Droplet = (look, face, curl) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v - 0.12;
  begin();
  add(wedge(x, y, z, 0.88, 0.32, 1.12, 0.3, 0.2), 0);
  const kp = (ax - 0.86) * 0.86 + (n - 0.18) * 0.51, kq = (n - 0.18) * 0.86 - (ax - 0.86) * 0.51, kv = v - 0.24, k = hypot(kq, kv);
  if (k < 0.4) {
    add(smax(k - 0.18, abs(kp) - 0.1, 0.05), 6);
    if (kp > 0.04) paint(disc(kq, kv, look === 'guard' ? 0.075 : 0.11, 0.115), 7);
  }
  if (n < -0.2) return dist();
  dropletCurl[curl](x, v, n, 0);
  // A pale stripe over the curl.
  if (look === 'track') paint(max(line(x, v, 0.34, 0.4, 0.3, 1.0, 0.055), 0.3 - n), 4);
  const q = dropletRim(x, w);
  melt(hypot(q - 0.07, (n - 0.33) * 0.8) - 0.095 - 0.02 * sin(atan2(w, x) * 4), 0.1, 0);
  carve(max(q, 0.02 - n), 0.05, 2);
  if (q < 0.12) {
    add(smax(egg(x, w, n - 0.05, 0.66, 0.64, 0.3), q - 0.04, 0.03), 2);
    face(x, w, n - 0.1, ax);
  }
  melt(tube(x, v, n, [0.12, -0.4, 0.38, 0.1, 0.3, -0.42, 0.36, 0.1]), 0.1, 0);
  // Cords from the knobs, meeting at the foot, and a thin one from the chin.
  if (look === 'guard' && dist() < 0.1) {
    raise(min(line(ax, v, 0.9, 0.16, 0.66, -0.3, 0.045), line(ax, v, 0.66, -0.3, 0.34, -0.62, 0.045), line(ax, v, 0.34, -0.62, 0.17, -1.3, 0.05)), 0.03, 5, 0.03);
    if (v < -0.35) raise(ax - 0.03, 0.015, 5, 0.02);
  }
  // Sleeves at the lower corners.
  const g = limb(ax, v, n, 0.84, -0.36, 0.24, 0.62, -0.76, 0.32, 0.14, 0.17), t = (ax - 0.84) * -0.48 + (v + 0.36) * -0.88;
  if (g < 0.1) {
    melt(g, 0.03, t < 0.3 || look !== 'guard' ? 8 : 9);
    if (look === 'track' && material() === 8) paint(abs((ax - 0.84) * 0.88 - (v + 0.36) * 0.48 - 0.03) - 0.05, 4);
  }
  if (dist() < 0.04 && v < -0.4 && ax < 0.5) {
    if (look === 'track') paint(a3Nine(abs(x) < 0.38 ? x - (x > 0 ? 0.17 : -0.17) : 9, v + 0.77), 11);
    if (look === 'candy') { const d = rect(x, v + 0.76, 0.27, 0.085, 0.02); sink(d - 0.03, 0.02, 0); raise(d, 0.03, 11, 0.02); }
  }
  return dist();
};

model('3e77bf22', 'Artkey', 'Droplet Bros', 'body tip face eye band pupil ring core arm hand cuff mark blush star shine rose', { tip: 'body', ring: 'body', core: 'tip', arm: 'body', band: 'body', hand: 'mark', cuff: 'pupil', blush: 'face', star: 'mark', shine: 'eye', rose: 'star' }, dropletBro('veilo', '02'), { step: 0.6, defaults: { face: '#4a2a2c', eye: '#f0ece4', pupil: '#17141a', mark: '#ece8e4' }, shapes: {
  boy: { map: a3Droplet('track', a3DropFace.boy, 'veilo'), of: (name, at) => at === 4 },
  circle: { map: a3Droplet('guard', a3DropFace.guard(a3Signs.circle), 'plumo'), of: (name, at) => at === 5 },
  triangle: { map: a3Droplet('guard', a3DropFace.guard(a3Signs.triangle), 'fumio'), of: (name, at) => at === 6 },
  square: { map: a3Droplet('guard', a3DropFace.guard(a3Signs.square), 'wiiso'), of: (name, at) => at === 7 },
  sleepy: { map: a3Droplet('candy', a3DropFace.sleepy, 'plumo'), of: (name, at) => at === 8 },
  dreamy: { map: a3Droplet('candy', a3DropFace.dreamy, 'fumio'), of: (name, at) => at === 9 },
  sparkling: { map: a3Droplet('candy', a3DropFace.sparkling, 'plumo'), of: (name, at) => at === 10 },
  starry: { map: a3Droplet('candy', a3DropFace.starry, 'veilo'), of: (name, at) => at === 11 },
  fumio: { map: dropletBro('fumio', '00'), of: (name, at) => name.endsWith('Fumio') && !(at === 5 || at === 9) },
  plumo: { map: dropletBro('plumo', '01'), of: (name, at) => name.endsWith('Plumo') && !(at === 6 || at === 10) },
  wiiso: { map: dropletBro('wiiso', ''), of: (name, at) => name.endsWith('Wiiso') && !(at === 7 || at === 11) },
} });

// --- Artkey: Beowulf -------------------------------------------------------------------------------------------
// A scowling brute with an underbite, dressed as somebody else every time. What stays is the armour, a cross in a ring
// over each ear, paws on the lower corners and one lip pulled up over the teeth. Five of his guises are here: the bear
// under a glass visor, the piñata, the horned devil, the Queen of Hearts and the armoured dog.

const beoStrand = (x, w, k) => sin(atan2(x, 0.5 - w) * k + 3 * noise(x * 3, w * 3, 1, 7));

/** 0 armour, 1 fur, 6 ring, 7 cross. */
const beoFrame = (x, y, z, ax, v, n, paw = 1) => {
  add(wedge(x, y, z, 0.86, 0.26, 1.08, 0.12, 0.16), 0);
  const p = (ax - 0.94) * 0.86 + (n - 0.08) * 0.51, q = (n - 0.08) * 0.86 - (ax - 0.94) * 0.51, w = v - 0.02, r = hypot(q * 1.15, w * 0.9);
  if (r < 0.7) {
    add(smax(r - 0.27, abs(p) - 0.07, 0.04), 0);
    add(max(min(rect(q, w, 0.065, 0.21, 0.02), rect(q, w, 0.17, 0.065, 0.02)), abs(p - 0.04) - 0.09), 7);
    add(hypot(r - 0.29, p - 0.04) - 0.07, 6);
  }
  // A bracket behind each ear.
  add(tube(ax, y, z, [0.9, 0.42, 0.7, 0.1, 1.0, 0.56, 0.96, 0.1, 0.92, 0.72, 1.06, 0.12]), 6);
  if (n > -0.3) {
    const g = limb(ax, v, n, 0.94, -0.46, 0.1, 0.62, -0.78, 0.28, 0.16, 0.19);
    add(g < 0.06 && paw ? g - 0.022 * sin(v * 26 + ax * 20) : g, paw);
    add(tube(ax, v, n, [0, -0.72, 0.4, 0.09, 0.4, -0.68, 0.36, 0.09, 0.8, -0.34, 0.16, 0.08]), 0);
  }
};

const beoLip = [-0.4, -0.4, 0.48, 0.07, -0.26, -0.27, 0.6, 0.085, 0.06, -0.23, 0.64, 0.1, 0.34, -0.19, 0.54, 0.13, 0.42, -0.32, 0.46, 0.09];

/** Muzzle, nose, chin and the mouth between them, lifted at one corner. 1 fur, 2 muzzle, 3 nose, 8 gap, 9 teeth. */
const beoSnarl = (x, v, n, ax, chin = 1, u = v - 0.04) => {
  melt(egg(x - 0.02, u + 0.5, n - 0.32, 0.5, 0.28, 0.38), 0.1, chin);
  carve(tube(x, u, n, beoLip) - 0.03, 0.04, 8);
  const d = tube(x, u - 0.03, n + 0.06, beoLip) + 0.03;
  if (d < 0.2) add(max(d, abs(every(x - 0.04, 7, 0.13)) - 0.05, abs(x) - 0.4), 9);
  add(egg(ax - 0.18, u + 0.02 + 0.06 * x, n - 0.6, 0.22, 0.165, 0.2), 2);
  add(egg(x, u - 0.17, n - 0.72, 0.15, 0.1, 0.12), 3);
};

const a3BearOf = (ear, chin, more) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n);
  if (n > -0.5) {
    // Helmet with round ears on it.
    melt(egg(x, v - 0.36, n + 0.02, 0.88, 0.72, 0.46), 0.1, 0);
    add(smax(egg(ax - 0.64, v - 0.92, n - 0.16, 0.24, 0.23, 0.17), -egg(ax - 0.65, v - 0.91, n - 0.36, 0.15, 0.145, 0.14), 0.05), ear);
    paint(max(disc(ax - 0.65, v - 0.91, 0.15), 0.2 - n), 5);
  }
  if (n > -0.1) {
    // Shaggy cheeks, and a dome of glass down to the nose.
    const c = egg(x, v + 0.24, n - 0.12, 0.82, 0.48, 0.5);
    add(c < 0.08 ? c - 0.032 * beoStrand(x, v, 13) : c, 1);
    add(egg(x, v - 0.44, n - 0.12, 0.8, 0.54, 0.56), 4);
    more?.(x, v, n);
    beoSnarl(x, v, n, ax, chin);
    if (material() === 1 && dist() < 0.05) swell(0.024 * beoStrand(x, v, 12));
  }
  return dist();
};

const beoBear = a3BearOf(1, 1);

/** Paper frills: rows that hang over each other, cut in tabs. */
const beoFrill = (x, w, k) => { const r = floor(w * k), f = w * k - r; return 0.05 * (1 - f) + 0.012 * sin(x * 44 + r * 2.4); };

const beoPinata = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 2);
  if (n > -0.4) {
    const h = egg(x, v - 0.16, n - 0.02, 0.84, 0.82, 0.5);
    add(h < 0.12 ? h - beoFrill(x, v - 0.2 * x * x, 7) : h - 0.06, 1);
    // Two paper hats and the rope he hangs from.
    for (const [hx, hv, tx, tv] of [[-0.54, 0.7, -0.66, 1.14], [0.58, 0.68, 0.7, 1.08]]) {
      const L = hypot(tx - hx, tv - hv), c = (tx - hx) / L, s = (tv - hv) / L, t = (x - hx) * c + (v - hv) * s, o = hypot((v - hv) * c - (x - hx) * s, n - 0.24);
      const cone = max((o - 0.38 * (1 - t / 0.58)) * 0.8, -0.06 - t), g = t * 8 - floor(t * 8);
      add(cone < 0.12 ? smax((o - 0.38 * (1 - t / 0.58)) * 0.8 - 0.045 * (1 - g) - 0.012 * sin(atan2(n - 0.24, (v - hv) * c - (x - hx) * s) * 14), -0.06 - t, 0.04) : cone, 13);
      add(ball(x - tx, v - tv, n - 0.24, 0.075), 6);
    }
    add(tube(x, y, z, [0.02, 0.3, 1.1, 0.09, 0.1, 0.4, 1.4, 0.09, 0.02, 0.5, 1.7, 0.08]) - 0.012 * sin(z * 40 + x * 30), 12);
  }
  if (n > 0) {
    // A fringe right across the brow.
    const f = v - 0.52 + 0.22 * x * x;
    raise(max(abs(f) - 0.11, ax - 0.72), 0.12 + 0.025 * sin(x * 34), 12, 0.04);
    // Goggling eyes in swollen lids, looking to the side.
    // Fans of paper hang below the eyes.
    const w = hypot(ax - 0.44, (v - 0.22) * 1.1);
    if (v < 0.2 && ax > 0.16 && w < 0.6 && dist() < 0.2) { const h = 0.05 + 0.02 * sin(atan2(ax - 0.44, 0.22 - v) * 13); raise(w - 0.52, h, 12, 0.03); raise(w - 0.4, h, 13, 0.03); }
    add(egg(ax - 0.43, v - 0.2, n - 0.38, 0.3, 0.27, 0.2), 14);
    add(egg(ax - 0.43, v - 0.235, n - 0.45, 0.245, 0.22, 0.2), 10);
    paint(max(disc(x - (x > 0 ? 0.47 : -0.37), v - 0.25, 0.125), 0.4 - n), 11);
    // Mouth wide open under a long upper lip.
    melt(egg(x, v + 0.62, n - 0.34, 0.5, 0.16, 0.32), 0.1, 1);
    carve(egg(x, v + 0.42 - 0.24 * x * x, n - 0.62, 0.48, 0.15, 0.32), 0.04, 8);
    melt(egg(x, v - 0.02, n - 0.5, 0.26, 0.24, 0.24), 0.05, 2);
    add(egg(ax - 0.14, v - 0.02, n - 0.62, 0.18, 0.15, 0.18), 2);
    add(egg(x, v + 0.19, n - 0.62, 0.28, 0.12, 0.2), 2);
    add(egg(x, v - 0.17, n - 0.7, 0.15, 0.1, 0.14), 3);
    paint(egg(ax - 0.07, v - 0.15, n - 0.84, 0.035, 0.035, 0.06), 8);
  }
  return max(dist(), -z);
};

const beoDevil = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n);
  if (n > -0.5) {
    const h = egg(x, v - 0.12, n - 0.02, 0.8, 0.82, 0.48);
    add(h < 0.08 ? h - 0.022 * beoStrand(x, v, 14) : h, 1);
    // A flame for hair between two thick horns with red tips.
    const f = egg(x, v - 0.84, n - 0.16, 0.54, 0.36, 0.4);
    add(f < 0.08 ? f - 0.04 * sin(v * 24 - 16 * x * x + 6 * noise(x * 3, v * 3, n * 3, 2)) : f, 13);
    add(tube(ax, v, n, [0.5, 0.7, 0.26, 0.19, 0.76, 0.75, 0.28, 0.185, 0.95, 0.91, 0.26, 0.14]), 12);
    add(limb(ax, v, n, 0.96, 0.92, 0.26, 0.92, 1.17, 0.24, 0.145, 0.03), 5);
    // Pointed ears that stand out sideways.
    const e = poly(ax, v, beoDevilEar) - 0.02;
    add(smax(e, abs(n - 0.2) - 0.09, 0.05), 1);
    if (n > 0.2) carve(e + 0.07, 0.03, 8);
  }
  if (n > 0) {
    // Shaggy dark brows pulled down over small eyes.
    carve(egg(ax - 0.38, v - 0.2, n - 0.56, 0.24, 0.14, 0.16), 0.05, 8);
    add(egg(ax - 0.38, v - 0.2, n - 0.45, 0.16, 0.115, 0.09), 10);
    paint(max(disc(ax - 0.35, v - 0.2, 0.07), 0.4 - n), 11);
    const b = limb(ax, v, n, 0.14, 0.38, 0.5, 0.62, 0.5, 0.34, 0.09, 0.13);
    add(b < 0.08 ? b - 0.024 * sin(ax * 34 + v * 30) : b, 14);
    beoSnarl(x, v, n, ax);
    if (material() === 1 && dist() < 0.05) swell(0.022 * beoStrand(x, v, 13));
    paint(egg(ax - 0.06, v - 0.16, n - 0.84, 0.03, 0.035, 0.05), 8);
  }
  return max(dist(), -z);
};
const beoDevilEar = [0.62, 0.1, 0.72, 0.4, 1.1, 0.62, 1.06, 0.3, 0.84, 0.02];

const beoBlade = [0.94, 0.5, 1.08, 0.54, 1.1, 0.2, 0.9, -0.24, 0.62, -0.52, 0.5, -0.54, 0.76, -0.2, 0.9, 0.14];

const beoQueen = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 0);
  if (n > -0.5) {
    const h = egg(x, v - 0.02, n - 0.04, 0.74, 0.72, 0.46);
    add(h < 0.08 ? h - 0.018 * beoStrand(x, v, 15) : h, 1);
    // Hair put up in the shape of a heart, with rolled curls down the outside.
    const k = min(egg((ax - 0.44) * 0.86 - (v - 0.68) * 0.5, (v - 0.68) * 0.86 + (ax - 0.44) * 0.5, n - 0.14, 0.4, 0.5, 0.42), egg(ax - 0.78, v - 0.32, n - 0.12, 0.2, 0.36, 0.26));
    add(k < 0.08 ? k - 0.012 * sin(atan2(ax - 0.05, v - 0.1) * 17 + 2 * v) : k, 13);
    if (k < 0.2) for (const [a, b, c, r] of beoCurls) { add(egg(ax - a, v - b, n - c + 0.04, r + 0.03, r + 0.03, 0.12), 13); add(coil(ax - a, v - b, n - c - 0.06, r, 1.7, 0.034), 13); }
    // The crown at the top of the parting.
    const cx = x + 0.0, cy = v - 0.98, a = atan2(cx, n - 0.2), r = hypot(cx, n - 0.2);
    add(smax(abs(r - 0.21 - 0.14 * cy) - 0.04, max(-0.1 - cy, cy - 0.04 - 0.2 * abs(sin(a * 2.5))), 0.03), 15);
    add(ring(cx, n - 0.2, cy + 0.08, 0.2, 0.055), 15);
  }
  if (n > 0) {
    // Eyes under heavy painted lids and hard black brows.
    carve(egg(ax - 0.34, v - 0.19, n - 0.56, 0.21, 0.11, 0.14), 0.05, 14);
    raise(poly(ax, v, beoQueenLid) - 0.045, 0.05, 14);
    add(egg(ax - 0.36, v - 0.16, n - 0.5, 0.15, 0.085, 0.08), 10);
    paint(max(disc(ax - 0.33, v - 0.16, 0.06), 0.4 - n), 11);
    raise(min(line(ax, v, 0.17, 0.2, 0.34, 0.29, 0.03), line(ax, v, 0.34, 0.29, 0.58, 0.28, 0.03)), 0.07, 11);
    beoSnarl(x, v, n, ax);
    // A red heart painted on the muzzle.
    paint(max(min(disc(ax - 0.07, v - 0.0, 0.085, 0.08), poly(ax, v, [0, 0, 0.15, -0.02, 0, -0.17])), 0.6 - n), 3);
    if (material() === 1 && dist() < 0.05) swell(0.02 * beoStrand(x, v, 13));
  }
  // The collar stands up on both sides like a pair of blades.
  if (n > -0.3 && ax > 0.3) add(smax(poly(ax, v, beoBlade) - 0.02, abs(n - 0.26 + 0.3 * (ax - 0.8)) - 0.06, 0.04), 12);
  return max(dist(), -z);
};
const beoQueenLid = [0.14, 0.24, 0.28, 0.4, 0.62, 0.4, 0.6, 0.24, 0.36, 0.24, 0.2, 0.16];
const beoCurls = [[0.76, 0.8, 0.44, 0.19], [0.86, 0.42, 0.36, 0.17], [0.46, 1.0, 0.42, 0.15]];

const beoDogEar = [-0.24, -0.1, -0.2, 0.44, -0.04, 1.0, 0.06, 1.0, 0.2, 0.44, 0.24, -0.1];

const beoDog = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 0);
  // Tall ears, straight up, dark inside.
  if (z > 0.8) {
    const t = (z - 1.0) * 0.86 + (y - 0.26) * 0.5, ey = (y - 0.26) * 0.86 - (z - 1.0) * 0.5, e = poly(ax - 0.44 - 0.06 * t, t * 1.1 - 0.06, beoDogEar);
    add(smax(e, abs(ey) - 0.1, 0.05), 1);
    if (t > 0) carve(max(e + 0.075, ey + 0.04), 0.03, 5);
  }
  if (n > -0.4) {
    // Plates over the skull and the cheeks, with gaps between them.
    add(egg(x, v - 0.24, n - 0.02, 0.8, 0.72, 0.5), 1);
    if (dist() < 0.06 && n > 0) {
      sink(min(max(abs(x - 0.04) - 0.016, 0.62 - v), abs(ax - 0.62 + 0.4 * v) - 0.016), 0.05, 8);
    }
    add(box(ax - 0.78, v - 0.34, n - 0.24, 0.12, 0.26, 0.14, 0.08), 1);
    // A round plate on each lower corner.
    add(smax(hypot(ax - 0.62, v + 0.68) - 0.2, abs(n - 0.4) - 0.1, 0.05), 1);
    if (n > 0.45) paint(min(abs(hypot(ax - 0.62, v + 0.68) - 0.1) - 0.018, line(ax, v, 0.62, -0.62, 0.62, -0.74, 0.016)), 5);
  }
  if (n > 0) {
    // One eye is a lens as wide as the brow, the other sits under a gilded lid.
    const lx = x + 0.12, lv = v - 0.47, r = hypot(lx, lv);
    if (r < 0.5) {
      carve(max(r - 0.27, 0.36 - n), 0.03, 11);
      add(hypot(r - 0.29, n - 0.5) - 0.05, 15);
      if (dist() < 0.05 && r < 0.22) swell(0.012 * sin(atan2(lx, lv) * 20));
      add(ball(lx - 0.02, lv + 0.04, n - 0.38, 0.16), 10);
      paint(max(hypot(lx - 0.02, lv + 0.04) - 0.065, 0.4 - n), 11);
    }
    if (x > 0) {
      carve(egg(x - 0.48, v - 0.2, n - 0.52, 0.22, 0.15, 0.16), 0.04, 8);
      add(egg(x - 0.48, v - 0.2, n - 0.46, 0.17, 0.125, 0.1), 10);
      paint(max(disc(x - 0.45, v - 0.2, 0.06, 0.07), 0.4 - n), 11);
      add(limb(x, v, n, 0.28, 0.34, 0.54, 0.7, 0.42, 0.34, 0.055, 0.055), 15);
    } else add(limb(x, v, n, -0.4, 0.2, 0.5, -0.62, 0.26, 0.36, 0.06, 0.05), 15);
    beoSnarl(x, v, n, ax, 15);
    // An arched guard over the nose, and cheek plates.
    add(tube(ax, v, n, [0, 0.27, 0.66, 0.07, 0.24, 0.2, 0.66, 0.07, 0.36, -0.04, 0.58, 0.06]), 1);
    add(box((ax - 0.56) * 0.8 + (v + 0.24) * 0.6, (v + 0.24) * 0.8 - (ax - 0.56) * 0.6, n - 0.3, 0.12, 0.24, 0.12, 0.05), 1);
  }
  return max(dist(), -z);
};

// Fifteen more guises. Shared pieces first: a dress for the ears, a round eye, a pair of plain cheeks, bear ears.
/** Colors the cup inside the ear ring and the bracket behind it. */
const a3Dress = (ax, v, n, cup, clip) => {
  if (dist() > 0.05) return;
  if (material() === 0 && ax > 0.84 && hypot(((n - 0.08) * 0.86 - (ax - 0.94) * 0.51) * 1.15, (v - 0.02) * 0.9) < 0.26) paint(-1, cup);
  if (material() === 6) paint(0.37 - v, clip);
};
const a3Orb = (x, v, n, r, look = 0, eye = 10, pupil = 11, k = 0.45) => {
  const d = egg(x, v, n, r, r * 0.86, r * 0.8);
  if (d < 0.1) { add(d, eye); if (material() === eye && n > 0) paint(disc(x - look, v, r * k), pupil); }
};
const a3Shag = (d, m, x, v, k, h = 0.03) => add(d < 0.08 ? d - h * beoStrand(x, v, k) : d, m);
const a3Snout = (x, v, n, ax) => {
  add(egg(ax - 0.18, v - 0.02, n - 0.56, 0.22, 0.17, 0.2), 2);
  add(egg(x, v - 0.13, n - 0.68, 0.15, 0.1, 0.12), 3);
};
const a3RoundEar = (ax, v, n, m, inner) => {
  add(smax(egg(ax - 0.64, v - 0.92, n - 0.16, 0.24, 0.23, 0.17), -egg(ax - 0.65, v - 0.91, n - 0.36, 0.15, 0.145, 0.14), 0.05), m);
  paint(max(disc(ax - 0.65, v - 0.91, 0.15), 0.2 - n), inner);
};
/** A cone with rings round it, from a to b. */
const a3Drill = (x, v, n, a, r, rings, m) => {
  const d = limb(x, v, n, a[0], a[1], a[2], a[3], a[4], a[5], r, 0.045);
  if (d < 0.2) add(d - 0.02 * sin(((x - a[0]) * (a[3] - a[0]) + (v - a[1]) * (a[4] - a[1])) / hypot(a[3] - a[0], a[4] - a[1]) * rings), m); else add(d - 0.02, m);
};

// Moonblessed: a crescent on the visor. Honeyclaw: honey runs off its lower edge.
const a3Moon = (x, v, n) => { if (material() === 4) paint(max(disc(x, v - 0.6, 0.25, 0.22), -disc(x + 0.04, v - 0.7, 0.21, 0.2)), 9); };
const a3Honey = (x, v, n) => { melt(tube(x, v, n, [-0.62, 0.2, 0.42, 0.14, -0.5, -0.1, 0.52, 0.07]), 0.08, 4); melt(tube(x, v, n, [0.44, 0.2, 0.52, 0.14, 0.4, -0.06, 0.64, 0.08]), 0.08, 4); };

// Apex Instinct: a black ape looks out of the open jaws of a teal dinosaur with grey plates down its back.
const a3Apex = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 13);
  a3Dress(ax, v, n, 0, 19);
  if (z > 0.9) for (const [a, b, c, e, r] of a3Plates) add(limb(x * 1.7, y, z, 0, a, b, 0, c, e, r, 0.02) * 0.7, 19);
  if (n < -0.4) return dist();
  const h = egg(x, v - 0.4, n - 0.02, 0.92, 0.72, 0.6);
  melt(h < 0.08 ? h - 0.03 * noise(x * 9, v * 9, n * 9, 4) : h, 0.08, 16);
  melt(egg(x, v - 0.84, n - 0.5, 0.42, 0.28, 0.36), 0.16, 16);
  if (material() === 16) paint(0.62 - noise(x * 3, v * 3, n * 3, 9), 17);
  // The mouth, with the ape inside.
  const w = v + 0.12, q = disc(x, w, 0.6, 0.86);
  carve(max(q, -0.02 - n), 0.04, 8);
  if (q < 0.1) {
    add(egg(x, v + 0.24, n - 0.02, 0.58, 0.58, 0.42), 1);
    a3Orb(ax - 0.27, v - 0.09, n - 0.4, 0.08, 9, 9);
    beoSnarl(x, v + 0.14, n + 0.04, ax, 14);
  }
  // Teeth all round the upper jaw, then the bony hinges with a fang on each and tusks from below.
  if (n > 0) {
    const a = atan2(x, w), s = every(a, 11, 0.32) * 0.7, t = -q, k = 0.3 + 0.46 * max(0, cos(a));
    if (abs(a) < 1.9 && abs(q) < 0.3) add(max(hypot(s, n - k) - 0.075 * (1 - t / 0.17), -t - 0.06) * 0.8, 9);
    add(egg(ax - 0.76, v + 0.12, n - 0.36, 0.25, 0.18, 0.22), 12);
    add(limb(ax, v, n, 0.64, 0.12, 0.5, 0.56, -0.14, 0.62, 0.1, 0.02), 9);
    add(limb(ax, v, n, 0.5, -0.66, 0.5, 0.4, -0.36, 0.64, 0.11, 0.02), 9);
    add(egg(ax - 0.72, v + 0.38, n - 0.34, 0.18, 0.14, 0.16), 4);
    // Nostrils in an orange ridge, eyes with a slit.
    add(limb(ax, v, n, 0.0, 1.0, 0.76, 0.34, 1.04, 0.54, 0.075, 0.06), 15);
    add(limb(ax, v, n, 0.56, 0.74, 0.42, 0.9, 0.64, 0.26, 0.07, 0.06), 15);
    a3Orb(ax - 0.72, v - 0.46, n - 0.38, 0.19, 0, 10, 10);
    if (material() === 10) paint(abs(ax - 0.71) - 0.035, 11);
  }
  return max(dist(), -z);
};
const a3Plates = [[0.12, 1.4, 0.2, 1.74, 0.17], [0.42, 1.36, 0.6, 1.7, 0.18], [0.7, 1.16, 0.98, 1.44, 0.17], [0.86, 0.86, 1.14, 1.04, 0.14]];

// Mecha Ranchu: the goldfish of a lion dance, in golden goggles, with a white lip and a fin on its head.
const a3Ranchu = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 15);
  a3Dress(ax, v, n, 0, 15);
  if (z > 1.1 && ax < 0.6) {
    const X = x - 0.7 * (y - 0.3);
    add(smax(poly(y, z, a3DorsalFin), abs(X) * 0.8 - 0.045, 0.04), 12);
    add(tube(X * 0.8, y, z, [0, 0.12, 1.3, 0.085, 0, 0.1, 1.54, 0.08, 0, 0.26, 1.8, 0.05]), 15);
  }
  if (n > -0.5) {
    melt(egg(x, v - 0.34, n - 0.02, 0.86, 0.72, 0.52), 0.08, 13);
    a3RoundEar(ax, v, n, 13, 5);
    if (material() === 13 && n > 0.2) paint(max(abs(v - 0.8 + 0.5 * x * x) - 0.055, ax - 0.44), 9);
  }
  if (n > -0.1) {
    a3Shag(egg(x, v + 0.26, n - 0.1, 0.82, 0.5, 0.5), 1, x, v, 12);
    // Fins with golden rays at the temples.
    const f = poly(ax, v, a3SideFin) - 0.02;
    add(smax(f, abs(n - 0.2) - 0.05, 0.03), 12);
    if (material() === 12) paint(min(line(ax, v, 0.7, 0.28, 1.14, 0.38, 0.035), line(ax, v, 0.7, 0.2, 1.1, 0.02, 0.035)), 15);
    // Goggles: a fat rim, a dark tube and a staring eye.
    const r = hypot(ax - 0.42, v - 0.2);
    if (r < 0.5) {
      add(smax(r - 0.32, abs(n - 0.36) - 0.18, 0.05), 14);
      add(hypot(r - 0.3, n - 0.54) - 0.065, 15);
      add(egg(ax - 0.42, v - 0.2, n - 0.52, 0.2, 0.2, 0.12), 10);
      if (material() === 10) { paint(r - 0.1, 11); paint(hypot(ax - 0.38, v - 0.24) - 0.03, 10); }
    }
    add(tube(ax, v, n, [0, 0.34, 0.64, 0.1, 0.18, 0.46, 0.62, 0.09, 0.44, 0.58, 0.52, 0.09, 0.74, 0.46, 0.36, 0.1]), 15);
    add(tube(ax, v, n, [0.12, 0.4, 0.62, 0.07, 0.12, 0.1, 0.68, 0.06, 0.3, -0.08, 0.6, 0.07]), 15);
    add(limb(ax, v, n, 0.74, 0.46, 0.36, 0.92, 1.02, 0.26, 0.1, 0.015), 15);
    a3Snout(x, v + 0.12, n, ax);
    add(egg(x, v + 0.46, n - 0.5, 0.34, 0.17, 0.24), 9);
    paint(max(abs(v + 0.44 - 0.3 * x * x) - 0.022, ax - 0.22, 0.4 - n), 8);
  }
  return max(dist(), -z);
};
const a3DorsalFin = [0.08, 1.2, 0.1, 1.54, 0.28, 1.82, 0.42, 1.62, 0.66, 1.68, 0.68, 1.2], a3SideFin = [0.7, 0.36, 1.14, 0.42, 1.0, 0.22, 1.14, 0.0, 0.94, 0.02, 0.8, -0.2];

// Maze Wanderer: a red face in the shade of a white cap that is one great eye, with spikes for lashes.
const a3Maze = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 13);
  a3Dress(ax, v, n, 11, 14);
  if (n > -0.5) {
    add(box(x, v - 0.74, n + 0.06, 0.66, 0.42, 0.3, 0.1), 5);
    add(egg(x, v - 0.46, n - 0.08, 0.86, 0.6, 0.58), 4);
    for (const [a, b, c, d] of a3Lashes) add(limb(ax, v, n, a, b, 0.4, c, d, 0.36, 0.095, 0.015), 4);
  }
  if (n > 0) {
    // The eye: a raised rim, black rings and a red iris.
    const e = max(hypot(x, v - 0.24), hypot(x, v - 0.94)) - 0.6;
    if (e < 0.2) {
      raise(abs(e - 0.02) - 0.07, 0.07, 4, 0.04);
      sink(e + 0.03, 0.03, 5);
      if (e < -0.03) { const r = hypot(x, (v - 0.56) * 1.3); paint(abs(r - 0.33) - 0.03, 3); paint(r - 0.2, 10); paint(r - 0.07, 11); }
    }
    a3Shag(egg(x, v + 0.28, n - 0.08, 0.78, 0.48, 0.48), 1, x, v, 12);
    beoSnarl(x, v + 0.04, n, ax, 1);
    paint(max(disc(x, v + 0.66, 0.2, 0.18), 0.4 - n), 13);
    // The brim, the smoke that comes out from under it, and a rope below the chin.
    add(tube(ax, v, n, [0, 0.27, 0.74, 0.085, 0.36, 0.22, 0.7, 0.085, 0.66, 0.02, 0.54, 0.085, 0.8, -0.2, 0.4, 0.08]), 14);
    melt(tube(ax, v, n, [0.66, -0.34, 0.5, 0.13, 0.86, -0.26, 0.4, 0.14, 0.98, 0.0, 0.3, 0.1, 0.92, 0.18, 0.34, 0.05]), 0.05, 16);
    const p = tube(ax, v, n, [0, -0.8, 0.52, 0.085, 0.4, -0.7, 0.48, 0.085, 0.74, -0.44, 0.3, 0.085]);
    add(p < 0.05 ? p - 0.022 * sin(x * 30 + v * 24) : p, 19);
  }
  return max(dist(), -z);
};
const a3Lashes = [[0, 1.0, 0, 1.28], [0.3, 0.96, 0.4, 1.22], [0.58, 0.82, 0.76, 1.02]];

/** A hood drawn as an outline, open in front, with `trim` along its edge; `drop` pulls it down over the brow. */
const a3Cowl = (ax, v, n, shape, rim, m, trim, drop = 0) => {
  const d = poly(ax, v, shape);
  add(smax(d, abs(n + 0.02) - 0.5, 0.14), m);
  if (n > 0) { carve(max(d + rim + drop * max(0, v - 0.3), 0.06 - n), 0.04, 8); if (material() === m) paint(min(abs(d + 0.02), abs(d + rim * 0.62)) - 0.02, trim); }
  return d;
};

// Neon Rising: a pointed white hood, goggles with a yellow cross on one side, and a teal flame for an ear.
const a3Neon = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 14);
  a3Dress(ax, v, n, 5, 19);
  if (n > -0.6) {
    a3Cowl(ax, v, n, a3NeonHood, 0.17, 4, 4);
    // Navy panel on the flank of the hood, a drill on the other side, blades below.
    if (material() === 4 && x > 0.44) paint(0.09 - abs(0.5 - n) * 0.3 + (n > 0.36 ? 1 : 0), 12);
    a3Drill(x, v, n, [-0.62, 0.78, 0.12, -0.98, 1.14, 0.12], 0.2, 46, 12);
    const f = egg(x - 0.74, v - 0.86, n - 0.16, 0.25, 0.27, 0.23);
    melt(f < 0.1 ? f - 0.03 * sin(v * 18 + 8 * noise(x * 4, v * 4, n * 4, 3)) : f, 0.03, 18);
    melt(tube(x, v, n, [0.62, 1.04, 0.16, 0.1, 0.56, 1.2, 0.16, 0.06, 0.62, 1.32, 0.16, 0.02]), 0.06, 18);
    melt(tube(x, v, n, [0.84, 1.02, 0.16, 0.11, 0.9, 1.2, 0.16, 0.07, 0.84, 1.36, 0.16, 0.02]), 0.06, 18);
    add(smax(poly(ax, v, [0.66, -0.12, 0.8, 0.2, 1.12, 0.62, 1.04, 0.16, 0.84, -0.1]) - 0.02, abs(n - 0.36 + 0.4 * (ax - 0.8)) - 0.05, 0.04), 16);
  }
  if (n > 0) {
    a3Shag(egg(x, v + 0.04, n - 0.06, 0.72, 0.72, 0.4), 1, x, v, 13);
    // Two goggles in orange rims.
    const g = ax - 0.34, r = hypot(g, v - 0.26);
    if (r < 0.5) {
      add(smax(r - 0.31, abs(n - 0.38) - 0.16, 0.05), 13);
      add(hypot(r - 0.29, n - 0.54) - 0.055, 16);
      if (r < 0.25) { paint(-1, x > 0 ? 5 : 10); if (x > 0) add(smax(min(abs(g + v - 0.26), abs(g - v + 0.26)) * 0.71 - 0.035, abs(n - 0.55) - 0.03, 0.02), 15); else paint(0.13 - r, 5); }
    }
    beoSnarl(x, v + 0.04, n, ax, 14);
    // A scarf with a teal bolt, and a light under the right cheek.
    add(smax(poly(ax, v, [-1, -0.56, 0, -0.56, 0.56, -0.66, 0.4, -0.82, 0, -1.02, -1, -1.02]), abs(n - 0.42) - 0.12, 0.05), 17);
    if (material() === 17) paint(min(line(x, v, -0.14, -0.7, 0.02, -0.88, 0.035), line(x, v, 0.02, -0.88, 0.16, -0.8, 0.035)), 18);
    add(box(x - 0.62, v + 0.14, n - 0.44, 0.16, 0.08, 0.1, 0.03), 12);
    add(egg(x - 0.8, v + 0.22, n - 0.42, 0.13, 0.09, 0.1), 18);
  }
  return max(dist(), -z);
};
const a3NeonHood = [-1, 1.14, 0, 1.14, 0.34, 0.98, 0.86, 0.42, 0.94, -0.2, 0.7, -0.44, 0, -0.5, -1, -0.5];

// Gravjack: a black hood piped in green, a beige muzzle, one red eye and a green hose, with lit earphones.
const a3Grav = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 19);
  a3Dress(ax, v, n, 0, 19);
  if (n > -0.6) {
    add(ring(ax - 0.72, v - 0.82, n - 0.02, 0.22, 0.09), 5);
    a3Cowl(ax, v, n, a3GravHood, 0.2, 4, 18, 0.4);
    // Green lamps on ribbed cans.
    const p = (ax - 0.84) * 0.8 + (n - 0.36) * 0.6, q = (n - 0.36) * 0.8 - (ax - 0.84) * 0.6;
    add(smax(hypot(q, v - 0.5) - 0.19 - 0.012 * sin(atan2(q, v - 0.5) * 14), abs(p) - 0.09, 0.03), 19);
    add(box(q, v - 0.5, p - 0.1, 0.09, 0.13, 0.05, 0.04), 18);
  }
  if (n > 0) {
    a3Shag(egg(x, v - 0.02, n - 0.04, 0.72, 0.76, 0.38), 1, x, v, 13);
    // Steel plates round the eye on the left, a hose down the right.
    add(limb(x, v, n, -0.5, 0.36, 0.4, -0.12, 0.3, 0.52, 0.09, 0.075), 19);
    add(limb(x, v, n, -0.56, 0.2, 0.36, -0.46, -0.1, 0.42, 0.07, 0.09), 19);
    a3Orb(x + 0.36, v - 0.2, n - 0.46, 0.13, 0, 10, 10);
    add(egg(x - 0.3, v - 0.44, n - 0.36, 0.24, 0.12, 0.14), 19);
    const h = tube(x, v, n, [0.16, 0.7, 0.46, 0.07, 0.34, 0.42, 0.56, 0.075, 0.48, 0.14, 0.56, 0.085, 0.54, -0.06, 0.5, 0.1]);
    add(h < 0.05 ? h - 0.014 * sin(v * 60) : h, 18);
    beoSnarl(x, v + 0.04, n, ax, 14);
    // The collar comes up over the chin.
    add(tube(ax, v, n, [0, -0.66, 0.6, 0.13, 0.36, -0.58, 0.54, 0.12, 0.66, -0.36, 0.36, 0.1]), 20);
  }
  return max(dist(), -z);
};
const a3GravHood = [-1, 1.12, 0, 1.12, 0.6, 0.9, 0.92, 0.12, 0.7, -0.5, 0, -0.76, -1, -0.76];

// Tin Can Skipper: an old sailor with a tin can on his head and three blue fish on the other side of it, with button
// eyes and purple lips.
const a3Skipper = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n);
  a3Dress(ax, v, n, 16, 5);
  if (n > -0.6) {
    a3Shag(egg(x + 0.06, v - 0.08, n - 0.02, 0.8, 0.78, 0.46), 1, x, v, 13);
    // The can lies across the crown, with a ring pull at its end.
    const s = 0.8, c = 0.6, t = (x + 0.2) * s + (v - 0.86) * c, o = hypot((v - 0.86) * s - (x + 0.2) * c, n - 0.26);
    if (o < 0.6) {
      add(smax(o - 0.27 - 0.012 * (abs(sin(t * 9)) > 0.3 ? 1 : 0), abs(t) - 0.46, 0.03), 19);
      add(max(abs(o - 0.29) - 0.035, abs(abs(t) - 0.44) - 0.035), 19);
    }
    add(ring((x + 0.5) * s - (v - 1.08) * c, (x + 0.5) * c + (v - 1.08) * s, n - 0.16, 0.12, 0.035), 19);
  }
  if (n > -0.3) {
    // Fish: body, tail, fins, then the eye and the lips.
    if (x < -0.25) add(0.25, 1); else for (const [a, b, c, p, q, r, f] of a3Fish) {
      const X = (x - a) * p + (v - b) * q, V = (v - b) * p - (x - a) * q;
      if (hypot(X, V) > 0.95) continue;
      const d = egg(X, V, n - c, 0.4, r, 0.28);
      add(d < 0.06 ? d - 0.03 * scales(X, V, 0.13, 0.1) + 0.015 : d, 16);
      add(smax(poly(X, abs(V), a3FishTail), abs(n - c) - 0.05 - 0.02 * sin(V * 50), 0.03), 17);
      add(smax(hypot(X + 0.12, V - f) - 0.14, abs(n - c - 0.26) - 0.07, 0.03), 15);
      if (material() === 15) { const u = hypot(X + 0.12, V - f); paint(max(min(abs(X + 0.12 + V - f), abs(X + 0.12 - V + f)) - 0.03, u - 0.09), 8); }
    }
  }
  if (n > 0 && x > -0.1) for (const l of a3FishLips) add(tube(x, v, n, l), 12);
  if (n > 0) {
    // One blue eye under a white brow, a red nose, a moustache of a muzzle, and a beard cut in locks.
    a3Orb(x + 0.46, v - 0.3, n - 0.42, 0.15);
    add(tube(x, v, n, [-0.2, 0.5, 0.5, 0.08, -0.46, 0.54, 0.4, 0.09, -0.7, 0.36, 0.24, 0.07]) - 0.014 * sin(x * 40), 13);
    beoSnarl(x + 0.14, v, n, abs(x + 0.14), 14);
    const b = tube(x, v, n, [-0.62, -0.34, 0.34, 0.13, -0.3, -0.66, 0.5, 0.16, 0.1, -0.68, 0.52, 0.16, 0.44, -0.44, 0.44, 0.13]);
    add(b < 0.06 ? b - 0.03 * abs(sin(x * 16)) : b, 13);
    add(tube(x, v, n, [-0.44, -0.22, 0.56, 0.05, -0.66, -0.26, 0.56, 0.05, -0.76, -0.16, 0.54, 0.09]), 8);
  }
  if (material() === 0) paint(-1, 20); // a plain coat, not tin
  return max(dist(), -z);
};
const a3Fish = [[0.58, 0.72, 0.24, 0.94, -0.34, 0.27, 0], [0.62, 0.34, 0.36, 0.98, 0.2, 0.22, 0.02], [0.4, 0.0, 0.46, 0.8, 0.6, 0.23, 0]];
const a3FishLips = [[0.36, 0.98, 0.42, 0.055, 0.6, 1.02, 0.44, 0.07, 0.84, 0.9, 0.36, 0.05], [0.44, 0.52, 0.64, 0.05, 0.66, 0.56, 0.6, 0.07, 0.88, 0.42, 0.5, 0.05], [0.46, 0.4, 0.68, 0.05, 0.64, 0.4, 0.64, 0.065, 0.84, 0.26, 0.54, 0.05], [0.06, -0.12, 0.72, 0.05, 0.22, -0.26, 0.74, 0.07, 0.46, -0.32, 0.64, 0.05]];
const a3FishTail = [0.3, -0.1, 0.3, 0.08, 0.56, 0.24, 0.5, 0, 0.5, -0.1];

// Heavensfall: an octopus of dark purple glass round a great eye set in a golden sun.
const a3Heaven = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 13);
  a3Dress(ax, v, n, 0, 15);
  if (n > -0.5) {
    a3Shag(egg(x, v - 0.06, n - 0.02, 0.82, 0.8, 0.46), 13, x, v, 7, 0.05);
    for (const a of a3Arms) melt(tube(x, v, n, a), 0.05, 16);
    // Golden thorns on the left.
    for (const [a, b, c, d, r] of a3Rays) add(limb(x, v, n, a, b, 0.2, c, d, 0.16, r, 0.015), 15);
  }
  if (n > 0) {
    // The sun: eight points round a rim, the eye behind glass.
    const u = x - 0.24, w = v - 0.36, r = hypot(u, w);
    if (r < 0.75) {
      const a = atan2(w, u), k = a / (PI / 4), t = abs(k - round(k)) * (PI / 4) * r;
      add(smax((t - 0.17 * (1 - (r - 0.3) / 0.36)) * 0.8, abs(n - 0.5 + 0.35 * max(0, r - 0.3)) - 0.09 + t * 0.4, 0.02), 15);
      add(hypot(r - 0.31, n - 0.58) - 0.08, 15);
      add(egg(u, w, n - 0.52, 0.3, 0.3, 0.2), 10);
      if (material() === 10) { paint(r - 0.17, 11); paint(-(r - 0.25), 5); paint(hypot(u + 0.09, w - 0.1) - 0.045, 9); }
    }
    a3Orb(x + 0.52, v - 0.26, n - 0.4, 0.13, 0, 18);
    add(limb(x, v, n, -0.72, 0.44, 0.32, -0.3, 0.38, 0.5, 0.05, 0.05), 15);
    beoSnarl(x + 0.16, v + 0.08, n + 0.06, abs(x + 0.16), 14);
  }
  return max(dist(), -z);
};
const a3Arms = [
  [-0.1, 0.62, 0.42, 0.24, 0.1, 0.92, 0.34, 0.2, 0.02, 1.14, 0.24, 0.13, 0.16, 1.28, 0.22, 0.09, 0.26, 1.18, 0.26, 0.05],
  [0.5, 0.7, 0.36, 0.19, 0.62, 0.98, 0.24, 0.14, 0.56, 1.18, 0.22, 0.09, 0.7, 1.28, 0.22, 0.05],
  [0.6, 0.62, 0.34, 0.17, 0.9, 0.76, 0.24, 0.15, 1.02, 0.5, 0.22, 0.12, 0.86, 0.3, 0.32, 0.09, 0.74, 0.42, 0.4, 0.05],
  [-0.4, 0.74, 0.34, 0.2, -0.72, 0.66, 0.28, 0.17, -0.9, 0.42, 0.24, 0.14, -1.02, 0.56, 0.2, 0.08],
  [-0.62, 0.16, 0.38, 0.13, -0.84, 0.02, 0.28, 0.13, -0.98, 0.18, 0.2, 0.08],
  [0.36, -0.3, 0.5, 0.13, 0.62, -0.44, 0.44, 0.14, 0.72, -0.18, 0.4, 0.1, 0.6, -0.06, 0.46, 0.06],
];
const a3Rays = [[-0.36, 0.86, -0.56, 1.3, 0.12], [-0.7, 0.7, -1.02, 0.98, 0.09], [-0.56, 0.82, -0.78, 1.06, 0.06]];

// Red Hare: a demon with orange eyes and a black beard, under the head of a black horse with a mane of fire.
const a3Hare = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 5);
  if (material() === 5 && dist() < 0.05) paint(sin(v * 26 + ax * 20) - 0.1, 15);
  a3Dress(ax, v, n, 0, 6);
  if (n > -0.5) {
    a3Shag(egg(x, v - 0.02, n - 0.02, 0.78, 0.78, 0.46), 1, x, v, 13);
    // Ribbed neck on the left with an ear above it.
    const k = egg(x + 0.52, v - 0.36, n - 0.18, 0.34, 0.5, 0.34);
    add(k < 0.06 ? k - 0.035 * sin(v * 28 - x * 8) : k, 16);
    if (x < 0) a3RoundEar(ax, v, n, 14, 5);
    // The mane runs over the crown and down the right side.
    const m = tube(x, v, n, [0.02, 1.02, 0.18, 0.2, 0.34, 1.02, 0.18, 0.26, 0.7, 0.74, 0.2, 0.27, 0.8, 0.3, 0.26, 0.25, 0.72, -0.08, 0.36, 0.2, 0.56, -0.32, 0.46, 0.08]);
    add(m < 0.08 ? m - 0.045 * sin(atan2(v - 0.2, x) * 9 + hypot(x, v - 0.2) * 14 + 4 * noise(x * 3, v * 3, n * 3, 5)) : m, 13);
  }
  if (n > -0.1) {
    // The horse: skull, muzzle, ears, bridle.
    add(egg(x - 0.22, v - 0.78, n - 0.4, 0.3, 0.26, 0.28), 16);
    melt(limb(x, v, n, 0.12, 0.74, 0.5, -0.24, 0.58, 0.66, 0.22, 0.19), 0.08, 16);
    add(limb(x, v, n, 0.34, 0.98, 0.34, 0.42, 1.28, 0.28, 0.1, 0.03), 16);
    add(limb(x, v, n, 0.02, 0.98, 0.36, -0.02, 1.2, 0.3, 0.09, 0.03), 15);
    if (dist() < 0.05 && material() === 16 && x > -0.5) {
      paint(ball(x + 0.34, v - 0.66, n - 0.78, 0.05), 8); paint(line(x, v, -0.4, 0.44, -0.12, 0.44, 0.025), 8);
      paint(min(line(x, v, 0.04, 0.96, 0.02, 0.46, 0.035), line(x, v, 0.05, 0.62, 0.5, 0.64, 0.035)), 15);
    }
    a3Orb(x - 0.22, v - 0.8, n - 0.64, 0.12, 0, 10, 10);
  }
  if (n > 0) {
    a3Orb(ax - 0.4, v - 0.18, n - 0.48, 0.15, 0, 10, 10);
    add(limb(ax, v, n, 0.16, 0.2, 0.58, 0.62, 0.38, 0.38, 0.07, 0.07), 17);
    // Thick lips round clenched teeth, turned down at the corners.
    add(egg(x, v + 0.02, n - 0.52, 0.2, 0.16, 0.18), 14);
    const l = tube(ax, v, n, [0, -0.1, 0.62, 0.08, 0.28, -0.14, 0.56, 0.08, 0.5, -0.36, 0.42, 0.08, 0.4, -0.54, 0.44, 0.08, 0, -0.46, 0.56, 0.08]);
    add(egg(x, v + 0.3, n - 0.36, 0.48, 0.24, 0.24), 9);
    if (material() === 9) paint(min(0.045 - abs(every(x, 7, 0.12)), abs(v + 0.28) - 0.02), 8);
    add(l, 14);
    // The beard falls over the front.
    const b = tube(x, v, n, [0, -0.56, 0.52, 0.17, 0, -0.84, 0.46, 0.2, 0, -1.08, 0.26, 0.12]);
    add(b < 0.06 ? b - 0.03 * sin(x * 38 + 3 * v) : b, 16);
  }
  return max(dist(), -z);
};

// Silkscale: a white snake lies over the head of a pink bear with his hair in a bun and a flower in it.
const a3Silk = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 12);
  if (material() === 12 && dist() < 0.05) paint(0.58 - noise(x * 7, v * 7, n * 7, 3), 15);
  a3Dress(ax, v, n, 0, 6);
  if (n > -0.5) {
    melt(egg(x, v - 0.1, n - 0.02, 0.78, 0.76, 0.46), 0.05, 1);
    if (material() === 1) paint(0.42 - v - 0.2 * ax > 0 ? 1 : -1, 5);
    // The bun: two loops of black hair, and a hair pin with a brush of it.
    const b = egg(x + 0.02, v - 0.66, n - 0.32, 0.4, 0.3, 0.34);
    add(b < 0.06 ? b - 0.025 * sin(atan2(x - 0.24, v - 0.6) * 13 + 5 * hypot(x - 0.24, v - 0.6)) : b, 13);
    carve(egg(x - 0.2, v - 0.68, n - 0.62, 0.11, 0.17, 0.2), 0.03, 8);
    add(limb(x, v, n, 0.34, 1.02, 0.24, 1.04, 0.74, 0.2, 0.065, 0.065), 15);
    add(box(x - 1.0, v - 0.76, n - 0.2, 0.13, 0.1, 0.09, 0.03), 15);
    paint(max(rect(x - 1.0, v - 0.76, 0.07, 0.05), 0.2 - n), 18);
    const h = limb(x, v, n, 0.52, 1.02, 0.16, 0.84, 0.92, 0.12, 0.17, 0.15);
    add(h < 0.06 ? h - 0.03 * sin(x * 34 - v * 12) : h, 13);
  }
  if (n > -0.2) {
    // The snake: tail on the left, over the crown, round the right side and back across the cheek.
    const s = min(tube(x, v, n, a3Snake), egg((x - 0.3) * 0.96 - (v + 0.1) * 0.26, (v + 0.1) * 0.96 + (x - 0.3) * 0.26, n - 0.62, 0.36, 0.22, 0.2));
    add(s < 0.05 ? s - 0.014 * scales(x * 1.2 + n, v, 0.11, 0.1) : s, 16);
  }
  if (n > 0) {
    // A teal flower beside the bun.
    const u = x - 0.5, w = v - 0.42, r = hypot(u, w), a = atan2(w, u);
    if (r < 0.4) { add(smax(r - 0.21 - 0.06 * cos(a * 8), abs(n - 0.52) - 0.07, 0.04), 12); add(ball(u, w, n - 0.56, 0.085), 17); }
    a3Orb(x + 0.48, v - 0.24, n - 0.4, 0.14);
    if (material() === 1) paint(disc(x + 0.48, v - 0.26, 0.24, 0.18), 5);
    // The snake's red eye in black liner.
    const X = x - 0.34, V = v + 0.09;
    if (material() === 16 && n > 0.55) { paint(max(disc(X, V, 0.17, 0.09), -0.09 - V), 11); paint(disc(X, V, 0.085, 0.065), 10); paint(max(abs(X) - 0.02, abs(V) - 0.06), 11); }
    a3Snout(x + 0.08, v - 0.02, n, abs(x + 0.08));
    // A teal jaw covered in curls.
    const j = egg(x + 0.02, v + 0.48, n - 0.28, 0.5, 0.3, 0.38);
    add(j < 0.06 ? j - 0.03 * sin(hypot(ax - 0.02, (v + 0.52) * 1.2) * 34) : j, 14);
    paint(max(abs(v + 0.22 + 0.5 * x * x) - 0.025, abs(x) - 0.36), 8);
  }
  return max(dist(), -z);
};
const a3Snake = [-0.72, 0.1, 0.36, 0.17, -0.86, 0.36, 0.3, 0.17, -0.64, 0.74, 0.32, 0.18, -0.3, 1.02, 0.32, 0.18, 0.12, 1.06, 0.34, 0.17, 0.44, 0.86, 0.38, 0.14, 0.62, 0.8, 0.4, 0.16, 0.84, 0.5, 0.38, 0.19, 0.84, 0.16, 0.42, 0.2, 0.64, -0.08, 0.54, 0.19, 0.36, -0.12, 0.6, 0.19];

// Silent Wings: a pale head hidden behind its own hands, hair in long strands, under a crown of twigs and bones.
const a3Wings = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 13);
  if (n > -0.5) {
    const h = egg(x, v - 0.06, n, 0.94, 0.84, 0.5);
    melt(h < 0.1 ? h - 0.05 * sin(atan2(x, 0.24 - v) * 12 + 5 * hypot(x, v - 0.1) + 3 * noise(x * 2, v * 2, 1, 4)) : h, 0.04, 1);
    if (v < -0.1) add(0.3, 1); else for (const [a, b, c, d, r] of a3Twigs) add(limb(x, v, n, a, b, 0.24, c, d, 0.18, r, 0.02), 12);
    // Small heads and knots between the twigs.
    const u = every(x, 7, 0.27), o = v - 0.96 + 0.42 * x * x;
    add(ball(u, o, n - 0.26, 0.15) - 0.03 * sin(o * 30 + x * 20), 14);
    paint(max(hypot(abs(u) - 0.055, o - 0.02) - 0.035, 0.34 - n), 8);
  }
  if (n > 0) {
    add(egg(x, v + 0.04, n - 0.28, 0.42, 0.4, 0.28), 2);
    add(egg(x - 0.06, v - 0.14, n - 0.58, 0.12, 0.1, 0.1), 3);
    paint(max(line(ax, v, 0.14, 0.2, 0.34, 0.16, 0.025), 0.3 - n), 8);
    // Fingers of both hands, laid over each other from the lower corners.
    if (v > 0.5) add(0.3, 1); else for (let i = 0; i < 4; i++) {
      add(tube(x, v, n, [-0.6, -0.52 + i * 0.09, 0.4, 0.08, -0.34 + i * 0.02, -0.2 + i * 0.03 - 0.16 * (3 - i), 0.62, 0.075, 0.3 - i * 0.05, 0.02 - 0.17 * (3 - i), 0.6, 0.055]), 2);
      add(tube(x, v, n, [0.64, -0.6 + i * 0.1, 0.36, 0.08, 0.46, -0.34 + i * 0.1, 0.54, 0.075, 0.2, -0.24 + i * 0.12, 0.56, 0.055]), 17);
    }
    add(egg(ax - 0.6, v + 0.52, n - 0.32, 0.2, 0.24, 0.18), 2);
  }
  return max(dist(), -z);
};
const a3Twigs = [[-0.12, 0.8, -0.26, 1.34, 0.11], [0.3, 0.92, 0.34, 1.32, 0.09], [0.16, 0.9, 0.12, 1.2, 0.08], [0.56, 0.84, 0.72, 1.2, 0.09], [0.78, 0.7, 1.04, 0.92, 0.08], [-0.42, 0.88, -0.56, 1.2, 0.09], [-0.68, 0.76, -0.9, 1.06, 0.09], [-0.84, 0.56, -1.12, 0.72, 0.08], [-0.88, 0.3, -1.14, 0.42, 0.08], [0.88, 0.44, 1.12, 0.5, 0.06]];

// Drifting Slumber: a blue sleeper under a crown of dark bark, thorns and blue crystal.
const a3Slumber = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const bark = () => 0.03 * sin(x * 34 + 5 * noise(x * 3, v * 3, n * 3, 6));
  begin();
  beoFrame(x, y, z, ax, v, n, 1);
  a3Dress(ax, v, n, 16, 19);
  if (material() === 0 && z < 0.4 && dist() < 0.05) paint(rect(ax - 0.46, z - 0.16, 0.26, 0.13), 16);
  if (n > -0.5) {
    const h = egg(x, v - 0.12, n - 0.02, 0.88, 0.84, 0.48);
    add(h < 0.1 ? h - bark() : h, 13);
    // Crystals behind a row of thorns, tallest in the middle.
    add(egg(every(x, 5, 0.3), v - 0.84 + 0.5 * x * x, n - 0.32, 0.13, 0.17, 0.2), 18);
    if (v < 0) add(0.3, 13); else for (const [a, b, c, d, r] of a3Thorns) { const t = limb(ax, v, n, a, b, 0.32, c, d, 0.2, r, 0.02); add(t < 0.1 ? t - bark() * 0.5 : t, 12); }
    add(tube(ax, v, n, [0.8, 0.28, 0.2, 0.14, 1.0, 0.5, 0.16, 0.13, 0.96, 0.78, 0.16, 0.1, 0.84, 0.92, 0.18, 0.07, 0.94, 1.16, 0.18, 0.02]), 12);
  }
  if (n > 0) {
    add(egg(x, v + 0.12, n - 0.14, 0.58, 0.6, 0.42), 2);
    // A brow plate of bark, a ribbon of light across the lids, the lids shut.
    const p = smax(poly(ax, v, [-1, 0.72, 0, 0.72, 0.44, 0.56, 0.5, 0.28, -1, 0.3]), abs(n - 0.42) - 0.16, 0.06);
    add(p < 0.08 ? p - bark() : p, 13);
    add(tube(ax, v, n, [0, 0.16, 0.66, 0.075, 0.22, 0.22, 0.58, 0.09, 0.5, 0.26, 0.42, 0.075]), 4);
    paint(max(abs(v - 0.06 - 0.6 * (ax - 0.36) ** 2) - 0.022, abs(ax - 0.36) - 0.14, 0.3 - n), 8);
    a3Snout(x, v + 0.12, n, ax);
    add(tube(ax, v, n, [0, -0.3, 0.6, 0.05, 0.26, -0.36, 0.5, 0.05]), 17);
    add(egg(x, v + 0.5, n - 0.42, 0.3, 0.2, 0.2), 2);
    paint(max(disc(x, v + 0.46, 0.055, 0.14), 0.5 - n), 15);
  }
  return max(dist(), -z);
};
const a3Thorns = [[0, 0.72, 0, 1.24, 0.15], [0.26, 0.72, 0.32, 1.18, 0.13], [0.5, 0.64, 0.62, 1.08, 0.13], [0.7, 0.46, 0.8, 0.84, 0.12], [0.13, 0.62, 0.14, 0.92, 0.12]];

// Neural Divide: a black bear with a shining eye on one side and a machine on the other: a red lens, cables, a drill.
const a3Neural = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 12);
  a3Dress(ax, v, n, 0, 19);
  if (n > -0.5) {
    a3Shag(egg(x, v - 0.06, n - 0.02, 0.84, 0.8, 0.46), 1, x, v, 12);
    add(smax(egg(x, v - 0.36, n - 0.04, 0.84, 0.72, 0.52), 0.36 - v, 0.05), 4);
    add(ring(ax - 0.62, v - 0.86, n - 0.0, 0.2, 0.07), 5);
    // Two horns, straps with red stones where they cross.
    if (x > 0.3 || v < 0) add(0.3, 1); else for (const h of a3BullHorns) add(tube(x, v, n, h), 12);
    if (dist() < 0.1 && n > 0) raise(min(abs(v - 0.5 - 0.1 * x * x) - 0.06, max(abs(x + 0.02 + 0.3 * (v - 0.4)) - 0.045, 0.45 - v), max(abs(x - 0.2 - 0.7 * (v - 0.4)) - 0.04, 0.45 - v)), 0.05, 15, 0.03);
    a3Drill(x, v, n, [0.54, 0.62, 0.36, 0.76, 1.1, 0.26], 0.29, 42, 19);
    add(ball(x - 0.77, v - 1.12, n - 0.26, 0.09), 18);
  }
  if (n > 0) {
    add(ball(x + 0.06, v - 0.4, n - 0.6, 0.1), 18);
    add(min(ball(x + 0.1, v - 0.58, n - 0.58, 0.07), ball(x - 0.22, v - 0.52, n - 0.58, 0.07)), 18);
    // The live eye glows; the lens sits in a brass ring.
    add(egg(x + 0.46, v - 0.24, n - 0.36, 0.26, 0.2, 0.16), 2);
    a3Orb(x + 0.44, v - 0.27, n - 0.5, 0.12, 0, 10, 10);
    const r = hypot(x - 0.38, v - 0.2);
    add(smax(r - 0.23, abs(n - 0.4) - 0.14, 0.04), 5);
    add(egg(x - 0.38, v - 0.2, n - 0.5, 0.18, 0.18, 0.12), 18);
    add(hypot(r - 0.2, n - 0.56) - 0.05, 15);
    add(hypot(hypot(x - 0.42, v - 0.24) - 0.07, n - 0.62) - 0.025, 15);
    // Cables over the cheek.
    if (x < 0) add(0.3, 1); else for (let i = 0; i < 4; i++) add(tube(x, v, n, [0.58, 0.3 - i * 0.06, 0.4, 0.05, 0.86 - i * 0.03, 0.1 - i * 0.12, 0.32, 0.055, 0.66, -0.16 - i * 0.12, 0.42, 0.055, 0.4 - i * 0.03, -0.2 - i * 0.12, 0.46, 0.05]), i & 1 ? 15 : 19);
    beoSnarl(x + 0.04, v, n, abs(x + 0.04), 14);
  }
  return max(dist(), -z);
};
const a3BullHorns = [[-0.62, 0.46, 0.4, 0.15, -0.88, 0.58, 0.36, 0.13, -1.0, 0.84, 0.3, 0.09, -1.0, 1.14, 0.26, 0.02], [-0.3, 0.76, 0.4, 0.15, -0.5, 0.92, 0.32, 0.13, -0.52, 1.14, 0.28, 0.08, -0.46, 1.36, 0.26, 0.02]];

// GL4SS: a mechanical bull of polished metal: horns bent like an S, a grooved plate on the brow and one red eye.
const a3Glass = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  beoFrame(x, y, z, ax, v, n, 19);
  a3Dress(ax, v, n, 5, 6);
  if (n > -0.5) {
    add(egg(x, v - 0.06, n - 0.02, 0.84, 0.8, 0.46), 1);
    if (dist() < 0.06 && material() === 1) swell(0.03 * (abs(sin(atan2(x, v + 0.1) * 7)) - 0.5));
    add(tube(ax, v, n, a3Bull), 12);
    add(ring(ax - 0.44, v - 0.86, n + 0.04, 0.2, 0.07), 5);
    // Round shells where the ears would be.
    const r = hypot((ax - 0.68) * 1.2, v - 0.34);
    add(smax(r - 0.27, abs(n - 0.32) - 0.14, 0.08), 19);
    if (n > 0.3) carve(r - 0.15, 0.04, 5);
  }
  if (n > 0) {
    // The brow plate, pointed at the top, and slanting lids.
    const p = poly(ax, v, [-1, 1.12, 0, 1.12, 0.4, 0.72, 0.2, 0.34, -1, 0.34]);
    add(smax(p, abs(n - 0.42 + 0.1 * ax) - 0.16, 0.05), 4);
    if (material() === 4) { paint(max(abs(every(x, 4, 0.13)) - 0.022, abs(v - 0.74) - 0.17), 5); }
    add(limb(ax, v, n, 0.12, 0.38, 0.58, 0.64, 0.52, 0.38, 0.07, 0.08), 4);
    add(box(ax - 0.4, v - 0.24, n - 0.38, 0.22, 0.13, 0.14, 0.04), 5);
    add(ball(x - 0.4, v - 0.24, n - 0.48, 0.11), 18);
    if (x < 0) paint(max(abs(every(x + 0.4, 3, 0.12)) - 0.032, abs(v - 0.24) - 0.09, abs(x + 0.4) - 0.17, 0.45 - n), 4);
    // Jaw plates, the muzzle and an open mouth with a bronze grille in it.
    add(box((ax - 0.6) * 0.8 + (v + 0.3) * 0.6, (v + 0.3) * 0.8 - (ax - 0.6) * 0.6, n - 0.34, 0.13, 0.26, 0.13, 0.06), 19);
    add(egg(x, v + 0.42, n - 0.34, 0.44, 0.3, 0.34), 14);
    a3Snout(x, v, n, ax);
    if (material() === 14 || dist() < 0.05) { sink(disc(x, v + 0.4, 0.3, 0.13), 0.07, 8); if (material() === 8) paint(max(abs(every(x, 5, 0.1)) - 0.032, disc(x, v + 0.44, 0.27, 0.1)), 15); }
    add(tube(ax, v, n, [0, -0.7, 0.56, 0.07, 0.34, -0.64, 0.48, 0.07]), 19);
  }
  return max(dist(), -z);
};
const a3Bull = [0.5, 0.66, 0.24, 0.24, 0.78, 0.72, 0.22, 0.2, 0.96, 0.9, 0.2, 0.15, 0.9, 1.04, 0.2, 0.11, 0.84, 1.16, 0.2, 0.08, 0.98, 1.3, 0.2, 0.02];

// Tall horns and flames, drawn in a little above the crown so that they stay inside the picture from every side.
const a3Low = (map, k, from = 1.05) => (x, y, z) => z < from ? map(x, y, z) : map(x, y, from + (z - from) * k) / k;

model('d3250838', 'Artkey', 'Beowulf', 'body fur muzzle nose visor inner ring cross mouth teeth eye pupil horn hair lid gold beast belly glow steel cloth', { muzzle: 'fur', inner: 'muzzle', visor: 'body', ring: 'body', cross: 'ring', horn: 'ring', hair: 'visor', lid: 'fur', gold: 'ring', beast: 'hair', belly: 'muzzle', glow: 'eye', steel: 'ring', cloth: 'body' }, beoBear, { step: 0.6, defaults: { fur: '#6a5648', nose: '#1c1719', mouth: '#24161a', teeth: '#e2d6c0', eye: '#e8e0d4', pupil: '#151216' }, shapes: {
  moon: { map: a3BearOf(0, 14, a3Moon), of: (name, at) => at === 0 },
  honey: { map: a3BearOf(0, 14, a3Honey), of: (name, at) => at === 2 },
  skipper: { map: a3Skipper, step: 0.75, of: (name, at) => at === 3 },
  heaven: { map: a3Heaven, step: 0.75, of: (name, at) => at === 6 },
  hare: { map: a3Hare, of: (name, at) => at === 8 },
  silk: { map: a3Silk, of: (name, at) => at === 11 },
  wings: { map: a3Wings, step: 0.75, of: (name, at) => at === 12 },
  slumber: { map: a3Slumber, of: (name, at) => at === 14 },
  neural: { map: a3Low(a3Neural, 1.12), step: 0.8, of: (name, at) => at === 16 },
  glass: { map: a3Low(a3Glass, 1.72, 0.96), of: (name, at) => at === 18 },
  apex: { map: a3Apex, of: (name, at) => at === 4 },
  ranchu: { map: a3Ranchu, of: (name, at) => at === 9 },
  maze: { map: a3Maze, of: (name, at) => at === 10 },
  neon: { map: a3Low(a3Neon, 1.5), of: (name, at) => at === 17 },
  grav: { map: a3Grav, of: (name, at) => at === 19 },
  pinata: { map: beoPinata, step: 0.52, of: (name) => name === 'Pinata Fiesta' },
  devil: { map: beoDevil, of: (name) => name === 'Inferno Horns' },
  queen: { map: beoQueen, step: 0.7, of: (name) => name === 'Rabbit Hole' },
  dog: { map: beoDog, of: (name) => name === 'Neo Bushido' },
} });

// --- Artkey: Fan Creations -------------------------------------------------------------------------------------
// Artkey keys that a fan cast in chocolate. One is Jack Bald: a bare crown, bushy brows, a hooked nose and a beard
// that covers the rest of the key in thick strands. The other is a present with a bow and a tag.

const fanJackBrow = [0.14, 0.42, 0.2, 0.56, 0.38, 0.66, 0.6, 0.64, 0.68, 0.52, 0.42, 0.48];

const fanJack = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.42, 1.1, 0.24, 0.36), hypot(x, y) - 1.12, 0.3), 0);
  melt(egg(x, y + 0.06, z - 0.46, 1.08, 1.06, 0.6), 0.2, 1);
  if (n > -0.3) {
    // The beard hangs from the cheekbones and swells out over the whole front.
    melt(egg(x, v + 0.3, n - 0.06, 1.0, 0.78, 0.56), 0.12, 1);
  }
  const edge = 0.2 + 0.1 * ax - (ax < 0.24 ? 0.12 : 0);
  if (dist() < 0.08) {
    if (v > edge || (n < 0 && z > 0.86)) paint(-1, 0); else paint(-1, 1);
    if (material() === 1) {
      const a = atan2(x, 0.95 - v), k = a * 27 + 7 * noise(x * 2.4, v * 1.6, n * 1.2, 5);
      swell((0.045 + 0.03 * noise(x * 5, v * 3, 1, 8)) * (abs(sin(k)) ** 0.7 - 0.6) * smooth(0, 0.2, hypot(x, v - 0.24)) + 0.02);
    }
  }
  if (n > -0.2) {
    // A bald crown over a heavy brow.
    melt(egg(x, v - 0.54, n - 0.02, 0.8, 0.4, 0.44), 0.08, 0);
    melt(limb(ax, v, n, 0.1, 0.44, 0.48, 0.6, 0.54, 0.34, 0.09, 0.08), 0.08, 0);
    // Ears tucked in where the beard starts.
    add(smax(egg(ax - 0.86, v - 0.3, n - 0.14, 0.13, 0.17, 0.14), -egg(ax - 0.88, v - 0.3, n - 0.28, 0.06, 0.09, 0.08), 0.04), 0);
    // Eyes: narrow, set deep, with a fold below.
    carve(egg(ax - 0.42, v - 0.35, n - 0.5, 0.2, 0.09, 0.14), 0.05, 0);
    add(egg(ax - 0.41, v - 0.34, n - 0.4, 0.16, 0.085, 0.11), 3);
    melt(limb(ax, v, n, 0.26, 0.23, 0.46, 0.6, 0.27, 0.36, 0.045, 0.04), 0.04, 0);
    const b = poly(ax, v, fanJackBrow);
    raise(b - 0.012 * sin(ax * 60 + v * 20), 0.09, 2, 0.07);
    if (material() === 2 && dist() < 0.05) swell(0.018 * sin(ax * 52 + v * 24));
    // The nose hooks over the moustache between two wide wings.
    melt(limb(x, v, n, 0, 0.52, 0.44, 0, 0.24, 0.66, 0.12, 0.18), 0.06, 4);
    add(egg(x, v - 0.2, n - 0.7, 0.18, 0.2, 0.18), 4);
    melt(egg(ax - 0.2, v - 0.18, n - 0.54, 0.15, 0.1, 0.12), 0.05, 4);
    if (material() === 4 && dist() < 0.04) swell(-0.02 * noise(x * 14, v * 14, n * 14, 2));
  }
  return max(dist(), -z);
};

const fanGiftLoop = [0, 0, 0.1, 0.16, 0.2, 0.48, 0.44, 0.72, 0.7, 0.6, 0.7, 0.36, 0.32, 0.1];
const fanGiftTail = [0, 0.05, 0.4, 0.14, 0.78, 0.08, 0.76, -0.1, 0.4, -0.08, 0, -0.06];
const fanGiftEnd = [0, 0, 0.12, -0.2, 0.26, -0.44, 0.44, -0.36, 0.4, -0.2, 0.12, 0.0];
const fanGiftFold = [-0.86, 0.86, 0.86, 0.86, 0.1, 0.42];

const fanGift = (x, y, z) => {
  const q = y - 0.16, ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.86, 0.05, 0, 0.98), z - 0.98, 0.1), 0);
  // The paper on the front, folded over like an envelope.
  if (y < -0.6) {
    raise(max(poly(x, z, fanGiftFold), y + 0.7) - 0.02, 0.09, 0);
    if (dist() < 0.05) sink(max(line(ax, z, 0.72, 0.08, 0.18, 0.44, 0.03), y + 0.7), 0.06, 0);
  }
  // Ribbon round the box, gathered in pleats, and down both sides.
  if (dist() < 0.12) {
    const r = max(abs(q) - 0.13 - 0.05 * ax, z < 0.9 ? 0.6 - ax : -1);
    if (r < 0.05) { raise(r, 0.05, 5); if (material() === 5) swell(0.012 * sin(q * 60)); }
  }
  // The bow: two loops at the back, tails to both sides, and a knot.
  if (z > 0.8) {
    const h = z - 1.0;
    const u = hypot(x, q), pleat = 0.02 * sin(atan2(q, ax) * 26);
    const l = poly(ax, q, fanGiftLoop);
    add(smax(l - 0.02, abs(h - 0.08 - 0.22 * smooth(0, 0.6, u)) - 0.1 - pleat, 0.07), 5);
    if (h > 0.1) carve(egg(ax - 0.5, q - 0.48, h - 0.45, 0.11, 0.16, 0.12), 0.05, 5);
    add(smax(poly(ax, q, fanGiftTail), h - 0.12 - pleat, 0.05), 5);
    if (x < 0) add(smax(poly(ax, q, fanGiftEnd), h - 0.11 - pleat, 0.05), 5);
    add(egg(x, q, h - 0.14, 0.13, 0.15, 0.13), 5);
    // A tag on a string.
    if (x > 0) {
      add(limb(x, q, h, 0.08, -0.08, 0.08, 0.26, -0.3, 0.04, 0.03), 6);
      const tx = (x - 0.4) * 0.8 - (q + 0.5) * 0.6, ty = (q + 0.5) * 0.8 + (x - 0.4) * 0.6;
      add(smax(max(rect(tx, ty, 0.14, 0.21, 0.03), hypot(tx, ty - 0.13) * -1 + 0.035), h - 0.075, 0.03), 6);
    }
  }
  return dist();
};

model('d59ee0c8', 'Artkey', 'Fan Creations', 'body beard brow eye nose ribbon tag', { beard: 'body', brow: 'beard', eye: 'body', nose: 'body', ribbon: 'body', tag: 'ribbon' }, fanJack, { step: 0.6, shapes: {
  gift: { map: fanGift, step: 0.7, of: (name) => ['White Chocolate Present Created by: Darth Tater', 'Chocolate Present Created by: Darth Tater'].includes(name) },
} });

// --- MelonKeys: Aviator v2 -------------------------------------------------------------------------------------
// The second pilot, taller and leaner than the first: ring-shaped goggles over a thick headband, a taped-up brow,
// shaggy brows and moustache, bared teeth, a cigar in the corner of the mouth and loose flaps down both sides.

const aviatorTwoBrow = [0.13, 0.34, 0.16, 0.48, 0.42, 0.64, 0.68, 0.66, 0.7, 0.48, 0.42, 0.42];
const aviatorTwoTache = [0.06, -0.02, 0.12, 0.08, 0.34, 0.06, 0.58, 0.2, 0.7, 0.18, 0.68, -0.02, 0.48, -0.15, 0.2, -0.16];
const aviatorTwoFlap = [0.7, 0.6, 0.02, 0.16, 0.82, 0.3, -0.02, 0.17, 0.88, -0.1, -0.06, 0.17, 0.84, -0.5, -0.02, 0.17, 0.66, -0.88, 0.1, 0.15];

model('629c7b2e', 'MelonKeys', 'Aviator v2', 'body strap band goggle lens skin hair teeth cigar tape eye ball', { lens: 'goggle', band: 'tape', ball: 'teeth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A key as round as an egg, all leather.
  add(smax(wedge(x, y, z, 0.86, 0.4, 1.14, 0.1, 0.24), hypot(x * 1.02, (y + 0.02) * 0.94) - 1.02, 0.2), 0);
  if (n < -0.5) return dist();
  melt(egg(x, v - 0.02, n - 0.0, 0.88, 1.0, 0.4), 0.1, 0);
  // Flaps with deep folds down both cheeks.
  const f = tube(ax, v, n, aviatorTwoFlap);
  melt(f < 0.06 ? f - 0.02 * sin(ax * 46 + v * 10) : f, 0.05, 0);
  // The ribbed strap along the edge, and a pale buckle on each ear.
  const a = atan2(v - 0.05, ax), e = disc(x, v - 0.02, 0.92, 1.0);
  if (v > -0.12) {
    add(smax(abs(e - 0.0) - 0.075, max(abs(n - 0.12) - 0.13, a - 1.05), 0.04), 1);
    if (material() === 1 && dist() < 0.05) swell(0.022 * sin(a * 46));
  }
  add(box(ax - 0.86, v + 0.12, n - 0.17, 0.1, 0.12, 0.1, 0.05), 9);
  if (dist() > 0.9) return dist() - 0.55; // nothing on the face stands out further
  if (n > 0) {
    // Long face, hollow cheeks, broad cleft chin.
    add(egg(x, v - 0.14, n - 0.14, 0.74, 0.64, 0.38), 5);
    melt(egg(x, v + 0.62, n - 0.16, 0.56, 0.3, 0.38), 0.18, 5);
    melt(egg(ax - 0.5, v + 0.24, n - 0.3, 0.2, 0.28, 0.2), 0.1, 5);
    if (v < -0.3) carve(limb(x, v, n, 0, -0.7, 0.62, 0, -0.95, 0.5, 0.022), 0.05, 5);
    // Headband in three plates.
    const h = v - 0.76 + 0.2 * x * x;
    raise(max(abs(h) - 0.085, ax - 0.62), 0.12, 2, 0.05);
    if (dist() < 0.05 && abs(h) < 0.1) sink(abs(ax - 0.19) - 0.014, 0.05);
    // Narrow eyes under the brows.
    carve(egg(ax - 0.4, v - 0.27, n - 0.56, 0.24, 0.1, 0.14), 0.05, 10);
    add(egg(ax - 0.42, v - 0.265, n - 0.44, 0.18, 0.09, 0.09), 11);
    paint(max(disc(ax - 0.36, v - 0.27, 0.065, 0.08), 0.4 - n), 10);
    melt(limb(ax, v, n, 0.22, 0.16, 0.5, 0.6, 0.22, 0.4, 0.035, 0.035), 0.03, 5);
    if (v > 0.3) raise(poly(ax, v, aviatorTwoBrow), 0.09, 6, 0.07);
    // Broad nose.
    melt(limb(x, v, n, 0, 0.36, 0.5, 0, 0.08, 0.68, 0.12, 0.17), 0.07, 5);
    melt(egg(ax - 0.18, v - 0.05, n - 0.58, 0.12, 0.095, 0.1), 0.04, 5);
    // The moustache sweeps up at both ends.
    if (v < 0.4) raise(max(poly(ax, v, aviatorTwoTache), 0.14 - ax), 0.09, 6, 0.07);
    if (material() === 6 && dist() < 0.05) swell(0.012 * sin(v * 48 - ax * 26));
    raise(rect(x, v + 0.17, 0.17, 0.035, 0.02), 0.05, 6);
    // Tape over the bridge of the nose, with a cross on it.
    raise(rect(x, v - 0.48, 0.13 + 0.06 * (v - 0.48), 0.16, 0.02), 0.05, 9);
    if (dist() < 0.05) paint(max(min(line(x, v - 0.46, -0.05, 0.09, 0.05, -0.09, 0.014), line(x, v - 0.46, 0.05, 0.09, -0.05, -0.09, 0.014)), 0.4 - n), 0);
    // Teeth clenched in a long crooked mouth.
    const m = v + 0.34 - 0.1 * x;
    carve(egg(x + 0.04, m, n - 0.64, 0.5, 0.15, 0.2), 0.04, 10);
    add(smax(egg(x + 0.04, m, n - 0.4, 0.5, 0.2, 0.2), abs(m) - 0.105, 0.03), 7);
    if (material() === 7 && dist() < 0.05) sink(min(abs(m) - 0.01, abs(every(x, 7, 0.15)) - 0.008), 0.03);
    melt(tube(x, m, n, [-0.5, -0.06, 0.42, 0.05, 0, -0.19, 0.58, 0.065, 0.46, -0.06, 0.42, 0.05]), 0.04, 5);
    // The cigar.
    const c = limb(x, v, n, 0.42, -0.26, 0.5, 0.56, -0.28, 0.86, 0.11, 0.125);
    add(smax(c, n - 0.86, 0.03), 8);
    if (material() === 8 && n > 0.8) paint(min(line(x - 0.56, v + 0.28, -0.05, 0.05, 0.05, -0.05, 0.012), line(x - 0.56, v + 0.28, 0.05, 0.05, -0.05, -0.05, 0.012)), 10);
  }
  // Goggles: a pair of fat rings pushed up on the crown.
  if (v > 0.5) {
    const g = hypot(ax - 0.34, v - 1.05), k = n - 0.24;
    add(smax(g - 0.22, abs(k + 0.12) - 0.16, 0.08), 3);
    add(hypot(g - 0.13, k) - 0.09, 3);
    add(egg(ax - 0.34, v - 1.05, k - 0.02, 0.07, 0.07, 0.05), 4);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#1c1416' } });

/** A bent line through four points, drawn on the face. */
const melonStroke = (x, v, a, b, c, d, e, f, g, h, r) => min(line(x, v, a, b, c, d, r), line(x, v, c, d, e, f, r), line(x, v, e, f, g, h, r));
/** Is something whose bounds lie d away close enough to matter? */
const melonNear = (d) => d < dist();

// --- MelonKeys: Dragon ------------------------------------------------------------------------------------
// The duellist's white dragon in profile, roaring to the right: a fan of blades behind the jaw, a ringed neck
// coming up the left side, and the claws of one hand closed under its chin.

const DUELDRAGON_SKULL = [-0.42, 0.98, 0.1, 0.9, 0.6, 1.0, 0.98, 0.9, 1.04, 0.5, 0.97, 0.22, 0.62, 0.3, 0.32, 0.2, 0.0, 0.12, -0.3, 0.4];
const DUELDRAGON_MAW = [0.2, 0.2, 0.6, 0.32, 1.0, 0.24, 0.94, -0.24, 0.72, -0.18, 0.2, 0.0];
const DUELDRAGON_FAN = [0.2, 0.5, -0.3, 0.8, -0.8, 1.06, -0.66, 0.76, -1.0, 0.7, -0.78, 0.44, -1.1, 0.12, -0.66, 0.14, -0.62, -0.18, -0.26, 0.0, 0.12, 0.02];
const DUELDRAGON_RIBS = [[-0.8, 1.06], [-1.0, 0.7], [-1.1, 0.12], [-0.62, -0.18]];
const DUELDRAGON_NECK = [-0.66, 0.1, 0.04, 0.26, -0.78, -0.3, 0.06, 0.24, -0.74, -0.68, 0.12, 0.24, -0.5, -0.98, 0.2, 0.2];
const DUELDRAGON_CLAWS = [
  [-0.16, -0.12, 0.42, 0.1, -0.4, -0.26, 0.46, 0.1, -0.5, -0.46, 0.44, 0.075, -0.46, -0.64, 0.42, 0.03],
  [-0.2, -0.1, 0.44, 0.09, -0.02, -0.2, 0.52, 0.09, 0.02, -0.34, 0.5, 0.065, -0.1, -0.44, 0.46, 0.025],
  [-0.24, -0.56, 0.42, 0.05, -0.14, -0.7, 0.46, 0.09, -0.02, -0.82, 0.42, 0.03],
  [0.12, -0.6, 0.42, 0.06, 0.22, -0.76, 0.42, 0.085, 0.24, -0.84, 0.4, 0.05],
  [0.82, -0.46, 0.34, 0.09, 0.62, -0.68, 0.38, 0.08, 0.5, -0.74, 0.36, 0.03],
];

model('775acdf8', 'MelonKeys', 'Dragon', 'body head deep claw eye socket tooth maw', { head: 'body', deep: 'body', claw: 'head', tooth: 'head', maw: 'deep' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.1, 0.12, 0.14), 0);
  if (dist() > 0.75) return dist() - 0.6;
  if (n < -0.5) return dist();
  if (n > -0.1) paint(max(v - 0.5, abs(x) - 0.93), 2);
  // Neck, ringed all the way down.
  if (melonNear(max(x + 0.28, abs(n - 0.1) - 0.36))) {
    add(tube(x, v, n, DUELDRAGON_NECK), 0);
    if (material() === 0 && dist() < 0.07 && n > 0) swell(0.018 * sin(atan2(v + 0.3, x - 0.1) * 32));
  }
  if (n > 0) {
    // Wing skin hanging in folds down the right side.
    if (melonNear(max(0.53 - x, v - 0.22, n - 0.3))) {
      add(tube(x, v, n, [1.0, 0.12, 0.14, 0.09, 0.98, -0.3, 0.18, 0.09, 0.84, -0.66, 0.2, 0.08]), 0);
      add(tube(x, v, n, [0.84, 0.04, 0.16, 0.07, 0.82, -0.26, 0.2, 0.07, 0.6, -0.52, 0.22, 0.06]), 0);
    }
    // Fingers behind the claws, and scales along the foot.
    if (melonNear(max(rect(x - 0.15, v + 0.42, 0.5, 0.34), n - 0.42))) {
      add(limb(x, v, n, 0.04, -0.28, 0.24, 0.3, -0.62, 0.3, 0.13, 0.11), 2);
      add(limb(x, v, n, -0.14, -0.4, 0.24, -0.2, -0.66, 0.32, 0.12, 0.09), 2);
      add(limb(x, v, n, 0.3, -0.22, 0.2, 0.52, -0.56, 0.24, 0.12, 0.1), 2);
    }
    add(egg(every(x - 0.16, 8, 0.2), v + 0.84, n - 0.2, 0.13, 0.12, 0.09), 2);
    add(egg(every(x - 0.06, 8, 0.21), v + 0.97, n - 0.22, 0.14, 0.12, 0.1), 0);
    if (melonNear(max(v + 0.02, n - 0.62, 0.3 - n))) for (const p of DUELDRAGON_CLAWS) if (melonNear(hypot(x - p[4], v - p[5], n - p[6]) - 0.46)) add(tube(x, v, n, p), 3);
  }
  if (v > -0.45) {
    // The fan: dark skin between light blades.
    if (melonNear(max(x - 0.2, -0.2 - v, n - 0.52))) {
      let e = 9;
      for (const [a, b] of DUELDRAGON_RIBS) e = min(e, line(x, v, 0.1, 0.26, a, b, 0));
      const r = hypot(x - 0.1, v - 0.26);
      add(smax(poly(x, v, DUELDRAGON_FAN), abs(n - 0.24 + 0.14 * r) - 0.26 + 0.9 * min(e, 0.2), 0.05) * 0.7, 1);
      if (material() === 1) paint(0.075 + 0.1 * smooth(0.1, 0.5, r) - 0.05 * r - e, 2);
    }
    // Skull, swelling at the snout and over the eye.
    if (melonNear(max(-0.44 - x, 0.1 - v, n - 0.46))) add(smax(poly(x, v, DUELDRAGON_SKULL), n - 0.42 + 0.5 * max(x - 0.55, 0) ** 2 + 0.4 * max(v - 0.6, 0) ** 2, 0.34), 1);
    if (n > 0 && melonNear(max(-0.45 - x, -0.4 - v, n - 0.72))) {
      melt(egg(x - 0.72, v - 0.44, n - 0.3, 0.34, 0.18, 0.18), 0.08, 1);
      melt(egg(x - 0.72, v - 0.86, n - 0.36, 0.14, 0.09, 0.14), 0.05, 1);
      melt(limb(x, v, n, 0.06, 0.58, 0.4, 0.6, 0.66, 0.42, 0.08, 0.05), 0.06, 1);
      if (material() === 1) sink(line(x, v, 0.6, 0.46, 0.96, 0.38, 0.022), 0.05, 2, 0.03);
      const p = (x - 0.35) * 0.97 - (v - 0.47) * 0.26, q = (v - 0.47) * 0.97 + (x - 0.35) * 0.26;
      carve(egg(p, q, n - 0.5, 0.22, 0.105, 0.16), 0.03, 5);
      add(egg(p - 0.01, q, n - 0.41, 0.14, 0.07, 0.09), 4);
      melt(limb(x, v, n, 0.12, 0.64, 0.5, 0.56, 0.56, 0.48, 0.055, 0.04), 0.03, 1);
      // Open mouth, and the lower jaw with its row of teeth.
      carve(max(poly(x, v, DUELDRAGON_MAW), 0.04 - n), 0.03, 7);
      add(tube(x, v, n, [0.04, 0.02, 0.3, 0.12, 0.36, -0.12, 0.4, 0.1, 0.76, -0.25, 0.46, 0.11]), 1);
      add(limb(x, v, n, 0.36, -0.01, 0.43, 0.74, -0.14, 0.5, 0.045, 0.04), 6);
      if (material() === 6 && dist() < 0.04) swell(0.014 * sin(x * 60));
      add(limb(every(x - 0.84, 3, 0.09), v, n, 0, 0.26, 0.36, 0, 0.17, 0.38, 0.045, 0.02), 6);
      // The horn on its cheek.
      add(tube(x, v, n, [-0.2, 0.3, 0.44, 0.13, 0.08, 0.24, 0.54, 0.13, 0.36, 0.17, 0.58, 0.035]), 1);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#48dcd0', socket: '#16181c' } });

// --- MelonKeys: Hurricane ---------------------------------------------------------------------------------
// An eagle flying old aeroplanes: a great hooked beak, a padded checked cap pushed forward, and a striped
// bandage tied over one eye.

const HURRICANE_BEAK = [0.04, 0.34, 0.3, 0.16, 0.58, -0.22, 0.38, -0.4, 0.2, -0.7, 0.07, -0.82, -0.08, -0.68, -0.26, -0.44, -0.52, -0.44, -0.4, -0.1, -0.18, 0.22];
const HURRICANE_BAND = [
  [-0.68, -0.56, 0.3, 0.11, -0.6, -0.1, 0.38, 0.13, -0.34, 0.28, 0.44, 0.14, 0.02, 0.5, 0.42, 0.13, 0.36, 0.56, 0.36, 0.09],
  [-0.52, -0.54, 0.34, 0.09, -0.44, -0.12, 0.44, 0.11, -0.18, 0.2, 0.5, 0.11, 0.08, 0.35, 0.48, 0.1, 0.34, 0.42, 0.42, 0.07],
  [-0.82, -0.2, 0.2, 0.07, -0.74, 0.1, 0.3, 0.08, -0.54, 0.38, 0.36, 0.08, -0.24, 0.58, 0.36, 0.05],
];
const HURRICANE_DABS = [[-0.18, -0.74], [-0.24, -0.88], [-0.04, -0.86], [0.18, -0.8], [0.34, -0.74], [0.1, -0.95], [0.3, -0.9], [-0.14, -1.0], [0.44, -0.88], [0.24, -1.02]];

model('aa395a06', 'MelonKeys', 'Hurricane', 'body beak band trim hat check plume eye pupil feather gape', { trim: 'band', check: 'band', feather: 'band', plume: 'hat', gape: 'beak' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.36, 1.0, 0.04, 0.24), 0);
  if (dist() > 1.05) return dist() - 0.9;
  if (n < -0.6) return dist();
  melt(egg(x, v - 0.02, n - 0.0, 0.96, 0.92, 0.4), 0.08, 0);
  if (n > -0.3 && v > 0.36) {
    // The cap: a padded grid of pale squares.
    add(egg(x + 0.16, v - 0.84, n - 0.12, 0.58, 0.36, 0.42), 4);
    if (material() === 4 && dist() < 0.06) {
      const p = (x + 0.16) * 0.98 - (v - 0.84) * 0.16, q = (v - 0.84) * 0.98 + (x + 0.16) * 0.16, i = round(p / 0.25), j = round(q / 0.21);
      const r = rect(p - i * 0.25, q - j * 0.21, 0.115, 0.095, 0.03);
      if (r < 0 && (j < -0.5 || (i + j) % 2 === 0)) { swell(0.035); paint(-1, 5); }
    }
  }
  if (n > 0) {
    // What shows of the head left of the bandage.
    if (melonNear(max(x + 0.45, n - 0.36))) {
      add(egg((x + 0.74) * 0.86 + (v - 0.34) * 0.5, (v - 0.34) * 0.86 - (x + 0.74) * 0.5, n - 0.16, 0.24, 0.17, 0.16), 6);
      add(limb(x, v, n, -0.9, 0.36, 0.12, -0.7, 0.72, 0.16, 0.08, 0.1), 0);
      add(ring(x + 0.88, v + 0.12, n - 0.26, 0.11, 0.055), 9);
      paint(max(hypot(x + 0.88, v + 0.12) - 0.09, 0.1 - n), 8);
    }
    if (melonNear(max(v + 0.22, n - 0.5))) {
      // Collar, big feathers at the corners and rows of small ones on the breast.
      add(tube(x, v, n, [-0.92, -0.36, 0.1, 0.1, -0.76, -0.56, 0.22, 0.13, -0.5, -0.66, 0.34, 0.09]), 6);
      add(tube(x, v, n, [-0.72, -0.94, 0.22, 0.1, -0.56, -0.8, 0.28, 0.13, -0.32, -0.56, 0.36, 0.05]), 9);
      add(tube(x, v, n, [0.46, -0.5, 0.34, 0.06, 0.68, -0.68, 0.34, 0.12, 0.62, -0.96, 0.34, 0.09]), 9);
      add(tube(x, v, n, [0.56, -0.42, 0.3, 0.06, 0.82, -0.52, 0.26, 0.11, 0.98, -0.72, 0.18, 0.1]), 3);
      add(egg(x - 0.04, v + 0.82, n - 0.16, 0.5, 0.36, 0.26), 0);
      if (dist() < 0.3) for (const [a, b] of HURRICANE_DABS) add(egg(x - a, v - b, n - 0.4 + 0.6 * abs(x - 0.04) * abs(x - 0.04), 0.055, 0.085, 0.07), 9);
    }
    // White streaks down the far cheek.
    if (melonNear(max(0.44 - x, n - 0.44))) {
      add(limb(x, v, n, 0.86, 0.66, 0.16, 0.94, 0.12, 0.16, 0.045, 0.07), 9);
      add(limb(x, v, n, 0.74, 0.34, 0.26, 0.8, 0.02, 0.26, 0.03, 0.045), 9);
      add(limb(x, v, n, 0.56, -0.02, 0.32, 0.92, -0.14, 0.16, 0.1, 0.1), 6);
    }
    // The good eye, ringed in red, under a feathered brow.
    if (melonNear(max(rect(x - 0.42, v - 0.4, 0.38, 0.56), n - 0.63))) {
      add(egg(x - 0.5, v - 0.14, n - 0.34, 0.2, 0.2, 0.15), 3);
      add(egg(x - 0.49, v - 0.16, n - 0.42, 0.145, 0.14, 0.12), 7);
      paint(max(disc(x - 0.5, v - 0.18, 0.065, 0.075), 0.3 - n), 8);
      add(tube(x, v, n, [0.32, 0.27, 0.5, 0.08, 0.58, 0.42, 0.42, 0.1, 0.7, 0.76, 0.26, 0.09]), 6);
      add(tube(x, v, n, [0.16, 0.24, 0.52, 0.09, 0.36, 0.4, 0.52, 0.09, 0.52, 0.62, 0.42, 0.09, 0.54, 0.86, 0.3, 0.07]), 9);
      if (material() === 9 && dist() < 0.05) swell(0.02 * sin((x + v) * 30));
      add(limb(x, v, n, 0.3, 0.03, 0.46, 0.62, -0.05, 0.36, 0.06, 0.05), 9);
    }
    // The bandage.
    if (melonNear(max(rect(x + 0.24, v - 0.0, 0.7, 0.7), n - 0.63))) for (let i = 0; i < 3; i++) add(tube(x, v, n, HURRICANE_BAND[i]), i ? 3 : 2);
    // The beak: a ridge down the middle, hooked over at the tip.
    add(limb(x, v, n, 0.26, -0.36, 0.44, 0.84, -0.24, 0.2, 0.075, 0.05), 10);
    const w = hypot(x - 0.06, 0.09) - 0.05;
    if (melonNear(max(rect(x - 0.03, v + 0.24, 0.55, 0.58), n - 0.9) * 0.72)) add(smax(poly(x, v, HURRICANE_BEAK), (n - 0.9 + 0.78 * w + 0.55 * max(v + 0.1, 0) + 0.35 * max(-0.3 - v, 0)) * 0.72, 0.16), 1);
    if (material() === 1) for (const [a, b] of [[-0.14, -0.14], [0.24, -0.08]]) carve(egg(x - a, v - b, n - 0.72, 0.05, 0.06, 0.12), 0.04, 10);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f2efec', pupil: '#1c1819' } });

// --- MelonKeys: NitroSquad: Boy ---------------------------------------------------------------------------
// Laughing, two fingers up: half the face under a panel with an eye of its own, a white forelock that rolls
// up over the hood, and a rig of dials and nozzles round the neck.

const NITROBOY_HORN = [-1.0, 0.1, 0.24, 0.06, -1.0, 0.44, 0.32, 0.1, -0.88, 0.74, 0.42, 0.12, -0.62, 0.9, 0.52, 0.125, -0.42, 1.0, 0.58, 0.12, -0.3, 1.18, 0.6, 0.1];
const NITROBOY_LOCK = [-0.66, 0.62, 0.3, 0.08, -0.74, 0.34, 0.34, 0.1, -0.68, -0.08, 0.4, 0.13, -0.5, -0.4, 0.44, 0.12, -0.38, -0.62, 0.46, 0.07];
const NITROBOY_PANEL = [0.08, 0.8, 0.06, 0.46, -0.04, 0.16, -0.22, -0.1, -0.4, -0.26, -0.6, -0.1, -0.68, 0.4, -0.4, 0.82];

model('643885ed', 'MelonKeys', 'NitroSquad - Boy', 'body face panel lock horn iris bionic pupil white mask disc hood', { hood: 'body', white: 'horn', lock: 'body', disc: 'panel', bionic: 'lock', mask: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.32, 0.98, 0.06, 0.24), 0);
  if (dist() > 1.2) return dist() - 1;
  if (n < -0.6) return dist();
  if (n > -0.3) {
    // Hood round the face, the forelock, a tuft and a white band on top.
    add(smax(rect(x, v - 0.2, 0.92, 0.72, 0.42), abs(n - 0.0) - 0.28, 0.2), 11);
    add(tube(x, v, n, NITROBOY_HORN), 4);
    add(limb(x, v, n, 0.36, 0.86, 0.26, 0.74, 0.78, 0.2, 0.08, 0.07), 8);
    for (const a of [-0.12, 0.06, 0.24]) add(limb(x, v, n, 0.22, 0.8, 0.28, 0.2 + a * 1.4, 1.04, 0.26, 0.09, 0.08), 3);
  }
  if (n > 0) {
    add(smax(rect(x - 0.08, v - 0.1, 0.72, 0.72, 0.46), n - 0.5 + 0.2 * x * x + 0.16 * (v - 0.1) ** 2, 0.2), 1);
    melt(egg(x - 0.08, v + 0.3, n - 0.34, 0.42, 0.28, 0.24), 0.1, 1);
    if (dist() < 0.12) {
      raise(poly(x, v, NITROBOY_PANEL), 0.045, 2, 0.04);
      // Eyes: the real one, and the red one on the panel.
      raise(disc(x - 0.35, v - 0.25, 0.21, 0.22), 0.02, 8);
      raise(disc(x - 0.31, v - 0.24, 0.14, 0.19), 0.03, 5);
      paint(max(disc(x - 0.31, v - 0.17, 0.075, 0.09), 0.2 - n), 7);
      raise(disc(x - 0.36, v - 0.33, 0.055, 0.06), 0.03, 8);
      raise(melonStroke(x, v, 0.1, 0.36, 0.28, 0.51, 0.5, 0.42, 0.62, 0.22, 0.045), 0.05, 3);
      raise(disc(x + 0.38, v - 0.24, 0.14, 0.2), 0.03, 6);
      paint(max(disc(x + 0.38, v - 0.21, 0.07, 0.11), 0.2 - n), 7);
      raise(disc(x + 0.35, v - 0.33, 0.055, 0.06), 0.03, 8);
      raise(poly(x, v, [-0.56, 0.42, -0.42, 0.52, -0.46, 0.68, -0.32, 0.54, -0.2, 0.46, -0.36, 0.44]), 0.04, 3);
      // Brow, blush.
      raise(poly(x, v, [0.08, 0.53, 0.18, 0.7, 0.56, 0.8, 0.38, 0.62]), 0.05, 8);
      raise(disc(x - 0.54, v - 0.03, 0.085, 0.06), 0.03, 3);
      // A wide open grin with the tongue filling it.
      sink(poly(x, v, [-0.22, -0.23, 0.32, -0.17, 0.24, -0.38, 0.06, -0.47, -0.12, -0.41]), 0.06, 9);
      raise(disc(x - 0.05, v + 0.36, 0.2, 0.1), 0.05, 3);
    }
    // Red lock down the side of the face.
    if (x < 0) add(tube(x, v, n, NITROBOY_LOCK), 3);
    if (v < 0.3) {
      if (x > 0.2) {
        // The hand, two fingers up.
        add(limb(x, v, n, 0.46, -0.58, 0.44, 0.62, -0.24, 0.5, 0.08, 0.1), 3);
        add(limb(x, v, n, 0.62, -0.24, 0.52, 0.66, 0.08, 0.5, 0.055, 0.05), 3);
        add(limb(x, v, n, 0.64, -0.24, 0.52, 0.8, 0.08, 0.46, 0.055, 0.05), 3);
        add(limb(x, v, n, 0.58, -0.26, 0.56, 0.8, -0.3, 0.52, 0.075, 0.065), 3);
      }
      // The rig: a mask in the middle, nozzles, dials at the corners.
      if (v < -0.2) {
        add(box(x - 0.06, v + 0.76, n - 0.4, 0.32, 0.13, 0.12, 0.06), 9);
        add(box(x - 0.06, v + 0.8, n - 0.46, 0.13, 0.17, 0.12, 0.05), 9);
        for (const [a, b] of [[-0.34, -0.74], [0.48, -0.66]]) { add(egg(x - a, v - b, n - 0.44, 0.135, 0.13, 0.12), 8); paint(max(disc(x - a, v - b, 0.06, 0.075), 0.3 - n), 9); }
        add(egg(x + 0.58, v + 0.68, n - 0.34, 0.12, 0.14, 0.12), 3);
        for (const [a, b] of [[-0.8, -0.66], [0.88, -0.46]]) { const r = hypot(x - a, v - b), t = n - 0.3 - 0.4 * (a > 0 ? a - x : x - a); add(smax(r - 0.19, abs(t) - 0.09, 0.05), 10); paint(max(r - 0.075, 0.02 - t), 8); }
      }
    }
  }
  return dist();
}, { name: 'NitroSquad: Boy', step: 0.7, defaults: { iris: '#2c5c50', pupil: '#1c1a1c' } });

// --- MelonKeys: NitroSquad: Girl --------------------------------------------------------------------------
// The other half of the pair: a calm smile, scratches on both cheeks, a fringe of loose locks, headphones
// like two big dials and a hose clipped under the chin.

const NITROGIRL_LOCKS = [
  // [material, tube]
  [11, [0.0, 0.96, 0.24, 0.16, 0.4, 0.84, 0.32, 0.17, 0.66, 0.5, 0.34, 0.13, 0.74, 0.22, 0.32, 0.05]],
  [4, [-0.1, 1.02, 0.22, 0.13, 0.12, 0.96, 0.32, 0.13, 0.3, 0.78, 0.42, 0.04]],
  [4, [0.36, 1.0, 0.2, 0.09, 0.62, 0.88, 0.24, 0.1, 0.78, 0.6, 0.26, 0.04]],
  [2, [-0.5, 0.92, 0.2, 0.1, -0.72, 0.68, 0.26, 0.11, -0.78, 0.44, 0.28, 0.04]],
  [4, [-0.72, 0.84, 0.16, 0.08, -0.9, 0.58, 0.16, 0.11, -0.82, 0.32, 0.24, 0.05]],
  [4, [-0.5, 0.9, 0.24, 0.1, -0.44, 0.74, 0.44, 0.11, -0.2, 0.56, 0.52, 0.03]],
  [4, [-0.28, 0.98, 0.26, 0.1, -0.34, 0.8, 0.46, 0.09, -0.16, 0.54, 0.56, 0.03]],
  [3, [-0.22, 0.88, 0.44, 0.1, 0.12, 0.76, 0.56, 0.14, 0.38, 0.52, 0.56, 0.12, 0.54, 0.24, 0.48, 0.03]],
];

model('987e31f5', 'MelonKeys', 'NitroSquad - Girl', 'body face panel lock horn iris clip pupil white mask disc hood', { hood: 'body', white: 'horn', lock: 'body', disc: 'panel', clip: 'white', mask: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.32, 0.98, 0.06, 0.24), 0);
  if (dist() > 1.2) return dist() - 1;
  if (n < -0.6) return dist();
  add(smax(egg(x, v - 0.24, n + 0.02, 0.96, 0.8, 0.48), -0.4 - v, 0.05), 11);
  if (n > 0) {
    add(smax(rect(x + 0.02, v - 0.18, 0.74, 0.58, 0.5), n - 0.52 + 0.2 * x * x + 0.2 * (v - 0.18) ** 2, 0.2), 1);
    if (dist() < 0.12) {
      // Eyes looking a little to one side, lashes swept up at the ends.
      raise(disc(ax - 0.4, v - 0.21, 0.19, 0.16), 0.02, 8);
      const e = x > 0 ? x - 0.36 : x + 0.38;
      raise(disc(e, v - 0.2, 0.14, 0.16), 0.03, 5);
      paint(max(disc(e, v - 0.17, 0.08, 0.09), 0.2 - n), 7);
      raise(min(disc(e + 0.05, v - 0.27, 0.05, 0.055), disc(e - 0.07, v - 0.25, 0.035, 0.04)), 0.03, 8);
      raise(melonStroke(ax, v, 0.17, 0.32, 0.34, 0.4, 0.54, 0.35, 0.64, 0.26, 0.04), 0.045, 3);
      // Smile, nose, scratches.
      melt(ball(x + 0.02, v - 0.0, n - 0.54, 0.05), 0.08, 1);
      sink(melonStroke(ax, v, 0.0, -0.17, 0.08, -0.17, 0.16, -0.155, 0.22, -0.11, 0.016), 0.05, 9);
      sink(min(line(x, v, -0.58, 0.02, -0.46, 0.1, 0.014), line(x, v, -0.54, -0.06, -0.38, 0.04, 0.014), line(x, v, 0.42, -0.04, 0.54, 0.1, 0.014), line(x, v, 0.42, 0.08, 0.56, -0.02, 0.014)), 0.04, 1);
    }
    if (v > 0.1) for (const [m, p] of NITROGIRL_LOCKS) add(tube(x, v, n, p), m);
    if (v < 0.45) {
      // The hose round the jaw and the white clip that holds it.
      add(tube(ax, v, n, [0.92, 0.3, 0.16, 0.07, 0.86, -0.02, 0.28, 0.09, 0.62, -0.32, 0.4, 0.09, 0.16, -0.48, 0.48, 0.09]), 3);
      add(limb(ax, v, n, 0.9, 0.02, 0.22, 0.94, -0.18, 0.2, 0.1, 0.12), 8);
      if (v < -0.2) {
        add(box(x, v + 0.48, n - 0.46, 0.22, 0.11, 0.14, 0.05), 6);
        for (const a of [-0.12, -0.04, 0.04, 0.12]) carve(ball(x - a, v + 0.44, n - 0.62, 0.032), 0.01, 7);
        add(box(x, v + 0.7, n - 0.4, 0.2, 0.17, 0.14, 0.07), 9);
        add(egg(ax - 0.36, v + 0.68, n - 0.36, 0.13, 0.16, 0.09), 10);
        add(egg(ax - 0.42, v + 0.7, n - 0.42, 0.1, 0.13, 0.11), 8);
        paint(max(disc(ax - 0.42, v + 0.72, 0.045, 0.055), 0.3 - n), 10);
        // Headphones: thick rings with a bright core and small holes.
        const r = hypot(ax - 0.76, v + 0.54), t = n - 0.32 + 0.3 * (ax - 0.76), a = atan2(v + 0.54, ax - 0.76), k = a - 1.257 * round(a / 1.257);
        add(smax(abs(r - 0.18) - 0.105, abs(t) - 0.12, 0.09), 10);
        add(egg(ax - 0.76, v + 0.54, t - 0.02, 0.09, 0.1, 0.1), 8);
        if (material() === 10) paint(max(hypot(r * cos(k) - 0.19, r * sin(k)) - 0.034, 0.02 - t), 7);
      }
    }
  }
  return dist();
}, { name: 'NitroSquad: Girl', step: 0.7, defaults: { iris: '#2c5c50', pupil: '#1c1a1c' } });

// --- MelonKeys: Odin --------------------------------------------------------------------------------------
// The Allfather, one eye covered: a winged helmet that frames a craggy face, a hooked nose, and a beard that
// takes up the whole lower half in heavy plaits.

const ODINMELON_RIM = [0, 0.42, 0.24, 0.62, 0.56, 0.62, 0.74, 0.42, 0.62, 0.06, 0.74, -0.16, 0.62, -0.48, 0.96, -0.52];
/** Distance to the helmet's edge, drawn on the face. */
const odinmelonEdge = (ax, v) => { let d = 9; for (let i = 2; i < 16; i += 2) d = min(d, line(ax, v, ODINMELON_RIM[i - 2], ODINMELON_RIM[i - 1], ODINMELON_RIM[i], ODINMELON_RIM[i + 1], 0)); return d; };
const ODINMELON_BEARD = [
  [0.02, -0.17, 0.72, 0.09, 0.2, -0.26, 0.72, 0.13, 0.36, -0.5, 0.66, 0.14, 0.42, -0.76, 0.56, 0.05],
  [0.0, -0.64, 0.62, 0.13, 0.1, -0.76, 0.62, 0.13, 0.0, -0.98, 0.54, 0.12],
  [0.36, -0.74, 0.54, 0.14, 0.44, -0.94, 0.46, 0.13, 0.26, -1.06, 0.42, 0.08],
  [0.68, -0.66, 0.36, 0.13, 0.76, -0.9, 0.3, 0.13, 0.62, -1.04, 0.32, 0.07],
];

model('8e396595', 'MelonKeys', 'Odin', 'body face beard rim wing gem patch eye groove', { gem: 'face', wing: 'rim', eye: 'patch', groove: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.12, 0.22, 0.12), 0);
  if (dist() > 1.2) return dist() - 1;
  // Wings on both sides: feathers spreading back from an oval stone.
  if (ax > 0.5) {
    const p = y + 0.16, q = z - 0.56, a = atan2(q, p), r = hypot(p, q), s = 0.5, k = a - s * round(a / s);
    const o = ax - 0.97 + 0.09 * z;
    add(smax(max(rect(p - 0.42, q + 0.06, 0.7, 0.4, 0.24), abs(o) - 0.07), 0.1 - z, 0.04), 8);
    if (material() === 8 && dist() < 0.12 && r > 0.3 && p > 0) { const f = abs(r * sin(k)) - 0.02 - 0.17 * r; if (f < 0) { swell(0.05); paint(-1, 4); } }
    add(egg(o - 0.05, p, q, 0.13, 0.2, 0.22), 5);
    add(hypot(hypot(p, q) - 0.32, o - 0.07) - 0.075, 4);
  }
  if (n < -0.4) return dist();
  // Ridges over the crown, and the stone in the brow.
  if (v > 0.5) {
    add(tube(ax, v, n, [0.05, 0.54, 0.62, 0.09, 0.19, 0.74, 0.44, 0.09, 0.2, 0.92, 0.26, 0.09, 0.08, 1.02, 0.12, 0.07]), 3);
    add(tube(ax, v, n, [0.4, 0.7, 0.34, 0.07, 0.44, 0.96, 0.1, 0.08]), 0);
    add(egg(x, v - 0.8, n - 0.38, 0.13, 0.18, 0.13), 5);
  }
  if (n > 0) {
    add(smax(rect(x, v - 0.08, 0.74, 0.54, 0.3), n - 0.58 + 0.2 * x * x, 0.1), 1);
    if (melonNear(max(rect(x, v - 0.17, 0.72, 0.42), n - 0.95))) {
      // Cheeks in folds, the good eye squeezed small, the other under a smooth round patch.
      melt(egg(ax - 0.4, v - 0.0, n - 0.56, 0.2, 0.14, 0.14), 0.08, 1);
      add(egg(x - 0.35, v - 0.2, n - 0.58, 0.16, 0.08, 0.09), 7);
      if (material() === 1 && x > 0.2) sink(min(line(x, v, 0.26, 0.1, 0.56, 0.12, 0.012), line(x, v, 0.3, 0.02, 0.54, -0.04, 0.012)), 0.05, 1);
      add(egg((x + 0.38) * 0.96 + (v - 0.24) * 0.28, (v - 0.24) * 0.96 - (x + 0.38) * 0.28, n - 0.6, 0.2, 0.24, 0.14), 6);
      add(tube(x, v, n, [0.1, 0.28, 0.66, 0.07, 0.32, 0.37, 0.62, 0.11, 0.6, 0.35, 0.5, 0.06]), 2);
      add(tube(x, v, n, [-0.1, 0.32, 0.6, 0.05, -0.3, 0.5, 0.52, 0.07, -0.54, 0.46, 0.42, 0.05]), 2);
      // A long hooked nose.
      add(tube(x, v, n, [0, 0.36, 0.62, 0.12, 0, 0.14, 0.78, 0.15, 0, 0.0, 0.72, 0.15]), 1);
      melt(egg(ax - 0.17, v - 0.02, n - 0.66, 0.11, 0.1, 0.12), 0.05, 1);
      melt(limb(ax, v, n, 0.03, 0.32, 0.6, 0.12, 0.38, 0.58, 0.05, 0.04), 0.05, 1);
    }
    if (melonNear(max(v + 0.06, n - 0.86))) {
      add(egg(x, v + 0.74, n - 0.18, 0.9, 0.48, 0.38), 2);
      add(egg(x, v + 0.43, n - 0.62, 0.2, 0.13, 0.12), 1);
      if (material() === 1) sink(line(ax, v, 0, -0.38, 0.2, -0.46, 0.02), 0.06, 8);
      for (const p of ODINMELON_BEARD) if (melonNear(hypot(ax - p[4], v - p[5], n - p[6]) - 0.56)) add(tube(ax, v, n, p), 2);
    }
    if (material() === 2 && dist() < 0.05) swell(0.01 * sin(v < 0.15 ? (ax * 0.9 + 0.35 * v) * 36 : (v - 0.3 * ax) * 50));
    // The helmet's edge: down to a point between the eyes, out over the brows and down round the cheeks.
    if (ax > 0.5) add(smax(poly(ax, v, [0.66, 0.4, 1.0, 0.3, 1.0, -0.5, 0.6, -0.5, 0.68, -0.14, 0.62, 0.06, 0.72, 0.16]), abs(n - 0.2) - 0.18, 0.04), 0);
    if (melonNear(abs(n - 0.6 + 0.4 * ax * ax) - 0.13)) add(smax(odinmelonEdge(ax, v) - 0.115, abs(n - 0.6 + 0.4 * ax * ax) - 0.13, 0.06), 3);
    add(ball(x, v - 0.44, n - 0.73, 0.065), 6);
    add(ball(ax - 0.68, v - 0.5, n - 0.55, 0.06), 6);
  }
  return dist();
}, { step: 0.55, defaults: { groove: '#2a2220' } });

// --- MelonKeys: Silent Magician ---------------------------------------------------------------------------
// The quiet one under a big white hat: its brim dips over one eye and stands up in a horn at either side.
// Both fists hold a short staff across the chest.

const SILENT_BRIM = [-0.98, 0.42, -0.6, 0.38, -0.3, 0.34, -0.04, 0.14, 0.2, -0.04, 0.38, -0.08, 0.56, 0.06, 0.74, 0.34, 1.0, 0.56, 1.06, 0.8, 0.98, 1.0, 0.82, 1.18, 0.7, 0.96, 0.62, 0.7, -0.4, 0.7, -0.44, 0.94, -0.5, 1.16, -0.76, 1.06, -0.98, 0.8, -1.06, 0.56];
const SILENT_LOCKS = [
  [0.42, 0.2, 0.5, 0.14, 0.52, -0.1, 0.54, 0.15, 0.6, -0.42, 0.5, 0.04],
  [0.26, 0.1, 0.56, 0.08, 0.34, -0.16, 0.58, 0.1, 0.46, -0.44, 0.54, 0.03],
  [0.66, 0.3, 0.3, 0.16, 0.8, 0.0, 0.32, 0.16, 0.9, -0.24, 0.3, 0.05],
  [0.8, 0.44, 0.06, 0.16, 0.98, 0.16, 0.08, 0.14, 1.06, -0.04, 0.1, 0.04],
  [-0.62, 0.34, 0.36, 0.13, -0.72, 0.02, 0.4, 0.13, -0.68, -0.26, 0.42, 0.04],
  [-0.78, 0.4, 0.14, 0.15, -0.94, 0.1, 0.18, 0.14, -0.94, -0.16, 0.2, 0.05],
];

model('33f88d75', 'MelonKeys', 'Silent Magician', 'body face hat hair iris pupil white trim gem glove rod shade', { white: 'body', glove: 'body', rod: 'body', hat: 'body', shade: 'hair' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.0, 0.1, 0.2), 0);
  if (dist() > 1.2) return dist() - 1;
  add(max(egg(x, v - 0.12, n + 0.02, 0.94, 0.72, 0.6), 0.04 - z), 3);
  if (n > 0) {
    // Face, one big eye, hair in thick locks.
    add(smax(rect(x + 0.08, v + 0.04, 0.66, 0.52, 0.4), n - 0.58 + 0.22 * x * x, 0.14), 1);
    if (dist() < 0.12 && x < 0.2) {
      raise(disc(x + 0.32, v - 0.04, 0.22, 0.24), 0.02, 6);
      raise(disc(x + 0.32, v - 0.05, 0.18, 0.21), 0.03, 4);
      paint(max(disc(x + 0.3, v - 0.09, 0.1, 0.13), 0.3 - n), 5);
      raise(disc(x + 0.38, v - 0.17, 0.06, 0.06), 0.03, 6);
      raise(melonStroke(x, v, -0.6, 0.2, -0.56, 0.0, -0.5, -0.16, -0.42, -0.26, 0.04), 0.04, 11);
    }
    for (const p of SILENT_LOCKS) add(tube(x, v, n, p), 3);
    if (material() === 3 && dist() < 0.05) swell(0.012 * sin((x + 0.3 * v) * 44));
    if (v < -0.2) {
      // Collar with its dots, then the staff and the two gloves.
      add(tube(x, v, n, [-0.9, -0.24, 0.16, 0.1, -0.5, -0.46, 0.42, 0.11, 0.0, -0.54, 0.54, 0.11, 0.5, -0.48, 0.44, 0.11, 0.94, -0.26, 0.14, 0.1]), 7);
      if (material() === 7) paint(max(hypot(every(x + 0.02, 7, 0.16), v + 0.53 - 0.25 * x * x) - 0.034, 0.3 - n), 6);
      add(limb(x, v, n, 0.62, -0.5, 0.3, 0.92, -0.66, 0.2, 0.17, 0.2), 0);
      add(limb(x, v, n, -0.7, -0.56, 0.52, 0.92, -0.86, 0.5, 0.06, 0.06), 10);
      add(egg(x - 0.95, v + 0.87, n - 0.5, 0.1, 0.13, 0.12), 7);
      for (const [a, b, t, w] of [[-0.36, -0.68, -0.2, 0.105], [0.5, -0.8, -0.12, 0.12]]) {
        const p = (x - a) * 0.98 + (v - b) * t, q = (v - b) * 0.98 - (x - a) * t;
        add(egg(p, q, n - 0.42, 0.27, 0.2, 0.16), 9);
        add(limb(every(p, 4, w), q, n, 0, 0.1, 0.56, 0, -0.1, 0.52, 0.068, 0.066), 9);
        add(limb(p, q, n, -0.24, -0.1, 0.44, -0.12, 0.12, 0.6, 0.08, 0.06), 9);
      }
    }
    if (x < -0.4 && v < 0) {
      const r = hypot(x + 0.86, v + 0.46);
      add(max(smax(r - 0.26, abs(n - 0.46) - 0.1, 0.06), 0.13 - hypot(x + 0.94, v + 0.38)), 7);
      add(egg(x + 0.93, v + 0.36, n - 0.5, 0.13, 0.17, 0.13), 6);
      add(egg(x + 0.95, v + 0.34, n - 0.6, 0.07, 0.1, 0.06), 8);
    }
  }
  if (v > -0.25) {
    // The hat: a dome, a brim bent down in front, its edge rolled.
    add(egg(x - 0.02, v - 0.74, n - 0.2, 0.52, 0.34, 0.5), 2);
    const e = poly(x, v, SILENT_BRIM), t = n - 0.66 + 0.4 * x * x - 0.3 * max(v - 0.7, 0) + 0.12 * v;
    add(smax(e - 0.02, abs(t) - 0.07, 0.07) * 0.8, 2);
    add((hypot(e + 0.03, t - 0.05) - 0.085) * 0.8, 2);
    if (n > 0.2) {
      add(tube(x, v, n, [-0.26, 0.46, 0.68, 0.06, -0.04, 0.3, 0.76, 0.12, 0.18, 0.2, 0.78, 0.15, 0.38, 0.3, 0.74, 0.12, 0.56, 0.5, 0.62, 0.05]), 7);
      add(limb(x, v, n, 0.17, 0.52, 0.78, 0.13, 0.8, 0.84, 0.1, 0.03), 8);
      add(egg(x - 0.17, v - 0.38, n - 0.86, 0.19, 0.19, 0.12), 8);
      if (material() === 8) sink(abs(hypot(x - 0.17, v - 0.38) - 0.115) - 0.016, 0.04, 7);
      add(egg(x + 0.8, v - 0.42, n - 0.5, 0.13, 0.07, 0.1), 8);
    }
  }
  return max(dist(), -z);
}, { step: 0.62, defaults: { iris: '#d42848', pupil: '#1c3c98' } });

// --- MelonKeys: Spiky -------------------------------------------------------------------------------------
// A bulldog that is nearly all jaw, a bone clamped in its teeth, with a studded collar round the whole key.

const SPIKYDOG_MAW = [-0.74, 0.12, -0.5, 0.26, 0, 0.26, 0.5, 0.26, 0.74, 0.12, 0.56, -0.16, 0.0, -0.24, -0.56, -0.16];
const SPIKYDOG_STUDS = [[0.98, 0.56], [1.02, 0.0], [1.0, -0.62], [0.3, -1.08], [0.78, -1.02]];

model('7c2c36b5', 'MelonKeys', 'Spiky', 'body nose eye pupil tooth tusk maw bone collar stud', { tusk: 'eye', stud: 'eye', bone: 'nose', collar: 'bone', maw: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.86, 0.36, 1.06, 0.06, 0.24);
  add(b, 0);
  if (b > 1.2) return b - 1;
  // Collar and studs.
  const t = n + 0.02 + 0.26 * v;
  add(smax(b - 0.08, abs(t) - 0.12, 0.05), 8);
  if (b < 0.3 && abs(t) < 0.3) for (const [a, c] of SPIKYDOG_STUDS) add(ball(ax - a, v - c, t, 0.07), 9);
  // Ears.
  if (v > 0.5) {
    add(egg(ax - 0.76, v - 0.88, n - 0.12, 0.17, 0.23, 0.13), 0);
    carve(egg(ax - 0.75, v - 0.9, n - 0.28, 0.09, 0.14, 0.09), 0.04, 0);
  }
  if (n > -0.3) {
    melt(egg(x, v - 0.36, n - 0.04, 0.9, 0.62, 0.42), 0.06, 0);
    // The jaw: one smooth heavy slab with a rolled lip.
    melt(smax(egg(x, v + 0.52, n - 0.14, 1.04, 0.56, 0.52), v + 0.2 - 0.2 * x * x, 0.1), 0.04, 0);
  }
  if (n > 0 && melonNear(max(rect(x, v - 0.24, 1.14, 0.86), n - 0.94))) {
    // Upper lip hanging in two folds from the nose.
    melt(egg(ax - 0.34, v - 0.34, n - 0.36, 0.42, 0.2, 0.34), 0.06, 0);
    melt(limb(ax, v, n, 0.0, 0.6, 0.5, 0.0, 0.4, 0.66, 0.2, 0.16), 0.06, 0);
    if (v > 0.4) {
      // Angry eyes, brows pressed down on them, wrinkles between.
      add(egg(ax - 0.42, v - 0.62, n - 0.44, 0.15, 0.14, 0.13), 2);
      paint(max(disc(ax - 0.37, v - 0.61, 0.038, 0.065), 0.45 - n), 3);
      melt(limb(ax, v, n, 0.16, 0.7, 0.48, 0.6, 0.86, 0.3, 0.12, 0.12), 0.1, 0);
      melt(egg(ax - 0.17, v - 0.9, n - 0.26, 0.2, 0.15, 0.18), 0.08, 0);
    }
    carve(max(poly(x, v, SPIKYDOG_MAW), 0.26 - n), 0.04, 6);
    if (v < 0.4) {
      add(tube(ax, v, n, [0, -0.3, 0.6, 0.075, 0.4, -0.24, 0.54, 0.08, 0.7, -0.06, 0.4, 0.08, 0.84, 0.12, 0.26, 0.06]), 0);
      if (material() === 0 && dist() < 0.05 && v < -0.34) swell(0.006 * sin(v * 30 - 7 * x * x));
      // The bone sticks out at both corners.
      add(limb(ax, v, n, 0.6, 0.1, 0.44, 0.92, 0.12, 0.44, 0.1, 0.1), 7);
      add(ball(ax - 0.97, v - 0.23, n - 0.44, 0.145), 7);
      add(ball(ax - 0.98, v - 0.0, n - 0.46, 0.145), 7);
      // Teeth: fangs, a row of small ones above, taller ones below, and a tusk outside either corner.
      add(limb(ax, v, n, 0.52, 0.18, 0.6, 0.5, -0.07, 0.68, 0.135, 0.05), 4);
      add(limb(every(x, 4, 0.2), v, n, 0, 0.2, 0.6, 0, 0.09, 0.64, 0.075, 0.05), 4);
      add(limb(every(x, 5, 0.19), v, n, 0, -0.2, 0.58, 0, -0.06, 0.62, 0.08, 0.045), 4);
      add(limb(ax, v, n, 0.7, -0.22, 0.5, 0.8, 0.08, 0.56, 0.1, 0.04), 5);
    }
    // Nose: a cracked black wedge.
    add(smax(poly(ax, v, [0, 0.7, 0.16, 0.7, 0.28, 0.58, 0.12, 0.42, 0, 0.34]), abs(n - 0.74 + 0.5 * ax * ax) - 0.15, 0.1), 1);
    if (material() === 1 && dist() < 0.05) swell(0.03 * (noise(x * 11, v * 11, n * 11, 5) - 0.5));
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#e4dc14', pupil: '#1c1b20', tooth: '#eee8d8', nose: '#1f2028' } });

// --- MelonKeys: Tourguide ---------------------------------------------------------------------------------
// The small guide with fangs: a round face between long dip-dyed locks, hair up in two buns, a cap with a
// skull and crossbones pinned to it and a second skull on the shoulder strap.

const TOURGUIDE_LEFT = [
  [-0.4, 0.74, 0.34, 0.12, -0.72, 0.42, 0.36, 0.2, -0.78, 0.0, 0.4, 0.2, -0.66, -0.36, 0.44, 0.12, -0.5, -0.52, 0.46, 0.04],
  [-0.62, 0.3, 0.46, 0.12, -0.62, -0.08, 0.52, 0.12, -0.46, -0.36, 0.54, 0.09, -0.34, -0.54, 0.54, 0.03],
  [-0.92, 0.2, 0.2, 0.14, -0.96, -0.2, 0.24, 0.12, -0.84, -0.46, 0.3, 0.04],
];
const TOURGUIDE_RIGHT = [
  [0.44, 0.76, 0.32, 0.12, 0.7, 0.46, 0.36, 0.15, 0.76, 0.0, 0.38, 0.13, 0.74, -0.4, 0.36, 0.05],
  [0.8, 0.4, 0.16, 0.14, 0.9, -0.02, 0.18, 0.12, 0.88, -0.36, 0.2, 0.04],
];

model('f6aff71e', 'MelonKeys', 'Tourguide', 'body face hair bun hat skull hollow strap eye glint blush gold', { bun: 'hair', hat: 'body', strap: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.26, 0.98, 0.08, 0.2), 0);
  if (dist() > 1.2) return dist() - 1;
  add(max(egg(x, v - 0.24, n + 0.02, 0.9, 0.7, 0.5), -0.3 - v), 2);
  if (v > 0.3) {
    // Buns with loose ends, and the cap across the brow.
    const b = ball(ax - 0.84, v - 0.74, n - 0.16, 0.24);
    add(b, 3);
    if (material() === 3 && dist() < 0.05) swell(0.025 * sin((ax * 0.8 - v * 0.7) * 30));
    add(smax(egg(x, v - 0.52, n - 0.02, 0.78, 0.6, 0.62), 0.62 + 0.18 * x * x - v, 0.05), 4);
  }
  if (n > 0) {
    add(smax(rect(x - 0.03, v + 0.02, 0.68, 0.66, 0.56), n - 0.56 + 0.24 * x * x + 0.2 * v * v, 0.22), 1);
    if (dist() < 0.14) {
      const e = (x > 0 ? x - 0.29 : x + 0.27), o = x - 0.02;
      raise(disc(abs(o) - 0.42, v + 0.22, 0.12, 0.07), 0.012, 10, 0.01);
      raise(disc(e, v - 0.02, 0.15, 0.16), 0.03, 8);
      paint(max(disc(e - 0.03, v - 0.03, 0.085, 0.1), 0.2 - n), 6);
      raise(disc(e + 0.035, v - 0.06, 0.068, 0.068), 0.03, 9);
      // Heavy lids and brows that rise towards the temples.
      raise(melonStroke(abs(o), v, 0.12, 0.16, 0.24, 0.22, 0.38, 0.22, 0.5, 0.15, 0.035), 0.04, 2);
      raise(poly(abs(o), v, [0.08, 0.3, 0.12, 0.44, 0.34, 0.54, 0.54, 0.46, 0.34, 0.42]), 0.04, 2);
      // Mouth: two fangs over the tongue.
      const p = o - 0.0, q = v + 0.3;
      raise(poly(abs(p), q, [0, 0.05, 0.18, 0.1, 0.15, -0.06, 0.07, -0.14, 0, -0.15]), 0.015, 2);
      paint(max(abs(p) - 0.07, abs(q - 0.015) - 0.03, 0.3 - n), 6);
      raise(disc(p, q + 0.09, 0.09, 0.05), 0.03, 10);
      raise(poly(abs(p), q, [0.08, 0.075, 0.165, 0.09, 0.125, -0.03]), 0.035, 9, 0.02);
    }
    const bare = dist();
    if (x < 0) for (const p of TOURGUIDE_LEFT) add(tube(x, v, n, p), 2); else for (const p of TOURGUIDE_RIGHT) add(tube(x, v, n, p), 2);
    if (dist() < bare && dist() < 0.05) swell(0.008 * sin((x - 0.2 * v) * 44));
    if (v < -0.3) {
      // Strap with an open buckle, and the skull that holds it.
      add(tube(x, v, n, [-0.3, -0.66, 0.5, 0.07, 0.0, -0.74, 0.54, 0.08, 0.4, -0.72, 0.5, 0.08, 0.64, -0.48, 0.4, 0.07, 0.72, -0.34, 0.32, 0.05]), 7);
      add(smax(abs(rect(x - 0.14, v + 0.76, 0.22, 0.12, 0.04)) - 0.045, abs(n - 0.56) - 0.08, 0.04), 7);
      const p = x + 0.44, q = v + 0.76;
      add(egg(p, q - 0.02, n - 0.46, 0.25, 0.19, 0.17), 5);
      add(egg(p, q + 0.13, n - 0.48, 0.14, 0.1, 0.12), 5);
      add(egg(p, q + 0.04, n - 0.58, 0.13, 0.13, 0.08), 6);
      add(egg(abs(p) - 0.12, q - 0.03, n - 0.62, 0.065, 0.05, 0.05), 11);
    }
  }
  if (v > 0.5 && n > -0.1) {
    // Skull and crossbones on the cap.
    const p = x - 0.16, q = v - 0.9;
    for (const s of [-1, 1]) {
      const a = p * s;
      add(limb(a, q, n, -0.34, -0.12, 0.5, 0.36, 0.16, 0.42, 0.055, 0.055), 5);
      add(min(ball(a - 0.38, q - 0.23, n - 0.42, 0.075), ball(a - 0.43, q - 0.11, n - 0.4, 0.075)), 5);
    }
    add(min(ball(p + 0.4, q + 0.04, n - 0.48, 0.08), ball(p + 0.35, q + 0.17, n - 0.5, 0.08)), 5);
    add(egg(p, q - 0.03, n - 0.54, 0.25, 0.23, 0.2), 5);
    add(egg(p, q + 0.18, n - 0.58, 0.15, 0.11, 0.13), 5);
    paint(max(disc(abs(p) - 0.105, q + 0.03, 0.07, 0.065), 0.55 - n), 6);
    paint(max(disc(p, q + 0.13, 0.034, 0.04), 0.55 - n), 6);
    paint(max(abs(q + 0.22) - 0.018, abs(p) - 0.12, 0.55 - n), 6);
  }
  return dist();
}, { step: 0.62, defaults: { hollow: '#3a2226', glint: '#f4efe8', gold: '#e4c820', eye: '#d42426' } });

// --- PrimeCaps: H.R. Gigenstuff ---------------------------------------------------------------------------
// Bones and machinery: a smooth dome with two hollow eyes in it, a mouth set between knuckles below, then a
// small horned skull over ribs and pipes. Thick plaits run down both sides.

const GIGEN_ARM = [1.02, -0.12, 0.02, 0.12, 0.94, -0.34, 0.2, 0.13, 0.68, -0.4, 0.34, 0.11, 0.42, -0.34, 0.44, 0.09];
const GIGEN_HORN = [0.08, -0.4, 0.56, 0.08, 0.22, -0.32, 0.6, 0.1, 0.4, -0.4, 0.54, 0.1, 0.44, -0.6, 0.46, 0.05];

model('4f0be632', 'PrimeCaps', 'H.R. Gigenstuff', 'body dome eye lip tongue skull socket goo rib plait', { dome: 'body', eye: 'body', lip: 'body', tongue: 'lip', skull: 'body', goo: 'body', rib: 'body', plait: 'rib' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.1, 0.14, 0.16), 6);
  if (dist() > 1.2) return dist() - 1;
  // Plaits down the sides.
  if (ax > 0.6 && n < 0.35) {
    const p = y - 0.1, i = floor(z / 0.17), k = z / 0.17 - i - 0.5, w = every(p + (i & 1) * 0.12, 6, 0.24);
    add(max(egg(w * 0.86 + k * 0.05, k * 0.17 - w * 0.25, ax - 0.93 + 0.12 * z, 0.135, 0.095, 0.11) * 0.8, 0.02 - z, z - 0.86), 9);
  }
  if (n < -0.5) return dist();
  // The dome, held in a bony frame.
  if (v > -0.1) {
    add(smax(abs(disc(x, v - 0.56, 0.84, 0.58)) - 0.06, abs(n - 0.12) - 0.16, 0.08), 0);
    add(smax(rect(x, v - 0.56, 0.82, 0.56, 0.46), abs(n - 0.1) - 0.5 + 0.3 * x * x + 0.4 * (v - 0.56) ** 2, 0.14), 1);
    if (n > 0.2) {
      carve(egg(ax - 0.3, v - 0.38, n - 0.62, 0.19, 0.12, 0.14), 0.05, 6);
      add(egg(ax - 0.31, v - 0.37, n - 0.48, 0.13, 0.08, 0.07), 2);
      melt(limb(x, v, n, 0, 0.46, 0.5, 0, 0.24, 0.52, 0.05, 0.07), 0.06, 1);
    }
  }
  if (n > 0) {
    if (v > -0.6 && v < 0.3) {
      // The middle band: mouth, knuckles, arms.
      add(egg(x, v + 0.1, n - 0.22, 0.84, 0.26, 0.28), 0);
      const m = disc(x, v + 0.09, 0.27, 0.14);
      add(hypot(m, n - 0.56) - 0.08, 3);
      add(max(m, abs(n - 0.46) - 0.08), 6);
      add(egg(x - 0.02, v + 0.15, n - 0.58, 0.2, 0.07, 0.1), 4);
      add(limb(every(x, 4, 0.1), v, n, 0, 0.02, 0.57, 0, -0.03, 0.6, 0.042, 0.035), 5);
      add(egg(ax - 0.56, v - 0.0, n - 0.46, 0.13, 0.18, 0.13), 0);
      add(egg(ax - 0.46, v + 0.14, n - 0.52, 0.09, 0.14, 0.1), 5);
      add(limb(ax, v, n, 0.62, 0.1, 0.44, 0.74, -0.14, 0.4, 0.08, 0.1), 0);
      add(tube(ax, v, n, GIGEN_ARM), 0);
      if (material() === 0 && n > 0.1) paint(min(ball(ax - 0.92, v + 0.3, n - 0.3, 0.17), ball(ax - 0.5, v + 0.38, n - 0.5, 0.13), ball(x + 0.62, v - 0.1, n - 0.5, 0.17)), 7);
    }
    if (v < -0.2) {
      // Pipes stacked like ribs, falling towards the middle, with a pump at either corner.
      for (let i = 0; i < 4; i++) add(limb(ax, v, n, 0.98, -0.54 - i * 0.145, 0.16 + i * 0.03, 0.06, -0.62 - i * 0.15, 0.42, 0.075, 0.07), 8);
      if (material() === 8) paint(max(abs(ax - 0.52 + 0.3 * (v + 0.8)) - 0.07, sin(v * 21) * 0.1 - 0.05), 7);
      add(limb(x, v, n, 0, -0.7, 0.5, 0, -1.08, 0.42, 0.07, 0.06), 0);
      if (x < 0) {
        const p = (x + 0.66) * 0.95 + (v + 0.52) * 0.3, q = (v + 0.52) * 0.95 - (x + 0.66) * 0.3;
        add(box(p, q, n - 0.36, 0.28, 0.105, 0.14, 0.06), 0);
        carve(max(rect(p, q, 0.17, 0.045, 0.04), 0.42 - n), 0.02, 6);
        add(hypot(every(p, 5, 0.075), n - 0.46) - 0.022 + max(0, abs(q) - 0.04), 5);
      }
      // The skull, two hooked horns closing over it.
      add(tube(ax, v, n, GIGEN_HORN), 0);
      if (ball(x, v + 0.62, n - 0.5, 0.4) < 0.2) {
        const p = x, q = v + 0.6;
        add(egg(p, q, n - 0.52, 0.28, 0.23, 0.19), 5);
        add(box(p, q + 0.21, n - 0.54, 0.15, 0.1, 0.13, 0.05), 5);
        carve(egg(abs(p) - 0.12, q + 0.02, n - 0.7, 0.085, 0.08, 0.12), 0.02, 6);
        carve(egg(p, q + 0.13, n - 0.7, 0.036, 0.05, 0.08), 0.02, 6);
        carve(max(abs(q + 0.23) - 0.016, abs(p) - 0.11, 0.58 - n), 0.02, 6);
      }
    }
  }
  return dist();
}, { step: 0.62, defaults: { socket: '#191719' } });

// --- PrimeCaps: Al Bumen x XenoLurv -----------------------------------------------------------------------
// Two of the maker's sculpts in one: Al Bumen's face looks out from under the Xenolurv's glass dome, above the
// two heavy pads, the ribbed grin with a knob in it and the folded arms.

model('f0928b82', 'PrimeCaps', 'Al Bumen x XenoLurv', 'body visor eye knob dark rib strap', { visor: 'body', eye: 'visor', knob: 'body', dark: 'body', rib: 'body', strap: 'dark' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.02, 0.18, 0.3), 4);
  if (z < 0.6 && dist() < 0.06) swell(0.02 * sin(z * 26 + 2 * ax));
  if (n > -0.9) {
    // The frame round the glass, and a ribbed hose down either edge.
    melt(smax(rect(x, v - 0.36, 0.88, 0.64, 0.36), abs(n + 0.06) - 0.33, 0.14), 0.05, 0);
    add(tube(ax, v, n, [0.7, 0.86, -0.02, 0.1, 0.86, 0.44, 0.12, 0.115, 0.92, -0.04, 0.08, 0.11, 0.92, -0.4, -0.04, 0.1]), 5);
    if (material() === 5 && dist() < 0.05) swell(0.022 * sin(v * 40));
    // The face fills the dome, its features only just raised.
    add(max(smax(rect(x, v - 0.42, 0.78, 0.52, 0.42), (n - 0.52 + 0.26 * x * x + 0.5 * (v - 0.42) ** 2) * 0.8, 0.16), -0.1 - n), 1);
    if (n > 0.2 && material() === 1 && dist() < 0.15) {
      melt(limb(x, v, n, 0, 0.56, 0.43, 0, 0.16, 0.5, 0.07, 0.1), 0.08, 1);
      melt(limb(ax, v, n, 0.12, 0.62, 0.44, 0.5, 0.6, 0.36, 0.06, 0.05), 0.07, 1);
      add(egg(ax - 0.31, v - 0.42, n - 0.475, 0.17, 0.09, 0.05), 2);
    }
    if (n > -0.3) {
      // Heavy pads under the glass, each with a strap over it, a ribbed grin and the knob it holds.
      const p = (ax - 0.46) * 0.95 + (v + 0.18) * 0.31, q = (v + 0.18) * 0.95 - (ax - 0.46) * 0.31;
      add(egg(x, v + 0.78, n - 0.04, 0.84, 0.36, 0.3), 4);
      add(egg(x, v + 0.36, n - 0.12, 0.74, 0.26, 0.26), 5);
      if (material() === 5 && dist() < 0.05 && ax < 0.7) swell(0.025 * sin(atan2(v + 0.36, x * 0.6) * 22));
      add(tube(ax, v, n, [0, -0.56, 0.34, 0.075, 0.4, -0.5, 0.3, 0.075, 0.76, -0.3, 0.14, 0.09]), 0);
      add(egg(p, q, n - 0.38, 0.38, 0.2, 0.19), 0);
      if (material() === 0 && n > 0.2) paint(max(abs(ax - 0.52 - 0.5 * (v + 0.17)) - 0.045, abs(v + 0.2) - 0.24), 6);
      if (dist() < 0.4 && ax < 0.5) { add(hypot(hypot(x, v + 0.36) - 0.3, n - 0.38) - 0.07, 5); if (material() === 5 && dist() < 0.05) swell(0.02 * sin(atan2(v + 0.36, x) * 18)); }
      add(ball(x, v + 0.34, n - 0.48, 0.235), 3);
      // Arms folded along the bottom, long fingers meeting in the middle.
      add(tube(ax, v, n, [0.94, -0.4, 0.0, 0.13, 0.9, -0.74, 0.1, 0.13, 0.56, -0.8, 0.32, 0.12]), 0);
      for (const [b, c] of [[-0.7, 0.4], [-0.83, 0.4], [-0.95, 0.34]]) add(tube(ax, v, n, [0.6, -0.8, 0.3, 0.075, 0.34, b, c, 0.062, 0.07, b - 0.05, c + 0.0, 0.05]), 0);
    }
  }
  return dist();
}, { step: 0.68, defaults: { dark: '#1d1b1e' } });

// --- PrimeCaps: Keylameet --------------------------------------------------------------------------------
// A black dragon with its head bowed: a gem of an eye in the middle of the brow, a long snout running down the front of the
// key, gnarled horns swept back in pairs and a neck in thick folds.

const KEYLAMEET_HORNS = [
  [0.2, 0.5, 0.5, 0.25, 0.34, 0.94, 0.6, 0.21, 0.42, 1.22, 0.62, 0.16, 0.36, 1.48, 0.56, 0.06],
  [0.44, 0.2, 0.46, 0.2, 0.76, 0.48, 0.5, 0.18, 0.96, 0.7, 0.5, 0.13, 1.08, 0.84, 0.48, 0.045],
  [0.46, -0.14, 0.34, 0.2, 0.78, -0.08, 0.36, 0.17, 0.98, 0.02, 0.38, 0.11, 1.14, 0.14, 0.38, 0.045],
];
const KEYLAMEET_REACH = [[0.3, 1.0, 0.56, 0.76], [0.76, 0.52, 0.47, 0.62], [0.8, 0, 0.36, 0.6]];
const KEYLAMEET_GRAIN = [[0.16, 0.99], [0.77, 0.64], [0.94, 0.34]];

model('a261d187', 'PrimeCaps', 'Keylameet', 'body horn neck eye', { horn: 'body', neck: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.9, 0.05, 0, 0.3), 2);
  // The neck: folds that run round the sides.
  const f = wedge(x, y, z, 0.66, 0.2, 1.3, 0.26, 0.16);
  melt(f - (z > 0.2 && f < 0.2 ? 0.05 * cos((z + 0.1 * ax + 0.05 * noise(x * 4, y * 4, z * 4, 3)) * 30) : 0), 0.05, 2);
  if (dist() > 1.1) return dist() - 0.9;
  // Skull and snout.
  melt(egg(x, v - 0.32, n - 0.32, 0.54, 0.48, 0.46), 0.06, 0);
  melt(limb(x, v, n, 0, 0.1, 0.5, 0, -0.7, 0.42, 0.4, 0.23), 0.08, 0);
  if (n > 0) {
    melt(limb(ax, v, n, 0.08, 0.02, 0.88, 0.5, 0.4, 0.66, 0.1, 0.11), 0.05, 0);
    melt(limb(ax, v, n, 0.1, 0.6, 0.78, 0.4, 0.44, 0.7, 0.09, 0.1), 0.05, 0);
    melt(limb(x, v, n, 0, 0.0, 0.88, 0, -0.66, 0.64, 0.08, 0.075), 0.06, 0);
    melt(limb(ax, v, n, 0.42, -0.04, 0.56, 0.2, -0.7, 0.46, 0.1, 0.09), 0.05, 0);
    carve(limb(ax, v, n, 0.27, -0.06, 0.78, 0.16, -0.5, 0.68, 0.04, 0.03), 0.06, 0);
    carve(egg(ax - 0.1, v + 0.78, n - 0.62, 0.05, 0.05, 0.08), 0.03, 2);
  }
  if (v > -0.45) for (let i = 0; i < 3; i++) {
    const [p, q, r, R] = KEYLAMEET_REACH[i];
    if (ball(ax - p, v - q, n - r, R) > dist() + 0.05) continue;
    const d = tube(ax, v, n, KEYLAMEET_HORNS[i]);
    if (d < dist() + 0.08) { const [a, b] = KEYLAMEET_GRAIN[i]; melt(d + (d < 0.06 ? 0.014 * sin((ax * b - v * a) * 46 + 5 * noise(ax * 3, v * 3, n * 3, i)) : 0), 0.05, 1); }
  }
  if (dist() < 0.05 && material() === 0) swell(0.014 * sin((ax * 0.9 - v * 0.3) * 44 + 6 * noise(ax * 3, v * 3, n * 3, 5)));
  if (n > 0.3) {
    add(egg(x, v - 0.31, n - 0.8, 0.21, 0.17, 0.13), 3);
    add(egg(ax - 0.4, v - 0.08, n - 0.72, 0.1, 0.06, 0.06), 3);
  }
  return max(dist(), -z);
}, { step: 0.66 });

// --- PrimeCaps: MahJaw --------------------------------------------------------------------------------------
// A wide open mouth cast into a see-through key: thick lips, teeth along three sides, and a red toadstool button growing on
// the tongue.

const mahjawT = 0.3, mahjawC = cos(mahjawT), mahjawS = sin(mahjawT);
const MAHJAW_LIP = [-0.74, 0.24, -0.72, 0.5, -0.54, 0.7, -0.3, 0.76, -0.04, 0.68, 0.22, 0.78, 0.5, 0.78, 0.74, 0.6, 0.8, 0.3, 0.72, 0.0, 0.68, -0.46, 0.46, -0.8, 0.14, -0.92, -0.2, -0.92, -0.52, -0.78, -0.68, -0.48, -0.66, -0.06];
const MAHJAW_IN = [-0.55, 0.24, -0.5, 0.42, -0.24, 0.52, 0.04, 0.54, 0.36, 0.5, 0.58, 0.38, 0.58, 0.0, 0.53, -0.4, 0.36, -0.68, 0.1, -0.78, -0.16, -0.78, -0.4, -0.66, -0.54, -0.42, -0.55, -0.06];
const MAHJAW_TOP = [[-0.45, 0.36, 0.055], [-0.33, 0.42, 0.06], [-0.19, 0.455, 0.07], [-0.03, 0.47, 0.08], [0.14, 0.455, 0.08], [0.29, 0.42, 0.065], [0.41, 0.37, 0.055], [0.51, 0.3, 0.05]];
const MAHJAW_SPECKS = [[-0.03, 0.22, 0.034], [0.1, 0.13, 0.036], [-0.13, 0.1, 0.03], [0.0, 0.06, 0.036], [0.18, 0.0, 0.032], [-0.17, -0.05, 0.034], [0.05, -0.08, 0.038], [-0.08, -0.17, 0.032], [0.13, -0.18, 0.03]];
const MAHJAW_SIDE = [[-0.5, 0.18], [-0.51, 0.06], [-0.52, -0.06], [-0.52, -0.18], [-0.5, -0.3], [0.53, 0.12], [0.53, 0.0], [0.51, -0.12], [0.49, -0.24], [0.46, -0.36]];

model('7a880acb', 'PrimeCaps', 'MahJaw', 'body lip gum tongue tooth bud speck', { gum: 'lip', tongue: 'gum' }, (x, y, z) => {
  const Z = z - 0.8, v = y * mahjawC + Z * mahjawS, n = Z * mahjawC - y * mahjawS;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.05, 0, 1.24), n - 0.1, 0.05), 0);
  if (n < -0.35 || dist() > 0.5) return dist();
  const lip = poly(x, v, MAHJAW_LIP) - 0.02, hole = poly(x, v, MAHJAW_IN) - 0.02;
  // Lips, rounded over, and the hollow between them.
  if (lip < 0.2) add(smax(lip, n - 0.17 + 0.6 * max(0, lip + 0.09) ** 2, 0.08), 1);
  if (hole < 0.1) {
    carve(max(hole, -0.06 - n), 0.05, 2);
    if (hole < 0.05) {
      const w = 0.02 * noise(x * 9, v * 9, 1, 4);
      add(max(smax(egg(x, v + 0.14, n + 0.1, 0.5, 0.68, 0.24 + w) + 0.025 * max(0, 1 - abs(x - 0.02) / 0.04), v - 0.36, 0.06), hole), 3);
      for (const [a, b, r] of MAHJAW_TOP) if (abs(x - a) < 0.2 && v > 0.1) add(box(x - a, v - b, n - 0.02, r, 0.095, 0.11, 0.03), 4);
      if (v < 0.35) for (const [a, b] of MAHJAW_SIDE) if (abs(x - a) < 0.2) add(box(x - a, v - b, n + 0.01, 0.055, 0.052, 0.09, 0.025), 4);
    }
  }
  const b = egg(x + 0.21, v + 0.38, n - 0.16, 0.26, 0.31, 0.19);
  add(b, 5);
  if (material() === 5) for (const [p, q, r] of MAHJAW_SPECKS) paint(disc((x + 0.21 - p) * 0.8 + (v + 0.38 - q) * 0.6, (v + 0.38 - q) * 0.8 - (x + 0.21 - p) * 0.6, r * 1.4, r), 6);
  return dist();
}, { step: 0.7 });

// --- PrimeCaps: Shellby -------------------------------------------------------------------------------------
// A crab squatting on a rock: a broad shell pulled down over its back, eyes like two bulbs, a big claw and a small one folded
// in front with a starfish held between them, and barnacles on everything.

const SHELLBY_LUMPS = [[-0.86, -0.97, 0.34], [-0.42, -0.98, 0.26], [0.02, -0.97, 0.32], [0.8, -0.97, 0.36], [-0.98, -0.42, 0.98], [0.42, 0.42, 1.4], [0.72, 0.5, 1.22], [-0.44, 0.5, 1.36]];
const SHELLBY_STAR = [[0, 1], [0.95, 0.31], [0.59, -0.81], [-0.59, -0.81], [-0.95, 0.31]];

model('a55d4268', 'PrimeCaps', 'Shellby', 'body shell skin eye claw star barnacle mouth', { shell: 'body', skin: 'shell', claw: 'shell', mouth: 'claw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.88, 0.05, 0, 0.72), 0);
  if (dist() < 0.05) swell(-0.05 * max(0, 0.42 - noise(x * 9, y * 9, z * 9, 2)));
  if (dist() > 1.2) return dist() - 1.0;
  // Shell: wide in front with a corner at each side, falling away to the back.
  const fall = smooth(0.0, 1.0, y), plan = smax(hypot(x, y + 0.28) - 1.22, hypot(x, y - 1.88) - 2.2, 0.06);
  const s = smax(smax(plan * 0.9, (z - 1.52 + 0.26 * x * x + 0.42 * fall) * 0.85, 0.2), 1.02 - z - 0.36 * fall, 0.06);
  add(s + (s < 0.05 ? 0.02 * noise(x * 7, y * 7, z * 7, 5) : 0), 1);
  // Body under it, and the legs folded down the sides.
  melt(egg(x, y + 0.02, z - 0.86, 0.72, 0.72, 0.42), 0.04, 2);
  if (ax > 0.5 && y > -0.6) {
    const q = every(y - 0.12, 3, 0.34);
    add(limb(ax, q, z, 0.72, 0.1, 0.94, 1.03, 0.0, 0.78, 0.15, 0.13), 4);
    add(limb(ax, q, z, 1.03, 0.0, 0.78, 0.99, -0.12, 0.26, 0.125, 0.05), 4);
  }
  if (n > 0 && v > -0.4) {
    // Face, with a small crumpled mouth.
    add(egg(x, v - 0.16, n - 0.52, 0.52, 0.4, 0.42), 2);
    melt(limb(ax, v, n, 0.24, 0.3, 0.7, 0.45, 0.44, 0.76, 0.24, 0.25), 0.1, 2);
    melt(egg(x - 0.02, v - 0.1, n - 0.88, 0.2, 0.06, 0.08), 0.06, 2);
    carve(tube(x, v, n, [-0.18, 0.05, 0.93, 0.03, -0.06, 0.08, 0.98, 0.04, 0.08, 0.06, 0.97, 0.04, 0.2, 0.08, 0.91, 0.03]), 0.03, 7);
    melt(ball(ax - 0.5, v - 0.54, n - 0.8, 0.31), 0.05, 2);
    add(egg(ax - 0.51, v - 0.56, n - 1.04, 0.185, 0.16, 0.11), 3);
  }
  if (n > 0 && v < 0.4) {
    // Claws.
    melt(limb(x, v, n, -0.98, -0.02, 0.3, -0.84, -0.36, 0.5, 0.22, 0.24), 0.03, 4);
    add(smax(egg(x + 0.5, v + 0.42, n - 0.56, 0.58, 0.37, 0.36), (abs(x + 0.5) * 0.6 + abs(v + 0.42) * 0.8) - 0.37, 0.1), 4);
    add(limb(x, v, n, 1.0, 0.02, 0.3, 0.84, -0.34, 0.52, 0.18, 0.2), 4);
    melt(smax(egg(x - 0.44, v + 0.51, n - 0.6, 0.44, 0.23, 0.28), (abs(x - 0.44) * 0.5 + abs(v + 0.51) * 0.87) - 0.24, 0.1), 0.04, 4);
    if (dist() < 0.1 && material() === 4) {
      carve(limb(x, v, n, 0.06, -0.4, 0.8, -0.34, -0.36, 0.94, 0.07, 0.03), 0.04, 4);
      carve(limb(x, v, n, -0.8, -0.1, 0.7, -0.62, -0.5, 0.94, 0.03, 0.02), 0.06, 4);
      carve(limb(x, v, n, 0.1, -0.57, 0.86, 0.36, -0.43, 0.92, 0.035, 0.02), 0.03, 4);
    }
    // The starfish stands on the small claw.
    const a = x - 0.24, b = v + 0.22, h = n - 0.92;
    if (ball(a, b, h, 0.4) < dist()) for (const [p, q] of SHELLBY_STAR) add(limb(a, b, h, 0, 0, 0, p * 0.2, q * 0.22, -0.04, 0.09, 0.05), 5);
  }
  for (const [a, b, c] of SHELLBY_LUMPS) {
    const r = hypot(x - a, y - b, z - c);
    if (r < 0.25) { add(r - 0.115 + 0.07 * (noise(x * 15, y * 15, z * 15, 6) - 0.4), 6); }
  }
  return max(dist(), -z);
}, { step: 0.62, defaults: { eye: '#141216', barnacle: '#e8e8ec' } });

// --- PrimeCaps: Triton --------------------------------------------------------------------------------------
// A helmet made for deep water: a heavy round jaw, a sloping window in three panes behind a thick frame and a square block
// for a crest.

const TRITON_MAIN = [-0.4, 0.56, 0.26, 0.54, 0.46, -0.12, 0.26, -0.23, -0.4, -0.26];
const TRITON_SIDE = [0.4, 0.46, 0.94, 0.04, 0.63, -0.13];

model('15b09e7b', 'PrimeCaps', 'Triton', 'body glass frame', { frame: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.44, 0, 1.28), n - 0.28, 0.24), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Jaw and the bulge of the window above it.
  melt(egg(x, y + 0.04, z - 0.46, 1.08, 1.06, 0.6), 0.16, 0);
  const pane = min(poly(ax, v, TRITON_MAIN), poly(ax, v, TRITON_SIDE));
  if (n > -0.2) {
    melt(smax(egg(x, v - 0.14, n - 0.12, 1.04, 0.72, 0.52), -0.36 - v, 0.06), 0.03, 0);
    if (dist() < 0.3) {
      raise(pane - 0.1, 0.07, 2, 0.06);
      if (pane < 0.05) sink(pane, 0.05, 1, 0.02);
    }
  }
  // A lip runs from the frame round to the back.
  if (ax > 0.7 && dist() < 0.1) swell(0.03 * smooth(0.06, 0, abs(z - 0.62 - 0.1 * y)) * smooth(0.7, 0.85, ax));
  // The crest.
  const a = y - 0.54, b = z - 1.4, p = a * 0.99 + b * 0.14, q = b * 0.99 - a * 0.14;
  add(box(x, p, q + 0.12 * x * x, 0.6, 0.36, 0.26, 0.1), 0);
  melt(box(x, y - 0.6, z - 1.1, 0.52, 0.34, 0.24, 0.08), 0.05, 0);
  return max(dist(), -z);
}, { step: 0.7 });

// --- PrimeCaps: Xenoskull ----------------------------------------------------------------------------------
// The upper half of a skull sinking into a block of raw flesh, with sagging folds below it, a boil in the middle of them and
// a ribbed windpipe down one side.

const XENOSKULL_PLATE = [-0.3, 0.96, 0.3, 0.96, 0.62, 0.86, 0.82, 0.6, 0.86, 0.34, 0.72, 0.12, 0.42, 0.06, 0.36, -0.02, -0.36, -0.02, -0.42, 0.06, -0.72, 0.12, -0.86, 0.34, -0.82, 0.6, -0.62, 0.86];
const XENOSKULL_PIPE = [0.72, 0.98, 0.22, 0.13, 0.95, 0.7, 0.24, 0.14, 0.98, 0.36, 0.3, 0.14, 0.86, 0.06, 0.4, 0.13];
const XENOSKULL_FOLDS = [[0.42, 0.42, 0.09], [0.66, 0.3, 0.08]];

model('f202648c', 'PrimeCaps', 'Xenoskull', 'body bone socket boil shade', { boil: 'body', socket: 'body', shade: 'bone' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.14, 0.3, 0.2), 0);
  if (dist() > 0.7) return dist() - 0.4;
  const w = dist() < 0.2 ? noise(x * 3, v * 3, n * 3, 4) : 0.5;
  if (dist() < 0.2) swell(0.16 * (w - 0.5));
  if (dist() < 0.5) {
    // Flesh in lumps, with flaps that hang to the corners of the key.
    melt(limb(ax, y, z, 0.7, -0.76, 0.6, 0.98, -0.98, 0.08, 0.2, 0.1), 0.16, 0);
    if (ax > 0.7) melt(tube(ax, y, z, [0.8, 0.5, 0.9, 0.14, 0.98, 0.1, 0.55, 0.12, 0.98, -0.4, 0.2, 0.1]), 0.12, 0);
  }
  if (n > -0.1) {
    // Folds that sag round the boil.
    if (dist() < 0.15) for (const [r, k, h] of XENOSKULL_FOLDS) {
      const p = (v + 0.2 + r - k * x * x + 0.14 * (w - 0.5)) / 0.15;
      if (abs(p) < 1) swell(h * (1 - p * p) * smooth(1.05, 0.7, ax));
    }
    add(tube(x, v, n, XENOSKULL_PIPE) - 0.022 * cos(v * 58), 0);
    melt(egg(x - 0.72, v + 0.02, n - 0.42, 0.24, 0.18, 0.2), 0.08, 0);
    // The skull.
    const f = poly(x, v, XENOSKULL_PLATE) - 0.015;
    if (f < 0.3) {
      const top = 0.62 - 0.3 * x * x - 0.24 * max(0, v - 0.5);
      add(smax(f, n - top, 0.16), 1);
      const u = ax - 0.41, q = v - 0.4;
      melt(limb(ax, v, n, 0, 0.62, 0.58, 0.62, 0.52, 0.48, 0.07, 0.07), 0.12, 1);
      melt(limb(ax, v, n, 0.24, 0.16, 0.56, 0.7, 0.2, 0.42, 0.06, 0.07), 0.08, 1);
      carve(egg(u * 0.97 - q * 0.24, q * 0.97 + u * 0.24, n - 0.62, 0.275, 0.2, 0.3), 0.03, 4);
      add(egg(ax - 0.47, v - 0.31, n - 0.35, 0.18, 0.1, 0.07), 2);
      carve(egg(ax - 0.055, v - 0.24, n - 0.64, 0.05, 0.075, 0.12), 0.03, 1);
      if (v < 0.2 && ax < 0.42) {
        add(smax(rect(every(x, 5, 0.142), v - 0.03 - 0.12 * x * x, 0.068, 0.115, 0.045), n - 0.67 + 0.35 * x * x, 0.05), 1);
        carve(max(abs(v - 0.13 - 0.1 * x * x) - 0.012, ax - 0.36, 0.5 - n), 0.02, 1);
      }
    }
    add(ball(x + 0.05, v + 0.36, n - 0.46, 0.235), 3);
  }
  return max(dist(), -z);
}, { step: 0.4 });

// --- PrimeCaps: SA R3 --------------------------------------------------------------------------------------
// A tall key with clear resin on top and something good to eat sunk into it: a coffee bean, a pancake, an egg fried in a slice
// of toast, a gingerbread man, or a fried egg with tomato and lemon.

const sar3Key = (x, y, z, two = false) => {
  const q = clamp(z / 1.24), t = q - 0.42 * q * (1 - q), w = 1 - 0.36 * t, r = 0.08 + 0.06 * q;
  const a = abs(x) - w + r, b = abs(y - 0.02 * t) - w + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.92;
  const roof = z - 1.18 - 0.09 * min(1, (x * x + y * y) * 1.4);
  begin();
  add(smax(smax(side, roof * 0.96, 0.06), -z, 0.04), 0);
  if (two && z < 0.4 + 0.03 * sin(x * 3 + y * 2)) { paint(-1, 1); swell(0.02); }
  paint(max(rect(x, y - 0.02, 0.6, 0.6, 0.1), 1.05 - z), 2);
};
const SAR3_SYRUP = [-0.7, -0.33, -0.61, 0.0, -0.34, 0.3, -0.22, 0.16, -0.14, 0.24, -0.3, 0.52, -0.1, 0.66, 0.1, 0.55, 0.43, 0.6, 0.52, 0.44, 0.34, 0.05, 0.3, -0.16, 0.06, -0.3, -0.1, -0.11, -0.3, -0.2, -0.46, -0.3];
const SAR3_TOAST = [-0.56, -0.56, 0.56, -0.56, 0.56, 0.3, 0.5, 0.34, 0.58, 0.44, 0.52, 0.6, 0.2, 0.64, -0.2, 0.64, -0.52, 0.6, -0.58, 0.44, -0.5, 0.34, -0.56, 0.3];
const SAR3_HEART = [0.42, 0, 0.16, 0.14, 0.0, 0.27, -0.2, 0.25, -0.26, 0.1, -0.18, 0, -0.26, -0.1, -0.2, -0.25, 0.0, -0.27, 0.16, -0.14];
const SAR3_LEGS = [-0.25, 0.0, 0.27, 0.0, 0.3, -0.2, 0.46, -0.36, 0.44, -0.58, 0.24, -0.62, 0.05, -0.4, -0.04, -0.4, -0.2, -0.62, -0.42, -0.6, -0.46, -0.38, -0.27, -0.2];

const sar3Bean = (x, y, z) => {
  sar3Key(x, y, z, true);
  if (z > 0.95) {
    const d = disc(x, y - 0.02, 0.31, 0.39);
    if (d < 0.1) {
      add(egg(x, y - 0.02, z - 1.13, 0.33, 0.41, 0.2), 3);
      if (material() === 3) { const c = abs(x - 0.05 * sin(y * 8)); swell(-0.05 * smooth(0.07, 0, c)); paint(c - 0.035, 4); }
    }
  }
  return dist();
};
const sar3Pancake = (x, y, z) => {
  sar3Key(x, y, z);
  if (z > 0.8) {
    const d = disc(x, y + 0.02, 0.66, 0.66) + 0.05 * (noise(x * 3, y * 3, 1, 6) - 0.5);
    if (d < 0.1) {
      add(smax(d, abs(z - 1.1) - 0.17, 0.12), 3);
      if (material() === 3) {
        const a = (x + y) * 0.707, b = (y - x) * 0.707;
        const s = poly(a, b, SAR3_SYRUP) + 0.06 * (noise(x * 9, y * 9, 1, 3) - 0.5);
        if (z > 1.18) { paint(min(s, disc(a + 0.42, b + 0.46, 0.1, 0.07)), 4); }
      }
      add(box((x + 0.07) * 0.9 + (y + 0.05) * 0.44, (y + 0.05) * 0.9 - (x + 0.07) * 0.44, z - 1.27, 0.075, 0.105, 0.05, 0.02), 5);
    }
  }
  return dist();
};
const sar3Toast = (x, y, z) => {
  sar3Key(x, y, z);
  if (z > 0.8) {
    const d = poly(x, y, SAR3_TOAST) - 0.03;
    if (d < 0.1) {
      add(smax(d, abs(z - 1.12) - 0.17, 0.05), 3);
      if (material() === 3) {
        paint(d + 0.07, 4);
        if (z > 1.2) {
          const a = (x + y) * 0.707, b = (y - x) * 0.707, h = poly(a, b, SAR3_HEART) - 0.02;
          if (h < 0.05) { swell(-0.02 * smooth(0.02, -0.02, h)); paint(h, 5); }
        }
      }
      add(egg(x + 0.03, y + 0.03, z - 1.27, 0.14, 0.14, 0.06), 6);
    }
  }
  return dist();
};
const sar3Man = (x, y, z) => {
  sar3Key(x, y, z);
  if (z > 0.7) {
    const p = (x * 0.99 - y * 0.12 + 0.05) * 0.92, q = y * 0.99 + x * 0.12 - 0.02;
    const legs = poly(p, q, SAR3_LEGS) - 0.02;
    const d = min(disc(p, q - 0.53, 0.235, 0.25), rect(p, q - 0.08, 0.25, 0.24, 0.04), line(p, q, -0.5, 0.24, 0, 0.2, 0.115), line(p, q, 0.5, 0.32, 0, 0.2, 0.115), legs);
    if (d < 0.1) {
      raise(d, 0.035, 3, 0.04);
      if (material() === 3) {
        paint(max(min(legs, rect(p, q - 0.0, 0.25, 0.07)), -0.45 - q, abs(p) - 0.36), 4);
        paint(min(line(p, q, -0.17, 0.3, -0.05, -0.02, 0.055), line(p, q, 0.08, 0.26, 0.13, 0.0, 0.045)), 7);
      }
    }
  }
  return dist();
};
const sar3Egg = (x, y, z) => {
  sar3Key(x, y, z, true);
  if (z > 0.6) {
    const t = disc(x + 0.4, y - 0.22, 0.24, 0.24), l = max(min(disc(x - 0.12, y - 0.44, 0.23, 0.2), disc(x - 0.44, y - 0.42, 0.22, 0.24)), x - 0.62);
    if (t < 0.1) raise(t, 0.02, 8, 0.03);
    if (l < 0.1 && z > 1.04) { raise(l, 0.03, 7, 0.03); if (material() === 7) paint(max(-l - 0.05, 0.5 - y), 9); }
    const a = x - 0.12, b = y + 0.17, r = atan2(b, a);
    const w = disc(a, b, 0.47, 0.47) + 0.08 * smooth(0.22, 0, abs(r + 0.4)) + 0.06 * smooth(0.22, 0, abs(r + 2.4));
    if (w < 0.1) raise(w, 0.055, 5, 0.06);
    add(egg(a - 0.0, b - 0.06, z - 1.2, 0.19, 0.19, 0.1), 6);
  }
  return dist();
};

// From the long key: a small pancake and a small waffle side by side, syrup and a dab of butter on both.
const b7Brunch = (x, y, z) => {
  sar3Key(x, y, z);
  if (z > 0.8) {
    const p = x + 0.25, q = y + 0.23, d = disc(p, q, 0.36, 0.36) + 0.03 * (noise(x * 4, y * 4, 1, 6) - 0.5);
    if (d < 0.1) {
      add(smax(d, abs(z - 1.12) - 0.15, 0.08), 3);
      if (material() === 3 && z > 1.2) paint(poly((p + q) * 1.35, (q - p) * 1.35, SAR3_SYRUP) + 0.04 * (noise(x * 9, y * 9, 1, 3) - 0.5), 4);
      add(box(p - 0.1, q + 0.05, z - 1.27, 0.07, 0.05, 0.04, 0.02), 5);
    }
    const u = (x - 0.28) * 0.98 + (y - 0.27) * 0.2, v = (y - 0.27) * 0.98 - (x - 0.28) * 0.2, w = rect(u, v, 0.3, 0.3, 0.05);
    if (w < 0.1) {
      add(smax(w, abs(z - 1.13) - 0.17, 0.04), 3);
      const pit = rect(every(u, 3, 0.185), every(v, 3, 0.185), 0.062, 0.062, 0.02);
      if (material() === 3 && z > 1.22 && pit < 0.03) sink(pit, 0.05, 4, 0.02);
      add(egg(u - 0.02, v - 0.02, z - 1.3, 0.085, 0.065, 0.04), 5);
    }
  }
  return dist();
};

model('eb2fe1fe', 'PrimeCaps', 'SA R3', 'body base glass food dark light yolk green tomato rind', { base: 'body', glass: 'body', dark: 'food', light: 'body', yolk: 'light', green: 'dark', tomato: 'food', rind: 'green' }, sar3Bean, { step: 0.7, shapes: {
  brunch: { map: b7Brunch, of: (name, at) => at === 4 },
  pancake: { map: sar3Pancake, of: (name) => name === 'Pancake' },
  toast: { map: sar3Toast, of: (name) => name === 'Egg in a hole' },
  man: { map: sar3Man, of: (name) => name === 'Gingerbread man' },
  egg: { map: sar3Egg, of: (name) => name === 'Unnamed 1' },
} });

// --- Hello Caps: Build-a-Bongo -----------------------------------------------------------------------------
// The drumming cat as a kit: ears and paws are pieces of their own that push into round holes in the corners. One is put
// together, the other still shows its empty holes with the grey core and its ears behind them.

const BONGOKIT_EAR = [0.86, 1.12, 0.86, 0.6, 0.4, 0.88];
const BONGOKIT_NICHE = [0.44, 0.88, 0.62, 0.92, 0.82, 0.84, 0.86, 0.6, 0.82, 0.46, 0.66, 0.56];

/** The face block, with room at the corners. */
const bongokitFace = (x, y, z, ax, v, n, top) => {
  add(wedge(x, y, z, 0.9, 0.16, 1.04, 0.24, 0.2), 0);
  if (n < -0.1 || dist() > 0.3) return;
  const lobe = disc(ax - 0.19, v - 0.03, 0.21, 0.21);
  if (lobe < 0.1) raise(lobe, 0.09 * smooth(top, -0.06, v), 7, 0.05);
  raise(disc(ax - 0.43, v - 0.33, 0.14, 0.145), 0.045, 3, 0.02);
};
const bongokitWhole = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  bongokitFace(x, y, z, ax, v, n, 0.26);
  if (dist() > 0.8) return dist() - 0.4;
  // Ears: a spike with a flat side, on a round foot let into the block.
  if (v > 0.3) {
    const e = poly(ax, v, BONGOKIT_EAR);
    if (dist() < 0.1) sink(abs(disc(ax - 0.7, v - 0.84, 0.44, 0.4)) - 0.022, 0.04, 0, 0.02);
    melt(smax(e - 0.09, abs(n + 0.06) - 0.23 + 0.08 * smooth(0.7, 1.4, v), 0.09), 0.12, 1);
    if (n > 0.02 && e < 0.06) raise(e, 0.015, 2, 0.02);
  }
  // Paws like eggs, lying outwards, with the pads at the end.
  if (v < 0.35) {
    const p = ax - 0.72, q = v + 0.17, m = n - 0.26;
    if (dist() < 0.1) sink(abs(disc(p + 0.02, q - 0.02, 0.41, 0.4)) - 0.022, 0.05, 0, 0.02);
    add(egg(p, q, m, 0.33, 0.35, 0.34), 4);
    if (m > -0.1) {
      add(egg(p, q + 0.27, m - 0.2, 0.135, 0.085, 0.08), 5);
      add(egg(p, q + 0.09, m - 0.31, 0.066, 0.07, 0.05), 5);
      add(egg(abs(p) - 0.165, q + 0.15, m - 0.255, 0.058, 0.066, 0.05), 5);
    }
  }
  return max(dist(), -z);
};
const bongokitEmpty = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  bongokitFace(x, y, z, ax, v, n, 0.1);
  const up = smax(poly(ax, v, BONGOKIT_NICHE) - 0.07, max(-0.42 - n, y - 0.74), 0.03), low = smax(rect(ax - 0.62, v + 0.18, 0.25, 0.34, 0.2), max(-0.2 - n, 0.3 - z), 0.03), d = min(up, low);
  if (d < 0.1) {
    carve(d, 0.04, 6);
    add(smax(poly(ax, v, [0.78, 0.98, 0.84, 0.56, 0.52, 0.68]) - 0.04, abs(n + 0.16) - 0.24, 0.08), 1);
    add(max(box(ax - 0.6, v - 0.04 + 0.2 * (ax - 0.6), n + 0.02, 0.3, 0.13, 0.17, 0.04), low), 1);
  }
  return max(dist(), -z);
};

model('84b98b18', 'Hello Caps', 'Build-a-Bongo', 'body ear inner eye paw pad core lip', { ear: 'body', inner: 'ear', paw: 'body', pad: 'inner', core: 'inner', lip: 'body' }, bongokitWhole, { step: 0.6, defaults: { eye: '#1c1e24' }, shapes: {
  empty: { map: bongokitEmpty, of: (name) => name === 'OG' },
} });

// --- Hello Caps: Apawstle ----------------------------------------------------------------------------------
// The first cat dressed up as a monster: furrowed ears on the back corners, a studded brim with a round opening over a torn
// mask, ribs across the chest, a feathered back and both paws held up.

const APAWSTLE_MASK = [-0.3, 0.56, 0.42, 0.52, 0.66, 0.3, 0.62, 0.04, 0.42, -0.06, 0.34, -0.02, 0.25, -0.26, 0.13, -0.05, 0, -0.3, -0.13, -0.05];
const APAWSTLE_BRIM = [0, 0.56, 0.44, 0.07, 0.36, 0.5, 0.42, 0.07, 0.64, 0.32, 0.34, 0.07, 0.78, 0.06, 0.22, 0.08];
const APAWSTLE_STUDS = [[0.42, 0.68, 0.32, 0.1], [0.8, 0.36, 0.14, 0.1]];

model('a86c9a5a', 'Hello Caps', 'Apawstle', 'body eye pad', { eye: 'body', pad: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.14, 1.06, 0.02, 0.18), 0);
  if (dist() > 0.85) return dist() - 0.65;
  if (v < 0.0) {
    // Ribs sag from the breastbone round to the sides.
    const k = (v + 0.86 + 0.16 * ax * ax - 0.1 * ax) / 0.2, t = k - round(k), d = max(box(x, y, z - 0.4, 1.0, 1.0, 0.4, 0.12), n - 0.05, k - 1.6);
    if (d < 0.12) add(d - 0.035 * (1 + cos(t * 2 * PI)) * smooth(0.02, 0.25, ax) * smooth(1.08, 0.9, ax), 0);
    add(egg(x, v + 0.62, n - 0.16, 0.07, 0.28, 0.09), 0);
    add(egg(ax - 0.07, v + 0.88, n - 0.1, 0.06, 0.1, 0.08), 0);
  }
  if (dist() < 0.08 && ax > 0.7 && z > 0.3) swell(0.05 * scales(y + 0.1, z, 0.34, 0.24) - 0.03);
  if (n > -0.5) {
    melt(egg(x, v - 0.4, n - 0.02, 0.82, 0.62, 0.38), 0.1, 0);
    const hx = ax - 0.7, hv = v - 0.7, a = atan2(n - 0.04, hx * 0.85 - hv * 0.45);
    add(limb(ax, v, n, 0.68, 0.62, 0.0, 0.86, 1.13, 0.12, 0.38, 0.05) - 0.016 * sin(a * 9), 0);
  }
  if (n > 0) {
    add(egg(x, v + 0.22, n - 0.12, 0.46, 0.26, 0.22), 0);
    const f = poly(ax, v, APAWSTLE_MASK);
    add(smax(f, n - 0.47 + 0.4 * x * x - 0.08 * v, 0.06), 0);
    const u = ax - 0.36, q = v - 0.27;
    carve(egg(u * 0.95 + q * 0.3, q * 0.95 - u * 0.3, n - 0.44, 0.215, 0.155, 0.15), 0.03, 1);
    carve(limb(ax, v, n, 0.06, 0.28, 0.51, 0.08, 0.16, 0.5, 0.036, 0.03), 0.02, 1);
    melt(tube(ax, v, n, APAWSTLE_BRIM), 0.03, 0);
    // The opening over the brow.
    melt(hypot(disc(x, v - 0.76, 0.17, 0.12), n - 0.38) - 0.045, 0.03, 0);
    carve(egg(x, v - 0.76, n - 0.46, 0.13, 0.085, 0.12), 0.02, 1);
    for (const [p, w, h, r] of APAWSTLE_STUDS) add(egg(ax - p, v - w, n - h, r, r, r * 1.2), 0);
  }
  if (v < 0.25) {
    const p = ax - 0.76, q = v + 0.32, h = n - 0.28;
    add(egg(p, q, h, 0.36, 0.38, 0.32), 0);
    add(egg(p - 0.0, q + 0.27, h - 0.2, 0.135, 0.09, 0.08), 2);
    add(egg(p, q + 0.09, h - 0.3, 0.066, 0.07, 0.055), 2);
    add(egg(abs(p) - 0.17, q + 0.15, h - 0.24, 0.06, 0.066, 0.055), 2);
  }
  return max(dist(), -z);
}, { step: 0.5 });

// --- Hello Caps: Conga Kitty ---------------------------------------------------------------------------------
// A smooth white block of a cat: ears drawn up out of the back corners with a pink triangle let into each, two round eyes, a
// mouth in two scallops and a paw held up at either side.

const CONGAKITTY_EAR = [0.87, 1.15, 0.34, 0.88, 0.78, 0.58];

model('e5f2cfc9', 'Hello Caps', 'Conga Kitty', 'body inner eye pad', { pad: 'inner' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.06, 0.24, 0.24), 0);
  if (dist() > 0.8) return dist() - 0.4;
  if (v > 0.2) {
    const e = poly(ax, v, CONGAKITTY_EAR);
    melt(smax(e - 0.075, abs(n + 0.06) - 0.2, 0.1), 0.16, 0);
    if (n > 0 && e < 0.06) { raise(e, 0.02, 1, 0.02); }
  }
  if (n > -0.1) {
    const face = smin(hypot(ax - 0.21, v - 0.09) - 0.2, disc(x, v - 0.46, 0.66, 0.36), 0.12);
    if (face < 0.1) raise(face, 0.08 * smooth(0.6, 0.1, v) * smooth(0.62, 0.3, ax), 0, 0.03);
    if (dist() < 0.1) raise(disc(ax - 0.43, v - 0.35, 0.145, 0.15), 0.025, 2, 0.02);
    const p = ax - 0.72, q = v + 0.2, m = n - 0.24;
    melt(egg(p, q, m, 0.33, 0.35, 0.32), 0.03, 0);
    if (m > 0) {
      add(egg(p, q + 0.23, m - 0.21, 0.145, 0.095, 0.07), 3);
      add(egg(p, q + 0.03, m - 0.295, 0.08, 0.085, 0.05), 3);
      add(egg(abs(p) - 0.18, q + 0.1, m - 0.24, 0.066, 0.075, 0.05), 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#161c22' } });
