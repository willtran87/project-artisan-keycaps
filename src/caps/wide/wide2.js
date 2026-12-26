// What sculpts look like on wide keys, modelled by eye from archive photos. See wide.js for how these work.

import {
  add, begin, box, carve, clamp, coil, dist, line, melt, paint, rect, scales, smax, smin,
  smooth, swell,
} from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { count, long, nth, wide, which } from './wide.js';

const { PI, abs, atan2, cos, floor, max, min, round, sin, sqrt } = Math;

// --- One long body: the dragons and the snake below are laid along curves with this ---
// A curve goes from head to tail through points [x, y, z, radius, …]. What dips under the surface is
// lost in the resin, so that one body shows as a row of loops.

// The shapes of sdf.js without hypot(), which is slow: a space bar full of flowers takes half the time.
const wyrmLen = (x, y, z = 0) => sqrt(x * x + y * y + z * z);
const wyrmBall = (x, y, z, r) => sqrt(x * x + y * y + z * z) - r;
const wyrmEgg = (x, y, z, a, b, c) => {
  const p = x / a, q = y / b, n = z / c, k = sqrt(p * p + q * q + n * n);
  if (k < 1e-4) return -min(a, b, c);
  const u = p / a, v = q / b, w = n / c;
  return (k * (k - 1)) / sqrt(u * u + v * v + w * w);
};
const wyrmLimb = (x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const px = x - ax, py = y - ay, pz = z - az, dx = bx - ax, dy = by - ay, dz = bz - az;
  const t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz)), ex = px - dx * t, ey = py - dy * t, ez = pz - dz * t;
  return sqrt(ex * ex + ey * ey + ez * ez) - r1 - (r2 - r1) * t;
};
const wyrmTube = (x, y, z, v) => {
  let d = 1e9;
  for (let i = 0; i < v.length - 4; i += 4) d = min(d, wyrmLimb(x, y, z, v[i], v[i + 1], v[i + 2], v[i + 4], v[i + 5], v[i + 6], v[i + 3], v[i + 7]));
  return d;
};

let wyrmS = 0, wyrmV = 0, wyrmH = 0, wyrmR = 0, wyrmK = 1;

/** Smooths the points and notes how far along each lies. A belly shows `from` some way on. The mane grows on `side`: 1 left of the way it goes, -1 right. */
const wyrmPath = (v, side = 1, from = -1, n = 4) => {
  const k = v.length / 4, at = (i, c) => v[4 * clamp(i, 0, k - 1) + c], p = [], lo = [9, 9, 9], hi = [-9, -9, -9];
  let long = 0;
  for (let i = 0; i < k - 1; i++) {
    for (let j = 0; j < (i === k - 2 ? n + 1 : n); j++) {
      const t = j / n, q = [0, 1, 2, 3].map((c) => {
        const a = at(i - 1, c), b = at(i, c), e = at(i + 1, c), f = at(i + 2, c);
        return 0.5 * (2 * b + (e - a) * t + (2 * a - 5 * b + 4 * e - f) * t * t + (3 * b - a - 3 * e + f) * t * t * t);
      }), o = p.length - 5;
      if (o >= 0) long += wyrmLen(q[0] - p[o], q[1] - p[o + 1], q[2] - p[o + 2]);
      for (let c = 0; c < 3; c++) { lo[c] = min(lo[c], q[c] - q[3] - 0.12); hi[c] = max(hi[c], q[c] + q[3] + 0.12); }
      p.push(...q, long);
    }
  }
  // A ball round every stretch, to pass over what is far away.
  const balls = [];
  for (let i = 0; i < p.length - 5; i += 5 * n) {
    const j = min(p.length - 5, i + 5 * n), m = [0, 1, 2].map((c) => (p[i + c] + p[j + c]) / 2);
    let R = 0;
    for (let k = i; k <= j; k += 5) R = max(R, wyrmLen(p[k] - m[0], p[k + 1] - m[1], p[k + 2] - m[2]) + p[k + 3]);
    balls.push(...m, R);
  }
  return { p: new Float64Array(p), n: 5 * n, balls: new Float64Array(balls), side, long, from, mid: lo.map((a, c) => (a + hi[c]) / 2), size: lo.map((a, c) => (hi[c] - a) / 2) };
};

/** How far the body is, or `best` if it is farther than that. Leaves behind how far along that is, how far to the mane's side, how high, and how thick. */
const wyrmAt = (x, y, z, { p, n, balls, side }, best) => {
  let at = -1, T = 0;
  for (let b = 0, i = 0; b < balls.length; b += 4, i += n) {
    const u = x - balls[b], v = y - balls[b + 1], w = z - balls[b + 2], R = balls[b + 3] + best;
    if (R < 0 || u * u + v * v + w * w > R * R) continue;
    for (let j = i; j < i + n; j += 5) {
      const ax = p[j], ay = p[j + 1], az = p[j + 2], r = p[j + 3], dx = p[j + 5] - ax, dy = p[j + 6] - ay, dz = p[j + 7] - az, px = x - ax, py = y - ay, pz = z - az;
      const k = (px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz), t = k < 0 ? 0 : k > 1 ? 1 : k, ex = px - dx * t, ey = py - dy * t, ez = pz - dz * t;
      const d = sqrt(ex * ex + ey * ey + ez * ez) - r - (p[j + 8] - r) * t;
      if (d < best) { best = d; at = j; T = k; }
    }
  }
  if (at >= 0) {
    const t = clamp(T), dx = p[at + 5] - p[at], dy = p[at + 6] - p[at + 1], ex = x - p[at] - dx * t, ey = y - p[at + 1] - dy * t;
    wyrmR = p[at + 3] + (p[at + 8] - p[at + 3]) * t;
    wyrmH = z - p[at + 2] - (p[at + 7] - p[at + 2]) * t;
    wyrmS = p[at + 4] + (p[at + 9] - p[at + 4]) * ((T < 0 && at === 0) || (T > 1 && at === p.length - 10) ? T : t);
    wyrmV = (side * (ey * dx - ex * dy)) / (sqrt(dx * dx + dy * dy) + 1e-6);
  }
  return best;
};

/** The body with its scales (diamonds if it has no mane), a ribbed belly on one side and a mane of small flames on the other. */
const wyrmBody = (x, y, z, P, body, mane, belly = -1, flame = 1, gap = 0.27) => {
  const far = box(x - P.mid[0], y - P.mid[1], z - P.mid[2], P.size[0], P.size[1], P.size[2]);
  if (far > 0.15) { add(far, body); return; }
  // Farther off than the scene already is, it makes no difference.
  const reach = min(0.6, dist() + 0.2), d = wyrmAt(x, y, z, P, reach), s = wyrmS, v = wyrmV, h = wyrmH, r = wyrmR;
  if (d >= reach || d > 0.3) { add(d - 0.17, body); return; }
  const a = d > 0.1 ? 0 : atan2(h, v);
  if (d > 0.1) add(d - 0.05, body);
  else if (belly >= 0 && a > 1.95 && s > P.from) add(d - 0.022 * sin(s * 42), belly);
  else if (mane < 0) add(d - 0.03 * (abs(sin(a * r * 15 + s * 15)) + abs(sin(a * r * 15 - s * 15)) - 1.1), body);
  else add(d - (0.02 + 0.13 * r) * scales(a * r, s, 0.16, 0.12 + 0.12 * r) + 0.03, body);
  if (mane < 0) return;
  const i = round(s / gap);
  for (let j = i - 1; j <= i; j++) {
    if (j < 0 || j * gap > P.long - 0.1) continue;
    const w = j & 1 ? 0.85 : 1.15;
    add(wyrmLimb(s - j * gap, v, h, 0, r * 0.6, r * 0.7, gap * 1.15, r * 0.9 + 0.12 * w * flame, r * 0.6, 0.05 + r * 0.26, 0.03) * 0.9, mane);
  }
};

/**
 * Sorts things by where they are along a wide cap, so that no place has to ask about more than what is near.
 * A thing is [x, how far it reaches to either side, draw(x, y, z)]. Whoever uses this returns at most 0.3 from the scene.
 */
const wyrmRow = (h, things) => {
  const n = floor((h + 0.3) / 0.2) + 1, near = Array.from({ length: n }, (_, i) => {
    const a = i * 0.4 - h - 0.3;
    return things.filter(([x, r]) => x + r > a - 0.3 && x - r < a + 0.7).map((t) => t[2]);
  });
  return (x, y, z) => { for (const draw of near[clamp(floor((x + h + 0.3) / 0.4), 0, n - 1)]) draw(x, y, z); };
};

const wyrmPut = (d, m) => add(d * wyrmK, m);
/** Locks of the mane: the way they point, their length, and how high they lie. */
const wyrmLocks = [[1.6, 0.42, -0.02], [2.05, 0.6, 0.04], [2.45, 0.74, 0.1], [2.85, 0.8, 0.14]].map(([a, l, n]) => [cos(a), sin(a), l, n]);

/** A dragon's head from above, muzzle in the direction `turn`: mats are face, mane, horn, eye. */
const wyrmHead = (x, y, z, [cx, cy, cz, turn, K], [face, mane, horn, eye]) => {
  const X = x - cx, Y = y - cy, c = cos(turn), s = sin(turn), p = (X * c + Y * s) / K, q = (Y * c - X * s) / K, n = (z - cz) / K, b = abs(q);
  const far = wyrmLen(p + 0.1, q, n) - 0.86;
  if (far > 0.12) { add(far * K, mane); return; }
  wyrmK = K;
  // Mane first, streaming back in locks, a longer one in the middle.
  for (const [lx, ly, l, up] of wyrmLocks) {
    const w = q > 0 ? l : l * 0.94;
    wyrmPut(wyrmLimb(p, b, n, lx * 0.1 - 0.1, ly * 0.12, up - 0.02, lx * w, ly * w + 0.03 * sin(p * 14), up - 0.02, 0.14, 0.04), mane);
  }
  wyrmPut(wyrmLimb(p, q, n, -0.16, 0, 0.1, -0.72, 0.05, 0.12, 0.14, 0.04), mane);
  if (p < -0.75) return;
  // Skull, a long muzzle with a round nose, cheeks.
  wyrmPut(wyrmEgg(p - 0.02, q, n - 0.05, 0.24, 0.19, 0.19), face);
  wyrmPut(wyrmLimb(p, q, n, 0.1, 0, 0.04, 0.38, 0, 0.0, 0.16, 0.12), face);
  wyrmPut(wyrmEgg(p - 0.44, b - 0.06, n - 0.02, 0.1, 0.1, 0.11), face);
  wyrmPut(wyrmLimb(p, b, n, 0.42, 0.08, -0.08, 0.02, 0.2, -0.1, 0.06, 0.08), mane);
  if (p > 0.4) carve(wyrmBall(p - 0.49, b - 0.055, n - 0.09, 0.032) * K, 0.02, mane);
  // Eyes under brows that sweep up and back.
  wyrmPut(wyrmBall(p - 0.19, b - 0.125, n - 0.14, 0.075), eye);
  wyrmPut(wyrmLimb(p, b, n, 0.12, 0.07, 0.22, -0.04, 0.2, 0.22, 0.03, 0.05), mane);
  // Antlers with one prong each.
  wyrmPut(wyrmLimb(p, b, n, -0.02, 0.09, 0.2, -0.26, 0.2, 0.32, 0.075, 0.065), horn);
  wyrmPut(wyrmLimb(p, b, n, -0.26, 0.2, 0.32, -0.62, 0.24, 0.32, 0.065, 0.035), horn);
  wyrmPut(wyrmLimb(p, b, n, -0.26, 0.2, 0.32, -0.42, 0.42, 0.3, 0.06, 0.035), horn);
};

const wyrmFlames = [[-0.62, 0.24, 0.1], [-0.28, 0.36, 0.12], [0.06, 0.42, 0.13], [0.4, 0.34, 0.12], [0.8, 0.22, 0.1]];
/** The tuft at the end of a tail: flames that fan out from (cx, cy) in the direction `turn`. */
const wyrmTuft = (x, y, z, [cx, cy, cz, turn, K], m) => {
  const X = x - cx, Y = y - cy, c = cos(turn), s = sin(turn), p = (X * c + Y * s) / K, q = (Y * c - X * s) / K, n = (z - cz) / K;
  const far = wyrmLen(p - 0.3, q, n) - 0.62;
  if (far > 0.12) { add(far * K, m); return; }
  const w = q + 0.09 * sin(p * 8 - 0.6) - 0.2 * p * p;
  for (const [a, l, r] of wyrmFlames) {
    const c1 = cos(a), s1 = sin(a), e = p * c1 + w * s1, g = w * c1 - p * s1;
    add(wyrmEgg(e - l, g, n - 0.03 + 0.04 * abs(a), l + 0.03, r * (1 - 0.4 * clamp(e)), 0.11) * K * 0.75 + 0.009 * sin(g * 42), m);
  }
};

/** A foreleg from (ax, ay) to a paw at (bx, by), its toes spread in the direction `turn`. */
const wyrmClaw = (x, y, z, [ax, ay, bx, by, cz, turn, K], m, nail) => {
  const far = wyrmLen(x - (ax + bx) / 2, y - (ay + by) / 2, z - cz) - wyrmLen(ax - bx, ay - by) / 2 - 0.45 * K;
  if (far > 0.12) { add(far, m); return; }
  add(wyrmLimb(x, y, z, ax, ay, cz - 0.08, bx, by, cz, 0.12 * K, 0.11 * K), m);
  const c = cos(turn), s = sin(turn), p = ((x - bx) * c + (y - by) * s) / K, q = ((y - by) * c - (x - bx) * s) / K, n = (z - cz) / K;
  for (let i = -1; i <= 1; i++) {
    add(wyrmLimb(p, q, n, 0.02, i * 0.08, 0.03, 0.2, i * 0.17, 0.05, 0.075, 0.065) * K, m);
    add(wyrmLimb(p, q, n, 0.22, i * 0.18, 0.05, 0.38, i * 0.23, -0.02, 0.05, 0.018) * K, nail);
  }
};

/** From places on the top face, 0…1 from left to right and front to back, to the scene. Third number: height over the face. */
const wyrmLay = (h, high, r) => ({
  path: (side, pts, k = 1) => {
    const v = [];
    for (let i = 0; i < pts.length; i += 2) {
      const end = i === 0 || i === pts.length - 2;
      const over = max(0, abs(2 * pts[i + 1] - 1) - 0.94);
      v.push((2 * pts[i] - 1) * (h - 0.26), clamp(2 * pts[i + 1] - 1, -1.1, 1.06) * 0.72 + 0.03, high - (end ? 0.24 : 0.02) - 1.8 * over, r * k * (end ? 0.86 : 1));
    }
    return wyrmPath(v, side);
  },
  at: (u, v, up, ...rest) => [(2 * u - 1) * (h - 0.26), (2 * v - 1) * 0.72 + 0.03, high + up, ...rest],
  claw: (a, b, c, d, up, ...rest) => [(2 * a - 1) * (h - 0.26), (2 * b - 1) * 0.72 + 0.03, (2 * c - 1) * (h - 0.26), (2 * d - 1) * 0.72 + 0.03, high + up, ...rest],
});

// --- Jelly Key: Dragons of Eden, Ethereal Runes ---
// One dragon half sunk in a clear key, every width posed differently: on Enter the head is at the left and
// the tail curls up at the right, on the space bar the head is at the right and the ends stay clear.

const runesPose = {
  1.25: { head: [0.6, 0.68, 0.06, -1.85, 0.92], arcs: [[1, [0.2, 0.92, 0.08, 0.7, 0.05, 0.36, 0.16, 0.08, 0.45, -0.01, 0.76, 0.04, 0.91, 0.32, 0.86, 0.66]]], claws: [[0.3, 0.7, 0.24, 0.9, 0.04, 2.0, 0.8]] },
  1.5: { head: [0.74, 0.76, 0.08, -2.45, 0.92], arcs: [[1, [0.97, 0.5, 0.82, 0.3, 0.66, 0.3, 0.54, 0.5, 0.5, 0.8, 0.4, 1.0, 0.24, 1.02, 0.08, 0.92, 0.02, 0.6, 0.06, 0.2, 0.2, 0.05, 0.36, 0.08, 0.48, 0.2, 0.62, 0.2, 0.8, 0.02], 0.86]], tuft: [0.36, 0.72, 0.02, -2.6, 0.75], claws: [[0.9, 0.8, 0.93, 0.92, 0.02, 0.3, 0.7]] },
  2: { head: [0.73, 0.48, 0.08, 3.3, 1.02], arcs: [
    [-1, [0.86, 0.12, 0.95, 0.38, 0.95, 0.72, 0.86, 0.98, 0.72, 1.04, 0.58, 0.98, 0.5, 0.88]],
    [-1, [0.56, 0.96, 0.43, 0.9, 0.34, 0.66, 0.33, 0.4, 0.4, 0.16, 0.51, 0.08, 0.64, 0.05], 1.05, 1],
    [1, [0.24, 1.04, 0.16, 0.84, 0.16, 0.52, 0.22, 0.26, 0.29, 0.08], 0.92, 1]], tuft: [0.13, 0.8, 0.04, -2.2, 0.95], claws: [[0.86, 0.9, 0.73, 0.86, 0.06, 3.2, 0.7]] },
  2.25: { head: [0.16, 0.5, 0.1, -0.42, 1.12], arcs: [
    [1, [0.19, 0.34, 0.27, 0.42, 0.34, 0.62, 0.36, 0.84, 0.35, 0.98]],
    [-1, [0.17, 0.34, 0.225, 0.12, 0.265, -0.08], 1.1, 0, 1],
    [1, [0.41, 0.84, 0.49, 0.97, 0.59, 0.92, 0.665, 0.72, 0.655, 0.5, 0.6, 0.38], 1, 1],
    [-1, [0.49, 0.34, 0.6, 0.22, 0.72, 0.13, 0.85, 0.07], 1, 1],
    [1, [0.7, 0.84, 0.79, 1.0, 0.91, 0.96, 0.975, 0.68, 0.965, 0.34, 0.9, 0.12, 0.83, 0.14], 0.86, 1]], tuft: [0.835, 0.24, 0.02, 1.5, 0.95], claws: [[0.62, 0.52, 0.49, 0.6, 0.03, 2.9, 0.9], [0.06, 0.9, 0.17, 0.95, 0.02, -0.2, 0.75]] },
  2.75: { head: [0.09, 0.62, 0.1, -2.2, 1.08], arcs: [
    [1, [0.17, 0.72, 0.165, 0.42, 0.225, 0.2, 0.32, 0.2, 0.395, 0.45, 0.41, 0.74, 0.4, 0.94]],
    [-1, [0.51, 0.1, 0.5, 0.45, 0.53, 0.8, 0.59, 0.96, 0.65, 0.78, 0.68, 0.5, 0.735, 0.26, 0.74, 0.08], 0.95],
    [1, [0.69, 0.92, 0.8, 1.02, 0.91, 0.96, 0.975, 0.66, 0.96, 0.3, 0.9, 0.12, 0.85, 0.2], 0.86]], tuft: [0.855, 0.3, 0.03, 1.7, 0.85], claws: [[0.33, 0.6, 0.275, 0.72, 0.02, 2.4, 0.8], [0.62, 0.5, 0.58, 0.3, 0.0, -1.4, 0.8]] },
  6.25: { head: [0.862, 0.52, 0.1, -2.35, 1.16], arcs: [
    [1, [0.89, 0.8, 0.85, 1.0, 0.79, 1.0, 0.74, 0.86, 0.715, 0.66]],
    [-1, [0.795, 0.3, 0.76, 0.1, 0.69, 0.06, 0.6, 0.04, 0.52, 0.06, 0.472, 0.22, 0.455, 0.5, 0.475, 0.8, 0.52, 0.97, 0.585, 1.0, 0.645, 0.9, 0.69, 0.62], 1.05, 1],
    [1, [0.5, 0.9, 0.44, 1.0, 0.385, 0.95, 0.355, 0.7, 0.355, 0.42, 0.325, 0.26], 0.62, 1]], tuft: [0.33, 0.32, 0.05, 3.2, 1.9], claws: [[0.5, 0.62, 0.56, 0.62, 0.02, 0.0, 1], [0.8, 0.66, 0.77, 0.6, 0.0, 3.0, 0.7]] },
};
runesPose[1.75] = runesPose[2];

wide('kff5eb8d5', (h, u) => {
  const L = wyrmLay(h, 1.04, u === 1.5 ? 0.17 : 0.18), pose = runesPose[u] ?? runesPose[u < 5 ? 2.75 : 6.25];
  const arcs = pose.arcs.map(([side, pts, k = 1, belly, bare]) => [L.path(side, pts, k), belly ? 2 : -1, bare ? -1 : 1]), head = L.at(...pose.head), tuft = pose.tuft && L.at(...pose.tuft), claws = pose.claws.map((c) => L.claw(...c));
  const mats = [0, 1, 2, 5];
  return (x, y, z) => {
    if (z > 1.7) return z - 1.62;
    begin();
    add(long(x, y, z, h, 0.8, 0.16, 0, 1.05), 4);
    if (dist() > 0.7) return dist() - 0.35;
    if (z < 0.55) return dist();
    for (const [P, belly, mane] of arcs) wyrmBody(x, y, z, P, 0, mane, belly);
    if (tuft) wyrmTuft(x, y, z, tuft, 1);
    for (const c of claws) wyrmClaw(x, y, z, c, 0, 3);
    wyrmHead(x, y, z, head, mats);
    return dist();
  };
}, { step: 0.65 });

// --- Jelly Key: Dragons of Eden, East Sea's guardians ---
// A long block of clear resin with one dragon in it: the head looks out at the front left, the body comes up
// in one loop after another, and color runs down the front like a waterfall. On the space bar both ends are clear.

const guardPose = {
  1.25: { at: 0.27, falls: [0.24], arcs: [[0.34, 0.66, 0.44, 0.95, 0.58, 0.92, 0.66, 0.6], [0.5, 0.36, 0.62, 0.08, 0.82, 0.04, 0.95, 0.3, 0.93, 0.62]] },
  1.5: { at: 0.23, falls: [0.3], arcs: [[0.29, 0.66, 0.38, 0.95, 0.49, 0.94, 0.56, 0.62], [0.36, 0.4, 0.46, 0.12, 0.64, 0.0, 0.84, 0.06, 0.95, 0.3, 0.93, 0.6]] },
  1.75: { at: 0.2, falls: [0.34, 0.75], arcs: [[0.24, 0.66, 0.31, 0.95, 0.41, 0.94, 0.47, 0.62], [0.38, 0.52, 0.42, 0.2, 0.53, 0.06, 0.63, 0.2, 0.67, 0.44], [0.71, 0.66, 0.8, 0.97, 0.92, 0.88, 0.96, 0.5, 0.9, 0.18, 0.8, 0.12]], tuft: [0.81, 0.14, 0.03, 3.5, 0.85] },
  2: { at: 0.18, falls: [0.26, 0.66], arcs: [[0.215, 0.66, 0.27, 0.95, 0.35, 0.92, 0.41, 0.6], [0.4, 0.3, 0.44, 0.66, 0.53, 0.94, 0.62, 0.84, 0.67, 0.5], [0.6, 0.24, 0.7, 0.03, 0.84, 0.03, 0.94, 0.26, 0.94, 0.5]], tuft: [0.935, 0.42, 0.04, 1.9, 0.95] },
  2.25: { at: 0.165, falls: [0.56], arcs: [[0.195, 0.66, 0.24, 0.95, 0.32, 0.95, 0.39, 0.62], [0.37, 0.6, 0.39, 0.3, 0.47, 0.12, 0.6, 0.16, 0.7, 0.4, 0.71, 0.58], [0.8, 0.62, 0.84, 0.92, 0.92, 0.9, 0.965, 0.55, 0.92, 0.24, 0.81, 0.13]], tuft: [0.83, 0.15, 0.04, 3.5, 1.0] },
  2.75: { at: 0.14, falls: [0.36, 0.78], arcs: [[0.165, 0.66, 0.2, 0.95, 0.27, 0.94, 0.32, 0.62], [0.3, 0.56, 0.32, 0.24, 0.4, 0.06, 0.48, 0.2, 0.51, 0.44], [0.52, 0.5, 0.55, 0.86, 0.62, 0.96, 0.68, 0.7, 0.69, 0.34, 0.68, 0.1], [0.75, 0.38, 0.8, 0.08, 0.89, 0.04, 0.96, 0.3, 0.94, 0.66, 0.89, 0.8]], tuft: [0.905, 0.8, 0.04, 3.7, 1.0] },
  6.25: { at: 0.232, falls: [0.17, 0.42, 0.77], arcs: [[0.243, 0.7, 0.26, 0.95, 0.288, 0.92, 0.31, 0.6], [0.303, 0.6, 0.312, 0.24, 0.34, 0.04, 0.372, 0.18, 0.387, 0.46], [0.383, 0.52, 0.402, 0.86, 0.432, 0.97, 0.465, 0.8, 0.487, 0.44], [0.487, 0.34, 0.51, 0.06, 0.543, 0.08, 0.572, 0.46, 0.605, 0.9, 0.635, 0.62], [0.657, 0.66, 0.665, 0.26, 0.688, 0.03, 0.707, 0.22, 0.715, 0.62, 0.734, 0.9, 0.754, 0.66, 0.772, 0.4]], tuft: [0.768, 0.42, 0.03, -0.2, 1.15] },
};

wide('k403be545', (h, u) => {
  const L = wyrmLay(h, 1.12, 0.185), pose = guardPose[u] ?? guardPose[u < 5 ? 2.75 : 6.25];
  const arcs = pose.arcs.map((pts, i) => L.path(i & 1 || u === 6.25 ? 1 : -1, pts, 1 - 0.08 * i)), head = L.at(pose.at, 0.4, 0.08, -2.05, 1.02), tuft = pose.tuft && L.at(...pose.tuft);
  const falls = pose.falls.map((v) => (2 * v - 1) * (h - 0.2)), mats = [4, 3, 5, 5];
  return (x, y, z) => {
    if (z > 1.7) return z - 1.62;
    begin();
    add(long(x, y, z, h, 0.78, 0.16, 0, 1.12), 0);
    if (dist() > 0.7) return dist() - 0.35;
    if (dist() < 0.06) {
      if (z > 0.95) paint(max(rect(x, y - 0.04, h - 0.25, 0.74, 0.2), 0.48 - noise(x * 1.3 + 0.5 * sin(y * 3), y * 2, 3, 9)), 1);
      if (y < -0.5) for (const f of falls) { const d = smax(abs(x - f - 0.07 * sin(z * 6 + f)) - 0.16 - 0.05 * sin(z * 5), 0.16 - z, 0.2); if (d < 0.1) { paint(d, 6); swell(0.04 * smooth(0.04, -0.06, d)); } }
    }
    if (z < 0.6) return dist();
    for (const P of arcs) wyrmBody(x, y, z, P, 2, 3, -1, 0.7);
    if (tuft) wyrmTuft(x, y, z, tuft, 3);
    wyrmHead(x, y, z, head, mats);
    return dist();
  };
}, { step: 0.65 });

// --- Jelly Key: Dragons of Eden, the Rise of Supreme Power ---
// The dragon starts at the left, its neck arched over the head, and comes up out of the clear resin again and again:
// a claw, a long loop, and on the space bar four strokes of body that end in a tuft.

const powerPose = {
  1.25: { head: [0.46, 0.58, 0.1, -1.2, 0.98], arcs: [[-1, [0.2, 0.2, 0.08, 0.5, 0.1, 0.86, 0.3, 1.0]], [1, [0.3, 0.08, 0.52, -0.01, 0.78, 0.03, 0.94, 0.3, 0.92, 0.62, 0.78, 0.86]]], claws: [[0.78, 0.6, 0.7, 0.72, 0, 2.4, 0.7]] },
  1.5: { head: [0.27, 0.42, 0.1, -0.35, 1], arcs: [[-1, [0.08, 0.5, 0.1, 0.82, 0.24, 1.0, 0.42, 0.98, 0.55, 0.8, 0.58, 0.62]], [1, [0.92, 0.98, 0.84, 0.72, 0.74, 0.5, 0.66, 0.26, 0.64, 0.04]]], tuft: [0.86, 0.36, 0.02, -0.4, 0.55], claws: [[0.76, 0.42, 0.84, 0.2, 0, -0.6, 0.75]] },
  1.75: { head: [0.23, 0.42, 0.1, -0.35, 1.02], arcs: [[-1, [0.08, 0.5, 0.1, 0.82, 0.22, 1.0, 0.37, 0.98, 0.48, 0.8, 0.51, 0.6]], [1, [0.96, 0.92, 0.86, 0.9, 0.75, 0.7, 0.68, 0.4, 0.63, 0.14, 0.62, 0.0]]], tuft: [0.82, 0.4, 0.02, -0.5, 0.85] },
  2: { head: [0.21, 0.42, 0.1, -0.35, 1.04], arcs: [[-1, [0.07, 0.5, 0.09, 0.82, 0.19, 0.99, 0.32, 0.98, 0.42, 0.82, 0.455, 0.62]], [1, [0.44, 0.44, 0.48, 0.14, 0.58, 0.08, 0.67, 0.24, 0.7, 0.46]], [1, [0.8, 0.98, 0.78, 0.66, 0.77, 0.32, 0.84, 0.05, 0.94, 0.14, 0.965, 0.5], 0.8, 0.6]], tuft: [0.965, 0.5, 0.02, 1.75, 0.8], claws: [[0.6, 0.2, 0.57, 0.46, 0, 1.4, 0.8]] },
  2.25: { head: [0.19, 0.42, 0.1, -0.35, 1.08], arcs: [[-1, [0.075, 0.5, 0.085, 0.8, 0.17, 0.98, 0.29, 0.98, 0.385, 0.84, 0.42, 0.62]], [1, [0.39, 0.52, 0.415, 0.22, 0.49, 0.08, 0.58, 0.12, 0.64, 0.32, 0.655, 0.52]], [1, [0.77, 0.98, 0.79, 0.8, 0.745, 0.54, 0.75, 0.24, 0.83, 0.03, 0.93, 0.08, 0.968, 0.36, 0.965, 0.62], 0.8, 0.6]], tuft: [0.965, 0.56, 0.02, 1.75, 0.85], claws: [[0.6, 0.16, 0.56, 0.46, 0.02, 1.2, 0.9]] },
  2.75: { head: [0.16, 0.42, 0.1, -0.35, 1.1], arcs: [[-1, [0.06, 0.5, 0.07, 0.8, 0.14, 0.98, 0.24, 0.98, 0.32, 0.84, 0.345, 0.62]], [1, [0.38, 0.62, 0.4, 0.3, 0.47, 0.12, 0.54, 0.24, 0.53, 0.6, 0.56, 0.92, 0.64, 0.96, 0.7, 0.72, 0.71, 0.46]], [1, [0.75, 0.52, 0.78, 0.18, 0.86, 0.04, 0.95, 0.2, 0.96, 0.56, 0.93, 0.8], 0.86]], tuft: [0.945, 0.72, 0.02, 3.0, 0.75] },
  6.25: { head: [0.158, 0.42, 0.1, -0.45, 1.12], arcs: [[-1, [0.108, 0.5, 0.112, 0.8, 0.14, 0.98, 0.178, 0.96, 0.208, 0.78, 0.216, 0.52]], [-1, [0.27, 0.02, 0.292, 0.3, 0.322, 0.64, 0.355, 0.94, 0.375, 1.04]], [1, [0.4, 1.04, 0.408, 0.7, 0.422, 0.34, 0.455, 0.06, 0.5, 0.06, 0.532, 0.34, 0.556, 0.74, 0.59, 0.98, 0.625, 0.98]], [1, [0.633, 0.78, 0.64, 0.42, 0.668, 0.16, 0.708, 0.24, 0.734, 0.66, 0.76, 0.9, 0.787, 0.7, 0.822, 0.44], 0.86]], tuft: [0.815, 0.48, 0.03, 0.1, 1.25], claws: [[0.43, 0.42, 0.468, 0.48, 0.02, 0.3, 1], [0.3, 0.36, 0.272, 0.36, 0, 2.7, 0.8]] },
};

wide('kbfa54bb3', (h, u) => {
  const L = wyrmLay(h, 1.06, 0.18), pose = powerPose[u] ?? powerPose[u < 5 ? 2.75 : 6.25];
  const arcs = pose.arcs.map(([side, pts, k, flame = 1]) => [L.path(side, pts, k), flame]), head = L.at(...pose.head), tuft = pose.tuft && L.at(...pose.tuft), claws = (pose.claws ?? []).map((c) => L.claw(...c)), mats = [4, 3, 5, 5];
  return (x, y, z) => {
    if (z > 1.7) return z - 1.62;
    begin();
    add(long(x, y, z, h, 0.8, 0.12, 0, 1.06), 0);
    if (dist() > 0.7) return dist() - 0.35;
    if (dist() < 0.06) {
      paint(z - 0.26 - 0.1 * sin(x * 4 + y * 3), 6);
      if (z > 0.95) paint(max(rect(x, y - 0.04, h - 0.2, 0.76, 0.1), 0.45 - noise(x * 1.1 + 0.6 * sin(y * 3), y * 1.8, 1, 4)), 1);
    }
    if (z < 0.6) return dist();
    for (const [P, flame] of arcs) wyrmBody(x, y, z, P, 2, 3, -1, flame);
    if (tuft) wyrmTuft(x, y, z, tuft, 3);
    for (const c of claws) wyrmClaw(x, y, z, c, 2, 5);
    wyrmHead(x, y, z, head, mats);
    return dist();
  };
}, { step: 0.65 });

// --- Jelly Key: Dragon Sigil ---
// The Enter key: the same dragon let out to twice the length. Its head lies at the front left, the body winds behind it, crosses over
// and runs along the front and round the right end; a second coil fills the middle, and three paws reach out of it.

const sigilWind = wyrmPath([
  -1.62, -0.4, 0.86, 0.24, -1.92, -0.05, 0.9, 0.26, -1.94, 0.42, 0.9, 0.27, -1.72, 0.7, 0.88, 0.27, -1.3, 0.78, 0.84, 0.27, -0.84, 0.76, 0.84, 0.27, -0.52, 0.62, 0.9, 0.26, -0.44, 0.24, 0.94, 0.26, -0.4, -0.18, 0.92, 0.27,
  -0.24, -0.58, 0.86, 0.29, 0.1, -0.78, 0.8, 0.29, 0.6, -0.8, 0.8, 0.29, 1.14, -0.8, 0.8, 0.29, 1.62, -0.76, 0.8, 0.29, 1.94, -0.48, 0.82, 0.29, 1.96, -0.04, 0.84, 0.27, 1.8, 0.32, 0.84, 0.25, 1.76, 0.62, 0.8, 0.22, 1.94, 0.84, 0.7, 0.18], 1, 6.1);
const sigilCoil = wyrmPath([-0.02, -0.26, 0.7, 0.18, 0.0, 0.12, 0.9, 0.24, 0.12, 0.5, 0.92, 0.27, 0.44, 0.76, 0.88, 0.28, 0.9, 0.84, 0.82, 0.28, 1.3, 0.76, 0.76, 0.25, 1.5, 0.5, 0.6, 0.2], -1);
const sigilPaws = [[-1.02, 0.72, -1.08, 0.42, 1.16, -1.75, 1.05], [0.5, -0.2, 0.84, 0.3, 1.0, 1.2, 1.15], [-1.86, -0.5, -2.02, -0.6, 1.0, 3.5, 0.8]];
const sigilSkull = [-1.08, -0.5, 1.08, -0.92, 1.24];
const sigilFace = [3, 1, 2, 6];
const sigilWhisker = [-0.74, -0.86, 1.06, 0.045, -0.6, -0.62, 1.14, 0.045, -0.72, -0.38, 1.16, 0.035, -0.86, -0.24, 1.14, 0.025];
const sigilChin = [-1.12, -1.02, 0.84, 0.08, -0.86, -1.08, 0.86, 0.1, -0.62, -1.06, 0.88, 0.09, -0.5, -0.94, 0.9, 0.04];

wide('k59f7d3cc', (h) => (x, y, Z) => {
  const z = Z - 0.1 * y * clamp(Z);
  if (z > 1.6) return z - 1.45;
  begin();
  const foot = long(x, y, z, h, 0.9, 0.16, 0, 0.62);
  add(foot, z > 0.52 ? 7 : 8);
  if (z < 0.6 && foot > 0.6) return foot - 0.3;
  if (z < 0.56 && foot < 0.2) {
    // Clouds curl all round the foot.
    const front = h - abs(x) > 1 - abs(y), p = front ? nth(x, h, 7, 0.1) : y - 0.62 * round(y / 0.62), s = front && which() & 1 ? -1 : 1;
    add(min(coil(p * s, z - 0.2, foot, 0.2, 1.4, 0.055, 0.3), coil((p > 0 ? p - 0.31 : p + 0.31) * s, z - 0.38, foot, 0.14, 1.3, 0.05, 0.6)), 8);
  }
  if (z < 0.4) return dist();
  // One curl of cloud in the eye of the coil.
  if (z > 0.6) add(coil(x - 0.98, y + 0.14, z - 0.72, 0.24, 1.3, 0.06, 0.2), 8);
  wyrmBody(x, y, z, sigilWind, 0, 1, 2, 1.1, 0.3);
  wyrmBody(x, y, z, sigilCoil, 0, 1, -1, 1.2, 0.3);
  wyrmClaw(x, y, z, sigilPaws[0], 4, 5);
  wyrmClaw(x, y, z, sigilPaws[1], 4, 5);
  wyrmClaw(x, y, z, sigilPaws[2], 4, 5);
  wyrmHead(x, y, z, sigilSkull, sigilFace);
  if (wyrmLen(x + 0.8, y + 0.8, z - 0.95) < 0.95) { add(wyrmTube(x, y, z, sigilWhisker), 3); add(wyrmTube(x, y, z, sigilChin) - 0.03 * sin(x * 26 + y * 18), 1); }
  return dist();
}, { step: 0.6 });

// --- Jelly Key: Mystic Snake ---
// On Enter the snake lies in two rings: one round a peony at the right, its head resting on another flower in the middle, and one at the left
// that ends in a thin tail down the side. On the space bar it is stretched out from tail to head among flowers and buds.

/** Flowers and buds are [x, y, height, radius, mat], leaves [x, y, height, turn, tilt]. */
const mysticBed = {
  2.25: {
    body: [[0.98, -0.2, 1.16, 0.2, 1.24, -0.46, 1.06, 0.26, 1.66, -0.52, 0.98, 0.29, 1.98, -0.14, 0.96, 0.29, 1.88, 0.42, 0.96, 0.29, 1.46, 0.7, 0.92, 0.29, 0.98, 0.58, 0.86, 0.28, 0.66, 0.24, 0.8, 0.28, 0.5, -0.2, 0.86, 0.29, 0.12, -0.56, 0.94, 0.31, -0.44, -0.66, 0.94, 0.3, -1.0, -0.54, 0.84, 0.27, -1.42, -0.1, 0.72, 0.25, -1.34, 0.5, 0.78, 0.25, -0.86, 0.82, 0.88, 0.25, -0.3, 0.82, 0.86, 0.24, 0.1, 0.6, 0.7, 0.2],
      [-1.76, 0.72, 0.7, 0.14, -2.12, 0.42, 0.7, 0.13, -2.2, -0.1, 0.6, 0.12, -2.16, -0.66, 0.44, 0.11, -1.86, -0.98, 0.34, 0.1, -1.44, -0.98, 0.56, 0.09, -1.04, -0.92, 0.74, 0.05]],
    head: [0.8, -0.24, 1.32, -2.2],
    flowers: [[-0.62, 0.16, 1.0, 0.6, 2], [-1.62, 0.62, 0.98, 0.42, 7], [-1.78, -0.5, 0.92, 0.46, 2], [0.66, -0.8, 0.8, 0.38, 2], [1.46, 0.12, 1.36, 0.48, 4]],
    buds: [[-2.0, 0.12, 0.94, 7], [0.4, 0.66, 1.06, 2], [1.66, -0.28, 1.4, 2]],
    leaves: [[0.1, 0.72, 1.0, 0.4], [0.32, 0.3, 1.02, 2.4], [-1.18, 0.12, 0.96, 2.0], [-1.3, -0.72, 0.92, 0.5], [0.98, 0.42, 1.24, 2.7], [1.94, 0.16, 1.32, 0.3], [-0.2, 0.52, 1.02, -0.9]],
  },
  6.25: {
    body: [[3.4, 0.16, 1.08, 0.2, 3.0, 0.32, 0.98, 0.19, 2.6, 0.16, 0.84, 0.2, 2.42, -0.3, 0.88, 0.22, 2.0, -0.56, 0.92, 0.25, 1.46, -0.58, 0.9, 0.25, 0.94, -0.5, 0.72, 0.22],
      [1.4, 0.7, 0.84, 0.23, 0.92, 0.74, 0.96, 0.26, 0.42, 0.56, 1.02, 0.28, 0.3, 0.06, 1.0, 0.29, 0.22, -0.44, 0.94, 0.29, -0.16, -0.7, 0.9, 0.29, -0.58, -0.48, 0.96, 0.29, -0.72, 0.04, 1.02, 0.29, -0.84, 0.5, 1.02, 0.28, -1.3, 0.72, 0.98, 0.28, -1.86, 0.66, 0.96, 0.28, -2.24, 0.26, 0.96, 0.28, -2.12, -0.26, 0.94, 0.28, -1.66, -0.52, 0.92, 0.27, -1.14, -0.42, 0.84, 0.24, -0.96, -0.1, 0.74, 0.2],
      [-2.2, 0.36, 0.76, 0.22, -2.52, -0.04, 0.88, 0.21, -2.86, -0.46, 0.92, 0.2, -3.28, -0.54, 0.94, 0.18, -3.62, -0.24, 1.02, 0.16, -3.92, -0.12, 1.08, 0.14, -4.3, -0.38, 1.04, 0.12, -4.64, -0.6, 0.96, 0.09, -5.0, -0.58, 0.88, 0.06]],
    head: [3.62, 0.0, 1.14, -0.62],
    flowers: [[-5.9, -0.02, 0.98, 0.58, 7], [-4.3, 0.42, 1.0, 0.72, 2], [-3.2, 0.12, 0.98, 0.42, 4], [-1.52, 0.1, 0.98, 0.42, 2], [0.94, 0.1, 0.98, 0.42, 4], [1.88, 0.22, 1.02, 0.64, 2], [5.7, 0.42, 0.98, 0.58, 7], [5.66, -0.5, 0.9, 0.48, 2]],
    buds: [[-5.62, 0.76, 0.92, 4], [-2.5, 0.8, 0.98, 2], [-0.2, 0.06, 1.06, 7], [2.74, -0.6, 0.92, 2], [3.52, 0.78, 1.0, 2], [5.0, 0.12, 0.94, 7]],
    leaves: [[-5.1, 0.6, 0.86, 0.3], [-5.0, 0.0, 0.84, -0.6], [-4.1, -0.62, 0.86, 0.5], [-3.6, 0.7, 0.88, 2.6], [-2.6, 0.36, 0.86, 1.2], [-0.3, -0.24, 0.92, 0.9], [0.62, 0.8, 1.22, 1.2], [-0.12, 0.62, 0.88, -0.5], [2.56, 0.66, 0.9, 0.3], [3.0, -0.3, 0.86, -0.5], [4.2, 0.62, 0.9, -0.4], [4.5, 0.1, 0.86, 0.5], [4.3, -0.5, 0.86, -0.3], [4.96, -0.42, 0.86, 0.6], [3.3, -0.66, 0.84, 0.2], [1.0, -0.12, 0.86, 2.2]],
  },
};
const mysticSkirt = [[0, 0.62, 0.62, 0.78], [0.2, 0.28, 0.77, -0.64]];
const mysticRings = [[1, 9, 0, 0], [0.7, 7, 0.09, 0.4], [0.42, 5, 0.15, 0.9]];
const mysticPeony = (x, y, z, R, m) => {
  // Three rings of petals, each standing a little higher.
  const r = wyrmLen(x, y), far = max(r - R * 1.05, abs(z - 0.08) - 0.28);
  if (far > 0.12) { add(far, m); return; }
  const a = atan2(y, x);
  for (const [k, q, h, t] of mysticRings) {
    if (abs(r - R * k * 0.68) > R * 0.36 + 0.13) continue;
    const s = (2 * PI) / q, b = a + t - s * round((a + t) / s);
    add(wyrmEgg(r * cos(b) - R * k * 0.68, r * sin(b), z - h - 0.07 * r, R * 0.36, R * 0.32, 0.07), m);
  }
  add(wyrmBall(x, y, z - 0.17, R * 0.26), 3);
};
const mysticLeaf = (x, y, z, t) => {
  const c = cos(t), s = sin(t), p = x * c + y * s, q = y * c - x * s;
  return wyrmEgg(p, q, z + 0.35 * p * p - 0.12 * abs(q), 0.32, 0.14, 0.07) + 0.015 * smooth(0.04, 0, abs(q));
};

wide('k88361a44', (h, u) => {
  const bed = mysticBed[u] ?? mysticBed[u < 5 ? 2.25 : 6.25], bodies = bed.body.map((v) => wyrmPath(v)), [hx, hy, hz, turn] = bed.head, hc = cos(turn), hs = sin(turn), n = count(h, 0.46, 0.1);
  const row = wyrmRow(h, [
    ...bed.flowers.map(([a, b, c, R, m]) => [a, R, (x, y, z) => mysticPeony(x - a, (y - b) * 0.98 + (z - c) * 0.2, (z - c) * 0.98 - (y - b) * 0.2, R, m)]),
    ...bed.buds.map(([a, b, c, m]) => [a, 0.2, (x, y, z) => add(wyrmEgg(x - a, y - b, z - c, 0.16, 0.16, 0.2) + 0.015 * sin(atan2(y - b, x - a) * 5 + z * 8), m)]),
    ...bed.leaves.map(([a, b, c, t]) => [a, 0.34, (x, y, z) => add(mysticLeaf(x - a, y - b, z - c, t), 5)]),
  ]);
  return (x, y, z) => {
    if (z > 1.8) return z - 1.65;
    begin();
    const foot = long(x, y, z, h, 0.88, 0.18, 0, 0.84);
    add(foot, 6);
    if (foot > 0.6 && z < 1.2) return 0.3;
    if (z < 0.86 && foot < 0.2) {
      // Leaves lean this way and that down all four sides.
      const front = h - abs(x) > 1 - abs(y), p = front ? nth(x, h, n, 0.1) : y - 0.5 * round(y / 0.5), i = front ? which() : 1 + round(y / 0.5), s = i & 1 ? 1 : -1;
      for (const [o, c, l, t] of mysticSkirt) {
        const a = p - o * s, b = z - c, m = t * s;
        add(wyrmEgg(a * l + b * m, b * l - a * m, foot - 0.02, 0.28, 0.13, 0.07) + 0.02 * smooth(0.05, 0, abs(b * l - a * m)), 5);
      }
    }
    if (z < 0.2) return min(dist(), 0.3);
    if (z > 0.72 && z < 1.06 && abs(y) < 0.95 && dist() < 0.2) {
      // And more of them, crowded, all over the top.
      for (const o of [0, 1]) {
        const i = floor(x / 0.58 + o * 0.5) + 0.5 - o * 0.5, j = floor(y / 0.42 + o * 0.5) + 0.5 - o * 0.5, a = i * 0.58, b = j * 0.42;
        if (abs(a) < h - 0.28 && abs(b) < 0.8) add(mysticLeaf(x - a, y - b, z - 0.82 - 0.05 * o, sin(i * 7.3 + j * 5.1 + o * 2) * 9), 5);
      }
    }
    for (const P of bodies) wyrmBody(x, y, z, P, 0, -1);
    if (z < 0.6) return min(dist(), 0.3);
    // The head: skull, jaw, and an eye on each side.
    const X = x - hx, Y = y - hy, far = wyrmLen(X, Y, z - hz) - 0.62;
    if (far > 0.12) add(far, 0);
    else {
      const p = X * hc + Y * hs, q = Y * hc - X * hs, w = z - hz + 0.08 * p;
      melt(wyrmEgg(p, q, w, 0.36, 0.29, 0.2), 0.08, 0);
      melt(wyrmEgg(p - 0.32, q, w + 0.02, 0.22, 0.18, 0.13), 0.08, 0);
      carve(max(abs(w + 0.07) - 0.022, 0.0 - p, 0.1 - abs(q)), 0.02, 0);
      add(wyrmBall(p - 0.14, abs(q) - 0.2, w - 0.11, 0.085), 1);
    }
    row(x, y, z);
    return min(dist(), 0.3);
  };
}, { step: 0.6 });

// --- Jelly Key: Dawn Hoofbeats ---
// A herd instead of a pair. On Enter three horses gallop to the left, on the space bar eight run to the right, over clouds,
// waves and blossom on branches, with the sun and gilded clouds behind them.

// One horse that faces right, about two units from tail to nose; its legs in two ways.
const herdTrunk = [-0.36, 0.03, 0.04, 0.24, -0.04, 0.0, 0.05, 0.205, 0.28, 0.04, 0.06, 0.23];
const herdNeck = [0.3, 0.12, 0.08, 0.22, 0.43, 0.34, 0.12, 0.17, 0.56, 0.55, 0.15, 0.125];
const herdHead = [0.57, 0.58, 0.16, 0.125, 0.7, 0.51, 0.17, 0.105, 0.84, 0.42, 0.17, 0.08];
const herdMane = [0.56, 0.72, 0.18, 0.05, 0.42, 0.6, 0.2, 0.1, 0.18, 0.47, 0.18, 0.1, -0.12, 0.36, 0.14, 0.03];
const herdTail = [-0.52, 0.12, 0.08, 0.06, -0.76, 0.2, 0.1, 0.1, -1.0, 0.1, 0.1, 0.09, -1.16, -0.06, 0.08, 0.03];
const herdLegs = [
  [[0.36, 0.0, 0.1, 0.14, 0.68, 0.0, 0.14, 0.085, 0.9, -0.08, 0.14, 0.06, 0.93, -0.3, 0.14, 0.045], [0.3, -0.08, 0.06, 0.14, 0.58, -0.3, 0.12, 0.08, 0.84, -0.6, 0.12, 0.045], [-0.42, -0.02, 0.08, 0.2, -0.6, -0.24, 0.1, 0.1, -0.92, -0.52, 0.12, 0.045], [-0.3, -0.08, 0.06, 0.17, -0.3, -0.36, 0.1, 0.085, -0.1, -0.6, 0.1, 0.045]],
  [[0.36, 0.0, 0.1, 0.14, 0.64, -0.08, 0.14, 0.085, 0.86, 0.0, 0.14, 0.05, 1.0, -0.18, 0.14, 0.045], [0.3, -0.08, 0.06, 0.14, 0.48, -0.32, 0.12, 0.08, 0.72, -0.3, 0.12, 0.05, 0.7, -0.52, 0.12, 0.045], [-0.42, -0.02, 0.08, 0.2, -0.66, -0.18, 0.1, 0.1, -0.84, -0.36, 0.12, 0.05, -1.06, -0.4, 0.12, 0.045], [-0.3, -0.08, 0.06, 0.17, -0.42, -0.36, 0.1, 0.085, -0.5, -0.6, 0.1, 0.045]],
].map((legs) => legs.map((v) => ({ v, hoof: v.slice(-4) })));

const herdHorse = (x, y, h, [cx, cy, flip, K, pose, up], horse, mane) => {
  const p = ((x - cx) * flip) / K, q = (y - cy) / K, n = h - up, far = max(abs(p + 0.05) - 1.2, abs(q - 0.08) - 0.78, n - 0.32);
  if (far > 0.1) { add(far, horse); return; }
  // Legs only matter below the back, neck and mane only above the belly, the tail only behind.
  let d = wyrmTube(p, q, n, herdTrunk);
  const low = q < 0.3, high = q > -0.25 && p > -0.5;
  if (high) {
    d = smin(d, wyrmTube(p, q, n, herdNeck), 0.08);
    d = min(smin(d, wyrmTube(p, q, n, herdHead), 0.04), wyrmLimb(p, q, n, 0.54, 0.68, 0.18, 0.55, 0.81, 0.2, 0.045, 0.02));
  }
  if (low) for (const { v } of herdLegs[pose]) d = smin(d, wyrmTube(p, q, n, v), 0.05);
  add(d * K, horse);
  if (q < 0) for (const { hoof: [a, b, c] } of herdLegs[pose]) add(wyrmBall(p - a, q - b, n - c, 0.07) * K, 7);
  if (p < -0.2) add((wyrmTube(p, q, n, herdTail) - 0.016 * sin(p * 12 + q * 34)) * K * 0.9, mane);
  if (high) add((wyrmTube(p, q, n - 0.05, herdMane) - 0.016 * sin(p * 30 - q * 14)) * K * 0.9, mane);
};

/** Where everything is: horses [x, y, 1 right or -1 left, size, legs, height], the far ones first. */
const herdScene = {
  2.25: {
    far: [[-1.06, 0.26, -1, 0.95, 0, 0.0], [1.04, 0.22, -1, 0.92, 1, 0.0]], near: [[-0.18, -0.04, -1, 1, 0, 0.09]],
    suns: [[-1.96, 0.66, 0.3], [-0.02, 0.62, 0.4]], waves: [[1.5, -0.56, 0.4], [1.0, -0.82, 0.32], [-0.9, -0.86, 0.36], [-0.3, -0.9, 0.34]],
    clouds: [[-2.16, -0.2, -1.84, -0.2, -1.84, 0.02, -1.4, 0.02], [-2.1, -0.44, -1.5, -0.44, -1.5, -0.66, -2.1, -0.66], [-0.6, -0.36, -0.1, -0.36, -0.1, -0.56, 0.4, -0.56], [-1.3, 0.86, -0.5, 0.86], [0.34, -0.3, 0.76, -0.3], [-1.3, -0.36, -1.0, -0.36, -1.0, -0.62]],
    branches: [[1.14, 0.84, 0.0, 0.05, 1.66, 0.76, 0.03, 0.06, 1.98, 0.4, 0.03, 0.06, 1.8, 0.02, 0.02, 0.05, 2.12, -0.24, 0.0, 0.04]],
    flowers: [[1.34, 0.86, 0.2], [2.0, 0.76, 0.26], [1.52, 0.54, 0.16], [2.08, -0.08, 0.22]], berries: [[-0.42, 0.86, 0.08], [1.66, 0.92, 0.08], [2.12, 0.4, 0.09], [1.86, -0.3, 0.06], [0.9, 0.9, 0.06]],
  },
  6.25: {
    far: [[-5.24, 0.36, 1, 0.9, 1, 0.0], [-0.52, 0.4, 1, 0.9, 1, 0.0], [2.72, 0.32, 1, 0.92, 1, 0.0], [4.98, 0.36, 1, 0.88, 1, 0.0]], near: [[-4.26, -0.06, 1, 0.92, 0, 0.08], [-1.6, 0.06, 1, 0.92, 1, 0.08], [0.72, -0.12, 1, 0.94, 0, 0.08], [4.04, -0.1, 1, 0.94, 0, 0.08]],
    suns: [[-5.62, 0.78, 0.34], [-1.5, 0.8, 0.42], [0.66, 0.64, 0.38], [4.12, 0.8, 0.32], [5.92, 0.74, 0.34]], waves: [[-3.3, -0.36, 0.42], [-2.6, -0.62, 0.46], [-3.9, -0.8, 0.36], [2.0, -0.42, 0.46], [2.86, -0.6, 0.42], [1.5, -0.84, 0.36], [-0.5, -0.86, 0.36]],
    clouds: [[-4.5, 0.86, -4.1, 0.86, -4.1, 0.62, -4.4, 0.62], [-3.3, 0.18, -2.8, 0.18, -2.8, -0.02, -3.3, -0.02], [-2.5, -0.26, -2.2, -0.26, -2.2, -0.46, -1.8, -0.46], [-0.7, -0.24, -0.1, -0.24, -0.1, -0.42, 0.2, -0.42], [1.5, 0.86, 1.8, 0.86, 1.8, 0.62, 2.2, 0.62], [1.4, 0.06, 1.7, 0.06, 1.7, -0.14], [3.5, 0.3, 3.9, 0.3], [5.7, 0.34, 6.2, 0.34, 6.2, 0.52, 6.36, 0.52], [-6.3, 0.3, -6.0, 0.3], [-0.1, 0.86, 0.3, 0.86], [5.1, -0.2, 5.8, -0.2]],
    branches: [[-6.24, -0.36, 0, 0.05, -5.86, -0.44, 0.03, 0.06, -5.96, -0.86, 0.03, 0.06, -5.2, -0.86, 0.02, 0.05, -4.84, -0.6, 0, 0.04], [-3.6, 0.76, 0, 0.05, -3.1, 0.5, 0.03, 0.06, -2.5, 0.64, 0.03, 0.05, -2.0, 0.6, 0, 0.04], [5.84, 0.12, 0, 0.05, 6.3, 0.02, 0.03, 0.06, 6.0, -0.36, 0.03, 0.06, 5.4, -0.5, 0.03, 0.06, 4.9, -0.84, 0.02, 0.05, 4.4, -0.88, 0, 0.04]],
    flowers: [[-3.46, 0.78, 0.26], [-2.58, 0.2, 0.24], [-2.2, 0.68, 0.18], [-5.4, -0.42, 0.21], [-4.54, -0.84, 0.2], [3.98, -0.84, 0.22], [5.1, -0.42, 0.19], [6.14, -0.56, 0.27]], berries: [[-3.0, 0.76, 0.08], [-2.6, 0.84, 0.08], [-2.54, -0.14, 0.06], [-5.72, -0.62, 0.07], [-4.9, -0.36, 0.07], [5.4, -0.72, 0.08], [5.64, -0.62, 0.08], [4.9, -0.7, 0.06], [-4.2, -0.8, 0.06]],
  },
};

const herdBloom = (x, y, h, a, b, r) => {
  const p = x - a, q = y - b, d = wyrmLen(p, q);
  if (d > r + 0.1) { add(wyrmLen(d - r * 0.7, h - 0.06) - r * 0.4, 8); return; }
  const t = atan2(q, p);
  add(smax(d - r * (0.86 + 0.14 * cos(t * 5 + a * 9)), abs(h - 0.05 - (0.35 * d * d) / r) - 0.07, 0.05), 8);
  add(smax(d - r * (0.5 + 0.1 * cos(t * 5 + 3 + a * 9)), abs(h - 0.1 - (0.4 * d * d) / r) - 0.06, 0.04), 8);
  add(wyrmBall(p, q, h - 0.15, r * 0.26), 9);
};

wide('k5f3cfd25', (h, u) => {
  const S = herdScene[u] ?? herdScene[u < 5 ? 2.25 : 6.25], reach = (v, k) => { const xs = v.filter((_, i) => i % k === 0), a = min(...xs), b = max(...xs); return [(a + b) / 2, (b - a) / 2 + 0.06]; };
  const row = wyrmRow(h, [
    // A gilded cloud: scalloped, with a rim and rings inside.
    ...S.suns.map(([a, b, r]) => [a, r, (x, y, n) => {
      const p = x - a, q = y - b, d = wyrmLen(p, q * 1.15);
      add(smax(d - r * (0.92 + 0.08 * cos(atan2(q, p) * 6)), n - 0.05 - 0.018 * sin((d / r) * 16), 0.03), 1);
    }]),
    ...S.waves.map(([a, b, r]) => [a, r, (x, y, n) => {
      const p = x - a, q = y - b + r * 0.45, d = wyrmLen(p, q);
      add(smax(max(d - r, -0.04 - q + 0.06 * sin(p * 8)), n - 0.05 - 0.028 * sin(d * 38), 0.03), 1);
    }]),
    ...S.clouds.map((c) => [...reach(c, 2), (x, y, n) => { let d = 9; for (let i = 2; i < c.length; i += 2) d = min(d, line(x, y, c[i - 2], c[i - 1], c[i], c[i + 1], 0.05)); add(smax(d, n - 0.06, 0.04), 2); }]),
    ...S.branches.map((v) => [...reach(v, 4), (x, y, n) => add(wyrmTube(x, y, n, v), 2)]),
    ...S.far.map((c) => [c[0], 1.25 * c[3], (x, y, n) => herdHorse(x, y, n, c, 5, 6)]),
    ...S.near.map((c) => [c[0], 1.25 * c[3], (x, y, n) => herdHorse(x, y, n, c, 3, 4)]),
    ...S.flowers.map(([a, b, r]) => [a, r, (x, y, n) => herdBloom(x, y, n, a, b, r)]),
    ...S.berries.map(([a, b, r]) => [a, r, (x, y, n) => add(wyrmBall(x - a, y - b, n - 0.03, r), 8)]),
  ]);
  return (x, y, Z) => {
    // The block slopes up towards the back.
    const z = Z + 0.2 - 0.14 * y * clamp(Z);
    if (z > 1.6) return z - 1.45;
    begin();
    add(smax(box(x, y, z - 0.5, h - 0.03, 0.97, 0.52, 0.2), long(x, y, z, h, 0.92, 0.12, 0, 1.02), 0.05), 0);
    if (y < -0.58 + 0.07 * sin(x * 4)) paint(-1, 10);
    if (z < 0.86 || dist() > 0.6) return min(dist(), 0.3);
    const n = z - 1.02;
    if (dist() < 0.05) swell(0.03 * noise(x * 5, y * 5, 1, 7));
    row(x, y, n);
    return min(dist(), 0.3);
  };
}, { step: 0.65 });
