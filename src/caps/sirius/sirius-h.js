// Costumes of Artkey's Sirius, group h: see sirius.js for the dog under them.

import {
  costume, dog, plate, FUR, MUZZLE, NOSE, PAD, PAW, EYE, IRIS, LID, VISOR, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, material, disc, poly, line, egg, ball, box, limb, smax, smin, smooth } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple, wave } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, sign, round, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** A ring painted on the ear cups, seen from the side: R across its middle, t wide. */
const badge = (ax, v, n, R, t, part) => { if (ax > 0.98) tint(abs(hypot(v - 0.1, n - 0.04) - R) - t, PAD, part); };

/** The ragged rim of the jowls, from r0 outwards (1 is the edge), in another color; it runs out on the cheeks. */
const beard = (x, v, r0, part) => { if (v < 0.1) { const r = hypot(x / 0.85, (v + 0.37) / 0.6); if (r > r0 - 0.1) tint(r0 - r + max(0, v + 0.2) + 0.06 * sin(atan2(v + 0.2, x) * 22), FUR, part); } };

/**
 * A flower that faces the player, its middle at [cx, cv, cn] and R big. A ring of petals: how many, how far out, long, wide,
 * how high, how steep they rise to the tip, turned by, part.
 */
const bloom = (x, v, n, cx, cv, cn, R, rings) => {
  const p = (x - cx) / R, q = (v - cv) / R, m = (n - cn) / R, r = hypot(p, q);
  if (r > 1.6 || m > 1.1 || m < -1) return;
  const a = atan2(q, p);
  for (const [k, out, long, wide, high, rise, turn, part] of rings) {
    const w = 2 * PI / k, b = a - turn - w * round((a - turn) / w), u = r * cos(b) - out, s = r * sin(b);
    add(egg(u, s, m - high - rise * u - 0.5 * s * s, long, wide, 0.11) * R * 0.85, part);
  }
};

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Fire Fang: a low round cap, black with orange rings like cut wood, an amber stone on its front and a thick black band.
// Heavy black brows, white rings in the eyes, white fur at the temples.
const FIRE_BROW = [0.07, 0.11, 0.3, 0.2, 0.7, 0.26, 0.74, 0.37, 0.42, 0.38, 0.1, 0.27];
const firefang = (x, v, n, ax, h, y) => {
  badge(ax, v, n, 0, 0.2, MARK);
  if (v < -0.12) { const r = hypot(x / 0.85, (v + 0.37) / 0.6); if (r > 0.68 && ax > 0.36) tint(0.6 - sin(atan2(v + 0.3, ax) * 13 + 4 * sin(r * 13)), FUR, HAIR); }
  if (v > 0.2) {
    const m = n + 0.22 * x * x + 0.45 * (v - 0.56);
    const fan = x < -0.56 ? sin(atan2(v - 0.56, -0.42 - x) * 17) : 0;
    add(smax(box(x, v - 0.78, m - 0.1, 0.97, 0.32, 0.64, 0.16), max(-0.3 - m, y - 0.96), 0.05) * 0.85 - 0.02 * fan, GEAR);
    // Rings round the stone, whorls on both sides of them, and the pale block of grain.
    const a = hypot(x + 0.16, v - 0.81), b = hypot(x - 0.8, v - 0.66), c = hypot(x - 0.3, v - 0.62);
    if (m > -0.2) {
      if (x > 0.14 && x < 0.47) tint(sin(c * 48), GEAR, EXTRA);
      else tint((x < 0.14 ? abs(abs(a - 0.36) - 0.1) : abs(abs(b - 0.26) - 0.1)) - 0.045, GEAR, MARK);
      if (x < -0.56) tint(-0.5 - fan, GEAR, MARK);
    }
    carve(max(min(abs(x - 0.14), abs(x - 0.47)) - 0.02, 0.68 - m), 0.03);
    add(egg(x + 0.16, v - 0.81, m - 0.72, 0.18, 0.17, 0.11), GEM);
    const w = v - 0.53 - 0.04 * x * x;
    add(smax(box(x, w, m - 0.1, 1.02, 0.085, 0.8, 0.07), max(-0.3 - m, y - 0.98), 0.05) * 0.85 + 0.01 * sin(w * 75 + 2 * sin(x * 5)), TRIM);
    if (n > 0.2) add(limb(x, v, n, 0.36, 0.48, 0.72, 0.31, 0.32, 0.74, 0.07, 0.015), TOOTH);
  }
  if (n > 0.1 && v > -0.2 && v < 0.5) {
    add(plate(poly(ax, v, FIRE_BROW), h, -0.05, 0.1), NOSE);
    const r = hypot(ax - 0.36, v - 0.05);
    tint(min(abs(r - 0.08) - 0.016, abs(r - 0.145) - 0.016, r - 0.03), EYE, IRIS);
    for (let i = 0; i < 3; i++) add(limb(ax, v, n, 0.74, 0.32 - 0.13 * i, 0.34, 0.92, 0.2 - 0.14 * i, 0.4, 0.07, 0.015), HAIR);
  }
};

// Flora Fae: a rose as big as half the head, a smaller one beside it, on dark pink petals that hang over one eye. The
// other eye looks out over a pale green leaf.
const ROSE = [[6, 0.86, 0.4, 0.46, -0.34, -0.4, 0.1, TRIM], [5, 0.6, 0.38, 0.44, -0.08, -0.15, 0.3, GEAR], [5, 0.4, 0.28, 0.33, 0.1, 0.3, 0.95, GEAR], [5, 0.2, 0.17, 0.17, 0.2, 0.5, 0.3, HAIR]];
const FAE_LEAF = [[0.84, 0.12, 0.42, 0.1, 0.6, -0.02, 0.62, 0.11, 0.42, -0.08, 0.72, 0.07, 0.36, -0.24, 0.74, 0.015], [0.8, 0.06, 0.5, 0.09, 0.7, -0.12, 0.6, 0.07, 0.62, -0.26, 0.62, 0.015],
  [-0.78, 0.1, 0.45, 0.09, -0.84, -0.1, 0.46, 0.08, -0.76, -0.32, 0.5, 0.015], [-0.86, 0.1, 0.36, 0.08, -0.98, -0.08, 0.36, 0.06, -0.98, -0.26, 0.4, 0.015]].map((t) => supple(t));
const florafae = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.045, HAIR);
  if (v > -0.45 && n > 0) for (const l of FAE_LEAF) add(wave(x, v, n, l), EXTRA);
  if (v < -0.1 || h > 0.75) return;
  // The dark petals under the roses, all round the head.
  if (v > 0.2 && h < 0.4) add(smax(h - 0.12 - 0.05 * sin(atan2(x, n) * 6) * smooth(-0.1, 0.2, n), 0.4 - 0.2 * smooth(0.3, -0.3, x) - v, 0.08) * 0.8, TRIM);
  for (const [a, b, c, l, w, t] of [[-0.24, 0.2, 0.66, 0.26, 0.17, 0.12], [0.78, 0.84, 0.1, 0.26, 0.34, 0.16], [0.84, 0.44, 0.24, 0.2, 0.3, 0.16], [-0.72, 0.86, 0.1, 0.3, 0.26, 0.16]])
    add(egg(x - a, v - b, n - c, l, w, t), TRIM);
  add(egg(x + 0.5, v - 0.14, n - 0.56 - 0.3 * (x + 0.5), 0.27, 0.19, 0.12) * 0.9, GEAR);
  bloom(x, v, n, -0.32, 0.6, 0.66, 0.56, ROSE);
  bloom(x, v, n, 0.52, 0.62, 0.6, 0.38, ROSE);
  for (const [a, b, c, r] of [[-0.32, 0.6, 0.79, 0.08], [0.52, 0.62, 0.69, 0.055]]) add(ball(x - a, v - b, n - c, r) + 0.012 * sin(atan2(v - b, x - a) * 6), GEM);
};

// Silkwing: two white wings for brows that sweep from the nose up over the ears, ribbed pink below, and round eyes full of
// glitter. Fluffy hair combed back between them.
const SILK_WING = [0.07, 0.02, 0.08, 0.24, 0.2, 0.44, 0.44, 0.56, 0.72, 0.68, 0.92, 0.88, 1.05, 1.07, 1.06, 0.78, 1.0, 0.46, 0.78, 0.29, 0.5, 0.27, 0.28, 0.24, 0.16, 0.1];
const SILK_RIM = supple([0.09, 0.0, 0.78, 0.045, 0.09, 0.24, 0.8, 0.06, 0.24, 0.45, 0.74, 0.065, 0.5, 0.57, 0.6, 0.065, 0.76, 0.7, 0.42, 0.06, 0.94, 0.88, 0.24, 0.05, 1.05, 1.07, 0.12, 0.02]);
const SILK_HAIR = [[0.0, 0.3, 0.66, 0.1, 0.03, 0.62, 0.58, 0.2, -0.04, 0.88, 0.36, 0.18, 0.08, 1.08, 0.16, 0.04], [-0.06, 0.4, 0.62, 0.1, -0.26, 0.66, 0.5, 0.2, -0.34, 0.9, 0.26, 0.15, -0.26, 1.06, 0.12, 0.04], [0.08, 0.4, 0.62, 0.1, 0.3, 0.66, 0.5, 0.2, 0.36, 0.9, 0.24, 0.15, 0.5, 1.04, 0.1, 0.04],
  [-0.2, 0.5, 0.52, 0.1, -0.52, 0.68, 0.36, 0.2, -0.7, 0.92, 0.1, 0.05], [0.22, 0.5, 0.52, 0.1, 0.54, 0.7, 0.34, 0.2, 0.76, 0.9, 0.1, 0.05]].map((t) => supple(t, 2));
const silkwing = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.05, TRIM); badge(ax, v, n, 0, 0.09, TRIM);
  if (v > 0.2 && h < 0.4) for (const l of SILK_HAIR) { const d = wave(x, v, n, l); add(d > 0.1 ? d : d + 0.01 * sin(x * 34 + v * 16), HAIR); }
  if (n < -0.2 || v < -0.25) return;
  carve(egg(ax - 0.43, v - 0.03, n - 0.66, 0.3, 0.27, 0.18), 0.05, LID);
  add(egg(ax - 0.43, v - 0.03, n - 0.48, 0.25, 0.225, 0.19), GEM);
  const f = sin(x * 29 + v * 19 + 2 * sin(v * 23)) * sin(v * 31 - x * 11 + 1.5 * sin(x * 17));
  tint(0.45 - f, GEM, TONGUE); tint(0.45 + f, GEM, EXTRA);
  const top = 0.78 - 0.18 * ax - 0.42 * ax * ax, w = poly(ax, v, SILK_WING);
  add(smax(w, max(n - top, top - 0.24 - n), 0.03) * 0.8 + 0.014 * sin(ax * 52 + v * 8), GEAR);
  add(wave(ax, v, n, SILK_RIM), HORN);
};

// Dearie Deer: antlers, a white lock that curls over the forehead, a wreath of leaves and pink flowers, and a deer's ears
// at the temples.
const DEER_ANTLER = [[0.42, 0.7, 0.36, 0.11, 0.58, 0.92, 0.36, 0.1, 0.82, 1.0, 0.34, 0.085, 0.9, 1.14, 0.34, 0.05], [0.56, 0.9, 0.36, 0.09, 0.6, 1.06, 0.42, 0.07, 0.56, 1.18, 0.46, 0.035], [0.82, 0.99, 0.34, 0.07, 0.96, 0.99, 0.36, 0.05, 1.04, 1.04, 0.38, 0.025]].map((t) => supple(t, 2));
const DEER_LOCK = [[-0.1, 1.0, 0.1, 0.17, 0.14, 0.94, 0.38, 0.21, 0.3, 0.72, 0.52, 0.2, 0.26, 0.52, 0.64, 0.13, 0.12, 0.42, 0.7, 0.03], [-0.3, 0.98, 0.08, 0.16, -0.16, 0.84, 0.38, 0.19, -0.2, 0.62, 0.56, 0.14, -0.36, 0.48, 0.58, 0.04],
  [0.62, 0.86, 0.1, 0.14, 0.62, 0.68, 0.34, 0.12, 0.7, 0.44, 0.38, 0.04], [-0.5, 0.86, 0.1, 0.16, -0.58, 0.7, 0.32, 0.13, -0.72, 0.46, 0.36, 0.04]].map((t) => supple(t, 2));
const PETALS = [[5, 0.62, 0.42, 0.38, 0, 0.3, 0.3, GEAR]];
const DEER_LEAF = [[-0.1, 0.42, -0.34, 0.3], [0.0, 0.4, 0.1, 0.62], [0.06, 0.36, 0.26, 0.3], [-0.64, 0.38, -0.78, 0.24], [0.12, 0.46, 0.2, 0.62]];
const deariedeer = (x, v, n, ax, h) => {
  beard(x, v, 0.82, MARK);
  badge(ax, v, n, 0.2, 0.05, MARK);
  // The ears: a bowl with a tuft in it.
  if (ax > 0.55 && v > -0.2 && v < 0.8) {
    const p = (ax - 0.9) * 0.88 + (v - 0.34) * 0.47, q = (v - 0.34) * 0.88 - (ax - 0.9) * 0.47, w = 0.15 * (1 - 0.6 * smooth(0, 0.32, p));
    add(egg(p, q, n - 0.4, 0.3, w, 0.1), HORN);
    carve(egg(p + 0.02, q, n - 0.52, 0.24, w * 0.7, 0.12), 0.03, TONGUE);
    add(limb(p, q, n, -0.2, -0.05, 0.46, 0.1, -0.03, 0.47, 0.05, 0.015), HAIR);
  }
  if (v < 0.1 || h > 0.9) return;
  if (ax > 0.2) for (const t of DEER_ANTLER) melt(wave(ax, v, n, t), 0.05, HORN);
  if (h < 0.5) for (const t of DEER_LOCK) { const d = wave(x, v, n, t); add(d > 0.1 ? d : d + 0.01 * sin(x * 26 + v * 26), HAIR); }
  if (n < 0.2 || h > 0.45 || v > 0.8) return;
  for (const [a, b, c, d] of DEER_LEAF) {
    const l = hypot(c - a, d - b), p = ((x - a) * (c - a) + (v - b) * (d - b)) / l, q = ((v - b) * (c - a) - (x - a) * (d - b)) / l;
    add(smax(disc(p - l / 2, q, l * 0.62, 0.085), abs(h - 0.12 - 0.4 * abs(q)) - 0.04, 0.03) * 0.8, EXTRA);
  }
  for (const [a, b, c, r] of [[-0.29, 0.45, 0.72, 0.2], [-0.62, 0.36, 0.56, 0.17], [0.46, 0.46, 0.66, 0.2], [0.72, 0.32, 0.5, 0.15]]) { bloom(x, v, n, a, b, c, r, PETALS); add(ball(x - a, v - b, n - c - 0.02, r * 0.26), GEM); }
};

// War Beast: an orc. Black braids run back to a knot of hair, three red scars cross the green forehead, one eye glows
// under its brow, the other is stitched shut. Yellow tusks stand at the temples between bound plaits.
const BEAST_TUSK = supple([0.86, -0.02, 0.42, 0.08, 0.96, 0.22, 0.38, 0.1, 0.98, 0.46, 0.34, 0.075, 1.12, 0.74, 0.3, 0.015]);
const warbeast = (x, v, n, ax, h) => {
  if (v > 0.1 && h < 0.4) {
    // Hair, with grooves that run to the knot.
    const hx = x - 0.08, a = atan2(hx, 1.02 - v), line0 = 0.64 - 0.75 * smooth(0.5, 0.86, ax);
    add(smax(h - 0.09 + 0.022 * sin(a * 30) * smooth(0, 0.3, hypot(hx, v - 1.0)), line0 - v, 0.06) * 0.8, HAIR);
    if (v > 0.8) add(egg(x - 0.1, v - 1.03, n - 0.24, 0.23, 0.19, 0.24) + 0.016 * sin(x * 34 + v * 24), HAIR);
  }
  if (n > -0.1) {
    add(wave(ax, v, n, BEAST_TUSK), HORN);
    if (ax > 0.5) {
      add(limb(ax, v, n, 0.8, 0.28, 0.46, 0.8, -0.34, 0.5, 0.075) + 0.012 * sin(v * 52), TRIM);
      add(limb(ax, v, n, 0.8, -0.16, 0.51, 0.8, -0.34, 0.52, 0.09) + 0.012 * sin(v * 60), EXTRA);
      add(limb(ax, v, n, 0.78, 0.22, 0.48, 0.96, 0.28, 0.42, 0.075) + 0.012 * sin(ax * 60), EXTRA);
    }
  }
  if (n < 0.2 || v > 0.75 || v < -0.6) return;
  // Green forehead with folds, and the scars.
  if (v > 0.15) {
    melt(smax(h - 0.035, 0.15 - v, 0.05), 0.04, GEAR);
    for (const w of [0.4, 0.52]) carve(max(hypot(v - w - 0.05 * cos(ax * 6), h - 0.05) - 0.022, ax - 0.55), 0.04);
    for (const [a, b] of [[-0.2, -0.13], [0.02, 0.02], [0.26, 0.17]]) tint(line(x, v, a, 0.62, b, 0.4, 0.06), GEAR, MARK);
  }
  // Brows like two clubs; the right eye is only a fold under stitches.
  add(smax(egg(ax - 0.4, v - 0.24 - 0.2 * (ax - 0.4), n - 0.6 + 0.35 * (ax - 0.4), 0.32, 0.15, 0.2), 0.0 - ax, 0.03) * 0.9, LID);
  if (x > 0) {
    add(egg(x - 0.4, v + 0.01, n - 0.56, 0.27, 0.15, 0.17), PAW);
    for (const [a, b, c] of [[0.5, 0.36, 0.72], [0.52, 0.24, 0.76], [0.48, 0.09, 0.72]]) add(limb(x, v, n, a, b, c, a + 0.17, b + 0.03, c - 0.1, 0.04), EXTRA);
  }
  // White tufts at the corners of the mouth.
  tint(max(disc(ax - 0.53, v + 0.27, 0.19, 0.15), -0.35 - sin((ax * 0.8 - v) * 36)), FUR, TOOTH);
  add(ball(ax - 0.1, v + 0.13, n - 0.84, 0.045), GEAR);
};

// Seadrake: a sea dragon. A fin stands up in the middle of the scaly head, ragged fins spread where the ears were, and
// heavy brows with spikes press on two big teal eyes.
const DRAKE_BROW = [0.07, 0.1, 0.09, 0.3, 0.24, 0.42, 0.3, 0.56, 0.4, 0.46, 0.52, 0.66, 0.6, 0.48, 0.76, 0.5, 1.0, 0.62, 0.92, 0.4, 0.72, 0.26, 0.4, 0.24, 0.2, 0.12];
const DRAKE_EAR = [0.42, 0.74, 0.7, 0.96, 1.08, 1.12, 0.98, 0.92, 1.04, 0.8, 0.92, 0.7, 0.98, 0.56, 0.7, 0.5];
const DRAKE_SIDE = [0.7, 0.3, 0.92, 0.42, 1.12, 0.46, 1.02, 0.28, 1.1, 0.12, 0.96, 0.08, 0.98, -0.1, 0.76, -0.02];
const seadrake = (x, v, n, ax, h) => {
  if (v > 0.1 && h < 0.4) {
    const g = sin(x * 30) * sin(v * 26 + n * 14);
    add(smax(h - 0.06 - 0.014 * g, 0.12 - v, 0.05) * 0.85, GEAR);
  }
  if (v > 0.35) {
    // The fin in the middle: a blade with a round spine on its edge.
    const e = egg(0, v - 0.68, n - 0.36, 1, 0.5, 0.5);
    if (e < 0.4) { add(smax(e, abs(x) - 0.05, 0.03) * 0.9, TRIM); add(max(hypot(max(abs(e) - 0.03, 0), x) - 0.075, 0.36 - v), HORN); }
  }
  if (ax > 0.3 && abs(n - 0.1) < 0.5) {
    if (v > 0.3) { add(smax(poly(ax, v, DRAKE_EAR), abs(n - 0.04) - 0.09, 0.04) + 0.018 * sin((ax * 0.6 - v) * 36), TRIM); add(limb(ax, v, n, 0.44, 0.74, 0.12, 1.08, 1.11, 0.08, 0.085, 0.02), HORN); add(limb(ax, v, n, 0.6, 0.62, 0.14, 1.06, 0.82, 0.08, 0.07, 0.02), HORN); }
    if (v < 0.7) { add(smax(poly(ax, v, DRAKE_SIDE), abs(n - 0.24) - 0.07, 0.04), TRIM); add(limb(ax, v, n, 0.76, 0.3, 0.28, 1.1, 0.45, 0.24, 0.07, 0.02), HORN); add(limb(ax, v, n, 0.8, 0.12, 0.28, 1.08, 0.12, 0.24, 0.06, 0.02), HORN); }
  }
  if (n < 0 || v > 0.8 || v < -0.3) return;
  const w = poly(ax, v, DRAKE_BROW);
  add(plate(w, h, -0.05, 0.2 - 0.12 * smooth(0.3, 0.65, v), 0.09), VISOR);
  tint(max(0.47 - v, w), VISOR, HORN);
  const r = hypot(ax - 0.36, v - 0.03);
  tint(r - 0.062, IRIS, NOSE); tint(hypot(x - 0.36 * sign(x) - 0.05, v - 0.08) - 0.03, IRIS, TOOTH); tint(hypot(x - 0.36 * sign(x) - 0.05, v - 0.08) - 0.03, NOSE, TOOTH);
};

// Necro Mind: a bubble of clear teal slime over the head, with a broken skull and a red brain inside. Its rolled edge leaves
// the nose free, a long drip hangs on the right, and the upper right runs out in a curled tip.
const NECRO_EDGE = [...supple([[-1.3, -0.05], [-0.88, -0.14], [-0.66, -0.22], [-0.42, -0.32], [-0.27, -0.12], [0, 0.01], [0.23, -0.12], [0.28, -0.5], [0.36, -0.75], [0.5, -0.78], [0.59, -0.56], [0.7, -0.3], [0.84, -0.34], [0.96, -0.08], [1.3, 0.1]].flatMap((p) => [...p, 0, 0]), 2).filter((_, i) => i % 4 < 2), 1.3, 1.3, -1.3, 1.3];
const NECRO_CURL = supple([0.54, 0.68, 0.24, 0.26, 0.76, 0.88, 0.22, 0.18, 0.92, 0.98, 0.24, 0.11, 0.98, 1.12, 0.28, 0.07, 1.06, 1.17, 0.32, 0.02]);
const NECRO_BONE = [-0.8, -0.2, -0.8, 0.44, -0.6, 0.58, -0.44, 0.54, -0.28, 0.66, -0.1, 0.62, 0.04, 0.7, 0.1, 0.5, 0.16, 0.36, 0.3, 0.32, 0.36, 0.46, 0.5, 0.52, 0.6, 0.44, 0.8, 0.5, 0.8, -0.2];
const NECRO_BRAIN = [[-0.36, 0.75, 0.21, 0.13], [-0.02, 0.8, 0.19, 0.15], [0.17, 0.55, 0.15, 0.17], [0.31, 0.75, 0.17, 0.15], [0.45, 0.58, 0.17, 0.12]];
const NECRO_SHINE = [[-0.6, 0.38, -0.54, 0.56, 0.045], [-0.54, 0.56, -0.4, 0.73, 0.055], [-0.4, 0.86, -0.26, 0.91, 0.04], [0.62, 0.2, 0.66, 0.36, 0.022], [-0.72, 0.1, -0.62, 0.0, 0.03], [0.26, 0.92, 0.38, 0.88, 0.028], [0.72, 0.5, 0.77, 0.3, 0.032], [0.84, 0.88, 0.94, 0.98, 0.028], [0.4, -0.38, 0.43, -0.54, 0.03]];
const necromind = (x, v, n, ax, h) => {
  // White tufts beside the muzzle, dark fur under it.
  if (v < -0.3 && n > 0.2) { const z = 0.05 * sin(x * 44 + v * 20); tint(disc(ax - 0.44, v + 0.52, 0.11, 0.1) + z, FUR, MUZZLE); tint(disc(x, v + 0.72, 0.4, 0.15) + z, FUR, EXTRA); }
  if (h > 0.6 || v < -0.95) return;
  const e = v > 0.4 ? -0.4 : poly(x, v, NECRO_EDGE); let s = h - 0.18 - 0.02 * sin(x * 7 + 1 + 2 * v) * cos(v * 7 - x * 3);
  if (v < 0.4) s = min(s, max(egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58) - 0.09 - 0.05 * smooth(0.2, 0.34, x), v - 0.1) + 0.3 * (1 - smooth(-0.1, -0.5, v)));
  // The drip is full, the rest of the slime lies lower than its edge.
  add(smax(s - 0.06 * smooth(-0.2, -0.42, v) * smooth(0.1, 0.3, x), e, 0.1) * 0.85, VISOR);
  if (x > 0.1 && v > 0.2) melt(wave(x, v, n, NECRO_CURL), 0.12, VISOR);
  // The rolled edge, bright where it catches the light.
  if (v < 0.4 && abs(e) < 0.4) { melt(hypot(e + 0.06, s) * 0.85 - 0.065, 0.04, VISOR); if (x > -0.4 && x < 0.52) tint(max(abs(e + 0.04) - 0.018, v - 0.1), VISOR, GEAR); }
  if (n < 0 || h > 0.35) return;
  // What is inside lies in a hollow: the floor, folds of brain, and in front of them the bone with its eye holes and cracks.
  const w = max(disc(x + 0.02, v - 0.4, 0.73, 0.53), e + 0.125);
  if (w < 0.15) {
    carve(max(w, 0.04 - h), 0.07, EXTRA); if (h > 0.1) tint(-1, EXTRA, VISOR);
    if (w < 0.05) {
      let b = 9;
      if (v > 0.3) for (const [c, d, p, q] of NECRO_BRAIN) b = smin(b, egg(x - c, v - d, h - 0.04, p, q, 0.11), 0.03);
      add(max(b, w), MARK);
      add(smax(max(poly(x, v, NECRO_BONE), w), h - 0.135, 0.05) * 0.9, HAIR);
      const eye = min(disc(x + 0.4, v - 0.1, 0.185, 0.155), disc(x - 0.42, v - 0.06, 0.185, 0.145));
      carve(max(eye, 0.0 - h), 0.06, TRIM);
      carve(max(min(line(x, v, -0.28, 0.66, -0.2, 0.44, 0.014), line(x, v, -0.2, 0.44, -0.08, 0.36, 0.014), line(x, v, 0.56, 0.46, 0.5, 0.3, 0.014)), 0.09 - h), 0.03, TRIM);
      // Towards its wall the slime is thicker, and what lies there is seen through more of it.
      if (w > -0.075) { tint(-1, HAIR, TONGUE); tint(-1, MARK, TOOTH); }
    }
  }
  if (h > 0.06) for (const [a, b, c, d, r] of NECRO_SHINE) if (material() !== FUR && material() !== MUZZLE && material() !== NOSE) paint(line(x, v, a, b, c, d, r), HORN);
};

// Odin: a golden half mask with a blue stone in its crest, whose wings sweep up and back over the ears. Blue eyes glare
// out from under it, and the beard is white.
const ODIN_WING = [0.1, 0.36, 0.24, 0.34, 0.5, 0.34, 0.74, 0.12, 0.8, 0.3, 0.92, 0.52, 1.02, 0.8, 1.04, 1.1, 0.86, 0.96, 0.6, 0.72, 0.3, 0.6];
const odin = (x, v, n, ax, h) => {
  if (h > 0.6 || v < -0.1) return;
  const w = poly(ax, v, ODIN_WING), up = 0.11 + 0.2 * smooth(0.35, 1.0, v);
  add(plate(w, h, -0.05, up), GEAR);
  // Three feathers in each wing.
  if (w < 0.05) for (const [a, b, c, d] of [[0.44, 0.44, 0.98, 0.98], [0.62, 0.36, 0.98, 0.76]]) carve(max(line(ax, v, a, b, c, d, 0.018), up - 0.05 - h), 0.05);
  // The crest, its point between the eyes, and the stone.
  add(plate(poly(ax, v, [0, 0.12, 0.07, 0.2, 0.12, 0.38, 0.24, 0.6, 0.16, 0.86, 0, 0.94]), h, -0.05, 0.16), GEAR);
  carve(max(disc(x, v - 0.64, 0.12, 0.17), 0.1 - h), 0.03);
  add(egg(x, v - 0.64, h - 0.1, 0.105, 0.155, 0.11), GEM);
};

// Valkyrie: a white helmet with golden arches over the eyes and a dark clasp with a golden bar, and at the temples two
// wings of mother-of-pearl that curl up over it.
const VALKYR_WING = [0.62, -0.1, 0.8, -0.04, 1.0, 0.2, 1.06, 0.5, 0.98, 0.78, 0.82, 0.98, 0.62, 1.08, 0.7, 0.9, 0.74, 0.7, 0.72, 0.5, 0.66, 0.3];
const valkyrie = (x, v, n, ax, h) => {
  beard(x, v, 0.86, MARK); badge(ax, v, n, 0.24, 0.06, HAIR);
  if (v > 0 && h < 0.5) {
    const e = hypot(ax - 0.37, v - 0.06);
    add(smax(h - 0.09, max(0.3 - e, 0.2 - v), 0.03), GEAR);
    // The golden front between the arches and the line over it, then the arches.
    const f = 0.5 - 0.1 * ax * ax;
    add(plate(max(0.3 - e, v - f, 0.16 - v, ax - 0.8), h, -0.05, 0.125), TRIM);
    add(max(hypot(e - 0.32, h - 0.12) - 0.06, 0.02 - v), TRIM);
    add(max(hypot(v - f, h - 0.12) - 0.035, ax - 0.85), TRIM);
    add(max(hypot(ax - 0.56 + 0.3 * (v - 0.5), h - 0.1) - 0.035, f - v), TRIM);
    tint(line(ax, v, 0.22, 0.2, 0.56, 0.23, 0.035), FUR, MARK); tint(line(ax, v, 0.22, 0.2, 0.56, 0.23, 0.035), LID, MARK);
    // The clasp.
    add(plate(poly(ax, v, [-0.3, 0.32, 0, 0.32, 0.11, 0.37, 0.16, 0.5, 0.13, 0.62, 0.075, 0.68, 0.075, 1.0, -0.3, 1.0]), h, 0, 0.19), HORN);
    add(limb(x, v, h, 0, 0.52, 0.19, 0, 0.92, 0.18, 0.065, 0.04), TRIM);
  }
  if (ax > 0.4) {
    const u = n - 0.42 + 0.34 * (ax - 0.6) + 0.12 * (v - 0.4);
    add(smax(poly(ax, v, VALKYR_WING), abs(u) - 0.11, 0.06) * 0.9, HAIR);
    // Two rows of feathers along the curve, each with its tip out of the row, and a last one that is the tip of the wing.
    const a = atan2(v - 0.44, ax - 0.4), rho = hypot(ax - 0.4, v - 0.44);
    if (abs(u) < 0.5) for (const [R, many, a0, w, long, wide, up] of [[0.62, 6, -0.95, 0.44, 0.22, 0.1, 0.05], [0.44, 6, -1.0, 0.44, 0.19, 0.095, 0.11]]) {
      const i = round((a - a0) / w);
      for (let k = i - 1; k <= i + 1; k++) if (k >= 0 && k < many) {
        const b = a - a0 - k * w, s = rho * sin(b), t = rho * cos(b) - R, p = s * 0.93 + t * 0.36, q = t * 0.93 - s * 0.36;
        add(egg(p, q, u - up, long, wide, 0.09) * 0.9, HAIR);
      }
    }
  }
};

// Helie: hair of blue flames, teal at the tips, with a crown of five iron claws in it. The right eye is an empty ring, the
// left a black wound that runs down the cheek.
const HELIE_HAIR = [[0.0, 0.6, 0.5, 0.2, -0.08, 0.9, 0.3, 0.2, 0.06, 1.12, 0.14, 0.05], [-0.36, 0.58, 0.46, 0.2, -0.42, 0.9, 0.24, 0.18, -0.36, 1.18, 0.1, 0.04], [0.36, 0.58, 0.46, 0.2, 0.42, 0.88, 0.24, 0.17, 0.32, 1.12, 0.1, 0.04],
  [-0.62, 0.62, 0.3, 0.2, -0.8, 0.3, 0.32, 0.19, -0.82, 0.0, 0.36, 0.15, -0.68, -0.34, 0.44, 0.03], [0.62, 0.62, 0.3, 0.2, 0.8, 0.3, 0.32, 0.19, 0.84, 0.0, 0.36, 0.15, 0.7, -0.36, 0.44, 0.03], [-0.6, 0.6, 0.2, 0.24, -0.74, 0.86, 0.1, 0.13, -0.66, 1.08, 0.06, 0.03], [0.6, 0.6, 0.2, 0.24, 0.74, 0.86, 0.1, 0.13, 0.7, 1.08, 0.06, 0.03]].map((t) => supple(t, 2));
const helie = (x, v, n, ax, h) => {
  if (v < -0.1) { const r = hypot(x / 0.85, (v + 0.37) / 0.6); if (r > 0.66 && ax > 0.3) tint(sin((v + 0.45 * ax) * 21 + 2 * sin(ax * 9)) - 0.2, FUR, x > 0 && r < 0.86 ? MARK : EXTRA); }
  if (n > 0.2 && v < 0.6 && v > -0.6) {
    tint(line(x, v, -0.36, 0.0, -0.4, -0.42, 0.04), FUR, MARK); tint(line(x, v, -0.36, 0.3, -0.34, 0.0, 0.17), FUR, MARK);
    for (const [a, b, c, d] of [[-0.16, 0.34, -0.06, 0.28], [0.18, 0.28, 0.24, 0.36]]) carve(max(line(x, v, a, b, c, d, 0.035), 0.4 - n), 0.04, MARK);
    const r = hypot(x - 0.4, v - 0.08);
    carve(max(r - 0.17, 0.42 - n), 0.04, MARK);
    add(hypot(r - 0.21, n - 0.64 + 0.3 * (x - 0.4)) - 0.06, TOOTH);
  }
  if (v < -0.45 || h > 0.6) return;
  add(smax(h - 0.1, 0.44 - v, 0.05), HAIR);
  for (const t of HELIE_HAIR) { const d = wave(x, v, n, t); melt(d > 0.1 ? d : d + 0.012 * sin(x * 34 + v * 9), 0.05, HAIR); }
  tint(max(v + 0.12, -ax), HAIR, EXTRA); tint(1.02 - v, HAIR, EXTRA);
  // Claws with a keel down the front, black at the foot.
  if (v > 0.25) for (const c of [0, 0.44, 0.8]) if (abs(ax - c) < 0.4) {
    const t = (v - 0.42) / 0.72, p = abs(ax - c + 0.06 * c * t * t), top = 0.82 - 0.62 * c * c - 0.3 * t * t;
    add(smax(max(p - 0.15 * (1 - 0.88 * max(t, 0) ** 1.8), 0.42 - v), max(n - top + p * 0.9, top - 0.32 - n), 0.02) * 0.7, TRIM);
  }
  tint(v - 0.66 + 0.5 * abs(every(x, 3, 0.44)), TRIM, MARK);
};

// Hellreign: a white skull for a mask, with angry holes for red eyes. Its left horn is sawn off, the right one curls over.
const REIGN_EDGE = [-0.6, -0.04, 0, -0.04, 0.12, -0.02, 0.22, -0.12, 0.44, -0.18, 0.62, -0.1, 0.7, -0.34, 0.84, -0.5, 0.92, -0.3, 0.96, 0.1, 1.0, 1.2, -0.6, 1.2];
const REIGN_EYE = [0.13, 0.0, 0.3, 0.12, 0.54, 0.22, 0.62, 0.12, 0.54, -0.02, 0.36, -0.08, 0.2, -0.07];
const REIGN_HORN = supple([0.44, 0.7, 0.4, 0.23, 0.5, 0.9, 0.4, 0.24, 0.7, 1.0, 0.4, 0.23, 0.88, 0.93, 0.42, 0.18, 0.97, 0.74, 0.45, 0.135, 0.93, 0.6, 0.48, 0.08]);
const hellreign = (x, v, n, ax, h) => {
  if (v < -0.6) return;
  if (h < 0.4) {
    const e = poly(ax, v, REIGN_EYE);
    const edge = poly(ax, v, REIGN_EDGE);
    add(smax(h - 0.1, max(edge, 0.02 - e), 0.05) * 0.9, GEAR);
    melt(smax(limb(ax, v, h, 0.1, 0.12, 0.1, 0.66, 0.34, 0.08, 0.06, 0.09), 0.02 - e, 0.03), 0.06, GEAR);
    melt(max(hypot(e - 0.05, h - 0.1) - 0.045, edge), 0.04, GEAR);
    carve(max(line(x, v, 0, 0.86, 0.04, 0.62, 0.05), 0.04 - h), 0.05, MARK);
  }
  if (v < 0.3) return;
  // White sleeves, then the horns.
  add(limb(ax, v, n, 0.44, 0.6, 0.34, 0.49, 0.8, 0.36, 0.26, 0.24) + 0.012 * sin(v * 40), GEAR);
  if (x > 0) { const d = wave(x, v, n, REIGN_HORN); add(d > 0.1 ? d : d + 0.012 * sin(atan2(v - 0.7, x - 0.72) * 22), HORN); }
  else {
    const p = [x + 0.46, v - 0.72, n - 0.36], k = p[0] * -0.24 + p[1] * 0.8 + p[2] * 0.55, r = hypot(p[0] + 0.24 * k, p[1] - 0.8 * k, p[2] - 0.55 * k);
    add(smax(r - 0.23, abs(k - 0.14) - 0.2, 0.03) + 0.01 * sin((k > 0.32 ? r : k) * 55), HORN);
  }
};

// Vengeful Soul: a devil's face of clear red resin over the dog's own, askew: a torn mouth with small teeth left of the
// middle, one eye shut, small horns and finned ears. Two big drops hang from it, one at the left cheek, one over the flew.
const SOUL_EDGE = [-0.98, 0.05, -0.74, -0.1, -0.3, -0.06, -0.2, 0.02, 0.0, 0.03, 0.12, -0.08, 0.2, -0.2, 0.6, -0.24, 0.66, -0.34, 0.72, -0.25, 0.79, -0.33, 0.85, -0.22, 0.96, -0.2, 1.0, 1.2, -1.0, 1.2];
const SOUL_MOUTH = [-0.42, 0.26, -0.4, 0.42, -0.34, 0.4, -0.32, 0.52, -0.25, 0.48, -0.2, 0.6, -0.13, 0.52, -0.06, 0.6, -0.01, 0.5, 0.08, 0.52, 0.06, 0.36, 0.08, 0.24, -0.16, 0.22];
const SOUL_EAR = [0.62, 0.34, 0.72, 0.66, 0.88, 0.84, 1.07, 1.02, 1.05, 0.8, 1.08, 0.64, 1.0, 0.52, 1.0, 0.36, 0.8, 0.22];
// The bulges: middle, size and how much each sinks into the mask; the first two are the drops.
const SOUL_DROPS = [[-0.56, -0.18, 0.6, 0.26, 0.27, 0.25, 0.015], [0.42, -0.3, 0.64, 0.29, 0.31, 0.28, 0.015], [0.5, 0.18, 0.54, 0.32, 0.23, 0.28, 0.03], [-0.56, 0.24, 0.5, 0.27, 0.22, 0.26, 0.03]];
const vengefulsoul = (x, v, n, ax, h) => {
  // Black fur round the mouth.
  if (v < -0.4 && n > 0.2) tint(disc(x - 0.1, v + 0.6, 0.5, 0.13) + 0.04 * sin(x * 40 + v * 24), FUR, MARK);
  if (v < -0.75 || h > 0.8) return;
  if (h < 0.4) add(smax(h - 0.12, v > 0.35 ? -0.35 : poly(x, v, SOUL_EDGE), 0.08) * 0.85, GEAR);
  if (v > 0.1 && ax > 0.5 && abs(n - 0.2) < 0.35) {
    const e = poly(ax, v, SOUL_EAR), t = n - 0.2 + 0.2 * (ax - 0.8);
    add(smax(e, abs(t) - 0.08, 0.05), GEAR);
    // Three ribs fan out from its foot.
    if (e < 0.05) { carve(max(e + 0.06, 0.03 - t, 0.022 - min(line(ax, v, 0.7, 0.34, 1.05, 1.0, 0), line(ax, v, 0.7, 0.34, 1.06, 0.65, 0))), 0.04); if (t > 0) tint(e + 0.07, GEAR, TRIM); }
  }
  if (n < 0) return;
  if (v < 0.6) for (const [a, b, c, p, q, r, k] of SOUL_DROPS) if (abs(x - a) < 0.6) {
    const d = egg(x - a, v - b, n - c, p, q, r);
    melt(d, k, GEAR);
    // Light gathers at the foot of a clear ball, away from the glint at its shoulder.
    if (d < 0.04) {
      const s = (x - a) / p, t = (v - b) / q;
      if (hypot(s, t) < 0.86 && hypot(s + 0.16, t - 0.34) > 0.86) tint(-1, GEAR, TRIM);
      if (hypot(s * 0.8 + 0.3 + t * 0.3, (t - 0.5) * 1.7) < 0.3) tint(-1, GEAR, HAIR);
    }
  }
  if (v > 0.5) { melt(limb(x, v, n, -0.26, 0.74, 0.5, -0.24, 1.08, 0.5, 0.13, 0.035), 0.06, GEAR); melt(limb(x, v, n, 0.5, 0.7, 0.42, 0.6, 0.96, 0.42, 0.11, 0.025), 0.06, GEAR); }
  if (h > 0.45 || v < 0.1) return;
  // The shut eye under its fold.
  melt(limb(x, v, h, 0.2, 0.54, 0.12, 0.64, 0.54, 0.1, 0.07, 0.06), 0.05, GEAR);
  tint(line(x, v, 0.26, 0.57, 0.48, 0.59, 0.035), GEAR, HAIR); tint(line(x, v, 0.14, 0.34, 0.2, 0.62, 0.05), GEAR, TRIM);
  carve(max(disc(x - 0.42, v - 0.45 + 0.35 * (x - 0.42) ** 2, 0.2, 0.045), 0.02 - h), 0.03, MARK);
  // The mouth and its teeth.
  const m = x < 0.3 ? poly(x, v, SOUL_MOUTH) : 9;
  carve(max(m, -0.03 - h), 0.03, MARK); if (m < 0 && h < 0.07) paint(-1, MARK);
  if (m < 0.1) for (let i = 0; i < 5; i++) { const a = -0.34 + 0.09 * i; add(limb(x, v, h, a, 0.24, 0.09, a + 0.01, 0.32 + 0.02 * (i % 2), 0.12, 0.036, 0.01), TOOTH); }
  // The other eye, a black bead.
  add(ball(x + 0.48, v - 0.6, h - 0.12, 0.11), GEAR); add(ball(x + 0.47, v - 0.6, h - 0.19, 0.072), NOSE);
};

export const COSTUMES = {
  firefang: costume('Fire Fang', dog(firefang, { ears: false, wrinkles: false, eyes: { r: 0.21, up: 0.03, at: 0.37, open: 0.12, slant: 0.4, pupil: 0, lid: 0.04 } })),
  florafae: costume('Flora Fae', dog(florafae, { ears: false, wrinkles: false, eyes: { one: 1, r: 0.17, up: 0.04, open: 0.3, slant: 0.1 } })),
  silkwing: costume('Silkwing', dog(silkwing, { wrinkles: false, eyes: false })),
  deariedeer: costume('Dearie Deer', dog(deariedeer, { wrinkles: false, eyes: { r: 0.2, up: 0.04, at: 0.38, open: 0.32, slant: 0.05, pupil: 0.085, lid: 0.055 } })),
  warbeast: costume('War Beast', dog(warbeast, { wrinkles: false, eyes: { one: -1, r: 0.17, up: 0.0, open: 0.2, slant: 0.35, pupil: 0.08 } })),
  seadrake: costume('Seadrake', dog(seadrake, { ears: false, wrinkles: false, eyes: { r: 0.23, up: 0.03, open: 0.35, slant: 0.45, pupil: 0.15 } })),
  necromind: costume('Necro Mind', dog(necromind, { wrinkles: false, eyes: false })),
  odin: costume('Odin', dog(odin, { wrinkles: false, eyes: { r: 0.17, up: 0.06, at: 0.35, open: 0.25, slant: 0.4 } })),
  valkyrie: costume('Valkyrie', dog(valkyrie, { wrinkles: false, eyes: { r: 0.17, up: 0.03, at: 0.37, open: 0.2, slant: -0.05, pupil: 0.075, lid: 0.04 } })),
  helie: costume('Helie', dog(helie, { wrinkles: false, eyes: { one: -1, r: 0.17, up: 0.08, open: 0.3, slant: 0.15, pupil: 0.07 } })),
  hellreign: costume('Hellreign', dog(hellreign, { wrinkles: false, eyes: { r: 0.2, up: 0.02, at: 0.37, open: 0.35, slant: 0.4, pupil: 0.085, lid: 0.03 } })),
  vengefulsoul: costume('Vengeful Soul', dog(vengefulsoul, { wrinkles: false, eyes: false })),
};
