// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, thorns } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models52.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Dwarf Factory: ArtiSanta Factory: Sweetmas ---------------------------------------------------------------
// A biscuit tin with a tall faceted dome of clear resin, packed to the top with sweets. Somebody in a festive hat
// stands in the middle of them: Father Christmas, a gingerbread man or a nutcracker, depending on the tin.

const sweetmasDome = (x, y, z) => {
  const t = clamp((z - 0.6) / 1.4), w = 0.92 - 0.26 * t, r = 0.2;
  const p = abs(x) - w + r, q = abs(y) - w + r;
  return smax(hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r, (z - 1.78 - 0.42 * y + 0.04 * x) * 0.92, 0.03);
};
const sweetmasHoop = (x, y, z, w, h, r) => hypot(rect(x, y, w, w, 0.3), z - h) - r;
const sweetmasCos = cos(0.32), sweetmasSin = sin(0.32);
// Round biscuits lying about on the icing: centre, size, which material.
const SWEETMAS_DISCS = [-0.56, -0.5, 0.96, 0.27, 9, 0.6, -0.36, 1.02, 0.26, 10, -0.62, 0.16, 1.4, 0.22, 10, 0.62, 0.26, 1.5, 0.24, 9, -0.4, 0.52, 1.8, 0.22, 9, 0.12, 0.6, 1.96, 0.2, 10, 0.5, 0.56, 1.84, 0.18, 8];
const SWEETMAS_BALLS = [-0.8, -0.72, 0.8, 0.12, 8, -0.3, -0.78, 0.78, 0.11, 10, 0.44, -0.72, 0.82, 0.14, 9, 0.76, -0.7, 0.82, 0.12, 8, 0.8, -0.04, 1.1, 0.13, 8, -0.8, -0.16, 1.06, 0.13, 10, -0.68, 0.5, 1.66, 0.16, 8, 0.72, 0.16, 1.22, 0.17, 10, 0.7, 0.42, 1.36, 0.18, 8, 0.62, 0.02, 1.4, 0.14, 11, 0.58, 0.44, 1.72, 0.15, 10, 0.5, -0.62, 1.04, 0.1, 10, -0.72, 0.06, 1.18, 0.17, 9, -0.7, 0.34, 1.32, 0.18, 11, -0.6, -0.1, 1.32, 0.13, 8, -0.58, 0.36, 1.66, 0.14, 10];

model('1081004', 'Dwarf Factory', 'ArtiSanta Factory: Sweetmas', 'body trim snow coat skin beard hat brim cookie sweeta sweetb sweetc ink glass', { cookie: 'sweeta', sweetb: 'cookie', sweetc: 'sweetb' }, (x, y, z) => {
  const g = z > 0.45 ? sweetmasDome(x, y, z) : 9;
  begin();
  if (g < 0.4) {
    add(z - 0.8 - 0.03 * sin(x * 9) * sin(y * 8), 2);
    add((z - 0.86 - 0.7 * (y + 0.4) - 0.3 * max(0, abs(x) - 0.4) - 0.07 * sin(x * 14 + 1) * sin(y * 13)) * 0.7, 11);
    // The figure, turned a little towards the near corner.
    const X = x * sweetmasCos + y * sweetmasSin, Y = y * sweetmasCos - x * sweetmasSin + 0.02, a = abs(X);
    add(egg(X, Y - 0.02, z - 0.92, 0.46, 0.38, 0.44), 3);
    add(limb(a, Y, z, 0.3, -0.08, 1.04, 0.62, -0.24, 1.16, 0.14, 0.13), 3);
    add(ball(a - 0.68, Y + 0.3, z - 1.2, 0.13), 12);
    const V = (Y + 0.06) * 0.65 + (z - 1.37) * 0.76, N = (z - 1.37) * 0.65 - (Y + 0.06) * 0.76;
    if (hypot(X, V, N) < 0.9) {
      add(egg(X, V, N, 0.42, 0.37, 0.3), 4);
      add(smax(egg(X, V + 0.23, N - 0.08, 0.38, 0.3, 0.27), V + 0.07 - 0.16 * a, 0.03), 5);
      add(egg(a - 0.15, V + 0.11, N - 0.3, 0.17, 0.07, 0.08), 5);
      add(ball(X, V - 0.0, N - 0.34, 0.09), 6);
      add(egg(a - 0.19, V - 0.1, N - 0.26, 0.075, 0.06, 0.05), 12);
      add(smax(egg(X, V - 0.28, N + 0.02, 0.39, 0.34, 0.32), 0.21 - V, 0.03), 6);
      add(limb(a, V, N, 0, 0.25, 0.28, 0.37, 0.22, 0.02, 0.08), 7);
    }
    // Sweets, all looking up at the viewer.
    const pile = SWEETMAS_DISCS;
    for (let i = 0; i < pile.length; i += 5) {
      const u = x - pile[i], r = pile[i + 3], b = y - pile[i + 1], c = z - pile[i + 2];
      if (abs(u) < r + 0.3 && abs(b) < r + 0.3) add(smax(hypot(u, b * 0.75 + c * 0.66) - r, abs(c * 0.75 - b * 0.66) - 0.07, 0.07), pile[i + 4]);
    }
    for (let i = 0; i < SWEETMAS_BALLS.length; i += 5) add(ball(x - SWEETMAS_BALLS[i], y - SWEETMAS_BALLS[i + 1], z - SWEETMAS_BALLS[i + 2], SWEETMAS_BALLS[i + 3]), SWEETMAS_BALLS[i + 4]);
    const u = x - 0.08, v = (y + 0.6) * 0.7 + (z - 0.9) * 0.71, n = (z - 0.9) * 0.7 - (y + 0.6) * 0.71, t = atan2(u, v);
    add(smax(hypot(u, v) - 0.27 - 0.035 * cos(t * 6), abs(n) - 0.07, 0.06), 8);
    // Everything is cut off flush where the resin ends.
    const d = dist(), m = material();
    begin();
    add(max(d, g), m);
    const e = 0.86 - 0.26 * clamp((z - 0.6) / 1.4), h = 1.78 + 0.42 * y - 0.04 * x;
    add(max(hypot(abs(x) - e, y + e) - 0.016, z - h), 13);
    add(max(hypot(x - e, y - e) - 0.016, z - h), 13);
    add(max(hypot(y + e, (z - h) * 0.96) - 0.016, abs(x) - e), 13);
    add(max(hypot(x - e, (z - h) * 0.96) - 0.016, abs(y) - e), 13);
  }
  // The tin: a printed band between two rolled rims.
  add(smax(rect(x, y, 0.95, 0.95, 0.26), abs(z - 0.37) - 0.37, 0.04), 0);
  add(min(sweetmasHoop(x, y, z, 0.97, 0.08, 0.075), sweetmasHoop(x, y, z, 0.93, 0.73, 0.075)), 1);
  return max(g < 0.4 ? dist() : min(dist(), g), -z);
}, { step: 0.6, defaults: { snow: '#f4ece0', beard: '#f8f4ee', brim: '#f6f2ec', ink: '#221c20', glass: '#f4e4cc' } });

// --- shirouu.kaps: Blobby Seal --------------------------------------------------------------------------------
// The blobby animals: a glossy head as wide as the key, sitting on a plain white block. The seal has two round
// cheeks for a muzzle, brows like thumbprints and a flipper on either side.

const blobbyBlock = (x, y, z) => cap(x, y, z, 0.62, 0.05, 0, 0.76);

model('d5a949e3', 'shirouu.kaps', 'Blobby Seal', 'body fin block muzzle nose eye brow cheek', { fin: 'body', brow: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.17, Y = y - 0.02, v = Z * 0.71 + Y * 0.704, n = Z * 0.704 - Y * 0.71;
  begin();
  add(blobbyBlock(x, y, z), 2);
  if (z > 0.3) {
    add(egg(x, v, n, 0.95, 0.74, 0.86), 0);
    add(ball(ax - 1.0, v + 0.27, n - 0.06, 0.205), 1);
    if (n > 0.2) {
      paint(egg(ax - 0.73, v + 0.14, n - 0.55, 0.09, 0.1, 0.2), 7);
      add(egg(ax - 0.2, v - 0.0, n - 0.8, 0.215, 0.185, 0.2), 3);
      add(egg(x, v - 0.13, n - 0.95, 0.075, 0.055, 0.08), 4);
      add(egg(ax - 0.56 + 0.3 * (v + 0.02), v + 0.02, n - 0.67, 0.075, 0.095, 0.07), 5);
      add(egg(ax - 0.37, v - 0.32, n - 0.7, 0.1, 0.085, 0.07), 6);
    }
  }
  return dist();
}, { step: 0.75, defaults: { block: '#f6f6fa', nose: '#2c3444', eye: '#2c3444', cheek: '#f0a0b8' } });

// --- shirouu.kaps: Blobby Mochi Bunny -------------------------------------------------------------------------
// A rounder head with two folded pastel ears flopping forward from the crown, a dash for a mouth and a bob of a tail.

model('5d6eeb78', 'shirouu.kaps', 'Blobby Mochi Bunny', 'body ear fold block eye cheek', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 1.2, Y = y - 0.02, v = Z * 0.71 + Y * 0.704, n = Z * 0.704 - Y * 0.71;
  begin();
  add(blobbyBlock(x, y, z), 3);
  if (z > 0.3) {
    add(egg(x, v, n, 0.92, 0.8, 0.86), 0);
    add(ball(x, v - 0.74, n + 0.24, 0.17), 0);
    if (n > 0.2) {
      paint(min(disc(ax - 0.31, v + 0.02, 0.08), rect(x, v + 0.1, 0.13, 0.04, 0.03)), 4);
      paint(disc(ax - 0.42, v + 0.17, 0.095, 0.1), 5);
    }
    const e = smax(limb(ax, v, n, 0.48, 0.34, 0.62, 0.59, 0.57, 0.38, 0.19, 0.31), abs((ax - 0.56) * 0.5 + (v - 0.5) * 0.4 + (n - 0.5) * 0.77) - 0.17, 0.12);
    add(e, 1);
    if (n > 0.2) paint(max(line(ax, v, 0.47, 0.3, 0.56, 0.86, 0.06), e - 0.02), 2);
  }
  return dist();
}, { step: 0.75, defaults: { block: '#f4f5fb', eye: { c: '#1c191e', matte: true }, cheek: '#f090b0' } });

// --- shirouu.kaps: Blobby Cat ---------------------------------------------------------------------------------
// The cat of the family: rounded ears with pink linings, two strokes of whiskers and a green bow of two leaves on the crown.

model('d3f5f5f7', 'shirouu.kaps', 'Blobby Cat', 'body earl earr inner block leaf shine eye mouth whisker cheek', { earr: 'earl', earl: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.13, Y = y - 0.02, v = Z * 0.71 + Y * 0.704, n = Z * 0.704 - Y * 0.71;
  begin();
  add(blobbyBlock(x, y, z), 4);
  if (z > 0.3) {
    add(egg(x, v, n, 0.95, 0.79, 0.86), 0);
    if (n > 0.2) {
      paint(disc(ax - 0.45, v - 0.16, 0.07, 0.075), 7);
      paint(min(line(ax, v, 0, 0.29, 0, 0.21, 0.038), line(ax, v, 0, 0.21, 0.11, 0.12, 0.038)), 8);
      paint(min(line(ax, v, 0.76, 0.19, 0.87, 0.24, 0.035), line(ax, v, 0.76, 0.05, 0.89, 0.06, 0.035)), 9);
      paint(disc(ax - 0.6, v - 0.03, 0.09, 0.08), 10);
    }
    // Ears: soft triangles that point up and outwards.
    const p = (ax - 0.72) * 0.84 - (v - 0.58) * 0.54, q = (ax - 0.72) * 0.54 + (v - 0.58) * 0.84;
    const e = smax(smax(smax((abs(p) + 0.5 * q - 0.24) * 0.88, -0.3 - q, 0.1), q - 0.26, 0.16), abs(n - 0.16) - 0.16, 0.14);
    add(e, x < 0 ? 1 : 2);
    if (n > 0.2) add(egg(p, q + 0.0, n - 0.28, 0.16, 0.19, 0.07), 3);
    // Leaves.
    const s = (ax - 0.22) * 0.94 - (v - 0.86) * 0.34, t = (ax - 0.22) * 0.34 + (v - 0.86) * 0.94;
    add(smax(egg(s, t, n - 0.12, 0.23, 0.24, 0.17), (abs(s) + 0.5 * t - 0.26) * 0.85, 0.1), 5);
    if (n > 0.16) paint(line(ax, v, 0.14, 0.8, 0.27, 0.95, 0.03), 6);
  }
  return dist();
}, { step: 0.7, defaults: { inner: '#f4b8d0', block: '#f0f2f8', leaf: '#b4dc9c', shine: '#e8f4dc', eye: { c: '#1c1a1e', matte: true }, mouth: { c: '#1c1a1e', matte: true }, whisker: { c: '#1c1a1e', matte: true }, cheek: '#f8bccc' } });

// --- shirouu.kaps: UV Resin Cherry Caps -----------------------------------------------------------------------
// A plain key of the low profile with a good scoop to it, cast in swirling resin with metal leaf caught under the top.

model('7d7bf686', 'shirouu.kaps', 'UV Resin Cherry Caps', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.7, 0.04, 0, 1.1), (z - 0.93 - 0.1 * y - 0.15 * x * x) * 0.97, 0.06), 0);
  if (z > 0.8) paint(max(abs(x) - 0.72, 0.78 - z), 1);
  return dist();
}, { step: 0.8 });

// --- shirouu.kaps: Shiny Kitsune Mask -------------------------------------------------------------------------
// The festival fox again, in pearly resin: taller ears with a hollow in front of them, round eyes and a long wavering grin.

const shinyKitsuneBlank = (x, y, z) => {
  const ax = abs(x), t = clamp(z / 1.3), w = 1 - 0.2 * t - 0.02 * t * t, r = 0.22;
  const p = ax - w + r, q = abs(y - 0.02) - w + r, side = (hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.95;
  const b = (ax - 0.52) / 0.24, ear = 0.36 * Math.exp(-b * b) * smooth(0.12, 0.62, y);
  return smax(smax(side, (z - 1.0 - 0.32 * y - ear) * 0.74, 0.15), -z, 0.04);
};

model('ee05ffca', 'shirouu.kaps', 'Shiny Kitsune Mask', 'body ear flower mouth whisker', {}, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(shinyKitsuneBlank(x, y, z), 0);
  if (y > -0.86 && z > 0.55 && dist() < 0.05) {
    paint(poly(ax, y, [0.39, 0.25, 0.65, 0.25, 0.52, 0.42]) - 0.03, 1);
    const f = hypot(x, y - 0.2), a = atan2(x, y - 0.2), k = a - round(a / 1.2566) * 1.2566;
    paint(min(f - 0.07, hypot(f * cos(k) - 0.095, f * sin(k)) - 0.052), 2);
    paint(min(disc(ax - 0.215, y - 0.16, 0.035, 0.06), disc(ax - 0.32, y - 0.13, 0.035, 0.055), disc(ax - 0.44, y - 0.11, 0.04)), 2);
    paint(disc(ax - 0.44, y + 0.1, 0.068), 3);
    paint(min(line(ax, y, 0, -0.28, 0.17, -0.38, 0.05), line(ax, y, 0.17, -0.38, 0.31, -0.27, 0.05)), 3);
    paint(min(line(ax, y, 0.57, -0.17, 0.72, -0.13, 0.036), line(ax, y, 0.57, -0.33, 0.72, -0.33, 0.036)), 4);
  }
  return dist();
}, { step: 0.7, defaults: { ear: { c: '#0c0c0e', matte: true }, flower: { c: '#0c0c0e', matte: true }, mouth: { c: '#0c0c0e', matte: true }, whisker: '#eef4f0' } });

// --- Sinpra Caps: Kappa ---------------------------------------------------------------------------------------
// A river imp that is all bill: a duck's beak as wide as the key, turned down at the corners, staring eyes, and
// a fringe of wet hair round the dish on top of its head.

const kappaFringe = (a) => (a < 0.24 ? 0.12 + 1.75 * a : a < 0.46 ? 0.54 + 0.2 * (a - 0.24) : a < 0.7 ? 0.58 - 0.9 * (a - 0.46) : 0.36 - 3 * (a - 0.7));

model('870c8099', 'Sinpra Caps', 'Kappa', 'body dish hair eye beak lip nostril', { dish: 'body', lip: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.26, 0.28, 0.16), 0);
  if (z > 1.1) paint(rect(x, y - 0.6, 0.72, 0.28, 0.18), 1);
  if (n > 0.05 && v < 0.8) {
    const bite = -0.42 - 0.56 * ax * ax;
    // Beak: a wedge from between the eyes to both corners, and the lip below it.
    raise(smax(max((v - 0.15 + 1.04 * (ax - 0.1)) * 0.75, ax * 0.8 - 0.75), (bite - v) * 0.8, 0.06), 0.1 + 0.13 * clamp(1 - ax), 4, 0.1);
    raise(smax(smax((v - bite) * 0.8, -0.98 - v, 0.1), ax - 0.84, 0.1), 0.08 + 0.07 * clamp(1 - ax), 5, 0.08);
    sink(disc(ax - 0.12, v + 0.05, 0.036, 0.046), 0.08, 6, 0.02);
    add(ball(ax - 0.43, v - 0.27, n - 0.28, 0.225), 3);
  }
  // Hair: a ring round the dish with one lock between the eyes and long ones at the corners.
  if (z > 0.35 && dist() < 0.2) {
    const front = kappaFringe(ax) - v, side = 0.62 + 0.24 * abs(((y * 2.2 + 0.3) % 1 + 1) % 1 - 0.5) * 2 - z;
    const over = z > 1.1 ? -rect(x, y - 0.6, 0.72, 0.28, 0.18) : -1;
    raise(max(n > 0.06 && ax < 0.93 ? front * 0.6 : side * 0.8, over), 0.075, 2, 0.05);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f4f2ec', nostril: '#2c2420' } });

// --- Sinpra Caps: Tengu V1 ------------------------------------------------------------------------------------
// The first long-nosed goblin: a lumpy block of a head with dabs of paint for brows, cheeks and a drooping mouth.

model('df77dda7', 'Sinpra Caps', 'Tengu V1', 'body brow eye nose cheek mouth', { nose: 'body', cheek: 'brow', mouth: 'brow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.26, 1.26, 0.32, 0.24), 0);
  if (n > -0.3) {
    // Folds at the temples and over the brows, cheeks, chin.
    melt(egg(ax - 0.42, v - 0.72, n - 0.12, 0.44, 0.2, 0.24), 0.08, 0);
    melt(tube(ax, v, n, [0.8, 0.8, 0.1, 0.09, 0.92, 0.4, 0.16, 0.08, 0.86, -0.1, 0.18, 0.08]), 0.08, 0);
    melt(egg(ax - 0.5, v + 0.22, n - 0.2, 0.36, 0.3, 0.24), 0.12, 0);
    melt(egg(x, v + 0.88, n - 0.2, 0.44, 0.2, 0.22), 0.12, 0);
    if (n > 0) {
      carve(limb(ax, v, n, 0.16, 0.0, 0.52, 0.44, -0.5, 0.5, 0.05, 0.05), 0.08, 0);
      add(ball(ax - 0.42, v - 0.14, n - 0.36, 0.2), 2);
      melt(egg(ax - 0.18, v - 0.0, n - 0.38, 0.16, 0.14, 0.16), 0.06, 0);
      add(limb(x, v, n, 0, 0.12, 0.3, 0, -0.08, 1.14, 0.2, 0.22), 3);
      // Paint laid on thickly.
      add(tube(ax, v, n, [0.2, 0.44, 0.44, 0.11, 0.44, 0.54, 0.42, 0.15, 0.74, 0.37, 0.34, 0.14]), 1);
      add(egg((ax - 0.68) * 0.9 + (v + 0.34) * 0.3, (v + 0.34) * 0.9 - (ax - 0.68) * 0.3, n - 0.4, 0.13, 0.17, 0.09), 4);
      add(tube(ax, v, n, [0, -0.36, 0.5, 0.1, 0.24, -0.42, 0.5, 0.1, 0.44, -0.62, 0.42, 0.1, 0.52, -0.78, 0.36, 0.1]), 5);
      if (material() === 1 && dist() < 0.04) swell(0.008 * sin(v * 40 + 4 * noise(x * 6, v * 6, 1, 2)));
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f2efe8' } });

// --- Sinpra Caps: Kitsune -------------------------------------------------------------------------------------
// A fox mask folded round the key: ears standing on the back corners, slit eyes in the dip behind a broad blunt snout.

model('da0d7491', 'Sinpra Caps', 'Kitsune', 'body eye spot whisker tooth', { tooth: 'spot' }, (x, y, z) => {
  const ax = abs(x), t = clamp(z / 1.2);
  begin();
  // Walls, then everything above the dip cut away.
  const w = 1 - 0.14 * t, r = 0.18, p = ax - w + r, q = abs(y) - w + r, side = (hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.96;
  add(smax(side, (z - 0.9 - 0.16 * y) * 0.95, 0.08), 0);
  // In front the walls lean in to the top of the snout.
  const f = 0.54 + 0.4 * (1.15 - z);
  carve(max(y + 0.07 - 0.1 * z, (f - ax) * 0.93), 0.06, 0);
  // Ears: tall leaning triangles, hollow towards the front.
  const a = ax - 0.5 - 0.1 * (z - 0.9), b = y - 0.6 - 0.12 * (z - 0.9), lean = clamp((2.06 - z) / 1.15);
  melt(smax(smax((abs(a) - 0.43 * lean) * 0.9, (abs(b) - 0.26 * lean - 0.03) * 0.95, 0.16), z - 1.92, 0.1), 0.1, 0);
  carve(egg(a + 0.02, b + 0.24, z - 1.36, 0.24, 0.21, 0.46), 0.04, 0);
  // Snout: rises a little to the nose.
  melt(smax(smax(smax((ax - f) * 0.92, side, 0.12), y - 0.04, 0.1), (z - 1.06 + 0.16 * y) * 0.97, 0.14), 0.05, 0);
  if (y < 0.3 && z > 0.7) {
    const e = poly(ax, y - 0.06, [0.16, -0.06, 0.4, 0.16, 0.9, 0.2, 0.68, -0.06]);
    sink(e - 0.02, 0.07, 1, 0.03);
    // Nostrils and the crease beside them.
    if (y < -0.4) carve(limb(ax, y, z, 0.1, -0.68, 1.2, 0.2, -0.88, 1.02, 0.04, 0.03), 0.03, 0);
  }
  if (z > 0.8) add(egg(x, y - 0.26, z - 0.95, 0.14, 0.13, 0.05), 2);
  if (y < -0.6) add(egg(ax - 0.27, y + 0.92, z - 0.42, 0.15, 0.09, 0.17), 4);
  if (ax > 0.6 && dist() < 0.05) paint(min(line(y, z, -0.02, 0.86, 0.22, 0.08, 0.06), line(y, z, -0.04, 0.86, -0.06, 0.08, 0.06)), 3);
  return max(dist(), -z);
}, { step: 0.55 });

// --- Sinpra Caps: Tsukumogami ---------------------------------------------------------------------------------
// An ordinary key that has come to life corner to corner: one eye at the far left and, out of a ragged mouth,
// a fat rough tongue hanging over the near right corner.

model('d6b20b93', 'Sinpra Caps', 'Tsukumogami', 'body lid eye pupil lip tongue cheek', { lid: 'body', lip: 'body', cheek: 'body', pupil: 'eye' }, (x, y, z) => {
  const p = (x + y) * 0.707, q = (x - y) * 0.707, k = abs(p);
  begin();
  add(cap(x, y, z, 0.72, 0.04, 0, 1.02), 0);
  if (z > 0.3 && q > -1) {
    if (z > 0.8) {
      // The skin swells into a cheek on either side of the mouth, and the lids round the eye.
      melt(egg(p, q + 0.02, z - 0.98, 0.62, 0.26, 0.14), 0.1, 0);
      add(smax(smax(hypot(p, q + 0.22) - 0.46, hypot(p, q + 0.78) - 0.46, 0.03), abs(z - 1.0) - 0.1, 0.05), 1);
      carve(smax(smax(hypot(p, q + 0.24) - 0.39, hypot(p, q + 0.76) - 0.39, 0.02), 0.98 - z, 0.02), 0.03, 1);
      add(egg(p, q + 0.5, z - 0.98, 0.18, 0.17, 0.14), 2);
      paint(max(disc(p, q + 0.47, 0.07), 1.0 - z), 3);
      paint(disc(k - 0.56, q + 0.09, 0.11), 6);
    }
    // Mouth and tongue.
    add(tube(k, q, z, [0, 0.08, 1.08, 0.1, 0.34, 0.13, 1.08, 0.1, 0.62, 0.34, 0.99, 0.09]), 4);
    let d = smax(smax(limb(p, q, z, 0, 0.32, 0.86, 0, 0.72, 0.84, 0.6, 0.38), 0.1 + 0.3 * k * k - q, 0.05), k - 0.6, 0.1);
    d = smax(d, abs(z - 1.0 + 0.4 * max(q - 0.6, 0)) - 0.24, 0.16);
    add(d, 5);
    if (material() === 5 && dist() < 0.06) { swell(-0.05 * smooth(0.09, 0, k) * smooth(1.2, 0.5, q)); swell(0.022 * (noise(x * 24, y * 24, z * 24, 5) - 0.5)); }
  }
  return dist();
}, { step: 0.55 });

// --- Sinpra Caps: Oni ----------------------------------------------------------------------------
// A red ogre on a leaning block: brows like two brushes, tusks curling up from the corners of the
// mouth, a ringed horn over each eye and rolled curls down the sides of the head.

const ONI_NOSE = [-0.3, 0.62, 0.08, 0.62, 0.3, -0.06, 0.29, -0.2, -0.3, -0.2];
const ONI_TUSK = [0.4, -0.72, 0.78, -0.66, 0.79, -0.44, 0.66, -0.16, 0.47, 0.0, 0.47, -0.2, 0.42, -0.42];

model('79749b4a', 'Sinpra Caps', 'Oni', 'body horn horntwo brow browtwo eye tusk curl gap', { horntwo: 'horn', browtwo: 'brow', tusk: 'horn', curl: 'brow', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, side = x > 0 ? 1 : 0;
  begin();
  add(wedge(x, y, z, 0.9, 0.15, 1.3, 0.3, 0.16), 0);
  if (dist() > 0.8) return dist() - 0.62;
  // Curls: a small roll at the ear, a large one at the jaw, and their ends running round under the chin.
  if (ax > 0.6) {
    const w = ax - 0.99;
    add(smax(disc(v - 0.12, n + 0.02, 0.27), abs(w) - 0.06, 0.05), 7);
    add(coil(v - 0.12, n + 0.02, w - 0.09, 0.27, 1.3, 0.07, 0.5), 7);
    add(smax(disc(v + 0.48, n - 0.04, 0.35), abs(w) - 0.07, 0.05), 7);
    add(coil(v + 0.48, n - 0.04, w - 0.1, 0.35, 1.4, 0.08, 0.1), 7);
  }
  if (z < 0.4) add(tube(ax, y, z, [0, -0.98, 0.05, 0.075, 0.45, -0.98, 0.06, 0.08, 0.86, -0.94, 0.14, 0.1]), 7);
  if (n > -0.1) {
    // Folds fanning out from the bridge of the nose.
    if (v > 0.4) { const f = (v - 0.4) * 0.34; for (const k of [0.0, 0.62, 1.3]) carve(max(abs(ax - k * (0.07 + f)) - 0.02, 0.48 - v, 0.2 - n), 0.05, 0); }
    // Heavy bone behind the brows, and the cheeks.
    melt(egg(ax - 0.5, v - 0.36, n - 0.18, 0.46, 0.28, 0.24), 0.1, 0);
    melt(egg(ax - 0.62, v + 0.1, n - 0.18, 0.3, 0.26, 0.24), 0.1, 0);
    add(ball(ax - 0.45, v - 0.04, n - 0.34, 0.2), 5);
    const ridge = 0.5 + 0.34 * smooth(0.62, -0.1, v) - 0.55 * ax;
    melt(smax(poly(ax, v, ONI_NOSE), n - ridge, 0.1), 0.03, 0);
    melt(tube(ax, v, n, [0.26, -0.02, 0.38, 0.05, 0.46, -0.2, 0.36, 0.05, 0.56, -0.34, 0.34, 0.04]), 0.06, 0);
    // The mouth: lip, a row of teeth that bite past each other, two tusks.
    melt(limb(ax, v, n, 0, -0.29, 0.42, 0.4, -0.31, 0.36, 0.055), 0.03, 0);
    melt(egg(x, v + 0.86, n - 0.14, 0.86, 0.24, 0.3), 0.08, 0);
    melt(tube(ax, v, n, [0, -0.78, 0.38, 0.08, 0.46, -0.76, 0.34, 0.08, 0.8, -0.58, 0.26, 0.06]), 0.06, 0);
    if (v < 0.1) {
      add(smax(rect(ax, v + 0.53, 0.46, 0.18, 0.03), abs(n - 0.3) - 0.12, 0.03), 6);
      const t = x / 0.2, zig = abs(t - 2 * floor(t / 2) - 1) * 2 - 1;
      carve(max(abs(v + 0.53 - 0.17 * zig) - 0.036, ax - 0.44, 0.34 - n), 0.02, 8);
      add(smax(poly(ax, v, ONI_TUSK), abs(n - 0.34) - 0.14 + 0.1 * smooth(-0.5, 0, v), 0.07), 6);
    }
    // Brows: combed outwards, higher at the outer end.
    const p = (ax - 0.52) * 0.95 + (v - 0.42) * 0.31, q = (v - 0.42) * 0.95 - (ax - 0.52) * 0.31, b = egg(p, q, n - 0.42, 0.46, 0.27, 0.2);
    add(b < 0.08 ? b - 0.02 * sin(q * 54 + 7 * noise(x * 7, v * 7, 1, 4)) : b, 3 + side);
  }
  // Horns, ringed from root to tip.
  if (v > 0.55) { const h = limb(ax, v, n, 0.6, 0.86, 0.12, 0.66, 1.2, 0.32, 0.23, 0.07), l = (v - 0.86) * 0.86 + (n - 0.1) * 0.5; add((h - 0.03 * abs(sin(l * 24))) * 0.85, 1 + side); }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#e8e4dc' } });

// --- T-Art Universe: Catronaut ---------------------------------------------------------------------
// A cat in a space helmet: a glass front as wide as the key, a band over it, ears that lie flat on
// the corners, earphones, and two paws holding on to the sill.

const CATRONAUT_GLASS = [-0.3, 0.62, 0.5, 0.62, 0.78, 0.54, 0.83, 0.1, 0.72, -0.3, 0.48, -0.52, -0.3, -0.54];
const CATRONAUT_EAR = [0.44, 0.76, 0.78, 1.1, 0.92, 1.08, 1.02, 0.6, 0.6, 0.5];

model('d51b769', 'T-Art Universe', 'Catronaut', 'body band ear pad visor paw toe belt dot', { ear: 'band', pad: 'band', paw: 'body', toe: 'paw', belt: 'body', dot: 'belt' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.2, 1.24, 0.08, 0.2), hypot(x * 0.8, v - 0.05) - 0.92, 0.2), 0);
  if (v < 0.3) melt(wedge(x, y, z, 0.88, 0.16, 0.8, 0.02, 0.2), 0.1, 0);
  if (dist() > 0.8) return dist() - 0.62;
  // The helmet, one smooth shell bowed round the glass.
  const bow = 0.2 * ax * ax;
  melt(smax(rect(x, v - 0.06, 0.97, 0.9 - 0.14 * ax * ax, 0.42), max(n - 0.42 + bow, -0.5 - n), 0.18), 0.06, 0);
  add(smax(disc(v - 0.02, n + 0.02, 0.3, 0.25), abs(ax - 0.98) - 0.13, 0.12), 3);
  if (v > 0.45) {
    const e = poly(ax, v, CATRONAUT_EAR) - 0.02;
    melt(smax(e, abs(n - 0.0) - 0.17, 0.08), 0.05, 0);
    if (n > 0.08) paint(e + 0.075, 2);
    add(smax(abs(v - 0.82 + 0.26 * ax * ax) - 0.125, max(ax - 0.7, abs(n - 0.36 + bow) - 0.15), 0.08), 1);
  }
  if (n > 0.1) {
    const g = poly(ax, v, CATRONAUT_GLASS);
    add(smax(g - 0.035, n - 0.62 + 0.2 * ax * ax + 0.14 * v * v, 0.12), 4);
  }
  if (v < -0.4) {
    // Belt with studs, paws with their toes over the edge.
    add(box(x, v + 0.84, n - 0.18, 0.56, 0.12, 0.16, 0.05), 7);
    if (n > 0.2) add(ball(ax < 0.13 ? x : ax - 0.26, v + 0.84, n - 0.33, 0.055), 8);
    add(egg(ax - 0.87, v + 0.78, n - 0.26, 0.24, 0.24, 0.26), 5);
    if (material() === 5) { if (dist() < 0.05 && v < -0.74) swell(-0.04 * smooth(0.04, 0, abs(abs(ax - 0.87) - 0.08))); paint(disc(ax - 0.86, v + 0.64, 0.15, 0.08), 6); }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- T-Art Universe: King --------------------------------------------------------------------------
// A crown pulled down over the eyes, a round nose under it, and a beard for all the rest.

const KING_CROWN = [-0.4, 1.17, 0.2, 1.17, 0.36, 1.04, 0.41, 0.8, 0.6, 0.7, 0.86, 0.74, 0.93, 1.06, 1.16, 1.1, 1.2, -0.08, -0.4, -0.08];
const KING_LION = [-1.05, 0.16, -0.5, 0.56, 0.2, 0.3, 0.2, -0.5, -0.66, -0.62, -0.7, -0.4, -0.46, -0.24, -1.0, -0.14];

model('627f8d15', 'T-Art Universe', 'King', 'body crown band gem lion skin beard foot stud hair mouth nose', { nose: 'skin', band: 'crown', lion: 'gem', stud: 'gem', foot: 'stud', hair: 'beard' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.08, 0.06, 0.2), 0);
  if (dist() > 1) return dist() - 0.88;
  if (v > -0.2) {
    add(smax(egg(x, v - 0.5, n + 0.08, 0.92, 0.52, 0.5), -z, 0.04), 9);
    // The crown runs round the head; s is measured along it.
    const r = hypot(x, n + 0.55), s = 1.07 * atan2(x, n + 0.55), as = abs(s), c = poly(as, v, KING_CROWN), t = r - 1.06;
    add(smax(c, abs(t + 0.02) - 0.08, 0.05), 1);
    add(smax(rect(s, v - 0.21, 1.5, 0.28, 0.02), abs(t) - 0.105, 0.07), 2);
    for (const [a, k] of [[0, 1], [0.98, 0.8]]) add(max((abs(as - a) / 0.2 + abs(v - 0.24) / 0.2) * 0.13 + abs(t - 0.08) - 0.16 * k, -0.2) * 0.7, 3);
    if (as < 0.4 && v > 0.5) {
      const p = (s - 0.02) / 0.29, q = (v - 0.82) / 0.29, l = min(poly(p, q, KING_LION), disc(p - 0.2, q - 0.06, 0.76, 0.94) - 0.07 * sin(atan2(q, p - 0.2) * 7)) * 0.29;
      add(smax(l, abs(t - 0.05) - 0.07, 0.04), 4);
      if (material() === 4) carve(max(min(line(p, q, -0.12, 0.66, 0.2, 0.2, 0.08), line(p, q, 0.2, 0.2, 0.06, -0.46, 0.08), line(p, q, 0.62, 0.5, 0.56, -0.4, 0.07), disc(p + 0.36, q - 0.2, 0.13)) * 0.29, 0.07 - t), 0.02, 4);
    }
    add(egg(ax - 1.03, v - 0.45, n + 0.24, 0.12, 0.14, 0.14), 8);
  }
  add(ball(ax - 0.86, v + 0.92, n - 0.02, 0.19), 7);
  if (n > -0.2 && v < 0.2) {
    // Beard: five thick locks under the lip, then the moustache swept out to both sides.
    melt(egg(x, v + 0.7, n - 0.14, 0.7, 0.3, 0.3), 0.03, 6);
    const low = 0.2 * x * x;
    melt(limb(every(x, 5, 0.25), v, n + low, 0, -0.6, 0.4, 0, -0.94 + low, 0.3, 0.13, 0.12), 0.03, 6);
    const a = atan2(ax, 0.16 - v), p = (ax - 0.52) * 0.92 - (v + 0.42) * 0.39, q = (v + 0.42) * 0.92 + (ax - 0.52) * 0.39, m = egg(p, q, n - 0.24, 0.62, 0.28, 0.34 - 0.1 * ax);
    add(m < 0.1 ? (m - 0.042 * sin(a * 25 + 1)) * 0.8 : m - 0.034, 6);
    add(egg(ax - 0.47, v + 0.13, n - 0.34, 0.37, 0.2, 0.2), 5);
    add(egg(x, v + 0.23, n - 0.56, 0.32, 0.25, 0.26), 11);
    carve(max(abs(v + 0.6 - 0.8 * x * x) - 0.028, ax - 0.2, 0.3 - n), 0.03, 10);
  }
  return max(dist(), -z);
}, { step: 0.5, defaults: { mouth: '#241a1c' } });

// --- T-Art Universe: Sentinel ----------------------------------------------------------------------
// A knight who grins under a slotted visor with a keel down the middle. A crest with three arms sits
// on the brow, a winged horn on each corner and a comb behind.

const SENTINEL_HELM = [-0.4, 1.02, 0.5, 1.0, 0.86, 0.88, 1.06, 0.5, 1.04, 0.1, 0.7, 0.03, 0.3, -0.06, 0.0, -0.17, -0.4, -0.17];
const SENTINEL_GRIN = [-0.3, -0.38, 0.26, -0.34, 0.5, -0.25, 0.72, -0.08, 0.7, -0.32, 0.52, -0.57, 0.28, -0.72, -0.3, -0.76];

model('b322d4a5', 'T-Art Universe', 'Sentinel', 'body helm slot crest horn plume face teeth strap block collar gap', { gap: 'face', crest: 'horn', plume: 'strap', collar: 'crest', slot: 'body', horn: 'helm', block: 'helm' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.2, 1.1, 0.04, 0.2), 0);
  if (dist() > 1) return dist() - 0.88;
  if (v > 0.2) {
    // Comb behind the crest, winged horns on the corners.
    { const w = v - 0.96; add((smax(rect(x + 0.03, w, 0.25 - 0.12 * w, 0.27, 0.05), abs(n) - 0.22, 0.06) - (dist() < 0.4 ? 0.03 * sin((v - n) * 24 + 5 * x * x) : 0)) * 0.8, 5); }
    add(tube(ax, v, n, [0.98, 0.36, -0.12, 0.13, 0.96, 0.72, 0.0, 0.17, 0.84, 0.92, 0.08, 0.13, 0.86, 1.14, 0.18, 0.03]), 4);
  }
  if (n > -0.4 && v < 0.2) {
    // Face: long cheeks, the tip of the nose, and the grin from ear to ear.
    add(egg(x, v + 0.3, n - 0.0, 0.88, 0.58, 0.52), 6);
    if (n > 0) {
      add(egg(x, v + 0.22, n - 0.6, 0.13, 0.1, 0.12), 6);
      const g = poly(ax, v, SENTINEL_GRIN), deep = n - 0.53 + 0.32 * ax * ax;
      melt(hypot(g - 0.075, deep + 0.02) - 0.085, 0.06, 6);
      add(smax(g + 0.01, deep - 0.05, 0.1), 7);
      if (material() === 7) { paint(abs(v + 0.56 - 0.45 * ax * ax) - 0.024, 11); }
    }
    // Straps, blocks and the collar.
    add(limb(ax, v, n, 0.96, -0.1, 0.12, 0.8, -0.72, 0.26, 0.12, 0.12), 8);
    add(box(ax - 0.78, v + 0.89, n - 0.13, 0.24, 0.13, 0.23, 0.04), 9);
    add(box(x, v + 0.96 - 0.12 * ax * ax, n - 0.32, 0.52, 0.09, 0.12, 0.05), 10);
  }
  if (v > -0.35) {
    // Visor.
    const keel = 0.72 - 0.34 * ax - 0.28 * ax * ax - 0.5 * max(0, v - 0.4) * max(0, v - 0.4);
    add(smax(poly(ax, v, SENTINEL_HELM) - 0.01, max((n - keel) * 0.82, -0.36 - n), 0.08), 1);
    if (n > 0) {
      for (const [a, c, h, w] of [[0.27, 0.42, 0.28, 0.095], [0.57, 0.44, 0.21, 0.085], [0.83, 0.46, 0.14, 0.07]]) {
        const d = line(ax, v, a, c - h + w, a + 0.02, c + h - w, w);
        carve(max(d, keel - 0.13 - n), 0.06, 2);
      }
      const k = n - 0.02;
      add(tube(ax, v, k, [0, 0.94, 0.55, 0.12, 0.3, 0.94, 0.42, 0.1, 0.56, 0.84, 0.36, 0.08]), 3);
      add(tube(x, v, k, [0, 0.94, 0.55, 0.12, 0, 0.66, 0.66, 0.1, 0, 0.42, 0.7, 0.05]), 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.45, defaults: { teeth: '#f2efe6' } });

// --- T-Art Universe: Bull --------------------------------------------------------------------------
// The first bull: a broad window in a square frame, a horn stood on a ball at each corner, folds of
// skin round the nostrils and a ring hanging out of them. A lid with a plate closes the top.

model('afaf2381', 'T-Art Universe', 'Bull', 'body frame visor horn ring foot side badge nostril', { frame: 'body', horn: 'body', foot: 'horn', side: 'foot', badge: 'frame' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.12, 1.24, 0.12, 0.12), v > -0.06 ? 1 : 0);
  if (dist() > 1) return dist() - 0.88;
  if (z > 1.1) add(slab(max(abs(y - 0.48) - 0.24, abs(x) + 0.5 * abs(y - 0.48) - 0.52), z, 1.1, 1.33, 0.03), 7);
  if (v > -0.3) {
    // Frame and window.
    add(box(x, v - 0.32, n - 0.12, 0.97, 0.52, 0.3, 0.09), 1);
    if (n > 0) {
      const g = rect(x, v - 0.29, 0.84 - 0.05 * (v - 0.3), 0.36, 0.06);
      carve(smax(g - 0.02, 0.26 - n, 0.03), 0.02, 1);
      add(smax(g, n - 0.56 + 0.14 * ax * ax + 0.2 * (v - 0.29) * (v - 0.29), 0.05), 2);
    }
    // Horns.
    add(ball(ax - 1.0, v - 0.84, n + 0.02, 0.21), 3);
    melt(limb(ax, v, n, 0.93, 0.92, 0.12, 0.86, 1.24, 0.24, 0.14, 0.02), 0.04, 3);
  }
  if (v < 0.2) {
    add(max(abs(ax - 1.0) - 0.07, rect(v + 0.32, n - 0.08, 0.27, 0.12, 0.05)) - 0.02 * sin(v * 42), 6);
    // Muzzle.
    add(egg(x, v + 0.42, n - 0.02, 1.0, 0.56, 0.5), 0);
    melt(egg(x, v + 0.8, n - 0.18, 0.74, 0.22, 0.28), 0.06, 0);
    const p = ax - 0.88, q = v + 0.86;
    add(smax(max(abs(p) * 0.866 + abs(q) * 0.5, abs(q)) - 0.165, abs(n - 0.16) - 0.22, 0.05), 5);
    if (n > 0.1) {
      melt(egg(x, v + 0.36, n - 0.42, 0.42, 0.4, 0.33), 0.12, 0);
      // Folds that curl round the wide nostrils.
      melt(egg(ax - 0.36, v + 0.46, n - 0.5, 0.27, 0.27, 0.26), 0.06, 0);
      melt(tube(ax, v, n, [0.36, -0.12, 0.5, 0.05, 0.62, -0.2, 0.46, 0.08, 0.72, -0.44, 0.42, 0.09, 0.6, -0.7, 0.42, 0.08, 0.36, -0.8, 0.44, 0.05]), 0.04, 0);
      melt(tube(ax, v, n, [0.92, -0.12, 0.28, 0.05, 0.94, -0.36, 0.24, 0.06, 0.88, -0.56, 0.24, 0.04]), 0.06, 0);
      carve(egg((ax - 0.36) * 0.8 - (v + 0.52) * 0.6, (v + 0.52) * 0.8 + (ax - 0.36) * 0.6, n - 0.76, 0.15, 0.085, 0.17), 0.04, 8);
      carve(max(abs(v + 0.88 - 0.3 * x * x) - 0.02, ax - 0.5, 0.36 - n), 0.03, 0);
      add(tube(ax, v, n, [0, -0.84, 0.78, 0.075, 0.17, -0.79, 0.78, 0.075, 0.29, -0.67, 0.78, 0.065, 0.31, -0.54, 0.7, 0.05]), 4);
    }
  }
  return max(dist(), -z);
}, { step: 0.5, defaults: { ring: '#e8b43c', nostril: '#1c1a20' } });

// --- T-Art Universe: Skele Huskey ------------------------------------------------------------------
// The husky cast in two halves: a different resin on either side of the nose, tongue out, ears in
// chunky frames and ribbed bars holding the window.

const SKELEHUSKEY_GLASS = [-0.3, 0.56, 0.36, 0.55, 0.82, 0.44, 0.88, 0.16, 0.76, -0.16, 0.3, -0.16, 0.14, -0.08, -0.3, -0.08];
const SKELEHUSKEY_EAR = [0.3, 0.4, 0.46, 1.12, 0.78, 1.16, 0.96, 0.78, 0.94, 0.4];

model('27baf0', 'T-Art Universe', 'Skele Huskey', 'body half shell frame inner visor nose nosetwo tongue paw pawtwo pod', { half: 'body', nosetwo: 'nose', paw: 'body', pawtwo: 'half', pod: 'frame', inner: 'shell' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, right = x > 0 ? 1 : 0;
  begin();
  add(wedge(x, y, z, 0.86, 0.18, 1.16, 0.08, 0.18), v > -0.1 ? 2 : right);
  if (dist() > 1.15) return dist() - 1.05;
  if (v > -0.3) {
    melt(smax(rect(x, v - 0.36, 0.94, 0.5, 0.08), smax(n - 0.3, -0.5 - n, 0.08), 0.08), 0.12, 2);
    add(smax(disc(v - 0.24, n + 0.02, 0.26, 0.24), abs(ax - 1.02) - 0.11, 0.06), 11);
    // Ribbed bars left and right of the window.
    add(box(ax - 0.92, v - 0.2, n - 0.28, 0.07, 0.34, 0.12, 0.03) - (dist() < 0.3 ? 0.01 * sin(v * 34) : 0), 2);
    const e = poly(ax, v, SKELEHUSKEY_EAR);
    add(smax(e, abs(n - 0.08) - 0.1, 0.03), 4);
    add(smax(max(e, -(e + 0.14), 0.3 - ax), abs(n - 0.16) - 0.15, 0.04), 3);
    if (n > 0) add(smax(poly(ax, v, SKELEHUSKEY_GLASS) - 0.03, n - 0.58 + 0.22 * ax * ax + 0.1 * (v - 0.2) * (v - 0.2), 0.07), 5);
  }
  if (v < 0.25) {
    // Cheeks drawn out to a point, a high bridge, two jowls and the split nose between them.
    melt(egg(x, v + 0.38, n - 0.08, 0.95, 0.37, 0.4), 0.05, right);
    melt(limb(ax, v, n, 0.55, -0.42, 0.28, 1.02, -0.36, 0.16, 0.27, 0.12), 0.12, right);
    if (n > 0) {
      melt(limb(x, v, n, 0, -0.2, 0.42, 0, -0.42, 0.6, 0.12, 0.24), 0.14, right);
      melt(egg(ax - 0.28, v + 0.6, n - 0.5, 0.38, 0.27, 0.36), 0.05, right);
      if (material() < 2) paint(-1, right);
      add(egg(ax - 0.14, v + 0.45, n - 0.9, 0.15, 0.18, 0.14), 6 + right);
      add(egg(x, v + 0.8, n - 0.24, 0.5, 0.16, 0.28), right);
      add(smax(rect(x + 0.02, v + 0.94, 0.11, 0.28, 0.1), abs(n - 0.52) - 0.09 - 0.04 * smooth(0, 0.07, abs(x + 0.02)), 0.05), 8);
    }
    add(egg(ax - 0.74, v + 0.84, n - 0.14, 0.27, 0.22, 0.28), 9 + right);
    if (material() > 8 && dist() < 0.05 && v < -0.76) swell(-0.035 * smooth(0.035, 0, abs(abs(ax - 0.74) - 0.09)));
  }
  return max(dist(), -z);
}, { step: 0.5 });

// --- Amano Studio: Persona and Persona Begins ------------------------------------------------------
// Two crumpled masks side by side, one laughing and one crying, split by a crack down the middle.
// The key shows through the holes that are their eyes and mouths.

const PERSONA_HOLES = [
  // Laughing: a small eye at the edge, an arched eye, a mouth that hooks up behind the cheek.
  [-0.92, 0.46, -0.8, 0.6, -0.72, 0.42, -0.8, 0.12, -0.92, 0.1],
  [-0.7, 0.4, -0.6, 0.64, -0.34, 0.74, -0.26, 0.6, -0.44, 0.5, -0.54, 0.34],
  [-0.24, 0.22, -0.4, 0.2, -0.5, 0.0, -0.72, -0.12, -0.93, -0.1, -0.93, -0.5, -0.72, -0.44, -0.52, -0.56, -0.42, -0.34, -0.28, -0.02],
  // Crying: a slanted eye, a slit at the edge, a mouth bent over the lower lip.
  [0.14, 0.2, 0.36, 0.44, 0.74, 0.66, 0.72, 0.42, 0.48, 0.16, 0.22, 0.12],
  [0.76, 0.8, 0.86, 0.72, 0.95, 0.16, 0.88, 0.14],
  [0.08, -0.66, 0.16, -0.14, 0.38, -0.26, 0.6, -0.12, 0.82, -0.02, 0.96, -0.66, 0.8, -0.6, 0.64, -0.34, 0.4, -0.42, 0.24, -0.68],
];
const PERSONA_CRACK = [0.03, 1.0, 0.05, 0.42, 0.05, 0.04, -0.13, -0.18, -0.11, -0.48, -0.22, -1.0];

const personaMasks = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.86, 0.1, 0, 0.96), 0);
  if (dist() > 0.5) return dist() - 0.25;
  // The masks hang over the edges, further in some places than in others.
  const p = x / 0.98, q = y / 0.98, sag = 0.52 + 0.12 * sin(x * 5 + y * 4) + 0.06 * sin(y * 9 - x * 3), rim = rect(x, y, 0.93 + 0.03 * sin(y * 7 + x * 2), 0.93 + 0.03 * sin(x * 8), 0.16);
  let h = 9, k = 9;
  for (const a of PERSONA_HOLES) h = min(h, poly(p, q, a));
  for (let i = 2; i < PERSONA_CRACK.length; i += 2) k = min(k, line(p, q, PERSONA_CRACK[i - 2], PERSONA_CRACK[i - 1], PERSONA_CRACK[i], PERSONA_CRACK[i + 1], 0.012));
  const side = p > lerp(0.05, -0.2, smooth(0.1, -0.5, q)) ? 2 : 1, near = h - 0.1;
  const top = 1.1 + 0.1 * (1 - smooth(0, 0.12, abs(near))) + 0.05 * sin(p * 5 + 1) * sin(q * 6) - 0.1 * (1 - smooth(0, 0.09, k));
  add(smax(rim, max((z - top) * 0.8, sag - z), 0.1), side);
  const deep = 0.9 - z;
  carve(smax(h, deep, 0.05), 0.05, side);
  if (z < 1.0 && h < 0.04) paint(max(h - 0.03, abs(z - 0.9) - 0.09), 3);
  carve(max(k, 0.98 - z), 0.04, side);
  if (k < 0.012 && z < 1.05) paint(0.96 - z, 3);
  return dist();
};

model('b477a2ef', 'Amano Studio', 'Persona', 'body mask masktwo hole', { masktwo: 'mask', hole: 'body' }, personaMasks, { step: 0.6 });

model('eac86f0b', 'Amano Studio', 'Persona Begins', 'body mask masktwo hole', { mask: 'body', masktwo: 'body' }, personaMasks, { step: 0.6, defaults: { hole: '#1c9c86' } });

// --- Amano Studio: Pumpkin -------------------------------------------------------------------------
// An office key with a pumpkin folded out of flat faces on top of it.

const PUMPKIN_FACES = [-0.602, 0.501, 0.622, 0.461, -0.057, 0.758, 0.65, 0.356, -0.109, 0.692, 0.714, 0.348, -0.804, -0.118, 0.582, 0.459, -0.648, 0.139, 0.749, 0.416, -0.606, -0.48, 0.634, 0.401, -0.236, -0.629, 0.741, 0.324, -0.49, -0.505, 0.711, 0.368, 0.056, -0.668, 0.742, 0.332, -0.137, -0.611, 0.779, 0.311, 0.486, -0.439, 0.755, 0.362, 0.788, 0.046, 0.614, 0.465, 0.502, -0.387, 0.773, 0.363, 0.535, 0.535, 0.654, 0.407, 0.112, 0.763, 0.637, 0.358, 0.026, 0.275, 0.961, 0.275, -0.509, 0.109, 0.854, 0.38];

model('9f532c43', 'Amano Studio', 'Pumpkin', 'body pumpkin fold stem', { fold: 'pumpkin', stem: 'pumpkin' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.09, 0.03, 1.08), 0);
  if (z < 0.55) return dist();
  const u = x / 1.08, b = (y - 0.01) / 1.08, h = (z - 1.05) / 1.08;
  let d = -9, e = -9;
  for (let i = 0; i < PUMPKIN_FACES.length; i += 4) { const f = PUMPKIN_FACES[i] * u + PUMPKIN_FACES[i + 1] * b + PUMPKIN_FACES[i + 2] * h - PUMPKIN_FACES[i + 3]; if (f > d) { e = d; d = f; } else if (f > e) e = f; }
  add(max(d, -h, disc(u, b, 0.7, 0.58)), 1);
  if (material() === 1 && d - e < 0.012) paint(-1, 2);
  // A stub of a stem, cut square.
  const s = u + 0.02 + 0.2 * (b - 0.5), t = b - 0.5;
  add(max(abs(s) - 0.12 + 0.35 * t, abs(t) - 0.13, h - 0.27 + 0.3 * abs(s), -h) * 0.85, 3);
  return dist();
}, { step: 0.8 });

// --- Amano Studio: Alps Blanks -------------------------------------------------------------------------
// A plain tall key for Alps switches: a small square top with crisp edges and a shallow scoop, straight steep sides.

const alpsblanksKey = (x, y, z) => {
  const t = clamp(z / 1.1), r = 0.08 + 0.05 * t, w = 1 - 0.32 * t + 0.05 * t * (1 - t), a = abs(x) - w + r, b = abs(y - 0.05 * t) - w + r, u = x / 0.68;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94;
  return smax(smax(side, z - 1.1 - 0.05 * y + 0.06 * (1 - min(1, u * u)), 0.06), -z, 0.04);
};

model('d0266755', 'Amano Studio', 'Alps Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(alpsblanksKey(x, y, z), 0);
  return dist();
}, { step: 0.85 });

// --- Amano Studio: H’ween Mask -------------------------------------------------------------------------
// A plain key with a carved demon mask lying on top: horns into the back corners, deep sockets, pointed jaws around a
// wide row of long teeth.

const hweenmaskHead = [-0.1, 0.42, 0.14, 0.44, 0.3, 0.52, 0.48, 0.42, 0.6, 0.18, 0.6, -0.1, 0.52, -0.44, 0.39, -0.79, 0.31, -0.56, 0.25, -0.37, -0.1, -0.33];
const hweenmaskTeeth = [-0.1, -0.3, 0.26, -0.33, 0.36, -0.58, 0.23, -0.77, 0.1, -0.71, 0, -0.78, -0.1, -0.71];

model('d0a79036', 'Amano Studio', 'H’ween Mask', 'body mask horn eye tooth line', { mask: 'body', horn: 'mask', tooth: 'mask' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.04, 0.0, 1.02), 0);
  if (z < 0.85) return dist();
  const q = y - 0.03, h = 1.28 - 0.3 * ax * ax - 0.06 * smooth(0, 0.45, q);
  add(slab(poly(ax, q, hweenmaskHead), z, 0.9, h, 0.07) * 0.9, 1);
  add(slab(poly(ax, q, hweenmaskTeeth), z, 0.9, 1.17, 0.05), 4);
  // Long gaps between the teeth, spreading downwards.
  if (material() === 4 && z > 1.08) {
    const g = min(abs(ax - 0.05 - 0.06 * (-0.34 - q)) - 0.016, abs(ax - 0.15 - 0.2 * (-0.34 - q)) - 0.016);
    carve(max(g, 1.12 - z), 0.02, 5);
  }
  add(limb(ax, q, z, 0.36, 0.38, 1.13, 0.66, 0.64, 1.09, 0.1, 0.02), 2);
  if (z > 1.05) {
    // Heavy brows over the sockets, a ridge of a nose, and the lip above the teeth.
    melt(limb(ax, q, z, 0.06, 0.1, 1.26, 0.44, 0.19, 1.2, 0.055, 0.05), 0.07, 1);
    melt(limb(ax, q, z, 0, 0.12, 1.25, 0.03, -0.18, 1.31, 0.05, 0.075), 0.08, 1);
    melt(limb(ax, q, z, 0, -0.3, 1.25, 0.26, -0.33, 1.19, 0.045, 0.045), 0.05, 1);
    carve(egg(ax - 0.27, q - 0.01, z - 1.27, 0.16, 0.105, 0.13), 0.03, 3);
    if (material() === 1 && dist() < 0.05) swell(0.018 * (noise(x * 7, y * 7, z * 4, 5) - 0.5));
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#16151a', line: '#1b1a1e' } });

// --- Hello Caps: Plague Doctor -------------------------------------------------------------------------
// A masked face in an arched hood that lies on a square key like a lid: round goggles, and a rough beak hanging over
// the edge.

const plagueT = 0.36, plagueC = cos(plagueT), plagueS = sin(plagueT);

model('8e008bb2', 'Hello Caps', 'Plague Doctor', 'body face goggle lens beak', { face: 'body', beak: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.7, v = y * plagueC + Z * plagueS, n = Z * plagueC - y * plagueS;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.06, 0, 1.4), n + 0.2, 0.05), 0);
  // The hood: round on top, drawn in at the waist, flaring to the lower corners.
  const w = 0.78 + 0.15 * smooth(0.1, -0.85, v), d = smax(smax(ax - w, v - 0.97, 0.8), -0.95 - v, 0.2);
  add(slab(d, n, -0.13, 0.26, 0.07), 0);
  if (n > 0) {
    carve(max(d + 0.17, 0.12 - n), 0.04, 0);
    carve(max(abs(d + 0.095) - 0.014, 0.21 - n), 0.02, 0);
    add(smax(n - 0.27 + 0.11 * (x * x + v * v), d + 0.185, 0.07), 1);
    // The beak grows out of the middle of the face.
    const b = tube(x, v, n, [0, 0.2, 0.2, 0.13, 0, -0.25, 0.34, 0.2, 0, -0.62, 0.48, 0.14, 0, -1.02, 0.5, 0.065]);
    melt(b, 0.16, 1);
    if (b < 0.06 && v < 0.2) paint(b - 0.05, 4);
    if (material() === 4 && dist() < 0.06) swell(0.08 * (noise(x * 9, v * 9, n * 9, 3) - 0.45) * smooth(0.25, 0.05, v));
    // Goggles, their glasses flat.
    const r = hypot(ax - 0.37, v - 0.42);
    add(smax(r - 0.235, abs(n - 0.28) - 0.1, 0.05), 2);
    add(limb(ax, v, n, 0, 0.45, 0.37, 0.2, 0.42, 0.34, 0.065), 2);
    carve(max(r - 0.165, 0.33 - n), 0.015, 3);
  }
  return dist();
}, { step: 0.6 });

// --- Hello Caps: No face bongo cat ---------------------------------------------------------------------
// The drumming cat with its face left off: a smooth dome on a square key, a pointed ear on each back corner and a round
// paw on each front one.

model('c917eb71', 'Hello Caps', 'No face bongo cat', 'body head ear paw pad', { head: 'body', ear: 'body', paw: 'body', pad: 'paw' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.88, 0.1, 0, 0.78), 0);
  melt(egg(x, y + 0.02, z - 0.62, 0.92, 0.9, 0.68), 0.14, 1);
  // Ears: the corners of the key drawn up to points, their flat side facing forward.
  const e = max((ax - 0.93 + 0.2 * (z - 0.7)) * 0.98, (0.24 - ax + 0.56 * (z - 0.88)) * 0.87), f = 0.36 - y + 0.34 * (z - 0.88);
  add(smax(smax(e, max(f * 0.94, (y - 0.95 + 0.24 * (z - 0.7)) * 0.97), 0.05), 0.7 - z, 0.04), 2);
  if (material() === 2 && f > -0.08) carve(max(e + 0.075, -f - 0.045, 1.02 - z), 0.02, 2);
  // Paws, their pads turned up to the front.
  const p = ax - 0.71, q = (y + 0.7) * 0.77 + (z - 0.86) * 0.64, m = (z - 0.86) * 0.77 - (y + 0.7) * 0.64;
  melt(ball(p, q, m, 0.31), 0.05, 3);
  if (m > 0) {
    add(egg(p, q + 0.08, m - 0.25, 0.12, 0.09, 0.09), 4);
    add(ball(abs(p) - 0.07, q - 0.13, m - 0.245, 0.068), 4);
    add(ball(abs(p) - 0.185, q - 0.03, m - 0.215, 0.062), 4);
  }
  return dist();
}, { step: 0.65 });

// --- Hello Caps: Bongo Splat ---------------------------------------------------------------------------
// The drumming cat pressed flat: ears, paws and eyes as inlaid pieces of color on the slanting top of a block, one eye
// nibbled by a paw.

const bongosplatT = 0.2, bongosplatC = cos(bongosplatT), bongosplatS = sin(bongosplatT);
const bongosplatEar = [-0.86, 0.28, -0.84, 0.72, -0.72, 0.98, -0.58, 0.99, -0.16, 0.78, -0.36, 0.52, -0.6, 0.24];
const bongosplatInner = [-0.72, 0.83, -0.28, 0.62, -0.42, 0.44, -0.66, 0.31];
const bongosplatChin = [-0.36, -0.24, -0.24, -0.35, -0.12, -0.36, -0.03, -0.28, 0.06, -0.37, 0.16, -0.36, 0.26, -0.28];
const bongosplatPads = [[-0.81, -0.43, 0.16, 0.13], [-0.77, -0.11, 0.085, 0.08], [-0.55, -0.2, 0.08, 0.08], [-0.52, -0.41, 0.075, 0.08], [0.67, -0.62, 0.22, 0.14], [0.31, -0.53, 0.09, 0.085], [0.46, -0.32, 0.09, 0.085], [0.74, -0.28, 0.09, 0.085]];

model('4ea4af56', 'Hello Caps', 'Bongo Splat', 'body ear eye pad line', { ear: 'body', pad: 'ear', line: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.8, v = y * bongosplatC + Z * bongosplatS, n = Z * bongosplatC - y * bongosplatS;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.06, 0, 1.2), n - 0.12, 0.05), 0);
  if (n < -0.5) return dist();
  const ear = poly(-ax, v, bongosplatEar) - 0.05, inner = poly(-ax, v, bongosplatInner) - 0.05;
  const pl = disc(x + 0.7, v + 0.3, 0.37, 0.37), pr = disc(x - 0.6, v + 0.5, 0.46, 0.38), paws = min(pl, pr);
  add(slab(ear, n, -0.3, 0.17, 0.05), 0);
  add(slab(pl, n, -0.32, 0.22, 0.06), 0);
  add(slab(pr, n, -0.32, 0.22, 0.06), 0);
  if (n > 0.05 && dist() < 0.06) {
    if (paws > 0) {
      let chin = 9;
      for (let i = 2; i < bongosplatChin.length; i += 2) chin = min(chin, line(x, v, bongosplatChin[i - 2], bongosplatChin[i - 1], bongosplatChin[i], bongosplatChin[i + 1], 0.018));
      sink(chin, 0.035, 4, 0.01);
      if (inner < 0.02) { sink(abs(inner) - 0.016, 0.03, 4, 0.01); paint(inner + 0.014, 1); }
      const e = max(min(disc(x + 0.28, v - 0.12, 0.2, 0.24), disc(x - 0.33, v - 0.08, 0.235, 0.225)), -disc(x + 0.47, v - 0.0, 0.13, 0.12));
      if (e < 0.03) { sink(e, 0.03, 2, 0.01); }
    } else {
      let p = 9;
      for (const [a, b, r, s] of bongosplatPads) p = min(p, disc(x - a, v - b, r, s));
      sink(abs(p) - 0.014, 0.03, 4, 0.01);
      paint(p + 0.012, 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: { c: '#222126', matte: true } } });

// --- Hello Caps: Skullcandy ----------------------------------------------------------------------------
// A cat’s skull cut like a gemstone out of clear resin: pointed ears, round sockets, two small nostrils, a row of teeth.

model('b8e44cb7', 'Hello Caps', 'Skullcandy', 'body socket nose teeth', { socket: 'body', nose: 'socket', teeth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.3, 0, 1.2), n - 0.38, 0.3), 0);
  melt(egg(x, v - 0.16, n - 0.04, 0.88, 0.76, 0.46), 0.12, 0);
  // Hollow under the cheekbones, then a narrow jaw.
  if (v < 0) {
    carve(egg(ax - 1.02, v + 1.0, n - 0.1, 0.4, 0.44, 0.9), 0.1, 0);
    melt(egg(ax - 0.56, v + 0.46, n - 0.28, 0.28, 0.14, 0.2), 0.1, 0);
    melt(egg(x, v + 0.52, n - 0.36, 0.32, 0.36, 0.17), 0.14, 0);
  }
  // Broad ears growing out of the sides of the head.
  const ev = (y - 0.36) * 0.45 + (z - 1.0) * 0.893, ed = (z - 1.0) * 0.45 - (y - 0.36) * 0.893;
  const e = smax((abs(ax - 0.58 - 0.16 * ev) - 0.35 * (1 - ev / 0.8)) * 0.86, -ev - 0.2, 0.06);
  melt(smax(e, abs(ed + 0.06) - 0.17 * (1 - ev / 0.95), 0.07), 0.06, 0);
  if (n > -0.1) {
    carve(ball(ax - 0.41, v + 0.14, n - 0.52, 0.225), 0.03, 1);
    carve(limb(ax, v, n, 0.055, -0.55, 0.54, 0.105, -0.46, 0.52, 0.045, 0.03), 0.015, 2);
    // Teeth, low down, the jaw behind them.
    carve(max(abs(v + 0.86) - 0.12, ax - 0.56, 0.3 - n), 0.04, 0);
    add(egg(every(x, 7, 0.155), v + 0.87, n - 0.37 + 0.3 * x * x, 0.072, 0.11, 0.1), 3);
    // The seam over one side of the brow.
    if (x > 0.3 && dist() < 0.05 && v > -0.1) swell(-0.03 * clamp(1 - line(x, v, 0.48, 0.7, 0.68, 0.05, 0) / 0.022));
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- MFC: Coqui ----------------------------------------------------------------------------------------
// The first of the tree frogs: squatting on a small, sharp-edged key, legs folded tight, a pointed head with a hard ridge
// down to the snout hanging out over the front.

model('a7f4d17c', 'MFC', 'Coqui', 'body frog eye pupil', { frog: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.64, 0.02, 0, 0.92), 0);
  if (z > 0.7) {
    // The back: highest in the middle, a crease down each side, falling away to the rump.
    const e = (ax - 0.27) * 0.72 + (z - 1.46 + 0.35 * max(0, y - 0.1)) * 0.7;
    add(smax(egg(x, y - 0.12, z - 1.08, 0.48, 0.7, 0.46), e, 0.05), 1);
    // The head: a wedge with bevelled cheeks, sloping straight down to the snout.
    const h = smax(egg(x, y + 0.4, z - 1.1, 0.54, 0.62, 0.36), (ax - 0.3) * 0.78 + (z - 1.3 - 0.3 * (y + 0.4)) * 0.62, 0.03);
    melt(smax(h, (z - 1.2) * 0.9 - (y + 0.9) * 0.43, 0.05), 0.07, 1);
    melt(limb(ax, y, z, 0, -0.6, 1.1, 0.03, -0.92, 1.07, 0.24, 0.12), 0.1, 1);
    if (y < -0.1) carve(hypot(disc(x, y + 0.42, 0.52, 0.64) + 0.01, z - 1.0) - 0.02, 0.03, 1);
    // Thighs along the flanks, feet and long forearms tucked under.
    add(limb(ax, y, z, 0.4, 0.62, 1.04, 0.53, 0.14, 1.12, 0.15, 0.12), 1);
    add(limb(ax, y, z, 0.57, 0.16, 1.02, 0.5, 0.56, 0.98, 0.09, 0.07), 1);
    add(limb(ax, y, z, 0.47, 0.1, 1.12, 0.58, -0.36, 0.99, 0.09, 0.095), 1);
    add(limb(ax, y, z, 0.58, -0.36, 0.98, 0.42, -0.58, 0.95, 0.08, 0.06), 1);
    // Eyes, almost flush with the cheeks.
    add(ball(ax - 0.375, y + 0.44, z - 1.14, 0.125), 2);
    paint(ball(ax - 0.47, y + 0.48, z - 1.225, 0.065), 3);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1d1c20', pupil: '#1d1c20' } });

// --- MFC: Toadstool ------------------------------------------------------------------------------------
// A toad for the cap of a mushroom: its broad head sits on a soft, bell-shaped key, eyes low at the sides, chin over the
// edge.

model('f896816b', 'MFC', 'Toadstool', 'body toad eye pupil', { toad: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.76, 0.5, 0, 1.1), z - 0.96, 0.1), 0);
  if (z > 0.55) {
    // A fold of the shoulders wraps the back of the head.
    add(egg(x, y - 0.16, z - 1.0, 0.84, 0.76, 0.3), 1);
    // The head: a broad dome cut by a flat brow and two slanting cheeks that meet in ridges.
    const h = smax(egg(x, y + 0.02, z - 1.04, 0.76, 0.86, 0.44), (z - 1.16) * 0.87 - (y + 0.8) * 0.49, 0.04);
    const g = smax(h, (ax - 0.36) * 0.72 + (z - 1.3 - 0.22 * (y + 0.3)) * 0.68, 0.035);
    melt(g, 0.02, 1);
    melt(egg(x, y + 0.5, z - 1.0, 0.56, 0.42, 0.22), 0.06, 1);
    // The mouth, running round the whole front.
    if (y < 0.05) carve(hypot(disc(x, y + 0.13, 0.7, 0.75) + 0.01, z - 0.98) - 0.028, 0.02, 1);
    melt(ball(ax - 0.47, y + 0.4, z - 1.16, 0.19), 0.04, 1);
    add(ball(ax - 0.505, y + 0.44, z - 1.19, 0.145), 2);
    paint(ball(ax - 0.585, y + 0.52, z - 1.29, 0.065), 3);
  }
  return dist();
}, { step: 0.6, defaults: { eye: { c: '#1c1a20', matte: true }, pupil: '#17161a' } });

// --- MFC: Monolith -------------------------------------------------------------------------------------
// A cut-off pyramid of stone blocks with a sunken window on top. A sun disc in a horned ring on the front spreads its
// wings around both corners.

const monolithJoint = (s, n, w, o) => abs(every(s - o, n, w) - 0.5 * w) - 0.012;

model('35e1f280', 'MFC', 'Monolith', 'body wing left window disc ring', { wing: 'body', left: 'wing', ring: 'wing', window: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), w = 1 - 0.3 * z, front = ay > ax, s = front ? x : y, o = max(ax, ay) - w;
  begin();
  add(max(rect(x, y, w - 0.06, w - 0.06, 0.05) * 0.95, z - 0.8, -z), 0);
  add(smax(rect(x, y, w, w, 0.05) * 0.95, max(z - 0.2, -z), 0.03), 0);
  add(smax(rect(x, y, w, w, 0.06) * 0.95, max(z - 1.02, 0.78 - z), 0.04), 0);
  carve(max(rect(x, y, 0.5, 0.5, 0.07), 0.92 - z), 0.03, 0);
  if (z > 0.8) paint(max(rect(x, y, 0.51, 0.51, 0.07), z - 0.95), 3);
  if (dist() > 0.08) return dist();
  // The wings: three rows of feathers across the front, a fan of them on each side.
  let g = 9;
  const fy = y + 0.86, fz = 0.76 - z, fan = hypot(fy / 1.3, fz / 0.56) - 1;
  const winged = z > 0.2 && z < 0.78 && (front ? y < 0 : fan < 0);
  if (winged) {
    const m = x < 0 ? 2 : 1;
    if (o < 0.02 && o > -0.12) add((o + 0.02) * 0.9, m);
    if (front) {
      const k = floor((z - 0.2) / 0.19);
      g = min(abs(z - 0.39), abs(z - 0.58), monolithJoint(ax, 6, 0.28, 0.5 + (k & 1) * 0.13 + 0.12 * (z - 0.4))) - 0.008;
    } else {
      const a = atan2(fz * 2.2, fy), r = hypot(fy / 1.3, fz / 0.56);
      g = min(abs(r - 0.52) * 0.5, r > 0.2 ? abs(a - 0.314 * round(a / 0.314)) * r * 0.62 : 9, abs(fan) * 0.5) - 0.014;
    }
  } else if (z < 0.2) g = min(monolithJoint(s, 6, 0.42, 0.1), 9);
  else if (z > 0.8) g = rect(x, y, 0.56, 0.56, 0.07) > 0 ? monolithJoint(s, 6, 0.36, 0.05) : 9;
  else { const k = floor((z - 0.2) / 0.19); g = min(abs(z - 0.39) - 0.014, abs(z - 0.58) - 0.014, monolithJoint(s, 7, 0.36, 0.18 * (k & 1))); }
  if (g < 0.025) swell(-0.032 * clamp(1 - g / 0.024));
  // The disc and its ring.
  if (y < 0) {
    const b = z - 0.47, d = (-y - w) * 0.958, r = hypot(x, b);
    if (dist() < 0.05 && z > 0.18) carve(max(abs(r - 0.33) - 0.06, -d - 0.07, b - 0.2), 0.02, material());
    add(egg(x, d + 0.0, b, 0.28, 0.08, 0.28), 4);
    if (b < 0.14) add(hypot(r - 0.305, d - 0.04) - 0.055, 5);
    add(tube(ax, d, b, [0.27, 0.02, 0.1, 0.06, 0.22, 0.05, 0.22, 0.055, 0.25, 0.08, 0.33, 0.05, 0.36, 0.09, 0.42, 0.03]), 5);
  }
  return dist();
}, { step: 0.5 });

// --- MFC: Recluse --------------------------------------------------------------------------------------
// An old Esc key that a hermit crab has moved into: it peeks out from under the front edge on stalked eyes, claws and legs
// folded along the bottom.

model('4872ecae', 'MFC', 'Recluse', 'body crab eye crease', { crease: 'crab' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.14;
  begin();
  // The key stands on the crab, its front edge broken open in an arch.
  add(cap(x / 0.94, Y / 0.94, (z - 0.32) / 0.94, 0.68, 0.04, 0.07, 1.0) * 0.94, 0);
  if (Y < 0 && z < 0.95) carve(max(hypot(x, z - 0.36) - 0.36, Y + 0.6), 0.02, 0);
  add(box(x, Y - 0.05, z - 0.24, 0.8, 0.76, 0.22, 0.05), 0);
  if (z < 1) {
    // The shell with its brow; a turned-down mouth.
    add(egg(x, Y + 0.97, z - 0.24, 0.46, 0.35, 0.26), 1);
    melt(egg(x, Y + 0.88, z - 0.48, 0.32, 0.24, 0.17), 0.05, 1);
    if (Y < -1.0) carve(max(abs(hypot(x, z + 0.12) - 0.47) - 0.026, ax - 0.25, 0.1 - z), 0.015, 3);
    // Eyes on short stalks.
    add(limb(ax, Y, z, 0.18, -0.86, 0.5, 0.25, -1.0, 0.7, 0.1, 0.125), 1);
    add(ball(ax - 0.255, Y + 1.07, z - 0.74, 0.115), 2);
    // Arms: a thick joint, a claw with a split tip reaching round the corner, and legs tucked in along the sides.
    const k = z + 0.1 * (ax - 0.5);
    add(box(ax - 0.53, Y + 0.9, k - 0.2, 0.15, 0.2, 0.18, 0.09), 1);
    add(box(ax - 0.82, Y + 0.84, k - 0.19, 0.17, 0.27, 0.17, 0.1), 1);
    if (Y < -0.5 && ax > 0.7) carve(min(line(ax, z, 0.76, 0.11, 1.1, 0.17, 0.018), ax > 0.9 ? abs(Y + 0.72) - 0.018 : 9), 0.02, 1);
    add(limb(ax, Y, z, 0.84, -0.5, 0.26, 0.95, -0.36, 0.08, 0.1, 0.07), 1);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: { c: '#1a191e', matte: true } } });

// --- MOZIcaps: Neissus ---------------------------------------------------------------------------------
// A tall smooth key flaring to its foot, clear resin with currents of color that stopped halfway up.

const neissusKey = (x, y, z) => {
  const t = clamp(z / 1.18), r = 0.1 + 0.05 * t, w = 1 - 0.38 * t + 0.09 * t * t, a = abs(x) - w + r, b = abs(y - 0.05 * t) - w + r, u = x / 0.7;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.92;
  return smax(smax(side, z - 1.18 - 0.05 * y + 0.06 * (1 - min(1, u * u)), 0.08), -z, 0.04);
};

model('650cc6e3', 'MOZIcaps', 'Neissus', 'body', {}, (x, y, z) => {
  begin();
  add(neissusKey(x, y, z), 0);
  return dist();
}, { step: 0.85 });

// --- MOZIcaps: Davallia -----------------------------------------------------------------------------
// A plain, tall key with a wide top: smoke and bright flecks drifting in dark, clear resin.

/** A tall blank with rounded corners. `tx`, `ty` are the half-widths of the top, `r` its corner, `k` the edge. */
const davalliaKey = (x, y, z, tx, ty, h, r, k, dish) => {
  const t = clamp(z / h), b = lerp(0.1, r, t), a = abs(x) - 1 - (tx - 1) * t + b, c = abs(y - 0.04 * t) - 1 - (ty - 1) * t + b;
  const side = (hypot(max(a, 0), max(c, 0)) + min(max(a, c), 0) - b) * 0.94, u = x / tx;
  return smax(smax(side, z - h + dish * (1 - min(1, u * u)), k), -z, 0.04);
};

model('f75e68dd', 'MOZIcaps', 'Davallia', 'body', {}, (x, y, z) => {
  begin();
  add(davalliaKey(x, y, z, 0.78, 0.78, 1.18, 0.15, 0.08, 0.015), 0);
  return dist();
}, { step: 0.8 });

// --- MOZIcaps: Olyra --------------------------------------------------------------------------------
// The same tall blank with a sheet of metal foil laid over the top, broken into splinters.

model('aaa9d6e8', 'MOZIcaps', 'Olyra', 'body foil', {}, (x, y, z) => {
  begin();
  add(davalliaKey(x, y, z, 0.78, 0.78, 1.18, 0.15, 0.08, 0.015), 0);
  paint(max(1.08 - z, rect(x, y - 0.04, 0.79, 0.79, 0.14)), 1);
  return dist();
}, { step: 0.8, defaults: { foil: '#c9c9cc' } });

// --- MOZIcaps: Jiahu --------------------------------------------------------------------------------
// A crisp key with a narrow top and long slopes, gold leaf floating in glittering dark resin.

model('ed5575c4', 'MOZIcaps', 'Jiahu', 'body', {}, (x, y, z) => {
  begin();
  add(davalliaKey(x, y, z, 0.63, 0.73, 1.12, 0.07, 0.05, 0.01), 0);
  return dist();
}, { step: 0.8 });

// --- Q Qaps: Meowo ----------------------------------------------------------------------------------
// Half cat, half unicorn: a domed block with ears on its corners, a ribbed horn between them, button eyes
// and the pads of a paw along the lower edge.

model('dfd8eea8', 'Q Qaps', 'Meowo', 'body dome ear inner horn eye bean', { dome: 'body', ear: 'body', inner: 'ear', horn: 'ear', bean: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.96, 0.2, 1.3, 0.42, 0.34), egg(x, v + 0.1, n + 0.7, 1.75, 1.75, 1.24), 0.14), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n > 0) paint(rect(x, v - 0.02, 0.84, 0.64, 0.34) + 0.22 * (noise(x * 6, v * 6, 1, 5) - 0.5), 1);
  if (v > 0.3) {
    // Ears: wide at the foot, their outer edge flush with the side of the block.
    const e = smax(smax((ax - 0.96) * 0.98 + (v - 0.7) * 0.12, 0.44 - ax + (v - 0.66) * 0.78, 0.06), v - 1.17, 0.08);
    melt(smax(smax(e, abs(n - 0.04 - 0.12 * (0.9 - v)) - 0.19, 0.1), 0.4 - v, 0.08), 0.12, 2);
    if (n > 0.05 && material() === 2) { paint(max(ax - 0.88, 0.56 - ax + (v - 0.66) * 0.75, 0.68 - v), 3); }
    const h = limb(x, v, n, 0, 0.76, 0.16, 0, 1.24, 0.24, 0.19, 0.05);
    melt(h, 0.05, 4);
    if (material() === 4 && h < 0.05) swell(-0.022 * smooth(0.55, 1, sin((v + 0.25 * x) * 38)));
  }
  if (n > 0) {
    const r = hypot(ax - 0.38, v - 0.4);
    raise(r - 0.115, 0.05, 5, 0.05);
    raise(disc(ax - 0.3, v + 0.7, 0.13, 0.085), 0.05, 6, 0.05);
    raise(disc(x, v + 0.64, 0.125, 0.085), 0.05, 6, 0.05);
    raise(disc(x, v + 0.87, 0.34, 0.105), 0.05, 6, 0.05);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a20' } });

// --- Q Qaps: The Harbinger --------------------------------------------------------------------------
// A tall clear key with a scowling, long-toothed skull lying just under the top.

const harbingerKey = (x, y, z) => davalliaKey(x, y, z, 0.76, 0.77, 1.14, 0.17, 0.1, 0.02);
const HARBINGER_JAW = [0, 0.05, 0.2, 0.02, 0.17, -0.2, 0.165, -0.55, 0.1, -0.57, 0, -0.56], HARBINGER_CHEEK = [0.44, 0.1, 0.4, -0.08, 0.43, -0.26, 0.36, -0.32, 0.29, -0.27, 0.27, -0.17, 0.1, -0.08, 0.1, 0.1];
const HARBINGER_EYE = [0.41, 0.15, 0.06, -0.05, 0.15, -0.11, 0.33, -0.09, 0.41, 0.02];
/** The skull seen flat, about 0.48 wide to each side and 0.56 high. */
const harbingerSkull = (ax, w) => min(disc(ax, w - 0.17, 0.48, 0.41), poly(ax, w, HARBINGER_CHEEK) - 0.02, poly(ax, w, HARBINGER_JAW) - 0.01);

model('ce5f07fe', 'Q Qaps', 'The Harbinger', 'body top rim skull eye', { top: 'body', rim: 'body', eye: 'body' }, (x, y, z) => {
  begin();
  add(harbingerKey(x, y, z), 0);
  if (z > 0.9 && dist() < 0.3) {
    const ax = abs(x), w = y - 0.12;
    paint(rect(x, y - 0.04, 0.78, 0.79, 0.17), 2);
    paint(rect(x, y - 0.04, 0.6, 0.61, 0.16), 1);
    raise(harbingerSkull(ax, w), 0.045, 3, 0.05);
    if (material() === 3) {
      sink(poly(ax, w, HARBINGER_EYE), 0.06, 4, 0.02);
      sink(line(ax, w, 0.035, -0.13, 0.05, -0.21, 0.018), 0.05, 4, 0.02);
      if (w < -0.42) sink(abs(ax - 0.06) - 0.012, 0.03, 3, 0.02);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Q Qaps: Spear of Destiny -----------------------------------------------------------------------
// The same clear key with a barbed trident laid in it.

const DESTINY_POINT = [0, 0.7, 0.11, 0.47, 0.05, 0.49, 0.05, 0.1, 0, 0.1], DESTINY_BARB = [0.35, 0.56, 0.49, 0.36, 0.42, 0.37, 0.41, 0.3, 0.33, 0.3, 0.34, 0.38, 0.27, 0.38];
const DESTINY_SHAFT = [0, 0.12, 0.06, 0.1, 0.06, -0.3, 0.1, -0.48, 0.07, -0.56, 0, -0.7];
/** The arms of the fork: down from the barbs and in to the shaft. */
const destinyArms = (ax, w) => min(line(ax, w, 0.37, 0.32, 0.35, 0.17, 0.045), line(ax, w, 0.35, 0.17, 0.27, 0.09, 0.055), line(ax, w, 0.27, 0.09, 0, 0.05, 0.07));

model('cb5ea1d6', 'Q Qaps', 'Spear of Destiny', 'body top prong shaft', { top: 'body', prong: 'shaft' }, (x, y, z) => {
  begin();
  add(harbingerKey(x, y, z), 0);
  if (z > 0.9 && dist() < 0.3) {
    const ax = abs(x), w = y - 0.04;
    paint(rect(x, y - 0.04, 0.68, 0.69, 0.16), 1);
    raise(min(poly(ax, w, DESTINY_POINT), poly(ax, w, DESTINY_BARB), destinyArms(ax, w)) - 0.012, 0.055, 2, 0.05);
    raise(poly(ax, w, DESTINY_SHAFT) - 0.012, 0.056, 3, 0.05);
  }
  return dist();
}, { step: 0.7, defaults: { shaft: '#e9e7e4' } });

// --- Q Qaps: Rebirth --------------------------------------------------------------------------------
// Skull and trident together in the clear key. Some have the trident in front, others only show its three
// points standing over the skull like a crown.

const REBIRTH_POINT = [0, 0.76, 0.12, 0.54, 0.05, 0.56, 0.05, 0.1, 0, 0.1], REBIRTH_BARB = [0.31, 0.66, 0.44, 0.45, 0.38, 0.46, 0.37, 0.36, 0.29, 0.36, 0.3, 0.46, 0.23, 0.45];
const REBIRTH_SHAFT = [0, 0.3, 0.055, 0.2, 0.055, -0.3, 0.095, -0.48, 0.06, -0.58, 0, -0.7];

model('a5b15938', 'Q Qaps', 'Rebirth', 'body top skull eye point fork butt', { top: 'body', eye: 'skull', fork: 'skull', butt: 'top' }, (x, y, z) => {
  begin();
  add(harbingerKey(x, y, z), 0);
  if (z > 0.9 && dist() < 0.3) {
    const ax = abs(x), w = y - 0.02, p = ax * 1.12, q = (w + 0.03) * 1.12;
    paint(rect(x, y - 0.04, 0.68, 0.69, 0.16), 1);
    const shaft = poly(ax, w, REBIRTH_SHAFT), arms = min(line(ax, w, 0.33, 0.42, 0.31, 0.27, 0.045), line(ax, w, 0.31, 0.27, 0.23, 0.19, 0.05), line(ax, w, 0.23, 0.19, 0, 0.16, 0.06), max(poly(ax, w, REBIRTH_POINT), w - 0.47));
    paint(shaft, 6);
    raise(min(max(poly(ax, w, REBIRTH_POINT), 0.5 - w), max(poly(ax, w, REBIRTH_BARB), 0.38 - w)), 0.05, 4, 0.04);
    raise(harbingerSkull(p, q) / 1.12, 0.05, 2, 0.04);
    if (material() === 2) {
      if (min(shaft, arms) < 0) paint(-1, 5);
      if (shaft > 0) { sink(poly(p, q, HARBINGER_EYE) / 1.12 - 0.012, 0.035, 3, 0.02); sink(line(p, q, 0.035, -0.13, 0.05, -0.21, 0.018), 0.035, 3, 0.02); }
    }
  }
  return dist();
}, { step: 0.7, defaults: { skull: '#b01c24', point: '#1d8f5c' } });

// --- Raw Studio: Unicorn ----------------------------------------------------------------------------
// A unicorn pushing out of the key, muzzle first: big nostrils, a twisted horn on the forehead, ears behind it,
// a forelock blown to both sides, a ribbed plate on each cheek and a braid under the chin.

/** Distance to a tapered line through x, v, r, x, v, r, … */
const unicornPath = (u, w, p) => { let d = 9; for (let i = 3; i < p.length; i += 3) { const ax = p[i - 3], ay = p[i - 2], dx = p[i] - ax, dy = p[i + 1] - ay, t = clamp(((u - ax) * dx + (w - ay) * dy) / (dx * dx + dy * dy)); d = min(d, hypot(u - ax - dx * t, w - ay - dy * t) - lerp(p[i - 1], p[i + 2], t)); } return d; };
const UNICORN_LOCKS = [
  [0.06, 0.62, 0.62, 0.1, 0.24, 0.5, 0.7, 0.09, 0.34, 0.3, 0.66, 0.07, 0.42, 0.24, 0.56, 0.02], [0.14, 0.68, 0.52, 0.1, 0.36, 0.6, 0.56, 0.09, 0.56, 0.42, 0.5, 0.07, 0.68, 0.36, 0.4, 0.02],
  [0.1, 0.78, 0.4, 0.12, 0.3, 0.8, 0.36, 0.1, 0.56, 0.68, 0.36, 0.08, 0.78, 0.56, 0.26, 0.03], [0.5, 0.86, 0.12, 0.12, 0.74, 0.74, 0.16, 0.11, 0.9, 0.5, 0.12, 0.08, 0.95, 0.3, 0.06, 0.03],
];

model('134aa296', 'Raw Studio', 'Unicorn', 'body horn ear eye nostril mane plate rib braid lip base', {
  ear: 'body', nostril: 'body', mane: 'body', plate: 'body', rib: 'plate', braid: 'body', lip: 'body', base: 'body', eye: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 0.95, 0.06, 0.12), 10);
  if (dist() > 1.5) return dist() - 1.3;
  // Head: broad between the eyes, narrow over the nose, swelling out again round the nostrils.
  melt(egg(x, v - 0.28, n - 0.16, 0.76, 0.64, 0.5), 0.12, 0);
  melt(egg(ax - 0.46, v + 0.06, n - 0.3, 0.32, 0.4, 0.3), 0.16, 0);
  melt(limb(x, v, n, 0, 0.52, 0.4, 0, -0.08, 0.95, 0.36, 0.21), 0.14, 0);
  if (n > 0.1 && v < 0.5) {
    melt(egg(x, v + 0.48, n - 0.6, 0.36, 0.2, 0.4), 0.08, 9);
    melt(egg(x, v + 0.2, n - 0.9, 0.35, 0.27, 0.25), 0.08, 0);
    melt(egg(ax - 0.21, v + 0.16, n - 1.08, 0.15, 0.16, 0.13), 0.06, 0);
    if (n > 0.8) sink(disc((ax - 0.21) * 0.9 + (v + 0.2) * 0.43, (v + 0.2) * 0.9 - (ax - 0.21) * 0.43, 0.08, 0.11), 0.14, 4, 0.03);
    sink(unicornPath(ax, v, [0, -0.42, 0.022, 0.24, -0.43, 0.022, 0.42, -0.36, 0.018]), 0.06, 4, 0.03);
    const p = (ax - 0.5) * 0.9 - (v - 0.24) * 0.43, q = (v - 0.24) * 0.9 + (ax - 0.5) * 0.43;
    carve(egg(p, q, n - 0.72, 0.2, 0.13, 0.16), 0.05, 0);
    add(egg(p, q, n - 0.57, 0.155, 0.095, 0.1), 3);
    // Folds of skin that run back from the mouth.
    if (material() === 0 && dist() < 0.05 && v < 0.1 && ax > 0.3) swell(0.012 * sin((v * 0.8 + ax * 0.6) * 34));
  }
  // Forelock and mane in combed locks.
  if (v > 0.1) for (const l of UNICORN_LOCKS) melt(tube(ax, v, n, l), 0.03, 5);
  if (material() === 5 && dist() < 0.05) swell(0.016 * sin((ax * 0.6 + v) * 42 + n * 8));
  if (v > 0.35) {
    // Ears, hollow in front, behind the horn.
    const e = ax - 0.5 - 0.22 * (v - 0.7), f = v - 0.86;
    melt(egg(e, f, n - 0.2 - 0.12 * f, 0.18, 0.34, 0.14), 0.04, 2);
    carve(egg(e + 0.01, f + 0.01, n - 0.36 - 0.12 * f, 0.1, 0.24, 0.12), 0.03, 2);
    // Horn: tapering, with a groove winding round it.
    const h = limb(x, y, z, 0, 0.16, 1.4, 0, 0.84, 1.92, 0.15, 0.035);
    add(h, 1);
    if (material() === 1 && h < 0.06) swell(-0.025 * smooth(0.2, 1, sin((y + 0.8 * z) * 27 + x * 9)));
  }
  // The plate: an arch lying open to the outside, with ribs in it.
  if (ax > 0.55 && v < 0.5) {
    const p = ax - 0.98, q = v - 0.0 - 0.3 * (ax - 0.9), d = disc(p, q, 0.38, 0.26);
    if (d < 0.1 && n > -0.45) {
      raise(max(d, -0.09 - d), 0.09, 6, 0.04);
      if (d < -0.08) { raise(d + 0.09, 0.03 + 0.03 * sin(p * 60 + q * 14), 7, 0.02); }
    }
  }
  // Braid: leaf after leaf from one side of the chin to the other.
  if (v < -0.05 && n > -0.5) {
    const a = atan2(x, -(v + 0.1)), i = clamp(round(a / 0.27), -6, 6) * 0.27, s = sign(i) || 1, r = 0.8 + 0.06 * sin(2 * i) ** 2, X = r * sin(i), V = -0.1 - r * 0.97 * cos(i);
    const N = 0.34 - 0.24 * abs(sin(i)) ** 3;
    add(limb(x, v, n, X - 0.09 * s * cos(i) , V - 0.06 * abs(sin(i)) , N + 0.02, X + 0.13 * s * cos(i), V + 0.13 * abs(sin(i)) + 0.05, N + 0.05, 0.085, 0.035), 8);
  }
  return dist();
}, { step: 0.6, defaults: { horn: '#1c1a1e' } });

// --- Raw Studio: Dormammu ---------------------------------------------------------------------------
// A face made of nothing but ridges: a comb running down into the nose, slanted brows, ridges falling from
// under the eyes to a row of blunt teeth, and a beard of more ridges down to the foot of the key.

const DORMAMMU_GAP = 0.155;
/** How far a point is across the ridge it lies on, -1…1. */
const dormammuAcross = (u) => 2 * (u - floor(u)) - 1;
const dormammuMouth = (ax) => -0.52 + 0.26 * ax * ax;

/** Darling: strands straight down from the crown to the hem, curled brows on the corners, a thin mouth full of teeth. */
const dormammuDarling = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.2, 1.24, 0.34, 0.26), egg(x, v + 0.06, n + 0.75, 1.85, 1.7, 1.24), 0.12), 0);
  if (dist() > 0.5) return dist() - 0.25;
  melt(tube(x, v, n, [0, 0.7, 0.1, 0.36, 0, 0.1, 0.24, 0.32]), 0.16, 0);
  if (dist() < 0.12) {
    const m = v + 0.3 - 0.12 * x * x, mouth = max(abs(m) - 0.15, ax - 0.44 - 0.3 * m);
    const side = ax > 0.86 && n < 0.3, wave = 0.05 * sin(v * 4 + x * 1.5), u = ((side ? y : x * (1 + 0.16 * smooth(0.0, -0.9, v)) + wave)) / 0.132, t = (u - floor(u) - 0.5) * 2;
    if (mouth < 0) { paint(-1, 5); const g = every(x, 6, 0.145) / 0.0725; swell(0.045 * (sqrt(max(0, 1.02 - g * g)) - 0.75) - 0.06 * smooth(0.03, 0, abs(m + 0.0))); }
    else swell(0.055 * (sqrt(max(0, 1.02 - t * t)) - 0.75) - 0.1 * smooth(0.05, 0, mouth));
  }
  if (n > -0.2) {
    const p = (ax - 0.46) * 0.96 + (v - 0.34) * 0.26, q = (v - 0.34) * 0.96 - (ax - 0.46) * 0.26;
    add(egg(p, q, n - 0.34, 0.18, 0.1, 0.1), 3);
    add(egg(p, q, n - 0.37, 0.13, 0.066, 0.09), 6);
    if (material() === 6) paint(disc(p, q, 0.04, 0.05), 7);
    add(tube(ax, v, n, [0.44, 0.44, 0.38, 0.04, 0.62, 0.56, 0.36, 0.075, 0.84, 0.66, 0.24, 0.085, 0.98, 0.62, 0.08, 0.075, 1.0, 0.48, 0.0, 0.05]), 2);
  }
  return dist();
};

model('f7dda068', 'Raw Studio', 'Dormammu', 'body comb brow lid cheek tooth eye pupil', {
  comb: 'body', brow: 'body', lid: 'brow', cheek: 'body', tooth: 'cheek', pupil: 'eye',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.2, 1.3, 0.34, 0.3), egg(x, v + 0.06, n + 0.75, 1.85, 1.7, 1.24), 0.12), 0);
  if (dist() > 0.5) return dist() - 0.25;
  // The comb stands out like the bridge of a nose.
  melt(tube(x, v, n, [0, 0.66, 0.05, 0.34, 0, 0.1, 0.34, 0.26, 0, -0.14, 0.38, 0.2]), 0.12, 0);
  if (dist() < 0.12) {
    const wide = 0.2 + 0.17 * smooth(-0.2, 0.9, v), brow = v - 0.2 - 0.62 * (ax - 0.34), mouth = v - dormammuMouth(ax);
    let u, m, h = 0.055;
    if (ax < wide && v > -0.27 - 0.5 * (0.2 - ax) * -0.3) { u = (x / wide + 1) * 2; m = 1; h = 0.06; }
    else if (brow > 0 && n > -0.45) { u = brow * 0.85 / 0.165; m = u < 1 ? 3 : u < 2 ? 2 : 0; }
    else {
      const side = ax > 0.84 && n < 0.36;
      u = (side ? y + 0.02 : x + 0.04 * sin(v * 5) * sign(x) + DORMAMMU_GAP * 0.5) / DORMAMMU_GAP;
      m = mouth > 0.18 ? 4 : mouth > 0 ? 5 : 0;
      h -= 0.05 * smooth(0.035, 0.0, abs(mouth)) + 0.02 * smooth(0.03, 0, abs(mouth - 0.18));
    }
    const t = dormammuAcross(u);
    // Blunt, separate teeth, with the dark of the mouth between them.
    paint(-1, m === 5 && abs(t) > 0.72 ? 0 : m);
    swell(h * (sqrt(max(0, 1.02 - t * t)) - 0.75));
  }
  if (n > 0) {
    const p = (ax - 0.42) * 0.85 + (v - 0.16) * 0.52, q = (v - 0.16) * 0.85 - (ax - 0.42) * 0.52;
    carve(egg(p, q, n - 0.5, 0.2, 0.1, 0.16), 0.03, 0);
    add(egg(p, q, n - 0.37, 0.18, 0.085, 0.12), 6);
    if (material() === 6) paint(disc(p, q, 0.062, 0.07), 7);
  }
  return dist();
}, { step: 0.55, shapes: {
  darling: { map: dormammuDarling, of: (name) => name === 'Darling' },
} });

// --- Raw Studio: Ducky ------------------------------------------------------------------------------
// A key with a flat panel on top and a rubber duck on it, drawn with one raised outline.

const DUCKY_TAIL = [-0.36, 0.02, -0.08, 0.1, 0.12, 0.09, 0.32, 0.1, 0.58, 0.2, 0.6, 0.02, 0.5, -0.26, 0.2, -0.42, -0.2, -0.4, -0.4, -0.26];
const DUCKY_BEAK = [-0.28, 0.42, -0.4, 0.33, -0.56, 0.32, -0.52, 0.23, -0.4, 0.18, -0.24, 0.24];
/** The duck seen flat, looking left. */
const duckyBody = (x, w) => min(smin(disc(x + 0.02, w + 0.17, 0.5, 0.3), poly(x, w, DUCKY_TAIL) - 0.02, 0.06), disc(x + 0.08, w - 0.36, 0.27, 0.25));

const raywDucky = (xmas) => (x, y, z) => {
  begin();
  const h = 1.08, t = clamp(z / h), w = 1 - 0.24 * t, Y = y - 0.04 * t;
  add(davalliaKey(x, y, z, 0.76, 0.76, h, 0.13, 0.07, 0.02), 0);
  if (dist() < 0.06) {
    const f = rect(x, Y, 0.76, 0.76, 0.13);
    if (z > 0.96) paint(f + 0.07, 1);
    paint(max(w - abs(x), w - abs(Y)) - 0.1, 2);
    if (z > 0.96) paint(-1, f < -0.07 ? 1 : 8);
  }
  if (xmas && z < 1.0 && dist() < 0.2) {
    // The cord of the lights runs down over the sides.
    const t = abs(x) > abs(y) ? y : x, h = 0.62 + 0.16 * sin(t * 3.4 + 0.6);
    if (dist() < 0.05) paint(abs(z - h) - 0.022, 3);
    const k = clamp(round(t / 0.42), -2, 2) * 0.42;
    if (dist() < 0.05) paint(disc(t - k, z - 0.62 - 0.16 * sin(k * 3.4 + 0.6) + 0.06, 0.06, 0.075), round(k / 0.42) & 1 ? 10 : 9);
  }
  if (z > 0.8 && dist() < 0.3) {
    const u = x, q = (y - 0.03) * 0.92, b = duckyBody(u, q), k = poly(u, q, DUCKY_BEAK) - 0.02, all = min(b, k);
    raise(all - 0.045, 0.05, 3, 0.03);
    if (material() === 3) {
      paint(k, 5); paint(b, 4);
      const g = disc(u - 0.1, q + 0.17, 0.3, 0.14);
      raise(g, 0.075, 6, 0.03);
      if (material() === 6) swell(0.012 * sin((q + 0.1 * u) * 60));
      raise(disc(u + 0.14 + 0.3 * (q - 0.37), q - 0.37, 0.085, 0.07), 0.075, 7, 0.03);
      if (xmas && (material() === 4 || material() === 6)) {
        // Dots all over, and a fairy light wound round the belly.
        const i = floor(q / 0.13), f = u / 0.15 + (i & 1) * 0.5;
        if (q < 0.18) paint(hypot((f - floor(f) - 0.5) * 0.15, q - (i + 0.5) * 0.13) - 0.036, (floor(f) + i) & 1 ? 9 : 10);
        paint(line(u, q, -0.36, -0.02, 0.4, -0.36, 0.014), 3);
      }
    }
    if (xmas && material() === 1) paint(0.78 - noise(x * 13, y * 13, 1, 4), 9);
  }
  return dist();
};

model('6d116c0e', 'Raw Studio', 'Ducky', 'body panel edge line duck beak wing eye rim dot bulb', { panel: 'body', edge: 'body', rim: 'edge', beak: 'duck', wing: 'panel', eye: 'line' }, raywDucky(false), { step: 0.65, shapes: {
  lights: { map: raywDucky(true), of: (name, at) => at === 4 || at === 5 },
} });

// --- Raw Studio: Quetzalcoatl -----------------------------------------------------------------------
// A carved mask filling the key: a long nose that branches into the brows, looped plumes over them, curls on the
// cheeks, wide lips lined by one thick moustache, a feathered chin and wavy bands down the sides.

const QUETZAL_BROW = [0, 0.32, 0.09, 0.2, 0.42, 0.075, 0.42, 0.4, 0.07, 0.6, 0.46, 0.095], QUETZAL_ROOT = [0, 0.3, 0.09, 0.02, 0.6, 0.08, 0.07, 0.86, 0.07];
const QUETZAL_LOOP = [0.95, 0.66, 0.07, 0.66, 0.65, 0.085, 0.3, 0.57, 0.085, 0.2, 0.68, 0.08, 0.34, 0.82, 0.08, 0.62, 0.96, 0.07], QUETZAL_PLUME = [0.42, 0.7, 0.055, 0.62, 0.79, 0.07, 0.86, 0.86, 0.06];
const QUETZAL_CHEEK = [0.08, 0.2, 0.3, 0.2, 0.64, 0.3, 0.72, 0.1, 0.68, -0.12, 0.62, -0.3, 0.2, -0.3, 0, -0.3], QUETZAL_CURL = [0.44, 0.09, 0.03, 0.5, 0.14, 0.03, 0.56, 0.07, 0.03, 0.52, -0.03, 0.03, 0.4, -0.06, 0.03, 0.31, 0.03, 0.03, 0.34, 0.17, 0.03, 0.46, 0.25, 0.03];
const QUETZAL_UPPER = [0, -0.37, 0.05, 0.13, -0.33, 0.08, 0.32, -0.34, 0.075, 0.5, -0.3, 0.05, 0.64, -0.2, 0.025], QUETZAL_LOWER = [0, -0.51, 0.08, 0.26, -0.5, 0.075, 0.46, -0.42, 0.05, 0.62, -0.26, 0.02];
const QUETZAL_RIM = [0, -0.67, 0.06, 0.3, -0.65, 0.065, 0.56, -0.53, 0.07, 0.74, -0.33, 0.07, 0.77, -0.16, 0.05];

model('eb98c828', 'Raw Studio', 'Quetzalcoatl', 'body nose loop plume lid cheek lip rim chin tuft side stripe', {
  nose: 'body', loop: 'body', plume: 'loop', lid: 'plume', cheek: 'body', lip: 'plume', rim: 'loop', chin: 'body', tuft: 'plume', side: 'body', stripe: 'plume',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The mask swells out of a plain foot.
  add(wedge(x, y, z, 0.9, 0.1, 1.08, 0.26, 0.16), 0);
  if (dist() > 0.5) return dist() - 0.25;
  if (z > 0.1) melt(egg(x, v + 0.1, n + 0.1, 1.0, 1.25, 0.52), 0.12, 0);
  if (dist() < 0.2) {
    if (z > 0.17 && n > -0.5) {
      paint(-1, 8);
      if (v > 0.45 && ax < 0.3) paint(-1, 9);
      if (v < -0.5 && dist() < 0.06) swell(0.022 * sin(x * 26 + 3 * sin(v * 9)) * sin(v * 24 + x * 5));
      if (ax > 0.76 && v > -0.62) { paint(-1, 10); if (dist() < 0.06) { const b = sin((n + 0.09 * sin(v * 7)) * 30); swell(0.022 * b); if (b > 0.5) paint(-1, 11); } }
    }
  }
  if (n > -0.1) {
    raise(poly(ax, v, QUETZAL_CHEEK) - 0.02, 0.06, 5, 0.06);
    sink(unicornPath(ax, v, QUETZAL_CURL), 0.05, 5, 0.03);
    raise(unicornPath(ax, v, QUETZAL_LOOP), 0.09, 2, 0.09);
    raise(unicornPath(ax, v, QUETZAL_PLUME), 0.09, 3, 0.08);
    raise(disc(ax - 0.26, v - 0.25, 0.17, 0.075), 0.08, 4, 0.06);
    if (v < 0.1) {
      raise(unicornPath(x, v, [0, -0.86, 0.09, 0.02, -0.98, 0.05]), 0.07, 9, 0.06);
      raise(unicornPath(ax, v, QUETZAL_RIM), 0.11, 7, 0.1);
      raise(unicornPath(ax, v, QUETZAL_LOWER), 0.11, 6, 0.09);
      raise(unicornPath(ax, v, QUETZAL_UPPER), 0.12, 6, 0.09);
      sink(unicornPath(ax, v, [0, -0.45, 0.02, 0.14, -0.42, 0.02, 0.34, -0.42, 0.02, 0.58, -0.28, 0.014]), 0.12, 6, 0.02);
    }
    raise(min(unicornPath(ax, v, QUETZAL_BROW), unicornPath(ax, v, QUETZAL_ROOT)), 0.1, 1, 0.09);
    melt(tube(x, v, n, [0, 0.34, 0.44, 0.11, 0, 0.02, 0.58, 0.14, 0, -0.14, 0.63, 0.15]), 0.04, 1);
    melt(egg(ax - 0.18, v + 0.13, n - 0.53, 0.15, 0.11, 0.14), 0.04, 1);
    carve(egg(ax - 0.12, v + 0.2, n - 0.64, 0.05, 0.05, 0.08), 0.02, 1);
  }
  return dist();
}, { step: 0.5 });

// --- Wheat Keys: Claxe ------------------------------------------------------------------------------
// A felling axe lying across a plain key, its blade over the left edge and its haft down to the right.

const CLAXE_HEAD = [-0.72, 0.66, -0.42, 0.61, -0.12, 0.64, 0.02, 0.72, 0.36, 0.68, 0.42, 0.27, 0.1, 0.2, -0.02, 0.1, -0.16, -0.08, -0.26, -0.34, -0.46, -0.08, -0.62, 0.26];
const CLAXE_EDGE = [-0.72, 0.66, -0.56, 0.63, -0.47, 0.3, -0.33, 0.04, -0.17, -0.16, -0.26, -0.34, -0.46, -0.08, -0.62, 0.26];
const CLAXE_HAFT = [0.18, 0.74, 1.1, 0.07, 0.22, 0.3, 1.12, 0.085, 0.28, 0.08, 1.12, 0.1, 0.35, -0.2, 1.11, 0.085, 0.5, -0.5, 1.1, 0.11, 0.55, -0.62, 1.09, 0.135];

model('76ece6a6', 'Wheat Keys', 'Claxe', 'body head edge haft neck', { edge: 'head', neck: 'head' }, (x, y, z) => {
  begin();
  add(davalliaKey(x, y, z, 0.74, 0.76, 1.06, 0.12, 0.08, 0.03), 0);
  if (z > 0.85 && dist() < 0.4) {
    add(tube(x, y, z, CLAXE_HAFT), 3);
    // The head: thick round the eye, thin along the blade.
    const h = poly(x, y, CLAXE_HEAD) - 0.015, high = lerp(1.1, 1.28, smooth(-0.6, 0.15, x));
    add(smax(smax(h, z - high, 0.05), 0.95 - z, 0.02), 1);
    if (material() === 1) { paint(poly(x, y, CLAXE_EDGE) - 0.02, 2); paint(-0.03 - x, 4); }
  }
  return dist();
}, { step: 0.65 });

// --- Wheat Keys: FUNction Key -----------------------------------------------------------------------
// A plain key with a flat scrap of clay pressed on top: straight sides, a sagging hem and four torn points.

const FUNCTIONKEY_SCRAP = [-0.44, 0.58, -0.32, 0.33, -0.1, 0.56, -0.02, 0.2, 0.12, 0.56, 0.36, 0.32, 0.46, 0.58, 0.55, 0.36, 0.52, -0.3, 0.3, -0.38, 0, -0.41, -0.3, -0.38, -0.54, -0.28, -0.52, 0.2];

model('1d0c4516', 'Wheat Keys', 'FUNction Key', 'body scrap', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.71, 0.1, 0.05, 1.0), 0);
  if (z > 0.8 && dist() < 0.4) add(smax(poly(x, y - 0.03, FUNCTIONKEY_SCRAP) - 0.02, abs(z - 1.02) - 0.1 - 0.015 * noise(x * 5, y * 5, 1, 4), 0.07), 1);
  return dist();
}, { step: 0.7 });

// --- Wheat Keys: The Baron --------------------------------------------------------------------------
// A wrinkled brute with one eye higher and larger than the other, a heavy nose, leaf-shaped ears and a crooked mouth with four hanging fangs.

const BARON_MOUTH = [-0.8, -0.18, -0.6, -0.04, -0.3, -0.1, 0.0, -0.09, 0.32, 0.05, 0.62, 0.1, 0.66, -0.16, 0.52, -0.46, 0.2, -0.57, -0.3, -0.58, -0.64, -0.44];
const BARON_FANGS = [[-0.56, -0.06, -0.36, -0.48], [-0.24, -0.06, -0.12, -0.5], [0.14, -0.02, 0.08, -0.46], [0.48, 0.06, 0.32, -0.4]];
const BARON_EYES = [[-0.58, 0.44, 0.23], [0.3, 0.6, 0.32]];

model('189e368e', 'Wheat Keys', 'The Baron', 'body eye pupil tooth mouth socket', { pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  if (n > 1.2) return n - 0.9;
  // A square foot and jaw under a round skull.
  add(smax(wedge(x, y, z, 0.9, 0.2, 1.2, 0.26, 0.25), hypot(x, max(0, v - 0.12)) - 0.98, 0.2), 0);
  // Ears: leaves that stand out at the top corners, hollow in front.
  const e = ax - 0.99 - 0.12 * (v - 0.4);
  melt(smax(egg(e, v - 0.46, n - 0.1, 0.17, 0.47, 0.2), -egg(e - 0.01, v - 0.46, n - 0.3, 0.09, 0.33, 0.2), 0.04), 0.04, 0);
  if (n > -0.2 && dist() < 0.7) {
    const m = poly(x, v, BARON_MOUTH);
    melt(egg(x + 0.58, v - 0.46, n - 0.2, 0.34, 0.34, 0.32), 0.12, 0);
    melt(egg(x - 0.3, v - 0.6, n - 0.2, 0.48, 0.44, 0.36), 0.12, 0);
    melt(egg(x + 0.1, v - 0.02, n - 0.22, 0.72, 0.24, 0.28), 0.14, 0);
    // Heavy lids that slope down to the nose.
    melt(limb(x, v, n, -0.84, 0.68, 0.4, -0.36, 0.58, 0.56, 0.08, 0.09), 0.05, 0);
    melt(limb(x, v, n, 0.62, 0.92, 0.42, -0.02, 0.76, 0.58, 0.1, 0.1), 0.05, 0);
    for (const [a, b, r] of BARON_EYES) {
      const h = hypot(x - a, v - b);
      if (h > r + 0.2) continue;
      carve(egg(x - a, v - b, n - 0.58, r * 1.12, r * 1.0, 0.2), 0.03, 5);
      add(egg(x - a, v - b, n - 0.37, r * 0.96, r * 0.88, 0.16), 1);
      if (n > 0.4) paint(disc(x - a + 0.02, v - b, r * 0.26, r * 0.48), 2);
    }
    // Nose: a ridge between the eyes that ends in a thick bulb with two nostrils.
    melt(limb(x, v, n, -0.2, 0.5, 0.46, -0.22, 0.16, 0.64, 0.09, 0.19), 0.07, 0);
    melt(egg(abs(x + 0.22) - 0.17, v - 0.12, n - 0.56, 0.09, 0.08, 0.1), 0.05, 0);
    carve(egg(abs(x + 0.22) - 0.12, v + 0.03, n - 0.62, 0.05, 0.045, 0.08), 0.02, 5);
    // Skin in folds round the mouth.
    if (dist() < 0.08) swell(0.03 * sin(m * 36 + 2 * noise(x * 3, v * 3, 1, 5)) * smooth(0.02, 0.1, m) * smooth(0.62, 0.3, m) * smooth(0.3, 0.05, v) + 0.035 * (noise(x * 8, v * 8, n * 6, 7) - 0.5));
    if (m < 0.2) {
      melt(hypot(m - 0.03, n - 0.3) - 0.07, 0.05, 0);
      carve(max(m, 0.04 - n), 0.04, 4);
      for (const [a, b, c, d] of BARON_FANGS) add(limb(x, v, n, a, b, 0.26, c, d, 0.34, 0.105, 0.035), 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.45, defaults: { socket: '#2c2620' } });

// --- Wheat Keys: Drophead ---------------------------------------------------------------------------
// A tall drop with a pitted, pointed crown. Eyes and grin are melted holes, and the grin runs up both cheeks.

const DROPHEAD_R = [0.6, 0.74, 0.79, 0.76, 0.67, 0.53, 0.38, 0.27, 0.19, 0.12, 0.06];
const DROPHEAD_LOBE = [-0.62, 0.44, -0.62, 0.18, -0.44, 0.03, -0.2, -0.05, 0.1, -0.07, 0.4, -0.02, 0.58, 0.15, 0.62, 0.44, 0.42, 0.86, -0.4, 0.86];
const DROPHEAD_MOUTH = [-0.42, -0.06, 0, 0.05, -0.26, -0.17, 0, 0.12, -0.04, -0.15, 0, 0.07, 0.16, -0.22, 0, 0.12, 0.44, -0.09, 0, 0.05];

// Round pits, one in each cell of a loose grid.
const dropheadPit = (x, v) => { const k = 7, p = x * k + 0.5 * sin(v * 9), q = v * k + 0.6 * sin(x * 8), i = floor(p), j = floor(q), a = noise(i * 5.7, j * 3.9, 1, 6), b = noise(i * 3.1, j * 7.3, 2, 6), e = 0.12 + 0.3 * noise(i * 2.3, j * 4.1, 3, 6); return smooth(e + 0.1, e - 0.08, hypot(p - i - 0.2 - 0.6 * a, q - j - 0.2 - 0.6 * b)); };

model('3e3de805', 'Wheat Keys', 'Drophead', 'body lip hole tip', { lip: 'body', tip: 'body' }, (x, y, z) => {
  // The drop leans back: v runs along it to the point, n comes out of its face.
  const Z = z - 0.6, v = y * 0.523 + Z * 0.853, n = Z * 0.523 - y * 0.853, q = clamp((v + 0.6) / 0.22, 0, 9.999), i = floor(q);
  begin();
  add(v > 1.6 ? hypot(x, n, v - 1.6) - 0.06 : (hypot(x, n) - lerp(DROPHEAD_R[i], DROPHEAD_R[i + 1], q - i)) * 0.8, 0);
  melt(box(x, y + 0.06, z - 0.12, 0.66 - 0.14 * smooth(-0.2, 0.6, y), 0.62, 0.14, 0.05), 0.08, 0);
  if (n > 0 && v < 1 && dist() < 0.3) {
    const l = poly(x, v, DROPHEAD_LOBE);
    raise(l, 0.055 * smooth(0, 0.3, n), 0, 0.08);
    // Swollen lower lip, reaching up into both cheeks.
    if (v < 0.5) raise(abs(l - 0.16) - 0.07, 0.08 * smooth(0.42, 0.05, v) * smooth(0, 0.35, n) - 0.01, 0, 0.1);
    const e = min(line(x, v, -0.17, 0.66, -0.2, 0.61, 0.09), line(x, v, -0.2, 0.6, -0.31, 0.4, 0.045), line(x, v, 0.2, 0.74, 0.28, 0.58, 0.05), line(x, v, 0.28, 0.58, 0.33, 0.5, 0.075), line(x, v, 0.33, 0.5, 0.42, 0.34, 0.045));
    if (e < 0.2) raise(e - 0.07, 0.05, 1, 0.06);
    if (v < 0.5 && dist() < 0.06) paint(abs(l + 0.03) - 0.045, 1);
    if (e < 0.05) sink(e, 0.2, 2, 0.03);
    if (v < 0.46) sink(abs(l - 0.04) - 0.03, 0.12, 2, 0.02);
    const m = min(tube(x, v, 0, DROPHEAD_MOUTH), line(x, v, -0.27, -0.2, -0.3, -0.62, 0.07), disc(x + 0.3, v + 0.62, 0.09, 0.1));
    if (v < 0 && dist() < 0.06) paint(m - 0.05, 1);
    sink(m, 0.2, 2, 0.03);
  }
  // Pits all over, close together on the crown.
  if (dist() < 0.05 && material() === 0) swell(-0.045 * dropheadPit(x, v));
  if (material() === 0) paint(0.86 - v - 0.4 * (noise(x * 9, v * 9, n * 9, 2) - 0.5), 3);
  return max(dist(), -z);
}, { step: 0.6 });

// --- ACkeys: AmaranthineDragon ----------------------------------------------------------------------
// One dragon's eye on a leaning block: a broad pleated brow, a ribbed lid under it, thorns along the crown and creased flesh below.

const AMARANTHINE_BROW = [-0.76, -0.78, 0, 0.15, -0.71, -0.12, 0, 0.21, -0.52, 0.38, 0, 0.24, -0.14, 0.71, 0, 0.25, 0.4, 0.8, 0, 0.24, 0.88, 0.76, 0, 0.21];
const AMARANTHINE_LID = [-0.44, -0.62, 0, 0.07, -0.43, -0.12, 0, 0.12, -0.28, 0.24, 0, 0.13, 0.06, 0.44, 0, 0.135, 0.5, 0.46, 0, 0.13, 0.92, 0.32, 0, 0.1];
const AMARANTHINE_GUM = [-0.32, -0.4, 0.3, 0.05, 0.0, -0.54, 0.34, 0.07, 0.36, -0.53, 0.34, 0.08, 0.62, -0.36, 0.33, 0.1, 0.74, -0.08, 0.3, 0.09, 0.84, 0.14, 0.24, 0.05];
const AMARANTHINE_THORNS = [[-0.88, 0.22, -1.0, 0.36, 0.1], [-0.8, 0.44, -0.98, 0.66, 0.13], [-0.6, 0.74, -0.76, 1.02, 0.14], [-0.38, 0.9, -0.5, 1.16, 0.13], [-0.06, 1.0, -0.06, 1.36, 0.17], [0.32, 1.0, 0.36, 1.2, 0.1], [0.68, 0.94, 0.8, 1.12, 0.09]];

model('e0877cd8', 'ACkeys', 'AmaranthineDragon', 'body flesh lid thorn gum eye round slit glint', { lid: 'body', round: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, r = hypot(x - 0.17, v + 0.06), a = atan2(v + 0.06, x - 0.17);
  begin();
  if (n > 1) return n - 0.6;
  // The block follows the arch of the brow.
  add(smax(wedge(x, y, z, 0.95, 0.1, 1.3, 0.14, 0.12), hypot(min(0, x - 0.3), max(0, v + 0.12)) - 1.12, 0.1), 1);
  paint(min(0.56 - v, max(x + 0.74, -0.76 - v)), 0);
  if (n > -0.25 && dist() < 0.6) {
    melt(egg(x - 0.1, v + 0.7, n - 0.08, 0.84, 0.26, 0.24), 0.1, 1);
    // Creases that run away from the eye, then rows of rough hide at the foot.
    if (dist() < 0.06) swell(v > -0.88 ? 0.035 * sin(a * 21 + r * 5) * smooth(0.5, 0.7, r) : 0.02 * sin(v * 42 + 3 * noise(x * 4, v * 4, 1, 3)) * smooth(0.02, 0.2, z));
    add(egg(x - 0.17, v + 0.06, n - 0.24, 0.46, 0.46, 0.24), 5);
    if (material() === 5) {
      paint(disc(x - 0.09, v + 0.04, 0.3, 0.32), 6);
      paint(disc((x - 0.07) * 0.98 + (v + 0.06) * 0.17, (v + 0.06) * 0.98 - (x - 0.07) * 0.17, 0.15, 0.35), 7);
      paint(rect(x + 0.02, v - 0.12, 0.07, 0.06, 0.02), 8);
    }
    add(tube(x, v, n, AMARANTHINE_GUM) + 0.02 * sin(a * 26), 4);
    let t = 9;
    for (const [b, c, d, e, s] of AMARANTHINE_THORNS) t = min(t, limb(x, v, n, b, c, 0.12, d, e, 0.14, s, 0.035));
    add(t, 3);
    // Both bands are flat straps with rounded edges, cut into pleats.
    const w = smax(tube(x, v, 0, AMARANTHINE_BROW), abs(n - 0.12) - 0.22 + 0.1 * smooth(0.5, 1.0, abs(x)), 0.14);
    if (w < dist()) add(w + (w < 0.06 ? 0.045 * smooth(0.9, 1, abs(sin(a * 5.5 + r * 4))) : 0), 0);
    const l = smax(tube(x, v, 0, AMARANTHINE_LID), abs(n - 0.24) - 0.24 + 0.12 * smooth(0.4, 0.9, x), 0.1);
    if (l < dist()) add(l + (l < 0.06 ? 0.05 * smooth(0.88, 1, abs(sin(a * 8))) : 0), 2);
  }
  return max(dist(), -z);
}, { step: 0.5, defaults: { slit: '#131116', glint: '#f2f4f2' } });

// --- ACkeys: BearCat --------------------------------------------------------------------------------
// A small seal-faced cat looking out of the open mouth of a bear: the bear's snout, eyes and ears on top, its teeth above and below.

model('63935695', 'ACkeys', 'BearCat', 'body snout nose ear face cheek eye tooth tongue lip', { snout: 'body', ear: 'body', cheek: 'face', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  if (n > 1.2) return n - 0.9;
  add(wedge(x, y, z, 0.9, 0.26, 1.2, 0.3, 0.26), 0);
  // Round ears on the two top corners.
  const e = hypot(ax - 0.7, v - 0.92);
  melt(smax(e - 0.25, abs(n - 0.04) - 0.13, 0.12), 0.06, 0);
  if (n > 0 && e < 0.3) { carve(egg(ax - 0.7, v - 0.92, n - 0.22, 0.15, 0.15, 0.12), 0.04, 3); }
  if (n > -0.3) {
    melt(egg(x, v - 0.5, n - 0.12, 0.86, 0.52, 0.46), 0.14, 0);
    const d = disc(x, v + 0.32, 0.79, 0.62);
    melt(hypot(d - 0.06, n - 0.28) - 0.11, 0.1, 0);
    // Fur, combed away from the snout.
    if (dist() < 0.06 && d > 0.12) swell(0.022 * smooth(0.05, 0.35, z) * (noise(atan2(v - 0.4, x) * 11, hypot(x, v - 0.4) * 4, 1, 4) - 0.5) * 2);
    paint(d - 0.03, 9);
    carve(max(d, 0.1 - n), 0.05, 9);
    add(egg(x, v + 0.34, n - 0.08, 0.79, 0.61, 0.38), 4);
    // The cat: two eyes, a three-lobed muzzle and a bit of tongue.
    add(egg(ax - 0.33, v + 0.13, n - 0.4, 0.085, 0.095, 0.08), 6);
    add(egg(x, v + 0.49, n - 0.42, 0.085, 0.11, 0.1), 8);
    add(egg(ax - 0.14, v + 0.37, n - 0.45, 0.17, 0.115, 0.12), 5);
    melt(egg(x, v + 0.28, n - 0.48, 0.11, 0.085, 0.09), 0.04, 5);
    // The bear: snout hanging over the lip, wide nose, eyes on either side.
    melt(egg(x, v - 0.42, n - 0.56, 0.25, 0.2, 0.24), 0.06, 1);
    melt(egg(ax - 0.12, v - 0.32, n - 0.64, 0.12, 0.12, 0.14), 0.04, 1);
    add(egg(x, v - 0.5, n - 0.78, 0.13, 0.1, 0.09), 2);
    add(egg(ax - 0.36, v - 0.56, n - 0.52, 0.09, 0.09, 0.08), 6);
    // Teeth: a pair of fangs with small ones between them, above and below.
    add(min(limb(ax, v, n, 0.24, 0.26, 0.44, 0.22, 0.05, 0.5, 0.07, 0.025), egg(every(x, 4, 0.1), v - 0.19, n - 0.46, 0.05, 0.075, 0.05)), 7);
    add(min(limb(ax, v, n, 0.24, -0.88, 0.4, 0.22, -0.64, 0.48, 0.07, 0.025), egg(every(x, 4, 0.1), v + 0.79, n - 0.43, 0.05, 0.07, 0.05)), 7);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#121014', tongue: '#ec7c8c', tooth: '#f4f0e6', nose: '#4a1a1c' } });

// --- ACkeys: ForestDrake ----------------------------------------------------------------------------
// A drake's round eye: a thick smooth crust lies over the top left corner, a string of pebbly scales under it, wavy skin and bark below.

const FORESTDRAKE_CRUST = [-1.08, 0.86, -1.02, 0.3, -0.98, -0.18, -0.84, -0.12, -0.76, 0.28, -0.52, 0.62, -0.1, 0.8, 0.45, 0.78, 0.9, 0.98, 0.86, 1.18, 0.64, 1.19, 0.2, 1.1, -0.4, 1.1, -0.84, 1.04];
const FORESTDRAKE_SCALES = [[-0.82, -0.46, 0.07], [-0.81, -0.3, 0.08], [-0.78, -0.13, 0.095], [-0.72, 0.06, 0.105], [-0.64, 0.26, 0.125], [-0.46, 0.46, 0.155], [-0.58, 0.55, 0.07], [-0.19, 0.61, 0.14], [-0.33, 0.7, 0.08], [0.05, 0.68, 0.125], [0.25, 0.69, 0.1], [0.4, 0.66, 0.085], [0.5, 0.74, 0.08], [0.6, 0.66, 0.065], [0.68, 0.8, 0.075], [0.82, 0.86, 0.06]];

model('605fb039', 'ACkeys', 'ForestDrake', 'body crust scale horn hide eye rim pupil glint gap', { horn: 'scale', hide: 'body', rim: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, p = x + 0.05, q = v - 0.06, r = hypot(p, q), a = atan2(q, p);
  begin();
  if (n > 1) return n - 0.6;
  add(wedge(x, y, z, 0.94, 0.08, 1.12, 0.12, 0.1), 0);
  if (dist() < 0.06 && v < -0.72) { swell((0.02 * sin(v * 34 + 4 * noise(x * 3 + y, v * 3, 1, 3)) + 0.03 * (noise(x * 7, v * 9, n * 4, 5) - 0.5)) * smooth(0.04, 0.25, z)); paint(-1, 4); }
  if (n > -0.45 && dist() < 0.6) {
    // Skin that stands up in waves round the lower half of the eye, and a shoulder up to the horn.
    melt(limb(x, v, n, 0.78, -0.1, 0.12, 0.9, 0.86, 0.12, 0.16, 0.13), 0.12, 0);
    melt(max(hypot(r - 0.7 - 0.04 * sin(a * 8), n - 0.2) - 0.16, q - 0.2, -0.5 - p), 0.05, 0);
    if (r > 0.86 && material() === 0 && dist() < 0.05) swell(0.014 * sin(r * 26 + 1.5 * sin(a * 7)));
    add(egg(x - 0.93, v - 0.9, n - 0.16, 0.13, 0.23, 0.13), 3);
    const c = smax(smax(poly(x, v, FORESTDRAKE_CRUST), abs(n + 0.1) - 0.4, 0.18), y - 0.98, 0.12);
    add(c + (c < 0.06 ? 0.05 * (noise(x * 4, v * 4, n * 4, 8) - 0.5) : 0), 1);
    let s = 9;
    if (n > 0 && n < 0.7 && dist() < 0.3 && v < 1.1) for (const [b, c2, e] of FORESTDRAKE_SCALES) s = min(s, egg(x - b, v - c2, n - 0.3, e, e, e));
    if (s < 0.16) { raise(s - 0.03, 0.03, 9); add(s, 2); }
    add(egg(p, q, n - 0.22, 0.57, 0.57, 0.28), 5);
    if (material() === 5) {
      paint(0.48 - r, 6);
      paint(r - 0.29, 7);
      paint(rect(p - 0.16, q - 0.2, 0.085, 0.07, 0.02), 8);
    }
  }
  return max(dist(), -z);
}, { step: 0.5, defaults: { pupil: '#121012', glint: '#f2f6f4', gap: '#3a2416' } });

// --- ACkeys: EnderDragon ----------------------------------------------------------------------------
// A dragon's round eye between two plaited lids: a sheaf of horny plumes sweeps up over the brow, a row of blunt teeth sits below.

// Each plume: root, tip, half width, height of the tip.
const ENDERDRAGON_PLUMES = [[-0.74, 0.06, -0.94, 0.92, 0.17, 0.12], [-0.66, 0.34, -0.78, 1.28, 0.18, 0.2], [-0.42, 0.5, -0.34, 1.5, 0.19, 0.3], [-0.14, 0.58, 0.12, 1.5, 0.19, 0.22], [0.14, 0.6, 0.56, 1.46, 0.2, 0.34], [0.42, 0.54, 0.86, 1.2, 0.18, 0.24], [0.62, 0.42, 1.04, 0.86, 0.15, 0.32]];
const ENDERDRAGON_RAYS = ENDERDRAGON_PLUMES.map(([a, b, c, d, w, h]) => { const l = hypot(c - a, d - b); return [a, b, l, (c - a) / l, (d - b) / l, w, h]; });
const enderPlumes = (x, v, n) => {
  let m = 9;
  for (const o of ENDERDRAGON_RAYS) {
    const X = x - o[0], V = v - o[1], p = X * o[3] + V * o[4], t = clamp(p / o[2]), q = X * o[4] - V * o[3] - 0.1 * t * t + 0.05 * t;
    m = min(m, hypot(q, p - o[2] * t, (n - 0.14 - (o[6] - 0.14) * t) * 1.5) - o[5] * (1 - t) * (0.8 + 1.9 * t) - 0.015 + 0.02 * smooth(0.035, 0, abs(q)) * (1 - t));
  }
  return m * 0.75;
};
const ENDERDRAGON_UPPER = [-0.84, -0.78, 0.24, 0.1, -0.78, -0.2, 0.3, 0.13, -0.6, 0.3, 0.34, 0.15, -0.2, 0.62, 0.38, 0.16, 0.26, 0.64, 0.38, 0.16, 0.66, 0.46, 0.34, 0.16, 0.96, 0.3, 0.26, 0.12];
const ENDERDRAGON_LOWER = [-0.82, -0.8, 0.22, 0.09, -0.36, -0.78, 0.3, 0.13, 0.2, -0.72, 0.32, 0.14, 0.62, -0.42, 0.3, 0.13, 0.82, 0.0, 0.26, 0.11, 0.9, 0.24, 0.22, 0.08];
const ENDERDRAGON_TEETH = [[-0.56, -0.58, 0.085], [-0.34, -0.68, 0.09], [-0.1, -0.76, 0.135], [0.18, -0.76, 0.145], [0.45, -0.64, 0.13], [0.65, -0.43, 0.11], [0.76, -0.2, 0.09], [0.81, 0.02, 0.08]];

model('f0565f8d', 'ACkeys', 'EnderDragon', 'body plume tooth hide eye rim pupil glint', { tooth: 'plume', rim: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, p = x, q = v - 0.0, r = hypot(p, q), a = atan2(q, p);
  begin();
  if (n > 1) return n - 0.6;
  add(wedge(x, y, z, 0.94, 0.08, 1.04, 0.1, 0.1), 3);
  // Rows of rough blocks on the sides and at the foot.
  if (dist() < 0.06) { const k = z / 0.15, w = (abs(y) > abs(x) ? x : y) * 5 + (floor(k) & 1) * 0.5; swell(smooth(0, 0.2, z) * 0.05 * min(1, 4 * min(abs(k - round(k)), abs(w - round(w)))) - 0.03 + 0.02 * noise(x * 8, y * 8, z * 8, 3)); }
  if (n > -0.35 && dist() < 0.8) {
    if (v > -0.25) add(enderPlumes(x, v, n), 1);
    if (n > -0.1 && v < 1) {
      melt(max(disc(x, v, 0.86, 0.78), abs(n - 0.1) - 0.12), 0.06, 0);
      // Plaited lids.
      const u = tube(x, v, n, ENDERDRAGON_UPPER), l = tube(x, v, n, ENDERDRAGON_LOWER);
      if (u < dist()) add(u + (u < 0.06 ? 0.06 * smooth(0.6, 1, abs(sin(a * 9 + abs(r - 0.76) * 14))) : 0), 0);
      if (l < dist()) add(l + (l < 0.06 ? 0.02 * abs(sin(a * 12)) : 0), 0);
      let s = 9;
      for (const [b, c, e] of ENDERDRAGON_TEETH) s = min(s, egg(x - b, v - c, n - 0.4, e, e * 1.1, e));
      add(s, 2);
      add(egg(p, q, n - 0.2, 0.55, 0.55, 0.28), 4);
      if (material() === 4) {
        paint(0.45 - r, 5);
        paint(r - 0.27, 6);
        paint(rect(p + 0.12, q - 0.17, 0.08, 0.07, 0.02), 7);
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.5, defaults: { pupil: '#121012', glint: '#f2f4f4' } });

// --- Dreadkeys: Wormhole V1.2 -----------------------------------------------------------------------
// A tall key whose top drains into a whirlpool: a sharp crest winds down three turns, steep on the inside, and fades out in the corners.

model('f9d13f86', 'Dreadkeys', 'Wormhole V1.2', 'body crest slope pit skirt', { crest: 'body', slope: 'body', pit: 'slope', skirt: 'body' }, (x, y, z) => {
  const w = y - 0.03, r = hypot(x, w), e = rect(x, w, 0.72, 0.72, 0.14);
  begin();
  let dent = 0, f = 0;
  if (z > 0.35) {
    // r grows by one step for every turn; the crest sits where f passes from 1 to 0.
    const g = r / 0.215 + atan2(w, x) / (2 * PI) + 0.3;
    f = g - floor(g);
    const saw = f < 0.76 ? 1 - smooth(-0.05, 0.76, f) : smooth(0.76, 0.98, f);
    dent = smooth(0.02, -0.1, e) * (0.07 + 0.6 * smooth(0.62, 0.02, r) - 0.15 * saw * smooth(1.0, 0.6, r));
  }
  const t = clamp(z / 1.16), a = abs(x) - 1 + 0.27 * t + 0.1 + 0.03 * t, b = abs(y - 0.03 * t) - 1 + 0.27 * t + 0.1 + 0.03 * t;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - 0.1 - 0.03 * t) * 0.95;
  add(smax(smax(side, (z - 1.16 + dent) * 0.8, 0.05), -z, 0.04), 0);
  paint(z - 0.6 - 0.45 * smooth(0.5, 0.7, max(abs(x), abs(w))), 4);
  if (z > 0.4 && e < -0.02 && material() !== 4) paint(-1, f < 0.26 || f > 0.9 ? 1 : r < 0.2 ? 3 : 2);
  return dist();
}, { step: 0.5 });

// --- Dreadkeys: Rock’n’Blank ------------------------------------------------------------------------
// A smooth blank cast in two pours: the first was rocked while it set, so the seam runs askew round the sides.

model('c23bf813', 'Dreadkeys', 'Rock’n’Blank', 'body skirt', { skirt: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.14, 0.03, 0.98), 0);
  paint(z - 0.42 + 0.1 * x - 0.08 * y - 0.05 * (noise(x * 5, y * 5, z * 3, 4) - 0.5), 1);
  return dist();
}, { step: 0.8 });

// --- Dreadkeys: Altered Ego v1.5 --------------------------------------------------------------------
// A skull that fills the flat top of the key: thick rings for eyes, a spiral in each, paint running over the lower lids and a row of long teeth.

const ALTEREDMID_DRIPS = [[-0.66, 0.12, -0.68, -0.16, 0.05], [-0.45, 0.04, -0.47, -0.38, 0.058], [0.4, 0.04, 0.39, -0.06, 0.05], [0.62, 0.08, 0.62, -0.28, 0.058]];

model('456bd2c7', 'Dreadkeys', 'Altered Ego v1.5', 'body skull ring eye socket drip tear tooth jaw cheek', { skull: 'body', ring: 'skull', eye: 'ring', drip: 'ring', tear: 'drip', tooth: 'skull', jaw: 'skull', cheek: 'body' }, (x, y, z) => {
  const ax = abs(x), t = z - 0.92, v = y - 0.03;
  begin();
  add(cap(x, y, z, 0.9, 0.12, 0, 0.88), 0);
  if (z > 0.55) {
    // Two round brows, cheekbones and the upper jaw.
    melt(egg(ax - 0.44, v - 0.38, t - 0.02, 0.46, 0.5, 0.2), 0.05, 1);
    melt(box(x, v + 0.06, t - 0.03, 0.36, 0.56, 0.13, 0.1), 0.08, 1);
    melt(egg(ax - 0.66, v + 0.18, t - 0.02, 0.2, 0.2, 0.17), 0.04, 9);
    melt(egg(x, v + 0.6, t + 0.02, 0.72, 0.27, 0.2), 0.06, 8);
    melt(limb(ax, v, t, 0.07, 0.44, 0.17, 0.24, -0.22, 0.18, 0.06, 0.08), 0.05, 1);
    const p = ax - 0.45, q = v - 0.35;
    melt(hypot(disc(p, q, 0.32, 0.36), t - 0.17) - 0.08, 0.03, 2);
    carve(egg(p, q, t - 0.28, 0.29, 0.33, 0.27), 0.02, 4);
    add(max(coil(p, q, t - 0.13, 0.29, 1.9, 0.06, x > 0 ? 0.1 : 0.6), disc(p, q, 0.27, 0.31)), 3);
    for (const [a, b, c, d, r] of ALTEREDMID_DRIPS) { melt(limb(x, v, t, a, b, 0.22, c, d, 0.2, r, r), 0.03, 5); add(egg(x - c, v - d, t - 0.2, r * 1.35, r * 1.8, r * 1.4), 6); }
    // Nose: a hole split by a thin bone, flaring at the bottom.
    carve(max(poly(ax, v, [0.0, 0.32, 0.06, 0.24, 0.15, -0.1, 0.12, -0.18, 0.03, -0.08, 0, -0.02]), 0.06 - t), 0.02, 4);
    // Long teeth in a shallow bow.
    const u = every(x, 8, 0.13), i = x - u;
    add(egg(u, v + 0.62 - 0.2 * i * i, t - 0.11, 0.071, 0.2, 0.13), 7);
  }
  return dist();
}, { step: 0.65 });

// --- Dreadkeys: Ashmo -------------------------------------------------------------------------------
// A shy horned beast: a smooth mask with deep round eye holes, a big horn between two stumps, small ears and a shaggy ruff all round.

// Tufts that fan out and lap over each other in uneven rows: 0 in the gaps, up to 1 at the tips.
const ashmoFur = (u, w) => { const o = w + 0.2 * noise(u * 3.6, 1, 1, 8), k = floor(o / 0.3), f = o / 0.3 - k, g = u * (6 - 1.4 * w) + k * 0.37 + 0.5 * noise(u * 2.6, k, 1, 5), i = round(g), h = abs(g - i) * 2, l = 0.55 + 0.45 * noise(i * 3.7, k * 5.1, 2, 5); return max(0, 1 - h * h * (0.4 + 0.8 * f)) * (0.2 + 0.8 * f) * l; };

model('61ae2638', 'Dreadkeys', 'Ashmo', 'body fur horn stump eye pupil socket nose chin ear glint', { horn: 'body', stump: 'horn', socket: 'body', chin: 'body', ear: 'body', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  if (n > 1.2) return n - 0.85;
  add(wedge(x, y, z, 0.86, 0.12, 1.14, 0.3, 0.16), 0);
  // The mask: square on top, round at the chin.
  const m = smin(rect(x, v - 0.5, 0.84, 0.42, 0.1), disc(x, v + 0.12, 0.72, 0.62), 0.2);
  if (dist() < 0.3 && (n < 0.1 || m > -0.1) && z < 0.86) {
    const s = ashmoFur(abs(y) > abs(x) ? x : y + 7, z < 0.05 ? 0.01 : 1.2 - z + 0.12 * abs(x));
    melt(max(dist() - 0.21 * s, z - 0.78 + 0.1 * noise(x * 9, y * 9, 1, 3)), 0.03, 1);
  }
  if (n > -0.2) {
    melt(egg(x, v + 0.1, n - 0.16, 0.74, 0.62, 0.42), 0.06, 0);
    if (n > 0.1 && material() === 0) paint(v + 0.44, 8);
    melt(smax(egg(ax - 0.9, v - 0.06, n - 0.12, 0.13, 0.2, 0.16), -egg(ax - 0.92, v - 0.06, n - 0.28, 0.07, 0.13, 0.1), 0.03), 0.03, 9);
    // Eye holes with a step in them, the eyeballs far back.
    const p = ax - 0.36, q = v + 0.0;
    carve(egg(p, q, n - 0.62, 0.32, 0.33, 0.3), 0.03, 0);
    carve(max(hypot(p, q) - 0.23, 0.18 - n), 0.02, 6);
    add(ball(p, q, n - 0.25, 0.155), 4);
    if (material() === 4) { paint(hypot(p, q) - 0.09, 5); paint(hypot(x - (x > 0 ? 0.36 : -0.36) + 0.05, q - 0.06) - 0.045, 10); }
    // A small pale beak.
    melt(egg(x, v + 0.4, n - 0.57, 0.13, 0.1, 0.12), 0.03, 7);
    carve(egg(x + 0.01, v + 0.47, n - 0.68, 0.08, 0.035, 0.09), 0.02, 6);
    // Horns, each in its own ring of skin.
    melt(hypot(hypot(x, v - 0.6) - 0.22, n - 0.28) - 0.06, 0.05, 0);
    const h = limb(x, v, n, 0, 0.6, 0.36, 0.0, 1.26, 0.72, 0.215, 0.03);
    add(h + (h < 0.05 ? 0.014 * sin(atan2(x, n - 0.5) * 9) : 0), 2);
    melt(hypot(hypot(ax - 0.52, v - 0.7) - 0.13, n - 0.24) - 0.05, 0.04, 0);
    carve(egg(ax - 0.52, v - 0.7, n - 0.32, 0.11, 0.12, 0.1), 0.02, 6);
    add(limb(ax, v, n, 0.52, 0.68, 0.26, 0.55, 1.02, 0.46, 0.1, 0.03), 3);
  }
  return max(dist(), -z);
}, { step: 0.4, defaults: { fur: '#6a6258', eye: '#e8e4dc', pupil: '#121014', glint: '#f4f4f4' } });
