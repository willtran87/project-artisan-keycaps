// Costumes of Artkey's Sirius, group r: see sirius.js for the dog under them.

import {
  costume, dog, brow, plate, BODY, FUR, MUZZLE, NOSE, PAD, SUIT, COLLAR, EYE, IRIS, LID, VISOR, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, clamp, smax, smin, smooth, ball, disc, poly, rect, line, egg, limb } from '../../render/sdf.js';
import { supple, wave } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sqrt, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** What sits on the outer side of the ear cups: a disc, or with r0 a ring, painted on them. */
const onCup = (ax, v, n, r1, r0 = 0) => { const r = hypot(v - 0.1, n - 0.04); return max(r - r1, r0 - r, 0.98 - ax); };

/** The front of the block's ears, inwards from `edge` of their outline. */
const EARS = [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3];
const inEar = (ax, v, n, edge) => (v > 0.3 && n > -0.35 ? poly(ax, v, EARS) + edge : 9);

/** Height above the whole face, jowls and all. */
const skin = (x, v, n, h) => smin(h, egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58), 0.16);

/** The n of the face at (x, v), and a smooth tube of points [x, v, height above the face, radius, ...] laid on it. */
const depth = (x, v) => { for (let n = 1; n > 0.1; n -= 0.005) if (skin(x, v, n, brow(x, v, n)) < 0) return n; return 0.1; };
const laid = (pts, k) => supple(pts.map((p, i) => (i % 4 === 2 ? p + depth(pts[i - 2], pts[i - 1]) : p)), k);

/** Jowls: 1 at their edge, less within. */
const cheek = (x, v) => hypot(x / 0.85, (v + 0.37) / 0.6);

/** Feathers from [a, b] to a tip [c, d], w to either side; and one of them, lying on the face with its keel `up` above the skin s. */
const feathers = (list) => list.map(([a, b, c, d, w]) => { const L = hypot(c - a, d - b); return { a, b, w, L, k: (c - a) / L, l: (d - b) / L }; });
const quill = (x, v, s, f, up) => {
  const e = x - f.a, g = v - f.b, p = e * f.k + g * f.l, q = e * f.l - g * f.k, o = hypot(p - clamp(p, 0, f.L - 0.5 * f.w), q) - f.w;
  if (o > 0.15 || o * 0.8 > dist()) return max(o, 0.1);
  return smax(o + f.w * 0.6 * smooth(0.55 * f.L, f.L, p), s - up - 0.05 * p / f.L + 0.4 * q * q / f.w, 0.02) * 0.8;
};

/** A star of five points, r from the middle to a tip. */
const star = (x, y, r, fat = 0.42) => {
  const a = PI / 5, t = atan2(x, y), s = abs(t - 2 * a * round(t / (2 * a))), l = hypot(x, y), p = l * sin(s), q = l * cos(s) - r;
  const bx = fat * r * sin(a), by = fat * r * cos(a) - r, k = clamp((p * bx + q * by) / (bx * bx + by * by));
  return hypot(p - bx * k, q - by * k) * (p * by - q * bx > 0 ? -1 : 1);
};

/** Distance from the line of a flat spiral that turns out to R. */
const curl = (p, q, R, pitch, phase = 0) => { const r = hypot(p, q), a = r / pitch - atan2(q, p) / (2 * PI) - phase; return max(abs(a - floor(a) - 0.5) * pitch, r - R); };

/** A place to stand a hat on: its foot and the way up. `on` turns a point into T (up), P (across) and Q (to the front). */
let T = 0, P = 0, Q = 0;
const frame = (x, v, n, a, b, c) => {
  const l = hypot(a, b, c), u = [a / l, b / l, c / l], m = sqrt(1 - u[0] * u[0]), p = [m, -u[0] * u[1] / m, -u[0] * u[2] / m];
  return { x, v, n, u, p, q: [p[1] * u[2] - p[2] * u[1], p[2] * u[0] - p[0] * u[2], p[0] * u[1] - p[1] * u[0]] };
};
const on = (f, x, v, n) => {
  const a = x - f.x, b = v - f.v, c = n - f.n;
  T = a * f.u[0] + b * f.u[1] + c * f.u[2]; P = a * f.p[0] + b * f.p[1] + c * f.p[2]; Q = a * f.q[0] + b * f.q[1] + c * f.q[2];
};

/** Hair: smooth locks with grooves that run along them. */
const tress = (x, v, n, t, g, many) => {
  if (hypot(x - t.mid[0], v - t.mid[1], n - t.mid[2]) - t.r > dist() + 0.1) return 9;
  let d = 9, s = 0;
  for (let i = 0; i < t.length - 4; i += 4) {
    const a = x - t[i], b = v - t[i + 1], c = n - t[i + 2], k = t[i + 4] - t[i], l = t[i + 5] - t[i + 1], m = t[i + 6] - t[i + 2];
    const e = clamp((a * k + b * l + c * m) / (k * k + l * l + m * m)), o = hypot(a - k * e, b - l * e, c - m * e) - t[i + 3] - (t[i + 7] - t[i + 3]) * e;
    if (o < d) { d = o; s = (a * l - b * k) / hypot(k, l, 0.001); }
  }
  return d > 0.1 ? d : d + g * cos(s * many);
};
const comb = (x, v, n, locks, part, k = 0.02, g = 0.014, many = 70) => { for (const l of locks) melt(tress(x, v, n, l, g, many), k, part); };

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Valorwings: a bald eagle sits on the head and holds a golden ribbon in its beak. Its wings come down over both eyes, a blue
// one and one striped red and white; only the pink muzzle looks out between them.
const FLIGHT = feathers([[0.3, 0.3, 0.33, -0.66, 0.1], [0.42, 0.32, 0.48, -0.72, 0.1], [0.54, 0.34, 0.63, -0.68, 0.1], [0.65, 0.38, 0.78, -0.56, 0.1], [0.74, 0.42, 0.9, -0.38, 0.1], [0.8, 0.48, 0.98, -0.16, 0.1]]);
const COVERTS = feathers([[0.25, 0.56, 0.3, -0.1, 0.1], [0.38, 0.6, 0.45, -0.08, 0.1], [0.5, 0.6, 0.61, -0.04, 0.1], [0.62, 0.6, 0.76, 0.04, 0.1], [0.7, 0.62, 0.9, 0.18, 0.09]]);
const SHOULDER = feathers([[0.28, 0.8, 0.33, 0.22, 0.1], [0.43, 0.8, 0.52, 0.26, 0.1], [0.56, 0.76, 0.7, 0.34, 0.1]]);
const RUFF = feathers([[0, 0.5, 0, -0.04, 0.12], [0.13, 0.5, 0.13, 0.02, 0.1], [0.22, 0.56, 0.23, 0.14, 0.09], [0.07, 0.66, 0.08, 0.2, 0.1], [0.18, 0.7, 0.2, 0.3, 0.09]]);
const RIBBON_L = supple([-0.03, 0.52, 1.14, 0.045, -0.14, 0.5, 1.08, 0.06, -0.22, 0.36, 1.0, 0.065, -0.36, 0.33, 0.92, 0.065, -0.52, 0.42, 0.8, 0.06]);
const RIBBON_R = supple([0.03, 0.52, 1.14, 0.045, 0.14, 0.46, 1.08, 0.06, 0.22, 0.3, 1.02, 0.07, 0.38, 0.27, 0.94, 0.07, 0.5, 0.42, 0.84, 0.065, 0.62, 0.54, 0.7, 0.05]);
const valorwings = (x, v, n, ax, h) => {
  if (ax > 0.98) { const p = v - 0.1, q = n - 0.04, i = round(p / 0.13), j = round((q - 0.065 * (i & 1)) / 0.13); tint(max(star(q - 0.13 * j - 0.065 * (i & 1), p - 0.13 * i, 0.06), hypot(p, q) - 0.3), PAD, TOOTH); }
  const s = skin(x, v, n, h);
  if (s > 0.4) add(s - 0.3, GEAR);
  else if (v > -0.8) {
    if (n > -0.35) {
      if (v < 0.6) for (let i = 0; i < 6; i++) add(quill(ax, v, s, FLIGHT[i], 0.09), x < 0 ? GEAR : i & 1 ? TONGUE : TOOTH);
      if (v > -0.25) for (let i = 0; i < 5; i++) add(quill(ax, v, s, COVERTS[i], 0.15), x < 0 ? GEAR : i & 1 ? TOOTH : TONGUE);
      if (v > 0) for (const f of SHOULDER) add(quill(ax, v, s, f, 0.21), x < 0 ? GEAR : TONGUE);
    }
    if (h > -0.1 && v > 0.3) add(smax(h - 0.13, 0.4 - v, 0.05), x < 0 ? GEAR : TONGUE);
    if (n > 0.3 && ax < 0.45 && v > -0.2) for (const f of RUFF) add(quill(ax, v, h, f, f.b > 0.6 ? 0.24 : 0.19), HAIR);
  }
  if (v < 0.1 || n < 0.2) return;
  const e = limb(x, v, n, 0, 0.5, 0.9, 0, 0.85, 0.8, 0.46, 0.4), f = limb(ax, v, n, 0.1, 0.4, 0.95, 0.7, 0.55, 0.65, 0.3, 0.3);
  if (min(e, f) > 0.1) { add(min(e, f), HAIR); return; }
  // The eagle.
  add(limb(x, v, n, 0, 0.5, 0.64, 0, 0.8, 0.7, 0.24, 0.28), HAIR);
  melt(egg(x, v - 0.84, n - 0.78, 0.32, 0.31, 0.32), 0.06, HAIR);
  carve(egg(ax - 0.22, v - 0.76, n - 1.04, 0.11, 0.07, 0.1), 0.03, IRIS);
  melt(limb(ax, v, n, 0.07, 0.76, 1.12, 0.3, 0.92, 0.92, 0.055, 0.05), 0.03, HAIR);
  add(ball(ax - 0.21, v - 0.76, n - 0.97, 0.075), EYE);
  paint(max(hypot(ax - 0.21, v - 0.76) - 0.03, 0.9 - n), IRIS);
  melt(limb(x, v, n, 0, 0.76, 1.06, 0, 0.62, 1.17, 0.14, 0.12), 0.03, HORN);
  melt(limb(x, v, n, 0, 0.62, 1.17, 0, 0.36, 1.17, 0.12, 0.02), 0.04, HORN);
  add(wave(x, v, n, RIBBON_L), TRIM); add(wave(x, v, n, RIBBON_R), TRIM);
  for (const [a, b, c, k] of [[-0.6, 0.45, 0.72, -0.5], [0.72, 0.56, 0.6, 0.5]]) {
    const p = x - a, q = v - b, m = n - c + k * p;
    add(egg(p, q, m, 0.2, 0.15, 0.06) * 0.85, TRIM); paint(disc(p, q, 0.155, 0.11), MARK); if (m > 0) paint(max(rect(p, abs(q) - 0.03, 0.08, 0.012)), TONGUE);
  }
};

// Jiangshi: the hat of an old Chinese official, black with a golden rim and a red top, ropes across it, and yellow paper charms
// with red edges: a small one on the left, a long one over the right eye. Teal smoke curls up on the right.
const ROPES = [[-0.86, 0.62, 0.14, 0.045, -0.42, 0.54, 0.15, 0.045, 0.02, 0.42, 0.18, 0.045, 0.36, 0.32, 0.26, 0.045, 0.74, 0.2, 0.2, 0.045], [-0.86, 0.26, 0.1, 0.045, -0.42, 0.3, 0.15, 0.045, 0.02, 0.46, 0.18, 0.045, 0.36, 0.58, 0.28, 0.045, 0.7, 0.68, 0.2, 0.045]].map((t) => laid(t, 2));
const SMOKE = [[0.62, 0.3, 0.68, 0.2], [0.86, 0.42, 0.5, 0.21], [0.76, 0.62, 0.52, 0.2], [0.96, 0.78, 0.3, 0.21], [0.82, 1.0, 0.16, 0.18], [0.62, 0.92, 0.2, 0.15], [-0.72, 0.84, 0.16, 0.17], [-0.5, 0.98, 0.14, 0.16], [-0.88, 0.68, 0.14, 0.13]];
const SCRIPT = [-0.1, 0.33, 0.1, 0.36, 0, 0.38, -0.01, 0.2, -0.11, 0.25, 0.1, 0.2, -0.11, 0.1, -0.02, 0.12, 0.05, 0.13, 0.11, 0.04, 0.0, 0.1, -0.1, -0.04, -0.09, -0.12, 0.11, -0.08, 0.01, -0.03, 0.02, -0.3, -0.11, -0.22, -0.04, -0.28, 0.09, -0.2, 0.1, -0.31];
const paper = (p, q, m, a, b) => {
  const e = rect(p, q, a, b, 0.02), d = smax(e, abs(m) - 0.03, 0.02);
  if (d > dist()) return;
  add(d, EXTRA); paint(abs(e + 0.05) - 0.016, TONGUE);
  let s = 9; for (let i = 0; i < 40; i += 4) s = min(s, line(p, q, SCRIPT[i] * a / 0.21, SCRIPT[i + 1] * b / 0.47, SCRIPT[i + 2] * a / 0.21, SCRIPT[i + 3] * b / 0.47, 0.022));
  paint(s, MARK);
};
const jiangshi = (x, v, n, ax, h) => {
  // Cups: a red ring, and in it the sign of yin and yang.
  tint(onCup(ax, v, n, 0.29, 0.24), PAD, TONGUE);
  if (ax > 0.98) { const p = v - 0.1, q = n - 0.04; tint(max(hypot(p, q) - 0.2, max(min(q, 0.1 - hypot(p - 0.1, q)), hypot(p + 0.1, q) - 0.1) * -1), PAD, TOOTH); }
  if (v < 0 && n > 0) {
    const c = cheek(x, v);
    if (v < -0.3) { tint(0.8 - c, FUR, HAIR); tint(abs(c - 0.8) - 0.03, HAIR, TRIM); }
    if (n > 0.5) { const e = max(abs(ax - 0.13 + 0.55 * (v + 0.24)) - 0.05, v + 0.14, -0.58 - v); tint(e, FUR, MARK); tint(e, MUZZLE, MARK); }
    if (v < -0.5 && ax > 0.55) { const t = ax * 0.75 - v * 0.6; tint(abs(t - 1.0) - 0.05, SUIT, TONGUE); tint(abs(t - 1.1) - 0.05, SUIT, EXTRA); }
  }
  if (h > 0.9 || v < -0.6) return;
  if (h > 0.45 && v > 0.1) add(h - 0.3, GEAR);
  // The hat: a wall of black cloth, the rim, the red top with its ribs, the knob.
  const rim = 0.76 - 0.26 * x * x + 0.04 * cos(x * 6);
  if (v > 0.1 && h < 0.45) {
    add(smax(h - 0.1 - 0.012 * sin(v * 40 + 3 * sin(x * 3)), 0.28 + 0.06 * x * x - v, 0.04), GEAR);
    const a = atan2(x, 1.0 - v);
    add(smax(h - 0.13 - 0.02 * abs(sin(a * 7)), rim - v, 0.03) * 0.9, VISOR);
    add(smax(abs(v - rim) - 0.045, h - 0.24, 0.04), TRIM);
    add(egg(x, v - 0.98, n - 0.56, 0.14, 0.13, 0.14), TRIM);
    add(smax(hypot(x, v - 0.98) - 0.18, abs(n - 0.42) - 0.06, 0.04), TRIM);
  }
  for (const r of ROPES) { const d = wave(x, v, n, r); add(d > 0.1 ? d : (d + 0.012 * sin((x + v * 0.5) * 70)) * 0.8, HORN); }
  // The charms.
  if (n > 0.2) {
    if (x > -0.1) paper((x - 0.34) + 0.12 * (v - 0.12), (v - 0.12) - 0.12 * (x - 0.34), n - 0.85 + 0.5 * (x - 0.2) * (x - 0.2) + 0.2 * v * v, 0.24, 0.5);
    if (x < -0.3) paper((x + 0.64) - 0.12 * (v - 0.44), (v - 0.44) + 0.12 * (x + 0.64), h - 0.15, 0.13, 0.22);
  }
  // The tassel on the left.
  if (x < -0.6 && v < 0.5) { add(limb(x, v, n, -0.88, 0.36, 0.3, -0.92, -0.06, 0.42, 0.03, 0.045), HORN); add(limb(x, v, n, -0.92, -0.1, 0.42, -0.95, -0.4, 0.46, 0.05, 0.11) + 0.01 * sin(x * 60), TONGUE); }
  if (v > 0) for (const [a, b, c, r] of SMOKE) {
    const p = x - a, q = v - b, d = ball(p, q, n - c, r); if (d > 0.2) { if (d < dist()) add(d - 0.03, GEM); continue; }
    melt(d + 0.018 * sin(hypot(p, q) * 46 - atan2(q, p) * 2), 0.05, GEM);
  }
};

// Snowbeast: a yeti. A white mane is combed back over the head and hangs down at the temples, two ringed horns stand in it.
// Blue skin, glittering eyes under a heavy brow, blood round the mouth and a red scar over the right eye.
const MANE = [[-0.58, 0.44, 0.06, 0.08, -0.52, 0.68, 0.16, 0.16, -0.3, 0.92, 0.24, 0.16, -0.02, 1.06, 0.3, 0.04], [-0.34, 0.4, 0.06, 0.08, -0.28, 0.66, 0.16, 0.17, -0.02, 0.88, 0.2, 0.17, 0.24, 1.04, 0.24, 0.04], [-0.08, 0.4, 0.06, 0.08, 0.0, 0.64, 0.16, 0.17, 0.26, 0.82, 0.18, 0.16, 0.5, 0.92, 0.2, 0.04],
  [0.18, 0.4, 0.06, 0.08, 0.26, 0.6, 0.14, 0.15, 0.5, 0.7, 0.14, 0.14, 0.74, 0.7, 0.2, 0.03]].map((t) => laid(t, 2));
const TEMPLES = [[-0.56, 0.52, 0.1, 0.1, -0.74, 0.34, 0.14, 0.15, -0.8, 0.06, 0.16, 0.13, -0.94, -0.2, 0.24, 0.02], [-0.5, 0.42, 0.12, 0.08, -0.62, 0.2, 0.12, 0.11, -0.64, -0.06, 0.1, 0.1, -0.76, -0.36, 0.12, 0.02],
  [0.52, 0.52, 0.12, 0.1, 0.74, 0.36, 0.14, 0.15, 0.84, 0.08, 0.2, 0.14, 1.0, -0.14, 0.26, 0.02], [0.52, 0.42, 0.14, 0.09, 0.68, 0.2, 0.14, 0.13, 0.7, -0.1, 0.12, 0.13, 0.82, -0.42, 0.16, 0.02], [0.5, 0.34, 0.14, 0.06, 0.58, 0.1, 0.12, 0.1, 0.54, -0.14, 0.1, 0.1, 0.6, -0.42, 0.08, 0.02]].map((t) => laid(t, 2));
const YETI_HORN = supple([0.6, 0.66, 0.42, 0.15, 0.68, 0.88, 0.5, 0.11, 0.74, 1.06, 0.58, 0.07, 0.78, 1.2, 0.66, 0.015]);
const snowbeast = (x, v, n, ax, h) => {
  tint(onCup(ax, v, n, 0.24, 0.16), PAD, HORN);
  if (n > 0.1 && v < 0) {
    tint(cheek(x, v) < 0.45 ? 9 : -0.42 - v + 0.05 * sin(x * 30) > 0 ? -1 : 9, FUR, MARK);
    tint(line(ax, v, 0.2, -0.5, 0.32, -0.72, 0.035), MARK, TONGUE); tint(min(line(ax, v, 0.2, -0.5, 0.34, -0.72, 0.04), line(x, v, -0.36, -0.3, -0.42, -0.42, 0.05)), FUR, TONGUE);
    tint(poly(x, v, [0.28, -0.44, 0.38, -0.24, 0.5, -0.44]), FUR, TOOTH);
  }
  if (n > 0.3 && v > -0.1 && v < 0.55) {
    // The brow, two folds to a side, and the scar.
    melt(limb(ax, v, h, 0.1, 0.18, 0.08, 0.52, 0.3, 0.04, 0.09, 0.06), 0.05, LID);
    melt(limb(ax, v, h, 0.08, 0.33, 0.04, 0.44, 0.42, 0.02, 0.06, 0.04), 0.04, LID);
    paint(max(line(x, v, 0.36, 0.44, 0.34, -0.1, 0.03), material() === EYE ? 1 : -1), TONGUE);
  }
  // A pointed ear below the hair on both sides.
  if (ax > 0.6 && v > 0) { const p = (ax - 0.92) * 0.7 + (v - 0.36) * 0.71, q = (v - 0.36) * 0.7 - (ax - 0.92) * 0.71; add(egg(p, q, n - 0.22, 0.3, 0.12 * (1 - 0.5 * smooth(0, 0.3, p)), 0.08) * 0.8, HORN); carve(egg(p, q, n - 0.31, 0.2, 0.06, 0.07), 0.03, HORN); }
  if (v > 0.5 && h < 0.8) { const d = wave(ax, v, n, YETI_HORN), t = sin((v * 0.94 + ax * 0.33) * 58); melt(d > 0.1 ? d : d + 0.014 * t, 0.02, GEAR); if (d < 0.05) tint(-0.3 - t, GEAR, NOSE); }
  if (h > 0.6) { add(h - 0.45, HAIR); return; }
  if (v < -0.6) return;
  add(smax(h - 0.09, 0.46 - 0.25 * smooth(0.5, 0.8, ax) - v, 0.06), HAIR);
  if (v > 0.2) comb(x, v, n, MANE, HAIR, 0.015, 0.02, 42); else add(0.32 - v, HAIR);
  if (ax > 0.3) comb(x, v, n, TEMPLES, HAIR, 0.015, 0.016, 50); else add(0.4 - ax, HAIR);
};

// First Contact: an astronaut in a clear glass helmet. Two huge dark eyes and a wrinkled white forehead behind the glass, whose
// thick edge arches over the nose; below it brown fur.
const contact = (ax) => -0.17 + 0.22 * smooth(0.32, 0.14, ax);
const FOLDS = [[0.1, 0.14, 0.02, 0.05, 0.2, 0.36, 0.05, 0.075, 0.46, 0.44, 0.05, 0.08, 0.7, 0.26, 0.04, 0.05], [0.0, 0.46, 0.02, 0.05, 0.22, 0.57, 0.02, 0.065, 0.48, 0.62, 0.02, 0.06, 0.68, 0.5, 0.01, 0.04]].map((t) => laid(t));
const firstcontact = (x, v, n, ax, h) => {
  const edge = contact(ax), g = egg(x, v - 0.13, n - 0.02, 0.93, 0.86, 0.8);
  tint(inEar(ax, v, n, 0.1), BODY, MARK);
  tint(max(onCup(ax, v, n, 0.22), abs(n - 0.04) - 0.035), PAD, MARK);
  if (abs(ax - 0.94) < 0.12) { const a = atan2(v - 0.1, n - 0.04); if (hypot(v - 0.1, n - 0.04) > 0.3) tint(0.55 - cos(a * 8), PAD, MARK); }
  if (n > -0.1) tint(v - edge, FUR, HORN);
  // Straps of clear plastic with a black line on the shoulders.
  if (v < -0.4 && ax > 0.4) { const t = ax * 0.7 - v * 0.62; tint(abs(t - 0.86) - 0.02, SUIT, MARK); tint(abs(t - 1.02) - 0.1, SUIT, GEM); }
  if (v < edge - 0.2 || h > 0.5) return;
  // Folds on the forehead.
  if (n > 0.2 && v > 0.1) for (const f of FOLDS) melt(wave(ax, v, n, f), 0.07, FUR);
  // The glass: a thick edge, the hoop it stands in behind, and light on it.
  add(smax(abs(v - edge) * 0.8 - 0.035, abs(g) - 0.045, 0.03), VISOR);
  add(smax(abs(g) - 0.04, max(abs(n + 0.05) - 0.16, edge - v), 0.03), VISOR);
  if (n > 0.2 && v > 0.1 && h < 0.2) { // light on the glass: a bent window on the left, a streak on the right
    const r = hypot(x / 0.84, (v - 0.14) / 0.76), a = atan2(v - 0.14, x);
    paint(max(abs(r - 0.78) - 0.075, abs(a - 2.25) - 0.42, 0.022 - abs(a - 2.2)), TOOTH); paint(max(abs(r - 0.8) - 0.035, abs(a - 0.8) - 0.3), TOOTH);
  }
  if (n > 0.4 && v < 0.4) { const p = ax - 0.42, q = v - 0.1; tint(0.2 - hypot(p, q * 1.15), EYE, IRIS); tint(hypot(p + (x < 0 ? -0.07 : 0.07), q - 0.06) - 0.035, IRIS, TOOTH); }
};

// Lucha Libre: a wrestler's mask. Fat blue brows with a spiral in them, golden rims round the eyes that are red below, golden
// flames at the temples, a star on the forehead and orange fields on black behind it.
const LUCHA_BROW = [0.07, 0.24, 0.09, 0.46, 0.2, 0.62, 0.36, 0.66, 0.54, 0.6, 0.7, 0.46, 0.8, 0.26, 0.64, 0.29, 0.5, 0.36, 0.34, 0.37, 0.2, 0.31];
const LUCHA_TOP = [0.16, 0.72, 0.34, 0.76, 0.6, 0.66, 0.74, 0.52, 0.72, 0.72, 0.5, 0.86, 0.34, 0.84, 0.3, 0.94, 0.12, 0.92, 0.2, 0.83];
const LUCHA_FLAME = [[0.74, 0.3, 0.42, 0.09, 0.92, 0.38, 0.4, 0.06, 1.02, 0.52, 0.38, 0.01], [0.76, 0.18, 0.42, 0.09, 0.96, 0.2, 0.4, 0.06, 1.1, 0.3, 0.38, 0.01], [0.74, 0.06, 0.44, 0.08, 0.9, 0.02, 0.44, 0.06, 1.06, 0.08, 0.42, 0.01], [0.7, -0.06, 0.48, 0.07, 0.82, -0.12, 0.48, 0.05, 0.96, -0.1, 0.46, 0.01]].map((t) => supple(t, 2));
const LUCHA_HORN = supple([0.66, 0.6, 0.36, 0.09, 0.82, 0.62, 0.38, 0.07, 0.92, 0.74, 0.38, 0.01]);
const luchalibre = (x, v, n, ax, h) => {
  const ear = inEar(ax, v, n, 0); tint(ear, BODY, TRIM); tint(ear + 0.07, TRIM, HORN);
  tint(onCup(ax, v, n, 0.25), PAD, GEAR); if (ax > 0.98) tint(max(curl(v - 0.1, n - 0.04, 0.2, 0.14) - 0.025, 0.98 - ax), GEAR, MARK);
  if (v < -0.5 && ax > 0.45) { const t = sin((ax * 0.8 - v * 0.6) * 24 + 2 * sin(v * 9)); tint(0.7 - t, SUIT, TONGUE); }
  if (h > 0.5) { add(h - 0.42, ax > 0.6 ? TRIM : GEAR); return; }
  if (n < -0.6) return;
  // The mask leaves the eyes and the mouth free; striped fur below it.
  const p = (ax - 0.4) * 0.97 + (v - 0.08) * 0.24, q = (v - 0.08) * 0.97 - (ax - 0.4) * 0.24, e = disc(p, q, 0.27, 0.19);
  const face = disc(ax, v + 0.38, 0.5, 0.42);
  if (v < 0.95) {
    const c = cheek(x, v), out = min(face, e);
    if (out > 0) { tint(-1, FUR, MARK); if (v < 0) { tint(max(face - 0.13, v + 0.1, -0.52 - v), MARK, GEAR); if (c > 0.72) tint(0.35 - sin(atan2(v + 0.3, ax) * 17 + 3 * sin(c * 14)), MARK, TRIM); } }
    tint(disc(x, v + 0.74, 0.19, 0.16), FUR, IRIS);
  }
  if (v > -0.35 && h < 0.4) {
    add(plate(abs(e) - 0.035, h, -0.05, 0.12), q > -0.02 ? TRIM : TONGUE);
    if (q < 0) add(plate(max(disc(p, q + 0.03, 0.33, 0.25), -e), h, -0.05, 0.1), TONGUE);
    const b = poly(ax, v, LUCHA_BROW);
    add(plate(b - 0.035, h, -0.05, 0.09), MARK);
    if (b < 0.2) { const s = curl(ax - 0.3, v - 0.5, 0.11, 0.13, 0.3) - 0.018; add(plate(max(b, -s), h, -0.05, 0.15) * 0.9, GEAR); }
    if (v > 0.4) {
      const t = poly(ax, v, LUCHA_TOP);
      add(plate(t - 0.03, h, -0.05, 0.08), TRIM); add(plate(t, h, -0.05, 0.11), HORN);
      add(plate(rect(x, v - 0.98, 0.34, 0.05), h, -0.05, 0.1), TONGUE);
      add(plate(star(x, v - 0.72, 0.17), h, 0, 0.15), TRIM);
    }
  }
  if (ax > 0.5 && v > -0.3) { for (const f of LUCHA_FLAME) add(wave(ax, v, n, f), TRIM); add(wave(ax, v, n, LUCHA_HORN), HORN); }
};

// Nightfang: a jaguar's head for a hood. Its snout with blue stripes and fangs hangs over the dog's face, its eyes are red.
// Round ears, a golden band with a crest of dark feathers, red and green at the tips, and golden discs with feathers at the ears.
const CREST = feathers([[0, 0.62, 0, 1.24, 0.14], [0.15, 0.62, 0.23, 1.18, 0.13], [0.28, 0.6, 0.44, 1.06, 0.12], [0.38, 0.58, 0.6, 0.9, 0.1]]);
const SIDE = feathers([[0.86, 0.34, 1.12, 0.58, 0.07], [0.88, 0.28, 1.2, 0.36, 0.07], [0.88, 0.2, 1.2, 0.14, 0.07], [0.86, 0.1, 1.12, -0.06, 0.07]]);
const JAG_LIP = supple([0.2, 0.02, 0.92, 0.09, 0.42, 0.0, 0.78, 0.07, 0.62, -0.12, 0.62, 0.06, 0.78, -0.08, 0.44, 0.06]);
const flat = (x, v, m, f, t) => { // a feather that stands free: m is its own height; T is how far along it
  const e = x - f.a, g = v - f.b, p = e * f.k + g * f.l, q = e * f.l - g * f.k, o = hypot(p - clamp(p, 0, f.L - 0.02), q) - f.w;
  if (max(o, abs(m) - t) * 0.8 > dist()) return 9;
  T = p / f.L; return smax(o + f.w * 0.9 * smooth(0.45 * f.L, f.L, p), abs(m + 0.3 * abs(q)) - t, 0.02) * 0.8;
};
const nightfang = (x, v, n, ax, h) => {
  // The jaw below: teeth round the chin; the pendant.
  if (v < -0.3 && n > 0.1) {
    const a = atan2((v + 0.3) / 0.52, ax / 0.7), i = round(a / 0.26 - 0.5) + 0.5, b = i * 0.26;
    if (b < -0.3) add(limb(ax, v, n, 0.72 * cos(b), -0.3 + 0.58 * sin(b), 0.44, 0.52 * cos(b), -0.3 + 0.36 * sin(b), 0.64, 0.085, 0.025), TOOTH);
    const r = hypot(x, v + 0.98); if (r < 0.5) { add(smax(r - 0.2, abs(n - 0.5) - 0.06, 0.03), TRIM); if (r < 0.15 && n > 0.5) carve(curl(x, v + 0.98, 0.14, 0.07) - 0.014, 0.01, MARK); }
  }
  if (v < -0.65) return;
  if (h < 0.6 && v > -0.1) {
    add(smax(h - 0.12, 0.02 + 0.1 * ax - v, 0.05), GEAR);
    // Dark patches round the eyes and on the head.
    tint(min(disc(ax - 0.46, v - 0.22, 0.27, 0.17), disc(ax - 0.62, v - 0.5, 0.12, 0.07), line(ax, v, 0.3, 0.46, 0.44, 0.52, 0.04)), GEAR, MARK);
    if (n > 0.3) {
      melt(limb(x, v, n, 0, 0.5, 0.64, 0, 0.26, 0.88, 0.17, 0.16), 0.12, HAIR);
      carve(egg(ax - 0.45, v - 0.22, n - 0.82, 0.16, 0.11, 0.12), 0.04, MARK);
      add(ball(ax - 0.44, v - 0.22, n - 0.66, 0.12), EYE);
      melt(limb(ax, v, n, 0.24, 0.28, 0.84, 0.62, 0.4, 0.64, 0.06, 0.05), 0.04, GEAR);
    }
    const w = v - 0.47 + 0.1 * ax; add(plate(abs(w) - 0.045 + 0.05 * ax, h, 0, 0.22), GEM);
    const b = v - 0.61 + 0.14 * x * x; add(smax(abs(b) - 0.075, h - 0.24 - 0.012 * sin(x * 50), 0.03), TRIM); tint(abs(abs(b) - 0.035) - 0.012, TRIM, MARK);
  }
  if (n > 0.3 && v > -0.4 && v < 0.5 && ax < 0.9) {
    // The snout, its nose, stripes and fangs.
    melt(egg(ax - 0.15, v - 0.1, n - 0.88, 0.2, 0.15, 0.2), 0.05, HORN);
    melt(wave(ax, v, n, JAG_LIP), 0.04, HORN);
    tint(max(abs(abs(v - 0.1 + 0.1 * (ax - 0.2)) - 0.035) - 0.016, abs(ax - 0.21) - 0.08), HORN, GEM);
    add(egg(x, v - 0.28, n - 1.05, 0.17, 0.085, 0.1), NOSE);
    add(limb(ax, v, n, 0.25, 0.0, 0.86, 0.27, -0.28, 0.9, 0.075, 0.012), TOOTH);
    add(limb(ax, v, n, 0.44, -0.04, 0.74, 0.46, -0.24, 0.78, 0.055, 0.012), TOOTH);
    add(limb(ax, v, n, 0.09, 0.0, 0.94, 0.09, -0.1, 0.96, 0.045, 0.015), TOOTH);
  }
  // Ears, crest, discs.
  if (v > 0.4) {
    const r = hypot(ax - 0.68, v - 0.63); add(smax(r - 0.21, abs(n - 0.42) - 0.09, 0.07), HORN); if (r < 0.3) { carve(egg(ax - 0.67, v - 0.62, n - 0.54, 0.12, 0.12, 0.08), 0.03, MARK); tint(max(abs(ax - 0.67) * 0.87 + (v - 0.61) * 0.5, 0.58 - v) - 0.03, MARK, GEM); }
    CREST.forEach((f, i) => { const d = flat(ax, v, n - 0.6 + 0.07 * i + 0.25 * (v - 0.72), f, 0.06); if (d < dist()) { add(d, SUIT); paint(0.68 - T, i < 2 ? TONGUE : EXTRA); } });
    add(limb(ax, v, n, 0.09, 0.66, 0.68, 0.11, 0.98, 0.6, 0.09, 0.02), SUIT);
  }
  if (ax > 0.55 && v < 0.75) {
    SIDE.forEach((f, i) => { const d = flat(ax, v, n - 0.3, f, 0.05); if (d < dist()) { add(d, i & 1 ? VISOR : EXTRA); paint(0.72 - T, i === 1 ? TONGUE : EXTRA); } });
    const r = hypot(ax - 0.84, v - 0.2); add(smax(r - 0.14, abs(n - 0.46) - 0.07, 0.03), TRIM); add(egg(ax - 0.84, v - 0.2, n - 0.54, 0.075, 0.075, 0.06), NOSE);
    const p = ax - 0.8 - 0.2 * (0.0 - v), d = smax(rect(p, v + 0.26, 0.13 - 0.12 * (v + 0.26), 0.26, 0.02), abs(n - 0.46 + 0.3 * p) - 0.05, 0.02) * 0.85;
    if (d < dist()) { add(d, VISOR); paint(abs(abs(p) - 0.05) - 0.014, TRIM); paint(-0.4 - v, HORN); paint(-0.44 - v, VISOR); }
  }
};

// Number Two: a red plunger sits askew on the head, its wooden handle with a whorl at the end. A brown and white dog with wide
// open eyes, a brown coiled pile beside the plunger, and something small and black at its foot.
const PLUNGER = frame(0.42, 0.61, 0.32, 0.3, 0.52, 0.8);
const PILE = frame(-0.42, 0.72, 0.38, -0.2, 0.5, 0.84);
const numbertwo = (x, v, n, ax, h) => {
  if (v < 0.2 && n > -0.3) {
    // White below: a line that runs from the cheeks up to the nose, with drips on the right and a spot on each cheek.
    tint(max(v + 0.12 + 0.12 * smooth(0.5, 0.2, ax) - (x > 0 ? 0.05 * sin(x * 22) : 0), min(0.12 - disc(ax - 0.36, v - 0.06, 0.2, 0.16), 9)), FUR, TOOTH);
    tint(min(disc(x + 0.56, v + 0.34, 0.06, 0.05), disc(x - 0.6, v + 0.4, 0.09, 0.08), line(x, v, 0.24, -0.1, 0.3, -0.24, 0.05)), TOOTH, FUR);
  }
  if (v < -0.5 && ax > 0.45) { const t = ax * 0.75 - v * 0.62; tint(abs(t - 0.86) - 0.06, SUIT, TOOTH); tint(abs(t - 0.95) - 0.025, SUIT, MARK); tint(abs(t - 1.12) - 0.05, SUIT, TOOTH); }
  tint(max(onCup(ax, v, n, 0.2), abs(n - 0.04) - 0.03), PAD, MARK);
  if (n > 0.4 && v > -0.2 && v < 0.35) { const p = ax - 0.36, q = v - 0.08; if (hypot(p, q) < 0.2) { tint(0.06 - hypot(p, q) > 0 ? -1 : 1, IRIS, MARK); if (material() !== LID) paint(hypot(p + 0.03 * (x < 0 ? -1 : 1), q - 0.045) - 0.03, EYE); } }
  if (v < 0) return;
  on(PILE, x, v, n);
  if (hypot(P, Q) < 0.9 && T > -0.5) { // one long roll that winds up to a tip
    const w = atan2(Q, P) / (2 * PI) + 0.5, r = hypot(P, Q);
    for (let i = 0; i < 4; i++) { const o = clamp(w + i, 0, 3.1), H = 0.2 * o - 0.12; add((hypot(r - 0.36 + 0.115 * o, T - H) - 0.15 + 0.022 * o) * 0.8, HAIR); }
  }
  if (x < -0.4) { add(egg(x + 0.78, v - 0.5, n - 0.42, 0.11, 0.09, 0.09), MARK); add(ball(x + 0.86, v - 0.44, n - 0.44, 0.06), MARK); }
  on(PLUNGER, x, v, n);
  const r = hypot(P, Q);
  if (r > 0.8 || T < -0.3) { add(max(r - 0.62, -0.1 - T), GEAR); return; }
  add(smax(r - 0.57, abs(T - 0.02) - 0.07, 0.05), GEAR);
  add(smax(r - 0.53, abs(T - 0.13) - 0.06, 0.05), GEAR);
  add(smax(egg(P, T - 0.12, Q, 0.51, 0.42, 0.51), 0.1 - T, 0.03), GEAR);
  melt(smax(r - 0.17, abs(T - 0.5) - 0.07, 0.03), 0.06, GEAR);
  const w = smax(r - 0.15 - 0.008 * sin(atan2(P, Q) * 5 + T * 6), abs(T - 0.64) - 0.18, 0.03); add(w, HORN);
  if (T > 0.75 && r < 0.16) carve(max(curl(P, Q, 0.125, 0.07) - 0.013, 0.79 - T), 0.015, TRIM);
};

// Noxious Coven: a witch's hat that is a mushroom. A wide dark purple brim with gills, higher on the right, and a pale crown full
// of holes that bends over to the left. Pale petals hang under it over the eyes, roots grow across the muzzle.
const COVEN = frame(0.02, 0.66, 0.42, -0.26, 0.86, 0.44);
const COVEN_TIP = supple([-0.02, 0.62, 0.48, 0.4, -0.06, 0.82, 0.58, 0.29, -0.1, 1.0, 0.66, 0.18, -0.2, 1.12, 0.72, 0.13, -0.36, 1.12, 0.78, 0.12, -0.46, 1.0, 0.82, 0.09, -0.44, 0.88, 0.84, 0.05]);
const COVEN_PETALS = feathers([[-0.72, 0.3, -0.92, -0.16, 0.15], [-0.52, 0.3, -0.62, -0.24, 0.15], [-0.34, 0.3, -0.32, -0.12, 0.14], [0.12, 0.34, 0.12, -0.02, 0.13], [0.28, 0.32, 0.36, -0.18, 0.15], [0.46, 0.32, 0.58, -0.28, 0.15], [0.62, 0.3, 0.8, -0.22, 0.15], [0.74, 0.32, 0.94, -0.04, 0.13]]);
const COVEN_ROOTS = [[-0.34, -0.5, 0.03, 0.02, -0.36, -0.24, 0.1, 0.024, -0.2, -0.06, 0.16, 0.024, 0.02, -0.12, 0.2, 0.018], [0.06, -0.5, 0.14, 0.018, 0.06, -0.3, 0.2, 0.024, 0.2, -0.16, 0.18, 0.024, 0.38, -0.2, 0.08, 0.016], [0.36, -0.5, 0.03, 0.016, 0.4, -0.36, 0.06, 0.022, 0.54, -0.3, 0.04, 0.014]].map((t) => laid(t, 4));
const COVEN_HOLES = [[0.1, 0.78, 0.07], [-0.12, 0.84, 0.05], [0.04, 0.95, 0.045], [0.24, 0.72, 0.045], [-0.2, 0.7, 0.05]];
const noxiouscoven = (x, v, n, ax, h) => {
  if (abs(ax - 0.94) < 0.13) { const r = hypot(v - 0.1, n - 0.04), a = atan2(v - 0.1, n - 0.04); if (r > 0.24 && r < 0.4) { carve(max(-0.2 - cos(a * 22), 0.25 - r) * 0.03, 0.01, MARK); } }
  if (n > 0.3 && v < 0.2) for (const r of COVEN_ROOTS) melt(wave(x, v, n, r), 0.02, HORN);
  if (v < -0.2) return;
  const s = skin(x, v, n, h);
  on(COVEN, x, v, n);
  const r = hypot(P / 1.16, Q / 0.8), a = atan2(Q, P), f = 0.03 * sin(a * 3 + 1) + 0.12 * r * r;
  if (n > 0.1 && s < 0.4 && T < 0.1) for (let i = 0; i < 8; i++) add(max(quill(x, v, s, COVEN_PETALS[i], i & 1 ? 0.27 : 0.2), (T + f + 0.03) * 0.8), HAIR);
  else add(max(s - 0.33, 0.05), HAIR);
  if (T < 0.5 && T > -0.5) {
    const d = smax((r - 1 - 0.03 * sin(a * 5)) * 0.8, abs(T + f) - 0.045 - 0.014 * sin(a * 40) * smooth(0.35, 0.6, r), 0.03) * 0.75;
    add(d, GEAR);
  }
  const c = wave(x, v, n, COVEN_TIP);
  if (c < 0.6) {
    add(c > 0.1 ? c : c + 0.01 * sin(v * 40 + 4 * sin(x * 9)), TRIM);
    if (c < 0.1) for (const [p, q, o] of COVEN_HOLES) { const e = hypot(x - p, v - q); if (e < 0.2) { melt(hypot(e - o - 0.01, c) - 0.018, 0.02, TRIM); carve(max(e - o, 0.5 - n), 0.02, MARK); } }
  }
  // Beads round the foot of the crown.
  if (n > 0.4 && P > -0.2) { const b = round(a / 0.26) * 0.26; add(ball(P - 0.5 * cos(b), T - 0.04, Q - 0.46 * sin(b), 0.065), GEM); }
};

// The Rainstalker: an orange rain hood whose wide brim is dark red inside, stitched on the right, with cat ears that have dark
// tips. Under it black shaggy hair, one red eye with a slit, and a huge grin of pointed teeth.
const RAIN_OUT = [-1.02, 0.12, -0.94, 0.5, -0.64, 0.86, 0, 1.02, 0.6, 0.84, 0.9, 0.46, 1.0, -0.06, 0.84, -0.06, 0.68, 0.2, 0.36, 0.37, 0, 0.42, -0.36, 0.4, -0.66, 0.28, -0.84, 0.1];
const RAIN_HAIR = [[-0.7, 0.5, 0.12, 0.1, -0.8, 0.2, 0.14, 0.11, -0.9, -0.1, 0.2, 0.02], [-0.5, 0.52, 0.12, 0.11, -0.6, 0.22, 0.12, 0.12, -0.7, -0.08, 0.12, 0.02], [-0.3, 0.54, 0.12, 0.11, -0.38, 0.26, 0.13, 0.12, -0.46, -0.04, 0.12, 0.02], [-0.1, 0.54, 0.12, 0.11, -0.16, 0.28, 0.14, 0.11, -0.24, 0.02, 0.14, 0.02],
  [0.1, 0.54, 0.12, 0.11, 0.1, 0.3, 0.12, 0.1, 0.04, 0.1, 0.14, 0.02], [0.3, 0.52, 0.12, 0.11, 0.36, 0.34, 0.12, 0.09, 0.3, 0.2, 0.12, 0.02], [0.5, 0.5, 0.1, 0.1, 0.62, 0.3, 0.12, 0.09, 0.6, 0.12, 0.12, 0.02], [0.7, 0.4, 0.1, 0.1, 0.84, 0.1, 0.14, 0.1, 0.94, -0.2, 0.2, 0.02], [0.72, 0.1, 0.06, 0.08, 0.76, -0.12, 0.1, 0.09, 0.86, -0.36, 0.12, 0.02], [-0.74, 0.1, 0.06, 0.08, -0.76, -0.12, 0.1, 0.09, -0.86, -0.36, 0.12, 0.02]].map((t) => laid(t, 2));
const RAIN_EAR = supple([0.6, 0.72, 0.1, 0.25, 0.76, 0.92, 0.08, 0.17, 0.92, 1.14, 0.06, 0.03]);
const GRIN = [0, -0.54, 0.24, -0.5, 0.46, -0.36, 0.7, -0.08, 0.64, -0.36, 0.46, -0.6, 0.24, -0.74, 0, -0.78];
const therainstalker = (x, v, n, ax, h) => {
  const s = skin(x, v, n, h);
  tint(onCup(ax, v, n, 0.25), PAD, MARK); tint(max(onCup(ax, v, n, 0.2), abs(n - 0.04) - 0.03), MARK, PAD);
  if (v < 0 && n > 0.1 && s < 0.3) {
    const g = poly(ax, v, GRIN);
    carve(max(g - 0.05, -0.05 - s), 0.03, MARK);
    add(plate(g, s, -0.12, 0.03, 0.03), TOOTH);
    if (g < 0.05) { // teeth that lock into each other: a zigzag between the lips
      const a = atan2(v + 0.1, ax) / 0.2, z = abs(a - 2 * round(a / 2)), m = clamp((hypot(ax / 0.72, (v + 0.02) / 0.77) - 0.68) / 0.32);
      tint(abs(m - z) * 0.2 - 0.022, TOOTH, MARK);
    }
  }
  if (n > 0.3 && x > 0 && v < 0.4 && v > -0.3) { const p = x - 0.42, q = v - 0.06; if (hypot(p, q) < 0.5) { add(egg(p, q, n - 0.5, 0.2, 0.18, 0.2), EYE); paint(max(disc(p, q, 0.035, 0.1), 0.5 - n), IRIS); add(hypot(hypot(p, q / 0.92) - 0.2, n - 0.6) - 0.045, LID); } }
  if (s < 0.35 && n > -0.3 && v > -0.5) comb(x, v, n, RAIN_HAIR, HAIR, 0.015, 0.02, 45);
  if (v > 0.45) { const d = wave(ax, v, n, RAIN_EAR), t = (ax - 0.6) * 0.62 + (v - 0.72) * 0.78; melt(d, 0.06, GEAR); if (d < 0.05) { tint(0.33 - t, GEAR, NOSE); tint(abs(t - 0.33) - 0.025, NOSE, TOOTH); } }
  if (h > 0.8 || v < -0.2) return;
  // The hood, folds in it, the seam; the brim that flares out from it.
  add(smax(h - 0.13 - 0.02 * sin(ax * 9 + v * 14), max(0.5 - 0.55 * smooth(0.55, 0.95, ax) - v, -0.42 - n), 0.05), GEAR);
  const o = poly(x, v, RAIN_OUT), e = smooth(0.5, 1.0, hypot(x / 0.96, v / 1.0)), H = 0.12 + 0.34 * e;
  add(smax(o, abs(h - H) - 0.04, 0.04) * 0.7, h > H - 0.012 ? TRIM : GEAR);
  if (x > 0.3 && v > 0.4) { add(plate(line(x, v, 0.62, 0.98, 0.94, 0.34, 0.015), h, 0, 0.2), MARK); for (let i = 0; i < 4; i++) add(plate(line(x, v, 0.6 + 0.08 * i, 0.86 - 0.15 * i, 0.76 + 0.08 * i, 0.94 - 0.15 * i, 0.02), h, 0, 0.2), MARK); }
};

// Sweet N' Evil: a pastel cat that has gone bad. A pink swirl round the left eye and a lilac one round the right, magenta eyes with
// hearts, green goo between the ears with five smooth pebbles like a flower, and a wide magenta grin full of fangs.
const SWEET_EYE = [0.09, 0.06, 0.1, 0.32, 0.26, 0.48, 0.52, 0.46, 0.72, 0.3, 0.86, 0.14, 1.08, 0.12, 0.95, 0.0, 1.06, -0.14, 0.88, -0.14, 0.86, -0.3, 0.7, -0.22, 0.42, -0.22, 0.2, -0.12];
const SWEET_GOO = [[-0.1, 0.5, 0.06, 0.07, -0.3, 0.62, 0.1, 0.1, -0.56, 0.62, 0.1, 0.1, -0.78, 0.44, 0.12, 0.09, -0.86, 0.2, 0.14, 0.03], [-0.1, 0.62, 0.06, 0.08, -0.34, 0.78, 0.12, 0.1, -0.6, 0.76, 0.1, 0.1, -0.84, 0.6, 0.14, 0.04], [0.1, 0.52, 0.06, 0.07, 0.34, 0.6, 0.1, 0.09, 0.58, 0.58, 0.1, 0.09, 0.8, 0.42, 0.12, 0.04],
  [0.06, 0.66, 0.06, 0.08, 0.32, 0.8, 0.12, 0.1, 0.56, 0.76, 0.1, 0.1, 0.8, 0.64, 0.12, 0.04], [-0.3, 0.9, 0.1, 0.1, 0.0, 0.84, 0.12, 0.11, 0.3, 0.92, 0.1, 0.1, 0.44, 0.98, 0.1, 0.03]].map((t) => laid(t, 2));
const SWEET_EAR = supple([0.3, 0.72, 0.22, 0.08, 0.6, 0.94, 0.2, 0.08, 0.98, 1.12, 0.16, 0.05, 1.0, 0.8, 0.18, 0.08, 0.94, 0.5, 0.2, 0.07], 1);
const SWEET_GRIN = [0, -0.46, 0.22, -0.5, 0.46, -0.36, 0.72, -0.1, 0.66, -0.4, 0.46, -0.66, 0.24, -0.78, 0, -0.8];
const SWEET_TAIL = [[0.6, 0.36, 0.06, 0.07, 0.82, 0.22, 0.14, 0.09, 1.0, 0.18, 0.2, 0.05, 1.12, 0.26, 0.24, 0.01], [0.62, 0.14, 0.06, 0.07, 0.86, 0.02, 0.14, 0.09, 1.02, -0.02, 0.2, 0.05, 1.15, 0.03, 0.24, 0.01], [0.5, -0.12, 0.05, 0.06, 0.7, -0.16, 0.12, 0.08, 0.88, -0.16, 0.18, 0.05, 1.0, -0.12, 0.22, 0.01]].map((t) => laid(t, 2));
const PEBBLES = [[-0.17, 0.66, 0.13, 0], [0.03, 0.76, 0.13, 0], [0.2, 0.63, 0.12, 1], [0.1, 0.48, 0.12, 0], [-0.1, 0.48, 0.13, 0]];
const heart = (p, q, r) => min(hypot(abs(p) - 0.45 * r, q - 0.25 * r) - 0.55 * r, max(abs(p) * 0.75 + abs(q + 0.1 * r) * 0.66 - 0.72 * r, q - 0.2 * r));
const sweetnevil = (x, v, n, ax, h) => {
  if (ax > 0.98) { const r = hypot(v - 0.1, n - 0.04), a = atan2(v - 0.1, n - 0.04); tint(r - 0.2 - 0.05 * cos(a * 14), PAD, TONGUE); tint(max(abs(n - 0.04) - 0.02, r - 0.18), TONGUE, MARK); }
  tint(inEar(ax, v, n, 0.08), BODY, VISOR);
  const s = skin(x, v, n, h);
  if (v < 0.1 && n > 0 && s < 0.25) {
    const c = cheek(x, v); if (ax > 0.36) tint(0.62 - sin(atan2(v + 0.2, ax) * 11 + 5 * c), FUR, MARK);
    const g = poly(ax, v, SWEET_GRIN);
    carve(max(g - 0.02, -0.04 - s), 0.03, TONGUE);
    add(plate(g, s, -0.14, 0.0, 0.02), TONGUE);
    if (g < 0.03) { // a row of teeth along the lower lip, a few from above, between them the red of the mouth
      const a = atan2(v + 0.1, ax) / 0.21, z = abs(a - 2 * round(a / 2)), m = (hypot(ax / 0.74, (v + 0.02) / 0.78) - 0.62) / 0.38;
      tint(max(1.02 - 0.62 * z - m, m - 0.94) * 0.2, TONGUE, TOOTH); tint(max(m - 0.52 + 0.56 * z, 0.3 - ax) * 0.2, TONGUE, TOOTH);
    }
    if (ax < 0.4) { add(limb(x, v, n, 0.03, -0.4, 0.8, 0.03, -0.64, 0.8, 0.075, 0.06), TONGUE); add(limb(ax, v, n, 0.15, -0.46, 0.8, 0.14, -0.66, 0.82, 0.05, 0.01), TOOTH); }
  } else add(max(s - 0.2, 0.05), TONGUE);
  if (v > 0.3) melt(wave(ax, v, n, SWEET_EAR, 0.03), 0.03, HAIR);
  if (h > 0.45) { add(h - 0.36, HAIR); return; }
  if (v < -0.4) return;
  if (n > 0.1 && v < 0.6) {
    const w = h < 0.3 ? poly(ax, v, SWEET_EYE) : 9, p = ax - 0.4, q = v - 0.08, r = hypot(p, q);
    if (w < 0.3) add(plate(w, h, -0.1, 0.11 + 0.03 * cos(r * 30 - atan2(q, p) * 2) * smooth(0.18, 0.3, r) + 0.06 * smooth(0.36, 0.24, r), 0.05) * 0.8, x < 0 ? GEAR : HORN);
    if (ax < 0.34 || v > 0.55) add(max(0.44 - ax, v - 0.46), GEAR); else for (const t of SWEET_TAIL) add(wave(ax, v, n - 0.06, t), x < 0 ? GEAR : HORN);
    if (r < 0.35 && n > 0.4) {
      const c = p * 0.95 + q * 0.3, e = q * 0.95 - p * 0.3;
      carve(egg(c, e, n - 0.84, 0.21, 0.125, 0.2), 0.03, IRIS);
      add(max(ball(p, q, n - 0.57, 0.18), disc(c, e, 0.19, 0.11)), EYE); paint(max(heart(p, q - 0.01, 0.075), 0.6 - n), TRIM);
    }
  }
  if (v > 0.1) {
    add(smax(h - 0.08, 0.52 - 0.3 * smooth(0.5, 0.8, ax) - v, 0.05), HAIR);
    for (const l of SWEET_GOO) melt(wave(x, v, n, l, 0.03), 0.03, HAIR);
    if (n > 0.3 && ax < 0.55) for (const [a, b, r, k] of PEBBLES) add(egg(x - a, v - b, n - 0.76, r * 1.1, r, 0.1), k ? VISOR : EXTRA);
  }
};

// Mudang's Call: the hat of a Korean shaman, red, its tall crown covered with pink and white daisies, two bunches of golden bells on
// the brim and strips of colored cloth on both sides. The brim hides the left eye. A string of amber beads instead of the collar.
const MUDANG = frame(-0.1, 0.5, 0.54, -0.16, 0.72, 0.66), MUDANG_BRIM = frame(-0.04, 0.5, 0.42, -0.24, 0.74, 0.66);
const FLAT = 2.3;
const CLOTH = [[[-0.56, 0.62, 0.36, 0.13, -0.84, 0.6, 0.34, 0.12, -1.1, 0.72, 0.36, 0.1], GEM], [[-0.6, 0.4, 0.36, 0.13, -0.88, 0.32, 0.36, 0.13, -1.1, 0.36, 0.38, 0.1], TRIM], [[0.6, 0.64, 0.36, 0.13, 0.86, 0.48, 0.36, 0.13, 1.1, 0.56, 0.38, 0.12], EXTRA],
  [[0.44, 0.4, 0.84, 0.15, 0.7, 0.32, 0.72, 0.16, 0.86, 0.08, 0.62, 0.15, 1.04, -0.06, 0.56, 0.12], GEAR], [[-0.56, 0.3, 0.68, 0.15, -0.74, 0.04, 0.6, 0.15, -0.9, -0.12, 0.54, 0.14, -1.08, -0.08, 0.5, 0.11], GEAR]].map(([t, m]) => [supple(t.map((c, i) => (i % 4 === 2 ? c * FLAT : c))), m]);
const BELLS = [[0.4, 0.62, 0.92], [0.8, 0.76, 0.62]], BELL = Array.from({ length: 16 }, (_, i) => { const c = 1 - (i + 0.5) / 8, r = sqrt(1 - c * c), a = i * 2.4; return [r * cos(a) * 0.15, r * sin(a) * 0.15, c * 0.15]; });
const mudangscall = (x, v, n, ax, h) => {
  if (ax > 0.98) { const p = v - 0.1, q = n - 0.04, r = hypot(p, q); tint(r - 0.17 - 0.05 * cos(atan2(q, p) * 5), PAD, MARK); tint(r - 0.06, MARK, TOOTH); }
  if (v < -0.4 && ax > 0.45) { const t = ax * 0.75 - v * 0.62; tint(abs(t - 0.84) - 0.05, SUIT, EXTRA); tint(abs(t - 0.95) - 0.04, SUIT, MARK); tint(abs(t - 1.13) - 0.045, SUIT, GEM); }
  // Amber beads.
  if (v < 0.1 && n > 0) { const a = clamp(round(atan2((v + 0.2) / 0.68, x / 0.8) / 0.27), -11, -1) * 0.27; add(ball(x - 0.8 * cos(a), v + 0.2 - 0.68 * sin(a), n - 0.42, 0.115), VISOR); }
  // The dark hair at the right temple and the brow.
  if (x > 0 && n > 0.2 && v < 0.5 && v > -0.3) { add(plate(line(x, v, 0.16, 0.2, 0.58, 0.28, 0.04), h, 0, 0.09), NOSE); add(plate(poly(x, v, [0.62, 0.3, 0.7, -0.1, 0.9, -0.2, 0.9, 0.3]), h, 0, 0.09), HAIR); }
  if (v < -0.4) return;
  for (const [t, m] of CLOTH) add(wave(x, v, n * FLAT, t) * 0.5, m);
  on(MUDANG_BRIM, x, v, n);
  { const r = hypot(P / 0.92, Q / 0.66); add(smax(h - 0.05, 0.42 - v, 0.04), GEAR); add(smax((r - 1) * 0.6, abs(T - 0.06 * cos(2 * atan2(Q, P))) - 0.045, 0.03) * 0.85, GEAR); }
  on(MUDANG, x, v, n);
  const r = hypot(P, Q), side = r - 0.35;
  const far = max(r - 0.42, T - 0.74, -0.34 - T);
  if (far > 0.1) add(far, MARK);
  else {
    add(smax(side, abs(T - 0.32) - 0.34, 0.03), MARK);
    add(smax(r - 0.36 - 0.025 * sin(atan2(P, Q) * 14), abs(T - 0.645) - 0.025, 0.02) * 0.8, HORN);
    if (T > 0.5) add(smax(r - 0.29, abs(T - 0.63) - 0.07, 0.03), GEAR);
    if (side < 0.12 && side > -0.08 && T < 0.62) {
      const w = atan2(P, Q), j = round((T - 0.12) / 0.22), o = (j & 1) * 0.393, i = round((w - o) / 0.785), p = (w - o - i * 0.785) * 0.35, q = T - 0.12 - 0.22 * j, e = hypot(p, q);
      const p2 = abs(p) - 0.137, d = max(e - 0.078 - 0.012 * cos(atan2(q, p) * 6), abs(side - 0.02) - 0.03);
      paint(max(hypot(p2, q) - 0.028, side - 0.03), HORN);
      add(d * 0.8, TOOTH); add(egg(p, q, side - 0.045, 0.038, 0.038, 0.03), TRIM);
    }
  }
  if (x < 0) add(0.15 - x, COLLAR); else for (const [a, b, c] of BELLS) { const p = x - a, q = v - b, m = n - c; if (hypot(p, q, m) > 0.32) { add(hypot(p, q, m) - 0.23, COLLAR); continue; } add(ball(p, q, m, 0.13), COLLAR); for (const [d, e, f] of BELL) add(ball(p - d, q - e, m - f, 0.07), COLLAR); }
};

// Azure Sentinel: the bronze mask of a machine. Three rings, two with turquoise glass over the eyes and an empty one on the
// forehead, a crown of angular spikes, and ribbed wings at the temples. The dog under it is of blue water, with gold in it.
const SPIKES = [[0.03, 0.6, 0.03, 1.0, 0.16, 1.24, 0.33, 0.9, 0.27, 0.6], [0.32, 0.5, 0.37, 0.9, 0.44, 1.02, 0.68, 0.88, 0.64, 0.54, 0.52, 0.58, 0.55, 0.78, 0.47, 0.82, 0.44, 0.46]];
const WATER = [[0.74, -0.28, 0.3, 0.14, 0.92, -0.3, 0.32, 0.09, 1.02, -0.22, 0.34, 0.05, 1.08, -0.12, 0.34, 0.012], [0.74, -0.5, 0.26, 0.16, 0.96, -0.54, 0.28, 0.1, 1.08, -0.46, 0.3, 0.05, 1.14, -0.36, 0.3, 0.012]].map((t) => supple(t));
const azuresentinel = (x, v, n, ax, h) => {
  const s = skin(x, v, n, h);
  if (v < -0.4 && n > 0.2) { const a = atan2(v + 0.2, x); tint(max(0.25 - sin(a * 9 + 3 * sin(cheek(x, v) * 9)) * sin(cheek(x, v) * 9 - 1), cheek(x, v) - 0.92, ax - 0.5), FUR, TRIM); }
  // Curls of water at the shoulders.
  if (ax > 0.6 && v < 0) for (const w of WATER) melt(wave(ax, v, n, w), 0.04, HAIR);
  if (h > 0.6 || v < -0.4) return;
  // Wings, spikes, the plate that holds the rings, and the rings.
  const r = hypot(ax - 0.42, v - 0.1), a = atan2(v - 0.1, ax - 0.42);
  if (ax > 0.4 && v > -0.1) {
    const i = clamp(round(a / 0.3), 0, 4), b = a - 0.3 * i, p = r * cos(b), q = r * sin(b), L = [0.64, 0.72, 0.76, 0.72, 0.6][i], m = n - 0.52 + 0.5 * (p - 0.3);
    if (abs(b) < 1.2) add(smax(max(abs(q) - 0.15 * p - 0.005, p - L - 0.35 * q), abs(m + 0.5 * abs(q)) - 0.09, 0.02) * 0.8, GEAR);
  }
  if (v > 0.4) SPIKES.forEach((p, i) => { const d = poly(ax, v, p); if (d < 0.4) add(smax(d, abs(n - 0.6 + 0.3 * (v - 0.6) + 0.1 * i) - 0.09 - 0.8 * min(max(-d, 0), 0.09), 0.02) * 0.75, i ? GEAR : x < 0 && ax < 0.16 ? TRIM : GEAR); });
  if (n < 0) return;
  add(plate(poly(ax, v, [0, 0.12, 0.2, 0.1, 0.5, -0.12, 0.72, 0.1, 0.6, 0.4, 0.3, 0.5, 0.2, 0.7, 0, 0.7]), h, -0.1, 0.12), GEAR);
  carve(max(abs(line(ax, v, 0.1, 0.14, 0.14, 0.34, 0)) - 0.016, 0.08 - h), 0.02, MARK);
  add(smax(abs(r - 0.2) - 0.07 - 0.02 * smooth(0.2, 0.6, sin(a * 9)), max(0.4 - n, n - 0.85), 0.03) * 0.85, GEAR);
  carve(max(abs(r - 0.215) - 0.01, 0.81 - n), 0.02, MARK);
  add(egg(ax - 0.42, v - 0.1, n - 0.75, 0.165, 0.165, 0.07), GEM);
  const c = hypot(x, v - 0.52);
  add(smax(abs(c - 0.17) - 0.065, abs(n - 0.7) - 0.16, 0.03), GEAR); add(smax(abs(c - 0.12) - 0.03, abs(n - 0.68) - 0.13, 0.02), TRIM);
  paint(max(c - 0.1, 0.4 - n), MARK);
};

export const COSTUMES = {
  valorwings: costume('Valorwings', dog(valorwings, { eyes: false, wrinkles: false })),
  jiangshi: costume('Jiangshi', dog(jiangshi, { wrinkles: false, eyes: { one: -1, r: 0.17, open: 0.3, slant: 0.3, pupil: 0.06, lid: 0.05 } })),
  snowbeast: costume('Snowbeast', dog(snowbeast, { wrinkles: false, eyes: { r: 0.18, at: 0.37, up: 0.02, deep: 0.54, open: 0.45, slant: 0.3, pupil: 0, lid: 0.05 } })),
  firstcontact: costume('First Contact', dog(firstcontact, { eyes: { r: 0.27, at: 0.42, up: 0.1, deep: 0.44, open: 0.45, slant: 0.15, pupil: 0.1, look: [-0.02, 0.0], lid: 0.06 } })),
  luchalibre: costume('Lucha Libre', dog(luchalibre, { wrinkles: false, eyes: { r: 0.18, at: 0.39, up: 0.06, open: 0.45, slant: 0.2, pupil: 0.1, lid: 0.045 } })),
  nightfang: costume('Nightfang', dog(nightfang, { eyes: false, wrinkles: false })),
  numbertwo: costume('Number Two', dog(numbertwo, { wrinkles: false, eyes: { r: 0.2, open: 0.75, slant: 0.1, pupil: 0.12, lid: 0.05 } })),
  noxiouscoven: costume('Noxious Coven', dog(noxiouscoven, { eyes: false, wrinkles: false })),
  therainstalker: costume('The Rainstalker', dog(therainstalker, { eyes: false, wrinkles: false, smile: false })),
  sweetnevil: costume("Sweet N' Evil", dog(sweetnevil, { eyes: false, wrinkles: false, smile: false })),
  mudangscall: costume("Mudang's Call", dog(mudangscall, { wrinkles: false, collar: false, eyes: { one: 1, r: 0.21, at: 0.39, up: 0.0, open: 0.6, slant: 0.1, pupil: 0.1, lid: 0.05 } })),
  azuresentinel: costume('Azure Sentinel', dog(azuresentinel, { eyes: false, wrinkles: false })),
};
