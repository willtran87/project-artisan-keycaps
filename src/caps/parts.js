// Body parts that many sculpts share: faces, ears, paws, thorns, teeth. Each one
// adds itself to the sculpt being built (see sdf.js); numbers named m, skin, eye
// and so on are material indexes.

import {
  begin, add, melt, carve, paint, dist, clamp, smax, ball, egg, box, limb, disc, poly, down, cap, tube, coil,
} from '../render/sdf.js';

const { abs, max, min, hypot, atan2, sin, cos, round, floor, PI } = Math;

/** Fold x into the nearest of n evenly spaced places, w apart. */
export const every = (x, n, w) => { const o = (n - 1) / 2; return x - w * (clamp(round(x / w + o), 0, n - 1) - o); };

/** Distance from the middle measured the way a keycap is shaped: a soft square. */
export const square = (x, y) => (x ** 4 + y ** 4) ** 0.25;

/** A human face in relief, k times life size, centred on (0, cy) of a surface at zt. */
export const visage = (x, y, z, k, cy, zt, skin, eye, lip) => {
  const u = x / k, au = abs(u), v = (y - cy) / k, h = (z - zt) / k;
  melt(egg(u, v, h + 0.2, 0.56, 0.7, 0.32) * k, 0.12 * k, skin);
  carve(egg(au - 0.27, v - 0.13, h - 0.24, 0.21, 0.14, 0.18) * k, 0.08 * k, skin);
  melt(limb(au, v, h, 0.12, 0.3, 0.13, 0.46, 0.28, 0.05, 0.06, 0.035) * k, 0.07 * k, skin);
  melt(limb(u, v, h, 0, 0.26, 0.11, 0, -0.1, 0.22, 0.05, 0.085) * k, 0.07 * k, skin);
  melt(egg(au - 0.09, v + 0.12, h - 0.15, 0.06, 0.05, 0.05) * k, 0.03 * k, skin);
  add(egg(au - 0.27, v - 0.12, h - 0.06, 0.145, 0.075, 0.07) * k, eye);
  melt(limb(au, v, h, 0, -0.35, 0.16, 0.21, -0.38, 0.08, 0.05, 0.025) * k, 0.02 * k, lip);
  melt(limb(au, v, h, 0, -0.47, 0.14, 0.14, -0.44, 0.09, 0.055, 0.03) * k, 0.02 * k, lip);
  melt(egg(au, v + 0.63, h - 0.02, 0.17, 0.09, 0.1) * k, 0.08 * k, skin);
};

/** A suit with a round window (a by b, centred on cy) and a face looking out of it. */
export const hood = (x, y, z, a, b, cy, suit, face) => {
  add(cap(x, y, z, 0.82, 0.2, 0, 0.95), suit);
  melt(egg(x, y - 0.06, z - 0.66, 0.86, 0.84, 0.54), 0.1, suit);
  carve(egg(x, y - cy, z - 1.25, a, b, 0.36), 0.04, suit);
  add(egg(x, y - cy, z - 0.84, a * 0.98, b * 0.98, 0.37), face);
};

/** Round ears that stand up and face the typist. */
export const roundEar = (ax, y, z, ex, ey, ez, r, m, inner) => {
  const v = (y - ey) * 0.5 + (z - ez) * 0.866, d = (z - ez) * 0.5 - (y - ey) * 0.866;
  const e = hypot(ax - ex, v) - r;
  melt(smax(e, abs(d + 0.02) - 0.1, 0.09), 0.05, m);
  paint(max(e + r * 0.42, -d - 0.02), inner);
};

/** Pointed ears, w wide and h tall; lean tips them outwards. */
export const pointEar = (ax, y, z, ex, ey, ez, w, h, lean, m, inner) => {
  const v = (y - ey) * 0.5 + (z - ez) * 0.866, d = (z - ez) * 0.5 - (y - ey) * 0.866;
  const u = ax - ex - lean * v;
  const e = smax((abs(u) - w * (1 - v / h)) * 0.82, -v - 0.12, 0.05);
  melt(smax(e, abs(d + 0.03) - 0.09, 0.08), 0.06, m);
  paint(max(e + 0.085, -d - 0.02, -v), inner);
};

/** A mitt with its pads turned towards the typist. */
export const paw = (ax, y, z, px, py, pz, r, m, bean) => {
  const u = (y - py) * 0.866 + (z - pz) * 0.5, n = (z - pz) * 0.866 - (y - py) * 0.5, p = ax - px;
  add(egg(p, u, n, r, r * 1.05, r * 0.8), m);
  if (n > 0) {
    add(egg(p, u + r * 0.26, n - r * 0.66, r * 0.42, r * 0.32, r * 0.26), bean);
    add(egg(abs(p) - r * 0.24, u - r * 0.46, n - r * 0.6, r * 0.18, r * 0.24, r * 0.2), bean);
    add(egg(abs(p) - r * 0.64, u - r * 0.14, n - r * 0.48, r * 0.16, r * 0.22, r * 0.2), bean);
  }
};

/** n cones pointing outwards around the cap, from radius R0 at z0 to R1 at z1. */
export const thorns = (x, y, z, n, R0, z0, R1, z1, r, phase = 0) => {
  const s = (2 * PI) / n;
  let a = atan2(y, x) + phase;
  a -= s * round(a / s);
  const h = square(x, y);
  return limb(h * cos(a), h * sin(a), z, R0, 0, z0, R1, 0, z1, r, 0.02);
};

/** n upright posts standing round the edge, each a little taller or shorter. */
export const posts = (x, y, z, n, R, h, r, vary = 0.12) => {
  const s = (2 * PI) / n;
  let a = atan2(y, x);
  const i = round(a / s);
  a -= s * i;
  const q = square(x, y), top = h + vary * sin(((i + n) % n) * 12.9);
  return limb(q * cos(a), q * sin(a), z, R, 0, 0, R * 0.94, 0, top, r, r * 0.9);
};

/** Fur: ridges that run outwards from (0, cy). Returns -1..1. */
export const strands = (x, y, cy, n) => {
  const r = hypot(x, y - cy);
  return sin(atan2(y - cy, x) * n + 2.2 * sin(r * 7));
};

/** A bow tie w wide, seen from above. */
export const bowTie = (x, y, w) => min(max(abs(x) - w, abs(y) - w * (0.2 + 0.5 * abs(x) / w)), hypot(x, y) - w * 0.28);

/** A koi seen from above, about one unit long, head towards +v. */
const TAIL = [0, -0.2, 0.17, -0.54, 0, -0.44, -0.17, -0.54], FIN = [0.05, 0.12, 0.28, -0.04, 0.07, -0.03];
export const koi = (u, v) => min(disc(u, v, 0.115, 0.3), poly(u, v, TAIL), poly(abs(u), v, FIN));

/** Equilateral triangle whose corners lie r from the middle. */
export const tri = (u, v, r) => max(abs(u) * 0.866 + v * 0.5, -v) - r * 0.5;

/** A skull in relief, k times life size, centred on (cx, cy) of a surface at zt. grin tilts the mouth. */
export const bones = (x, y, z, k, cx, cy, zt, skull, hole, grin = 0, gap = 0.03) => {
  const u = (x - cx) / k, v = (y - cy) / k, h = (z - zt) / k, au = abs(u);
  melt(egg(u, v - 0.17, h + 0.02, 0.5, 0.45, 0.3) * k, 0.05 * k, skull);
  melt(egg(au - 0.29, v + 0.13, h + 0.02, 0.16, 0.14, 0.2) * k, 0.08 * k, skull);
  melt(box(u, v + 0.4, h + 0.02, 0.28, 0.21, 0.2, 0.1) * k, 0.06 * k, skull);
  carve(egg(au - 0.22, v - 0.05, h - 0.24, 0.155, 0.135, 0.2) * k, 0.04 * k, hole);
  carve(down(poly(au, v, [0, -0.07, 0.08, -0.21, 0.03, -0.24, 0, -0.2]), h, 0.06) * k, 0.02 * k, hole);
  const bite = v + 0.4 - grin * u;
  carve(max(abs(bite) - gap, au - 0.27, 0.02 - h) * k, 0.02 * k, hole);
  carve(max(abs(abs(every(u, 5, 0.105)) - 0.0525) - 0.012, abs(bite) - 0.11, au - 0.26, 0.1 - h) * k, 0.01 * k, hole);
};

const ARM_FRONT = [0.38, -0.36, 1.0, 0.13, 0.62, -0.42, 0.96, 0.13, 0.86, -0.5, 0.78, 0.12];
const ARM_SIDE = [0.5, 0.0, 1.0, 0.13, 0.74, 0.02, 0.98, 0.13, 0.94, -0.12, 0.76, 0.12, 0.99, -0.3, 0.5, 0.11];
const ARM_BACK = [0.45, 0.45, 1.0, 0.13, 0.7, 0.5, 0.98, 0.13, 0.9, 0.4, 0.78, 0.12];
const ARM_LOOP = [0.3, -0.62, 0.86, 0.1, 0.36, -0.84, 0.66, 0.11, 0.38, -0.96, 0.38, 0.11, 0.22, -1.0, 0.24, 0.1, 0.08, -0.98, 0.36, 0.085];


/** Suckers along a rolled-up arm; the arguments are those of coil(). */
const suckers = (p, q, n, R, turns, thick, phase) => {
  const s = (2 * PI) / 13, pitch = R / turns, a = atan2(q, p), i = round(a / s), r = hypot(p, q);
  let f = (i * s) / (2 * PI) + phase;
  f -= floor(f);
  const k = max(0, round(r / pitch - f));
  return k + f > turns ? 9 : ball(r - (k + f) * pitch, r * (a - i * s), n - thick * 0.9, 0.05);
};

/**
 * The octopus of the Kolkrabba family. Materials: 0 arms, 1 head, 2 eye, 3 suckers.
 * goo melts the arms together; sucker adds the cups.
 */
export const octopus = (x, y, z, { goo = 0, sucker = false } = {}) => {
  const ax = abs(x);
  const arm = goo ? (d) => melt(d, goo, 0) : (d) => add(d, 0);
  begin();
  add(cap(x, y, z, 0.6, 0.16, 0, 0.95), 0);
  if (dist() > 0.85) return dist() - 0.75; // the head stands well clear of the base
  // Spiral at each front corner, facing out along the diagonal.
  const cx = ax - 0.72, cy = y + 0.74, cz = z - 0.6, out = cx * 0.6 - cy * 0.8;
  const p = cx * 0.8 + cy * 0.6, q = cz * 0.8 - out * 0.6, n = out * 0.8 + cz * 0.6;
  arm(coil(p, q, n, 0.36, 1.45, 0.115, 0.3));
  // Two more along each side, one at the back.
  arm(coil(y - 0.02, z - 0.46, ax - 0.93 + (z - 0.46) * 0.4, 0.27, 1.25, 0.11, 0.55));
  arm(coil(y - 0.66, z - 0.52, ax - 0.86 + (z - 0.52) * 0.4, 0.29, 1.3, 0.11, 0.1));
  arm(coil(ax - 0.36, z - 0.5, y - 0.92 + (z - 0.5) * 0.35, 0.28, 1.5, 0.105, 0.2));
  melt(min(tube(ax, y, z, ARM_FRONT), tube(ax, y, z, ARM_SIDE), tube(ax, y, z, ARM_BACK)), 0.04, 0);
  arm(tube(ax, y, z, ARM_LOOP));
  if (sucker) {
    add(suckers(p, q, n, 0.36, 1.45, 0.115, 0.3), 3);
    add(suckers(y - 0.02, z - 0.46, ax - 0.93 + (z - 0.46) * 0.4, 0.27, 1.25, 0.11, 0.55), 3);
    add(suckers(y - 0.66, z - 0.52, ax - 0.86 + (z - 0.52) * 0.4, 0.29, 1.3, 0.11, 0.1), 3);
  }
  if (z > 0.2) {
    melt(egg(x, y - 0.2, z - 0.98, 0.66, 0.66, 0.56), 0.05, 1);
    melt(limb(x, y, z, 0, -0.3, 1.28, 0, -0.84, 0.74, 0.25, 0.19), 0.12, 1);
    melt(limb(ax, y, z, 0.12, -0.42, 1.42, 0.5, -0.2, 1.3, 0.1, 0.09), 0.08, 1);
    carve(egg(ax - 0.42, y + 0.42, z - 1.18, 0.14, 0.12, 0.12), 0.05, 1);
    add(egg(ax - 0.41, y + 0.37, z - 1.15, 0.12, 0.1, 0.09), 2);
  }
  return dist();
};
