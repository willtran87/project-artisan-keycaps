// Costumes of Artkey's Sirius, group p: see sirius.js for the dog under them.

import {
  costume, dog, plate, hoop, button, BODY, VISOR, FUR, MUZZLE, NOSE, PAD, SUIT, PAW, COLLAR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, material, dist, clamp, smax, smooth, ball, box, disc, rect, poly, line, egg, limb } from '../../render/sdf.js';
import { supple } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, sign, floor, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** The jowls from r0 outwards (1 is their edge), in another color, with a ragged border. */
const beard = (x, v, r0, part) => { if (v < 0.1) { const r = hypot(x / 0.85, (v + 0.37) / 0.6); if (r > r0 - 0.1) tint(r0 - r + 0.05 * sin(atan2(v + 0.2, x) * 24), FUR, part); } };

/** On the outer side of the ear cups: a disc, or with r0 a ring; and a slot that stands upright. */
const badge = (ax, v, n, r1, part, r0 = 0) => { if (ax > 0.98) { const r = hypot(v - 0.1, n - 0.04); tint(max(r - r1, r0 - r), PAD, part); } };
const slot = (ax, v, n, from, part, at = 0) => { if (ax > 0.98) tint(max(abs(n - 0.04 - at) - 0.035, abs(v - 0.1) - 0.17), from, part); };

/** How high the bare head is at (x, v), and a smooth tube of points [x, v, radius, ...] that lies `up` above it. */
const on = (x, v, up = 0) => 0.02 + (0.68 + up) * sqrt(max(0.03, 1 - (x / (0.84 + up)) ** 2 - ((v - 0.14) / (0.76 + up)) ** 2));
const laid = (t, up = 0.04, steps = 2) => { const p = []; for (let i = 0; i < t.length; i += 3) p.push(t[i], t[i + 1], on(t[i], t[i + 1], up), t[i + 2]); return supple(p, steps); };

/** A smooth closed outline through points [x, v, ...]. */
const supple2 = (t, k = 4) => { const out = [], n = t.length / 2, at = (i, c) => t[((i + n) % n) * 2 + c]; for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) for (let c = 0, u = j / k; c < 2; c++) { const a = at(i - 1, c), b = at(i, c), d = at(i + 1, c), e = at(i + 2, c); out.push(b + 0.5 * u * (d - a + u * (2 * a - 5 * b + 4 * d - e + u * (3 * (b - d) + e - a)))); } return out; };

/** A tube of `supple`, not worked out where something else is nearer. `along` is how far down it the last one was, 0 to 1. */
let along = 0, side = 0, thick = 0;
const flow = (x, y, z, t) => {
  const mx = x - t.mid[0], my = y - t.mid[1], mz = z - t.mid[2], lim = min(dist(), 0.3) + 0.05 + t.r;
  if (mx * mx + my * my + mz * mz > lim * lim) return 9;
  let d = 9; const last = t.length - 4;
  for (let i = 0; i < last; i += 4) {
    const px = x - t[i], py = y - t[i + 1], pz = z - t[i + 2], ex = t[i + 4] - t[i], ey = t[i + 5] - t[i + 1], ez = t[i + 6] - t[i + 2];
    const k = clamp((px * ex + py * ey + pz * ez) / (ex * ex + ey * ey + ez * ez)), R = t[i + 3] + (t[i + 7] - t[i + 3]) * k, a = px - ex * k, b = py - ey * k, c = pz - ez * k, q = sqrt(a * a + b * b + c * c) - R;
    if (q < d) { d = q; thick = R; side = (px * ey - py * ex) / sqrt(ex * ex + ey * ey + 1e-9); along = (i + 4 * k) / last; }
  }
  return d;
};
/** A lock of hair: the same with ridges that run along it. */
const tress = (x, y, z, t, ridges = 2, deep = 0.09) => { const d = flow(x, y, z, t); return d > 0.1 ? d : d + deep * thick * cos(side / (thick + 0.02) * ridges * PI); };

/** A star with four thin points, r from the middle to a tip, and a heart that stands on its point, one high. */
const spark = (x, y, r, fat = 0.24) => {
  const a = max(abs(x), abs(y)) - r, b = min(abs(x), abs(y)), k = fat * r, e = k - r, t = clamp((a * e + b * k) / (e * e + k * k));
  return hypot(a - e * t, b - k * t) * (a * k - b * e > 0 ? 1 : -1);
};
const heart = (x, y) => {
  const a = abs(x);
  if (a + y > 1) return hypot(a - 0.25, y - 0.75) - 0.35355;
  const m = 0.5 * max(a + y, 0);
  return min(hypot(a, y - 1), hypot(a - m, y - m)) * sign(a - y);
};
/** A star of five points. */
const star = (x, y, r, fat = 0.42) => {
  const a = PI / 5, t = atan2(x, y), s = abs(t - 2 * a * Math.round(t / (2 * a))), l = hypot(x, y), p = l * sin(s), q = l * cos(s) - r;
  const bx = fat * r * sin(a), by = fat * r * cos(a) - r, k = clamp((p * bx + q * by) / (bx * bx + by * by));
  return hypot(p - bx * k, q - by * k) * (p * by - q * bx > 0 ? -1 : 1);
};
/** Below 0 on the dark half of a spiral, `pitch` from turn to turn. */
const whirl = (p, q, pitch, turn = 0) => sin((hypot(p, q) / pitch) * 2 * PI - atan2(q, p) + turn);

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Cheshire Devil: a pink and violet cat with a devil's horns, striped black and white like its collar and shoulders. A
// deeply folded forehead presses on two round yellow eyes in black rims; golden dots all over.
const CHESH_HORN = supple([0.42, 0.58, 0.42, 0.21, 0.64, 0.7, 0.42, 0.21, 0.86, 0.89, 0.39, 0.16, 0.91, 1.07, 0.37, 0.085, 0.84, 1.2, 0.38, 0.015]);
const CHESH_TUFTS = [[0.66, 0.4, 0.9, 0.58], [0.74, 0.28, 1.03, 0.4], [0.78, 0.13, 1.08, 0.18], [0.78, -0.02, 1.05, -0.06], [0.72, -0.12, 0.94, -0.27]].map(([a, b, c, d]) => supple([a, b, 0.36, 0.13, c, d, 0.26, 0.015], 1));
const CHESH_CROWN = [[-0.24, 0.8, -0.3, 1.02], [-0.08, 0.84, -0.12, 1.08], [0.1, 0.84, 0.08, 1.06], [0.26, 0.8, 0.28, 1.01]].map(([a, b, c, d]) => supple([a, b, 0.28, 0.12, c, d, 0.2, 0.015], 1));
const CHESH_FOLDS = [[0.05, 0.3, 0.07, 0.56, 0.055], [0.07, 0.56, 0.2, 0.78, 0.05], [0.2, 0.46, 0.3, 0.68, 0.06], [0.34, 0.5, 0.46, 0.62, 0.05]].map(([a, b, c, d, r]) => supple([a, b, 0.03, r, c, d, 0.03, r], 1));
const CHESH_DOTS = [[-0.5, 0.38, 0.05], [-0.22, 0.27, 0.045], [-0.1, 0.62, 0.05], [0.3, 0.52, 0.045], [0.2, 0.25, 0.04], [0.64, 0.4, 0.05], [-0.62, -0.32, 0.05], [0.02, -0.6, 0.06], [-0.36, -0.68, 0.055], [0.42, -0.66, 0.055], [0.64, -0.38, 0.05], [-0.36, -0.9, 0.05], [0.3, -0.94, 0.05], [-0.08, -0.84, 0.045]];
const cheshiredevil = (x, v, n, ax, h) => {
  if (v < 0) { tint(sin(ax * 8 - v * 24), SUIT, TOOTH); tint(sin(atan2(v + 0.2, ax) * 15), COLLAR, TOOTH); beard(x, v, 0.76 + 0.3 * smooth(0.62, 0.3, ax), HAIR); }
  if (ax > 1 && dist() < 0.05) for (const [a, b] of [[0.0, 0.14], [-0.15, -0.06], [0.15, -0.08]]) tint(star(n - 0.04 - a, v - 0.1 - b, 0.12), PAD, MARK);
  if (n < -0.3) return;
  if (v > 0.35) add(flow(ax, v, n, CHESH_HORN), min(4, floor(((ax - 0.44) * 0.62 + (v - 0.6) * 0.78) / 0.2 + 1)) & 1 ? TOOTH : HORN);
  if (h < 0.5 && ax > 0.5) for (const t of CHESH_TUFTS) melt(flow(ax, v, n, t), 0.04, HAIR);
  if (v > 0.6) for (const t of CHESH_CROWN) melt(flow(x, v, n, t), 0.04, HAIR);
  if (n > 0.1 && v > -0.3 && h < 0.4) {
    if (v > 0.1) { melt(smax(h - 0.03, 0.12 - v, 0.05), 0.05, GEAR); for (const t of CHESH_FOLDS) melt(flow(ax, v, h, t), 0.03, GEAR); }
    // Brows as fat as sausages, and the cheek under each eye.
    add(limb(ax, v, n, 0.14, 0.2, 0.74, 0.64, 0.45, 0.5, 0.13, 0.14), GEAR); melt(limb(ax, v, n, 0.1, 0.1, 0.77, 0.14, 0.24, 0.74, 0.07, 0.1), 0.04, GEAR);
    melt(limb(ax, v, n, 0.12, 0.05, 0.76, 0.2, -0.12, 0.74, 0.06, 0.05), 0.05, GEAR);
    melt(limb(ax, v, n, 0.3, -0.24, 0.64, 0.74, -0.06, 0.42, 0.055, 0.05), 0.05, GEAR);
    const e = hypot(x - 0.4 * sign(x) + 0.04, v - 0.1); tint(e - 0.035, IRIS, TOOTH); tint(e - 0.035, EYE, TOOTH);
  }
  if (dist() < 0.05 && n > 0.1) for (const [a, b, r] of CHESH_DOTS) { const d = hypot(x - a, v - b) - r; tint(d, FUR, MARK); tint(d, GEAR, MARK); tint(d, HAIR, MARK); }
};

// Mothman: two huge slanting eyes of cut red glass under a bulging teal forehead with a deep cleft, blue studs on the
// brows and a fringe of thorns round the head. Ears of the same red glass.
const MOTH_EYE = [0.11, -0.05, 0.15, 0.05, 0.26, 0.19, 0.42, 0.34, 0.58, 0.45, 0.72, 0.5, 0.82, 0.44, 0.88, 0.28, 0.88, 0.1, 0.83, -0.08, 0.74, -0.21, 0.6, -0.28, 0.44, -0.28, 0.28, -0.22, 0.16, -0.13];
const MOTH_CUTS = [[0, 0, 0.06], [0.5, 0.2, 0.12], [0.2, 0.52, 0.13], [-0.3, 0.4, 0.11], [-0.55, 0.0, 0.12], [-0.35, -0.45, 0.12], [0.15, -0.55, 0.12], [0.5, -0.32, 0.13], [0.9, 0.0, 0.2], [-0.05, 0.95, 0.2], [0.1, -1.0, 0.18]]
  .map(([a, b, o]) => { const l = hypot(a, b, 1); return [a / l, b / l, 1 / l, o / l]; });
const MOTH_THORNS = [[0.14, 0.84, 0.3, 0.17, 1.14, 0.22], [0.46, 0.76, 0.26, 0.58, 1.05, 0.2], [0.72, 0.56, 0.24, 0.92, 0.8, 0.18], [0.84, 0.36, 0.24, 1.1, 0.5, 0.2], [0.88, 0.16, 0.26, 1.14, 0.2, 0.22], [0.86, -0.04, 0.3, 1.1, -0.1, 0.28]];
const mothman = (x, v, n, ax, h) => {
  if (v < 0) { beard(x, v, 0.8, GEAR); const r = hypot(x / 0.85, (v + 0.37) / 0.6); if (ax > 0.3) { const w = 0.35 - sin((v + 0.5 * ax) * 21 + 2 * sin(ax * 7)) + 4 * max(0, 0.6 - r); tint(w, FUR, MARK); tint(w, GEAR, MARK); } tint(disc(x, v + 0.62, 0.1, 0.12) + 0.02 * sin(x * 50), FUR, NOSE); tint(0.35 - sin(v * 26 + ax * 11), SUIT, MARK); }
  if (ax > 1) { const p = n - 0.04, q = v - 0.1, r = hypot(p, q); tint(max(abs(r - 0.17) - 0.08, 0.35 - abs(sin(atan2(q, p) * 3))), PAD, TRIM); }
  if (v < -0.4 || h > 0.8) return;
  for (const [a, b, c, d, e, f] of MOTH_THORNS) melt(limb(ax, v, n, a, b, c, d, e, f, 0.13, 0.012), 0.05, GEAR);
  if (h < 0.4) {
    if (v > 0) add(smax(h - 0.06, 0.02 - v, 0.05), GEAR);
    // The brows: two bulges that lie over the upper edge of the eyes and meet in the cleft.
    const p = (ax - 0.3) * 0.72 + (v - 0.5) * 0.69, q = (v - 0.5) * 0.72 - (ax - 0.3) * 0.69;
    if (n > 0) melt(egg(p, q, n - 0.46, 0.56, 0.31, 0.37), 0.05, GEAR);
    if (n > 0.3) for (const [s, t] of [[0.17, 0.3], [0.33, 0.5], [0.44, 0.7]]) add(max(hypot(ax - s, v - t) - 0.045, dist() - 0.035), HORN);
  }
  if (n > 0) {
    const e = poly(ax, v, MOTH_EYE), m = n - 0.66 + 0.42 * (ax - 0.48) + 0.1 * (v - 0.08), a = ax - 0.5, b = v - 0.08;
    let far = -9, at = 0;
    for (let i = 0; i < MOTH_CUTS.length; i++) { const c = MOTH_CUTS[i], d = a * c[0] + b * c[1] + m * c[2] - c[3]; if (d > far) { far = d; at = i; } }
    add(max(e, far) * 0.9, at % 3 === 0 ? GEM : at % 3 === 1 ? TONGUE : EXTRA);
    add(hypot(max(abs(e + 0.01) - 0.01, 0), m - 0.01) * 0.9 - 0.042, LID);
  }
};

// Goldeneye: one enormous golden eye with a black pupil fills the grey hood from the crown down to the nose. White
// feathers hang over both cheeks like the fingers of two hands, darker ones under them; ears of a mouse, two small horns.
const GOLD_EYE = supple2([-0.02, -0.16, -0.22, -0.1, -0.35, 0.12, -0.41, 0.36, -0.38, 0.62, -0.22, 0.83, 0.04, 0.9, 0.3, 0.83, 0.46, 0.63, 0.47, 0.4, 0.36, 0.18, 0.2, -0.08]);
const GOLD_QUILLS = [[0.3, 0.24, 0.3, -0.34], [0.38, 0.29, 0.54, -0.3], [0.45, 0.32, 0.78, -0.16], [0.5, 0.36, 0.95, 0.04]].map(([a, b, c, d]) => supple([a, b, 0.8, 0.08, a * 0.55 + c * 0.45, b * 0.55 + d * 0.45, 0.86 - 0.3 * max(0, c - 0.5), 0.1, c, d, 0.8 - 0.55 * max(0, c - 0.4), 0.065], 2));
const GOLD_UNDER = [[0.4, -0.06, 0.42, -0.6], [0.52, -0.04, 0.68, -0.52], [0.64, 0.0, 0.9, -0.36], [0.68, 0.1, 1.05, -0.14]].map(([a, b, c, d]) => supple([a, b, 0.62, 0.08, (a + c) / 2, (b + d) / 2, 0.66 - 0.3 * max(0, c - 0.5), 0.095, c, d, 0.62 - 0.5 * max(0, c - 0.4), 0.02], 2));
const goldeneye = (x, v, n, ax, h, y, z) => {
  if (ax > 0.98) tint(0.45 - abs(sin(v * 15 + 2 * sin(n * 11)) + 0.6 * sin(n * 21 + v * 7)), PAD, MARK);
  if (y < 0.8) tint(z - 0.2, BODY, EXTRA);
  if (v > 0.35 && ax > 0.3) {
    // The ears: a wide bowl on a short stalk.
    const p = (ax - 0.8) * 0.8 + (v - 0.86) * 0.6, q = (v - 0.86) * 0.8 - (ax - 0.8) * 0.6, m = n - 0.2 + 0.2 * p;
    melt(egg(p, q, m, 0.35, 0.3, 0.12), 0.05, GEAR);
    carve(egg(p - 0.02, q, m - 0.12, 0.26, 0.21, 0.13), 0.03, TONGUE);
  }
  if (v > 0.6) add(limb(ax, v, n, 0.34, 0.8, 0.34, 0.4, 1.02, 0.28, 0.11, 0.03), MARK);
  if (h > 0.5 || v < -0.6) return;
  if (v > -0.3) add(smax(h - 0.09, (-0.02 - 0.15 * smooth(0.5, 0.8, ax) - v) * 0.9, 0.06), GEAR);
  if (n < 0.1) return;
  const e = poly(x, v, GOLD_EYE), top = on(x * 0.8, v * 0.85 + 0.02, 0.1);
  if (e < 0.2) {
    add(smax(e + 0.02, max(n - top - 0.03 - 0.5 * smooth(0, 0.3, -e) * 0.14, 0.3 - n), 0.1) * 0.85, GEM);
    add(hypot(e - 0.03, n - top + 0.02) * 0.9 - 0.06, GEAR);
    const r = hypot(x - 0.08, v - 0.47);
    add(smax(r - 0.25, n - top - 0.13, 0.06) * 0.85, IRIS);
  }
  for (const q of GOLD_UNDER) add(flow(ax, v, n, q), HAIR);
  for (const q of GOLD_QUILLS) add(flow(ax, v, n, q), TOOTH);
};

// Hypnosis: five eyes with green spirals, two pairs and one on the crown, in pink folded skin. Heavy brows hang between the
// pairs; thorns on the crown and at the temples. Black dots on grey fur, spirals on the ear cups and the shoulders too.
const HYP_BROW = supple([0.12, 0.08, 0.8, 0.09, 0.28, 0.24, 0.8, 0.135, 0.56, 0.33, 0.66, 0.135, 0.8, 0.22, 0.46, 0.115, 0.9, 0.02, 0.34, 0.07]);
const hypeye = (d, dark) => { if (d < dist()) add(d, dark < 0 ? IRIS : GEM); };
const HYP_DOTS = [[0.72, -0.34, 0.06], [0.62, -0.5, 0.05], [0.76, -0.5, 0.045], [0.5, -0.64, 0.045], [0.66, -0.64, 0.035], [0.84, -0.62, 0.05]];
const hypnosis = (x, v, n, ax, h) => {
  if (v < 0.1) {
    beard(x, v, 0.68, TRIM); tint(max(whirl((ax - 0.8) * sign(x), v + 0.66, 0.1, 1), hypot(ax - 0.8, v + 0.66) - 0.24), SUIT, COLLAR); tint(hypot(ax - 0.34, v + 0.96) - 0.05, PAW, MARK);
    if (n > 0) for (const [a, b, r] of HYP_DOTS) { const d = hypot(ax - a, v - b) - r; tint(d, TRIM, IRIS); tint(d, FUR, IRIS); }
  }
  if (ax > 1) tint(whirl(n - 0.04, v - 0.1, 0.1), PAD, IRIS);
  if (v > 0.35 && ax > 0.4 && n > 0) tint(poly(ax, v, [0.9, 1.02, 0.5, 0.8, 0.5, 0.3, 0.9, 0.3]), BODY, TONGUE);
  if (v < -0.35 || h > 0.5) return;
  if (v > -0.1) add(smax(h - 0.05, 0.02 - v, 0.05), GEAR);
  add(limb(ax, v, n, 0.46, 0.76, 0.34, 0.5, 1.1, 0.24, 0.12, 0.012), HORN);
  add(limb(ax, v, n, 0.88, 0.1, 0.4, 1.13, 0.22, 0.44, 0.12, 0.015), HORN);
  // The eye on the crown.
  if (v > 0.5) { const p = x, q = (v - 0.9) * 0.8 - (n - 0.4) * 0.6, m = (v - 0.9) * 0.6 + (n - 0.4) * 0.8; hypeye(egg(p, q, m, 0.27, 0.2, 0.13), whirl(x, (v - 0.9) * 1.35, 0.11, 2)); add(hypot(disc(p, q, 0.27, 0.2), m) - 0.05, GEAR); }
  if (n < 0.05) return;
  const s = sign(x), p = ax - 0.37, q = v - 0.6, m = n - 0.52 + 0.4 * p + 0.5 * q, a = ax - 0.45, b = v + 0.0, c = n - 0.6 + 0.45 * a;
  hypeye(egg(p, q, m, 0.27, 0.23, 0.15) * 0.9, whirl(p * s, q * 1.2, 0.095));
  add(hypot(disc(p, q, 0.27, 0.23), m) * 0.9 - 0.05, GEAR);
  if (v < 0.28) hypeye(egg(a, b, c, 0.28, 0.23, 0.15) * 0.9, whirl(a * s, b * 1.2, 0.095, 2));
  add(limb(ax, v, n, 0.2, -0.16, 0.7, 0.46, -0.27, 0.62, 0.06, 0.07), GEAR); add(limb(ax, v, n, 0.46, -0.27, 0.62, 0.86, -0.08, 0.42, 0.07, 0.08), GEAR);
  add(flow(ax, v, n, HYP_BROW), GEAR);
  if (v > 0.1 && ax < 0.2) for (const w of [0, 0.075]) carve(max(hypot(ax - w - 0.02 * sin(v * 16), h - 0.06) - 0.018, 0.16 - v, v - 0.66), 0.03);
  if (material() === GEAR) for (const [u, w, r] of [[0.3, 0.24, 0.075], [0.42, 0.36, 0.04], [0.44, 0.24, 0.035], [-0.32, 0.26, 0.065]]) paint(hypot(x - u, v - w) - r, MARK);
};

// Amaterasu: a round mirror in a heavy golden frame with the rays of the sun, golden clouds that sweep away from it, and
// black hair that hangs over both eyes, with chains, a red cord and two red tassels. Green beads round the neck.
const SUN_RAYS = [90, 48, 132, 8, 172].map((g) => [cos(g * PI / 180), sin(g * PI / 180), g === 90 ? 0.7 : 0.62]);
const SUN_CLOUD = [[0.3, 0.64, 0.6, 0.09, 0.6, 0.6, 0.5, 0.1, 0.86, 0.68, 0.36, 0.105, 1.03, 0.84, 0.3, 0.09, 0.96, 0.99, 0.3, 0.075, 0.84, 0.94, 0.33, 0.055], [0.24, 0.8, 0.5, 0.08, 0.5, 0.82, 0.42, 0.09, 0.72, 0.94, 0.32, 0.08, 0.68, 1.08, 0.3, 0.06], [0.4, 0.46, 0.66, 0.07, 0.7, 0.44, 0.5, 0.08, 0.96, 0.48, 0.32, 0.085, 1.1, 0.62, 0.28, 0.05]].map((t) => supple(t, 2));
const SUN_CHAIN = laid([0.3, 0.3, 0.035, 0.36, 0.08, 0.035, 0.52, -0.04, 0.035, 0.74, 0.04, 0.035, 0.86, 0.2, 0.03], 0.15);
const SUN_CORD = laid([0.34, 0.4, 0.045, 0.56, 0.36, 0.05, 0.84, 0.24, 0.045], 0.17), SUN_LOOP = laid([0.36, 0.38, 0.02, 0.44, 0.2, 0.022, 0.58, 0.12, 0.05, 0.7, 0.15, 0.022, 0.82, 0.24, 0.02], 0.16);
const amaterasu = (x, v, n, ax, h) => {
  slot(ax, v, n, PAD, MARK); if (ax > 0.98) tint(0.8 - abs(sin(atan2(v - 0.1, n - 0.04) * 4)) + 5 * abs(hypot(v - 0.1, n - 0.04) - 0.22), PAD, GEAR);
  if (v > 0.3 && ax > 0.5 && n > -0.05) { tint(ax * 0.5 - v + 0.45, BODY, TOOTH); tint(disc(ax - 0.82, v - 0.84, 0.05, 0.12), TOOTH, GEAR); }
  if (v < -0.2) {
    tint(0.4 - sin(ax * 17 - v * 9), SUIT, TRIM);
    const s = (v + 1.0 - 0.6 * ax) * 0.86;
    tint(s - 0.22, FUR, TRIM); tint(s - 0.165, TRIM, GEAR); tint(s - 0.115, GEAR, TOOTH); tint(s - 0.02, TOOTH, TRIM);
    if (n > 0.2) { const r = hypot(x, (v + 0.63) * 0.9), m = min(abs(r - 0.075) - 0.032, max(ax - 0.028, min(abs(v + 0.47) - 0.08, abs(v + 0.77) - 0.08))); tint(m, FUR, TRIM); tint(m, MUZZLE, TRIM); }
    for (const [a, b, c] of [[0.17, -0.9, 0.4], [0.45, -0.77, 0.45], [0.69, -0.58, 0.44], [0.86, -0.34, 0.34]]) { add(egg(ax - a, v - b, n - c, 0.115, 0.115, 0.1), EXTRA); tint(hypot(ax - a, v - b) - 0.035, EXTRA, GEAR); }
  }
  if (v > -0.75 && ax > 0.45 && n > 0) { add(smax(limb(ax, v, n, 0.7, -0.24, 0.56, 0.72, -0.52, 0.6, 0.05, 0.13), -0.52 - v, 0.02) + 0.01 * sin(ax * 60), TRIM); }
  if (h > 0.75 || v < -0.45) return;
  if (h < 0.4) {
    // The hair in long strands, parted over the nose, and its lower edge rolled in.
    const edge = 0.12 - 0.4 * smooth(0.16, 0.42, ax) + 0.02 * sin(ax * 22);
    add(smax(h - 0.1 - 0.05 * smooth(0.2, 0.5, ax) + 0.016 * sin(ax * 34 + 3 * v), (edge - v) * 0.7, 0.07) * 0.85, HAIR);
    if (n > 0.1) {
      const c = flow(ax, v, n, SUN_CHAIN); add(c + 0.008 * sin(ax * 70 + v * 30), GEAR);
      for (const [a, b] of [[0.38, -0.02], [0.52, -0.13], [0.66, -0.1], [0.78, -0.02]]) add(egg(ax - a, v - b, n - on(a, b, 0.17), 0.035, 0.055, 0.04), GEAR);
      if (x > 0.2) { add(flow(x, v, n, SUN_CORD) + 0.01 * sin(x * 60), TRIM); add(flow(x, v, n, SUN_LOOP), TRIM); }
    }
  }
  if (v < 0) return;
  for (const t of SUN_CLOUD) add(tress(ax, v, n, t, 1.5), HORN);
  // The mirror.
  const p = x, q = v - 0.53, r = hypot(p, q), m = n - 0.74 + 0.25 * q;
  if (r > 0.75) return;
  for (const [a, b, l] of SUN_RAYS) add(limb(p, q, m, a * 0.36, b * 0.36, 0.02, a * l, b * l, 0.06 - 0.2 * max(0, b), 0.1, 0.01), GEAR);
  add(smax(r - 0.38, abs(m + 0.12) - 0.14, 0.05), GEAR);
  add(hypot(r - 0.345, m - 0.02) - 0.075, GEAR);
  add(smax(r - 0.29, abs(m) - 0.045, 0.02), GEM);
  if (r < 0.3) { const a = atan2(p, 0.36 - q); tint(max(0.62 - abs(cos(a * 5.5)), -q - 0.06 + 0.5 * abs(p)), GEM, GEAR); tint(max(0.245 - r + 0.035 * sin(atan2(q, p) * 9), q - 0.05), GEM, GEAR); }
  for (const [a, b] of [[-0.17, 0.13], [0, 0.07], [0.17, 0.13]]) add(egg(x - a, v - b, n - 0.84, 0.05, 0.075, 0.05), TOOTH);
};

// Neon Rave: seven glow sticks, blue, pink and purple, strapped to the brow in a bundle with chains; a white skull over the
// other eye; black hair with pink streaks, rolled up on both sides. A black mustache, a red patch and a blue star below it.
const RAVE = (() => { const a = [-0.62, 0.16, 0.86], b = [0.02, 1.0, 0.56], l = hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), u = a.map((c, i) => (b[i] - c) / l), k = hypot(u[0], u[1]), p = [u[1] / k, -u[0] / k, 0]; return { a, l, u, p, q: [p[1] * u[2], -p[0] * u[2], p[0] * u[1] - p[1] * u[0]] }; })();
const RAVE_STICKS = [[0, 0, MARK], ...[0, 1, 2, 3, 4, 5].map((i) => [0.19 * cos(i * PI / 3), 0.19 * sin(i * PI / 3), [GEM, TRIM, GEM, TRIM, GEM, MARK][i]])];
const RAVE_CHAIN = [[0.14, 0.86, 0.045, 0.24, 0.62, 0.045, 0.06, 0.4, 0.045, -0.08, 0.2, 0.045, -0.24, 0.02, 0.045, -0.5, 0.0, 0.045, -0.74, 0.12, 0.045], [0.24, 0.62, 0.04, 0.36, 0.76, 0.04, 0.5, 0.8, 0.04]].map((t) => laid(t, 0.14));
const RAVE_BEARD = [[0.0, -0.3, 0.84, 0.05, 0.16, -0.38, 0.86, 0.08, 0.36, -0.5, 0.78, 0.07, 0.62, -0.42, 0.6, 0.015]].map((t) => supple(t));
const neonrave = (x, v, n, ax, h) => {
  slot(ax, v, n, PAD, IRIS);
  if (v < 0) {
    beard(x, v, 0.87, COLLAR);
    if (n > 0.2) { tint(disc(x + 0.24, v + 0.66, 0.15, 0.13) + 0.02 * sin(x * 40), FUR, TONGUE); tint(star(x - 0.12, v + 0.7, 0.21, 0.5), FUR, GEM); tint(star(x - 0.12, v + 0.7, 0.21, 0.5), TONGUE, GEM); tint(line(x, v, -0.56, -0.2, -0.54, -0.36, 0.05), FUR, TONGUE); }
    for (const w of [-1.02, -0.62, -0.22]) { const c = cos(w), s = sin(w); add(limb(ax, v, n, 0.8 * c, 0.7 * s - 0.2, 0.32, 1.08 * c, 0.94 * s - 0.2, 0.46, 0.1, 0.012), HORN); }
    if (n > 0.4) for (const t of RAVE_BEARD) add(flow(ax, v, n, t), IRIS);
  }
  if (v < -0.35 || h > 0.8) return;
  if (h < 0.4) {
    const edge = 0.0 - 0.26 * smooth(0.15, 0.4, ax) + 0.05 * sin(x * 21);
    add(smax(h - 0.09 + 0.018 * sin(x * 36), (edge - v) * 0.7, 0.05) * 0.85, HAIR);
    tint(abs(x - 0.27 - 0.1 * (v - 0.3)) - 0.035, HAIR, TRIM); tint(abs(x + 0.72) - 0.04, HAIR, TRIM);
  }
  if (v > 0.2 && ax > 0.35) {
    // The rolls of hair.
    const r = hypot(ax - 0.62, v - 0.52), d = egg(ax - 0.72, v - 0.7, n - 0.14, 0.38, 0.33, 0.34);
    if (d < 0.3) { add((d + 0.022 * sin(r * 62)) * 0.8, HAIR); if (d < 0.05) tint(0.3 - sin(r * 31 + 1.2), HAIR, TRIM); }
    add(limb(ax, v, n, 0.42, 0.78, 0.3, 0.46, 1.08, 0.24, 0.08, 0.01), HORN); add(limb(ax, v, n, 0.52, 0.56, 0.5, 0.6, 0.78, 0.56, 0.07, 0.01), HORN);
  }
  if (n < 0) return;
  for (const t of RAVE_CHAIN) { const d = flow(x, v, n, t); add(d > 0.1 ? d : d + 0.018 * sin((x - v) * 55), HORN); }
  add(smax(rect((x - 0.02) * 0.9 + (v - 0.2) * 0.4, (v - 0.2) * 0.9 - (x - 0.02) * 0.4, 0.075, 0.12, 0.04), abs(n - 0.8) - 0.07, 0.03) + 0.012 * sin(x * 50), TRIM);
  // The bundle.
  const o = RAVE, a = x - o.a[0], b = v - o.a[1], c = n - o.a[2], t = a * o.u[0] + b * o.u[1] + c * o.u[2], p = a * o.p[0] + b * o.p[1], q = a * o.q[0] + b * o.q[1] + c * o.q[2], R = hypot(p, q);
  if (R < 0.5 && t > -0.2) {
    for (const [e, f, m] of RAVE_STICKS) add(smax(hypot(p - e, q - f) - 0.1, abs(t - o.l / 2) - o.l / 2, 0.04), m);
    for (const w of [0.24, 0.8]) add(smax(R - 0.3, abs(t - o.l * w) - 0.035, 0.02), EXTRA);
    add(box(p + 0.02, abs(q) - 0.28, t - o.l * 0.54, 0.13, 0.06, 0.14, 0.03) + 0.012 * sin(t * 50) * sin(p * 50), EXTRA);
  }
  // The skull, in profile: the brow, the hole of its eye, and the jaw with its teeth on the outside.
  if (x > 0.05 && v > -0.25 && v < 0.85) {
    const d2 = n - 0.6 + 0.35 * (x - 0.5);
    add(egg(x - 0.48, v - 0.36, d2, 0.32, 0.3, 0.2), TOOTH); melt(egg(x - 0.88, v - 0.16, d2 - 0.06, 0.2, 0.17, 0.14), 0.04, TOOTH);
    melt(egg(x - 0.36, v - 0.12, d2, 0.16, 0.2, 0.16), 0.05, TOOTH);
    carve(max(disc((x - 0.56) * 0.95 + (v - 0.38) * 0.3, (v - 0.38) * 0.95 - (x - 0.56) * 0.3, 0.12, 0.17), 0.05 - d2), 0.03, EXTRA);
    carve(max(disc(x - 0.88, v - 0.42, 0.09, 0.12), -0.1 - d2), 0.03, EXTRA);
    if (v < 0.16) carve(max(min(abs(x - 0.82), abs(x - 0.92)) - 0.014, 0.02 - d2), 0.02, EXTRA);
  }
};

// Taurus: a brown bull with a crown of light hair, swept back from the golden star on its brow in fat locks. Horns of deep
// violet glitter in gold and white rings, the right one with a golden tip; slits of blue glitter for eyes in heavy brown
// lids, a golden curl with a white one on it over each. A silver star on the crown and a thin rod from it to the left horn.
const BULL_HORN = supple([0.48, 0.58, 0.36, 0.17, 0.74, 0.61, 0.4, 0.205, 0.9, 0.78, 0.39, 0.185, 0.85, 0.98, 0.36, 0.125, 0.78, 1.1, 0.35, 0.07, 0.83, 1.22, 0.35, 0.012]);
const BULL_GOLD = supple([0.76, 0.16, 0.5, 0.03, 0.66, 0.32, 0.58, 0.065, 0.46, 0.36, 0.72, 0.1, 0.28, 0.27, 0.8, 0.115, 0.17, 0.17, 0.82, 0.08]);
const BULL_WHITE = supple([0.6, 0.37, 0.72, 0.012, 0.5, 0.38, 0.81, 0.028, 0.38, 0.32, 0.89, 0.034, 0.27, 0.24, 0.94, 0.036, 0.18, 0.23, 0.94, 0.034, 0.18, 0.31, 0.92, 0.02]);
const BULL_HAIR = [[0.05, 0.64, 0.05, 0.1, 0.78, 0.09, 0.05, 0.96, 0.09, 0.12, 1.14, 0.01], [0.12, 0.56, 0.05, 0.27, 0.72, 0.1, 0.23, 0.92, 0.095, 0.36, 1.1, 0.01], [0.17, 0.5, 0.05, 0.36, 0.62, 0.095, 0.4, 0.84, 0.095, 0.56, 1.0, 0.01], [0.2, 0.45, 0.04, 0.4, 0.47, 0.07, 0.56, 0.4, 0.07, 0.72, 0.44, 0.015]].map((t) => laid(t, 0.1, 3));
const BULL_EAR = supple2([0.56, 0.04, 0.68, 0.24, 0.9, 0.27, 1.19, 0.26, 1.02, 0.08, 0.78, -0.03]);
const BULL_STARS = [[0.7, -0.46, 0.125], [0.45, -0.7, 0.13], [0.15, -0.79, 0.125]];
const taurus = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.24, TRIM); slot(ax, v, n, TRIM, COLLAR, 0.08); slot(ax, v, n, TRIM, COLLAR, -0.08);
  if (v < 0 && n > 0.1 && dist() < 0.06 && material() === FUR) {
    tint(disc(x + 0.36, v + 0.47, 0.09, 0.08), FUR, TOOTH);
    for (const [a, b, r] of BULL_STARS) add(max(spark(ax - a, v - b, r, 0.36), dist() - 0.02), TRIM);
  }
  if (v < -0.3 || n < -0.35) return;
  // The mask: thick lids from the nose to the ears.
  if (n > 0.1 && v < 0.5 && h < 0.3) melt(smax(h - 0.05, max(disc(ax - 0.42, v - 0.1, 0.4, 0.3), 0.19 - disc(ax - 0.4, v - 0.02, 0.4, 0.3) - 0.38), 0.05), 0.03, LID);
  if (v > 0.25) {
    // Hair over the whole crown, dark between the locks.
    if (h < 0.4) { add(smax(h - 0.07, 0.36 + 0.1 * ax - v, 0.05), MARK); for (const t of BULL_HAIR) { const d = tress(ax, v, n, t, 1, 0.1); add(d, abs(side) > 0.74 * thick ? LID : HAIR); } }
    add(flow(ax, v, n, BULL_HORN), GEM); if (x > 0) tint(1.05 - v, GEM, TRIM);
    // A golden band round its foot between two white rings.
    const p = (ax - 0.61) * 0.97 + (v - 0.6) * 0.25, q = (v - 0.6) * 0.97 - (ax - 0.61) * 0.25, r = hypot(q, n - 0.37);
    add(smax(r - 0.23, abs(p) - 0.09, 0.03), GEAR); add(hypot(r - 0.215, abs(p) - 0.105) - 0.036, TOOTH);
    if (h < 0.5) {
      add(limb(x, v, h, -0.46, 0.42, 0.2, 0.1, 0.83, 0.24, 0.035), TRIM);
      const d = spark((x - 0.13) * 0.94 + (v - 0.87) * 0.34, (v - 0.87) * 0.94 - (x - 0.13) * 0.34, 0.24, 0.36); add(max(d, 0.05 - h, h - 0.23 + 0.6 * (d + 0.08), 0.02 - n) * 0.8, TOOTH);
    }
  }
  // Pointed ears stand out to the sides, a small star hangs from each.
  if (ax > 0.45 && v < 0.6 && v > -0.3) {
    const e = poly(ax, v, BULL_EAR), m = n - 0.46 + 0.22 * (ax - 0.6);
    add(smax(e, abs(m) - 0.08, 0.06) * 0.9, LID); carve(max(e + 0.055, 0.01 - m), 0.04, MARK);
    add(smax(spark(ax - 0.84, v - 0.07, 0.15, 0.34), abs(n - 0.56) - 0.05, 0.02) * 0.9, TRIM);
  }
  if (n < 0.2) return;
  tint(hypot(x - 0.4 * sign(x) + 0.06, v - 0.06) - 0.03, EYE, TOOTH);
  add(flow(ax, v, n, BULL_GOLD), GEAR); add(flow(ax, v, n, BULL_WHITE), TOOTH);
  const d = spark(x, v - 0.5, 0.3, 0.27); add(max(d, -0.05 - h, h - 0.17 + 0.5 * (d + 0.06)) * 0.85, TRIM);
};

// Dreamhopper: a heap of blue jelly drops on a purple dog, with two long arms that end in pink. One eye looks out of a
// teal ring, black with golden stars in it. White beard with a golden flower.
const HOP_DROPS = [
  [-0.66, 0.7, 0.36, 0.2, -0.46, 0.82, 0.4, 0.22, HAIR], [-0.2, 0.86, 0.46, 0.22, 0.1, 0.84, 0.5, 0.27, HAIR], [0.36, 0.7, 0.56, 0.23, 0.58, 0.64, 0.48, 0.2, HAIR], [0.52, 0.88, 0.3, 0.08, 0.6, 1.08, 0.26, 0.13, EXTRA], [0.8, 0.58, 0.24, 0.13, 0.92, 0.84, 0.2, 0.18, GEM],
  [-0.36, 0.5, 0.6, 0.2, -0.36, 0.5, 0.62, 0.2, GEM], [-0.02, 0.48, 0.72, 0.13, 0.0, 0.36, 0.78, 0.15, HAIR], [-0.24, 0.24, 0.72, 0.12, -0.27, 0.08, 0.76, 0.16, HAIR], [-0.54, 0.2, 0.6, 0.15, -0.6, 0.0, 0.62, 0.19, GEM], [0.04, 0.16, 0.8, 0.09, 0.04, 0.08, 0.82, 0.1, EXTRA],
].map((t) => [supple(t.slice(0, 8), 1), t[8]]);
const HOP_GLINTS = [[-0.62, 0.86, -0.44, 0.94, 0.03], [-0.2, 0.98, 0.12, 1.0, 0.035], [0.34, 0.83, 0.56, 0.77, 0.03], [-0.92, 0.38, -0.98, 0.22, 0.025]];
const HOP_ARM = supple([-0.6, 0.56, 0.38, 0.2, -0.78, 0.36, 0.44, 0.19, -0.95, 0.1, 0.48, 0.21, -0.99, -0.08, 0.48, 0.23], 2), HOP_ARM2 = supple([0.7, 0.52, 0.38, 0.19, 0.82, 0.3, 0.46, 0.17, 0.92, 0.04, 0.5, 0.2, 0.96, -0.18, 0.5, 0.24], 2);
const dreamhopper = (x, v, n, ax, h) => {
  if (v < 0 && dist() < 0.05) {
    const r = hypot(ax / 0.64, (v + 0.74) / 0.31);
    tint(max(r - 1 + 0.06 * sin(x * 46), -n), FUR, TOOTH);
    const f = max(min(hypot(ax - 0.085, v + 0.7), hypot(x, abs(v + 0.7) - 0.08)) - 0.06, 0.04 - hypot(x, v + 0.7)); tint(f, TOOTH, TRIM); tint(f, FUR, TRIM);
    for (const [a, b, s] of [[-0.68, -0.3, 0.09], [0.6, -0.36, 0.08], [0.72, -0.5, 0.09]]) tint(spark(x - a, v - b, s), FUR, TOOTH);
    tint(spark(ax - 0.84, v + 0.66, 0.1), SUIT, TOOTH); tint(ax * 0.9 - v * 0.2 - 0.76, SUIT, TOOTH);
  }
  if (v < -0.5 || h > 0.7) return;
  if (v > 0) add(smax(h - 0.08, 0.1 - v, 0.08), GEM);
  for (const [t, m] of HOP_DROPS) add(flow(x, v, n, t), m);
  const one = flow(x, v, n, HOP_ARM), two = flow(x, v, n, HOP_ARM2);
  melt(one, 0.05, v < 0.06 ? MARK : v < 0.2 ? EXTRA : HAIR); melt(two, 0.05, v < -0.02 ? MARK : v < 0.12 ? EXTRA : HAIR);
  if (n < 0.2) return;
  // The eye in its ring, and the white flash beside it.
  const p = x - 0.42, q = v - 0.08, r = hypot(p, q);
  add(button(p, q, n, 0.2, 0.7, 0.05), IRIS); add(hoop(p, q, n, 0.21, 0.065, 0.76), LID);
  tint(spark(p + 0.06, q - 0.07, 0.1, 0.36), IRIS, TRIM); tint(spark(p + 0.02, q + 0.1, 0.085, 0.36), IRIS, TRIM);
  tint(hypot(p - 0.1, q - 0.02) - 0.055, IRIS, TOOTH);
  if (x > 0.5) add(limb(x, v, n, 0.7, 0.62, 0.62, 0.82, 0.12, 0.7, 0.025, 0.1), TOOTH);
  if (v > 0.2 && dist() < 0.03) for (const [a, b, c, d, w] of HOP_GLINTS) tint(line(x, v, a, b, c, d, w), HAIR, TOOTH);
  if (dist() < 0.03 && material() !== FUR && r > 0.3) for (const [a, b, s] of [[-1.0, 0.0, 0.08], [0.94, -0.12, 0.08], [-0.6, 0.12, 0.07], [0.88, 0.72, 0.06]]) paint(max(spark(x - a, v - b, s), -n), TOOTH);
};

// Deluxe Heart: a black top hat with golden rims and a golden heart, and huge glasses in the shape of two hearts, held at
// both sides by a white glove. Black dog, golden goatee.
const LUX = { o: [0.02, 0.7, 0.4], u: [0.05, 0.945, 0.323], p: [0.9988, -0.0473, -0.0161], q: [0, 0.3234, -0.9463] };
const deluxeheart = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.24, TRIM); slot(ax, v, n, TRIM, HORN);
  if (v > 0.3 && ax > 0.4 && n > 0) tint(abs(poly(ax, v, [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3]) + 0.09) - 0.035, BODY, TRIM);
  if (v < -0.4) { tint(0.6 - sin(ax * 16 + v * 12), SUIT, TRIM); if (n > 0.3) { const g = max(heart(x / 0.26, (v + 0.86) / 0.32) * 0.26, -0.9 - v); if (g < 0.05) { melt(smax(g, abs(n - 0.6) - 0.13, 0.05), 0.03, TRIM); tint(g, FUR, TRIM); } } }
  if (v < -0.4 || h > 1) return;
  if (h < 0.3 && v > 0) add(smax(h - 0.06, 0.04 - v, 0.05), GEAR);
  if (n > 0.1 && v < 0.7) {
    // The glasses. The hearts lean outwards, their points at the nose.
    const a = ax - 0.42, b = v - 0.08, p = a * 0.93 + b * -0.37, q = b * 0.93 + a * 0.37, m = n - 0.76 + 0.45 * (ax - 0.35), d = heart(p / 0.66, (q + 0.38) / 0.66) * 0.66;
    if (d < 0.2) {
      add(smax(d, abs(m + 0.06) - 0.09, 0.03) * 0.9, HORN);
      add(hypot(d + 0.03, m - 0.03) * 0.9 - 0.05, TRIM);
      add(smax(d + 0.14, abs(m) - 0.085, 0.03) * 0.9, TRIM);
    }
    add(limb(ax, v, n, 0, 0.08, 0.84, 0.16, 0.08, 0.82, 0.05), HORN);
    // The gloves: four fingers curled round the frame.
    if (ax > 0.3 && v < 0.2) {
      add(egg(ax - 0.8, v + 0.24, n - 0.42, 0.2, 0.15, 0.2), TOOTH);
      for (let i = 0; i < 3; i++) { const c = 0.56 + 0.145 * i; add(limb(ax, v, n, c, -0.08 + 0.06 * i, 0.74 - 0.5 * (c - 0.5), c + 0.03, -0.24 + 0.05 * i, 0.74 - 0.6 * (c - 0.5), 0.085, 0.095), TOOTH); }
    }
  }
  // The hat.
  const a = x - LUX.o[0], b = v - LUX.o[1], c = n - LUX.o[2];
  if (v < 0.2 || hypot(a, b, c) > 1.2) return;
  const t = a * LUX.u[0] + b * LUX.u[1] + c * LUX.u[2], p = a * LUX.p[0] + b * LUX.p[1] + c * LUX.p[2], q = a * LUX.q[0] + b * LUX.q[1] + c * LUX.q[2], r = hypot(p, q), bend = t - 0.55 * p * p + 0.04;
  add(smax(disc(p, q, 0.62, 0.45), abs(bend) - 0.045, 0.03) * 0.8, HORN);
  add(hypot(disc(p, q, 0.61, 0.44), bend) * 0.8 - 0.045, TRIM);
  const w = 0.33 + 0.12 * t * t + 0.03 * t;
  add(smax(r - w, abs(t - 0.2) - 0.22, 0.03), HORN);
  add(smax(r - w - 0.025, abs(t - 0.075) - 0.07, 0.02), TRIM);
  add(hypot(r - w + 0.02, t - 0.41) - 0.045, TRIM);
  if (q < 0) { const d = heart(p / 0.25, (t - 0.13) / 0.23) * 0.24; add(max(d, abs(r - w) - 0.03), TRIM); }
};

// Heracles: the head of the lion worn as a hood, with its own yellow eyes, spotted muzzle and fangs over the dog's nose. The
// mane falls down on both sides, orange above and dark red below; one blue eye looks out beside it. A golden buckle.
const LION_MANE = [
  [0.1, 0.8, 0.07, 0.14, 0.96, 0.1, 0.3, 1.06, 0.09, 0.44, 1.02, 0.03], [-0.04, 0.8, 0.07, -0.12, 0.98, 0.1, -0.3, 1.06, 0.08, -0.42, 1.0, 0.03],
  [0.4, 0.78, 0.08, 0.6, 0.76, 0.11, 0.82, 0.66, 0.09, 0.98, 0.74, 0.02], [0.44, 0.62, 0.08, 0.62, 0.56, 0.12, 0.84, 0.46, 0.1, 1.04, 0.54, 0.02], [0.44, 0.46, 0.08, 0.6, 0.36, 0.12, 0.84, 0.28, 0.1, 1.04, 0.32, 0.02],
  [0.4, 0.34, 0.08, 0.58, 0.2, 0.1, 0.82, 0.12, 0.1, 1.0, 0.12, 0.02],
].map((t, i) => laid(t, 0.14 - 0.01 * i));
const LION_TOP = [[0.03, 0.78, 0.88, 0.05, 0.08, 0.92, 0.74, 0.1, 0.2, 1.04, 0.5, 0.1, 0.3, 1.14, 0.3, 0.02], [0.12, 0.76, 0.84, 0.05, 0.26, 0.86, 0.7, 0.1, 0.44, 0.88, 0.52, 0.09, 0.56, 0.8, 0.46, 0.02], [-0.02, 0.86, 0.8, 0.06, 0.0, 1.0, 0.54, 0.1, 0.04, 1.12, 0.3, 0.03]].map((t) => supple(t, 2));
const LION_RIGHT = [[0.24, 0.24, 0.07, 0.46, 0.24, 0.11, 0.66, 0.1, 0.1, 0.7, -0.08, 0.02], [0.36, 0.32, 0.08, 0.7, 0.24, 0.13, 0.82, -0.02, 0.12, 0.74, -0.24, 0.07, 0.6, -0.34, 0.01], [0.6, 0.32, 0.08, 0.9, 0.2, 0.12, 0.98, -0.06, 0.11, 0.92, -0.32, 0.07, 0.98, -0.48, 0.01]].map((t) => laid(t, 0.14));
const LION_LEFT = [[-0.26, 0.26, 0.08, -0.4, 0.14, 0.11, -0.42, -0.08, 0.08, -0.34, -0.22, 0.01], [-0.38, 0.32, 0.08, -0.62, 0.14, 0.13, -0.6, -0.2, 0.13, -0.46, -0.44, 0.06, -0.5, -0.56, 0.01], [-0.46, 0.34, 0.08, -0.84, 0.14, 0.13, -0.86, -0.2, 0.13, -0.74, -0.46, 0.07, -0.8, -0.62, 0.01], [-0.6, 0.3, 0.08, -0.98, 0.08, 0.09, -1.06, -0.14, 0.08, -1.12, -0.32, 0.01]].map((t) => laid(t, 0.14));
const heracles = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.25, TRIM); slot(ax, v, n, TRIM, IRIS);
  if (v < 0.1) { beard(x, v, 0.62, EXTRA); if (n > 0.4) tint(max(disc(x, v + 0.31, 0.29, 0.13), v + 0.18), MUZZLE, IRIS); }
  if (h > 0.9 || v < -0.6) return;
  if (h < 0.5) {
    if (v > 0) add(smax(h - 0.12, 0.16 - v, 0.06), GEAR);
    if (x < 0.1) for (const t of LION_LEFT) add(tress(x, v, n, t), HAIR);
    if (x > 0) for (const t of LION_RIGHT) { const d = tress(x, v, n, t); add(d, along > 0.62 ? HAIR : GEAR); }
    if (v > 0) for (const t of LION_MANE) add(tress(ax, v, n, t), GEAR);
  }
  if (n > 0.2 && x > 0.2 && v < -0.1) {
    // The buckle, with its bent bar.
    const p = (x - 0.56) * 0.97 + (v + 0.4) * 0.2, q = (v + 0.4) * 0.97 - (x - 0.56) * 0.2, d = rect(p, q, 0.13, 0.115, 0.02), m = n - 0.72 + 0.6 * (x - 0.5);
    add(smax(d, abs(m) - 0.05, 0.02) * 0.85, IRIS); add(smax(max(d, min(abs(d + 0.035) - 0.03, rect(p - 0.02, q, 0.05, 0.022), rect(p + 0.02, q + 0.03, 0.02, 0.05))), abs(m) - 0.08, 0.02) * 0.85, TRIM);
  }
  if (x > 0.3) tint(hypot(x - 0.42, v + 0.05) - 0.045, HORN, IRIS);
  if (v < -0.2 || n < 0 || x * x + (v - 0.5) ** 2 + (n - 0.6) ** 2 > (1.02 + min(dist(), 0.3)) ** 2) return;
  // The lion's face: skull, cheeks, brows, bridge of the nose, flews.
  add(egg(x, v - 0.56, n - 0.52, 0.5, 0.36, 0.4), MARK); melt(egg(ax - 0.31, v - 0.4, n - 0.6, 0.22, 0.24, 0.22), 0.06, MARK);
  if (n > 0.3 && v < 0.6) for (const [a, b, c, d] of [[0.38, 0.5, 0.42, 0.24], [0.48, 0.52, 0.52, 0.32]]) melt(limb(ax, v, n, a, b, 0.84 - 0.5 * (a - 0.3), c, d, 0.8 - 0.6 * (c - 0.3), 0.035), 0.05, MARK);
  if (ax > 0.3 && v > 0.7) { const e = hypot(ax - 0.62, v - 0.96); add(smax(e - 0.21, abs(n - 0.36) - 0.07, 0.05), MARK); carve(max(e - 0.12, 0.36 - n), 0.04, HAIR); }
  if (v > 0.6) for (const t of LION_TOP) add(tress(ax, v, n, t), GEAR);
  if (n < 0.4 || v > 1) return;
  melt(limb(x, v, n, 0, 0.68, 0.86, 0, 0.4, 1.0, 0.12, 0.12), 0.08, MARK);
  carve(egg(ax - 0.28, v - 0.6, n - 0.92, 0.15, 0.1, 0.12), 0.04, IRIS);
  add(ball(ax - 0.27, v - 0.6, n - 0.78, 0.11), GEM); tint(hypot(ax - 0.26, v - 0.6) - 0.04, GEM, IRIS);
  melt(limb(ax, v, n, 0.12, 0.64, 0.95, 0.42, 0.76, 0.78, 0.06, 0.05), 0.04, MARK);
  add(egg(ax - 0.17, v - 0.22, n - 0.94, 0.215, 0.165, 0.17), VISOR); tint(0.86 - sin(ax * 52) * sin(v * 52), VISOR, IRIS);
  add(egg(x, v - 0.4, n - 1.07, 0.15, 0.085, 0.08), IRIS);
  // Its open mouth, black, with the fangs.
  add(egg(x, v - 0.04, n - 0.74, 0.32, 0.12, 0.14), IRIS);
  for (const [a, b, r] of [[0.23, -0.14, 0.055], [0.12, -0.02, 0.04], [0.04, 0.0, 0.035]]) add(limb(ax, v, n, a, 0.12, 0.93, a * 0.95, b, 0.94, r, 0.008), TOOTH);
};

// Finger Devourer: rusty plates, bolts and chains with green patina. On the left a mouth gapes in them, three teeth like
// fingernails on its upper edge, and a wet red tongue hangs far out of it; a six-sided plate covers the other eye.
const DEV_TONGUE = supple([-0.84, 0.16, 0.6, 0.05, -0.86, -0.04, 0.72, 0.1, -0.76, -0.3, 0.86, 0.14, -0.5, -0.44, 0.96, 0.15, -0.26, -0.3, 0.98, 0.13, -0.16, -0.02, 0.92, 0.1, -0.1, 0.2, 0.8, 0.05]);
const DEV_CHAINS = [[-0.2, 0.96, 0.05, -0.24, 0.72, 0.055, -0.1, 0.5, 0.055, 0.12, 0.42, 0.05], [0.34, 1.0, 0.05, 0.28, 0.8, 0.055, 0.36, 0.64, 0.05, 0.56, 0.56, 0.05], [0.66, 0.6, 0.05, 0.8, 0.36, 0.055, 0.82, 0.08, 0.05, 0.86, -0.16, 0.045], [-0.7, 0.66, 0.05, -0.88, 0.44, 0.05, -0.92, 0.2, 0.05]].map((t) => laid(t, 0.15));
const fingerdevourer = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.27, MARK, 0.19); slot(ax, v, n, PAD, IRIS);
  if (v < 0.2) { beard(x, v, 0.8, HAIR); }
  if (h > 0.6 || v < -0.65) return;
  if (h < 0.4 && v > -0.2) {
    // The plates: a rough shell, and three thick bars that run back over the head.
    const g = sin(x * 17 + 2 * sin(v * 9)) * sin(v * 15 + 2 * sin(x * 7));
    add(smax(h - 0.1 - 0.022 * g, (-0.04 - v) * 0.9, 0.05) * 0.8, GEAR);
    if (v > 0.35) for (const [a, w] of [[-0.5, 0.13], [0.04, 0.17], [0.52, 0.12]]) add(smax(max(abs(x - a - 0.12 * (0.7 - v) * a) - w, 0.52 - v), h - 0.2 - 0.012 * g, 0.05) * 0.85, MARK);
    for (const t of DEV_CHAINS) { const d = flow(x, v, n, t); add(d > 0.1 ? d : d + 0.024 * sin((x * 0.7 + v) * 42), HORN); }
    for (const [a, b, u] of [[-0.48, 0.58, 0.2], [-0.48, 0.86, 0.2], [0.05, 0.6, 0.2], [0.05, 0.9, 0.2], [0.53, 0.78, 0.2], [0.86, -0.1, 0.12]]) if (hypot(x - a, v - b) < 0.3) add(smax(hypot(x - a, v - b) - 0.075, abs(h - u) - 0.05, 0.02) * 0.9, TRIM);
  }
  if (n < 0.1) return;
  // The six-sided plate.
  { const a = x - 0.36, b = v - 0.2, m = n - 0.7 + 0.4 * a + 0.1 * b, d = max(abs(a) * 0.866 + abs(b) * 0.5, abs(b)) - 0.27; if (d < 0.3) { add(smax(d, abs(m) - 0.09, 0.03) * 0.9, GEAR); add(hypot(d + 0.04, m - 0.09) * 0.9 - 0.035, HORN); carve(max(rect(a, b, 0.05, 0.12), 0.04 - m), 0.03, IRIS); } }
  // The mouth: a thick lip, the red throat, the tongue, the nails.
  const p = x + 0.48, q = v - 0.0, d = disc(p, q, 0.38, 0.4);
  if (d < 0.3) {
    const m = n - 0.72 + 0.12 * p;
    add(smax(d, abs(m + 0.1) - 0.12, 0.03) * 0.85, TONGUE);
    if (v > 0.02) add(max(hypot(d + 0.02, m - 0.04) - 0.095, 0.04 - v), GEAR);
    if (q > 0.0) { carve(max(d + 0.12, -0.02 - m, 0.02 - q), 0.05, IRIS); }
    for (const [a, b] of [[-0.24, 0.2], [-0.01, 0.26], [0.21, 0.2]]) { add(egg(p - a, q - b, m - 0.1, 0.11, 0.14, 0.1), HORN); add(egg(p - a, q - b + 0.05, m - 0.15, 0.085, 0.115, 0.08), TOOTH); }
  }
  add(flow(x, v, n, DEV_TONGUE), EXTRA);
};

// Techjutsu: silver hair swept to one side over goggles with eight-sided glasses, dark blue with green lights in them. A
// teal plate at the temple and a grey clamp over the ear cup, a small box on the other side.
const TECH_HAIR = [
  [0.56, 0.78, 0.2, 0.14, 0.2, 0.92, 0.36, 0.21, -0.24, 0.98, 0.4, 0.17, -0.54, 1.02, 0.42, 0.1, -0.76, 1.2, 0.42, 0.012], [0.6, 0.66, 0.3, 0.1, 0.2, 0.72, 0.56, 0.18, -0.3, 0.76, 0.56, 0.2, -0.76, 0.66, 0.42, 0.13, -1.0, 0.5, 0.38, 0.07, -1.16, 0.52, 0.38, 0.012],
  [-0.3, 0.72, 0.6, 0.14, -0.62, 0.5, 0.56, 0.12, -0.74, 0.28, 0.5, 0.07, -0.68, 0.12, 0.54, 0.012], [-0.02, 0.7, 0.66, 0.14, -0.3, 0.52, 0.74, 0.13, -0.46, 0.34, 0.74, 0.08, -0.44, 0.18, 0.76, 0.012], [0.14, 0.66, 0.66, 0.13, 0.0, 0.46, 0.78, 0.11, -0.16, 0.36, 0.82, 0.07, -0.2, 0.22, 0.84, 0.012],
  [0.2, 0.62, 0.64, 0.12, 0.2, 0.44, 0.76, 0.09, 0.08, 0.3, 0.82, 0.012], [0.3, 0.74, 0.5, 0.13, 0.52, 0.78, 0.4, 0.09, 0.72, 0.9, 0.36, 0.012], [0.3, 0.92, 0.3, 0.14, 0.44, 1.0, 0.26, 0.09, 0.5, 1.14, 0.26, 0.012],
].map((t) => supple(t));
const TECH_PLATE = [0.36, 0.56, 0.46, 0.76, 0.72, 0.72, 0.86, 0.52, 0.8, 0.4, 0.48, 0.4];
const techjutsu = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.24, GEM); slot(ax, v, n, GEM, IRIS);
  if (v < 0.1) { beard(x, v, 0.72, EXTRA); if (n > 0.2) { const d = rect(x - 0.02, v + 0.7 - 0.1 * x, 0.17, 0.065, 0.02) + 0.015 * sin(x * 50); tint(d, FUR, MARK); tint(d, EXTRA, MARK); } }
  if (h > 0.8 || v < -0.45) return;
  if (h < 0.3 && v > 0) add(smax(h - 0.07, 0.1 - v, 0.05), GEAR);
  if (v > 0 && h < 0.7) for (const t of TECH_HAIR) add(tress(x, v, n, t), HAIR);
  if (x > 0.2 && v > 0.2 && h < 0.4) { const d = poly(x, v, TECH_PLATE); add(plate(d, h, 0, 0.15), GEM); if (h < 0.17) { tint(abs(d + 0.05) - 0.014, GEM, IRIS); tint(min(abs(rect(x - 0.62, v - 0.57, 0.08, 0.06)) - 0.02, line(x, v, 0.62, 0.55, 0.7, 0.55, 0.02)), GEM, TOOTH); } }
  if (n < -0.2) return;
  // The clamp over the cup on the right, the box on the left.
  if (x > 0.6) { add(box(x - 0.9, v - 0.2, n - 0.36, 0.1, 0.27, 0.14, 0.04), TRIM); for (let i = 0; i < 3; i++) add(box(x - 0.92, v - 0.38 - 0.07 * i, n - 0.46, 0.13, 0.02, 0.1, 0.015), TRIM); tint(max(abs(x - 0.9) - 0.02, abs(v - 0.14) - 0.12), TRIM, MARK); }
  if (x < -0.6) { add(box(x + 0.88, v + 0.14, n - 0.46, 0.14, 0.15, 0.12, 0.03), TRIM); add(box(x + 0.92, v - 0.06, n - 0.44, 0.09, 0.07, 0.09, 0.03), TRIM); tint(disc(x + 0.84, v + 0.18, 0.035, 0.05), TRIM, MARK); }
  if (n < 0.1) return;
  // The goggles.
  const a = ax - 0.42, b = v - 0.06 + 0.1 * a, m = n - 0.72 + 0.4 * (ax - 0.35), d = max(abs(a) - 0.355, abs(b) - 0.245, (abs(a) + abs(b)) * 0.707 - 0.315);
  if (d < 0.3) {
    add(smax(d, abs(m + 0.08) - 0.15, 0.04) * 0.85, LID);
    add(smax(abs(d + 0.045) - 0.013, abs(m) - 0.1, 0.01) * 0.85, TOOTH);
    if (d < -0.05) { add(smax(d + 0.07, m - 0.08, 0.05), VISOR); tint(min(line(a, b, -0.1, 0.02, 0.02, 0.09, 0.028), line(a, b, 0.02, -0.02, 0.12, 0.02, 0.028), disc(a + 0.02, b + 0.09, 0.05, 0.028), line(a, b, 0.12, 0.09, 0.16, 0.12, 0.018)), VISOR, MARK); }
  }
  add(box(x, v - 0.14, n - 0.8, 0.11, 0.1, 0.08, 0.02), LID); add(box(x, v - 0.15, n - 0.85, 0.08, 0.075, 0.06, 0.02), TRIM);
};

export const COSTUMES = {
  cheshiredevil: costume('Cheshire Devil', dog(cheshiredevil, { wrinkles: false, eyes: { r: 0.22, up: 0.03, at: 0.4, open: 0.35, slant: 0.5, pupil: 0.085, lid: 0.05 } })),
  mothman: costume('Mothman', dog(mothman, { wrinkles: false, eyes: false })),
  goldeneye: costume('Goldeneye', dog(goldeneye, { wrinkles: false, eyes: false })),
  hypnosis: costume('Hypnosis', dog(hypnosis, { wrinkles: false, eyes: false })),
  amaterasu: costume('Amaterasu', dog(amaterasu, { wrinkles: false, eyes: false })),
  neonrave: costume('Neon Rave', dog(neonrave, { wrinkles: false, eyes: false, smile: false })),
  taurus: costume('Taurus', dog(taurus, { wrinkles: false, eyes: { r: 0.22, up: 0.02, at: 0.41, open: 0.18, slant: 0.4, pupil: 0, lid: 0.075 } })),
  dreamhopper: costume('Dreamhopper', dog(dreamhopper, { wrinkles: false, eyes: false })),
  deluxeheart: costume('Deluxe Heart', dog(deluxeheart, { wrinkles: false, eyes: false })),
  heracles: costume('Heracles', dog(heracles, { wrinkles: false, eyes: { one: 1, r: 0.17, up: -0.06, at: 0.42, open: 0.55, slant: 0.05, pupil: 0.1, lid: 0.045, iris: HORN } })),
  fingerdevourer: costume('Finger Devourer', dog(fingerdevourer, { wrinkles: false, eyes: false })),
  techjutsu: costume('Techjutsu', dog(techjutsu, { wrinkles: false, eyes: false })),
};
