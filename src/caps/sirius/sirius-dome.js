// The glass dome of Artkey's Sirius, and the pictures painted on it, each traced from the photo of the real cap.
//
// A picture is drawn at (x, q): x runs across, -0.86 to 0.86 at the foot of the glass, and q up it, from 0 to 1. It is flat
// paint on the dome, straight as the game looks at it. Its colors are in data/photocolors.js under the parts of sirius.js
// that a dome has no other use for, and matte, so that no glare washes them out.

import { begin, add, melt, carve, paint, dist, material, smax, smooth, egg, ball, line, disc, rect, poly, cap } from '../../render/sdf.js';
import { every } from '../parts.js';
import {
  costume, dog, strap, plate, BODY, VISOR, FUR, MUZZLE, NOSE, PAD, SUIT, PAW, COLLAR, EYE, IRIS, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK,
} from './sirius.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, floor, round, PI } = Math;
const LC = 0.866, LS = 0.5;
const EAR = [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3], SMILE = [0, -0.44, 0.08, -0.48, 0.18, -0.55, 0.32, -0.55, 0.52, -0.46, 0.7, -0.27];

/** The dog under its glass. `picture(x, q, n, v)` paints the dome; it may carve it too. */
export const glass = (picture) => (x, y, z) => {
  // v runs up the face, n comes out of it: it leans back 60 degrees.
  const ax = abs(x), v = y * LC + (z - 0.55) * LS, n = (z - 0.55) * LC - y * LS;
  begin();
  // The shell behind, a square block, and in front of it the suit.
  add(smax(cap(x, y, z, 0.88, 0.22, 0, 1.0), n - 0.08, 0.1), BODY);
  paint(max(v + 0.12, -0.16 - n), SUIT);
  if (v > 0.2) add(smax(poly(ax, v, EAR), abs(n + 0.12) - 0.24 + 0.26 * (v - 0.3), 0.07) * 0.9, BODY);
  // Ear cups with a ring on them.
  const cv = v - 0.1, cn = n - 0.04, cr = hypot(cv, cn);
  add(smax(cr - 0.34, abs(ax - 0.94) - 0.11, 0.07), PAD);
  if (ax > 1) carve(max(abs(cr - 0.2) - 0.025, 1.02 - ax), 0.02, PAD);
  // Glass dome.
  add(smax(egg(x, v - 0.14, n - 0.02, 0.86, 0.78, 0.78), -0.1 - v, 0.06), VISOR);
  if (picture && n > 0 && material() === VISOR && dist() < 0.1) picture(x, v + 0.1, n, v);
  if (v < 0.1) {
    // Furry shoulders.
    const a = atan2(v + 0.2, ax), fur = sin(a * 26 + 2 * sin(hypot(ax, v) * 9));
    melt(egg(ax - 0.72, v + 0.72, n + 0.04, 0.33, 0.42, 0.34) - 0.014 * fur, 0.08, SUIT);
    // Collar: a ribbed roll round the jowls.
    add((hypot((hypot(ax / 0.88, (v + 0.2) / 0.79) - 1) * 0.82, n - 0.12) - 0.14 - 0.018 * sin(a * 44)) * 0.75, COLLAR);
    // Jowls, with the muzzle in the middle: one mound, split under the nose.
    melt(egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58) - 0.012 * fur * smooth(0.45, 0.8, hypot(ax, v + 0.3)), 0.02, FUR);
    melt(egg(ax - 0.07, v + 0.38, n - 0.62, 0.27, 0.19, 0.19), 0.1, MUZZLE);
    if (n > 0.2) {
      let d = 9;
      for (let i = 0; i < 10; i += 2) d = min(d, line(ax, v, SMILE[i], SMILE[i + 1], SMILE[i + 2], SMILE[i + 3], 0.018));
      const b = dist();
      carve(max(d, -b - 0.08), 0.08);
      carve(max(ax - 0.012, v + 0.2, -0.44 - v, -b - 0.05), 0.05);
      add(egg(x, v + 0.2 - 0.2 * ax, n - 0.79, 0.16, 0.1, 0.09), NOSE);
    }
    // Paws: three toes each.
    if (v < -0.7) { add(egg(ax - 0.34, v + 0.98, n - 0.16, 0.19, 0.17, 0.2), PAW); melt(egg(every(ax - 0.34, 3, 0.12), v + 1.06, n - 0.3, 0.07, 0.09, 0.08), 0.02, PAW); }
  }
  return dist();
};

// --- Brushes --------------------------------------------------------------------------------------------------------

/** A line through points [x, q, x, q, ...], r half its width. */
const stroke = (x, q, p, r) => { let d = 9; for (let i = 0; i + 3 < p.length; i += 2) d = min(d, line(x, q, p[i], p[i + 1], p[i + 2], p[i + 3], r)); return d; };
/** Several of them. */
const strokes = (x, q, list, r) => { let d = 9; for (const p of list) d = min(d, stroke(x, q, p, r)); return d; };
/** An oval, turned by t against the clock. */
const oval = (x, q, cx, cq, a, b = a, t = 0) => { const p = x - cx, u = q - cq, c = cos(t), s = sin(t); return disc(p * c + u * s, u * c - p * s, a, b); };
/** Discs [x, q, r, ...]. */
const dots = (x, q, p) => { let d = 9; for (let i = 0; i < p.length; i += 3) d = min(d, hypot(x - p[i], q - p[i + 1]) - p[i + 2]); return d; };
/** A star with n points, R and r far, turned by t. */
const star = (x, q, R, r, n = 5, t = 0) => {
  const s = PI / n, h = hypot(x, q), a0 = atan2(x, q) - t, a = abs(a0 - 2 * s * round(a0 / (2 * s))), ex = r * sin(s), ey = r * cos(s) - R;
  return ((h * cos(a) - R) * ex - h * sin(a) * ey) / hypot(ex, ey);
};
/** A leaf from a to b, w wide at its widest. */
const leaf = (x, q, ax, aq, bx, bq, w) => { const dx = bx - ax, dq = bq - aq, l = hypot(dx, dq), px = x - ax, pq = q - aq, t = (px * dx + pq * dq) / (l * l); return max(abs(px * dq - pq * dx) / l - w * 4 * t * (1 - t), -t, t - 1); };
/** A bar from a to b with square ends. */
const bar = (x, q, ax, aq, bx, bq, w) => { const dx = bx - ax, dq = bq - aq, l = hypot(dx, dq), px = x - ax, pq = q - aq, t = (px * dx + pq * dq) / l; return max(abs(px * dq - pq * dx) / l - w, -t, t - l); };
const wave = (t) => abs((((t % 1) + 1) % 1) * 2 - 1);   // up and down between 0 and 1, straight

/** Artkey's fingerprint, whose foot is at (cx, cq). */
const print = (x, q, cx, cq) => {
  const p = x - cx, u = q - cq, r = hypot(p - 0.06, u);
  let d = 9;
  for (const R of [0.05, 0.13, 0.21, 0.29]) d = min(d, max(abs(r - R) - 0.02, -u, p - 0.24, -0.24 - p));
  return min(d, line(p, u, -0.21, 0.27, -0.07, 0.35, 0.02), line(p, u, -0.07, 0.35, 0.21, 0.36, 0.02), line(p, u, -0.19, 0.37, -0.09, 0.44, 0.02), line(p, u, -0.09, 0.44, 0.19, 0.45, 0.02), line(p, u, -0.16, 0.48, -0.1, 0.52, 0.022), line(p, u, 0.02, 0.53, 0.15, 0.53, 0.02));
};
const LOVE = [[-0.62, 0.68, -0.66, 0.5, -0.72, 0.34, -0.78, 0.32], [-0.76, 0.36, -0.64, 0.3, -0.56, 0.36], [-0.41, 0.6, -0.34, 0.38, -0.22, 0.6], [-0.17, 0.46, -0.02, 0.52, -0.05, 0.6, -0.14, 0.58, -0.18, 0.46, -0.13, 0.37, 0.02, 0.41], [0.32, 0.5, 0.42, 0.58, 0.46, 0.5, 0.4, 0.38, 0.46, 0.29, 0.58, 0.32, 0.66, 0.45, 0.64, 0.56], [0.64, 0.56, 0.68, 0.42, 0.76, 0.42]];
const paws = (x, q, list) => { let d = 9; for (const [cx, cq, s, t] of list) { const c = cos(t), k = sin(t), p = ((x - cx) * c + (q - cq) * k) / s, u = ((q - cq) * c - (x - cx) * k) / s; if (hypot(p, u) > 1.6) continue; d = min(d, s * min(disc(p, u + 0.35, 0.62, 0.45), disc(abs(p) - 0.27, u - 0.55, 0.21, 0.29), disc(abs(p) - 0.72, u - 0.15, 0.2, 0.27))); } return d; };
/** Fish [x, q, half length, which way the head is] in one color. */
const fish = (x, q, list) => { let d = 9; for (const [cx, cq, l, way] of list) { const p = (x - cx) * way / l, u = (q - cq) / l; d = min(d, l * min(disc(p - 0.15, u, 0.85, 0.36), max(abs(u) - 0.08 + 0.42 * (p + 0.6), -1 - p, p + 0.5))); } return d; };
const firs = (x, q, list) => { let d = 9; for (const [cx, top, w] of list) { const down = top - q; if (down > 0) d = min(d, abs(x - cx) - w * min(1, down * 1.9 + 0.1) * (0.5 + 0.5 * ((down * 11) % 1))); } return d; };
const SKYLINE = [0.2, 0.24, 0.24, 0.3, 0.26, 0.32, 0.25, 0.28, 0.35, 0.27, 0.3, 0.24, 0.2, 0.2, 0.2, 0.2, 0.26, 0.3, 0.27, 0.33, 0.25, 0.29, 0.24, 0.31, 0.27, 0.22, 0.24, 0.2, 0.2];
const CANDLES = [[-0.7, 0.19, 0.5, 1], [-0.535, 0.08, 0.29, 0], [-0.465, 0.21, 0.47, 0], [-0.385, 0.42, 0.59, 1], [-0.295, 0.31, 0.48, 0], [-0.2, 0.32, 0.45, 0], [-0.1, 0.48, 0.6, 1], [-0.01, 0.48, 0.68, 0], [0.085, 0.56, 0.67, 1], [0.175, 0.4, 0.63, 0], [0.265, 0.62, 0.72, 1], [0.35, 0.55, 0.73, 1], [0.44, 0.21, 0.42, 0], [0.52, 0.34, 0.5, 0], [0.61, 0.32, 0.6, 1]];
const KNOBS = [-0.44, 0.63, 0.06, -0.18, 0.83, 0.07, 0.08, 0.74, 0.05, 0.34, 0.81, 0.07, -0.13, 0.55, 0.06, -0.27, 0.38, 0.06, -0.02, 0.33, 0.065, 0.14, 0.53, 0.06, 0.24, 0.31, 0.06, 0.38, 0.5, 0.055, 0.42, 0.25, 0.05, -0.47, 0.46, 0.05, -0.55, 0.27, 0.05, -0.36, 0.2, 0.05, -0.12, 0.15, 0.05, 0.1, 0.13, 0.05, 0.62, 0.52, 0.045, 0.7, 0.25, 0.04, -0.72, 0.4, 0.04, 0.55, 0.72, 0.04, -0.62, 0.68, 0.035];
const CRATERS = [-0.15, 0.25, 0.12, -0.42, 0.5, 0.085, 0.32, 0.42, 0.09, 0.01, 0.65, 0.045, -0.05, 0.47, 0.045, 0.2, 0.19, 0.045, -0.4, 0.21, 0.045, 0.5, 0.24, 0.05, 0.22, 0.62, 0.04];
const FOLDS = [[0, 0.72, 0.12, 0.66, 0.1, 0.54, 0.22, 0.5, 0.26, 0.62, 0.2, 0.74], [0.34, 0.8, 0.36, 0.64, 0.48, 0.58, 0.5, 0.68], [0, 0.4, 0.14, 0.38, 0.2, 0.28, 0.1, 0.2, 0.12, 0.08], [0.3, 0.42, 0.42, 0.44, 0.46, 0.34, 0.6, 0.36], [0.3, 0.42, 0.3, 0.28, 0.4, 0.2, 0.34, 0.08], [0.5, 0.24, 0.56, 0.16]];
const PITS = [[0.06, 0.8, 0.13], [-0.1, 0.36, 0.15], [0.5, 0.33, 0.15], [0.23, 0.47, 0.08], [-0.44, 0.59, 0.09], [-0.7, 0.33, 0.09], [-0.42, 0.24, 0.08], [0.42, 0.74, 0.08], [0.12, 0.1, 0.09], [0.66, 0.52, 0.07], [-0.2, 0.68, 0.07], [-0.22, 0.12, 0.06], [0.3, 0.2, 0.06]];
const EYES = [[0, 0.45, 0.27], [-0.24, 0.73, 0.12], [-0.4, 0.53, 0.12], [-0.38, 0.23, 0.1], [-0.64, 0.28, 0.06], [0.14, 0.79, 0.07], [0.41, 0.69, 0.1], [0.59, 0.55, 0.08], [0.46, 0.33, 0.13], [0.28, 0.19, 0.08], [0.71, 0.23, 0.07]];
const TREES = [[-0.1, 0.73, 0.19], [0.5, 0.68, 0.14], [-0.68, 0.44, 0.14], [0.33, 0.4, 0.13], [-0.33, 0.33, 0.09], [0.68, 0.33, 0.08], [-0.55, 0.76, 0.08]];
const WEB = [[-0.83, 0.55, -0.36, 0.47, 0.05, 0.4, 0.37, 0.5, 0.76, 0.52], [-0.52, 0.8, -0.1, 0.71, 0, 0.97], [-0.1, 0.71, 0.1, 0.43, 0.34, 0.11], [0.32, 0.88, 0.38, 0.52, 0.58, 0.71, 0.76, 0.6], [-0.36, 0.47, -0.52, 0.8], [-0.76, 0.52, -0.72, 0.05], [0.4, 0.5, 0.66, 0.08], [0.58, 0.71, 0.7, 0.4]];
const VEINS = [[-0.72, 0.56, -0.35, 0.6, 0.05, 0.56, 0.4, 0.44, 0.72, 0.24], [-0.78, 0.2, -0.4, 0.36, 0, 0.38, 0.45, 0.33], [-0.3, 0.6, -0.12, 0.8, 0.2, 0.92], [0.1, 0.55, 0.3, 0.72, 0.5, 0.76], [-0.55, 0.58, -0.45, 0.78], [-0.1, 0.38, 0.02, 0.2, 0.05, 0.02], [-0.45, 0.35, -0.35, 0.16, -0.38, 0.02], [0.3, 0.35, 0.4, 0.18, 0.4, 0.02], [0.45, 0.42, 0.62, 0.52], [0.02, 0.2, 0.22, 0.14]];
const NUGGETS = [-0.54, 0.51, 0.06, -0.41, 0.64, 0.075, -0.37, 0.43, 0.075, -0.28, 0.29, 0.1, -0.12, 0.62, 0.08, 0.09, 0.67, 0.11, 0.3, 0.61, 0.09, 0, 0.43, 0.06, 0.18, 0.38, 0.06, 0.33, 0.31, 0.08, 0.49, 0.57, 0.08, 0.65, 0.48, 0.07, 0.5, 0.41, 0.065, 0.66, 0.29, 0.06, -0.7, 0.32, 0.06, -0.02, 0.83, 0.05, -0.24, 0.79, 0.05];
const PLANETS = [[-0.5, 0.59, 0.15, MARK], [-0.17, 0.8, 0.085, GEM], [0.12, 0.85, 0.05, HORN], [0.7, 0.66, 0.045, MARK], [0.74, 0.4, 0.09, TRIM], [-0.09, 0.38, 0.07, TOOTH], [0.13, 0.28, 0.06, MARK], [0.49, 0.26, 0.08, HAIR], [-0.72, 0.25, 0.05, HAIR], [-0.27, 0.29, 0.05, HORN], [-0.23, 0.53, 0.035, TRIM], [0.01, 0.55, 0.035, HAIR], [-0.31, 0.06, 0.04, TRIM], [0.32, 0.07, 0.035, MARK]];

const SEEDS = [[0, 0.81, 0.045], [-0.33, 0.86, 0.045], [-0.57, 0.68, 0.055], [-0.25, 0.44, 0.065], [0.23, 0.42, 0.07], [-0.7, 0.36, 0.055], [0.56, 0.66, 0.055], [0.67, 0.32, 0.055], [0.34, 0.85, 0.045]];
const BERRY = [[-0.44, 0.7], [-0.62, 0.42], [-0.55, 0.16], [0.02, 0.48], [0.6, 0.2], [0.66, 0.44], [0.44, 0.76], [-0.2, 0.6], [0.24, 0.6], [0.02, 0.14], [-0.74, 0.2]];

/** Zebra stripes of a mummy's wrapping: a few waving lines that run round the dome. */
const wraps = (x, q) => { let d = 9; for (let i = 0; i < 6; i++) d = min(d, abs(q - 0.14 - 0.165 * i + 0.2 * x * x * (0.3 + i * 0.12) - 0.045 * sin(x * (6 + i % 3) + i * 2.1)) - 0.024 - 0.014 * sin(x * 9 + i * 4)); return d; };
const xs = (p, q, s, r) => min(line(p, q, -s, -s, s, s, r), line(p, q, -s, s, s, -s, r));

// --- The pictures ---------------------------------------------------------------------------------------------------

const PICTURES = {
  lily: ['Mousquetaires', (x, q) => {
    const ax = abs(x), d = min(poly(ax, q, [0, 0.94, 0.14, 0.7, 0.05, 0.42, -0.05, 0.42, -0.05, 0.94]), stroke(ax, q, [0.06, 0.4, 0.16, 0.62, 0.28, 0.67, 0.36, 0.57, 0.31, 0.45], 0.05), rect(ax, q - 0.4, 0.17, 0.035), stroke(ax, q, [0.04, 0.36, 0.1, 0.22, 0.19, 0.2], 0.04), line(x, q, 0, 0.4, 0, 0.09, 0.05));
    paint(d - 0.025, TRIM); paint(d, MARK);
  }],
  veins: ['Wild', (x, q) => paint(strokes(x, q, VEINS, 0.014), MARK)],
  nuggets: ['Oblivion', (x, q) => { const d = dots(x, q, NUGGETS); paint(d - 0.015, TRIM); paint(d, MARK); }],
  bat: ['Batman', (x, q) => {
    const ax = abs(x), out = disc(x, q - 0.4, 0.71, 0.38);
    paint(abs(out + 0.025) - 0.027, MARK);
    paint(max(poly(ax, q, [-0.1, 0.06, 0, 0.06, 0.08, 0.2, 0.18, 0.25, 0.27, 0.18, 0.37, 0.25, 0.52, 0.2, 0.6, -0.1, -0.1, -0.1]), out), MARK);
    paint(poly(ax, q, [0.05, 0.7, 0.11, 0.6, 0.14, 0.47, 0.2, 0.43, 0.27, 0.48, 0.3, 0.6, 0.24, 0.72]), MARK);
  }],
  vixen: ['Glitchtsune', (x, q) => {
    const ax = abs(x);
    paint(leaf(x, q, -0.02, 0.38, -0.03, 0.88, 0.055), MARK); paint(leaf(ax, q, 0.14, 0.55, 0.26, 0.7, 0.035), MARK);
    const eye = poly(ax, q, [0.65, 0.55, 0.26, 0.42, 0.11, 0.14, 0.42, 0.19, 0.58, 0.33]);
    paint(eye, MARK); paint(poly(ax, q, [0.56, 0.44, 0.31, 0.37, 0.19, 0.21, 0.42, 0.25]), TRIM); paint(leaf(ax, q, 0.4, 0.09, 0.72, 0.18, 0.04), MARK);
  }],
  xfactor: ['X Factor', (x, q) => { paint(dots(x, q, [0.48, 0.52, 0.08, 0.7, 0.42, 0.09, 0.52, 0.27, 0.09, 0.3, 0.68, 0.05, 0.24, 0.2, 0.06]), TRIM); paint(min(bar(x, q, -0.43, 0.83, 0.16, 0.27, 0.09), bar(x, q, -0.5, 0.29, 0.18, 0.84, 0.09)), MARK); }],
  slime: ['Deku', (x, q) => paint(min(0.42 + 0.1 * sin(q * 9) - x, 0.86 - q, strokes(x, q, [[0.5, 0.7, -0.05, 0.7], [0.5, 0.52, 0.02, 0.5], [0.5, 0.36, -0.22, 0.35], [0.5, 0.25, 0, 0.27], [0.5, 0.14, -0.46, 0.17], [0.5, 0.05, -0.28, 0.06]], 0.033)), MARK)],
  love: [['Fromteowithlove', 'Taro'], (x, q) => paint(min(strokes(x, q, LOVE, 0.028), abs(oval(x, q, -0.51, 0.48, 0.07, 0.1)) - 0.025), MARK)],
  seeds: ['Watermelonestar', (x, q) => {
    paint(max(abs(q - 0.075) - 0.03, abs(x + 0.15) - 0.45), TRIM);
    let d = 9; for (const [cx, cq, r] of SEEDS) d = min(d, disc(x - cx, q - cq + 0.02, r, r * 1.35), leaf(x, q, cx, cq, cx + 0.02, cq + r * 2.1, r * 0.6)); paint(d, MARK);
  }],
  plaid: ['Dolch', (x, q) => {
    const w = q - 0.1 * x + 0.1 * x * x; let g = 9, r = 9;
    for (const c of [0.72, 0.5, 0.24]) r = min(r, abs(w - c) - 0.06); for (const c of [0.84, 0.61, 0.37, 0.12]) g = min(g, abs(w - c) - 0.018);
    paint(r, MARK); paint(min(g, line(x, q, 0.2, 1, 0.42, 0.05, 0.022), line(x, q, 0.52, 0.95, 0.7, 0.05, 0.022)), TRIM);
  }],
  paws: ['Pono', (x, q) => paint(paws(x, q, [[-0.44, 0.58, 0.18, 0.1], [0.04, 0.44, 0.095, 0], [0.33, 0.86, 0.11, 0.4], [0.43, 0.6, 0.085, -0.3], [0.58, 0.36, 0.11, 0.1], [0.7, 0.62, 0.065, 0], [-0.76, 0.3, 0.09, 0.2], [-0.12, 0.16, 0.07, -0.3]]), MARK)],
  gauge: ['Grand Prix', (x, q) => {
    const p = (x + 0.06) / 0.68, u = (q - 0.18) / 0.62, r = hypot(p, u), a = atan2(u, p); paint(r - 0.9, GEAR); paint(r - 0.62, HORN);
    if (u > -0.3) paint(min(abs(r - 0.97) - 0.075, max(abs(r - 0.85) - 0.07, 0.3 - cos(a * 24))), a < 0.72 ? TRIM : MARK);
    paint(min(line(x, q, -0.17, 0.25, 0.28, 0.48, 0.03), hypot(x + 0.17, q - 0.25) - 0.07), TRIM);
  }],
  hangul: ['Hanguk', (x, q) => paint(min(bar(x, q, -0.21, 1.1, -0.14, 0.1, 0.08), bar(x, q, 0.34, 1.1, 0.41, 0.1, 0.08), max(rect(x - 0.1, q - 0.34, 0.1, 0.3, 0.08), 0.02 - q), bar(x, q, 0.06, 1.1, 0.08, 0.76, 0.07)), MARK)],
  goggles: ['Catwoman', (x, q) => { const d = poly(abs(x), q, [0.66, 0.6, 0.42, 0.65, 0.12, 0.43, 0.36, 0.3, 0.6, 0.32]) - 0.03; paint(d, TRIM); paint(d + 0.05, MARK); }],
  ranger: ['Buzz Lightyear', (x, q) => {
    const ax = abs(x), w = min(poly(ax, q, [0.62, 0.68, 0.42, 0.72, 0.16, 0.7, 0.1, 0.56, 0.24, 0.38, 0.36, 0.42, 0.5, 0.46, 0.58, 0.56]), abs(hypot(x, q - 0.55) - 0.17) - 0.022);
    paint(w, MARK); paint(max(w, strokes(ax, q, [[0.2, 0.6, 0.6, 0.64], [0.22, 0.52, 0.56, 0.55], [0.26, 0.45, 0.48, 0.48]], 0.012)), GEAR);
    paint(leaf(x, q, 0, 0.22, 0, 0.88, 0.075), GEAR); paint(leaf(x, q, 0, 0.24, 0, 0.86, 0.055), TRIM);
  }],
  arrow: [['Aang', 'Firebending Aang'], (x, q) => paint(poly(abs(x), q, [-0.1, 1.2, 0.17, 1.2, 0.17, 0.5, 0.4, 0.5, 0, 0.12, -0.1, 0.12]), MARK)],
  blossom: ['Sakura 660', (x, q) => {
    const p = x + 0.13, u = q - 0.62; let d = 9, l = 9;
    for (let i = 0; i < 5; i++) { const a = i * PI * 0.4 + 0.1, s = sin(a), c = cos(a); d = min(d, hypot(p - s * 0.21, u - c * 0.19) - 0.135); l = min(l, line(p, u, s * 0.08, c * 0.08, s * 0.22, c * 0.2, 0.012), hypot(p - s * 0.24, u - c * 0.22) - 0.022); }
    paint(d - 0.02, TRIM); for (let i = 0; i < 5; i++) { const a = i * PI * 0.4 + 0.1; paint(oval(p, u, sin(a) * 0.21, cos(a) * 0.19, 0.115, 0.13, -a), MARK); }
    paint(l, TRIM); paint(hypot(p, u) - 0.055, MARK);
  }],
  clover: ['Pink on Navy', (x, q) => paint(min(oval(x, q, 0, 0.75, 0.1, 0.125), oval(x, q, 0, 0.37, 0.1, 0.125), oval(x, q, -0.19, 0.56, 0.125, 0.1), oval(x, q, 0.19, 0.56, 0.125, 0.1)), MARK)],
  zigzag: ['Kryptonite', (x, q) => { let d = 9; for (let i = 0; i < 4; i++) d = min(d, abs(q - 0.12 - 0.22 * i + 0.12 * x * x - 0.13 * wave(x * 2.9 + i * 0.37)) - 0.025); paint(d, MARK); }],
  forest: ['Skog-Reboot', (x, q) => {
    for (const [cx, cq, r] of TREES) { const p = (x - cx) / r, u = (q - cq) / r; if (hypot(p, u) > 1) continue; paint(hypot(p, u) - 1, MARK); paint(min(line(p, u, 0, -1, 0, 0.4, 0.1), line(p, u, 0, -0.35, 0.45, 0.15, 0.08), line(p, u, 0, -0.1, -0.4, 0.35, 0.08)), VISOR); }
  }],
  web: ['Cotton Candy', (x, q) => paint(min(strokes(x, q, WEB, 0.035), oval(x, q, -0.42, 0.14, 0.24, 0.07, 0.3)), MARK)],
  score: ['Antoinette', (x, q) => {
    const w = q + 0.12 * x * x; paint(max(abs(w - 0.13 * round(w / 0.13)) - 0.014, 0.06 - w), TRIM);
    const pair = (cx) => min(line(x, q, cx, 0.37, cx, 0.68, 0.018), line(x, q, cx + 0.2, 0.37, cx + 0.2, 0.68, 0.018), bar(x, q, cx - 0.015, 0.68, cx + 0.215, 0.68, 0.035), oval(x, q, cx - 0.04, 0.36, 0.07, 0.05, 0.4), oval(x, q, cx + 0.16, 0.36, 0.07, 0.05, 0.4));
    paint(min(pair(-0.24), line(x, q, -0.55, 0.36, -0.55, 0.62, 0.018), oval(x, q, -0.59, 0.36, 0.07, 0.05, 0.4), line(x, q, -0.55, 0.62, -0.46, 0.5, 0.025), line(x, q, 0.24, 0.35, 0.24, 0.72, 0.018), oval(x, q, 0.2, 0.36, 0.07, 0.05, 0.4), stroke(x, q, [0.24, 0.7, 0.36, 0.62, 0.34, 0.48], 0.025)), TRIM);
  }],
  sharingan: ['Phantasm', (x, q) => {
    const u = q - 0.44, ax = abs(x), r = hypot(x, u + 0.01); paint(max(hypot(ax, u + 0.36) - 0.62, hypot(ax, u - 0.36) - 0.62), MARK); paint(max(hypot(ax, u + 0.26) - 0.47, hypot(ax, u - 0.26) - 0.47), TRIM);
    paint(strokes(ax, u, [[0.38, 0.1, 0.5, 0.08], [0.38, -0.12, 0.5, -0.12]], 0.025), MARK); paint(r - 0.19, GEM); paint(r - 0.13, TRIM); paint(r - 0.09, GEM); paint(oval(x, u, 0, -0.01, 0.03, 0.05), TRIM);
  }],
  planets: ['Blastoff', (x, q) => { for (const [cx, cq, r, m] of PLANETS) paint(hypot(x - cx, q - cq) - r, m); paint(min(hypot(x - 0.37, q - 0.64) - 0.14, leaf(x, q, 0.09, 0.55, 0.65, 0.73, 0.04)), HORN); paint(leaf(x, q, 0.13, 0.545, 0.61, 0.69, 0.012), TRIM); }],
  sockets: ['Soulsnatch', (x, q) => paint(oval(abs(x), q, 0.42, 0.39, 0.32, 0.27, -0.6), MARK)],
  plusminus: ['Equilibrium', (x, q) => { paint(rect(x + 0.33, q - 0.42, 0.19, 0.1), TRIM); paint(min(rect(x - 0.5, q - 0.44, 0.1, 0.3), rect(x - 0.5, q - 0.43, 0.3, 0.1)), MARK); }],
  fingerprint: [['Pasithea', 'Lake Dunker'], (x, q) => paint(print(x, q, 0, 0.21), MARK)],
  stoned: ['Euphoria (Red Eye Variant)', (x, q) => {
    const ax = abs(x), p = ax - 0.38, u = q - 0.28, e = disc(p, u, 0.23, 0.19);
    paint(e - 0.018, IRIS); paint(e, MARK); paint(max(e, u - 0.02, -0.1 - u), TRIM); paint(max(disc(p, u + 0.02, 0.11, 0.09), u - 0.02), IRIS); paint(max(e, abs(u - 0.03) - 0.014), IRIS);
    paint(stroke(ax, q, [0.15, 0.49, 0.26, 0.58, 0.42, 0.6, 0.6, 0.54], 0.035), IRIS);
  }],
  hemp: ['Euphoria (Leaf Variant)', (x, q) => { let d = line(x, q, 0, 0.26, 0, 0.12, 0.018); for (const [tx, tq, w] of [[0.04, 0.92, 0.075], [-0.27, 0.78, 0.07], [0.36, 0.76, 0.07], [-0.48, 0.54, 0.06], [0.5, 0.48, 0.06], [-0.36, 0.2, 0.045], [0.38, 0.18, 0.045]]) d = min(d, leaf(x, q, 0, 0.24, tx, tq, w)); paint(d, MARK); }],
  eclipse: ['Monorama', (x, q) => { const r = hypot(x + 0.03, q - 0.17); paint(min(abs(r - 0.42) - 0.03, abs(r - 0.62) - 0.03), TRIM); paint(max(r - 0.28, 0.15 - q), MARK); paint(abs(q - 0.13) - 0.016, TRIM); }],
  mask: ['Talkative', (x, q) => { paint(min(bar(x, q, 0.03, 1.1, -0.04, 0, 0.065), q - 0.09), TRIM); paint(poly(abs(x + 0.02), q, [0.18, 0.42, 0.34, 0.55, 0.56, 0.6, 0.66, 0.48, 0.5, 0.38]) - 0.025, TRIM); paint(poly(abs(x + 0.02), q, [0.18, 0.42, 0.34, 0.55, 0.56, 0.6, 0.66, 0.48, 0.5, 0.38]), MARK); }],
  skull: ['1990', (x, q) => {
    const p = x - 0.05, ap = abs(p); paint(min(disc(p, q - 0.67, 0.33, 0.21), poly(ap, q, [-0.1, 0.62, 0.3, 0.62, 0.3, 0.44, 0.24, 0.4, 0.15, 0.46, -0.1, 0.46]), max(ap - 0.13, abs(q - 0.3) - 0.19)), MARK);
    paint(poly(ap, q, [0.04, 0.53, 0.09, 0.51, 0.22, 0.53, 0.25, 0.63, 0.12, 0.6]), VISOR); paint(poly(ap, q, [-0.05, 0.5, 0, 0.5, 0.035, 0.43, -0.05, 0.43]), VISOR); paint(max(min(ap - 0.012, abs(ap - 0.066) - 0.012), q - 0.38), VISOR);
  }],
  market: ['Soros', (x, q) => { for (const [cx, lo, hi, red] of CANDLES) if (abs(x - cx) < 0.04) paint(min(max(abs(x - cx) - 0.034, lo - q, q - hi), max(abs(x - cx) - 0.011, lo - 0.08 - q, q - hi - 0.08)), red ? TRIM : MARK); }],
  surf: ['Tidal Wave', (x, q) => {
    // The wave stands on the left and breaks to the right over a dark hollow.
    paint(min(poly(x, q, [-0.95, -0.1, -0.95, 0.8, -0.5, 1.1, 0.1, 1.1, 0.4, 0.86, 0.38, 0.7, 0.16, 0.66, 0.02, 0.58, -0.02, 0.46, 0.08, 0.3, 0.3, 0.2, 0.95, 0.17, 0.95, -0.1]), q - 0.15), MARK);
    paint(strokes(x, q, [[-0.8, 0.1, -0.66, 0.44, -0.4, 0.74, 0.02, 0.88], [-0.6, 0.06, -0.48, 0.34, -0.26, 0.62, 0.02, 0.74], [-0.3, 0.08, 0.1, 0.12, 0.6, 0.08]], 0.02), GEAR);
    paint(dots(x, q, [0.36, 0.77, 0.075, 0.27, 0.71, 0.07, 0.16, 0.7, 0.06, 0.3, 0.86, 0.06, 0.06, 0.64, 0.045, -0.12, 0.42, 0.08, -0.24, 0.44, 0.07, -0.02, 0.34, 0.075, -0.16, 0.3, 0.08, 0.08, 0.24, 0.06, 0.2, 0.2, 0.05]), TRIM);
  }],
  fist: ['BLM (auction)', (x, q) => {
    const a = atan2(q - 0.35, x); paint(max(cos(a * 34) - 0.1, 0.36 - hypot(x, q - 0.35)) - 0.35, TRIM);
    paint(min(poly(x, q, [-0.13, 0, -0.13, 0.32, -0.18, 0.5, -0.28, 0.66, -0.12, 0.88, 0.1, 0.9, 0.27, 0.72, 0.25, 0.5, 0.16, 0.34, 0.16, 0]), q - SKYLINE[floor((x + 0.87) / 0.06)]), MARK);
    paint(strokes(x, q, [[-0.02, 0.84, -0.06, 0.7], [0.08, 0.82, 0.03, 0.68], [-0.14, 0.78, -0.17, 0.68], [0.22, 0.68, 0.02, 0.58, 0.06, 0.44]], 0.013), VISOR);
  }],
  terminal: ['Encrypted', (x, q) => {
    const w = q + 0.08 * x * x; paint(dots(x, w, [-0.62, 0.61, 0.036, -0.535, 0.61, 0.036, -0.45, 0.61, 0.036, -0.365, 0.61, 0.036]), HORN);
    let g = dots(x, w, [-0.57, 0.3, 0.036, -0.47, 0.3, 0.036]), o = hypot(x - 0.66, w - 0.28) - 0.038;
    for (const [cx, cq] of [[-0.12, 0.65], [0.07, 0.65], [0.26, 0.65], [0.52, 0.62], [-0.68, 0.37]]) g = min(g, rect(x - cx, w - cq, 0.075, 0.03)); for (const cx of [-0.24, -0.05, 0.14, 0.36, 0.55]) o = min(o, rect(x - cx, w - 0.35, 0.08, 0.034));
    paint(g, TRIM); paint(o, MARK);
  }],
  stars: ['Fourth of July', (x, q) => { const w = (q + 0.12 * x * x) / 0.165, j = round(w), p = x / 0.2 + (j & 1) * 0.5; paint(star((p - round(p)) * 0.2, (w - j) * 0.165, 0.085, 0.042), MARK); }],
  flames: ['Ryuenjin', (x, q) => { const p = x, u = q - 0.22, r = hypot(p, u), a = atan2(u, abs(p)) * 1; paint(0.52 - r, IRIS); paint(max(0.1 - cos(a * 13 + r * 9 * (p < 0 ? -1 : 1)), r - 0.84), MARK); paint(max(0.93 - cos(a * 9 - r * 7), 0.22 - r), HORN); paint(r - 0.13, MARK); }],
  virus: [['Blue Deliverance', 'Salvation White'], (x, q) => { const b = disc(x, q - 0.34, 0.56, 0.42); paint(min(b, line(x, q, -0.14, 0.65, -0.18, 0.82, 0.045), line(x, q, 0.28, 0.65, 0.34, 0.8, 0.045)), MARK); paint(dots(x, q, KNOBS), TRIM); }],
  fan: ['Galestrike', (x, q) => {
    const p = x + 0.05, u = q - 0.45; paint(min(leaf(p, u, -0.6, -0.04, 0.62, -0.02, 0.055), poly(abs(p), u, [-0.1, 0.17, 0.08, 0.17, 0.2, -0.05, 0.1, -0.16, -0.1, -0.16])), MARK);
    let b = 9, t = 9; for (const [ex, eq] of [[0.01, 0.31], [-0.29, -0.19], [0.28, -0.18]]) { b = min(b, line(p, u, 0, 0, ex, eq, 0.036)); t = min(t, hypot(p - ex, u - eq) - 0.045); } paint(b, TRIM); paint(min(t, hypot(p, u) - 0.03), GEM);
  }],
  moon: [['OCSS', 'EEMU'], (x, q) => {
    const m = max(disc(x - 0.03, q - 0.1, 0.68, 0.64), 0.03 - q); if (m > 0) return; paint(m, MARK);
    for (let i = 0; i < CRATERS.length; i += 3) { const r = hypot(x - CRATERS[i], q - CRATERS[i + 1]), R = CRATERS[i + 2]; paint(r - R, TRIM); paint(hypot(x - CRATERS[i] - R * 0.2, q - CRATERS[i + 1] + R * 0.2) - R * 0.62, GEAR); }
  }],
  pill: ['Frappuccino', (x, q) => { const d = rect(x, q - 0.42, 0.53, 0.185, 0.16); paint(d, MARK); paint(abs(d + 0.05) - 0.012, TRIM); }],
  scales: ['Snek', (x, q) => {
    const e = disc(x - 0.16, q - 0.36, 0.62, 0.42); if (e > 0) return; const u = (x * 0.8 + q * 0.6) / 0.17, w = (q * 0.8 - x * 0.6) / 0.17, a = u - floor(u), b = w - floor(w); paint(e, MARK); paint(max(e, min(a, b) - 0.17), TRIM);
  }],
  berry: ['Ichigo 15', (x, q) => {
    for (const t of [-1.25, -0.65, 0, 0.65, 1.25]) paint(leaf(x, q, 0, 0.92, sin(t) * 0.36, 0.92 - cos(t) * 0.36, 0.05), TRIM);
    let d = 9; for (const [cx, cq] of BERRY) d = min(d, disc(x - cx, q - cq, 0.026, 0.042)); paint(d, MARK);
    const p = abs(x - 0.02) - 0.31, u = q - 0.31; paint(hypot(p, u) - 0.165, MARK); paint(hypot(x - 0.02 - (x < 0.02 ? -0.32 : 0.3), u) - 0.115, IRIS); paint(hypot(x - 0.02 - (x < 0.02 ? -0.28 : 0.34), u - 0.055) - 0.04, MARK);
  }],
  mummy: ['Mummy', (x, q) => { paint(wraps(x, q), MARK); const e = leaf(x, q, -0.14, 0.17, 0.95, 0.2, 0.17); paint(e - 0.03, VISOR); paint(e, MARK); paint(hypot(x - 0.34, q - 0.23) - 0.1, TRIM); paint(hypot(x - 0.34, q - 0.24) - 0.045, MARK); }],
  wrapped: ['Mummy (Additional Variant)', (x, q) => { paint(wraps(x, q), MARK); const e = leaf(x, q, -0.62, 0.32, 0.95, 0.12, 0.2); paint(e - 0.03, VISOR); paint(e, MARK); paint(max(hypot(x - 0.08, q - 0.32) - 0.17, q - 0.36), TRIM); paint(disc(x - 0.08, q - 0.33, 0.07, 0.03), GEM); }],
  vampire: ['Bloodthirst', (x, q) => {
    const ax = abs(x); paint(poly(ax, q, [-0.1, -0.2, 0.9, -0.2, 0.88, 0.16, 0.78, 0.24, 0.8, 0.47, 0.62, 0.71, 0.35, 0.8, 0.12, 0.74, 0, 0.62, -0.1, 0.62]), MARK);
    const e = poly(ax, q, [0.7, 0.46, 0.24, 0.35, 0.3, 0.17, 0.46, 0.08, 0.62, 0.17]); paint(e, IRIS); paint(poly(ax, q, [0.62, 0.36, 0.32, 0.29, 0.36, 0.19, 0.47, 0.13, 0.57, 0.2]), EYE); paint(max(hypot(ax - 0.46, q - 0.27) - 0.085, e + 0.03), TRIM); paint(hypot(ax - 0.46, q - 0.27) - 0.035, IRIS);
  }],
  mondrian: ['Mondrian', (x, q) => {
    paint(min(max(abs(x + 0.615) - 0.115, q - 0.6), max(abs(x - 0.71) - 0.15, abs(q - 0.4) - 0.2)), TRIM); paint(max(abs(x - 0.43) - 0.12, 0.68 - q), HORN);
    paint(min(abs(x + 0.5) - 0.022, abs(x + 0.73) - 0.02, max(abs(x - 0.55) - 0.022, q - 0.7), max(abs(x - 0.55) - 0.022, 0.7 - q), max(abs(q - 0.67 + 0.05 * x * x) - 0.022, abs(x) - 0.9), max(abs(x - 0.31) - 0.022, 0.24 - q), max(abs(q - 0.26) - 0.022, x - 0.33, -0.5 - x), max(abs(q - 0.2) - 0.02, 0.55 - x)), MARK);
  }],
  watchers: ['Omnividence', (x, q) => { for (const [cx, cq, r] of EYES) { const d = hypot(x - cx, q - cq); if (d > r) continue; paint(d - r, MARK); paint(d - r * 0.56, TRIM); paint(d - r * 0.24, IRIS); } }],
  shoal: ['Oceanic Blush', (x, q) => {
    paint(fish(x, q, [[0.02, 0.7, 0.26, 1], [-0.6, 0.53, 0.15, -1], [0.41, 0.45, 0.17, 1], [0.6, 0.6, 0.12, 1], [-0.36, 0.88, 0.1, 1], [0.34, 0.88, 0.11, 1], [-0.03, 0.95, 0.1, 1]]), MARK);
    paint(fish(x, q, [[-0.5, 0.73, 0.1, 1], [-0.17, 0.47, 0.14, -1], [0.47, 0.74, 0.09, -1], [-0.48, 0.33, 0.11, -1], [0.1, 0.32, 0.1, 1], [0.66, 0.28, 0.1, -1], [0.1, 0.19, 0.1, 1], [-0.46, 0.2, 0.09, 1], [-0.74, 0.34, 0.05, 1]]), TRIM);
  }],
  firs: ['Chiono', (x, q) => { paint(firs(x, q, [[-0.52, 0.66, 0.12], [-0.2, 0.74, 0.12], [0.11, 0.6, 0.11], [0.25, 0.66, 0.11], [0.52, 0.72, 0.12], [-0.74, 0.5, 0.1], [0.74, 0.56, 0.1]]), TRIM); paint(min(firs(x, q, [[-0.31, 0.88, 0.13], [-0.06, 0.8, 0.12], [0.39, 0.78, 0.13], [-0.63, 0.6, 0.1], [0.03, 0.5, 0.1], [0.65, 0.62, 0.11], [-0.44, 0.52, 0.09], [0.2, 0.44, 0.09]]), q - 0.07), MARK); }],
  regolith: ['Armalcolite', (x, q, n, v) => { for (const [cx, cq, r] of PITS) { const cv = cq - 0.24, cn = 0.02 + 0.78 * sqrt(max(0, 1 - (cx / 0.86) ** 2 - (cv / 0.78) ** 2)); carve(ball(x - cx * 1.02, v - cq + 0.1, n - cn - r * 0.35, r), 0.06, MARK); } }],
  countdown: ['The Countdown', (x, q) => {
    const ax = abs(x), r = hypot(x, q - 0.46); paint(min(max(r - 0.4, 0.24 - ax), max(abs(r - 0.56) - 0.07, 0.32 - ax), max(abs(r - 0.47) - 0.035, 0.1 - abs(q - 0.46), ax - 0.27), max(rect(ax - 0.78, q, 0.09, 0.72, 0.05))), MARK); paint(print(x, q, 0, 0.23), MARK);
  }],
  peace: [['Pacifist (auction)', 'Miro (auction)'], (x, q) => { const p = x + 0.03, u = q - 0.5; paint(min(abs(hypot(p, u) - 0.35) - 0.032, max(min(abs(p) - 0.028, line(abs(p), u, 0, 0, 0.25, -0.25, 0.028)), hypot(p, u) - 0.35)), MARK); }],
  crosses: ['BeigeX', (x, q) => paint(xs(abs(x) - 0.45, q - 0.42, 0.24, 0.055), MARK)],
  calavera: ['Mictlán', (x, q) => {
    const ax = abs(x), r = hypot(x, q - 0.9); paint(strokes(ax, q, [[0.1, 0.83, 0.3, 0.86, 0.52, 0.78, 0.66, 0.64, 0.6, 0.58, 0.54, 0.64], [0.14, 0.76, 0.3, 0.76, 0.42, 0.68]], 0.03), MARK); paint(r - 0.13, MARK); paint(r - 0.075, HAIR);
    paint(leaf(ax, q, 0.04, 0.78, 0.2, 0.52, 0.035), GEM); paint(leaf(ax, q, 0.03, 0.76, 0.1, 0.56, 0.025), HAIR); paint(leaf(x, q, 0, 0.78, 0, 0.35, 0.055), TRIM); paint(leaf(ax, q, 0.26, 0.62, 0.68, 0.38, 0.05), TRIM); paint(leaf(ax, q, 0.9, 0.62, 0.68, 0.3, 0.05), GEM);
    paint(min(dots(ax, q, [0.29, 0.71, 0.034, 0.19, 0.5, 0.034, 0, 0.29, 0.036]), stroke(ax, q, [0, 0.13, 0.07, 0.15, 0.13, 0.08], 0.04)), HORN);
    const e = oval(ax, q, 0.42, 0.23, 0.22, 0.14, -0.15); paint(e - 0.018 - 0.016 * cos(atan2(q - 0.23, ax - 0.42) * 16), GEM); paint(e + 0.035, HAIR);
  }],
  hexes: ['Hexarbon', (x, q) => { const s = 0.115, a = x / (2 * s), b = q / (s * 3.464); const one = (p, u) => { const h = abs((p - round(p)) * 2 * s), k = abs((u - round(u)) * s * 3.464); return max(h, h * 0.5 + k * 0.866); }; paint(s - 0.016 - min(one(a, b), one(a + 0.5, b + 0.5)), MARK); }],
  malaya: ['Stripes of Glory', (x, q) => {
    paint(cos(q * 39) * 0.1, TRIM); paint(max(x - 0.2, 0.2 + 0.16 * smooth(-0.35, 0.2, x) - q), GEM); paint(max(x + 0.3, -q), GEM);
    const c = hypot(x + 0.56, q - 0.66); paint(max(c - 0.35, 0.3 - hypot(x + 0.53, q - 0.75)), MARK); paint(star(x + 0.2, q - 0.7, 0.25, 0.13, 14), MARK);
  }],
  plume: ['Black Morpankh', (x, q) => { const p = x + 0.08, u = q - 0.02, r = hypot(p, u), a = atan2(u, p) / 0.38, s = (a - floor(a)) * 2 - 1, t = r + 0.13 * s * s; paint(max(0.25 - cos(t * 34), abs(s) - 0.86, 0.12 - r), MARK); paint(max(0.55 - cos(t * 34 + 2.4), abs(s) - 0.86, 0.12 - r), TRIM); }],
  sun: ['Liberty Sun', (x, q) => {
    const p = x + 0.03, u = q - 0.62, r = hypot(p, u), a = atan2(p, u), k = a - PI / 4 * round(a / (PI / 4)); let d = r - 0.17;
    d = min(d, max(abs(r * sin(k)) - 0.022 - 0.09 * r, r * cos(k) - 0.37 + abs(r * sin(k)) * 0.8)); paint(min(d, star(x + 0.66, q - 0.38, 0.13, 0.055, 5, 0.2), star(x - 0.6, q - 0.4, 0.13, 0.055, 5, -0.2)), MARK);
  }],
  scratches: ['Ghosting', (x, q) => {
    paint(strokes(x, q, [[-0.26, 0.66, -0.17, 0.62, -0.29, 0.56, -0.16, 0.5, -0.28, 0.43, -0.13, 0.36, -0.2, 0.3, -0.06, 0.24], [0.28, 0.4, 0.39, 0.33, 0.29, 0.27, 0.45, 0.2, 0.36, 0.13, 0.52, 0.07]], 0.025), MARK);
    paint(min(leaf(x, q, -0.72, 0.5, -0.48, 0.68, 0.035), leaf(x, q, -0.42, 0.78, -0.24, 0.8, 0.03), leaf(x, q, -0.76, 0.36, -0.6, 0.24, 0.03), leaf(x, q, -0.72, 0.28, -0.44, 0.18, 0.035), leaf(x, q, -0.02, 0.5, 0.14, 0.28, 0.04), leaf(x, q, -0.06, 0.6, 0.12, 0.72, 0.035), leaf(x, q, 0.56, 0.3, 0.7, 0.2, 0.03)), MARK); paint(oval(x, q, 0.46, 0.54, 0.05, 0.15, 0.1), TRIM);
  }],
  jelly: ['Jellievil', (x, q) => {
    paint(max(abs(sin(q * 26 + x * 3)) - 0.22, x + 0.1 + 0.1 * sin(q * 7)), GEAR); paint(strokes(x, q, [[-0.08, 0.98, 0.1, 0.86, 0.04, 0.6, 0.1, 0.46, 0.3, 0.32, 0.3, 0.1], [0.1, 0.86, 0.4, 0.86, 0.52, 0.72, 0.76, 0.6], [0.52, 0.72, 0.48, 0.5, 0.6, 0.36, 0.46, 0.2]], 0.016), TRIM);
    paint(oval(x, q, 0.26, 0.58, 0.17, 0.19), MARK); paint(hypot(x - 0.3, q - 0.58) - 0.115, GEM); paint(hypot(x - 0.32, q - 0.55) - 0.04, IRIS);
  }],
  roulette: ['Jackpot', (x, q) => {
    const p = x + 0.02, u = q - 0.04, r = hypot(p, u), a = atan2(u, p) / (PI / 5) + 0.5, i = floor(a), s = abs(a - i - 0.5); if ((i + (r < 0.64 ? 1 : 0)) & 1) paint(r - 2, IRIS); paint(min(abs(r - 0.44) - 0.025, abs(r - 0.64) - 0.018, (0.5 - s) * r * 0.62 - 0.014), MARK);
    paint(min(dots(p, u, [-0.045, 0.8, 0.045, 0.045, 0.8, 0.045, 0, 0.87, 0.045]), rect(p, u - 0.77, 0.014, 0.06)), IRIS); const h = abs(p + 0.47); paint(max(h * 0.8 + abs(u - 0.64 - h * 0.35) * 0.9 - 0.07, 0), VISOR); paint(r - 0.42, TRIM);
    paint(hypot(x - 0.5, q - 0.18) - 0.1, EYE); paint(hypot(x - 0.48, q - 0.16) - 0.05, IRIS);
  }],
  lollipop: ['Candy Swirl', (x, q) => {
    paint(line(x, q, -0.36, 0.8, 0.2, 0.6, 0.045), GEM); paint(oval(x, q, -0.18, 0.28, 0.24, 0.05, 0.3), GEM); paint(rect(x + 0.3, q - 0.5, 0.08, 0.075, 0.02), TRIM); paint(min(rect(x + 0.6, q - 0.32, 0.05, 0.06, 0.02), rect(x + 0.08, q - 0.84, 0.04, 0.045, 0.02)), EYE);
    const p = x - 0.42, u = q - 0.46, r = hypot(p, u); if (r < 0.37) paint(-1, [EYE, TRIM, EYE, MARK][floor((atan2(u, p) + PI + r * 2.6) / (2 * PI) * 24) % 4]);
  }],
  robot: ['Necrobot', (x, q) => { const e = oval(abs(x - 0.06), q, 0.32, 0.23, 0.18, 0.19); paint(e, MARK); paint(e + 0.12, GEAR); paint(min(stroke(x, q, [-0.5, 0.82, -0.36, 0.68, -0.32, 0.46], 0.014), dots(x, q, [-0.25, 0.62, 0.035, 0.06, 0.6, 0.033, 0.35, 0.62, 0.035]), stroke(x, q, [0.4, 0.82, 0.46, 0.6], 0.012)), MARK); }],
  coins: ['Lucky Money', (x, q) => {
    paint(dots(x, q, [-0.05, 0.7, 0.035, 0.2, 0.84, 0.045, 0.42, 0.62, 0.03, 0.62, 0.42, 0.035, 0.7, 0.2, 0.03, -0.2, 0.84, 0.025, -0.1, 0.5, 0.02, 0.58, 0.6, 0.02]), MARK);
    for (const [cx, cq] of [[-0.46, 0.36], [0.26, 0.3]]) { const p = x - cx, u = q - cq, d = hypot(p, u) - 0.24; paint(d, MARK); paint(abs(d + 0.05) - 0.012, TRIM); paint(abs(p) * 1.25 + abs(u) * 0.8 - 0.11, VISOR); }
  }],
  swoon: ['Loveblind', (x, q) => { let a = 9, b = 9; for (let i = 0; i < 4; i++) { const k = 1 - i * 0.24; a = min(a, abs(oval(x, q, -0.4 + 0.05 * i, 0.55, 0.3 * k, 0.4 * k, 0.45)) - 0.02); b = min(b, abs(oval(x, q, 0.22 - 0.1 * i, 0.5 - 0.02 * i, 0.5 * k, 0.4 * k, 0.5)) - 0.02); } paint(b, MARK); paint(a, x < 0 ? TRIM : MARK); }],
  earth: ['Gaia Dora', (x, q) => paint(min(poly(x, q, [-0.86, 0.46, -0.64, 0.78, -0.36, 0.93, -0.15, 0.95, -0.28, 0.72, -0.52, 0.52, -0.8, 0.4]), oval(x, q, -0.38, 0.35, 0.17, 0.06, 0.15), oval(x, q, 0.13, 0.8, 0.18, 0.13, -0.5), oval(x, q, 0.42, 0.78, 0.07, 0.05), poly(x, q, [0.26, 0.5, 0.42, 0.6, 0.6, 0.62, 0.82, 0.44, 0.95, 0, 0.5, 0.06, 0.1, 0.1, 0.32, 0.3])), MARK)],
  beanie: ['B-Boys', (x, q, n, v) => { paint(xs(x + 0.45, q - 0.37, 0.24, 0.042), MARK); const r = hypot(x - 0.4, q - 0.44); paint(min(abs(r - 0.25) - 0.035, r - 0.04), MARK); add(smax(egg(x, v - 0.14, n - 0.02, 0.93, 0.85, 0.86), abs(v + 0.05) - 0.05, 0.04), TRIM); }],
  brain: ['Gummind', (x, q) => {
    const ax = abs(x), e = disc(x, q - 0.42, 0.66, 0.46) + 0.025 * sin(atan2(q - 0.42, x) * 12); if (e > 0) return; paint(e, MARK);
    paint(min(ax - 0.02, strokes(ax, q, FOLDS, 0.022)), TRIM);
  }],
  pride: ["Pride Vibin'", (x, q) => {
    const k = floor((x + 0.02 * sin(q * 4) + 0.86) / 0.288); paint(-1, [VISOR, HORN, HAIR, GEM, TONGUE, TOOTH][max(0, min(5, k))]);
    paint(xs(abs(x) - 0.46, q - 0.37, 0.23, 0.055), x < 0 ? MARK : TRIM);
  }],
  chicago: ['Flag of Chicago', (x, q) => {
    const w = q + 0.08 * x * x; paint(min(abs(w - 0.86) - 0.09, abs(w - 0.27) - 0.13), TRIM); let d = 9; for (const cx of [-0.62, -0.21, 0.21, 0.62]) d = min(d, star(x - cx, w - 0.59, 0.145, 0.07, 6)); paint(d, MARK);
  }],
  lantern: ['Star Lantern', (x, q) => { const m = disc(x + 0.02, q - 0.38, 0.52, 0.44); paint(m - 0.07, TRIM); paint(m, MARK); let d = 9; for (const [cx, cq, r] of [[0.1, 0.94, 0.06], [-0.5, 0.76, 0.08], [-0.72, 0.28, 0.08], [0.68, 0.2, 0.08], [0.5, 0.74, 0.07], [-0.68, 0.52, 0.05], [0.7, 0.48, 0.05]]) d = min(d, star(x - cx, q - cq, r, r * 0.45, 5, 0.2)); paint(d, EYE); }],
  blocks: ['Brutalism', (x, q) => {
    const u = (x * (1 + 0.1 * q)) / 0.17 + 0.4, w = (q + 0.1 * x * x) / 0.17; paint(min(abs(u - round(u)), abs(w - round(w))) * 0.17 - 0.017, MARK);
    for (const [cx, a, b] of [[-0.42, 0.16, 0.22], [0.2, 0.17, 0.235]]) { const d = disc(x - cx, q - 0.43, a, b); paint(d, MARK); paint(d + 0.05, VISOR); }
  }],
  button: ['Powerplay', (x, q) => paint(min(bar(x, q, -0.36, 0.78, 0.26, 0.1, 0.045), bar(x, q, -0.48, 0.12, 0.3, 0.76, 0.045)), MARK)],
  galaxy: ['Interstellar', (x, q) => {
    const p = x - 0.05, u = q - 0.5, c = 0.94, s = 0.34, g = p * c + u * s, h = (u * c - p * s) / 0.42, r = hypot(g, h), t = sin(r * 15 - atan2(h, g) * 2); if (r > 0.85) return;
    paint(max(0.1 - t, r - 0.85), r > 0.6 ? HAIR : GEM); paint(max(0.35 - t, r - 0.42), TRIM); paint(r - 0.2, MARK);
  }],
};
/** One of the first two hundred has no glass at all: a black dog with red eyes, in gold cloth with a rope round its brow and an ankh on it. */
const osiris = dog((x, v, n, ax, h) => {
  if (h > 0.4) return;
  const r = hypot(x / 0.9, (v - 0.1) / 0.84);
  add(smax(abs(r - 0.94) - 0.09, h - 0.05, 0.03), sin(atan2(v - 0.1, x) * 30) > 0 ? TRIM : FUR);
  add(strap(x, v, h, 0.62, 0.72, 0.05, 0.1), TRIM);
  add(plate(min(abs(hypot(ax - 0.13, (v - 0.68) * 1.3) - 0.1) - 0.028, hypot(x, v - 0.64) - 0.07), h, -0.02, 0.09), TRIM);
  add(plate(min(abs(disc(x, v - 0.47, 0.06, 0.085)) - 0.022, rect(x, v - 0.24, 0.028, 0.15), rect(x, v - 0.35, 0.11, 0.028)), h, -0.02, 0.06), TRIM);
}, { eyes: { r: 0.17, open: 0.2, slant: 0.5, pupil: 0.07 }, wrinkles: false });

export const DOMES = Object.fromEntries(Object.entries(PICTURES).map(([name, [who, picture]]) => [name, costume(who, glass(picture))]));
DOMES.osiris = costume('Osiris', osiris);
