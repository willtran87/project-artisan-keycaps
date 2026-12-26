// Sculpts modelled by eye from archive photos, like those in models14.js: the last of the archive, many of them
// mixed bags with a shape for each cap. This set is in models80.js to models89.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, posts, strands, tri, bones } from '../parts.js';
import { onKey, face, across, along, traced } from '../art/faces.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { lend } from '../borrow.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Things several of these caps are built from --------------------------------------------
// Lists of small forms in the frame of a scene: p to the right, q up, r out towards the viewer.

/** Eggs: [material, middle, half-axes, …]. */
const h41Eggs = (p, q, r, l) => {
  for (let i = 0; i < l.length; i += 7) {
    const a = p - l[i + 1], b = q - l[i + 2], c = r - l[i + 3];
    if (hypot(a, b, c) - max(l[i + 4], l[i + 5], l[i + 6]) < dist()) add(egg(a, b, c, l[i + 4], l[i + 5], l[i + 6]), l[i]);
  }
};
/** Rods: [material, from, to, radius there and here, …]. */
const h41Rods = (p, q, r, l) => { for (let i = 0; i < l.length; i += 9) add(limb(p, q, r, l[i + 1], l[i + 2], l[i + 3], l[i + 4], l[i + 5], l[i + 6], l[i + 7], l[i + 8]), l[i]); };
/** Wrapped parcels: [paper, ribbon, middle, half-size, turn, …]. */
const h41Gifts = (p, q, r, l) => {
  for (let i = 0; i < l.length; i += 7) {
    const h = l[i + 5], c = cos(l[i + 6]), s = sin(l[i + 6]), a = p - l[i + 2], b = q - l[i + 3], e = r - l[i + 4];
    if (hypot(a, b, e) - h * 2 > dist()) continue;
    const u = a * c + e * s, w = e * c - a * s, d = box(u, b, w, h, h, h, 0.03);
    add(d, l[i]);
    add(max(d - 0.02, min(abs(u), abs(w)) - h * 0.24), l[i + 1]);
    add(egg(abs(u) - h * 0.38, b - h * 1.12, w - h * 0.2, h * 0.42, h * 0.24, h * 0.26), l[i + 1]);
  }
};
/** A fir with its foot at (0, 0, 0), h tall and w wide at the hem, in tiers. */
const h41Fir = (p, q, r, h, w, m) => {
  const e = hypot(p, r), t = q / h * 3, f = t - floor(t);
  add(max((e - w * (1 - q / h) - w * 0.2 * (0.6 - f)) * 0.75, -q, q - h), m);
};

// --- Dwarf Factory: ArtiSanta Factory: Aurora ------------------------------------------------
// A snow globe on a fireplace: a stone slab over brickwork with stockings and fire irons in front of the hearth and a
// garland of coloured lamps all round. In the globe, cut open towards you, stands one Christmas figure among presents.

const H41_LAMP = [7, 5, 24, 8];
const h41Hearth = (x, y, z) => {
  const k = 1 / (0.99 - 0.14 * clamp(z / 0.8)), X = x * k, Y = y * k, ax = abs(X), ay = abs(Y), q = max(ax, ay), cut = (ax + ay) * 0.707;
  if (z > 1.0) { add(hypot(max(q - 1.05, 0), z - 0.84), 0); return; }
  add(hypot(hypot(x, y) - 0.64, z - 0.8) - 0.07, 1);
  add(smax(max(q - 1.0, cut - 1.19), abs(z - 0.72) - 0.065, 0.03), 0);
  add(max(q - 0.98, cut - 1.16, z - 0.7, 0.76 - min(ax, ay)), 0);
  const s = ay > ax ? X : Y;
  if (z < 0.72) {
    add(max(q - 0.94, cut - 1.17, z - 0.7), 2);
    if (material() === 2 && dist() < 0.05) {
      const row = floor((z - 0.1) / 0.19), a = z - 0.1 - 0.19 * (row + 0.5), b = every(s + (row & 1 ? 0.2 : 0), 7, 0.4);
      if (h41Hash(row, round((s + (row & 1 ? 0.2 : 0)) / 0.4)) > 0.55) paint(-1, 25);
      sink(-rect(a, b, 0.078, 0.18, 0.02), 0.035, 3, 0.02);
    }
    if (Y > -0.8 || ax > 0.8) add(max(q - 1.0, cut - 1.19, z - 0.1), 0);
    if (Y < -0.5) {
      carve(max(smax(ax - 0.74, z - 0.6, 0.2), -0.66 - Y), 0.02, 3);
      add(limb(every(X, 5, 0.27), Y + 0.8, z, 0, 0, 0.04, 0, 0, 0.5, 0.035), 21);
      for (const [p, m] of H41_SOCKS) {
        const u = X - p, w = Y + 0.97;
        if (hypot(u, z - 0.35) > 0.6) continue;
        add(limb(u, w, z, 0, 0, 0.54, 0, 0, 0.27, 0.13, 0.12), m);
        add(limb(u, w, z, 0, 0, 0.24, 0.17, -0.04, 0.16, 0.125, 0.11), m);
        add(limb(u, w, z, -0.06, 0, 0.57, 0.06, 0, 0.57, 0.12), 6);
        paint(limb(u, w, z, 0.2, -0.04, 0.14, 0.3, -0.05, 0.1, 0.12), 6);
        paint(ball(u + 0.12, w, z - 0.17, 0.1), 6);
      }
    }
  }
  if (z > 0.38 && q > 0.8) {
    const f = every(s, 2, 0.92), g = 0.74 - 0.13 * (1 - (f / 0.46) ** 2);
    add(hypot(max(q - 1.02, cut - 1.22), z - g) * 0.9 - 0.045, 4);
    const j = clamp(round(s / 0.46 - 0.5) + 0.5, -1.5, 1.5), i = (j + 1.5 + (ay > ax ? (Y < 0 ? 0 : 2) : X > 0 ? 1 : 3)) % 4;
    add(hypot(s - j * 0.46, max(q - 1.06, cut - 1.26), z - 0.6 + 0.06 * (i & 1)) - 0.095, H41_LAMP[i]);
  }
};
const H41_SOCKS = [[-0.36, 4], [0.22, 5]];
const h41Hash = (a, b) => { const v = sin(a * 12.9 + b * 78.2) * 43758.5; return v - floor(v); };

const H41_TURN = 0.6, h41c = cos(H41_TURN), h41s = sin(H41_TURN), h41C = cos(0.5), h41S = sin(0.5);
/** The globe round a scene(p, q, r): snow and firs all the way round the back, a scene in the open front. */
const h41Globe = (scene, k = 1.04) => (x, y, z) => {
  const Z = z - 1.34, R = hypot(x, y, Z);
  begin();
  if (R < 1.0) {
    const p = x * h41c + y * h41s, h = x * h41s - y * h41c, q = Z * h41C - h * h41S, r = h * h41C + Z * h41S;
    scene(p / k, (q - 0.07) / k, r / k);
    // Snow, banked up a little towards the glass.
    add((Z + 0.42 - 0.1 * R * R - 0.03 * sin(x * 7 + 1) * sin(y * 6)) / k, 11);
    const d = dist() * k, m = material();
    begin();
    add(max(d, R - 0.8), m);
    const o = x * h41s * 0.9 - y * h41c * 0.9 + Z * 0.435, shine = smooth(0.5, 0.36, abs(atan2(q, -p) - 0.72));
    add(max(abs(R - 0.805) - 0.02, o - 0.3), 9);
    add(max(abs(R - 0.81) - 0.02, o - 0.3 - 0.14 * shine, 0.04 - shine), 10);
    if (material() === 10) paint(o - 0.26, 9);
    if (material() === 9 && R > 0.8 && dist() < 0.03) {
      // From behind: the drift against the glass, and firs with lamps on them.
      const a = atan2(y, x) / 0.6283, i = round(a), f = (a - i) * 0.5, H = 0.5 + 0.24 * h41Hash(i, 3), v = Z + 0.26;
      const t = v / H * 4, w = 0.23 * (1 - v / H) + 0.06 * (0.6 - t + floor(t));
      paint(max(abs(f) - w, -v, v - H), 12);
      if (material() === 12) paint(hypot(every(f + 0.05 * sin(floor(v / 0.13) * 2), 4, 0.13), v - 0.13 * (floor(v / 0.13) + 0.5)) - 0.034, i & 1 ? 5 : 7);
      paint(Z + 0.14 - 0.06 * sin(a * 3.1), 11);
      { const c = round(a / 0.42), l = round(Z / 0.17), g = h41Hash((c + 24) % 24, l); if (Z > 0) paint(hypot((a - 0.42 * c) * 0.5 - 0.1 * (g - 0.5), Z - 0.17 * l - 0.08 * (g - 0.5)) - 0.026, 11); }
    }
  } else add(R - 0.83, 9);
  h41Hearth(x, y, z);
  return max(dist(), -z);
};

// Santa with a sack behind him, a little fir and presents at his feet.
const h41Noel = (p, q, r) => {
  h41Eggs(p, q, r, [
    21, 0.34, 0.12, -0.36, 0.36, 0.42, 0.34, 21, -0.42, 0.3, -0.42, 0.26, 0.3, 0.22,
    13, -0.08, -0.18, 0.08, 0.42, 0.36, 0.38, 6, -0.08, 0.14, 0.3, 0.28, 0.27, 0.24, 14, 0.02, 0.29, 0.34, 0.22, 0.16, 0.2,
    13, 0.13, 0.42, 0.2, 0.27, 0.2, 0.26, 6, -0.07, 0.2, 0.52, 0.12, 0.055, 0.07, 6, 0.13, 0.22, 0.52, 0.12, 0.055, 0.07, 15, 0.03, 0.27, 0.56, 0.055, 0.05, 0.05,
    16, -0.38, 0.32, 0.3, 0.13, 0.15, 0.13, 16, 0.4, 0.12, 0.42, 0.11, 0.13, 0.11, 16, -0.3, -0.52, 0.3, 0.17, 0.11, 0.16,
    6, -0.08, -0.48, 0.1, 0.42, 0.09, 0.38,
  ]);
  h41Rods(p, q, r, [
    13, -0.34, -0.06, 0.2, -0.38, 0.16, 0.26, 0.14, 0.11, 6, -0.42, 0.18, 0.27, -0.34, 0.18, 0.28, 0.1, 0.1,
    13, 0.26, -0.04, 0.2, 0.4, -0.02, 0.36, 0.14, 0.12, 6, -0.18, 0.42, 0.42, 0.12, 0.38, 0.48, 0.065, 0.065, 6, 0.12, 0.38, 0.48, 0.38, 0.26, 0.34, 0.065, 0.06,
  ]);
  if (dist() < 0.04) {
    if (material() === 13 && q < 0) { paint(abs(p + 0.2 + 0.2 * q) - 0.06, 6); paint(abs(q + 0.36 - 0.1 * p * p) - 0.055, 16); paint(max(abs(p + 0.2) - 0.08, abs(q + 0.36) - 0.08), 7); }
    if (material() === 14) paint(line(abs(p - 0.02), q, 0.05, 0.35, 0.12, 0.33, 0.022), 16);
  }
  h41Gifts(p, q, r, [18, 5, 0.52, -0.32, 0.26, 0.17, 0.5, 23, 7, 0.22, -0.5, 0.42, 0.15, 0.4, 17, 18, -0.6, -0.26, 0.08, 0.15, -0.3]);
  h41Fir(p + 0.13, q + 0.62, r - 0.43, 0.42, 0.18, 12);
  if (material() === 12 && dist() < 0.03) paint(hypot(every(p + 0.13 + 0.06 * sin(floor(q / 0.1) * 2), 3, 0.12), q - 0.1 * (floor(q / 0.1) + 0.5)) - 0.028, floor(q * 10) & 1 ? 5 : 7);
  h41Eggs(p, q, r, [7, -0.13, -0.19, 0.43, 0.07, 0.07, 0.06]);
};

// An elf in a green hood wound with lamps, sitting in a striped sack with a teddy and baubles.
const h41Elf = (p, q, r) => {
  h41Eggs(p, q, r, [
    19, -0.62, -0.1, -0.1, 0.18, 0.2, 0.2, 5, -0.46, -0.34, 0.2, 0.2, 0.16, 0.2, 5, 0.5, 0.34, -0.36, 0.2, 0.2, 0.2,
    13, 0.02, -0.26, 0.12, 0.34, 0.27, 0.32, 13, 0.05, 0.27, 0.12, 0.36, 0.34, 0.31, 14, 0.03, 0.18, 0.28, 0.3, 0.24, 0.2,
    15, 0.05, 0.13, 0.48, 0.08, 0.05, 0.06, 19, -0.14, 0.08, 0.41, 0.065, 0.055, 0.04, 19, 0.21, 0.07, 0.4, 0.065, 0.055, 0.04,
    17, 0.0, -0.5, 0.14, 0.42, 0.16, 0.42, 14, -0.43, 0.3, 0.28, 0.1, 0.12, 0.09,
    21, 0.44, -0.42, 0.34, 0.15, 0.15, 0.14, 21, 0.43, -0.17, 0.4, 0.15, 0.135, 0.13, 21, 0.32, -0.06, 0.38, 0.055, 0.055, 0.04, 21, 0.54, -0.07, 0.36, 0.055, 0.055, 0.04, 6, 0.41, -0.21, 0.52, 0.065, 0.05, 0.04, 6, 0.46, -0.44, 0.46, 0.08, 0.08, 0.05,
    23, -0.14, -0.5, 0.5, 0.12, 0.1, 0.09, 5, 0.1, -0.51, 0.52, 0.11, 0.09, 0.08, 24, 0.33, -0.56, 0.42, 0.1, 0.07, 0.08, 6, 0.36, 0.44, 0.0, 0.1, 0.1, 0.1,
  ]);
  h41Rods(p, q, r, [
    13, 0.08, 0.42, 0.14, 0.32, 0.5, 0.06, 0.2, 0.1, 13, -0.2, -0.12, 0.22, -0.4, 0.2, 0.26, 0.12, 0.1, 13, 0.22, -0.14, 0.22, 0.4, 0.02, 0.2, 0.12, 0.09,
    14, -0.2, 0.26, 0.22, -0.4, 0.44, 0.1, 0.09, 0.02, 14, 0.3, 0.2, 0.22, 0.5, 0.28, 0.1, 0.09, 0.02,
    5, -0.24, 0.42, 0.24, 0.3, 0.3, 0.3, 0.035, 0.035, 5, -0.14, 0.56, 0.16, 0.36, 0.44, 0.18, 0.035, 0.035,
  ]);
  const a = atan2(p - 0.02, r - 0.12), R = hypot(p - 0.02, r - 0.12);
  add(max(R - 0.36 - 0.03 * cos(a * 9), abs(q + 0.08 + 0.05 * cos(a * 9)) - 0.045) * 0.7, 5);
  const e = clamp(round(a / 0.7), -2, 2) * 0.7;
  add(ball(p - 0.02 - 0.37 * sin(e), q + 0.12, r - 0.12 - 0.37 * cos(e), 0.055), 8);
  if (dist() < 0.04) {
    if (material() === 14) { paint(disc(abs(p - 0.04) - 0.11, q - 0.23, 0.04, 0.055), 16); paint(max(abs(hypot(p - 0.04, q - 0.14) - 0.12) - 0.018, q - 0.05, abs(p - 0.04) - 0.08), 15); }
    if (material() === 13 && q < 0) { paint(abs(q + 0.32) - 0.05, 16); paint(max(abs(p - 0.02) - 0.08, abs(q + 0.32) - 0.075), 7); }
    if (material() === 17 && sin(p * 17 + q * 13) > 0) paint(-1, 6);
  }
  h41Eggs(p, q, r, [7, 0.0, 0.43, 0.38, 0.045, 0.045, 0.04, 23, 0.14, 0.36, 0.42, 0.045, 0.045, 0.04, 6, -0.12, 0.39, 0.36, 0.045, 0.045, 0.04, 6, 0.1, 0.55, 0.3, 0.05, 0.05, 0.04, 24, 0.0, 0.62, 0.18, 0.05, 0.05, 0.04]);
  h41Gifts(p, q, r, [5, 6, 0.62, -0.02, 0.06, 0.13, 0.4, 18, 5, -0.52, 0.22, -0.2, 0.15, 0.3]);
};

// A reindeer in a red hat, hugging a present.
const h41Rudolph = (p, q, r) => {
  h41Eggs(p, q, r, [
    21, -0.02, -0.3, 0.08, 0.34, 0.32, 0.3, 13, -0.03, 0.18, 0.24, 0.25, 0.3, 0.24, 17, -0.03, 0.0, 0.33, 0.28, 0.2, 0.24, 15, -0.01, 0.1, 0.56, 0.12, 0.115, 0.1,
    13, -0.32, 0.26, 0.16, 0.13, 0.11, 0.06, 13, 0.27, 0.24, 0.16, 0.12, 0.09, 0.06, 6, -0.34, 0.25, 0.21, 0.08, 0.065, 0.03,
    5, 0.02, 0.5, 0.2, 0.22, 0.15, 0.2, 6, 0.24, 0.47, 0.16, 0.08, 0.08, 0.08, 6, -0.02, -0.19, 0.42, 0.13, 0.05, 0.05,
    19, -0.42, -0.42, 0.38, 0.16, 0.17, 0.14, 19, 0.36, -0.44, 0.4, 0.14, 0.16, 0.14, 5, 0.5, -0.62, 0.3, 0.12, 0.05, 0.08,
  ]);
  h41Rods(p, q, r, [
    6, -0.17, 0.42, 0.28, 0.2, 0.4, 0.3, 0.06, 0.06, 21, -0.24, -0.22, 0.24, -0.38, -0.36, 0.36, 0.12, 0.12, 21, 0.22, -0.22, 0.24, 0.34, -0.36, 0.36, 0.12, 0.12,
    16, -0.16, 0.4, 0.14, -0.46, 0.5, 0.06, 0.055, 0.045, 16, -0.32, 0.46, 0.1, -0.36, 0.6, 0.04, 0.045, 0.035, 16, -0.44, 0.48, 0.08, -0.52, 0.38, 0.1, 0.045, 0.035,
    16, 0.16, 0.4, 0.14, 0.44, 0.46, 0.06, 0.055, 0.045, 16, 0.32, 0.44, 0.1, 0.38, 0.58, 0.04, 0.045, 0.035, 16, 0.42, 0.44, 0.08, 0.5, 0.36, 0.1, 0.045, 0.035,
  ]);
  if (dist() < 0.04) {
    if (material() === 13 && r > 0.2) paint(disc(abs(p + 0.03) - 0.11, q - 0.255, 0.04, 0.055), 16);
    if (material() === 19) paint(max(min(abs(p + 0.42) , abs(q + 0.42), abs(p - 0.36), abs(q + 0.44)) - 0.02, abs(abs(p + 0.03) - 0.39) - 0.08, abs(q + 0.43) - 0.08), 6);
  }
  h41Gifts(p, q, r, [23, 5, -0.04, -0.54, 0.46, 0.155, 0.35, 12, 18, -0.56, 0.06, -0.02, 0.17, 0.4, 20, 6, -0.36, -0.08, -0.16, 0.16, 0.2, 18, 23, 0.5, -0.22, 0.14, 0.16, 0.5, 22, 6, 0.58, 0.16, -0.12, 0.18, 0.2, 23, 6, 0.4, 0.34, -0.36, 0.16, 0.6]);
};

// A gingerbread man edged in icing, with a knitted hat and a green scarf, between a fir and two lollipops.
const h41Lolly = (p, q, r, a, b, c, R) => {
  const u = p - a, v = q - b, w = r - c, e = hypot(u, v);
  add(smax(e - R, abs(w) - 0.05, 0.05), 6);
  if (material() === 6 && e < R + 0.05 && sin(atan2(v, u) + e / R * 11) > 0) paint(-1, 5);
};
const h41Gingy = (p, q, r) => {
  h41Fir(p + 0.44, q + 0.42, r - 0.02, 0.95, 0.36, 12);
  if (material() === 12 && dist() < 0.04) paint(abs(q - 0.1 - 0.5 * (p + 0.44) - 0.12 * sin((p + 0.44) * 12)) - 0.04, 7);
  h41Rods(p, q, r, [6, 0.55, -0.1, 0.14, 0.5, -0.6, 0.2, 0.025, 0.025, 6, 0.47, -0.4, 0.32, 0.44, -0.7, 0.36, 0.025, 0.025]);
  h41Lolly(p, q, r, 0.53, 0.14, 0.14, 0.23); h41Lolly(p, q, r, 0.5, -0.28, 0.32, 0.18);
  h41Eggs(p, q, r, [
    18, -0.24, 0.42, 0.06, 0.13, 0.15, 0.12, 5, -0.08, 0.58, 0.0, 0.11, 0.11, 0.1, 20, -0.5, -0.46, 0.34, 0.12, 0.12, 0.1, 6, 0.36, 0.6, 0.12, 0.1, 0.09, 0.09,
    5, -0.2, -0.66, 0.44, 0.16, 0.05, 0.07, 24, 0.1, -0.68, 0.48, 0.1, 0.05, 0.07, 5, 0.32, -0.64, 0.42, 0.1, 0.05, 0.07, 23, -0.02, -0.62, 0.56, 0.05, 0.04, 0.05,
  ]);
  const b = min(disc(p - 0.13, q - 0.26, 0.24, 0.21), line(p, q, 0.04, 0, 0.02, -0.28, 0.16), line(p, q, -0.06, -0.02, -0.29, 0.26, 0.09), line(p, q, 0.14, -0.04, 0.4, -0.2, 0.09), line(p, q, -0.04, -0.28, -0.16, -0.54, 0.1), line(p, q, 0.1, -0.28, 0.28, -0.52, 0.1));
  add(smax(b, abs(r - 0.32) - 0.09, 0.06), 21);
  if (material() === 21 && dist() < 0.04) {
    paint(-0.05 - b, 6);
    if (r > 0.34) { paint(disc(abs(p - 0.09) - 0.1, q - 0.27, 0.036, 0.045), 6); paint(disc(p - 0.08, q - 0.2, 0.05, 0.035), 5); paint(hypot(p - 0.03, abs(q + 0.18) - 0.07) - 0.04, 5); }
  }
  h41Eggs(p, q, r, [5, 0.2, 0.43, 0.26, 0.22, 0.16, 0.16]);
  h41Rods(p, q, r, [6, -0.02, 0.43, 0.36, 0.38, 0.3, 0.36, 0.075, 0.075, 12, -0.12, 0.06, 0.38, 0.24, 0.0, 0.38, 0.07, 0.07, 12, -0.12, 0.06, 0.42, -0.14, -0.14, 0.42, 0.065, 0.07]);
  h41Eggs(p, q, r, [23, 0.04, 0.42, 0.42, 0.04, 0.04, 0.04, 12, 0.13, 0.385, 0.43, 0.04, 0.04, 0.04, 18, 0.22, 0.35, 0.43, 0.04, 0.04, 0.04, 24, 0.31, 0.32, 0.42, 0.04, 0.04, 0.04]);
};

// A nutcracker in a tall black shako, holding his musket, with a toy train in front.
const h41Cracker = (p, q, r) => {
  h41Eggs(p, q, r, [
    16, 0.0, -0.4, 0.06, 0.44, 0.17, 0.32, 13, 0.02, -0.16, 0.14, 0.28, 0.24, 0.24, 7, -0.24, -0.02, 0.18, 0.12, 0.07, 0.12, 7, 0.28, -0.04, 0.18, 0.12, 0.07, 0.12,
    6, -0.17, 0.2, 0.18, 0.09, 0.13, 0.12, 6, 0.21, 0.18, 0.18, 0.09, 0.13, 0.12, 14, 0.02, 0.18, 0.22, 0.17, 0.17, 0.18, 14, 0.02, 0.19, 0.4, 0.045, 0.055, 0.05,
    13, -0.42, 0.0, -0.06, 0.2, 0.17, 0.2, 14, -0.3, -0.06, 0.38, 0.08, 0.08, 0.08,
  ]);
  const u = p - 0.0 - 0.06 * (q - 0.4), e = hypot(u, r - 0.16);
  add(smax(e - 0.2 - 0.1 * (q - 0.4), abs(q - 0.52) - 0.18, 0.03), 16);
  add(smax(hypot(u, r - 0.2) - 0.25, abs(q - 0.335) - 0.03, 0.02), 16);
  if (material() === 16 && q > 0.36 && dist() < 0.04) paint(min(abs(q - 0.4) - 0.022, hypot(u, q - 0.53) - 0.06), 7);
  h41Rods(p, q, r, [21, -0.34, -0.55, 0.46, -0.24, 0.52, 0.34, 0.05, 0.055, 13, -0.24, -0.06, 0.2, -0.34, -0.16, 0.34, 0.1, 0.09, 13, 0.27, -0.08, 0.2, 0.34, -0.3, 0.24, 0.1, 0.09, 16, -0.1, 0.13, 0.42, 0.14, 0.13, 0.42, 0.04, 0.04]);
  add(box(p - 0.02, q - 0.0, r - 0.34, 0.13, 0.1, 0.08, 0.03), 5);
  if (dist() < 0.04) {
    if (material() === 5 && r > 0.36 && abs(p - 0.02) < 0.16 && abs(q) < 0.12) paint(max(abs(q - 0.02) - 0.05, 0.014 - abs(every(p - 0.02, 4, 0.065)) + 0), 6);
    if (material() === 14 && q > 0.1) paint(disc(abs(p - 0.02) - 0.085, q - 0.24, 0.036, 0.04), 16);
    if (material() === 13 && q < 0 && p > -0.3) paint(min(abs(q + 0.24) - 0.035, max(abs(abs(p - 0.02) - 0.08) - 0.025, -q - 0.25)), 7);
  }
  // Engine and present in front, a fir and boxes behind.
  add(limb(p, q, r, 0.1, -0.45, 0.52, 0.36, -0.4, 0.44, 0.105, 0.105), 12);
  add(box(p - 0.1, q + 0.34, r - 0.5, 0.09, 0.12, 0.09, 0.02), 5);
  add(limb(p, q, r, 0.32, -0.36, 0.46, 0.32, -0.2, 0.48, 0.05, 0.07), 6);
  h41Eggs(p, q, r, [7, 0.13, -0.52, 0.56, 0.075, 0.075, 0.06, 7, 0.35, -0.5, 0.5, 0.075, 0.075, 0.06, 23, -0.2, -0.54, 0.48, 0.09, 0.06, 0.07, 5, -0.05, -0.55, 0.52, 0.08, 0.07, 0.07, 24, -0.36, -0.62, 0.42, 0.09, 0.06, 0.07, 8, -0.52, -0.5, 0.34, 0.09, 0.07, 0.08]);
  h41Gifts(p, q, r, [22, 6, 0.52, -0.24, 0.24, 0.15, 0.5, 5, 7, -0.62, -0.06, 0.0, 0.16, 0.3, 12, 5, -0.46, 0.26, -0.28, 0.17, 0.4, 23, 6, 0.32, 0.18, -0.34, 0.2, 0.3]);
  h41Fir(p - 0.6, q + 0.12, r + 0.12, 0.6, 0.24, 12);
  if (material() === 12 && dist() < 0.03 && q > -0.1) paint(hypot(every(p - 0.6 + 0.08 * sin(floor(q / 0.14) * 2), 4, 0.16), q - 0.14 * (floor(q / 0.14) + 0.5)) - 0.035, 5);
};

// A gingerbread house under thick icing, with a wreath in the gable and candy-cane posts at the door.
const h41House = (p, q, r) => {
  // The house stands a quarter turned: a across the gable, b out of it.
  const k = p + 0.02, a = k * 0.86 + (r - 0.0) * 0.51, b = r * 0.86 - k * 0.51, A = abs(a), roof = (q - 0.5) * 0.72 + A * 0.69;
  add(max(A - 0.34, abs(b) - 0.34, roof + 0.05, -q - 0.62), 21);
  if (material() === 21 && dist() < 0.04) {
    if (b > 0.3) { paint(max(A - 0.13, q + 0.18), 3); paint(max(abs(A - 0.14) - 0.025, q + 0.16), 6); paint(abs(a) - 0.012, 3); }
    else if (abs(every(q, 9, 0.14)) < 0.02) paint(-1, 3);
  }
  add(max(abs(roof) - 0.06, abs(b) - 0.4, q - 0.52, -q - 0.12), 5);
  if (material() === 5 && b < 0.36 && dist() < 0.04) { const v = (q - 0.5) * -1.4, n = round(v / 0.2); paint(abs(v - 0.2 * n - 0.05 * abs(sin(b * 14 + n * 1.6))) - 0.034, 6); }
  // Icing along the gable, the eaves and the ridge.
  const t = clamp(round(A / 0.115), 0, 4) * 0.115;
  if (b > 0) add(egg(A - t, q - 0.52 + t * 0.96, b - 0.4, 0.085, 0.085, 0.09), 6);
  add(egg(A - 0.46, q - 0.04, every(b, 6, 0.14), 0.07, 0.08, 0.08), 6);
  add(limb(a, q, b, 0, 0.54, -0.36, 0, 0.54, 0.3, 0.075, 0.075), 6);
  h41Eggs(a, q, b, [6, 0.12, 0.5, -0.18, 0.17, 0.12, 0.17]);
  add(ring(a, q - 0.1, b - 0.41, 0.1, 0.055), 22);
  if (material() === 22 && dist() < 0.03 && sin(atan2(q - 0.1, a) * 5) > 0.75) paint(-1, 5);
  add(limb(A, q, b, 0.23, -0.6, 0.44, 0.23, -0.06, 0.44, 0.05, 0.05), 6);
  if (material() === 6 && dist() < 0.03 && q < -0.08 && A < 0.3 && A > 0.17 && b > 0.36) paint(sin(q * 36 + a * 26), 5);
  h41Fir(p - 0.22, q + 0.6, r - 0.44, 0.52, 0.2, 12);
  if (material() === 12 && dist() < 0.03) paint(abs(q + 0.4 - 0.05 * sin((p - 0.22) * 22) - (p - 0.22) * 0.6) - 0.028, 7);
  h41Fir(p + 0.6, q + 0.5, r - 0.22, 0.52, 0.17, 12);
  h41Eggs(p, q, r, [7, 0.22, -0.06, 0.44, 0.085, 0.085, 0.06, 11, 0.56, -0.34, 0.26, 0.18, 0.18, 0.2, 24, 0.0, -0.58, 0.5, 0.07, 0.05, 0.06, 23, -0.5, -0.56, 0.42, 0.08, 0.07, 0.08]);
  add(box(p + 0.22, q + 0.53, r - 0.5, 0.19, 0.065, 0.04, 0.02), 21);
  if (material() === 21 && r > 0.5) paint(max(abs(q + 0.53 - 0.02 * sin(p * 50)) - 0.018, abs(p + 0.22) - 0.13), 6);
};

model('797e5ac4', 'Dwarf Factory', 'ArtiSanta Factory: Aurora', 'body foot brick dark garland red white gold bronze glass shine snow fir coat skin nose ink boxa boxb boxc ribbon wood lime blue orange brickb', { nose: 'red' }, h41Globe(h41Noel), {
  step: 0.6, shapes: {
    elf: { map: h41Globe(h41Elf, 1.08), of: (name, at) => at === 1 }, deer: { map: h41Globe(h41Rudolph), of: (name, at) => at === 2 }, gingy: { map: h41Globe(h41Gingy), of: (name, at) => at === 3 },
    guard: { map: h41Globe(h41Cracker), of: (name, at) => at === 4 }, house: { map: h41Globe(h41House), of: (name, at) => at === 5 },
  }, defaults: {
    foot: '#5a3026', brick: '#e04440', brickb: '#6e2a2e', dark: '#2a2224', garland: '#1a6846', red: '#e03834', white: '#f0ece4', gold: '#ecb41c', bronze: '#b4784c', glass: '#a8a09c', shine: '#f4f4f4',
    snow: '#e8ece6', fir: '#2c8a50', skin: '#f0c4a4', nose: '#d83028', ink: '#2a2628', wood: '#7c5038', lime: '#5cb84c', blue: '#2c78b4', orange: '#ee6428',
  },
});

// --- Dwarf Factory: ArtiSanta Factory: Jingle Jiggle -----------------------------------------
// A small box with a coil spring in its open top, and a Christmas figure bobbing on the spring: Santa on a reindeer.

/** Three turns of steel wire from z0 up to z1. */
const h41Spring = (x, y, z, z0, z1) => {
  const e = hypot(x, y), a = atan2(y, x) / (2 * PI), w = (z1 - z0) / 2.6, k = round((z - z0) / w - a);
  add(max(hypot(e - 0.27, z - z0 - w * (k + a)) * 0.85 - 0.03, z0 - z - 0.02, z - z1), 4);
};
/** The open top: a square pit with a red plug at the bottom of it. */
const h41Pit = (x, y, z, h, w) => { carve(max(max(abs(x), abs(y)) - w, h - 0.14 - z), 0.03, 3); add(smax(hypot(x, y) - 0.2, z - h + 0.02, 0.06), 5); };
/** The box is worked out 1 wide and 0.64 high; this brings what has been built to its true size, narrower and taller. */
const h41Trim = () => { const d = dist(), m = material(); begin(); add(d * 0.88, m); };
const H41_BULB = [6, 11, 10, 6, 9];

// Chimney under thick snow, with a string of lamps. A long round reindeer rocks on it and Santa rides it with his sack.
const h41Chimney = (x, y, z) => {
  const ax = abs(x), ay = abs(y), q = max(ax, ay), s = ay > ax ? x : y;
  {
    add(smax(box(x, y, z - 0.2, 0.84 - 0.05 * z, 0.84 - 0.05 * z, 0.3, 0.08), -z, 0.02), 0);
    if (dist() < 0.05) { const n = floor((z - 0.02) / 0.13), a = z - 0.02 - 0.13 * (n + 0.5), b = every(s + (n & 1 ? 0.15 : 0), 9, 0.3); sink(-rect(a, b, 0.05, 0.135, 0.02), 0.025, 1, 0.02); }
    const hem = 0.43 - 0.06 * sin(s * 5 + (ay > ax ? 1 : 2.6)) - 0.04 * sin(s * 11) - 0.12 * smooth(0.62, 0.82, min(ax, ay)) * (x > 0 && y < 0 ? 1 : 0.2);
    add(smax(box(x, y, z - 0.43, 0.86, 0.86, 0.21, 0.1), hem - z, 0.05), 2);
    h41Pit(x, y, z, 0.64, 0.46);
    const g = 0.3 - 0.05 * cos(s * 7.4);
    add(hypot(q - 0.84, z - g) - 0.018, 17);
    const i = round(s / 0.34), k = ((i + (ay > ax ? 7 : 5)) % 5 + 5) % 5;
    if (abs(i) < 3) add(ball(s - i * 0.34, q - 0.87, z - 0.21 - 0.05 * (i & 1), 0.075), H41_BULB[k]);
  }
};
const h41Sleigh = (x, y, z) => {
  begin();
  if (z < 0.95) { h41Chimney(x / 0.89, y / 0.89, z / 1.11); h41Trim(); }
  if (z > 0.4) h41Spring(x, y, z, 0.6, 0.92);
  if (z > 0.6) {
    const p = x - y * 0.1, h = -y - x * 0.1, c = z - 1.15, a = abs(p);
    add(tube(p, h, c, H41_BUCK), 12);
    if (h > 0) {
      add(egg(p, h - 0.62, c + 0.06, 0.31, 0.3, 0.24), 13);
      add(egg(p, h - 0.84, c - 0.06, 0.17, 0.12, 0.11), 16);
      add(egg(a - 0.28, h - 0.62, c + 0.05, 0.1, 0.1, 0.1), 22);
      add(egg(a - 0.2, h - 0.66, c - 0.2, 0.05, 0.05, 0.065), 17);
      add(egg(p, h - 0.89, c + 0.14, 0.03, 0.05, 0.05), 17);
      add(egg(a - 0.33, h - 0.32, c - 0.2, 0.1, 0.05, 0.07), 12);
    }
    add(ball(a - 0.27, abs(h - 0.05) - 0.24, c + 0.27, 0.085), 17);
  }
  if (z > 1.1) {
    const p = x * 0.92 + y * 0.39, h = x * 0.39 - y * 0.92;
    z -= 0.04;
    h41Eggs(p, h, z, [
      14, 0, -0.06, 1.42, 0.3, 0.28, 0.28, 20, 0, 0.14, 1.6, 0.3, 0.2, 0.21, 15, 0.01, 0.16, 1.77, 0.2, 0.18, 0.14, 16, 0, 0.36, 1.765, 0.09, 0.08, 0.08,
      20, -0.1, 0.33, 1.68, 0.12, 0.07, 0.055, 20, 0.1, 0.33, 1.68, 0.12, 0.07, 0.055, 18, 0.02, -0.02, 1.93, 0.24, 0.24, 0.19,
      21, -0.44, 0.12, 1.66, 0.1, 0.1, 0.11, 21, 0.3, 0.42, 1.37, 0.1, 0.1, 0.11, 23, 0.28, -0.3, 1.58, 0.24, 0.22, 0.26,
    ]);
    h41Rods(p, h, z, [
      14, -0.24, 0.02, 1.48, -0.38, 0.1, 1.54, 0.12, 0.1, 19, -0.4, 0.11, 1.56, -0.42, 0.115, 1.59, 0.11, 0.11, 14, 0.25, 0.06, 1.48, 0.34, 0.26, 1.42, 0.12, 0.12, 19, 0.33, 0.29, 1.4, 0.32, 0.33, 1.39, 0.115, 0.115,
      18, 0.08, -0.12, 1.96, 0.32, -0.12, 1.72, 0.15, 0.08, 19, -0.19, 0.12, 1.84, 0.0, 0.2, 1.88, 0.06, 0.06, 19, 0.0, 0.2, 1.88, 0.21, 0.11, 1.84, 0.06, 0.06, 19, 0.21, 0.11, 1.84, 0.24, -0.08, 1.82, 0.06, 0.06, 19, -0.19, 0.12, 1.84, -0.23, -0.08, 1.82, 0.06, 0.06,
      19, 0.33, -0.12, 1.68, 0.34, -0.12, 1.67, 0.08, 0.08,
    ]);
    if (material() === 15 && dist() < 0.03) paint(ball(abs(p) - 0.105, h - 0.32, z - 1.79, 0.04), 17);
  }
  return max(dist(), -z);
};
const H41_BUCK = [0, -0.96, 0.4, 0.04, 0, -0.66, 0.12, 0.17, 0, -0.3, -0.02, 0.3, 0, 0.1, -0.05, 0.34, 0, 0.45, -0.02, 0.34];

// Gingerbread house, open under its icing. A snowman in a plaid scarf rocks on it in a fir lying on its side.
const h41Bakery = (x, y, z) => {
  const ax = abs(x), ay = abs(y), q = max(ax, ay), side = ax > ay, s = side ? y : x;
  {
    add(smax(box(x, y, z - 0.24, 0.84 - 0.05 * z, 0.84 - 0.05 * z, 0.32, 0.06), -z, 0.02), side ? 5 : 0);
    if (dist() < 0.05) {
      if (side) { swell(0.02 * noise(x * 12, y * 12, z * 12, 3)); const a = abs(s), b = z - 0.23; raise(rect(a, b, 0.19, 0.17, 0.07), 0.04, 1); paint(rect(a - 0.075, abs(b) - 0.065, 0.045, 0.04, 0.015), 5); }
      else {
        const arch = smax(ax - 0.2, z - 0.34, 0.2);
        raise(abs(arch) - 0.035, 0.05, 1); paint(arch + 0.035, 5); paint(hypot(x + 0.08, z - 0.13) - 0.035, 8);
        const u = ax - 0.52, v = z - 0.26; raise(min(hypot(abs(u) - 0.05, v - 0.03) - 0.06, max(abs(u) * 0.75 - v * 0.66 - 0.085, v - 0.03)), 0.03, 1);
      }
      paint(z - 0.035, 1);
    }
    add(limb(ax, ay, z, 0.78, 0.78, 0.02, 0.77, 0.77, 0.5, 0.07, 0.06), 1);
    const hem = 0.48 - 0.05 * sin(s * 8 + (side ? 1 : 2)) - 0.03 * sin(s * 17);
    add(smax(box(x, y, z - 0.45, 0.88, 0.88, 0.19, 0.1), hem - z, 0.05), 2);
    h41Pit(x, y, z, 0.64, 0.44);
    // Sugar beans pressed into the icing.
    const i = round(s / 0.27), k = ((i * 2 + (side ? 3 : 0)) % 5 + 5) % 5;
    if (abs(i) < 4) add(egg(s - i * 0.27, q - ((i & 1) ? 0.66 : 0.86), z - ((i & 1) ? 0.64 : 0.55), 0.065, 0.055, 0.055), [6, 11, 8, 10, 9][k]);
  }
};
const h41Rocker = (x, y, z) => {
  begin();
  if (z < 0.95) { h41Bakery(x / 0.89, y / 0.89, z / 1.11); h41Trim(); }
  if (z > 0.4) h41Spring(x, y, z, 0.6, 0.92);
  if (z > 0.55) {
    // The fir: four tiers of round boughs, a star on its tip.
    const p = x * 0.98 - y * 0.2, h = -y * 0.98 - x * 0.2, c = z - 1.15 - 0.12 * h * h, e = hypot(p, c), t = (0.9 - h) / 0.46, n = clamp(floor(t), 0, 2), f = clamp(t - n);
    const a = atan2(c, p), w = 0.1 + 0.12 * n + 0.16 * f + (0.02 + 0.07 * f) * cos(a * (n + 4) + n), d = (e - w) * 0.6;
    add(smax(smax(d, h - 0.92, 0.08), hypot(p, h + 0.02, c * 1.3) - 0.72 - 0.6 * max(h, 0), 0.12), n < 1 || (n < 2 && f < 0.9) ? 12 : 13);
    const u = p, v = (h - 0.98) * 0.8 - (c - 0.08) * 0.6, m = (c - 0.08) * 0.8 + (h - 0.98) * 0.6, g = atan2(u, v) / 1.2566, l = (g - round(g)) * 1.2566, r = hypot(u, v);
    add(smax(r * cos(l) * 0.62 + abs(r * sin(l)) * 0.78 - 0.105, abs(m) - 0.06, 0.05) * 0.9, 8);
    h41Eggs(p, h, c, [
      6, -0.26, 0.4, 0.14, 0.055, 0.055, 0.055, 8, 0.02, 0.44, 0.32, 0.055, 0.055, 0.055, 11, 0.22, 0.6, 0.12, 0.055, 0.055, 0.055, 6, 0.33, 0.36, -0.12, 0.055, 0.055, 0.055, 6, -0.12, 0.56, -0.18, 0.055, 0.055, 0.055,
      6, 0.52, -0.1, 0.18, 0.06, 0.06, 0.06, 11, 0.56, -0.36, 0.1, 0.06, 0.06, 0.06, 8, 0.52, -0.2, -0.16, 0.06, 0.06, 0.06, 10, 0.44, 0.06, -0.2, 0.06, 0.06, 0.06, 6, -0.54, -0.1, 0.12, 0.06, 0.06, 0.06, 8, -0.5, -0.36, 0.22, 0.06, 0.06, 0.06,
      8, 0.1, -0.64, 0.4, 0.06, 0.06, 0.06, 6, -0.2, -0.7, 0.2, 0.06, 0.06, 0.06, 11, 0.24, -0.72, 0.06, 0.06, 0.06, 0.06,
    ]);
  }
  if (z > 1.0) {
    const p = x * 0.85 + y * 0.52, h = x * 0.52 - y * 0.85;
    z -= 0.02;
    h41Eggs(p, h, z, [20, 0, 0, 1.36, 0.27, 0.26, 0.24, 20, -0.34, 0.12, 1.42, 0.1, 0.1, 0.1, 20, 0.33, 0.16, 1.38, 0.1, 0.1, 0.1, 18, 0.02, -0.06, 1.88, 0.31, 0.29, 0.24, 20, 0, 0.03, 1.79, 0.3, 0.28, 0.25, 19, 0.36, -0.04, 1.68, 0.09, 0.09, 0.09, 22, -0.21, 0.2, 1.72, 0.05, 0.05, 0.045, 22, 0.21, 0.2, 1.72, 0.05, 0.05, 0.045]);
    add(limb(p, h, z, 0.2, -0.08, 1.92, 0.34, -0.06, 1.74, 0.13, 0.07), 18);
    // The brim runs over the brow and down behind the cheeks.
    add(hypot(hypot(p, z - 1.78) - 0.3, max(abs(h + 0.02) - 0.05, 0), min(z - 1.64, 0)) - 0.05, 19);
    add(limb(p, h, z, 0, 0.24, 1.8, -0.02, 0.48, 1.82, 0.06, 0.03), 16);
    const R = hypot(p, h);
    add(hypot(R - 0.23, (z - 1.53) * 0.8) - 0.075, 14);
    add(limb(p, h, z, 0.26, 0.0, 1.5, 0.38, 0.02, 1.4, 0.07, 0.08), 14);
    if (dist() < 0.04) {
      if (material() === 14) paint(min(abs(abs(z - 1.53) - 0.03) - 0.013, abs(every(atan2(p, h) * 0.25, 7, 0.2)) - 0.018), 17);
      if (material() === 20 && h > 0) { paint(disc(abs(p) - 0.125, z - 1.83, 0.036, 0.046), 17); paint(max(abs(hypot(p, z - 1.76) - 0.1) - 0.018, z - 1.71), 17); }
    }
  }
  return max(dist(), -z);
};

// A striped present with ribbons, its lid pushed off behind it. An elf with a big red nose has jumped out.
const h41Present = (x, y, z) => {
  const ax = abs(x), ay = abs(y), q = max(ax, ay), side = ax > ay, s = side ? (x > 0 ? y : -y) : (y < 0 ? x : -x);
  if (z < 1.35) {
    // The lid stands on edge behind the box.
    const a = (y - 0.82) * 0.97 + (x - 0.56) * 0.24, b = (x - 0.56) * 0.97 - (y - 0.82) * 0.24, c = z - 0.74, A = a * 0.96 - c * 0.28, K = c * 0.96 + a * 0.28;
    add(box(A, b, K, 0.09, 0.44, 0.42, 0.05), 5);
    add(max(box(A, b, K, 0.105, 0.455, 0.435, 0.05), abs(b) - 0.09), 9);
  }
  if (z < 0.8) {
    add(smax(box(x, y, z - 0.25, 0.86 - 0.08 * z, 0.86 - 0.08 * z, 0.38, 0.07), -z, 0.02), 0);
    if (material() === 0 && dist() < 0.05) { const t = s * 0.75 - z * 0.66; paint(abs(every(t, 7, 0.24)) - 0.04, 1); }
    h41Pit(x, y, z, 0.63, 0.56);
    // Ribbons up the middle of each side and over the rim.
    add(max(q - 0.88 + 0.08 * z, abs(s) - 0.1, z - 0.66, 0.54 - q), 2);
    add(tube(s, q, z, H41_CURL), 8);
    // A garland with little lamps heaped in the opening.
    const t = atan2(y, x);
    add((hypot(hypot(x, y) - 0.46, z - 0.6) - 0.09 - 0.03 * sin(t * 13) * sin(z * 20)) * 0.7, 9);
    const i = round(t / 0.449), k = i * 0.449;
    add(ball(x - 0.48 * cos(k), y - 0.48 * sin(k), z - 0.7, 0.05), [8, 6, 10, 11][(i + 8) & 3]);
  }
};
const h41Popper = (x, y, z) => {
  begin();
  if (z < 1.5) { h41Present(x / 0.89, y / 0.89, z / 1.11); h41Trim(); }
  if (z > 0.4) h41Spring(x, y, z, 0.6, 0.98);
  if (z > 0.7) {
    z -= 0.03;
    const p = x * 0.88 + y * 0.47, h = x * 0.47 - y * 0.88, R = hypot(p, h * 1.12), w = 0.42 - 0.24 * smooth(0.9, 1.55, z);
    add(smax((R - w) * 0.85, abs(z - 1.18) - 0.32, 0.08), 12);
    add(hypot(R - 0.37, z - 0.94) - 0.09, 13); add(smax(R - 0.36, abs(z - 0.92) - 0.05, 0.03), 13);
    if (material() === 12 && dist() < 0.04) { paint(max(abs(p + 0.02) - 0.065, -h), 13); paint(abs(z - 1.14) - 0.045, 17); paint(max(abs(p + 0.02) - 0.075, abs(z - 1.14) - 0.065, -h), 8); }
    const t = atan2(p, h);
    add(max(R - 0.3 - 0.05 * cos(t * 8), abs(z - 1.46 + 0.05 * cos(t * 8) + (R - 0.2) * 0.3) - 0.035) * 0.7, 14);
    h41Rods(p, h, z, [
      12, -0.18, 0.02, 1.38, -0.46, 0.08, 1.56, 0.11, 0.12, 13, -0.47, 0.08, 1.57, -0.5, 0.09, 1.6, 0.115, 0.115, 15, -0.52, 0.09, 1.66, -0.5, 0.12, 1.78, 0.085, 0.07, 15, -0.5, 0.14, 1.68, -0.42, 0.2, 1.72, 0.05, 0.04,
      12, 0.18, 0.02, 1.36, 0.48, 0.14, 1.3, 0.11, 0.12, 13, 0.49, 0.14, 1.3, 0.53, 0.16, 1.3, 0.115, 0.115, 15, 0.58, 0.18, 1.3, 0.68, 0.22, 1.32, 0.09, 0.07, 15, 0.6, 0.22, 1.36, 0.62, 0.26, 1.44, 0.05, 0.04,
    ]);
    h41Eggs(p, h, z, [15, 0, 0.06, 1.72, 0.31, 0.27, 0.25, 15, -0.32, 0.0, 1.68, 0.11, 0.06, 0.09, 15, 0.34, 0.0, 1.66, 0.12, 0.06, 0.09, 16, -0.03, 0.34, 1.74, 0.1, 0.09, 0.09, 22, -0.2, 0.22, 1.66, 0.065, 0.05, 0.05, 22, 0.17, 0.24, 1.65, 0.065, 0.05, 0.05, 18, 0.05, -0.1, 1.9, 0.3, 0.28, 0.2, 23, 0.42, -0.14, 1.72, 0.09, 0.09, 0.09]);
    add(limb(p, h, z, 0.18, -0.12, 1.96, 0.4, -0.13, 1.78, 0.15, 0.08), 18);
    // The brim, tipped back.
    const v = (h + 0.04) * 0.9 + (z - 1.89) * 0.43, n = (z - 1.89) * 0.9 - (h + 0.04) * 0.43;
    add(hypot(hypot(p, v) - 0.28, n) - 0.07, 19);
    if (material() === 15 && dist() < 0.03 && h > 0.1) { paint(disc(abs(p + 0.02) - 0.15, z - 1.75, 0.032, 0.042), 17); paint(max(abs(hypot(p + 0.02, z - 1.67) - 0.09) - 0.017, z - 1.63), 17); }
  }
  return max(dist(), -z);
};
const H41_CURL = [0.02, 0.6, 0.7, 0.07, 0.0, 0.84, 0.68, 0.07, 0.1, 0.9, 0.5, 0.05, 0.04, 0.93, 0.34, 0.05, 0.12, 0.92, 0.2, 0.045];

model('bf3c639', 'Dwarf Factory', 'ArtiSanta Factory: Jingle Jiggle', 'body line top pit spring cord red white gold green orange blue ride belly coat skin nose ink hat brim beard mitten cheek sack', {}, h41Sleigh, {
  step: 0.6, shapes: { snowman: { map: h41Rocker, step: 0.62, of: (name, at) => at === 1 }, elf: { map: h41Popper, step: 0.55, of: (name, at) => at === 2 } },
  defaults: { pit: '#4a4648', spring: '#3c3c42', cord: '#5a2c30', red: '#e03834', white: '#f2f0ec', gold: '#ecb83c', green: '#58b048', orange: '#ee6c30', blue: '#3c88b8', nose: '#d83028', ink: '#2a2628', beard: '#f4f2ee', brim: '#f2f0ec', mitten: '#4a3c38', skin: '#f0c0a0', cheek: '#ec7060' },
});

// --- Dwarf Factory: One Piece ------------------------------------------------------------------
// A clear pointed key: at its foot a crate of coloured planks between studded iron rails, with a round badge on the front
// and marks on the planks. In it a small figure sits in a ring of smoke, waves or flames. The key itself is only hinted
// at by its far corner and its edges.

/** Marks on the planks, u across and v up. */
const h41Mark = (k, u, v) => {
  switch (k) {
    case 0: return min(abs(disc(u, v, 0.17, 0.075)) - 0.018, abs(v + 0.02 * cos(u * 18)) - 0.014 + max(0, abs(u) - 0.15));  // a grin
    case 1: return min(line(u, v, -0.19, -0.07, 0.19, 0.07, 0.022), line(u, v, -0.12, -0.0, -0.08, -0.09, 0.02));           // a blade
    case 2: return min(abs(hypot(u + 0.05, v) - 0.065) - 0.018, abs(hypot(u - 0.08, v - 0.03) - 0.045) - 0.018, line(u, v, -0.14, -0.09, 0.15, -0.07, 0.016)); // a whirl
    case 3: return min(hypot(u, v - 0.02) - 0.07, line(abs(u), v, 0.03, -0.05, 0.13, -0.1, 0.02), line(abs(u), v, 0.05, 0.06, 0.13, 0.09, 0.02));  // a small skull
    case 4: return min(abs(disc(u, v, 0.15, 0.07)) - 0.018, line(u, v, -0.05, -0.02, 0.07, 0.02, 0.014));                    // a fish
    case 5: return disc(u, v, 0.05, 0.1);                                                                                   // a petal
    case 6: return min(abs(abs(u) + abs(v) - 0.12) * 0.7 - 0.018, (abs(u) + abs(v) - 0.05) * 0.7);                           // a lozenge
    case 7: return min(line(abs(u), v, 0.16, 0.08, 0.13, -0.05, 0.018), line(abs(u), v, 0.15, 0.08, 0.06, -0.01, 0.018), line(abs(u), v, 0, 0.09, 0.06, -0.01, 0.018), line(u, v, -0.14, -0.08, 0.14, -0.08, 0.018)); // a crown
    case 8: return min(line(u, v, -0.17, -0.08, -0.13, 0.09, 0.022), line(u, v, -0.13, 0.09, -0.08, -0.08, 0.022), max(abs(hypot(u - 0.0, v) - 0.075) - 0.02, u - 0.03), line(u, v, 0.1, -0.08, 0.1, 0.09, 0.022), line(u, v, 0.1, 0.0, 0.17, 0.09, 0.018), line(u, v, 0.1, 0.0, 0.17, -0.08, 0.018)); // letters
    default: return max(abs(hypot(u, v - 0.05) - 0.12) - 0.02, v - 0.03);                                                    // a crescent
  }
};
const h41Crate = (x, y, z, mark) => {
  const ax = abs(x), ay = abs(y), side = ax > ay, s = side ? (x > 0 ? y : -y) : (y < 0 ? x : -x), t = 1.02 - 0.12 * z;
  const o = rect(x, y, t, t, 0.16);
  add(smax(o + 0.05, max(z - 0.68, 0.08 - z), 0.02), 0);
  if (material() === 0 && dist() < 0.05) {
    const v = z - 0.38, u = !side && y < 0 ? abs(s) - 0.64 : every(s, 2, 0.92);
    paint(abs(every(s, 15, 0.14)) - 0.012, 1);
    paint(h41Mark(mark, !side && y < 0 && s < 0 ? -u : u, v), 4);
  }
  add(smax(o, abs(abs(z - 0.38) - 0.33) - 0.06, 0.03), 2);
  carve(max(o + 0.13, 0.6 - z), 0.02, 2);
  add(hypot(every(s, 6, 0.33), o, abs(z - 0.38) - 0.33) - 0.034, 3);
  // The badge: a skull over crossed bones.
  if (y < -0.75 && ax < 0.45) {
    const v = z - 0.39, d = hypot(x, v);
    add(smax(d - 0.33, abs(y + 1.0 - 0.12 * z) - 0.06, 0.03), 5);
    if (material() === 5) { paint(min(line(ax, v, 0, 0, 0.23, 0.21, 0.026), line(ax, v, 0, 0, 0.23, -0.21, 0.026)), 6); paint(min(hypot(x, v - 0.03) - 0.155, rect(x, v + 0.12, 0.09, 0.08, 0.02)), 6); paint(min(hypot(ax - 0.062, v - 0.015) - 0.04, max(abs(v + 0.13) - 0.012, ax - 0.07)), 5); }
  }
};
/** The far corner of the key, with its edges running round to the two corners beside it. */
const h41Clear = (x, y, z) => {
  if (z < 0.6) return;
  const t = z / 1.74, w = 1.0 - 0.3 * t * t, o = rect(x, y, w, w, 0.12), h = (x - y) * 0.7071;
  const strip = abs(abs(x) - abs(y)) * 0.7 - 0.045;
  add(max(abs(o + 0.02) - 0.02, z - 1.74, min(h + 0.62, x * y > 0 ? strip : 9, max(1.67 - z, h))) * 0.85, 7);
  // From outside the ring shows through the resin.
  if (material() === 7 && h < -0.6 && o > -0.02 && dist() < 0.03) { const v = z - 0.92 - 0.36 * h41Back(x, y) - 0.05 * sin((x + y) * 9); paint(v, 9); paint(abs(v + 0.13) - 0.05, 10); }
};

/** Rings round the figure, highest at the far corner: puffs of smoke, wound strands, a wall of flame. */
const h41Back = (x, y) => 0.5 + 0.5 * (y - x) * 0.7071 / max(0.01, hypot(x, y));
const h41Puffs = (x, y, z, n, R, lift, m) => {
  const s = 2 * PI / n, a = atan2(y, x), e = hypot(x, y);
  for (let j = 0; j < 2; j++) {
    const i = round(a / s - j * 0.5), b = (i + j * 0.5) * s, g = h41Hash((i + n) % n, j), k = h41Back(cos(b), sin(b));
    add(ball(e * cos(a - b) - R - 0.04 * g + j * 0.05, e * sin(a - b), z - 0.76 - (0.4 + 0.6 * j) * lift * k - j * 0.13, 0.16 + 0.04 * g), m);
  }
  if (z < 1.3) add(hypot(e - R, max(0, z - 0.74 - 0.5 * lift * h41Back(x, y))) - 0.12, m);
  return a;
};
const h41Strands = (x, y, z, R, lift, k, wind, m, m2, m3) => {
  const e = hypot(x, y), a = atan2(y, x), top = 0.84 + lift * h41Back(x, y), w = sin(z * k - a * wind + 2 * sin(e * 6));
  add((hypot(e - R - 0.05 * (z - 0.7), max(0, z - top)) - 0.14 - 0.035 * w) * 0.7, m);
  if (material() === m && dist() < 0.05) { paint(0.05 - w, m2); paint(0.72 - w, m3); }
};
const h41Flames = (x, y, z, n, R, lift, m, m2, m3) => {
  const e = hypot(x, y), a = atan2(y, x), u = a * n / (2 * PI) + 0.12 * sin(z * 8), i = floor(u), f = abs(u - i - 0.5) * 2, g = h41Hash((i + n) % n, 5);
  const top = 0.74 + lift * h41Back(x, y) + (0.2 + 0.16 * g) * (1 - f), v = (z - 0.7) / (top - 0.6);
  add((hypot(e - R + 0.06 * v, max(0, z - top)) - 0.16 + 0.06 * v) * 0.6, m);
  if (material() === m && dist() < 0.05) { const w = f + 0.6 * v; paint(w - 1.0, m2); paint(w - 0.55, m3); }
};

/** A face on the skin of a head at (0, 0.46): eyes, brows (slant) and a mouth: 0 a line, 1 a wide open grin, 2 clenched teeth, 3 small and red. */
const h41Look = (p, q, r, mouth, slant, low = 0) => {
  if (material() !== 12 || r < 0.1 || q < 0.2 || dist() > 0.03) return;
  const a = abs(p), v = q - 0.46 + low;
  if (mouth === 1) { paint(disc(p, v + 0.12, 0.15, 0.085), 14); paint(disc(p, v + 0.125, 0.11, 0.045), 16); }
  else if (mouth === 2) { paint(disc(p, v + 0.13, 0.1, 0.035), 14); paint(abs(v + 0.13) - 0.008 + max(0, a - 0.1), 15); }
  else paint(max(a - (mouth ? 0.045 : 0.07), abs(v + 0.125 - a * a * 4) - 0.014), mouth ? 16 : 15);
  paint(disc(a - 0.115, v - 0.005, 0.06, 0.055), 14);
  paint(disc(a - 0.1, v - 0.005, 0.034, 0.046), 15);
  paint(line(a, v, 0.04, 0.07 - slant, 0.19, 0.075 + slant, 0.016), 15);
};
/** Hair: a mop round the head, cut to a jagged fringe. fringe(p) says how low it hangs. */
const h41Mop = (p, q, r, m, w, h, line2, jag) => {
  const d = egg(p, q - 0.52, r - 0.04, w, h, 0.31), cut = q - line2 - jag * abs(((p * 7 + 40) % 1) - 0.5);
  add(max(d, min(-cut, r - 0.2) * 0.8), m);
};

const h41c2 = Math.SQRT1_2, h41L = cos(0.6), h41l = sin(0.6);
/** The crate, the ring and the figure: ring(x, y, z), who(p, q, r) in a frame that leans back in the crate and looks out over its near corner. */
const h41Crew = (mark, ring2, who) => (x, y, z) => {
  begin();
  if (z < 0.6) { h41Crate(x, y, z, mark); return max(dist(), -z); }
  const p = (x + y) * h41c2, h = (x - y) * h41c2, Z = z - 1.07, q = Z * h41L - h * h41l, r = h * h41L + Z * h41l;
  add(max(z - 0.74, hypot(x, y) - 0.86), 8);
  ring2(x, y, z);
  if (hypot(p, q - 0.15, r - 0.1) < 1.0) who(p, q, r);
  const d = dist(), m = material(), t = z / 1.74, w = 0.97 - 0.3 * t * t;
  begin();
  if (z < 1.05) h41Crate(x, y, z, mark);
  add(max(d, rect(x, y, w, w, 0.12), 0.6 - z), m);
  h41Clear(x, y, z);
  return dist();
};

// Luffy: a straw hat behind black hair, a wide grin, both fists up, among broken planks in a ring of smoke.
const h41Luffy = (p, q, r) => {
  add(smax(hypot(p, q - 0.56) - 0.43, abs(r + 0.02 - 0.3 * (q - 0.56)) - 0.035, 0.03), 19);
  h41Eggs(p, q, r, [12, 0, 0.46, 0.12, 0.27, 0.24, 0.23, 17, 0, 0.1, 0.08, 0.2, 0.2, 0.16, 12, -0.4, 0.32, 0.26, 0.11, 0.11, 0.1, 12, 0.42, 0.36, 0.24, 0.11, 0.11, 0.1, 21, 0.0, -0.05, 0.12, 0.18, 0.07, 0.16, 22, -0.52, 0.16, 0.06, 0.2, 0.1, 0.16, 22, 0.52, 0.06, 0.06, 0.18, 0.14, 0.14, 22, 0.44, -0.34, 0.34, 0.12, 0.1, 0.1]);
  h41Rods(p, q, r, [
    17, -0.14, 0.16, 0.14, -0.28, 0.16, 0.2, 0.09, 0.08, 12, -0.28, 0.16, 0.2, -0.4, 0.28, 0.26, 0.06, 0.06, 17, 0.14, 0.16, 0.14, 0.28, 0.16, 0.2, 0.09, 0.08, 12, 0.28, 0.16, 0.2, 0.42, 0.32, 0.24, 0.06, 0.06,
    18, -0.08, -0.12, 0.16, -0.3, -0.22, 0.34, 0.11, 0.11, 18, 0.08, -0.12, 0.16, 0.24, -0.24, 0.32, 0.11, 0.11, 14, -0.31, -0.24, 0.35, -0.33, -0.27, 0.37, 0.115, 0.11, 14, 0.25, -0.26, 0.33, 0.27, -0.29, 0.35, 0.115, 0.11,
    12, -0.32, -0.26, 0.36, -0.2, -0.46, 0.42, 0.065, 0.06, 12, 0.26, -0.28, 0.34, 0.08, -0.44, 0.42, 0.065, 0.06, 22, -0.6, 0.36, -0.1, -0.3, 0.0, 0.1, 0.07, 0.07,
  ]);
  h41Mop(p, q, r, 13, 0.3, 0.27, 0.48, 0.24);
  h41Look(p, q, r, 1, 0);
};
// Zoro: cropped green hair, one eye shut, a long blade across his knees, in green water with foam at the front.
const h41Zoro = (p, q, r) => {
  h41Eggs(p, q, r, [12, 0, 0.46, 0.12, 0.23, 0.25, 0.22, 17, 0, 0.08, 0.08, 0.26, 0.22, 0.18, 18, 0, -0.04, 0.16, 0.22, 0.08, 0.16, 12, -0.3, 0.04, 0.36, 0.09, 0.08, 0.08, 12, 0.26, 0.12, 0.36, 0.08, 0.08, 0.08]);
  h41Rods(p, q, r, [
    17, -0.2, 0.14, 0.12, -0.34, 0.02, 0.26, 0.1, 0.1, 17, 0.2, 0.14, 0.12, 0.34, 0.06, 0.26, 0.1, 0.1, 17, -0.1, -0.12, 0.18, -0.38, -0.24, 0.32, 0.12, 0.11, 17, 0.1, -0.12, 0.18, 0.36, -0.22, 0.32, 0.12, 0.11,
    18, -0.36, -0.24, 0.33, -0.12, -0.38, 0.4, 0.09, 0.08, 18, 0.34, -0.22, 0.33, 0.12, -0.38, 0.4, 0.09, 0.08, 21, -0.56, -0.02, 0.38, 0.5, 0.18, 0.34, 0.035, 0.03, 18, -0.36, 0.02, 0.4, -0.22, 0.045, 0.4, 0.055, 0.055,
    21, 0.02, 0.16, 0.24, 0.22, -0.3, 0.42, 0.035, 0.035,
  ]);
  const a = atan2(p, r - 0.08), d = egg(p, q - 0.6, r - 0.06, 0.26, 0.17, 0.26);
  add(d < 0.12 ? (d - 0.035 * sin(a * 9) * sin(q * 26)) * 0.7 : d - 0.03, 13);
  h41Look(p, q, r, 0, -0.02);
  if (material() !== 13 && dist() < 0.03 && r > 0.15 && hypot(p + 0.115, q - 0.45) < 0.09) paint(-1, abs(q - 0.45) < 0.018 ? 15 : 12);
  h41Eggs(p, q, r, [14, -0.3, -0.52, 0.42, 0.12, 0.1, 0.1, 14, -0.08, -0.56, 0.46, 0.13, 0.1, 0.1, 14, 0.16, -0.54, 0.44, 0.12, 0.12, 0.1, 14, 0.36, -0.44, 0.38, 0.11, 0.13, 0.1]);
};
// Nami: long orange hair, a blue staff held across her, jeans, in thunderclouds.
const h41Nami = (p, q, r) => {
  h41Eggs(p, q, r, [12, 0.02, 0.45, 0.12, 0.25, 0.22, 0.22, 14, 0.02, 0.1, 0.1, 0.15, 0.17, 0.14, 18, 0.0, -0.24, 0.22, 0.3, 0.2, 0.22, 12, -0.22, 0.16, 0.32, 0.07, 0.07, 0.07, 12, 0.3, -0.04, 0.4, 0.08, 0.07, 0.07, 22, -0.5, 0.1, 0.06, 0.18, 0.2, 0.16]);
  h41Rods(p, q, r, [
    13, -0.22, 0.42, 0.08, -0.28, 0.02, 0.14, 0.13, 0.07, 13, 0.26, 0.42, 0.06, 0.36, 0.08, 0.1, 0.15, 0.13, 13, 0.36, 0.08, 0.1, 0.44, -0.2, 0.2, 0.13, 0.05,
    12, -0.14, 0.18, 0.12, -0.22, 0.14, 0.3, 0.05, 0.05, 12, 0.16, 0.16, 0.12, 0.3, -0.02, 0.38, 0.05, 0.05, 21, -0.5, 0.56, 0.2, 0.44, -0.24, 0.48, 0.038, 0.038,
    18, -0.14, -0.28, 0.3, -0.24, -0.46, 0.4, 0.11, 0.08, 18, 0.12, -0.28, 0.3, 0.06, -0.48, 0.42, 0.11, 0.08,
  ]);
  h41Mop(p - 0.02, q + 0.02, r, 13, 0.31, 0.28, 0.5, 0.1);
  if (material() === 14 && dist() < 0.03 && q > -0.05 && q < 0.25 && abs(p) < 0.2) paint(sin(q * 60), 18);
  h41Look(p - 0.02, q + 0.01, r, 3, 0.0);
};
// Usopp: a pale hat, a long nose, shouting with one fist up, between a scaly green bud and curling vines.
const h41Usopp = (p, q, r) => {
  h41Eggs(p, q, r, [12, 0.02, 0.42, 0.14, 0.25, 0.24, 0.22, 21, 0.02, 0.06, 0.1, 0.2, 0.2, 0.18, 12, -0.36, 0.48, 0.18, 0.1, 0.1, 0.1, 18, 0.0, -0.18, 0.22, 0.22, 0.16, 0.2, 23, 0.36, -0.06, 0.24, 0.12, 0.17, 0.12, 14, 0.02, 0.18, 0.24, 0.11, 0.07, 0.07]);
  h41Rods(p, q, r, [
    21, -0.16, 0.14, 0.12, -0.32, 0.26, 0.16, 0.07, 0.07, 12, -0.32, 0.26, 0.16, -0.36, 0.42, 0.18, 0.06, 0.06, 18, -0.1, -0.2, 0.26, -0.16, -0.46, 0.4, 0.12, 0.09, 18, 0.1, -0.2, 0.26, 0.22, -0.4, 0.38, 0.12, 0.09,
    12, 0.02, 0.42, 0.34, 0.02, 0.41, 0.56, 0.045, 0.035, 12, 0.18, 0.12, 0.14, 0.3, 0.0, 0.34, 0.06, 0.06,
  ]);
  h41Look(p - 0.02, q, r, 1, 0.03, 0.03);
  add(smax(egg(p - 0.02, q - 0.66, r - 0.02, 0.25, 0.2, 0.25), 0.58 - q, 0.03), 19); add(smax(hypot(p - 0.02, r - 0.04) - 0.34, abs(q - 0.6 + 0.12 * (r - 0.04)) - 0.035, 0.04), 19);
  add(egg(p, q - 0.4, r + 0.06, 0.3, 0.18, 0.2), 13);
  // The bud, the vine and the pod.
  const b = ball(p + 0.56, q - 0.06, r + 0.02, 0.29); add(b, 9);
  if (material() === 9 && b < 0.04) { const s = scales(atan2(p + 0.56, r + 0.02) * 0.29, q, 0.15, 0.13); swell(0.02 * s); paint(s - 0.45, 10); }
  add(ring(p - 0.5, r - 0.02, q - 0.12, 0.15, 0.06), 11); add(egg(p - 0.6, q + 0.16, r - 0.12, 0.13, 0.2, 0.13), 10);
  if (material() === 10 && p > 0.4 && dist() < 0.03) swell(0.02 * sin(q * 40));
};
// Sanji: blond hair over one eye, a blue suit, leaning back with a leg out, in fire.
const h41Sanji = (p, q, r) => {
  h41Eggs(p, q, r, [12, 0, 0.45, 0.12, 0.25, 0.23, 0.22, 17, -0.02, 0.08, 0.1, 0.22, 0.2, 0.17, 14, 0.0, 0.18, 0.2, 0.08, 0.1, 0.08, 12, 0.32, 0.0, 0.36, 0.08, 0.08, 0.08, 21, 0.16, -0.16, 0.42, 0.17, 0.08, 0.05, 14, -0.36, 0.3, -0.04, 0.17, 0.2, 0.14, 14, 0.34, 0.34, -0.06, 0.15, 0.2, 0.14]);
  h41Rods(p, q, r, [
    17, -0.18, 0.14, 0.12, -0.34, 0.0, 0.26, 0.09, 0.08, 17, 0.18, 0.14, 0.12, 0.3, 0.02, 0.32, 0.09, 0.07, 18, -0.08, -0.08, 0.18, -0.28, -0.16, 0.38, 0.11, 0.1, 18, -0.28, -0.16, 0.38, -0.2, -0.44, 0.42, 0.1, 0.08,
    18, 0.08, -0.08, 0.18, 0.3, -0.12, 0.36, 0.11, 0.1, 18, 0.3, -0.12, 0.36, 0.38, -0.34, 0.42, 0.09, 0.07, 15, -0.2, -0.46, 0.42, -0.14, -0.52, 0.5, 0.08, 0.07,
  ]);
  if (material() === 17 && dist() < 0.03) paint(max(abs(p + 0.02) - 0.02, 0.2 - r), 15);
  h41Look(p, q, r, 2, 0.02);
  // The parting: a heavy lock down over the left side of the face.
  const d = egg(p, q - 0.52, r - 0.04, 0.29, 0.25, 0.3);
  add(max(d, min(0.58 - 0.55 * max(0, 0.06 - p) * 2.6 - q, r - 0.16) * 0.8), 13);
  if (material() === 13 && dist() < 0.03) swell(0.014 * sin((p * 0.8 + q * 0.5) * 60));
  add(limb(p, q, r, 0.02, 0.76, 0.06, 0.14, 0.8, 0.02, 0.05, 0.02), 13);
};
// Chopper: a blue and red cap with a white cross, brown fur, two big fists, among pink blossom.
const h41Chopper = (p, q, r) => {
  h41Eggs(p, q, r, [
    12, 0, 0.37, 0.16, 0.28, 0.22, 0.24, 14, 0, 0.02, 0.12, 0.18, 0.16, 0.16, 21, 0.0, -0.18, 0.24, 0.22, 0.12, 0.18, 13, 0, 0.29, 0.33, 0.13, 0.07, 0.08, 18, 0, 0.33, 0.42, 0.045, 0.035, 0.03,
    21, -0.54, 0.38, 0.1, 0.18, 0.17, 0.16, 21, 0.56, 0.36, 0.08, 0.18, 0.19, 0.16, 18, -0.4, -0.12, 0.3, 0.13, 0.12, 0.12, 18, 0.34, 0.02, 0.24, 0.1, 0.16, 0.1,
  ]);
  h41Rods(p, q, r, [12, -0.24, 0.36, 0.1, -0.4, 0.3, 0.1, 0.07, 0.03, 12, 0.24, 0.36, 0.1, 0.4, 0.3, 0.1, 0.07, 0.03, 22, -0.26, 0.56, -0.02, -0.4, 0.74, -0.1, 0.055, 0.04, 22, 0.26, 0.56, -0.02, 0.4, 0.74, -0.1, 0.055, 0.04, 22, -0.34, 0.66, -0.06, -0.46, 0.62, -0.06, 0.04, 0.03, 22, 0.34, 0.66, -0.06, 0.46, 0.62, -0.06, 0.04, 0.03]);
  h41Look(p, q + 0.05, r, 0, 0);
  // Tall cap: its front is a big disc.
  add(smax(egg(p, q - 0.72, r - 0.02, 0.33, 0.28, 0.3), 0.53 - q, 0.05), 19);
  if (material() === 19 && dist() < 0.04 && r > 0.05) {
    const u = p, v = q - 0.72, e = disc(u, v, 0.21, 0.19), a = atan2(v, u);
    paint(ball(hypot(u, v) * cos((a / 0.4488 - round(a / 0.4488)) * 0.4488) - 0.265, hypot(u, v) * sin((a / 0.4488 - round(a / 0.4488)) * 0.4488), 0, 0.03), 14);
    paint(e, 20); paint(min(line(abs(u), v, 0, 0, 0.09, 0.08, 0.035), line(abs(u), v, 0, 0, 0.09, -0.08, 0.035)), 14);
  }
  add(smax(egg(p, q - 0.555, r - 0.22, 0.27, 0.045, 0.18), -r + 0.1, 0.03), 20);
};
// Sabo: a black top hat with goggles, fair curls, a blue coat and an iron pipe, in whirling fire.
const h41Sabo = (p, q, r) => {
  h41Eggs(p, q, r, [12, 0, 0.41, 0.17, 0.25, 0.22, 0.22, 17, 0, 0.04, 0.08, 0.28, 0.2, 0.18, 14, 0, 0.14, 0.24, 0.09, 0.1, 0.07, 11, -0.38, 0.4, 0.2, 0.12, 0.13, 0.11, 18, 0, -0.2, 0.24, 0.26, 0.14, 0.18, 15, -0.32, 0.06, 0.3, 0.09, 0.09, 0.08, 15, 0.34, 0.0, 0.34, 0.09, 0.09, 0.08]);
  h41Rods(p, q, r, [17, -0.18, 0.1, 0.12, -0.36, 0.2, 0.18, 0.1, 0.09, 17, 0.18, 0.1, 0.12, 0.34, 0.0, 0.3, 0.1, 0.09, 21, -0.5, -0.06, 0.42, 0.62, 0.22, 0.2, 0.04, 0.04, 17, -0.14, -0.2, 0.26, -0.3, -0.36, 0.38, 0.12, 0.1, 17, 0.14, -0.2, 0.26, 0.3, -0.34, 0.38, 0.12, 0.1]);
  const a = atan2(p, r - 0.08), e = hypot(p, r - 0.06), d = hypot(e - 0.23, (q - 0.42) * 0.7) - 0.085;
  if (r < 0.26 || q > 0.5) add(d < 0.1 ? (d - 0.03 * sin(a * 9) * sin(q * 22)) * 0.75 : d - 0.02, 13);
  h41Look(p, q + 0.05, r, 2, 0.03);
  if (material() === 12 && dist() < 0.03 && p < 0 && r > 0.1) paint(disc(p + 0.13, q - 0.49, 0.05, 0.05), 16);
  add(smax(hypot(p, r - 0.05) - 0.36, abs(q - 0.61 + 0.08 * (r - 0.05)) - 0.03, 0.03), 19);
  add(smax(hypot(p, r - 0.03) - 0.21 - 0.12 * (q - 0.64), abs(q - 0.76) - 0.14, 0.03), 19);
  h41Eggs(p, q, r, [20, -0.1, 0.71, 0.25, 0.1, 0.075, 0.06, 20, 0.11, 0.7, 0.25, 0.1, 0.075, 0.06, 14, -0.12, 0.73, 0.3, 0.035, 0.03, 0.03, 14, 0.09, 0.72, 0.3, 0.035, 0.03, 0.03]);
};
// Ace: an orange hat with two blue badges, red beads, bare chest, arms folded, in tall flames.
const h41Ace = (p, q, r) => {
  h41Eggs(p, q, r, [12, 0, 0.41, 0.17, 0.25, 0.23, 0.22, 12, 0, 0.04, 0.1, 0.25, 0.22, 0.17, 18, 0, -0.24, 0.2, 0.27, 0.14, 0.2, 13, 0, 0.42, 0.02, 0.3, 0.23, 0.22]);
  h41Rods(p, q, r, [
    12, -0.22, 0.12, 0.12, -0.4, -0.04, 0.22, 0.09, 0.08, 12, -0.4, -0.04, 0.22, 0.06, -0.02, 0.36, 0.075, 0.065, 12, 0.22, 0.12, 0.12, 0.4, -0.02, 0.22, 0.09, 0.08, 12, 0.4, -0.02, 0.22, -0.04, 0.02, 0.38, 0.075, 0.065,
    18, -0.14, -0.26, 0.24, -0.34, -0.36, 0.38, 0.12, 0.1, 18, 0.14, -0.26, 0.24, 0.34, -0.36, 0.38, 0.12, 0.1, 15, -0.34, 0.02, 0.3, 0.4, 0.14, 0.32, 0.03, 0.03,
  ]);
  const a = atan2(p, q - 0.16);
  add(hypot(hypot(p, q - 0.2) - 0.16, r - 0.25 + 0.1 * abs(p)) - 0.045 - 0.012 * sin(a * 16), 16);
  if (material() === 12 && q < 0.06 && dist() < 0.03) paint(min(abs(p) - 0.01, abs(every(q + 0.06, 3, 0.07)) - 0.008 + max(0, abs(p) - 0.1)) + max(0, r > 0.3 ? 9 : 0), 22);
  h41Look(p, q + 0.06, r, 0, 0.03);
  if (r > 0.1 && q > 0.45) add(max(egg(p, q - 0.44, r - 0.14, 0.27, 0.24, 0.23), 0.55 - 0.1 * abs(((p * 6 + 40) % 1) - 0.5) * 2 - q), 13);
  add(smax(hypot(p, (r - 0.06) * 0.95) - 0.38, abs(q - 0.625 + 0.04 * (r - 0.05) - 0.5 * p * p) - 0.035, 0.03), 19);
  add(smax(egg(p, q - 0.65, r - 0.04, 0.25, 0.22, 0.24), 0.6 - q, 0.03), 19);
  h41Eggs(p, q, r, [16, 0, 0.67, 0.24, 0.24, 0.035, 0.06, 20, -0.12, 0.72, 0.25, 0.095, 0.09, 0.05, 20, 0.12, 0.72, 0.25, 0.095, 0.09, 0.05, 14, -0.12, 0.72, 0.29, 0.05, 0.05, 0.03, 14, 0.12, 0.72, 0.29, 0.05, 0.05, 0.03]);
};
// Jinbe: a stout fish-man with blue skin and a white streak in his hair, in an orange robe with white lozenges and a red cloak.
const h41Jinbe = (p, q, r) => {
  h41Eggs(p, q, r, [19, 0.28, 0.06, -0.02, 0.4, 0.36, 0.26, 17, -0.02, -0.06, 0.12, 0.38, 0.34, 0.28, 13, 0.02, 0.5, 0.02, 0.29, 0.24, 0.22, 12, 0, 0.4, 0.14, 0.27, 0.2, 0.21, 12, 0.02, 0.3, 0.24, 0.2, 0.1, 0.13, 12, -0.42, 0.18, 0.26, 0.11, 0.12, 0.1, 13, -0.24, -0.46, 0.34, 0.12, 0.08, 0.1, 13, 0.24, -0.44, 0.34, 0.12, 0.08, 0.1]);
  h41Rods(p, q, r, [17, -0.26, 0.04, 0.16, -0.38, 0.1, 0.22, 0.14, 0.13, 19, 0.24, 0.24, 0.08, 0.52, -0.2, 0.24, 0.14, 0.14, 14, 0.02, 0.62, 0.16, 0.02, 0.74, 0.02, 0.045, 0.05, 12, -0.28, 0.44, 0.06, -0.4, 0.5, 0.0, 0.05, 0.02, 12, 0.28, 0.42, 0.06, 0.4, 0.48, 0.0, 0.05, 0.02]);
  if (dist() < 0.03) {
    if (material() === 17) { const u = p + 0.0, v = q - 0.04; paint(abs(abs(u) + abs(v) - 0.12) * 0.7 - 0.02, 14); paint((abs(u) + abs(v) - 0.045) * 0.7, 14); paint(abs(abs(u + 0.2) + abs(v + 0.24) - 0.1) * 0.7 - 0.02, 14); paint(abs(abs(u - 0.2) + abs(v + 0.26) - 0.1) * 0.7 - 0.02, 14); }
    if (material() === 19) swell(0.02 * sin(atan2(p - 0.05, q - 0.4) * 14));
    if (material() === 12 && r > 0.1 && abs(p) < 0.3) {
      const a = abs(p), v = q - 0.42;
      paint(disc(a - 0.11, v, 0.055, 0.04), 14); paint(disc(a - 0.1, v, 0.026, 0.034), 15); paint(line(a, v, 0.03, 0.045, 0.18, 0.09, 0.02), 13); paint(max(abs(q - 0.27 - 0.8 * p * p) - 0.016, a - 0.14), 15); paint(line(a, q, 0.09, 0.3, 0.1, 0.35, 0.016), 14);
    }
  }
};
// Franky: lying on his back in a red flowered shirt, laughing, one huge blue forearm with a star held up, among smoke and scrap iron.
const h41Franky = (p, q, r) => {
  h41Eggs(p, q, r, [17, 0.02, -0.08, 0.16, 0.3, 0.27, 0.26, 12, -0.12, 0.36, 0.16, 0.26, 0.21, 0.21, 13, -0.18, 0.56, 0.06, 0.22, 0.14, 0.18, 18, 0.0, -0.4, 0.32, 0.2, 0.12, 0.14, 12, -0.42, 0.1, 0.16, 0.13, 0.15, 0.13, 9, 0.5, -0.24, 0.24, 0.14, 0.12, 0.12, 9, -0.56, -0.12, 0.2, 0.15, 0.14, 0.14]);
  h41Rods(p, q, r, [17, 0.22, 0.12, 0.1, 0.34, 0.26, 0.12, 0.13, 0.13, 12, -0.12, -0.42, 0.34, -0.24, -0.54, 0.4, 0.09, 0.08, 12, 0.12, -0.42, 0.34, 0.22, -0.54, 0.4, 0.09, 0.08, 23, 0.36, -0.3, 0.42, 0.58, -0.14, 0.34, 0.05, 0.05, 23, 0.34, -0.38, 0.42, 0.62, -0.24, 0.34, 0.05, 0.05]);
  if (dist() < 0.03) {
    if (material() === 17 && q < 0.1) { paint(abs(q + 0.08 - 0.3 * p * p) - 0.075, 22); paint(abs(q + 0.08 - 0.3 * p * p) - 0.02 + (sin(p * 40) > 0 ? 0 : 0.1), 17); }
    if (material() === 12 && q > 0.2 && r > 0.15) { const u = p + 0.1, v = q - 0.36; paint(disc(u - 0.02, v + 0.05, 0.14, 0.09), 14); paint(disc(u - 0.02, v + 0.06, 0.11, 0.06), 16); paint(line(abs(u), v, 0.05, 0.08, 0.17, 0.1, 0.022), 15); }
    if (material() === 23) paint(sin((p + q) * 60) - 0.3, 3);
  }
  // The forearm, a big box, tipped to the right.
  const u = (p - 0.44) * 0.94 + (q - 0.42) * 0.34, v = (q - 0.42) * 0.94 - (p - 0.44) * 0.34, n = r - 0.14;
  add(box(u, v, n, 0.19, 0.29, 0.18, 0.05), 21);
  if (material() === 21 && dist() < 0.03) { const e = hypot(u, v - 0.08), g = atan2(u, v - 0.08) / 1.2566, l = (g - round(g)) * 1.2566; paint(max(e * cos(l) * 0.6 + abs(e * sin(l)) * 0.8 - 0.075, -n), 20); paint(abs(v + 0.12) - 0.014, 20); }
  add(ring(p + 0.04, q - 0.82, r + 0.12, 0.12, 0.05), 2); add(ring(p - 0.56, r - 0.2, q - 0.02, 0.1, 0.045), 2);
};
// Robin: long black hair with glasses pushed up, an orange dress, and hands sprouting all round her from a purple whirl.
const h41Robin = (p, q, r) => {
  h41Eggs(p, q, r, [12, 0.02, 0.42, 0.14, 0.23, 0.23, 0.2, 13, 0.04, 0.44, 0.0, 0.31, 0.32, 0.22, 17, -0.1, 0.02, 0.16, 0.26, 0.17, 0.17, 17, 0.02, -0.22, 0.26, 0.28, 0.14, 0.2, 12, 0.08, 0.14, 0.18, 0.15, 0.1, 0.1, 12, -0.02, 0.06, 0.34, 0.08, 0.06, 0.06]);
  h41Rods(p, q, r, [13, 0.26, 0.4, 0.06, 0.36, 0.02, 0.18, 0.13, 0.08, 18, 0.18, 0.1, 0.14, 0.38, -0.08, 0.26, 0.09, 0.08, 12, -0.2, 0.08, 0.26, 0.04, 0.12, 0.34, 0.055, 0.05, 17, -0.14, -0.24, 0.32, -0.3, -0.38, 0.38, 0.1, 0.07, 18, 0.14, -0.24, 0.32, 0.32, -0.3, 0.36, 0.1, 0.08]);
  if (material() === 17 && dist() < 0.03) paint(sin(p * 34 + 2 * sin(q * 20)) - 0.55, 22);
  if (r > 0.12) add(max(egg(p - 0.02, q - 0.45, r - 0.14, 0.26, 0.25, 0.21), 0.6 - 0.35 * abs(p - 0.02) - 0.9 * max(0, abs(p - 0.02) - 0.16) * 3 - q), 13);
  h41Look(p - 0.02, q + 0.04, r, 3, 0.02);
  h41Eggs(p, q, r, [20, -0.1, 0.68, 0.22, 0.1, 0.06, 0.05, 20, 0.14, 0.67, 0.22, 0.1, 0.06, 0.05]);
  add(limb(p, q, r, -0.2, 0.66, 0.17, 0.24, 0.65, 0.17, 0.035, 0.035), 14);
};
const h41Hands = (x, y, z) => {
  const a = atan2(y, x), s = PI / 4.5, i = round(a / s), b = i * s, e = hypot(x, y), u = e * cos(a - b), v = e * sin(a - b), t = 0.88 + 0.4 * h41Back(cos(b), sin(b)) + 0.05 * sin(i * 5);
  add(limb(u, v, z, 0.78, 0, 0.7, 0.72, 0, t, 0.07, 0.065), 12);
  add(egg(u - 0.7, v, z - t - 0.07, 0.06, 0.11, 0.11), 12);
  const w = every(v, 4, 0.06); add(limb(u, w, z, 0.7, 0, t + 0.12, 0.62, 0, t + 0.27 - 3 * v * v, 0.034, 0.028), 12); add(limb(u, v, z, 0.7, 0.07, t + 0.04, 0.64, 0.18, t + 0.13, 0.035, 0.03), 12);
};
// Brook: a skeleton with a big black afro and a gold crown, an orange feather boa and a green coat, among ghost fire and ghostly skulls.
const h41Brook = (p, q, r) => {
  const d0 = ball(p, q - 0.46, r + 0.04, 0.36); add(d0 < 0.1 ? (d0 - 0.03 * noise(p * 14, q * 14, r * 14, 4)) * 0.85 : d0 - 0.03, 13);
  h41Eggs(p, q, r, [14, 0, 0.47, 0.26, 0.23, 0.19, 0.16, 17, 0.04, 0.02, 0.1, 0.24, 0.2, 0.17, 11, 0.46, 0.18, 0.12, 0.14, 0.14, 0.13, 11, 0.58, -0.02, 0.2, 0.11, 0.11, 0.1, 21, 0.02, -0.1, 0.36, 0.16, 0.13, 0.05]);
  h41Rods(p, q, r, [
    14, 0, 0.37, 0.29, 0, 0.29, 0.31, 0.13, 0.11, 21, 0.1, 0.0, 0.38, 0.4, 0.14, 0.34, 0.03, 0.03, 18, -0.12, -0.2, 0.2, -0.34, -0.3, 0.36, 0.09, 0.08, 18, 0.12, -0.2, 0.2, 0.34, -0.28, 0.36, 0.09, 0.08, 17, -0.18, 0.08, 0.14, -0.3, -0.08, 0.26, 0.09, 0.07, 17, 0.2, 0.08, 0.14, 0.34, -0.04, 0.26, 0.09, 0.07,
    15, 0.02, -0.18, 0.3, 0.0, -0.44, 0.38, 0.05, 0.05,
  ]);
  const b = min(limb(p, q, r, -0.18, 0.24, 0.24, -0.42, 0.06, 0.24, 0.1, 0.1), limb(p, q, r, -0.42, 0.06, 0.24, -0.46, -0.14, 0.32, 0.1, 0.08)); add(b < 0.08 ? (b - 0.05 * noise(p * 16, q * 16, r * 16, 6)) * 0.75 : b - 0.04, 22);
  if (dist() < 0.03) {
    if (material() === 14 && r > 0.1) { const a = abs(p), v = q - 0.46; paint(disc(a - 0.095, v - 0.01, 0.068, 0.068), 15); paint(disc(p, v + 0.075, 0.022, 0.03), 15); paint(max(abs(v + 0.15) - 0.01, a - 0.09), 15); paint(max(abs(every(p, 4, 0.045)) - 0.008, abs(v + 0.15) - 0.035), 15); }
    if (material() === 11) { const u = p - (q > 0.08 ? 0.46 : 0.58), v = q - (q > 0.08 ? 0.18 : -0.02); paint(disc(abs(u) - 0.05, v - 0.01, 0.034, 0.042), 9); paint(max(abs(v + 0.08) - 0.012, abs(u) - 0.05), 9); }
  }
  // The crown sits on the hair, a red band under it.
  const e = hypot(p, r - 0.0), a = atan2(p, r), k = abs(((a * 1.2732 + 8.5) % 1) - 0.5) * 2;
  add(max(abs(e - 0.2 - 0.3 * (q - 0.76)) - 0.022, abs(q - 0.83) - 0.09, q - 0.8 - 0.14 * k) * 0.8, 19);
  h41Eggs(p, q, r, [16, -0.08, 0.72, 0.25, 0.08, 0.045, 0.05, 16, 0.08, 0.72, 0.25, 0.08, 0.045, 0.05]);
};

/** The two caps without a scene share a hull: a pale frame, on each side two red panels with a gilt mark. */
const h41Hull = (x, y, z, z0, z1, top, claw) => {
  const t = clamp(z / z1), w = 1.02 + (top - 1.02) * t, ax = abs(x), ay = abs(y), side = ax > ay, s = side ? (x > 0 ? y : -y) : (y < 0 ? x : -x);
  const o = rect(x, y, w, w, 0.16) * 0.9;
  add(smax(o, z - z1, 0.08), 1);
  if (material() !== 1 || dist() > 0.05) return;
  const k = 1 / (1 - (1 - top / 1.02) * t), u = s * k, a = abs(u) - 0.42, v = z - (z0 + z1) / 2 - 0.02, h = (z1 - z0) / 2 - 0.07, d = rect(a, v, 0.27, h, 0.05);
  sink(d, 0.03, 0, 0.02);
  if (!claw) { raise(hypot(a + 0.04, v + 0.02) - 0.05, 0.05, 2); return; }
  if (u < 0) { paint(min(disc(a, v + 0.06, 0.1, 0.08), hypot(abs(a) - 0.05, v - 0.08) - 0.035, hypot(abs(a) - 0.12, v - 0.03) - 0.03), 2); }
  else paint(max(abs(every(a + v * 0.4, 3, 0.1)) - 0.034, abs(v) - 0.13), 2);
};
// The crew's flag as a cap: planks at the foot, red panels above, on top a blue disc with a skull in a straw hat over crossed bones.
const h41Flag = (x, y, z) => {
  begin();
  h41Hull(x, y, z, 0.32, 1.0, 0.74, false);
  const ax = abs(x), ay = abs(y), side = ax > ay, s = side ? y : x, o = rect(x, y, 1.06 - 0.08 * z, 1.06 - 0.08 * z, 0.18);
  { const f = every(s, 13, 0.16), n = round(s / 0.16), d = smax(o, z - 0.3 - 0.02 * sin(n * 3), 0.03); add(d < 0.06 ? d + 0.025 * smooth(0.05, 0.078, abs(f)) + 0.012 * sin(s * 50 + 2 * sin(z * 9)) : d, 8); if (material() === 8 && abs(f) > 0.066) paint(-1, 9); }
  if (z > 0.7) {
    x /= 0.88; y /= 0.88; z -= 0.08;
    const ax = abs(x), ay = abs(y), e = hypot(x, y);
    add(smax(e - 0.77, abs(z - 0.93) - 0.08, 0.04), 3);
    const g = min(line(ax, ay, 0, 0, 0.62, 0.62, 0.05), hypot(ax - 0.73, ay - 0.63) - 0.075, hypot(ax - 0.63, ay - 0.73) - 0.075);
    const k = min(disc(x, y + 0.02, 0.41, 0.34), rect(x, y + 0.38, 0.25, 0.14, 0.06));
    const b = min(rect(x, y - 0.25, 0.56, 0.055, 0.04), max(disc(x, y - 0.27, 0.36, 0.34), 0.27 - y));
    add(smax(min(g - 0.045, k - 0.05, b - 0.05), abs(z - 1.0) - 0.06, 0.02), 4);
    add(smax(g, abs(z - 1.04) - 0.06, 0.03), 5);
    add(smax(k, abs(z - 1.05) - 0.08, 0.04), 5);
    if (material() === 5 && dist() < 0.04 && k < 0.02) {
      paint(disc(ax - 0.17, y + 0.05, 0.115, 0.125), 4); paint(disc(ax - 0.03, y + 0.2, 0.026, 0.036), 4);
      paint(max(min(abs(y + 0.38) - 0.016, abs(every(x, 4, 0.11)) - 0.014), rect(x, y + 0.38, 0.22, 0.095, 0.02)), 4);
    }
    add(smax(max(disc(x, y - 0.27, 0.36, 0.34), 0.25 - y), z - 1.2, 0.08), 6); if (material() === 6 && y < 0.4) paint(-1, 7);
    add(smax(rect(x, y - 0.25, 0.56, 0.055, 0.04), z - 1.18, 0.03), 6);
  }
  return max(dist(), -z);
};
// The ship's figurehead: a round lion like a sun, looking up out of a studded wooden ring, with four pairs of white knobs at the corners.
const h41Sunny = (x, y, z) => {
  begin();
  h41Hull(x, y, z, 0.12, 0.8, 0.66, true);
  if (z > 0.55) {
    const ax = abs(x), ay = abs(y), e = hypot(x, y), a = atan2(y, x);
    // Knobs: two lobes on a stub.
    const m = (ax + ay) * 0.7071, n = abs(ax - ay) * 0.7071;
    melt(limb(m, n, z, 0.62, 0, 0.78, 0.86, 0, 0.82, 0.12, 0.12), 0.05, 1); melt(ball(m - 0.9, n - 0.13, z - 0.86, 0.15), 0.05, 1);
    add(smax(e - 0.62 - 0.05 * sin(z * 30), abs(z - 0.88) - 0.1, 0.05), 8);
    const i = round(a / 0.5236), b = i * 0.5236;
    add(ball(x - 0.56 * cos(b), y - 0.56 * sin(b), z - 0.98, 0.05), 2);
    // Mane: curved flames all round, then the ball of the head with muzzle and eyes turned to the sky.
    const j = round(a / 0.6981), c = j * 0.6981, u = e * cos(a - c), v = e * sin(a - c);
    add(min(limb(u, v, z, 0.3, 0, 1.06, 0.56, 0.02, 1.1, 0.2, 0.15), limb(u, v, z, 0.56, 0.02, 1.1, 0.86, 0.14, 1.28, 0.15, 0.015)) * 0.85, 4);
    add(ball(x, y, z - 1.2, 0.48), 3);
    add(egg(x, y - 0.08, z - 1.6, 0.33, 0.29, 0.18), 5);
    add(egg(x, y - 0.27, z - 1.73, 0.12, 0.08, 0.07), 7);
    add(egg(ax - 0.4, y - 0.04, z - 1.45, 0.13, 0.15, 0.12), 6);
    if (dist() < 0.03) { if (material() === 5) paint(min(max(ax - 0.018, y - 0.2, 0.0 - y), line(ax, y, 0, 0.0, 0.18, -0.1, 0.02)), 7); if (material() === 6) paint(hypot(ax - 0.42, y - 0.05) - 0.075, 7); }
  }
  return max(dist(), -z);
};

model('e18454d7', 'Dwarf Factory', 'One Piece', 'body plank rail stud mark badge emblem glass floor fx fxb fxc skin hair eye ink mouth coat pants hat hatb prop propb propc', {
  plank: 'body', fxb: 'fx', fxc: 'fxb', mark: 'emblem', hatb: 'hat', propb: 'prop', propc: 'propb', pants: 'coat',
}, h41Crew(0, (x, y, z) => h41Puffs(x, y, z, 15, 0.74, 0.4, 9), h41Luffy), {
  step: 0.6, defaults: { rail: '#3a383e', stud: '#a8a8b0', emblem: '#e8e6e4', badge: '#4c5464', glass: '#c4beba', eye: '#f4f2ee', ink: '#1e1a1e', skin: '#f0bc94', mouth: '#c83440' },
  shapes: {
    zoro: { map: h41Crew(1, (x, y, z) => h41Strands(x, y, z, 0.74, 0.5, 20, 3, 9, 10, 11), h41Zoro), of: (name, at) => at === 2 },
    nami: { map: h41Crew(2, (x, y, z) => { const a = h41Puffs(x, y, z, 14, 0.74, 0.34, 9); if (material() === 9 && dist() < 0.03) paint(abs(z - 0.86 - 0.34 * h41Back(x, y) - 0.09 * sin(a * 13)) - 0.03, 10); }, h41Nami), of: (name, at) => at === 3 },
    usopp: { map: h41Crew(3, (x, y, z) => h41Strands(x, y, z, 0.74, 0.2, 24, 13, 10, 11, 9), h41Usopp), of: (name, at) => at === 4 },
    sanji: { map: h41Crew(4, (x, y, z) => h41Flames(x, y, z, 15, 0.76, 0.42, 9, 10, 11), h41Sanji), of: (name, at) => at === 5 },
    chopper: { map: h41Crew(5, (x, y, z) => { const a = h41Puffs(x, y, z, 16, 0.74, 0.34, 9); if (material() === 9 && dist() < 0.03) paint(0.55 - sin(a * 11) * sin(z * 30), 10); }, h41Chopper), of: (name, at) => at === 6 },
    sabo: { map: h41Crew(1, (x, y, z) => h41Strands(x, y, z, 0.72, 0.55, 36, 5, 9, 10, 11), h41Sabo), of: (name, at) => at === 8 },
    ace: { map: h41Crew(8, (x, y, z) => h41Flames(x, y, z, 18, 0.76, 0.42, 9, 10, 11), h41Ace), of: (name, at) => at === 9 },
    jinbe: { map: h41Crew(6, (x, y, z) => h41Strands(x, y, z, 0.72, 0.55, 34, 3, 9, 10, 11), h41Jinbe), of: (name, at) => at === 10 },
    franky: { map: h41Crew(8, (x, y, z) => h41Puffs(x, y, z, 14, 0.74, 0.3, 9), h41Franky), of: (name, at) => at === 11 },
    robin: { map: h41Crew(9, (x, y, z) => { h41Strands(x, y, z, 0.78, 0.4, 24, 4, 9, 10, 11); h41Hands(x, y, z); }, h41Robin), of: (name, at) => at === 12 },
    brook: { map: h41Crew(7, (x, y, z) => h41Flames(x, y, z, 12, 0.76, 0.34, 9, 10, 11), h41Brook), of: (name, at) => at === 13 },
    flag: { map: h41Flag, of: (name, at) => at === 0 }, sunny: { map: h41Sunny, of: (name, at) => at === 7 },
  },
});

// --- Amano Studio: Topre Sets & Misc. ------------------------------------------------------------------
// Blank resin keys for Topre boards, sold as whole sets. Each colorway is one key of its set: a narrow top set towards the
// back, a trough running front to back, straight walls.

const h43Key = (x, y, z) => {
  const t = clamp(z / 1.08), r = 0.09 + 0.04 * t, a = abs(x) - 1 + 0.37 * t + r, b = abs(y - 0.08 * t) - 1 + 0.27 * t + r, u = x / 0.63;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  return smax(smax(side, z - 1.08 - 0.04 * y + 0.075 * (1 - min(1, u * u)), 0.05), -z, 0.04);
};
const h43Lid = (x, y) => rect(x, y - 0.09, 0.565, 0.665, 0.1);

// A see-through key: the round foot of the switch shows as a dark spot in the top, and the thick rim at the foot is paler.
const h43Stem = (x, y, z) => {
  begin();
  add(h43Key(x, y, z), 0);
  if (z < 0.15) paint(-1, 2);
  if (z > 0.9) { paint(h43Lid(x, y), 1); paint(hypot(x, y - 0.06) - 0.29, 3); paint(hypot(x, y - 0.06) - 0.18, 4); }
  return dist();
};

// The Fn key of a set: a round fingertip hollow pressed into the top.
const h43Fn = (x, y, z) => {
  begin();
  add(h43Key(x, y, z), 0);
  if (z > 0.8) carve(egg(x, y - 0.06, z - 1.05, 0.33, 0.33, 0.13), 0.012);
  paint(0.96 - z, 1);
  return dist();
};

// Layers poured one over the other: the lower one comes up through the top as a half moon at the back, with a line round it.
const h43Moon = (cy, r, w) => (x, y, z) => {
  begin();
  add(h43Key(x, y, z), 0);
  if (z > 0.9) { paint(h43Lid(x, y), 1); const d = hypot(x - 0.04, y - cy) - r, l = h43Lid(x, y); paint(max(d - w, l), 6); paint(max(d, l), 5); }
  return dist();
};

// Tiger stripes painted from the back of the top down over the front.
const h43Stripes = traced([
  0, 7, [-0.38, 0.66, -0.28, 0.49, -0.21, 0.3, -0.16, 0.34, -0.1, 0.56, -0.24, 0.7],
  0, 7, [-0.02, 0.62, -0.01, 0.5, -0.12, 0.32, -0.06, 0.32, 0.14, 0.48, 0.16, 0.66],
  0, 7, [-0.29, 0.19, -0.38, -0.17, -0.44, -0.44, -0.52, -0.8, -0.36, -0.8, -0.22, -0.38, -0.21, -0.11, -0.21, 0.22],
  0, 7, [0.34, 0.7, 0.36, 0.48, 0.38, 0.26, 0.46, 0.08, 0.51, 0.1, 0.52, 0.31, 0.54, 0.52, 0.54, 0.7],
  0, 7, [0.18, 0.21, 0.24, -0.05, 0.2, -0.3, 0.05, -0.8, 0.22, -0.8, 0.37, -0.27, 0.4, 0.02, 0.27, 0.25],
  0, 7, [0, -0.13, -0.07, -0.39, -0.1, -0.67, -0.02, -0.64, 0.1, -0.34, 0.11, -0.09],
  0, 7, [0.51, 0.06, 0.5, -0.14, 0.45, -0.44, 0.52, -0.43, 0.62, -0.1, 0.62, 0.12],
  1, 7, [-0.5, -0.2, -0.36, -0.2, -0.36, 0.14, -0.42, 0.42, -0.48, 0.12],
  1, 7, [0.04, -0.2, 0.2, -0.2, 0.18, 0.16, 0.1, 0.5, 0.04, 0.14],
  1, 7, [-0.22, 0.02, -0.12, -0.04, -0.12, 0.16, -0.17, 0.32],
  1, 7, [0.38, -0.04, 0.5, 0, 0.47, 0.2, 0.42, 0.36],
]);

model('b94c1f72', 'Amano Studio', 'Topre Sets & Misc.', 'body top foot stem core back band stripe', { top: 'body', foot: 'body', stem: 'top', core: 'stem', back: 'body', band: 'back', stripe: 'body' }, (x, y, z) => {
  begin();
  add(h43Key(x, y, z), 0);
  paint(0.96 - z, 1);
  return dist();
}, {
  step: 0.85,
  shapes: {
    stem: { map: h43Stem, step: 0.85, of: (name, at) => [7, 8, 9, 18, 19, 20, 21, 22, 23, 24, 25, 33, 44, 47, 56].includes(at) },
    fn: { map: h43Fn, step: 0.8, of: (name, at) => [26, 35, 36, 37, 46, 55, 57].includes(at) },
    // Rocket Pop: blue below, a white line, red on top
    pop: { map: h43Moon(0.95, 0.78, 0.09), step: 0.85, of: (name, at) => at === 50 },
    // Das Stout: dark beer coming up through the head
    stout: { map: h43Moon(0.8, 0.42, 0), step: 0.85, of: (name, at) => at === 51 },
    // Kandy Kernel: yellow, orange and white like a piece of candy corn
    corn: { map: h43Moon(1.0, 0.72, 0.36), step: 0.85, of: (name, at) => at === 52 },
    tiger: { map: (x, y, z) => { begin(); add(h43Key(x, y, z), 0); if (dist() < 0.05) { onKey(x, y - 0.04, z, 0.66, 1.08); h43Stripes(x, y, z); } return dist(); }, step: 0.85, of: (name, at) => at === 41 },
  },
});

// === Resin Party's keys for Topre boards ============================================================================
// One key for all three kinds of set: a wide foot, straight sides, a small top set a little back, hollowed from left to right.
// Parts by number: 0 body, 1 top, 2 edge, 3 core, 4 stem (or homing bar), 5 spot, 6 dot, 7 leaf, 8 bud, 9 petal.

let h44R = 0, h44S = 0, h44A = 0, h44B = 0, h44W = 0; // height over the top, distance outside the walls, over the side and front planes, y on the leaning key

const h44Key = (x, y, z) => {
  const t = clamp(z), r = 0.1 + 0.04 * t, u = x / 0.64;
  h44W = y - 0.1 * t; h44A = abs(x) - 1 + 0.36 * t; h44B = abs(h44W) - 1 + 0.32 * t;
  h44S = (hypot(max(h44A + r, 0), max(h44B + r, 0)) + min(max(h44A, h44B) + r, 0) - r) * 0.94;
  h44R = z - 1 - 0.06 * h44W + 0.09 * (1 - min(1, u * u));
  return smax(smax(h44S, h44R * 0.96, 0.08), -z, 0.04);
};

/** The key with something painted on it. */
const h44Cap = (skin, bar = false) => (x, y, z) => {
  begin();
  add(h44Key(x, y, z), 0);
  if (dist() < 0.05) skin(x, y, z);
  if (bar) add(limb(x, y, z, -0.15, -0.44, 0.905, 0.15, -0.44, 0.905, 0.036), 4);
  return dist();
};

/** Across and along of faces.js for this key. */
const h44Face = (x, y, z) => { const t = clamp(z); return onKey(x, h44W * (1 - 0.36 * t) / (1 - 0.32 * t) + 0.04 * t, z, 0.64, 1, z - h44R - 0.05); };

const h44Top = (inset = 0.03) => paint(max(-0.05 - h44R, h44S + inset), 1);

// One resin all through.
const h44Plain = () => { paint(-1, 2); h44Top(); };

// Cloudy resin: the hollow over the stem shows as a soft dark round in the frosted top.
const h44Core = (x, y, z) => {
  h44Top();
  paint(max(-0.05 - h44R, hypot(x, h44W - 0.02) - 0.27 + 0.2 * (noise(x * 24, y * 24, 3, 5) - 0.5)), 3);
};

// Clear resin: the round stem shows as rings through the top and as bows through the sides, the hollow foot as a line below.
const h44Stem = (x, y, z) => {
  h44Top();
  const w = h44W;
  if (h44R > -0.05) {
    const r = hypot(x, w - 0.02);
    paint(abs(r - 0.4) - 0.028, 4); paint(r - 0.25, 3); paint(r - 0.1, 4);
  } else {
    const q = abs(w) > abs(x) ? x : w, d = hypot(q, (0.98 - z) * 1.25);
    paint(abs(d - 0.46) - 0.035, 4); paint(abs(z - 0.2) - 0.025, 2); paint(max(-h44A - 0.045, -h44B - 0.045), 2);
  }
};

// Bright or drawn edges: a line round the top, thinner ones down the corners. gap breaks the lines, foot adds one along the bottom.
const h44Rim = (wide, corner, gap = 0, foot = 0) => (x, y, z) => {
  h44Top();
  const n = noise(x * 7 + 3, y * 7, z * 7, 4);
  if (n < gap) return;
  const w = wide * (0.6 + 0.8 * n);
  paint(max(-w - h44R, -w - h44S), 2);
  if (corner) paint(max(-corner - h44A, -corner - h44B), 2);
  if (foot) paint(z - foot, 2);
};

// Leaf metal strewn under the top, in light and dark crumbs.
const h44Leaf = (x, y) => {
  h44Top();
  if (h44R < -0.05) return;
  const w = h44W, zone = rect(x, w, 0.54, 0.6, 0.1) + 0.3 * (noise(x * 4, w * 4, 1, 9) - 0.5), n = noise(x * 12, w * 12, 2, 6);
  if (zone < 0 && n > 0.47) paint(-1, noise(x * 14 + 3, w * 14, 5, 8) > 0.46 ? 5 : 6);
  else if (n < 0.36) paint(hypot(x, w) - 0.4, 3);
};

// Clear resin with clouds of a second color in it, over the rings of the stem.
const h44Cloud = (x, y, z) => {
  h44Stem(x, y, z);
  const a = noise(x * 2.6 + 4, y * 2.6, z * 2.6, 7), n = noise(x * 3 + 3 * a, y * 3 + 2 * a, z * 3, 12);
  if (z > 0.25 && n > 0.54) paint(-1, n > 0.61 ? 5 : 6);
};

// Copper gone green: blots of verdigris, most of them on the walls.
const h44Patina = (x, y, z) => {
  h44Top();
  const top = h44R > -0.05, n = noise(x * 7 + 1, y * 7, z * 7 + 2, 3) * 0.7 + noise(x * 15, y * 15, z * 15, 8) * 0.3;
  if (n > (top ? 0.7 : 0.6)) paint(-1, 5); else if (n < 0.33) paint(-1, 6);
  paint(max(-0.04 - h44R, -0.04 - h44S), 2);
};

// Leopard skin: broken dark rings round a brown middle, laid out face by face.
const h44Rings = [
  [-0.42, 0.42, 0.17, 1, 0.03, 0.46, 0.13, 3, 0.45, 0.34, 0.17, 5, -0.18, 0.04, 0.15, 2, 0.24, -0.04, 0.15, 0, -0.5, -0.26, 0.13, 4, 0.02, -0.42, 0.16, 6, 0.48, -0.42, 0.15, 2],
  [-0.38, 0.2, 0.13, 0, 0.08, 0.26, 0.15, 4, 0.47, 0.2, 0.12, 2, -0.16, 0.56, 0.13, 5, 0.3, 0.62, 0.14, 1, -0.48, 0.74, 0.13, 3, 0.04, 0.9, 0.13, 2, 0.52, 0.92, 0.11, 0],
];
const h44Leopard = (x, y, z) => {
  const f = h44Face(x, y, z), L = h44Rings[f ? 1 : 0], u = f === 4 || f === 2 ? -across() : across(), v = along(), o = 0.06 * (noise(x * 8, y * 8, z * 8, 2) - 0.5);
  for (let i = 0; i < L.length; i += 4) {
    const p = u - L[i], q = v - L[i + 1], r = hypot(p, q * 1.15) + o, R = L[i + 2];
    if (r < R) paint(-1, r < R * 0.46 || (r < R && cos(atan2(q, p) - L[i + 3]) > 0.86) ? 6 : 5);
  }
};

// Grapes: lilac berries and a green leaf over a round clear window in purple glitter.
const h44Berries = [-0.21, 0.17, -0.07, 0.2, 0.08, 0.2, 0.22, 0.16, -0.2, 0.02, -0.06, 0.05, 0.09, 0.05, 0.21, 0.01, -0.13, -0.11, 0.02, -0.1, 0.15, -0.13, -0.06, -0.25, 0.08, -0.25, 0.01, -0.38];
const h44Grape = (x, y, z) => {
  h44Top();
  if (h44Face(x, y, z)) return;
  const u = across(), v = along();
  paint(hypot(u, v + 0.08) - 0.5 + 0.16 * (noise(x * 12, y * 12, 1, 3) - 0.5), 3);
  for (let i = 0; i < 28; i += 2) paint(hypot(u - h44Berries[i], v - h44Berries[i + 1]) - 0.105, 6);
  for (let i = 0; i < 28; i += 2) paint(hypot(u - h44Berries[i] + 0.01, v - h44Berries[i + 1] - 0.01) - 0.066, 5);
  paint(poly(u, v, [-0.17, 0.44, -0.02, 0.38, 0.05, 0.48, 0.09, 0.36, 0.17, 0.31, 0.05, 0.2, -0.04, 0.12, -0.1, 0.24, -0.2, 0.3]), 7);
};

// Two resins poured side by side, meeting along a wavy slant.
const h44Halves = (x, y, z) => {
  h44Top();
  const d = 0.8 * x + 0.5 * y - 0.02 + 0.55 * (noise(x * 2.4, y * 2.4, z * 2.4, 6) - 0.5) + 0.12 * (noise(x * 8, y * 8, z * 8, 6) - 0.5);
  if (d > 0) paint(-1, 5);
};

// A drawing traced from the photo, over one of the skins above.
const h44Drawn = (art, under = h44Plain, rough = 0) => (x, y, z) => { under(x, y, z); h44Face(x, y, z); art(x, y, z, rough); };

// Dried flowers laid under the top: a green tuft with a curl, dark leaves, small pale buds.
const h44FloraTop = traced([
  0, 5, [-0.46, 0.5, -0.4, 0.44, -0.5, 0.32, -0.58, 0.12, -0.54, -0.1, -0.6, -0.12, -0.65, 0.12, -0.58, 0.36],
  0, 6, [0.01, -0.04, 0.06, -0.25, 0.16, -0.45, 0.12, -0.64, -0.01, -0.66, -0.12, -0.62, -0.12, -0.41, -0.13, -0.15],
  0, 9, [0.13, 0.43, 0.27, 0.44, 0.37, 0.33, 0.42, 0.09, 0.42, -0.22, 0.33, -0.31, 0.24, -0.14, 0.13, -0.11, -0.03, -0.19, -0.14, -0.12, -0.2, 0.08, -0.15, 0.29, 0.01, 0.42],
  0, 7, [-0.1, 0.15, -0.29, 0.27, -0.46, 0.39, -0.52, 0.28, -0.35, 0.13, -0.13, 0.05],
  0, 7, [-0.13, 0.11, -0.4, 0.13, -0.62, 0.15, -0.65, -0.01, -0.42, -0.03, -0.14, 0],
  0, 7, [-0.15, 0.06, -0.4, -0.04, -0.59, -0.14, -0.58, -0.27, -0.38, -0.18, -0.14, -0.04],
  0, 7, [-0.24, 0.05, -0.09, -0.02, 0.09, -0.01, 0.1, 0.07, -0.07, 0.09, -0.2, 0.17],
  0, 8, [0.33, 0.33, 0.28, 0.33, 0.25, 0.37, 0.26, 0.44, 0.29, 0.48, 0.34, 0.49, 0.36, 0.44, 0.36, 0.38],
  0, 8, [0.34, 0.11, 0.3, 0.11, 0.26, 0.16, 0.27, 0.23, 0.31, 0.28, 0.35, 0.28, 0.39, 0.23, 0.38, 0.16],
  0, 8, [0.37, -0.12, 0.32, -0.13, 0.29, -0.08, 0.29, -0.01, 0.33, 0.04, 0.38, 0.05, 0.41, 0, 0.4, -0.07],
  0, 8, [0.16, 0.22, 0.12, 0.22, 0.09, 0.26, 0.09, 0.32, 0.12, 0.36, 0.16, 0.36, 0.19, 0.32, 0.19, 0.26],
  0, 8, [0.19, -0.01, 0.15, -0.01, 0.12, 0.04, 0.13, 0.1, 0.16, 0.15, 0.2, 0.15, 0.23, 0.1, 0.22, 0.04],
  0, 8, [0.4, -0.29, 0.36, -0.29, 0.33, -0.25, 0.33, -0.19, 0.36, -0.14, 0.41, -0.14, 0.43, -0.18, 0.43, -0.24],
]);

// Cow hide, white on black; the right and the back carry on from the top.
const h44MooSkin = traced([
  0, 5, [-0.67, 0.26, -0.29, 0.46, -0.12, 0.2, 0.12, 0.46, 0.19, 0.79, 0.71, 0.75, 0.8, 0.46, 0.69, -0.02, 0.41, -0.33, 0.3, -0.8, -0.13, -0.79, 0.17, -0.43, 0.11, -0.19, -0.23, -0.13, -0.46, -0.1, -0.64, -0.28],
  0, 0, [0.37, 0.51, 0.7, 0.43, 0.54, 0.09, 0.27, -0.09, 0.18, 0.12],
  1, 5, [0.01, -0.02, 0.65, -0.06, 0.8, 0.29, 0.8, 0.89, 0.61, 0.74, 0.45, 0.93, 0.41, 0.79, 0.48, 0.53, 0.31, 0.31, 0.09, 0.28],
  1, 5, [-0.22, 0.56, -0.02, 0.76, 0.22, 1, 0.46, 1, 0.7, 1.02, 0.68, 1.13, -0.35, 1.22, -0.28, 0.85],
  2, 5, [-0.27, -0.11, 0.34, -0.07, 0.18, 0.51, 0.32, 0.83, 0.43, 1.19, 0.2, 1.22, -0.08, 1.13, 0.01, 0.78, -0.17, 0.44],
  4, 5, [-0.08, -0.12, 0.2, -0.12, 0.3, 0.2, 0.16, 0.45, 0.3, 0.7, 0.72, 0.8, 0.72, 1.2, 0.2, 1.2, 0.02, 0.9, -0.12, 0.6, -0.4, 0.62, -0.72, 0.9, -0.72, 0.3, -0.4, 0.34, -0.12, 0.24],
  4, 5, [0.5, -0.12, 0.72, -0.12, 0.72, 0.4, 0.56, 0.32],
  3, 5, [-0.7, -0.12, -0.2, -0.12, -0.24, 0.3, -0.05, 0.6, -0.3, 0.8, -0.2, 1.2, -0.6, 1.2, -0.55, 0.7, -0.72, 0.5],
  3, 5, [0.25, 0.4, 0.5, 0.3, 0.72, 0.5, 0.72, 0.8, 0.45, 0.75, 0.3, 1.2, 0.1, 1.2, 0.2, 0.8],
]);

// Cow hide, brown on white; the left and the back carry on from the top.
const h44Moo2Skin = traced([
  0, 5, [-0.33, 0.11, -0.1, 0.21, 0.03, 0.14, -0.11, -0.1, -0.34, -0.19, -0.43, -0.1],
  0, 5, [0.27, 0.02, 0.43, 0.19, 0.59, 0.11, 0.73, 0.09, 0.69, -0.72, 0.29, -0.73, 0.28, -0.51, 0.39, -0.25],
  0, 5, [-0.29, -0.71, -0.09, -0.38, 0.04, -0.34, -0.01, -0.63],
  0, 5, [-0.62, 0.63, -0.33, 0.69, -0.35, 0.44, -0.64, 0.27, -0.71, 0.41],
  0, 5, [0.25, 0.54, 0.51, 0.66, 0.52, 0.5, 0.38, 0.37, 0.26, 0.38],
  1, 5, [0.31, -0.04, 0.67, -0.03, 0.68, 0.58, 0.62, 0.89, 0.31, 1.02, 0.04, 0.86, -0.02, 0.66, 0.19, 0.61, 0.36, 0.57, 0.38, 0.31],
  1, 5, [-0.38, -0.06, 0.04, -0.06, -0.06, 0.33, -0.3, 0.89, -0.42, 0.83, -0.43, 0.44],
  1, 5, [-0.76, -0.08, -0.56, -0.01, -0.58, 0.33, -0.73, 0.41, -0.6, 0.75, -0.6, 0.92, -0.8, 0.85],
  4, 5, [-0.72, -0.12, 0.08, -0.12, 0.02, 0.2, -0.24, 0.3, -0.2, 0.55, -0.42, 0.75, -0.72, 0.68],
  4, 5, [0.3, 0.3, 0.52, 0.22, 0.6, 0.5, 0.46, 0.86, 0.26, 0.92, 0.2, 0.6],
  2, 5, [0.72, -0.08, 0.5, 0.05, 0.52, 0.36, 0.72, 0.42], 2, 5, [0.72, 0.8, 0.5, 0.74, 0.52, 0.94, 0.72, 0.9],
  2, 5, [-0.72, -0.12, -0.24, -0.12, -0.2, 0.2, -0.36, 0.4, -0.3, 0.7, -0.52, 0.82, -0.72, 0.5],
  2, 5, [0.0, 0.42, 0.22, 0.4, 0.26, 0.7, 0.08, 0.92, -0.08, 0.76],
  3, 5, [0.72, -0.12, 0.3, -0.12, 0.34, 0.3, 0.5, 0.5, 0.72, 0.44], 3, 5, [0.0, 0.3, 0.2, 0.42, 0.14, 0.8, -0.1, 0.9, -0.24, 0.6, -0.16, 0.36],
  3, 5, [-0.52, -0.12, -0.24, -0.12, -0.3, 0.14, -0.48, 0.16], 3, 5, [-0.72, 0.5, -0.5, 0.56, -0.46, 0.86, -0.72, 0.9],
]);

// Blood over clear resin: the back half red, with drips running down two corners.
const h44VladBlood = traced([
  0, 5, [-0.73, 0.72, 0.73, 0.73, 0.74, 0.53, 0.52, 0.37, 0.57, 0.09, 0.19, 0.12, 0.02, 0.16, -0.04, -0.13, -0.43, -0.24, -0.46, -0.47, -0.58, -0.76, -0.78, -0.72],
  0, 5, [0.32, -0.51, 0.41, -0.43, 0.7, -0.48, 0.75, -0.74, 0.5, -0.73],
  1, 5, [-0.8, -0.08, -0.28, -0.12, -0.43, 0.35, -0.37, 0.9, -0.68, 1.23],
  1, 5, [0.45, -0.03, 0.71, -0.09, 0.69, 1.08, 0.44, 1.12, 0.53, 0.64],
  4, 5, [-0.65, -0.11, -0.51, 0.12, -0.49, 0.72, -0.56, 0.87, -0.66, 1.09, -0.79, -0.15],
  4, 5, [0.72, -0.14, 0.68, 1.12, 0.51, 1.07, 0.4, 0.64, 0.23, 0.04, 0.39, -0.15],
  2, 5, [0.72, -0.12, 0.72, 1.2, 0.5, 1.2, 0.44, 0.8, 0.2, 0.9, 0.04, 0.6, -0.2, 0.7, -0.4, 1.2, -0.72, 1.2, -0.72, -0.12],
  3, 5, [-0.72, -0.12, 0.72, -0.12, 0.72, 1.2, 0.4, 1.2, 0.3, 0.9, 0.1, 0.8, -0.08, 1.2, -0.72, 1.2],
]);

// Old copper: one crust of verdigris with a pale lip on the back left of the top.
const h44CopperRust = traced([
  0, 6, [-0.62, 0.51, -0.5, 0.69, -0.31, 0.57, -0.23, 0.34, -0.05, 0.11, 0.11, 0.14, 0.08, 0.4, 0.19, 0.48, 0.28, 0.27, 0.26, 0.06, 0.35, -0.18, 0.23, -0.4, 0.01, -0.38, -0.27, -0.32, -0.55, -0.39, -0.63, 0.1],
  0, 5, [-0.56, 0.41, -0.46, 0.57, -0.34, 0.44, -0.24, 0.2, -0.06, 0.03, 0.13, 0.08, 0.14, 0.36, 0.2, 0.38, 0.22, 0.01, 0.28, -0.18, 0.18, -0.32, -0.04, -0.29, -0.3, -0.26, -0.49, -0.25, -0.57, 0.1],
]);
const h44Crust = (x, y, z) => {
  h44Top(0.05);
  if (h44R > -0.05 && noise(x * 9, y * 9, 1, 5) > 0.55) paint(-1, 9);
  paint(max(-0.035 - h44R, -0.035 - h44S), 2);
};

const h44Of = (...l) => (name, at) => l.includes(at);

// --- Resin Party: Topre Mods ----------------------------------------------------------------------------------------
// The mod keys of a Topre board, cast in one resin a set. One plain key stands for the set, in its resin and with its pattern.

model('2702421a', 'Resin Party', 'Topre Mods', 'body top edge core stem spot dot leaf bud petal', { top: 'body', edge: 'body', core: 'top', stem: 'top', spot: 'body', dot: 'spot', leaf: 'spot', bud: 'spot', petal: 'spot' }, h44Cap(h44Plain), {
  shapes: {
    core: { map: h44Cap(h44Core), of: h44Of(5, 20) },
    stem: { map: h44Cap(h44Stem), of: h44Of(11, 12, 13, 15, 19, 21) },
    cloud: { map: h44Cap(h44Cloud), of: h44Of(18, 37, 38) },
    rim: { map: h44Cap(h44Rim(0.07, 0)), of: h44Of(6) },
    worn: { map: h44Cap(h44Rim(0.045, 0.03, 0.3)), of: h44Of(23) },
    glow: { map: h44Cap(h44Rim(0.03, 0.07, 0.3)), of: h44Of(16) },
    sketch: { map: h44Cap(h44Rim(0.06, 0.05, 0.36, 0.06)), of: h44Of(30) },
    leaf: { map: h44Cap(h44Leaf), of: h44Of(9, 10) },
    patina: { map: h44Cap(h44Patina), of: h44Of(17) },
    crust: { map: h44Cap(h44Drawn(h44CopperRust, h44Crust, 0.1)), of: h44Of(36) },
    leopard: { map: h44Cap(h44Leopard), of: h44Of(28) },
    grape: { map: h44Cap(h44Grape), of: h44Of(2) },
    flora: { map: h44Cap(h44Drawn(h44FloraTop, h44Plain, 0.06)), of: h44Of(1) },
    moo: { map: h44Cap(h44Drawn(h44MooSkin)), of: h44Of(25) },
    mootwo: { map: h44Cap(h44Drawn(h44Moo2Skin)), of: h44Of(26) },
  },
});

// --- Resin Party: Topre WASD ----------------------------------------------------------------------------------------
// Four plain keys for W, A, S and D on a Topre board. This is one of them.

model('2cf9b30', 'Resin Party', 'Topre WASD', 'body top edge core stem spot', { top: 'body', edge: 'body', core: 'top', stem: 'top', spot: 'body' }, h44Cap(h44Plain), {
  shapes: {
    core: { map: h44Cap(h44Core), of: h44Of(0, 1, 4, 5, 8) },
    stem: { map: h44Cap(h44Stem), of: h44Of(10) },
    blood: { map: h44Cap(h44Drawn(h44VladBlood, h44Stem)), of: h44Of(3) },
    halves: { map: h44Cap(h44Halves), of: h44Of(9) },
  },
});

// --- Resin Party: Topre F&J Homing Bars -----------------------------------------------------------------------------
// The F and J keys of a Topre board, plain but for the small bar the fingers feel for, low on the top. This is one of the two.

model('dee98f38', 'Resin Party', 'Topre F&J Homing Bars', 'body top edge core bar', { top: 'body', edge: 'body', core: 'top', bar: 'top' }, h44Cap(h44Plain, true), {
  shapes: {
    core: { map: h44Cap(h44Core, true), of: h44Of(1, 4) },
    rim: { map: h44Cap(h44Rim(0.07, 0), true), of: h44Of(5) },
  },
});

// --- plain resin keys ---------------------------------------------------------------------------
// A key whose top dips from side to side and climbs towards the back: `bow` draws the sides in, `r` rounds the corners.

const h45Key = (x, y, z, top, h, tip, bow, r, edge, dish) => {
  const q = clamp(z / h), t = q + bow * q * (1 - q), c = 0.1 + (r - 0.1) * q, w = y - 0.05 * t, k = 1 - (1 - top) * t;
  const a = abs(x) - k + c, b = abs(w) - k + c, side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - c) * 0.93;
  return smax(smax(side, (z - h - tip * w + dish * (1 - min(1, (x / top) ** 2))) * 0.97, edge), -z, 0.04);
};

/** Which face of that key a point is on; the top starts just over its rounded edge. */
const h45On = (x, y, z, top, h, tip, dish) => onKey(x, y, z, top, h, h + tip * y - dish * (1 - min(1, (x / top) ** 2)) - 0.05);

/** Uneven grain, to let two poured colors run into each other. */
const h45Grain = (x, y, z, w) => (noise(x * 27, y * 27, z * 27, 5) - 0.5) * w;

// Nightcaps' own key: medium tall, crisp edges, a clear dip.
const h45Night = (x, y, z) => { begin(); add(h45Key(x, y, z, 0.66, 1.02, 0.1, 0, 0.15, 0.07, 0.07), 0); return dist() < 0.05 && (h45On(x, y, z, 0.66, 1.02, 0.1, 0.07), true); };

// See-through resin: the hollow shows through the sides, the round mount through the top.
const h45Glass = (cone, stem, low) => (x, y, z) => {
  if (h45Night(x, y, z)) {
    const u = across(), v = along(), r = hypot(u, v + 0.04);
    if (face() === 0) {
      paint(rect(u, v, 0.57, 0.57, 0.1), 1);
      paint(max(r - 0.28, 0.1 - limb(u, v, 0, -0.08, 0.1, 0, 0.02, 0.0, 0, 0)), 4);
    } else {
      paint(rect(u, v - 0.6, 0.5, 0.35, 0.08), 3);
      if (cone) paint(max(abs(u) - 0.1 - 0.6 * (0.66 - v), v - 0.66, 0.24 - v), 7);
      if (low && face() === 1) paint(min(abs(hypot(u + 0.12, v - 0.62) - 0.24) - 0.03, hypot(u + 0.12, v - 0.62) - 0.1), 4);
      if (stem && face() === 1) paint(max(abs(u) - 0.05, v - 0.9), 4);
      paint(min(0.95 - v, max(v - 0.13, v - 0.09)), v < 0.5 ? 2 : 5);
    }
  }
  return dist();
};

// Pink glass whose frosted top is scored with a fine net.
const h45Net = (x, y, z) => {
  if (h45Night(x, y, z)) {
    const u = across(), v = along(), s = (t) => abs(t / 0.23 - round(t / 0.23)) * 0.23;
    if (face() === 0) { paint(rect(u, v, 0.57, 0.57, 0.1), 1); paint(max(rect(u, v, 0.53, 0.53, 0.1), min(s(u * 0.8 + v * 0.6), s(u * 0.8 - v * 0.6)) - 0.026), 10); }
    else { paint(v - 0.4, 6); paint(rect(u, v - 0.66, 0.5, 0.26, 0.06), 3); paint(0.96 - v, 5); }
  }
  return dist();
};

// Dark purple glass: light pools in the middle of the frosted top, the mount is a dark eye low in the sides.
const h45Pool = (x, y, z) => {
  if (h45Night(x, y, z)) {
    const u = across(), v = along(), g = h45Grain(x, y, z, 0.5);
    if (face() === 0) { paint(rect(u, v, 0.58, 0.58, 0.1), 1); paint(disc(u, v + 0.08, 0.4, 0.26) + g * 0.5, 6); }
    else {
      paint(v - 0.07, 2);
      paint(disc(u, v - 0.42, 0.42, 0.2) + g * 0.3, 7);
      paint(disc(abs(u) - 0.15, v - 0.6, 0.07, 0.11), 4);
    }
  }
  return dist();
};

const h45Clown = traced([0, 8, [0.03, 0.22, -0.01, 0.13, -0.11, 0.07, -0.25, 0.06, -0.39, 0.1, -0.48, 0.19, -0.51, 0.3, -0.47, 0.4, -0.36, 0.46, -0.22, 0.47, -0.09, 0.42, 0.01, 0.33], 0, 8, [0.51, 0.22, 0.5, 0.14, 0.43, 0.07, 0.34, 0.04, 0.25, 0.07, 0.2, 0.13, 0.21, 0.22, 0.28, 0.29, 0.37, 0.32, 0.46, 0.29], 0, 9, [0.45, -0.23, 0.45, -0.36, 0.39, -0.49, 0.27, -0.6, 0.12, -0.66, -0.03, -0.66, -0.16, -0.59, -0.23, -0.48, -0.23, -0.34, -0.17, -0.2, -0.04, -0.09, 0.11, -0.04, 0.26, -0.05, 0.38, -0.11]]);
// White key with two black eyes of different sizes and a round red mouth.
const h45Mask = (x, y, z) => { if (h45Night(x, y, z)) h45Clown(x, y, z); return dist(); };

const h45Splat = traced([0, 8, [-0.6, 0, -0.57, 0.15, -0.48, 0.27, -0.35, 0.3, -0.2, 0.21, -0.12, 0.06, -0.14, -0.07, -0.04, -0.14, -0.1, -0.21, -0.02, -0.34, -0.15, -0.32, -0.17, -0.4, -0.25, -0.27, -0.36, -0.24, -0.35, -0.14, -0.48, -0.11], 0, 8, [-0.33, 0.41, -0.24, 0.5, -0.08, 0.52, 0.08, 0.43, 0.07, 0.35, -0.12, 0.37, -0.25, 0.34], 0, 8, [-0.51, 0.48, -0.34, 0.48, -0.21, 0.55, -0.25, 0.6, -0.35, 0.53, -0.51, 0.54], 0, 8, [-0.07, -0.14, 0.11, -0.13, 0.24, -0.22, 0.33, -0.38, 0.31, -0.53, 0.38, -0.55, 0.4, -0.37, 0.29, -0.18, 0.13, -0.06, -0.08, -0.07], 0, 8, [-0.25, -0.47, -0.12, -0.64, 0.08, -0.65, 0.07, -0.58, -0.09, -0.58, -0.19, -0.43], 0, 8, [0.27, -0.24, 0.26, -0.27, 0.23, -0.29, 0.2, -0.3, 0.17, -0.28, 0.15, -0.25, 0.16, -0.22, 0.19, -0.2, 0.22, -0.2, 0.25, -0.21], 0, 8, [0.34, 0.33, 0.31, 0.31, 0.26, 0.31, 0.22, 0.32, 0.19, 0.35, 0.19, 0.38, 0.22, 0.4, 0.27, 0.4, 0.31, 0.39, 0.34, 0.36], 0, 8, [-0.46, -0.28, -0.46, -0.32, -0.48, -0.34, -0.51, -0.34, -0.54, -0.31, -0.55, -0.27, -0.55, -0.23, -0.54, -0.21, -0.51, -0.21, -0.48, -0.24], 0, 9, [-0.18, 0.27, -0.02, 0.13, 0.18, 0.03, 0.21, 0.1, 0.02, 0.2, -0.13, 0.33], 0, 9, [0.46, 0.09, 0.43, 0, 0.35, -0.06, 0.26, -0.09, 0.18, -0.02, 0.13, 0.06, 0.14, 0.16, 0.23, 0.21, 0.33, 0.24, 0.41, 0.18], 0, 10, [0.21, 0.12, 0.17, 0.1, 0.12, 0.1, 0.06, 0.12, 0.04, 0.16, 0.04, 0.2, 0.08, 0.23, 0.14, 0.23, 0.19, 0.21, 0.22, 0.17]]);
// Black key with thrown pink and mint paint.
const h45Thrown = (x, y, z) => { if (h45Night(x, y, z)) h45Splat(x, y, z); return dist(); };

const h45Spill = traced([0, 8, [-0.52, 0.3, -0.37, 0.49, -0.2, 0.51, -0.08, 0.3, 0.07, 0, 0.26, 0.09, 0.27, -0.07, 0.34, -0.32, 0.33, -0.55, 0.2, -0.63, 0.01, -0.51, -0.14, -0.27, -0.27, -0.15, -0.45, -0.09, -0.53, 0.07], 0, 8, [0.45, 0.06, 0.42, 0.03, 0.38, 0.02, 0.36, 0.05, 0.36, 0.1, 0.38, 0.16, 0.41, 0.19, 0.44, 0.19, 0.46, 0.16, 0.47, 0.11]]);
// Clear green over solid green, with a white puddle on the frosted top.
const h45Puddle = (x, y, z) => {
  if (h45Night(x, y, z)) {
    const v = along();
    if (face() === 0) { paint(rect(across(), v, 0.58, 0.58, 0.1), 1); h45Spill(x, y, z); }
    else { paint(v - 0.07, 2); paint(0.5 - v, 5); paint(abs(v - 0.5) - 0.03, 7); }
  }
  return dist();
};

// Two layers of tinted glass, blue at the left running over violet to pink at the right, under a frosted top.
const h45Dusk = (x, y, z) => {
  if (h45Night(x, y, z)) {
    const u = across(), v = along(), g = h45Grain(x, y, z, 0.55), s = (x - y) * 0.707 + g;
    if (face() === 0) { paint(-1, s < 0.1 ? 1 : 7); paint(limb(u, v, 0, -0.02, 0.36, 0, 0.44, 0.06, 0, 0.13) + g * 0.3, 10); }
    else {
      const low = v > 0.55;
      if (s < -0.62) paint(-1, 2); else if (s > (low ? 0.12 : 0.5)) paint(-1, low ? 5 : 6);
      paint(abs(v - 0.55) - 0.032, 9);
    }
  }
  return dist();
};

const h45Blotch = traced([0, 8, [-0.63, 0.08, -0.38, 0.19, -0.25, 0.25, -0.23, 0.48, -0.13, 0.45, -0.12, 0.18, 0.01, -0.03, 0.29, -0.18, 0.33, -0.36, 0.09, -0.41, -0.03, -0.44, -0.17, -0.6, -0.43, -0.56, -0.65, -0.44, -0.72, -0.21], 0, 8, [0.27, 0.35, 0.19, 0.28, 0.1, 0.26, 0.01, 0.29, -0.03, 0.36, -0.01, 0.44, 0.06, 0.5, 0.16, 0.52, 0.24, 0.5, 0.29, 0.43], 0, 8, [0.51, 0.54, 0.47, 0.52, 0.43, 0.51, 0.4, 0.54, 0.39, 0.58, 0.4, 0.62, 0.44, 0.64, 0.48, 0.64, 0.51, 0.62, 0.52, 0.58]]);
// Dark key with a splash of pale lime.
const h45Ink13 = (x, y, z) => { if (h45Night(x, y, z)) h45Blotch(x, y, z); return dist(); };

const h45Foil = traced([0, 9, [-0.46, 0.3, -0.39, 0.22, -0.31, 0.21, -0.33, 0.13, -0.29, 0.04, -0.37, 0.08, -0.43, 0.03, -0.46, 0.12, -0.53, 0.19, -0.47, 0.22], 0, 9, [0.19, 0.48, 0.25, 0.4, 0.32, 0.38, 0.29, 0.31, 0.32, 0.22, 0.24, 0.25, 0.19, 0.21, 0.17, 0.3, 0.11, 0.37, 0.17, 0.39], 0, 9, [-0.45, -0.31, -0.39, -0.37, -0.32, -0.38, -0.34, -0.44, -0.3, -0.51, -0.38, -0.49, -0.43, -0.52, -0.45, -0.45, -0.52, -0.4, -0.46, -0.38], 0, 9, [0.44, -0.11, 0.48, -0.17, 0.55, -0.18, 0.52, -0.24, 0.53, -0.31, 0.47, -0.28, 0.42, -0.32, 0.41, -0.25, 0.36, -0.2, 0.42, -0.17], 0, 9, [0.06, -0.4, 0.11, -0.46, 0.18, -0.46, 0.15, -0.52, 0.18, -0.58, 0.11, -0.56, 0.07, -0.6, 0.05, -0.53, -0.01, -0.49, 0.05, -0.46], 0, 9, [-0.46, -0.19, -0.18, -0.19, -0.22, -0.09, -0.51, -0.09], 0, 9, [0.3, -0.02, 0.49, 0.19, 0.44, 0.29, 0.24, 0.07], 0, 9, [-0.1, -0.67, 0.01, -0.47, -0.06, -0.4, -0.17, -0.61], 0, 10, [-0.23, 0.43, -0.06, 0.07, 0.02, 0.1, -0.15, 0.46], 0, 10, [0.2, -0.43, 0.38, -0.64, 0.42, -0.59, 0.24, -0.37], 0, 8, [-0.01, 0.07, 0.12, -0.08, 0.27, -0.04, 0.21, -0.19, 0.31, -0.34, 0.16, -0.29, 0.09, -0.42, 0.04, -0.25, -0.12, -0.18, 0.01, -0.12], 0, 0, [0.06, -0.08, 0.11, -0.13, 0.17, -0.13, 0.16, -0.19, 0.2, -0.25, 0.14, -0.24, 0.1, -0.29, 0.07, -0.22, 0.01, -0.18, 0.06, -0.15]]);
// Yellow key with a burst of silver foil: a star in the middle, small stars and strokes around it.
const h45Burst = (x, y, z) => { if (h45Night(x, y, z)) h45Foil(x, y, z); return dist(); };

// Lilac folded into light blue.
const h45Fold = (x, y, z) => {
  if (h45Night(x, y, z)) {
    const f = face(), u = across(), v = along(), g = h45Grain(x, y, z, 0.22);
    if (f === 0) paint(hypot(u + 0.25, v - 0.72) - 0.66 + g, 6);
    else if (f === 1) paint(0.5 - 0.2 * u - v + g, 7);
    else if (f === 2) paint(abs(u + 0.12 - 0.5 * (v - 0.4)) - 0.17 + g, 6);
    else paint(abs(v - 0.6 - 0.4 * u) - 0.2 + g, 6);
  }
  return dist();
};

// Teal with one wave of hot pink breaking over the front edge.
const h45Wave = (x, y, z) => {
  if (h45Night(x, y, z)) {
    const f = face(), u = across(), v = along(), g = h45Grain(x, y, z, 0.24);
    if (f === 0) { paint(1.1 - hypot(u + 0.66, v - 0.62) + g, 7); paint(1.22 - hypot(u + 0.66, v - 0.62) + g, 6); }
    else if (f === 1) { paint(v - 0.56 - 0.22 * u + g, 7); paint(v - 0.46 - 0.12 * u + g, 6); }
    else if (f === 2) { paint(max(abs(u + 0.1 - 0.6 * (v - 0.5)) - 0.12, 0.2 - v) + g, 5); paint(hypot(u + 0.66, v - 1.0) - 0.4 + g, 6); }
    else if (f === 4) { paint(v - 0.44 + 0.5 * u + g, 7); paint(v - 0.36 + 0.5 * u + g, 6); }
    else paint(abs(v - 0.55 - 0.3 * u) - 0.16 + g, 5);
  }
  return dist();
};

// Yellow running along the edges, lilac clouds between, grey underneath.
const h45Crocus = (x, y, z) => {
  if (h45Night(x, y, z)) {
    const f = face(), u = across(), v = along(), g = h45Grain(x, y, z, 0.26);
    if (f === 0) { paint(0.56 - max(abs(u + 0.06), abs(v - 0.06)) + g, 5); paint(disc(u + 0.08, v - 0.12, 0.5, 0.48) + g, 7); paint(disc(u + 0.12, v - 0.14, 0.38, 0.38) + g, 6); }
    else {
      const s = f === 1 ? u : f === 2 ? -u : -abs(u), e = 0.24 + 0.9 * (0.95 - v) ** 2;
      paint(s + 0.64 - e + g, 5);
      paint(disc(s - 0.4, v - (f === 1 ? 0.52 : 0.6), 0.34, 0.22) + g, 6);
    }
  }
  return dist();
};

// Glossy key, blue running into green, darker where the hollow lies.
const h45Lagoon = (x, y, z) => {
  if (h45Night(x, y, z)) {
    const f = face(), u = across(), v = along(), g = h45Grain(x, y, z, 0.3), s = 0.35 * y - x;
    if (f === 0) { paint(s - 0.12 + g, 6); paint(abs(s - 0.22) - 0.1 + g, 7); paint(disc(u - 0.4, v + 0.14, 0.12, 0.3), 3); }
    else { paint(s - (f === 1 ? 0.75 : 0.3) + g, 6); paint(rect(u, v - 0.72, 0.48, 0.18, 0.1) + g * 0.5, 3); }
    paint(max(abs(z - 0.94 - 0.1 * y + 0.07 * (1 - (x / 0.66) ** 2)) - 0.03, 0.5 - abs(y)), 10);
  }
  return dist();
};

const h45Ink = traced([0, 8, [0.12, 0.47, 0.26, 0.59, 0.4, 0.53, 0.44, 0.35, 0.33, 0.18, 0.18, 0.07, 0.24, -0.06, 0.23, -0.23, 0.12, -0.35, -0.08, -0.29, -0.24, -0.14, -0.39, -0.01, -0.42, 0.12, -0.31, 0.21, -0.07, 0.23, 0.04, 0.33]]);
// Light blue key with one black blot.
const h45Blot = (x, y, z) => { if (h45Night(x, y, z)) h45Ink(x, y, z); return dist(); };

// --- Nightcaps: Blanks ----------------------------------------------------------------------------
// Plain keys to go with the faces: solid or see-through resin, a few with paint or foil on the top. Here the solid ones.

model('5726c8d9', 'Nightcaps', 'Blanks', 'body top edge well ring foot swirl haze blot dot glint', { top: 'body', edge: 'body', well: 'body', ring: 'edge', foot: 'edge', swirl: 'body', haze: 'ring', blot: 'body', dot: 'blot', glint: 'top' }, (x, y, z) => {
  if (h45Night(x, y, z) && face() === 0) paint(-1, 1);
  return dist();
}, {
  step: 0.8,
  shapes: {
    mount: { map: h45Glass(false, false, true), step: 0.8, of: (name, at) => at === 1 },
    glass: { map: h45Glass(true), step: 0.8, of: (name, at) => at === 4 || at === 11 || at === 15 || at === 18 },
    red: { map: h45Glass(false, true), step: 0.8, of: (name, at) => at === 2 },
    net: { map: h45Net, step: 0.8, of: (name, at) => at === 0 },
    pool: { map: h45Pool, step: 0.8, of: (name, at) => at === 6 },
    mask: { map: h45Mask, step: 0.8, of: (name, at) => at === 7 },
    thrown: { map: h45Thrown, step: 0.8, of: (name, at) => at === 8 },
    puddle: { map: h45Puddle, step: 0.8, of: (name, at) => at === 9 },
    dusk: { map: h45Dusk, step: 0.8, of: (name, at) => at === 10 },
    splash: { map: h45Ink13, step: 0.8, of: (name, at) => at === 13 },
    burst: { map: h45Burst, step: 0.8, of: (name, at) => at === 14 },
    fold: { map: h45Fold, step: 0.8, of: (name, at) => at === 16 },
    wave: { map: h45Wave, step: 0.8, of: (name, at) => at === 19 },
    crocus: { map: h45Crocus, step: 0.8, of: (name, at) => at === 20 },
    lagoon: { map: h45Lagoon, step: 0.8, of: (name, at) => at === 21 },
    blot: { map: h45Blot, step: 0.8, of: (name, at) => at === 22 },
  },
});

// Polymer Salon's key for Topre boards: tall, a small top, sides drawn in a little, everything softly rounded.
const h45Topre = (x, y, z) => { begin(); add(h45Key(x, y, z, 0.62, 1.12, 0.1, 0.16, 0.2, 0.1, 0.07), 0); return dist() < 0.05 && (h45On(x, y, z, 0.62, 1.12, 0.1, 0.07), true); };

// One color poured over another: `edge` says how far down the sides it reaches, `hole` where the lower color shows on the top.
const h45Pour = (edge, hole, soft, side = 1) => (x, y, z) => {
  if (h45Topre(x, y, z)) {
    const f = face(), u = across(), v = along(), g = h45Grain(x, y, z, soft);
    if (f === 0) { paint(-1, 1); const d = hole(u, v); if (soft > 0.1) paint(d - 0.07 + g, 4); paint(d + g, 3); }
    else { const d = v - edge(f, u); if (soft > 0.1) paint(d - 0.05 + g, 4); paint(d + g, side); }
  }
  return dist();
};

// Clear key with an even, milky core and black specks through it.
const h45Specks = (x, y, z) => {
  if (h45Topre(x, y, z)) {
    const f = face(), u = across(), v = along();
    if (f === 0) paint(-1, 1); else paint(rect(u, v - 0.72, 0.46, 0.22, 0.08) + h45Grain(x, y, z, 0.1), 2);
    paint(0.86 - noise(x * 15, y * 15, z * 15, 11), 6);
  }
  return dist();
};

// Coral key, the edges of its top breathed over with purple.
const h45Blush = (x, y, z) => {
  if (h45Topre(x, y, z)) {
    const f = face(), u = across(), v = along(), g = h45Grain(x, y, z, 0.42);
    if (f === 0) { paint(-1, 3); paint(disc(u, v - 0.12, 0.52, 0.5) + g, 4); paint(disc(u, v - 0.16, 0.38, 0.36) + g, 1); }
    else { paint(v - 0.44 + g, 4); paint(v - 0.26 + g, 3); }
  }
  return dist();
};

// Gold and olive pigment in streaks across the top, smoky clear resin below.
const h45Streaks = (x, y, z) => {
  if (h45Topre(x, y, z)) {
    const f = face(), u = across(), v = along(), g = h45Grain(x, y, z, 0.3);
    if (f === 0) {
      const s = sin((v * 0.9 + u * 0.42 + 0.3 * noise(x * 1.6, y * 3, 1, 3)) * 11) + g;
      paint(-1, s > 0.35 ? 3 : s < -0.55 ? 4 : 1);
    } else { paint(v - 0.36 + g, 4); paint(v - 0.13 + g, 2); }
  }
  return dist();
};

// Magenta glowing along the front left corner, the rest dusty and smoky.
const h45Ember = (x, y, z) => {
  if (h45Topre(x, y, z)) {
    const f = face(), g = h45Grain(x, y, z, 0.36), c = hypot(x + 0.62, y + 0.62), d = hypot(c * (z > 1 ? 0.8 : 1.15), (z - 1.02) * 0.62);
    if (f === 0) paint(-1, 1);
    paint(d - 0.6 + g, 4); paint(d - 0.4 + g, 5);
    if (f) paint(max(hypot(x + 1 - 0.36 * z, y + 1 - 0.36 * z) - 0.16, 0.3 - z) + g * 0.4, 5);
  }
  return dist();
};

// Blue glass with the dark mount showing through the top.
const h45Mount = (x, y, z) => {
  if (h45Topre(x, y, z)) {
    const f = face(), u = across(), v = along(), g = h45Grain(x, y, z, 0.3);
    if (f === 0) { paint(-1, 1); paint(hypot(u, v) - 0.34 + g, 3); }
    else paint(rect(u, v - 0.68, 0.44, 0.26, 0.1) + g * 0.5, 2);
  }
  return dist();
};

// Wretch: a block of a monster, one great dark eye under a heavy lid and a grin full of fangs.
const h45Wretch = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.12, 1.2, 0.34, 0.16), 0);
  if (n > -0.4 && dist() < 0.7) {
    const X = x - 0.14, e = v - 0.36, m = v + 0.46 - 0.16 * x * x;
    melt(egg(X, e, n - 0.28, 0.68, 0.56, 0.32), 0.14, 0);
    carve(egg(X, e - 0.01, n - 0.66, 0.47, 0.38, 0.34), 0.07, 0);
    add(egg(X, e - 0.01, n - 0.3, 0.43, 0.35, 0.22), 7);
    // Lips, and two rows of fangs that bite into each other.
    melt(max(disc(x, m, 0.86, 0.34), abs(n - 0.34) - 0.09), 0.08, 0);
    carve(max(disc(x, m, 0.76, 0.25), 0.25 - n), 0.03, 9);
    if (disc(x, m, 0.78, 0.28) < 0.1) {
      const t = (o) => { const p = x / 0.25 + o; return abs(p - round(p)) * 0.25; };
      const up = max(t(0) - 0.02 - 0.24 * (m + 0.14), -0.16 - m), lo = max(t(0.5) - 0.02 - 0.24 * (0.14 - m), m - 0.16);
      add(smax(smax(min(up, lo) * 0.9, disc(x, m, 0.76, 0.25), 0.02), abs(n - 0.31) - 0.08, 0.05), 8);
    }
  }
  return dist();
};

// Egg McMurray: Murray's skull, long in the jaw, pushing up out of a clear key.
const h45Egg = (x, y, z) => {
  const Z = z - 0.98, v = y * 0.9 + Z * 0.436, n = Z * 0.9 - y * 0.436;
  begin();
  add(h45Key(x, y, z, 0.74, 0.92, 0.04, 0, 0.12, 0.05, 0), 11);
  if (z > 0.5) {
    melt(egg(x, v - 0.18, n - 0.06, 0.66, 0.58, 0.5), 0.03, 10);
    melt(box(x, v + 0.42, n - 0.06, 0.34, 0.3, 0.3, 0.12), 0.12, 10);
    melt(egg(abs(x) - 0.4, v + 0.12, n - 0.22, 0.2, 0.17, 0.2), 0.08, 10);
    carve(egg(x - 0.26, v - 0.04, n - 0.6, 0.18, 0.16, 0.24), 0.04, 9);
    carve(egg(x + 0.26, v - 0.04, n - 0.62, 0.17, 0.14, 0.16), 0.05, 10);
    add(ball(x + 0.26, v - 0.04, n - 0.46, 0.12), 7);
    carve(down(poly(abs(x), v, [0, -0.1, 0.09, -0.25, 0, -0.22]), n, 0.44), 0.02, 9);
    carve(max(abs(v + 0.5) - 0.024, abs(x) - 0.28, 0.26 - n), 0.02, 9);
    carve(max(abs(abs(every(x, 5, 0.12)) - 0.06) - 0.012, abs(v + 0.5) - 0.12, abs(x) - 0.27, 0.3 - n), 0.01, 9);
  }
  return dist();
};

// A hooded thing with a green spiral for an eye and big flat teeth, set deep in an oval opening.
const h45Hypno = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.42, 0.5, 0.2), 0);
  if (n > -0.3 && dist() < 0.7) {
    const V = v - 0.02, o = V > 0 ? disc(x, V, 0.72, 0.86) : rect(x, V + 0.1, 0.72, 0.86, 0.5), m = v + 0.44;
    carve(max(o - 0.03, 0.08 - n), 0.1, 9);
    // The face fills the lower half and rises beside the eye.
    add(smax(max(o + 0.04, v - 0.1 - 0.5 * abs(x)), n - 0.27 + 0.14 * (x * x + m * m), 0.08), 10);
    add(smax(hypot(x, v - 0.36) - 0.5, abs(n - 0.16) - 0.1, 0.05), 9);
    if (dist() < 0.3) add(max(coil(x, v - 0.36, 0, 0.53, 2.3, 0.09, 0.55), abs(n - 0.24) - 0.09), 5);
    // Two rows of blunt teeth between puffy lips.
    melt(smax(rect(x, m, 0.5, 0.29, 0.22), abs(n - 0.24) - 0.1, 0.08), 0.06, 10);
    carve(max(rect(x, m, 0.41, 0.2, 0.14), 0.27 - n), 0.02, 10);
    add(smax(max(rect(x, m, 0.41, 0.2, 0.15), 0.016 - abs(m), 0.012 - abs(abs(every(x, 4, 0.2)) - 0.1)), abs(n - 0.26) - 0.07, 0.05), 8);
  }
  return dist();
};

// --- Polymer Salon: Topre Keys and Oddities ---------------------------------------------------------
// Plain keys for Topre boards in poured, layered and shimmering resin, and three monsters made to go with them. Here the evenly colored ones.

model('48263b87', 'Polymer Salon', 'Topre Keys and Oddities', 'body top low swirl haze glow speck eye tooth socket skull glass', { top: 'body', low: 'body', swirl: 'body', haze: 'swirl', glow: 'swirl', speck: 'body', eye: 'body', tooth: 'body', socket: 'body', skull: 'body', glass: 'body' }, (x, y, z) => {
  if (h45Topre(x, y, z) && face() === 0) paint(-1, 1);
  return dist();
}, {
  step: 0.8,
  shapes: {
    // Light blue, pink washed over the top but for a pool at the back left.
    wash: { map: h45Pour((f, u) => (f === 1 ? 0.12 + 0.34 * smooth(-0.5, 0.64, u) : f === 4 ? 0.46 - 0.4 * smooth(-0.64, 0.2, u) : 0.08), (u, v) => disc(u + 0.2, v - 0.08, 0.4, 0.34), 0.26), step: 0.8, of: (name, at) => at === 0 },
    // Pink poured over purple, which comes back at one corner.
    dipped: { map: h45Pour((f, u) => 0.38 + 0.1 * u * (f === 1 ? -1 : f === 2 ? 1 : 0), (u, v) => hypot(u - 0.4, v - 0.62) - 0.36, 0.12), step: 0.8, of: (name, at) => at === 1 },
    // Orange over light blue with a long gap in it.
    gap: { map: h45Pour((f, u) => (f === 1 ? 0.24 - 0.1 * u : f === 2 ? 0.2 + 0.14 * u : 0.2), (u, v) => disc(u - 0.32, v - 0.06, 0.42, 0.22), 0.2), step: 0.8, of: (name, at) => at === 2 },
    // Vanilla over orange, the line running down to the right.
    cream: { map: h45Pour((f, u) => (f === 1 ? 0.2 + 0.26 * u : f === 2 ? 0.03 : f === 3 ? 0.2 - 0.26 * u : 0.37), (u, v) => rect(u - 0.1, v - 0.1, 0.5, 0.5, 0.3), 0.02), step: 0.8, of: (name, at) => at === 10 },
    // White and ice blue over clear crimson.
    layers: { map: h45Pour(() => 0.44, (u, v) => 9, 0.03, 3), step: 0.8, of: (name, at) => at === 11 },
    specks: { map: h45Specks, step: 0.8, of: (name, at) => at === 5 },
    blush: { map: h45Blush, step: 0.8, of: (name, at) => at === 8 },
    streaks: { map: h45Streaks, step: 0.8, of: (name, at) => at === 16 },
    mount: { map: h45Mount, step: 0.8, of: (name, at) => at === 17 },
    ember: { map: h45Ember, step: 0.8, of: (name, at) => at === 18 },
    wretch: { map: h45Wretch, step: 0.65, of: (name, at) => at === 19 },
    egg: { map: h45Egg, step: 0.7, of: (name, at) => at === 20 },
    hypno: { map: h45Hypno, step: 0.65, of: (name, at) => at === 21 },
  },
});

// --- Suited Up Keycaps: Zen Series (Topre Esc+Fn Sets) ------------------------------------------------
// A Topre key carved all over like raked sand: fat ridges sweep in from the back, turn at the front edge and run down to the
// foot. A second color shows below, its edge torn along the ridges. One key of the pair.

/** `front` and `side`: how high the lower color climbs there. */
const h46Zen = (front, side) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0, 1.06), 0);
  if (dist() > 0.35) return dist() - 0.12;
  const low = max(0, 1.02 - z), lateral = smooth(-0.08, 0.08, abs(x) - abs(y)), v = y + sign(y) * low * (1 - lateral);
  const wall = lateral * smooth(0, 0.2, low), bend = v > -0.35 ? -0.3 + 0.55 * smooth(-0.35, 0.62, v) : -0.3 + 0.52 * smooth(-0.35, -1.6, v);
  const w = 0.3 * (noise(x * 1.7 + 4, v * 1.5, z * 1.2, 5) - 0.5), s = (x - bend + wall * (bend - 0.05 - y - 0.35 * low) + w + 4) / 0.27, t = (s - floor(s)) ** 0.75;
  const h = (4 * t * (1 - t)) ** 0.7;
  swell(0.085 * (h - 0.6));
  const edge = (front - 0.2 * x) * (1 - lateral) + side * lateral;
  if (front) paint(z - edge + 0.2 * (h - 0.5) + 0.12 * (noise(x * 5, y * 5, 2, 8) - 0.5), 1);
  return dist();
};

model('2da38ff9', 'Suited Up Keycaps', 'Zen Series (Topre Esc+Fn Sets)', 'body base', { base: 'body' }, h46Zen(0, 0), { step: 0.6, shapes: {
  // The upper color hangs down the front; the sides belong to the lower one.
  drape: { map: h46Zen(0.6, 0.92), step: 0.6, of: (name, at) => [7, 8, 9, 10, 17, 22, 23, 26, 31].includes(at) },
  // Only the foot has the second color.
  foot: { map: h46Zen(0.36, 0.4), step: 0.6, of: (name, at) => [11, 15, 16, 19, 21, 27, 28].includes(at) },
} });

// --- Suited Up Keycaps: Divot Matrix Textured Gamer Sets ----------------------------------------------
// A plain Cherry key with a grid of round dimples pressed into the top, four across and five deep.

/** `heart`: a round pool of another color in the middle. */
const h46Divot = (heart) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.03, 0.03, 0.94), 0);
  if (z < 0.7 || dist() > 0.2) return dist();
  const Y = y - 0.04;
  paint(max(rect(x, Y, 0.68, 0.68, 0.06), 0.86 - z), 1);
  carve(ball(every(x, 4, 0.315), every(Y, 5, 0.255), z - 1.0, 0.135), 0.025, 3);
  if (heart) paint(max(hypot(x, Y) - 0.4, 0.8 - z), 2);
  return dist();
};
model('9ab79fc8', 'Suited Up Keycaps', 'Divot Matrix Textured Gamer Sets', 'body top core dot', { top: 'body', core: 'top', dot: 'top' }, h46Divot(false), { step: 0.7, shapes: {
  // Pure Cold: clear, with something blue in the middle.
  heart: { map: h46Divot(true), step: 0.7, of: (name, at) => at === 3 },
} });

// --- Suited Up Keycaps: Dune Textured sets ------------------------------------------------------------
// A plain Cherry key whose top is rippled like a dune: narrow uneven ridges run slantwise over it and on down the sides.

/** `foot`: height below which the walls are smooth, `gap`: distance between ridges. */
const h46Dune = (foot, gap) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.02, 0.96), 0);
  if (dist() > 0.3) return dist() - 0.08;
  const low = max(0, 0.92 - z), side = abs(x) > abs(y), u = x + (side ? sign(x) * low : 0), v = y - (side ? 0 : -sign(y) * low);
  const w = 0.2 * (noise(x * 2.4, y * 2.4, z * 2, 4) - 0.5) + 0.09 * (noise(x * 6, y * 6, z * 5, 6) - 0.5), s = (u * 0.76 - v * 0.65 + w + 4) / gap, t = (s - floor(s)) ** 0.8;
  const h = 4 * t * (1 - t), on = smooth(foot - 0.2, foot + 0.2, z);
  swell(0.07 * on * (h - 0.6));
  if (on > 0.4) paint(0.3 - h, 1);
  return dist();
};
model('9e0c0057', 'Suited Up Keycaps', 'Dune Textured Gamer Sets', 'body groove', { groove: 'body' }, h46Dune(0.5, 0.235), { step: 0.6 });
model('5779e3de', 'Suited Up Keycaps', 'Dune Textured Arrow Sets', 'body groove', { groove: 'body' }, h46Dune(0.35, 0.235), { step: 0.6 });
model('fd98932a', 'Suited Up Keycaps', 'Dune Textured 65 Sets', 'body groove', { groove: 'body' }, h46Dune(-0.4, 0.2), { step: 0.6 });

// --- EchoppCaps: GlassKey Set -------------------------------------------------------------------------
// Four plain white keys wearing the maker's round spectacles, each pair another color. This is the red one.

model('6ec38fdc', 'EchoppCaps', 'GlassKey Set', 'body frame', {}, lend('k6f7a6239'), { step: 0.8 });

// --- NibbNubb Keycaps: Cherry WASD --------------------------------------------------------------------
// Black Cherry keys covered in torn, holey goo: a web on the first, thick lumps with gaps on the second, a skin with dots and
// slits in it on the third.

/** Distances to the nearest and second nearest of scattered points, the way to the nearest, and a number for it. */
let h46Near = 0, h46Next = 0, h46Who = 0, h46P = 0, h46Q = 0;
const h46Cells = (u, v, k) => {
  const a = floor(u), b = floor(v);
  h46Near = h46Next = 9;
  for (let i = a - 1; i < a + 2; i++) for (let j = b - 1; j < b + 2; j++) {
    const p = sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5, q = sin(i * 269.5 + j * 183.3 + k * 41.3) * 24634.6;
    const e = u - i - 0.15 - 0.7 * (p - floor(p)), g = v - j - 0.15 - 0.7 * (q - floor(q)), d = hypot(e, g);
    if (d < h46Near) { h46Next = h46Near; h46Near = d; h46P = e; h46Q = g; h46Who = p * 7 - floor(p * 7); } else if (d < h46Next) h46Next = d;
  }
};
/** `cell` hole spacing, `wall` thickness between holes, `solid` how few holes are closed, `gap` how much stays bare, `seed` where. */
const h46Goo = (cell, wall, solid, gap, seed) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.05, 0.05, 0.98), 0);
  if (dist() > 0.12) return dist() - 0.03;
  const f = onKey(x, y, z, 0.72, 0.98), u = across() + 0.05 * (noise(x * 6, y * 6, z * 6, 2) - 0.5), v = along() + 0.05 * (noise(x * 6, y * 6, z * 6, 9) - 0.5);
  h46Cells(u / cell, v / cell, f);
  const bare = noise(u * 4.6 + f * 5 + 2.3, v * 4.6 + 0.4, f, seed) < gap;
  if (!bare && (h46Next - h46Near < wall || h46Who > solid)) { swell(0.025); paint(-1, 1); }
  return dist();
};
/** The skin of the giveaway set: small dots and slits, and bare corners in the dish. */
const h46Skin = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.05, 0.05, 0.98), 0);
  if (dist() > 0.12) return dist() - 0.03;
  const f = onKey(x, y, z, 0.72, 0.98), u = across(), v = along();
  h46Cells(u / 0.27, v / 0.27, f + 3);
  const a = h46Who * 9, long = h46Who > 0.45 ? 0.4 : 0.17, hole = disc(h46P * cos(a) + h46Q * sin(a), h46Q * cos(a) - h46P * sin(a), long, 0.17) < 0;
  const corner = f === 0 && rect(u, v, 0.5, 0.5, 0.05) < 0 && hypot(u * 1.1, v - 0.12) > 0.56 + 0.12 * (noise(u * 6, v * 6, 1, 3) - 0.5);
  if (!hole && !corner) { swell(0.025); paint(-1, 1); }
  return dist();
};
model('ff9c4e36', 'NibbNubb Keycaps', 'Cherry WASD', 'body goo', {}, h46Goo(0.21, 0.36, 0.85, 0.43, 7), { step: 0.6, shapes: {
  lumps: { map: h46Goo(0.24, 0.5, 0.65, 0.4, 12), step: 0.6, of: (name, at) => at === 1 },
  skin: { map: h46Skin, step: 0.6, of: (name, at) => at === 2 },
} });

// --- NibbNubb Keycaps: Cherry Arrows, QWER & ASDF -----------------------------------------------------
// Cherry keys with slime poured over the top, running down every side in rounded drips.

/** `drips`: place across the wall, length, half width, … ; `drops`: loose drops as across, down, radius, … */
const h46Slime = (drips, drops) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0.05, 0.96), 0);
  if (dist() > 0.12) return dist() - 0.03;
  const f = onKey(x, y, z, 0.7, 0.96), u = f & 1 ? across() : -across(), v = along();
  let d = f ? v - 0.2 : -1;
  for (let i = 0; f && i < drips.length; i += 3) d = smin(d, line(u, v, drips[i], 0, drips[i], drips[i + 1], drips[i + 2]), 0.09);
  for (let i = 0; f && i < drops.length; i += 3) d = min(d, disc(u - drops[i], v - drops[i + 1], drops[i + 2] * 1.3, drops[i + 2]));
  if (d < 0) { swell(min(0.035, -d * 0.7)); paint(-1, 1); }
  return dist();
};
model('ef4b9dbc', 'NibbNubb Keycaps', 'Cherry Arrows', 'body goo', {}, h46Slime([-0.52, 0.42, 0.085, -0.27, 0.54, 0.075, -0.02, 0.4, 0.085, 0.23, 0.56, 0.085, 0.52, 0.62, 0.09], [-0.18, 0.74, 0.05, 0.36, 0.86, 0.045]), { step: 0.7 });
model('23b6d227', 'NibbNubb Keycaps', 'QWER & ASDF', 'body goo', {}, h46Slime([-0.54, 0.48, 0.08, -0.27, 0.7, 0.07, 0.0, 0.46, 0.08, 0.24, 0.66, 0.07, 0.53, 0.78, 0.075], []), { step: 0.7 });

// --- SodieCaps: KAT WASD ------------------------------------------------------------------------------
// Keys in the KAT shape: walls that swell before they lean in, a small top with crisp edges and a shallow bowl.

/** `mark(x, y, z)` paints the resin. */
const h46Kat = (mark) => (x, y, z) => {
  const t = clamp(z / 1.12), w = 1 - 0.4 * t ** 1.8, p = abs(x) - w + 0.12, q = abs(y - 0.03 * t) - w + 0.12;
  begin();
  add(smax(smax((hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - 0.12) * 0.86, z - 1.06 - 0.1 * (x * x + y * y), 0.06), -z, 0.04), 0);
  if (dist() < 0.05) { paint(max(rect(x, y - 0.03, 0.62, 0.62, 0.1), 0.98 - z), 1); mark(x, y, z); }
  return dist();
};
const h46Rim = (x, y, z) => abs(rect(x, y - 0.03, 0.62, 0.62, 0.1)) - 0.035 + max(0, 1.0 - z);
const h46Flakes = [-0.3, 0.38, 0.3, -0.05, 0.42, 1.2, 0.28, 0.3, 2, -0.36, 0.1, 0.9, 0.05, 0.12, 2.4, 0.4, 0.02, 0.5, -0.12, -0.18, 1.6, 0.3, -0.3, 2.8, -0.38, -0.36, 0.2, 0.08, -0.42, 1];
model('593462bb', 'SodieCaps', 'KAT WASD', 'body top edge mark', { top: 'body', edge: 'top', mark: 'body' }, h46Kat((x, y, z) => paint(h46Rim(x, y, z), 2)), { step: 0.8, shapes: {
  // Bronze rubbed over black: dark patches, bright edges.
  rubbed: { map: h46Kat((x, y, z) => { paint(0.6 - 0.5 * noise(x * 4 + 2, y * 4, z * 5, 4) - 0.5 * noise(x * 13, y * 13, z * 10, 2) + 0.16 * smooth(0.5, 0.95, z) - 0.09, 3); paint(h46Rim(x, y, z), 2); }), step: 0.8, of: (name, at) => at === 1 },
  // Flakes of gold and foil lying in the top.
  flakes: { map: h46Kat((x, y, z) => {
    if (z > 0.95) for (let i = 0; i < h46Flakes.length; i += 3) { const p = x - h46Flakes[i], q = y - h46Flakes[i + 1], c = cos(h46Flakes[i + 2]), s = sin(h46Flakes[i + 2]); paint(rect(p * c + q * s, q * c - p * s, 0.055, 0.03), 3); }
    paint(h46Rim(x, y, z), 2);
  }), step: 0.8, of: (name, at) => at === 2 },
  // White veins and spray over blue.
  tide: { map: h46Kat((x, y, z) => { paint(max(abs(noise(x * 2.4 + 1, y * 2.4, z * 2.4, 6) - 0.5) - 0.02, 0.5 - noise(x * 5, y * 5, z * 5, 8)), 3); paint(0.8 - noise(x * 13, y * 13, z * 13, 3) - 0.07 * (z < 0.9), 3); paint(max(h46Rim(x, y, z), 0.42 - noise(x * 5, y * 5, z * 5, 5)), 2); }), step: 0.8, of: (name, at) => at === 3 },
} });

// --- Maison of the West: Misc. ------------------------------------------------------------------------
// Puntos: a joke set of keys no bigger than a dot. One of them on its clear blue switch, as in the photo.

const h46Punto = (knob) => (x, y, z) => {
  const ax = abs(x), ay = abs(y), r = hypot(x, y);
  begin();
  // Switch: a flanged foot, a sloping cover with a slot for the light, the slider in its well.
  add(box(x, y, z - 0.16, 0.8, 0.8, 0.16, 0.05), 1);
  add(box(ax - 0.55, y, z - 0.2, 0.32, 0.3, 0.16, 0.04), 1);
  const w = 0.74 - 0.3 * max(0, z - 0.3);
  add(smax(smax(rect(x, y, w, w, 0.08), z - 0.72, 0.05), 0.2 - z, 0.03), 1);
  if (z < 0.95) {
    carve(max(rect(x, y + 0.5, 0.26, 0.07, 0.02), 0.5 - z), 0.02, 2);
    carve(max(abs(ax - 0.5) - 0.05, ay - 0.3, 0.6 - z), 0.02, 2);
    carve(max(rect(x, y, 0.36, 0.26, 0.05), 0.62 - z), 0.02, 2);
    add(box(x, y, z - 0.7, 0.3, 0.2, 0.12, 0.03), 1);
  }
  knob(x, y, z, r);
  return dist();
};
model('450c4245', 'Maison of the West', 'Misc.', 'body switch slot', { slot: 'switch' }, h46Punto((x, y, z, r) => {
  // A ball on a neck.
  add(smax(r - 0.23, abs(z - 0.95) - 0.25, 0.05), 0);
  melt(egg(x, y, z - 1.36, 0.36, 0.36, 0.32), 0.1, 0);
}), { step: 0.8, name: 'Puntos', shapes: {
  // A flatter button on a straight neck.
  button: { map: h46Punto((x, y, z, r) => { add(smax(r - 0.27, abs(z - 0.95) - 0.25, 0.04), 0); add(egg(x, y, z - 1.28, 0.42, 0.42, 0.21), 0); }), step: 0.8, of: (name, at) => at === 1 },
} });

// A key for a Topre board: narrow top, a trough running front to back, soft corners. `t` is the half-width of the top,
// `h` the height, `dish` the depth of the trough, `edge` how round the rim is.
const h47Key = (x, y, z, t = 0.64, h = 1.02, dish = 0.09, edge = 0.08) => {
  const q = clamp(z / h), w = y - 0.05 * q, r = 0.12 + 0.04 * q, g = 1 + (t - 1) * q - r, a = abs(x) - g, b = abs(w) - g;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94, u = x / t;
  return smax(smax(side, (z - h - 0.03 * w + dish * (1 - min(1, u * u))) * 0.97, edge), -z, 0.04);
};

/** The flat of the top, inside the rim. */
const h47Lid = (x, y, z, t = 0.64, h = 1.02) => max(rect(x, y - 0.05, t - 0.03, t - 0.03, 0.14), h - 0.13 - z);

// --- KBK-KWK: Topre Sets ------------------------------------------------------------------------------
// A plain Topre key with the maker's badge on its front: a ring round a skull with drooping eyes and a howling mouth.

const H47_MOUTH = [-0.14, -0.09, 0.14, -0.09, 0.185, -0.31, -0.185, -0.31];
const h47Badge = (x, y, z) => {
  if (y > -0.5 || z > 0.98 || dist() > 0.06) return;
  const w = z - 0.49, ax = abs(x), r = hypot(x, w), m = material();
  if (r > 0.47) return;
  raise(abs(r - 0.405) - 0.02, 0.022, m, 0.02);
  const p = (ax - 0.165) * 0.9 - (w - 0.11) * 0.43, q = (w - 0.11) * 0.9 + (ax - 0.165) * 0.43;
  sink(min(disc(p, q, 0.115, 0.066), disc(x, w - 0.005, 0.03, 0.04), poly(x, w, H47_MOUTH), line(ax, w, 0.15, -0.1, 0.25, -0.05, 0.022)), 0.045, m, 0.02);
  if (w < -0.1) raise(max(abs(w + 0.17 + 0.8 * x * x) - 0.022, ax - 0.13), 0.02, m, 0.015);
};
const h47Kbk = (line, seam = 0) => (x, y, z) => {
  begin();
  add(h47Key(x, y, z), 0);
  if (dist() > 0.1) return dist();
  paint(line - z, 0); paint(line - z > 0 ? 1 : -1, 1);
  if (seam) paint(abs(z - line) - seam, 3);
  paint(h47Lid(x, y, z), 2);
  h47Badge(x, y, z);
  return dist();
};

model('b7553875', 'KBK-KWK', 'Topre Sets', 'body upper top seam block band hole', { upper: 'body', top: 'upper', seam: 'upper', block: 'body', band: 'block', hole: 'body' }, h47Kbk(0.44), {
  step: 0.7,
  shapes: {
    // The same key poured with the line higher up, a thin seam between the two resins.
    high: { map: h47Kbk(0.6, 0.016), step: 0.7, of: (name, at) => [6, 7, 13, 17, 22].includes(at) },
    // Two resins that ran into each other: the line climbs and falls round the key.
    smoke: { map: (x, y, z) => {
      begin();
      add(h47Key(x, y, z), 0);
      if (dist() > 0.1) return dist();
      paint(0.7 - 0.12 * x + 0.3 * (noise(x * 2.2, y * 2.2, 1, 5) - 0.5) - z, 0);
      if (z > 0.7 - 0.12 * x + 0.3 * (noise(x * 2.2, y * 2.2, 1, 5) - 0.5)) paint(-1, 1);
      paint(h47Lid(x, y, z), 2);
      h47Badge(x, y, z);
      return dist();
    }, step: 0.7, of: (name, at) => at === 2 },
    // Milky green with a few dark hairs caught in it, over a flat blue foot.
    hairs: { map: (x, y, z) => {
      h47Kbk(0.56)(x, y, z);
      if (dist() < 0.05 && z > 0.92) paint(min(line(x, y, -0.5, 0.5, -0.3, 0.46, 0.014), line(x, y, -0.34, 0.34, -0.24, 0.16, 0.014), line(x, y, 0.2, 0.52, 0.46, 0.44, 0.014), line(x, y, 0.4, 0.3, 0.45, 0.08, 0.014), line(x, y, -0.52, -0.38, -0.28, -0.44, 0.014), line(x, y, -0.4, -0.28, -0.44, -0.5, 0.014)), 3);
      return dist();
    }, step: 0.7, of: (name, at) => at === 1 },
    // Clear all through: an orange face lies inside, two dark slanted eyes and two nostrils between a wide brow and a wide jaw.
    under: { map: (x, y, z) => {
      h47Kbk(0.5)(x, y, z);
      if (z > 0.86 && dist() < 0.05) {
        const v = y - 0.05, ax = abs(x);
        paint(rect(x, v, 0.5, 0.52, 0.05), 4);
        paint(poly(ax, v, [0.12, 0.13, 0.46, 0.19, 0.46, -0.13, 0.2, -0.06]), 6);
        paint(disc(ax - 0.07, v + 0.06, 0.04, 0.045), 6);
        paint(max(abs(v - 0.33) - 0.09, ax - 0.3), 5);
        paint(max(abs(v + 0.32) - 0.09, ax - 0.3), 5);
      }
      return dist();
    }, step: 0.7, of: (name, at) => at === 23 },
  },
});

// --- KeyKollectiv: Topre Mods -------------------------------------------------------------------------
// A blank Topre key, cast in one resin or in two poured one on the other.

const h47Mod = (line, low = line) => (x, y, z) => {
  begin();
  add(h47Key(x, y, z, 0.63, 1.04, 0.1, 0.07), 0);
  if (dist() > 0.1) return dist();
  if (z > low) paint(-1, 3);
  if (z > line) paint(-1, 1);
  paint(h47Lid(x, y, z, 0.63, 1.04), 2);
  return dist();
};

model('db4e36d8', 'KeyKollectiv', 'Topre Mods', 'body upper top seam stem', { upper: 'body', top: 'upper', seam: 'upper', stem: 'body' }, h47Mod(0.64), {
  step: 0.7,
  shapes: {
    // A thin white layer shows between the two others.
    three: { map: h47Mod(0.64, 0.52), step: 0.7, of: (name, at) => at === 6 },
    // Clear enough to see the round stem under the middle of the top.
    stem: { map: (x, y, z) => {
      h47Mod(0.64)(x, y, z);
      if (z > 0.86 && dist() < 0.05) paint(min(abs(hypot(x, y - 0.04) - 0.2) - 0.035, line(x, y, 0, -0.18, 0, -0.36, 0.03)), 4);
      return dist();
    }, step: 0.7, of: (name, at) => at === 0 },
    // The stem is only a dark cloud under a frosted top.
    cloud: { map: (x, y, z) => {
      h47Mod(0.64)(x, y, z);
      if (z > 0.86 && dist() < 0.05) paint(hypot(x, y - 0.04) - 0.2 - 0.12 * (noise(x * 7, y * 7, 1, 3) - 0.5), 4);
      return dist();
    }, step: 0.7, of: (name, at) => at === 1 },
    // Glows in the dark: the rim of the top and the edges down the corners are brightest.
    glow: { map: (x, y, z) => {
      h47Mod(0.64)(x, y, z);
      if (dist() < 0.05) { const e = rect(x, y - 0.05, 0.63, 0.63, 0.1); if (z > 0.8 && e > -0.09) paint(-1, 3); if (z < 0.09) paint(-1, 3); if (z > 0.45 && z < 0.8 && abs(abs(x) - abs(y - 0.03)) < 0.07) paint(-1, 3); }
      return dist();
    }, step: 0.7, of: (name, at) => at === 7 },
    // Pink poured into the hollow of the top and over the front edge.
    melon: { map: (x, y, z) => {
      h47Mod(2)(x, y, z);
      if (dist() < 0.05 && z > 0.4) {
        const w = 0.12 * (noise(x * 4, y * 4, z * 4, 3) - 0.5), d = max(rect(x, y + 0.18, 0.6, 0.74, 0.12), 0.48 - z) + w;
        paint(-1, 0); if (d < 0) paint(-1, d < -0.16 ? 2 : 1);
      }
      return dist();
    }, step: 0.7, of: (name, at) => at === 9 },
  },
});

// --- KeyKollectiv: R1 Mods ----------------------------------------------------------------------------
// A blank for the bottom row of a Topre board: low, narrow on top, one flat color.

model('4a0c77c', 'KeyKollectiv', 'R1 Mods', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(h47Key(x, y, z, 0.6, 0.94, 0.07, 0.06), 0);
  paint(h47Lid(x, y, z, 0.6, 0.94), 1);
  return dist();
}, { step: 0.7 });

// --- KeyKollectiv: R2 Mods ----------------------------------------------------------------------------
// The same blank, a little taller and softer at the rim.

model('8234b5d2', 'KeyKollectiv', 'R2 Mods', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(h47Key(x, y, z, 0.62, 1.0, 0.07, 0.09), 0);
  paint(h47Lid(x, y, z, 0.62, 1.0), 1);
  return dist();
}, { step: 0.7 });

// --- Jelly Key: Novelties Red Tone keycap set ---------------------------------------------------------
// Printed keys with soft corners. This one has three knotted triangles on it.

const h47Print = (x, y, z) => { begin(); add(h47Key(x, y, z, 0.7, 0.98, 0.05, 0.07), 0); paint(h47Lid(x, y, z, 0.7, 0.98), 1); };
const h47Knot = (x, y, r) => {
  let d = 9;
  for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3, u = x + sin(a) * r * 0.5, v = y - cos(a) * r * 0.5; d = min(d, abs(tri(u, v, r)) - 0.021); }
  return d;
};
const H47_HAND = [-0.3, 0.2, -0.24, 0.22, -0.16, 0.04, -0.15, 0.36, -0.07, 0.4, -0.05, 0.14, -0.03, 0.42, 0.06, 0.43, 0.06, 0.14, 0.1, 0.36, 0.18, 0.34, 0.17, 0.1, 0.23, 0.24, 0.31, 0.22, 0.27, -0.12, 0.17, -0.33, 0, -0.42, -0.16, -0.35, -0.25, -0.16];

model('a93062eb', 'Jelly Key', 'Novelties Red Tone keycap set', 'body top print', { top: 'body', print: 'top' }, (x, y, z) => {
  h47Print(x, y, z);
  if (z > 0.8 && dist() < 0.05) paint(h47Knot(x, y - 0.02, 0.27), 2);
  return dist();
}, {
  step: 0.7,
  shapes: {
    // An open hand whose palm is a smile.
    hand: { map: (x, y, z) => {
      h47Print(x, y, z);
      if (z > 0.8 && dist() < 0.05) { const v = y - 0.02; paint(poly(x, v, H47_HAND), 2); paint(max(disc(x - 0.02, v + 0.12, 0.17, 0.2), v + 0.1), 1); }
      return dist();
    }, step: 0.7, of: (name, at) => at === 1 },
    // A blank accent key.
    blank: { map: (x, y, z) => { h47Print(x, y, z); return dist(); }, step: 0.7, of: (name, at) => at === 2 },
    // A round-headed tree; its trunk runs over the edge and down the front.
    tree: { map: (x, y, z) => {
      h47Print(x, y, z);
      if (dist() < 0.05) {
        if (z > 0.86) {
          const v = y - 0.05;
          paint(min(disc(x + 0.31, v - 0.09, 0.16, 0.15), disc(x + 0.03, v - 0.2, 0.22, 0.19), disc(x - 0.27, v - 0.09, 0.19, 0.17), disc(x + 0.08, v - 0.38, 0.1, 0.09), disc(x + 0.12, v + 0.17, 0.2, 0.15)), 2);
          paint(disc(x - 0.03, v + 0.04, 0.06, 0.045), 1);
        }
        if (y < -0.3) paint(abs(x - 0.02) - 0.13, 2);
      }
      return dist();
    }, step: 0.7, of: (name, at) => at === 4 },
  },
});

// --- RADcaps: WASD ------------------------------------------------------------------------------------
// One of four plain keys with a scooped top. The base has flecks of color drawn out down its sides.

const h47Wasd = (x, y, z) => { begin(); add(h47Key(x, y, z, 0.6, 1.06, 0.09, 0.05), 0); return dist() < 0.05; };
/** Where a point lies on the skin of the key: along the wall, and whether it is the top. */
const h47Along = (x, y) => (abs(x) > abs(y) ? y * sign(x) : -x * sign(y)) + (abs(x) > abs(y) ? 3 : 0) + (x + y > 0 ? 7 : 0);

const h47Flecks = (some, many) => (x, y, z) => {
  if (!h47Wasd(x, y, z)) return dist();
  const top = z > 0.94, u = top ? x : h47Along(x, y);
  const n = top ? noise(x * 13, y * 13, 1, 4) : noise(u * 13, z * 5.5, 2, 4), f = top ? noise(x * 21, y * 21, 3, 6) : noise(u * 22, z * 11, 4, 6);
  const g = noise(x * 1.8 + 3, y * 1.8, z * 1.2, 7), k = 0.62 * n + 0.38 * f + some * (g - 0.5) + (top ? 0.05 : 0);
  if (k > many) paint(-1, k > many + 0.09 ? 2 : 1);
  if (top && k <= many && y < -0.1 + 0.5 * x * x && f > 0.42) paint(-1, 3);
  return dist();
};

model('cd87614e', 'RADcaps', 'WASD', 'body p1 p2 p3', { p1: 'body', p2: 'p1', p3: 'body' }, h47Flecks(0.6, 0.55), {
  step: 0.75,
  shapes: {
    // Fewer flecks, in long runs.
    streaks: { map: h47Flecks(0.4, 0.62), step: 0.75, of: (name, at) => at === 5 },
    // Clear resin with bright trails hanging in it like smoke.
    trails: { map: (x, y, z) => {
      if (!h47Wasd(x, y, z)) return dist();
      const top = z > 0.94, u = top ? x * 2.4 + y : h47Along(x, y) * 7;
      const n = top ? noise(x * 4, y * 11 + x * 3, 1, 4) : noise(u, z * 1.7, 2, 4), g = noise(x * 1.5 + 2, y * 1.5 + 5, z * 1.5, 9), k = 0.55 * n + 0.6 * g - (top ? 0.03 : 0) + (z < 0.2 ? -0.08 : 0);
      if (k > 0.5) paint(-1, k > 0.68 ? 3 : k > 0.58 ? 2 : 1);
      return dist();
    }, step: 0.75, of: (name, at) => at === 0 },
    // Old copper: gold dust that turns green along one side and burns orange on the other.
    copper: { map: (x, y, z) => {
      if (!h47Wasd(x, y, z)) return dist();
      const top = z > 0.94, s = noise(x * 21, y * 21, z * 21, 5) - 0.5, g = noise(x * 1.6, y * 1.6, z * 1.6, 3) - 0.5;
      const t = x * 0.75 - y * 0.25 + 0.6 * g + 0.7 * s;
      if (top) paint(-1, t < -0.32 ? 1 : t < 0.18 ? 2 : 3);
      else { const k = t + (z - 0.6) * 0.2; paint(-1, k < -0.55 || (z > 0.84 && t < 0.1) ? 1 : k < -0.25 && s > 0.05 ? 1 : s > 0.13 ? 2 : k > 0.35 ? 3 : 0); }
      return dist();
    }, step: 0.75, of: (name, at) => at === 1 },
    // Big ragged patches of green and dark red on top; the green runs down over a violet foot.
    patches: { map: (x, y, z) => {
      if (!h47Wasd(x, y, z)) return dist();
      const s = noise(x * 15, y * 15, z * 15, 5) - 0.5, g = noise(x * 2 + 4, y * 2 + 1, z * 0.8, 11) - 0.5 + 0.22 * s;
      const foot = z - 0.5 - 0.9 * (noise(x * 2.6 + 8, y * 2.6, 1, 6) - 0.5);
      if (foot > 0 || z > 0.94) paint(-1, s > 0.2 ? 3 : g + 0.12 * x > 0.02 ? 1 : 2);
      return dist();
    }, step: 0.75, of: (name, at) => at === 2 },
    // A red heart in the middle of the top, blue-violet round the rim, both running down the sides.
    heart: { map: (x, y, z) => {
      if (!h47Wasd(x, y, z)) return dist();
      const s = noise(x * 16, y * 16, z * 16, 5) - 0.5, g = noise(x * 2.1, y * 2.1, z * 1.7, 8) - 0.5;
      if (z > 0.92) { const r = square(x, y + 0.08) + 0.4 * g; paint(-1, r < 0.46 ? (s > 0.08 ? 1 : 2) : r < 0.54 ? 3 : 0); } else {
        const k = g + 0.2 * (0.5 - z) + 0.12 * s; paint(-1, k > 0.12 ? 2 : k > 0 ? 1 : k > -0.05 ? 3 : 0);
      }
      return dist();
    }, step: 0.75, of: (name, at) => at === 3 },
  },
});

// --- Helpers for key sets: one plain key in its profile, with its pattern on it ---------------------

/** A key with a flat-sided dish: tx, ty half-width and half-depth of the top, r its corners, lean lifts its back edge. */
const h48Key = (x, y, z, h, tx, ty, r, lean, dish, k = 0.07) => {
  const t = clamp(z / h), side = rect(x, y - 0.04 * t, 1 - (1 - tx) * t, 1 - (1 - ty) * t, 0.1 + r * t) * 0.93, s = min(1, abs(x) / tx);
  return smax(smax(side, z - h - lean * y + dish * (1 - s * s), k), -z, 0.04);
};
const h48Cherry = (x, y, z) => h48Key(x, y, z, 0.96, 0.7, 0.73, 0.05, 0.05, 0.06);
const h48Topre = (x, y, z) => h48Key(x, y, z, 1.08, 0.61, 0.66, 0.07, 0.04, 0.07, 0.09);
/** DSA: low, the same from all sides, with a round dish. */
const h48Dsa = (x, y, z) => {
  const t = clamp(z / 0.86), w = 1 - 0.36 * t ** 1.35, r = 0.11 + 0.07 * t;
  return smax(smax(rect(x, y, w, w, r) * 0.86, z - 0.76 - 0.13 * (x * x + y * y), 0.06), -z, 0.04);
};
/** SA: tall, bulging sides, round dish. */
const h48Sa = (x, y, z) => {
  const t = clamp(z / 1.44), w = 1 - 0.09 * t - 0.31 * t * t;
  return smax(smax(rect(x, y - 0.03 * t, w, w, 0.18) * 0.84, z - 1.42 + 0.09 * max(0, 1 - (x * x + y * y) / 0.36), 0.08), -z, 0.04);
};

// The key unfolded like a cross: the top runs from -0.64 to 0.64, the sides go on from its edges.
let h48P = 0, h48Q = 0;
const h48Flat = (x, y, z, top, h, lid) => {
  const f = onKey(x, y, z, top, h, lid), u = across(), v = along();
  h48P = f === 2 ? -0.64 - v : f === 4 ? 0.64 + v : f === 3 ? -u : u;
  h48Q = f === 1 ? -0.64 - v : f === 3 ? 0.64 + v : f === 2 ? -u : f === 4 ? u : v;
  return f;
};
/** Clear Cherry keys: the hollow inside, seen through the middle of each side. */
const h48Wall = (x, y, z, m) => {
  if (dist() < 0.05 && z < 0.8 && onKey(x, y, z, 0.715, 0.96, 0.84)) paint(rect(across(), along() - 0.56, 0.5, 0.3, 0.08), m);
};
/** Scattered drops, one or none in every square `cell` wide; radius lo to hi of the cell, `share` of them filled. */
const h48Dots = (p, q, cell, seed, lo, hi, share) => {
  const i = floor(p / cell), j = floor(q / cell);
  if (noise(i, j, 1, seed) > share) return 1;
  const r = cell * (lo + (hi - lo) * noise(i, j, 2, seed) ** 2), w = cell - 2 * r;
  return hypot(p - i * cell - r - w * noise(i, j, 3, seed), q - j * cell - r - w * noise(i, j, 4, seed)) - r;
};
/** Paints blots [material, soft, [across, up, half-width, half-height, turn, …]] that run together. */
const h48Blots = (list) => {
  const l = list.map(([m, k, v]) => [m, k, v.flatMap((n, i) => (i % 5 === 4 ? [cos(n), sin(n)] : [n]))]);
  return (p, q) => {
    for (const [m, k, v] of l) {
      let d = 9;
      for (let i = 0; i < v.length; i += 6) {
        const a = p - v[i], b = q - v[i + 1];
        d = smin(d, disc(a * v[i + 4] + b * v[i + 5], b * v[i + 4] - a * v[i + 5], v[i + 2], v[i + 3]), k);
      }
      paint(d, m);
    }
  };
};

// --- Archetype: WASD --------------------------------------------------------------------------------
// A Cherry key with contour lines like those of a map cut all over it.
model('9a72c95d', 'Archetype', 'WASD', 'body line', { line: 'body' }, (x, y, z) => {
  begin();
  add(h48Cherry(x, y, z), 0);
  if (dist() < 0.08) {
    const w = noise(x * 1.6 + 3, y * 1.6, z * 1.6, 11) + 0.35 * noise(x * 3.8, y * 3.8, z * 3.8, 12);
    const f = (hypot(x + 0.75, y - 0.85, z * 0.7) + w * 0.75) / 0.18, g = abs(f - round(f));
    paint(g - 0.14, 1);
    swell(-0.014 * (1 - smooth(0.05, 0.25, g)));
  }
  return dist();
}, { step: 0.7 });

// --- Artkey: Gamer Sets -----------------------------------------------------------------------------
// A Cherry key with a relief of bent ridges round one corner, like the grain of wood, and a waved right edge.
model('d4f53ba8', 'Artkey', 'Gamer Sets', 'body top line', { top: 'body', line: 'body' }, (x, y, z) => {
  begin();
  const X = x > 0 ? x + 0.05 * clamp(z) * sin(y * 5 + 0.4) : x;
  add(h48Key(X, y, z, 0.98, 0.72, 0.73, 0.02, 0.05, 0.03, 0.04), 0);
  if (z > 0.8 && dist() < 0.1) {
    const e = rect(X, y - 0.04, 0.66, 0.67, 0.04);
    if (e < 0) {
      const f = (hypot(x - 0.4, (y + 0.36) * 1.1) + 0.24 * noise(x * 2.2 + 5, y * 2.2, 0, 7)) / 0.175, g = abs(f - round(f));
      paint(-1, 1);
      paint(g - 0.17, 2);
      swell(0.035 * smooth(0.08, 0.35, g) - 0.01);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Alpha Keycaps: Boosted Gamer Set ---------------------------------------------------------------
// A Cherry key whose top is hammered full of small dents in staggered rows.
model('94b9c728', 'Alpha Keycaps', 'Boosted Gamer Set', 'body top dent wall', { top: 'body', dent: 'top', wall: 'body' }, (x, y, z) => {
  begin();
  add(h48Cherry(x, y, z), 0);
  h48Wall(x, y, z, 3);
  if (z > 0.8 && dist() < 0.1 && rect(x, y - 0.04, 0.68, 0.71, 0.1) < 0) {
    const v = (y - 0.04) / 0.235, j = round(v), u = x / 0.27 + (j & 1) * 0.5, d = hypot((u - round(u)) * 0.27, (v - j) * 0.27);
    paint(-1, 1);
    if (abs(j) < 3) {
      paint(hypot((u - round(u)) * 0.27, (v - j) * 0.27 - 0.04) - 0.08, 2);
      swell(-0.03 * (1 - smooth(0.02, 0.15, d)));
    }
  }
  return dist();
}, { step: 0.65 });

// --- Bro Caps: BroBot: BBV1: WASD Sets --------------------------------------------------------------
// The plain Cherry key that goes with the robot, cast in one resin.
const h48Wasd = (x, y, z) => {
  begin();
  add(h48Cherry(x, y, z), 0);
  paint(max(rect(x, y - 0.04, 0.69, 0.72, 0.12), 0.8 - z), 1);
  return dist();
};
model('6d4ac99', 'Bro Caps', 'BroBot: BBV1: WASD Sets', 'body top stem slot wall', { top: 'body', stem: 'body', slot: 'stem', wall: 'body' }, h48Wasd, {
  shapes: {
    // See-through: the round stem with its cross shows through the top.
    glass: {
      map: (x, y, z) => {
        const d = h48Wasd(x, y, z), Y = y - 0.02;
        h48Wall(x, y, z, 4);
        if (z > 0.8) { paint(hypot(x, Y) - 0.3, 2); paint(min(rect(x, Y, 0.05, 0.17), rect(x, Y, 0.17, 0.05)), 3); }
        return d;
      },
      of: (name, at) => at === 2 || at === 9,
    },
  },
});

// --- Bro Caps: BroBot: BBV2: Topre Sets -------------------------------------------------------------
// The key the set is about: the second BroBot. The blank Topre keys beside it are left out.
model('95f6fb4e', 'Bro Caps', 'BroBot: BBV2: Topre Sets', 'body plate eye block ear', { plate: 'body', eye: 'body', block: 'plate', ear: 'body' }, lend('brobot'));

// --- CozCaps: HHKB Mod Sets -------------------------------------------------------------------------
// A tall Topre key with a small top. Its camouflage runs over the edges, down onto the sides.
const h48Camo = (deep) => (x, y, z) => {
  begin();
  add(h48Topre(x, y, z), 0);
  if (dist() > 0.05) return dist();
  const f = h48Flat(x, y, z, 0.63, 1.08), p = (h48P + h48Q) * 0.7, q = (h48P - h48Q) * 0.7, low = f ? along() : 0;
  const edge = deep ? 0 : low - 0.1 - 0.16 * noise(h48P * 4, h48Q * 4, 0, 31), fade = low * (deep ? 0.32 : 0);
  if (edge > 0) return dist();
  if (!deep) paint(-1, 1);
  paint(0.55 + fade - noise(p * 3 + 7, q * 4.6, 0, 21), 2);
  paint(0.6 + fade - noise(p * 3.4, q * 5 + 3, 0, 22), 3);
  paint(0.68 + fade - noise(p * 4 + 2, q * 5.4, 0, 23), 4);
  return dist();
};
model('3a25fe31', 'CozCaps', 'HHKB Mod Sets', 'body top p1 p2 p3', { top: 'body', p1: 'body', p2: 'p1', p3: 'p2' }, h48Camo(true), {
  shapes: {
    // Gray camouflage that ends in a ragged line just below the top.
    lid: { map: h48Camo(false), of: (name, at) => at === 1 },
    // One color, no pattern.
    plain: { map: (x, y, z) => { begin(); add(h48Topre(x, y, z), 0); return dist(); }, of: (name, at) => at === 2 },
  },
});

// --- CozCaps: M4 DSA Set ----------------------------------------------------------------------------
// A low DSA key; the upper half of its sides and the top can have colors of their own.
const h48M4 = (x, y, z) => {
  begin();
  add(h48Dsa(x, y, z), 0);
  paint(0.44 - z, 1);
  paint(max(rect(x, y, 0.61, 0.61, 0.16), 0.66 - z), 2);
  return dist();
};
const h48M4Blots = (list, wild = 0.09) => {
  const b = h48Blots(list);
  return (x, y, z) => {
    const d = h48M4(x, y, z);
    if (d < 0.05) {
      h48Flat(x, y, z, 0.64, 0.86, 0.72);
      b(h48P + wild * (noise(x * 5, y * 5, z * 5, 41) - 0.5), h48Q + wild * (noise(x * 5, y * 5, z * 5, 42) - 0.5));
    }
    return d;
  };
};
const h48Splash = h48M4Blots([[3, 0.1, [0.2, 0.1, 0.36, 0.3, 0.4, -0.1, -0.22, 0.24, 0.2, 0, 0.42, 0.36, 0.16, 0.2, 0, -0.42, 0.42, 0.13, 0.1, 0]]], 0.3);
model('f8d6ade8', 'CozCaps', 'M4 DSA Set', 'body band top blot dot', { band: 'body', top: 'band', blot: 'top', dot: 'blot' }, h48M4, {
  shapes: {
    // Red with a torn purple patch and small dark drops.
    splash: {
      map: (x, y, z) => {
        const d = h48Splash(x, y, z);
        if (d < 0.05) paint(h48Dots(h48P, h48Q, 0.27, 51, 0.12, 0.34, 0.55), 4);
        return d;
      },
      of: (name, at) => at === 1,
    },
    // Gray with red drops that drag a tail behind them.
    comets: {
      map: h48M4Blots([[3, 0.1, [-0.36, -0.44, 0.24, 0.15, 0.2, 0.04, -0.3, 0.24, 0.08, 0.7, 0.34, -0.1, 0.16, 0.12, 0, 0.5, -0.34, 0.12, 0.22, 0, 0.44, 0.42, 0.2, 0.13, -0.6, 0.6, 0.14, 0.08, 0.2, 0.2, -0.62, 0.3, 0.12, 0.2, 0]],
        [4, 0.05, [-0.3, 0.32, 0.18, 0.15, 0.3]]]),
      of: (name, at) => at === 4,
    },
    // Green with a purple patch over the left edge and orange spots on the right.
    patch: {
      map: h48M4Blots([[3, 0.12, [-0.5, 0.28, 0.32, 0.26, 0, -0.56, -0.12, 0.2, 0.34, 0, -0.62, -0.42, 0.22, 0.24, 0]],
        [4, 0.05, [0.36, 0.4, 0.14, 0.13, 0, 0.5, -0.26, 0.17, 0.2, 0.3, 0.02, 0.62, 0.12, 0.08, 0]]]),
      of: (name, at) => at === 5,
    },
    // Pink with a big purple patch on the top and green spots at its corners.
    bloom: {
      map: h48M4Blots([[3, 0.14, [0.02, 0.2, 0.44, 0.34, -0.2, 0.3, -0.08, 0.3, 0.26, 0, -0.46, -0.46, 0.13, 0.2, 0.2]],
        [4, 0.05, [-0.5, 0.42, 0.13, 0.2, 0, 0.52, -0.3, 0.17, 0.17, 0, 0.4, 0.66, 0.14, 0.1, 0]]]),
      of: (name, at) => at === 9,
    },
  },
});

// --- Fraktal Kaps: Cherry Gamer Sets ----------------------------------------------------------------
// One Cherry key; every set has its own pour. Base: purple with pale streaks along the edges of the top.
const h48Pour = (draw, top = 0) => (x, y, z) => {
  begin();
  add(h48Cherry(x, y, z), 0);
  if (dist() < 0.05) {
    const f = h48Flat(x, y, z, 0.715, 0.96, 0.84 + 0.05 * y);
    if (!f && top) paint(-1, 1);
    draw(h48P, h48Q, f);
  }
  return dist();
};
const h48Wave = (p, q, k, s) => k * (noise(p * 4, q * 4, 0, s) - 0.5);
const h48Smear = h48Blots([[2, 0.08, [-0.1, -0.5, 0.5, 0.07, 0.1, 0.42, -0.5, 0.14, 0.12, 0.5, -0.52, -0.38, 0.16, 0.06, 1, -0.1, 0.56, 0.42, 0.07, -0.1, 0.52, 0.4, 0.13, 0.26, -0.3, -0.34, 0.08, 0.12, 0.04, 0.6, -1.0, 0.2, 0.2, 0.06, 0.4, 1.0, -0.1, 0.24, 0.06, 1.1, 0.2, -1.1, 0.24, 0.05, 0.2]]]);
const h48Melon = h48Blots([[2, 0.04, [0.2, 0.22, 0.23, 0.2, 0.3, -0.24, -0.16, 0.18, 0.16, 0]]]);
const h48Web = h48Blots([[3, 0.12, [-0.02, -0.16, 0.34, 0.34, 0, 0, 0.16, 0.18, 0.28, 0]], [3, 0.05, [0.62, 0.5, 0.2, 0.22, 0, -0.62, 0.52, 0.2, 0.16, 0, 0.6, -0.56, 0.17, 0.2, 0, -0.62, -0.42, 0.13, 0.26, 0]],
  [2, 0.03, [0, -0.2, 0.12, 0.13, 0]], [2, 0.05, [-0.72, 0.1, 0.12, 0.3, 0, 0.7, -0.05, 0.1, 0.24, 0]]]);
const h48Ink = h48Blots([[2, 0.1, [0.12, 0.12, 0.15, 0.3, -0.35, 0.26, -0.16, 0.2, 0.13, 0.2, -0.04, 0.46, 0.13, 0.12, 0]], [2, 0.05, [0.5, 0.56, 0.2, 0.12, -0.5, -0.46, 0.4, 0.08, 0.07, 0, -0.42, -0.3, 0.05, 0.05, 0, 0.4, -0.98, 0.12, 0.12, 0, 0.62, -1.12, 0.05, 0.05, 0, -0.34, -0.9, 0.1, 0.22, 0.2, 0.92, 0.2, 0.12, 0.2, 0.4, -1.0, 0.1, 0.16, 0.08, 0.6]]]);
const h48Drip = h48Blots([[2, 0.06, [-0.5, 0.5, 0.24, 0.18, 0.5, 0.56, 0.3, 0.14, 0.36, 0, 0.5, -0.56, 0.2, 0.15, 0.2, -0.56, -0.36, 0.13, 0.22, 0, -0.3, -0.62, 0.3, 0.08, -0.1, 0.3, 0.62, 0.34, 0.08, 0]]]);
model('a083899d', 'Fraktal Kaps', 'Cherry Gamer Sets', 'body top spot cell', { top: 'body', spot: 'top', cell: 'body' },
  h48Pour((p, q) => h48Smear(p + h48Wave(p, q, 0.16, 61), q + h48Wave(p, q, 0.16, 62))), {
    shapes: {
      // Green with two red dots.
      melon: { map: h48Pour(h48Melon), of: (name, at) => at === 1 },
      // Purple cells in a light blue net, one with a dot in it.
      web: { map: h48Pour((p, q) => h48Web(p + h48Wave(p, q, 0.1, 63), q + h48Wave(p, q, 0.1, 64)), 1), of: (name, at) => at === 2 },
      // Black ink thrown at yellow: a splash with threads.
      ink: {
        map: h48Pour((p, q) => {
          const a = p + h48Wave(p, q, 0.12, 65), b = q + h48Wave(p, q, 0.12, 66);
          h48Ink(a, b);
          paint(min(line(a, b, 0, 0.44, -0.62, 0.26, 0.028), line(a, b, 0.24, -0.2, -0.4, -0.62, 0.03), line(a, b, 0.08, 0.4, 0.5, 0.54, 0.03), line(a, b, 0.3, -0.2, 0.34, -0.86, 0.03)), 2);
          paint(h48Dots(p, q, 0.3, 67, 0.08, 0.16, 0.4), 2);
        }),
        of: (name, at) => at === 3,
      },
      // Black specks of all sizes on green, biggest along the back edge.
      viper: {
        map: h48Pour((p, q) => {
          paint(h48Dots(p, q, 0.24, 68, 0.12, 0.42, 0.8), 2);
          paint(h48Dots(p + 0.1, q + 0.13, 0.17, 69, 0.13, 0.22, 0.45), 2);
          paint(disc(p - 0.36 + h48Wave(p, q, 0.12, 66), q - 0.62, 0.3, 0.09), 2);
          paint(disc(p + 0.4, q - 0.3 + h48Wave(p, q, 0.12, 65), 0.12, 0.07), 2);
        }),
        of: (name, at) => at === 4,
      },
      // Black top with white pools round its edge; gray sides with white drops.
      pools: {
        map: h48Pour((p, q, f) => {
          h48Drip(p + h48Wave(p, q, 0.14, 61), q + h48Wave(p, q, 0.14, 62));
          paint(h48Dots(p, q, 0.28, f ? 70 : 71, 0.1, 0.24, 0.55), 2);
        }, 1),
        of: (name, at) => at === 5,
      },
    },
  });

// --- Fraktal Kaps: Dragonscale ----------------------------------------------------------------------
// A Cherry key with rows of zigzag scales, each overlapping the next, and a smooth strip in front of them.
const h48Scale = (x, y, z, m) => {
  begin();
  add(h48Cherry(x, y, z), 0);
  const w = y - 0.04, f = (x + 4.05) / 0.4, zig = abs(f - floor(f) - 0.5) * 2, front = -0.36 - w - 0.13 * zig;
  if (z < 0.78 || dist() > 0.1) return front;
  const q = (w + 4.02) / 0.23 + zig * 0.62, r = q - floor(q), e = max(rect(x, w, 0.7, 0.74, 0.08), front);
  if (e < 0) { paint(-1, m); swell(0.055 * r - 0.03 - 0.03 * (1 - smooth(0, 0.16, r))); if (r < 0.2) paint(-1, m + 1); }
  return front;
};
model('c7730325', 'Fraktal Kaps', 'Dragonscale WASD Sets', 'body scale groove strip wall', { scale: 'body', groove: 'scale', strip: 'body', wall: 'body' }, (x, y, z) => {
  const front = h48Scale(x, y, z, 1);
  h48Wall(x, y, z, 4);
  if (z > 0.7 && y < 0) paint(max(-front, rect(x, 0, 0.72, 1), 0.76 - z), 3);
  return dist();
}, { step: 0.65 });

// The same key; in the second set the front edge is red and orange and green spills down the back and right.
model('eac567bf', 'Fraktal Kaps', 'Dragonscale Esc+Fn Sets', 'body scale groove left right spill wall', { scale: 'body', groove: 'scale', left: 'body', right: 'left', spill: 'body', wall: 'body' }, (x, y, z) => {
  const front = h48Scale(x, y, z, 1), n = noise(x * 5, y * 5, z * 5, 75);
  if (dist() > 0.12) return dist();
  h48Wall(x, y, z, 6);
  if (z > 0.6 && y < 0.2) paint(max(-front - 0.1 * (x < -0.35), rect(x, 0, 0.8, 1), 0.68 + 0.08 * n - z), x + 0.14 * n < 0.02 ? 3 : 4);
  const h = max(x * 0.9 + 0.1 * y, y) - 0.66 + (1 - z) * 0.12;
  paint(max(0.6 - noise(x * 8, y * 8, z * 4, 76) - 0.42 * smooth(0.45, 0.95, z), -h - 0.14, 0.25 - z), 5);
  return dist();
}, { step: 0.65 });

// --- Fraktal Kaps: SA Gamer/Arrows Sets -------------------------------------------------------------
// A tall SA key; every set has its own pour. Base: one swirled resin.
const h48Tall = (draw, x, y, z) => {
  begin();
  add(h48Sa(x, y, z), 0);
  paint(max(rect(x, y - 0.03, 0.6, 0.6, 0.12), 1.24 - z), 1);
  if (draw && dist() < 0.05) { const f = h48Flat(x, y, z, 0.62, 1.42, 1.28); draw(h48P, h48Q, f); }
  return dist();
};
/** Fine streaks that follow a slowly turning flow: dark veins and pale smoke. */
const h48Streak = (p, q, dark, pale) => {
  const a = 1.1 + 2.4 * noise(p * 1.1 + 4, q * 1.1, 0, 85), c = cos(a), s = sin(a), u = p * c + q * s, v = q * c - p * s;
  paint(dark + 0.06 - noise(u * 2.6, v * 13, 0, 86), 4);
  paint(pale - noise(u * 2.4 + 5, v * 12, 0, 87), 5);
};
const h48Sum = [0.26, 0.24, 0.12, 0.38, -0.12, 0.38, -0.26, 0.24, -0.16, 0.08, 0.14, -0.06, 0.26, -0.22, 0.12, -0.38, -0.12, -0.38, -0.28, -0.24];
const h48Petals = [-0.34, 0.2, 0.17, 0.1, 0.5, -0.12, 0.34, 0.12, 0.16, 0.2, -0.1, 0.02, 0.16, 0.11, -0.4, -0.36, -0.1, 0.1, 0.13, 0, 0.14, 0.16, 0.11, 0.09, 0, 0.42, 0.26, 0.26, 0.16, 0.5, 0.12, -0.2, 0.1, 0.08, 0.3];
model('ee693ea4', 'Fraktal Kaps', 'SA Gamer/Arrows Sets', 'body top mark low vein smoke', { top: 'body', mark: 'top', low: 'mark', vein: 'body', smoke: 'body' }, (x, y, z) => h48Tall(null, x, y, z), {
  shapes: {
    // Clear, full of fine streaks that bend with the key.
    swirl: {
      map: (x, y, z) => h48Tall((p, q) => h48Streak(p, q, 0.5, 0.62), x, y, z),
      of: (name, at) => at === 4,
    },
    // Dark clear resin; a lighter layer melts from the top down over the sides.
    melted: {
      map: (x, y, z) => h48Tall((p, q, f) => {
        const u = f === 2 || f === 4 ? q : p, v = f ? along() : 0, w = 0.3 + 0.75 * noise(u * 5, f * 3, 0, 95) - 0.12 * noise(p * 9, q * 9, 0, 96);
        if (v > w) return;
        paint(-1, 2);
        paint(0.56 - noise(p * 6 + 2 * noise(p * 2, q * 2, f, 97), q * 6, f, 98), 4);
        paint(0.7 - noise(p * 7 + 5, q * 5, f, 99), 3);
      }, x, y, z),
      of: (name, at) => at === 9,
    },
    // White, spattered with black that runs in streaks down the right side and the back.
    spatter: {
      map: (x, y, z) => h48Tall((p, q, f) => {
        paint(h48Dots(p, q, 0.22, 81, 0.12, 0.44, 0.75), 2);
        paint(h48Dots(p + 0.09, q + 0.05, 0.15, 82, 0.12, 0.24, 0.45), 2);
        if (f > 2) paint(0.56 - noise((f === 4 ? q : p) * 12, along() * 2.4, f, 83), 2);
      }, x, y, z),
      of: (name, at) => at === 2,
    },
    // Black with a golden dollar sign.
    dollar: {
      map: (x, y, z) => h48Tall((p, q, f) => {
        if (f) return;
        const a = p - q * 0.12, b = q - 0.02;
        let d = min(line(a, b, 0, 0.36, 0, 0.54, 0.055), line(a, b, 0, -0.38, 0, -0.54, 0.055));
        for (let i = 0; i < h48Sum.length - 2; i += 2) d = min(d, line(a, b, h48Sum[i], h48Sum[i + 1], h48Sum[i + 2], h48Sum[i + 3], 0.075));
        paint(d, 2);
      }, x, y, z),
      of: (name, at) => at === 3,
    },
    // The top cut by two curves into an upper field, a round middle and a lower field.
    wave: {
      map: (x, y, z) => h48Tall((p, q, f) => {
        if (max(abs(p), abs(q)) > 0.66) return;
        paint(max(0.44 - 1.1 * (p - 0.12) ** 2 - q, -0.1 - q), 2);
        paint(q + 0.42 - 0.75 * (p + 0.02) ** 2, 3);
      }, x, y, z),
      of: (name, at) => at === 5 || at === 10,
    },
    // Pale petals under a clear top.
    petals: {
      map: (x, y, z) => h48Tall((p, q, f) => {
        if (f) {
          const u = f === 2 || f === 4 ? q : p, v = along();
          paint(0.6 - noise(u * 9 + 1.5 * noise(u * 3, v * 3, f, 93), v * 3.4, f, 94), 4);
          paint(0.72 - noise(u * 7 + 4, v * 3 + 1.5 * noise(u * 3, v * 3, f, 93), f, 95), 5);
          return;
        }
        for (let i = 0; i < h48Petals.length; i += 5) {
          const a = p - h48Petals[i], b = q - h48Petals[i + 1], c = cos(h48Petals[i + 4]), s = sin(h48Petals[i + 4]);
          const e = disc(a * c + b * s, b * c - a * s, h48Petals[i + 2], h48Petals[i + 3]);
          paint(e, 2);
          paint(abs(e) - 0.018, 3);
        }
      }, x, y, z),
      of: (name, at) => at === 6 || at === 8,
    },
    // Dark, with light flakes on the top that run a little way down the sides.
    flakes: {
      map: (x, y, z) => h48Tall((p, q, f) => {
        const v = f ? along() : 0;
        paint(0.56 + v * 0.7 - noise(p * 7, q * (f === 1 || f === 3 ? 3 : 7), f, 91), 2);
        paint(0.7 + v * 0.8 - noise(p * 5 + 3, q * 5, f, 92), 3);
      }, x, y, z),
      of: (name, at) => at === 7,
    },
  },
});

/** A repeatable random number for a cell of a pattern. */
const h49Hash = (i, j) => { const s = sin(i * 127.1 + j * 311.7) * 43758.5; return s - floor(s); };
/** A five-pointed star with its tips r from the middle, one tip up. */
const h49Star = (u, v, r) => { const s = (2 * PI) / 5; let a = atan2(u, v); a = abs(a - s * round(a / s)); const q = hypot(u, v); return (q * cos(a) - r) * 0.443 + q * sin(a) * 0.897; };

// --- Jelly Key: Stand Boy Art Toy ------------------------------------------------
// A standing figure of clear resin: a hood like a mushroom with an empty, ribbed opening, a puffer coat with fat sleeves,
// a white zip, two cords and two white pocket edges, and round boots.
model('17f73e13', 'Jelly Key', 'Stand Boy Art Toy', 'body zip hollow boot', { zip: 'body', hollow: 'body', boot: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Coat, hem, sleeves in two puffs each.
  add(egg(x, y, z - 0.76, 0.56, 0.42, 0.5), 0);
  melt(smax(hypot(x / 1.25, y) - 0.42, abs(z - 0.46) - 0.1, 0.12), 0.08, 0);
  add(egg(ax - 0.56, y + 0.02, z - 0.95, 0.2, 0.24, 0.17), 0);
  add(egg(ax - 0.62, y + 0.06, z - 0.68, 0.19, 0.25, 0.2), 0);
  melt(ring(x / 1.1, y, z - 1.14, 0.34, 0.09), 0.05, 0);
  // Boots with a flat sole.
  add(smax(egg(ax - 0.29, y + 0.08, z - 0.17, 0.27, 0.36, 0.22), -z, 0.02), 3);
  add(smax(disc(ax - 0.29, y + 0.08, 0.28, 0.37), max(z - 0.07, -z), 0.02), 3);
  if (y < 0 && z < 1.25) {
    const b = dist(), t = abs(((z * 11) % 1) - 0.5) * 0.05;
    add(smax(max(rect(x, z - 0.72, 0.03 + t, 0.4), b - 0.045), -0.2 - b, 0.02), 1);
    add(max(line(ax, z, 0.31, 0.78, 0.42, 0.36, 0.038), b - 0.045), 1);
    add(limb(ax, y, z, 0.12, -0.42, 1.14, 0.13, -0.47, 0.98, 0.034), 1);
    add(box(x, y + 0.46, z - 1.08, 0.05, 0.05, 0.06, 0.02), 1);
  }
  if (z > 1) {
    // The hood leans back a little; v runs up its opening, n comes out of it.
    const Z = z - 1.55, v = Z * 0.95 + y * 0.31, n = Z * 0.31 - y * 0.95;
    add(smax(egg(x, v + 0.04, n + 0.02, 0.76, 0.46, 0.5), -v - 0.32, 0.18), 0);
    const o = (abs(x / 0.44) ** 3 + abs((v - 0.0) / 0.27) ** 3) ** (1 / 3) - 1;
    carve(max(o * 0.27, 0.2 - n), 0.07, 2);
    if (o < 0.1) for (const h of [-0.15, 0, 0.15]) melt(limb(x, v, n, -0.26, h, 0.2, 0.26, h, 0.2, 0.05), 0.04, 2);
  }
  return dist();
}, { step: 0.7 });

// --- SodieCaps: Pajamas Desk Toy ----------------------------------------------------
// A furry onesie flopped on its belly: the head is a keycap turned over, stem to the front; stubby arms, and two feet
// with a pad on the sole sticking out behind.
const h49Pajamas = (deco) => (x, y, z) => {
  const ax = abs(x);
  begin();
  // Back and belly, sagging towards the hips.
  add(egg(x, y - 0.12, z - 0.4, 0.58, 0.8, 0.44), 0);
  melt(limb(x, y, z, 0, -0.5, 0.46, 0, 0.45, 0.36, 0.43, 0.36), 0.12, 0);
  // Arms on the desk, legs behind.
  melt(limb(ax, y, z, 0.42, -0.42, 0.28, 0.86, -0.72, 0.14, 0.2, 0.14), 0.12, 0);
  melt(limb(ax, y, z, 0.26, 0.6, 0.26, 0.42, 0.98, 0.17, 0.2, 0.17), 0.1, 0);
  // Fur: short ridges that wander.
  if (dist() < 0.06) swell(0.013 * sin(ax * 30 + 6 * noise(x * 4, y * 4, z * 4, 2) + z * 14) * smooth(-0.8, -0.6, y));
  // The head: a key seen from below, wide at the opening and tipped up a little.
  const Y = -y - 0.62, H = z - 0.52, n = Y * 0.95 + H * 0.31, h = H * 0.95 - Y * 0.31 + 0.06, w = 0.42 + 0.14 * clamp(n / 0.36);
  melt(smax(rect(x, h, w, w * 0.94, 0.14) * 0.94, abs(n - 0.02) - 0.35, 0.05), 0.3, 0);
  if (n > 0.1) {
    carve(max(rect(x, h, 0.48, 0.445, 0.1), 0.34 - n), 0.02, 1);
    add(max(min(rect(x, h, 0.12, 0.04), rect(x, h, 0.04, 0.12)), abs(n - 0.38) - 0.09), 2);
  }
  // Pads on the soles, which are turned outwards.
  if (y > 0.7) paint(max(hypot(y - 1.0, z - 0.2) - 0.125, 0.5 - ax), 3);
  deco?.(x, y, z, ax);
  return smax(dist(), -z, 0.03);
};
model('4d7651fc', 'SodieCaps', 'Pajamas Desk Toy', 'body face stem pad mark eye glint', { face: 'body', stem: 'body', pad: 'body', mark: 'pad', eye: 'body', glint: 'eye' }, h49Pajamas((x, y, z) => {
  // One sole carries the maker's little face.
  if (y > 0.8 && x < -0.5) paint(min(hypot(abs(y - 1.0) - 0.05, z - 0.24) - 0.026, rect(y - 1.0, z - 0.15, 0.05, 0.02)), 4);
}), {
  step: 0.65,
  shapes: {
    // Two soot sprites with white eyes ride on its back.
    soot: { step: 0.65, of: (name, at) => at === 1, map: h49Pajamas((x, y, z, ax) => {
      const d = hypot(ax - 0.36, y + 0.06, z - 0.72);
      if (d < 0.3) { add(d - 0.15 - 0.025 * sin(atan2(y + 0.06, ax - 0.36) * 13), 5); paint(hypot(abs(ax - 0.36) - 0.05, y + 0.12) - 0.036, 6); paint(hypot(abs(ax - 0.36) - 0.045, y + 0.13) - 0.014, 5); }
    }) },
    // Paint flicked over the back and the head in long drips.
    gold: { step: 0.65, of: (name, at) => at === 2, map: h49Pajamas((x, y, z) => {
      if (dist() > 0.05) return;
      const k = noise(x * 9 + y * 3, y * 3.2 - z * 2, z * 4, 7), s = noise(x * 13, y * 13, z * 13, 4);
      if (z > 0.25 && (k > 0.68 || s > 0.8)) paint(-1, 4);
    }) },
  },
});

// --- BKM Caps: Stemface Samson ---------------------------------------------------------
// A strongman with a keycap for a head, seen from below: a square hood with the stem in the middle where the face would be.
// Slabs of muscle, arms down to the knees, fists, short trousers with a rolled band, big bare feet. A cap can sit in the hood.
const h49Samson = ({ deco, cap: face } = {}) => (x, y, z) => {
  const ax = abs(x);
  begin();
  if (z > 0.72) {
    // Trunk: ribs, chest, six-pack, neck muscles.
    add(egg(x, y, z - 1.14, 0.4, 0.27, 0.38), 0);
    melt(egg(x, y, z - 0.86, 0.34, 0.25, 0.32), 0.12, 0);
    melt(limb(ax, y, z, 0.1, 0.06, 1.5, 0.42, 0.04, 1.32, 0.16, 0.13), 0.1, 0);
    if (y < 0) {
      melt(egg(ax - 0.17, y + 0.2, z - 1.2, 0.18, 0.12, 0.12), 0.02, 0);
      const r = clamp(round((z - 0.92) / 0.11), -1, 1);
      melt(egg(ax - 0.085, y + 0.215, z - 0.92 - 0.11 * r, 0.09, 0.06, 0.056), 0.012, 0);
      melt(limb(ax, y, z, 0.27, -0.16, 1.04, 0.24, -0.17, 0.8, 0.07, 0.06), 0.03, 0);
    }
  }
  // Arms: ridged shoulders, forearms thicker than the upper arms, fists.
  const am = x < 0 ? 8 : 9;
  if (ax > 0.25) {
    if (z > 1) add(egg(ax - 0.5, y - 0.02, z - 1.31, 0.19, 0.2, 0.18) - 0.012 * sin(ax * 38 - z * 22), am);
    melt(limb(ax, y, z, 0.54, 0.0, 1.22, 0.66, -0.03, 0.96, 0.14, 0.15), 0.04, am);
    melt(limb(ax, y, z, 0.68, -0.05, 0.92, 0.63, -0.15, 0.56, 0.185, 0.15), 0.05, am);
    const g = every(z - 0.45, 4, 0.075);
    melt(box(ax - 0.62, y + 0.2, z - 0.45, 0.15, 0.17, 0.16, 0.08), 0.04, am);
    if (y < -0.2 && z < 0.7) { melt(limb(ax, y, g, 0.52, -0.37, 0, 0.7, -0.36, 0, 0.042), 0.015, am); melt(limb(ax, y, z, 0.46, -0.28, 0.6, 0.54, -0.4, 0.5, 0.05), 0.02, am); }
  }
  if (z < 0.95) {
    // Trousers with a thick rolled band, legs, feet with five toes each.
    const s = smax(hypot(x / 1.36, y) - 0.3, abs(z - 0.62) - 0.2, 0.1);
    add(smin(s, smax(hypot((ax - 0.21) / 1.05, y) - 0.21, abs(z - 0.45) - 0.17, 0.05), 0.08), 1);
    add(hypot(hypot(x / 1.32, y) - 0.29, (z - 0.8) * 1.0) - 0.05, 2);
    add(limb(ax, y, z, 0.25, 0.03, 0.4, 0.29, 0.02, 0.12, 0.14, 0.13), x < 0 ? 6 : 7);
    const m = x < 0 ? 6 : 7;
    melt(limb(ax, y, z, 0.3, 0.04, 0.09, 0.44, -0.34, 0.06, 0.13, 0.13), 0.05, m);
    if (y < -0.2) { const p = (ax - 0.46) * 0.93 + (y + 0.47) * 0.36, q = (y + 0.47) * 0.93 - (ax - 0.46) * 0.36; melt(egg(every(p, 5, 0.066), q + 0.25 * p * p, z - 0.055, 0.036, 0.07, 0.06), 0.015, m); }
  }
  if (z > 1.3) {
    // The hood, tipped back a little: v runs up it, n comes out of the opening.
    const Z = z - 1.7, v = Z * 0.94 + y * 0.34, n = Z * 0.34 - y * 0.94, w = 0.2 + 0.09 * clamp((n + 0.26) / 0.44);
    melt(smax(rect(x, v, w, w * 1.02, 0.1) * 0.97, abs(n + 0.02) - 0.22, 0.07), 0.05, 3);
    if (n > -0.05) {
      carve(max(rect(x, v, 0.222, 0.228, 0.05), 0.05 - n), 0.025, 4);
      if (face) { add(smax(rect(x, v, 0.19, 0.195, 0.05), n - 0.15, 0.03), 10); face(x, v, n - 0.15); }
      else { add(max(rect(x, v, 0.095, 0.095, 0.015), n - 0.1), 4); paint(max(min(rect(x, v, 0.082, 0.018), rect(x, v, 0.018, 0.082)), 0.08 - n), 5); }
    }
  }
  if (deco && dist() < 0.05) deco(x, y, z, ax);
  return smax(dist(), -z, 0.02);
};
// Photo places (0-250) of a front view turned into places on the figure.
const h49At = (k, cx, foot, l) => l.map((v, i) => (i % 2 ? (foot - v) * k : (v - cx) * k));
const h49Segs = (x, z, l, r) => { let d = 9; for (let i = 0; i < l.length; i += 4) d = min(d, line(x, z, l[i], l[i + 1], l[i + 2], l[i + 3], r)); return d; };
/** Dashes in rows; p is the first of n colors, tilt turns each its own way. */
const h49Dash = (x, z, p, n, w, h, share, tilt = 0) => {
  const r = floor(z / h), u = x / w + h49Hash(r, 3) * 3, i = floor(u), q = h49Hash(i, r); if (q > share) return;
  const a = tilt * (h49Hash(i, r + 9) - 0.5), U = (u - i - 0.5) * w, V = z - (r + 0.5) * h;
  paint(rect(U * cos(a) - V * sin(a), U * sin(a) + V * cos(a), min(w * 0.36, 0.055), 0.017), p + floor((q / share) * n));
};
// The War Face cap: ringed eyes, knotted brows, bared teeth.
const h49War = (brow) => (x, v, n) => {
  const ax = abs(x);
  melt(limb(ax, v, n, 0.05, 0.05, 0.0, 0.14, 0.11, 0.0, 0.03), 0.01, brow);
  melt(ring(ax - 0.115, v, n, 0.055, 0.022), 0.01, 10);
  add(ball(ax - 0.115, v, n, 0.045), 16); paint(hypot(ax - 0.115, v) - 0.016, 17);
  melt(egg(x, v + 0.02, n, 0.035, 0.05, 0.04), 0.02, 10);
  add(box(x, v + 0.115, n, 0.1, 0.03, 0.02, 0.01), 18);
};
const H49_ORANGE = h49At(0.01026, 124, 218, [120, 75, 125, 95, 65, 113, 78, 133, 122, 157, 117, 168]);
const H49_PINK = h49At(0.01026, 124, 218, [155, 83, 146, 104, 146, 104, 143, 116, 105, 133, 132, 158, 152, 152, 167, 143, 184, 116, 180, 124]);
const H49_WHITE = h49At(0.01026, 124, 218, [102, 110, 123, 120, 152, 157, 162, 163]);
// White bones of the Bones colorway, right half: shoulder, ribs, arms, thighs, hip.
const H49_BONE = h49At(0.0083, 128, 240, [134, 74, 158, 70, 158, 70, 166, 88, 131, 100, 158, 98, 158, 98, 166, 104, 131, 112, 160, 111, 160, 111, 166, 117, 131, 123, 158, 124, 133, 135, 150, 137, 176, 66, 186, 100, 194, 114, 204, 150, 176, 158, 177, 192, 192, 172, 194, 186, 204, 176, 216, 184, 200, 192, 214, 192, 139, 168, 152, 166]);
const H49_KNOB = h49At(0.0083, 128, 240, [175, 62, 187, 103, 193, 112, 205, 154, 176, 156, 177, 194, 166, 90]);
// Circuit traces of the Trace colorway.
const H49_TRACE = h49At(0.0094, 128, 232, [108, 82, 108, 96, 108, 96, 122, 104, 122, 104, 122, 122, 112, 110, 112, 128, 112, 128, 128, 138, 128, 138, 128, 148, 136, 78, 136, 92, 136, 92, 152, 92, 152, 82, 152, 106, 132, 116, 146, 116, 146, 116, 146, 130, 134, 128, 160, 128, 160, 118, 160, 138, 100, 132, 110, 140, 138, 138, 138, 146]);
const H49_SAMSON = 'body shorts band rim socket stem footl footr arml armr face p1 p2 p3 p4 p5 eye pupil tooth';
model('7e53cd56', 'BKM Caps', 'Stemface Samson: Keycap Display', H49_SAMSON, { shorts: 'body', band: 'shorts', rim: 'body', socket: 'rim', stem: 'socket', footl: 'body', footr: 'body', arml: 'body', armr: 'body', face: 'rim', p1: 'body', p2: 'p1', p3: 'p1', p4: 'p1', p5: 'p1', tooth: 'eye' }, h49Samson(), {
  name: 'Stemface Samson', step: 0.6, defaults: { eye: '#f0eeea', pupil: '#1c1b1f' },
  shapes: {
    // Colored sticks cast into the dark resin.
    sticks: { step: 0.6, of: (name, at) => at === 3, map: h49Samson({ deco: (x, y, z) => { paint(h49Segs(x, z, H49_ORANGE, 0.036), 11); paint(h49Segs(x, z, H49_PINK, 0.042), 12); paint(h49Segs(x, z, H49_WHITE, 0.034), 13); } }) },
    // Trousers printed with short strokes.
    print: { step: 0.6, of: (name, at) => at === 4, map: h49Samson({ deco: (x, y, z) => { if (material() === 1) h49Dash(x + y, z, 11, 2, 0.12, 0.09, 0.6, 6); } }) },
    // Flecks of paint from head to toe.
    fleck: { step: 0.6, of: (name, at) => at === 5, map: h49Samson({ deco: (x, y, z) => { const m = material(); if (m !== 1 && m !== 2 && noise(x * 11, y * 11, z * 11, 5) > 0.76) paint(-1, 11); } }) },
    // Short level dashes in five colors.
    dash: { step: 0.6, of: (name, at) => at === 7, map: h49Samson({ deco: (x, y, z) => h49Dash(x + y * 0.4, z, 11, 5, 0.17, 0.085, 0.52) }) },
    // A frosted doughnut: sprinkles on the trousers and on the War Face in the hood.
    sprinkle: { step: 0.6, of: (name, at) => at === 9, map: h49Samson({ cap: h49War(10), deco: (x, y, z) => { if (material() === 1) h49Dash(x + y, z, 12, 4, 0.105, 0.08, 0.65, 6); } }) },
    // Blue flowers and tendrils on white trousers, a row of points above the band.
    delft: { step: 0.6, of: (name, at) => at === 14, map: h49Samson({ deco: (x, y, z) => {
      if (material() === 1) { const n = noise(x * 8, y * 8, z * 8, 3); if (abs(n - 0.5) < 0.05 || noise(x * 10, y * 10, z * 10, 8) > 0.68) paint(-1, 11); }
      else if (material() === 0) paint(abs(z - 0.885) - 0.03 - 0.02 * sin((x + y) * 50), 11);
    } }) },
    // A tracksuit: pale piping down the chest and round the arms, orange bars.
    glenn: { step: 0.6, of: (name, at) => at === 15, map: h49Samson({ cap: h49War(11), deco: (x, y, z, ax) => {
      const m = material();
      if (m === 0 && y < 0 && z < 1.4) { paint(abs(ax - 0.27) - 0.024, 12); if (x < 0) paint(max(abs(abs(z - 1.24) - 0.03) - 0.016, abs(ax - 0.3) - 0.06), 11); }
      if (m === 8) { paint(abs(z - 0.76) - 0.035, 12); paint(max(abs(z - 0.76) - 0.05, abs(x + 0.68) - 0.03, y), 11); }
      if (m === 1 && y < 0) { if (x < 0) paint(max(abs(every(z - 0.5, 3, 0.08)) - 0.02, abs(ax - 0.24) - 0.07), 11); else paint(max(abs(every(ax - 0.36, 2, 0.05)) - 0.014, 0.6 - z), 11); }
    } }) },
    // A skeleton painted on, and the War Face as a skull.
    bones: { step: 0.6, of: (name, at) => at === 16, map: h49Samson({ cap: h49War(10), deco: (x, y, z, ax) => {
      if (z > 1.5) return;
      const back = y > 0.02;
      let d = min(h49Segs(ax, z, H49_BONE, 0.025), line(x, z, 0, 1.28, 0, 0.8, back ? 0.03 : 0.02), rect(x, z - 1.2, 0.05, 0.03, 0.01));
      for (let i = 0; i < H49_KNOB.length; i += 2) d = min(d, hypot(ax - H49_KNOB[i], z - H49_KNOB[i + 1]) - 0.036);
      d = min(d, max(disc(ax - 0.12, z - 0.57, 0.13, 0.09), -disc(ax - 0.08, z - 0.54, 0.045, 0.03)));
      paint(d, 11);
    } }) },
    // Glowing paisley drops, rings and dots on the skin; the face glows in the hood.
    paisley: { step: 0.6, of: (name, at) => at === 17, map: h49Samson({ cap: h49War(10), deco: (x, y, z, ax) => {
      const m = material(); if (z > 1.42 || (m !== 0 && m !== 8 && m !== 9)) return;
      // A drop with a hole and a dot in every other cell of the grid, a small ring or a pair of dots in the rest.
      const X = y > 0 ? -x : x, j = round(z / 0.25), i = round(X / 0.27 + 0.5 * (j & 1)), u = X - (i - 0.5 * (j & 1)) * 0.27, v = z - j * 0.25, q = h49Hash(i, j), a = q * 9, p = u * cos(a) + v * sin(a), w = v * cos(a) - u * sin(a);
      if (q < 0.72) { const d = limb(p, w, 0, 0, -0.025, 0, 0.035, 0.09, 0, 0.082, 0.012); paint(max(d, -d - 0.03), 11); paint(hypot(p, w + 0.03) - 0.02, 11); } else paint(abs(hypot(u, v) - 0.05) - 0.017, 11);
      paint(hypot(abs(u) - 0.135, v - 0.02) - 0.018, 11);
    } }) },
    // White circuit traces over the chest and belly.
    trace: { step: 0.6, of: (name, at) => at === 18, map: h49Samson({ deco: (x, y, z) => { if (material() === 0) { paint(h49Segs(y > 0 ? -x : x, z, H49_TRACE, 0.017), 11); if (y < 0) paint(max(abs(every(x + 0.17, 4, 0.035)) - 0.01, abs(z - 1.3) - 0.045), 11); } } }) },
    // Pale skulls on the skin, bones on black trousers; a lopsided one-eyed face and a bump in the hood.
    skulls: { step: 0.6, of: (name, at) => at === 19, map: h49Samson({
      cap: (x, v, n) => {
        paint(-1, 4);
        add(egg(x + 0.045, v + 0.055, n - 0.0, 0.125, 0.12, 0.06), 10); add(egg(x - 0.06, v - 0.125, n - 0.0, 0.07, 0.055, 0.06), 10);
        add(limb(x, v, n, 0.08, -0.02, 0.0, 0.16, 0.03, 0.0, 0.03, 0.02), 10);
        add(ball(x - 0.01, v + 0.02, n - 0.05, 0.04), 16); paint(hypot(x - 0.012, v + 0.02) - 0.016, 17);
        paint(line(x, v, -0.12, -0.03, -0.075, -0.045, 0.012), 17); paint(line(x, v, -0.09, -0.115, 0.0, -0.11, 0.012), 17);
        paint(min(line(x, v, 0.03, 0.14, 0.09, 0.11, 0.012), line(x, v, 0.05, 0.1, 0.075, 0.155, 0.012)), 17);
      },
      deco: (x, y, z) => {
        const m = material(), s = y > 0 ? -x : x;
        if (m === 1) { const i = round(s / 0.24), j = round((z - 0.1 * (i & 1)) / 0.22), a = h49Hash(i, j) * 3, u = s - i * 0.24, v = z - 0.1 * (i & 1) - j * 0.22, p = u * cos(a) + v * sin(a), q = v * cos(a) - u * sin(a); paint(min(rect(p, q, 0.055, 0.017), hypot(abs(p) - 0.055, abs(q) - 0.018) - 0.02), 12); }
        else if (m !== 2 && z < 1.4) for (const [a, b] of [[0.02, 1.32], [-0.3, 1.16], [0.1, 1.04], [-0.12, 0.93], [0.27, 0.96], [-0.68, 1.02], [0.7, 0.8]]) {
          const u = (s - a) * 0.8, v = (z - b) * 0.8; if (abs(u) > 0.08 || abs(v) > 0.09) continue;
          paint(max(min(disc(u, v - 0.01, 0.055, 0.048), rect(u, v + 0.045, 0.032, 0.025)), 0.024 - hypot(abs(u) - 0.024, v)), 11);
        }
      } }) },
    // Honey runs out of the hood, down the chest and over one fist; a bear's snout and ears under it, white dots on the belly.
    goo: { step: 0.6, of: (name, at) => at === 20, map: h49Samson({
      cap: (x, v, n) => {
        paint(-(v + 0.055 + 0.05 * sin(x * 34) + 0.03 * sin(x * 19 + 1)), 11);
        melt(ring(abs(x) - 0.12, v - 0.13, n, 0.035, 0.02), 0.01, 11); paint(hypot(abs(x) - 0.12, v - 0.13) - 0.03, 0);
        add(egg(x + 0.02, v + 0.105, n - 0.02, 0.075, 0.07, 0.09), 13); add(egg(x + 0.02, v + 0.085, n - 0.1, 0.04, 0.032, 0.03), 17);
      },
      deco: (x, y, z) => {
        const m = material();
        if (y < 0.05 && m !== 3 && m !== 4) {
          if (m < 3) paint(min(line(x, z, -0.1, 1.46, -0.1, 1.33, 0.04), line(x, z, -0.09, 1.44, 0.03, 1.4, 0.035), line(x, z, 0.07, 1.4, 0.075, 1.2, 0.03), line(x, z, -0.08, 1.0, -0.08, 0.5, 0.028), line(x, z, 0.12, 1.02, 0.13, 0.86, 0.03), line(x, z, 0.13, 0.76, 0.12, 0.5, 0.04), line(x, z, 0.2, 0.74, 0.21, 0.6, 0.022)), 11);
          if (m === 0) { const u = every(x - 0.13, 5, 0.085), w = every(z - 0.98, 5, 0.085); if (h49Hash(round(x / 0.085), round(z / 0.085)) < 0.75 && x > -0.08) paint(hypot(u, w) - 0.017, 12); paint(rect(x + 0.32, z - 1.2, 0.03, 0.06, 0.02), 12); }
        }
        if (m === 9) paint(z - 0.58 - 0.08 * sin(x * 30 + y * 22), 11);
      } }) },
  },
});

// --- Artkey: Sirius Toy Exosuit --------------------------------------------------------------
// The cat astronaut as a figure: a helmet as big as the rest of it with a glossy visor, a fat muzzle and round earphones with
// a cross, leaping off a heap of glossy bubbles on two pillars, one sole kicked out at you and a paw thrown up behind.

/** The helmet, its middle at height hz and tipped back a little. deco(x, ax, v, n) goes on in its own frame: v up, n out. */
const h49Helm = (x, y, z, hz, { ears = 3, visor = true, trim = true, deco } = {}) => {
  const Z = z - hz, v = Z * 0.95 + y * 0.31, n = Z * 0.31 - y * 0.95, ax = abs(x);
  if (hypot(x, v - 0.1, n) > 1) { add(hypot(x, v - 0.1, n) - 0.8, 0); return; }
  add(egg(x, v, n, 0.42, 0.37, 0.4), 0);
  melt(smax(egg(x, v + 0.1, n - 0.03, 0.4, 0.27, 0.41), -v - 0.28, 0.05), 0.06, 0);
  // Ears: flat, sharp, dark inside.
  if (v > 0.1 && (x < 0 ? ears & 1 : ears & 2)) {
    const d = poly(ax, v, [0.0, 0.2, 0.26, 0.65, 0.5, 0.08]);
    add(smax(d, abs(n + 0.02) - 0.08, 0.05), 17); paint(max(d + 0.03, 0.02 - n), 2);
  }
  if (visor) { const d = egg(x, v - 0.06, n - 0.07, 0.345, 0.325, 0.38); paint(max(d - 0.035, -n - 0.02), 8); add(max(d, -v - 0.1), 1); }
  // Muzzle: two short lobes and a nose between two long cheeks.
  add(egg(ax - 0.2, v + 0.13, n - 0.34, 0.165, 0.085, 0.11), 3);
  add(egg(ax - 0.062, v + 0.11, n - 0.45, 0.075, 0.075, 0.08), 4);
  add(egg(x, v + 0.045, n - 0.52, 0.055, 0.045, 0.045), 5);
  // Earphones with a cross in the middle; the collar.
  if (ax > 0.28) {
    const r = hypot(v + 0.02, n + 0.02), a = (v + n) * 0.707, b = (v - n - 0.04 + 0.04) * 0.707;
    add(smax(r - 0.18, abs(ax - 0.41) - 0.085, 0.05), 6);
    carve(max(r - 0.115, 0.46 - ax), 0.015, 8);
    if (ax > 0.4) paint(max(min(abs(a + 0.014), abs(b)) - 0.03, r - 0.11), 7);
  }
  if (trim) add(hypot(hypot(x, n - 0.03) - 0.35, v + 0.29) - 0.042, 8);
  deco?.(x, ax, v, n);
};
/** A star lying on a slope that faces up and to the front. */
const h49Astro = (x, y, z, cx, cy, cz, r, m) => {
  const X = x - cx, Y = y - cy, Z = z - cz, q = hypot(X, Y, Z); if (q > r * 2) { add(q - r * 1.2, m); return; }
  add(smax(h49Star(X, (Y + Z) * 0.707, r), abs((Z - Y) * 0.707) - r * 0.4, 0.05), m);
};
const H49_CLOUD = [-0.4, 0.14, 0.2, 0.25, -0.46, -0.2, 0.08, 0.25, 0.0, -0.14, 0.08, 0.26, 0.45, 0.1, 0.15, 0.29, -0.06, -0.44, 0.04, 0.19, 0.18, -0.42, 0.04, 0.15, 0.4, -0.3, 0.06, 0.2, 0.08, 0.36, 0.08, 0.28, -0.26, -0.43, 0.02, 0.12, -0.34, 0.42, 0.05, 0.21, 0.4, 0.4, 0.06, 0.2];
/** The heap of bubbles with its three stars and the two pillars. */
const h49Heap = (x, y, z) => {
  if (z > 0.95) { add(z - 0.6, 14); return; }
  let d = 9;
  for (let i = 0; i < H49_CLOUD.length; i += 4) d = min(d, ball(x - H49_CLOUD[i], y - H49_CLOUD[i + 1], z - H49_CLOUD[i + 2], H49_CLOUD[i + 3]));
  add(smax(d, -z, 0.02), 14);
  add(limb(x, y, z, 0.0, -0.08, 0.25, 0.0, -0.08, 0.58, 0.065, 0.05), 16); add(limb(x, y, z, 0.24, 0.06, 0.25, 0.24, 0.05, 0.58, 0.065, 0.05), 16);
  h49Astro(x, y, z, -0.52, 0.0, 0.45, 0.15, 15); h49Astro(x, y, z, 0.04, -0.33, 0.28, 0.14, 15); h49Astro(x, y, z, 0.62, 0.16, 0.42, 0.11, 15);
};
/** The leaping body between hips and collar. hand: leaves the right arm bare or not. */
const h49Leap = (x, y, z, { ball: belly = 9, shin = 12 } = {}) => {
  const q = hypot(x, y, z - 0.85); if (q > 0.95) { add(q - 0.72, 9); return; }
  // Trunk running down into the leg it stands on.
  add(limb(x, y, z, 0, -0.02, 1.0, 0.0, -0.08, 0.74, 0.2, 0.185), belly);
  add(smax(hypot(x, y + 0.08) - 0.165, abs(z - 0.58) - 0.05, 0.04), 10); add(smax(hypot(x, y + 0.08) - 0.15, abs(z - 0.525) - 0.03, 0.02), 8);
  add(egg(x, y + 0.21, z - 1.0, 0.06, 0.03, 0.05), 8);
  // The kick: thigh, cuff, ribbed sole.
  melt(limb(x, y, z, -0.06, -0.08, 0.88, -0.2, -0.38, 0.86, 0.15, 0.14), 0.05, 9);
  const s = (x + 0.2) * -0.42 + (y + 0.4) * -0.9, r = sqrt(max(0, (x + 0.2) ** 2 + (y + 0.4) ** 2 + (z - 0.85) ** 2 - s * s));
  add(smax(r - 0.175, abs(s - 0.04) - 0.05, 0.03), 10); add(smax(r - 0.165, abs(s - 0.1) - 0.04, 0.03), 11);
  if (s > 0.12) carve(max(r - 0.125, abs(every(z - 0.85, 3, 0.085)) - 0.018, 0.125 - s), 0.01, 8);
  // The other leg, folded back in its armor; the paw thrown up.
  add(limb(x, y, z, 0.2, 0.0, 1.0, 0.26, 0.03, 0.92, 0.1, 0.1), 10);
  add(limb(x, y, z, 0.27, 0.03, 0.86, 0.29, 0.03, 0.74, 0.1, 0.12), shin); add(limb(x, y, z, 0.29, 0.03, 0.72, 0.25, 0.05, 0.58, 0.115, 0.075), shin);
  add(limb(x, y, z, 0.24, 0.12, 1.06, 0.42, 0.22, 1.14, 0.08, 0.08), 12);
  add(limb(x, y, z, 0.44, 0.22, 1.13, 0.54, 0.2, 0.97, 0.1, 0.095), 13); add(limb(x, y, z, 0.5, 0.12, 1.1, 0.57, 0.12, 1.0, 0.05, 0.05), 13);
};
/** The standing body, before it is drawn larger: trunk, arms hanging, boots. */
const h49Stand = (x, y, z) => {
  const ax = abs(x);
  add(egg(x, y, z - 0.5, 0.24, 0.2, 0.28), 9);
  add(limb(ax, y, z, 0.2, 0.0, 0.66, 0.31, -0.03, 0.42, 0.075, 0.08), 12); add(ball(ax - 0.32, y + 0.05, z - 0.32, 0.085), 13);
  add(limb(ax, y, z, 0.11, 0, 0.32, 0.125, 0, 0.16, 0.115, 0.115), 9);
  add(smax(hypot(ax - 0.13, y) - 0.13, abs(z - 0.17) - 0.05, 0.03), 11); add(smax(egg(ax - 0.135, y + 0.05, z - 0.09, 0.13, 0.19, 0.115), 0.03 - z, 0.02), 11);
  add(smax(disc(ax - 0.135, y + 0.05, 0.135, 0.195), max(z - 0.045, -z), 0.02), 8);
};
const h49Jump = (helm, more) => (x, y, z) => { begin(); h49Heap(x, y, z); h49Leap(x, y, z, more); h49Helm(x, y, z, 1.38, helm); more?.deco?.(x, y, z); return dist(); };
const h49Still = (k, helm, deco) => (X, Y, Z) => { const x = X / k, y = Y / k, z = Z / k; begin(); h49Stand(x, y, z); h49Helm(x, y, z, 0.98, helm); deco?.(x, y, z); return dist() * k; };
/** A small mushroom: stalk from a to b, cap on top. */
const h49Shroom = (x, y, z, ax, ay, az, bx, by, bz, r, cap_, stalk) => { add(limb(x, y, z, ax, ay, az, bx, by, bz, r * 0.4, r * 0.3), stalk); add(smax(egg(x - bx, y - by, z - bz, r, r, r * 0.5), bz - 0.01 - z, 0.02), cap_); if (material() === cap_ && hypot(x - bx, y - by, z - bz) < r + 0.03) paint(z - bz - 0.01, stalk); };

model('d3326874', 'Artkey', 'Sirius: Toy Exosuit', 'body visor ear cheek snout nose phone cross trim suit cuff sole arm paw cloud star pillar shell p1 p2 p3 p4 p5 p6 p7 p8 p9', {
  visor: 'body', ear: 'visor', cheek: 'snout', snout: 'body', nose: 'visor', phone: 'body', cross: 'snout', trim: 'visor', suit: 'body', cuff: 'snout', sole: 'visor', arm: 'phone', paw: 'arm', cloud: 'visor', star: 'snout', pillar: 'cloud', shell: 'body',
}, h49Jump(), {
  name: 'Sirius Toy Exosuit', step: 0.7,
  shapes: {
    // Dreamwalker: a splash of clear resin licks up behind the right ear.
    dream: { step: 0.7, of: (name, at) => at === 1, map: h49Jump({ deco: (x, ax, v, n) => { if (x > 0) { add(tube(x, v, n, [0.12, 0.34, 0.1, 0.05, 0.28, 0.42, 0.0, 0.07, 0.42, 0.46, -0.08, 0.06, 0.44, 0.62, -0.08, 0.055]), 18); add(limb(x, v, n, 0.3, 0.3, 0.12, 0.42, 0.46, -0.05, 0.05, 0.06), 18); } } }) },
    // Mushroom Kingdom: standing, under a spotted toadstool with fungi growing out of the helmet, a leafy cape, a green pack, a stick.
    mushroom: { step: 0.6, of: (name, at) => at === 7, map: h49Still(1.17, { deco: (x, ax, v, n) => {
      const b = 0.03 * sin(atan2(x, n) * 7);
      add(smax(egg(x, v - 0.04, n - 0.12, 0.43, 0.33, 0.48), 0.05 - v + b, 0.03), 18);
      paint(max(0.03 - v + b, v - b - 0.09), 20);
      paint(min(egg(x - 0.1, v - 0.27, n - 0.44, 0.14, 0.11, 0.2), egg(x + 0.17, v - 0.25, n - 0.42, 0.07, 0.07, 0.2), egg(x + 0.02, v - 0.38, n - 0.2, 0.13, 0.1, 0.12), egg(x - 0.3, v - 0.2, n - 0.3, 0.06, 0.08, 0.15)), 19);
      paint(max(hypot(ax - 0.13, v + 0.015) - 0.045, 0.2 - n), 5); paint(max(egg(ax - 0.27, v + 0.09, n - 0.4, 0.07, 0.04, 0.2), 0.2 - n), 23);
    } }, (x, y, z) => {
      h49Shroom(x, y, z, -0.3, 0.05, 1.2, -0.42, 0.1, 1.42, 0.15, 18, 21); h49Shroom(x, y, z, -0.38, 0.0, 1.12, -0.54, 0.02, 1.27, 0.12, 18, 21);
      h49Shroom(x, y, z, 0.36, 0.2, 1.1, 0.52, 0.24, 1.18, 0.12, 18, 21); h49Shroom(x, y, z, 0.38, 0.18, 0.94, 0.56, 0.22, 1.02, 0.11, 18, 21);
      add(egg(x - 0.2, y - 0.26, z - 0.62, 0.16, 0.14, 0.17), 22);
      const a = atan2(x, -y), t = abs((((a * 11) / (2 * PI)) % 1 + 1) % 1 - 0.5) * 2, R = 0.2 + (0.74 - z) * 0.5;
      if (z < 0.8 && z > 0.3) { add(smax((hypot(x, y) - R) * 0.85, max(0.46 + 0.05 * t - z, z - 0.74), 0.02), 18); if (material() === 18) paint(0.56 + 0.09 * t - z, 19); }
      add(limb(x, y, z, -0.1, -0.24, 0.42, 0.36, -0.2, 0.3, 0.026), 21);
    }) },
    // Merfolk Monarch: standing, waves with foam where the visor was, a gold crown over one ear, black fur, a spear, a blue pack.
    merfolk: { step: 0.6, of: (name, at) => at === 8, map: h49Still(1.06, { ears: 1, deco: (x, ax, v, n) => {
      if (material() === 1 || v > 0) {
        for (const [a, b, r, f] of [[-0.17, 0.14, 0.12, 0.1], [0.1, 0.16, 0.13, 0.6], [-0.02, 0.33, 0.11, 0.3], [0.24, 0.05, 0.08, 0.8]]) if (material() === 1 && n > 0) paint(coil(x - a, v - b, 0, r, 1.6, 0.02, f), 18);
        if (material() === 1 && n > 0) paint(abs(v + 0.02 - 0.02 * sin(x * 24)) - 0.012, 18);
      }
      for (const [a, b, c, r] of [[-0.31, 0.13, 0.2, 0.08], [-0.27, 0.24, 0.17, 0.09], [-0.17, 0.32, 0.17, 0.08], [-0.35, 0.02, 0.17, 0.06]]) add(ball(x - a, v - b, n - c, r), 18);
      paint(max(hypot(ax - 0.17, v + 0.065) - 0.035, 0.2 - n), 19);
      // The crown leans out over the right ear.
      const u = x - 0.2, w = v - 0.3, p = u * 0.88 - w * 0.47, q = w * 0.88 + u * 0.47, r = hypot(p, n), k = (2 * PI) / 5; let a = atan2(p, n); a -= k * round(a / k);
      if (r < 0.6 && q > -0.2 && q < 0.6) { const R = 0.15 + 0.2 * clamp(q / 0.25), top = 0.1 + 0.14 * (1 - min(1, abs(a) / (k / 2))); add(smax(abs(r - R) * 0.8 - 0.022, max(-q, q - top), 0.02), 19); add(hypot(r * cos(a) - 0.37, r * sin(a), q - 0.31) - 0.05, 19); add(limb(r * cos(a), r * sin(a), q, 0.33, 0, 0.2, 0.37, 0, 0.3, 0.025), 19); }
    } }, (x, y, z) => {
      add(egg(x - 0.26, y - 0.25, z - 0.66, 0.15, 0.13, 0.16), 20);
      if (material() === 9) paint(max(abs(x) - 0.17 + (0.72 - z) * 0.5, 0.58 - z), 12);
      add(limb(x, y, z, -0.3, -0.05, 0.36, -0.46, -0.16, 0.32, 0.045, 0.045), 12); add(limb(x, y, z, -0.46, -0.16, 0.32, -0.6, -0.26, 0.29, 0.055, 0.012), 19);
    }) },
    // Reaching For The Stars: standing, a mop of white fur with gold stars, striped sleeves, starry boots, a banded tail and a hatful of stars.
    stars: { step: 0.7, of: (name, at) => at === 9, map: h49Still(1.17, { visor: false, deco: (x, ax, v, n) => {
      if (n > -0.25) { add(smax(egg(x, v - 0.07, n - 0.08, 0.38, 0.33, 0.4) - 0.018 * abs(sin(x * 17 + 0.8 * sin(v * 9))), -v - 0.06 - 0.03 * abs(sin(x * 17)), 0.03), 1); }
      for (const [a, b, r] of [[-0.2, 0.16, 0.12], [0.08, 0.1, 0.12], [0.1, 0.29, 0.085]]) { const d = h49Star(x - a, v - b, r); if (n > 0 && d < 0.1) raise(d, 0.03, 18, 0.02); }
    } }, (x, y, z) => {
      if (material() === 12 && sin(z * 62) > 0) paint(-1, 19);
      if (material() === 9 && z < 0.32 && sin(z * 62) > 0) paint(-1, 19);
      if (material() === 11) { const u = every(abs(x) - 0.13, 3, 0.1), w = every(z - 0.1, 2, 0.09); paint(hypot(u, w) - 0.022, 20); }
      if (material() === 9 && y < 0) paint(max(abs(x) - 0.14 + (0.74 - z) * 0.6, 0.6 - z), 20);
      add(limb(x, y, z, 0.12, 0.2, 0.2, 0.4, 0.22, 0.17, 0.09, 0.16), 21); if (material() === 21) paint(max(abs(x - 0.3) - 0.05, 0.12 - y), 20);
      const hx = x + 0.44, hy = y + 0.1, r = hypot(hx, hy);
      add(egg(hx, hy, z - 0.08, 0.15, 0.15, 0.09), 21); add(ring(hx, hy, z - 0.16, 0.12, 0.03), 21); add(smax(hypot(hx, hy, z - 0.15) - 0.11, r - 0.11, 0.02) + 0.012 * sin(hx * 60) * sin(hy * 60), 18);
      add(egg(x - 0.42, y - 0.22, z - 0.72, 0.12, 0.05, 0.1), 22);
    }) },
    // Bubbly Bumble: a clown. Face paint, red nose, party hat over one ear, hands for earphones, a ruff, a balloon dog, a red balloon.
    clown: { step: 0.72, of: (name, at) => at === 10, map: h49Jump({ ears: 1, trim: false, deco: (x, ax, v, n) => {
      add(ball(x, v + 0.03, n - 0.52, 0.09), 18);
      add(egg(ax - 0.2, v + 0.1, n - 0.45, 0.055, 0.05, 0.05), 18); paint(max(abs(v + 0.17 - ax * 0.25) - 0.018, 0.3 - n, ax - 0.26), 18);
      if (n > 0.1) { const s = x - 0.16, t = v - 0.13; paint(min(abs(s) / 0.05 + abs(t) / 0.15, abs(s) / 0.13 + abs(t) / 0.04) * 0.04 - 0.04, 19); const u = x + 0.19, w = v - 0.15; let a = atan2(w, u); a -= 1.2566 * round(a / 1.2566); const q = hypot(u, w); if (q < 0.25) raise(hypot(q * cos(a) - 0.07, q * sin(a)) - 0.042, 0.025, 20, 0.02); paint(q - 0.035, 19); }
      // Party hat.
      const p = (x - 0.2) * 0.96 - (v - 0.3) * 0.28, q = (v - 0.3) * 0.96 + (x - 0.2) * 0.28, r = hypot(p, n);
      if (q > -0.1 && r < 0.5) { add(smax((r - 0.2 + q * 0.46) * 0.9, max(-q, q - 0.38), 0.02), sin(q * 36 + atan2(p, n)) > 0 ? 18 : 21); add(ring(p, n, q, 0.2, 0.035), 18); add(ball(p, n, q - 0.41, 0.06), 18); }
      // A hand on each earphone.
      if (ax > 0.3) { add(egg(ax - 0.53, v - 0.02, n + 0.02, 0.07, 0.1, 0.11), 22); const g = every(n + 0.02, 3, 0.075); add(limb(ax, v, g, 0.55, 0.06, 0, 0.61, 0.15, 0, 0.036), 22); }
      // Ruff.
      const c = atan2(x, n - 0.03), R = hypot(x, n - 0.03); add(smax(abs(v + 0.32) - 0.07, R - 0.41 - 0.03 * sin(c * 20), 0.03), 23); if (material() === 23 && sin(c * 20) < -0.4) paint(-1, 8);
    } }, { ball: 24, deco: (x, y, z) => {
      const m = material();
      if (m === 24) paint(min(hypot(every(x, 3, 0.15), every(z - 0.86, 3, 0.14)), 9) - 0.04, 5);
      if (m === 12 && z < 0.95) paint(sin(z * 60 + x * 20), 21);
      if (m === 11 && y > -0.52) paint(-1, 21);
      add(ball(x - 0.42, y - 0.08, z - 0.98, 0.15), 18); add(ball(x - 0.26, y + 0.14, z - 0.98, 0.085), 23);
      // Balloon dog.
      const X = x + 0.52, Y = y + 0.22, Z = z - 1.04; if (hypot(X, Y, Z) < 0.5) for (const [a, b, c, d] of [[-0.06, 0.02, 0.08, -0.04], [-0.06, 0.02, -0.12, 0.13], [-0.12, 0.13, -0.02, 0.15], [-0.06, 0.02, -0.14, -0.04], [0.08, -0.04, 0.04, -0.14], [0.08, -0.04, 0.13, -0.12], [0.08, -0.04, 0.13, 0.05]]) add(limb(X, Y, Z, a, 0, b, c, 0, d, 0.038, 0.03), 20);
      // Red tendrils about the pillars.
      add(tube(x, y, z, [-0.02, -0.14, 0.56, 0.04, -0.16, -0.22, 0.48, 0.04, -0.24, -0.2, 0.42, 0.045]), 18); add(tube(x, y, z, [0.28, 0, 0.58, 0.04, 0.4, -0.08, 0.5, 0.04, 0.48, -0.06, 0.46, 0.045]), 18); add(limb(x, y, z, 0.12, -0.12, 0.54, 0.14, -0.2, 0.42, 0.04, 0.045), 18);
    } }) },
    // Royal Prophet: a white hood edged in red, gold flames before the earphones, golden hair, a cape held by a striped cord.
    prophet: { step: 0.6, of: (name, at) => at === 11, map: h49Jump({ trim: false, deco: (x, ax, v, n) => {
      if (material() === 1 && n > 0) paint(min(abs(ax - 0.14 - 0.05 * sin(v * 14)) - 0.022, abs(ax - 0.05 - (0.3 - v) * 0.3) - 0.018), 19);
      add(ball(ax - 0.16, v - 0.0, n - 0.4, 0.065), 20); paint(hypot(ax - 0.15, v + 0.0) - 0.025, 5);
      // Hood: a gable over the brow, with its red hem.
      const g = poly(ax, v, [0, 0.39, 0.33, 0.18, 0.39, -0.14, 0, -0.14]), o = smax(egg(x, v - 0.02, 0, 0.5, 0.45, 1), -v - 0.12, 0.05);
      add(smax(max(o, 0.015 - g), abs(n - 0.16) - 0.22, 0.05), 0); if (material() === 0 && v > -0.13) paint(max(g - 0.055, 0.3 - n), 18);
      // Gold curls that end in flames.
      add(coil(ax - 0.37, v - 0.05, n - 0.36, 0.12, 1.3, 0.05, 0.2), 19);
      add(tube(ax, v, n, [0.3, 0.14, 0.36, 0.06, 0.36, 0.3, 0.32, 0.065, 0.46, 0.36, 0.22, 0.05, 0.5, 0.48, 0.16, 0.015]), 19); add(limb(ax, v, n, 0.36, 0.3, 0.32, 0.38, 0.46, 0.28, 0.05, 0.012), 19);
      if (material() === 6) paint(0.135 - hypot(v + 0.02, n + 0.02), 19);
    } }, { deco: (x, y, z) => {
      const a = atan2(x, -y), R = hypot(x, y), w = 0.02 * sin(a * 12);
      if (z > 0.8 && z < 1.3) { const c = smax((R - 0.36 - (1.16 - z) * 0.55 - w) * 0.8, max(0.97 + w - z, z - 1.16), 0.02); if (c < dist()) add(c, z < 1.0 + w ? 18 : 0); add(hypot(R - 0.39, z - 1.13) - 0.036, sin(a * 11) > 0 ? 19 : 5); }
      if (material() === 9) paint(max(abs(x + 0.13) - 0.03, z - 0.95), 20);
      if (material() === 12 && z < 0.95) paint((x - 0.28) + (z - 0.74) * 0.4, 20);
    } }) },
  },
});

// A whole cap shown small, turned and tipped inside a bigger piece: middle, scale, then turn, tip forward and roll.
let h50X = 0, h50Y = 0, h50Z = 0;
const h50Pose = (cx, cy, cz, k, a, b, c, mid = 0.6, face = 0) => {
  const ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), cc = cos(c), sc = sin(c), cf = cos(face) / k, sf = sin(face) / k;
  return (x, y, z) => {
    const u = (x - cx) * cf + (y - cy) * sf, v = (y - cy) * cf - (x - cx) * sf, w = (z - cz) / k, p = u * cc + w * sc, r = w * cc - u * sc, q = v * cb + r * sb;
    h50X = p * ca + q * sa; h50Y = q * ca - p * sa; h50Z = r * cb - v * sb + mid;
  };
};

// --- Dwarf Factory: Mystic Dragon The Figure -------------------------------------------------------------
// A statuette: a black turned pedestal with a bronze name plate, on it a cluster of tall crags. A long dragon winds
// through them, head up on the highest spire, and three ribbed ledges stick out of the rock.

const h50Px = (px, py) => [(px / 6.67 - 49.5) * 0.013, (180 - py / 6.67) * 0.0108];
// Crags as traced: top, foot, thickness, how far back they stand.
const h50Crags = [
  [325, 60, 345, 640, 0.15, -0.1], [425, 165, 432, 600, 0.06, 0.06], [582, 300, 545, 640, 0.085, 0.0], [506, 370, 500, 640, 0.05, 0.12], [130, 345, 155, 640, 0.07, 0.05],
  [404, 430, 402, 740, 0.065, -0.2], [280, 440, 345, 640, 0.06, -0.14], [262, 545, 372, 760, 0.09, -0.36], [165, 535, 185, 790, 0.1, -0.24], [604, 535, 545, 790, 0.075, -0.06], [545, 555, 510, 790, 0.07, -0.26],
  [452, 460, 440, 720, 0.05, -0.32], [465, 640, 455, 800, 0.09, -0.42], [105, 610, 150, 790, 0.075, -0.04], [225, 690, 235, 800, 0.08, -0.42], [350, 660, 340, 800, 0.07, -0.46], [215, 365, 235, 600, 0.05, 0.1],
  [560, 420, 520, 790, 0.09, 0.3], [460, 330, 430, 790, 0.1, 0.34], [250, 360, 280, 790, 0.11, 0.32], [150, 470, 180, 790, 0.1, 0.26], [340, 560, 340, 790, 0.12, 0.46], [215, 470, 225, 790, 0.12, 0.14],
].map(([a, b, c, d, r, y]) => { const [u, v] = h50Px(a, b), [p, q] = h50Px(c, d); return [u, y * 0.7, v, p, y * 0.78, q, r]; });
const h50Loop = (list) => list.flatMap(([a, b, y, r]) => { const [u, v] = h50Px(a, b); return [u, y, v, r]; });
const h50Snake = h50Loop([[110, 480, 0.0, 0.04], [92, 390, 0.02, 0.06], [115, 310, 0.06, 0.065], [170, 250, 0.08, 0.07], [235, 225, 0.0, 0.075], [250, 150, -0.12, 0.08], [272, 70, -0.16, 0.07]]);
const h50Back = h50Loop([[262, 260, 0.12, 0.07], [370, 205, 0.2, 0.065], [440, 185, 0.18, 0.065], [505, 235, 0.12, 0.06], [548, 310, 0.06, 0.05], [540, 400, 0.12, 0.035]]);
const h50Skin = [[395, 175], [455, 172], [515, 225], [548, 310], [470, 310], [445, 250], [400, 230]].flatMap(([a, b]) => h50Px(a, b));
// Ledges: from, to, thickness, how far forward.
const h50Ledges = [[95, 510, 300, 385, 0.062, -0.34], [452, 318, 535, 338, 0.06, -0.1], [345, 588, 415, 590, 0.055, -0.46]].map(([a, b, c, d, r, y]) => [...h50Px(a, b), ...h50Px(c, d), r, y]);

model('8eb5067', 'Dwarf Factory', 'Mystic Dragon The Figure', 'body plate letter rock deep moss dragon wing ledge', { letter: 'body', deep: 'body', moss: 'rock', wing: 'dragon' }, (x, Y, z) => {
  const r = hypot(x, Y), y = Y - 0.03 - 0.42 * max(0, z - 0.6);   // the rock leans back so that it shows its face from above
  begin();
  // The pedestal, turned on a lathe: foot, step, waist, collar.
  add(smax(r - 0.86, abs(z - 0.045) - 0.045, 0.04), 0);
  add(smax(r - 0.74, abs(z - 0.1) - 0.045, 0.04), 0);
  if (z < 0.7) {
    const w = z < 0.34 ? 0.39 + 0.3 * ((0.34 - z) / 0.2) ** 2 : 0.39 + 0.17 * ((z - 0.34) / 0.18) ** 2;
    add(smax(r - min(w, 0.7), abs(z - 0.33) - 0.22, 0.03) * 0.6, 0);
  }
  const collar = smax(r - 0.58 - 0.05 * (z - 0.58), abs(z - 0.59) - 0.075, 0.03);
  add(collar, 0);
  if (collar < 0.1 && Y < 0) {
    const a = atan2(x, -Y) * 0.58;
    add(max(collar - 0.022, rect(a, z - 0.59, 0.42, 0.055, 0.03)), 1);
    // The lettering, as a row of strokes.
    if (material() === 1 && abs(z - 0.585) < 0.03 && abs(a) < 0.4 && abs(a) > 0.03) paint(abs(((a * 13 + 20) % 1) - 0.5) - 0.24, 2);
  }
  if (z < 0.5) return dist();
  if (r > 1.25) return min(dist(), r - 1);
  // The rock: a solid heart, crags standing round it.
  const rough = 0.05 * (noise(x * 9, y * 9, z * 3, 3) - 0.5);
  add(smax(egg(x, y - 0.06, z - 0.66, 0.46, 0.26, 0.42 + 0.1 * noise(x * 6, y * 6, 1, 2)), 0.6 - z, 0.03) + rough, 4);
  for (const [a, b, c, d, e, f, t] of h50Crags) {
    // Each crag: a flat-sided splinter, broad below and sharp on top.
    const h = clamp((z - f) / (c - f)), u = x - d - (a - d) * h, v = y - e - (b - e) * h, w = t * (1.15 - 0.75 * h * h);
    const q = max(abs(u) * 0.8 + abs(v) * 0.6 - w, abs(u) - w * 1.05, z - c + abs(u) * 1.5, 0.65 - z) * 0.85;
    if (q < dist() + 0.05) add(q + rough, 3);
  }
  if (material() === 3 && dist() < 0.04) {
    const f = noise(x * 7, y * 7, z * 5, 8);
    if (f + 0.35 * (1.05 - z) > 0.68) paint(-1, 5);
    else if (noise(x * 14, y * 14, z * 3, 5) > 0.7) paint(-1, 4);
  }
  // The dragon: round the left, up the spire, and its back and folded wing on the right.
  const s = min(tube(x, y, z, h50Snake), tube(x, y, z, h50Back));
  if (s < 0.25) {
    const a = atan2(z - 1.3, x), i = round(a / 0.26) * 0.26, h = hypot(x, z - 1.3);
    add(s < 0.08 ? s - 0.014 * sin(a * 34) : s, 6);
    add(limb(h * cos(a - i), y - 0.05, h * sin(a - i), 0.42, 0, 0, 0.53, 0, 0.02, 0.04, 0.012), 6);
  }
  add(smax(poly(x, z, h50Skin), abs(y - 0.12) - 0.035, 0.03) + 0.012 * sin((x - z) * 50), 7);
  // The head, bent over the spire's tip, snout down to the left, horns up.
  if (z > 1.4) {
    add(limb(x, y, z, -0.1, -0.1, 1.77, -0.24, -0.16, 1.66, 0.075, 0.035), 6);
    add(limb(x, y, z, -0.1, -0.1, 1.72, -0.2, -0.16, 1.58, 0.05, 0.02), 6);
    add(limb(x, abs(y + 0.09), z, -0.1, 0.04, 1.8, -0.06, 0.12, 1.96, 0.045, 0.012), 6);
    add(limb(x, y, z, -0.12, -0.1, 1.8, -0.1, -0.1, 1.95, 0.05, 0.012), 6);
  }
  // Ribbed ledges.
  for (const [a, b, c, d, t, f] of h50Ledges) {
    const q = limb(x, y, z, a, f, b, c, f + 0.04, d, t);
    if (q < 0.2) add(smax(q, abs(y - f) - 0.09, 0.03) + 0.012 * sin((x + z * 0.5) * 70), 8);
  }
  add(limb(x, y, z, -0.56, -0.32, 1.0, -0.55, -0.26, 0.86, 0.075, 0.05) + 0.01 * sin(z * 70), 8);
  return dist();
}, { step: 0.55, defaults: { deep: '#15161b' } });

// --- Dwarf Factory: McWhale The Figure -------------------------------------------------------------------
// The McWhale cap riding on a walker: a low square hull with a lens and a crossed plate in front, white rails along
// its sides and six jointed legs that end in armoured claws. In 2021 the cap sits on it, in 2022 it hovers above.

const h50Claw = [0.25, 0.63, 0.36, 0.64, 0.46, 0.52, 0.53, 0.24, 0.5, 0, 0.45, 0, 0.4, 0.24, 0.31, 0.44];
const h50Legs = [[0.42, -0.4, 0.68, -0.733], [0.5, 0.02, 1, 0], [0.42, 0.42, 0.68, 0.733]];
// Numbers from 12: leg limb joint bolt patch hull mark ink lens seat rail.
const h50Walker = (x, y, z, open) => {
  const ax = abs(x);
  // Hull, its front face with lens, two buttons and the crossed plate, a bumper tube below.
  const hull = smax(rect(x, y, 0.47, 0.47, 0.07), abs(z - 0.42) - 0.14, 0.04);
  add(hull, 17);
  if (hull < 0.15) {
    add(box(x, y, z - 0.29, 0.44, 0.44, 0.06, 0.02), 14);
    add(limb(x, y, z, -0.38, -0.46, 0.27, 0.38, -0.46, 0.27, 0.05), 14);
    if (y < -0.3) {
      const plate = rect(x - 0.13, z - 0.41, 0.115, 0.09, 0.02);
      add(max(plate, abs(y + 0.47) - 0.025), 18);
      if (plate < 0) paint(min(line(x - 0.13, z - 0.41, -0.075, -0.055, 0.075, 0.055, 0.02), line(x - 0.13, z - 0.41, -0.075, 0.055, 0.075, -0.055, 0.02)), 19);
      add(smax(hypot(x + 0.2, z - 0.42) - 0.09, abs(y + 0.47) - 0.05, 0.02), 14);
      add(ball(x + 0.2, y + 0.5, z - 0.42, 0.055), 20);
      add(box(x + 0.04, y + 0.47, z - 0.42, 0.022, 0.03, 0.055, 0.01), 15);
    }
    if (open) {
      // The empty seat: a raised step with an oval dimple, a wall behind.
      add(box(x, y + 0.02, z - 0.56, 0.36, 0.36, 0.055, 0.03), 21);
      carve(egg(x, y + 0.02, z - 0.65, 0.19, 0.15, 0.09), 0.02, 21);
      add(box(x, y - 0.46, z - 0.6, 0.26, 0.05, 0.13, 0.04), 21);
    }
  }
  // Rails on both sides, slotted.
  const rail = box(ax - 0.51, y - 0.02, z - (open ? 0.6 : 0.52), 0.045, 0.42, open ? 0.075 : 0.09, 0.03);
  add(rail, 22);
  if (rail < 0.03) paint(max(abs(((y * 7 + 20.5) % 1) - 0.5) - 0.16, abs(z - 0.6) - 0.04, abs(y + 0.05) - 0.24), 14);
  if (!open) for (const o of [-0.1, 0.06]) add(ball(x - 0.58, y - o, z - 0.42, 0.06), 12);
  for (const [hx, hy, dx, dy] of h50Legs) {
    const s = (ax - hx) * dx + (y - hy) * dy, t = abs((y - hy) * dx - (ax - hx) * dy), far = box(s - 0.24, t, z - 0.36, 0.32, 0.12, 0.4);
    if (far > 0.15) { add(far + 0.04, 12); continue; }
    // Hip, armoured upper leg, knee.
    add(smax(hypot(s - 0.03, z - 0.45) - 0.085, t - 0.065, 0.02), 14);
    add(smax(hypot(s - 0.03, z - 0.45) - 0.036, t - 0.085, 0.01), 15);
    add(smax(limb(s, z, 0, 0.06, 0.5, 0, 0.2, 0.55, 0, 0.065, 0.065), t - 0.075, 0.03), 13);
    add(smax(hypot(s - 0.27, z - 0.5) - 0.08, t - 0.065, 0.02), 14);
    add(smax(hypot(s - 0.27, z - 0.5) - 0.036, t - 0.095, 0.01), 15);
    // Claw: a tapering shell, split at the tip.
    const c = smax(poly(s, z, h50Claw), t - 0.04 - 0.05 * smooth(0, 0.5, z), 0.03);
    add(c, 12);
    if (c < 0.03) {
      if (z < 0.24) paint(t - 0.016, 14);
      if (z > 0.57) paint(t - 0.05, 16);
      if (s > 0.34 && abs(z - 0.45) < 0.08) { paint(t - 0.065, 18); paint(abs(t - abs(z - 0.45) * 0.7) - 0.014, 19); }
    }
  }
};
const h50WhaleParts = 'body window fin jaw hose hose2 cable deep plate bumper block latch leg limb joint bolt patch hull mark ink lens seat rail';
const h50WhaleBack = { fin: 'body', jaw: 'cable', bumper: 'hose', block: 'plate', limb: 'mark', hull: 'leg', seat: 'leg', rail: 'limb', patch: 'body' };
const h50WhaleOwn = { step: 0.6, defaults: { deep: '#17171b', latch: '#26262b', cable: '#777982', joint: '#212126', bolt: '#c8a050', ink: '#1c1b1f', lens: '#8c2424', mark: '#ece9e2' } };
// The cap itself, drawn simply enough to read at half size: tray, dark glass, hoses, the whale on top.
const h50Tubes = [[4, false, [-0.7, 0.62, 0.075, -0.4, 0.95, 0.075, 0.05, 0.75, 0.075, 0.35, 1.0, 0.075]], [5, false, [-0.55, 1.15, 0.065, -0.1, 1.05, 0.065, 0.3, 0.65, 0.065, 0.7, 0.85, 0.065]],
  [5, true, [-0.7, 0.7, 0.07, -0.3, 1.0, 0.07, 0.2, 0.7, 0.07, 0.6, 0.95, 0.07]], [4, true, [-0.4, 1.15, 0.065, 0.1, 1.05, 0.065, 0.5, 0.65, 0.065]]];
const h50Whale = (late) => (x, y, z) => {
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, plan = max(rect(x, y, 1.04, 1.04, 0.08), (abs(x) + abs(y) - 1.86) * 0.7071);
  begin();
  if (plan > 0.5) return plan - 0.2;
  add(smax(plan + 0.07, abs(z - 0.2) - 0.2, 0.03), 11);
  if (z < 0.75) {
    const P = smax(plan, abs(z - 0.24) - 0.2, 0.05);
    add(max(P, x + 0.28), 8); add(max(P, 0.3 - y), 8);
    // A number on the front plate, a ridged block on the near corner, the hose above it.
    if (x < -0.3 && y < -0.98) paint(min(abs(disc(x + 0.76, z - 0.24, 0.07, 0.1)) - 0.025, line(x, z, -0.58, 0.34, -0.44, 0.24, 0.028), line(x, z, -0.44, 0.24, -0.58, 0.14, 0.028)), 11);
    add(max(plan - 0.03, abs(z - 0.2) - 0.21, 0.3 - x, y + 0.36) + 0.015 * sin(z * 34), 10);
    add(limb(x, y, z, -0.25, -0.93, 0.46, 0.74, -0.93, 0.46, 0.1), 9); add(limb(x, y, z, 0.74, -0.93, 0.46, 0.93, -0.74, 0.46, 0.1), 9); add(limb(x, y, z, 0.93, -0.74, 0.46, 0.93, 0.7, 0.46, 0.09), 9);
    add(egg(x - 0.98, y - 0.3, z - 0.52, 0.12, 0.2, 0.15), 9);
  }
  if (z < 0.3) return max(dist(), -z);
  const w = 0.98 - 0.2 * z, wall = rect(x, y, w, w, 0.12);
  add(smax(wall, z - 1.34, 0.08), 7);
  if (dist() < 0.05 && z < 1.26) for (const [m, right, v] of h50Tubes) {
    const t = right ? y : x;
    if (right ? x < abs(y) : -y < abs(x)) continue;
    let d = 9;
    for (let i = 0; i + 3 < v.length; i += 3) d = min(d, line(t, z, v[i], v[i + 1], v[i + 3], v[i + 4], v[i + 2]));
    if (d < 0) { paint(-1, m); swell(0.03); }
  }
  if (z > 1.1) {
    // Machinery behind the whale, then the whale: nose left, back arched, tail curled round to the right.
    if (dist() < 0.05) { const f = noise(p * 5, q * 5, 1, 4); if (wall < -0.08 && abs(f - 0.5) < 0.035) paint(-1, f > 0.5 ? 4 : 5); }
    // The late cap has a board of little keys under the tail.
    if (late && q < -0.32 && p > -0.4 && wall < -0.1 && dist() < 0.05) paint(-1, (floor(p * 8 + 40) + floor(q * 8 + 40)) & 1 ? 3 : 7);
    const b = tube(p, q, z, [-0.56, 0.04, 1.3, 0.18, -0.34, 0.17, 1.31, 0.23, -0.04, 0.22, 1.3, 0.21, 0.26, 0.14, 1.3, 0.16, 0.46, -0.04, 1.3, 0.11, 0.54, -0.28, 1.3, 0.075]);
    add(smax(b, z - 1.5, 0.08), 0);
    add(limb(p, q, z, 0.56, -0.3, 1.3, 0.34, -0.44, 1.36, 0.09, 0.05), 0); add(limb(p, q, z, 0.56, -0.3, 1.3, 0.72, -0.46, 1.34, 0.08, 0.045), 0);
    add(tube(p, q, z, [-0.78, -0.12, 1.32, 0.05, -0.5, -0.2, 1.34, 0.07, -0.12, -0.1, 1.34, 0.055]), 3);
    add(tube(p, q, z, [-0.12, -0.2, 1.34, 0.09, 0.12, -0.38, 1.38, 0.11, 0.3, -0.5, 1.36, 0.05]), 2); add(limb(p, q, z, -0.3, 0.46, 1.32, -0.08, 0.66, 1.34, 0.11, 0.05), 2);
    if (b < 0.03) { paint(disc((p + 0.33) * 0.95 + (q - 0.24) * 0.3, (q - 0.24) * 0.95 - (p + 0.33) * 0.3, 0.16, 0.08), 1); paint(disc(p - 0.2, q - 0.24, 0.1, 0.055), 1); paint(abs(p + 0.08 + 0.2 * (q - 0.1)) - 0.03, 11); }
  }
  return max(dist(), -z);
};
const h50Rider = (cap1, cx, cy, cz, k, R, a, b, c, mid, face) => { const pose = h50Pose(cx, cy, cz, k, a, b, c, mid, face); return (x, y, z) => {
  begin();
  const far = ball(x - cx, y - cy, z - cz, R);
  if (far > 0.12) { add(far, 0); return; }
  pose(x, y, z);
  const d = cap1(h50X, h50Y, h50Z) * k, m = material();
  begin(); add(d, m);
}; };
const h50Sit = h50Rider(h50Whale(false), 0, 0, 0.88, 0.53, 0.84, 0, 0, 0, 0.62), h50Hover = h50Rider(h50Whale(true), 0.08, 0.24, 1.4, 0.47, 0.8, -0.785, 0.62, 0.2, 0.62);

model('48bbff66', 'Dwarf Factory', 'McWhale The Figure', h50WhaleParts, h50WhaleBack, (x, y, z) => { h50Sit(x, y, z); h50Walker(x, y, z, false); return dist(); }, h50WhaleOwn);
model('65d158b2', 'Dwarf Factory', 'McWhale The Figure 2022', h50WhaleParts, h50WhaleBack, (x, y, z) => { h50Hover(x, y, z); h50Walker(x, y, z, true); return dist(); }, h50WhaleOwn);

// --- Dwarf Factory: Mc. Long The Figure ------------------------------------------------------------------
// The Mc. Long cap, a mechanical dragon coiled up under dark glass with two aerials on its rim, hovering tipped above
// a small tracked carrier: two fat track pods, a clear seat with a dimple, a roll bar, a crossed shield and a hose.

// Numbers: 0 hull, 1 seat, 2 tread, 3 groove, 4 hub, 5 bar, 6 lens, 7 shield, 8 hose, 9 plate, 10 block, 11 dark, 12 glass, 13 dragon, 14 scale, 15 crest, 16 aerial, 17 band, 18 ink.
const h50Long = (x, y, z) => {
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, plan = max(rect(x, y, 1.04, 1.04, 0.06), (abs(x) + abs(y) - 1.86) * 0.7071);
  begin();
  if (plan > 0.5) return plan - 0.2;
  // Tray: long plates on the outer ends, a ridged dark middle, a bright block on the near corner.
  add(smax(plan + 0.08, abs(z - 0.22) - 0.22, 0.03), 11);
  if (z < 0.8) {
    const P = smax(plan, abs(z - 0.24) - 0.2, 0.04);
    add(max(P, x + 0.2), 9);
    add(max(P, 0.1 - y), 9);
    if (x < -0.3 && y < -0.98) paint(min(line(x, z, -0.78, 0.34, -0.6, 0.34, 0.03), line(x, z, -0.6, 0.34, -0.72, 0.14, 0.03), line(x, z, -0.48, 0.34, -0.3, 0.24, 0.03), line(x, z, -0.3, 0.24, -0.48, 0.14, 0.03)), 11);
    add(smax(max(plan - 0.03, abs(z - 0.25) - 0.27, 0.4 - x, y + 0.4), -z, 0.02), 10);
    add(max(plan - 0.01, abs(z - 0.22) - 0.14, y - 0.4, -0.2 - y) + 0.02 * sin(z * 40), 5);
  }
  if (z < 0.4) return max(dist(), -z);
  // Glass walls, streaked with the machinery behind them, a dark pit at the top.
  const w = 1 - (0.3 * z) / 1.36, wall = rect(x, y, w, w, 0.1);
  add(smax(wall + 0.06, z - 1.26, 0.04), 12);
  if (dist() < 0.03 && z < 1.24) {
    const t = abs(x) > abs(y) ? y : x, f = noise(t * 5 + z * 3, z * 7 - t * 2, x > y ? 2 : 6, 3);
    if (z < 1.05 && f > 0.57) paint(-1, 13); else if (z < 1.05 && f < 0.43) paint(-1, 14);
  }
  carve(max(wall + 0.13, 1.0 - z), 0.01, 11);
  if (z > 0.85) {
    // The dragon: a wide coil of segments, a small one inside, its head at the back with a flaring crest.
    const r = hypot(p, q + 0.04), a = atan2(q + 0.04, p), g = sin(a * 9);
    add(hypot(r - 0.46, z - 1.18) - 0.14 - 0.03 * g, g > 0 ? 13 : 14);
    add(hypot(hypot(p, q + 0.12) - 0.13, z - 1.22) - 0.075, sin(a * 6) > 0 ? 14 : 13);
    const ap = abs(p);
    add(box(ap, q - 0.28, z - 1.36, 0.15, 0.16, 0.1, 0.05), 13);
    add(limb(p, q, z, 0, 0.2, 1.38, 0, 0.0, 1.38, 0.11, 0.08), 13);
    add(ball(ap - 0.1, q - 0.2, z - 1.45, 0.05), 11);
    for (const [u, v, h] of [[0.0, 0.72, 1.46], [0.24, 0.66, 1.44], [0.4, 0.46, 1.4]]) add(limb(ap, q, z, u * 0.4, 0.34, 1.38, u, v, h, 0.085, 0.03), 15);
  }
  // Aerials on the back edge.
  if (y > 0.2) {
    const u = abs(x) - 0.52, v = y - 0.62;
    if (hypot(u, v) < 0.5) {
      add(box(u, v, z - 1.26, 0.13, 0.13, 0.12, 0.04), 16);
      add(limb(u, v, z, 0, 0, 1.3, 0, 0, 1.6, 0.055), 5);
      add(smax(hypot(u, v) - 0.12, abs(z - 1.76) - 0.22, 0.03), abs(z - 1.76) < 0.09 ? 17 : z > 1.92 ? 5 : 16);
    }
  }
  return max(dist(), -z);
};
const h50Tow = h50Rider(h50Long, 0, 0.16, 1.32, 0.48, 0.92, -0.785, 0.5, 0.08, 0.6, 0.35), h50Small = 0.8;

// The carrier: knobbly tyres, or smooth ones with rings running round them.
const h50Carrier = (rings) => (X, Y, z0) => {
  const x = X / h50Small, y = Y / h50Small, z = z0 / h50Small, ax = abs(x);
  begin();
  // Track pods: fat, round at both ends, ribbed all round, with a plate and two wheels outside.
  const u = ax - 0.6, run = limb(y, z, 0, -0.52, 0.3, 0, 0.46, 0.3, 0, 0.3);
  if (run < 0.4) {
    const e = y < -0.52 ? -0.52 : 0.46, a = y > -0.52 && y < 0.46 ? y : e + 0.3 * atan2(y - e, abs(z - 0.3));
    const rib = rings ? sin(u * 48) : sin((z > 0.3 ? a : a + 0.06) * 34);
    add(smax(run + 0.02 - 0.02 * rib, abs(u) - 0.25, 0.05), rib > -0.2 ? 2 : 3);
    const o = smax(run + 0.05, abs(u - 0.22) - 0.07, 0.02);
    add(o, 4);
    if (o < 0.02) {
      paint(hypot(y + 0.42, z - 0.2) - 0.06, 3);
      paint(max(abs(((y * 8 + 20) % 1) - 0.5) - 0.2, rect(y + 0.16, z - 0.14, 0.15, 0.04)), 11);
      paint(max(abs(y - 0.13 - 0.3 * (z - 0.27)) - 0.045), 5);
      for (const c of [0.28, 0.48]) { paint(hypot(y - c, z - 0.29) - 0.09, 11); paint(hypot(y - c, z - 0.29) - 0.055, 6); }
    }
  }
  // Hull between the pods, a dark edge all round, the seat on top.
  add(box(x, y - 0.05, z - 0.4, 0.5, 0.56, 0.16, 0.05), 11);
  const deck = smax(max(rect(x, y - 0.05, 0.78, 0.6, 0.05), (ax + abs(y - 0.05) - 1.24) * 0.7071), abs(z - 0.6) - 0.05, 0.02);
  add(deck, 5);
  add(smax(rect(x, y - 0.05, 0.66, 0.52, 0.05), abs(z - 0.64) - 0.05, 0.03), 0);
  add(box(x, y - 0.03, z - 0.72, 0.42, 0.38, 0.05, 0.03), 1);
  carve(egg(x, y - 0.03, z - 0.8, 0.2, 0.15, 0.08), 0.02, 1);
  // Nose: a box with a lens strip, a roll bar around it.
  if (y < -0.4) {
    add(box(x, y + 0.6, z - 0.36, 0.17, 0.1, 0.15, 0.04), 4);
    if (y < -0.68 && material() === 4) paint(rect(x, z - 0.4, 0.12, 0.05, 0.02), 6);
    const b = tube(ax, y, z, [0.24, -0.7, 0.24, 0.05, 0.25, -0.76, 0.58, 0.05, 0.16, -0.68, 0.72, 0.05, 0, -0.68, 0.72, 0.05]);
    add(b, 5);
  }
  // Behind: the crossed shield on the right, the ribbed hose on the left.
  if (y > 0.2) {
    const s = box(x - 0.56, y - 0.66, z - 0.92, 0.24, 0.05, 0.26, 0.04);
    add(s, 5);
    if (s < 0.03) { paint(rect(x - 0.56, z - 0.9, 0.17, 0.19), 7); paint(min(line(x - 0.56, z - 0.9, -0.12, -0.13, 0.12, 0.13, 0.026), line(x - 0.56, z - 0.9, -0.12, 0.13, 0.12, -0.13, 0.026)), 18); }
    add(tube(x, y, z, [-0.5, 0.5, 0.6, 0.075, -0.56, 0.56, 0.86, 0.075, -0.46, 0.6, 1.06, 0.07, -0.26, 0.56, 1.12, 0.065]) + 0.012 * sin((z + x) * 70), 8);
  }
  const d1 = dist() * h50Small, m1 = material();
  h50Tow(X, Y, z0); add(d1, m1);
  return dist();
};

model('4fc2bb05', 'Dwarf Factory', 'Mc. Long The Figure', 'body seat tread groove hub bar lens shield hose plate block dark glass dragon scale crest aerial band ink', {
  seat: 'body', groove: 'tread', hub: 'body', bar: 'tread', lens: 'body', shield: 'bar', hose: 'body', plate: 'hub', block: 'body', dragon: 'body', scale: 'dragon', crest: 'scale', aerial: 'plate', band: 'body',
}, h50Carrier(false), { step: 0.6, defaults: { dark: '#1a1a1e', ink: '#ece9e2', glass: '#1e2024' }, shapes: {
  // The two with smooth, ringed tyres.
  rings: { map: h50Carrier(true), step: 0.6, of: (name, at) => at === 1 || at === 3 },
} });

// --- Dwarf Factory: Yu-Gi-Oh! Diorama Lamp ---------------------------------------------------------------
// A slab of clear resin with a dragon inside, standing on a bronze box with toothed ledges and an eye in relief.
// The scene is drawn on the slab, front and back alike.

// From the enlarged photo to the slab's face: across -1..1, up 0..1.
const h50Scene = (cx) => (list) => list.flatMap((v, i) => (i % 2 ? [] : (() => { const t = (660 - list[i + 1]) / 620; return [((v - cx) / (290 - 33 * t)) * 0.65, t * 1.42 + 0.47]; })()));
const h50W = h50Scene(380), h50R = h50Scene(371);
// A stroke: points with their width, all as traced.
const h50Stroke = (f, m, v, h = 0.05) => { const pts = []; for (let i = 0; i < v.length; i += 3) pts.push(...f([v[i], v[i + 1]]), v[i + 2] / 440, 0); return [m, null, pts, h]; };
const h50Area = (f, m, v, h = 0.03) => [m, f(v), null, h];
const h50Draw = (x, z, b, list) => {
  for (const [m, area, pts, h] of list) {
    let d = 9;
    if (area) d = poly(x, z, area); else for (let i = 0; i + 4 < pts.length; i += 4) d = min(d, limb(x, z, 0, pts[i], pts[i + 1], 0, pts[i + 4], pts[i + 5], 0, pts[i + 2], pts[i + 6]));
    add(max(smax(d, b - h, 0.03), abs(x) - 0.65 + 0.02 * z, z - 1.895, 0.475 - z), m);
  }
};
const h50Lamp = (scene) => (x, Y, z) => {
  const y = Y + 0.12 * smooth(0.44, 0.5, z) - 0.28 * max(0, z - 0.47), ay = abs(y), ax = abs(x);   // the slab leans back so that it shows its face from above
  begin();
  // Bronze box: foot, panel in a frame, cornice; teeth along both ledges.
  const teeth = max(abs(((ax > 0.79 ? y : x) * 11 + 40) % 1 - 0.5) - 0.2, 0) ;
  add(box(x, y, z - 0.035, 0.84, 0.44, 0.035, 0.015), 0);
  add(box(x, y, z - 0.09, 0.8, 0.4, 0.03, 0.01) + 0.05 * teeth, 0);
  const core = max(ax - 0.78 + 0.03 * z, ay - 0.38 + 0.03 * z, abs(z - 0.25) - 0.18);
  add(core, 0);
  add(box(x, y, z - 0.395, 0.8, 0.4, 0.028, 0.01) + 0.05 * teeth, 0);
  add(box(x, y, z - 0.44, 0.84, 0.44, 0.025, 0.012), 0);
  if (z < 0.5) {
    if (ay > 0.3 && core < 0.05) {
      carve(max(rect(x, z - 0.245, 0.67, 0.115), 0.362 - ay), 0.01, 1);
      // Rows of small signs either side of the eye.
      if (ax > 0.46 && ax < 0.65 && abs(z - 0.245) < 0.1) { if (abs(abs(z - 0.245) - 0.055) < 0.02 && noise(x * 14, z > 0.245 ? 3 : 8, 2, 5) > 0.45) paint(-1, 0); }
      // The eye: two lids drawn out to both sides, a ring and a ball.
      const Z = z - 0.245, lid = hypot(ax * 0.5, abs(Z) + 0.1) - 0.215;
      if (lid < 0) paint(-1, lid > -0.036 || hypot(x, Z) < 0.045 ? 2 : 1); else if (ax < 0.42) paint(line(ax, Z, 0.24, 0, 0.42, 0, 0.024), 2);
    }
    return dist();
  }
  // The slab.
  const half = 0.65 - 0.02 * (z - 0.47);
  const slab1 = smax(ax - half, max(ay - 0.15, abs(z - 1.18) - 0.72), 0.02);
  add(slab1, 3);
  if (dist() < 0.12 && ax < half + 0.02) {
    if (ay > 0.12) h50Draw(x, z, slab1, scene);
    else if (ax > half - 0.05 || z > 1.85) { const f = noise(x * 5, y * 8, z * 5, 2); if (z > 1.85) paint(0.42 - x, 5); else paint(0.55 + 0.2 * (z - 0.9) - f, 5); }
  }
  return dist();
};
const h50LampParts = 'body panel eye glass mist deep shade dragon wing bolt spark flame ball claw';
// Blue-Eyes White Dragon: the pale dragon in an S, wings up and to the right, white swirls, dark clouds, lightning.
const h50Pale = [
  h50Area(h50W, 5, [122, 42, 640, 40, 644, 150, 600, 195, 540, 180, 450, 140, 420, 95, 300, 72, 122, 62]),
  h50Area(h50W, 4, [420, 105, 560, 140, 600, 225, 500, 195, 415, 150]), h50Area(h50W, 6, [330, 50, 480, 70, 600, 130, 560, 150, 440, 105, 330, 72]),
  h50Area(h50W, 5, [100, 660, 105, 600, 160, 580, 260, 605, 340, 660]), h50Area(h50W, 5, [440, 660, 520, 600, 600, 575, 648, 470, 668, 460, 668, 660]), h50Stroke(h50W, 8, [470, 80, 8, 560, 110, 14, 610, 170, 9], 0.05), h50Stroke(h50W, 9, [545, 165, 8, 590, 215, 9], 0.06), h50Stroke(h50W, 8, [120, 635, 8, 175, 605, 10, 250, 630, 8], 0.05), h50Stroke(h50W, 8, [530, 640, 9, 610, 610, 10, 650, 540, 7], 0.05),
  h50Stroke(h50W, 4, [255, 145, 12, 185, 165, 26, 158, 225, 30, 175, 285, 24, 240, 335, 10]),
  h50Stroke(h50W, 4, [140, 430, 10, 175, 510, 34, 260, 575, 44, 380, 610, 46, 500, 580, 44, 590, 510, 36, 630, 420, 12]),
  h50Stroke(h50W, 6, [150, 505, 12, 240, 538, 18, 350, 568, 8], 0.07), h50Stroke(h50W, 8, [230, 590, 7, 380, 628, 8, 530, 598, 8, 612, 500, 8], 0.07), h50Stroke(h50W, 6, [235, 165, 7, 178, 215, 9, 190, 290, 8], 0.07), h50Stroke(h50W, 6, [430, 235, 7, 490, 262, 12, 560, 290, 6], 0.07), h50Stroke(h50W, 6, [500, 560, 9, 540, 500, 12, 600, 470, 7], 0.07),
  h50Stroke(h50W, 9, [290, 125, 7, 350, 110, 8, 390, 140, 8, 380, 180, 8, 415, 205, 8, 385, 262, 6]),
  h50Stroke(h50W, 10, [155, 310, 8, 192, 322, 8, 180, 375, 8, 235, 400, 8, 228, 465, 8, 170, 440, 8, 150, 330, 7]),
  h50Stroke(h50W, 10, [470, 495, 8, 415, 500, 9, 385, 545, 9, 345, 575, 8]), h50Stroke(h50W, 10, [400, 540, 8, 455, 600, 7]),
  h50Area(h50W, 8, [262, 330, 300, 300, 325, 205, 285, 135, 160, 72, 215, 135, 248, 190, 262, 260], 0.045),
  h50Area(h50W, 8, [330, 385, 375, 330, 430, 298, 530, 288, 655, 338, 575, 335, 600, 425, 525, 385, 485, 342, 410, 352, 352, 398], 0.045),
  h50Stroke(h50W, 7, [300, 285, 9, 322, 210, 8, 285, 138, 7, 165, 76, 5], 0.06), h50Stroke(h50W, 7, [350, 390, 10, 395, 330, 9, 440, 300, 8, 530, 290, 7, 650, 335, 5], 0.06),
  h50Stroke(h50W, 6, [352, 292, 26, 296, 297, 32, 270, 340, 32, 270, 400, 36, 310, 455, 50, 400, 474, 40, 500, 477, 34, 590, 452, 22, 635, 395, 12], 0.065),
  h50Stroke(h50W, 7, [345, 280, 20, 290, 285, 24, 262, 335, 24, 262, 395, 28, 305, 445, 40, 400, 462, 30, 500, 465, 24, 590, 440, 14, 635, 385, 6], 0.075),
  h50Stroke(h50W, 7, [290, 470, 18, 270, 515, 9], 0.06), h50Stroke(h50W, 7, [340, 470, 16, 365, 520, 9], 0.06),
  h50Area(h50W, 7, [285, 262, 300, 240, 345, 248, 425, 285, 415, 308, 372, 306, 360, 338, 325, 315], 0.09), h50Area(h50W, 11, [366, 303, 405, 310, 362, 334], 0.1),
];
// Red-Eyes Black Dragon: black wings round a glowing chest, a fire ball, a great red wing, tail and crystals.
const h50Black = [
  h50Area(h50R, 5, [470, 25, 636, 25, 640, 130, 600, 150, 560, 60]),
  h50Area(h50R, 6, [128, 280, 135, 200, 160, 160, 150, 135, 260, 65, 400, 32, 520, 50, 600, 130, 632, 240, 625, 350, 590, 340, 580, 230, 530, 130, 440, 95, 380, 105, 350, 120, 300, 110, 270, 135, 220, 130, 175, 180]),
  h50Stroke(h50R, 8, [300, 55, 10, 420, 45, 14, 530, 80, 18, 598, 170, 20, 610, 280, 18, 600, 350, 10]),
  h50Area(h50R, 8, [625, 325, 600, 440, 545, 560, 480, 615, 330, 620, 200, 570, 125, 480, 140, 400, 190, 350, 215, 420, 270, 510, 370, 520, 430, 470, 470, 400, 580, 330]),
  h50Stroke(h50R, 6, [640, 400, 9, 580, 540, 14, 480, 612, 14, 340, 632, 12, 200, 590, 10], 0.05), h50Stroke(h50R, 6, [600, 380, 7, 540, 470, 12, 450, 560, 7], 0.05), h50Stroke(h50R, 6, [150, 420, 7, 175, 500, 9, 260, 590, 7], 0.05),
  h50Stroke(h50R, 4, [590, 170, 8, 560, 250, 16, 450, 330, 18, 370, 372, 8]), h50Stroke(h50R, 4, [470, 380, 10, 430, 440, 16, 350, 480, 8]),
  h50Area(h50R, 6, [92, 660, 92, 440, 115, 520, 135, 480, 170, 590, 200, 575, 240, 640, 300, 600, 320, 660]), h50Area(h50R, 6, [400, 660, 435, 490, 465, 610, 540, 560, 560, 610, 605, 500, 625, 570, 640, 520, 655, 660]),
  h50Stroke(h50R, 13, [115, 640, 9, 100, 560, 5]), h50Stroke(h50R, 13, [185, 650, 10, 165, 600, 5]), h50Stroke(h50R, 6, [440, 625, 14, 436, 505, 7], 0.06), h50Stroke(h50R, 13, [530, 645, 11, 545, 580, 5]), h50Stroke(h50R, 13, [590, 640, 11, 608, 510, 5]),
  h50Area(h50R, 7, [190, 335, 186, 275, 250, 205, 340, 160, 435, 146, 440, 175, 390, 210, 300, 215, 262, 262, 255, 330, 215, 345], 0.05),
  h50Stroke(h50R, 7, [470, 200, 8, 500, 250, 12, 440, 300, 16, 380, 340, 10], 0.05),
  h50Stroke(h50R, 13, [165, 440, 7, 190, 510, 11, 250, 560, 14, 330, 570, 14, 400, 540, 10], 0.05),
  h50Area(h50R, 7, [262, 290, 290, 220, 350, 185, 430, 195, 475, 235, 430, 290, 370, 335, 300, 320], 0.07),
  h50Stroke(h50R, 13, [285, 270, 8, 310, 215, 9, 360, 188, 8], 0.085), h50Stroke(h50R, 11, [325, 245, 8, 360, 228, 12, 385, 245, 6], 0.09),
  h50Stroke(h50R, 9, [330, 340, 30, 350, 370, 14], 0.07),
  h50Stroke(h50R, 11, [205, 350, 7, 232, 440, 12, 280, 500, 11, 360, 515, 6], 0.075), h50Stroke(h50R, 11, [265, 385, 8, 320, 425, 9, 400, 435, 5], 0.075),
  h50Stroke(h50R, 12, [278, 332, 40, 279, 333, 40], 0.1), h50Stroke(h50R, 11, [235, 340, 9, 262, 372, 10, 310, 378, 7], 0.085),
];
model('c52bdb9b', 'Dwarf Factory', 'Yu-Gi-Oh! Diorama Lamp', h50LampParts, {
  panel: 'body', eye: 'body', mist: 'glass', shade: 'deep', wing: 'dragon', bolt: 'spark', spark: 'mist', flame: 'mist', ball: 'flame', claw: 'dragon',
}, h50Lamp(h50Pale), { step: 0.7, shapes: { red: { map: h50Lamp(h50Black), step: 0.7, of: (name, at) => at === 1 } } });

// --- Dalifu Caps: When Unguarded Thoughts Returned Over Breakfast ----------------------------------------
// Five grey chess-like busts on key bases. This is the nearest one: a bald head with an egg on its crown, ears held
// far out, a hard frown, and a coat collar that runs down into the key.
model('ec347aea', 'Dalifu Caps', 'When Unguarded Thoughts Returned Over Breakfast', 'body egg eye fold', { egg: 'body', eye: 'body', fold: 'body' }, (x, y, z) => {
  const ax = abs(x), v = (y + 0.02) * 0.9 - (z - 1.0) * 0.436, w = (z - 1.0) * 0.9 + (y + 0.02) * 0.436;   // the head leans back a little: v goes into it, w up it
  begin();
  // Key base with shoulders, the coat's collar in two folds.
  const t = clamp(z / 0.58), h = 0.64 - 0.16 * t - 0.1 * t * t;
  add(smax(rect(x, y, h, h, 0.1) * 0.93, abs(z - 0.29) - 0.29, 0.12), 0);
  melt(limb(x, y, z, 0, 0.05, 0.5, 0, 0.04, 0.8, 0.27, 0.25), 0.1, 0);
  add(limb(ax, y, z, 0.04, -0.62, 0.16, 0.3, -0.4, 0.6, 0.05, 0.075), 0);
  add(limb(ax, y, z, 0.3, -0.4, 0.6, 0.3, 0.26, 0.66, 0.075, 0.075), 0);
  if (dist() < 0.05 && y < -0.2 && z < 0.62) paint(ax + 0.01 - 0.56 * (z - 0.17), 3);
  // Head.
  melt(egg(x, v + 0.03, w - 0.2, 0.4, 0.38, 0.37), 0.05, 0);
  melt(egg(x, v + 0.06, w + 0.14, 0.32, 0.34, 0.3), 0.1, 0);
  if (v < 0) {
    melt(limb(ax, v, w, 0.05, -0.39, 0.17, 0.27, -0.28, 0.2, 0.065, 0.05), 0.04, 0);   // brow
    carve(egg(ax - 0.16, v + 0.46, w - 0.05, 0.11, 0.13, 0.075), 0.04, 3);
    melt(egg(ax - 0.16, v + 0.32, w - 0.04, 0.085, 0.06, 0.05), 0.02, 2);
    melt(limb(x, v, w, 0, -0.38, 0.13, 0, -0.5, -0.09, 0.045, 0.085), 0.03, 0);         // nose
    melt(egg(ax - 0.07, v + 0.41, w + 0.1, 0.05, 0.06, 0.045), 0.02, 0);
    melt(limb(ax, v, w, 0.26, -0.24, -0.04, 0.17, -0.3, -0.24, 0.06, 0.045), 0.04, 0);     // cheek fold
    add(limb(ax, v, w, 0, -0.42, -0.21, 0.12, -0.36, -0.25, 0.04, 0.028), 0);     // lips, corners down
    add(limb(ax, v, w, 0, -0.38, -0.255, 0.13, -0.33, -0.28, 0.022, 0.018), 3);
    add(limb(ax, v, w, 0, -0.4, -0.3, 0.09, -0.36, -0.305, 0.04, 0.03), 0);
    melt(egg(x, v + 0.33, w + 0.41, 0.13, 0.1, 0.075), 0.05, 0);
  }
  // Ears: shells on short stalks.
  melt(limb(ax, y, z, 0.28, 0.0, 0.88, 0.52, -0.04, 0.98, 0.085, 0.07), 0.05, 0);
  const e = egg(ax - 0.62 - 0.25 * (z - 1.02), y + 0.05, z - 1.03, 0.15, 0.08, 0.21);
  melt(e, 0.03, 0);
  carve(egg(ax - 0.63 - 0.25 * (z - 1.02), y + 0.14, z - 1.04, 0.09, 0.07, 0.145), 0.02, 3);
  // The egg.
  const a = x + 0.03, b = z - 1.69;
  melt(egg(a * 0.94 - b * 0.34, y - 0.26, b * 0.94 + a * 0.34, 0.215 - 0.05 * b, 0.215 - 0.05 * b, 0.29), 0.03, 1);
  return dist();
}, { step: 0.7 });

const h50Hooks = traced([0, 4, [-0.42, -0.58, -0.27, -0.15, 0.0, -0.02, 0.3, -0.14, 0.42, -0.42, 0.14, -0.6, 0.06, -0.52, 0.22, -0.4, 0.18, -0.24, 0.0, -0.13, -0.16, -0.2, -0.3, -0.6],
  0, 4, [-0.4, 0.5, -0.24, 0.52, -0.16, 0.22, -0.28, 0.16], 0, 4, [0.06, 0.52, 0.22, 0.5, 0.36, 0.34, 0.3, 0.08, 0.02, 0.0, 0.0, 0.1, 0.2, 0.16, 0.24, 0.32, 0.14, 0.42]]);
const h50Blank = (x, y, z) => { begin(); add(cap(x, y, z, 0.7, 0.08, 0.05, 0.95 - 0.1 * y), 0); if (dist() < 0.05 && onKey(x, y, z, 0.7, 0.95 - 0.1 * y) === 0) h50Hooks(x, y, z); return dist(); };

// --- Zouabi Co.: Kyohaku ---------------------------------------------------------------------------------
// Kyogre breaking the surface in a round tub: a blue whale's head with a pale jaw, a red line from eye to eye and
// a raised fin on either side, in blue and white surf.
model('d16d2838', 'Zouabi Co.', 'Kyohaku', 'body tub foam pale line eye spot fin', { tub: 'body', foam: 'pale', spot: 'pale', fin: 'body', eye: 'line' }, (x, y, z) => {
  const ax = abs(x), r = hypot(x, y);
  begin();
  // The tub, and the water in it, chopped into waves.
  const tub = smax(r - 0.93 - 0.05 * z, abs(z - 0.24) - 0.24, 0.05);
  add(tub, 1);
  if (r > 1.25 && z < 0.9) return dist();
  const f = noise(x * 4.5, y * 4.5, 1, 6), top = 0.5 + 0.16 * f + 0.08 * smooth(0.4, 0.85, r);
  add(smax(r - 0.9, abs(z - top * 0.5 - 0.1) - top * 0.5, 0.06) * 0.8, f > 0.47 ? 2 : 0);
  for (const [a, b, c, s] of [[0.45, -0.72, 0.6, 0.15], [-0.42, -0.74, 0.58, 0.13], [0.72, -0.4, 0.62, 0.14], [-0.74, -0.38, 0.62, 0.13], [0.62, 0.62, 0.68, 0.17], [-0.58, 0.66, 0.68, 0.16], [0.05, -0.86, 0.54, 0.11]]) melt(ball(x - a, y - b, z - c, s), 0.05, 2);
  // Head: broad, tipped up; a red line sagging from eye to eye parts the blue crown from the pale jaw.
  const head = egg(x, y + 0.12, z - 0.86, 0.58, 0.6, 0.44);
  melt(head, 0.05, 0);
  if (head < 0.12) {
    const v = y + 0.12, w = z - 0.86, cut = v * 0.72 + w * 0.69 + 0.1 - 0.48 * ax * ax, u = (v - w) * 0.7;
    if (head < 0.03 && v < 0.25) paint(cut, 3);
    if (v < 0.2) add(max(head - 0.035, abs(cut) - 0.045), 4);
    add(max(ball(ax - 0.36, cut, u + 0.3, 0.1), head - 0.055), 5);
    add(max(egg(ax - 0.15, cut - 0.19, u + 0.4, 0.07, 0.1, 0.3), head - 0.02), 6);
  }
  // Fins raised out of the water, blue with a red ring on each.
  const p = (ax - 0.78) * 0.8 + (z - 0.82) * 0.6, n = (z - 0.82) * 0.8 - (ax - 0.78) * 0.6, fin = egg(p, y - 0.06, n, 0.32, 0.24, 0.09);
  add(fin, 7);
  if (fin < 0.03) paint(abs(hypot(p - 0.03, (y - 0.06) * 1.25) - 0.13) - 0.035, 4);
  // The hump of the back behind.
  melt(egg(x, y - 0.52, z - 0.62, 0.36, 0.3, 0.3), 0.08, 0);
  return dist();
}, { step: 0.65, shapes: {
  // The plain keys that came with it: Cherry-low, deep blue, with two hooked pink lines on the top.
  blank: { map: h50Blank, step: 0.85, of: (name, at) => at === 1 },
} });
