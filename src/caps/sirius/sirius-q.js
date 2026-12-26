// Costumes of Artkey's Sirius, group q: see sirius.js for the dog under them.

import {
  costume, dog, eyes, plate, hoop, BODY, FUR, MUZZLE, NOSE, PAD, SUIT, COLLAR, EYE, IRIS, LID, VISOR, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, clamp, smax, smooth, ball, disc, poly, line, egg, limb, tube } from '../../render/sdf.js';
import { supple } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** What sits on the outer side of the ear cups: a disc, or with r0 a ring, drawn on them. */
const onCup = (v, n, ax, r1, r0 = 0) => { const r = hypot(v - 0.1, n - 0.04); return max(r - r1, r0 - r, 1.0 - ax); };

/** A smooth tube through points [x, v, n, radius, ...], ready for `strand`: its pieces, the box that holds them, its tip. */
const bend = (pts, k = 2) => {
  let long = 0; const t = supple(pts, k), s = [], lo = [9, 9, 9], hi = [-9, -9, -9];
  for (let i = 0; i < t.length; i += 4) {
    for (let j = 0; j < 3; j++) { lo[j] = min(lo[j], t[i + j] - t[i + 3]); hi[j] = max(hi[j], t[i + j] + t[i + 3]); }
    if (i + 4 < t.length) { const dx = t[i + 4] - t[i], dy = t[i + 5] - t[i + 1], dz = t[i + 6] - t[i + 2]; s.push(t[i], t[i + 1], t[i + 2], t[i + 3], dx, dy, dz, t[i + 7] - t[i + 3], 1 / (dx * dx + dy * dy + dz * dz), 1 / (sqrt(dx * dx + dy * dy) + 1e-6), long, sqrt(dx * dx + dy * dy + dz * dz)); long += s.at(-1); }
  }
  return { s: Float64Array.from(s), mid: lo.map((a, j) => (a + hi[j]) / 2), half: lo.map((a, j) => (hi[j] - a) / 2), tip: t.slice(-4) };
};

/** The height n of the bare face at (x, v), forehead or jowls, and a smooth tube of points [x, v, radius, height above it] laid on it. */
const top = (x, v) => max(0.02 + 0.68 * sqrt(max(0.05, 1 - (x / 0.84) ** 2 - ((v - 0.14) / 0.76) ** 2)), 0.13 + 0.58 * sqrt(max(0, 1 - (x / 0.85) ** 2 - ((v + 0.37) / 0.6) ** 2)));
const laid = (pts, up = 0.04, k = 2) => bend(pts.flatMap(([x, v, r, u = up]) => [x, v, top(x, v) + u, r]), k);
const locks = (list, up, k) => list.map(([part, ...pts]) => [part, laid(pts, up, k)]);

/** A lock of hair or a flame: the tube t, with grooves g deep that run along it, k for how many. Leaves how far along in `along`. */
let along = 0;
const strand = (x, v, n, { s, mid, half }, g = 0.018, k = 7) => {
  const far = dist() + 0.12;
  if (abs(x - mid[0]) - half[0] > far || abs(v - mid[1]) - half[1] > far || abs(n - mid[2]) - half[2] > far) return 9;
  let d = 9, side = 0;
  for (let i = 0; i < s.length; i += 12) {
    const px = x - s[i], py = v - s[i + 1], pz = n - s[i + 2], dx = s[i + 4], dy = s[i + 5], dz = s[i + 6];
    const f = clamp((px * dx + py * dy + pz * dz) * s[i + 8]), r = s[i + 3] + s[i + 7] * f, a = px - dx * f, b = py - dy * f, c = pz - dz * f, e = sqrt(a * a + b * b + c * c) - r;
    if (e < d) { d = e; along = s[i + 10] + f * s[i + 11]; side = (px * dy - py * dx) * s[i + 9] / (r + 0.02); }
  }
  return d > 0.12 || !g ? d : d - g * cos(side * k);
};
const comb = (x, v, n, list, g, k) => { for (const [part, t] of list) add(strand(x, v, n, t, g, k), part); };

/** Is something r big, so far off in x, v and n, worth working out? Not if what is there already is nearer. */
const near = (a, b, c, r, d = dist()) => { const f = r + d; return abs(a) < f && abs(b) < f && abs(c) < f; };

/** A thorn: a cone from a to b. */
const thorn = (x, v, n, [a, b, c, d, e, f, r]) => limb(x, v, n, a, b, c, d, e, f, r, 0.012);

/** Petals of lotus: each [x, v, n, turned by], and one of them, pointed, l long, w wide, rising to its tip by `rise`. */
const petals = (list) => list.map(([a, b, c, t]) => [a, b, c, cos(t), sin(t)]);
const petal = (x, v, n, list, l, w, rise) => {
  for (const [a, b, c, s, t] of list) {
    if (!near(x - a, v - b, n - c, l * 1.1)) continue;
    const p = (x - a) * s + (v - b) * t, q = (v - b) * s - (x - a) * t;
    add((egg(p, q, n - c - rise * p + 0.8 * q * q, l, w * (1 - 0.45 * smooth(0.3, 1, p / l)), 0.06) - 0.01 * cos(q * 34)) * 0.75, MARK);
  }
};

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Sparkle Beast: a unicorn. A mane in pink, peach, violet and blue sweeps from the horn over one eye and curls up at the
// cheek; the other eye is huge and blue under a thick black lash. A white ear and white feathers beside it.
const SPARK_HAIR = locks([
  [EXTRA, [-0.62, 0.76, 0.1], [-0.82, 0.56, 0.13], [-0.92, 0.32, 0.12], [-0.94, 0.04, 0.1], [-0.86, -0.18, 0.04]],
  [TOOTH, [0.0, 0.96, 0.14], [-0.48, 0.84, 0.16], [-0.76, 0.52, 0.14], [-0.84, 0.16, 0.1], [-0.92, 0.02, 0.05]],
  [HAIR, [-0.04, 0.88, 0.12], [-0.38, 0.7, 0.15], [-0.56, 0.42, 0.14], [-0.72, 0.16, 0.11], [-0.9, 0.08, 0.06]],
  [TRIM, [0, 0.78, 0.1], [-0.23, 0.58, 0.13], [-0.38, 0.32, 0.13], [-0.56, 0.1, 0.12], [-0.8, 0.02, 0.08]],
  [TOOTH, [0.06, 0.96, 0.14], [0.42, 0.88, 0.14], [0.7, 0.7, 0.1], [0.84, 0.54, 0.04]],
  [EXTRA, [0.3, 0.74, 0.1], [0.54, 0.64, 0.12], [0.72, 0.5, 0.09], [0.8, 0.36, 0.03]],
  [HAIR, [0.1, 0.8, 0.13, 0.08], [0.3, 0.76, 0.13, 0.08], [0.5, 0.62, 0.1, 0.08], [0.64, 0.5, 0.03, 0.08]],
  [TOOTH, [0.1, 0.62, 0.1], [0.32, 0.57, 0.1], [0.54, 0.44, 0.07], [0.66, 0.34, 0.03]],
  [GEM, [0.12, 0.62, 0.1, 0.06], [-0.08, 0.44, 0.13, 0.08], [-0.17, 0.2, 0.14, 0.12], [-0.38, -0.02, 0.14, 0.14], [-0.68, -0.14, 0.13, 0.14], [-0.94, -0.02, 0.1, 0.16], [-1.0, 0.16, 0.06, 0.18], [-0.9, 0.22, 0.03, 0.2]],
]);
const SPARK_TUFT = [[0.5, -0.27, 0.58, -0.52, 0.08], [0.62, -0.22, 0.8, -0.46, 0.09], [0.7, -0.1, 0.98, -0.28, 0.09], [0.74, 0.02, 1.04, -0.08, 0.085], [0.74, 0.12, 1.04, 0.12, 0.07]];
const sparklebeast = (x, v, n, ax, h) => {
  paint(max(sqrt(abs(n - 0.04)) + sqrt(abs(v - 0.1)) - 0.56, 1.0 - ax), GEAR);
  if (v < -0.4 && n > 0.2) tint(0.72 - hypot(x / 0.85, (v + 0.37) / 0.6) + 0.12 * sin(x * 13) + 0.05 * sin(x * 31), FUR, EXTRA);
  if (x > 0 && n > 0.3 && v > -0.35 && v < 0.5) {
    const p = x - 0.43, q = v - 0.04;
    if (hypot(p, q) < 0.3) { paint(max(abs(hypot(p, q) - 0.19) - 0.012, 0.5 - n), MARK); paint(max(hypot(p, q) - 0.115, 0.5 - n), MARK); paint(max(hypot(p + 0.08, q - 0.09) - 0.06, 0.5 - n), TOOTH); paint(max(hypot(p - 0.08, q + 0.08) - 0.034, 0.5 - n), TOOTH); }
    add(tube(x, v, n, [0.14, 0.2, 0.78, 0.055, 0.24, 0.35, 0.78, 0.085, 0.44, 0.4, 0.73, 0.085, 0.64, 0.32, 0.62, 0.06, 0.82, 0.2, 0.52, 0.015]), VISOR);
    add(limb(x, v, n, 0.62, 0.34, 0.62, 0.84, 0.32, 0.52, 0.045, 0.012), VISOR);
    for (const [a, b, c, d, r] of SPARK_TUFT) { const e = limb(x, v, n, a, b, top(a, b) + 0.05, c, d, top(c, d) + 0.16, r, 0.03); if (e < dist()) { add(e, TOOTH); paint(v + 0.3 * x + 0.06, GEM); } }
  }
  if (x > 0.4 && v > 0.1 && v < 0.9) {
    const p = (x - 0.84) * 0.85 + (v - 0.5) * 0.5, q = (v - 0.5) * 0.85 - (x - 0.84) * 0.5, w = 0.18 * (1 - 0.6 * smooth(-0.02, 0.32, p));
    add(egg(p, q, n - 0.38, 0.33, w, 0.12), TOOTH);
    carve(egg(p + 0.02, q, n - 0.52, 0.25, w * 0.66, 0.14), 0.03, TONGUE);
  }
  if (v < -0.3 || h > 0.9) return;
  if (h < 0.3) add(smax(h - 0.08, 0.5 - v, 0.05), HAIR);
  comb(x, v, n, SPARK_HAIR);
  const t = clamp(((v - 0.5) * 0.7 + (n - 0.6) * 0.36) / 0.62);
  add((limb(x, v, n, 0.02, 0.45, 0.66, -0.02, 1.22, 0.98, 0.2, 0.03) - 0.026 * (1 - 0.6 * t) * sin(t * 42 + x * 12)) * 0.75, HORN);
};

// Netherblaze: a mask of blue flames round both eyes, only white slits in them, that lick up to the ears. A long blue star
// hangs from a black crown with thorns down to the nose of a black dog.
const NETHER_FIRE = locks([
  [HAIR, [0.12, 0.08, 0.07], [0.26, 0.28, 0.1], [0.52, 0.34, 0.12], [0.78, 0.48, 0.12], [0.94, 0.72, 0.09], [0.86, 0.94, 0.06], [0.95, 1.14, 0.015]],
  [EXTRA, [0.3, 0.36, 0.08], [0.42, 0.52, 0.11], [0.64, 0.62, 0.11], [0.72, 0.82, 0.08], [0.62, 0.98, 0.05], [0.7, 1.12, 0.015]],
  [HAIR, [0.14, 0, 0.06], [0.28, -0.13, 0.09], [0.52, -0.15, 0.11], [0.74, -0.02, 0.11], [0.88, 0.2, 0.09], [1.0, 0.36, 0.06], [1.04, 0.52, 0.015]],
  [EXTRA, [0.26, -0.1, 0.07], [0.4, -0.26, 0.08], [0.5, -0.38, 0.05], [0.46, -0.52, 0.012]],
  [EXTRA, [0.56, -0.12, 0.08], [0.72, -0.24, 0.07], [0.88, -0.22, 0.04], [0.98, -0.3, 0.012]],
  [EXTRA, [0.56, 0.26, 0.08], [0.74, 0.24, 0.09], [0.9, 0.04, 0.06], [1.02, 0.06, 0.012]],
  [HAIR, [0.22, 0.42, 0.07], [0.26, 0.58, 0.07], [0.42, 0.72, 0.06], [0.4, 0.88, 0.012]],
], 0.13);
const netherblaze = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.25), TRIM); paint(max(onCup(v, n, ax, 0.25), abs(n - 0.04 - 0.4 * (v - 0.1)) - 0.045), PAD);
  if (v < -0.3 && n > 0.3) tint(abs(v + 0.6 - 0.3 * x * x + 0.03 * sin(x * 7 + 1)) - 0.06 - 0.03 * sin(x * 13) - 0.03 * sin(x * 29 + 1), FUR, MARK);
  if (v < -0.45 || h > 0.8) return;
  if (v > 0.2) {
    add(smax(h - 0.07, 0.3 - v, 0.04), GEAR);
    add(smax(abs(h - 0.1) - 0.06, abs(v - 0.78 + 0.1 * ax) - 0.05, 0.03) * 0.9, GEAR);
    for (const s of [[-0.36, 0.72, 0.4, -0.4, 1.1, 0.5, 0.11], [0.34, 0.74, 0.4, 0.36, 1.12, 0.5, 0.11]]) add(thorn(x, v, n, s), GEAR);
  }
  // Flames, the slits between them, and the star.
  if (n > -0.3) {
    add(plate(disc(ax - 0.42, v - 0.08, 0.4, 0.26), h, -0.05, 0.1, 0.06), EXTRA);
    comb(x < 0 ? ax : ax + 0.03 * sin(v * 9), v, n, NETHER_FIRE, 0.02, 6);
    const q = v - 0.09 - 0.25 * (ax - 0.38);
    carve(egg(ax - 0.38, q, n - 0.88, 0.17, 0.085, 0.16), 0.04, EXTRA);
    add(egg(ax - 0.38, q, n - 0.7, 0.13, 0.05, 0.06), EYE);
  }
  const s = n - top(0, min(v, 0.72)) - 0.1;
  if (abs(s) < 0.4) add(min(limb(x, v, s, 0, 0.66, 0.02, 0, 1.08, 0.12, 0.1, 0.01), limb(x, v, s, 0, 0.66, 0.02, 0, -0.06, 0.1, 0.1, 0.02), limb(ax, v, s, 0, 0.66, 0.02, 0.5, 0.7, 0, 0.1, 0.01)) * 0.8, GEM);
};

// Lotus Prince: black hair with a combed fringe, a bun with lotus petals and a long red tassel on either side, a flame that
// rises from the forehead, a golden ring over one temple. Black slanted brows over red eyes, petals round the collar.
const LOTUS_FLAME = locks([
  [EXTRA, [-0.16, 0.34, 0.06, 0.1], [-0.02, 0.5, 0.11, 0.14], [0.14, 0.68, 0.14, 0.2], [0.3, 0.88, 0.13, 0.3], [0.5, 1.02, 0.07, 0.36], [0.62, 1.16, 0.012, 0.4]],
  [GEM, [0.0, 0.58, 0.09, 0.16], [0.02, 0.8, 0.13, 0.26], [0.1, 1.0, 0.12, 0.34], [0.26, 1.12, 0.07, 0.4], [0.42, 1.22, 0.012, 0.42]],
  [EXTRA, [-0.08, 0.66, 0.08, 0.14], [-0.14, 0.86, 0.11, 0.24], [-0.1, 1.04, 0.08, 0.32], [0.04, 1.2, 0.012, 0.36]],
  [GEM, [0.16, 0.6, 0.08, 0.18], [0.32, 0.7, 0.09, 0.22], [0.46, 0.8, 0.05, 0.26], [0.56, 0.92, 0.012, 0.3]],
]);
const LOTUS_PETAL = petals([[0.26, -0.84, 0.48, -1.75], [0.64, -0.72, 0.44, -0.95], [0.88, -0.42, 0.34, -0.35]]), LOTUS_KNOT = petals([[0.6, 0.7, 0.42, 2.4], [0.72, 0.6, 0.48, -1.9], [0.56, 0.9, 0.36, 1.9]]);
const LOTUS_RIBBON = bend([0.98, -0.5, 0.2, 0.05, 1.04, -0.72, 0.28, 0.06, 0.9, -0.92, 0.34, 0.06, 0.66, -0.98, 0.36, 0.05]), LOTUS_BROW = bend([0.13, 0.12, 0.76, 0.045, 0.3, 0.26, 0.75, 0.07, 0.58, 0.33, 0.6, 0.02]);
const lotusprince = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.23), MARK); paint(onCup(v, n, ax, 0.24, 0.2), HORN);
  if (v < 0) {
    if (v < -0.1) petal(ax, v, n, LOTUS_PETAL, 0.26, 0.22, 0.3);
    if (x > 0.3) add(strand(x, v, n, LOTUS_RIBBON, 0, 1), TRIM);
  }
  if (v < -0.55) return;
  if (h < 0.4 && v > 0.1) {
    const edge = 0.3 + 0.32 * smooth(0.2, 0.02, abs(x + 0.02)) - 0.32 * smooth(0.6, 0.8, ax), a = atan2(x, 1.05 - v);
    add(smax(h - 0.1 + 0.018 * sin(a * 34), (edge - v) * 0.7, 0.05) * 0.85, HAIR);
  }
  if (n > 0.2 && v < 0.5) { add(strand(ax, v, n, LOTUS_BROW, 0, 1), HAIR); paint(max(hypot(ax - 0.38, v - 0.04) - 0.04, 0.5 - n), HAIR); }
  // Buns, their petals, the tassels.
  if (ax > 0.4) {
    const p = ax - 0.84, q = v - 0.86, b = ball(p, q, n - 0.24, 0.29);
    add(b > 0.1 ? b : b + 0.014 * sin(atan2(q - 0.1, p - 0.05) * 14), HAIR);
    if (v > 0.3) petal(ax, v, n, LOTUS_KNOT, 0.17, 0.12, 0);
    const s = clamp((0.6 - v) / 0.9), w = ax - 0.78 - 0.06 * s;
    add(smax(hypot(w, (n - 0.4 + 0.06 * s) * 1.1) - 0.05 - 0.15 * s - 0.012 * sin(w * 56), max(v - 0.62, -0.36 - v + 0.1 * abs(w)), 0.05) * 0.8, TRIM);
    add(ball(w, v - 0.56, n - 0.42, 0.09), HORN);
  }
  comb(x, v, n, LOTUS_FLAME, 0.02, 6);
  if (x < 0.1 && v < 0.75) { const d = hoop(x + 0.52, (v - 0.56) * 1.05, n - 0.35 * (x + 0.52), 0.34, 0.05, 0.7); add(max(d, v - 0.62) + 0.008 * sin(atan2(v - 0.56, x + 0.52) * 40), HORN); }
};

// Dusk Operative: a black mop, parted in the middle, whose long locks hang over one eye to the cheek. The other, brown and
// wide open, stares from a pale face. All else is black.
const DUSK_HAIR = locks([
  [HAIR, [0.0, 0.94, 0.13], [-0.4, 0.86, 0.16], [-0.74, 0.62, 0.15], [-0.88, 0.3, 0.13], [-0.88, 0.02, 0.1], [-1.02, -0.18, 0.02]],
  [HAIR, [0.0, 0.9, 0.13], [-0.32, 0.72, 0.16], [-0.58, 0.46, 0.16], [-0.68, 0.16, 0.14], [-0.76, -0.12, 0.09], [-0.92, -0.32, 0.02]],
  [HAIR, [0.02, 0.9, 0.12, 0.12], [-0.24, 0.72, 0.16, 0.14], [-0.4, 0.44, 0.17, 0.14], [-0.44, 0.14, 0.15, 0.14], [-0.56, -0.14, 0.1, 0.12], [-0.78, -0.3, 0.02, 0.1]],
  [HAIR, [0.04, 0.9, 0.1, 0.12], [-0.08, 0.68, 0.12, 0.17], [-0.14, 0.42, 0.11, 0.18], [-0.24, 0.16, 0.09, 0.18], [-0.26, -0.06, 0.05, 0.16], [-0.36, -0.2, 0.012, 0.14]],
  [HAIR, [0.06, 0.9, 0.09], [0.16, 0.7, 0.09, 0.08], [0.1, 0.5, 0.07, 0.1], [0.16, 0.32, 0.012, 0.1]],
  [HAIR, [0.08, 0.92, 0.11], [0.32, 0.76, 0.12], [0.42, 0.54, 0.09, 0.08], [0.36, 0.36, 0.015, 0.1]],
  [HAIR, [0.06, 0.95, 0.13], [0.44, 0.84, 0.15], [0.66, 0.6, 0.13], [0.7, 0.34, 0.09], [0.6, 0.14, 0.015, 0.1]],
  [HAIR, [0.1, 0.98, 0.12], [0.56, 0.9, 0.14], [0.82, 0.6, 0.13], [0.86, 0.26, 0.1], [0.96, 0.02, 0.02]],
  [HAIR, [0.06, 0.94, 0.07, 0.1], [-0.06, 1.12, 0.07, 0.2], [-0.26, 1.18, 0.05, 0.24], [-0.4, 1.08, 0.012, 0.24]],
  [HAIR, [0.06, 0.94, 0.06, 0.1], [0.16, 1.1, 0.05, 0.16], [0.22, 1.2, 0.012, 0.18]],
], 0.07);
const duskoperative = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.24, 0.0), GEAR); paint(max(onCup(v, n, ax, 0.24), abs(n - 0.04 + 0.5 * (v - 0.1)) - 0.03), HAIR);
  if (x > 0 && n > 0.4 && v < 0.5) {
    paint(max(hypot(x - 0.37, v - 0.09) - 0.05, 0.5 - n), MARK); paint(max(hypot(x - 0.34, v - 0.13) - 0.026, 0.5 - n), TOOTH);
    for (let i = 0; i < 2; i++) carve(max(abs(hypot(x - 0.38, (v - 0.06) * 1.1) - 0.27 - 0.07 * i) - 0.012, 0.1 - v, -dist() - 0.03), 0.03);
  }
  if (h > 0.8 || v < -0.5) return;
  if (v > 0.1 && h < 0.3) add(smax(h - 0.08, 0.56 - 0.5 * smooth(0.55, 0.8, x) - 0.62 * smooth(-0.02, -0.28, x) - v, 0.05), HAIR);
  comb(x, v, n, DUSK_HAIR, 0.022, 5);
};

// Spiritcaller: a bull's skull, large and white, hangs over the right temple down to the cheek, a red cross painted on it and
// one thick horn that curves up on its left. Behind it a fan of broad feathers. A twisted rope runs over the skull and in a
// bow over the red, white and blue cloth that hides the left eye. A golden earring with a red stone on either side.
const SPIRIT_FAN = [[-0.52, 0.2, -1.17, 0.36, 0.2, 1], [-0.44, 0.36, -1.02, 0.86, 0.21, 1], [-0.3, 0.46, -0.66, 1.18, 0.2, 1], [-0.04, 0.5, -0.04, 1.24, 0.23, 0], [0.24, 0.5, 0.44, 1.2, 0.17, 1]].map(([a, b, c, d, w, m], i) => { const l = hypot(c - a, d - b); return [a, b, (c - a) / l, (d - b) / l, l, w, m, i % 2 ? 0.66 - 0.2 * abs(a) : 0.58 - 0.2 * abs(a), i % 2 ? 0.44 : 0.32]; });
const SPIRIT_SKULL = [-0.08, 0.78, 0.1, 0.9, 0.4, 0.96, 0.76, 0.9, 1.02, 0.74, 1.04, 0.58, 0.93, 0.46, 0.92, 0.3, 0.8, 0.08, 0.78, -0.12, 0.84, -0.3, 0.76, -0.46, 0.46, -0.46, 0.36, -0.3, 0.41, -0.1, 0.36, 0.1, 0.18, 0.28, 0.1, 0.44, -0.06, 0.58];
const SPIRIT_NOSE = [0.45, -0.36, 0.48, -0.02, 0.54, 0.08, 0.6, -0.12, 0.67, 0.08, 0.72, -0.02, 0.76, -0.36];
/** How high the skull stands at (x, v): a ridge down its middle, lower to the sides and over the crown. */
const skull = (x, v) => { const p = abs(x - 0.54 + 0.08 * v); return 0.94 - 0.75 * p * p - 0.9 * max(v - 0.4, 0) ** 2 + 0.05 * smooth(0.16, 0.05, p); };
const SPIRIT_HORN = bend([0.08, 0.74, 0.62, 0.16, -0.14, 0.7, 0.74, 0.16, -0.36, 0.76, 0.76, 0.14, -0.49, 0.93, 0.72, 0.105, -0.5, 1.1, 0.68, 0.065, -0.42, 1.24, 0.64, 0.015], 3);
const SPIRIT_ROPE = [laid([[-0.76, 0.46, 0.06], [-0.66, 0.28, 0.06], [-0.4, 0.2, 0.06], [-0.12, 0.28, 0.06], [0.12, 0.44, 0.06]], 0.15), bend([[0.04, 0.84], [0.3, 0.84], [0.62, 0.74], [0.84, 0.5], [0.88, 0.22], [0.92, 0.0]].flatMap(([x, v]) => [x, v, skull(x, v) + 0.01, 0.065]))];
const spiritcaller = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.25, 0.19), TRIM);
  if (n > 0.3 && v < 0 && dist() < 0.04) { tint(max(ax - 0.075, v + 0.55), FUR, MARK); tint(hypot(ax - 0.25, (v + 0.27) * 1.3) - 0.12, MUZZLE, MARK); }
  if (n > -0.1) for (const [a, b, c] of [[-0.85, -0.1, 0.46], [0.74, -0.62, 0.52]]) if (near(x - a, v - b, n - c, 0.24)) { add(hoop(x - a, v - b, n, 0.16, 0.055, c), TRIM); add(egg(x - a, v - b, n - c, 0.13, 0.13, 0.09), MARK); }
  if (v < -0.55 || h > 0.8) return;
  // The cloth, with a thick lower edge, and the lid of the other eye.
  if (x < 0.4 && v > -0.1 && h < 0.4) {
    const low = v - 0.02 + 0.1 * x - 0.5 * max(x + 0.06, 0);
    add(smax(h - 0.12 - 0.05 * smooth(0.18, 0.06, low), max(-low, x - 0.24, v - 0.6 + 0.3 * x * x), 0.07), GEAR);
    if (h < 0.24) { const w = x + 0.2 + 0.25 * (v - 0.3); tint(abs(w) - 0.12, GEAR, VISOR); tint(hypot(w * 1.3, v - 0.33) - 0.13, VISOR, EXTRA); tint(min(abs(w + 0.32), abs(w + 0.56), abs(w - 0.24)) - 0.055, GEAR, EXTRA); }
  }
  if (n > 0.3 && v < 0.4) melt(egg(x - 0.22, v - 0.11, n - 0.7, 0.18, 0.14, 0.18), 0.02, LID);
  if (v > -0.45 && n > 0) {
    const s = poly(x, v, SPIRIT_SKULL);
    if (s < 0.4) {
      const up = skull(x, v);
      add(smax(s, max(n - up, 0.1 - n), 0.09) * 0.75, VISOR);
      carve(egg(x - 0.13, v - 0.52, n - up, 0.11, 0.1, 0.2), 0.04, IRIS); carve(egg(x - 0.93, v - 0.56, n - up, 0.09, 0.1, 0.2), 0.04, IRIS);
      carve(max(poly(x, v, SPIRIT_NOSE), up - 0.22 - n) * 0.8, 0.03, IRIS);
      tint(min(line(x, v, 0.2, 0.84, 0.5, 0.36, 0.045), line(x, v, 0.9, 0.48, 0.5, 0.36, 0.045), line(x, v, 0.5, 0.36, 0.38, 0.0, 0.045)), VISOR, MARK);
    }
    add(strand(x, v, n, SPIRIT_HORN, 0, 1), HORN);
    for (const t of SPIRIT_ROPE) { const d = strand(x, v, n, t, 0, 1); if (d < 0.12) add(d + 0.016 * cos(along * 58), COLLAR); }
  }
  // The feathers.
  if (v > -0.1) for (const [a, b, c, d, l, w, m, n0, n1] of SPIRIT_FAN) {
    const p = (x - a) * c + (v - b) * d, q = (v - b) * c - (x - a) * d, e = n - n0 - (n1 - n0) * p / l;
    if (!near(max(0, abs(p - l / 2) - l / 2), q, e * 0.8, w)) continue;
    const g = smax(disc(p - l * 0.55, q, l * 0.46, w), abs(e + 0.3 * abs(q)) - 0.045, 0.02) * 0.8;
    if (g < dist()) { add(g - 0.03 * smooth(0.05, 0.015, abs(q)), TOOTH); if (m && abs(q) > 0.025) { const t = p / l + 0.3 * abs(q); paint(0.7 - t, GEM); paint(0.86 - t, MARK); } }
  }
};

// Plantopia: a pot upside down. A thick brown rim lies on the brows, a clump of ribbed cactus balls with yellow buds grows
// on top, black twigs curl from both ends. Yellow crescents glow in black eyes.
const CACTI = [[-0.12, 0.86, 0.22, 0.42, 0.34, 9], [0.42, 0.88, 0.26, 0.3, 0.3, 8], [-0.66, 0.84, 0.14, 0.24, 0.22, 7], [0.86, 0.6, 0.28, 0.2, 0.19, 7]];
const CACTUS_BUDS = [[-0.12, 0.8, 0.66, 0.075], [-0.4, 0.96, 0.5, 0.06], [0.2, 0.9, 0.54, 0.05], [0.46, 0.84, 0.58, 0.06], [0.62, 0.74, 0.5, 0.055], [0.86, 0.6, 0.5, 0.05], [-0.7, 0.86, 0.4, 0.05], [0.36, 1.08, 0.46, 0.05], [1.02, 0.66, 0.36, 0.045]];
const CACTUS_THORN = [[-0.12, 1.1, 0.3, -0.1, 1.24, 0.36, 0.08], [0.42, 1.08, 0.3, 0.44, 1.22, 0.34, 0.07], [-0.7, 1.0, 0.16, -0.74, 1.14, 0.2, 0.06], [0.16, 1.06, 0.24, 0.2, 1.2, 0.28, 0.06]];
const TWIGS = [bend([-0.48, 0.66, 0.66, 0.1, -0.66, 0.76, 0.6, 0.13, -0.84, 0.72, 0.52, 0.11, -0.94, 0.58, 0.48, 0.09, -1.1, 0.62, 0.44, 0.05]), bend([0.4, 0.62, 0.72, 0.09, 0.56, 0.68, 0.7, 0.13, 0.68, 0.52, 0.68, 0.12, 0.74, 0.34, 0.64, 0.1, 0.92, 0.28, 0.54, 0.1, 0.98, 0.36, 0.5, 0.07])];
const plantopia = (x, v, n, ax, h) => {
  if (v < 0 && n > 0.2) {
    tint(hypot(x / 0.62, (v + 0.42) / 0.42) - 1 + 0.06 * sin(x * 30), FUR, NOSE);
    if (v > -0.4) melt(limb(ax, v, n, 0.12, -0.08, 0.74, 0.34, -0.32, 0.72, 0.05, 0.03), 0.05, EXTRA);
  }
  if (v > 0.35) tint(-1, BODY, PAD);
  if (v < -0.3) { const a = sin(x * 17 + 2) * sin(v * 21 + n * 9); tint(0.66 - a, SUIT, TOOTH); }
  if (n > 0.4 && v > -0.2 && v < 0.35) { const p = ax - 0.39, q = v - 0.05; tint(max(hypot(p, q + 0.01) - 0.15, 0.115 - hypot(p, q - 0.045)), IRIS, EYE); tint(hypot(p + 0.04, q - 0.02) - 0.022, IRIS, TOOTH); }
  if (v < 0.1 || h > 0.75) return;
  // The rim, straight as cut, and what grows out of it.
  const w = v - 0.46 + 0.16 * ax * ax;
  add(smax(h - 0.17 + 0.12 * abs(w), abs(w) - 0.17, 0.035) * 0.9, TRIM);
  if (v > 0.45) {
    for (const [a, b, c, r, t, k] of CACTI) {
      const p = x - a, q = v - b, m = n - c, d = egg(p, q, m, r, t + 0.02, r);
      if (d < dist() + 0.05) { const u = atan2(p, q * 0.35 + m), e = d + 0.03 * abs(sin(u * k * 0.5)) - 0.01; add(e * 0.8, b === 0.6 ? HAIR : GEAR); if (d < 0.05) tint(0.12 - abs(sin(u * k * 0.5)), GEAR, GEM); }
    }
    for (const [a, b, c, r] of CACTUS_BUDS) add(ball(x - a, v - b, n - c, r), HAIR);
    if (v > 0.8) for (const t of CACTUS_THORN) add(thorn(x, v, n, t), HAIR);
  }
  for (const t of TWIGS) add(strand(x, v, n, t, 0.016, 5), HORN);
};

// SiriuX: a glossy blue globe on one side of the forehead and a white star with four blunt arms on the other, on a splash
// of black glitter that hides the eyes. A small steel star under them, black crosses on white cups.
const SIRIUX_ARMS = [[-0.2, 0.42], [-0.04, 1.12], [0.92, 0.84], [0.68, 0.2]];
const SIRIUX_BLOBS = [[-0.8, 0.2, 0.36, 0.16], [-0.12, 0.2, 0.62, 0.14], [0.2, 0.1, 0.62, 0.15], [0.5, 0.12, 0.54, 0.16], [0.78, 0.3, 0.34, 0.16], [0.82, 0.6, 0.2, 0.16], [0.52, 0.86, 0.2, 0.18], [-0.6, 0.84, 0.14, 0.18], [-0.86, 0.5, 0.2, 0.14]];
const SIRIUX_DROPS = [[-0.98, 0.42, 0.42, 0.1], [-0.88, 0.2, 0.52, 0.07], [-0.66, 0.96, 0.42, 0.1], [0.78, 0.64, 0.46, 0.08], [-0.06, 0.62, 0.88, 0.07], [0.44, 0.44, 0.74, 0.07]];
const siriux = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.27), TOOTH); { const p = n - 0.04, q = v - 0.1; paint(max(min(abs(p + q), abs(p - q)) * 0.7 - 0.03, 1 - ax), HORN); }
  if (v < 0 && n > 0.1) { const r = hypot(x / 0.85, (v + 0.37) / 0.6); tint(abs(r - 0.76 - 0.05 * sin(x * 9)) - 0.12 - 0.04 * sin(x * 26), FUR, TOOTH); }
  if (h > 0.9) return;
  if (v > -0.15) {
    if (h < 0.5) {
      add(smax(h - 0.1, 0.1 - v, 0.06), GEAR);
      for (const [a, b, c, r] of SIRIUX_BLOBS) if (near(x - a, v - b, n - c, 0.3)) melt(ball(x - a, v - b, n - c, r), 0.08, GEAR);
    }
    melt(limb(x, v, n, -0.2, 0.8, 0.3, -0.24, 1.08, 0.36, 0.16, 0.13), 0.08, GEAR);
    for (const [a, b, c, r] of SIRIUX_DROPS) if (near(x - a, v - b, n - c, 0.1)) add(ball(x - a, v - b, n - c, r), GEAR);
    add(ball(x + 0.46, v - 0.5, n - 0.5, 0.38), GEM);
    tint(0.25 - sin(x * 11 + 2 * sin(v * 7)) * sin(v * 9 + 1.6 * sin(x * 8 + 1)), GEM, EXTRA); tint(max(abs(hypot(x + 0.4, v - 0.42) - 0.33 + 0.02 * sin(x * 24)) - 0.03, 0.56 - v, x + 0.36), GEM, TOOTH);
  }
  if (n < 0.1 || !near(x - 0.36, v - 0.62, n - 0.8, 0.75)) return;
  let d = 9; for (const [a, b] of SIRIUX_ARMS) d = min(d, limb(x, v, (n - 0.86 + 0.18 * abs(x - 0.36)) * 1.2, 0.36, 0.66, 0, a, b, 0, 0.2, 0.1));
  add(d * 0.8, TOOTH);
  const p = abs(x - 0.18), q = abs(v - 0.2), s = min(limb(p, q, n, 0, 0, 0.8, 0.24, 0, 0.76, 0.08, 0.008), limb(p, q, n, 0, 0, 0.8, 0, 0.24, 0.76, 0.08, 0.008));
  add(s, TRIM);
};

// Anubis: a jackal's tall black ears lined with gold, a golden shield between them, a headcloth in blue and gold that hangs
// down both cheeks, red eyes in golden rims on a black face, and an ankh on the chest.
const ANUBIS_EAR = [0.18, 0.46, 0.3, 0.72, 0.46, 1.0, 0.7, 1.24, 0.84, 1.23, 0.85, 0.96, 0.78, 0.66, 0.6, 0.42];
const ANUBIS_IN = [0.4, 0.55, 0.5, 0.82, 0.7, 1.1, 0.74, 0.86, 0.66, 0.58];
const ANUBIS_CREST = [0, 0.32, 0.12, 0.42, 0.2, 0.62, 0.24, 0.84, 0.12, 1.0, 0, 1.06];
const anubis = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.26, 0.2), TRIM);
  if (v < -0.3) { const s = ax * 0.7 - v * 0.7; tint(abs(s - 0.92) - 0.05, SUIT, TRIM); tint(abs(s - 1.06) - 0.07, SUIT, MARK); tint(abs(s - 1.2) - 0.05, SUIT, TRIM); }
  if (n > 0.3 && v < -0.2 && v > -0.75) { tint(max(ax - 0.17, abs(v + 0.53) - 0.07), MUZZLE, TRIM); tint(max(ax - 0.14, abs(v + 0.68) - 0.05), FUR, TRIM); }
  if (v < -0.5 && n > 0.1) {
    // The ankh.
    const p = x + 0.02, q = v + 0.76, m = n - 0.62;
    add(hypot(max(hypot(p / 0.85, q) - 0.13, 0.07 - hypot(p / 0.85, q), 0) , max(abs(m) - 0.03, 0)) * 0.85 - 0.02, HORN);
    add(limb(p, v, n, 0, -0.9, 0.62, 0, -1.12, 0.6, 0.045, 0.06), HORN);
    add(limb(p, v, n, -0.2, -0.93, 0.6, 0.2, -0.93, 0.6, 0.05, 0.05), HORN);
  }
  if (h > 0.8) return;
  // The cloth: over the crown, and a lappet on either side with a tail.
  if (h < 0.4 && v > -0.45) {
    const g = max(h - 0.08, 0.5 - 0.7 * smooth(0.5, 0.7, ax) - v);
    let d = smax(h - 0.08, 0.5 - 0.7 * smooth(0.5, 0.72, ax) - v, 0.05);
    d = min(d, egg(ax - 0.8, v - 0.12, n - 0.26, 0.24, 0.46, 0.34));
    if (d < dist()) { const s = (v + 0.12 * ax) * 6.2; add(d + (g < 0.1 ? 0.01 * cos(s * 2) : 0), GEM); paint(0.25 - sin(s), TRIM); }
    add(limb(ax, v, n, 0.7, -0.24, 0.52, 0.66, -0.4, 0.58, 0.1, 0.05), TRIM);
    add(limb(ax, v, n, 0.66, -0.4, 0.58, 0.65, -0.54, 0.6, 0.055), GEM);
  }
  if (n > 0.25 && v > -0.2 && v < 0.45) {
    // Rims round the eyes, drawn out to the temple.
    const p = ax - 0.37, q = v - 0.08 - 0.32 * p, r = disc(p, q, 0.24, 0.155);
    add(hypot(r, n - 0.7 + 0.5 * p * p + 0.25 * p) - 0.035, TRIM);
    add(limb(ax, v, n, 0.58, 0.16, 0.6, 0.76, 0.24, 0.5, 0.035, 0.02), TRIM);
    add(hoop(x, v - 0.4, n, 0.13, 0.032, 0.76) + max(0, v - 0.42), TRIM);
  }
  if (v < 0.25) return;
  const e = poly(ax, v, ANUBIS_EAR), m = n - 0.5 + 0.1 * (v - 0.5) + 0.25 * abs(ax - 0.5);
  add(smax(e, abs(m) - 0.12, 0.05) * 0.85, GEAR);
  if (e < 0.05) carve(max(poly(ax, v, ANUBIS_IN), 0.05 - m), 0.03, TRIM);
  const c = poly(ax, v, ANUBIS_CREST), k = h - 0.2 - 0.12 * smooth(0.2, 0, ax);
  add(smax(c, max(k, -h - 0.1), 0.05) * 0.8 + (c < 0.03 ? 0.008 * sin((ax + v) * 70) : 0), HORN);
};

// Homunculus: grey hands. They grow from the head like a crown, fingers spread, and hold up one bloodshot violet eye; two
// more hang over the dog's face. Copper shimmers between them, the ear cups are eyes too.
const HANDS = [
  [-0.7, 0.6, 0.36, [-1.12, 0.76, 0.42, 0.1], [-1.0, 1.0, 0.36, 0.06], [-0.84, 1.12, 0.32, 0.03], [-0.62, 1.06, 0.4, -0.05]],
  [-0.34, 0.84, 0.26, [-0.52, 1.22, 0.3, 0.05], [-0.34, 1.2, 0.34, 0.02], [-0.2, 1.08, 0.4, -0.04]],
  [0.36, 0.84, 0.26, [0.22, 1.12, 0.4, 0.04], [0.38, 1.22, 0.32, -0.02], [0.58, 1.18, 0.3, -0.05]],
  [0.72, 0.6, 0.36, [0.68, 1.02, 0.42, 0.05], [0.88, 1.12, 0.34, -0.03], [1.04, 0.98, 0.34, -0.06], [1.14, 0.74, 0.42, -0.08]],
  [0.0, 0.3, 0.7, [-0.24, 0.5, 0.84, 0.05], [0.02, 0.72, 0.94, 0.02], [0.24, 0.5, 0.84, -0.05]],
  [-0.62, 0.24, 0.52, [-1.02, 0.0, 0.42, 0.1], [-0.88, -0.2, 0.54, 0.08], [-0.7, -0.26, 0.64, 0.04], [-0.46, -0.1, 0.76, -0.03]],
  [0.62, 0.24, 0.52, [0.34, 0.04, 0.82, 0.05], [0.46, -0.2, 0.74, 0.02], [0.66, -0.3, 0.66, -0.04], [0.86, -0.22, 0.54, -0.08]],
].map(([a, b, c, ...tips]) => ({ a, b, c, fingers: tips.map(([p, q, m, lean]) => bend([a, b, c, 0.09, (a + p) / 2 + lean * (q - b) * 2, (b + q) / 2 - lean * (p - a) * 2, (c + m) / 2 + 0.07, 0.082, p, q, m, 0.055])) }));
const homunculus = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.3), EYE); paint(onCup(v, n, ax, 0.21), IRIS); paint(max(onCup(v, n, ax, 0.21), abs(n - 0.04) - 0.03), NOSE);
  if (v < -0.4 || h > 0.9) return;
  if (v > 0 && h < 0.3) { add(smax(h - 0.07 - 0.03 * sin(x * 17) * sin(v * 15), 0.2 - v, 0.06) * 0.85, EXTRA); }
  for (const { a, b, c, fingers } of HANDS) {
    for (const f of fingers) { const d = strand(x, v, n, f, 0, 1); if (d < dist()) { add(d, HAIR); const [p, q, m] = f.tip; paint(hypot(x - p, v - q, n - m - 0.04) - 0.055, HORN); } }
    if (near(x - a, v - b, n - c, 0.24)) melt(egg(x - a, v - b, n - c, 0.17, 0.17, 0.13), 0.06, HAIR);
  }
  if (v > 0.3) {
    const p = x, q = v - 0.84, m = n - 0.58, d = ball(p, q, m, 0.31);
    add(d, EYE);
    if (d < 0.03) { const r = hypot(p - 0.02, q - 0.03), a = atan2(q, p); tint(max(abs(sin(a * 4 + 3 * sin(r * 20))) - 0.12, 0.17 - r), EYE, MARK); paint(max(r - 0.14, -m), IRIS); paint(max(r - 0.065, -m), NOSE); paint(max(hypot(p + 0.05, q - 0.1) - 0.032, -m), TOOTH); }
  }
};

// Axoluv: a white axolotl lies on the dog's head and hugs it. Its wide flat face with a red mouth fills the forehead,
// feathery gills in red, green and yellow stand out at both sides, its spotted arms hang over the dog's eyes.
const AXO_GILLS = [[0.62, 0.78, 0.3, 0.74, 0.98, 0.33, 0.87, 1.12, 0.32], [0.74, 0.62, 0.32, 0.94, 0.74, 0.34, 1.05, 0.86, 0.34], [0.78, 0.44, 0.34, 0.95, 0.46, 0.36, 1.07, 0.52, 0.34]].map((g) => ({ g, stalk: bend([g[0], g[1], g[2], 0.09, g[3], g[4], g[5], 0.07, g[6], g[7], g[8], 0.065]) }));
const AXO_SPOTS = [[0.52, -0.5, 0.09], [0.36, -0.72, 0.07], [-0.5, -0.46, 0.07], [-0.3, -0.7, 0.08], [0.68, -0.34, 0.07], [-0.66, -0.3, 0.06], [0.06, -0.78, 0.06]];
const axoluv = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.25), TOOTH); paint(max(onCup(v, n, ax, 0.25), abs(n - 0.04) - 0.035), TONGUE);
  if (v < -0.2) { let d = 9; for (const [a, b, r] of AXO_SPOTS) d = min(d, hypot(x - a, v - b) - r); tint(d, FUR, MARK); tint(0.72 - sin(x * 19 + 1) * sin(v * 23 + n * 7), SUIT, MARK); return; }
  // Gills: a red stalk with a fan of fronds below it.
  if (ax > 0.5 && n > -0.1) for (const { g, stalk } of AXO_GILLS) {
    const dx = g[6] - g[0], dv = g[7] - g[1], l = hypot(dx, dv), p = ((ax - g[0]) * dx + (v - g[1]) * dv) / l, q = ((v - g[1]) * dx - (ax - g[0]) * dv) / l;
    const f = egg(p - l * 0.62, q + 0.12, n - (g[2] + g[8]) / 2 - 0.0, l * 0.56, 0.16, 0.08);
    if (f < dist()) { add((f + 0.016 * sin((p + q * 0.7) * 46)) * 0.85, EXTRA); paint(-0.08 - q, GEAR); }
    add(strand(ax, v, n, stalk, 0, 1), TRIM);
  }
  // The head: flat and wide, a snout that stands out over the mouth.
  if (h < 0.7) {
    const b = v - 0.58 + 0.1 * x * x;
    add(smax(egg(x, b, n - 0.28, 0.86, 0.42, 0.62), 0.12 - v, 0.1), HAIR);
    melt(egg(x, b + 0.07, n - 0.66, 0.6, 0.22, 0.26), 0.12, HAIR);
    const m = v - 0.33 + 0.12 * x * x;
    carve(egg(x, m, n - 0.86, 0.56, 0.075, 0.34), 0.04, TONGUE);
    if (n > 0.2) {
      add(egg(ax - 0.6, v - 0.66, n - 0.62, 0.12, 0.1, 0.09), IRIS); tint(max(disc(ax - 0.6, v - 0.66, 0.16, 0.14), 0.4 - n), HAIR, GEM); paint(max(hypot(x - Math.sign(x) * 0.6 + 0.04, v - 0.7) - 0.034, 0.5 - n), TOOTH);
      add(thorn(x, v, n, [-0.2, 0.9, 0.46, -0.2, 1.06, 0.52, 0.07]) - 0.03, HORN); add(thorn(x, v, n, [0.36, 0.88, 0.46, 0.38, 1.04, 0.52, 0.07]) - 0.03, HORN);
    }
  }
  // Arms, spotted, with orange fingers.
  if (n > 0.1 && v < 0.35) {
    const d = min(limb(x, v, n, -0.84, 0.12, 0.42, -0.5, 0.0, 0.68, 0.13, 0.15), limb(x, v, n, 0.9, 0.06, 0.4, 0.42, 0.0, 0.7, 0.14, 0.15));
    if (d < dist()) { add(d, HAIR); paint(min(hypot(x - 0.52, v - 0.06), hypot(x - 0.66, v + 0.02), hypot(x - 0.6, v - 0.12), hypot(x + 0.66, v - 0.08)) - 0.036, MARK); }
    for (let i = 0; i < 3; i++) { add(limb(ax, v, n, 0.42, -0.04 + 0.06 * i, 0.74, 0.26 + 0.02 * i, -0.12 + 0.1 * i, 0.78, 0.06, 0.035), HORN); }
  }
};

// Hellknight: a red, deeply wrinkled demon with bat's ears and orange eyes. Plates of bone with thorns lie on its crown,
// between the brows, on the cheeks and all over the shoulders.
const HELL_BONES = [[0, 0.72, 0.5, 0.22, 0.22, 0.17], [0, 0.42, 0.68, 0.15, 0.22, 0.12], [0.41, 0.71, 0.39, 0.26, 0.15, 0.17], [0.82, 0.31, 0.34, 0.13, 0.13, 0.12], [0.77, -0.02, 0.46, 0.13, 0.11, 0.1], [0.92, -0.46, 0.24, 0.17, 0.2, 0.2], [0.77, -0.78, 0.34, 0.2, 0.15, 0.16]];
const HELL_THORNS = [[0, 0.5, 0.68, 0, 0.86, 1.0, 0.15], [0.37, 0.82, 0.4, 0.4, 1.17, 0.56, 0.12], [0, 0.92, 0.3, 0, 1.22, 0.4, 0.13], [0.84, 0.35, 0.36, 1.03, 0.61, 0.5, 0.1], [0.8, 0, 0.46, 1.04, 0.14, 0.58, 0.09], [0.96, -0.44, 0.34, 1.22, -0.36, 0.44, 0.12], [0.88, -0.72, 0.36, 1.12, -0.8, 0.52, 0.11], [0.7, -0.74, 0.44, 0.62, -0.5, 0.68, 0.1]];
const hellknight = (x, v, n, ax, h) => {
  if (ax > 1) paint(max(onCup(v, n, ax, 0.4), -abs(n - 0.04) + 0.05 + 0.1 * sin(v * 24)), HORN);
  if (ax > 1) paint(max(onCup(v, n, ax, 0.4), min(line(n, v, 0.04, -0.06, 0.04, 0.26, 0.03), hypot(abs(n - 0.04) - 0.09, v - 0.02) - 0.04)), NOSE);
  // Bat's ears, ribbed inside.
  if (v > 0.3 && ax > 0.2 && near(ax - 0.76, v - 0.8, n - 0.3, 0.42)) {
    const p = (ax - 0.72) * 0.86 - (v - 0.8) * 0.5, q = (v - 0.8) * 0.86 + (ax - 0.72) * 0.5, w = 0.3 * (1 - 0.6 * smooth(0.0, 0.46, q)), e = egg(p, q, n - 0.28, w, 0.46, 0.15);
    add(e, GEAR);
    if (e < 0.2) { const r = hypot(p / w, q / 0.44); carve(egg(p, q + 0.03, n - 0.46, w * 0.8, 0.38, 0.17) + 0.016 * cos(r * 20), 0.03, MARK); }
  }
  // Folds round the eyes, and the ridges on the cheek.
  if (n > 0.2 && v > -0.35 && v < 0.75 && dist() < 0.1) {
    const p = ax - 0.37, q = v - 0.08, r = hypot(p, q * 1.05);
    if (v > 0.05 && r > 0.2 && r < 0.6) for (let i = 0; i < 3; i++) melt(smax(hypot(r - 0.27 - 0.085 * i, h - 0.02) - 0.045, 0.12 - 0.3 * p - q, 0.03), 0.02, i % 2 ? GEAR : LID);
    if (v < 0.02) for (let i = 0; i < 3; i++) add(limb(ax, v, n, 0.5 + 0.05 * i, -0.36 + 0.1 * i, 0.6, 0.76, -0.24 + 0.1 * i, 0.5, 0.075, 0.045), GEAR);
    paint(max(hypot(p, q) - 0.045, 0.6 - n), NOSE);
  }
  // The left side is a little narrower than the right.
  const w = x > 0 ? x : ax + 0.04 * min(ax, 0.6);
  let d = 9;
  for (const [a, b, c, p, q, m] of HELL_BONES) if (near(w - a, v - b, n - c, 0.26, min(d, dist()))) d = min(d, egg(w - a, v - b, n - c, p, q, m));
  for (const t of HELL_THORNS) if (near(w - (t[0] + t[3]) / 2, v - (t[1] + t[4]) / 2, n - (t[2] + t[5]) / 2, 0.26, min(d, dist()))) d = min(d, thorn(w, v, n, t));
  if (d < 1) add((d + (d < 0.05 ? 0.008 * sin(x * 31 + 3 * sin(v * 13)) : 0)) * 0.9, HORN);
};

// Vampire Hunter: a large gray dagger with golden cross pieces and a red stone stands upright on the forehead, down to between
// the eyes, before a fold of glossy black that ends in a point over the right eye. Dark red hair pours down the right side in
// fat waves, round one golden eye and under the chin to a curl; the left eye sits in wrinkled brown hide. Red lips.
const VAMP_HAIR = locks([
  [HAIR, [0.22, 0.9, 0.12, 0.14], [0.42, 1.0, 0.15, 0.16], [0.63, 0.9, 0.15, 0.16], [0.64, 0.7, 0.13, 0.16], [0.48, 0.6, 0.1, 0.16], [0.37, 0.7, 0.05, 0.14]],
  [HAIR, [0.66, 0.98, 0.1], [0.86, 0.8, 0.13], [0.82, 0.58, 0.13], [0.94, 0.38, 0.12], [0.88, 0.16, 0.1]],
  [HAIR, [0.4, 0.4, 0.09, 0.1], [0.62, 0.5, 0.14, 0.14], [0.86, 0.44, 0.13, 0.24], [1.0, 0.56, 0.1, 0.3], [1.02, 0.78, 0.06, 0.28], [1.1, 0.96, 0.012, 0.26]],
  [HAIR, [0.12, 0.14, 0.05, 0.08], [0.32, 0.29, 0.1, 0.08], [0.58, 0.3, 0.13, 0.1], [0.78, 0.12, 0.14, 0.1], [0.74, -0.1, 0.14], [0.56, -0.16, 0.1, 0.08], [0.46, -0.08, 0.05, 0.08]],
  [HAIR, [0.78, -0.08, 0.13], [0.76, -0.32, 0.14], [0.6, -0.46, 0.13], [0.52, -0.66, 0.12], [0.32, -0.7, 0.115], [0.18, -0.86, 0.115], [-0.06, -0.8, 0.115], [-0.26, -0.9, 0.115], [-0.46, -0.8, 0.11], [-0.48, -0.62, 0.08], [-0.38, -0.52, 0.02]],
], 0.06, 3);
const VAMP_FOLD = [-0.76, 0.84, -0.56, 0.46, -0.28, 0.2, 0.05, 0.02, 0.32, 0.18, 0.66, 0.62, 0.3, 0.46, 0.06, 0.32, -0.2, 0.52, -0.42, 0.96, -0.62, 1.0];
const VAMP_EYE = { r: 0.16, at: 0.42, up: 0.04, open: 0.4, slant: 0.25, pupil: 0, lid: 0.06 };
const vampirehunter = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.25), TONGUE); paint(max(onCup(v, n, ax, 0.25), abs(n - 0.04) - 0.03), NOSE);
  if (v < 0 && n > 0.3) paint(min(line(ax, v, 0, -0.38, 0.17, -0.42, 0.065), line(ax, v, 0.17, -0.42, 0.34, -0.62, 0.06)), TONGUE);
  const p = abs(x - 0.03), m = n - 1.0, q = abs(v - 0.76);
  if (near(max(p - 0.32, 0), max(abs(v - 0.8) - 0.46, 0), max(abs(m) - 0.2, 0), 0.01)) {
    add(smax(p - 0.1, max(abs(m) - 0.1 + 0.6 * p, abs(v - 0.74) - 0.36), 0.02) * 0.85, TRIM);
    add(max((v - 1.25 + p * 1.1) * 0.67, 1.06 - v, abs(m) - 0.1 + 0.5 * p) * 0.9, TRIM);
    for (const [a, b, c] of [[1.04, 0.28, 1.09], [0.4, 0.3, 0.33]]) add(limb(p, v, m, 0, a, 0.05, b, c, 0.02, 0.075, 0.03), HORN);
    add(min(limb(p, q, m, 0, 0, 0.06, 0.24, 0, 0.02, 0.1, 0.02), limb(p, q, m, 0, 0, 0.06, 0, 0.2, 0.06, 0.1, 0.02)), HORN);
    add(egg(p, v - 0.76, m - 0.13, 0.1, 0.115, 0.07), TONGUE);
  }
  if (h > 0.9) return;
  if (h < 0.4 && v > -0.3) {
    // The hide on the left, black under the dagger, hair on the right.
    if (x < 0) add(smax(h - 0.08 - 0.03 * sin(v * 22 + 2 * sin(x * 7)), max(0.2 - v, x), 0.06) * 0.8, EXTRA); else add(smax(h - 0.06, max(-0.1 - v - 0.3 * smooth(0.3, 0.7, x), 0.12 - x), 0.05), HAIR);
    if (v > 0.2) add(smax(h - 0.1, max(0.3 - v, ax - 0.4), 0.05), COLLAR);
  }
  if (n > 0.2) {
    eyes(x, v, n, { ...VAMP_EYE, one: -1, skin: EXTRA }); eyes(x, v, n, { ...VAMP_EYE, one: 1, skin: HAIR });
    paint(max(hypot((ax - 0.41) * 2.6, v - 0.04) - 0.09, 0.5 - n), IRIS);
    if (x < 0 && v < 0.6) {
      melt(tube(x, v, n, [-0.86, 0.1, 0.38, 0.08, -0.64, -0.15, 0.6, 0.1, -0.32, -0.13, 0.72, 0.06]), 0.1, VISOR);
      for (const t of [0.3, 0.43]) melt(tube(x, v, n, [-0.82, t - 0.12, 0.42, 0.05, -0.48, t + 0.05, 0.64 - 0.3 * (t - 0.3), 0.07, -0.16, t - 0.12, 0.76, 0.04]), 0.07, EXTRA);
    }
  }
  if (n > -0.1) comb(x, v, n, VAMP_HAIR, 0.02, 5);
  if (v < 0) return;
  // The black fold: two facets that meet in a ridge.
  if (near(x + 0.1, v - 0.55, n - 0.55, 0.66)) { const d = poly(x, v, VAMP_FOLD); add(max(d, n - 0.86 + 0.25 * x * x + 0.6 * max(v - 0.45, 0) ** 2 - 1.1 * min(-d, 0.13), 0.1 - n) * 0.62, GEAR); }
};

export const COSTUMES = {
  sparklebeast: costume('Sparkle Beast', dog(sparklebeast, { wrinkles: false, eyes: { one: 1, at: 0.43, up: 0.04, r: 0.27, deep: 0.46, open: 0.9, slant: 0, pupil: 0.2, lid: 0.04 } })),
  netherblaze: costume('Netherblaze', dog(netherblaze, { wrinkles: false, eyes: false })),
  lotusprince: costume('Lotus Prince', dog(lotusprince, { ears: false, wrinkles: false, eyes: { r: 0.17, up: 0.04, at: 0.38, open: 0.3, slant: 0.4, pupil: 0.09 } })),
  duskoperative: costume('Dusk Operative', dog(duskoperative, { wrinkles: false, eyes: { one: 1, r: 0.2, at: 0.38, up: 0.05, open: 0.6, slant: 0.05, pupil: 0.105, lid: 0.055 } })),
  spiritcaller: costume('Spiritcaller', dog(spiritcaller, { ears: false, wrinkles: false, eyes: { one: 1, at: 0.27, up: -0.09, r: 0.15, open: 0.5, slant: 0, pupil: 0.06, lid: 0.045 } })),
  plantopia: costume('Plantopia', dog(plantopia, { wrinkles: false, eyes: { r: 0.21, at: 0.39, up: 0.05, open: 0.35, slant: 0.2, pupil: 0, white: IRIS, lid: 0.06 } })),
  siriuxauction: costume('SiriuX (auction)', dog(siriux, { wrinkles: false, eyes: false })),
  anubis: costume('Anubis', dog(anubis, { ears: false, wrinkles: false, eyes: { r: 0.16, at: 0.37, up: 0.08, open: 0.5, slant: 0.3, pupil: 0.05, lid: 0.04 } })),
  homunculus: costume('Homunculus', dog(homunculus, { ears: false, wrinkles: false, eyes: false })),
  axoluv: costume('Axoluv', dog(axoluv, { ears: false, wrinkles: false, eyes: false })),
  hellknight: costume('Hellknight', dog(hellknight, { ears: false, wrinkles: false, eyes: { r: 0.2, at: 0.37, up: 0.06, open: 0.5, slant: 0.25, pupil: 0.1, lid: 0.05 } })),
  vampirehunter: costume('Vampire Hunter', dog(vampirehunter, { ears: false, wrinkles: false, eyes: false })),
};
