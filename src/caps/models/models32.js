// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
} from '../../render/sdf.js';
import { every, square, hood, pointEar, paw, thorns, tri } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models31.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- B.o.B Handcraft: Bulge-eyed Dog ---------------------------------------------------------------
// A mad dog filling the whole key: eyes popping out over a black nose, a grin from ear to ear with small
// sharp teeth, and a tongue that hangs over the front corner and curls up at the tip.

const bulgeDogC = cos(0.34), bulgeDogS = sin(0.34);
const bulgeDogLip = [0.94, 0.2, -0.02, 0.11, 0.72, 0.0, 0.2, 0.15, 0.36, -0.08, 0.32, 0.17, 0, -0.05, 0.37, 0.18];
const bulgeDogJaw = [0.95, 0.16, -0.04, 0.11, 0.94, -0.26, -0.04, 0.14, 0.78, -0.72, 0.02, 0.18, 0.36, -0.9, 0.06, 0.2, 0, -0.92, 0.07, 0.2];
const bulgeDogTeeth = [[-0.82, -0.06, 0.075], [-0.67, -0.13, 0.085], [-0.5, -0.2, 0.075], [0.52, -0.2, 0.085], [0.67, -0.14, 0.085], [0.81, -0.06, 0.075]];

model('e32761b1', 'B.o.B Handcraft', 'Bulge-eyed Dog', 'body face eye pupil nose tongue tooth mouth', { face: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.76, v = y * bulgeDogC + Z * bulgeDogS, n = Z * bulgeDogC - y * bulgeDogS;
  begin();
  add(cap(x, y, z, 0.96, 0.12, 0, 0.4), 0);
  melt(smax(cap(x, y, z, 0.84, 0.3, 0, 1.4), n - 0.26 + 0.12 * (x * x + v * v), 0.26), 0.05, 0);
  if (dist() > 0.62) return dist() - 0.5;
  if (dist() < 0.08) {
    // Curls on the crown, in rows, and a lumpy hem.
    if (v > 0.24) swell(0.07 * (scales(x + 0.1 * sin(v * 9), -v, 0.42, 0.24) - 0.5) * smooth(0.24, 0.4, v));
    else if (z < 0.5) swell(0.03 * sin(x * 13 + 1) * sin(y * 13) * smooth(0.45, 0.3, z));
  }
  // Ears folded over the back corners.
  if (y > 0) {
    melt(tube(ax, y, z, [0.6, 0.76, 1.02, 0.1, 0.86, 0.84, 1.16, 0.13, 1.04, 0.62, 1.0, 0.12, 1.04, 0.42, 0.72, 0.1]), 0.05, 0);
    carve(limb(ax, y, z, 0.86, 0.66, 1.06, 0.98, 0.42, 0.9, 0.06, 0.05), 0.03, 0);
  }
  if (n > -0.5) {
    // The pale muzzle: one heavy lip above, a jowl running round below.
    if (v < 0.5) {
      melt(tube(ax, v, n, bulgeDogJaw), 0.06, 1);
      melt(egg(x, v + 0.72, n - 0.02, 0.66, 0.28, 0.26), 0.1, 1);
    }
    const w = v + 0.36 - 0.5 * x * x;
    carve(max(disc(x, w, 0.86, 0.22), -0.06 - n), 0.05, 7);
    if (material() === 0) paint(max(ax - 0.95, v - 0.16, -0.8 - v, -0.3 - n), 7);
    if (v < 0.2 && v > -0.75 && ax > 0.3) for (const [a, b, r] of bulgeDogTeeth) {
      if (a * x < 0) continue;
      add(limb(x, v, n, a, b + 0.04, 0.3 - 0.26 * a * a, a * 0.98, b - 0.13, 0.34 - 0.26 * a * a, r, 0.02), 6);
      if (a < 0) add(limb(x, v, n, a * 0.94, b - 0.4, 0.2 - 0.2 * a * a, a * 0.94, b - 0.21, 0.27 - 0.2 * a * a, r, 0.02), 6);
    }
    if (v > -0.55) melt(tube(ax, v, n, bulgeDogLip), 0.05, 1);
    melt(egg(x, v - 0.1, n - 0.32, 0.3, 0.2, 0.18), 0.1, 1);
    // Creases in the jowls.
    if (dist() < 0.05 && v < -0.45) swell(0.028 * sin(ax * 15 + v * 9));
    add(smax(egg(x, v - 0.12, n - 0.5, 0.23, 0.16, 0.14), -v + 0.9 * ax - 0.1, 0.06), 4);
    // Eyes stand right out, the white of the right one bulging at its corner.
    if (v > -0.1) {
      add(egg(x + 0.45, v - 0.42, n - 0.44, 0.25, 0.29, 0.27), 2);
      add(egg(x - 0.43, v - 0.38, n - 0.44, 0.26, 0.28, 0.27), 2);
      melt(ball(x - 0.7, v - 0.26, n - 0.34, 0.14), 0.08, 2);
      paint(ball(x + 0.47, v - 0.44, n - 0.73, 0.155), 3);
      paint(ball(x - 0.39, v - 0.4, n - 0.73, 0.155), 3);
    }
    // The tongue: a wide strap that drops over the edge, and its tip curling back up.
    const h = 0.4 - 0.62 * smooth(-0.55, -1.12, v), t = line(x, v, 0.14, -0.3, 0.5, -1.0, 0.23) + 0.0;
    add(smax(t, abs(n - h) - 0.09, 0.08) * 0.8, 5);
    if (material() === 5) carve(line(x, v, 0.16, -0.44, 0.44, -0.9, 0.012) + max(0, h + 0.05 - n), 0.05, 5);
    melt(tube(x, y, z, [0.56, -1.0, 0.52, 0.17, 0.72, -1.02, 0.56, 0.18, 0.92, -0.9, 0.8, 0.17]), 0.08, 5);
  }
  return dist();
}, { step: 0.72, defaults: { eye: '#f4f2ee', pupil: '#1c1b20', nose: '#2b2a30', tooth: '#f3f0e8', mouth: '#1a1418' } });

// --- B.o.B Handcraft: Lion -------------------------------------------------------------------------
// A steep key: a broad lion's face looks up from the top, smooth against the mane, whose locks run
// outward from it and down all four sides.

const lionFaceC = cos(0.45), lionFaceS = sin(0.45);
/** How far a point lies outside the face, and which lock it belongs to (whole numbers are the partings). */
const lionLock = (x, y, z, v) => { const ax = abs(x), r = hypot(ax * 1.02, (v + 0.02) * (v > 0 ? 1.12 : 0.94)), t = r + 0.7 * max(0, 0.8 - z); return [r, atan2(v + 0.02, ax) * 3.1 + 0.42 * sin(t * 5.4 + 0.6) + 0.5 * noise(x * 1.6, y * 1.6, z * 1.6, 5) + 9.2]; };

model('fa32d3d3', 'B.o.B Handcraft', 'Lion', 'body mane eye hollow', { mane: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.92, v = y * lionFaceC + Z * lionFaceS, n = Z * lionFaceC - y * lionFaceS;
  begin();
  add(smax(cap(x, y, z, 0.5, 0.06, 0, 1.5), n - 0.16, 0.1), 0);
  if (dist() > 0.62) return dist() - 0.42;
  if (dist() < 0.2) {
    const [r, w] = lionLock(x, y, z, v), f = abs(2 * (w - floor(w)) - 1), k = smooth(0.62, 0.76, r);
    paint(0.68 - r, 1);
    // Rounded locks with a sharp parting between them, each a little higher or lower than the next.
    swell((0.17 * (1 - f ** 2.4) - 0.13 + 0.07 * noise(floor(w) * 3.7, 1, 1, 4)) * k * smooth(-0.02, 0.22, z));
  }
  if (n > -0.3 && v > -0.95) {
    melt(egg(ax - 0.56, v - 0.58, n - 0.12, 0.17, 0.17, 0.16), 0.05, 1);
    // One smooth shield for the face.
    melt(egg(x, v + 0.04, n - 0.02, 0.66, 0.64, 0.3), 0.06, 0);
    // Heavy brows that slope down to the nose, the eyes deep under them.
    melt(tube(ax, v, n, [0.12, 0.14, 0.34, 0.1, 0.3, 0.33, 0.3, 0.13, 0.54, 0.3, 0.16, 0.1]), 0.05, 0);
    carve(egg((ax - 0.35) * 0.97 + v * 0.2 - 0.01, (v - 0.09) * 0.97 - (ax - 0.35) * 0.2, n - 0.34, 0.25, 0.155, 0.24), 0.03, 3);
    add(egg(ax - 0.345, v - 0.075, n - 0.2, 0.135, 0.095, 0.09), 2);
    // Furrows fanning out between the brows.
    if (dist() < 0.05 && ax < 0.24 && v > 0.12) swell(-0.05 * max(0, cos(atan2(x, v + 0.04) * 11)) ** 3 * smooth(0.12, 0.2, v) * smooth(0.52, 0.4, v));
    // The bridge, a broad blunt nose standing clear of everything, and its shadow.
    melt(limb(x, v, n, 0, 0.2, 0.28, 0, -0.06, 0.42, 0.11, 0.14), 0.05, 0);
    // Whisker pads: one full fold a side, from under the nose out and up over the cheek.
    melt(tube(ax, v, n, [0.14, -0.48, 0.28, 0.145, 0.36, -0.42, 0.22, 0.14, 0.61, -0.16, 0.11, 0.09]), 0.03, 0);
    carve(tube(ax, v, n, [0, -0.29, 0.42, 0.09, 0.15, -0.27, 0.38, 0.07, 0.26, -0.16, 0.36, 0.03]), 0.02, 3);
    paint(min(disc(x, v + 0.28, 0.21, 0.075), line(ax, v, 0.16, -0.25, 0.27, -0.12, 0.025)), 3);
    carve(limb(x, v, n, 0, -0.32, 0.47, 0, -0.6, 0.42, 0.035), 0.02, 3);
    add(smax(egg(x, v + 0.1, n - 0.5, 0.23, 0.14, 0.16), 0.8 * ax - v - 0.29, 0.05), 0);
    // The lip line, and a chin below it.
    carve(tube(ax, v, n, [0, -0.61, 0.38, 0.045, 0.28, -0.61, 0.27, 0.05, 0.57, -0.38, 0.14, 0.035]), 0.02, 3);
    melt(egg(x, v + 0.77, n + 0.02, 0.25, 0.13, 0.25), 0.04, 0);
  }
  return dist();
}, { step: 0.55, defaults: { hollow: '#1a1620' } });

// --- Latrialum: Adrift (Ink Suspension) ------------------------------------------------------------
// A plain key with a clear block set into its top. Ink was dropped into it and stopped where it drifted.

const adriftKey = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + (corner - 0.08) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  const u = x / tx, roof = z - h - tip * w + dish * (1 - min(1, u * u));
  return smax(smax(side, roof * 0.97, edge), -z, 0.04);
};

model('73fc430', 'Latrialum', 'Adrift (Ink Suspension)', 'body glass', { glass: 'body' }, (x, y, z) => {
  begin();
  add(adriftKey(x, y, z, 0.74, 0.76, 1.06, 0.06, 0.06, 0.05, 0.14, 0.05, 0.012), 0);
  paint(max(rect(x, y - 0.06, 0.69, 0.71, 0.12), 0.94 - z), 1);
  return dist();
}, { step: 0.85 });

// --- Latrialum: Splatter ---------------------------------------------------------------------------
// The same key with paint thrown at it: blots and specks caught in the clear top.

model('69444510', 'Latrialum', 'Splatter', 'body glass', { glass: 'body' }, (x, y, z) => {
  begin();
  add(adriftKey(x, y, z, 0.74, 0.76, 1.06, 0.06, 0.06, 0.05, 0.14, 0.05, 0.012), 0);
  const w = rect(x, y - 0.06, 0.67, 0.69, 0.14);
  paint(max(w, 0.94 - z), 1);
  if (z > 0.9 && abs(w) < 0.05) swell(-0.018 * clamp(1 - abs(w) / 0.03));
  return dist();
}, { step: 0.85 });

// --- Latrialum: Flakes: Radiant (White Gold) -------------------------------------------------------
// The tall Flakes key in smoky resin, with a scatter of white gold leaf that looks black until it flashes.

model('b3cafb97', 'Latrialum', 'Flakes: Radiant (White Gold)', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(adriftKey(x, y, z, 0.7, 0.73, 1.18, 0.05, 0.05, 0.12, 0.14, 0.07, 0.05), 0);
  paint(max(rect(x, y - 0.05, 0.64, 0.68, 0.13), 1.05 - z), 1);
  return dist();
}, { step: 0.75 });

// --- Latrialum: Encapsulated: Bunnies --------------------------------------------------------------
// A long egg of a bunny, ears and all in one outline, floating in the window of a plain key.

const bunnyOutline = (x, y) => max(smin(disc(x, y + 0.2, 0.53, 0.53), line(abs(x), y, 0.33, -0.1, 0.31, 0.53, 0.18), 0.12), -rect(x, y - 0.66, 0.15, 0.4, 0.05));

model('94dddc1f', 'Latrialum', 'Encapsulated: Bunnies', 'body glass bunny edge eye mouth', { glass: 'body', edge: 'bunny', mouth: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.08, 0.05, 1), 0);
  if (z > 0.8) {
    const w = rect(x, y - 0.04, 0.71, 0.73, 0.16);
    paint(w, 1);
    if (abs(w) < 0.05) swell(-0.02 * clamp(1 - abs(w) / 0.03));
    const q = y - 0.02, r = bunnyOutline(x, q);
    raise(r, 0.03, 2, 0.02);
    if (material() === 2) {
      if (r > -0.045) paint(-1, 3);
      paint(disc(ax - 0.33, q + 0.16, 0.105, 0.125), 4);
      paint(min(line(ax, q, 0, -0.17, 0.0, -0.22, 0.05), line(ax, q, 0, -0.24, 0.08, -0.28, 0.04), line(ax, q, 0.08, -0.28, 0.16, -0.23, 0.035)), 5);
    }
  }
  return dist();
}, { step: 0.85 });

// --- Latrialum: Textured: Ghostie ------------------------------------------------------------------
// A little ghost in a raised outline, leaning into the wind with its hem fluttering behind it.

const ghostieEdge = [0.1, 0.4, 0.27, 0.33, 0.35, 0.16, 0.31, -0.08, 0.16, -0.5, 0.06, -0.58, -0.04, -0.5, -0.14, -0.6, -0.25, -0.5, -0.38, -0.5, -0.37, -0.35, -0.5, -0.29, -0.4, -0.18, -0.25, 0.04, -0.15, 0.26, -0.04, 0.37];

model('a366ab0b', 'Latrialum', 'Textured: Ghostie', 'body glass ghost line', { glass: 'body', ghost: 'glass' }, (x, y, z) => {
  begin();
  add(adriftKey(x, y, z, 0.78, 0.78, 1.0, 0.05, 0.05, 0.05, 0.12, 0.05, 0.04), 0);
  paint(max(rect(x, y - 0.05, 0.73, 0.73, 0.1), 0.88 - z), 1);
  if (z > 0.85) {
    const p = x * 0.92 - 0.02, q = y * 0.92, d = poly(p, q, ghostieEdge) - 0.03;
    if (d < 0.12) {
      paint(d, 2);
      raise(abs(d) - 0.036, 0.045, 3, 0.03);
      paint(min(disc(p + 0.01, q - 0.21, 0.042), disc(p - 0.24, q - 0.13, 0.042), disc((p - 0.09) * 0.95 + (q - 0.06) * 0.3, (q - 0.06) * 0.95 - (p - 0.09) * 0.3, 0.06, 0.105)), 3);
    }
  }
  return dist();
}, { step: 0.8 });

// --- Latrialum: Kanji ------------------------------------------------------------------------------
// A plain marbled key with one brushed character on it. Every colorway has its own word.

model('a4b7e2e7', 'Latrialum', 'Kanji', 'body glass', { glass: 'body' }, (x, y, z) => {
  begin();
  add(adriftKey(x, y, z, 0.74, 0.76, 1.06, 0.06, 0.06, 0.05, 0.14, 0.06, 0.05), 0);
  paint(max(rect(x, y - 0.06, 0.69, 0.71, 0.12), 0.94 - z), 1);
  return dist();
}, { step: 0.85 });

// --- Latrialum: KAT Profile (All) ------------------------------------------------------------------
// The soft, tall KAT shape: walls that swell, every edge rolled over, and a shallow trough on top.

model('243a201a', 'Latrialum', 'KAT Profile (All)', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(adriftKey(x, y, z, 0.6, 0.66, 1.26, 0.1, 0.07, 0.62, 0.26, 0.3, 0.07), 0);
  paint(max(rect(x, y - 0.06, 0.6, 0.64, 0.2), 1.06 - z), 1);
  return dist();
}, { step: 0.7 });

// --- Ritual Master: Skrab --------------------------------------------------------------------------
// A long skull without its lower jaw lies over the whole key, eyes still in their sockets, in a thick
// ruff of fingers that press out from under it on every side.

const skrabC = cos(0.42), skrabS = sin(0.42);
const skrabRuff = Array.from({ length: 22 }, (_, i) => { const a = (i + 0.3 * sin(i * 5.3)) * PI / 11, c = cos(a), s = sin(a), e = a + 0.14; return [c, s, 1 / max(abs(c), abs(s)) ** 0.8, 0.11 + 0.022 * sin(i * 3.7), 0.16 * sin(i * 2.3), cos(e), sin(e), 1 / max(abs(cos(e)), abs(sin(e))) ** 0.85]; });
const skrabTeeth = [0.06, 0.18, 0.295, 0.395];

model('7ffc8d6c', 'Ritual Master', 'Skrab', 'body skull eye tooth socket', { skull: 'body', eye: 'skull', tooth: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.8, v = y * skrabC + Z * skrabS, n = Z * skrabC - y * skrabS;
  begin();
  add(cap(x, y, z, 0.8, 0.16, 0, 0.86), 0);
  const out = dist();
  if (out > 0.6) return out - 0.48;
  // Two tiers of fingers; only those near this side matter.
  const at = round(atan2(y, x) * 11 / PI);
  for (let j = -3; j < 4; j++) {
    const [c, s, q, r, b, f, g, h] = skrabRuff[(at + j + 44) % 22];
    if (z > 0.2) add(limb(x, y, z, c * 0.55 * q, s * 0.55 * q, 1.0 + 0.26 * s, (c * 0.98 - s * b) * q, (s * 0.98 + c * b) * q, 0.6 + 0.16 * s, r * 0.8, r * 1.15), 0);
    if (abs(j) < 3 && z < 1.1) add(limb(x, y, z, f * 0.82 * h, g * 0.82 * h, 0.66 + 0.1 * g, (f * 1.03 + g * b) * h, (g * 1.03 - f * b) * h, 0.16, r, r * 1.1), 0);
  }
  if (n > -0.25) {
    // One long, flat skull: forehead, cheekbones, upper jaw.
    add(egg(x, v - 0.36, n, 0.68, 0.54, 0.46), 1);
    melt(egg(x, v + 0.04, n - 0.02, 0.62, 0.46, 0.45), 0.16, 1);
    melt(egg(x, v + 0.36, n - 0.12, 0.45, 0.28, 0.38), 0.1, 1);
    melt(limb(ax, v, n, 0.3, -0.17, 0.42, 0.72, 0.0, 0.2, 0.11, 0.12), 0.06, 1);
    // Round sockets with a raised rim, wide enough to leave a dark ring about the eyes.
    const e = hypot(ax - 0.36, (v - 0.1) * 1.05);
    melt(hypot(e - 0.26, n - 0.4 + 0.12 * ax) - 0.055, 0.05, 1);
    carve(max(e - 0.235, 0.12 - n), 0.04, 4);
    add(ball(ax - 0.355, v - 0.09, n - 0.3, 0.15), 2);
    // The nose: a tall opening with a rib down the middle.
    melt(tube(ax, v, n, [0.05, 0.12, 0.46, 0.05, 0.19, -0.2, 0.5, 0.05, 0.12, -0.33, 0.5, 0.05]), 0.03, 1);
    carve(max(poly(ax, v, [0, 0.1, 0.05, 0.08, 0.145, -0.18, 0.11, -0.29, 0, -0.25]), 0.26 - n), 0.02, 4);
    add(limb(x, v, n, 0, 0.04, 0.42, 0, -0.25, 0.46, 0.024), 1);
    // Mouth: teeth on a gum that arches down at the ends, a dark hollow under them.
    carve(egg(x, v + 0.82, n - 0.3, 0.38, 0.17, 0.34), 0.04, 4);
    for (const a of skrabTeeth) add(limb(ax, v, n, a, -0.52 - 0.5 * a * a, 0.5 - 0.7 * a * a, a * 1.04, -0.67 - 0.62 * a * a, 0.5 - 0.7 * a * a, 0.06, 0.055), 3);
    for (const a of [-0.2, 0, 0.2]) add(limb(x, v, n, a * 0.8, -0.74, 0.12, a * 1.2, -1.04, 0.06, 0.08, 0.1), 0);
  }
  return dist();
}, { step: 0.75, defaults: { socket: '#1c1816' } });

// --- Ritual Master: Helmutt Halfhelm ---------------------------------------------------------------
// Helmutt with half of his helmet gone: riveted plates and a cracked strap over one side, and on the other
// the beast itself, with a tuft of hair, a glaring eye and a wrinkled snout over a row of fangs.

const halfhelmFangs = [[-0.36, 0.105, 0.13], [-0.13, 0.12, 0.16], [0.12, 0.125, 0.18], [0.39, 0.15, 0.23], [0.66, 0.115, 0.15]];
const halfhelmHair = Array.from({ length: 4 }, (_, i) => [0.26 + 0.105 * i, 0.44 - 0.04 * abs(i - 2) + 0.05 * sin(i * 4), 0.06 * sin(i * 2.1)]);

model('fe0ce7be', 'Ritual Master', 'Helmutt Halfhelm', 'body helm jaw eye tooth hair ear rivet slot', { helm: 'body', jaw: 'body', hair: 'body', ear: 'body', rivet: 'helm' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 1.1, 0.14, 0.08), 0);
  if (dist() > 0.64) return dist() - 0.5;
  if (n > -0.45) {
    // The lower jaw: one great furrowed lump across the whole front.
    melt(egg(x - 0.05, v + 0.68, n - 0.08, 0.98, 0.36, 0.42), 0.04, 2);
    if (material() === 2 && dist() < 0.05) swell(0.05 * (abs(sin(x * 6 + 6 * noise(x * 3, v * 3, n * 3, 6) + v * 7)) - 0.5));
    paint(max(v + (x < 0 ? 0.12 : 0.42), -0.97 - x), 2);
    if (x > -0.1) {
      // Ear, standing up in the corner.
      melt(egg(x - 0.83, v - 0.82, n - 0.28, 0.21, 0.28, 0.26), 0.03, 6);
      carve(egg(x - 0.8, v - 0.78, n - 0.56, 0.11, 0.18, 0.2), 0.03, 6);
      // Snout and brow of the beast, wrinkled across.
      melt(egg(x - 0.46, v - 0.04, n - 0.14, 0.48, 0.24, 0.36), 0.08, 0);
      melt(limb(x, v, n, 0.18, 0.4, 0.4, 0.8, 0.46, 0.24, 0.1, 0.08), 0.06, 0);
      if (v > -0.2 && v < 0.16 && material() === 0 && dist() < 0.05) swell(0.028 * sin(v * 42 + 14 * (x - 0.5) ** 2));
    }
    carve(max(rect(x - 0.15, v + 0.26, 0.68, 0.11, 0.05), 0.02 - n), 0.03, 8);
    if (x > -0.1) {
      // Eye between heavy lids.
      const p = (x - 0.5) * 0.98 + (v - 0.23) * 0.17, q = (v - 0.23) * 0.98 - (x - 0.5) * 0.17;
      carve(egg(p, q, n - 0.44, 0.26, 0.15, 0.2), 0.03, 8);
      add(egg(p, q, n - 0.33, 0.17, 0.105, 0.13), 3);
      melt(tube(x, v, n, [0.23, 0.2, 0.42, 0.035, 0.46, 0.4, 0.45, 0.05, 0.75, 0.28, 0.34, 0.035]), 0.02, 0);
      melt(tube(x, v, n, [0.24, 0.17, 0.42, 0.03, 0.52, 0.075, 0.46, 0.035, 0.76, 0.24, 0.34, 0.03]), 0.02, 0);
      // Hair swept down over the brow.
      if (v > 0.1) for (const [a, l, k] of halfhelmHair) add(tube(x, v, n, [a + 0.04, 0.95, 0.2, 0.08, a + k, 0.95 - l * 0.55, 0.42, 0.075, a - 0.03, 0.95 - l, 0.42, 0.03]), 5);
    }
    // Fangs, broad at the root, all along the upper lip.
    if (v < 0.2) for (const [a, r, l] of halfhelmFangs) add(limb(x, v, n, a, -0.17, 0.42, a + 0.02, -0.2 - l, 0.56, r, 0.015), 4);
    if (x < 0.5) {
      // The helmet: a shell with a torn lower edge, longer down the outside.
      const edge = -0.1 - 0.07 * abs(sin(x * 9 + 1)) - 0.8 * smooth(-0.7, -0.88, x);
      const o = max(x - 0.13, -0.99 - x, v - 0.98, (edge - v) * 0.8);
      add(smax(o, n - 0.45 + 0.1 * smooth(-0.5, -0.95, x), 0.05), 1);
      // Outer plate, seams, the slot and the cuts above and under it.
      if (material() === 1) raise(max(abs(x + 0.44) - 0.21, abs(v - 0.36) - 0.56), 0.05, 1, 0.05);
      carve(max(rect(x + 0.42, v - 0.24, 0.24, 0.06, 0.01), 0.2 - n), 0.015, 8);
      carve(max(min(line(x, v, -0.36, 0.38, -0.34, 0.52, 0.022), line(x, v, -0.38, 0.1, -0.4, -0.06, 0.028), line(x, v, -0.72, 0.8, -0.72, -0.1, 0.022)), 0.3 - n), 0.03, 1);
      // The strap: two bands side by side with a split between them, frayed at the ends.
      add(tube(x, v, n, [-0.13, 1.0, 0.36, 0.1, -0.1, 0.5, 0.5, 0.115, -0.12, 0.0, 0.5, 0.11, -0.14, -0.18, 0.48, 0.05]), 1);
      add(tube(x, v, n, [0.07, 1.0, 0.36, 0.1, 0.09, 0.5, 0.5, 0.1, 0.06, 0.04, 0.5, 0.115, 0.09, -0.15, 0.48, 0.05]), 1);
      if (material() === 1 && dist() < 0.05) swell(0.04 * (noise(x * 6, v * 4, n * 5, 3) - 0.45));
      // Rivets.
      add(min(ball(x + 0.01, v - 0.92, n - 0.5, 0.085), ball(x + 0.01, v - 0.73, n - 0.55, 0.08), ball(x + 0.99, v - 0.34, n - 0.24, 0.09)), 7);
    }
  }
  return dist();
}, { step: 0.68, defaults: { slot: '#17151a', tooth: '#e6dcc0', eye: '#e0461c' } });

// --- Ritual Master: Watcher X ----------------------------------------------------------------------
// The Watcher moulded in plastic: a glossy pillow with two long dents, each with a round hole for the eye
// that is pushed in from below.

model('c2d75a57', 'Ritual Master', 'Watcher X', 'body eye', { eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.2, 1.16, 0.38, 0.26), hypot(x * 0.68, y * 0.68, z * 0.58) - 1.0, 0.2), 0);
  if (n > -0.1) {
    // The dent is deepest above the hole and runs out towards the front.
    const w = v - 0.3, u = ax - 0.42 - 0.1 * w;
    swell(-0.07 * smooth(1, 0, hypot(u / 0.4, w / (w > 0 ? 0.36 : 0.85))));
    carve(egg(u, w + 0.02, n - 0.47, 0.29, w > -0.02 ? 0.25 : 0.33, 0.22), 0.05, 0);
    carve(max(hypot(ax - 0.42, v - 0.3) - 0.165, -0.1 - n), 0.02, 0);
    add(ball(ax - 0.42, v - 0.3, n - 0.05, 0.15), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Ritual Master: Blanks -------------------------------------------------------------------------
// A clean Cherry shape with a trough on top: the colors do all the work.

model('bded17de', 'Ritual Master', 'Blanks', 'body top rim', { top: 'body', rim: 'body' }, (x, y, z) => {
  begin();
  add(adriftKey(x, y, z, 0.72, 0.74, 1.08, 0.08, 0.07, 0.04, 0.15, 0.08, 0.07), 0);
  const w = max(rect(x, y - 0.07, 0.68, 0.7, 0.13), 0.9 - z);
  paint(w, 2);
  paint(w + 0.06, 1);
  return dist();
}, { step: 0.8 });

// --- Ritual Master: Ocularium ----------------------------------------------------------------------
// A great glass eye held by a ring of blunt fangs on a lump of gnarled metal.

const oculariumFangs = Array.from({ length: 15 }, (_, i) => {
  const a = (i + 0.35 + 0.14 * sin(i * 4.1)) * 2 * PI / 15, k = [0.35, 1, 0.2, 0.6, 0.45][(i * 3) % 5];
  return [cos(a), sin(a), 0.115 + 0.06 * k, 0.8 + 0.36 * k, 0.87 / max(abs(cos(a)), abs(sin(a))) ** 0.5];
});

model('811928d6', 'Ritual Master', 'Ocularium', 'body fang orb', { fang: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.92, 0.1, 0, 0.5), 0);
  const far = dist();
  add(ball(x, y - 0.02, z - 1.0, 0.76), 2);
  if (far > 0.9) return min(dist(), far - 0.6);
  if (material() === 0 && far < 0.08) swell(0.07 * (noise(x * 6, y * 6, z * 6, 4) + 0.5 * noise(x * 13, y * 13, z * 13, 7) - 0.8));
  // A wavy rim, and the fangs standing on it.
  const a = atan2(y, x), q = square(x, y);
  add(hypot(q - 0.92 - 0.03 * sin(a * 13), z - 0.46 - 0.05 * sin(a * 9 + 1)) - 0.075, 0);
  const at = round(a * 7.5 / PI - 0.35);
  for (let j = -2; j < 3; j++) { const [c, s, r, h, e] = oculariumFangs[(at + j + 30) % 15]; add(limb(x, y, z, c * e, s * e, 0.52, c * e * 0.95, s * e * 0.95, h, r, r * 0.45), 1); }
  return dist();
}, { step: 0.75 });

// --- Ritual Master: Hive -----------------------------------------------------------------------
// Coral grown over a whole key. Ribs run out from the middle of the top, fork on the way and go straight down the sides,
// with a row of pits between every two of them.

const hivePick = (k) => { const s = sin(k * 12.9898 + 4.1) * 437.585; return s - floor(s); };

model('7e77a2e5', 'Ritual Master', 'Hive', 'body ridge hole', { ridge: 'body', hole: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.26, -0.05, 1.0) - 0.05 * (noise(x * 2.3, y * 2.3, z * 2.3, 4) - 0.5), 0);
  if (dist() > 0.09) return (dist() - 0.055) * 1.9;
  const X = x + 0.05, Y = y - 0.04, q = square(X, Y), w = 0.2 * (noise(x * 4, y * 4, z * 2, 8) - 0.5);
  const u = (abs(X) > abs(Y) ? Y / abs(X) + (X > 0 ? 1 : 5) : X / abs(Y) + (Y > 0 ? 3 : 7)) + w, s = q + 0.8 * max(0, 0.98 - z);
  const m = s > 0.32 + 0.22 * hivePick(floor(u * 1.5)) ? 3 : 1.5;
  const i = floor(u * m) + 40 * m, f = u * m - floor(u * m) - 0.5, wide = q / m;
  const l = (0.19 + 0.09 * hivePick(i)) * (1 + 0.45 * smooth(0.95, 0.7, z)), t = s / l + hivePick(i + 9), g = t - floor(t) - 0.5, k = 0.85 + 0.35 * hivePick(floor(t) * 7 + i);
  const pit = hypot(f / 0.29, g / 0.36) / k, wall = smooth(0.32, 0.46, abs(f));
  swell((0.014 * wall - 0.006 - 0.095 * smooth(1.15, 0.5, pit)) * smooth(0.02, 0.07, wide));
  if (pit < 0.9) paint(-1, 2); else if (pit > 1.25) paint(-1, 1);
  return dist();
}, { step: 0.34 });

// --- Booper-Omniclectic: Lilith ------------------------------------------------------------------
// A stern demon with blank eyes: a long face that narrows to the chin, set on a plain key that shows below it. Ribbed
// horns hang down beside her face and turn up at the jaw; two nubs and two thorns sit along the hairline.

const lilithHorn = [0.66, 0.8, -0.2, 0.15, 0.84, 0.62, -0.18, 0.18, 0.93, 0.3, -0.08, 0.19, 0.94, 0.0, 0.05, 0.18, 0.9, -0.26, 0.2, 0.16, 0.82, -0.48, 0.38, 0.13, 0.75, -0.62, 0.57, 0.105, 0.82, -0.62, 0.74, 0.06];

model('a93759a7', 'Booper-Omniclectic', 'Lilith', 'body horn nub eye lip', { horn: 'body', nub: 'horn', eye: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(min(wedge(x, y, z, 0.72, 0.06, 1.12, 0.1, 0.1), cap(x, y, z, 0.76, 0.06, 0, 0.58)), 0);
  if (dist() > 0.8) return dist() - 0.65;
  if (ax > 0.4) add(tube(ax, v, n, lilithHorn) + 0.02 * smooth(0.2, 1, sin(v * 38 + n * 16)), 1);
  if (n > -0.3 && v > -0.95) {
    // The head: broad crown with lobes along the top, then straight down to a narrow chin.
    melt(egg(x, v - 0.44, n - 0.12, 0.86, 0.62, 0.46), 0.04, 0);
    melt(egg(x, v - 0.02, n - 0.24, 0.62, 0.64, 0.46), 0.14, 0);
    melt(egg(x, v - 0.93, n - 0.22, 0.27, 0.24, 0.27), 0.07, 0);
    melt(egg(ax - 0.45, v - 0.86, n - 0.18, 0.26, 0.22, 0.27), 0.07, 0);
    if (n > 0.05 && dist() < 0.4) {
      melt(egg(ax - 0.46, v - 0.16, n - 0.46, 0.18, 0.14, 0.13), 0.12, 0);
      melt(egg(x, v + 0.46, n - 0.57, 0.19, 0.14, 0.13), 0.12, 0);
      add(limb(ax, v, n, 0.74, 0.72, 0.2, 0.98, 0.84, 0.24, 0.15, 0.04), 2);
      melt(ball(ax - 0.6, v - 0.88, n - 0.38, 0.115), 0.02, 2);
      if (v > 0.15 && v < 0.95) {
        const p = ax - 0.46, q = v - 0.47 - 0.08 * p;
        carve(egg(p, q, n - 0.72, 0.32, 0.21, 0.2), 0.06, 0);
        add(egg(p, q, n - 0.47, 0.25, 0.155, 0.17), 3);
        // Heavy lids, and brows that sweep up from the bridge of the nose.
        melt(tube(p, q, n, [-0.27, -0.04, 0.55, 0.03, -0.11, 0.15, 0.6, 0.04, 0.09, 0.16, 0.58, 0.04, 0.29, 0.02, 0.46, 0.03]), 0.02, 0);
        melt(tube(p, q, n, [-0.26, -0.06, 0.55, 0.025, -0.05, -0.17, 0.58, 0.03, 0.12, -0.15, 0.56, 0.03, 0.29, 0.0, 0.46, 0.025]), 0.02, 0);
        melt(tube(ax, v, n, [0.1, 0.56, 0.62, 0.055, 0.24, 0.72, 0.6, 0.07, 0.5, 0.77, 0.51, 0.065, 0.82, 0.62, 0.32, 0.04]), 0.05, 0);
        if (n > 0.4) carve(tube(ax, v, n, [0, 0.62, 0.62, 0.025, 0.05, 0.78, 0.58, 0.02]), 0.04, 0);
      }
      if (v > 0.08 && v < 0.75) {
        melt(limb(x, v, n, 0, 0.58, 0.55, 0, 0.32, 0.77, 0.085, 0.13), 0.07, 0);
        melt(egg(ax - 0.16, v - 0.29, n - 0.67, 0.1, 0.085, 0.11), 0.04, 0);
        carve(ball(ax - 0.09, v - 0.18, n - 0.78, 0.045), 0.02, 0);
      }
      if (v < 0.18) {
        // Full lips, corners down.
        melt(tube(ax, v, n, [0, 0.05, 0.72, 0.055, 0.1, 0.07, 0.71, 0.06, 0.28, -0.07, 0.6, 0.035]), 0.02, 4);
        melt(tube(ax, v, n, [0, -0.12, 0.7, 0.085, 0.13, -0.12, 0.68, 0.075, 0.27, -0.09, 0.6, 0.035]), 0.02, 4);
        carve(tube(ax, v, n, [0, -0.025, 0.81, 0.025, 0.13, -0.02, 0.78, 0.025, 0.3, -0.1, 0.65, 0.02]), 0.02, 4);
        carve(egg(x, v + 0.29, n - 0.76, 0.2, 0.06, 0.1), 0.06, 0);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Booper-Omniclectic: Monkey v2: Miso ---------------------------------------------------------
// A baby monkey peeking out of a wrap of leaves, all eyes, with a pouting muzzle, fringed cheeks, a
// swept tuft of hair and both hands on the edge of the leaves.

const misoHairA = [0.0, 0.52, 0.6, 0.05, 0.04, 0.78, 0.56, 0.11, 0.18, 0.95, 0.42, 0.085, 0.3, 0.9, 0.38, 0.05];
const misoHairB = [0.08, 0.52, 0.6, 0.045, 0.27, 0.7, 0.54, 0.09, 0.46, 0.75, 0.42, 0.065, 0.52, 0.67, 0.4, 0.04];
const misoHairC = [-0.08, 0.52, 0.6, 0.045, -0.2, 0.76, 0.54, 0.1, -0.17, 0.95, 0.42, 0.085, -0.04, 1.02, 0.36, 0.05];

model('9784077b', 'Booper-Omniclectic', 'Monkey v2 - Miso', 'body leaf mask muzzle nose eye pupil maw', { leaf: 'body', mask: 'body', muzzle: 'mask', nose: 'muzzle', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.16, 1.02, 0.3, 0.14), 1);
  if (dist() > 0.75) return dist() - 0.55;
  if (dist() < 0.09) {
    // Big leaves wrapped round the block, each with a midrib and slanting veins: one up either side, two across the front.
    const side = ax > 0.93 - 0.14 * z, t = side ? z : ax * 0.85 + v * 0.5, c = side ? abs(y + 0.1) : abs(v * 0.85 - ax * 0.5 + 0.98);
    swell((0.014 * sin((t - 0.8 * c) * 30) - 0.04 * smooth(0.05, 0.015, c)) * (side ? 1 : smooth(0, 0.12, ax)));
    if (z > 0.86 - 0.35 * abs(y + 0.1)) paint(-1, 0);
  }
  if (n > -0.45) {
    // Ears folded down at the top corners.
    add(egg(ax - 0.8, v - 0.72, n + 0.02, 0.31, 0.28, 0.2), 0);
    carve(tube(ax, v, n, [1.02, 0.62, 0.16, 0.025, 0.88, 0.54, 0.24, 0.03, 0.7, 0.58, 0.28, 0.02]), 0.03, 0);
    melt(egg(x, v - 0.26, n - 0.12, 0.96, 0.7, 0.5), 0.03, 0);
    melt(egg(ax - 0.52, v + 0.04, n - 0.2, 0.44, 0.42, 0.36), 0.1, 0);
    if (v < -0.14 && ax > 0.4 && dist() < 0.06) {
      // A fringe cut into the lower edge of each cheek.
      const t = (ax - 0.4) / 0.12;
      swell(-0.05 * smooth(0.2, 0.05, abs(t - round(t))) * smooth(-0.16 - 0.05 * sin(round(t) * 5), -0.24, v));
    }
    if (n > 0.05) {
      if (v > 0.3) {
        // Locks of hair that fan out from the brow and curl over at the ends.
        melt(tube(x, v, n, misoHairA), 0.03, 0);
        melt(tube(x, v, n, misoHairB), 0.03, 0);
        melt(tube(x, v, n, misoHairC), 0.03, 0);
      }
      const X = ax - 0.48, V = v - 0.2, r = hypot(X, V);
      if (material() === 0) paint(min(r - 0.43, max(ax - 0.4, abs(v + 0.04) - 0.2)), 2);
      melt(tube(ax, v, n, [0.12, 0.42, 0.6, 0.05, 0.3, 0.58, 0.58, 0.065, 0.62, 0.6, 0.46, 0.065, 0.92, 0.32, 0.26, 0.05]), 0.05, 0);
      carve(egg(X, V, n - 0.62, 0.35, 0.34, 0.24), 0.04, 2);
      add(egg(X, V, n - 0.36, 0.325, 0.315, 0.27), 5);
      if (n > 0.45) paint(hypot(X + 0.03, V + 0.01) - 0.155, 6);
      if (v < 0.3) {
        melt(limb(x, v, n, 0, 0.2, 0.52, 0, -0.06, 0.66, 0.08, 0.13), 0.08, 3);
        melt(egg(x, v + 0.28, n - 0.56, 0.4, 0.34, 0.34), 0.05, 3);
        // A flat little nose, nostrils close together.
        melt(egg(x, v - 0.0, n - 0.76, 0.18, 0.09, 0.1), 0.03, 4);
        carve(limb(ax, v, n, 0.04, -0.06, 0.88, 0.11, -0.02, 0.86, 0.02, 0.026), 0.02, 4);
        // The mouth: a small round pout, open.
        carve(smax(disc(x, v + 0.4, 0.15, 0.075), 0.7 - n, 0.03), 0.05, 7);
      }
    }
    if (v < -0.4 && dist() < 0.6) {
      // Two fat paws, the fingers cut in along the edge.
      const p = ax - 0.41, d = egg(p, v + 0.69, n - 0.44, 0.35, 0.2, 0.2);
      melt(d, 0.015, 0);
      if (d < 0.05) carve(limb(p - 0.16 * clamp(round(p / 0.16), -1, 1), v, n, 0, -0.72, 0.64, 0, -0.9, 0.46, 0.022, 0.05), 0.02, 0);
    }
  }
  return dist();
}, { name: 'Monkey v2: Miso', step: 0.55, defaults: { maw: '#2c1a1c' } });

// --- Booper-Omniclectic: Blanks v2 ---------------------------------------------------------------
// The maker's own blank key with a window of resin set in its top, and the exclamation mark in a
// coin on the back.

model('e0154c1f', 'Booper-Omniclectic', 'Blanks v2', 'body top coin', { top: 'body', coin: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y - 0.03 * z, z, 0.74, 0.07, 0.06, 0.95), 0);
  const d = rect(x, y - 0.07, 0.65, 0.65, 0.14);
  if (z > 0.7) paint(d, 1);
  if (y > 0.4) {
    const r = hypot(x, z - 0.46);
    raise(r - 0.31, 0.045, 2, 0.02);
    sink(r - 0.25, 0.035, 2, 0.02);
    raise(min(line(x, z, 0, 0.45, 0, 0.62, 0.035), hypot(x, z - 0.33) - 0.04), 0.035, 2, 0.02);
  }
  return dist();
}, { step: 0.8 });

// --- Booper-Omniclectic: Petunia -----------------------------------------------------------------
// A hedgehog in her best: a wreath of flowers, a big nose on a soft snout, small shiny eyes and a
// bow under her chin. Tufts of fur run down both sides and spikes stand up behind the flowers.

const petuniaFlower = (p, q, n, r, m) => {
  if (hypot(p, q, n) > r + 0.25) return;
  const s = (2 * PI) / 5, a0 = atan2(q, p) + 0.35, a = a0 - s * round(a0 / s), h = hypot(p, q), u = h * cos(a), w = h * sin(a);
  add(egg(u - r * 0.56, w, n, r * 0.48, r * 0.46, r * 0.42), m);
  carve(tube(u, w, n, [r * 0.2, 0, r * 0.42, 0.014, r * 0.75, 0, r * 0.42, 0.014]), 0.015, m);
  carve(ball(p, q, n - r * 0.4, r * 0.16), 0.02, m);
};

model('35e5aa13', 'Booper-Omniclectic', 'Petunia', 'body coat snout nose eye flower bud vine leaf bow', { coat: 'body', snout: 'body', nose: 'snout', bud: 'flower', leaf: 'vine' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.12, 0.24, 0.14), 1);
  if (dist() > 0.7) return dist() - 0.5;
  if (dist() < 0.1 && n < 0.24) {
    const u = ax > abs(y) ? y : x, s = scales(u * 1 + 4 + 0.05 * noise(u * 5, z * 5, 1, 3), z + 4 + (ax > abs(y) ? 0.25 * y : 0), 0.24, 0.24);
    swell(0.07 * (s - 0.5));
  }
  if (n > -0.6 && v > 0.45) {
    // Spikes in two rows.
    const k = clamp(round(x / 0.24), -4, 4), j = clamp(round(x / 0.24 - 0.5), -4, 3) + 0.5;
    if (abs(k) < 4) add(limb(x, v, n, k * 0.22, 0.72, 0.0, k * 0.25 + 0.03 * sin(k * 5), 1.0 + 0.04 * sin(k * 3.1) - 0.012 * k * k, 0.14, 0.13, 0.02), 0);
    add(limb(x, v, n, j * 0.22, 0.72, -0.3, j * 0.24, 1.0 + 0.03 * sin(j * 4), -0.2, 0.13, 0.02), 1);
  }
  if (n > -0.2) {
    // The face, square as the key, with cheek fur at its edges.
    melt(box(x, v + 0.0, n - 0.0, 0.88, 0.8, 0.42, 0.4), 0.02, 0);
    melt(egg(x, v + 0.12, n - 0.12, 0.84, 0.72, 0.42), 0.3, 0);
    if (ax > 0.5 && v > -0.9) {
      const t = clamp(round((v + 0.2) / 0.24), -2, 2), w = v - t * 0.24;
      melt(limb(ax, w, n, 0.78, -0.08, 0.22, 1.09, -0.3, 0.06, 0.12, 0.02), 0.03, 0);
      melt(limb(ax, w, n, 0.6, -0.02, 0.32, 0.82, -0.2, 0.27, 0.05, 0.015), 0.03, 0);
    }
    if (n > 0.1) {
      if (v > 0) {
        const X = ax - 0.45, V = v - 0.2;
        carve(egg(X, V, n - 0.56, 0.17, 0.2, 0.12), 0.04, 0);
        add(egg(X, V, n - 0.43, 0.145, 0.185, 0.14), 4);
        melt(tube(X, V, n, [-0.13, 0.13, 0.46, 0.03, 0.02, 0.2, 0.48, 0.035, 0.15, 0.12, 0.42, 0.03, 0.26, 0.1, 0.36, 0.015]), 0.02, 0);
        melt(limb(X, V, n, 0.14, 0.06, 0.42, 0.26, 0.02, 0.36, 0.028, 0.012), 0.02, 0);
      }
      if (v < 0.2) {
        melt(egg(x, v + 0.29, n - 0.54, 0.48, 0.3, 0.3), 0.04, 2);
        if (material() === 0) paint(disc(x, v + 0.29, 0.5, 0.31), 2);
        // A mouth that turns up at the ends.
        if (n > 0.3) carve(tube(ax, v, n, [0, -0.5, 0.78, 0.03, 0.18, -0.55, 0.74, 0.034, 0.42, -0.42, 0.62, 0.03]), 0.03, 2);
        melt(egg(x, v + 0.22, n - 0.76, 0.19, 0.21, 0.15), 0.03, 3);
        carve(limb(ax, v, n, 0.07, -0.13, 0.91, 0.065, -0.32, 0.9, 0.03, 0.038), 0.02, 3);
      }
      if (v > 0.3) {
        // Wreath: a twisted vine, two flowers in the middle, one each side, buds and a leaf.
        const sag = 0.76 - 0.3 * x * x, lie = 0.36 - 0.26 * x * x;
        add(hypot(v - sag - 0.035 * sin(x * 15), n - lie) * 0.9 - 0.07, 7);
        add(hypot(v - sag + 0.035 * sin(x * 15), n - lie - 0.02) * 0.9 - 0.06, 7);
        petuniaFlower(x + 0.17, v - 0.8, n - 0.42, 0.22, 5);
        petuniaFlower(x - 0.13, v - 0.76, n - 0.5, 0.23, 5);
        petuniaFlower(ax - 0.67, v - 0.64, n - 0.34, 0.21, 5);
        add(egg(x - 0.4, v - 0.85, n - 0.42, 0.13, 0.08, 0.07), 8);
      }
    }
    if (v > 0.2 && ax > 0.7) add(egg(ax - 0.93, v - 0.5, n - 0.12, 0.09, 0.11, 0.1), 6);
  }
  if (v < -0.55) {
    // The bow, loops tilted up at the ends.
    const w = v + 0.89 - 0.17 * x * x;
    add(egg(ax - 0.5, w, n - 0.34, 0.5, 0.21, 0.2), 9);
    carve(tube(ax, w, n, [0.22, 0.0, 0.52, 0.03, 0.55, 0.03, 0.54, 0.055, 0.8, 0.03, 0.44, 0.03]), 0.02, 9);
    add(box(x, v + 0.9, n - 0.42, 0.18, 0.2, 0.15, 0.07), 9);
  }
  return dist();
}, { step: 0.55, defaults: { vine: '#5a4034' } });

// --- Booper-Omniclectic: Booper x KK: Kosmonavt --------------------------------------------------------
// A skull behind the glass of a space helmet. On the chest a control pad, with a ribbed hose that
// loops under it, up over the shoulder and round to the back.

const kosmonavtHose = [-0.56, -0.3, 0.46, 0.09, -0.74, -0.42, 0.42, 0.09, -0.7, -0.62, 0.42, 0.09, -0.46, -0.75, 0.44, 0.09, 0, -0.79, 0.46, 0.09, 0.46, -0.72, 0.44, 0.09, 0.72, -0.54, 0.42, 0.09, 0.86, -0.28, 0.34, 0.09, 1.0, -0.02, 0.14, 0.09, 1.04, 0.24, -0.1, 0.09, 0.96, 0.5, -0.34, 0.09];

const kosmonavt = (x, y, z, a, b, rim, cy) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.14, 0.92, 0.36, 0.14), 0);
  if (dist() > 0.95) return dist() - 0.8;
  add(tube(x, v, n, kosmonavtHose) + 0.01 * smooth(0.75, 1, sin((x + (x > 0.5 ? 1.6 * v : 0)) * 32)), 3);
  add(ball(x + 0.54, v + 0.31, n - 0.48, 0.12), 3);
  if (v < 0) {
    add(box(x - 0.02, v + 0.47, n - 0.42, 0.58, 0.155, 0.13, 0.12), 0);
    if (n > 0.4) { carve(ring(x - 0.34, v + 0.46, n - 0.55, 0.09, 0.022), 0.01, 0); const k = every(x + 0.06, 3, 0.14); carve(ball(k, v + 0.46, n - 0.56, 0.036), 0.01, 0); }
  }
  // Helmet, ear pieces, collar.
  melt(egg(x, v - cy + 0.03, n - 0.04, a + 0.15, b + 0.17, 0.7), 0.04, 0);
  add(smax(hypot(v - cy + 0.12, n - 0.02) - 0.18, abs(ax - 0.82) - 0.07, 0.03), 0);
  if (ax > 0.86) carve(abs(hypot(v - cy + 0.12, n - 0.02) - 0.11) - 0.015, 0.01, 0);
  if (n > 0) {
    const d = disc(x, v - cy, a, b);
    melt(hypot(d - 0.055, n - 0.44) - rim, 0.06, 0);
    carve(max(d, 0.2 - n), 0.03, 0);
    add(egg(x, v - cy, n - 0.3, a, b, 0.48), 1);
    if (material() === 1) {
      // The skull shows through the dome: deep sockets, a small nose, teeth, hollow cheeks.
      const V = v - cy, q = (ax - 0.33) * 0.96 + (V - 0.04) * 0.2, w = (V - 0.04) * 0.96 - (ax - 0.33) * 0.2;
      paint(disc(q, w, 0.125, 0.18), 2);
      paint(poly(ax, V, [0.02, -0.1, 0.075, -0.2, 0.05, -0.23, 0.02, -0.2]), 2);
      paint(max(V + 0.24, 0.2 - ax * 0.42 - (V + 0.52), 0.3 - ax), 2);
      if (V < -0.28) paint(abs(every(x, 4, 0.13)) - 0.017, 2);
      paint(max(V + 0.52, -0.6 - V), 2);
    }
  }
  return dist();
};

model('420720b', 'Booper-Omniclectic', 'Booper x KK - Kosmonavt', 'body visor hole hose', { visor: 'body', hole: 'visor', hose: 'body' }, (x, y, z) => kosmonavt(x, y, z, 0.71, 0.58, 0.1, 0.45), { name: 'Booper x KK: Kosmonavt', step: 0.65 });

// --- Booper-Omniclectic: Booper x KK: Kosmonavt Reissue ----------------------------------------------------
// The skull in the helmet once more, with a rounder window and a slimmer frame round it.

model('701971c9', 'Booper-Omniclectic', 'Booper x KK - Kosmonavt Reissue', 'body visor hole hose', { visor: 'body', hole: 'visor', hose: 'body' }, (x, y, z) => kosmonavt(x, y, z, 0.66, 0.63, 0.085, 0.45), { name: 'Booper x KK: Kosmonavt Reissue', step: 0.65 });

// --- Stupid Fruit: Yaatana v2 --------------------------------------------------------------------
// The pop-eyed thing again, now sitting on top of a pyramid of dripping scales. Two soft folds hang
// from its forehead, a short one swept out to the left and a long heavy one on the right. Its small
// crooked mouth is open between them, above a fat chin.

const yaatana2Left = [-0.15, 0.84, 0.42, 0.09, -0.32, 0.66, 0.44, 0.08, -0.45, 0.47, 0.42, 0.11, -0.5, 0.27, 0.4, 0.15, -0.47, 0.12, 0.38, 0.17];
const yaatana2Right = [0.16, 0.84, 0.42, 0.1, 0.16, 0.62, 0.49, 0.08, 0.21, 0.38, 0.51, 0.1, 0.34, 0.13, 0.49, 0.15, 0.48, -0.1, 0.42, 0.21];
const yaatana2Maw = [-0.02, 0.68, 0.08, 0.66, 0.13, 0.42, 0.17, 0.27, 0.02, 0.22, -0.13, 0.25, -0.27, 0.36, -0.18, 0.52];

model('20a500c1', 'Stupid Fruit', 'Yaatana v2', 'body head flap maw tongue eye other pupil', { head: 'body', flap: 'head', maw: 'head', tongue: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.6, 0.3, 0, 1.12), n - 0.44, 0.2), 0);
  if (dist() > 0.75) return dist() - 0.6;
  if (dist() < 0.1) {
    // Scales hanging like wet fur, none quite the same.
    const u = ax > abs(y) ? y : x, s = scales(u + 4 + 0.09 * noise(u * 6, z * 5, 1, 5), z + 4 + 0.24 * noise(u * 9, z * 2, 7, 5), 0.13, 0.23);
    swell(0.08 * (s - 0.5) * smooth(0.95, 0.65, z));
  }
  if (n > -0.3) {
    melt(egg(x, v - 0.2, n - 0.04, 0.72, 0.82, 0.48), 0.1, 1);
    if (n > 0 && dist() < 0.5) {
      melt(egg(x, v - 0.9, n - 0.36, 0.24, 0.18, 0.19), 0.06, 1);
      // The chin bulges out between the folds.
      melt(egg(x + 0.06, v - 0.03, n - 0.36, 0.36, 0.27, 0.2), 0.1, 1);
      carve(max(poly(x, v, yaatana2Maw) - 0.02, 0.2 - n), 0.05, 3);
      melt(tube(x, v, n, [-0.2, 0.36, 0.34, 0.05, -0.05, 0.27, 0.38, 0.08, 0.12, 0.3, 0.36, 0.06]), 0.03, 4);
      if (material() === 0) paint(disc(x, v - 0.16, 0.68, 0.72) + 0.06 * (noise(x * 5, v * 5, 1, 4) - 0.5), 1);
      // Lower lip, lumpy underneath.
      melt(tube(ax, v, n, [0, -0.17, 0.45, 0.13, 0.2, -0.13, 0.44, 0.13, 0.42, 0.02, 0.36, 0.1]), 0.05, 1);
      const k = clamp(round(x / 0.16), -2, 2);
      melt(egg(x - k * 0.16, v + 0.31 + 0.05 * sin(k * 7.3), n - 0.45, 0.075, 0.09, 0.06), 0.09, 1);
      melt(tube(x, v, n, yaatana2Left), 0.05, 2);
      melt(tube(x, v, n, yaatana2Right), 0.05, 2);
    }
  }
  const l = x < 0, ex = ax - 0.44, ev = v - (l ? 0.76 : 0.72), en = n - 0.4;
  add(ball(ex, ev, en, 0.165), l ? 5 : 6);
  if (n > 0.35) paint(l ? disc(x + 0.45, v - 0.79, 0.08) : disc(x - 0.49, v - 0.71, 0.08), 7);
  return dist();
}, { step: 0.55, defaults: { eye: '#f4f4f0', other: '#f4f4f0', pupil: '#17151a' } });

// --- Stupid Fruit: Stupid Tree v1 ----------------------------------------------------------------
// A square log with goggling eyes and its mouth open. Bark runs down it in cords and there is a
// knot hole low on one side.

model('dd3b0471', 'Stupid Fruit', 'Stupid Tree v1', 'body socket eye mouth knot', { socket: 'body', eye: 'body', mouth: 'body', knot: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.18, 0, 1.24), n - 0.46, 0.24), 0);
  if (dist() > 0.4) return dist() - 0.3;
  const X = ax - 0.33, e = hypot(X, v - 0.48), m = max(disc(x - 0.02, v + 0.1, 0.42, 0.22), v - 0.05 - 0.25 * x * x), h = hypot(x - 0.42, (v + 0.82) * 1.1);
  if (dist() < 0.12) {
    // Cords of bark that part around the eyes, the mouth and the knot.
    const side = ax > 0.8 && ax > abs(y) ? y + 3 : x, w = side * 33 + 12 * noise(side * 1.6, z * 2, 1, 6) + 5 * noise(side * 5, z * 3, 4, 6);
    swell((0.066 * sqrt(abs(sin(w * 0.5))) - 0.045) * (n > 0.2 ? smooth(0.32, 0.44, e) * smooth(0.06, 0.2, m) * smooth(0.18, 0.28, h) : 1));
  }
  if (n > 0) {
    // Eyes: round dishes with a raised edge and a ball in each.
    melt(hypot(e - 0.295, n - 0.4) - 0.07, 0.05, 1);
    carve(egg(X, v - 0.48, n - 0.5, 0.285, 0.285, 0.27), 0.03, 1);
    add(ball(X, v - 0.47, n - 0.32, 0.155), 2);
    melt(limb(ax, v, n, 0.02, 0.26, 0.44, 0.09, 0.1, 0.48, 0.05, 0.05), 0.05, 0);
    // The mouth, flat above and round below.
    melt(hypot(m - 0.03, n - 0.43) - 0.05, 0.05, 0);
    carve(max(m, 0.2 - n), 0.04, 3);
    melt(hypot(h - 0.15, n - 0.43) - 0.05, 0.05, 0);
    carve(max(h - 0.13, 0.15 - n), 0.03, 4);
  }
  return dist();
}, { step: 0.55 });

// --- Stupid Fruit: Mr. Paul Emery Niss -------------------------------------------------------------------
// A square-jawed man in a mask with the eyes of a fly, each a heap of beads in a round frame.

const nissBeads = (() => { const p = []; for (let i = 0; i < 25; i++) { const c = 1 - (i + 0.5) / 25 * 0.88, s = sqrt(1 - c * c), a = i * 2.39996; p.push(s * cos(a), s * sin(a), c); } return p; })();

model('b470521c', 'Stupid Fruit', 'Mr. Paul Emery Niss', 'body mask rim socket bead strap maw base', { mask: 'body', rim: 'mask', socket: 'rim', bead: 'socket', strap: 'body', maw: 'body', base: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.12, 1.1, 0.24, 0.12), 7);
  if (dist() > 0.75) return dist() - 0.6;
  if (n > -0.4) {
    melt(box(x, v + 0.04, n - 0.02, 0.9, 0.98, 0.43, 0.36), 0.03, 0);
    if (n > 0) {
      if (v < 0.5) {
        // Cheeks, folds, a long jaw that rolls round under the mouth.
        melt(egg(ax - 0.52, v + 0.16, n - 0.36, 0.3, 0.26, 0.16), 0.1, 0);
        melt(egg(x, v + 0.8, n - 0.36, 0.56, 0.17, 0.2), 0.08, 0);
        melt(tube(ax, v, n, [0.92, 0.12, 0.21, 0.055, 0.9, -0.3, 0.28, 0.06, 0.8, -0.7, 0.35, 0.065, 0.56, -0.86, 0.43, 0.055]), 0.08, 5);
        melt(limb(x, v, n, 0, 0.36, 0.48, 0, -0.16, 0.74, 0.08, 0.145), 0.06, 0);
        melt(egg(ax - 0.19, v + 0.18, n - 0.6, 0.12, 0.11, 0.14), 0.04, 0);
        carve(ball(ax - 0.1, v + 0.3, n - 0.72, 0.05), 0.02, 0);
        // Thin wide lips, a little open.
        melt(tube(ax, v, n, [0, -0.42, 0.6, 0.06, 0.14, -0.4, 0.6, 0.06, 0.56, -0.54, 0.42, 0.035]), 0.03, 0);
        melt(tube(ax, v, n, [0, -0.64, 0.6, 0.075, 0.22, -0.63, 0.57, 0.07, 0.54, -0.55, 0.42, 0.035]), 0.03, 0);
        carve(egg(x, v + 0.52, n - 0.66, 0.42, 0.055, 0.17), 0.03, 6);
      }
      // The mask dips below each eye and rises to a point over the nose.
      const edge = ax < 0.42 ? 0.38 - 0.4 * smooth(0, 0.42, ax) : -0.02 + 0.16 * smooth(0.5, 1, ax);
      if (material() === 0) paint(edge - v, 1);
      if (v < 0.6) melt(tube(ax, v, n, [0.05, 0.38, 0.52, 0.05, 0.2, 0.19, 0.52, 0.07, 0.46, 0.05, 0.49, 0.08, 0.74, 0.07, 0.4, 0.07, 0.94, 0.17, 0.22, 0.05]), 0.03, 1);
    }
    if (v > 0 && ax > 0.05) {
      const p = ax - 0.63, q = v - 0.6, d = hypot(p, q);
      add(hypot(d - 0.43, n - 0.4) - 0.075, 2);
      const far = egg(p, q, n - 0.36, 0.4, 0.4, 0.34);
      add(far + 0.01, 3);
      if (far < 0.3 && n > 0.3) {
        let b = 9;
        for (let i = 0; i < 75; i += 3) { const dx = p - nissBeads[i] * 0.36, dy = q - nissBeads[i + 1] * 0.36, dz = n - 0.36 - nissBeads[i + 2] * 0.33; b = min(b, dx * dx + dy * dy + dz * dz); }
        add(sqrt(b) - 0.09, 4);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Stupid Fruit: Flambert ----------------------------------------------------------------------
// Out cold: crosses for eyes, a round mouth hanging open and a fat tongue lolling over the lip. The
// block bulges over a low foot.

model('9c47bcbc', 'Stupid Fruit', 'Flambert', 'body foot lip tongue tooth maw cross', { foot: 'body', lip: 'body', tongue: 'lip', tooth: 'cross', maw: 'body', cross: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.2, 0, 1.14), n - 0.42, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.45;
  // The scoop under the belly, wrinkles in the corners of the foot.
  carve(smax(hypot(y + 1.24, z - 0.4) - 0.36, ax - 0.76, 0.3), 0.24, 0);
  if (dist() < 0.05 && ax > 0.72 && y < -0.7 && z < 0.4) swell(0.018 * sin((z + 0.6 * (ax - 0.8)) * 60) * smooth(0.72, 0.84, ax));
  paint(z - 0.24 - 0.05 * sin(x * 3), 1);
  if (n > 0) {
    if (v > 0.35) {
      // Each cross is two strips, one over the other.
      const l = x < 0, p = l ? x + 0.4 : x - 0.42, q = v - 0.68;
      raise(l ? line(p, q, -0.22, 0.1, 0.22, -0.11, 0.09) : line(p, q, -0.21, -0.07, 0.22, 0.09, 0.085), 0.05, 6, 0.04);
      raise(l ? line(p, q, -0.23, -0.14, 0.21, 0.15, 0.1) : line(p, q, -0.13, 0.15, 0.17, -0.19, 0.1), 0.08, 6, 0.04);
    }
    const X = x + 0.04, V = v + 0.02 - 0.08 * X, d = disc(X, V, 0.56, 0.37);
    if (d < 0.6) {
      carve(max(d, 0.14 - n), 0.04, 5);
      if (d < 0.1) {
        add(egg(X + 0.1, V - 0.23, n - 0.36, 0.15, 0.115, 0.13), 4);
        add(egg(X - 0.18, V - 0.23, n - 0.36, 0.15, 0.115, 0.13), 4);
        add(egg(X - 0.4, V - 0.1, n - 0.3, 0.09, 0.09, 0.1), 4);
        add(egg(X - 0.28, V + 0.22, n - 0.32, 0.12, 0.08, 0.1), 4);
      }
      add(hypot(d - 0.06, n - 0.44) - 0.095, 2);
      // The tongue, creased down the middle.
      const t = smin(egg(X + 0.34, V + 0.28, n - 0.54, 0.31, 0.31, 0.18), egg(X + 0.16, V + 0.04, n - 0.42, 0.26, 0.2, 0.22), 0.12);
      add(t, 3);
      if (t < 0.1 && n > 0.5) carve(limb(X, V, n, -0.16, 0.02, 0.7, -0.36, -0.42, 0.75, 0.022, 0.03), 0.05, 3);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Stupid Fruit: Stupid Tree v3 ---------------------------------------------------------------------------
// A square stump of bark, flat in front. Two eyeballs sit loose in their holes over a crooked mouth with small round teeth.

const STUMP_TEETH = [[-0.26, 0.095], [-0.09, 0.14], [0.09, 0.145], [0.26, 0.1], [-0.33, -0.07], [-0.17, -0.13], [0.0, -0.15], [0.17, -0.13], [0.33, -0.065]];

model('d05f95cb', 'Stupid Fruit', 'Stupid Tree v3', 'body socket eye pupil mouth tooth', { socket: 'body', pupil: 'eye', mouth: 'socket' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.06, 1.14, 0.2, 0.08), 0);
  // Bark in long, wandering splits from top to bottom.
  if (dist() < 0.1) {
    const u = n > 0.1 ? x : x + sign(x) * (0.2 - n), w = u * 19 + 6 * noise(u * 1.6, v * 1.1, 1, 6), f = abs(sin(w)), g = noise(u * 9, v * 2.2, 2, 3);
    swell(0.05 * sqrt(f) * (0.15 + 1.1 * g) - 0.03 + 0.03 * smooth(0.4, 0.05, z) * noise(u * 6, z * 6, 3, 2));
  }
  if (n > 0) {
    const p = x - 0.03, X = abs(p) - 0.39, e = hypot(X, v - 0.36);
    melt(hypot(e - 0.25, n - 0.17) - 0.05, 0.06, 0);
    carve(max(e - 0.25, -0.12 - n), 0.04, 1);
    add(ball(X + (p < 0 ? 0.015 : -0.015), v - 0.35, n - 0.06, 0.205), 2);
    if (material() === 2 && n > 0.1) paint(disc(p + (p < 0 ? 0.36 : -0.36), v - 0.31, 0.092), 3);
    // The mouth, a lemon on its side.
    const q = x - 0.06, w = v + 0.27 - 0.06 * q, m = max(disc(q, w + 0.34, 0.62, 0.55), disc(q, w - 0.34, 0.62, 0.55));
    melt(hypot(m - 0.02, n - 0.17) - 0.045, 0.05, 0);
    carve(max(m, 0.02 - n), 0.03, 4);
    if (m < 0.05) for (const [a, b] of STUMP_TEETH) add(ball(q - a, w - b, n - 0.13, 0.06), 5);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f2ee', tooth: '#eef0ee' } });

// --- Stupid Fruit: Grimacing 😬 v2 -----------------------------------------------------------------------------
// A square head with lips wider than itself, parted over one row of round teeth. Eyes and nose are squeezed in above.

const GRIMACE_TEETH = [[0, 0.15, 0.5], [0.265, 0.13, 0.49], [0.495, 0.12, 0.45], [0.7, 0.108, 0.37], [0.875, 0.09, 0.27], [0.99, 0.07, 0.17]];

model('1f9c1400', 'Stupid Fruit', 'Grimacing 😬 v2', 'body head lip tooth eye nose', { head: 'body', lip: 'head', eye: 'tooth', nose: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.14, 1.26, 0.18, 0.14), 0);
  if (dist() > 0.8) return dist() - 0.45;
  paint(-0.45 - v, 1);
  if (z > 0.1) {
    // Ears flat against the sides.
    melt(egg(ax - 0.9, v - 0.34, n + 0.14, 0.12, 0.26, 0.2), 0.04, 1);
    carve(egg(ax - 1.02, v - 0.36, n + 0.1, 0.05, 0.14, 0.1), 0.03, 1);
  }
  if (n > -0.2) {
    // Brow, bridge and a round nose.
    melt(limb(ax, v, n, 0.1, 0.86, 0.17, 0.74, 0.88, 0.06, 0.08, 0.08), 0.12, 1);
    melt(limb(x, v, n, 0, 0.86, 0.2, 0, 0.42, 0.34, 0.08, 0.12), 0.08, 1);
    melt(egg(x, v - 0.34, n - 0.42, 0.17, 0.13, 0.17), 0.03, 5);
    melt(ball(ax - 0.15, v - 0.33, n - 0.34, 0.09), 0.03, 5);
    carve(egg(ax - 0.44, v - 0.62, n - 0.32, 0.23, 0.22, 0.16), 0.05, 1);
    add(ball(ax - 0.44, v - 0.62, n - 0.12, 0.2), 4);
    // Lips like a sausage bent back on itself.
    add(egg(x, v + 0.3, n - 0.1, 1.0, 0.36, 0.28), 2);
    melt(tube(ax, v, n, [0, 0.01, 0.42, 0.165, 0.45, -0.01, 0.38, 0.165, 0.84, -0.07, 0.24, 0.155, 1.02, -0.22, 0.08, 0.14, 1.02, -0.38, 0.07, 0.14, 0.84, -0.54, 0.22, 0.155, 0.45, -0.62, 0.36, 0.165, 0, -0.64, 0.4, 0.165]), 0.04, 2);
    if (abs(v + 0.3) < 0.3) for (const [a, r, h] of GRIMACE_TEETH) add(egg(ax - a, v + 0.3, n - h + 0.06, r, r * 1.12, r * 1.1), 3);
  }
  return dist();
}, { step: 0.7, defaults: { tooth: '#f4f2ee' } });

// --- Navacaps: Quill --------------------------------------------------------------------------------------------
// A plain low key with a feather lying across the top from corner to corner, under a flat window with round corners.

model('fa239d79', 'Navacaps', 'Quill', 'body top base feather tip shaft', { top: 'body', base: 'feather', tip: 'feather', shaft: 'feather' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.05, 0.02, 0.98), 0);
  if (z > 0.75) {
    const w = y - 0.04;
    sink(rect(x, w, 0.63, 0.66, 0.16), 0.05, 1, 0.02);
    // t runs from the point of the quill to the end of the vane, s across it.
    const p = x + 0.4, q = w + 0.57, t = (p * 0.57 + q * 0.822) / 1.44, s = p * 0.822 - q * 0.57 + 0.05 * sin(t * PI), k = clamp((t - 0.66) / 0.34);
    const h = max(0.03, 0.225 * smooth(0.06, 0.62, t) * sqrt(1 - k * k)), d = max((abs(s) - h) * 0.8, -t * 1.44, (t - 1) * 1.44);
    raise(d, 0.045, t < 0.36 ? 2 : t < 0.7 ? 3 : 4, 0.02);
    if (material() > 1 && dist() < 0.04) {
      swell(0.012 * sin((t * 1.44 - abs(s) * 1.1) * 60) - 0.012 * smooth(0.02, 0.2, abs(s)));
      if (abs(s) < 0.022 && t < 0.86) paint(-1, 5);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Navacaps: Hammu -------------------------------------------------------------------------------------------
// A plump hamster. Two full cheeks run together into one soft pillow as wide as the key, small round eyes sit close
// above it under soft brows, with a tiny nose and two teeth; the ears stand on the back corners.

model('32d1991f', 'Navacaps', 'Hammu', 'body face ear inner brow eye nose tooth', { face: 'body', ear: 'body', inner: 'ear', brow: 'face', nose: 'face', tooth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.14, 1.12, 0.2, 0.16), 0);
  if (dist() > 0.8) return dist() - 0.45;
  if (z > 0.2) {
    // Round ears, hollow in front.
    melt(smax(hypot(ax - 0.77, v - 0.84) - 0.29, abs(n + 0.02) - 0.1, 0.1), 0.06, 2);
    carve(egg(ax - 0.77, v - 0.83, n - 0.14, 0.18, 0.18, 0.13), 0.04, 3);
  }
  if (n > 0) {
    melt(egg(x, v - 0.34, n - 0.12, 0.68, 0.6, 0.4), 0.16, 0);
    // The cheeks, with only a shallow dip where they meet under the teeth.
    const f = smin(egg(ax - 0.36, v + 0.24, n - 0.2, 0.54, 0.46, 0.37), egg(ax - 0.52, v + 0.4, n - 0.18, 0.42, 0.34, 0.32), 0.2);
    melt(smin(f, egg(x, v + 0.16, n - 0.26, 0.54, 0.52, 0.37), 0.2), 0.14, 1);
    if (material() === 0) paint(max(disc(x, v - 0.16, 0.56, 0.5), 0.1 - n), 1);
    if (dist() < 0.05 && v > -0.62 && v < 0.8) swell(0.03 * (noise(x * 7, v * 5, 1, 4) - 0.5));
    melt(egg(x, v - 0.1, n - 0.5, 0.2, 0.16, 0.12), 0.1, 1);
    // Eyes under a soft brow that dips to the nose.
    carve(egg(ax - 0.29, v - 0.39, n - 0.62, 0.15, 0.12, 0.12), 0.06, 1);
    add(ball(ax - 0.29, v - 0.38, n - 0.49, 0.11), 5);
    melt(tube(ax, v, n, [0.12, 0.52, 0.45, 0.05, 0.3, 0.58, 0.44, 0.06, 0.52, 0.57, 0.34, 0.045]), 0.09, 4);
    add(egg(x, v - 0.18, n - 0.64, 0.095, 0.07, 0.07), 6);
    // Two long teeth.
    add(box(ax - 0.066, v + 0.08, n - 0.62, 0.07, 0.13, 0.09, 0.05), 7);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Navacaps: Yasha -------------------------------------------------------------------------------------------
// A boar demon from the front: three horns on the brow, small burning eyes, a broad snout and a tuft of beard on wrinkled hide.

model('1e44896f', 'Navacaps', 'Yasha', 'body eye crest beard hollow', { crest: 'body', beard: 'body', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.1, 1.06, 0.12, 0.1), 0);
  if (dist() > 0.9) return dist() - 0.65;
  // Wrinkled hide on the flanks.
  if (dist() < 0.08) swell((0.055 * noise(x * 5, y * 5, z * 7, 4) - 0.02) * smooth(0.02, 0.2, z));
  if (n > -0.15) {
    melt(egg(x, v - 0.14, n - 0.02, 0.78, 0.66, 0.36), 0.08, 0);
    // Folds round the muzzle, then the lower lip.
    melt(tube(ax, v, n, [0.3, 0.02, 0.4, 0.08, 0.58, -0.12, 0.32, 0.12, 0.7, -0.4, 0.2, 0.13, 0.74, -0.62, 0.12, 0.09]), 0.05, 0);
    melt(tube(ax, v, n, [0, -0.6, 0.38, 0.12, 0.24, -0.61, 0.34, 0.11, 0.44, -0.72, 0.2, 0.08]), 0.05, 0);
    // Coarse hair on brow and cheeks.
    if (dist() < 0.05 && v > -0.6) swell(0.007 * sin(atan2(x, v + 0.35) * 26 + 7 * noise(x * 3, v * 3, 1, 7)));
    // Snout, a flat pad on the end with two round nostrils.
    melt(limb(x, v, n, 0, 0.3, 0.3, 0, -0.14, 0.42, 0.13, 0.25), 0.08, 0);
    melt(egg(ax - 0.2, v + 0.34, n - 0.42, 0.24, 0.13, 0.17), 0.04, 0);
    add(smax(rect(x, v + 0.18, 0.34, 0.165, 0.16), abs(n - 0.62) - 0.12, 0.08), 0);
    carve(egg(ax - 0.15, v + 0.19, n - 0.76, 0.085, 0.075, 0.1), 0.02, 4);
    carve(tube(ax, v, n, [0, -0.42, 0.58, 0.045, 0.3, -0.43, 0.5, 0.05, 0.54, -0.58, 0.32, 0.035]), 0.03, 4);
    // Eyes under a heavy slanting brow.
    carve(egg(ax - 0.41, v - 0.16, n - 0.52, 0.18, 0.12, 0.16), 0.04, 4);
    add(ball(ax - 0.4, v - 0.16, n - 0.38, 0.115), 1);
    melt(limb(ax, v, n, 0.14, 0.24, 0.46, 0.6, 0.42, 0.28, 0.09, 0.09), 0.06, 0);
    // Beard in a point.
    add(limb(x, v, n, 0, -0.54, 0.48, 0.02, -0.88, 0.3, 0.14, 0.03) - 0.016 * sin(x * 60), 3);
    // Pricked ears on the corners, three horns between them.
    melt(limb(ax, v, n, 0.62, 0.52, 0.16, 0.78, 0.94, 0.12, 0.18, 0.03), 0.05, 0);
    carve(limb(ax, v, n, 0.64, 0.58, 0.36, 0.75, 0.82, 0.24, 0.1, 0.02), 0.02, 4);
    add(tube(ax, v, n, [0, 0.42, 0.36, 0.05, 0, 0.7, 0.38, 0.1, 0, 1.06, 0.26, 0.015]), 2);
    add(tube(ax, v, n, [0.23, 0.46, 0.33, 0.045, 0.28, 0.68, 0.33, 0.085, 0.33, 0.95, 0.22, 0.015]), 2);
  }
  return dist();
}, { step: 0.6 });

// --- Navacaps: Symbio ------------------------------------------------------------------------------------------
// The whole key is the head: torn white eyes that run round the sides, a creased brow, and a wall of locked fangs.

const SYMBIO1_EYE = [0.19, 0.05, 0.36, 0.26, 0.56, 0.56, 0.78, 0.95, 0.93, 0.88, 1.02, 0.6, 1.03, 0.3, 0.97, 0.04, 0.84, -0.11, 0.66, -0.16, 0.42, -0.1];
const SYMBIO1_MOUTH = [-0.6, -0.35, 0.98, -0.35, 1.0, -0.52, 0.88, -0.76, 0.6, -0.93, 0, -0.98, -0.6, -0.98];

model('569f7b53', 'Navacaps', 'Symbio', 'body brow eye tooth gap', { brow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.28, 1.24, 0.34, 0.26), 0);
  if (n > -0.3) {
    paint(max(ax - 0.12 - 0.62 * (v - 0.12), 0.02 - v), 1);
    // Creases fanning up from the nose.
    sink(line(ax, v, 0.05, 0.12, 0.34, 0.86, 0.03), 0.05, 1);
    sink(line(x, v, 0, 0.6, 0, 1.1, 0.025), 0.04, 1);
    sink(line(ax, v, 0.05, 0.02, 0.14, -0.05, 0.03), 0.05, 1);
    const e = poly(ax, v, SYMBIO1_EYE);
    sink(abs(e) - 0.035, 0.05, 1);
    raise(e + 0.03, 0.03 + 0.07 * smooth(0, 0.22, -e), 2, 0.05);
    // Lip, then teeth from above and below, close as a zip.
    const m = poly(ax, v, SYMBIO1_MOUTH);
    melt(hypot(max(0, ax - 0.86), v + 0.25, n - 0.33) - 0.06, 0.06, 0);
    sink(m, 0.06, 4);
    if (m < 0.04) {
      const a = every(x, 9, 0.215), b = every(x, 8, 0.215), t = (-0.35 - v) / 0.5, u = (v + 0.98) / 0.46;
      raise(max((abs(a) - 0.108 * (1 - 0.92 * t)) * 0.95, -t, t - 1, m), 0.11, 3, 0.02);
      raise(max((abs(b) - 0.096 * (1 - 0.92 * u)) * 0.95, -u, u - 1, m), 0.07, 3, 0.02);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ec', tooth: '#fffcf4', gap: '#3c363c' } });

// --- Navacaps: Miner -------------------------------------------------------------------------------------------
// A mole coming up through rock: a big round head fills the front, with slanting almond eyes in deep folds at mid height, a small nose
// and a faint smile low down. Stubby digging hands grip both front corners, a gem lies between them, broken stone is heaped behind.

const MINER_ROCKS = [[0.06, 0.9, 0.0, 0.25, 0.3], [-0.32, 0.9, -0.06, 0.2, -0.5], [0.42, 0.87, -0.08, 0.2, 0.9], [-0.64, 0.7, -0.02, 0.25, 0.2], [0.7, 0.62, -0.02, 0.25, -0.4], [-0.88, 0.38, -0.1, 0.19, 0.6], [0.9, 0.3, -0.12, 0.2, 0.1], [0.9, 0.0, -0.14, 0.19, 0.5], [-0.9, 0.06, -0.14, 0.19, -0.2]];
const MINER_CLAWS = [[0.56, -0.38, 0.46, 0.94, -0.28, 0.3], [0.5, -0.55, 0.4, 0.96, -0.4, 0.26], [0.53, -0.7, 0.32, 0.96, -0.51, 0.2], [0.63, -0.82, 0.23, 0.94, -0.62, 0.14]];

model('6b7e9f72', 'Navacaps', 'Miner', 'body rock head eye nose claw gem', { rock: 'body', nose: 'claw', gem: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.06, 0.95, 0.06, 0.06), 0);
  const far = hypot(x, v - 0.1, n) - 1.36;
  if (far > 0.1) return min(far, dist());
  // Broken stone.
  if (dist() < 0.1) swell((0.09 * abs(noise(x * 3.4, y * 3.4, z * 3.4, 5) - 0.5) + 0.05 * abs(noise(x * 7, y * 7, z * 7, 2) - 0.5) - 0.03) * smooth(0.02, 0.18, z));
  if (v > -0.25 && n < 0.4 && egg(x, v - 0.1, n - 0.14, 0.6, 0.46, 0.4) > 0) for (const [a, b, c, r, t] of MINER_ROCKS) {
    const p = x - a, q = v - b, h = n - c;
    if (p * p + q * q + h * h > 0.36) { add(hypot(p, q, h) - 0.42, 1); continue; }
    const s = sin(t), k = cos(t), i = p * k + q * s, j = q * k - p * s;
    add(max(box(i, j, h, r, r * 0.8, r, 0.02), (abs(i) + abs(h) * 0.8 + j * 0.3) * 0.75 - r * 0.95), 1);
  }
  if (n > -0.3) {
    // Upper arms, then the head.
    if (v < 0.5) melt(limb(ax, v, n, 0.8, 0.06, 0.06, 0.88, -0.3, 0.2, 0.2, 0.17), 0.05, 2);
    add(egg(x, v - 0.12, n - 0.14, 0.86, 0.72, 0.58), 2);
    if (n > 0.2 && dist() < 0.4) {
      // Muzzle, and the low ridge of the nose.
      melt(egg(x, v + 0.24, n - 0.5, 0.42, 0.28, 0.3), 0.16, 2);
      melt(limb(x, v, n, 0, 0.2, 0.66, 0, -0.1, 0.78, 0.08, 0.09), 0.12, 2);
      // Eyes: almonds that slant down to the nose, a heavy fold above and a bag below.
      const p = (ax - 0.37) * 0.92 + (v - 0.05) * 0.39, q = (v - 0.05) * 0.92 - (ax - 0.37) * 0.39;
      carve(egg(p, q, n - 0.78, 0.24, 0.16, 0.16), 0.08, 2);
      melt(tube(p, q, n, [-0.26, -0.03, 0.7, 0.05, -0.1, 0.17, 0.71, 0.075, 0.12, 0.2, 0.64, 0.08, 0.3, 0.06, 0.5, 0.06]), 0.06, 2);
      melt(tube(p, q, n, [-0.2, -0.1, 0.69, 0.035, -0.02, -0.19, 0.66, 0.05, 0.18, -0.15, 0.58, 0.05, 0.3, 0.0, 0.48, 0.04]), 0.06, 2);
      add(egg(p, q, n - 0.6, 0.19, 0.13, 0.135), 3);
      // A faint smile right under the nose.
      carve(tube(ax, v, n, [0, -0.29, 0.86, 0.028, 0.14, -0.32, 0.82, 0.03, 0.3, -0.26, 0.72, 0.025]), 0.03, 2);
      add(egg(x, v + 0.14, n - 0.82, 0.125, 0.09, 0.08), 4);
    }
    // Four thick fingers a side, lying across the corner.
    if (v < 0.1) for (const [a, b, c, d, e, f] of MINER_CLAWS) add(limb(ax, v, n, d, e, f, a, b, c, 0.11, 0.065), 5);
    add(ball(x, v + 0.72, n - 0.12, 0.13), 6);
  }
  return dist();
}, { step: 0.6 });

// --- Navacaps: FxSkooly ----------------------------------------------------------------------------------------
// A face lost in shaggy hair: locks hang down on the right, sweep round the chin in rows and run down all four sides. Only a patch
// on the left is smooth, round an eye hole with a thin lid; the second hole on the right and a small mouth lie sunk in the hair.

const skoolyHair = (a, b, s) => { const g = noise(a, b, s, 6), f = noise(a * 2.1, b * 1.6, s, 8); return abs(g - 0.5) * 1.5 + f * 0.5; };

model('732e60fb', 'Navacaps', 'FxSkooly', 'body flesh bone ring eye dim mouth', { flesh: 'body', bone: 'flesh', ring: 'bone', dim: 'eye', mouth: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.12, 0.22, 0.24), 0);
  // The smooth patch, edge a little torn.
  const bone = poly(x, v, [-0.68, 0.16, -0.64, 0.56, -0.44, 0.74, -0.1, 0.72, -0.02, 0.46, -0.06, 0.12, -0.16, -0.04, -0.5, -0.06]) - 0.03 + 0.03 * sin(v * 23);
  if (n > 0) {
    melt(egg(x, v - 0.06, n - 0.02, 0.8, 0.82, 0.32), 0.1, 1);
    melt(egg(x, v + 0.56, n - 0.2, 0.46, 0.26, 0.18), 0.12, 1);
    paint(disc(x, v - 0.06, 0.72, 0.76) + 0.12 * (noise(x * 6, v * 3, 1, 3) - 0.5), 1);
    paint(bone, 2);
  }
  if (dist() < 0.1 && !(n > 0 && bone < 0)) {
    // Hair: upright locks above, rows that follow the jaw below, and straight down on the sides.
    const r = hypot(x, v - 0.2), t = n > 0.1 ? smooth(-0.05, -0.35, v) : 0, u = n > 0.1 ? x : (abs(x) > abs(y) ? y : x) + 3;
    const h = lerp(t < 1 ? skoolyHair(u * 8 + v, (n > 0.1 ? v : z) * 2.4, 1) : 0, t > 0 ? skoolyHair(r * 8, atan2(x, 0.2 - v) * 2.6, 2) : 0, t);
    swell((n > 0 ? smooth(0, 0.1, bone) * smooth(0.1, 0.24, hypot(x - 0.42, v - 0.23)) : 0.75) * smooth(-0.1, 0.25, z) * min(0.08, 0.15 * h - 0.045));
  }
  if (n > 0) {
    // Left eye: a small hole between thin lids.
    const p = x + 0.38, q = v - 0.24;
    melt(hypot(disc(p, q, 0.18, 0.14), n - 0.33) - 0.032, 0.06, 3);
    carve(egg(p, q, n - 0.42, 0.115, 0.1, 0.2), 0.03, 4);
    // Right eye, deeper in.
    carve(egg(x - 0.42, v - 0.23, n - 0.38, 0.13, 0.11, 0.24), 0.03, 5);
    // A short mouth, hair hanging over the lip.
    carve(max(disc(x, v + 0.56, 0.2, 0.065) + 0.02 * sin(x * 38), 0.16 - n), 0.03, 6);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#17151a' } });

// --- Alpha Keycaps: Albison ------------------------------------------------------------------------------------
// A bison with its fringe over its eyes. A heavy mop of hair, horns drooping off the corners, a smooth face shaped like a bone.

model('f003f619', 'Alpha Keycaps', 'Albison', 'body hair spot horn face nose eye ear', { hair: 'body', spot: 'hair', face: 'horn', nose: 'horn', eye: 'nose', ear: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.1, 1.02, 0.02, 0.1), 0);
  const far = hypot(x, v - 0.15, n) - 1.36;
  if (far > 0.1) return min(far, dist());
  if (dist() < 0.08) { const u = n > -0.05 ? x : x + y; swell(0.06 * abs(sin(u * 13 + 5 * noise(u * 2, z * 3, y * 2, 5))) * (0.5 + noise(x * 6, y * 6, z * 6, 2)) * smooth(-0.1, 0.25, z) - 0.03); }
  if (n > -0.5 && v < 0.5) {
    // The face: nearly flat, cheeks flaring at the bottom, a wavy lip.
    add(smax(rect(x, v + 0.18, 0.78, 0.44, 0.2), abs(n - 0.05) - 0.34 + 0.12 * x * x, 0.14), 4);
    melt(tube(ax, v, n, [0, -0.44, 0.27, 0.18, 0.45, -0.4, 0.22, 0.17, 0.78, -0.5, 0.12, 0.17]), 0.14, 4);
    melt(ball(ax - 0.2, v + 0.6, n - 0.28, 0.13), 0.05, 4);
    melt(ball(ax - 0.78, v + 0.6, n - 0.14, 0.12), 0.05, 4);
    melt(ball(ax - 0.62, v - 0.04, n - 0.26, 0.15), 0.1, 4);
    add(egg(ax - 0.93, v - 0.02, n + 0.04, 0.13, 0.15, 0.14), 7);
    // Eyes tucked under it, and a broad nose that turns down at the ends.
    add(egg(ax - 0.62, v + 0.15, n - 0.33, 0.13, 0.12, 0.1), 6);
    add(tube(ax, v, n, [0, -0.12, 0.44, 0.115, 0.2, -0.14, 0.42, 0.11, 0.33, -0.2, 0.37, 0.1]), 5);
  }
  if (n > -0.7 && v > -0.35) {
    // The mop.
    const h = smax(rect(x, v - 0.66 + 0.1 * (1 - x * x), 0.86, 0.5, 0.32), max(n - 0.54 + 0.3 * x * x + 0.3 * (v - 0.3) * (v - 0.3), -0.6 - n), 0.24);
    if (h < 0.12) {
      const w = x * 21 + 6 * noise(x * 2.4, v * 2.6, 1, 9), g = noise(x * 8, v * 5, n * 3, 3);
      add(h - 0.055 * sqrt(abs(sin(w))) * (0.4 + g), 1);
      if (material() === 1) paint(disc(x - 0.02, v - 0.62, 0.27, 0.28) + 0.05 * sin(x * 40), 2);
    } else add(h - 0.05, 1);
    add(tube(ax, v, n, [0.8, 1.02, -0.06, 0.05, 0.94, 0.8, 0.06, 0.105, 1.04, 0.52, 0.06, 0.135, 1.04, 0.38, 0.06, 0.135]), 3);
  }
  return dist();
}, { step: 0.6 });

// --- Alpha Keycaps: Geekpora -----------------------------------------------------------------------------------
// An owl screaming. Brows like thick rope run from the ears to the nose and cut across blank slanted eyes, and the mouth, all teeth,
// takes up the lower half.

const GEEK_TOP = [[0.11, -0.19, 0.115], [0.33, -0.2, 0.115], [0.54, -0.26, 0.105]], GEEK_LOW = [[0.1, -0.88, 0.105], [0.31, -0.87, 0.11], [0.52, -0.83, 0.1]];

model('4cdcc84a', 'Alpha Keycaps', 'Geekpora', 'body crown horn ring eye nose lip gum mouth tooth ball', { crown: 'body', horn: 'crown', lip: 'body', gum: 'lip', ball: 'mouth', nose: 'body', ring: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.08, 1.24, 0.3, 0.1), 0);
  if (dist() > 0.8) return dist() - 0.45;
  if (dist() < 0.1 && n < 0.24) swell(0.05 * scales(x + y, z * 1.0 + 3, 0.22, 0.17) - 0.03);
  if (n > 0) {
    // Plaits on the crown, feathers combed out from the eyes.
    if (dist() < 0.08) {
      const r = hypot(ax - 0.4, v - 0.3);
      if (v > 0.4 + 0.55 * ax) { const p = x / 0.21 - round(x / 0.21); swell(0.022 * sin((v - abs(p) * 0.2) * 34) + 0.03 * cos(p * PI * 2)); }
      else if (v > -0.15) swell(0.022 * sin(atan2(v - 0.3, ax - 0.4) * 17) + 0.1 * (r - 0.3) * smooth(0.6, 0.3, r));
    }
    paint(0.36 + 0.55 * ax - v, 1);
    // Eyes: almonds that slant down to the nose, set in a dark hollow over a round pouch.
    const p = (ax - 0.4) * 0.9 + (v - 0.25) * 0.436, q = (v - 0.25) * 0.9 - (ax - 0.4) * 0.436;
    melt(tube(p, q, n, [-0.26, -0.12, 0.42, 0.06, 0.0, -0.21, 0.38, 0.09, 0.26, -0.12, 0.28, 0.08]), 0.08, 0);
    carve(egg(p, q, n - 0.52, 0.34, 0.225, 0.21), 0.04, 3);
    if (n > 0.1) paint(disc(p, q + 0.01, 0.35, 0.235), 3);
    add(egg(p, q, n - 0.36, 0.225, 0.13, 0.11), 4);
    // Brows and ear tufts, one twisted rope each.
    const t = ax * 0.8 + v * 0.6;
    add(tube(ax, v, n, [0, 0.27, 0.52, 0.1, 0.16, 0.35, 0.52, 0.105, 0.44, 0.54, 0.44, 0.1, 0.7, 0.8, 0.28, 0.095]) - 0.008 * sin(t * 46), 1);
    add(tube(ax, v, n, [0.7, 0.8, 0.28, 0.1, 0.78, 0.98, 0.3, 0.09, 0.8, 1.12, 0.42, 0.045]) - 0.012 * sin(v * 46), 2);
    // A snout from between the brows, two nostrils turned up.
    melt(limb(x, v, n, 0, 0.28, 0.5, 0, 0.12, 0.55, 0.09, 0.13), 0.04, 5);
    melt(egg(ax - 0.09, v - 0.07, n - 0.56, 0.1, 0.09, 0.1), 0.03, 5);
    carve(ball(ax - 0.085, v - 0.05, n - 0.67, 0.05), 0.02, 5);
    // The mouth, rimmed all round.
    const m = poly(ax, v, [-0.6, -0.05, 0, -0.05, 0.12, -0.02, 0.46, -0.06, 0.67, -0.2, 0.71, -0.6, 0.78, -2, -0.6, -2]);
    if (m < 0.3) {
      melt(max(hypot(m - 0.03, n - 0.34) - 0.085, -1.05 - y, -z), 0.03, 6);
      carve(max(m, 0.06 - n, -0.98 - v), 0.03, 8);
      if (v < -0.95) paint(m, 7);
      if (m < 0.08) {
        add(tube(ax, v, n, [0, -0.09, 0.2, 0.08, 0.5, -0.15, 0.18, 0.08]), 7);
        add(tube(ax, v, n, [0, -1.0, 0.24, 0.1, 0.62, -0.95, 0.22, 0.1]), 7);
        add(tube(ax, v, n, [0, -0.29, 0.14, 0.09, 0.5, -0.32, 0.12, 0.07]), 10);
        add(ball(x, v + 0.52, n - 0.26, 0.12), 10);
        for (const [a, b, r] of GEEK_TOP) add(limb(ax, v, n, a, b, 0.3, a * 0.97, b - 0.17, 0.33, r, r * 0.66), 9);
        for (const [a, b, r] of GEEK_LOW) add(limb(ax, v, n, a, b, 0.28, a, b + 0.15, 0.3, r, r * 0.7), 9);
      }
    }
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#f0eee8' } });

// --- Alpha Keycaps: MF Belooga ---------------------------------------------------------------------------------
// A tall clear key with a masked face sealed under the top: a brow made of cells, round eyes, dark slots beside them, square teeth.
// Slivers of the same face show again through the walls.

const BELOOGA_CELLS = [[0.02, 0.62], [0.33, 0.66], [0.6, 0.52], [0.16, 0.36], [0.44, 0.34], [0.02, 0.12], [0.27, 0.14], [0.6, 0.18], [0.44, -0.06], [0.16, -0.04], [0.6, -0.3], [0.56, -0.56], [0.3, -0.76]];

model('33e064b7', 'Alpha Keycaps', 'MF Belooga', 'body face eye slot cheek lip tooth seam', { face: 'body', eye: 'face', slot: 'eye', cheek: 'face', lip: 'face', seam: 'tooth' }, (x, y, z) => {
  const ax = abs(x), k = clamp(z / 1.25), w = (y - 0.02) / 0.98;
  begin();
  const q = 1 - 0.25 * k, a = ax - q + 0.12, b = abs(y - 0.04 * k) - 1 + 0.2 * k + 0.12;
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - 0.12) * 0.95, (z - 1.12 - 0.42 * y) * 0.92, 0.1), -z, 0.04), 0);
  if (dist() < 0.08 && z > 0.45) {
    const f = rect(x, w, 0.655, 0.78, 0.15);
    if (z - 1.12 - 0.42 * y > -0.07) {
      // The pane, with a fine step round it.
      sink(abs(f) - 0.025, 0.03, 0, 0.02);
      paint(f + 0.02, 1);
      if (f < 0) {
        let d1 = 9, d2 = 9;
        for (const [i, j] of BELOOGA_CELLS) { const p = ax - i, s = w - j - 0.04 * sign(x), d = p * p + s * s; if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
        const m = rect(x, w + 0.42, 0.46, 0.32, 0.16);
        if (m > 0) swell(0.04 * smooth(0, 0.15, sqrt(d2) - sqrt(d1)) - 0.015);
        paint(disc(ax - 0.27, w - 0.14, 0.125), 2);
        paint(poly(ax, w, [0.36, -0.05, 0.62, 0.08, 0.62, -0.14, 0.42, -0.13]) - 0.015, 3);
        paint(disc(ax - 0.54, w + 0.32, 0.11), 4);
        paint(m, 5);
        // Two rows of four teeth.
        const g = rect(x, w + 0.42, 0.34, 0.215, 0.03);
        if (g < 0) { paint(g, 7); paint(rect(every(x, 4, 0.17), abs(w + 0.42) - 0.105, 0.074, 0.092, 0.03), 6); }
      }
    } else if (y < -0.7) paint(disc(x, z - 0.66, 0.46, 0.05), 5);
    else if (ax > 0.7) { paint(disc(y + 0.02, z - 0.9, 0.05, 0.12), 3); paint(disc(y + 0.32, z - 0.74, 0.05, 0.12), 4); }
  }
  return dist();
}, { step: 0.75 });

// --- Alpha Keycaps: Mr Worldwide ----------------------------------------------------------------------
// A pit bull that is the whole key: cropped ears, a frown over slit eyes, heavy jowls and a studded collar under the chin.

const WORLDWIDE_EYE = [0.24, -0.12, 0.34, 0.0, 0.7, 0.16, 0.75, 0.0, 0.62, -0.12, 0.42, -0.16];

model('6ddc89e1', 'Alpha Keycaps', 'Mr Worldwide', 'body base ear eye nose collar muzzle brow', { base: 'body', ear: 'body', collar: 'base', muzzle: 'body', brow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.14, 1.0, 0.26, 0.14), 1);
  if (y < -0.2 && z < 0.7) {
    add(tube(ax, y, z, [0, -1.02, 0.3, 0.11, 0.5, -0.99, 0.31, 0.11, 0.88, -0.74, 0.36, 0.1]), 5);
    melt(ball(every(x, 6, 0.26), y + 1.08, z - 0.34, 0.055), 0.02, 5);
  }
  if (n > -0.4) {
    // Broad skull, square across the top, then the jowls that hang to both edges.
    melt(smax(rect(x, v - 0.06, 0.86, 0.82, 0.3), abs(n - 0.26) - 0.32, 0.26), 0.06, 0);
    melt(egg(ax - 0.6, v + 0.5, n - 0.36, 0.34, 0.4, 0.3), 0.12, 0);
    melt(egg(ax - 0.24, v + 0.58, n - 0.52, 0.36, 0.32, 0.32), 0.1, 0);
    // Brows pressed down towards the nose, a crease between them.
    melt(limb(ax, v, n, 0.2, 0.12, 0.6, 0.64, 0.34, 0.5, 0.13, 0.12), 0.06, 0);
    carve(limb(x, v, n, 0, 0.06, 0.76, 0, 0.5, 0.68, 0.05, 0.02), 0.08, 0);
    carve(max(poly(ax, v, WORLDWIDE_EYE) - 0.05, 0.44 - n), 0.05, 0);
    add(smax(poly(ax, v, WORLDWIDE_EYE), abs(n - 0.42) - 0.12, 0.04), 3);
    // Folds that run from the nose out across the cheeks.
    carve(tube(ax, v, n, [0.26, -0.24, 0.8, 0.03, 0.5, -0.32, 0.7, 0.035, 0.76, -0.5, 0.56, 0.02]), 0.06, 0);
    // The mouth: a deep frown under the lip, a chin tucked behind it.
    carve(tube(ax, v, n, [0, -0.72, 0.88, 0.06, 0.24, -0.78, 0.84, 0.06, 0.6, -0.94, 0.56, 0.05]), 0.04, 0);
    carve(limb(x, v, n, 0, -0.5, 0.86, 0, -0.7, 0.86, 0.02), 0.04, 0);
    if (material() === 0) { paint(min(disc(x, v + 0.56, 0.34, 0.34), poly(ax, v, [0, -0.5, 0.3, -0.5, 0.52, -0.92, 0, -0.8])), 6); paint(max(disc(ax - 0.45, v - 0.1, 0.38, 0.32), 0.12 - ax, -0.2 - v), 7); }
    add(egg(x, v + 0.34, n - 0.8, 0.29, 0.23, 0.16), 4);
    if (material() === 4) { carve(egg(ax - 0.13, v + 0.37, n - 0.94, 0.075, 0.06, 0.1), 0.02, 4); carve(limb(x, v, n, 0, -0.42, 0.95, 0, -0.6, 0.9, 0.015), 0.02, 4); }
    // Cropped ears, hollow towards the front.
    const e = tube(ax, v, n, [0.84, 0.26, 0.3, 0.1, 0.88, 0.62, 0.38, 0.14, 0.72, 0.98, 0.42, 0.07]);
    if (e < 0.2) { add(e, 2); carve(tube(ax, v, n, [0.82, 0.34, 0.46, 0.04, 0.84, 0.62, 0.54, 0.085, 0.71, 0.88, 0.5, 0.03]), 0.03, 2); }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a', nose: '#1d1c20' } });

// --- Alpha Keycaps: Blinker ---------------------------------------------------------------------------
// A small owlish face covering the key: fur combed outwards, tall round eyes in thin lids, a moustache arched over a sad mouth.

const BLINKER_LEAN = [cos(0.12), sin(0.12)];

model('d737a321', 'Alpha Keycaps', 'Blinker', 'body patch eye rim glint nose tache chin lip', { patch: 'body', rim: 'body', glint: 'eye', nose: 'eye', chin: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Domed over the head, swelling at the cheeks, square at the jaw.
  const o = v > 0 ? disc(x, v, 0.94 - 0.05 * v, 1.0) : rect(x, v + 0.2, 0.94, 0.74, 0.34);
  add(smax(smax(cap(x, y, z, 0.88, 0.3, 0, 1.24), n - 0.42, 0.26), o * 0.8, 0.16), 0);
  if (n > -0.3) {
    melt(egg(ax - 0.66, v + 0.3, n - 0.24, 0.34, 0.36, 0.3), 0.12, 0);
    melt(egg(x, v + 0.34, n - 0.34, 0.62, 0.4, 0.28), 0.12, 0);
    melt(egg(x, v + 0.68, n - 0.34, 0.36, 0.24, 0.22), 0.1, 0);
  }
  if (dist() < 0.07) {
    const a = atan2(x, v + 0.05), r = hypot(x, v + 0.05);
    paint(max(disc(ax - 0.62, v - 0.24, 0.5, 0.56), 0.24 - ax + 0.05 * sin(v * 30)), 1);
    swell(0.05 * (noise(a * 19 + 2 * noise(x * 4, v * 4, 1, 3), r * 7, 1, 7) - 0.5) * smooth(0.06, 0.3, r));
  }
  if (n > 0) {
    // The mouth, then a moustache lying flat over it: one broad arch, ragged at both ends.
    carve(max(disc(x, v + 0.5, 0.3, 0.17), 0.44 - n), 0.05, 8);
    melt(egg(x, v + 0.5, n - 0.5, 0.17, 0.05, 0.08), 0.02, 8);
    melt(egg(x, v + 0.71, n - 0.42, 0.24, 0.17, 0.16), 0.04, 7);
    const c = atan2(ax - 0.1, 0.1 - v), t = min(line(ax, v, 0, -0.13, 0.3, -0.22, 0.15), line(ax, v, 0.3, -0.22, 0.6, -0.5, 0.17)) - 0.14 * (noise(c * 9, 1, 1, 4) - 0.5) * smooth(0.35, 0.6, ax);
    if (t < 0.1) raise(t, 0.05, 6, 0.06);
    if (dist() < 0.05 && material() > 5) swell(0.035 * (noise(material() === 6 ? c * 11 : x * 11, hypot(x, v) * 4, 1, 4) - 0.5));
    // Eyes: tall ovals leaning together, each in its lid.
    const p = (ax - 0.47) * BLINKER_LEAN[0] + (v - 0.28) * BLINKER_LEAN[1], q = (v - 0.28) * BLINKER_LEAN[0] - (ax - 0.47) * BLINKER_LEAN[1];
    add(egg(p, q, n - 0.38, 0.29, 0.36, 0.145), 3);
    add(egg(p, q, n - 0.41, 0.225, 0.295, 0.18), 2);
    if (material() === 2) paint(disc(x - (x < 0 ? -0.43 : 0.52), v - 0.4, 0.085, 0.09), 4);
    add(smax(poly(x, v, [-0.2, 0.0, 0, 0.05, 0.2, 0.0, 0.1, -0.12, 0, -0.17, -0.1, -0.12]) - 0.02, abs(n - 0.6) - 0.09, 0.05), 5);
  }
  return dist();
}, { step: 0.6 });

// --- Alpha Keycaps: Cherep ----------------------------------------------------------------------------
// A wide scowling skull with the front of its jaw gone, two loose teeth a side and a brain in the open top.

const CHEREP_SOCKET = [0.16, -0.08, 0.3, 0.06, 0.82, 0.32, 0.86, 0.04, 0.7, -0.18, 0.4, -0.22];

model('a773e619', 'Alpha Keycaps', 'Cherep', 'body brain eye tooth mouth hole', { mouth: 'body', hole: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.78, 0.2, 1.06, 0.38, 0.16), 0);
  // The mouth takes the whole front between two corner posts.
  carve(egg(x, y + 1.14, z - 0.04, 0.8, 0.6, 0.64), 0.05, 4);
  if (material() === 4 && dist() < 0.04) swell(0.012 * sin(z * 40));
  // Hollow temples.
  carve(egg(ax - 1.14, y + 0.06, z - 0.6, 0.26, 0.26, 0.22), 0.12, 0);
  if (z > 0.6) {
    // Bowl and brain: two halves full of winding folds.
    carve(egg(x, y - 0.42, z - 1.1, 0.62, 0.52, 0.18), 0.05, 5);
    const b = egg(x, y - 0.42, z - 1.0, 0.54, 0.46, 0.42);
    if (b < 0.12) {
      const w = noise(ax * 3 + 3, y * 3, z * 3, 8) * 13 + ax * 3, s = min(smooth(0, 0.5, abs(sin(w))), smooth(0, 0.08, ax));
      add(b + 0.11 * (1 - s), 1);
    } else add(b, 1);
  }
  if (n > 0) {
    // Brow ridge, then slanting sockets with an eyeball loose in each.
    melt(limb(ax, v, n, 0.1, 0.1, 0.27, 0.84, 0.42, 0.2, 0.12, 0.1), 0.2, 0);
    carve(max(poly(ax, v, CHEREP_SOCKET), 0.06 - n), 0.05, 5);
    add(ball(ax - 0.54, v + 0.04, n - 0.24, 0.155), 2);
    melt(limb(x, v, n, 0, -0.06, 0.38, 0, -0.26, 0.42, 0.06, 0.05), 0.05, 0);
    carve(max(line(ax, v, 0.06, -0.12, 0.15, -0.36, 0.05), 0.2 - n), 0.02, 5);
    melt(egg(ax - 0.46, v + 0.46, n - 0.3, 0.26, 0.12, 0.13), 0.08, 0);
    add(min(egg(ax - 0.37, v + 0.62, n - 0.39, 0.125, 0.1, 0.12), egg(ax - 0.6, v + 0.65, n - 0.33, 0.125, 0.1, 0.12)), 3);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- M1K ART: Neko --------------------------------------------------------------------------------------
// The beckoning cat dressed as a fox: a round head with eyes squeezed shut in a smile, a small nose, a curly mouth and two whiskers a side,
// one paw up, locks of hair between the ears, a cord with a bell.

const NEKO_FACE = [[0.27, 0.26, 0.41, 0.36, 0.045], [0.41, 0.36, 0.55, 0.37, 0.05], [0.55, 0.37, 0.69, 0.42, 0.036], [0, 0.11, 0.08, 0.02, 0.042], [0.08, 0.02, 0.18, 0.0, 0.038], [0.18, 0.0, 0.29, 0.03, 0.036], [0.29, 0.03, 0.37, 0.1, 0.032], [0.76, 0.24, 0.96, 0.29, 0.04], [0.76, 0.1, 0.96, 0.09, 0.04]];
const NEKO_LOCK = [[0, 0.74, 0.27, 0.32, 0.56], [0.36, 0.72, 0.17, 0.26, 0.5]];

model('49b6e980', 'M1K ART', 'Neko', 'body hair ear inner paw collar bell garb line nose', { ear: 'body', inner: 'hair', paw: 'body', garb: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.22, 0.24, 0.2), 1);
  paint(0.02 + z - 0.62 - 0.1 * sin(y * 3), 7);
  if (n < 0.1 && dist() < 0.08 && z > 0.3) swell(0.045 * sin((abs(x) > abs(y - 0.1) ? y : x) * 13 + 2 * sin(z * 5)));
  if (n > -0.3) {
    // Head, fuller at the cheeks than at the brow.
    add(egg(x, v - 0.06, n - 0.18, 0.96 - 0.08 * smooth(0, 0.8, v), v > 0 ? 0.76 : 0.7, 0.44), 0);
    // The face, painted on in thin lines.
    if (n > 0.1 && dist() < 0.1 && v > -0.1 && v < 0.5) {
      let d = 9;
      for (const [a, b, c, e, t] of NEKO_FACE) d = min(d, line(ax, v, a, b, c, e, t));
      paint(d, 8);
      add(egg(x, v - 0.22, n - 0.61, 0.095, 0.065, 0.06), 9);
    }
    // Cord and bell under the chin.
    add(tube(ax, v, n, [0, -0.72, 0.42, 0.075, 0.5, -0.66, 0.34, 0.075, 0.95, -0.5, 0.1, 0.07]) - 0.012 * sin(x * 46 + v * 30), 5);
    add(ball(x + 0.02, v + 0.76, n - 0.54, 0.125), 6);
    // Ears, then the locks.
    pointEar(ax, y, z, 0.7, 0.4, 1.12, 0.24, 0.46, 0.22, 2, 3);
    for (const [a, b, r, h, t] of NEKO_LOCK) melt(egg(ax - a, v - b, n - t + 0.12, r, h, 0.2), 0.03, 1);
    add(min(egg(ax - 0.97, v - 0.22, n - 0.06, 0.12, 0.2, 0.2), egg(ax - 1.0, v + 0.1, n - 0.04, 0.1, 0.17, 0.18)), 1);
    // Left paw up beside the mouth, right paw resting low.
    const up = tube(x, v, n, [-0.92, -0.62, 0.14, 0.18, -0.92, -0.4, 0.32, 0.17, -0.8, -0.14, 0.48, 0.21]), low = egg(x - 0.72, v + 0.7, n - 0.42, 0.24, 0.27, 0.24);
    carve(min(up, low) - 0.06, 0.02, 0);
    add(min(up, low), 4);
    if (material() === 4) {
      carve(limb(abs(x + 0.76) - 0.085, v, n, 0, -0.18, 0.7, 0, 0.02, 0.64, 0.02), 0.04, 4);
      carve(limb(abs(x - 0.7) - 0.08, v, n, 0, -0.6, 0.66, 0, -0.44, 0.58, 0.02), 0.04, 4);
    }
  }
  return dist();
}, { step: 0.65, defaults: { line: '#2c262a', nose: '#f0948c' } });

// --- M1K ART: Shiba -------------------------------------------------------------------------------------
// The shiba as the Monkey King: a fur hood, a golden band that curls up in the middle, tongue out, both paws over the edge.

model('d976aa47', 'M1K ART', 'Shiba', 'body face muzzle brow eye nose tongue paw ear inner band belly crown', { brow: 'muzzle', paw: 'muzzle', ear: 'face', belly: 'face', crown: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.24, 0.4, 0.24), 0);
  if (dist() < 0.06) {
    const a = atan2(x, v), r = hypot(x, v);
    if (disc(x, v + 1.0, 0.42, 0.2) > 0) swell(0.06 * (noise(a * 13 + noise(x * 4, v * 4, z * 4, 3) * 2, r * 6, n > 0 ? 1 : z * 4, 7) - 0.5));
    paint(max(0.62 - v, 0.2 - z), 12);
  }
  pointEar(ax, y, z, 0.78, 0.4, 1.12, 0.29, 0.5, 0.2, 8, 9);
  if (n > -0.3) {
    paint(max(disc(x, v + 1.0, 0.42, 0.2), y + 0.6), 11);
    // Face: tan above, white cheeks and muzzle swelling out below.
    if (n > 0) carve(max(hypot(disc(x, v + 0.03, 0.8, 0.7), n - 0.46) - 0.06), 0.05, 0);
    add(egg(x, v + 0.02, n - 0.26, 0.8, 0.68, 0.36), 1);
    melt(egg(x, v + 0.27, n - 0.46, 0.68, 0.34, 0.24), 0.05, 2);
    melt(egg(ax - 0.34, v + 0.27, n - 0.46, 0.36, 0.33, 0.25), 0.14, 2);
    melt(egg(x, v + 0.08, n - 0.6, 0.24, 0.16, 0.16), 0.05, 2);
    add(egg(x, v - 0.02, n - 0.74, 0.18, 0.105, 0.09), 5);
    // Smile, tongue.
    carve(tube(ax, v, n, [0, -0.1, 0.8, 0.022, 0.1, -0.22, 0.76, 0.024, 0.32, -0.24, 0.72, 0.02]), 0.03, 2);
    add(egg(x, v + 0.4, n - 0.68, 0.15, 0.19, 0.08), 6);
    if (material() === 6) carve(limb(x, v, n, 0, -0.3, 0.78, 0, -0.5, 0.76, 0.02), 0.03, 6);
    const p = (ax - 0.36) * 0.94 + (v - 0.44) * 0.34, q = (v - 0.44) * 0.94 - (ax - 0.36) * 0.34;
    add(egg(p, q, n - 0.52, 0.16, 0.085, 0.09), 3);
    if (material() === 1) paint(line(ax, v, 0.28, 0.21, 0.49, 0.26, 0.05), 4);
    // Band, rolled up into two curls over the brow.
    add(tube(ax, v, n, [0.14, 0.76, 0.52, 0.085, 0.5, 0.74, 0.44, 0.085, 0.98, 0.58, 0.14, 0.085]), 10);
    add(ring(ax - 0.22, v - 0.92, n - 0.52, 0.13, 0.09), 10);
    add(limb(ax, v, n, 0.02, 0.76, 0.54, 0.09, 0.9, 0.54, 0.09), 10);
    add(egg(ax - 0.82, v + 0.68, n - 0.3, 0.23, 0.27, 0.24), 7);
    if (material() === 7) carve(limb(abs(ax - 0.82) - 0.08, v, n, 0, -0.74, 0.56, 0, -0.5, 0.5, 0.022), 0.04, 7);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#2c2622', nose: '#17151a', tongue: '#f08c98', inner: '#f0a090' } });

// --- M1K ART: Daruma Bushido ------------------------------------------------------------------------------
// A daruma in armour: a blunt crescent and a brim weigh on slanted eyes, fangs stand along the lip, thick ribs
// curve round the plate on its chest and knotted cords hang at the sides.

const BUSHIDO_FANGS = [[0.36, 0.13, 0.065], [0.54, 0.16, 0.075], [0.73, 0.21, 0.085]];
const BUSHIDO_BRIM = [0, 0.3, 0.6, 0.11, 0.42, 0.27, 0.57, 0.11, 0.82, 0.14, 0.42, 0.105, 1.02, 0.02, 0.24, 0.085];
const BUSHIDO_MOON = [0, 0.52, 0.55, 0.2, 0.28, 0.56, 0.53, 0.2, 0.52, 0.7, 0.43, 0.185, 0.55, 0.9, 0.3, 0.155];

model('5800a507', 'M1K ART', 'Daruma Bushido', 'body horn eye pupil skin tooth lip disc claw guard', { pupil: 'eye', lip: 'skin', claw: 'horn', guard: 'claw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.42, 1.34, 0.44, 0.34), 0);
  // Cords at the sides, knotted in four.
  if (n > -0.4) add(egg(ax - 0.95, every(v + 0.02, 4, 0.17), n - 0.16, 0.13, 0.1, 0.2), 9);
  if (n > 0) {
    if (v < 0.5) {
      // Face sunk under the brim: eyes cut off at a slant, a flat nose between them.
      carve(max(rect(x, v + 0.02, 0.8, 0.34, 0.14), 0.3 - n), 0.05, 4);
      const p = (ax - 0.45) * 0.9 + (v - 0.02) * 0.43, q = (v - 0.02) * 0.9 - (ax - 0.45) * 0.43;
      add(smax(egg(p, q, n - 0.36, 0.3, 0.2, 0.2), q - 0.07, 0.04), 2);
      if (material() === 2) paint(disc(p + 0.05, q + 0.02, 0.09, 0.1), 3);
      add(smin(egg(x, v + 0.12, n - 0.48, 0.13, 0.1, 0.15), egg(ax - 0.13, v + 0.15, n - 0.42, 0.1, 0.08, 0.12), 0.06), 4);
    }
    if (v < 0) {
      // Muzzle, bowed up in the middle; fangs stand on its lip.
      const lip = v + 0.31 + 0.2 * x * x;
      melt(smax(egg(x, v + 0.64, n - 0.24, 1.0, 0.5, 0.32), lip, 0.06), 0.06, 0);
      add(smax(abs(lip) - 0.055, max(abs(n - 0.46) - 0.1, ax - 0.86), 0.06), 6);
      if (v > -0.55) for (const [a, h, r] of BUSHIDO_FANGS) { const b = -0.31 - 0.2 * a * a; add(limb(ax, v, n, a, b, 0.5, a + 0.01, b + h, 0.56, r, 0.014), 5); }
      // Ribs either side of the round plate.
      for (const [a, b, r] of [[0.47, 0, 0.1], [0.7, -0.03, 0.105], [0.92, -0.08, 0.09]]) add(tube(ax, v, n, [a - 0.03, -0.43 + b, 0.46, r, a + 0.02, -0.68 + b, 0.45, r, a - 0.07, -1.0, 0.28, r * 0.9]), 8);
      add(smax(disc(x, v + 0.59, 0.34), abs(n - 0.48) - 0.18, 0.06), 7);
    }
    // The brim droops past the sides, the crescent rests on it with its ends up.
    if (v > -0.2) {
      add(tube(ax, v, n, BUSHIDO_BRIM), 1);
      melt(tube(ax, v, n, BUSHIDO_MOON), 0.03, 1);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ee', pupil: '#1d1c20', tooth: '#f6f2e8' } });

// --- M1K ART: Daruma OG -----------------------------------------------------------------------------------
// The wishing doll in a temper: heavy brows curl in over slanted eyes and a fat nose, teeth are bared at both corners,
// and a round emblem sits on the muzzle between two pairs of claws.

model('3898a1d4', 'M1K ART', 'Daruma OG', 'body brow eye pupil skin tooth mouth disc claw', { claw: 'disc' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.42, 1.32, 0.45, 0.32), 0);
  if (n > 0) {
    // Muzzle, cut off above by the lip that climbs to the nose; the face is let in over it.
    const lip = v + 0.12 + 0.4 * ax;
    melt(smax(egg(x, v + 0.64, n - 0.26, 1.0, 0.56, 0.3), lip + 0.02, 0.08), 0.06, 0);
    if (v > -0.6) {
      carve(max(rect(x, v - 0.08, 0.82, 0.4, 0.2), -lip - 0.03, 0.34 - n), 0.05, 4);
      // Eyes slant down to the nose in dark hollows.
      const p = (ax - 0.45) * 0.92 + (v - 0.09) * 0.39, q = (v - 0.09) * 0.92 - (ax - 0.45) * 0.39;
      carve(egg(p, q, n - 0.42, 0.33, 0.2, 0.16), 0.03, 6);
      add(egg(p, q + 0.01, n - 0.34, 0.23, 0.15, 0.15), 2);
      if (material() === 2) paint(disc(p + 0.03, q + 0.01, 0.105), 3);
      // The snarl bares a slanting row of clenched teeth at either corner.
      const s = (ax - 0.55) * 0.95 - (v + 0.22) * 0.31, t = (v + 0.22) * 0.95 + (ax - 0.55) * 0.31;
      if (dist() < 0.25) { carve(max(rect(s, t, 0.36, 0.13, 0.08), 0.36 - n), 0.02, 6); add(smax(rect(s, t, 0.34, 0.095, 0.05), abs(n - 0.39) - 0.09, 0.05), 5); if (material() === 5) carve(max(abs(s - 0.14 * round(s / 0.14)) - 0.014, 0.45 - n), 0.02, 5); }
      // Nose: a ball between two wings, wrinkled above.
      melt(limb(x, v, n, 0, 0.32, 0.46, 0, 0.06, 0.58, 0.12, 0.16), 0.08, 4);
      melt(egg(ax - 0.18, v - 0.02, n - 0.5, 0.12, 0.11, 0.13), 0.04, 4);
      melt(limb(ax, v, n, 0.26, -0.04, 0.44, 0.74, -0.14, 0.38, 0.055, 0.04), 0.05, 4);
      // Heavy brows curl in low over the nose, arch, and droop at the outer end.
      add(tube(ax, v, n, [0.34, 0.29, 0.48, 0.09, 0.17, 0.33, 0.54, 0.11, 0.24, 0.48, 0.53, 0.14, 0.48, 0.47, 0.47, 0.18, 0.72, 0.4, 0.4, 0.17, 0.9, 0.18, 0.32, 0.12, 0.92, 0.04, 0.28, 0.07]), 1);
    }
    add(smax(disc(x, v + 0.6, 0.36), abs(n - 0.5) - 0.12, 0.08), 7);
    for (const [a, b, r] of [[0.57, 0, 0.12], [0.85, -0.05, 0.115]]) add(tube(ax, v, n, [a, -0.47 + b, 0.5, r * 0.9, a + 0.03, -0.66 + b, 0.52, r, a - 0.08, -1.0, 0.34, r * 0.6]), 8);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ee', pupil: '#1d1c20', tooth: '#e8e6e2', mouth: '#1d1a1c' } });

// --- M1K ART: Daruma ---------------------------------------------------------------------------------------
// The doll with a mask for a face, different on every colorway: a smooth pane under a heavy forehead, two slanted
// eyes painted on it, a round filter on the muzzle and fat claws either side.

const DARUMA_PANE = [-0.6, -0.15, 0.12, -0.16, 0.32, -0.23, 0.56, -0.38, 0.76, -0.35, 0.85, -0.08, 0.82, 0.26, 0.62, 0.48, 0.34, 0.52, 0, 0.47, -0.6, 0.47];

model('21d166ef', 'M1K ART', 'Daruma', 'body rim visor disc claw bolt eye', { rim: 'body', claw: 'disc', bolt: 'claw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.42, 1.32, 0.45, 0.32), 0);
  if (n > -0.4) add(ball(ax - 0.93, v - 0.2, n - 0.22, 0.12), 5);
  if (n > 0) {
    melt(egg(x, v - 0.6, n - 0.3, 0.86, 0.3, 0.26), 0.14, 0);
    melt(egg(x, v + 0.64, n - 0.26, 1.0, 0.5, 0.3), 0.08, 0);
    const p = poly(ax, v, DARUMA_PANE);
    melt(hypot(p - 0.04, n - 0.42) - 0.075, 0.07, 1);
    carve(max(p, 0.3 - n), 0.04, 1);
    add(smax(egg(x, v - 0.06, n - 0.2, 1.04, 0.7, 0.4), p, 0.03), 2);
    if (material() === 2) paint(disc((ax - 0.42) * 0.92 + (v - 0.06) * 0.39, (v - 0.06) * 0.92 - (ax - 0.42) * 0.39, 0.23, 0.14), 6);
    add(smax(disc(x, v + 0.62, 0.36), abs(n - 0.52) - 0.14, 0.05), 3);
    if (n > 0.62) carve(max(disc(x, v + 0.62, 0.28), 0.63 - n), 0.02, 3);
    for (const [a, b, r] of [[0.58, 0, 0.13], [0.86, -0.02, 0.12]]) add(tube(ax, v, n, [a, -0.46 + b, 0.5, r * 0.9, a + 0.03, -0.66 + b, 0.52, r, a - 0.08, -1.0, 0.34, r * 0.65]), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Mastonon.kaps: Fry Guy V2 --------------------------------------------------------------------------------
// A carton of chips, screaming: eyes popping out at the corners, a mouth full of teeth, folds of skin round it.

const FRYGUY_BOX = [-0.6, 0.26, 0.1, 0.26, 0.4, 0.31, 0.74, 0.46, 0.84, 0.44, 1.02, 0.22, 1.04, -1.3, -0.6, -1.3];
const FRYGUY_MOUTH = [-0.6, -0.04, 0.17, -0.05, 0.25, -0.12, 0.37, -0.64, 0.3, -0.8, 0.14, -0.86, -0.6, -0.86];
const FRYGUY_CHIPS = [[-0.77, 0.92, 0.36, 0.1], [-0.51, 0.99, 0.42, -0.08], [-0.26, 0.88, 0.47, 0.03], [-0.02, 1.0, 0.38, -0.04], [0.21, 0.9, 0.47, 0.06], [0.46, 1.0, 0.41, -0.05], [0.71, 0.94, 0.37, 0.08], [-0.62, 1.05, 0.16, 0], [-0.3, 1.1, 0.2, 0], [0.04, 1.08, 0.16, 0], [0.36, 1.11, 0.2, 0], [0.66, 1.06, 0.14, 0]];

model('42e77afa', 'Mastonon.kaps', 'Fry Guy V2', 'body fry eye iris pupil gum tooth lid', { iris: 'eye', lid: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The carton, its top edge dipping between two corners.
  add(smax(smax(rect(x, y, 1.0 - 0.06 * z, 1.0, 0.08), max(n - 0.46, -z), 0.1), poly(ax, v, FRYGUY_BOX), 0.05), 0);
  if (v > 0.1) {
    // Chips in two rows, no two alike.
    for (const [a, h, t, l] of FRYGUY_CHIPS) { const u = x - a - l * (v - 0.4); if (abs(u) < 0.3) add(smax(rect(u, n - t + 0.2, 0.12, 0.13, 0.03), max(v - h, 0.1 - v), 0.03), 1); }
    add(box(x, y - 0.6, z - 0.36, 0.9, 0.32, 0.36, 0.05), 1);
  }
  if (n > 0 && v < 0.5) {
    // Folds: a bulge round the mouth, creases under it and out to the eyes.
    melt(egg(x, v + 0.44, n - 0.36, 0.52, 0.52, 0.28), 0.14, 0);
    melt(tube(ax, v, n, [0.48, -0.36, 0.5, 0.04, 0.6, -0.64, 0.46, 0.07, 0.4, -0.92, 0.46, 0.07, 0, -1.0, 0.46, 0.07]), 0.07, 0);
    const m = poly(ax, v, FRYGUY_MOUTH);
    melt(hypot(m - 0.03, n - 0.6) - 0.05, 0.05, 7);
    carve(max(m, 0.3 - n), 0.03, 5);
    if (m < 0.1) {
      add(egg(x, v + 0.5, n - 0.32, 0.18, 0.16, 0.12), 5);
      // Square teeth: four above, four below, none quite level.
      const a = every(x, 4, 0.135), i = round((x - a) / 0.135 + 1.5);
      add(box(a, v + 0.17 - 0.03 * (i & 1), n - 0.5, 0.064, 0.115, 0.09, 0.035), 6);
      const b = every(x, 4, 0.155), k = round((x - b) / 0.155 + 1.5);
      add(box(b, v + 0.72 + 0.03 * (k & 1), n - 0.53, 0.074, 0.1, 0.09, 0.035), 6);
    }
    // Eyes on stalks at the upper corners.
    melt(egg(ax - 0.77, v + 0.22, n - 0.42, 0.29, 0.29, 0.26), 0.1, 7);
    add(ball(ax - 0.78, v + 0.22, n - 0.54, 0.215), 2);
    if (material() === 2) { paint(disc(ax - 0.78, v + 0.22, 0.14), 3); paint(disc(ax - 0.78, v + 0.22, 0.085), 4); }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f6f2ee', pupil: '#17151a', gum: '#d8606c', tooth: '#f4ece4' } });

// --- Mastonon.kaps: Thumper Bumper ------------------------------------------------------------------------------
// A sandworm breaking the surface: three pointed jaws in overlapping bands, thin teeth down their edges, torn sand below.

const thumperOpen = (z) => 1.05 * (1 - clamp((z - 0.66) / 1.34) ** 1.35);
const thumperWide = (z) => (z > 1.05 ? 0.88 - 0.3 * (z - 1.05) ** 2 : 0.88 - 0.5 * (1.05 - z) ** 2);

model('3b6b6b54', 'Mastonon.kaps', 'Thumper Bumper', 'body base maw tooth seam', { maw: 'body', tooth: 'body', seam: 'maw' }, (x, y, z) => {
  const Y = y + 0.04 - 0.24 * max(0, z - 0.6), r = hypot(x, Y);
  begin();
  // Sand heaped up round the neck.
  add(smax(rect(x, y, 1.0 - 0.3 * z, 1.0 - 0.3 * z, 0.05) * 0.95, max(z - 0.5, -z), 0.1), 1);
  melt(smax(r - 1.0 + 0.3 * z, max(z - 0.72, -z), 0.1), 0.1, 1);
  if (dist() < 0.1) swell((0.1 * abs(noise(x * 5, y * 5, z * 6, 4) - 0.5) + 0.05 * (noise(x * 10, y * 10, z * 14, 6) - 0.5)) * smooth(0.02, 0.2, z) - 0.02);
  if (z > 0.3) {
    // Three jaws, each a bent leaf; k is the angle from the middle of the nearest one.
    const R = thumperWide(z), t = (atan2(Y, x) - PI / 2) / (PI * 2 / 3), k = abs(t - round(t)) * (PI * 2 / 3);
    const f = (z - 0.62) / 0.3, b = clamp(floor(f), 0, 3), lap = clamp(f - b);
    const out = r - R - 0.07 * (1 - lap) + 0.035 + 0.05 * smooth(0.12, 0, lap) * (f > 0.5 && f < 3.2 ? 1 : 0), jaw = smax(smax(out, R - 0.17 - r, 0.05), (k - thumperOpen(z)) * r, 0.07);
    add(jaw * 0.7, r < R - 0.12 ? 2 : 0);
    if (material() === 2 && dist() < 0.05) swell(0.025 * sin(z * 26));
    if (material() === 0 && f > 0.6 && f < 3.4) paint(lap - 0.17, 4);
    // The gullet, ribbed all the way down.
    add(smax(r - R + 0.06, max(z - 0.76, 0.2 - z), 0.06) * 0.8, 2);
    carve(ball(x, Y, z - 1.05, 0.5), 0.05, 2);
    if (z > 0.8 && z < 1.94) {
      const h = clamp(round(z / 0.125) * 0.125, 0.875, 1.75), a = thumperOpen(h), q = thumperWide(h) - 0.09, e = a + 0.24;
      add(limb(r * cos(k), r * sin(k), z, q * cos(a - 0.05), q * sin(a - 0.05), h, (q - 0.06) * cos(e), (q - 0.06) * sin(e), h + 0.04, 0.04, 0.012) * 0.8, 3);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Mastonon.kaps: Marrow -----------------------------------------------------------------------
// A slab of a face with goggling eyes and human teeth, a stub of marrow in the dip of its brow,
// and a wall of clear bricks standing up behind it.

const marrowTop = (x) => 0.36 + 0.13 * smooth(0.06, 0.42, abs(x)) - 0.16 * smooth(0.6, 1.0, abs(x));

model('5fefa661', 'Mastonon.kaps', 'Marrow', 'body crest eye pupil tooth maw nub', { pupil: 'eye', nub: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The wall: tall slabs at the sides, courses of brick between them, broken off unevenly along the top.
  const X = x / (0.94 + 0.12 * v), i = floor((X + 1) / 0.2), top = 0.97 + 0.09 * noise(i * 3.7, 1, 2, 5) + (abs(X) > 0.6 ? 0.06 : 0);
  const wall = smax(max(abs(X) - 0.94, v - top, 0.0 - v), abs(n + 0.1) - 0.3, 0.06);
  add(wall, 1);
  if (dist() < 0.06 && n > 0) {
    const r = floor(v / 0.17), c = abs(X) > 0.6 ? 9 : abs(((X + 5) / 0.24 + (r & 1) * 0.5) % 1 - 0.5) * 0.24, e = abs(X) > 0.6 ? min(abs(abs(X) - 0.62), abs(abs(X) - 0.79)) : min(0.12 - c, abs(v / 0.17 - r - 0.5) > 0.36 ? 0 : 0.1);
    swell(-0.045 * smooth(0.035, 0.0, abs(e)));
  }
  // The head: a low block whose brow makes two humps.
  const w = 1.0 - 0.06 * z;
  let head = smax(smax(rect(x, y - 0.02, w, w, 0.12), max(-z, v - marrowTop(x)), 0.14), n - 0.42, 0.16);
  add(head, 0);
  if (n > 0) {
    melt(egg(ax - 0.5, v - 0.3, n - 0.36, 0.34, 0.17, 0.2), 0.12, 0);
    // Cheeks and lips pushed out round the mouth.
    const mx = x - 0.02, half = 0.31 - 0.2 * v;
    melt(egg(mx, v + 0.36, n - 0.34, 0.56, 0.5, 0.25), 0.12, 0);
    melt(tube(abs(mx), v, n, [0, -0.78, 0.5, 0.07, 0.3, -0.7, 0.5, 0.07, 0.46, -0.46, 0.5, 0.06, 0.32, -0.02, 0.5, 0.045]), 0.05, 0);
    carve(max(smax(abs(mx) - half, abs(v + 0.33) - 0.35, 0.16), 0.3 - n), 0.04, 5);
    // Teeth: long ones above, a crooked fence of small ones below.
    const a = every(mx, 4, 0.145), ai = round((mx - a) / 0.145 * 2), up = 0.2 - 0.03 * abs(ai);
    add(box(a, v + 0.1, n - 0.48, 0.066, up, 0.09, 0.05), 4);
    const b = every(mx, 7, 0.125), bi = round((mx - b) / 0.125 * 2);
    add(box(b, v + 0.57 - 0.35 * mx * mx + 0.02 * ((bi >> 1) & 1), n - 0.5, 0.06, 0.125, 0.09, 0.045), 4);
    // Eyes like marbles in swollen rims.
    const ex = ax - 0.7, ev = v + 0.08;
    melt(egg(ex, ev, n - 0.34, 0.33, 0.33, 0.26), 0.08, 0);
    melt(hypot(hypot(ex, ev) - 0.25, n - 0.52) - 0.05, 0.04, 0);
    add(ball(ex, ev, n - 0.5, 0.215), 2);
    if (n > 0.6) paint(disc(ex + 0.02, ev, 0.1), 3);
  }
  add(egg(x, v - 0.33, n - 0.36, 0.17, 0.15, 0.2), 6);
  if (dist() < 0.05 && material() === 6) swell(0.02 * cos(x * 40));
  return dist();
}, { step: 0.6, defaults: { maw: '#3a2018' } });

// --- Mastonon.kaps: Fry Guy ----------------------------------------------------------------------
// A carton of fries with chevrons down its front and a small pale fellow looking out over the edge.

// Fries: foot x, foot v, lean, length, half-width, how far out.
const fryguyFries = [
  [-0.56, 0.0, 0.5, 0.9, 0.13, 0.3], [-0.34, 0.0, 0.16, 1.1, 0.125, 0.34], [-0.06, 0.1, -0.1, 1.0, 0.13, 0.3], [0.2, 0.0, -0.06, 1.12, 0.12, 0.35], [0.44, 0.0, -0.24, 1.06, 0.13, 0.31], [0.62, -0.02, -0.56, 0.92, 0.12, 0.28],
  [-0.66, 0.0, 0.26, 0.7, 0.115, 0.46], [-0.4, 0.0, 0.02, 0.86, 0.12, 0.5], [-0.12, 0.1, 0.1, 0.72, 0.12, 0.5], [0.16, 0.0, 0.02, 0.84, 0.115, 0.48], [0.4, 0.0, -0.16, 0.76, 0.125, 0.52], [0.66, 0.0, -0.3, 0.74, 0.115, 0.46],
].map(([a, b, t, l, w, o]) => [a, b, cos(t), sin(t), l * 0.45, w, o - 0.06]);
const fryguyRim = (x) => -0.26 + 0.7 * smooth(0.2, 0.7, abs(x + 0.02));
const fryguyChevron = (u, w) => { const q = (u - 0.62 * abs(w)) / 0.48 + 9.3, f = abs(q - floor(q) - 0.5); return (f - 0.24) * 0.4; };

model('54c83f50', 'Mastonon.kaps', 'Fry Guy', 'body stripe fry face eye', { stripe: 'body', face: 'fry' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const block = wedge(x, y, z, 0.9, 0.1, 0.98, 0.42, 0.12), rim = fryguyRim(x);
  add(smax(block + 0.12, -0.9 - v, 0.05), 2);
  // The carton, open at the top in a deep scoop.
  add(smax(wedge(x, y, z, 0.92, 0.1, 1.2, 0.54, 0.12), v - rim, 0.06), 0);
  if (dist() < 0.05 && material() === 0) {
    const side = n < 0.4 && ax > 0.8, u = side ? 0.9 + (y + 0.95) * sign(x) : x, w = side ? (z - 0.42) * 1.2 : v + 0.56;
    const d = max(fryguyChevron(u, w), side ? z - 0.8 : v - rim + 0.13, side ? 0.1 - z : -0.98 - v);
    if (d < 0) { swell(-0.035 * smooth(0, -0.03, d)); paint(d, 1); }
  }
  if (v > -0.1) for (const [a, b, c, s, l, w, o] of fryguyFries) {
    const p = (x - a) * c + (v - b) * s, q = (v - b) * c - (x - a) * s;
    add(box(p, q - l, n - o + 0.08 * q, w, l, 0.13, 0.02), 2);
  }
  if (n > 0) {
    add(egg(x + 0.04, v - 0.06, n - 0.38, 0.32, 0.4, 0.32), 3);
    if (n > 0.6) paint(disc(abs(x + 0.03) - 0.13, v - 0.03, 0.06, 0.15), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Mastonon.kaps: Goom Coom --------------------------------------------------------------------
// A clump of mushrooms, all stalks and round caps, growing out of a block of rough bark.

const goomcoomCaps = [
  [0.1, 0.16, 1.82, 0.31], [-0.3, 0.02, 1.76, 0.25], [0.3, -0.2, 1.7, 0.21], [-0.02, -0.24, 1.72, 0.17], [0.46, 0.3, 1.72, 0.24], [-0.12, 0.5, 1.74, 0.27], [-0.6, 0.3, 1.62, 0.23],
  [0.68, 0.0, 1.58, 0.23], [-0.18, -0.4, 1.66, 0.24], [0.2, -0.48, 1.6, 0.18], [0.55, -0.36, 1.56, 0.24], [-0.6, -0.16, 1.58, 0.24], [-0.88, 0.1, 1.46, 0.18], [0.9, 0.24, 1.46, 0.2], [-0.52, 0.7, 1.52, 0.24],
  [0.44, 0.7, 1.54, 0.26], [0.88, -0.24, 1.38, 0.14], [-0.54, -0.46, 1.5, 0.23], [0.4, -0.58, 1.46, 0.14], [-0.84, -0.26, 1.36, 0.14],
];

model('3d960fce', 'Mastonon.kaps', 'Goom Coom', 'body stem cap crack', { stem: 'body', cap: 'stem', crack: 'body' }, (x, y, z) => {
  begin();
  // Bark: a pyramid chipped into overlapping flakes.
  add(cap(x, y, z, 0.56, 0.04, 0, 0.62), 0);
  if (dist() < 0.09 && z > 0.05) {
    const u = (abs(x) > abs(y) ? y : x) * 3 + 1.2 * noise(x * 3, y * 3, z * 3, 7), w = z * 5 + 1.5 * noise(x * 2.4, y * 2.4, z * 2, 3), r = floor(w), f = w - r, c = abs((u + (r & 1) * 0.5 + 20) % 1 - 0.5);
    const h = min(f, 1 - f * 0.4, (0.5 - c) * 2.4);
    swell(0.09 * min(h, 0.6) - 0.04); if (h < 0.12) paint(-1, 3);
  }
  if (z > 0.35) {
    // Stalks, waisted, packed side by side.
    const r = hypot(x, y), a = atan2(y, x), s = PI / 7, k = a - s * round(a / s), q = 0.4 + 0.5 * (z - 1.1) ** 2;
    if (z < 1.6) { add(max(r - q, z - 1.5) * 0.9, 1); melt(max(hypot(r - q, r * k) - 0.095, z - 1.5) * 0.9, 0.02, 1); }
    let d = 9;
    if (z < 1) d = 1.22 - z;
    else for (const [a, b, c, e] of goomcoomCaps) d = min(d, max(egg(x - a, y - b, z - c, e, e, e * 0.8), c - 0.08 - z));
    add(d, 2);
  }
  return dist();
}, { step: 0.6 });

// --- Sandun: Baphomet v2 -------------------------------------------------------------------------
// The goat again, its horns grown heavy: plated like armour, spread wide, with a thin hook at the end of each.

const baphometwoHorn = [0.28, -0.2, 0.5, 0.22, 0.42, -0.06, 0.78, 0.26, 0.58, 0.08, 1.06, 0.265, 0.72, 0.17, 1.24, 0.235, 0.84, 0.25, 1.36, 0.15];
const baphometwoHook = [0.84, 0.22, 1.35, 0.1, 0.99, 0.26, 1.39, 0.08, 1.05, 0.38, 1.43, 0.065, 1.0, 0.6, 1.53, 0.014];
const baphometwoReach = (x, y, z) => {
  let best = 9, at = 0, far = 0;
  for (let i = 0; i < 16; i += 4) {
    const h = baphometwoHorn, a = h[i + 4] - h[i], b = h[i + 5] - h[i + 1], c = h[i + 6] - h[i + 2], l = hypot(a, b, c);
    const t = clamp(((x - h[i]) * a + (y - h[i + 1]) * b + (z - h[i + 2]) * c) / (l * l), 0, 1.3), d = hypot(x - h[i] - a * t, y - h[i + 1] - b * t, z - h[i + 2] - c * t);
    if (d < best) { best = d; at = far + l * t; }
    far += l;
  }
  return at;
};
const baphometwoStar = [0, 1, 0.951, 0.309, 0.588, -0.809, -0.588, -0.809, -0.951, 0.309];
const baphometwoFlap = [0.14, 0.0, 0.54, 0.09, 0.4, 0.17, 0.52, 0.12, 0.72, 0.3, 0.42, 0.12, 0.9, 0.14, 0.3, 0.09, 0.88, -0.24, 0.26, 0.1];

model('967eb9b3', 'Sandun', 'Baphomet v2', 'body horn star eye pupil chin socket', { horn: 'body', star: 'body', pupil: 'eye', chin: 'body', socket: 'body' }, (X, Y, Q) => {
  const k = 0.58, y = (Y + 0.44) / k, z = Q / k, Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, x = X / k / (0.9 + 0.1 * smooth(-0.7, 0.2, v)), ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.82, 0.16, 1.1, 0.24, 0.16), 0);
  if (dist() < 0.06) swell(0.03 * noise(x * 7, y * 7, z * 7, 2));
  if (Q > 0.3) {
    // Horns: plates overlap like tiles up to a broken end, where the hook grows on.
    const h = tube(abs(X), Y, Q, baphometwoHorn);
    if (h < 0.15) { const r = baphometwoReach(abs(X), Y, Q) * 7.5 + 0.35 * noise(X * 4, Y * 4, Q * 4, 4), f = r - floor(r); melt((h + 0.1 * (1 - f)) / k, 0.03, 1); } else add(h / k, 1);
    add(tube(abs(X), Y, Q, baphometwoHook) / k, 1);
    add(limb(abs(X), Y, Q, 0.78, 0.26, 1.42, 0.78, 0.42, 1.5, 0.08, 0.02) / k, 1);
  }
  const arch = 0.5 + 0.8 * x * x + 0.03 * sin(x * 14);
  melt(max(smax(rect(x, v - 0.1, 0.86, 0.72, 0.22), n - 0.4 + 0.16 * ax * ax, 0.14), -arch - v, -0.8 - n), 0.02, 0);
  if (y < -0.5) paint(max(ax - 0.9, v + arch - 0.02), 5);
  if (n > 0) {
    carve(egg(ax - 0.67, v + 0.06, n - 0.46, 0.27, 0.29, 0.32), 0.04, 6);
    add(ball(ax - 0.68, v + 0.05, n - 0.24, 0.225), 3);
    paint(disc(ax - 0.67, v + 0.05, 0.05, 0.12), 4);
    melt(tube(ax, v, n, baphometwoFlap), 0.05, 0);
    // Muzzle: folds piled up either side of the nose, a fringe of lip hanging over the chin.
    melt(egg(x, v + 0.18, n - 0.34, 0.42, 0.4, 0.26), 0.08, 0);
    melt(tube(ax, v, n, [0.16, -0.04, 0.58, 0.09, 0.38, -0.2, 0.52, 0.1, 0.5, -0.4, 0.44, 0.11, 0.72, -0.56, 0.34, 0.1]), 0.05, 0);
    melt(egg(ax - 0.13, v + 0.26, n - 0.6, 0.12, 0.09, 0.09), 0.04, 0);
    carve(egg(ax - 0.17, v + 0.3, n - 0.68, 0.05, 0.03, 0.05), 0.02, 6);
    melt(tube(ax, v, n, [0, -0.42, 0.58, 0.09, 0.3, -0.46, 0.54, 0.09, 0.62, -0.68, 0.36, 0.08]), 0.04, 0);
    if (dist() < 0.05 && material() === 0) swell(0.04 * sin(v * 26 + 8 * noise(x * 3, v * 3, 1, 6) + ax * 6) * noise(x * 4, v * 4, 2, 9));
    const sv = v - 0.4;
    if (hypot(x, sv) < 0.66) {
      let d = 9;
      for (let i = 0; i < 10; i += 2) d = min(d, max(abs(x * baphometwoStar[i] + sv * baphometwoStar[i + 1] - 0.17) - 0.045, abs(x * baphometwoStar[i + 1] - sv * baphometwoStar[i]) - 0.54));
      raise(d, 0.06, 2);
    }
  }
  return dist() * k;
}, { step: 0.55, defaults: { eye: '#e8e0c0' } });

// --- Sandun: Lord Of Terror Resurrected ----------------------------------------------------------
// A demon's head sunk between two great ram horns in thick rings, a crest standing on its forehead
// and bone spikes down its back, on a block of broken rock.

// How far along a horn a point lies, for its rings.
const terrorReach = (x, y, z, h) => {
  let best = 9, at = 0, far = 0;
  for (let i = 0; i < h.length - 4; i += 4) {
    const a = h[i + 4] - h[i], b = h[i + 5] - h[i + 1], c = h[i + 6] - h[i + 2], l = hypot(a, b, c);
    const t = clamp(((x - h[i]) * a + (y - h[i + 1]) * b + (z - h[i + 2]) * c) / (l * l)), d = hypot(x - h[i] - a * t, y - h[i + 1] - b * t, z - h[i + 2] - c * t) - lerp(h[i + 3], h[i + 7], t);
    if (d < best) { best = d; at = far + l * t; }
    far += l;
  }
  return at;
};
const terrorCone = (x, y, z, v) => { let d = 9; for (let i = 0; i < v.length; i += 7) d = min(d, limb(x, y, z, v[i], v[i + 1], v[i + 2], v[i + 3], v[i + 4], v[i + 5], v[i + 6], 0.015)); return d; };
const terrorHornTwo = [0.32, 0.18, 1.32, 0.16, 0.64, 0.28, 1.42, 0.2, 0.93, 0.1, 1.24, 0.21, 0.99, -0.16, 0.9, 0.21, 0.9, -0.46, 0.64, 0.2, 0.78, -0.74, 0.66, 0.18, 0.69, -0.9, 0.88, 0.155, 0.63, -0.82, 1.18, 0.115, 0.6, -0.6, 1.56, 0.015];
const terrorSpikesTwo = [0.24, 0.3, 1.3, 0.3, 0.6, 1.84, 0.12, 0.52, 0.42, 1.2, 0.68, 0.74, 1.66, 0.12, 0.76, 0.4, 1.0, 0.98, 0.72, 1.34, 0.1, 0.8, 0.7, 0.7, 1.06, 0.98, 0.98, 0.1];

model('e82b5b3e', 'Sandun', 'Lord Of Terror Resurrected', 'body head horn spike eye maw tooth', { head: 'body', horn: 'head', spike: 'horn', tooth: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const far = box(x, y, z - 1, 1.2, 1.2, 1.06); if (far > 0.3) return far;
  begin();
  // Rock.
  add(cap(x, y, z, 0.74, 0.08, 0, 0.86), 0);
  if (dist() < 0.1) { const q = noise(x * 3.4, y * 3.4, z * 5, 3); swell(0.1 * q + 0.05 * abs(sin(x * 9 + y * 7 + 5 * q)) - 0.07); }
  if (z < 0.25) return dist();
  // Skull and nape, covered in broken plates.
  melt(egg(x, y - 0.24, z - 0.9, 0.7, 0.66, 0.6), 0.06, 1);
  if (dist() < 0.09 && material() === 1) { const u = x * 3.6 + 0.8 * noise(x * 2, y * 2, z * 2, 9), w = (y - z) * 3.4 + 1.2 * noise(x * 3, y * 3, z * 3, 5) - 1.6 * ax; swell(0.13 * scales(u, w, 1.1, 1) - 0.08); }
  if (n > 0 && ball(x, v - 0.06, n - 0.5, 0.98) < dist() + 0.1) {
    // Snout: a wedge of bone from the brow to the nose.
    melt(limb(x, v, n, 0, 0.42, 0.52, 0, 0.0, 0.76, 0.27, 0.15), 0.08, 1);
    melt(limb(ax, v, n, 0.1, 0.22, 0.62, 0.36, 0.02, 0.4, 0.12, 0.12), 0.06, 1);
    carve(egg(ax - 0.24, v - 0.29, n - 0.72, 0.14, 0.075, 0.16), 0.03, 5);
    add(egg(ax - 0.23, v - 0.29, n - 0.61, 0.09, 0.055, 0.06), 4);
    // Brows like two axe blades, plates climbing up from them.
    add(tube(ax, v, n, [0.03, 0.26, 0.82, 0.055, 0.24, 0.42, 0.76, 0.08, 0.5, 0.62, 0.52, 0.06]), 1);
    add(tube(ax, v, n, [0.06, 0.44, 0.78, 0.07, 0.28, 0.6, 0.66, 0.08, 0.44, 0.84, 0.4, 0.04]), 1);
    // Mouth: dark, long teeth over the lower jaw.
    add(egg(x, v + 0.24, n - 0.52, 0.27, 0.2, 0.2), 5);
    add(tube(ax, v, n, [0.32, -0.12, 0.42, 0.1, 0.24, -0.38, 0.56, 0.09, 0.0, -0.46, 0.68, 0.09]), 1);
    add(terrorCone(ax, v, n, [0.06, -0.06, 0.82, 0.06, -0.24, 0.8, 0.04, 0.17, -0.04, 0.74, 0.18, -0.26, 0.7, 0.045, 0.11, -0.44, 0.7, 0.1, -0.26, 0.74, 0.04]), 6);
    add(terrorCone(ax, v, n, [0.0, -0.46, 0.7, 0.0, -0.74, 0.74, 0.07, 0.22, -0.42, 0.56, 0.28, -0.64, 0.6, 0.055]), 1);
    carve(egg(ax - 0.07, v + 0.02, n - 0.92, 0.035, 0.045, 0.06), 0.02, 5);
  }
  // Horns in thick rings, each lapping over the next.
  const h = max(ball(ax - 0.68, y + 0.24, z - 1.04, 1.02), 0) > dist() ? 9 : tube(ax, y, z, terrorHornTwo);
  if (h < 0.1) { const r = terrorReach(ax, y, z, terrorHornTwo) * 5.4, f = r - floor(r); add((h + 0.1 * f * f * f + 0.01 * sin(r * 25)) * 0.9, 2); } else add(h, 2);
  // Crest and spikes.
  if (z < 0.5) return min(dist(), 0.62 - z);
  add(terrorCone(ax, y, z, terrorSpikesTwo), 3);
  add(limb(x, y, z, 0, -0.06, 1.34, 0, 0.26, 2.0, 0.19, 0.03), 3);
  add(limb(ax, y, z, 0.08, 0.04, 1.3, 0.17, 0.24, 1.72, 0.12, 0.02), 3);
  return dist();
}, { step: 0.66, defaults: { eye: '#c01c14', maw: '#1c1214' } });

// --- Sandun: Lord Of Terror ----------------------------------------------------------------------
// The same demon with its jaws wide open: long horns rolled up like a ram's with a rib every step,
// a fan of plates with spiked edges over the skull and spurs on the chin.

const terrorHorn = [0.3, 0.16, 1.32, 0.17, 0.62, 0.26, 1.48, 0.21, 0.92, 0.1, 1.3, 0.22, 0.99, -0.14, 0.94, 0.215, 0.92, -0.44, 0.64, 0.2, 0.8, -0.74, 0.58, 0.18, 0.7, -0.93, 0.8, 0.155, 0.64, -0.86, 1.12, 0.115, 0.61, -0.62, 1.56, 0.015];

model('d0e098de', 'Sandun', 'Lord Of Terror', 'body head horn spike eye maw tooth', { head: 'body', horn: 'head', spike: 'head', tooth: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const far = box(x, y, z - 1, 1.2, 1.2, 1.06); if (far > 0.3) return far;
  begin();
  // The block, all scales.
  add(cap(x, y, z, 0.74, 0.08, 0, 0.86), 0);
  if (dist() < 0.09) swell(0.06 * scales(abs(x) > abs(y) ? y : x, z + 0.1 * noise(x * 3, y * 3, z * 3, 2), 0.24, 0.17) - 0.04);
  if (z < 0.25) return dist();
  // The fan: plates spread out from the forehead, their ends breaking through the edge as spikes.
  const a = atan2(x, y + 0.42), s = 0.31, k = a - s * round(a / s), r = hypot(x, y + 0.42), rim = 1.12 - 0.12 * abs(a);
  melt(egg(x, y - 0.22, z - 0.88, 0.68, 0.68, 0.66), 0.06, 1);
  if (dist() < 0.1 && material() === 1) { const f = r * 7; swell(0.075 * (1 - abs(k) / s * 2) + 0.03 * abs(f - floor(f) - 0.5) - 0.05); }
  if (abs(a) < 1.1) add(limb(r * cos(k), r * sin(k), z, rim - 0.36, 0, 1.2, rim + 0.04, 0, 1.6 - 0.16 * abs(a), 0.15, 0.015), 3);
  if (n > 0 && ball(x, v - 0.02, n - 0.5, 1.0) < dist() + 0.1) {
    melt(limb(x, v, n, 0, 0.46, 0.5, 0, 0.12, 0.84, 0.27, 0.15), 0.08, 1);
    melt(limb(ax, v, n, 0.1, 0.32, 0.64, 0.38, 0.12, 0.42, 0.13, 0.12), 0.06, 1);
    carve(egg(ax - 0.25, v - 0.36, n - 0.74, 0.15, 0.08, 0.16), 0.03, 5);
    add(egg(ax - 0.24, v - 0.36, n - 0.63, 0.09, 0.055, 0.06), 4);
    add(tube(ax, v, n, [0.03, 0.32, 0.88, 0.055, 0.24, 0.48, 0.8, 0.08, 0.54, 0.66, 0.5, 0.05]), 1);
    add(tube(ax, v, n, [0.05, 0.5, 0.8, 0.06, 0.3, 0.68, 0.64, 0.07, 0.52, 0.88, 0.36, 0.03]), 1);
    // Jaws apart, all teeth, spurs along the chin.
    add(egg(x, v + 0.18, n - 0.52, 0.3, 0.27, 0.2), 5);
    add(tube(ax, v, n, [0.36, 0.0, 0.4, 0.11, 0.3, -0.36, 0.52, 0.1, 0.0, -0.52, 0.72, 0.1]), 1);
    add(terrorCone(ax, v, n, [0.06, 0.06, 0.88, 0.06, -0.14, 0.86, 0.045, 0.17, 0.06, 0.78, 0.19, -0.16, 0.74, 0.05, 0.12, -0.48, 0.74, 0.11, -0.26, 0.78, 0.045, 0.25, -0.42, 0.62, 0.24, -0.22, 0.64, 0.04]), 6);
    add(terrorCone(ax, v, n, [0.0, -0.52, 0.74, 0.0, -0.88, 0.84, 0.11, 0.2, -0.48, 0.62, 0.3, -0.76, 0.66, 0.07, 0.34, -0.3, 0.5, 0.52, -0.46, 0.56, 0.06]), 1);
    carve(egg(ax - 0.07, v - 0.12, n - 1.0, 0.035, 0.045, 0.06), 0.02, 5);
  }
  // Horns, ribbed from root to tip.
  const h = max(ball(ax - 0.68, y + 0.26, z - 1.02, 1.02), 0) > dist() ? 9 : tube(ax, y, z, terrorHorn);
  if (h < 0.1) { const q = terrorReach(ax, y, z, terrorHorn) * 9, f = q - floor(q); add((h + 0.09 * abs(f - 0.5) * 2 - 0.02) * 0.85, 2); } else add(h, 2);
  // One plated horn on the forehead.
  add(limb(x, y, z, 0, -0.12, 1.36, 0, 0.2, 2.04, 0.19, 0.03), 3);
  return dist();
}, { step: 0.66, defaults: { eye: '#1c1214', maw: '#1c1214' } });

// --- Sandun: Pepper ------------------------------------------------------------------------------
// A hedgehog lying on its back: a smooth pear of a belly set in a pillow of short spines,
// button eyes, round ears, paws up.

const pepperPear = (x, v) => disc(x, v + 0.17, 0.88 - 0.32 * smooth(-0.15, 0.5, v), 0.74);

model('c741ffd5', 'Sandun', 'Pepper', 'body belly ear inner paw foot eye nose', { ear: 'belly', inner: 'ear', paw: 'belly', foot: 'paw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, f = 1 + 0.12 * z;
  begin();
  add(smax(smax(box(x * f, y * f - 0.04, z - 0.42, 1.02, 1.01, 0.86, 0.42), n - 0.56, 0.4), -z, 0.05), 0);
  const pear = pepperPear(x, v);
  if (dist() < 0.08 && (n < 0.2 || pear > -0.04)) {
    // Spines lie outwards from the belly in rows.
    const a = atan2(x, v + 0.17), r = 1.5 * atan2(hypot(x, v + 0.17), n + 0.35);
    swell(0.075 * scales(a * (4 + 3 * min(r, 1.4)), 9 - r, 0.9, 0.15) - 0.045);
  }
  if (n > 0) {
    raise(pear, 0.07, 1, 0.08);
    melt(egg(x, v + 0.3, n - 0.38, 0.6, 0.5, 0.26), 0.15, 1);
    // Ears.
    const e = hypot(ax - 0.62, v - 0.36);
    add(smax(e - 0.16, abs(n - 0.56) - 0.11, 0.08), 2);
    if (n > 0.56) { carve(egg(ax - 0.61, v - 0.35, n - 0.7, 0.1, 0.1, 0.08), 0.02, 3); }
    // Muzzle, nose and eyes.
    melt(egg(x, v - 0.1, n - 0.64, 0.24, 0.17, 0.12), 0.14, 1);
    add(egg(x, v - 0.15, n - 0.78, 0.105, 0.075, 0.07), 7);
    add(egg(ax - 0.31, v - 0.2, n - 0.65, 0.07, 0.09, 0.07), 6);
    // Paws and feet.
    add(limb(ax, v, n, 0.52, -0.14, 0.64, 0.38, -0.25, 0.7, 0.095, 0.095), 4);
    add(limb(ax, v, n, 0.62, -0.46, 0.5, 0.5, -0.74, 0.52, 0.1, 0.12), 5);
    if (material() === 5 && v < -0.66) swell(-0.03 * smooth(0.025, 0, abs(abs(ax - 0.5) - 0.045)));
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', nose: '#17151a' } });

// --- Sandun: Salt --------------------------------------------------------------------------------
// A seal pup as a plump cushion: big black eyes, two dots for brows, a puffed muzzle and stub flippers.

model('cf8c7b36', 'Sandun', 'Salt', 'body muzzle eye nose dot', { muzzle: 'body', nose: 'eye', dot: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, f = 1 + 0.12 * z;
  begin();
  add(smax(smax(box(x * f, y * f - 0.04, z - 0.42, 1.02, 1.01, 0.9, 0.54), n - 0.6, 0.45), -z, 0.05), 0);
  // Flippers held against the sides.
  melt(limb(ax, v, n, 0.8, -0.42, 0.26, 0.97, -0.46, 0.12, 0.15, 0.14), 0.06, 0);
  if (dist() < 0.05) swell(0.02 * noise(x * 13, y * 13, z * 13, 4) - 0.01);
  if (n > 0) {
    raise(disc((ax - 0.62) * 0.9 + (v + 0.52) * 0.4, (v + 0.52) * 0.9 - (ax - 0.62) * 0.4, 0.21, 0.15), 0.07, 0, 0.07);
    // Folds of the neck either side of the face.
    melt(egg(x, v - 0.2, n - 0.34, 0.8, 0.62, 0.34), 0.08, 0);
    melt(egg(x, v - 0.1, n - 0.62, 0.26, 0.2, 0.14), 0.12, 0);
    add(egg(ax - 0.105, v - 0.08, n - 0.72, 0.145, 0.145, 0.12), 1);
    add(egg(x, v - 0.205, n - 0.8, 0.085, 0.06, 0.06), 3);
    add(egg(ax - 0.39, v - 0.27, n - 0.62, 0.145, 0.165, 0.1), 2);
    raise(disc(ax - 0.12, v - 0.55, 0.055), 0.03, 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- SodieCaps: Happy Camper ---------------------------------------------------------------------
// A square-headed cat tucked into a sleeping bag, wide awake, paws and tail making lumps in the cover.

model('3ce9f133', 'SodieCaps', 'Happy Camper', 'body bag eye pupil shine nose ear', { eye: 'body', nose: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The bag: a thin mat under the head, thick over the body.
  add(cap(x, y, z, 0.9, 0.08, 0, 0.62), 1);
  const hem = -0.16 + 0.05 * sin(x * 2.4 + 0.6);
  // Head: a block with soft corners and a flat face.
  let head = smax(smax(rect(x, y - 0.1, 0.92 - 0.1 * (z - 0.5), 0.84 - 0.05 * z, 0.24), max(z - 1.36, 0.2 - z), 0.22), max(n - 0.52, v - 0.78), 0.2);
  add(head, 0);
  // Ears: the front corners drawn up into points, each with a ridge running back from it.
  const u = ax - 0.56, w = v - 0.6, ear = (abs(u - 0.1 * w) - 0.31 * (1 - w / 0.52)) * 0.85;
  melt(smax(smax(smax(ear, w - 0.34, 0.12), -w - 0.03, 0.05), abs(n - 0.26 + 0.1 * w) - 0.25 + 0.2 * max(w, 0), 0.08) * 0.9, 0.08, 0);
  if (n > 0.3) paint(max(abs(u - 0.1 * w) - 0.17 * (1 - (w - 0.02) / 0.28), 0.0 - w), 6);
  if (n > 0) {
    // Body under the cover, with a rolled hem.
    const bag = smax(wedge(x, y, z, 0.94, 0.14, 1.2, 0.56, 0.18), v - hem, 0.1);
    melt(bag, 0.03, 1);
    melt(smax(limb(ax, v - hem + 0.02, n, 0, -0.1, 0.52, 0.86, -0.1, 0.42, 0.14, 0.12), abs(v - hem + 0.1) - 0.14, 0.04), 0.03, 1);
    if (material() === 1) {
      melt(egg(x - 0.02, v + 0.58, n - 0.56, 0.24, 0.22, 0.22), 0.07, 1);
      melt(egg(ax - 0.63, v + 0.72, n - 0.44, 0.27, 0.24, 0.25), 0.08, 1);
    }
    if (material() === 1) carve(hypot(v - hem + 0.25 + 0.03 * sin(x * 5), n - 0.62) - 0.05, 0.04, 1);
    if (material() === 0 && v > hem) {
      melt(egg(x, v - 0.1, n - 0.4, 0.5, 0.26, 0.17), 0.14, 0);
      raise(disc(ax - 0.37, v - 0.35, 0.22), 0.05, 2);
      if (dist() < 0.06) { const e = hypot(ax - 0.365, v - 0.355); if (material() === 2) { paint(e - 0.145, 3); paint(hypot(x + 0.365 - (x > 0 ? 0.73 : 0) + 0.05, v - 0.42) - 0.062, 4); } }
      add(tri(x, 0.24 - v, 0.1) > 0.08 ? 9 : max(tri(x, 0.2 - v, 0.11), abs(n - 0.56) - 0.08), 5);
    }
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#17151a', shine: '#f4f2ee' } });

// --- SodieCaps: Mage -----------------------------------------------------------------------------
// A little wizard with only two eyes for a face, under a bowl of a hat with a wide brim worn askew;
// its bent end lies behind one shoulder and a bobble over the other. A bow ties the cloak.

model('8f3a42', 'SodieCaps', 'Mage', 'body hat tail pom face eye bow collar', { tail: 'hat', pom: 'hat', bow: 'body', collar: 'body', eye: 'face' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Cloak: a low cap, its front split under the bow.
  add(wedge(x, y, z, 0.78, 0.1, 0.92, 0.36, 0.14), 0);
  if (n > 0 && v < -0.4) carve(max(abs(x - 0.03) - 0.22 * (-0.62 - v) - 0.02, v + 0.62), 0.05, 0);
  // Flap of the hat at the far left corner.
  add(box(x + 0.72, y - 0.6, z - 0.92, 0.26, 0.24, 0.3, 0.06), 2);
  add(ball(x - 0.72, y - 0.56, z - 1.26, 0.155), 3);
  if (n > -0.2) {
    // The collar, gathered round the face and drawn down to the bow.
    const q = disc(x, v + 0.1, 0.86, 0.56);
    melt(max(hypot(q, n - 0.34) - 0.12, v - 0.06), 0.1, 7);
    melt(limb(abs(x), v, n, 0.12, -0.66, 0.5, 0.62, -0.5, 0.34, 0.1, 0.12), 0.08, 7);
    if (dist() < 0.05 && material() === 7) swell(0.03 * sin(x * 13 + v * 5));
    add(egg(x, v + 0.08, n - 0.38, 0.8, 0.52, 0.34), 4);
    const e = abs(x - 0.07) - 0.29;
    if (n > 0.4) raise(disc(e, v - 0.05, 0.13, 0.17), 0.04, 5);
    // The bow: two loops, two ends, a knot.
    const b = v + 0.7;
    add(min(tube(abs(x), b, n, [0.0, 0.0, 0.62, 0.05, 0.2, 0.08, 0.6, 0.075, 0.24, 0.04, 0.58, 0.06]), limb(abs(x), b, n, 0.02, 0, 0.62, 0.2, -0.13, 0.56, 0.045, 0.045), ball(x, b, n - 0.64, 0.085)), 6);
  }
  // The hat, tipped down to the right.
  const X = x, H = v + 0.03 * x - 0.32;
  const up = H * 0.94 - (n - 0.2) * 0.34, out = (n - 0.2) * 0.94 + H * 0.34, rr = hypot(X, out * 1.02);
  add(max(egg(X, up, out, 0.88, 0.74, 0.8), -up), 1);
  melt(smax(rr - 1.0, abs(up + 0.06 * rr * rr - 0.02) - 0.055, 0.05) * 0.9, 0.07, 1);
  return dist();
}, { step: 0.6, defaults: { eye: '#f4d83c' } });

// --- SodieCaps: Happy Camper (Smooth Face) ----------------------------------------------------------
// A square-headed cat flat on its back in a sleeping bag, arms folded behind its head, with two
// feet and a round belly pushing up the cover. The face is smooth, with two dots and a curly mouth painted on.

model('b2ad0db1', 'SodieCaps', 'Happy Camper (Smooth Face)', 'body head ear arm bag cuff foot knob eye mouth', { head: 'body', ear: 'head', arm: 'head', bag: 'body', cuff: 'bag', foot: 'bag', knob: 'bag' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The mat it lies on, then the bag drawn up to the chin.
  add(wedge(x, y, z, 0.9, 0.16, 1.0, 0.1, 0.1), 0);
  const w = wedge(x, y, z, 0.95, 0.24, 1.2, 0.34, 0.2);
  add(smax(w, v + 0.14, 0.05), 4);
  if (n > -0.5) {
    melt(egg(ax - 0.6, v + 0.72, n - 0.28, 0.25, 0.2, 0.24), 0.2, 6);
    melt(egg(x, v + 0.46, n - 0.36, 0.2, 0.2, 0.25), 0.1, 7);
    add(smax(w - 0.05, abs(v + 0.17 + 0.09 * x * x) - 0.12, 0.07), 5);
  }
  // Elbows, head and ears.
  if (v > -0.3) {
    add(limb(ax, v, n, 0.9, 0.0, 0.08, 0.9, 0.34, -0.06, 0.14, 0.1), 3);
    add(box(x, v - 0.36, n + 0.08, 0.86 - 0.08 * v, 0.48, 0.54, 0.18), 1);
    if (n > 0.3 && material() === 1) { paint(disc(ax - 0.4, v - 0.42, 0.1), 8); paint(max(abs(hypot(ax - 0.095, v - 0.33) - 0.095) - 0.036, v - 0.34), 9); }
    if (v > 0.4) {
      const e = poly(ax, v, [0.16, 0.76, 0.78, 0.68, 0.74, 0.96, 0.62, 1.12, 0.5, 1.1]) - 0.03;
      melt(smax(e, abs(n - 0.18 + 0.4 * (v - 0.7)) - 0.24, 0.06), 0.04, 2);
      carve(egg(ax - 0.53, v - 0.86, n - 0.44, 0.15, 0.16, 0.12), 0.04, 2);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a1e', mouth: '#1c1a1e' } });

// --- SodieCaps: Flipper -----------------------------------------------------------------------------
// A dolphin in a coat flogging a wad of notes: a great smooth dome of a head that runs into a short broad beak,
// a long smile that ends under the eyes, sloping shoulders, and the money held up in one fin.

model('40ef793e', 'SodieCaps', 'Flipper', 'body head jaw eye money button mouth', { head: 'body', jaw: 'head', eye: 'head', money: 'body', button: 'body', mouth: 'jaw' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.5, 0.3, 0, 0.96), 0);
  if (dist() > 0.95) return dist() - 0.8;
  // Seams where the sleeves meet the coat, and one button.
  if (y < -0.3 && dist() < 0.06) {
    sink(min(line(x, z, -0.4, 0.62, -0.62, 0.02, 0.025), line(x, z, 0.5, 0.66, 0.72, 0.05, 0.025)), 0.05, 0, 0.03);
    raise(abs(hypot(x + 0.33, z - 0.32) - 0.075) - 0.025, 0.035, 5, 0.03);
  }
  if (x > 0.3 && dist() < 0.09) sink(line(y, z, 0.42, 0.74, -0.2, 0.34, 0.035), 0.06, 0, 0.03);
  // Forehead, then the beak: f runs down its length and g comes up out of it.
  melt(egg(x, y - 0.14, z - 1.04, 0.62, 0.6, 0.6), 0.16, 1);
  if (z > 0.3) {
    const f = -(y + 0.3) * 0.86 - (z - 0.98) * 0.51, g = (z - 0.98) * 0.86 - (y + 0.3) * 0.51;
    const upper = limb(x, f, g, 0, -0.14, -0.02, 0, 0.41, -0.02, 0.56, 0.27);
    // The lower jaw stands out all round the upper, with the dark line of the mouth between them.
    if (f > -0.3) {
      add(smax(limb(x, f, g, 0, -0.14, -0.1, 0, 0.43, -0.12, 0.64, 0.36), g - 0.01, 0.05), 2);
      if (f > -0.2) carve(upper - 0.045, 0.02, 6);
    }
    melt(upper, 0.05, 1);
    melt(egg(x, f - 0.41, g - 0.03, 0.27, 0.25, 0.26), 0.06, 1);
    // Eyes: slanted half moons at the corners of the mouth.
    const p = (ax - 0.49) * 0.85 + (f + 0.09) * 0.53, q = (f + 0.09) * 0.85 - (ax - 0.49) * 0.53;
    add(egg(p, q, g - 0.16, 0.12, 0.18, 0.15), 3);
    carve(ring(x, y - 0.18, z - 1.64, 0.06, 0.025), 0.03, 1);
  }
  // The money.
  if (x < 0 && y < 0.1) {
    const p = (x + 0.73) * 0.86 + (y + 0.74) * 0.5, q = (y + 0.74) * 0.86 - (x + 0.73) * 0.5, h = z - 0.6, r = q * 0.75 + h * 0.66, t = h * 0.75 - q * 0.66;
    add(limb(x, y, z, -0.5, -0.42, 0.46, -0.84, -0.84, 0.26, 0.2, 0.07), 0);
    const b = box(p, r + 0.4 * t * t, t, 0.24, 0.14, 0.34, 0.03);
    add(b, 4);
    if (material() === 4 && (abs(p) > 0.2 || abs(t) > 0.3)) sink(abs(every(r + 0.4 * t * t, 3, 0.08)) - 0.012, 0.035, 4, 0.02);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1d1c20' } });

// --- SodieCaps: Catjam ------------------------------------------------------------------------------
// The bobbing cat, wide-cheeked and flat-eared, in a bear hood that has a face of its own on top.

model('79857f7a', 'SodieCaps', 'Catjam', 'body rim inner snout cross bead face fold muzzle nose eye slit cord', {
  rim: 'body', inner: 'body', snout: 'inner', bead: 'cross', fold: 'face', muzzle: 'face', cord: 'inner',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.32, 1.14, 0.26, 0.3), 0);
  // Bear ears standing on the top corners.
  const e = hypot(ax - 0.7, v - 0.78);
  add(smax(e - 0.27, abs(n - 0.08) - 0.13, 0.12), 1);
  if (n > 0) {
    carve(egg(ax - 0.7, v - 0.78, n - 0.27, 0.19, 0.19, 0.1), 0.03, 2);
    // The bear's own face over the cat's brow.
    melt(egg(x, v - 0.72, n - 0.2, 0.22, 0.19, 0.2), 0.03, 3);
    if (v > 0.5) raise(min(line(ax, v, 0, 0.74, 0.09, 0.82, 0.035), line(x, v, 0, 0.74, 0, 0.62, 0.032), line(ax, v, 0, 0.63, 0.06, 0.6, 0.025)), 0.03, 4);
    add(egg(ax - 0.36, v - 0.68, n - 0.24, 0.115, 0.085, 0.08), 5);
    // Cords hanging out of the hood.
    if (v < -0.6) add(tube(ax, v, n, [0.26, -0.74, 0.28, 0.05, 0.28, -0.9, 0.3, 0.05, 0.24, -1.02, 0.26, 0.04]), 12);
    // The cat: a wide furry disc.
    const V = v + 0.14;
    const f = egg(x, V, n - 0.16, 0.92, 0.7, 0.36);
    add(f < 0.06 ? f - 0.016 * sin(atan2(V + 0.05, x) * 26 + 11 * noise(x * 5, V * 5, 1, 6)) * smooth(0.45, 0.8, hypot(x, V * 1.25)) : f, 6);
    melt(egg(ax - 0.19, V + 0.28, n - 0.45, 0.26, 0.19, 0.17), 0.06, 8);
    melt(egg(x, V + 0.48, n - 0.38, 0.18, 0.1, 0.13), 0.04, 6);
    melt(limb(x, V, n, 0, 0.12, 0.44, 0, -0.1, 0.55, 0.12, 0.09), 0.1, 6);
    add(egg(x, V + 0.11, n - 0.63, 0.105, 0.07, 0.07), 9);
    sink(line(x, V, 0, -0.16, 0, -0.32, 0.022), 0.05, 8, 0.02);
    // Eyes with upright slits.
    carve(egg(ax - 0.33, V - 0.13, n - 0.54, 0.18, 0.14, 0.09), 0.06, 6);
    add(egg(ax - 0.34, V - 0.12, n - 0.46, 0.13, 0.115, 0.08), 10);
    paint(max(rect(ax - 0.34, V - 0.12, 0.033, 0.085), 0.3 - n), 11);
    // Ears folded forward and down.
    const fold = poly(ax, V, [0.42, 0.54, 0.74, 0.48, 0.8, 0.22, 0.64, 0.24]) - 0.02;
    add(smax(fold, abs(n - 0.45 + 0.45 * (ax - 0.4)) - 0.045, 0.03), 7);
  }
  return dist();
}, { step: 0.7, defaults: { cross: '#1a191d', eye: '#5cc49c', nose: '#f0a8b8', slit: '#17151a' } });

// --- Crystal Pieces: Kyuna --------------------------------------------------------------------------
// A fox girl with her hands tucked in her sleeves. Fire curls right over her head and ends in a
// fox's skull at her side; a festival mask sits on her hair.

const KYUNA_FIRE = [[0.84, -0.4, 0.1, 1.04, -0.26, 1.1, 0.0, 0.16], [0.9, -0.04, 0.12, 1.09, 0.1, 1.15, 0.36, 0.17], [0.86, 0.3, 0.12, 1.06, 0.48, 1.05, 0.76, 0.17], [0.7, 0.6, 0.12, 0.88, 0.8, 0.82, 1.06, 0.17], [0.42, 0.82, 0.1, 0.58, 1.0, 0.46, 1.2, 0.16], [0.08, 0.92, 0.1, 0.2, 1.06, 0.06, 1.24, 0.15]];
const KYUNA_LOCKS = [[0.1, 0.84, 0.28, -0.14, 0.58, 0.46, -0.4, 0.3, 0.54], [0.1, 0.84, 0.28, 0.12, 0.58, 0.48, -0.06, 0.3, 0.6], [0.1, 0.84, 0.28, -0.44, 0.62, 0.34, -0.72, 0.18, 0.4], [0.14, 0.84, 0.28, 0.42, 0.58, 0.44, 0.3, 0.3, 0.58], [0.14, 0.84, 0.26, 0.62, 0.6, 0.32, 0.76, 0.14, 0.38]];

/** Is a part whose nearest point is at least d away worth measuring? */
const kyunaNear = (d) => d < dist() + 0.06;

const kyunaFire = (x, v, n, m) => {
  if (!kyunaNear(max(n - 0.08, 0.58 - hypot(x, v)))) return;
  const ax = abs(x), u = v - 0.06 * sign(x), w = n + 0.03 * sin(ax * 9 + v * 7);
  add(tube(ax, u, w, [0.84, -0.44, -0.2, 0.1, 0.92, -0.05, -0.22, 0.16, 0.84, 0.42, -0.24, 0.18, 0.5, 0.76, -0.24, 0.19, 0, 0.88, -0.22, 0.19]), m);
  for (const [a, b, c, d, e, f, g, r] of KYUNA_FIRE) if (kyunaNear(hypot(ax - d, u - e) - 0.5)) melt(min(limb(ax, u, w, a, b, c - 0.24, d, e, -0.16, r, r * 0.8), limb(ax, u, w, d, e, -0.16, f, g, -0.22, r * 0.8, 0.02)), 0.05, m);
};

model('6be135d7', 'Crystal Pieces', 'Kyuna', 'body cuff skin cheek brow eye iris pupil mouth hair ear flame fox mark mask', {
  cuff: 'body', cheek: 'skin', brow: 'hair', ear: 'hair', fox: 'flame', mask: 'hair',
}, (X, y, z) => {
  const x = X - 0.1, ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Robe: a soft bun, with both sleeves hanging together in front.
  add(max(smin(egg(x, y + 0.02, z - 0.34, 0.94, 0.92, 0.56), egg(x, v + 0.72, n - 0.12, 0.9, 0.42, 0.56), 0.1), -z), 0);
  // Hair at the back and sides, then the wide soft face.
  add(egg(x, v - 0.2, n + 0.04, 0.94, 0.66, 0.62), 9);
  if (n > 0.1 && v < -0.2 && kyunaNear(box(x, v + 0.66, n - 0.54, 0.5, 0.28, 0.2))) add(egg((ax - 0.22) * 0.8 + (v + 0.64) * 0.6, (v + 0.64) * 0.8 - (ax - 0.22) * 0.6, n - 0.57, 0.155, 0.28, 0.17), 1);
  if (kyunaNear(ax * -1 + 0.6)) {
    add(limb(ax, v, n, 0.84, 0.0, 0.06, 0.9, -0.5, 0.06, 0.16, 0.05), 9);
    add(egg(ax - 0.62, v - 0.76, n - 0.02, 0.21, 0.24, 0.13), 9);
    if (n > 0) paint(egg(ax - 0.62, v - 0.76, n - 0.12, 0.14, 0.17, 0.1), 10);
  }
  kyunaFire(X, v, n, 11);
  if (n > 0 && kyunaNear(box(x, v - 0.1, n - 0.3, 0.9, 0.76, 0.42))) {
    add(box(x, v + 0.1, n - 0.18, 0.77, 0.4, 0.42, 0.28), 2);
    paint(max(disc(ax - 0.54, v + 0.24, 0.13, 0.07), 0.3 - n), 3);
    add(egg(ax - 0.35, v + 0.05, n - 0.54, 0.175, 0.16, 0.09), 5);
    paint(max(disc(ax - 0.33, v + 0.05, 0.125, 0.14), 0.3 - n), 6);
    paint(max(disc(ax - 0.33, v + 0.03, 0.055, 0.075), 0.3 - n), 7);
    paint(max(disc(x, v + 0.25, 0.12, 0.055), 0.3 - n), 8);
    add(limb(ax, v, n, 0.2, 0.14, 0.6, 0.5, 0.2, 0.55, 0.065, 0.05), 4);
    if (v > -0.1) for (const [a, b, c, d, e, f, g, h, i] of KYUNA_LOCKS) melt(tube(x, v, n, [a, b, c, 0.15, d, e, f, 0.17, g, h, i, 0.04]), 0.02, 9);
  }
  // Mask over the right temple.
  if (x > 0.2 && v > -0.2 && n > 0) {
    const p = x - 0.64, q = v - 0.32;
    add(smax(poly(abs(p), q, [0, -0.27, 0.1, -0.2, 0.2, 0.02, 0.2, 0.32, 0.08, 0.2, 0, 0.2]) - 0.02, abs(n - 0.6 + 0.5 * p * p + 0.1 * p) - 0.07, 0.05), 14);
  }
  // The fox: long muzzle hanging down, ears swept back into the fire.
  if (X < -0.3 && kyunaNear(box(X + 0.92, v, n - 0.3, 0.32, 0.62, 0.36))) {
    const p = X + 0.9, q = abs(p + 0.08 * v);
    add(egg(p, v - 0.02, n - 0.26, 0.3, 0.28, 0.24), 12);
    melt(limb(p, v, n, 0, -0.08, 0.36, -0.08, -0.5, 0.5, 0.19, 0.1), 0.08, 12);
    melt(limb(q, v, n, 0.15, 0.18, 0.22, 0.24, 0.54, 0.1, 0.13, 0.02), 0.04, 12);
    if (n > 0.2) paint(min(line(q, v, 0.08, -0.08, 0.2, 0.04, 0.05), line(p, v, 0, 0.1, 0, 0.22, 0.045), disc(p + 0.08, v + 0.55, 0.065, 0.05)), 13);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f6f3f0', pupil: '#1d1b22', mouth: '#d8563c', mark: '#c8202c' } });

// --- Crystal Pieces: Yuito --------------------------------------------------------------------------
// Kyuna's brother, cross-legged with his hands on his knees: raccoon ears, a leaf on his head
// and a ring of fire standing up behind him.

const YUITO_LOCKS = [[0.3, 0.84, 0.24, -0.1, 0.62, 0.46, -0.6, 0.36, 0.44], [0.3, 0.84, 0.24, 0.06, 0.56, 0.5, -0.3, 0.36, 0.56], [0.34, 0.84, 0.24, 0.34, 0.56, 0.5, 0.1, 0.38, 0.58], [0.36, 0.84, 0.24, 0.6, 0.58, 0.36, 0.64, 0.34, 0.46]];

model('79bec345', 'Crystal Pieces', 'Yuito', 'body collar belt leg hand skin cheek brow eye iris pupil mouth hair side ear leaf flame', {
  collar: 'body', belt: 'collar', leg: 'body', hand: 'skin', cheek: 'skin', brow: 'hair', side: 'hair', leaf: 'hair', ear: 'hair',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(max(smin(egg(x, y - 0.04, z - 0.36, 0.86, 0.84, 0.56), egg(x, v + 0.56, n - 0.1, 0.82, 0.42, 0.52), 0.1), -z), 0);
  add(egg(x, v - 0.28, n + 0.04, 0.9, 0.62, 0.6), 12);
  if (n > -0.2 && v < 0.1 && kyunaNear(box(x, v + 0.74, n - 0.34, 0.94, 0.4, 0.44))) {
    // Crossed legs make two fat lobes; the arms come down to them.
    add(limb(ax, v, n, 0.16, -0.9, 0.4, 0.64, -0.88, 0.3, 0.19, 0.24), 3);
    add(limb(ax, v, n, 0.72, -0.34, 0.14, 0.62, -0.56, 0.42, 0.2, 0.18), 0);
    add(egg(ax - 0.5, v + 0.62, n - 0.62, 0.15, 0.115, 0.12), 4);
    if (n > 0.3) {
      paint(max(abs(v + 0.36 + 0.8 * ax) - 0.09, ax - 0.4), 1);
      add(limb(ax, v, n, 0, -0.6, 0.64, 0.36, -0.6, 0.56, 0.08, 0.075), 2);
      add(egg(x, v + 0.6, n - 0.7, 0.12, 0.09, 0.07), 2);
    }
  }
  kyunaFire(x, v, n, 16);
  if (v > -0.5 && kyunaNear(0.5 - ax)) {
    // Hair in fat curls behind the ears.
    if (n < 0.5) for (const [a, b, c] of [[0.82, 0.32, 0.12], [0.86, 0.06, 0.1], [0.82, -0.18, 0.08]]) melt(ball(ax - a, v - b, n - c, 0.17), 0.04, 13);
    add(egg(ax - 0.62, v - 0.8, n - 0.02, 0.21, 0.23, 0.13), 14);
  }
  if (n > 0 && kyunaNear(box(x, v - 0.26, n - 0.36, 0.86, 0.68, 0.42))) {
    add(box(x, v - 0.03, n - 0.18, 0.77, 0.41, 0.42, 0.34), 5);
    paint(max(disc(ax - 0.54, v + 0.17, 0.13, 0.07), 0.3 - n), 6);
    add(egg(ax - 0.36, v - 0.05, n - 0.54, 0.175, 0.165, 0.09), 8);
    paint(max(disc(ax - 0.34, v - 0.05, 0.12, 0.13), 0.3 - n), 9);
    paint(max(disc(ax - 0.34, v - 0.05, 0.055, 0.07), 0.3 - n), 10);
    paint(max(disc(x, v + 0.18, 0.12, 0.055), 0.3 - n), 11);
    add(limb(ax, v, n, 0.24, 0.29, 0.58, 0.5, 0.3, 0.54, 0.07, 0.055), 7);
    if (v > 0) for (const [a, b, c, d, e, f, g, h, i] of YUITO_LOCKS) melt(tube(x, v, n, [a, b, c, 0.15, d, e, f, 0.17, g, h, i, 0.05]), 0.02, 12);
    if (dist() < 0.05 && x > 0.3 + 0.3 * (v - 0.5) && material() === 12) paint(-1, 13);
    // The leaf, creased along the middle.
    if (v > 0.2) {
      const p = (x - 0.18) * 0.8 + (v - 0.68) * 0.6, q = (v - 0.68) * 0.8 - (x - 0.18) * 0.6;
      add(smax(max(hypot(p, q - 0.16) - 0.36, hypot(p, q + 0.16) - 0.36), abs(n - 0.66 + 0.55 * (v - 0.6) + 0.12 * abs(q)) - 0.09, 0.04), 15);
      if (material() === 15) sink(abs(q) - 0.012, 0.03, 15, 0.02);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f6f3f0', pupil: '#1d1b22', mouth: '#d8563c' } });

// --- Crystal Pieces: Drageris (GB) ------------------------------------------------------------------
// The tubby dragon alive and well: flat head as wide as the key, a grin from cheek to cheek with the
// tongue out, three stubby horns and both hands on a round white belly.

model('65ed7e99', 'Crystal Pieces', 'Drageris (GB)', 'body jaw belly eye iris horn claw tongue spot', { belly: 'jaw', claw: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.22, 0.88, 0.88, 0.22, 0.2), 0);
  add(egg(x, v + 0.52, n + 0.06, 0.94, 0.62, 0.7), 0);
  const u = x * (1 + 0.24 * (v - 0.2)), head = box(u, v - 0.4, n + 0.04, 0.96, 0.54, 0.58, 0.36);
  if (min(dist(), head) > 0.6) return min(dist(), head) - 0.45;
  // Belly in two soft folds, hands on either side of it, feet below.
  if (n > 0 && v < 0) {
    add(egg(x, v + 0.68, n - 0.34, 0.6, 0.38, 0.4), 2);
    if (material() === 2) sink(min(abs(v + 0.86 - 0.24 * x * x), abs(v + 0.72 - 0.24 * x * x)) - 0.012, 0.03, 2, 0.02);
    add(tube(ax, v, n, [0.9, -0.3, 0.1, 0.19, 0.86, -0.5, 0.34, 0.17, 0.66, -0.5, 0.56, 0.12]), 0);
    for (const a of [-0.09, 0, 0.09]) add(limb(ax, v, n, 0.64, -0.49 + a, 0.6, 0.46, -0.52 + 1.3 * a, 0.68, 0.065, 0.045), 0);
    paint(egg(ax - 0.86, v + 0.42, n - 0.42, 0.1, 0.09, 0.2), 8);
  }
  add(egg(ax - 0.72, v + 0.95, n - 0.14, 0.3, 0.21, 0.34), 0);
  if (n > 0 && v < -0.7) add(egg(every(ax - 0.72, 4, 0.155), v + 1.06, n - 0.38, 0.085, 0.09, 0.13), 6);
  // Spots along the flanks and over the back.
  if (dist() < 0.05 && material() === 0 && x > 0.5) paint(min(ball(y - 0.1, z - 0.5, 0, 0.12), ball(y + 0.36, z - 0.28, 0, 0.1), ball(y - 0.55, z - 0.3, 0, 0.12)), 8);
  add(head, 0);
  paint(min(hypot(x - 0.24, y - 0.75), hypot(x + 0.4, y - 0.6)) - 0.13, 8);
  if (n > -0.3) {
    // Lower jaw: a fat pale band that climbs into both cheeks.
    add(tube(ax, v, n, [0, -0.06, 0.5, 0.2, 0.5, -0.06, 0.44, 0.22, 0.86, 0.14, 0.12, 0.2, 0.9, 0.34, -0.06, 0.13]), 1);
    // Upper lip and the broad nose resting on it.
    add(tube(ax, v, n, [0, 0.2, 0.58, 0.17, 0.4, 0.19, 0.5, 0.13, 0.8, 0.4, 0.2, 0.12]), 0);
    if (n > 0) {
      melt(egg(x, v - 0.26, n - 0.6, 0.38, 0.21, 0.22), 0.07, 0);
      carve(egg(ax - 0.2, v - 0.3, n - 0.82, 0.045, 0.035, 0.06), 0.03, 0);
      // Eyes bulging at the corners under heavy lids.
      add(egg(ax - 0.56, v - 0.55, n - 0.44, 0.25, 0.24, 0.21), 3);
      paint(egg(ax - 0.55, v - 0.55, n - 0.64, 0.165, 0.165, 0.15), 4);
      melt(tube(ax, v, n, [0.3, 0.62, 0.54, 0.07, 0.42, 0.79, 0.52, 0.085, 0.66, 0.83, 0.42, 0.085, 0.84, 0.66, 0.26, 0.07]), 0.06, 0);
      add(egg(x - 0.42, v - 0.0, n - 0.68, 0.115, 0.13, 0.09), 7);
    }
  }
  // Horns.
  if (v > 0.4) {
    add(limb(x, v, n, 0, 0.8, 0.42, 0, 1.08, 0.48, 0.16, 0.05), 5);
    add(limb(ax, v, n, 0.9, 0.74, 0.14, 1.05, 0.95, 0.18, 0.155, 0.055), 5);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f3f1ee', iris: '#26242a', tongue: '#e84c3c', spot: '#e84c3c' } });

// --- Crystal Pieces: .Diviana. -----------------------------------------------------------------------
// A white puppy playing the superheroine: long hair, a tiara, a wrap of a visor and a caped suit
// with a jagged gold collar.

const DIVIANA_COLLAR = [0, -0.9, 0.15, -0.68, 0.32, -0.8, 0.48, -0.6, 0.72, -0.66, 0.76, -0.4, 0.36, -0.48, 0, -0.52];

const DIVIANA_HAIR = [
  [-0.14, 1.02, 0.36, 0.1, -0.46, 0.96, 0.44, 0.17, -0.8, 0.66, 0.38, 0.18, -0.84, 0.3, 0.3, 0.15, -1.02, 0.04, 0.24, 0.03],
  [-0.12, 0.92, 0.5, 0.06, -0.38, 0.8, 0.56, 0.11, -0.66, 0.6, 0.52, 0.11, -0.74, 0.32, 0.46, 0.03],
  [0.0, 1.02, 0.36, 0.1, 0.4, 1.0, 0.44, 0.17, 0.8, 0.74, 0.42, 0.18, 0.84, 0.36, 0.36, 0.16, 0.98, 0.04, 0.32, 0.12, 0.84, -0.2, 0.32, 0.02],
  [0.0, 0.92, 0.52, 0.06, 0.32, 0.84, 0.58, 0.12, 0.64, 0.64, 0.54, 0.12, 0.72, 0.38, 0.48, 0.03],
  [0.5, 1.0, 0.04, 0.17, 0.98, 0.72, 0.04, 0.18, 0.96, 0.32, 0.02, 0.17, 1.06, -0.02, 0.04, 0.14, 0.92, -0.42, 0.1, 0.02],
  [0.4, 0.95, -0.3, 0.18, 0.96, 0.6, -0.32, 0.19, 0.97, 0.12, -0.34, 0.16, 1.06, -0.22, -0.28, 0.02],
];

model('33369d95', 'Crystal Pieces', '.Diviana.', 'body cape stripe gold face nose tongue visor rim tiara hair paw', { cape: 'body', stripe: 'cape', rim: 'visor' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Suit with folds pulled towards the collar, a stripe on the shoulder, cape behind it.
  add(box(x, y, z - 0.28, 0.94, 0.94, 0.34, 0.26), 0);
  melt(egg(x, v + 0.36, n + 0.06, 0.94, 0.46, 0.52), 0.1, 0);
  if (dist() < 0.07) {
    if (ax > 0.5 && n < 0.34 - 0.1 * v) paint(-1, n < 0.06 ? 1 : 2);
    if (poly(ax, v, DIVIANA_COLLAR) > 0.02) swell(0.03 * sin((material() === 0 ? v * 0.8 - ax * 0.7 : n * 0.9 + v * 0.5) * 26));
  }
  // Paws: two in front, one at each side.
  if (v < -0.5) for (const [a, b, c] of [[0.32, -1.02, 0.36], [0.84, -0.94, 0.06]]) {
    add(egg(ax - a, v - b, n - c, 0.21, 0.18, 0.26), 11);
    if (n > c && material() === 11) sink(abs(abs(ax - a) - 0.065) - 0.012, 0.035, 11, 0.02);
  }
  if (v > -0.8) {
    // The head is a rounded block.
    add(box(x, v - 0.12, n - 0.14, 0.74, 0.66, 0.42, 0.26), 4);
    if (n > 0.2) {
      melt(egg(ax - 0.15, v + 0.09, n - 0.6, 0.19, 0.17, 0.18), 0.03, 4);
      add(egg(x, v + 0.33, n - 0.6, 0.14, 0.15, 0.08), 6);
      const s = rect(x, v - 0.33 - 0.04 * x * x, 0.68, 0.21, 0.05), t = n - 0.62 + 0.16 * x * x;
      add(smax(s, abs(t) - 0.05, 0.03), 7);
      if (material() === 7 && dist() < 0.05) paint(-0.035 - s, 8);
      add(egg(x, v - 0.07, n - 0.77, 0.165, 0.125, 0.12), 5);
      // Tiara dipping to a point over the visor.
      add(smax(poly(ax, v, [0, 0.55, 0.3, 0.62, 0.6, 0.58, 0.5, 0.7, 0, 0.78]) - 0.02, abs(n - 0.54 + 0.1 * x * x) - 0.08, 0.05), 9);
      // Collar.
      if (v < -0.4) raise(poly(ax, v, DIVIANA_COLLAR), 0.07, 3);
    }
  }
  // Hair parted off centre, swept over both ears and longer on the right.
  if (v > -0.6) {
    add(smax(box(x, v - 0.42, n + 0.22, 0.9, 0.6, 0.52, 0.4), 0.05 - v, 0.1), 10);
    if (kyunaNear(max(0.4 - hypot(x * 0.8, v - 0.2), 0))) for (const p of DIVIANA_HAIR) add(tube(x, v, n, p), 10);
    // Strands follow the sweep of the hair, with a deep parting on top.
    if (material() === 10 && dist() < 0.06) {
      swell(0.026 * sin(hypot(x + 0.06, v * 0.9 - 0.1) * 44 + 2.4 * sin(atan2(v, x) * 4 + 3 * n)));
      if (v > 0.6) carve(max(abs(x + 0.07) - 0.03, 0.1 - n), 0.05, 10);
    }
  }
  return dist();
}, { step: 0.65, defaults: { gold: '#f4cc18', tiara: '#f4cc18', face: '#f3f1ef', paw: '#f3f1ef', nose: '#1d1b1e', tongue: '#d8584c' } });

// --- Crystal Pieces: Dragorex ------------------------------------------------------------------------
// A baby dragon trying to look dangerous: glassy slanted eyes under leaf-shaped brows, a ridge down
// the skull, a spiky ruff, and small clawed hands held over an armoured belly.

const DRAGOREX_RUFF = [[0.62, 0.8, 0.06, 0.88, 1.12, 0.06, 0.2], [0.86, 0.6, 0.0, 1.05, 0.76, 0.0, 0.15], [0.9, 0.36, 0.02, 1.08, 0.46, 0.0, 0.14], [0.88, 0.12, 0.08, 1.05, 0.14, 0.08, 0.13], [0.3, 0.94, -0.06, 0.38, 1.1, -0.08, 0.13]];

model('bd3523df', 'Crystal Pieces', 'Dragorex', 'body ruff ridge brow lid eye pupil snout jaw mouth tooth chin belly arm claw wing', {
  ruff: 'body', ridge: 'body', brow: 'ruff', lid: 'brow', snout: 'body', chin: 'claw', arm: 'body', tooth: 'claw', wing: 'ruff', belly: 'jaw',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.38, 0.9, 0.9, 0.46, 0.36), 0);
  add(egg(x, v - 0.4, n + 0.04, 0.95, 0.62, 0.68), 0);
  if (kyunaNear(v)) {
    // Belly plates, each lipped over the next and pointed in the middle.
    if (n > 0) {
      const b = egg(x, v + 0.56, n - 0.32, 0.52, 0.52, 0.42), s = (v + 1.2 + 0.4 * ax) / 0.2;
      add(b < 0.08 ? b - 0.05 * (s - floor(s)) : b, 12);
    }
    // Wings folded at the shoulder, arms bent up in front, wide clawed feet.
    if (kyunaNear(hypot(ax - 0.95, v + 0.16, n - 0.14) - 0.34)) add(egg(ax - 0.95, v + 0.16, n - 0.14, 0.2, 0.3, 0.22) - 0.02 * sin(v * 24 + ax * 14), 15);
    if (kyunaNear(box(ax - 0.7, v + 0.6, n - 0.34, 0.5, 0.52, 0.6))) {
      add(tube(ax, v, n, [0.86, -0.36, 0.16, 0.19, 0.8, -0.62, 0.42, 0.18, 0.52, -0.42, 0.66, 0.14]), 13);
      add(egg(ax - 0.7, v + 0.92, n - 0.1, 0.32, 0.21, 0.31), 13);
      if (n > 0 && v < -0.7) add(limb(every(ax - 0.7, 3, 0.21), v, n, 0, -0.98, 0.36, 0, -1.11, 0.47, 0.1, 0.035), 14);
      if (n > 0.2) {
        for (const a of [-0.12, 0, 0.12]) add(limb(ax, v, n, 0.48, -0.4 + a, 0.72, 0.32, -0.48 + 1.1 * a, 0.78, 0.075, 0.035), 14);
        
      }
    }
  }
  // Ruff: two long points on top, short ones down the cheeks.
  if (v > -0.2) for (const [a, b, c, d, e, f, r] of DRAGOREX_RUFF) melt(limb(ax, v, n, a, b, c, d, e, f, r, 0.02), 0.04, 1);
  if (n > 0 && v > -0.5 && kyunaNear(box(x, v - 0.3, n - 0.5, 0.95, 0.75, 0.42))) {
    // Lower jaw with a horny point on the chin, an open mouth, then the snout across it.
    if (v < 0.6) {
      melt(egg(x, v + 0.12, n - 0.42, 0.5, 0.2, 0.32), 0.04, 8);
      add(limb(x, v, n, 0, -0.22, 0.72, 0, -0.4, 0.74, 0.09, 0.02), 11);
      carve(egg(x, v + 0.0, n - 0.78, 0.36, 0.08, 0.24), 0.04, 9);
      melt(egg(x, v - 0.2, n - 0.54, 0.46, 0.19, 0.34), 0.08, 7);
      melt(limb(ax, v, n, 0.2, 0.12, 0.7, 0.52, 0.06, 0.46, 0.1, 0.08), 0.05, 7);
      carve(egg(ax - 0.14, v - 0.25, n - 0.87, 0.04, 0.03, 0.05), 0.02, 7);
      add(limb(ax, v, n, 0.22, 0.08, 0.76, 0.22, -0.04, 0.78, 0.055, 0.015), 10);
    }
    // Ridge from the nose up over the crown, notched like a tail.
    const s = (v - 0.3 + 0.3 * ax) / 0.17;
    if (v > 0.24) add(tube(ax * 0.72, v, n, [0, 0.36, 0.64, 0.1, 0, 0.68, 0.58, 0.14, 0, 1.0, 0.32, 0.14]) - 0.05 * (s - floor(s)), 2);
    // Eyes set aslant, with a rim.
    const p = (ax - 0.53) * 0.94 + (v - 0.39) * 0.34, q = (v - 0.39) * 0.94 - (ax - 0.53) * 0.34;
    add(egg(p, q, n - 0.4, 0.31, 0.26, 0.2), 4);
    add(egg(p, q, n - 0.48, 0.245, 0.205, 0.195), 5);
    paint(max(disc(p + 0.02, q + 0.01, 0.055, 0.13), 0.4 - n), 6);
    // Brows: two leaves springing from the bridge of the nose.
    if (v > 0.3) {
      melt(tube(ax, v, n, [0.18, 0.42, 0.7, 0.05, 0.32, 0.7, 0.62, 0.12, 0.44, 1.0, 0.44, 0.02]), 0.02, 3);
      melt(tube(ax, v, n, [0.22, 0.42, 0.7, 0.05, 0.54, 0.68, 0.6, 0.105, 0.86, 0.84, 0.38, 0.02]), 0.02, 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8b820', pupil: '#17151a', mouth: '#a81c24', claw: '#f1ede4', jaw: '#f0ddc4' } });

// --- Suited Up Keycaps: Sentinel ----------------------------------------------------------------------
// A gate guardian cut into the slope of the key: scowling brows, a button nose, and a mouth pulled down
// over a jutting jaw with a bead set in it. Two nubs for horns and one on each cheek.

model('e3260848', 'Suited Up Keycaps', 'Sentinel', 'body mask eye jaw lip bead horn nub', { mask: 'body', jaw: 'body', lip: 'jaw', bead: 'jaw', horn: 'body', nub: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.12, 1.12, 0.24, 0.1), 0);
  // The back edge flares out into two corners.
  melt(limb(ax, v, n, 0.5, 0.78, 0.0, 0.94, 0.72, -0.12, 0.1, 0.05), 0.1, 0);
  if (n > -0.1) {
    // Mask: brows, cheekbones and nose in one piece with slits for the eyes.
    add(smax(rect(ax, v - 0.18, 0.82, 0.34, 0.14), n - 0.32, 0.08), 1);
    melt(limb(ax, v, n, 0.14, 0.27, 0.4, 0.7, 0.42, 0.3, 0.12, 0.14), 0.05, 1);
    melt(limb(ax, v, n, 0.36, -0.07, 0.34, 0.72, -0.04, 0.27, 0.09, 0.1), 0.05, 1);
    carve(egg((ax - 0.44) * 0.97 + (v - 0.13) * 0.22, (v - 0.13) * 0.97 - (ax - 0.44) * 0.22, n - 0.42, 0.24, 0.075, 0.14), 0.04, 1);
    add(egg((ax - 0.44) * 0.97 + (v - 0.12) * 0.22, (v - 0.12) * 0.97 - (ax - 0.44) * 0.22, n - 0.29, 0.17, 0.085, 0.08), 2);
    melt(limb(x, v, n, 0, 0.26, 0.38, 0, 0.05, 0.47, 0.1, 0.14), 0.04, 1);
    melt(ball(ax - 0.14, v - 0.01, n - 0.42, 0.075), 0.04, 1);
    // The jaw, widening to the foot of the key.
    const j = poly(ax, v, [0, -0.24, 0.36, -0.28, 0.52, -0.44, 0.84, -1.2, 0, -1.2]);
    add(smax(smax(j - 0.02, n - 0.4, 0.08), dist() - 0.18, 0.06), 3);
    melt(tube(ax, v, n, [0, -0.28, 0.4, 0.075, 0.34, -0.32, 0.37, 0.075, 0.52, -0.5, 0.3, 0.05, 0.78, -1.06, 0.3, 0.03]), 0.04, 4);
    add(egg(x, v + 0.66, n - 0.4, 0.22, 0.23, 0.17), 5);
    // Horns and cheek nubs.
    add(egg((ax - 0.46) * 0.9 - (v - 0.7) * 0.44, (v - 0.7) * 0.9 + (ax - 0.46) * 0.44, n - 0.24, 0.125, 0.19, 0.17), 6);
    add(egg((ax - 0.74) * 0.9 + (v + 0.3) * 0.44, (v + 0.3) * 0.9 - (ax - 0.74) * 0.44, n - 0.27, 0.115, 0.175, 0.13), 7);
  }
  return dist();
}, { step: 0.7 });
