// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models38.js to models47.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, cap, scales, tube,
} from '../../render/sdf.js';
import { every, square, hood, paw, thorns, bowTie } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models45.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, PI } = Math;

// --- Zorbcaps: Templar ---------------------------------------------------------------------------
// A helmet pulled over the top half of a plain key: a cross let into the crown and edged with rope,
// eye slots under a folded brow, a riveted rim that comes to a point at the front, arches on the sides.

const templarCross = [-0.3, 0.32, 0, 0.32, 0.12, 0.24, 0.08, 0.02, 0.28, 0.08, 0.48, 0.14, 0.52, -0.04, 0.45, -0.25, 0.28, -0.24, 0.1, -0.14, 0.22, -0.58, 0, -0.66, -0.3, -0.66];
const templarSlot = [0.19, 0.32, 0.3, 0.45, 0.5, 0.53, 0.5, 0.34, 0.27, 0.24];

model('36d5650e', 'Zorbcaps', 'Templar', 'body helmet cross frame hole', { helmet: 'body', cross: 'body', frame: 'helmet', hole: 'helmet' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0, 0.92), 0);
  const tip = (y + 1.1 - 0.3 * ax) * 0.95, roof = 1.1 + 0.06 * y - 0.1 * x * x;
  let s = smax(max(ax - 1.02 + 0.17 * z, y - 1.0 + 0.16 * z), -tip, 0.12);
  s = smax(smax(s, z - roof, 0.12), 0.56 - z, 0.05);
  add(s, 1);
  if (dist() > 0.3) return dist() - 0.15;
  if (ax > 0.7 && z < 0.98) {
    // Arches down the sides.
    const q = hypot(y + 0.02, (z - 0.12) * 0.95);
    if (z > 0.12) raise(min(abs(q - 0.36), abs(q - 0.58)) - 0.05, 0.035, material(), 0.02);
  }
  if (z > 0.8) {
    // Rim with its row of rivet holes.
    sink(abs(tip - 0.25) - 0.022, 0.05, 1);
    if (tip < 0.2) carve(max(hypot(every(x, 11, 0.145), tip - 0.13) - 0.042, roof - 0.12 - z), 0.02, 4);
    const d = poly(ax, y, templarCross);
    if (y > 0.1) {
      carve(max(poly(ax, y, templarSlot), roof - 0.13 - z), 0.04, 4);
      sink(line(ax, y, 0.68, 0.74, 0.68, 0.1, 0.03), 0.05, 1);
      melt(tube(ax, y, z, [0, 0.4, roof + 0.03, 0.08, 0.2, 0.56, roof + 0.02, 0.07, 0.5, 0.78, roof - 0.02, 0.07]), 0.04, 1);
    }
    carve(max(d, roof - 0.1 - z), 0.02, 2);
    add(hypot(max(abs(d - 0.05) - 0.012, 0), z - roof) - 0.052, 3);
  }
  return dist();
}, { step: 0.7 });

// --- Zorbcaps: Halloweentling --------------------------------------------------------------------
// A dead stump with a mouth in it: a coffin-shaped hole broken through the bark, a set of teeth inside,
// splintered planks over a hollow where the growth rings show, and thorns down both flanks.

const tlingHole = [-0.3, 0.9, 0.36, 0.9, 0.66, 0.54, 0.6, 0.24, 0.36, -0.06, -0.3, -0.06];
const tlingCracks = [-0.62, 1.1, -0.5, 0.86, -0.5, 0.86, -0.22, 0.96, -0.22, 0.96, -0.16, 1.2, -0.5, 0.86, -0.8, 0.78, -0.22, 0.96, 0.1, 0.92, 0.1, 0.92, 0.2, 1.2, 0.1, 0.92, 0.5, 0.9];

model('9674941', 'Zorbcaps', 'Halloweentling', 'body hole tooth root moss', { hole: 'body', root: 'body', moss: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.07, 1.36, 0.32, 0.1), 0);
  if (dist() > 0.4) return dist() - 0.25;
  const out = dist();
  if (n > 0.1 && v < 0) {
    // The hollow at the foot, with rings round its heart.
    const e = hypot(x / 0.78, (v + 1.2) / 0.74) - 1 + 0.03 * sin(x * 17) + 0.03 * sin(x * 31 + 1);
    if (e < 0.4) {
      carve(max(e * 0.62, 0.13 + 0.1 * smooth(-0.6, -1.05, v) - n), 0.03, 3);
      if (material() === 3 && dist() < 0.05) {
        const q = hypot(x, (v + 0.86) * 1.25) + 0.05 * noise(x * 4, v * 4, 1, 3);
        swell(0.028 * sin(q * 36));
      }
      add(limb(ax, v, n, 0.24, -0.86, 0.12, 0.25, -0.84, 0.34, 0.06, 0.015), 3);
    }
  }
  if (material() !== 3 && dist() < 0.07) {
    // Bark: long uneven ridges, wrapped round the corners.
    const u = n > 0.2 && ax < 0.8 ? x : (ax > abs(y) ? y + 3 : x + 7), w = z * 1.3 + (n > 0.2 ? v : 0);
    const g = noise(u * 13 + 1.2 * noise(u * 2, w * 2, 0, 5), w * 0.8, n > 0.2 ? 0 : 3, 4);
    swell(0.06 * (g - 0.5));
  }
  if (n > 0) {
    if (v > 0.6 || z > 1.2) {
      let d = 9;
      for (let i = 0; i < tlingCracks.length; i += 4) d = min(d, line(x, v, tlingCracks[i], tlingCracks[i + 1], tlingCracks[i + 2], tlingCracks[i + 3], 0.02));
      sink(d, 0.07, 0);
      if (material() === 0) paint(max(0.88 - v + 0.1 * sin(x * 9), x - 0.08, -0.52 - x), 4);
    }
    if (v < -0.1 && v > -0.75) sink(min(line(x, v, -0.26, -0.6, -0.2, -0.2, 0.03), line(x, v, 0.16, -0.6, 0.12, -0.26, 0.03), line(x, v, 0.38, -0.55, 0.42, -0.16, 0.024)), 0.12, material());
    const h = poly(ax + 0.02 * sin(v * 15), v + 0.03 * sin(x * 13), tlingHole);
    if (h < 0.2) {
      carve(max(h, 0.2 - n), 0.03, 1);
      carve(max(h + 0.1, 0.08 - n), 0.05, 1);
      add(limb(ax, v, n, 0.092, 0.68, 0.24, 0.088, 0.44, 0.3, 0.09, 0.08), 2);
      add(limb(ax, v, n, 0.24, 0.58, 0.2, 0.33, 0.62, 0.2, 0.07, 0.085), 2);
      add(limb(ax, v, n, 0.26, 0.17, 0.25, 0.3, 0.48, 0.3, 0.125, 0.025), 2);
      add(limb(ax, v, n, 0.085, 0.14, 0.25, 0.085, 0.21, 0.27, 0.085, 0.075), 2);
    }
  }
  // Thorns on the flanks.
  add(min(limb(ax, y, z, 0.84, 0.0, 0.84, 1.0, -0.02, 0.89, 0.09, 0.045), limb(ax, y, z, 0.9, -0.52, 0.5, 1.06, -0.56, 0.54, 0.08, 0.04)), 0);
  return dist();
}, { step: 0.55 });

// --- Booper-Omniclectic: Cocogoat ----------------------------------------------------------------
// A girl with goat horns: a head as big as the key, the fringe falling from one crown under a loose curl,
// long hair that rolls up at the bottom corners, and a bow under the chin.

const cocoFace = [-0.3, 0.7, 0.62, 0.6, 0.66, 0.0, 0.58, -0.28, 0.3, -0.62, 0.1, -0.75, 0, -0.77, -0.3, -0.8];
const COCO_LOCKS = [
  [0.1, 0.8, 0.44, 0.16, 0.52, 0.62, 0.5, 0.17, 0.7, 0.2, 0.46, 0.03], [-0.1, 0.8, 0.44, 0.16, -0.52, 0.6, 0.5, 0.17, -0.7, 0.18, 0.46, 0.03],
  [0.02, 0.8, 0.5, 0.16, 0.3, 0.58, 0.62, 0.17, 0.42, 0.2, 0.62, 0.02], [-0.06, 0.8, 0.5, 0.16, -0.3, 0.56, 0.62, 0.17, -0.34, 0.2, 0.64, 0.02],
  [-0.02, 0.8, 0.52, 0.15, 0.0, 0.5, 0.7, 0.16, 0.06, 0.1, 0.7, 0.02],
];
const cocoSide = [0.3, 0.76, 0.3, 0.17, 0.78, 0.5, 0.24, 0.17, 0.88, -0.08, 0.18, 0.16, 0.86, -0.62, 0.24, 0.17, 0.78, -0.94, 0.3, 0.15, 0.96, -0.98, 0.34, 0.08];
const cocoInner = [0.7, 0.4, 0.38, 0.11, 0.84, -0.04, 0.32, 0.12, 0.72, -0.5, 0.36, 0.15, 0.64, -0.86, 0.36, 0.16, 0.44, -1.0, 0.42, 0.08];
const cocoCurl = [-0.08, 0.26, 1.5, 0.13, -0.08, 0.54, 1.6, 0.13, 0.05, 0.74, 1.6, 0.11, 0.2, 0.72, 1.6, 0.075, 0.27, 0.6, 1.6, 0.03];

model('1aa31962', 'Booper-Omniclectic', 'Cocogoat', 'body skin horn eye iris lash lip collar bow', { horn: 'body', lash: 'horn', collar: 'horn', bow: 'collar' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.8, 0.2, 0, 0.8), 0);
  if (dist() > 0.95) return dist() - 0.8;
  add(max(egg(x, v - 0.16, n + 0.02, 0.94, 0.9, 0.6), -z), 0);
  // Horns: up out of the crown, over, and out to a point beside the head.
  if (v > 0 && hypot(ax - 0.74, v - 0.68, n - 0.1) - 0.56 < dist()) {
    add(tube(ax, v, n, [0.44, 0.86, 0.14, 0.19, 0.7, 0.88, 0.1, 0.21, 0.92, 0.68, 0.08, 0.18, 1.0, 0.46, 0.14, 0.11, 1.1, 0.34, 0.22, 0.04]), 2);
  }
  if (n > -0.3) {
    if (hypot(ax - 0.74, max(abs(v + 0.1) - 0.5, 0), n - 0.3) - 0.62 < dist()) melt(min(tube(ax, v, n, cocoSide), tube(ax, v, n, cocoInner)), 0.03, 0);
    // Comb the hair.
    if (dist() < 0.05 && material() === 0 && v < 0.4) swell(0.022 * sin(ax * 24 + 4 * sin(v * 2.6) + 2 * v));
  }
  if (n > 0) {
    // Neck, collar and bow.
    if (v < -0.5) {
      add(egg(x, v + 0.84, n - 0.2, 0.4, 0.2, 0.24), 1);
      add(limb(ax, v, n, 0, -0.86, 0.46, 0.4, -0.78, 0.34, 0.075, 0.08), 7);
      add(smax(poly(ax, v, [0, -0.92, 0.1, -0.92, 0.3, -1.04, 0.28, -1.13, 0, -1.13]) - 0.02, abs(n - 0.42) - 0.12, 0.08), 8);
      add(egg(x, v + 0.9, n - 0.54, 0.09, 0.1, 0.09), 8);
    }
    // The face is a shield, flat across the eyes and pointed at the chin.
    const f = hypot(x, v) > 1.0 ? 1 : poly(ax, v, cocoFace);
    if (f < 0.3) {
      add(smax(f, n - 0.62 + 0.24 * x * x + 0.1 * v * v, 0.2), 1);
      melt(egg(x, v + 0.22, n - 0.6, 0.05, 0.08, 0.07), 0.05, 1);
      const p = ax - 0.37, q = v + 0.02 - 0.12 * p;
      carve(egg(p, q, n - 0.66, 0.22, 0.17, 0.12), 0.03, 1);
      add(egg(p, q, n - 0.48, 0.22, 0.175, 0.12), 3);
      if (material() === 3) { paint(disc(p + 0.02, q, 0.12, 0.145), 4); paint(disc(p + 0.02, q, 0.045, 0.06), 5); }
      add(tube(ax, v, n, [0.15, 0.06, 0.6, 0.03, 0.26, 0.17, 0.59, 0.045, 0.45, 0.19, 0.55, 0.05, 0.62, 0.06, 0.48, 0.045, 0.7, 0.13, 0.44, 0.02]), 5);
      add(egg(ax - 0.045, v + 0.44, n - 0.58, 0.085, 0.045, 0.05), 6);
      add(egg(x, v + 0.52, n - 0.56, 0.085, 0.045, 0.05), 6);
    }
    if (v > 0) for (const l of COCO_LOCKS) if (hypot(x - l[4], v - l[5], n - l[6]) - 0.62 < dist()) add(tube(x, v, n, l), 0);
  }
  if (v > 0.5 && hypot(x - 0.06, y - 0.6, z - 1.6) - 0.5 < dist()) add(tube(x, y, z, cocoCurl), 0);
  return dist();
}, { step: 0.62, defaults: { eye: '#f6f4f2' } });

// --- Booper-Omniclectic: Grove -------------------------------------------------------------------
// A forest floor laid out flat on the key: a torn fern in one corner, an exclamation mark made of a box and
// a ring, a mushroom that hides half the box, pebbles, and flowers round the edge.

const groveFern = [-0.86, 0.86, -0.62, 0.9, 0.1, 0.94, 0.12, 0.6, -0.1, 0.4, -0.22, 0.26, -0.2, 0.0, -0.3, -0.3, -0.62, -0.36, -0.88, -0.26, -0.8, 0.1, -0.9, 0.4];
const groveCap = [0.07, 0.0, 0.1, 0.14, 0.28, 0.24, 0.35, 0.46, 0.46, 0.62, 0.6, 0.65, 0.74, 0.54, 0.84, 0.28, 0.92, 0.06, 0.8, -0.02, 0.52, 0.07, 0.26, -0.02];
const groveStem = [0.42, 0.14, 0.62, 0.14, 0.62, -0.2, 0.74, -0.5, 0.66, -0.68, 0.4, -0.68, 0.34, -0.5, 0.44, -0.2];
const GROVE_FLOWERS = [[0.84, 0.66, 0.1, 0.17], [0.84, -0.3, 0.1, 0.17], [0.42, -0.76, 0.18, 0.11]];

model('d1f9f518', 'Booper-Omniclectic', 'Grove', 'body leaf rib frame shroom spot stem rock flower heart', {
  leaf: 'body', rib: 'leaf', frame: 'body', shroom: 'body', spot: 'shroom', stem: 'shroom', rock: 'body', flower: 'body', heart: 'flower',
}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.88, 0.1, -0.02, 0.82), 0);
  if (z < 0.52 || dist() > 0.4) return z < 0.52 ? dist() * 0.9 : dist() - 0.28;
  const base = dist();
  // The fern: one sheet, split from the edge inwards towards the stalk.
  const f = smin(poly(x, y, groveFern), disc(x + 0.5, y - 0.9, 0.36, 0.1), 0.05);
  if (f < 0.3) {
    const p = x + 0.86, q = y - 0.3, r = hypot(p, q), a = atan2(q, p), k = a - 0.36 * round(a / 0.36);
    let d = max(f, 0.13 - hypot(x + 0.46, y - 0.92));
    const slit = max(abs(r * sin(k + 0.12 * sin(r * 5))) - 0.022, 0.26 - r);
    add(smax(d, base - 0.15 - 0.03 * cos(k * 17) + 0.09 * smooth(0.03, -0.01, slit), 0.04), 1);
    add(smax(min(line(x, y, -0.84, 0.72, -0.82, 0.32, 0.035), line(x, y, -0.82, 0.32, -0.3, 0.34, 0.035), line(x, y, -0.82, 0.32, -0.42, -0.2, 0.035)), base - 0.19, 0.03), 2);
  }
  // Leaves tucked under the flowers and over the back edge.
  add(smax(min(disc(x - 0.8, y - 0.44, 0.13, 0.2), disc(x - 0.8, y + 0.62, 0.14, 0.18), disc(x - 0.14, y + 0.78, 0.2, 0.08), disc(x - 0.4, y - 0.92, 0.22, 0.08)), base - 0.07, 0.04), 1);
  // Pebbles.
  add(egg(x + 0.46, y + 0.56, z - 0.84, 0.29, 0.25, 0.2), 7);
  add(egg(x + 0.78, y + 0.6, z - 0.8, 0.19, 0.25, 0.18), 7);
  add(egg(x + 0.2, y + 0.8, z - 0.8, 0.32, 0.1, 0.13), 7);
  // The exclamation mark.
  const u = x - 0.08 - 0.05 * (y - 0.2);
  add(smax(abs(rect(u, y - 0.2, 0.22 + 0.03 * y, 0.39, 0.02)) - 0.05, base - 0.17, 0.03), 3);
  add(smax(abs(hypot(x - 0.06, y + 0.46) - 0.1) - 0.055, base - 0.15, 0.03), 3);
  // The mushroom.
  const s = poly(x, y, groveStem);
  add(smax(s - 0.02, base - 0.15 - 0.02 * sin(x * 60 + 5 * y), 0.08), 6);
  const c = poly(x, y, groveCap);
  add(smax(c - 0.03, base - 0.17 - 0.12 * smooth(0.0, 0.17, -c), 0.05), 4);
  if (material() === 4) paint(min(disc(x - 0.5, y - 0.4, 0.085, 0.095), disc(x - 0.72, y - 0.28, 0.06, 0.07), disc(x - 0.32, y - 0.14, 0.06, 0.045), disc(x - 0.63, y - 0.57, 0.05, 0.04)), 5);
  for (const [a, b, w, h] of GROVE_FLOWERS) {
    const d = disc(x - a, y - b, w, h);
    if (d < 0.2) { add(smax(d + 0.02 * sin(atan2(y - b, x - a) * 5), base - 0.15, 0.05), 8); if (material() === 8) paint(d + 0.075, 9); }
  }
  return dist();
}, { step: 0.62 });

// --- BrewCaps: Silence ---------------------------------------------------------------------------
// A plain key, clear at the top, with a tiny skull and a hand cast just under the surface: the hand comes up to hush.

model('f34832c2', 'BrewCaps', 'Silence', 'body glass top skull socket hand', { glass: 'body', top: 'body', hand: 'skull' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.06, 1.08 + 0.06 * y), 0);
  if (z > 0.72) paint(-1, 1);
  if (z > 0.9) {
    paint(rect(x, y - 0.04, 0.61, 0.62, 0.08), 2);
    const p = x + 0.13, q = y - 0.14, ap = abs(p);
    if (hypot(p, q) < 0.7) {
      const s = smin(disc(p, q - 0.08, 0.27, 0.25), rect(p, q + 0.2, 0.175, 0.15, 0.06), 0.05);
      raise(s, 0.03, 3, 0.02);
      if (material() === 3) paint(min(disc(ap - 0.11, q - 0.01, 0.078, 0.075), poly(ap, q, [0, -0.06, 0.045, -0.13, 0, -0.12]), max(abs(q + 0.245 - 3 * p * p) - 0.017, ap - 0.15), max(abs(ap - 0.05) - 0.013, abs(q + 0.27) - 0.05)), 4);
      const a = x - 0.32, b = y + 0.12, i = every(a - 0.01, 4, 0.075);
      raise(min(disc(a, b + 0.04, 0.14, 0.1), max(abs(i) - 0.028, abs(b - 0.09) - 0.08 + 1.5 * abs(a - i) * 0.12), line(a, b, -0.12, -0.02, -0.17, 0.08, 0.03)), 0.03, 5, 0.02);
      if (material() === 5) paint(max(abs(abs(i) - 0.037) - 0.011, abs(b - 0.02) - 0.07), 4);
    }
  }
  return dist();
}, { step: 0.8, defaults: { socket: '#17151a' } });

// --- BrewCaps: Hobbit Holes ----------------------------------------------------------------------
// A turfed hill with a hollow in its front: a round plank door and a window at the back of it, a small
// lawn, and a cobbled path that widens as it comes to the edge.

const hobbitPath = [0.14, 0.1, 0.18, -0.4, 0.3, -1.0, -0.24, -1.0, -0.22, -0.4, -0.16, 0.1];

model('cdfe853a', 'BrewCaps', 'Hobbit Holes', 'body base wall door lawn path stone edge', { base: 'body', wall: 'body', door: 'wall', lawn: 'base', path: 'lawn', stone: 'body', edge: 'lawn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.2, 1.16, 0.48, 0.26), hypot(x * 0.88, max(y, 0) * 0.84, max(z - 0.3, 0) * 0.66) - 1.0, 0.2), 0);
  if (dist() > 0.4) return dist() - 0.25;
  // The hollow: a wall leaning back, a floor sloping down to the front.
  const floor_ = z - 0.42 - 0.08 * (y + 0.8), mouth = v > -0.2 ? disc(ax, v + 0.2, 0.74, 0.56) : ax - 0.74 + 0.08 * (v + 0.2);
  const cave = max(mouth, -floor_, 0.0 - n, -0.95 - y);
  carve(cave, 0.05, 2);
  if (dist() < 0.06) {
    if (material() === 2 && floor_ < 0.045) paint(-1, 4);
    if (material() === 0) { paint(z - 0.5 - 0.06 * sin(x * 9 + y * 7), 1); }
    if (material() < 2) swell(0.07 * (noise(x * 13, y * 13, z * 13, 5) - 0.5));
    else if (material() === 4) swell(0.03 * (noise(x * 15, y * 15, 1, 6) - 0.5));
    else swell(0.018 * sin(v * 48));
  }
  if (cave < 0.1 && n > -0.2) {
    // Door and window.
    const d = hypot(x + 0.02, v - 0.08) - 0.2;
    if (v > -0.25) {
      add(smax(d, n - 0.17 - 0.022 * sin(x * 48), 0.04), 3);
      add(hypot(d - 0.02, n - 0.12) - 0.045, 2);
      add(hypot(hypot(x - 0.42, v + 0.02) - 0.1, n - 0.06) - 0.04, 3);
      add(egg(x - 0.42, v + 0.02, n - 0.02, 0.08, 0.08, 0.05), 3);
    }
    // The path.
    const p = poly(x, y, hobbitPath);
    if (floor_ < 0.2 && p < 0.1) {
      if (material() === 4) paint(p, 5);
      add(hypot(max(abs(p - 0.03) - 0.01, 0), floor_) - 0.03, 7);
      const r = round((y + 0.5) / 0.16), o = (r & 1) * 0.5, k = 0.185, i = round(x / k + o);
      if (abs((i - o) * k + 0.01) < 0.13 - 0.12 * (r * 0.16 - 0.5) && r < 4) add(egg(x - (i - o) * k + 0.015 * sin(r * 5 + i), y + 0.5 - r * 0.16, floor_, 0.085, 0.074, 0.065), 6);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Deathcaps: Death Trip -----------------------------------------------------------------------
// A skull gone to compost: mushrooms push out of one socket, over the jaw and up the side, while a small
// eye stares from the other and a third one opens on the forehead.

const DEATHTRIP_CAPS = [[-0.82, -0.48, 0.2, 0.19], [-0.54, -0.78, 0.42, 0.18], [-0.2, -0.88, 0.5, 0.16], [0.08, -0.98, 0.46, 0.16], [0.34, -0.86, 0.46, 0.17], [0.62, -0.96, 0.3, 0.17], [0.76, -0.56, 0.26, 0.18], [-0.82, -0.94, 0.2, 0.15]];
const deathtripNose = [-0.1, 0.36, 0,  0.36, 0.07, 0.3, 0.19, -0.02, 0.1, -0.08, 0, 0.0];

model('c58dfe12', 'Deathcaps', 'Death Trip', 'body socket tooth eye shroom stem lid', { socket: 'body', tooth: 'body', eye: 'tooth', shroom: 'body', stem: 'shroom', lid: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.14, 0, 0.9), 0);
  if (n > 0.05 && v < -0.45) carve(max(rect(x, v + 1.0, 1.2, 0.52), 0.16 - n), 0.04, 5);
  // The cranium keeps the square of the key at the back.
  add(max(smax(smax(egg(x, v - 0.28, n + 0.06, 1.0, 0.95, 0.62), box(x, y - 0.1, z - 0.7, 0.94, 0.9, 0.95, 0.3), 0.2), max(-0.24 - v, -0.2 - n), 0.12), -z), 0);
  if (dist() > 0.5) return dist() - 0.35;
  if (n > -0.1) {
    melt(egg(ax - 0.7, v + 0.02, n - 0.22, 0.27, 0.2, 0.28), 0.1, 0);
    if (v < 0.4) melt(egg(x, v + 0.24, n - 0.24, 0.6, 0.4, 0.42), 0.12, 0);
    melt(tube(ax, v, n, [0.12, 0.56, 0.58, 0.08, 0.45, 0.72, 0.52, 0.1, 0.8, 0.5, 0.3, 0.09]), 0.08, 0);
    carve(egg(ax - 0.49, v - 0.36, n - 0.62, 0.27, 0.24, 0.36), 0.05, 1);
    // Nose: a deep hole in a raised frame.
    melt(tube(ax, v, n, [0.05, 0.46, 0.58, 0.07, 0.13, 0.2, 0.6, 0.06, 0.24, -0.04, 0.58, 0.06]), 0.04, 0);
    carve(max(poly(ax, v, deathtripNose) - 0.015, 0.36 - n), 0.03, 1);
    if (v < 0) {
      // Roots, then the crowns.
      const k = every(x, 9, 0.128), a = 0.66 - 0.34 * x * x, b = v + 0.5 - 0.16 * x * x;
      if (ax < 0.62) {
        melt(limb(k, v, n, 0, -0.16 + 0.16 * x * x, a - 0.05, 0, -0.44 + 0.16 * x * x, a - 0.03, 0.035, 0.055), 0.02, 0);
        add(egg(k, b + 0.08, n - a + 0.02, 0.066, 0.17, 0.1), 2);
      }
    }
    // Third eye among its folds.
    if (v > 0.6) {
      const e = disc(x, v - 0.9, 0.19, 0.09);
      melt(hypot(e - 0.03, n - 0.47) - 0.05, 0.02, 6);
      melt(hypot(e - 0.15, n - 0.4) - 0.045, 0.03, 6);
      carve(max(e, 0.42 - n), 0.02, 1);
      add(egg(x, v - 0.9, n - 0.42, 0.1, 0.085, 0.09), 3);
    }
    add(ball(x - 0.48, v - 0.36, n - 0.42, 0.11), 3);
    // Mushrooms in the other socket.
    if (x < 0) {
      add(min(tube(x, v, n, [-0.58, 0.16, 0.42, 0.07, -0.6, 0.66, 0.58, 0.06]), tube(x, v, n, [-0.4, 0.16, 0.44, 0.06, -0.4, 0.46, 0.6, 0.05])), 5);
      add(smax(egg(x + 0.6, v - 0.7, n - 0.58, 0.22, 0.22, 0.2), 0.66 - v, 0.05), 4);
      add(smax(egg(x + 0.38, v - 0.44, n - 0.62, 0.17, 0.18, 0.16), 0.4 - v, 0.05), 4);
    }
  }
  // Mushrooms over the jaw and on the side.
  if (v < -0.2 && n > -0.2) for (const [a, b, c, r] of DEATHTRIP_CAPS) {
    const p = x - a, q = v - b, s = n - c;
    const h = hypot(p, q, s);
    if (h > 0.5) { if (h - 0.35 < dist()) add(h - 0.35, 4); continue; }
    add(limb(p, q, s, 0, 0, -0.02, 0.03 * sin(a * 9), max(-0.24, -1.12 - b), -0.05, 0.06, 0.055), 5);
    add(smax(egg(p, q + 0.03, s, r, r * 1.25, r), -q - 0.04, 0.05), 4);
  }
  if (x > 0.5) {
    add(tube(x, y, z, [0.98, -0.1, 0.3, 0.06, 1.02, -0.16, 0.5, 0.06, 0.96, -0.06, 0.74, 0.05]), 5);
    add(smax(egg(x - 0.97, y + 0.04, z - 0.74, 0.12, 0.18, 0.18), 0.7 - z, 0.05), 4);
  }
  return dist();
}, { step: 0.55 });

// --- Deathcaps: Acid Blank -----------------------------------------------------------------------
// A plain key with soft edges, clear at the top, and scraps of printed paper sunk under the surface.

model('aa7f5c7', 'Deathcaps', 'Acid Blank', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.1, 0.05, 1.14 + 0.04 * y), 0);
  paint(max(rect(x, y - 0.04, 0.66, 0.66, 0.16), 0.96 - z), 1);
  return dist();
}, { step: 0.8 });

// --- DRiiiP Keys: Bleblublubleu ------------------------------------------------------------------
// A smooth block with three eyes that all look somewhere else and a wide mouth of small square teeth.

const blebluPatch = [0.52, 0.5, 0.6, 0.92, 0.88, 0.72, 0.9, 0.36, 0.7, 0.36];

model('3c5117ba', 'DRiiiP Keys', 'Bleblublubleu', 'body mouth tooth eye pupil patch', { mouth: 'body', patch: 'body', tooth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.1, 0.3, 0.2), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (n > 0) {
    // Corners of the brow stand up; the lips swell round the mouth.
    melt(egg(ax - 0.7, v - 0.78, n - 0.18, 0.2, 0.22, 0.2), 0.12, 0);
    const e = rect(x, v + 0.32 - 0.08 * x * x, 0.81, 0.255, 0.2);
    melt(hypot(max(e - 0.02, 0), n - 0.28) - 0.17, 0.1, 0);
    if (v > 0.2) {
      if (dist() < 0.15) {
        const d = min(poly(ax, v, blebluPatch), rect(x + 0.02, v - 0.86, 0.13, 0.1, 0.03));
        sink(d, 0.05 + 0.015 * sin((ax * 0.5 + v) * 70), 5);
      }
      add(ball(x + 0.66, v - 0.42, n - 0.36, 0.18), 3);
      add(ball(x + 0.02, v - 0.66, n - 0.36, 0.18), 3);
      add(ball(x - 0.64, v - 0.42, n - 0.36, 0.18), 3);
      if (material() === 3) paint(max(min(hypot(x + 0.62, v - 0.41), hypot(x + 0.0, v - 0.65), hypot(x - 0.6, v - 0.4)) - 0.075, 0.4 - n), 4);
    } else if (e < 0.25) {
      carve(max(e, 0.04 - n), 0.05, 1);
      const q = v + 0.36 - 0.08 * x * x, a = every(x, 6, 0.215);
      add(box(a, q - 0.14, n - 0.2 + 0.1 * x * x, 0.098, 0.145, 0.12, 0.03), 2);
      add(box(a, q + 0.1, n - 0.2 + 0.1 * x * x, 0.098, 0.085, 0.12, 0.03), 2);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f2ee', pupil: '#17151a', tooth: '#f2f0ea' } });

// --- DRiiiP Keys: Lil'Caster ---------------------------------------------------------------------
// The caster at work: a scowl over a respirator with a valve in the middle and a filter either side, its
// strap running back round a pitted hood, a hose along the bottom edge and a clamp at the corner.

const casterFilter = [0.18, -0.2, 0.66, -0.02, 0.56, -0.54];
const casterMask = [-0.3, 0.3, 0, 0.3, 0.13, 0.26, 0.3, 0.06, 0.52, 0.02, 0.6, -0.2, 0.42, -0.5, 0, -0.56, -0.3, -0.56];

model('14711f51', 'DRiiiP Keys', 'Lil’Caster', 'body mask strap buckle eye pupil valve filter hose cuff clamp', { mask: 'body', strap: 'mask', buckle: 'valve', filter: 'valve', hose: 'mask', cuff: 'buckle', clamp: 'valve', valve: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 1.2, 0.3, 0.18), 0);
  if (dist() > 0.5) return dist() - 0.32;
  // Pits all over, except on the face.
  if (dist() < 0.06 && !(n > 0.2 && v > -0.5 && v < 0.75)) swell(-0.05 * smooth(0.5, 0.68, noise(x * 9, y * 9, z * 9, 4)));
  // Strap round the sides.
  if (ax > 0.6) {
    const b = dist(), w = abs(z - 0.62 - 0.1 * y) - 0.1;
    add(smax(max(w, y - 0.96), b - 0.07, 0.04), 2);
    if (material() === 2) paint(abs(y + 0.44) - 0.09, 3);
  }
  if (n > 0) {
    if (v > 0) {
      // Forehead rolls down over the eyes and pinches between them.
      melt(egg(x, v - 0.7, n - 0.2, 0.8, 0.24, 0.24), 0.1, 0);
      carve(egg(ax - 0.37, v - 0.34, n - 0.44, 0.27, 0.19, 0.12), 0.05, 0);
      add(egg(ax - 0.38, v - 0.34, n - 0.38, 0.22, 0.2, 0.17), 4);
      if (material() === 4) paint(max(disc(ax - 0.33, v - 0.32, 0.08, 0.09), 0.38 - n), 5);
      melt(tube(ax, v, n, [0.03, 0.4, 0.49, 0.08, 0.3, 0.53, 0.5, 0.085, 0.66, 0.57, 0.36, 0.085]), 0.09, 0);
    }
    // The mask.
    const m = poly(ax, v, casterMask);
    add(smax(m, n - 0.54 + 0.2 * x * x, 0.16), 1);
    add(tube(ax, v, n, [0.3, -0.02, 0.4, 0.12, 0.66, 0.0, 0.32, 0.12, 0.92, 0.08, 0.16, 0.11]), 2);
    const f = poly(ax, v, casterFilter);
    add(smax(f - 0.02, abs(n - 0.46) - 0.16, 0.03), 7);
    if (material() === 7) sink(f + 0.06, 0.035, 7);
    add(smax(hypot(x, v + 0.24) - 0.15, n - 0.72, 0.05), 6);
    if (v < -0.6) {
      // Hose with its couplings, and the clamp.
      const h = tube(x, v, n, [-0.96, -0.5, 0.1, 0.09, -0.88, -0.84, 0.28, 0.1, -0.7, -0.96, 0.32, 0.1, -0.3, -0.95, 0.36, 0.085, 0.1, -0.95, 0.36, 0.07]);
      add(h - (abs(x + 0.4) < 0.07 || abs(x + 0.06) < 0.05 ? 0.02 : 0), abs(x + 0.4) < 0.07 || abs(x + 0.06) < 0.05 || v > -0.78 ? 9 : 8);
      const a = atan2(v + 0.88, x - 0.52);
      add(hypot(max(hypot(x - 0.52, v + 0.88) - 0.14, 0) + max(0.1 - hypot(x - 0.52, v + 0.88), 0), n - 0.38) - 0.065, a > -0.9 && a < 0.3 ? 9 : 10);
    }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#f4f2ee', pupil: '#17151a' } });

// --- Stupid Fruit: Not Slank ---------------------------------------------------------------------------
// A plain key with a doodle scratched into its top: a long-snouted worm with goggle eyes that bends down on the right,
// ribbed on the inside of the bend.

const slankHead = (x, y) => smin(disc(x + 0.24, y - 0.2, 0.25, 0.22), disc(x - 0.08, y - 0.17, 0.36, 0.17), 0.1);
const slankBack = [0.08, 0.04, 0.3, 0.1, 0.42, 0.24, 0.38, -0.08, 0.32, -0.6, 0.12, -0.6];
const slankRib = [-0.08, 0.0, 0.14, 0.02, 0.12, -0.56, -0.1, -0.52];
const slankEye = (x, y) => disc((x + 0.06) * 0.97 - (y - 0.45) * 0.24, (y - 0.45) * 0.97 + (x + 0.06) * 0.24, 0.125, 0.175);

model('fa785865', 'Stupid Fruit', 'Not Slank', 'body line head neck rib back eye pupil', { head: 'body', neck: 'head', rib: 'head', back: 'neck', eye: 'head', pupil: 'line' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.69, 0.07, 0.05, 1.08), 0);
  if (z > 0.8) {
    y += 0.05;
    const h = slankHead(x, y), b = poly(x, y, slankBack) - 0.02, r = poly(x, y, slankRib) - 0.01, e = slankEye(x, y), f = disc(x + 0.29, y - 0.47, 0.1, 0.13);
    const all = min(h, b, r, e, f);
    if (all < 0.08) {
      sink(all - 0.03, 0.04, 1, 0.02);
      if (r < 0) raise(max(r + 0.005, abs(every(y + 0.3, 5, 0.105)) - 0.036), 0.03, 4, 0.02);
      raise(b, 0.045, 5, 0.03);
      raise(h, 0.05, x > 0.12 - 0.5 * (y - 0.17) ? 3 : 2, 0.03);
      raise(f, 0.055, 6, 0.03);
      raise(e, 0.075, 6, 0.03);
      if (material() === 6) paint(min(disc(x + 0.05, y - 0.42, 0.05, 0.085), disc(x + 0.3, y - 0.46, 0.042, 0.06)), 7);
      sink(min(line(x, y, -0.4, 0.13, -0.25, 0.07, 0.018), line(x, y, -0.25, 0.07, -0.14, 0.12, 0.018)), 0.03, 1, 0.01);
    }
    sink(min(line(x, y, -0.52, 0.55, -0.46, 0.63, 0.022), line(x, y, 0.16, 0.62, 0.22, 0.52, 0.022)), 0.04, 1, 0.01);
  }
  return dist();
}, { step: 0.7 });

// --- Stupid Fruit: Grimacing 😬 v1 -----------------------------------------------------------------------------
// The first grimace: a square block with one enormous pair of lips across it, seven round teeth, and the eyes and nose
// crowded against the top edge. Below the lips there is nothing but chin.

const GRIMACE1_TEETH = [[-0.7, -0.17, 0.115], [-0.48, -0.12, 0.13], [-0.215, -0.09, 0.145], [0.05, -0.06, 0.14], [0.33, -0.08, 0.155], [0.59, -0.13, 0.13], [0.77, -0.17, 0.11]];
const GRIMACE1_LIP = [0, 0.27, 0.39, 0.19, -0.45, 0.22, 0.34, 0.19, -0.84, 0.07, 0.17, 0.17, -0.99, -0.15, 0.07, 0.165, -0.84, -0.38, 0.15, 0.17, -0.42, -0.42, 0.32, 0.17, 0, -0.38, 0.37, 0.165, 0.42, -0.43, 0.32, 0.17, 0.86, -0.41, 0.14, 0.17, 1.0, -0.17, 0.06, 0.165, 0.86, 0.05, 0.17, 0.17, 0.45, 0.22, 0.34, 0.19, 0, 0.27, 0.39, 0.19];

model('a3257161', 'Stupid Fruit', 'Grimacing 😬 v1', 'body lip tooth eye mouth nose', { lip: 'body', eye: 'tooth', mouth: 'lip', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.36, 0.2, 0.16), 0);
  if (dist() > 0.8) return dist() - 0.45;
  if (n > -0.2) {
    // Eyes in puffy sockets, a pointed nose between them.
    if (v > 0.2) {
      melt(hypot(hypot(ax - 0.42, v - 0.72) - 0.22, n - 0.2) - 0.07, 0.08, 0);
      melt(limb(x, v, n, 0, 0.98, 0.14, 0, 0.62, 0.3, 0.07, 0.12), 0.08, 5);
      melt(egg(x, v - 0.6, n - 0.38, 0.16, 0.12, 0.17), 0.05, 5);
      melt(ball(ax - 0.16, v - 0.57, n - 0.31, 0.1), 0.04, 5);
      carve(ball(ax - 0.09, v - 0.52, n - 0.47, 0.045), 0.02, 4);
      add(ball(ax - 0.42, v - 0.72, n - 0.15, 0.195), 3);
    }
    if (v < 0.6) {
      add(egg(x, v + 0.08, n - 0.06, 0.94, 0.36, 0.26), 4);
      melt(tube(x, v, n, GRIMACE1_LIP), 0.05, 1);
      if (abs(v + 0.1) < 0.3) for (const [a, b, r] of GRIMACE1_TEETH) add(egg(x - a, v - b, n - 0.4 + 0.42 * a * a, r, r * 1.08, r), 2);
    }
  }
  return dist();
}, { step: 0.7, defaults: { tooth: '#f4f2ee' } });

// --- Zy.cap: Sala Naja ------------------------------------------------------------------------------------
// A fat little lizard sitting down inside the hide of a bigger one: horned hood with its own eyes, wide mouth, rolled ears,
// both hands on a scaly belly, soles of the feet turned to the front.

const salaRim = [0, 0.42, 0.62, 0.1, 0.3, 0.39, 0.6, 0.1, 0.6, 0.27, 0.46, 0.1, 0.82, 0.02, 0.26, 0.1, 0.93, -0.28, 0.06, 0.09];
const salaSpines = [[0.62, 0.66, 0.6, 0.78, 0.085], [0.82, 0.58, 0.87, 0.74, 0.085], [1.0, 0.42, 1.09, 0.54, 0.075]];
const salaScales = [[0.74, 0.26, 0.4, 0.92, 0.1, 0.5], [0.9, 0.28, 0.2, 1.1, 0.12, 0.26], [0.94, 0.0, 0.1, 1.1, -0.18, 0.12], [0.94, 0.5, 0.12, 1.12, 0.42, 0.14], [0.8, 0.5, 0.4, 0.98, 0.38, 0.5], [0.95, 0.2, -0.12, 1.13, 0.04, -0.12]];

model('6c57c1e4', 'Zy.cap', 'Sala Naja', 'body horn ring spine eye pupil iris face muzzle belly claw foot wing arm', {
  ring: 'horn', spine: 'horn', iris: 'eye', muzzle: 'face', belly: 'face', claw: 'horn', foot: 'face', wing: 'body', arm: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.05, 0.12, 0.2), 0);
  if (dist() > 0.75) return dist() - 0.55;
  // The hide: a dome over the back that hangs down on both sides, knobbly all over.
  melt(egg(x, v - 0.58, n - 0.16, 0.84, 0.5, 0.52), 0.14, 0);
  if (n > -0.3 && v < 0.75) melt(tube(ax, v, n, salaRim), 0.1, 0);
  if (dist() < 0.05 && v > -0.3) swell(0.06 * noise(x * 7, v * 7, n * 7, 5) - 0.012);
  if (ax > 0.55 && v > -0.45 && v < 0.75) for (const [a, b, c, d, e, f] of salaScales) melt(limb(ax, v, n, a, b, c, d, e, f, 0.12, 0.02), 0.03, 0);
  // Horns, each in a collar.
  if (v > 0.3 && ax > 0.4) {
    add(limb(ax, v, n, 0.72, 0.72, 0.34, 0.8, 0.78, 0.4, 0.17, 0.155), 2);
    add(tube(ax, v, n, [0.8, 0.78, 0.4, 0.12, 0.93, 0.88, 0.46, 0.095, 0.99, 1.04, 0.48, 0.03]), 1);
  }
  // Bat wings folded on the flanks.
  if (ax > 0.7 && z < 0.8) raise(max(poly(y, z, [0.75, 0.1, 0.5, 0.62, -0.1, 0.5, -0.45, 0.06]), -z) + 0.03 * abs(sin(atan2(z - 0.7, y - 0.4) * 5)), 0.07, 12, 0.04);
  if (n < 0) return dist();
  if (v > 0.35) {
    for (const [a, b, c, d, r] of salaSpines) add(limb(x, v, n, 0, a, b, 0, c, d, r, 0.02), 3);
    // The hide's eyes.
    melt(hypot(hypot(ax - 0.37, v - 0.63) - 0.17, n - 0.56) - 0.055, 0.04, 0);
    add(egg(ax - 0.37, v - 0.63, n - 0.54, 0.165, 0.165, 0.13), 4);
    if (material() === 4) paint(disc(ax - 0.35, v - 0.62, 0.075, 0.1), 5);
  }
  if (v < 0.05) {
    // Belly.
    add(egg(x, v + 0.6, n - 0.12, 0.56, 0.4, 0.42), 9);
    if (material() === 9 && dist() < 0.04) { const q = v + 0.56, i = floor(q / 0.15), p = (x + (i & 1) * 0.095) / 0.19; swell(-0.02 * smooth(0.34, 0.5, max(abs(p - round(p)), abs(q / 0.15 - i - 0.5)))); }
  }
  if (v < 0.65 && v > -0.55) {
    // Face, and a mouth as wide as it is.
    add(egg(x, v - 0.12, n - 0.4, 0.56, 0.3, 0.28), 7);
    add(egg(ax - 0.68, v - 0.03, n - 0.4, 0.2, 0.16, 0.13), 7);
    carve(egg(ax - 0.71, v - 0.01, n - 0.54, 0.12, 0.085, 0.1), 0.04, 7);
    melt(egg(x, v + 0.09, n - 0.52, 0.56, 0.13, 0.22), 0.05, 8);
    melt(egg(x, v + 0.23, n - 0.45, 0.46, 0.09, 0.19), 0.02, 7);
    carve(tube(ax, v, n, [0, -0.175, 0.74, 0.024, 0.3, -0.16, 0.68, 0.026, 0.55, -0.03, 0.5, 0.024]), 0.03, 7);
    add(egg(ax - 0.27, v - 0.17, n - 0.62, 0.14, 0.135, 0.1), 6);
    if (material() === 6) paint(disc(ax - 0.25, v - 0.17, 0.065, 0.08), 5);
  }
  if (v < 0.05) {
    // Arms and claws, then the soles of the feet.
    if (v > -0.85) add(tube(ax, v, n, [0.84, -0.22, 0.2, 0.16, 0.76, -0.44, 0.42, 0.15, 0.6, -0.44, 0.5, 0.12]), 13);
    if (v > -0.85) for (const c of [-0.36, -0.45, -0.54]) add(limb(ax, v, n, 0.54, c, 0.56, 0.36, c - 0.05, 0.54, 0.055, 0.025), 10);
  }
  if (v < -0.25) {
    melt(egg(ax - 0.8, v + 0.72, n - 0.14, 0.24, 0.24, 0.24), 0.06, 13);
    add(egg(ax - 0.67, v + 0.86, n - 0.36, 0.2, 0.23, 0.15), 11);
    for (const [a, b] of [[0.52, -0.69], [0.67, -0.63], [0.82, -0.68]]) { melt(ball(ax - a, v - b, n - 0.4, 0.085), 0.03, 11); add(limb(ax, v, n, a, b + 0.03, 0.42, a, b + 0.11, 0.44, 0.05, 0.02), 10); }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4c424', pupil: '#1c1420' } });

// --- Zy.cap: Pikama -----------------------------------------------------------------------------------------
// A little figure in a cat-eared hood, looking out of a big glossy window with both paws up. The short cape under its chin hangs
// in folds over a wide skirt.

const pikamaWindow = (x, v) => rect(x * (1 + 0.1 * v), v - 0.24 + 0.04 * cos(4.4 * x), 0.66, 0.4, 0.34);

const pikamaHood = (ears) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.26, 1.24, 0.28, 0.24), 0);
  if (dist() > 0.8) return dist() - 0.45;
  if (ears && v > 0.4) {
    const p = (ax - 0.66) * 0.93 - (v - 0.81) * 0.37, q = (v - 0.81) * 0.93 + (ax - 0.66) * 0.37, e = abs(p) * 0.86 + q * 0.5;
    melt(smax(smax(e - 0.24, -q - 0.25, 0.05) + 0.3 * max(0, q - 0.36), abs(n - 0.2) - 0.13, 0.12), 0.07, 1);
    carve(smax(e - 0.09, max(-q - 0.05, 0.3 - n), 0.04), 0.04, 1);
  }
  if (n > -0.3) {
    // The skirt flares out to a wavy hem.
    if (v < -0.2) {
      const hem = -0.46 - 0.05 * cos(x * 9);
      if (n > 0) paint(v - hem, 7);
      melt(egg(x, v + 0.86, n - 0.16, 0.78, 0.3, 0.22) - 0.015 * cos(x * 11), 0.12, 7);
    }
    const w = pikamaWindow(x, v);
    melt(hypot(w - 0.04, n - 0.3) - 0.1, 0.12, 0);
    if (w < 0.1) { carve(max(w, 0.18 - n), 0.04, 0); add(smax(w + 0.01, n - 0.4 + 0.22 * (x * x + (v - 0.24) ** 2), 0.05), 2); }
    if (v < 0.1) {
      // Cape in four folds, a cord over it, and something hanging from the cord.
      const f = v + 0.38 + 0.1 * x * x;
      if (ax < 0.66) add(smax(smax(abs(f + 0.02) - 0.2 - 0.05 * cos(x * 13), abs(n - 0.32) - 0.16 - 0.03 * cos(x * 13), 0.05), ax - 0.6, 0.05), 6);
      add(tube(ax, v, n, [0, -0.27, 0.5, 0.045, 0.3, -0.23, 0.47, 0.045, 0.56, -0.12, 0.4, 0.045]), 4);
      add(egg(x, v + 0.32, n - 0.54, 0.155, 0.13, 0.08), 5);
      add(smin(egg(ax - 0.72, v + 0.27, n - 0.42, 0.22, 0.21, 0.2), limb(ax, v, n, 0.72, -0.27, 0.4, 0.86, -0.42, 0.1, 0.18, 0.2), 0.08), 3);
    }
  }
  return dist();
};

model('f52263c3', 'Zy.cap', 'Pikama', 'body ear face paw string charm cape skirt', { ear: 'body', paw: 'body', string: 'charm', cape: 'body', skirt: 'body' }, pikamaHood(true), { step: 0.65, shapes: {
  hooded: { map: pikamaHood(false), of: (name) => name === 'Wizard' },
} });

// --- Anomaly Caps: Skele Face ---------------------------------------------------------------------------------
// An old man's face squeezed into the top of a plain key, eye screwed shut and mouth turned down. The other half has come away
// and shows the skull underneath.

/** The right half of the old man, u from the middle of his face and w from the middle of his nose. TrappedFace has two of them. */
const skeleFlesh = (u, w, v, n, m, crease) => {
  // Forehead, brow and the bags round an eye that is shut tight.
  melt(egg(u - 0.36, v - 0.6, n - 0.14, 0.34, 0.15, 0.17), 0.1, m);
  melt(egg(u - 0.38, v - 0.38, n - 0.16, 0.27, 0.12, 0.17), 0.05, m);
  carve(tube(u, v, n, [0.13, 0.43, 0.38, 0.03, 0.32, 0.48, 0.36, 0.045, 0.64, 0.53, 0.26, 0.03]), 0.03, crease);
  carve(tube(u, v, n, [0.12, 0.56, 0.38, 0.02, 0.34, 0.68, 0.34, 0.032, 0.6, 0.73, 0.26, 0.02]), 0.03, crease);
  carve(tube(u, v, n, [0.07, 0.58, 0.36, 0.015, 0.13, 0.82, 0.3, 0.02]), 0.03, m);
  carve(tube(u, v, n, [0.16, 0.34, 0.38, 0.02, 0.38, 0.25, 0.37, 0.03, 0.66, 0.34, 0.25, 0.02]), 0.03, m);
  // Cheek, and the long fold that runs from the nose round the mouth.
  melt(egg(u - 0.44, v - 0.1, n - 0.18, 0.24, 0.2, 0.18), 0.08, m);
  carve(tube(u, v, n, [0.17, 0.23, 0.38, 0.02, 0.3, 0.06, 0.36, 0.035, 0.36, -0.16, 0.32, 0.03]), 0.04, crease);
  // Nose.
  melt(limb(w, v, n, 0, 0.56, 0.3, 0, 0.26, 0.42, 0.07, 0.115), 0.05, m);
  melt(egg(w - 0.12, v - 0.23, n - 0.36, 0.075, 0.07, 0.1), 0.03, m);
  carve(ball(w - 0.065, v - 0.155, n - 0.46, 0.04), 0.02, crease);
  // Mouth, corners down, over a round chin.
  melt(egg(u, v + 0.08, n - 0.25, 0.29, 0.22, 0.17), 0.06, m);
  melt(limb(u, v, n, 0.03, 0.02, 0.41, 0.24, -0.08, 0.32, 0.055, 0.035), 0.03, m);
  melt(limb(u, v, n, 0, -0.1, 0.41, 0.17, -0.13, 0.35, 0.055, 0.04), 0.03, m);
  carve(tube(u, v, n, [0, -0.035, 0.46, 0.016, 0.14, -0.06, 0.42, 0.018, 0.29, -0.15, 0.34, 0.018]), 0.02, crease);
  melt(egg(u, v + 0.24, n - 0.29, 0.19, 0.09, 0.13), 0.05, m);
  // Loose skin in rings under it.
  if (v < 0 && dist() < 0.1) { const r = hypot(u * 0.86, v - 0.2); if (r > 0.52 && r < 0.92) swell(0.03 * cos((r - 0.6) * 48) * smooth(0.52, 0.6, r) * smooth(0.92, 0.8, r) * smooth(0.62, 0.4, u)); }
};

model('ad9c13a1', 'Anomaly Caps', 'Skele Face', 'body skull socket gap skin crease', { skull: 'body', socket: 'skull', gap: 'socket', skin: 'body', crease: 'skin' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.08, 1.34, 0.26, 0.07), 0);
  if (n > 0) {
    if (x > -0.16) skeleFlesh(max(x - 0.04, 0) * 0.96, abs(x - 0.1), v, n - 0.06, 4, 5);
    if (x < 0.12) {
      // The pit that the skull lies in, with splits running off its edge.
      const pit = smin(disc(x + 0.35, v - 0.44, 0.45, 0.48), disc(x + 0.2, v + 0.03, 0.33, 0.34), 0.1);
      carve(max(pit, 0.12 - n, x - 0.0), 0.05, 5);
      carve(tube(x, v, n, [-0.66, 0.5, 0.28, 0.02, -0.92, 0.56, 0.26, 0.01, -0.72, 0.42, 0.28, 0.02]), 0.03, 5);
      // Skull: brow, socket, cheekbone, jaw.
      const b = smax(egg(x + 0.33, v - 0.5, n + 0.02, 0.39, 0.42, 0.34), x + 0.01, 0.05);
      add(b, 1);
      melt(egg(x + 0.42, v - 0.17, n - 0.14, 0.24, 0.14, 0.2), 0.06, 1);
      carve(egg(x + 0.28, v - 0.43, n - 0.41, 0.21, 0.18, 0.22), 0.06, 2);
      add(smax(box(x + 0.19, v + 0.02, n - 0.14, 0.2, 0.11, 0.2, 0.06), x - 0.01, 0.03), 1);
      add(smax(smin(egg(x + 0.15, v + 0.2, n - 0.15, 0.24, 0.1, 0.2), limb(x, v, n, -0.5, 0.12, 0.12, -0.32, -0.16, 0.2, 0.06, 0.1), 0.08), x - 0.03, 0.03), 1);
      if (abs(v + 0.02) < 0.13 && x < -0.0) {
        carve(max(abs(v + 0.035) - 0.016, abs(x + 0.19) - 0.19, 0.24 - n), 0.015, 3);
        carve(max(abs(abs(every(x + 0.19, 4, 0.1)) - 0.05) - 0.012, abs(v + 0.03) - 0.09, abs(x + 0.19) - 0.18, 0.25 - n), 0.012, 3);
      }
    }
  }
  return dist();
}, { step: 0.55, defaults: { gap: '#2c2626' } });

// --- Anomaly Caps: TrappedFace -----------------------------------------------------------------------------------
// The same old man, whole this time, cast inside a smooth block of clear resin. The clear layer shows as an edge that stands
// round the top.

model('73970f43', 'Anomaly Caps', 'TrappedFace', 'body glass skin crease', { glass: 'body', skin: 'body', crease: 'skin' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.44, 0.4, 0.1), 1);
  if (n < 0.33 && v < 0.75) paint(-1, 0);
  if (n > 0) {
    const w = rect(x, v - 0.07, 0.85, 0.89, 0.12);
    carve(max(w, 0.27 - n), 0.02, 2);
    if (w < 0.06) skeleFlesh(abs(x) * 0.88, abs(x) * 0.95, v, n - 0.01, 2, 3);
  }
  return dist();
}, { step: 0.55 });

// --- BasilKeys: Seamonster Gertie --------------------------------------------------------------------------------
// The little hen dressed as a sea monster: she looks out of its round, toothy mouth, its tongue hangs over the front, and its
// goggle eyes sit on the back corners either side of her comb.

/** BasilKeys' soft key: t is how wide the top stays, h its height. */
const seaGertieBlock = (x, y, z, t, h, edge) => {
  const q = clamp(z / h), w = 1 + (t - 1) * (q - 0.05 * q * (1 - q)), r = 0.12 + 0.24 * q, a = abs(x) - w + r, b = abs(y - 0.03 * q) - w + r;
  return smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93, z - h, edge), -z, 0.04);
};
const seaGertieTeeth = [[-0.45, 0.36, -0.2, 0.52, -0.24, 0.2], [-0.13, 0.56, 0.15, 0.56, 0.02, 0.28], [0.23, 0.5, 0.46, 0.34, 0.26, 0.19], [-0.45, -0.3, -0.27, -0.46, -0.3, -0.2], [0.25, -0.46, 0.44, -0.32, 0.29, -0.2]];
const seaGertieTongue = [-0.27, -0.42, 0.04, -0.42, 0.08, -1.12, -0.09, -1.0, -0.27, -1.12];

model('40d98228', 'BasilKeys', 'Seamonster Gertie', 'body ring face tooth eye beak ball pupil comb spot tongue belly', { comb: 'body', spot: 'comb', belly: 'spot', tongue: 'comb' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04;
  begin();
  add(seaGertieBlock(x, y, z, 0.8, 1.02, 0.34), 0);
  if (y < -0.4) paint(disc(x, z + 0.06, 0.56, 0.54), 11);
  if (z > 0.55) {
    const r = hypot(x, Y);
    if (r < 0.56) {
      add(max(r - 0.56, abs(z - 0.95) - 0.1), 2);
      add(egg(ax - 0.29, Y - 0.01, z - 1.05, 0.065, 0.075, 0.06), 4);
      add(egg(x, Y + 0.04, z - 1.06, 0.135, 0.12, 0.11), 5);
    }
    if (r < 0.7) for (const p of seaGertieTeeth) add(smax(poly(x, Y, p), z - 1.11, 0.03), 3);
    add(ring(x, Y, z - 1.04, 0.6, 0.095), 1);
    // The monster's eyes, each with a lump behind it, and the comb.
    if (y > 0.2) {
      melt(ball(ax - 0.62, y - 0.8, z - 0.98, 0.1), 0.04, 8);
      add(ball(ax - 0.62, y - 0.62, z - 1.0, 0.165), 6);
      if (material() === 6) paint(hypot(ax - 0.61, y - 0.57, z - 1.15) - 0.1, 7);
      melt(egg(x, y - 0.83, z - 1.02, 0.14, 0.2, 0.19), 0.03, 8);
      if (material() === 8 && dist() < 0.04) swell(-0.02 * (1 - smooth(0, 0.035, abs(ax - 0.05))));
    }
  }
  if (ax > 0.6) raise(disc(y - 0.02, z - 0.58, 0.19, 0.17), 0.05, 9, 0.05);
  if (y < -0.3 && dist() < 0.2) raise(poly(x, y < -0.72 ? -0.72 - (1.0 - z) * 0.8 : y, seaGertieTongue), 0.055, 10);
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a', beak: '#f4b024', ball: '#f4b024', pupil: '#17151a', tooth: '#f8f6f2' } });

// --- BasilKeys: Pepper ------------------------------------------------------------------------------------------
// A shiba boiled down to a soft key: pricked ears on the back corners, a round muzzle, two spots for brows, a pale bib on the front.

model('5a913cac', 'BasilKeys', 'Pepper', 'body earl earr inner muzzle nose eye brow bib tongue', { earl: 'body', earr: 'earl', inner: 'muzzle', brow: 'muzzle', bib: 'muzzle', tongue: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(seaGertieBlock(x, y, z, 0.7, 1.04, 0.36), 0);
  if (y < -0.4) paint(disc(x, z + 0.04, 0.54, 0.74), 8);
  if (z > 0.6) {
    // Ears stand on the back corners and lean out a little.
    const p = ax - 0.55, v = (y - 0.52) * 0.5 + (z - 0.98) * 0.866, d = (z - 0.98) * 0.5 - (y - 0.52) * 0.866, u = p - 0.18 * v;
    melt(smax(smax(abs(u) * 0.9 + v * 0.44 - 0.285, -v - 0.12, 0.05) + 0.35 * max(0, v - 0.44), abs(d) - 0.15 + 0.1 * max(0, v), 0.14), 0.08, x < 0 ? 1 : 2);
    if (d > 0) paint(max(abs(u) * 0.9 + v * 0.44 - 0.19, 0.03 - v), 3);
    // Muzzle, nose, eyes, brows.
    add(egg(x, y + 0.03, z - 1.02, 0.215, 0.2, 0.145), 4);
    add(egg(x, y - 0.08, z - 1.13, 0.1, 0.075, 0.06), 5);
    add(egg(ax - 0.39, y - 0.05, z - 1.02, 0.08, 0.08, 0.065), 6);
    raise(disc(ax - 0.21, y - 0.27, 0.075), 0.03, 7);
    raise(disc(x + 0.05, y + 0.29, 0.075, 0.11), 0.03, 9);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a', nose: '#17151a' } });

// --- Beetlecaps: Scarab ---------------------------------------------------------------------------------------------
// A dung beetle clinging to a low key, wing cases towards the typist, ridged from end to end and split down the middle.

const scarabHind = [0.6, -0.68, 0.4, 0.13, 0.84, -0.8, 0.36, 0.15, 0.97, -0.95, 0.1, 0.1];
const scarabMid = [0.84, 0.02, 0.6, 0.11, 0.98, -0.04, 0.5, 0.125, 1.04, -0.24, 0.34, 0.11, 1.06, -0.46, 0.12, 0.06];
const scarabFore = [0.62, 0.62, 0.74, 0.12, 0.86, 0.74, 0.6, 0.135, 1.0, 0.66, 0.42, 0.11, 1.05, 0.44, 0.26, 0.06];

model('71777817', 'Beetlecaps', 'Scarab', 'body groove neck head leg base', { groove: 'body', neck: 'body', head: 'neck', leg: 'neck', base: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.78, 0.1, 0, 0.72), 5);
  if (dist() > 0.9) return dist() - 0.7;
  // Legs, notched below the knee.
  const leg = min(tube(ax, y, z, scarabHind), tube(ax, y, z, scarabMid), tube(ax, y, z, scarabFore));
  add(leg + (z < 0.5 ? 0.02 * (1 + cos(z * 48)) : 0), 4);
  // Wing cases.
  const Y = y + 0.2, Q = z - 0.5, e = egg(x, Y, Q, 0.9, 0.84, 0.82);
  add(e, 0);
  if (material() === 0 && dist() < 0.08) {
    // Ridges run the whole length and draw together a little at either end; no two are alike.
    const t = x / (0.3 + 0.62 * sqrt(max(0.02, 1 - (Y * Y) / 0.8))) * (1 + 0.35 * max(0, 0.4 - Q)), a = abs(t), i = floor(a * 6.4 + 0.5), g = abs(a * 6.4 - i) / 6.4;
    const h = noise(i, x > 0 ? 7 : 3, 1, 6), deep = i === 0 ? 1.5 : (0.35 + 0.8 * h) * (0.6 + 0.6 * noise(a * 7, Y * 3, 1, 4));
    if (Y < 0.6) { swell(-0.034 * deep * (1 - smooth(0, 0.05, g))); paint(g - (deep > 0.75 ? 0.018 : 0), 1); }
    // The little shield where the wing cases meet the collar.
    const V = abs(ax - 0.62 * (Y - 0.22));
    if (Y > 0.2 && Y < 0.56) { swell(-0.035 * (1 - smooth(0, 0.045, V))); paint(V - 0.022, 1); }
  }
  // A collar, the shield behind the head, and the head itself, flat and round.
  if (y > 0) {
    add(smax(egg(x, y - 0.38, z - 0.6, 0.8, 0.46, 0.66), 0.34 - y + 0.12 * x * x, 0.04), 2);
    if (material() === 2) { const c = y - 0.47 + 0.12 * x * x; if (dist() < 0.06) swell(-0.03 * (1 - smooth(0, 0.04, abs(c)))); paint(abs(c) - 0.018, 1); }
    add(egg(x, y - 0.82, z - 0.98, 0.37, 0.24, 0.23), 3);
  }
  return dist();
}, { step: 0.6 });

// --- Beetlecaps: Orb -------------------------------------------------------------------------------------------------
// A glass ball held up by four square pillars that grow out of the corners of a cracked stone pyramid.

const orbCracks = [0.1, 0.12, 0.34, 0.42, 0.34, 0.42, 0.66, 0.5, 0.34, 0.42, 0.14, 0.72, 0.62, 0.1, 0.34, 0.42];

model('104be863', 'Beetlecaps', 'Orb', 'body orb crack', { crack: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), p = (ax + ay) * 0.7071, q = (ax - ay) * 0.7071;
  begin();
  add(cap(x, y, z, 0.5, 0.05, 0, 1.12), 0);
  // Stone slabs with cracks between them on every side.
  if (dist() < 0.08 && z < 1.0) {
    const s = ax > ay ? (x > 0 ? 0 : 2) : y > 0 ? 1 : 3, t = (ax > ay ? y : x) * (s & 1 ? 1 : -1);
    let c = 9;
    for (let i = 0; i < 16; i += 4) c = min(c, line(t * 0.72 + 0.4, z, orbCracks[i], orbCracks[i + 1], orbCracks[i + 2], orbCracks[i + 3], 0));
    swell(-0.05 * (1 - smooth(0.01, 0.06, c)) - 0.02 * noise(x * 8, y * 8, z * 8, 3));
    paint(c - 0.034, 2);
  }
  // Pillars, square in section with a corner outwards, cut off blunt.
  const lean = 1.34 - 0.34 * z;
  add(smax(smax(smax(abs(q) - 0.17, p - lean + 0.35 * abs(q), 0.03), lean - 0.42 - p, 0.03), max(z - 1.58 + 0.2 * (p - 0.7), -z), 0.03), 0);
  add(ball(x, y, z - 1.35, 0.67), 1);
  return dist();
}, { step: 0.65 });

// --- C.Y.O Keycaps: Bear Claw ----------------------------------------------------------------------------------------
// A plain key with a bear's footprint standing up out of the top: one lumpy pad and five claws with split roots.

const bearClawPad = [[0.05, 0.24, 0.19], [-0.32, -0.06, 0.17], [-0.27, -0.24, 0.15], [0.32, -0.09, 0.175], [0.2, -0.33, 0.165], [0, -0.04, 0.29]];
const bearClawNail = [0.03, 0.22, 0.08, 0.02, 0.11, -0.16, 0.04, -0.15, 0.01, -0.08, -0.06, -0.14, -0.11, -0.11, -0.06, 0.03];
const bearClawToes = [[-0.5, 0.3, 0.18], [-0.27, 0.5, 0.08], [-0.02, 0.54, 0], [0.24, 0.5, -0.08], [0.47, 0.33, -0.16]];

model('ae3ea499', 'C.Y.O Keycaps', 'Bear Claw', 'body top pad claw', { top: 'body', claw: 'pad' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.07, 0.05, 0.98), 0);
  paint(0.72 - z, 1);
  if (z > 0.7) {
    let d = 9;
    for (const [a, b, k] of bearClawPad) d = smin(d, hypot(x + 0.02 - a, y + 0.17 - b) - k, 0.16);
    raise(d, 0.03 + 0.12 * smooth(0.02, -0.26, d), 2, 0.06);
    let c = 9;
    for (const [a, b, t] of bearClawToes) { const p = x - a, q = y - b; c = min(c, poly(p + t * q, q - t * p, bearClawNail) - 0.012); }
    raise(c, 0.03 + 0.05 * smooth(0.01, -0.05, c), 3, 0.04);
  }
  return dist();
}, { step: 0.75 });

// --- C.Y.O Keycaps: YetiOwl -----------------------------------------------------------------------
// Half yeti, half owl: one smooth brow swoops down into a flat bridge of a nose, a third eye opens above it,
// and shaggy fur, round ears and stubby toes fill the rest of the key.

model('cc40a8ff', 'C.Y.O Keycaps', 'YetiOwl', 'body face ear eye third paw socket', { face: 'body', ear: 'body', third: 'eye', paw: 'body', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.26, 1.16, 0.26, 0.26), 0);
  if (dist() > 0.6) return dist() - 0.42;
  if (n > -0.1) melt(egg(x, v - 0.2, n - 0.06, 0.88, 0.8, 0.38), 0.12, 0);
  // Shaggy fur, combed away from the middle of the face.
  if (dist() < 0.1) {
    const a = atan2(v - 0.1, x), r = hypot(x, v - 0.1);
    swell(0.1 * (noise(a * 11 + (n < -0.1 ? z * 9 : 0), r * 3.2, n < 0 ? y * 6 : 1, 5) - 0.55));
  }
  // Round ears on the back corners, a curved tuft at each side.
  melt(egg(ax - 0.73, v - 0.68, n + 0.02, 0.27, 0.25, 0.3), 0.03, 2);
  carve(tube(ax, v, n, [0.6, 0.66, 0.34, 0.03, 0.72, 0.62, 0.36, 0.04, 0.88, 0.7, 0.3, 0.03]), 0.05, 2);
  add(tube(ax, v, n, [0.9, 0.3, 0.06, 0.1, 0.98, 0.04, 0.12, 0.19, 0.86, -0.24, 0.24, 0.1]), 2);
  if (n > 0) {
    // Hollows under the brow, the eyes sitting deep in them.
    carve(egg(ax - 0.5, v - 0.03, n - 0.52, 0.31, 0.2, 0.22), 0.08, 6);
    add(ball(ax - 0.5, v - 0.03, n - 0.34, 0.135), 3);
    melt(tube(ax, v, n, [0.28, -0.1, 0.36, 0.05, 0.52, -0.16, 0.38, 0.05, 0.76, -0.04, 0.32, 0.05]), 0.05, 1);
    // The brow: up from the bridge, over the eye and down its outer side.
    melt(tube(ax, v, n, [0, 0.03, 0.58, 0.16, 0.26, 0.2, 0.57, 0.135, 0.54, 0.35, 0.5, 0.13, 0.77, 0.27, 0.39, 0.12, 0.84, 0.04, 0.31, 0.07]), 0.05, 1);
    // Bridge and blunt end of the nose.
    melt(smax(poly(ax, v, [0, 0.14, 0.27, 0.1, 0.2, -0.16, 0.24, -0.5, 0.24, -0.6, 0, -0.62]), n - 0.62 - 0.1 * smooth(0, -0.5, v), 0.07), 0.04, 1);
    melt(limb(ax, v, n, 0, -0.58, 0.7, 0.2, -0.57, 0.66, 0.075), 0.03, 1);
    melt(egg(x, v + 0.76, n - 0.38, 0.11, 0.16, 0.1), 0.05, 1);
    // Third eye between two heart-shaped lids.
    carve(egg(x, v - 0.57, n - 0.52, 0.27, 0.17, 0.2), 0.05, 6);
    melt(tube(ax, v, n, [0, 0.7, 0.5, 0.05, 0.15, 0.79, 0.44, 0.075, 0.31, 0.66, 0.42, 0.07, 0.22, 0.47, 0.5, 0.06, 0, 0.37, 0.55, 0.05]), 0.04, 1);
    add(ball(x, v - 0.56, n - 0.38, 0.135), 4);
    // Toes along the bottom corners.
    if (v < -0.4) add(limb(every(ax - 0.67, 3, 0.215), v, n, 0, -0.74 + 0.08 * round((ax - 0.67) / 0.215), 0.3, 0, -0.97, 0.34, 0.085, 0.105), 5);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Clack Factory: Blanks ------------------------------------------------------------------------
// A tall plain key poured in layers: a top, a band and a skirt that run into each other.

model('d5198544', 'Clack Factory', 'Blanks', 'body band top', { band: 'body', top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.09, 0.05, 1.14), 0);
  if (dist() < 0.05) { paint(0.5 - z, 1); paint(0.74 - z, 2); }
  return dist();
}, { step: 0.8 });

// --- Clack Factory: Splats ------------------------------------------------------------------------
// The same tall plain key with paint thrown at the top of it.

model('8cefbf87', 'Clack Factory', 'Splats', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.08, 0.05, 1.12), 0);
  return dist();
}, { step: 0.8 });

// --- Death Dealer: Slumber ------------------------------------------------------------------------
// A coffin lying askew on a low key with a rough, sandy top.

const slumberLid = [-0.13, 0.55, 0.13, 0.55, 0.33, 0.27, 0.175, -0.55, -0.175, -0.55, -0.33, 0.27];

model('adcbf616', 'Death Dealer', 'Slumber', 'body top coffin', { top: 'body', coffin: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.03, 0.9), 0);
  if (z > 0.7) {
    if (dist() < 0.04) {
      paint(max(rect(x, y - 0.04, 0.7, 0.7, 0.12), 0.8 - z), 1);
      if (material() === 1) swell(0.022 * (noise(x * 22, y * 22, 1, 3) - 0.5));
    }
    const u = x * 0.887 - (y - 0.03) * 0.462, w = (y - 0.03) * 0.887 + x * 0.462, d = poly(u, w, slumberLid);
    // Straight sides, a wide bevel, a flat lid.
    add(max(d, z - 1.08, (d + z - 1.04) * 0.707), 2);
  }
  return dist();
}, { step: 0.75 });

// --- Death Dealer: Godric V1.1 --------------------------------------------------------------------
// The brute again, set higher on the key: a great bald dome over two holes for eyes, a wavy lip, a row of blunt
// teeth from edge to edge and gums that drip onto the skirt.

const godricvTeeth = [[-0.96, -0.08, 0.2, 0.085], [-0.71, -0.17, 0.35, 0.1], [-0.45, -0.22, 0.44, 0.115], [-0.16, -0.25, 0.49, 0.12], [0.14, -0.25, 0.49, 0.12], [0.43, -0.22, 0.44, 0.115], [0.69, -0.16, 0.36, 0.105], [0.95, -0.04, 0.2, 0.09]];
const godricvLip = [0, -0.05, 0.5, 0.075, 0.26, -0.1, 0.5, 0.08, 0.52, -0.02, 0.42, 0.08, 0.8, 0.0, 0.3, 0.08, 0.98, 0.1, 0.14, 0.06];

model('89b58d91', 'Death Dealer', 'Godric V1.1', 'body lip socket eye tooth gum', { lip: 'body', socket: 'body', eye: 'socket', tooth: 'body', gum: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 1.0, 0.24, 0.12), 0);
  if (dist() > 0.7) return dist() - 0.5;
  melt(smax(egg(x, v - 0.46, n - 0.02, 1.0, 0.62, 0.52), -v - 0.16, 0.12), 0.08, 0);
  if (n > 0) {
    if (v > -0.2) {
      // Face pressed into the dome, a heavy M of a brow left standing round the eyes.
      carve(egg(x, v - 0.26, n - 0.76, 0.6, 0.24, 0.3), 0.1, 0);
      melt(tube(ax, v, n, [0, 0.46, 0.5, 0.06, 0.2, 0.55, 0.5, 0.09, 0.44, 0.48, 0.47, 0.09, 0.7, 0.26, 0.38, 0.09, 0.96, 0.06, 0.18, 0.07]), 0.08, 0);
      melt(limb(x, v, n, 0, 0.42, 0.44, 0, 0.1, 0.51, 0.05, 0.09), 0.06, 0);
      carve(egg(ax - 0.22, v - 0.3, n - 0.58, 0.175, 0.175, 0.34), 0.03, 2);
      add(ball(ax - 0.22, v - 0.3, n - 0.3, 0.13), 3);
      carve(limb(ax, v, n, 0.05, 0.05, 0.62, 0.07, 0.12, 0.62, 0.03), 0.02, 2);
      melt(tube(ax, v, n, godricvLip), 0.04, 1);
    }
    // Gums below the teeth, thick at both ends where they drip.
    if (v < -0.1) {
      melt(smax(rect(x, v + 0.4, 0.74, 0.18, 0.1), abs(n - 0.3) - 0.17, 0.1), 0.04, 5);
      melt(egg(every(x + 0.02, 3, 0.4), v + 0.5, n - 0.41, 0.19, 0.14, 0.13), 0.08, 5);
      melt(limb(x, v, n, -0.6, -0.42, 0.38, -0.58, -0.76, 0.35, 0.15, 0.13), 0.08, 5);
      melt(limb(x, v, n, 0.6, -0.42, 0.38, 0.64, -0.8, 0.35, 0.15, 0.13), 0.08, 5);
    }
    if (v < 0.15) for (const [a, b, c, r] of godricvTeeth) add(box(x - a, v - b, n - c, r * 1.12, r, r, r * 0.75), 4);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1b191c' } });

// --- Jusherhoe: Apester ---------------------------------------------------------------------------
// A gorilla with its mouth wide open and a ferret stretched out inside, one paw up against the lip.

model('fab12222', 'Jusherhoe', 'Apester', 'body eye mouth ferret hand belly snout tongue tooth back', { hand: 'ferret', belly: 'ferret', snout: 'belly', mouth: 'body', tongue: 'mouth', tooth: 'body', back: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.12, 1.24, 0.3, 0.12), 0);
  if (dist() > 0.6) return dist() - 0.42;
  if (dist() < 0.08) {
    if (n < 0.0) swell(0.05 * (noise(x * 9, y * 9, z * 9, 4) - 0.5));
    paint(n + 0.1, 9);
  }
  if (n > 0) {
    // Muzzle swelling out round the mouth.
    melt(smax(egg(x, v + 0.12, n - 0.22, 0.98, 0.74, 0.36), ax - 1.0, 0.06), 0.08, 0);
    const m = min(rect(x, v + 0.55, 0.79, 0.33, 0.12), disc(x, v + 0.36, 0.79, 0.57));
    melt(hypot(m - 0.05, n - 0.46 + 0.1 * x * x) - 0.085, 0.06, 0);
    if (dist() < 0.05 && v < 0.5) swell(0.02 * (noise(atan2(v + 0.4, x) * 8, hypot(x, v + 0.4) * 3, 1, 7) - 0.5));
    // Brow, sockets and the wide nose.
    melt(tube(ax, v, n, [0.08, 0.72, 0.42, 0.1, 0.42, 0.88, 0.38, 0.11, 0.8, 0.84, 0.28, 0.12]), 0.07, 0);
    melt(tube(ax, v, n, [0.28, 0.5, 0.46, 0.08, 0.6, 0.52, 0.4, 0.09, 0.9, 0.6, 0.28, 0.09]), 0.08, 0);
    carve(egg(ax - 0.61, v - 0.69, n - 0.5, 0.21, 0.09, 0.14), 0.05, 0);
    add(egg(ax - 0.6, v - 0.68, n - 0.37, 0.125, 0.1, 0.1), 1);
    melt(egg(x, v - 0.5, n - 0.5, 0.22, 0.2, 0.24), 0.08, 0);
    melt(egg(ax - 0.22, v - 0.46, n - 0.54, 0.18, 0.15, 0.18), 0.05, 0);
    carve(egg(ax - 0.17, v - 0.44, n - 0.72, 0.095, 0.085, 0.1), 0.03, 2);
    carve(limb(x, v, n, 0, 0.42, 0.72, 0, 0.98, 0.52, 0.022), 0.04, 0);
    // The mouth.
    carve(max(m, 0.04 - n), 0.03, 2);
    if (m < 0.1) {
      melt(egg(x - 0.32, v + 0.6, n - 0.1, 0.45, 0.25, 0.26), 0.04, 7);
      add(min(ball(x - 0.68, v + 0.72, n - 0.3, 0.105), ball(x - 0.74, v + 0.56, n - 0.24, 0.095), ball(x - 0.54, v + 0.78, n - 0.32, 0.09)), 8);
      add(min(ball(x + 0.72, v + 0.74, n - 0.3, 0.1), ball(x + 0.76, v + 0.58, n - 0.24, 0.09), ball(x + 0.55, v + 0.8, n - 0.3, 0.085)), 8);
      // The ferret, on its back across the tongue.
      add(limb(x, v, n, -0.22, -0.32, 0.32, 0.48, -0.02, 0.32, 0.28, 0.25), 3);
      if (dist() < 0.03 && material() === 3) paint(egg(x - 0.2, v + 0.18, n - 0.62, 0.34, 0.17, 0.3), 5);
      add(egg(x + 0.5, v + 0.5, n - 0.42, 0.3, 0.27, 0.25), 3);
      melt(ball(x + 0.76, v + 0.38, n - 0.48, 0.075), 0.03, 3);
      melt(egg(x + 0.58, v + 0.62, n - 0.6, 0.13, 0.12, 0.12), 0.05, 6);
      melt(limb(x, v, n, -0.3, -0.24, 0.42, -0.36, 0.0, 0.52, 0.1, 0.075), 0.04, 4);
      for (const a of [-0.09, 0, 0.09]) add(limb(x, v, n, -0.36 + a * 0.6, 0.0, 0.54, -0.36 + a * 1.3, 0.15, 0.56, 0.05, 0.042), 4);
      melt(limb(x, v, n, 0.52, 0.02, 0.36, 0.74, 0.16, 0.44, 0.09, 0.07), 0.04, 4);
      melt(limb(x, v, n, 0.55, -0.06, 0.4, 0.78, 0.0, 0.48, 0.09, 0.07), 0.04, 4);
      melt(egg(x + 0.02, v + 0.4, n - 0.54, 0.14, 0.12, 0.1), 0.03, 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1b191c' } });

// --- Jusherhoe: iScream ---------------------------------------------------------------------------
// A round-cheeked creature howling with its eyes shut: two front teeth, a tongue, a tie, and an ice cream in its paw.

model('44a7b132', 'Jusherhoe', 'iScream', 'body hair eye nose mouth tooth tongue shirt tie cone scoop drip cuff', { hair: 'body', mouth: 'body', shirt: 'body', tie: 'shirt', cuff: 'body', drip: 'scoop', eye: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The shirt below, the head a wide soft box over it.
  add(wedge(x, y, z, 0.94, 0.2, 0.9, 0.18, 0.16), 7);
  add(smax(box(x, v - 0.22, n - 0.02, 0.98, 0.78, 0.46, 0.34), -z, 0.05), 0);
  if (dist() > 0.6) return dist() - 0.42;
  melt(ball(ax - 0.84, v - 0.84, n - 0.08, 0.17), 0.04, 0);
  carve(ball(ax - 0.86, v - 0.86, n - 0.26, 0.09), 0.04, 0);
  if (n > 0) {
    melt(egg(ax - 0.7, v - 0.02, n - 0.32, 0.32, 0.4, 0.2), 0.12, 0);
    // The brow between the eyes, a tuft of hair on it.
    melt(egg(ax - 0.46, v - 0.72, n - 0.4, 0.3, 0.15, 0.14), 0.08, 0);
    for (const [a, b] of [[-0.24, 0.97], [-0.13, 1.03], [0, 1.06], [0.13, 1.03], [0.24, 0.97]]) add(limb(x, v, n, 0, 0.78, 0.5, a, b, 0.36, 0.055, 0.045), 1);
    add(limb(ax, v, n, 0.32, 0.665, 0.54, 0.45, 0.71, 0.53, 0.05), 2);
    add(limb(ax, v, n, 0.45, 0.71, 0.53, 0.61, 0.66, 0.49, 0.05, 0.04), 2);
    // The mouth and its rolled lip.
    const m = min(disc(x, v + 0.02, 0.58, 0.36), rect(x, v + 0.22, 0.5, 0.28, 0.2));
    melt(hypot(m - 0.05, n - 0.44) - 0.08, 0.08, 0);
    carve(max(m, 0.14 - n), 0.06, 4);
    melt(egg(x, v - 0.44, n - 0.5, 0.2, 0.12, 0.12), 0.06, 0);
    add(egg(x, v - 0.46, n - 0.63, 0.105, 0.085, 0.08), 3);
    add(box(ax - 0.09, v - 0.16, n - 0.38, 0.078, 0.13, 0.08, 0.03), 5);
    add(egg(x, v + 0.27, n - 0.24, 0.28, 0.175, 0.2), 6);
    add(box(x + 0.4, v + 0.36, n - 0.36, 0.06, 0.06, 0.07, 0.03), 5);
  }
  if (v < -0.4 && n > -0.2) {
    // Tie, white cuffs, one paw at the chin and one round the cone.
    add(smax(poly(x, v, [-0.1, -0.64, 0.12, -0.64, 0.2, -0.96, 0.02, -1.08, -0.16, -0.96]), abs(n - 0.34) - 0.12, 0.04), 8);
    add(egg(ax - 0.74, v + 0.82, n - 0.2, 0.32, 0.27, 0.24), 12);
    add(egg(x + 0.58, v + 0.78, n - 0.38, 0.23, 0.2, 0.16), 0);
    melt(limb(x, v, n, -0.54, -0.72, 0.46, -0.4, -0.5, 0.52, 0.1, 0.075), 0.03, 0);
    add(egg(x - 0.72, v + 0.94, n - 0.36, 0.26, 0.15, 0.17), 0);
  }
  if (x > 0.1 && v < 0.2) {
    const u = x - 0.58, k = 0.24 - 0.13 * smooth(-0.55, -1.08, v);
    add(smax(hypot(u, n - 0.46) - k, abs(v + 0.8) - 0.28, 0.04), 9);
    if (material() === 9 && dist() < 0.04) carve(max(min(abs((u + v) * 7 - round((u + v) * 7)), abs((u - v) * 7 - round((u - v) * 7))) / 7 - 0.014, dist() - 0.02), 0.02, 9);
    add(egg(u, v + 0.48, n - 0.5, 0.3, 0.13, 0.25), 11);
    melt(egg(every(u, 3, 0.19), v + 0.57, n - 0.62, 0.09, 0.09, 0.1), 0.05, 11);
    add(ball(u, v + 0.24, n - 0.5, 0.2), 10);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { nose: '#1b191c', tooth: '#f6f2e8', tongue: '#f08090' } });

// --- Kin Caps: Kinsman ----------------------------------------------------------------------------
// A stern face looking out from under a creased visor; the hood behind it is as square as the key.

model('734583b0', 'Kin Caps', 'Kinsman', 'body face visor collar clasp strip eye lash', { face: 'body', visor: 'body', collar: 'body', clasp: 'body', strip: 'body', eye: 'face', lash: 'collar' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The hood: a block whose front folds forward to a ridge down the middle.
  add(smax(cap(x, y, z, 0.92, 0.04, 0, 1.3), (n - 0.46 + 0.26 * ax) * 0.96, 0.05), 0);
  if (dist() > 0.6) return dist() - 0.42;
  if (n > -0.2) {
    const o = rect(x, v + 0.14, 0.67, 0.5, 0.4);
    add(smax(abs(o) - 0.085, n - 0.54 + 0.26 * ax, 0.04), 3);
    carve(max(o + 0.03, 0.0 - n), 0.02, 3);
    if (n > 0) {
      add(smax(egg(x, v + 0.06, n - 0.06, 0.72, 0.7, 0.44), o + 0.03, 0.03), 1);
      // Nose, lips turned down, chin.
      melt(limb(x, v, n, 0, 0.18, 0.44, 0, -0.08, 0.53, 0.05, 0.07), 0.05, 1);
      melt(tube(ax, v, n, [0, -0.27, 0.48, 0.05, 0.18, -0.34, 0.42, 0.035]), 0.03, 1);
      melt(egg(x, v + 0.41, n - 0.42, 0.14, 0.05, 0.08), 0.03, 1);
      carve(tube(ax, v, n, [0, -0.33, 0.54, 0.028, 0.2, -0.4, 0.46, 0.024]), 0.02, 7);
      // Eyes half under the visor.
      add(egg(ax - 0.33, v - 0.11, n - 0.36, 0.19, 0.125, 0.1), 7);
      add(egg(ax - 0.33, v - 0.12, n - 0.41, 0.145, 0.09, 0.085), 6);
    }
    // The strip down the front, and the clasps beside it.
    add(box(x, v + 0.9, n - 0.4, 0.085, 0.2, 0.1, 0.03), 5);
    carve(limb(ax, v, n, 0.5, -0.56, 0.4, 0.92, -0.98, 0.28, 0.022), 0.03, 0);
    add(box(ax - 0.88, v + 0.36, n - 0.22, 0.07, 0.15, 0.09, 0.025), 4);
  }
  // The visor: a band with a peak in the middle that wraps round both sides.
  if (v > 0.1) {
    const b = smax(0.25 - 0.1 * ax - v, v - 0.98 + 0.36 * ax, 0.04);
    add(smax(max(b, ax - 0.985, -0.12 - n), n - 0.65 + 0.34 * ax, 0.05), 2);
    add(limb(x, v, n, 0, 0.32, 0.63, 0, 0.94, 0.6, 0.055, 0.045), 2);
    add(hypot(ax - 0.97, v - 0.36, n - 0.06) - 0.07, 4);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Kin Caps: Kiddo ------------------------------------------------------------------------------
// A marshmallow of a key with a tiny face, a lick of hair and one little arm held across it.

const KIDDOC = cos(0.45), KIDDOS = sin(0.45);
const kiddoTuft = [-0.38, 0.75, -0.24, 0.86, 0.08, 0.86, 0.27, 0.76, 0.34, 0.6, 0.35, 0.46, 0.14, 0.62, 0.17, 0.44, 0.08, 0.4, -0.08, 0.54, -0.2, 0.66];

model('1f9b5161', 'Kin Caps', 'Kiddo', 'body eye mouth tuft arm', { tuft: 'body', arm: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * KIDDOC + Z * KIDDOS, n = Z * KIDDOC - y * KIDDOS, dome = 0.5 - 0.13 * (x * x + v * v);
  begin();
  add(smax(cap(x, y, z, 0.88, 0.3, 0, 1.2), n - dome, 0.3), 0);
  if (dist() > 0.4) return dist() - 0.25;
  if (n > 0.1) {
    raise(poly(x, v, kiddoTuft), 0.035, 3, 0.05);
    // The arm, its hand open with the thumb up.
    raise(min(line(x, v, -1.1, -0.32, -0.5, -0.22, 0.14), line(x, v, -0.48, -0.17, -0.24, -0.08, 0.06), line(x, v, -0.5, -0.27, -0.3, -0.32, 0.08)), 0.07, 4, 0.06);
    raise(disc(abs(x - 0.025) - 0.355, v - 0.3, 0.072, 0.082), 0.015, 1, 0.02);
    raise(line(x, v, -0.06, 0.05, 0.13, 0.06, 0.055), 0.025, 2, 0.02);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b191c', mouth: '#1b191c' } });

// --- LandCaps: Wayang -----------------------------------------------------------------------------
// A shadow puppet's head in profile, laid flat on a Cherry key: a great hook of hair, a face with a
// sharp nose, and a square knot at the neck.

const wayangHook = [-0.35, 0.47, 0.1, -0.09, 0.58, 0.11, 0.19, 0.5, 0.15, 0.39, 0.22, 0.19, 0.41, -0.05, 0.16, 0.37, -0.21, 0.05];
const wayangLock = [0.33, 0.17, 0.18, -0.05, 0.14, 0.12, -0.38, 0.1, 0.1, -0.61, 0.02, 0.045];
const wayangFace = [-0.6, -0.09, -0.32, 0.0, -0.05, -0.03, 0.1, 0.05, 0.15, -0.12, 0.25, -0.26, 0.05, -0.51, -0.14, -0.58, -0.31, -0.48, -0.25, -0.37, -0.37, -0.34, -0.49, -0.43, -0.66, -0.49, -0.68, -0.37, -0.57, -0.26];
/** A stroke that swells and thins: x, y, radius, … */
const wayangStroke = (x, y, p) => { let d = 9; for (let i = 0; i < p.length - 3; i += 3) d = min(d, limb(x, y, 0, p[i], p[i + 1], 0, p[i + 3], p[i + 4], 0, p[i + 2], p[i + 5])); return d; };

model('5984b983', 'LandCaps', 'Wayang', 'body top puppet', { top: 'body', puppet: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.03, 0.94), 0);
  if (dist() < 0.05) paint(0.68 - z, 1);
  if (z > 0.7) {
    const w = y - 0.04;
    const hair = min(wayangStroke(x, w, wayangHook), wayangStroke(x, w, wayangLock));
    const f = max(poly(x, w, wayangFace) - 0.015, 0.045 - hair);
    const c = 0.985, s = 0.17, p = x - 0.42, q = w + 0.47;
    raise(min(hair, f, rect(p * c + q * s, q * c - p * s, 0.18, 0.145, 0.06)), 0.075, 2, 0.05);
    if (z > 0.88) {
      sink(line(x, w, -0.48, -0.22, -0.3, -0.1, 0.038), 0.08, 1, 0.02);
      sink(min(line(x, w, -0.1, -0.2, -0.17, -0.27, 0.026), line(x, w, -0.17, -0.27, -0.12, -0.33, 0.026), line(x, w, -0.12, -0.33, -0.27, -0.36, 0.026)), 0.08, 1, 0.02);
    }
  }
  return dist();
}, { step: 0.7 });

// --- LandCaps: Pocong -----------------------------------------------------------------------------
// The ghost still tied in its shroud: a withered face in a round hood, cloth knotted over the head,
// more of it bunched under the chin.

model('ce8badab', 'LandCaps', 'Pocong', 'body face rim socket eye tooth knot tie bundle', { face: 'body', rim: 'body', socket: 'face', tooth: 'eye', knot: 'body', tie: 'knot', bundle: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.78, 0.36, 1.4, 0.34, 0.28), 0);
  // The knot: cloth gathered by a tie, its ends standing up in a bunch.
  const kz = z - 1.4, ky = y - 0.42;
  add(limb(x, ky, kz, 0, 0, 0, 0, 0.02, 0.3, 0.13, 0.16), 6);
  if (kz > -0.1 && dist() < 0.3) melt(egg(x - 0.03 * sin(kz * 9), ky - 0.02, kz - 0.34, 0.35, 0.27, 0.25) - 0.035 * sin(atan2(ky, x) * 5 + 3.4 * kz + 0.6), 0.08, 6);
  add(ring(x, ky, kz + 0.02, 0.17, 0.07), 7);
  add(limb(x, y, z, 0.14, 0.34, 1.42, 0.44, 0.24, 1.5, 0.08, 0.12), 7);
  if (dist() > 0.5) return dist() - 0.35;
  // Folds running back over the hood.
  if (dist() < 0.06 && n < 0.25 && material() === 0) swell(0.011 * sin((abs(x) > 0.7 ? y * 1.2 - z * 0.4 : hypot(x, z - 0.7)) * 22 + 3 * noise(x * 2, y * 2, z * 2, 3)));
  if (n > -0.1) {
    const f = smin(disc(x, v - 0.24, 0.72, 0.62), disc(x + 0.03, v + 0.28, 0.42, 0.34), 0.24);
    melt(hypot(f - 0.06, n - 0.38 + 0.12 * x * x) - 0.095, 0.08, 0);
    carve(max(f, 0.1 - n), 0.04, 2);
    if (f < 0.12) {
      add(smax(egg(x, v - 0.1, n - 0.04, 0.92, 0.94, 0.42), f + 0.035, 0.04), 1);
      // Dried skin drawn in lines to the bridge of the nose.
      if (dist() < 0.05 && material() === 1) swell(0.009 * sin(atan2(v - 0.08, x) * 18 + 5 * noise(x * 4, v * 4, 1, 8)) * smooth(0.2, 0.4, hypot(x, v - 0.1)));
      melt(tube(x, v, n, [-0.64, 0.38, 0.26, 0.06, -0.32, 0.38, 0.4, 0.07, -0.03, 0.12, 0.48, 0.07, 0.24, 0.48, 0.4, 0.07, 0.6, 0.56, 0.24, 0.06]), 0.06, 1);
      carve(egg(x + 0.37, v - 0.14, n - 0.42, 0.22, 0.19, 0.17), 0.03, 3);
      carve(egg(x - 0.35, v - 0.24, n - 0.42, 0.26, 0.225, 0.17), 0.03, 3);
      add(ball(x + 0.35, v - 0.13, n - 0.31, 0.16), 4);
      add(ball(x - 0.33, v - 0.23, n - 0.3, 0.195), 4);
      carve(max(poly(x + 0.02, v, [0, 0.1, 0.1, -0.08, 0.03, -0.11, 0, -0.06, -0.03, -0.11, -0.1, -0.08]), 0.2 - n), 0.03, 3);
      carve(max(rect(x + 0.02, v + 0.28, 0.2, 0.09, 0.05), 0.26 - n), 0.03, 3);
      const t = every(x + 0.02, 4, 0.088);
      add(min(box(t, v + 0.23, n - 0.33, 0.034, 0.045, 0.05, 0.02), box(t + 0.01, v + 0.335, n - 0.33, 0.034, 0.035, 0.05, 0.02)), 5);
    }
    // Cloth bunched under the chin, in two rolls.
    if (v < -0.25) {
      const g = 0.01 * sin(x * 30 + v * 18 + 4 * noise(x * 3, v * 3, 1, 5));
      melt(tube(x, v, n, [-0.86, -0.38, 0.12, 0.18, -0.6, -0.62, 0.28, 0.2, -0.1, -0.76, 0.38, 0.15, 0.3, -0.74, 0.34, 0.1]) - g, 0.05, 8);
      melt(tube(x, v, n, [0.0, -0.86, 0.32, 0.1, 0.42, -0.78, 0.34, 0.19, 0.78, -0.58, 0.2, 0.19, 0.88, -0.38, 0.06, 0.13]) - g, 0.05, 8);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#f4f2ee' } });

// --- Obscura: MultiPass v1.5 ----------------------------------------------------------------------
// A low key pulled up into four round sockets, something soft in each: a bud split in a cross, two small curls,
// and one long grooved tongue that hangs over the corner.

const multipassTongue = [0.26, 0.0, 0.88, 0.28, 0.4, -0.2, 0.99, 0.32, 0.6, -0.47, 0.94, 0.28, 0.79, -0.74, 0.8, 0.16];
const multipassGroove = [0.16, 0.12, 1.16, 0.03, 0.34, -0.2, 1.32, 0.05, 0.56, -0.5, 1.23, 0.05, 0.78, -0.8, 0.97, 0.04];

model('393db3d2', 'Obscura', 'MultiPass v1.5', 'body head', { head: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.2, 0, 0.66), 0);
  if (dist() > 0.9) return dist() - 0.65;
  // The corners pulled up out of the key.
  melt(limb(x, y, z, -0.1, 0.1, 0.45, -0.5, 0.52, 0.78, 0.34, 0.25), 0.2, 0);
  melt(limb(x, y, z, 0.1, 0.1, 0.45, 0.55, 0.58, 0.76, 0.34, 0.23), 0.2, 0);
  melt(limb(x, y, z, -0.1, -0.1, 0.45, -0.62, -0.5, 0.64, 0.34, 0.2), 0.2, 0);
  melt(limb(x, y, z, 0.0, 0.0, 0.5, 0.34, -0.16, 0.72, 0.36, 0.34), 0.2, 0);
  // Upper left: the split bud.
  melt(ring(x + 0.5, y - 0.52, z - 0.94, 0.27, 0.06), 0.04, 0);
  add(egg(x + 0.5, y - 0.52, z - 1.02, 0.25, 0.25, 0.24), 1);
  if (z > 0.95) carve(max(min(abs(x + 0.5 + 0.1 * (y - 0.52)), max(abs(y - 0.56 + 0.8 * (x + 0.5) ** 2), abs(x + 0.5) - 0.19)) - 0.022, hypot(x + 0.5, y - 0.52) - 0.3), 0.04, 1);
  // Upper right and lower left: a curl out of a ring.
  melt(ring(x - 0.55, y - 0.56, z - 0.94, 0.25, 0.07), 0.04, 0);
  add(tube(x, y, z, [0.46, 0.5, 0.95, 0.13, 0.56, 0.6, 1.16, 0.14, 0.76, 0.72, 1.2, 0.11, 0.86, 0.72, 1.1, 0.07]), 1);
  melt(ring(x + 0.62, y + 0.5, z - 0.8, 0.21, 0.065), 0.04, 0);
  add(tube(x, y, z, [-0.58, -0.42, 0.8, 0.1, -0.64, -0.54, 0.98, 0.11, -0.72, -0.7, 0.94, 0.085, -0.74, -0.76, 0.82, 0.06]), 1);
  // Lower right: the big socket and its tongue.
  melt(ring(x - 0.3, y + 0.08, z - 0.94 + 0.18 * (x - 0.3 - y - 0.08), 0.4, 0.065), 0.05, 0);
  add(tube(x, y, z, multipassTongue), 1);
  if (z > 0.6) carve(tube(x, y, z, multipassGroove), 0.02, 1);
  return max(dist(), -z);
}, { step: 0.65 });

// --- Obscura: Space Spider --------------------------------------------------------------------------------
// Three round eggs crowded into one corner of a rough, low key, and three grooved fangs whose points meet in the other.

const SPIDER_EGGS = [[-0.58, 0.6, 0.32], [0.08, 0.66, 0.28], [-0.68, -0.02, 0.285]];
// Each fang lies on its side: root, two bends and tip, then how fat it is.
const SPIDER_FANGS = [[-0.34, -0.38, -0.08, -0.6, 0.2, -0.74, 0.56, -0.76, 0.2], [0.14, 0.16, 0.24, -0.06, 0.36, -0.3, 0.52, -0.58, 0.185], [0.56, 0.54, 0.76, 0.24, 0.82, -0.1, 0.68, -0.56, 0.205]];
let spiderAlong = 0, spiderAcross = 0;

/** Distance to one fang, blunt at the root. Notes where along and across it the point is. */
const spiderFang = (x, y, h, f) => {
  let d = 9;
  for (let i = 0; i < 3; i++) {
    const px = f[i * 2], py = f[i * 2 + 1], ex = f[i * 2 + 2] - px, ey = f[i * 2 + 3] - py, l = ex * ex + ey * ey;
    const t = clamp(((x - px) * ex + (y - py) * ey) / l), qx = x - px - ex * t, qy = y - py - ey * t, T = (i + t) / 3, r = f[8] * (1.0 + 0.5 * T - 1.4 * T * T);
    const e = hypot(qx, qy, h * 1.15) - r;
    if (e < d) { d = e; spiderAlong = T; spiderAcross = (ex * qy - ey * qx) / sqrt(l) / r; }
  }
  return d;
};

model('d17d8343', 'Obscura', 'Space Spider', 'body egg fang', { egg: 'body', fang: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.9, 0.12, 0, 0.8), 0);
  if (dist() < 0.05) swell(0.05 * (noise(x * 3.2, y * 3.2, z * 3, 6) - 0.5));
  if (z > 0.45) {
    const h = z - 0.84;
    for (const f of SPIDER_FANGS) {
      const d = spiderFang(x, y, h, f), a = spiderAlong, c = spiderAcross;
      // The skin of the key is pushed up round each fang's root.
      if (d < 0.2) carve(max(d - 0.05, a - 0.7), 0.05, 0);
      add(d < 0.05 ? d + 0.045 * smooth(0.16, 0, min(abs(c), abs(abs(c) - 0.5))) * smooth(0.6, 0.34, a) : d, 2);
    }
    for (const [a, b, r] of SPIDER_EGGS) add(ball(x - a, y - b, z - 0.9, r), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Stone Keys: Crime Bunny ------------------------------------------------------------------------------
// A pock-marked square head with two stumpy ears, their ends stitched shut with a cross, wide-awake eyes, and two buck
// teeth in a round dark muzzle.

const BUNNY_TEETH = [[-0.11, -0.58, 0.1, 0.165, 0.1], [0.13, -0.57, 0.105, 0.18, -0.06]];

model('bf87c043', 'Stone Keys', 'Crime Bunny', 'body tipl tipr rim eye pupil muzzle tooth gap', { tipl: 'body', tipr: 'tipl', rim: 'body', muzzle: 'body', tooth: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.12, 1.24, 0.36, 0.2), 0);
  // Ears stand on the back edge, thicker at the end.
  const t = clamp((z - 1.05) / 0.5);
  melt(limb(ax, y, z, 0.43, 0.5, 1.0, 0.47, 0.44, 1.56, 0.25, 0.3), 0.1, 0);
  if (dist() < 0.06) swell(0.045 * (noise(x * 8, y * 8, z * 8, 4) - 0.5));
  if (z > 1.4) {
    paint(1.47 + 0.05 * sin(x * 9) - z, x < 0 ? 1 : 2);
    const p = ax - 0.47, q = (y - 0.42) * 0.9 + (z - 1.8) * 0.4;
    carve(max(min(abs(p - q), abs(p + q)) * 0.7 - 0.022, hypot(p, q) - 0.2, -dist() - 0.05, 1.6 - z), 0.015, 8);
  }
  if (n > 0 && t < 1) {
    const e = disc(ax - 0.46, v - 0.0, 0.17, 0.195);
    sink(e, 0.07, 3, 0.05);
    add(egg(ax - 0.46, v, n - 0.29, 0.14, 0.165, 0.11), 4);
    if (material() === 4) paint(disc(ax - 0.455, v + 0.005, 0.062, 0.07), 5);
    // Muzzle: a round pad, the split nose sitting on its upper half.
    melt(egg(x - 0.01, v + 0.43, n - 0.34, 0.42, 0.33, 0.13), 0.03, 6);
    carve(egg(x - 0.01, v + 0.53, n - 0.47, 0.32, 0.17, 0.08), 0.03, 8);
    melt(egg(ax - 0.08, v + 0.29, n - 0.43, 0.125, 0.105, 0.09), 0.03, 6);
    carve(ball(ax - 0.075, v + 0.27, n - 0.53, 0.033), 0.02, 8);
    for (const [a, b, r, h, k] of BUNNY_TEETH) add(box(x - a + k * (v - b), v - b, n - 0.45, r, h, 0.085, 0.035), 7);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f4f2ee', pupil: '#17151a', gap: '#1a181c' } });

// --- Stone Keys: SKandal Baby -----------------------------------------------------------------------------
// A roughly thumbed key with one bead eye in a wrinkled socket and a wide open mouth: a baby's face looks out of it.

const SKANDAL_PITS = [[0.4, 0.42, 0.04], [0.5, 0.34, 0.036], [0.53, 0.48, 0.034], [-0.3, -0.62, 0.045], [0.36, -0.58, 0.045]];

model('cad99324', 'Stone Keys', 'SKandal Baby', 'body lip eye face nub shade', { lip: 'body', nub: 'body', shade: 'face' }, (x, y, z) => {
  // The top slopes down towards the front: q runs up it, T comes out of it.
  const q = y * 0.94 + (z - 1.02) * 0.34, T = (z - 1.02) * 0.94 - y * 0.34;
  begin();
  add(smax(cap(x, y, z, 0.76, 0.14, 0, 1.34), T, 0.16), 0);
  if (dist() < 0.05) swell(0.05 * (noise(x * 2.8, y * 2.8, z * 2.8, 9) - 0.5));
  if (T > -0.5) {
    const m = disc(x, q + 0.1, 0.4, 0.4), e = hypot(x, q - 0.51);
    // Wrinkled lids and lips, one ring running into the other.
    melt(hypot(m - 0.03, T - 0.0) - 0.09, 0.09, 1);
    melt(hypot(e - 0.215, T - 0.0) - 0.075, 0.06, 1);
    if (material() <= 1 && dist() < 0.05) swell(0.014 * sin(e * 60) * smooth(0.5, 0.3, e) * smooth(0.14, 0.22, e));
    carve(egg(x, q + 0.1, T - 0.12, 0.39, 0.39, 0.4), 0.04, 5);
    carve(ball(x, q - 0.51, T - 0.02, 0.16), 0.03, 1);
    add(ball(x, q - 0.51, T - 0.0, 0.145), 2);
    // The face: a broad snub nose, and a full upper and lower lip below it.
    if (m < 0.1) {
      const u = abs(x);
      add(egg(x, q + 0.1, T + 0.11, 0.4, 0.42, 0.17), 3);
      melt(egg(x, q - 0.04, T - 0.02, 0.13, 0.12, 0.12), 0.06, 3);
      melt(limb(u, q, T, 0, -0.18, 0.03, 0.17, -0.2, 0.0, 0.065, 0.045), 0.03, 3);
      melt(limb(u, q, T, 0, -0.34, 0.02, 0.12, -0.32, 0.0, 0.065, 0.045), 0.03, 3);
      if (material() === 3) paint(min(line(u, q, 0, -0.25, 0.2, -0.265, 0.022), line(u, q, 0.05, -0.09, 0.15, -0.075, 0.02)), 5);
    }
    // A drip under the lip; freckles beside the eye and two pits by the chin.
    melt(tube(x, q, T, [0.02, -0.56, 0.02, 0.05, 0.03, -0.66, 0.02, 0.08, 0.03, -0.76, -0.02, 0.075]), 0.02, 4);
    if (dist() < 0.1) for (const [a, b, r] of SKANDAL_PITS) carve(ball(x - a, q - b, T - 0.02, r), 0.02, 0);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#17171f' } });

// --- 8o8keys: TT v1 ---------------------------------------------------------------------------------------
// A pillow of a creature crying in capitals: two sloping Ts for eyes, little horn ears, four fat toes over the front edge.

const TT_TOES = [[-0.76, 0.27], [-0.26, 0.24], [0.21, 0.24], [0.73, 0.27]];

model('e935253d', '8o8keys', 'TT v1', 'body earl earr tl tr', { earl: 'body', earr: 'earl', tl: 'body', tr: 'tl' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.28, 0.28, 0.3), 0);
  add(limb(abs(x), v, n, 0.68, 0.6, 0.02, 0.84, 0.8, 0.14, 0.25, 0.145), x < 0 ? 1 : 2);
  if (n > -0.2) {
    for (const [a, r] of TT_TOES) melt(limb(x, v, n, a * 0.98, -0.62, 0.22, a * 1.02, -0.8, 0.28, r * 0.85, r), 0.04, 0);
    if (n > 0.1) {
      raise(line(x, v, -0.82, 0.2, -0.22, 0.42, 0.125), 0.12, 3, 0.07);
      raise(line(x, v, -0.47, 0.25, -0.37, -0.34, 0.118), 0.11, 3, 0.07);
      raise(line(x, v, 0.2, 0.36, 0.8, 0.2, 0.125), 0.12, 4, 0.07);
      raise(line(x, v, 0.49, 0.25, 0.47, -0.17, 0.118), 0.11, 4, 0.07);
    }
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- 8o8keys: Brisé des Garçons ---------------------------------------------------------------------------
// An ordinary tall keycap with a flat heart stuck to its top: two almond eyes, and a crack zigzagging down from the cleft.

const BRISE_CRACK = [0.03, 0.5, -0.06, 0.24, 0.05, 0.14, -0.02, 0.0];

model('4980713d', '8o8keys', 'Brisé des Garçons', 'body top heart eye pupil crack', { top: 'body', eye: 'heart', pupil: 'eye', crack: 'heart' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.05, 1.04), 0);
  if (z > 0.8) {
    paint(rect(x, y - 0.04, 0.7, 0.7, 0.14), 1);
    const p = (x - 0.01) / 1.26, q = (y - 0.12) / 1.04, ap = abs(p);
    const h = smin(hypot(ap - 0.22, q - 0.17) - 0.25, poly(ap, q, [-0.2, 0.2, 0.2, 0.3, 0.42, 0.08, 0.24, -0.24, 0, -0.5, -0.2, -0.28]), 0.05);
    raise(h, 0.085, 2, 0.03);
    if (material() === 2 || h < 0.02) {
      let c = 9;
      for (let i = 2; i < BRISE_CRACK.length; i += 2) c = min(c, line(x, y, BRISE_CRACK[i - 2], BRISE_CRACK[i - 1], BRISE_CRACK[i], BRISE_CRACK[i + 1], 0.024));
      sink(c, 0.06, 5, 0.01);
      const ex = abs(x - 0.01) - 0.31, ey = y - 0.27 - 0.1 * ex, e = max(hypot(ex, ey + 0.13) - 0.245, hypot(ex, ey - 0.13) - 0.245);
      sink(e, 0.05, 3, 0.02);
      if (material() === 3) paint(hypot(ex, ey) - 0.085, 4);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Hello Caps: Pockey -----------------------------------------------------------------------------------
// A packet of chocolate sticks lying back on the key: rows of rounded sticks above, the box with its raised name below.

const POCKEY_WORD = [
  [-0.53, -0.18, [0, -1, 0, 1, 0.8, 0.9, 1, 0.45, 0.8, 0, 0, -0.1]], [-0.31, -0.19, [0.5, 0.65, 0.05, 0.3, 0.05, -0.45, 0.5, -0.8, 0.95, -0.45, 0.95, 0.3, 0.5, 0.65]],
  [-0.1, -0.17, [1, 0.6, 0.4, 0.7, 0.05, 0.2, 0.05, -0.4, 0.4, -0.8, 1, -0.7]], [0.1, -0.13, [0, 1.05, 0, -0.95, 0, -0.1, 0.9, 0.65, 0.2, 0.05, 1, -0.95]],
  [0.31, -0.15, [0.1, -0.05, 0.95, 0.1, 0.8, 0.65, 0.35, 0.7, 0.05, 0.1, 0.2, -0.6, 0.95, -0.65]], [0.53, -0.17, [0, 0.75, 0.45, -0.1, 1, 0.8, 0.45, -0.1, 0.15, -0.95]],
];
const pockeyWord = (x, v) => {
  let d = 9;
  for (const [a, b, p] of POCKEY_WORD) {
    const s = (x - a) / 0.15 + 0.5, t = (v - b) / 0.17;
    if (s < -0.6 || s > 1.6) continue;
    for (let i = 2; i < p.length; i += 2) d = min(d, line(s * 0.15, t * 0.17, p[i - 2] * 0.15, p[i - 1] * 0.17, p[i] * 0.15, p[i + 1] * 0.17, 0.036));
  }
  return d;
};

model('32157c5a', 'Hello Caps', 'Pockey', 'body stick word', { stick: 'body', word: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The box: a flat panel, its sides and foot bevelled away, on a plain rim.
  add(cap(x, y, z, 0.97, 0.04, 0, 0.26), 0);
  const front = max(n - 0.4, (n - 0.4 + 0.75 * (ax - 0.72)) * 0.8, (n - 0.4 - 0.55 * (v + 0.42)) * 0.876);
  add(smax(smax(cap(x, y, z, 0.86, 0.04, 0, 1.4), front, 0.07), v - 0.1, 0.03), 0);
  if (v > -0.3) {
    // Sticks, five deep rows of six, none quite as long as the next; the outer ones sit lower.
    const i = clamp(round(x / 0.3 + 2.5), 0, 5), side = i === 0 || i === 5 ? 0.12 : 0, j = clamp(round((0.2 - n - side) / 0.29), 0, 2);
    const p = x - 0.3 * (i - 2.5), q = n + side - 0.2 + 0.29 * j, tip = 0.76 + 0.07 * sin(i * 2.4 + j * 1.7) - (side && 0.05);
    add(max(hypot(p, q, max(v - tip, 0)) - 0.158, -0.3 - v), 1);
    add(max(box(x, v - 0.2, n + 0.15, 0.8, 0.5, 0.3, 0.1)), 1);
  }
  if (n > 0.2 && v < 0.12) raise(pockeyWord(x, v), 0.09, 2, 0.03);
  return max(dist(), -z);
}, { step: 0.6 });

// --- Hello Caps: Bongo Cat v1 -----------------------------------------------------------------------------
// The drumming cat as a rounded block: pointed ears on the corners, two small eyes, a mouth like a w, both paws up with
// their pads showing.

model('dbd073ea', 'Hello Caps', 'Bongo Cat v1', 'body ear inner eye paw pad lip', { ear: 'body', inner: 'ear', paw: 'body', pad: 'paw', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.2, 0.32, 0.3), 0);
  melt(egg(x, v - 0.22, n - 0.06, 0.74, 0.5, 0.36), 0.14, 0);
  // Ears, their inner side a flat triangle.
  const ev = (y - 0.36) * 0.5 + (z - 1.08) * 0.866, ed = (z - 1.08) * 0.5 - (y - 0.36) * 0.866, e = smax((abs(ax - 0.62 - 0.16 * ev) - 0.34 * (1 - ev / 0.66)) * 0.88, -ev - 0.15, 0.04);
  melt(smax(e, abs(ed + 0.03) - 0.11, 0.06), 0.05, 1);
  if (material() === 1) paint(max(e + 0.06, -ed - 0.02, 0.02 - ev), 2);
  if (n > 0) {
    // The upper face stands clear of the chin and ends in two round scallops.
    const lip = smin(hypot(ax - 0.125, v + 0.0) - 0.135, disc(x, v - 0.42, 0.74, 0.44), 0.1);
    if (lip < 0.1) {
      raise(lip, 0.08 * smooth(0.5, 0.0, v) * smooth(0.6, 0.22, ax), 0, 0.03);
      if (v < 0.0 && ax < 0.28) paint(max(-lip - 0.012, lip - 0.035), 6);
    }
    add(egg(ax - 0.41, v - 0.2, n - 0.45, 0.11, 0.125, 0.08), 3);
    // Paws, leaning out over the sides.
    const p = ax - 0.76, q = v + 0.27, m = n - 0.32;
    add(egg(p, q, m, 0.29, 0.28, 0.26), 4);
    if (m > 0) {
      add(egg(p, q + 0.1, m - 0.23, 0.115, 0.08, 0.06), 5);
      melt(egg(abs(p) - 0.075, q + 0.13, m - 0.215, 0.06, 0.06, 0.05), 0.02, 5);
      add(egg(abs(p) - 0.055, q - 0.045, m - 0.24, 0.045, 0.055, 0.045), 5);
      add(egg(abs(p) - 0.165, q + 0.015, m - 0.2, 0.045, 0.055, 0.045), 5);
    }
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#2c3038' } });

// --- ZellKey: CATLHU --------------------------------------------------------------------------------------
// Cthulhu as a cat, laid out flat on a square key: rimmed ears, a spine on the brow, a beard of fat feelers, and thick arms
// curling round the sides.

const CATLHU_EAR = [0.3, 0.52, 0.44, 0.76, 0.68, 0.9, 0.8, 0.68, 0.8, 0.34];
const CATLHU_BEARD = [[-0.39, -0.12, -0.49, -0.46, 0.125], [0.53, -0.12, 0.63, -0.44, 0.125], [-0.18, -0.06, -0.25, -0.65, 0.148], [0.32, -0.06, 0.39, -0.63, 0.148], [0.07, -0.02, 0.07, -0.8, 0.165]].map(([a, b, c, d, r]) => [a, b, 0.04, r * 0.8, (a + c) / 2, (b + d) / 2 + 0.03, 0.12, r, (a + 3 * c) / 4, (b + 3 * d) / 4, 0.1, r * 0.78, c, d, 0.05, 0.03]);
const CATLHU_ARMR = [0.84, 0.3, 0.0, 0.12, 0.95, 0.16, 0.05, 0.155, 0.94, -0.04, 0.08, 0.15, 0.84, -0.14, 0.09, 0.12];
const CATLHU_ARML = [-0.88, 0.32, 0.0, 0.12, -0.95, 0.1, 0.05, 0.155, -0.88, -0.1, 0.08, 0.15, -0.72, -0.18, 0.09, 0.105];
const CATLHU_CURLR = [0.36, -0.88, -0.02, 0.1, 0.72, -0.87, 0.02, 0.135, 0.95, -0.72, 0.05, 0.135, 0.94, -0.48, 0.08, 0.12, 0.74, -0.42, 0.09, 0.1, 0.68, -0.58, 0.07, 0.075];
const CATLHU_CURLL = [-0.1, -0.92, -0.04, 0.09, -0.6, -0.88, 0.01, 0.135, -0.9, -0.74, 0.05, 0.135, -0.93, -0.5, 0.08, 0.12, -0.74, -0.42, 0.09, 0.1, -0.64, -0.58, 0.07, 0.075];

model('df074bbd', 'ZellKey', 'CATLHU', 'body ear horn eye ring beard arm', { ear: 'body', ring: 'body', beard: 'body', arm: 'body' }, (x, y, z) => {
  // The top slopes a little towards the front: q runs up it, T comes out of it.
  const ax = abs(x), q = y * 0.97 + (z - 0.88) * 0.24, T = (z - 0.88) * 0.97 - y * 0.24;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.12, 0, 1.2), T, 0.12), 0);
  if (dist() > 0.7) return dist() - 0.4;
  if (T > -0.3) {
    melt(egg(x, q - 0.16, T + 0.06, 0.7, 0.62, 0.24), 0.12, 0);
    const e = poly(ax, q, CATLHU_EAR) - 0.05;
    if (e < 0.3) {
      melt(smax(e, abs(T - 0.02) - 0.13, 0.08), 0.06, 1);
      carve(max(e + 0.125, 0.03 - T), 0.07, 0);
    }
    add(egg(x - 0.02, q - 0.86, T - 0.14, 0.09, 0.11, 0.11), 2);
    melt(egg(x - 0.02, q - 0.54, T - 0.18, 0.105, 0.24, 0.12), 0.015, 2);
    melt(egg(x - 0.07, q + 0.08, T - 0.04, 0.5, 0.17, 0.17), 0.06, 0);
    melt(ring(ax - 0.43, q - 0.04, T - 0.11, 0.165, 0.05), 0.03, 4);
    add(ball(ax - 0.43, q - 0.04, T - 0.12, 0.15), 3);
    for (const p of CATLHU_BEARD) add(tube(x, q, T, p), 5);
    add(tube(x, q, T, x > 0 ? CATLHU_ARMR : CATLHU_ARML), 6);
    add(tube(x, q, T, x > 0.13 ? CATLHU_CURLR : CATLHU_CURLL), 6);
  }
  return max(dist(), -z);
}, { step: 0.75 });

// --- ZellKey: CHATVALIER ----------------------------------------------------------------------------------
// A cat in a knight's helmet: a peaked, slotted visor pushed up over the brow, a slotted chin guard, a scarf below, and
// round tired eyes in the gap.

const CHAT_EAR = [0.9, 0.36, 0.02, 0.075, 0.9, 0.62, 0.12, 0.08, 0.85, 0.84, 0.17, 0.075, 0.62, 0.84, 0.16, 0.075, 0.4, 0.76, 0.1, 0.065];
const CHAT_STUDS = [[0.92, 0.4, 0.13], [0.91, 0.6, 0.2], [0.87, 0.83, 0.24], [0.64, 0.84, 0.23]];

model('2d29a1be', 'ZellKey', 'CHATVALIER', 'body ear stud face eye pupil nose scarf slot', { ear: 'body', stud: 'ear', face: 'body', pupil: 'eye', scarf: 'body', slot: 'body' }, (x, y, z) => {
  // The top slopes towards the front: q runs up it, T comes out of it.
  const ax = abs(x), q = y * 0.955 + (z - 0.86) * 0.296, T = (z - 0.86) * 0.955 - y * 0.296;
  begin();
  add(smax(cap(x, y, z, 0.93, 0.12, 0, 1.3), T, 0.12), 0);
  if (dist() > 0.7) return dist() - 0.4;
  // The scarf: loose folds slung round the front and sides.
  if (q < 0.1) {
    const r = rect(x, y - 0.02, 0.98 - 0.08 * z, 0.98 - 0.08 * z, 0.2), drop = z - 0.36 - 0.2 * ax * ax - 0.1 * max(0, y + 0.6);
    add(smax(r - 0.05 - 0.045 * sin(drop * 19 + 2.6 * sin(x * 2.2 + 0.5)), abs(drop) - 0.27, 0.12) * 0.75, 7);
  }
  if (T > -0.4) {
    const low = 0.45 - 0.42 * ax, high = 0.94 - 0.5 * ax, chin = -0.47 + 0.24 * ax * ax, jaw = -0.84 + 0.34 * ax;
    if (q > 0.3) {
      carve(egg(ax - 0.68, q - 0.62, T - 0.1, 0.17, 0.2, 0.16), 0.06, 8);
      melt(tube(ax, q, T, CHAT_EAR), 0.03, 1);
      for (const [a, b, c] of CHAT_STUDS) add(ball(ax - a, q - b, T - c, 0.062), 2);
    }
    // The face in its gap: big eyes in soft sockets, a small muzzle.
    if (q < 0.6) {
      const gap = max(q - low, chin - q, ax - 0.86);
      carve(max(gap, -0.04 - T), 0.03, 3);
      add(smax(egg(x, q + 0.04, T + 0.14, 0.95, 0.68, 0.31), gap - 0.05, 0.03), 3);
      melt(ring(ax - 0.42, q + 0.09, T - 0.07, 0.235, 0.05), 0.06, 3);
      add(ball(ax - 0.42, q + 0.09, T - 0.07, 0.205), 4);
      if (material() === 4) paint(disc(ax - 0.42, q + 0.1, 0.09), 5);
      melt(egg(ax - 0.09, q + 0.33, T - 0.14, 0.12, 0.09, 0.08), 0.05, 3);
      add(egg(x, q + 0.22, T - 0.22, 0.095, 0.07, 0.07), 6);
    }
    // Visor: a ridge down the middle, falling away to the sides.
    const top = 0.34 - 0.14 * ax - 0.12 * max(0, q - 0.45);
    add(smax(max((low - q) * 0.92, (q - high) * 0.9, ax - 0.95), abs(T - top + 0.16) - 0.16, 0.05), 0);
    if (material() === 0 && T > 0 && q > 0) carve(max(abs(every(ax - 0.5, 4, 0.2)) - 0.032, low + 0.14 - q, q - high + 0.09, top - 0.06 - T), 0.02, 8);
    // Chin guard, hinged at the sides.
    if (q < 0.3) {
      const g = 0.18 - 0.1 * ax;
      add(smax(max(q - chin, jaw - q, ax - 0.97) * 0.9, abs(T - g + 0.16) - 0.16, 0.05), 0);
      if (material() === 0 && T > 0) carve(max(abs(every(x, 5, 0.14)) - 0.028, q - chin + 0.08, jaw + 0.1 - q, g - 0.05 - T), 0.015, 8);
      add(smax(rect(ax - 0.93, q + 0.1, 0.075, 0.32, 0.04), abs(T) - 0.12, 0.04), 0);
    }
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { nose: '#d83048' } });

// --- Bowbie: Domie ----------------------------------------------------------------------------------------
// A square little monster, mouth wide open, with four teeth above and four below, stub arms, two feet and a bow tie.

model('a8677091', 'Bowbie', 'Domie', 'body eye mouth tooth tie', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.34, 0.32, 0.16), 0);
  add(limb(ax, v, n, 0.86, -0.26, 0.02, 1.03, -0.32, 0.1, 0.14, 0.135), 0);
  if (n > 0) {
    melt(egg(ax - 0.42, v + 0.9, n - 0.28, 0.33, 0.17, 0.2), 0.03, 0);
    add(ball(ax - 0.47, v - 0.46, n - 0.33, 0.135), 1);
    sink(rect(x, v + 0.09, 0.52, 0.28, 0.05), 0.11, 2, 0.02);
    // Teeth: four hanging, four standing.
    const p = abs(every(x, 4, 0.235)), t = v + 0.09, h = 0.28 - abs(t);
    if (abs(t) < 0.3) add(max((p - 0.09 * (1 - h / 0.15)) * 0.86, -h - 0.02, h - 0.15, abs(n - 0.25) - 0.075), 3);
    raise(bowTie(x, v + 0.55, 0.19), 0.07, 4, 0.04);
    if (v < -0.4) add(ball(x, v + 0.55, n - 0.37, 0.055), 4);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#15131a', tooth: '#f8f4ee' } });

// --- Bowbie: Hannabie -------------------------------------------------------------------------------------
// A girl's head filling the key: a heavy straight fringe right down to big eyes, a small pointed chin, long hair that
// flares out at the bottom, scooped cat ears and a flower by the side.

const HANNABIE_FACE = [0, 0.1, 0.78, 0.1, 0.8, -0.38, 0.66, -0.64, 0.38, -0.88, 0, -1.04];

model('818b8bfc', 'Bowbie', 'Hannabie', 'body face eye lash shine mouth ear inner flower', { mouth: 'face', inner: 'ear', lash: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.32, 1.24, 0.14, 0.3), 0);
  // Ears: broad, round-tipped, hollow towards the front.
  const ev = (y - 0.42) * 0.5 + (z - 1.14) * 0.866, ed = (z - 1.14) * 0.5 - (y - 0.42) * 0.866, eu = ax - 0.68 - 0.22 * ev;
  const ear = smax(smax(disc(eu, ev - 0.06, 0.36, 0.42), (abs(eu) - 0.42 * (1 - ev / 0.7)) * 0.86, 0.16), -ev - 0.15, 0.06);
  if (ear < 0.4) { melt(smax(ear, abs(ed + 0.02) - 0.13, 0.1), 0.04, 6); carve(max(ear + 0.085, -0.02 - ed), 0.06, 7); }
  // Long hair spreading over the front corners.
  add(smax(rect(x, y + 0.02, 1.04 - 0.4 * z, 1.0 - 0.3 * z, 0.18), z - 0.12 - 0.42 * ax * ax, 0.08) * 0.85, 0);
  melt(limb(ax, y, z, 0.8, -0.3, 0.6, 0.98, -0.84, 0.16, 0.19, 0.14), 0.12, 0);
  if (n > -0.3) {
    add(smax(egg(x, v + 0.3, n - 0.08, 0.98, 0.92, 0.4), poly(sqrt(x * x + 0.012), v, HANNABIE_FACE), 0.1), 1);
    if (material() === 1 && dist() < 0.05) {
      // Eyes tucked under the fringe, with two bubbles of light.
      const e = disc(ax - 0.39, v + 0.32, 0.2, 0.165);
      paint(e, 3);
      paint(max(disc(ax - 0.39, v + 0.335, 0.175, 0.13)), 2);
      paint(min(disc(ax - 0.32, v + 0.3, 0.055, 0.055), disc(ax - 0.45, v + 0.38, 0.04, 0.04)), 4);
      paint(disc(x, v + 0.77 - 1.2 * x * x, 0.1, 0.035), 5);
    }
    // Fringe, cut straight, and a lock down either side.
    add(smax(egg(x, v - 0.1, n - 0.06, 0.95, 0.82, 0.5), -0.15 - v, 0.05), 0);
    melt(tube(ax, v, n, [0.83, 0.1, 0.2, 0.15, 0.87, -0.3, 0.24, 0.12, 0.9, -0.66, 0.12, 0.1]), 0.06, 0);
    if (material() === 0 && dist() < 0.05 && v > -0.13) swell(-0.022 * smooth(0.85, 1, sin(ax * 30 + 2.5 * noise(x * 3, v * 2, 1, 5))) * smooth(0.7, 0.3, v));
    const fx = x - 0.95, fv = v + 0.24, fn = n - 0.32, r = hypot(fx, fv);
    if (r < 0.4) { const s = PI / 2.5, a = atan2(fv, fx), b = a - s * round(a / s); add(egg(r * cos(b) - 0.09, r * sin(b), fn, 0.085, 0.065, 0.06), 8); }
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { shine: '#ffffff', flower: '#f4d8e0' } });

// --- RADcaps: Pando ------------------------------------------------------------------------------------
// A panda's round face pressed into a block of fur: two ears folded over the corners, long sad patches round the eyes.

model('358359fd', 'RADcaps', 'Pando', 'body face ear patch eye nose', { face: 'body', ear: 'body', eye: 'patch', nose: 'patch' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.18, 0.16, 0.2), 0);
  if (n < 0.3) melt(egg(x, v - 0.78, n - 0.02, 0.46, 0.28, 0.3), 0.1, 0);
  // Tufts of fur all round the block.
  if (dist() < 0.08) {
    const g = noise(x * 12, y * 12, z * 3.5, 3), e = noise(x * 19, y * 19, z * 6, 5);
    swell((0.075 * (g - 0.5) + 0.03 * (e - 0.5)) * smooth(0.02, 0.2, z));
  }
  if (n > -0.4) {
    melt(egg(x, v + 0.03, n - 0.06, 0.9, 0.8, 0.48), 0.05, 1);
    if (n > 0) {
      melt(egg(x, v + 0.34, n - 0.42, 0.36, 0.27, 0.22), 0.12, 1);
      melt(egg(ax - 0.42, v + 0.36, n - 0.3, 0.3, 0.24, 0.2), 0.14, 1);
      // Patches: long ovals that hang outwards, the eye a bump in the middle of each.
      const p = (ax - 0.41) * 0.94 + (v - 0.03) * 0.34, q = (v - 0.03) * 0.94 - (ax - 0.41) * 0.34, e = disc(p, q, 0.215 - 0.09 * q, 0.36);
      sink(e, 0.06, 3, 0.025);
      if (e < 0.05) { swell(e < 0 && material() === 3 ? 0.03 * (noise(x * 12, v * 12, 1, 4) - 0.5) : 0); melt(egg(p, q + 0.02, n - 0.42, 0.1, 0.13, 0.08), 0.05, 4); }
      add(smax(poly(ax, v, [0, -0.25, 0.17, -0.25, 0.15, -0.31, 0, -0.47]) - 0.03, abs(n - 0.62) - 0.06, 0.04), 5);
      sink(min(line(ax, v, 0, -0.48, 0, -0.55, 0.014), line(ax, v, 0, -0.55, 0.17, -0.58, 0.016)), 0.03, 1, 0.015);
    }
    // Ears folded forwards.
    const p = (ax - 0.66) * 0.76 - (v - 0.7) * 0.65, q = (v - 0.7) * 0.76 + (ax - 0.66) * 0.65;
    add(egg(p, q, n - 0.24, 0.36, 0.24, 0.21), 2);
    carve(max(egg(p + 0.02, q + 0.24, n - 0.42, 0.24, 0.13, 0.12), 0.24 - n), 0.05);
  }
  return dist();
}, { step: 0.6 });

// --- RADcaps: ESC ----------------------------------------------------------------------------------------
// A plain key with straight sides and a scooped top, cast for its colors.

model('25ecba3e', 'RADcaps', 'ESC', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.61, 0.05, 0.075, 1.04), 0);
  paint(0.98 - z, 1);
  return dist();
}, { step: 0.85 });

// --- Just Another Keymaker: Croakey ----------------------------------------------------------------------
// A squat frog filling the key: shiny black eyes set wide apart, a broad snout, its fingers tucked under the chin.

model('abaa7c59', 'Just Another Keymaker', 'Croakey', 'body eye chin', { chin: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.84, 0.34, 0, 0.84), 0);
  // Back: a hump that falls away behind, folded where the hind legs join it.
  melt(egg(x, y - 0.26, z - 0.7, 0.76, 0.68, 0.5), 0.14, 0);
  melt(limb(ax, y, z, 0.86, 0.6, 0.3, 0.96, -0.02, 0.4, 0.2, 0.17), 0.04, 0);
  melt(egg(ax - 1.0, y - 0.12, z - 0.08, 0.14, 0.26, 0.11), 0.03, 0);
  if (n > -0.3) {
    // Head: as wide as the key, eyes on two swellings, the snout pushed forwards.
    melt(egg(x, v + 0.12, n - 0.12, 0.92, 0.46, 0.38), 0.08, 0);
    melt(egg(x, v + 0.28, n - 0.34, 0.66, 0.36, 0.33), 0.1, 0);
    // The lip arches over a dark hollow; arms and round fingertips on either side of it.
    if (n > 0 && z > 0.05) carve(max(disc(x, v + 1.02, 0.36, 0.31), 0.3 - n, 0.03 - z), 0.03, 2);
    melt(limb(ax, v, n, 1.0, -0.26, -0.1, 0.9, -0.62, 0.12, 0.13, 0.13), 0.04, 0);
    add(egg(ax - 0.4, v + 0.7, n - 0.5, 0.155, 0.14, 0.13), 0);
    add(egg(ax - 0.68, v + 0.66, n - 0.43, 0.135, 0.145, 0.13), 0);
    add(egg(ax - 0.92, v + 0.46, n - 0.28, 0.12, 0.16, 0.14), 0);
    carve(ball(ax - 0.16, v + 0.12, n - 0.68, 0.075), 0.02, 2);
    melt(egg(ax - 0.56, v - 0.2, n - 0.3, 0.31, 0.31, 0.25), 0.05, 0);
    add(ball(ax - 0.56, v - 0.2, n - 0.45, 0.255), 1);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#26222a' } });

// --- KeyCravings: Uruk-Key / Mono Series -----------------------------------------------------------------
// The orc cast in one color: a square plate, horns at the temples and on the crown, a stitched cross over one eye,
// a snub nose and a broad jaw with the lip pushed up in front.

const urukMonoC = cos(0.22), urukMonoS = sin(0.22);

model('1c50740f', 'KeyCravings', 'Uruk-Key / Mono Series', 'body plate shade horn eye', { plate: 'body', shade: 'body', horn: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * urukMonoC + (z - 0.5) * urukMonoS, n = (z - 0.5) * urukMonoC - y * urukMonoS;
  begin();
  add(cap(x, y, z, 0.98, 0.05, 0, 0.28), 1);
  if (z > 0.05) {
    // Skull, cheeks and jaw as one smooth mask, with folds over a high forehead.
    melt(egg(x, v - 0.22, n + 0.02, 0.77, 0.72, 0.52), 0.06, 0);
    melt(box(x, v + 0.46, n + 0.04, 0.76, 0.44, 0.46, 0.34), 0.14, 0);
    if (dist() < 0.06 && v > 0.12) swell(0.024 * sin(v * 22 - 5 * ax * ax + 1.2) * smooth(0.12, 0.25, v));
    add(tube(ax, v, n, [0.76, 0.2, 0.12, 0.17, 0.92, 0.32, 0.4, 0.15, 0.96, 0.46, 0.64, 0.04]), 3);
    add(tube(ax, v, n, [0.46, 0.64, 0.1, 0.16, 0.56, 0.76, 0.38, 0.13, 0.58, 0.9, 0.64, 0.03]), 3);
    if (dist() > 0.55) return dist() - 0.4;
    // Cheeks folding out into ragged ears, hollow below the eye.
    melt(limb(ax, v, n, 0.52, -0.46, 0.12, 0.98, -0.1, 0.16, 0.22, 0.06), 0.12, 0);
    carve(limb(ax, v, n, 0.66, -0.4, 0.5, 0.94, -0.16, 0.34, 0.13, 0.06), 0.05, 2);
    if (n > 0) {
      const p = (ax - 0.42) * 0.97 + (v + 0.12) * 0.24, q = (v + 0.12) * 0.97 - (ax - 0.42) * 0.24;
      carve(egg(p, q - 0.01, n - 0.52, 0.36, 0.22, 0.22), 0.03, 2);
      add(egg(p, q + 0.02, n - 0.4, 0.31, 0.165, 0.17), 4);
      melt(tube(ax, v, n, [0.0, 0.0, 0.52, 0.08, 0.36, 0.14, 0.51, 0.09, 0.72, 0.2, 0.3, 0.07]), 0.05, 0);
      melt(box(x, v + 0.42, n - 0.3, 0.4, 0.2, 0.2, 0.14), 0.08, 0);
      add(tube(x, v, n, [0, -0.08, 0.54, 0.09, 0, -0.22, 0.62, 0.115, 0, -0.36, 0.54, 0.05]), 0);
      carve(egg(ax - 0.055, v + 0.24, n - 0.73, 0.032, 0.07, 0.06), 0.015, 2);
      // Broad jaw thrust out in front, two tusks standing up behind the lip.
      carve(tube(ax, v, n, [0, -0.6, 0.52, 0.05, 0.56, -0.58, 0.44, 0.06]), 0.03, 2);
      melt(tube(ax, v, n, [0, -0.82, 0.44, 0.17, 0.46, -0.81, 0.4, 0.18, 0.74, -0.7, 0.14, 0.17]), 0.03, 0);
      add(tube(ax, v, n, [0.34, -0.72, 0.52, 0.14, 0.36, -0.5, 0.6, 0.115, 0.32, -0.22, 0.66, 0.035]), 3);
      // A crease up the forehead, and the stitches.
      sink(tube(x, v, 0, [-0.1, 0.14, 0, 0.02, -0.16, 0.34, 0, 0.03, -0.08, 0.6, 0, 0.015]), 0.05, 2, 0.03);
      raise(min(line(x, v, 0.2, 0.3, 0.52, 0.52, 0.045), line(x, v, 0.24, 0.56, 0.46, 0.26, 0.045)), 0.05, 0, 0.02);
    }
  }
  return dist();
}, { step: 0.6 });

// --- KeyLabs Keycaps: Wyvern -----------------------------------------------------------------------------
// A dragon's skull laid sideways across a block of scales: snout and fangs on the left, the eye still in its socket,
// the hinge of the jaw hanging low on the right, a lumpy crest behind.

const WYVERN_SKULL = [-1.0, -0.14, -0.62, -0.2, -0.24, -0.26, 0.0, -0.18, 0.22, -0.2, 0.42, -0.38, 0.6, -0.66, 0.82, -0.76, 1.02, -0.64, 1.08, -0.3, 1.02, 0.18, 0.84, 0.56, 0.42, 0.8, -0.1, 0.84, -0.6, 0.72, -0.9, 0.46, -1.04, 0.12];
const WYVERN_TEETH = [[-0.92, 0.1, 0.2, 0.28], [-0.72, 0.11, 0.24, 0.38], [-0.51, 0.11, 0.23, 0.42], [-0.24, 0.14, 0.38, 0.45]];

model('3a7bab0d', 'KeyLabs Keycaps', 'Wyvern', 'body skull crest tooth eye hollow', { skull: 'body', crest: 'skull', tooth: 'skull', hollow: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.14, 0.1, 0.2), 0);
  // Pebbled skin.
  if (dist() < 0.05 && v < 0.2) {
    const side = x > 0.8 && x > -y, u = (side ? y : x) * 8.2, w = (side ? z * 1.2 : v) * 8.6, r = round(w), a = u + 0.5 * (r & 1);
    swell(0.032 * smooth(0.5, 0.1, hypot(a - round(a), w - r)) * smooth(0.05, 0.16, z));
  }
  // The far side of the skull, and the crest: uneven lumps folded together along the middle of the head.
  if (z > 0.5) {
    paint(0.8 - z, 1);
    melt(egg(x + 0.4, y - 0.2, z - 0.86, 0.62, 0.64, 0.33), 0.12, 1);
    let c = egg(x + 0.02, y - 0.3, z - 1.18, 0.32, 0.3, 0.24);
    c = smin(c, egg(x - 0.42, y - 0.36, z - 1.12, 0.36, 0.36, 0.3), 0.05);
    c = smin(c, egg(x - 0.76, y - 0.5, z - 0.94, 0.28, 0.36, 0.3), 0.05);
    c = smin(c, egg(x - 0.3, y - 0.68, z - 0.98, 0.42, 0.26, 0.26), 0.05);
    add(c, 2);
  }
  if (n > -0.5) {
    const o = poly(x, v, WYVERN_SKULL);
    if (o > 0.5) return min(dist(), o - 0.2);
    // The top of the skull falls away behind a ridge.
    add(smax(o, abs(n - 0.02 + 0.55 * max(0, v - 0.42) + 0.1 * x * x) - 0.4, 0.2), 1);
    if (n > 0) {
      melt(tube(x, v, n, [-0.9, 0.2, 0.32, 0.06, -0.5, 0.36, 0.45, 0.085, 0.0, 0.44, 0.47, 0.095, 0.5, 0.4, 0.45, 0.09, 0.88, 0.16, 0.36, 0.07]), 0.06, 1);
      melt(tube(x, v, n, [0.02, -0.12, 0.42, 0.06, 0.36, -0.22, 0.42, 0.065, 0.52, -0.46, 0.38, 0.06]), 0.05, 1);
      // Openings: one before the eye, the socket, a long one in the hinge.
      sink(poly(x, v, [-0.28, 0.16, -0.06, 0.26, 0.02, 0.08, -0.08, -0.02]) - 0.03, 0.15, 5, 0.04);
      melt(hypot(hypot(x - 0.32, v - 0.08) - 0.23, n - 0.42) - 0.05, 0.05, 1);
      carve(egg(x - 0.32, v - 0.08, n - 0.44, 0.185, 0.185, 0.22), 0.03, 5);
      add(ball(x - 0.32, v - 0.08, n - 0.36, 0.13), 4);
      const p = (x - 0.8) * 0.94 + (v + 0.32) * 0.3, q = (v + 0.32) * 0.94 - (x - 0.8) * 0.3;
      sink(disc(p, q, 0.15, 0.24), 0.13, 5, 0.06);
      // Nostril high on the snout.
      carve(limb(x, v, n, -0.86, 0.36, 0.36, -0.72, 0.46, 0.38, 0.03, 0.045), 0.02, 5);
      sink(min(line(x, v, -0.98, 0.1, -0.5, 0.12, 0.016), line(x, v, -0.5, 0.12, -0.34, -0.12, 0.018)), 0.04, 1, 0.03);
      for (const [a, r, l, h] of WYVERN_TEETH) add(limb(x, v, n, a, -0.17, h - 0.06, a - 0.02, -0.2 - l, h, r, 0.03), 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8a020' } });

// --- T-Lab: Mooe -----------------------------------------------------------------------------------------
// A cow sitting up on its own key: a wide split muzzle, banded horns, a curl on the forehead, four hooves held round a
// big shiny udder and a cross-stitched button at the hem.

model('fa1d10e5', 'T-Lab', 'Mooe', 'body patch horn band hair eye glint muzzle udder teat hoof button', { patch: 'body', band: 'horn', hair: 'horn', teat: 'horn', button: 'hair', hoof: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.22, 1.1, 0.1, 0.2), 0);
  melt(box(x, v - 0.36, n - 0.02, 0.93, 0.56, 0.42, 0.34), 0.1, 0);
  if (dist() > 0.95) return dist() - 0.65;
  // Horns stand straight up from the corners and hook inwards.
  if (z > 0.8) {
    const h = tube(ax, v, n, [0.76, 0.66, 0.2, 0.2, 0.88, 0.83, 0.32, 0.16, 0.93, 0.95, 0.42, 0.105, 0.87, 1.1, 0.54, 0.02]), k = v + 0.6 * n;
    add(h, k > 1.12 ? 2 : k > 0.98 ? 3 : 4);
    if (y > -0.2) {
      add(egg(x + 0.02, v - 0.86, n - 0.3, 0.22, 0.15, 0.17), 4);
      add(egg(x - 0.06, v - 0.94, n - 0.42, 0.15, 0.11, 0.13), 4);
    }
  }
  // Ears laid flat on the sides.
  if (ax > 0.7) add(egg(ax - 0.93, (y + 0.02) * 0.9 + (z - 0.72) * 0.44, (z - 0.72) * 0.9 - (y + 0.02) * 0.44, 0.075, 0.13, 0.2), 10);
  if (n > 0) {
    // Eyes.
    raise(disc(ax - 0.46, v - 0.42, 0.18, 0.18), 0.012, 1, 0.02);
    add(egg(ax - 0.46, v - 0.42, n - 0.42, 0.125, 0.14, 0.08), 5);
    paint(min(ball(ax - 0.48, v - 0.47, n - 0.49, 0.045), ball(ax - 0.44, v - 0.36, n - 0.49, 0.025)), 6);
    // Muzzle: a dome with a flat lip, split down the middle.
    add(smax(egg(x, v + 0.2, n - 0.36, 0.73, 0.49, 0.36), -v - 0.36, 0.08), 7);
    if (material() === 7) { sink(abs(x + 0.03 * sin(v * 9)) - 0.018, 0.09, 7, 0.02); sink(disc(ax - 0.42, v + 0.06, 0.06, 0.065), 0.06, 5, 0.02); }
    // Udder.
    add(egg(x, v + 0.7, n - 0.26, 0.6, 0.41, 0.42), 8);
    add(limb(ax, v, n, 0.3, -0.56, 0.5, 0.36, -0.55, 0.78, 0.085, 0.095), 9);
    add(limb(ax, v, n, 0.28, -0.86, 0.46, 0.33, -0.86, 0.58, 0.085, 0.095), 9);
    // Arms and legs.
    for (const [a, b, c] of [[0.76, -0.38, 0.4], [0.76, -0.78, 0.32]]) {
      melt(limb(ax, v, n, 0.88, b - 0.02, 0.0, a, b, c - 0.1, 0.16, 0.14), 0.04, 0);
      add(egg(ax - a, v - b, n - c, 0.145, 0.135, 0.16), 10);
      if (material() === 10) sink(abs(ax - a + 0.4 * (v - b)) - 0.014, 0.05, 10, 0.02);
    }
  }
  if (y < -0.7 && z < 0.5) {
    raise(disc(x - 0.02, z - 0.2, 0.13, 0.12), 0.045, 11, 0.03);
    if (material() === 11) sink(min(line(x - 0.02, z - 0.2, -0.07, -0.06, 0.07, 0.06, 0.014), line(x - 0.02, z - 0.2, -0.07, 0.06, 0.07, -0.06, 0.014)), 0.03, 11, 0.01);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1b191d', glint: '#f6f3f0' } });

// --- Unknown Keycaps: Poser “IceyBone” -------------------------------------------------------------------
// The Poser cast in ice: a knitted dome with bone-white piping and a label, a stitched visor turned up over it,
// blank round eyes behind clear glasses, tongue out, hands in wide sleeves.

model('2fdc0e9a', 'Unknown Keycaps', 'Poser “IceyBone”', 'body hat strap brim glass eye stache hand sleeve tongue', { strap: 'eye', brim: 'hat', glass: 'body', stache: 'body', hand: 'body', sleeve: 'body', tongue: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.34, 0, 1.02), n - 0.2, 0.3), 0);
  if (dist() > 0.9) return dist() - 0.6;
  if (dist() < 0.04) swell(0.016 * sin(x * 24 + y * 9) * sin(z * 25 + y * 19));
  if (z > 0.1) {
    add(egg(x, v + 0.22, n - 0.06, 0.8, 0.78, 0.46), 0);
    const dome = smax(smax(egg(x, v - 0.42, n + 0.06, 0.93, 0.66, 0.68), 0.26 - v, 0.08), n - 0.5 + 0.35 * (v - 0.4), 0.2);
    add(dome, 1);
    if (dome < 0.07 && material() === 1) {
      // Piping from front to back, a flat label, and knitted rows between them.
      const c = min(abs(x - 0.02), abs(x + 0.8), abs(x - 0.84)), t = max(abs(x + 0.45) - 0.18, 0.5 - v);
      if (c < 0.055) { swell(0.05 * sqrt(1 - (c / 0.055) ** 2)); paint(-1, 2); } else if (t < 0) { swell(0.035); paint(-1, 2); } else swell(0.02 * sin(x * 38) * sin((v - n) * 24));
    }
    add(smax(rect(x - 0.03, v - 0.44 + 0.04 * x, 0.95, 0.19, 0.07), abs(n - 0.52 + 0.1 * x * x) - 0.13, 0.05), 3);
    if (material() === 3 && n > 0.4) sink(max(abs(rect(x - 0.03, v - 0.44 + 0.04 * x, 0.88, 0.125, 0.04)) - 0.014, abs(every(abs(x) > 0.85 ? v : x, 13, 0.15)) - 0.05), 0.03, 3, 0.01);
    if (n > 0) {
      const p = ax - 0.4, q = v + 0.06;
      add(egg(p, q, n - 0.44, 0.225, 0.22, 0.18), 5);
      add(smax(abs(rect(p, q + 0.01, 0.37, 0.29, 0.18)) - 0.05, abs(n - 0.54 + 0.18 * ax * ax) - 0.07, 0.04), 4);
      add(limb(x, v, n, -0.06, 0.02, 0.6, 0.06, 0.02, 0.6, 0.06), 4);
      add(ball(ax - 0.9, v - 0.08, n - 0.44, 0.1), 4);
      // Nose, moustache and beard round an open mouth, tongue.
      melt(egg(x, v + 0.31, n - 0.52, 0.085, 0.13, 0.13), 0.04, 0);
      melt(egg(ax - 0.09, v + 0.4, n - 0.52, 0.07, 0.05, 0.08), 0.03, 0);
      const m = min(tube(ax, v, n, [0, -0.52, 0.54, 0.095, 0.2, -0.55, 0.51, 0.11, 0.42, -0.68, 0.4, 0.075]), egg(x, v + 0.76, n - 0.4, 0.4, 0.18, 0.14));
      add(m - (m < 0.04 ? 0.018 * sin(x * 36) * sin(v * 30) : 0), 6);
      add(egg(x + 0.02, v + 0.77, n - 0.54, 0.12, 0.17, 0.08), 9);
    }
    // Wide sleeves open towards the front, a hand standing in each.
    if (ax > 0.4) {
      const u = limb(ax, v, n, 0.84, -0.96, 0.0, 0.84, -0.64, 0.42, 0.2, 0.31), cut = (v + 0.6) * 0.1 + (n - 0.56);
      add(max(u, cut), 8);
      carve(limb(ax, v, n, 0.84, -0.66, 0.42, 0.84, -0.62, 0.8, 0.22, 0.24), 0.02, 8);
      add(egg(ax - 0.84, v + 0.7, n - 0.38, 0.19, 0.12, 0.15), 7);
      add(limb(every(ax - 0.84, 4, 0.1), v, n, 0, -0.68, 0.42, 0, -0.48 - 0.9 * (ax - 0.84) ** 2, 0.52, 0.06, 0.054), 7);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f2ee' } });

// --- Zouabi Co.: Flying Bison ----------------------------------------------------------------------------
// A woolly sky bison: a heart on the forehead, two stub horns, dot eyes under the fringe and a snout on top of a wide
// padded muzzle.

model('ae1a1c2f', 'Zouabi Co.', 'Flying Bison', 'body face horn heart eye nose muzzle', { face: 'body', nose: 'horn', heart: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.1, 0.12, 0.26), 0);
  // The woolly crown hangs over the face.
  melt(egg(x, v - 0.5, n - 0.06, 0.92, 0.58, 0.56), 0.12, 0);
  if (dist() < 0.05) swell(0.05 * (noise(x * 15, y * 9, z * 6, 6) - 0.5));
  if (n > -0.3) {
    add(limb(ax, v, n, 0.7, 0.82, 0.16, 0.76, 1.12, 0.26, 0.19, 0.06), 2);
    if (n > 0) {
      // Bare face below the fringe.
      add(egg(x, v + 0.12, n - 0.12, 0.8, 0.44, 0.36), 1);
      melt(tube(ax, v, n, [0, 0.24, 0.52, 0.09, 0.44, 0.22, 0.46, 0.09, 0.8, 0.0, 0.26, 0.09]), 0.08, 0);
      add(egg(ax - 0.52, v + 0.05, n - 0.46, 0.125, 0.135, 0.09), 4);
      const o = rect(x, v + 0.56, 0.84, 0.3, 0.16);
      add(smax(o, abs(n - 0.3 + 0.2 * x * x) - 0.26, 0.14), 6);
      add(egg(x, v + 0.15, n - 0.53, 0.34, 0.2, 0.18), 5);
      carve(egg(ax - 0.12, v + 0.17, n - 0.7, 0.045, 0.05, 0.05), 0.02, 5);
      // Heart.
      const h = v - 0.62;
      raise(min(hypot(ax - 0.15, h - 0.08) - 0.18, poly(ax, h, [-0.1, -0.2, 0, -0.3, 0.3, 0.0, 0.16, 0.12, -0.1, 0.12])), 0.08, 3, 0.05);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a1d' } });

// --- jankycaps: Infinite Topo ----------------------------------------------------------------------------
// A survey map cut into the top of a key: hills and hollows stepped along their contour lines, running off every edge.

const topoLand = (x, y) => 2.7 + 3.6 * Math.exp(-((x - 0.2) ** 2 / 0.13 + (y - 0.24) ** 2 / 0.1)) + 2.9 * Math.exp(-((x + 0.3) ** 2 / 0.07 + (y + 0.42) ** 2 / 0.05))
  - 2.4 * Math.exp(-((x + 0.62) ** 2 + (y - 0.52) ** 2) / 0.16) - 2.3 * Math.exp(-((x - 0.52) ** 2 + (y + 0.46) ** 2) / 0.12) + 1.1 * sin(x * 4.4 + 2.6 * y + 1.2) * cos(y * 3.6 - 0.6);

model('cc7727f0', 'jankycaps', 'Infinite Topo', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  const c = cap(x, y, z, 0.67, 0.05, 0, 1.4);
  if (z < 0.6 || c > 0.3) { add(max(c, z - 1.2), 0); return dist() * 0.95; }
  const f = topoLand(x, y), k = floor(f), roof = (z - 0.78 - 0.075 * (k + smooth(0, 0.18, f - k))) * 0.55;
  add(smax(c, roof, 0.03), 0);
  paint(c - roof - 0.01, 1);
  return dist();
}, { step: 0.6 });

// --- Keysense: Boggo ------------------------------------------------------------------------------------
// A snowboarding ox: mirrored goggles strapped over a mop of curls, small horns, a ring in the nose, a heavy sulking jaw,
// and a sheepskin collar standing up round it.

model('a9695aa', 'Keysense', 'Boggo', 'body trim hair horn strap frame lens face muzzle ring fur eye crease', { trim: 'body', strap: 'frame', muzzle: 'face', eye: 'face', crease: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.18, 1.02, 0.02, 0.2), 0);
  if (z < 0.4) { swell(z < 0.18 ? 0.02 : 0); paint(z - 0.17, 1); }
  // Head.
  add(egg(x, v - 0.1, n - 0.02, 0.88, 0.82, 0.5), 7);
  if (dist() > 0.9) return dist() - 0.65;
  // Curls combed back from the goggles.
  const q = egg(x, v - 0.7, n - 0.06, 0.94, 0.4, 0.56);
  if (q < 0.12) {
    const w = 3.4 * hypot(ax - 0.28, v - 0.72) * 6 + 2.2 * noise(x * 3, v * 3, n * 3, 4) + atan2(v - 0.72, ax - 0.28);
    melt(q - 0.05 * (abs(sin(w)) - 0.5), 0.03, 2);
  } else add(q - 0.05, 2);
  // Strap round the back of the head.
  add(smax(egg(x, v - 0.1, n - 0.02, 0.97, 0.9, 0.56), abs(v - 0.36) - 0.15, 0.05), 4);
  if (material() === 4 && dist() < 0.05) swell(0.012 * sin(y * 30 + ax * 22));
  if (n > -0.2) {
    add(tube(ax, v, n, [0.7, 0.74, 0.26, 0.16, 0.8, 0.94, 0.34, 0.13, 0.82, 1.14, 0.44, 0.04]), 3);
    // Drooping ears.
    add(tube(ax, v, n, [0.8, 0.16, 0.22, 0.1, 0.96, 0.02, 0.24, 0.12, 0.98, -0.2, 0.22, 0.05]), 7);
  }
  if (n > 0) {
    // Heavy square jaw: a thick lip over a mouth pulled down at the ends, and a cleft chin.
    add(box(x, v + 0.4, n - 0.36, 0.67, 0.4, 0.38, 0.28), 8);
    melt(egg(x, v + 0.2, n - 0.56, 0.58, 0.22, 0.24), 0.1, 8);
    melt(egg(ax - 0.18, v + 0.64, n - 0.54, 0.25, 0.18, 0.2), 0.07, 8);
    sink(min(line(ax, v, 0, -0.41, 0.3, -0.42, 0.024), line(ax, v, 0.3, -0.42, 0.64, -0.6, 0.026)), 0.07, 12, 0.02);
    // Eyes glaring out from under the goggles.
    add(egg((ax - 0.5) * 0.95 + (v - 0.07) * 0.3, (v - 0.07) * 0.95 - (ax - 0.5) * 0.3, n - 0.5, 0.17, 0.075, 0.1), 11);
    melt(tube(ax, v, n, [0.36, -0.06, 0.52, 0.05, 0.56, -0.05, 0.48, 0.055, 0.72, -0.12, 0.34, 0.05]), 0.04, 7);
    // Nose and ring.
    melt(egg(x, v - 0.02, n - 0.64, 0.24, 0.14, 0.2), 0.08, 8);
    melt(egg(ax - 0.31, v + 0.04, n - 0.66, 0.17, 0.14, 0.19), 0.04, 8);
    carve(egg(ax - 0.2, v + 0.11, n - 0.84, 0.07, 0.06, 0.08), 0.03, 8);
    add(tube(ax, v, n, [0, -0.2, 0.88, 0.085, 0.16, -0.17, 0.86, 0.075, 0.25, -0.08, 0.78, 0.045]), 9);
    // Goggles: a deep frame arched over the nose.
    const o = smax(rect(x, v - 0.42, 0.76, 0.27, 0.13), 0.27 - hypot(x * 0.62, v - 0.02), 0.08), k = n - 0.56 + 0.22 * x * x;
    add(smax(o, abs(k) - 0.17, 0.06), 5);
    carve(smax(o + 0.085, 0.1 - k, 0.03), 0.02, 6);
  }
  // Sheepskin collar spread round the jaw, the jacket's edge folded over below it.
  if (v < 0.2) {
    const lap = -0.98 + 0.4 * ax * ax;
    const f = smax(smax(egg(x, v + 0.24, n - 0.04, 1.08, 0.94, 0.5), v + 0.1 - 0.12 * ax, 0.08), (lap - v) * 0.7, 0.05);
    add(f - (f < 0.05 ? 0.045 * (noise(x * 12, v * 12, n * 12, 8) - 0.4) : 0), 10);
    add(tube(ax, v, n, [1.05, -0.24, -0.16, 0.09, 0.98, -0.54, 0.06, 0.13, 0.72, -0.86, 0.22, 0.13, 0.36, -1.0, 0.32, 0.05]), 0);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#eceae6' } });

// --- Krap Shop: Capt Sachi ------------------------------------------------------------------------------
// A little rodent pilot: goggles as big as the head on a padded hood, buck teeth in a pleased smile, flaps at the sides.

model('bd2abe0d', 'Krap Shop', 'Capt Sachi', 'body ring lens pupil face nose teeth flap', { ring: 'body', flap: 'body', nose: 'face', pupil: 'lens', teeth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.12, 0.18, 0.24), 0);
  // Padded hood with a seam over the middle and round ears at the corners.
  melt(egg(x, v - 0.42, n - 0.04, 0.88, 0.6, 0.5), 0.1, 0);
  melt(egg(ax - 0.72, v - 0.78, n - 0.06, 0.24, 0.25, 0.22), 0.06, 0);
  if (dist() < 0.05 && v > 0.3) swell(-0.035 * smooth(0.05, 0.0, ax));
  // Side flaps.
  if (ax > 0.7) add(box(ax - 0.95, y + 0.1, z - 0.56, 0.07, 0.2, 0.24, 0.07), 7);
  if (n > 0) {
    // Face in a wide opening.
    const o = rect(x, v + 0.5, 0.78, 0.38, 0.26);
    melt(hypot(o - 0.02, n - 0.3) - 0.1, 0.06, 0);
    carve(max(o, 0.2 - n), 0.04, 0);
    if (o < 0.04) {
      add(smax(egg(x, v + 0.5, n - 0.12, 0.96, 0.6, 0.32), o, 0.02), 4);
      melt(egg(ax - 0.27, v + 0.5, n - 0.3, 0.3, 0.2, 0.2), 0.12, 4);
      sink(min(line(ax, v, 0, -0.42, 0, -0.56, 0.018), line(ax, v, 0, -0.56, 0.2, -0.63, 0.026), line(ax, v, 0.2, -0.63, 0.44, -0.5, 0.024)), 0.07, 4, 0.02);
      add(box(ax - 0.065, v + 0.68, n - 0.48, 0.062, 0.1, 0.07, 0.025), 6);
    }
    add(egg(x, v + 0.32, n - 0.52, 0.12, 0.1, 0.12), 5);
    // Goggles: two fat rings with a deep well in each.
    const r = hypot(ax - 0.47, v - 0.14), k = n - 0.52 + 0.12 * ax;
    add(smax(r - 0.46, abs(k + 0.06) - 0.14, 0.08), 1);
    add(hypot(r - 0.33, k - 0.08) - 0.115, 1);
    carve(max(r - 0.23, 0.02 - k), 0.03, 2);
    paint(max(r - 0.22, k - 0.14), 2);
    add(egg(ax - 0.47, v - 0.14, k, 0.19, 0.19, 0.1), 2);
    paint(max(hypot(ax - 0.47, v - 0.14) - 0.115, k - 0.14), 3);
  }
  // Two ports in the hem.
  if (z < 0.4 && y < -0.7) carve(max(disc(ax - 0.44, z - 0.2, 0.07, 0.06), y + 0.94), 0.02, 0);
  return dist();
}, { step: 0.6 });
