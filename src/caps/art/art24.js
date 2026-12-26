// Painted artwork for the sculpts in models46.js and models47.js. Same format as art.js,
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

/** The top face with the front below it, drawn as one sheet; other sides get draw(±0.74, up, 0.74). */
const canvas = (paints, draw) => ({ paints, mark(x, y, z) { const w = z > 0.95 ? y - 0.03 : -0.72 - (0.98 - z); return z > 0.95 || (y < 0 && abs(y) > abs(x)) ? draw(x, w, abs(x), z) : draw(x > 0 ? 0.74 : -0.74, y, 0.74, z); } });

const LETTER = {
  A: [0, -1, 0.5, 1, 1, -1], B: [0, -1, 0, 1, 0.8, 0.8, 0.8, 0.2, 0, 0, 1, -0.3, 0.9, -0.9, 0, -1], C: [1, 1, 0, 0.8, 0, -0.8, 1, -1], D: [0, -1, 0, 1, 1, 0.5, 1, -0.5, 0, -1], E: [1, 1, 0, 1, 0, 0, 0.8, 0, 0, 0, 0, -1, 1, -1],
  F: [1, 1, 0, 1, 0, -1, 0, 0.1, 0.8, 0.1], G: [1, 1, 0, 0.8, 0, -0.8, 1, -1, 1, 0, 0.5, 0], H: [0, 1, 0, -1, 0, 0, 1, 0, 1, 1, 1, -1], I: [0.5, 1, 0.5, -1], J: [1, 1, 1, -0.8, 0.5, -1, 0, -0.7], K: [0, 1, 0, -1, 0, 0, 1, 1, 0, 0, 1, -1],
  L: [0, 1, 0, -1, 1, -1], M: [0, -1, 0, 1, 0.5, 0, 1, 1, 1, -1], N: [0, -1, 0, 1, 1, -1, 1, 1], O: [0, 1, 1, 1, 1, -1, 0, -1, 0, 1], P: [0, -1, 0, 1, 1, 1, 1, 0, 0, 0], Q: [0.6, -0.4, 1, -1, 0, -1, 0, 1, 1, 1, 1, -1], R: [0, -1, 0, 1, 1, 1, 1, 0.1, 0, 0.1, 1, -1],
  S: [1, 1, 0, 1, 0, 0, 1, 0, 1, -1, 0, -1], T: [0, 1, 1, 1, 0.5, 1, 0.5, -1], U: [0, 1, 0, -1, 1, -1, 1, 1], V: [0, 1, 0.5, -1, 1, 1], W: [0, 1, 0.2, -1, 0.5, 0.2, 0.8, -1, 1, 1], X: [0, 1, 1, -1, 0.5, 0, 0, -1, 1, 1], Y: [0, 1, 0.5, 0, 1, 1, 0.5, 0, 0.5, -1], Z: [0, 1, 1, 1, 0, -1, 1, -1],
};

const write = (rows) => (x, w) => { for (const [word, a, b, k, h, tilt] of rows) for (let i = 0; i < word.length; i++) { const p = x - a - i * k * 1.45, q = w - b - tilt * x; if (stroke(p / k, q / h, LETTER[word[i]], 0.16) < 0) return true; } return false; };

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

const tlingretro = { paints: { slime: '#b8e63a' }, mark: (x, y, z, m) => {
  if (m !== 'body') return;
  const [u, w] = flat(x, y, z), f = N(y, z) > 0.2 ? [x, V(y, z)] : [u, z], i = floor(f[0] * 6), g = noise(i * 5.3, 1, 2, 8), h = noise(i * 3.1, 7, 2, 9);
  if (abs(f[0] * 6 - i - 0.3 - 0.4 * g) < 0.2 && abs(f[1] - 1.1 * h + 0.3) < 0.24 * g && g > 0.42) return 'slime';
} };

const cocoflores = face({ yolk: '#f0ac24', ink: '#1b191d', teal: '#22a4b4', pink: '#f04a9c' }, (x, v, ax, m) => {
  if (m === 'horn') return disc(ax - 0.8, v - 0.84, 0.07) < 0 ? 'teal' : disc(ax - 0.62, v - 0.92, 0.06) < 0 ? 'pink' : disc(ax - 0.92, v - 0.62, 0.06) < 0 ? 'yolk' : undefined;
  if (m !== 'skin') return;
  if (poly(ax, v, [0, -0.14, 0.07, -0.26, 0.02, -0.29, 0, -0.26]) < 0.01) return 'ink';
  if (min(line(ax, v, 0.1, -0.48, 0.32, -0.45, 0.018), line(ax, v, 0.17, -0.4, 0.17, -0.55, 0.018), line(ax, v, 0.26, -0.39, 0.26, -0.53, 0.018)) < 0) return 'ink';
  if (hypot(ax - 0.37, v + 0.04) < 0.285 + 0.025 * cos(9 * atan2(v + 0.04, ax - 0.37))) return 'yolk';
});

const silencepool = canvas({ deep: '#1c2c98', pale: '#8cc0ee' }, (x, w, ax) => {
  const a = noise(x * 3.4 + 2, w * 3.4, 1, 7), b = noise(x * 3 + 9, w * 3, 1, 12);
  if (a > 0.69) return 'deep';
  if (b > 0.72 && ax > 0.2) return 'pale';
});
silencepool.mark = ((old) => (x, y, z, m) => (m === 'skull' || m === 'socket' || m === 'hand' ? undefined : old(x, y, z)))(silencepool.mark);

const silencesplat = { paints: { gold: { c: '#c8a02c', flake: '#f0dc80', density: 0.25 } }, mark(x, y, z, m) {
  if (m !== 'top' || z < 0.9) return;
  const p = x - 0.02, q = y + 0.02, r = hypot(p, q), a = atan2(q, p);
  if (r < 0.34 + 0.2 * sin(a * 5 + 0.6) * sin(a * 3 + 1.4) + 0.06 * sin(a * 11)) return 'gold';
  if (min(disc(x - 0.5, y - 0.12, 0.05, 0.08), disc(x + 0.5, y + 0.36, 0.08, 0.04), disc(x - 0.18, y + 0.5, 0.05), disc(x - 0.5, y - 0.42, 0.04)) < 0) return 'gold';
} };

const WAR_SPOTS = [[-0.52, 0.42, 0.14], [0.5, 0.52, 0.14], [-0.46, -0.3, 0.11], [0.56, -0.1, 0.14], [-0.06, -0.58, 0.15], [0.3, -0.56, 0.12], [0.66, 0.24, 0.08]];
const silencewar = { paints: { gold: { c: '#c89a30', flake: '#f0d070', density: 0.25 } }, mark(x, y, z, m) {
  if (m === 'skull' || m === 'socket' || m === 'hand' || z < 0.7) return;
  const w = z > 0.95 ? y : y - 0.6 * (0.95 - z);
  for (const [a, b, r] of WAR_SPOTS) if (hypot(x - a, w - b) < r) return 'gold';
} };

const hobbitcandy = { paints: { green: '#6cb82c', blue: '#2450c8', orange: '#f07c2c' }, mark(x, y, z, m) {
  if (m !== 'stone') return;
  const r = round((y + 0.5) / 0.16), i = round(x / 0.185 + (r & 1) * 0.5);
  return [undefined, 'green', 'blue', 'orange', undefined][(((i * 2 + r * 3) % 5) + 5) % 5];
} };

/** A square of printed paper with a grey visitor on it. */
const acidAlien = (x, y, cx, cy, k, t) => {
  const p = ((x - cx) * cos(t) + (y - cy) * sin(t)) / k, q = ((y - cy) * cos(t) - (x - cx) * sin(t)) / k, d = rect(p, q, 1, 1, 0.05), ap = abs(p);
  if (d > 0) return;
  if (d > -0.13) return 'ink';
  { const a = ap - 0.4, b = q - 0.02; if (disc(a * 0.88 + b * 0.47, b * 0.88 - a * 0.47, 0.34, 0.2) < 0) return 'ink'; }
  if (line(ap, q, 0.02, -0.66, 0.12, -0.65, 0.06) < 0) return 'ink';
  if (poly(ap, q, [0, 1, 0.78, 0.9, 0.86, 0.3, 0.6, -0.45, 0.24, -0.88, 0, -0.92]) < 0) return 'grey';
  return p > 0 ? 'plum' : 'rust';
};
const ACID_FOUR = [0.75, -1, 0.75, 1, 0, -0.25, 1, -0.25], ACID_TWO = [0, 0.6, 0.5, 1, 1, 0.55, 0, -1, 1, -1], ACID_NIL = [0.5, 1, 0.05, 0.3, 0.05, -0.3, 0.5, -1, 0.95, -0.3, 0.95, 0.3, 0.5, 1];
/** 420 along the back edge: a, b = where it starts, k = width of a figure, h = half its height. */
const acidDigits = (x, y, a, b, k, h, tilt, r) => { const p = x - a, q = y - b - tilt * p; return min(stroke(p / k, q / h, ACID_FOUR, r), stroke(p / k - 1.45, q / h, ACID_TWO, r), stroke(p / k - 2.9, q / h, ACID_NIL, r)) < 0; };
const acidPrint = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'top' ? draw(x, y) : undefined; } });

const aciddreams = acidPrint({ ink: '#2e2a30', grey: '#c8ccba', plum: '#7c6cae', rust: '#94606c', faint: '#9890a0' }, (x, y) =>
  acidAlien(x, y, -0.06, -0.1, 0.34, 0.12) ?? (acidDigits(x, y, -0.42, 0.44, 0.24, 0.13, -0.12, 0.17) ? 'faint' : undefined));
const acidsolar = acidPrint({ ink: '#262228', grey: '#ccccb8', plum: '#5c54a4', rust: '#7c5c94' }, (x, y) => acidAlien(x, y, -0.06, 0.06, 0.34, 0.06));
const acidnoscope = acidPrint({ red: '#f0481c', ink: '#2c2620', card: '#c8bcc4', plum: '#5c2c84', amber: '#c86a30' }, (x, y) => {
  if (acidDigits(x, y, -0.4, 0.38, 0.27, 0.17, -0.1, 0.19)) return 'red';
  const p = x + 0.06, q = y + 0.1, r = hypot(p, q - 0.03);
  if (rect(p, q, 0.36, 0.33, 0.02) > 0) return;
  if (r < 0.2) return p + q > 0.02 ? 'amber' : 'plum';
  return r < 0.25 || rect(p, q, 0.32, 0.29, 0.02) > 0 ? 'ink' : 'card';
});
const acidsea = acidPrint({ gear: '#a4b0ac', dry: '#a08c44', seed: '#5c5426', pale: '#c8bc84' }, (x, y) => {
  const gear = (cx, cy, r) => { const p = hypot(x - cx, y - cy), a = atan2(y - cy, x - cx); return p < r * (1 + 0.12 * Math.sign(sin(a * 9))) && (p > r * 0.72 || p < r * 0.3 || abs(sin(a * 2.5)) < 0.2); };
  if (gear(-0.16, 0.36, 0.25)) return 'gear';
  for (const [a, b, r] of [[-0.06, -0.3, 0.24], [0.26, -0.18, 0.18], [0.34, 0.32, 0.16], [-0.42, 0.04, 0.13]]) {
    const p = hypot(x - a, y - b), t = atan2(y - b, x - a);
    if (p < r * 0.28) return 'seed';
    if (p < r * (0.8 + 0.25 * cos(t * 5 + a * 9))) return p < r * 0.55 ? 'pale' : 'dry';
  }
});
const aciduniverse = acidPrint({ ink: '#1e1a1e', white: '#e8eef4', blue: '#2c4cd0', gold: '#c8902c', red: '#c42a1c' }, (x, y) => {
  const p = (x + 0.02) * 0.8 + (y - 0.06) * 0.6, q = (y - 0.06) * 0.8 - (x + 0.02) * 0.6, d = rect(p, q, 0.4, 0.4, 0.02);
  if (d > 0) return;
  if (d > -0.035) return 'ink';
  const cx = p > 0 ? 0.19 : -0.19, cy = q > 0 ? 0.19 : -0.19, u = p - cx, w = q - cy, r = hypot(u, w), cold = p > 0 && q > 0;
  if (r > 0.165) return cold ? 'blue' : 'red';
  if (r > 0.14) return 'ink';
  const side = hypot(u, w - 0.07) < 0.07 ? true : hypot(u, w + 0.07) < 0.07 ? false : u > 0;
  if (hypot(u, abs(w) - 0.07) < 0.026) return side ? 'ink' : cold ? 'white' : 'gold';
  return side ? (cold ? 'white' : 'gold') : 'ink';
});

const blebludriiip = { paints: { blue: '#1c5cb0', red: '#dc3424', yellow: '#f4d420', green: '#4cb02c' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'patch') return x < -0.3 ? 'blue' : x > 0.3 ? 'yellow' : undefined;
  if (m === 'eye') return x < -0.3 ? 'red' : x > 0.3 ? 'green' : undefined;
  if (m === 'tooth') { const up = v > -0.36 + 0.08 * x * x; return x < -0.02 ? (up ? 'blue' : 'red') : x < 0.42 ? (up ? 'yellow' : 'green') : undefined; }
  if (m === 'body' && y < -0.6 && z < 0.6) { const i = round(x / 0.36 + 0.5); if (i > -2 && i < 3 && disc(x - (i - 0.5) * 0.36, z - 0.24, 0.125, 0.115) < 0) return ['blue', 'red', 'yellow', 'green'][i + 1]; }
} };
const bleblugold = { paints: { gold: { c: '#c08c28', metal: true } }, mark(x, y, z, m) { return m === 'tooth' && x > -0.4 && x < -0.2 && V(y, z) > -0.35 ? 'gold' : undefined; } };

/** A splash of drops on both sides of a cap: true inside one. */
const slankspot = (x, w, k, seed) => { const i = floor(x * k), j = floor(w * k); return hypot(x * k - i - 0.25 - 0.5 * noise(i, j, 1, seed), w * k - j - 0.25 - 0.5 * noise(i, j, 2, seed)) + 0.22 * noise(i, j, 3, seed); };

const slankdancer = { paints: { ink: '#26262a', slime: '#a8d43c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (z > 0.95) return min(disc(x + 0.46, y - 0.05, 0.09, 0.07), disc(x + 0.52, y + 0.05, 0.06, 0.08), disc(x + 0.44, y + 0.13, 0.05)) < 0 ? 'slime' : undefined;
  const side = abs(x) > abs(y), u = side ? y * 0.55 : x - 0.05, w = z - 0.52;
  if ((side && x > 0) || (!side && y < 0)) return stroke(u, w, [-0.2, 0.28, 0.18, -0.28], 0.045) < 0 || stroke(u, w, [0.2, 0.22, -0.16, -0.26], 0.045) < 0 ? 'ink' : undefined;
} };

const slanktongue = { paints: { tongue: '#f060a0', blush: '#f0a4c8', shade: '#9c3c80' }, mark(x, y, z, m) {
  if (m === 'rib') return y < -0.34 ? 'shade' : undefined;
  if (m !== 'body') return;
  if (z > 0.95) return stroke(x, y, [-0.36, 0.0, -0.5, -0.12, -0.6, -0.1, -0.5, -0.12, -0.55, -0.22], 0.04) < 0 ? 'tongue' : undefined;
  if (x > 0.3 && noise(y * 1.4, z * 1.4, x, 8) > 0.5 + 0.3 * z) return 'blush';
} };

const grimacestache = face({ stache: '#232024', iris: '#4c5468' }, (x, v, ax, m) => {
  if (m === 'eye') return disc(ax - 0.42, v - 0.72, 0.08) < 0 ? 'iris' : undefined;
  if (m === 'body' && v > 0.2 && stroke(ax, v, [0.14, 0.46, 0.4, 0.46, 0.66, 0.47, 0.9, 0.58], 0.06 - 0.03 * abs(ax - 0.35)) < 0) return 'stache';
});

const pikamaeyes = (ax, v, r = 0.1) => (disc(ax - 0.31, v - 0.3, 0.035) < 0 ? 'glint' : disc(ax - 0.33, v - 0.27, r) < 0 ? 'ink' : undefined);
const pikamaog = face({ ink: '#1c1c24', glint: '#f8fafa', blush: '#c0eef4', mouth: '#a8242c', paper: '#f8c81c', red: '#d8281c', trim: '#c8301c' }, (x, v, ax, m, X, y, z) => {
  if (rect(x + 0.03, v - 0.68, 0.17, 0.3, 0.02) < 0 && z > 0.6) return min(stroke(x + 0.03, v, [-0.09, 0.88, 0.09, 0.88, 0, 0.88, 0, 0.72, -0.09, 0.72, 0.09, 0.74], 0.022), stroke(x + 0.03, v, [0.08, 0.64, -0.08, 0.58, 0.06, 0.5, -0.06, 0.44], 0.022)) < 0 ? 'red' : 'paper';
  if (m === 'face') return pikamaeyes(ax, v, 0.115) ?? (disc(ax - 0.07, v - 0.14, 0.025, 0.035) < 0 ? 'glint' : disc(x, v - 0.08, 0.13, 0.085) < 0 ? 'mouth' : disc(ax - 0.47, v - 0.08, 0.085) < 0 ? 'blush' : undefined);
  if (m === 'skirt' && abs(v + 0.86 + 0.04 * sin(x * 7)) < 0.022) return 'trim';
});
const pikamanoface = face({ ink: '#1c1c22', mauve: '#8c5ca8', petal: '#f0f0ec' }, (x, v, ax, m) => {
  if (m === 'face') return disc(ax - 0.31, v - 0.27, 0.1, 0.075) < 0 || disc(x, v - 0.1, 0.075, 0.05) < 0 ? 'ink' : ax > 0.24 && ax < 0.4 && ((v > 0.38 && v < 0.62 - 1.2 * abs(ax - 0.32)) || (v < 0.17 && v > -0.12 + 1.2 * abs(ax - 0.32))) ? 'mauve' : undefined;
  if (m === 'body' && v > 0.6) { const a = atan2(v - 0.78, ax - 0.3), r = hypot(ax - 0.3, v - 0.78); if (r < 0.085 + 0.045 * cos(a * 5)) return r < 0.03 ? 'mauve' : 'petal'; }
});
const pikamamictlan = face({ ink: '#1e1c20', orange: '#f49c2c', pink: '#e04c94', teal: '#48b8c4', violet: '#7c4ca8' }, (x, v, ax, m) => {
  if (m === 'face') {
    if (disc(ax - 0.31, v - 0.25, 0.14, 0.11) < 0) return 'ink';
    if (disc(ax - 0.31, v - 0.25, 0.18, 0.15) < 0) return 'orange';
    if (disc(x, v - 0.1, 0.05, 0.05) < 0 || abs(v + 0.03) < 0.018 && ax < 0.2 || abs(v + 0.03) < 0.05 && abs(ax - 0.08) < 0.016) return 'ink';
    const a = atan2(v - 0.42, x), r = hypot(x, v - 0.42);
    if (v > 0.42 && r > 0.06 && r < 0.2 && sin(a * 9) > 0.2) return a > 1.57 ? 'pink' : 'teal';
    if (v < 0.05 && ax > 0.36 && slankspot(x, v, 9, 3) < 0.3) return x < 0 ? 'orange' : 'teal';
  }
  if (m === 'skirt') { const u = x * 0.8 + v * 0.6, w = v * 0.8 - x * 0.6 * 0.5; if (slankspot(u, w, 4.6, 5) < 0.42) return ['pink', 'teal', 'orange', 'violet'][floor(noise(floor(u * 4.6), floor(w * 4.6), 4, 9) * 4)]; }
  if (m === 'body' && v > 0.66 && disc(ax - 0.34, v - 0.8, 0.13, 0.07) < 0) return disc(ax - 0.34, v - 0.8, 0.07, 0.035) < 0 ? 'orange' : 'teal';
});
const pikamabanana = { paints: { ink: '#241c1c', glint: '#fcfaf4', pink: '#f4a4a4', tan: '#ecc474' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'ear') return x > 0 ? 'pink' : undefined;
  if (m === 'body') return (disc(x - 0.55, v - 0.95, 0.45, 0.35) < 0) || (x < -0.6 && disc(y + 0.35, z - 0.25, 0.5, 0.35) < 0) || (x > 0.6 && disc(y - 0.5, z - 0.3, 0.4, 0.35) < 0) ? 'pink' : undefined;
  if (m !== 'face') return;
  if (disc(x, v - 0.2, 0.065, 0.045) < 0 || stroke(ax, v, [0, 0.18, 0, 0.1, 0.09, 0.07, 0.13, 0.12], 0.02) < 0 || disc(x, v - 0.04, 0.05, 0.05) < 0) return 'ink';
  return pikamaeyes(ax, v, 0.09) ?? (disc(x, v - 0.1, 0.2, 0.17) < 0 ? 'tan' : disc(x - 0.4, v - 0.4, 0.26, 0.28) < 0 ? 'pink' : ax > 0.46 && abs(abs(v - 0.1) - 0.05) < 0.02 ? 'tan' : undefined);
} };
const pikamastrawberry = { paints: { ink: '#241c20', glint: '#fcfafa', blush: '#f49ca0', pale: '#f8b8b4', cream: '#f8e4d0', seed: '#f8d060' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'body') return ax > 0.7 && N(y, z) < 0.3 && abs(abs(z - 0.45 + 0.25 * y) - 0.16) < 0.06 && abs(y) < 0.55 ? 'pale' : v > 0.66 && slankspot(x, v, 5, 4) < 0.16 ? 'seed' : undefined;
  if (m !== 'face') return;
  if (disc(x, v - 0.2, 0.07, 0.05) < 0 || stroke(ax, v, [0, 0.18, 0, 0.09, 0.08, 0.06, 0.12, 0.1], 0.02) < 0) return 'ink';
  return pikamaeyes(ax, v, 0.09) ?? (disc(x, v - 0.1, 0.19, 0.16) < 0 ? 'cream' : disc(ax - 0.47, v - 0.08, 0.09, 0.075) < 0 ? 'blush' : undefined);
} };

/** Where a spot lies on a cap with a sloping face: the face as one sheet, the sides on their own. */
const skelesheet = (x, y, z) => (N(y, z) > 0.12 ? [x, V(y, z)] : flat(x, y, z));
const skeleink = face({ ink: '#2a2626' }, (x, v, ax, m, X, y, z) => {
  if (m === 'skull' || m === 'socket' || m === 'gap') return;
  if (x > 0.08 && v > 0.2 && slankspot(x, v, 9, 2) < 0.52 - 0.7 * hypot(x - 0.36, (v - 0.55) * 1.2)) return 'ink';
  const r = hypot(x * 0.86, v - 0.2);
  if (v < -0.2 && x > -0.35 && r > 0.6 && r < 0.95 && abs(r * 7.6 - round(r * 7.6)) < 0.2 + 0.12 * sin(x * 11 + r * 30)) return 'ink';
  if (x > 0.1 && z > 1.1 && y > 0.8 - 0.16 * noise(x * 5, 1, 1, 3)) return 'ink';
});
const skelespecks = { paints: { teal: '#4cc4ac' }, mark(x, y, z, m) { if (m === 'skull' || m === 'socket' || m === 'gap') return; const [u, w] = skelesheet(x, y, z); return slankspot(u, w, 3.4, 3) < 0.2 || slankspot(u, w, 7, 5) < 0.2 ? 'teal' : undefined; } };
// Painted drops on the black key: where, how big, how far tilted, which paint, and its middle.
const skeledrops = [[0.3, 0.86, 0.17, 0.055, 0.5, 'orange'], [0.56, 0.86, 0.11, 0.06, 0.2, 'pink'], [0.62, 0.62, 0.1, 0.045, -0.3, 'orange'], [0.6, 0.32, 0.16, 0.045, -0.5, 'yellow'], [0.66, 0.06, 0.12, 0.05, -0.9, 'violet'],
  [-0.84, 0.8, 0.12, 0.045, 1.2, 'yellow'], [-0.82, 0.28, 0.1, 0.13, 0, 'orange', 'pink'], [-0.72, -0.02, 0.05, 0.14, 0.4, 'violet'], [-0.62, -0.28, 0.13, 0.06, -0.3, 'pink'], [-0.8, -0.52, 0.045, 0.17, 0.2, 'teal'], [-0.58, -0.62, 0.05, 0.16, 0.3, 'orange'],
  [-0.22, -0.72, 0.13, 0.07, 0, 'orange'], [0.32, -0.72, 0.13, 0.07, 0, 'orange'], [0.05, -0.82, 0.24, 0.045, 0, 'teal'], [0.72, -0.4, 0.05, 0.14, -0.3, 'teal'], [0.62, -0.75, 0.12, 0.05, 0.3, 'pink']];
const skelemictlan = { paints: { pink: '#e83c6c', orange: '#f8902c', yellow: '#ecd42c', teal: '#38b4d0', violet: '#7850b0' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z);
  if (m === 'skull') { const a = atan2(v - 0.43, x + 0.28), r = hypot(x + 0.28, v - 0.43); if (abs(r - 0.26) < 0.05 && cos(a * 9) > 0) return 'pink'; return disc(x + 0.27, v + 0.2, 0.05) < 0 ? 'violet' : disc(x + 0.1, v + 0.2, 0.05) < 0 ? 'teal' : undefined; }
  if (m === 'socket' || m === 'gap') return;
  if (n > 0.02) { for (const [a, b, c, d, t, p, q] of skeledrops) { const X = x - a, Y = v - b, e = disc(X * cos(t) + Y * sin(t), Y * cos(t) - X * sin(t), c, d); if (e < 0) return q && e < -0.045 ? q : p; } return; }
  if (x > 0 && slankspot(y, z, 3, 4) < 0.34) return ['pink', 'orange', 'teal', 'yellow'][floor(noise(floor(y * 3), floor(z * 3), 5, 7) * 4)];
} };
const skelejunkie = { paints: { slime: '#50308c', pale: '#a8e0b0', blood: '#c83c2c' }, mark(x, y, z, m) {
  if (m === 'skull' || m === 'socket' || m === 'gap') return;
  const v = V(y, z), n = N(y, z);
  if (n > 0) {
    if (m === 'crease' && x > 0.15 && v > 0.4 && v < 0.54) return 'blood';
    const pit = min(disc(x + 0.35, v - 0.44, 0.5, 0.54), disc(x + 0.2, v + 0.03, 0.4, 0.4)) - 0.05 * noise(x * 6, v * 6, 1, 4);
    if (pit < 0 && x < 0.02) return 'slime';
    if (x < 0.1 + 0.16 * noise(v * 5, 3, 1, 6) && x > -0.05 && v > 0.0) return 'slime';
    const i = floor(x / 0.17), len = 0.75 * noise(i, 1, 1, 5), p = abs(x - (i + 0.5) * 0.17 - 0.05 * (noise(i, 2, 2, 3) - 0.5));
    if (x < 0.4 && x > -0.72 && v < 0 && v > -0.18 - len && p < 0.035 + 0.035 * noise(i, 3, 2, 3)) return 'slime';
  }
  const [u, w] = skelesheet(x, y, z);
  return slankspot(u, w, 4.5, 6) < 0.2 ? 'pale' : undefined;
} };

const trappedmictlan = face({ violet: '#8c5cb4', pink: '#ec4868', orange: '#f8842c', yellow: '#f4c024', teal: '#48b4c4', black: '#232327' }, (x, v, ax, m) => {
  if (m !== 'skin' && m !== 'crease') return;
  const s = -0.87 * v - 0.42 * x;
  if (v < -0.62 + 0.3 * ax) return 'black';
  return s < -0.62 ? 'violet' : s < -0.34 ? 'pink' : s < -0.06 ? 'orange' : s < 0.18 ? 'yellow' : 'teal';
});
const trappeddualshock = face({ yellow: '#f8c418', red: '#e4381c', teal: '#54bcc4', blue: '#3094e4' }, (x, v, ax, m) => {
  if (m !== 'skin' && m !== 'crease') return;
  if (v > 0.52 - 0.25 * ax) return x < -0.02 - 0.45 * (v - 0.5) ? 'yellow' : 'red';
  if (ax > 0.14 + 0.62 * (0.46 - v) && v > -0.4) return x < 0 ? 'teal' : 'blue';
});
const trappedgoddes = face({ ink: '#5c4490' }, (x, v, ax, m) => (m !== 'glass' && ax > 0.08 && v > 0.32 && v < 0.62 && abs(sin(ax * 17 + 5 * noise(x * 5, v * 5, 1, 3)) * 0.6 + sin(v * 26 + 6 * noise(x * 5, v * 5, 2, 4)) * 0.6) < 0.3 ? 'ink' : undefined));
const trappednerve = face({ plum: '#8c2c84' }, (x, v, ax, m) => {
  if (m !== 'skin' && m !== 'crease') return;
  const w = noise(x * 2.6 + 3, v * 2.6, 1, 5);
  return (v < 0.24 && disc(x - 0.02, v + 0.02, 0.3, 0.26) < 0 && w > 0.42) || (v < -0.25 && abs(sin(v * 13 + x * 3 + 4 * w)) < 0.45) || (ax > 0.5 && v < 0.35 && w > 0.5) ? 'plum' : undefined;
});
/** Cracked skin: how far a spot is from the seam between two scales. */
const trappedseam = (u, w) => { let a = 9, b = 9; const i = floor(u), j = floor(w); for (let p = i - 1; p < i + 2; p++) for (let q = j - 1; q < j + 2; q++) { const d = hypot(u - p - noise(p, q, 1, 4), w - q - noise(p, q, 2, 4)); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a; };
const trappedparasite = { paints: { vein: '#a4508c' }, mark(x, y, z, m) { if (m === 'glass') return; const [u, w] = N(y, z) > 0.1 ? [x, V(y, z)] : flat(x, y, z); return trappedseam(u * 5, w * 5) < 0.17 ? 'vein' : undefined; } };

const pepperpatch = { paints: { teal: '#34b4b8', sky: '#6cd4e8', pink: '#e4449c', lime: '#c4cc34' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const w = y * 0.862 + (z - 0.54) * 0.506 + 0.12 * (noise(x * 3, y * 3, z * 3, 5) - 0.5);
  return disc(x - 0.6, w + 0.42, 0.34, 0.36) < 0 ? 'lime' : disc(x - 0.12, w + 0.42, 0.3, 0.16) < 0 ? 'pink' : disc(x - 0.35, w - 0.12, 0.2, 0.3) < 0 ? 'sky' : w > 0.42 || disc(x + 0.7, w - 0.4, 0.4, 0.3) < 0 || disc(x - 0.2, w + 0.72, 0.5, 0.2) < 0 ? 'teal' : undefined;
} };

const scarabjack = { paints: { ink: '#1e1a1c' }, mark(x, y, z, m) {
  if ((m !== 'body' && m !== 'groove') || y > 0.35) return;
  // Height on the picture, so that the face sits square to whoever looks at it.
  const ax = abs(x), w = y * 0.862 + (z - 0.54) * 0.506;
  if (poly(ax, w, [0.12, 0.16, 0.3, 0.32, 0.36, 0.42, 0.5, 0.36, 0.66, 0.42, 0.56, 0.2, 0.36, 0.1]) < 0 || disc(ax - 0.07, w + 0.03, 0.05, 0.045) < 0) return 'ink';
  if (poly(ax, w, [0, -0.24, 0.1, -0.16, 0.18, -0.26, 0.3, -0.18, 0.4, -0.22, 0.5, -0.06, 0.48, -0.34, 0.3, -0.5, 0.12, -0.56, 0, -0.52]) < 0) return 'ink';
} };

// --- C.Y.O Keycaps: blood run down from the third eye --------------------------------------------------

const yetiowlblood = face({ blood: '#b8141c' }, (x, v, ax, m) => {
  if (m === 'third' || m === 'socket') return v > 0.36 ? 'blood' : undefined;
  if (m !== 'face') return;
  if (disc(x, v - 0.56, 0.33 + 0.05 * sin(v * 23), 0.25) < 0 || max(ax - 0.24 + 0.5 * (0.4 - v), abs(v - 0.28) - 0.18) < 0) return 'blood';
  return v < 0.02 && ax < 0.085 + 0.02 * sin(v * 17) ? 'blood' : undefined;
});

// --- Clack Factory: paint on a plain key ----------------------------------------------------------------

/** Artwork on the top of a key: draw(x, y) names the paint. */
const splatsTop = (paints, draw) => ({ paints, mark(x, y, z) { return z > 0.8 ? draw(x, y - 0.04, z) : undefined; } });

const splatsblood = splatsTop({ red: '#dc2018' }, (x, w) => min(
  poly(x, w, [-0.9, 0.42, -0.56, 0.22, -0.34, 0.06, -0.2, -0.1, -0.2, -0.34, -0.1, -0.5, -0.12, -0.9, -0.9, -0.9]), line(x, w, -0.36, -0.2, 0.03, -0.05, 0.13), disc(x - 0.06, w + 0.03, 0.15),
  disc(x + 0.18, w - 0.4, 0.1), disc(x - 0.23, w - 0.27, 0.12), disc(x - 0.25, w + 0.42, 0.115)) < 0 ? 'red' : undefined);

const splatsrwb = splatsTop({ red: '#d81848', blue: '#1464bc' }, (x, w) => {
  if (min(poly(x, w, [-0.42, 0.34, -0.25, 0.06, -0.21, -0.12, -0.34, -0.46, -0.52, -0.16, -0.5, 0.0]), disc(x + 0.45, w - 0.5, 0.12), disc(x + 0.43, w + 0.55, 0.11)) < 0) return 'blue';
  return min(poly(x, w, [0.2, 0.3, 0.27, 0.0, 0.42, -0.1, 0.3, -0.18, 0.26, -0.42, 0.12, -0.26, -0.06, -0.2, 0.05, 0.0]), disc(x - 0.34, w - 0.44, 0.115), disc(x - 0.5, w + 0.14, 0.095), disc(x - 0.41, w + 0.57, 0.11)) < 0 ? 'red' : undefined;
});

const splatscamo = { paints: { tan: '#bc946c', leaf: '#b4bc5c', dark: '#44483a' }, mark(x, y, z) {
  const [u, w] = flat(x, y, z), a = noise(u * 3.6, w * 3.6, 1, 3), b = noise(u * 4, w * 4, 2, 8), c = noise(u * 5, w * 5, 3, 12);
  return c > 0.76 ? 'dark' : a > 0.7 ? 'leaf' : b > 0.7 ? 'tan' : undefined;
} };

const splatspaintball = splatsTop({ orange: '#f0602c', yellow: '#d8e42c', olive: '#8c9c3c' }, (x, w) => {
  if (min(disc(x + 0.26, w - 0.36, 0.23), poly(x, w, [-0.2, 0.52, 0.12, 0.52, 0.02, 0.38, 0.1, 0.16, -0.1, 0.22, -0.3, 0.1, -0.4, 0.3]), disc(x - 0.38, w - 0.42, 0.11), disc(x - 0.27, w + 0.02, 0.145)) < 0) return 'orange';
  if (min(rect(x + 0.74, w + 0.42, 0.22, 0.44, 0.05), rect(x + 0.6, w + 0.78, 0.36, 0.22, 0.1), disc(x - 0.22, w + 0.42, 0.115)) < 0) return 'yellow';
  return min(disc(x + 0.17, w + 0.38, 0.2), line(x, w, -0.6, -0.56, -0.24, -0.42, 0.14)) < 0 ? 'olive' : undefined;
});

const splatswhite = splatsTop({ red: '#c81438' }, (x, w) => min(
  disc(x + 0.31, w - 0.33, 0.2), line(x, w, -0.26, 0.3, 0.02, 0.0, 0.11), line(x, w, 0.04, 0.02, 0.38, 0.36, 0.07), disc(x - 0.42, w - 0.4, 0.125), disc(x - 0.06, w + 0.0, 0.14), poly(x, w, [0.08, 0.12, 0.12, -0.12, -0.3, -0.46, -0.34, -0.38, -0.08, -0.02]), disc(x - 0.34, w + 0.42, 0.15, 0.11)) < 0 ? 'red' : undefined);

// --- Death Dealer: three drops of blood beside the coffin -----------------------------------------------

const slumberblood = splatsTop({ red: '#c83430' }, (x, w) => min(
  poly(x, w, [0.5, 0.2, 0.42, -0.06, 0.58, -0.06]), poly(x, w, [0.3, -0.24, 0.21, -0.56, 0.4, -0.56]), poly(x, w, [-0.42, -0.42, -0.5, -0.68, -0.33, -0.68])) < 0 ? 'red' : undefined);

// --- Death Dealer: paint over Godric's brow -----------------------------------------------------------

const godricvsmile = face({ ink: '#1f1c1e' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'lip') return;
  return stroke(ax, v, [0, 0.0, 0.3, -0.03, 0.6, 0.06, 0.74, 0.22, 0.76, 0.42, 0.66, 0.54], 0.052) < 0 ? 'ink' : undefined;
}, -0.6);

const godricvstitch = face({ ink: '#1c1c26' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  return min(line(x, v, -0.36, 0.72, 0.02, 0.76, 0.03), line(x, v, -0.25, 0.62, -0.27, 0.86, 0.03), line(x, v, -0.09, 0.63, -0.1, 0.88, 0.03), line(x, v, 0.5, 0.74, 0.66, 0.44, 0.03), line(x, v, 0.46, 0.58, 0.64, 0.68, 0.03), line(x, v, 0.53, 0.46, 0.72, 0.55, 0.03)) < 0 ? 'ink' : undefined;
}, -0.6);

const godricvace = face({ mint: '#94ecc0' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const p = x + 0.05, q = v - 0.84;
  if (min(line(p, q, -0.18, -0.06, -0.12, 0.08, 0.032), line(p, q, -0.04, -0.06, 0.02, 0.1, 0.032), line(p, q, 0.1, -0.06, 0.16, 0.08, 0.032)) < 0) return 'mint';
  return min(disc(x + 0.76, v - 0.4, 0.065), disc(x + 0.64, v - 0.5, 0.045), disc(x + 0.68, v - 0.32, 0.04)) < 0 ? 'mint' : undefined;
}, -0.8);

// --- Jusherhoe: a spotted ferret, and a blood-spattered ape --------------------------------------------

const apestervil = face({ ink: '#1e1c20' }, (x, v, ax, m) => {
  if (m === 'eye') return hypot(ax - 0.6, v - 0.68) < 0.06 ? 'ink' : undefined;
  if (m !== 'ferret' && m !== 'hand' && m !== 'belly') return;
  const u = x * 6.2, w = v * 6.2, i = floor(u), j = floor(w), h = noise(i * 5.7, j * 3.9, 1, 4), g = noise(i * 3.1, j * 7.3, 2, 4);
  return hypot(u - i - 0.3 - 0.4 * h, w - j - 0.3 - 0.4 * g) < 0.3 ? 'ink' : undefined;
});

const apesterjason = { paints: { red: '#d41c24', ink: '#1e1c20', pink: '#f0a49c' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'ferret' && x < -0.24) return noise(x * 9, v * 9, 1, 6) > 0.62 ? 'red' : 'pink';
  if (m === 'ferret' || m === 'belly') return sin((x * 0.92 + v * 0.4) * 26) > -0.3 ? 'ink' : undefined;
  if (m !== 'body' && m !== 'back') return;
  const [u, w] = N(y, z) > 0 ? [x, v] : flat(x, y, z), p = u * 2.8, q = w * 2.8, i = floor(p), j = floor(q), h = noise(i * 5.7, j * 3.9, 1, 9), g = noise(i * 3.1, j * 7.3, 2, 9);
  if (hypot(p - i - 0.25 - 0.5 * h, (q - j - 0.25 - 0.5 * g) * (h > 0.5 ? 0.6 : 1)) < 0.2 * (g > 0.45 ? 1 : 0)) return h > 0.62 ? 'red' : 'ink';
  if (m === 'body' && N(y, z) > 0 && poly(x, v, [-0.3, 1.0, -0.12, 0.7, 0.1, 0.72, 0.2, 1.0]) < 0 && noise(x * 7, v * 5, 1, 4) > 0.4) return 'red';
} };

// --- Jusherhoe: make-up and moss on the howlers -----------------------------------------------------------

const iscreamrubble = { paints: { ink: '#221e20' }, mark(x, y, z, m) { return m === 'cuff' && noise(x * 7, V(y, z) * 7, 1, 5) > 0.62 ? 'ink' : undefined; } };

const iscreambitter = face({ plum: '#9c5ca0', moss: '#4c8428', pink: '#f4b8cc', teal: '#38b0b0' }, (x, v, ax, m) => {
  if (m === 'body') return disc(ax - 0.5, v - 0.74, 0.32, 0.17) < 0 ? 'plum' : v > -0.3 && ax > 0.5 && noise(x * 7, v * 7, 1, 11) > 0.72 ? 'moss' : undefined;
  if (m === 'scoop' || m === 'drip') return noise(x * 13, v * 13, 1, 3) > 0.66 ? 'pink' : undefined;
  return m === 'cone' && noise(x * 6, v * 6, 1, 7) > 0.5 ? 'teal' : undefined;
});

const iscreamclown = face({ red: '#d8203c', ink: '#3c383c', dirt: '#c0a080' }, (x, v, ax, m) => {
  if (m === 'cuff') return noise(x * 6, v * 6, 1, 4) > 0.62 ? 'dirt' : undefined;
  if (m !== 'body') return;
  if (min(line(ax, v, 0.46, 0.8, 0.46, 0.98, 0.045), stroke(ax, v, [0.62, 0.58, 0.68, 0.36, 0.72, 0.16, 0.6, 0.12], 0.045)) < 0) return 'red';
  return disc(ax - 0.47, v - 0.69, 0.24, 0.1) < 0 ? 'ink' : undefined;
});

const iscreamahh = { paints: { pale: '#a8d8f0', deep: '#1c4c9c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), p = x * 6, q = v * 6, i = floor(p), j = floor(q), h = noise(i * 5.7, j * 3.9, 1, 3), g = noise(i * 3.1, j * 7.3, 2, 3);
  if (v > 0.35 && hypot(p - i - 0.3 - 0.4 * h, q - j - 0.3 - 0.4 * g) < 0.28 * h + 0.06) return 'pale';
  return abs(x) > 0.72 && v > -0.2 && v < 0.62 && sin(v * 24 + x * 4) > 0.55 ? 'deep' : undefined;
} };

// --- Kin Caps: marks on the Kinsman's face ------------------------------------------------------------

const kinsmantriangle = face({ white: '#f4eef2' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'eye' && m !== 'lash') return;
  return max(poly(x + 0.02, v, [0, 0.26, 0.35, -0.24, -0.35, -0.24]), -poly(x + 0.02, v, [0, 0.07, 0.15, -0.13, -0.15, -0.13])) < 0 ? 'white' : undefined;
});

const kinsmanjester = face({ red: '#c81c24' }, (x, v, ax, m) => (m === 'face' && poly(ax, v, [0.14, 0.16, 0.56, 0.16, 0.36, -0.2, 0.27, -0.2]) < 0 ? 'red' : undefined));

const kinsmansimp = face({ red: '#c81830' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'eye' && m !== 'lash') return;
  const p = abs(ax - 0.33), q = v - 0.1;
  return min(disc(p - 0.085, q - 0.05, 0.1), poly(p, q, [0, 0.08, 0.17, 0.0, 0, -0.22])) < 0 ? 'red' : undefined;
});

const kinsmanpatina = { paints: { teal: '#7cd0cc', pale: '#c4e8e4' }, mark(x, y, z, m) {
  if (m === 'eye') return;
  const k = noise(x * 5, y * 5, z * 5, 6) * 0.45 + noise(x * 17, y * 17, z * 17, 2) * 0.55;
  return k > 0.66 ? 'pale' : k > 0.56 ? 'teal' : undefined;
} };

// --- Kin Caps: what the Kiddos wear ---------------------------------------------------------------------

const KIDC = cos(0.45), KIDS = sin(0.45);
const kiddoFace = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'eye' || m === 'mouth' ? undefined : draw(x, y * KIDC + (z - 0.6) * KIDS, (z - 0.6) * KIDC - y * KIDS, m); } });
const kiddoCheek = (x, v) => disc(abs(x - 0.025) - 0.375, v, 0.095) < 0;

const kiddoog = kiddoFace({ red: '#ec2444' }, (x, v, n) => (n > 0.2 && kiddoCheek(x, v) ? 'red' : undefined));

const kiddopika = kiddoFace({ red: '#e0202c', ink: '#1d1c20' }, (x, v, n, m) => {
  if (n < 0.2) return;
  if (kiddoCheek(x, v)) return 'red';
  if (disc(x - 0.03, v - 0.25, 0.065) < 0) return 'ink';
  return m === 'tuft' && abs(x - 0.04 - 0.3 * (v - 0.65)) > 0.04 ? 'ink' : undefined;
});

const kiddocub = kiddoFace({ ink: '#1f1a1c', white: '#f4ece0' }, (x, v, n) => {
  if (n < 0.1) return;
  if (min(line(x, v, -0.3, 0.86, -0.32, 0.56, 0.065), line(x, v, 0.02, 0.88, 0.09, 0.56, 0.065), line(x, v, 0.36, 0.86, 0.34, 0.54, 0.06)) < 0) return 'ink';
  if (min(line(x, v, -0.68, 0.08, -0.36, 0.0, 0.055), line(x, v, 0.5, 0.04, 0.84, 0.14, 0.055), line(x, v, 0.52, -0.16, 0.84, -0.06, 0.055)) < 0) return 'ink';
  if (disc(x - 0.035, v - 0.22, 0.085, 0.075) < 0) return 'ink';
  return rect(x - 0.035, v - 0.1, 0.22, 0.27, 0.2) < 0 ? 'white' : undefined;
});

const kiddomatcha = kiddoFace({ cream: '#dcdcc4' }, (x, v, n) => (sin((hypot(x + 1.66, v + 0.8) + 0.25 * min(n, 0.3)) * 13) > 0 ? 'cream' : undefined));

const kiddocane = kiddoFace({ red: '#e01424' }, (x, v, n) => (sin((hypot(x - 0.66, v + 0.86) - 0.3 * min(n, 0.3)) * 13.5 + 1) > 0 ? 'red' : undefined));

// --- LandCaps: what is painted on the Pocongs -----------------------------------------------------------

const pocongiris = face({ iris: '#d8701c', ink: '#17151a' }, (x, v, ax, m) => {
  if (m !== 'eye') return;
  const r = x < 0 ? hypot(x + 0.33, v - 0.13) : hypot(x - 0.31, v - 0.23) * 0.84;
  return r < 0.036 ? 'ink' : r < 0.092 ? 'iris' : r < 0.112 ? 'ink' : undefined;
});

const pocongboo = face({ ink: '#22242a', white: '#f4f4f6', red: '#d01c3c', wine: '#a8145c' }, (x, v, ax, m) => {
  if (m === 'body' || m === 'bundle') { if (rect(x - 0.12 - 0.2 * (-0.5 - v), v + 0.53, 0.12, 0.18, 0.05) < 0) return 'wine'; return; }
  if (min(hypot(x + 0.3, v - 0.2), hypot(x - 0.35, v - 0.31)) < 0.045) return 'white';
  if (m === 'eye' || m === 'socket' && v > 0) return 'ink';
  if (min(stroke(x, v, [-0.5, 0.52, -0.46, 0.4, -0.3, 0.37, -0.2, 0.44], 0.036), stroke(x, v, [0.1, 0.62, 0.18, 0.51, 0.34, 0.47, 0.5, 0.55], 0.036)) < 0) return 'ink';
  if (m === 'tooth') return;
  if (rect(x + 0.02, v + 0.28, 0.26, 0.14, 0.08) < 0) return 'red';
  return rect(x - 0.08, v + 0.46, 0.12, 0.14, 0.05) < 0 ? 'wine' : undefined;
});

const pocongstars = { paints: { white: '#f0f4f4' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'bundle') return;
  const v = V(y, z), p = [-0.1, -0.68, 0.1, -0.56, 0.42, -0.54, 0.5, -0.38, 0.72, -0.36];
  for (let i = 0; i < p.length; i += 2) if (hypot(x - p[i], v - p[i + 1]) < 0.045) return 'white';
  return stroke(x, v, p, 0.016) < 0 && N(y, z) > 0 ? 'white' : undefined;
} };

/** Gold dust, thickest round the eye and mouth. */
const skandalgold = { paints: { gold: { c: '#d0a83c', metal: true } }, mark(x, y, z, m) { if (m !== 'body' && m !== 'lip') return; const r = hypot(x * 1.2, (y - 0.15) * 0.8) + (z < 0.7 ? 0.5 : 0); return noise(x * 16, y * 16, z * 16, 5) * 0.75 + noise(x * 4, y * 4, z * 4, 8) * 0.5 > 0.47 + 0.42 * r ? 'gold' : undefined; } };

/** Three black whiskers on either side. */
const ttwhiskers = { paints: { ink: '#26262c' }, mark(x, y, z, m) { if (m !== 'body' || abs(x) < 0.83) return; const v = V(y, z), n = N(y, z); return n < 0.24 && n > -0.2 && abs(v) < 0.34 && abs(((n + 0.2) * 7.2) % 1 - 0.5) < 0.25 ? 'ink' : undefined; } };

/** The Ts end in red drops. */
const ttdrops = face({ red: '#e83c34' }, (x, v, ax, m) => (m === 'tl' && x < 0 && v < -0.12 ? 'red' : m === 'tr' && v < -0.01 ? 'red' : undefined));

const REAPER_SKULL = [0, 0.74, 0.34, 0.7, 0.58, 0.5, 0.64, 0.22, 0.56, 0.0, 0.34, -0.14, 0.32, -0.4, 0, -0.44];
const bongoreaper = face({ bone: '#f0eee6', dark: '#30304a' }, (x, v, ax, m) => {
  if (m !== 'body' || poly(ax, v, REAPER_SKULL) > 0) return;
  if (disc(ax - 0.4, v - 0.17, 0.17, 0.155) < 0 || disc(x, v - 0.09, 0.055, 0.085) < 0) return 'dark';
  return v < -0.28 && abs(((ax + 0.075) % 0.15) - 0.075) < 0.045 ? 'dark' : 'bone';
});

/** An orange mask over the brow and one eye. */
const bongohallow = face({ amber: '#f8a85c' }, (x, v, ax, m) => (m === 'body' && min(disc(x - 0.02, v - 0.3, 0.4, 0.36), disc(x - 0.05, v + 0.05, 0.3, 0.16)) + 0.1 * (noise(x * 4, v * 4, 1, 3) - 0.5) < 0 ? 'amber' : undefined));

/** Red on one side, blue on the other, like the paper glasses. */
const bongothreed = { paints: { blue: '#58b0d8' }, mark(x, y, z, m) { return x < 0 && (m === 'inner' || m === 'eye' || m === 'pad') ? 'blue' : undefined; } };

/** Heart-shaped lenses over the eyes. */
const chathearts = { paints: { steel: '#8c8c98', cream: '#f8e8d4' }, mark(x, y, z, m) { if (m !== 'face' && m !== 'eye') return; const p = abs(abs(x) - 0.42), q = y * 0.955 + (z - 0.86) * 0.296 + 0.06; return min(hypot(p - 0.12, q - 0.09) - 0.14, poly(p, q, [0, 0.1, 0.12, 0.16, 0.25, 0.04, 0, -0.33])) < 0 ? 'steel' : 'cream'; } };

/** Three freckles over the nose. */
const chatdots = { paints: { red: '#e8486c' }, mark(x, y, z, m) { if (m !== 'face') return; const q = y * 0.955 + (z - 0.86) * 0.296; return min(hypot(x, q - 0.2), hypot(abs(x) - 0.17, q - 0.12)) < 0.05 ? 'red' : undefined; } };

const HANNABIE_STITCH = [0.42, -0.72, 0.64, -0.52];
const hannabiestitch = (x, v) => line(x, v, ...HANNABIE_STITCH, 0.018) < 0 || (x > 0.4 && x < 0.66 && abs(v + 0.62) < 0.18 && min(line(x, v, 0.42, -0.6, 0.52, -0.72, 0.016), line(x, v, 0.48, -0.55, 0.58, -0.67, 0.016), line(x, v, 0.54, -0.5, 0.64, -0.61, 0.016)) < 0);
const hannabiestreaks = (paint, list) => face({ paint, ink: '#22222e' }, (x, v, ax, m) => {
  if (m === 'face') return hannabiestitch(x, v) ? 'ink' : undefined;
  if (m === 'body') for (const [a, b, c, d] of list) if (line(x, v, a, b, c, d, 0.024) < 0) return 'paint';
}, 0.1);
const hannabiepurple = hannabiestreaks('#ccb8e4', [[-0.6, 0.1, -0.64, -0.08], [-0.42, 0.22, -0.45, -0.06], [-0.12, 0.38, -0.13, -0.04], [0.04, 0.34, 0.06, -0.08], [0.34, 0.24, 0.4, 0.0], [0.6, 0.1, 0.64, -0.08]]);
const hannabiepink = hannabiestreaks('#5058b8', [[-0.1, 0.34, -0.14, -0.06], [0.06, 0.36, 0.06, -0.06], [0.2, 0.32, 0.26, -0.04]]);

/** A pale hairband and a small red clip. */
const hannabieband = face({ white: '#fbeef0', red: '#e42434' }, (x, v, ax, m) => { if (m !== 'body') return; if (line(x, v, 0.0, 0.18, 0.14, 0.26, 0.045) < 0) return 'red'; return abs(v - 0.62 + 0.35 * x * x) < 0.05 ? 'white' : undefined; });

/** A black ribbon edged in white on the fringe. */
const hannabiebow = face({ ink: '#24222e', white: '#f0dcec' }, (x, v, ax, m) => { if (m !== 'body') return; const d = max(ax - 0.22, abs(v - 0.2) - 0.09 - 0.4 * ax); return d > 0 ? undefined : d > -0.032 || ax < 0.022 ? 'white' : 'ink'; });

/** Gold and orange squiggles between the eyes, one of them nearly a heart. */
const BUNNY_LOOP = [0.0, 0.2, 0.11, 0.23, 0.14, 0.1, 0.08, -0.04, -0.04, -0.05, -0.12, 0.05, -0.04, 0.12, 0.0, 0.2];
const bunnylove = face({ yellow: '#fcdc4c', orange: '#ec7c3c' }, (x, v, ax, m) => { if (m !== 'body') return; if (stroke(x, v, BUNNY_LOOP, 0.03) < 0) return 'yellow'; return stroke(x, v, [0.2, 0.22, 0.34, 0.26, 0.44, 0.34, 0.56, 0.4], 0.024) < 0 || stroke(x, v, [-0.42, 0.26, -0.28, 0.2, -0.24, 0.08], 0.024) < 0 || stroke(x, v, [0.16, -0.14, 0.32, -0.2], 0.022) < 0 ? 'orange' : undefined; });

/** Every feeler ends in a pale tip. */
const catlhutips = { paints: { sea: '#70e4dc' }, mark(x, y, z, m) { return m === 'beard' && y < -0.28 - 0.24 * (1 - abs(x - 0.07) / 0.5) ? 'sea' : undefined; } };

// A crackled skin: cells with veins between them, broken away in places to show the key.
const escgeneva = { paints: { skin: '#4f9c74', pale: '#8cc4a0', vein: '#a83c4c' }, mark(x, y, z) {
  const [u, w] = flat(x, y, z), k = 2.9, i = floor(u * k), j = floor(w * k); let a = 9, b = 9;
  for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++) { const d = hypot(u * k - p - noise(p * 5.7, q * 3.9, 1, 3), w * k - q - noise(p * 3.1, q * 7.3, 2, 3)); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
  if (z < 0.95 && z < 0.3 + 0.7 * noise(x * 2.6, y * 2.6, z * 2, 6)) return;
  return b - a < 0.11 ? 'vein' : noise(x * 4, y * 4, z * 4, 9) > 0.55 ? 'pale' : 'skin';
} };

// Frogs: soft spots scattered over a back; shapes off an arcade carpet.
const croakeyspots = { paints: { spot: '#b4c4ee' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.8) return;
  for (const [a, b, r, t] of [[-0.3, 0.2, 0.15, 0.09], [0.06, 0.44, 0.17, 0.11], [0.4, 0.22, 0.14, 0.1], [0.02, 0.1, 0.09, 0.07], [-0.44, 0.56, 0.1, 0.1], [0.56, 0.55, 0.12, 0.08]]) if (disc(x - a, y - b, r, t) < 0) return 'spot';
} };
const croakeyarcade = { paints: { violet: '#7c5ce0', pink: '#e85cb8', sky: '#7cc8ec' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), ax = abs(x);
  if (z > 0.85 && y > 0) { const r = disc(x + 0.02, y - 0.36, 0.34, 0.2); if (r < 0 && disc(x + 0.02, y - 0.36, 0.09, 0.06) > 0) return 'violet'; if (disc(x - 0.5, y - 0.14, 0.12, 0.08) < 0) return 'pink'; }
  if (z > 0.4 && y > -0.1 && stroke(x, y, [0.52, 0.5, 0.78, 0.52, 0.9, 0.3, 0.78, 0.08, 0.6, 0.16, 0.66, 0.32], 0.05) < 0) return 'sky';
  if (N(y, z) > 0) {
    if (disc(x + 0.3, v + 0.2, 0.14, 0.14) < 0) return 'violet';
    if (disc(x - 0.32, v + 0.2, 0.11, 0.12) < 0) return 'pink';
    if (line(x, v, 0.68, -0.14, 0.72, -0.5, 0.08) < 0) return 'pink';
    if (line(x, v, -0.2, 0.2, -0.3, 0.56, 0.08) < 0 || line(x, v, -0.36, -0.52, -0.1, -0.6, 0.07) < 0) return 'sky';
  }
} };

// Cows: blots round the hem and the back; two dabs on each cheek or none; a mottled muzzle.
const mooeBlots = [[1.0, -0.62, 0.28, 0.24, 0.26], [1.0, 0.1, 0.24, 0.2, 0.24], [1.0, 0.62, 0.5, 0.2, 0.24], [0.62, -1.0, 0.1, 0.24, 0.2], [-0.62, -1.0, 0.14, 0.22, 0.24], [0.5, 0.75, 1.02, 0.24, 0.2], [-0.5, 0.5, 1.1, 0.24, 0.2], [0.94, -0.2, 0.96, 0.14, 0.12]];
const mooeCoat = (paints, cheek, nose) => ({ paints, mark(x, y, z, m) {
  if (m === 'body') {
    for (const [a, b, c, r, h] of mooeBlots) if (hypot((x - a) / r, (y - b) / r, (z - c) / h) < 1 + 0.3 * (noise(x * 5, y * 5, z * 5, 4) - 0.5)) return 'blot';
    if (N(y, z) > 0 && cheek) for (const [a, b, r, t, p] of cheek) if (disc(x - a, V(y, z) - b, r, t) < 0) return p;
  }
  if (m === 'muzzle' && nose) for (const [a, b, r] of nose) if (hypot(x - a, V(y, z) - b) < r) return 'fleck';
} });
const mooeFlecks = [[-0.6, 0.08, 0.13], [-0.22, 0.18, 0.15], [-0.18, -0.24, 0.07], [0.22, 0.2, 0.12], [0.24, -0.02, 0.055], [0.62, -0.26, 0.12], [-0.56, -0.3, 0.07]];
const mooecarbonie = mooeCoat({ blot: '#3a3d44', dab: '#ec5a24' }, [[-0.78, 0.18, 0.055, 0.12, 'dab'], [-0.66, 0.16, 0.055, 0.12, 'dab'], [0.74, 0.18, 0.055, 0.11, 'dab'], [0.85, 0.22, 0.05, 0.1, 'dab']]);
const mooebeamer = mooeCoat({ blot: '#22245a', fleck: '#f0ecec' }, null, mooeFlecks);
const mooewiz = mooeCoat({ blot: '#33343a' }, [[-0.78, 0.16, 0.07, 0.06, 'blot'], [-0.68, 0.3, 0.05, 0.05, 'blot'], [0.78, 0.16, 0.08, 0.06, 'blot'], [0.1, 0.6, 0.06, 0.05, 'blot'], [-0.2, 0.72, 0.07, 0.05, 'blot'], [0.72, 0.62, 0.07, 0.06, 'blot']]);
const mooemarley = mooeCoat({ blot: '#2f3a26' }, [[-0.8, 0.12, 0.07, 0.06, 'blot'], [0.78, 0.14, 0.09, 0.07, 'blot'], [0.7, 0.66, 0.1, 0.07, 'blot'], [-0.66, 0.68, 0.08, 0.06, 'blot']]);
const mooebow = mooeCoat({ blot: '#1d1b1f', fleck: '#f2f0ee' }, [[-0.76, 0.14, 0.13, 0.17, 'blot'], [0.86, 0.1, 0.1, 0.14, 'blot']], mooeFlecks);

// The goggled ox: stripes along the hem of the jacket, and blood down one chin.
const boggoplasmo = { paints: { yellow: '#f0c020', red: '#d8342c', dark: '#4a3420' }, mark(x, y, z, m) { if (m === 'trim') return abs(x) > 0.86 && abs(y) > 0.86 ? 'red' : 'yellow'; if (m === 'body' && y < -0.6 && z < 0.6 && abs(x) < 0.7) return 'dark'; } };
const boggoblood = face({ blood: '#c81c1c' }, (x, v, ax, m) => { if (m === 'muzzle' && (rect(x, v + 0.42, 0.36, 0.085, 0.04) < 0 || line(x, v, -0.27, -0.42, -0.28, -0.7, 0.06) < 0 || line(x, v, -0.05, -0.42, -0.05, -0.62, 0.05) < 0 || line(x, v, 0.13, -0.42, 0.13, -0.68, 0.045) < 0 || line(x, v, 0.29, -0.42, 0.3, -0.6, 0.05) < 0)) return 'blood'; });
const boggoshock = { paints: { red: '#e03028', yellow: '#f0c020' }, mark(x, y, z, m) { if (m === 'trim') return z < 0.07 ? undefined : z < 0.13 ? 'red' : 'yellow'; } };

// The pilot's face: freckles, a smeared red grin, whisker dots.
const sachidots = face({ dot: '#2a1c30' }, (x, v, ax, m) => { if (m === 'face' && min(disc(ax - 0.5, v + 0.44, 0.032), disc(ax - 0.6, v + 0.5, 0.032), disc(ax - 0.5, v + 0.56, 0.032)) < 0) return 'dot'; });
const sachigrin = face({ red: '#c8242c' }, (x, v, ax, m) => { if (m === 'face' && stroke(ax, v, [0.26, -0.64, 0.42, -0.58, 0.56, -0.44, 0.62, -0.32], 0.06) < 0) return 'red'; });
const sachimark = { paints: { red: '#d8302c', hole: '#1c1418', lens: '#e43c30' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'body' && N(y, z) > -0.2 && v > 0.5 && min(line(x, v, 0.42, 0.74, 0.66, 0.84, 0.028), line(x, v, 0.5, 0.66, 0.62, 0.95, 0.028), line(x, v, 0.5, 0.92, 0.72, 0.72, 0.024)) < 0) return 'red'; if (m === 'lens' || m === 'pupil') { const p = abs(x) - 0.47, q = v - 0.14; return min(hypot(p - 0.09, q - 0.05), hypot(p + 0.09, q - 0.05), hypot(p, q + 0.11)) < 0.05 ? 'hole' : 'lens'; } } };

// Bunny Bento, Sushi: a white line round the lid, rice in the rolls, stripes on the salmon.
const bunnysushi = {
  paints: { white: '#f8f6f2', orange: '#f08c30', yellow: '#f4d048', red: '#e03c34' },
  mark(x, y, z, m) {
    if (m === 'body') return z > 0.85 && abs(rect(x, y + 0.02, 0.76, 0.74, 0.14)) < 0.028 ? 'white' : undefined;
    if (m === 'maki' || m === 'wrap') {
      const p = x + (m === 'maki' ? 0.46 : 0.47), q = y - (m === 'maki' ? 0.03 : -0.42), r = hypot(p, q);
      if (r < 0.075) return p > 0 ? 'orange' : q > 0 ? 'yellow' : 'red';
      return r < 0.165 && z > 1.05 ? 'white' : undefined;
    }
    if (m === 'olive') return abs(hypot(x, (y - 0.08) * 1.3) - 0.15) < 0.03 ? 'white' : undefined;
    if (m === 'salmon') return sin((y + 0.5 * x) * 26) > 0.45 ? 'white' : undefined;
  },
};

// Bunny Bento, Calcifer: his face on the front, yolks on the eggs.
const bunnycalcifer = {
  paints: { white: '#f8f4ec', black: '#1c181c', mouth: '#a82014', yolk: '#f8bc28' },
  mark(x, y, z, m) {
    if (m === 'body' && y < -0.6 && z < 0.85) {
      const r = hypot(abs(x) - 0.26, z - 0.56);
      if (r < 0.045) return 'black';
      if (r < 0.115) return 'white';
      if (rect(x, z - 0.27, 0.3, 0.07, 0.05) < 0) return 'mouth';
    }
    if (m === 'pea' && hypot(x - 0.45, y - 0.09) < 0.09) return 'yolk';
    if (m === 'salmon' && hypot(x - 0.44, y + 0.3) < 0.11) return 'yolk';
  },
};

// Phage Blanks, Blood Washed: one long spill across the top, drops around it.
const BLOOD_DROPS = [-0.32, 0.36, 0.13, 0.36, -0.2, 0.12, -0.05, 0.45, 0.04, -0.5, 0.1, 0.045, 0.5, 0.2, 0.035, 0.1, 0.3, 0.03, -0.42, -0.3, 0.03, 0.52, -0.42, 0.04, -0.12, 0.08, 0.035, 0.2, -0.46, 0.025, -0.56, 0.5, 0.05];
const phagebloodwashed = canvas({ blood: { c: '#cc1c2c', clear: 0.15 } }, (x, v) => {
  if (line(x, v, -0.32, 0.36, 0.36, -0.2, 0.03) < 0) return 'blood';
  for (let i = 0; i < BLOOD_DROPS.length; i += 3) if (hypot(x - BLOOD_DROPS[i], v - BLOOD_DROPS[i + 1]) < BLOOD_DROPS[i + 2]) return 'blood';
});

// Tokkibeehole, Lucky Butt: a fourth leaf makes the clover.
const beeholelucky = {
  paints: { leaf: '#a0dca0' },
  mark(x, y, z, m) { const q = y - 0.05, c = cos(3.6), s = sin(3.6); if (m === 'top' && z > 1 && disc(x * c + q * s - 0.42, q * c - x * s, 0.17, 0.125) < 0) return 'leaf'; },
};

// Gordal: a glint on the eyeball, and what floats in it.
const gordalGlint = (x, v) => disc(x + 0.22, v - 0.72, 0.1, 0.06) < 0;
const gordalgloss = face({ glint: '#ffffff' }, (x, v, ax, m) => (m === 'eye' && gordalGlint(x, v) ? 'glint' : undefined));
const gordalStar = (x, v) => { const a = atan2(v, x), r = hypot(x, v); return r < 0.075 + 0.035 * cos(a * 6); };
const gordalchicago = face({ white: '#f8f8f6', red: '#e42c28', glint: '#ffffff' }, (x, v, ax, m) => {
  if (m !== 'eye') return;
  const w = v - 0.44 - 0.12 * x;
  for (let i = 0; i < 4; i++) if (gordalStar(x + 0.39 - i * 0.26, w)) return 'red';
  if (abs(w) < 0.17) return 'white';
  if (gordalGlint(x, v - 0.06)) return 'glint';
});
const gordalearth = face({ glint: '#ffffff', deep: '#142c5c' }, (x, v, ax, m) => {
  if (m !== 'eye') return;
  if (gordalGlint(x, v)) return 'glint';
  if (hypot(x, (v - 0.45) * 1.1) > 0.5) return 'deep';
});
const gordalcopper = face({ patina: '#5cd0dc' }, (x, v, ax, m) => {
  if (m !== 'eye') return;
  const j = 0.05 * (noise(x * 9, v * 9, 1, 5) - 0.5);
  if (stroke(x + j, v, [0.02, 0.9, 0.0, 0.66, -0.06, 0.4, -0.08, 0.05], 0.05) < 0 || stroke(x + j, v, [0.0, 0.66, 0.1, 0.4, 0.16, 0.05], 0.035) < 0 || stroke(x + j, v, [0.02, 0.6, 0.24, 0.72, 0.34, 0.7], 0.025) < 0 || stroke(x + j, v, [-0.06, 0.4, -0.28, 0.48, -0.36, 0.6], 0.02) < 0) return 'patina';
});

// Rue, No Face: dark bars above and below the eyes.
const ruenoface = face({ bar: '#4c3c84' }, (x, v, ax, m) => (m === 'skin' && (line(ax, v, 0.52, -0.12, 0.5, -0.34, 0.045) < 0 || line(ax, v, 0.52, 0.22, 0.54, 0.4, 0.045) < 0) ? 'bar' : undefined));

// Kabi, Candle Bearer: three black scratches over one eye, red wax on the crown.
const kabicandle = {
  paints: { ink: '#1f1c22', wax: '#e8303c' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if ((m === 'crest' || m === 'spire') && v > 0.98) return 'wax';
    if (m === 'face') for (const o of [-0.1, 0.02, 0.14]) if (line(x, v, 0.42 + o, 0.36, 0.56 + o, 0.0, 0.024) < 0) return 'ink';
  },
};

// Jethro: moss and tar in the cracks, a second coat over one side.
const jethromoss = face({ moss: '#23402a', green: '#2c9440' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'eyer' || m === 'mouth' || m === 'tooth') return;
  if (min(line(x, v, -0.42, 0.04, -0.24, 0.2, 0.09), line(x, v, 0.0, 0.9, 0.08, 0.5, 0.06), line(x, v, 0.3, 0.28, 0.62, 0.28, 0.05)) < 0) return 'green';
  if (noise(x * 3.4, v * 3.4, 1, 12) > 0.68) return 'moss';
});
const jethrotar = face({ tar: '#3c3a3e' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'rim' && m !== 'lip' && m !== 'gum') return;
  if (min(disc(x - 0.7, v + 0.68, 0.26, 0.14), line(x, v, -0.3, 0.16, 0.0, 0.26, 0.09), disc(x + 0.72, v - 0.86, 0.3, 0.14), disc(x + 0.92, v - 0.2, 0.1, 0.24)) + 0.1 * (noise(x * 5, v * 5, 1, 3) - 0.5) < 0) return 'tar';
});
const jethrocoat = { paints: { red: '#e8583c', pink: '#e48cc4', mint: '#a4eca8', gold: '#f0d040', base: '#7c64e4' }, mark(x, y, z, m) {
  const v = V(y, z), w = 0.14 * (noise(x * 4, v * 4, 1, 7) - 0.5);
  if (z < 0.34 && m === 'body') return 'base';
  if (N(y, z) < 0 || (m !== 'body' && m !== 'rim' && m !== 'gum') || x < -0.05) return;
  if (abs(x - 0.1 - 0.2 * (v - 0.7)) < 0.12 + w && v > 0.42) return 'red';
  const s = v + 0.7 * x;
  if (x > 0.8 && v > 0.35) return 'gold';
  if (s < 0.34 + w && v > -0.5 && x > 0.25) return 'red';
  if (s < 0.6 + w && x > 0.4) return 'mint';
  if (x > 0.2 + w) return 'pink';
} };
const jethrostone = { paints: { slate: '#6c8488' }, mark(x, y, z, m) { return V(y, z) + 0.3 * noise(x * 4, y * 4, z * 4, 5) > 1.0 && (m === 'body' || m === 'rim') ? 'slate' : undefined; } };
const jethroflu = { paints: { pink: '#e03c78', gold: '#d8c428', moss: '#3c5c44', red: '#d8482c' }, mark(x, y, z, m) {
  const v = V(y, z), k = noise(x * 3, y * 3, z * 3, 4);
  if (m === 'mouth' && x < -0.25) return 'red';
  if (m !== 'body' && m !== 'lip') return;
  if (hypot(x - 0.8, v + 0.55) < 0.12 || hypot(x - 0.5, v + 0.9) < 0.1) return 'moss';
  if (x < -0.45 && v < -0.3 + 0.5 * (k - 0.5) && m === 'body') return 'pink';
  if (x > 0.35 && v < -0.35 + 0.5 * (k - 0.5)) return 'gold';
} };

const ezbeecamo = { paints: { leaf: '#8ede44', bark: '#5c2c28' }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'tooth' || m === 'feeler' || m === 'gum' || m === 'mark' || m === 'glint') return;
  if (noise(x * 3.6, y * 3.6, z * 3.6, 21) > 0.6) return 'leaf';
  if (noise(x * 3.4, y * 3.4, z * 3.4, 8) > 0.64) return 'bark';
} };

// Nekomata: what is painted on the eyepatch.
const nekomataCurl = (x, y) => {
  const u = x - 0.53, w = y + 0.25, r = hypot(u, w), a = atan2(w, u), t = (a < -2.2 ? a + 2 * PI : a) + 2.2;
  if (abs(r - 0.155 + 0.018 * t) < 0.033 || (r < 0.075 && t < 1.2 && w < 0.03)) return true;
  return min(line(x, y, 0.21, -0.02, 0.25, -0.09, 0.036), disc(x - 0.38, y + 0.03, 0.045, 0.05)) < 0;
};
const nekomataOn = (color, draw) => ({ paints: { sign: color }, mark(x, y, z, m) { return m === 'patch' && draw(x, y) ? 'sign' : undefined; } });
const nekomataswirl = nekomataOn('#d8a428', nekomataCurl);
const nekomatabone = nekomataOn('#f2ece4', nekomataCurl);
const nekomatagrape = nekomataOn('#8c5ce4', nekomataCurl);
const nekomataberry = nekomataOn('#f6e2e2', nekomataCurl);
const nekomataleaf = nekomataOn('#54d0a0', (x, y) => max(disc(x - 0.5, y + 0.22, 0.17, 0.19), 0.085 - hypot(x - 0.66, y + 0.28)) < 0 || line(x, y, 0.5, -0.08, 0.56, 0.0, 0.03) < 0);

// BB-Bear: red cheeks, a ring on the jar instead of the cross.
const bearShout = (x, v) => line(x, v, 0, -0.31, 0, -0.41, 0.032) < 0 || hypot(x, v + 0.52) < 0.036;
const bearcheeks = { paints: { cheek: '#e8582c', mark: '#2a2024' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'jar') return N(y, z) > 0.5 && bearShout(x, v) ? 'mark' : undefined; if (m === 'head') return disc(abs(x) - 0.84, v - 0.42, 0.15, 0.17) < 0 ? 'cheek' : undefined; } };
const bearalert = { paints: { mark: '#f8ecec' }, mark(x, y, z, m) { return m === 'jar' && N(y, z) > 0.5 && bearShout(x, V(y, z)) ? 'mark' : undefined; } };
const bearnought = { paints: { mark: '#f0eccc', dark: '#3a2822' }, mark(x, y, z, m) { if (m !== 'jar' || N(y, z) < 0.5) return; const d = disc(x, V(y, z) + 0.4, 0.1, 0.125); return d < -0.055 ? 'dark' : d < 0 ? 'mark' : undefined; } };

// XP v2: blood soaked through, soot on one side, a sky that turns to rust.
const xpwound = { paints: { blood: '#c0202c' }, mark(x, y, z, m) { return (m === 'body' || m === 'rag' || m === 'brain') && max(noise(x * 6, y * 6, z * 6, 23), noise(x * 5.4, y * 5.4, z * 5.4, 17)) > 0.74 ? 'blood' : undefined; } };
const xpsoot = { paints: { soot: '#3c3a3a', ash: '#8c8884' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'rag' && m !== 'brain') return;
  const k = 0.75 * x - 0.3 * V(y, z) + 1.1 * (noise(x * 7, y * 7, z * 7, 6) - 0.5);
  return k < -0.55 ? 'soot' : k < -0.24 ? 'ash' : undefined;
} };
const xpclouds = { paints: { rust: '#7c3a34', dusk: '#3c5a80' }, mark(x, y, z, m) { const k = V(y, z) + 0.7 * (noise(x * 4, y * 4, z * 4, 6) - 0.5); if (m === 'body' || m === 'rag') return k < -0.88 ? 'rust' : k < -0.72 ? 'dusk' : undefined; } };
const xpskies = { paints: { dusk: '#5c34a0', sea: '#5c90d4' }, mark(x, y, z, m) { const v = V(y, z), k = noise(x * 4, y * 4, z * 4, 6) - 0.5; if (m === 'brain' && x < -0.1) return 'sea'; if (m === 'body' || m === 'rag') return v + 0.8 * k < -0.5 ? 'dusk' : undefined; } };

// Puppet: sheets of clay in more colors, a rash.
const puppetpatch = { paints: { gold: '#e0b438', white: '#eceaee' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'padr') return v > 0.5 && x > 0.35 ? 'gold' : undefined;
  if (m === 'body' && x > 0.2) return v > 0.45 || v < -0.72 ? 'gold' : 'white';
  if (m === 'body' && v > 0.6) return 'white';
} };
const puppetrash = { paints: { spot: '#a44c30' }, mark(x, y, z, m) { return (m === 'body' || m === 'padl' || m === 'brow' || m === 'cheekr') && noise(x * 5, y * 5, z * 5, 3) > 0.72 ? 'spot' : undefined; } };

// Pintut: what each face wears. Drips hang from a sloping line.
const pintutDrip = (x, v, list) => { for (const [a, b, h, r] of list) if (line(x, v, a, b, a + 0.02, b - h, r) < 0) return true; return false; };
const pintutmask = face({ red: '#d81c30', hole: '#1c1a1c' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'band' && m !== 'chin') return;
  if (poly(x, v, [-0.24, 0.62, 0.24, 0.62, 0.0, 0.36]) < 0) return 'red';
  if (max(abs(v + 0.18 + 0.24 * x) - 0.055, abs(x - 0.02) - 0.28) < 0 || pintutDrip(x, v, [[-0.2, -0.16, 0.1, 0.05], [-0.03, -0.2, 0.17, 0.055], [0.14, -0.22, 0.2, 0.055]])) return 'red';
  if (hypot(ax - 0.59, v - 0.04) < 0.055 || hypot(ax - 0.44, v + 0.4) < 0.055) return 'hole';
});
const pintutbar = face({ milk: '#d6d1be' }, (x, v, ax, m) => { if (m === 'face' || m === 'chin') return max(abs(v + 0.22 + 0.24 * x) - 0.05, abs(x - 0.06) - 0.22) < 0 || pintutDrip(x, v, [[0.0, -0.24, 0.1, 0.045], [0.16, -0.26, 0.16, 0.045]]) ? 'milk' : undefined; });
const pintutdrool = face({ goo: '#9c44d0', lid: '#74ac64', gold: '#f4b82c' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'iris') { const p = ax - 0.29, q = v - 0.22; return hypot(p + 0.01, q + 0.07) < 0.065 ? 'gold' : q + 0.6 * p > 0.02 ? 'lid' : undefined; }
  if ((m === 'face' || m === 'chin') && (poly(x, v, [-0.14, -0.02, 0.36, -0.24, 0.32, -0.36, -0.1, -0.16]) < 0 || pintutDrip(x, v, [[0.0, -0.16, 0.12, 0.05], [0.18, -0.3, 0.2, 0.055]]) || hypot(x + 0.13, v + 0.27) < 0.05)) return 'goo';
});
const pintutgoo = face({ goo: '#8ce420', dark: '#1c1022' }, (x, v, ax, m) => { if (m !== 'face') return; if (pintutDrip(x, v, [[-0.6, 0.52, 0.2, 0.07], [0.56, 0.52, 0.36, 0.08], [-0.08, -0.2, 0.02, 0.07], [0.1, -0.24, 0.02, 0.08]])) return 'goo'; if (abs(v - 0.47) < 0.06) return 'dark'; });
const pintutscarf = { paints: { cloth: '#3c4468', blood: '#a01c24' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'face' && v > 0.45 && N(y, z) > 0) return 'cloth';
  if (m !== 'body') return;
  if (y < -0.6 && abs(x) < 0.09) return 'blood';
  if ((abs(x) > 0.84 || y < -0.9) && noise(x * 3, y * 3, z * 2, 5) > 0.62) return 'blood';
} };

// --- Bailong: caps and their badges ---------------------------------------------------------------------

const huntercamo = face({ brown: '#5c4030', green: '#9ca880' }, (x, v, ax, m, a, y, z) => {
  if (m !== 'hat' && m !== 'suit') return;
  if (noise(x * 4.2, y * 4.2, z * 4.2, 3) > 0.58) return 'brown';
  return noise(x * 4.6 + 7, y * 4.6, z * 4.6, 8) > 0.56 ? 'green' : undefined;
}, -9);
const hunterluigi = face({ white: '#f0f4ec' }, (x, v, ax, m) => (m === 'hat' && disc(x, v - 0.72, 0.29, 0.17) < 0 && stroke(x, v, [-0.09, 0.82, -0.09, 0.63, 0.12, 0.63], 0.04) > 0 ? 'white' : undefined), 0.3);
const huntermario = face({ white: '#f4f0f0' }, (x, v, ax, m) => (m === 'hat' && disc(x, v - 0.72, 0.31, 0.18) < 0 && stroke(ax, v, [0.17, 0.62, 0.11, 0.8, 0, 0.7], 0.042) > 0 ? 'white' : undefined), 0.3);

// --- Cantoclicks: toppings on the tart ------------------------------------------------------------------

/** draw(x, w) paints the filling; w runs up it, 0 in the middle, 0.42 at the rim. */
const eggtart = (paints, draw, more) => ({ paints, mark(x, y, z, m) { return m === 'fill' ? draw(x, y - 0.14) : more?.(x, y, z, m); } });
const eggtartberry = eggtart({ berry: '#dc2038', dark: '#a41028' }, (x, w) => {
  // The middle one lies behind the other two.
  const d = min(disc(x + 0.16, w + 0.05, 0.155, 0.14), disc(x - 0.16, w + 0.04, 0.155, 0.14));
  if (d < 0) return 'berry';
  return d < 0.035 && disc(x, w - 0.13, 0.17, 0.16) < 0 ? 'dark' : disc(x, w - 0.13, 0.15, 0.14) < 0 ? 'berry' : undefined;
});
const eggtartpretzel = eggtart({ dough: '#b87848' }, (x, w) => (min(stroke(abs(x), w, [0, 0.03, 0.08, 0.15, 0.2, 0.16, 0.24, 0.04, 0.17, -0.1, 0, -0.18], 0.038), stroke(x, w, [0, 0.03, -0.13, -0.17], 0.034), stroke(x, w, [0, 0.03, 0.13, -0.17], 0.034)) < 0 ? 'dough' : undefined));
const eggtartholly = eggtart({ leaf: '#3c9c3c', berry: '#e03028', icing: '#f8f4f0' }, (x, w) => {
  if (min(disc(x, w - 0.1, 0.075), disc(x + 0.07, w + 0.05, 0.075), disc(x - 0.09, w + 0.04, 0.075)) < 0) return 'berry';
  const a = abs(x) - 0.21, b = w - 0.06 - 0.3 * a;
  return abs(a) < 0.14 && abs(b) < 0.085 * (1 - abs(a) / 0.16) + 0.02 * cos(a * 60) ? 'leaf' : undefined;
}, (x, y, z, m) => {
  // Icing runs down over the two lower trays, with sugar dots in it.
  if ((m !== 'body' && m !== 'trim') || z > 0.82) return;
  const u = abs(x) > abs(y) ? y + 3 : x, t = z > 0.41 ? z - 0.8 : z - 0.4, i = round(u / 0.36);
  if (hypot(u - i * 0.36, t + 0.1) < 0.055) return i & 1 ? 'berry' : 'leaf';
  return t > -0.11 - 0.09 * noise(u * 5, z > 0.41 ? 3 : 7, 1, 5) ? 'icing' : undefined;
});
const eggtartheart = eggtart({ heart: '#c4242c' }, (x, w) => (hypot(abs(x) * 0.95, w - 0.75 * Math.sqrt(abs(x) * 0.22) + 0.02) < 0.17 ? 'heart' : undefined));
const eggtartleaf = eggtart({ cream: '#f0f4ec' }, (x, w) => {
  for (const [a, b, t] of [[-0.17, 0.16, -0.9], [-0.19, -0.02, -0.5], [-0.13, -0.2, -0.3], [0.03, 0.1, 1.2], [0.17, 0.14, 0.8], [0.13, -0.06, 0.7]]) {
    const u = (x - a) * cos(t) + (w - b) * sin(t), q = (w - b) * cos(t) - (x - a) * sin(t);
    if (abs(u) < 0.13 && abs(q) < 0.046 * (1 - (u / 0.13) ** 2)) return 'cream';
  }
});

// --- EchoppCaps: faces painted on the barrel ------------------------------------------------------------

const gudesFace = (paints, draw) => ({ paints, mark(x, y, z) { const K = z - 0.98, v = y * 0.878 + K * 0.479; return K * 0.878 - y * 0.479 > -0.4 && v > -0.92 ? draw(x, v) : y < -0.5 && draw(x, z - 9); } });

const gudesCross = (x, v, r = 0.045) => { const a = abs(x) - 0.34, b = v - 0.34; return stroke(a, b, [-0.09, 0.17, 0.09, -0.17], r) < 0 || stroke(a, b, [0.09, 0.17, -0.09, -0.17], r) < 0; };
const gudesSmile = (x, v) => stroke(x, v, [-0.62, -0.18, -0.4, -0.38, -0.14, -0.48, 0.14, -0.48, 0.4, -0.38, 0.62, -0.18], 0.04) < 0 || stroke(abs(x), v, [0.54, -0.12, 0.69, -0.25], 0.036) < 0;
const gudessmile = gudesFace({ white: '#f2efea' }, (x, v) => (gudesCross(x, v) || gudesSmile(x, v) ? 'white' : undefined));
const gudessand = gudesFace({ blue: '#a4d8ec' }, (x, v) => (gudesCross(x, v) || gudesSmile(x, v) ? 'blue' : undefined));
const gudesTeeth = (x, v, w, h, c) => {
  if (rect(x, v - c, w, h, 0.05) > 0) return 0;
  const p = (x + w) / (w / 2.5), q = (v - c + h) / h, a = (p + 0.02) % 1 - 0.5, b = q % 1 - 0.5;
  return abs(a) < 0.34 && abs(b) < 0.33 ? 2 : 1;
};
const gudesgum = gudesFace({ pink: '#f42c84', tooth: '#ecc8d8' }, (x, v) => { const t = gudesTeeth(x, v, 0.52, 0.24, -0.34); return t === 2 ? 'tooth' : t || gudesCross(x, v, 0.05) ? 'pink' : undefined; });
const gudesgrillz = gudesFace({ white: '#f2efe8', gold: { c: '#d8a028', metal: true } }, (x, v) => { const t = gudesTeeth(x, v, 0.62, 0.27, -0.33); return t === 2 ? 'gold' : t || gudesCross(x, v) ? 'white' : undefined; });
const gudeschristmas = gudesFace({ carrot: '#ec4c1c', coal: '#2c2624' }, (x, v) => {
  if (v > -2) {
    if (disc(x - 0.06, v + 0.03, 0.095) < 0 || (x < 0.06 && x > -0.52 && abs(v + 0.03 - 0.1 * (0.06 - x)) < 0.015 + 0.14 * (x + 0.52))) return 'carrot';
    if (stroke(x, v, [-0.24, -0.3, -0.1, -0.38, 0.1, -0.38, 0.24, -0.3], 0.036) < 0 || disc(abs(x) - 0.25, v + 0.29, 0.06) < 0) return 'coal';
    return;
  }
  const z = v + 9;
  return min(disc(x, z - 0.44, 0.055), disc(x, z - 0.27, 0.055), disc(x, z - 0.1, 0.055)) < 0 ? 'coal' : undefined;
});

// --- IISUDAS STUDIO: stripes and badges on the suit -----------------------------------------------------

const sugercube = (paints, draw) => ({ paints, mark(x, y, z, m) { return draw(x, y * 0.921 + (z - 0.98) * 0.389, m); } });
const sugercubeStripe = (x) => cos((x > 0.02 ? x - 0.25 : x + 0.22) * 44) < -0.1;
const sugercubecoco = sugercube({ white: '#f0ece8' }, (x, w, m) => {
  if (m === 'trouser') return sugercubeStripe(x) ? 'white' : undefined;
  return m === 'coat' && write([['COCO', 0.13, 0.2, 0.1, 0.065, 0]])(x, w) ? 'white' : undefined;
});
const sugercubemc = sugercube({ white: '#f8f0e4', red: '#dc2c1c' }, (x, w, m) => {
  if (m === 'trouser') return sugercubeStripe(x) ? 'white' : undefined;
  if (m === 'hat') return abs(w - 0.76) < 0.025 || abs(w - 0.64) < 0.025 ? 'red' : undefined;
  if (m === 'coat') return hypot(x - 0.42, w - 0.13) < 0.13 && stroke(abs(x - 0.42), w, [0.075, 0.07, 0.045, 0.19, 0, 0.09], 0.02) > 0 ? 'red' : x > 0.5 && (abs(w + 0.42) < 0.028 || abs(w + 0.54) < 0.028) ? 'red' : undefined;
});

// --- Ochre + Moss: spots, hearts and stars --------------------------------------------------------------

const goobSpots = [[-0.16, 0.5, 0.085], [0.17, 0.52, 0.1], [-0.36, 0.62, 0.05], [0.4, 0.66, 0.065], [-0.52, 0.5, 0.06], [0.56, 0.5, 0.045], [-0.42, 0.82, 0.05], [0.62, 0.78, 0.06], [-0.64, 0.74, 0.04], [0.36, 0.38, 0.045], [0.4, 0.88, 0.045], [-0.34, 0.38, 0.045]];
const goobDotted = (hex) => face({ spot: hex }, (x, v, ax, m) => { if (m === 'body' && v > 0.3) for (const [a, b, r] of goobSpots) if (disc(x - a, v - b, r, r * 1.15) < 0) return 'spot'; }, -0.4);
const goobspots = goobDotted('#f0f8f0'), goobyellow = goobDotted('#fcf0a8');
const gooblazuli = face({ blue: '#2444a0', gold: '#d8a860', pupil: '#14182c' }, (x, v, ax, m) => {
  if (m === 'eye') return disc(ax - 0.52, v - 0.12, 0.09) < 0 ? 'pupil' : undefined;
  if (m !== 'body') return;
  if (min(disc(x, v - 0.44, 0.07, 0.09), poly(ax, v, [-0.1, 0.42, 0.06, 0.42, 0, 0.26, -0.1, 0.26]), disc(ax - 0.2, v - 0.56, 0.05), disc(ax - 0.34, v - 0.68, 0.045), disc(ax - 0.16, v - 0.72, 0.03)) < 0) return 'blue';
  if (min(line(ax, v, 0.78, 0.36, 0.84, 0.44, 0.05), line(ax, v, 0.84, 0.16, 0.92, 0.18, 0.05), disc(ax - 0.64, v - 0.42, 0.045)) < 0) return 'blue';
  return disc(ax - 0.82, v + 0.02, 0.045) < 0 ? 'gold' : undefined;
}, -0.4);
const gooborion = face({ pale: '#d8ece8', star: '#fcfaf4', black: '#1b1a1f' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'glint') { const a = abs(ax - 0.52), b = abs(v - 0.14); return Math.sqrt(a) + Math.sqrt(b) < 0.38 ? 'star' : 'black'; }
  if (m !== 'body' && m !== 'belly') return;
  if (min(disc(ax - 0.78, v - 0.22, 0.05), disc(ax - 0.72, v - 0.34, 0.045), disc(ax - 0.6, v - 0.86, 0.04), disc(ax - 0.44, v - 0.8, 0.045), disc(ax - 0.5, v - 0.92, 0.035)) < 0) return 'pale';
  for (const [a, b, c, d] of [[-0.28, -0.96, -0.12, -0.78], [-0.02, -0.72, 0.06, -0.78], [0.14, -0.84, 0.24, -0.8], [0.32, -0.76, 0.4, -0.62]]) if (line(x, v, a, b, c, d, 0.026) < 0) return 'pale';
}, -0.4);
const goobHeart = (x, v, a, b, r, t) => { const p = ((x - a) * cos(t) + (v - b) * sin(t)) / r, q = ((v - b) * cos(t) - (x - a) * sin(t)) / r; return hypot(p, q * 1.1 - 0.75 * Math.sqrt(abs(p))) < 1; };
const gooblady = face({ pink: '#fcccc8', bug: '#2c2440' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'belly') return;
  for (const [a, b, r, t] of [[-0.62, 0.46, 0.09, 0.4], [-0.46, 0.76, 0.08, 0.2], [-0.76, 0.7, 0.07, 0.6], [0.66, 0.72, 0.09, -0.4], [0.76, 0.46, 0.08, -0.2]]) if (goobHeart(x, v, a, b, r, t)) return 'pink';
  if (v > -0.5) return;
  const d = disc((x + 0.02) * 0.9 + (v + 0.84) * 0.4, (v + 0.84) * 0.9 - (x + 0.02) * 0.4, 0.14, 0.1);
  if (min(disc(x - 0.13, v + 0.76, 0.06), line(x, v, 0.14, -0.74, 0.16, -0.62, 0.02), line(x, v, 0.18, -0.76, 0.3, -0.72, 0.02)) < 0) return 'bug';
  return d < 0 ? (min(disc(x + 0.06, v + 0.82, 0.03), disc(x - 0.01, v + 0.88, 0.03), disc(x - 0.02, v + 0.78, 0.028)) < 0 ? 'bug' : 'pink') : undefined;
});

// --- okeydokey studio: what is painted on the hen's front -----------------------------------------------

/** draw(x, z) paints the lower half of the front, side(y, z) the sides. */
const bok = (paints, draw, side) => ({ paints, mark(x, y, z, m) { return m !== 'body' ? undefined : y < -0.7 && abs(x) < abs(y) ? draw(x, z) : side?.(y, z); } });
const bokcheese = bok({ hole: '#ecb430' }, (x, z) => (min(disc(x - 0.06, z - 0.6, 0.095), disc(x + 0.34, z - 0.3, 0.075), disc(x - 0.5, z - 0.2, 0.06)) < 0 ? 'hole' : undefined), (y, z) => (min(disc(y + 0.6, z - 0.66, 0.08), disc(y + 0.5, z - 0.28, 0.06)) < 0 ? 'hole' : undefined));
const bokfreg = bok({ frog: '#74cc88', eye: '#1c5c40', blush: '#f8cca8' }, (u, t) => {
  const x = u / 1.2, z = 0.42 + (t - 0.44) / 1.3;
  if (min(disc(abs(x) - 0.13, z - 0.59, 0.045), disc(x, z - 0.52, 0.055, 0.03)) < 0) return 'eye';
  if (disc(abs(x) - 0.26, z - 0.46, 0.07, 0.05) < 0) return 'blush';
  return min(disc(x, z - 0.4, 0.27, 0.2), disc(abs(x) - 0.13, z - 0.59, 0.085)) < 0 ? 'frog' : undefined;
});
const bokbaer = bok({ bear: '#e8b890', face: '#5c3c30' }, (u, t) => {
  const x = u / 1.2, z = 0.42 + (t - 0.44) / 1.3;
  if (min(disc(abs(x) - 0.14, z - 0.5, 0.035), disc(x, z - 0.44, 0.055, 0.035), line(x, z, 0, 0.42, 0, 0.35, 0.018), line(abs(x), z, 0, 0.35, 0.07, 0.32, 0.018)) < 0) return 'face';
  return min(disc(x, z - 0.42, 0.29, 0.2), disc(abs(x) - 0.27, z - 0.56, 0.08)) < 0 ? 'bear' : undefined;
}, (y, z) => (min(disc(y + 0.52, z - 0.5, 0.15, 0.2), disc(y + 0.6, z - 0.72, 0.06)) < 0 ? 'bear' : undefined));
const bokStar = (a, b, r) => Math.sqrt(abs(a)) + Math.sqrt(abs(b)) < Math.sqrt(r);
const bokpotion = bok({ pink: '#ecb0e4' }, (x, z) => (bokStar(x, z - 0.5, 0.2) || min(disc(x + 0.45, z - 0.3, 0.04), disc(x - 0.42, z - 0.34, 0.045), disc(x - 0.4, z - 0.66, 0.035)) < 0 ? 'pink' : undefined), (y, z) => (bokStar(y + 0.5, z - 0.6, 0.18) || disc(y + 0.6, z - 0.28, 0.04) < 0 ? 'pink' : undefined));

// Drips and rings caught in the resin of the tall blank.
const sablankRing = (x, y, z, k, seed) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 4.7, j * 6.1, 1, seed); return h < 0.4 ? 9 : hypot(u * k - i - 0.32 - 0.36 * noise(i * 3.1, j * 2.3, 2, seed), w * k - j - 0.32 - 0.36 * noise(i * 2.7, j * 4.3, 3, seed)) - 0.12 - 0.36 * (h - 0.4); };
const sablankcapped = { paints: { deep: { c: '#2060d0', flake: '#40b4fc', density: 0.5 }, spot: '#5484d4' }, mark(x, y, z) { return z > 1.1 && hypot(x, y - 0.1) < 0.19 ? 'spot' : z < 0.42 + 0.3 * (noise(x * 3, y * 3, 1, 4) - 0.5) + 0.12 * (noise(x * 20, y * 20, z * 20, 5) - 0.5) ? 'deep' : undefined; } };
const sablankorange = { paints: { drip: { c: '#e06c0c', clear: 0.4 }, light: { c: '#fcbc4c', clear: 0.5 } }, mark(x, y, z) {
  if (z > 1.2) { const h = noise(x * 8, y * 8, 1, 6); return h > 0.68 ? 'light' : undefined; }
  const h = noise(flat(x, y, 0)[0] * 15, z * 1.8, 2, 8) + 0.16 * (0.6 - z);
  return h > 0.62 ? 'drip' : h < 0.36 ? 'light' : undefined;
} };
const sablanktwisted = { paints: { dark: { c: '#1c8014', clear: 0.35 }, light: { c: '#6cd428', clear: 0.45 }, violet: { c: '#6c34c8', flake: '#a874f4', density: 0.4 } }, mark(x, y, z) {
  if (z > 1.0 && y > 0.0 && noise(x * 7, y * 7, z * 7, 9) > 0.7) return 'violet';
  const h = noise(x * 8 + 3 * noise(x * 4, y * 4, z * 4, 2), y * 8, z * 4, 3); return h > 0.62 ? 'dark' : h < 0.36 ? 'light' : undefined;
} };
const sablankspring = { paints: { ring: { c: '#ecd838', clear: 0.3 }, pale: { c: '#a0d04c', clear: 0.3 } }, mark(x, y, z) { if (z < 0.35) return; const d = sablankRing(x, y, z, 3.6, 5); return abs(d) < 0.11 ? (z > 1.1 ? 'pale' : 'ring') : undefined; } };
const sablankmiami = { paints: { pink: { c: '#d07cb0', clear: 0.2 }, pale: { c: '#a8dce0', clear: 0.3 } }, mark(x, y, z) { if (z + 0.42 * y > 1.27) return 'pink'; const d = sablankRing(x, y, z, 3.4, 12); return z > 0.6 && abs(d) < 0.1 ? 'pale' : undefined; } };

// The cat lies in a frame of its own, tipped less than the faces are.
const catbuttUV = (y, z) => y * cos(0.42) + (z - 1) * sin(0.42);
const catbuttkirby = { paints: { red: '#ec3c5c', white: '#fce8ec' }, mark(x, y, z, m) { const v = catbuttUV(y, z); return m === 'body' && line(x, v, 0.44, 0.24, 0.58, 0.23, 0.045) < 0 ? 'red' : m === 'tail' && x > 0.62 ? 'white' : undefined; } };
const catbuttbongo = { paints: { red: '#e42424' }, mark(x, y, z, m) { const v = catbuttUV(y, z); return (m === 'body' || m === 'rump') && min(line(x, v, 0.22, -0.4, 0.14, -0.5, 0.04), line(x, v, 0.38, -0.46, 0.35, -0.59, 0.04), line(x, v, 0.55, -0.45, 0.58, -0.58, 0.04)) < 0 ? 'red' : undefined; } };
const catbuttbeige = { paints: { stripe: '#686c7c', black: '#26262a' }, mark(x, y, z, m) { const v = catbuttUV(y, z); return m === 'head' && min(line(x, v, -0.12, 0.68, -0.12, 0.84, 0.045), line(x, v, 0.04, 0.66, 0.04, 0.84, 0.045), line(x, v, 0.2, 0.68, 0.2, 0.84, 0.045)) < 0 ? 'stripe' : m === 'tail' && x > 0.66 ? 'black' : undefined; } };

const smokeyencore = face({ ink: '#2a2226' }, (x, v, ax, m) => (m === 'body' && min(line(x, v, 0.62, 0.35, 0.98, 0.33, 0.085), line(x, v, -0.76, 0.36, -1.1, 0.36, 0.085)) < 0 ? 'ink' : undefined), -2);
const smokeyshamrock = { paints: { gold: { c: '#dca42c', metal: true } }, mark(x, y, z, m) { return m !== 'eye' && m !== 'nose' && noise(x * 6, y * 6, z * 6, 11) > 0.71 ? 'gold' : undefined; } };
const smokeyretro = face({ yellow: '#f4dc38', pink: '#ec7484', orange: '#f09430', teal: '#28b4a0', violet: '#6440b4', blue: '#1c74dc' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'nose') return;
  if (min(disc(x + 0.68, v - 0.93, 0.085), abs(disc(x - 1.06, v + 0.32, 0.12, 0.2)) - 0.035) < 0) return 'yellow';
  if (min(stroke(x, v, [-0.18, 0.8, -0.1, 0.92, 0.08, 0.92, 0.2, 0.82], 0.045), abs(disc(x + 0.8, v - 0.38, 0.075, 0.1)) - 0.035, stroke(x, v, [0.7, -0.42, 0.56, -0.48, 0.58, -0.64], 0.05)) < 0) return 'pink';
  if (min(line(x, v, 0.64, 1.02, 0.78, 0.84, 0.065), line(x, v, -0.66, -0.36, -0.38, -0.62, 0.045), line(x, v, -0.4, -0.36, -0.64, -0.62, 0.045)) < 0) return 'orange';
  if (min(disc(x, v - 0.4, 0.055), disc(x - 0.72, v + 0.84, 0.07, 0.05)) < 0) return 'teal';
  if (min(line(x, v, 0.62, 0.46, 0.82, 0.24, 0.045), line(x, v, 0.82, 0.46, 0.62, 0.24, 0.045)) < 0) return 'violet';
  if (stroke(x, v, [-0.92, -0.2, -0.82, -0.02, -0.7, -0.18, -0.58, 0.02, -0.46, -0.14], 0.045) < 0) return 'blue';
}, -2);
const smokeyHeart = (x, v, a, b, k) => { const p = abs(x - a) / k, q = (v - b) / k; return min(hypot(p - 0.45, q - 0.3) - 0.52, max(p + (0.4 - q) * 0.8 - 1.0, q - 0.3, -q - 0.9)); };
const smokeyBone = (x, v, a, b, c, d, r) => min(line(x, v, a, b, c, d, r), disc(x - a - r, v - b - r, r * 1.2), disc(x - a + r, v - b - r * 0.4, r * 1.2), disc(x - c - r, v - d + r * 0.4, r * 1.2), disc(x - c + r, v - d + r, r * 1.2));
const smokeyskele = face({ white: '#f2f1ee', red: '#e4242c' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'nose') return;
  if (min(smokeyHeart(x, v, 0.74, 0.34, 0.12), smokeyHeart(x, v, -0.62, -0.1, 0.11), smokeyHeart(x, v, -0.06, -0.74, 0.12), disc(x, v - 0.96, 0.16, 0.05)) < 0) return 'red';
  if (min(smokeyBone(x, v, -0.86, 0.26, -0.62, 0.42, 0.035), smokeyBone(x, v, 0.52, -0.9, 0.76, -0.82, 0.035)) < 0) return 'white';
  const p = (x + 0.52) * 0.9 + (v + 0.46) * 0.42, q = (v + 0.46) * 0.9 - (x + 0.52) * 0.42;
  if (min(max(disc(p, q - 0.17, 0.09, 0.08), 0.03 - hypot(p - 0.02, q - 0.18)), line(p, q, 0, 0.1, 0, -0.2, 0.025), line(p, q, -0.1, 0.03, 0.1, 0.03, 0.022), line(p, q, -0.09, -0.06, 0.09, -0.06, 0.022), line(p, q, -0.08, -0.2, 0.08, -0.2, 0.03)) < 0) return 'white';
  const e = poly(x, v, [0.9, -0.16, 1.08, -0.16, 1.14, -0.32, 1.06, -0.56, 0.92, -0.56, 0.84, -0.32]);
  if (abs(e) < 0.028 || (e < 0 && min(line(x, v, 0.94, -0.3, 1.04, -0.42, 0.02), line(x, v, 1.04, -0.3, 0.94, -0.42, 0.02)) < 0)) return 'white';
}, -2);
const smokeyShroom = (x, v, a, b, k) => {
  const p = (x - a) / k, q = (v - b) / k;
  if (max(disc(p, q, 0.24, 0.24), -q - 0.02) < 0) return hypot(((p * 9 + 40.5) % 1) - 0.5, ((q * 9 + 40) % 1) - 0.5) < 0.3 ? 'white' : 'red';
  return max(abs(p) - 0.055, q, -q - 0.24) < 0 ? 'white' : undefined;
};
const smokeytoad = face({ white: '#f4f2ee', red: '#e4241c' }, (x, v, ax, m) => (m === 'eye' || m === 'nose' ? undefined : smokeyShroom(x, v, -0.5, -0.3, 1) ?? smokeyShroom(x, v, 0.05, 0.9, 0.9) ?? smokeyShroom(x, v, 1.06, -0.36, 0.95) ?? smokeyShroom(x, v, -1.0, -0.76, 0.8)), -2);

// What waits behind the stone doorway.
const phantomPool = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'pool' ? draw(x / 1.07, (y - 0.05) / 1.07) : undefined; } });
const phantomborealis = phantomPool({ snow: '#f0eef0', rock: '#26222c', glow: '#b454b0', haze: '#5c3ca8' }, (x, w) => {
  const top = -0.1 + 0.16 * noise(x * 6, 1, 1, 3) + 0.1 * abs(x);
  if (w < top) return noise(x * 11 + w * 6, w * 9, 1, 6) > 0.62 ? 'rock' : 'snow';
  const h = w - 0.18 - 0.12 * sin(x * 7 + 1); return abs(h) < 0.06 ? 'glow' : abs(h) < 0.13 ? 'haze' : undefined;
});
const phantomspiral = phantomPool({ white: '#f0ecf0', dark: '#4c464e' }, (x, w) => {
  const q = w - 0.03, r = hypot(x, q), a = atan2(q, x) / (2 * PI) + 0.55, k = (r * 7.4 - a + 8) % 1;
  return r > 0.36 ? undefined : k < 0.52 ? 'white' : 'dark';
});
const phantomhand = phantomPool({ skin: '#f2efee', shade: '#a8a4a6' }, (x, w) => {
  const d = min(disc(x - 0.05, w + 0.16, 0.21, 0.19), line(x, w, -0.09, -0.04, -0.2, 0.2, 0.076), line(x, w, 0.0, 0.02, -0.03, 0.3, 0.078), line(x, w, 0.11, 0.02, 0.13, 0.28, 0.076), line(x, w, 0.2, -0.06, 0.28, 0.16, 0.07), line(x, w, -0.04, -0.26, -0.27, -0.27, 0.065));
  return d < -0.022 ? 'skin' : d < 0 ? 'shade' : undefined;
});
const phantomrose = phantomPool({ red: '#d81c24', deep: '#8c0c18', bright: '#f04c44' }, (x, w) => {
  const q = w - 0.0, r = hypot(x, q), a = atan2(q, x); if (r > 0.34 + 0.03 * sin(a * 5)) return;
  const k = (r * 9 + a * 0.8 + 0.6 * sin(a * 3 + r * 9) + 9) % 1.4; return k < 0.36 ? 'deep' : k > 1.1 ? 'bright' : 'red';
});

const kapsBulbs = [[-1.1, 0.26, 'teal'], [-0.98, 0.68, 'violet'], [-0.72, 0.96, 'teal'], [-0.24, 1.1, 'red'], [0.56, 1.04, 'orange'], [0.96, 0.72, 'violet'], [1.0, -0.02, 'orange'], [0.72, -0.36, 'teal'], [0.26, -0.62, 'violet'], [-0.78, -0.34, 'teal'], [-1.02, -0.06, 'orange']];
const kapstwinkle = face({ red: '#e4242c', orange: '#f46430', violet: '#7440c0', teal: '#2098b8', snow: '#dce4e0', tan: '#c8a068', scar: '#8c5440' }, (x, v, ax, m, a, b, z) => {
  if (m === 'tip') { for (const [p, q, c] of kapsBulbs) if (hypot(x - p, v - q) < 0.14) return c; return; }
  if (m === 'cap') { const d = disc(x, v - 0.85, 0.42, 0.1); if (d < 0) return d < -0.04 ? 'scar' : 'tan'; }
  if ((m === 'cap' || m === 'splash') && noise(x * 15, v * 15, z * 8, 4) > 0.68) return 'snow';
}, -1);
const kapsspice = face({ speck: '#9c6450', edge: '#94604c' }, (x, v, ax, m, a, b, z) => {
  if (m === 'cap' && v < 0.56 + 0.1 * abs(sin(x * 9.4 + 1.57)) + 0.02 * x * x) return 'edge';
  if ((m === 'cap' || m === 'splash' || m === 'face') && noise(x * 19, v * 19, z * 9, 7) > 0.79) return 'speck';
}, -1);
const kapsmagenta = face({ hot: { c: '#ec4470', flake: '#f8c0d0', density: 0.3 } }, (x, v, ax, m) => (m === 'splash' && v > 0.7 && noise(x * 4, v * 4, 1, 3) > 0.55 ? 'hot' : undefined), -1);

const morimatcha = { paints: { cream: '#ecdcb8' }, mark(x, y, z, m) { return m === 'ball' && z > 1.4 && min(line(x, y, -0.36, 0.02, -0.26, 0.16, 0.075), line(x, y, -0.18, 0.08, -0.1, 0.26, 0.08), line(x, y, 0.02, 0.16, 0.16, 0.28, 0.1), line(x, y, -0.14, -0.2, -0.06, -0.38, 0.075), disc(x - 0.12, y + 0.06, 0.13, 0.08)) < 0 ? 'cream' : undefined; } };
const morigreen = { paints: { red: { c: '#d8342c', clear: 0.3 }, green: { c: '#28a844', clear: 0.3 }, gold: { c: '#c8b82c', clear: 0.3 } }, mark(x, y, z, m) {
  if (m !== 'rope') return; const side = abs(x) > abs(y), u = side ? (x > 0 ? y : -y) : (y > 0 ? -x : x);
  return ['red', 'gold', 'green', 'green'][((round((u + (z - 0.28) * 0.8) * 3) + (side ? 1 : 0)) % 4 + 4) % 4];
} };

const melcamgb = face({ grey: '#74747c', yellow: '#f8d468' }, (x, v, ax, m) => {
  if ((m === 'ear' || m === 'inner') && x > 0) return 'grey'; if (m === 'hand' && x < 0) return 'grey'; if (m === 'foot' && x > 0) return 'yellow';
  if (m !== 'body') return; if (disc(x - 0.62, v - 0.76, 0.42, 0.34) < 0) return 'grey';
  if (disc(x + 0.08, v - 0.92, 0.34, 0.16) < 0 || disc(x + 0.74, v - 0.4, 0.16, 0.24) < 0) return 'yellow';
}, -1);
const melcatravel = face({ pink: '#fc5478', teal: '#68ccdc' }, (x, v, ax, m, a, y) => {
  if (m === 'ear' || m === 'inner') return x > 0 ? 'teal' : 'pink'; if (m === 'hand' && x < 0) return 'teal'; if (m === 'foot' && x > 0) return 'teal';
  if (m === 'body' && (disc(x - 0.3, v - 0.8, 0.44, 0.26) < 0 || (x > 0.84 && y > 0.1))) return 'pink';
}, -1);
const melcamoon = face({ grey: '#7c7c88' }, (x, v, ax, m) => (m === 'body' && min(line(x, v, -0.16, 0.7, -0.18, 0.98, 0.055), line(x, v, 0.04, 0.66, 0.04, 0.98, 0.06), line(x, v, 0.24, 0.7, 0.26, 0.98, 0.055)) < 0 ? 'grey' : undefined), -1);

// Stain in the seams between the mummy's wrappings.
const sixfeetSeams = (paint, wide = 0.2, blot = 0.7) => face({ seam: paint }, (x, v, ax, m) => {
  if (m !== 'body') return; const t = (v + 0.06 * sin(x * 5) - 0.16 * x - 0.34 * x * x * (x > 0 ? 1.3 : 0.8) + 0.22 * noise(x * 1.9, v * 2.4, 1, 9)) / 0.27;
  return (t - floor(t) < wide && noise(x * 5, v * 5, 1, 2) > 0.4) || noise(x * 9, v * 14, 1, 5) > blot ? 'seam' : undefined;
}, -2);
const sixfeetpharaoh = sixfeetSeams('#7888a0', 0.16, 0.78), sixfeetquasi = sixfeetSeams('#5c7c1c', 0.24, 0.72), sixfeettoxic = sixfeetSeams('#1cc054', 0.24, 0.72), sixfeetvoodoo = sixfeetSeams('#6c4cac', 0.24, 0.7);

// Prints and casts for the second frowning window.
const frownyMask = (x, w) => {
  const a = abs(x), q = w - 0.3; if (disc(x, q, 0.27, 0.34) > 0) return;
  if (min(line(a, q, 0.07, 0.07, 0.16, 0.06, 0.03), line(a, q, 0.07, -0.02, 0.15, -0.01, 0.014), line(a, q, 0, -0.25, 0.06, -0.24, 0.022)) < 0) return 'ink';
  return poly(a, q, [0.09, 0.12, 0.16, 0.12, 0.1, 0.3]) < 0.005 || poly(a, q, [0.08, -0.07, 0.16, -0.06, 0.1, -0.22]) < 0.005 ? 'violet' : 'white';
};
const frownykao = { paints: { white: '#f2f1f0', ink: '#1e1d20', violet: '#6c5cac' }, mark(x, y, z, m) { return m === 'face' ? frownyMask(x, y - 0.04) : undefined; } };
const frownyKana = [[[-0.9, 0.5, 0.8, 0.5, 0.7, -0.6, 0.3, -0.9], [0, 1, -0.1, 0.2, -0.8, -0.9]], [[-0.9, 0.45, 0.9, 0.45], [0.2, 1, 0.2, -0.9], [0.2, 0.4, -0.8, -0.6]], [[-0.9, 0.3, 0.9, 0.3], [0.1, 1, 0, 0, -0.6, -0.9]], [[-0.8, 0.8, -0.4, 0.6], [-0.9, 0.2, -0.5, 0], [-0.8, -0.9, 0.2, -0.5, 0.9, 0.6]]];
const frownykaoside = { paints: frownykao.paints, mark(x, y, z, m) {
  if (m === 'face') return frownyMask(x, y - 0.04); if (m !== 'body' || x < 0.7 || abs(y) > 0.84) return;
  const i = floor((0.84 - y) / 0.42), p = (0.56 - z) / 0.27, q = (0.84 - y - i * 0.42 - 0.21) / -0.17; for (const s of frownyKana[i] ?? []) if (stroke(p, q, s, 0.2) < 0) return 'white';
} };
const frownydrip = { paints: { teal: '#58dcd0', magenta: '#d42cac', cream: '#f8ecc0', haze: { c: '#f8f6ec', clear: 0.3 }, dim: { c: '#b8b498', clear: 0.3 } }, mark(x, y, z, m) {
  if (m === 'face') { const w = y - 0.04; return poly(x, w, [-0.4, 0.34, 0.42, 0.48, 0.36, 0.2, 0.2, 0.0, -0.18, 0.0, -0.32, 0.16]) < 0 ? (disc(x - 0.04, w - 0.24, 0.07, 0.06) < 0 ? 'dim' : 'haze') : w > 0.3 && w < 0.52 + 0.16 * x ? 'dim' : undefined; }
  if (m === 'rim' && y < -0.6 && abs(abs(x) - 0.4) < 0.28 && z < 1.02) return 'magenta'; if (m !== 'body') return;
  const u = abs(x) > abs(y) ? y : x, i = floor(u * 5), h = noise(i * 7.3, x > 0 ? 1 : 4, y > 0 ? 1 : 6, 5); if (z > 0.86 - 0.62 * h * (abs(u * 5 - i - 0.5) < 0.36 ? 1 : 0.35)) return y < -0.6 && abs(abs(x) - 0.4) < 0.28 && z > 0.8 ? 'magenta' : 'teal';
  const j = floor(u * 4), k = floor(z * 4), g = noise(j * 5.1, k * 3.3, 2, 9), t = g * 9; return abs((u * 4 - j - 0.5) * cos(t) + (z * 4 - k - 0.5) * sin(t)) < 0.14 && hypot(u * 4 - j - 0.5, z * 4 - k - 0.5) < 0.4 ? (g > 0.5 ? 'magenta' : 'cream') : undefined;
} };
const frownymictlan = { paints: { bone: '#d4d4e4', white: '#ecebe8', pink: '#ec7890', teal: '#5cc0d8', gold: '#f4bc34', green: '#94b42c' }, mark(x, y, z, m) {
  const a = abs(x), w = y - 0.04;
  if (m === 'stitch') return ['pink', 'gold', 'teal', 'green'][floor((x * 1.3 + y + 4) * 6) % 4];
  if (m === 'face') return line(x, w, 0, 0.6, 0, 0.06, 0.045) < 0 || (w > 0.0 && w < 0.62 && a < 0.46 && abs(((w + 0.55 * a * a + 0.03) * 6.6) % 1 - 0.5) < 0.27 && a > 0.07) ? 'bone' : undefined;
  if (m !== 'body') return;
  if (y < -0.7 && min(rect(x, z - 0.44, 0.045, 0.22, 0.02), rect(x, z - 0.52, 0.15, 0.045, 0.02)) < 0) return 'white';
  if (y < -0.7 && abs(hypot(x, z - 0.46) - 0.32) < 0.035) return 'gold';
  const [p, q] = a > abs(y) ? [y, z] : [x, z], i = floor(p * 5), j = floor(q * 5), h = noise(i * 3.7, j * 5.1, 1, 8), u = p * 5 - i - 0.5, t = q * 5 - j - 0.5, b = h * 9;
  if (disc(u * cos(b) + t * sin(b), t * cos(b) - u * sin(b), 0.42, 0.2) < 0) return ['pink', 'teal', 'gold', 'green'][floor(h * 83) % 4];
} };
const frownysimptwo = { paints: { petal: '#c89cbc', red: '#dc4c50', blood: '#ec3824', chalk: '#f4c4d8' }, mark(x, y, z, m) {
  const w = y - 0.04, a = abs(x);
  if (m === 'face') { const q = w - 0.12, r = hypot(x, q), t = atan2(q, x); return abs(x + 0.03 * sin(w * 12)) < 0.07 && w > 0 && w < 0.5 ? 'red' : r < 0.5 && r > 0.08 && sin(t * 11) > -0.1 && noise(x * 6, w * 6, 1, 5) > 0.3 ? 'petal' : undefined; }
  if (m === 'rim') return y < -0.4 && a > 0.16 && noise(x * 9, y * 5, 1, 4) > 0.36 ? 'blood' : undefined;
  if (m !== 'body') return;
  if (y < -0.7 && a > 0.12 && a < 0.76 && z > 0.8 - 0.3 * (abs(((x + 2) * 6 + 0.4 * sin(z * 14)) % 1 - 0.5) < 0.16 ? 1 : 0)) return 'blood';
  if (a > 0.72 && a > abs(y) && z > 0.86 - 0.5 * noise(floor(y * 5) * 6.1, 1, 1, 5) * (abs(((y + 2) * 5) % 1 - 0.5) < 0.36 ? 1 : 0)) return 'chalk';
} };

// Blind Bob: soot running from under the bandage and a red smear either side of the mouth.
const blindbobace = face({ soot: '#1f1d22', red: '#a8302a' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'cheek') return;
  const w = 0.05 * noise(x * 9, v * 9, 1, 4);
  if (disc(ax - 0.42 - 0.04 * x, v - 0.0, 0.1 + w, 0.2) < 0 || disc(ax - 0.54, v + 0.18, 0.15 + w, 0.06) < 0) return 'soot';
  if (disc(ax - 0.5, v + 0.34, 0.36 + w, 0.1 + w) < 0 || (x > 0 && disc(x - 0.74, v + 0.5, 0.05, 0.22) < 0)) return 'red';
});

// Acid ‘Yote, Joy: a tan mask, a brown mouth and the tongue hanging out.
const yoteJoy = (paints) => face(paints, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (disc(x - 0.02, v + 0.56, 0.32, 0.16) < 0) return 'lip';
  if (disc(x + 0.46, v + 0.6, 0.17, 0.15) < 0) return 'tongue';
  if (disc(ax - 0.44, v - 0.34, 0.27, 0.36) < 0) return 'tan';
});
const acidyotejoy = yoteJoy({ tan: '#f4c484', lip: '#a8946c', tongue: '#f07488' });
const acidyoteflock = yoteJoy({ tan: { c: ['#f0c480', '#f8dca0'], mix: 'spots', scale: 3, matte: true }, lip: { c: ['#b8a474', '#d8cc98'], mix: 'spots', scale: 3, matte: true }, tongue: { c: '#f07488', matte: true } });

// Harder Knock Waz: two resins meeting on a slant across the face.
const slantwaz = (upper, mid, lower) => ({ paints: { upper, mid, lower }, mark(x, y, z) {
  const t = V(y, z) + 0.34 * x - 0.02 + 0.2 * (noise(x * 3, y * 3, z * 3, 5) - 0.5);
  return t > 0.12 ? 'upper' : t > -0.06 ? 'mid' : 'lower';
} });
const skeletorwaz = slantwaz('#4a86a4', '#8c5878', '#d02448');
const skeletorwaz2 = slantwaz({ c: '#4cc830', clear: 0.35 }, { c: '#98d830', clear: 0.35 }, { c: '#e6e030', clear: 0.35 });

// Rascal's faces.
const rascalunripe = face({ white: '#f6f8f6', iris: '#8aa4ac', ink: '#39434c', lip: '#dc6c58', cross: '#4c8c96' }, (x, v, ax, m) => {
  if (m === 'badge') return min(line(x, v, 0.38, 0.71, 0.54, 0.71, 0.03), line(x, v, 0.46, 0.63, 0.46, 0.79, 0.03)) < 0 ? 'cross' : undefined;
  if (m !== 'face') return;
  const e = disc(ax - 0.46, v + 0.27, 0.2, 0.15), r = hypot(ax - 0.44, v + 0.27);
  if (e < 0) return r < 0.055 || (r > 0.115 && r < 0.15) ? 'ink' : r < 0.12 ? 'iris' : 'white';
  if (disc(ax - 0.46, v + 0.25, 0.23, 0.17) < 0 && v > -0.27) return 'ink';
  if (disc(x, v + 0.53, 0.1, 0.045) < 0) return 'lip';
});
const rascalnoface = face({ ink: '#1a1712', violet: '#9430a4', red: '#c42030', tooth: '#f4e8d0' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (max(disc(ax - 0.44, v + 0.32, 0.25, 0.17), -0.33 - v) < 0) return 'ink';
  if (max(poly(ax, v, [0.32, -0.42, 0.66, -0.34, 0.6, -0.68, 0.5, -0.56]), -1) < 0) return 'violet';
  if (disc(x, v + 0.4, 0.05, 0.03) < 0) return 'ink';
  const g = disc(x, v + 0.68, 0.4, 0.17);
  if (g < 0) return g < -0.045 && abs(((x / 0.13) % 1 + 1) % 1 - 0.5) < 0.36 && abs(v + 0.68) > 0.02 ? 'tooth' : 'red';
});
const rascalgoat = face({ ink: '#17141a', red: '#c02430', white: '#f8f4f2', pale: '#f4ece8' }, (x, v, ax, m) => {
  if (m === 'brim') return poly(((ax / 0.5) % 1) - 0.5, v - 0.27 + 0.1 * x * x, [-0.3, 0.11, 0.3, 0.11, 0, -0.12]) < 0 ? 'red' : undefined;
  if (m === 'badge') return min(line(x, v, 0.36, 0.66, 0.56, 0.76, 0.025), line(x, v, 0.42, 0.8, 0.5, 0.62, 0.025)) < 0 ? 'ink' : undefined;
  if (m !== 'face') return;
  const r = hypot(ax - 0.44, v + 0.27);
  if (disc(ax - 0.46, v + 0.27, 0.22, 0.16) < 0) return abs(ax - 0.44) < 0.028 && abs(v + 0.26) < 0.06 ? 'white' : r < 0.115 ? 'ink' : 'red';
  if (poly(ax, v, [0.36, -0.5, 0.7, -0.44, 0.7, -0.54]) < 0 || poly(ax, v, [0.44, -0.64, 0.7, -0.58, 0.66, -0.7]) < 0) return 'red';
  if (disc(x, v + 0.52, 0.13, 0.05) < 0 || disc(x + 0.22, v + 0.6, 0.04, 0.05) < 0) return 'red';
});
const rascalcoco = face({ ink: '#2a2220', green: '#98bc34', dark: '#46641c', lip: '#e08468', tan: '#d8b078', star: '#e8c028' }, (x, v, ax, m) => {
  if (m === 'badge') return disc(abs(x - 0.46) - 0.08, v - 0.73, 0.03) < 0 || disc(x - 0.46, v - 0.65, 0.05, 0.025) < 0 ? 'ink' : undefined;
  if (m !== 'face') return;
  const e = disc(ax - 0.46, v + 0.27, 0.2, 0.15), r = hypot(ax - 0.44, v + 0.27);
  if (e < 0) return r < 0.05 ? 'ink' : r < 0.09 ? 'dark' : r < 0.14 ? 'green' : undefined;
  if (disc(ax - 0.46, v + 0.24, 0.24, 0.18) < 0 && v > -0.27) return 'ink';
  if (disc(x, v + 0.52, 0.09, 0.05) < 0) return 'lip';
});

// Wicked Wanda: hair and eyebrows dyed in streaks, and a scarf in two halves.
const wandaace = { paints: { black: '#1f1d22', yellow: '#f4cc20', red: '#c02c24', blue: '#3c98d8', pink: '#f04880', teal: '#40c0b0' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'body' || m === 'rim') return x + 0.1 * (noise(y * 3, z * 3, 1, 3) - 0.5) < 0 ? 'red' : 'black';
  if (m === 'hair') return x + 0.3 * v < -0.18 ? 'black' : x < 0.14 + 0.16 * noise(x * 6, v * 6, 1, 2) ? 'yellow' : 'red';
  if (m === 'brow') return x < -0.34 || x > 0.44 ? 'black' : x < 0.14 ? 'yellow' : 'red';
  if (m === 'ball') { const h = noise(x * 9, v * 9, 1, 7); return v < -0.22 && h > 0.6 ? (x < 0.66 ? 'pink' : 'teal') : undefined; }
} };

// Kabi: vents in a flying helmet, a smile through the smoke, violet runes over one side of the head.
const kabivents = face({ dark: '#38302e', glint: '#d4f8c4' }, (x, v, ax, m) => {
  if (m === 'helm' && v > 0.78 && abs(((ax * 9) % 1) - 0.5) < 0.2 && ax < 0.24) return 'dark';
  if (m === 'gem') return line(x, v, -0.5, 0.42, -0.34, 0.52, 0.03) < 0 || line(x, v, 0.34, 0.24, 0.44, 0.3, 0.022) < 0 ? 'glint' : undefined;
});
const kabismoke = face({ ink: '#2c2030', gold: '#f8c84c', blue: '#4cb4e4' }, (x, v, ax, m) => {
  if (m === 'face') return min(line(ax, v, 0.46, 0.34, 0.66, 0.1, 0.03), line(ax, v, 0.66, 0.34, 0.46, 0.1, 0.03)) < 0 ? 'ink' : noise(x * 4 + 3, v * 4, 1, 9) > 0.7 ? 'blue' : undefined;
  if (m === 'helm') return noise(x * 3 + 3, v * 3, 2, 5) > 0.7 ? 'gold' : undefined;
});
const kabirunes = face({ violet: '#7c5cd0', pale: '#c4b0f4', red: '#ec4c6c', deep: '#2c1c4c' }, (x, v, ax, m) => {
  if (m !== 'helm' && !(m === 'face' && (x > 0.24 || v > 0.2))) return;
  const r = hypot(x - 0.56, v - 0.26); if (r < 0.34 && r > 0.2) return abs(r - 0.27) < 0.03 ? 'pale' : 'deep';
  if (r < 0.2 && r > 0.15) return 'red';
  const k = abs(sin(8 * hypot(x + 0.3, v - 0.9) + 3 * sin(x * 4 + v * 5)));
  return k > 0.93 ? 'pale' : k > 0.7 ? 'violet' : m === 'face' && k < 0.35 ? undefined : 'deep';
});

const pikamamictlanwhite = { paints: { ink: '#f0ead8', orange: '#f49c2c', pink: '#e04c94', teal: '#48b8c4', violet: '#8c5cc0' }, mark: pikamamictlan.mark };
// Pikama Wizard: round glasses under dark hair, a mark on the forehead, a striped tie.
const pikamawizard = face({ hair: '#2c1f1e', ink: '#1f1b20', glass: '#fbf2e4', gold: '#f0c034', green: '#3c6c3c', blush: '#f0a890' }, (x, v, ax, m) => {
  if (m === 'charm') return abs((((x + v) * 9) % 1 + 1) % 1 - 0.5) < 0.2 ? 'gold' : undefined;
  if (m === 'cape') return ax < 0.4 && abs(v + 0.42 - 0.5 * ax) < 0.03 ? 'gold' : undefined;
  if (m !== 'face') return;
  if (v > 0.5 + 0.1 * abs((((x * 4) % 1) + 1) % 1 - 0.5) - 0.2 * ax * ax && abs(x - 0.06) > 0.05) return 'hair';
  const r = hypot(ax - 0.27, v - 0.22); if (abs(r - 0.18) < 0.03 || (ax < 0.1 && abs(v - 0.24) < 0.022)) return 'ink';
  if (r < 0.15) return hypot(ax - 0.27, v - 0.2) < 0.08 ? (hypot(ax - 0.24, v - 0.24) < 0.03 ? 'glass' : 'ink') : 'glass';
  if (abs(v + 0.02 - 1.2 * x * x) < 0.02 && ax < 0.12) return 'ink';
  return disc(ax - 0.5, v - 0.04, 0.08, 0.05) < 0 ? 'blush' : undefined;
});

// Tokkibeehole: three flavors round the middle.
const beeholewonder = { paints: { green: '#c4ec94', yellow: '#fcec84' }, mark(x, y, z, m) { return m === 'dab' ? (x < 0 && y < 0 ? 'yellow' : x < 0.2 && y > 0 ? 'green' : undefined) : undefined; } };
const gudeswob = gudesFace({ white: '#f2f0ee' }, (x, v) => (gudesCross(x, v, 0.05) ? 'white' : undefined));

// EzBee: a bird between pipes, and a chase through a maze.
const ezbeebird = face({ green: '#a4d86c', sky: '#a8e4f0', yellow: '#f8d428', ink: '#24303c', red: '#e03828', white: '#fbf8f0', leaf: '#f06c44' }, (x, v, ax, m, X, y, z) => {
  if (m === 'beard') return noise(x * 4, v * 4, z * 3, 7) > 0.68 ? 'leaf' : undefined;
  if (m !== 'glass') return;
  const w = v - 0.45;
  if (disc(x - 0.02, w, 0.15, 0.12) < 0) return hypot(x - 0.08, w - 0.05) < 0.025 ? 'ink' : hypot(x - 0.07, w - 0.05) < 0.055 ? 'white' : x > 0.06 && w < -0.01 ? 'red' : x < -0.06 && w > 0 ? 'white' : 'yellow';
  const p = abs((((x + 0.02) / 0.32) % 1 + 1) % 1 - 0.5); return p > 0.24 && abs(w) > 0.13 ? 'green' : p > 0.2 && abs(w) > 0.1 && abs(w) < 0.17 ? 'green' : noise(x * 5, v * 6, 2, 4) > 0.6 ? 'sky' : undefined;
});
const ezbeemaze = face({ blue: '#4c94b0', yellow: '#dcc83c', green: '#6cb84c', dot: '#eceae4', leaf: '#b03440', ink: '#1c1c22' }, (x, v, ax, m, X, y, z) => {
  if (m === 'beard') return noise(x * 4, v * 4, z * 3, 7) > 0.7 ? 'leaf' : undefined;
  if (m !== 'glass') return;
  const w = v - 0.44;
  if (hypot(x + 0.42, w) < 0.12) return x > -0.44 && abs(w) < (x + 0.44) * 0.7 ? undefined : 'yellow';
  if (min(max(hypot(x - 0.42, w - 0.01) - 0.115, -w), rect(x - 0.42, w + 0.05, 0.115, 0.07, 0.02)) < 0) return hypot(abs(x - 0.42) - 0.045, w - 0.03) < 0.024 ? 'ink' : 'green';
  if (min(hypot(x + 0.14, w), hypot(x - 0.12, w)) < 0.04) return 'dot';
  return min(stroke(x, w, [-0.6, 0.18, 0.1, 0.18, 0.1, 0.28], 0.026), stroke(x, w, [0.6, -0.2, -0.06, -0.2, -0.06, -0.3], 0.026)) < 0 ? 'blue' : undefined;
});

export const ART24 = {
  kabivents, kabismoke, kabirunes, pikamamictlanwhite, pikamawizard, beeholewonder, gudeswob, ezbeebird, ezbeemaze,
  tlingretro, cocoflores, silencepool, silencesplat, silencewar, hobbitcandy, aciddreams, acidnoscope, acidsea, aciduniverse,
  acidsolar, blebludriiip, bleblugold, slankdancer, slanktongue, grimacestache, pikamaog, pikamanoface, pikamamictlan, pikamabanana,
  pikamastrawberry, skeleink, skelespecks, skelemictlan, skelejunkie, trappedmictlan, trappeddualshock, trappedgoddes, trappednerve,
  trappedparasite, pepperpatch, scarabjack, yetiowlblood, slumberblood, iscreamrubble, iscreambitter, iscreamclown, iscreamahh,
  splatsblood, splatsrwb, splatscamo, splatspaintball, splatswhite, godricvsmile, godricvstitch, godricvace, apestervil,
  apesterjason, kinsmantriangle, kinsmanjester, kinsmansimp, kinsmanpatina, kiddoog, kiddopika, kiddocub, kiddomatcha, kiddocane,
  pocongiris, pocongboo, pocongstars, catlhutips, bunnylove, chatdots, skandalgold, ttwhiskers, ttdrops, bongoreaper, bongohallow,
  bongothreed, chathearts, hannabiepurple, hannabiepink, hannabieband, hannabiebow, escgeneva, croakeyspots, croakeyarcade,
  mooecarbonie, mooebeamer, mooewiz, mooemarley, mooebow, boggoplasmo, boggoblood, boggoshock, sachidots, sachigrin, sachimark,
  bunnysushi, bunnycalcifer, phagebloodwashed, beeholelucky, gordalgloss, gordalchicago, gordalearth, gordalcopper, ruenoface,
  kabicandle, jethromoss, jethrotar, jethrocoat, jethrostone, jethroflu, ezbeecamo, bearcheeks, bearalert, bearnought, nekomataswirl,
  nekomatabone, nekomatagrape, nekomataberry, nekomataleaf, xpwound, xpsoot, xpclouds, xpskies, puppetpatch, puppetrash, pintutmask,
  pintutbar, pintutdrool, pintutgoo, pintutscarf, huntercamo, hunterluigi, huntermario, eggtartberry, eggtartpretzel, eggtartholly,
  eggtartheart, eggtartleaf, gudessmile, gudesgum, gudesgrillz, gudeschristmas, gudessand, sugercubecoco, sugercubemc, goobspots,
  goobyellow, gooblazuli, gooborion, gooblady, bokcheese, bokfreg, bokbaer, bokpotion, sablankcapped, sablankorange, sablanktwisted,
  sablankspring, sablankmiami, catbuttkirby, catbuttbongo, catbuttbeige, smokeyencore, smokeyshamrock, smokeyretro, smokeyskele,
  smokeytoad, phantomborealis, phantomspiral, phantomhand, phantomrose, kapstwinkle, kapsspice, kapsmagenta, morimatcha, morigreen,
  melcamgb, melcatravel, melcamoon, sixfeetpharaoh, sixfeetquasi, sixfeettoxic, sixfeetvoodoo, frownykao, frownykaoside, frownydrip,
  frownymictlan, frownysimptwo, blindbobace, acidyotejoy, acidyoteflock, skeletorwaz, skeletorwaz2, rascalunripe, rascalnoface,
  rascalgoat, rascalcoco, wandaace,
};
