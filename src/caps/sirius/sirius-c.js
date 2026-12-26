// Costumes of Artkey's Sirius, group c: see sirius.js for the dog under them.

import {
  costume, dog, plate, eyes, BODY, VISOR, FUR, PAD, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, ball, disc, rect, poly, line, egg, limb, smax, smooth, clamp } from '../../render/sdf.js';
import { every } from '../parts.js';

const { abs, max, min, sin, cos, atan2, sqrt } = Math, hypot = (a, b, c = 0) => sqrt(a * a + b * b + c * c);   // much faster than the built-in one

// --- What several of them need ------------------------------------------------------------------------------------------

const near = (x, v, n) => egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58);
const dome = (x, v, up, a, b, c, cv, cn) => cn + (c + up) * sqrt(max(0, 1 - (x / (a + up)) ** 2 - ((v - cv) / (b + up)) ** 2));

/** The height n of the head at (x, v), or of a layer `up` thick on it. */
const over = (x, v, up = 0) => max(dome(x, v, up, 0.84, 0.76, 0.68, 0.14, 0.02), dome(x, v, up, 0.85, 0.6, 0.58, -0.37, 0.13));

/**
 * A smooth arm from the first to the last of the points [x, v, n, radius, ...], drawn towards those between: one bent piece for
 * each of those, laid end to end. `arm` is its distance, or something larger where another thing is nearer anyway.
 */
const bent = (p, size = 4) => {
  const at = (i) => p.slice(i * size, i * size + size), mix = (a, b) => a.map((q, k) => (q + b[k]) / 2), last = p.length / size - 1, out = [], line = [];
  for (let i = 1; i < last; i++) {
    const A = i === 1 ? at(0) : mix(at(i - 1), at(i)), B = at(i), C = i === last - 1 ? at(last) : mix(at(i), at(i + 1));
    const a = B.map((q, k) => q - A[k]), b = A.map((q, k) => q - 2 * B[k] + C[k] + 1e-4 * (k + 1)), dot = (s, t) => s[0] * t[0] + s[1] * t[1] + s[2] * t[2], k = 1 / dot(b, b);
    const M = mix(A, C), R = max(hypot(A[0] - M[0], A[1] - M[1], A[2] - M[2]), hypot(B[0] - M[0], B[1] - M[1], B[2] - M[2])) + max(A[3], B[3], C[3]);
    out.push({ A, a, b, k, kx: k * dot(a, b), aa: 2 * dot(a, a), M, R });
    for (let t = 0; t < 0.99; t += 0.25) line.push(A.map((q, j) => q + 2 * a[j] * t + b[j] * t * t));
  }
  const mid = [0, 1, 2].map((k) => (min(...out.map((s) => s.M[k])) + max(...out.map((s) => s.M[k]))) / 2);
  return { out, line, mid, r: max(...out.map((s) => hypot(s.M[0] - mid[0], s.M[1] - mid[1], s.M[2] - mid[2]) + s.R)) };
};
const off = (X, V, N, { A, a, b }, s) => {
  const u = s < 0 ? 0 : s > 1 ? 1 : s, w = 2 * u, z = u * u, p = X + a[0] * w + b[0] * z, q = V + a[1] * w + b[1] * z, m = N + a[2] * w + b[2] * z;
  return sqrt(p * p + q * q + m * m) - A[3] - a[3] * w - b[3] * z;
};
const beyond = (x, v, n, M, r) => r < 0 || (x - M[0]) ** 2 + (v - M[1]) ** 2 + (n - M[2]) ** 2 > r * r;
/** How far along the piece o, from 0 to 1, the nearest place is. */
const along = (X, V, N, o) => {
  const { a, b, k, kx } = o, ky = k * (o.aa + X * b[0] + V * b[1] + N * b[2]) / 3, p = ky - kx * kx, q = kx * (2 * kx * kx - 3 * ky) + k * (X * a[0] + V * a[1] + N * a[2]), w = q * q + 4 * p * p * p;
  if (w >= 0) { const s = sqrt(w); return clamp(Math.cbrt((s - q) / 2) + Math.cbrt((-s - q) / 2) - kx); }
  const z = sqrt(-p), g = Math.acos(clamp(q / (p * z * 2), -1, 1)) / 3, c = cos(g), one = clamp(2 * c * z - kx), two = clamp((-1.732 * sin(g) - c) * z - kx);
  return off(X, V, N, o, one) < off(X, V, N, o, two) ? one : two;
};
const arm = (x, v, n, t, spare = 0.01) => {
  let d = dist() + spare;
  if (beyond(x, v, n, t.mid, t.r + d)) return 9;
  for (let i = 0; i < t.out.length; i++) {
    const o = t.out[i], { A } = o;
    if (beyond(x, v, n, o.M, o.R + d)) continue;
    const X = A[0] - x, V = A[1] - v, N = A[2] - n;
    d = min(d, off(X, V, N, o, along(X, V, N, o)));
  }
  return d;
};

/**
 * A broad, flat ribbon on the head, folded lengthwise: points [x, v, half its width, height above the brow]. The fold runs near
 * one edge (the left one on the way along it, or the right one if `side` is -1): a narrow face `m` there, a wide face `m2`.
 */
const ribbon = (side, ...list) => Object.assign(bent(list.flatMap(([x, v, w, up]) => [x, v, 0, w, up]), 5), { side });
const lay = (x, v, n, h, t, m, m2) => {
  let d = 0.25, o, u = 0;
  if (beyond(x, v, 0, t.mid, t.r + d)) return;
  for (let i = 0; i < t.out.length; i++) {
    const s = t.out[i];
    if (beyond(x, v, 0, s.M, s.R + d)) continue;
    const X = s.A[0] - x, V = s.A[1] - v, q = along(X, V, 0, s), e = off(X, V, 0, s, q);
    if (e < d) { d = e; o = s; u = q; }
  }
  if (!o) return;
  const { A, a, b } = o, z = u * u, X = A[0] + 2 * a[0] * u + b[0] * z, V = A[1] + 2 * a[1] * u + b[1] * z, w = A[3] + 2 * a[3] * u + b[3] * z, up = A[4] + 2 * a[4] * u + b[4] * z;
  const tx = a[0] + b[0] * u, tv = a[1] + b[1] * u, s = clamp(t.side * (tx * (v - V) - tv * (x - X)) / (sqrt(tx * tx + tv * tv) * max(w, 0.03) + 1e-6), -1, 1);
  // On the crown (x, v) says little about how far off a place is: there n tells it.
  const back = over(X, V, up) - 1.5 * w - 0.08 - n;
  add(smax(max(d, back), max(-0.05 - h, h - up - 0.075 * min(1, w / 0.08) * min((1 + s) / 1.4, (1 - s) / 0.6)), 0.025), s > 0.4 ? m : m2);
};

/** An arm that lies on the head: points [x, v, radius, how much higher than `up`]. */
const laid = (up, ...list) => bent(list.flatMap(([x, v, r, q = 0]) => [x, v, over(x, v, up + q), r]));

/** Below zero under the crease of the mouth: beards. */
const CREASE = [0, -0.44, 0.08, -0.48, 0.18, -0.55, 0.32, -0.55, 0.52, -0.46, 0.7, -0.27, 0.86, -0.02];
const under = (ax, v) => { let i = 0; while (i < 10 && ax > CREASE[i + 2]) i += 2; const t = (ax - CREASE[i]) / (CREASE[i + 2] - CREASE[i]); return (v - CREASE[i + 1] - t * (CREASE[i + 3] - CREASE[i + 1])) * 0.8; };

/** Other colors for what the block has: the cat ears, the cup on one side (or both, side 0), its face with a slot, one shoulder. */
const EARS = [1.02, 1.2, 0.27, 0.86, 0.27, 0.3, 1.02, 0.3], INNER = [0.88, 0.98, 0.46, 0.77, 0.46, 0.4, 0.88, 0.4];
const earsIn = (ax, v, n, h, m, inner) => { if (v < 0.4 || h < 0.02) return; paint(max(poly(ax, v, EARS), -0.4 - n), m); if (inner !== undefined) paint(max(poly(ax, v, INNER), -0.1 - n), inner); };
const cupIn = (x, v, n, side, m) => paint(max(hypot(v - 0.1, n - 0.04) - 0.37, 0.81 - (side ? x * side : abs(x))), m);
const dial = (ax, v, n, m) => { if (ax < 0.98) return; paint(max(hypot(v - 0.1, n - 0.04) - 0.2, 1.0 - ax), m); carve(max(rect(v - 0.1, n - 0.04, 0.13, 0.018), 1.03 - ax), 0.02); };
const sleeve = (ax, v, n) => max(egg(ax - 0.72, v + 0.72, n + 0.04, 0.33, 0.42, 0.34) - 0.03, 0.02 - near(ax, v, n));

/** An eye that is shut: a round lid with a dark, bent line across it, which bends down by `sag`. */
const shut = (x, v, n, at, up, r, sag, m) => {
  const p = x - at, q = v - up;
  if (hypot(p, q) > r * 1.6) return;
  melt(egg(p, q, n - over(at, up) + r * 0.35, r * 1.15, r * 0.8, r * 0.6), 0.06, LID);
  carve(max(abs(q + sag * (1 - (p / r) ** 2)) - 0.022, abs(p) - r, -dist() - 0.05), 0.03, m);
};

// --- The costumes --------------------------------------------------------------------------------------------------------

// KrakenSunk: a visor down to the nose, teal at the left and folded silver at the right, with a red bar across the middle. Broad
// olive ribbons, folded and pointed at the ends, lie over it: an arch that comes down at the left past the edge, one that hangs
// into the middle, hooks at the right. Olive and teal blocks are stacked at the far left, and a band runs between the ears.
const KRAKEN = [
  ribbon(1, [0.12, 0.92, 0.07, 0.14], [0.4, 0.94, 0.11, 0.18], [0.62, 0.78, 0.1, 0.18], [0.48, 0.6, 0.08, 0.2], [0.57, 0.46, 0.045, 0.2], [0.57, 0.29, 0.004, 0.18]),
  ribbon(-1, [-0.1, 0.76, 0.1, 0.14], [-0.5, 0.74, 0.125, 0.17], [-0.7, 0.36, 0.13, 0.2], [-0.64, 0.02, 0.105, 0.22], [-0.36, -0.12, 0.07, 0.24], [-0.44, -0.38, 0.004, 0.27]),
  ribbon(-1, [-0.08, 0.8, 0.12, 0.18], [-0.05, 0.56, 0.135, 0.23], [0.1, 0.27, 0.11, 0.24], [0.4, 0.24, 0.06, 0.24], [0.38, 0.41, 0.004, 0.22]),
  ribbon(1, [-0.32, 0.84, 0.08, 0.22], [-0.02, 0.93, 0.115, 0.27], [0.36, 0.86, 0.115, 0.28], [0.4, 0.62, 0.075, 0.27], [0.3, 0.52, 0.004, 0.24]),
  ribbon(1, [0.98, 0.34, 0.05, 0.12], [0.86, 0.54, 0.065, 0.2], [0.72, 0.42, 0.05, 0.22], [0.67, 0.25, 0.004, 0.2]),
  ribbon(1, [0.42, -0.09, 0.05, 0.22], [0.62, -0.08, 0.085, 0.24], [0.78, 0.12, 0.075, 0.26], [0.5, 0.15, 0.004, 0.25]),
];
const STRIPES = [[-0.6, -0.3, 0.14], [-0.72, -0.28, 0.14], [0.42, -0.3, 0.15], [0.54, -0.29, 0.15], [0.66, -0.27, 0.14], [0.34, -0.8, 0.07], [0.44, -0.77, 0.07], [0.54, -0.73, 0.07]];
// Blocks: [x, v, half as wide, half as high, height, part].
const STACK = [[-0.68, 0.62, 0.085, 0.13, 0.2, HAIR], [-0.83, 0.46, 0.08, 0.055, 0.17, HAIR], [-0.83, 0.345, 0.075, 0.05, 0.14, TOOTH], [-0.83, 0.235, 0.085, 0.05, 0.17, GEM], [-0.8, 0.03, 0.13, 0.14, 0.19, GEAR]];
const HEADBAND = bent([-0.6, 0.82, -0.08, 0.09, 0, 1.17, -0.04, 0.1, 0.6, 0.82, -0.08, 0.09]);
const krakensunk = (x, v, n, ax, h) => {
  if (dist() < 0.05 && v < 0 && near(x, v, n) < 0.03) for (const [a, b, l] of STRIPES) paint(max(abs(x - a - 0.12 * (v - b) - 0.008 * sin(v * 60)) - 0.024, abs(v - b) - l), EXTRA);
  if (v > 0.6) add(arm(x, v, n, HEADBAND), ax < 0.2 ? TRIM : EXTRA);
  if (h > 0.55) { if (h < 0.9) add(h - 0.38, HAIR); return; }
  // The silver half lies in folds round a hollow.
  const silver = x > 0.1 - 0.2 * smooth(0.15, 0.45, v), r = hypot(x - 0.5, (v - 0.3) * 1.1);
  add(plate(max(-0.15 - v, (ax - 0.9) * 0.8, -0.1 - n), h, -0.06, silver ? 0.08 + 0.07 * smooth(0, 0.35, r) + 0.013 * sin(r * 27 + 3 * x) : 0.12, 0.04), silver ? MARK : GEAR);
  if (!silver && h > 0.02) paint(rect(x + 0.24, v - 0.42, 0.3, 0.24, 0.1), VISOR);
  add(plate(rect(x - 0.02, v - 0.08 + 0.04 * x * x, 0.49, 0.085, 0.05), h, 0, 0.23, 0.05), TRIM);
  if (x < -0.4) { for (const [a, b, w, l, up, m] of STACK) add(plate(rect(x - a, v - b, w, l, 0.04), h, -0.05, up, 0.05), m); add(ball(x + 0.83, v - 0.05, h - 0.18, 0.045), TRIM); }
  if (n > -0.3) for (let i = 0; i < KRAKEN.length; i++) lay(x, v, n, h, KRAKEN[i], HAIR, GEM);
};

// Mr. Feeler: a dark metal plate with one enormous eye, small ones and empty sockets on the left; on the right the white arms
// of an octopus with rows of red suckers, which hang down as far as the mouth.
const FEELERS = [
  laid(0.12, [0.3, 0.84, 0.13], [0.5, 0.98, 0.17], [0.78, 0.94, 0.13], [0.94, 1.0, 0.07], [1.0, 1.12, 0.025]),
  laid(0.12, [0.6, 0.66, 0.14], [0.86, 0.7, 0.12], [1.06, 0.66, 0.06], [1.16, 0.74, 0.02]),
  laid(0.2, [0.24, 0.62, 0.16], [0.48, 0.58, 0.2], [0.76, 0.34, 0.17], [0.96, 0.12, 0.09], [1.1, 0.18, 0.025]),
  laid(0.2, [0.2, 0.34, 0.16], [0.42, 0.24, 0.2], [0.68, -0.02, 0.16], [0.86, -0.24, 0.09], [1.0, -0.22, 0.025]),
  laid(0.2, [0.2, 0.1, 0.13], [0.36, -0.08, 0.16], [0.46, -0.34, 0.13], [0.6, -0.52, 0.08], [0.76, -0.5, 0.025]),
  laid(0.16, [0.2, 0.06, 0.11], [-0.08, 0.02, 0.12], [-0.34, -0.1, 0.1], [-0.44, -0.32, 0.03]),
];
// Suckers along the lower edge of each arm, smaller to the tip.
const SUCKERS = FEELERS.map(({ line: t }) => t.slice(1, -2).flatMap(([x, v, n, r], i) => {
  const dx = t[i + 2][0] - t[i][0], dv = t[i + 2][1] - t[i][1], l = (hypot(dx, dv) || 1) * (dx < 0 ? -1 : 1);
  return (i % 2 ? [[0.74, 0.7]] : [[0.74, 0.7], [0.2, 0.98]]).flatMap(([a, b]) => [x + dv / l * r * a, v - dx / l * r * a, n + r * b * 0.92, r * 0.32]);
}));
// The plate, and on it [x, v, size of the ring, its thickness] and what is painted on the eyes: [x, v, size, part].
const PLATE = [-0.95, 0.5, -0.7, 0.9, -0.2, 1.0, 0.2, 1.0, 0.16, 0.2, 0.06, -0.06, -0.3, -0.12, -0.9, -0.14];
const RINGS = [[-0.52, 0.52, 0.35, 0.065], [0.04, 0.78, 0.17, 0.05], [-0.08, 0.36, 0.11, 0.035], [-0.72, 0.02, 0.13, 0.05], [-0.4, 0.05, 0.1, 0.04], [-0.12, 0.57, 0.06, 0.03]];
const PUPILS = [[-0.56, 0.56, 0.17, IRIS], [-0.56, 0.56, 0.1, GEM], [-0.56, 0.55, 0.045, TRIM], [0.02, 0.8, 0.09, IRIS], [0.02, 0.8, 0.04, TRIM], [-0.08, 0.36, 0.05, TRIM]];
const mrfeeler = (x, v, n, ax, h) => {
  if (dist() < 0.05) {
    earsIn(ax, v, n, h, EXTRA);
    cupIn(x, v, n, 1, EXTRA);
    if (x > 0 && sleeve(ax, v, n) < 0) { paint(-1, HAIR); paint(hypot(every(x - 0.75, 5, 0.17), every(v + 0.72, 6, 0.16)) - 0.05, MARK); }
    // White stripes that run up from the crease of the mouth.
    if (v < 0 && near(x, v, n) < 0.03) paint(max(-under(ax, v) + 0.03, abs(((ax - 0.36 + 0.25 * (v + 0.3)) / 0.17 + 9) % 1 - 0.5) * 0.17 - 0.035, 0.3 - ax), TOOTH);
  }
  if (h > 0.75) return;
  if (h > 0.5) add(h - 0.3, GEAR);
  else if (x < 0.6) {
    add(plate(poly(x, v, PLATE), h, -0.06, 0.1, 0.05), GEAR);
    for (const [a, b, R, r] of RINGS) {
      const d = sqrt((x - a) ** 2 + (v - b) ** 2);
      if (d > R + 0.3) continue;
      add(sqrt((d - R) ** 2 + (h - 0.14) ** 2) - r, GEAR);
      if (R === 0.06 || b < 0.1) paint(max(d - R, -h, h - 0.3), TRIM);
    }
    add(egg(x + 0.52, v - 0.52, h - 0.08, 0.33, 0.33, 0.2), EYE);
    add(egg(x - 0.04, v - 0.78, h - 0.1, 0.15, 0.15, 0.13), EYE);
    add(egg(x + 0.08, v - 0.36, h - 0.1, 0.1, 0.1, 0.1), GEM);
    if (h > 0.12 && h < 0.4 && dist() < 0.05) for (const [a, b, r, m] of PUPILS) paint(hypot(x - a, v - b) - r, m);
  }
  for (let i = 0; i < FEELERS.length; i++) {
    const d = arm(x, v, n, FEELERS[i]);
    add(d, HAIR);
    if (d < 0.08 && d < dist() + 0.05) for (let s = SUCKERS[i], k = 0; k < s.length; k += 4) add(sqrt((x - s[k]) ** 2 + (v - s[k + 1]) ** 2 + (n - s[k + 2]) ** 2) - s[k + 3], MARK);
  }
};

// Strange Thing: a purple hood with red stitches that has split open like a mouth. Black teeth hang from its edge, inside it
// is dark, one green eye looks out, and under the eye hangs a black lump full of red glitter. A white eye with a slit on the hood.
const SPLIT = [-0.86, 0.02, -0.7, 0.24, -0.44, 0.44, -0.1, 0.6, 0.26, 0.68, 0.56, 0.62, 0.8, 0.4, 0.88, 0.2, 0.74, -0.04, 0.2, -0.04];
const TEETH = [-0.06, 0.6, 0.12, 0.65, 0.28, 0.67, 0.44, 0.65, 0.58, 0.59, 0.7, 0.49, 0.8, 0.37];
const LUMP = [0.06, 0.1, 0.16, 0.02, 0.26, 0.1, 0.38, 0.04, 0.52, 0.16, 0.7, 0.14, 0.74, -0.02, 0.68, -0.3, 0.56, -0.22, 0.34, -0.18, 0.12, -0.06];
const STITCHES = [-0.76, 0.34, -0.6, 0.5, -0.36, 0.66, -0.06, 0.78, 0.24, 0.84, 0.54, 0.78, 0.78, 0.6];
const strangething = (x, v, n, ax, h) => {
  if (dist() < 0.05) {
    earsIn(ax, v, n, h, GEM);
    if (v < 0 && near(x, v, n) < 0.05) paint(smax(0.44 - ax - 0.12 * sin(v * 9 + x * 3), sin(v * 14 + x * 5) * 0.1 - 0.06, 0.05), GEM);
  }
  if (v < -0.45) return;
  if (h > 0.45) { if (h < 0.8) add(h - 0.3, GEAR); return; }
  const o = poly(x, v, SPLIT);
  paint(max(o, -0.1 - v), TRIM);
  // Orange ribs far inside.
  if (o < 0) for (let i = 0; i < 3; i++) melt(max(line(x, v, -0.34 + 0.13 * i, 0.08, -0.2 + 0.13 * i, 0.36, 0.045), h - 0.04), 0.03, HORN);
  add(plate(max(-0.13 - v, -o), h, -0.06, 0.2 + 0.03 * sin(ax * 5), 0.05), GEAR);
  eyes(x, v, n, { one: 1, at: 0.34, up: 0.28, r: 0.25, deep: 0.5, open: 0.6, slant: -0.1, pupil: 0.12, lid: 0.03, skin: TRIM });
  paint(max(hypot(x - 0.34, v - 0.28) - 0.055, 0.6 - n), TRIM);
  for (let i = 0; i < 14; i += 2) {
    const a = TEETH[i], b = TEETH[i + 1];
    if (abs(x - a) < 0.35) add(limb(x, v, h, a, b + 0.03, 0.12, a * 0.86 + 0.03, b - 0.15, 0.1, 0.065, 0.012), i % 4 ? TOOTH : TRIM);
  }
  for (let i = 0; i < 14; i += 2) if (abs(x - STITCHES[i]) < 0.35) add(limb(x, v, h, STITCHES[i] - 0.06, STITCHES[i + 1] - 0.05 + 0.05 * x, 0.22, STITCHES[i] + 0.06, STITCHES[i + 1] + 0.05 - 0.05 * x, 0.22, 0.028), MARK);
  add(plate(poly(x, v, LUMP), h, -0.05, 0.26, 0.09), PAD);
  const p = (x + 0.52) * 0.75 + (v - 0.68) * 0.66, q = (v - 0.68) * 0.75 - (x + 0.52) * 0.66;
  add(egg(p, q, h - 0.18, 0.26, 0.13, 0.09), EYE); paint(max(disc(p, q, 0.19, 0.035), 0.1 - h), MARK);
};

// Jester: five fat rolls of a fool's cap, green and red in turn, hang over the brow, each with a ball of frosted glitter at the end.
// Shaggy white brows hide the eyes; the mouth is smeared with lipstick.
const ROLLS = [
  [laid(0.08, [0.04, 0.96, 0.2], [0.02, 0.8, 0.29, 0.1], [0, 0.54, 0.27, 0.12], [-0.02, 0.32, 0.18, 0.08]), GEM, [-0.02, 0.24]],
  [laid(0.08, [-0.38, 0.92, 0.18], [-0.48, 0.8, 0.27, 0.06], [-0.5, 0.58, 0.25, 0.08], [-0.55, 0.42, 0.16, 0.05]), GEAR, [-0.55, 0.36]],
  [laid(0.08, [0.4, 0.92, 0.18], [0.49, 0.8, 0.27, 0.06], [0.51, 0.6, 0.25, 0.08], [0.54, 0.46, 0.16, 0.05]), GEAR, [0.54, 0.4]],
  [laid(0.06, [-0.68, 0.74, 0.18], [-0.84, 0.58, 0.24], [-0.88, 0.34, 0.19], [-0.91, 0.16, 0.12]), GEM, [-0.92, 0.08]],
  [laid(0.06, [0.68, 0.74, 0.18], [0.85, 0.58, 0.24], [0.88, 0.3, 0.19], [0.87, 0.1, 0.12]), GEM, [0.87, 0.0]],
];
const FRINGE = [0, 0.14, 0, -0.04, 0.07, -0.13, 0.15, -0.1, 0.24, -0.27, 0.34, -0.16, 0.44, -0.33, 0.54, -0.19, 0.64, -0.33, 0.72, -0.17, 0.84, -0.24, 0.9, 0, 0.88, 0.14];
const jester = (x, v, n, ax, h) => {
  earsIn(ax, v, n, h, EXTRA);
  if (sleeve(ax, v, n) < 0) paint(abs(every(ax - 0.86, 3, 0.2)) * 0.8 + abs(every(v + 0.72, 3, 0.24)) * 0.6 - 0.06, HAIR);
  // The lipstick follows the crease of the mouth.
  if (v < -0.2 && v > -0.85 && dist() < 0.05) { let d = 9; for (const [a, b, c, e, r] of [[0, -0.42, 0.16, -0.45, 0.08], [0.16, -0.45, 0.3, -0.62, 0.1], [0.3, -0.62, 0.62, -0.47, 0.1]]) d = min(d, line(ax, v, a, b, c, e, r)); paint(d, MARK); }
  if (h > 0.75) return;
  add(plate(max(0.04 - v, ax - 0.86), h, -0.06, 0.1, 0.05), TRIM);
  // Combed from the middle outwards, in thick strands that end in points.
  if (v < 0.3 && n > 0) add(plate(poly(ax, v, FRINGE), h, -0.06, 0.13 + 0.05 * abs(sin((ax + 0.5 * v + 0.5 * v * v) * 15.7)), 0.06), HAIR);
  for (const [t, m, b] of ROLLS) { add(arm(x, v, n, t), m); add(ball(x - b[0], v - b[1], n - over(b[0], b[1], 0.24), 0.185), HORN); }
};

// Crusader: a red iron cross with rivets for a visor, a slit for each eye, and fat copper horns. The red bar goes on down over
// the muzzle; the nose glitters like the horns.
const CROSS = [0, -0.02, 0.2, -0.1, 0.62, -0.16, 0.8, -0.12, 0.92, 0.01, 0.8, 0.14, 0.6, 0.2, 0, 0.2];
const HORNS = bent([0.64, 0.08, 0.26, 0.27, 0.7, 0.42, 0.36, 0.29, 0.56, 0.74, 0.54, 0.14, 0.57, 1.2, 0.46, 0.02]);
const crusader = (x, v, n, ax, h) => {
  if (v < -0.24 && near(x, v, n) < 0.12) { paint(ax - 0.21, GEAR); paint(max(abs(ax - 0.6 - 0.16 * sin(v * 9)) - 0.03, abs(v + 0.4) - 0.14, abs(((v * 7 + 9) % 1) - 0.5) - 0.32), EXTRA); }
  if (h > 0.95) return;
  const t = arm(ax, v, n, HORNS, 0.05);
  add(t < 0.1 ? t + 0.014 * smooth(1, 0.7, v) * (1 + sin((v - ax * 0.9) * 22)) : t, HORN);
  if (h > 0.5) return;
  add(plate(poly(ax, v, CROSS), h, -0.06, 0.15, 0.03), GEAR);
  add(plate(max(ax - 0.21, 0.1 - v, v - 0.96), h, -0.06, 0.2 - 0.3 * ax, 0.03), GEAR);
  carve(max(poly(ax, v, [0.28, 0.07, 0.38, -0.05, 0.72, -0.05, 0.72, 0.03, 0.44, 0.07]), 0.03 - h), 0.03, TRIM);
  for (const [a, b] of [[0.24, 0.13], [0.7, 0.12], [0.72, -0.1]]) add(ball(ax - a, v - b, h - 0.14, 0.038), TOOTH);
};

// Hellride: a black half helmet with a riveted rim and a sergeant's stripes in yellow, goggles below, and a drooping
// mustache on a tan face with a dark beard.
const hellride = (x, v, n, ax, h) => {
  earsIn(ax, v, n, h, EXTRA);
  if (v < 0.1 && near(x, v, n) < 0.12) {
    paint(max(under(ax, v) + 0.03, -0.12 - near(x, v, n)), HAIR);
    paint(min(line(ax, v, 0, -0.34, 0.2, -0.4, 0.055), line(ax, v, 0.2, -0.4, 0.27, -0.66, 0.05), max(line(ax, v, 0, -0.62, 0, -0.74, 0.07), 0)), MARK);
  }
  if (h > 0.6) return;
  const rim = 0.36 - 0.22 * ax * ax;
  add(plate(rim - v, h, -0.06, 0.13, 0.05), GEAR);
  // The raised strip up the middle with the stripes.
  add(plate(max(ax - 0.24, rim - v), h, 0, 0.165, 0.02), GEAR);
  for (const u of [0.56, 0.71]) paint(max(abs(v - u - 0.5 * ax) - 0.045, ax - 0.19, 0.1 - h, h - 0.25), TRIM);
  // The rim: a band with rivets, and under it a short peak.
  add(plate(max(rim - v, v - rim - 0.13), h, -0.05, 0.19, 0.03), GEAR);
  add(plate(abs(v - rim) - 0.035, h, -0.05, 0.3 - 0.13 * ax * ax, 0.03), GEAR);
  for (const a of [0.3, 0.74]) add(ball(ax - a, v - 0.44 + 0.22 * a * a, h - 0.19, 0.035), PAD);
  // Goggles.
  const q = v - 0.1 + 0.12 * ax * ax;
  add(plate(max(rect(ax - 0.4, q, 0.45, 0.24, 0.17), -ax - 0.45 * q - 0.02), h, -0.05, 0.19, 0.05), VISOR);
  const l = rect(ax - 0.42, q, 0.31, 0.155, 0.13);
  add(hypot(l, h - 0.2) - 0.035, LID);
  if (h > 0.1) paint(l, GEM);
  add(plate(max(abs(q) - 0.1, 0.8 - ax, ax - 0.95), h, -0.06, 0.14), TONGUE);
  add(egg(ax - 0.84, q + 0.13, h - 0.14, 0.05, 0.08, 0.05), TRIM);
};

// Houdin: a black top hat, brim down over the eyes, out of which a white rabbit is asleep with its ears curled over; the wand
// stands behind it. Red nose, waxed black mustache.
const HAT = [0, 0.46, 0.62], HC = Math.cos(0.5), HS = Math.sin(0.5);
const CURL = bent([0.03, -0.31, 0.8, 0.06, 0.16, -0.36, 0.82, 0.09, 0.32, -0.56, 0.77, 0.055, 0.5, -0.54, 0.69, 0.045, 0.52, -0.32, 0.67, 0.035, 0.36, -0.33, 0.73, 0.025]);
const LOPS = [bent([-0.12, 0.76, 1.02, 0.12, -0.22, 1.0, 1.06, 0.09, -0.46, 1.02, 1.12, 0.11]), bent([0.08, 0.8, 1.0, 0.12, 0.16, 1.04, 1.04, 0.09, -0.02, 1.12, 1.12, 0.11])];
const houdin = (x, v, n, ax, h) => {
  earsIn(ax, v, n, h, EXTRA);
  dial(ax, v, n, PAD);
  if (v < 0.1 && near(x, v, n) < 0.05) paint(max(under(ax, v), -0.12 - near(x, v, n)), VISOR);
  if (v < 0) add(arm(ax, v, n, CURL), HAIR);
  if (v < -0.8 && n > 0.3) paint(ax - 0.2, GEM);
  // The hat lies back on the brow: p runs up it, q out of it.
  const w = v - HAT[1], m = n - HAT[2], p = w * HC - m * HS, q = m * HC + w * HS, a = hypot(x, p);
  if (a > 1.6 || q < -0.6) return;
  add(smax(disc(x, p, 1.0, 0.6), abs(q - 0.1 * x * x) - 0.04, 0.04), GEAR);
  const c = disc(x, p - 0.04, 0.58 + 0.1 * q, 0.46 + 0.1 * q);
  add(smax(c, max(-0.3 - q, q - 0.24), 0.03), GEAR);
  paint(max(abs(q - 0.1) - 0.05, 0.05 - q, c - 0.02), TRIM);
  carve(max(c + 0.07, 0.05 - q), 0.02);
  if (v > 0) add(limb(x, v, n, 0.44, 0.74, 0.8, 0.56, 1.2, 0.86, 0.06), HORN);
  // The rabbit.
  add(egg(x, p - 0.04, q - 0.26, 0.46, 0.36, 0.34), TOOTH);
  LOPS.forEach((t, i) => {
    melt(arm(x, v, n, t, 0.1), 0.08, TOOTH);
    carve(i ? ball(x + 0.03, v - 1.13, n - 1.19, 0.08) : ball(x + 0.48, v - 1.03, n - 1.19, 0.08), 0.02, TONGUE);
  });
  if (q > 0.3) {
    const e = p + 0.1;
    paint(line(ax, e, 0.1, -0.02, 0.23, 0.05, 0.024), MARK);
    paint(disc(x, e + 0.09, 0.05, 0.035), GEM);
    paint(hypot(ax - 0.27, e + 0.06) - 0.07, TONGUE);
  }
};

// Winterboi: a puffy orange hood quilted in rounded squares, its lowest row turned up, with a bobble on top. Under the edge a
// tangle of small grey claws, pale at the tips, some down and some up over the hood, hides the eyes. Red scratches on the cheeks.
// Claws: foot, bend and tip in x and v, the size of the foot, and how high it lies.
const CLAWS = [
  [-0.8, 0.12, -0.78, -0.02, -0.9, -0.08, 0.07, 0.1], [-0.7, 0.14, -0.68, -0.04, -0.76, -0.1, 0.075, 0.13], [-0.57, 0.16, -0.5, -0.06, -0.66, -0.13, 0.085, 0.15],
  [-0.32, 0.14, -0.34, -0.02, -0.24, -0.1, 0.065, 0.1], [-0.42, 0.02, -0.38, -0.12, -0.47, -0.12, 0.05, 0.1], [-0.14, 0.2, -0.1, 0.04, -0.17, -0.09, 0.095, 0.15],
  [0.04, 0.2, 0.12, -0.02, 0.34, 0.03, 0.09, 0.15], [0.4, 0.17, 0.46, -0.04, 0.35, -0.2, 0.095, 0.13], [0.2, 0.06, 0.18, -0.06, 0.25, -0.1, 0.05, 0.1],
  [0.62, 0.16, 0.66, -0.02, 0.54, -0.11, 0.085, 0.14], [0.78, 0.13, 0.84, -0.02, 0.74, -0.12, 0.08, 0.11],
  [-0.4, 0.1, -0.6, 0.22, -0.55, 0.46, 0.09, 0.29], [-0.27, 0.12, -0.32, 0.24, -0.27, 0.32, 0.065, 0.29], [0.22, 0.12, 0.4, 0.17, 0.37, 0.36, 0.075, 0.3],
].map(([a, b, c, d, e, f, r, up]) => ({ a, b, l: hypot(e - a, f - b), t: laid(up, [a, b, r], [c, d, r * 0.95], [e, f, 0.014]) }));
const winterboi = (x, v, n, ax, h) => {
  if (dist() < 0.05) {
    earsIn(ax, v, n, h, EXTRA);
    // Pale squares on the outside of the left ear, and three scratches on each cheek.
    if (x < -0.9 && v > 0.4) paint(max(rect(every(v - 0.72, 4, 0.16), every(n + 0.12, 3, 0.13), 0.055, 0.042), -0.4 - n), TOOTH);
    if (v < -0.1 && near(x, v, n) < 0.03) for (const s of [-0.76, -0.63, -0.5, 0.48, 0.61, 0.74]) paint(line(x, v, s - 0.04, -0.33, s + 0.035, -0.2, 0.034), MARK);
  }
  dial(ax, v, n, TOOTH);
  add(egg(x + 0.08, v - 1.03, n - 0.38, 0.27, 0.19, 0.24), HORN);
  if (h > 0.55) { if (h < 0.9) add(h - 0.4, GEAR); return; }
  const s = v - 0.14 - 0.06 * (1 - x * x);
  add(plate(max(-0.17 - s, s - 0.2, ax - 0.86), h, -0.06, 0.08, 0.05), VISOR);
  // Puffs: a square is highest in the middle, and the lowest row stands out from the ones above it.
  if (s > -0.3) {
    const u = every(atan2(x, n + 0.15), 6, 0.47) / 0.235, w = every(s - 0.63, 4, 0.31) / 0.155;
    add(plate(-s, h, -0.06, 0.17 + 0.05 * smooth(0.36, 0.28, s) + 0.06 * max(0, 1 - max(abs(u), abs(w)) ** 3 - 0.3 * min(abs(u), abs(w)) ** 3), 0.08), GEAR);
  }
  add(max(hypot(hypot((x - 0.42) * 1.1, v - 0.74) - 0.17, h - 0.26) - 0.05, -n), TRIM);
  add(ball(x - 0.13, v - 0.74, h - 0.24, 0.085), GEM);
  if (v < 0.7) for (const { a, b, l, t } of CLAWS) { const e = hypot(x - a, v - b) / l; add(arm(x, v, n, t), e < 0.4 ? LID : e < 0.72 ? HAIR : TONGUE); }
};

// Fluffy Tear: a rag doll whose head has come apart. One half of the brow is cream, the other pink, sewn up with blue and
// turquoise thread; stuffing comes out at the top, and the eyes are big buttons, the right one sewn on with a cross.
const THREAD = [[-0.66, 0.66, 0.5, 0], [-0.5, 0.78, 0.3, 1], [-0.32, 0.84, 0.15, 0], [-0.02, 0.88, -0.5, 1], [0.52, 0.86, -0.3, 0], [0.8, 0.52, -0.6, 1], [-0.06, 0.52, 1.5, 1], [-0.06, 0.34, 1.6, 0], [-0.06, 0.16, 1.45, 1], [0.74, 0.22, -0.9, 0]]
  .map(([a, b, t, m]) => { const s = Math.sin(t) * 0.09, c = Math.cos(t) * 0.09; return [a - s, b - c, over(a - s, b - c, 0.1), a + s, b + c, over(a + s, b + c, 0.1), m]; });
const PUFFS = [[0.2, 0.8, 0.14], [0.38, 0.92, 0.15], [0.57, 0.78, 0.13], [0.38, 0.72, 0.16], [0.2, 0.95, 0.11], [0.56, 0.93, 0.11]].map(([a, b, r]) => [a, b, over(a, b, 0.12), r]);
const CROSSES = [[-0.68, -0.38, MARK], [-0.56, -0.5, TRIM], [0.72, -0.62, TRIM], [0.84, -0.76, MARK]], BUTTONS = [[-0.46, 0.08, 0.27], [0.42, 0.26, 0.29]];
const fluffytear = (x, v, n, ax, h) => {
  if (dist() < 0.05) {
    earsIn(ax, v, n, h, BODY, EXTRA);
    // Cross stitches on the left cheek and the right shoulder.
    if (n > 0 && v < -0.2) for (const [a, b, m] of CROSSES) { const p = abs(x - a), q = abs(v - b); paint(min(max(p - 0.075, q - 0.024), max(q - 0.075, p - 0.024)), m); }
  }
  if (h > 0.45) { if (h < 0.8) add(h - 0.3, GEAR); return; }
  const left = x < -0.06;
  add(plate(max((left ? -0.16 : -0.08) - v, ax - 0.9), h, -0.06, 0.09 + (left ? 0.016 * sin(x * 16 + 5 * sin(v * 6)) : 0), 0.05), left ? HAIR : GEAR);
  carve(max(abs(x + 0.06) - 0.014, -0.17 - v, 0.04 - h), 0.05);
  if (x > 0 && v > 0.4) for (const [a, b, c, r] of PUFFS) melt(ball(x - a, v - b, n - c, r), 0.02, HAIR);
  for (const [a, b, c, d, e, f, m] of THREAD) if ((x - a) ** 2 + (v - b) ** 2 < 0.2) add(limb(x, v, n, a, b, c, d, e, f, 0.045), m ? MARK : TRIM);
  for (const [a, b, R] of BUTTONS) {
    const p = x - a, q = v - b, d = hypot(p, q);
    if (d > R + 0.3) continue;
    add(plate(d - R, h, 0, 0.18, 0.03), MARK);
    add(hypot(d - R, h - 0.18) - 0.055, TRIM);
    if (a < 0) { carve(max(hypot(abs(p) - 0.08, abs(q) - 0.08) - 0.028, 0.1 - h), 0.02, EXTRA); }
    else add(min(limb(p, q, h, -0.13, -0.13, 0.2, 0.13, 0.13, 0.2, 0.034), limb(p, q, h, -0.13, 0.13, 0.2, 0.13, -0.13, 0.2, 0.034)), TOOTH);
  }
};

// Pawty: a birthday cake for a head. White icing with a purple ribbon has run down over the right eye, the party hat with
// the 3 stands on it; the other eye is shut.
const ICING = [-0.62, 0.8, -0.46, 0.6, -0.28, 0.52, -0.14, 0.34, 0.04, 0.24, 0.14, 0.06, 0.3, 0.04, 0.42, -0.1, 0.62, -0.12, 0.78, -0.2, 0.94, -0.05, 1.0, 0.4, 0.7, 0.9, 0.3, 1.05, -0.3, 1.02];
const THREE = [[0, 0.085, 0.08], [0, -0.09, 0.095]], DOTS = [[-0.66, -0.36, 0.05], [-0.5, -0.24, 0.03], [-0.62, -0.18, 0.03], [0.3, -0.66, 0.04], [0.34, -0.78, 0.035], [0.6, -0.56, 0.045], [-0.3, -0.72, 0.035]];
const pawty = (x, v, n, ax, h) => {
  earsIn(ax, v, n, h, EXTRA);
  dial(ax, v, n, MARK);
  if (h < 0.03 && v > -0.12) paint(-0.12 - v + 0.05 * ax, GEAR);
  if (v < -0.1 && near(x, v, n) < 0.03) for (const [a, b, r] of DOTS) paint(hypot(x - a, v - b) - r, TOOTH);
  shut(x, v, n, -0.38, 0.1, 0.22, -0.06, IRIS);
  if (h > 0.9) return;
  add(plate(poly(x, v, ICING) - 0.025 * sin(x * 13 - v * 6), h, -0.06, 0.17 + 0.025 * sin(x * 9 + v * 7), 0.1), HAIR);
  add(plate(line(x, v, -0.44, 0.76, 0.98, 0.0, 0.075), h, -0.05, 0.21, 0.05), TRIM);
  // The hat leans over to the right; w runs up it.
  const p = x - 0.2, q = v - 0.56, m = n - 0.62, w = 0.24 * p + 0.93 * q + 0.27 * m, r = sqrt(max(0, p * p + q * q + m * m - w * w));
  add(smax((r - 0.42 * (1 - w / 0.72)) * 0.86, -w, 0.03), GEM);
  add(ball(p - 0.155, q - 0.58, m - 0.17, 0.09), HORN);
  // The 3 on it, set straight along the hat.
  if (m > 0) { const s = p * 0.97 - q * 0.24, t = q * 0.97 + p * 0.24 - 0.25; for (const [a, b, R] of THREE) paint(max(abs(hypot(s - a, t - b) - R) - 0.032, min(-0.015 - s, 0.13 - abs(t)), -m), TOOTH); }
};

// Lady Liberty: the crown with its row of windows and seven thick rays, brows rolled like hair, and eyes without pupils.
const RAYS = [[0, 0.72, 0.6, 0, 1.2, 0.62], [0.32, 0.66, 0.56, 0.46, 1.1, 0.56], [0.6, 0.52, 0.46, 0.86, 0.86, 0.44], [0.78, 0.3, 0.32, 1.14, 0.5, 0.28]];
const ladyliberty = (x, v, n, ax, h) => {
  earsIn(ax, v, n, h, EXTRA);
  dial(ax, v, n, PAD);
  if (h > 0.8) return;
  if (n > 0.2 && h < 0.3) melt(limb(ax, v, h, 0.12, 0.27, 0.05, 0.6, 0.3, 0.04, 0.1, 0.07), 0.05, FUR);
  const a = v - 0.6 + 0.48 * ax * ax;
  for (const [p, q, r, s, t, u] of RAYS) add(limb(ax, v, n, p, q, r, s, t, u, 0.16, 0.04), HORN);
  add(plate(max(abs(a) - 0.16, ax - 0.95), h, -0.06, 0.17, 0.03), GEAR);
  add(plate(max(abs(a - 0.14) - 0.045, ax - 0.97), h, -0.05, 0.23, 0.03), GEAR);
  carve(max(abs(a + 0.03) - 0.08, abs(every(x, 9, 0.18)) - 0.055, 0.05 - h), 0.03, TRIM);
};

// Red Nose: a Santa hat with a thick white roll of fur low over glaring eyes, its bobble on the brow, and stubby antlers.
const ANTLER = bent([0.6, 0.64, 0.4, 0.1, 0.92, 0.66, 0.42, 0.12, 1.0, 0.86, 0.4, 0.12, 0.93, 1.09, 0.36, 0.085]), BOBBLE = over(0.05, 0.7, 0.2);
const rednose = (x, v, n, ax, h) => {
  earsIn(ax, v, n, h, EXTRA);
  if (ax > 0.4 && h > 0.05) paint(max(0.9 - v + 0.05 * sin(ax * 22), -0.4 - n), HAIR);
  dial(ax, v, n, TRIM);
  if (v < 0.1 && near(x, v, n) < 0.03) paint(max(under(ax, v), -0.12 - near(x, v, n)), MARK);
  // The scarf is striped like a candy cane.
  if (v < -0.2 && n < 0.32 && near(x, v, n) > 0.04 && abs(hypot(ax / 0.88, (v + 0.2) / 0.79) - 1) < 0.22) paint(abs(((atan2(v + 0.2, ax) * 4 + 20) % 1) - 0.5) - 0.24, TOOTH);
  if (h > 0.8) return;
  add(plate(0.24 - v - 0.1 * x * x, h, -0.06, 0.14, 0.05), GEAR);
  add(limb(ax, v, h, 0, 0.36, 0.12, 0.95, 0.14, 0.1, 0.14) + 0.016 * sin(x * 14) * sin(h * 16 + v * 12), HAIR);
  add(arm(ax, v, n, ANTLER), HORN); add(limb(ax, v, n, 0.88, 0.8, 0.4, 0.72, 0.98, 0.46, 0.08, 0.065), HORN);
  add(ball(x - 0.05, v - 0.7, n - BOBBLE, 0.22), HAIR);
};

export const COSTUMES = {
  krakensunk: costume('KrakenSunk', dog(krakensunk, { eyes: false, wrinkles: false })),
  mrfeeler: costume('Mr. Feeler', dog(mrfeeler, { eyes: false, wrinkles: false })),
  strangething: costume('Strange Thing', dog(strangething, { eyes: false, wrinkles: false })),
  jester: costume('Jester', dog(jester, { eyes: false, wrinkles: false })),
  crusader: costume('Crusader', dog(crusader, { eyes: false, wrinkles: false })),
  hellride: costume('Hellride', dog(hellride, { eyes: false, wrinkles: false })),
  houdin: costume('Houdin', dog(houdin, { eyes: false, wrinkles: false })),
  winterboi: costume('Winterboi', dog(winterboi, { eyes: false, wrinkles: false })),
  fluffytear: costume('Fluffy Tear', dog(fluffytear, { eyes: false, wrinkles: false })),
  pawty: costume('Pawty', dog(pawty, { eyes: false, wrinkles: false })),
  ladyliberty: costume('Lady Liberty', dog(ladyliberty, { wrinkles: false, eyes: { r: 0.19, up: 0.08, at: 0.36, open: 0.1, slant: 0.3, pupil: 0, lid: 0.055 } })),
  rednose: costume('Red Nose', dog(rednose, { wrinkles: false, eyes: { r: 0.19, up: 0.04, at: 0.35, open: 0.12, slant: 0.4, pupil: 0.05, look: [-0.03, 0.0] } })),
};
