// Costumes of Artkey's Sirius, group f: see sirius.js for the dog under them.

import {
  costume, dog, plate, FUR, MUZZLE, SUIT, PAW, BODY, PAD, NOSE, EYE, IRIS, LID, VISOR, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, clamp, smax, smooth, egg, ball, limb, line, disc, poly, cap } from '../../render/sdf.js';
import { supple } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, sign, sqrt, PI } = Math;

// --- What several of them need ---------------------------------------------------------------------------------------------

/** Height n of the bare forehead at (x, v). */
const skull = (x, v) => 0.02 + 0.68 * sqrt(max(0, 1 - (x / 0.84) ** 2 - ((v - 0.14) / 0.76) ** 2));
/** A smooth curve over the head: points [x, v, how far above the forehead, radius, ...]. */
const over = (p, many = 3) => supple(p.map((q, i) => (i % 4 === 2 ? q + skull(p[i - 2], p[i - 1]) : q)), many);

/** A lock of hair along such a curve, with k furrows that run along it. */
const tress = (x, v, n, t, k = 2, deep = 0.016) => {
  const near = t.r + max(0, dist() + 0.05), mx = x - t.mid[0], mv = v - t.mid[1], mn = n - t.mid[2];
  if (mx * mx + mv * mv + mn * mn > near * near) return 9;
  let d = 9, side = 0, w = 1;
  for (let i = 0; i < t.length - 4; i += 4) {
    const px = x - t[i], pv = v - t[i + 1], pn = n - t[i + 2], dx = t[i + 4] - t[i], dv = t[i + 5] - t[i + 1], dn = t[i + 6] - t[i + 2];
    const s = clamp((px * dx + pv * dv + pn * dn) / (dx * dx + dv * dv + dn * dn)), r = t[i + 3] + (t[i + 7] - t[i + 3]) * s, a = px - dx * s, b = pv - dv * s, c = pn - dn * s, e = sqrt(a * a + b * b + c * c) - r;
    if (e < d) { d = e; w = r; side = (px * dv - pv * dx) / (sqrt(dx * dx + dv * dv) + 1e-6); }
  }
  return d > 0.12 ? d : d + min(deep, w * 0.16) * cos(PI * k * clamp(side / w, -1.2, 1.2));
};

/** A drawn line through points [x, v, ...], r half as wide. */
const path = (x, v, p, r) => { let d = 9; for (let i = 0; i < p.length - 2; i += 2) d = min(d, line(x, v, p[i], p[i + 1], p[i + 2], p[i + 3], r)); return d; };
/** Paint only what is made of one part. */
const tint = (on, d, m) => { if (d < 0 && material() === on) paint(d, m); };

const EARS = [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3];
/** The ears in a color of their own, and a hollow in them in another. */
const ears = (ax, v, n, rim, inner) => {
  if (v < 0.4 || material() !== BODY) return;
  const d = poly(ax, v, EARS);
  if (rim !== undefined) paint(max(d - 0.06, -0.36 - n), rim);
  if (inner !== undefined) paint(max(d + 0.09, -0.2 - n), inner);
};

/** The block itself, to tell its front from the shoulders. */
const shell = (x, y, z) => cap(x, y, z, 0.88, 0.22, 0, 1.0);

/** What the cup shows on its outer side: d(p, q), p towards the face and q up. */
const badge = (ax, v, n, d, m) => { if (ax > 1.02) tint(PAD, d(n - 0.04, v - 0.1), m); };

// --- The Clown -------------------------------------------------------------------------------------------------------------

// The Clown: orange hair swept up in fat tufts on both sides of a high white wrinkled forehead, a red line through each
// sunken yellow eye, and two rat's teeth in a mouth that is torn open up to the cheeks.
const CLOWN_SIDE = [
  [0.58, 0.56, 0.02, 0.13, 0.78, 0.62, 0.12, 0.19, 0.98, 0.78, 0.2, 0.13, 1.06, 0.98, 0.16, 0.03],
  [0.68, 0.38, 0.02, 0.13, 0.88, 0.38, 0.16, 0.2, 1.08, 0.5, 0.24, 0.12, 1.16, 0.7, 0.2, 0.03],
  [0.72, 0.17, 0.0, 0.11, 0.86, 0.1, 0.18, 0.18, 1.04, 0.2, 0.3, 0.11, 1.14, 0.38, 0.28, 0.03],
  [0.66, -0.02, 0.0, 0.09, 0.8, -0.12, 0.2, 0.13, 0.98, -0.08, 0.36, 0.08, 1.08, 0.06, 0.36, 0.02],
].map((p) => over(p));
const CLOWN_TOP = [
  [-0.5, 0.68, 0.04, 0.11, -0.4, 0.86, 0.14, 0.16, -0.16, 0.98, 0.24, 0.14, 0.08, 1.08, 0.26, 0.04],
  [-0.3, 0.74, 0.04, 0.11, -0.12, 0.88, 0.14, 0.16, 0.12, 1.0, 0.26, 0.15, 0.36, 1.18, 0.3, 0.04],
  [0.02, 0.76, 0.05, 0.11, 0.22, 0.86, 0.14, 0.16, 0.44, 0.96, 0.24, 0.13, 0.64, 1.12, 0.26, 0.03],
  [0.3, 0.7, 0.05, 0.11, 0.5, 0.78, 0.13, 0.16, 0.74, 0.88, 0.2, 0.11, 0.9, 1.02, 0.18, 0.03],
].map((p) => over(p));
const CLOWN_MOUTH = [0, -0.44, 0.2, -0.48, 0.36, -0.52, 0.6, -0.36, 0.54, -0.56, 0.34, -0.74, 0, -0.8];
const CLOWN_LIP = supple([0, -0.41, 0.83, 0.035, 0.18, -0.47, 0.84, 0.045, 0.36, -0.52, 0.72, 0.045, 0.54, -0.42, 0.58, 0.04, 0.68, -0.24, 0.42, 0.02]);
const clown = (x, v, n, ax, h) => {
  if (v < 0 && n > 0.2) {
    melt(egg(ax - 0.12, v + 0.31, n - 0.64, 0.26, 0.17, 0.22), 0.07, MUZZLE);
    carve(max(ax - 0.014, v + 0.2, -0.4 - v, 0.76 - n), 0.04);
    carve(max(poly(ax, v, CLOWN_MOUTH), 0.4 - n), 0.05, TONGUE);
    melt(tress(ax, v, n, CLOWN_LIP, 0), 0.02, GEAR);
    add(egg(ax - 0.075, v + 0.56, n - 0.74, 0.062, 0.14, 0.06), TOOTH);
  }
  if (v > 0.12 && h < 0.2 && n > 0.2) {
    for (const [w, b] of [[0.34, 0.34], [0.46, 0.46], [0.58, 0.46], [0.69, 0.32]]) carve(max(hypot(v - w + 0.06 * cos(ax * 6), h) - 0.022, ax - b), 0.05);
    tint(FUR, path(x, v, x < 0 ? [-0.52, 0.72, -0.44, 0.46, -0.36, 0.2] : [0.54, 0.72, 0.43, 0.46, 0.36, 0.2], 0.034), MARK);
  }
  if (n > 0.2) tint(FUR, disc(ax - 0.36, v - 0.06, 0.26, 0.19), EXTRA);
  badge(ax, v, n, (p, q) => hypot(p, q) - 0.13 - 0.08 * cos(8 * atan2(q, p)), MARK);
  if (ax > 0.5 && v < -0.5) tint(SUIT, path(x, v, [0.62, -0.5, 0.78, -0.6, 0.66, -0.7, 0.84, -0.8, 0.72, -0.92], 0.025), MARK);
  if (v > -0.3 && h < 0.6) {
    add(plate(max(-disc(x, v, 0.68, 0.76), 0.1 - v), h + max(0, 0.1 - n), -0.05, 0.05), HAIR);
    for (const t of CLOWN_SIDE) melt(tress(ax, v, n, t, 3), 0.02, HAIR);
    if (v > 0.4) for (const t of CLOWN_TOP) melt(tress(x, v, n, t, 3), 0.02, HAIR);
  }
};

// --- Stitch Terrier ----------------------------------------------------------------------------------------------------------

// Stitch Terrier: all in black and white. Big white eyes with tiny pupils goggle to one side out of thick dark rings, a seam
// with cross stitches runs from the mouth up the left cheek like a grin, a bolt sticks through the left ear, and the right one
// is bent over behind a thin ridge above the eye. The block is dotted.
const STITCH_MOUTH = [0.33, -0.6, 0.17, -0.42, 0, -0.38, -0.17, -0.44, -0.36, -0.53, -0.55, -0.47, -0.69, -0.32, -0.77, -0.14];
const STITCHES = [[-0.2, -0.34, -0.27, -0.58], [-0.36, -0.4, -0.38, -0.67], [-0.49, -0.35, -0.6, -0.6], [-0.58, -0.25, -0.79, -0.41]];
const STITCH_RIDGE = supple([0.0, 0.6, 0.72, 0.03, 0.24, 0.64, 0.74, 0.042, 0.52, 0.56, 0.66, 0.045, 0.74, 0.36, 0.5, 0.042, 0.84, 0.12, 0.32, 0.025], 4);
const stitch = (x, v, n, ax, h, y, z) => {
  if (v > 0.2) add(smax(poly(-x, v, EARS), abs(n + 0.12) - 0.24 + 0.26 * (v - 0.3), 0.07) * 0.9, BODY);
  if (n > 0.1 && v > -0.3) {
    const p = ax - 0.37, q = v - 0.17, s = 0.68 - 0.36 * p - 0.12 * max(q, 0);
    if (h < 0.1) tint(FUR, max(ax - 0.1 - 0.22 * smooth(0.35, 0.6, v), 0.0 - v), LID);
    tint(FUR, max(-0.14 - 0.1 * sin(ax * 4) - v, h - 0.12), EXTRA);
    carve(egg(p, q, n - s - 0.04, 0.32, 0.32, 0.4), 0.03, GEAR);
    melt(hypot(hypot(p, q) - 0.325, n - s) - 0.016, 0.02, TRIM);
    add(ball(p, q + 0.015, n - s + 0.17, 0.215), EYE);
    if (h < 0.4) tint(EYE, x < 0 ? hypot(x + 0.44, v - 0.21) - 0.045 : hypot(x - 0.28, v - 0.2) - 0.045, IRIS);
  }
  if (v < 0 && n > 0.2) {
    melt(egg(ax - 0.1, v + 0.36, n - 0.6, 0.3, 0.2, 0.22), 0.08, MUZZLE);
    melt(egg(x, v + 0.52, n - 0.62, 0.15, 0.085, 0.14), 0.03, MUZZLE);
    const m = min(path(x, v, STITCH_MOUTH, 0.024), max(ax - 0.014, v + 0.29, -0.38 - v));
    carve(max(m, -dist() - 0.07), 0.04);
    let w = m - 0.01;
    for (const [a, b, c, e] of STITCHES) w = min(w, line(x, v, a, b, c, e, 0.025));
    for (const m of [FUR, MUZZLE, EXTRA]) tint(m, w, IRIS);
  }
  if (x > 0 && v > 0) {
    const p = (x - 0.62) * 0.88 - (v - 0.8) * 0.47, q = (v - 0.8) * 0.88 + (x - 0.62) * 0.47, d = egg(p, q, n - 0.26, 0.36, 0.2, 0.27);
    add(d, HAIR);
    tint(HAIR, abs(q + 0.085 - 0.5 * p * p) - 0.02, HORN);
    add(tress(x, v, n, STITCH_RIDGE, 0), HORN);
  } else if (v > 0.3 && x < 0) {
    const s = (x + 0.76) * 0.8 - (v - 0.8) * 0.6, r = hypot((x + 0.76) * 0.6 + (v - 0.8) * 0.8, n - 0.3);
    add(min(smax(r - 0.17, abs(s) - 0.065, 0.03), max(r - 0.05, -0.12 - s, s - 0.46)), GEM);
  }
  if (material() === SUIT && shell(x, y, z) < 0.03 && egg(ax - 0.72, v + 0.72, n + 0.04, 0.33, 0.42, 0.34) > 0.02) {
    const w = z / 0.2, i = floor(w), c = x / 0.24 + 0.5 * (i & 1);
    paint(-1, MARK); paint(hypot((c - floor(c) - 0.5) * 0.24, (w - i - 0.5) * 0.2) - 0.06, IRIS);
  }
};

// --- Warcry ------------------------------------------------------------------------------------------------------------------

// Warcry: a viking's helmet of studded steel with golden rims and cheek guards, a golden band of knotwork down to a point
// between the eyes, and two thick horns of bone that stand up from ringed sockets and turn in at the tips.
const VIKING = [0, 1.2, 0, 0.1, 0.16, 0.24, 0.52, 0.32, 0.55, -0.12, 0.8, -0.16, 0.98, 0.2, 1.0, 0.7, 0.8, 1.2];
const VIKING_RIM = [0.12, 0.2, 0.52, 0.32, 0.55, -0.12, 0.79, -0.16];
const VIKING_BAND = [0, 0.02, 0.13, 0.12, 0.21, 0.42, 0.21, 1.3, 0, 1.3];
const VIKING_HORN = supple([0.58, 0.6, 0.36, 0.23, 0.8, 0.79, 0.46, 0.215, 0.95, 0.96, 0.5, 0.17, 0.93, 1.1, 0.52, 0.11, 0.76, 1.17, 0.54, 0.03], 4);
const viking = (x, v, n, ax, h) => {
  if (v < -0.1 && n > 0.2) {
    tint(FUR, path(ax, v, [0.3, -0.54, 0.52, -0.46, 0.68, -0.28], 0.035), MARK);
    carve(egg(x - 0.1, v + 0.52, n - 0.8, 0.22, 0.1, 0.16), 0.04, MARK);
    add(egg(x - 0.1, v + 0.55, n - 0.68, 0.15, 0.085, 0.13), TONGUE);
    add(limb(x, v, n, 0.21, -0.54, 0.72, 0.23, -0.7, 0.72, 0.045, 0.015), TONGUE);
  }
  badge(ax, v, n, (p, q) => min(line(abs(p), q, 0, 0, 0.12, 0.18, 0.02), line(abs(p), q, 0, 0, 0.15, -0.14, 0.02)), GEM);
  if (v < -0.3 || h > 0.75) return;
  if (h - 0.18 < dist()) add(plate(poly(ax, v, VIKING), h, -0.08, 0.09), GEAR);
  if (h < 0.3 && h - 0.18 < dist()) {
    melt(hypot(path(ax, v, VIKING_RIM, 0), h - 0.08) - 0.045, 0.01, TRIM);
    for (const [a, b] of [[0.35, 0.47], [0.32, 0.82], [0.69, 0.24], [0.69, 0.02]]) { const r = hypot(ax - a, v - b); add(max((r - 0.075 + (h - 0.09) * 0.7) * 0.8, 0.05 - h), GEM); }
    const b = poly(ax, v, VIKING_BAND);
    add(plate(b, h, 0, 0.16), TRIM);
    carve(max(b + 0.045, 0.13 - h), 0.02, EXTRA);
    if (b < 0) { const s = v * 15, k = min(abs(x - 0.095 * sin(s)), abs(x + 0.095 * sin(s))) * 0.6 - 0.016; add(plate(max(k, b + 0.03), h, 0.1, 0.155, 0.01), TRIM); }
  }
  if (v > 0.3) {
    const px = ax - 0.58, pv = v - 0.6, pn = n - 0.38, s = px * 0.63 + pv * 0.63 + pn * 0.45, r = sqrt(max(0, px * px + pv * pv + pn * pn - s * s));
    add(smax(r - 0.27 + 0.02 * cos(s * 60), abs(s - 0.09) - 0.08, 0.03), TRIM);
    add(tress(ax, v, n, VIKING_HORN, 3, 0.008), HORN);
  }
};

// --- The three bags ----------------------------------------------------------------------------------------------------------

// A paper bag pulled over the head, its two bottom corners standing up at the ears and the edge between them sagging. It is
// torn off over the nose in a thick crumpled frill, with a hole for each eye.
const FRILL = [[-0.9, 0.02, 0.1], [-0.72, -0.02, 0.115], [-0.53, 0.0, 0.1], [-0.36, 0.01, 0.085], [-0.2, 0.0, 0.07], [0.17, 0.01, 0.065], [0.32, -0.01, 0.09], [0.5, 0.02, 0.095], [0.68, -0.02, 0.12], [0.88, 0.01, 0.105]];
const bag = ({ at, up, a, b, inner = GEAR, lid, deco }) => (x, v, n, ax, h, y, z) => {
  if (v > -0.5 && ax < 1.15) {
    const low = smooth(0.12, -0.2, v), c = smooth(0.8, -0.1, v), w = 0.76 + 0.2 * smooth(0.25, -0.25, v);
    const f = 0.8 - 0.4 * v - 0.62 * c * x * x - 0.05 * (1 - c) * cos(x * 4) + 0.05 * low + 0.045 * smooth(0.14, 0, abs(ax - w + 0.03)) + 0.012 * sin(x * 9 + v * 13) * (1 - low);
    const top = 0.8 + 0.34 * (ax / 0.76) ** 2, fall = -0.06 - 0.24 * smooth(0.12, 0.75, ax), hem = fall + 0.6 * clamp(f - n, 0, 0.25);
    const d = smax(smax(smax(ax - w, v - top, 0.06), hem - v, 0.02), smax(n - f, -0.04 - n, 0.03), 0.05);
    add(d * 0.72, GEAR);
    if (v < 0.15 && d < 0.3) for (const [a, b, r] of FRILL) if (abs(x - a) - r < dist() + 0.05) melt(egg(x - a, v - fall - b + 0.03, n - f + 0.02, r * 0.95, r * 1.35, r) * 0.8, 0.03, GEAR);
    if (d < 0.2 && n > 0.2) {
      const p = ax - at, q = v - up, e = disc(p, q, a, b);
      melt((hypot(e - 0.02, n - f) - 0.035) * 0.8, 0.04, GEAR);
      carve(max(e, f - 0.3 - n) * 0.8, 0.03, VISOR);
      lid(p, q, n - f, x);
    }
    deco(x, v, n - f, ax, d, fall);
    ears(ax, v, n, undefined, inner);
  }
};

const DINO = [0.12, 0.56, 0.1, 0.68, 0.18, 0.76, 0.28, 0.75, 0.39, 0.66, 0.69, 0.42, 0.54, 0.41, 0.52, 0.31, 0.39, 0.31, 0.37, 0.42, 0.27, 0.52, 0.12, 0.56];
const PLATES = [[0.31, 0.73, 0.45, 0.83, 0.41, 0.64], [0.43, 0.63, 0.59, 0.73, 0.54, 0.54], [0.56, 0.52, 0.71, 0.62, 0.66, 0.44]];
const HEART = [-0.15, 0.28, -0.3, 0.43, -0.26, 0.55, -0.15, 0.49, -0.04, 0.55, 0.0, 0.43, -0.15, 0.28];
const SUN = [[-0.26, 0.7, -0.29, 0.66], [-0.14, 0.64, -0.14, 0.61], [-0.03, 0.69, 0.0, 0.65]], CANDY = [[-0.45, 0.76, -0.35, 0.86, -0.35, 0.7], [-0.61, 0.72, -0.72, 0.64, -0.72, 0.8]];
const star = (p, q, r) => { const a = atan2(p, q), s = 2 * PI / 5, b = abs(a - s * Math.round(a / s)), t = hypot(p, q); return (t * cos(b) + 2 * t * sin(b) - r) / 2.24; };
const CREASES = [[-0.81, -0.12, -0.7, 0.14], [-0.62, -0.12, -0.54, 0.16], [-0.44, -0.1, -0.42, 0.1], [0.41, -0.1, 0.42, 0.1], [0.59, -0.12, 0.52, 0.16], [0.79, -0.12, 0.68, 0.14]];
const dinoBag = bag({
  at: 0.32, up: 0.12, a: 0.2, b: 0.13,
  lid: (p, q, f) => add(egg(p, q + 0.12, f + 0.14, 0.15, 0.09, 0.1), LID),
  deco: (x, v, n, ax, d, fall) => {
    if (dist() > 0.05 || n < -0.12) return;
    // Gray where the paper folds: under the holes, over the nose and between the bulges of the torn edge.
    const p = ax - 0.32, q = v - 0.13;
    let g = max(disc(p, q + 0.02, 0.27, 0.18), q - 0.03);
    if (v < 0.05) for (const [a, b, c, e] of CREASES) g = min(g, line(x, v - fall, a, b, c, e, 0.022));
    tint(GEAR, min(g, max(ax - 0.13, v - 0.06)), HORN);
    if (v < 0.2) return;
    let e = min(path(x, v, DINO, 0.025), hypot(x - 0.2, v - 0.67) - 0.032, path(x, v, HEART, 0.025), abs(star(x + 0.56, v - 0.4, 0.18)) - 0.022, abs(hypot(x + 0.14, v - 0.8) - 0.1) - 0.024, abs(hypot(x + 0.53, v - 0.74) - 0.08) - 0.024);
    for (const t of PLATES) e = min(e, poly(x, v, t));
    for (const t of CANDY) e = min(e, poly(x, v, t));
    for (const t of SUN) e = min(e, line(x, v, ...t, 0.024));
    tint(GEAR, e, MARK);
  },
});
// Dino Bag: a white one that a child drew a dinosaur, a heart and the sun on, over a dark dog with a pale muzzle and red cheeks.
const dino = (x, v, n, ax, h, y, z) => {
  if (v < 0 && n > 0.3) { tint(FUR, disc(x, v + 0.5, 0.27, 0.22), MUZZLE); tint(FUR, disc(ax - 0.47, v + 0.43, 0.16, 0.13) + 0.02 * sin(x * 31), EXTRA); }
  if (x < -0.4 && v < -0.5) tint(SUIT, min(line(x, v, -0.82, -0.62, -0.66, -0.74, 0.022), line(x, v, -0.68, -0.6, -0.8, -0.76, 0.022), line(x, v, -0.7, -0.82, -0.56, -0.92, 0.02), line(x, v, -0.58, -0.8, -0.68, -0.94, 0.02)), GEAR);
  dinoBag(x, v, n, ax, h, y, z);
};
// Popcorn Bag: striped in red and white, as are the sleeves.
const popcornBag = bag({
  at: 0.32, up: 0.13, a: 0.2, b: 0.125, inner: MARK,
  lid: (p, q, f) => { add(egg(p, q + 0.05, f + 0.11, 0.19, 0.11, 0.11), LID); tint(LID, abs(q + 0.07 - 0.03 * cos(p * 9)) - 0.013, EXTRA); },
  deco: (x, v) => { if (dist() < 0.06) tint(GEAR, 0.1 * cos((x + 0.015 * sin(v * 9)) * PI / 0.265 + PI / 2 + PI), MARK); },
});
const popcorn = (x, v, n, ax, h, y, z) => {
  if (v < -0.4) { const s = hypot(ax - 0.2, v + 0.75); tint(SUIT, 0.05 * sin(s * 42), MARK); }
  if (ax > 0.42 && v < 0 && v > -0.45) tint(FUR, disc((ax * 9 % 1) - 0.5, ((v + 2) * 8 % 1) - 0.5, 0.28), EXTRA);
  popcornBag(x, v, n, ax, h, y, z);
};
// Paper Bag: a plain brown one, with big wet black eyes behind the holes.
const paperBag = bag({
  at: 0.33, up: 0.13, a: 0.17, b: 0.2,
  lid: (p, q, f, x) => { add(egg(p, q, f + 0.14, 0.17, 0.2, 0.13), EYE); tint(EYE, min(disc(p + 0.03 * sign(x), q - 0.07, 0.05, 0.04), disc(p, q + 0.09, 0.05, 0.02)), IRIS); },
  deco: () => {},
});

// --- The three ladies ----------------------------------------------------------------------------------------------------------

// A lady's painted face for a mask over the muzzle: big round eyes with lashes, short brows, and hair parted on the left that
// rolls over to the right in one big wave.
const LADY_LEFT = over([-0.24, 0.84, 0.05, 0.07, -0.48, 0.76, 0.08, 0.15, -0.7, 0.52, 0.12, 0.15, -0.82, 0.24, 0.18, 0.12, -0.76, 0.0, 0.18, 0.09, -0.8, -0.18, 0.28, 0.03], 4);
const LADY_WAVE = over([-0.38, 0.74, 0.08, 0.05, -0.16, 0.86, 0.14, 0.15, 0.12, 0.8, 0.2, 0.19, 0.38, 0.77, 0.24, 0.16, 0.58, 0.86, 0.26, 0.1, 0.7, 1.02, 0.16, 0.03], 4);
const LADY_FALL = over([0.38, 0.78, 0.04, 0.12, 0.6, 0.62, 0.12, 0.18, 0.78, 0.42, 0.2, 0.17, 0.98, 0.26, 0.26, 0.08], 4);
const LADY_CURL = over([0.72, 0.3, 0.1, 0.08, 0.84, 0.1, 0.2, 0.1, 0.74, -0.06, 0.2, 0.085, 0.84, -0.24, 0.3, 0.02], 4);
const LADY_HEM = supple([0.06, -0.12, 0.74, 0.03, 0.26, -0.2, 0.74, 0.035, 0.48, -0.24, 0.64, 0.035, 0.68, -0.16, 0.48, 0.035, 0.84, -0.02, 0.26, 0.03]);
const hem = (ax) => -0.1 - 0.14 * sin(clamp(ax / 0.8) * 2.7);
const lady = (tone, face) => (x, v, n, ax, h, y, z) => {
  if (n > 0.1 && v > -0.35 && h < 0.5) {
    if (h < 0.25) tint(FUR, hem(ax) - v, GEAR);
    tint(GEAR, disc(ax - 0.38, v - 0.24, 0.27, 0.27), MARK);
    const p = ax - 0.37, q = v - 0.14 - 0.2 * p, s = 0.62 - 0.4 * p, e = disc(p, q, 0.225, 0.175);
    carve(max(e, s - 0.16 - n), 0.05, LID);
    add(smax(egg(p, q, n - s + 0.13, 0.255, 0.21, 0.2), e, 0.02), EYE);
    melt(hypot(e, n - s) - 0.028, 0.02, LID);
    for (const [a, b, c, d] of [[0.19, 0.07, 0.34, 0.14], [0.21, 0.0, 0.36, 0.02], [0.13, 0.13, 0.25, 0.26]]) melt(limb(p, q, n, a, b, s - 0.06, c, d, s - 0.12, 0.045, 0.012), 0.02, LID);
    melt(tress(ax, v, n, LADY_HEM, 0), 0.02, TRIM);
    if (dist() < 0.06) face(x, v, n, ax, h, p, q);
  }
  if (v > -0.35 && h < 0.6) {
    const lay = (d, i) => { if (d < dist()) add(d, tone ? tone(x, v, i) : HAIR); };
    lay(plate(max(-disc(x, v + 0.02, 0.7, 0.82), 0.25 - v), h, -0.05, 0.04), x < -0.2 ? 0 : 2);
    if (x < 0.1) lay(tress(x, v, n, LADY_LEFT, 2, 0.025), 0);
    lay(tress(x, v, n, LADY_CURL, 2), 3);
    lay(tress(x, v, n, LADY_FALL, 2, 0.028), 2);
    lay(tress(x, v, n, LADY_WAVE, 2, 0.028), 1);
  }
};
const brows = (ax, v) => tint(GEAR, poly(ax, v, [0.15, 0.5, 0.18, 0.59, 0.34, 0.63, 0.5, 0.59, 0.34, 0.56]), EXTRA);

// Space Masquerade: a silver mask, hair in all the colors of the rainbow and stars in its eyes.
const rainbow = (x, v, i) => {
  if (i === 0) return v > 0.36 ? HAIR : HORN;
  if (i === 1) return x - 0.8 * (v - 0.84) < 0.06 ? GEM : TOOTH;
  return i === 2 ? (x - 0.7 * (v - 0.5) < 0.72 ? TONGUE : EXTRA) : HORN;
};
const spaceMasquerade = lady(rainbow, (x, v, n, ax, h, p, q) => {
  tint(EYE, hypot(p, q) - 0.17, IRIS);
  tint(IRIS, max(q + 0.03 - 0.4 * p, hypot(p, q) - 0.17), TONGUE);
  tint(IRIS, star(p, q, 0.14), EYE); tint(TONGUE, star(p, q, 0.14), EYE);
  if (x > 0.5 && v < -0.4) tint(SUIT, disc((x * 8 % 1) - 0.5, ((v + 2) * 8 % 1) - 0.5, 0.25), EYE);
});

// Wolven Lady: a pale freckled face over blue fur, brown hair, eyes of blue steel, and something blue that drips from its mouth.
const wolvenLady = lady(null, (x, v, n, ax, h, p, q) => {
  brows(ax, v);
  tint(GEAR, min(hypot(ax - 0.15, v - 0.0), hypot(ax - 0.2, v + 0.08), hypot(ax - 0.1, v - 0.1)) - 0.018, EXTRA);
  tint(EYE, hypot(p, q) - 0.15, IRIS); tint(IRIS, hypot(p, q) - 0.065, VISOR);
  tint(IRIS, disc(p * sign(x) - 0.05, q - 0.06, 0.05, 0.035), EYE); tint(VISOR, disc(p * sign(x) - 0.05, q - 0.06, 0.05, 0.035), EYE);
});
const wolven = (x, v, n, ax, h, y, z) => {
  if (v < -0.35 && x > 0 && n > 0.2) {
    const d = min(poly(x, v, [0.08, -0.46, 0.3, -0.54, 0.6, -0.4, 0.5, -0.6, 0.34, -0.7, 0.12, -0.68]), line(x, v, 0.14, -0.5, 0.14, -0.84, 0.035), line(x, v, 0.29, -0.6, 0.29, -0.94, 0.05));
    if (d < 0.03 && (material() === FUR || material() === MUZZLE)) paint(d, TONGUE);
  }
  if (v > 0.45) tint(BODY, max(0.84 - z, -0.45 - n), GEM);
  wolvenLady(x, v, n, ax, h, y, z);
};

// Space Mistress: violet hair, a rosy face with a brown mask line, blue eyes, a golden nose and red lips.
const spaceMistress = lady(null, (x, v, n, ax, h, p, q) => {
  brows(ax, v);
  tint(EYE, hypot(p, q) - 0.135, IRIS); tint(IRIS, max(hypot(p, q) - 0.07), VISOR);
  for (const m of [IRIS, VISOR]) tint(m, min(disc(p * sign(x) + 0.05, q - 0.05, 0.05, 0.04), disc(p * sign(x) - 0.07, q + 0.06, 0.028)), EYE);
});
const mistress = (x, v, n, ax, h, y, z) => {
  if (n > 0.4 && v < -0.3) { const d = min(disc(ax - 0.05, v + 0.37, 0.08, 0.05), disc(x, v + 0.48, 0.11, 0.055)); if (d < 0 && material() !== NOSE) paint(d, GEM); }
  tint(FUR, disc(ax - 0.6, v + 0.28, 0.17, 0.1), HORN);
  spaceMistress(x, v, n, ax, h, y, z);
};

// --- The three with one eye -------------------------------------------------------------------------------------------------------

// One big eye in the middle of the forehead, and a mop of thin locks parted over it that falls down on both sides.
const MOP_LEFT = [
  [-0.08, 0.86, 0.02, 0.09, -0.44, 0.78, 0.05, 0.13, -0.74, 0.46, 0.12, 0.12, -0.84, 0.08, 0.24, 0.1, -0.78, -0.2, 0.24, 0.025],
  [-0.08, 0.85, 0.05, 0.09, -0.4, 0.68, 0.07, 0.12, -0.62, 0.34, 0.09, 0.11, -0.68, 0.02, 0.12, 0.08, -0.6, -0.26, 0.2, 0.02],
  [-0.06, 0.84, 0.08, 0.09, -0.32, 0.62, 0.09, 0.105, -0.48, 0.32, 0.09, 0.095, -0.5, 0.02, 0.09, 0.065, -0.4, -0.18, 0.12, 0.02],
  [-0.06, 0.82, 0.1, 0.08, -0.24, 0.62, 0.11, 0.085, -0.36, 0.4, 0.1, 0.075, -0.39, 0.14, 0.09, 0.05, -0.31, -0.04, 0.09, 0.015],
].map((p) => over(p));
const MOP_RIGHT = [
  [-0.1, 0.86, 0.04, 0.09, 0.34, 0.82, 0.06, 0.13, 0.7, 0.52, 0.1, 0.13, 0.82, 0.16, 0.2, 0.1, 0.76, -0.12, 0.2, 0.025],
  [-0.1, 0.85, 0.08, 0.09, 0.26, 0.76, 0.1, 0.12, 0.56, 0.5, 0.1, 0.115, 0.68, 0.18, 0.11, 0.08, 0.62, -0.08, 0.14, 0.02],
  [-0.1, 0.84, 0.11, 0.09, 0.16, 0.74, 0.13, 0.1, 0.42, 0.54, 0.12, 0.095, 0.54, 0.28, 0.1, 0.065, 0.5, 0.06, 0.09, 0.02],
  [-0.12, 0.82, 0.13, 0.08, 0.04, 0.74, 0.15, 0.08, 0.26, 0.62, 0.14, 0.07, 0.4, 0.44, 0.12, 0.02],
].map((p) => over(p));
const oneEye = (extra) => (x, v, n, ax, h, y, z) => {
  if (n > 0.2 && v > -0.1) {
    const q = v - 0.25, s = 0.72 - 0.5 * x * x - 0.18 * max(0, q), e = disc(x, q, 0.27, 0.205);
    carve(max(e, s - 0.14 - n), 0.05, LID);
    add(smax(egg(x, q, n - s + 0.12, 0.3, 0.25, 0.22), e, 0.02), EYE);
    melt(hypot(e - 0.02, n - s) - 0.055, 0.05, LID);
  }
  if (dist() < 0.06) extra(x, v, n, ax, h, y, z);   // only paint
  if (v > -0.35 && h < 0.5) {
    add(plate(max(-disc(x, v + 0.05, 0.68, 0.82), 0.1 - v), h, -0.05, 0.05), HAIR);
    for (const t of x < 0.15 ? MOP_LEFT : []) melt(tress(x, v, n, t, 3), 0.015, HAIR);
    if (x > -0.3) for (const t of MOP_RIGHT) melt(tress(x, v, n, t, 3), 0.015, HAIR);
  }
};
/** How far out on the jowls: 1 at their edge. */
const rim = (ax, v) => hypot(ax / 0.85, (v + 0.37) / 0.6);

// Necromancer: white hair, and black paint that runs from the ring round the eye over a bone-white face.
const NECRO = [[-0.18, 0.06, -0.3, -0.14, -0.34, -0.3, 0.03], [0.06, 0.02, 0.09, -0.12, 0.1, -0.14, 0.045], [-0.06, 0.02, -0.05, -0.08, -0.05, -0.09, 0.03], [0.22, 0.08, 0.36, -0.04, 0.5, -0.12, 0.035], [-0.04, -1, -0.05, -0.8, -0.05, -0.72, 0.055], [0.3, -1, 0.27, -0.76, 0.26, -0.64, 0.045]];
const necromancer = oneEye((x, v, n, ax, h, y, z) => {
  if (n > 0.2 && v > -0.1) tint(EYE, disc(x - 0.07, v - 0.26, 0.075), IRIS), tint(IRIS, disc(x - 0.07, v - 0.27, 0.04), LID), tint(EYE, v - 0.13 + 0.02 * sin(x * 30), LID);
  if (material() === FUR && n > 0.1) {
    let d = 9;
    for (const [a, b, c, e, f, g, r] of NECRO) d = min(d, line(x, v, a, b, c, e, r), line(x, v, c, e, f, g, r));
    const w = 0.03 * sin(x * 17) + 0.03 * sin(v * 21);
    d = min(d, disc(x + 0.34, v + 0.27, 0.12, 0.06), disc(x - 0.52, v + 0.14, 0.1, 0.06), max(disc(x + 0.46, v + 0.7, 0.28, 0.16) + w), disc(x - 0.7, v + 0.46, 0.13, 0.26) + w, disc(x + 0.78, v + 0.12, 0.1, 0.12) + w);
    paint(d, MARK);
  }
  if (v < -0.4) { const b = min(disc(ax - 0.72, v + 0.72, 0.12, 0.09), disc(ax - 0.5, v + 0.88, 0.1, 0.07), disc(ax - 0.88, v + 0.56, 0.07, 0.09)) + 0.03 * sin(x * 23 + v * 9); tint(SUIT, b, FUR); }
  ears(ax, v, n, GEM, MARK);
  badge(ax, v, n, (p, q) => hypot(p, q) - 0.24, MARK); if (ax > 1.02) tint(MARK, hypot(n - 0.04, v - 0.1) - 0.18, GEM);
});

// Savage: dark red hair, a pale skin, a blue eye that looks aside, and red scratches across the cheek.
const savage = oneEye((x, v, n, ax, h, y, z) => {
  if (n > 0.2 && v > -0.1) {
    const p = x - 0.1, q = v - 0.27;
    tint(EYE, disc(p, q, 0.105, 0.13), IRIS); tint(IRIS, disc(p, q, 0.055, 0.075), EXTRA);
    for (const m of [IRIS, EXTRA]) tint(m, disc(p + 0.03, q - 0.06, 0.028), EYE);
  }
  if (n > 0.1 && v < 0.1) {
    if (material() === FUR) paint(0.8 + 0.07 * sin(atan2(v + 0.37, x) * 17) - rim(ax, v), MARK);
    const d = min(path(x, v, [0.26, 0.04, 0.4, -0.1, 0.62, -0.24], 0.024), line(x, v, 0.48, 0.02, 0.34, -0.12, 0.024), line(x, v, 0.4, -0.22, 0.6, -0.12, 0.018));
    tint(FUR, d, TONGUE); tint(MARK, d, TONGUE);
  }
  if (x < -0.3 && v < -0.6) for (const m of [SUIT, PAW]) tint(m, min(line(x, v, -0.8, -0.66, -0.6, -0.86, 0.025), line(x, v, -0.6, -0.68, -0.78, -0.88, 0.025)), TONGUE);
  ears(ax, v, n, GEM, EXTRA);
});

// Icy Fright: hair of ice blue, an eye without a pupil that glitters, and a wavy stripe along the jowls.
const icyFright = oneEye((x, v, n, ax, h, y, z) => {
  if (v < 0.05 && n > 0.05) {
    const w = abs(rim(ax, v) - 0.84 + 0.05 * sin(atan2(v + 0.37, ax) * 13)), c = max(0, 0.16 - ax);
    if (material() === FUR) { paint(w - 0.13 + c, HAIR); paint(w - 0.065 + c, MARK); }
  }
  if (v < -0.4) tint(SUIT, abs(sin(ax * 11 + 1.5 * sin(v * 13))) * 0.1 - 0.035, HAIR);
  if (material() === PAD) paint(0.06 * sin((v - 0.1) * 30 + 2 * sin(n * 9)) + 0.03, HAIR);
});

const BARE = { wrinkles: false, eyes: false };

export const COSTUMES = {
  theclown: costume('The Clown', dog(clown, { wrinkles: false, muzzle: false, smile: false, eyes: { at: 0.36, up: 0.07, r: 0.145, deep: 0.54, open: 0.25, slant: 0.4, pupil: 0.045, skin: EXTRA, lid: 0.05 } })),
  stitchterrier: costume('Stitch Terrier', dog(stitch, { ...BARE, ears: false, smile: false, muzzle: false })),
  warcry: costume('Warcry', dog(viking, { wrinkles: false, eyes: { at: 0.35, up: 0.06, r: 0.18, open: 0.2, slant: 0.5, pupil: 0.1, lid: 0.06 } })),
  dinobag: costume('Dino Bag', dog(dino, { ...BARE, face: false })),
  popcornbag: costume('Popcorn Bag', dog(popcorn, { ...BARE, face: false })),
  paperbag: costume('Paper Bag', dog(paperBag, { ...BARE, face: false })),
  spacemasquerade: costume('Space Masquerade', dog(spaceMasquerade, BARE)),
  wolvenlady: costume('Wolven Lady', dog(wolven, BARE)),
  spacemistress: costume('Space Mistress', dog(mistress, BARE)),
  necromancer: costume('Necromancer', dog(necromancer, BARE)),
  savage: costume('Savage', dog(savage, BARE)),
  icyfright: costume('Icy Fright', dog(icyFright, BARE)),
};
