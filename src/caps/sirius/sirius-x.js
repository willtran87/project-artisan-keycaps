// Costumes of Artkey's Sirius, group x: see sirius.js for the dog under them.

import {
  costume, dog, plate, hoop, BODY, VISOR, FUR, MUZZLE, NOSE, PAD, COLLAR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, disc, poly, line, rect, box, smax, smin, smooth, clamp } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple } from '../models/models2.js';

const { abs, max, min, sin, cos, atan2, sqrt, sign, round, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** Balls, eggs and rods as in sdf.js, but quicker, without Math.hypot: there are many of them here. */
const hypot = (a, b, c = 0) => sqrt(a * a + b * b + c * c), ball = (x, v, n, r) => hypot(x, v, n) - r;
const egg = (x, v, n, a, b, c) => { const p = x / a, q = v / b, m = n / c, k = hypot(p, q, m); return k < 1e-4 ? -min(a, b, c) : k * (k - 1) / hypot(p / a, q / b, m / c); };
const limb = (x, v, n, a, b, c, d, e, f, r, s = r) => {
  const p = x - a, q = v - b, m = n - c, i = d - a, j = e - b, k = f - c, t = clamp((p * i + q * j + m * k) / (i * i + j * j + k * k));
  return hypot(p - i * t, q - j * t, m - k * t) - r - (s - r) * t;
};
const tube = (x, v, n, t) => { let d = 9; for (let i = 0; i < t.length - 4; i += 4) d = min(d, limb(x, v, n, t[i], t[i + 1], t[i + 2], t[i + 4], t[i + 5], t[i + 6], t[i + 3], t[i + 7])); return d; };

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** A ring painted on the ear cups, seen from the side: R across its middle, t wide. */
const badge = (ax, v, n, R, t, part) => { if (ax > 0.98) tint(abs(hypot(v - 0.1, n - 0.04) - R) - t, PAD, part); };

/** The height n of the bare dog at (x, v), and a smooth tube through [x, v, height above it, radius, ...]. */
const lift = (x, v) => {
  const a = 1 - (x / 0.84) ** 2 - ((v - 0.14) / 0.76) ** 2, b = 1 - (x / 0.85) ** 2 - ((v + 0.37) / 0.6) ** 2, c = 1 - ((abs(x) - 0.1) / 0.3) ** 2 - ((v + 0.36) / 0.2) ** 2;
  return max(0.02 + 0.68 * sqrt(max(a, 0)), b > 0 ? 0.13 + 0.58 * sqrt(b) : 0, c > 0 ? 0.6 + 0.22 * sqrt(c) : 0);
};
const laid = (t, k) => bend(t.map((c, i) => (i % 4 === 2 ? c + lift(t[i - 2], t[i - 1]) : c)), k);

/** A smooth tube, its pieces worked out beforehand, and the distance to it with g deep grooves that run along it to the tip. */
const bend = (t, k = 2) => {
  const p = supple(t, k), s = [];
  for (let i = 0; i < p.length - 4; i += 4) { const a = p[i + 4] - p[i], b = p[i + 5] - p[i + 1], c = p[i + 6] - p[i + 2]; s.push(p[i], p[i + 1], p[i + 2], a, b, c, 1 / (a * a + b * b + c * c), p[i + 3], p[i + 7] - p[i + 3], 1 / (hypot(a, b) + 1e-6)); }
  return Object.assign(s, { mid: p.mid, r: p.r });
};
// `seam` is near 1 in the bottom of a groove of the last tube, to color it.
let seam = 0;
const comb = (x, v, n, t, g = 0, k = 0.02, f = 6) => {
  if (hypot(x - t.mid[0], v - t.mid[1], n - t.mid[2]) - t.r > dist() + k) return 9;
  let d = 9, o = 0, w = 1;
  for (let i = 0; i < t.length; i += 10) {
    const p = x - t[i], q = v - t[i + 1], m = n - t[i + 2], a = t[i + 3], b = t[i + 4], c = t[i + 5], u = clamp((p * a + q * b + m * c) * t[i + 6]), r = t[i + 7] + t[i + 8] * u, e = hypot(p - a * u, q - b * u, m - c * u) - r;
    if (e < d) { d = e; if (g) { o = (p * b - q * a) * t[i + 9]; w = r; } }
  }
  if (!g || d >= 0.1) return d;
  seam = sin(o / w * f); return (d + g * w * seam) * 0.88;
};
const strands = (x, v, n, list, part, g = 0, k = 0) => { for (const t of list) { const d = comb(x, v, n, t, g, k || 0.02); if (d < 9) { if (k) melt(d, k, part); else add(d, part); } } };

/** A puff of cloud with a spiral cut into it, its middle at [a, b, c]; turn is 1 or -1. */
const curl = (x, v, n, a, b, c, r, turn, part) => {
  const p = x - a, q = v - b, m = n - c, l = hypot(p, q); if (hypot(p, q, m) > r * 1.2 + dist()) return;
  add((egg(p, q, m, r, r, r * 0.85) + r * 0.09 * smooth(0, 0.3 * r, l) * smooth(-0.2 * r, 0.3 * r, m) * cos(l / r * 11 - atan2(q, p * turn))) * 0.8, part);
};

/** A star of five points, r from the middle to a tip. */
const star = (x, y, r, fat = 0.42) => {
  const a = PI / 5, t = atan2(x, y), s = abs(t - 2 * a * round(t / (2 * a))), l = hypot(x, y), p = l * sin(s), q = l * cos(s) - r;
  const bx = fat * r * sin(a), by = fat * r * cos(a) - r, k = clamp((p * bx + q * by) / (bx * bx + by * by));
  return hypot(p - bx * k, q - by * k) * (p * by - q * bx > 0 ? -1 : 1);
};

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Red Hare: a black horse's head in a red and gold bridle lies over the forehead and looks to the left, and its mane of fire
// runs down the right side to under the chin. A red braid hangs over the right eye, a black beard over the chest.
const HARE_MANE = [
  [0.1, 0.98, 0.12, 0.16, 0.36, 1.1, 0.12, 0.15, 0.64, 1.1, 0.06, 0.1, 0.86, 1.2, 0, 0.015], [0.62, 0.74, 0.36, 0.18, 0.86, 0.52, 0.32, 0.2, 1.0, 0.28, 0.28, 0.13, 1.2, 0.26, 0.2, 0.015],
  [0.96, 0.16, 0.2, 0.17, 0.98, -0.26, 0.28, 0.19, 0.76, -0.6, 0.38, 0.16, 0.36, -0.82, 0.5, 0.03], [0.52, 0.34, 0.62, 0.09, 0.64, 0.08, 0.62, 0.15, 0.6, -0.2, 0.68, 0.13, 0.32, -0.38, 0.8, 0.02],
].map((t) => bend(t));
const HARE_MANE2 = [
  [0.3, 0.92, 0.3, 0.2, 0.62, 0.92, 0.28, 0.2, 0.9, 0.8, 0.22, 0.15, 1.18, 0.86, 0.16, 0.015], [0.6, 0.6, 0.52, 0.13, 0.82, 0.26, 0.48, 0.19, 0.84, -0.14, 0.48, 0.18, 0.58, -0.46, 0.6, 0.14, 0.12, -0.64, 0.7, 0.025],
  [0.8, 0.02, 0.48, 0.12, 0.98, -0.02, 0.36, 0.12, 1.2, -0.12, 0.24, 0.015],
].map((t) => bend(t));
const HARE_BEARD = [[0, -0.6, 0.62, 0.14, 0.02, -0.82, 0.62, 0.15, 0.1, -1.08, 0.5, 0.05], [-0.1, -0.6, 0.6, 0.1, -0.12, -0.84, 0.6, 0.12, -0.04, -1.1, 0.5, 0.03]].map((t) => bend(t));
const HARE_NECK = laid([-0.66, 0.34, 0.0, 0.12, -0.84, 0.04, 0.1, 0.13, -0.8, -0.32, 0.04, 0.12, -0.56, -0.6, 0.02, 0.1, -0.14, -0.72, 0.02, 0.06]);
const HARE_BRAID = bend([-0.42, 0.4, 0.8, 0.07, -0.14, 0.3, 0.88, 0.09, 0.16, 0.16, 0.86, 0.085, 0.42, 0.02, 0.8, 0.09, 0.6, -0.16, 0.74, 0.05]);
const redhare = (x, v, n, ax, h) => {
  if (v < -0.4) strands(x, v, n, HARE_BEARD, MARK, 0.08);
  if (x < 0) add(comb(x, v, n, HARE_NECK, 0.08), MARK);
  if (x > -0.2) { strands(x, v, n, HARE_MANE, HAIR, 0.06); strands(x, v, n, HARE_MANE2, VISOR, 0.06); }
  if (v < -0.2) return;
  if (h < 0.4) add(smax(h - 0.07, 0.34 - 0.2 * smooth(0.3, 0.7, x) - v, 0.05), x > 0.36 || n < 0.2 ? HAIR : GEAR);
  const b = comb(x, v, n, HARE_BRAID); add(b > 0.1 ? b : b + 0.014 * sin((x - v) * 52), TONGUE);
  if (v < 0.15) return;
  // The head: skull, bridge, muzzle and the lower jaw, with the mouth cut in between.
  let d = smin(smin(egg(x - 0.14, v - 0.64, n - 0.5, 0.42, 0.37, 0.36), limb(x, v, n, 0.05, 0.75, 0.58, -0.68, 0.75, 0.52, 0.23, 0.165), 0.1), egg(x + 0.86, v - 0.73, n - 0.48, 0.22, 0.2, 0.22), 0.08);
  d = smin(d, limb(x, v, n, 0.12, 0.4, 0.6, -0.66, 0.38, 0.52, 0.17, 0.085), 0.07);
  d = smax(d, -line(x, v, -1.14, 0.51, -0.56, 0.515, 0.04), 0.03);
  add(d, GEAR);
  if (d < 0.2) {
    add(egg(every(x + 0.82, 6, 0.06), v - 0.55, n - 0.58, 0.028, 0.055, 0.09), TOOTH);
    const s = min(abs(rect(x, v - 0.67, 0.47, 0.25, 0.06)), line(x, v, -0.47, 0.5, -0.47, 0.3, 0)) - 0.06;
    if (v > 0.26) add(smax(s, d - 0.05, 0.02), HORN);
    if (d > 0.02) { tint(s + 0.03, HORN, TRIM); tint(hypot(every(x, 6, 0.15), v - 0.42) - 0.022, TRIM, HORN); }
    carve(egg(x + 0.96, v - 0.8, n - 0.68, 0.07, 0.05, 0.1), 0.04, MARK);
    carve(egg(x - 0.08, v - 0.66, n - 0.9, 0.2, 0.13, 0.11), 0.05, MARK);
    add(egg(x - 0.08, v - 0.65, n - 0.78, 0.15, 0.1, 0.09), GEM); tint(hypot(x - 0.05, v - 0.66) - 0.045, GEM, TOOTH);
    melt(limb(x, v, n, -0.12, 0.72, 0.86, 0.29, 0.79, 0.78, 0.05, 0.04), 0.04, GEAR);
    melt(limb(x, v, n, -0.18, 0.62, 0.8, -0.38, 0.64, 0.74, 0.045, 0.025), 0.04, GEAR);
  }
  // One ear stands behind the bridle, of the other one there is only the tip.
  const p = (x - 0.44) * 0.36 + (v - 1.03) * 0.93, q = (x - 0.44) * 0.93 - (v - 1.03) * 0.36;
  add(smax(egg(p, q, n - 0.46, 0.24, 0.13, 0.1), abs(q) + 0.6 * p - 0.13, 0.03) * 0.9, GEAR); carve(egg(p + 0.03, q, n - 0.56, 0.16, 0.055, 0.07), 0.03, EXTRA);
  add(limb(x, v, n, -0.16, 0.92, 0.46, -0.14, 1.16, 0.44, 0.08, 0.012), EXTRA);
};

// Mecha Ranchu: a goldfish. Big round eyes in golden goggles whose frame ends in spikes and teal fins, a dome of red glass
// over the forehead and a tail fin that stands up on it.
const RANCHU = [0, 0.18, 0.08, 0.15, 0.14, -0.02, 0.2, -0.22, 0.42, -0.3, 0.64, -0.22, 0.78, -0.04, 0.8, 0.12, 1.14, 0.2, 0.92, 0.3, 1.14, 0.44, 0.92, 0.48, 1.06, 0.94, 0.8, 0.62, 0.66, 0.5, 0.46, 0.5, 0.26, 0.46, 0.12, 0.36, 0, 0.36];
const RANCHU_TAIL = bend([0.04, 0.56, 0.66, 0.06, -0.12, 0.74, 0.7, 0.07, -0.18, 0.96, 0.68, 0.065, -0.06, 1.2, 0.64, 0.025]);
const RANCHU_TUBE = bend([0.84, -0.4, 0.42, 0.06, 0.98, -0.6, 0.38, 0.065, 0.9, -0.82, 0.38, 0.065, 0.58, -0.88, 0.42, 0.05]);
const mecharanchu = (x, v, n, ax, h) => {
  if (v < -0.4) {
    tint(disc(ax, v + 0.6, 0.27, 0.17), FUR, TOOTH);
    add(egg(x, v + 0.72, n - 0.66, 0.1, 0.07, 0.09), HORN);
    for (let i = -1; i < 2; i++) add(limb(x, v, n, 0, -0.74, 0.66, 0.1 * i, -1.0, 0.56, 0.055, 0.05) + 0.01 * sin(x * 60), TONGUE);
  }
  if (v < -0.2 && ax > 0.4) { const t = comb(ax, v, n, RANCHU_TUBE); add(t > 0.1 ? t : t + 0.012 * sin(v * 40), HORN); }
  if (h > 0.8 || v < -0.4) return;
  if (h < 0.3) add(smax(h - 0.11, 0.3 - v, 0.05), VISOR);
  if (v > 0.45) {
    add(comb(x, v, n, RANCHU_TAIL), GEAR);
    add(smax(poly(x, v, [0.02, 0.58, -0.12, 0.76, -0.16, 0.96, -0.06, 1.18, 0.06, 1.0, 0.14, 0.94, 0.34, 1.08, 0.31, 0.88, 0.14, 0.62]), abs(n - 0.62) - 0.05, 0.03) + 0.01 * sin((x + v * 0.4) * 60), EXTRA);
  }
  if (n < -0.2) return;
  // Fins at the cheeks with ribs of bronze.
  if (ax > 0.6 && v < 0.4) { add(smax(poly(ax, v, [0.7, 0.24, 1.08, 0.18, 1.0, 0.04, 1.12, -0.08, 0.96, -0.14, 0.94, -0.3, 0.7, -0.24]), abs(n - 0.3) - 0.05, 0.03), EXTRA); for (const [a, b] of [[1.13, -0.08], [0.96, -0.3]]) add(limb(ax, v, n, 0.72, 0.05, 0.36, a, b, 0.32, 0.05, 0.015), HORN); }
  const e = hypot(ax - 0.42, v - 0.1), w = poly(ax, v, RANCHU), m = n - 0.74 + 0.42 * ax * ax + 0.1 * max(v - 0.4, 0);
  add(smax(max(w, 0.26 - e), abs(m) - 0.075, 0.05) * 0.8, GEAR);
  if (n < 0.1) return;
  carve(max(abs(w + 0.075) - 0.016, 0.35 - e, 0.04 - m), 0.03, HORN);
  carve(egg(ax - 0.42, v - 0.1, n - 0.76, 0.25, 0.25, 0.22), 0.03, HORN);
  add(hypot(e - 0.29, n - 0.7 + 0.22 * (ax - 0.42)) - 0.055, GEAR); add(hypot(e - 0.225, n - 0.66 + 0.22 * (ax - 0.42)) - 0.035, HORN);
  add(egg(ax - 0.42, v - 0.1, n - 0.52, 0.205, 0.205, 0.22), EYE);
  const p = x - 0.42 * sign(x) + 0.01, q = v - 0.09; tint(max(hypot(p, q) - 0.115, 0.055 - hypot(p + 0.06, q - 0.07)), EYE, IRIS);
  add(box(x, v - 0.27, n - 0.8, 0.085, 0.055, 0.04, 0.02), GEM);
};

// Maze Wanderer: a cap with a big compass on its front and a wide brim, dark red below, turned up on the left. White clouds
// curl down the right side and under the chin, golden cords hang on the left.
const MAZE_CLOUD = [[0.86, 0.2, 0.44, 0.1, 0.7, 0.02, 0.6, 0.12, 0.78, -0.2, 0.58, 0.12, 0.7, -0.4, 0.62, 0.12], [0.32, -0.5, 0.76, 0.13, 0.12, -0.52, 0.82, 0.11, 0.02, -0.66, 0.78, 0.07, 0.08, -0.76, 0.74, 0.02], [0.8, 0.3, 0.44, 0.1, 0.62, 0.36, 0.62, 0.07, 0.6, 0.22, 0.68, 0.02]].map((t) => bend(t));
const MAZE_CURL = [[0.42, 0.98, 0.3, 0.21, 1], [0.76, 0.84, 0.24, 0.23, -1], [0.92, 0.56, 0.24, 0.2, 1], [0.92, 0.28, 0.36, 0.17, -1], [0.7, -0.52, 0.56, 0.21, 1], [0.42, -0.6, 0.66, 0.2, -1], [-0.88, 0.76, 0.2, 0.19, 1], [-0.98, 0.58, 0.18, 0.13, -1]];const mazewanderer = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.24, 0.045, GEAR); if (ax > 0.98) tint(max(abs(n - 0.04) - 0.035, abs(v - 0.1) - 0.15), PAD, GEAR);
  // White muzzle and beard, gold on the red collar.
  if (v < -0.4 && ax < 0.3) add(limb(x, v, n, 0, -0.56, 0.66, 0, -0.86, 0.66, 0.16, 0.05) + 0.012 * sin((x - x * v * 0.6) * 48), TOOTH);
  strands(x, v, n, MAZE_CLOUD, HAIR);
  for (const [a, b, e, r, t] of MAZE_CURL) curl(x, v, n, a, b, e, r, t, HAIR);
  if (x < -0.6 && v < 0.4) for (const [a, b] of [[-0.86, -0.98], [-0.76, -0.84]]) add(limb(x, v, n, a, 0.22, 0.46, b, -0.62, 0.42, 0.055, 0.075) + 0.016 * sin((v + x) * 50), HORN);
  if (v < -0.2 || n < -0.6) return;
  // The eyes: a silver one with lashes on the left, a black one under a grey brow.
  if (n > 0.2 && v < 0.5) {
    const p = x + 0.44, q = v - 0.06;
    add(egg(p, q, n - 0.56, 0.21, 0.14, 0.14), TOOTH); add(hoop(p, q * 1.45, n, 0.2, 0.035, 0.62), EXTRA); tint(hypot(p - 0.01, q) - 0.06, TOOTH, EXTRA);
    for (let i = -1; i < 3; i++) add(limb(x, v, n, -0.44 + 0.1 * i, 0.18, 0.66, -0.46 + 0.13 * i, 0.29, 0.72, 0.04, 0.012), EXTRA);
    add(egg(x - 0.42, v - 0.02, n - 0.58, 0.19, 0.13, 0.12), IRIS);
    add(tube(x, v, n, [0.14, 0.1, 0.78, 0.045, 0.36, 0.2, 0.74, 0.06, 0.64, 0.1, 0.62, 0.04]), EXTRA);
  }
  // The crown of the cap, and the box behind the compass with its dark edge.
  const c = 0.97, s = 0.24, p = (x + 0.08) * c - (v - 0.24) * s, q = (v - 0.24) * c + (x + 0.08) * s;
  if (h < 0.4) add(smax(h - 0.1, 0.24 - q, 0.04), TOOTH);
  const bx = box(p - 0.05, q - 0.48, n - 0.35, 0.64, 0.24, 0.26, 0.06); add(bx, TOOTH); if (bx < 0.05) tint(0.56 - abs(p - 0.05), TOOTH, EXTRA);
  // The brim: a sheet that rises from the brow to its fat copper edge.
  if (n > 0) {
    const rise = 0.66 + 0.55 * max(q, 0) - 0.36 * p * p, e = disc(p, q, 0.93, 0.43);
    add(smax(smax(-q - 0.03, e, 0.03), abs(n - rise) - 0.035, 0.03) * 0.8, TRIM);
    add(hypot(e, n - rise - 0.02, max(0, -0.04 - q)) * 0.8 - 0.055, GEAR);
  }
  // The compass.
  const a = x + 0.12, b = v - 0.93, m = n - 0.9 + 0.35 * b, r = hypot(a, b);
  add(smax(r - 0.31, abs(m + 0.2) - 0.24, 0.03) * 0.9, GEAR); carve(max(r - 0.25, -m), 0.03, MARK);
  if (r < 0.26) { tint(abs(r - 0.2) - 0.012, MARK, NOSE); const u = a * 0.9 + b * 0.44, w = b * 0.9 - a * 0.44; tint(abs(w) + 0.3 * abs(u) - 0.078, MARK, TONGUE); add(ball(a, b, m, 0.055), TOOTH); }
  for (const [e, f] of [[-0.14, -0.2], [0.34, 0.44]]) { add(limb(x, v, n, e, 1.0, 0.4, f * 0.9, 1.14, 0.4, 0.03), EXTRA); add(ball(x - f * 0.9, v - 1.16, n - 0.4, 0.065), IRIS); }
};

// Silkscale: a jade snake winds through long black hair, over the left temple and down the right side, and lays its head with
// a red eye on the dog's cheek. A golden crown with a red stone and a white fan on the forehead.
const SILK_SNAKE = [
  bend([0.02, 0.76, 0.7, 0.07, -0.2, 0.86, 0.62, 0.11, -0.42, 0.98, 0.42, 0.13, -0.68, 0.84, 0.32, 0.155, -0.84, 0.58, 0.34, 0.165, -0.94, 0.26, 0.32, 0.165, -1.06, 0.04, 0.16, 0.13]),
  bend([0.5, 0.92, 0.3, 0.13, 0.78, 0.82, 0.32, 0.165, 0.98, 0.54, 0.34, 0.175, 0.99, 0.18, 0.42, 0.175, 0.86, -0.12, 0.56, 0.165, 0.6, -0.24, 0.72, 0.14, 0.42, -0.24, 0.84, 0.12]),
];
const SILK_HAIR = [
  [0.0, 0.8, 0.0, 0.1, -0.3, 0.62, 0.04, 0.15, -0.56, 0.3, 0.05, 0.14, -0.66, -0.06, 0.06, 0.12, -0.76, -0.4, 0.06, 0.1], [0.04, 0.8, 0.0, 0.1, 0.32, 0.62, 0.04, 0.15, 0.56, 0.32, 0.05, 0.14, 0.7, 0.0, 0.04, 0.1],
  [-0.76, 0.2, 0.0, 0.13, -0.84, -0.2, 0.2, 0.14, -0.9, -0.5, 0.2, 0.12, -1.06, -0.74, 0.16, 0.09], [-0.72, -0.1, 0.05, 0.12, -0.78, -0.44, 0.1, 0.13, -0.8, -0.82, 0.24, 0.1], [0.8, -0.2, 0.08, 0.12, 0.8, -0.5, 0.18, 0.14, 0.72, -0.86, 0.3, 0.11], [0.9, -0.2, 0.1, 0.12, 0.96, -0.5, 0.24, 0.13, 0.98, -0.84, 0.24, 0.1],
].map((t) => laid(t));
const silkscale = (x, v, n, ax, h) => {
  badge(ax, v, n, 0, 0.24, GEM);
  if (v < 0.9 && h < 1) strands(x, v, n, SILK_HAIR, HAIR, 0.1);
  if (v > 0 && h < 0.3) add(smax(h - 0.08 + 0.012 * sin(atan2(x, 1.0 - v) * 26), max(0.24 - v, 0.34 - ax - 0.5 * max(v - 0.4, 0)), 0.05), HAIR);
  // The snake: scales in rows, then the head with the eye and the fin behind it.
  for (const t of SILK_SNAKE) { const d = comb(x, v, n, t); add(d > 0.08 ? d : d + 0.011 * sin(x * 42 + v * 16) * sin(v * 42 - x * 16), GEAR); }
  if (x > -0.2 && v < 0.2 && n > 0.4) {
    add(smin(egg(x - 0.36, v + 0.24, n - 0.92, 0.3, 0.19, 0.16), limb(x, v, n, 0.28, -0.27, 0.95, -0.04, -0.4, 0.97, 0.15, 0.08), 0.1), GEAR);
    for (const [a, b] of [[0.66, 0.1], [0.74, -0.02], [0.5, 0.14]]) melt(limb(x, v, n, 0.42, -0.12, 1.0, a, b, 0.92, 0.07, 0.015), 0.03, EXTRA);
    carve(egg(x - 0.24, v + 0.2, n - 1.08, 0.15, 0.1, 0.08), 0.02, IRIS); add(egg(x - 0.24, v + 0.205, n - 1.01, 0.105, 0.07, 0.06), TONGUE); tint(abs(x - 0.24) - 0.018, TONGUE, IRIS);
    carve(max(line(x, v, -0.12, -0.43, 0.3, -0.37, 0.012), 0.92 - n), 0.03);
  }
  if (n > 0.3 && v > 0 && v < 0.4) {
    add(limb(x, v, h, -0.2, 0.2, 0.03, -0.52, 0.32, 0.03, 0.045, 0.02), HAIR);
    add(limb(x, v, h, 0.18, 0.2, 0.03, 0.44, 0.28, 0.03, 0.045, 0.02), HAIR);
    add(limb(x, v, h, 0.2, 0.08, 0.02, 0.52, 0.06, 0.02, 0.026, 0.02), HAIR);
  }
  // Crown, stone, fan, the knot of hair with its pins, and the blue flower.
  if (v > 0.2 && n > 0) {
    const p = x + 0.04;
    add(egg(p, v - 0.74, n - 0.74, 0.11, 0.13, 0.1), HORN); add(egg(p, v - 0.74, n - 0.82, 0.06, 0.08, 0.06), TONGUE);
    for (let i = -2; i < 3; i++) add(limb(x, v, n, -0.04 + 0.05 * i, 0.84, 0.68, -0.04 + 0.11 * i, 1.12 - 0.035 * i * i, 0.66, 0.045, 0.012), HORN);
    for (let i = -2; i < 3; i++) add(limb(x, v, n, -0.04 + 0.02 * i, 0.64, 0.74, -0.06 + 0.075 * i, 0.38 + 0.015 * i * i, 0.8, 0.03, 0.045), TOOTH);
    for (const [a, b, r] of [[0.16, 0.82, 0.09], [0.28, 0.76, 0.09], [0.36, 0.86, 0.08], [-0.2, 0.74, 0.06]]) add(ball(x - a, v - b, n - 0.6, r), TOOTH);
    const f = hypot(x - 0.52, v - 0.44); if (f < 0.4) { const a = atan2(v - 0.44, x - 0.52); add(smax(f - 0.15 - 0.07 * cos(a * 5), abs(n - 0.68) - 0.06, 0.05) * 0.7, GEM); add(ball(x - 0.52, v - 0.44, n - 0.76, 0.055), HORN); }
  }
  if (v > 0.7) {
    const k = hypot(x - 0.12, v - 0.92); add((egg(x - 0.12, v - 1.0, n - 0.22, 0.32, 0.2, 0.26) + 0.022 * sin((x - v * 0.7) * 34)) * 0.8, HAIR); if (k > 0.1) tint(0.92 - sin((x - v * 0.7) * 34 + 1.4), HAIR, TOOTH);
    const u = (x - 0.62) * 0.96 + (v - 1.0) * 0.28, w = (v - 1.0) * 0.96 - (x - 0.62) * 0.28; add(box(u, w, n - 0.3, 0.26, 0.085, 0.07, 0.02), HORN); tint(rect(u - 0.12, w, 0.085, 0.04), HORN, TONGUE);
    add(box(x + 0.62, v - 1.02, n - 0.24, 0.16, 0.05, 0.05, 0.02), HORN);
  }
};

// Silent Wings: a mass of long thin fingers closes over the face from both sides, flesh at the left and gray at the right, with
// only the nose, one brow and a black eye hole with golden teeth between them. A wreath of brown skulls and long thorns on top.
const SW_LEFT = [
  // Below, then above them the hand whose thumb ends at the nose.
  [-0.84, 0.16, 0.1, 0.07, -0.68, 0.1, 0.1, 0.06, -0.5, 0.08, 0.05, 0.03], [-0.8, 0.06, 0.24, 0.07, -0.86, -0.14, 0.38, 0.07, -0.84, -0.38, 0.26, 0.065, -0.7, -0.66, 0.13, 0.035], [-0.68, -0.2, 0.04, 0.06, -0.62, -0.4, 0.04, 0.05, -0.52, -0.62, 0.03, 0.03], [-0.5, -0.2, 0.04, 0.06, -0.42, -0.36, 0.05, 0.05, -0.34, -0.54, 0.03, 0.03],
  [-0.66, 0.04, 0.06, 0.05, -0.5, 0.12, 0.1, 0.055, -0.32, 0.08, 0.1, 0.055, -0.18, -0.06, 0.05, 0.035],
  [-0.8, 0.02, 0.1, 0.07, -0.56, 0.0, 0.14, 0.085, -0.34, -0.1, 0.13, 0.085, -0.14, -0.26, 0.05, 0.06], [-0.62, -0.06, 0.14, 0.06, -0.42, -0.22, 0.13, 0.07, -0.33, -0.4, 0.1, 0.05, -0.22, -0.6, 0.05, 0.035],
  [-0.72, -0.08, 0.14, 0.06, -0.58, -0.26, 0.13, 0.07, -0.48, -0.44, 0.1, 0.05, -0.36, -0.68, 0.05, 0.035], [-0.84, -0.12, 0.13, 0.06, -0.74, -0.32, 0.12, 0.07, -0.64, -0.5, 0.1, 0.05, -0.5, -0.76, 0.05, 0.035],
].map((t) => laid(t));
const SW_PALE = [
  // Over the left brow and temple.
  [-0.9, 0.24, 0.05, 0.065, -0.74, 0.23, 0.1, 0.06, -0.58, 0.17, 0.1, 0.05, -0.44, 0.06, 0.05, 0.03], [-0.86, 0.36, 0.08, 0.065, -0.68, 0.35, 0.12, 0.065, -0.5, 0.26, 0.12, 0.055, -0.38, 0.12, 0.06, 0.03], [-0.44, 0.22, 0.08, 0.035, -0.45, 0.36, 0.12, 0.065, -0.3, 0.45, 0.12, 0.075, -0.04, 0.42, 0.06, 0.05], [-0.64, 0.4, 0.05, 0.06, -0.46, 0.5, 0.06, 0.06, -0.24, 0.55, 0.05, 0.04],
].map((t) => laid(t));
const SW_CLAWS = [
  // Round the right eye, then the long ones down the right side.
  [0.04, 0.6, 0.1, 0.06, 0.09, 0.42, 0.12, 0.065, 0.2, 0.33, 0.1, 0.05, 0.38, 0.31, 0.06, 0.012], [0.24, 0.6, 0.1, 0.06, 0.3, 0.46, 0.12, 0.06, 0.42, 0.4, 0.1, 0.045, 0.56, 0.4, 0.06, 0.012],
  [0.5, 0.46, 0.08, 0.05, 0.63, 0.32, 0.12, 0.06, 0.65, 0.18, 0.12, 0.05, 0.56, 0.06, 0.06, 0.012], [0.66, 0.4, 0.08, 0.05, 0.79, 0.2, 0.13, 0.065, 0.76, 0.04, 0.13, 0.055, 0.6, -0.04, 0.08, 0.015],
  [0.78, 0.34, 0.1, 0.05, 0.93, 0.14, 0.2, 0.065, 0.94, -0.06, 0.24, 0.055, 0.84, -0.2, 0.2, 0.02], [0.94, 0.0, 0.18, 0.05, 1.0, -0.24, 0.22, 0.07, 0.92, -0.5, 0.2, 0.06, 0.7, -0.62, 0.12, 0.015],
].map((t) => laid(t));
const SW_RIGHT = [
  [0.94, -0.2, 0.12, 0.07, 0.88, -0.44, 0.1, 0.065, 0.74, -0.68, 0.06, 0.035], [0.86, -0.06, 0.1, 0.07, 0.66, -0.02, 0.12, 0.06, 0.52, -0.1, 0.12, 0.05, 0.36, -0.12, 0.06, 0.03], [0.62, -0.3, 0.05, 0.06, 0.42, -0.34, 0.06, 0.055, 0.22, -0.4, 0.05, 0.04, 0.02, -0.46, 0.03, 0.025], [0.72, -0.1, 0.12, 0.09, 0.46, -0.16, 0.12, 0.07, 0.24, -0.27, 0.1, 0.055, -0.13, -0.33, 0.05, 0.045], [0.68, -0.14, 0.14, 0.08, 0.48, -0.3, 0.13, 0.07, 0.3, -0.42, 0.1, 0.055, 0.08, -0.56, 0.05, 0.035],
  [0.74, -0.18, 0.14, 0.08, 0.6, -0.4, 0.13, 0.07, 0.44, -0.54, 0.1, 0.055, 0.22, -0.7, 0.05, 0.035], [0.82, -0.22, 0.13, 0.08, 0.74, -0.46, 0.12, 0.07, 0.6, -0.62, 0.1, 0.05, 0.4, -0.78, 0.05, 0.035],
].map((t) => laid(t));
const SW_SKULLS = [[-0.76, 0.46, 0.13], [-0.47, 0.62, 0.17], [-0.02, 0.68, 0.2], [0.42, 0.62, 0.17], [0.74, 0.44, 0.16]].map(([a, b, r]) => [a, b, lift(a, b) + 0.1, r]);
const SW_THORNS = [[-0.8, 0.36, -1.12, 0.44, 0.1], [-0.72, 0.56, -1.04, 0.84, 0.13], [-0.6, 0.72, -0.76, 1.1, 0.13], [-0.34, 0.74, -0.42, 1.24, 0.14], [-0.2, 0.78, -0.18, 1.14, 0.1], [0.12, 0.76, 0.2, 1.25, 0.15], [0.26, 0.66, 0.48, 1.16, 0.13], [0.56, 0.68, 0.84, 1.08, 0.14], [0.72, 0.56, 1.08, 0.84, 0.14], [0.84, 0.42, 1.17, 0.56, 0.12], [0.86, 0.3, 1.14, 0.28, 0.09]].map(([a, b, c, d, r]) => [a, b, lift(a, b) * 0.85 + 0.04, c, d, lift(a, b) * 0.6 + 0.22, r]);
const silentwings = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.24, 0.05, HORN); tint(min(v - 0.74, n + 0.26), BODY, PAD);
  // A second mouth on the chest: three fangs and a row of teeth.
  if (v < -0.55 && n > 0.1) { for (const [a, b, r] of [[-0.62, 0.42, 0.06], [-0.12, 0.6, 0.055], [0.52, 0.5, 0.055]]) add(limb(x, v, n, a, -0.98, b, a + 0.03, -0.7, b + 0.12, r, 0.012), HORN); add(egg(every(x - 0.2, 6, 0.075), v + 0.86, n - 0.56, 0.026, 0.045, 0.05), HORN); }
  if (h < 0.3 && v > 0.1) add(smax(h - 0.05 - 0.015 * sin(atan2(x, v + 0.3) * 22), 0.56 - 0.5 * smooth(0, -0.2, n) - v, 0.05) * 0.8, HAIR);
  if (h > 0.66) return;
  if (n > 0.1 && v < 0.5) {
    // The brow and the shut eye, and the hole on the right.
    tint(max(disc(x + 0.2, v - 0.17, 0.27, 0.25), -0.16 - v), FUR, LID);
    melt(egg(x + 0.24, v - 0.24, n - 0.6, 0.18, 0.1, 0.13), 0.03, LID); carve(max(line(x, v, -0.4, 0.14, -0.08, 0.13, 0.018), 0.5 - n), 0.04, MARK);
    carve(egg(x - 0.36, v - 0.13, n - 0.78, 0.25, 0.18, 0.32), 0.03, MARK);
    add(limb(x, v, n, 0.18, 0.12, 0.58, 0.54, 0.13, 0.5, 0.05), EXTRA); add(limb(x, v, n, 0.18, 0.0, 0.7, 0.54, 0.01, 0.62, 0.04), TOOTH);
    for (let i = 0; i < 4; i++) add(limb(x, v, n, 0.21 + 0.095 * i, 0.01, 0.71 - 0.02 * i, 0.22 + 0.095 * i, 0.12, 0.7 - 0.02 * i, 0.042, 0.01), TOOTH);
  }
  if (x < 0.1 && v < 0.4) strands(x, v, n, SW_LEFT, TRIM);
  if (x > -0.4 && v < 0.2) strands(x, v, n, SW_RIGHT, EXTRA);
  strands(x, v, n, x < 0 ? SW_PALE : SW_CLAWS, HAIR);
  if (v < 0.1) return;
  for (const [a, b, c, d, e, f, r] of SW_THORNS) if (abs(x - 0.5 * (a + d)) < 0.33 + dist()) add(limb(x, v, n, a, b, c, d, e, f, r, 0.012), HORN);
  for (const [a, b, c, r] of SW_SKULLS) {
    const p = (x - a) / r, q = (v - b) / r, m = (n - c) / r; if (hypot(p, q + 0.2, m) > 1.5 + dist() / r) continue;
    // Skull, a long jaw to a point, eye sockets, nose and teeth.
    add(smin(egg(p, q - 0.12, m, 1, 0.92, 0.95), limb(p, q, m, 0, -0.5, 0.5, 0, -1.15, 0.6, 0.55, 0.28), 0.25) * r, GEAR);
    carve(ball(abs(p) - 0.42, q + 0.05, m - 0.95, 0.36) * r, 0.02, MARK); carve(max(abs(p) + 0.6 * (q + 0.3) - 0.14, 0.5 - m, -0.62 - q) * r, 0.02, MARK);
    if (m > 0.4) tint(max(abs(every(p, 3, 0.3)) - 0.05, q + 0.85), GEAR, MARK);
  }
};

// Lucky Sevens: a red monster's head for a hat, that bites on three white slot reels: a face, a star, a heart. A golden
// horseshoe on top, the lever with its ball on the right, and red drips down both cheeks.
const LUCK_OUT = [-0.98, 0.72, -0.7, 0.86, -0.4, 1.0, -0.2, 1.1, 0.2, 1.1, 0.4, 1.0, 0.7, 0.86, 0.98, 0.72, 0.9, 0.4, 0.94, 0.04, 0.9, -0.3, 0.74, -0.38, 0.6, -0.16, 0.36, -0.13, 0.16, -0.08, 0, -0.06, -0.16, -0.08, -0.36, -0.13, -0.6, -0.18, -0.74, -0.38, -0.9, -0.3, -0.94, 0.04, -0.9, 0.4];
const LUCK_IN = [-0.7, 0.56, -0.34, 0.66, -0.16, 0.61, 0.16, 0.61, 0.34, 0.66, 0.7, 0.56, 0.76, 0.32, 0.74, 0.08, 0.4, 0.0, 0.2, 0.06, 0, 0.08, -0.2, 0.06, -0.4, 0.0, -0.74, 0.08, -0.76, 0.32];
const LUCK_SHOE = bend([-0.2, 1.17, 0.7, 0.06, -0.27, 0.98, 0.74, 0.08, -0.16, 0.8, 0.78, 0.085, 0.0, 0.74, 0.8, 0.085, 0.16, 0.8, 0.78, 0.085, 0.27, 0.98, 0.74, 0.08, 0.2, 1.17, 0.7, 0.06]);
const LUCK_TEETH = [[-0.23, 0.64, 0.36], [0.23, 0.64, 0.36], [-0.08, 0.61, 0.52], [0.08, 0.61, 0.52], [-0.44, 0.63, 0.53], [0.44, 0.63, 0.53], [-0.4, -0.01, 0.16], [-0.16, 0.04, 0.2], [0.16, 0.04, 0.2], [0.4, -0.01, 0.16], [0.62, 0.04, 0.16], [-0.62, 0.04, 0.16]];
const LUCK_LEVER = bend([0.98, 0.02, 0.36, 0.065, 1.02, 0.26, 0.42, 0.05, 0.98, 0.52, 0.48, 0.05]);
const LUCK_DRIP = [[-0.82, -0.14, 0.04, 0.13, -0.86, -0.34, 0.06, 0.06, -0.88, -0.52, 0.08, 0.08], [-0.66, -0.2, 0.0, 0.1, -0.7, -0.38, 0.03, 0.045, -0.72, -0.46, 0.03, 0.05], [0.64, -0.14, 0.02, 0.15, 0.62, -0.36, 0.05, 0.075, 0.62, -0.6, 0.05, 0.09], [0.84, -0.14, 0.04, 0.12, 0.84, -0.34, 0.06, 0.06, 0.84, -0.48, 0.06, 0.07]].map((t) => laid(t, 2));
const luckMask = (x, v, n, ax, h) => {
  const o = poly(x, v, LUCK_OUT), i = poly(ax, v, LUCK_IN), up = 0.17 + 0.05 * sin(ax * 9) * smooth(0.6, 0.9, v);
  // Reels between the jaws.
  const c = every(x, 3, 0.46), r = smax(hypot(v - 0.32, (n - 0.38) * 0.85) - 0.36, abs(c) - 0.215, 0.03);
  if (i < 0.1 && n > 0.2) {
    add(max(h - 0.02, i), MARK); add(r, TOOTH);
    const s = v - 0.36;
    if (x < -0.23) { tint(disc(c, s, 0.145, 0.125), TOOTH, MARK); tint(hypot(abs(c) - 0.062, s - 0.02) - 0.044, MARK, TOOTH); tint(disc(c, s + 0.07, 0.036, 0.022), MARK, TOOTH); }
    else if (x < 0.23) tint(star(c, s, 0.16, 0.46), TOOTH, TRIM);
    else tint(hypot(abs(c) - 0.063, s - 0.045) - 0.078 < 0 ? -1 : max(abs(c) + 0.86 * (0.025 - s) - 0.14, s - 0.04), TOOTH, TONGUE);
  }
  if (o < 0.3) add(smax(smax(h - up, o, 0.06), -i, 0.05) * 0.85, GEAR);
  if (v < 0.1) strands(x, v, n, LUCK_DRIP, GEAR, 0, 0.08);
  if (h < 0.3 && n < 0.3) add(smax(h - 0.12, 0.3 - v, 0.05), GEAR);
  if (n < 0.1) return;
  // Gold along the lips, with little knobs, and the teeth.
  add(hypot(i - 0.02, h - up) - 0.035, HORN);
  for (const [a, b] of [[-0.6, -0.08], [-0.32, -0.06], [0.32, -0.06], [0.6, -0.08], [-0.84, 0.32], [0.84, 0.32], [-0.5, 0.7], [0.5, 0.7], [-0.84, -0.1], [0.84, -0.1]]) if (abs(x - a) < 0.2) add(ball(x - a, v - b, h - up, 0.05), HORN);
  for (const [a, b, e] of LUCK_TEETH) if (abs(x - a) < 0.2) add(limb(x, v, h, a, b, up, a, e, up + 0.04, abs(b - e) > 0.2 ? 0.06 : 0.045, 0.012), VISOR);
  // Its angry eyes.
  if (v > 0.6) {
    melt(limb(ax, v, h, 0.28, 0.76, 0.16, 0.66, 0.9, 0.14, 0.06, 0.05), 0.05, GEAR);
    carve(max(poly(ax, v, [0.3, 0.72, 0.42, 0.82, 0.68, 0.9, 0.74, 0.8, 0.56, 0.72]), 0.06 - h), 0.03, MARK);
  }
};
const luckysevens = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.24, 0.03, HORN);
  if (ax > 0.98) { const p = v - 0.1, q = n - 0.04; tint(max(min(abs(p), abs(q), abs(p - q) * 0.7, abs(p + q) * 0.7) - 0.022, hypot(p, q) - 0.17), PAD, HORN); }
  // The green bow tie and the lever.
  if (v < -0.5) { add(egg(ax - 0.13, v + 0.74, n - 0.64, 0.13, 0.09, 0.07), EXTRA); add(egg(x, v + 0.74, n - 0.7, 0.05, 0.06, 0.06), EXTRA); }
  if (x > 0.6) { const t = comb(x, v, n, LUCK_LEVER); add(t > 0.1 ? t : t + 0.012 * sin(v * 46), HORN); add(ball(x - 0.97, v - 0.62, n - 0.52, 0.165), GEM); }
  if (h < 0.5 && v > -0.7) luckMask(x, v, n, ax, h);
  // The ribbed shell and the horseshoe before it.
  if (v > 0.6 && n > 0) {
    add(smax(egg(x, v - 0.96, n - 0.5, 0.3, 0.26, 0.24), 0.72 - v, 0.04) + 0.012 * sin(atan2(x, v - 0.6) * 26), EYE);
    add(comb(x, v, n, LUCK_SHOE), HORN);
  }
};

// Inferno Horns: a dark red devil with thick white horns with red tips, and a brain of glowing lava between them. Bushy black
// brows, a pale snout, a red pointed ear on each side.
const FIRE_HORN = bend([0.5, 0.58, 0.42, 0.2, 0.74, 0.6, 0.42, 0.21, 0.92, 0.75, 0.42, 0.165, 0.98, 0.94, 0.42, 0.11, 0.9, 1.16, 0.42, 0.02]);
const FIRE_EAR = [0.68, 0.0, 0.7, 0.3, 0.84, 0.46, 1.12, 0.62, 1.06, 0.34, 0.98, 0.1, 0.84, -0.06];
const FIRE_FLAMES = [[-0.36, 0.86, 0.3, 0.14, -0.32, 1.02, 0.3, 0.09, -0.2, 1.13, 0.3, 0.015], [-0.06, 0.9, 0.34, 0.17, -0.04, 1.08, 0.32, 0.1, 0.1, 1.2, 0.3, 0.015], [0.3, 0.86, 0.32, 0.15, 0.36, 1.0, 0.3, 0.09, 0.3, 1.14, 0.3, 0.015]].map((t) => bend(t, 2));
const FIRE_BROW = [[0.08, 0.2, 0.12, 0.36], [0.17, 0.19, 0.26, 0.38], [0.27, 0.21, 0.4, 0.38], [0.38, 0.24, 0.53, 0.42], [0.49, 0.28, 0.66, 0.41], [0.6, 0.3, 0.8, 0.4], [0.66, 0.24, 0.86, 0.27], [0.1, 0.24, 0.17, 0.13], [0.24, 0.26, 0.33, 0.16], [0.38, 0.29, 0.5, 0.19], [0.53, 0.31, 0.65, 0.2], [0.63, 0.26, 0.74, 0.14]];
const infernohorns = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.26, 0.05, HORN); if (ax > 0.98) tint(max(abs(n - 0.04) - 0.09 - 0.5 * (0.1 - v), abs(v - 0.1) - 0.12), PAD, TRIM);
  if (v < -0.1) return;
  if (ax > 0.5 && v < 0.8 && abs(n - 0.3) < 0.4) { const e = poly(ax, v, FIRE_EAR), t = n - 0.32 + 0.3 * (ax - 0.8); add(smax(e, abs(t) - 0.08, 0.06), TRIM); carve(max(e + 0.08, -t), 0.05, MARK); }
  if (h > 0.9) return;
  // The lava: swirls on a dome, with flames at the back.
  if (v > 0.3) {
    const s = sin(hypot(x - 0.2, v - 1.0) * 30 + 3 * sin(x * 5)), g = egg(x, v - 0.7, n - 0.3, 0.56, 0.36, 0.52);
    add((g + 0.018 * s) * 0.85, GEAR); strands(x, v, n, FIRE_FLAMES, GEAR, 0.06, 0.1);
    if (h < 0.3 && n < 0.3) add(smax(h - 0.05 + 0.014 * sin(ax * 40), 0.2 - v, 0.05), FUR);
  }
  const t = comb(ax, v, n, FIRE_HORN); add(t, HORN); tint(0.9 - v, HORN, TONGUE);
  // Folds under the lava, and the brows.
  if (n > 0.2 && v < 0.6) {
    for (const [a, r] of [[0.44, 0.05], [0.36, 0.04]]) melt(max(hypot(v - a - 0.06 * cos(ax * 6), h - 0.03) - r, ax - 0.55), 0.04, TRIM);
    add(limb(ax, v, h, 0.12, 0.24, 0.0, 0.66, 0.36, 0.0, 0.08, 0.1), HAIR);
    for (const [a, b, c, d] of FIRE_BROW) if (abs(ax - a) < 0.3) add(limb(ax, v, h, a, b, 0.06, c, d, 0.12, 0.055, 0.012), HAIR);
  }
};

// Painweaver: a pale head cut into squares, with a nail at every crossing, and dark hollows round black eyes.
const PAIN = 0.265, PAIN_TURN = [cos(0.12), sin(0.12)];
const PAIN_NAILS = [];
for (let i = -4; i < 5; i++) for (let j = -4; j < 5; j++) {
  const p = (i + 0.5) * PAIN, q = j * PAIN + 0.1, a = p * PAIN_TURN[0] - q * PAIN_TURN[1], b = q * PAIN_TURN[0] + p * PAIN_TURN[1], r = hypot(a / 0.84, (b - 0.14) / 0.76);
  if (b < -0.72 || (b > 0 ? r > 1 : hypot(a / 0.85, (b + 0.37) / 0.6) > 0.95) || (abs(abs(a) - 0.36) < 0.14 && abs(b - 0.1) < 0.12) || (abs(a) < 0.3 && b < 0 && b > -0.5)) continue;
  const c = lift(a, b), l = hypot(a, b - 0.05, 0.42); PAIN_NAILS.push([a, b, c - 0.03, a + 0.3 * a / l, b + 0.3 * (b - 0.05) / l, c + 0.3 * 0.42 / l]);
}
const painweaver = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.04, TRIM);
  const d = dist(), m = material();
  if (n > -0.3 && d < 0.1 && v > -0.85 && (m === FUR || m === MUZZLE)) {
    const p = (x * PAIN_TURN[0] + v * PAIN_TURN[1]) / PAIN - 0.5, q = (v * PAIN_TURN[0] - x * PAIN_TURN[1] - 0.1) / PAIN, k = min(abs(p - round(p)), abs(q - round(q))) * PAIN;
    if (hypot((ax - 0.37) / 0.25, (v - 0.08) / 0.21) > 1) { carve(max(k - 0.008, -0.05 - d), 0.04); if (k < 0.017) paint(-1, MARK); }
  }
  if (n > 0.2 && v < 0.5 && v > -0.3) { tint(disc(ax - 0.37, v - 0.08, 0.27, 0.23), FUR, LID); tint(hypot(x - 0.36 * sign(x) + 0.03, v - 0.09) - 0.035, IRIS, TOOTH); }
  if (h > 0.9) return;
  for (const [a, b, c, e, f, g] of PAIN_NAILS) if (hypot(x - (a + e) / 2, v - (b + f) / 2, n - (c + g) / 2) - 0.18 < dist()) add(limb(x, v, n, a, b, c, e, f, g, 0.024), HORN);
};

// Drifting Slumber: asleep, with long lashes, under a bank of clouds that turns from white to blue lower down. In them a brass
// wheel with a fan of spokes. A bib with blue and white stripes.
const DRIFT_WHITE = [
  [-0.3, 0.86, 0.5, 0.14, -0.2, 1.04, 0.44, 0.16, 0.06, 1.08, 0.42, 0.15, 0.3, 0.98, 0.44, 0.16, 0.52, 0.8, 0.42, 0.14], [0.0, 1.06, 0.44, 0.1, 0.08, 1.2, 0.44, 0.09, 0.22, 1.16, 0.44, 0.05], [-0.42, 0.94, 0.56, 0.13, -0.22, 0.9, 0.84, 0.12, -0.1, 0.76, 0.96, 0.09, -0.24, 0.64, 0.98, 0.07, -0.34, 0.7, 0.96, 0.02],
  [0.1, 0.42, 0.78, 0.06, 0.26, 0.42, 0.74, 0.1, 0.44, 0.58, 0.62, 0.14, 0.68, 0.66, 0.46, 0.15, 0.88, 0.46, 0.4, 0.16, 0.86, 0.2, 0.44, 0.13], [0.6, 0.78, 0.34, 0.15, 0.86, 0.84, 0.26, 0.15, 0.92, 1.02, 0.24, 0.09, 0.82, 1.18, 0.24, 0.02],
  [-0.5, 0.42, 0.62, 0.09, -0.62, 0.5, 0.52, 0.13, -0.84, 0.46, 0.36, 0.15, -0.94, 0.68, 0.28, 0.12, -0.9, 0.88, 0.26, 0.09, -1.0, 1.06, 0.24, 0.02], [-0.84, 0.44, 0.36, 0.12, -1.0, 0.26, 0.3, 0.12, -0.94, 0.08, 0.34, 0.05],
].map((t) => bend(t));
const DRIFT_BLUE = [
  [0.9, 0.24, 0.42, 0.13, 0.8, 0.0, 0.52, 0.13, 0.62, 0.0, 0.62, 0.1, 0.52, 0.2, 0.68, 0.03], [0.76, -0.06, 0.54, 0.12, 0.76, -0.3, 0.56, 0.12, 0.56, -0.42, 0.66, 0.06], [-0.78, 0.24, 0.46, 0.09, -0.9, 0.08, 0.42, 0.13, -0.84, -0.16, 0.5, 0.14, -0.72, -0.4, 0.58, 0.11, -0.74, -0.62, 0.52, 0.04], [-0.9, 0.0, 0.42, 0.1, -1.02, 0.12, 0.38, 0.08, -0.98, 0.34, 0.38, 0.02],
  [-0.24, 0.3, 0.7, 0.06, -0.42, 0.34, 0.66, 0.11, -0.62, 0.26, 0.56, 0.11], [0.22, 0.3, 0.7, 0.06, 0.4, 0.34, 0.66, 0.1, 0.6, 0.26, 0.58, 0.1],
].map((t) => bend(t));
const driftWheel = (x, v, n) => {
  const a = x + 0.08, b = v - 0.66, m = n - 0.74 + 0.3 * b - 0.1 * a, r = hypot(a, b);
  if (r > 0.6 || n < 0) return;
  add(smax(r - 0.38, abs(m + 0.06) - 0.14, 0.04) * 0.9, GEAR);
  carve(max(abs(r - 0.305) - 0.018, -m), 0.03, MARK);
  if (r < 0.3) { const t = atan2(b, a); carve(max((abs(sin(t * 7)) - 0.62) * r * 0.12, 0.07 - r, r - 0.27, -m), 0.02, MARK); add(ball(a, b, m - 0.07, 0.055), GEAR); }
  for (const t of [2.5, 3.3, 4.3, 5.2]) add(ball(a - 0.36 * cos(t), b - 0.36 * sin(t), m - 0.05, 0.055), IRIS);
};
const driftingslumber = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.25, 0.05, GEM); if (ax > 0.98) tint(max(abs(n - 0.04) - 0.03, abs(v - 0.1) - 0.16), PAD, MARK);
  if (v < -0.52) tint(sin(x * 25 + 1.57), FUR, TOOTH);
  if (n > 0.3 && v < 0.35 && v > -0.3) {
    for (const s of [-1, 1]) if (x * s > 0) {
      melt(egg(ax - 0.36, v - 0.06, n - 0.52, 0.2, 0.13, 0.15), 0.05, LID);
      add(tube(ax, v, n, [0.18, 0.04, 0.68, 0.025, 0.36, -0.03, 0.69, 0.032, 0.56, 0.02, 0.58, 0.025]), s < 0 ? HORN : TOOTH);
      for (let i = 0; i < 4; i++) add(limb(ax, v, n, 0.24 + 0.095 * i, -0.01, 0.68 - 0.02 * i, 0.22 + 0.12 * i, -0.13, 0.76 - 0.03 * i, 0.034, 0.012), s < 0 ? HORN : TOOTH);
    }
  }
  if (h < 0.3 && v > 0.1) add(smax(h - 0.08 - 0.03 * sin(x * 9) * sin(v * 9), 0.32 - v, 0.06), HAIR);
  driftWheel(x, v, n);
  strands(x, v, n, DRIFT_BLUE, HAIR); strands(x, v, n, DRIFT_WHITE, HAIR);
  curl(x, v, n, 0.8, -0.66, 0.42, 0.22, 1, EXTRA);
};

// Cursed Wolf: the dog looks out of the open jaws of a teal wolf, between its teeth. Swords stick in its head up to the hilt,
// and their points come out of the mouth, red. Its eyes are orange, and a golden ring hangs in the right ear.
const WOLF_EDGE = [0, 0.1, 0.14, 0.0, 0.32, 0.02, 0.5, -0.12, 0.62, -0.34, 0.78, -0.46, 1.1, -0.3, 1.1, 1.3, 0, 1.3];
const WOLF_EAR = [0.4, 0.66, 0.5, 0.96, 0.68, 1.22, 0.84, 0.98, 0.9, 0.62];
const WOLF_FUR = [
  [0.1, 0.62, 0.62, 0.08, 0.36, 0.6, 0.62, 0.09, 0.62, 0.66, 0.46, 0.03], [0.62, 0.24, 0.54, 0.1, 0.84, 0.3, 0.4, 0.09, 1.08, 0.46, 0.3, 0.02], [0.62, 0.1, 0.56, 0.1, 0.86, 0.1, 0.42, 0.09, 1.12, 0.2, 0.3, 0.02], [0.6, -0.04, 0.58, 0.1, 0.84, -0.1, 0.46, 0.09, 1.1, -0.06, 0.34, 0.02], [0.66, -0.14, 0.56, 0.09, 0.84, -0.3, 0.48, 0.08, 1.04, -0.32, 0.38, 0.02],
  [0.64, 0.42, 0.44, 0.1, 0.86, 0.5, 0.32, 0.09, 1.04, 0.68, 0.24, 0.02], [0.06, 0.8, 0.48, 0.1, 0.3, 0.84, 0.44, 0.1, 0.48, 0.96, 0.34, 0.02],
].map((t) => bend(t));
const WOLF_TEETH = [[0.06, 0.04, 0.045, 0.12], [0.16, 0.02, 0.045, 0.13], [0.3, 0.02, 0.075, 0.3], [0.45, -0.06, 0.055, 0.15], [0.56, -0.18, 0.055, 0.14]];
const sword = (x, v, n, a, b, c, dx, dv, dn, size) => {
  // Out of the head at (a, b, c) along (dx, dv, dn): blade, guard with rolled ends, grip, knob.
  const p = x - a, q = v - b, m = n - c, o = 0.27 * size; if (hypot(p - o * dx, q - o * dv, m - o * dn) - 0.42 * size > dist()) return;
  const t = (p * dx + q * dv + m * dn) / size, l = hypot(dx, dv), w = (p * dv - q * dx) / l / size, u = (m - dn * t * size) / size, k = hypot(w, u);
  add(smax(abs(w) + abs(u) * 1.2 - 0.085, abs(t - 0.05) - 0.2, 0.01) * 0.6 * size, EXTRA);
  add(box(w, t - 0.28 + 0.5 * w * w, u, 0.22, 0.042, 0.06, 0.02) * 0.85 * size, HORN); add(ball(abs(w) - 0.23, t - 0.24, u, 0.062) * size, HORN);
  add(smax(k - 0.055 - 0.008 * sin(t * 60), abs(t - 0.42) - 0.13, 0.02) * 0.9 * size, NOSE); add(ball(w, t - 0.58, u, 0.075) * size, HORN);
};
const cursedwolf = (x, v, n, ax, h) => {
  if (ax > 0.98) tint(disc(n - 0.04, v - 0.1, 0.045, 0.19), PAD, MARK);
  // The dark mouth and the lower fangs.
  if (n > 0 && v < 0.2 && v > -0.75) {
    tint(0.16 - hypot(ax - 0.1, v + 0.36), FUR, MARK);
    for (const [a, b, c, l] of [[0.32, -0.62, 0.68, 0.24], [0.48, -0.56, 0.62, 0.13], [0.62, -0.46, 0.54, 0.13]]) add(limb(ax, v, n, a, b, c, a - 0.03, b + l, c + 0.1, 0.055, 0.012), TOOTH);
  }
  // Two points of swords with blood on them.
  for (const [a, b, c, d, e, f] of [[0.3, -0.1, 0.84, 0.56, -0.62, 0.92], [0.0, -0.62, 0.72, 0.02, -1.08, 0.72]]) {
    if (hypot(x - (a + d) / 2, v - (b + e) / 2, n - (c + f) / 2) - 0.34 > dist()) continue;
    const l = hypot(d - a, e - b), t = ((x - a) * (d - a) + (v - b) * (e - b)) / l, w = ((x - a) * (e - b) - (v - b) * (d - a)) / l, m = n - c - (f - c) * t / l;
    const k = max(abs(w) + 0.9 * abs(m) - 0.095, abs(w) + 0.45 * (t - l), -t) * 0.72; add(k, EXTRA); if (k < 0.02) paint(l * 0.62 - t + 0.4 * w, TONGUE);
  }
  if (v < -0.55 || h > 1.3) return;
  const w = poly(ax, v, WOLF_EDGE);
  if (h < 0.5) add(smax(h - 0.13, w, 0.07) * 0.8, GEAR);
  strands(ax, v, n, WOLF_FUR, GEAR, 0.08, 0.04);
  if (v > 0.5 && abs(n - 0.2) < 0.5) {
    const e = poly(ax, v, WOLF_EAR), t = n - 0.26 + 0.25 * (ax - 0.66); melt(smax(e, abs(t) - 0.1, 0.07), 0.05, GEAR); carve(max(e + 0.09, -t), 0.05, MARK);
    if (x > 0) add(hypot(hypot(x - 0.86, v - 0.74) - 0.115, n - 0.36) - 0.038, HORN);
  }
  if (n < 0.1) return;
  // Snout, nose, brows and eyes.
  melt(egg(ax - 0.15, v - 0.15, n - 0.8, 0.25, 0.14, 0.16), 0.08, GEAR);
  melt(limb(x, v, n, 0, 0.3, 0.86, 0, 0.62, 0.68, 0.13, 0.13), 0.08, GEAR);
  add(egg(x, v - 0.32, n - 0.96, 0.15, 0.1, 0.09), NOSE); add(egg(ax - 0.16, v - 0.3, n - 0.95, 0.06, 0.085, 0.07), HORN);
  carve(egg(ax - 0.48, v - 0.24, n - 0.82, 0.22, 0.16, 0.18), 0.04, MARK);
  add(egg(ax - 0.48, v - 0.24, n - 0.64, 0.17, 0.135, 0.15), GEM); tint(hypot(ax - 0.44, v - 0.24) - 0.075, GEM, TONGUE); tint(hypot(ax - 0.44, v - 0.24) - 0.035, TONGUE, NOSE);
  melt(limb(ax, v, n, 0.18, 0.28, 0.9, 0.74, x > 0 ? 0.5 : 0.42, 0.62, 0.08, 0.07), 0.04, GEAR);
  if (v < 0.25) for (const [a, b, r, l] of WOLF_TEETH) if (abs(ax - a) < 0.25) add(limb(ax, v, n, a, b, 0.86 - 0.4 * a * a, a * 1.02, b - l, 0.88 - 0.4 * a * a, r, 0.012), TOOTH);
  if (v > 0.2) sword(x, v, n, 0.12, 0.54, 0.8, 0.1, 0.97, 0.2, 1.05); if (v > 0.2 && x < 0.2) sword(x, v, n, -0.3, 0.42, 0.82, -0.78, 0.6, 0.12, 0.95);
};

// Neo Bushido: a dome of straw with a knot on top, two long horns and red cords. Its brim hangs over the brow, steel plates with
// red knots at the left and pleated straw at the right, where long steel blades stand out. A red eye glows in black machinery.
const NEO_HORN = [bend([0.02, 0.4, 0.88, 0.08, -0.2, 0.52, 0.94, 0.13, -0.42, 0.78, 0.9, 0.125, -0.54, 1.02, 0.82, 0.09, -0.74, 1.22, 0.76, 0.02]), bend([0.1, 0.42, 0.88, 0.09, 0.34, 0.48, 0.9, 0.12, 0.52, 0.64, 0.84, 0.125, 0.54, 0.94, 0.76, 0.1, 0.62, 1.23, 0.72, 0.03])];
// Cords on the dome: [x, v, radius, ...].
const NEO_CORD = [[-0.78, 0.66, 0.05, -0.6, 0.55, 0.055, -0.36, 0.56, 0.055, -0.06, 0.74, 0.055, 0.28, 0.8, 0.055, 0.5, 0.74, 0.05], [-0.16, 0.46, 0.055, 0.14, 0.54, 0.06, 0.28, 0.74, 0.06, 0.38, 0.98, 0.05]].map((t) => {
  const o = []; for (let i = 0; i < t.length; i += 3) o.push(t[i], t[i + 1], 0.09 + 0.74 * sqrt(max(1 - (t[i] / 0.86) ** 2 - ((t[i + 1] - 0.5) / 0.62) ** 2, 0)), t[i + 2]); return bend(o);
});
const NEO_BLADE = [[0.85, 1.01, 0.98, 0.42], [0.74, 1.13, 0.84, 0.47], [0.61, 1.19, 0.67, 0.52], [0.48, 1.15, 0.47, 0.57]].map(([b, c, d, e]) => { const l = hypot(c - 0.4, d - b); return [b, (c - 0.4) / l, (d - b) / l, l, e]; });
const neobushido = (x, v, n, ax, h) => {
  badge(ax, v, n, 0, 0.2, GEM); tint(min(v - 0.74, n + 0.26), BODY, MARK);
  if (v < -0.1) {
    // Bristles on the chin, a tusk, and red bands that cross on the left shoulder.
    add(egg(x, v + 0.64, n - 0.7, 0.13, 0.15, 0.09) + 0.012 * sin(x * 60), NOSE); add(limb(x, v, n, 0.27, -0.54, 0.7, 0.3, -0.38, 0.74, 0.045, 0.015), TOOTH);
    for (const [a, b, c, d, e, f] of [[-0.52, -0.5, 0.5, -0.92, -0.86, 0.26], [-0.5, -0.76, 0.42, -1.0, -0.56, 0.22], [-0.94, -0.44, 0.26, -0.66, -0.94, 0.38], [0.62, -0.6, 0.42, 0.92, -0.62, 0.3], [0.66, -0.78, 0.4, 0.92, -0.8, 0.28]]) add(limb(x, v, n, a, b, c, d, e, f, 0.045), TONGUE);
  }
  tint(0.44 + 0.03 * sin(atan2(v + 0.1, x) * 24) - hypot(x, (v + 0.14) * 1.05), FUR, EXTRA);
  if (n > 0.1 && v < 0.4 && v > -0.6 && x > 0.1) {
    // The machinery: black socket and rings, the red light, a red guard at the side, a steel box below.
    add(plate(disc(x - 0.5, v - 0.0, 0.32, 0.24), h, -0.05, 0.07), MARK); add(hoop(x - 0.42, v - 0.0, n, 0.17, 0.045, 0.66), IRIS); add(ball(x - 0.42, v - 0.0, n - 0.63, 0.12), GEM);
    add(tube(x, v, n, [0.78, 0.3, 0.46, 0.09, 0.86, 0.0, 0.5, 0.1, 0.78, -0.3, 0.56, 0.08]) + 0.012 * sin(x * 70), TONGUE);
    add(box(x - 0.56, v + 0.32, n - 0.64 + 0.4 * (x - 0.56), 0.14, 0.07, 0.07, 0.02), IRIS); tint(max(-0.28 - v, v + 0.24), IRIS, TRIM);
  }
  if (v < 0 || h > 1.1) return;
  // The dome, its straws running to the knot, which sits forward of the top.
  const s = v + 0.1 * x * x, m = (n - 0.05) * 0.93 - (v - 0.5) * 0.37, q = (v - 0.5) * 0.93 + (n - 0.05) * 0.37, w = hypot(x, m), D = egg(x, v - 0.5, n - 0.05, 0.86, 0.62, 0.74);
  if (D < 0.4) {
    const g = sin(atan2(x, m) * 26), k = every(x + 0.46, 4, 0.26), out = 0.19 + 0.5 * max(0.42 - s, 0);
    add(smax(D + 0.02 * g * smooth(0.05, 0.3, w), 0.42 - s, 0.04) * 0.8, GEAR); tint(max(0.75 - g, 0.12 - w), GEAR, PAD);
    // The brim: two rows of plates, and straw with a ragged hem.
    if (x < 0.07) {
      add(smax(h - out - 0.05 * k, max(0.24 - s, s - 0.42, x - 0.06, abs(k) - 0.122), 0.02) * 0.8, IRIS);
      add(smax(h - out - 0.06 - 0.05 * k, max(0.06 + 0.3 * abs(k) - s, s - 0.24, x - 0.06, abs(k) - 0.124), 0.02) * 0.8, IRIS); tint(max(s - 0.105 - 0.3 * abs(k), 0.02 - h), IRIS, TRIM);
      add(egg(k, s - 0.26, h - out - 0.05, 0.09, 0.045, 0.06), TONGUE);
    }
    const f = sin(x * 40); if (x > 0) { add(smax(h - out - 0.03 - 0.03 * f, max(0.1 + 0.03 * sin(x * 27) - s, s - 0.44, 0.06 - x), 0.03) * 0.75, HAIR); tint(0.8 + f, HAIR, PAD); }
    add(hypot(s - 0.43, D - 0.01) - 0.05 + 0.014 * sin(atan2(x, n) * 32), HAIR);
  }
  if (q > 0.5 && w < 0.4) { const g = sin(atan2(x, m) * 9); add(smax(w - 0.09 - 0.4 * max(q - 0.68, 0) + 0.014 * g, abs(q - 0.68) - 0.12, 0.04) * 0.85, HAIR); tint(max(0.6 - g, 0.66 - q), HAIR, PAD); add(hypot(w - 0.1, q - 0.64) - 0.035, GEAR); }
  strands(x, v, n, NEO_CORD, TONGUE); strands(x, v, n, NEO_HORN, HORN, 0.006); if (x > 0.1) tint(max(0.1 - sin((x + v) * 34), v - 0.6, 0.16 - x), HORN, TONGUE);
  // Blades one under the other, with a light edge, red knots across them, and a fan of straw above.
  if (x > 0.3) {
    for (const [b, i, j, l, e] of NEO_BLADE) {
      const p = (x - 0.4) * i + (v - b) * j, r = (v - b) * i - (x - 0.4) * j - 0.12 * (p / l) ** 2 + 0.05, t = 0.1 * sqrt(clamp((l * 1.02 - p) / 0.3)) + 0.002;
      const d = smax(max(abs(r) - t, p - l), abs(n - e - 0.3 * r) - 0.03, 0.02) * 0.75; if (d < dist()) add(d, r > t - 0.022 || p > l - 0.03 ? TRIM : EYE);
      add(ball(x - 0.4 - i * l * 0.62, v - b - j * l * 0.62, n - e - 0.03, 0.055), TONGUE);
    }
    for (let i = 0; i < 4; i++) add(limb(x, v, n, 0.46, 0.76, 0.34, 0.68 + 0.09 * i, 1.14 - 0.045 * i, 0.3, 0.05, 0.065), HAIR);
  }
};

// Neural Divide: a closed mask of old gold over the upper face. A fat curl lies over each eye, the right one round a blue stone;
// plates on the cheeks end in points beside the muzzle, ribs with turquoise pins run over the skull, and two horns stand on top.
const NEURAL_EDGE = [0, 0.02, 0.1, 0.04, 0.24, -0.12, 0.44, -0.24, 0.62, -0.36, 0.8, -0.3, 0.96, 0.0, 1.0, 1.3, 0, 1.3];
const NEURAL_SIDE = [
  // Cheek plate, the point on its side, the arm round the outside of the stone, the horn on top, and last the curl over the eye.
  [1.0, 0.34, 0.4, 0.08, 0.92, 0.06, 0.45, 0.2, 0.82, -0.2, 0.5, 0.21, 0.66, -0.41, 0.6, 0.16, 0.46, -0.47, 0.74, 0.1, 0.26, -0.33, 0.9, 0.012],
  [0.82, 0.1, 0.5, 0.14, 1.0, -0.04, 0.46, 0.12, 1.19, 0.06, 0.42, 0.012],
  [0.88, 0.3, 0.42, 0.14, 0.99, 0.54, 0.32, 0.12, 0.88, 0.74, 0.34, 0.1, 0.66, 0.78, 0.42, 0.06],
  [0.7, 0.7, 0.36, 0.1, 0.46, 0.8, 0.46, 0.14, 0.23, 0.89, 0.48, 0.13, 0.15, 1.06, 0.46, 0.095, 0.34, 1.25, 0.44, 0.012],
].map((t) => bend(t));
const NEURAL_CURL = [0.92, 0.38, 0.42, 0.1, 0.8, 0.24, 0.52, 0.16, 0.6, 0.24, 0.6, 0.17, 0.41, 0.4, 0.64, 0.17];
const NEURAL_LEFT = [...NEURAL_SIDE, bend([...NEURAL_CURL, 0.4, 0.66, 0.64, 0.12, 0.6, 0.96, 0.6, 0.012])], NEURAL_RIGHT = [...NEURAL_SIDE, bend([...NEURAL_CURL, 0.41, 0.62, 0.64, 0.11, 0.54, 0.8, 0.6, 0.012])];
const NEURAL_PINS = [[-0.31, 0.68, -0.27, 0.46], [-0.11, 0.8, -0.1, 0.55], [0.24, 0.74, 0.16, 0.5]].map((t) => [t[0], t[1], lift(t[0], t[1]) + 0.17, t[2], t[3], lift(t[2], t[3]) + 0.17]);
const NEURAL_CORD = laid([0.86, -0.42, 0.06, 0.07, 0.62, -0.62, 0.08, 0.07, 0.34, -0.76, 0.1, 0.07, 0.08, -0.84, 0.08, 0.07]);
const neuraldivide = (x, v, n, ax, h) => {
  tint(min(v - 0.74, n + 0.26), BODY, MARK);
  if (v < -0.3 && n > 0) {
    // A black chin with a blue line, the pleated cord, the clasp.
    tint(disc(x, v + 0.55, 0.2, 0.13), MUZZLE, MARK); tint(max(disc(x, v + 0.62, 0.3, 0.16), v + 0.5), FUR, MARK); tint(max(ax - 0.022, v + 0.5), MARK, GEM);
    const g = sin(ax * 62 - v * 30); add((comb(ax, v, n, NEURAL_CORD) - 0.014 * g) * 0.8, COLLAR); tint(0.55 + g, COLLAR, MARK);
    if (v < -0.55) { const p = (x + v + 0.84) * 0.707, q = (v + 0.84 - x) * 0.707; add(box(p, q, n - 0.62, 0.13, 0.13, 0.08, 0.03), LID); add(egg(x, v + 0.83, n - 0.7, 0.035, 0.065, 0.03), GEM); }
  }
  if (v < -0.65 || h > 0.9) return;
  if (h < 0.4) {
    const e = disc(ax - 0.37, v - 0.06, 0.25, 0.18), l = disc(ax - 0.37, v - 0.06, 0.18, 0.1);
    add(smax(h - 0.08, max(poly(ax, v, NEURAL_EDGE), n > 0 ? -e : -9), 0.04) * 0.9, GEAR);
    if (v > 0 && ax < 0.7) {
      // Broad ribs from the nose over the skull, joined into one band below, with blue in the gaps on top.
      const w = 0.12 + 0.1 * smooth(0, 0.9, v), g = every(x / w, 6, 1) * w;
      if (ax < 0.42) paint(max(0.03 - v, h - 0.15), v > 0.42 && n > 0 ? GEM : HORN);
      add(max(hypot(g, h - 0.06) - 0.47 * w, (ax > w ? 0.24 : 0.02) - v, ax - 0.5) * 0.9, GEAR);
      add(smax(h - 0.1, max(ax - 0.05, v - 0.38, 0.02 - v), 0.03), GEAR); add(egg(x, v - 0.45, h - 0.1, 0.05, 0.07, 0.04), GEM);
    }
    if (n > 0.1) {
      add(hypot(e, h - 0.09) - 0.065, GEAR); tint(abs(e + 0.03) - 0.018, GEAR, HORN); add(max(e, h - 0.03), HORN);
      if (x < 0) { carve(max(l, -h), 0.03, MARK); add(egg(x + 0.37, v - 0.06, h - 0.01, 0.17, 0.095, 0.08), GEM); }
      else { add(egg(x - 0.37, v - 0.06, h - 0.05, 0.19, 0.125, 0.08), TRIM); tint(line(x, v, 0.2, 0.1, 0.54, 0.05, 0.014), TRIM, HORN); }
      add(ball(ax - 0.68, v - 0.02, h - 0.12, 0.05), TRIM);
    }
  }
  // Curls, plates and horns, each with a dark seam round it.
  for (const t of v > 0.1 ? x > 0 ? NEURAL_RIGHT : NEURAL_LEFT : NEURAL_SIDE) {
    const d = comb(ax, v, n, t, 0.06, 0.05, 4), o = d < 0.1 && seam > 0.75;
    if (d >= dist()) paint(d - 0.04, HORN); else { add(d, GEAR); if (o) paint(-1, HORN); }
  }
  if (v > 0.2) {
    if (x > 0) add(ball(x - 0.7, v - 0.54, n - 0.42, 0.18), PAD);
    for (const [a, b, c, d, e, f] of NEURAL_PINS) { add(limb(x, v, n, a, b, c, d, e, f, 0.035), TOOTH); add(min(ball(x - a, v - b, n - c, 0.08), ball(x - d, v - e, n - f, 0.07)), GEM); }
  }
};

export const COSTUMES = {
  redhare: costume('Red Hare', dog(redhare, { ears: false, wrinkles: false, eyes: { one: -1, r: 0.15, up: 0.05, at: 0.36, open: 0.2, slant: 0.45, pupil: 0.06 } })),
  mecharanchu: costume('Mecha Ranchu', dog(mecharanchu, { wrinkles: false, eyes: false })),
  mazewanderer: costume('Maze Wanderer', dog(mazewanderer, { ears: false, wrinkles: false, eyes: false })),
  silkscale: costume('Silkscale', dog(silkscale, { ears: false, wrinkles: false, eyes: { one: -1, r: 0.17, up: 0.05, at: 0.36, open: 0.3, slant: 0.25, pupil: 0.1 } })),
  silentwings: costume('Silent Wings', dog(silentwings, { wrinkles: false, eyes: false })),
  luckysevens: costume('Lucky Sevens', dog(luckysevens, { wrinkles: false, eyes: false })),
  infernohorns: costume('Inferno Horns', dog(infernohorns, { ears: false, wrinkles: false, eyes: { r: 0.17, up: 0.03, at: 0.36, open: 0.2, slant: 0.35, pupil: 0.085 } })),
  painweaverauction: costume('Painweaver (auction)', dog(painweaver, { wrinkles: false, eyes: { r: 0.18, up: 0.05, at: 0.36, open: 0.3, slant: 0.2, pupil: 0.115, lid: 0.045 } })),
  driftingslumber: costume('Drifting Slumber', dog(driftingslumber, { wrinkles: false, eyes: false })),
  cursedwolf: costume('Cursed Wolf', dog(cursedwolf, { ears: false, wrinkles: false, eyes: false })),
  neobushido: costume('Neo Bushido', dog(neobushido, { wrinkles: false, eyes: false })),
  neuraldivide: costume('Neural Divide', dog(neuraldivide, { wrinkles: false, eyes: false })),
};
