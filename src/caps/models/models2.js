// The next 40 most-collected sculpts, modelled by eye from archive photos like those
// in models.js. They were stand-ins once, so each keeps its archive id: caps in older
// saves still find their sculpt.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, cap, tube, scales,
} from '../../render/sdf.js';
import { every, square, bones, octopus, strands, koi } from '../parts.js';
import { noise } from '../../render/noise.js';

const { abs, max, min, hypot, sin, cos, atan2, exp, round, floor, PI } = Math;

/** Filled in by this file and models3.js. */
export const MORE = {};
export const model = (id, maker, archive, mats, fallback, map, more = {}) => {
  MORE[`k${id}`] = { maker, name: more.name ?? archive, archive, map, mats: mats.split(' '), fallback, allParts: true, ...more };
};

// Many of these are little figures photographed from the front. They are built in a
// frame that leans back by LEAN: v runs up the figure and n comes out towards you.
const LEAN = 0.7;
export const C = cos(LEAN), S = sin(LEAN);

/** A cap whose front slopes back to meet the eye: room for a face as big as the key. */
export const wedge = (x, y, z, top, soft, h, cut, k) => smax(cap(x, y, z, top, soft, 0, h), (z - 0.6) * C - y * S - cut, k);

// --- Bro Caps: Reaper -----------------------------------------------------------
// A scowling skull that fills the round mouth of a thick cowl.

model('b7ea1333', 'Bro Caps', 'Reaper V1', 'body skull socket', { skull: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, V = v + 0.06;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.36, 1.28, 0.58, 0.2), hypot(x * 0.86, y * 0.86, z * 0.4) - 1.0, 0.2), 0);
  if (n > 0) {
    const d = disc(x, V, 0.78, 0.84);
    melt(egg(x, V, n - 0.02, 0.94, 1.0, 0.56), 0.1, 0);
    melt(hypot(d - 0.06, n - 0.52) - 0.1, 0.1, 0);
    carve(max(d, 0.1 - n), 0.06, 2);
    bones(x * 0.99 + V * 0.1, V * 0.99 - x * 0.1, n, 1.42, 0, 0.0, 0.2, 1, 2, 0.14, 0.05);
    melt(limb(abs(x + V * 0.1), V, n, 0.1, 0.17, 0.58, 0.58, 0.42, 0.44, 0.08, 0.08), 0.05, 1);
  }
  return dist();
}, { defaults: { socket: '#17151a' } });

// --- Doohickeys: Kudzu -------------------------------------------------------------
// A cap overgrown with ivy, with two big eyes in the clearing. Bare cap shows at the foot.

const leaves = (x, y, z, count, R, z0, t, w, phase) => {
  const s = (2 * PI) / count;
  let a = atan2(y, x) + phase;
  a -= s * round(a / s);
  const r = square(x, y), u = r * sin(a), q = r * cos(a) - R, h = z - z0;
  const v = q * cos(t) - h * sin(t), n = q * sin(t) + h * cos(t);
  return min(egg(abs(u) - w * 0.42, v + w * 0.25, n, w * 0.6, w * 0.72, 0.075), egg(u, v - w * 0.25, n + 0.01, w * 0.62, w * 0.95, 0.06));
};

model('d1cbc056', 'Doohickeys', 'Kudzu', 'body leaf eye pupil', { leaf: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.08, 0, 1.0), 0);
  if (dist() > 0.5) return dist() - 0.3;
  add(leaves(x, y, z, 8, 0.64, 1.06, 0.12, 0.3, 0.2), 1);
  add(leaves(x, y, z, 10, 0.8, 0.9, 0.8, 0.29, 0), 1);
  add(leaves(x, y, z, 12, 0.9, 0.56, 1.25, 0.27, 0.13), 1);
  add(ball(abs(x) - 0.22, y - 0.02, z - 1.1, 0.215), 2);
  paint(ball(abs(x) - 0.21, y + 0.1, z - 1.27, 0.14), 3);
  return dist();
}, { step: 0.8, defaults: { eye: '#f2efe8', pupil: '#19171b' } });

// --- Archetype: two more of the octopus -----------------------------------------------

model('f154de1e', 'Archetype', 'Kolkrabba', 'body head eye tip', { head: 'body', eye: 'tip', tip: 'body' }, (x, y, z) => {
  const far = octopus(x, y, z, { sucker: true });
  if (far < dist()) return far;
  if (y < 0.4 && z > 0.3) melt(limb(x, y, z, 0, -0.26, 1.16, 0, -0.76, 0.8, 0.36, 0.27), 0.1, 1);
  if (dist() < 0.1) swell(0.025 * (noise(x * 9, y * 9, z * 9, 4) - 0.5));
  return dist();
}, { step: 0.65 });

model('fd05fab8', 'Archetype', 'EctoKolk', 'body head eye', { head: 'body', eye: 'body' }, (x, y, z) => {
  const far = octopus(x, y, z, { goo: 0.12 });
  if (far < dist()) return far;
  if (z > 0.5) {
    melt(egg(x, y - 0.24, z - 1.08, 0.64, 0.6, 0.5), 0.12, 1);
    melt(limb(x, y, z, 0, -0.26, 1.16, 0, -0.76, 0.8, 0.36, 0.27), 0.1, 1);
    melt(ball(x + 0.36, y + 0.1, z - 1.44, 0.12), 0.05, 1);
    melt(ball(x - 0.5, y - 0.5, z - 1.3, 0.14), 0.05, 1);
    paint(ball(abs(x) - 0.41, y + 0.4, z - 1.18, 0.13), 2);
  }
  return dist();
}, { step: 0.65 });

// --- Hunger Work Studio ------------------------------------------------------------------
// Otterophile: an otter's head as one tall dome, highest at the nose and falling away on all
// sides to pointed ears at the back corners. Fur is combed out from under the nose over two
// full cheeks, long teeth spread down to a cassette, and both paws hold it by its top bar.
// All of it floats on low waves.

/** The dome: nearly square at the foot, round further up, narrowing to a blunt snout with the nose at its tip. */
const otterDome = (x, y) => (abs(x) ** 2.4 + abs((y - 0.3) / (y > 0.3 ? 0.68 : 1.18)) ** 2.4) ** (1 / 2.4);
const otterTop = (x, y) => 0.3 + 1.26 * max(0, 1 - otterDome(x, y) ** 1.75) ** (1 / 1.75);

model('3db67b8b', 'Hunger Work Studio', 'Otterophile', 'body nose ear tooth paw block knob base eye', { nose: 'body', eye: 'nose', ear: 'body', tooth: 'nose', paw: 'body', block: 'body', knob: 'block', base: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.96, 0.24, 0, 0.36) - (z < 0.45 ? 0.028 * sin(z * 26 + 2.4 * sin(atan2(y, x) * 4 + 0.6)) : 0), 7);
  add(((otterDome(x, y) ** 1.75 + abs((z - 0.3) / 1.26) ** 1.75) ** (1 / 1.75) - 1) * 0.55, 0);
  if (dist() > 0.6) return dist() - 0.3;
  if (z > 0.4) {
    melt(egg(ax - 0.27, y + 0.16, z - 1.13, 0.42, 0.3, 0.27), 0.16, 0);
    const mouth = egg(x, y + 0.56, z - 1.12, 0.25, 0.26, 0.15);
    carve(mouth, 0.08);
    const far = hypot(x, y - 0.06), skin = dist();
    if (dist() < 0.1) swell((0.0055 * strands(x, y, 0.06, far < 0.6 ? 22 : 34) + 0.02 * noise(x * 5, y * 5, z * 5, 4)) * clamp((0.5 - y) * 3) * clamp(far * 5 - 0.6) * clamp(mouth * 12) * clamp((z - 0.42) * 4));
    // A bell-shaped nose: it widens to two full nostrils, with a point that hangs down between them.
    // It lies in the dome, not on it: it follows the fur and only swells a little above it.
    const w = (y - 0.2) * 0.94 + (z - 1.5) * 0.34;
    const bell = smin(smin(disc(x, w - 0.05, 0.31, 0.25), hypot(ax - 0.21, w + 0.15) - 0.13, 0.13), line(x, w, 0, 0, 0, -0.44, 0.05) - 0.17 * max(0, w + 0.44), 0.05);
    add(smax(bell, skin - 0.075 + 0.35 * (x * x + w * w), 0.06), 1);
    if (material() === 1 && dist() < 0.05) swell(-0.05 * clamp(1 - hypot(ax - 0.2, (w + 0.21) * 1.5) * 11));
    // Eyes in low sockets, close beside the nose.
    const lift = z - otterTop(0.49, 0.3), e = hypot(ax - 0.49, y - 0.3);
    carve(ball(ax - 0.49, y - 0.3, lift - 0.05, 0.13), 0.05);
    add(hypot(e, lift + 0.015) - 0.088, 8);
    // Ears: folded points at the back corners, hollow underneath.
    melt(limb(ax, y, z, 0.64, 0.56, 0.86, 0.86, 0.68, 0.86, 0.17, 0.075), 0.12, 2);
    carve(limb(ax, y, z, 0.86, 0.46, 0.84, 0.98, 0.56, 0.78, 0.065, 0.05), 0.05);
    add(limb(ax, y, z, 0.065, -0.24, 1.24, 0.15, -0.64, 1.04, 0.045, 0.065), 3);
    // The cassette: a notched bar over a plate with a rim that dips in the middle.
    const p = (y + 0.76) * 0.72 + (z - 0.76) * 0.69, q = (z - 0.76) * 0.72 - (y + 0.76) * 0.69;
    add(box(x, p, q, 0.47, 0.3, 0.13, 0.06), 5);
    add(box(x, p - 0.23, q - 0.03, 0.51, 0.075, 0.13, 0.03), 5);
    carve(max(abs(ax - 0.18) - 0.012, 0.15 - p, 0.13 - q), 0.02);
    carve(max(abs(max(rect(x, p + 0.07, 0.4, 0.17, 0.08), 0.12 * max(0, 1 - ax / 0.15) - p - 0.24)) - 0.016, 0.1 - q), 0.02);
    add(max(hypot(ax - 0.2, p + 0.05) - 0.095, abs(q - 0.13) - 0.03), 6);
    carve(max(min(rect(ax - 0.2, p + 0.05, 0.055, 0.016), rect(ax - 0.2, p + 0.05, 0.016, 0.055)), 0.12 - q), 0.01);
    // Forearms rise from the front corners, the paws fold inwards over the bar.
    add(limb(ax, y, z, 0.76, -0.78, 0.52, 0.74, -0.36, 0.94, 0.2, 0.24), 4);
    melt(limb(ax, y, z, 0.74, -0.36, 0.96, 0.56, -0.52, 1.06, 0.23, 0.15), 0.05, 4);
    if (dist() < 0.05 && material() === 4) swell(0.01 * sin(ax * 40 + y * 9));
    for (let i = 0; i < 3; i++) melt(limb(ax, y, z, 0.6, -0.34 - 0.12 * i, 1.14 - 0.08 * i, 0.45, -0.49 - 0.11 * i, 1.12 - 0.1 * i, 0.1, 0.075), 0.03, 4);
  }
  return dist();
}, { step: 0.65 });

/** The points of a tube, [x, y, z, radius, ...], with a smooth curve laid through them: n pieces between two points. */
export const supple = (v, n = 3) => {
  const out = [], last = v.length / 4 - 1, at = (i, k) => v[clamp(i, 0, last) * 4 + k];
  for (let i = 0; i < last; i++) for (let s = 0; s < n; s++) for (let k = 0, t = s / n; k < 4; k++) {
    const a = at(i - 1, k), b = at(i, k), c = at(i + 1, k), d = at(i + 2, k);
    out.push(b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))));
  }
  out.push(...v.slice(-4));
  // A ball that holds the whole of it, for `wave`.
  const mid = [0, 1, 2].map((k) => { const c = out.filter((_, i) => i % 4 === k); return (min(...c) + max(...c)) / 2; });
  let r = 0;
  for (let i = 0; i < out.length; i += 4) r = max(r, hypot(out[i] - mid[0], out[i + 1] - mid[1], out[i + 2] - mid[2]) + out[i + 3]);
  return Object.assign(out, { mid, r });
};

/** The tube that `supple` made. Where something else is nearer it is not worked out at all; k as in the melt round it. */
export const wave = (x, y, z, t, k = 0.15) => (hypot(x - t.mid[0], y - t.mid[1], z - t.mid[2]) - t.r > dist() + k ? 9 : tube(x, y, z, t));

// Keythulhu: the old one's head lies on the whole top of an ordinary key. A swollen forehead over the back edge
// runs down to a point between two big slanting eyes in thick lids, gills stick out at the sides, and fat wavy
// arms hang from the cheeks, the middle ones far over the front edge. No two of those are quite the same.

const KEY_ARMS = [
  [0, -0.12, 1.2, 0.12, -0.04, -0.32, 1.2, 0.18, 0.02, -0.6, 1.07, 0.16, 0.11, -0.8, 0.86, 0.115, 0.03, -0.92, 0.64, 0.045],
  [-0.14, -0.16, 1.12, 0.1, -0.33, -0.38, 1.09, 0.145, -0.37, -0.64, 1.0, 0.12, -0.24, -0.8, 0.82, 0.085, -0.24, -0.89, 0.66, 0.04],
  [-0.12, -0.36, 1.08, 0.1, -0.18, -0.64, 1.0, 0.1, -0.08, -0.8, 0.86, 0.075, -0.13, -0.88, 0.72, 0.035],
  [0.14, -0.16, 1.12, 0.1, 0.32, -0.36, 1.1, 0.155, 0.35, -0.62, 1.01, 0.13, 0.42, -0.79, 0.84, 0.085, 0.33, -0.87, 0.7, 0.04],
].map((t) => supple(t));
const KEY_SIDE = [
  [0.26, -0.12, 1.1, 0.12, 0.52, -0.26, 1.07, 0.165, 0.67, -0.48, 0.98, 0.125, 0.6, -0.68, 0.91, 0.05],
  [0.5, 0.0, 1.06, 0.12, 0.76, -0.05, 1.02, 0.14, 0.85, -0.22, 0.92, 0.095, 0.78, -0.38, 0.85, 0.045],
  [0.55, 0.2, 1.05, 0.12, 0.79, 0.24, 1.05, 0.115, 0.88, 0.15, 0.99, 0.09],
].map((t) => supple(t, 2));
const KEY_BROW = supple([0.5, 0.56, 1.16, 0.05, 0.47, 0.44, 1.26, 0.07, 0.29, 0.31, 1.34, 0.08, 0.12, 0.1, 1.34, 0.08, 0.04, -0.14, 1.26, 0.08], 2);
const KEY_LID = supple([0.08, -0.12, 1.26, 0.06, 0.32, -0.08, 1.21, 0.065, 0.54, 0.1, 1.14, 0.065, 0.62, 0.34, 1.1, 0.06, 0.5, 0.5, 1.18, 0.05], 2);
model('b0d06b50', 'Hunger Work Studio', 'Keythulhu', 'body head eye top', { head: 'body', eye: 'head', top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0, 1.02), z > 0.84 ? 3 : 0); // some casts have a top of another color
  if (dist() > 0.7) return dist() - 0.45;
  if (z > 0.4) {
    const ax = abs(x);
    melt(egg(x, y - 0.4, z - 1.02, 0.55, 0.47, 0.4), 0.05, 1);
    melt(egg(ax - 0.26, y - 0.1, z - 1.0, 0.45, 0.44, 0.25), 0.08, 1);
    if (dist() < 0.7) {
      for (const t of KEY_SIDE) melt(wave(ax, y, z, t), 0.07, 1);
      if (y < 0.2) for (const t of KEY_ARMS) melt(wave(x, y, z, t), 0.04, 1);
    }
    // An almond bowl for each eye, its lids all the way round, and the shut eye bulging out of it.
    const p = (ax - 0.34) * 0.75 + (y - 0.19) * 0.66, q = (y - 0.19) * 0.75 - (ax - 0.34) * 0.66, d = disc(p, q, 0.31, 0.2), h = z - 1.2 + 0.4 * ax * ax;
    carve(max(d, -0.08 - h), 0.04, 1);
    add(egg(p, q, h + 0.04, 0.23, 0.105, 0.12), 2);
    if (dist() < 0.3) melt(min(wave(ax, y, z, KEY_BROW), wave(ax, y, z, KEY_LID)), 0.04, 1);
  }
  return dist();
}, { step: 0.75 });

// Ork Trooper: a round head that hides the key from above and hangs out over its front. The left half
// of the helmet is whole, with a rim that sticks out over a squinting eye; the right half is broken off
// above a round, staring one. Short nose, four teeth in an underbite, and below them the bar he bites
// on, held at both ends: banded sleeves come down the sides, the cuffs fan out round a bristly beard.

model('f08c99d', 'Hunger Work Studio', 'Ork Trooper', 'body head helmet eye tooth arm cuff beard', { head: 'body', helmet: 'head', eye: 'head', tooth: 'head', arm: 'head', cuff: 'arm', beard: 'cuff' }, (x, y, z) => {
  const ax = abs(x), v = y * C + (z - 0.6) * S, n = (z - 0.6) * C - y * S;
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0, 0.9), 0);
  if (dist() > 0.95) return dist() - 0.85;
  // A pointed flap of neck on the front of the key.
  if (y < 0) add(smax(dist() - 0.1 - 0.02 * sin(ax * 24 + z * 5), (ax - 0.95 * (z - 0.14)) * 0.72, 0.06), 0);
  if (z > 0.3) {
    add(egg(square(x, y - 0.06), 0, z - 0.84, 0.82, 1, 0.74), 1);
    if (n > 0.1 && y < 0.5) {
      // Sleeves and cuffs.
      melt(tube(ax, v, n, [0.7, 0.36, 0.42, 0.17, 0.82, 0.06, 0.48, 0.19, 0.8, -0.3, 0.52, 0.2]) - 0.035 * clamp(1 - abs(abs(v - 0.06) - 0.07) * 22), 0.04, 5);
      const fan = atan2(v + 0.2, ax - 0.2);
      melt(tube(ax, v, n, [0.84, -0.42, 0.5, 0.17, 0.64, -0.58, 0.58, 0.2, 0.3, -0.62, 0.66, 0.18]) - 0.03 * sin(fan * 17), 0.03, 6);
      // Beard, a tusk at each of its upper corners.
      add(box(x, v + 0.58, n - 0.7, 0.29, 0.21, 0.22, 0.1) - 0.018 * sin(x * 40 + 2 * sin(v * 9)), 7);
      add(box(ax - 0.28, v + 0.43, n - 0.92, 0.065, 0.085, 0.07, 0.03), 7);
      // The face: cheeks, a dark mouth, nose, and folds that run out from the nose.
      melt(egg(ax - 0.38, v - 0.16, n - 0.66, 0.24, 0.2, 0.24), 0.06, 1);
      melt(egg(x, v + 0.02, n - 0.72, 0.48, 0.2, 0.26), 0.06, 1);
      carve(egg(x - 0.06, v - 0.01, n - 1.04, 0.38, 0.1, 0.18), 0.03, 1);
      melt(limb(x, v, n, 0, 0.52, 0.84, 0, 0.27, 0.98, 0.09, 0.14), 0.05, 1);
      melt(ball(ax - 0.14, v - 0.22, n - 0.96, 0.095), 0.03, 1);
      carve(min(limb(ax, v, n, 0.24, 0.26, 0.95, 0.52, 0.02, 0.9, 0.025, 0.02), limb(ax, v, n, 0.24, 0.35, 0.93, 0.62, 0.18, 0.82, 0.025, 0.02)), 0.03);
      melt(limb(ax, v, n, 0, -0.14, 0.92, 0.36, -0.12, 0.86, 0.085, 0.06), 0.03, 1);
      // The bar, higher in the middle than at the ends.
      melt(max(hypot(v + 0.25 + 0.24 * x * x, n - 0.94 + 0.36 * x * x) - 0.1, ax - 0.92), 0.02, 1);
      carve(max(hypot(v + 0.31 + 0.24 * x * x, n - 1.05 + 0.36 * x * x) - 0.03, ax - 0.9), 0.02);
      add(limb(every(x - 0.07, 4, 0.155), v, n, 0, -0.15, 0.98, 0, -0.045, 1.0, 0.072, 0.06), 4);
      // The good eye in its round lid, the other pinched between two folds.
      carve(ball(x - 0.31, v - 0.46, n - 1.02, 0.2), 0.04, 1);
      add(ring(x - 0.31, v - 0.46, n - 0.84, 0.155, 0.045), 1);
      add(ball(x - 0.31, v - 0.46, n - 0.8, 0.13), 3);
      melt(limb(x, v, n, 0.08, 0.57, 0.94, 0.56, 0.7, 0.72, 0.09, 0.08), 0.04, 1);
      carve(egg(x + 0.34, v - 0.42, n - 0.98, 0.2, 0.1, 0.16), 0.04, 1);
      add(egg(x + 0.32, v - 0.41, n - 0.81, 0.12, 0.07, 0.09), 3);
      add(tube(x, v, n, [-0.16, 0.4, 0.9, 0.03, -0.32, 0.34, 0.88, 0.045, -0.5, 0.38, 0.78, 0.035]), 1);
    }
    // Helmet: one shell, thicker on the whole half; the broken half ends higher up in a ragged edge.
    const left = x < -0.08, edge = left ? 0.58 : 0.78 + 0.05 * sin(x * 21) + 0.03 * sin(x * 47);
    add(smax(egg(square(x, y - 0.08), 0, z - 0.88, left ? 0.92 : 0.87, 1, left ? 0.86 : 0.8), max(edge - v, 0.75 - z), 0.03), 2);
    if (x < 0.1 && v > 0.2) add(max(tube(x, v, n, [-0.12, 0.58, 0.94, 0.075, -0.42, 0.52, 0.92, 0.08, -0.72, 0.58, 0.7, 0.08, -0.93, 0.74, 0.38, 0.07]), x + 0.09), 2);
    melt(limb(x, v, n, 0.62, 0.74, 0.52, 0.8, 0.66, 0.42, 0.1, 0.12), 0.04, 2);
    carve(max(abs(x + 0.08 + 0.02 * sin(y * 14)) - 0.022, 0.6 - v, 1 - z), 0.02);
  }
  return dist();
}, { step: 0.65 });

// Earl Escape: a gentleman whose square head, tilted back, hides most of the cap. A bare forehead takes up half of the face;
// below it are a baggy eye, a monocle, a curled moustache and a grin with four big teeth from cheek to cheek. He wears a
// corduroy jacket whose collar climbs up behind the head, a bow tie and a knitted vest, and gives two thumbs up.

const EARL_STACHE = [0.065, -0.1, 0.48, 0.045, 0.17, -0.075, 0.5, 0.075, 0.33, -0.13, 0.49, 0.065, 0.47, -0.09, 0.47, 0.05, 0.57, 0.02, 0.44, 0.03];
const EARL_LIP = [0, -0.66, 0.46, 0.095, 0.32, -0.63, 0.46, 0.1, 0.54, -0.53, 0.45, 0.105, 0.66, -0.37, 0.41, 0.09, 0.64, -0.24, 0.39, 0.055];
const EARL_SLEEVE = [0.82, 0.2, 0.76, 0.14, 0.95, -0.25, 0.52, 0.16, 0.92, -0.72, 0.3, 0.15];
// Teeth: across, half width, half height.
const EARL_TEETH = [[-0.36, 0.09, 0.095], [-0.13, 0.13, 0.13], [0.145, 0.135, 0.13], [0.385, 0.095, 0.095]];

model('f435ef60', 'Hunger Work Studio', 'Return of Earl Escape', 'body face eye ring brow mouth tooth bow hand glass stud button pocket mask iris dot vest hair peak', { eye: 'tooth', ring: 'brow', hand: 'face', bow: 'brow', brow: 'face', glass: 'eye', stud: 'bow', button: 'stud', pocket: 'stud', mask: 'face', iris: 'glass', dot: 'iris', vest: 'body', hair: 'face', peak: 'mask' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.02, Z = z - 0.84, v = Y * 0.92 + Z * 0.39, n = Z * 0.92 - Y * 0.39;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.1, 0, 1.3), n + 0.02, 0.08), 0);
  if (dist() > 0.95) return dist() - 0.7;
  if (dist() < 0.06 && y > -0.75 && n < -0.08) swell(0.02 * sin((ax > abs(y) ? y : x) * 34));
  add(box(x * (1 + 0.05 * v), v - 0.07, n - 0.18 + 0.05 * max(0, 1 - 3 * x * x - 3 * (v - 0.55) ** 2), 0.75, 0.83, 0.25, 0.13), 1);
  if (y < 0.4 && z < 1.05) {
    // The sleeves, ribbed lengthwise, end in a buttoned cuff at each front corner.
    const arm = tube(ax, y, z, EARL_SLEEVE);
    add(arm < 0.05 ? arm + 0.018 * sin((y * 0.46 - z * 0.88) * 40) : arm, 0);
  }
  if (y < -0.4 && z < 0.85) {
    add(box(ax - 0.84, y + 0.86, z - 0.25, 0.16, 0.17, 0.2, 0.07), 0);
    add(egg(ax - 0.85, y + 1.03, z - 0.29, 0.075, 0.045, 0.075), 10);
    // The vest under a V of lapels.
    const e = z - 0.22 - 0.5 * ax;
    if (ax < 0.72 && e < 0) { paint(max(e, ax - 0.68, y + 0.8), 16); if (dist() < 0.05) swell(0.009 * sin(x * 30) * sin(z * 30)); }
    melt(max(hypot(e * 0.9, y + 0.96 - 0.1 * z) - 0.05, ax - 0.74), 0.02, 0);
    add(min(egg(ax - 0.14, y + 0.94, z - 0.56, 0.13, 0.09, 0.095), ball(x, y + 0.96, z - 0.56, 0.065)), 7);
    add(ball(x, y + 0.98, z - 0.41, 0.055), 11);
    add(min(ball(x - 0.64, y + 0.93, z - 0.56, 0.065), ball(x - 0.73, y + 0.92, z - 0.61, 0.065)), 12);
    // Fists with the thumb up and a finger held inwards.
    add(egg(ax - 0.5, y + 1.0, z - 0.19, 0.18, 0.11, 0.135), 8);
    melt(min(limb(ax, y, z, 0.42, -1.03, 0.2, 0.28, -1.02, 0.17, 0.08, 0.06), limb(ax, y, z, 0.53, -1.0, 0.24, 0.5, -0.99, 0.42, 0.08, 0.062)), 0.03, 8);
  }
  if (z > 0.45) {
    // Ears low at the sides, cupped forwards; the chin in two folds.
    add(egg(ax - 0.81, v - 0.08, n - 0.1, 0.14, 0.27, 0.15), 1);
    carve(egg(ax - 0.9, v - 0.1, n - 0.23, 0.075, 0.17, 0.13), 0.03, 1);
    melt(egg(x, v + 0.52, n - 0.1, 0.77, 0.27, 0.32), 0.08, 1);
    melt(egg(ax - 0.14, v + 0.76, n - 0.16, 0.2, 0.1, 0.16), 0.05, 1);
    // Hair, on the one that has it: over the top and the temples, with a peak in the middle of the forehead.
    if (material() === 1 && ax < 0.78) paint(0.3 - v, 17);
    if (n > 0.15) {
      paint(max(rect(x, v - 0.01, 0.63, 0.75, 0.12), 0.24 - n), v > 0.74 - 0.24 * max(0, 1 - ax / 0.2) ? 18 : 13);
      const skin = material();
      // Cheeks, then the grin: a dark slot, the teeth, the lip that curls up at both ends.
      melt(egg(ax - 0.55, v + 0.13, n - 0.36, 0.18, 0.18, 0.13), 0.06, skin);
      const bow = v + 0.42 - 0.34 * x * x, lip = tube(ax, v, n, EARL_LIP);
      carve(max(rect(x, bow, 0.56, 0.14, 0.1), 0.34 - n), 0.03, 5);
      if (v < -0.5 + 0.5 * x * x) carve(lip - 0.045, 0.02, skin);
      add(lip, skin);
      for (const [a, w, h] of EARL_TEETH) add(box(x - a, bow + 0.13 - h, n - 0.42, w, h, 0.11, 0.045), 6);
      // Nose and moustache.
      melt(limb(x, v, n, 0, 0.26, 0.4, 0, 0.02, 0.47, 0.05, 0.085), 0.05, skin);
      add(tube(ax, v, n, EARL_STACHE), 4);
      // The left eye between a heavy lid and a bag, with a frown line.
      carve(egg(x + 0.27, v - 0.18, n - 0.47, 0.18, 0.13, 0.08), 0.03, skin);
      add(egg(x + 0.26, v - 0.18, n - 0.41, 0.125, 0.09, 0.085), 2);
      if (material() === 2) paint(disc(x + 0.24, v - 0.175, 0.042), 5);
      melt(tube(x, v, n, [-0.62, 0.18, 0.38, 0.03, -0.44, 0.27, 0.43, 0.045, -0.22, 0.295, 0.46, 0.05, -0.08, 0.41, 0.42, 0.025]), 0.02, skin);
      melt(tube(x, v, n, [-0.52, 0.11, 0.42, 0.025, -0.34, 0.06, 0.45, 0.03, -0.13, 0.1, 0.44, 0.025]), 0.02, skin);
      // The monocle.
      const d = hypot(x - 0.31, v - 0.24);
      add(hypot(d - 0.15, n - 0.45) - 0.052, 3);
      add(egg(x - 0.31, v - 0.24, n - 0.42, 0.13, 0.13, 0.09), 9);
      if (material() === 9) { if (d < 0.085) paint(-1, 14); if (d < 0.042) paint(-1, 15); }
    }
  }
  return dist();
}, { step: 0.7, defaults: { tooth: '#f4f1ea', mouth: '#4a2028' } });


// --- Crystal Pieces: Drageris --------------------------------------------------------------
// A squat, scowling baby dragon: a head as wide as the cap on a round body, pale jaws
// that sweep up into the cheeks, brows like wings, a crest combed back over the crown.

model('e9ef553f', 'Crystal Pieces', 'Drageris', 'body muzzle belly horn mane eye pupil tooth foot brow', { muzzle: 'belly', horn: 'mane', foot: 'horn', mane: 'body', belly: 'body', brow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.18, f = Z * 0.42 - y * 0.91, u = Z * 0.91 + y * 0.42;
  begin();
  add(box(x, y - 0.03, z - 0.4, 0.92, 0.9, 0.54, 0.42), 0);
  add(egg(x, f + 0.02, u, 0.96, 0.82, 0.54), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (z < 0.95) {
    // Ribbed belly, stubby arms folded over it, fat toes.
    add(egg(x, y + 0.6, z - 0.42, 0.52, 0.38, 0.42) - 0.006 * sin(z * 34 - x * x * 14), 2);
    add(limb(ax, y, z, 0.84, -0.2, 0.62, 0.7, -0.82, 0.54, 0.22, 0.17), 0);
    add(limb(every(ax - 0.58, 3, 0.11), y, z, 0, -0.92, 0.62, -0.04, -1.0, 0.5, 0.06, 0.045), 8);
    add(egg(ax - 0.6, y + 0.76, z - 0.16, 0.32, 0.24, 0.18), 0);
    add(egg(every(ax - 0.6, 3, 0.18), y + 0.98, z - 0.11, 0.1, 0.13, 0.11), 8);
  }
  if (z > 0.6) {
    add(egg(x, f - 0.3, u + 0.32 - 0.3 * x * x, 0.93, 0.62, 0.24), 1);
    melt(egg(x, f - 0.52, u + 0.08, 0.6, 0.42, 0.24), 0.06, 0);
    melt(egg(x, f - 0.84, u - 0.02, 0.24, 0.14, 0.13), 0.08, 0);
    carve(ball(ax - 0.12, f - 0.98, u - 0.06, 0.055), 0.02, 0);
    add(limb(ax, f, u, 0.46, 0.84, -0.22, 0.47, 0.88, -0.07, 0.06, 0.02), 7);
    carve(egg(ax - 0.46, f - 0.76, u - 0.2, 0.25, 0.16, 0.19), 0.04, 0);
    add(egg(ax - 0.46, f - 0.56, u - 0.19, 0.24, 0.14, 0.18), 5);
    paint(ball(ax - 0.4, f - 0.7, u - 0.18, 0.125), 6);
    add(limb(ax, f, u, 0.12, 0.74, 0.3, 0.48, 0.56, 0.45, 0.1, 0.14), 9);
    add(limb(ax, f, u, 0.48, 0.56, 0.45, 0.84, 0.2, 0.52, 0.14, 0.04), 9);
    add(limb(ax, f, u, 0.84, -0.12, 0.2, 1.06, -0.1, 0.56, 0.17, 0.03), 3);
    // The crest: three locks and a spike at the back.
    add(limb(x, f, u, 0, 0.42, 0.44, 0, -0.4, 0.48, 0.13, 0.12), 4);
    add(limb(ax, f, u, 0.17, 0.3, 0.44, 0.3, -0.5, 0.42, 0.11, 0.05), 4);
    add(limb(x, f, u, 0, -0.5, 0.42, 0, -0.74, 0.74, 0.15, 0.03), 4);
  }
  return dist();
}, { step: 0.8, defaults: { eye: '#f4f1ea', pupil: '#1a171b', tooth: '#f4f1ea' } });

// --- Jelly Key -------------------------------------------------------------------------------
// Two koi chasing each other over a streaky bed, sealed in a clear, pillowy dome.

const POND = [[-0.36, 0.0, 0.3, 0.55], [0.36, 0.1, 3.35, 0.55]];
model('2348e758', 'Jelly Key', 'Zen Pond – Lost then found artisan keycaps (2023/01/25)', 'body fish spot rock foam', { rock: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.32, 0, 1.16), 0);
  const d = dist();
  if (d > 0.1) return d - 0.03;
  // Rock runs down the sides in streaks.
  const w = noise(x * 5, y * 5, z * 1.7, 3) - 0.12 * z;
  if (w > 0.5) paint(-1, 3);
  if (z < 0.6) return d;
  for (const [cx, cy, a, bend] of POND) {
    const p = ((x - cx) * cos(a) + (y - cy) * sin(a)) / 1.45, v = ((y - cy) * cos(a) - (x - cx) * sin(a)) / 1.45, b = p - bend * v * v;
    // A long veil trails from the tail.
    paint(line(b, v, 0, -0.4, 0.12, -0.72, 0.07), 4);
    add(smax(koi(b, v), d - 0.03, 0.04), 1);
    if (abs(b) < 0.1 && v > -0.3 && v < 0.25 && noise(b * 9 + cx * 9, v * 9, 1, 6) > 0.6) paint(koi(b, v), 2);
  }
  return dist();
}, { name: 'Zen Pond: Lost then found', defaults: { fish: '#f0ece4', spot: '#d23c22', foam: '#e8e6e2' } });

// Ethereal Runes: a dragon lying in a ring on a low clear key. Its scaled body runs round the edge and comes down
// over the front, with a crest of curling locks all along it; the head looks out at the left, antlers and mane thrown
// back behind it, and a claw reaches up in the hollow middle. As a Droplet it lies under a smooth rounded shell.

const RUNES_S = [-0.76, -0.24, 0.92, 0.05, -0.94, -0.32, 0.92, 0.1, -1.02, -0.5, 0.86, 0.12, -0.96, -0.7, 0.8, 0.125, -0.78, -0.78, 0.8, 0.125, -0.58, -0.76, 0.82, 0.125, -0.42, -0.84, 0.78, 0.125, -0.38, -0.98, 0.66, 0.11, -0.5, -1.04, 0.56, 0.08, -0.62, -1.0, 0.56, 0.04];
const RUNES_MANE = [
  [-0.52, 0.3, 1.2, 0.11, -0.44, 0.48, 1.36, 0.15, -0.54, 0.68, 1.4, 0.15, -0.7, 0.8, 1.3, 0.12, -0.7, 0.94, 1.16, 0.08, -0.56, 1.0, 1.12, 0.03],
  [-0.36, 0.3, 1.16, 0.1, -0.2, 0.46, 1.3, 0.14, -0.2, 0.66, 1.36, 0.14, -0.34, 0.82, 1.28, 0.11, -0.28, 0.96, 1.14, 0.07, -0.14, 0.98, 1.12, 0.03],
  [-0.26, 0.22, 1.1, 0.09, -0.04, 0.32, 1.2, 0.12, 0.06, 0.5, 1.26, 0.13, 0.0, 0.7, 1.24, 0.11, 0.1, 0.86, 1.14, 0.07, 0.24, 0.84, 1.14, 0.03],
  [-0.76, 0.24, 1.1, 0.09, -0.92, 0.38, 1.16, 0.12, -0.92, 0.56, 1.14, 0.12, -0.84, 0.72, 1.04, 0.09, -0.94, 0.86, 0.96, 0.04],
];
const RUNES_NECK = [-0.6, -0.1, 0.84, 0.2, -0.36, -0.46, 0.84, 0.18, 0.0, -0.56, 0.8, 0.17, 0.4, -0.44, 0.7, 0.15];
const RUNES_CURL = [0.16, -0.06, -0.08, 0.05, 0.06, 0.05, -0.01, 0.085, -0.06, 0.09, 0.05, 0.085, -0.16, 0.02, 0.09, 0.06, -0.15, -0.08, 0.1, 0.03];
const RUNES_CLAW = [[0.02, 0.1, 0.1, 0.24], [0.26, 0.2, 0.3, 0.36], [0.46, 0.02, 0.6, 0.12], [0.08, -0.24, -0.02, -0.32]];
const RT = cos(0.3), RU = sin(0.3);
// The box round a tube: its middle and half sizes.
const boxOf = (t) => {
  const lo = [9, 9, 9], hi = [-9, -9, -9];
  for (let i = 0; i < t.length; i += 4) for (let k = 0; k < 3; k++) { lo[k] = min(lo[k], t[i + k] - t[i + 3] - 0.02); hi[k] = max(hi[k], t[i + k] + t[i + 3] + 0.02); }
  return [0, 1, 2].map((k) => (lo[k] + hi[k]) / 2).concat([0, 1, 2].map((k) => (hi[k] - lo[k]) / 2));
};
const RUNES_BOX = { neck: boxOf(RUNES_NECK), front: boxOf(RUNES_S), claw: [0.29, 0.03, 0.83, 0.38, 0.57, 0.36], mane: RUNES_MANE.map(boxOf) };

const runesKey = (x, y, z) => cap(x, y, z, 0.8, 0.16, 0, 0.78);
const runes = (x, y, z) => {
  const far = box(x, y, z - 0.76, 1.12, 1.12, 0.78);
  if (far > 0.12) return far;
  // Whether a part inside a box could be nearer than what is there already.
  const near = (b) => max(abs(x - b[0]) - b[3], abs(y - b[1]) - b[4], abs(z - b[2]) - b[5]) < dist();
  begin();
  add(runesKey(x, y, z), 4);
  const Y = y - 0.02, q = square(x, Y), a = atan2(Y, x);
  // The ring, and how far it has slid down over the front: 0 at the sides, 1 in front.
  const f = smooth(-0.35, -1.25, a) * smooth(-3.1, -2.6, a), R = 0.7 + 0.17 * f, H = 0.93 - 0.34 * f, p = q - R, h = z - H, d = hypot(p, h) - 0.2;
  add(d < 0.1 ? d - 0.035 * (scales(a * 0.85, atan2(h, p) * 0.2, 0.17, 0.12) - 0.7) : d, 0);
  // The neck, coming out from under the chin and round inside the crest.
  if (near(RUNES_BOX.neck)) {
    const e = tube(x, y, z, RUNES_NECK);
    add(e < 0.1 ? e - 0.035 * (scales(y - x * 0.4, x + y * 0.4, 0.17, 0.13) - 0.7) : e, 0);
  }
  // Locks curling along the crest.
  if (d < 0.5) {
    const s = PI / 9, i = round(a / s), o = a - i * s, c = p + 0.05 + 0.03 * f, w = h - 0.18, j = o < 0 ? i - 1 : i + 1;
    add(tube(o * 0.86, i & 1 ? c : -c, w, RUNES_CURL), 1);
    add(tube((o + (i - j) * s) * 0.86, j & 1 ? c : -c, w, RUNES_CURL), 1);
  }
  if (near(RUNES_BOX.front)) {
    const l = tube(x, y, z, RUNES_S);
    add(l < 0.1 ? l + 0.018 * cos((hypot(x + 0.72, y + 0.6) + 0.5 * z) * 44) : l, 1);
  }
  // The claw: a hump of a shoulder, a palm, and four toes that curl up into talons.
  if (near(RUNES_BOX.claw)) {
    add(egg(x - 0.4, y - 0.34, z - 0.78, 0.26, 0.24, 0.26), 0);
    add(limb(x, y, z, 0.3, -0.42, 0.78, 0.24, -0.04, 0.84, 0.1, 0.13), 0);
    for (const [b, c, g, l] of RUNES_CLAW) {
      add(limb(x, y, z, 0.24, -0.04, 0.84, b, c, 0.98, 0.09, 0.08), 0);
      add(limb(x, y, z, b, c, 0.99, (b + g) / 2, (c + l) / 2, 1.14, 0.075, 0.025), 3);
    }
  }
  for (let i = 0; i < 4; i++) if (near(RUNES_BOX.mane[i])) { const m = tube(x, y, z, RUNES_MANE[i]); add(m < 0.1 ? m + 0.016 * cos((x - y * 0.5) * 40) : m, 1); }
  // The head.
  const P = x + 0.5, Q = y - 0.02, Z = z - 1.04, u = P * RT - Q * RU, g = Q * RT + P * RU, au = abs(u), v = g * C + Z * S, n = Z * C - g * S;
  const b = max(au - 0.54, abs(v) - 0.81, abs(n - 0.135) - 0.48);
  if (b > dist()) return dist();
  if (b > 0.2) return b;
  add(egg(u, v - 0.08, n, 0.36, 0.36, 0.32), 0);
  melt(limb(u, v, n, 0, 0.06, 0.2, 0, -0.22, 0.36, 0.22, 0.19), 0.06, 0);
  melt(ball(au - 0.13, v + 0.27, n - 0.49, 0.095), 0.03, 0);
  carve(ball(au - 0.13, v + 0.32, n - 0.58, 0.045), 0.02);
  add(ball(au - 0.23, v - 0.02, n - 0.31, 0.095), 5);
  melt(limb(au, v, n, 0.06, 0.05, 0.42, 0.32, 0.17, 0.3, 0.075, 0.07), 0.02, 0);
  add(limb(au, v, n, 0.24, 0.2, 0.3, 0.46, 0.34, 0.24, 0.08, 0.03), 1);
  // Jaws open, with fangs.
  add(tube(au, v, n, [0, -0.36, 0.4, 0.07, 0.17, -0.34, 0.36, 0.08, 0.31, -0.2, 0.18, 0.07]), 0);
  add(tube(au, v, n, [0, -0.68, 0.28, 0.09, 0.17, -0.6, 0.22, 0.08, 0.31, -0.34, 0.08, 0.07]), 0);
  add(limb(au, v, n, 0.15, -0.38, 0.41, 0.13, -0.54, 0.38, 0.055, 0.02), 3);
  add(limb(au, v, n, 0.07, -0.66, 0.34, 0.08, -0.55, 0.38, 0.04, 0.02), 3);
  // Antlers.
  add(tube(au, v, n, [0.14, 0.26, 0.26, 0.075, 0.24, 0.5, 0.42, 0.065, 0.36, 0.74, 0.46, 0.05]), 2);
  add(limb(au, v, n, 0.22, 0.46, 0.4, 0.42, 0.5, 0.52, 0.06, 0.04), 2);
  // Tufts on the cheeks.
  add(limb(au, v, n, 0.28, -0.1, 0.1, 0.46, -0.3, 0.08, 0.09, 0.03), 1);
  add(limb(au, v, n, 0.3, 0.06, 0.1, 0.5, -0.04, 0.12, 0.09, 0.03), 1);
  return dist();
};

// The smooth shell shows whatever lies straight under it, in very shallow relief.
const runesDroplet = (x, y, z) => {
  const k = smax(cap(x, y, z, 0.86, 0.34, 0, 1.36), egg(x, y - 0.02, z - 0.16, 1.24, 1.24, 1.2), 0.2);
  if (k > 0.008) return k;
  // Nothing of the dragon reaches down to the foot of the key.
  const low = z < 0.3, under = low ? runesKey : runes;
  const l = hypot(x * 0.6, y * 0.6, 0.7 * z), dx = (x * 0.6) / l, dy = (y * 0.6) / l, dz = (0.7 * z) / l;
  let t = -0.3, d = 1;
  for (let i = 0; i < 8 && d > 0.03 && t < 0.8; i++) { d = under(x - dx * t, y - dy * t, z - dz * t); t += d * 0.9; }
  const m = d < 0.1 && !low ? material() : 4;
  begin();
  add(k + 0.1 * clamp(t + 0.1, 0, 0.5), m);
  return dist();
};

model('ff5eb8d5', 'Jelly Key', 'Dragons of Eden – Ethereal Runes (2024/06/17)', 'body mane horn claw floor eye', { floor: 'body', claw: 'horn' }, runes, {
  name: 'Dragons of Eden: Ethereal Runes', step: 0.62, defaults: { eye: '#f2d23c' },
  shapes: { droplet: { map: runesDroplet, of: (name) => /( 1u|toy) \/ Droplet/.test(name), step: 0.7 } },
});

// Gaismas Kingdom: a toy town in stepped pixels, with an arched gate in front.

const block = (x, y, z, cx, cy, top, a, b) => box(x - cx, y - cy, z - top / 2, a, b, top / 2, 0.02);
const step = (v, s) => (floor(v / s) + 0.5) * s;
model('a57faa1b', 'Jelly Key', '8-Bit series – Gaismas Kingdom artisan keycaps (2023/03/20)', 'body wall roof gate gear path leaf', { roof: 'wall', path: 'body', gear: 'roof' }, (x, y, z) => {
  begin();
  // Terraced cliffs: the skirt steps in every few rows of pixels.
  add(cap(x, y, step(z, 0.12) + 0.03, 0.84, 0.03, 0, 1.3) , 0);
  add(max(cap(x, y, z, 0.8, 0.03, 0, 1.3), z - 0.62), 5);
  carve(z > 0.86 ? -1 : 0.86 - z, 0.01, 5);
  add(block(x, y, z, -0.42, -0.46, 1.12, 0.32, 0.46), 1);
  add(block(x, y, z, 0.42, -0.5, 0.96, 0.36, 0.38), 2);
  add(block(x, y, z, 0.34, 0.5, 1.2, 0.38, 0.28), 0);
  add(block(x, y, z, -0.5, 0.54, 1.02, 0.24, 0.24), 2);
  // Battlements, the arched gate and lit windows.
  add(box(every(x + 0.42, 4, 0.18), abs(y + 0.46) - 0.42, z - 1.15, 0.055, 0.055, 0.07), 6);
  add(box(abs(x + 0.42) - 0.28, every(y + 0.46, 4, 0.24), z - 1.15, 0.055, 0.06, 0.07), 6);
  const arch = min(rect(x + 0.42, z - 0.4, 0.17, 0.28), hypot(x + 0.42, z - 0.66) - 0.17);
  carve(max(arch, y + 0.74), 0.01, 3);
  carve(max(rect(x + 0.42, y + 0.4, 0.17, 0.26, 0.05), 1.0 - z), 0.01, 3);
  paint(max(rect(every(x - 0.42, 3, 0.2), z - 0.66, 0.055, 0.09), y + 0.8), 4);
  paint(max(rect(every(x - 0.34, 2, 0.3), y - 0.5, 0.08, 0.1), 1.1 - z), 4);
  // Coins, a crate and little machines on the roofs.
  add(max(abs(hypot(x - 0.32, y + 0.5) - 0.09) - 0.04, abs(z - 1.02) - 0.06), 4);
  add(max(abs(hypot(x - 0.6, y + 0.36) - 0.09) - 0.04, abs(z - 1.02) - 0.06), 4);
  add(box(x + 0.02, y - 0.12, z - 0.98, 0.13, 0.12, 0.13, 0.02), 1);
  add(box(x + 0.02, y - 0.12, z - 1.16, 0.08, 0.08, 0.08, 0.02), 3);
  add(box(x - 0.62, y - 0.06, z - 0.94, 0.1, 0.1, 0.1, 0.02), 3);
  add(box(x + 0.52, y - 0.54, z - 1.12, 0.12, 0.12, 0.12, 0.02), 3);
  add(box(x - 0.34, y - 0.5, z - 1.28, 0.14, 0.1, 0.1, 0.02), 1);
  return dist();
}, { name: '8-Bit: Gaismas Kingdom', step: 0.42, defaults: { leaf: '#a8c478' } });

// --- Namong: DJ.Peng -----------------------------------------------------------------------------
// A cube of a penguin in a hoodie: a big round face window with a rolled rim, headphones
// on a band with cat ears, stubby wings on the front corners, a belly patch between them.

model('a5bd25e2', 'Namong', 'DJ.Peng', 'body face mask eye beak antlerL antlerR pad belly band', { mask: 'face', antlerR: 'antlerL', pad: 'antlerL', belly: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.74, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.9, 0.2, 0, 1.0), 0);
  melt(egg(x, v - 0.12, n - 0.08, 0.93, 0.84, 0.72), 0.12, 0);
  if (dist() > 0.5) return dist() - 0.35;
  if (z > 0.35) {
    if (n > 0.1) {
      melt(hypot(disc(x, v - 0.14, 0.76, 0.66), n - 0.52) - 0.09, 0.1, 0);
      carve(egg(x, v - 0.14, n - 0.98, 0.73, 0.63, 0.58), 0.04, 0);
      add(egg(x, v - 0.14, n - 0.32, 0.71, 0.61, 0.38), 1);
      paint(max(disc(ax - 0.34, v - 0.1, 0.27, 0.4), 0.4 - n), 2);
      add(egg(ax - 0.33, v - 0.04 - 0.2 * (ax - 0.33), n - 0.63, 0.095, 0.065, 0.06), 3);
      add(egg(x, v + 0.08, n - 0.7, 0.13, 0.11, 0.09), 4);
      melt(limb(x, v, n, 0, 0.06, 0.76, 0, -0.13, 0.8, 0.05, 0.05), 0.04, 4);
    }
    // Band over the hood, cups over the ears, cat ears on top.
    add(max(abs(disc(x, v - 0.12, 0.93, 0.85)) - 0.045, abs(n - 0.2) - 0.09, 0.1 - v), 9);
    add(smax(hypot(y - 0.04, z - 0.88) - 0.3, abs(ax - 0.92) - 0.09, 0.06), 9);
    add(smax(hypot(y - 0.04, z - 0.88) - 0.18, abs(ax - 0.96) - 0.1, 0.05), 7);
    add(smax(limb(ax, v, n, 0.55, 0.7, 0.2, 0.72, 0.94, 0.2, 0.26, 0.07), abs(n - 0.2) - 0.12, 0.06), x < 0 ? 5 : 6);
    add(limb(ax, y, z, 0.66, -0.56, 0.72, 0.84, -0.9, 0.62, 0.24, 0.2), 0);
  }
  add(egg(x, y + 0.78, z - 0.54, 0.46, 0.27, 0.28), 8);
  return dist();
}, { defaults: { eye: '#1c191d', band: '#eeece8' } });

// --- Polymer Salon: Murray -------------------------------------------------------------------------
// A skull with one eye still in, filling a clear cap from the back edge to the front.

model('4d38df13', 'Polymer Salon', 'Murray', 'body skull eye socket', { eye: 'skull', socket: 'skull' }, (x, y, z) => {
  const Z = z - 0.98, v = y * 0.985 + Z * 0.17, n = Z * 0.985 - y * 0.17;
  begin();
  add(cap(x, y, z, 0.78, 0.05, 0, 1.05), 0);
  if (dist() > 0.5) return dist() - 0.3;
  // The top is sunk inside a thin frame, so that the skull shows as it does through clear resin.
  carve(max(min(rect(x, y - 0.04, 0.69, 0.69, 0.12), rect(x, y + 0.6, 0.34, 0.4)), 0.95 - z), 0.03, 0);
  if (z > 0.5) {
    const K = 1.3, X = x / 1.46, V = (v - 0.02) / K, N = n / K + 0.98;
    const m = (d, k, i) => melt(d * K, k * K, i), c = (d, k, i) => carve(d * K, k * K, i);
    m(egg(X + 0.01, V - 0.17, N - 0.94, 0.48, 0.4, 0.26), 0.02, 1);
    m(egg(X - 0.32, V + 0.05, N - 0.94, 0.17, 0.16, 0.19), 0.08, 1);
    m(egg(X + 0.3, V + 0.08, N - 0.94, 0.16, 0.16, 0.19), 0.08, 1);
    m(box(X - 0.02, V + 0.4, N - 0.88, 0.215, 0.24, 0.28, 0.08), 0.05, 1);
    c(egg(X + 0.21, V - 0.02, N - 1.22, 0.18, 0.165, 0.14), 0.03, 1);
    c(egg(X - 0.22, V - 0.06, N - 1.2, 0.165, 0.15, 0.2), 0.04, 3);
    add(ball(X + 0.21, V - 0.02, N - 1.06, 0.145) * K, 2);
    c(down(poly(abs(X - 0.01), V, [0, -0.08, 0.08, -0.21, 0.02, -0.24, 0, -0.2]), N, 1.04), 0.02, 3);
    c(max(abs(V + 0.4) - 0.022, abs(X - 0.02) - 0.2, 1.03 - N), 0.02, 3);
    c(max(abs(abs(every(X - 0.02, 5, 0.086)) - 0.043) - 0.01, abs(V + 0.4) - 0.11, 1.06 - N), 0.01, 3);
  }
  return dist();
}, { step: 0.75 });

// --- Nightcaps: Eggface - Idyllwild ----------------------------------------------------------------------
// The Eggface laughing on the upper part of a tall, soft key: heavy lids squeezed down to slits, full cheeks, a
// short wide nose and a mouth thrown open under a row of teeth. Below the chin a long smooth front.

const idyBump = (x, y, a, b) => exp(-((x / a) ** 2) - (y / b) ** 2);
model('676ef802', 'Nightcaps', 'Eggface - Idyllwild', 'body face eye lip mouth tooth', { face: 'body', eye: 'face', lip: 'face', mouth: 'lip', tooth: 'face' }, (x, y, z) => {
  const key = smax(cap(x, y, z, 0.72, 0.22, 0, 1.4), 0.471 * (z - 0.05) - 0.882 * (y + 1), 0.16);
  begin();
  if (z < 0.62 || key > 0.4) { add(smax(key, (z - 1.07) * 0.75, 0.22), 0); paint(0.56 + 0.1 * x * x - z, 1); return dist(); }
  const ax = abs(x), u = ax - 0.34, e = y - 0.27 + 0.5 * u * u + 0.1 * u, up = y + 0.18 - 0.4 * x * x, m = smax(up, disc(x, y + 0.14, 0.35, 0.27), 0.06);
  const arch = disc(u, e - 0.02, 0.29, 0.26), slit = disc(u, e, 0.19, 0.036);
  const top = 1.13 - 0.18 * x * x - 0.12 * idyBump(u, e - 0.03, 0.26, 0.18) + 0.06 * idyBump(arch, 0, 0.06, 1) * smooth(0, 0.16, e)
    + 0.1 * idyBump(u, e - 0.09, 0.19, 0.065) + 0.07 * idyBump(u, e + 0.075, 0.18, 0.04) + 0.07 * idyBump(ax - 0.47, y + 0.03, 0.15, 0.13)
    + 0.07 * idyBump(x, y + 0.27, 0.36, 0.2) + 0.07 * idyBump(m - 0.045, 0, 0.045, 1) - 0.05 * idyBump(line(ax, y, 0.22, 0.0, 0.43, -0.22, 0), 0, 0.045, 1) + 0.06 * idyBump(x, y + 0.56, 0.2, 0.08);
  add(smax(key, (z - top) * 0.75, 0.22), 0);
  paint(0.56 + 0.1 * x * x - z, 1);
  const h = z - 1.13;
  paint(max(m - 0.075, -h - 0.12), 3);
  carve(max(slit, -0.06 - h), 0.03, 2);
  melt(limb(x, y, h, 0, 0.38, 0.03, 0, 0.09, 0.17, 0.055, 0.09), 0.08, 1);
  melt(egg(ax - 0.12, y - 0.07, h - 0.08, 0.08, 0.07, 0.08), 0.04, 1);
  // The open mouth, with the upper teeth in it.
  carve(max(m, -0.12 - h), 0.02, 4);
  add(smax(max(m - 0.02, -0.095 - up), h - 0.045 + 0.4 * x * x + 0.012 * idyBump(abs(every(x, 4, 0.13)) - 0.065, 0, 0.016, 1), 0.05), 5);
  return dist();
}, { name: 'Eggface: Idyllwild', step: 0.75 });
