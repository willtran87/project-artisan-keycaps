// Painted artwork for the sculpts in models62.js and models63.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, poly } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, cos, atan2, floor, round, PI } = Math;

// Faces tilt back towards the camera. V runs up them and N out of them, as in models2.js.
const C = cos(0.7), S = sin(0.7);

const V = (y, z) => y * C + (z - 0.6) * S, N = (y, z) => (z - 0.6) * C - y * S;

/** A stroke through a list of points: x, y, x, y, … */
const stroke = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

/** Artwork drawn on the sloping face: draw(x, v, |x|, material) names the paint. */
const face = (paints, draw, from = 0) => ({ paints, mark(x, y, z, m) { return N(y, z) > from ? draw(x, V(y, z), abs(x), m, x, y, z) : undefined; } });

/** Where a point lies on whichever side of the cap it belongs to: [along, up]. */
const flat = (x, y, z) => (z > 0.95 ? [x, y] : abs(x) > abs(y) ? [y + 5 * (x > 0 ? 1 : -1), z] : [x, z - 9]);

const LETTER = {
  A: [0, -1, 0.5, 1, 1, -1], B: [0, -1, 0, 1, 0.8, 0.8, 0.8, 0.2, 0, 0, 1, -0.3, 0.9, -0.9, 0, -1], C: [1, 1, 0, 0.8, 0, -0.8, 1, -1], D: [0, -1, 0, 1, 1, 0.5, 1, -0.5, 0, -1], E: [1, 1, 0, 1, 0, 0, 0.8, 0, 0, 0, 0, -1, 1, -1],
  F: [1, 1, 0, 1, 0, -1, 0, 0.1, 0.8, 0.1], G: [1, 1, 0, 0.8, 0, -0.8, 1, -1, 1, 0, 0.5, 0], H: [0, 1, 0, -1, 0, 0, 1, 0, 1, 1, 1, -1], I: [0.5, 1, 0.5, -1], J: [1, 1, 1, -0.8, 0.5, -1, 0, -0.7], K: [0, 1, 0, -1, 0, 0, 1, 1, 0, 0, 1, -1],
  L: [0, 1, 0, -1, 1, -1], M: [0, -1, 0, 1, 0.5, 0, 1, 1, 1, -1], N: [0, -1, 0, 1, 1, -1, 1, 1], O: [0, 1, 1, 1, 1, -1, 0, -1, 0, 1], P: [0, -1, 0, 1, 1, 1, 1, 0, 0, 0], Q: [0.6, -0.4, 1, -1, 0, -1, 0, 1, 1, 1, 1, -1], R: [0, -1, 0, 1, 1, 1, 1, 0.1, 0, 0.1, 1, -1],
  S: [1, 1, 0, 1, 0, 0, 1, 0, 1, -1, 0, -1], T: [0, 1, 1, 1, 0.5, 1, 0.5, -1], U: [0, 1, 0, -1, 1, -1, 1, 1], V: [0, 1, 0.5, -1, 1, 1], W: [0, 1, 0.2, -1, 0.5, 0.2, 0.8, -1, 1, 1], X: [0, 1, 1, -1, 0.5, 0, 0, -1, 1, 1], Y: [0, 1, 0.5, 0, 1, 1, 0.5, 0, 0.5, -1], Z: [0, 1, 1, 1, 0, -1, 1, -1],
};

const write = (rows) => (x, w) => { for (const [word, a, b, k, h, tilt] of rows) for (let i = 0; i < word.length; i++) { const p = x - a - i * k * 1.45, q = w - b - tilt * x; if (stroke(p / k, q / h, LETTER[word[i]], 0.16) < 0) return true; } return false; };

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// --- Casted by Hello & Friends --------------------------------------------------------------------------------

const helloStar = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.12 : 0.25, a = (i * PI) / 5; return [r * sin(a), r * cos(a)]; }).flat();

const hellostars = face({ red: '#bc1c38', blue: '#1a62a0' }, (x, v, ax, m) => {
  if (m === 'body' && poly(x - 0.04, v - 0.52, helloStar) < 0) return 'red';
  if (m === 'chest' && poly((x + 0.02) * 0.9, (v + 0.74) * 0.9, helloStar) < 0) return 'blue';
});

const hellokirby = face({ shine: '#a8ece0', iris: '#2c78cc', blush: '#f05c84', mouth: '#7c1c30', tongue: '#f0708c', foot: '#c43450' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'eyeR') return disc(ax - 0.47, v - 0.17, 0.06) < 0 ? 'shine' : v < 0.07 ? 'iris' : undefined;
  if (m === 'body') return disc(ax - 0.68, v + 0.04, 0.11, 0.075) < 0 ? 'blush' : undefined;
  if (m !== 'chest') return;
  if (disc(ax - 0.7, v + 0.98, 0.24, 0.13) < 0) return 'foot';
  if (ax < 0.27 + 0.4 * (v + 0.45) && v > -0.8 + ax * ax) return disc(x, v + 0.8, 0.17, 0.15) < 0 ? 'tongue' : 'mouth';
});

const helloskynet = face({ red: '#d8403c', ink: '#1c1a1c' }, (x, v, ax, m) => {
  if ((m !== 'body' && m !== 'ear') || x > 0) return;
  const p = (x + 0.5) * 0.93 + (v - 0.52) * 0.36, q = (v - 0.52) * 0.93 - (x + 0.5) * 0.36, ap = abs(p);
  if (hypot(p, q) < 0.085 || (ap > 0.12 && ap < 0.33 && abs(q) < 0.02 + 0.42 * ap)) return 'red';
  if (disc(x + 0.02, v + 0.14, 0.13, 0.07) < 0) return 'red';
  if (min(line(x, v, -0.82, 0.25, -0.72, 0.2, 0.035), line(x, v, -0.92, 0.04, -0.78, 0.04, 0.025)) < 0) return 'ink';
});

const hellounnamed = face({ dusk: { c: ['#6e6878', '#8a8492', '#5c5666'], mix: 'marble' }, haze: '#b4aaa6' }, (x, v, ax, m) => {
  if (m !== 'skull' && m !== 'hole' && m !== 'eye') return;
  const d = disc(x + 0.04, v - 0.06 + 0.2 * ax, 0.46, 0.34) + 0.3 * (noise(x * 4, v * 4, 1, 31) - 0.5);
  return d < 0 ? 'dusk' : d < 0.1 ? 'haze' : undefined;
});

const hellomeowrio = face({ red: '#d01c30', white: '#f4f2f0', ink: '#201d20', mouth: '#5c2420' }, (x, v, ax, m) => {
  if (m === 'ear' || m === 'earR') return 'red';
  if (m === 'body') {
    const r = hypot(x, v - 0.6);
    if (r < 0.2) return r > 0.165 || stroke(x, v - 0.6, [-0.09, -0.08, -0.06, 0.07, 0, -0.02, 0.06, 0.07, 0.09, -0.08], 0.028) < 0 ? (r > 0.165 ? 'white' : 'red') : 'white';
    if (v > 0.36 - 0.12 * ax || ax > 0.86) return 'red';
    if (abs(v + 0.05 + 0.03 * cos(x * 24)) < 0.07 && ax < 0.32) return 'ink';
  }
  if ((m === 'body' || m === 'chest') && hypot(ax - 0.76, v + 0.36) < 0.5 && ax > 0.36) return 'red';
  if (m === 'chest' && v > -0.52 && ax < 0.34) return 'mouth';
}, -0.6);

/** The front edge of the blank: how far a point lies from it, over the top (positive) or down the front (negative). */
const fnblankSheet = (x, y, z) => { const s = min(1, abs(x) / 0.66), e = 0.965 - 0.13 * (1 - s * s); return y > -0.57 && z > e - 0.05 ? y + 0.57 : z - e; };
const fnblankFront = (x, y) => y < 0 && -y > abs(x) * 0.86;
/** Inside the dip: a slanting plane that meets the top at y = back and sinks towards the front. */
const fnblankDip = (y, z, back, slope) => y < back + slope * (z - 1);
const FN_LASHES = [-0.56, 0.05, -0.45, -0.02, -0.49, -0.13, -0.42, -0.02, -0.4, 0.09, -0.36, -0.01, -0.33, -0.12, -0.3, 0, -0.2, 0.07, -0.18, -0.02, -0.12, -0.1, -0.04, 0, 0.0, 0.09, 0.06, 0, 0.1, -0.09, 0.18, 0, 0.26, 0.07, 0.3, 0.01, 0.36, -0.08, 0.42, 0.02, 0.5, 0.16, 0.54, 0.02];
const FN_HAIRS = [-0.42, 0.03, -0.32, 0.1, -0.25, 0.04, -0.14, 0.12, -0.1, 0.04, 0.02, 0.13, 0.05, 0.05, 0.17, 0.14, 0.2, 0.06, 0.32, 0.15, 0.34, 0.07, 0.46, 0.17, 0.5, 0.08, 0.6, 0.19];
const fndipgrey = { paints: { grey: '#6c6470', front: '#7c7484' }, mark(x, y, z) { return fnblankDip(y, z, 0.06, 1.42) ? (fnblankSheet(x, y, z) > 0 ? 'grey' : 'front') : undefined; } };
const fndipstripe = { paints: { pink: '#ea3ca4', front: '#fc58b4', lilac: '#c67cdc', blue: '#3a5688' }, mark(x, y, z) {
  if (abs(x) < 0.6 && abs(fnblankSheet(x, y, z) + 0.01) < 0.042 && fnblankFront(x, y)) return 'blue';
  return fnblankDip(y, z, 0.24, 1.5) ? (fnblankSheet(x, y, z) > 0 ? 'pink' : 'front') : z > 0.86 && abs(x) < 0.66 && y > 0 ? 'lilac' : undefined;
} };
const fndiptide = { paints: { pink: '#f040b2', front: '#ff5cc4', sky: '#58c4e0' }, mark(x, y, z) {
  return fnblankDip(y, z + (fnblankFront(x, y) ? 0.05 - 0.14 * (1 - x * x) : 0), 0.66, 2.1) ? (fnblankSheet(x, y, z) > 0 ? 'pink' : 'front') : z > 0.86 && abs(x) < 0.66 && y > 0 ? 'sky' : undefined;
} };
const fndiplash = { paints: { rose: '#ea90cc', orange: '#ff9c58', lime: '#a8d63c', lash: '#26223a' }, mark(x, y, z) {
  const h = fnblankSheet(x, y, z), top = h > 0 && abs(x) < 0.67;
  if ((fnblankFront(x, y) || top) && min(line(x, h, -0.6, -0.01, 0.56, 0.0, 0.04), stroke(x, h / 1.25, FN_LASHES, 0.028)) < 0) return 'lash';
  return fnblankDip(y, z, 0.1, 1.36) ? (top ? 'rose' : 'orange') : top && y > -0.3 ? 'lime' : undefined;
} };
const fndipbead = { paints: { teal: '#70ccb8', front: '#84e4cc', bead: '#f4609c', lash: '#1e1c22' }, mark(x, y, z) {
  const h = fnblankSheet(x, y, z), front = fnblankFront(x, y), top = h > 0 && abs(x) < 0.67;
  if (front || top) {
    if (h > 0.02 && h < 0.24 && stroke(x, h, FN_HAIRS, 0.027) < 0) return 'lash';
    if (h < -0.05 && h > -0.34 && stroke(x - 0.02, -h * 0.9 - 0.02, FN_HAIRS, 0.03) < 0) return 'lash';
    if (abs(h + 0.015) < 0.046) return 'bead';
  }
  if (front && z < 0.36 - 0.12 * max(0, 1 - abs(x - 0.05) / 0.12) - 0.16 * max(0, -x - 0.35)) return;
  return fnblankDip(y, z, 0.2, 1.42) ? (h > 0 ? 'teal' : 'front') : undefined;
} };

const dollydusk = { paints: { dusk: '#8c74ac', shade: '#3c7c94' }, mark(x, y, z, m) {
  if (m !== 'face') return; const v = V(y, z), r = disc(abs(x) - 0.34, v - 0.2, 0.25, 0.22);
  if (r < 0 && noise(x * 5, v * 5, 1, 4) > 0.42) return 'dusk';
  return abs(x) < 0.14 && v > 0.05 && v < 0.4 && noise(x * 6, v * 6, 1, 8) > 0.5 ? 'shade' : undefined;
} };

const ENSO_DROPS = [[0.27, -0.24, 0.1], [-0.06, 0.08, 0.055], [-0.03, 0.4, 0.03], [0.12, 0.3, 0.022], [0.02, 0.24, 0.022], [0.2, 0.12, 0.02], [0.05, -0.1, 0.022], [-0.26, 0.17, 0.022], [0.3, 0.06, 0.02], [0.14, -0.05, 0.018]];
const ensohonor = { paints: { red: '#e4243c' }, mark(x, y, z, m) {
  if (m === 'ring') return;
  if (z > 0.94 && m === 'body') {
    const q = y - 0.06, r = hypot(x, q);
    if (r < 0.5) { for (const [a, b, c] of ENSO_DROPS) if (hypot(x - a, q - b) < c) return 'red'; return; }
    return noise(x * 2.6, q * 2.6, 1, 5) < 0.62 ? 'red' : undefined;
  }
  if (y < -0.6 && -y > abs(x)) { const h = noise(x * 3, z * 3, 1, 9); if (z > 0.76 - 0.1 * h && z < 1.02) return 'red'; }
  return z < 0.94 ? speck(['red'], 6, 0.4, 5)(x, y, z) : undefined;
} };

const kakashicell = { paints: { blue: '#1c7098', white: '#eef4ee', foot: '#1c84b4', mint: '#a8d0a0' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'shell') return;
  const [u, w] = flat(x, y, z);
  if (z > 0.94) {
    if (m === 'shell') return;
    if (hypot(x, y - 0.05) < 0.67 + 0.24 * (noise(x * 3, y * 3, 1, 4) - 0.4) + 0.1 * max(0, x)) return speck(['white'], 9, 0.4, 3)(x, y, z) ?? 'blue';
    return;
  }
  const h = noise(u * 2, w * 2.4, 1, 6);
  if (z > 0.72 + 0.1 * h) return m === 'shell' ? (z < 0.86 ? 'mint' : undefined) : 'mint';
  if (abs(z - 0.68 - 0.1 * h) < 0.055) return 'white';
  return speck(['white', 'mint'], 4, 0.3, 5)(x, y, z) ?? 'foot';
} };

const commissionsplash = { paints: { red: '#c83858', sky: '#88b8d4' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'shell' && m !== 'foot') return;
  if (z > 0.94) {
    const q = y - 0.06, d = max(0.6 - hypot(x, q), 0.62 - x * 0.7 - q * 0.62) + 0.12 * (noise(x * 4, q * 4, 1, 3) - 0.5);
    if (d < 0) return d < -0.07 ? 'red' : 'sky';
    return m === 'body' && hypot(x, q) > 0.56 ? speck(['red'], 6, 0.34, 6)(x, y, z) : undefined;
  }
  if (y < -0.6 && -y > abs(x)) {
    const d = disc(x - 0.12 - 0.3 * (z - 0.6), z - 0.6, 0.36 - 0.12 * commissionTail(x), 0.1);
    return d < -0.03 ? 'red' : d < 0.012 ? 'sky' : speck(['red'], 4.4, 0.4, 7)(x, y, z);
  }
  return speck(['red'], 3.4, 0.42, 4)(x, y, z);
} };
const commissionTail = (x) => (x < -0.1 ? 1 : 0);
const commissionstars = { paints: { ember: '#d88c70', azure: '#6c9cf0' }, mark(x, y, z, m) { return m === 'body' ? speck(['ember', 'azure', 'azure'], 9, 0.24, 5)(x, y, z) : undefined; } };
const commissionsky = { paints: { sky: '#74bcdc' }, mark(x, y, z, m) {
  if (z > 0.94) return m === 'body' && y > -0.1 - 0.16 * x ? 'sky' : undefined;
  return m === 'shell' && y > -0.5 && z > 0.62 + 0.1 * noise(y * 3, z * 3, 1, 2) ? 'sky' : undefined;
} };

// The two hands of La Mano, drawn on the flat top.
const MANO_WEB = [-0.36, 0.6, -0.43, 0.5, -0.46, 0.3, -0.44, 0.1, -0.35, -0.18, -0.29, -0.33, 0.12, -0.3, 0.17, -0.16, 0.25, -0.08, 0.31, 0.1, 0.4, 0.32, 0.39, 0.42, 0.32, 0.43, 0.24, 0.32, 0.17, 0.16, 0.08, 0.06, 0.08, 0.22, 0.06, 0.4, 0.01, 0.59, -0.05, 0.63, -0.1, 0.55, -0.13, 0.42, -0.2, 0.36, -0.25, 0.42, -0.3, 0.53];
const manospidey = { paints: { red: '#dc2434', web: '#241c22', white: '#f6f4f6', cuff: '#7c7c84', edge: '#24222a' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const u = (x + 0.06) / 1.1, q = (y - 0.06) / 1.1;
  if (abs(u + 0.15 + 0.045 * (0.3 - q) - 0.012 * sin(q * 26)) < 0.033 && q > -0.18) return 'white';
  const cuff = poly(u, q, [-0.55, -0.3, -0.3, -0.33, 0.12, -0.28, 0.27, -0.24, 0.29, -0.46, -0.52, -0.56]);
  if (cuff < 0) return 'cuff';
  const d = poly(u, q, MANO_WEB);
  if (d < 0) {
    const f = u > 0.12 ? q - 0.5 * u : u < -0.2 ? q + 0.3 * u : q, k = q > 0.02 ? f * 6.6 : (q - 0.9 * abs(u + 0.12)) * 6;
    return k - floor(k) < 0.42 ? 'web' : 'red';
  }
  return min(d, cuff) < 0.026 ? 'edge' : undefined;
} };
const MANO_PALM = [-0.17, -0.55, -0.15, -0.29, -0.17, 0.03, -0.24, 0.27, -0.22, 0.42, -0.14, 0.5, -0.06, 0.57, 0.03, 0.62, 0.11, 0.6, 0.2, 0.55, 0.26, 0.46, 0.23, 0.26, 0.12, 0.04, 0.2, -0.1, 0.35, -0.02, 0.476, 0.15, 0.6, 0.23, 0.65, 0.19, 0.58, 0.04, 0.42, -0.22, 0.31, -0.42, 0.32, -0.56, 0.08, -0.6];
const manofather = { paints: { skin: '#f6d29c', ink: '#23242c', hilt: '#c2c4ca', grip: '#96989e', bar: '#33353d', blade: '#f6fbff', glow: '#3c88f0' }, mark(x, y, z, m) {
  const q = y - 0.05;
  if (m !== 'top') { if (x < 0.5 || y < 0.2) return; const e = y - 0.4 - 0.05 * z; return e > 0.06 ? 'blade' : e > -0.02 ? 'glow' : undefined; }
  const s = x * 0.88 + q * 0.47, t = q * 0.88 - x * 0.47 + 0.045, d = poly(x, q, MANO_PALM);
  if (d < 0 && x > 0.12 && q < 0.3 && t < 0.0) return 'skin';
  if (s > 0.28 && t > -0.06) { const w = abs(t - 0.02 - 0.1 * (s - 0.3)) - 0.05 - 0.2 * (s - 0.28); if (w < 0) return w < -0.035 ? 'blade' : 'glow'; }
  if (abs(t) < 0.13 && s > -0.62 && s < 0.3) {
    if (s < -0.12) { const k = (t + 0.13) / 0.0743; return k - floor(k) < 0.5 ? 'bar' : 'grip'; }
    return abs(t) < 0.02 && abs(s - 0.07) < 0.06 ? 'bar' : abs(t) > 0.115 || s > 0.285 ? 'grip' : 'hilt';
  }
  if (d < 0) return q > 0.1 && min(line(x, q, -0.1, 0.5, -0.11, 0.1, 0.017), line(x, q, 0.0, 0.57, -0.02, 0.1, 0.017), line(x, q, 0.13, 0.56, 0.08, 0.14, 0.017)) < 0 ? 'ink' : 'skin';
  if (d < 0.022) return 'ink';
  return min(stroke(x, q, [-0.48, -0.4, -0.32, -0.47, -0.17, -0.55, 0.08, -0.62, 0.32, -0.58, 0.48, -0.52], 0.022), line(x, q, 0.42, -0.55, 0.45, -0.66, 0.018)) < 0 ? 'ink' : undefined;
} };

// Los Angeles by night, laid down in layers.
const ENCAPPED_A = [[-0.01, 0.37, -0.25, -0.56, -0.12, -0.56, 0.07, 0.14, 0.26, -0.56, 0.39, -0.56, 0.17, 0.37], [-0.47, 0.72, -0.12, 0.72, -0.12, 0.57, -0.2, 0.57, -0.2, -0.17, 0.35, -0.17, 0.35, -0.04, 0.49, -0.04, 0.49, -0.3, -0.46, -0.3, -0.46, -0.17, -0.37, -0.17, -0.37, 0.57, -0.47, 0.57], [-0.36, -0.54, -0.02, -0.54, -0.02, -0.66, -0.36, -0.66], [0.15, -0.54, 0.49, -0.54, 0.49, -0.66, 0.15, -0.66]];
const ENCAPPED_GREEN = [0.25, 0.5, 0.3, 0.4, 0.31, 0.28, 0.385, 0.06, 0.375, -0.12, 0.31, -0.12, 0.29, 0.04, 0.215, 0.23];
const ENCAPPED_SILVER = [[-0.17, 0.52, -0.17, -0.08], [0.07, 0.02, 0.07, -0.14], [-0.42, -0.4, -0.42, -0.62], [-0.42, -0.47, -0.3, -0.45], [0.02, -0.42, 0.16, -0.42], [0.1, -0.42, 0.1, -0.62], [0.44, -0.4, 0.42, -0.5]];
const ENCAPPED_SCRIPT = [-0.6, 0.2, -0.52, 0.42, -0.47, 0.18, -0.42, 0.36, -0.36, 0.26];
const encappedhollywood = { paints: { white: '#f4f3f1', green: '#b4e444', silver: '#8e8893', script: '#b02078', red: '#d41c20', night: '#1b161b', plum: '#66143c', line: '#b83440' }, mark(x, y, z, m) {
  if (m !== 'scene') return;
  if (z < 0.9) return y < -0.6 && abs(x) < 0.42 && abs(z - 0.84) < 0.022 ? 'line' : 'night';
  const q = y * 1.04 - 0.02;
  for (const p of ENCAPPED_A) if (poly(x, q, p) < 0) return 'white';
  if (poly(x, q, ENCAPPED_GREEN) < 0) return 'green';
  for (const [a, b] of [[-0.58, 0.64], [-0.06, 0.45], [0.555, 0.46], [0.52, 0.05], [-0.5, 0.12]]) if (hypot(x - a, q - b) < 0.034) return 'silver';
  if (min(encappedWisp(x, q, -0.8, -0.05, -0.45, -0.07, 0.06, 0.02), encappedWisp(x, q, 0.86, 0.14, 0.45, 0.2, 0.06, 0.015)) < 0) return 'silver';
  for (const [a, b, c, d] of ENCAPPED_SILVER) if (line(x, q, a, b, c, d, 0.022) < 0) return 'silver';
  if (min(stroke(x, q, ENCAPPED_SCRIPT, 0.018), stroke(x - 1.02, q - 0.06, ENCAPPED_SCRIPT, 0.018)) < 0) return 'script';
  if (q < -0.6 + 0.12 * (noise(x * 3, 1, 1, 4) - 0.5) + 0.1 * abs(x)) return 'night';
  if (abs(x) > 0.55 && q < -0.02) return 'red';
  return q > 0.6 ? 'night' : q > 0.4 && noise(x * 4, q * 4, 1, 3) > 0.5 ? 'night' : abs(x) > 0.3 && q > -0.3 ? 'plum' : undefined;
} };

const encappedWisp = (x, y, ax, ay, bx, by, r1, r2) => { const dx = bx - ax, dy = by - ay, t = max(0, min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return hypot(x - ax - dx * t, y - ay - dy * t) - r1 - (r2 - r1) * t; };

// Snow in front, a ragged band of pale blue behind it, and clear resin at the back.
const drawntundra = {
  paints: { snow: '#eceaf2', ice: '#a3bce8' },
  mark(x, y, z) {
    const edge = 0.02 - 0.1 * x + 0.3 * noise(x * 5, z * 3, 1, 7);
    return y < edge ? 'snow' : y < edge + 0.12 + 0.16 * noise(x * 5, z * 4, 2, 9) ? 'ice' : undefined;
  },
};

// Two milky clouds that set inside the clear resin, seen through the top.
const drawnvidrio = {
  paints: { milk: '#f2f6f6' },
  mark(x, y, z) {
    if (z < 0.9) return;
    const w = 0.12 * noise(x * 6, y * 6, 1, 5) - 0.06;
    return min(disc(x - 0.08, y + 0.08, 0.3, 0.24), disc(x + 0.24, y - 0.38, 0.16, 0.13)) < w ? 'milk' : undefined;
  },
};

// Demi: light broken up in the cut stones of her eyes, and blushing cheeks.
const demigems = face({ ice: '#ffffff', sky: '#8cbcff', sea: '#3c74f0', peach: '#ffd4b0', blush: '#f8c8b4' }, (x, v, ax, m) => {
  const X = x + 0.08, a = abs(X), V = v + 0.12;
  if (m === 'face') return disc(a - 0.44, V + 0.24, 0.12, 0.08) < 0 ? 'blush' : undefined;
  if (m !== 'jewel') return;
  const p = a - 0.33, q = V - 0.1;
  if (hypot(p, q) < 0.06) return 'ice';
  return ['sea', 'sky', 'peach', 'ice', 'sky'][floor(((atan2(q, X > 0 ? p : -p) + PI) / (2 * PI)) * 4.999)];
});

// Rangoon: one stripe that winds out from the twist to the foot, its edges a little ragged.
const rangoonstripes = {
  paints: { ink: '#1b1a1d' },
  mark(x, y, z) {
    const s = (x ** 4 + y ** 4) ** 0.25 + 0.75 * max(0, 1.05 - z), k = 0.42;
    const f = s / k + atan2(y, x) / (2 * PI) + 0.22 * noise(x * 9, y * 9, z * 9, 7) + 0.1;
    if (f - floor(f) < 0.5) return 'ink';
  },
};

// Wormface: what is left of some black paint, rubbed off all but the low places under the eyes.
const wormfaceink = {
  paints: { ink: '#23262e' },
  mark(x, y, z) {
    if (z < 0.86) return;
    const d = min(disc(x + 0.12, y - 0.2, 0.14, 0.1), disc(x - 0.34, y + 0.02, 0.15, 0.08), disc(x - 0.56, y + 0.1, 0.1, 0.07));
    if (d < 0 && noise(x * 14, y * 14, 1, 4) > 0.34) return 'ink';
  },
};

// Collaboration Casts: blood on the teeth, the paw and the wall of the box.
const castsblood = face({ blood: '#9c1824' }, (x, v, ax, m) => {
  if (m === 'tooth') return v < -0.4 || noise(x * 14, v * 14, 1, 3) > 0.62 ? 'blood' : undefined;
  if (m === 'fur') return disc(x + 0.32, v - 0.56, 0.05) < 0 ? 'blood' : undefined;
  if (m === 'paw') return min(disc(x + 0.73, v + 0.28, 0.06, 0.08), disc(x + 0.92, v + 0.3, 0.05, 0.07), disc(x + 0.55, v + 0.36, 0.05, 0.07)) < 0 ? 'blood' : undefined;
  if (m === 'body') return min(disc(x + 0.1, v + 0.8, 0.05, 0.06), disc(x - 0.14, v + 0.92, 0.06, 0.05), disc(x - 0.3, v + 0.76, 0.05, 0.05), disc(x - 0.44, v + 0.88, 0.05, 0.06), disc(x - 0.02, v + 1.0, 0.05)) < 0 ? 'blood' : undefined;
}, -0.4);

// Collaboration Casts: copper left bare wherever the blue was rubbed off.
const castsrub = {
  paints: { copper: '#96604c' },
  mark(x, y, z, m) { return (m === 'body' || m === 'fur') && noise(x * 9, y * 9, z * 9, 12) + 0.2 * z > 0.98 ? 'copper' : undefined; },
};

// KeyForge's skull: white cheekbones on slate, the same slate rubbed into the foot of the key, a few drops under the jaw.
const forgemulder = face({ pale: '#e6eaec', slate: '#66789c', drop: '#38404e' }, (x, v, ax, m, X, y, z) => {
  if (m === 'face') return (ax > 0.3 + 0.12 * noise(x * 6, v * 6, 1, 5) && v < 0.24 && v > -0.12) || disc(ax - 0.32, v - 0.3, 0.27, 0.2) < 0 ? 'pale' : undefined;
  if (m !== 'body') return;
  if (min(disc(x + 0.06, v + 0.46, 0.05, 0.035), disc(x - 0.1, v + 0.56, 0.045, 0.035), disc(x + 0.02, v + 0.66, 0.07, 0.035), disc(x + 0.6, v + 0.6, 0.035), disc(x - 0.5, v + 0.5, 0.03)) < 0) return 'drop';
  if (z < 0.08 + 0.56 * noise(X * 1.7, y * 1.7, 1, 11) ** 2 + (max(ax, abs(y)) < 0.9 ? 0 : 0.06)) return 'slate';
}, -9);

const fauvpaint = {
  paints: { plum: '#7c2440', rust: '#a01c28', gold: '#fcc020', flame: '#f0481c', olive: '#748c24', sky: '#60b8e8', mauve: '#a87ca4' },
  mark(x, y, z, m) {
    const v = V(y, z) - 0.08, ax = abs(x);
    if (m === 'arm' || m === 'spot') { const t = z + 0.12 * sin(6 * y); return t > 0.86 ? 'rust' : t > 0.68 ? 'gold' : t > 0.5 ? 'flame' : t > 0.36 ? 'olive' : t > 0.22 ? 'sky' : x < -0.5 ? 'mauve' : 'plum'; }
    if (m === 'beard') return disc(x, v + 0.36, 0.22, 0.2) < 0 ? 'plum' : undefined;
    if (m !== 'fur') return;
    if (v > 0.42) return ax < 0.09 && v < 0.6 ? 'flame' : ax < 0.5 ? 'gold' : 'rust';
    const r = hypot(x * 0.8, v - 0.5) + 0.03 * sin(9 * x);
    return r < 0.44 ? 'flame' : r < 0.6 ? 'olive' : r < 0.84 ? 'sky' : 'mauve';
  },
};
const fauvlaser = face({ sea: '#58b4d4' }, (x, v, ax, m) => (m === 'fur' && v < 0.14 - 0.12 * x && x < 0.5 + 0.3 * v ? 'sea' : undefined));
const impnight = {
  paints: { day: '#7cc4ec', pine: '#1c4444', pale: '#eee8cc' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z) - 0.08;
    if (N(y, z) > 0.2 && v > 0.12) return disc(x, v - 0.36, 0.56, 0.22) < 0 ? 'day' : undefined;
    if (y > 0 && z < 1.0 && abs(x) > 0.6) return 'pine';
    return noise(x * 5, y * 5, z * 5, 3) > 0.7 && z > 1.0 ? 'day' : undefined;
  },
};
const hawgslobber = face({ slime: '#5cac24' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'mouth') return;
  const d = min(line(x, v, -0.06, -0.3, -0.02, -0.54, 0.034), line(x, v, 0.18, -0.3, 0.24, -0.46, 0.03), line(x, v, -0.34, -0.34, -0.37, -0.52, 0.03), disc(x + 0.52, v + 0.56, 0.04, 0.04), disc(x + 0.2, v + 0.62, 0.04, 0.04), disc(x - 0.5, v + 0.54, 0.04, 0.04), disc(x - 0.12, v + 0.64, 0.036, 0.036));
  if (d < 0) return 'slime';
});

/** The scroll on a flap: two curls back to back with a stroke above them. */
const yanzCurl = (x, y, z, m) => {
  if (m !== 'body' || abs(x) < 0.7) return;
  const p = y > 0 ? y - 0.3 : y + 0.6, q = z - 0.48, a = abs(p) - 0.16, r = hypot(a, q);
  if (abs(r - 0.17) < 0.03 && !(a < 0 && q < 0)) return 'ink';
  if (line(abs(p), q, 0.3, -0.06, 0.02, -0.38, 0.03) < 0 || line(a, q, 0.0, 0.0, 0.1, -0.06, 0.03) < 0) return 'ink';
};
const yanzscroll = { paints: { ink: '#8c2438' }, mark: yanzCurl };
const yanzember = { paints: { ink: '#b43c0c' }, mark: yanzCurl };

/** Artwork lying in the top of the clear key: draw(x, y, |x|) in the plane of the top. */
const commission = (paints, draw) => ({ paints, mark(x, y, z) { return z > 0.93 ? draw(x, y - 0.03, abs(x)) : undefined; } });
const commissionEdge = (x, y) => (abs(rect(x, y, 0.66, 0.66, 0.1)) < 0.022 ? 'edge' : undefined);
const commissionW = write([['W', -0.62, 0.5, 0.28, 0.15, 0]]);
const commissiongreen = commission({ letter: '#f4f6f2', leaf: { c: '#d49820', metal: true }, glint: '#fff0a0', pale: '#a8ccb4' }, (x, y) => {
  if (commissionW(x, y)) return 'letter';
  const g = noise(x * 13, y * 13, 1, 4), k = (d) => d < 0.2 * (g - 0.62);
  if (k(disc(x + 0.3, y + 0.32, 0.24, 0.2)) || k(disc(x - 0.12, y - 0.72, 0.2, 0.07)) || k(disc(x + 0.68, y - 0.16, 0.05, 0.2)) || k(disc(x + 0.02, y + 0.5, 0.1, 0.07))) return noise(x * 17, y * 17, 3, 9) > 0.6 ? 'glint' : 'leaf';
  if (max(abs(x), abs(y)) < 0.66 && (x > 0.52 + 0.1 * sin(9 * y) || abs(noise(x * 2.4, y * 2.4, 2, 7) - 0.5) < 0.025)) return 'pale';
});
const jettBlade = [0.8, 1.0, 0.14, 0.78, -0.12, 0.44, -0.04, 0.12, 0.2, 0.0, 0.7, 0.44], jettSky = [0.72, 0.94, 0.17, 0.74, -0.03, 0.49, 0.36, 0.67], jettWhite = [0.48, 0.64, 0.0, 0.41, 0.03, 0.2, 0.2, 0.12];
const jettRibbon = [[-0.56, 0.26, -0.38, 0.24, -0.36, 0.08, -0.56, -0.02], [-0.86, -0.22, -0.66, -0.2, -0.56, -0.34, -0.72, -0.46], [-0.3, -0.86, -0.32, -0.62, -0.5, -0.68], [-0.2, -0.28, 0.0, -0.36, -0.02, -0.56, -0.2, -0.6]];
const commissionknife = commission({ edge: '#f6f6f4', ink: '#16161e', navy: '#2434a4', sky: '#7cc8ec', steel: '#f0f2f6' }, (X, Y) => {
  const x = X / 0.84, y = Y / 0.84;
  const q = hypot(x + 0.11, y - 0.03);
  if (q < 0.2) return q < 0.05 ? 'sky' : q < 0.13 ? 'navy' : 'ink';
  if (poly(x, y, jettSky) < 0) return 'sky';
  if (poly(x, y, jettWhite) < 0) return 'steel';
  if (poly(x, y, jettBlade) < 0) return x - y > -0.1 ? 'navy' : 'ink';
  if (line(x, y, -0.3, -0.12, -0.6, -0.5, 0.045) < 0) return 'steel';
  if (line(x, y, -0.2, -0.1, -0.56, -0.62, 0.1) < 0) return 'ink';
  for (const r of jettRibbon) if (stroke(x, y, r, 0.05) < 0) return 'navy';
  return commissionEdge(X, Y);
});
const asherHead = [-0.4, 0.72, 0, 0.72, 0.18, 0.62, 0.36, 0.42, 0.46, 0.27, 0.62, 0.14, 0.76, 0.0, 0.66, -0.1, 0.66, -0.3, 0.48, -0.36, 0.38, -0.28, 0.28, -0.44, 0, -0.52, -0.4, -0.52];
const asherLine = [0.1, 0.1, 0.22, 0.17, 0.36, 0.02, 0.38, -0.3], asherMouth = [0, -0.22, 0.12, -0.27, 0.22, -0.22, 0.34, -0.3];
const commissiondog = commission({ edge: '#f6f6f4', ink: '#1a191c', coat: '#f8f8f6', tongue: '#ec90a8' }, (X, Y) => {
  const x = X / 0.92 - 0.02, y = Y / 0.92 - 0.02, a = abs(x), d = poly(a, y, asherHead) - 0.02 * sin(26 * atan2(y, a));
  const t = disc(x, y + 0.38, 0.09, 0.14);
  if (t < 0) return t > -0.035 && y < -0.3 ? 'ink' : y < -0.28 ? 'tongue' : 'ink';
  if (disc(x, y + 0.05, 0.13, 0.08) < 0 || line(x, y, 0, -0.05, 0, -0.22, 0.03) < 0 || disc(a - 0.23, y - 0.17, 0.08, 0.075) < 0) return 'ink';
  if (stroke(a, y, asherLine, 0.03) < 0 || stroke(a, y, asherMouth, 0.035) < 0) return 'ink';
  return d < -0.02 ? 'coat' : d < 0.055 ? 'ink' : commissionEdge(X, Y);
});

// Blank Faced Gang: a face poured into the top of the key, blot by blot, and one stray spot low on the front.
const blankgangTeeth = [[-0.27, -0.33], [-0.1, -0.36], [0.07, -0.34], [0.23, -0.3]];
const blankgang = {
  paints: { peach: '#ecc9a4', lilac: '#c9a4dc', red: '#f0501c', blue: '#58b4cc', white: '#f6f4ee', amber: '#f0b010' },
  mark(x, y, z) {
    if (z < 1.05) return y < -0.7 && disc(x - 0.5 - 0.25 * (z - 0.4), z - 0.4, 0.11, 0.17) < 0 ? 'lilac' : undefined;
    y = (y - 0.04) / 1.08; x /= 1.08;
    const w = y;
    if (hypot(x + 0.21, w - 0.09) < 0.06) return 'red';
    if (disc(x + 0.33, w - 0.41, 0.115, 0.1) < 0 || hypot(x + 0.06, w - 0.29) < 0.06) return 'lilac';
    if (min(disc(x + 0.28, w - 0.38, 0.27, 0.19), disc(x + 0.14, w - 0.27, 0.17, 0.15)) < 0) return 'peach';
    const e = hypot(x - 0.28, w - 0.22);
    if (hypot(x - 0.31, w - 0.18) < 0.065) return 'red';
    if (e < 0.135) return 'white';
    if (e < 0.2) return 'blue';
    if (min(line(x, w, -0.38, -0.12, -0.12, -0.08, 0.06), line(x, w, 0.13, -0.09, 0.42, -0.02, 0.055)) < 0) return 'amber';
    const m = rect(x + 0.02, w + 0.33 - 0.12 * x, 0.37, 0.11, 0.09);
    if (m < 0) { for (const [a, b] of blankgangTeeth) if (disc(x - a, w - b + 0.03, 0.06, 0.085) < 0) return 'white'; return 'red'; }
    if (hypot(x - 0.5, w + 0.4) < 0.07 || hypot(x + 0.06, w + 0.56) < 0.06 || hypot(x + 0.28, w + 0.55) < 0.045 || hypot(x - 0.3, w - 0.56) < 0.045) return 'lilac';
    if (disc(x - 0.48, w + 0.3, 0.17, 0.18) < 0) return 'peach';
    if (disc(x - 0.44, w + 0.58, 0.12, 0.09) < 0 || disc(x - 0.08, w - 0.55, 0.17, 0.045) < 0) return 'amber';
  },
};

// Hidden HungEarl: spots of lilac and amber floating in the clear head.
const hungearlspots = {
  paints: { lilac: '#c8a0e0', amber: { c: '#e8b414', clear: 0.3 } },
  mark(x, y, z, m) {
    if (m !== 'head') return;
    const Y = y - 0.02, Z = z - 0.84, v = Y * 0.92 + Z * 0.39, n = Z * 0.92 - Y * 0.39;
    if (n < 0.25) return;
    if (hypot(x + 0.15, v - 0.72) < 0.055 || hypot(x - 0.36, v - 0.7) < 0.085 || hypot(x + 0.52, v - 0.23) < 0.095 || hypot(x + 0.02, v - 0.24) < 0.07 || disc(x - 0.6, v - 0.24, 0.12, 0.08) < 0) return 'lilac';
    if (hypot(x + 0.03, v + 0.42) < 0.045 || hypot(x - 0.14, v + 0.41) < 0.05) return 'lilac';
    if (hypot(x + 0.5, v - 0.62) < 0.16 || hypot(x + 0.22, v - 0.6) < 0.085 || disc(x + 0.52, v + 0.36, 0.17, 0.13) < 0) return 'amber';
  },
};

// Dude: the two ribbons round a red hat, the lower one gold and green by turns.
const dudestripes = {
  paints: { gold: '#d8a850', green: '#1f8a4c' },
  mark(x, y, z, m) {
    if (m !== 'hat') return;
    const p = y + 0.1 * (1.1 - z), t = abs(x) > 0.86 ? 0.9 * (x < 0 ? -1 : 1) - (z - 1) * (x < 0 ? -1 : 1) * -1 : x;
    if (abs(p - 0.47) < 0.06) return abs(((t * 1.7 + 20.25) % 1) - 0.5) < 0.2 ? 'green' : 'gold';
    if (abs(p - 0.74) < 0.04) return 'gold';
  },
};

// --- KB Keycraft: Hootie BDay One-Offs: cream in the middle of the face, running out into raspberry ---
const hootiebday = { paints: { cream: '#fdf8d8', blush: '#eea0b4' }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'pupil') return undefined;
  const v = V(y, z), k = 0.2 * (noise(x * 2.4, v * 2.4, z * 2.4, 6) - 0.5);
  const d = min(hypot((x - 0.2) / 1.1, (v - 0.32) / 0.85) - 0.52, hypot((x - 0.33) / 0.85, v + 0.24) - 0.42) + k;
  return d < 0 ? 'cream' : d < 0.1 ? 'blush' : undefined;
} };

// --- KiyoKaps: Kiyo: icing running down over caramel, and red that pales towards the foot ---
const kiyocake = { paints: { caramel: { c: '#e6b87c', clear: 0.35 }, teal: '#1c9c90', blue: '#3c70c8', pink: '#f0a8c0', sun: '#e4b030' }, mark(x, y, z, m) {
  if (z < 0.9) {
    const s = abs(x) > abs(y) ? y + 4 : x, k = floor(s * 3.6), f = s * 3.6 - k - 0.5, h = noise(k * 3.7, 2, 1, 5);
    return z < 0.2 + 0.3 * h + (4 - 2 * h) * f * f * 0.35 ? 'caramel' : undefined;
  }
  if (m === 'ink') return undefined;
  for (const [a, b, r, c] of [[0.36, 0.22, 0.06, 'teal'], [-0.3, -0.26, 0.055, 'teal'], [-0.02, -0.36, 0.04, 'blue'], [-0.36, 0.3, 0.05, 'pink'], [0.62, -0.6, 0.06, 'sun']]) if (hypot(x - a, y - b) < r) return c;
} };
const kiyobundle = { paints: { pale: { c: '#ec9c98', clear: 0.3, flake: '#fbe4d8', density: 0.12 } }, mark(x, y, z, m) {
  return z < 0.55 + 0.6 * (noise(x * 2.5, y * 2.5, z * 2, 3) - 0.5) ? 'pale' : undefined;
} };

// --- Unbranded.caps: Vector: orange thrown at the black slabs ---
const vectorFar = speck(['splash'], 4, 0.12, 4);
const VECTOR_DROPS = [-0.62, 0.86, 0.035, -0.4, 0.8, 0.05, -0.72, 0.42, 0.04, -0.5, 0.3, 0.03, -0.62, 0.18, 0.055, -0.36, 0.42, 0.03, -0.24, 0.24, 0.03, -0.82, 0.0, 0.05, -0.62, -0.18, 0.07, -0.78, -0.4, 0.04, -0.45, -0.3, 0.03, -0.55, -0.48, 0.045, 0.0, 0.05, 0.035, 0.42, 0.0, 0.07, 0.3, -0.12, 0.03, 0.62, -0.18, 0.045, 0.78, -0.02, 0.035, 0.85, -0.3, 0.06, 0.5, -0.34, 0.035, 0.72, -0.5, 0.04, 0.9, -0.62, 0.035, -0.86, 0.66, 0.04];
const vectorsplash = { paints: { splash: '#e0582c' }, mark(x, y, z, m) {
  if (m === 'slab' || m === 'mouth' || m === 'lip') return undefined;
  const v = y * 0.878 + (z - 0.87) * 0.479 + 0.05;
  if ((z - 0.87) * 0.878 - y * 0.479 < -0.15) return vectorFar(x, y, z);
  for (let i = 0; i < VECTOR_DROPS.length; i += 3) if (hypot(x - VECTOR_DROPS[i], v - VECTOR_DROPS[i + 1]) < VECTOR_DROPS[i + 2]) return 'splash';
  return undefined;
} };

// alheckz: ASS. The jaw runs down the front in drips and stray drops.
const assdrips = { paints: { drip: '#3fb4b0' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (x < -0.6 && y < 0.1 && y > -0.62 && z > 0.62 + 0.3 * abs(y + 0.3)) return 'drip';
  if (y > -0.6 || abs(x) > -y) return;
  const d = min(line(x, z, -0.46, 1, -0.44, 0.78, 0.17), line(x, z, -0.44, 0.78, -0.52, 0.5, 0.1), line(x, z, 0.04, 1, 0.02, 0.76, 0.13), line(x, z, 0.02, 0.76, -0.08, 0.44, 0.1), line(x, z, 0.52, 1, 0.5, 0.72, 0.1), disc(x + 0.82, z - 0.52, 0.09, 0.06), disc(x + 0.72, z - 0.3, 0.08, 0.05), disc(x - 0.42, z - 0.28, 0.14, 0.07));
  return d < 0 ? 'drip' : undefined;
} };

// Keymon: only the tip of the nose is pink; teal wiped over half of the faces.
const keymontip = face({ pink: { c: '#e8628e', flake: '#f6b4c8', density: 0.2 } }, (x, v, ax, m) => { if (m === 'nose' && v < 0.04) return 'pink'; });
const keymonteal = face({ teal: { c: ['#0e6468', '#137a78'], mix: 'marble' }, rim: '#3f9a78' }, (x, v, ax, m) => {
  const w = 0.03 * sin(x * 13 + v * 9);
  const d = min(
    disc(x - 0.44, v - 0.5, 0.4, 0.44), disc(x - 0.88, v - 0.84, 0.22, 0.2), rect(x - 0.02, v - 0.27, 0.16, 0.46),
    max(abs(hypot(x + 0.44, v - 0.46) - 0.33) - 0.14, 0.42 - v), poly(x, v, [-0.75, -0.22, 0.55, -0.24, 0.6, -0.6, 0.42, -0.98, -0.5, -0.94, -0.7, -0.6]), disc(x + 0.9, v + 0.42, 0.24, 0.2), disc(x + 0.36, v + 0.12, 0.24, 0.1),
  ) + w;
  if (d < -0.035) return 'teal';
  if (d < 0.015) return 'rim';
});

// Sadge: four quarters, light against dark; and a red star over the nose and chin.
const sadgecheck = {
  paints: { light: { c: ['#cbbda8', '#b8a993'], mix: 'marble' }, dark: { c: ['#3d3b38', '#4a4743'], mix: 'marble' } },
  mark(x, y, z, m) {
    const v = V(y, z), left = x < 0.05 + 0.025 * sin(v * 11), up = v > 0.2 + 0.02 * sin(x * 12);
    return (m === 'face' || m === 'eye' || m === 'mouth') === (left === up) ? 'light' : 'dark';
  },
};
const sadgestar = face({ red: '#cc2030', deep: '#7a0f1c', teal: '#1f8f86', green: '#2c9a44' }, (x, v, ax, m, _x, y, z) => {
  if (m !== 'face' && m !== 'mouth') return;
  const w = v - 0.17, k = 0.03 * noise(x * 9, v * 9, 1, 3);
  if (min(poly(ax, w, [0, 0.56, 0.035, 0.36, 0.13, 0.12, 0.44, 0.09, 0.24, -0.06, 0.14, -0.14, 0.17, -0.27, 0.08, -0.32, 0.045, -0.62, 0, -0.7, -0.2, -0.7, -0.2, 0.56])) + k < 0.015) return m === 'mouth' ? 'deep' : 'red';
  if (m === 'mouth') return;
  return noise(x * 3.2 + 4, v * 2.6, 2, 5) + 0.45 * (hypot(x, w) - 0.5) > 0.55 ? 'teal' : 'green';
});

// Toaster: the two words scratched into the sheet of paper.
const toasterwords = { paints: { ink: '#2a3a50' }, mark: (x, y, z, m) => (m === 'sign' && y < 0 && write([['ZORBS', -0.42, 1.27, 0.14, 0.12, 0.16], ['TOASTER', -0.52, 0.96, 0.105, 0.11, 0.16]])(x, z) ? 'ink' : undefined) };

export const ART32 = {
  hellostars, hellokirby, helloskynet, hellounnamed, hellomeowrio, fndipgrey, fndipstripe, fndiptide, fndiplash, fndipbead,
  dollydusk, ensohonor, kakashicell, commissionsplash, commissionstars, commissionsky, manospidey, manofather, encappedhollywood,
  drawntundra, drawnvidrio, demigems, forgemulder, rangoonstripes, wormfaceink, castsblood, castsrub, fauvpaint, fauvlaser, impnight,
  hawgslobber, yanzscroll, yanzember, commissiongreen, commissionknife, commissiondog, blankgang, hungearlspots, dudestripes,
  hootiebday, kiyocake, kiyobundle, vectorsplash, assdrips, keymontip, keymonteal, sadgecheck, sadgestar, toasterwords,
};
