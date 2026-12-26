// Costumes of Artkey's Sirius, group t: see sirius.js for the dog under them.

import {
  costume, dog, plate, FUR, MUZZLE, NOSE, PAD, SUIT, PAW, COLLAR, EYE, IRIS, LID, VISOR, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, clamp, disc, rect, poly, line, box, smax, smin, smooth } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple } from '../models/models2.js';

const { abs, max, min, sin, cos, atan2, sqrt } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

// These are full of parts, so the commonest shapes are here once more without Math.hypot, which takes most of the time.
const hypot = (a, b, c = 0) => sqrt(a * a + b * b + c * c);
const ball = (x, y, z, r) => sqrt(x * x + y * y + z * z) - r;
const egg = (x, y, z, a, b, c) => {
  const p = x / a, q = y / b, s = z / c, k = sqrt(p * p + q * q + s * s); if (k < 1e-4) return -min(a, b, c);
  const e = p / a, f = q / b, g = s / c; return k * (k - 1) / sqrt(e * e + f * f + g * g);
};
const limb = (x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const p = x - ax, q = y - ay, s = z - az, e = bx - ax, f = by - ay, g = bz - az, t = clamp((p * e + q * f + s * g) / (e * e + f * f + g * g)), a = p - e * t, b = q - f * t, c = s - g * t;
  return sqrt(a * a + b * b + c * c) - r1 - (r2 - r1) * t;
};

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** A ring painted on the ear cups, seen from the side: R across its middle, t wide. */
const badge = (ax, v, n, R, t, part) => { if (ax > 0.98) tint(abs(hypot(v - 0.1, n - 0.04) - R) - t, PAD, part); };

/** The jowls, for whatever lies on them. */
const cheek = (x, v, n) => egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58);

/** The rim of the jowls below v0, from r0 outwards (1 is the edge), in another color. */
const beard = (x, v, r0, v0, part) => { if (v < v0) { const r = hypot(x / 0.85, (v + 0.37) / 0.6); if (r > r0 - 0.1) tint(r0 - r + 0.05 * sin(atan2(v + 0.2, x) * 22), FUR, part); } };

/** How far out the bare head comes at a place of the picture. */
const skin = (x, v) => max(0.02 + 0.68 * sqrt(max(0, 1 - (x / 0.84) ** 2 - ((v - 0.14) / 0.76) ** 2)), v < 0.15 ? 0.13 + 0.58 * sqrt(max(0, 1 - (x / 0.85) ** 2 - ((v + 0.37) / 0.6) ** 2)) : 0);

/**
 * A smooth tube through [x, v, n, radius, ...] that knows how far along it is; `laid` takes the height over the head for n.
 * Its pieces are worked out beforehand, and every four of them have a ball round them, so that `trail` can pass them over.
 */
const way = (t, k = 3) => {
  const o = supple(t, k), many = o.length / 4 - 1, seg = new Float64Array(many * 12), balls = [];
  for (let i = 0, s = 0; i < many; i++) {
    const [a, b, c, w, e, f, g, u] = o.slice(i * 4, i * 4 + 8), p = e - a, q = f - b, r = g - c, l = hypot(p, q, r);
    seg.set([a, b, c, p, q, r, 1 / (l * l), w, u - w, s, l, 1 / (hypot(p, q) + 1e-6)], i * 12); s += l;
  }
  for (let i = 0; i < many; i += 4) {
    const part = o.slice(i * 4, min(i + 5, many + 1) * 4), mid = [0, 1, 2].map((m) => { const c = part.filter((_, j) => j % 4 === m); return (min(...c) + max(...c)) / 2; });
    let r = 0; for (let j = 0; j < part.length; j += 4) r = max(r, hypot(part[j] - mid[0], part[j + 1] - mid[1], part[j + 2] - mid[2]) + part[j + 3]);
    balls.push(...mid, r);
  }
  return { mid: o.mid, r: o.r, seg, balls: new Float64Array(balls), many, points: o };
};
const laid = (t, k) => way(t.map((q, i) => (i % 4 === 2 ? skin(t[i - 2], t[i - 1]) + q : q)), k);

/** The distance to a ball; with it things are left alone from afar, which saves most of the time. */
const off = (x, v, n, { mid: [a, b, c], r }) => sqrt((x - a) * (x - a) + (v - b) * (v - b) + (n - c) * (n - c)) - r;
/** Tubes that lie together, with a ball round all of them. */
const bunch = (list) => { const mid = [0, 1, 2].map((k) => list.reduce((s, t) => s + t.mid[k], 0) / list.length); return Object.assign(list, { mid, r: max(...list.map((t) => hypot(...t.mid.map((q, k) => q - mid[k])) + t.r)) }); };

/** The distance to such a tube. Then along is the way from its start, side the place across it (-1 to 1). */
let along = 0, side = 0;
const trail = (x, v, n, t) => {
  const o = off(x, v, n, t), D = dist() + 0.08; if (o > 0.12 || o > D) return o;
  const { seg, balls, many } = t; let d = D < 9 ? D : 9, best = -1, at = 0;
  for (let i = 0, m = 0; i < many; m += 4) {
    const a = x - balls[m], b = v - balls[m + 1], c = n - balls[m + 2], far = d + balls[m + 3], end = i + 4 < many ? i + 4 : many;
    if (far < 0 || a * a + b * b + c * c > far * far) { i = end; continue; }
    for (; i < end; i++) {
      const j = i * 12, e = x - seg[j], f = v - seg[j + 1], g = n - seg[j + 2], p = seg[j + 3], q = seg[j + 4], r = seg[j + 5];
      let s = (e * p + f * q + g * r) * seg[j + 6]; s = s < 0 ? 0 : s > 1 ? 1 : s;
      const k = e - p * s, l = f - q * s, h = g - r * s, w = sqrt(k * k + l * l + h * h) - seg[j + 7] - seg[j + 8] * s;
      if (w < d) { d = w; best = j; at = s; }
    }
  }
  if (best >= 0) { along = seg[best + 9] + at * seg[best + 10]; side = ((x - seg[best]) * seg[best + 4] - (v - seg[best + 1]) * seg[best + 3]) * seg[best + 11] / (seg[best + 7] + seg[best + 8] * at); }
  return d;
};

/** Whether a bunch is near; from afar its ball stands for it. */
const near = (x, v, n, list, part = GEAR) => { const o = off(x, v, n, list), far = o > 0.12 || o > dist() + 0.08; if (far) add(o, part); return !far; };

/** Locks with grooves along them, rolls with grooves across (rope: slanting). */
const locks = (x, v, n, list, part, g = 0.014, many = 8) => {
  if (!near(x, v, n, list, part)) return;
  for (const t of list) { const d = trail(x, v, n, t); if (d < dist() + 0.05) add(d > 0.1 ? d : d + g * sin(side * many), part); }
};
const rope = (x, v, n, t, part, many = 34, g = 0.018) => { const d = trail(x, v, n, t); if (d < dist() + 0.05) add(d > 0.1 ? d * 0.85 : (d + g * sin(along * many + side * 1.6)) * 0.85, part); };

/** An open mouth with two rows of teeth in whatever is there: half as wide as a, half as high as b, corners bent up. */
const teeth = (x, v, a, b, bend, many, hole, part = TOOTH) => {
  const D = dist(); if (D > 0.15 || abs(x) > a + 0.1) return;
  const q = v - bend * x * x, e = disc(x, q, a, b), w = 2 * a / (many + 0.6);
  carve(max(e, -D - 0.1), 0.03, hole);
  add(smax(smax(rect(every(x, many, w), abs(q) - b * 0.47, w * 0.43, b * 0.42, 0.02), e + 0.02, 0.02), D + 0.01, 0.03), part);
};

/** A place for a thing of its own: its middle, where it looks, what is up for it, its size. `enter` works out px, pv, pn in it. */
const unit = (a) => { const l = hypot(...a); return a.map((q) => q / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const spot = (c, to, up, k) => { const f = unit(to), r = unit(cross(up, f)); return { c, f, r, u: cross(f, r), k }; };
let px = 0, pv = 0, pn = 0;
const enter = (x, v, n, { c, f, r, u, k }) => { const a = x - c[0], b = v - c[1], e = n - c[2]; px = (a * r[0] + b * r[1] + e * r[2]) / k; pv = (a * u[0] + b * u[1] + e * u[2]) / k; pn = (a * f[0] + b * f[1] + e * f[2]) / k; return sqrt(a * a + b * b + e * e); };

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Monopticon: a riveted steel helmet pulled down to the nose, with one huge white eyeball in the middle of it, small steel
// ears, and a red ball on a cone on top.
const MONO_RIVET = [0.2, 0.05, 0.42, 0.0, 0.62, -0.07, 0.78, -0.02, 0.5, 0.27, 0.7, 0.25, 0.42, 0.58, 0.24, 0.8];
const monopticon = (x, v, n, ax, h) => {
  if (ax > 1) carve(max(abs(n - 0.04) - 0.035, abs(v - 0.1) - 0.17, 1.02 - ax), 0.02, MARK);
  if (v > 0.7) { add(limb(x, v, n, 0, 0.82, 0.34, 0, 1.02, 0.38, 0.17, 0.05), TRIM); add(ball(x, v - 1.1, n - 0.4, 0.145), GEM); }
  if (v < -0.5) return;
  const s = smin(h, cheek(x, v, n), 0.1), edge = -0.06 - 0.17 * smooth(0.15, 0.75, ax);
  add(smax(s - 0.1 + 0.06 * smooth(0.6, 0.9, v), (edge - v) * 0.85, 0.05), GEAR);
  melt(max(hypot((v - edge) * 0.85, s - 0.09) - 0.045, -0.2 - n), 0.03, GEAR);
  if (s < 0.2) {
    carve(max(abs(v - 0.4 - 0.12 * ax) - 0.014, 0.06 - s, ax - 0.9), 0.03);
    for (let i = 0; i < 16; i += 2) add(hypot(ax - MONO_RIVET[i], v - MONO_RIVET[i + 1], s - 0.1) - 0.04, TRIM);
  }
  if (v > 0.4 && ax > 0.3) { const e = poly(ax, v, [0.42, 0.6, 0.62, 0.98, 0.7, 1.0, 0.84, 0.5]); add(smax(e, abs(n - 0.24) - 0.12, 0.08), GEAR); carve(max(e + 0.08, 0.28 - n), 0.04, MARK); }
  const r = hypot(x, v - 0.42);
  add(hypot(r - 0.34, n - 0.6) - 0.05, MARK);
  add(ball(x, v - 0.42, n - 0.54, 0.35), EYE);
  if (n > 0.5) { tint(hypot(x + 0.08, v - 0.5) - 0.145, EYE, IRIS); tint(hypot(x + 0.14, v - 0.57) - 0.035, IRIS, TOOTH); }
};

// Ruinous Messenger: a bear's mask of wrinkled wood, a round crown with grooves that run together at the bridge of the nose.
// Black wings with a row of golden eyes lie on both sides, black feathers grow out of the empty sockets. Gritted teeth.
const RUIN_WING = bunch([[0.5, 0.92, 0.58, 1.02, 0.66, 1.22], [0.54, 0.86, 0.76, 1.02, 0.9, 1.18], [0.58, 0.74, 0.86, 0.9, 1.08, 1.03], [0.64, 0.62, 0.94, 0.74, 1.18, 0.82], [0.7, 0.48, 0.98, 0.56, 1.21, 0.6], [0.76, 0.34, 1.0, 0.38, 1.18, 0.38], [0.8, 0.2, 0.98, 0.2, 1.12, 0.16]]
  .map(([a, b, c, d, e, f]) => way([a, b, 0.36, 0.1, c, d, 0.32, 0.12, e, f, 0.2, 0.025], 2)));
const RUIN_EDGE = way([0.46, 1.04, 0.26, 0.08, 0.56, 0.84, 0.4, 0.11, 0.64, 0.62, 0.44, 0.11, 0.72, 0.4, 0.42, 0.11, 0.8, 0.14, 0.38, 0.08]);
const RUIN_EYE = [0.46, 1.0, 0.36, 0.54, 0.84, 0.5, 0.61, 0.68, 0.54, 0.67, 0.51, 0.54, 0.73, 0.34, 0.52, 0.79, 0.18, 0.46];
const RUIN_DOWN = bunch([[0.34, -0.1, 0.0, 0.06, 0.42, -0.22, 0.04, 0.085, 0.42, -0.44, 0.05, 0.02], [0.44, -0.08, 0.0, 0.07, 0.56, -0.22, 0.06, 0.1, 0.58, -0.52, 0.06, 0.02], [0.56, -0.04, 0.0, 0.07, 0.7, -0.18, 0.08, 0.1, 0.76, -0.46, 0.08, 0.02], [0.62, 0.02, 0.0, 0.06, 0.82, -0.08, 0.16, 0.09, 0.92, -0.3, 0.2, 0.02]].map((t) => laid(t)));
const ruinousmessenger = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.1, 0.06, MARK);
  if (v > -0.3) {
    // The mask, with its back cut off flat so that a thin rim stands over the head.
    const a = atan2(x, v - 0.16), r = hypot(x, v - 0.16), m = egg(x, v - 0.3, n, 0.76, 0.82, 0.78);
    const g = sin(a * 15 + 1.8 * sin(r * 9 + x * 4)) * smooth(0.06, 0.3, r) + 0.8 * sin(v * 42 + 5 * ax + 2 * sin(x * 9)) * smooth(0.42, 0.24, v) * smooth(0.1, 0.25, ax);
    const edge = -0.1 + 0.02 * sin(ax * 20), hole = disc(ax - 0.4 + 0.1 * (v - 0.02), v - 0.03 - 0.25 * (ax - 0.4), 0.19, 0.14);
    if (m < 0.25) { add(smax(smax(m + 0.022 * g, max(edge - v, 0.02 - n), 0.04), -hole, 0.05) * 0.8, GEAR); } else add(m - 0.05, GEAR);
    if (n > 0.2 && v < 0.5) { melt(limb(x, v, n, 0, 0.34, 0.74, 0, -0.08, 0.84, 0.09, 0.11), 0.08, GEAR); melt(limb(ax, v, n, 0.14, 0.18, 0.76, 0.6, 0.3, 0.58, 0.08, 0.06), 0.08, GEAR); }
    if (hole < 0.02 && n > 0.2) { add(max(hole, h - 0.03), MARK); }
  }
  if (v < 0 && cheek(x, v, n) < 0.05) { const w = sin(hypot(ax * 0.8, v + 0.25) * 34 + 2.5 * sin(atan2(v + 0.25, ax) * 5)); tint(0.55 - w, FUR, GEM); if (n > 0.6) tint(0.5 - sin(ax * 26 - v * 30), MUZZLE, GEM); }
  if (n > 0) locks(ax, v, n, RUIN_DOWN, HAIR, 0.016, 7);
  if (x > 0.3 && v < 0.05) tint(sin(x * 40 + v * 16) - 0.1, HAIR, EXTRA);
  if (ax > 0.2 && v > -0.1) {
    locks(ax, v, n, RUIN_WING, HAIR, 0.016, 7);
    const d = trail(ax, v, n, RUIN_EDGE); add(d > 0.1 ? d : d + 0.014 * sin(along * 60 + side * 3), HAIR);
    for (let i = 0; i < 18; i += 3) { const p = ax - RUIN_EYE[i], q = v - RUIN_EYE[i + 1], o = n - RUIN_EYE[i + 2]; add(ball(p, q, o, 0.068), TRIM); if (o > 0) tint(hypot(p, q) - 0.026, TRIM, MARK); }
  }
  if (n > 0.3 && v < -0.3) teeth(x + 0.02, v + 0.56, 0.3, 0.125, 0.5, 6, MARK);
};

// Spirit Talon: a red tengu mask with a long nose, pulled over the left half of the face. A white mane blows to the right,
// a small black box of a hat sits over the left brow, and the dog's dark face looks out below.
const TALON_EDGE = [-1.1, 0.5, -0.6, 0.74, -0.1, 0.72, 0.36, 0.56, 0.48, 0.24, 0.42, -0.02, 0.2, -0.04, -0.06, -0.1, -0.32, -0.26, -0.56, -0.44, -0.84, -0.5, -1.1, -0.1];
const TALON_ROLL = bunch([[-0.24, 0.38, 0.12, 0.08, -0.04, 0.5, 0.13, 0.1, 0.2, 0.46, 0.12, 0.09, 0.38, 0.3, 0.12, 0.05], [-0.48, 0.32, 0.12, 0.08, -0.66, 0.42, 0.13, 0.1, -0.86, 0.3, 0.16, 0.06], [-0.28, 0.12, 0.13, 0.09, -0.06, 0.1, 0.15, 0.09, 0.16, 0.14, 0.13, 0.08, 0.42, 0.04, 0.12, 0.04],
  [-0.92, -0.36, 0.2, 0.05, -0.62, -0.24, 0.12, 0.08, -0.36, -0.12, 0.12, 0.08, -0.12, -0.02, 0.12, 0.07, 0.16, -0.0, 0.12, 0.05], [-0.9, -0.48, 0.18, 0.04, -0.64, -0.42, 0.1, 0.06, -0.46, -0.34, 0.08, 0.04], [-0.12, 0.58, 0.08, 0.1, -0.12, 0.7, 0.06, 0.1], [0.16, 0.58, 0.07, 0.09, 0.14, 0.68, 0.05, 0.09]].map((t) => laid(t, 2)));
const TALON_NOSE = way([-0.36, 0.26, 0.74, 0.12, -0.52, 0.18, 0.96, 0.14, -0.72, 0.1, 1.12, 0.18, -0.78, 0.08, 1.16, 0.17]);
const TALON_HAIR = bunch([[0.06, 0.94, 0.1, 0.13, -0.16, 0.9, 0.14, 0.15, -0.38, 0.62, 0.16, 0.02], [0.1, 0.96, 0.12, 0.13, -0.02, 0.8, 0.2, 0.13, 0.04, 0.54, 0.18, 0.02], [0.16, 0.98, 0.14, 0.14, 0.34, 0.86, 0.22, 0.15, 0.34, 0.54, 0.2, 0.02],
  [0.1, 1.04, 0.2, 0.12, 0.44, 1.06, 0.3, 0.15, 0.76, 0.94, 0.3, 0.1, 0.9, 1.0, 0.3, 0.02], [0.34, 0.9, 0.16, 0.13, 0.66, 0.84, 0.32, 0.16, 0.96, 0.66, 0.4, 0.09, 1.08, 0.74, 0.38, 0.02], [0.4, 0.76, 0.14, 0.13, 0.66, 0.62, 0.3, 0.15, 0.94, 0.4, 0.4, 0.08, 1.1, 0.46, 0.4, 0.02],
  [-0.36, 0.86, 0.1, 0.12, -0.7, 0.8, 0.2, 0.13, -0.94, 0.48, 0.24, 0.03], [-0.6, 0.72, 0.16, 0.1, -0.92, 0.54, 0.24, 0.12, -1.06, 0.14, 0.24, 0.02]].map((t) => laid(t)));
const TALON_GREY = bunch([[0.46, 0.6, 0.12, 0.12, 0.54, 0.36, 0.2, 0.15, 0.62, 0.1, 0.2, 0.1, 0.76, 0.06, 0.3, 0.02], [0.6, 0.4, 0.16, 0.12, 0.86, 0.26, 0.4, 0.13, 1.04, 0.1, 0.42, 0.07, 1.17, 0.18, 0.4, 0.02], [0.5, 0.2, 0.1, 0.1, 0.54, -0.04, 0.16, 0.13, 0.4, -0.26, 0.12, 0.08, 0.5, -0.36, 0.14, 0.02],
  [0.6, 0.1, 0.1, 0.12, 0.78, -0.04, 0.24, 0.14, 1.02, -0.12, 0.38, 0.07, 1.14, -0.02, 0.36, 0.02], [0.58, -0.08, 0.06, 0.1, 0.72, -0.24, 0.16, 0.12, 0.92, -0.34, 0.3, 0.07, 1.06, -0.28, 0.3, 0.02], [0.56, -0.2, 0.06, 0.08, 0.62, -0.38, 0.1, 0.1, 0.78, -0.5, 0.16, 0.02]].map((t) => laid(t)));
const TALON_BEARD = bunch([[-0.86, -0.36, 0.1, 0.07, -0.98, -0.5, 0.18, 0.08, -0.94, -0.7, 0.18, 0.02], [-0.72, -0.42, 0.08, 0.07, -0.8, -0.6, 0.14, 0.09, -0.74, -0.84, 0.16, 0.02], [-0.56, -0.42, 0.04, 0.07, -0.62, -0.62, 0.1, 0.09, -0.52, -0.84, 0.12, 0.02], [-0.42, -0.36, 0.04, 0.06, -0.46, -0.54, 0.06, 0.07, -0.36, -0.7, 0.06, 0.02]].map((t) => laid(t)));
const TALON_TOOTH = [0, 1, 2, 3, 4, 5].map((i) => { const a = -0.8 + 0.14 * i, b = -0.42 + 0.09 * i - 0.012 * i * (i - 3); return [a, b, skin(a, b) + 0.15]; });
const TALON_LEAF = [[-0.34, -0.86], [-0.24, -1.04], [0.02, -1.14], [0.28, -1.04], [0.38, -0.86]], TALON_EYES = [[0.06, 0.28], [-0.7, 0.2]];
const TALON_HAT = spot([-0.54, 0.93, 0.3], [-0.25, 0.1, 1], [-0.3, 1, 0.3], 1);
const spirittalon = (x, v, n, ax, h) => {
  if (v > 0.35 && x > 0 && n > -0.05) paint(poly(ax, v, [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3]) + 0.09, GEM);
  // A maple leaf under the chin, and the dog's own eye.
  if (v < -0.6 && n > 0.2 && n < 0.8 && ax < 0.6) for (const [a, b] of TALON_LEAF) add(limb(x, v, n * 1.6, 0.02, -0.84, 0.86, a, b, 0.72, 0.1, 0.012) * 0.8, EXTRA);
  if (x > 0.1 && n > 0.4 && abs(v + 0.02) < 0.3) { add(egg(x - 0.34, v + 0.06, n - 0.6, 0.11, 0.05, 0.06), EYE); tint(abs(x - 0.33) - 0.025, EYE, IRIS); }
  if (v > -0.5) {
    const s = smin(h, cheek(x, v, n), 0.1);
    if (v > 0.1) add(smax(h - 0.07, 0.5 - 0.7 * smooth(0.2, 0.7, x) - v, 0.06), EXTRA);
    if (s < 0.3) add(smax(s - 0.1, poly(x, v, TALON_EDGE), 0.08) * 0.85, GEAR); else add((s - 0.1) * 0.85, GEAR);
    if (n > -0.1 && s < 0.9 && x < 0.7) {
      if (s < 0.3) for (const c of TALON_EYES) { const e = disc(x - c[0], v - c[1], 0.17, 0.085); if (e < 0.1) { carve(max(e, 0.03 - s), 0.04, MARK); add(hypot(x - c[0], v - c[1], s - 0.02) - 0.075, EYE); tint(hypot(x - c[0], v - c[1]) - 0.028, EYE, IRIS); } }
      if (near(x, v, n, TALON_ROLL)) for (const t of TALON_ROLL) melt(trail(x, v, n, t), 0.04, GEAR);
      melt(trail(x, v, n, TALON_NOSE), 0.07, GEAR);
    }
  }
  if (x < 0.3 && v < 0.05 && n > 0.1 && v > -0.7 && n < 1.1) {
    for (const [a, b, c] of TALON_TOOTH) add(egg(x - a, v - b, n - c, 0.062, 0.075, 0.06), TOOTH);
    add(limb(x, v, n, 0.14, -0.1, 0.84, -0.1, -0.13, 0.86, 0.07, 0.02), TOOTH);
  }
  locks(x, v, n, TALON_BEARD, HAIR, 0.012, 6);
  if (x > 0.2) locks(x, v, n, TALON_GREY, EXTRA, 0.014, 7);
  if (v > 0) locks(x, v, n, TALON_HAIR, HAIR, 0.014, 7);
  // The hat: dark panes between pale bars under a flat lid.
  if (x < 0 && v > 0.5 && enter(x, v, n, TALON_HAT) < 0.42) {
    add(box(px, pv, pn, 0.2, 0.13, 0.2, 0.02), TRIM); add(box(px, pv - 0.14, pn, 0.235, 0.03, 0.235, 0.02), HORN); add(box(px, pv + 0.13, pn, 0.23, 0.03, 0.23, 0.02), HORN);
    add(max(hypot(every(px, 3, 0.2), abs(pn) - 0.2) - 0.03, abs(pv) - 0.14), HORN); add(max(hypot(abs(px) - 0.2, every(pn, 3, 0.2)) - 0.03, abs(pv) - 0.14), HORN);
  }
};

// Tanuki: a thatched dome for a hat with a golden fan and a leaf on it. A thick green rope hangs askew across the forehead,
// with drapes and tassels. Violet eyes, a golden muzzle like a beak, an orange beard and a big purple bow of rope.
const TANU_ROPE = way([-1.09, 0.18, 0.4, 0.06, -0.86, 0.3, 0.56, 0.105, -0.4, 0.5, 0.74, 0.12, 0.1, 0.7, 0.72, 0.12, 0.6, 0.88, 0.52, 0.115, 0.92, 1.0, 0.36, 0.1, 1.02, 1.03, 0.26, 0.06]);
const TANU_DRAPE = bunch([[-0.62, 0.38, 0.7, -0.02, 0.62, 0.78, 0.27], [0.02, 0.62, 0.74, 0.5, 0.82, 0.62, 0.24], [0.5, 0.8, 0.6, 0.86, 0.96, 0.44, 0.16]].flatMap(([a, b, c, d, e, f, sag]) => [1, 0.55, 0.15].map((k) => way([a, b, c, 0.05, a + 0.22 * (d - a), b - sag * k * 0.8, (c + f) / 2 + 0.05, 0.07, a + 0.62 * (d - a), b + 0.3 * (e - b) - sag * k, (c + f) / 2 + 0.03, 0.07, d, e, f, 0.04]))));
const TANU_BOW = bunch([[0, -0.88, 0.6, 0.07, -0.26, -0.8, 0.64, 0.1, -0.5, -0.92, 0.6, 0.1, -0.34, -1.06, 0.6, 0.09, 0, -0.92, 0.62, 0.06], [0, -0.88, 0.6, 0.07, 0.26, -0.8, 0.64, 0.1, 0.5, -0.92, 0.6, 0.1, 0.34, -1.06, 0.6, 0.09, 0, -0.92, 0.62, 0.06], [-0.03, -0.94, 0.66, 0.08, -0.1, -1.06, 0.7, 0.09, -0.13, -1.16, 0.68, 0.08], [0.05, -0.94, 0.66, 0.08, 0.12, -1.06, 0.7, 0.09, 0.14, -1.16, 0.68, 0.08]].map((t) => way(t)));
const TANU_CORD = bunch([[0.5, -0.36, 0.46, 0.05, 0.84, -0.44, 0.4, 0.055, 1.02, -0.68, 0.24, 0.055, 0.92, -0.9, 0.3, 0.05], [0.44, -0.64, 0.56, 0.045, 0.72, -0.6, 0.48, 0.05, 1.0, -0.56, 0.24, 0.05]].map((t) => way(t)));
const tassel = (x, v, n, a, b, c, l) => { if (abs(x - a) < 0.4) { add(limb(x, v, n, a, b, c, a + 0.02, b - l, c + 0.02, 0.07, 0.115) + 0.014 * sin((x - a) * 70), HAIR); add(limb(x, v, n, a - 0.05, b - 0.1, c + 0.05, a + 0.06, b - 0.1, c + 0.05, 0.045), TRIM); } };
const tanuki = (x, v, n, ax, h) => {
  beard(x, v, 0.7, -0.2, EXTRA);
  if (ax > 0.98) { const a = atan2(v - 0.1, n - 0.04), r = hypot(v - 0.1, n - 0.04); tint(abs(r - 0.19) - 0.022, PAD, NOSE); tint(max(sin(a * 3 + r * 22), r - 0.15), PAD, NOSE); }
  if (v > 0.2) {
    // The hat, straw that runs down from its top.
    const a = atan2(x, n - 0.1), l = 0.42 + 0.28 * x;
    add(smax(egg(x, v - 0.36, n - 0.08, 0.84, 0.72, 0.66) + 0.014 * sin(a * 26), l - v, 0.06) * 0.85, GEAR);
    if (v > 0.7) {
      const p = x + 0.12, q = v - 0.9, t = atan2(p, q), r = hypot(p, q);
      add(smax(smax(r - 0.3, (abs(t) - 0.85) * r - 0.02, 0.02), abs(n - 0.46 - 0.04 * sin(t * 12)) - 0.05, 0.03) * 0.7, HORN);
    }
    // The leaf.
    const p = (x + 0.62) * 0.8 + (v - 0.76) * 0.6, q = (v - 0.76) * 0.8 - (x + 0.62) * 0.6;
    if (hypot(p, q) < 0.5) { add(smax(disc(p, q, 0.27, 0.16) + 0.02 * sin(p * 40), abs(n - 0.5 - 0.35 * (x + 0.62) - 0.5 * abs(q)) - 0.035, 0.03) * 0.75, TONGUE); }
  }
  if (v > 0) { rope(x, v, n, TANU_ROPE, TRIM, 26, 0.03); locks(x, v, n, TANU_DRAPE, HAIR, 0.016, 7); tassel(x, v, n, -0.7, 0.32, 0.68, 0.42); tassel(x, v, n, 0.84, 0.9, 0.46, 0.46); }
  if (n > 0.2 && v < 0.6 && v > -0.6) {
    // Brows in tufts, a yellow spot on each, then the beak: two humps over a hooked edge.
    melt(limb(ax, v, h, 0.1, 0.16, 0.08, 0.56, 0.36, 0.04, 0.09, 0.07) + 0.02 * sin(ax * 34 + v * 20), 0.04, LID);
    add(egg(ax - 0.24, v - 0.27, h - 0.14, 0.12, 0.08, 0.08) + 0.012 * sin(ax * 60), EXTRA);
    melt(egg(ax - 0.12, v + 0.16, n - 0.72, 0.17, 0.17, 0.17), 0.05, MUZZLE); melt(limb(ax, v, n, 0.14, -0.2, 0.78, 0.26, -0.38, 0.72, 0.11, 0.05), 0.05, MUZZLE);
    carve(max(ax - 0.012, v + 0.02, -0.34 - v, -dist() - 0.05), 0.04);
    carve(max(min(line(ax, v, 0, -0.3, 0.16, -0.36, 0.022), line(ax, v, 0.16, -0.36, 0.24, -0.46, 0.02)), -dist() - 0.07), 0.04);
    tint(disc(ax - 0.08, v + 0.13, 0.02, 0.035), MUZZLE, LID);
    const r = hypot(x - 0.36 * Math.sign(x), v - 0.02); tint(r - 0.045, IRIS, NOSE);
    if (x > 0.2) { const p = (x - 0.46) * 0.6 + (v + 0.3) * 0.8, q = (v + 0.3) * 0.6 - (x - 0.46) * 0.8; add(smax(disc(p, q, 0.2, 0.12), abs(n - 0.78 + 0.5 * (x - 0.46) + 0.4 * abs(q)) - 0.035, 0.03) * 0.75, TONGUE); }
  }
  if (v < -0.2 && n > -0.1) {
    if (near(ax, v, n, TANU_CORD)) for (const t of TANU_CORD) rope(ax, v, n, t, GEM, 60, 0.012);
    add(ball(ax - 0.64, v + 0.74, n - 0.52, 0.14), HORN); carve(max(abs(v + 0.78) - 0.014, 0.6 - n, abs(ax - 0.64) - 0.1), 0.02, NOSE);
    if (v < -0.6) { if (near(x, v, n, TANU_BOW)) for (const t of TANU_BOW) rope(x, v, n, t, MARK, 62, 0.012); add(egg(x, v + 0.9, n - 0.7, 0.1, 0.09, 0.09), MARK); }
  }
};

// Twin Mouths: a heap of glossy black hair with a huge red tongue that winds across the forehead. Pale hands reach out of
// it at the top and hold sweets, two buns of hair lie on the eyes. The dog's own mouth is small and red.
const TWIN_TONGUE = way([0.5, 0.42, 0.72, 0.1, 0.28, 0.48, 0.84, 0.14, -0.02, 0.54, 0.88, 0.15, -0.32, 0.46, 0.84, 0.15, -0.56, 0.52, 0.76, 0.13, -0.66, 0.7, 0.7, 0.11, -0.86, 0.78, 0.66, 0.05]);
const TWIN_HAIR = bunch([[0.1, 0.84, 0.16, 0.18, -0.24, 0.72, 0.18, 0.2, -0.6, 0.6, 0.16, 0.18, -0.92, 0.34, 0.3, 0.12], [0.1, 0.94, 0.14, 0.18, 0.44, 0.7, 0.2, 0.22, 0.78, 0.44, 0.28, 0.2, 0.98, 0.12, 0.36, 0.1], [0.3, 0.96, 0.1, 0.16, 0.7, 0.9, 0.3, 0.2, 1.0, 0.64, 0.3, 0.17, 1.06, 0.34, 0.26, 0.08],
  [-0.46, 0.92, 0.1, 0.14, -0.82, 1.0, 0.36, 0.17, -1.06, 0.76, 0.32, 0.15, -0.98, 0.46, 0.3, 0.09], [-0.74, 0.32, 0.1, 0.14, -1.02, 0.1, 0.4, 0.15, -0.94, -0.24, 0.32, 0.14, -0.72, -0.5, 0.14, 0.07], [0.7, 0.28, 0.12, 0.16, 0.86, 0.04, 0.32, 0.17, 0.72, -0.24, 0.14, 0.15, 0.86, -0.5, 0.24, 0.14, 0.7, -0.78, 0.16, 0.12, 0.44, -0.9, 0.1, 0.04],
  [-0.62, 0.0, 0.08, 0.12, -0.72, -0.24, 0.12, 0.14, -0.56, -0.5, 0.08, 0.13, -0.72, -0.78, 0.26, 0.1, -0.5, -0.92, 0.16, 0.04], [0.1, 0.5, 0.1, 0.12, 0.34, 0.36, 0.14, 0.14, 0.62, 0.24, 0.16, 0.12, 0.84, 0.3, 0.3, 0.06], [-0.1, 0.26, 0.1, 0.1, 0.0, 0.42, 0.12, 0.12, 0.06, 0.62, 0.12, 0.1]].map((t) => laid(t)));
const TWIN_HAND = [[-0.66, 0.84, -0.98, 0.94, 0.06], [-0.66, 0.86, -0.9, 1.1, 0.06], [-0.62, 0.88, -0.72, 1.16, 0.06], [-0.56, 0.86, -0.52, 1.06, 0.055]];
const twinmouths = (x, v, n, ax, h) => {
  if (v > -0.6) {
    const s = smin(h, cheek(x, v, n), 0.1);
    add(smax(s - 0.1 - 0.02 * sin(x * 20 + 7 * v), max(0.24 - 0.32 * smooth(0.12, 0.3, ax) - 0.4 * smooth(0.5, 0.75, ax) - v, -0.5 - v), 0.06) * 0.8, HAIR);
    locks(x, v, n, TWIN_HAIR, HAIR, 0.018, 9);
    // The buns over the eyes, drawn together at the outer corner.
    for (const k of [-1, 1]) { const p = x * k - 0.4, q = v - 0.12, o = n - 0.7; if (hypot(p, q, o) < 0.45) add((egg(p, q, o, 0.28, 0.23, 0.2) + 0.024 * sin(atan2(q + 0.2, p - 0.28) * 13)) * 0.8, HAIR); }
  }
  if (n < 0) return;
  if (v > 0.2) {
    add(trail(x, v, n, TWIN_TONGUE), TONGUE);
    // Hands.
    if (x < -0.2) { add(egg(x + 0.62, v - 0.84, n - 0.62, 0.13, 0.12, 0.09), EXTRA); for (const [a, b, c, d, r] of TWIN_HAND) melt(limb(x, v, n, a, b, 0.64, c, d, 0.56, r, 0.045), 0.03, EXTRA); }
    if (x > 0.2) { add(egg(x - 0.6, v - 0.68, n - 0.72, 0.13, 0.15, 0.1), EXTRA); for (const [a, b] of [[0.46, 0.82], [0.58, 0.88], [0.72, 0.84]]) melt(limb(x, v, n, 0.6, 0.72, 0.74, a, b, 0.7, 0.05, 0.04), 0.03, EXTRA); add(trail(x, v, n, TWIN_ROLL) + 0.016 * sin(side * 8), HAIR); }
    // What they hold: cream petals, golden rolls, a red bow and three brown sticks.
    if (v > 0.6) {
      for (const [a, b, c, d, r] of [[-0.44, 0.74, -0.34, 0.98, 0.065], [-0.3, 0.96, -0.12, 1.1, 0.065]]) add(limb(x, v, n, a, b, 0.76, c, d, 0.72, r) + 0.008 * sin((x + v) * 70), TRIM);
      for (const [a, b] of [[-0.48, 0.98], [-0.34, 1.1], [-0.16, 0.92], [-0.22, 0.8]]) add(egg(x - a, v - b, n - 0.62, 0.11, 0.095, 0.08), GEM);
      const t = atan2(v - 0.94, x - 0.02), r = hypot(x - 0.02, v - 0.94); add(smax(r - 0.24, abs(n - 0.56 - 0.04 * sin(t * 9)) - 0.06, 0.05) * 0.7 + max(0, abs(t - 1.5) - 1) * r * 0.5, GEAR);
      for (const [a, b, c, d] of [[0.26, 0.9, 0.24, 1.16], [0.46, 0.94, 0.5, 1.15], [0.66, 0.92, 0.72, 1.08]]) add(limb(x, v, n, a, b, 0.34, c, d, 0.34, 0.06, 0.08) + 0.012 * sin(x * 50) * sin(v * 50), HORN);
    }
  }
  if (v < -0.4) add(trail(x, v, n, TWIN_LIP), MARK);
  if (v < -0.3 && n > 0.4) { tint(line(x, v, -0.13, -0.47, 0.13, -0.47, 0.06), MUZZLE, MARK); tint(line(x, v, -0.13, -0.47, 0.13, -0.47, 0.06), FUR, MARK); }
};
const TWIN_LIP = laid([-0.64, -0.56, 0.02, 0.03, -0.34, -0.74, 0.03, 0.07, 0, -0.8, 0.03, 0.08, 0.34, -0.74, 0.03, 0.07, 0.64, -0.56, 0.02, 0.03]), TWIN_ROLL = way([0.38, 0.8, 0.66, 0.08, 0.52, 0.96, 0.7, 0.12, 0.76, 0.94, 0.66, 0.13, 0.88, 0.72, 0.58, 0.11, 0.84, 0.5, 0.56, 0.06]);

// Lycan: a werewolf. Tall ragged ears, shaggy dark fur round the face, pale brows pressed down on one yellow and one blind
// eye. Two claws hold a patch of leather between the brows, and a leather strap runs under the muzzle.
const LYCAN_EAR = [0.2, 0.44, 0.3, 0.72, 0.5, 1.06, 0.66, 1.25, 0.74, 1.23, 0.9, 0.86, 0.96, 0.4];
const LYCAN_FUR = bunch([[0.7, 0.5, 0.02, 0.08, 0.9, 0.42, 0.3, 0.1, 1.1, 0.46, 0.3, 0.02], [0.66, 0.34, 0.06, 0.1, 0.9, 0.26, 0.36, 0.11, 1.17, 0.28, 0.38, 0.02], [0.64, 0.18, 0.08, 0.1, 0.9, 0.06, 0.36, 0.11, 1.17, 0.04, 0.38, 0.02], [0.62, 0.02, 0.08, 0.1, 0.84, -0.12, 0.26, 0.11, 1.08, -0.2, 0.32, 0.02], [0.6, -0.08, 0.06, 0.09, 0.72, -0.26, 0.14, 0.11, 0.88, -0.44, 0.2, 0.02],
  [0.5, -0.12, 0.04, 0.08, 0.56, -0.28, 0.08, 0.1, 0.6, -0.5, 0.1, 0.02], [0.58, 0.36, 0.06, 0.07, 0.72, 0.4, 0.14, 0.08, 0.84, 0.54, 0.26, 0.02], [0.12, 0.6, 0.02, 0.09, 0.2, 0.74, 0.06, 0.1, 0.18, 0.9, 0.12, 0.02], [0.24, 0.56, 0.04, 0.09, 0.34, 0.68, 0.1, 0.09, 0.4, 0.82, 0.2, 0.02], [0.0, 0.62, 0.02, 0.09, -0.02, 0.78, 0.06, 0.1, 0.06, 0.94, 0.1, 0.02]].map((t) => laid(t)));
const LYCAN_CLAW = bunch([[-0.2, 0.62, 0.06, 0.05, -0.18, 0.46, 0.12, 0.055, -0.02, 0.44, 0.1, 0.015], [0.2, 0.68, 0.06, 0.05, 0.26, 0.52, 0.12, 0.055, 0.12, 0.42, 0.1, 0.015]].map((t) => laid(t)));
const LYCAN_STRAP = laid([-0.86, -0.22, 0.02, 0.06, -0.5, -0.46, 0.03, 0.075, 0, -0.56, 0.02, 0.08, 0.5, -0.46, 0.03, 0.075, 0.86, -0.22, 0.02, 0.06]);
const lycan = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.17, 0.05, GEM);
  if (v > 0.1) add(smax(h - 0.05 - 0.016 * sin(x * 24 + 3 * sin(v * 9)), 0.2 - v, 0.06) * 0.85, HAIR);
  // The ears are bowls with a thick furry rim.
  if (v > 0.4 && ax > 0.1) {
    const e = poly(ax, v, LYCAN_EAR), o = n - 0.34 + 0.3 * (v - 0.5);
    add((smax(e, abs(o) - 0.17, 0.09) + 0.012 * sin(ax * 30 - v * 40)) * 0.9, GEAR); carve(max(e + 0.11, -0.04 - o), 0.05, MARK);
  }
  locks(ax, v, n, LYCAN_FUR, HAIR, 0.016, 6);
  if (n < 0) return;
  if (v > 0 && v < 0.7) {
    add(smax(egg(ax - 0.36, v - 0.24 - 0.28 * (ax - 0.36), n - 0.6 + 0.35 * (ax - 0.36), 0.3, 0.12, 0.18), 0.06 - ax, 0.04) * 0.9 + 0.008 * sin(ax * 40 - v * 30), HORN);
    add(plate(rect((x - 0.03) * 0.97 + v * 0.1 - 0.04, v - 0.34, 0.13, 0.2, 0.04), h, 0, 0.09), TRIM);
    if (near(x, v, n, LYCAN_CLAW)) for (const t of LYCAN_CLAW) add(trail(x, v, n, t), EXTRA);
  }
  if (x > 0) { tint(-1, EYE, TOOTH); tint(-1, IRIS, TOOTH); }
  if (v < 0) {
    const d = trail(x, v, n, LYCAN_STRAP); add(smax(d, -0.6 - side, 0.02), TRIM);
    add(egg(ax - 0.5, v + 0.45, n - 0.66, 0.07, 0.11, 0.07), EXTRA);
    // The shackle under the chin.
    if (v < -0.7) { add(max(hypot(hypot(x - 0.04, v + 0.84) - 0.17, n - 0.62) - 0.05, v + 0.8), EXTRA); add(egg(x - 0.04, v + 1.06, n - 0.62, 0.07, 0.1, 0.07), EXTRA); }
  }
};

// Deathless: a dead dog of bone and leather. A huge horn on the right, spikes on the left, a broad strap over the middle of
// the head. The left eye glows blue behind a leather goggle, the right one in its torn socket. Bared teeth.
const DEATH_HORN = way([0.58, 0.4, 0.36, 0.28, 0.78, 0.66, 0.4, 0.28, 0.88, 0.94, 0.36, 0.17, 0.8, 1.23, 0.3, 0.012]);
const DEATH_SPIKE = [[-0.3, 0.74, -0.34, 1.02, 0.11], [-0.56, 0.62, -0.72, 0.9, 0.12], [-0.76, 0.42, -1.02, 0.6, 0.11], [-0.6, 0.86, -0.72, 1.1, 0.1], [-0.36, 0.5, -0.46, 0.66, 0.1], [-0.86, 0.66, -1.08, 0.86, 0.09]].map((t) => [...t, skin(t[0], t[1])]);
const DEATH_GOGGLE = [-0.74, 0.24, -0.16, 0.26, -0.1, 0.1, -0.24, -0.02, -0.5, -0.1, -0.74, -0.06], DEATH_SOCKET = [0.2, 0.08, 0.3, 0.18, 0.52, 0.16, 0.66, 0.04, 0.62, -0.1, 0.42, -0.14, 0.24, -0.06];
const deathless = (x, v, n, ax, h) => {
  if (ax > 0.98) { const a = atan2(v - 0.1, n - 0.04), r = hypot(v - 0.1, n - 0.04); tint(max(abs(r - 0.18) - 0.07, sin(a * 5)), PAD, MARK); }
  if (v < -0.8) { tint(sin(ax * 52), PAW, MARK); }
  if (h < 0.4 && v > -0.4) {
    if (v > 0.2) melt(smax(h - 0.03 - 0.02 * sin(v * 22 + 3 * x) * smooth(0.1, 0.4, abs(x - 0.4) + 0.2), 0.24 - v, 0.05), 0.03, FUR);
    if (n > 0.1) {
      // The right eye in its socket, the left one behind the goggle.
      const e = poly(x, v, DEATH_SOCKET), g = poly(x, v, DEATH_GOGGLE);
      if (x > 0) { carve(max(e, -0.08 - h), 0.05, MARK); add(max(e + 0.03, h + 0.01 + 0.2 * abs(v - 0.02)), GEM); melt(max(hypot(e - 0.03, h - 0.05) - 0.06, 0.1 - x), 0.04, HAIR); }
      else { add(plate(g - 0.09, h, -0.05, 0.13), GEAR); carve(max(g, 0.07 - h), 0.03); add(plate(g + 0.01, h, -0.05, 0.1), GEM); add(hypot(g, h - 0.13) - 0.025, TRIM); }
    }
    // The left half of the crown is leather, the strap lies over both.
    add(plate(max(x + 0.1, 0.3 - v, -0.16 - n), h, -0.05, 0.07 + 0.012 * sin(x * 15) * sin(v * 17)), GEAR);
    const c = x - 0.06 - 0.1 * (v - 0.4); add(plate(max(abs(c) - 0.19, 0.22 - v), h, -0.05, 0.14), GEAR); add(max(hypot(abs(c) - 0.17, h - 0.14) - 0.022, 0.23 - v), TRIM); add(max(hypot(v - 0.25, h - 0.14) - 0.022, abs(c) - 0.18), TRIM);
  }
  if (v > 0.2) {
    if (x > 0.1) { const d = trail(x, v, n, DEATH_HORN); add(d > 0.1 ? d : d + 0.01 * sin(side * 7 + along * 3), HORN); tint(along - 0.09, HORN, EXTRA); if (d < 0.2) add(hypot(d - 0.01, along - 0.12) - 0.04, TRIM); }
    else for (const [a, b, c, d, r, q] of DEATH_SPIKE) add(limb(x, v, n, a, b, q + 0.02, c, d, q + 0.14, r, 0.008), EXTRA);
  }
  if (n > 0.3 && v < -0.25) teeth(x, v + 0.54, 0.4, 0.16, 0.5, 7, MARK);
};

// Tentacles: a deep-sea horror. Fat purple arms with pale rings curl round the whole head, a red diamond sits in the folded
// forehead, four red eyes glow between teal scales. Blue glass at the ears and a blue tube round the neck.
const TENT_ARM = bunch([[-0.42, 0.72, 0.1, 0.13, -0.72, 0.8, 0.26, 0.13, -0.94, 0.98, 0.32, 0.1, -0.86, 1.14, 0.4, 0.07, -0.74, 1.08, 0.44, 0.03], [0.34, 0.72, 0.1, 0.16, 0.44, 0.92, 0.26, 0.15, 0.68, 1.04, 0.3, 0.12, 0.9, 1.1, 0.34, 0.09, 0.98, 1.0, 0.42, 0.04], [0.44, 0.5, 0.1, 0.1, 0.62, 0.74, 0.28, 0.11, 0.9, 0.76, 0.4, 0.11, 0.98, 0.54, 0.46, 0.1, 0.82, 0.44, 0.46, 0.06], [0.98, 0.3, 0.3, 0.09, 0.86, 0.34, 0.52, 0.11, 0.66, 0.2, 0.52, 0.12, 0.72, -0.02, 0.5, 0.11, 0.96, -0.02, 0.44, 0.08, 0.98, 0.12, 0.5, 0.03],
  [0.2, -0.36, 0.08, 0.07, 0.34, -0.52, 0.18, 0.1, 0.56, -0.44, 0.2, 0.115, 0.62, -0.22, 0.14, 0.1, 0.44, -0.12, 0.1, 0.06], [-0.6, 0.5, 0.1, 0.11, -0.84, 0.56, 0.32, 0.11, -1.02, 0.36, 0.38, 0.11, -0.86, 0.22, 0.46, 0.08, -0.72, 0.32, 0.4, 0.03], [-0.56, 0.12, 0.1, 0.1, -0.84, 0.14, 0.4, 0.12, -1.04, -0.08, 0.4, 0.12, -0.92, -0.32, 0.46, 0.12, -0.7, -0.26, 0.24, 0.08, -0.76, -0.12, 0.3, 0.03],
  [-0.34, -0.48, 0.06, 0.07, -0.46, -0.7, 0.2, 0.11, -0.74, -0.74, 0.34, 0.11, -0.84, -0.54, 0.4, 0.05], [0.72, -0.34, 0.1, 0.09, 0.94, -0.4, 0.4, 0.11, 1.08, -0.62, 0.36, 0.11, 0.9, -0.8, 0.36, 0.07]].map((t) => { const w = laid(t, 2), o = w.points; let c = 0; for (let i = 8; i < o.length; i += 4) c += (o[i - 4] - o[i - 8]) * (o[i + 1] - o[i - 3]) - (o[i - 3] - o[i - 7]) * (o[i] - o[i - 4]); w.turn = c > 0 ? -1 : 1; return w; }));
const TENT_FOLD = bunch([[0.18, 0.28, 0.02, 0.05, 0.3, 0.5, 0.05, 0.06, 0.18, 0.78, 0.05, 0.05], [0.3, 0.3, 0.02, 0.05, 0.46, 0.5, 0.04, 0.06, 0.34, 0.76, 0.04, 0.05], [0.5, 0.3, 0.0, 0.05, 0.62, 0.46, 0.02, 0.06, 0.5, 0.66, 0.04, 0.05], [0.0, 0.76, 0.04, 0.06, 0.16, 0.86, 0.06, 0.06, 0.1, 0.96, 0.1, 0.05]].map((t) => laid(t)));
const tentacles = (x, v, n, ax, h) => {
  if (v > -0.2 && h < 0.4) {
    add(smax(h - 0.05, 0.22 - v, 0.06), HAIR);
    if (near(ax, v, n, TENT_FOLD)) for (const t of TENT_FOLD) melt(trail(ax, v, n, t), 0.03, HAIR);
    // Scales round the eyes, and four eyes in them.
    if (n > 0.2 && v < 0.4) {
      const g = sin(ax * 38 + v * 20) * sin(v * 38 - ax * 20); add(plate(max(disc(ax - 0.36, v - 0.07, 0.38, 0.24), abs(v) - 0.32), h, -0.05, 0.05 + 0.02 * g, 0.05) * 0.85, GEAR);
      for (const [a, b, r, l] of [[0.25, 0.13, 0.11, 0.6], [0.46, 0.05, 0.1, 0.6]]) { const p = (ax - a) * 0.86 + (v - b) * 0.5, q = (v - b) * 0.86 - (ax - a) * 0.5; add(egg(p, q, h - 0.08, r, r * l, 0.06), EYE); melt(max(hypot(disc(p, q, r * 1.05, r * l * 1.1), h - 0.08) - 0.028), 0.01, GEAR); }
    }
    const g = abs(x) * 1.75 + abs(v - 0.52); add(plate((g - 0.32) * 0.5, h, -0.05, 0.13), HAIR); add(max((g - 0.23) * 0.5, h - 0.2 + 0.35 * g), GEM); add(max(hypot((g - 0.25) * 0.5, h - 0.14) - 0.02), EXTRA);
  }
  for (const t of TENT_ARM) { const d = trail(x, v, n, t); if (d < 0.1) { const c = side * t.turn; add(d + 0.014 * sin(along * 50) * (c > 0.2 ? 1.4 : 0.5), HORN); if (d < 0.03) tint(0.25 - c, HORN, EXTRA); } else add(d, HORN); }
};

// Asura: three red faces. Dark green brows, small orange eyes and bared teeth; the ones at the temples laugh with open
// mouths. Black hair is swept to both sides, flames stand on it with a golden band between them, pink smoke below.
const ASURA_HAIR = bunch([[0.04, 0.5, 0.04, 0.07, 0.18, 0.72, 0.14, 0.15, 0.48, 0.74, 0.26, 0.18, 0.78, 0.6, 0.44, 0.15, 1.02, 0.5, 0.42, 0.11, 1.18, 0.6, 0.38, 0.03], [0.0, 0.78, 0.08, 0.13, 0.26, 0.96, 0.16, 0.17, 0.62, 0.92, 0.28, 0.18, 0.94, 0.7, 0.34, 0.14, 1.12, 0.68, 0.3, 0.09, 1.2, 0.82, 0.28, 0.02], [0.72, 0.52, 0.2, 0.09, 1.02, 0.4, 0.4, 0.11, 1.17, 0.18, 0.36, 0.08, 1.2, -0.06, 0.26, 0.03], [0.24, 0.6, 0.08, 0.07, 0.44, 0.5, 0.16, 0.1, 0.52, 0.32, 0.12, 0.06, 0.46, 0.2, 0.1, 0.02]].map((t) => laid(t, 2)));
const ASURA_CURL = laid([-0.16, 0.7, 0.1, 0.1, -0.02, 0.6, 0.12, 0.09, 0.1, 0.52, 0.1, 0.06, 0.06, 0.44, 0.08, 0.02]);
const ASURA_FLAME = bunch([[-0.56, 0.74, -0.72, 0.94, -0.6, 1.14, 0.16], [-0.36, 0.78, -0.42, 1.0, -0.28, 1.22, 0.17], [-0.2, 0.8, -0.16, 0.96, -0.2, 1.08, 0.12], [0.22, 0.8, 0.2, 0.98, 0.32, 1.22, 0.15], [0.42, 0.78, 0.5, 0.98, 0.44, 1.16, 0.16], [0.6, 0.72, 0.68, 0.92, 0.8, 1.06, 0.15], [0.78, 0.6, 0.92, 0.74, 0.96, 0.92, 0.13]].map(([a, b, c, d, e, f, r]) => way([a, b, 0.5, r, c, d, 0.52, r * 0.8, e, f, 0.44, 0.012])));
const ASURA_SMOKE = bunch([[-1.0, -0.36, 0.5, 0.05, -1.14, -0.52, 0.42, 0.11, -0.94, -0.68, 0.4, 0.13, -0.66, -0.56, 0.2, 0.1, -0.5, -0.74, 0.12, 0.09, -0.2, -0.78, 0.1, 0.03], [0.1, -0.84, 0.12, 0.03, 0.4, -0.84, 0.14, 0.09, 0.6, -0.64, 0.14, 0.09, 0.8, -0.74, 0.3, 0.12, 1.04, -0.66, 0.4, 0.11, 1.06, -0.46, 0.44, 0.04]].map((t) => laid(t)));
const ASURA_SIDE = [spot([-0.82, 0.04, 0.46], [-0.4, 0, 1], [0.08, 1, 0], 0.5), spot([0.82, 0.02, 0.46], [0.4, 0, 1], [-0.1, 1, 0], 0.5)];
const asura = (x, v, n, ax, h) => {
  // The faces at the temples.
  enter(x, v, n, ASURA_SIDE[x < 0 ? 0 : 1]); const o = (hypot(px, pv + 0.1, pn + 0.15) - 1.2) * 0.5;
  if (o > 0.1 || o > dist()) add(o, GEAR);
  else {
    const p = abs(px), k = 0.5;
    add(smin(egg(px, pv - 0.3, pn + 0.3, 0.72, 0.72, 0.62), egg(px, pv + 0.5, pn + 0.3, 0.5, 0.75, 0.6), 0.2) * k, GEAR);
    melt(limb(px, pv, pn, 0, 0.3, 0.3, 0, -0.1, 0.52, 0.09, 0.15) * k, 0.04, GEAR); melt(egg(p - 0.44, pv + 0.08, pn - 0.12, 0.24, 0.15, 0.2) * k, 0.03, GEAR);
    carve(egg(p - 0.32, pv - 0.2, pn - 0.36, 0.22, 0.13, 0.16) * k, 0.02, IRIS); add(ball(p - 0.32, pv - 0.19, pn - 0.22, 0.12) * k, EYE);
    add(egg(p - 0.34, pv - 0.5 - 0.3 * (p - 0.34), pn - 0.24, 0.28, 0.15, 0.14) * k, MARK);
    carve(egg(px, pv + 0.62, pn - 0.32, 0.4, 0.36, 0.3) * k, 0.02, IRIS);
    for (const s of [-1, 1]) add(smax(limb(every(px, 5, 0.15), pv, pn, 0, -0.62 + s * 0.32, 0.26, 0, -0.62 + s * 0.12, 0.3, 0.075, 0.03), p - 0.4, 0.02) * k, TOOTH);
    add(egg(px, pv + 0.72, pn - 0.12, 0.16, 0.14, 0.16) * k, TONGUE);
  }
  if (v > 0.1) {
    add(smax(h - 0.09, 0.56 - 0.2 * ax - v, 0.06), HAIR);
    locks(ax, v, n, ASURA_HAIR, HAIR, 0.024, 6); melt(trail(x, v, n, ASURA_CURL), 0.02, HAIR);
    if (v > 0.6) { if (near(x, v, n, ASURA_FLAME)) for (const t of ASURA_FLAME) { const d = trail(x, v, n, t); melt(d > 0.1 ? d : d + 0.014 * sin(along * 30 + side * 4), 0.03, GEM); } tint(0.98 - v - 0.07 * sin(x * 22), GEM, EXTRA); add(smax(egg(x, v - 0.94, n - 0.34, 0.24, 0.2, 0.2), 0.8 - v, 0.03) + 0.008 * sin(x * 50), TRIM); }
  }
  if (n < 0.1) return;
  if (v > 0 && v < 0.65) {
    add(egg((ax - 0.36) * 0.94, v - 0.28 - 0.3 * (ax - 0.36), h - 0.05, 0.2, 0.085, 0.09), MARK);
    melt(limb(ax, v, h, 0.08, 0.12, 0.05, 0.16, 0.4, 0.03, 0.07, 0.05), 0.06, FUR);
    add(max((abs(x) * 1.6 + abs(v - 0.44) - 0.12) * 0.55, h - 0.1), TRIM);
  }
  if (v < 0) {
    if (n > 0.6) add(max(hypot(hypot(x, v + 0.26) - 0.13, n - 0.88) - 0.034, v + 0.22), TRIM);
    if (v < -0.35) teeth(x, v + 0.58, 0.27, 0.11, 0.3, 6, IRIS);
    if (near(x, v, n, ASURA_SMOKE)) for (const t of ASURA_SMOKE) { const d = trail(x, v, n, t); add(d > 0.1 ? d : d + 0.016 * sin(side * 6 + along * 6), HORN); }
  }
};

// Makara: a green sea beast with an elephant's trunk that rises from the nose over the forehead, its yellow underside in
// bands, its tip forked. Red eyes under yellow curls, a red mane, tusks at the sides and a net of gold on the scaly jowls.
const MAKA_TRUNK = way([0.0, -0.22, 0.66, 0.25, 0.0, 0.04, 0.86, 0.3, 0.03, 0.36, 0.9, 0.3, 0.07, 0.66, 0.8, 0.23, 0.11, 0.88, 0.68, 0.14, 0.13, 1.0, 0.62, 0.11]);
const MAKA_TIP = bunch([[0.12, 0.92, 0.66, 0.11, 0.06, 1.06, 0.72, 0.1, -0.06, 1.14, 0.74, 0.07, -0.18, 1.14, 0.72, 0.02], [0.13, 0.92, 0.66, 0.11, 0.22, 1.06, 0.7, 0.1, 0.28, 1.21, 0.68, 0.025]].map((t) => way(t)));
const MAKA_MANE = bunch([[0.36, 0.7, 0.1, 0.09, 0.5, 0.92, 0.26, 0.11, 0.34, 1.06, 0.36, 0.09, 0.2, 0.98, 0.4, 0.03], [0.2, 0.72, 0.1, 0.09, 0.26, 0.92, 0.24, 0.1, 0.12, 1.04, 0.3, 0.05], [0.66, 0.34, 0.1, 0.08, 0.86, 0.46, 0.4, 0.1, 1.0, 0.34, 0.42, 0.09, 0.88, 0.24, 0.46, 0.04], [0.64, 0.2, 0.1, 0.08, 0.84, 0.18, 0.4, 0.1, 1.02, 0.04, 0.42, 0.08, 0.92, -0.04, 0.44, 0.03], [0.66, 0.04, 0.1, 0.08, 0.84, -0.06, 0.32, 0.1, 1.02, -0.2, 0.36, 0.08, 0.9, -0.28, 0.4, 0.03], [0.66, -0.14, 0.08, 0.08, 0.82, -0.28, 0.24, 0.1, 0.94, -0.46, 0.3, 0.07, 0.8, -0.5, 0.3, 0.03]].map((t) => laid(t)));
const MAKA_EAR = way([0.46, 0.6, 0.44, 0.06, 0.5, 0.86, 0.36, 0.08, 0.72, 0.96, 0.32, 0.08, 0.9, 0.8, 0.34, 0.08, 0.84, 0.58, 0.42, 0.06, 0.7, 0.62, 0.46, 0.03]);
const MAKA_CURL = way([0.28, 0.22, 0.74, 0.03, 0.42, 0.24, 0.74, 0.045, 0.58, 0.32, 0.64, 0.045, 0.66, 0.2, 0.62, 0.035, 0.58, 0.16, 0.66, 0.02]);
const MAKA_TUSK = way([0.42, -0.32, 0.6, 0.12, 0.66, -0.34, 0.74, 0.115, 0.94, -0.24, 0.82, 0.08, 1.14, -0.04, 0.84, 0.012]);
const makara = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.27, 0.06, HAIR); badge(ax, v, n, 0, 0.19, MARK);
  if (v < -0.2 && cheek(x, v, n) < 0.06) {
    // Hexagons of gold wire.
    const w = 0.13, a = x / w, b = v / (w * 0.866), f = (p, q) => { const i = Math.round(q), j = Math.round(p - (i & 1) / 2) + (i & 1) / 2; return [p - j, (q - i) * 0.866]; }, [p, q] = f(a, b), e = 0.5 - max(abs(p), abs(p) * 0.5 + abs(q) * 0.866);
    tint(e - 0.13, FUR, TRIM);
  }
  if (v > 0.1) { add(smax(h - 0.06, 0.14 - v, 0.06), EXTRA); if (ax > 0.3) { add(egg(ax - 0.68, v - 0.76, n - 0.3, 0.2, 0.2, 0.08), EXTRA); const d = trail(ax, v, n, MAKA_EAR); add(d, GEAR); } }
  if (near(ax, v, n, MAKA_MANE)) for (const t of MAKA_MANE) { const d = trail(ax, v, n, t); add(d > 0.1 ? d : d + 0.012 * sin(side * 6), HAIR); }
  if (n < 0) return;
  if (v > 0 && v < 0.5) { melt(egg(ax - 0.4, v - 0.24, n - 0.6, 0.26, 0.12, 0.16), 0.05, GEAR); add(trail(ax, v, n, MAKA_CURL), TRIM); }
  if (v < 0.2) { add(trail(ax, v, n, MAKA_TUSK), TOOTH); melt(egg(ax - 0.36, v + 0.3, n - 0.66, 0.2, 0.13, 0.16), 0.03, GEAR); }
  const d = trail(x, v, n, MAKA_TRUNK), front = abs(side) < 0.8 && along > 0.2 && along < 0.96, band = abs(every(along - 0.58, 9, 0.088)) - 0.034;
  if (d < 0.15) { add((d + (front ? -0.022 * smooth(0.0, 0.03, -band - 0.004) + 0.01 : 0.016 * sin(along * 40) * sin(side * 9))) * 0.85, GEAR); if (d < 0.03) { tint(max(abs(side) - 0.8, 0.2 - along, along - 0.96), GEAR, HORN); tint(-band, HORN, MARK); } } else add(d, GEAR);
  if (v > 0.8) if (near(x, v, n, MAKA_TIP)) for (const t of MAKA_TIP) melt(trail(x, v, n, t), 0.03, GEAR);
  // The heart of wire on the left jowl.
  if (v < -0.4 && x < 0) { const p = abs(x + 0.4), q = v + 0.66, r = min(abs(hypot(p - 0.085, q - 0.05) - 0.085) + (q < 0 && p < 0.1 ? 0.05 : 0), line(p, q, 0.165, 0.02, 0, -0.18, 0)); add(hypot(r, cheek(x, v, n) - 0.03) - 0.032, TRIM); }
};

// Garuda: a great golden beak with a row of teeth under its edge, white eyes with a burning iris in wrinkled purple skin.
// A crown of golden leaves before a blue crest, fans of pink, green and yellow feathers at the temples, golden leaves below.
const GARU_FAN = bunch([[0.6, 0.56, 0.83, 0.87, 0.93, 1.16, 0.13, TONGUE, 0.36], [0.7, 0.46, 0.97, 0.7, 1.1, 0.92, 0.12, TONGUE, 0.34], [0.52, 0.5, 0.66, 0.72, 0.74, 0.96, 0.09, EXTRA, 0.5], [0.64, 0.44, 0.84, 0.62, 0.96, 0.82, 0.09, HAIR, 0.48], [0.74, 0.32, 0.96, 0.46, 1.12, 0.64, 0.085, EXTRA, 0.44], [0.78, 0.2, 1.0, 0.26, 1.15, 0.36, 0.085, HAIR, 0.44], [0.78, 0.08, 1.0, 0.08, 1.18, 0.14, 0.085, HAIR, 0.42], [0.76, -0.04, 0.96, -0.12, 1.12, -0.12, 0.08, HAIR, 0.4]]
  .map(([a, b, c, d, e, f, r, m, o]) => Object.assign(way([a, b, o, r * 0.7, c, d, o, r, e, f, o - 0.1, 0.02], 2), { part: m })));
const GARU_LEAF = [[0, 0.46, 0, 0.94, 0.19], [-0.18, 0.44, -0.4, 0.82, 0.16], [0.18, 0.44, 0.4, 0.82, 0.16], [-0.34, 0.42, -0.64, 0.62, 0.13], [0.34, 0.42, 0.64, 0.62, 0.13], [0, 0.42, 0, 0.7, 0.13]];
const GARU_RUFF = [[0.0, -0.84, 0.2], [0.3, -0.8, 0.19], [0.56, -0.66, 0.18], [0.75, -0.46, 0.16], [0.86, -0.24, 0.13], [0.15, -0.98, 0.17], [0.44, -0.92, 0.17]].map((t) => [...t, skin(t[0] * 0.96, t[1] * 0.96)]);
const leaf = (x, v, a, b, c, d, w) => { const l = hypot(c - a, d - b), p = ((x - a) * (c - a) + (v - b) * (d - b)) / l, q = abs((v - b) * (c - a) - (x - a) * (d - b)) / l, t = p / l; return [max(q - w * sqrt(max(0, sin(3.14 * clamp(t * 0.8 + 0.2)))), -p, p - l) * 0.8, p, q]; };
const garuda = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.18, 0.04, HORN);
  if (v > 0) {
    add(smax(h - 0.06, 0.3 - v, 0.05), MARK);
    // The crest behind: its edge hangs between four points.
    if (v > 0.6 && abs(n - 0.16) < 0.5) { const c = abs(every(x, 3, 0.44)), top = 1.17 - 0.2 * x * x - 0.2 * (1 - (c / 0.22) ** 2); add(smax(max(v - top, ax - 0.68, 0.6 - v) * 0.6, abs(n - 0.16) - 0.09, 0.05), GEAR); tint(v - top + 0.09, GEAR, VISOR); }
    if (v > 0.8) { add(egg(x - 0.06, v - 1.02, n - 0.36, 0.15, 0.1, 0.14) + 0.01 * sin(v * 70), TRIM); add((abs(x - 0.06) + abs(v - 1.13) * 0.8 + abs(n - 0.38) - 0.12) * 0.57, TRIM); }
  }
  if (ax > 0.4) if (near(ax, v, n, GARU_FAN)) for (const t of GARU_FAN) { const d = trail(ax, v, n, t); add(d > 0.1 ? d : d + 0.012 * cos(side * 5), t.part); }
  if (v < -0.1) for (let i = 0; i < 7; i++) {
    const [a, b, r, c] = GARU_RUFF[i], q = hypot(ax - a, v - b, (n - c) * 0.6); if (q > r + 0.25) continue;
    add(egg(ax - a, v - b, n - c, r, r * 1.05, 0.1) + 0.014 * sin(hypot(ax - a * 0.94, v - b * 0.86) * 62), TRIM);
  }
  if (n < 0) return;
  if (v > 0.3 && h < 0.4) {
    GARU_LEAF.forEach(([a, b, c, d, w], i) => { const [e, p, q] = leaf(x, v, a, b, c, d, w), up = [0.2, 0.14, 0.14, 0.08, 0.08, 0.25][i] - 0.4 * q; add(plate(e, h, -0.05, up + 0.012 * sin((p - q) * 62), 0.02) * 0.8, TRIM); });
    add(ball(x, v - 0.42, n - 0.86, 0.06), GEM);
  }
  if (v < 0.6 && v > -0.8) {
    // Skin in folds round the eyes, a red pupil in the yellow iris.
    const r = hypot(ax - 0.55, v - 0.17);
    if (n > 0.2 && r < 0.45) melt(hypot(r - 0.25, n - 0.5 + 0.5 * (ax - 0.55)) - 0.06, 0.05, LID);
    tint(r - 0.05, IRIS, TONGUE);
    // Teeth, then the beak over them.
    const edge = -0.34 + 0.28 * smooth(0.02, 0.2, ax) - 0.08 * smooth(0.2, 0.46, ax);
    for (let i = 0; i < 5; i++) { const a = 0.12 + 0.08 * i, b = -0.04 - 0.1 * smooth(0.2, 0.46, a) - 0.08 * smooth(0.2, 0.1, a), c = 0.92 - 1.1 * a * a; add(limb(ax, v, n, a, b - 0.02, c, a, b - 0.14, c, 0.045, 0.012), TOOTH); }
    const k = smin(egg(x, v - 0.08, n - 0.52, 0.46, 0.38, 0.58), limb(x, v, n, 0, 0.12, 0.92, 0, -0.28, 1.08, 0.2, 0.06), 0.12);
    add(smax(k, (edge - v) * 0.7, 0.03), HORN);
    if (v < 0.2) tint(disc(ax - 0.13, v - 0.17, 0.05, 0.03), HORN, LID);
    if (n > 0.3 && v < -0.2) { for (let i = 0; i < 2; i++) melt(limb(ax, v, n, 0.06 + 0.2 * i, -0.44 + 0.02 * i, 0.72 - 0.06 * i, 0.26 + 0.22 * i, -0.42 + 0.12 * i, 0.68 - 0.12 * i, 0.055, 0.045), 0.04, LID); melt(egg(x, v + 0.56, n - 0.66, 0.16, 0.12, 0.1), 0.05, LID); }
  }
};

// Grand Serpent: a hydra. Dragons' heads on dark ridged necks: one at the top with its red mouth open, one on either side of
// it, two at the left that reach out one above the other, and two that hang down at the right of the dog's blue nose. A
// thick black ring lies under the muzzle, with a small dragon's head on it.
const HYDRA_HEAD = [ // where, which way it looks, what is up for it, how big, how far the mouth is open
  [[0.12, 0.84, 0.47], [-0.3, 0.68, 0.88], [0, 0.8, -0.7], 0.5, 0.42], [[-0.62, 0.9, 0.36], [-1, 0.04, 0.35], [0.1, 1, 0.1], 0.48, 0.05], [[0.74, 0.8, 0.37], [0.46, 0.54, 0.86], [-0.3, 0.8, -0.6], 0.47, 0.38],
  [[-0.32, 0.45, 0.86], [-1, -0.16, 0.35], [-0.05, 1, 0.15], 0.48, 0.05], [[-0.76, 0.0, 0.66], [-1, -0.04, 0.5], [0, 1, 0.1], 0.46, 0.26], [[0.44, 0.24, 0.86], [-0.08, -1, 0.12], [-0.75, 0.1, 0.7], 0.46, 0.04],
  [[0.86, -0.02, 0.58], [0.02, -1, 0.1], [0.75, 0, 0.65], 0.4, 0.04], [[0.0, -0.93, 0.54], [0.06, -1, 0.35], [0, 0.35, 1], 0.3, 0],
].map(([c, to, up, k, gape]) => { const s = spot(c, to, up, k); return { ...s, gape, round: { mid: c.map((q, i) => q + (0.02 * s.u[i] + 0.16 * s.f[i]) * k), r: 1.02 * k } }; });
const HYDRA_NECK = bunch([[0.08, 0.84, 0.38, 0.14, 0.18, 0.64, 0.5, 0.15, 0.32, 0.44, 0.56, 0.13], [-0.52, 0.84, 0.34, 0.14, -0.2, 0.76, 0.44, 0.15, 0.1, 0.62, 0.54, 0.14, 0.3, 0.42, 0.58, 0.12], [0.6, 0.76, 0.32, 0.14, 0.54, 0.6, 0.46, 0.14, 0.5, 0.42, 0.54, 0.12],
  [-0.2, 0.42, 0.72, 0.13, 0.04, 0.44, 0.78, 0.14, 0.26, 0.36, 0.72, 0.12], [-0.6, 0.06, 0.6, 0.13, -0.34, 0.1, 0.74, 0.14, -0.04, 0.14, 0.8, 0.13, 0.24, 0.24, 0.74, 0.1], [0.43, 0.38, 0.76, 0.12, 0.52, 0.62, 0.62, 0.13, 0.4, 0.78, 0.42, 0.11], [0.87, 0.14, 0.5, 0.11, 0.92, 0.42, 0.42, 0.12, 0.74, 0.62, 0.38, 0.11]].map((t) => way(t, 2)));
const HYDRA_RING = bunch([[-0.82, -0.26, 0.02, 0.07, -0.54, -0.66, 0.04, 0.11, 0, -0.85, 0.03, 0.12, 0.54, -0.68, 0.04, 0.11, 0.84, -0.3, 0.02, 0.07], [-0.7, -0.32, 0.02, 0.05, -0.42, -0.58, 0.05, 0.08, 0, -0.7, 0.04, 0.09, 0.44, -0.58, 0.05, 0.08, 0.7, -0.34, 0.02, 0.05]].map((t) => laid(t)));
const drake = (x, v, n, s) => {
  const o = off(x, v, n, s.round); if (o > 0.12 || o > dist()) { add(o, GEAR); return; }
  // From nearer a tapering tube stands for it.
  enter(x, v, n, s); const { k, gape: g } = s, q = limb(px, pv, pn, 0, 0.2, -0.6, 0, -0.06, 0.92, 0.57, 0.46 + g) * k; if (q > 0.12 || q > dist()) { add(q, GEAR); return; }
  const p = abs(px), u = g * 0.55;
  // The skull and the wedge of the upper jaw, with a pale hook at its tip and a pale ridge on it.
  add(smin(egg(px, pv, pn + 0.08, 0.34, 0.33, 0.42), limb(px, pv, pn, 0, 0.06, 0.1, 0, 0.04 + u, 0.8, 0.29, 0.15), 0.1) * k, GEAR);
  add(limb(px, pv, pn, 0, 0.07 + u, 0.86, 0, -0.1 + u, 1.0, 0.14, 0.05) * k, HORN); add(limb(px, pv, pn, 0, 0.31, 0.12, 0, 0.17 + u, 0.78, 0.085, 0.065) * k, HORN);
  // The lower jaw; between the two it is red if they are open, and there are fangs.
  add(limb(px, pv, pn, 0, -0.18, -0.1, 0, -0.3 - g, 0.66, 0.24, 0.13) * k, GEAR);
  if (dist() < 0.1) {
    add(limb(p, pv, pn, 0.05, 0.0, 0.1, 0.05, -0.12 - g * 0.2, 0.56, 0.17, 0.08 + g * 0.27) * k, g > 0.1 ? TONGUE : MARK);
    if (g > 0.1) add(limb(p, pv, pn, 0.13, u, 0.76, 0.13, -0.2 + u, 0.8, 0.06, 0.012) * k, TOOTH);
    tint(hypot(p - 0.29, pv - 0.12, pn - 0.16) - 0.17, GEAR, EXTRA); add(ball(p - 0.29, pv - 0.13, pn - 0.17, 0.095) * k, EYE);
    // A brow, and the spikes at the back: one pair up, one at the cheeks.
    add(limb(p, pv, pn, 0.14, 0.27, 0.44, 0.28, 0.3, 0.0, 0.05, 0.08) * k, HORN);
  }
  add(limb(p, pv, pn, 0.18, 0.22, -0.06, 0.3, 0.56, -0.62, 0.17, 0.02) * k, HORN); add(limb(p, pv, pn, 0.28, -0.04, -0.16, 0.5, 0.0, -0.58, 0.13, 0.02) * k, GEAR);
};
const grandserpent = (x, v, n, ax, h) => {
  if (v < -0.5 && ax > 0.4) tint(hypot(x + 0.62, v + 0.84) - 0.075, SUIT, TONGUE); tint(hypot(x - 0.74, v + 0.8) - 0.085, SUIT, TONGUE);
  if (v < 0) {
    // White on the flews, a blue lip between them, and the ring.
    if (n > 0.4) { tint(disc(ax - 0.27, v + 0.5, 0.11, 0.06), MUZZLE, TOOTH); melt(egg(x, v + 0.56, n - 0.68, 0.14, 0.07, 0.08), 0.02, VISOR); }
    if (near(x, v, n, HYDRA_RING)) for (const t of HYDRA_RING) { const d = trail(x, v, n, t); add(d > 0.1 ? d : d + 0.018 * sin(along * 56), COLLAR); }
  }
  if (v > -0.2) {
    add(smax(h - 0.04, 0.02 - v, 0.1), MARK);
    if (near(x, v, n, HYDRA_NECK)) for (const t of HYDRA_NECK) { const d = trail(x, v, n, t); add(d > 0.1 ? d : d + 0.02 * sin(along * 48 + 2 * abs(side)), EXTRA); }
  }
  for (const s of HYDRA_HEAD) drake(x, v, n, s);
};

export const COSTUMES = {
  monopticon: costume('Monopticon', dog(monopticon, { eyes: false, wrinkles: false })),
  ruinousmessenger: costume('Ruinous Messenger', dog(ruinousmessenger, { ears: false, eyes: false, wrinkles: false, smile: false })),
  spirittalon: costume('Spirit Talon', dog(spirittalon, { eyes: false, wrinkles: false })),
  tanuki: costume('Tanuki', dog(tanuki, { wrinkles: false, muzzle: false, nose: false, paws: false, smile: false, eyes: { r: 0.18, up: 0.02, at: 0.37, open: 0.3, slant: 0.35, pupil: 0.1, lid: 0.045 } })),
  twinmouths: costume('Twin Mouths', dog(twinmouths, { ears: false, eyes: false, wrinkles: false })),
  lycan: costume('Lycan', dog(lycan, { ears: false, wrinkles: false, smile: false, eyes: { r: 0.18, up: 0.04, at: 0.37, open: 0.35, slant: 0.4, pupil: 0.06, lid: 0.035 } })),
  deathless: costume('Deathless', dog(deathless, { ears: false, eyes: false, wrinkles: false, smile: false })),
  tentacles: costume('Tentacles', dog(tentacles, { eyes: false, wrinkles: false, smile: false })),
  asura: costume('Asura', dog(asura, { ears: false, cups: false, wrinkles: false, smile: false, eyes: { r: 0.13, up: 0.06, at: 0.36, open: 0.1, slant: 0.3, pupil: 0.03, lid: 0.05 } })),
  makara: costume('Makara', dog(makara, { muzzle: false, nose: false, smile: false, wrinkles: false, eyes: { r: 0.2, up: 0.08, at: 0.48, open: 0.35, slant: 0.3, pupil: 0.06, lid: 0.055, deep: 0.46 } })),
  garuda: costume('Garuda', dog(garuda, { muzzle: false, nose: false, smile: false, wrinkles: false, eyes: { r: 0.2, up: 0.17, at: 0.55, open: 0.55, slant: 0.15, pupil: 0.12, lid: 0.05, deep: 0.44 } })),
  grandserpent: costume('Grand Serpent', dog(grandserpent, { eyes: false, wrinkles: false })),
};
