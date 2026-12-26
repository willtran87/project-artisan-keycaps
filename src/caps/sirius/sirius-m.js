// Costumes of Artkey's Sirius, group m: see sirius.js for the dog under them.

import {
  costume, dog, plate, brow, snout, BODY, VISOR, FUR, NOSE, PAD, SUIT, COLLAR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { begin, add, melt, carve, paint, dist, material, smax, smin, smooth, ball, disc, poly, line, rect, box, egg, limb, cap } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple, wave } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, round, sqrt, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** The ears of the block, as in the shared dog. */
const EAR = [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3];

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** On the outer side of the ear cups: how far from their middle, and 9 anywhere else. */
const onCup = (ax, v, n) => (ax > 0.98 ? hypot(v - 0.1, n - 0.04) : 9);

/** Soft patches, like the ones of a cow: above 0 inside. */
const blot = (x, v, n) => sin(x * 5.2 + 1.4 * sin(v * 4.1 + n * 2) + 0.7) * sin(v * 6.1 + 1.2 * sin(x * 3.3) + n * 3.4 + 0.5) - 0.18;

/** Moss: a heap of small knobs round a ball. */
const moss = (x, v, n, a, b, c, r) => { const d = ball(x - a, v - b, n - c, r); return d > 0.1 ? d : (d + 0.028 * sin(x * 44) * sin(v * 41 + 1) * sin(n * 43)) * 0.7; };

/** [x, v, radius] made into a place on the head, [x, v, n, radius]. */
const onHead = (list, up = 0.08) => list.map(([a, b, r]) => [a, b, 0.02 + up + 0.68 * sqrt(max(0, 1 - (a / 0.84) ** 2 - ((b - 0.14) / 0.76) ** 2)), r]);

/** Lines through [x, v, x, v, ...] in the picture. */
const trace = (x, v, p, r) => { let d = 9; for (let i = 0; i < p.length - 2; i += 2) d = min(d, line(x, v, p[i], p[i + 1], p[i + 2], p[i + 3], r)); return d; };

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Masked Spirit: all black and wet. A white mask lies on the crown, and under it a second mouth gapes across the forehead, with
// red gums, teeth and a huge tongue that hangs down over one eye.
const SPIRIT_MOUTH = [-0.74, 0.26, -0.68, 0.5, -0.4, 0.66, 0.1, 0.68, 0.52, 0.62, 0.76, 0.42, 0.78, 0.2, 0.62, 0.0, 0.2, -0.04, -0.3, 0.14];
const SPIRIT_TONGUE = [[-0.62, 0.32, 0.5, 0.1, -0.52, 0.5, 0.6, 0.15, -0.28, 0.52, 0.76, 0.2, -0.08, 0.28, 0.84, 0.21, 0.04, 0.04, 0.86, 0.2, 0.1, -0.02, 0.84, 0.17], [0.28, 0.48, 0.6, 0.14, 0.37, 0.3, 0.7, 0.2, 0.32, 0.1, 0.79, 0.22, 0.18, 0.0, 0.83, 0.19]].map((t) => supple(t));
const SPIRIT_GUM = supple([-0.7, 0.26, 0.48, 0.06, -0.62, 0.48, 0.52, 0.07, -0.2, 0.64, 0.6, 0.07, 0.24, 0.65, 0.62, 0.09, 0.52, 0.57, 0.58, 0.11, 0.73, 0.38, 0.46, 0.08]);
const maskedspirit = (x, v, n, ax, h) => {
  if (h < 0.5 && v > -0.35) {
    // The hood, with strands that run from under the mask down to the ear cups.
    const a = atan2(x, 1.0 - v), low = 0.1 - 0.5 * smooth(0.45, 0.85, ax), m = n > 0 ? poly(x, v, SPIRIT_MOUTH) : 9;
    melt(smax(h - 0.12 + 0.016 * sin(a * 26 + 2 * sin(v * 5)) * smooth(0.0, 0.25, m), (low - v) * 0.8, 0.08) * 0.85, 0.05, GEAR);
    if (m < 0.2) {
      melt(hypot(m - 0.02, h - 0.11) - 0.05, 0.05, GEAR);
      carve(max(m, -0.06 - h), 0.03, MARK); if (m < 0 && h < 0.04) paint(-1, MARK);
      add(wave(x, v, n, SPIRIT_GUM), HORN);
      for (const [p, q, r] of [[0.5, 0.45, 0.08], [0.62, 0.37, 0.085], [0.71, 0.25, 0.06], [-0.62, 0.24, 0.07], [-0.5, 0.2, 0.06], [0.6, 0.08, 0.065], [0.48, 0.04, 0.05]]) add(egg(x - p, v - q, h - 0.07, r, r * 1.2, 0.08), TOOTH);
    }
  }
  if (n > 0.2 && v < 0.9) { add(wave(x, v, n, SPIRIT_TONGUE[1]), TONGUE); melt(wave(x, v, n, SPIRIT_TONGUE[0]), 0.05, TONGUE); melt(egg(x - 0.14, v - 0.24, n - 0.7, 0.26, 0.26, 0.14), 0.05, TONGUE); }
  // The mask, which looks up.
  if (v < 0.35) return;
  const b = v - 0.9, c = n - 0.46, p = (x + 0.06) * 0.99 - b * 0.12, q = b * 0.85 - c * 0.5 + x * 0.1, m = c * 0.86 + b * 0.5;
  if (hypot(p, q, m) > 0.8) return;
  add(smax(disc(p, q, 0.58, 0.36), abs(m - 0.16 + 0.42 * p * p + 0.5 * q * q) - 0.05, 0.05) * 0.8, TOOTH);
  if (m > 0) {
    const e = disc(abs(p) - 0.27, q - 0.02 - 0.15 * (abs(p) - 0.27), 0.115, 0.06);
    carve(max(e, 0.11 - m), 0.02, IRIS); if (e < 0.01) paint(-1, IRIS);
    tint(disc(p, q + 0.05, 0.12, 0.035), TOOTH, EXTRA); tint(disc(p - 0.24, q - 0.17, 0.05, 0.03), TOOTH, EXTRA);
  }
};

// Hibiskeebs: two hibiscus flowers of cream resin for a hat, a big one and a smaller one, over both eyes of a black dog.
// Tiger stripes on the ear cups, and a paw print on their sides.
const hibiscus = (x, v, n, cx, cv, cn, R, tx, tv, turn, part, vein) => {
  let p = x - cx, q = v - cv, m = n - cn;
  if (hypot(p, q, m) > R * 1.25 + max(0, dist())) return;
  [p, m] = [p * cos(tx) - m * sin(tx), m * cos(tx) + p * sin(tx)]; [q, m] = [q * cos(tv) - m * sin(tv), m * cos(tv) + q * sin(tv)];
  const r = hypot(p, q), a = atan2(q, p) - turn, w = 2 * PI / 5, i = round(a / w), s = r / R;
  if (max(m - 0.52 * R, -0.27 * R - m, r - 1.05 * R) - 0.05 > max(0.02, dist() * 1.6)) return;   // nothing of it is that near
  for (let k = i - 1; k <= i + 1; k++) {
    // A petal: a fan with a round, wavy end; each lies with one side on the next.
    const b = a - k * w; if (abs(b) > 1.2) continue;
    const u = r * cos(b) - 0.6 * R, l = r * sin(b), t = atan2(l, u), rib = cos(b * 12), wavy = sin(t * 5 + 0.8 + k) * smooth(0.15, 0.4, hypot(u, l) / R);
    const up = R * (0.66 * s - 0.6 * s * s * s + 0.045 * rib * smooth(0.1, 0.5, s) * smooth(1.05, 0.7, s)) + 0.36 * l;
    const d = smax(smin(disc(u, l, 0.43 * R, 0.43 * R) - 0.04 * R * wavy, max(0.1 * R - r, abs(b) * r - 0.14 * R, r - 0.6 * R), 0.12), abs(m - up) - 0.05, 0.05) * 0.62;
    if (d < dist()) { add(d, part); paint(max(rib + 0.75, r - R * 0.7), vein); paint(r - R * 0.17, vein); }
  }
};
const hibiskeebs = (x, v, n, ax, h) => {
  const c = onCup(ax, v, n);
  if (ax > 0.8 && hypot(v - 0.1, n - 0.04) < 0.36) tint(-0.45 - sin(atan2(v - 0.1, n - 0.04) * 6 + 5 * ax), PAD, MARK);
  tint(c - 0.23, PAD, MARK);
  if (c < 0.24) { const p = n - 0.04, q = v - 0.1; tint(min(disc(p, q + 0.06, 0.085, 0.07), hypot(abs(p) - 0.045, q - 0.1) - 0.036, hypot(abs(p) - 0.125, q - 0.03) - 0.034), MARK, TOOTH); }
  if (v < -0.55) return;
  hibiscus(x, v, n, 0.5, 0.42, 0.5, 0.6, 0.25, 0.1, -1.75, HAIR, TRIM);
  hibiscus(x, v, n, -0.3, 0.48, 0.58, 0.78, -0.12, 0.12, -0.87, HAIR, TRIM);
  for (const [a, b, e, a1, b1, e1, k] of [[-0.3, 0.46, 0.62, -0.38, 0.92, 0.98, 1], [0.5, 0.4, 0.52, 0.62, 0.74, 0.84, 0.85]]) {
    add(limb(x, v, n, a, b, e, a1, b1, e1, 0.07 * k, 0.05 * k), TRIM);
    const d = egg(x - a1, v - b1, n - e1, 0.12 * k, 0.17 * k, 0.12 * k);
    add(d > 0.1 ? d : (d - 0.035 * sin((x - a1) * 42 / k) * sin((v - b1) * 42 / k + 1) - 0.01) * 0.6, HAIR);
  }
};

// Boogeyman: a sheet over the whole block, ears and all, with two round holes for the eyes and one that the muzzle sticks out of.
const GHOST_EAR = [0.86, 1.08, 0.72, 1.06, 0.32, 0.8, 0.3, 0.3, 0.9, 0.3, 0.92, 1.0], GHOST_HOLE = [-0.12, -0.02, 0.12, -0.02, 0.27, -0.2, 0.36, -0.52, 0.28, -0.62, -0.28, -0.62, -0.36, -0.52, -0.27, -0.2];
const boogeyman = (x, y, z) => {
  const far = hypot(x, y, z - 0.6) - 1.72;
  if (far > 0.25) return far;
  const ax = abs(x), v = y * 0.866 + (z - 0.55) * 0.5, n = (z - 0.55) * 0.866 - y * 0.5;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.26, 0, 1.0), n - 0.1, 0.14), GEAR);
  if (v > 0.2) melt(smax(poly(ax, v, GHOST_EAR) - 0.05, abs(n + 0.06) - 0.2 + 0.12 * (v - 0.3), 0.16) * 0.85, 0.16, GEAR);
  const h = brow(x, v, n), near = egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58);
  melt(h - 0.09, 0.3, GEAR);
  melt(near - 0.09, 0.25, GEAR);
  melt(egg(ax - 0.84, v - 0.08, n - 0.06, 0.25, 0.4, 0.34), 0.18, GEAR);
  melt(egg(ax - 0.66, v + 0.72, n, 0.36, 0.44, 0.38), 0.2, GEAR);
  melt(egg(x, v + 0.3, n - 0.5, 0.5, 0.46, 0.34), 0.2, GEAR);
  if (dist() > 0.15) return dist() - 0.04;
  // Folds: they fall from the ears, the brow and the corners of the hole.
  const fold = (a, b, c, d, r) => { const l = line(ax, v, a, b, c, d, 0); if (l < 0.2) add(dist() - r * smooth(0.13, 0, l), GEAR); };
  if (n > -0.1) {
    fold(0.42, -0.2, 0.36, -0.82, 0.045); fold(0.66, 0.0, 0.62, -0.7, 0.05); fold(0.84, 0.5, 0.88, -0.4, 0.04); fold(0.5, 0.86, 0.78, 0.42, 0.045); fold(0.1, -0.74, 0.14, -1.0, 0.035);
    fold(0.08, 0.2, 0.12, 0.42, 0.02);
  }
  if (n < 0.2) return dist() * 0.9;
  const eye = disc(ax - 0.41, v - 0.17, 0.195, 0.23);
  if (eye < 0.1) { carve(max(eye, 0.05 - h), 0.03, MARK); if (eye < 0.005) paint(-1, MARK); add(egg(ax - 0.4, v - 0.16, n - 0.6, 0.125, 0.125, 0.09), EYE); if (n > 0.5) { const p = x - 0.4 * (x > 0 ? 1 : -1), q = v - 0.16; tint(hypot(p, q) - 0.06, EYE, IRIS); if (hypot(p - 0.045, q - 0.045) < 0.034) paint(-1, TOOTH); } }
  const hole = poly(x, v, GHOST_HOLE) - 0.03;
  if (hole < 0.2) {
    carve(max(hole, 0.0 - min(near, h)), 0.03, MARK); if (hole < 0.0) paint(-1, MARK);
    const cloth = dist(), over = material();
    if (hole < 0.12) { begin(); add(max(near, hole), MARK); snout(x, v, n, ax); add(egg(x, v + 0.17 - 0.2 * ax, n - 0.82, 0.16, 0.1, 0.09), NOSE); const d = dist(), m = material(); begin(); add(cloth, over); add(max(d, hole - 0.03), m); }
  }
  return dist() * 0.9;
};

// Choco Milk and Moo Moo: the head of a cow for a hood. Its pink snout lies on the forehead, with horns, ears and small black
// eyes behind; one dark cheek and one white one hang down beside the dog's angry eyes.
const COW_EDGE = [0, 0.26, 0.3, 0.26, 0.56, 0.2, 0.6, -0.02, 0.98, 0.0, 1.0, 1.3, 0, 1.3];
const COW_HORN = supple([0.36, 0.86, 0.4, 0.12, 0.44, 1.02, 0.46, 0.105, 0.5, 1.12, 0.54, 0.07, 0.46, 1.2, 0.62, 0.02]);
const chocomilk = (x, v, n, ax, h) => {
  if (dist() < 0.08) {
    const spots = blot(x, v, n), c = onCup(ax, v, n);
    tint(-spots, SUIT, MARK);
    if (v > 0.25 && h > 0.05 && n > 0) tint(poly(ax, v, EAR) + 0.09, BODY, TONGUE);
    tint(-spots, BODY, MARK);
    tint(c - 0.25, PAD, MARK); tint(c - 0.11, MARK, PAD); if (c < 0.12) carve(max(abs(n - 0.04 - 0.3 * (v - 0.1)) - 0.02, 1.0 - ax), 0.02, MARK); }
  if (v < -0.6 && ax < 0.14) tint(ax - 0.13, COLLAR, EXTRA);
  if (v < -0.4 || h > 1) return;
  if (h < 0.5) {
    const e = poly(ax, v, COW_EDGE);
    melt(smax(h - 0.13, e, 0.08) * 0.9, 0.02, GEAR);
    melt(egg(ax - 0.76, v - 0.0, n - 0.42 + 0.3 * (ax - 0.76), 0.22, 0.32, 0.22), 0.1, GEAR);
  }
  if (n > -0.2 && v > 0.1) {
    // The snout, square and soft, with two slits.
    melt(egg(x, v - 0.6, n - 0.5, 0.46, 0.4, 0.36), 0.12, GEAR);
    const s = box(x, v - 0.45, n - 0.64 - 0.12 * (v - 0.45), 0.42, 0.265, 0.35, 0.22);
    melt(s, 0.05, TRIM);
    carve(egg((ax - 0.17) + 0.25 * (v - 0.49), v - 0.49, n - 1.0, 0.06, 0.135, 0.14), 0.03, TONGUE);
    add(egg(ax - 0.55, v - 0.7, h - 0.14, 0.075, 0.065, 0.06), IRIS); tint(hypot(x - 0.55 * (x > 0 ? 1 : -1) + 0.02, v - 0.73) - 0.026, IRIS, TOOTH);
  }
  if (v > 0.4) {
    // Ears: a bowl each, the left one dark.
    const p = (ax - 0.84) * 0.9 + (v - 0.76) * 0.44, q = (v - 0.76) * 0.9 - (ax - 0.84) * 0.44;
    melt(egg(p, q, n - 0.34, 0.25, 0.16, 0.12), 0.04, GEAR);
    carve(egg(p - 0.03, q, n - 0.47, 0.17, 0.095, 0.11), 0.03, TRIM);
  }
  // Dark patches: the cheek on the right, the ear and the horn on the left, one on the crown.
  if (material() === GEAR) tint(min(max(0.5 - x, v - 0.24 + 0.1 * sin(x * 9)), max(x + 0.42 + 0.1 * sin(v * 9), 0.62 - v), disc(x - 0.08 - 0.3 * (v - 0.96), v - 0.96, 0.2, 0.13)), GEAR, MARK);
  if (v > 0.6) add(wave(ax, v, n, COW_HORN), HORN);
};

// Honored One: a mop of white hair in fat locks that fall from the crown over the forehead and the temples. The eyes are shut,
// with long black lashes.
const HONOR_HAIR = [
  // The big one in the middle, then to its left, to its right, the temples, and the crown.
  [0.12, 1.0, 0.16, 0.17, -0.08, 0.84, 0.46, 0.21, -0.1, 0.54, 0.66, 0.22, 0.0, 0.28, 0.78, 0.15, 0.17, 0.02, 0.84, 0.02],
  [-0.02, 1.0, 0.08, 0.15, -0.38, 0.84, 0.34, 0.2, -0.5, 0.54, 0.54, 0.19, -0.42, 0.28, 0.68, 0.12, -0.24, 0.16, 0.8, 0.02],
  [-0.2, 0.96, 0.0, 0.15, -0.66, 0.7, 0.18, 0.18, -0.8, 0.4, 0.34, 0.16, -0.74, 0.14, 0.5, 0.1, -0.56, 0.04, 0.64, 0.02],
  [0.2, 1.0, 0.14, 0.15, 0.32, 0.84, 0.48, 0.19, 0.38, 0.56, 0.68, 0.18, 0.4, 0.32, 0.76, 0.12, 0.28, 0.14, 0.84, 0.02],
  [0.26, 0.98, 0.06, 0.15, 0.6, 0.76, 0.28, 0.2, 0.72, 0.48, 0.44, 0.18, 0.68, 0.24, 0.6, 0.12, 0.5, 0.1, 0.72, 0.02],
  [-0.5, 0.8, -0.02, 0.15, -0.86, 0.36, 0.14, 0.16, -0.93, 0.06, 0.28, 0.14, -0.88, -0.18, 0.42, 0.09, -0.74, -0.3, 0.52, 0.02],
  [0.5, 0.8, -0.02, 0.15, 0.84, 0.4, 0.16, 0.17, 0.92, 0.08, 0.3, 0.16, 0.88, -0.18, 0.44, 0.12, 0.72, -0.4, 0.54, 0.02],
  [-0.66, 0.7, 0.24, 0.1, -0.86, 0.6, 0.3, 0.08, -1.0, 0.64, 0.34, 0.015], [0.12, 0.96, 0.3, 0.12, 0.26, 1.06, 0.36, 0.1, 0.4, 0.98, 0.42, 0.07, 0.42, 0.86, 0.46, 0.02],
].map((t) => supple(t, 2));
const honoredone = (x, v, n, ax, h) => {
  { const c = onCup(ax, v, n); if (c < 0.24) carve(max(rect((v - 0.1) * 0.9 + (n - 0.04) * 0.44, (n - 0.04) * 0.9 - (v - 0.1) * 0.44, 0.16, 0.028), 1.01 - ax), 0.015, MARK); }
  if (n > 0.3 && v < 0.35 && v > -0.2) {
    // Lids like two halves of a bun, a line above and the lashes below.
    const p = ax - 0.38, low = -0.05 + 1.1 * p * p - 0.1 * p, d = max(min(abs(v - low) - 0.032, max(abs(v - 0.17 + 1.2 * p * p) - 0.02, -p)), abs(p) - 0.24);
    melt(egg(p, v - 0.05, n - 0.51, 0.24, 0.17, 0.22), 0.04, LID);
    melt(egg(p, v + 0.09, n - 0.5, 0.21, 0.09, 0.18), 0.04, LID);
    if (abs(p) < 0.26) { tint(d, LID, MARK); tint(d, FUR, MARK); }
  }
  if (v < -0.5 || h > 0.5) return;
  add(smax(h - 0.08, 0.34 - 0.5 * smooth(0.55, 0.9, ax) - v, 0.06), HAIR);
  for (const t of HONOR_HAIR) { const d = wave(x, v, n, t); melt(d > 0.1 ? d : d + 0.009 * sin(x * 30 + v * 14), 0.025, HAIR); }
};

// Medibot: a rescue robot that has lain in the woods. A thick red cross stands in a dome of dark blue glass between two beige
// shells; below lie a teal band and a nose of green glass. Two boxy hands with a steel point reach in from the cheeks, and
// vines grow over them.
const MEDI_LEAF = onHead([[0.62, 0.92, 0.5], [0.58, 0.79, 2.7], [0.73, 0.77, 0.7], [0.68, 0.64, 2.5], [0.82, 0.6, 0.6], [0.76, 0.48, 2.6], [0.88, 0.42, 0.9], [-0.66, 0.36, 2.4], [-0.52, 0.38, 0.7], [-0.92, 0.22, 2.2], [-0.62, -0.17, 0.3], [0.8, -0.2, 2.6]], 0.17);
const medibot = (x, v, n, ax, h) => {
  // Brown ears, dark within, and a teal cross on each ear cup.
  if (v > 0.35 && h > 0.05) { tint(-9, BODY, HORN); if (n > 0) tint(poly(ax, v, EAR) + 0.12, HORN, IRIS); }
  if (onCup(ax, v, n) < 0.36) { const a = n - 0.04, b = v - 0.1, p = a * 0.9 - b * 0.44, q = b * 0.9 + a * 0.44; tint(min(abs(p) - 0.05, max(abs(q) - 0.05, abs(p) - 0.22)), PAD, TONGUE); }
  // The teal cross in the fur of the right jowl.
  if (v < -0.4) { const a = x - 0.34, b = v + 0.64, p = a * 0.98 - b * 0.17, q = b * 0.98 + a * 0.17; tint(min(rect(p, q, 0.215, 0.07), rect(p, q, 0.07, 0.19)), FUR, TONGUE); }
  if (n > 0.3 && v < 0.2 && v > -0.5) { add(egg(x, v + 0.13 - 0.15 * ax, n - 0.8, 0.21, 0.125, 0.12), NOSE); tint(disc(x + 0.09, v + 0.08, 0.05, 0.028), NOSE, TOOTH); }
  if (v < -0.45 || h > 0.7) return;
  // The dark head under everything, which shows in the gaps.
  add(smax(h - 0.03, (-0.02 - 0.2 * smooth(0.35, 0.6, ax) - v) * 0.6, 0.04), IRIS);
  const arch = v > 0.6 ? disc(x, v - 0.6, 0.49, 0.43) : max(ax - 0.49, 0.31 - v);
  // Beige shells beside the dome, each with a teal line, and the teal band over the brow.
  add(plate(max(0.12 - arch, 0.27 - v), h, -0.05, 0.13, 0.07), GEAR);
  tint(line(ax, v, 0.72, 0.7, 0.68, 0.38, 0.032), GEAR, TONGUE);
  if (n > 0) {
    add(plate(rect(x, v - 0.13, 0.5, 0.095, 0.05), h, -0.05, 0.13, 0.05), TRIM);
    // The dome: a bulge of dark blue glass with a rolled clear rim. The cross stands in it, and light lies on it.
    const g = egg(x, v - 0.46, n - 0.12, 0.62, 0.62, 0.74);
    add(smax(g, arch, 0.04), MARK);
    const a = x - 0.01, b = v - 0.64, p = a * 0.985 + b * 0.17, q = b * 0.985 - a * 0.17;
    add(smax(min(rect(p, q, 0.275, 0.092, 0.02), rect(p, q, 0.092, 0.25, 0.02)), abs(g) - 0.055, 0.025), EXTRA);
    if (g < 0.1) tint(min(line(x, v, -0.36, 0.72, -0.24, 0.88, 0.036), line(x, v, -0.38, 0.5, -0.38, 0.62, 0.024), line(x, v, 0.37, 0.46, 0.36, 0.7, 0.024)), MARK, TOOTH);
    add(hypot(arch + 0.01, g) - 0.022 - 0.042 * smooth(0.46, 0.33, v), VISOR);
    tint(max(abs(v - 0.33) - 0.018, abs(x + 0.12) - 0.24), VISOR, TOOTH);
  }
  // The hands: a cuff, a dark joint, a square fist and a steel point, with a vine wound round them.
  if (n > 0 && v < 0.55) {
    const a = ax - 0.74, b = v - 0.05, p = a * 0.82 + b * 0.57, q = b * 0.82 - a * 0.57;
    add(box(p, q, n - 0.6, 0.15, 0.2, 0.19, 0.07), EYE);
    add(box(p + 0.18, q, n - 0.66, 0.06, 0.12, 0.12, 0.03), IRIS);
    add(box(p + 0.32, q, n - 0.7, 0.115, 0.165, 0.16, 0.045), EYE);
    tint(rect(p + 0.32, q - 0.01, 0.028, 0.075), EYE, TONGUE);
    add(limb(p, q, n, -0.43, 0, 0.74, -0.64, 0, 0.82, 0.085, 0.022), LID);
    add(hypot(p - 0.02 - 0.3 * q, rect(q, n - 0.6, 0.2, 0.19, 0.07)) - 0.044, HAIR);
  }
  if (n > 0) for (const [a, b, c, t] of MEDI_LEAF) { const p = x - a, q = v - b; if (hypot(p, q, n - c) < 0.35) add(egg(p * cos(t) + q * sin(t), q * cos(t) - p * sin(t), n - c, 0.12, 0.068, 0.06), HAIR); }
};

// Vivarium: a glass tank with a small fern in it takes the place of the forehead, between bunches of glass bottles. A blue lens in
// a square bronze frame lies over one eye and a clock over the other; clocks for ear cups too.
const VIVA_TUBES = [[-0.62, 0.5, 0.34, -0.64, 0.86, 0.3, 0.15], [-0.86, 0.36, 0.24, -0.88, 0.62, 0.2, 0.13], [0.6, 0.36, 0.56, 0.6, 0.62, 0.52, 0.14], [0.86, 0.3, 0.36, 0.86, 0.62, 0.3, 0.14], [0.66, 0.84, 0.24, 0.68, 0.96, 0.2, 0.15], [0.84, 0.02, 0.44, 0.84, 0.12, 0.44, 0.12]];
const VIVA_BELT = supple([0, -0.76, 0.62, 0.07, 0.24, -0.72, 0.6, 0.065, 0.5, -0.58, 0.5, 0.055, 0.74, -0.38, 0.34, 0.05]);
const VIVA_FERN = [[-0.12, 0.42, 0.1], [0.0, 0.4, 0.1], [0.13, 0.42, 0.09], [0.02, 0.54, 0.09], [-0.1, 0.62, 0.075], [0.06, 0.66, 0.085], [0.14, 0.76, 0.08], [0.0, 0.82, 0.07], [0.2, 0.62, 0.06], [-0.18, 0.74, 0.05]];
const VIVA_GLINT = [-0.11, 0.1, 0.12, 0.08, 0.04, -0.09, -0.07, -0.06];
const dial = (p, q, r, R, from) => { if (r < R) { const a = atan2(q, p); tint(max(abs(every12(a)) * r - 0.017, R * 0.72 - r), from, IRIS); tint(min(line(p, q, -0.02, 0, 0.55 * R, 0.0, 0.028), hypot(p, q) - 0.045), from, TONGUE); } };
const every12 = (a) => a - PI / 6 * round(a / (PI / 6));
const vivarium = (x, v, n, ax, h) => {
  const c = onCup(ax, v, n);
  tint(0.25 - hypot(v - 0.1, n - 0.04), PAD, TRIM); if (c < 0.26) { tint(0.22 - c, PAD, IRIS); dial((n - 0.04) * 0.3 + (v - 0.1) * 0.95, (n - 0.04) * 0.95 - (v - 0.1) * 0.3, c, 0.23, PAD); }
  // The belt with its stone.
  if (v < -0.2 && n > 0) { add(wave(ax, v, n, VIVA_BELT), TRIM); add(egg(x, v + 0.74, n - 0.6, 0.2, 0.15, 0.12), TRIM); add(egg(x, v + 0.74, n - 0.67, 0.14, 0.1, 0.09), HORN); }
  if (v < -0.45) return;
  if (h < 0.4) add(smax(h - 0.08, 0.2 - v, 0.06), VISOR);
  // The tank.
  const g = box(x, v - 0.64, n - 0.42, 0.41, 0.42, 0.4, 0.12);
  add(g, VISOR);
  if (g < 0.1) {
    const i = rect(x, v - 0.64, 0.31, 0.32, 0.08);
    carve(max(i, 0.44 - n), 0.03, MARK); if (i < 0 && n < 0.5) paint(-1, MARK);
    if (i < 0.02) for (const [a, b, r] of VIVA_FERN) add(moss(x, v, n, a, b, 0.6, r), GEM);
    if (i < 0.05) add(limb(x, v, n, 0.02, 0.4, 0.58, 0.06, 0.8, 0.6, 0.03), GEM);
    tint(max(abs(i - 0.03) - 0.013, 0.78 - n), VISOR, TOOTH);
  }
  if (ax > 0.3) {
    for (const t of VIVA_TUBES) if (t[0] * x > 0) add(limb(x, v, n, ...t), VISOR);
    if (x > 0) { add(egg(x - 0.68, v + 0.12, n - 0.5, 0.24, 0.16, 0.2), VISOR); add(hypot(hypot(x - 0.6, n - 0.54) - 0.14, v - 0.42) - 0.04, TRIM); }
    else add(hypot(hypot(x + 0.63, n - 0.32) - 0.15, v - 0.7) - 0.045, TRIM);
  }
  // Bronze knob on top.
  if (v > 0.8) { add(egg(x - 0.06, v - 1.08, n - 0.42, 0.12, 0.05, 0.12), TRIM); add(ball(x - 0.06, v - 1.14, n - 0.42, 0.075), TRIM); add(limb(x, v, n, 0.06, 1.14, 0.42, 0.06, 1.23, 0.42, 0.045, 0.015), TRIM); }
  if (n < 0.1) return;
  // The square lens.
  { const a = x + 0.52, b = v - 0.14, p = a * 0.99 - b * 0.12, q = b * 0.99 + a * 0.12, m = n - 0.66 - 0.35 * a, s = rect(p, q, 0.25, 0.25, 0.03);
    if (s < 0.4) { add(smax(s, abs(m) - 0.13, 0.03) * 0.9, TRIM); carve(max(rect(p, q, 0.17, 0.17, 0.01), 0.07 - m), 0.02, EXTRA); if (m < 0.1 && s < -0.06) paint(-1, EXTRA); tint(poly(p, q, VIVA_GLINT), EXTRA, TOOTH); } }
  // The clock.
  { const p = x - 0.43, q = v - 0.06, m = n - 0.76 + 0.25 * p, r = hypot(p, q);
    add(smax(r - 0.27, abs(m) - 0.08, 0.03) * 0.95, HAIR); add(hypot(r - 0.26, m - 0.06) - 0.055, TRIM); if (m > 0) dial(p, q, r, 0.21, HAIR); }
};

// Overgrown: a robot of grey stone with two round lamps of yellow glass for eyes. A ribbed lid stands open on its head, and out of
// it grow vines with white flowers. Red bricks show where the fur is gone.
const GROWN_VINES = [
  [0.1, 0.9, 0.36, 0.05, 0.04, 0.7, 0.62, 0.05, 0.12, 0.54, 0.72, 0.045, -0.02, 0.4, 0.76, 0.045, 0.04, 0.26, 0.8, 0.045, -0.06, 0.12, 0.84, 0.04, -0.02, -0.02, 0.84, 0.035, -0.14, -0.16, 0.8, 0.03],
  [-0.2, 0.88, 0.36, 0.05, -0.34, 0.7, 0.54, 0.05, -0.56, 0.56, 0.5, 0.045, -0.78, 0.4, 0.4, 0.045, -0.82, 0.12, 0.42, 0.045, -0.68, -0.08, 0.56, 0.045, -0.46, -0.18, 0.66, 0.04, -0.3, -0.2, 0.74, 0.03],
  [0.2, 0.88, 0.36, 0.05, 0.36, 0.78, 0.5, 0.05, 0.42, 0.62, 0.6, 0.05, 0.56, 0.6, 0.56, 0.045, 0.6, 0.72, 0.46, 0.035, 0.5, 0.76, 0.48, 0.025],
].map((t) => supple(t, 2));
const GROWN_LEAF = [[-0.5, 0.64, 0.5, 0.5], [-0.16, 0.6, 0.66, 2.4], [0.2, 0.62, 0.68, 0.4], [0.12, 0.34, 0.8, 0.6], [-0.12, 0.28, 0.82, 2.6], [-0.88, 0.28, 0.44, 1.2], [-0.7, 0.0, 0.6, 2.2], [0.3, 0.88, 0.46, 0.8], [-0.36, 0.86, 0.46, 2.2], [0.02, 0.84, 0.54, 1.4]];
const GROWN_MOSS = onHead([[-0.34, 0.8, 0.13], [-0.18, 0.86, 0.14], [0, 0.86, 0.14], [0.18, 0.86, 0.14], [0.34, 0.8, 0.12]], 0.06);
const bricks = (x, v) => { const row = round(v / 0.11), p = x / 0.17 + (row & 1) * 0.5; return min(0.055 - abs(v - row * 0.11), (0.5 - abs(p - round(p))) * 0.17) - 0.016; };
const overgrown = (x, v, n, ax, h) => {
  { const c = onCup(ax, v, n); tint(abs(c - 0.25) - 0.03, PAD, HORN); if (c < 0.2) carve(max(rect(v - 0.1, n - 0.04, 0.16, 0.03), 1.0 - ax), 0.015, MARK); }
  // Bricks under the chin and on the shoulders.
  if (v < -0.4) {
    const m = material(), b = bricks(x, v);
    if (m === FUR || m === COLLAR ? disc(x + 0.2, v + 0.8, 0.3, 0.13) < 0 : m === SUIT && ax > 0.4 && disc(ax - 0.76, v + 0.72, 0.16, 0.2) < 0) paint(-1, b > 0 ? EXTRA : MARK);
  }
  if (v < -0.35) return;
  if (h < 0.4) {
    add(smax(h - 0.05, max(0.02 - v, 0.2 * (0.5 - ax)), 0.05), GEAR);
    if (n > 0 && v > 0.35) carve(max(abs(every(ax - 0.72 + 0.4 * (v - 0.62), 3, 0.075)) - 0.018, abs(v - 0.62) - 0.1, abs(ax - 0.72 + 0.4 * (v - 0.62)) - 0.12, -h), 0.02, MARK);
  }
  if (n > 0 && v < 0.7) {
    // The lamps.
    const p = ax - 0.41, q = v - 0.12, m = n - 0.58 + 0.42 * p, r = hypot(p, q);
    if (r < 0.7) {
      const a = atan2(q, p);
      add(smax(r - 0.33, abs(m + 0.06) - 0.16, 0.05) * 0.9, GEAR);
      if (v > -0.05) add((hypot(r - 0.345, m - 0.08) - 0.06 + 0.012 * sin(a * 24)) * 0.85, HORN);
      add(hypot(max(abs(r - 0.255) - 0.025, 0), m - 0.12) - 0.045, TRIM);
      add(egg(p, q, m - 0.06, 0.235, 0.235, 0.16), VISOR);
      if (m > 0.1) { tint(0.07 - q - 0.4 * p * p, VISOR, LID); tint(disc(p + 0.02, q - 0.14, 0.085, 0.035), LID, TOOTH); }
    }
  }
  if (v > 0.5 && ax < 0.8) {
    // The lid stands up at the back of the head.
    const a = x + 0.08, b = v - 1.02, m = (n - 0.46) * 0.8 - b * 0.6, q = b * 0.8 + (n - 0.46) * 0.6, d = smax(disc(a, q, 0.46, 0.25), abs(m + 0.12 * a * a) - 0.06, 0.05);
    add(d > 0.1 ? d : (d + 0.014 * sin(q * 60)) * 0.85, BODY);
    if (n > 0) for (const [a, b, c, r] of GROWN_MOSS) add(moss(x, v, n, a, b, c, r), HAIR);
  }
  if (h > 0.4 || n < 0) return;
  for (const t of GROWN_VINES) add(wave(x, v, n, t), HAIR);
  for (const [a, b, c, t] of GROWN_LEAF) { const p = x - a, q = v - b; if (hypot(p, q, n - c) < 0.35) add(egg(p * cos(t) + q * sin(t), q * cos(t) - p * sin(t), n - c - 0.03, 0.1, 0.055, 0.04), HAIR); }
  if (v > 0.4) for (const [a, b, c, r] of [[-0.1, 0.76, 0.66, 0.15], [0.24, 0.82, 0.6, 0.13], [0.02, 0.98, 0.52, 0.11]]) {
    const p = x - a, q = v - b, m = n - c, l = hypot(p, q); if (hypot(l, m) > 0.4) continue;
    const t = atan2(q, p), w = 2 * PI / 5, u = t - w * round(t / w);
    add(egg(l * cos(u) - r * 0.6, l * sin(u), m - 0.03, r * 0.45, r * 0.33, 0.035), TOOTH); add(ball(p, q, m - 0.04, r * 0.27), GEM);
  }
};

// Royal Prophet, Dark Seer: a white cowl with a red hem that rises to a point, a cut stone under it, and a mask of golden thorns on
// blue over one side of the face. The open eye has a star in it; beside it sits a golden wing that rolls up, with a tassel. The
// reversed one is its mirror image, and the seer has no gold under its eye.
const PROPHET_IN = [0, 0.98, 0.32, 0.77, 0.7, 0.44, 0.84, 0.2, 1.4, 0.2, 1.4, 1.5, 0, 1.5];
const PROPHET_MASK = [0.44, 0.68, 0.28, 0.54, 0.18, 0.34, -0.04, 0.24, -0.18, 0.27, -0.36, 0.27, -0.54, 0.16, -0.62, -0.02, -0.66, -0.3, -0.78, -0.24, -0.9, 0.1, -0.84, 0.36, -0.6, 0.62, -0.3, 0.85, 0.0, 0.98, 0.3, 0.85];
const PROPHET_GOLD = [[0.46, 0.66, 0.28, 0.54, 0.18, 0.35, -0.04, 0.26, -0.18, 0.29, -0.36, 0.28, -0.54, 0.17, -0.63, -0.02, -0.68, -0.28, -0.8, -0.2, -0.88, 0.12], [-0.18, 0.29, -0.28, 0.5, -0.22, 0.68, -0.36, 0.78], [-0.28, 0.5, -0.12, 0.54], [0.28, 0.54, 0.26, 0.7], [0.18, 0.35, 0.12, 0.45], [-0.86, 0.24, -0.66, 0.02]];
const PROPHET_STAR = [-0.26, 0.3, -0.4, 0.42, -0.44, 0.64, -0.5, 0.47, -0.72, 0.52, -0.62, 0.36, -0.82, 0.24, -0.62, 0.22, -0.48, 0.24];
const PROPHET_WING = [
  [0.72, 0.26, 0.6, 0.09, 0.84, 0.46, 0.58, 0.085, 0.86, 0.72, 0.52, 0.065, 0.82, 0.96, 0.46, 0.015], [0.78, 0.24, 0.56, 0.08, 0.95, 0.46, 0.52, 0.08, 1.0, 0.66, 0.48, 0.06, 0.98, 0.84, 0.42, 0.015],
  [0.86, 0.22, 0.52, 0.07, 1.03, 0.4, 0.48, 0.07, 1.1, 0.58, 0.44, 0.015], [0.9, 0.18, 0.5, 0.06, 1.06, 0.28, 0.46, 0.06, 1.14, 0.42, 0.42, 0.015],
].map((t) => supple(t, 2));
const prophet = (side, bowl) => (x0, v, n, ax, h) => {
  const x = x0 * side;
  const skin = dist() < 0.08;   // what is only painted matters on the surface alone
  if (skin && ax > 0.7) { const r = hypot(v - 0.1, n - 0.04), a = atan2(v - 0.1, n - 0.04); if (r > 0.24) tint(-sin(a * 9), PAD, TRIM); const c = onCup(ax, v, n); tint(abs(c - 0.235) - 0.022, PAD, GEAR); tint(max(c - 0.2, 0.35 - abs(sin(a * 2 + 9 * c))), PAD, GEAR); }
  // A white beard, dark fur at the rim.
  if (skin && v < 0) {
    const r = hypot(x / 0.85, (v + 0.37) / 0.6), a = atan2(v + 0.2, x);
    if (v < -0.45) tint(ax - 0.25 - 0.02 * sin(v * 40), FUR, TOOTH);
    if (r > 0.6) { const f = 0.72 - r + 0.05 * sin(a * 22); tint(f, FUR, HORN); tint(max(f, 0.45 - sin(a * 14 + 3 * sin(r * 16)) * sin(r * 21)), HORN, GEAR); }
  }
  // The eye that the mask hides is only a dark hollow.
  if (x < 0 && abs(v) < 0.4 && n > 0.3) { carve(egg(x + 0.36, v - 0.05, n - 0.77, 0.28, 0.2, 0.15), 0.08, TONGUE); tint(disc(x + 0.37, v - 0.06, 0.26, 0.19), FUR, TONGUE); }
  if (v < -0.62 || h > 0.8) return;
  if (h < 0.6 && v > -0.2) {
    // The cowl.
    const e = poly(ax, v, PROPHET_IN), up = 0.14 + 0.12 * smooth(0.3, 0, ax);
    add(plate(max(e, ax - 1.0 + 0.1 * smooth(0.6, 1.1, v)), h, -0.05, up + 0.05 * smooth(-0.12, -0.02, e), 0.04) * 0.85, HAIR);
    if (e > -0.115) tint(-0.115 - e, HAIR, TRIM); else if (dist() < 0.05 && h < 0.4) carve(max(abs(every(e + 0.32, 3, 0.11)) - 0.014, up - 0.03 - h, h - up - 0.02), 0.03);
  }
  if (n < 0) return;
  // The mask.
  if (v < 1 && h < 0.4 && x < 0.7) {
    const m = poly(x, v, PROPHET_MASK);
    add(plate(m, h, -0.05, 0.07), MARK);
    if (m < 0.2 && h < 0.3) {
      let g = 9; for (const t of PROPHET_GOLD) g = min(g, trace(x, v, t, 0));
      add(hypot(g, h - 0.08) - 0.036 - 0.024 * smooth(0.0, -0.2, x) * smooth(0.36, 0.3, v), GEAR);
      add(plate(poly(x, v, PROPHET_STAR), h, 0, 0.12), GEAR);
    }
  }
  // The stone, cut to a flat table.
  if (v > 0.4) { const p = abs(x), q = abs(v - 0.7), l = (p / 0.17 + q / 0.23 - 1) * 0.136; add(max(l, h - 0.3, h - 0.17 + l * 1.1, -h) * 0.75, GEM); if (l > -0.09) tint(x * (v - 0.7), GEM, EXTRA); }
  // The open eye: a star, a golden bowl under it, a black brow over it.
  if (x > 0 && v < 0.55 && v > -0.3) {
    const p = x - 0.38, q = v - 0.05; tint(max(abs(p), abs(q)) + 0.6 * min(abs(p), abs(q)) * 3 - 0.075, IRIS, VISOR);
    const a = atan2(q, p), r = hypot(p * 0.95, q);
    add(max(hypot(r - 0.235, n - 0.6 + 0.3 * p) - 0.05 - 0.02 * smooth(0.5, 1, -sin(a)), v - 0.04 - 0.3 * abs(p)), bowl);
    for (let i = 0; i < 3; i++) add(limb(x, v, h, 0.2 + 0.09 * i, 0.31 + 0.03 * i, 0.07, 0.44 + 0.1 * i, 0.47 - 0.02 * i, 0.07, 0.065, 0.02), HORN);
  }
  // The wing: a roll, four feathers that sweep up from it, and the tassel under it.
  if (x > 0.4) {
    for (const t of PROPHET_WING) add(wave(x, v, n, t), GEAR);
    const p = x - 0.8, q = v - 0.12, r = hypot(p, q), a = atan2(q, p);
    if (r < 0.4) { add(smax(r - 0.2, abs(n - 0.56) - 0.07, 0.04), GEAR); carve(max(abs(sin(r * 20 + a / 2)) * 0.05 - 0.012, 0.6 - n, r - 0.17), 0.02); }
    tassel(x - 0.74, v + 0.02, n - 0.5);
  }
  if (x < -0.5) { add(box(x + 0.9, v - 0.18, n - 0.36, 0.07, 0.12, 0.1, 0.03), GEAR); tassel(x + 0.94, v - 0.12, n - 0.34, 0.6); }
};
/** A tassel of cloth folds that hangs from its middle, with a colored hem. */
const tassel = (p, q, m, wide = 1) => {
  if (q > 0.1 || q < -0.6) return;
  const w = (0.07 - 0.42 * q) * wide, d = smax(max(abs(p + 0.12 * q) - w, q, -0.4 - q), abs(m - 0.03 * cos(p / w * 9)) - 0.06, 0.03) * 0.75;
  if (d < dist()) { add(d, HAIR); paint(q + 0.29, TRIM); }
};

const PROPHET = { wrinkles: false, eyes: { one: 1, r: 0.2, up: 0.05, at: 0.38, open: 0.6, slant: 0.1, pupil: 0.125, lid: 0.045 } };

export const COSTUMES = {
  maskedspirit: costume('Masked Spirit', dog(maskedspirit, { wrinkles: false, eyes: false })),
  hibiskeebs: costume('Hibiskeebs', dog(hibiskeebs, { wrinkles: false, eyes: false })),
  boogeyman: costume('Boogeyman', boogeyman),
  chocomilk: costume(['Choco Milk', 'Moo Moo'], dog(chocomilk, { wrinkles: false, eyes: { r: 0.19, up: 0.03, at: 0.38, open: 0.25, slant: 0.35, pupil: 0.09, lid: 0.065 } })),
  honoredone: costume('Honored One', dog(honoredone, { wrinkles: false, eyes: false })),
  medibot: costume('Medibot', dog(medibot, { wrinkles: false, eyes: false, nose: false })),
  vivarium: costume('Vivarium', dog(vivarium, { wrinkles: false, eyes: false })),
  overgrown: costume('Overgrown', dog(overgrown, { wrinkles: false, eyes: false })),
  royalprophet: costume('Royal Prophet', dog(prophet(1, GEAR), PROPHET)),
  reversedroyalprophetauction: costume('Reversed Royal Prophet (auction)', dog(prophet(-1, GEAR), { ...PROPHET, eyes: { ...PROPHET.eyes, one: -1 } })),
  darkseerauction: costume('Dark Seer (auction)', dog(prophet(1, HORN), PROPHET)),
};
