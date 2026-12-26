// Sculpts that were only ever made for wide keys, such as space bars and Enter keys, modelled by eye from archive
// photos, with their colorways (same format as in colorways.js) and painted artwork (same format as in art.js).

import {
  add, ball, begin, box, carve, clamp, disc, dist, egg, lerp, limb, line, melt, paint, poly,
  rect, ring, smax, smin, smooth, swell, tube,
} from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { bar, long } from './wide.js';
import { cast } from './cast.js';

const { PI, abs, atan2, cos, floor, hypot, max, min, sign, sin, sqrt } = Math;

export const MATCHED36 = {}, ART36 = {};

// --- Archetype: Kolkrabba (2.25u) ---
// The octopus stretched out over a wide block: its head fills the left end, one long arm winds away to the right and loops round
// a sign cut into the stone, and shorter arms roll up over the front.

/** A smooth run through control points [x, y, z, radius, …], n steps to each. */
const kolkwCurve = (p, n = 3) => {
  const o = [], m = p.length / 4, at = (i, k) => p[min(m - 1, max(0, i)) * 4 + k];
  for (let i = 0; i < m - 1; i++) for (let j = 0; j < n; j++) for (let k = 0; k < 4; k++) {
    const t = j / n, a = at(i - 1, k), b = at(i, k), c = at(i + 1, k), d = at(i + 2, k);
    o.push(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t));
  }
  for (let k = 0; k < 4; k++) o.push(at(m - 1, k));
  return o;
};
/** The rolled-up end of an arm, from its outer turn inwards. u and v span the plane it lies in. */
const kolkwCurl = (c, u, v, R, turns, r1, r2, from, way = 1) => {
  const o = [], n = Math.ceil(turns * 11);
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = from + way * t * turns * 2 * PI, r = R * (1 - 0.86 * t);
    for (let k = 0; k < 3; k++) o.push(c[k] + r * (cos(a) * u[k] + sin(a) * v[k]));
    o.push(lerp(r1, r2, t));
  }
  return o;
};
/** An arm in short pieces, each with a ball around it: its points, how far along they are, and the cups on the side that `out` points to (from a point on it). */
const kolkwArm = (v, out, gap = 0.16, skip = 0) => {
  const n = v.length / 4, len = [0], o = [];
  let go = skip;
  for (let s = 0; s < n - 1; s += 5) {
    const p = v.slice(s * 4, (s + 6) * 4), m = p.length / 4, l0 = [], cups = [], c = [0, 1, 2].map((k) => { let t = 0; for (let i = 0; i < m; i++) t += p[i * 4 + k]; return t / m; });
    let R = 0;
    for (let i = 0; i < m; i++) R = max(R, hypot(p[i * 4] - c[0], p[i * 4 + 1] - c[1], p[i * 4 + 2] - c[2]) + p[i * 4 + 3]);
    for (let i = 0; i < m; i++) {
      l0.push(len[s + i]);
      if (i === m - 1) break;
      const a = p.slice(i * 4, i * 4 + 4), b = p.slice(i * 4 + 4, i * 4 + 8), t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = hypot(...t) || 1e-6;
      len[s + i + 1] = len[s + i] + l;
      for (; out && go < l; go += gap) {
        const f = go / l, e = [0, 1, 2].map((k) => lerp(a[k], b[k], f)), w = lerp(a[3], b[3], f), q = out(e), d = (q[0] * t[0] + q[1] * t[1] + q[2] * t[2]) / (l * l), g = q.map((x, k) => x - d * t[k]), h = hypot(...g) || 1;
        cups.push(e[0] + (g[0] / h) * w * 0.92, e[1] + (g[1] / h) * w * 0.92, e[2] + (g[2] / h) * w * 0.92, 0.032 + 0.14 * w);
      }
      go -= l;
    }
    o.push({ v: p, c, R: R + (out ? 0.05 : 0), cups, len: l0 });
  }
  return o;
};
let kolkwAt = 0;
const kolkwTube = (x, y, z, { v, len }) => {
  let d = 9;
  for (let i = 0, j = 0; i < v.length - 4; i += 4, j++) {
    const ax = x - v[i], ay = y - v[i + 1], az = z - v[i + 2], dx = v[i + 4] - v[i], dy = v[i + 5] - v[i + 1], dz = v[i + 6] - v[i + 2];
    const t = clamp((ax * dx + ay * dy + az * dz) / (dx * dx + dy * dy + dz * dz)), e = hypot(ax - dx * t, ay - dy * t, az - dz * t) - lerp(v[i + 3], v[i + 7], t);
    if (e < d) { d = e; kolkwAt = lerp(len[j], len[j + 1], t); }
  }
  return d;
};
const kolkwFrom = (c, n, k = 0.6) => (p) => { const a = p[0] - c[0], b = p[1] - c[1], d = p[2] - c[2], h = hypot(a, b, d) || 1; return [a / h + n[0] * k, b / h + n[1] * k, d / h + n[2] * k]; };
const KOLKWCURL = [-1.52, -0.58, 1.36], KOLKWSIDE = [-2.22, 0.02, 0.72], KOLKWBACK = [0.3, 0.7, 1.12];
const KOLKWARMS = [
  // The long one, round the sign and back.
  kolkwArm(kolkwCurve([-0.1, -0.2, 1.14, 0.26, 0.3, -0.54, 1.08, 0.24, 0.74, -0.62, 1.08, 0.225, 1.0, -0.2, 1.12, 0.215, 1.08, 0.28, 1.14, 0.205, 1.42, 0.6, 1.12, 0.19, 1.86, 0.48, 1.08, 0.17, 2.04, 0.06, 1.02, 0.15, 1.92, -0.4, 0.98, 0.125, 1.62, -0.56, 1.0, 0.095, 1.44, -0.44, 1.06, 0.06])),
  // The one behind it, which slips over the back edge.
  kolkwArm(kolkwCurve([0.0, 0.24, 1.16, 0.22, 0.46, 0.2, 1.1, 0.2, 0.74, 0.46, 1.08, 0.18, 0.98, 0.82, 0.98, 0.17, 1.5, 0.98, 0.84, 0.15, 2.0, 0.9, 0.8, 0.12, 2.2, 0.66, 0.8, 0.08])),
  kolkwArm(kolkwCurl(KOLKWBACK, [1, 0, 0], [0, 0.94, 0.3], 0.27, 1.2, 0.11, 0.05, 3.4, -1), kolkwFrom(KOLKWBACK, [0, -0.3, 1]), 0.15),
  // The wave under the eye that ends in the big curl.
  kolkwArm(kolkwCurve([0.34, -0.84, 0.84, 0.13, 0.0, -0.94, 0.84, 0.16, -0.36, -0.82, 0.98, 0.17, -0.74, -0.7, 1.12, 0.17, -1.12, -0.84, 1.08, 0.165, -1.46, -0.96, 1.08, 0.16]), () => [0, -0.75, -0.5], 0.19, 0.08),
  kolkwArm(kolkwCurl(KOLKWCURL, [1, 0, 0], [0, 0.88, 0.47], 0.45, 1.15, 0.15, 0.065, 4.8, -1), kolkwFrom(KOLKWCURL, [-0.1, -0.4, 0.8], 0.9), 0.15),
  // The heavy loop that hangs over the front, and the small curl on the end.
  kolkwArm(kolkwCurve([-0.42, -0.94, 0.7, 0.12, -0.66, -1.0, 0.46, 0.16, -1.1, -0.98, 0.34, 0.19, -1.56, -0.98, 0.4, 0.19, -1.94, -0.94, 0.64, 0.17, -2.06, -0.72, 0.94, 0.15]), () => [0, -0.3, 1], 0.18, 0.1),
  kolkwArm([-2.04, -0.6, 1.0, 0.13, -2.12, -0.4, 0.98, 0.12].concat(kolkwCurl(KOLKWSIDE, [0.15, 1, 0], [0.35, 0, 0.94], 0.26, 1.2, 0.11, 0.05, 2.2, -1)), kolkwFrom(KOLKWSIDE, [-1, 0, 0.4]), 0.15, 0.2),
].flat();

cast('d168bb3c', 'Archetype', 'Kolkrabba (2.25u)', 'body cup eye slit base sign', { cup: 'body', base: 'body', sign: 'base', slit: 'eye' }, (h) => (x, y, z) => {
  const ay = abs(y - 0.03);
  begin();
  add(long(x, y, z, h, 0.8, 0.1, 0, 0.98), 4);
  if (dist() > 1.2) return dist() - 1.05;
  if (dist() < 0.08) swell(0.05 * (noise(x * 5, y * 5, z * 5, 3) - 0.5));
  if (z > 0.8 && x > 1.1) {
    // The sign: a circle inside a triangle.
    const u = x - 1.52, v = y - 0.04, t = max(-v - 0.2, 0.87 * abs(u) + 0.5 * v - 0.2);
    carve(max(min(abs(t) - 0.035, abs(hypot(u, v + 0.02) - 0.1) - 0.03), 0.9 - z), 0.02, 5);
  }
  if (z > 0.4 && x < 0.9) {
    melt(egg(x + 1.34, y - 0.24, z - 1.12, 0.96, 0.76, 0.72), 0.05, 0);
    melt(egg(x + 0.42, y - 0.04, z - 1.2, 0.56, 0.48, 0.42), 0.2, 0);
    melt(limb(x, y, z, -0.3, 0, 1.24, 0.34, -0.02, 1.08, 0.34, 0.18), 0.12, 0);
    melt(limb(x, ay, z, -0.8, 0.24, 1.62, -0.2, 0.3, 1.5, 0.13, 0.09), 0.12, 0);
    if (dist() < 0.3) {
      melt(limb(x, ay, z, -0.62, 0.58, 1.22, -0.16, 0.54, 1.22, 0.07), 0.08, 0);
      add(egg(x + 0.4, ay - 0.46, z - 1.42, 0.19, 0.15, 0.15), 2);
      paint(max(abs(z - 1.44 + 0.9 * (ay - 0.5)) - 0.035, abs(x + 0.4) - 0.12, ball(x + 0.4, ay - 0.5, z - 1.44, 0.16)), 3);
    }
  }
  for (const f of KOLKWARMS) {
    const far = dist() + 0.04 + f.R, a = x - f.c[0], b = y - f.c[1], c = z - f.c[2];
    if (far < 0 || a * a + b * b + c * c > far * far) continue;
    let d = kolkwTube(x, y, z, f);
    if (d > dist() + 0.09) continue;
    if (d < 0.08) d -= 0.008 * cos(kolkwAt * 42);
    melt(d, 0.03, 0);
    if (d < 0.15) for (let i = 0; i < f.cups.length; i += 4) {
      const u = x - f.cups[i], v = y - f.cups[i + 1], w = z - f.cups[i + 2], e = u * u + v * v + w * w;
      if (e < 0.05) add(sqrt(e) - f.cups[i + 3], 1);
    }
  }
  if (dist() < 0.05) swell(0.025 * (noise(x * 7, y * 7, z * 7, 4) - 0.5));
  return dist();
}, { step: 0.75, defaults: { slit: '#17151a' } });
MATCHED36.kd168bb3c = [
  { name: 'Leviathan (HP) (SA)', finish: { body: { c: ['#2f9440', '#46b04c', '#3aa246'], mix: 'marble' }, cup: '#8cd47c', eye: '#3a3654', slit: '#141218', base: '#62627e', sign: '#33324a' } },
  { name: 'Sideshow (SA)', finish: { body: { c: ['#7c4a40', '#94604e', '#5c4038'], mix: 'marble' }, cup: '#d09a80', eye: '#28b8b8', slit: '#10484c', base: { c: ['#5c3e3a', '#3c4442', '#6c4840'], mix: 'marble', scale: 1.6 }, sign: '#2a2a2c' } },
  { name: 'KAT Atlantis (GMK)', finish: { body: { c: ['#4c4860', '#2c7474', '#5c5068', '#3c3c54'], mix: 'marble', scale: 1.3, flake: '#34d8b0', density: 0.05 }, cup: '#3cc8a4', eye: '#4cf0b4', slit: '#0c5c4c', base: { c: ['#4c4048', '#5c4c50'], mix: 'marble' }, sign: '#241e2a' } },
];

// --- B.o.B Handcraft: SA Backspace ---
// A tall two-unit key, black below and clear above, with foil shapes scattered through the clear part.

/** Foil shapes as [x, V, turn, color, size], later ones on top. */
const bobsaFoil = (() => {
  const o = [];
  for (let i = 0; i < 150; i++) {
    const a = (i * 0.7549 + 0.13) % 1, b = (i * 0.5698 + 0.31) % 1, c = (i * 0.4142 + 0.2) % 1, j = i < 56 ? 0 : 0.13;
    o.push([(a * 2 - 1) * 1.72 + j * sin(i * i), (b * 2 - 1) * 0.84 - 0.06 + j * cos(i * i * 1.7), (c - 0.5) * 3.4, floor(((i * i * 0.3819 + i * 0.137) % 1) * 97), 1.12 + 0.2 * c]);
  }
  return o;
})();
const bobsaHeart = (u, v) => { const a = abs(u); return min(hypot(a - 0.095, v - 0.06) - 0.105, max(0.71 * a - 0.7 * v - 0.13, v - 0.07)); };
const bobsaSnow = (u, v) => { const r = hypot(u, v); return r - 0.125 - 0.062 * cos(6 * atan2(v, u)); };
/** Which piece of foil is on top here, if any. Their edges, `rim` wide, are painted `edge`, or left dark. */
const bobsaMark = (shape, pieces, colors, rim = 0, edge) => (x, y, z) => {
  if (z < 0.62) return;
  const U = x + sign(x) * max(0, 1.2 - z) * 0.8, V = y + sign(y) * max(0, 1.2 - z) * 0.8;
  for (let i = pieces - 1; i >= 0; i--) {
    const [a, b, t, k, s] = bobsaFoil[i], du = U - a, dv = V - b;
    if (du * du + dv * dv > 0.08) continue;
    const c = cos(t), n = sin(t), d = shape((du * c + dv * n) / s, (dv * c - du * n) / s);
    if (d < 0) return d > -rim ? edge : colors[k % colors.length];
  }
};
ART36.bobsahearts = { paints: { red: '#e8202c', pink: '#ec34c0', green: '#30c860', gold: '#e8b02c', silver: '#e4e0e4', blue: '#2c6cd8' }, mark: bobsaMark(bobsaHeart, 46, ['red', 'silver', 'pink', 'red', 'green', 'gold', 'pink', 'red', 'blue', 'red', 'green'], 0.028) };
ART36.bobsasnow = { paints: { aqua: '#5ce0d4', mint: '#8cf0a8', lilac: '#8c98ec', gold: '#f0d050', silver: '#e0ecf4', sky: '#6cbcf0' }, mark: bobsaMark(bobsaSnow, 56, ['aqua', 'silver', 'lilac', 'mint', 'sky', 'aqua', 'gold', 'silver', 'mint', 'sky', 'lilac'], 0.02) };
ART36.bobsadots = { paints: { gold: '#d4b840', light: '#ecd878', mid: '#bca034', dark: '#8c7424' }, mark: bobsaMark((u, v) => hypot(u, v) - 0.115, 118, ['gold', 'light', 'gold', 'mid', 'gold', 'light', 'mid'], 0.03, 'dark') };

cast('5e765772', 'B.o.B Handcraft', 'SA Backspace', 'body', {}, (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.74, 0.12, 0.07, 1.2), 0);
  return dist();
}, { step: 0.8 });
MATCHED36.k5e765772 = [
  { name: '(Unknown)', art: 'bobsahearts', finish: { body: '#38373c' } },
  { name: '(Unknown)', art: 'bobsasnow', finish: { body: '#3c3c46' } },
  { name: '(Unknown)', art: 'bobsadots', finish: { body: '#38373c' } },
];

// --- BasilKeys: 2u Gertie ---
// The little hen drawn out to twice her width: a glossy loaf with a comb on the back edge, a round beak between two dot eyes, and wings on the ends.

cast('3543647f', 'BasilKeys', '2u Gertie', 'body comb beak eye wing', { wing: 'comb' }, (h) => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(bar(x, y, z, h, 0.72, 0.34, 0.2, 1.04), 0);
  if (z > 0.7 && ax < 0.8) {
    melt(egg(x, y - 0.66, z - 1.02, 0.18, 0.24, 0.22), 0.05, 1);
    add(ball(x, y + 0.02, z - 1.07, 0.155), 2);
    add(ball(ax - 0.44, y - 0.03, z - 1.04, 0.085), 3);
  }
  if (ax > h - 0.45) climbRaise(disc(y + 0.04, z - 0.5, 0.24, 0.2), 0.05, 4, 0.05);
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

const gertwPads = [[-1.3, 0.44, 0.34, 0.6], [1.52, 0.58, 0.2, 2.4], [0.84, -0.66, 0.22, 2.0], [1.62, -0.86, 0.17, 1.2]];
ART36.gertwpond = {
  paints: { leaf: '#249c30', vein: '#187424', petal: '#f48cb4', inner: '#f070a8', yolk: '#f4c84c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = x - 1.36, v = y + 0.36, r = hypot(u, v), a = atan2(v, u);
    if (r < 0.09) return 'yolk';
    if (r < 0.36 - 0.13 * abs(sin(a * 4))) return r < 0.2 && abs(sin(a * 4)) > 0.5 ? 'inner' : 'petal';
    if (hypot(x + 0.92, (y - 0.82) * 1.3) < 0.14) return 'petal';
    for (const [p, q, s, t] of gertwPads) {
      const d = hypot(x - p, y - q);
      if (d < s && !(abs(((atan2(y - q, x - p) - t + 9.425) % 6.283) - PI) < 0.24 && d > 0.06)) return abs(d - s * 0.6) < 0.025 && s > 0.3 ? 'vein' : 'leaf';
    }
  },
};
/** Flowers as [x, y, size, petals, turn]. */
const gertwFlowers = {
  daisy: [[-1.3, 0.72, 0.17, 5, 0.2], [-1.6, 0.4, 0.13, 5, 0.7], [-0.72, 0.74, 0.14, 5, 0.4]],
  rose: [[1.08, 0.56, 0.15, 5, 0.1], [1.52, 0.56, 0.18, 5, 0.5], [1.24, 0.24, 0.16, 5, 0.9]],
  plum: [[0.22, -0.62, 0.15, 4, 0.3], [0.0, -0.84, 0.12, 4, 0.8]],
  sky: [[1.32, -0.44, 0.15, 5, 0.3], [1.06, -0.7, 0.14, 5, 0.9], [1.52, -0.78, 0.14, 5, 0.6], [1.72, -0.42, 0.12, 5, 0]],
};
const gertwHearts = [[-1.64, -0.06], [-1.32, -0.12], [-1.56, -0.38], [-1.2, -0.42], [-1.36, -0.7], [-0.92, -0.62]];
const gertwLeaves = [[-1.44, 0.56, 0.6], [-1.6, 0.2, 1.4], [-1.02, 0.6, 2.4], [-0.6, 0.6, 0.6], [0.9, 0.42, 0.4], [1.3, 0.72, 0.2], [1.72, 0.46, 1.2], [1.2, 0.02, 1.5], [0.36, -0.76, 2.4], [0.08, -0.62, 0.5], [1.14, -0.4, 1.0], [0.94, -0.88, 0.4], [1.36, -0.94, 0.1]];
ART36.gertwgarden = {
  paints: { leaf: '#2c8c3c', daisy: '#f8f4e8', rose: '#f4a8e4', plum: '#f884cc', sky: '#80c8fc', yolk: '#f4a81c', white: '#fcf0f8', heart: '#c8a4d8', pad: '#2c7c38' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    for (const k in gertwFlowers) for (const [p, q, s, n, t] of gertwFlowers[k]) {
      const r = hypot(x - p, y - q);
      if (r < s * 0.36) return k === 'plum' || k === 'rose' ? 'white' : 'yolk';
      if (r < s * (0.62 + 0.42 * abs(cos((atan2(y - q, x - p) + t) * n * 0.5)))) return k;
    }
    for (const [p, q] of gertwHearts) if (bobsaHeart((x - p) * 1.55, (y - q) * 1.55) < 0) return 'heart';
    for (const [p, q, t] of gertwLeaves) { const c = cos(t), s = sin(t), a = x - p, b = y - q; if (disc(a * c + b * s, b * c - a * s, 0.13, 0.065) < 0) return 'leaf'; }
  },
};
MATCHED36.k3543647f = [
  { name: 'Amber', finish: { body: '#fca010', comb: '#f05020', beak: '#f05c28', wing: '#ec5a24' } },
  { name: 'Pond', art: 'gertwpond', finish: { body: '#64b8e8', comb: '#3088d8', beak: '#f0c040', wing: '#3c8cdc' } },
  { name: 'Garden', art: 'gertwgarden', finish: { body: '#b2c464', comb: '#1c6c3c', beak: '#f8a414', wing: '#2c7c38' } },
];

// --- Bogan Caps: Dirtnap (2u) ---
// Someone who has been in the ground a while, on a slab of earth and torn cloth: a round head at the back with its teeth showing, open ribs, guts
// spilling down the middle, and one long arm thrown out to the right. Stones and roots lie about. Seen only as raw clay.

const dirtnapGuts = kolkwCurve([-0.2, 0.2, 0.92, 0.08, -0.3, 0.02, 0.96, 0.09, -0.14, -0.1, 1.0, 0.095, 0.1, 0.04, 1.02, 0.095, 0.36, 0.08, 0.98, 0.09, 0.48, -0.1, 0.94, 0.085, 0.24, -0.18, 0.98, 0.09, 0.0, -0.32, 0.98, 0.09, -0.2, -0.34, 0.92, 0.085, -0.12, -0.52, 0.9, 0.08, 0.14, -0.5, 0.94, 0.08, 0.34, -0.38, 0.92, 0.075, 0.46, -0.52, 0.86, 0.06], 3);
const dirtnapArm = kolkwCurve([-0.08, 0.86, 1.14, 0.15, 0.2, 0.92, 1.18, 0.16, 0.5, 0.8, 1.1, 0.14, 0.72, 0.52, 0.98, 0.12, 0.9, 0.3, 0.94, 0.13], 3);
const dirtnapStones = [1.52, 0.72, 0.98, 0.27, 1.66, 0.36, 0.9, 0.15, -1.74, -0.84, 0.66, 0.15, -1.5, -0.78, 0.74, 0.11, -1.34, -0.94, 0.62, 0.15, 1.36, -0.46, 0.86, 0.095, 1.56, -0.5, 0.86, 0.12, -1.54, 0.34, 0.88, 0.085, -1.5, 0.56, 0.88, 0.075];
const dirtnapFolds = [
  [-1.8, -0.4, 0.8, 0.05, -1.3, -0.6, 0.8, 0.05, -0.7, -0.64, 0.8, 0.045, -0.24, -0.72, 0.78, 0.035],
  [-1.2, -0.84, 0.68, 0.045, -0.8, -0.86, 0.68, 0.05, -0.2, -0.84, 0.68, 0.035],
  [0.14, -0.68, 0.8, 0.04, 0.6, -0.6, 0.82, 0.055, 1.0, -0.42, 0.84, 0.055, 1.24, -0.32, 0.84, 0.04],
  [0.3, -0.86, 0.68, 0.04, 0.9, -0.76, 0.74, 0.06, 1.4, -0.78, 0.72, 0.06, 1.84, -0.72, 0.7, 0.04],
  [1.2, -0.26, 0.88, 0.045, 1.5, -0.34, 0.9, 0.05, 1.86, -0.62, 0.8, 0.055],
  [-1.02, 0.02, 0.84, 0.035, -0.66, -0.3, 0.84, 0.04, -0.3, -0.52, 0.84, 0.04, 0.0, -0.6, 0.84, 0.035],
  [0.74, 0.1, 0.84, 0.03, 0.62, -0.2, 0.84, 0.035, 0.36, -0.48, 0.84, 0.035, 0.0, -0.62, 0.84, 0.035],
  [0.36, 0.34, 0.86, 0.03, 0.8, 0.3, 0.86, 0.03],
];

cast('2c878415', 'Bogan Caps', 'Dirtnap (2u)', 'body figure gut stone', { figure: 'body', gut: 'body', stone: 'body' }, (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.86, 0.14, 0, 0.86), 0);
  if (dist() > 0.75) return dist() - 0.6;
  if (z > 0.5) {
    if (dist() < 0.12) {
      const rough = min(disc(x + 1.2, y + 0.3, 0.42, 0.2), disc(x - 0.6, y + 0.42, 0.26, 0.16), disc(x - 1.72, y + 0.02, 0.2, 0.26));
      swell(0.03 * (noise(x * 4, y * 4, z * 4, 5) - 0.5) + 0.12 * smooth(0.02, -0.08, rough) * (noise(x * 10, y * 10, z * 10, 7) - 0.35));
      for (const f of dirtnapFolds) melt(tube(x, y, z, f), 0.05, 0);
      // The corner of the cloth that hangs over the front.
      melt(smax(poly(x, y, [-0.22, -0.56, 0.16, -0.58, 0.1, -0.96, -0.1, -0.96]), z - 0.82 - 0.2 * (y + 0.6), 0.05), 0.03, 0);
    }
    for (let i = 0; i < dirtnapStones.length; i += 4) add(egg(x - dirtnapStones[i], y - dirtnapStones[i + 1], z - dirtnapStones[i + 2], dirtnapStones[i + 3] * 1.1, dirtnapStones[i + 3] * 0.92, dirtnapStones[i + 3] * 0.9), 3);
    if (dist() < 0.9) {
      if (hypot(x + 0.86, y - 0.42, z - 1) - 0.86 < dist()) {
        // The head, rings on its crown and teeth along the front, held between two strands.
        const px = x + 0.9, py = y - 0.62, r = hypot(px, py);
        add(smax(r - 0.35 + 0.1 * (z - 1), z - 1.22, 0.12), 1);
        if (dist() < 0.08 && z > 1.05 && r < 0.36) swell(0.02 * cos(r * 44) - 0.01);
        if (py < -0.1 && dist() < 0.2) for (let i = -1; i <= 1; i++) add(limb(px, py, z, i * 0.13, -0.3, 1.08, i * 0.12, -0.34, 0.88, 0.05), 1);
        add(tube(x, y, z, [-1.24, 0.66, 1.08, 0.08, -1.36, 0.42, 0.98, 0.09, -1.34, 0.26, 0.9, 0.07]), 1);
        add(tube(x, y, z, [-0.72, 0.36, 1.1, 0.075, -0.5, 0.24, 1.08, 0.09, -0.32, 0.04, 0.96, 0.08]), 1);
      }
      if (hypot(x + 1.04, y - 0, z - 0.92) - 0.9 < dist()) {
        // The near arm, bent, and a leg.
        melt(tube(x, y, z, [-1.72, -0.12, 0.88, 0.075, -1.4, 0.02, 0.96, 0.16, -1.02, 0.12, 0.98, 0.12, -0.66, 0.26, 0.96, 0.12]), 0.04, 1);
        add(tube(x, y, z, [-0.72, 0.14, 0.9, 0.09, -0.56, -0.12, 0.9, 0.1, -0.38, -0.28, 0.86, 0.08]), 1);
      }
      if (hypot(x + 0.06, y - 0.54, z - 1) - 0.66 < dist()) {
        // Ribs over a hollow, and something round beside them.
        add(egg(x + 0.08, y - 0.56, z - 0.84, 0.5, 0.34, 0.34), 1);
        if (dist() < 0.2) for (let i = 0; i < 4; i++) add(tube(x, y, z, [-0.36 + i * 0.13, 0.76 + i * 0.03, 1.08 + i * 0.03, 0.045, -0.34 + i * 0.13, 0.54, 1.2, 0.05, -0.24 + i * 0.1, 0.28, 1.04, 0.045]), 1);
        const q = hypot(x - 0.3, y - 0.48, z - 1.08);
        add(q - 0.21 - (q < 0.4 ? 0.016 * cos(hypot(x - 0.24, y - 0.44) * 50) : 0), 1);
      }
      if (hypot(x - 0.66, y - 0.46, z - 1) - 1 < dist()) {
        add(tube(x, y, z, dirtnapArm), 1);
        // The hand: a broad palm and long fingers.
        melt(egg(x - 1.04, y - 0.4, z - 0.92, 0.3, 0.2, 0.13), 0.08, 1);
        if (x > 0.6 && dist() < 0.3) add(min(tube(x, y, z, [0.92, 0.26, 0.94, 0.09, 1.08, 0.08, 0.94, 0.09, 1.2, 0.02, 0.9, 0.07]), tube(x, y, z, [1.1, 0.34, 0.98, 0.06, 1.3, 0.2, 0.96, 0.055, 1.42, 0.06, 0.9, 0.045]), tube(x, y, z, [0.86, 0.6, 1.0, 0.06, 1.14, 0.56, 1.0, 0.06, 1.38, 0.32, 0.94, 0.05])), 1);
      }
      if (hypot(x - 0.08, y + 0.18, z - 0.94) - 0.66 < dist()) add(tube(x, y, z, dirtnapGuts), 2);
    }
  }
  return dist();
}, { step: 0.72 });
MATCHED36.k2c878415 = [{ name: 'Unfinished Clay', finish: { body: '#a3a198', figure: '#b0aea6', gut: '#aeaca3', stone: '#a9a79e' } }];

// --- Crystal Pieces: Coral Reef (2.25u) ---
// A smooth black bar with a clear top, and under it a crowded reef from end to end with one clownfish in the middle.

/** What grows where: kind, x, y, size, part (1 coral, 3 pale, 4 accent, 5 sponge, 6 stone), turn. Later ones lie on top. */
const reefwAll = [
  ['mesh', 1.2, 0.08, 0.38, 1], ['wavy', 1.78, -0.36, 0.46, 1], ['lump', 0.86, 0.56, 0.36, 3], ['lump', -1.4, 0.56, 0.3, 1],
  ['tube', 1.86, 0.42, 0.13, 3], ['tube', 1.6, 0.36, 0.13, 3], ['tube', 1.7, 0.66, 0.14, 1], ['tube', 1.4, 0.6, 0.14, 1], ['tube', 1.98, 0.12, 0.1, 3],
  ['hole', 0.1, 0.66, 0.4, 4], ['hole', 0.62, 0.22, 0.34, 4], ['hole', 0.62, -0.16, 0.2, 4], ['hole', -0.34, 0.68, 0.28, 4],
  ['fan', 0.86, -0.7, 0.4, 3], ['cup', 0.12, -0.52, 0.46, 1], ['mesh', -0.28, -0.02, 0.28, 5], ['hand', -0.72, 0.44, 0.42, 1, 0.5],
  ['star', -0.86, -0.02, 0.4, 3], ['hole', -0.5, -0.62, 0.27, 4], ['stone', -0.92, -0.94, 0.26, 6], ['hand', -1.16, -0.7, 0.36, 3, 1.1],
  ['cup', -1.62, 0.1, 0.37, 1], ['cup', -1.62, -0.52, 0.38, 1], ['tube', -1.94, 0.5, 0.18, 3], ['tube', -2.06, 0.18, 0.12, 1], ['tube', -2.12, -0.06, 0.12, 3],
  ['tube', -2.08, -0.32, 0.13, 1], ['tube', -2.0, -0.6, 0.12, 1], ['tube', -1.3, -0.96, 0.16, 3], ['tube', -1.66, -0.98, 0.11, 1], ['tube', -1.22, 0.24, 0.1, 1],
];
let reefwPart = 0, reefwHigh = 0;
/** What is at this spot of the top? Sets the part and how far it stands up. */
const reefwLook = (x, y) => {
  reefwPart = 0; reefwHigh = 0;
  for (let i = reefwAll.length - 1; i >= 0; i--) {
    const [kind, a, b, s, m, t = 0] = reefwAll[i], u = x - a, v = y - b;
    if (abs(u) > s * 1.25 || abs(v) > s * 1.25) continue;
    const r = hypot(u, v), g = atan2(v, u), w = noise(x * 6, y * 6, 3, i);
    let d = r - s * (0.9 + 0.22 * w), part = m, high = 0.05;
    if (kind === 'tube') { d = r - s; if (r < s * 0.5) { part = 1; high = -0.04; if (m === 1) part = 9; } else if (r > s * 0.72 && w > 0.42) part = 2; }
    else if (kind === 'cup') { if (r > s * 0.72) { part = w > 0.36 ? 2 : m; high = 0.07; } else high = 0.02 - 0.05 * noise(x * 9, y * 9, 1, i); if (r < s * 0.7 && w > 0.62) part = 2; }
    else if (kind === 'mesh') { const n = noise(x * 9, y * 9, 2, i); part = n > 0.56 ? (m === 1 ? 2 : m) : n < 0.36 ? (m === 1 ? 1 : 9) : m; high = 0.03 + 0.06 * (n - 0.4); }
    else if (kind === 'hole') { const n = noise(x * 8, y * 8, 5, i); high = n < 0.36 ? -0.02 : 0.05; }
    else if (kind === 'fan') { d = max(r - s, 0.0 + u * 0.7 + v * 0.7 - s * 0.8); high = 0.05 + 0.03 * cos((u * 0.85 + v * 0.5) * 42); }
    else if (kind === 'star') { d = r - s * (0.74 + 0.24 * abs(cos(g * 3.5))); high = 0.06 + 0.04 * cos(g * 7) * smooth(0, s, r); if (cos(g * 7) > 0.55 && w > 0.4) part = 2; }
    else if (kind === 'wavy') { const n = sin(u * 13 + 3 * sin(v * 8)); part = n > 0.62 ? 2 : m; high = 0.03 + 0.03 * n; }
    else if (kind === 'hand') {
      d = 9;
      for (let k = -2; k <= 2; k++) { const e = t + k * 0.42, l = s * (1.15 - 0.12 * abs(k)); d = min(d, line(u, v, -0.25 * s, -0.25 * s, cos(e) * l * 0.9 - 0.1 * s, sin(e) * l * 0.9 - 0.1 * s, 0.055)); }
      high = 0.08;
    } else if (kind === 'lump') { high = 0.03 + 0.06 * w; if (w > 0.66) part = 2; }
    else high = 0.05 + 0.03 * w;
    if (d < 0) { reefwPart = part; reefwHigh = high * smooth(0, -0.05, d); return; }
  }
};

cast('217bf964', 'Crystal Pieces', 'Coral Reef (2.25u)', 'body coral rim pale accent sponge stone fish band line', { rim: 'pale', stone: 'sponge', line: 'body', accent: 'coral' }, (h) => (x, y, z) => {
  begin();
  add(bar(x, y, z, h, 0.74, 0.2, 0.12, 1.06), 0);
  if (z < 0.6) return dist();
  if (dist() > 0.07) return dist();
  // The front falls away, and the reef goes a little way down with it.
  const V = y < 0 ? y - 0.35 * max(0, 0.98 - z) : y, U = x + sign(x) * 0.3 * max(0, 0.98 - z);
  // The clownfish, nose to the right and a little towards the front.
  const px = x - 0.22, py = y - 0.24, p = px * 0.87 - py * 0.49, q = py * 0.87 + px * 0.49;
  const body = disc(p - 0.08, q, 0.46, 0.21), tail = disc(p + 0.48, q + 0.01, 0.17, 0.13), fish = min(smin(body, tail, 0.08), disc(p - 0.02, q - 0.17, 0.26, 0.1), disc(p - 0.02, q + 0.2, 0.12, 0.1));
  if (fish < 0.035) {
    swell(0.09 * smooth(0.035, -0.06, fish));
    const s = p + 0.8 * q * q, w = min(abs(s - 0.32) - 0.05, abs(s + 0.02) - 0.075, abs(s + 0.34) - 0.055);
    paint(-1, fish > -0.012 ? 9 : w < 0 ? 8 : w < 0.035 ? 9 : 7);
    paint(hypot(p - 0.44, q - 0.05) - 0.035, 9);
    return dist();
  }
  if (z > 0.68) { reefwLook(U, V); if (reefwPart) { swell(reefwHigh); paint(-1, reefwPart === 9 ? 0 : reefwPart); } }
  return dist();
}, { step: 0.6, defaults: { fish: '#c8202a', band: '#f4f0ee', line: '#141216' } });
const reefwBody = { c: '#1a1a20' };
MATCHED36.k217bf964 = [
  { name: 'Azure', finish: { body: reefwBody, coral: '#1868d0', rim: '#a8d8f4', pale: '#38a8e0', accent: '#f8941c', sponge: '#f0eae0', stone: '#c8c0b4' } },
  { name: 'Marmalade', finish: { body: reefwBody, coral: '#ec5410', rim: '#f8b83c', pale: '#f4cc28', accent: '#f4f0e4', sponge: '#2c74c8', stone: '#1c3c80' } },
  { name: 'Mauve', finish: { body: reefwBody, coral: '#7c38a8', rim: '#d0acdc', pale: '#ccb0dc', accent: '#f4d0ac', sponge: '#98e4b8', stone: '#48a874' } },
  { name: 'Onyx', finish: { body: reefwBody, coral: '#2a282e', rim: '#c0bcc4', pale: '#f0ecec', accent: '#e4e0e0', sponge: '#5c5a62', stone: '#4a484e' } },
  { name: 'Shamrock', finish: { body: reefwBody, coral: '#1cb824', rim: '#90ec40', pale: '#38cc84', accent: '#d8343a', sponge: '#e0e038', stone: '#c4c42c' } },
  { name: 'Crimson', finish: { body: reefwBody, coral: '#b4201c', rim: '#eca8a0', pale: '#f2ecec', accent: '#e4eaee', sponge: '#8c9ca8', stone: '#949ca4' } },
  { name: 'Rouge', finish: { body: reefwBody, coral: '#e04858', rim: '#f8b8b8', pale: '#f6c8cc', accent: '#e0d044', sponge: '#4ccc3c', stone: '#34ac2c' } },
  { name: 'Sandy', finish: { body: reefwBody, coral: '#dca424', rim: '#f8ecc8', pale: '#f4e4ac', accent: '#f2f0e6', sponge: '#30407c', stone: '#1e264a' } },
];

// --- Hunger Work Studio: 1.25u Blanks ---
// Plain sculpted keys one and a quarter wide, poured in swirled pearl, their flat top set off by a thin darker edge.

cast('8bc21fe3', 'Hunger Work Studio', '1.25u Blanks', 'body top rim', { top: 'body', rim: 'top' }, (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.72, 0.05, 0.06, 1.05), 0);
  if (z > 0.9 && dist() < 0.05) {
    const d = rect(x, y - 0.04, h - 0.29, 0.71, 0.12);
    paint(d, 2);
    paint(d + 0.1 + 0.08 * noise(x * 4, y * 4, 1, 5), 1);
  }
  return dist();
}, { step: 0.8 });
const hwsStar = (x, y) => { let d = abs(hypot(x, y) - 0.46) - 0.045; for (let i = 0; i < 5; i++) { const a = PI / 2 + i * 2.5133, b = a + 2.5133; d = min(d, line(x, y, 0.45 * cos(a), 0.45 * sin(a), 0.45 * cos(b), 0.45 * sin(b), 0.03)); } return d; };
ART36.hwsnevermore = {
  paints: { pink: '#f078c8', green: { c: '#1c2826', flake: '#30e080', density: 0.3 }, blue: { c: '#1a2430', flake: '#3c90f0', density: 0.24 } },
  mark(x, y, z) {
    if (z > 0.9 && hwsStar(x, y - 0.04) < 0) return 'pink';
    if (z > 0.62 + 0.3 * noise(x * 3, y * 3, 0, 2)) return noise(x * 3, y * 3, z * 3, 8) > 0.5 ? 'green' : 'blue';
  },
};
MATCHED36.k8bc21fe3 = [
  { name: 'I’m a Thyst (Photo credit: ipee9932cd)', finish: { body: { c: ['#3a2070', '#4c2890', '#2e1c58'], mix: 'marble' }, top: { c: ['#4c4a88', '#7440b4', '#544c94'], mix: 'marble', scale: 1.4, flake: '#8c70d8', density: 0.1 }, rim: { c: '#4a5080', flake: '#6c78ac', density: 0.14 } } },
  { name: 'I’m Earled', finish: { body: { c: ['#148450', '#1c9c60', '#107044'], mix: 'marble' }, top: { c: ['#3cb074', '#90e0a0', '#58c488'], mix: 'marble', scale: 1.3, flake: '#d8f8d0', density: 0.24 }, rim: { c: '#5c9484', flake: '#88b8a8', density: 0.14 } } },
  { name: 'I’m Spinel Right Round, Baby', finish: { body: { c: ['#c80c40', '#e01850', '#b00c3c'], mix: 'marble' }, top: { c: ['#d81450', '#f43c80', '#c80c44'], mix: 'marble', flake: '#ff90b8', density: 0.12 }, rim: '#d01448' } },
  { name: 'I’m Jacked', finish: { body: { c: ['#e07014', '#f08420', '#cc5c10'], mix: 'marble' }, top: { c: ['#f0a030', '#ffd860', '#f8b840'], mix: 'marble', scale: 1.2, flake: '#fff0a8', density: 0.18 }, rim: { c: '#c07850', flake: '#dc9c70', density: 0.14 } } },
  { name: 'Black Summer: Nevermore', art: 'hwsnevermore', finish: { body: '#2c2a2e' } },
  { name: 'I’m Ron, Man', finish: { body: { c: ['#8c0e0a', '#b01610', '#6c0a08'], mix: 'marble', clear: 0.3 }, top: { c: ['#f04440', '#7c4a50', '#dc302c', '#f4544c'], mix: 'marble', scale: 1.4, flake: '#f0b8b0', density: 0.16 }, rim: { c: '#80626a', flake: '#bca4aa', density: 0.18 } } },
];

// --- Zy.cap: Climber Blanktronault 2.25u ---
// The astronaut seen from behind, climbing up the front of a wide key along a rope, with a square pack on the back. On the right a finned rocket
// takes off towards the far corner, trailing fire and smoke.

/** Lays a flat shape on whatever is there, h high. */
const climbRaise = (d, h, m, k = 0.03) => { const b = dist(); add(smax(d, b - h, k), m); };
const climbRope = kolkwCurve([-0.6, 0.98, 0.86, 0.05, -1.0, 0.9, 1.04, 0.05, -1.32, 0.78, 1.08, 0.055, -1.5, 0.58, 1.08, 0.055, -1.78, 0.28, 1.1, 0.055, -1.8, -0.1, 1.08, 0.055, -1.88, -0.32, 1.08, 0.055, -2.06, -0.42, 0.92, 0.055, -2.16, -0.62, 0.72, 0.055, -2.26, -0.9, 0.38, 0.055, -2.32, -0.98, 0.1, 0.055], 3);

cast('bad41469', 'Zy.cap', 'Climber Blanktronault 2.25u', 'body suit visor knob pack button strap rope boot rocket fin window lens band flame smoke', { rope: 'body', boot: 'suit', strap: 'suit', knob: 'button', lens: 'fin', band: 'window', smoke: 'suit', flame: 'smoke' }, (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.7, 0.07, 0.03, 1.05), 0);
  if (dist() > 0.7) return dist() - 0.55;
  if (x < -0.3) {
    add(tube(x, y, z, climbRope), 7);
    // Legs over the front edge, seat, belt, back.
    if (y < 0.2) {
      melt(tube(x, y, z, [-1.32, -0.68, 0.96, 0.17, -1.45, -0.82, 0.76, 0.13]), 0.03, 1);
      melt(tube(x, y, z, [-1.06, -0.68, 0.96, 0.17, -0.82, -0.78, 0.84, 0.12]), 0.03, 1);
      add(min(egg(x + 1.48, y + 0.94, z - 0.64, 0.14, 0.13, 0.13), egg(x + 0.64, y + 0.86, z - 0.78, 0.17, 0.12, 0.13)), 8);
      const b = dist();
      add(box(x + 1.19, y + 0.36, z - 1.12, 0.27, 0.3, 0.14, 0.1), 1);
      if (dist() < b) paint(max(abs(y + 0.62) - 0.045, 0.8 - z), 6);
    }
    // Arms: one hand on the rope, the other flat on the wall.
    const bare = dist();
    add(tube(x, y, z, [-1.38, -0.2, 1.14, 0.11, -1.62, -0.1, 1.14, 0.105, -1.74, 0.14, 1.13, 0.09]), 1);
    add(tube(x, y, z, [-0.98, -0.24, 1.14, 0.11, -0.66, -0.22, 1.14, 0.11, -0.6, 0.02, 1.14, 0.095]), 1);
    if (dist() < bare && dist() < 0.05) swell(0.012 * cos(x * 40 + y * 30));
    add(min(egg(x + 1.78, y - 0.24, z - 1.14, 0.09, 0.1, 0.09), egg(x + 0.58, y - 0.16, z - 1.13, 0.09, 0.12, 0.08)), 8);
    // Helmet from behind and to the side: a round cover on it, the visor looking up to the right.
    add(ball(x + 1.14, y - 0.18, z - 1.24, 0.3), 1);
    melt(limb(x, y, z, -1.2, 0.36, 1.42, -1.14, 0.48, 1.3, 0.05), 0.04, 1);
    add(egg((x + 0.93) * 0.94 + (y - 0.2) * 0.34, (y - 0.2) * 0.94 - (x + 0.93) * 0.34, z - 1.36, 0.13, 0.2, 0.17), 2);
    add(egg(x + 1.2, y - 0.14, z - 1.5, 0.13, 0.13, 0.08), 3);
    // The pack.
    add(box(x + 1.19, y + 0.35, z - 1.26, 0.235, 0.23, 0.13, 0.05), 4);
    if (z > 1.3) add(min(box(x + 1.28, y + 0.35, z - 1.4, 0.075, 0.15, 0.04, 0.02), max(hypot(x + 1.09, y + 0.27) - 0.075, abs(z - 1.4) - 0.04), box(x + 1.09, y + 0.45, z - 1.4, 0.065, 0.055, 0.04, 0.02)), 5);
  } else if (z > 0.5) {
    // The rocket: p runs from its tail to its nose.
    const px = x - 0.74, py = y - 0.04, p = px * 0.817 + py * 0.576, q = py * 0.817 - px * 0.576;
    const w = 0.375 * sqrt(max(0.001, 1 - ((p - 0.5) / (p > 0.5 ? 0.98 : 1.0)) ** 2)), hull = max(abs(q) - w, 0.06 - p, p - 1.46) * 0.8;
    const bare = dist();
    add(smax(hull, z - 1.08 - 0.62 * w, 0.1), 9);
    if (dist() < bare) { paint(1.18 - p, 10); paint(abs(p - 0.68) - 0.035, 13); }
    add(max(hypot(p - 0.94, q) - 0.145, abs(z - 1.2) - 0.12), 11);
    paint(max(hypot(p - 0.94, q) - 0.085, 1.0 - z), 12);
    climbRaise(poly(p, abs(q), [0.56, 0.3, 0.26, 0.26, 0.0, 0.52, 0.2, 0.57, 0.42, 0.47]), 0.12, 10);
    add(smax(poly(p, q, [0.58, 0, 0.44, 0.13, 0.16, 0.08, 0.08, 0, 0.16, -0.08, 0.44, -0.13]), z - 1.4, 0.05), 10);
    add(min(ball(p - 0.0, q - 0.1, z - 1.1, 0.1), ball(p - 0.0, q + 0.1, z - 1.1, 0.1)), 9);
    // Fire, then smoke, broken into lumps at the end.
    const f = poly(p, q, [-0.14, 0.17, -0.14, -0.17, -0.7, -0.3, -0.96, -0.2, -0.92, 0.26, -0.6, 0.26]);
    const ground = dist();
    climbRaise(f, 0.13, 15, 0.06);
    if (dist() < ground && dist() < 0.06) {
      if (p < -0.5) swell(0.07 * (noise(x * 11, y * 11, z * 11, 3) - 0.4));
      carve(max(line(p, q, -0.12, 0, -0.55, 0.0, 0.02), 1.08 - z), 0.02, 15);
      paint(-0.4 - p + 0.12 * noise(x * 8, y * 8, 1, 2), 14);
    }
  }
  return dist();
}, { step: 0.65, defaults: { suit: '#f0efec', visor: '#1c1c22' } });

const climbDots = (x, y, k, r, seed) => { const a = floor(x * k), b = floor(y * k), n = noise(a * 3.7, b * 5.3, 1, seed), m = noise(a * 5.1, b * 2.9, 7, seed); return n > 0.42 && hypot(x * k - a - 0.3 - 0.4 * m, y * k - b - 0.3 - 0.4 * n) < r * k; };
/** Craters with a tail: x, y, size, which way the tail points. */
const climbPits = [[-1.76, 0.74, 0.13, 3.9], [-0.72, 0.62, 0.11, 4.6], [-0.1, 0.62, 0.15, 3.8], [0.2, 0.28, 0.11, 2], [-1.8, -0.4, 0.13, 2.4], [1.66, -0.24, 0.1, 3.8], [0.74, -0.78, 0.1, 5.8], [1.62, -0.72, 0.1, 5.8], [2.0, 0.42, 0.1, 4.5]];
/** Swirled rock, light at one end and dark at the other, with specks and small craters. */
const climbSky = (way) => ({
  paints: { deep: '#54585e', mid: '#888e94', pale: '#b8c0c6', star: '#dce4ea', pit: '#44484e', grey: '#6a6c70', fire: '#e8481c', spark: '#f8a81c' },
  mark(x, y, z, m) {
    if (m === 'flame') return noise(x * 9, y * 9, z * 9, 4) > 0.5 ? 'spark' : 'fire';
    if (m === 'smoke' && noise(x * 5, y * 5, 2, 3) + (0.6 - x) * 1.4 > 0.95) return 'grey';
    if (m !== 'body') return;
    const l = way * x * 0.3 + 1.3 * (noise(x * 1.4 + 3 * noise(x, y * 2, z, 5), y * 3.4, z * 3, 6) - 0.5);
    for (const [a, b, r, t] of climbPits) {
      const u = x - a, v = y - b, d = hypot(u, v), c = u * cos(t) + v * sin(t), e = abs(v * cos(t) - u * sin(t));
      if (d < r && d > r - 0.045 || d < 0.03 || (c > 0 && c < r * 2 && e < 0.035 * (1 - c / (r * 2.2)))) return l > 0 ? 'pit' : 'star';
    }
    if (climbDots(x, y - z, 3.2, 0.036, 9)) return l > 0.05 ? 'pit' : 'star';
    return l > 0.2 ? 'pale' : l > -0.14 ? 'mid' : 'deep';
  },
});
ART36.climbnight = climbSky(1);
ART36.climbday = climbSky(-1);
ART36.climbxmas = {
  paints: { snow: '#f4f2f0', dot: '#e4ece6', red: '#d82434', gold: '#f0b81c', fire: '#d8481c', spark: '#f0a01c', grey: '#a09ca4' },
  mark(x, y, z, m) {
    if (m === 'flame') return noise(x * 9, y * 9, z * 9, 4) > 0.5 ? 'spark' : 'fire';
    if (m === 'smoke' && x < 0.56) return 'grey';
    if (m !== 'body') return;
    const t = abs(y) > 0.62 && abs(x) < 2 ? x : y;
    if (z < 0.36 + 0.16 * sin(t * 5.3) + 0.07 * sin(t * 11)) return climbDots(t, z, 5, 0.034, 4) ? (noise(floor(t * 5) * 3.3, floor(z * 5) * 4.1, 1, 6) > 0.5 ? 'red' : 'gold') : 'snow';
    if (climbDots(x, y - z, 3.4, 0.032, 9)) return 'dot';
  },
};
ART36.climbmaster = {
  paints: { ink: '#c81c74' },
  mark(x, y, z, m) {
    if (m === 'body' && z > 0.9 && min(line(x, y, -1.7, 0.2, 0.12, 0.2, 0.035), line(x, y, 0.12, 0.2, 0.12, 0.44, 0.035), poly(x, y, [-1.78, 0.2, -1.42, 0.42, -1.42, -0.02])) < 0) return 'ink';
  },
};
const climbBrown = '#ac8078';
MATCHED36.kbad41469 = [
  { name: 'Master Sculpt', art: 'climbmaster', finish: { body: { c: '#f4ccd4', matte: true }, suit: climbBrown, visor: '#1c8cb0', knob: '#b88c84', pack: '#a87c74', button: '#b88c84', rope: climbBrown, rocket: climbBrown, fin: '#b08478', window: '#b88c84', smoke: climbBrown } },
  { name: 'Night Climber', art: 'climbnight', finish: { body: '#646a70', visor: '#26282e', pack: '#f4b41c', button: '#e02c28', strap: '#9ca0a4', rope: '#5c6268', boot: '#8c9096', rocket: '#54565c', fin: '#dc2828', window: '#f4b81c', smoke: '#e4e2de' } },
  { name: 'Day Climber', art: 'climbday', finish: { body: '#848c92', visor: '#26282e', pack: '#f4b41c', button: '#e02c28', strap: '#9ca0a4', rope: '#5c6268', boot: '#8c9096', rocket: '#54565c', fin: '#dc2828', window: '#f4c41c', smoke: '#e4e2de' } },
  { name: 'Xmas', art: 'climbxmas', finish: { body: { c: ['#0c5c40', '#0a4a36', '#127050'], mix: 'marble' }, visor: '#1c1c22', knob: '#a81c28', pack: '#f0b81c', button: '#1c8050', strap: '#b01c28', rope: '#f0b414', boot: '#8c8890', rocket: '#f0b81c', fin: '#8c1c24', window: '#8c1c24', lens: '#1c7450', band: '#14643c', smoke: '#f0eeec' } },
];

// --- Rubrehose: Whistlin’ Dicky (Stepped 1.75u) ---
// A stepped Caps Lock. An old cartoon face lies on its side on the high part, whistling, on a sleeve that is wrapped round the key;
// on the low step a gloved cartoon hand is closed into a fist.

const dickyEye = (x, y) => max(rect(x, y, 0.28, 0.13, 0.125), -poly(x, y, [-0.08, 0.04, -0.2, -0.16, 0.05, -0.16]));

cast('50ac3013', 'Rubrehose', 'Whistlin’ Dicky (Stepped 1.75u)', 'body skirt eye cheek mouth mask hand bone blush', { skirt: 'body', cheek: 'body', blush: 'cheek', mouth: 'body', mask: 'body', hand: 'body', bone: 'hand' }, (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.86, 0.08, 0, 0.5), 1);
  if (dist() > 1.1) return dist() - 0.95;
  const high = long(x + 0.67, y, z, h - 0.67, 0.7, 0.08, 0.04, 1.05);
  add(high, 1);
  // The sleeve.
  add(smax(high - 0.045, max(abs(x + 0.66) - 0.76, 0.03 - z), 0.04), 0);
  if (z > 0.85 && x < 0.3) {
    const ay = abs(y), e = dickyEye(x + 0.3, y - (y > 0 ? 0.2 : -0.2)), c = hypot(x + 0.82, ay - 0.23) - 0.125;
    paint(min(e, c, rect(x + 0.44, y, 0.36, 0.16)) - 0.075, 5);
    carve(max(e, 1.03 - z), 0.03, 2);
    add(egg(x + 0.82, ay - 0.23, z - 1.08, 0.13, 0.13, 0.075), y > 0 ? 8 : 3);
    add(ring(x + 0.9, y, z - 1.13, 0.085, 0.05), 4);
  }
  if (x > 0.2 && z > 0.2) {
    // Three fingers over the back, the thumb across, and the heel of the hand in front.
    const f = min(limb(x, y, z, 0.6, 0.6, 0.62, 0.62, 0.2, 0.7, 0.165), limb(x, y, z, 0.92, 0.68, 0.64, 0.94, 0.2, 0.74, 0.175), limb(x, y, z, 1.3, 0.72, 0.64, 1.28, 0.22, 0.76, 0.2));
    const step = dist();
    add(f, 6);
    melt(smax(box(x - 1.18, y + 0.68, z - 0.6, 0.44, 0.28, 0.2, 0.12), 0.1 * (x - 0.74) - 1, 0.05), 0.03, 6);
    melt(tube(x, y, z, [0.74, -0.24, 0.78, 0.155, 1.08, -0.2, 0.8, 0.165, 1.42, -0.32, 0.74, 0.18, 1.48, -0.58, 0.66, 0.16]), 0.05, 6);
    if (dist() < step && z > 0.7) {
      paint(min(line(x, y, 0.62, 0.52, 0.62, 0.2, 0.05), line(x, y, 0.94, 0.56, 0.94, 0.22, 0.055), line(x, y, 1.29, 0.6, 1.28, 0.24, 0.06), line(x, y, 0.76, -0.24, 1.12, -0.23, 0.055), line(x, y, 0.9, -0.56, 0.9, -0.84, 0.045), line(x, y, 1.13, -0.56, 1.13, -0.84, 0.045), line(x, y, 1.36, -0.56, 1.36, -0.84, 0.045)), 7);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });
const dickyShreds = [[-1.1, 0.5, 'pink'], [-0.2, 0.62, 'yellow'], [0.0, -0.1, 'pink'], [-1.2, -0.5, 'yellow'], [-0.6, -0.62, 'pink'], [-0.1, -0.5, 'green'], [-1.3, 0.1, 'yellow'], [-0.62, 0.58, 'pink'], [-0.9, -0.92, 'pink'], [-0.2, -0.95, 'yellow']];
ART36.dickyparty = {
  paints: { pink: '#f098c0', yellow: '#e4e454', green: '#1c9c7c', ink: '#1c1a20' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const V = y + sign(y) * max(0, 1.05 - z) * 0.6;
    if (min(line(x, V, -0.5, -0.78, -0.62, -0.88, 0.035), line(x, V, -0.62, -0.88, -0.44, -0.94, 0.035), line(x, V, -0.44, -0.94, -0.56, -1.04, 0.035), line(x, V, -1.08, 0.72, -0.96, 0.62, 0.035), line(x, V, 0.0, 0.32, -0.12, 0.4, 0.035), line(x, V, -0.06, 0.36, -0.08, 0.24, 0.035)) < 0) return 'ink';
    for (const [a, b, c] of dickyShreds) if (max(abs(x - a) + 0.5 * abs(V - b), abs(V - b)) < 0.11) return c === 'yellow' || c === 'green' ? c : 'pink';
  },
};
MATCHED36.k50ac3013 = [
  { name: 'Deadbeats', finish: { body: '#a8a296', skirt: { c: '#5c5c58', clear: 0.35 }, eye: '#1a1a26', hand: '#e8e6de' } },
  { name: 'Dolch & Gabbana', finish: { body: '#4a4c5c', skirt: { c: '#8c8a8e', clear: 0.35 }, eye: '#f0eeee', cheek: '#40dccc', blush: '#e4404c', mouth: '#2c2a30', hand: '#646870' } },
  { name: 'Skelly', finish: { body: '#24263a', skirt: { c: '#a4d89c', clear: 0.3 }, eye: '#16151c', cheek: '#ecf0f8', mouth: '#ecf0f8', mask: '#dce4f0', hand: '#22222c', bone: '#c4dcf4' } },
  { name: 'Zoot Suit Riot', finish: { body: '#9cc0b0', skirt: { c: '#dcecc4', clear: 0.35 }, eye: '#fcb8c8', hand: '#a48cd0' } },
  { name: 'Unnamed 1', art: 'dickyparty', finish: { body: '#84d8c4', skirt: { c: '#7c8084', clear: 0.5 }, eye: '#b0a8ec', cheek: '#1c9c7c', mouth: '#a0dccc', hand: '#ecebef' } },
  { name: 'Deadbeats (Proto)', finish: { body: '#b9b9b8', skirt: { c: '#4c4a4c', clear: 0.35 }, eye: '#17151a', cheek: '#dcdad4', hand: '#d4e0ec' } },
  { name: 'Deadbeats (Proto)', finish: { body: '#b9b9b8', skirt: { c: '#4c4a4c', clear: 0.35 }, eye: '#17151a', cheek: '#dcdad4', hand: '#d4e0ec' } },
  { name: 'Gimme Olivia Lovin’', finish: { body: '#ecebe6', skirt: { c: '#3c3a3e', clear: 0.35 }, eye: '#17151a', cheek: '#f0a4b4', hand: '#26242a' } },
  { name: 'Lonely Hearts Club', finish: { body: '#f0a0b4', skirt: { c: '#f4ccd4', clear: 0.45 }, eye: '#17151a', cheek: '#b4c4d4', hand: '#f4f2f0' } },
  { name: 'DMG’d Goods', finish: { body: '#b2aeaa', skirt: { c: '#6c6864', clear: 0.35 }, eye: '#2c2444', cheek: '#c4305c', hand: '#ece4cc' } },
  { name: 'Boba was my best good friend', finish: { body: '#1c1e2c', skirt: { c: '#c4ccd0', clear: 0.6 }, eye: '#a4b02c', cheek: '#3cc8dc', hand: '#b4a8dc' } },
];
