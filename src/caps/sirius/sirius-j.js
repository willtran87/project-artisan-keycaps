// Costumes of Artkey's Sirius, group j: see sirius.js for the dog under them.

import {
  costume, dog, plate, BODY, FUR, MUZZLE, NOSE, PAD, SUIT, PAW, COLLAR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA, VISOR,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, disc, poly, line, egg, limb, tube, smax, smooth, clamp } from '../../render/sdf.js';
import { supple } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, PI, floor, round } = Math;

// --- Helpers --------------------------------------------------------------------------------------------------------------

/** A place on the forehead at (x, v), t above it: [x, v, n, and which way is out there]. */
const seat = (x, v, t = 0) => {
  const a = x / 0.84, b = (v - 0.14) / 0.76, c = sqrt(max(0.03, 1 - a * a - b * b));
  const N = [a / 0.84, b / 0.76, c / 0.68], l = hypot(...N);
  return [x + t * N[0] / l, v + t * N[1] / l, 0.02 + 0.68 * c + t * N[2] / l, N[0] / l, N[1] / l, N[2] / l];
};

/** How far (x, v, n) is from the axis of a seat, and how far out along it. */
let RAD = 0, OUT = 0;
const turn = (x, v, n, s) => {
  const p = x - s[0], q = v - s[1], r = n - s[2];
  OUT = p * s[3] + q * s[4] + r * s[5];
  RAD = sqrt(max(0, p * p + q * q + r * r - OUT * OUT));
};

/** A seat with two directions across it, so that a flower can lie on the head: P runs along x, Q up. */
const frame = (x, v, t = 0) => {
  const s = seat(x, v, t), [, , , a, b, c] = s, l = hypot(1 - a * a, a * b, a * c), px = (1 - a * a) / l, py = -a * b / l, pz = -a * c / l;
  return [...s, px, py, pz, b * pz - c * py, c * px - a * pz, a * py - b * px];
};
let P = 0, Q = 0;
const lay = (x, v, n, f) => {
  const p = x - f[0], q = v - f[1], r = n - f[2];
  OUT = p * f[3] + q * f[4] + r * f[5]; P = p * f[6] + q * f[7] + r * f[8]; Q = p * f[9] + q * f[10] + r * f[11];
};

/** How far (x, v, n) is from the middle of a seat or a tube. */
const away = (x, v, n, s) => { const p = x - s[0], q = v - s[1], r = n - s[2]; return sqrt(p * p + q * q + r * r); };

/** A smooth lock through [x, v, height above the head, radius, ...]. */
const comb = (pts, k = 3) => { const o = []; for (let i = 0; i < pts.length; i += 4) { const s = seat(pts[i], pts[i + 1], pts[i + 2]); o.push(s[0], s[1], s[2], pts[i + 3]); } return supple(o, k); };

/** The tube of a lock; SIDE is how far across it one is, -1 to 1, and LAST the same for the lock that lies on top. */
let SIDE = 0, LAST = 0;
const rope = (x, v, n, t) => {
  let d = 9;
  for (let i = 0; i < t.length - 4; i += 4) {
    const px = x - t[i], py = v - t[i + 1], pz = n - t[i + 2], dx = t[i + 4] - t[i], dy = t[i + 5] - t[i + 1], dz = t[i + 6] - t[i + 2];
    let s = (px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz); s = s < 0 ? 0 : s > 1 ? 1 : s;
    const r = t[i + 3] + (t[i + 7] - t[i + 3]) * s, a = px - dx * s, b = py - dy * s, c = pz - dz * s, e = sqrt(a * a + b * b + c * c) - r;
    if (e < d) { d = e; SIDE = (px * dy - py * dx) / (sqrt(dx * dx + dy * dy) || 1) / r; }
  }
  return d;
};
/** Puts a lock on the head, with a few grooves along it, and leaves it out where something else is much nearer. */
const strand = (x, v, n, t, m, { k = 0.02, groove = 0.012, many = 6 } = {}) => {
  const far = away(x, v, n, t.mid) - t.r;
  if (far > dist() + k) return;
  if (far > 0.3) { add(far, m); return; }
  const d = rope(x, v, n, t);
  if (d < dist()) LAST = SIDE;
  melt(d < 0.1 && groove ? d + groove * cos(SIDE * many) : d, k, m);
};

/** Recolors one part only. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };
/** The line of the mouth: below it is the beard. */
const lip = (ax) => -0.55 + 1.4 * (ax - 0.25) ** 2;
/** A painted ring on the outside of the ear cups. */
const padRing = (ax, v, n, m, r = 0.27, w = 0.04) => { if (ax > 0.98) tint(abs(hypot(v - 0.1, n - 0.04) - r) - w, PAD, m); };

// --- The costumes ----------------------------------------------------------------------------------------------------------

// Taekwon Bot: the robot's blue helmet with a broad silver band, five red lamps in it and two red fins for horns. Under
// the band a black visor with slanting cyan eyes; the snout is grey, the mouth open and red, and so is the beard.
const LAMPS = [seat(0, 0.45, 0.17), seat(0.37, 0.43, 0.17), seat(0.7, 0.36, 0.17)];
const LENS = [0.15, 0.15, 0.78, 0.13, 0.74, 0.05, 0.42, -0.07, 0.3, -0.05], FIN = [0.3, 0.76, 0.5, 0.86, 0.62, 1.0, 0.68, 1.22, 0.88, 1.06, 0.98, 0.82, 0.92, 0.52, 0.6, 0.56];
const taekwonbot = (x, v, n, ax, h) => {
  tint(v - lip(ax), FUR, HAIR);
  tint(disc(ax, v + 0.3, 0.46, 0.2), FUR, MUZZLE);
  tint(v + 0.78, SUIT, PAW);
  if (v < -0.2 && n > 0.3) { add(egg(x, v + 0.51, n - 0.7, 0.19, 0.13, 0.13), MARK); add(egg(x - 0.03, v + 0.59, n - 0.77, 0.1, 0.11, 0.07), TONGUE); }
  if (v < -0.35 || h > 0.7) return;
  const w = v + 0.12 * x * x;
  add(smax(h - 0.07, 0.4 - w, 0.04), EXTRA);
  const e = poly(ax, v, LENS);
  add(plate(e - 0.07, h, -0.1, 0.15), LID);
  carve(max(e, 0.09 - h), 0.02, GEM);
  add(smax(abs(w - 0.45) - 0.17, max(h - 0.17, ax - 0.98), 0.05), GEAR);
  add(smax(abs(w - 0.27) - 0.04, max(h - 0.24, ax - 0.98), 0.04), GEAR);
  for (const s of LAMPS) { turn(ax, v, n, s); add(hypot(RAD - 0.11, OUT) - 0.032, GEAR); add(egg(RAD, 0, OUT, 0.095, 0.095, 0.1), TRIM); }
  add(smax(poly(ax, v, FIN), abs(n - 0.24 + 0.1 * (v - 0.7)) - 0.19 + 0.24 * (v - 0.6), 0.08) * 0.9, HORN);
};

// T-squad: a black knitted mask over the whole head, its ribs full of herringbone, with round braided rims about two
// tired eyes in pink skin. Only the pink snout sticks out. Striped jersey, and a cross on one paw.
const tsquad = (x, v, n, ax, h) => {
  if (v < -0.3) {
    tint(0.25 - sin((ax * 0.75 - v) * 26 + 2 * sin(n * 5)), SUIT, MARK);
    if (v < -0.8 && x > 0) tint(min(line(x, v, 0.27, -1.03, 0.41, -0.92, 0.02), line(x, v, 0.27, -0.92, 0.41, -1.03, 0.02)), PAW, MARK);
    if (v < -0.4) return;
  }
  const eye = hypot(ax - 0.38, v - 0.08);
  if (h < 0.35) {
    const c = sqrt(max(0.06, 1 - ((v - 0.1) / 0.98) ** 2)), u = x / c * 3.6, k = abs(u - round(u)), rib = 0.05 * sqrt(1 - 2 * k), knit = 0.022 * sin((v - 0.24 * k) * 40);
    add(smax(smax(h - 0.05 - rib - (h < 0.2 ? knit : 0), 0.2 - eye, 0.03), -0.14 - v, 0.06) * 0.75, HAIR);
  } else add(h - 0.12, HAIR);
  if (h > 0.5) return;
  add((hypot(eye - 0.235, h - 0.11) - 0.062 - 0.007 * sin(atan2(v - 0.08, ax - 0.38) * 20)) * 0.9, GEAR);
  add(smax(line(ax, v, 0, 0.13, 0.17, 0.11, 0.05), h - 0.16, 0.04), GEAR);
};

// Dragon's Luck: a dragon of the new year. Fat cream locks sweep from the nose up over the brows and out past the ears,
// others run round under the eyes; a tuft on the crown, a gold stone before it, red antlers, red eyes and a white beard.
const MANE = [
  [0.04, 0.2, 0.08, 0.06, 0.14, 0.42, 0.18, 0.13, 0.3, 0.6, 0.18, 0.14, 0.4, 0.8, 0.14, 0.1, 0.32, 0.98, 0.14, 0.02],
  [0.09, 0.15, 0.1, 0.06, 0.34, 0.34, 0.22, 0.13, 0.64, 0.46, 0.2, 0.16, 0.86, 0.7, 0.12, 0.1, 0.84, 0.94, 0.12, 0.02],
  [0.2, 0.12, 0.14, 0.05, 0.46, 0.21, 0.22, 0.1, 0.76, 0.22, 0.18, 0.13, 1.02, 0.42, 0.1, 0.09, 1.08, 0.68, 0.1, 0.02],
  [0.17, 0.0, 0.14, 0.04, 0.34, -0.15, 0.19, 0.075, 0.62, -0.13, 0.19, 0.1, 0.92, 0.04, 0.12, 0.1, 1.14, 0.3, 0.1, 0.02],
  [0.5, -0.32, 0.08, 0.05, 0.78, -0.22, 0.1, 0.09, 1.04, -0.04, 0.08, 0.07, 1.16, 0.14, 0.08, 0.02],
].map((t) => comb(t, 4));
const TUFT = [[0.04, 0.72, 0.05, 0.1, 0.02, 0.86, 0.2, 0.15, -0.08, 1.0, 0.16, 0.1, -0.04, 1.14, 0.14, 0.02], [-0.06, 0.74, 0.05, 0.08, -0.16, 0.86, 0.16, 0.11, -0.28, 1.0, 0.12, 0.07, -0.24, 1.1, 0.12, 0.02], [0.08, 0.74, 0.05, 0.08, 0.2, 0.86, 0.14, 0.11, 0.24, 1.0, 0.12, 0.07, 0.34, 1.08, 0.12, 0.02]].map((t) => comb(t));
const ANTLER = supple([0.4, 0.6, 0.56, 0.11, 0.52, 0.78, 0.6, 0.11, 0.7, 0.94, 0.54, 0.095, 0.82, 1.04, 0.46, 0.08, 0.86, 1.17, 0.4, 0.035]), SPUR = supple([0.56, 0.82, 0.6, 0.1, 0.55, 0.96, 0.62, 0.075, 0.46, 1.1, 0.58, 0.035]);
const dragonsluck = (x, v, n, ax, h) => {
  tint(v - lip(ax) + 0.03 * sin(ax * 40), FUR, TOOTH);
  if (ax > 0.98) { const a = atan2(v - 0.1, n - 0.04), r = hypot(v - 0.1, n - 0.04); tint(0.25 - cos(a * (r > 0.2 ? 8 : 5)) * sin(r * 34), PAD, TRIM); }
  tint(0.35 - sin(ax * 17 + v * 9) * sin(v * 15 - ax * 4), SUIT, TRIM);
  if (v < -0.6) return;
  for (const t of MANE) strand(ax, v, n, t, HAIR, { k: 0.03, groove: 0.016, many: 5 });
  for (const t of TUFT) strand(x, v, n, t, HAIR, { k: 0.03, groove: 0.016, many: 5 });
  strand(ax, v, n, ANTLER, HORN, { groove: 0 }); strand(ax, v, n, SPUR, HORN, { groove: 0, k: 0.05 });
  if (n > 0.2 && v > 0.3) { add(egg(x, v - 0.6, h - 0.16, 0.11, 0.12, 0.1), TRIM); add(plate(poly(ax, v, [0, 0.86, 0.17, 0.68, 0.13, 0.62, 0, 0.74]), h, 0, 0.24), GEM); }
};

// Gracefallen: broad black feathers, each with a rib and slanting barbs and a frayed end, fold down over the head, three
// on a side, and one stands up behind. A golden halo with long spikes runs round behind the two in front, a red orb
// glows in the gap between them, and small red eyes in a black face.
const quill = (pts, face) => {
  // Points [x, v, n, half the width, ...], a smooth curve; at each the way along, the way across and the way out.
  const c = supple(pts, 2), m = c.length / 4, out = []; let far = 0;
  for (let i = 0; i < m; i++) {
    const p = (j, k) => c[clamp(j, 0, m - 1) * 4 + k], T = [0, 1, 2].map((k) => p(i + 1, k) - p(i - 1, k)), l = hypot(...T), t = T.map((a) => a / l);
    const g = face ?? [p(i, 0) / 0.7, (p(i, 1) - 0.14) / 0.58, p(i, 2) / 0.46 + 1.1], e = g[0] * t[0] + g[1] * t[1] + g[2] * t[2], N = g.map((a, k) => a - e * t[k]), o = hypot(...N), u = N.map((a) => a / o);
    if (i) far += hypot(p(i, 0) - p(i - 1, 0), p(i, 1) - p(i - 1, 1), p(i, 2) - p(i - 1, 2));
    out.push(p(i, 0), p(i, 1), p(i, 2), p(i, 3), far, ...u, t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]);
  }
  return Object.assign(out, { mid: c.mid, r: c.r + 0.08, far });
};
const feather = (x, v, n, f) => {
  const g = away(x, v, n, f.mid) - f.r; if (g > dist()) return; if (g > 0.25) { add(g, HAIR); return; }
  let best = 1e9, at = 0, s = 0, last = f.length - 22;
  for (let i = 0; i <= last; i += 11) {
    const dx = f[i + 11] - f[i], dy = f[i + 12] - f[i + 1], dz = f[i + 13] - f[i + 2], px = x - f[i], py = v - f[i + 1], pz = n - f[i + 2], t = (px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz), c = t < 0 ? 0 : t > 1 ? 1 : t;
    const a = px - c * dx, b = py - c * dy, e = pz - c * dz, d = a * a + b * b + e * e;
    if (d < best) { best = d; at = i; s = i === 0 && t < 0 || i === last && t > 1 ? t : c; }
  }
  if (sqrt(best) - 0.32 > dist()) return;
  const c = clamp(s), k = (j) => f[at + j] + (f[at + 11 + j] - f[at + j]) * c, a = x - k(0), b = v - k(1), e = n - k(2), W = k(3);
  const out = a * k(5) + b * k(6) + e * k(7), side = a * k(8) + b * k(9) + e * k(10), w = abs(side), way = f[at + 4] + (f[at + 15] - f[at + 4]) * s;
  // Barbs run out from the rib and down, at a small angle; the edge and the tip end where they do.
  const barb = sin((way * 0.6 - w) * 42), end = way - f.far - 0.08 * sin(side * 40 + 1);
  const d = smax(smax(w - W + 0.035 * barb, max(end, -0.05 - way), 0.02), abs(out + 0.08 * w + 0.5 * w * w) - 0.045 - 0.016 * barb - 0.03 * smooth(0.045, 0.015, w), 0.02) * 0.7;
  if (d >= dist()) return;
  add(d, HAIR);
  // The rib and the upper part have a gray sheen, and the barbs carry it on along the edge that looks up; the very edge is black.
  const lit = way < f.far * (0.3 + 0.1 * barb) || side * k(9) > 0.45 * W * abs(k(9)) && way < f.far * 0.8 && barb > 0.2;
  if (w > W - 0.05 || end > -0.04) paint(-1, LID); else if (lit || w < 0.022 && way < f.far * 0.85) paint(-1, EXTRA);
};
const on = (pts) => { const o = []; for (let i = 0; i < pts.length; i += 4) o.push(...seat(pts[i], pts[i + 1], pts[i + 2]).slice(0, 3), pts[i + 3]); return o; };
const FEATHERS = [
  quill([0.34, 0.74, 0.06, 0.1, 0.4, 0.96, 0.06, 0.15, 0.42, 1.2, 0.0, 0.1], [0.2, 0, 1]),
  quill(on([-0.5, 0.8, 0.06, 0.16, -0.8, 0.5, 0.1, 0.22, -0.98, 0.1, 0.1, 0.22, -1.0, -0.42, 0.1, 0.13])), quill(on([0.5, 0.82, 0.06, 0.16, 0.84, 0.5, 0.1, 0.22, 1.0, 0.1, 0.1, 0.22, 1.02, -0.36, 0.1, 0.13])),
  quill(on([-0.34, 0.84, 0.12, 0.14, -0.6, 0.54, 0.24, 0.2, -0.74, 0.14, 0.28, 0.2, -0.7, -0.26, 0.3, 0.12])), quill(on([0.36, 0.86, 0.12, 0.16, 0.66, 0.56, 0.26, 0.22, 0.76, 0.12, 0.34, 0.22, 0.5, -0.42, 0.38, 0.12])),
];
const FRONT = [quill([-0.1, 1.04, 0.66, 0.13, -0.27, 0.9, 0.88, 0.16, -0.42, 0.62, 1.0, 0.18, -0.5, 0.36, 1.0, 0.18, -0.54, 0.14, 0.92, 0.13]), quill([0.14, 1.08, 0.66, 0.15, 0.24, 0.92, 0.88, 0.19, 0.29, 0.68, 1.02, 0.21, 0.18, 0.42, 1.08, 0.2, -0.04, 0.2, 1.06, 0.13])];
const HALO = [0, 0.61, 0.76, 0, 0.2, 0.98, 1, 0, 0, 0, 0.98, -0.2], ORB = seat(-0.14, 0.5, 0.08);
const SPIKES = [[92, 0.24, 0.12], [172, 0.42, 0.13], [6, 0.42, 0.13], [134, 0.24, 0.08], [290, 0.17, 0.075]].map(([a, l, r]) => [cos(a * PI / 180), sin(a * PI / 180), l, r]);
const gracefallen = (x, v, n, ax, h) => {
  if (ax > 0.98) { const p = v - 0.1, q = n - 0.04, r = hypot(p, q); tint(min(abs(r - 0.29) - 0.025, abs(r - 0.13) - 0.02, max(abs(abs(p) - abs(q)) - 0.025, r - 0.27)), PAD, TRIM); }
  if (v > 0.5 && ax > 0.4 && n > -0.25) tint(max(-0.07 - poly(ax, v, [0.97, 1.12, 0.3, 0.8, 0.97, 0.3]), -abs(hypot(ax - 0.84, v - 0.86) - 0.02)), BODY, TRIM);
  if (v < -0.65) return;
  add(smax(h - 0.05, 0.36 - v, 0.05), HAIR);
  for (const f of FEATHERS) feather(x, v, n, f);
  turn(x, v, n, ORB); add(egg(x - ORB[0], v - ORB[1], OUT, 0.19, 0.25, 0.17), GEM); add(hypot(hypot(x + 0.13, v - 0.58) - 0.12, OUT - 0.14) - 0.032, GEAR);
  if (away(x, v, n, HALO) - 0.95 < dist()) {
    lay(x, v, n, HALO); const r = hypot(P, Q); add(hypot(r - 0.49, OUT) - 0.055, GEAR);
    for (const [c, s, l, w] of SPIKES) { const u = P * c + Q * s - 0.45, t = P * s - Q * c; add(max((abs(t) + abs(OUT)) * 0.8 - w * (1 - u / l), -u - 0.06) * 0.75, GEAR); }
  }
  for (const f of FRONT) feather(x, v, n, f);
};

// Streetlight: a thick visor of clear glass into which color was poured: gold and brown swirl along the rim, teal on the
// right, two white streaks up to the right, cream in the middle. It splashes over the crown in four drops of clear glass
// on stems. A coral nose, a white muzzle with a white bib, and a calico coat.
const DROPS = [[-0.52, 0.76, 0.32, 0.12, -0.62, 1.02, 0.3, 0.05, 0.1], [-0.3, 0.86, 0.34, 0.14, -0.06, 1.09, 0.34, 0.055, 0.14], [0.16, 0.86, 0.34, 0.12, 0.26, 1.02, 0.36, 0.05, 0.11], [0.58, 0.66, 0.36, 0.15, 0.58, 1.07, 0.3, 0.06, 0.14]];
// Shapes in the resin, laid over each other: [points of a flat tube, part].
const POURS = [
  [[-0.78, 0.5, 0, 0.05, -0.62, 0.7, 0, 0.13, -0.36, 0.86, 0, 0.05], TONGUE], [[0.08, 0.7, 0, 0.02, 0.3, 0.76, 0, 0.05, 0.5, 0.78, 0, 0.02], TONGUE],
  [[0.86, 0.66, 0, 0.05, 0.66, 0.5, 0, 0.16, 0.5, 0.3, 0, 0.15, 0.24, 0.16, 0, 0.09, -0.1, 0.12, 0, 0.03], GEAR],
  [[-0.66, 0.34, 0, 0.02, -0.5, 0.56, 0, 0.06, -0.2, 0.76, 0, 0.09, 0.1, 0.86, 0, 0.06, 0.34, 0.9, 0, 0.02], TRIM], [[-0.5, 0.36, 0, 0.03, -0.24, 0.5, 0, 0.1, 0.08, 0.46, 0, 0.13, 0.24, 0.34, 0, 0.06, 0.0, 0.24, 0, 0.05, -0.36, 0.24, 0, 0.03], GEM],
  [[0.02, 0.4, 0, 0.03, 0.2, 0.52, 0, 0.075, 0.46, 0.64, 0, 0.075, 0.8, 0.66, 0, 0.03], TRIM],
].map(([t, m]) => [supple(t, 2), m]);
const streetlight = (x, v, n, ax, h) => {
  tint(max(ax - 0.5 - 0.05 * sin(v * 30), v - lip(ax) - 0.1), FUR, TOOTH);
  tint(0.1 - sin(ax * 9 + v * 5) - 0.5 * sin(v * 14), SUIT, MARK);
  if (ax > 0.98) { const r = hypot(v - 0.1, n - 0.04); tint(max(r - 0.24, abs(n - 0.04) < 0.025 ? 1 : -1), PAD, GEM); }
  padRing(ax, v, n, MARK, 0.26, 0.03);
  if (v > 0.62 && ax > 0.3 && n > -0.25) { tint(-1, BODY, PAD); tint(poly(ax, v, [0.92, 1.02, 0.5, 0.8, 0.92, 0.5]), PAD, GEM); }
  if (v < -0.4) return;
  const d = smax(h - 0.2 + 0.05 * v - 0.03 * smooth(0.12, 0, abs(v)), -0.08 + 0.06 * ax - v, 0.07);
  if (d < dist()) add(d, VISOR);
  if (v > 0.35) for (const [a, b, c, r, e, f, g, s, o] of DROPS) {
    melt(limb(x, v, n, a, b, c, e, f, g, r, s), 0.12, v < b + 0.45 * (f - b) ? VISOR : EXTRA); const i = x - e, j = v - f, w = hypot(i, j, n - g) - o; melt(w, 0.05, EXTRA);
    if (w < 0.01 && n > g) { paint(max(0.8 * o - hypot(i, j), n - g - 0.7 * o), HORN); paint(max(abs(hypot(i, j) - 0.58 * o) - 0.2 * o, abs(atan2(j, i) + 0.8) - 0.8), LID); paint(hypot(i + 0.3 * o, j - 0.3 * o) - 0.32 * o, EYE); }
  }
  if (material() === VISOR && dist() < 0.006) {
    // The whole of it is stirred a little, so that no edge runs straight.
    const p = x + 0.04 * sin(v * 9 + x * 3), q = v + 0.035 * sin(x * 8 + 1), r = hypot((p + 0.02) * 0.62, q - 0.42), a = atan2(q - 0.42, p * 0.62);
    const f = r * 34 + 1.4 * sin(a * 2 + 0.5) + 0.8 * sin(p * 6 - q * 5);
    paint(0.45 - sin(f), HORN);
    if (n > -0.1) for (const [t, m] of POURS) { const e = tube(p, q, 0, t); paint(e, m); if (m === GEM) paint(max(abs(e + 0.045) - 0.012, e), VISOR); }
    // The window in the glass.
    paint(max(abs(hypot(x + 0.1, v - 0.1) - 0.74) - 0.02, abs(atan2(v - 0.1, x + 0.1) - 2.55) - 0.24, 0.1 - n), EYE);
  }
};

// Snoozeville: a grey dog with pink ears has curled up on the other one's face and sleeps, its head on the left, a white
// paw before each cheek and the white tip of the tail over its back. Of Sirius only the nose and the wide mouth show.
const TILT = [cos(0.3), sin(0.3)], PAWS = [[0.86, -0.08, 0.62], [0.3, 0.06, 0.98], [-0.74, -0.24, 0.66]];
const snoozeville = (x, v, n, ax, h) => {
  tint(v - lip(ax) - 0.02, FUR, TOOTH);
  if (ax > 1) { const p = v - 0.1, q = n - 0.04; tint(hypot(p, q) - 0.25, PAD, GEM); tint(min(line(p, q, -0.12, 0, 0.12, 0, 0.03), hypot(abs(p) - 0.13, abs(q) - 0.035) - 0.04), GEM, TOOTH); }
  if (ax > 0.3 && v > 0.62 && n > -0.25) { tint(-1, BODY, MARK); tint(max(poly(ax, v, [0.92, 1.02, 0.5, 0.8, 0.92, 0.5]), -0.14 - n), MARK, GEM); }
  if (v < -0.65) return;
  if (h > 0.9) { add(h - 0.65, HAIR); return; }
  // Body, haunch, legs and the tail.
  add(egg(x - 0.36, v - 0.46, n - 0.42, 0.58, 0.4, 0.42), HAIR);
  add(egg(x - 0.72, v - 0.34, n - 0.44, 0.29, 0.36, 0.37), HAIR);
  melt(limb(x, v, n, 0.82, 0.26, 0.55, 0.86, 0.02, 0.6, 0.15, 0.12), 0.04, HAIR);
  add(limb(x, v, n, 0.06, 0.2, 0.84, 0.24, 0.1, 0.96, 0.13, 0.11), HAIR);
  add(limb(x, v, n, -0.64, 0.1, 0.6, -0.72, -0.12, 0.66, 0.13, 0.11), HAIR);
  for (const [a, b, c] of PAWS) if (hypot(x - a, v - b, n - c) < 0.45) { add(egg(x - a, v - b, n - c, 0.14, 0.14, 0.12), TRIM); for (let i = -1; i < 2; i++) melt(egg(x - a - i * 0.085, v - b + 0.1, n - c - 0.06, 0.055, 0.075, 0.06), 0.02, TRIM); }
  for (const [a, b, r] of [[0.34, 1.0, 0.12], [0.5, 1.06, 0.12], [0.64, 0.98, 0.1]]) melt(limb(x, v, n, 0.5, 0.8, 0.42, a, b, 0.42, r, 0.03), 0.03, TRIM);
  // The head, tilted.
  const u = x + 0.35, w = v - 0.3, p = u * TILT[0] + w * TILT[1], q = w * TILT[0] - u * TILT[1], s = n - 0.68;
  if (hypot(p, q, s) > 1.1) return;
  add(egg(p, q, s, 0.47, 0.34, 0.38), HAIR);
  melt(egg(p + 0.1, q + 0.14, s - 0.28, 0.27, 0.16, 0.18), 0.05, HAIR);
  const t = poly(abs(p) - 0.27, q, [-0.22, 0.14, -0.12, 0.48, 0.04, 0.7, 0.16, 0.42, 0.22, 0.06]);
  add(smax(t, abs(s) - 0.1, 0.04), HAIR); carve(max(t + 0.055, 0.04 - s), 0.02, GEM);
  add(egg(p + 0.13, q + 0.05, s - 0.44, 0.095, 0.065, 0.06), NOSE);
  for (const a of [-0.32, 0.13]) { const i = p - a, j = q - 0.06; add(egg(i, j, s - 0.31, 0.12, 0.085, 0.07), HAIR); carve(max(abs(hypot(i, j - 0.06) - 0.115) - 0.02, j, 0.1 - s), 0.02, MARK); }
};

// Ludi Florae: a posy that covers the head down to the nose: four coral roses, two pink and two purple ones, and dark
// green leaves all round.
const ROSES = [[0.12, 0.25, 0.2, 0.43, HORN], [0.02, 0.72, 0.18, 0.42, HORN], [-0.48, 0.7, 0.12, 0.35, HORN], [-0.48, 0.26, 0.16, 0.34, TRIM], [0.68, 0.16, 0.1, 0.29, TRIM], [0.56, 0.6, 0.12, 0.33, MARK], [-0.84, 0.46, 0.02, 0.2, MARK]].map(([x, v, t, r, m]) => [frame(x, v, t), r, m]);
const LEAVES = [[0.9, 0.42, 15], [0.86, -0.02, -30], [0.52, -0.12, -65], [-0.4, -0.04, -115], [-0.82, 0.08, 200], [0.86, 0.74, 35], [0.36, 0.98, 70], [-0.24, 1.0, 105], [-0.82, 0.74, 150]].map(([x, v, a]) => [frame(x, v, 0.09), cos(a * PI / 180), sin(a * PI / 180)]);
const petals = (r, a, s, R, many, at, size, high, phase, m) => {
  const w = 2 * PI / many, f = (a + phase) / w, b = (f - floor(f + 0.5)) * w;
  for (let i = 0; i < 2; i++) { const c = i ? b - (b < 0 ? -w : w) : b, p = r * cos(c) - at * R, q = r * sin(c); add(egg(p, q, s - high * R - 0.28 * q - 0.35 * p, size * R, size * R * 1.15, 0.13 * R) * 0.8, m); }
};
const ludiflorae = (x, v, n, ax, h) => {
  if (ax > 1) tint(0.2 - sin((v + 0.15 * sin(n * 9)) * 44), PAD, GEAR);
  if (v < -0.6) return;
  add(smax(h - 0.05, 0.02 - v, 0.05), HAIR);
  for (const [f, c, s] of LEAVES) {
    const g = away(x, v, n, f) - 0.42; if (g > dist()) continue; if (g > 0.15) { add(g, HAIR); continue; }
    lay(x, v, n, f);
    const p = P * c + Q * s, q = abs(Q * c - P * s);
    add(smax(hypot(p, q + 0.22) - 0.42 - 0.015 * sin(p * 42), abs(OUT + 0.12 * q - 0.3 * p * p) - 0.035, 0.03) * 0.8, HAIR);
    carve(max(q - 0.014, -OUT - 0.02), 0.03);
  }
  for (const [f, R, m] of ROSES) {
    const g = away(x, v, n, f) - 1.25 * R; if (g > dist()) continue; if (g > 0.15) { add(g, m); continue; }
    lay(x, v, n, f);
    const r = hypot(P, Q), a = atan2(Q, P);
    petals(r, a, OUT, R, 5, 0.6, 0.46, 0, 0.3, m);
    petals(r, a, OUT, R, 5, 0.36, 0.34, 0.22, 0.95, m);
    add(egg(r, 0, OUT - 0.26 * R, 0.24 * R, 0.24 * R, 0.3 * R), m);
    const b = r / (0.12 * R) - a / (2 * PI); carve(max(abs(b - round(b)) * 0.12 * R - 0.012, r - 0.2 * R, 0.4 * R - OUT), 0.02);
  }
};

// Frozen Delight: mint ice cream pulled down over the eyes in two fat folds and whipped up on the crown, with chocolate
// sauce, a cherry, a leaf of mint, two rolled wafers and white sprinkles. The block is a waffle.
const SAUCE = [[-0.26, 0.7, 0.12], [0.3, 0.72, 0.14], [-0.14, 0.6, 0.1], [0.1, 0.5, 0.075], [-0.42, 0.58, 0.05], [0.34, 0.54, 0.055]];
const CRUMBS = Array.from({ length: 22 }, (_, i) => [-0.75 + 1.5 * ((i * 0.618) % 1), 0.44 + 0.4 * ((i * 0.382 + 0.13) % 1)]);
const frozendelight = (x, v, n, ax, h) => {
  if (v > 0.62 && ax > 0.4 && n > -0.25) tint(-1, BODY, FUR);
  tint(min(abs((x * 3.2 + v * 3.2) % 1), abs((x * 3.2 - v * 3.2) % 1)) - 0.13, BODY, TRIM);
  tint(-0.1 - sin(atan2(v + 0.2, x) * 22), COLLAR, TOOTH);
  tint(disc(x, v + 0.5, 0.34, 0.3), FUR, MUZZLE);
  if (v < -0.4) return;
  tint(-0.45 - v, SUIT, VISOR);
  const w = v + 0.05 * sin(x * 4 + 0.6), roll = w < 0.42 ? 0.13 * sqrt(abs(sin(PI * clamp((w + 0.12) / 0.27, 0, 2)))) : 0.05;
  const d = smax(h - 0.09 - roll - 0.018 * sin((x * 0.5 + v * 2.2) * 9), -0.1 - w, 0.06) * 0.8;
  if (d < dist()) {
    add(d, VISOR);
    paint(max(abs(w - 0.02 - 0.05 * sin(x * 5)) - 0.03, x - 0.4), EXTRA); paint(max(abs(w - 0.3 - 0.06 * sin(x * 4 + 2)) - 0.04, -0.5 - x), EXTRA); paint(abs(w - 0.55 - 0.1 * x) - 0.03, EXTRA);
    if (v > 0.4) { let c = 9; for (const [a, b] of CRUMBS) c = min(c, hypot(x - a, v - b)); paint(c - 0.036, TOOTH); }
  }
  if (v < 0.25) return;
  let s = disc(x, v - 0.78, 0.36, 0.24); for (const [a, b, r] of SAUCE) s = min(s, hypot(x - a, v - b) - r);
  s = min(s, line(x, v, -0.14, 0.7, -0.14, 0.6, 0.08), line(x, v, 0.1, 0.7, 0.1, 0.5, 0.06));
  add(plate(s, h, 0, 0.21, 0.06), MARK);
  add(egg(x + 0.02, v - 0.86, n - 0.54, 0.25, 0.22, 0.23), GEM);
  for (const [a, b, c, e, f, g] of [[-0.62, 0.68, 0.14, -0.88, 1.08, 0.14], [-0.38, 0.78, 0.24, -0.52, 1.14, 0.24]]) { const t = limb(x, v, n, a, b, c, e, f, g, 0.13), l = hypot(a - e, b - f), k = ((x - e) * (a - e) + (v - f) * (b - f)) / l; add(smax(t, -k, 0.02), HORN); paint(max(abs(k - 0.24) - 0.05, t - 0.02), MARK); paint(max(-0.02 - t - 0.09 * (k < 0.02), k - 0.02, hypot(t + 0.13) - 0.05), MARK); }
  const p = (x - 0.46) * 0.5 + (v - 0.96) * 0.866, q = abs((x - 0.46) * 0.866 - (v - 0.96) * 0.5);
  add(smax(hypot(p, q + 0.12) - 0.33 - 0.02 * sin(p * 40), abs(n - 0.44 - 0.4 * q) - 0.045, 0.03) * 0.85, HAIR); carve(max(q - 0.016, 0.44 - n, abs(p) - 0.27), 0.03);
};

// Helldiner: a golden gladiator's helmet. A ridge over the crown with a red plume that curls to the right, a double band
// across the brow, and below it a mask with dark slits whose cheeks run down to points on either side of the snout.
const MASK = [0.0, 0.42, 0.0, 0.14, 0.1, 0.14, 0.17, 0.04, 0.2, -0.3, 0.29, -0.48, 0.4, -0.47, 0.88, -0.1, 0.94, 0.12, 0.86, 0.42], SLIT = [0.2, 0.29, 0.74, 0.25, 0.72, 0.1, 0.4, 0.09, 0.34, 0.16, 0.22, 0.16], CHEEK = [0.28, 0.05, 0.36, 0.01, 0.82, 0.01, 0.82, -0.08, 0.36, -0.4, 0.28, -0.32];
const PLUME = [supple([-0.04, 0.74, 0.7, 0.1, -0.12, 0.9, 0.68, 0.16, -0.06, 1.04, 0.6, 0.17, 0.12, 1.07, 0.54, 0.13, 0.28, 0.98, 0.56, 0.03], 6), supple([0.14, 1.02, 0.62, 0.1, 0.03, 0.88, 0.76, 0.17, 0.02, 0.68, 0.86, 0.19, 0.18, 0.5, 0.9, 0.14, 0.38, 0.5, 0.86, 0.08, 0.5, 0.64, 0.8, 0.02], 6)];
const helldiner = (x, v, n, ax, h) => {
  tint(-0.2 - v, FUR, MUZZLE);
  if (v < -0.6 || h > 0.8) return;
  const w = v + 0.1 * x * x, g = min(h, egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58));
  add(smax(h - 0.09, 0.3 - w, 0.04), GEAR);
  add(plate(poly(ax, v, [0, 0.4, 0.17, 0.4, 0.13, 0.9, 0, 1.1]), h, 0, 0.17, 0.04), GEAR);
  const m = poly(ax, w, MASK), s = poly(ax, w, SLIT);
  if (m < 0.3) {
    add(plate(m, g, -0.1, 0.17, 0.04) * 0.9, EXTRA);
    carve(max(poly(ax, w, CHEEK), 0.12 - g), 0.02, GEAR); carve(max(line(ax, w, 0.36, -0.2, 0.8, 0.0, 0.016), 0.09 - g), 0.02, TRIM);
    carve(max(s, 0.03 - g), 0.02, MARK);
  }
  add(smax(abs(w - 0.45) - 0.1, max(h - 0.23, ax - 0.98), 0.05), EXTRA); carve(max(abs(w - 0.45) - 0.022, 0.18 - h), 0.03, TRIM);
  if (v > 0.3) { strand(x, v, n, PLUME[0], HAIR, { groove: 0.028, many: 7 }); strand(x, v, n, PLUME[1], HORN, { groove: 0.028, many: 7 }); }
};

// Merfolk Monarch: the head is a breaking wave, white foam at the crown and deep blue over the brows, and a golden crown
// with five balls sits askew on its right. Narrow pale eyes; a cross like an ankh on the blue ear cups.
const SURF = [
  [0.3, 0.9, 0.04, 0.12, -0.1, 0.92, 0.1, 0.16, -0.45, 0.84, 0.08, 0.16, -0.75, 0.6, 0.04, 0.13, -0.92, 0.3, 0.04, 0.08],
  [-0.6, 0.32, 0.1, 0.1, -0.8, 0.16, 0.12, 0.12, -0.92, -0.1, 0.08, 0.04],
  [0.3, 0.38, 0.14, 0.08, 0.5, 0.3, 0.18, 0.13, 0.76, 0.2, 0.14, 0.13, 0.92, -0.06, 0.08, 0.04],
  [0.5, 0.52, 0.12, 0.08, 0.24, 0.52, 0.2, 0.12, 0.0, 0.44, 0.22, 0.12, -0.06, 0.26, 0.24, 0.1, 0.12, 0.2, 0.26, 0.075, 0.2, 0.32, 0.28, 0.04],
  [0.36, 0.66, 0.1, 0.1, 0.04, 0.74, 0.2, 0.14, -0.3, 0.7, 0.2, 0.16, -0.6, 0.48, 0.18, 0.15, -0.52, 0.25, 0.22, 0.12, -0.28, 0.27, 0.26, 0.09, -0.28, 0.43, 0.28, 0.05],
].map((t) => comb(t, 4));
const CROWN = (() => { const a = [0.36, 0.7, 0.6], l = hypot(...a), N = a.map((c) => c / l), k = hypot(1 - N[0] ** 2, N[0] * N[1], N[0] * N[2]), T = [(1 - N[0] ** 2) / k, -N[0] * N[1] / k, -N[0] * N[2] / k]; return [0.32, 0.62, 0.38, ...N, ...T, N[1] * T[2] - N[2] * T[1], N[2] * T[0] - N[0] * T[2], N[0] * T[1] - N[1] * T[0]]; })();
const merfolkmonarch = (x, v, n, ax, h) => {
  if (ax > 1) { const p = v - 0.1, q = n - 0.04; tint(min(line(p, q, -0.28, 0, 0.3, 0, 0.045), line(p, q, 0.05, -0.28, 0.05, 0.28, 0.04)), PAD, GEAR); }
  tint(v - lip(ax) - 0.02, FUR, EXTRA);
  tint(0.1 - sin(ax * 8 + v * 9), SUIT, EXTRA);
  if (v < -0.4) return;
  add(smax(h - 0.05, 0.26 - v, 0.05), HAIR);
  for (const t of SURF) strand(x, v, n, t, HAIR, { k: 0.04, groove: 0.02, many: 4 });
  if (material() === HAIR && dist() < 0.05) { paint(v - 0.2 - 0.06 * sin(x * 8), EXTRA); paint(max(abs(LAST + 0.35) - 0.22, 0.36 - v, x - 0.5), TRIM); paint(disc(x + 0.3, v - 0.94, 0.62, 0.2) - 0.04 * sin(x * 12), TRIM); }
  lay(x, v, n, CROWN);
  const far = hypot(P, Q, OUT - 0.2) - 0.8;
  if (far > dist()) return;
  if (far > 0.2) { add(far, GEAR); return; }
  const r = hypot(P, Q), a = atan2(Q, P) / (2 * PI) * 5 + 0.25, c = a - round(a), R = 0.37 + 0.28 * max(0, OUT), top = 0.2 + 0.26 * (1 - 2 * abs(c)) ** 1.6;
  add(max(r - 0.37, OUT - 0.1), GEM);
  add(smax(abs(r - R) - 0.04, max(OUT - top, -0.12 - OUT), 0.03) * 0.75, GEAR);
  const b = c * 2 * PI / 5; add(hypot(r * cos(b) - 0.5, r * sin(b), OUT - 0.49) - 0.085, GEAR);
};

// Dopeboi: heavy green lids over two eyes full of swirling colors. The skull is open on the right, with pink brain
// round white kernels, a green pipe with a yellow mouth stands on the left, and pink plasters hold the brows together.
const BRAIN = [[-0.12, 0.62, 0.06, 0.08, 0.12, 0.6, 0.14, 0.085, 0.4, 0.6, 0.14, 0.085, 0.64, 0.46, 0.13, 0.085, 0.76, 0.24, 0.1, 0.06], [-0.1, 0.92, 0.04, 0.07, 0.14, 0.94, 0.12, 0.085, 0.42, 0.86, 0.14, 0.085, 0.68, 0.68, 0.12, 0.085, 0.84, 0.4, 0.08, 0.06], [0.56, 0.78, 0.1, 0.05, 0.58, 0.66, 0.16, 0.075, 0.7, 0.52, 0.14, 0.06]].map((t) => comb(t));
const DYES = [EYE, IRIS, EXTRA, GEM];
const dopeboi = (x, v, n, ax, h) => {
  tint(max(v - lip(ax) + 0.02, 0.35 - sin(ax * 15 + 1.2 + 0.8 * sin(v * 9))), FUR, TOOTH);
  if (n > 0.2 && v < -0.45) paint(disc(x, v + 0.68, 0.13, 0.24), MUZZLE);
  tint(0.55 - sin(ax * 14 + v * 7) * sin(v * 16 - ax * 5), SUIT, TRIM);
  if (dist() < 0.05) { const f = v * 7.5 + (x < 0 ? 3 : -3.4) * x + 0.8 * sin(x * 13 + v * 3); tint(-1, EYE, DYES[((floor(f) % 4) + 4) % 4]); }
  if (v < 0.05 || h > 0.9) return;
  // The brows, thick rolls that hang to the outside.
  melt(limb(ax, v, n, 0.14, 0.36, 0.62, 0.46, 0.46, 0.56, 0.11, 0.14), 0.06, FUR); melt(limb(ax, v, n, 0.46, 0.46, 0.56, 0.8, 0.22, 0.32, 0.14, 0.1), 0.06, FUR);
  if (v > 0.2) {
    if (n > -0.15) add(plate(disc(x - 0.36, v - 0.74, 0.46, 0.24), h, -0.1, 0.09 + 0.035 * sin(x * 40) * sin(v * 40), 0.04) * 0.8, TOOTH);
    for (const t of BRAIN) strand(x, v, n, t, HAIR, { groove: 0.01, many: 4 });
    for (const [a, b, l] of [[-0.02, 0.5, 0.15], [0.0, 0.35, 0.12]]) add(limb(x, v, h, a - l, b - 0.02, 0.16, a + l, b + 0.03, 0.16, 0.052), HAIR);
    const p = limb(x, v, n, -0.22, 0.64, 0.5, -0.38, 1.04, 0.66, 0.12, 0.15), k = (x + 0.38) * -0.34 + (v - 1.02) * 0.86 + (n - 0.66) * 0.38;
    add(smax(p, k, 0.02), GEAR); add(smax(p - 0.04, abs(k) - 0.05, 0.03), MARK); paint(max(p + 0.05, -k), EYE);
  }
};

// Team Carrier: a yellow helmet pleated like a shell, with a golden rim, a golden crescent on the front and a black
// brushstroke sign above it. Under it a tan face with a pink nose that looks askance, brown jowls and a tan goatee.
const SIGN = [[-0.2, 0.94, -0.17, 0.7], [-0.08, 1.0, -0.06, 0.66], [0.05, 1.0, 0.06, 0.66], [-0.26, 0.9, 0.14, 0.92], [-0.2, 0.78, 0.14, 0.8], [0.1, 0.98, 0.26, 0.93], [0.26, 0.93, 0.2, 0.82], [0.2, 0.82, 0.08, 0.8]];
const teamcarrier = (x, v, n, ax, h) => {
  tint(max(lip(ax) - v, ax - 0.78), FUR, EXTRA);
  tint(disc(x, v + 0.66, 0.2 + 0.02 * sin(v * 30), 0.26), FUR, MUZZLE);
  tint(0.45 - sin(ax * 12 - v * 15 + sin(v * 7)), SUIT, MARK);
  padRing(ax, v, n, MARK, 0.29, 0.03);
  if (v < -0.1 || h > 0.7) return;
  const w = v + 0.03 + 0.1 * x * x, a = atan2(x, v + 0.5) * 7;
  add(smax(h - 0.09 - 0.06 * sqrt(abs(cos(a * 1.5))) - 0.06 * smooth(0.5, 0, ax) * smooth(0.5, 0.9, v), 0.34 - w, 0.04) * 0.85, GEAR);
  add(smax(abs(w - 0.33) - 0.075, max(h - 0.2, ax - 0.98), 0.05), TRIM);
  add(plate(max(hypot(x, v - 0.57) - 0.3, 0.22 - hypot(x, v - 0.69)), h, 0, 0.25, 0.03), TRIM);
  if (v > 0.45 && n > 0) { let d = 9; for (const [p, q, r, s] of SIGN) d = min(d, line(x, v, p, q, r, s, 0.03)); add(plate(d, h, 0, 0.23, 0.02), MARK); }
};

export const COSTUMES = {
  taekwonbot: costume('Taekwon Bot', dog(taekwonbot, { eyes: false, wrinkles: false })),
  tsquad: costume('T-squad', dog(tsquad, { wrinkles: false, eyes: { at: 0.37, up: 0.08, r: 0.18, deep: 0.5, open: 0.22, slant: 0.2, pupil: 0.09 } })),
  dragonsluck: costume("Dragon's Luck", dog(dragonsluck, { wrinkles: false, eyes: { at: 0.4, up: 0.05, r: 0.16, deep: 0.54, open: 0.4, slant: 0.4, pupil: 0.07 } })),
  gracefallen: costume('Gracefallen', dog(gracefallen, { wrinkles: false, eyes: { at: 0.31, up: 0.02, r: 0.15, open: 0.25, slant: 0.5, pupil: 0.05 } })),
  streetlight: costume('Streetlight', dog(streetlight, { eyes: false, wrinkles: false })),
  snoozeville: costume('Snoozeville', dog(snoozeville, { eyes: false, wrinkles: false })),
  ludiflorae: costume('Ludi Florae', dog(ludiflorae, { eyes: false, wrinkles: false })),
  frozendelight: costume('Frozen Delight', dog(frozendelight, { eyes: false, wrinkles: false })),
  helldiner: costume('Helldiner', dog(helldiner, { eyes: false, wrinkles: false })),
  merfolkmonarch: costume('Merfolk Monarch', dog(merfolkmonarch, { wrinkles: false, eyes: { at: 0.36, up: 0.04, r: 0.15, open: 0.05, slant: 0.35, pupil: 0 } })),
  dopeboi: costume('Dopeboi', dog(dopeboi, { wrinkles: false, eyes: { at: 0.42, up: 0.08, r: 0.29, deep: 0.41, open: 0.3, slant: -0.28, pupil: 0, lid: 0.07 } })),
  teamcarrier: costume('Team Carrier', dog(teamcarrier, { wrinkles: false, eyes: { r: 0.15, up: 0.05, open: 0.12, slant: 0.5, pupil: 0.062, look: [0.03, 0.0], lid: 0.06 } })),
};
