// What sculpts look like on wide keys, modelled by eye from archive photos. See wide.js for how these work.

import {
  add, ball, begin, box, carve, clamp, disc, dist, egg, limb, line, melt, paint, rect, smax,
  smooth, swell, tube,
} from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { long, wide } from './wide.js';

const { PI, abs, atan2, cos, floor, hypot, max, min, round, sign, sin, sqrt } = Math;

// --- Jelly Key: pieces of a reef ---
// The three wide reefs further down are put together from these. A piece is what it looks like around its own middle, with how far
// it reaches: [reach, (x, y, z) => …]. A reef is a list of [x, y, z, ...piece].

const jkReefC = cos(0.7), jkReefS = sin(0.7);

/** Sorts the pieces by where they are along the key, so that only the ones nearby have to be measured. */
const jkReef = (h, list) => {
  const bins = [], from = -h - 0.4;
  for (let i = 0; from + i * 0.4 < h + 0.4; i++) bins.push(list.filter((p) => p[0] + p[3] > from + i * 0.4 - 0.3 && p[0] - p[3] < from + i * 0.4 + 0.7));
  return (x, y, z) => {
    const near = bins[clamp(floor((x - from) / 0.4), 0, bins.length - 1)];
    for (let i = 0; i < near.length; i++) {
      const p = near[i], a = x - p[0], b = y - p[1], c = z - p[2], d = sqrt(a * a + b * b + c * c) - p[3];
      if (d < dist()) { if (d > 0.12) add(d, 0); else p[4](a, b, c); }
    }
  };
};

/** A clump of n fingers growing out of one root, spreading and leaning over by lx, ly, with ends that may be paler. */
const jkFingers = (m, tip, n, spread, len, r, lx = 0, ly = -0.2) => {
  const l = [];
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + 0.5, o = spread * sqrt((i + 0.4) / n), p = o * cos(a), q = o * sin(a);
    l.push([p * 0.7, q * 0.7 + 0.07, p * 1.8 + lx + 0.04 * sin(i * 9), q * 1.7 + ly, len * (1 - (0.62 * i) / n + 0.12 * sin(i * 5)), r * (0.9 + 0.14 * sin(i * 3))]);
  }
  // Each finger is a limb, written out with everything about it worked out beforehand: there are a lot of them.
  const g = l.map((f) => { const a = f[2] - f[0], b = f[3] - f[1], c = f[4] + 0.1; return [f[0], f[1], a, b, c, 1 / (a * a + b * b + c * c), f[5], f[4] + f[5] * 0.45]; });
  return [spread * 1.8 + max(len, hypot(lx, ly) + len * 0.4) + r, (x, y, z) => {
    for (let i = 0; i < n; i++) {
      const f = g[i], a = x - f[0], b = y - f[1], c = z + 0.1, t = clamp((a * f[2] + b * f[3] + c * f[4]) * f[5]), p = a - f[2] * t, q = b - f[3] * t, s = c - f[4] * t;
      const d = sqrt(p * p + q * q + s * s) - f[6] * (0.85 + 0.15 * t);
      if (d < dist()) add(d, z > f[7] ? tip : m);
    }
  }];
};

/** A heap of n round polyps, each with a dimple. */
const jkPolyps = (m, hole, n, spread, r, wide = 1) => {
  const l = [];
  for (let i = 0; i < n; i++) { const a = i * 2.4 + 0.9, o = spread * sqrt((i + 0.3) / n); l.push([o * cos(a) * wide, o * sin(a), spread * 0.45 * (1 - (o * o) / (spread * spread)), r * (0.9 + 0.14 * sin(i * 4))]); }
  return [spread * max(1, wide) + r * 1.6, (x, y, z) => {
    for (let i = 0; i < n; i++) {
      const f = l[i], a = x - f[0], b = y - f[1], c = z - f[2], d = sqrt(a * a + b * b + c * c * 0.81) - f[3];
      if (d < dist()) { add(d, m); if (hole !== m && hypot(a, b + f[3] * 0.4, c - f[3] * 0.9) < f[3] * 0.55) { swell(-0.02); paint(-1, hole); } }
    }
  }];
};

/** A coral like a flower: a thick ribbed rim round a hollow, with something else in the middle. It faces up and towards the front. */
const jkBloom = (m, heart, R, ribs, wave = 0.06, lean = 1) => {
  const c = lean ? jkReefC : 1, s = lean ? jkReefS : 0;
  return [R * 1.25, (x, y, z) => {
    const v = y * c + z * s, n = z * c - y * s, o = hypot(x, v), k = cos(atan2(v, x) * ribs), w = R * (1 - wave + wave * k);
    add(egg(x, v, n + R * 0.35, w * 0.84, w * 0.84, R * 0.5) * 0.9, o < R * 0.5 ? heart : m);
    add(hypot(o - w * 0.7, n * 0.9) - R * 0.27 - 0.012 * k, o < R * 0.5 ? heart : m);
    if (R > 0.2) add(ball(x, v, n + R * 0.14, R * 0.2), heart);
  }];
};

/** The big ones: folds of coral curling round two or three hollows. */
const jkFrill = (m, heart, R, turn = 0) => {
  const e = cos(turn), f = sin(turn);
  return [R * 1.35, (x, y, z) => {
    const a = x * e + y * f, b = y * e - x * f, v = b * jkReefC + z * jkReefS, n = z * jkReefC - b * jkReefS, t = atan2(v, a), o = hypot(a, v), w = R * (0.78 + 0.1 * cos(t * 3 + 1) + 0.05 * cos(t * 7));
    add(egg(a, v, n + R * 0.5, R * 0.62, R * 0.62, R * 0.6), m);
    if (o < w * 0.72 && n > -R * 0.2) paint(-1, heart);
    add((hypot(o - w, n - R * 0.12 * cos(t * 4)) - R * 0.17) * 0.85, m);
  }];
};

/** A boulder. kind: 'net' honeycombed with holes, 'brain' in cushions, 'rock' in worn layers, 'puff' beaded all over. */
const jkMound = (m, hole, a, b, c, kind) => [max(a, b, c) + 0.06, (x, y, z) => {
  const d = egg(x, y, z, a, b, c);
  if (d > 0.08) { add(d - 0.03, m); return; }
  if (kind === 'net') {
    const u = x / (1 - 0.3 * hypot(x / a, y / b)), v = (y - 0.5 * min(0, z)) / 0.13, j = round(v), i = u / 0.15 + (j & 1) * 0.5, k = hypot(i - round(i), (v - j) * 0.86);
    const was = dist(); add(d + 0.04 * smooth(0.42, 0.26, k), k < 0.33 ? hole : m); if (was < dist()) return;
  } else if (kind === 'brain') {
    const t = atan2(y, x), o = hypot(x / a, y / b), g = min(abs(sin(t * 2.5 + 0.6)) * o, abs(o - 0.62) * 1.4 + 0.1 * (o < 0.62 ? 0 : 0));
    add(d + 0.09 * smooth(0.28, 0, g) - 0.03, m);
  } else if (kind === 'rock') {
    // Its layers are eaten into, and the grooves keep the darker color.
    const k = sin((y - 0.7 * z) * 15 + 8 * noise(x * 1.8, y * 1.8, z * 1.8, 4));
    add(d * 0.9 - 0.035 * smooth(-0.8, 0.2, k) + 0.05 * noise(x * 7, y * 7, z * 7, 3), k < -0.9 ? hole : m);
  }
  else {
    const v = (y - 0.7 * z) / 0.095, j = round(v), u = x / 0.11 + (j & 1) * 0.5;
    add(d + 0.02 - 0.05 * smooth(0.5, 0.1, hypot(u - round(u), (v - j) * 0.87)), m);
  }
}];

/** A fish seen from its side, nose to the left, or to the right if k is negative. Clownfish have stripes; a tang, which has a tail of its own color, has a black back. */
const jkFish = (m, stripe, ink, turn, k, tail) => {
  const e = cos(turn), f = sin(turn), way = sign(k); k = abs(k);
  return [0.52 * k, (x, y, z) => {
    x *= way;
    const b = (y * jkReefC + z * jkReefS) / k, n = (z * jkReefC - y * jkReefS) / k, u = (x / k) * e + b * f, w = b * e - (x / k) * f, was = dist();
    add(min(egg(u, w, n, 0.28, 0.18, 0.14), max(egg(u - 0.35, w, n, 0.13, 0.17, 0.06), 0.24 - u), egg(u - 0.02, w - 0.16, n, 0.17, 0.08, 0.05), egg(u - 0.02, w + 0.16, n, 0.11, 0.07, 0.05)) * k, m);
    if (dist() >= was) return;
    if (tail) { if (u > 0.27) paint(-1, tail); else if (w > 0.15 || (u > 0.2 && w > 0.02) || (u > 0 && abs(w - 0.05) < 0.035)) paint(-1, ink); }
    else if (min(abs(u + 0.08), abs(u - 0.12)) < 0.045) paint(-1, stripe);
    else if (u > 0.4) paint(-1, ink);
    if (n > 0 && hypot(u + 0.19, w - 0.03) < 0.05) paint(-1, ink);
  }];
};

/** An octopus with a round spotted head and its arms curled up around it. */
const jkOctopus = (m, spot, ink, k) => [0.62 * k, (x, y, z) => {
  const a = x / k, b = y / k, c = z / k;
  const head = egg(a, b - 0.12, c - 0.14, 0.2, 0.22, 0.2) * k;
  add(head, dist() > head && c > 0.1 && min(hypot(abs(a) - 0.1, b - 0.1), hypot(a, b - 0.24)) < 0.058 ? spot : m);
  if (hypot(abs(a) - 0.1, b + 0.05, c - 0.26) < 0.05) add(hypot(abs(a) - 0.1, b + 0.05, c - 0.26) * k - 0.045 * k, ink);
  add(min(tube(a, b, c, [-0.08, -0.04, 0, 0.1, -0.3, -0.16, 0.02, 0.085, -0.46, -0.06, 0.08, 0.07, -0.42, 0.08, 0.14, 0.055]), tube(a, b, c, [0.08, -0.04, 0, 0.1, 0.28, -0.18, 0.02, 0.085, 0.46, -0.1, 0.08, 0.07, 0.42, 0.05, 0.14, 0.055]),
    tube(a, b, c, [-0.04, -0.06, 0, 0.1, -0.12, -0.34, 0.02, 0.08, -0.26, -0.42, 0.08, 0.06]), tube(a, b, c, [0.04, -0.06, 0, 0.1, 0.1, -0.34, 0.02, 0.08, 0.24, -0.44, 0.08, 0.06])) * k, m);
}];

/** Sea shells: a ribbed scallop, or a pointed cone lying down. */
const jkScallop = (m, line, R, turn = 0) => [R * 1.15, (x, y, z) => {
  const a = x * cos(turn) + y * sin(turn), b = y * cos(turn) - x * sin(turn) + R * 0.6, t = atan2(a, b), was = dist();
  add(max(egg(a, b - R * 0.6, z, R * 0.95, R * 0.95, R * 0.62) * 0.9 - 0.02 * cos(t * 12), -b - R * 0.1), m);
  if (dist() < was && cos(t * 12) < -0.45) paint(-1, line);
}];
const jkCone = (m, line, len, r, turn) => [len * 0.75, (x, y, z) => {
  const a = x * cos(turn) + y * sin(turn), b = y * cos(turn) - x * sin(turn), was = dist();
  add(limb(a, b, z, -len * 0.3, 0, 0, len * 0.55, 0, 0.05, r, 0.02) - 0.012 * sin(a * 40), m);
  if (dist() < was && sin(a * 40) < -0.4) paint(-1, line);
}];

/** Net coral lying over the ground: 0 in the middle of a hole, 1 on the threads. The holes are long and run down to the front. */
const jkNet = (x, y, z) => {
  const s = y - 0.8 * z, u = (x * 0.8 + s * 0.6) / 0.185, v = (s * 0.8 - x * 0.6) / 0.29, i = floor(u), j = floor(v);
  let a = 9, b = 9;
  for (let k = 0; k < 9; k++) {
    const p = i + (k % 3) - 1, q = j + floor(k / 3) - 1, c = sin(p * 12.99 + q * 78.23) * 43758.5, e = sin(p * 39.35 + q * 11.13) * 24634.6;
    const d = hypot(p + 0.15 + 0.7 * (c - floor(c)) - u, q + 0.15 + 0.7 * (e - floor(e)) - v);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return smooth(0.44, 0.16, b - a);
};
/** Little polyps side by side over the ground where nothing bigger grows, in patches of the materials in `of`. */
const jkCarpet = (x, y, z, of, w = 0.19) => {
  const v = (y - 0.8 * z) / (w * 0.87), j = round(v), u = x / w + (j & 1) * 0.5, i = round(u), d = hypot(u - i, (v - j) * 0.87);
  swell(0.35 * w * smooth(0.52, 0.1, d) * smooth(0.05, 0.25, z));
  if (d < 0.47) paint(-1, of[floor(noise(i * 0.45, j * 0.5, 1, 7) * 1.7 * of.length) % of.length]);
};

// --- Jelly Key: Coral Oasis ---
// Every width is a reef of its own, on a rock wrapped in white net coral along the front: the honeycomb and the layered boulder with
// shells and flowers on it are there each time, an octopus in the longer ones, clownfish and a blue tang where there is room for them.

const jkOasisList = {
  2: [
    [-1.45, -0.05, 0.62, ...jkFingers(4, 6, 7, 0.2, 0.42, 0.085, -0.12, -0.1)], [-1.25, 0.42, 0.75, ...jkFingers(1, 1, 5, 0.16, 0.42, 0.09, -0.1, 0.05)], [-0.72, 0.52, 0.98, ...jkMound(2, 0, 0.42, 0.38, 0.4, 'net')], [-1.12, 0.78, 0.9, ...jkBloom(3, 4, 0.24, 9)],
    [-0.24, 0.42, 0.98, ...jkBloom(3, 1, 0.27, 11)], [0.02, 0.62, 0.86, ...jkBloom(4, 3, 0.2, 9)], [-1.05, -0.02, 0.9, ...jkBloom(3, 5, 0.19, 5)], [-0.68, -0.08, 0.92, ...jkFrill(4, 5, 0.3, 1)], [-0.36, 0.08, 0.86, ...jkBloom(3, 6, 0.2, 5)],
    [-1.72, -0.38, 0.5, ...jkBloom(1, 4, 0.18, 7)], [-1.42, -0.55, 0.52, ...jkBloom(3, 6, 0.18, 12)], [-1.08, -0.42, 0.62, ...jkBloom(3, 4, 0.18, 12)], [-0.78, -0.42, 0.62, ...jkPolyps(1, 5, 1, 0.01, 0.14)], [-1.14, -0.72, 0.42, ...jkBloom(1, 5, 0.14, 7)], [-1.72, 0.15, 0.6, ...jkBloom(4, 1, 0.17, 7)],
    [-0.2, -0.12, 1.08, ...jkFish(5, 6, 0, -0.35, 0.8)], [0.2, 0.36, 1.12, ...jkFish(0, 6, 1, -0.2, 0.86, 1)],
    [0.72, -0.22, 0.72, ...jkMound(2, 0, 0.66, 0.42, 0.44, 'rock')], [0.6, -0.62, 0.42, ...jkMound(2, 0, 0.6, 0.26, 0.24, 'rock')], [0.72, 0.12, 1.12, ...jkBloom(6, 4, 0.17, 5, 0.2, 0)], [1.0, -0.02, 1.08, ...jkBloom(6, 4, 0.17, 5, 0.2, 0)], [0.56, -0.38, 1.06, ...jkBloom(1, 4, 0.19, 5, 0.18, 0)],
    [0.08, -0.44, 0.74, ...jkBloom(3, 1, 0.2, 13)], [0.86, -0.6, 0.72, ...jkBloom(3, 4, 0.2, 14)], [1.16, -0.4, 0.82, ...jkBloom(4, 5, 0.15, 5, 0.16)], [1.3, -0.66, 0.56, ...jkBloom(1, 3, 0.17, 9)], [0.94, -0.88, 0.42, ...jkBloom(1, 4, 0.16, 6, 0.15)], [1.44, -0.3, 0.74, ...jkPolyps(3, 5, 3, 0.12, 0.11)],
    [0.5, 0.72, 0.76, ...jkFingers(1, 1, 4, 0.13, 0.42, 0.11)], [0.95, 0.66, 0.74, ...jkFingers(4, 4, 8, 0.24, 0.42, 0.1, 0.05, 0)], [1.5, 0.3, 0.64, ...jkFingers(4, 5, 6, 0.18, 0.44, 0.11, 0.1, -0.1)], [1.78, -0.12, 0.6, ...jkBloom(1, 5, 0.17, 6)], [1.72, -0.46, 0.5, ...jkBloom(4, 3, 0.14, 6)],
  ],
  2.25: [
    [-1.85, 0.42, 0.7, ...jkFingers(1, 1, 9, 0.26, 0.5, 0.1, -0.12, 0)], [-1.95, 0.76, 0.86, ...jkBloom(3, 4, 0.24, 11)], [-1.36, 0.6, 0.92, ...jkMound(6, 0, 0.42, 0.38, 0.34, 'net')], [-1.5, -0.16, 0.56, ...jkFingers(3, 6, 8, 0.22, 0.42, 0.085, 0.02, -0.16)],
    [-2.05, -0.02, 0.62, ...jkPolyps(4, 5, 5, 0.18, 0.12)], [-2.1, -0.4, 0.44, ...jkBloom(3, 4, 0.17, 12)], [-1.8, -0.58, 0.44, ...jkBloom(1, 0, 0.13, 7)],
    [-0.98, 0.18, 0.88, ...jkBloom(3, 4, 0.22, 6)], [-0.6, 0.5, 1.02, ...jkFrill(4, 5, 0.38, 0.6)], [-0.2, 0.72, 0.84, ...jkPolyps(3, 4, 3, 0.14, 0.13)], [-0.62, -0.22, 0.86, ...jkOctopus(1, 5, 0, 0.92)],
    [0.12, 0.1, 0.92, ...jkFrill(1, 0, 0.34, 2)], [0.5, 0.42, 1.0, ...jkFrill(1, 0, 0.38, 0.2)], [0.72, 0.02, 0.88, ...jkFrill(1, 0, 0.28, 4)], [0.92, 0.7, 0.74, ...jkFingers(1, 1, 4, 0.14, 0.42, 0.09, 0.08, 0)],
    [1.12, -0.36, 0.58, ...jkMound(2, 0, 0.72, 0.42, 0.4, 'rock')], [1.1, -0.12, 1.0, ...jkScallop(5, 6, 0.24, 0.2)], [0.74, -0.32, 0.94, ...jkBloom(3, 5, 0.2, 6, 0.16, 0)], [1.44, -0.36, 0.98, ...jkCone(6, 3, 0.42, 0.13, 1.1)],
    [0.34, -0.42, 0.66, ...jkPolyps(1, 0, 3, 0.12, 0.1)], [0.52, -0.72, 0.44, ...jkBloom(1, 4, 0.14, 9)], [0.28, -0.66, 0.44, ...jkBloom(4, 5, 0.11, 7)], [1.72, -0.72, 0.4, ...jkBloom(1, 4, 0.15, 6)], [1.42, -0.88, 0.32, ...jkBloom(4, 3, 0.12, 5)],
    [1.42, 0.46, 0.7, ...jkFingers(4, 5, 8, 0.24, 0.46, 0.1, 0.08, 0)], [1.78, 0.08, 0.8, ...jkBloom(3, 4, 0.24, 13)], [2.06, 0.3, 0.68, ...jkBloom(3, 5, 0.22, 13)], [2.0, -0.26, 0.6, ...jkBloom(3, 1, 0.22, 13)], [1.92, 0.68, 0.6, ...jkFingers(4, 4, 4, 0.14, 0.34, 0.09, 0.08, 0)], [2.16, -0.56, 0.4, ...jkBloom(4, 5, 0.13, 7)],
  ],
  2.75: [
    [-2.4, -0.08, 0.66, ...jkMound(2, 0, 0.42, 0.44, 0.42, 'rock')], [-2.35, 0.6, 0.76, ...jkFingers(3, 6, 6, 0.2, 0.5, 0.09, -0.08, 0)], [-1.72, 0.74, 0.78, ...jkFingers(4, 6, 6, 0.22, 0.44, 0.08)], [-1.86, 0.2, 0.98, ...jkOctopus(1, 5, 0, 0.9)], [-1.3, 0.46, 0.94, ...jkBloom(4, 0, 0.26, 12)], [-0.86, 0.5, 0.94, ...jkMound(2, 0, 0.38, 0.34, 0.36, 'net')], [-0.72, 0.82, 0.92, ...jkBloom(3, 4, 0.2, 10)],
    [-1.4, -0.02, 0.78, ...jkBloom(4, 1, 0.18, 12)], [-1.08, 0.08, 0.86, ...jkBloom(6, 4, 0.17, 5, 0.18)], [-0.74, 0.04, 0.8, ...jkPolyps(3, 4, 3, 0.16, 0.1, 1.4)],
    [-0.28, 0.22, 0.86, ...jkFingers(1, 1, 6, 0.16, 0.36, 0.085)], [0.28, 0.14, 0.98, ...jkBloom(5, 0, 0.5, 14, 0.05)], [0.1, 0.24, 1.14, ...jkFingers(3, 3, 5, 0.1, 0.24, 0.085, -0.05, 0.02)], [0.12, 0.72, 0.9, ...jkBloom(4, 5, 0.32, 5, 0.12)],
    [-0.12, -0.44, 0.62, ...jkBloom(3, 1, 0.15, 8)], [0.14, -0.62, 0.52, ...jkBloom(4, 5, 0.2, 13)], [0.6, -0.42, 0.78, ...jkFish(5, 6, 0, -0.2, 0.7)],
    [0.86, 0.5, 0.94, ...jkFrill(5, 4, 0.3, 1.2)], [1.3, 0.58, 0.88, ...jkBloom(4, 3, 0.28, 5, 0.12)], [1.34, 0.12, 1.06, ...jkFish(0, 6, 1, -0.15, 0.8, 1)], [1.0, -0.2, 0.72, ...jkFingers(1, 6, 9, 0.26, 0.44, 0.09, 0.06, -0.14)], [1.62, -0.32, 0.64, ...jkFingers(3, 4, 8, 0.24, 0.4, 0.1, 0.08, -0.12)],
    [1.86, 0.3, 0.84, ...jkMound(2, 0, 0.36, 0.36, 0.36, 'net')], [1.32, -0.78, 0.42, ...jkBloom(6, 4, 0.16, 5, 0.18)], [1.62, -0.86, 0.38, ...jkBloom(3, 1, 0.18, 12)], [2.02, -0.52, 0.5, ...jkBloom(1, 5, 0.18, 7)], [2.26, -0.14, 0.56, ...jkPolyps(4, 5, 5, 0.18, 0.12)], [2.32, 0.42, 0.62, ...jkBloom(3, 4, 0.2, 9)],
  ],
  6.25: [
    // The left end: whorls and green fingers over orange cups.
    [-5.95, 0.1, 0.8, ...jkBloom(3, 4, 0.34, 13)], [-5.98, 0.62, 0.86, ...jkBloom(4, 3, 0.3, 11)], [-5.5, 0.62, 0.9, ...jkBloom(1, 0, 0.26, 12)], [-5.05, 0.6, 0.82, ...jkFingers(1, 1, 9, 0.28, 0.42, 0.1, 0, -0.14)], [-5.42, 0.12, 0.9, ...jkBloom(3, 0, 0.3, 14)], [-4.95, 0.12, 0.84, ...jkMound(6, 0, 0.32, 0.24, 0.24, 'net')],
    [-4.72, -0.16, 0.92, ...jkFrill(4, 5, 0.34, 0.4)], [-5.02, -0.44, 0.7, ...jkFrill(1, 5, 0.27, 2)], [-4.36, -0.4, 0.72, ...jkFrill(1, 4, 0.24, 1)], [-5.46, -0.4, 0.62, ...jkBloom(3, 6, 0.2, 13)], [-5.16, -0.8, 0.38, ...jkPolyps(1, 5, 5, 0.2, 0.1, 1.5)], [-4.66, -0.76, 0.42, ...jkBloom(4, 5, 0.18, 12)], [-4.3, -0.78, 0.4, ...jkBloom(3, 4, 0.16, 12)],
    [-4.4, 0.52, 0.8, ...jkFingers(3, 6, 8, 0.22, 0.38, 0.08)], [-3.98, -0.26, 0.6, ...jkFingers(4, 6, 6, 0.2, 0.5, 0.1, 0, -0.16)], [-3.6, -0.44, 0.56, ...jkFingers(3, 6, 8, 0.22, 0.48, 0.09, 0.02, -0.18)],
    // A cone shell on its rock, the octopus, open blue water in front.
    [-3.5, 0.44, 0.78, ...jkMound(2, 0, 0.44, 0.34, 0.3, 'rock')], [-3.5, 0.5, 1.12, ...jkCone(6, 4, 0.4, 0.17, 1.9)], [-2.72, 0.5, 0.76, ...jkFingers(1, 1, 9, 0.24, 0.4, 0.1)], [-2.72, -0.22, 0.88, ...jkOctopus(1, 5, 0, 0.95)],
    [-1.95, 0.3, 0.86, ...jkMound(2, 0, 0.42, 0.4, 0.36, 'net')], [-1.42, 0.5, 0.86, ...jkMound(2, 0, 0.36, 0.34, 0.34, 'net')], [-2.0, 0.2, 1.16, ...jkBloom(3, 5, 0.24, 6, 0.16)], [-1.1, 0.32, 1.0, ...jkBloom(3, 4, 0.2, 6, 0.16)], [-1.24, -0.18, 0.9, ...jkFish(5, 6, 0, -0.1, 0.86)],
    [-0.72, 0.24, 0.84, ...jkPolyps(4, 4, 8, 0.24, 0.12)], [-0.66, 0.68, 0.84, ...jkPolyps(4, 4, 5, 0.2, 0.12)], [-0.86, -0.34, 0.66, ...jkBloom(4, 3, 0.22, 13)], [-0.5, -0.42, 0.6, ...jkBloom(5, 4, 0.16, 7)],
    // An open clam, then yellow and green fingers down to the front.
    [-0.12, 0.34, 0.94, ...jkScallop(3, 0, 0.36, 3)], [0.05, -0.3, 0.6, ...jkFingers(1, 1, 9, 0.26, 0.42, 0.1, 0, -0.16)], [0.6, -0.36, 0.58, ...jkFingers(5, 1, 7, 0.24, 0.46, 0.09, 0, -0.18)], [0.62, 0.36, 0.96, ...jkFrill(1, 5, 0.38, 0.8)], [0.2, 0.74, 0.86, ...jkBloom(4, 5, 0.24, 5, 0.12)],
    [1.06, 0.1, 0.84, ...jkBloom(3, 4, 0.2, 12)], [1.24, -0.34, 0.66, ...jkBloom(3, 0, 0.26, 14)], [0.98, -0.72, 0.42, ...jkBloom(3, 4, 0.18, 12)], [1.36, -0.76, 0.4, ...jkBloom(0, 1, 0.19, 9)],
    // The largest of the flowers, red and violet fingers in front of it.
    [1.72, 0.36, 0.94, ...jkBloom(3, 4, 0.54, 15, 0.05)], [1.68, 0.4, 1.1, ...jkPolyps(4, 4, 6, 0.16, 0.08)], [1.88, -0.42, 0.56, ...jkFingers(4, 6, 8, 0.24, 0.46, 0.09, 0.03, -0.18)], [2.46, -0.42, 0.56, ...jkFingers(3, 6, 9, 0.26, 0.46, 0.09, 0.03, -0.18)], [2.36, 0.12, 0.8, ...jkPolyps(5, 6, 4, 0.16, 0.12)],
    [3.0, 0.36, 0.76, ...jkMound(2, 0, 0.62, 0.46, 0.36, 'rock')], [2.72, 0.42, 1.08, ...jkPolyps(4, 1, 4, 0.14, 0.09)], [3.12, 0.42, 1.14, ...jkCone(1, 5, 0.42, 0.13, 1.3)], [3.46, 0.36, 1.02, ...jkCone(3, 4, 0.32, 0.1, 1.2)], [3.08, -0.16, 0.92, ...jkOctopus(6, 5, 4, 0.55)],
    // Green folds, blue fingers and another honeycomb at the right end.
    [4.2, 0.48, 0.9, ...jkFrill(1, 0, 0.4, 0)], [4.66, 0.4, 0.88, ...jkFrill(1, 0, 0.34, 2)], [3.92, -0.02, 0.72, ...jkFingers(1, 1, 8, 0.24, 0.36, 0.09)], [4.42, -0.34, 0.58, ...jkFingers(0, 6, 8, 0.26, 0.5, 0.1, 0.02, -0.18)], [5.02, -0.44, 0.54, ...jkFingers(3, 6, 7, 0.24, 0.48, 0.1, 0.02, -0.18)], [5.46, -0.2, 0.6, ...jkFingers(5, 6, 7, 0.22, 0.52, 0.1, 0.05, -0.14)],
    [5.4, 0.48, 0.82, ...jkMound(2, 0, 0.5, 0.42, 0.38, 'net')], [5.95, 0.0, 0.6, ...jkFingers(3, 3, 6, 0.2, 0.44, 0.09, 0.05, -0.1)], [6.08, 0.5, 0.66, ...jkMound(2, 0, 0.32, 0.34, 0.34, 'net')],
  ],
};
/** Where the net along the front leaves bare rock: from, to. */
const jkOasisBare = { 2: [9, 9], 2.25: [9, 9], 2.75: [0.75, 1.2], 6.25: [-3.3, -1.5] };

wide('k9d89db60', (h, u) => {
  const own = jkOasisList[u] ? u : u < 2.1 ? 2 : u < 2.5 ? 2.25 : u < 4 ? 2.75 : 6.25, wideAs = 1 + (own - 1) * 1.0533, k = h / wideAs, bare = jkOasisBare[own];
  const reef = jkReef(h, jkOasisList[own].map(([x, ...p]) => [x * k, ...p]));
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.74, 0.12, 0, 0.92);
    add(max(e, (z - 0.3 - 0.4 * smooth(-1, -0.1, y)) * 0.85), 0);
    if (dist() > 0.7) return dist() - 0.45;
    if (dist() < 0.06) {
      const X = x / k;
      if (y > -0.32 + 0.12 * sin(x * 3 + 1)) jkCarpet(x, y, z, [3, 1, 4, 0, 2]);
      else if (X > bare[0] && X < bare[1]) swell(0.03 * noise(x * 7, y * 7, z * 7, 3));
      else { const n = jkNet(x, y, z); swell((0.06 * n - 0.02) * smooth(0.05, 0.25, z)); if (n > 0.5) paint(-1, 6); }
    }
    reef(x, y, z);
    return min(dist(), 0.3);
  };
}, { step: 0.65 });

// --- Jelly Key: Coral Oases ---
// Old planks and beds of beads along the front of a grey rock. The 2.25u has one great cushion coral, a turtle and an elephant-ear coral;
// the space bar has blue plate corals, a turtle, boulders and yellow fans on its way from one end to the other.

/** A weathered board leaning against the front, `w` to either side. */
const jkPlank = (m, dark, w, turn = 0) => [w + 0.24, (x, y, z) => {
  const a = x * cos(turn) + y * sin(turn), b = y * cos(turn) - x * sin(turn), v = b * 0.7 + z * 0.714, n = z * 0.7 - b * 0.714, d = box(a, v, n, w - 0.03 * sin(v * 40), 0.17, 0.09, 0.02), was = dist();
  const k = sin(v * 38 + 4 * noise(a * 2, v * 5, 1, 3));
  add(d + 0.03 * smooth(0.2, 0.9, k), k > 0.75 ? dark : m);
  if (dist() < was && hypot(a - w * 0.45, v * 1.6) < 0.05) paint(-1, dark);
}];
/** An elephant-ear coral: one thick wavy wall round another, dripping down outside. */
const jkEar = (m, heart, R) => [R * 1.3, (x, y, z) => {
  const t = atan2(y, x), o = hypot(x, y), w = R * (1 + 0.07 * sin(t * 5) + 0.04 * sin(t * 11 + 1));
  add(max(o - w * (0.86 + 0.3 * z), z - 0.02, -0.5 - z) * 0.8 + 0.02 * sin(t * 13), z > -0.12 && o < w * 0.8 ? heart : m);
  add((hypot(o - w * 0.93, z - 0.05 - 0.05 * sin(t * 3)) - R * 0.15) * 0.85, m);
  add((hypot(o - R * (0.48 + 0.1 * sin(t * 2 + 1)), z - 0.02) - R * 0.12) * 0.8, m);
}];
/** Blue plates, one growing out over another. */
const jkPlates = (m, heart, R) => [R * 1.35, (x, y, z) => {
  for (let i = 0; i < 3; i++) {
    const a = x - R * [0, 0.42, -0.4][i], b = y - R * [0.1, -0.36, -0.28][i], c = z - [0.16, 0.02, -0.1][i], o = hypot(a, b), r = R * [0.72, 0.58, 0.55][i] * (1 + 0.08 * sin(atan2(b, a) * 3 + i * 2));
    const d = max(o - r, abs(c - 0.18 * (o / r) * (o / r)) - 0.045) * 0.8;
    if (d < dist()) add(d - 0.02, o > r * 0.72 || o < r * 0.2 ? heart : m);
  }
}];
/** A turtle from above, its head to the left, or to the right if k is negative. */
const jkTurtle = (shell, skin, ink, k, turn = 0) => {
  const e = cos(turn), f = sin(turn), way = sign(k); k = abs(k);
  return [0.62 * k, (x, y, z) => {
    x *= way;
    const a = (x * e + y * f) / k, b = (y * e - x * f) / k, c = z / k, d = egg(a, b, c, 0.32, 0.27, 0.24) * k;
    if (d < dist()) {
      // Five plates down the middle and a row round them.
      const q = b / 0.24, o = hypot(a / 0.3, q), g = min(abs(o - 0.62) * 0.3, o < 0.62 ? abs(abs(a) - 0.09) : abs(sin(atan2(b, a) * 4)) * 0.1);
      add(d, g < 0.022 ? ink : shell); if (c < 0.03) paint(-1, skin);
    }
    add(egg(a + 0.42, b, c - 0.02, 0.14, 0.1, 0.1) * k, abs(b) > 0.05 && a < -0.44 && a > -0.51 && c > 0.02 ? ink : skin);
    add(min(limb(a, abs(b), c, -0.22, 0.18, -0.02, -0.02, 0.47, 0.02, 0.1, 0.055), limb(a, abs(b), c, 0.24, 0.16, -0.02, 0.4, 0.3, 0, 0.07, 0.04)) * k, skin);
  }];
};
/** A starfish, or a star. */
const jkStar = (m, R, turn = 0, thick = 0.3) => [R * 1.1, (x, y, z) => {
  const v = y * jkReefC + z * jkReefS, n = z * jkReefC - y * jkReefS, t = (atan2(v, x) + turn) / (2 * PI / 5), a = (t - round(t)) * (2 * PI / 5), o = hypot(x, v), p = o * cos(a), q = o * abs(sin(a));
  add(max(q - (R - p) * 0.36, abs(n) - R * thick * (1 - 0.7 * p / R)) * 0.8 - 0.012, m);
}];

const jkOasesList = {
  2.25: [
    [-1.78, -0.68, 0.52, ...jkPlank(6, 14, 0.42, -0.04)], [0.7, -0.8, 0.44, ...jkPlank(6, 14, 0.36, 0.06)], [1.46, -0.8, 0.44, ...jkPlank(6, 14, 0.28, -0.3)],
    [-1.12, 0.32, 1.02, ...jkMound(8, 0, 0.58, 0.54, 0.52, 'brain')], [-2.02, 0.62, 0.74, ...jkFingers(11, 11, 5, 0.12, 0.62, 0.07, 0, 0)], [-1.84, 0.14, 0.86, ...jkPolyps(10, 9, 6, 0.24, 0.1)],
    [-2.0, -0.26, 0.72, ...jkMound(3, 0, 0.2, 0.2, 0.2, 'puff')], [-1.62, -0.28, 0.76, ...jkPolyps(4, 7, 4, 0.15, 0.1)], [-1.2, -0.38, 0.74, ...jkMound(3, 0, 0.26, 0.24, 0.24, 'puff')], [-0.82, -0.52, 0.66, ...jkPolyps(11, 1, 5, 0.18, 0.1)],
    [-0.38, -0.3, 0.8, ...jkPolyps(4, 7, 11, 0.32, 0.12)], [-0.56, -0.04, 1.34, ...jkFish(15, 13, 14, 0.12, -1.1, 16)],
    [0.02, 0.5, 0.88, ...jkFingers(10, 10, 14, 0.34, 0.42, 0.075, 0, -0.1)], [0.08, 0.42, 1.36, ...jkFish(12, 13, 14, 0.5, 0.62)], [-0.3, 0.78, 0.86, ...jkPolyps(10, 1, 5, 0.18, 0.09)],
    [0.1, -0.18, 0.82, ...jkMound(1, 0, 0.24, 0.2, 0.2, 'rock')], [0.56, -0.02, 0.82, ...jkMound(2, 0, 0.32, 0.32, 0.34, 'puff')], [0.58, 0.02, 1.28, ...jkTurtle(6, 11, 14, 0.92, 0.25)], [0.4, -0.42, 0.7, ...jkPolyps(2, 3, 9, 0.24, 0.1)],
    [0.62, 0.7, 0.82, ...jkFingers(4, 4, 6, 0.18, 0.4, 0.08, 0, 0)], [1.22, 0.14, 1.02, ...jkEar(7, 9, 0.54)], [1.28, 0.8, 0.8, ...jkFingers(11, 11, 6, 0.2, 0.46, 0.08, 0, 0)],
    [1.02, -0.5, 0.6, ...jkPolyps(3, 3, 8, 0.2, 0.08)], [1.78, -0.42, 0.66, ...jkPolyps(1, 5, 11, 0.3, 0.1)], [2.0, 0.12, 0.62, ...jkMound(3, 0, 0.32, 0.36, 0.34, 'puff')], [1.86, 0.62, 0.66, ...jkMound(3, 0, 0.3, 0.28, 0.3, 'puff')],
  ],
  6.25: [
    // Left end.
    [-5.86, -0.66, 0.52, ...jkPlank(6, 14, 0.46, -0.04)], [-6.0, 0.4, 0.8, ...jkFingers(11, 11, 6, 0.18, 0.5, 0.08, 0, 0)], [-5.98, -0.2, 0.74, ...jkMound(3, 0, 0.22, 0.2, 0.2, 'puff')], [-5.52, -0.14, 0.8, ...jkMound(3, 0, 0.3, 0.28, 0.28, 'puff')], [-5.4, 0.52, 0.88, ...jkMound(5, 0, 0.36, 0.34, 0.34, 'brain')], [-4.98, 0.5, 1.26, ...jkFish(12, 13, 14, 0.2, -0.76)],
    [-4.92, -0.26, 0.8, ...jkPolyps(4, 7, 10, 0.3, 0.13)], [-4.24, 0.22, 0.94, ...jkFingers(1, 1, 16, 0.32, 0.4, 0.08, 0, -0.1)], [-3.8, 0.72, 0.9, ...jkFingers(2, 9, 9, 0.24, 0.42, 0.075, 0, 0)], [-4.1, -0.38, 0.7, ...jkPolyps(2, 3, 5, 0.16, 0.08)],
    [-3.46, 0.32, 1.12, ...jkTurtle(6, 11, 14, -1.15, 0.15)], [-3.6, -0.24, 0.78, ...jkMound(5, 0, 0.24, 0.22, 0.22, 'puff')], [-3.16, -0.34, 0.76, ...jkPolyps(11, 10, 11, 0.3, 0.09)], [-2.88, 0.66, 0.82, ...jkPolyps(4, 4, 6, 0.22, 0.1)],
    // Two long boards, plate corals above them.
    [-3.18, -0.78, 0.46, ...jkPlank(6, 14, 0.52, -0.03)], [-2.2, -0.78, 0.46, ...jkPlank(6, 14, 0.46, -0.1)], [-2.86, -0.52, 0.72, ...jkStar(9, 0.18, 0.4)], [-2.52, 0.12, 0.92, ...jkPlates(15, 1, 0.5)], [-2.44, -0.4, 0.72, ...jkMound(3, 0, 0.26, 0.2, 0.2, 'puff')], [-2.32, 0.72, 0.88, ...jkMound(3, 0, 0.28, 0.24, 0.24, 'puff')],
    [-1.74, 0.08, 0.86, ...jkPlates(15, 1, 0.46)], [-1.84, 0.7, 0.9, ...jkPolyps(10, 11, 8, 0.24, 0.13)], [-1.24, 0.72, 0.92, ...jkPolyps(10, 11, 8, 0.24, 0.13)], [-1.24, -0.2, 0.76, ...jkFingers(9, 9, 9, 0.26, 0.5, 0.085, 0, -0.1)], [-0.78, -0.24, 0.74, ...jkFingers(7, 7, 9, 0.24, 0.3, 0.085, 0, -0.14)],
    // Blue boulders with a cave between them.
    [-0.66, 0.42, 0.86, ...jkMound(8, 0, 0.56, 0.4, 0.34, 'rock')], [-0.94, -0.68, 0.62, ...jkMound(3, 0, 0.24, 0.24, 0.24, 'puff')], [-0.42, -0.66, 0.62, ...jkMound(3, 0, 0.24, 0.24, 0.24, 'puff')], [-0.24, -0.12, 1.02, ...jkFish(15, 13, 14, 0.1, 0.7, 16)], [0.14, 0.56, 0.98, ...jkMound(8, 0, 0.42, 0.34, 0.34, 'rock')], [0.72, 0.28, 0.84, ...jkMound(8, 0, 0.36, 0.5, 0.4, 'rock')],
    [0.28, -0.04, 0.96, ...jkFish(12, 13, 14, 0, 0.8)], [0.32, -0.36, 0.68, ...jkPolyps(11, 11, 10, 0.32, 0.09)], [-0.02, -0.72, 0.6, ...jkStar(9, 0.2, 0.1)], [0.32, -0.7, 0.58, ...jkPolyps(1, 11, 4, 0.15, 0.13)],
    [0.98, -0.8, 0.44, ...jkPlank(6, 14, 0.44, -0.04)], [1.78, -0.76, 0.46, ...jkPlank(6, 14, 0.32, -0.16)], [0.94, 0.78, 0.86, ...jkFingers(11, 11, 6, 0.18, 0.44, 0.07, 0, 0)], [1.14, -0.12, 0.92, ...jkPolyps(4, 2, 5, 0.16, 0.11)], [1.56, 0.04, 0.8, ...jkMound(8, 0, 0.44, 0.36, 0.34, 'rock')], [1.54, 0.7, 0.86, ...jkFingers(10, 11, 8, 0.24, 0.46, 0.08, 0, 0)],
    [2.24, -0.24, 0.72, ...jkMound(8, 0, 0.28, 0.32, 0.36, 'rock')], [2.16, 0.36, 0.8, ...jkPolyps(11, 10, 12, 0.32, 0.1)], [2.36, 0.62, 1.24, ...jkMound(4, 14, 0.24, 0.22, 0.22, 'puff')],
    // Red, green and pink beds, then the last plates between yellow fans.
    [2.86, 0.34, 0.86, ...jkFingers(7, 7, 14, 0.34, 0.36, 0.09, 0, -0.1)], [3.66, 0.62, 0.92, ...jkFingers(9, 9, 12, 0.34, 0.46, 0.1, 0.05, 0)], [3.08, -0.28, 0.76, ...jkPolyps(11, 10, 13, 0.36, 0.12)], [2.96, -0.78, 0.5, ...jkPolyps(2, 1, 9, 0.28, 0.12)], [3.76, -0.34, 0.74, ...jkPolyps(10, 11, 10, 0.28, 0.09)],
    [4.12, -0.3, 1.02, ...jkFish(1, 7, 14, 0.2, 0.66)], [4.44, 0.18, 0.94, ...jkPlates(15, 1, 0.56)], [4.5, -0.8, 0.46, ...jkPlank(6, 14, 0.42, 0.03)], [5.3, 0.42, 0.86, ...jkFingers(9, 9, 12, 0.36, 0.56, 0.11, 0.1, -0.05)], [5.22, -0.5, 0.62, ...jkPolyps(3, 3, 12, 0.32, 0.09)], [5.06, -0.84, 0.36, ...jkPolyps(3, 3, 6, 0.18, 0.08)],
    [5.76, -0.24, 0.64, ...jkPolyps(3, 2, 10, 0.28, 0.09)], [6.02, 0.36, 0.64, ...jkMound(7, 13, 0.3, 0.32, 0.32, 'rock')], [5.86, -0.72, 0.42, ...jkMound(0, 1, 0.36, 0.3, 0.3, 'rock')],
  ],
};
/** Beds of beads along the front: from, to, material, how far apart. */
const jkOasesBeds = { 2.25: [[-1.36, -0.5, 5, 0.12], [-0.5, -0.02, 1, 0.19], [-0.02, 0.38, 11, 0.24], [0.38, 1.1, 2, 0.17], [1.1, 1.24, 3, 0.13]], 6.25: [[-5.4, -4.5, 11, 0.13], [-4.5, -3.68, 2, 0.21], [-2.6, -1.7, 5, 0.16], [5.2, 5.7, 3, 0.13]] };

wide('k1e5c2369', (h, u) => {
  const own = u < 4 ? 2.25 : 6.25, k = h / (1 + (own - 1) * 1.0533), beds = jkOasesBeds[own], reef = jkReef(h, jkOasesList[own].map(([x, ...p]) => [x * k, ...p]));
  return (x, y, z) => {
    begin();
    add(max(long(x, y, z, h, 0.86, 0.06, 0, 1.0), (z - 0.36 - 0.36 * smooth(-1, 0, y)) * 0.85), 0);
    if (dist() > 0.85) return dist() - 0.55;
    if (dist() < 0.06) {
      const X = x / k; let bed;
      if (y < -0.42) { for (const b of beds) if (X > b[0] && X < b[1]) bed = b; if (bed) jkCarpet(x, y, z, [bed[2]], bed[3]); }
      else if (y > 0.1 || u < 4) { bed = 1; jkCarpet(x, y, z, u < 4 ? [2, 11, 3, 10] : [0, 11, 0, 5, 0, 10], 0.17); }
      if (!bed) swell((0.06 * noise(x * 8, y * 8, z * 8, 7) - 0.02) * smooth(0.05, 0.25, z));
    }
    reef(x, y, z);
    return min(dist(), 0.3);
  };
}, { step: 0.6 });

// --- Jelly Key: The Immense Ocean series: Coral Odyssey ---
// The end of a sunken machine at the right: a toothed collar, a riveted band and a grille. A valve wheel on its box and a bent pipe stand
// next to it, and the reef has the rest. The space bar has a second band across it, and a porthole at the end of a pipe along the front.

/** A hand wheel lying on its hub. */
const jkWheel = (m, R) => [R * 1.35, (x, y, z) => {
  const v = y * 0.88 + z * 0.47, n = z * 0.88 - y * 0.47, o = hypot(x, v), t = atan2(v, x) / (2 * PI / 3), a = abs(t - round(t)) * (2 * PI / 3);
  add(hypot(o - R, n) - R * 0.24, m);
  add(max(hypot(o * sin(a), n) - R * 0.15, o - R), m);
  add(hypot(x, v, n * 0.7) - R * 0.26, m);
}];
/** Upright box with a rounded top and a little window at the front. */
const jkBox = (m, pane, a, b, c) => [hypot(a, b, c) + 0.04, (x, y, z) => {
  add(box(x, y, z, a - 0.08 * z, b, c, 0.05), m);
  add(box(x, y + b * 0.95, z - c * 0.5, a * 0.62, 0.06, c * 0.36, 0.02), pane);
}];
/** A pipe through the points of l, with rings of the other material round it. */
const jkPipe = (m, band, l, reach) => [reach, (x, y, z) => {
  let d = 9, w = 0, run = 0;
  for (let i = 0; i < l.length - 4; i += 4) {
    const a = l[i + 4] - l[i], b = l[i + 5] - l[i + 1], c = l[i + 6] - l[i + 2], q = hypot(a, b, c), t = clamp(((x - l[i]) * a + (y - l[i + 1]) * b + (z - l[i + 2]) * c) / (q * q)), o = hypot(x - l[i] - a * t, y - l[i + 1] - b * t, z - l[i + 2] - c * t) - l[i + 3];
    if (o < d) { d = o; w = run + q * t; } run += q;
  }
  const k = w / 0.17; add(d - (k - floor(k) < 0.45 ? 0.025 : 0), k - floor(k) < 0.45 ? band : m);
}];
/** The spotted creature: a round head over a fringe, two eyes. */
const jkBeast = (m, spot, ink, k) => [0.4 * k, (x, y, z) => {
  const v = (y * jkReefC + z * jkReefS) / k, n = (z * jkReefC - y * jkReefS) / k, a = x / k, was = dist();
  add(egg(a, v - 0.03, n, 0.3, 0.26, 0.22) * k, m);
  for (let i = -1; i < 2; i++) add(egg(a - 0.15 * i, v + 0.24, n + 0.02, 0.07, 0.12, 0.08) * k, m);
  if (dist() < was && n > 0) { if (hypot(abs(a) - 0.11, v + 0.08) < 0.05) paint(-1, ink); else if (min(hypot(a, v - 0.12), hypot(abs(a) - 0.18, v - 0.08), hypot(a, v - 0.25)) < 0.055) paint(-1, spot); }
}];
/** A hermit crab with a barrel on its back. */
const jkHermit = (barrel, crab, ink, k) => [0.5 * k, (x, y, z) => {
  const a = x / k, b = y / k, c = z / k, v = b * 0.6 + c * 0.8, n = c * 0.6 - b * 0.8, o = hypot(a, n);
  add((max(o - 0.17 - (abs(v - 0.02) < 0.04 || v > 0.2 ? 0.025 : 0), abs(v - 0.1) - 0.2) + (o < 0.11 && v > 0.2 ? 0.06 : 0)) * k * 0.9, o < 0.12 && v > 0.2 ? ink : barrel);
  add(min(egg(a, b + 0.18, c + 0.02, 0.17, 0.12, 0.12), limb(abs(a), b, c, 0.12, -0.2, 0, 0.32, -0.26, 0, 0.05, 0.05), egg(abs(a) - 0.34, b + 0.34, c, 0.08, 0.12, 0.07)) * k, crab);
  add((hypot(abs(a) - 0.07, b + 0.24, c - 0.1) - 0.045) * k, ink);
}];
/** Slotted bolts: where they are is worked out by whoever puts them in. */
const jkBolt = (x, y, z, m, r = 0.075) => { const d = sqrt(x * x + y * y + z * z) - r; if (d < dist()) add(d, m); };

const jkOdysseyList = {
  2.25: [
    [-1.42, 0.36, 0.72, ...jkFingers(1, 2, 24, 0.44, 0.62, 0.105, 0, -0.06)], [-2.0, 0.5, 0.72, ...jkFingers(1, 2, 7, 0.2, 0.34, 0.1, -0.05, 0)], [-1.76, -0.28, 0.98, ...jkFish(8, 9, 10, 0.2, -0.8)], [-0.86, 0.6, 1.2, ...jkFish(8, 9, 10, -0.2, -0.8)],
    [-1.98, -0.6, 0.46, ...jkPolyps(13, 13, 13, 0.34, 0.1)], [-1.66, -0.44, 0.6, ...jkPolyps(12, 10, 5, 0.16, 0.08, 1.4)], [-1.32, -0.62, 0.5, ...jkPolyps(14, 14, 7, 0.2, 0.09)], [-1.4, -0.26, 0.7, ...jkPolyps(14, 14, 5, 0.16, 0.09)],
    [-0.76, 0.16, 0.82, ...jkFingers(3, 11, 13, 0.32, 0.46, 0.11, 0, -0.14)], [-0.78, -0.36, 0.62, ...jkFingers(3, 12, 11, 0.3, 0.42, 0.11, 0, -0.26)],
    [0.18, 0.2, 0.74, ...jkBox(0, 9, 0.24, 0.24, 0.36)], [0.18, 0.18, 1.22, ...jkWheel(15, 0.25)], [0.04, -0.36, 0.62, ...jkPipe(15, 0, [0.02, 0.26, 0.1, 0.085, 0.02, 0.06, 0.08, 0.085, 0.12, -0.12, 0.04, 0.085, 0.26, -0.22, -0.08, 0.085], 0.5)],
    [0.56, -0.12, 0.92, ...jkBeast(6, 7, 10, 0.9)], [0.7, 0.36, 0.84, ...jkPolyps(11, 11, 15, 0.34, 0.11)], [0.44, 0.74, 0.8, ...jkPolyps(13, 13, 8, 0.26, 0.09, 1.3)], [1.12, 0.36, 1.02, ...jkOctopus(12, 7, 10, 0.62)],
    [1.02, -0.18, 0.74, ...jkPolyps(14, 14, 14, 0.32, 0.095)], [1.0, -0.64, 0.48, ...jkPolyps(12, 10, 7, 0.2, 0.08)], [1.3, -0.62, 0.46, ...jkFingers(7, 7, 6, 0.16, 0.42, 0.075, 0, -0.12)],
  ],
  6.25: [
    // Bead beds, a mound of fingers and a hermit crab, then the porthole and its pipe.
    [-6.0, -0.36, 0.62, ...jkPolyps(12, 12, 13, 0.36, 0.12)], [-5.42, -0.44, 0.6, ...jkPolyps(6, 10, 10, 0.26, 0.095)], [-6.1, 0.4, 0.72, ...jkPolyps(14, 14, 10, 0.3, 0.11)], [-5.4, 0.42, 0.7, ...jkFingers(1, 2, 20, 0.36, 0.56, 0.1, 0, -0.06)], [-5.96, 0.1, 1.04, ...jkFish(8, 9, 10, 0.25, -0.76)], [-5.72, 0.66, 1.2, ...jkFish(8, 9, 10, -0.2, 0.7)],
    [-4.92, -0.2, 0.86, ...jkBeast(7, 9, 10, 0.72)], [-4.98, -0.72, 0.44, ...jkPolyps(13, 10, 9, 0.26, 0.085, 1.3)], [-4.4, 0.56, 0.92, ...jkHermit(15, 12, 10, 0.86)], [-4.3, -0.32, 0.6, ...jkMound(0, 13, 0.44, 0.4, 0.26, 'rock')],
    [-3.72, 0.2, 0.94, 0.52, (x, y, z) => {
      const v = y * 0.88 + z * 0.47, n = z * 0.88 - y * 0.47, o = hypot(x, v);
      add(max(o - 0.32, abs(n + 0.05) - 0.06), abs(x * 0.8 + v * 0.6) < 0.035 + 0.16 * max(0, v * 0.8 - x * 0.6) && o < 0.24 ? 5 : 4);
      add(hypot(o - 0.34, n) - 0.085 - 0.02 * smooth(0.5, 0.9, cos(atan2(v, x) * 10)), 15);
    }],
    [-3.2, -0.4, 0.5, ...jkPipe(0, 15, [-0.5, 0.36, 0.26, 0.11, -0.44, 0.04, 0.16, 0.11, -0.16, -0.22, 0.02, 0.11, 1.1, -0.28, -0.02, 0.11], 1.25)], [-3.02, 0.12, 0.86, ...jkBeast(2, 11, 10, 0.86)], [-3.18, 0.66, 0.82, ...jkPolyps(14, 14, 12, 0.32, 0.1)],
    [-2.42, 0.3, 0.74, ...jkFingers(3, 11, 16, 0.4, 0.5, 0.11, 0, -0.1)], [-2.42, -0.26, 0.62, ...jkFingers(3, 3, 9, 0.28, 0.36, 0.11, 0, -0.2)],
    // Between the band and the middle.
    [-1.06, 0.6, 0.94, ...jkHermit(0, 12, 10, 0.8)], [-1.2, -0.06, 0.6, ...jkMound(9, 7, 0.34, 0.46, 0.22, 'rock')],
    [-0.12, 0.26, 0.72, ...jkFingers(1, 2, 26, 0.5, 0.66, 0.11, 0, -0.06)], [-0.64, -0.34, 0.66, ...jkPolyps(14, 14, 11, 0.3, 0.1)], [-0.1, -0.6, 0.5, ...jkPolyps(7, 10, 10, 0.28, 0.09)], [0.5, -0.32, 0.96, ...jkFish(8, 9, 10, 0.2, -0.8)], [0.38, -0.66, 0.48, ...jkFingers(14, 14, 6, 0.18, 0.3, 0.08, 0, -0.12)],
    [0.86, 0.5, 0.86, ...jkPolyps(14, 2, 12, 0.32, 0.12)], [1.02, 0.22, 1.12, ...jkFish(8, 9, 10, 0.15, 0.76)], [1.34, 0.02, 0.76, ...jkFingers(3, 11, 14, 0.34, 0.52, 0.12, 0, -0.14)], [1.36, -0.54, 0.5, ...jkFingers(3, 3, 7, 0.22, 0.28, 0.1, 0, -0.16)], [1.66, 0.52, 1.0, ...jkMound(14, 9, 0.3, 0.26, 0.2, 'puff')],
    [2.24, 0.16, 0.8, ...jkPolyps(13, 13, 18, 0.42, 0.1)], [2.22, -0.56, 0.52, ...jkPolyps(12, 10, 14, 0.34, 0.1, 1.4)], [2.74, 0.5, 0.96, ...jkBeast(11, 9, 10, 0.72)], [2.72, 0.04, 1.02, ...jkFish(8, 9, 10, 0.3, -0.74)],
    // The valve and the machine's end.
    [3.34, 0.0, 0.76, ...jkPolyps(11, 11, 18, 0.38, 0.11)], [3.22, 0.62, 0.8, ...jkPolyps(12, 12, 9, 0.26, 0.11)], [4.12, 0.3, 0.74, ...jkBox(0, 9, 0.26, 0.24, 0.36)], [4.12, 0.28, 1.22, ...jkWheel(15, 0.26)], [4.2, -0.3, 0.62, ...jkPipe(15, 0, [-0.06, 0.26, 0.1, 0.09, -0.04, 0.02, 0.06, 0.09, 0.08, -0.2, -0.04, 0.09], 0.42)],
    [4.66, 0.16, 0.78, ...jkPolyps(12, 12, 12, 0.3, 0.11)], [5.08, 0.48, 1.0, ...jkOctopus(7, 9, 10, 0.72)], [5.18, -0.2, 0.7, ...jkPolyps(11, 11, 14, 0.32, 0.1)], [5.2, -0.66, 0.44, ...jkPolyps(12, 10, 8, 0.22, 0.09)],
  ],
};

/** Bolts over the round bands: y, z. */
const jkOdysseyBolts = [0.16, 0.33, 0.5, 0.67, 0.84].map((t) => { const a = PI * t, k = 1 + 0.1 * abs(sin(2 * a)); return [1.06 * cos(a) * k, 1.12 * sin(a) * k]; });

wide('k81f1fe48', (h, u) => {
  const own = u < 4 ? 2.25 : 6.25, k = h / (1 + (own - 1) * 1.0533), reef = jkReef(h, jkOdysseyList[own].map(([x, ...p]) => [x * k, ...p]));
  // Where the machine starts, the band across a space bar, and the riveted plate along the front.
  const end = h - 0.92, hoop = own > 4 ? -1.72 * k : 99, plates = own > 4 ? [[-1.5 * k, 0.1 * k], [3.0 * k, 4.9 * k]] : [[-0.42, 0.86]];
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.86, 0.08, 0, 1.0);
    add(max(e, (z - 0.38 - 0.34 * smooth(-0.95, 0.1, y)) * 0.85), 0);
    if (dist() > 0.85) return dist() - 0.55;
    if (dist() < 0.06) {
      if (x > hoop && plates.some((p) => x > p[0] - 0.3 && x < p[1] + 0.2) && y < 0.2) { swell(0.03 * noise(x * 9, y * 9, z * 9, 4) * smooth(0.05, 0.25, z)); if (y > -0.5) paint(-1, 4); }
      else if (own > 4 && x < -2.9 * k && x > -4.8 * k) swell(0.05 * smooth(0.05, 0.25, z) * sin((y + 0.4 * x) * 14 + 5 * noise(x * 2, y * 2, z * 2, 3)));
      else jkCarpet(x, y, z, [13, 14, 0, 11, 12], 0.19);
    }
    // The barrel of the machine: rounded over from front to back.
    const s = x - end, near = s > -0.6 || abs(x - hoop) < 0.6, c = near ? Math.cbrt((abs(y) / 0.98) ** 3 + (max(z, 0) / 1.08) ** 3) - 1 : 1;
    if (s > -0.3 && c < 0.4) {
      const w = atan2(z * 0.92, y), t = w / (PI / 13);
      add(max(c + (t - floor(t) < 0.5 ? 0.0 : 0.07), abs(s - 0.1) - 0.11, -z) * 0.85, 0);
      add(max(c - 0.07, abs(s - 0.36) - 0.15, -z) * 0.85, 0);
      add(max(c + 0.03 + 0.12 * max(0, s - 0.5), s - 0.86, 0.3 - s, -z) * 0.85, 0);
      if (s > 0.52 && c > -0.16) {
        // Struts across the plate and slots down the end.
        const q = abs(w - PI / 2) / 0.62, g = abs(q - round(q) + (s - 0.68) * 1.6 * (w > PI / 2 ? 1 : -1));
        if (s > 0.83) { if (sin(y * 24) > 0.2) { swell(-0.05); paint(-1, 4); } } else if (g < 0.15 || s > 0.78) swell(0.05); else swell(-0.04);
      }
      for (const [a, b] of jkOdysseyBolts) jkBolt(s - 0.36, y - a, z - b, 9, 0.085);
    } else if (s > -0.6) add(max(-s - 0.1, c * 0.8, 0.1), 0);
    if (own > 4 && abs(x - hoop) < 0.6) {
      add(max(c - 0.06, abs(x - hoop) - 0.2, -z) * 0.85, 0);
      for (const [a, b] of jkOdysseyBolts) jkBolt(x - hoop, y - a, z - b, 9, 0.085);
    }
    if (y < -0.3 && z < 0.9) for (const [a, b] of plates) {
      const m = (a + b) / 2, w = (b - a) / 2, r = x - m;
      if (abs(r) > w + 0.4) continue;
      add(box(r, y + 0.84, z - 0.26 - (abs(r + 0.1) < w * 0.5 ? 0.1 : 0), w, 0.14, 0.2, 0.03), 0);
      const n = max(2, round(w / 0.24)), q = (r / (2 * w)) * n + n / 2, i = clamp(floor(q), 0, n - 1);
      jkBolt(r - ((i + 0.5) / n - 0.5) * 2 * w, y + 0.95, z - 0.4, 9, 0.075);
    }
    reef(x, y, z);
    return min(dist(), 0.3);
  };
}, { step: 0.6 });

// --- Jelly Key: Atlantis Coral collection ---
// Under the glass of the 1.25u lie a flared cup and a second one with eggs in it, under the 1.75u a great flower at the left and a
// knobbly round coral at the right. Daisies and small polyps fill what is between them, fans and buds the sides.

const jkAtlantisTop = {
  // x, y, radius, petals, kind: 0 great flower, 1 ribbed cup with eggs in it, 2 knobbly dome, 3 daisy, 4 round polyp; material of the small ones
  1.25: [[-0.42, -0.16, 0.5, 14, 1], [0.52, 0.12, 0.5, 9, 1], [0.0, 0.5, 0.2, 8, 3, 10], [0.36, 0.62, 0.16, 8, 3, 9], [-0.6, 0.52, 0.22, 7, 4, 7], [-0.28, 0.66, 0.11, 7, 4, 8], [0.08, -0.52, 0.13, 7, 4, 9], [0.36, -0.52, 0.16, 8, 3, 6], [0.7, -0.52, 0.12, 7, 4, 8], [0.84, 0.6, 0.13, 7, 4, 10], [-0.84, 0.36, 0.1, 7, 4, 9]],
  1.75: [[-0.6, 0.06, 0.66, 12, 0], [0.92, 0.12, 0.52, 9, 2], [0.12, 0.44, 0.2, 9, 3, 10], [0.2, -0.04, 0.17, 7, 4, 7], [0.1, -0.44, 0.22, 9, 3, 6], [0.42, 0.62, 0.15, 7, 4, 9], [0.44, -0.5, 0.17, 7, 4, 10], [0.74, -0.54, 0.17, 9, 3, 9], [-1.22, 0.56, 0.17, 9, 3, 7], [-1.24, -0.5, 0.18, 7, 4, 10], [1.22, 0.62, 0.15, 9, 3, 6], [1.24, -0.46, 0.15, 7, 4, 8], [-0.1, 0.68, 0.11, 7, 4, 8], [0.36, 0.26, 0.1, 7, 4, 9]],
};
/** Rows of things down the sides: how high, how far apart, how big, and what they are. */
const jkAtlantisSide = [[0.6, 0.44, 0.24, [9, 6, 7, 10, 6]], [0.27, 0.31, 0.15, [7, 9, 10, 11, 9, 6]], [0.09, 0.19, 0.07, [11, 9, 11]]];

wide('kc2d4348c', (h, u) => {
  const own = u < 1.6 ? 1.25 : 1.75, k = h / (1 + (own - 1) * 1.0533), top = jkAtlantisTop[own];
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.78, 0.07, 0, 1.0), 0);
    if (dist() > 0.1) return dist() - 0.03;
    if (z > 0.72) {
      // They lie a little below the glass, so the ones at the edges run on down the sides.
      for (const [cx, cy, R, n, kind, m] of top) {
        const p = x / k - cx - 0.12 * cx * (z - 0.96), q = y - cy + 0.4 * (z - 0.96), r = hypot(p, q);
        if (r > R * 1.04) continue;
        const t = (atan2(q, p) / (2 * PI)) * n + 0.2, o = abs(t - round(t)), e = ((0.5 - o) * r * 2 * PI) / n;
        if (r > R * (1.03 - 0.12 * smooth(0.3, 0.5, o))) continue;
        const s = r / R;
        if (kind === 0) {
          if (s < 0.24) { paint(-1, hypot(p - 0.02, q) < 0.05 ? 3 : 4); swell(0.035); }
          else if (s < 0.33) paint(-1, 2);
          else if (s < 0.5) { paint(-1, 1); swell(0.03); if (o < 0.18 && s < 0.45) paint(-1, 3); }
          else if (s < 0.56) { paint(-1, 2); swell(-0.01); }
          else { const b = hypot(o * r * 2 * PI / n, r - R * 0.8); paint(-1, b < 0.05 ? 3 : e < 0.024 ? 2 : 1); swell(b < 0.05 ? 0.045 : e < 0.024 ? -0.015 : 0.02); }
        } else if (kind === 1) {
          if (s > 0.55) { paint(-1, e < 0.022 ? 2 : 1); swell(0.05 * smooth(1.05, 0.75, s) - (e < 0.022 ? 0.03 : 0)); }
          else {
            const a = abs(((atan2(q, p) + 0.5) / (2 * PI / 3)) % 1 + 1.5) % 1 - 0.5, b = hypot(a * r * 2.1, r - R * 0.24);
            if (b < R * 0.2) { paint(-1, b < R * 0.07 ? 8 : 4); swell(0.03); } else { paint(-1, s > 0.46 ? 2 : 5); swell(-0.03); }
          }
        } else if (kind === 2) {
          const j = round(q / 0.16), i = p / 0.18 + (j & 1) * 0.5, b = hypot((i - round(i)) * 0.18, q - j * 0.16);
          swell(0.09 * sqrt(max(0, 1 - s * s)));
          if (s < 0.2) paint(-1, 4); else if (b < 0.034) paint(-1, 5); else if (b < 0.062) { paint(-1, 3); swell(0.012); } else paint(-1, e < 0.02 && s > 0.75 ? 2 : 1);
        } else if (kind === 3) { paint(-1, s < 0.3 ? 3 : e < 0.012 ? 0 : m); swell(s < 0.3 ? 0.035 : 0.02); }
        else { paint(-1, s < 0.42 ? (s < 0.2 ? 5 : 3) : m); swell(0.045 * sqrt(max(0, 1 - s * s))); }
        return dist();
      }
      if (z > 0.96) { const j = round(y / 0.13), i = x / 0.15 + (j & 1) * 0.5, v = noise(round(i) * 1.7, j * 2.3, 1, 6), d = hypot(i - round(i) + 0.5 * (v - 0.5), (y / 0.13 - j) * 0.87 + 0.7 * (noise(round(i) * 2.3, j * 1.9, 1, 9) - 0.5)); if (d < 0.38 && v > 0.45) { paint(-1, d < 0.14 ? 3 : v > 0.6 ? 9 : v > 0.5 ? 11 : 10); swell(0.015); } return dist(); }
    }
    const s = abs(x) - h > abs(y) - 1 ? sign(x) * (7 + y) : y < 0 ? x : 30 + x;
    for (let r = 0; r < 3; r++) {
      const [b, w, c, kinds] = jkAtlantisSide[r], i = round(s / w + r * 0.5), a = s - (i - r * 0.5) * w, g = (z - b - 0.05 * sin(i * 5)) * 0.9, m = kinds[((i % kinds.length) + kinds.length) % kinds.length];
      if (abs(a) > c || abs(g) > c) continue;
      if (m === 6 || m === 7) {
        // A fan opens downwards from a knob at its top.
        const f = g - c * 0.55, o = hypot(a, f), t = atan2(a, -f);
        if (o < c * 0.42) { paint(-1, 8); swell(0.03); return dist(); }
        if (o < c * 1.5 && abs(t) < 1.05) { const n = abs(sin(t * 5)); paint(-1, m); swell(n < 0.3 ? -0.02 : 0.025); return dist(); }
      } else {
        const o = hypot(a, g * 1.2); if (o > c) continue;
        paint(-1, m); swell(0.035 * (1 - (o / c) ** 2)); if (m === 9 && o < c * 0.4) paint(-1, 8); if (m === 10 && abs(sin((a + g) * 24)) < 0.35) paint(-1, 0); return dist();
      }
    }
    if (noise(s * 9, z * 9, 2, 5) > 0.72) paint(-1, 11);
    return dist();
  };
}, { step: 0.7 });

// --- Jelly Key: Crystal Veil Series: Space Odyssey ---
// Every width has a story of its own. 1.5u: a sleeping rocket and an astronaut on a planet. 1.75u: he rides the rocket among five planets.
// 2u: he is on a line from the lander, which stands on the moon beside a little house. 2.25u: he flies over marbled clouds, past a small rocket that has come down.

/** A marbled ball. */
const jkPlanet = (m, land, R, turn = 0.6, fine = 1) => [R + 0.02, (x, y, z) => {
  const d = sqrt(x * x + y * y + z * z) - R;
  if (d < dist()) add(d, sin((x * sin(turn) + y * cos(turn) + z * 0.35) * (7 + 2.6 / R) * fine + 4 * noise((x * 0.9) / R + R * 9, (y * 0.9) / R, (z * 0.9) / R, 2)) > 0.1 ? land : m);
}];
/** The astronaut from above, head to the back before he is turned. `fly` has him stretched out with his arms ahead. */
const jkSpaceman = (k, turn, fly) => {
  const e = cos(turn), f = sin(turn);
  return [0.78 * k, (x, y, z) => {
    const a = (x * e + y * f) / k, b = (y * e - x * f) / k, c = z / k, s = abs(a), was = dist();
    add(egg(a, b, c, 0.2, 0.25, 0.17) * k, 3);
    add((fly ? min(limb(s, b, c, 0.1, -0.16, 0, 0.12, -0.4, 0.02, 0.1, 0.09), limb(s, b, c, 0.12, -0.4, 0.02, 0.13, -0.56, 0, 0.09, 0.1)) : min(limb(s, b, c, 0.1, -0.14, 0.03, 0.2, -0.32, 0.1, 0.11, 0.095), limb(s, b, c, 0.2, -0.32, 0.1, 0.2, -0.5, 0.02, 0.095, 0.1))) * k, b < -0.45 ? 4 : 3);
    add((fly ? tube(s, b, c, [0.17, 0.12, 0, 0.085, 0.34, 0.24, 0.02, 0.08, 0.36, 0.44, 0.02, 0.08]) : tube(s, b, c, [0.17, 0.12, 0.02, 0.085, 0.36, 0.02, 0.06, 0.08, 0.42, -0.14, 0.12, 0.085])) * k, (fly ? b > 0.38 : b < -0.1) ? 4 : 3);
    if (dist() < was && (abs(b + 0.1) < 0.035 && s < 0.24 || (c > 0.1 && s < 0.075 && b > -0.04 && b < 0.08))) paint(-1, 4);
    if (fly) add(box(a, b - 0.02, c - 0.14, 0.14, 0.15, 0.1, 0.06) * k, 4);
    const q = b - 0.36, n = c - 0.12, d = sqrt(a * a + q * q + n * n) - 0.24;
    if (d * k < dist()) {
      add(d * k, 3);
      // The visor looks up and a little towards his feet.
      const v = fly ? n - 0.02 : q * 0.9 + n * 0.44, w = fly ? q : n * 0.9 - q * 0.44, g = rect(a, v, 0.17, 0.13, 0.1);
      if (w > 0) { if (g < 0) paint(-1, 5); else if (g < 0.04) paint(-1, 4); }
    }
  }];
};
/** A plump rocket on its belly, nose to the left before it is turned: two eyes, a booster on either side. */
const jkRocket = (k, turn) => {
  const e = cos(turn), f = sin(turn);
  return [0.6 * k, (x, y, z) => {
    const a = (x * e + y * f) / k, b = (y * e - x * f) / k, c = z / k, s = abs(b), was = dist();
    add(egg(a, b, c, 0.46, 0.2, 0.2) * k, a < -0.24 || a > 0.32 ? 7 : 6);
    add(egg(a - 0.12, s - 0.25, c + 0.04, 0.24, 0.095, 0.1) * k, a < 0 ? 7 : a > 0.24 ? 4 : 6);
    if (dist() < was && c > 0.08) { if (hypot(a + 0.12, s - 0.075) < 0.045) paint(-1, 5); else if (hypot(a - 0.12, b) < 0.06) paint(-1, 4); }
  }];
};
/** Only the head of his friend is above the surface: white, with a red cap and a yellow snout. */
const jkSpaceduck = [0.24, (x, y, z) => {
  const d = egg(x, y, z, 0.2, 0.18, 0.18);
  if (d < dist()) add(d, x < -0.1 && y > -0.04 ? 7 : hypot(x + 0.02, y + 0.13) < 0.1 ? (hypot(x - 0.02, y + 0.1) < 0.035 ? 5 : 10) : hypot(x - 0.1, y - 0.08) < 0.05 ? 4 : 6);
}];
/** A little rocket that has come down nose first, its fins in the air. */
const jkSpacewreck = [0.5, (x, y, z) => {
  add(egg(x - 0.16, y, z, 0.27, 0.21, 0.2), 8);
  add(limb(x, y, z, -0.12, 0, 0.02, 0.0, 0, 0, 0.13, 0.17), 4);
  add(min(egg(x + 0.2, y + 0.13, z - 0.06, 0.1, 0.09, 0.13), egg(x + 0.24, y - 0.12, z - 0.04, 0.1, 0.09, 0.12), egg(x + 0.24, y + 0.02, z + 0.06, 0.13, 0.08, 0.08)), 8);
}];
/** His dog, sitting up. */
const jkSpacedog = (k) => [0.42 * k, (x, y, z) => {
  const a = x / k, b = y / k, c = z / k;
  add(min(egg(a, b + 0.06, c, 0.15, 0.17, 0.15), limb(abs(a), b, c, 0.08, -0.12, 0, 0.12, -0.28, 0, 0.06, 0.06)) * k, 3);
  const h = egg(a + 0.03, b - 0.18, c - 0.12, 0.17, 0.15, 0.15) * k;
  add(h, c > 0.2 && hypot(abs(a + 0.03) - 0.07, b - 0.14) < 0.035 ? 5 : 6);
  add(egg(abs(a + 0.03) - 0.16, b - 0.24, c - 0.1, 0.06, 0.11, 0.07) * k, 4);
  add(limb(a, b, c, 0.1, -0.04, 0.05, 0.28, 0.06, 0.06, 0.05, 0.03) * k, 7);
}];
const jkSpaceHouse = [0.52, (x, y, z) => {
  add(box(x, y, z, 0.25, 0.21, 0.2, 0.04), 8);
  add(box(x, y, z + 0.19, 0.3, 0.27, 0.05, 0.03), 3);
  if (y < -0.17 && z > -0.14) { if (hypot(abs(x) - 0.12, z) < 0.07) paint(-1, 11); }
  add(max(abs(y) * 0.6 + (z - 0.32) * 0.8, abs(x) - 0.3, 0.13 - z) * 0.95, abs(x) > 0.24 || z < 0.18 ? 3 : 7);
}];
/** The lander: a round cabin on three feet with a cap on it. */
const jkLander = [0.5, (x, y, z) => {
  const o = hypot(x, y), t = atan2(y, x) / (2 * PI / 3), a = abs(t - round(t)) * (2 * PI / 3);
  add(egg(x, y, z, 0.27, 0.27, 0.2), 4); add(hypot(o - 0.27, z + 0.02) - 0.05, 3); add(egg(x, y, z - 0.18, 0.13, 0.13, 0.14), 5); add(ball(x, y, z - 0.33, 0.05), 3);
  add(limb(o * cos(a), o * sin(a), z, 0.24, 0, -0.04, 0.4, 0, -0.2, 0.05, 0.06), 3);
}];

const jkSpaceList = {
  1.5: [
    [-0.66, 0.4, 0.98, ...jkRocket(0.92, -0.15)], [0.3, 0.2, 1.04, ...jkSpaceman(0.86, -0.3)], [0.42, -0.42, 0.88, ...jkPlanet(8, 9, 0.34)], [-0.62, -0.3, 0.86, ...jkPlanet(11, 1, 0.25, 0, 0.7)], [0.5, 0.74, 0.84, ...jkPlanet(9, 11, 0.25, 0.2)], [1.24, 0.06, 0.62, ...jkPlanet(11, 9, 0.22, 1)], [-1.12, 0.62, 0.78, ...jkPlanet(8, 11, 0.16)],
    [-0.12, -0.46, 0.95, ...jkStar(10, 0.14, 0.3)], [0.98, 0.42, 0.93, ...jkStar(10, 0.14, 0.7)], [-0.98, -0.02, 0.95, ...jkStar(10, 0.12, 0.1)], [-0.74, -0.86, 0.56, ...jkStar(10, 0.12, 0.5)], [1.02, -0.5, 0.86, ...jkStar(10, 0.12, 0.2)],
  ],
  1.75: [
    [-0.82, 0.5, 0.98, ...jkPlanet(9, 11, 0.32, 0.3)], [-1.24, -0.02, 0.88, ...jkPlanet(1, 7, 0.25, 0.1, 0.8)], [-0.72, -0.24, 0.92, ...jkPlanet(11, 9, 0.18)], [0.06, -0.12, 1.02, ...jkRocket(1.02, 2.95)], [-0.04, 0.34, 1.1, ...jkSpaceman(0.78, 0.3)], [0.78, 0.46, 0.96, ...jkPlanet(11, 8, 0.32, 0.9)], [0.78, -0.4, 0.88, ...jkPlanet(8, 9, 0.42, 0.2)],
    [1.26, 0.42, 0.93, ...jkStar(10, 0.14, 0.3)], [-0.2, -0.5, 0.94, ...jkStar(10, 0.14, 0.1)], [-1.4, -0.52, 0.72, ...jkStar(10, 0.14, 0.6)], [-0.1, -0.88, 0.52, ...jkStar(10, 0.11, 0.5)], [1.36, -0.24, 0.84, ...jkStar(10, 0.11, 0.2)],
  ],
  2: [
    [-1.2, 0.4, 1.12, ...jkSpaceHouse], [-0.62, 0.62, 1.1, ...jkSpacedog(0.96)], [-0.66, -0.06, 1.12, ...jkLander], [0.42, 0.22, 1.04, ...jkSpaceman(0.98, -0.85)],
    [0, 0, 0.98, ...jkPipe(6, 4, [-0.52, -0.22, 0.02, 0.045, -0.3, -0.46, 0, 0.045, 0.02, -0.5, 0, 0.045, 0.2, -0.32, 0.01, 0.045, 0.26, -0.02, 0.03, 0.045], 0.75)],
    [0.56, -0.38, 0.95, ...jkStar(10, 0.17, 0.2)], [1.02, -0.08, 0.95, ...jkStar(10, 0.17, 0.5)], [1.24, 0.42, 0.93, ...jkStar(7, 0.15, 0.1)], [0.42, -0.9, 0.52, ...jkStar(10, 0.15, 0.1)], [-0.16, -0.72, 0.82, ...jkStar(10, 0.12, 0.3)], [0.0, 0.68, 0.93, ...jkStar(10, 0.12, 0)], [1.0, -0.62, 0.86, ...jkStar(10, 0.12, 0.6)],
  ],
  2.25: [
    [-0.78, 0.74, 0.9, ...jkPlanet(11, 9, 0.26, 0.2)], [-1.92, -0.12, 0.7, ...jkPlanet(1, 9, 0.29, 0.4, 0.8)], [-0.66, 0.2, 1.04, ...jkSpaceman(0.92, -1.45, true)], [0.12, 0.34, 0.98, ...jkSpaceduck], [-0.16, -0.32, 0.92, ...jkPlanet(8, 9, 0.29, 0.5)],
    [1.16, 0.22, 0.98, ...jkSpacewreck], [1.36, -0.42, 0.95, ...jkStar(10, 0.24, 0.2)], [0.62, 0.48, 0.94, ...jkStar(10, 0.13, 0.4)], [-1.36, -0.42, 0.93, ...jkStar(10, 0.14, 0.2)], [0.26, -0.74, 0.78, ...jkStar(10, 0.12, 0.1)], [1.74, 0.5, 0.92, ...jkStar(10, 0.11, 0.3)], [-1.36, 0.5, 0.93, ...jkStar(10, 0.12, 0.5)],
  ],
};
const jkSpaceCrater = [[-1.42, -0.34, 0.92, 0.2], [-1.02, -0.44, 0.94, 0.15], [-1.68, -0.62, 0.62, 0.17], [-1.28, -0.86, 0.58, 0.19], [-0.86, -0.84, 0.64, 0.15], [-1.56, -0.98, 0.26, 0.15], [-1.06, -1.0, 0.24, 0.16], [-0.7, -0.98, 0.32, 0.13], [-1.86, -0.12, 0.56, 0.17], [-1.8, 0.34, 0.66, 0.18], [-1.94, -0.6, 0.24, 0.14], [-1.62, 0.04, 0.93, 0.13]];

wide('k62bc3d24', (h, u) => {
  const own = u < 1.6 ? 1.5 : u < 1.9 ? 1.75 : u < 2.1 ? 2 : 2.25, k = h / (1 + (own - 1) * 1.0533), reef = jkReef(h, jkSpaceList[own].map(([x, ...p]) => [x * k, ...p]));
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.74, 0.12, 0.02, 0.96), X = x / k;
    add(e, 0);
    if (e > 0.75) return e - 0.6;
    const edge = own === 2 ? X + 0.52 + 0.16 * y + 0.16 * noise(x * 4, y * 4, z * 4, 3) : 1;
    if (edge < 0 && e < 0.3) {
      // The moon.
      swell(0.04 * smooth(0, -0.08, edge) + 0.03 * noise(x * 4, y * 4, z * 4, 6)); paint(-1, 1);
      for (const c of jkSpaceCrater) { const d = hypot(X - c[0], y - c[1], z - c[2]) / c[3]; if (d < 1.4) { swell(0.035 * smooth(0.45, 0.2, abs(d - 1)) - 0.09 * smooth(0.95, 0.4, d)); if (d < 0.72) paint(-1, 2); } }
    } else if (e < 0.03) {
      const n = noise(x * 1.7, y * 1.7, z * 1.7, 8);
      let veil = false;
      if (own === 2) { const r = hypot(X - 0.3, (y - 0.1) * 1.25 - 0.4 * (z - 0.96)); veil = r > 0.55 && sin(r * 11 + atan2(y, X) * 1.5 + 3 * n) > 0.45; if (X - y > 2.05 && z < 0.9) paint(-1, 11); }
      else if (own === 2.25) {
        // Clouds at the left, a crescent at the right.
        const c = hypot(X - 1.42, y + 0.22 + 0.3 * (0.96 - z)), g = hypot(X - 1.7, y + 0.12 + 0.3 * (0.96 - z));
        veil = noise(x * 2.3, y * 2.3, z * 1.2, 5) + 0.16 * sin(x * 4 - 2 * y) - 0.5 * smooth(-0.3, 0.7, X) > 0.54 || (c < 0.78 && g > 0.78) || (X - 0.35 * y > 2.02 && z < 0.9);
      } else veil = abs(sin(2.3 * x - 2.0 * y + 2.6 * z + 3 * n)) < 0.36;
      if (veil) paint(-1, 1); else if (noise(floor(x * 15), floor(y * 15), floor(z * 15), 5) > 0.965) paint(-1, 10);
    }
    reef(x, y, z);
    return min(dist(), 0.35);
  };
}, { step: 0.65 });

// --- Jelly Key: Cosmos Series: Celestial Sphere ---
// The clockwork stays round and in the middle, with the stone in it. Brackets with a scale on them stand to the left and the right.

/** Lenses in the front: x, z, half width, half height. */
const jkCelestialPod = [[0.2, 1.06, 0.18, 0.08], [-0.2, 1.04, 0.13, 0.07]];

wide('kb5a82631', (h) => {
  const more = h - 1, size = 0.74, out = h - 0.36;
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.72, 0.16, 0.03, 1.3);
    if (e > 0.3) return e - 0.12;
    add(e, 0);
    const ax = abs(x);
    if (dist() < 0.05 && z > 0.5) {
      let on = 0;
      if (z > 0.9) paint(-1, 1);
      if (z > 1.18) {
        const X = x / size, v = (y - 0.03) / size, R = hypot(X, v), a = atan2(v, X);
        if (R < 0.92) {
          paint(-1, 4);
          const teeth = (a / PI) * 15, t = abs(teeth - floor(teeth) - 0.5), cog = (a / PI) * 5, c = abs(cog - floor(cog) - 0.5);
          if (R > 0.84) on = t < 0.3 ? 2 : 0; else if (R > 0.74) on = 2;
          else if (R > 0.52 && R < 0.68) on = c < 0.34 ? 1 : 0;
          else if (R > 0.4 && R < 0.46) on = 1;
        } else {
          // A bracket: an arc with a foot at either end and, on the wider key, a scale along the inside.
          const b = ax - out + 0.3 * y * y, m = y / 0.13;
          if (abs(y) < 0.58) { if (abs(b) < 0.036 || (abs(abs(y) - 0.54) < 0.05 && b > -0.14 && b < 0.03)) on = 2; else if (more > 0.4 && b < -0.06 && b > -0.17 && abs(m - round(m)) < 0.24) on = 1; }
          else if (y < -0.6 && ax > 0.4 && ax < out - 0.1 && abs(y + 0.65) < 0.02) on = 1;
        }
      } else if (y < -0.4 && ax < h - 0.34) {
        // The front bends the lower half of it a second time: more arcs, with little lenses between them.
        const R = hypot(x / 0.72, (z - 1.2) / 0.46);
        if (R < 1) { paint(-1, 4); on = R > 0.86 || abs(R - 0.7) < 0.045 ? 2 : 0; for (const p of jkCelestialPod) { const d = disc(x - p[0], z - p[1], p[2], p[3]); if (d < 0.035) on = d > -0.02 ? 1 : 3; } }
        else if (abs(z - 0.8) < 0.024 && ax > 0.6) on = 1;
      } else if (ax > h - 0.34 && abs(y) < 0.75) {
        const R = hypot(y / 0.72, (z - 1.24) / 0.42);
        if (abs(R - 0.86) < 0.09 || (R < 0.7 && abs(sin(y * 24)) < 0.35)) on = 2;
      }
      if (on) { paint(-1, on === 3 ? 6 : on === 2 ? 3 : 2); swell(0.022); }
    }
    add(egg(x, y - 0.03, z - 1.24, 0.24, 0.24, 0.2), 5);
    return dist();
  };
}, { step: 0.6 });

// --- Jelly Key: Cosmos series: Astronaut odyssey ---
// The helmet of the 1.25u is broad and squarish like a television, with a wider galaxy, but there is still one astronaut in it and one planet.

wide('kd8bcd4bd', (h) => {
  const more = h - 1;
  return (x, y, z) => {
    begin();
    const X = sign(x) * max(0, abs(x) - more), ax = abs(x), sx = abs(X), q = (sx ** 3.4 + abs(y) ** 3.4) ** (1 / 3.4), r = hypot(x / (1 + more * 0.6), y);
    const dome = egg(q, 0, z - 0.42, 0.9, 0.9, 1.1), lid = (z - 1.16) * 0.95 - y * 0.31;
    add(smax(dome, lid, 0.05), 0);
    if (dist() > 0.5) return dist() - 0.1;
    carve(egg(x, y + 0.02, lid - 0.02, 0.66 + more, 0.68, 0.34), 0.05, 1);
    if (dist() < 0.04) {
      // Arms of the galaxy, winding out of the middle to the edge of the glass.
      const t = atan2(y, x / (1 + more * 0.4)), k = sin(t * 4 + r * 6.5 + 2.2 * noise(x * 2.2, y * 2.2, z * 2, 2));
      paint(-1, r < 0.2 ? 0 : k > 0.35 ? 1 : k < -0.25 ? 0 : 2);
    }
    // The astronaut, drifting with his feet to the right.
    const p = (x + 0.12) * 1.12, o = (y + 0.02) * 1.12, e = p * 0.86 + o * 0.5, f = o * 0.86 - p * 0.5, g = (z - 1.02) * 1.12;
    if (hypot(p, o, g) < 0.85) {
      add(egg(e, f, g, 0.17, 0.22, 0.17), g > 0.08 && abs(e) < 0.1 && abs(f - 0.02) < 0.08 ? 4 : 3);
      melt(min(tube(e, f, g, [0.1, -0.12, 0, 0.1, 0.22, -0.3, 0.12, 0.095, 0.36, -0.42, 0.08, 0.09]), tube(e, f, g, [-0.08, -0.14, 0, 0.1, -0.06, -0.36, 0.1, 0.09, -0.08, -0.54, 0.02, 0.09])), 0.03, 3);
      melt(min(tube(e, f, g, [0.14, 0.12, 0.02, 0.08, 0.36, 0.06, 0.06, 0.08]), tube(e, f, g, [-0.14, 0.1, 0.02, 0.08, -0.32, -0.04, 0.08, 0.08, -0.36, -0.2, 0.12, 0.075])), 0.03, 3);
      const n = f - 0.34, w = g - 0.16, d = hypot(e, n, w) - 0.2;
      add(d, 3);
      if (d < 0.05 && dist() >= d) { const b = n * 0.9 + w * 0.4, c = w * 0.9 - n * 0.4; if (c > 0 && rect(e, b, 0.145, 0.13, 0.1) < 0) paint(-1, 5); }
    }
    add(ball(x - 0.44, y - 0.4, z - 1.22, 0.23), 6);
    add(min(ball(x + 0.66, y + 0.06, z - 1.04, 0.085), ball(x - 0.36, y + 0.42, z - 0.96, 0.05), ball(x + 0.42, y - 0.52, z - 1.06, 0.045)), 12);
    // Collar, with a tab at the back.
    const edge = (q - 1.02 + 0.32 * max(0, z - 0.12)) * 0.95, c = smax(smax(edge, z - 0.56, 0.08), -z, 0.03);
    add(c, 7);
    add(box(x, y - 0.95, z - 0.42, 0.3 - 0.2 * max(0, y - 0.95), 0.1, 0.16, 0.05), 8);
    if (c < 0.05 && c <= dist() + 1e-6) {
      if (y < -0.5) {
        // Two padded vents either side of a latch.
        const v = rect(ax - 0.5 - more, z - 0.25, 0.33, 0.24, 0.12);
        if (v < 0) { paint(-1, 8); swell(0.07 * smooth(0, -0.05, v)); if (v < -0.075) { const i = floor((z + 9) * 9), a = ax * 8 + (i & 1) * 0.5; paint(-1, abs(a - floor(a) - 0.5) < 0.28 ? 10 : 9); swell(-0.05); } }
        else if (v < 0.035) paint(-1, 10);
        else if (hypot(ax - 0.09, (z - 0.28) * 0.6) < 0.035 || (abs(ax - 0.17 - 0.25 * (z - 0.2)) < 0.02 && z > 0.05)) paint(-1, 10);
        if (ax > 0.82 + more && z < 0.24) { paint(-1, 12); if (sin(y * 50) > 0.2) swell(0.03); }
      } else if (y > 0.14 + 0.35 * (z - 0.26)) paint(-1, y < 0.18 + 0.35 * (z - 0.26) ? 10 : abs(abs(X) - 0.5) < 0.03 && y > 0.6 ? 10 : 11);
      else if (sx > 0.7 && (hypot(y + 0.36, z - 0.28) < 0.05 || rect(y + 0.16, z - 0.4, 0.035, 0.12) < 0)) paint(-1, 10);
    }
    return dist();
  };
}, { step: 0.5 });
