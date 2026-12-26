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

/** Distance to a piece of a circle around (cx, cy): `a` is the direction of its middle, `s` how far it runs to either side. */
const w2Arc = (x, y, cx, cy, R, a, s) => {
  const p = x - cx, q = y - cy, u = p * cos(a) + q * sin(a), v = abs(q * cos(a) - p * sin(a));
  return atan2(v, u) < s ? abs(hypot(u, v) - R) : hypot(u - R * cos(s), v - R * sin(s));
};
/** A line of [x, y, r, …] seen from above: how far away it is, less its thickness; w2Run is then how far along it, w2Off how far beside it. */
let w2Run = 0, w2Off = 0;
const w2Path = (x, y, v) => {
  let d = 9, s = 0;
  for (let i = 0; i < v.length - 3; i += 3) {
    const dx = v[i + 3] - v[i], dy = v[i + 4] - v[i + 1], l = hypot(dx, dy), p = x - v[i], q = y - v[i + 1], t = clamp((p * dx + q * dy) / (l * l));
    const e = hypot(p - dx * t, q - dy * t) - lerp(v[i + 2], v[i + 5], t);
    if (e < d) { d = e; w2Run = s + t * l; w2Off = (dx * q - dy * p) / l; }
    s += l;
  }
  return d;
};

// --- Dwarf Factory: Mystic Dragon v2 -------------------------------------------------------------------------------------
// A tall SA Enter key of clear resin round a block of grained rock. On the right a dragon flies in from above, tail rolled up and one wing
// let down over the front, towards a nest of broken rings on the left with a cut jewel and its crystals.
// Seen from above, x to the right; below the front edge y runs on down the front.

const W2SA = 1.42;
const w2Body = [-0.02, -0.07, 0.065, 0.16, -0.01, 0.1, 0.3, 0.03, 0.12, 0.44, 0.06, 0.17, 0.64, 0.05, 0.11, 0.82, 0.0, 0.12, 1.06, -0.12, 0.17, 1.36, -0.21, 0.19, 1.64, -0.24, 0.15, 1.84, -0.13, 0.11, 1.93, 0.08, 0.08, 1.9, 0.3, 0.065, 1.76, 0.47, 0.05, 1.5, 0.56, 0.03];
const w2Limbs = [[1.0, -0.02, 1.2, 0.5, 0.065, 0.045], [0.96, -0.2, 0.9, -0.62, 0.07, 0.05], [0.9, -0.62, 0.0, -0.76, 0.05, 0.03], [1.2, 0.5, 0.32, 0.6, 0.045, 0.03], [1.2, 0.54, 1.8, 0.1, 0.045, 0.025], [1.3, 0.06, 1.5, 0.14, 0.13, 0.1], [1.34, -0.34, 1.16, -0.5, 0.1, 0.06], [1.16, -0.52, 1.6, -0.52, 0.055, 0.04]];
const w2Ruff = [[0.94, -0.02, 0.58, -0.02, 0.48, -0.3, 0.6, -0.21, 0.65, -0.38, 0.74, -0.23, 0.86, -0.38, 0.94, -0.18], [0.6, 0.12, 0.62, 0.3, 0.71, 0.21, 0.78, 0.42, 0.86, 0.23, 1.0, 0.32, 0.98, 0.04]];
const w2Horns = [[0.46, 0.17, 0.16, 0.24], [0.5, -0.06, 0.2, -0.17]];
const w2Wing = [0.98, -0.24, 0.66, -0.4, 0.2, -0.47, 0.0, -0.36, 0.08, -0.58, -0.04, -0.76, 0.3, -0.98, 0.52, -1.4, 0.98, -2.06, 1.12, -1.78, 1.5, -1.62, 1.95, -1.46, 1.68, -1.24, 1.64, -1.1, 1.84, -0.9, 1.4, -0.86, 1.04, -0.7];
const w2Sail = [1.2, 0.54, 1.8, 0.1, 1.74, 0.34, 1.98, 0.36, 1.82, 0.56, 1.98, 0.74, 1.72, 1.14, 1.24, 1.6, 1.1, 1.26, 0.72, 1.18, 0.56, 0.9, 0.3, 0.62, 0.6, 0.56, 0.9, 0.44];
const w2Bones = [[0.0, -0.76, 1.0, -1.08, 1.82, -0.92], [0.0, -0.76, 0.74, -1.36, 1.94, -1.46], [0.0, -0.76, 0.5, -1.3, 0.97, -2.04], [0.0, -0.36, 0.3, -0.52, 0.9, -0.52], [1.2, 0.54, 1.66, 0.42, 1.97, 0.36], [1.2, 0.54, 1.66, 0.66, 1.97, 0.74], [1.2, 0.54, 1.4, 1.0, 1.24, 1.58], [1.2, 0.54, 0.84, 0.76, 0.72, 1.16]];
const w2Rings = [[-1.08, -0.04, 0.5, 2.9, 2.1, 0.055], [-1.08, -0.15, 0.64, -0.06, 0.6, 0.085], [-1.1, -0.04, 0.65, 1.7, 0.52, 0.075], [-1.08, -0.1, 0.89, 0.6, 0.34, 0.08], [-1.1, -0.04, 0.8, 3.2, 0.74, 0.07]];
const w2Gems = [[-1.84, 0.33, 0.1], [-1.72, 0.13, 0.1], [-1.14, 0.33, 0.12], [-0.94, 0.27, 0.09], [-1.45, -0.12, 0.12], [-1.28, 0.03, 0.08], [-1.22, -0.3, 0.09], [-0.82, -0.28, 0.1], [-0.68, -0.38, 0.07], [-0.55, 0.42, 0.12], [-0.44, 0.3, 0.07], [-0.12, 0.5, 0.1], [0.02, 0.42, 0.09], [-0.03, 0.27, 0.06]];
const w2Dark = [[-1.08, -0.04, 0.5, 0.5], [1.62, 0.2, 0.36, 0.26], [1.12, -0.5, 0.2, 0.16], [0.3, -0.24, 0.3, 0.16], [1.75, -0.52, 0.22, 0.14], [0.6, 0.38, 0.4, 0.1]];

cast('b33499f2', 'Dwarf Factory', 'Mystic Dragon v2', 'body vein cave floor ring gem jewel dragon scale web fin edge', { vein: 'body', floor: 'cave', scale: 'dragon', web: 'dragon', fin: 'web', jewel: 'gem', edge: 'vein' }, (h) => (x, y, z) => {
  const g = long(x, y, z, h, 0.71, 0.09, 0, W2SA);
  if (g > 0.12) return g - 0.07;
  begin();
  const w = y + sign(y) * max(0, W2SA - z), end = z < W2SA - 0.1 && abs(x) - h + 1 > abs(y), a = end ? y : x, b = end ? z : w, grain = noise(a * 1.7, b * 9, 4, 5) * 0.65 + noise(a * 4, b * 17, 9, 6) * 0.35;
  // The rock comes up to the edges and is hollowed out in the middle.
  const e = min(0.75 - abs(y - 0.04), h - 0.29 - abs(x)), r = hypot(x + 1.08, y + 0.04), top = z > W2SA - 0.6 && e > -0.08;
  const deep = 0.3 * smooth(0.02, 0.3, e) + 0.24 * smooth(0.5, 0.36, r);
  add(max(g + 0.022 * (1 - grain), (z - W2SA + deep - 0.12 * (grain - 0.5)) * 0.72), 0);
  if (e > 0.06 && top) paint(-1, 3);
  if (grain > (e > 0.06 && top ? 0.63 : 0.54)) paint(-1, 1);
  if (z > W2SA - 0.12) paint(abs(e + 0.01) - 0.025, 11);
  if (top) for (const [a, b, c, k] of w2Dark) paint(disc(x - a, y - b, c, k) + 0.12 * (grain - 0.5), 2);
  if (z < W2SA - 0.9 && x > 1.25 && y < 0) paint(disc(x - 1.7, w + 1.95, 0.42, 0.22) + 1.1 * (grain - 0.5), 3);
  if (x < 0.2) {
    if (top) {
      for (const [a, b, R, t, s, k] of w2Rings) add(smax(w2Arc(x, y, a, b, R, t, s) - k, abs(z - W2SA + 0.11) - 0.05, 0.03), 4);
      for (const [a, b, k] of w2Gems) add((abs(x - a) + abs(y - b) + abs(z - W2SA + 0.16)) * 0.6 - k * 0.8, 5);
      const p = x + 1.05 + 0.12 * (y + 0.06), q = y + 0.06 - 0.1 * (x + 1.05), t = z - W2SA + 0.01;
      add(max(max(abs(p), abs(q), (abs(p) + abs(q)) * 0.64) - 0.17 + 0.5 * t, t, -0.24 - t) * 0.85, 5);
      if (material() === 5) paint(max(abs(p), abs(q), -t - 0.03) - 0.15, 6);
    }
    if (z > W2SA - 0.4) add((abs(x + 1.98) + abs(y + 0.74) + abs(z - W2SA + 0.22)) * 0.6 - 0.12, 5);
  }
  if (x > -0.4) {
    // Wings: skin between long fingers, on the front and the back of the block.
    add(smax(poly(x, w, y < 0.2 ? w2Wing : w2Sail), abs(g + 0.03) - 0.03, 0.03), 9);
    let d = 9;
    for (const [a, b, c, k, i, j] of w2Bones) if (b < 0 === y < 0.2) d = min(d, line(x, w, a, b, c, k, 0), line(x, w, c, k, i, j, 0));
    add(hypot(d, g + 0.01) - 0.045, 7);
    if (top) {
      d = 9;
      for (const [a, b, c, k, i, j] of w2Limbs) d = min(d, limb(x, y, z, a, b, W2SA - 0.12, c, k, W2SA - 0.07, i, j));
      const s = w2Path(x, y, w2Body), run = w2Run, off = w2Off, R = 0.15;
      d = min(d, hypot(max(s + R, 0), z - W2SA + R - 0.02) - R);
      melt(d, 0.04, 7);
      if (material() === 7 && s < 0.02 && z > W2SA - 0.2) {
        // Scales in staggered rows down the back.
        const a = run * 9.5, i = floor(a), b = off * 11 + (i & 1) * 0.5, k = hypot(a - i - 0.5, b - floor(b) - 0.5);
        if (run > 0.12) { swell(0.03 * (0.5 - k)); if (k < 0.36) paint(-1, 8); }
      }
      if (x < 1.1) {
        for (const p of w2Ruff) add(smax(poly(x, y, p), abs(z - W2SA + 0.06) - 0.035, 0.03), 10);
        for (const [a, b, c, k] of w2Horns) add(limb(x, y, z, a, b, W2SA - 0.08, c, k, W2SA - 0.02, 0.055, 0.018), 10);
        // Two eyes, and nostrils.
        add(limb(x, abs(y - 0.055 - 0.15 * (x - 0.4)), z, 0.36, 0.085, W2SA + 0.01, 0.43, 0.11, W2SA + 0.01, 0.034), 2);
      }
    }
  }
  return max(dist(), g - 0.03, -z);
}, { step: 0.6 });

// --- Dwarf Factory: The Dwarven Chest ------------------------------------------------------------------------------------
// A stone chest twice as wide as deep: walls that sweep out to the foot, two riveted metal bands, a shield with a knot on the front, a
// drop handle at either end. The top is a rim of stone blocks round a pool of glossy resin with two heaps of crystals in it.

// Crystals: where they stand, which way they lean, thickness, height above the pool, how they are turned.
const w2Crystals = [
  [-1.14, 0.16, -0.35, 0.2, 0.19, 0.42, 0.3], [-0.9, 0.12, 0.15, 0.3, 0.17, 0.46, 1], [-0.52, 0.2, 0.55, 0.3, 0.19, 0.52, 0.5], [-1.1, -0.16, -0.4, -0.35, 0.16, 0.34, 0.8], [-0.76, -0.16, 0.35, -0.4, 0.17, 0.36, 0.2], [-0.94, -0.26, 0.1, -0.5, 0.13, 0.26, 0.6],
  [0.02, 0.12, 0.15, 0.2, 0.15, 0.32, 0.7], [-0.24, -0.24, -0.2, -0.2, 0.12, 0.24, 0.2],
  [0.42, -0.12, -0.4, 0, 0.17, 0.34, 0.4], [0.66, 0.1, -0.3, 0.3, 0.18, 0.44, 0.9], [0.92, 0.02, 0.15, 0.1, 0.18, 0.42, 0.2], [1.2, 0.2, 0.35, 0.35, 0.18, 0.6, 0.6], [1.16, -0.16, 0.5, -0.25, 0.15, 0.36, 1], [0.74, -0.26, 0, -0.4, 0.12, 0.24, 0.5],
].map(([a, b, i, k, r, H, t]) => [a, b, i, k, r * 1.05, H * 0.84, cos(t), sin(t)]);
const w2Shield = [-0.45, 0.45, 0.45, 0.45, 0.5, 0.08, 0.47, -0.16, 0, -0.46, -0.47, -0.16, -0.5, 0.08];
const w2Knot = [-0.12, 0.29, 0.12, 0.29, 0.12, 0.18, 0.28, 0.18, 0.3, -0.06, 0.18, -0.06, 0.16, -0.18, 0, -0.27, -0.16, -0.18, -0.18, -0.06, -0.3, -0.06, -0.28, 0.18, -0.12, 0.18];

cast('1b59d35b', 'Dwarf Factory', 'The Dwarven Chest', 'body grain crack band strap stud shield frame knot pool gem tip', { grain: 'body', strap: 'band', stud: 'band', shield: 'band', frame: 'band', knot: 'shield', tip: 'gem', pool: 'gem' }, (h) => (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  if (max(ax - h, ay - 1, z - 1.5) > 0.3) return max(ax - h, ay - 1, z - 1.5, 0.3) - 0.12;
  // Stone body: a foot, hollow walls, and a rim that stands out a little above the upper band.
  const f = 1 - clamp((z - 0.24) / 0.5), q = z < 0.24 ? 0.03 : z < 0.74 ? 0.25 - 0.2 * f * f : 0.21 + 0.06 * smooth(0.84, 1.12, z);
  const side = rect(x, y, h - q, 1 - q, 0.12), end = ax - h > ay - 1, u = end ? y : x;
  add(smax(side * 0.86, z - 1.12, 0.07), 0);
  if (z < 0.74 && z > 0.24) {
    // Drips and folds run down it; on the right the stone is cracked across.
    const c = u * 3.3 + 2.4 * noise(u * 1.4, z * 2.2, end ? 3 : 7, 11), k = abs(c - floor(c) - 0.5) * 2, far = noise(u * 7, z * 2.5, 5, 12);
    swell(0.045 * (smooth(0, 0.3, k) - 0.6));
    if (far > 0.5) paint(-1, 1);
    if (k < 0.09 || (x > 0.7 && !end && abs(z - 0.5 - 0.06 * sin(u * 4)) < 0.014)) paint(-1, 2);
  }
  // Bands with a dark strap between two bright edges, and square rivets.
  for (const [a, k, w] of [[0.165, 0.04, 0.075], [0.81, 0.215, 0.07]]) {
    const b = rect(x, y, h - k + 0.03, 1 - k + 0.03, 0.12), t = abs(z - a);
    add(max(b, t - w), 3);
    carve(max(t - w + 0.04, 0.02 - b - 0.045, abs(b) - 0.06), 0.01, 4);
    const e = end ? u : abs(u - 0.02) < 0.45 ? u : abs(abs(u) - 1.3) - 0.44, s = end ? abs(ay - 0.62) : abs(e);
    add(max(b - 0.03, t - 0.055, s - 0.055), 5);
  }
  if (z > 0.8) {
    // Joints between the blocks, and the corner of one that has broken off.
    const j = end ? min(abs(y - (x < 0 ? 0.16 : -0.16)), x > 0 ? abs(y - 0.16) : 9) : y > 0 ? min(abs(x + 0.62), abs(x - 0.05) - 0.03, abs(x - 1.24)) : min(abs(x + 1.4), abs(x + 0.72), abs(x - 0.98));
    if (z > 0.9) carve(max(j - 0.022, -side - 0.4, 1.04 - z), 0.02, 2);
    const mouth = rect(x, y, 1.49, 0.47, 0.03);
    carve(max(mouth, 0.8 - z), 0.03, 2);
    carve(max(abs(x + 0.72) + 0.7 * (0.95 - z) - 0.1 * clamp((-0.4 - y) * 4), y + 0.42, 0.95 - z), 0.03, 0);
    if (mouth < 0.3) {
      let d = 9, c = 0;
      for (const [a, b, i, k, r, H, C, S] of w2Crystals) {
        // Four-sided, with a point that is steeper on one side.
        const t = z - 0.96, P = x - a - i * t, V = y - b - k * t, p = P * C + V * S, v = V * C - P * S;
        const e = max(max(abs(p), abs(v) * 1.25) - r, (t - H + max(p * 1.8, p * -0.7, abs(v) * 1.4)) * 0.5) * 0.8;
        if (e < d) { d = e; c = H - t; }
      }
      // The pool creeps up round the crystals.
      add(max(mouth, z - 1.0 - 0.02 * sin(x * 7 + y * 5) - 0.06 * smooth(0.16, 0, d)) * 0.8, 9);
      add(max(min(abs(x + 0.72) - 0.05, 9), abs(y + 0.58) - 0.14, abs(z - 0.98) - 0.03), 9);
      add(d, 10);
      if (material() === 10 && c < 0.14) paint(-1, 11);
    }
  }
  // Handles.
  if (ax > h - 0.45 && ay < 0.75) {
    const p = ax - h;
    add(box(p + 0.16, ay - 0.42, z - 0.86, 0.1, 0.1, 0.11, 0.04), 3);
    add(min(limb(p, ay, z, -0.08, 0.42, 0.84, -0.03, 0.33, 0.44, 0.045), limb(p, ay, z, -0.03, 0.33, 0.44, -0.03, 0, 0.36, 0.045)), 3);
  }
  // The shield leans with the wall.
  if (y < -0.55 && ax < 0.65) {
    const v = (y + 0.9) * 0.243 + (z - 0.72) * 0.97, n = (z - 0.72) * 0.243 - (y + 0.9) * 0.97, d = poly(x, v, w2Shield);
    add(smax(d, abs(n - 0.02) - 0.09, 0.03), 7);
    carve(max(d + 0.085, 0.075 - n), 0.02, 6);
    if (n > 0) {
      const k = poly(x, v, w2Knot);
      add(smax(k, n - 0.095, 0.02), 8);
      if (k < 0.01) {
        const a = (x + v) * 5.4, b = (x - v) * 5.4;
        if (material() === 8 && hypot(a - round(a), b - round(b)) < 0.24) { swell(-0.02); paint(-1, 2); }
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Dwarf Factory: The Primal Mecha: Mc. Long ---------------------------------------------------------------------------
// A capsule: an armoured frame with a number on the front, two clasps over the back edge and a pipe round the right front corner. Under the
// glass a mechanical dragon lies in an S, tail end round a six-sided circuit core on the left, neck out of the right loop, head in the middle.
// The number is another one on every colorway, so each has a shape of its own.

const w2Long = [-1.1, 0.5, 0.068, -1.42, 0.53, 0.088, -1.7, 0.36, 0.103, -1.85, 0.02, 0.118, -1.72, -0.32, 0.128, -1.4, -0.48, 0.133, -1.04, -0.38, 0.133, -0.76, -0.1, 0.133, -0.52, 0.2, 0.133, -0.26, 0.37, 0.138, 0.04, 0.36, 0.138, 0.32, 0.2, 0.138, 0.56, -0.1, 0.138, 0.8, -0.32, 0.138, 1.16, -0.4, 0.138, 1.5, -0.28, 0.138, 1.68, 0.0, 0.138, 1.62, 0.32, 0.138, 1.36, 0.54, 0.128];
const w2Neck = [0.98, 0.52, 0.08, 0.82, 0.3, 0.08, 0.56, 0.13, 0.08, 0.26, 0.02, 0.09];
const w2Horn = [[0.32, 0.1, 0.62, 0.36], [0.34, 0.06, 0.78, 0.25], [0.34, 0.0, 0.88, 0.02], [0.32, -0.08, 0.62, -0.17]];
const w2Blade = [[-1.02, 0.46, -0.9, 0.42, -0.62, 0.06, -0.8, 0.12], [-1.06, 0.36, -0.94, 0.28, -0.68, -0.04, -0.88, 0.06]];
// Loose limbs and machinery beside the coils: a line in x, y and its thickness.
const w2Bits = [[-0.66, -0.12, -0.48, -0.26, 0.08], [-0.46, -0.14, -0.34, -0.08, 0.05], [-0.32, 0.0, -0.08, 0.02, 0.065], [-0.26, -0.15, 0.0, -0.17, 0.045], [-0.75, 0.3, -0.72, 0.48, 0.05], [-0.72, 0.5, -0.8, 0.6, 0.03], [-0.72, 0.5, -0.65, 0.6, 0.03], [1.08, -0.1, 1.3, 0.0, 0.055], [1.22, -0.16, 1.4, -0.12, 0.04], [1.74, -0.4, 1.86, -0.54, 0.055], [1.7, -0.58, 1.8, -0.62, 0.05], [0.72, -0.55, 0.94, -0.6, 0.06], [1.08, -0.6, 1.34, -0.6, 0.06], [1.84, 0.42, 1.7, 0.56, 0.05]];
// The strokes of a digit: top, right above, right below, foot, left below, left above, middle.
const w2Strokes = { 0: [1, 1, 1, 1, 1, 1, 0], 2: [1, 1, 0, 1, 1, 0, 1], 3: [1, 1, 1, 1, 0, 0, 1], 4: [0, 1, 1, 0, 0, 1, 1], 5: [1, 0, 1, 1, 0, 1, 1], 6: [1, 0, 1, 1, 1, 1, 1], 7: [1, 1, 1, 0, 0, 0, 0], 8: [1, 1, 1, 1, 1, 1, 1], 9: [1, 1, 1, 1, 0, 1, 1] };
const w2Digit = (u, v, n) => {
  const s = w2Strokes[n];
  return min(s[0] ? rect(u, v - 0.12, 0.1, 0.028) : 9, s[1] ? rect(u - 0.075, v - 0.06, 0.028, 0.08) : 9, s[2] ? rect(u - 0.075, v + 0.06, 0.028, 0.08) : 9, s[3] ? rect(u, v + 0.12, 0.1, 0.028) : 9,
    s[4] ? rect(u + 0.075, v + 0.06, 0.028, 0.08) : 9, s[5] ? rect(u + 0.075, v - 0.06, 0.028, 0.08) : 9, s[6] ? rect(u, v, 0.09, 0.024) : 9);
};
const w2Mecha = (h, number) => (x, y, z) => {
  const ax = abs(x), out = max(ax - h, abs(y) - 1.02, z - 1.4);
  if (out > 0.35) return out - 0.2;
  begin();
  // Frame: a dark foot, and a rail with leaning walls and a chamfer.
  const lean = 0.02 + 0.13 * clamp((z - 0.1) / 0.5), side = rect(x, y, h - lean, 1 - lean, 0.14), end = ax - h > abs(y) - 1, u = end ? y : x;
  add(smax(side, z - 0.66, 0.08) * 0.95, 0);
  add(max(rect(x, y, h, 1, 0.14), z - 0.09), 1);
  if (z < 0.62 && z > 0.09 && abs(side) < 0.08) {
    if (!end && y < 0) {
      // Front: number, a line of small print, warning stripes, two dents, and bare machinery at the right.
      const s = x - 0.35 * (z - 0.34), v = z - 0.34;
      if (x < -1.2) paint(min(w2Digit(s + 1.83, v, number[0]), w2Digit(s + 1.55, v, number[1])), 2);
      else if (x < -0.3) { paint(max(abs(z - 0.17) - 0.022, abs((x * 9) % 1 + 0.5) - 0.34, abs(x + 0.7) - 0.34), 2); paint(rect(x + 1.0, z - 0.46, 0.12, 0.022), 2); paint(rect(x + 1.12, z - 0.2, 0.09, 0.05), 26); }
      else if (x < 0.62) carve(max(min(poly(x, z, [-0.28, 0.14, -0.14, 0.36, 0.14, 0.36, 0.28, 0.14]), poly(x, z, [0.28, 0.36, 0.58, 0.36, 0.44, 0.2])), -side - 0.05), 0.02, 0);
      else if (x < 1.3) { const c = (x - 0.62 * (z - 0.14)) * 8.5; paint(max(abs(c - floor(c) - 0.5) - 0.27, abs(z - 0.28) - 0.14 + 0.32 * max(0, x - 1.04), 0.66 + 0.5 * (z - 0.14) - x), 2); }
      if (abs(x + 0.42 - 0.3 * abs(z - 0.36)) < 0.02) swell(-0.03);
    } else if (!end) { if (abs(ax - 0.7) < 0.02 || abs(z - 0.36) < 0.018) swell(-0.03); }
    else { carve(max(rect(y, z - 0.34, 0.62, 0.11, 0.03), -side - 0.05), 0.02, 3); if (abs(y) > 0.7 && abs(z - 0.34) < 0.018) swell(-0.03); }
  }
  if (x > 1.42 && z < 0.72) {
    add(max(rect(x - 1.8, y + 0.7, 0.36, 0.28, 0.03), 0.1 - z, z - 0.6), 3);
    if (material() === 3 && noise(x * 11, y * 11, z * 11, 4) > 0.62) paint(-1, 24);
    add(smax(rect(x - 2.16, y + 0.84, 0.15, 0.15, 0.06), abs(z - 0.4) - 0.36, 0.04), 23);
  }
  if (x > 0.8 && y < 0) add(tube(x, y, z, [0.94, -0.9, 0.6, 0.075, 1.08, -0.9, 0.74, 0.075, 2.02, -0.9, 0.76, 0.075, 2.18, -0.74, 0.78, 0.075, 2.2, -0.4, 0.86, 0.07]), 22);
  if (z < 0.5) return max(dist(), -z);
  // The glass: a dark box, cut open and lower towards us.
  const k = clamp((z - 0.55) / 0.6), Y = y - 0.03, box2 = rect(x, Y, 2.12 - 0.12 * k, 0.86 - 0.12 * k, 0.1), lid = 1.08 + 0.16 * y, floor1 = 0.8 + 0.1 * y;
  add(smax(box2, z - lid, 0.02) * 0.95, 4);
  if (box2 > -0.03 && material() === 4) { if (z > lid - 0.05) paint(-1, 5); else if (sin(u * 30 + z * 14) > 0.55 && z < lid - 0.12) paint(-1, 7); }
  carve(max(box2 + 0.045, floor1 - z), 0.02, 6);
  // Clasps and the bar between them, on the back edge.
  if (y > 0.3) {
    const c = x + (x < 0 ? 1.25 : -1.2);
    add(box(c, y - 0.9, z - 0.78, 0.46, 0.08, 0.13, 0.05), 20);
    add(smax(rect(c, y - 0.74, 0.25 - 0.1 * max(0, 0.66 - y), 0.25, 0.05), abs(z - 1.15 - 0.1 * (y - 0.74)) - 0.09, 0.04), 18);
    add(box(c, y - 0.96, z - 0.94, 0.25, 0.06, 0.28, 0.04), 18);
    paint(max(rect(c, y - 0.86, 0.09, 0.07), 1.0 - z), 19);
    add(box(x + 0.12, y - 0.9, z - 0.9, 0.46, 0.05, 0.05, 0.04), 21);
  }
  if (z < 0.7 || box2 > 0.25) return dist();
  // Floor: a slope of chevrons, a dark disc in the right loop, knobs along the right end.
  if (z < floor1 + 0.05) {
    const c = (x + 0.9 * abs(y + 0.46)) * 8;
    paint(max(rect(x + 0.1, y + 0.46, 0.9, 0.15), abs(c - floor(c) - 0.5) - 0.26), 7);
    paint(max(rect(x - 0.6, y - 0.6, 0.28, 0.12), abs((x + y) * 9 - floor((x + y) * 9) - 0.5) - 0.26), 7);
    paint(disc(x - 1.14, y - 0.02, 0.4, 0.3), 17);
  }
  add(box(x - 1.93, abs(abs(y - 0.02) - 0.13) - 0.065, z - 0.98, 0.035, 0.04, 0.05, 0.02), 24);
  let d = 9, mid = 9;
  for (const [a, b, c, e, r] of w2Bits) {
    const l = limb(x, y, z, a, b, 0.93, c, e, 0.93, r);
    if (l < d) { d = l; mid = hypot(x - (a + c) / 2, y - (b + e) / 2); }
  }
  add(d, mid < 0.032 ? 10 : 25);
  // Core: a circuit in a six-sided plate, with claws round it.
  if (x < -0.6) {
    const p = x + 1.35, q = y - 0.06, r = hypot(p, q), a = atan2(q, p), i = round(a / 0.42) * 0.42;
    add(max(max(abs(p) * 0.866 + abs(q) * 0.5, abs(q)) - 0.25, abs(z - 0.98) - 0.09), 14);
    if (z > 1.05 && r < 0.24) { const e = p * 0.8 + q * 0.6, f = q * 0.8 - p * 0.6; paint(min(abs(e - 0.02) - 0.02, max(abs(abs(f) - 0.1) - 0.02, e - 0.1), max(abs(e + 0.12) - 0.02, f)), 15); }
    if (i < 0.5) add(limb(r * cos(a - i), r * sin(a - i), z, 0.29, 0, 0.98, 0.37, 0.02, 1.02, 0.045, 0.04), 16);
    for (const v of w2Blade) add(smax(poly(x, y, v), abs(z - 1.1) - 0.05, 0.03), 13);
  }
  // The body in segments: a stripe along the outside of every bend, and black joints.
  const zc = 0.99 + 0.1 * y;
  let s = w2Path(x, y, w2Long), run = w2Run, off = w2Off;
  d = hypot(max(s + 0.125, 0), z - zc) - 0.125;
  add(d, 8);
  if (material() === 8 && d < 0.03) {
    const c = run / 0.215, f = abs(c - floor(c) - 0.5), way = 0.06 * (x < -0.7 ? -1 : x < 0.44 ? 1 : -1);
    if (abs(off - way) < 0.038) { paint(-1, f > 0.43 ? 10 : 9); swell(0.012); } else if (f > 0.36 && z > zc) { swell(-0.02); paint(-1, 10); }
  }
  if (x > -0.1 && x < 1.2) {
    s = w2Path(x, y, w2Neck); run = w2Run; off = w2Off;
    d = hypot(max(s + 0.08, 0), z - zc - 0.13) - 0.08;
    add(d, 8);
    if (material() === 8 && d < 0.02 && z > zc + 0.12) { const c = run / 0.14, f = abs(c - floor(c) - 0.5); if (abs(off) < 0.028) paint(-1, 9); else if (f > 0.34) paint(-1, 10); }
    // Head: a wedge with a blunt nose, horns swept back over the neck.
    const p = (x - 0.2) * 0.84, q = abs(y + 0.01) * 0.84, t = z - 1.17;
    add(smax(poly(p, q, [-0.17, 0, -0.17, 0.045, -0.04, 0.06, 0.02, 0.12, 0.14, 0.13, 0.2, 0.06, 0.2, 0]), abs(t) - 0.08 + 0.25 * q, 0.03), 11);
    paint(max(hypot(p - 0.03, q - 0.07) - 0.028, -t), 10);
    d = 9;
    for (const [a, b, c, e] of w2Horn) d = min(d, limb(x, y, z, a, b, 1.19, c, e, 1.25, 0.05, 0.02));
    add(d, 12);
  }
  return dist();
};
cast('1cdc721e', 'Dwarf Factory', 'The Primal Mecha: Mc. Long', 'body foot mark rig glass rim floor hatch hide stripe joint head horn blade core trace claw orb clasp buckle clamp bar pipe corner knob limb spot', {
  foot: 'body', hide: 'body', stripe: 'body', head: 'hide', horn: 'stripe', blade: 'stripe', trace: 'core', claw: 'stripe', orb: 'core', clasp: 'body', clamp: 'foot', bar: 'clasp', pipe: 'clamp', corner: 'pipe', limb: 'hide', spot: 'stripe',
}, (h) => w2Mecha(h, '98'), {
  step: 0.65, defaults: { mark: { c: '#f2f0f4', clear: 0.9 }, rig: '#2a282e', glass: '#2a272d', rim: '#8e8e94', floor: { c: '#1a181c', matte: true }, hatch: '#6a686e', joint: '#1c1b1f', buckle: '#4a4448', knob: '#a89878' },
  shapes: Object.fromEntries([[0, '73'], [2, '58'], [3, '25'], [4, '34'], [5, '50'], [6, '79'], [7, '66']].map(([k, n]) => [`w2No${n}`, { map: w2Mecha(2.3166, n), step: 0.65, of: (name, at) => at === k }])),
});

// --- PrimeCaps: Big Wurm -------------------------------------------------------------------------------------------------
// A block of clear resin covered all over in fat drops that end in a point, in staggered rows from end to end. The colors play in every
// drop: a warm glow on the side towards the left end, a cool sheen on the other, and a bright line where two of them meet.

// The rows round the block: where a drop stands (y, z), which way it points (y, z), its size, and how far the row is shifted.
const w2Drops = [[-0.66, 0.2, -1, 0.04, 1.0, 0.2], [-0.6, 0.66, -0.84, 0.54, 1.02, -0.22], [-0.28, 0.82, -0.14, 0.99, 1.16, 0.2], [0.36, 0.82, 0.14, 0.99, 1.16, -0.2], [0.68, 0.66, 0.84, 0.54, 1.02, 0.22], [0.7, 0.2, 1, 0.04, 1.0, -0.2]];
// Those on the ends (y, z), pointing outwards and (last) up.
const w2Ends = [[-0.38, 0.68, 0.62, 1], [0.12, 0.74, 0.62, 1], [0.56, 0.64, 0.5, 0.9], [-0.6, 0.22, 0.05, 0.95], [-0.18, 0.25, 0.08, 0.98], [0.25, 0.25, 0.08, 0.98], [0.66, 0.22, 0.05, 0.95]];
const w2Fat = (r, a) => smin(egg(r, a, 0, 0.345, 0.25, 0.345), limb(r, a, 0, 0, 0.06, 0, 0, 0.42, 0, 0.21, 0.014), 0.16);

cast('b9d77b9c', 'PrimeCaps', 'Big Wurm', 'body glow fire sheen seam tip', { glow: 'body', fire: 'glow', sheen: 'body', seam: 'body', tip: 'seam' }, (h) => {
  const gap = (2 * (h - 0.42)) / 6;
  return (x, y, z) => {
    const g = box(x, y - 0.02, z - 0.3, h - 0.3, 0.72, 0.54, 0.18);
    if (g > 0.8) return g - 0.55;
    begin();
    let one = 9, two = 9, p = 0, a = 0;
    const drop = (u, r2, n, k) => {
      if (r2 + n * n > (two + 0.52) * (two + 0.52)) return;
      const d = w2Fat(sqrt(r2) / k, n / k) * k;
      if (d < one) { two = one; one = d; p = u / k; a = n / k; } else if (d < two) two = d;
    };
    for (const [b, c, i, j, k, s] of w2Drops) {
      const Y = y - b, Z = z - c;
      if (Y * Y + Z * Z > 1) continue;
      const n = Y * i + Z * j, v = Y * j - Z * i, t = x / gap - s + 2.5, o = round(t);
      for (let e = max(0, o - 1); e <= min(5, o + 1); e++) {
        const u = (t - e) * gap;
        drop(u, u * u + v * v, n, k);
      }
    }
    if (abs(x) > h - 1.1) for (const [b, c, up, k] of w2Ends) {
      const l = 1 / hypot(1, up), X = abs(x) - h + 0.42, Y = y - b, Z = z - c, n = (X + Z * up) * l, v = (X * up - Z) * l;
      drop(sign(x) * v, v * v + Y * Y, n, k);
    }
    add(g, 4);
    add(one, 0);
    melt(two, 0.05, 0);
    if (g > 0.02) {
      if (two - one < 0.03) paint(-1, 4);
      else if (a > 0.36) paint(-1, 5);
      else if (a < 0.33) {
        // No two drops catch the light alike.
        p += 0.22 * (noise(x * 5, y * 5, z * 5, 8) - 0.5) + 0.34 * (noise(x * 1.3, y * 1.6, 2, 9) - 0.42);
        paint(-1, p < -0.17 ? 2 : p < -0.04 ? 1 : p > 0.12 ? 3 : 0);
      }
    }
    return max(dist(), -z);
  };
}, { step: 0.75 });
