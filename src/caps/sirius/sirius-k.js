// Costumes of Artkey's Sirius, group k: see sirius.js for the dog under them.

import {
  costume, dog, plate, eyes, BODY, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, MARK, EXTRA, VISOR, TONGUE,
} from './sirius.js';
import { add, melt, carve, paint, dist, ball, egg, limb, disc, line, poly, coil, smax, smooth, clamp } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, round, sqrt, PI } = Math;

/** A smooth rope through [x, v, n, r, ...], cut into pieces worked out beforehand, and how far it is; 9 where something else is nearer. */
const rope = (pts, many = 2) => {
  const t = supple(pts, many), bits = [];
  for (let i = 0; i < t.length - 4; i += 4) { const d = t[i + 4] - t[i], e = t[i + 5] - t[i + 1], f = t[i + 6] - t[i + 2]; bits.push(t[i], t[i + 1], t[i + 2], d, e, f, 1 / (d * d + e * e + f * f), t[i + 3], t[i + 7] - t[i + 3]); }
  return { bits: new Float64Array(bits), mid: t.mid, r: t.r, pts: t };
};
const run = (x, v, n, { bits: b, mid, r }, k = 0.15) => {
  const X = x - mid[0], V = v - mid[1], N = n - mid[2];
  if (sqrt(X * X + V * V + N * N) - r > dist() + k) return 9;
  let best = 9;
  for (let i = 0; i < b.length; i += 9) {
    const p = x - b[i], q = v - b[i + 1], s = n - b[i + 2], t = clamp((p * b[i + 3] + q * b[i + 4] + s * b[i + 5]) * b[i + 6]), e = p - t * b[i + 3], f = q - t * b[i + 4], g = s - t * b[i + 5];
    best = min(best, sqrt(e * e + f * f + g * g) - b[i + 7] - t * b[i + 8]);
  }
  return best;
};
/** Leaves with a keel: [x, v, n, x, v, n, r] from foot to tip, for hair in spikes, horns and studs. */
const leaves = (list) => list.map(([a, b, c, d, e, f, r]) => {
  const l = hypot(d - a, e - b, f - c), p = (d - a) / l, q = (e - b) / l, s = (f - c) / l, m = hypot(p, q) || 1;
  return [a, b, c, l, p, q, s, -q / m, p / m, -s * p / m, -s * q / m, m, r];
});
const spikes = (x, v, n, list, k = 9) => {
  let best = k;
  for (const [a, b, c, l, p, q, s, ux, uv, wx, wv, wn, r] of list) {
    const X = x - a, V = v - b, N = n - c, along = X * p + V * q + N * s, t = clamp(along / l), e = along - t * l;
    if (abs(e) - r > best) continue;
    const g = (abs(X * ux + V * uv) + abs(X * wx + V * wv + N * wn)) * 0.72, d = sqrt(g * g + e * e) - r * (1 - t) * (1 + 1.2 * t);
    if (d < best) best = d;
  }
  return best * 0.85;
};

// Genie: a dark magic lamp worn as a hat, all gold scrolls. Blue and violet smoke wells up between the bowl and the lid and
// blows out at the left, the handle curls up at the right, and a ringed spire stands on the lid. No eyes under the brim.
const LAMP_LOW = rope([-1.12, 0.62, 0.3, 0.05, -0.86, 0.3, 0.55, 0.06, -0.45, 0.13, 0.9, 0.07, 0, 0.08, 1.0, 0.07, 0.45, 0.13, 0.9, 0.07, 0.84, 0.3, 0.52, 0.06, 1.0, 0.56, 0.2, 0.05]);
const LAMP_TOP = rope([-0.84, 1.18, 0.3, 0.035, -0.64, 0.98, 0.5, 0.05, -0.25, 0.8, 0.68, 0.06, 0.2, 0.75, 0.7, 0.06, 0.6, 0.78, 0.48, 0.055, 0.86, 0.84, 0.15, 0.05]);
const SMOKE = [[-0.36, 0.7, 0.42, 0.26, -0.72, 0.7, 0.36, 0.24, -1.0, 0.86, 0.26, 0.14, -0.99, 1.08, 0.2, 0.02], [-0.5, 0.6, 0.4, 0.2, -0.88, 0.62, 0.42, 0.16, -1.16, 0.8, 0.36, 0.02], [-0.5, 0.82, 0.3, 0.2, -0.76, 0.96, 0.24, 0.14, -0.8, 1.13, 0.2, 0.02]].map((t) => rope(t));
const genie = (x, v, n, ax, h) => {
  if (n > 0.1 && v < -0.2) paint(min(abs(hypot(x, v + 0.62) - 0.085) - 0.028, line(ax, v, 0.42, -0.62, 0.62, -0.42, 0.024), line(ax, v, 0.62, -0.42, 0.72, -0.5, 0.024), line(ax, v, 0.3, -0.76, 0.42, -0.62, 0.024)), TRIM);
  if (abs(ax - 0.94) < 0.3) paint(max(1.0 - ax, min(abs(v - 0.1 - 0.09 * sin((n - 0.04) * 16)) - 0.025, abs(n - 0.04) - 0.02), hypot(v - 0.1, n - 0.04) - 0.2), GEAR);
  if (v < -0.15) return;
  // The bowl, whose sides sweep up.
  const w = v - 0.32 - 0.26 * x * x, bowl = smax(egg(x, w - 0.02, n - 0.1, 1.04, 0.42, 0.88), abs(w) - 0.24, 0.05) * 0.85;
  add(bowl, GEAR);
  if (bowl < 0.03 && n > 0.1) {
    // A vine with a berry in each of its bends.
    const s = sin(x * 8.5 + 0.8), i = round((x * 8.5 + 0.8) / PI - 0.5), a = ((i + 0.5) * PI - 0.8) / 8.5;
    paint(min((abs(w - 0.12 * s) - 0.032) * 0.7, disc(x - a, w + (i & 1 ? -0.06 : 0.06), 0.055, 0.06)), TRIM);
  }
  add(run(x, v, n, LAMP_LOW), TRIM);
  // Smoke, then the lid that lies on it.
  add(egg(x - 0.05, v - 0.62, n - 0.12, 0.88, 0.32, 0.72), GEM);
  for (const s of SMOKE) melt(run(x, v, n, s), 0.08, HORN);
  const lid = smax(egg(x - 0.06, v - 0.76, n - 0.02, 0.88, 0.36, 0.68), 0.76 + 0.18 * max(0, -x) - v, 0.05);
  add(lid, GEAR);
  add(run(x, v, n, LAMP_TOP), TRIM);
  if (lid < 0.03 && n > 0) paint(min(coil(ax - 0.36, 0.95 - v, 0, 0.11, 1.3, 0.02, 0.1), line(ax, v, 0.02, 0.88, 0.3, 0.86, 0.02)), TRIM);
  // The spire: beads on a needle.
  if (v > 0.8 && ax < 0.3) {
    add(limb(x, v, n, 0.06, 0.9, 0.42, 0.06, 1.25, 0.56, 0.07, 0.012), TRIM);
    for (let i = 0; i < 3; i++) add(egg(x - 0.06, v - 0.95 - 0.085 * i, n - 0.46 - 0.02 * i, 0.17 - 0.045 * i, 0.045, 0.17 - 0.045 * i), TRIM);
  }
  if (x > 0.6) add(coil(x - 0.96, v - 0.8, n - 0.2, 0.25, 1.35, 0.06, 0.55), TRIM);
};

// Orange Hillbilly: black hair in fat spikes, four of them over the forehead and the others to all sides, angry black brows
// that grow into the eyes, a pale face, a blue suit with striped sleeves.
const HILL_HAIR = leaves([
  [-0.1, 0.78, 0.55, -0.34, 0.24, 0.78, 0.15], [0.02, 0.8, 0.58, 0.0, 0.2, 0.86, 0.14], [0.2, 0.8, 0.55, 0.32, 0.28, 0.78, 0.15], [0.4, 0.72, 0.48, 0.66, 0.24, 0.6, 0.16], [-0.35, 0.72, 0.48, -0.66, 0.34, 0.56, 0.14],
  [-0.45, 0.62, 0.3, -1.16, 0.62, 0.3, 0.2], [-0.4, 0.78, 0.35, -1.06, 1.06, 0.4, 0.22], [-0.15, 0.82, 0.4, -0.5, 1.24, 0.6, 0.2], [0.05, 0.85, 0.4, -0.02, 1.25, 0.66, 0.19], [0.3, 0.8, 0.4, 0.5, 1.24, 0.5, 0.2],
  [0.45, 0.7, 0.3, 1.1, 1.0, 0.36, 0.22], [0.5, 0.52, 0.3, 1.17, 0.6, 0.3, 0.19], [-0.6, 0.45, 0.25, -1.02, 0.28, 0.34, 0.14], [0.62, 0.42, 0.25, 1.0, 0.24, 0.3, 0.13],
  [0.2, 0.7, 0.1, 0.6, 1.0, -0.3, 0.24], [-0.2, 0.7, 0.1, -0.6, 1.0, -0.3, 0.24], [0, 0.8, 0.1, 0, 1.14, -0.2, 0.24],
]);
const hillbilly = (x, v, n, ax, h) => {
  if (v < -0.45 && ax > 0.4) paint(max(abs(every(v + 0.72, 3, 0.16)) - 0.04, 0.5 - ax), MARK);
  if (abs(ax - 0.94) < 0.3) paint(max(1.02 - ax, hypot(v - 0.1, n - 0.04) - 0.26, -line(n, v, 0.04, 0.3, 0.04, -0.1, 0.028), -line(n, v, -0.13, 0.2, 0.21, 0.24, 0.028), -line(abs(n - 0.04), v, 0.03, 0.1, 0.17, -0.02, 0.028)), MARK);
  if (v < 0.02 || h > 1) return;
  if (n > 0.2) add(spikes(x < 0 ? -x : x, v, n, HILL_BROW), HAIR);
  add(plate(0.56 + 0.1 * cos(ax * 5) - 0.42 * smooth(0.6, 0.9, ax) - v, h, -0.1, 0.09, 0.08), HAIR);
  add(spikes(x, v, n, HILL_HAIR, dist() / 0.85 + 0.05), HAIR);
};
const HILL_BROW = leaves([[0.74, 0.44, 0.52, 0.03, 0.1, 0.82, 0.12]]);

// His Majesty: a golden crown pushed to the left, with red velvet, rubies and sapphires; brown curls at the right, thick
// brows over wide blue eyes, and a big dark mustache with a beard. Red coat with ermine.
const KING_CURLS = [[0.42, 0.78, 0.5, 0.12, 0.62, 0.66, 0.5, 0.15, 0.6, 0.46, 0.5, 0.13, 0.78, 0.28, 0.42, 0.11, 0.7, 0.08, 0.42, 0.03], [0.5, 0.92, 0.34, 0.13, 0.82, 0.84, 0.3, 0.16, 0.82, 0.6, 0.3, 0.14, 1.0, 0.42, 0.2, 0.12, 0.94, 0.18, 0.2, 0.03],
  [0.3, 1.0, 0.2, 0.14, 0.62, 1.06, 0.2, 0.16, 0.88, 0.98, 0.12, 0.14, 1.06, 0.78, 0.06, 0.11, 1.04, 0.58, 0.06, 0.03], [-0.55, 0.6, 0.4, 0.13, -0.8, 0.44, 0.34, 0.13, -0.76, 0.24, 0.34, 0.1, -0.88, 0.1, 0.26, 0.03]].map((t) => rope(t));
const KING_STACHE = [rope([0.05, -0.29, 0.85, 0.08, 0.26, -0.35, 0.84, 0.12, 0.5, -0.44, 0.64, 0.1, 0.7, -0.3, 0.48, 0.03]), rope([0.05, -0.62, 0.68, 0.12, 0.2, -0.7, 0.62, 0.1, 0.34, -0.84, 0.5, 0.03])];
const KING_BROW = rope([0.12, 0.23, 0.78, 0.06, 0.34, 0.34, 0.74, 0.085, 0.64, 0.3, 0.56, 0.03]);
const majesty = (x, v, n, ax, h) => {
  if (v < -0.3 && n < 0.5) { paint(max(hypot(every(ax - 0.75, 3, 0.18), every(v + 0.7, 4, 0.19)) - 0.045, 0.5 - ax), EXTRA); paint(max(abs(ax - 0.53) - 0.05, n - 0.4), TONGUE); }
  if (abs(ax - 0.94) < 0.3) paint(max(1.02 - ax, min(abs(hypot(v - 0.14, n - 0.04) - 0.07) - 0.025, line(v, n, -0.04, 0.0, 0.2, 0.12, 0.03))), TRIM);
  if (v < 0) {
    if (n > 0.2) for (const t of KING_STACHE) { const d = run(ax, v, n, t); add(d > 0.1 ? d : d + 0.01 * sin((ax * 0.4 - v) * 70), HAIR); }
    return;
  }
  add(run(ax, v, n, KING_BROW), HAIR);
  for (const t of KING_CURLS) { const d = run(x, v, n, t); add(d > 0.1 ? d : d + 0.013 * sin(x * 48 + 2.6 * sin(v * 15)), HAIR); }
  add(plate(0.5 - v, h, -0.1, 0.06), HAIR);
  // The crown: `up` along its axis, `f` to its front.
  const X = x + 0.12, V = v - 0.6, N = n - 0.26, a = X * 0.96 + V * 0.28, q = V * 0.96 - X * 0.28, up = q * 0.87 + N * 0.5, f = N * 0.87 - q * 0.5, r = hypot(a, f), R = 0.6 + 0.14 * up;
  if (r > 1.1 || abs(up) > 0.95) return;
  add(egg(a, up - 0.1, f, 0.55, 0.42, 0.55), GEM);
  add(smax(abs(r - R) - 0.05, abs(up - 0.08) - 0.13, 0.03), TRIM);
  add(hypot(r - R - 0.03, min(abs(up + 0.05), abs(up - 0.21))) - 0.035, TRIM);
  const s = PI / 4, t = atan2(a, f), i = round(t / s), g = r * sin(t - i * s), o = r * cos(t - i * s);
  if (o > 0.4 && up > 0) {
    add(limb(g, up, o, 0, 0.15, 0.63, 0, 0.36, 0.72, 0.1, 0.06), TRIM);
    add(limb(abs(g), up, o, 0, 0.36, 0.72, 0.12, 0.43, 0.73, 0.05, 0.035), TRIM);
    add(limb(g, up, o, 0, 0.36, 0.72, 0, 0.54, 0.75, 0.065, 0.015), TRIM);
  }
  add(egg(g, up - 0.08, o - 0.65, 0.09, 0.085, 0.06), i & 1 ? VISOR : TONGUE);
  // Four arches of beads up to the ruby.
  if (up > 0.1) add(hypot(min(abs(a), abs(f)), egg(a, up - 0.1, f, 0.57, 0.45, 0.57)) * 0.8 - 0.05 - 0.012 * sin(r * 45), TRIM);
  add(egg(a, up - 0.6, f, 0.11, 0.12, 0.11), TONGUE);
};

// Mushroom Kingdom: a red toadstool with cream spots pulled down to the sleepy eyes, its cream frill hanging out under the
// edge, with small toadstools growing out of it at the top left and low at the right.
const SHROOMS = [[-0.44, 0.76, 0.56, -0.54, 1.02, 0.72, 0.28], [-0.12, 0.84, 0.56, -0.12, 1.1, 0.7, 0.19], [0.66, 0.3, 0.66, 0.7, 0.48, 0.84, 0.25], [0.92, 0.14, 0.46, 0.99, 0.28, 0.6, 0.2]];
const SPOTS = [[-0.72, 0.52, 0.15, 0.12], [-0.14, 0.56, 0.2, 0.14], [0.3, 0.84, 0.21, 0.14], [0.26, 0.44, 0.11, 0.08], [0.8, 0.8, 0.13, 0.13]];
const mushroom = (x, v, n, ax, h) => {
  if (v < -0.1) return;
  if (v < 0.6) add(plate(0.15 - 0.1 * x * x + 0.025 * cos(x * 24) - v, h, -0.1, 0.12 + 0.03 * sin(x * 38), 0.08) * 0.8, EXTRA);
  // The cap, `up` along its axis and `f` to its front, and the spots.
  const V = v - 0.76, N = n - 0.12, up = V * 0.77 + N * 0.64, g = N * 0.77 - V * 0.64, f = g < 0 ? g * 1.2 : g, t = up < 0.3 ? atan2(x, f) : 0;
  const d = smax(egg(x, up - 0.02, f, 1.08, 0.42, 0.95), 0.03 - 0.035 * cos(t * 8 + 0.6) - up, 0.1) * 0.85;
  add(d, GEAR);
  if (d < 0.03) for (const [a, b, r, s] of SPOTS) paint(max(disc(x - a, v - b, r, s), 0.05 - up), MARK);
  for (const [a, b, c, p, q, s, r] of SHROOMS) {
    const X = x - p, W = v - q, M = n - s; if (sqrt(X * X + W * W + M * M) - r * 2 > dist()) continue;
    add(limb(x, v, n, a, b, c, p, q, s, r * 0.6, r * 0.4), EXTRA);
    const k = hypot(p - a, q - b, s - c), l = (X * (p - a) + W * (q - b) + M * (s - c)) / k, o = sqrt(max(0, X * X + W * W + M * M - l * l)), top = smax(disc(o, l, r, r * 0.6), -0.02 - l, 0.05);
    add(top, l < 0.0 ? EXTRA : GEAR);
    if (top < 0.02 && l > 0.02) paint(disc(X + r * 0.2, W - r * 0.1, r * 0.34, r * 0.26), MARK);
  }
};

// Lava Pizza: melted cheese lies over the whole head in long folds, with two holes for the sad eyes, and runs down the cheeks;
// red sauce at the left and the right, the crust along the right edge. A thread of cheese hangs from the chin.
const CHEESE = [-0.22, 1.14, -0.52, 0.98, -0.84, 0.62, -0.94, 0.22, -0.92, -0.08, -0.84, -0.24, -0.74, -0.26, -0.66, -0.12, -0.36, -0.15, -0.16, 0.0, 0, -0.1, 0.16, 0.0, 0.36, -0.15, 0.48, -0.2, 0.52, -0.46, 0.6, -0.53, 0.69, -0.46, 0.7, -0.2, 0.78, -0.18, 0.8, -0.32, 0.87, -0.35, 0.93, -0.2, 0.96, 0.3, 0.88, 0.66, 0.5, 1.02];
const DRIPS = [[0.6, -0.1, 0.62, 0.09, 0.6, -0.3, 0.66, 0.06, 0.6, -0.45, 0.62, 0.1], [0.86, -0.2, 0.4, 0.05, 0.86, -0.28, 0.4, 0.07], [-0.79, -0.08, 0.5, 0.06, -0.79, -0.18, 0.5, 0.085], [0, 0.2, 0.66, 0.08, 0, -0.03, 0.78, 0.08], [0.04, -0.54, 0.74, 0.04, 0.03, -0.86, 0.5, 0.035, 0.03, -0.96, 0.44, 0.065]].map((t) => rope(t));
const SAUCE = [[-0.24, 1.1, -0.52, 0.94, -0.82, 0.6, -0.84, 0.42, -0.68, 0.48, -0.54, 0.4, -0.42, 0.58, -0.2, 0.64, -0.1, 0.84], [0.46, 0.98, 0.8, 0.7, 0.92, 0.34, 0.88, 0.1, 0.78, 0.06, 0.74, 0.3, 0.6, 0.38, 0.62, 0.56, 0.4, 0.72, 0.3, 0.88]];
const CRUST = rope([0.3, 1.08, 0.06, 0.08, 0.66, 0.96, 0.08, 0.14, 0.94, 0.66, 0.06, 0.15, 1.02, 0.34, 0.04, 0.13, 0.98, 0.1, 0.06, 0.07]);
const pizza = (x, v, n, ax, h) => {
  if (h > 0.9 || (h > 0.4 && v < -0.7 && ax > 0.4)) return;
  add(run(x, v, n, CRUST), HORN);
  const hole = disc(ax - 0.37, v - 0.08, 0.2, 0.17), fold = v > 0 && v < 1.15 ? sin(atan2(x + 0.18, 1.3 - v) * 13 + 0.8) * smooth(0, 0.25, v) : 0;
  add(smax(plate(poly(x, v, CHEESE), h, -0.2, 0.1 + 0.045 * fold, 0.1), -hole, 0.1) * 0.8, GEAR);
  for (const t of DRIPS) melt(run(x, v, n, t), 0.08, GEAR);
  if (v > 0) for (const s of SAUCE) { const d = poly(x, v, s) + 0.03 * sin(x * 13) * sin(v * 15); if (d < dist() + 0.1) add(plate(d, h, 0, 0.17, 0.1) * 0.85, GEM); }
};

// Cthulhu: a swollen, shining octopus head sits on the dog down to the nose, its yellow eyes only slits under heavy brows. Arms
// with rows of pink suckers hang at both sides of the muzzle and roll up at their ends.
const OCTO = [[0.28, 0.0, 0.8, 0.1, 0.38, -0.24, 0.9, 0.13, 0.36, -0.5, 0.88, 0.11, 0.48, -0.7, 0.84, 0.085, 0.64, -0.64, 0.82, 0.06, 0.6, -0.52, 0.84, 0.035], [0.58, -0.02, 0.66, 0.11, 0.72, -0.2, 0.74, 0.13, 0.76, -0.42, 0.7, 0.11, 0.92, -0.58, 0.62, 0.08, 1.06, -0.46, 0.6, 0.055, 0.98, -0.36, 0.62, 0.03],
  [0.72, 0.08, 0.5, 0.1, 0.94, 0.0, 0.52, 0.11, 1.04, -0.16, 0.48, 0.085, 1.16, -0.1, 0.44, 0.055, 1.12, 0.02, 0.46, 0.03]].map((t) => rope(t, 3));
const CUPS = OCTO.map((t) => { const p = t.pts, out = []; for (let i = 8; i < p.length - 8; i += 4) if ((i / 4) & 1 || p[i + 3] > 0.1) out.push([p[i] - p[i + 3] * 0.25, p[i + 1], p[i + 2] + p[i + 3] * 0.88, p[i + 3] * 0.5]); return out; });
const cthulhu = (x, v, n, ax, h) => {
  if (abs(ax - 0.94) < 0.3) paint(max(1.0 - ax, hypot(v - 0.1, n - 0.04) - 0.33, sin((v + n * 0.6) * 21) * 0.05 + 0.02), MARK);
  if (v > -0.25) {
    melt(smax(egg(ax - 0.06, v - 0.54, n - 0.16, 0.86, 0.6, 0.78), -0.02 - v, 0.1), 0.05, GEAR);
    melt(egg(ax - 0.38, v - 0.4, n - 0.62, 0.36, 0.14, 0.28), 0.08, GEAR);
    eyes(x, v, n, { at: 0.42, up: 0.17, r: 0.18, deep: 0.7, open: -0.12, slant: 0.35, pupil: 0.045, lid: 0.06, skin: GEAR });
    paint(max(min(disc(x + 0.32, v - 0.74, 0.14, 0.09), disc(x - 0.24, v - 0.64, 0.1, 0.07), disc(x - 0.6, v - 0.7, 0.07, 0.1), disc(x + 0.64, v - 0.56, 0.06, 0.08), disc(x - 0.16, v - 0.94, 0.12, 0.06)), 0.1 - n), MARK);
  }
  if (v < 0.3 && n > 0.1) for (let k = 0; k < 3; k++) {
    const d = run(ax, v, n, OCTO[k]);
    add(d, TONGUE);
    if (d < 0.1) for (const [a, b, c, r] of CUPS[k]) add(ball(ax - a, v - b, n - c, r), HORN);
  }
};

// Technomancers: a helmet of clear cyan resin down to the nose, with thick glass tubes sticking out of it, two at the left,
// one at the right and short ones in front. No eyes. Grey fur, black cups with a glowing ring.
const aim = (a, b, c, p, q, s, l, r) => { const m = hypot(p, q, s); return [a, b, c, p / m, q / m, s / m, l, r]; };
const TUBES = [aim(-0.3, 0.72, 0.42, -0.14, 0.9, 0.4, 0.52, 0.15), aim(-0.62, 0.48, 0.42, -0.9, 0.5, 0.4, 0.5, 0.15), aim(0.46, 0.7, 0.4, 0.5, 0.8, 0.45, 0.5, 0.15), aim(0.08, 0.56, 0.6, 0.05, 0.3, 1, 0.36, 0.16), aim(0.52, 0.34, 0.5, 0.45, 0.1, 1, 0.34, 0.14), aim(-0.36, 0.3, 0.56, -0.3, 0, 1, 0.32, 0.14)]
  .flatMap((t) => [t, [...t.slice(0, 6), t[6] * 0.55, t[7] + 0.055]]);
const techno = (x, v, n, ax, h) => {
  if (abs(ax - 0.94) < 0.3) { paint(max(1.0 - ax, abs(hypot(v - 0.1, n - 0.04) - 0.27) - 0.035), GEM); paint(max(1.0 - ax, abs(n - 0.04) - 0.03, abs(v - 0.1) - 0.13), BODY); }
  if (v < -0.3 && n > 0.1) paint(min(line(x, v, 0.05, -0.55, 0.02, -0.85, 0.035), line(ax, v, 0.34, -0.7, 0.74, -0.4, 0.035)), GEM);
  if (v < -0.1) return;
  const low = 0.04 + 0.08 * cos(ax * 4), d = egg(x, v - 0.36, n - 0.08, 0.92, 0.72, 0.74);
  add(smax(d, low - v, 0.05), GEAR);
  add(hypot(d, v - low - 0.03) * 0.9 - 0.06, GEAR);
  for (let i = 0; i < TUBES.length; i++) {
    const t = TUBES[i], X = x - t[0], V = v - t[1], N = n - t[2], a = X * t[3] + V * t[4] + N * t[5], o = sqrt(max(0, X * X + V * V + N * N - a * a));
    if (max(o - t[7], abs(a - t[6] / 2) - t[6] / 2) > dist()) continue;
    add(smax(o - t[7], abs(a - t[6] / 2) - t[6] / 2, 0.04), GEAR);
    if (!(i & 1)) carve(max(o - t[7] * 0.55, t[6] - 0.07 - a), 0.03, GEM);
  }
};

// Silk Road: a white turban wound from the middle to both sides over a violet cloth, a ruby in gold on the front with golden
// cords from it, and a violet plume that arches over the top. Curled black mustache and a goatee, a grudging look.
const TURBAN = [[0.02, 0.6, 0.66, 0.1, 0.4, 0.46, 0.72, 0.13, 0.78, 0.3, 0.48, 0.13, 0.98, 0.2, 0.16, 0.09], [0.04, 0.7, 0.64, 0.11, 0.42, 0.66, 0.66, 0.15, 0.82, 0.54, 0.38, 0.14, 1.02, 0.4, 0.06, 0.1], [0.04, 0.8, 0.56, 0.11, 0.4, 0.84, 0.52, 0.15, 0.76, 0.76, 0.24, 0.14, 0.94, 0.6, -0.04, 0.1], [0, 0.94, 0.42, 0.12, 0.3, 1.0, 0.36, 0.13, 0.6, 0.94, 0.1, 0.13, 0.78, 0.8, -0.14, 0.1]].map((t) => rope(t));
const CORD = [rope([0.12, 0.56, 0.84, 0.04, 0.42, 0.33, 0.8, 0.04, 0.76, 0.18, 0.54, 0.04, 0.98, 0.1, 0.2, 0.035]), rope([0.14, 0.68, 0.84, 0.032, 0.46, 0.57, 0.84, 0.032, 0.86, 0.4, 0.5, 0.032, 1.05, 0.28, 0.14, 0.03])];
const PLUME = rope([-0.02, 0.8, 0.82, 0.07, -0.34, 0.86, 0.84, 0.12, -0.72, 0.78, 0.66, 0.15, -0.84, 0.96, 0.5, 0.15, -0.55, 1.12, 0.5, 0.14, -0.15, 1.17, 0.5, 0.1, 0.22, 1.12, 0.5, 0.03]);
const STACHE = rope([0.16, -0.36, 0.84, 0.05, 0.34, -0.46, 0.78, 0.065, 0.52, -0.52, 0.64, 0.045, 0.64, -0.44, 0.56, 0.03, 0.62, -0.34, 0.56, 0.02]);
const silk = (x, v, n, ax, h) => {
  if (abs(ax - 0.94) < 0.3) { paint(max(1.0 - ax, abs(hypot(v - 0.1, n - 0.04) - 0.27) - 0.035), TRIM); paint(max(1.0 - ax, abs(n - 0.04) - 0.03, abs(v - 0.1) - 0.13), MARK); }
  if (v < -0.4 && ax > 0.4 && n < 0.45) paint(abs(every(v + 0.72, 3, 0.17)) - 0.045, MARK);
  if (v < 0 && n > 0.2) { add(run(ax, v, n, STACHE), HAIR); add(limb(x, v, n, 0, -0.6, 0.74, 0, -0.86, 0.62, 0.09, 0.015), HAIR); }
  if (v < 0) return;
  if (v < 0.4 && n > 0.3) add(limb(ax, v, n, 0.14, 0.17, 0.76, 0.6, 0.28, 0.6, 0.05, 0.035), HAIR);
  add(plate(0.27 + 0.05 * ax - v, h, -0.1, 0.1), EXTRA);
  add(egg(x, v - 0.62, n - 0.06, 0.92, 0.5, 0.64), GEAR);
  for (const t of TURBAN) add(run(ax, v, n, t), GEAR);
  for (const t of CORD) { const d = run(ax, v, n, t); add(d > 0.1 ? d : d + 0.008 * sin((ax - v) * 60), TRIM); }
  const p = run(x, v, n, PLUME);
  add(p > 0.1 ? p : p + 0.022 * sin(atan2(v - 0.7, x + 0.36) * 26), HORN);
  add(smax(disc(x, v - 0.66, 0.2, 0.23), abs(n - 0.84) - 0.09, 0.05), TRIM);
  add(egg(x, v - 0.66, n - 0.92, 0.13, 0.16, 0.1), GEM);
};

// Herculean: the forehead is a Hercules beetle's. A fat horn rises from between the eyes and forks at the top, the smooth shell
// has a ridge and two thorns at each side, and the brows are two more plates of it over amber eyes.
const HERC_HORN = rope([0, 0.16, 0.6, 0.18, 0, 0.4, 0.8, 0.24, -0.01, 0.68, 0.98, 0.18, -0.02, 0.92, 0.98, 0.14]);
const HERC_FORK = rope([0, 0.88, 0.98, 0.14, 0.16, 1.02, 0.94, 0.12, 0.36, 1.12, 0.9, 0.085, 0.58, 1.12, 0.84, 0.015]), HERC_TIP = rope([0.3, 1.08, 0.9, 0.08, 0.4, 1.18, 0.88, 0.05, 0.42, 1.25, 0.88, 0.01], 1);
const HERC_SIDE = [[0.3, 0.42, 0.62, 0.1, 0.62, 0.6, 0.5, 0.15, 0.98, 0.96, 0.4, 0.02], [0.62, 0.34, 0.46, 0.12, 0.84, 0.4, 0.4, 0.12, 1.06, 0.54, 0.36, 0.02], [0.24, 0.6, 0.6, 0.06, 0.4, 0.86, 0.42, 0.09, 0.5, 1.06, 0.2, 0.03]].map((t) => rope(t));
const HERC_BROW = leaves([[0.8, 0.4, 0.42, 0.08, 0.12, 0.84, 0.13]]);
const hercules = (x, v, n, ax, h) => {
  if (v < -0.1) return;
  add(plate(0.22 + 0.2 * ax - v, h, -0.1, 0.09, 0.06), GEAR);
  for (const t of HERC_SIDE) melt(run(ax, v, n, t), 0.1, GEAR);
  add(spikes(ax, v, n, HERC_BROW, dist() / 0.85 + 0.05), TRIM);
  melt(run(x, v, n, HERC_HORN), 0.14, HORN);
  melt(min(run(ax, v, n, HERC_FORK), run(ax, v, n, HERC_TIP)), 0.05, HORN);
};

// Berserker: half a human skull is worn over the right side of the face, steel spikes along its crown; at the left a steel
// band over fur with a big bone horn, one red eye, blood across both. Teeth on the collar.
const BONE_HORN = rope([-0.5, 0.66, 0.4, 0.22, -0.72, 0.82, 0.46, 0.18, -0.82, 1.0, 0.48, 0.12, -0.74, 1.2, 0.48, 0.02]);
const STUDS = leaves([[-0.16, 0.88, 0.5, -0.26, 1.22, 0.62, 0.16], [0.14, 0.94, 0.52, 0.14, 1.25, 0.64, 0.16], [0.46, 0.9, 0.5, 0.56, 1.22, 0.6, 0.16], [0.76, 0.72, 0.4, 0.98, 1.0, 0.46, 0.15], [0.9, 0.48, 0.26, 1.12, 0.66, 0.3, 0.13]]);
const berserker = (x, v, n, ax, h) => {
  if (abs(ax - 0.94) < 0.3) paint(max(1.0 - ax, min(disc(abs(n - 0.04) - 0.08, v - 0.14, 0.055), disc(n - 0.04, v - 0.03, 0.03), max(abs(every(n - 0.04, 3, 0.07)) - 0.015, abs(v + 0.08) - 0.05))), EXTRA);
  // Teeth hang from the collar.
  if (v < -0.1 && n < 0.6) { const a = atan2(x / 0.88, -(v + 0.2) / 0.79), s = PI / 9, b = a - clamp(round(a / s), -4, 4) * s, r = hypot(x / 0.88, (v + 0.2) / 0.79) * 0.82; add(limb(r * sin(b), r * cos(b), n, 0, 0.88, 0.24, 0, 1.03, 0.34, 0.075, 0.012) * 0.8, TOOTH); }
  if (v < -0.6) return;
  if (x < 0.1) {
    add(plate(max(0.36 - v, x - 0.1), h, -0.1, 0.05), BODY);
    add(plate(max(abs(v - 0.4 - 0.05 * x) - 0.1, x - 0.1), h, -0.1, 0.12), GEAR);
    for (let i = 0; i < 3; i++) add(ball(x + 0.2 + 0.25 * i, v - 0.39 + 0.01 * i, h - 0.12, 0.055), GEAR);
    const d = run(x, v, n, BONE_HORN);
    add(d > 0.1 ? d : d + 0.008 * sin((v - x * 0.4) * 60), HORN);
  }
  // The skull, a good tenth larger than the numbers say: crown, cheekbone, jaw with teeth.
  if (x > -0.6) {
    const k = 1.13, u = (x - 0.42) / k, w = (v - 0.3) / k + 0.3, m = (n - 0.6) / k + 0.56, au = abs(u);
    add(smax(egg(u + 0.02, w - 0.42, m - 0.18, 0.62, 0.54, 0.7), 0.06 - w, 0.1) * k, HORN);
    if (m > 0 && w < 0.6) {
      melt(egg(au - 0.36, w - 0.02, m - 0.5, 0.17, 0.13, 0.26) * k, 0.08, HORN);
      melt(egg(u, w + 0.1, m - 0.62, 0.3, 0.2, 0.24) * k, 0.08, HORN);
      carve(egg(au - 0.24, w - 0.22, m - 0.86, 0.175, 0.165, 0.24) * k, 0.04, EXTRA);
      carve(max(poly(au, w, [0, 0.1, 0.1, -0.06, 0.05, -0.09, 0, -0.05]), 0.7 - m), 0.03, EXTRA);
      add(limb(every(u, 6, 0.095), w, m, 0, -0.22, 0.8 - 0.8 * u * u, 0, -0.32, 0.78 - 0.8 * u * u, 0.045, 0.036) * k, TOOTH);
    }
    add(spikes(x, v, n, STUDS, dist() / 0.85 + 0.05), GEAR);
    paint(max(min(poly(x, v, [-0.34, 0.72, 0.0, 0.66, 0.3, 0.44, 0.1, 0.46, -0.02, 0.04, -0.1, 0.42, -0.24, 0.54]), line(x, v, 0.2, 0.8, 0.38, 0.6, 0.05)), 0.3 - n), TONGUE);
  }
};

// Lollipop Maniac: the head is buried in sweets: a big ball of clear green sugar in its wrapper over the left eye, a red and
// white ball on a stick in the middle, a striped wheel above the right eye, a candy cane beside it, an orange one on top.
const CANE = rope([0.56, -0.14, 0.64, 0.1, 0.62, 0.14, 0.7, 0.1, 0.7, 0.4, 0.66, 0.1, 0.88, 0.52, 0.54, 0.1, 1.04, 0.4, 0.46, 0.1, 1.06, 0.16, 0.42, 0.095]);
const HOOK = rope([0.04, 0.86, 0.46, 0.075, 0.02, 1.04, 0.52, 0.075, -0.1, 1.17, 0.54, 0.075, -0.26, 1.12, 0.54, 0.07]);
const lollipop = (x, v, n, ax, h) => {
  if (ax > 0.4 && v < -0.2) paint(max(sin((ax + v * 0.7) * 17) * 0.05, n - 0.5), MARK);
  if (abs(ax - 0.94) < 0.3) paint(max(0.86 - ax, hypot(v - 0.1, n - 0.04) - 0.36, sin(atan2(v - 0.1, n - 0.04) * 5) * 0.05), MARK);
  if (v < -0.4) return;
  add(plate(0.18 - v, h, -0.1, 0.05), MARK);
  // The green ball, its seam, and the twist of paper at both ends.
  const X = x + 0.44, V = v - 0.42, d = ball(X, V, n - 0.6, 0.5), s = V - 0.25 * X;
  add(d, GEM);
  add(hypot(d, s) - 0.04, GEM);
  for (const [a, b, p, q] of [[-0.86, -0.04, -0.55, -0.6], [-0.02, 0.1, 0.45, -0.5]]) {
    const m = hypot(p, q), t = ((x - a) * p + (v - b) * q) / m, w = ((x - a) * -q + (v - b) * p) / m;
    if (hypot(t, w) < 0.6) add(smax(max(abs(w) - 0.05 - 0.75 * t, t - 0.22, -0.06 - t), abs(n - 0.62 - 0.03 * sin(w * 45)) - 0.035, 0.03) * 0.75, EXTRA);
  }
  // The wheel, wound in red, white and green.
  const a = x - 0.42, b = v - 0.82, r = hypot(a, b), wheel = hypot(max(r - 0.31, 0), n - 0.66) - 0.11;
  add(wheel, HORN);
  if (wheel < 0.03) { const t = sin(atan2(b, a) * 3 + r * 15); paint(0.25 - t, TONGUE); paint(t + 0.72, MARK); }
  // The red ball on its stick.
  const c = ball(x - 0.24, v - 0.2, n - 0.86, 0.23);
  add(limb(x, v, n, 0.24, 0.2, 0.84, 0.36, -0.14, 0.78, 0.055), HORN);
  add(c, TONGUE);
  if (c < 0.03) paint(abs(every(v - 0.2 - (x - 0.24) * 0.4, 3, 0.15)) - 0.032, HORN);
  const e = run(x, v, n, CANE);
  add(e, HORN);
  if (e < 0.03) paint(sin((x * 0.5 + v) * 27) * 0.03, TONGUE);
  add(run(x, v, n, HOOK), TRIM);
};

// Predator's Gaze: a mantis shrimp. Two tall slanting eyes in thick violet rims, red in white with a black zigzag down the
// middle, a red shield between them, two trumpets on top and a fan of five fingers at each side. No eyes of the dog.
const FAN = [[0.94, 0.5, 0.94, 0.94, 0.05], [0.96, 0.46, 1.1, 0.8, 0.05], [0.96, 0.4, 1.17, 0.62, 0.05], [0.96, 0.32, 1.18, 0.42, 0.05], [0.94, 0.26, 1.12, 0.22, 0.05]];
const predator = (x, v, n, ax, h) => {
  if (v < 0.1) paint(max(sin((v + 0.12 * cos(ax * 7)) * 34) * 0.03 + 0.008, 0.36 - ax, 0.05 - n), MARK);
  if (v < -0.25) return;
  add(smax(egg(x, v - 0.4, n - 0.08, 0.92, 0.62, 0.72), 0.02 - v, 0.08), GEAR);
  if (ax > 0.6) for (const [a, b, c, d, r] of FAN) add(limb(ax, v, n, a - 0.12, b - 0.04, 0.3, c, d, 0.36, r, r + 0.02), GEAR);
  add(plate(poly(ax, v, [0, -0.06, 0.14, 0.04, 0.1, 0.4, 0.28, 0.8, 0.16, 0.92, 0, 0.86]), h, 0, 0.22, 0.08), TRIM);
  // The eyes lean outwards.
  const a = ax - 0.46, b = v - 0.34, p = a * 0.95 - b * 0.3, q = b * 0.95 + a * 0.3, e = disc(p, q, 0.27, 0.39);
  if (e < 0.4 && n > 0) {
    carve(max(e, 0.55 - n), 0.04, VISOR);
    add(egg(p, q, n - 0.46, 0.27, 0.39, 0.36), VISOR);
    paint(max(disc(p + 0.02, q, 0.155, 0.27), 0.5 - n), GEM);
    paint(max(abs(p + 0.02 - 0.05 * sin(q * 26)) - 0.032, abs(q) - 0.21, 0.5 - n), EXTRA);
    add(hypot(e, n - 0.72 + 0.35 * max(0, a)) * 0.9 - 0.055, GEAR);
  }
  // Trumpets.
  const t = (ax - 0.27) * 0.23 + (v - 0.82) * 0.76 + (n - 0.42) * 0.61, o = sqrt(max(0, (ax - 0.27) ** 2 + (v - 0.82) ** 2 + (n - 0.42) ** 2 - t * t)), w = 0.065 + 0.09 * smooth(0.22, 0.46, t);
  add(smax(o - w, abs(t - 0.23) - 0.23, 0.03) * 0.8, GEAR);
  carve(max(o - w + 0.05, 0.38 - t), 0.03, GEM);
};

const bare = { eyes: false, wrinkles: false };
export const COSTUMES = {
  genie: costume('Genie', dog(genie, { ...bare, ears: false })),
  orangehillbilly: costume('Orange Hillbilly', dog(hillbilly, { wrinkles: false, eyes: { r: 0.2, up: 0.08, at: 0.36, open: 0.45, slant: 0.45, pupil: 0.06 } })),
  hismajesty: costume('His Majesty', dog(majesty, { wrinkles: false, eyes: { r: 0.17, up: 0.08, at: 0.36, open: 0.5, slant: 0.3, pupil: 0.085 } })),
  mushroomkingdom: costume('Mushroom Kingdom', dog(mushroom, { wrinkles: false, eyes: { r: 0.17, up: 0.04, open: 0.1, slant: 0.05, pupil: 0.085 } })),
  lavapizza: costume('Lava Pizza', dog(pizza, { wrinkles: false, eyes: { r: 0.17, up: 0.08, at: 0.37, open: 0.3, slant: -0.3, pupil: 0.1 } })),
  cthulhu: costume('Cthulhu', dog(cthulhu, bare)),
  technomancers: costume('Technomancers', dog(techno, bare)),
  silkroad: costume('Silk Road', dog(silk, { wrinkles: false, eyes: { r: 0.19, up: 0.06, open: 0.3, slant: 0.35, pupil: 0.085, look: [0.04, 0] } })),
  herculean: costume('Herculean', dog(hercules, { wrinkles: false, eyes: { r: 0.19, up: 0.06, open: 0.2, slant: 0.4, pupil: 0.085 } })),
  berserker: costume('Berserker', dog(berserker, { wrinkles: false, eyes: { one: -1, r: 0.17, up: 0.08, open: 0.4, slant: 0.2, pupil: 0.08 } })),
  lollipopmaniac: costume('Lollipop Maniac', dog(lollipop, bare)),
  predatorsgaze: costume("Predator's Gaze", dog(predator, bare)),
};
