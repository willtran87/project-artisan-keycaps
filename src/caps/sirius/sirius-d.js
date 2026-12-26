// Costumes of Artkey's Sirius, group d: see sirius.js for the dog under them.

import {
  costume, dog, plate, strap, FUR, MUZZLE, BODY, SUIT, PAD, COLLAR, VISOR, LID, IRIS, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, clamp, smax, smooth, ball, egg, box, limb, disc, rect, line, poly, tube } from '../../render/sdf.js';
import { every, bones } from '../parts.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, PI } = Math;

// --- Helpers of this group ----------------------------------------------------------------------------------------------

/** A smooth curve through points of k numbers each, m steps between two of them. */
const curve = (v, k, m = 4) => {
  const out = [], last = v.length / k - 1, at = (i, j) => v[clamp(i, 0, last) * k + j];
  for (let i = 0; i < last; i++) for (let s = 0; s < m; s++) for (let j = 0, t = s / m; j < k; j++) {
    const a = at(i - 1, j), b = at(i, j), c = at(i + 1, j), d = at(i + 2, j);
    out.push(b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))));
  }
  return [...out, ...v.slice(-k)];
};
/** Distance in the picture to a line through [x, v, ...]. */
const path = (x, v, p) => { let d = 9; for (let i = 0; i < p.length - 2; i += 2) d = min(d, line(x, v, p[i], p[i + 1], p[i + 2], p[i + 3], 0)); return d; };
/** A round cord along such a line, h0 above whatever h measures. */
const cord = (x, v, h, p, h0, r) => hypot(path(x, v, p), h - h0) - r;
/** Another color for one part only. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(d, to); };
/** The hollow of the cat ears, with a rim of another color if there is one. */
const INNER = [0.9, 1.0, 0.5, 0.81, 0.7, 0.4, 0.9, 0.4];
const inner = (ax, v, n, part, rim) => {
  if (v < 0.35 || n > 0.3 || n < -0.3) return;
  const d = poly(ax, v, INNER), f = n - 0.12 + 0.26 * (v - 0.3);
  if (rim !== undefined) tint(max(d - 0.035, -0.08 - f), BODY, rim);
  carve(max(d, -0.07 - f), 0.02, part);
};
/** The slot of a screw in the outside of the ear cups. */
const screw = (ax, v, n, part) => { if (ax > 0.98) carve(max(abs(n - 0.04) - 0.035, abs(v - 0.1) - 0.17, 1.0 - ax), 0.02, part); };
/** Rivets at [x, v, ...] of a surface at height h0 of h. */
const rivets = (x, v, h, p, h0, r, part) => { let d = 9; for (let i = 0; i < p.length; i += 2) d = min(d, hypot(x - p[i], v - p[i + 1])); add(egg(d, 0, h - h0, r, r, r * 0.8), part); };

/** The little box on the hose under the chin. */
const buckle = (x, v, n, part) => { if (v < -0.6) add(box(x, v + 0.98, n - 0.41, 0.17, 0.075, 0.08, 0.03), part); };
/** How far u is from the nearest of lines w apart. */
const fold = (u, w) => abs(u - w * Math.round(u / w));

// --- The costumes -------------------------------------------------------------------------------------------------------

// Deadbot: a glossy dark red helmet that flows down between two glowing red lamps for eyes, with a round lid on its crown and
// two curls over the bridge of the nose.
const DEAD = [-0.3, -0.09, 0.08, -0.08, 0.13, 0.1, 0.22, 0.24, 0.38, 0.29, 0.55, 0.23, 0.66, 0.06, 0.8, -0.06, 1.1, -0.06, 1.1, 1.15, -0.3, 1.15];
const DEAD_EDGE = curve([0, 0.02, 0.1, 0.1, 0.2, 0.25, 0.38, 0.31, 0.56, 0.25, 0.68, 0.08, 0.84, 0.02], 2, 2);
const DEAD_SWEEP = curve([0.05, 0.36, 0.2, 0.42, 0.45, 0.45, 0.7, 0.32], 2, 3);
const RED_EAR = [1.1, 1.3, 0.36, 0.84, 0.62, 0.62, 1.1, 0.62];
const deadbot = (x, v, n, ax, h) => {
  if (v > 0.6 && n > -0.37) tint(poly(ax, v, RED_EAR), BODY, MARK);
  if (v < -0.3) { if (dist() < 0.03) tint(fold(v + 0.45 * ax, 0.2) - 0.035, SUIT, EXTRA); buckle(x, v, n, EXTRA); return; }
  if (h > 0.4) return;
  add(egg(ax - 0.38, v - 0.07, n - 0.42, 0.29, 0.23, 0.24), TRIM);
  add(egg(ax - 0.38, v - 0.07, n - 0.52, 0.22, 0.165, 0.24), GEM);
  add(plate(poly(ax, v, DEAD), h, -0.1, 0.09, 0.05), GEAR);
  melt(cord(ax, v, h, DEAD_EDGE, 0.08, 0.05), 0.05, GEAR);
  melt(cord(ax, v, h, DEAD_SWEEP, 0.07, 0.045), 0.06, GEAR);
  melt(cord(ax - 0.11, v - 0.26, h, [0, 0, 0.001, 0], 0.1, 0.075), 0.03, GEAR);
  carve(egg(ax - 0.11, v - 0.26, h - 0.2, 0.04, 0.04, 0.07), 0.03);
  // The lid on the crown and a hole on either side of it.
  const c = disc(x, v - 0.72, 0.38, 0.17);
  melt(plate(c + 0.01, h, 0, 0.125, 0.05), 0.02, GEAR);
  carve(max(abs(c - 0.02) - 0.02, 0.05 - h), 0.03);
  carve(egg(ax - 0.52, v - 0.56, h - 0.1, 0.06, 0.06, 0.06), 0.03);
  add(plate(rect(ax - 0.8, v - 0.06, 0.07, 0.07, 0.03), h, 0, 0.16), EXTRA);
};

// Deep Dive: an old diver's helmet with one wide window, arched above and straight below, and a riveted grille of two
// bars down and one across. It is dark inside but for two red eyes.
const DIVE_RIVETS = [0.24, 0.8, 0.24, 0.12, 0.54, 0.65, 0.72, 0.4];
const deepdive = (x, v, n, ax, h) => {
  if (v < -0.3) buckle(x, v, n, IRIS);
  if (h > 0.6 || v < -0.3) return;
  add(smax(h - 0.09, 0.0 - v, 0.04), GEAR);
  add(strap(x, v, h, -0.07, 0.06, 0.13, 0.02), GEAR);
  rivets(ax, v, h, [0.3, -0.02, 0.62, -0.02, 0.8, 0.3], 0.13, 0.04, TRIM);
  const w = smax(disc(x, v - 0.26, 0.8, 0.64), 0.05 - v, 0.2);
  add(smax(smax(w, n - 0.86, 0.08), -n, 0.05), GEAR);
  carve(max(w + 0.13, 0.5 - n), 0.03, MARK);
  add(egg(ax - 0.33, v - 0.24, n - 0.5, 0.13, 0.08, 0.06), IRIS);
  if (w < 0.1) {
    add(max(w + 0.08, hypot(ax - 0.24, n - 0.8) - 0.058), GEAR);
    add(max(w + 0.08, hypot(v - 0.4, n - 0.8) - 0.058), GEAR);
    rivets(ax, v, n, DIVE_RIVETS, 0.86, 0.045, TRIM);
    rivets(ax, v, n, [0.24, 0.4], 0.84, 0.05, TRIM);
  }
};

// Leafy Trinity: a green hat pulled down over the eyes, its brim in waves and its crown heaped with clover: three big
// leaves among berries, a ladybird on top, a brown band and a pale little clover at the front.
const HEAP = [-0.56, 0.02, 0.1, -0.52, 0.17, 0.09, -0.36, 0.26, 0.1, -0.16, 0.31, 0.1, 0.04, 0.33, 0.1, 0.24, 0.31, 0.1, 0.55, 0.12, 0.09, 0.58, -0.04, 0.09, 0.5, -0.17, 0.1, 0.38, -0.3, 0.09, 0.04, -0.34, 0.1, -0.12, -0.24, 0.11, -0.24, -0.36, 0.09, -0.34, -0.24, 0.1, -0.5, -0.16, 0.1, -0.1, 0.16, 0.1, -0.12, -0.04, 0.08, 0.36, -0.12, 0.08, -0.1, -0.39, 0.08];
const clover = (x, q, w, cx, cq, r, turn, leaf, heart) => {
  const c = cos(turn), s = sin(turn), a = abs((x - cx) * c + (q - cq) * s), b = abs((q - cq) * c - (x - cx) * s), p = max(a, b), o = min(a, b);
  add(egg(p - r * 0.72, abs(o) - r * 0.26, w, r * 0.52, r * 0.4, r * 0.4), leaf);
  paint(hypot(p, o * 2.2) - r * 0.5, heart);
};
const leafytrinity = (x, v, n, ax, h) => {
  inner(ax, v, n, LID);
  if (v > -0.6) tint(disc(ax - 0.2, v + 0.22, 0.38, 0.25), FUR, MUZZLE);
  if (v < -0.3 && dist() < 0.03) tint(min(fold(ax - 0.05, 0.3), fold(v + 0.05, 0.3)) - 0.055, SUIT, HAIR);
  if (v > 0.2) add(smax(h - 0.03, max(0.3 - v, n - 0.3), 0.03), GEAR);   // the hat as seen from behind
  const T = 0.42, c = cos(T), s = sin(T), q = (v - 0.42) * c - (n - 0.45) * s, w = (n - 0.45) * c + (v - 0.42) * s;
  if (w < -0.2 || hypot(x, q, w) > 1.6) return;
  const a = atan2(q, x), brim = disc(x, q, 1.0, 0.56), wave = w - 0.1 - (0.05 * sin(3 * a + 0.6) + 0.05 * sin(2 * a)) * smooth(0.4, 0.9, hypot(x, q * 1.7));
  add(smax(brim, abs(wave) - 0.045, 0.05) * 0.8, GEAR);
  add(smax(disc(x, q, 0.72, 0.45), abs(w - 0.18) - 0.26, 0.08), GEAR);
  add(smax(disc(x, q, 0.75, 0.48), abs(w - 0.2) - 0.05, 0.03), TRIM);
  if (w < 0.2 || dist() > 0.4) return;
  let d = 9; for (let i = 0; i < HEAP.length; i += 3) d = min(d, ball(x - HEAP[i] * 1.05, q - HEAP[i + 1], w - 0.43, HEAP[i + 2]));
  add(d, GEM);
  clover(x, q, w - 0.56, 0.1, 0.05, 0.34, 0.5, MARK, EXTRA);
  clover(x, q, w - 0.54, -0.4, 0.04, 0.23, 0.2, MARK, EXTRA);
  clover(x, q, w - 0.5, 0.28, -0.3, 0.17, 0.7, MARK, EXTRA);
  // The ladybird.
  const bx = x - 0.44, bq = q - 0.2;
  add(egg(bx, bq, w - 0.62, 0.13, 0.12, 0.1), HORN);
  if (hypot(bx, bq, w - 0.62) < 0.2) paint(min(hypot(abs(bx) - 0.055, bq - 0.03) - 0.026, bq + 0.075), IRIS);
};
const leafySprig = (x, v, n) => clover(x, v, n - 0.88, 0.48, 0.1, 0.15, 0.4, HAIR, HAIR);

// Bushido: a samurai's helmet: huge golden horns that open to broad forked ends, a gold disc with three commas between them, a
// pleated peak with a gold edge, and at the sides turned back flaps full of red knots. Red eyes and a red nose mask.
const KUWA = [-0.2, 0.42, 0.22, 0.43, 0.42, 0.52, 0.54, 0.7, 0.58, 0.9, 0.68, 0.99, 0.95, 1.02, 0.92, 1.11, 0.7, 1.18, 0.4, 1.19, 0.33, 1.12, 0.39, 1.04, 0.36, 0.88, 0.28, 0.72, 0.14, 0.62, -0.2, 0.6];
const FLAP = [0.7, 0.62, 1.11, 0.74, 1.12, 0.56, 1.07, 0.2, 0.86, 0.13, 0.7, 0.22];
const bushido = (x, v, n, ax, h) => {
  inner(ax, v, n, GEAR, TRIM);
  if (v < -0.4 && dist() < 0.03) { const s = v + 1.4 * ax; tint(fold(s, 0.42) - 0.09, SUIT, TRIM); tint(fold(s + 0.17, 0.42) - 0.05, SUIT, IRIS); }
  if (n > 0) tint(max(-0.06 - v + 0.3 * abs(ax - 0.36), ax - 0.74), FUR, IRIS);
  if (v < -0.1 && v > -0.6) {
    tint(max(ax - 0.4, -0.42 - 0.3 * ax - v), FUR, MUZZLE);
    add(hypot(hypot(ax - 0.64, v + 0.3) - 0.055, dist()) - 0.035, TRIM);
  }
  if (v < -0.35) return;
  if (h < 0.5) {
    const e = v - 0.3 + 0.14 * ax * ax;
    add(smax(h - 0.1, -e, 0.04), GEAR);
    // The peak and its edge.
    add(smax(max(-e, e - 0.3), h - 0.3 + 0.75 * e, 0.03) * 0.8, GEAR);
    if (e < 0.3) carve(max(abs(every(x, 11, 0.15)) - 0.014, 0.05 - e, e - 0.22, 0.12 - h, h - 0.34, -0.1 - n), 0.03);
    add(hypot(e, h - 0.27) - 0.045, TRIM);
    add(hypot(e - 0.25, h - 0.1) - 0.03, TRIM);
  }
  // Flaps: black and gold above, knots below, and a plate that hangs under each.
  if (ax > 0.5) {
    const f = poly(ax, v, FLAP), g = v - 0.2 * (ax - 0.72);
    add(smax(f, abs(n - 0.3) - 0.09, 0.04), TRIM);
    paint(max(f + 0.045, 0.47 - g, 0.2 - n), IRIS);
    if (f < 0.1) add(ball(every(ax - 0.91, 3, 0.125), every(g - 0.28, 3, 0.125), n - 0.4, 0.078), GEM);
    const p = (ax - 0.91) * 0.95 + v * 0.3, q = v * 0.95 - (ax - 0.91) * 0.3 + 0.03;
    add(smax(rect(p, q, 0.13, 0.17, 0.03), abs(n - 0.32) - 0.06, 0.03), TRIM);
    add(smax(rect(p, q, 0.075, 0.115, 0.02), abs(n - 0.36) - 0.05, 0.02), EXTRA);
  }
  // Horns and disc.
  if (v > 0.3) {
    const m = n - 0.84 + 0.42 * (v - 0.45), k = poly(ax, v, KUWA);
    add(smax(k, abs(m) - 0.08, 0.05) * 0.92, TRIM);
    const r = hypot(x, v - 0.84), z = n - 0.52;
    add(smax(r - 0.2, abs(z) - 0.1, 0.04), TRIM);
    if (r < 0.25) {
      carve(max(abs(r - 0.15) - 0.012, 0.05 - z), 0.02);
      const t = atan2(v - 0.84, x) + r * 9, s = (2 * PI) / 3, u = t - s * Math.round(t / s);
      paint(max(abs(u) * r - 0.035 - 0.12 * max(0, 0.09 - r), r - 0.13, -z), IRIS);
    }
    if (v < 0.75) rivets(ax, v, m, [0.12, 0.52, 0.32, 0.6], 0.08, 0.05, TRIM);
  }
};

// A-Team: a plain grey helmet like half an egg down to the brows, with a box and its switch on the top, yellow in the ears,
// tired eyes that look up, and a black box on the hose at the chin.
const HARD = (x, v, n) => egg(x, v - 0.16, n - 0.0, 0.94, 0.8, 0.8);
const ateam = (x, v, n, ax, h) => {
  inner(ax, v, n, EXTRA, MARK);
  if (v < -0.2) {
    tint(disc(ax, v + 0.68, 0.56, 0.36), FUR, MUZZLE);
    tint(disc(ax, v + 1.05, 0.5, 0.3), SUIT, MUZZLE);
    buckle(x, v, n, MARK);
    return;
  }
  const g = HARD(x, v, n);
  if (g > 0.4 || n < -0.45) return;
  const e = v - 0.21 + 0.2 * ax * ax;
  add(smax(g, max(-e, -0.35 - n), 0.03), GEAR);
  carve(max(abs(e - 0.07) - 0.01, -0.02 - g, -0.2 - n), 0.02);
  const b = rect(x, v - 0.74, 0.27, 0.13, 0.05);
  add(max(plate(b, g, -0.05, 0.11, 0.04), -n), TRIM);
  add(limb(x, v, g, 0, 0.69, 0.11, 0, 0.8, 0.11, 0.05), MARK);
  rivets(ax, v, g, [0.18, 0.69], 0.11, 0.03, MARK);
};

// Darth Keeb: a black mirror of a helmet with a broad ridge down the middle, that comes down to a point between two red
// eyes and flares out over the cheeks.
const VADER = curve([0, 0.1, 0.1, 0.13, 0.3, 0.27, 0.5, 0.25, 0.7, 0.08, 0.88, -0.14, 1.04, -0.28], 2, 3);
const VADER_IN = [-0.3, 0.08, ...VADER, 1.3, -0.2, 1.3, 1.2, -0.3, 1.2];
const darthkeeb = (x, v, n, ax, h) => {
  if (v < -0.5) buckle(x, v, n, COLLAR);
  if (h > 0.6 || v < -0.5) return;
  const g = HARD(x, v, n) - 0.12 * smooth(0.35, -0.2, v) * smooth(0.4, 0.9, ax);
  const p = poly(ax, v, VADER_IN);
  add(smax(p, max(g, -0.3 - n, -0.22 - g), 0.03), GEAR);
  melt(cord(ax, v, g, VADER, -0.01, 0.045), 0.04, GEAR);
  add(smax(max(ax - 0.1 - 0.05 * v, p), abs(g) - 0.07, 0.04), GEAR);
  carve(max(abs(ax - 0.13 - 0.05 * v) - 0.02, -0.03 - g, p), 0.03);
};

// Patinaesea: old copper gone green: goggles as wide as the head in a frame full of rivets, open at the nose, with dark blue
// sparkling glass, and riveted plates that hold them at the ears.
const PATINA = [0.0, 0.8, 0.3, 0.79, 0.56, 0.68, 0.7, 0.46, 0.66, 0.2, 0.46, 0.04, 0.22, 0.1];
const patinaesea = (x, v, n, ax, h) => {
  screw(ax, v, n, MARK);
  if (v < -0.4) buckle(x, v, n, PAD);
  if (h > 0.6 || v < -0.4) return;
  add(strap(x, v, h, 0.02, 0.66, 0.1), TRIM);
  rivets(ax, v, h, [0.83, 0.2, 0.8, 0.46], 0.11, 0.05, EXTRA);
  const o = smax(rect(x, v - 0.42, 0.78, 0.47, 0.42), 0.17 - hypot(x, (v + 0.06) * 0.9), 0.14);
  add(smax(smax(o, n - 0.8 + 0.12 * x * x, 0.07), -0.05 - n, 0.05), GEAR);
  carve(max(o + 0.15, 0.62 - n - 0.3 * x * x), 0.03, MARK);
  add(max(o + 0.13, egg(x, v - 0.42, n - 0.2, 0.95, 0.75, 0.62)), VISOR);
  rivets(ax, v, n + 0.12 * x * x, PATINA, 0.81, 0.045, EXTRA);
};

// Sea Captain: a big navy tricorne down to the brows, the front turned up in a cream cord with a skull on it, a patch over
// the left eye, brown hair at the cheeks and a dark beard under pink fur.
const FLIP = curve([-0.66, 1.0, -0.54, 0.76, -0.4, 0.54, -0.1, 0.47, 0.18, 0.54, 0.4, 0.68, 0.46, 0.86, 0.64, 1.0], 2, 3);
const FLIP_IN = [...FLIP, 0, 1.3];
const PATCH = [-0.62, 0.2, -0.12, 0.2, -0.16, 0.02, -0.28, -0.12, -0.44, -0.12, -0.58, 0.0];
const PIRATE_HAIR = [[0.62, 0.24, 0.5, 0.08, 0.72, 0.02, 0.5, 0.1, 0.7, -0.2, 0.46, 0.07, 0.76, -0.36, 0.36, 0.02], [0.78, 0.24, 0.3, 0.09, 0.86, 0.0, 0.32, 0.1, 0.84, -0.24, 0.3, 0.07, 0.9, -0.42, 0.24, 0.02]].map((l) => curve(l, 4, 2));
const seacaptain = (x, v, n, ax, h) => {
  if (v < -0.3) { tint(v + 0.74 - 0.1 * abs(((x * 5 + 40) % 1) - 0.5) * 2, FUR, HAIR); return; }
  if (v < 0.45 && ax > 0.4 && h < 0.4) for (const l of PIRATE_HAIR) { const d = tube(ax, v, n, l); add(d > 0.1 ? d : d + 0.012 * sin(ax * 70 + v * 20), HAIR); }
  if (h > 0.5) return;
  add(plate(poly(x, v, PATCH), h, -0.05, 0.09, 0.05), MARK);
  add(plate(line(x, v, -0.6, 0.1, -0.86, 0.02, 0.03), h, -0.05, 0.05), MARK);
  const g = egg(x, v - 0.42, n - 0.02, 1.0, 0.62, 0.86);
  const e = v - 0.24 + 0.1 * x * x;
  add(smax(g, max(-e, -0.4 - n), 0.05), GEAR);
  melt(max(strap(x, v, h, 0.24, 0.36, 0.22), -0.4 - n), 0.03, GEAR);
  if (e < 0.4) carve(max(abs(e - 0.13 - 0.03 * sin(x * 4)) - 0.012, -0.03 - g), 0.03);
  if (v > 0.3 && n > -0.3) {
    const p = poly(x, v, FLIP_IN);
    carve(max(p, -0.05 - g), 0.04);
    add(cord(x, v, g, FLIP, 0.03, 0.06), TRIM);
    if (p < 0.02 && g < 0.3 && n > 0.2) bones(x, v, g, 0.41, -0.08, 0.7, -0.03, EXTRA, MARK);
  }
};

// Medusa: five fat snakes grow out of the forehead: two rise in the middle, one loops round on the left and looks back,
// one lies on the left cheek, one hangs down on the right. Her own eyes are red slits in pale lids, her tongue is forked.
const SNAKES = [
  [0.0, 0.3, 0.6, 0.14, -0.07, 0.5, 0.76, 0.16, -0.14, 0.72, 0.82, 0.15, -0.16, 0.92, 0.84, 0.13],
  [0.12, 0.34, 0.6, 0.13, 0.2, 0.52, 0.7, 0.16, 0.32, 0.7, 0.7, 0.14, 0.42, 0.86, 0.7, 0.12],
  [-0.05, 0.42, 0.56, 0.13, -0.28, 0.66, 0.56, 0.18, -0.58, 0.77, 0.36, 0.18, -0.88, 0.66, 0.3, 0.17, -0.89, 0.46, 0.44, 0.16, -0.68, 0.43, 0.58, 0.14],
  [-0.5, 0.5, 0.32, 0.14, -0.82, 0.26, 0.3, 0.17, -0.94, 0.04, 0.36, 0.16, -0.82, -0.14, 0.48, 0.14],
  [0.1, 0.44, 0.56, 0.13, 0.36, 0.6, 0.56, 0.17, 0.66, 0.6, 0.4, 0.18, 0.9, 0.42, 0.34, 0.18, 0.94, 0.18, 0.42, 0.15, 0.84, 0.04, 0.5, 0.13],
].map((s) => curve(s, 4, 2)).map((s) => { const m = [0, 1, 2].map((k) => { const c = s.filter((_, i) => i % 4 === k); return (min(...c) + max(...c)) / 2; }); let r = 0; for (let i = 0; i < s.length; i += 4) r = max(r, hypot(s[i] - m[0], s[i + 1] - m[1], s[i + 2] - m[2]) + s[i + 3]); return [s, m, r]; });
/** A head at p that looks along f, k big; open is its mouth. */
const viper = (p, f, k, open) => { const l = hypot(...f), F = f.map((c) => c / l), t = F[1] * 0.92 + F[2] * 0.4, U = [-F[0] * t, 0.92 - F[1] * t, 0.4 - F[2] * t], q = hypot(...U); return { p, F, U: U.map((c) => c / q), k, open }; };
const VIPERS = [viper([-0.17, 0.98, 0.9], [-0.1, -0.7, 0.7], 0.18, 1), viper([0.48, 0.94, 0.76], [0.8, -0.1, 0.55], 0.165, 0), viper([-0.58, 0.42, 0.68], [0.72, -0.35, 0.6], 0.175, 1), viper([-0.74, -0.2, 0.56], [0.5, -0.65, 0.5], 0.17, 0), viper([0.8, -0.06, 0.58], [-0.25, -0.85, 0.45], 0.17, 0)];
const medusaHead = (x, v, n, { p, F, U, k, open }) => {
  const a = x - p[0], b = v - p[1], c = n - p[2];
  if (hypot(a, b, c) - 2 * k > dist()) return;
  const f = a * F[0] + b * F[1] + c * F[2], u = a * U[0] + b * U[1] + c * U[2], g = sqrt(max(0, a * a + b * b + c * c - f * f - u * u));
  melt(egg(f, g, u, 1.15 * k, 1.05 * k, 0.8 * k), 0.04, EXTRA);
  melt(egg(f - 0.75 * k, g, u + 0.05 * k, 0.8 * k, 0.72 * k, 0.5 * k), 0.05, EXTRA);
  if (open) { carve(egg(f - 1.3 * k, g, u + 0.42 * k, 0.75 * k, 0.55 * k, 0.26 * k), 0.02, TONGUE); melt(egg(f - 0.7 * k, g, u + 0.85 * k, 0.7 * k, 0.5 * k, 0.2 * k), 0.02, EXTRA); } else carve(max(abs(u + 0.28 * k) - 0.05 * k, 0.5 * k - f), 0.03);
  add(ball(f - 0.42 * k, g - 0.72 * k, u - 0.4 * k, 0.33 * k), GEM);
};
const spots = (u, w, k) => { const i = Math.floor(u / k), j = Math.floor(w / k), a = sin(i * 12.9 + j * 78.2) * 43758.5, r = a - Math.floor(a); return hypot(u - (i + 0.35 + 0.3 * r) * k, w - (j + 0.65 - 0.3 * r) * k) - k * (0.18 + 0.16 * r); };
const medusa = (x, v, n, ax, h) => {
  if (v < -0.25 && dist() < 0.03) { const s = spots(x, v, 0.17); tint(s, SUIT, MARK); if (ax > 0.42) tint(s, FUR, MARK); }
  if (v < -0.4 && x > 0) add(min(limb(x, v, n, 0.2, -0.46, 0.72, 0.32, -0.6, 0.74, 0.03, 0.028), limb(x, v, n, 0.32, -0.6, 0.74, 0.3, -0.72, 0.72, 0.026, 0.015), limb(x, v, n, 0.32, -0.6, 0.74, 0.42, -0.68, 0.7, 0.026, 0.015)), TONGUE);
  if (v < -0.5) return;
  if (n > 0.3) paint(max(disc(ax - 0.36, v - 0.06, 0.028, 0.12), -0.04 - h), IRIS);
  tint(min(0.42 - v, max(0.2 - v, n - 0.3), n + 0.1), FUR, GEAR);
  const base = egg(x, v - 0.5, n - 0.12, 0.62, 0.34, 0.54);
  melt(base, 0.05, GEAR);
  for (const [s, m, r] of SNAKES) if (hypot(x - m[0], v - m[1], n - m[2]) - r < dist() + 0.05) { const d = tube(x, v, n, s); melt(d > 0.1 ? d : d + 0.008 * sin(x * 48 + v * 30) * sin(v * 48 - x * 30), 0.025, GEAR); }
  for (const s of VIPERS) medusaHead(x, v, n, s);
};

// Ironclad: a knight's visor that comes to an edge in the middle, pierced with lilies and with holes at the sides, a red plume
// on top that falls to the right, and tired green eyes in a brown face under it.
const FLEUR = [0, -0.24, 0.045, 0.0, 0.025, 0.05, 0.06, 0.13, 0, 0.23, -0.06, 0.13, -0.025, 0.05, -0.045, 0.0];
const fleur = (x, v) => min(poly(x, v, FLEUR), line(abs(x), v, 0.02, 0.03, 0.095, 0.09, 0.026));
const PLUME = [
  [0.0, 0.84, 0.46, 0.12, 0.06, 1.02, 0.56, 0.13, -0.1, 1.12, 0.6, 0.08, -0.26, 1.08, 0.6, 0.02],
  [0.04, 0.88, 0.46, 0.12, 0.2, 1.06, 0.52, 0.13, 0.22, 1.16, 0.56, 0.07, 0.14, 1.23, 0.58, 0.02],
  [0.1, 0.86, 0.5, 0.13, 0.34, 0.94, 0.56, 0.15, 0.54, 0.98, 0.5, 0.09, 0.66, 1.1, 0.46, 0.02],
  [0.12, 0.82, 0.54, 0.13, 0.38, 0.78, 0.6, 0.14, 0.56, 0.72, 0.56, 0.09, 0.76, 0.76, 0.5, 0.02],
  [0.16, 0.8, 0.56, 0.12, 0.34, 0.66, 0.68, 0.12, 0.4, 0.5, 0.72, 0.08, 0.32, 0.38, 0.76, 0.02],
].map((l) => curve(l, 4, 2));
const ironclad = (x, v, n, ax, h) => {
  screw(ax, v, n, MARK);
  inner(ax, v, n, MARK);
  if (v < -0.2 && dist() < 0.03) tint(spots(x, v, 0.24) + 0.01, FUR, MARK);
  if (v < 0.3 && v > -0.1) tint(max(abs(v - 0.1) - 0.17, 0.1 - ax), FUR, LID);
  if (v < -0.2 || h > 0.8) return;
  add(smax(h - 0.08, max(0.2 - v, -0.4 - n), 0.04), GEAR);
  const e = v - 0.24 + 0.28 * ax * ax, t = 0.36 - 0.42 * ax + 0.16 * ax * ax;
  const top = 0.86 - 0.1 * ax - v;
  add(smax(max(-e, -top), max(h - t, -0.2 - n), 0.03) * 0.85, GEAR);
  if (h < 0.5) {
    if (e < 0.5) carve(max(min(fleur(ax - 0.17, v - 0.58), fleur(ax - 0.44, v - 0.52)), t - 0.1 - h), 0.02, MARK);
    if (ax > 0.6) carve(max(hypot(every(ax - 0.74, 3, 0.1), every(v - 0.29, 3, 0.1)) - 0.03, t - 0.06 - h), 0.015, MARK);
    add(max(hypot(e, h - t + 0.01) - 0.035, -0.2 - n), GEAR);
  }
  if (v > 0.3 && x > -0.5) for (const l of PLUME) melt(tube(x, v, n, l), 0.05, HAIR);
};

// Cocogoat: a merry blue goat: eyes pressed shut with black lashes, folds that swirl up from the nose over the brow, a curl on
// the crown, and two fat dark horns with a red stripe that bend outwards.
const COCO = [-0.3, -0.12, 0.12, -0.1, 0.3, -0.2, 0.5, -0.26, 0.72, -0.2, 0.86, -0.3, 1.1, -0.2, 1.1, 1.2, -0.3, 1.2];
const FOLDS = [[0.07, -0.04, 0.1, 0.16, 0.22, 0.32, 0.42, 0.34, 0.62, 0.22], [0.04, 0.16, 0.1, 0.36, 0.28, 0.48, 0.5, 0.46, 0.72, 0.32], [0.05, 0.4, 0.14, 0.56, 0.3, 0.64, 0.42, 0.6], [0.12, -0.02, 0.24, -0.1, 0.42, -0.12, 0.62, -0.06, 0.76, 0.06]].map((l) => curve(l, 2, 2));
const CURL = curve([0.0, 0.3, 0.74, 0.05, 0.02, 0.56, 0.7, 0.08, -0.04, 0.82, 0.62, 0.11, -0.1, 1.02, 0.64, 0.12, 0.0, 1.14, 0.7, 0.1, 0.14, 1.1, 0.74, 0.07, 0.12, 0.99, 0.74, 0.03], 4, 2);
const SHUT = curve([0.2, 0.06, 0.28, 0.12, 0.4, 0.13, 0.52, 0.08, 0.58, 0.02], 2, 2);
const COCO_HORN = curve([0.54, 0.56, 0.4, 0.22, 0.62, 0.74, 0.5, 0.235, 0.78, 0.9, 0.48, 0.18, 0.97, 0.95, 0.42, 0.085, 1.12, 0.92, 0.38, 0.02], 4, 2);
/** A blue wave that breaks, r big. */
const breaker = (p, q, r) => min(max(abs(hypot(p, q) - r) - r * 0.3, -q - r * 0.2), max(hypot(p + r * 0.6, q + r * 0.5) - r * 0.8, r * 0.5 - hypot(p, q)));
const cocogoat = (x, v, n, ax, h) => {
  if (v < -0.2 && dist() < 0.03) {
    tint(breaker(ax - 0.62, v + 0.42, 0.1), FUR, EXTRA);
    tint(min(breaker(ax - 0.78, v + 0.62, 0.12), breaker(ax - 0.62, v + 0.98, 0.1), breaker(0.95 - ax, v + 0.92, 0.09)), SUIT, EXTRA);
  }
  if (v < -0.45 || h > 0.8) return;
  melt(plate(poly(ax, v, COCO), h, -0.1, 0.05, 0.05), 0.03, GEAR);
  if (h < 0.2 && h > -0.1 && n > 0 && v < 0.75) {
    let d = 9; for (const f of FOLDS) d = min(d, cord(ax, v, h, f, 0.05, 0.05));
    melt(d, 0.05, GEAR);
    melt(egg(ax - 0.38, v - 0.06, h - 0.02, 0.22, 0.15, 0.12), 0.05, GEAR);
    add(min(cord(ax, v, h, SHUT, 0.13, 0.026), limb(ax, v, h, 0.56, 0.04, 0.12, 0.7, 0.1, 0.1, 0.024, 0.01), limb(ax, v, h, 0.5, 0.09, 0.13, 0.62, 0.19, 0.12, 0.024, 0.01), limb(ax, v, h, 0.57, 0.02, 0.12, 0.7, 0.0, 0.1, 0.024, 0.01)), TRIM);
  }
  if (v > 0.2) {
    if (hypot(x - 0.02, v - 0.74, n - 0.68) - 0.58 < dist()) melt(tube(x, v, n, CURL), 0.05, GEAR);
    if (hypot(ax - 0.8, v - 0.76, n - 0.45) - 0.55 > dist()) return;
    const d = tube(ax, v, n, COCO_HORN);
    add(d, HORN);
    if (d < 0.05 && d <= dist()) paint(abs(ax - 0.62 - 0.35 * (v - 0.78)) - 0.05, MARK);
  }
};

// Yugobot and Mono Yugo: the front of a little square car for a mask: windscreen, bonnet, square lamps on either side of a
// black grille, a bumper with orange lights that makes room for the nose, and a great Y that stands up from the grille.
const CAR = [-0.1, -0.2, -0.1, 0.7, 0.02, 0.84, 0.36, 0.84, 0.42, 0.78, 0.52, 0.66, 0.84, 0.36, 0.98, 0.24, 1.02, 0.1, 1.02, -0.2];
const PANE = [-0.3, 0.55, 0.62, 0.55, 0.53, 0.83, -0.3, 0.83];
const WHY = [-0.2, 0.08, 0.095, 0.08, 0.095, 0.4, 0.34, 0.66, 0.23, 0.78, 0.0, 0.56, -0.2, 0.36];
const yugo = (x, v, n, ax, h) => {
  screw(ax, v, n, TRIM);
  if (v < -0.4) { tint(line(ax, v, 1.05, -0.5, 0.5, -1.0, 0.045), SUIT, HORN); buckle(x, v, n, TRIM); return; }
  const side = ax - 0.88 + 0.26 * smooth(0.4, 1.0, v), p = poly(v, n, CAR), nose = hypot(x * 0.9, v + 0.14) - 0.2;
  add(smax(smax(p, side, 0.06), -nose, 0.04) * 0.95, GEAR);
  if (dist() > 0.4) return;
  if (ax > 0.7) tint(max(abs(v - 0.2 - 0.05 * n) - 0.035, 0.78 - ax, n - 0.72, 0.1 - n), GEAR, HORN);
  carve(max(poly(ax, v, PANE), -0.045 - p, 0.1 - n), 0.02, VISOR);
  // Lamps and grille in a black panel.
  if (v < 0.5 && n > 0.5) {
    carve(max(rect(x, v - 0.25, 0.83, 0.115, 0.03), 0.8 - n), 0.02, TRIM);
    if (ax < 0.4) add(max(abs(every(v - 0.25, 4, 0.055)) - 0.014, ax - 0.35, abs(n - 0.79) - 0.03), MARK);
    add(box(ax - 0.57, v - 0.25, n - 0.8, 0.18, 0.1, 0.05, 0.03), EXTRA);
    add(box(ax - 0.57, v - 0.25, n - 0.83, 0.14, 0.07, 0.05, 0.03), GEM);
  }
  // Bumper.
  if (v < 0.4) {
    add(smax(smax(box(x, v - 0.03, n - 0.5, 0.95, 0.09, 0.42, 0.05), -nose, 0.03), 0.1 - n, 0.03), TRIM);
    add(box(ax - 0.68, v - 0.035, n - 0.91, 0.12, 0.045, 0.04, 0.02), LID);
  }
  // The Y, split down the middle.
  if (n > 0.4) { add(smax(poly(ax, v, WHY), abs(n - 0.9) - 0.09, 0.02), TOOTH); carve(max(ax - 0.012, 0.93 - n, v - 0.55), 0.02); }
};

export const COSTUMES = {
  deadbot: costume('Deadbot', dog(deadbot, { wrinkles: false, eyes: false })),
  deepdive: costume('Deep Dive', dog(deepdive, { wrinkles: false, eyes: false })),
  leafytrinity: costume('Leafy Trinity', dog((x, v, n, ax, h) => { leafytrinity(x, v, n, ax, h); if (v < 0.5) leafySprig(x, v, n); }, { wrinkles: false, eyes: false })),
  bushido: costume('Bushido', dog(bushido, { wrinkles: false, eyes: { r: 0.2, at: 0.38, up: 0.05, open: -0.05, slant: 0.3, pupil: 0.001, lid: 0.065 } })),
  ateam: costume('A-Team', dog(ateam, { wrinkles: false, eyes: { r: 0.2, at: 0.4, up: 0.0, open: 0.15, slant: 0.15, pupil: 0.07, look: [0.0, 0.02], lid: 0.065 } })),
  darthkeeb: costume('Darth Keeb', dog(darthkeeb, { wrinkles: false, eyes: { r: 0.19, at: 0.37, up: 0.06, open: 0.25, slant: 0.4, pupil: 0.06 } })),
  patinaesea: costume('Patinaesea', dog(patinaesea, { wrinkles: false, eyes: false })),
  seacaptain: costume('Sea Captain', dog(seacaptain, { wrinkles: false, eyes: { one: 1, r: 0.19, at: 0.38, up: 0.06, open: 0.3, slant: 0.25, pupil: 0.1 } })),
  medusa: costume('Medusa', dog(medusa, { wrinkles: false, eyes: { r: 0.2, at: 0.36, up: 0.06, open: 0.6, slant: 0.3, pupil: 0.001, lid: 0.07 } })),
  ironclad: costume('Ironclad', dog(ironclad, { wrinkles: false, eyes: { r: 0.18, at: 0.37, up: 0.06, open: 0.2, slant: 0.25, pupil: 0.1 } })),
  cocogoat: costume('Cocogoat', dog(cocogoat, { wrinkles: false, eyes: false })),
  yugobot: costume(['Yugobot', 'Mono Yugo'], dog(yugo, { wrinkles: false, eyes: false })),
};
