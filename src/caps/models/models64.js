// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube,
} from '../../render/sdf.js';
import { every, square, visage, hood, pointEar, paw, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models63.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- ARKEYS: BF-03 and CP-03 --------------------------------------------------------------------------------
// Two more helmets that lie on their backs on a block of panels and pipes.

const arkeysPlates = (x, y, z, m) => {
  add(smax(cap(x, y, z, 0.93, 0.02, 0, 1.12), (z - 0.6) * C - y * S - 0.02, 0.05), m);
  if (dist() > 0.12) return;
  const top = z > 1.05 || (z - 0.6) * C - y * S > -0.04, p = abs(x) > abs(y) && !top ? y : x, q = top ? y : z, j = floor(q * 5.2 + 0.3), k = p * 2.6 + 0.37 * j, i = floor(k);
  const e = max(abs(k - i - 0.5) * 2 - 0.84, (abs(q * 5.2 + 0.3 - j - 0.5) * 2 - 0.7) * 0.6);
  swell(0.055 * (0.35 + noise(i * 5.7, j * 3.9, 1, 4)) * smooth(0.12, -0.08, e));
};

// The other bounty hunter: green dome with a dent, a red frame round a T of black glass, green cheeks in dark hollows.
const BF03_FRAME = [-0.4, 0.36, 0.86, 0.36, 0.84, 0.1, 0.6, -0.1, 0.4, -0.34, 0.29, -0.65, 0.25, -1.2, -0.4, -1.2];
const BF03_BAR = [-0.4, 0.265, 0.72, 0.265, 0.77, 0.21, 0.62, 0.1, 0.32, 0.045, -0.4, 0.03];

model('2db760bb', 'ARKEYS', 'BF-03', 'body base rim visor cheek patch dent', { base: 'body', patch: 'body', cheek: 'body', dent: 'rim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysPlates(x, y, z, 1);
  if (n < -0.55) return dist();
  add(smax(egg(x, v - 0.32, n - 0.02, 0.83, 0.75, 0.7), 0.3 - v, 0.04), 0);
  // The face is a tube with a flat chin, cut to a shallow point.
  const pipe = (((ax / 0.86) ** 2.8 + (abs(n) / 0.64) ** 2.8) ** 0.357 - 1) * 0.6;
  const f = poly(ax, v, BF03_FRAME), hollow = n > 0 && v < 0.3 ? 0.13 * smooth(0, 0.07, f) * (1 - 0.8 * smooth(0.12, 0.42, f)) : 0;
  add(smax((pipe + hollow) * 0.88, max(v - 0.36, -1.12 + 0.36 * max(0, ax - 0.16) - v), 0.05), 4);
  if (n > 0) {
    if (material() === 4) { paint(disc(ax - 0.5, v + 0.86, 0.26, 0.42), 5); paint(f, 2); }
    raise(rect(x, v - 0.325, 0.84, 0.045, 0.02), 0.035, 2, 0.02);
    sink(min(poly(ax, v, BF03_BAR), rect(ax, v + 0.6, 0.135, 0.66)), 0.08, 3, 0.02);
    if (v > 0.35) { sink(disc(x - 0.34, v - 0.62, 0.075), 0.06, 6, 0.04); sink(disc(ax - 0.06, v - 0.46, 0.036), 0.05, 3, 0.02); }
  }
  // Ear pieces.
  add(box(ax - 0.86, v - 0.02, n - 0.04, 0.05, 0.22, 0.16, 0.03), 1);
  return dist();
}, { step: 0.6, defaults: { visor: '#17141a' } });

// The chrome captain: the newer trooper's face under a dome that is ribbed left and right of a smooth panel.
const CP03_FRAME = [-0.4, 0.3, 0.86, 0.3, 0.86, 0.12, 0.8, 0.0, 0.8, -0.24, 0.62, -0.68, 0.48, -0.62, 0.3, -0.48, 0.1, -0.41, -0.4, -0.4];
const CP03_PLATE = [0, 0.17, 0.12, 0.15, 0.34, 0.0, 0.54, -0.08, 0.66, -0.1, 0.66, -0.24, 0.52, -0.52, 0.45, -0.49, 0.28, -0.34, 0.1, -0.27, 0, -0.26];

model('65a54148', 'ARKEYS', 'CP-03', 'body base eye band vent', { base: 'body', band: 'eye', vent: 'band' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysPlates(x, y, z, 1);
  if (n < -0.55) return dist();
  add(egg(x, v + 0.12, n - 0.0, 0.92, 0.76, 0.62), 0);
  // Jaw: wide, lower than the mouth and pushed forward.
  melt(tube(ax, v, n, [0.84, 0.06, 0.1, 0.1, 0.88, -0.32, 0.16, 0.16, 0.76, -0.72, 0.24, 0.2]), 0.08, 0);
  melt(smax(egg(x, v + 0.62, n - 0.2, 0.88, 0.54, 0.44), -1.13 + 0.16 * smooth(0.5, 0, ax) - v, 0.08), 0.08, 0);
  if (n > 0) {
    melt(limb(x, v, n, 0, 0.16, 0.5, 0, -0.24, 0.6, 0.12, 0.14), 0.16, 0);
    melt(limb(ax, v, n, 0.0, -0.66, 0.62, 0.42, -0.82, 0.5, 0.11, 0.1), 0.12, 0);
    const f = poly(ax, v, CP03_FRAME), p = poly(ax, v, CP03_PLATE);
    if (f < 0.1) sink(max(f, 0.012 - p), 0.08, 3, 0.02);
    paint(max(f + 0.05, 0.05 - p, -0.02 - v), 2);
    paint(max(abs(ax - 0.84 + 0.1 * (v + 0.46)) - 0.035, abs(v + 0.62 - 0.6 * (ax - 0.84)) - 0.1), 4);
  }
  // The dome stands over the face with a double rim.
  add(smax(egg(x, v - 0.34, n - 0.02, 0.9, 0.78, 0.74), 0.3 - v, 0.05), 0);
  if (v > 0.24 && dist() < 0.06) {
    if (v > 0.45 && n > -0.3) { const r = every(ax - 0.56, 4, 0.12); if (ax > 0.3) swell(-0.035 * smooth(0.028, 0.05, abs(r)) * smooth(0.8, 0.76, ax)); }
    swell(-0.02 * smooth(0.03, 0.012, abs(v - 0.4)));
  }
  return dist();
}, { step: 0.55 });

// --- ChickenCap: Multiface --------------------------------------------------------------------------------
// A calm face looks out of a cloak, under a crown of four skulls that share their eye sockets at the corners.

const MULTI_LEAN = 0.56, MULTI_C = cos(MULTI_LEAN), MULTI_S = sin(MULTI_LEAN);

model('cdf00e10', 'ChickenCap', 'Multiface', 'body face eye orb socket tooth', { face: 'body', eye: 'face', orb: 'body', socket: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.14, ay = abs(Y), side = ax / 0.9 > ay / 0.76, p = side ? ay : ax, q = side ? ax - 0.9 : ay - 0.76;
  begin();
  // Cloak: its front leans back, with a tall opening for the face.
  const v = (y + 0.78) * MULTI_S + (z - 0.44) * MULTI_C, n = (z - 0.44) * MULTI_S - (y + 0.78) * MULTI_C;
  add(smax(cap(x, y, z, 0.8, 0.12, 0, 1.0), n, 0.1), 0);
  if (y < 0.1 && n > -0.6 && ax < 0.8) {
    melt(smax(hypot(disc(x, v, 0.52, 0.6), n + 0.0) - 0.08, -z, 0.02), 0.1, 0);
    carve(egg(x, v, n - 0.1, 0.48, 0.58, 0.4), 0.03, 4);
    if (hypot(x, v, n) < 0.9) visage(x, v, n, 0.82, -0.02, 0.1, 1, 2, 1);
  } else if (x > 0 || y > 0) carve(egg(p, z - 0.36, q - 0.02, 0.3, 0.34, 0.2), 0.06, 4);
  // Crown: its lower edge is arched over every side.
  if (z > 0.3) {
    const sq = square(x / 0.92, Y / 0.79), dome = (hypot(sq, max(0, z - 0.74) / 0.56) - 1) * 0.55, arch = 0.86 - 0.62 * p * p;
    let d = smax(dome, arch - z, 0.05);
    // A nose on every side, its bridge running up to the peak.
    d = smin(d, limb(p, q, z, 0, 0.05, 1.0, 0, -0.5, 1.36, 0.06, 0.12), 0.16);
    melt(d, 0.02, 0);
    if (dist() < 0.4) {
      const g = (ax - 0.54 + ay - 0.42) * 0.7071, a = (ax - 0.54 - ay + 0.42) * 0.7071, b = (z - 1.13) * 0.74 - g * 0.67, o = (z - 1.13) * 0.67 + g * 0.74;
      if (dist() < 0.05) swell(0.05 * smooth(0.12, 0, abs(hypot(a, b * 1.15) - 0.31)) * smooth(-0.3, 0, o));
      carve(egg(a, b, o - 0.04, 0.25, 0.215, 0.32), 0.03, 4);
      if (Y > 0) add(egg(a, b, o + 0.03, 0.24, 0.21, 0.2), 3);
      // Two holes beside the bridge.
      carve(limb(p, q, z, 0.09, 0.07, 1.05, 0.11, 0.09, 0.98, 0.045, 0.055), 0.015, 4);
      // Gum and teeth along the arch, thrust out over the opening.
      melt(limb(p, q, z, 0, 0.06, 0.95, 0.5, 0.02, 0.82, 0.075, 0.07), 0.05, 0);
      const i = clamp(round(p / 0.17 - 0.5), 0, 2), t = (i + 0.5) * 0.17, e = q + 0.24 * t * t, w = z + 0.62 * t * t;
      add(limb(p, e, w, t, 0.11, 0.92, t, 0.17, 0.82, 0.08, 0.068), 5);
    }
  }
  return dist();
}, { step: 0.5 });

// --- ChickenCap: I-zomb -----------------------------------------------------------------------------------
// A square monster: brain for a lid, two bead eyes on a plate, two teeth in a slot of a mouth, bolts in its neck.

// Grooves of the brain, on the right half unrolled from the middle outwards.
const ZOMB_GROOVES = [
  [0, -0.7, 0.25, -0.5, 0.2, -0.25, 0.45, -0.15, 0.5, -0.4, 0.76, -0.5, 1.4, -0.42], [0.25, -1.4, 0.3, -0.82, 0.55, -0.72, 0.62, -0.98, 0.85, -0.8, 1.4, -0.85], [0, 0.05, 0.25, 0.0, 0.36, 0.25, 0.15, 0.42, 0.3, 0.62, 0.55, 0.52],
  [0.66, -0.22, 0.72, 0.05, 0.5, 0.14, 0.62, 0.35, 0.85, 0.3, 1.4, 0.2], [0.9, -0.02, 1.4, -0.12], [0, 0.78, 0.2, 0.86, 0.45, 0.76, 0.5, 1.4], [0.75, 0.55, 0.7, 0.8, 0.92, 0.94, 1.4, 0.8], [0.88, -1.4, 0.9, -1.06], [0, -1.0, 0.12, -1.5],
  [0.3, -1.1, 0.55, -1.2, 0.6, -1.5], [0.6, -1.25, 0.86, -1.2],
];
const zombBrain = (x, y, z) => {
  const o = max(0, 1.3 - z), ax = abs(x), side = ax > abs(y - 0.3) * 1.25, u = ax + (side ? o : 0), w0 = (y - 0.32) * 1.5 + (side ? 0 : sign(y - 0.3) * o), w = x < 0 ? -w0 * 0.94 - 0.07 : w0;
  let d = ax;
  for (const g of ZOMB_GROOVES) for (let i = 2; i < g.length; i += 2) d = min(d, line(u, w, g[i - 2], g[i - 1], g[i], g[i + 1], 0));
  return 0.09 * smooth(0, 0.1, d);
};

model('bb76f42', 'ChickenCap', 'I-zomb', 'body brain eye tooth mouth bolt', { brain: 'body', eye: 'body', tooth: 'eye', mouth: 'body', bolt: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Jaw: the foot of a plain key, hollowed out like a tray.
  add(smax(cap(x, y, z, 0.86, 0.05, 0, 1.1), z - 0.36, 0.05), 0);
  carve(box(x, y + 0.72, z - 0.42, 0.76, 0.19, 0.14, 0.05), 0.03, 4);
  add(box(x, y - 0.24, z - 0.5, 0.8, 0.7, 0.3, 0.04), 4);
  // Head plate: it leans back, and is set back at the sides. t runs up it, f out of it.
  const t = (y + 0.76) * 0.5 + (z - 0.5) * 0.866, f = (z - 0.5) * 0.5 - (y + 0.76) * 0.866;
  add(smax(box(x, y - 0.1, z - 0.77, 0.92, 0.86, 0.29, 0.03), f + 0.12, 0.04), 0);
  add(smax(box(x, y - 0.0, z - 0.77, 0.76, 0.9, 0.29, 0.03), f, 0.04), 0);
  // Brain: fat rolls with narrow grooves, parted down the middle.
  const b = box(x, y - 0.18, z - 1.2, 0.86, 0.78, 0.18, 0.09);
  const fold = b < 0.14 ? zombBrain(x, y, z) : 0.09;
  add(smax(b - fold + 0.02, max(f - 0.5 * fold, 1.05 - z), 0.04), 1);
  if (y < 0) {
    add(egg(ax - 0.37, t - 0.38, f - 0.03, 0.165, 0.165, 0.16), 2);
    carve(egg(ax - 0.13, t - 0.24, f, 0.06, 0.06, 0.06), 0.01, 4);
    add(limb(ax, t, f, 0.42, 0.0, -0.06, 0.42, -0.12, 0.02, 0.115, 0.095), 3);
  }
  // Bolts.
  add(max(hypot(y + 0.12, z - 0.8) - 0.13, abs(ax - 0.96) - 0.08), 5);
  const h = max(abs(y + 0.12), abs(y + 0.12) * 0.5 + abs(z - 0.8) * 0.866) - 0.18;
  add(max(h, abs(ax - 1.09) - 0.08), 5);
  return dist();
}, { step: 0.55 });

// --- ChickenCap: BloodySkul -------------------------------------------------------------------------------
// A tall glassy dome, packed to the edge with skulls of all sizes, blood on their foreheads.

// Direction out of the middle of the dome, size, and tilt of the head.
const BLOODY_SKULLS = [
  [-0.12, -0.62, 0.8, 0.74, 0.12], [0.42, -1, 0.02, 0.6, 0.05], [-0.62, -1, -0.02, 0.56, -0.12], [0.85, -0.3, 0.62, 0.56, -0.25], [-0.95, -0.2, 0.55, 0.56, 0.2], [0.1, 0.35, 1, 0.6, 0.2],
  [1, -0.4, -0.05, 0.52, 0.1], [-1, -0.35, -0.05, 0.52, 0.0], [0.1, -1, -0.5, 0.36, 0.2], [0.95, 0.5, 0.3, 0.62, -0.2], [-0.95, 0.5, 0.35, 0.62, 0.2], [0.6, 1, 0.1, 0.7, 0.1], [-0.4, 1, 0.15, 0.72, -0.2],
  [0.42, -0.9, 0.52, 0.36, 0.3], [0.62, -1, -0.45, 0.34, -0.2], [-0.5, 0.0, 1, 0.42, 0.6], [-0.4, -1, -0.5, 0.34, 0.1],
].map(([a, b, c, k, t]) => {
  const l = hypot(a, b, c), N = [a / l, b / l, c / l], up = c / l > 0.8 ? [0, 1, 0] : [0, 0, 1], h = up[0] * N[0] + up[1] * N[1] + up[2] * N[2];
  const u = up.map((e, i) => e - h * N[i]), m = hypot(...u), U = u.map((e) => e / m), R = [U[1] * N[2] - U[2] * N[1], U[2] * N[0] - U[0] * N[2], U[0] * N[1] - U[1] * N[0]];
  return { N, U: U.map((e, i) => (e * cos(t) + R[i] * sin(t)) / k), R: R.map((e, i) => (e * cos(t) - U[i] * sin(t)) / k), k };
});

model('d19f22aa', 'ChickenCap', 'BloodySkul', 'body blood hole gap', { blood: 'body', hole: 'gap', gap: 'body' }, (x, y, z) => {
  begin();
  const t = smooth(0.2, 1.2, z), r = lerp(square(x * 0.99, y * 0.99), hypot(x, y) * 1.02, t) / (0.99 - 0.03 * clamp(z));
  add(max((hypot(r, max(0, z - 0.72) / 1.08) - 1) * 0.86, -z), 3);
  if (dist() > 0.09) return dist() - 0.05;
  // The skull in front of all others at this spot.
  let best = 0.02, bu = 0, bv = 0, bk = 0;
  const Z = z - 0.68;
  for (const { N, U, R, k } of BLOODY_SKULLS) {
    const h = x * N[0] + y * N[1] + Z * N[2];
    if (h < 0.3) continue;
    const u = (x * R[0] + y * R[1] + Z * R[2]) / h, v = (x * U[0] + y * U[1] + Z * U[2]) / h;
    if (abs(u) > 1 || abs(v) > 1) continue;
    const d = min(disc(u, v - 0.2, 0.64, 0.52), rect(u, v + 0.34, 0.38, 0.36, 0.14)) * k;
    if (d < best) { best = d; bu = u; bv = v; bk = k; if (d < -0.02) break; }
  }
  const grain = noise(x * 6, y * 6, z * 6, 3);
  if (bk && best < 0) {
    const au = abs(bu), hole = min(disc(au - 0.26, bv + 0.02, 0.2, 0.17), poly(au, bv, [0, -0.17, 0.12, -0.36, 0, -0.32]), rect(bu, bv + 0.52, 0.27, 0.045));
    swell(0.026 * smooth(0, -0.12, best));
    if (hole < 0) { paint(-1, 2); swell(-0.03); } else if (best < -0.02) paint(-1, bv > 0.24 - 0.5 * (grain - 0.5) && grain > 0.3 ? 1 : 0);
  } else if (grain > 0.6) paint(-1, 0);
  return dist();
}, { step: 0.55 });

// --- Clack Factory: Wingnut ---------------------------------------------------------------------------------
// A hexagon nut with a bolt through it, and two feathered wings that sweep up and back from its sides.

// The leading edge of a wing from the front: y, z, thickness. The feathers fill the outline behind it.
const WINGNUT_RIM = [-0.86, 0.12, 0.1, -0.82, 0.4, 0.105, -0.66, 0.72, 0.11, -0.34, 0.96, 0.115, 0.14, 1.16, 0.115, 0.8, 1.4, 0.11];
const WINGNUT_VANE = [-0.86, 0.05, -0.82, 0.4, -0.66, 0.72, -0.34, 0.96, 0.14, 1.16, 0.8, 1.4, 0.9, 1.2, 0.86, 0.94, 0.76, 0.64, 0.54, 0.34, 0.16, 0.1, -0.36, 0.04];

model('3eec5948', 'Clack Factory', 'Wingnut', 'body wing bolt', { wing: 'body', bolt: 'body' }, (x, y, z) => {
  const ax = abs(x), r = hypot(x, y);
  begin();
  // Nut, one flat to the front, its corners turned off.
  const hex = max(abs(y), abs(y) * 0.5 + ax * 0.866) - 0.8;
  add(smax(smax(hex, abs(z - 0.29) - 0.29, 0.05), (r - 0.86 + 1.1 * (z - 0.48)) * 0.7, 0.05), 0);
  // Bolt: a fat thread, a round top with worn lettering in a shallow well.
  if (z > 0.45 && r < 0.9) {
    const th = (z + 0.06 - atan2(y, x) / (2 * PI) * 0.25) / 0.25, w = abs(th - floor(th) - 0.5) * 2;
    add(smax((r - 0.42 - 0.2 * smooth(0, 0.8, w)) * 0.6, z - 1.2, 0.06), 2);
    add(slab(r - 0.6, z, 1.08, 1.26, 0.09), 2);
    if (z > 1.1) {
      carve(max(r - 0.45, 1.22 - z), 0.02, 2);
      const k = atan2(y, x) * 11 / (2 * PI), m = floor(k);
      if (r < 0.46 && r > 0.18) raise(max(abs(r - 0.33) - 0.085, abs(k - m - 0.5) * 0.19 - 0.06 + 0.04 * sin(r * 40 + m * 2.4)), 0.035, 2, 0.015);
    }
  }
  // Wings. They spread outwards below the edge, so the feathers show from above.
  if (ax > 0.45) {
    let below = 9;
    for (let i = 0; i < 15; i += 3) below = min(below, line(y, z, WINGNUT_RIM[i], WINGNUT_RIM[i + 1], WINGNUT_RIM[i + 3], WINGNUT_RIM[i + 4], 0));
    const o = ax - 0.76 - 0.5 * min(below, 0.72), a = ax - 0.78;
    const vane = smax(poly(y, z, WINGNUT_VANE), (abs(o) - 0.08) * 0.88, 0.04);
    add(vane, 1);
    if (dist() < 0.06 && vane < 0.06) {
      // Three rows along the edge, feathers laid across them.
      const s = (below - 0.02) / 0.27, j = floor(s), c = (z + 0.25 * y + 0.1 * j) / 0.3, i = floor(c);
      swell(-0.06 * max(smooth(0.72, 0.92, abs(s - j - 0.5) * 2), smooth(0.72, 0.92, abs(c - i - 0.5) * 2)));
    }
    let edge = 9;
    for (let i = 0; i < 15; i += 3) edge = min(edge, limb(a, y, z, 0, WINGNUT_RIM[i], WINGNUT_RIM[i + 1], 0, WINGNUT_RIM[i + 3], WINGNUT_RIM[i + 4], WINGNUT_RIM[i + 2], WINGNUT_RIM[i + 5]));
    add(edge, 1);
  }
  return dist();
}, { step: 0.55 });

// --- Clack Factory: Misc / Commissions ----------------------------------------------------------------------
// The scowling square skull in one-off colors, and four raw ogre heads that are nearly all mouth.

const commEye = [0.13, 0.06, 0.57, 0.23, 0.57, -0.08, 0.19, -0.17], commNose = [0, 0.03, 0.1, -0.16, 0, -0.32, -0.1, -0.16];

const commHead = (x, y, z, w = 0.97) => { add(smax(box(x, y - 0.02, z - 0.6, w, 0.95, 0.66, 0.46), (z - 0.6) * C - y * S - 0.3, 0.3), 0); add(smax(cap(x, y, z, 0.8, 0.1, 0, 1.1), z - 0.24, 0.08), 0); };

/** Teeth from a list of x, v at the root, x, v at the tip, radius. */
const commTeeth = (x, v, n, list, h = 0.36, bow = 0.16) => { let t = 9; for (const [a, b, p, q, r] of list) t = min(t, limb(x, v, n, a, b, h - bow * a * a, p, q, h + 0.05 - bow * p * p, r, r * 0.35)); return t; };

const PLAPPER_TEETH = [[-0.78, 0.34, -0.8, -0.1, 0.09], [-0.58, 0.44, -0.62, 0.02, 0.1], [-0.32, 0.52, -0.33, 0.24, 0.07], [-0.08, 0.52, -0.1, 0.12, 0.11], [0.2, 0.5, 0.24, -0.12, 0.12], [0.42, 0.52, 0.4, 0.28, 0.065], [0.56, 0.44, 0.6, -0.06, 0.09], [0.8, 0.32, 0.8, 0.0, 0.085]];
const GARBLE_TEETH = [[-0.5, 0.46, -0.42, 0.16, 0.085], [-0.3, 0.58, -0.22, 0.14, 0.09], [-0.09, 0.64, -0.02, 0.22, 0.085], [0.12, 0.66, 0.18, 0.3, 0.085], [0.33, 0.6, 0.36, 0.3, 0.075], [-0.14, -0.2, -0.12, 0.06, 0.08], [0.08, -0.06, 0.1, 0.16, 0.075], [0.3, 0.02, 0.3, 0.2, 0.07]];
const LOCK_UPPER = [[-0.62, 0.78, -0.6, 0.24, 0.15], [-0.28, 0.86, -0.27, 0.3, 0.16], [0.1, 0.86, 0.08, 0.2, 0.17], [0.47, 0.8, 0.42, 0.1, 0.17], [0.76, 0.6, 0.7, 0.3, 0.1]];
const LOCK_LOWER = [[-0.82, 0.06, -0.82, 0.46, 0.1], [-0.44, 0.06, -0.44, 0.5, 0.12], [-0.12, 0.06, -0.1, 0.42, 0.11], [0.2, 0.06, 0.24, 0.52, 0.12], [0.7, 0.08, 0.66, 0.62, 0.15]];
const GUMROT_TEETH = [[-0.46, -0.06, -0.38, 0.42, 0.17], [0.46, -0.06, 0.38, 0.42, 0.17], [-0.17, -0.08, -0.16, 0.12, 0.085], [0.05, -0.08, 0.05, 0.08, 0.075], [0.22, -0.08, 0.2, 0.12, 0.08], [-0.68, -0.1, -0.66, 0.1, 0.075], [0.68, -0.1, 0.66, 0.1, 0.075]];

const commShapes = {
  // Chatterbox: ragged teeth hang from a heavy ridge over a hollow, plain chin below.
  plapper(x, y, z) {
    const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    commHead(x, y, z);
    if (dist() > 0.6) return dist() - 0.4;
    if (n > -0.1) {
      melt(tube(x, v, n, [-0.96, 0.2, 0.06, 0.13, -0.7, 0.56, 0.2, 0.17, 0, 0.72, 0.3, 0.2, 0.7, 0.56, 0.2, 0.17, 0.96, 0.16, 0.06, 0.13]), 0.1, 0);
      const m = smax(rect(x, v - 0.22, 0.86, 0.32, 0.24), -0.06 - v - 0.1 * x * x, 0.1);
      carve(max(m, 0.1 - n), 0.05, 7);
      melt(egg(x, v + 0.04, n - 0.16, 0.66, 0.27, 0.22), 0.05, 0);
      melt(egg(abs(x) - 0.92, v - 0.2, n + 0.02, 0.13, 0.2, 0.2), 0.06, 0);
      add(commTeeth(x, v, n, PLAPPER_TEETH, 0.34, 0.2), 6);
      melt(tube(x, v, n, [-0.8, -0.14, 0.14, 0.08, -0.4, -0.3, 0.3, 0.1, 0.1, -0.34, 0.32, 0.1, 0.5, -0.28, 0.28, 0.1, 0.82, -0.14, 0.14, 0.08]), 0.08, 5);
      melt(egg(x, v + 0.7, n - 0.1, 0.8, 0.34, 0.26), 0.12, 0);
    }
    return max(dist(), -z);
  },
  // The crooked one: the lower lip dips on one side, creases crowd the other.
  garble(x, y, z) {
    const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    commHead(x, y, z);
    if (dist() > 0.6) return dist() - 0.4;
    if (n > -0.1) {
      melt(egg(x, v + 0.55, n - 0.12, 0.86, 0.5, 0.34), 0.12, 0);
      const m = max(smax(disc(x + 0.04, v - 0.2, 0.68, 0.52), -0.22 - v - 0.55 * smooth(0.5, -0.4, x) * 0.3 + 0.34 * smooth(-0.2, 0.6, x), 0.08), 0.12 - n);
      carve(m, 0.05, 7);
      add(commTeeth(x, v, n, GARBLE_TEETH), 6);
      // Upper lip, wound round the top, with a stub of a nose on it.
      melt(tube(x, v, n, [-0.92, 0.1, 0.1, 0.1, -0.72, 0.5, 0.24, 0.12, -0.34, 0.78, 0.32, 0.12, 0.1, 0.84, 0.32, 0.12, 0.5, 0.72, 0.28, 0.14, 0.78, 0.4, 0.2, 0.15, 0.9, 0.12, 0.12, 0.1]), 0.06, 5);
      add(egg(x + 0.38, v - 0.9, n - 0.26, 0.2, 0.12, 0.13), 0);
      melt(egg(x - 0.62, v - 0.7, n - 0.18, 0.2, 0.24, 0.2), 0.04, 0);
      // Lower lip.
      add(tube(x, v, n, [-0.94, 0.06, 0.12, 0.08, -0.62, -0.26, 0.3, 0.1, -0.3, -0.42, 0.4, 0.12, 0.0, -0.3, 0.42, 0.12, 0.3, -0.08, 0.4, 0.11, 0.62, 0.02, 0.3, 0.1, 0.96, 0.04, 0.14, 0.08]), 5);
      add(limb(x, v, n, -0.8, 0.26, 0.24, -0.42, -0.16, 0.36, 0.09, 0.08), 5);
      if (dist() < 0.05 && z > 0.28) {
        // Creases that follow the dip, and folds on the chin.
        const c = hypot(x + 0.34, v - 0.2), d = hypot(x - 0.42, (v + 0.98) * 1.2);
        if (v < -0.3 && x < 0.1) swell(0.03 * sin(c * 34) * smooth(0.1, -0.15, x));
        if (v < -0.2 && x > 0.0) swell(0.028 * sin(d * 26) * smooth(0.0, 0.2, x) * smooth(0.12, 0.3, d));
      }
    }
    return max(dist(), -z);
  },
  // Teeth locked from ear to ear over a plain bowl of a jaw.
  lockjaw(x, y, z) {
    const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    commHead(x, y, z, 1.0);
    if (dist() > 0.6) return dist() - 0.4;
    if (n > -0.1) {
      const m = smax(disc(x, v - 0.06, 0.92, 0.88), 0.06 - v, 0.06);
      melt(hypot(m, n - 0.26 + 0.24 * x * x) - 0.07, 0.05, 0);
      carve(max(m, 0.12 - 0.2 * x * x - n), 0.03, 7);
      add(min(commTeeth(x, v, n, LOCK_UPPER, 0.26, 0.22), commTeeth(x, v, n, LOCK_LOWER, 0.28, 0.22)), 6);
      melt(smax(egg(x, v + 0.36, n - 0.12, 0.96, 0.66, 0.32), v - 0.05, 0.06), 0.05, 0);
      if (v < 0 && dist() < 0.05) swell(0.03 * (noise(x * 9, v * 2.2, 1, 5) - 0.5));
    }
    return max(dist(), -z);
  },
  // The one with ears: button nose, creases from it down to a heavy lip, two tusks.
  gumrot(x, y, z) {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    commHead(x, y, z);
    if (dist() > 0.8) return dist() - 0.55;
    add(limb(ax, v, n, 0.52, 0.72, 0.12, 0.92, 0.95, 0.12, 0.2, 0.05), 0);
    if (n > -0.1) {
      const m = max(smax(ax - 0.78 + 0.86 * max(0, v + 0.06), max(v - 0.5, -0.2 - v), 0.12), 0.16 - n);
      carve(m, 0.05, 7);
      melt(egg(x, v - 0.2, n - 0.14, 0.24, 0.26, 0.14), 0.05, 0);
      add(commTeeth(x, v, n, GUMROT_TEETH, 0.36, 0.16), 6);
      // Creases beside the mouth.
      melt(limb(ax, v, n, 0.14, 0.58, 0.42, 0.8, 0.0, 0.26, 0.075, 0.07), 0.03, 5);
      melt(limb(ax, v, n, 0.26, 0.68, 0.36, 0.94, 0.14, 0.14, 0.07, 0.06), 0.03, 0);
      // Lip and chin.
      add(tube(x, v, n, [-0.82, -0.26, 0.22, 0.13, -0.4, -0.28, 0.42, 0.18, 0.4, -0.28, 0.42, 0.18, 0.82, -0.26, 0.22, 0.13]), 5);
      melt(egg(x, v + 0.72, n - 0.16, 0.78, 0.3, 0.3), 0.1, 0);
      melt(egg(x - 0.06, v + 0.6, n - 0.42, 0.2, 0.09, 0.1), 0.06, 0);
      // Brow over eyes squeezed to a line, nose between them.
      melt(tube(ax, v, n, [0, 0.84, 0.3, 0.09, 0.32, 0.88, 0.28, 0.08, 0.66, 0.8, 0.16, 0.07]), 0.05, 0);
      carve(limb(ax, v, n, 0.16, 0.72, 0.42, 0.54, 0.76, 0.3, 0.05, 0.035), 0.02, 7);
      add(egg(x, v - 0.6, n - 0.46, 0.2, 0.13, 0.15), 0);
    }
    return max(dist(), -z);
  },
};

// The skull lies in the key's top with colored eyes and teeth. `eyes` picks a drawing for the sockets.
const b5Skull = (eyes) => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.75, 0.08, 0.02, 1.04), 0);
  paint(z - 0.5, 1);
  if (z > 0.7) {
    const w = y - 0.04;
    paint(max(rect(x, w, 0.68, 0.68, 0.12), 0.97 - z), 12);
    // Forehead, cheekbones and jaw: three blocks, one on top of the other.
    const d = min(rect(x, w - 0.42, 0.47, 0.42, 0.03), rect(x, w + 0.07, 0.72, 0.31, 0.04), rect(x, w + 0.46, 0.4, 0.22, 0.04));
    add(smax(smax(d, cap(x, y, z, 0.77, 0.08, 0, 1.13), 0.05), 0.8 - z, 0.03), 2);
    carve(ball(x, w - 0.58, z - 1.9, 0.88), 0.03, 2);
    melt(limb(ax, w, z, 0.08, 0.12, 1.1, 0.66, 0.32, 1.09, 0.06, 0.06), 0.06, 2);
    if (z > 0.9) {
      const e = poly(ax, w, commEye);
      sink(e, 0.09, 13, 0.02);
      paint(max(e + 0.035, abs(z - 1.02) - 0.06), 3);
      if (material() === 3) {
        const p = ax - 0.37, q = w - 0.03;
        if (eyes === 'spiral') { const k = hypot(p, q) / 0.1 - atan2(q, x < 0 ? -p : p) / 6.2832 + 9; paint(abs(k - floor(k) - 0.5) - 0.24, 7); }
      }
      // Two pale bars across each socket, wall and all.
      if (eyes === 'slash' && e < 0.02) { const p = ax - 0.37, q = w - 0.03; paint(min(line(p, q, -0.24, 0.0, 0.26, 0.15, 0.05), line(p, q, -0.2, -0.13, 0.26, -0.01, 0.045)), 7); }
      sink(poly(x, w, commNose), 0.11, 4, 0.02);
    }
    // Four teeth hooked over the front edge.
    if (w < -0.3) {
      const p = ax < 0.19 ? ax - 0.095 : ax - 0.285;
      carve(max(ax - 0.41, w + 0.55 - 5 * p * p, 0.95 - z), 0.02, 17);
      if (eyes === 'spiral') paint(max(ax - 0.42, abs(w + 0.53 - 5 * p * p) - 0.03, 0.95 - z), 5);
      add(tube(p, w, z, [0, -0.59, 1.04, 0.072, 0, -0.71, 1.02, 0.082, 0, -0.75, 0.98, 0.07]), x < -0.19 ? 8 : x < 0 ? 9 : x < 0.19 ? 10 : 11);
    }
  }
  return dist();
};

// Pop Art Combo: a small figure in a space suit, and under its big glass helmet the skull key, its stem to the back.
const b5PopArt = (x, y, z) => {
  const ax = abs(x);
  begin();
  if (z < 1.05) {
    // Boots with a welt round the sole, legs with pads on the knees.
    add(egg(ax - 0.21, y + 0.12, z - 0.09, 0.19, 0.29, 0.14), 14);
    add(smax(disc(ax - 0.21, y + 0.12, 0.215, 0.315), abs(z - 0.035) - 0.035, 0.03), 5);
    melt(limb(ax, y, z, 0.18, 0, 0.12, 0.16, 0, 0.46, 0.13, 0.15), 0.03, 14);
    melt(box(ax - 0.17, y + 0.13, z - 0.32, 0.08, 0.05, 0.07, 0.05), 0.02, 14);
    // Jacket: narrow at the neck, with a hem, straps and a pack of buckles on the chest.
    add(smax(egg(x, y, z - 0.56, 0.36, 0.28, 0.5), 0.44 - z, 0.04), 14);
    add(ring(x, y * 1.28, z - 0.46, 0.345, 0.04), 5);
    if (dist() < 0.06 && z > 0.5) {
      raise(line(ax, z, 0.22, 0.92, 0.12, 0.7, 0.02), 0.025, 5, 0.02);
      if (y < 0) { raise(rect(x, z - 0.63, 0.22, 0.045, 0.02), 0.03, 6, 0.02); raise(rect(ax - 0.09, z - 0.63, 0.03, 0.06, 0.01), 0.05, 5, 0.02); }
      else raise(abs(disc(x, z - 0.72, 0.19, 0.19)) - 0.015, 0.025, 5, 0.02);
    }
    // Arms hang away from the body, wide cuffs, mitten hands.
    melt(limb(ax, y, z, 0.24, 0, 0.8, 0.5, -0.02, 0.48, 0.1, 0.13), 0.04, 14);
    add(ring(ax * 0.8 - (z - 0.44) * 0.6 - 0.41, y + 0.02, z * 0.8 + ax * 0.6 - 0.66, 0.1, 0.045), 5);
    add(ball(ax - 0.55, y + 0.04, z - 0.37, 0.1), 14);
    add(ring(x, y, z - 0.9, 0.28, 0.05), 13);
  }
  // The helmet, and what shows through it.
  const h = egg(x, y, z - 1.32, 0.86, 0.7, 0.49);
  add(h, 15);
  if (h < 0.05 && material() === 15) {
    // Tipped back a little, so that the skull looks up at whoever sits before it.
    const q = (z - 1.32) * 0.88 - abs(y) * 0.475 + 0.18, u = x / 0.56, w = (q + 0.02) / 0.4;
    if (y < 0) {
      paint(rect(x, q + 0.02, 0.44, 0.36, 0.06), 16);
      paint(min(rect(u, w - 0.42, 0.47, 0.42, 0.03), rect(u, w + 0.07, 0.74, 0.31, 0.04), rect(u, w + 0.46, 0.42, 0.24, 0.04)), 2);
      if (material() === 2) { paint(min(poly(abs(u), w, commEye), poly(u, w, commNose)), 3); if (w < -0.5) paint(abs(abs(abs(u) - 0.2) - 0.11) - 0.035, 3); }
    } else {
      paint(rect(x, q, 0.48, 0.38, 0.06), 16);
      paint(abs(disc(x, q, 0.19, 0.19)) - 0.025, 15);
      paint(min(rect(x, q, 0.12, 0.035), rect(x, q, 0.035, 0.12)), 15);
    }
    paint(min(line(x, z, -0.6, 1.5, -0.36, 1.66, 0.035), line(x, z, -0.66, 1.36, -0.62, 1.42, 0.03)), 7);
  }
  return max(dist(), -z);
};

model('424c88e5', 'Clack Factory', 'Misc / Commissions', 'body skirt skull eye nose lip tooth mouth t1 t2 t3 t4 top line suit glass core gap', { skirt: 'body', skull: 'body', eye: 'skull', nose: 'body', lip: 'body', tooth: 'lip', mouth: 'body', t1: 'skull', t2: 'skull', t3: 'skull', t4: 'skull', top: 'body', line: 'eye', suit: 'body', glass: 'body', core: 'glass', gap: 'nose' }, b5Skull(), { step: 0.55, shapes: {
  swirl: { map: b5Skull('spiral'), of: (name, at) => at === 2 },
  slash: { map: b5Skull('slash'), of: (name, at) => at === 3 },
  popart: { map: b5PopArt, of: (name, at) => at === 16 || at === 17 },
  plapper: { map: commShapes.plapper, of: (name) => name === 'Plappermaul' },
  garble: { map: commShapes.garble, of: (name) => name === 'Garble mkII' },
  lockjaw: { map: commShapes.lockjaw, of: (name) => name === 'Lockjaw' },
  gumrot: { map: commShapes.gumrot, of: (name) => name === 'Gumrot mkII' },
} });

// --- Clack Factory: Specialty Keys --------------------------------------------------------------------------
// One-offs: a duck inlaid in a plain key, a clock speed, a frosted donut, and a time machine's heart in a window.

const specDuck = [-0.6, 0.12, -0.36, 0.04, -0.08, 0.05, 0.06, 0.16, 0.14, 0.3, 0.34, 0.14, 0.38, -0.04, 0.35, -0.26, 0.2, -0.41, -0.05, -0.43, -0.27, -0.34, -0.47, -0.12];
const specBeak = [0.33, 0.36, 0.42, 0.33, 0.58, 0.25, 0.52, 0.2, 0.34, 0.18];
const specStroke = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };
const specSix = (u, w) => min(abs(hypot(u, w + 0.11) - 0.13) - 0.034, line(u, w, -0.11, -0.04, 0.07, 0.27, 0.034));
const specMhz = [[-0.44, -0.28, -0.44, -0.08, -0.34, -0.2, -0.24, -0.08, -0.24, -0.28], [-0.1, -0.08, -0.1, -0.28], [0.1, -0.08, 0.1, -0.28], [-0.1, -0.18, 0.1, -0.18], [0.24, -0.08, 0.42, -0.08, 0.24, -0.28, 0.42, -0.28]];
// Glass tubes of the flux window: joint, tip of the pale rod, end of the yellow wire.
const specFlux = [[-0.36, 0.28, -0.05, 0.08, -0.4, -0.24], [0.34, 0.3, 0.06, 0.1, 0.42, -0.2], [0.0, -0.44, -0.02, -0.08, 0.36, -0.42]];

const specShapes = {
  mhz(x, y, z) {
    begin();
    add(cap(x, y, z, 0.7, 0.1, 0.05, 1.04), 0);
    if (z > 0.95) { const w = y - 0.02; let d = min(specSix((x + 0.27) / 1.15, (w - 0.27) / 1.15), specSix((x - 0.27) / 1.15, (w - 0.27) / 1.15)); for (const l of specMhz) d = min(d, specStroke(x, w + 0.12, l, 0.03)); paint(d, 5); }
    return dist();
  },
  donut(x, y, z) {
    const r = hypot(x, y), a = atan2(y, x);
    begin();
    // Dough, and icing that runs down it unevenly, with a dimple in the middle.
    add(smax(hypot(max(0, r - 0.66), (z - 0.42) * 0.9) - 0.38, -z, 0.06), 0);
    const k = 0.46 + 0.05 * sin(a * 5 + 1) + 0.035 * sin(a * 9);
    const ice = smax(hypot(max(0, r - 0.64), (z - 0.52) * 0.95) - 0.44, 0.13 - hypot(x, y, (z - 1.06) * 1.4), 0.16);
    add(smax(ice, k - z, 0.06), 6);
    return dist();
  },
  flux(x, y, z) {
    const w = y - 0.04;
    begin();
    add(cap(x, y, z, 0.76, 0.1, 0, 1.02), 0);
    if (z > 0.7) {
      carve(max(rect(x, w, 0.59, 0.59, 0.16), 0.88 - z), 0.02, 7);
      for (const [a, b, p, q, s, t] of specFlux) {
        add(max(disc(x - a, w - b, 0.17), abs(z - 0.88) - 0.03), 8);
        add(limb(x, w, z, a, b, 0.97, p, q, 0.95, 0.055, 0.045), 9);
        add(limb(x, w, z, a, b, 0.97, s, t, 0.93, 0.04, 0.04), 10);
        add(ball(x - a, w - b, z - 0.98, 0.085), 11);
      }
      if (material() > 7 && rect(x, w, 0.59, 0.59, 0.16) > 0) add(cap(x, y, z, 0.76, 0.1, 0, 1.02), 0);
    }
    return dist();
  },
};

model('ab317dd7', 'Clack Factory', 'Specialty Keys', 'body duck wing eye beak ink icing window disk rod wire joint', { duck: 'body', wing: 'duck', beak: 'duck', icing: 'body', window: 'body', disk: 'body', rod: 'body', wire: 'body', joint: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.71, 0.07, 0.03, 1.02), 0);
  if (z > 0.9) {
    const w = y - 0.08, d = min(poly(x, w, specDuck), disc(x - 0.21, w - 0.31, 0.175)), b = poly(x, w, specBeak);
    if (d < 0.1 || b < 0.1) {
      raise(d, 0.012, 1, 0.02);
      if (b < 0 && d > 0) paint(-1, 4);
      sink(abs(min(d, b) - 0.012) - 0.018, 0.04, 0, 0.02);
      const g = smin(disc(x + 0.06, w + 0.17, 0.17, 0.115), disc(x + 0.24, w + 0.1, 0.07, 0.05), 0.12);
      sink(abs(g) - 0.018, 0.035, 2, 0.02);
      raise(disc(x - 0.27, w - 0.34, 0.048, 0.056), 0.02, 3, 0.01);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a1c', ink: '#e8e8ea' }, shapes: {
  mhz: { map: specShapes.mhz, of: (name) => name === '66 MHz' },
  donut: { map: specShapes.donut, of: (name) => name === 'Donut' },
  flux: { map: specShapes.flux, of: (name) => name === 'Flux Keypacitor' },
} });

// --- Death Dealer: Slumber Party V1 -------------------------------------------------------------------------
// A pair sold together: the brute with bead teeth and dripping gums, and the coffin lying askew on a plain key.

const partyTeeth = [[-0.95, 0.0, 0.18, 0.07], [-0.73, -0.07, 0.35, 0.085], [-0.48, -0.13, 0.45, 0.105], [-0.19, -0.15, 0.51, 0.095], [0.1, -0.17, 0.51, 0.115], [0.41, -0.12, 0.46, 0.095], [0.68, -0.07, 0.37, 0.095], [0.93, 0.04, 0.2, 0.07]];
const partyLip = [0, -0.02, 0.5, 0.085, 0.26, -0.05, 0.5, 0.095, 0.52, 0.03, 0.42, 0.085, 0.8, 0.06, 0.3, 0.085, 0.98, 0.15, 0.14, 0.055];
const partyLid = [-0.13, 0.53, 0.13, 0.53, 0.3, 0.27, 0.15, -0.53, -0.15, -0.53, -0.3, 0.27];

const partyCoffin = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.06, 0.02, 0.96), 0);
  if (z > 0.7) {
    paint(max(rect(x, y - 0.04, 0.68, 0.68, 0.14), 0.9 - z), 1);
    const u = x * 0.848 - (y - 0.03) * 0.53, w = (y - 0.03) * 0.848 + x * 0.53, d = poly(u, w, partyLid);
    add(max(d, z - 1.12, (d + z - 1.07) * 0.707), 2);
  }
  return dist();
};

model('48a47436', 'Death Dealer', 'Slumber Party V1', 'body top coffin lip socket eye tooth gum', { top: 'body', coffin: 'body', lip: 'body', socket: 'body', eye: 'socket', gum: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 1.0, 0.24, 0.12), 0);
  if (dist() > 0.7) return dist() - 0.5;
  melt(smax(egg(x, v - 0.48, n - 0.02, 0.99, 0.62, 0.54), -v - 0.1, 0.12), 0.08, 0);
  if (n > 0) {
    if (v > -0.2) {
      carve(egg(x, v - 0.3, n - 0.78, 0.6, 0.24, 0.3), 0.1, 0);
      melt(tube(ax, v, n, [0, 0.5, 0.48, 0.07, 0.24, 0.6, 0.5, 0.1, 0.5, 0.48, 0.44, 0.1, 0.74, 0.28, 0.34, 0.08]), 0.14, 0);
      melt(egg(ax - 0.62, v - 0.2, n - 0.3, 0.2, 0.14, 0.16), 0.1, 0);
      carve(egg(ax - 0.24, v - 0.35, n - 0.56, 0.195, 0.195, 0.42), 0.04, 4);
      paint(max(hypot(ax - 0.24, v - 0.35) - 0.17, n - 0.36), 5);
      melt(tube(ax, v, n, partyLip), 0.04, 3);
    }
    // Gums below the teeth, running down in uneven drips.
    if (v < -0.05) {
      melt(smax(rect(x, v + 0.42, 0.8, 0.24, 0.12), abs(n - 0.32) - 0.17 + 0.12 * x * x, 0.1), 0.04, 7);
      melt(limb(x, v, n, -0.56, -0.44, 0.36, -0.52, -0.86, 0.34, 0.18, 0.12), 0.09, 7);
      melt(limb(x, v, n, 0.0, -0.46, 0.4, 0.06, -0.66, 0.38, 0.2, 0.12), 0.09, 7);
      melt(limb(x, v, n, 0.7, -0.36, 0.33, 0.74, -0.88, 0.3, 0.14, 0.11), 0.09, 7);
    }
    if (v < 0.2) for (const [a, b, c, r] of partyTeeth) add(box(x - a, v - b, n - c, r * 1.25, r * 1.1, r * 1.05, r * 0.85), 6);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { tooth: '#f2ede0' }, shapes: {
  coffin: { map: partyCoffin, of: (name) => name === 'Aether' },
} });

// --- Death Dealer: Mimic ------------------------------------------------------------------------------------
// A skull pushes out of a square block: round forehead, two eyes in raised cups, a pushed-in nose, upper teeth only.

const mimicTeeth = [[0.09, -0.41, 0.53, 0.095], [0.27, -0.385, 0.48, 0.09], [0.42, -0.33, 0.37, 0.075]];

model('4e1ae4aa', 'Death Dealer', 'Mimic', 'body cup eye snout cheek tooth', { cup: 'body', eye: 'cup', snout: 'body', cheek: 'cup', tooth: 'cup' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.06, 0.98, 0.16, 0.1), 0);
  if (dist() > 0.7) return dist() - 0.5;
  // Forehead.
  melt(egg(x, v - 0.44, n - 0.12, 0.64, 0.56, 0.48), 0.12, 0);
  if (n > 0) {
    // Upper jaw, from the eyes down to the gum.
    melt(smax(egg(x, v + 0.06, n - 0.18, 0.53, 0.4, 0.38), -0.3 - v, 0.06), 0.05, 3);
    melt(tube(ax, v, n, [0.34, 0.12, 0.42, 0.1, 0.48, 0.04, 0.34, 0.09]), 0.08, 4);
    // Eyes in cups that stand out of the face.
    melt(limb(ax, v, n, 0.22, 0.27, 0.34, 0.23, 0.27, 0.52, 0.2, 0.185), 0.04, 1);
    carve(egg(ax - 0.23, v - 0.26, n - 0.74, 0.135, 0.14, 0.14), 0.02, 2);
    melt(egg(x, v - 0.02, n - 0.5, 0.17, 0.15, 0.1), 0.08, 3);
    for (const [a, b, c, r] of mimicTeeth) melt(box(ax - a, v - b, n - c, r * 0.94, r * 1.35, r * 0.9, r * 0.75), 0.02, 5);
  }
  return dist();
}, { step: 0.6 });

// --- Death Dealer: Wheezy -----------------------------------------------------------------------------
// A one-eyed skull without a lower jaw: hollow temples in front of a thick arched back, six brown teeth, and the
// wrinkled pink roof of its mouth on the front skirt. A black coffin is let into the back.

const wheezyTeeth = [[-0.72, -0.3, 0.27, 0.165], [-0.42, -0.19, 0.42, 0.135], [-0.14, -0.15, 0.48, 0.13], [0.14, -0.15, 0.48, 0.13], [0.42, -0.19, 0.42, 0.135], [0.72, -0.3, 0.27, 0.165]];
const wheezyCoffin = [-0.1, 0.24, 0.1, 0.24, 0.19, 0.08, 0.1, -0.26, -0.1, -0.26, -0.19, 0.08];

model('51506d9', 'Death Dealer', 'Wheezy', 'body eye pupil tooth tongue coffin', { coffin: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.1, 1.5, 0.24, 0.12), hypot(x, max(z - 0.45, 0) * 1.02) - 0.95, 0.12), 0);
  if (n > -0.35) {
    // Temples scooped out on both sides, so that the back stands behind them like a hoop.
    carve(egg(ax - 0.92, v - 0.36, n - 0.12, 0.44, 0.34, 0.36), 0.08, 0);
    if (ax > 0.45 && v > 0 && dist() < 0.05) swell(0.011 * sin(hypot(ax - 0.4, v - 0.1) * 30));
    melt(egg(x, v - 0.42, n - 0.16, 0.5, 0.46, 0.34), 0.12, 0);
    // The jaw, its gums and the lip below them.
    melt(tube(ax, v, n, [0, 0.02, 0.36, 0.13, 0.4, -0.02, 0.3, 0.13, 0.8, -0.12, 0.1, 0.13]), 0.12, 0);
    melt(tube(ax, v, n, [0, -0.44, 0.3, 0.15, 0.45, -0.48, 0.26, 0.15, 0.82, -0.56, 0.08, 0.14]), 0.1, 0);
    for (const [a, b, c, r] of wheezyTeeth) {
      melt(ball(x - a, v - b - 0.13, n - c + 0.06, r), 0.05, 0);
      add(smax(egg(x - a, v - b, n - c - 0.03, r, r * 1.25, 0.12), b - 0.1 - v, 0.04), 3);
    }
    add(ring(x, v - 0.44, n - 0.5, 0.17, 0.095), 1);
    add(ball(x, v - 0.44, n - 0.43, 0.11), 2);
  }
  if (y < -0.6 && z < 0.7) {
    const d = max(disc(x, z - 0.06, 0.74, 0.44), 0.06 - z);
    if (d < 0.1) raise(d, 0.055 + 0.035 * sin(ax * 15 + 1.5 * sin(z * 8)), 4, 0.06);
  }
  if (y > 0.5) raise(poly(x, z - 0.62, wheezyCoffin), 0.05, 5);
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Deathcaps: Pentacross ----------------------------------------------------------------------------
// An inverted cross standing on the top, over a pentagram that lies inside the clear key.

const pentacrossStar = (x, y, R, r) => {
  let d = abs(hypot(x, y) - R) - r;
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 / 5 - 0.5) * PI, b = a + 0.8 * PI;
    d = min(d, line(x, y, R * cos(a), R * sin(a), R * cos(b), R * sin(b), r));
  }
  return d;
};

model('b237d5dd', 'Deathcaps', 'Pentacross', 'body cross star', { star: 'cross' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.08, 0.03, 1.12), 0);
  if (z > 0.95) {
    paint(pentacrossStar(x, y + 0.03, 0.47, 0.036), 2);
    raise(min(rect(x, y - 0.05, 0.105, 0.64, 0.01), rect(x, y + 0.13, 0.48, 0.105, 0.01)), 0.09, 1);
  } else if (y < -0.6) paint(max(abs(disc(x, z - 0.98, 0.42, 0.2)) - 0.03, z - 0.92), 2);
  return dist();
}, { step: 0.75 });

// --- Deathcaps: Pentamod ------------------------------------------------------------------------------
// A plain low key with a plate of flakes for its top and an inverted pentagram on it.

model('bcffdc99', 'Deathcaps', 'Pentamod', 'body top star', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.05, 0.03, 0.94), 0);
  paint(0.86 - z, 1);
  if (z > 0.8) raise(pentacrossStar(x, y - 0.02, 0.45, 0.031), 0.03, 2, 0.01);
  return dist();
}, { step: 0.75 });

// --- Deathcaps: Daruma --------------------------------------------------------------------------------
// The wishing doll: a rounded key as its robe, the face sunk into it, one eye a ball and the other a flat disc,
// a frown between two strips of moustache and a hem of drops under the chin.

const darumaDrops = [[-0.86, -0.56, 0.5], [-0.62, -0.76, 0.35], [-0.34, -0.88, 0.2], [-0.05, -0.93, 0], [0.24, -0.92, -0.1], [0.52, -0.84, -0.25], [0.8, -0.66, -0.45]];

model('e0f86a79', 'Deathcaps', 'Daruma', 'body face brow eye blind nose beard lip mouth drop', { face: 'body', brow: 'face', nose: 'face', beard: 'face', lip: 'face', blind: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.36, 1.2, 0.42, 0.26), hypot(x, max(v, 0) * 0.98) - 1.0, 0.24), 0);
  if (n > 0) {
    // The hood, thick round the face, with a crease where its two halves meet.
    const o = disc(x, v - 0.12, 0.8, 0.74);
    melt(hypot(o - 0.06, n - 0.36) - 0.09, 0.1, 0);
    carve(limb(x, v, n, 0.02, 0.8, 0.5, 0.08, 1.1, 0.24, 0.035), 0.06, 0);
    carve(max(o, 0.24 - n), 0.05, 1);
    add(egg(x, v - 0.11, n - 0.14, 0.83, 0.78, 0.28), 1);
    if (o < 0.1) {
      melt(egg(ax - 0.42, v + 0.12, n - 0.34, 0.28, 0.2, 0.14), 0.1, 1);
      add(limb(x, v, n, -0.6, 0.58, 0.36, -0.2, 0.64, 0.42, 0.08, 0.11), 2);
      add(limb(x, v, n, 0.22, 0.57, 0.42, 0.6, 0.5, 0.36, 0.1, 0.075), 2);
      add(egg(x + 0.44, v - 0.28, n - 0.4, 0.245, 0.245, 0.2), 3);
      add(smax(disc(x - 0.45, v - 0.24, 0.205, 0.23), abs(n - 0.4) - 0.07, 0.04), 4);
      melt(limb(x, v, n, 0, 0.5, 0.4, 0, 0.02, 0.56, 0.08, 0.13), 0.07, 5);
      melt(ball(ax - 0.13, v - 0.0, n - 0.47, 0.085), 0.05, 5);
      // The mouth turns down over a fat lower lip.
      melt(tube(ax, v, n, [0, -0.46, 0.5, 0.09, 0.3, -0.47, 0.46, 0.09, 0.44, -0.4, 0.4, 0.07]), 0.04, 7);
      carve(tube(ax, v, n, [0, -0.34, 0.6, 0.026, 0.28, -0.37, 0.56, 0.03, 0.37, -0.4, 0.52, 0.06]), 0.02, 8);
      add(limb(ax, v, n, 0.18, -0.23, 0.48, 0.46, -0.27, 0.42, 0.095, 0.09), 6);
    }
  }
  if (v < -0.4) for (const [a, b, t] of darumaDrops) {
    const p = x - a, q = v - b, c = cos(t), s = sin(t);
    raise(disc(p * c + q * s, q * c - p * s, 0.085, 0.145), 0.035, 9);
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#3a2426' } });

// --- EchoppCaps: OhFace -------------------------------------------------------------------------------
// A pebble with a face cut into it: one straight brow, a long nose hanging from it and a tiny round mouth.

model('67799c51', 'EchoppCaps', 'OhFace', 'body', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.94 + Z * 0.34, n = Z * 0.94 - y * 0.34;
  begin();
  const a = (ax ** 2.6 + abs(y) ** 2.6) ** (1 / 2.6), k = hypot(a, (z - 0.5) / 0.66);
  const stone = max((k - 1) * 0.62, -z);
  add(stone, 0);
  if (n > 0) {
    carve(max(0.31 - 0.07 * v - n, v - 0.5 + 0.1 * ax), 0.02, 0);
    add(max(stone + 0.015, abs(x) - 0.145 + 0.1 * v, v - 0.52, -0.1 - v), 0);
    add(smax(abs(hypot(x - 0.03, v + 0.38) - 0.105) - 0.055, abs(n - 0.33) - 0.1, 0.05), 0);
  }
  return dist();
}, { step: 0.6 });

// --- EchoppCaps: Gudes v2 -----------------------------------------------------------------------------
// The smooth key with the rolled front again, its oval eye sockets wider and shallower, with square studs stuck all over.

const gudestwoStuds = [[-0.68, 0.84, 0.5], [0.02, 0.82, -0.3], [0.62, 0.74, 0.5], [0.76, 0.2, 0.3], [-0.84, 0.2, -0.1], [-0.36, -0.24, -0.35], [0.24, -0.34, -0.3], [0.72, -0.46, 0.5], [-0.74, -0.62, 0.9]];

model('e632b5fe', 'EchoppCaps', 'Gudes v2', 'body socket stud', { socket: 'body' }, (x, y, z) => {
  const ax = abs(x), K = z - 0.98, v = y * 0.878 + K * 0.479, n = K * 0.878 - y * 0.479;
  begin();
  add(smax(cap(x, y, z, 0.82, 0.1, 0, 1.9), (n - 0.06 + 0.36 * x * x) * 0.88, 0.07), 0);
  if (n > -0.5) {
    carve(egg(ax - 0.345, v - 0.38, n - 0.22, 0.31, 0.43, 0.31), 0.03, 1);
    for (const [a, b, t] of gudestwoStuds) {
      const p = x - a, q = v - b, c = cos(t), s = sin(t);
      raise(rect(p * c + q * s, q * c - p * s, 0.115, 0.155, 0.03), 0.095, 2, 0.05);
    }
  }
  return dist();
}, { step: 0.7 });

// --- EchoppCaps: SilCaps ------------------------------------------------------------------------------
// A soft round-shouldered key with two oval eyes let into it, each crossed out with a fat X.

model('d95c9080', 'EchoppCaps', 'SilCaps', 'body socket cross', { socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.34, 1.22, 0.36, 0.36), hypot(x * 0.82, y * 0.82, z * 0.4) - 1.0, 0.2), 0);
  if (n > -0.1) {
    const p = ax - 0.45, q = v - 0.16, o = disc(p, q, 0.235, 0.32);
    if (o < 0.1) {
      sink(o, 0.07, 1, 0.03);
      const u = abs(p), w = abs(q);
      raise(max(line(u, w, 0, 0, 0.13, 0.22, 0.042 + 0.07 * w), o + 0.03), 0.03, 2, 0.02);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Gooey Keys: Heckula ------------------------------------------------------------------------------
// A gorilla with fangs: a bare face with round eyes and a big muzzle, thick locks of fur down both sides, and two
// flat pucks standing on its forehead.

const heckulaFace = [-0.02, 0.86, 0.66, 0.8, 0.86, 0.46, 0.9, 0.1, 0.76, -0.1, 0.58, -0.26, 0.56, -0.72, 0.3, -0.98, -0.02, -1.0];
const heckulaLocks = [[0.76, -0.22, 0.26, 1.04, -0.08, 0.0], [0.7, -0.38, 0.28, 1.06, -0.26, 0.02], [0.66, -0.55, 0.28, 1.06, -0.45, 0.04], [0.62, -0.72, 0.26, 1.02, -0.64, 0.06], [0.56, -0.89, 0.24, 0.98, -0.84, 0.06]];

model('c70dccf6', 'Gooey Keys', 'Heckula', 'body face puck lip tooth eye rim mouth', { face: 'body', puck: 'face', lip: 'face', rim: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.12, 1.2, 0.2, 0.12), 0);
  // Fur in fat overlapping tufts on every side.
  if (dist() < 0.12) {
    const u = (ax > abs(y) ? y : x) / 0.36, c = floor(u);
    swell(0.085 * abs(sin(PI * (z / 0.21 + (c & 1) * 0.5))) * sqrt(sin(PI * (u - c))) - 0.03);
  }
  if (n > -0.3) {
    for (const [a, b, c, d, e, f] of heckulaLocks) add(limb(ax, v, n, a, b, c, d, e, f, 0.11, 0.09), 0);
    for (let i = 0; i < 4; i++) add(egg(ax - 0.92, v - 0.1 - 0.17 * i, n - 0.12, 0.13, 0.085, 0.13), 0);
    const m = poly(ax, v, heckulaFace);
    add(smax(m, abs(n - 0.2) - 0.24 + 0.14 * ax * ax, 0.1), 1);
    melt(egg(x, v + 0.5, n - 0.36, 0.55, 0.5, 0.38), 0.1, 1);
    // Sockets under a heavy brow, with the cheekbones below.
    melt(limb(ax, v, n, 0.1, 0.36, 0.42, 0.78, 0.36, 0.28, 0.08, 0.08), 0.08, 1);
    melt(limb(ax, v, n, 0.34, -0.14, 0.46, 0.84, 0.0, 0.26, 0.09, 0.08), 0.08, 1);
    carve(egg(ax - 0.44, v - 0.12, n - 0.56, 0.245, 0.215, 0.22), 0.04, 6);
    add(smax(hypot(ax - 0.43, v - 0.12) - 0.14, abs(n - 0.4) - 0.08, 0.05), 5);
    // A short nose with two wide nostrils.
    melt(egg(x, v - 0.04, n - 0.56, 0.19, 0.15, 0.14), 0.08, 1);
    carve(egg(ax - 0.075, v - 0.03, n - 0.7, 0.06, 0.055, 0.1), 0.03, 7);
    // The open mouth.
    const j = v + 0.56 - 0.5 * x * x;
    melt(hypot(disc(x, j, 0.42, 0.21), n - 0.62) - 0.075, 0.05, 3);
    carve(egg(x, j, n - 0.74, 0.39, 0.18, 0.28), 0.03, 7);
    add(limb(ax, v, n, 0.27, -0.38, 0.68, 0.25, -0.64, 0.73, 0.085, 0.02), 4);
    if (ax < 0.2) add(egg(every(x, 2, 0.17), v + 0.4, n - 0.69, 0.08, 0.065, 0.06), 4);
    // Pucks and the tuft between them.
    const p = hypot(ax - 0.42, v - 0.72);
    add(smax(p - 0.33, abs(n - 0.42) - 0.2, 0.04), 2);
    if (x < 0) carve(limb(x, v, n, -0.86, 0.9, 0.62, -0.68, 0.82, 0.62, 0.035), 0.02, 2);
    add(egg(x - 0.02, v - 0.92, n - 0.36, 0.15, 0.1, 0.18), 0);
    add(egg(x + 0.02, v - 0.76, n - 0.42, 0.13, 0.1, 0.16), 0);
    add(egg(x, v - 0.58, n - 0.42, 0.09, 0.1, 0.13), 0);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { mouth: '#17151a' } });

// --- Gooey Keys: Lank ---------------------------------------------------------------------------------
// The hunched little hero in green: head cocked under a floppy hat, long ears, thick lips, one fist on his belt and a
// board of a shield with an X on it.

const lankC = cos(0.47), lankS = sin(0.47);

model('40f88a4b', 'Gooey Keys', 'Lank', 'body hat hair skin lip mouth eye belt shield mark boot', { hat: 'body', lip: 'skin', shield: 'hair', boot: 'hair' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.76, 0.36, 0.98, 0.1, 0.3), hypot(x + 0.06, y, z * 0.5) - 1.02, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.5;
  melt(max(box(x, y, z - 0.1, 0.9, 0.9, 0.24, 0.2), -z), 0.1, 0);
  for (const a of [-0.62, 0.16]) add(max(egg(x - a, y + 0.84, z - 0.05, 0.3, 0.22, 0.17), -z), 10);
  melt(egg(x + 0.14, v + 0.3, n - 0.08, 0.88, 0.54, 0.44), 0.12, 0);
  if (n > -0.5) {
    // Left arm and the fist, four knuckles one above the other.
    melt(tube(x, v, n, [-0.72, 0.02, 0.0, 0.22, -0.9, -0.3, 0.14, 0.22, -0.82, -0.56, 0.36, 0.2]), 0.06, 0);
    const f = box(x + 0.6, v + 0.5, n - 0.54, 0.25, 0.27, 0.2, 0.16);
    add(f, 3);
    if (f < 0.08 && x > -0.68) for (let i = 0; i < 3; i++) carve(limb(x, v, n, -0.6, -0.37 - 0.13 * i, 0.77, -0.32, -0.37 - 0.13 * i, 0.66, 0.028), 0.03, 3);
    // The belt and its buckle.
    const b = v + 0.45 - 0.1 * x;
    add(box(x + 0.06, b, n - 0.5, 0.36, 0.13, 0.07, 0.03), 7);
    add(smax(abs(rect(x + 0.06, b, 0.15, 0.1, 0.03)) - 0.035, abs(n - 0.57) - 0.05, 0.03), 7);
    // Head, cocked to the left.
    const hx = x + 0.13, hv = v - 0.22, p = hx * lankC + hv * lankS, q = hv * lankC - hx * lankS;
    if (hypot(p, q, n - 0.35) < 1.3) {
      add(egg(p, q, n - 0.37, 0.48, 0.45, 0.42), 3);
      // Ears, the right one standing straight up.
      add(limb(x, v, n, -0.54, 0.0, 0.36, -1.08, 0.34, 0.24, 0.16, 0.05), 3);
      add(limb(x, v, n, 0.24, 0.5, 0.2, 0.36, 0.98, 0.08, 0.13, 0.045), 3);
      carve(limb(x, v, n, -0.64, 0.06, 0.52, -0.98, 0.28, 0.36, 0.05, 0.02), 0.04, 3);
      // Floppy hat, hair band and side locks.
      add(egg(p + 0.05, q - 0.45, n - 0.2, 0.57, 0.36, 0.52), 1);
      melt(egg(x + 0.58, v - 0.6, n - 0.18, 0.38, 0.27, 0.38), 0.14, 1);
      add(tube(p, q, n, [-0.49, 0.14, 0.44, 0.09, -0.21, 0.33, 0.68, 0.09, 0.17, 0.36, 0.68, 0.09, 0.49, 0.24, 0.44, 0.08]), 2);
      add(limb(p, q, n, -0.5, 0.12, 0.42, -0.43, -0.32, 0.42, 0.095, 0.065), 2);
      add(limb(p, q, n, 0.49, 0.2, 0.42, 0.54, -0.26, 0.42, 0.08, 0.06), 2);
      if (n > 0.3) {
        add(egg(abs(p) - 0.23, q - 0.08, n - 0.7, 0.11, 0.12, 0.08), 6);
        add(ball(p, q + 0.0, n - 0.8, 0.05), 3);
        add(egg(p - 0.02, q + 0.2, n - 0.73, 0.23, 0.14, 0.12), 4);
        carve(egg(p - 0.05, q + 0.2, n - 0.87, 0.14, 0.055, 0.1), 0.02, 5);
      }
    }
    // The shield: a board in front with its two wings bent back, a square top and a flared foot.
    const a = x - 0.56, w = v + 0.32, bend = n - 0.7 + 0.35 * max(abs(a) - 0.26, 0);
    if (a > -0.7) {
      const s = min(rect(a, w, 0.31, 0.58, 0.03), rect(a, w + 0.04, 0.51, 0.42, 0.04), rect(a, w + 0.52, 0.43, 0.08, 0.03));
      const t = 0.08 + 0.03 * smooth(0.42, 0.5, abs(w + 0.02));
      add(smax(s, abs(bend) - t, 0.04), 8);
      if (abs(bend) < 0.2) {
        if (material() === 8) carve(max(abs(abs(a) - 0.31) - 0.018, abs(w + 0.04) - 0.4, 0.04 - bend), 0.03, 8);
        paint(max(line(abs(a), abs(w - 0.02), 0, 0, 0.1, 0.16, 0.045), -bend), 9);
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#17151a', belt: '#1c1b22', mark: '#1f3038', mouth: '#7a4a2a' } });

// --- Gooey Keys: Ridges -------------------------------------------------------------------------------
// Seven thin fins like a mountain range, tallest in the middle, each running down the front to a low flared foot.

const ridgesHeight = [0.92, 1.2, 1.46, 1.62, 1.6, 1.36, 1.02];

model('e1b420b9', 'Gooey Keys', 'Ridges', 'body valley', { valley: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.08, 0, 0.2), 1);
  const slope = y > 0.46 ? 2.2 * (y - 0.46) : 0.82 * (0.46 - y);
  add(max(box(x, y, z, 0.82, 0.86, 1.4, 0.1), (z - 0.98 + 0.5 * x * x + slope) * 0.72), 1);
  for (let i = 0; i < 7; i++) {
    const d = abs(x - (i - 3) * 0.272 - 0.025 * sin(z * 3 + i));
    if (d > 0.4) continue;
    const top = ridgesHeight[i] - slope + 0.12 * (noise(y * 6 + 9, i * 3.1, 1, 5) - 0.5);
    add(smax(max(d - 0.078 + 0.024 * z, abs(y) - 0.94 + 0.1 * z), (z - top) * 0.62, 0.05), 0);
  }
  return max(dist(), -z);
}, { step: 0.55 });

// --- Gothcaps: Infernal Brimcap -----------------------------------------------------------------------
// The brimstone sign as wide as the top, drawn only by the raised rims of its broad strokes, over a ring with a
// pentagram that lies deep in the clear key.

const infernalLoop = [0, -0.33, 0.2, -0.17, 0.4, -0.1, 0.57, -0.17, 0.63, -0.33, 0.57, -0.49, 0.4, -0.56, 0.2, -0.49, 0, -0.33];

model('4d69e288', 'Gothcaps', 'Infernal Brimcap', 'body sign rim seal', { sign: 'body', rim: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.02, 1.16), 0);
  if (z > 0.95) {
    const w = y - 0.02, ax = abs(x), flare = (u, l) => 0.07 + 0.06 * max(0, (abs(u) - l + 0.12) / 0.12) ** 2;
    let loop = 9;
    for (let i = 2; i < infernalLoop.length; i += 2) loop = min(loop, line(ax, w, infernalLoop[i - 2], infernalLoop[i - 1], infernalLoop[i], infernalLoop[i + 1], 0.075));
    const bar = (b, l) => max(abs(w - b) - flare(x, l), ax - l);
    const d = min(loop, bar(0.4, 0.38), bar(0.12, 0.5), max(ax - (w > 0.5 ? flare(w, 0.64) : 0.07), abs(w - 0.15) - 0.49));
    paint(pentacrossStar(x, w - 0.02, 0.57, 0.026), 3);
    if (d < 0 && material() === 0) paint(-1, 1);
    paint(abs(d + 0.005) - 0.024, 2);
  }
  return dist();
}, { step: 0.7 });

// --- SodieCaps: Miscellaneous -------------------------------------------------------------------------
// Four different keys under one name: a small bear in a hooded coat, a shaggy buffalo with a ball of a nose, a horned
// face that has no eyes, and an eye looking out from between two lips.

const B4_PENTA = [0, 1, 2, 3, 4].map((i) => [i, i + 2].flatMap((k) => [0.36 * sin(k * 0.4 * PI + 0.05), 0.5 + 0.36 * cos(k * 0.4 * PI + 0.05)]));
const sodieFamfam = (star) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.18, 1.06, 0.22, 0.2), 0);
  // Ears like shallow bowls on the back corners.
  const e = hypot(ax - 0.72, v - 0.68);
  add(smax(e - 0.37, abs(n - 0.02) - 0.13, 0.12), 0);
  carve(egg(ax - 0.72, v - 0.68, n - 0.27, 0.3, 0.3, 0.19), 0.03, 4);
  if (n > 0.02) paint(max(e - 0.4, 0.27 - e), 12);
  melt(egg(x, v - 0.24, n + 0.0, 0.74, 0.76, 0.44), 0.12, 0);
  if (n > 0) {
    const o = disc(x, v + 0.06, 0.58, 0.51);
    melt(hypot(o - 0.07, n - 0.36) - 0.07, 0.07, 0);
    carve(max(o, 0.24 - n), 0.04, 1);
    add(egg(x, v + 0.04, n - 0.12, 0.62, 0.55, 0.35), 1);
    if (o < 0.05) {
      melt(egg(x, v + 0.26, n - 0.42, 0.26, 0.19, 0.22), 0.08, 1);
      add(egg(ax - 0.34, v - 0.02, n - 0.4, 0.175, 0.175, 0.13), 2);
      add(egg(x, v + 0.23, n - 0.63, 0.15, 0.1, 0.08), 3);
      carve(egg(ax - 0.055, v + 0.24, n - 0.73, 0.035, 0.04, 0.05), 0.02, 3);
    }
    if (v > 0.3) {
      // A bear's face on the crown of the hood.
      if (!star) {
        raise(disc(x, v - 0.72, 0.2, 0.18), 0.03, 5);
        raise(min(line(ax, v, 0, 0.72, 0.09, 0.79, 0.032), line(ax, v, 0, 0.72, 0, 0.62, 0.032)), 0.03, 6);
      }
      raise(disc(ax - 0.35, v - 0.76, 0.12, 0.075), 0.04, 13);
    }
    // Or a five-pointed star drawn across the brow.
    if (star && v > 0) for (const [a, b, c, d] of B4_PENTA) raise(line(x, v, a, b, c, d, 0.034), 0.03, 5);
    if (v < -0.3) {
      raise(min(line(ax, v, 0.5, -0.4, 0.4, -0.64, 0.04), line(ax, v, 0.4, -0.64, 0.42, -1.02, 0.04)), 0.045, 0);
      paint(max(v + 0.9, abs(ax - 0.42) - 0.07), 12);
      raise(rect(x, v + 0.86, 0.095, 0.13, 0.02), 0.05 - 0.02 * smooth(0.5, 0.9, sin(v * 52)), 7);
    }
  }
  return max(dist(), -z);
};

const sodieHorn = [0.48, 0.84, 0.16, 0.15, 0.58, 1.0, 0.18, 0.13, 0.5, 1.13, 0.22, 0.09, 0.38, 1.16, 0.26, 0.035];

const sodieBuffalono = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.16, 1.12, 0.16, 0.2), 0);
  melt(egg(x, v - 0.32, n - 0.04, 0.76, 0.72, 0.44), 0.2, 0);
  melt(egg(x, v + 0.04, n - 0.34, 0.5, 0.42, 0.32), 0.18, 0);
  add(max(box(x, y, z - 0.1, 0.94, 0.94, 0.2, 0.08), -z), 0);
  if (dist() < 0.12) swell((0.35 + 0.65 * smooth(0, 0.4, z)) * (0.11 * (noise(x * 4 + 9, y * 4 + 9, z * 8, 3) - 0.5) + 0.045 * (noise(x * 9 + 9, y * 9 + 9, z * 17, 4) - 0.5)));
  add(tube(ax, v, n, sodieHorn), 8);
  add(egg(ax - 0.47, v - 0.34, n - 0.46, 0.115, 0.115, 0.1), 2);
  add(egg(x, v + 0.13, n - 0.62, 0.37, 0.35, 0.25) - 0.02 * noise(x * 6 + 9, v * 6 + 9, 1, 5), 3);
  carve(ball(x - 0.12, v + 0.1, n - 0.89, 0.045), 0.03, 3);
  return max(dist(), -z);
};

/** Gangster's Paradise: the clear face sits in a tray of bronze with white dots. */
const b4Tray = (x, y, z) => {
  const k = z - 0.42 - 0.16 * (noise(x * 2.4 + 9, y * 2.4 + 9, 1, 3) - 0.5);
  if (k < 0) paint(-1, noise(x * 5 + 9, y * 5 + 9, z * 7 + 9, 7) > 0.69 ? 6 : 1);
};
/** Strawberry Moshpit: white in broad slabs over the chin and one side, black round the mouth, scraped where they meet. */
const b4Slabs = (chin) => (x, y, z, v, n) => {
  const w = 0.3 * (noise(x * 2 + 9, y * 2 + 9, z * 2 + 9, 4) - 0.5) + 0.2 * (noise(x * 11 + 9, y * 11 + 9, z * 11 + 9, 5) - 0.5);
  if (z < 0.16 + w * 0.5) paint(-1, 1);
  else if (v < chin + w + 0.24 * abs(x) && x < 0.72 + w) paint(-1, 6);
  else if (hypot(x, v + 0.1) < 0.6 + w || x > 0.8 + w) paint(-1, 1);
  else if (w > 0.03) paint(-1, 6);
};

const sodieAnopthia = (coat) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.85, 0.24, 1.06, 0.22, 0.24), 0);
  add(limb(ax, v, n, 0.72, 0.74, 0.12, 0.94, 1.18, 0.16, 0.14, 0.015), 8);
  if (n > 0) {
    melt(egg(ax - 0.42, v - 0.1, n - 0.14, 0.34, 0.42, 0.2), 0.15, 0);
    melt(egg(x, v + 0.2, n - 0.2, 0.46, 0.4, 0.27), 0.14, 0);
    // The nose, seen from below, and the full lips.
    melt(limb(x, v, n, 0, 0.74, 0.16, 0, 0.42, 0.46, 0.1, 0.19), 0.2, 0);
    melt(ball(ax - 0.17, v - 0.34, n - 0.42, 0.125), 0.05, 0);
    carve(egg(ax - 0.1, v - 0.25, n - 0.58, 0.07, 0.085, 0.14), 0.03, 11);
    carve(ball(ax - 0.44, v + 0.14, n - 0.5, 0.12), 0.1, 0);
    carve(limb(ax, v, n, 0, -0.17, 0.56, 0.36, -0.18, 0.48, 0.05), 0.03, 11);
    add(tube(ax, v, n, [0, -0.03, 0.51, 0.09, 0.13, -0.01, 0.53, 0.11, 0.29, -0.13, 0.45, 0.05]), 9);
    add(limb(ax, v, n, 0.03, -0.33, 0.5, 0.2, -0.29, 0.46, 0.135, 0.095), 9);
    // Lids like petals laid from the horns to the nose.
    if (coat) add(max(tube(ax, v, n, [0.3, 0.68, 0.24, 0.05, 0.46, 0.5, 0.33, 0.11, 0.66, 0.42, 0.27, 0.11, 0.86, 0.36, 0.12, 0.05]), 0.16 - n), 4);
  }
  if (coat && dist() < 0.05 && material() === 0) coat(x, y, z, v, n);
  return max(dist(), -z);
};

const sodieOculinctus = (coat) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v - 0.12;
  begin();
  add(wedge(x, y, z, 0.85, 0.24, 1.06, 0.22, 0.24), 0);
  if (n > -0.2) {
    carve(limb(ax, v, n, 0.94, 0.1, 0.3, 0.84, -0.34, 0.36, 0.07), 0.12, 0);
    // Lips stretched into a ring, pleated all the way round, with a bow at the top.
    const a = atan2(w, x), bow = 0.09 * smooth(0.22, 0, ax) * smooth(0.4, 0.8, w);
    const lens = smax(hypot(x, w + 0.14) - 0.63, hypot(x, w - 0.14) - 0.63, 0.1);
    const d = hypot(lens - 0.1 + bow * 0.4, (n - 0.22) * 1.15) - 0.23 + bow * 0.6;
    add(d < 0.06 ? d + 0.021 * abs(sin(a * 11 + 1.3 * sin(a * 3))) + 0.01 * noise(a * 9 + 40, 3, 1, 6) : d, 9);
    add(ball(x, w, n + 0.06, 0.52), 2);
    if (n > 0.2) {
      paint(hypot(x - 0.03, w - 0.06) - 0.25, 10);
      paint(hypot(x - 0.03, w - 0.06) - 0.13, 11);
    }
    add(limb(x, w, n, 0.05, 0.17, 0.44, 0.07, 0.22, 0.6, 0.085, 0.075), 2);
  }
  if (coat && dist() < 0.05 && material() === 0) coat(x, y, z, v, n);
  return max(dist(), -z);
};


model('85383f35', 'SodieCaps', 'Miscellaneous', 'body face eye snout ear badge mark zip horn lip iris pupil rim oval', {
  rim: 'body', oval: 'mark', face: 'body', snout: 'face', ear: 'body', badge: 'body', mark: 'badge', zip: 'body', horn: 'body', lip: 'face',
}, sodieFamfam(false), { step: 0.65, defaults: { eye: '#f4f4f0', iris: '#3cb46c', pupil: '#1a181e' }, shapes: {
  star: { map: sodieFamfam(true), of: (name, at) => at === 8 },
  tray: { map: sodieAnopthia(b4Tray), of: (name, at) => at === 12 },
  traylips: { map: sodieOculinctus(b4Tray), of: (name, at) => at === 13 },
  slabs: { map: sodieAnopthia(b4Slabs(-0.4)), of: (name, at) => at === 14 },
  slablips: { map: sodieOculinctus(b4Slabs(-0.55)), of: (name, at) => at === 15 },
  buffalono: { map: sodieBuffalono, of: (name) => name.includes('Buffalono') },
  anopthia: { map: sodieAnopthia(), of: (name, at) => name.includes('Anopthia') && at !== 12 && at !== 14 },
  oculinctus: { map: sodieOculinctus(), of: (name, at) => name.includes('Oculinctus') && at !== 13 && at !== 15 },
} });

// --- D.Slime: Naruto’s serials ------------------------------------------------------------------------
// Ninja busts as big as the key. Sasuke with his cursed marks between flames and a white snake; the boy Naruto with his
// fingers crossed before his face; Itachi behind a tall collar, one clawed hand reaching out.

const slimeRoll = 0.2, slimeRC = cos(slimeRoll), slimeRS = sin(slimeRoll);
const slimeLocks = [
  [0.1, 0.8, 0.32, 0.17, -0.22, 0.52, 0.54, 0.17, -0.38, 0.06, 0.62, 0.13, -0.36, -0.42, 0.58, 0.1, -0.22, -0.86, 0.52, 0.03],
  [0.1, 0.76, 0.28, 0.17, -0.36, 0.46, 0.44, 0.21, -0.54, 0.0, 0.42, 0.17, -0.44, -0.44, 0.44, 0.03],
  [0.2, 0.8, 0.32, 0.17, 0.58, 0.54, 0.46, 0.16, 0.78, 0.08, 0.48, 0.14, 0.76, -0.42, 0.44, 0.12, 0.6, -0.82, 0.4, 0.03],
  [0.2, 0.74, 0.18, 0.2, 0.68, 0.48, 0.2, 0.19, 0.9, 0.1, 0.18, 0.13, 0.88, -0.3, 0.16, 0.03],
  [-0.1, 0.62, 0.2, 0.25, -0.52, 0.5, 0.2, 0.17, -0.86, 0.32, 0.18, 0.025],
  [-0.2, 0.4, 0.12, 0.25, -0.58, 0.18, 0.26, 0.17, -0.88, -0.04, 0.24, 0.025],
  [0.0, 0.78, 0.08, 0.2, -0.42, 0.78, 0.08, 0.14, -0.74, 0.68, 0.06, 0.025],
];
const slimeFlames = [
  [-0.9, -0.2, -0.05, 0.22, -0.88, 0.4, -0.08, 0.2, -1.0, 0.78, -0.08, 0.03],
  [-0.66, 0.3, -0.12, 0.24, -0.72, 0.74, -0.12, 0.15, -0.6, 1.02, -0.12, 0.03],
  [0.46, 0.5, -0.12, 0.26, 0.58, 0.86, -0.12, 0.16, 0.46, 1.08, -0.12, 0.03],
  [0.84, 0.1, -0.12, 0.22, 0.86, 0.58, -0.12, 0.14, 0.98, 0.84, -0.12, 0.03],
];
const slimeSnake = [-0.92, -0.1, 0.02, 0.2, -0.86, -0.42, 0.2, 0.21, -0.62, -0.62, 0.42, 0.2, -0.3, -0.86, 0.42, 0.17, 0.2, -0.98, 0.4, 0.16, 0.7, -0.9, 0.28, 0.17, 0.98, -0.5, 0.06, 0.17];

const slimeSasuke = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 0.86, 0.02, 0.2), 0);
  add(max(box(x, y, z - 0.18, 0.97, 0.97, 0.24, 0.1), -z), 0);
  if (dist() > 1.3) return dist() - 0.7;
  if (n < 0.4) for (const f of slimeFlames) add(tube(x, v, n, f), 8);
  if (v < 0.3) {
    add(tube(x, v, n, slimeSnake), 0);
    add(egg(x + 0.64, v + 0.5, n - 0.52, 0.36, 0.23, 0.2), 0);
    add(egg(x + 0.6, v + 0.48, n - 0.7, 0.1, 0.06, 0.05), 11);
    if (material() === 0 && x < -0.45) carve(line(x, v, -1.0, -0.6, -0.5, -0.64, 0.02), 0.03, 0);
    add(limb(x, v, n, 0.56, -0.82, 0.42, 0.94, -0.32, 0.2, 0.13, 0.12), 7);
  }
  // Head, tilted a little: face, eyes, small nose and mouth.
  const K = 1 / 1.16, hx = (x - 0.18) * K, hv = (v + 0.1) * K, N = (n - 0.06) * K, p = hx * slimeRC + hv * slimeRS, q = hv * slimeRC - hx * slimeRS;
  if (hypot(p, q, n - 0.3) < 1.4) {
    add(limb(x, v, n, 0.16, -0.45, 0.14, 0.17, -0.72, 0.14, 0.26, 0.24), 2);
    add(smin(egg(p, q - 0.08, N - 0.26, 0.47, 0.42, 0.4), egg(p, q + 0.26, N - 0.32, 0.31, 0.34, 0.33), 0.12) / K, 2);
    if (n > 0.3) {
      melt(limb(p, q, N, 0, 0.12, 0.62, 0, -0.14, 0.7, 0.04, 0.065) / K, 0.05, 2);
      const e = abs(p) - 0.23, t = q - 0.06 - 0.25 * e;
      if (material() === 2) {
        raise(max(hypot(e, t + 0.13) - 0.2, hypot(e, t - 0.13) - 0.2), 0.02, 5, 0.01);
        raise(max(hypot(e, t + 0.11) - 0.175, hypot(e, t - 0.12) - 0.175), 0.035, p < 0 ? 3 : 4, 0.01);
        paint(hypot(e, t) - 0.032, 5);
        paint(line(e, t, -0.15, 0.09, 0.15, 0.15, 0.035), 5);
        paint(line(abs(p), q, 0, -0.33, 0.1, -0.35, 0.02), 5);
        // The marks: tongues of black on the brow, the cheek and the jaw.
        paint(min(line(p, q, 0.02, 0.3, 0.3, 0.34, 0.035), line(p, q, 0.1, 0.32, 0.06, 0.42, 0.035), line(p, q, 0.2, 0.32, 0.24, 0.22, 0.03),
          line(p, q, 0.26, -0.1, 0.36, -0.24, 0.045), line(p, q, 0.2, -0.24, 0.32, -0.2, 0.03), line(p, q, 0.16, -0.38, 0.26, -0.46, 0.04), line(p, q, 0.3, -0.34, 0.24, -0.42, 0.03)), 5);
      }
    }
    add(egg(x - 0.06, v - 0.36, n + 0.02, 0.78, 0.62, 0.48), 1);
    for (const l of slimeLocks) add(tube(x, v, n, l), 1);
    if (material() === 1 && dist() < 0.05) swell(-0.022 * smooth(0.55, 1, abs(sin((hypot(x - 0.15, v - 0.8) * 3 + atan2(v - 0.8, x - 0.15) * 7)))));
  }
  return max(dist(), -z);
};

const slimeSpikes = [[0.3, 0.8, 0.1, 0.42, 1.24, 0.06], [0.0, 0.8, 0.2, -0.02, 1.16, 0.34], [0.6, 0.72, 0.0, 0.84, 1.04, 0.0], [0.7, 0.5, 0.05, 1.04, 0.66, 0.02], [0.32, 0.74, 0.28, 0.46, 1.0, 0.44], [0.62, 0.62, 0.2, 0.84, 0.8, 0.28]];
const slimeCollar = [0.3, -0.84, 0.48, 0.2, 0.62, -0.7, 0.4, 0.27, 0.92, -0.44, 0.02, 0.26, 0.88, -0.26, -0.4, 0.2];

const slimeGenin = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.22, 0.86, 0.04, 0.2), 0);
  add(max(box(x, y, z - 0.1, 0.97, 0.97, 0.24, 0.1), -z), 0);
  if (dist() > 1.3) return dist() - 0.7;
  const h = egg(x, v - 0.16, n - 0.08, 0.84, 0.86, 0.56);
  add(h, 2);
  // Spiky hair over a cloth band with a metal plate.
  const b = v - 0.6 + 0.36 * x * x;
  add(smax(egg(x, v - 0.5, n - 0.02, 0.9, 0.62, 0.56), -b, 0.05), 1);
  if (v > 0.2) for (const s of slimeSpikes) add(limb(ax, v, n, s[0], s[1], s[2], s[3], s[4], s[5], 0.27, 0.015), 1);
  add(smax(h - 0.075, abs(b) - 0.165, 0.05), 9);
  if (n > 0) {
    if (v > 0.2) {
      raise(rect(x, v - 0.62 + 0.14 * x * x, 0.45, 0.145, 0.06), 0.05, 10);
      const g = v - 0.6;
      paint(min(abs(hypot(x - 0.02, g) - 0.07) - 0.026, line(x, g, -0.05, -0.05, -0.18, -0.08, 0.028), line(x, g, 0.06, 0.06, 0.18, 0.09, 0.028)), 5);
    }
    add(limb(ax, v, n, 0.77, 0.34, 0.24, 0.78, 0.04, 0.22, 0.08, 0.05), 6);
    add(egg(ax - 0.38, v - 0.09, n - 0.56, 0.205, 0.225, 0.11), 3);
    add(limb(ax, v, n, 0.18, 0.28, 0.66, 0.54, 0.36, 0.54, 0.06, 0.05), 6);
    // Hands crossed over the mouth, one finger up.
    melt(egg(x - 0.06, v + 0.36, n - 0.5, 0.48, 0.21, 0.24), 0.08, 2);
    if (ax > 0.4) raise(min(line(ax, v, 0.52, -0.16, 0.72, -0.08, 0.03), line(ax, v, 0.52, -0.31, 0.74, -0.25, 0.03), line(ax, v, 0.5, -0.46, 0.7, -0.42, 0.03)), 0.02, 5, 0.01);
    add(limb(x, v, n, -0.26, -0.26, 0.76, -0.2, -0.6, 0.78, 0.085, 0.13), 2);
    add(egg(x + 0.15, v + 0.68, n - 0.72, 0.28, 0.25, 0.2), 2);
    add(box(x - 0.02, v + 0.94, n - 0.42, 0.2, 0.2, 0.16, 0.06), 11);
  }
  add(egg(ax - 0.88, v + 0.06, n - 0.0, 0.13, 0.2, 0.12), 2);
  const c = tube(ax, v, n, slimeCollar);
  add(c < 0.06 ? c + 0.035 * abs(sin((ax - 0.6 * n) * 14)) : c, 7);
  return max(dist(), -z);
};

const slimeTilt = 0.56, slimeTC = cos(slimeTilt), slimeTS = sin(slimeTilt);
const slimeEdge = [-0.84, -0.36, 0.42, 0.055, -0.42, -0.06, 0.68, 0.055, 0.06, 0.32, 0.72, 0.055, 0.46, 0.72, 0.5, 0.055, 0.7, 1.08, 0.2, 0.05];
const slimeBlade = [0.0, 0.28, 0.46, 0.7, 0.74, 1.1, 0.86, 0.66, 0.98, 0.1, 0.9, -0.4, 0.2, -0.3];
const slimeFire = [
  [0.7, -0.3, 0.0, 0.3, 0.72, 0.5, -0.1, 0.2, 0.52, 1.1, -0.1, 0.03], [0.86, -0.2, 0.0, 0.24, 0.9, 0.5, -0.05, 0.16, 0.84, 0.98, -0.05, 0.03],
  [0.94, -0.5, 0.05, 0.2, 1.0, 0.1, 0.02, 0.13, 1.08, 0.5, 0.0, 0.03], [-0.86, -0.6, 0.05, 0.2, -0.98, -0.2, 0.05, 0.12, -0.96, 0.12, 0.05, 0.03],
];
const slimeStrands = [
  [-0.34, 0.98, 0.16, 0.16, 0.02, 0.78, 0.44, 0.19, 0.28, 0.46, 0.52, 0.12, 0.34, 0.24, 0.5, 0.03], [-0.34, 1.0, 0.1, 0.18, 0.2, 0.88, 0.2, 0.2, 0.52, 0.6, 0.24, 0.12],
  [-0.4, 0.98, 0.14, 0.16, -0.76, 0.76, 0.24, 0.17, -0.98, 0.36, 0.24, 0.13, -1.0, -0.12, 0.26, 0.03],
];
const slimeFingers = [
  [0.2, -0.4, 0.74, 0.1, 0.16, -0.12, 0.9, 0.09, 0.22, 0.1, 0.98, 0.075], [0.36, -0.36, 0.78, 0.1, 0.42, -0.08, 0.94, 0.09, 0.47, -0.14, 1.06, 0.075],
  [0.52, -0.42, 0.72, 0.1, 0.66, -0.2, 0.84, 0.09, 0.71, -0.36, 0.95, 0.075], [0.14, -0.62, 0.72, 0.1, -0.02, -0.5, 0.82, 0.09, -0.06, -0.3, 0.88, 0.075],
];

const slimeItachi = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.2, 0.86, 0.04, 0.2), 0);
  add(max(box(x, y, z - 0.1, 0.95, 0.95, 0.22, 0.1), -z), 8);
  if (dist() > 1.3) return dist() - 0.7;
  if (n < 0.5) for (const f of slimeFire) add(tube(x, v, n, f), 8);
  add(egg(x - 0.5, v + 0.88, n - 0.3, 0.46, 0.2, 0.3), 8);
  // The tilted head: only the eyes show between the head plate and the collar.
  const hx = x + 0.4, hv = v - 0.23, p = hx * slimeTC + hv * slimeTS, q = hv * slimeTC - hx * slimeTS;
  add(egg(p, q + 0.04, n - 0.22, 0.64, 0.58, 0.45), 2);
  add(egg(x + 0.3, v - 0.5, n + 0.02, 0.72, 0.54, 0.5), 1);
  if (v > -0.3) for (const l of slimeStrands) add(tube(x, v, n, l), 1);
  if (material() === 1 && dist() < 0.05) swell(-0.022 * smooth(0.5, 1, abs(sin(hypot(x + 0.36, v - 1.06) * 2 + atan2(v - 1.06, x + 0.36) * 8))));
  if (n > 0) {
    const b = egg(p, q - 0.02, n - 0.2, 0.69, 0.62, 0.48);
    add(max(b, abs(q - 0.36) - 0.13, p - 0.34), 9);
    if (b < 0.1) {
      raise(max(abs(q - 0.36) - 0.1, abs(p + 0.08) - 0.36), 0.035, 10, 0.02);
      if (material() === 10) paint(min(line(p, q, -0.4, 0.34, 0.24, 0.37, 0.022), hypot(abs(p + 0.08) - 0.29, abs(q - 0.36) - 0.055) - 0.028), 5);
    }
    if (material() === 2) {
      const e = (abs(p) - 0.28) * 0.82, t = (q - 0.0) * 0.82 - 0.2 * e;
      melt(limb(p, q, n, 0, 0.1, 0.6, 0, -0.2, 0.68, 0.05, 0.07), 0.05, 2);
      raise(max(hypot(e, t + 0.13) - 0.215, hypot(e, t - 0.13) - 0.215), 0.02, 5, 0.01);
      raise(max(hypot(e, t + 0.11) - 0.19, hypot(e, t - 0.12) - 0.19), 0.035, 3, 0.01);
      paint(hypot(e, t) - 0.035, 5);
      paint(line(e, t, -0.15, 0.12, 0.17, 0.17, 0.032), 5);
    }
  }
  // The collar, a black sheet that rises from the left foot to over the right shoulder.
  const s = (x + 0.78) * 0.66 - (v + 0.32) * 0.75 + 0.1 * sin(x * 2.4);
  add(smax(egg(x - 0.12, v + 0.24, n - 0.06, 0.96, 1.0, 0.66), -s, 0.05), 0);
  add(smax(poly(x, v, slimeBlade), abs(n - 0.56 + 0.42 * max(v - 0.2, 0)) - 0.09, 0.05), 0);
  if (material() === 0 && dist() < 0.05 && n > 0) swell(-0.03 * smooth(0.6, 1, abs(sin(s * 7 + 0.8 * x))));
  melt(tube(x, v, n, slimeEdge), 0.1, 0);
  if (n > 0.3 && v < 0.4 && x > -0.4) {
    // The hand, its nails painted black.
    add(egg(x - 0.34, v + 0.52, n - 0.68, 0.27, 0.23, 0.17), 2);
    for (const f of slimeFingers) {
      melt(tube(x, v, n, f), 0.03, 2);
      add(egg(x - f[8], v - f[9] - 0.01, n - f[10] - 0.045, 0.055, 0.065, 0.045), 5);
    }
  }
  if (x > 0.5 && v < -0.2) add(ring(x - 0.94, v + 0.62, n - 0.34, 0.13, 0.05), 2);
  return max(dist(), -z);
};

// Naruto in the glowing cloak of the Six Paths: a crown of long spikes, the head plate, ringed eyes with a cross in them,
// three bars on each cheek, two fingers of each hand crossed under the chin.
const b7SageSpikes = [
  [0.3, 0.66, 0.1, 0.42, 1.2, 0.12, 0.25], [0.02, 0.7, 0.12, -0.04, 1.04, 0.2, 0.2], [-0.24, 0.66, 0.1, -0.36, 1.06, 0.12, 0.2], [-0.5, 0.56, 0.06, -0.84, 1.02, 0.06, 0.24],
  [0.58, 0.58, 0.06, 0.82, 0.96, 0.02, 0.2], [-0.62, 0.42, 0.02, -1.0, 0.62, 0.0, 0.16], [0.14, 0.62, 0.24, 0.2, 0.96, 0.4, 0.17], [-0.38, 0.58, 0.22, -0.56, 0.9, 0.3, 0.17],
];
const b7Sage = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.22, 0.86, 0.02, 0.2), 11);
  add(max(box(x, y, z - 0.1, 0.96, 0.96, 0.2, 0.1), -z), 0);
  if (dist() > 1.3) return dist() - 0.7;
  // The cloak burns down both sides and swells into a sleeve at each front corner.
  const w = noise(x * 3.4, v * 3.4, n * 3.4, 5), cloak = smin(tube(ax, v, n, [0.7, 0.5, -0.06, 0.2, 0.84, 0.1, 0.04, 0.24, 0.84, -0.4, 0.14, 0.26]), egg(ax - 0.66, v + 0.68, n - 0.2, 0.36, 0.36, 0.34), 0.2);
  add(cloak < 0.1 ? cloak - 0.03 * sin(v * 13 + 9 * w + 5 * ax) - 0.05 * (w - 0.5) : cloak, 8);
  const h = egg(x, v - 0.1, n - 0.14, 0.62, 0.66, 0.5);
  add(tube(ax, v, n, [0.6, 0.36, 0.22, 0.05, 0.66, 0.0, 0.3, 0.1, 0.46, -0.44, 0.42, 0.1, 0.0, -0.62, 0.44, 0.1]), 7);
  add(h, 2);
  if (v > 0.1) {
    for (const q of b7SageSpikes) add(limb(x, v, n, q[0], q[1], q[2], q[3], q[4], q[5], q[6], 0.012) - 0.012 * sin(atan2(x - q[0], n - q[2]) * 9), 1);
    const b = v - 0.44 + 0.2 * x * x;
    add(smax(h - 0.07, abs(b) - 0.15, 0.05), 9);
    if (n > 0.2 && abs(b) < 0.2) {
      raise(rect(x, b, 0.36, 0.13, 0.05), 0.045, 10);
      paint(min(abs(hypot(x - 0.02, b) - 0.065) - 0.026, line(x, b, -0.05, -0.05, -0.17, -0.08, 0.028), line(x, b, 0.06, 0.05, 0.17, 0.08, 0.028)), 5);
    }
  }
  if (n > 0.2) {
    const e = hypot(ax - 0.28, v - 0.06);
    raise(e - 0.135, 0.03, 3, 0.02);
    if (material() !== 1) { paint(abs(e - 0.13) - 0.022, 5); paint(min(line(ax, v, 0.21, 0.06, 0.35, 0.06, 0.02), line(ax, v, 0.28, -0.01, 0.28, 0.13, 0.02)), 5); }
    if (material() === 2) for (let i = 0; i < 3; i++) paint(line(ax, v, 0.34, -0.17 - 0.09 * i, 0.5 - 0.03 * i, -0.13 - 0.1 * i, 0.03), 5);
    melt(egg(x, v + 0.12, n - 0.64, 0.06, 0.07, 0.06), 0.05, 2);
    // Crossed fingers, the beads of the shirt below them.
    if (v < 0) {
      add(limb(x, v, n, 0.12, -0.22, 0.74, 0.18, -0.74, 0.62, 0.085, 0.12), 6);
      add(limb(x, v, n, 0.56, -0.24, 0.62, 0.06, -0.46, 0.78, 0.08, 0.1), 6);
      add(hypot(every(x, 4, 0.17), v + 0.9, n - 0.42) - 0.075, 5);
    }
  }
  return max(dist(), -z);
};

// Kakashi, half of him inside the blue ghost armour: on the left its ribbed teal body, plumed helmet and beaked face, on the
// right his white hair, head plate, red eye, mask and green vest, a ragged pale edge between the two.
const b7GhostPlumes = [[-0.5, 0.5, 0.1, -0.96, 0.72, 0.06, 0.2], [-0.6, 0.3, 0.12, -1.08, 0.46, 0.08, 0.18], [-0.66, 0.04, 0.12, -1.1, 0.1, 0.08, 0.17], [-0.3, 0.66, 0.06, -0.5, 1.02, 0.02, 0.22], [-0.06, 0.7, 0.06, -0.14, 1.1, 0.04, 0.22]];
const b7KakashiHair = [[0.16, 0.7, 0.08, 0.16, 1.16, 0.08, 0.2], [0.36, 0.68, 0.06, 0.46, 1.12, 0.06, 0.2], [0.54, 0.6, 0.0, 0.74, 0.96, 0.0, 0.18], [0.26, 0.66, 0.2, 0.32, 1.0, 0.3, 0.16], [0.62, 0.48, -0.04, 0.9, 0.7, -0.06, 0.15]];
const b7Kakashi = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, seam = 0.12 + 0.05 * sin(v * 11) + 0.1 * smooth(0.0, -0.5, v);
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.2, 0.94, 0.1, 0.18), -z, 0.04), x < seam ? 0 : 11);
  if (dist() > 1.3) return dist() - 0.7;
  if (material() === 0 && dist() < 0.06) { if (v < -0.1) swell(0.022 * sin((v + 0.2 * x) * 26)); if (x > -0.2) swell(0.03 * smooth(-0.2, 0.1, x)); }
  const h = egg(x - 0.06, v - 0.16, n - 0.16, 0.66, 0.68, 0.5);
  if (x < seam + 0.1) {
    add(max(h - 0.05, x - seam), 6);
    for (const q of b7GhostPlumes) add(limb(x, v, n, q[0], q[1], q[2], q[3], q[4], q[5], q[6], 0.015), 6);
    if (material() === 6 && dist() < 0.05) swell(-0.026 * smooth(0.4, 1, abs(sin((v - 0.45 * x) * 11))));
    if (n > 0.2) {
      // A heavy brow, the eye a slit below it, the beak and an open jaw.
      melt(limb(x, v, n, -0.5, 0.3, 0.5, 0.06, 0.14, 0.72, 0.09, 0.07), 0.05, 6);
      melt(tube(x, v, n, [0.06, 0.12, 0.7, 0.08, 0.04, -0.14, 0.78, 0.11, 0.06, -0.3, 0.68, 0.08]), 0.06, 0);
      carve(limb(x, v, n, -0.26, 0.08, 0.68, -0.08, 0.06, 0.72, 0.045), 0.02, 4);
      melt(egg(x + 0.26, v + 0.18, n - 0.52, 0.26, 0.17, 0.17), 0.06, 0);
      melt(egg(x + 0.1, v + 0.52, n - 0.5, 0.24, 0.13, 0.18), 0.05, 0);
      carve(limb(x, v, n, -0.22, -0.36, 0.66, 0.1, -0.38, 0.72, 0.045), 0.03, 4);
    }
  }
  if (x > -0.1) {
    add(max(h, seam - x), v > 0.0 + 0.2 * (0.6 - x) ? 2 : 7);
    for (const q of b7KakashiHair) add(limb(x, v, n, q[0], q[1], q[2], q[3], q[4], q[5], q[6], 0.015), 1);
    if (v > 0.2 && n > -0.2) {
      const b = v - 0.44 + 0.2 * x * x;
      add(max(h - 0.07, abs(b) - 0.16, seam - x), 9);
      if (n > 0.1) { raise(max(rect(x - 0.32, b, 0.22, 0.11, 0.04), seam - x), 0.04, 10); if (material() === 10) paint(abs(hypot(x - 0.24, b) - 0.06) - 0.025, 5); }
    }
    if (n > 0.2) {
      raise(max(disc(x - 0.36, v - 0.16, 0.17, 0.11), seam - x), 0.025, 3, 0.02);
      paint(hypot(x - 0.35, v - 0.16) - 0.085, 4);
    }
    // Vest: a rolled collar, and the pouch on the chest.
    add(tube(x, v, n, [0.7, 0.4, 0.14, 0.13, 0.76, 0.06, 0.26, 0.15, 0.7, -0.34, 0.4, 0.15]), 11);
    add(egg(x - 0.72, v + 0.58, n - 0.34, 0.27, 0.26, 0.24), 11);
    // The ragged edge of the ghost.
    add(tube(x, v, n, [0.16, -0.12, 0.6, 0.06, 0.34, -0.3, 0.6, 0.09, 0.2, -0.46, 0.6, 0.08, 0.4, -0.66, 0.46, 0.09, 0.3, -0.92, 0.32, 0.07]), 8);
  }
  return max(dist(), -z);
};

model('b59fa52a', 'D.Slime', 'Naruto’s serials', 'body hair skin eye iris mark brow collar flame band plate shirt', {
  iris: 'eye', brow: 'hair', collar: 'body', flame: 'body', band: 'body', plate: 'band', shirt: 'body',
}, slimeSasuke, { step: 0.6, defaults: { mark: '#1b1820' }, shapes: {
  sage: { map: b7Sage, of: (name, at) => at === 1 },
  ghost: { map: b7Kakashi, of: (name, at) => at === 3 },
  genin: { map: slimeGenin, of: (name) => name === 'Genin' },
  itachi: { map: slimeItachi, of: (name) => name === 'Uchiha Itachi' },
} });

// --- Gothcaps: Enlightened Lucifer ------------------------------------------------------------------------
// The sigil of Lucifer stands in the clear lid, and an ankh lies in the resin below it.

const enlightenedSide = [-0.54, 0.6, 0, -0.18, 0.18, -0.41, 0.28, -0.47, 0.41, -0.44, 0.48, -0.32];
const enlightenedAnkh = (x, w) => {
  const ax = abs(x), arm = max(abs(w + 0.03) - 0.05 - 0.13 * ax, ax - 0.35), stem = max(ax - 0.05 - 0.09 * clamp(-w / 0.62), w - 0.02, -0.64 - w);
  return min(arm, stem, abs(disc(x, w - 0.25, 0.15, 0.22)) - 0.052);
};

model('47d8eaef', 'Gothcaps', 'Enlightened Lucifer', 'body top deep line', { top: 'body', line: 'top', deep: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0.02, 1.12), 0);
  if (z > 0.8) {
    const w = y - 0.02, u = x / 0.93, q = w / 0.93, r = 0.03;
    paint(max(rect(x, w, 0.7, 0.7, 0.14), 1.02 - z), 1);
    if (z > 1.0) {
      paint(enlightenedAnkh(x, w), 2);
      let d = min(line(u, q, -0.54, 0.6, 0.54, 0.6, r), line(u, q, -0.54, 0.6, 0.36, 0.0, r), line(u, q, 0.54, 0.6, -0.36, 0.0, r));
      // The sides of the triangle cross, carry on down and curl up at the ends.
      for (let i = 0; i < 10; i += 2) d = min(d, line(u, q, enlightenedSide[i], enlightenedSide[i + 1], enlightenedSide[i + 2], enlightenedSide[i + 3], r), line(-u, q, enlightenedSide[i], enlightenedSide[i + 1], enlightenedSide[i + 2], enlightenedSide[i + 3], r));
      d = min(d, line(abs(u), q, 0.27, -0.23, 0, -0.63, r));
      raise(d, 0.022, 3, 0.01);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Miscellaneous --------------------------------------------------------------------------------
// A tall SA blank in clear resin. Its own stem and the little marks inside the shell show through the walls.

model('7e26b601', 'Gothcaps', 'Miscellaneous', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.13, 0.06, 1.34), 0);
  return dist();
}, { step: 0.8 });

// --- Panduuh Caps: PentaMerc, B-Stocks, Misc/Unreleased -----------------------------------------------------
// One mask for all three: two wide lenses in one long slot, a puckered bullet hole in one cheek
// and a cross-shaped patch with a cut through it on the other.

const bstocksMask = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.16, 0.26, 0.2), 0);
  if (n > 0) {
    const a = x + 0.52, b = v + 0.42, r = hypot(a, b);
    if (dist() < 0.06) {
      // Folds of cloth drawn in towards the hole.
      swell(-0.13 * smooth(0.17, 0.0, r) - 0.036 * smooth(0.36, 0.1, r) * smooth(0.55, 1, abs(sin(atan2(b, a) * 3.5 + 0.7))));
      swell(0.012 * (noise(x * 8, v * 8, 1, 4) - 0.5));
    }
    sink(rect(x, v - 0.4, 0.74, 0.19, 0.08), 0.16, 2, 0.04);
    add(box(abs(x) - 0.43, v - 0.4, n - 0.19, 0.28, 0.165, 0.06, 0.05), 1);
    // Nicks in the cloth above and below the slot.
    sink(min(line(x, v, 0.02, 0.6, 0.16, 0.76, 0.026), line(x, v, -0.05, 0.22, -0.22, 0.0, 0.026)), 0.06, 0, 0.03);
    const c = min(line(x, v, 0.35, -0.28, 0.52, -0.42, 0.062), line(x, v, 0.38, -0.6, 0.52, -0.42, 0.062), line(x, v, 0.6, -0.38, 0.74, -0.18, 0.062), line(x, v, 0.6, -0.38, 0.7, -0.6, 0.062));
    raise(c, 0.05, 3, 0.03);
    sink(line(x, v, 0.61, -0.04, 0.52, -0.7, 0.02), 0.09, 0, 0.03);
  }
  return dist();
};

model('2a7ccb61', 'Panduuh Caps', 'PentaMerc (collab with SodieCaps)', 'body eye bridge patch', { eye: 'body', bridge: 'body', patch: 'body' }, bstocksMask, { step: 0.7 });

model('d41f0abf', 'Panduuh Caps', 'B-Stocks', 'body eye bridge patch', { eye: 'body', bridge: 'body', patch: 'body' }, bstocksMask, { step: 0.7 });

// The odd one out is a plain key with a flat, square top.
const miscblankKey = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.06, 0.03, 1.1), 0);
  return dist();
};

// The prototypes, measured from their photos: a shorter slot, a wide puckered hole and an X with a cut through it.
// `eyes` says what looks out of the slot, `dirt` where black smears lie on the cloth.
const b5ProtoMask = (eyes, dirt) => (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.16, 0.26, 0.2), 0);
  if (n > 0) {
    const a = x + 0.54, b = v + 0.4, r = hypot(a, b);
    if (dist() < 0.06) {
      if (r < 0.42) {
        const k = abs(sin(atan2(b, a) * 3.5 + 0.7));
        swell(-0.12 * smooth(0.15, 0.0, r) - 0.05 * smooth(0.4, 0.12, r) * smooth(0.6, 1, k));
      }
      swell(0.012 * (noise(x * 8, v * 8, 1, 4) - 0.5));
      if (dirt === 1) paint(0.6 - noise(x * 2.6 + 3, v * 3.2, 2, 6) - 0.4 * (noise(x * 9, v * 7, 1, 4) - 0.5), 5);
      if (dirt === 2) { paint(disc(x - 0.02, v - 0.72, 0.44, 0.12) + 0.2 * (noise(x * 6, v * 6, 1, 4) - 0.5), 5); paint(disc(x - 0.12, v + 0.2, 0.09, 0.07), 5); }
      if (dirt === 3) { const q = hypot(x - 0.04, v + 0.22) + 0.12 * (noise(x * 5, v * 5, 1, 4) - 0.5); paint(abs(q - 0.24) - 0.075, 5); }
    }
    sink(rect(x, v - 0.4, 0.66, 0.2, 0.08), 0.16, 2, 0.04);
    const p = abs(x) - 0.37, q = v - 0.4, e = box(p, q, n - 0.19, 0.25, 0.175, 0.06, 0.05);
    add(e, 1);
    if (e < 0.04 && material() === 1) {
      const s = hypot(p, q);
      if (eyes === 'spiral') { const k = s / 0.125 - atan2(q, x < 0 ? x + 0.37 : x - 0.37) / 6.2832 + 9; paint(abs(k - floor(k) - 0.5) - 0.25, 4); }
      if (eyes === 'glow') paint(disc(p, q, 0.12, 0.1), 4);
      if (eyes === 'lid') paint(-0.02 - q, 5);
      if (eyes === 'rainbow') paint(-1, 6 + clamp(floor((0.175 - q) / 0.07), 0, 4));
      if (eyes === 'facet') paint(-1, 6 + (floor((x + q * 0.8 + 0.06) / 0.26) * 2 + floor((x - q * 0.8) / 0.26) + 30) % 5);
    }
    // Nicks in the cloth above and below the slot.
    sink(min(line(x, v, 0.0, 0.6, 0.1, 0.74, 0.026), line(x, v, -0.05, 0.2, -0.24, -0.04, 0.03)), 0.06, 0, 0.03);
    const cut = line(x, v, 0.54, -0.06, 0.47, -0.74, 0.024);
    raise(max(min(line(x, v, 0.32, -0.3, 0.62, -0.56, 0.07), line(x, v, 0.66, -0.2, 0.34, -0.6, 0.07)), 0.02 - cut), 0.05, 3, 0.03);
    if (eyes === 'rainbow' && material() === 3) paint(-1, x > 0.5 ? (v > -0.36 ? 6 : 8) : v > -0.42 ? 9 : 10);
    sink(cut, 0.1, 0, 0.03);
  }
  return dist();
};

model('23a59fee', 'Panduuh Caps', 'Misc/Unreleased', 'body eye bridge patch swirl lid r1 r2 r3 r4 r5', { eye: 'body', bridge: 'body', patch: 'body', swirl: 'eye', lid: 'bridge', r1: 'eye', r2: 'eye', r3: 'eye', r4: 'eye', r5: 'eye' }, b5ProtoMask(), { step: 0.7, shapes: {
  blank: { map: miscblankKey, of: (name) => name === 'Unnamed 2' },
  facet: { map: b5ProtoMask('facet'), of: (name, at) => at === 1 },
  spiral: { map: b5ProtoMask('spiral'), of: (name, at) => at === 6 || at === 7 || at === 10 || at === 11 },
  ghost: { map: b5ProtoMask('glow', 3), of: (name, at) => at === 9 },
  sooty: { map: b5ProtoMask('lid', 1), of: (name, at) => at === 13 },
  smeared: { map: b5ProtoMask('lid', 2), of: (name, at) => at === 14 },
  lids: { map: b5ProtoMask('lid'), of: (name, at) => at === 15 },
  rainbow: { map: b5ProtoMask('rainbow'), of: (name, at) => at === 17 },
} });

// --- IISUDAS STUDIO: DRAGON -----------------------------------------------------------------------------
// A young dragon's broad head: heavy-lidded eyes set wide apart, a blunt snout with small teeth outside the lip,
// four pointed fins down each side and a ribbed crest that arches over each eye.

const dragonEdge = (ax) => 0.36 + 0.24 * smooth(0.05, 0.4, ax) - 0.34 * smooth(0.6, 1.0, ax);
const DRAGON_CURL = [0.2, 1.04, 0.2, 0.88, 0.34, 0.8, 0.56, 0.8, 0.74, 0.88, 0.8, 1.0], DRAGON_CURL2 = [0.38, 1.02, 0.44, 0.94, 0.56, 0.94, 0.6, 1.02];
const dragonStroke = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };
const DRAGON_SCALES = [[0.96, 0.02, 0.045, 0.05], [0.87, -0.17, 0.045, 0.05], [0.97, -0.24, 0.045, 0.05], [0.8, -0.34, 0.06, 0.04]];

model('ec181e07', 'IISUDAS STUDIO', 'DRAGON', 'body crest curl fin eye nose tooth scale', { crest: 'body', curl: 'crest', fin: 'body', scale: 'body', nose: 'curl' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.2, 0.22, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Fins down the flanks, each running out to a point near the base.
  if (ax > 0.6) for (let i = 0; i < 4; i++) melt(limb(ax, y, z, 0.82, 0.62 - i * 0.36, 0.74 - i * 0.08, 1.1, 0.64 - i * 0.38, 0.28 - i * 0.02, 0.14, 0.035), 0.04, 3);
  if (n > -0.5) {
    melt(egg(x, v + 0.02, n - 0.12, 0.92, 0.84, 0.42), 0.12, 0);
    // Snout above, jaw below, and the long line of the mouth between them.
    melt(egg(x, v + 0.3, n - 0.42, 0.56, 0.27, 0.34), 0.2, 0);
    melt(egg(x, v + 0.72, n - 0.26, 0.72, 0.28, 0.34), 0.2, 0);
    const m = v + 0.54 - 0.14 * ax * ax;
    if (n > 0.1 && ax < 0.84) sink(abs(m) - 0.016, 0.06, 0, 0.03);
    if (dist() < 0.05 && m < 0) swell(0.018 * (noise(x * 12, v * 12, 1, 5) - 0.5));
    melt(egg(ax - 0.5, v - 0.05, n - 0.4, 0.37, 0.36, 0.22), 0.06, 0);
    add(egg(ax - 0.5, v - 0.04, n - 0.48, 0.3, 0.29, 0.22), 4);
    if (v > 0.1) {
      // The crest: ribs along the fringe, curls lying on top.
      const e = dragonEdge(ax) - v, rib = 0.022 * cos((ax + 0.3 * v) * 34) * smooth(-0.24, -0.08, e);
      add(smax(egg(x, v - 0.66, n - 0.04, 1.0, 0.54, 0.5), e - rib, 0.08) - rib * 0.6, 1);
      if (material() === 1 && v > 0.6) raise(min(dragonStroke(ax, v, DRAGON_CURL, 0.05), dragonStroke(ax, v, DRAGON_CURL2, 0.05)), 0.012, 2, 0.01);
    }
    if (dist() > 0.35) return max(dist() - 0.15, -z);
    if (n > 0.2) {
      raise(line(x, v, -0.09, -0.12, 0.09, -0.12, 0.034), 0.04, 5, 0.03);
      for (const t of [0.13, 0.38, 0.62]) if (abs(ax - t) < 0.2 && abs(v + 0.5) < 0.25) raise(disc(ax - t, v + 0.53 - 0.14 * t * t, 0.045, 0.06), 0.035, 6, 0.02);
    }
    for (const [a, b, c, d] of DRAGON_SCALES) if (abs(ax - a) < 0.2 && abs(v - b) < 0.2) raise(rect(ax - a, v - b, c, d, 0.03), 0.03, 7, 0.02);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f4f4f6', tooth: '#f4f4f6' } });

// --- IISUDAS STUDIO: RASCAL V2 ------------------------------------------------------------------------------
// The round-cheeked child without the hat: a heavy mop of hair with a long fringe over a square, dark hood with cat's ears,
// a small open mouth, a white collar and a bow.

const ANIYA_FRINGE = [[-0.6, 0.52, -0.78, -0.18, 0.13], [-0.44, 0.56, -0.54, 0.08, 0.14], [-0.24, 0.6, -0.34, 0.12, 0.14], [-0.06, 0.6, -0.12, -0.02, 0.13], [0.12, 0.6, 0.12, 0.1, 0.13], [0.3, 0.6, 0.3, 0.08, 0.14], [0.48, 0.56, 0.54, 0.14, 0.14], [0.62, 0.5, 0.84, -0.08, 0.12]];
const ANIYA_LOCKS = [[0.78, 0.3, 1.0, -0.1], [0.82, 0.05, 1.04, -0.42], [0.8, -0.2, 0.92, -0.72]];
const ANIYA_EAR = [0.44, 0.84, 0.76, 1.14, 0.94, 1.08, 0.98, 0.7];

model('725f3168', 'IISUDAS STUDIO', 'RASCAL V2', 'body face hair ear inner cup collar bow knot mouth', { ear: 'body', inner: 'cup', cup: 'hair', knot: 'bow', collar: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.12, 0, 0.95), n - 0.16, 0.08), 0);
  if (dist() > 1) return dist() - 0.8;
  if (n > -0.7) {
    if (v > 0.4) {
      const e = poly(ax, v, ANIYA_EAR);
      add(smax(e - 0.03, abs(n + 0.08) - 0.13, 0.06), 3);
      if (n > 0) paint(e + 0.08, 4);
    }
    add(smax(hypot(y - 0.1, z - 0.42) - 0.22, abs(ax - 0.98) - 0.09, 0.05), 5);
    if (v < -0.3) add(smax(egg(x, v + 0.62, n - 0.12, 0.84, 0.3, 0.2), -v - 0.86, 0.04), 6);
    // A wide face, broadest at the cheeks.
    add(egg(x, v + 0.18, n - 0.14, 0.76, 0.62, 0.54), 1);
    melt(egg(ax - 0.36, v + 0.34, n - 0.32, 0.36, 0.28, 0.3), 0.12, 1);
    // The mop, combed forwards from the crown.
    const hair = egg(x, v - 0.36, n - 0.04, 0.9, 0.7, 0.68);
    if (hair < 0.12) {
      const a = atan2(x, 1.05 - v), g = 0.028 * sin(a * 19 + 1.5 * sin(v * 4 + x * 3));
      add(smax(hair - g, 0.12 - v + 0.1 * ax, 0.1), 2);
    } else add(max(hair, 0.12 - v), 2);
    if (dist() > 0.55) return dist() - 0.35;
    if (n > -0.1) {
      for (const [a, b, c, d, r] of ANIYA_FRINGE) add(limb(x, v, n, a, b, 0.6 - 0.35 * a * a, c, d, 0.68 - 0.42 * c * c, r, 0.03), 2);
      for (const [a, b, c, d] of ANIYA_LOCKS) add(limb(ax, v, n, a, b, 0.3, c, d, 0.24, 0.17, 0.03), 2);
      add(limb(x, v, n, 0.05, 0.94, 0.4, 0.1, 1.14, 0.42, 0.1, 0.03), 2);
    }
    if (n > 0.2) {
      // The mouth is a small round pout.
      if (v < -0.2) sink(disc(x + 0.02, v + 0.47, 0.12, 0.08), 0.035, 9, 0.03);
    }
    if (v < -0.55) {
      add(egg(ax - 0.19, v + 0.88, n - 0.34, 0.17, 0.08 + 0.09 * clamp(ax * 2.6), 0.1), 7);
      add(box(x, v + 0.88, n - 0.4, 0.08, 0.09, 0.08, 0.04), 8);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { mouth: '#e08c88' } });

// --- IISUDAS STUDIO: DREAM HUNTER ----------------------------------------------------------------------------
// A sleeping woman in a wide embroidered hood hung with feathers and beads: a brow band with a round jewel, two dark braids,
// and a square block of plaited cord behind her.

const HUNTER_OPEN = [-0.2, 0.3, 0.12, 0.3, 0.32, 0.2, 0.44, 0.02, 0.58, -0.2, 0.86, -0.42, 0.9, -1.4, -0.2, -1.4];
const HUNTER_HOOD = [-0.2, 0.74, 0.2, 0.72, 0.44, 0.58, 0.66, 0.3, 0.86, 0.0, 1.06, -0.3, 0.88, -0.48, 0.5, -0.3, -0.2, 0.1];
const HUNTER_CORDS = 0.17;

model('aef2ed39', 'IISUDAS STUDIO', 'DREAM HUNTER', 'body hood band crown bead feather face hair tie brow gem dress', { band: 'hood', crown: 'band', bead: 'band', feather: 'bead', brow: 'band', tie: 'hood', dress: 'crown', gem: 'crown' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.14, 0, 1.12), n - 0.02, 0.1), 0);
  // Cords plaited in rows.
  if (dist() < 0.08) { const p = n > -0.15 ? v : z, q = n > -0.15 ? x : abs(x) > abs(y) ? y : x, r = floor(p / HUNTER_CORDS), t = p / HUNTER_CORDS - r - 0.5; swell(0.04 * sqrt(max(0, 1 - 3.6 * t * t)) * (0.55 + 0.45 * abs(sin((q + t * 0.12 * (r % 2 ? 1 : -1)) * 15 + r * 1.6))) - 0.03); }
  if (n > -0.35) {
    // Feathers, one at each shoulder of the hood.
    if (v > 0.4) {
      const p = (ax - 0.64) * 0.78 + (v - 0.8) * 0.62, q = (v - 0.8) * 0.78 - (ax - 0.64) * 0.62;
      add(smax(egg(p, q, n - 0.24, 0.36, 0.16, 0.12), -p - 0.3, 0.02), 5);
    }
    // The hood: a bell that flares out at the sides, with a rolled hem round the opening.
    const hole = poly(ax, v, HUNTER_OPEN), rise = egg(x, v + 0.05, n + 0.1, 1.14, 1.0, 0.68);
    add(smax(max(poly(ax, v, HUNTER_HOOD), 0.04 - hole), rise, 0.06), 1);
    if (material() === 1 && hole > 0.19) paint(-1, ax < 0.4 + 0.2 * (v - 0.5) ? 3 : 2);
    if (hole < 0.4) add(smax(hypot(hole - 0.09, rise + 0.02) - 0.11, -0.44 - v, 0.06), 1);
    if (v > 0.4) for (let i = -2; i <= 2; i++) add(egg(x - i * 0.17, v - 0.8 + 0.02 * i * i, n - 0.32, 0.1, 0.085, 0.11), 4);
    // Dress and collar, then the braids over them.
    if (v < -0.3) {
      add(egg(x, v + 0.86, n + 0.02, 0.64, 0.3, 0.26), 11);
      const w = every(v + 0.68, 4, 0.14);
      add(egg(ax - 0.6 - 0.04 * (v + 0.5), w, n - 0.2, 0.17, 0.11, 0.18), 7);
      if (material() === 7) paint(abs(v + 0.82) - 0.05, 8);
    }
    add(egg(x, v + 0.24, n - 0.06, 0.54, 0.52, 0.34), 7);
    // The face, tilted down a little, eyes closed.
    add(egg(x, v + 0.2, n - 0.2, 0.42, 0.46, 0.4), 6);
    melt(egg(x, v + 0.48, n - 0.27, 0.25, 0.22, 0.29), 0.14, 6);
    if (n > 0.2) {
      melt(egg(ax - 0.19, v + 0.07, n - 0.5, 0.13, 0.08, 0.07), 0.06, 6);
      melt(limb(x, v, n, 0, -0.04, 0.55, 0, -0.25, 0.62, 0.02, 0.05), 0.1, 6);
      melt(egg(x, v + 0.43, n - 0.54, 0.11, 0.055, 0.06), 0.04, 6);
      // Brow band and jewel.
      raise(max(abs(v - 0.13 - 0.12 * x * x) - 0.05, ax - 0.44), 0.04, 9, 0.03);
      add(egg(x, v - 0.15, n - 0.6, 0.115, 0.115, 0.05), 10);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { hair: '#201c20', gem: '#24262e' } });

// --- ProjectKey: Cat Skull --------------------------------------------------------------------------------
// A cat squeezing its own cheeks with both paws until its eyes shut. On one side the skin is gone:
// skull, teeth and a bony paw show from the brow down to the chin.

const CATSKULL_LID = [0.06, 0.45, -0.28, 0.5, -0.64, 0.39, -0.88, 0.14];
const catskullWindow = (x, v) => max(0.1 - x, -0.28 - 0.16 * (x - 0.1) - v, v - 0.92, x - 0.93);

model('183a49d6', 'ProjectKey', 'Cat Skull', 'body tip nose skull socket', { tip: 'body', nose: 'tip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, open = catskullWindow(x, v);
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.14, 0.16, 0.24), 0);
  if (n > -0.5) {
    // Ears at the back corners.
    if (v > 0.5) {
      pointEar(ax, y, z, 0.68, 0.44, 1.14, 0.36, 0.52, 0.32, 0, 1);
      paint(1.36 - z, 1);
    }
    melt(egg(x, v - 0.5, n - 0.12, 0.86, 0.46, 0.38), 0.12, 0);
    // Chest and the two arms coming up from the front corners.
    melt(egg(x, v + 0.62, n - 0.12, 0.8, 0.4, 0.26), 0.12, 0);
    if (open > 0 || n < 0) {
      add(egg(ax - 0.48, v - 0.02, n - 0.3, 0.5, 0.43, 0.32), 0);
      if (n > 0.1 && x < 0.1) for (let i = 0; i < 6; i += 2) sink(line(x, v, CATSKULL_LID[i], CATSKULL_LID[i + 1], CATSKULL_LID[i + 2], CATSKULL_LID[i + 3], 0.02), 0.07, 0, 0.04);
      melt(egg(x + 0.09, v - 0.2, n - 0.52, 0.15, 0.13, 0.14), 0.06, 0);
      melt(limb(x, v, n, -0.02, 0.62, 0.4, -0.02, 0.36, 0.56, 0.12, 0.08), 0.12, 0);
    }
    melt(limb(ax, v, n, 0.72, -0.86, 0.12, 0.45, -0.2, 0.5, 0.2, 0.12), 0.03, 0);
    if (n > 0) {
      const b = dist();
      // The skin stops in a clean step, and the bone lies just inside it.
      if (open < 0.04) {
        carve(max(open, -b - 0.1), 0.02, 4);
        const w = open - 0.01;
        const bone = (d) => add(max(d, w), 3);
        bone(egg(x - 0.2, v - 0.56, n - 0.1, 0.72, 0.46, 0.36));
        if (material() === 3) carve(egg(x - 0.47, v - 0.56, n - 0.48, 0.23, 0.15, 0.2), 0.05, 4);
        // Cheekbone, snout and jaw, with two long teeth hanging in front.
        bone(egg(x - 0.72, v - 0.24, n - 0.32, 0.26, 0.2, 0.26));
        bone(egg(x - 0.24, v - 0.24, n - 0.46, 0.2, 0.13, 0.2));
        bone(tube(x, v, n, [0.42, 0.14, 0.44, 0.07, 0.46, -0.06, 0.46, 0.07, 0.36, -0.22, 0.42, 0.055, 0.14, -0.24, 0.4, 0.05]));
        bone(min(limb(x, v, n, 0.18, 0.14, 0.54, 0.18, -0.08, 0.54, 0.055, 0.025), limb(x, v, n, 0.31, 0.12, 0.54, 0.31, -0.04, 0.54, 0.05, 0.025)));
        // A fist of small bones.
        bone(egg(x - 0.7, v + 0.13, n - 0.48, 0.2, 0.17, 0.2) - 0.02 * abs(sin((x - 0.68) * 20)) * abs(sin(v * 16)));
      }
      add(egg(x - 0.04, v - 0.35, n - 0.69, 0.11, 0.08, 0.08), 2);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { socket: '#2c2422' } });

// --- ProjectKey: Baby Skull ---------------------------------------------------------------------------------
// A big-eyed baby skull in frosted resin over a pair of crossed bones, on a square plinth cast in layers.

model('a52344db', 'ProjectKey', 'Baby Skull', 'body skull eye layer bone tip plate', { skull: 'body', layer: 'body', bone: 'skull', tip: 'bone', plate: 'bone' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.55, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Three layers, each a little smaller than the one below.
  add(box(x, y, z - 0.12, 1.0, 1.0, 0.14, 0.12), 0);
  add(box(x, y, z - 0.32, 0.95, 0.95, 0.1, 0.1), 3);
  add(box(x, y, z - 0.5, 0.9, 0.9, 0.1, 0.1), 0);
  add(box(x, y, z - 0.6, 0.8, 0.8, 0.12, 0.1), 6);
  if (z > 0.3) {
    const w = v - 0.16, h = n - 0.12;
    add(egg(x, w - 0.34, h - 0.16, 0.86, 0.6, 0.58), 1);
    melt(egg(ax - 0.42, w - 0.02, h - 0.3, 0.37, 0.28, 0.32), 0.14, 1);
    if (h > 0.1) {
      melt(hypot(hypot((ax - 0.43) * 1.15, w - 0.14) - 0.27, h - 0.56) - 0.05, 0.08, 1);
      carve(egg(ax - 0.43, w - 0.14, h - 0.68, 0.2, 0.24, 0.24), 0.04, 2);
      melt(egg(x, w, h - 0.64, 0.09, 0.07, 0.06), 0.05, 1);
      carve(egg(ax - 0.035, w + 0.03, h - 0.72, 0.022, 0.03, 0.05), 0.02, 1);
    }
    // Chin, then the bones lying on the plinth, a double knob at each end, the front ones hanging over the edge.
    add(min(limb(x, y, z, 0.6, -0.42, 0.86, -0.56, -0.9, 0.8, 0.085, 0.085), limb(-x, y, z, 0.6, -0.42, 0.86, -0.56, -0.9, 0.8, 0.085, 0.085)), 4);
    add(min(ball(ax - 0.74, y + 0.36, z - 0.9, 0.125), ball(ax - 0.62, y + 0.52, z - 0.9, 0.125)), 4);
    add(ball(x, y + 0.5, z - 0.92, 0.17), 1);
    add(min(ball(ax - 0.52, y + 1.0, z - 0.76, 0.13), ball(ax - 0.72, y + 0.9, z - 0.78, 0.125)), 5);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#2a292c' } });

// --- ProjectKey: Siren ------------------------------------------------------------------------------
// A horned skull cast in old metal, lying across the top of a clear key. The cage runs on down the sides: ribs over the
// front, a loop and a hanging drop on each flank, with the jaw left inside the resin.

const SIREN_SKULL = [0, 0.76, 0.68, 0.76, 0.7, 0.42, 0.6, 0.2, 0.6, -0.02, 0.4, -0.18, 0.3, -0.34, 0, -0.37];

model('38de736c', 'ProjectKey', 'Siren', 'body bone tooth jaw', { tooth: 'body', jaw: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const c = cap(x, y, z, 0.7, 0.06, 0, 0.94);
  if (c > 0.9) return c - 0.66;
  add(c, 0);
  if (c < 0.2 && z < 0.96) {
    const w = 1 - 0.32 * z;
    if (abs(y) > ax && y < 0) {
      // Ribs bend across the front, inside a heavy frame.
      const u = x / w;
      raise(abs(every(z - 0.47 + 0.14 * u * u - 0.05 * u, 4, 0.165)) - 0.042, 0.03, 1);
      raise(min(z - 0.11, 0.8 - ax / w, 0.83 - z), 0.055, 1, 0.05);
    } else if (ax >= abs(y)) {
      const u = y / w, p = (u - 0.24) * 0.96 + (z - 0.36) * 0.28, q = (z - 0.36) * 0.96 - (u - 0.24) * 0.28;
      raise(min(abs(disc(p, q, 0.5, 0.25)) - 0.065, z - 0.13, u + 0.76), 0.055, 1, 0.05);
      raise(limb(u, z, 0, -0.16, 0.92, 0, -0.38, 0.5, 0, 0.055, 0.11), 0.07, 1, 0.05);
    } else raise(z - 0.11, 0.055, 1);
  }
  if (z > 0.7) {
    // Front edge of the cage, its ends turned back along the sides.
    add(tube(ax, y, z, [0, -0.68, 0.94, 0.07, 0.66, -0.68, 0.94, 0.075, 0.71, -0.42, 0.95, 0.03]), 1);
    // Two rows of teeth in the resin under the upper jaw.
    const g = y + 0.49 - 0.3 * x * x;
    if (z < 1.1 && ax < 0.62) {
      paint(max(abs(g) - 0.13, 0.9 - z), 3);
      add(box(every(x, 7, 0.145), abs(g) - 0.06, z - 0.94, 0.05, 0.042, 0.035, 0.015), 2);
    }
    // The skull.
    const s = smax(poly(ax, y, SIREN_SKULL) - 0.04, abs(z - 0.95) - 0.13, 0.12);
    add(s, 1);
    melt(egg(x, y - 0.46, z - 0.98, 0.66, 0.38, 0.28), 0.14, 1);
    melt(tube(ax, y, z, [0.42, 0.46, 1.0, 0.27, 0.61, 0.62, 1.18, 0.18, 0.76, 0.74, 1.42, 0.025]), 0.12, 1);
    if (y < 0.5) {
      const e = disc((ax - 0.29) * 0.94 - (y - 0.06) * 0.34, (y - 0.06) * 0.94 + (ax - 0.29) * 0.34, 0.215, 0.23);
      melt(hypot(e - 0.03, z - 1.1) - 0.05, 0.05, 1);
      carve(max(e, 0.99 - z), 0.03, 0);
      melt(limb(x, y, z, 0, 0.24, 1.16, 0, 0.04, 1.14, 0.06, 0.03), 0.06, 1);
      carve(max(poly(ax, y + 0.15, [0, 0.15, 0.13, -0.07, 0.04, -0.11, 0, -0.09]), 0.98 - z), 0.02, 0);
      add(limb(x, y, z, 0.05, -0.25, 1.06, 0.01, -0.17, 1.05, 0.03, 0.035), 1);
    }
  }
  return dist();
}, { step: 0.6 });

// --- SM caps: Nina ------------------------------------------------------------------------------------------
// A round-faced pilot in a bear suit: goggles pushed up on the hood, a fringe that dips to a point, dots for brows,
// drops for eyes and a very small mouth.

model('be978858', 'SM caps', 'Nina', 'body face hair ear inner goggle lens eye pupil spark nose cheek', { inner: 'ear', pupil: 'eye', spark: 'pupil' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = smax(wedge(x, y, z, 0.94, 0.4, 1.18, 0.34, 0.36), hypot(x * 0.8, v * 0.74, (n + 0.5) * 0.45) - 0.91, 0.2);
  if (b > 0.7) return b - 0.5;
  add(b, 0);
  add(egg(ax - 0.86, v - 0.74, n + 0.02, 0.21, 0.21, 0.13), 3);
  add(egg(ax - 0.86, v - 0.73, n - 0.09, 0.11, 0.12, 0.05), 4);
  if (n > 0) {
    const f = disc(x, v + 0.12, 0.81, 0.74);
    // The face is let into the hood, with a soft lip round it.
    raise(abs(f - 0.07) - 0.045, 0.025, 0, 0.06);
    carve(max(f, -b - 0.035), 0.04, 1);
    melt(smax(f + 0.03, egg(x, v + 0.17, n - 0.02, 0.86, 0.8, 0.42), 0.03), 0.03, 1);
    const h = dist();
    const on = (d, up, m, k = 0.03) => add(smax(d, h - up, k), m);
    if (h < 0.3) {
      const line1 = 0.36 - 0.2 * clamp(1 - ax / 0.17) - 1.2 * max(0, ax - 0.24) ** 2;
      on(max(f - 0.035, (line1 - v) * 0.8), 0.05, 2, 0.05);
      const e = limb(ax, v, 0, 0.5, -0.03, 0, 0.29, -0.09, 0, 0.175, 0.06);
      on(e, 0.045, 7, 0.06);
      on(hypot(ax - 0.53, v - 0.0) - 0.105, 0.075, 8, 0.05);
      on(hypot(ax - 0.51, v - 0.045) - 0.04, 0.09, 9, 0.02);
      on(hypot(ax - 0.24, v - 0.13) - 0.07, 0.07, 2, 0.05);
      add(egg(x, v + 0.21, h, 0.095, 0.08, 0.085), 10);
      const m = line(ax, v, 0, -0.37, 0.1, -0.44, 0.022);
      if (m < 0) carve(max(m, -h - 0.03), 0.01, 10);
      const p = (ax - 0.5) * 0.76 - (v + 0.52) * 0.65, q = (v + 0.52) * 0.76 + (ax - 0.5) * 0.65;
      on(smax(disc(p, q, 0.15, 0.24), f + 0.01, 0.04), 0.03, 11, 0.04);
    }
  }
  if (v > 0.2) {
    // Goggles: two rounded frames joined with a dip under the bridge.
    const w = v - 0.76 + 0.05 * ax, g = smax(rect(ax - 0.31, w, 0.35, 0.25, 0.18), 0.1 - hypot(x, w + 0.32), 0.06), t = n - 0.2 + 0.16 * x * x;
    const l = rect(ax - 0.32, w, 0.205, 0.14, 0.09);
    if (g < 0.4) {
      add(smax(g, abs(t) - 0.17, 0.1), 5);
      carve(max(l, 0.1 - t), 0.03, 5);
      add(smax(l, abs(t - 0.07) - 0.07, 0.05), 6);
    }
  }
  return dist();
}, { step: 0.6 });

// --- SM caps: Onon ------------------------------------------------------------------------------------------
// A grinning ball of a head sat on a key that melts down its own sides: four colors of icing poured over its eyes, a
// candle on top and two short ribbed legs stuck out in front.

const ONON_GREEN = [[-0.66, -0.32, 0.095], [-0.46, -0.08, 0.09], [-0.27, 0.06, 0.08], [-0.06, -0.06, 0.105]];
const ONON_HOT = [[-0.24, 0.32, 0.09], [0.0, 0.26, 0.08], [0.26, 0.13, 0.085], [0.44, 0.27, 0.07], [0.66, 0.02, 0.09]];
const ONON_PINK = [[-0.62, 0.22, 0.1], [-0.38, 0.22, 0.11], [-0.12, 0.4, 0.1], [0.4, 0.5, 0.12], [0.66, 0.4, 0.1]];
const ONON_WHITE = [[-0.26, 0.68, 0.06], [-0.08, 0.62, 0.065], [0.1, 0.64, 0.06], [0.27, 0.69, 0.06]];

const ononIcing = (x, v, top, rows) => { let d = top - v; for (const [a, low, r] of rows) d = smin(d, line(x, v, a, top + 0.1, a, low + r, r), 0.07); return d; };

model('8ac0d568', 'SM caps', 'Onon', 'body coat face mouth tooth green hot pink white candle leg', { coat: 'body', leg: 'hot' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const c = cap(x, y, z, 0.76, 0.1, 0, 0.8);
  const Y = y - 0.08, Z = z - 0.98, v = Y * C + Z * S, n = Z * C - Y * S, e = egg(x, v, n, 0.74, 0.66, 0.62);
  if (min(c, e) > 0.7) return min(c, e) - 0.45;
  add(c, 0);
  if (c < 0.15) {
    // The coat runs down the sides in uneven tongues.
    const s = ax > abs(y) ? y + 3 : x;
    raise((0.42 + 0.13 * sin(s * 8.3 + 0.6) + 0.07 * sin(s * 15 + 2) - z) * 0.55, 0.05, 1, 0.05);
  }
  // Legs.
  const l = limb(ax, y, z, 0.38, -0.4, 0.84, 0.58, -0.76, 0.8, 0.12, 0.16);
  add(l < 0.05 ? l - 0.026 * sin((0.87 * y - 0.48 * ax) * 50) : l, 10);
  add(e, 2);
  if (e < 0.3) {
    // Icing, one pour over the other.
    if (n > -0.45) {
      add(smax(max(ononIcing(x, v, 0.2, ONON_GREEN), x - 0.1), e - 0.035, 0.05), 5);
      add(smax(ononIcing(x, v, 0.42, ONON_PINK), e - 0.065, 0.06), 7);
      add(smax(max(ononIcing(x, v, 0.38, ONON_HOT), -0.34 - x, v - 0.52 + 0.3 * x * x), e - 0.095, 0.06), 6);
    } else add(smax(0.36 - v, e - 0.065, 0.06), 7);
    add(smax(max(ononIcing(x, v, 0.7, ONON_WHITE), hypot(x, n - 0.08) - 0.34), e - 0.1, 0.05), 8);
    if (n > 0 && v < 0.2) {
      melt(egg(x - 0.12, v - 0.08, n - 0.58, 0.08, 0.075, 0.08), 0.05, 2);
      // The grin, up at both ends, more on the right.
      const u = x - 0.06, m = -0.25 + 0.42 * u * u + 0.1 * u, k = 0.165 * sqrt(max(0, 1 - (u * u) / 0.2));
      const o = max((abs(v - m) - k) * 0.75, abs(u) - 0.44);
      melt(smax(abs(o - 0.05) - 0.05, e - 0.05, 0.06), 0.04, 2);
      carve(max(o, -e - 0.1), 0.03, 3);
      if (o < 0.1) {
        const p = clamp(round(u / 0.135 - 0.5), -3, 2) + 0.5, q = clamp(round(u / 0.14), -2, 2);
        const a = p * 0.135, d = q * 0.14;
        add(egg(u - a, v - (-0.25 + 0.42 * a * a + 0.1 * a) - 0.075 + 0.05 * a * a, e + 0.02, 0.07, 0.075, 0.075), 4);
        add(egg(u - d, v - (-0.25 + 0.42 * d * d + 0.1 * d) + 0.075, e + 0.015, 0.073, 0.078, 0.08), 4);
      }
    }
  }
  // Candle.
  add(limb(x, v, n, -0.02, 0.62, 0.12, -0.02, 0.76, 0.12, 0.1, 0.1), 8);
  add(limb(x, v, n, -0.02, 0.84, 0.13, 0.0, 1.06, 0.18, 0.1, 0.02), 9);
  return dist();
}, { step: 0.6, defaults: { mouth: '#17222c' } });

// --- SM caps: Sticky rice -----------------------------------------------------------------------------------
// A cat all grin, flat on its belly round a plain key: a painted mask from nose to ears, curled brows, slit eyes, a paw at
// every corner and a crystal behind its ears.

const RICE_BROW = [0.09, 0.02, 0.52, 0.035, 0.13, 0.24, 0.5, 0.06, 0.28, 0.46, 0.44, 0.07, 0.52, 0.52, 0.34, 0.07, 0.78, 0.46, 0.2, 0.06, 0.93, 0.5, 0.12, 0.05, 0.98, 0.6, 0.1, 0.02];
const RICE_UNDER = [0.09, 0.03, 0.52, 0.04, 0.28, -0.03, 0.5, 0.05, 0.54, 0.03, 0.4, 0.05, 0.7, 0.2, 0.27, 0.05, 0.74, 0.44, 0.22, 0.04];
const RICE_MASK = [0, -0.02, 0.05, 0.0, 0.08, 0.24, 0.2, 0.46, 0.4, 0.62, 0.62, 0.66, 0.56, 0.86, 0.3, 0.8, 0.16, 0.56, 0, 0.5];
const RICE_FANGS = [[0.1, 0.13], [0.29, 0.15], [0.48, 0.15], [0.66, 0.12]], RICE_LOW = [[0, 0.12], [0.19, 0.14], [0.38, 0.14], [0.57, 0.12]];

model('e12d9b8b', 'SM caps', 'Sticky rice', 'body face paw mask brow ear eye pupil mouth tooth crystal pad', { face: 'body', paw: 'face', pad: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.08, 1.06, 0.12, 0.1);
  if (b > 0.9) return b - 0.65;
  add(b, 0);
  // Paws at the corners, striped.
  for (const [a, c, h] of [[0.93, -0.86, 0.24], [0.9, 0.62, 0.72]]) {
    const d = limb(ax, y, z, a - 0.2, c * 0.8, h, a + 0.01, c * 1.02, h - 0.02, 0.15, 0.17);
    if (d < dist()) add(d, sin((ax - a) * 17 + (y - c) * 7 + 0.9) > 0.1 ? 11 : 2);
  }
  if (n > -0.4) {
    const e = egg(x, v + 0.08, n - 0.02, 0.95, 0.88, 0.46), r = atan2(v + 0.08, ax);
    // Fur sticks out all round the cheeks.
    const f = smooth(0.34, 0.12, n) * smooth(0.5, 0.2, v) * smooth(0.35, 0.6, ax);
    add(e < 0.15 ? (e - 0.055 * f * abs(sin(r * 10 + 0.5 * sin(r * 5)))) * 0.85 : e - 0.06, 1);
    if (n > 0) {
      melt(egg(ax - 0.2, v + 0.12, n - 0.42, 0.26, 0.15, 0.14), 0.08, 1);
      melt(egg(ax - 0.62, v + 0.06, n - 0.3, 0.2, 0.18, 0.12), 0.08, 1);
      const h = dist();
      // The grin.
      const hi = -0.24 + 0.52 * x * x, lo = -0.71 + 0.98 * x * x, m = max(v - hi, lo - v) * 0.72;
      melt(smax(abs(m - 0.045) - 0.03, h - 0.04, 0.05), 0.03, 1);
      carve(max(m, -h - 0.025), 0.03, 8);
      if (m < 0.06 && h < 0.2) {
        for (const [a, l] of RICE_FANGS) { const c = -0.24 + 0.52 * a * a; add(limb(ax, v, h, a, c, -0.03, a * 0.99, c - l, -0.03, 0.05, 0.012), 9); }
        for (const [a, l] of RICE_LOW) { const c = -0.71 + 0.98 * a * a; add(limb(ax, v, h, a, c, -0.03, a * 0.97, c + l, -0.03, 0.05, 0.012), 9); }
      }
      // Eyes.
      const p = (ax - 0.42) * 0.96 + (v - 0.22) * 0.26, q = (v - 0.22) * 0.96 - (ax - 0.42) * 0.26;
      carve(egg(p, q, n - 0.54, 0.29, 0.28, 0.16), 0.05, 1);
      add(egg(p, q, n - 0.34, 0.265, 0.26, 0.15), 6);
      paint(max(disc(ax - 0.46 - 0.12 * (v - 0.2), v - 0.22, 0.062, 0.21), 0.3 - n), 7);
      add(tube(ax, v, n, RICE_BROW), 4);
      if (x < 0) add(tube(ax, v, n, RICE_UNDER), 4);
      add(smax(poly(ax, v, RICE_MASK) - 0.02, abs(n - 0.46 + 0.42 * abs(v - 0.05)) - 0.1, 0.06), 3);
      add(smax(max(disc(x, v - 0.72, 0.27, 0.2), -disc(x, v - 0.9, 0.23, 0.2)), abs(n - 0.24) - 0.1, 0.05), 4);
      add(limb(x, v, n, 0, 0.36, 0.4, 0, 0.52, 0.34, 0.045, 0.04), 9);
      add(egg(x, v + 0.03, n - 0.56, 0.12, 0.085, 0.09), 11);
      add(egg(ax - 0.06, v + 0.06, n - 0.55, 0.06, 0.05, 0.06), 11);
    }
  }
  if (v > 0.4) {
    // Ears, and the crystal between them.
    const p = poly(ax, v, [0.2, 0.6, 0.64, 0.6, 0.6, 1.18]);
    add(smax(p - 0.05, abs(n - 0.08) - 0.13, 0.08), 3);
    carve(max(p + 0.055, 0.12 - n), 0.03, 5);
    const g = hypot(x, n + 0.12), a = atan2(n + 0.12, x), k = cos(((a / (PI / 3)) - round(a / (PI / 3))) * (PI / 3));
    add(max(g * k - 0.17, g * k * 0.8 + (v - 1.12) * 0.6, 0.5 - v), 10);
  }
  return dist();
}, { step: 0.55, defaults: { pupil: '#14161c' } });

// --- Smyleey x Godmade: Junkee ----------------------------------------------------------------------------
// A small square pug: its glasses have slid down under its eyes, a cord hangs from each end, the ears are folded over the
// corners, and the tongue is out.

const JUNKEE_EAR = [0.6, 0.94, 0.94, 0.84, 1.02, 0.5, 0.86, 0.36, 0.7, 0.62];

model('d4bec33d', 'Smyleey x Godmade', 'Junkee', 'body jowl nose frame eye ear tongue rope hair mouth', { jowl: 'body', nose: 'jowl', rope: 'frame', hair: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.9, 0.2, 1.1, 0.32, 0.22);
  if (b > 0.7) return b - 0.52;
  add(b, 0);
  if (dist() < 0.06 && n < 0.25) swell(0.02 * (noise(x * 4 + y * 3, z * 5, y * 3, 5) - 0.5));
  // Ears folded down over the back corners.
  add(smax(poly(ax, v, JUNKEE_EAR) - 0.05, abs(n + 0.05) - 0.24, 0.12), 5);
  if (material() === 5 && dist() < 0.05) swell(-0.03 * clamp(1 - abs(ax - 0.93 - 0.25 * (v - 0.7)) / 0.03) * smooth(0.75, 0.6, v));
  // A lick of hair, swept to one side.
  if (v > 0.5) {
    const h = tube(x, v, n, [-0.16, 0.86, 0.14, 0.07, 0.02, 1.0, 0.1, 0.15, 0.22, 1.02, -0.04, 0.15, 0.42, 0.92, -0.16, 0.08]);
    if (h < 0.3) add((h - 0.03 * sin((v - 0.5 * x + 0.5 * n) * 40)) * 0.8, 8);
  }
  if (n > 0) {
    // Lids and forehead: two hoods of skin over the eyes.
    melt(tube(ax, v, b, [0.0, 0.52, 0.0, 0.07, 0.2, 0.6, 0.04, 0.08, 0.42, 0.62, 0.04, 0.08, 0.64, 0.46, 0.0, 0.07]), 0.08, 0);
    carve(egg(ax - 0.36, v - 0.4, b - 0.1, 0.25, 0.16, 0.12), 0.05, 0);
    add(egg(ax - 0.36, v - 0.38, b + 0.02, 0.19, 0.15, 0.14), 4);
    // Muzzle.
    melt(egg(x, v + 0.12, b - 0.02, 0.62, 0.26, 0.16), 0.1, 0);
    melt(egg(x, v + 0.66, b + 0.02, 0.66, 0.26, 0.13), 0.12, 0);
    const c = -0.24 + 0.5 * max(0, ax - 0.16) ** 2, s = max(abs(v - c) - 0.036, ax - 0.64);
    if (s < 0.06) carve(max(s, -b + 0.0), 0.05, 9);
    add(egg((ax - 0.24) * 0.95 + (v + 0.13) * 0.2, (v + 0.13) * 0.95 - (ax - 0.24) * 0.2, b - 0.14, 0.255, 0.145, 0.12), 1);
    if (material() === 1) sink(hypot(ax - 0.27 - 0.09 * clamp(round((ax - 0.27) / 0.09), -1, 1), v + 0.13 - 0.07 * clamp(round((v + 0.13) / 0.07), 0, 1)) - 0.02, 0.03, 1, 0.02);
    add(smax(poly(ax, v, [0, 0.12, 0.12, 0.12, 0.17, 0.04, 0.06, -0.04, 0.04, -0.14, 0, -0.16]) - 0.02, abs(b - 0.2) - 0.1, 0.06), 2);
    // Tongue, a drop with a crease.
    const t = limb(x + 0.02, v, b, 0, -0.48, 0.15, 0, -0.22, 0.2, 0.18, 0.06);
    add(smax(t, -0.64 - v + 0.6 * abs(x + 0.02), 0.04), 6);
    if (material() === 6) sink(max(abs(x + 0.02) - 0.012, -0.5 - v), 0.04, 6, 0.02);
    // Glasses.
    const w = v - 0.19, f = smax(rect(x, w, 0.88, 0.135, 0.03), 0.15 - hypot(x, (w + 0.17) * 1.2), 0.03);
    add(smax(f, abs(b - 0.13) - 0.1, 0.03), 3);
  }
  // Arms of the glasses run back along the sides and widen at the end.
  const g = rect(v - 0.19 + 0.05 * n, n + 0.12, lerp(0.055, 0.14, smooth(0.0, -0.4, n)), 0.42, 0.03);
  add(smax(g, abs(ax - 0.9) - 0.12, 0.03), 3);
  // Cords.
  const r = tube(ax, v, n, [0.86, 0.06, 0.32, 0.075, 0.9, -0.4, 0.3, 0.085, 0.9, -0.84, 0.28, 0.095, 0.72, -0.98, 0.3, 0.085]);
  if (r < 0.25) add((r - 0.018 * sin((v + 0.5 * ax) * 58)) * 0.85, 7);
  return dist();
}, { step: 0.6, defaults: { mouth: '#26241c' } });

// --- Smyleey x Godmade: Babeey ----------------------------------------------------------------------------
// An old boar with a heavy under-jaw: paint dripping from its brows over the eyes and down its cheeks, a rolled band on
// its head, a tag in one ear and a spotted scarf.

const BABEEY_SPOTS = [[-0.66, 0.2, 0.08], [-0.42, 0.31, 0.07], [-0.2, 0.24, 0.085], [0.0, 0.42, 0.07], [0.2, 0.34, 0.085], [0.42, 0.52, 0.075], [0.6, 0.45, 0.08]];

const BABEEY_EAR = [0.58, 0.96, 0.92, 0.88, 1.06, 0.4, 0.88, 0.26, 0.68, 0.6];

model('f9c4beef', 'Smyleey x Godmade', 'Babeey', 'body face jaw snout eye brow scar ear band tusk scarf spot', { face: 'body', jaw: 'body', scar: 'brow', spot: 'brow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.18, 1.1, 0.24, 0.22);
  if (b > 0.75) return b - 0.55;
  add(b, 0);
  paint(-0.5 - v + 0.2 * (0.3 - n), 1);
  if (n > -0.5) {
    // Loose skin pulled from the snout out to the corners.
    melt(egg(x, v - 0.02, n + 0.06, 0.98, 0.94, 0.42), 0.16, 1);
    if (n > 0) melt(limb(x, v, n, 0, 0.1, 0.3, 0, -0.3, 0.52, 0.32, 0.36), 0.16, 1);
    if (dist() < 0.07) swell(0.032 * sin((v - 0.95 * ax + 0.3 * ax * ax) * 15 + 0.7) * smooth(0.22, 0.42, ax) * smooth(-0.6, -0.4, v) * smooth(0.95, 0.4, v));
  }
  // The scarf, seen at the lower edge of the sides.
  const k = z - 0.36 - 0.26 * y;
  if (b < 0.2 && z < 0.8) {
    raise(max(abs(k) - 0.15, abs(y) * 0.8 - ax + 0.05, -0.8 - y), 0.07, 10, 0.06);
    if (material() === 10 && ax > 0.7) for (const [a, h, r] of BABEEY_SPOTS) paint(hypot(y - a, z - h) - r, 11);
  }
  // Ears bent down over the corners.
  add(smax(poly(ax, v, BABEEY_EAR) - 0.06, abs(n - 0.03) - 0.22, 0.12), 7);
  add(egg(x - 0.97, v - 0.26, n - 0.15, 0.11, 0.05, 0.1), 9);
  add(egg(x - 1.0, v - 0.19, n - 0.2, 0.09, 0.045, 0.08), 9);
  add(egg(x - 1.03, v - 0.22, n - 0.03, 0.09, 0.05, 0.09), 8);
  // A roll across the crown and a flat cap behind it.
  add(limb(ax, v, n, 0, 0.86, 0.16, 0.5, 0.84, 0.13, 0.125, 0.12), 8);
  add(smax(rect(x - 0.06, v - 0.95, 0.56, 0.2, 0.1), abs(n + 0.14) - 0.2, 0.1), 5);
  if (n > 0) {
    // Under-jaw, with a fang hanging over it on either side.
    carve(tube(ax, v, n, [0, -0.62, 0.6, 0.06, 0.44, -0.6, 0.5, 0.06, 0.9, -0.38, 0.26, 0.06]), 0.04, 2);
    add(tube(ax, v, n, [0, -0.84, 0.46, 0.215, 0.44, -0.8, 0.4, 0.215, 0.84, -0.58, 0.18, 0.18]) - 0.006 * sin(ax * 23), 2);
    add(tube(ax, v, n, [0.52, -0.6, 0.48, 0.085, 0.55, -0.72, 0.58, 0.07, 0.52, -0.88, 0.6, 0.02]), 9);
    // Snout: a short plug, two long slots in it.
    const p = disc(x, v + 0.26, 0.31, 0.27) + 0.03 * clamp(1 - ax / 0.06) * (v < -0.3 ? 1 : 0);
    add(smax(p, abs(n - 0.78) - 0.12, 0.08), 3);
    carve(limb(ax, v, n, 0.14, -0.38, 0.92, 0.08, -0.13, 0.92, 0.075, 0.055), 0.03, 6);
    // Eyes nearly shut under the paint.
    const h = dist();
    add(egg(ax - 0.4, v - 0.29, h + 0.02, 0.16, 0.13, 0.11), 4);
    add(smax(limb(ax, v, 0, 0.28, 0.44, 0, 0.52, 0.42, 0, 0.075, 0.14), h - 0.09, 0.09), 5);
    add(smax(limb(ax, v, 0, 0.56, 0.38, 0, 0.88, 0.0, 0, 0.09, 0.055), h - 0.045, 0.05), 5);
    add(smax(limb(ax, v, 0, 0.56, 0.06, 0, 0.72, -0.38, 0, 0.085, 0.045), h - 0.045, 0.05), 5);
    if (material() === 5) {
      paint(line(ax, v, 0.72, 0.2, 0.86, 0.02, 0.026), 6);
      paint(line(ax, v, 0.65, -0.14, 0.72, -0.36, 0.026), 6);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Smyleey x Godmade: Saetoon ---------------------------------------------------------------------------
// A hound with too much skin: folds hang from its cheeks to the bottom of the key round a dark, pitted muzzle, and a stroke
// of paint runs over the brow and down the nose.

model('c267d314', 'Smyleey x Godmade', 'Saetoon', 'body fold eye nose muzzle ear', { fold: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.18, 1.08, 0.26, 0.24);
  if (b > 0.75) return b - 0.55;
  add(b, 0);
  if (n > 0) {
    // A long nose, and the skin that hangs off it to either side.
    melt(limb(x, v, n, 0, 0.45, 0.2, 0, 0.0, 0.42, 0.24, 0.24), 0.2, 0);
    melt(tube(ax, v, n, [0.1, -0.16, 0.48, 0.13, 0.42, -0.28, 0.42, 0.14, 0.7, -0.62, 0.3, 0.13, 0.84, -0.98, 0.2, 0.13]), 0.12, 0);
  }
  if (dist() < 0.08) {
    // Folds: down the cheeks in front, straight down on the flanks.
    const t = n > 0.02 ? ax * 1.1 + 0.42 * v : 0.55 - y * 0.8 + 0.1 * z, k = smooth(0.42, 0.66, ax) * smooth(0.6, 0.1, v);
    const s = sin(t * 22 + 1.5 * sin(v * 3 + ax * 4));
    swell(0.021 * s * k);
    paint(max(0.72 - s, 0.55 - ax, v + 0.1 - 0.4 * noise(ax * 5, y * 6, 1, 3)), 1);
  }
  // Ears, small and folded square.
  add(smax(limb(ax, v, n, 0.74, 0.86, 0.02, 0.92, 0.68, 0.08, 0.19, 0.17), abs(n) - 0.17, 0.06), 5);
  carve(max(limb(ax, v, n, 0.86, 0.72, 0.24, 0.98, 0.56, 0.24, 0.08, 0.08)), 0.04, 5);
  if (n > 0) {
    // The muzzle.
    const m = smin(egg(x, v + 0.7, n - 0.2, 0.62, 0.4, 0.31), egg(x, v + 0.94, n - 0.14, 0.62, 0.2, 0.27), 0.05);
    if (m < dist() + 0.02) {
      add(m, 4);
      if (material() === 4 && dist() < 0.05) {
        const lip = -0.84 + 0.16 * x * x;
        let d = min(max(ax - 0.022, -0.56 - v), abs(v - lip) - 0.022);
        const i = floor(x * 11 + 40), j = floor(v * 11 + 40), h = noise(i * 3.7, j * 5.3, 1, 5), g = noise(i * 5.1, j * 2.9, 2, 5);
        if (h > 0.4 && ax > 0.07 && v > lip + 0.05) d = min(d, hypot(x * 11 + 40 - i - 0.3 - 0.4 * g, v * 11 + 40 - j - 0.3 - 0.4 * h) / 11 - 0.022);
        sink(d, 0.04, 4, 0.02);
      }
    }
    // Eyes, and the paint.
    carve(egg(ax - 0.4, v - 0.46, b - 0.1, 0.19, 0.22, 0.12), 0.06, 0);
    add(egg(ax - 0.4, v - 0.46, b, 0.145, 0.18, 0.11), 2);
    const h = dist();
    const a = x < 0 ? tube(ax, v, 0, [0, 0.62, 0, 0.09, 0.2, 0.72, 0, 0.07, 0.44, 0.72, 0, 0.075, 0.62, 0.56, 0, 0.05]) : tube(ax, v, 0, [0, 0.62, 0, 0.09, 0.2, 0.74, 0, 0.075, 0.42, 0.74, 0, 0.055]);
    const c = limb(x, v, 0, 0, 0.62, 0, 0, 0.1, 0, 0.05, 0.09);
    add(smax(min(a, c, disc(x - 0.24, v - 0.88, 0.12, 0.05)), h - 0.045, 0.05), 3);
    add(limb(ax, v, n, 0, 0.03, 0.62, 0.2, -0.09, 0.56, 0.14, 0.085), 3);
    carve(egg(ax - 0.12, v + 0.17, n - 0.64, 0.055, 0.03, 0.06), 0.02, 3);
  }
  return dist();
}, { step: 0.55 });

// --- Sublyme Keys: Keybop -------------------------------------------------------------------------------
// A warthog in a slotted visor: a clipped mohawk, ears flopped over at the tips, two tusks standing up beside the snout and
// a shaggy chin. One version has a ring through its nose.

/** With the ring the jaw is wider and squarer too. */
const keybop = (ringed) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.86, 0.2, 1.12, 0.24, 0.24);
  if (b > 0.85) return b - 0.62;
  add(b, 0);
  if (n > -0.3) melt(ringed ? box(x, v + 0.62, n - 0.06, 1.02, 0.4, 0.4, 0.28) : egg(x, v + 0.62, n - 0.1, 1.0, 0.4, 0.42), 0.16, 0);
  if (dist() < 0.06) {
    // Coarse hair, combed out and down from the snout.
    const r = n > 0 ? atan2(v + 0.15, ax) * 9 + hypot(ax, v) * 2 : (z - 0.4 * y) * 9;
    swell(0.05 * (noise(r * 1.3, hypot(ax, v) * 3, n * 2, 4) - 0.5));
  }
  // Ears.
  if (v > 0.2) {
    add(smax(tube(ax, v, n, [0.62, 0.8, -0.04, 0.17, 0.92, 0.96, -0.02, 0.19, 1.08, 0.82, 0.06, 0.13, 1.1, 0.62, 0.12, 0.07]), abs(n - 0.02 - 0.1 * smooth(0.8, 0.6, v)) - 0.12, 0.08), 4);
    carve(egg(ax - 0.92, v - 0.78, n - 0.16, 0.13, 0.12, 0.09), 0.06, 4);
    // Mohawk, a block of upright bristles.
    const h = rect(x, v - 1.06, 0.3 + 0.05 * (v - 1), 0.3, 0.05);
    if (h < 0.3) add((smax(h, abs(n + 0.02) - 0.2, 0.05) - 0.025 * sin(x * 52 + 2 * sin(v * 5))) * 0.8, 3);
  }
  if (n > 0) {
    // Lower lip and the gap above it.
    melt(tube(ax, v, n, [0, -0.46, 0.52, 0.11, 0.4, -0.45, 0.46, 0.11, 0.76, -0.34, 0.26, 0.09]), 0.07, 0);
    carve(egg(x, v + 0.32, n - 0.52, 0.56, 0.055, 0.14), 0.05, 7);
    // The visor.
    const w = v - 0.55 - 0.05 * x * x, f = rect(x, w, 0.8, 0.2, 0.06), t = n - 0.32 + 0.1 * x * x;
    add(smax(f, abs(t) - 0.13, 0.05), 1);
    carve(max(rect(ax - 0.4, w - 0.02, 0.175, 0.034, 0.02), 0.03 - t), 0.015, 2);
    // Snout: narrow above, two full lobes below.
    const s = smin(egg(x, v - 0.2, n - 0.5, 0.27, 0.25, 0.27), egg(ax - 0.17, v + 0.04, n - 0.54, 0.27, 0.26, 0.29), 0.14);
    add(s, 5);
    if (material() === 5) {
      if (dist() < 0.05) swell(-0.04 * clamp(1 - ax / 0.035) * (v > 0.1 || v < -0.1 ? 1 : 0));
      carve(egg((ax - 0.15) * 0.92 + (v - 0.03) * 0.38, (v - 0.03) * 0.92 - (ax - 0.15) * 0.38, n - 0.84, 0.06, 0.095, 0.15), 0.03, 7);
    }
    // Tusks, and one small tooth.
    add(tube(ax, v, n, [0.6, -0.42, 0.42, 0.105, 0.61, -0.1, 0.56, 0.1, 0.57, 0.24, 0.62, 0.035]), 6);
    add(limb(x, v, n, 0.83, -0.32, 0.26, 0.85, -0.05, 0.36, 0.07, 0.02), 6);
    if (ringed && v < 0.1) add(max(hypot(hypot(x * 0.9, v - 0.05) - 0.16, n - 0.86) - 0.038, v - 0.06), 8);
  }
  return dist();
};

model('ba836a69', 'Sublyme Keys', 'Keybop', 'body visor slit hair ear snout tusk nostril ring', { ear: 'body', snout: 'body', hair: 'visor' }, keybop(false), {
  step: 0.55, defaults: { slit: '#1a171c', nostril: '#3a2420', ring: '#f0b830' }, shapes: { ring: { map: keybop(true), of: (name) => name === 'Keybop OG' } },
});

// --- Sublyme Keys: Bigglesworth --------------------------------------------------------------------------
// A hairless cat looking out over the edge of the key with its head on one side: huge cupped ears, a wrinkled brow, sour
// green eyes and a pink nose over two fat whisker pads.

model('dffa5745', 'Sublyme Keys', 'Bigglesworth', 'body head ear eye pupil nose', { head: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v0 = y * C + Z * S, N0 = Z * C - y * S, X = (x * 0.995 + v0 * 0.09) / 1.07, v = (v0 * 0.995 - x * 0.09) / 1.07 + 0.03, n = N0 / 1.07, ax = abs(X);
  begin();
  const c = cap(x, y, z, 0.8, 0.14, 0, 0.78);
  add(c, 0);
  if (c > 0.12 && z < 0.1) return dist();
  // Loose skin round the neck.
  melt(egg(x, y + 0.02, z - 0.72, 0.78, 0.74, 0.4), 0.15, 0);
  if (dist() < 0.06) swell(0.028 * sin((ax * 0.8 + z * 0.4) * 19 + 2 * sin(y * 5)) * smooth(0.05, 0.3, z));
  const e = smin(egg(X, v - 0.16, n - 0.2, 0.78, 0.5, 0.46), egg(X, v + 0.14, n - 0.28, 0.68, 0.44, 0.42), 0.16);
  add(e, 1);
  // Ears.
  if (v > 0.1) {
    const p = poly(ax, v, [0.34, 0.52, 0.84, 0.22, 0.99, 0.91, 0.82, 0.96]);
    add(smax(p - 0.05, abs(n - 0.06 - 0.1 * (ax - 0.6)) - 0.13, 0.08), 1);
    carve(max(p + 0.05, 0.08 - n), 0.05, 2);
    melt(limb(ax, v, n, 0.4, 0.5, 0.2, 0.84, 0.24, 0.14, 0.1, 0.1), 0.08, 1);
  }
  if (n > 0.1) {
    // Creases up the brow, more of them round the eyes.
    if (dist() < 0.06 && material() === 1) {
      swell(-0.03 * smooth(0.4, 0.9, sin(X * 27 + 1.5 * sin(v * 9))) * smooth(0.42, 0.2, ax) * smooth(0.18, 0.34, v));
      swell(0.018 * sin((ax * 0.5 - v) * 34) * smooth(0.36, 0.55, ax) * smooth(0.12, -0.02, v));
    }
    const p = (ax - 0.4) * 0.97 + (v - 0.13) * 0.24, q = (v - 0.13) * 0.97 - (ax - 0.4) * 0.24;
    melt(limb(ax, v, n, 0.16, 0.24, 0.62, 0.68, 0.34, 0.42, 0.07, 0.07), 0.07, 1);
    melt(limb(ax, v, n, 0.24, -0.07, 0.62, 0.64, -0.03, 0.46, 0.05, 0.05), 0.08, 1);
    carve(egg(p, q, n - 0.74, 0.27, 0.16, 0.16), 0.04, 1);
    add(egg(p, q, n - 0.53, 0.24, 0.145, 0.15), 3);
    paint(max(disc(ax - 0.38, v - 0.13, 0.065, 0.09), 0.4 - n), 4);
    // Bridge, pads, chin.
    melt(limb(X, v, n, 0, 0.26, 0.56, 0, -0.06, 0.74, 0.12, 0.1), 0.1, 1);
    melt(egg(ax - 0.19, v + 0.31, n - 0.66, 0.235, 0.18, 0.22), 0.05, 1);
    melt(egg(X, v + 0.52, n - 0.56, 0.2, 0.12, 0.16), 0.05, 1);
    if (dist() < 0.05) sink(hypot(ax - 0.24 - 0.1 * clamp(round((ax - 0.24) / 0.1), -1, 1), v + 0.31 - 0.08 * clamp(round((v + 0.31) / 0.08), -1, 0)) - 0.018, 0.03, 1, 0.02);
    add(limb(X, v, n, 0, -0.02, 0.8, 0, -0.16, 0.86, 0.075, 0.06), 5);
    add(egg(ax - 0.07, v + 0.09, n - 0.83, 0.085, 0.06, 0.07), 5);
    add(limb(X, v, n, 0, -0.14, 0.85, 0, -0.26, 0.82, 0.035, 0.025), 5);
  }
  return dist();
}, { step: 0.55, defaults: { pupil: '#17181a' } });

// --- Sublyme Keys: Thocksteady ---------------------------------------------------------------------------
// A rhino spoiling for a fight: a split horn between two yellow eyes, a great slab of an upper lip, tongue out, odd teeth at the
// corners of its mouth.

model('336e47da', 'Sublyme Keys', 'Thocksteady', 'body eye pupil horn tongue tooth gold mouth', { gold: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.26, 1.14, 0.24, 0.28);
  if (b > 0.9) return b - 0.66;
  add(b, 0);
  // Ears turned out from the corners.
  if (v > 0.4) {
    add(tube(ax, v, n, [0.62, 0.78, 0.0, 0.16, 0.88, 0.86, 0.04, 0.15, 1.08, 0.94, 0.06, 0.04]), 0);
    carve(limb(ax, v, n, 0.8, 0.82, 0.2, 1.0, 0.89, 0.16, 0.085, 0.03), 0.05, 0);
  }
  if (n > -0.3) {
    melt(egg(ax - 0.52, v + 0.48, n - 0.08, 0.5, 0.46, 0.4), 0.12, 0);
    if (n > 0) {
      // Brows driven down to the horn.
      carve(egg(ax - 0.44, v - 0.36, n - 0.5, 0.28, 0.22, 0.2), 0.08, 0);
      add(egg(ax - 0.44, v - 0.35, n - 0.36, 0.225, 0.17, 0.15), 1);
      paint(max(hypot(ax - 0.42, v - 0.36) - 0.065, 0.3 - n), 2);
      melt(tube(ax, v, n, [0.14, 0.33, 0.56, 0.1, 0.38, 0.53, 0.5, 0.11, 0.76, 0.72, 0.24, 0.12]), 0.04, 0);
      melt(tube(ax, v, n, [0.2, 0.12, 0.5, 0.07, 0.46, 0.1, 0.42, 0.06, 0.72, 0.24, 0.24, 0.06]), 0.06, 0);
      // Mouth, tongue, chin.
      melt(tube(ax, v, n, [0, -0.98, 0.36, 0.13, 0.36, -0.92, 0.32, 0.13, 0.66, -0.7, 0.24, 0.12]), 0.08, 0);
      carve(egg(x, v + 0.68, n - 0.5, 0.6, 0.2, 0.24), 0.05, 7);
      add(egg(x, v + 0.8, n - 0.42, 0.38, 0.15, 0.17), 4);
      if (material() === 4) sink(abs(x) - 0.012, 0.03, 4, 0.02);
      // The lip.
      melt(egg(x, v + 0.29, n - 0.42, 0.68, 0.38, 0.41), 0.06, 0);
      melt(tube(ax, v, n, [0, -0.02, 0.66, 0.07, 0.24, -0.04, 0.62, 0.065, 0.46, -0.0, 0.46, 0.05]), 0.05, 0);
      carve(tube(ax, v, n, [0.3, -0.24, 0.87, 0.05, 0.44, -0.12, 0.79, 0.095, 0.54, -0.2, 0.68, 0.05]), 0.05, 7);
      // Horn, split at the foot.
      const h = limb(x, v, n, 0, 0.16, 0.72, 0, 0.92, 0.96, 0.26, 0.055);
      add(max(h < 0.08 ? h + 0.07 * smooth(0.75, 1, abs(cos(x * 21))) * smooth(0.55, 0.15, v) : h, -0.06 - v - 0.04 * abs(sin(x * 21))), 3);
      // Teeth.
      add(limb(x, v, n, 0.66, -0.56, 0.4, 0.68, -0.36, 0.52, 0.06, 0.03), 5);
      add(limb(x, v, n, 0.76, -0.36, 0.36, 0.86, -0.22, 0.46, 0.07, 0.045), 5);
      add(limb(x, v, n, -0.62, -0.6, 0.42, -0.62, -0.44, 0.54, 0.055, 0.03), 5);
      add(limb(x, v, n, -0.78, -0.42, 0.34, -0.8, -0.24, 0.42, 0.065, 0.05), 6);
    }
  }
  return dist();
}, { step: 0.55, defaults: { pupil: '#1a1512', mouth: '#15161b' } });

// --- Zy.cap: Lago V2 -----------------------------------------------------------------------------------
// The fox as a small machine: goggle eyes, a cut plate for a muzzle, two square lamps for cheeks, big fists with
// claws on the front corners, and a suit with piping round its foot and a strap over each flank.

const lagoPlate = [-0.2, 0.31, 0.2, 0.31, 0.43, 0.08, 0.34, -0.18, 0.12, -0.35, -0.12, -0.35, -0.34, -0.18, -0.43, 0.08];
const lagoNose = [-0.17, 0.13, -0.06, 0.13, 0, 0.06, 0.06, 0.13, 0.17, 0.13, 0.13, -0.04, 0.03, -0.17, -0.03, -0.17, -0.13, -0.04];

model('990a5f26', 'Zy.cap', 'Lago V2', 'body ring eye pupil inner muzzle edge nose cheek light claw band strap', { ring: 'body', inner: 'body', muzzle: 'body', edge: 'muzzle', nose: 'muzzle', cheek: 'muzzle', light: 'cheek', claw: 'eye', band: 'body', strap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.08, 0.3, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.6;
  paint(z - 0.17, 11);
  if (ax > 0.6) {
    paint(max(abs(y + 0.1) - 0.3 + 0.1 * z, z - 0.95), 12);
    sink(min(rect(y + 0.1, z - 0.34, 0.15, 0.03), rect(y + 0.1, z - 0.5, 0.15, 0.03)), 0.05, 12, 0.02);
  }
  // Ears: broad, soft at the tip, open to the front.
  if (v > 0.45) {
    const p = (ax - 0.62) * 0.96 - (v - 0.74) * 0.28, q = (v - 0.74) * 0.96 + (ax - 0.62) * 0.28, e = smax(abs(p) * 0.86 + q * 0.5 - 0.31, -q - 0.2, 0.05) + 0.55 * max(0, q - 0.28);
    melt(smax(e, abs(n - 0.18) - 0.14, 0.12), 0.06, 0);
    carve(smax(e + 0.11, 0.25 - n, 0.05), 0.03, 4);
  }
  melt(egg(x, v - 0.26, n - 0.04, 0.86, 0.64, 0.42), 0.12, 0);
  if (n > 0) {
    // Goggles.
    add(smax(disc(ax - 0.43, v - 0.42, 0.35), n - 0.5, 0.06), 1);
    add(egg(ax - 0.43, v - 0.42, n - 0.44, 0.24, 0.24, 0.17), 2);
    const p = ax - 0.42, q = v - 0.41;
    paint(max(disc(p, q, 0.195), 0.45 - n), 3);
    paint(max(disc((x < 0 ? x + 0.42 : x - 0.42) + 0.06, q - 0.08, 0.055), 0.45 - n), 2);
    // Two pips on the brow.
    add(egg(ax - 0.13, v - 0.84, n - 0.4, 0.09, 0.05, 0.06), 8);
    // Muzzle plate and nose.
    const m = poly(x, v + 0.05, lagoPlate) - 0.01, t = poly(x, v + 0.03, lagoNose);
    add(smax(m, n - 0.7 - 0.06 * v, 0.08), 5);
    if (m < 0 && n > 0.6) { paint(t - 0.05, 6); paint(t, 7); }
    // Lamps.
    const a = (ax - 0.68) * 0.97 + (v + 0.1) * 0.22, b = (v + 0.1) * 0.97 - (ax - 0.68) * 0.22;
    add(box(a, b, n - 0.46, 0.225, 0.195, 0.18, 0.08), 8);
    if (n > 0.55) paint(rect(a, b, 0.13, 0.1, 0.04), 9);
  }
  if (y < -0.2 && z < 0.95) {
    // Sleeves on the front corners, the fists above them.
    add(box(ax - 0.66, y + 0.68, z - 0.22, 0.37, 0.37, 0.24, 0.16), 0);
    if (ax > 0.25 && y < -0.4) paint(min(abs(z - 0.36) - 0.045, z - 0.13), 11);
    add(egg(ax - 0.68, y + 0.8, z - 0.54, 0.32, 0.3, 0.28), 0);
    for (const c of [0, 1, 2]) add(limb(ax, y, z, 0.53 + 0.14 * c, -0.72 + 0.02 * c, 0.78, 0.49 + 0.14 * c, -0.62, 0.87, 0.06, 0.035), 10);
    // The front of the suit: a panel drawn in at the waist, piped all round.
    if (ax < 0.5 && y < -0.5) {
      const h = abs(z - 0.42), w = 0.13 + 0.85 * h;
      paint(max(abs(ax - w) - 0.055, h - 0.34), 11);
      paint(disc(x, z - 0.02, 0.17, 0.12), 11);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f6f5f2', pupil: '#141318' } });

// --- Zy.cap: Pumskull ------------------------------------------------------------------------------------
// A picture in relief on a tall key: a bare thorny tree and a little fellow with a pumpkin for a head sitting under it,
// a full moon behind them, a bat, and a strip of ground along the front edge.

const pumTop = 1.12;
const pumWood = [
  [-0.42, -0.52, 0.04, 0.16, -0.38, -0.26, 0.05, 0.105, -0.24, -0.02, 0.05, 0.09, -0.3, 0.2, 0.05, 0.08, -0.14, 0.42, 0.05, 0.07, -0.08, 0.6, 0.04, 0.05, 0.06, 0.74, 0.0, 0.03],
  [-0.24, 0.3, 0.05, 0.06, -0.4, 0.44, 0.05, 0.045, -0.38, 0.7, 0.0, 0.03],
  [-0.28, 0.06, 0.05, 0.06, -0.5, 0.1, 0.05, 0.05, -0.6, 0.32, 0.02, 0.04, -0.72, 0.34, 0.0, 0.03],
  [-0.34, -0.16, 0.02, 0.06, -0.62, -0.14, 0.02, 0.015], [-0.4, -0.32, 0.02, 0.07, -0.66, -0.34, 0.02, 0.015], [-0.36, -0.44, 0.0, 0.09, -0.12, -0.5, 0.0, 0.05],
];
const pumStem = [0.2, 0.32, 0.12, 0.055, 0.12, 0.45, 0.12, 0.045, 0.0, 0.46, 0.12, 0.035, -0.03, 0.37, 0.12, 0.025];
const pumGrin = [-0.21, 0.02, -0.12, -0.05, -0.07, -0.01, -0.02, -0.07, 0.05, -0.03, 0.09, -0.07, 0.21, 0.03, 0.16, -0.12, 0.05, -0.18, 0.02, -0.14, -0.04, -0.18, -0.15, -0.12];
const zyBat = [-0.14, 0.02, -0.07, 0.075, -0.025, 0.02, 0.025, 0.02, 0.07, 0.075, 0.14, 0.02, 0.07, 0.015, 0.0, -0.05, -0.07, 0.015];

model('aabadf5f', 'Zy.cap', 'Pumskull', 'body moon tree ledge bat pump glow cloth', { moon: 'body', ledge: 'tree', bat: 'tree', pump: 'tree', cloth: 'glow' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.08, 0, pumTop), 0);
  if (z < 0.95) return dist();
  x *= 0.88; y *= 0.88;
  const h = z - pumTop;
  if (h > -0.1) { sink(rect(x, y - 0.05, 0.73, 0.71, 0.1), 0.04, 0, 0.02); paint(max(disc(x, y - 0.1, 0.62), abs(x) - 0.73), 1); }
  for (const w of pumWood) add(tube(x, y, h, w), 2);
  add(smax(poly(x - 0.42, y - 0.56, zyBat) - 0.015, abs(h) - 0.05, 0.02), 4);
  add(box(x, y + 0.62, h - 0.02, 0.71, 0.09, 0.1, 0.05), 3);
  // Body, arms and feet, then the ragged collar.
  add(egg(x - 0.24, y + 0.33, h - 0.04, 0.2, 0.2, 0.17), 5);
  add(limb(x, y, h, 0.12, -0.26, 0.08, 0.05, -0.44, 0.1, 0.065, 0.055), 5);
  add(limb(x, y, h, 0.38, -0.28, 0.06, 0.47, -0.42, 0.08, 0.075, 0.07), 5);
  add(ball(x - 0.05, y + 0.48, h - 0.1, 0.06), 7);
  add(egg(x - 0.24, y + 0.17, h - 0.12, 0.2, 0.075, 0.09) + 0.02 * sin(x * 50), 7);
  // The pumpkin.
  const p = (x - 0.22) * 0.97 + (y - 0.12) * 0.24, q = (y - 0.12) * 0.97 - (x - 0.22) * 0.24, u = p / 0.31;
  add(egg(p, q, h - 0.1, 0.32, 0.27, 0.22) + 0.018 * (1 - abs(cos(u * 5.2))), 5);
  if (h > 0.12) paint(min(poly(p, q, pumGrin), poly(abs(p) - 0.12, q, [-0.085, 0.045, 0.09, 0.14, 0.08, 0.03]), poly(p, q - 0.02, [-0.03, -0.01, 0.03, -0.01, 0, 0.045])) - 0.006, 6);
  add(tube(x, y, h, pumStem), 5);
  return dist();
}, { step: 0.7 });

// --- Zy.cap: Shadow Cat ----------------------------------------------------------------------------------
// The companion picture: a black cat with a tilted head and a curled tail in a graveyard, between a leaning cross, a
// headstone and some rocks, with the moon behind and a bat above.

const catTail = [0.36, -0.44, 0.06, 0.05, 0.5, -0.4, 0.07, 0.05, 0.57, -0.26, 0.08, 0.048, 0.52, -0.12, 0.08, 0.045, 0.42, -0.1, 0.08, 0.035];

model('1f4875c', 'Zy.cap', 'Shadow Cat', 'body moon cross rim stone ledge rock bat cat ear eye', { moon: 'body', rim: 'cross', stone: 'cross', rock: 'ledge', bat: 'cat', ear: 'eye' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.08, 0, pumTop), 0);
  if (z < 0.95) return dist();
  x *= 0.88; y *= 0.88;
  const h = z - pumTop;
  if (h > -0.1) { sink(rect(x, y - 0.05, 0.73, 0.71, 0.1), 0.04, 0, 0.02); paint(max(disc(x, y - 0.12, 0.62), abs(x) - 0.73), 1); }
  // The cross, bevelled, leaning to the left.
  const a = (x + 0.42) * 0.99 + (y - 0.2) * 0.1, b = (y - 0.2) * 0.99 - (x + 0.42) * 0.1, c = min(rect(a, b + 0.12, 0.085, 0.56), rect(a, b - 0.08, 0.25, 0.085));
  add(smax(c, abs(h) - 0.09, 0.02), 3);
  if (h > 0.07) paint(c + 0.035, 2);
  // Headstone and rocks.
  add(box(x + 0.12, y + 0.28, h - 0.02, 0.2, 0.24, 0.11, 0.06), 4);
  if (h > 0.08) sink(min(line(x, y, -0.2, -0.2, -0.04, -0.2, 0.025), line(x, y, -0.2, -0.3, -0.08, -0.3, 0.025)), 0.04, 2, 0.01);
  add(egg(x + 0.02, y + 0.48, h - 0.06, 0.12, 0.09, 0.1), 6);
  add(egg(x - 0.33, y + 0.5, h - 0.05, 0.19, 0.09, 0.1), 6);
  add(box(x, y + 0.62, h - 0.02, 0.71, 0.09, 0.1, 0.05), 5);
  add(smax(poly(x - 0.3, y - 0.62, zyBat) - 0.015, abs(h) - 0.05, 0.02), 7);
  // The cat: haunches, chest, front legs, tail.
  add(egg(x - 0.35, y + 0.37, h - 0.1, 0.12, 0.12, 0.13), 8);
  add(limb(x, y, h, 0.24, -0.1, 0.1, 0.33, -0.34, 0.1, 0.1, 0.1), 8);
  add(limb(x, y, h, 0.2, -0.16, 0.15, 0.2, -0.42, 0.16, 0.055, 0.045), 8);
  add(tube(x, y, h, catTail), 8);
  const p = (x - 0.1) * 0.94 + (y - 0.14) * 0.34, q = (y - 0.14) * 0.94 - (x - 0.1) * 0.34, ap = abs(p);
  if (q > 0) {
    const e = poly(ap, q, [0.05, 0.2, 0.28, 0.1, 0.27, 0.46]) - 0.02;
    add(smax(e, abs(h - 0.07) - 0.07, 0.04), 8);
    carve(max(e + 0.055, 0.1 - h), 0.02, 9);
  }
  melt(egg(p, q, h - 0.13, 0.3, 0.27, 0.22), 0.03, 8);
  add(egg(ap - 0.145, q - 0.04, h - 0.31, 0.085, 0.085, 0.055), 10);
  add(egg(p, q + 0.12, h - 0.31, 0.07, 0.065, 0.05), 10);
  return dist();
}, { step: 0.7 });

// --- 2Tcraft: Tobor (v2) ----------------------------------------------------------------------------------
// The robot again, on its back with its face to the ceiling: a round-cornered glass front in a thick rim, pricked ears
// with a disc in each, sleeves on the flanks and four stubby feet along the front.

const toborSmile = [[-0.42, -0.24], [-0.32, -0.35], [-0.2, -0.42], [-0.05, -0.44], [0.1, -0.43], [0.25, -0.38], [0.36, -0.28]];

model('82e0f502', '2Tcraft', 'Tobor (v2)', 'body rim dome disc foot ink white nose', { disc: 'rim', foot: 'rim', ink: 'rim' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.1, q = (ax ** 3.2 + abs(Y) ** 3.2) ** 0.3125;
  begin();
  add(max(smax(q - 0.84, abs(z - 0.42) - 0.42, 0.22), -z), 0);
  // Ears, sleeves, legs and feet.
  if (y > 0.4) {
    add(smax(poly(ax, y, [0.42, 0.72, 0.9, 0.5, 0.84, 1.1, 0.74, 1.12]) - 0.05, abs(z - 0.7) - 0.3, 0.12), 0);
    paint(max(disc(ax - 0.7, y - 0.85, 0.125), 0.9 - z), 3);
    add(slab(disc(ax - 0.72, y - 0.88, 0.13), z, 0.7, 1.04, 0.03), 3);
  }
  add(egg(ax - 0.88, y + 0.42, z - 0.46, 0.2, 0.42, 0.36), 0);
  add(box(ax - 1.03, y + 0.4, z - 0.52, 0.06, 0.12, 0.05, 0.03), 1);
  if (y < -0.4) {
    add(limb(ax, y, z, 0.38, -0.7, 0.42, 0.38, -0.95, 0.42, 0.2, 0.17), 0);
    add(min(box(ax - 0.38, y + 1.05, z - 0.4, 0.2, 0.13, 0.22, 0.11), box(ax - 0.8, y + 0.98, z - 0.3, 0.2, 0.14, 0.22, 0.11)), 4);
  }
  // Rim and glass.
  add(hypot(q - 0.82, z - 0.86) - 0.1, 1);
  add(egg(q, 0, z - 0.82, 0.8, 0.8, 0.38), 2);
  if (z > 0.85 && material() === 2) {
    // A wink, one wide eye, a carrot and a smile of coals.
    const p = x + 0.24, r = Y - 0.16;
    paint(max(abs(hypot(p / 1.15, r) - 0.17) - 0.035, -0.04 - r), 5);
    paint(disc(x - 0.24, Y - 0.27, 0.17, 0.18), 5);
    paint(disc(x - 0.27, Y - 0.21, 0.08), 6);
    paint(poly(x, Y, [-0.15, 0.0, -0.1, -0.15, 0.0, -0.13, 0.44, 0.03, 0.02, 0.05]) - 0.015, 7);
    for (const [a, b] of toborSmile) paint(disc(x - a, Y - b, 0.055), 5);
  }
  return dist();
}, { step: 0.7 });

// --- 2Tcraft: Things ----------------------------------------------------------------------------------------
// A handful of everyday things as keys: a traffic cone on its square foot, a chest with two drawers, the works of a
// cassette player under glass, and a bronze Dong Son drum with a star in the middle of its skin.

const thingsCone = (x, y, z) => {
  const r = hypot(x, y), t = clamp((z - 0.2) / 1.86), k = 0.17 + 0.44 * (1 - t) ** 1.25;
  begin();
  add(box(x, y, z - 0.14, 0.98, 0.98, 0.11, 0.09), 0);
  add(ring(x, y, z - 0.24, 0.6, 0.09), 0);
  add(smax((r - k) * 0.93, z - 2.06, 0.05), 0);
  add(smax((r - k - 0.025) * 0.93, abs(z - 1.16) - 0.27, 0.03), 1);
  carve(max(r - 0.085, 1.7 - z), 0.03, 0);
  return dist();
};

const thingsNotch = [-0.21, 0.4, -0.12, 0.2, 0.12, 0.2, 0.21, 0.4];

const thingsDrawer = (x, y, z) => {
  const Y = y - 0.02;
  begin();
  add(smax(cap(x, y, z, 0.95, 0.1, 0, 0.92), rect(x, y, 1, 1, 0.32), 0.12), 0);
  if (z < 0.6) return dist();
  carve(max(rect(x, Y, 0.72, 0.74, 0.12), 0.74 - z), 0.06, 0);
  const w = Y > 0 ? Y - 0.36 : Y + 0.36;
  add(slab(max(rect(x, w, 0.67, 0.335, 0.09), -poly(x, w - 0.03, thingsNotch)), z, 0.6, 0.94, 0.06), 2);
  add(limb(x, w, z, -0.23, 0.07, 0.96, 0.23, 0.07, 0.96, 0.075), 3);
  return dist();
};

const thingsTape = (x, y, z) => {
  const ax = abs(x), h = z - 0.95;
  begin();
  add(smax(cap(x, y, z, 0.96, 0.06, 0, 0.95), rect(x, y, 1, 1, 0.3), 0.08), 0);
  if (z < 0.7) return dist();
  carve(max(rect(x, y - 0.06, 0.82, 0.74, 0.22), 0.84 - z), 0.03, 4);
  // Two reels, one fuller than the other, the tape led up past the corner posts.
  const L = x < -0.06, a = L ? x + 0.45 : x - 0.4, b = L ? y + 0.02 : y - 0.0, r = hypot(a, b), R = L ? 0.33 : 0.41;
  add(slab(r - R, z, 0.7, 0.9, 0.02), 5);
  add(slab(L ? line(x, y, -0.76, 0.04, -0.74, 0.58, 0.02) : line(x, y, 0.8, 0.08, 0.76, 0.58, 0.02), z, 0.7, 0.9, 0.01), 5);
  add(slab(r - 0.155, z, 0.7, 0.96, 0.03), 6);
  carve(max(r - 0.075 - 0.025 * cos(6 * atan2(b, a)), 0.84 - z), 0.015, 9);
  // The head block, with its keys and a screw.
  add(slab(poly(x, y, [-0.56, 0.92, 0.56, 0.92, 0.46, 0.44, -0.46, 0.44]) - 0.02, z, 0.6, 1.14, 0.04), 0);
  add(box(ax - 0.24, y - 0.68, z - 1.14, 0.15, 0.085, 0.06, 0.03), 7);
  add(ball(ax - 0.43, y - 0.84, z - 1.14, 0.095), 7);
  add(egg(x, y - 0.54, z - 1.14, 0.06, 0.06, 0.05), 8);
  add(egg(ax - 0.8, y - 0.64, h, 0.08, 0.08, 0.06), 8);
  add(egg(ax - 0.8, y + 0.8, h, 0.08, 0.08, 0.06), 8);
  return dist();
};

const thingsDrum = (x, y, z) => {
  const r = hypot(x, y), a = atan2(y, x), q = square(x, y);
  begin();
  // Foot, waist, shoulder and skin.
  add(smax((lerp(q, r, clamp(z * 1.4)) - 0.7 - 0.26 * (1 - clamp(z / 0.62)) ** 1.8) * 0.8, max(z - 1.0, -z), 0.04), 0);
  add(egg(x, y, z - 1.17, 1.06, 1.06, 0.31), 0);
  add(smax(r - 1.02, abs(z - 1.38) - 0.08, 0.06), 0);
  // Four handles.
  const k = a + 1.05, s = k - PI / 2 * round(k / (PI / 2)), u = r * cos(s), w = r * sin(s);
  add(max(abs(hypot((u - 0.86) / 0.95, z - 0.78) - 0.24) * 0.9 - 0.055, abs(w) - 0.11), 0);
  if (dist() > 0.05) return dist();
  if (z > 1.4) {
    // Star, rings, a ring of birds and beads round the edge.
    const star = r - 0.14 - 0.17 * abs(((a * 12) / (2 * PI) + 20) % 1 - 0.5) * 2;
    if (r < 0.34) swell(star < 0 ? 0.045 : -0.02);
    else if (r < 0.88) swell(0.035 * max(0, 1 - 18 * min(abs(r - 0.37), abs(r - 0.6), abs(r - 0.66), abs(r - 0.86))) + ((r > 0.42 && r < 0.56) || (r > 0.7 && r < 0.82) ? 0.05 * (noise(x * 7, y * 7, 1, 5) - 0.5) : 0));
    else swell(0.01 * sin(a * 36));
  } else if (z > 0.94) swell(0.013 * sin(a * 36 + (z > 1.2 ? 6 : -6) * z * 6) * (abs(z - 1.2) > 0.03 ? 1 : 0));
  else if (z > 0.16 && z < 0.66) { const f = (a * 16) / (2 * PI) + 20, c = floor(f) & 1; swell(c ? 0.035 * sin(24 * z + 12 * abs((f % 1) - 0.5)) : 0.06 * (noise(a * 8, z * 9, 2, 7) - 0.45)); }
  return dist();
};

model('e514548d', '2Tcraft', 'Things', 'body band drawer handle window reel hub button screw hole', { band: 'body', drawer: 'body', handle: 'drawer', window: 'body', reel: 'body', hub: 'button', button: 'body', screw: 'reel', hole: 'window' }, thingsCone, { step: 0.7, shapes: {
  drawer: { map: thingsDrawer, of: (name) => ['Magic Girl Drawer', 'Noel Drawer', 'Black Drawer'].includes(name) },
  tape: { map: thingsTape, of: (name) => ['Black Cassette Player', 'Gray Cassette Player'].includes(name) },
  drum: { map: thingsDrum, of: (name) => ['Copper Dong Son Drum', 'Gold Dong Son Drum'].includes(name) },
} });

// --- 2Tcraft: Food keycap ------------------------------------------------------------------------------------
// A pudding turned out of a fluted mould: fourteen round ribs that run over the shoulder to a shallow dish on top.

model('4a3f9676', '2Tcraft', 'Food keycap', 'body top', { top: 'body' }, (x, y, z) => {
  const r = hypot(x, y), f = abs(sin(atan2(y, x) * 7 + 0.4)), t = clamp(z / 1.28);
  begin();
  const R = 1.06 - 0.34 * t ** 1.3 - 0.09 * (1 - f) - 0.1 * (1 - clamp(z / 0.14)) ** 2;
  add(smax(smax((r - R) * 0.86, z - 1.22 + 0.07 * (1 - f) * smooth(0.3, 0.6, r), 0.24), -z, 0.05), 0);
  carve(egg(x, y, z - 1.25, 0.47, 0.47, 0.15), 0.04, 0);
  paint(0.84 + 0.04 * f - z, 1);
  return dist();
}, { step: 0.75 });

// --- Bad Habit Caps: Blankey -----------------------------------------------------------------------------------
// A plain blank with arms: a hand comes round from either flank to hold on, over a lopsided black grin with a
// round lump in its low corner. Two hemp leaves are pressed into the face.

const blankeyLeaf = (x, y, k) => {
  let d = 9;
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.62, s = sin(a), c = cos(a), l = (1 - 0.16 * abs(i)) * 0.5, p = x * c - y * s, q = x * s + y * c - l;
    d = min(d, disc(p, q, 0.125, l));
  }
  return min(d, line(x, y, 0, 0, 0.06, -0.38, 0.03)) * k;
};

model('494d3452', 'Bad Habit Caps', 'Blankey', 'body leaf grin lump hand sleeve', { leaf: 'body', lump: 'grin', sleeve: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.88, 0.05, 0, 1.12), 0);
  // Arms round the flanks.
  add(tube(x, y, z, [-0.86, 0.34, 0.46, 0.17, -1.02, 0.18, 0.72, 0.17, -0.96, 0.1, 0.96, 0.2]), 5);
  add(tube(x, y, z, [0.86, 0.1, 0.44, 0.17, 1.02, -0.02, 0.72, 0.17, 0.97, -0.1, 0.96, 0.19]), 5);
  if (z < 0.8) return dist();
  if (z > 1.0) {
    const g = min(blankeyLeaf((x - 0.28) / 0.66, (y - 0.2) / 0.66, 0.66), blankeyLeaf((x + 0.36) / 0.38, (y + 0.0) / 0.38, 0.38));
    sink(g, 0.03, 1, 0.02);
  }
  // The grin runs up from the lump to the right hand.
  const w = disc(x + 0.12, y - 0.42, 0.98, 1.06);
  sink(max(w, 0.86 - hypot(x + 0.14, (y - 0.6) * 0.98), -0.55 - x, x - 0.75, y + 0.02), 0.12, 2, 0.06);
  add(egg(x + 0.5, y + 0.52, z - 1.1, 0.27, 0.23, 0.17), 3);
  if (material() === 3) carve(ring(x + 0.62, y + 0.4, z - 1.26, 0.18, 0.02), 0.03, 3);
  // Hands: fat mittens lying on the edge.
  add(limb(x, y, z, -0.86, 0.08, 1.1, -0.68, 0.26, 1.16, 0.2, 0.2), 4);
  add(limb(x, y, z, 0.7, -0.2, 1.15, 0.88, -0.02, 1.1, 0.19, 0.2), 4);
  return dist();
}, { step: 0.7 });

// --- Bad Habit Caps: Boo ---------------------------------------------------------------------------------------
// A one-eyed head on a stone sill: a polished dome with an evil eye in it, held by a frame of hewn blocks. Below, a ring in
// the nose, a curved lip and a row of teeth between two round stone barrels; a plate with a sun on each flank.

model('5b3f9067', 'Bad Habit Caps', 'Boo', 'body dome deep white iris pupil frame barrel blue tooth plate relief', { deep: 'dome', white: 'dome', iris: 'deep', frame: 'body', barrel: 'frame', blue: 'deep', tooth: 'white', plate: 'blue', relief: 'plate' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(box(x, y - 0.05, z - 0.4, 0.86, 0.86, 0.42, 0.1), 0);
  // The dome, longer than wide, the eye looking out over the sill.
  add(egg(x, y - 0.02, z - 1.0, 0.8, 0.9, 0.82), 1);
  if (material() === 1 && y < 0) {
    const e = hypot(x + 0.04, y + 0.6, z - 1.54);
    paint(e - 0.52, 2); paint(e - 0.35, 3); paint(e - 0.22, 4); paint(e - 0.12, 5);
  }
  // A shell behind it.
  add(max(egg(x, y - 0.12, z - 0.86, 0.9, 0.88, 0.84), abs(y - 0.5) - 0.12), 6);
  add(max(egg(x, y - 0.12, z - 0.86, 0.86, 0.86, 0.8), 0.6 - y), 8);
  // The frame: three blocks across the front, more climbing the sides.
  const f = min(box(x, y + 0.86, z - 1.0, 1.0, 0.15, 0.14, 0.03), box(ax - 0.86, y + 0.4, z - 1.02, 0.17, 0.42, 0.2, 0.03), box(ax - 0.8, y - 0.26, z - 1.12, 0.17, 0.32, 0.26, 0.05));
  add(f, 6);
  if (y < -0.8 && z > 0.8 && z < 1.2 && material() === 6) carve(abs(ax - 0.36) - 0.015, 0.03, 6);
  if (f < 0.05) swell(0.035 * (noise(x * 4, y * 4, z * 4, 3) - 0.5));
  if (y < -0.4 && z < 0.95) {
    // Barrels.
    const r = hypot(ax - 0.72, z - 0.27);
    add(smax(r - 0.25, abs(y + 0.86) - 0.3, 0.05), 7);
    carve(max(r - 0.12, y + 0.95), 0.03, 5);
    // Nose ring, lip, teeth and jaw.
    add(max(hypot(hypot(x, z - 0.79) - 0.14, y + 1.03) - 0.055, z - 0.8), 4);
    const m = hypot(x, (z - 0.98) * 0.94);
    add(max(hypot(m - 0.5, y + 0.98) - 0.07, z - 0.84), 8);
    if (ax < 0.45 && z < 0.5) {
      const t = every(x, 4, 0.19);
      add(box(t, y + 1.0, z - 0.34, 0.083, 0.1, 0.13, 0.03), 9);
      add(box(x, y + 1.0, z - 0.1, 0.43, 0.14, 0.1, 0.04), 8);
    }
  }
  if (ax > 0.7 && z < 1.05) {
    // The plate on the flank, and the braid between it and the barrel.
    add(box(ax - 0.96, y - 0.32, z - 0.46, 0.11, 0.46, 0.42, 0.06), 10);
    if (ax > 0.98) {
      const p = y - 0.32, q = z - 0.52, s = max(abs(p), abs(q));
      raise(min(hypot(p, q) - 0.11, abs(hypot(p, q) - 0.2) - 0.03, max(abs(s - 0.35) - 0.04, 0.12 - max(p, -q))), 0.04, 11, 0.02);
    }
    add(box(ax - 0.86, y + 0.34, z - 0.42, 0.1, 0.24, 0.26, 0.05), 8);
    if (material() === 8 && dist() < 0.05) swell(0.03 * sin(24 * z) * sin(24 * y));
    add(box(ax - 0.9, y + 0.16, z - 0.42, 0.1, 0.06, 0.28, 0.04), 9);
  }
  return dist();
}, { step: 0.65 });

// --- Bad Habit Caps: The Graduate v2 -----------------------------------------------------------------------------
// The bear in his letterman jacket: a big smooth head tipped back, small ears low on its shoulders, tall white eyes that
// lean together, a small nose on a wide muzzle, and round the foot a jacket with a rolled collar, buttons, a tie and a B.

const graduateB = [[-0.07, -0.11, -0.07, 0.11], [-0.07, 0.11, 0.05, 0.09], [0.06, 0.08, 0.05, 0.02], [-0.07, 0.0, 0.05, 0.0], [0.07, -0.02, 0.07, -0.09], [-0.07, -0.11, 0.06, -0.1]];

model('50172133', 'Bad Habit Caps', 'The Graduate v2', 'body jacket ear white irisL irisR dotL dotR nose muzzle collar button', { jacket: 'body', ear: 'muzzle', irisR: 'irisL', dotL: 'irisL', dotR: 'dotL', nose: 'body', collar: 'nose', button: 'white' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.86, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.88, 0.12, 0, 0.6), 1);
  // The head.
  add(egg(x, v - 0.02, n + 0.02, 0.88 - 0.08 * v, 0.9, 0.74) * 0.95, 0);
  add(egg(ax - 0.72, v - 0.72, n - 0.02, 0.21, 0.21, 0.13), 0);
  add(egg(ax - 0.72, v - 0.72, n - 0.1, 0.145, 0.145, 0.09), 2);
  if (n > 0.2) {
    const a = ax - 0.41, b = v - 0.2, p = a * 0.94 + b * 0.34, q = b * 0.94 - a * 0.34, L = x < 0, e = disc(p, q, 0.215, 0.37);
    if (e < 0.1) {
      raise(e, 0.035, 3, 0.03);
      const s = disc(p, q - 0.04, 0.14, 0.26);
      paint(s, L ? 4 : 5);
      paint(s + 0.05, L ? 6 : 7);
    }
    add(egg(x / (1 - 0.35 * (v + 0.3)), v + 0.3, n - 0.58, 0.42, 0.33, 0.24) * 0.85, 9);
    add(egg(x, v + 0.05, n - 0.78, 0.14, 0.11, 0.1), 8);
  }
  if (z < 0.75) {
    // Rolled collar and hem.
    const s = square(x, y), k = atan2(y, x);
    add(hypot(s - 0.83, z - 0.6) - 0.085 - 0.018 * sin(k * 20), 10);
    add(smax(s - 1.04, abs(z - 0.06) - 0.06, 0.03), 10);
    if (y < -0.7) {
      const h = z - 0.32;
      add(egg(x, y + 0.96, z - 0.32, 0.085 + 0.1 * (0.35 - z), 0.07, 0.21), 11);
      for (const [a, b] of [[-0.27, 0.1], [-0.27, -0.1], [0.27, 0.1], [0.27, -0.1]]) add(egg(x - a, y + 0.94, h - b, 0.07, 0.06, 0.07), 11);
      let d = 9;
      for (const [a, b, c, e] of graduateB) d = min(d, line((x - 0.62) / 1.3, h / 1.3, a, b, c, e, 0.03) * 1.3);
      raise(d, 0.04, 10, 0.02);
    }
  }
  return dist();
}, { step: 0.65 });
