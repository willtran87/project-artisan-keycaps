// Costumes of Artkey's Sirius, group s: see sirius.js for the dog under them.

import {
  costume, dog, plate, VISOR, FUR, MUZZLE, NOSE, PAD, SUIT, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, material, dist, poly, line, disc, egg, ball, box, limb, smax, smooth } from '../../render/sdf.js';
import { supple } from '../models/models2.js';

const { abs, max, min, hypot, sqrt, sin, cos, atan2, sign, round, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** On the outside of the ear cups: a disc of radius r1, or with r0 a ring. */
const cup = (ax, v, n, r1, r0, part) => { if (ax > 0.98) { const r = hypot(v - 0.1, n - 0.04); tint(max(r - r1, r0 - r), PAD, part); } };

/** How far a place is from the jowls. */
const jowl = (x, v, n) => egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58);

/** Nothing of what follows is higher than `reach` over the head: where a place is well above that, say so and leave the rest out. */
const above = (h, reach) => { if (h < reach + 0.2) return false; add(h - reach, GEAR); return true; };

/** The rim of the jowls from r0 outwards (1 is the edge), ragged, in another color. */
const beard = (x, v, r0, part) => { if (v < 0 && dist() < 0.05) { const r = hypot(x / 0.85, (v + 0.37) / 0.6); if (r > r0 - 0.12) tint(r0 - r + 0.07 * sin(atan2(v + 0.2, x) * 22), FUR, part); } };

/** A frame of its own for a hat or a crown that leans: from its foot along the way up. `into` puts a place in it: P to the right, Q to the front, T up. */
const frame = (x, v, n, a, b, c) => { const l = hypot(a, b, c), u = [a / l, b / l, c / l], w = hypot(u[0], u[1]); return { x, v, n, u, p: [u[1] / w, -u[0] / w], q: [-u[0] * u[2] / w, -u[1] * u[2] / w, w] }; };
let P = 0, Q = 0, T = 0;
const into = (f, x, v, n) => { const a = x - f.x, b = v - f.v, c = n - f.n; P = a * f.p[0] + b * f.p[1]; Q = a * f.q[0] + b * f.q[1] + c * f.q[2]; T = a * f.u[0] + b * f.u[1] + c * f.u[2]; };

/** A leaf with a point at either end, w wide and t thick, that shows its flat side. `leaf` gives the distance, 9 where it is far off; otherwise P is then how far across it a place is and T how far along. */
const leafy = (x0, v0, n0, x1, v1, n1, w, t) => { const f = frame((x0 + x1) / 2, (v0 + v1) / 2, (n0 + n1) / 2, x1 - x0, v1 - v0, n1 - n0), l = hypot(x1 - x0, v1 - v0, n1 - n0) / 2; return { f, l, w, t, R: (l * l + w * w) / (2 * w) }; };
const leaf = (x, v, n, o, k = 0.03) => { const a = x - o.f.x, b = v - o.f.v, c = n - o.f.n; if (sqrt(a * a + b * b + c * c) - o.l - 0.05 > dist() + 0.05) return 9; into(o.f, x, v, n); return smax(hypot(T, abs(P) + o.R - o.w) - o.R, abs(Q) - o.t, k); };

/** A lock of hair: a tube from `supple` with `many` grooves of depth k that run along it and meet in its tip. With k = 0 a plain tube. */
const lock = (x, v, n, t, k = 0.016, many = 2.5) => {
  const o = t.mid, a0 = x - o[0], b0 = v - o[1], c0 = n - o[2], reach = t.r + dist() + 0.1;
  if (reach < 0 || a0 * a0 + b0 * b0 + c0 * c0 > reach * reach) return 9;
  let d = 9, w = 0, wide = 0;
  for (let i = 0; i < t.length - 4; i += 4) {
    const a = x - t[i], b = v - t[i + 1], c = n - t[i + 2], e = t[i + 4] - t[i], f = t[i + 5] - t[i + 1], g = t[i + 6] - t[i + 2], l = max(0, min(1, (a * e + b * f + c * g) / (e * e + f * f + g * g)));
    const r = t[i + 3] + (t[i + 7] - t[i + 3]) * l, p = a - e * l, q = b - f * l, m = c - g * l, s = sqrt(p * p + q * q + m * m) - r;
    if (s < d) { d = s; wide = r; w = (a * f - b * e) / (sqrt(e * e + f * f) + 1e-6) / r; }
  }
  return k === 0 || d > 0.1 ? d : d + k * min(1, wide * 8) * cos(w * PI * many) * max(0, min(1, 1.6 * (1 - w * w)));
};

// Juicy Orchard: the head is a pomegranate. Its skin gapes in a mouth as wide as the face, with fat lips and folds round
// them, full of seeds; eyes bulge at the temples and the orange crown of the fruit stands on top.
const JUICY_MOUTH = [-0.6, 0.68, 0.12, 0.68, 0.32, 0.58, 0.5, 0.36, 0.66, 0.1, 0.7, -0.04, 0.6, -0.1, 0.44, 0.0, 0.22, 0.1, 0, 0.12, -0.6, 0.12];
const JUICY_CROWN = frame(0.06, 0.78, 0.26, 0.06, 1, 0.3);
const juicyorchard = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.24, 0.17, TRIM);
  tint(disc(x, v + 0.7, 0.2, 0.2) + 0.02 * sin(x * 50), FUR, MUZZLE);
  if (n > 0.2 && v < 0) melt(limb(ax, v, n, 0.44, -0.2, 0.64, 0.5, -0.6, 0.6, 0.07, 0.04), 0.1, FUR);
  if (v > 0.6) {
    into(JUICY_CROWN, x, v, n);
    const r = hypot(P, Q), w = PI / 3, a = atan2(P, Q), b = a - w * round(a / w);
    if (r < 0.9) { const p = r * cos(b), q = r * sin(b); melt(min(limb(p, q, T, 0.03, 0, 0, 0.12, 0, 0.2, 0.17, 0.12), limb(p, q, T, 0.12, 0, 0.18, 0.34, 0, 0.45, 0.125, 0.02)), 0.05, HORN); }
  }
  if (above(h, 0.36)) return;
  const e = n > 0 ? poly(ax, v, JUICY_MOUTH) : 9;
  if (e < 0.1) carve(max(e, -0.16 - h), 0.04, EXTRA);
  const fold = e > 0.06 && e < 0.42 ? 0.022 * cos((e - 0.07) * 52) * smooth(0.42, 0.2, e) : 0;
  add(smax(h - 0.1 - fold, max(-e, -0.2 - v), 0.05) * 0.85, GEAR);
  if (e < 0.3) melt(hypot(e - 0.01, h - 0.1) - 0.075, 0.04, TRIM);
  if (e < 0.05) {
    const j = round(v / 0.17), p = x / 0.2 + (j & 1) * 0.5, q = v - 0.17 * j, i = round(p);
    add(max(egg((p - i) * 0.2, q, h + 0.07 + 0.03 * sin(i * 7 + j * 5), 0.1, 0.1, 0.12), e - 0.02), GEM);
  }
  if (ax > 0.3 && v > 0.2) {
    melt(ball(ax - 0.72, v - 0.56, n - 0.32, 0.26), 0.08, GEAR);
    add(ball(ax - 0.75, v - 0.54, n - 0.43, 0.2), EYE);
    paint(max(hypot(ax - 0.77, v - 0.52) - 0.1, 0.45 - n), IRIS);
    melt(hypot(hypot(ax - 0.75, v - 0.54) - 0.21, n - 0.46) - 0.045, 0.03, GEAR);
  }
};

// Primal Hunter: a green crocodile pulled over the head, its jaws wide open round the dog's dark face, with teeth all
// along the edge, nostrils, bone spikes and yellow eyes. Spikes on the cups and the shoulders.
const PRIMAL_JAW = [-0.6, 0.4, 0.12, 0.4, 0.32, 0.31, 0.5, 0.12, 0.62, -0.14, 0.66, -0.42, 0.8, -0.46, 0.98, -0.1, 1.05, 1.3, -0.6, 1.3];
const PRIMAL_TEETH = [[0.08, 0.41, 0.07, 0.22], [0.23, 0.37, 0.2, 0.2], [0.36, 0.28, 0.3, 0.09], [0.47, 0.17, 0.38, 0], [0.55, 0.02, 0.44, -0.12], [0.61, -0.14, 0.49, -0.24]];
const PRIMAL_SPIKES = [[0, 0.76, 0.72, 0, 1.15, 0.94, 0.14], [0.36, 0.86, 0.4, 0.46, 1.14, 0.5, 0.1], [0.34, 0.42, 0.68, 0.33, 0.52, 0.96, 0.07], [0.82, 0.16, 0.36, 1.0, 0.24, 0.62, 0.09]];
const primalhunter = (x, v, n, ax, h) => {
  if (n > 0) tint(max(-0.1 - v, 0), FUR, MARK);
  beard(x, v, 0.72, HAIR);
  if (n > 0.2 && v > -0.3 && v < 0.5) carve(egg(ax - 0.12, v - 0.16, n - 0.76, 0.34, 0.24, 0.22), 0.08, MARK);
  if (ax > 0.7) {
    const r = hypot(v - 0.1, n - 0.04), q = hypot(v + 0.66, n - 0.06);
    add(max(hypot(ax - 1.04, r - 0.25) - 0.05, 0), TRIM);
    add(limb(ax, v, n, 1.0, 0.1, 0.04, 1.23, 0.1, 0.08, 0.15, 0.012), TRIM);
    add(smax(q - 0.22, abs(ax - 0.98) - 0.07, 0.05), PAD); add(limb(ax, v, n, 1.0, -0.66, 0.06, 1.22, -0.68, 0.1, 0.13, 0.012), TRIM);
  }
  if (n > 0.3 && v < -0.1 && v > -0.75) add(limb(ax, v, n, 0.36, -0.56, 0.66, 0.44, -0.26, 0.82, 0.08, 0.012), TRIM);
  if (above(h, 0.72)) return;
  const e = poly(ax, v, PRIMAL_JAW);
  if (h < 0.5) {
    const s = min(h, jowl(x, v, n)), g = sin(x * 27 + 2 * v) * sin(v * 27);
    add(smax(s - 0.13 - 0.02 * g, e, 0.06) * 0.8, GEAR);
    if (n > 0) {
      melt(hypot(e - 0.03, s - 0.12) - 0.06, 0.04, GEAR);
      add(hypot(e + 0.0, s - 0.03) - 0.05, TONGUE);
    }
    tint(g + 0.45, GEAR, EXTRA);
  }
  if (n < -0.1 || v < -0.4) return;
  if (v > 0.3) {
    melt(egg(x, v - 0.6, n - 0.64, 0.4, 0.24, 0.26), 0.12, GEAR);
    melt(ball(ax - 0.21, v - 0.58, n - 0.87, 0.14), 0.04, GEAR);
    carve(ball(ax - 0.22, v - 0.57, n - 1.0, 0.075), 0.03, MARK);
  }
  if (ax > 0.3 && v > 0.1) {
    melt(ball(ax - 0.68, v - 0.56, n - 0.38, 0.3), 0.08, GEAR);
    add(ball(ax - 0.71, v - 0.48, n - 0.48, 0.24), EYE);
    paint(max(hypot((ax - 0.72) * 2.8, v - 0.48) - 0.17, 0.5 - n), IRIS);
    melt(limb(ax, v, n, 0.44, 0.52, 0.66, 0.9, 0.74, 0.5, 0.08, 0.07), 0.04, GEAR);
  }
  if (max(abs(e) - 0.28, abs(h - 0.17) - 0.1) < dist()) for (const [a, b, c, d] of PRIMAL_TEETH) add(limb(ax, v, h, a, b, 0.15, c, d, 0.2, 0.062, 0.01), TOOTH);
  for (const [a, b, c, d, f, g, r] of PRIMAL_SPIKES) add(limb(ax, v, n, a, b, c, d, f, g, r, 0.012), HORN);
};

// Husk: a cone of straw, tied to a knot at its point, sits askew on the nose, with a rope for a brim and a blue feather
// under it. Mats and husks hang down behind and at both sides, a small golden skull with a red tassel from the right.
const HUSK_HAT = frame(0.02, 0.3, 0.38, -0.2, 0.86, 0.46);
const HUSK_FEATHER = leafy(0.06, -0.1, 1.04, 0.84, 0.26, 0.8, 0.12, 0.05);
const husk = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.26, 0.2, EXTRA); cup(ax, v, n, 0.12, 0.06, EXTRA);
  if (v > 0.35 && n > -0.02) tint(1.02 - ax * 0.62 - v * 0.78 + 0.1, 0, MARK);
  // A comb of pale teeth on the chin, and the bow on the collar.
  if (n > 0.3 && v < -0.45) {
    if (ax < 0.3) { add(box(x, v + 0.7, n - 0.66, 0.19, 0.13, 0.08, 0.05), EXTRA); for (let i = -1.5; i < 2; i++) add(limb(x, v, n, i * 0.095, -0.62, 0.74, i * 0.095, -0.8, 0.74, 0.034), HORN); }
    add(min(limb(ax, v, n, 0.03, -0.9, 0.58, 0.26, -0.82, 0.54, 0.05, 0.1), limb(ax, v, n, 0.03, -0.92, 0.58, 0.16, -1.12, 0.52, 0.05, 0.06)), HAIR); add(ball(x, v + 0.9, n - 0.6, 0.08), TRIM);
  }
  if (h < 0.55 || ax > 0.4) {
    const s = min(h, jowl(x, v, n));
    // The mat over the back of the head: woven, with a stepped edge.
    if (v > 0) { const c = round(x / 0.13), k = v + 0.5 * (0.6 - n); add(smax(h - 0.15 - 0.022 * abs(sin(k * 24 + (c & 1) * PI / 2)), max(0.24 - v, 0), 0.05) * 0.8, HAIR); tint(0.022 - abs(x - c * 0.13) > 0 ? -1 : abs(sin(k * 24 + (c & 1) * PI / 2)) - 0.25, HAIR, GEAR); }
    // Husks at the sides, two rows of them, every one a curved rib.
    if (ax > 0.4 && v > -0.8) for (const [r0, up, turn] of [[0.98, 0.11, 0], [0.76, 0.2, 0.12]]) {
      const r = hypot(ax * 0.98, v - 0.02), a = atan2(v - 0.02, ax) + turn;
      add(smax(s - up - 0.035 * abs(sin(a * 9)), max(r - r0, r0 - 0.3 - r, abs(a) - 0.9), 0.05) * 0.8, r0 > 0.9 ? HAIR : HORN);
    }
  }
  into(HUSK_HAT, x, v, n);
  const r = hypot(P, Q), a = atan2(P, Q);
  if (r < 1 && T > -0.4) {
    add(smax((r - 0.7 + 0.86 * T + 0.03 * min(1, r * 2.5) * sin(a * 22)) * 0.7, -T - 0.05, 0.04), GEAR);
    add(hypot(r - 0.7, T) - 0.065 - 0.014 * sin(a * 24 + 6 * T), TRIM);
    add(hypot(r - 0.74, T + 0.1) - 0.065, VISOR); tint(sin(a * 7) - 0.75, VISOR, GEM);
    add(hypot(r - 0.08, T - 0.68) - 0.05, TRIM); add(egg(P, Q, T - 0.79, 0.14, 0.14, 0.1) + 0.03 * sin(a * 5), GEAR);
  }
  if (n < 0.3 || v > 0.7) return;
  const f = leaf(x, v, n, HUSK_FEATHER); if (f < 0.2) { add(f, GEM); paint(max(f - 0.01, abs(P) - 0.02, 0.2 - Q - 0.18), VISOR); }
  if (x > 0.1 && v < 0.2) {
    add(box(x - 0.42, v - 0.02, n - 0.74, 0.13, 0.12, 0.07, 0.03), HAIR);
    add(egg(x - 0.46, v + 0.2, n - 0.8, 0.13, 0.13, 0.12), TRIM); add(box(x - 0.45, v + 0.32, n - 0.83, 0.07, 0.05, 0.06, 0.03), TRIM);
    carve(ball(abs(x - 0.46) - 0.055, v + 0.2, n - 0.91, 0.04), 0.02, EXTRA);
    add(limb(x, v, n, 0.44, -0.38, 0.82, 0.38, -0.6, 0.78, 0.045, 0.12) + 0.012 * sin(x * 60), TONGUE);
  }
};

// Saint Giong: an iron helmet with a high point and a green stone in it, cut out round furious eyes under brows of red fire.
// Bamboo leaves stick out of it on the right, fiery flowers behind, a copper spike on top.
const GIONG_EDGE = [-0.6, 1.12, 0, 1.12, 0.12, 0.94, 0.3, 0.76, 0.4, 0.78, 0.5, 0.92, 0.54, 0.7, 0.76, 0.52, 0.86, 0.2, 0.84, -0.2, 0.72, -0.36, 0.62, -0.58, 0.54, -0.34, 0.5, -0.2, 0.56, -0.06, 0.66, 0.02, 0.68, 0.16, 0.58, 0.3, 0.32, 0.36, 0.14, 0.3, 0, 0.24, -0.6, 0.24];
const GIONG_LEAF = [[0.42, 0.7, 0.5, 0.36, 1.12, 0.52], [0.5, 0.66, 0.48, 0.58, 1.1, 0.5], [0.56, 0.6, 0.48, 0.8, 1.02, 0.46], [0.6, 0.5, 0.46, 0.98, 0.86, 0.44], [0.62, 0.4, 0.46, 1.08, 0.66, 0.44], [0.62, 0.3, 0.46, 1.1, 0.44, 0.46], [-0.78, -0.3, 0.42, -1.0, 0.06, 0.4], [-0.78, -0.34, 0.42, -1.06, -0.18, 0.4]].map((l) => leafy(...l, 0.085, 0.035));
const GIONG_FLOWER = [[0.7, 0.72, 0.12, 0.17], [0.52, 0.86, 0.1, 0.16], [0.84, 0.88, 0.1, 0.12], [0.66, 0.98, 0.1, 0.1]];
const saintgiong = (x, v, n, ax, h) => {
  if (n > 0.3 && v < 0) { tint(line(x, v, 0.52, -0.12, 0.34, -0.5, 0.07) + 0.03 * sin(v * 23), FUR, MARK); tint(line(x, v, 0.3, -0.5, 0.0, -0.84, 0.08) + 0.03 * sin(v * 19), FUR, MARK); }
  beard(x, v, 0.8, HAIR);
  if (v > 0.35) {
    add(limb(x, v, n, 0.08, 0.8, 0.1, 0.1, 1.23, 0.1, 0.17, 0.012), HORN);
    if (hypot(ax - 0.68, v - 0.84, n - 0.1) - 0.36 < dist()) for (const [a, b, c, r] of GIONG_FLOWER) add(ball(ax - a, v - b, n - c, r) - 0.03 * sin(ax * 30) * sin(v * 30) * sin(n * 30 + 1), GEM);
  }
  if (above(h, 0.5)) return;
  for (const o of GIONG_LEAF) { const d = leaf(x, v, n, o); if (d < 9) add(d - 0.02 * smooth(0.05, 0, abs(P)), EXTRA); }
  if (above(h, 0.3)) return;
  // The iron cap goes on over the back of the head.
  add(smax(h - 0.08, max(0.45 - v, n - 0.4), 0.05), GEAR);
  const e = poly(ax, v, GIONG_EDGE), s = min(h, jowl(x, v, n) + 0.02);
  add(plate(e, s, -0.05, 0.16, 0.04) * 0.9, GEAR);
  if (n > 0) {
    add(hypot(e, s - 0.14) - 0.032, TRIM);
    melt(smax(hypot(ax - 0.7, v + 0.16, s - 0.1) - 0.17, -0.05 - s, 0.03), 0.02, GEAR);
    // The stone in its copper sun.
    if (v > 0.3) { const p = hypot(x, v - 0.64); add(plate(p - 0.23 + 0.04 * sin(atan2(x, v - 0.64) * 11), h, 0.1, 0.2), TRIM); add(egg(x, v - 0.64, h - 0.19, 0.15, 0.14, 0.09), VISOR); }
    // Brows of fire.
    if (v < 0.6 && v > 0) add(limb(ax, v, h, 0.08, 0.17, 0.12, 0.52, 0.34, 0.12, 0.085, 0.07) - 0.022 * sin(ax * 32) * sin(v * 32), TONGUE);
  }
};

// Moon Keeper: a white and lilac rabbit lies on its belly over the dog's head, long ears up, its face hidden. A golden and a red
// ribbon cross on its back; from two woolly lilac shoulders, the left one much bigger, its arms hang down on both sides of
// the dog's nose, pads to the front, the right one in a red cuff. More gold is wound round the dog's own sleeves.
const KEEPER_GOLD = supple([-0.95, 0.34, 0.3, 0.08, -0.7, 0.48, 0.46, 0.11, -0.34, 0.42, 0.42, 0.11, -0.02, 0.3, 0.48, 0.135, 0.24, 0.4, 0.42, 0.12, 0.54, 0.58, 0.42, 0.11, 0.84, 0.56, 0.3, 0.08]);
const KEEPER_RED = supple([-0.66, 0.56, 0.32, 0.08, -0.38, 0.65, 0.36, 0.11, -0.1, 0.52, 0.36, 0.11, 0.06, 0.28, 0.32, 0.11, 0.22, 0.08, 0.36, 0.115, 0.42, -0.02, 0.44, 0.11, 0.6, 0.04, 0.56, 0.1]);
const KEEPER_TUFT = [[0.05, 0.96, 0.64, 0.04, 0.18, 0.86, 0.76, 0.09, 0.27, 0.67, 0.8, 0.1, 0.24, 0.48, 0.76, 0.05]].map((t) => supple(t, 2));
const KEEPER_EAR = [frame(-0.31, 0.84, 0.64, -0.1, 0.8, -0.24), frame(0.31, 0.85, 0.64, 0.07, 0.8, -0.24)];
/** A paw that hangs down and shows its pads: a big one over four small ones. */
const keeperPaw = (p, q, m) => {
  add(egg(p, q, m, 0.18, 0.21, 0.14), TONGUE);
  if (m > 0) { add(egg(p, q - 0.05, m - 0.12, 0.095, 0.07, 0.05), MARK); add(egg(abs(p) - 0.048, q + 0.09, m - 0.11, 0.04, 0.06, 0.04), MARK); add(egg(abs(p) - 0.132, q + 0.04, m - 0.08, 0.036, 0.055, 0.045), MARK); }
};
const moonkeeper = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.26, 0.18, EXTRA);
  // Two loops of gold round each sleeve.
  if (v < -0.2 && ax > 0.3) {
    const s = egg(ax - 0.72, v + 0.72, n + 0.04, 0.33, 0.42, 0.34), t = (0.72 - ax) * 0.8 - (v + 0.72) * 0.6;
    if (s < 0.2) add(smax(abs(abs(t + 0.02 + 0.1 * sin(n * 5)) - 0.15) - 0.06, abs(s) - 0.055, 0.04) * 0.8, TRIM);
  }
  if (above(h, 0.62)) return;
  if (v > 0.2) {
    for (const o of KEEPER_EAR) {
      into(o, x, v, n);
      const d = egg(P, T, Q, 0.18 - 0.08 * T, 0.43, 0.12) * 0.9;
      if (d < 0.2) { add(d, HAIR); carve(egg(P, T - 0.05, Q - 0.14, 0.115, 0.33, 0.09), 0.03, GEM); paint(max(0.16 - T, d - 0.02), GEM); }
    }
    add(egg(x, v - 0.68, n - 0.66, 0.25, 0.28, 0.24), HAIR);
    for (const t of KEEPER_TUFT) add(lock(ax, v, n, t, 0.02), GEAR);
  }
  if (h < 0.7) {
    // Its body, then the wool on its shoulders.
    add(smax(h - 0.16, max(-0.1 + 0.03 * sin(x * 9) - v, v - 0.62, -0.1 - n), 0.12) * 0.9, HAIR);
    const g = 0.026 * sin(x * 15 + 3 * sin(v * 8)) * cos(v * 15 - x * 5);
    add((egg(x + 0.68, v - 0.02, n - 0.54, 0.4, 0.42, 0.38) - g) * 0.9, GEAR);
    add((egg(x - 0.74, v - 0.3, n - 0.48, 0.3, 0.29, 0.3) - g) * 0.9, GEAR);
    // The ribbons are flat: the height counts for more than the width.
    if (v > -0.3 && h > 0) { add(lock(x, v, h * 1.5, KEEPER_RED, 0.008, 2) * 0.67, HORN); add(lock(x, v, h * 1.5, KEEPER_GOLD, 0.008, 2) * 0.67, TRIM); }
  }
  if (n < 0.2 || v > 0.6 || v < -0.95) return;
  add(limb(x, v, n, -0.43, -0.06, 0.88, -0.42, -0.44, 0.88, 0.145, 0.13), HAIR); keeperPaw(x + 0.42, v + 0.6, n - 0.88);
  add(limb(x, v, n, 0.64, 0.2, 0.74, 0.6, -0.22, 0.84, 0.15, 0.13), HAIR); keeperPaw(x - 0.59, v + 0.38, n - 0.84);
  add(smax(hypot(x - 0.62, n - 0.78) - 0.2, abs(v - 0.05 - 0.1 * (x - 0.62)) - 0.1, 0.05), HORN);
};

// Fortune Carp: a painted carp lies across the head, its face with the goggle eyes on the right, its scales over the
// forehead, the tail in four green and red leaves on the left, the red fin on top.
const CARP_FIN = [-0.72, 0.58, -0.64, 0.86, -0.44, 0.94, -0.3, 1.1, -0.06, 1.07, 0.12, 1.18, 0.42, 1.2, 0.37, 1.0, 0.34, 0.8, 0.0, 0.8, -0.3, 0.74, -0.5, 0.62];
const CARP_TAIL = [leafy(-0.6, 0.36, 0.36, -1.06, 1.06, 0.36, 0.17, 0.05), leafy(-0.64, 0.3, 0.42, -1.18, 0.4, 0.4, 0.15, 0.05), leafy(-0.62, 0.22, 0.5, -1.12, -0.16, 0.46, 0.15, 0.05), leafy(-0.5, 0.14, 0.66, -0.66, -0.42, 0.66, 0.13, 0.05)];
const CARP_WHISK = supple([0.3, -0.42, 0.82, 0.05, 0.46, -0.52, 0.78, 0.09, 0.62, -0.46, 0.72, 0.11, 0.66, -0.3, 0.72, 0.12, 0.8, -0.2, 0.62, 0.04]);
/** Rings painted on an eye, from the outside in. */
const CARP_RINGS = [[0.3, GEAR], [0.26, TOOTH], [0.22, GEAR], [0.17, MARK], [0.085, NOSE]];
const fortunecarp = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.2, 0.12, NOSE);
  beard(x, v, 0.88, MARK); tint(disc(x, v + 0.74, 0.2, 0.2) + 0.03 * sin(x * 40), FUR, EXTRA);
  if (n > 0.3) tint(line(ax, v, 0.1, -0.13, 0.46, -0.28, 0.06), FUR, TOOTH);
  if (v < -0.35 && ax > 0.4) { const s = egg(ax - 0.72, v + 0.72, n + 0.04, 0.36, 0.45, 0.37); if (s < 0) { const c = sin(ax * 17 + v * 9) * sin(v * 17 - n * 9); tint(0.3 - c, SUIT, TOOTH); tint(0.55 - c, SUIT, EXTRA); } }
  if (above(h, 0.7)) return;
  for (const o of CARP_TAIL) { const d = leaf(x, v, n, o); if (d < dist()) { const e = hypot(T, abs(P) + o.R - o.w) - o.R; add(d, EXTRA); paint(e + 0.045, TOOTH); paint(e + 0.06, GEAR); paint(max(e + 0.06, abs(P) - 0.012), TOOTH); } }
  if (v < -0.6) return;
  if (v > 0.45 && n > -0.1) { const d = poly(x, v, CARP_FIN), m = smax(d, abs(n - 0.62 + 0.5 * (v - 0.6)) - 0.06, 0.03) * 0.9; if (m < dist()) { add(m, TONGUE); paint(max(d + 0.03, abs(sin(atan2(x + 0.1, v - 0.1) * 14)) - 0.25), TOOTH); } }
  if (above(h, 0.52)) return;
  // The body, with scales on the left and the red face on the right.
  const lip = 0.1 + 0.08 * cos(x * 5), b = h - 0.13;
  if (b < 0.25) {
    add(smax(b, max(lip - v, 0), 0.06), GEAR);
    if (b < 0.05 && x < 0.34 + 0.2 * (v - 0.4)) {
      const up = 0.14 + 0.85 * atan2(v - 0.14, n - 0.02), j = round((up - 0.1) / 0.22), p = x / 0.32 + (j & 1) * 0.5, u = (p - round(p)) * 0.32, w = up - 0.1 - j * 0.22;
      paint(hypot(u, w) - 0.135, TOOTH); paint(hypot(u - 0.025, w) - 0.12, MARK); paint(hypot(u - 0.07, w) - 0.09, (round(p) + j) & 1 ? EXTRA : GEAR);
    }
    if (x > 0.4 && v > 0.55) tint(min(abs(x - 0.56 - 0.3 * (v - 0.6)) - 0.03, abs(x - 0.68 - 0.3 * (v - 0.6)) - 0.025), GEAR, TOOTH);
  }
  if (x < 0 || v > 1) return;
  melt(egg(x - 0.6, v - 0.24, n - 0.42, 0.42, 0.4, 0.4), 0.06, GEAR);
  tint(abs(v - 0.02 - 0.2 * (x - 0.6)) - 0.05, GEAR, EXTRA);
  add(limb(x, v, n, 0.44, -0.14, 0.78, 0.94, -0.02, 0.5, 0.08, 0.09), MARK); carve(max(line(x, v, 0.4, -0.13, 1.1, 0.02, 0.012), 0.5 - n), 0.03);
  const r = hypot(x - 0.5, v - 0.3); add(egg(x - 0.5, v - 0.3, n - 0.62, 0.32, 0.32, 0.24), GEAR); if (n > 0.62) for (const [a, m] of CARP_RINGS) paint(r - a, m);
  const q = hypot(v - 0.52, n - 0.36); add(egg(x - 0.92, v - 0.52, n - 0.36, 0.2, 0.22, 0.22), GEAR); if (x > 0.94) for (const [a, m] of CARP_RINGS) paint(q - a * 0.76, m);
  add(lock(x, v, n, CARP_WHISK, 0), EXTRA); tint(sin(x * 40 - v * 20) - 0.4, EXTRA, x > 0.5 && v < -0.2 && v > -0.44 ? TOOTH : EXTRA);
};

// Moonsnack: a yellow paper lantern for a hat, with red straps, a white lid with a ring, and two black smiles for eyes. A
// mooncake as big as half the face hangs over the right cheek, over red cloth.
const SNACK_LAMP = frame(0, 0.36, 0.12, 0, 0.9, 0.42), SNACK_CAKE = frame(0.64, -0.2, 0.6, 0.36, -0.04, 0.93);
const moonsnack = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.27 + 0.03 * cos(atan2(v - 0.1, n - 0.04) * 10), 0, MARK); cup(ax, v, n, 0.2, 0.15, NOSE); cup(ax, v, n, 0.1, 0.05, TONGUE);
  beard(x, v, 0.76, LID); if (n > 0.3) tint(line(ax, v, 0.1, -0.14, 0.46, -0.28, 0.08), FUR, MUZZLE);
  if (v < -0.3) {
    const g = 0.016 * sin(x * 25 + v * 18);
    add(egg(x - 0.72, v + 0.74, n - 0.3, 0.3, 0.3, 0.22) - g, TONGUE); add(egg(x - 0.34, v + 0.66, n - 0.6, 0.2, 0.12, 0.14) - g, TONGUE);
    add(egg(x + 0.9, v + 0.5, n - 0.26, 0.14, 0.2, 0.16) - g, TONGUE);
    const a = atan2(v + 1.0, x + 0.04), r = hypot(x + 0.04, v + 1.0); add(smax(r - 0.15 - 0.06 * cos(a * 5), abs(n - 0.42) - 0.07, 0.04) * 0.8, TONGUE); add(ball(x + 0.04, v + 1.0, n - 0.5, 0.06), TRIM);
  }
  if (n > 0.6 && v < 0) add(egg(x, v + 0.2 - 0.2 * ax, n - 0.84, 0.17, 0.1, 0.09), NOSE);
  into(SNACK_LAMP, x, v, n);
  let r = hypot(P, Q), a = atan2(P, Q);
  if (T > -0.8 && r < 1.4) {
    const s = egg(P, Q, T, 0.9, 0.86, 0.76), low = 0.02 + 0.045 * sin(x * 17 + 1) - 0.19 * smooth(0.2, 0.7, ax);
    if (s < 0.3) {
      add(smax(s + 0.02 * sin(T * 36 + 0.8 * sin(a * 3)), (low - v) * 0.8, 0.06) * 0.85, GEAR);
      const w = PI / 3, b = r * sin(a - w * (round(a / w - 0.5) + 0.5));
      add(max(hypot(max(abs(b) - 0.035, 0), s - 0.02) - 0.03, low - v - 0.04, T - 0.7), TRIM);
      if (n > 0.3 && v < 0.5) { const p = ax - 0.36, q = v - 0.14, l = hypot(p, q); add(max(hypot(l - 0.13, s - 0.03) - 0.042, -q - 0.01), IRIS); }
    }
    add(smax(r - 0.38, abs(T - 0.76 + 0.16 * r) - 0.035, 0.03), TOOTH); paint(max(0.33 - r, 0.6 - T), TRIM); if (T > 0.7) paint(abs(r - 0.24) - 0.015, IRIS);
    add(egg(P, Q, T - 0.78, 0.13, 0.13, 0.08), HORN); add(hypot(hypot(P, T - 0.9) - 0.09, Q) - 0.035, HORN);
  }
  if (x < 0 || v > 0.4 || v < -0.8) return;
  into(SNACK_CAKE, x, v, n); r = hypot(P, Q); a = atan2(P, Q);
  if (r > 0.7 || abs(T) > 0.5) return;
  add(smax(r - 0.41 - 0.04 * abs(cos(a * 8)), abs(T - 0.02) - 0.15, 0.06), EXTRA);
  if (T > 0.05) {
    // The mark baked into it: a ring, a cross, and a hook in every quarter.
    const p = abs(P + Q) * 0.707, q = abs(P - Q) * 0.707, hi = max(p, q), lo = min(p, q);
    const d = min(abs(r - 0.34), r < 0.34 ? min(lo, max(abs(hi - 0.21), lo - 0.17), max(abs(lo - 0.12), abs(hi - 0.17) - 0.04)) : 9) - 0.024;
    carve(max(d, 0.12 - T), 0.02, HAIR);
  }
};

// Sussy Student: a black bob with a straight fringe and a white hair clip. Wide round eyes with pinprick pupils, white
// jowls with a pink heart on them.
const SUSSY_FACE = [-0.6, 0.4, 0, 0.4, 0.3, 0.38, 0.54, 0.32, 0.64, 0.24, 0.64, -0.2, 0.58, -0.46, 0.98, -0.52, 1.1, 0, 1.1, 1.2, -0.6, 1.2];
const sussystudent = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.25, 0.2, TRIM); if (ax > 0.98) tint(max(abs(n - 0.04) - 0.035, abs(v - 0.1) - 0.16), PAD, EXTRA);
  if (v > 0.3 && n > -0.1) { const d = poly(ax, v, [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3]); tint(d + 0.12, 0, HORN); tint(v < 0.5 ? 1 : d - 0.1, 0, FUR); }
  if (v < -0.3) { tint(v + 0.44 + 0.03 * sin(x * 40), FUR, HAIR); if (n > 0.2) { const p = abs(x - 0.24), q = v + 0.72; tint(max(hypot(p - 0.042, q - 0.03) - 0.055, -9), HAIR, TONGUE); tint(max(p + abs(q) * 0.9 - 0.085, q - 0.02), HAIR, TONGUE); } }
  if (n > 0.2 && v > -0.3 && v < 0.5) {
    const p = ax - 0.37, q = v - 0.07, r = hypot(p, q);
    carve(egg(p, q, n - 0.72, 0.27, 0.27, 0.14), 0.04, LID);
    add(egg(p, q, n - 0.5, 0.235, 0.235, 0.2), EYE);
    add(hypot(r - 0.235, n - 0.6 + 0.3 * p) - 0.03, LID);
    paint(max(hypot(x - 0.37 * sign(x) - 0.03, q + 0.02) - 0.04, 0.5 - n), IRIS);
  }
  const s = min(h, jowl(x, v, n) + 0.03);
  if (s > 0.35 || v < -0.7) return;
  // The fringe hangs in seven locks with a crease between them, the sides in three.
  const e = poly(ax, v, SUSSY_FACE), front = smooth(0.0, 0.25, n), c = v > 0.2 && ax < 0.62 ? abs(sin((x * (1.35 - 0.5 * v)) * 9.4 + 0.4)) : abs(sin(n * 9 + 0.8));
  add(smax(s - 0.13 + 0.03 * front * (1 - c) ** 3, e - 0.02 * c, 0.05) * 0.85, GEAR);
  if (n > 0.2 && x > 0.3 && v > 0.2) {
    add(plate(max(abs(x - 0.52 - 0.2 * (v - 0.5)) - 0.05, abs(v - 0.44) - 0.12), h, 0.1, 0.18, 0.02), TOOTH);
    add(plate(max(abs(x - 0.64 - 0.2 * (v - 0.5)) - 0.03, abs(v - 0.44) - 0.12), h, 0.1, 0.18, 0.02), TOOTH);
    if (h < 0.18) { const q = v - 0.7 + 0.35 * (x - 0.5), p = x - 0.46; tint(max(abs(abs(q) - 0.035) - 0.014, abs(p) - 0.05), GEAR, GEM); tint(max(hypot(abs(p - 0.14) - 0.04, max(-q - 0.03, 0)) - 0.015, abs(q) - 0.05), GEAR, GEM); }
  }
};

// Voidfang: the skull of a small beast for a mask, two great holes for eyes, points at its upper corners, a crack over the right
// one. A mane of black flames stands round it.
const VOID_BONE = [-0.6, 0.72, 0, 0.72, 0.22, 0.7, 0.4, 0.74, 0.6, 0.6, 0.68, 0.36, 0.7, 0.14, 0.84, 0.0, 0.7, -0.08, 0.74, -0.24, 0.5, -0.24, 0.3, -0.12, 0.16, -0.08, 0, 0.02, -0.6, 0.02];
const VOID_HAIR = [
  [0.02, 0.62, 0.5, 0.16, -0.04, 0.88, 0.44, 0.19, 0.06, 1.08, 0.32, 0.12, 0.22, 1.24, 0.24, 0.015], [-0.18, 0.66, 0.44, 0.16, -0.3, 0.9, 0.32, 0.16, -0.26, 1.16, 0.22, 0.015], [0.3, 0.64, 0.44, 0.16, 0.46, 0.86, 0.32, 0.15, 0.52, 1.14, 0.2, 0.015],
  [-0.4, 0.6, 0.36, 0.16, -0.6, 0.82, 0.24, 0.15, -0.6, 1.06, 0.14, 0.015], [0.56, 0.56, 0.34, 0.16, 0.76, 0.74, 0.2, 0.15, 0.84, 1.0, 0.12, 0.015],
  [-0.62, 0.42, 0.3, 0.17, -0.86, 0.58, 0.2, 0.13, -0.96, 0.82, 0.16, 0.015], [0.66, 0.42, 0.3, 0.17, 0.9, 0.5, 0.2, 0.13, 1.06, 0.72, 0.16, 0.015],
  [-0.7, 0.2, 0.34, 0.16, -0.92, 0.28, 0.28, 0.11, -1.08, 0.46, 0.26, 0.015], [0.72, 0.2, 0.34, 0.16, 0.94, 0.24, 0.28, 0.11, 1.1, 0.4, 0.26, 0.015],
  [-0.74, 0.0, 0.38, 0.13, -0.92, 0.0, 0.36, 0.09, -1.06, 0.14, 0.36, 0.015], [0.74, 0.0, 0.38, 0.13, 0.92, -0.02, 0.36, 0.09, 1.06, 0.1, 0.36, 0.015],
  [-0.72, -0.16, 0.44, 0.11, -0.88, -0.22, 0.42, 0.08, -1.0, -0.14, 0.42, 0.015], [0.72, -0.16, 0.44, 0.11, 0.88, -0.24, 0.42, 0.08, 1.0, -0.16, 0.42, 0.015],
].map((t) => supple(t, 2));
const voidfang = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.26, 0.22, MARK); if (ax > 0.98) tint(max(abs(n - 0.04) - 0.04, abs(v - 0.1) - 0.17), PAD, MARK);
  if (n > 0.1 && v < -0.1) tint(min(disc(x, v + 0.76, 0.27, 0.2), disc(ax - 0.6, v + 0.46, 0.13, 0.12)) + 0.02 * sin(x * 40), FUR, MARK);
  tint(-0.05 - v, FUR, MARK);
  if (above(h, 0.5)) return;
  if (h < 0.4) add(smax(h - 0.1 - 0.02 * sin(atan2(x, n) * 14 + v * 8), 0.42 - 0.6 * smooth(0.4, 0.8, ax) - v, 0.08) * 0.85, HAIR);
  if (v > -0.45) for (const t of VOID_HAIR) add(lock(x, v, n, t), HAIR);
  if (n < 0 || h > 0.6 || v < -0.4) return;
  const s = min(h, jowl(x, v, n) + 0.02), e = poly(ax, v, VOID_BONE), o = disc(ax - 0.35, v - 0.2, 0.215, 0.235);
  if (o < 0.1) { carve(max(o, -0.2 - h), 0.05, MARK); if (o < 0) paint(0.75 - abs(sin((x - v) * 21 + 2 * sin(v * 14))), HAIR); }
  add(smax(plate(max(e, 0), s, 0, 0.15, 0.05), 0.01 - o, 0.04) * 0.85, GEAR);
  melt(max(hypot(o - 0.05, s - 0.13) - 0.055, e), 0.04, GEAR);
  melt(limb(ax, v, h, 0, 0.62, 0.14, 0.1, 0.1, 0.17, 0.08, 0.06), 0.06, GEAR);
  melt(limb(ax, v, n, 0.4, 0.62, 0.56, 0.58, 1.0, 0.58, 0.13, 0.015), 0.06, GEAR);
  carve(max(min(line(x, v, 0.07, 0.8, 0.12, 0.62, 0.02), line(x, v, 0.12, 0.62, 0.09, 0.52, 0.02), line(x, v, 0.09, 0.52, 0.2, 0.4, 0.016)), 0.06 - h), 0.03, MARK);
};

// Neon Riot: a teal monster mask down over the eyes, with green crosses in its panes and a pink lip full of teeth that
// arches over the dog's pink muzzle. Two horns, a red flower button and a red vent.
const RIOT_LIP = supple([-0.24, 0.0, 0, 0.11, 0, 0.04, 0, 0.115, 0.26, -0.02, 0, 0.11, 0.5, -0.18, 0, 0.105, 0.74, -0.31, 0, 0.1, 0.96, -0.22, 0, 0.07], 2);
const RIOT_PANE = [0.13, 0.2, 0.2, 0.38, 0.54, 0.46, 0.8, 0.32, 0.82, 0.06, 0.68, -0.14, 0.44, -0.02, 0.26, 0.12];
const riotLip = (ax) => 0.02 - 0.34 * smooth(0.05, 0.75, ax);
const neonriot = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.23, 0, MARK); if (ax > 0.98) tint(max(abs(n - 0.04) - 0.04, abs(v - 0.1) - 0.16), MARK, HORN);
  if (n > 0.3 && v < -0.5) tint(min(line(x, v, -0.14, -0.6, 0.14, -0.84, 0.035), line(x, v, 0.14, -0.6, -0.14, -0.84, 0.035)), FUR, GEAR);
  if (v < -0.3 && ax > 0.5) tint(0.8 - sin(ax * 13 - v * 11), SUIT, GEAR);
  if (v > 0.4) for (const k of [-1, 1]) add(limb(x, v, n, 0.46 * k, 0.72, 0.42, 0.56 * k, 1.2, 0.46, 0.17, 0.012), HORN);
  const s = min(h, jowl(x, v, n) + 0.02);
  if (above(s, 0.3) || v < -0.7) return;
  const lip = riotLip(ax);
  add(smax(s - 0.12, lip - v, 0.05), GEAR);
  if (v > 0.5) add(plate(max(abs(v - 0.7 + 0.2 * ax * ax) - 0.12, ax - 0.36), h, 0.1, 0.16), GEAR);
  if (n < 0) return;
  // The panes in their frames, and the crosses.
  const e = poly(ax, v, RIOT_PANE);
  melt(hypot(e, s - 0.13) - 0.05, 0.03, GEAR); tint(e + 0.02, GEAR, VISOR);
  if (e < 0) { const p = ax - 0.5, q = v - 0.17; add(min(limb(p, q, s, -0.16, 0.13, 0.13, 0.16, -0.13, 0.13, 0.055), limb(p, q, s, -0.14, -0.13, 0.13, 0.14, 0.13, 0.13, 0.055)), GEM); }
  melt(limb(ax, v, s, 0, 0.36, 0.14, 0.52, 0.53, 0.13, 0.07, 0.05), 0.05, GEAR);
  // The lip and its teeth.
  add(lock(ax, v, s - 0.13, RIOT_LIP, 0), TRIM);
  if (max(abs(v - lip + 0.15) - 0.25, abs(s - 0.16) - 0.12) < dist()) for (const [a, l] of [[0.24, 0.17], [0.45, 0.24], [0.66, 0.24], [0.85, 0.17]]) add(limb(ax, v, s, a, riotLip(a) - 0.03, 0.14, a * 0.98, riotLip(a) - 0.05 - l, 0.18, 0.09, 0.012), TOOTH);
  // The button, the vent, and the pale marks.
  if (v > 0.1) {
    const p = x - 0.02, q = v - 0.7, r = hypot(p, q); add(plate(r - 0.15 - 0.012 * cos(atan2(p, q) * 5), h, 0.1, 0.22), TONGUE); carve(max(hypot(abs(p) - 0.05, abs(q) - 0.05) - 0.034, 0.17 - h), 0.02, NOSE);
    const a = x - 0.8, b = v - 0.36, c = hypot(a * 1.25, b); add(max(hypot(c - 0.17, h - 0.15) - 0.05, 0), TONGUE); add(plate(c - 0.15, h, 0, 0.16), HAIR); tint(abs(sin(b * 24)) - 0.5, HAIR, NOSE);
    add(min(limb(x, v, h, 0.36, 0.64, 0.12, 0.5, 0.54, 0.12, 0.035), limb(x, v, h, -0.36, 0.64, 0.12, -0.5, 0.54, 0.12, 0.035)), EXTRA);
  }
};

// Feral Hunger: two beasts in one. On the left shaggy grey fur with a red eye, on the right dark green moss that long brown
// fingers claw into. A horn bound with rope in the middle, a torn ear beside it.
const FERAL_FUR = [
  [-0.02, 0.62, 0.56, 0.12, -0.26, 0.54, 0.6, 0.14, -0.56, 0.42, 0.52, 0.15, -0.8, 0.2, 0.42, 0.03], [-0.5, 0.62, 0.36, 0.17, -0.76, 0.5, 0.32, 0.17, -0.92, 0.18, 0.36, 0.13, -1.08, -0.12, 0.36, 0.02], [-0.56, 0.3, 0.5, 0.15, -0.74, 0.08, 0.48, 0.15, -0.86, -0.18, 0.46, 0.12, -1.04, -0.42, 0.44, 0.02],
  [-0.48, 0.06, 0.62, 0.11, -0.62, -0.1, 0.6, 0.13, -0.74, -0.28, 0.54, 0.1, -0.86, -0.54, 0.5, 0.02], [-0.36, -0.02, 0.68, 0.08, -0.46, -0.14, 0.7, 0.1, -0.54, -0.3, 0.68, 0.08, -0.64, -0.5, 0.62, 0.02],
].map((t) => supple(t, 2));
const FERAL_EAR = [[0.22, 0.6, 0.5, 0.17, 0.26, 0.9, 0.48, 0.19, 0.38, 1.25, 0.42, 0.015], [0.42, 0.6, 0.46, 0.17, 0.54, 0.86, 0.42, 0.17, 0.6, 1.18, 0.36, 0.015], [0.1, 0.62, 0.48, 0.1, 0.16, 0.78, 0.5, 0.1, 0.2, 0.98, 0.5, 0.015], [0.56, 0.6, 0.34, 0.12, 0.7, 0.74, 0.3, 0.1, 0.76, 0.96, 0.28, 0.015]].map((t) => supple(t, 2));
const FERAL_HORN = supple([-0.12, 0.56, 0.62, 0.14, -0.17, 0.8, 0.64, 0.14, -0.24, 1.0, 0.6, 0.12, -0.24, 1.14, 0.58, 0.08, -0.12, 1.23, 0.56, 0.02]);
const FERAL_HAND = [[1.02, 0.62, 0.2, 0.11, 0.84, 0.56, 0.48, 0.12, 0.6, 0.38, 0.74, 0.11, 0.36, 0.17, 0.86, 0.06], [1.06, 0.14, 0.3, 0.1, 0.86, 0.12, 0.54, 0.11, 0.66, 0.0, 0.74, 0.09, 0.44, -0.12, 0.84, 0.045], [0.92, 0.88, 0.1, 0.11, 0.78, 0.78, 0.36, 0.12, 0.56, 0.62, 0.6, 0.09, 0.4, 0.46, 0.72, 0.04]].map((t) => supple(t, 2));
const feralhunger = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.26, 0.2, MARK);
  if (n > 0.3) { tint(disc(x, v + 0.68, 0.24, 0.18) + 0.03 * sin(x * 40), FUR, GEAR); tint(line(ax, v, 0, -0.42, 0.26, -0.56, 0.05), MUZZLE, TONGUE); }
  if (above(h, 0.6)) return;
  const g = sin(x * 21 + 2 * sin(v * 13)) * sin(v * 23 + 2 * sin(x * 11) + n * 11);
  if (h < 0.4 && v > -0.2) add(smax(h - 0.09 - 0.04 * g, max((x < 0 ? 0.14 : 0.0) - v, 0), 0.06) * 0.7, x < -0.05 ? HAIR : EXTRA);
  if (x < 0.1) for (const t of FERAL_FUR) add(lock(x, v, n, t, 0.022, 3), HAIR);
  if (v > 0.4) {
    add(lock(x, v, n, FERAL_HORN), HORN); add(limb(x, v, n, -0.12, 0.56, 0.62, -0.16, 0.76, 0.64, 0.19, 0.165) + 0.02 * sin((v - 0.3 * x) * 70), TRIM);
    for (const t of FERAL_EAR) add(lock(x, v, n, t, 0.022, 2.5), GEM);
    add(egg(x + 0.54, v - 0.82, n - 0.3, 0.24, 0.14, 0.2) + 0.015 * sin(x * 50), HAIR); if (x < 0 && hypot(x + 0.56, v - 0.97, n - 0.36) - 0.3 < dist()) for (let i = 0; i < 3; i++) add(limb(x, v, n, -0.72 + i * 0.17, 0.88, 0.34, -0.76 + i * 0.19, 1.06, 0.38, 0.05, 0.01), TOOTH);
  }
  if (n < -0.1) return;
  if (x > 0) for (const t of FERAL_HAND) { const d = lock(x, v, n, t, 0); add(d, LID); if (d < 0.2) for (const i of [16, 32]) add(ball(x - t[i], v - t[i + 1], n - t[i + 2] - 0.02, t[i + 3] * 1.25), LID); }
  if (x < 0.1 && v < 0.6) {
    const p = x + 0.3, q = v - 0.2, r = hypot(p, q); carve(ball(p, q, n - 0.78, 0.2), 0.04, IRIS); add(ball(p, q, n - 0.6, 0.18), IRIS);
    add(hypot(r - 0.2, n - 0.7) - 0.05, LID); paint(max(line(p, q, -0.03, -0.09, 0.03, 0.09, 0.03), 0.6 - n), EYE);
  }
  add(ball(x - 0.2, v + 0.0, n - 0.84, 0.08), TOOTH);
};

// True Noblesse: a wig of pink and white curls, a golden crown with blue stones askew on its right half, dark ears with golden rims.
// Blue locks hang over the left eye, the right one glows blue.
const NOBLE_CROWN = frame(0.36, 0.72, 0.4, 0.26, 0.86, 0.42);
const NOBLE_HAIR = [
  [0.1, 0.8, 0.44, 0.16, -0.2, 0.78, 0.5, 0.2, -0.5, 0.58, 0.52, 0.2, -0.68, 0.24, 0.56, 0.17, -0.62, -0.04, 0.64, 0.12, -0.5, -0.02, 0.7, 0.03], [-0.2, 0.86, 0.24, 0.2, -0.6, 0.72, 0.26, 0.23, -0.88, 0.34, 0.32, 0.2, -0.92, -0.04, 0.4, 0.16, -0.78, -0.34, 0.5, 0.12, -0.62, -0.42, 0.6, 0.07, -0.64, -0.3, 0.64, 0.025],
  [0.12, 0.72, 0.56, 0.12, -0.06, 0.58, 0.64, 0.15, -0.32, 0.36, 0.68, 0.13, -0.36, 0.2, 0.74, 0.03], [0.2, 0.66, 0.6, 0.12, 0.16, 0.48, 0.7, 0.12, 0.3, 0.34, 0.72, 0.09, 0.4, 0.36, 0.7, 0.03],
];
const NOBLE_WHITE = [[0.46, 0.66, 0.5, 0.16, 0.62, 0.46, 0.5, 0.17, 0.8, 0.14, 0.44, 0.14, 0.78, -0.18, 0.52, 0.12, 0.6, -0.36, 0.66, 0.1, 0.46, -0.32, 0.72, 0.04], [0.68, 0.7, 0.22, 0.2, 0.88, 0.4, 0.26, 0.17, 0.92, 0.06, 0.34, 0.14, 0.86, -0.26, 0.44, 0.09, 0.74, -0.44, 0.54, 0.03]].map((t) => supple(t, 2));
const NOBLE_PINK = NOBLE_HAIR.map((t) => supple(t, 2));
const NOBLE_BLUE = [[-0.42, 0.24, 0.62, 0.08, -0.46, 0.0, 0.7, 0.09, -0.5, -0.3, 0.7, 0.07, -0.54, -0.46, 0.66, 0.02], [-0.28, 0.22, 0.68, 0.07, -0.32, 0.04, 0.72, 0.08, -0.36, -0.12, 0.74, 0.02]].map((t) => supple(t, 2));
const NOBLE_EAR = leafy(0.8, 0.06, 0.1, 1.12, 1.02, 0.14, 0.24, 0.05);
const truenoblesse = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.27, 0.22, TRIM); cup(ax, v, n, 0.22, 0, GEM);
  if (v < -0.3 && ax > 0.4 && dist() < 0.05) tint(sin((v * 0.9 + 0.4 * ax) * 34 + 1.2 * sin(ax * 9)) - 0.1, SUIT, EXTRA);
  if (n > 0.2 && dist() < 0.05) { tint(disc(x, v + 0.7, 0.28, 0.2) + 0.03 * sin(x * 36), FUR, HAIR); tint(max(disc(x, v + 0.78, 0.07, 0.16), 0), HAIR, GEM); tint(max(disc(x, v + 0.78, 0.07, 0.16), 0), FUR, GEM); if (v > 0.1) tint(abs(sin(atan2(x, v + 0.2) * 16)) - 0.2, FUR, TRIM); }
  if (ax > 0.5 && v > 0) { const d = leaf(ax, v, n, NOBLE_EAR); if (d < 9) { add(d, EXTRA); add(hypot(hypot(T, abs(P) + NOBLE_EAR.R - NOBLE_EAR.w) - NOBLE_EAR.R, Q - 0.03) - 0.035, TRIM); } }
  if (h < 0.4) add(smax(h - 0.09, 0.5 - 0.5 * smooth(0.5, 0.85, ax) - v, 0.08), x < 0.3 ? GEAR : HAIR);
  if (v > -0.6 && !above(h, 0.4)) { for (const t of NOBLE_BLUE) add(lock(x, v, n, t, 0), GEM); for (const t of NOBLE_WHITE) add(lock(x, v, n, t, 0.02), HAIR); for (const t of NOBLE_PINK) add(lock(x, v, n, t, 0.02), GEAR); }
  // The glowing eye with white lashes.
  if (x > 0 && n > 0.2 && v < 0.4 && v > -0.4) {
    add(min(limb(x, v, n, 0.17, 0.08, 0.76, 0.38, 0.23, 0.72, 0.045, 0.065), limb(x, v, n, 0.38, 0.23, 0.72, 0.7, 0.16, 0.6, 0.065, 0.03)), HAIR); for (let i = 0; i < 3; i++) add(limb(x, v, n, 0.38 + i * 0.1, -0.17 + i * 0.03, 0.7 - i * 0.04, 0.44 + i * 0.13, -0.28 + i * 0.04, 0.7 - i * 0.05, 0.034, 0.008), HAIR);
    tint(line(x, v, 0.4, -0.02, 0.4, 0.07, 0.03), IRIS, TOOTH);
  }
  if (v < 0.4) return;
  into(NOBLE_CROWN, x, v, n);
  const r = hypot(P, Q), a = atan2(P, Q), w = PI / 3, b = a - w * round(a / w), R = 0.42 + 0.14 * T;
  if (hypot(r - 0.42, T - 0.2) - 0.52 > dist()) return;
  add(smax(abs(r - R) - 0.04, abs(T - 0.06) - 0.09, 0.03), TRIM); add(hypot(r - R, T + 0.03) - 0.05, TRIM); add(hypot(r - R, T - 0.15) - 0.045, TRIM);
  const p = r * cos(b) - R, q = r * sin(b);
  add(min(limb(p, q, T, 0, 0, 0.14, 0.05, 0, 0.36, 0.06, 0.07), hypot(hypot(abs(q) - 0.09, T - 0.24) - 0.05, p - 0.02) - 0.028), TRIM);
  add(egg(p - 0.08, q, T - 0.35, 0.06, 0.055, 0.075), GEM); add(egg(p - 0.05, q, T - 0.06, 0.05, 0.05, 0.04), GEM);
  for (const [c, d, t, m] of [[-0.12, 0.05, 0.44, 0.13], [0.08, 0.1, 0.52, 0.13], [0.2, -0.04, 0.42, 0.12]]) add(limb(P, Q, T, c * 0.7, d, 0, c, d, t, m, 0.012), LID);
};

export const COSTUMES = {
  juicyorchard: costume('Juicy Orchard', dog(juicyorchard, { eyes: false, wrinkles: false })),
  primalhunter: costume('Primal Hunter', dog(primalhunter, { eyes: false, wrinkles: false })),
  husk: costume('Husk', dog(husk, { eyes: false, wrinkles: false })),
  saintgiong: costume('Saint Giong', dog(saintgiong, { wrinkles: false, eyes: { r: 0.18, up: 0.05, at: 0.36, open: 0.3, slant: 0.45, pupil: 0.075, lid: 0.045 } })),
  moonkeeper: costume('Moon Keeper', dog(moonkeeper, { ears: false, eyes: false, wrinkles: false })),
  fortunecarp: costume('Fortune Carp', dog(fortunecarp, { eyes: false, wrinkles: false })),
  moonsnack: costume('Moonsnack', dog(moonsnack, { eyes: false, wrinkles: false })),
  sussystudent: costume('Sussy Student', dog(sussystudent, { eyes: false, wrinkles: false })),
  voidfang: costume('Voidfang', dog(voidfang, { eyes: false, wrinkles: false })),
  neonriot: costume('Neon Riot', dog(neonriot, { eyes: false, wrinkles: false })),
  feralhunger: costume('Feral Hunger', dog(feralhunger, { eyes: false, wrinkles: false })),
  truenoblesse: costume('True Noblesse', dog(truenoblesse, { ears: false, wrinkles: false, eyes: { one: 1, r: 0.21, up: 0.0, at: 0.4, open: 0.4, slant: 0.2, pupil: 0.12, lid: 0.04 } })),
};
