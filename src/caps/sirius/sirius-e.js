// Costumes of Artkey's Sirius, group e: see sirius.js for the dog under them.

import {
  costume, dog, plate, hoop, button, VISOR, FUR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, clamp, smax, smin, smooth, ball, disc, poly, line, egg, limb, tube } from '../../render/sdf.js';
import { supple, wave } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, PI } = Math;

/** The glass dome of the first ones, a little fatter, down to the height `edge` of v. */
const dome = (x, v, n, edge, grow = 0) => smax(egg(x, v - 0.13, n - 0.02, 0.88 + grow, 0.8 + grow, 0.8 + grow), edge - v, 0.05);

/** A star of five points, r from the middle to a tip; fat 0.38 is the common one, more is plumper. */
const star = (x, y, r, fat = 0.38) => {
  const a = PI / 5, t = atan2(x, y), s = abs(t - 2 * a * Math.round(t / (2 * a))), l = hypot(x, y), p = l * sin(s), q = l * cos(s) - r;
  const bx = fat * r * sin(a), by = fat * r * cos(a) - r, k = clamp((p * bx + q * by) / (bx * bx + by * by));
  return hypot(p - bx * k, q - by * k) * (p * by - q * bx > 0 ? -1 : 1);
};

/** What sits on the outer side of the ear cups: a disc, or with r0 a ring, drawn on them. */
const onCup = (v, n, ax, r1, r0 = 0) => { const r = hypot(v - 0.1, n - 0.04); return max(r - r1, r0 - r, 1.0 - ax); };

// Moon Walker: the whole forehead is a glass visor with a cratered moon in it. Its rim swings over the nose and hangs
// down over both cheeks. Red, white and blue stripes on the ears and the shoulders.
const CRATERS = [[0.02, 0.4, 0.1], [0.4, 0.44, 0.13], [0.3, 0.12, 0.12], [0.62, 0.2, 0.08], [-0.14, 0.12, 0.08], [-0.36, 0.3, 0.12], [0.14, 0.62, 0.07]];
const moonwalker = (x, v, n, ax, h) => {
  // Ears, the brown frame round the glass, and the shoulders.
  if (v > 0.3 && n > -0.3 && hypot(v - 0.1, n - 0.04) > 0.37) { const t = ax * 0.62 + v * 0.78; paint(t - 1.0, GEAR); paint(max(1.0 - t, t - 1.12), TONGUE); paint(max(1.12 - t, t - 1.26), GEM); }
  if (v < -0.3 && ax > 0.5 && egg(ax - 0.72, v + 0.72, n + 0.04, 0.37, 0.46, 0.38) < 0) { const t = ax * 0.75 - v * 0.6; paint(t - 0.82, GEM); paint(abs(t - 1.02) - 0.045, TONGUE); paint(abs(t - 1.2) - 0.045, TONGUE); }
  paint(onCup(v, n, ax, 0.27), TOOTH); paint(onCup(v, n, ax, 0.2), HORN);
  if (h > 0.4) return;
  const edge = -0.04 - 0.24 * smooth(0.12, 0.42, ax) + 0.12 * smooth(0.55, 0.9, ax), g = egg(x, v - 0.1, n - 0.04, 0.9, 0.84, 0.84);
  add(smax(g, (edge - v) * 0.55, 0.04), VISOR);
  if (g < 0.05 && n > 0) {
    const m = disc(x - 0.1, v - 0.24, 0.72, 0.46) + 0.05 * sin(x * 13) + 0.04 * sin(v * 17 + x * 5);
    paint(m, MARK);
    if (m < 0) for (const [a, b, r] of CRATERS) { const c = hypot(x - a, v - b); if (c < r * 1.6) { melt(hypot(c - r, g) - 0.02, 0.04, MARK); paint(c - r * 0.62, EXTRA); } }
  }
  add(smax(abs(v - edge) * 0.55 - 0.032, abs(g) - 0.05, 0.03), TRIM);
};

// Radioactive: green glass, broken open over the nose, with slime that drips from the break, and the canister of a gas
// mask that sticks out over the left temple.
const BREAK = [-0.66, -0.34, -0.52, -0.2, -0.42, -0.24, -0.32, -0.04, -0.2, 0.02, -0.05, 0.3, 0.1, 0.08, 0.22, -0.02, 0.38, 0.02, 0.52, -0.12, 0.68, -0.34, 0.6, -1.2, -0.6, -1.2];
const CAN = [-0.46, 0.5, 0.4], CU = [-0.535, 0.535, 0.654], CP = [0.707, 0.707, 0], CQ = [-0.462, 0.462, -0.756];
const radioactive = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.24, 0.17), GEM);
  const g = dome(x, v, n, -9), b = poly(x, v, BREAK);
  add(smax(g, max(-0.3 - v, -b), 0.03), VISOR);
  if (g < 0.1) {
    paint(max(v - 0.2 - 0.12 * sin(x * 4 + 1), g - 0.05, -0.32 - v, -b), GEAR);
    if (n > 0) paint(max(disc(ax - 0.42 + 0.3 * (v - 0.08), v - 0.09 - 0.3 * (ax - 0.42), 0.17, 0.06), -b), MARK);
    if (n > 0) add(smax(abs(b) - 0.02, abs(g) - 0.035, 0.02), TRIM);
  }
  // Slime.
  if (v < 0.1 && n > 0.3) melt(min(limb(x, v, n, -0.36, -0.14, 0.78, -0.35, -0.42, 0.78, 0.055, 0.1), limb(x, v, n, 0.36, -0.04, 0.76, 0.42, -0.26, 0.76, 0.06, 0.105), limb(x, v, n, -0.5, -0.24, 0.66, -0.52, -0.36, 0.68, 0.05, 0.06)), 0.04, GEM);
  // The canister, from the temple out: a neck, a ring, the box with four holes in its end.
  const a = x - CAN[0], c = v - CAN[1], e = n - CAN[2], t = a * CU[0] + c * CU[1] + e * CU[2];
  if (hypot(a, c, e) > 1.2) return;
  const p = a * CP[0] + c * CP[1], q = a * CQ[0] + c * CQ[1] + e * CQ[2], r = hypot(p, q);
  add(smax(r - 0.17, abs(t - 0.2) - 0.25, 0.04), HORN);
  add(smax(r - 0.25, abs(t - 0.24) - 0.05, 0.05), HORN);
  add(smax(r - 0.28, abs(t - 0.56) - 0.12, 0.06), HORN);
  if (t > 0.5) { const s = abs(p + q) * 0.707, w = abs(p - q) * 0.707; carve(max(disc(max(s, w) - 0.145, min(s, w), 0.095, 0.075), 0.6 - t), 0.03, EXTRA); }
};

// Ultra Aurora: a peaked hood of shimmering resin, with a ridge down its middle and a second edge inside the first. A black
// dog with violet eyes scowls out from under it.
const HOOD = [0, 1.16, 0.26, 0.98, 0.56, 0.84, 0.82, 0.5, 0.93, 0.1, 0.92, -0.12, 0.8, -0.06, 0.62, 0.17, 0.34, 0.36, 0, 0.5];
const ultraaurora = (x, v, n, ax, h) => {
  if (v > 0 && n > 0.3 && h < 0.3) { melt(limb(ax, v, h, 0.06, 0.14, 0.05, 0.56, 0.32, 0.03, 0.06, 0.03), 0.05, LID); melt(limb(ax, v, h, 0.05, 0.3, 0.0, 0.36, 0.4, 0.0, 0.05, 0.03), 0.05, FUR); }
  if (h > 0.6 || v < -0.3) return;
  const d = poly(ax, v, HOOD), in1 = line(ax, v, 0, 0.5, 0.34, 0.36, 0) , in2 = min(in1, line(ax, v, 0.34, 0.36, 0.62, 0.17, 0), line(ax, v, 0.62, 0.17, 0.9, -0.1, 0));
  const ridge = 0.12 * smooth(0.3, 0, ax), up = 0.13 + ridge + 0.1 * smooth(0.13, 0.2, in2);
  add(plate(d, h, -0.1, up, 0.05) * 0.85, GEAR);
  if (d < 0.05) { paint(max(in2 - 0.15, d - 0.05), TRIM); carve(max(abs(in2 - 0.34) - 0.015, up - 0.05 - h, d + 0.04, 0.12 - ax), 0.05); }
};

// Mr. Balloon: two big balloon stars over the eyes, blue and pink, a rainbow over the forehead and yellow balls between them.
const puff = (x, v, n, r, lean, turn, fat) => {
  const c = cos(turn), s = sin(turn), d = star(x * c + v * s, v * c - x * s, r - 0.13, 0.52) - 0.13, q = n + lean * x;
  return d > 0.5 ? d - 0.1 : hypot(max(d + fat, 0), max(abs(q) - 0.05 * smooth(0, -0.2, d), 0)) - fat;
};
const BOW = [[0.66, GEAR], [0.53, TOOTH], [0.41, EXTRA], [0.29, GEM]];
const mrballoon = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.24), TOOTH);
  if (n > -0.2 && v > 0.1) { const r = hypot(x + 0.14, v - 0.42); for (const [R, m] of BOW) add(max(hypot(r - R, (n - 0.5) * 0.45) - 0.09, 0.2 - v), m); }
  if (v > 0) { add(ball(x - 0.28, v - 0.96, n - 0.5, 0.26), HORN); add(ball(x + 0.02, v - 0.4, n - 0.78, 0.19), HORN); add(ball(x + 0.86, v - 0.56, n - 0.3, 0.2), HORN); add(ball(x - 0.98, v - 0.62, n - 0.32, 0.18), HORN); }
  add(puff(x + 0.53, v - 0.15, n - 0.78, 0.56, -0.3, 0.12, 0.16), EXTRA);
  add(puff(x - 0.55, v - 0.36, n - 0.76, 0.56, 0.3, -0.3, 0.16), GEAR);
};

// Dewdrop: a cap of green resin like running water, full of carved waves, whose edge lies on two big wet eyes that look up.
const WAVES = [[-0.24, 0.9, 0.3], [0.26, 0.9, 0.3], [-0.52, 0.62, 0.32], [0.54, 0.62, 0.32], [0.0, 0.62, 0.34], [-0.74, 0.28, 0.3], [0.76, 0.28, 0.3], [-0.3, 0.34, 0.31], [0.32, 0.34, 0.31], [-0.82, -0.02, 0.24], [0.84, -0.02, 0.24], [0.0, 0.08, 0.32]];
const dewdrop = (x, v, n, ax, h) => {
  if (n > 0.3 && v < 0.4) {
    melt(limb(ax, v, n, 0.24, -0.16, 0.7, 0.64, -0.12, 0.56, 0.05, 0.04), 0.06, LID);
    add(ball(ax - 0.44, v - 0.02, n - 0.49, 0.25), EYE);
    paint(max(hypot(ax - 0.42, v - 0.09) - 0.115, 0.5 - n), IRIS);
  }
  paint(onCup(v, n, ax, 0.28, 0.2), TRIM);
  if (h > 0.4) return;
  const edge = 0.0 + 0.2 * smooth(0.12, 0.38, ax) - 0.3 * smooth(0.52, 0.84, ax) + 0.015 * sin(x * 23), g = dome(x, v, n, -9, 0.02);
  let cut = 0;
  if (g < 0.1) for (const [a, b, r] of WAVES) { const q = hypot(x - a, v - b); if (q < r) cut = cos((r - q) * 50); }
  cut *= smooth(0.14, 0.4, hypot(x, (v - 0.2) * 1.2)) * smooth(-0.3, 0.05, n);
  add(smax(g + 0.014 * cut, (edge - v) * 0.6, 0.05), GEAR);
  if (g < 0.06 && v > edge) paint(0.6 - cut, EXTRA);
};

// Second of September: the red glass dome with a big golden star in it.
const secondofseptember = (x, v, n, ax, h) => {
  if (h > 0.5) return;
  const g = dome(x, v, n, -9);
  add(smax(g, -0.12 - v, 0.05), VISOR);
  if (n < 0.2) return;
  const d = star(x * 0.98 + v * 0.17 - 0.06, v * 0.98 - x * 0.17 - 0.38, 0.44, 0.42);
  add(max(d, (g - 0.02 + d * 0.8) / 1.28, -0.1 - g), GEAR);
};

// Royal Purple: a mop of fat black curls down to the brows and the ear cups, on a purple dog with a golden nose.
const CURLS = [
  [-0.2, 0.97, 0.17, 1], [0.16, 0.99, 0.17, 4], [-0.5, 0.82, 0.18, 2.4], [0.46, 0.84, 0.18, 5.2], [-0.02, 0.77, 0.19, 0.4], [-0.72, 0.58, 0.17, 3.4], [0.74, 0.58, 0.17, 0.2], [-0.3, 0.62, 0.18, 5.4], [0.27, 0.62, 0.18, 2.2],
  [-0.52, 0.46, 0.16, 0.9], [0.52, 0.47, 0.16, 4], [-0.1, 0.5, 0.15, 2.6], [0.14, 0.47, 0.13, 0.6], [-0.82, 0.32, 0.14, 2], [0.83, 0.32, 0.14, 5], [-0.7, 0.26, 0.11, 1], [0.71, 0.26, 0.11, 3.6], [-0.85, 0.08, 0.13, 4.4], [0.86, 0.08, 0.13, 1.2],
].map((c, i) => [...c, 0.08 + 0.035 * (i % 3)]);
const royalpurple = (x, v, n, ax, h) => {
  if (v > 0.4 && n > -0.3 && h > 0.3) { const t = ax * 0.62 + v * 0.78; paint(1.16 - t, GEAR); paint(1.3 - t, GEM); }
  if (v < 0 && ax > 0.4 && h > 0.2) { const a = atan2(v + 0.2, ax); if (egg(x, v + 0.37, n - 0.13, 0.87, 0.62, 0.6) > 0) paint(sin(a * 30) * 0.1, HORN); }
  if (v > -0.25 && h < 0.4) {
    add(smax(h - 0.09, 0.4 - 0.62 * smooth(0.55, 0.85, ax) - v, 0.06), HAIR);
    for (const [a, b, R, turn, up] of CURLS) {
      const p = x - a, q = v - b, r = hypot(p, q);
      if (r > R + 0.15) continue;
      add((egg(p, q, h - up, R, R, 0.1) + 0.02 * sin(r * 48 - atan2(q, p) + turn)) * 0.75, HAIR);
    }
  }
  if (n > 0.3 && v > 0.1 && v < 0.5) add(limb(ax, v, h, 0.13, 0.19, 0.09, 0.5, 0.31, 0.09, 0.045, 0.03), HAIR);
};

// Lotus Bloom: a whole lotus flower instead of a hat, wider than the head. Broad petals, pale at the foot and pink at the
// rim: one stands over the nose, one leans out to the right, one hangs beside the nose and one sticks far out to the
// left. More of them behind, and the yellow seed head between them at the top right.
const petal = (x0, v0, n0, x1, v1, n1, W, T = 0.1) => { const l = hypot(x1 - x0, v1 - v0, n1 - n0) / 2, w = hypot(x1 - x0, v1 - v0); return { x: (x0 + x1) / 2, v: (v0 + v1) / 2, n: (n0 + n1) / 2, a: (x1 - x0) / 2 / l, b: (v1 - v0) / 2 / l, c: (n1 - n0) / 2 / l, s: (x1 - x0) / w, t: (v1 - v0) / w, l, W, T }; };
const PETALS = [
  petal(-0.1, -0.13, 0.86, -0.18, 0.68, 0.94, 0.44), petal(0.06, -0.04, 0.96, 0.82, -0.3, 0.88, 0.2), petal(0.14, 0.06, 0.7, 1.0, 0.6, 0.76, 0.34), petal(-0.1, 0.02, 0.62, -1.17, 0.1, 0.68, 0.21), petal(0.26, 0.02, 0.48, 1.15, 0.1, 0.52, 0.23),
  petal(-0.06, 0.24, 0.48, -0.1, 1.0, 0.58, 0.42), petal(-0.26, 0.1, 0.26, -1.02, 0.68, 0.36, 0.3), petal(0.24, 0.24, 0.3, 0.72, 0.98, 0.4, 0.38), petal(-0.3, 0.3, 0.04, -0.76, 1.06, 0.12, 0.32), petal(-0.14, 0.4, 0.18, -0.22, 1.19, 0.24, 0.44), petal(0.3, 0.3, 0.04, 0.98, 0.88, 0.1, 0.32),
];
const lotusbloom = (x, v, n, ax, h) => {
  if (ax > 0.8 && v < 0.5) { const r = hypot(v - 0.1, n - 0.04); if (r < 0.36 && n > -0.32) { paint(max(sin(atan2(v - 0.1, n - 0.04) * 7) * 0.1, 0.24 - r), TOOTH); paint(onCup(v, n, ax, 0.25), TOOTH); paint(max(1 - ax, abs(n - 0.04) - 0.03, abs(v - 0.1) - 0.15), GEM); } }
  if (v < -0.55) return;
  if (egg(x, v - 0.4, n - 0.4, 1.22, 0.86, 0.66) > dist()) return;
  add(egg(x, v - 0.44, n - 0.14, 0.72, 0.46, 0.42), MARK);
  // The seed head, with its seeds.
  const e = egg(x - 0.36, v - 0.98, n - 0.42, 0.2, 0.15, 0.13);
  add(e, HORN); if (e < 0.05) paint(hypot(x - 0.36 - 0.1 * clamp(Math.round((x - 0.36) / 0.1), -1, 1), v - 1.02 - 0.09 * clamp(Math.round((v - 1.02) / 0.09), -1, 1)) - 0.026, EXTRA);
  for (const p of PETALS) {
    const a = x - p.x, b = v - p.v, c = n - p.n, s = a * p.a + b * p.b + c * p.c, k = clamp(s, -p.l, p.l);
    const da = a - p.a * k, db = b - p.b * k, dc = c - p.c * k, far = p.W * 1.1 + 0.03 + dist();
    if (da * da + db * db + dc * dc > far * far) continue;
    // A flat egg, broader towards the tip, hollow towards the flower, with a short point drawn out of its end.
    const u = clamp(s / p.l, -1, 1), w = (a * p.t - b * p.s) * (1 - 0.34 * u), q = c * p.l / hypot(p.l * p.a, p.l * p.b) * (p.a * p.a + p.b * p.b) - (a * p.s + b * p.t) * p.c + 0.35 * w * w;
    const e0 = w / p.W, e1 = s / p.l / 0.94, e2 = q / p.T, k0 = sqrt(e0 * e0 + e1 * e1 + e2 * e2) + 1e-4, g0 = e0 / p.W, g1 = e1 / p.l / 0.94, g2 = e2 / p.T;
    let d = k0 * (k0 - 1) / (sqrt(g0 * g0 + g1 * g1 + g2 * g2) + 1e-4);
    if (u > 0.2) d = smin(d, limb(w, s, q, 0, p.l * 0.62, 0, 0, p.l * 1.06, 0, 0.1, 0.012), 0.14);
    d *= 0.9;
    if (d < dist()) { const r = sqrt(e0 * e0 + u * u), t = 0.62 * u + 0.55 * r * r * r; add(d, GEAR); paint(0.0 - t, HAIR); paint(0.24 - t, TRIM); paint(0.5 - t, MARK); paint(0.78 - t, TONGUE); }
  }
};

// Dreamwalker: a block of poured resin down to a straight edge over the nose. One uneven spiral turns in it, pink in the
// middle, then teal and violet. Clear drops curl over at its top, a small one at the left and three fat ones at the right.
const HOOKS = [
  [-0.54, 0.7, 0.42, 0.13, -0.53, 0.92, 0.46, 0.06, -0.47, 1.03, 0.48, 0.055, -0.38, 1.02, 0.49, 0.065, -0.35, 0.94, 0.49, 0.07], [-0.24, 0.72, 0.44, 0.2, -0.13, 0.94, 0.48, 0.11, 0.01, 1.06, 0.52, 0.09, 0.16, 1.1, 0.54, 0.105, 0.26, 1.01, 0.55, 0.115],
  [0.6, 0.62, 0.5, 0.13, 0.62, 0.8, 0.58, 0.07, 0.6, 0.91, 0.62, 0.08, 0.53, 0.89, 0.64, 0.095], [0.86, 0.54, 0.34, 0.17, 0.95, 0.8, 0.38, 0.085, 0.94, 0.98, 0.42, 0.1, 0.84, 1.07, 0.44, 0.125, 0.74, 1.02, 0.46, 0.13],
].map((h) => supple(h));
const BANDS = [TRIM, MARK, GEM, GEAR, EXTRA], WIDE = [0, 0, 0, 0, 0];
const dreamwalker = (x, v, n, ax, h) => {
  if (v > 0.4 && x < 0 && n > 0) { const t = poly(ax, v, [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3]); paint(t, TOOTH); paint(t + 0.09, TONGUE); }
  if (h < 0.5) {
    const g = smax(smax(egg(x, v - 0.1, n - 0.02, 0.96, 0.86, 0.8), ax - 0.87, 0.08), -0.08 - v, 0.05);
    if (g > 0.08) add(g - 0.02, GEAR);
    else if (g < dist()) {
      // The arm of the spiral: how far along it we are in turns, and where across it, from 0 to 1.
      const a = x - 0.08, b = (v - 0.46) * 1.35 - 0.06 * a, p = a + 0.09 * sin(b * 5 + 1) + 0.035 * sin(a * 8 + 2), q = b + 0.1 * sin(a * 3.6 + 0.5) + 0.03 * sin(a * 10 + b * 6);
      const r = hypot(p, q), turn = atan2(q, p) / (2 * PI), t = r / 0.25 - turn + 0.5, i = Math.floor(t), f = t - i, s = i + turn;
      WIDE[0] = 0.08 + 0.9 * smooth(2.2, 1.0, s); WIDE[1] = max(0, 0.24 + 0.22 * sin(s * 8 + 1) + 0.2 * smooth(1.8, 1.0, s)); WIDE[2] = 0.95 * smooth(1.0, 1.9, s) * (0.6 + 0.4 * sin(s * 6 + 2)); WIDE[3] = 0.45 + 0.2 * sin(s * 7 + 4) + 0.4 * smooth(1.2, 2.8, s); WIDE[4] = 0.9 * smooth(1.5, 3, s);
      let c = f * (WIDE[0] + WIDE[1] + WIDE[2] + WIDE[3] + WIDE[4]), j = 0; while (j < 4 && c > WIDE[j]) c -= WIDE[j++];
      add(g + 0.012 * cos(f * 2 * PI) * min(1, r * 5), BANDS[j]);
    }
  }
  if (v > 0.4) for (const k of HOOKS) { const d = wave(x, v, n, k, 0.05); if (d < 0.2) melt(d, 0.05, v > k[13] - 0.05 ? VISOR : GEAR); }
};

// Hypno Gaze: a black helmet with teal panes that run into each other, and thick black goggles with a copper spiral in each glass.
const PANES = [[0.02, 1.0, 0.06, 0.66, 0.2, 0.42, 0.5, 0.34, 0.95, 0.26, 0.95, 0.7, 0.5, 1.0], [-0.95, 0.24, -0.64, 0.32, -0.5, 0.54, -0.2, 0.68, -0.1, 0.84, -0.12, 1.0, -0.4, 1.0, -0.95, 0.7], [-0.52, 0.3, -0.2, 0.26, 0.1, 0.24, 0.1, 0.46, -0.02, 0.62, -0.38, 0.48]];
const hypnogaze = (x, v, n, ax, h) => {
  const g = dome(x, v, n, -9);
  add(smax(g, 0.04 - v, 0.05), MARK);
  if (g < 0.2) for (const p of PANES) add(smax(poly(x, v, p) + 0.035, abs(g) - 0.03, 0.04), GEAR);
  if (n < 0.1 || v > 0.6 || v < -0.4) return;
  const p = ax - 0.42, q = v - 0.05, r = hypot(p, q);
  add(button(p, q, n, 0.22, 0.7, 0.06), IRIS);
  if (r < 0.24) { const s = sin(r * 75 - atan2(q, x > 0 ? p : -p)); if (n > 0.7) paint(s + 0.2, LID); }
  add(hoop(p, q, n, 0.25, 0.075, 0.76), EXTRA);
  add(limb(ax, v, n, 0, 0.09, 0.82, 0.2, 0.1, 0.8, 0.055, 0.06), EXTRA);
  add(limb(ax, v, n, 0.66, 0.1, 0.7, 0.92, 0.12, 0.2, 0.07, 0.06), EXTRA);
};

// Dream Circus: a clown in a white mask, with a golden star round an eye that is a red cross. A top hat with a ruffle
// under its brim sits askew over the other one.
const HB = [-0.3, 0.65, 0.5], HU = [-0.19, 0.74, 0.645], HP = [0.9686, 0.2487, 0], HQ = [-0.1604, 0.6247, -0.764];
const GRIN = [0.08, -0.48, 0.18, -0.55, 0.32, -0.55, 0.52, -0.46, 0.7, -0.27];
const dreamcircus = (x, v, n, ax, h) => {
  // Red and blue ears, clubs on the cups, and black paint round the mouth.
  if (v > 0.35 && n > -0.05) { const t = poly(ax, v, [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3]); paint(t, TONGUE); paint(t + 0.07, GEM); }
  paint(onCup(v, n, ax, 0.25), TOOTH);
  if (ax > 1) { const p = n - 0.04, q = v - 0.1; paint(max(min(hypot(p, q - 0.08), hypot(abs(p) - 0.08, q + 0.03)) - 0.07, 1 - ax), MARK); }
  if (v < -0.1 && n > 0.1) {
    const k = hypot(x / 0.85, (v + 0.37) / 0.6);
    if (egg(x, v + 0.37, n - 0.13, 0.87, 0.62, 0.6) < 0) paint(max(0.86 - k, v + 0.4), TONGUE);
    if (n > 0.3) {
      let d = 9; for (let i = 0; i < 8; i += 2) d = min(d, line(ax, v, GRIN[i], GRIN[i + 1], GRIN[i + 2], GRIN[i + 3], 0.026));
      const m = disc(x, v + 0.56, 0.17, 0.14);
      paint(d, MARK); paint(m, TOOTH); paint(max(abs(m) - 0.028), MARK); paint(max(m, min(abs(x + 0.008 * sin(v * 40)), abs(ax - 0.085)) - 0.016), MARK);
    }
  }
  // The mask.
  if (h < 0.4 && v > -0.4) {
    const edge = 0.0 - 0.2 * smooth(0.1, 0.36, ax) + 0.08 * smooth(0.55, 0.85, ax), hole = hypot(ax - 0.37, v - 0.08) - 0.2;
    add(smax(h - 0.07, max((edge - v) * 0.7, n > 0 ? -hole : -9), 0.04), GEAR);
    if (n > 0.1) {
      if (h < 0.1) paint(min(line(x, v, -0.05, 0.36, 0.3, 0.6, 0.024), line(x, v, 0.3, 0.6, 0.5, 0.86, 0.024), line(x, v, 0.42, 0.5, 0.62, 0.68, 0.024), line(x, v, 0.62, 0.68, 0.84, 0.56, 0.024), line(ax, v, 0.17, 0.0, 0.14, -0.1, 0.022), line(ax, v, 0.44, -0.1, 0.46, -0.22, 0.022)), MARK);
      if (x > 0) { const d = star(x - 0.37, v - 0.1, 0.5, 0.5); add(plate(max(d, -hole), h, 0, 0.11), TRIM); }
    }
  }
  if (n > 0.3) {
    add(ball(ax - 0.37, v - 0.08, n - 0.5, 0.19), x > 0 ? MARK : EYE);
    if (x > 0) { const p = x - 0.36, q = v - 0.06; paint(max(0.14 + 0.3 * (0.37 - x) - v + 0.02, 0.5 - n, hypot(p, v - 0.08) - 0.2), TOOTH); paint(max(min(abs(p + q), abs(p - q)) * 0.7 - 0.026, hypot(p, q) - 0.11, 0.5 - n), TONGUE); } else paint(max(hypot(x + 0.35, v - 0.06) - 0.06, 0.5 - n), IRIS);
  }
  // The hat.
  const a = x - HB[0], b = v - HB[1], c = n - HB[2], t = a * HU[0] + b * HU[1] + c * HU[2], p = a * HP[0] + b * HP[1], q = a * HQ[0] + b * HQ[1] + c * HQ[2], r = hypot(p, q);
  if (hypot(a, b, c) > 1.1) return;
  const w = atan2(q, p), side = r - 0.29 - 0.16 * t;
  add(smax(r - 0.5, abs(t + 0.02 - 0.3 * p * p) - 0.035, 0.03) * 0.9, HORN);
  add(smax(side, abs(t - 0.23) - 0.25, 0.04), HORN);
  if (side < 0.03 && side > -0.06) { paint(abs(t - 0.1) - 0.055, TONGUE); paint(abs(t - 0.19) - 0.035, GEM); }
  add(smax(r - 0.55 - 0.03 * sin(w * 9), abs(t + 0.11 - 0.06 * sin(w * 9) - 0.3 * p * p) - 0.035, 0.03) * 0.55, HAIR);
};

export const COSTUMES = {
  moonwalker: costume('Moon Walker', dog(moonwalker, { eyes: false, wrinkles: false })),
  radioactive: costume('Radioactive', dog(radioactive, { eyes: false, wrinkles: false })),
  ultraaurora: costume('Ultra Aurora', dog(ultraaurora, { eyes: { r: 0.18, up: 0.04, at: 0.39, open: 0.25, slant: 0.3, pupil: 0, lid: 0.06 } })),
  mrballoon: costume('Mr. Balloon', dog(mrballoon, { eyes: false, wrinkles: false })),
  dewdrop: costume('Dewdrop', dog(dewdrop, { wrinkles: false, eyes: false })),
  secondofseptember: costume('Second of September', dog(secondofseptember, { eyes: false, wrinkles: false })),
  royalpurple: costume('Royal Purple', dog(royalpurple, { wrinkles: false, eyes: { r: 0.2, up: 0.05, at: 0.39, open: 0.3, slant: 0.2, pupil: 0.085, lid: 0.06 } })),
  lotusbloom: costume('Lotus Bloom', dog(lotusbloom, { eyes: false, wrinkles: false })),
  dreamwalker: costume('Dreamwalker', dog(dreamwalker, { eyes: false, wrinkles: false })),
  hypnogaze: costume('Hypno Gaze', dog(hypnogaze, { eyes: false, wrinkles: false })),
  dreamcircus: costume('Dream Circus', dog(dreamcircus, { eyes: false, wrinkles: false })),
};
