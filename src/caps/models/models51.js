// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models50.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Gothcaps: Sunken Furball -----------------------------------------------------------------------------
// A cat with a head bigger than itself, cast flat into the key; its back shows again through the front of the lid.

/** The clear lid all the Sunken caps share: a tall key whose upper part takes the color of what it covers. */
const furballLid = (x, y, z) => {
  add(cap(x, y, z, 0.74, 0.07, 0.02, 1.12), 0);
  if (z > 0.55) paint(max(rect(x, y - 0.02, 0.82, 0.82, 0.12), 0.74 - z), 1);
};
const FURBALL_EAR = [0.15, 0.38, 0.43, 0.63, 0.49, 0.6, 0.53, 0.18, 0.2, 0.18];
const FURBALL_TAIL = [0.06, -0.49, 0.06, -0.14, -0.57, 0.075, -0.33, -0.52, 0.075, -0.43, -0.38, 0.075, -0.4, -0.25, 0.08];
const furballTail = (x, w) => { let d = 9; for (let i = 3; i < FURBALL_TAIL.length; i += 3) d = min(d, line(x, w, FURBALL_TAIL[i - 3], FURBALL_TAIL[i - 2], FURBALL_TAIL[i], FURBALL_TAIL[i + 1], FURBALL_TAIL[i + 2])); return d; };

model('8f8f3357', 'Gothcaps', 'Sunken Furball', 'body top cat eye', { top: 'body', cat: 'body', eye: 'top' }, (x, y, z) => {
  begin();
  furballLid(x, y, z);
  if (z > 0.55) {
    const w = y - 0.02, ax = abs(x);
    if (y < -0.7) paint(max(disc(x + 0.12, z - 0.97, 0.3, 0.09), z - 0.96), 2);
    if (x > 0.7) paint(max(disc(y - 0.16, z - 0.98, 0.26, 0.12), z - 0.95), 2);
    if (z > 1.0) {
      const t = clamp((-0.1 - w) / 0.28), torso = hypot(x - 0.09, w + 0.1 + 0.29 * t) - lerp(0.07, 0.155, t);
      raise(min(disc(x, w - 0.17, 0.55, 0.27), poly(ax, w, FURBALL_EAR) - 0.02, torso, furballTail(x, w)), 0.02, 2, 0.01);
      sink(hypot(ax - 0.255, w - 0.17) - 0.19, 0.012, 3, 0.01);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Sunken Fleurcap ----------------------------------------------------------------------------
// A fleur-de-lis sunk in the key: a leaf like a spearhead, two big hooked petals, two small curls and a forked foot.

const FLEURCAP_LEAF = [-0.02, 0.56, 0.02, 0.56, 0.1, 0.4, 0.165, 0.24, 0.165, 0.12, 0.09, -0.06, 0.05, -0.2, 0.09, -0.4, 0.135, -0.46, 0.05, -0.47, 0, -0.55, -0.02, -0.55];
const FLEURCAP_PETAL = [0.05, -0.2, 0.1, -0.08, 0.19, 0.03, 0.31, 0.1, 0.44, 0.1, 0.55, 0.03, 0.6, -0.08, 0.59, -0.18, 0.53, -0.26, 0.42, -0.3, 0.46, -0.2, 0.43, -0.1, 0.34, -0.05, 0.24, -0.08, 0.17, -0.15, 0.12, -0.23];

model('b58cb478', 'Gothcaps', 'Sunken Fleurcap', 'body top seal', { top: 'body', seal: 'body' }, (x, y, z) => {
  begin();
  furballLid(x, y, z);
  if (z > 0.55) {
    const w = y - 0.02, ax = abs(x);
    if (x > 0.7) paint(max(disc(y + 0.12, z - 0.96, 0.2, 0.12), z - 0.95), 2);
    if (z > 1.0) {
      const p = ax - 0.23, q = w + 0.34, r = hypot(p, q);
      const curl = max(abs(r - 0.125) - 0.05, -max(abs(p + 0.01) - 0.05, -q));
      raise(min(poly(ax, w, FLEURCAP_LEAF), poly(ax, w, FLEURCAP_PETAL), curl, hypot(ax - 0.17, w + 0.25) - 0.05, line(ax, w, 0, -0.24, 0.14, -0.27, 0.045)), 0.018, 2, 0.01);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Sunken Heartbreak --------------------------------------------------------------------------
// A heart with a bolt of lightning struck through it, down to the last bit that holds.

const HEARTBREAK_SIDE = [0, 0.26, 0.29, 0.16, 0.503, -0.05, 0, -0.57];
const HEARTBREAK_BOLT = [-0.05, 0.6, -0.05, 0.34, -0.14, 0.14, 0.01, 0.115, -0.135, -0.13, 0.045, -0.15, 0.005, -0.34, 0.19, -0.085, 0.03, -0.06, 0.225, 0.18, 0.07, 0.2, 0.17, 0.36, 0.17, 0.6];

model('8c4a24f5', 'Gothcaps', 'Sunken Heartbreak', 'body top seal', { top: 'body', seal: 'body' }, (x, y, z) => {
  begin();
  furballLid(x, y, z);
  if (z > 0.55) {
    const w = y - 0.01, ax = abs(x);
    if (y < -0.7) paint(max(abs(x + 0.02) * 0.6 + 0.97 - z - 0.09, z - 0.955), 2);
    if (x > 0.7) paint(max(disc(y - 0.12, z - 0.98, 0.3, 0.16), z - 0.95), 2);
    if (z > 1.0) raise(max(min(hypot(ax - 0.29, w - 0.16) - 0.3, poly(ax, w, HEARTBREAK_SIDE)), -poly(x, w, HEARTBREAK_BOLT)), 0.02, 2, 0.01);
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Sunken Necrocap ----------------------------------------------------------------------------
// The gate sign from the Necronomicon in its ring: a star drawn with too many lines, some of them ending in a knob.

const NECROCAP_LINES = [
  -0.0, 0.98, -0.89, -0.33, 0.08, 0.96, -0.71, -0.62, 0.1, 0.96, 0.58, -0.66, 0.2, 0.93, 0.71, -0.3, -0.87, 0.35, 0.97, 0.31, -0.87, 0.35, 0.6, -0.67, 0.97, 0.31, -0.71, -0.61,
  -0.82, 0.01, 0.83, -0.01, 0.83, -0.02, -0.22, -0.67, -0.22, -0.67, 0.29, 0.37, 0.29, 0.37, 0.42, 0.66, 0.42, 0.66, 0.54, 0.72, 0.54, 0.72, 0.6, 0.6,
  -0.89, -0.33, -0.62, -0.35, -0.62, -0.35, -0.44, -0.45, -0.44, -0.45, -0.37, -0.62, 0.87, -0.27, 0.72, -0.32, 0.72, -0.32, 0.65, -0.44,
];
const NECROCAP_KNOBS = [-0.82, 0.01, 0.08, 0.55, 0.49, 0.08, -0.37, -0.69, 0.09];

model('35fb5a51', 'Gothcaps', 'Sunken Necrocap', 'body top seal', { top: 'body', seal: 'body' }, (x, y, z) => {
  begin();
  furballLid(x, y, z);
  if (z > 0.55) {
    const u = x / 0.61, w = (y - 0.02) / 0.61, r = hypot(u, w);
    if (x > 0.7) { const d = disc(y - 0.05, z - 0.98, 0.34, 0.17); paint(max(d, -0.055 - d, z - 0.95), 2); }
    if (z > 1.0) {
      let d = abs(r - 0.98) - 0.055;
      if (r < 1) {
        for (let i = 0; i < NECROCAP_LINES.length; i += 4) d = min(d, line(u, w, NECROCAP_LINES[i], NECROCAP_LINES[i + 1], NECROCAP_LINES[i + 2], NECROCAP_LINES[i + 3], 0.027));
        for (let i = 0; i < NECROCAP_KNOBS.length; i += 3) d = min(d, hypot(u - NECROCAP_KNOBS[i], w - NECROCAP_KNOBS[i + 1]) - NECROCAP_KNOBS[i + 2]);
      }
      raise(d * 0.61, 0.018, 2, 0.01);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Grave Robber -------------------------------------------------------------------------------
// A tall, round-shouldered key with an ankh lying across the top, rolled from a soft round bar.

const ROBBER_LOOP = [0, 0.02, 0, 0.085, 0.13, 0.17, 0, 0.08, 0.235, 0.37, 0, 0.08, 0.17, 0.57, 0, 0.08, 0, 0.65, 0, 0.08];

model('13b522f8', 'Gothcaps', 'Grave Robber', 'body ankh', { ankh: 'body' }, (x, y, z) => {
  begin();
  const h = 1.24, q = clamp(z / h), t = q - 0.4 * q * (1 - q), r = 0.1 + 0.1 * q, w = y - 0.04 * t;
  const a = abs(x) - 1 + 0.33 * t + r, b = abs(w) - 1 + 0.35 * t + r, side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  add(smax(smax(side, z - h, 0.12), -z, 0.04), 0);
  if (z > 1.0) {
    const n = z - 1.3, v = y + 0.02;
    melt(min(tube(abs(x), v, n, ROBBER_LOOP), limb(x, v, n, 0, 0.04, 0, 0, -0.6, 0, 0.09, 0.1), limb(abs(x), v, n, 0, 0, 0, 0.45, 0, 0, 0.085, 0.1)), 0.015, 1);
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Sunken Deathy ------------------------------------------------------------------------------
// A triangle, a ring inside it and a staff down the middle, cast flat into the key.

model('2ef7960e', 'Gothcaps', 'Sunken Deathy', 'body top seal', { top: 'body', seal: 'body' }, (x, y, z) => {
  begin();
  furballLid(x, y, z);
  if (z > 0.55) {
    const w = y - 0.01, ax = abs(x);
    if (x > 0.7) { const p = max(-0.36 - y, y + 0.02 + (0.97 - z) * 0.5); paint(max(p, -max(p + 0.06, 0.86 - z), 0.79 - z, z - 0.95), 2); }
    if (z > 1.0) {
      const edge = max(ax * 0.866 + (w + 0.17) * 0.5, -w - 0.17) - 0.35;
      raise(min(abs(edge) - 0.042, abs(hypot(x, w + 0.17) - 0.31) - 0.036, max(ax - 0.036, edge)), 0.018, 2, 0.01);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Cursed Hellcap -----------------------------------------------------------------------------
// The pentacle twice over: its outline stands in the clear lid, and the star itself lies deeper and out of line.

const CURSED_POINTS = [0, 1, 2, 3, 4].map((i) => { const a = -PI / 2 + (i * 4 * PI) / 5; return [0.55 * cos(a), 0.55 * sin(a)]; });
const cursedStar = (x, w) => { let d = 9; for (let i = 0; i < 5; i++) { const [ax, ay] = CURSED_POINTS[i], [bx, by] = CURSED_POINTS[(i + 1) % 5]; d = min(d, line(x, w, ax, ay, bx, by, 0)); } return d; };

model('aff9d12c', 'Gothcaps', 'Cursed Hellcap', 'body top deep line', { top: 'body', line: 'top', deep: 'body' }, (x, y, z) => {
  begin();
  furballLid(x, y, z);
  if (z > 1.0) {
    const w = y - 0.03, r = hypot(x, w);
    // The dark star has slid down and to the right of the clear one.
    paint(cursedStar((x - 0.06) / 1.08, (w + 0.075) / 1.08) - 0.056, 2);
    raise(min(abs(r - 0.62) - 0.026, max(cursedStar(x, w) - 0.02, r - 0.6)), 0.022, 3, 0.01);
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Space Blank --------------------------------------------------------------------------------
// A plain tall key with crisp edges; everything there is to see happens inside the resin.

model('c34f6249', 'Gothcaps', 'Space Blank', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.035, 1.14), 0);
  return dist();
}, { step: 0.8 });

// --- Nightcaps: Absolute Unit -----------------------------------------------------------------------------
// A head as wide as its key and nearly all jaw: one round eye, one lidded, a button of a nose, curls along the top and sides.

const UNIT_CURLS = [-0.72, 0.68, 0.14, 0.24, -0.34, 0.8, 0.2, 0.22, 0.06, 0.84, 0.2, 0.24, 0.44, 0.8, 0.18, 0.22, 0.76, 0.66, 0.1, 0.22, 0.06, 0.66, 0.38, 0.13];

model('75681c80', 'Nightcaps', 'Absolute Unit', 'body base eye socket nose', { base: 'body', eye: 'body', socket: 'body', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.88, 0.3, 0, 0.6), 1);
  melt(wedge(x, y, z - 0.08, 0.86, 0.34, 1.12, 0.26, 0.3), 0.08, 0);
  if (z < 0.22) paint(-1, 1);
  if (n > -0.7) {
    // The jaw comes down square and overhangs the foot of the key.
    melt(box(x, v + 0.16, n - 0.1, 0.89, 0.76, 0.34, 0.32), 0.1, 0);
    // Curls: a row over the forehead, a stack down each side.
    for (let i = 0; i < UNIT_CURLS.length; i += 4) melt(ball(x - UNIT_CURLS[i], v - UNIT_CURLS[i + 1], n - UNIT_CURLS[i + 2], UNIT_CURLS[i + 3]), 0.12, 0);
    melt(ball(ax - 0.9, v - 0.4, n + 0.06, 0.22), 0.1, 0);
    melt(ball(ax - 0.98, v - 0.08, n + 0.08, 0.19), 0.08, 0);
    melt(ball(ax - 0.96, v + 0.22, n + 0.08, 0.18), 0.08, 0);
    if (n > 0) {
      // Left eye wide open under a high arch, right one cut off flat by a heavy lid.
      if (x < 0.02) {
        carve(egg(x + 0.4, v - 0.28, n - 0.52, 0.28, 0.27, 0.16), 0.05, 3);
        add(egg(x + 0.38, v - 0.25, n - 0.36, 0.215, 0.215, 0.16), 2);
        melt(tube(x, v, n, [-0.72, 0.3, 0.38, 0.05, -0.64, 0.52, 0.42, 0.08, -0.38, 0.62, 0.45, 0.09, -0.08, 0.48, 0.46, 0.06]), 0.06, 0);
      } else {
        carve(egg(x - 0.46, v - 0.14, n - 0.52, 0.28, 0.19, 0.16), 0.05, 3);
        add(egg(x - 0.44, v - 0.15, n - 0.37, 0.225, 0.18, 0.15), 2);
        melt(tube(x, v, n, [0.17, 0.27, 0.47, 0.065, 0.44, 0.3, 0.52, 0.09, 0.76, 0.34, 0.4, 0.07]), 0.05, 0);
      }
      melt(egg(ax - 0.5, v + 0.22, n - 0.36, 0.28, 0.2, 0.12), 0.12, 0);
      carve(hypot(hypot(x - 0.02, v + 0.13) - 0.18, n - 0.45) - 0.035, 0.03, 3);
      add(egg(x - 0.02, v + 0.13, n - 0.45, 0.155, 0.155, 0.12), 4);
      carve(tube(ax, v, n, [0, -0.7, 0.42, 0.02, 0.14, -0.68, 0.4, 0.012]), 0.04, 0);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Nightcaps: Giant Gelatinous v2 -----------------------------------------------------------------------
// The jelly cube grown to several times its size: tall, one deep double hollow in the top and two big thumb dents in every side.

model('46db9b77', 'Nightcaps', 'Giant Gelatinous v2', 'body dish dent', { dish: 'body', dent: 'body' }, (x, y, z) => {
  begin();
  const h = 1.66 + 0.06 * sin(x * 2.2 + 0.8) + 0.06 * sin(y * 2.6 - 0.6), k = 1.05;
  const w = (1 + 0.05 * sin(clamp(z / 1.5) * PI) ** 2) / k;
  add(cap(x * w, y * w, z, 0.87, 0.26, 0, h) * 0.96, 0);
  if (z > 1.0) {
    carve(egg(x, y - 0.04, z - 1.9, 0.86, 0.8, 0.46), 0.14, 1);
    carve(egg(x + 0.3, y - 0.1, z - 1.68, 0.44, 0.5, 0.36), 0.16, 1);
    carve(egg(x - 0.36, y + 0.12, z - 1.7, 0.38, 0.44, 0.34), 0.16, 1);
  }
  if (z < 1.65) {
    if (y < -0.4) {
      carve(egg(x + 0.5, y + 1.14, z - 0.92, 0.48, 0.42, 0.54), 0.1, 2);
      carve(egg(x - 0.42, y + 1.2, z - 0.62, 0.46, 0.44, 0.52), 0.1, 2);
    }
    if (x > 0.4) {
      carve(egg(x - 1.13, y - 0.44, z - 0.96, 0.4, 0.46, 0.54), 0.1, 2);
      carve(egg(x - 1.2, y + 0.42, z - 0.64, 0.42, 0.46, 0.5), 0.1, 2);
    }
    if (x < -0.4) {
      carve(egg(x + 1.24, y + 0.4, z - 0.7, 0.34, 0.42, 0.46), 0.16, 2);
      carve(egg(x + 1.2, y - 0.42, z - 1.12, 0.32, 0.4, 0.5), 0.16, 2);
    }
    if (y > 0.4) carve(egg(x - 0.1, y - 1.3, z - 0.9, 0.5, 0.32, 0.5), 0.14, 2);
  }
  return dist();
}, { step: 0.7 });

// --- Nightcaps: Gelatinous Cubes --------------------------------------------------------------------------
// A soft block of tinted jelly on a paler foot, with a small skull that has sunk halfway to the bottom.

model('9f81a847', 'Nightcaps', 'Gelatinous Cubes', 'body foot skull socket', { foot: 'body', skull: 'body', socket: 'skull' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.83, 0.17, 0, 1.2), 0);
  // The foot is another pour: its edge runs higher in the middle of each side than at the corners.
  if (z < 0.42 + 0.05 * cos(min(abs(x), abs(y)) * 2.6)) paint(-1, 1);
  if (z > 1.05) {
    const p = (x + 0.12) * 0.9 - (y - 0.12) * 0.436, q = (y - 0.12) * 0.9 + (x + 0.12) * 0.436, ap = abs(p);
    const d = min(disc(p, q - 0.06, 0.34, 0.29), rect(p, q + 0.24, 0.19, 0.12, 0.07));
    if (d < 0.1) {
      raise(d, 0.03, 2, 0.05);
      sink(min(disc(ap - 0.145, q + 0.03, 0.105, 0.09), poly(ap, q, [0, -0.07, 0.05, -0.17, 0, -0.16])), 0.03, 3, 0.03);
      paint(max(min(abs(q + 0.265) - 0.014, max(abs(abs(p) - 0.055) - 0.012, abs(q + 0.265) - 0.06)), ap - 0.15), 3);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Nightcaps: Half-Shell v1.5 ---------------------------------------------------------------------------
// A turtle shell pulled down over a plain square key, with a crescent moon pressed into the front of the key.

const halfmoonMid = [[-0.57, 0.38, 0.12], [-0.17, 0.31, 0.13], [0.26, 0.38, 0.15], [0.7, 0.29, 0.12]];
const halfmoonSide = [[0.62, -0.5, 0.75, 0.21, 0.105], [0.7, -0.06, 0.5, 0.22, 0.11], [0.69, 0.42, 0.1, 0.22, 0.11]];
const halfmoonRim = [[0, -0.76, 0.3, 0.9], [0.64, -0.86, 0.28, 0.74], [0.97, -0.6, 0.24, 0.72], [1.0, -0.2, 0.2, 0.78], [1.0, 0.22, 0.2, 0.78], [0.95, 0.68, 0.24, 0.72]];
const halfmoonTop = (x, y) => 0.72 + 0.68 * sqrt(max(0, 1 - (abs(x) / 1.06) ** 2.3 - (abs(y - 0.06) / 1.0) ** 2.4));

model('1165b629', 'Nightcaps', 'Half-Shell v1.5', 'body moon shell scute side rim', { moon: 'body', shell: 'body', scute: 'shell', side: 'scute', rim: 'shell' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.05, 0, 0.86), 0);
  if (y < -0.6 && z < 0.8) {
    // The moon: a round dent with a horn of a rim round its lower left.
    const p = x + 0.04, q = z - 0.35, r = hypot(p, q), f = y + 1 - 0.19 * z;
    carve(egg(p, f, q, 0.23, 0.12, 0.23), 0.02, 0);
    const horn = max(r - 0.29, 0.21 - hypot(p - 0.1, q - 0.09));
    add(smax(horn, abs(f) - 0.08, 0.03), 1);
  }
  if (z < 0.25) return dist();
  melt(smax((z - halfmoonTop(x, y)) * 0.6, max(ax, abs(y - 0.04)) - 0.92, 0.12), 0.03, 2);
  if (dist() > 0.3) return dist() - 0.1;
  if (z - 1.06 < dist() + 0.05) for (const [a, b, w, c] of halfmoonRim) {
    const s = a < 0.7;
    const d = s ? hypot(max(abs((a ? ax : x) - a) - w + 0.1, 0), y - b, (z - c) * 0.85) : hypot(max(abs(y - b) - w + 0.1, 0), ax - a + 0.04, (z - c) * 0.85);
    melt(d - 0.12, 0.05, 5);
  }
  for (const [b, w, h] of halfmoonMid) {
    if (max(ax - w, abs(y - b) - h) - 0.1 > dist() + 0.06) continue;
    const t = halfmoonTop(0, b), a = b * 0.6, q = y - b, k = z - t, u = q * cos(a) - k * sin(a), n = k * cos(a) + q * sin(a), e = max(ax - w + h, 0);
    melt(hypot(e, u, n + 0.03) - h - 0.065, 0.06, 2);
    carve(hypot(e, u, n - 0.16) - h - 0.035, 0.03, 2);
    add(hypot(e, u, n * 0.95) - h, 3);
  }
  for (const [a, b, t, w, h] of halfmoonSide) {
    if (hypot(ax - a, y - b) - w - 0.1 > dist() + 0.06) continue;
    const k = z - halfmoonTop(a, b), p = ax - a, q = y - b, r = p * cos(t) - q * sin(t), u = p * sin(t) + q * cos(t), l = r * 0.84 - k * 0.55, n = k * 0.84 + r * 0.55, e = max(abs(l) - w + h, 0);
    melt(hypot(e, u, n + 0.03) - h - 0.055, 0.06, 2);
    carve(hypot(e, u, n - 0.14) - h - 0.03, 0.03, 2);
    add(hypot(e, u, n) - h, 4);
  }
  return dist();
}, { step: 0.55 });

// --- Nightcaps: Devil Idyllwild ---------------------------------------------------------------------------
// A Hannya mask growing out of the front of a soft block: horns, sad eyes, a broad nose and a mouth full of teeth.

const IDYLL_PLATE = [-0.5, 0.86, 0, 0.86, 0.66, 0.78, 0.76, 0.4, 0.74, 0.02, 0.62, -0.42, 0.46, -0.72, 0, -0.8, -0.5, -0.8];
const IDYLL_MOUTH = [-0.5, -0.06, 0, -0.06, 0.3, -0.03, 0.5, 0.02, 0.6, -0.04, 0.52, -0.32, 0.4, -0.52, 0, -0.56, -0.5, -0.56];

model('4ebdf338', 'Nightcaps', 'Devil Idyllwild', 'body face hair horn eye mouth tooth ear', { face: 'body', hair: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.2, 0.34, 0.22), 0);
  if (n > -0.1) {
    const w = v + 0.02, plate = poly(ax, w, IDYLL_PLATE);
    melt(smax(plate, n - 0.44 + 0.12 * ax * ax, 0.1), 0.04, 1);
    // The hair is a cap of its own, parted to a point in the middle.
    paint(max(0.46 + 0.36 * (1 - (ax / 0.66) ** 2) - w, plate - 0.02), 2);
    add(egg(ax - 0.78, w - 0.4, n - 0.3, 0.08, 0.2, 0.1), 7);
    // Brow, eye hollows, cheekbones, nose.
    melt(tube(ax, w, n, [0.13, 0.5, 0.46, 0.06, 0.3, 0.42, 0.47, 0.065, 0.56, 0.3, 0.38, 0.05]), 0.06, 1);
    carve(egg(ax - 0.36, w - 0.24 + 0.12 * (ax - 0.36), n - 0.5, 0.21, 0.1, 0.12), 0.04, 4);
    melt(tube(ax, w, n, [0.2, 0.08, 0.44, 0.06, 0.42, 0.08, 0.42, 0.08, 0.64, 0.14, 0.32, 0.06]), 0.06, 1);
    melt(limb(x, w, n, 0, 0.42, 0.42, 0, 0.12, 0.6, 0.07, 0.115), 0.05, 1);
    melt(egg(ax - 0.12, w - 0.07, n - 0.5, 0.075, 0.065, 0.075), 0.03, 1);
    paint(egg(ax - 0.07, w - 0.005, n - 0.56, 0.04, 0.03, 0.08), 4);
    // The mouth, lips drawn back off both rows of teeth and four tusks.
    const m = poly(ax, w, IDYLL_MOUTH);
    carve(max(m, 0.3 - n), 0.03, 5);
    melt(max(abs(m - 0.03) - 0.03, abs(n - 0.42) - 0.06), 0.03, 1);
    add(tube(ax, w, n, [0, -0.29, 0.44, 0.06, 0.2, -0.27, 0.42, 0.05, 0.34, -0.22, 0.36, 0.03]), 5);
    add(box(every(x, 6, 0.1), w + 0.14, n - 0.4, 0.043, 0.055, 0.06, 0.02), 6);
    add(box(every(x, 6, 0.11), w + 0.43 - 0.2 * x * x, n - 0.4, 0.046, 0.055, 0.06, 0.02), 6);
    add(limb(ax, w, n, 0.4, -0.07, 0.42, 0.37, -0.26, 0.48, 0.05, 0.015), 6);
    add(limb(ax, w, n, 0.44, -0.46, 0.4, 0.47, -0.22, 0.46, 0.055, 0.015), 6);
  }
  add(tube(ax, y, z, [0.5, 0.36, 1.12, 0.16, 0.54, 0.34, 1.32, 0.13, 0.66, 0.4, 1.62, 0.03]), 3);
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a1c', mouth: '#1c1a1c', tooth: '#d8c4a0', horn: '#b8883c' } });

// --- Bogan Caps: Snitch -----------------------------------------------------------------------------------
// A rat with a grin wider than its head: cupped ears, a scowl, a long snout hanging over buck teeth, fur sticking out all round.

const SNITCH_LIP = [0.5, 0.06, 0.54, 0.07, 0.68, 0.13, 0.46, 0.09, 0.88, 0.08, 0.36, 0.115, 0.93, -0.1, 0.36, 0.125, 0.78, -0.29, 0.48, 0.13, 0.52, -0.51, 0.58, 0.13, 0.27, -0.74, 0.62, 0.135, 0, -0.83, 0.64, 0.14];
const SNITCH_JAWS = [-0.5, 0.1, 0.5, 0.1, 0.88, 0.04, 0.86, -0.12, 0.48, -0.5, 0.23, -0.72, -0.5, -0.78];
/** Locks of fur round the foot of the key: x, y at the top, x, y at the tip. */
const SNITCH_FUR = [-0.84, -0.8, -0.95, -0.9, -0.56, -0.84, -0.68, -0.95, -0.28, -0.84, -0.36, -0.93, 0.02, -0.84, -0.06, -0.95, 0.32, -0.84, 0.28, -0.93, 0.6, -0.84, 0.64, -0.95, 0.84, -0.8, 0.95, -0.88, 0.84, -0.46, 0.95, -0.58, 0.84, -0.12, 0.93, -0.24, 0.84, 0.22, 0.95, 0.12, 0.82, 0.56, 0.93, 0.48];

model('6a19c0a7', 'Bogan Caps', 'Snitch', 'body fur nose eye lid tooth mouth cheek inner', { lid: 'body', cheek: 'body', inner: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The key itself is all fur.
  add(cap(x, y, z, 0.82, 0.2, 0, 0.84), 1);
  if (z < 0.95 && dist() < 0.3 && dist() > -0.25) {
    for (let i = 0; i < SNITCH_FUR.length; i += 4) if ((x - SNITCH_FUR[i]) ** 2 + (y - SNITCH_FUR[i + 1]) ** 2 < 0.36) add(limb(x, y, z, SNITCH_FUR[i], SNITCH_FUR[i + 1], 0.68, SNITCH_FUR[i + 2], SNITCH_FUR[i + 3], 0.14, 0.13, 0.13), 1);
    if (dist() < 0.06) swell(0.03 * sin(24 * (abs(x) > abs(y) ? y : x) + 9 * z) - 0.01);
  }
  if (n > -0.6) {
    const reach = box(x, v - 0.06, n - 0.5, 1.22, 1.0, 0.9);
    if (reach > 0.12) return max(min(dist(), reach + 0.04), -z);
    // Ears like cups at the two top corners.
    const e = hypot(ax - 0.78, (v - 0.46) * 0.9);
    if (e - 0.46 < dist()) add(smax(e - 0.42, abs(n - 0.04 - 0.1 * e) - 0.14, 0.08), 0);
    if (e < 0.6) { carve(egg(ax - 0.77, v - 0.45, n - 0.32, 0.32, 0.36, 0.24), 0.05, 8); melt(hypot(e - 0.37, n - 0.18) - 0.06, 0.04, 0); }
    // The tuft on the crown, and one in the root of each ear.
    if (hypot(x, v - 0.78, n - 0.22) < dist() + 0.55) for (let i = -2; i < 3; i++) add(limb(x, v, n, i * 0.09, 0.62, 0.34, i * 0.14 + 0.03, 0.93 - 0.02 * i * i, 0.12, 0.11, 0.075), 1);
    if (hypot(ax - 0.68, v - 0.3, n - 0.4) < dist() + 0.42) for (let i = 0; i < 4; i++) add(limb(ax, v, n, 0.56, 0.36 - 0.05 * i, 0.4, 0.8 - 0.03 * i, 0.52 - 0.13 * i, 0.4, 0.085, 0.025), 1);
    // Head.
    if (n > -0.35) add(egg(x, v - 0.2, n - 0.12, 0.6, 0.5, 0.42), 0);
    // The open mouth behind its rubber lips.
    if (max(v - 0.24, n - 0.78) < dist()) {
      const jaw = poly(ax, v, SNITCH_JAWS);
      add(smax(jaw - 0.02, n - 0.42, 0.06), 0);
      paint(max(jaw, 0.2 - n), 6);
      add(tube(ax, v, n, SNITCH_LIP), 0);
    }
    // Teeth, all below the middle: two big ones on top, one below, small ones at the sides.
    if (v < dist()) {
      add(box(ax - 0.1, v + 0.25 - 0.1 * ax, n - 0.82, 0.1, 0.18, 0.05, 0.05), 5);
      add(box(x - 0.04, v + 0.55, n - 0.58, 0.1, 0.12, 0.05, 0.03), 5);
      add(egg(ax - 0.52, v + 0.1, n - 0.6, 0.085, 0.1, 0.06), 5);
      add(egg(ax - 0.67, v + 0.05, n - 0.54, 0.075, 0.085, 0.06), 5);
    }
    // Eyes squeezed under a scowl.
    if (max(0.12 - v, ax - 0.72) < dist()) {
      add(egg(ax - 0.31, v - 0.43, n - 0.46, 0.2, 0.17, 0.18), 4);
      add(egg(ax - 0.3, v - 0.37, n - 0.54, 0.165, 0.12, 0.15), 3);
      add(tube(ax, v, n, [0.05, 0.42, 0.82, 0.075, 0.24, 0.59, 0.72, 0.095, 0.43, 0.66, 0.56, 0.075]), 0);
      add(egg(ax - 0.52, v - 0.23, n - 0.52, 0.12, 0.1, 0.1), 7);
    }
    // Snout: a long bridge with a fold of cheek hanging off either side.
    if (max(ax - 0.56, 0.5 - n) > dist() + 0.05) return max(dist(), -z);
    add(limb(x, v, n, 0, 0.42, 0.66, 0, 0.17, 1.06, 0.14, 0.13), 0);
    melt(limb(ax, v, n, 0.07, 0.07, 0.98, 0.42, -0.01, 0.66, 0.155, 0.115), 0.05, 0);
    add(egg(x, v - 0.24, n - 1.18, 0.19, 0.16, 0.14), 2);
    melt(limb(x, v, n, 0, 0.2, 1.2, 0, -0.06, 1.19, 0.13, 0.04), 0.05, 2);
  }
  return max(dist(), -z);
}, { step: 0.72, defaults: { tooth: '#e4e6b0', mouth: '#4c1c20' } });

// --- Nightcaps: Dad Garlic ---------------------------------------------------------------------
// The big brother of Lunar Allium: six fat cloves, each a long drop of its own, drawn in to a crown of blunt tips.

const dadGarlicClove = [[-1.4, 1.1, 0], [-0.38, 1.02, 0.07], [0.6, 0.96, -0.04], [1.55, 1.04, 0.05], [2.55, 0.96, 0], [3.68, 1.03, -0.05]]
  .map(([a, k, up]) => [cos(a), sin(a), k, [0.5, 0, 0.42, 0.44 * k, 0.5, 0, 0.62, 0.42 * k, 0.38, 0, 1.02, 0.27 * k, 0.24, 0, 1.38, 0.155, 0.17, 0, 1.74 + up, 0.085]]);

model('f9c18524', 'Nightcaps', 'Dad Garlic', 'body groove', { groove: 'body' }, (x, y, z) => {
  begin();
  y -= 0.16 * max(0, z - 0.3); // leans back, neck last
  add(limb(x, y, z, 0, 0, 0.4, 0, 0, 1.5, 0.5, 0.1), 0);
  let near = 9, next = 9;
  for (const [c, s, , p] of dadGarlicClove) {
    const u = x * c + y * s, t = y * c - x * s;
    if (u < -0.35) continue;
    const d = tube(u, t, z, p);
    if (d < near) { next = near; near = d; } else if (d < next) next = d;
    melt(d, 0.035, 0);
  }
  if (next - near < 0.022 && z < 1.5) paint(-1, 1);
  return max(dist(), -z);
}, { step: 0.7 });

// --- Nightcaps: Giant Nutria -------------------------------------------------------------------
// The same wet rodent, four keys large: a broad head with cat-like ears, a blunt nose over four long
// teeth, and round shoulders on a square base, the claws hanging down beside its cheeks.

model('d6ac8200', 'Nightcaps', 'Giant Nutria', 'body base eye claw ear inner nose nostril tooth', { base: 'body', claw: 'body', ear: 'body', inner: 'ear', nose: 'body', tooth: 'claw', nostril: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.95, 0.04, 0, 0.42), 1);
  add(smax(egg(x, y - 0.06, z - 0.42, 1.16, 1.12, 0.62), cap(x, y, z, 1.1, 0.4, 0, 1.2), 0.2), 0);
  if (n > -0.7) {
    // Hands: upper arms on the shoulders, four long claws each.
    melt(egg(ax - 0.76, v + 0.22, n - 0.2, 0.3, 0.42, 0.28), 0.08, 0);
    for (const [a, b, p, q] of [[0.6, -0.28, 0.42, -0.68], [0.74, -0.3, 0.55, -0.78], [0.87, -0.34, 0.69, -0.84], [0.97, -0.42, 0.83, -0.84]]) {
      const d = max(line(ax, v, a, b, p, q, 0.06), 0.16 - z);
      if (d < 0.1) raise(d, 0.09, v < b * 0.5 + q * 0.5 ? 3 : 0, 0.06);
    }
    // Thick ears, round at the tip.
    if (v > 0.4) {
      const g = poly(ax, v, [0.32, 0.8, 0.56, 1.04, 0.7, 0.7]) - 0.12;
      melt(smax(g, abs(n - 0.2) - 0.11, 0.12), 0.05, 4);
      paint(max(g + 0.09, 0.2 - n), 5);
    }
    // A broad wedge of a head that ends in a blunt snout.
    add(egg(x, v - 0.36, n - 0.2, 0.68, 0.54, 0.52), 0);
    melt(limb(x, v, n, 0, 0.25, 0.38, 0, -0.42, 0.54, 0.44, 0.31), 0.12, 0);
    melt(box(x, v + 0.5, n - 0.54, 0.34, 0.26, 0.3, 0.16), 0.08, 0);
    melt(ball(ax - 0.4, v - 0.26, n - 0.5, 0.17), 0.05, 0);
    add(ball(ax - 0.43, v - 0.25, n - 0.62, 0.15), 2);
    // Nose, nostrils, teeth.
    if (n > 0.3) {
      melt(egg(x, v + 0.58, n - 0.8, 0.26, 0.15, 0.11), 0.03, 6);
      carve(egg(ax - 0.12, v + 0.6, n - 0.92, 0.06, 0.05, 0.07), 0.02, 7);
      const i = every(x, 4, 0.13);
      add(box(i, v + 0.84, n - 0.64, 0.045, 0.13, 0.06, 0.025), 8);
    }
  }
  if (dist() < 0.05 && material() === 0) swell(0.006 * sin(x * 38 + 6 * noise(x * 3, v * 2, n * 3, 4)));
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- Nightcaps: Egghead --------------------------------------------------------------------------
// A clear egg with a calm face pressed into its front and something caught inside, sitting in a woven basket.

const EGGHEAD_C = cos(0.84), EGGHEAD_S = sin(0.84);

model('10a43f9c', 'Nightcaps', 'Egghead', 'body nest eye brow', { nest: 'body', eye: 'body', brow: 'body' }, (x, y, z) => {
  const Z = z - 0.86, v = y * EGGHEAD_C + Z * EGGHEAD_S, n = Z * EGGHEAD_C - y * EGGHEAD_S;
  begin();
  // The basket: a square block woven crosswise, with a rope round the rim that rises to the corners.
  const q = square(x, y), rise = 0.05 * smooth(0.95, 1.25, hypot(x, y));
  add(cap(x, y, z, 0.9, 0.06, 0, 0.42 + rise), 1);
  if (dist() < 0.08) {
    const u = abs(x) > abs(y) ? y : x, a = (u + z) * 8, b = (u - z) * 8;
    if (z < 0.4) swell(0.045 * abs(sin(a) * sin(b)) - 0.03);
  }
  add(hypot(q - 0.84, z - 0.42 - rise) - 0.085 - 0.018 * sin(atan2(y, x) * 26 + z * 16), 1);
  // The egg leans back a little.
  const Y = y - 0.03 - 0.2 * (z - 0.8), t = 1 + 0.42 * max(0, z - 0.8);
  add(egg(x * t, Y * t, z - 0.92, 0.88, 0.88, 1.2) * 0.76, 0);
  if (y < 0.1 && z < 1.6 && n > 0.4) {
    // A calm face in low relief: arched brows, wide open eyes, a slim nose, a small smile.
    const ax = abs(x), w = v + 0.04, base = dist();
    melt(limb(x, w, n, 0, 0.16, 0.8, 0, -0.1, 0.9, 0.05, 0.075), 0.08, 0);
    melt(ball(ax - 0.07, w + 0.11, n - 0.83, 0.05), 0.04, 0);
    const lid = disc(ax - 0.28, w - 0.12 + 0.5 * (ax - 0.28) * (ax - 0.28), 0.17, 0.085);
    if (lid < 0.1) { raise(lid - 0.03, 0.035, 3, 0.03); raise(lid, 0.06, 2, 0.04); }
    if (base < 0.1) {
      raise(line(ax, w, 0.12, 0.24, 0.28, 0.32, 0.028), 0.03, 3, 0.03);
      raise(line(ax, w, 0.28, 0.32, 0.48, 0.24, 0.028), 0.03, 3, 0.03);
      raise(disc(x, w + 0.33 - 0.5 * x * x, 0.19, 0.075), 0.045, 0, 0.05);
      paint(line(ax, w, 0, -0.335, 0.19, -0.3, 0.02), 3);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Artkey: CreepBot ----------------------------------------------------------------------------
// A robot mask that something has burst out of: two slit eyes under heavy brow plates, the jaw torn away,
// and a fat ribbed tongue that swings round to the right and curls back up to the nose.

const CREEP_C = cos(0.5), CREEP_S = sin(0.5);
const creepPlate = [0, 0.9, 0.52, 0.9, 0.72, 0.72, 0.74, 0.3, 0.66, 0.1, 0.52, 0.14, 0.42, -0.02, 0.3, 0.06, 0.2, -0.04, 0.1, 0.06, 0, 0.0];
const creepTongue = [-0.22, -0.32, 0.38, 0.22, 0.0, -0.48, 0.46, 0.29, 0.34, -0.48, 0.5, 0.3, 0.62, -0.24, 0.56, 0.28, 0.66, 0.05, 0.66, 0.255, 0.46, 0.26, 0.78, 0.22, 0.2, 0.26, 0.86, 0.17, -0.02, 0.2, 0.88, 0.13, -0.14, 0.32, 0.9, 0.08];

model('ac1ca2f5', 'Artkey', 'CreepBot', 'body plate eye flesh maw tab disc panel tip', { plate: 'body', disc: 'tab', panel: 'body', maw: 'flesh', tip: 'flesh' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * CREEP_C + Z * CREEP_S - 0.08, n = Z * CREEP_C - y * CREEP_S;
  begin();
  // The block: its top slopes to the front, every edge cut off hard.
  add(max(smax(cap(x, y, z, 0.86, 0.02, 0, 1.4), n - 0.34, 0.03), (ax + abs(y) - 1.74) * 0.7, (ax + n - 1.12) * 0.7, (n - v - 1.08) * 0.7), 0);
  if (v > 0.35 && ax > 0.7) paint(-1, 7);
  // Round pods on both sides.
  add(smax(hypot(y - 0.02, z - 0.6) - 0.34, abs(ax - 0.93) - 0.09, 0.03), 6);
  if (n > 0) {
    // The torn hole, stringy flesh in it.
    const pit = poly(x, v, [-0.72, 0.2, -0.76, -0.2, -0.6, -0.52, -0.2, -0.62, 0.4, -0.72, 0.72, -0.4, 0.74, 0.2]);
    carve(max(pit, 0.2 - n), 0.02, 4);
    add(tube(x, v, n, [-0.6, 0.12, 0.34, 0.12, -0.6, -0.16, 0.34, 0.15, -0.54, -0.38, 0.32, 0.13, -0.4, -0.5, 0.3, 0.08]) - 0.018 * sin(x * 40 + 4 * v), 3);
    melt(tube(x, v, n, [-0.4, 0.1, 0.36, 0.09, -0.36, -0.2, 0.34, 0.12, -0.3, -0.5, 0.3, 0.09]) - 0.014 * sin(x * 44), 0.04, 3);
    // Mask: cheek plate, brows, ridge, eyes.
    add(smax(poly(ax, v, creepPlate), abs(n - 0.4) - 0.13, 0.03), 1);
    const brow = poly(ax, v, [0.06, 0.86, 0.5, 0.86, 0.66, 0.7, 0.64, 0.54, 0.06, 0.47]);
    add(smax(brow, abs(n - 0.5) - 0.12, 0.05), 1);
    add(box(x, v - 0.38, n - 0.5, 0.05, 0.2, 0.1, 0.02), 1);
    carve(max(poly(ax, v, [0.12, 0.33, 0.14, 0.45, 0.6, 0.53, 0.56, 0.38]), 0.36 - n), 0.01, 2);
    add(egg(x + 0.08, v + 0.1, n - 0.38, 0.2, 0.2, 0.2), 3);
    // The tongue: ribs run across it, drips hang from it.
    const t = tube(x, v, n, creepTongue);
    const tip = v > 0 && n > 0.5;
    add(t < 0.1 ? t - (tip ? 0.004 : 0.009) * sin(atan2(v + 0.12, x - 0.24) * 34) : t, tip ? 8 : 3);
    melt(min(limb(x, v, n, 0.24, -0.66, 0.46, 0.26, -0.84, 0.4, 0.09, 0.05), limb(x, v, n, -0.16, -0.58, 0.42, -0.18, -0.7, 0.38, 0.08, 0.05), limb(x, v, n, 0.52, -0.5, 0.46, 0.56, -0.66, 0.38, 0.09, 0.05)), 0.05, 3);
  }
  // Clips at the top and the bottom edge.
  add(box(x, v - 0.92, n - 0.46, 0.2, 0.15, 0.18, 0.03), 5);
  add(box(x, v + 0.86, n - 0.2, 0.19, 0.12, 0.16, 0.03), 5);
  return dist();
}, { step: 0.62, defaults: { eye: '#17151a' } });

// --- Nightcaps: Devil Dreamer --------------------------------------------------------------------
// An oni mask on a plain key: round staring eyes under rolled brows, a wide square grimace full of teeth,
// two short horns on the back corners and pointed ears on the sides.

const DEVIL_C = cos(0.22), DEVIL_S = sin(0.22);

model('632a1c65', 'Nightcaps', 'Devil Dreamer', 'body side horn eye pupil mouth tooth ear', { ear: 'body', tooth: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1, v = (y - 0.03) * DEVIL_C + Z * DEVIL_S, n = Z * DEVIL_C - (y - 0.03) * DEVIL_S;
  begin();
  add(smax(cap(x, y, z, 0.76, 0.1, 0, 1.4), n - 0.08 + 0.1 * (x * x + v * v), 0.1), 1);
  if (z > 0.75 || (y < 0 && z > 0.62)) paint(max(rect(x, v, 0.78, 0.9, 0.2), -0.3 - n), 0);
  // Ears lie flat against the sides.
  if (ax > 0.7) { const e = poly(y, z, [-0.22, 0.42, 0.0, 0.62, 0.42, 0.98, 0.3, 0.6, 0.02, 0.36]); if (e < 0.1) raise(e, 0.05, 7); }
  if (n > -0.3) {
    // Brows roll up from the nose and back down past the eyes.
    melt(tube(ax, v, n, [0.06, 0.3, 0.14, 0.07, 0.2, 0.46, 0.13, 0.08, 0.46, 0.5, 0.08, 0.07, 0.68, 0.3, 0.02, 0.05]), 0.05, 0);
    melt(tube(ax, v, n, [0.08, 0.5, 0.08, 0.05, 0.16, 0.72, 0.06, 0.05, 0.34, 0.74, 0.04, 0.045]), 0.05, 0);
    carve(egg(ax - 0.37, v - 0.24, n - 0.16, 0.24, 0.2, 0.12), 0.03, 5);
    add(egg(ax - 0.36, v - 0.24, n - 0.06, 0.18, 0.15, 0.12), 3);
    paint(max(hypot(ax - 0.34, v - 0.27) - 0.06, -n), 4);
    // Cheeks and a round nose with flared wings.
    melt(tube(ax, v, n, [0.16, 0.02, 0.08, 0.05, 0.42, -0.02, 0.09, 0.06, 0.66, 0.08, 0.0, 0.05]), 0.05, 0);
    melt(limb(x, v, n, 0, 0.3, 0.08, 0, 0.06, 0.2, 0.08, 0.13), 0.05, 0);
    melt(ball(ax - 0.13, v - 0.01, n - 0.12, 0.085), 0.03, 0);
    // The mouth droops at its corners; pointed teeth meet in it.
    const w = v + 0.39 + 0.28 * x * x, m = rect(x, w, 0.6, 0.23, 0.1);
    melt(hypot(m - 0.03, n - 0.05) - 0.055, 0.04, 0);
    carve(max(m, -0.12 - n), 0.02, 5);
    const i = every(x, 6, 0.19), t = round((x - i) / 0.19 + 2.5), k = [1.45, 0.75, 1.05, 0.7, 0.95, 1.4][t];
    add(max(poly(i, w, [-0.075, 0.24, 0.075, 0.24, 0.0, 0.24 - 0.2 * k]), abs(n) - 0.07) * 0.75, 6);
    const j = every(x, 5, 0.19);
    add(max(poly(j, w, [-0.08, -0.24, 0.08, -0.24, 0.0, abs(x) < 0.1 ? -0.14 : -0.06]), abs(n) - 0.07) * 0.8, 6);
  }
  // Horns with a ring round the root.
  add(limb(ax, y, z, 0.56, 0.62, 1.12, 0.6, 0.64, 1.5, 0.16, 0.03) - 0.012 * sin(z * 40), 2);
  return dist();
}, { step: 0.65, defaults: { eye: '#f1efec', pupil: '#17151a', mouth: '#141216' } });

// --- Artkey: Antlerix ----------------------------------------------------------------------------
// A furry thing in a space suit: the visor half closed over white slanted eyes, its muzzle sticking out below,
// moose antlers on the helmet, dials for ears, and two stubby arms that reach out over the front.

model('979d49ed', 'Artkey', 'Antlerix', 'body ring glass eye fur muzzle nose antler disc hose paw chest', { ring: 'body', muzzle: 'fur', disc: 'ring', paw: 'antler', chest: 'disc' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.14, 0, 1.16), n - 0.32, 0.12), 0);
  // Dials.
  const q = hypot((v - 0.08) * 0.85, n - 0.02);
  add(smax(q - 0.32, abs(ax - 0.95) - 0.1, 0.04), 8);
  if (ax > 1.0) carve(max(min(line(v - 0.08, n - 0.02, -0.16, -0.1, 0.16, 0.1, 0.03), hypot(v - 0.2, n + 0.1) - 0.04, hypot(v + 0.04, n - 0.14) - 0.04), 1.02 - ax), 0.01, 9);
  // Antlers: a palm, a finger beside it and a bud at the root.
  if (v > 0.4) {
    const a = ax - 0.68, b = v - 1.0, p = a * 0.92 - b * 0.39, r = b * 0.92 + a * 0.39;
    add(limb(ax, v, n, 0.5, 0.66, 0.24, 0.58, 0.84, 0.28, 0.16, 0.12), 1);
    add(egg(p - 0.02, r, n - 0.3, 0.22, 0.29, 0.14), 7);
    add(limb(ax, v, n, 0.52, 0.88, 0.22, 0.44, 1.18, 0.2, 0.08, 0.075), 7);
    melt(ball(ax - 0.53, v - 0.88, n - 0.4, 0.085), 0.03, 7);
  }
  if (n > -0.2) {
    const w = v - 0.16, d = disc(x, w, 0.65, 0.57);
    add(egg(x, w, n - 0.12, 0.8, 0.7, 0.42), 0);
    // Window: fur in the lower half, smoked glass above it.
    carve(max(d, 0.2 - n), 0.02, 9);
    add(egg(x, w + 0.18, n - 0.2, 0.64, 0.42, 0.36), 4);
    melt(egg(ax - 0.17, w + 0.2, n - 0.54, 0.21, 0.17, 0.16), 0.05, 5);
    melt(egg(x, w + 0.36, n - 0.44, 0.2, 0.12, 0.14), 0.05, 5);
    carve(tube(ax, w, n, [0, -0.12, 0.72, 0.02, 0.03, -0.26, 0.68, 0.024, 0.24, -0.34, 0.58, 0.02]), 0.02, 9);
    add(max(egg(x, w - 0.02, n - 0.26, 0.64, 0.56, 0.38), -0.03 - w), 2);
    add(egg(x, w + 0.05, n - 0.68, 0.11, 0.075, 0.07), 6);
    if (material() === 2) paint(poly(ax, w, [0.1, 0.0, 0.46, 0.02, 0.48, 0.2, 0.3, 0.15]), 3);
    add(hypot(d - 0.02, n - 0.42) - 0.065, 1);
    // A ribbed hose under the helmet.
    const e = disc(x, w, 0.77, 0.69);
    if (w < -0.1) add(hypot(e, n - 0.36) - 0.065 - 0.02 * sin(atan2(x, w) * 34), 9);
    // Chest: a buckle with two holes, a plate below it.
    if (v < -0.4) {
      paint(max(rect(x, v + 0.7, 0.42, 0.13, 0.05), -n), 11);
      add(box(x, v + 0.64, n - 0.38, 0.16, 0.09, 0.09, 0.05), 8);
      carve(ball(ax - 0.07, v + 0.63, n - 0.49, 0.035), 0.01, 9);
      add(box(x, v + 0.88, n - 0.3, 0.2, 0.08, 0.07, 0.02), 8);
    }
    // Arms: short tubes that end in clear mitts.
    if (v > 0.2) return dist();
    add(limb(ax, v, n, 0.84, -0.3, 0.1, 0.72, -0.58, 0.48, 0.2, 0.2), 0);
    add(ring(ax - 0.71, v + 0.61, n - 0.55, 0.18, 0.045), 1);
    add(egg(ax - 0.71, v + 0.62, n - 0.58, 0.18, 0.18, 0.18), 10);
    if (material() === 10) carve(limb(abs(ax - 0.7) - 0.06, v, n, 0, -0.62, 0.76, 0, -0.84, 0.64, 0.022), 0.03, 10);
  }
  return dist();
}, { step: 0.62, defaults: { glass: '#1b1a1d', eye: '#f1efec', nose: '#17151a', hose: '#201e22' } });

// --- Artkey: Shito -------------------------------------------------------------------------------
// A little ninja as round as a loaf: two dots for eyes in the gap between hood and scarf, a forehead plate
// with a hatched square on it and a sash knotted on one side.

model('5d799bf5', 'Artkey', 'Shito', 'body skin eye plate mark sash', { skin: 'body', eye: 'body', plate: 'body', mark: 'eye', sash: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(cap(x, y, z, 0.92, 0.32, 0, 1.4), egg(x, y - 0.04, z - 0.3, 1.24, 1.2, 1.1), 0.12), n - 0.6, 0.35), 0);
  const base = dist();
  if (n > 0.2) {
    // The scarf lies deeper than the hood, in folds that hang from side to side.
    const inner = poly(x, v, [-0.62, 0.34, -0.3, 0.5, 0.3, 0.5, 0.62, 0.34, 0.76, 0.0, 0.74, -0.7, -0.74, -0.7, -0.76, 0.0]) - 0.05;
    sink(inner, 0.05, 0, 0.03);
    const hole = rect(x, v - 0.05 - 0.12 * x * x, 0.66, 0.28, 0.24);
    if (inner < 0 && v < 0) melt(max(hypot(hole - 0.17, base + 0.09) - 0.07, v + 0.02), 0.08, 0);
    sink(hole, 0.11, 1, 0.07);
    if (hole < 0) add(ball(ax - 0.31, v - 0.04, base + 0.1, 0.095), 2);
    // Plate.
    const p = rect(x, v - 0.45 + 0.14 * x * x, 0.4, 0.15, 0.1);
    add(smax(p, abs(base + 0.01) - 0.06, 0.03), 3);
    if (material() === 3 && base > 0) {
      paint(hypot(ax - 0.29, v - 0.44) - 0.04, 4);
      paint(abs(rect(x, v - 0.46, 0.11, 0.09)) - 0.017, 4);
      paint(max(abs(x + v - 0.46) - 0.02, rect(x, v - 0.46, 0.1, 0.08)), 4);
    }
  }
  // Sash with its knot and two loose ends.
  const h = z - 0.56;
  add(smax(base - 0.05, abs(h) - 0.13, 0.07), 5);
  if (y < -0.5) {
    add(egg(x + 0.36, y + 0.98, z - 0.56, 0.12, 0.1, 0.13), 5);
    add(limb(x, y, z, -0.4, -1.0, 0.5, -0.62, -1.02, 0.22, 0.05, 0.11), 5);
    add(limb(x, y, z, -0.32, -1.0, 0.5, -0.12, -1.04, 0.2, 0.05, 0.11), 5);
  }
  return dist();
}, { step: 0.65 });

// --- Artkey: Penguin -----------------------------------------------------------------------------
// A penguin sitting down in a bad mood: heavy lids, a small beak, a belly like a cushion and its feet up at the corners.

const artPenguin = (block) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  if (block) add(smax(wedge(x, y, z, 0.88, 0.36, 1.26, 0.34, 0.34), egg(x, v, n + 0.4, 1.36, 1.3, 1.1), 0.16), 0);
  else add(smax(smax(cap(x, y, z, 0.7, 0.36, 0, 1.52), egg(x, y - 0.06, z - 0.34, 1.13, 1.14, 1.18), 0.26), n - 0.42, 0.3), 0);
  // Flippers end in a point halfway down.
  add(limb(ax, v, n, 0.7, 0.36, 0.02, 0.96, -0.2, 0.12, 0.17, 0.17), 0);
  melt(limb(ax, v, n, 0.98, -0.2, 0.12, 1.0, -0.5, 0.18, 0.17, 0.05), 0.04, 0);
  if (n > 0) {
    // Face in two round halves that meet in a peak.
    const f = min(disc(ax - 0.29, v - 0.48, 0.38, 0.36), rect(x, v - 0.29, 0.65, 0.26, 0.14));
    raise(f, 0.035, 1, 0.05);
    const e = (ax - 0.31) * 0.96 + (v - 0.42) * 0.28, w = (v - 0.42) * 0.96 - (ax - 0.31) * 0.28;
    melt(egg(e, w - 0.05, n - 0.4, 0.19, 0.2, 0.14), 0.03, 1);
    add(egg(e, w + 0.03, n - 0.44, 0.155, 0.125, 0.13), 3);
    add(max(egg(e, w - 0.02, n - 0.45, 0.19, 0.17, 0.15), -w - 0.0), 4);
    // Belly, with a crease above it.
    add(smax(egg(x, v + (block ? 0.38 : 0.5), n - 0.18, 0.92, block ? 0.46 : 0.6, 0.47), rect(x, v + (block ? 0.38 : 0.52), 0.83, block ? 0.34 : 0.52, 0.3), 0.08), 2);
    add(limb(x, v, n, 0, 0.24, 0.48, 0, 0.1, 0.64, 0.11, 0.045), 5);
    // Feet: a pad with three toes that point up.
    add(egg(ax - 0.74, v + 0.8, n - 0.42, 0.22, 0.21, 0.18), 6);
    for (let i = -1; i < 2; i++) melt(limb(ax, v, n, 0.74 + 0.08 * i, -0.76, 0.46, 0.74 + 0.15 * i, -0.56 - 0.05 * abs(i), 0.54, 0.12, 0.06), 0.05, 6);
  }
  return dist();
};

model('3db18787', 'Artkey', 'Penguin', 'body face belly eye lid beak foot', { face: 'body', belly: 'face', lid: 'face', beak: 'body', foot: 'beak' }, artPenguin(false), { step: 0.65, defaults: { eye: '#17151a' }, shapes: {
  square: { map: artPenguin(true), of: (name) => name === '(Unknown)' },
} });

// --- Artkey: 51RIUS Nomnom -----------------------------------------------------------------------
// A glassy cat built like a gorilla, head thrown back: its belly is one big square mouth with a switch in it,
// headphones over the ears and two heavy arms hanging down to the desk.

model('9112bf30', 'Artkey', '51RIUS Nomnom', 'body stripe arm hand ear inner ring wall switch slot pod light', { stripe: 'body', arm: 'body', hand: 'arm', ear: 'ring', pod: 'ring', slot: 'ring', light: 'inner' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(egg(x, y + 0.02, z - 0.66, 0.78, 0.8, 0.86), n - 0.62, 0.3), 0);
  melt(egg(x, y + 0.06, z - 0.22, 0.8, 0.84, 0.42), 0.2, 0);
  // Arms, then fists with four fingers.
  add(tube(ax, v, n, [0.6, 0.22, 0.1, 0.2, 0.9, 0.12, 0.14, 0.23, 0.98, -0.2, 0.3, 0.22]), 2);
  melt(limb(ax, v, n, 0.98, -0.26, 0.32, 0.92, -0.58, 0.46, 0.22, 0.29), 0.05, 3);
  if (n > 0.2 && v < -0.3) for (let i = 0; i < 4; i++) melt(limb(ax, v, n, 0.73 + 0.12 * i, -0.6, 0.7, 0.71 + 0.11 * i, -0.86, 0.58, 0.09, 0.08), 0.015, 3);
  if (v > 0.2) {
    // Head: muzzle at the very top, the chin running into the belly.
    melt(egg(x, v - 0.72, n - 0.34, 0.58, 0.4, 0.44), 0.1, 0);
    melt(egg(ax - 0.16, v - 0.92, n - 0.62, 0.22, 0.17, 0.16), 0.05, 0);
    if (material() === 0) paint(max(line(ax, v, 0.36, 1.1, 0.5, 0.72, 0.07), 0.1 - n), 1);
    add(egg(x, v - 1.02, n - 0.72, 0.09, 0.06, 0.06), 0);
    if (n > 0.4) sink(min(line(x, v, -0.08, 0.68, 0.3, 0.7, 0.045), line(x, v, -0.36, 0.63, -0.24, 0.65, 0.045)), 0.05, 9, 0.02);
    const g = poly(ax, v, [0.3, 0.86, 0.47, 1.1, 0.62, 0.82]) - 0.09;
    add(smax(g, abs(n - 0.04) - 0.08, 0.08), 4);
    paint(max(g + 0.055, 0.04 - n), 5);
    // Headphones.
    const q = hypot(v - 0.56, n - 0.24);
    add(smax(q - 0.26, abs(ax - 0.68) - 0.12, 0.06), 10);
    paint(max(q - 0.17, 0.74 - ax), 11);
  }
  if (n > 0) {
    // The mouth: a square funnel in a thick black rim.
    const w = v - 0.02, m = rect(x, w, 0.54, 0.4, 0.2), k = 0.45 * max(0, 0.6 - n);
    carve(max(m + k, 0.16 - n) * 0.9, 0.02, 7);
    add(hypot(m - 0.02, n - 0.6) - 0.06, 6);
    add(box(abs(x) - 0.14, abs(w) - 0.4, n - 0.66, 0.1, 0.045, 0.06, 0.03), 9);
    // The switch: a clear housing with a dark well.
    add(max(box(x, w, n - 0.3, 0.24, 0.2, 0.16, 0.04), -box(x, w, n - 0.46, 0.13, 0.11, 0.12)), 8);
    if (max(ax - 0.14, abs(w) - 0.12, n - 0.4) < 0) paint(-1, 9);
    // Lines on the belly.
    if (v < -0.42) { const g = line(x, v, -0.1, -0.68, 0.28, -0.66, 0.07); raise(g, 0.04, 0, 0.03); }
  }
  return max(dist(), -z);
}, { step: 0.62, defaults: { ring: '#2a282c', wall: '#6a6460', switch: '#d8dedc' } });

// --- Artkey: Burrito ------------------------------------------------------------------------------------
// A dog's head, round as a ball and all fur: no eyes, just a big rough nose under a tuft of hair, a wide
// muzzle with one tooth out, and a headband with a bone tied to it.

const BURRITO_NOSE = [-0.55, 0.2, -0.33, 0.35, 0, 0.4, 0.31, 0.37, 0.55, 0.18, 0.48, 0.07, 0.27, 0.02, 0.22, -0.12, 0.03, -0.2, -0.18, -0.15, -0.29, 0, -0.48, 0.09];

model('91a6d34b', 'Artkey', 'Burrito', 'body cheek tuft band bone knot ear nose muzzle tooth tip dot mouth', { cheek: 'body', tuft: 'body', ear: 'cheek', knot: 'band', tip: 'dot', mouth: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S + 0.08, n = Z * C - y * S;
  begin();
  const skin = egg(x, y, z - 0.28, 1.05, 1.07, 1.12), lip = -0.4 + 0.3 * x * x;
  add(smax(skin, -z, 0.05), 0);
  if (dist() > 0.4) return dist() - 0.3;
  paint(max(y - 0.12, v - 0.45), 1);
  // Hair combed down the cheeks and across the top of the head.
  if (dist() < 0.06) swell(0.017 * sin((v < 0.55 ? ax - 0.8 * y : y + 0.4 * x * x) * 30 + 6 * noise(x * 2.4, y * 2.4, z * 2.4, 4)));
  if (n > -0.2) {
    add(smax(rect(x, v + 0.78, 0.7, 0.88, 0.5), skin - 0.045, 0.05), 8);
    add(smax(max(rect(x, v + 0.2, 0.7, 0.32, 0.26), lip + 0.03 - v), skin - 0.115, 0.09), 8);
    paint(max(abs(v - lip) - 0.035, ax - 0.62, skin - 0.12), 12);
    if (v < 0) {
      carve(limb(x, v, skin, 0.02, -0.1, 0.125, 0.02, -0.4, 0.125, 0.035), 0.02, 12);
      for (const s of [-0.2, 0.2]) carve(min(ball(x - s, v + 0.2, skin - 0.125, 0.03), ball(x - s * 1.5, v + 0.13, skin - 0.125, 0.03)), 0.01, 12);
    }
    raise(max(disc(x, v - 0.37, 0.56, 0.2), 0.24 - v), 0.1, 2, 0.08);
    if (material() === 2 && dist() < 0.05) swell(0.016 * sin(atan2(x, v - 0.12) * 24));
    raise(abs(v - 0.62 + 0.34 * x * x) - 0.07, 0.06, 3, 0.04);
    if (ax < 0.9 && abs(v - 0.05) < 0.7) add(smax(poly(x, v + 0.05, BURRITO_NOSE), abs(skin - 0.1) - 0.17, 0.12) - (dist() < 0.06 ? 0.03 * noise(x * 14, v * 14, n * 14, 6) : 0), 7);
    // Bone and its knot, a tooth over the lip and two spots beside it.
    const p = (x - 0.36) * 0.77 - (v - 0.67) * 0.64, q = (x - 0.36) * 0.64 + (v - 0.67) * 0.77, o = n - 0.5;
    add(min(limb(p, q, o, -0.17, 0, 0, 0.17, 0, 0, 0.065), ball(abs(p) - 0.22, abs(q) - 0.08, o, 0.095)), 4);
    add(limb(p, q, o, 0, -0.15, -0.02, 0, 0.1, 0.07, 0.055), 5);
    add(egg((x + 0.42) * 0.9 - (v + 0.42) * 0.4, (v + 0.42) * 0.9 + (x + 0.42) * 0.4, skin - 0.09, 0.16, 0.13, 0.09), v < -0.45 ? 10 : 9);
    add(min(ball(x - 0.53, v + 0.14, skin - 0.115, 0.095), ball(x - 0.38, v + 0.24, skin - 0.115, 0.095)), 11);
    add(egg(ax - 0.76, v - 0.35, n - 0.37, 0.23, 0.2, 0.18) - 0.008 * sin((v + x) * 30), 6);
  }
  return dist();
}, { step: 0.6 });

// --- Artkey: Chicken ------------------------------------------------------------------------------------
// A square pillow of a bird sitting on its own belly: a comb of lumps over the top edge, bead eyes with a
// cross cut into them, a round beak, short wings pressed to its sides and toes along the bottom.

model('5056983b', 'Artkey', 'Chicken', 'body comb eye beak hand foot', { comb: 'body', eye: 'body', beak: 'body', hand: 'beak', foot: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The block: broad, square and soft, its whole face leaning back.
  const block = smax(smax(box(x, v - 0.02, n + 0.5, 0.95 - 0.04 * v, 0.98, 0.92, 0.38), abs(y) - 1.02, 0.2), -z, 0.05);
  add(block, 0);
  if (n > 0) {
    // The belly swells out under a crease that arches up in the middle.
    const e = v + 0.32 + 0.12 * x * x;
    melt(smax(smax(block - 0.08, e, 0.26), 0.05 - n, 0.1), 0.03, 0);
    carve(hypot(e, block - 0.03) - 0.045, 0.04, 0);
    // Eyes and beak.
    const p = ax - 0.33, q = v - 0.28;
    add(egg(p, q, n - 0.44, 0.18, 0.18, 0.15), 2);
    carve(max(min(abs(p), abs(q)) - 0.022, hypot(p, q) - 0.16, 0.5 - n), 0.02, 2);
    add(egg(x, v + 0.1, n - 0.46, 0.18, 0.21, 0.2), 3);
    carve(max(abs(v + 0.17 - 0.8 * x * x) - 0.022, ax - 0.16, 0.5 - n), 0.02, 3);
    // Toes.
    for (const i of [-1, 0, 1]) add(limb(ax, v, n, 0.58 + 0.12 * i, -0.92, 0.4, 0.58 + 0.17 * i, -0.76 + 0.02 * i, 0.5, 0.09, 0.08), 5);
  }
  // Wings: flat and narrow at the shoulder, ending in a small hand.
  melt(tube(ax, v, n, [0.91, 0.3, 0.06, 0.05, 0.97, 0.02, 0.12, 0.09, 0.95, -0.2, 0.24, 0.13]), 0.05, 0);
  add(egg(ax - 0.9, v + 0.32, n - 0.34, 0.14, 0.13, 0.13), 4);
  if (ax > 0.7) carve(limb(ax, v, n, 0.9, -0.32, 0.48, 0.86, -0.48, 0.44, 0.015), 0.02, 4);
  // Comb.
  add(egg(x, v - 0.52, n - 0.42, 0.15, 0.14, 0.14), 1);
  add(egg(x, v - 0.69, n - 0.42, 0.18, 0.15, 0.2), 1);
  add(egg(x, v - 0.88, n - 0.37, 0.2, 0.16, 0.23), 1);
  add(egg(x, v - 1.05, n - 0.2, 0.19, 0.15, 0.22), 1);
  return max(dist(), -z);
}, { step: 0.6 });

// --- AsianJoyCo: the steamer basket ---------------------------------------------------------------------
// All of their dim sum sits in the same basket: thin bamboo walls, an aluminium band standing just clear
// of them and a slatted floor. It comes square or round.

const dimsumBasket = (x, y, z, q, wheel) => {
  add(slab(q, z, 0, 0.84, 0.05), 0);
  if (q > -0.12 && dist() < 0.05) {
    swell(0.013 * sin(z * 40 + 5 * noise(x * 1.4, y * 1.4, z * 3, 2)) * smooth(0.8, 0.66, z));
    if (wheel) swell(-0.03 * clamp(1 - abs(z - 0.24) / 0.035));
  }
  carve(slab(q + 0.1, z, 0.72, 2, 0.02), 0.02, 2);
  if (z < 0.78 && q < -0.1) {
    const s = y - 0.23 * round(y / 0.23);
    paint(max(0.088 - abs(s), 0.6 - z), 3);
  }
  add(slab(abs(q + 0.12) - 0.05, z, 0.6, 0.9, 0.035), 1);
};

const dimsumSquare = (x, y, z) => dimsumBasket(x, y, z, rect(x, y, 1.02, 1.02, 0.32), false);
const dimsumRound = (x, y, z) => dimsumBasket(x, y, z, hypot(x, y) - 1.03, true);

// Dumplings lean back a little, so that their pleats face the typist.
const dimsumLean = (y, z) => [(y - 0.06) * 0.93 - (z - 1.04) * 0.37, (z - 1.04) * 0.93 + (y - 0.06) * 0.37 + 1.04];

// --- AsianJoyCo: Mooncake ----------------------------------------------------------------------------------------------
// A baked mooncake with fluted walls and round corners. The mould left a medallion on top: eight petals with
// a hook in every corner one, round a sign made of one upright and three bars.

const MOONCAKE = [
  [0.25, 0.08, 0.73, 0.08, 0.7, 0.32, 0.54, 0.54, 0.2, 0.18, 0.25, 0.08], [0.38, 0.2, 0.6, 0.2, 0.55, 0.38, 0.45, 0.33],
  [0.05, 0.25, 0.4, 0.61, 0, 0.72], [0, 0, 0, 0.6], [0, 0, 0.15, 0], [0, 0.12, 0.15, 0.12],
];
const mooncakeSign = (u, w) => { let d = 9; for (const p of MOONCAKE) for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], 0.03)); return d; };

model('1a0a74e0', 'AsianJoyCo', 'Mooncake | 月饼', 'body crust stamp groove', { crust: 'body', stamp: 'crust', groove: 'crust' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), u = max(ax, ay), w = min(ax, ay);
  begin();
  // Two flutes and a corner to every half wall.
  const f = smin(smin(hypot(w < 0.29 ? w - 0.145 : w - 0.435, u - 0.81) - 0.165, hypot(ax - 0.65, ay - 0.65) - 0.36, 0.03), u - 0.9, 0.02);
  add(slab(f, z, 0, 0.95, 0.15), z > 0.74 ? 1 : 0);
  if (z > 0.7) {
    const m = rect(x, y, 0.88, 0.88, 0.72);
    add(slab(m, z, 0.6, 1.03, 0.07), 1);
    carve(slab(m + 0.08, z, 0.93, 2, 0.03), 0.02, 3);
    if (m < 0) add(slab(mooncakeSign(ax, ay), z, 0.8, 1.02, 0.04), 2);
  }
  return dist();
}, { step: 0.7 });

// --- AsianJoyCo: Jiaozi --------------------------------------------------------------------------------------------------
// A pleated dumpling standing across a square basket, its seam thrown into folds and flared at both ends.

const JIAOZI_FOLDS = [[-0.52, -0.64], [-0.12, -0.32], [0.17, 0.27], [0.43, 0.52]];

model('de92f743', 'AsianJoyCo', 'Jiaozi | Chinese Dumpling | 饺子', 'body ring slat gap dough', { slat: 'body' }, (x, y, z) => {
  begin();
  dimsumSquare(x, y, z);
  const floor = 0.73 - z;
  [y, z] = dimsumLean(y, z);
  const up = smooth(1.2, 1.6, z), top = 1.68 + 0.05 * x - 0.14 * x * x;
  let d = smin(egg(x, y, z - 1.06, 0.76, 0.56, 0.36), limb(x, y, z, -0.52, 0, 1.24, 0.52, 0, 1.24, 0.3), 0.2);
  if (d < 0.6) {
    const s = 0.07 * sin(x * 12 + 2) * up;
    d = smin(d, box(x, y - s, z - top + 0.25, 0.7 + 0.08 * up, 0.075, 0.25, 0.07), 0.2);
    d = smin(d, limb(x, y, z, -0.6, -0.02, 1.35, -0.77, -0.1, 1.54, 0.12, 0.1), 0.1);
    d = smin(d, limb(x, y, z, 0.6, 0, 1.35, 0.78, 0.02, 1.58, 0.12, 0.08), 0.1);
    for (const [a, b] of JIAOZI_FOLDS) {
      d = smax(d, -limb(x, y, z, a, -0.16, 1.68, b, -0.56, 1.22, 0.07, 0.02), 0.12);
      d = smax(d, -limb(x, y, z, a + 0.1, 0.18, 1.68, b + 0.1, 0.56, 1.22, 0.07, 0.02), 0.12);
    }
  }
  add(smax(d, floor, 0.05), 4);
  return dist();
}, { step: 0.65 });

// --- AsianJoyCo: Har Gow ---------------------------------------------------------------------------------------------------
// A shrimp dumpling in a round basket: a full, smooth belly drawn up into a ridge with a point at each end,
// the prawn showing pink through the bottom.

model('8d217edc', 'AsianJoyCo', 'Har Gow | Shrimp Dumpling | 虾饺', 'body ring slat gap dough', { slat: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  dimsumRound(x, y, z);
  const floor = 0.73 - z;
  [y, z] = dimsumLean(y, z);
  let d = smin(egg(x, y, z - 1.06, 0.76, 0.63, 0.37), egg(x, y, z - 1.3, 0.56, 0.3, 0.34), 0.22);
  if (d < 0.5) {
    // Soft pleats fan out from the middle of the ridge.
    d += 0.013 * cos(atan2(x, 1.9 - z) * 13) * smooth(0.1, 0.3, abs(y)) * smooth(0.95, 1.2, z);
    d = smin(d, limb(x, y, z, -0.46, 0, 1.56, 0.46, 0, 1.56, 0.07), 0.12);
    d = smin(d, limb(ax, y, z, 0.4, 0, 1.42, 0.65, 0.02, 1.68, 0.2, 0.05), 0.1);
  }
  add(smax(d, floor, 0.05), 4);
  return dist();
}, { step: 0.7 });

// --- AsianJoyCo: XLB -------------------------------------------------------------------------------------------------------
// A soup dumpling in a round basket: a plump dome gathered into a knot at the top, with folds that turn
// a little on their way down and are gone by halfway.

model('27cca100', 'AsianJoyCo', 'XLB | Soup Dumpling | 小笼包', 'body ring slat gap dough', { slat: 'body' }, (x, y, z) => {
  begin();
  dimsumRound(x, y, z);
  const r = hypot(x, y);
  let d = egg(x, y, z - 1.0, 0.79, 0.79, 0.62);
  if (d < 0.3) {
    const k = abs(sin((atan2(y, x) + 0.4 * r) * 4.5));
    d = smin(d, limb(x, y, z, 0, 0, 1.5, 0, 0, 1.7, 0.16, 0.06), 0.16);
    d += (0.02 * (1 - k) + 0.035 * (1 - k * k)) * smooth(0.03, 0.2, r) * smooth(0.8, 0.35, r) - 0.02;
  }
  add(d, 4);
  return dist();
}, { step: 0.65 });

// --- AsianJoyCo: Dan Tat ---------------------------------------------------------------------------------------------------
// An egg tart, still in its crimped foil cup, on a square basket: a fat ring of pastry round yellow custard.

model('480c9eb6', 'AsianJoyCo', 'Dan Tat | Egg Tart | 蛋塔', 'body ring slat gap foil pastry custard', { slat: 'body' }, (x, y, z) => {
  begin();
  dimsumSquare(x, y, z);
  const r = hypot(x, y), a = atan2(y, x);
  if (r < 1.1 && z > 0.5) {
    add(slab((r - 0.6 - 0.24 * (z - 0.73)) * 0.96 - 0.018 * sin(a * 24), z, 0.6, 1.36, 0.03), 4);
    if (material() === 4) paint(z - 0.77, 3);
    add(hypot(r - 0.75, z - 1.36) - 0.04, 4);
    add(smax(egg(r - 0.64, 0, z - 1.42, 0.12 + 0.014 * sin(a * 15), 1, 0.13), 1.35 - z - 0.02 * sin(a * 15), 0.04), 5);
    add(slab(r - 0.58, z, 1.2, 1.49 - 0.12 * r * r, 0.03), 6);
  }
  return dist();
}, { step: 0.6 });

// --- AsianJoyCo: Mantou ----------------------------------------------------------------------------------------------------
// A steamed bun on a square basket: a smooth roll of dough cut straight at the front, where it shows its spiral.

model('ac3ca66c', 'AsianJoyCo', 'Mantou | Steamed Bun | 馒头', 'body ring slat gap dough fold', { slat: 'body', fold: 'dough' }, (x, y, z) => {
  begin();
  dimsumSquare(x, y, z);
  // p comes out of the cut end, which faces the corner of the basket and leans back so that the spiral shows.
  const c = cos(0.72), s = sin(0.72), q = x * c + y * s, h = x * s - y * c + 0.04, k = z - 1.16, p = h * 0.86 + k * 0.51, w = k * 0.86 - h * 0.51;
  const d = smax(smax(egg(q, p, w, 0.68, 1, 0.54), p - 0.48, 0.13), -p - 0.62, 0.5);
  add(smax(d, 0.73 - z, 0.06), 4);
  if (p > 0.2) carve(coil(q, w * 1.28, (p - 0.49) * 0.8, 0.48, 2.2, 0.04, 0.3), 0.05, 5);
  return dist();
}, { step: 0.6 });

// --- AsianJoyCo: Feng Zhao -------------------------------------------------------------------------------------------------
// Braised chicken feet heaped in a white dish on a square basket: fat, glossy toes that all point the same way,
// a little oil round them and a scrap of green on top.

const FENGZHAO = [
  [0, 0.27, 1.36, 0.21, -0.24, 0, 1.32, 0.18, -0.46, -0.28, 1.13, 0.13],
  [0.28, 0.1, 1.34, 0.2, 0.12, -0.16, 1.29, 0.18, -0.07, -0.42, 1.12, 0.13],
  [0.48, 0.34, 1.24, 0.2, 0.48, 0.1, 1.22, 0.17, 0.4, -0.16, 1.1, 0.13],
  [-0.14, 0.42, 1.24, 0.17, -0.4, 0.2, 1.18, 0.14, -0.58, 0, 1.08, 0.1],
];

model('517c4938', 'AsianJoyCo', 'Feng Zhao | Chicken Feet |', 'body ring slat gap dish oil meat claw leaf', { slat: 'body', claw: 'meat' }, (x, y, z) => {
  begin();
  dimsumSquare(x, y, z);
  const r = hypot(x, y);
  if (z > 0.5 && r < 1.2) {
    add(slab((r - 0.52 - 0.8 * (z - 0.73)) * 0.78, z, 0.72, 1.02, 0.05), 4);
    carve(egg(x, y, z - 1.06, 0.69, 0.69, 0.16), 0.03, 4);
    add(slab(r - 0.66, z, 0.9, 0.98, 0.02), 5);
    let d = egg(x - 0.22, y - 0.38, z - 1.16, 0.4, 0.28, 0.4);
    for (const t of FENGZHAO) d = smin(d, tube(x, y, z, t), 0.035);
    if (d < 0.08) d -= 0.012 * sin((x * 0.6 + y) * 21 + 6 * noise(x * 4, y * 4, z * 4, 5));
    add(d, 6);
    add(limb(x, y, z, -0.42, -0.44, 1.0, -0.28, -0.52, 1.0, 0.07, 0.06), 7);
    add(egg((x + 0.08) * 0.8 + (y - 0.3) * 0.6, (y - 0.3) * 0.8 - (x + 0.08) * 0.6, z - 1.54, 0.22, 0.11, 0.05), 8);
  }
  return dist();
}, { step: 0.7 });

// --- AsianJoyCo: Dim Sum Teapot | 茶壶 -----------------------------------------------------------------
// A little porcelain teapot, set across the corner of the key: spout to the back left, handle to the front right.

const teapotC = cos(0.38), teapotS = sin(0.38);

model('31d2fdb3', 'AsianJoyCo', 'Dim Sum Teapot | 茶壶', 'body hole', {}, (X, y, Z) => {
  const x = (X + 0.05) / 0.94, z = Z / 0.94, p = x * teapotC - y / 0.94 * teapotS, q = x * teapotS + y / 0.94 * teapotC, r = hypot(p, q);
  begin();
  // A belly that is widest low down, a foot, and shoulders that end in the seat of the lid.
  add(smax(egg(p, q, z - 0.48, 0.87, 0.87, 0.68), max(-z, z - 1.02), 0.06), 0);
  add(smax(r - 0.69, max(-z, z - 0.3), 0.08), 0);
  melt(smax(r - 0.62, abs(z - 0.98) - 0.09, 0.08), 0.06, 0);
  carve(ring(p, q, z - 1.09, 0.54, 0.035), 0.03, 0);
  melt(egg(p, q, z - 1.03, 0.5, 0.5, 0.1), 0.03, 0);
  // The knob, and the hole that lets the steam out.
  melt(egg(p, q, z - 1.28, 0.235, 0.235, 0.17), 0.05, 0);
  carve(limb(p, q, z, 0.24, -0.27, 0.9, 0.24, -0.27, 1.3, 0.035), 0.02, 1);
  // Spout.
  melt(tube(p, q, z, [-0.56, 0, 0.36, 0.32, -0.83, 0, 0.68, 0.235, -0.96, 0, 0.98, 0.18, -1.04, 0, 1.14, 0.19]), 0.12, 0);
  carve(limb(p, q, z, -1.0, 0, 1.04, -1.12, 0, 1.46, 0.09, 0.17), 0.03, 1);
  // Handle, thick where it leaves the shoulder.
  melt(tube(p, q, z, [0.66, 0, 0.84, 0.15, 0.98, 0, 0.99, 0.15, 1.2, 0, 0.92, 0.135, 1.27, 0, 0.66, 0.11, 1.16, 0, 0.38, 0.09, 0.78, 0, 0.24, 0.1]), 0.05, 0);
  return dist() * 0.94;
}, { step: 0.8, defaults: { hole: '#8c8f94' } });

// --- KB Keycraft: The Block ----------------------------------------------------------------------------
// A plain square key with a broad top, used as a canvas.

model('3ecd1f41', 'KB Keycraft', 'The Block', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.02, 0.05, 0.9), 0);
  return dist();
}, { step: 0.8 });

// --- KB Keycraft: Jupi ---------------------------------------------------------------------------------
// A glum, toad-like idol: a tall smooth key with two lids bulging up at the back, round eyes with a dimple in them,
// and a huge drooping mouth like a dish, with the tongue lying in the middle.

const jupiC = cos(0.32), jupiS = sin(0.32);

model('5c5fe610', 'KB Keycraft', 'Jupi', 'body eye pupil tongue mouth', { pupil: 'eye', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * jupiC + (z - 1.0) * jupiS, n = (z - 1.0) * jupiC - y * jupiS;
  begin();
  add(smax(cap(x, y, z, 0.76, 0.22, 0, 1.45), n - 0.06 + 0.12 * x * x + 0.07 * v * v, 0.22), 0);
  if (n > -0.3) {
    // Lids curl round the eyes from the nose to the temples; the right one stands higher.
    const e = x > 0 ? 1 : 0, r = hypot(ax - 0.43, v - 0.42);
    melt(tube(ax, v, n, e ? [0.12, 0.42, 0.02, 0.09, 0.18, 0.66, 0.12, 0.13, 0.42, 0.76, 0.14, 0.14, 0.64, 0.64, 0.02, 0.11, 0.7, 0.4, -0.06, 0.07]
      : [0.12, 0.36, 0.04, 0.09, 0.22, 0.6, 0.08, 0.13, 0.44, 0.7, 0.06, 0.13, 0.64, 0.6, -0.02, 0.1, 0.7, 0.4, -0.08, 0.07]), 0.12, 0);
    carve(egg(ax - 0.43, v - 0.43, n - 0.1, 0.21, 0.2, 0.13), 0.08, 0);
    melt(limb(x, v, n, 0, 0.42, -0.02, 0, 0.02, 0.0, 0.1, 0.13), 0.14, 0);
    // The mouth: a rim, a dish, a thick upper lip.
    const m = v + 0.36 + 0.42 * x * x, d = disc(x, m, 0.6, 0.27);
    melt(hypot(d, n + 0.06 * x * x) - 0.1, 0.08, 0);
    melt(limb(ax, m, n, 0, 0.28, 0.06, 0.42, 0.2, 0.0, 0.115, 0.08), 0.08, 0);
    carve(egg(x, m + 0.01, n - 0.07, 0.58, 0.24, 0.22), 0.04, 4);
    add(egg(x, m + 0.06, n + 0.11, 0.15, 0.13, 0.08), 3);
    add(smax(egg(ax - 0.43, v - 0.42, n - 0.0, 0.16, 0.16, 0.11), 0.05 - r, 0.02), 1);
    add(egg(ax - 0.43, v - 0.42, n - 0.02, 0.085, 0.085, 0.05), 2);
  }
  return dist();
}, { step: 0.75 });

// The other KB Keycraft faces lean back less than most: v runs up them from edge to edge, n comes out.
const keycraftC = cos(0.58), keycraftS = sin(0.58), keycraftZ = 0.72;
const keycraftV = (y, z) => (y * keycraftC + (z - keycraftZ) * keycraftS + 0.1) / 1.12;
const keycraftBlock = (x, y, z, top, soft, cut, k) => smax(cap(x, y, z, top, soft, 0, 1.5), (z - keycraftZ) * keycraftC - y * keycraftS - cut, k);

// --- KB Keycraft: Mong V2 ------------------------------------------------------------------------------
// An ape with one eye bigger than the other. Wrinkles run round both like ripples; a heavy brow presses on the small
// one. Below, a round muzzle with open nostrils and a wide, closed smile.

/** Bags and wrinkles round an eye. */
const mongLobe = (p, q, n, a, b, c, m) => { const d = egg(p, q, n, a, b, c); melt(d, 0.1, m); return hypot(p / a, q / b); };

model('5409ce20', 'KB Keycraft', 'Mong V2', 'body face mask eye muzzle lip', { face: 'body', mask: 'face', muzzle: 'face', lip: 'muzzle' }, (x, y, z) => {
  const v = keycraftV(y, z), n = (z - keycraftZ) * keycraftC - y * keycraftS;
  begin();
  add(smax(keycraftBlock(x, y, z, 0.9, 0.1, 0.02, 0.12), v - 0.8 - 0.1 * abs(x), 0.1), 0);
  if (dist() < 0.05) swell(0.035 * noise(x * 11, y * 5, z * 5, 5));
  if (n > -0.4) {
    melt(egg(x, v - 0.3, n + 0.02, 0.5, 0.6, 0.28), 0.1, 1);
    const e = x > 0.03, p = e ? x - 0.53 : x + 0.52, q = e ? v - 0.47 : v - 0.4;
    const r = mongLobe(p, q + (e ? 0.02 : 0.04), n + 0.02, e ? 0.5 : 0.48, e ? 0.68 : 0.6, e ? 0.38 : 0.32, 2);
    const t = hypot(p, q);
    if (dist() < 0.08 && material() === 2) swell(0.045 * cos(max(0, t - 0.2) * 44) * smooth(0.18, 0.28, t) * smooth(1.05, 0.85, r));
    carve(egg(p, q, n - 0.36, e ? 0.27 : 0.23, e ? 0.27 : 0.2, 0.22), 0.05, 2);
    add(egg(p, q, n - 0.2, e ? 0.24 : 0.2, e ? 0.24 : 0.18, 0.17), 3);
    if (!e) melt(tube(x, v, n, [-0.88, 0.68, 0.14, 0.1, -0.6, 0.67, 0.3, 0.14, -0.34, 0.55, 0.34, 0.14, -0.16, 0.38, 0.28, 0.08]), 0.05, 2);
    // Muzzle.
    if (v < 0.35) {
      melt(egg(x, v + 0.1, n - 0.2, 0.4, 0.32, 0.34), 0.1, 4);
      melt(egg(x, v + 0.52, n - 0.14, 0.68, 0.44, 0.44), 0.08, 4);
      melt(ring(abs(x) - 0.17, v + 0.06, n - 0.5, 0.1, 0.06), 0.05, 4);
      carve(egg(abs(x) - 0.16, v + 0.08, n - 0.58, 0.06, 0.08, 0.12), 0.03, 4);
      const m = v + 0.58 - 0.38 * x * x;
      melt(hypot(m - 0.09, n - 0.53 + 0.4 * x * x, max(0, abs(x) - 0.48)) - 0.06, 0.06, 4);
      melt(hypot(m + 0.1, n - 0.5 + 0.4 * x * x, max(0, abs(x) - 0.4)) - 0.08, 0.06, 5);
      carve(max(abs(m) - 0.028, abs(x) - 0.58, 0.2 - n), 0.03, 5);
    }
  }
  return dist();
}, { step: 0.6 });

// --- KB Keycraft: Mong V1 ------------------------------------------------------------------------------
// The same uneven stare on a baboon: a long square muzzle with the nose halfway down, creases across the bridge,
// and cheeks of short fur.

model('cd009f9a', 'KB Keycraft', 'Mong V1', 'body muzzle nose eye', { muzzle: 'body' }, (x, y, z) => {
  const v = keycraftV(y, z), n = (z - keycraftZ) * keycraftC - y * keycraftS, ax = abs(x);
  begin();
  add(smax(keycraftBlock(x, y, z, 0.92, 0.24, 0.06, 0.2), v - 0.86 - 0.08 * x, 0.2), 0);
  if (v < 0 && dist() < 0.08) swell(0.055 * noise(x * 12, y * 5, z * 5, 5));
  if (n > -0.4) {
    melt(egg(x, v - 0.4, n + 0.02, 0.5, 0.56, 0.28), 0.1, 0);
    const e = x > 0.0, p = e ? x - 0.53 : x + 0.54, q = e ? v - 0.42 : v - 0.36;
    const r = mongLobe(p, q + (e ? 0.08 : 0.06), n - 0.04, e ? 0.46 : 0.45, e ? 0.7 : 0.6, e ? 0.38 : 0.3, 0);
    const t = hypot(p, q);
    if (dist() < 0.08 && v > -0.4) swell(0.045 * cos(max(0, t - 0.2) * 42) * smooth(0.2, 0.3, t) * smooth(1.08, 0.86, r));
    carve(egg(p, q, n - 0.38, e ? 0.27 : 0.23, e ? 0.27 : 0.19, 0.22), 0.05, 0);
    add(egg(p, q, n - 0.22, e ? 0.23 : 0.19, e ? 0.23 : 0.16, 0.16), 3);
    if (!e) melt(tube(x, v, n, [-0.86, 0.66, 0.12, 0.1, -0.6, 0.64, 0.3, 0.14, -0.34, 0.54, 0.34, 0.14, -0.16, 0.4, 0.3, 0.09]), 0.05, 0);
    if (v < 0.42) {
      // Creases over the bridge, then the muzzle, squarer and wider towards the lips.
      melt(box(x, v - 0.26, n - 0.18, 0.26, 0.2, 0.18, 0.08), 0.08, 0);
      if (v > 0.1 && ax < 0.3) carve(max(abs(v - 0.27 - 0.09 * round((v - 0.27) / 0.09)) - 0.012, 0.3 - n, ax - 0.27), 0.03, 0);
      const w = 0.4 - 0.08 * v;
      melt(box(x, v + 0.4, n - 0.2 + 0.1 * v, w, 0.56, 0.34, 0.24), 0.1, 1);
      const m = v + 0.74 - 0.45 * x * x;
      melt(egg(x, v + 0.89, n - 0.28, 0.42, 0.13, 0.27), 0.05, 1);
      if (n > 0.25) {
        carve(max(abs(m) - 0.026, ax - 0.4, 0.3 - n), 0.03, 1);
        carve(max(ax - 0.018, abs(v + 0.56) - 0.18), 0.03, 1);
        for (let i = 0; i < 4; i++) carve(ball(ax - 0.35 - 0.03 * (i % 2), v + 0.12 + 0.12 * i, n - 0.48, 0.035), 0.02, 1);
      }
      add(smax(egg(x, v + 0.22, n - 0.54, 0.2, 0.2, 0.14), ax * 0.8 - 0.62 * (v + 0.44), 0.06), 2);
    }
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#22242c', eye: '#1c1c22' } });

// --- KB Keycraft: M33co --------------------------------------------------------------------------------
// A lion in the wreck of a mask: thick locks swept over the top and down both sides, one scowling eye, one eye in a
// round housing, and a muzzle built of plates with a filter at each corner.

const m33coNose = [-0.25, 0.1, 0.25, 0.1, 0.2, -0.02, 0.09, -0.22, -0.09, -0.22, -0.2, -0.02];
const m33coPanel = [-0.1, -0.2, 0.1, -0.2, 0.17, -0.44, 0.26, -0.6, -0.26, -0.6, -0.17, -0.44];

model('9688dc24', 'KB Keycraft', 'M33co', 'body face mask nose eye pupil plate lens dot tie', { face: 'body', mask: 'face', nose: 'mask', plate: 'face', lens: 'eye', pupil: 'eye', dot: 'lens', tie: 'body' }, (x, y, z) => {
  const v = keycraftV(y, z), n = (z - keycraftZ) * keycraftC - y * keycraftS, ax = abs(x);
  begin();
  add(keycraftBlock(x, y, z, 0.9, 0.22, 0.02, 0.2), 0);
  const f = rect(x, v - 0.06, 0.66, 0.76, 0.5);
  // The mane: a roll round the face, twisted into locks, open under the chin.
  if (n > -0.75) {
    melt(max(hypot(max(0, abs(f - 0.1) - 0.05), n - 0.06) - 0.18, 0.42 - ax + 0.6 * max(0, v + 0.9), -n - 0.6), 0.08, 0);
    melt(egg(x + 0.1, v - 0.86, n - 0.08, 0.66, 0.22, 0.26), 0.1, 0);
  }
  if (dist() < 0.12 && f > -0.08) {
    const a = atan2(x + 0.1, v - 0.1);
    swell(0.045 * cos(f * 15 + a * 5 + 1.4 * noise(x * 3, v * 3, 1, 3)) + 0.012 * cos(f * 42 + a * 14));
  }
  if (n > -0.3) {
    add(smax(egg(x, v - 0.06, n + 0.02, 0.76, 0.86, 0.36), f - 0.03, 0.05), 1);
    if (v < -0.6) add(smax(egg(x, v + 0.7, n, 0.44, 0.36, 0.22), -1.05 - v, 0.05), 1);
    // Left eye under an angry brow.
    carve(egg(x + 0.4, v - 0.3, n - 0.42, 0.2, 0.13, 0.18), 0.05, 1);
    add(ball(x + 0.41, v - 0.31, n - 0.22, 0.155), 4);
    paint(max(hypot(x + 0.38, v - 0.31) - 0.065, 0.22 - n), 5);
    add(tube(x, v, n, [-0.66, 0.52, 0.24, 0.07, -0.42, 0.5, 0.36, 0.085, -0.14, 0.32, 0.4, 0.075]), 1);
    // Right eye in its housing, a plate over the cheek.
    add(smax(poly(x, v, [0.24, 0.2, 0.72, 0.3, 0.8, -0.1, 0.62, -0.42, 0.3, -0.1]) - 0.04, abs(n - 0.12) - 0.18, 0.06), 6);
    if (material() === 6 && v < 0.1) swell(-0.03 * (cos((v + 0.3 * x) * 42) > 0.4 ? 1 : 0));
    const r = hypot(x - 0.44, v - 0.34);
    add(smax(r - 0.31, abs(n - 0.16) - 0.2, 0.05), 6);
    add(hypot(r - 0.25, n - 0.36) - 0.055, 6);
    carve(max(r - 0.2, 0.22 - n), 0.02, 6);
    add(ball(x - 0.44, v - 0.34, n - 0.22, 0.165), 7);
    paint(max(hypot(x - 0.43, v - 0.33) - 0.07, 0.25 - n), 8);
    // The mask.
    if (v < 0.25) {
      melt(smax(egg(x, v + 0.42, n - 0.1, 0.6, 0.42, 0.42), -v - 0.86, 0.06), 0.03, 2);
      add(smax(poly(x, v, m33coNose) - 0.02, n - 0.56 - 0.5 * v, 0.06), 3);
      add(smax(poly(x, v, m33coPanel) - 0.02, abs(n - 0.42) - 0.16, 0.05), 2);
      add(smax(rect(x, v + 0.74, 0.27, 0.12, 0.05), abs(n - 0.34) - 0.17, 0.05) + (abs(every(x, 2, 0.18)) < 0.02 && ax < 0.13 ? 0.05 : 0), 2);
      const h = hypot(ax - 0.44, v + 0.46), q = n - 0.24;
      add(smax(h - 0.18, abs(q) - 0.24, 0.05), 2);
      carve(max(abs(h - 0.115) - 0.025, 0.14 - q), 0.02, 2);
    }
  }
  // Locks tied together at the shoulders.
  add(smax(egg(ax - 0.78, v + 0.66, n - 0.06, 0.22, 0.2, 0.26) - 0.016 * cos((v + 0.3 * ax) * 56), abs(v + 0.66) - 0.12, 0.03), 9);
  return dist();
}, { step: 0.55 });

// --- KB Keycraft: Wibby --------------------------------------------------------------------------------
// A square little rodent: big blank eyes, buck teeth in a pleased smile, three points of fur on each cheek,
// and a quiff of fat locks that part over the forehead.

// Locks: from the root at the edge to the tip on the forehead, x and v and thickness for three points.
const wibbyLocks = [
  [-0.95, 0.66, 0.12, -0.88, 0.54, 0.13, -0.74, 0.42, 0.05, 0], [-0.82, 0.88, 0.16, -0.62, 0.73, 0.19, -0.32, 0.42, 0.07, 1], [0.46, 0.96, 0.18, 0.4, 0.75, 0.17, 0.26, 0.42, 0.07, 1],
  [0.08, 1.0, 0.18, 0.13, 0.8, 0.17, 0.08, 0.46, 0.05, 0], [0.74, 0.88, 0.16, 0.68, 0.72, 0.16, 0.54, 0.46, 0.06, 0], [0.94, 0.72, 0.12, 0.9, 0.6, 0.13, 0.78, 0.4, 0.05, 0],
  [-0.48, 0.96, 0.19, -0.24, 0.8, 0.22, -0.02, 0.24, 0.05, 0],
];
// Points of fur: from the cheek outwards.
const wibbyFur = [[0.62, -0.26, 0.16, 1.0, -0.16, 0.05], [0.6, -0.46, 0.17, 1.02, -0.42, 0.05], [0.54, -0.68, 0.17, 0.98, -0.7, 0.05], [0.84, 0.14, 0.1, 1.0, 0.28, 0.04]];

model('98d97c56', 'KB Keycraft', 'Wibby', 'body face muzzle hair lock cheek eye nose tooth', { face: 'body', muzzle: 'face', hair: 'body', lock: 'hair', cheek: 'body' }, (x, y, z) => {
  const v = keycraftV(y, z), n = (z - keycraftZ) * keycraftC - y * keycraftS, ax = abs(x);
  begin();
  add(keycraftBlock(x, y, z, 0.92, 0.16, 0.04, 0.16), 0);
  if (n > -0.5) {
    melt(egg(x, v + 0.08, n + 0.06, 0.88, 0.94, 0.34), 0.06, 1);
    melt(egg(x, v + 0.5, n - 0.14, 0.7, 0.46, 0.28), 0.12, 1);
    add(smax(egg(x, v - 0.66, n - 0.0, 0.94, 0.5, 0.26), 0.46 - v + 0.3 * abs(ax - 0.44), 0.04), 3);
    for (const [a, b, r, c, d, s] of wibbyFur) melt(limb(ax, v, n, a, b, 0.18, c, d, 0.02, r, s), 0.03, 5);
    if (n > 0) {
      add(egg(ax - 0.49, v - 0.07, n - 0.22, 0.25, 0.31, 0.16), 6);
      melt(egg(x, v + 0.52, n - 0.28, 0.42, 0.4, 0.27), 0.05, 2);
      melt(egg(ax - 0.17, v + 0.36, n - 0.36, 0.23, 0.17, 0.17), 0.05, 2);
      // Smile, teeth, nose.
      const m = v + 0.49 - 0.6 * x * x;
      carve(max(abs(m) - 0.026, ax - 0.41, 0.2 - n), 0.03, 2);
      add(box(ax - 0.078, v + 0.64, n - 0.54, 0.062, 0.15, 0.06, 0.03), 8);
      add(smax(egg(x, v + 0.12, n - 0.48, 0.23, 0.13, 0.12), ax * 0.6 - 0.8 * (v + 0.25), 0.04), 7);
    }
    // The quiff.
    if (v > 0.1) for (const [a, b, r, c, d, s, e, f, t, k] of wibbyLocks) add(tube(x, v, n, [a, b, 0.06, r, c, d, 0.26, s, e, f, 0.3, t]), k ? 4 : 3);
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#f0efe6' } });

// --- KB Keycraft: Skara --------------------------------------------------------------------------------
// A guardian mask: small round eyes under a knotted brow, a squashed nose, a moustache of four shells, and an open
// mouth with a fang at each end. Frills hang down the sides to a cut block at each corner.

const skaraTeeth = [[-0.26, 0.082, 0.13], [-0.087, 0.082, 0.12], [0.087, 0.082, 0.12], [0.26, 0.082, 0.13]];

model('9cb82643', 'KB Keycraft', 'Skara', 'body eye shell mouth tooth corner frill', { mouth: 'body', frill: 'body', corner: 'shell' }, (x, y, z) => {
  const v = keycraftV(y, z), n = (z - keycraftZ) * keycraftC - y * keycraftS, ax = abs(x);
  begin();
  add(keycraftBlock(x, y, z, 0.92, 0.12, 0.04, 0.12), 0);
  if (n > -0.45) {
    // Brow: folds that run out from the bridge, a ridge over each eye.
    if (v > 0.3) {
      melt(egg(x, v - 0.78, n - 0.06, 0.5, 0.22, 0.32), 0.12, 0);
      carve(egg(ax - 0.63, v - 0.67, n - 0.32, 0.23, 0.18, 0.22), 0.05, 0);
      add(ball(ax - 0.63, v - 0.67, n - 0.13, 0.185), 1);
      melt(tube(ax, v, n, [0.14, 0.68, 0.38, 0.1, 0.38, 0.79, 0.35, 0.11, 0.66, 0.88, 0.24, 0.11, 0.94, 0.8, 0.02, 0.09]), 0.05, 0);
      melt(tube(ax, v, n, [0.42, 0.46, 0.28, 0.05, 0.64, 0.44, 0.22, 0.055, 0.92, 0.56, 0.02, 0.05]), 0.04, 0);
      if (v > 0.66 && ax < 0.6) carve(limb(every(x, 4, 0.17) * 0.8, v, n, 0, 0.72, 0.46, 0, 1.0, 0.24, 0.028), 0.04, 0);
    }
    if (v > 0) {
      melt(limb(x, v, n, 0, 0.76, 0.3, 0, 0.53, 0.46, 0.14, 0.22), 0.08, 0);
      melt(egg(ax - 0.27, v - 0.47, n - 0.38, 0.19, 0.14, 0.18), 0.05, 0);
      carve(egg(ax - 0.21, v - 0.37, n - 0.5, 0.12, 0.06, 0.14), 0.03, 0);
      // The lip curls down from the nose and up again at the sides.
      melt(tube(ax, v, n, [0.0, 0.32, 0.34, 0.09, 0.3, 0.24, 0.34, 0.09, 0.7, 0.24, 0.2, 0.08, 0.98, 0.4, -0.02, 0.06]), 0.04, 0);
    }
    if (v < 0.35) {
      // The mouth, one block with a hollow.
      add(smax(rect(x, v + 0.6, 0.57, 0.42, 0.15), abs(n - 0.1) - 0.25, 0.1), 3);
      carve(egg(x, v + 0.55, n - 0.44, 0.47, 0.29, 0.28), 0.04, 3);
      melt(egg(x, v + 0.82, n - 0.26, 0.38, 0.11, 0.16), 0.05, 3);
      for (const [a, w, h] of skaraTeeth) add(box(x - a, v + 0.47, n - 0.31 + 0.3 * x * x, w, h, 0.1, 0.045), 4);
      add(limb(ax, v, n, 0.42, -0.4, 0.28, 0.4, -0.8, 0.38, 0.085, 0.02), 4);
      // Frills in two tiers.
      for (const [b, o] of [[-0.36, 0], [-0.63, 0.03]]) add(smax(egg(ax - 0.8 - o, v - b, n + 0.02, 0.26, 0.24, 0.3), b - 0.15 - v, 0.04) - 0.022 * cos(ax * 34 + b * 9), 6);
      add(box(ax - 0.8, v + 0.89, n - 0.02, 0.21, 0.18, 0.24, 0.03) + 0.1 * max(0, ax + n - 0.98), 5);
      // Four shells, ribbed and coming to a point.
      const s = every(x, 4, 0.49), w = v + 0.04, g = n - (ax > 0.49 ? 0.2 : 0.36);
      const a = atan2(s, w + 0.36);
      add(smax(egg(s, w - 0.02, g, 0.265, 0.3, 0.19), abs(s) * 0.7 - 0.71 * (w + 0.31), 0.08) + 0.007 * cos(a * 20), 2);
    }
  }
  return max(dist(), -z, -1.08 - y);
}, { step: 0.55 });

// --- Archetype: Clifford (Mustache) --------------------------------------------------------------------
// The boulder with a grudge in his Sunday best: split slabs of forehead over narrow eyes, and a smooth
// handlebar mustache as wide as the key, its tips curled up.

model('c8753fa8', 'Archetype', 'Clifford (Mustache)', 'body eye socket stache crack', { crack: 'body', socket: 'crack' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.2, 1.26, 0.2, 0.2), 0);
  if (n > -0.6) {
    // Forehead: two great slabs and a deep cleft, smaller plates at the temples.
    melt(box(ax - 0.34, v - 0.72, n - 0.1 + 0.34 * (v - 0.7) + 0.1 * ax, 0.32, 0.3, 0.26, 0.14), 0.04, 0);
    melt(box((ax - 0.74) * 0.94 + (v - 0.5) * 0.34, (v - 0.5) * 0.94 - (ax - 0.74) * 0.34, n + 0.02, 0.2, 0.28, 0.26, 0.12), 0.04, 0);
    // Creases that fall towards the nose.
    if (v > 0.35) carve(min(limb(ax, v, n, 0.12, 0.5, 0.42, 0.5, 0.98, 0.18, 0.04), limb(ax, v, n, 0.34, 0.5, 0.4, 0.86, 0.72, 0.12, 0.04), limb(ax, v, n, 0, 0.3, 0.5, 0, 1.0, 0.3, 0.05)), 0.05, 4);
    // Eyes far back under the brows.
    carve(egg(ax - 0.47, v - 0.06, n - 0.38, 0.34, 0.19, 0.28), 0.04, 2);
    add(egg(ax - 0.46, v - 0.07, n - 0.22, 0.21, 0.12, 0.14), 1);
    add(tube(ax, v, n, [0.08, 0.14, 0.44, 0.13, 0.34, 0.32, 0.4, 0.14, 0.72, 0.4, 0.2, 0.13]), 0);
    melt(egg(x, v + 0.04, n - 0.38, 0.15, 0.2, 0.14), 0.06, 0);
    melt(egg(ax - 0.7, v + 0.12, n - 0.12, 0.28, 0.12, 0.2), 0.05, 0);
    // Jaw below, with the crack of the mouth just showing.
    melt(egg(x, v + 0.72, n - 0.08, 0.74, 0.3, 0.34), 0.08, 0);
    if (v < -0.4) carve(max(abs(v + 0.92 - 0.14 * x * x + 0.03 * cos(x * 14)) - 0.025, ax - 0.5, 0.1 - n), 0.03, 4);
  }
  if (dist() < 0.1 && material() !== 1 && z > 0.02) swell(smooth(0.0, 0.3, z) * (0.055 * (noise(x * 4.5, y * 4.5, z * 4.5, 7) - 0.5) + 0.035 * (noise(x * 9, y * 9, z * 9, 3) - 0.5)));
  if (n > -0.2) {
    // The mustache: two fat drops meeting under the nose, thinning out into a curl.
    add(tube(ax, v, n, [0.07, -0.26, 0.56, 0.14, 0.3, -0.34, 0.57, 0.205, 0.54, -0.39, 0.47, 0.19, 0.78, -0.39, 0.33, 0.14, 0.96, -0.32, 0.2, 0.105, 1.03, -0.17, 0.14, 0.085, 0.97, -0.06, 0.16, 0.075, 0.88, -0.09, 0.2, 0.065]), 3);
    if (dist() < 0.06 && material() === 3 && ax < 0.05) swell(-0.03 * (1 - ax / 0.05));
  }
  return dist();
}, { step: 0.6, defaults: { stache: '#1d1c20' } });

// --- Archetype: Milo (Drunk) ---------------------------------------------------------------------------
// The monkey astronaut after a long night: heavy lids at two different heights, eyebrows up, a loose wet lip,
// and the bottle still in his fist.

model('62763fb1', 'Archetype', 'Milo (Drunk)', 'body helmet hair face eye lid wink brow lip bottle arm gear box base pack', { helmet: 'body', hair: 'helmet', lid: 'face', wink: 'lid', brow: 'hair', arm: 'body', gear: 'arm', box: 'gear', base: 'body', pack: 'gear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.12, 1.0, 1.0, 0.12, 0.05) - (z < 0.2 && abs(every(x + y, 9, 0.44)) > 0.19 ? 0 : 0.015), 13);
  if (z > 0.05) add(smax(cap(x, y, z, 0.8, 0.26, 0, 1.2), n - 0.36, 0.2), 0);
  const w = v - 0.24;
  add(smax(egg(x, y - 0.12, z - 1.0, 0.92, 0.9, 0.78), rect(x, w - 0.04, 0.92, 0.82, 0.6), 0.16), 1);
  const win = rect(x, w, 0.74, 0.68, 0.48);
  if (n > -0.1) {
    add(smax(rect(x, w, 0.88, 0.82, 0.58), max(n - 0.62, -n), 0.14), 1);
    carve(max(win, 0.36 - n), 0.05, 1);
    if (win < 0.1) {
      // Hair all round, drawn to a peak over the brow.
      add(smax(egg(x, w, n - 0.32, 0.9, 0.84, 0.33), win - 0.02, 0.04), 2);
      const f = smin(smin(disc(ax - 0.29, w - 0.2, 0.32, 0.36), disc(x, w + 0.02, 0.48, 0.34), 0.05), disc(x, w + 0.36, 0.48, 0.28), 0.1);
      add(smax(egg(x, w, n - 0.48, 0.84, 0.86, 0.3), f, 0.05), 3);
      // Muzzle, nose.
      melt(egg(x, w + 0.35, n - 0.64, 0.46, 0.27, 0.27), 0.08, 3);
      melt(egg(x, w + 0.08, n - 0.77, 0.12, 0.08, 0.09), 0.08, 3);
      carve(ball(ax - 0.055, w + 0.12, n - 0.86, 0.03), 0.02, 3);
      // Eyes under their lids: the left all but shut.
      const p = ax - 0.29, q = w - 0.14, open = x > 0 ? 0.0 : -0.08, r = ball(p, q, n - 0.64, 0.235);
      add(r, 4);
      add(max(r - 0.028, open - q), x > 0 ? 6 : 5);
      melt(tube(p, q, n, [-0.18, -0.16, 0.72, 0.025, 0, -0.25, 0.74, 0.03, 0.18, -0.16, 0.68, 0.025]), 0.04, 3);
      add(tube(ax, w - (x > 0 ? 0.0 : 0.02), n, [0.15, 0.45, 0.7, 0.045, 0.3, 0.49, 0.69, 0.06, 0.49, 0.4, 0.6, 0.04]), 7);
      // The lip hangs to one side.
      const m = w + 0.35 - 0.1 * x - 0.35 * x * x;
      carve(max(abs(m) - 0.035, ax - 0.4, 0.5 - n), 0.03, 8);
      add(egg(x + 0.03, m + 0.075, n - 0.86, 0.25, 0.1, 0.09), 8);
    }
    // Forearms on the console, the left fist round a bottle.
    add(tube(ax, v, n, [0.94, -0.36, -0.06, 0.2, 0.9, -0.62, 0.2, 0.2, 0.68, -0.78, 0.4, 0.17]), 10);
    add(ring(ax * 0.7 + v * 0.7 + 0.02, n - 0.32, ax * 0.7 - v * 0.7 - 1.06, 0.17, 0.05), 11);
    add(egg(ax - 0.9, v + 0.62, n - 0.36, 0.13, 0.13, 0.08), 11);
    add(tube(x, v, n, [-0.62, -0.86, 0.56, 0.12, -0.56, -0.66, 0.6, 0.12, -0.5, -0.5, 0.66, 0.065, -0.45, -0.36, 0.7, 0.055]), 9);
    add(limb(x, v, n, -0.455, -0.375, 0.695, -0.445, -0.345, 0.705, 0.08), 9);
    add(egg(x + 0.68, v + 0.8, n - 0.56, 0.13, 0.12, 0.1), 10);
    add(box(x, v + 0.94, n - 0.42, 0.15, 0.13, 0.12, 0.03), 12);
    add(limb(ax, v, n, 0.24, -1.0, 0.36, 0.86, -0.98, 0.2, 0.05), 11);
  }
  // Ears of the helmet, the pack and its valves.
  add(ring(z - 0.92, y - 0.02, ax - 0.93, 0.15, 0.07), 1);
  add(ball(ax - 0.92, y - 0.02, z - 0.92, 0.1), 0);
  add(box(x, y - 0.7, z - 1.36, 0.44, 0.18, 0.12, 0.05), 14);
  add(limb(ax, y, z, 0.27, 0.6, 1.46, 0.27, 0.54, 1.62, 0.075), 11);
  return dist();
}, { step: 0.55, defaults: { lip: '#c04850', bottle: '#23302c', eye: '#e6e2dc' } });

// --- Frumpzkeys: Rinnegan v1 ------------------------------------------------------------------------------
// The ringed eye, slanting down to the right, flat under the top of a key with a clear upper half.

/** The key five of these share: clear walls (part 1) over a colored foot (part 0), and a plate of that color under the top. */
const rinneganKey = (x, y, z) => {
  const t = clamp(z / 1.14), r = 0.08 + 0.08 * t, w = y - 0.06 * t, a = abs(x) - 1 + 0.28 * t + r, b = abs(w) - 1 + 0.24 * t + r, u = min(1, abs(x) / 0.72);
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94;
  add(smax(smax(side, (z - 1.13 + 0.012 * (1 - u * u)) * 0.98, 0.06), -z, 0.04), 1);
  paint(z - 0.54 - 0.05 * noise(x * 3, y * 3, 1, 5) - 0.32 * smooth(-0.55, -0.8, y + 0.3 * max(0, abs(x) - 0.55)), 0);
  if (z > 0.94) paint(rect(x, y - 0.05, 0.62, 0.66, 0.06), 0);
};
/** A soft curve through points, cut into short straight pieces. */
const rinneganCurve = (p, shut, k = 3) => {
  const n = p.length / 2, at = (i, j) => p[(shut ? (i + n) % n : clamp(i, 0, n - 1)) * 2 + j], out = [];
  for (let i = 0; i < (shut ? n : n - 1); i++) for (let s = 0; s < k; s++) {
    const t = s / k;
    for (let j = 0; j < 2; j++) { const b = at(i - 1, j), c = at(i, j), d = at(i + 1, j), e = at(i + 2, j); out.push(0.5 * (2 * c + (d - b) * t + (2 * b - 5 * c + 4 * d - e) * t * t + (3 * c - b - 3 * d + e) * t * t * t)); }
  }
  if (!shut) out.push(at(n - 1, 0), at(n - 1, 1));
  return out;
};
const rinneganLine = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

const RINNEGAN_EYE = [
  ...rinneganCurve([-0.56, 0.27, -0.38, 0.29, -0.18, 0.25, 0.02, 0.17, 0.22, 0.05, 0.41, -0.11, 0.6, -0.32], false),
  ...rinneganCurve([0.56, -0.34, 0.36, -0.36, 0.08, -0.34, -0.15, -0.27, -0.31, -0.15, -0.43, 0.01, -0.56, 0.25], false),
];

model('d3f8d575', 'Frumpzkeys', 'Rinnegan v1', 'body shell eye line', { shell: 'body' }, (x, y, z) => {
  begin();
  rinneganKey(x, y, z);
  if (dist() < 0.04 && z > 0.94) {
    const q = (y - 0.07) * 0.88, d = poly(x, q, RINNEGAN_EYE), r = hypot(x + 0.01, y - 0.09);
    paint(d - 0.03, 3);
    paint(d + 0.03, 2);
    if (d < 0) paint(min(r - 0.058, abs(abs(abs(r - 0.31) - 0.12) - 0.058) - 0.0165), 3);
  }
  // The point of the eye, bent by the right wall.
  if (dist() < 0.04 && x > 0.6 && z < 0.94) paint(max(limb(y, z, 0, -0.42, 0.72, 0, -0.1, 0.92, 0, 0.02, 0.09), z - 0.92), 3);
  return dist();
}, { step: 0.8, defaults: { line: '#1c1a1f' } });

// --- Frumpzkeys: Uzumaki v1 -------------------------------------------------------------------------------
// The clan's whirlpool: one thick line winding out from the middle over a round field, and its lower edge
// again in the bend of the front.

const UZUMAKI_COIL = rinneganCurve([
  -0.02, 0.06, -0.055, -0.02, 0, -0.1, 0.106, -0.13, 0.21, -0.07, 0.255, 0.05, 0.225, 0.18, 0.127, 0.268, 0, 0.294, -0.148, 0.245, -0.246, 0.11, -0.258, -0.045, -0.2, -0.2, -0.08, -0.32,
  0.1, -0.385, 0.297, -0.345, 0.45, -0.21, 0.517, 0, 0.466, 0.245, 0.318, 0.432, 0.106, 0.525, -0.106, 0.522, -0.318, 0.414, -0.475, 0.222, -0.521, 0, -0.479, -0.21, -0.36, -0.375, -0.19, -0.47, 0.0, -0.49, 0.2, -0.43,
], false, 2);

model('a36ba58e', 'Frumpzkeys', 'Uzumaki v1', 'body shell field line', { shell: 'body' }, (x, y, z) => {
  begin();
  rinneganKey(x, y, z);
  if (dist() < 0.04) {
    if (z > 0.94) {
      const q = y - 0.06, r = hypot(x, q - 0.02);
      paint(r - 0.52, 2);
      if (r < 0.62) paint(rinneganLine(x, q, UZUMAKI_COIL, 0.036), 3);
    } else if (y < -0.6) {
      paint(max(disc(x, z - 0.92, 0.5, 0.2), z - 0.9), 3);
      paint(max(disc(x, z - 0.9, 0.36, 0.13), z - 0.87, 0.028 - abs(x - 0.02)), 2);
    } else if (abs(x) > 0.6) paint(max(disc(y - 0.02, z - 0.84, 0.42, 0.06)), 3);
  }
  return dist();
}, { step: 0.8, defaults: { line: '#1c1a1f' } });

// --- Frumpzkeys: Uchiha Crest v1 --------------------------------------------------------------------------
// The clan's paper fan, outlined in black: a dome, a bowl under it that narrows into the handle, and the
// foot of the handle bent over the front edge.

model('22930201', 'Frumpzkeys', 'Uchiha Crest v1', 'body shell dome bowl line', { shell: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  rinneganKey(x, y, z);
  if (dist() < 0.04) {
    if (y < -0.55 || z > 0.94) {
      // Unrolled over the front edge, so that the handle runs on down.
      const q = y - 0.05 - (y < -0.55 ? 1.1 * max(0, 1.02 - z) : 0), c = hypot(x, q - 0.2), arc = hypot(x, q + 0.33) - 0.53;
      const bowl = smin(max(hypot(x, q - 0.17) - 0.36, arc + 0.075), max(ax - 0.052, q - 0.1, -0.86 - q), 0.08);
      paint(bowl - 0.05, 4);
      paint(bowl, 3);
      paint(max(c - 0.47, -arc - 0.03), 4);
      paint(max(c - 0.4, -arc + 0.045), 2);
    }
  }
  return dist();
}, { step: 0.8, defaults: { line: '#1c1a1f' } });

// --- Frumpzkeys: Hopper v1 --------------------------------------------------------------------------------
// A rabbit sunk in a cloudy key: two round ears, eyes that look aside, and a carrot held across its mouth
// with one paw at each end.

model('ffe80885', 'Frumpzkeys', 'Hopper v1', 'body shell fur eye pupil nose carrot leaf scar', { shell: 'body', fur: 'body', eye: 'fur', nose: 'fur', leaf: 'carrot', scar: 'body' }, (x, y, z) => {
  begin();
  rinneganKey(x, y, z);
  if (dist() < 0.09 && z > 0.9) {
    const q = y - 0.05, ax = abs(x);
    // A dark mark on the brow of some; whiskers on the right cheek.
    paint(min(limb(x, q, 0, -0.02, 0.56, 0, 0.0, 0.32, 0, 0.035, 0.05), limb(x, q, 0, -0.12, 0.45, 0, 0.1, 0.44, 0, 0.03, 0.045)), 8);
    raise(disc((ax - 0.4) * 0.97 + (q - 0.4) * 0.22, (q - 0.4) * 0.97, 0.165, 0.245), 0.06, 2, 0.05);
    raise(min(hypot(x + 0.15, q - 0.12), hypot(x - 0.16, q - 0.14)) - 0.128, 0.03, 3, 0.03);
    paint(min(hypot(x + 0.18, q - 0.075), hypot(x - 0.125, q - 0.095)) - 0.078, 4);
    raise(hypot(x + 0.31, q + 0.07) - 0.085, 0.02, 5, 0.03);
    // The carrot, thin end down on the left.
    const u = 0.92 * x + 0.39 * (q + 0.24), w = 0.92 * (q + 0.24) - 0.39 * x;
    raise(limb(u, w, 0, 0.42, 0.04, 0, 0.6, 0.1, 0, 0.06, 0.045), 0.04, 7, 0.03);
    raise(limb(u, w, 0, 0.42, -0.02, 0, 0.62, -0.03, 0, 0.06, 0.045), 0.04, 7, 0.03);
    raise(limb(u, w, 0, -0.26, 0, 0, 0.3, 0, 0, 0.065, 0.125), 0.045, 6, 0.04);
    raise(disc(x + 0.44, q + 0.33, 0.17, 0.13), 0.07, 2, 0.05);
    raise(disc(x - 0.28, q + 0.43, 0.13, 0.17), 0.07, 2, 0.05);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#1b1a1f' } });

// --- Frumpzkeys: Itachi Sharingan v1 ----------------------------------------------------------------------
// The pinwheel eye: three curved black blades turning round a dot, in a thick black ring.

const ITACHI_BLADE = [[-28, 0.49], [-14, 0.385], [4, 0.3], [24, 0.235], [44, 0.195], [61, 0.185], [73, 0.225], [81, 0.31], [84, 0.49]];
const itachiEdge = (a) => { if (a > 84) return 9; let i = 1; while (i < 8 && a > ITACHI_BLADE[i][0]) i++; const [p, r] = ITACHI_BLADE[i - 1], [q, s] = ITACHI_BLADE[i]; return lerp(r, s, (a - p) / (q - p)); };

model('19e740c7', 'Frumpzkeys', 'Itachi Sharingan v1', 'body shell iris line dot', { shell: 'body', dot: 'iris' }, (x, y, z) => {
  begin();
  rinneganKey(x, y, z);
  if (dist() < 0.04) {
    if (z > 0.94) {
      const q = y - 0.06, r = hypot(x, q);
      paint(r - 0.55, 3);
      if (r < 0.49) { const a = (atan2(q, x) * 180) / PI + 388; if (r > itachiEdge(a - 120 * floor(a / 120) - 28)) paint(-1, 2); }
      paint(r - 0.075, 4);
    } else if (y < -0.6) { paint(max(disc(x, z - 0.89, 0.42, 0.14), z - 0.87), 3); paint(max(disc(x, z - 0.89, 0.16, 0.08), z - 0.86), 2); }
    else if (abs(x) > 0.6) { paint(disc(y - 0.02, z - 0.84, 0.42, 0.075), 3); paint(disc(y - 0.02, z - 0.85, 0.34, 0.045), 2); }
  }
  return dist();
}, { step: 0.8, defaults: { line: '#1c1a1f' } });

// --- Frumpzkeys: Akatsuki Cloud v1 ------------------------------------------------------------------------
// The red cloud with its long tail to the left, a pale outline and three curls in it.

const AKATSUKI_CLOUD = rinneganCurve([
  -0.62, -0.02, -0.42, -0.02, -0.29, 0.06, -0.22, 0.17, -0.13, 0.22, -0.04, 0.22, 0.02, 0.32, 0.14, 0.37, 0.27, 0.32, 0.33, 0.24, 0.46, 0.19, 0.55, 0.07, 0.56, -0.09, 0.48, -0.22, 0.35, -0.27,
  0.27, -0.35, 0.14, -0.38, 0.0, -0.33, -0.12, -0.39, -0.24, -0.34, -0.29, -0.25, -0.41, -0.24, -0.52, -0.14,
], true, 2);
const AKATSUKI_CURLS = [[-0.04, 0.22, -0.05, 0.12, 0.02, 0.05, 0.12, 0.05, 0.16, 0.12, 0.1, 0.16], [0.35, -0.01, 0.25, -0.05, 0.21, -0.14, 0.25, -0.22, 0.35, -0.27], [-0.09, -0.19, -0.14, -0.12, -0.23, -0.12, -0.29, -0.18, -0.28, -0.26]].map((p) => rinneganCurve(p, false, 2));

model('53fc0c10', 'Frumpzkeys', 'Akatsuki Cloud v1', 'body shell cloud rim', { shell: 'body' }, (x, y, z) => {
  begin();
  rinneganKey(x, y, z);
  if (dist() < 0.04) {
    if (z > 0.94) {
      const q = y - 0.05, d = poly(x, q, AKATSUKI_CLOUD);
      paint(d - 0.022, 3);
      paint(d + 0.022, 2);
      if (d < 0) paint(min(rinneganLine(x, q, AKATSUKI_CURLS[0], 0.021), rinneganLine(x, q, AKATSUKI_CURLS[1], 0.021), rinneganLine(x, q, AKATSUKI_CURLS[2], 0.021)), 3);
    } else if (x > 0.6) { paint(disc(y - 0.04, z - 0.83, 0.34, 0.09), 3); paint(disc(y - 0.04, z - 0.83, 0.3, 0.055), 2); }
  }
  return dist();
}, { step: 0.8, defaults: { rim: '#ece6de' } });

// --- Frumpzkeys: Uzi-Key v1 -------------------------------------------------------------------------------
// A toy-sized submachine gun lying on its side under the top, all one color: square receiver, short barrel,
// the long magazine in the grip.

model('856a3b3d', 'Frumpzkeys', 'Uzi-Key v1', 'body shell plate gun', { shell: 'body', plate: 'body' }, (x, y, z) => {
  begin();
  rinneganKey(x, y, z);
  if (z > 0.9 && dist() < 0.09) {
    const q = y - 0.05;
    paint(rect(x, q, 0.62, 0.66, 0.06), 2);
    raise(rect(x + 0.135, q - 0.26, 0.405, 0.062, 0.015), 0.045, 3, 0.012);
    raise(min(rect(x - 0.33, q - 0.24, 0.09, 0.05, 0.01), rect(x - 0.49, q - 0.235, 0.09, 0.025, 0)), 0.03, 3, 0.012);
    raise(min(disc(x + 0.46, q - 0.34, 0.075, 0.06), disc(x - 0.21, q - 0.335, 0.05, 0.055), rect(x - 0.0, q - 0.33, 0.04, 0.025, 0)), 0.04, 3, 0.012);
    raise(rect(x + 0.585, q - 0.27, 0.03, 0.07, 0.01), 0.025, 3, 0.012);
    raise(rect(x + 0.19 - 0.08 * (q + 0.05), q - 0.04, 0.09, 0.19, 0.02), 0.045, 3, 0.012);
    raise(rect(x + 0.17, q + 0.32, 0.052, 0.21, 0.01), 0.035, 3, 0.012);
    paint(max(abs(rect(x - 0.0, q - 0.12, 0.07, 0.055, 0.02)) - 0.016), 3);
    // A groove along the receiver.
    if (material() === 3) sink(rect(x + 0.1, q - 0.245, 0.3, 0.012, 0), 0.02, 3, 0.01);
  } else if (y < -0.6 && dist() < 0.04) paint(rect(x + 0.17, z - 0.87, 0.052, 0.03, 0), 3);
  return dist();
}, { step: 0.7 });

// --- Archetype: Space Peepo -------------------------------------------------------------------------------
// The frog in a goblin's place: a rounded key hollowed out like a pod, a thick rim with a clasp in front, ribs
// round the back and an ear cup on either side. Long ears hang over the rim, coiled arms lie on a woven blanket.

// Rolls and tubes on the frog, then on the goblin: x, up, out, radius, and so on.
const PEEPO_ARM = [0.3, -0.08, 0.26, 0.09, 0.5, -0.12, 0.34, 0.1, 0.6, -0.26, 0.38, 0.095, 0.53, -0.42, 0.4, 0.085, 0.38, -0.42, 0.4, 0.075];
const PEEPO_LIP = [0, 0.125, 0.71, 0.058, 0.24, 0.125, 0.68, 0.058, 0.44, 0.145, 0.55, 0.045];
const PEEPO_LOWERLIP = [0, 0.0, 0.7, 0.056, 0.24, 0.005, 0.67, 0.056, 0.42, 0.075, 0.56, 0.045];
const GOBLIN_COLLAR = [0, -0.13, 0.5, 0.085, 0.22, -0.09, 0.42, 0.085, 0.42, 0.04, 0.26, 0.08];
const GOBLIN_FOLD = [-0.44, -0.14, 0.24, 0.06, -0.14, -0.3, 0.38, 0.065, 0.2, -0.34, 0.36, 0.065, 0.46, -0.2, 0.24, 0.06];
const GOBLIN_LOWERFOLD = [-0.4, -0.3, 0.22, 0.05, 0.0, -0.44, 0.3, 0.055, 0.4, -0.36, 0.22, 0.05];
const GOBLIN_BROW = [0.05, 0.4, 0.68, 0.04, 0.2, 0.43, 0.64, 0.04, 0.4, 0.33, 0.52, 0.035];
const PEEPOC = cos(0.56), PEEPOS = sin(0.56);
/** The pod this family sits in. Its parts, by number: 0 key, 1 rim and ribs, 2 lining, 3 clasp and cups, 4 blanket, 5 robe. */
const peepoPod = (x, y, z, ax, v, n) => {
  const suit = smax(smax(cap(x, y, z, 0.62, 0.3, 0, 1.8), n - 0.34, 0.05), hypot(max(0, ax - 0.4), max(0, v - 0.36)) - 0.48, 0.1);
  add(suit, 0);
  if (suit > 0.6) return true;
  const hole = rect(x, v - 0.06, 0.66, 0.76, 0.5);
  carve(max(hole, -0.05 - n), 0.04, 2);
  if (n > -0.3) {
    // Rim, two ribs behind it on the outside, and folds in the lining.
    add(hypot(hole - 0.045, n - 0.35) - 0.088, 1);
    if (v > -0.1) add(min(hypot(hole - 0.13, n - 0.2) - 0.075, hypot(hole - 0.17, n - 0.04) - 0.075), 1);
    if (v > 0.1 && hole < 0 && n < 0.3) { const a = atan2(v - 0.05, x) * 9; add(hypot(hole + 0.02, n - 0.12) - 0.1 - 0.03 * cos(a), 2); }
    if (v < -0.55) { const p = box(x, v + 0.75, n - 0.41, 0.2, 0.055, 0.05, 0.02); add(p, 3); if (p < 0.02) carve(max(abs(abs(ax - 0.05) - 0.05) - 0.014, abs(v + 0.75) - 0.032, 0.43 - n), 0.01, 1); }
    // Blanket of little squares, and the robe over it.
    if (v < 0.1 && hole < 0.1) {
      add(egg(x, v + 0.42, n + 0.02, 0.62, 0.36, 0.24) - 0.022 * abs(sin(x * 21) * sin(v * 21)), 4);
      const r = egg(x, v + 0.18, n - 0.1, 0.4, 0.32, 0.3);
      add(r + (r < 0.06 ? 0.022 * sin(hypot(x, v - 0.2) * 34) : 0), 5);
    }
  }
  if (ax > 0.6) { const h = hypot(v - 0.0, n - 0.2); add(smax(h - 0.17 + (h < 0.09 ? 0.03 : 0), ax - 0.94, 0.05), 3); add(smax(abs(h - 0.13) - 0.03, ax - 0.97, 0.03), 1); }
  return false;
};
const PEEPO_CUPS = [[0.27, -0.42, 0.42], [0.31, -0.53, 0.4], [0.43, -0.55, 0.42], [0.55, -0.53, 0.42], [0.68, -0.36, 0.42], [0.71, -0.22, 0.4]];
const PEEPO_EARS = [0.36, 0.42, 0.62, 0.52, 1.04, 0.5, 0.86, 0.25, 0.64, 0.08, 0.38, 0.06];

model('90c8313a', 'Archetype', 'Space Peepo', 'body rim lining clasp blanket robe skin eye pupil lip cup', { rim: 'body', lining: 'body', clasp: 'rim', blanket: 'body', robe: 'body', skin: 'body', eye: 'skin', pupil: 'eye', lip: 'skin', cup: 'lip' }, (x, y, z) => {
  const ax = abs(x), v = y * PEEPOC + (z - 0.75) * PEEPOS, n = (z - 0.75) * PEEPOC - y * PEEPOS;
  begin();
  if (peepoPod(x, y, z, ax, v, n)) return dist() - 0.35;
  const off = box(x, v - 0.06, n - 0.42, 1.08, 0.66, 0.46);
  if (off > 0.28) add(off, 6);
  else if (n > -0.1) {
    // Arms rolled up on the blanket, with round cups at the end.
    add(tube(ax, v, n, PEEPO_ARM), 6);
    if (v < 0.1) for (const [a, b, c] of PEEPO_CUPS) add(ball(ax - a, v - b, n - c, 0.052), 10);
    // The face: broad and flat, eyes on two bulges under heavy lids.
    melt(egg(x, v - 0.22, n - 0.36, 0.47, 0.38, 0.32), 0.03, 6);
    melt(egg(x, v - 0.06, n - 0.44, 0.46, 0.24, 0.27), 0.08, 6);
    const e = poly(ax, v, PEEPO_EARS), h = n - 0.5 + 0.14 * (ax - 0.4);
    add(smax(e - 0.03, abs(h) - 0.06, 0.05), 6);
    if (ax > 0.48 && material() === 6) carve(max(e + 0.07, -h), 0.05, 6);
    melt(ball(ax - 0.21, v - 0.4, n - 0.5, 0.2), 0.07, 6);
    add(egg(ax - 0.21, v - 0.36, n - 0.62, 0.185, 0.13, 0.12), 7);
    paint(max(hypot((x > 0 ? x - 0.18 : x + 0.21), v - 0.355) - 0.1, 0.6 - n), 8);
    melt(limb(ax, v, n, 0.05, 0.46, 0.68, 0.38, 0.45, 0.58, 0.06), 0.03, 6);
    melt(limb(ax, v, n, 0.06, 0.235, 0.7, 0.36, 0.26, 0.6, 0.035), 0.03, 6);
    // Lips from cheek to cheek.
    add(tube(ax, v, n, PEEPO_LIP), 9);
    add(tube(ax, v, n, PEEPO_LOWERLIP), 9);
  }
  return dist();
}, { step: 0.6 });

// --- Archetype: Space Goblin ------------------------------------------------------------------------------
// The little one with the big ears: the same pod, a wide low head with huge eyes over a rolled collar, and
// three fingers of each hand on the folds.

const GOBLIN_EARS = [0.34, 0.32, 0.6, 0.4, 1.04, 0.36, 0.9, 0.12, 0.62, 0.0, 0.36, 0.06];

model('f4a0ae58', 'Archetype', 'Space Goblin', 'body rim lining clasp blanket robe skin eye ear hand mouth', { mouth: 'skin', rim: 'body', lining: 'body', clasp: 'rim', blanket: 'body', robe: 'body', skin: 'body', ear: 'skin', hand: 'skin' }, (x, y, z) => {
  let ax = abs(x), v = y * PEEPOC + (z - 0.75) * PEEPOS, n = (z - 0.75) * PEEPOC - y * PEEPOS;
  begin();
  if (peepoPod(x, y, z, ax, v, n)) return dist() - 0.35;
  const off = box(x, v - 0.02, n - 0.4, 1.2, 0.66, 0.46);
  if (off > 0.28) add(off, 6);
  else if (n > -0.1) {
    // A thick collar, and the robe crossed under it.
    add(tube(ax, v, n, GOBLIN_COLLAR), 5);
    add(tube(x, v, n, GOBLIN_FOLD), 5);
    add(tube(x, v, n, GOBLIN_LOWERFOLD), 5);
    for (const a of [0.42, 0.5, 0.58]) add(limb(ax, v, n, a, -0.1, 0.3, a, -0.27 + 0.5 * abs(a - 0.5), 0.36, 0.045, 0.035), 9);
    // Head: wide at the eyes, a small chin, nearly as broad as the pod it looks out of.
    ax /= 1.14; x /= 1.14; v = 0.1 + (v - 0.1) / 1.14; n = 0.3 + (n - 0.3) / 1.14;
    add(egg(x, v - 0.28, n - 0.36, 0.49, 0.36, 0.35), 6);
    melt(egg(x, v - 0.08, n - 0.44, 0.27, 0.18, 0.24), 0.12, 6);
    const e = poly(ax, v, GOBLIN_EARS), h = n - 0.44 + 0.1 * (ax - 0.4);
    add(smax(e - 0.03, abs(h) - 0.055, 0.05), 6);
    if (ax > 0.46 && material() === 6) { carve(max(e + 0.06, -h), 0.05, 6); paint(max(e + 0.055, -h - 0.05), 8); }
    // Eyes in soft rings, a knot of a brow, a button nose and a small unhappy mouth.
    carve(egg(ax - 0.225, v - 0.24, n - 0.72, 0.17, 0.15, 0.1), 0.06, 6);
    add(egg(ax - 0.225, v - 0.24, n - 0.6, 0.145, 0.13, 0.105), 7);
    melt(tube(ax, v, n, GOBLIN_BROW), 0.04, 6);
    melt(egg(x, v - 0.13, n - 0.68, 0.075, 0.05, 0.06), 0.04, 6);
    carve(limb(ax, v, n, 0, 0.05, 0.71, 0.13, 0.015, 0.66, 0.034, 0.026), 0.015, 10);
  }
  return dist();
}, { step: 0.6 });

// --- Archetype: Kolkrabba (Monocle) -----------------------------------------------------------------------
// The octopus as a gentleman: smooth and heavy, trunk curled up in front, and over its left eye a monocle
// with a thick rim on a short chain of beads.

// The arms are drawn unrolled: s runs round the block (0 the middle of the front, 1.8 the middle of the right side), h up it.
const monocleSpot = (s, h, o) => {
  const t = (s * PI) / 3.6, c = cos(t), k = sin(t), w = (1.08 - 0.45 * h + o) / (c ** 4 + k ** 4) ** 0.25;
  return [w * k, 0.03 - w * c, h];
};
const MONOCLEARMS = [
  // The big spiral on the left front corner.
  [-0.34, 0.07, 0.12, -0.36, 0.3, 0.145, -0.36, 0.58, 0.15, -0.52, 0.85, 0.155, -0.82, 0.95, 0.155, -1.12, 0.84, 0.15, -1.24, 0.56, 0.145, -1.08, 0.3, 0.135, -0.82, 0.28, 0.115, -0.7, 0.46, 0.09, -0.8, 0.6, 0.065],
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
/** Rounds the arms off and cuts them into short runs, each with the ball it fits in. */
const monocleRig = (arms, lift, fat, spot = monocleSpot) => arms.flatMap((a) => {
  const p = [], out = [], at = (i, j) => a[clamp(i, 0, a.length / 3 - 1) * 3 + j];
  for (let i = 0; i < a.length / 3 - 1; i++) for (let j = 0; j < 3; j++) {
    const t = j / 3, q = [0, 1, 2].map((k) => { const b = at(i - 1, k), c = at(i, k), d = at(i + 1, k), e = at(i + 2, k); return 0.5 * (2 * c + (d - b) * t + (2 * b - 5 * c + 4 * d - e) * t * t + (3 * c - b - 3 * d + e) * t * t * t); });
    p.push([...spot(q[0], q[1], lift), q[2] * fat]);
  }
  p.push([...spot(at(1e9, 0), at(1e9, 1), lift), at(1e9, 2) * fat]);
  for (let i = 0; i < p.length - 1; i += 3) {
    const r = p.slice(i, i + 4), c = [0, 1, 2].map((k) => r.reduce((s, e) => s + e[k], 0) / r.length);
    out.push({ c, r: max(...r.map((e) => hypot(e[0] - c[0], e[1] - c[1], e[2] - c[2]) + e[3])), v: r.slice(1).flatMap((e, j) => { const q = r[j], d = [0, 1, 2, 3].map((k) => e[k] - q[k]); return [...q, ...d, 1 / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)]; }) });
  }
  return out;
});
/** The nearest arm, if one is nearer than d. */
const monocleNear = (x, y, z, rig, d) => {
  for (const { c, r, v } of rig) {
    const a = x - c[0], b = y - c[1], e = z - c[2], q = d + r;
    if (q <= 0 || a * a + b * b + e * e >= q * q) continue;
    for (let i = 0; i < v.length; i += 9) {
      const X = x - v[i], Y = y - v[i + 1], Z = z - v[i + 2], t = clamp((X * v[i + 4] + Y * v[i + 5] + Z * v[i + 6]) * v[i + 8]), f = X - v[i + 4] * t, g = Y - v[i + 5] * t, h = Z - v[i + 6] * t;
      d = min(d, sqrt(f * f + g * g + h * h) - v[i + 3] - v[i + 7] * t);
    }
  }
  return d;
};
let monocleU = 0, monocleW = 0, monocleN = 0;
/** Moves to an eye: U runs outwards along it, W up, N out of the head. */
const monocleEye = (ax, y, z, cx, cy, cz) => {
  const a = ax - cx, b = y - cy, c = z - cz;
  monocleU = 0.844 * a + 0.537 * b; monocleW = -0.332 * a + 0.522 * b + 0.786 * c; monocleN = 0.42 * a - 0.66 * b + 0.62 * c;
};
/** Head and trunk of the family, with a bump of brow over each eye. */
const monocleHead = (x, y, z, ax, m) => {
  melt(egg(x, y - 0.18, z - 1.04, 0.68, 0.68, 0.6), 0.03, m);
  melt(limb(x, y, z, 0, -0.26, 1.28, 0, -0.86, 0.74, 0.33, 0.21), 0.14, m);
  melt(egg(ax - 0.42, y + 0.22, z - 1.4, 0.24, 0.24, 0.17), 0.16, m);
};
const MONOCLERIG = monocleRig(MONOCLEARMS, 0, 1);
const MONOCLECHAIN = [[0.25, 0.1, 0.05], [0.35, 0.13, 0.03], [0.45, 0.11, 0.01], [0.52, 0.03, -0.01], [0.55, -0.07, -0.02], [0.59, -0.17, -0.03]];

model('51bb8898', 'Archetype', 'Kolkrabba (Monocle)', 'body rim lens eye base', { eye: 'rim', lens: 'rim', base: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.66, 0.06, 0, 1.0), 4);
  if (dist() > 0.9) return dist() - 0.75;
  add(monocleNear(x, y, z, MONOCLERIG, dist() + 0.02), 0);
  if (z > 0.3) {
    monocleHead(x, y, z, ax, 0);
    if (dist() < 0.5 && y < 0.4) {
      monocleEye(ax, y, z, 0.45, -0.45, 1.21);
      const u = monocleU, w = monocleW - (x > 0 ? 0.03 : 0), n = monocleN - (x > 0 ? 0.04 : 0);
      if (x > 0) {
        const r = hypot(u, w);
        add(max(r - 0.17, abs(n + 0.05) - 0.13), 2);
        add(hypot(r - 0.18, n - 0.09) - 0.058, 1);
        for (const [a, b, c] of MONOCLECHAIN) add(ball(u - a, w - b, n - c, 0.06), 1);
      } else {
        carve(egg(u, w, n - 0.1, 0.2, 0.14, 0.16), 0.05, 0);
        add(ball(u, w - 0.01, n + 0.03, 0.145), 3);
        melt(tube(u, w, n, [-0.22, 0.04, 0.08, 0.05, 0, 0.13, 0.1, 0.06, 0.2, 0.08, 0.02, 0.05]), 0.05, 0);
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- Archetype: Chimera -----------------------------------------------------------------------------------
// Two beasts fighting on a slab of rock: a lion on the left with its mouth forced open and a mane in curls,
// a hairy one on the right leaning in with a heavy snout, fists and forearms knotted in front, a snake over the back.

/** Turns a point into the frame of a head: right, up, out of the face. ca, sa: how far it looks round; ct, st: how far up. */
let chimeraP = 0, chimeraV = 0, chimeraN = 0;
const chimeraHead = (X, Y, Z, ca, sa, ct, st) => { const d = X * sa - Y * ca; chimeraP = X * ca + Y * sa; chimeraN = d * ct + Z * st; chimeraV = Z * ct - d * st; };
const CHIMERA_LOOK = [0.4, 0.8, -0.5, 0.66].flatMap((a) => [cos(a), sin(a)]), [CHIMERALIONCA, CHIMERALIONSA, CHIMERALIONCT, CHIMERALIONST, CHIMERABEASTCA, CHIMERABEASTSA, CHIMERABEASTCT, CHIMERABEASTST] = CHIMERA_LOOK;
const CHIMERA_TUFTS = [[-0.34, 0.26, 0.14, -0.48, 0.34, -0.1], [-0.2, 0.34, 0.24, -0.3, 0.54, 0.0], [-0.03, 0.37, 0.27, -0.06, 0.6, 0.04], [0.14, 0.34, 0.25, 0.2, 0.58, 0.02], [0.28, 0.26, 0.18, 0.42, 0.46, -0.04], [0.38, 0.12, 0.12, 0.56, 0.26, -0.08], [0.41, -0.04, 0.08, 0.6, 0.04, -0.12], [0.39, -0.2, 0.06, 0.56, -0.2, -0.12], [0.3, -0.34, 0.08, 0.44, -0.42, -0.08]];
// Curls in the lion's mane: where they sit round the face, and which way they turn.
const CHIMERA_CURLS = [[-0.36, 0.34, 0.12, 0.2, 1], [-0.08, 0.52, 0.06, 0.2, 1], [0.24, 0.46, 0.06, 0.19, -1], [0.46, 0.2, 0.0, 0.18, -1], [-0.52, 0.04, 0.06, 0.19, 1], [-0.46, -0.28, 0.08, 0.17, 1], [-0.3, 0.52, -0.24, 0.2, -1], [0.1, 0.6, -0.26, 0.19, 1]].map(([a, b, c, R, w]) => {
  const l = hypot(a, b, c + 0.3), D = [a / l, b / l, (c + 0.3) / l], k = hypot(D[0], D[1]), T = [D[1] / k, -D[0] / k, 0];
  return { a, b, c, R, w, D, T, B: [D[1] * T[2] - D[2] * T[1], D[2] * T[0] - D[0] * T[2], D[0] * T[1] - D[1] * T[0]] };
});

const CHIMERA_LIONBROW = [0.04, 0.2, 0.46, 0.05, 0.19, 0.255, 0.42, 0.055, 0.35, 0.15, 0.28, 0.045];
const CHIMERA_JAW = [0, -0.52, 0.42, 0.07, 0.15, -0.48, 0.38, 0.07, 0.27, -0.32, 0.28, 0.06];
const CHIMERA_BROW = [0.05, 0.15, 0.52, 0.06, 0.21, 0.24, 0.44, 0.06, 0.38, 0.17, 0.24, 0.045];
const CHIMERA_SNAKE = [-0.92, 0.66, 0.7, 0.13, -0.74, 0.74, 1.12, 0.13, -0.4, 0.7, 1.4, 0.12, -0.08, 0.56, 1.5, 0.1];

/** The lion. */
const chimeraLion = (x, y, z) => {
  const far = hypot(x + 0.48, y + 0.06, z - 1.1) - 0.93;
  if (far > min(0.3, dist())) add(far, 0);
  else {
    chimeraHead(x + 0.48, y + 0.06, z - 1.1, CHIMERALIONCA, CHIMERALIONSA, CHIMERALIONCT, CHIMERALIONST);
    const p = chimeraP, v = chimeraV, n = chimeraN, ap = abs(p);
    add(egg(p, v - 0.06, n + 0.14, 0.5, 0.56, 0.44), 2);
    if (n < 0.42) for (let i = 0; i < 8; i++) {
      const q = CHIMERA_CURLS[i];
      const X = p - q.a, Y = v - q.b, Z = n - q.c;
      if (sqrt(X * X + Y * Y + Z * Z) - 0.3 > dist()) continue;
      add(coil((X * q.T[0] + Y * q.T[1]) * q.w, X * q.B[0] + Y * q.B[1] + Z * q.B[2], X * q.D[0] + Y * q.D[1] + Z * q.D[2], q.R, 1.2, 0.086, 0.2), 0);
    }
    if (n > -0.1 && hypot(p, v, n - 0.25) - 0.66 < dist()) {
      add(egg(p, v + 0.02, n - 0.1, 0.38, 0.4, 0.34), 0);
      carve(egg(ap - 0.19, v - 0.1, n - 0.48, 0.145, 0.115, 0.14), 0.02, 2);
      add(ball(ap - 0.185, v - 0.095, n - 0.41, 0.108), 1);
      melt(tube(ap, v, n, CHIMERA_LIONBROW), 0.03, 0);
      melt(limb(p, v, n, 0, 0.2, 0.42, 0, 0.0, 0.56, 0.07, 0.095), 0.04, 0);
      // Open mouth, the lower jaw hanging under it.
      carve(egg(p, v + 0.36, n - 0.46, 0.215, 0.15, 0.26), 0.02, 2);
      add(tube(ap, v, n, CHIMERA_JAW), 0);
      add(ball(ap - 0.14, v + 0.16, n - 0.5, 0.15), 0);
      add(egg(p, v + 0.035, n - 0.66, 0.1, 0.06, 0.05), 2);
      add(limb(ap, v, n, 0.15, -0.26, 0.56, 0.14, -0.38, 0.56, 0.04, 0.012), 1);
    }
  }
};

/** The other one: a crest of thick hair, a broad snout. */
const chimeraBeast = (x, y, z) => {
  const away = hypot(x - 0.48, y + 0.03, z - 1.14) - 0.91;
  if (away > min(0.3, dist())) add(away, 0);
  else {
    chimeraHead(x - 0.48, y + 0.03, z - 1.14, CHIMERABEASTCA, CHIMERABEASTSA, CHIMERABEASTCT, CHIMERABEASTST);
    const p = chimeraP, v = chimeraV, n = chimeraN, ap = abs(p);
    const mane = egg(p, v, n + 0.12, 0.54, 0.56, 0.46);
    add(mane - (mane < 0.1 ? 0.018 * sin(13 * atan2(v, p)) : 0.018), 0);
    if (mane > 0.45) add(mane - 0.18, 0);
    else if (n < 0.45) for (let i = 0; i < 9; i++) { const t = CHIMERA_TUFTS[i]; add(limb(p, v, n, t[0], t[1], t[2], t[3], t[4], t[5], 0.115, 0.065), 0); }
    if (n > -0.15 && hypot(p, v, n - 0.35) - 0.68 < dist()) {
      add(egg(p, v, n - 0.08, 0.37, 0.38, 0.34), 0);
      if (dist() < 0.05 && material() === 0 && ap > 0.2) swell(0.012 * sin(22 * v + 16 * ap));
      carve(egg(ap - 0.23, v - 0.08, n - 0.42, 0.17, 0.14, 0.17), 0.02, 2);
      add(ball(ap - 0.225, v - 0.075, n - 0.35, 0.12), 1);
      melt(tube(ap, v, n, CHIMERA_BROW), 0.03, 0);
      // Snout: broad on top, split lip, a line for the mouth.
      melt(limb(p, v, n, 0, 0.12, 0.36, 0, -0.02, 0.72, 0.15, 0.15), 0.05, 0);
      melt(ball(ap - 0.115, v + 0.13, n - 0.68, 0.14), 0.04, 0);
      add(egg(p, v - 0.04, n - 0.85, 0.115, 0.065, 0.05), 2);
      add(egg(p, v + 0.34, n - 0.46, 0.19, 0.1, 0.2), 0);
      carve(limb(ap, v, n, 0, -0.26, 0.78, 0.27, -0.21, 0.46, 0.035), 0.02, 2);
    }
  }
};

/** Arms: the lion's elbow on the rock and its forearm across to a paw between the two mouths; a fist on the right. */
const chimeraArms = (x, y, z) => {
  const reach = box(x, y + 0.74, z - 0.62, 0.98, 0.36, 0.5);
  if (reach > min(0.3, dist())) add(reach, 0);
  else {
    const near = dist(), hair = near < 0.1 ? 0.014 * sin(26 * (x - 0.6 * z)) : 0;
    add(egg(x + 0.54, y + 0.74, z - 0.5, 0.34, 0.27, 0.27) + hair, 0);
    melt(limb(x, y, z, -0.42, -0.78, 0.54, 0.02, -0.8, 0.76, 0.17, 0.14) + hair, 0.03, 0);
    for (let i = -1; i < 2; i++) add(limb(x, y, z, 0.06 + 0.1 * i, -0.87 + 0.02 * i, 0.86 - 0.05 * i, 0.1 + 0.08 * i, -0.76, 1.0 - 0.05 * i, 0.068, 0.05), 0);
    add(egg(x - 0.6, y + 0.72, z - 0.58, 0.34, 0.28, 0.32) + hair, 0);
    for (let i = -1; i < 2; i++) add(egg(x - 0.56 - 0.18 * i, y + 0.95, z - 0.62 + 0.03 * abs(i), 0.1, 0.11, 0.15), 0);
  }
};

/** The snake over the back. */
const chimeraSnake = (x, y, z) => {
  const back = box(x + 0.4, y - 0.55, z - 1.12, 0.7, 0.36, 0.6);
  if (back > min(0.3, dist())) add(back, 0);
  else {
    const d = tube(x, y, z, CHIMERA_SNAKE);
    add(d + (d < 0.05 ? 0.012 * sin(30 * x + 14 * z) : 0), 0);
    melt(egg(x - 0.05, y - 0.44, z - 1.55, 0.18, 0.15, 0.085), 0.03, 0);
    add(ball(abs(x - 0.06) - 0.085, y - 0.36, z - 1.61, 0.038), 2);
  }
};

model('72bad7e8', 'Archetype', 'Chimera', 'body eye gap base', { eye: 'body', gap: 'body', base: 'body' }, (x, y, z) => {
  begin();
  // Rock: a rough slab, a little higher in the middle.
  const rock = box(x, y, z - 0.14, 1.0, 1.0, 0.2, 0.05);
  add(rock < 0.1 ? rock - 0.09 * (noise(x * 3, y * 3, z * 5, 3) - 0.5) - 0.05 * (noise(x * 8, y * 8, z * 8, 5) - 0.5) : rock, 3);
  // Bodies behind and below, haunches at the sides.
  melt(egg(x, y - 0.1, z - 0.54, 0.86, 0.82, 0.54), 0.05, 0);
  add(egg(x - 0.82, y - 0.3, z - 0.55, 0.24, 0.42, 0.36), 0);
  add(egg(x + 0.84, y - 0.25, z - 0.52, 0.22, 0.4, 0.34), 0);
  if (material() === 0 && dist() < 0.05) swell(0.02 * sin(12 * (z + 0.6 * y) + 3 * noise(x * 3, y * 3, z * 3, 2)));
  chimeraLion(x, y, z);
  chimeraBeast(x, y, z);
  chimeraArms(x, y, z);
  chimeraSnake(x, y, z);
  return max(dist(), -z);
}, { step: 0.65 });

// --- Frumpzkeys: One Piece --------------------------------------------------------------------------------
// The pirate flag of the straw hats: a grinning skull under a wide hat on two crossed bones, drawn with thick
// black lines on a plate in the clear key.

const strawhatBones = (ax, q) => { const d = line(ax, q, 0, -0.08, 0.38, 0.27, 0.062), e = line(ax, q, 0, -0.08, 0.38, -0.42, 0.062); return min(d, e, min(hypot(ax - 0.36, q - 0.36), hypot(ax - 0.47, q - 0.26), hypot(ax - 0.36, q + 0.51), hypot(ax - 0.47, q + 0.42)) - 0.088); };

model('ad7005f6', 'Frumpzkeys', 'One Piece', 'body shell bone line hat band', { shell: 'body', hat: 'bone', band: 'bone' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  rinneganKey(x, y, z);
  if (dist() < 0.04) {
    if (z > 0.94) {
      const q = y - 0.08, b = strawhatBones(ax, q);
      paint(b - 0.034, 3);
      paint(b, 2);
      const skull = smin(max(disc(x, q + 0.06, 0.285, 0.26)), rect(x, q + 0.32, 0.18, 0.16, 0.05), 0.06);
      paint(skull - 0.036, 3);
      paint(skull, 2);
      paint(disc(ax - 0.125, q + 0.08, 0.088, 0.095), 3);
      paint(disc(x, q + 0.205, 0.03, 0.024), 3);
      if (skull < 0) paint(min(abs(q + 0.36) - 0.017, max(abs(abs(ax - 0.06) - 0.055) - 0.016, q + 0.27)), 3);
      const brim = disc(x, q - 0.11, 0.5, 0.075), dome = max(disc(x, q - 0.14, 0.27, 0.26), 0.12 - q);
      paint(min(brim, dome) - 0.034, 3);
      paint(dome, 4);
      paint(max(dome, abs(q - 0.215) - 0.045), 5);
      paint(brim, 4);
      if (q < 0.17 && ax < 0.3) paint(abs(q - 0.165 + 0.2 * x * x) - 0.014, 3);
    } else if (y < -0.6) paint(min(disc(ax - 0.4, z - 0.9, 0.09, 0.045), disc(x, z - 0.9, 0.16, 0.04)), 3);
  }
  return dist();
}, { step: 0.8, defaults: { line: '#1c1a1f' } });
