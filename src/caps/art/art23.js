// Painted artwork for the sculpts in models44.js and models45.js. Same format as art.js,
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

// Amano Studio Glitch: digits and katakana as strokes on a grid from -1 to 1; a gap in the list starts a new stroke.
const glitchGlyph = {
  0: [[-0.7, 0.9, 0.7, 0.9, 0.7, -0.9, -0.7, -0.9, -0.7, 0.9]], 1: [[0, 1, 0, -1]], 2: [[-0.7, 0.9, 0.7, 0.9, 0.7, 0.1, -0.7, -0.9, 0.8, -0.9]], 3: [[-0.7, 0.9, 0.7, 0.9, 0.7, -0.9, -0.7, -0.9], [-0.2, 0, 0.7, 0]],
  4: [[0.5, -1, 0.5, 1, -0.8, -0.3, 0.9, -0.3]], 5: [[0.8, 0.9, -0.6, 0.9, -0.7, 0.1, 0.7, 0, 0.6, -0.9, -0.7, -0.9]], 6: [[0.6, 0.9, -0.6, 0.3, -0.7, -0.9, 0.7, -0.9, 0.7, 0, -0.6, 0]], 7: [[-0.8, 0.9, 0.8, 0.9, -0.1, -1]],
  9: [[0.7, 0, -0.7, 0, -0.7, 0.9, 0.7, 0.9, 0.7, -0.4, -0.3, -1]], N: [[-0.7, -1, -0.7, 1, 0.7, -1, 0.7, 1]], a: [[-0.9, 0.9, 0.9, 0.9, 0.2, 0.1], [0, 0.4, -0.1, -0.4, -0.7, -1]], n: [[-0.8, 0.9, 0.8, 0.9, 0.2, -0.3, -0.8, -1], [-0.5, 0.2, 0.8, -0.9]],
  e: [[0, 1, 0, 0.6], [-0.8, 0.5, 0.7, 0.5, -0.8, -0.4], [0, 0, 0, -1], [0.3, -0.1, 0.8, -0.5]], k: [[-0.4, 1, -0.9, 0], [-0.6, 0.5, 0.9, 0.5], [0.3, 0.5, 0.1, -0.4, -0.5, -1]], s: [[-0.8, 0.9, -0.4, 0.6], [-0.9, 0.3, -0.5, 0], [-0.8, -0.9, 0.2, -0.6, 0.9, 0.6]],
  S: [[-0.9, 0.4, 0.9, 0.4], [-0.4, 0.9, -0.4, -0.2], [0.4, 0.9, 0.4, -0.3, -0.3, -1]], c: [[-0.9, 0.1, 0.8, 0.5, 0.4, -0.1], [-0.3, 0.9, -0.3, -0.8, 0.8, -0.8]], r: [[-0.8, 0.8, 0.8, 0.8, 0.8, -0.8, -0.8, -0.8, -0.8, 0.8]],
};
// Each wall: glyph, across, up, half its width, half its height. Dots stand for the crowds of tiny ones between.
const glitchTop = [['N', 0.05, 0.5, 0.085, 0.1], ['a', 0.31, 0.5, 0.1, 0.1], ['n', 0.07, 0.24, 0.1, 0.1], ['4', 0.33, 0.24, 0.09, 0.1], ['3', 0.06, -0.02, 0.08, 0.1], ['a', 0.31, -0.02, 0.1, 0.1], ['n', 0.07, -0.28, 0.1, 0.1], ['0', 0.33, -0.28, 0.08, 0.1], ['a', 0.07, -0.53, 0.1, 0.085], ['0', 0.33, -0.53, 0.08, 0.085],
  ['n', -0.48, 0.5, 0.07, 0.08], ['0', -0.28, 0.5, 0.055, 0.08], ['2', -0.48, 0.24, 0.06, 0.08], ['7', -0.29, 0.24, 0.06, 0.08], ['7', -0.48, -0.02, 0.06, 0.08], ['5', -0.29, -0.02, 0.06, 0.08], ['a', -0.48, -0.28, 0.07, 0.08], ['9', -0.28, -0.28, 0.055, 0.08], ['2', -0.44, -0.53, 0.06, 0.075], ['0', -0.24, -0.53, 0.055, 0.075],
  ['.', -0.13, 0.1, 0.04, 0.46], ['.', 0.53, 0.26, 0.05, 0.3], ['.', 0.53, -0.3, 0.05, 0.22]];
const glitchFront = [['0', -0.54, 0.4, 0.075, 0.13], ['6', -0.12, 0.41, 0.06, 0.11], ['3', 0.06, 0.41, 0.06, 0.11], ['S', 0.46, 0.4, 0.09, 0.12], ['e', -0.52, 0.03, 0.12, 0.16], ['7', -0.06, 0.03, 0.065, 0.12], ['7', 0.13, 0.03, 0.065, 0.12], ['6', 0.6, 0.0, 0.07, 0.13], ['6', -0.7, -0.37, 0.075, 0.13], ['9', -0.48, -0.37, 0.075, 0.13], ['k', -0.12, -0.38, 0.11, 0.13], ['7', 0.15, -0.38, 0.065, 0.12], ['s', 0.7, -0.38, 0.11, 0.14],
  ['.', -0.33, 0.4, 0.07, 0.11], ['.', 0.25, 0.4, 0.06, 0.12], ['.', -0.26, 0.03, 0.07, 0.11], ['.', 0.36, 0.0, 0.1, 0.14], ['.', 0.4, -0.38, 0.12, 0.12]];
const glitchSide = [['r', -0.14, 0.4, 0.09, 0.11], ['9', 0.1, 0.4, 0.07, 0.12], ['9', -0.16, 0.12, 0.07, 0.12], ['c', 0.1, 0.12, 0.11, 0.12], ['9', -0.12, -0.16, 0.07, 0.12], ['9', 0.1, -0.16, 0.07, 0.12], ['c', -0.08, -0.44, 0.11, 0.11], ['2', 0.18, -0.44, 0.07, 0.11],
  ['.', -0.44, 0.38, 0.1, 0.11], ['.', -0.5, 0.0, 0.12, 0.11], ['.', -0.56, -0.38, 0.14, 0.12], ['.', 0.4, 0.38, 0.1, 0.11], ['.', 0.46, 0.0, 0.12, 0.12], ['.', 0.55, -0.4, 0.14, 0.12]];
const glitchHit = (list, u, w) => {
  for (let i = 0; i < list.length; i++) {
    const [g, a, b, k, h] = list[i], p = u - a, q = w - b;
    if (abs(p) > k + 0.03 || abs(q) > h + 0.03) continue;
    if (g === '.') { if (noise(u * 24 + 5, w * 21 + 5, i, 7) > 0.55) return -1; continue; }
    for (const t of glitchGlyph[g]) if (stroke(p, q, t.map((c, j) => c * (j & 1 ? h : k)), 0.021) < 0) return i + 1;
  }
  return 0;
};
/** One paint, or several shared out among the glyphs; the last one is for the tiny ones. */
const glitchArt = (paints) => {
  const names = Object.keys(paints), few = names.length - 1;
  return { paints, mark(x, y, z) {
    const i = z > 1.08 ? glitchHit(glitchTop, x, y - 0.03) : abs(x) > abs(y - 0.02) ? glitchHit(glitchSide, x > 0 ? y : -y, (z - 0.56) * 1.06) : glitchHit(glitchFront, y < 0 ? x : -x, (z - 0.56) * 1.06);
    return i < 0 ? names[few] : i ? names[i % few] : undefined;
  } };
};
const glitchmatrix = glitchArt({ a: { c: '#4cf8d0', matte: true, glow: '#3cf8cc' }, tiny: { c: '#2c94b8', matte: true, glow: '#1c9c94' } });
const glitchmint = glitchArt({ a: { c: '#7cecb8', matte: true, glow: '#3cf8b4' }, tiny: { c: '#5c8c70', matte: true, glow: '#1c9c74' } });
const glitchhacked = glitchArt({ a: { c: '#f89840', matte: true }, tiny: { c: '#8c5830', matte: true } });
const glitchwind = glitchArt({ a: '#f8dc50', b: '#3c74b4', c: '#8cd464', d: '#2c4c94', e: '#f4ac40', tiny: '#9c4c9c' });

// KB Keycraft Shmootie: every face is painted over the same smooth front.
const shmootieBody = (m) => m === 'body';
const shmootiejason = face({ red: '#a42c34', ink: '#242024' }, (x, v, ax, m) => {
  if (!shmootieBody(m)) return;
  if (poly(x, v, [-0.26, 0.9, 0, 0.83, 0.26, 0.9, 0.02, 0.74]) < 0 || poly(ax, v, [0.36, -0.3, 0.68, -0.62, 0.36, -0.68]) < 0) return 'red';
  if (min(disc(ax - 0.4, v - 0.93, 0.055), disc(ax - 0.1, v + 0.36, 0.05), disc(ax - 0.1, v + 0.54, 0.05), disc(ax - 0.1, v + 0.72, 0.05), disc(ax - 0.62, v + 0.24, 0.05), disc(ax - 0.76, v + 0.34, 0.05)) < 0) return 'ink';
}, -0.4);
const shmootiejack = face({ ink: '#1f1c20' }, (x, v, ax, m) => {
  if (m === 'beak') return disc(ax - 0.045, v - 0.06, 0.028, 0.045) < 0 ? 'ink' : undefined;
  if (!shmootieBody(m)) return;
  const w = v + 0.55 - 0.42 * x * x;
  if (max(abs(w) - 0.042, ax - 0.82) < 0) return 'ink';
  const i = min(4, floor(ax / 0.19 + 0.5)); if (max(abs(ax - i * 0.19 - 0.15 * w) - 0.027, abs(w - 0.02) - 0.16) < 0) return 'ink';
}, -0.4);
const shmootiemictlan = face({ pink: '#e08cc4', teal: '#34b0b4', yellow: '#f4c83c', rose: '#f06c7c', blue: '#3c64c4' }, (x, v, ax, m) => {
  const p = ax - 0.47, q = v - 0.35;
  if (m === 'eye') return min(disc(abs(p) - 0.2, q + 0.06, 0.055), disc(p, q + 0.22, 0.055)) < 0 ? 'teal' : undefined;
  if (m === 'lid') return hypot(p, q) > 0.25 ? 'rose' : hypot(p, q) > 0.19 ? 'yellow' : undefined;
  if (!shmootieBody(m)) return;
  if (min(disc(x, v - 0.8, 0.09), disc(ax - 0.27, v - 0.92, 0.1)) < 0) return 'pink';
  const d = hypot(ax - 0.78, v + 0.32);
  if (max(abs(ax - 0.78) - 0.1 - 0.5 * min(0, -v - 0.32), abs(v + 0.26) - 0.18) < 0) return d < 0.07 ? 'blue' : d < 0.12 ? 'teal' : 'yellow';
}, -0.4);
const shmootieheart = face({ plum: '#5c3488' }, (x, v, ax, m) => {
  if (!shmootieBody(m)) return;
  const p = x - 0.14, q = v + 0.42;
  if (max(abs(p) * 0.8 - q * 0.62 - 0.3, hypot(abs(p) - 0.15, q) - 0.2) < 0 || poly(p, q, [-0.33, -0.05, 0.33, -0.05, 0.05, -0.42, 0.02, -0.7, -0.1, -0.7, -0.08, -0.4]) < 0) return 'plum';
});
const shmootiegrimace = face({ ink: '#1f1c22', red: '#d8482c' }, (x, v, ax, m) => {
  if (!shmootieBody(m)) return;
  if (disc(ax - 0.46, v - 0.9, 0.26, 0.09) < 0) return 'ink';
  const w = v + 0.5 - 0.06 * sin(x * 6);
  if (disc(x - 0.08, w, 0.28, 0.085) < 0) return 'red';
  if (min(disc(x, w, 0.56, 0.16), disc(ax - 0.56, w - 0.03, 0.07)) < 0) return 'ink';
});

// KB Keycraft Unseen: a pour of teal over the green one, and splashes over the purple one.
const unseenbayou = face({ teal: { c: '#147c84', flake: '#2ca0a4', density: 0.06 } }, (x, v, ax, m) => (m === 'body' && 0.25 + 0.75 * x - 0.5 * v + 0.5 * (noise(x * 3 + 5, v * 3 + 5, 1, 3) - 0.5) > 0 ? 'teal' : undefined), -2);
const unseentaro = { paints: { wine: '#7c2c4c', gold: '#d4a838' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), n = noise((x + 0.5 * v) * 4.4 + 9, (v - 0.5 * x) * 6 + 9, N(y, z) * 2 + 9, 5);
  return n > 0.74 ? 'wine' : n < 0.24 ? 'gold' : undefined;
} };

// BKM Slice of Life: ink flicked across the clay.
const slicespecks = face({ ink: '#28262a' }, (x, v, ax, m) => (m === 'body' && min(disc(x + 0.02, v - 0.9, 0.055), disc(x + 0.16, v - 0.45, 0.045), disc(x + 0.45, v - 0.94, 0.035), disc(x + 0.3, v + 0.62, 0.035), disc(x - 0.8, v - 0.36, 0.045), disc(x - 0.86, v + 0.1, 0.03), abs(line(x, v, -0.7, 0.68, 0, 0.98, 0)) - 0.012 + 0.03 * abs(sin(x * 24))) < 0 ? 'ink' : undefined), -2);

// Black Mage Mana Toad V1: a cog let into the belly.
const toadgear = { paints: { steel: { c: '#d8d0cc', metal: true } }, mark(x, y, z, m) {
  if ((m !== 'belly' && m !== 'body') || y > -0.5) return;
  const p = x, q = (z - 0.38) * 1.06, r = hypot(p, q), a = atan2(q, p);
  return abs(r - 0.18) < 0.03 || (r > 0.18 && r < 0.26 && cos(a * 10) > 0.35) || abs(r - 0.06) < 0.025 || (r > 0.06 && r < 0.18 && abs(sin(a * 1.5 + 0.8)) < 0.2) ? 'steel' : undefined;
} };

// Black Mage Ahriman: a peppermint for an eye.
const ahrimanmint = face({ red: '#e0344c' }, (x, v, ax, m) => (['eye', 'iris', 'pupil'].includes(m) && cos(atan2(v - 0.3, x) * 8 + 5 * hypot(x, v - 0.3)) > 0 && hypot(x, v - 0.3) > 0.03 ? 'red' : undefined));

// KB Keycraft Xelena: light in the eyes, a cat's face, and a girl with a length of bamboo between her teeth.
const xelenaEye = (m) => m === 'eye' || m === 'iris' || m === 'pupil';
const xelenaglint = face({ light: '#ffffff' }, (x, v, ax, m) => (xelenaEye(m) && min(disc(ax - 0.36 - 0.09 * (x > 0 ? 1 : -1), v - 0.09, 0.055), disc(ax - 0.36 + 0.09 * (x > 0 ? 1 : -1), v - 0.3, 0.04)) < 0 ? 'light' : undefined));
const xelenacat = face({ ink: '#2a201c', brown: '#a04c20', red: '#c8302c' }, (x, v, ax, m, _x, y, z) => {
  if (xelenaEye(m)) return disc(ax - 0.35, v - 0.2, 0.04, 0.16) < 0 ? 'ink' : undefined;
  if (m === 'skin') {
    if (disc(x, v - 0.02, 0.05) < 0) return 'red';
    if (min(line(ax, v, 0.3, -0.12, 0.48, -0.07, 0.03), line(ax, v, 0.28, -0.24, 0.42, -0.21, 0.03)) < 0) return 'ink';
  }
  if (m === 'hair' && (abs(v - 0.08 - 0.2 * (ax - 0.7)) < 0.09 || noise(x * 4 + 5, y * 4 + 5, z * 4, 4) > 0.74)) return 'brown';
}, -2);
const xelenabamboo = face({ green: '#5cb048', node: '#2c6c28', orange: '#e0541c' }, (x, v, ax, m) => {
  const w = v + 0.24 + 0.05 * x;
  if (m !== 'eye' && ax < 0.7 && abs(w) < 0.15 - (ax > 0.6 ? 0.05 : 0)) return abs(ax - 0.5) < 0.035 || w < -0.1 ? 'node' : 'green';
  if (m === 'hair') return v < -0.12 ? 'orange' : undefined;
});

// KB Keycraft Mutato. The face is tilted: P runs across it and Q up it.
const mutatoPaint = (paints, draw) => face(paints, (x, v, ax, m, _x, y, z) => draw(x * 0.921 + v * 0.389, v * 0.921 - x * 0.389, m, x, y, z), -2);
const mutatonoface = mutatoPaint({ mauve: '#a45cc4' }, (p, q, m) => {
  if (m !== 'face') return;
  if (min(line(p, q, -0.33, 0.66, -0.3, 0.38, 0.045), disc(p + 0.3, q - 0.36, 0.1, 0.065), line(p, q, 0.26, 0.78, 0.34, 0.54, 0.045), disc(p - 0.35, q - 0.52, 0.11, 0.075)) < 0) return 'mauve';
  if (min(disc(p + 0.31, q + 0.17, 0.09, 0.06), disc(p - 0.44, q + 0.17, 0.11, 0.06)) < 0) return 'mauve';
});
const mutatodots = { paints: { white: '#faf6ee' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'hand') return;
  const [u, w] = flat(x, y, z), i = floor(u * 3.4), j = floor(w * 3.4), h = noise(i * 5.3, j * 4.1, 1, 6);
  return hypot(u * 3.4 - i - 0.25 - 0.5 * h, w * 3.4 - j - 0.5) < 0.2 ? 'white' : undefined;
} };
const mutatomictlan = mutatoPaint({ ink: '#28242a', pink: '#ec5c9c', teal: '#38b4c4', yellow: '#f0c42c', orange: '#f0843c', plum: '#7c50a4' }, (p, q, m, x, y, z) => {
  if (m === 'face') {
    if (min(line(p, q, -0.5, 0.28, -0.32, 0.4, 0.06), line(p, q, -0.32, 0.4, -0.12, 0.34, 0.06)) < 0) return p < -0.3 ? 'pink' : 'plum';
    if (min(line(p, q, 0.16, 0.48, 0.36, 0.56, 0.06), line(p, q, 0.36, 0.56, 0.56, 0.46, 0.06)) < 0) return p < 0.3 ? 'teal' : 'pink';
    for (let i = 0; i < 5; i++) if (disc(p + 0.4 - 0.12 * i, q - 0.5 - 0.05 * i, 0.03) < 0) return 'orange';
    if (min(disc(p - 0.04, q - 0.42, 0.05), disc(p - 0.02, q - 0.58, 0.04)) < 0) return 'yellow';
  }
  if (m === 'nose') return 'ink';
  if (m === 'eye') return p > 0 ? ['teal', 'yellow'][(floor((atan2(q - 0.14, p - 0.38) / PI) * 3 + 6)) & 1] : 'plum';
  if (m === 'tooth') return p < -0.13 ? 'teal' : p < 0.09 ? 'pink' : p < 0.3 ? 'yellow' : 'plum';
  if (m === 'body') { const n = noise(x * 3.4 + 5, y * 2.2 + 5, z * 3.4, 8); return n > 0.74 ? 'orange' : n < 0.24 ? 'teal' : undefined; }
});

/** Kevin's eyes: coordinates run from the middle of whichever eye the point is on. */
const kevinEyes = (paints, draw, rest) => ({ paints, mark(x, y, z, m) { const v = V(y, z); return m === 'eye' ? draw(x - (x > 0 ? 0.45 : -0.45), v + 0.1, x) : rest?.(x, v, m, y, z); } });

const kevindots = (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * 2.3), j = floor(w * 2.3), h = noise(i * 5.7, j * 3.9, 1, 5), g = noise(i * 3.1, j * 7.3, 2, 5); return h > 0.3 && hypot(u * 2.3 - i - 0.3 - 0.4 * h, w * 2.3 - j - 0.3 - 0.4 * g) < 0.2 ? 'dot' : undefined; };
const kevindoomed = kevinEyes({ dot: '#f088c8', glint: '#c8e020', red: '#e02828' }, (p, q) => (hypot(p + 0.07, q - 0.1) < 0.075 ? 'glint' : undefined), (x, v, m, y, z) => (m === 'body' || m === 'rim' || m === 'crown' ? kevindots(x, y, z) : m === 'nose' && x < -0.02 ? 'red' : undefined));
const kevinsnipe = kevinEyes({ white: '#f2f1ee', shine: '#ffffff' }, (p, q) => (q < -0.08 ? 'white' : hypot(p + 0.04, q - 0.1) < 0.05 ? 'shine' : undefined));
const kevincreeper = kevinEyes({ white: '#f4f0ec' }, (p, q) => (hypot(p + 0.11, q - 0.09) < 0.085 || hypot(p - 0.1, q - 0.06) < 0.105 || hypot(p + 0.03, q + 0.14) < 0.07 ? 'white' : undefined));
const kevinmelon = kevinEyes({ ink: '#1d1b20', shine: '#ffffff', red: '#e03040' }, (p, q) => (hypot(p + 0.05, q - 0.1) < 0.05 ? 'shine' : disc(p + 0.01, q - 0.02, 0.19, 0.225) < 0 ? 'ink' : undefined));

const blanksshatter = { paints: { grey: '#7c94b0', deep: '#1868a4' }, mark(x, y, z) {
  if (z > 0.9) { const d = hypot(x - 0.02, y - 0.08) + 0.14 * (noise(x * 5, y * 5, 1, 3) - 0.5); return d < 0.32 && noise(x * 4, y * 4, 2, 6) > 0.42 ? 'grey' : undefined; }
  const s = abs(x) > abs(y) ? y : x; return z < 0.42 + 0.16 * sin(s * 11) && z > 0.34 + 0.16 * sin(s * 11) ? 'deep' : undefined;
} };
const blankswind = { paints: { blue: '#5470b0' }, mark(x, y, z) { return z > 0.8 && disc(x, y - 0.02, 0.37, 0.4) < 0 ? 'blue' : undefined; } };
const blanksmilk = { paints: { red: '#b01420', pink: '#e87c84' }, mark(x, y, z) {
  const w = x - 0.62 + 0.05 * sin(y * 9);
  if (w > 0 || line(x, y, 0.3, 0.7, 0.24, 0.3, 0.05) < 0) return 'red';
  return z > 0.8 && noise(x * 3, y * 3, 1, 8) + 0.3 * (0.2 - y) > 0.5 ? 'pink' : undefined;
} };

// The Skeletal Dreaming Egg leans back less than the others: P runs up its face, 0 between the eyes.
const eggPane = (paints, draw) => ({ paints, mark(x, y, z, m) { const p = y * 0.88 + (z - 0.6) * 0.475 - 0.1, n = (z - 0.6) * 0.88 - y * 0.475; return draw(x, p, m, n, z, y); } });

/** What shows of the skull through the pane: socket, pupil, nose, teeth, bone. */
const eggBones = (x, p) => {
  const a = abs(x);
  if (disc(a - 0.29, p - 0.14, 0.09, 0.08) < 0) return 'glint';
  if (disc(a - 0.3, p - 0.13, 0.2, 0.17) < 0.025 * sin(a * 40 + p * 30)) return 'hole';
  if (disc(a - 0.05, p + 0.08, 0.05, 0.08) < 0) return 'hole';
  if (abs(p + 0.31) < 0.09 && a < 0.36 && (abs(p + 0.31) < 0.02 || abs(((a * 11) % 1) - 0.5) < 0.16)) return 'hole';
  if (disc(a - 0.4, p + 0.2, 0.08, 0.12) < 0) return 'hole';
  return 'bone';
};
const eggHair = (x, y, k) => sin(x * k + 5 * noise(x * 2, y * 2.5, 1, 4));

const egghagstone = eggPane({ bone: '#a4a294', hole: '#1c1a1c', glint: '#d01c2c', blue: '#24508c', mauve: '#6c64b0', blush: '#ec94a8' }, (x, p, m, n, z, y) => {
  if (m === 'body') return x > 0.62 + 0.24 * (1 - z) ? 'blue' : p < -0.55 && x < 0.3 - 0.4 * noise(x * 3, p * 3, 1, 2) ? 'mauve' : undefined;
  if (disc(x - 0.33, p - 0.1, 0.4, 0.44) < 0.04 * sin(x * 13 + p * 9)) return eggBones(x, p);
  return disc(x + 0.36, p + 0.08, 0.16, 0.1) < 0 ? 'blush' : undefined;
});

const EGG_MACABRE = [-0.52, 0.78, -0.14, 0.82, -0.02, 0.5, -0.12, 0.3, 0.02, 0.02, -0.1, -0.24, -0.04, -0.42, -0.34, -0.74, -0.42, -0.4, -0.56, 0.0];
const eggmacabre = eggPane({ bone: '#aca694', hole: '#1c1a1e', glint: '#4c7c98', line: '#44a8d8', trim: '#34246c', maroon: '#7c2440', side: '#2c2470', blush: '#f04c48', brow: '#18a49c' }, (x, p, m, n, z) => {
  const d = poly(x, p, EGG_MACABRE);
  if (n > 0.15 && d < 0) return d > -0.045 ? 'line' : eggBones(x, p);
  if (n > 0.1 && d < 0.075 + 0.02 * sin(x * 30 + p * 30)) return 'trim';
  if (m === 'body') return x < -0.78 ? 'side' : p < -0.6 && x > -0.1 && x < 0.78 ? 'maroon' : undefined;
  if (disc(x - 0.42, p + 0.06, 0.14, 0.09) < 0) return 'blush';
  return line(x, p, 0.14, 0.4, 0.5, 0.42, 0.04) < 0 ? 'brow' : undefined;
});

const eggglimmer = eggPane({ bone: '#8c8c84', hole: '#201e28', glint: '#2c8c84', ink: '#1c1430', orange: '#e87c28', rust: '#a83c34', plum: '#4c2c68', sea: '#1c90b8', blush: '#8c74c0' }, (x, p, m, n) => {
  if (m === 'body') { if (p < -0.72) return p < -0.95 + 0.4 * x ? 'sea' : 'rust'; const h = eggHair(x + 0.3 * p, p, 26); return h > 0.45 ? 'orange' : h > -0.1 ? 'plum' : h > -0.5 ? 'rust' : 'ink'; }
  const d = min(disc(x - 0.34, p - 0.32, 0.36, 0.46), disc(x - 0.26, p + 0.36, 0.2, 0.26));
  if (d < 0) return d > -0.05 ? 'ink' : eggBones(x, p);
  if (abs(p - 0.07 - 0.9 * (x + 0.3) ** 2) < 0.03 && x < -0.08) return 'ink';
  return disc(x + 0.38, p + 0.08, 0.13, 0.08) < 0 ? 'blush' : undefined;
});

const eggmoonqueen = eggPane({ bone: '#4c4454', hole: '#17151c', glint: '#2c5cd8', cyan: '#2cb0e4', pale: '#b8e4f4', ink: '#15131a', wave: '#a4bce4', sea: '#1c7ca8', tooth: '#a884b4' }, (x, p, m, n) => {
  if (m === 'body') { if (p < -0.62) return abs(((p * 3.2 + x * 0.3) % 1) + 0.5) < 0.07 ? 'ink' : 'sea'; const h = eggHair(x + 0.2 * p, p, 24); return x < -0.86 ? 'ink' : h > 0.6 ? 'wave' : h < -0.55 ? 'ink' : undefined; }
  if (disc(x - 0.3, p - 0.26, 0.34, 0.36) < 0) return m === 'lid' ? 'pale' : abs(p - 0.08 - 0.9 * (x - 0.3) ** 2) < 0.028 ? 'ink' : 'cyan';
  if (m === 'lip') return 'tooth';
  if (disc(x + 0.3, p - 0.1, 0.1, 0.1) < 0) return 'glint';
  const b = eggBones(x, p); return b === 'glint' ? 'hole' : b;
});

const eggHeart = (x, p) => { const a = abs(x), q = p - 0.9 * a * 0.7; return hypot(a * 1.05, q) - 0.4; };
const eggheart = eggPane({ bone: '#8c8c88', hole: '#1c1a1e', glint: '#e43c98', line: '#f08088', pink: '#ec88b8', rose: '#b84880', dress: '#4c2c88', collar: '#a884d4', heart: '#e83c48', pale: '#f4c4c4' }, (x, p, m, n, z, y) => {
  const d = eggHeart(x - 0.33, p + 0.04);
  if (n > 0.2 && d < 0) return d > -0.05 ? 'line' : eggBones(x, p);
  if (m === 'body') {
    if (p > 0.66 && abs(x) < 0.66) return eggHair(x, p, 34) > 0 ? 'pink' : 'rose';
    if (x > 0.8 && eggHeart((y + 0.1) * 1.3, (z - 0.66) * 1.3) < -0.12) return 'heart';
    if (p < -0.98) return 'dress';
    if (p < -0.64 && abs(abs(x) - 0.4) < 0.24 - 0.2 * (p + 0.98)) return 'collar';
    return p < -0.5 && p > -0.6 && abs(x) > 0.5 ? 'pale' : undefined;
  }
  if (p > 0.56) return eggHair(x, p, 34) > 0 ? 'pink' : 'rose';
  if (eggHeart((x + 0.4) * 3, (p + 0.1) * 3) < 0) return 'heart';
  return undefined;
});

// Shapes floating in the bottom of the Skeletal Gelatinous.
const gelSide = (x, y) => (abs(x) > abs(y) ? [y, x > 0 ? 3 : 1] : [x, y > 0 ? 2 : 0]);
const gelStar = (u, w, r, k) => { const a = atan2(w, u); return hypot(u, w) - r * (0.62 + 0.38 * cos(a * k)); };
const GEL_STARS = [[-0.62, 0.3, 0.17, 0, 'lime'], [0.04, 0.32, 0.2, 0, 'azure'], [0.62, 0.36, 0.16, 0, 'blush'], [-0.3, 0.34, 0.16, 3, 'blush'], [0.4, 0.32, 0.17, 3, 'lime']];
const gelstars = { paints: { lime: '#48c878', azure: '#28a0e0', blush: '#ecb0d8' }, mark(x, y, z, m) { if (z > 0.62 || m === 'socket') return undefined; const [u, s] = gelSide(x, y); for (const [a, b, r, f, name] of GEL_STARS) if (f === s && gelStar(u - a, z - b, r, 6) < 0) return name; return undefined; } };
const geldots = { paints: { copper: '#e08848' }, mark(x, y, z, m) { if (m !== 'base' && m !== 'body') return undefined; const [u] = gelSide(x, y), i = floor(u * 3.4), q = u * 3.4 - i - 0.5, w = z * 3.4 + (i & 1) * 0.5, j = floor(w); return z < 1.16 && hypot(q, w - j - 0.5) < 0.24 ? 'copper' : undefined; } };
const GEL_LEAVES = [[-0.74, 0.86, 0.2, 0, 'red'], [-0.12, 0.34, 0.25, 0, 'red'], [0.62, 1.0, 0.17, 0, 'red'], [0.5, 0.4, 0.2, 0, 'amber'], [-0.34, 0.8, 0.2, 3, 'red'], [0.4, 0.44, 0.19, 3, 'amber']];
const gelleaves = { paints: { red: '#c81c2c', amber: '#dc8c1c' }, mark(x, y, z, m) { if (m === 'dish' || z > 1.24) return undefined; const [u, s] = gelSide(x, y); for (const [a, b, r, f, name] of GEL_LEAVES) if (f === s && gelStar(u - a, z - b, r, 5) < 0) return name; return undefined; } };

// Behind the pane of the bevelled Moonblank: P runs along the cut, Q up it.
const moonPane = (paints, draw) => ({ paints, mark(x, y, z, m) { return x < -0.05 && y < -0.05 && (m === 'window' || m === 'frame') ? draw((x - y) * 0.7071, (z - 0.78) * 1.64) : undefined; } });
const moonpearl = moonPane({ pearl: '#dce4d0', shade: '#4c5c50' }, (p, q) => (disc(p + 0.04, q + 0.02, 0.12, 0.16) < 0 ? 'pearl' : disc(p - 0.01, q - 0.03, 0.17, 0.2) < 0 ? 'shade' : undefined));
const moonclaw = moonPane({ chalk: '#f8dcd4' }, (p, q) => (min(line(p, q, -0.24, 0.06, -0.26, 0.24, 0.045), line(p, q, -0.06, -0.12, -0.03, 0.28, 0.05), line(p, q, 0.08, -0.16, 0.2, 0.06, 0.045)) < 0 ? 'chalk' : undefined));
const moonice = moonPane({ deep: '#1c5cb8', mid: '#3c94cc', light: '#90b8dc' }, (p, q) => {
  if (min(line(p, q, -0.17, 0.02, -0.24, 0.26, 0.045), rect(p + 0.12, q + 0.14, 0.045, 0.045)) < 0) return 'deep';
  if (min(line(p, q, 0.0, 0.04, 0.0, 0.3, 0.04), rect(p - 0.01, q + 0.16, 0.045, 0.04)) < 0) return 'mid';
  return min(line(p, q, 0.17, 0.04, 0.17, 0.16, 0.045), rect(p - 0.13, q + 0.16, 0.04, 0.04)) < 0 ? 'light' : undefined;
});
const moonopal = moonPane({ opal: '#2ca04c', spark: '#7ce08c' }, (p, q) => { const d = hypot(abs(p) - 0.13, q - 0.06); return d < 0.045 ? 'spark' : d < 0.095 ? 'opal' : undefined; });

/** Smoke in clear resin, thin threads that follow the noise. */
const aziSmoke = (x, y, z, k, w, s) => { const a = noise(x * k, y * k, z * k, s) * 2.6, b = noise(x * k + 5, y * k + 2, z * k, s + 1) * 2.6, q = noise(x * k * 1.3 + a, y * k * 1.3 + b, z * k * 1.6, s + 2); return abs(q - 0.5) < w; };

const azicrimson = { paints: { wisp: { c: ['#c46a86', '#dca0b0'], clear: 0.3 } }, mark(x, y, z) { if (aziSmoke(x, y, z, 1.7, z > 0.6 ? 0.03 : 0.02, 4) && z > 0.3) return 'wisp'; } };
const azicyan = { paints: { wisp: { c: '#7fdcec', clear: 0.3 } }, mark(x, y, z) { if (aziSmoke(x, y, z, 1.6, 0.03, 9) && z > 0.2) return 'wisp'; } };
const aziember = {
  paints: { fire: { c: ['#c8280e', '#f0501c'], clear: 0.35 }, spark: { c: '#ff8a3c', clear: 0.3 } },
  mark(x, y, z) { const q = noise(x * 2 + 3, y * 2, z * 2.4, 5) + 0.16 * x; if (q > 0.62) return 'fire'; if (aziSmoke(x, y, z, 1.7, 0.05, 6) && z > 0.35) return q > 0.5 ? 'spark' : 'fire'; },
};
const azigoat = {
  paints: { milk: { c: ['#dfe6f4', '#f4f6fb'], clear: 0.35 }, blood: { c: '#b01c40', clear: 0.2 } },
  mark(x, y, z) {
    if (z > 0.62) { const w = y - 0.02 + 0.24 * sin(x * 5 + 0.6) - 0.1 * noise(x * 6, y * 6, 1, 3); if (abs(w - 0.12) < 0.09 + 0.09 * noise(x * 5, y * 5, 2, 8) && x > -0.6 && x < 0.55 && z > 0.8) return 'blood'; }
    return z + 0.5 * x + 0.35 * noise(x * 3, y * 3, z * 3, 7) > 0.95 ? 'milk' : undefined;
  },
};
const azihalf = { paints: { green: { c: ['#0fae5c', '#2ede84'], clear: 0.4 } }, mark(x, y, z) { return x * 0.9 - y * 0.35 + 0.5 * (noise(x * 2.4, y * 2.4, z * 2.4, 2) - 0.5) > (z > 0.9 ? 0.12 : -0.2) ? 'green' : undefined; } };

// Crossed bones and a few drops on the top of the Toxic blank.
const topretoxic = {
  paints: { lime: '#c4e41c' },
  mark(x, y, z) {
    if (z < 0.86) return;
    const w = y - 0.02, a = (x + w) * 0.7071, b = (x - w) * 0.7071;
    const bone = (p, q) => min(line(p, q, -0.4, 0, 0.4, 0, 0.055), disc(abs(p) - 0.43, abs(q) - 0.055, 0.065, 0.065));
    if (min(bone(a, b), bone(b, a)) < 0 || min(disc(x - 0.36, w - 0.56, 0.045), disc(x - 0.48, w - 0.46, 0.04), disc(x - 0.5, w - 0.6, 0.035)) < 0) return 'lime';
  },
};
// Seeds scattered over whichever side of the key faces out.
const aziSeeds = (x, y, z, top, few = 0.36) => {
  const [u, w] = z > top ? [x, y] : abs(x) > abs(y) ? [y + 5, z] : [x, z - 9], k = 9.5, i = floor(u * k), j = floor(w * k);
  const g = noise(i * 5.7, j * 3.9, 1, 5), h = noise(i * 3.1, j * 7.3, 2, 8), a = h * 9;
  const p = u * k - i - 0.25 - 0.5 * g, q = w * k - j - 0.25 - 0.5 * h, c = cos(a), s = sin(a);
  return h > few && hypot((p * c + q * s) * 0.75, p * s - q * c) < 0.3 ? (g > 0.62 ? 'dim' : 'seed') : undefined;
};
const toprepitaya = {
  paints: { flesh: '#efe6f2', seed: '#38323e', dim: '#8d8396' },
  mark(x, y, z) { if (z < 0.5 + 0.05 * noise(x * 4, y * 4, 1, 3)) return; return (z > 0.66 && aziSeeds(x, y, z, 0.86)) || 'flesh'; },
};
const topreswamp = { paints: { algae: { c: ['#4c9484', '#5caa94'], clear: 0.4 } }, mark(x, y, z) { return z > 0.72 + 0.16 * (noise(x * 3, y * 3, z * 3, 3) - 0.5) ? 'algae' : undefined; } };

const devilpitaya = {
  paints: { seed: '#3a343e', dim: '#8d8194' },
  mark(x, y, z, m) { if (m === 'body' || m === 'core') return aziSeeds(x, y, z, 0.96, 0.54); },
};
// Card marks on Sexta 13: hearts at the corners, a row of pips in front.
const devilsexta = {
  paints: { heart: '#b8261e', pip: '#1a181b' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    if (y < -0.62 && z < 1.03 && disc(abs(abs(x) - 0.2) - 0.08, z - 0.95, 0.045, 0.06) < 0) return 'pip';
    if (z > 0.9) {
      const h = (p, q) => min(disc(abs(p) - 0.055, q - 0.03, 0.07, 0.07), poly(abs(p), q, [-0.02, 0.05, 0.12, 0.02, 0, -0.15]));
      if (min(h(x + 0.52, y + 0.5), h(x - 0.54, y + 0.52), h(x + 0.02, y - 0.58) - 0.02) < 0) return 'heart';
    }
  },
};
const devildemon = {
  paints: { red: '#c01c24' },
  mark(x, y, z, m) { if (m === 'body' && z > 0.9 && min(line(x, y, 0, 0.62, 0, 0.36, 0.035), line(x, y, -0.09, 0.53, 0.09, 0.53, 0.035)) < 0) return 'red'; },
};

// Slime from the mouth of Necropolass, down the front of the key.
const looseslime = {
  paints: { slime: '#d0cc54', wet: '#e0e070' },
  mark(x, y, z, m) {
    if (m === 'mouth') return y < -0.5 ? 'slime' : undefined;
    if (m === 'mask') return y < -0.62 && z > 1.02 ? 'wet' : undefined;
    if (m === 'tongue') return y < -0.62 ? 'wet' : undefined;
    if (m !== 'body' || y > -0.4 || abs(x) > 0.6) return;
    const w = 1.1 - z, e = 0.05 * sin(x * 13) + 0.04 * sin(x * 23 + 1);
    if (min(rect(x, w - 0.12, 0.34, 0.12 + e, 0.05), disc(x + 0.26, w - 0.34, 0.1, 0.05), disc(x - 0.12, w - 0.34, 0.08, 0.05), disc(x - 0.26, w - 0.44, 0.07, 0.04), disc(x + 0.02, w - 0.5, 0.09, 0.045)) < 0) return 'slime';
  },
};

// Kokobo's tusks and fangs come in four colours of candy.
const hafucandy = {
  paints: { green: '#7ccf7c', teal: '#3a8c96', orange: '#f08038' },
  mark(x, y, z, m) { if (m === 'tusk' && x > 0) return 'green'; if (m === 'fang') return x > 0 ? 'teal' : 'orange'; },
};

/** A glint in each eye of The Sminch. */
const sminchglint = face({ glint: '#f4f2f2' }, (x, v, ax, m) => { if ((m === 'eye' || m === 'pupil') && min(disc(ax - 0.38, v - 0.62, 0.045, 0.06), disc(ax - 0.43, v - 0.5, 0.03, 0.03)) < 0) return 'glint'; });

// Marks painted on the cheeks and skulls of the Docas.
const docabeige = face({ ink: '#262226', pale: '#d8cdc4' }, (x, v, ax, m, X, y, z) => {
  if (m === 'hole') { const p = abs(x + 0.03) - 0.24, q = v - 0.66; return min(line(p, q, -0.07, -0.07, 0.07, 0.07, 0.022), line(p, q, -0.07, 0.07, 0.07, -0.07, 0.022)) < 0 ? 'pale' : 'ink'; }
  if (m === 'fur' && min(poly(x, v, [-0.8, 0.02, -0.56, -0.02, -0.72, -0.14]), poly(x, v, [-0.8, -0.18, -0.52, -0.2, -0.7, -0.36])) < 0) return 'ink';
  if (m === 'skin' && min(poly(x, v, [0.34, -0.5, 0.58, -0.38, 0.44, -0.56]), poly(x, v, [0.38, -0.66, 0.6, -0.54, 0.5, -0.72])) < 0) return 'ink';
});
const docared = face({ red: '#d01c26' }, (x, v, ax, m) => {
  if (m === 'skull' && v > 0.86 && min(line(x + 0.03, v - 0.97, -0.08, -0.05, 0.08, 0.05, 0.03), line(x + 0.03, v - 0.97, -0.08, 0.05, 0.08, -0.05, 0.03)) < 0) return 'red';
  if (m === 'skin' && min(line(x, v, 0.06, -0.62, 0.05, -0.74, 0.025), line(x, v, 0.15, -0.6, 0.15, -0.74, 0.025), line(x, v, 0.24, -0.58, 0.25, -0.72, 0.025)) < 0) return 'red';
});

/** Blood on the teeth of the Akira Grimace. */
const grimaceblood = { paints: { red: '#d02028' }, mark(x, y, z, m) { return m === 'tooth' && noise(x * 9, y * 9, z * 9, 4) > 0.56 ? 'red' : undefined; } };

/** Eyes of the EVA-01 beast: dark red round a pale middle. */
const beasteva = { paints: { green: '#4cb42c' }, mark(x, y, z, m) { if (m === 'tongue' && x > 0.08) return 'green'; if (m === 'ear' && y < 0.6) return 'green'; } };

// --- Grimey as Fuck: Logo Blank

const logomendis = { paints: { rose: '#c85ad0', low: '#e07ad8' }, mark(x, y, z, m) { if (m === 'top' && y < 0.3 + 0.03 * sin(x * 30)) return 'rose'; if (m === 'low' && y > -0.17 + 0.03 * sin(x * 30)) return 'low'; } };

// --- Keyzen: Yongsu V1

const yongsuone = face({ dot: '#e8c6cc' }, (x, v, ax, m) => { if (m === 'body' && disc(ax - 0.3, v - 0.42, 0.09, 0.08) < 0) return 'dot'; });

const yongsuwob = face({ dot: '#f3f1ee' }, (x, v, ax, m) => { if (m === 'body' && (disc(ax - 0.24, v - 0.46, 0.08, 0.11) < 0 || (v < -0.88 && ax < 0.36 - 0.5 * (v + 1.1)))) return 'dot'; });

const yongsulav = face({ ink: '#2f2938', dot: '#ece4f6' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (disc(x + 0.02, v - 0.36, 0.085, 0.075) < 0 || disc(x - 0.04, v - 0.66, 0.085, 0.065) < 0) return 'ink';
  if (disc(x - 0.22, v - 0.5, 0.14, 0.14) < 0 || disc(ax - 0.76, v - 0.86, 0.22, 0.28) < 0) return 'dot';
});

const yongsusin = face({ ink: '#241c1e', red: '#cc2a26' }, (x, v, ax, m) => {
  if (m === 'ear' && v < 0.93) return 'red';
  if (m !== 'body') return;
  if (disc((ax - 0.22) * 0.96 + (v - 0.46) * -0.26, (v - 0.46) * 0.96 + (ax - 0.22) * 0.26, 0.13, 0.075) < 0) return 'ink';
  if (v < -0.8 && noise(x * 5 + 3, v * 9, 1, 6) > 0.62) return 'ink';
});

const yongsufrozen = face({ dot: '#eef6fb', ice: { c: '#1e9ede', clear: 0.5 } }, (x, v, ax, m) => { if (m === 'ear' && v < 0.9) return 'ice'; if (m === 'body' && (disc(ax - 0.3, v - 0.42, 0.07, 0.065) < 0 || disc(x - 0.04, v - 0.56, 0.05) < 0)) return 'dot'; });

// --- Keyzen: Chibi

const chibispectral = face({ ink: '#1f211f', red: '#c81e22' }, (x, v, ax, m) => {
  if (m !== 'mask' && m !== 'body') return;
  if (disc(x, v + 0.09, 0.06, 0.075) < 0) return 'red';
  if (line(ax, v, 0.6, -0.08, 0.57, -0.26, 0.032) < 0 || line(ax, v, 0.73, -0.02, 0.7, -0.2, 0.032) < 0) return 'ink';
});

// --- Keyzen: Francis

const francismelody = face({ pink: '#ee8e96', petal: '#fbf6f2', heart: '#f4d060' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const p = x + 0.44, q = v - 0.52, a = atan2(q, p), r = hypot(p, q);
  if (r < 0.04) return 'heart';
  if (r < 0.1 + 0.045 * cos(a * 5)) return 'petal';
  if (v > -0.42 + 0.12 * ax * ax && disc(x - 0.02, v - 0.1, 0.62, 0.32) > 0) return 'pink';
}, -9);

const DRAGON_SEEDS = [-0.58, -0.44, 0.3, -0.5, 0.55, -0.42, 0.46, -0.64, 0.12, -0.72, -0.22, -0.78, -0.44, -0.66];
const francisdragon = face({ belly: '#f4eef0', seed: '#1d1a20' }, (x, v, ax, m) => {
  if (m !== 'body' || rect(x, v + 0.6, 0.72, 0.36, 0.3) > 0) return;
  for (let i = 0; i < DRAGON_SEEDS.length; i += 2) if (disc(x - DRAGON_SEEDS[i], v - DRAGON_SEEDS[i + 1], 0.062) < 0) return 'seed';
  return 'belly';
}, 0);

const francisredacted = face({ ink: '#141316' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (disc(x, v - 0.24 - 0.03 * sin(x * 34), 0.74, 0.2 + 0.03 * sin(x * 21)) < 0) return 'ink';
  if (write([['LOVED', -0.42, -0.74, 0.12, 0.09, 0]])(x, v)) return 'ink';
  if (disc(x - 0.38, v + 0.38, 0.022) < 0 || disc(x - 0.5, v + 0.36, 0.022) < 0 || (abs(hypot(x - 0.44, v + 0.42) - 0.1) < 0.024 && v < -0.45)) return 'ink';
  const p = abs(x - 0.72), q = v - 0.52;
  if (abs(hypot(p - 0.055, q - 0.03) - 0.075) < 0.026 && q > -0.02) return 'ink';
  if (abs(p + (q + 0.02) * -0.9 - 0.12) < 0.03 && q < 0 && q > -0.14) return 'ink';
}, 0);

// --- Artkey: Noface

const nofaceclown = face({ nose: '#d4262c' }, (x, v, ax, m) => { if (m === 'mask' && disc(x, v + 0.12, 0.13) < 0) return 'nose'; });

// --- Artkey: Moxie

const MOXIE_LEAF = [-0.32, 0.36, -0.2, 0.56, 0.02, 0.64, 0.3, 0.62, 0.42, 0.5, 0.26, 0.42, 0.08, 0.32, -0.14, 0.3];
const moxieleaf = face({ leaf: '#3f8f26', vein: '#1d3d16' }, (x, v, ax, m) => {
  if (m !== 'visor' || poly(x - 0.12, v, MOXIE_LEAF) > 0) return;
  const p = x - 0.12, w = v - 0.36 - 0.42 * (p + 0.3) + 0.24 * (p + 0.3) ** 2;
  return abs(w) < 0.022 || (abs((p * 5 - abs(w) * 4) - floor(p * 5 - abs(w) * 4) - 0.5) < 0.07 && abs(w) < 0.16) ? 'vein' : 'leaf';
});

// --- Artkey: Saua

const sauaspot = (x, y, z, k, seed) => { const i = floor(x * k), j = floor(y * k); return noise(i * 7.1, j * 5.3, 4, seed) > 0.42 && hypot(x * k - i - 0.25 - 0.5 * noise(i * 5.7, j * 3.9, 1, seed), y * k - j - 0.25 - 0.5 * noise(i * 3.1, j * 7.3, 2, seed)) < 0.12 + 0.2 * noise(i * 2.3, j * 4.1, 3, seed); };

const sauacarbon = { paints: { coal: '#33343a', spot: '#1d1a1c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z);
  if (v > -0.46 && abs(x) < 0.6 + 0.1 * sin(v * 11) - 0.12 * max(0, v)) return 'coal';
  if (z > 0.35 && sauaspot(x + y, z, 0, 5, 3)) return 'spot';
} };

const sauaspots = { paints: { spot: '#a82a24' }, mark(x, y, z, m) { if (m === 'body' && z > 0.85 && y > -0.2 && sauaspot(x, y, 0, 3.4, 5)) return 'spot'; } };

const sauareddy = { paints: { peach: { c: '#f58a5a', clear: 0.25 } }, mark(x, y, z, m) { if (m === 'body' && z > 0.5 && hypot(x * 1.05, y - 0.2) < 0.74 + 0.22 * (noise(x * 4, y * 4, 1, 2) - 0.5)) return 'peach'; } };

const sauatoxist = { paints: { spot: '#18301a' }, mark(x, y, z, m) { if (m === 'body' && z > 0.8 && sauaspot(x, y, 0, 3.6, 9)) return 'spot'; } };

const sauacoppine = { paints: { teal: { c: '#2cb89c', flake: '#a8f0e0', density: 0.12 }, cream: '#f3e2ae', spot: '#22181a' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), e = max(0.72 - z + 0.05 * sin(x * 13 + y * 9), -0.42 - v);
  if (hypot(abs(x) - 0.48, v + 0.3) < 0.2) return 'spot';
  if (e < 0) return sauaspot(x, y, 0, 3.3, 7) ? 'spot' : 'teal';
  if (e < 0.14) return 'cream';
} };

// Dokkaebi: a blush on the cheeks; four violet marks round the eyes
const dokkaebiblush = face({ blush: '#f2c4c4' }, (x, v, ax, m) => (m === 'face' && disc(ax - 0.68, v + 0.1, 0.13, 0.08) < 0 ? 'blush' : undefined));
const dokkaebimarks = face({ violet: '#5c46b4' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'muzzle') return;
  if (poly(ax - 0.36, v - 0.66, [-0.13, -0.08, 0.12, -0.1, 0.05, 0.14, -0.05, 0.1]) < 0 || poly(ax - 0.62, v + 0.18, [-0.12, 0.06, 0.14, 0.08, -0.02, -0.16]) < 0) return 'violet';
});

// Naraka, drawn in the frame of its own face
const NARAKA_C = cos(0.42), NARAKA_S = sin(0.42);
const narakaPaint = (paints, draw) => ({ paints, mark(x, y, z, m) { const q = y * NARAKA_C + (z - 0.8) * NARAKA_S; return draw(x, q, abs(x), m); } });
const narakanoface = narakaPaint({ violet: '#5a48b0' }, (x, q, ax, m) => {
  if (m !== 'face' && m !== 'brow') return;
  if (line(ax, q, 0.27, 0.4, 0.33, 0.72, 0.06) < 0 || line(ax, q, 0.33, -0.08, 0.31, -0.34, 0.06) < 0) return 'violet';
});
const NARAKA_CRACK = [0.1, 0.42, 0.24, 0.5, 0.26, 0.62, 0.36, 0.76, 0.26, 0.62, 0.16, 0.66];
const narakadying = narakaPaint({ ink: '#2b2a2e' }, (x, q, ax, m) => {
  if (m === 'mouth' || m === 'teeth') return;
  if (m !== 'face' && m !== 'brow') return;
  if (disc(ax - 0.28, q - 0.11, 0.2, 0.17) < 0 || stroke(x, q, NARAKA_CRACK, 0.035) < 0) return 'ink';
  if (poly(ax, q, [0, 0.02, 0.06, 0, 0.19, -0.26, 0.08, -0.33, 0, -0.3]) < 0 || disc(ax - 0.46, q + 0.5, 0.13, 0.2) < 0) return 'ink';
});
const narakacactus = narakaPaint({ white: '#f4f0e4', ink: '#1c181a' }, (x, q, ax, m) => {
  if (m !== 'face') return;
  const d = hypot(ax - 0.33, q + 0.13);
  return d < 0.05 ? 'ink' : d < 0.1 ? 'white' : undefined;
});

// R1 Blanks: what is cast into the top of each
const mfcStar = (n, R, r) => { const p = []; for (let i = 0; i < 2 * n; i++) { const a = (PI * i) / n, k = i % 2 ? r : R; p.push(k * sin(a), k * cos(a)); } return p; };
const mfcTwill = (x, y, z, k) => { const [u, w] = flat(x, y, z), t = (0.8 * u + w) * k, i = floor(t); return t - i < 0.45 && noise((u - w) * 7, i * 2.3, 1, 3) > 0.36; };
const MFC_FIVE = mfcStar(5, 0.66, 0.27), MFC_SIX = mfcStar(6, 0.58, 0.38), MFC_TEX = write([['TEX', -0.27, 0.1, 0.14, 0.11, 0], ['MECHS', -0.3, -0.18, 0.09, 0.075, 0]]);
const MFC_KNOT = [0.36, 0.34, 0.55, 0.19, 0.53, -0.03, 0.33, -0.27, -0.04, -0.43, -0.31, -0.19, -0.44, 0.17, -0.33, 0.35, -0.1, 0.44, 0.05, 0.2, 0.1, -0.05, 0, -0.12, -0.08, -0.02, 0.06, 0.18, 0.36, 0.34];
const mfcglamorous = canvas({ white: '#eef4ee' }, (x, w, ax, z) => {
  const q = w - 0.04, r = hypot(x, q), t = r / 0.19 - atan2(q, x) / (2 * PI);
  if (z > 0.95 && r < 0.47) return r > 0.05 && t - floor(t) < 0.42 ? 'white' : undefined;
  return abs(noise(x * 3.4, w * 3.4, 1, 5) - 0.52) < (z > 0.95 ? 0.075 : 0.045) && (z < 0.95 || r > 0.54) ? 'white' : undefined;
});
const mfcdenim = { paints: { pale: '#7d94bc' }, mark(x, y, z) { return mfcTwill(x, y, z, 9) ? 'pale' : undefined; } };
const mfcuaena = { paints: { lilac: '#c4b0e4' }, mark(x, y, z, m) { return m === 'top' && stroke(x, y - 0.06, MFC_KNOT, 0.045) < 0 ? 'lilac' : undefined; } };
const mfchtown = { paints: { orange: '#f0a01c', white: '#f3f0ec' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const w = y - 0.06, ax = abs(x), aw = abs(w);
  if ((ax > 0.13 && ax < 0.29 && aw < 0.34) || (ax < 0.2 && aw < 0.065) || (ax > 0.085 && ax < 0.36 && aw > 0.24 && aw < 0.35)) return 'white';
  if (poly(x, w - 0.02, MFC_FIVE) < 0) return 'orange';
} };
const mfctex = { paints: { yellow: '#d8d42c', ink: '#23283c', pale: '#5f7298' }, mark(x, y, z, m) {
  const w = y - 0.06, a = atan2(x, w), s = PI / 3, k = a - s * round(a / s), r = hypot(x, w);
  if (m === 'top' && (poly(x, w, MFC_SIX) < 0 || hypot(r * sin(k), r * cos(k) - 0.55) < 0.075)) return MFC_TEX(x, w) ? 'ink' : 'yellow';
  return mfcTwill(x, y, z, 11) ? 'pale' : undefined;
} };

// Terrie, drawn in the frame of its own top
const TERRIE_C = cos(0.52), TERRIE_S = sin(0.52);
const terriePaint = (paints, draw) => ({ paints, mark(x, y, z, m) { return draw(x, y * TERRIE_C + (z - 0.74) * TERRIE_S, abs(x), m, z); } });
const terrietotoro = terriePaint({ gap: '#8a7c88' }, (x, q, ax, m) => (m === 'teeth' && (abs(x - 0.13 * round(x / 0.13)) < 0.016 || q < -0.8) ? 'gap' : undefined));
const terriepharaoh = terriePaint({ ink: '#1f1a1c' }, (x, q, ax, m, z) => {
  if (m === 'mask' && q > 0.02 && ax > 0.3) for (const [a, b, c, d] of [[0.36, 0.2, 0.38, 0.48], [0.55, 0.24, 0.58, 0.56], [0.73, 0.2, 0.8, 0.46], [0.88, 0.08, 0.98, 0.24]]) if (line(ax, q, a, b, c, d, 0.04) < 0) return 'ink';
  if (m === 'body' && q < -0.7 && z < 0.34 + 0.1 * sin(x * 13) && ax < 0.7) return 'ink';
});
const terriesnowy = terriePaint({ ink: '#1d1c22' }, (x, q, ax, m) => {
  if (m === 'mask' && disc(ax - 0.42, q - 0.38, 0.08, 0.13) < 0) return 'ink';
  if (m === 'tuft' && noise(x * 17, q * 17, 1, 4) > 0.68) return 'ink';
  if (m === 'paw' && (disc(ax - 0.78, q + 0.46, 0.075, 0.06) < 0 || hypot(abs(ax - 0.78) - 0.06, q + 0.33) < 0.035)) return 'ink';
});
const terriebluegene = terriePaint({ sky: '#7cc8f0', green: '#4cc060' }, (x, q, ax, m, z) => {
  if (m === 'mask' && (hypot(ax - 0.38, q - 0.36) < 0.06 || hypot(ax - 0.62, q - 0.42) < 0.06 || hypot(ax - 0.8, q - 0.26) < 0.05)) return 'sky';
  if (m === 'body' && q < -0.65 && noise(x * 9, z * 2, 1, 2) > 0.58) return 'green';
});

// Stinkhand: black round the top eye, side eyes black
const stinkhandsnowy = face({ ink: '#1f1e22' }, (x, v, ax, m) => {
  if (m === 'eye' && ax > 0.2) return 'ink';
  if ((m === 'body' || m === 'loop') && poly(ax, v, [0, 0.24, 0.12, 0.32, 0.46, 0.84, 0, 0.9]) < 0) return 'ink';
});

// Bone Ryder: splashes, a clown's face, a bat's mask, a blushing cake
const brdBlots = speck(['orange'], 8, 0.35, 6), brdBigBlots = speck(['orange'], 5, 0.25, 9);
const brdbog = { paints: { orange: '#d85a28' }, mark(x, y, z, m) { return m === 'body' ? brdBlots(x, y, z) ?? brdBigBlots(x, y, z) : undefined; } };
const brdjoker = face({ blue: '#2c94c8', red: '#7a2028' }, (x, v, ax, m) => {
  if (m !== 'skull') return;
  if (v < -0.42 - 0.06 * cos(x * 4)) return 'red';
  if (line(x, v, -0.58, 0.3, -0.28, 0.36, 0.045) < 0 || line(x, v, 0.32, 0.42, 0.6, 0.28, 0.045) < 0) return 'red';
  if (poly(x + 0.38, v - 0.17, [-0.1, -0.09, 0.1, -0.09, 0, 0.11]) < 0 || poly(x + 0.38, v + 0.27, [-0.08, 0.07, 0.08, 0.07, 0, -0.11]) < 0) return 'blue';
  if (poly(x - 0.36, v - 0.31, [-0.08, -0.05, 0.08, -0.05, 0, 0.08]) < 0 || poly(x - 0.36, v + 0.36, [-0.08, 0.06, 0.08, 0.06, 0, -0.1]) < 0) return 'blue';
});
const brdbatman = face({ tan: '#dcb888' }, (x, v, ax, m) => (m === 'skull' && v < -0.38 + 0.06 * ax ? 'tan' : undefined));
const brdgateaux = face({ rose: '#f08898', brown: '#6a4a50' }, (x, v, ax, m) => {
  if (m !== 'skull') return;
  if (stroke(ax, v, [0, -0.37, 0.06, -0.45, 0.15, -0.44, 0.19, -0.37], 0.028) < 0) return 'brown';
  if (hypot(ax - 0.6, v + 0.34) < 0.1) return 'rose';
  if (x < 0 && abs(x + 0.4 - 0.11 * round((x + 0.4) / 0.11)) < 0.026 && abs(x + 0.4) < 0.15 && abs(v - 0.27) < 0.07) return 'brown';
});

// Slicksters: the round badge cast inside
const slicksters327 = { paints: { pale: '#f2f4f6', grey: '#85888c' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const w = y - 0.04, r = hypot(x, w), up = w > 0 ? 1 : -1, a = atan2(x, w * up), i = round(a / 0.5);
  if (r < 0.19) return (abs(x) < 0.05 || abs(w) < 0.05) && max(abs(x), abs(w)) < 0.14 ? 'pale' : 'grey';
  // The words are cast from below, so they read backwards from above.
  if (abs(i) < 3 && stroke(0.5 - (r * sin(a - i * 0.5)) / 0.12, (up * (r * cos(a - i * 0.5) - 0.38)) / 0.085, LETTER[(up > 0 ? 'RESIN' : 'PARTY')[2 - i]], 0.17) < 0) return 'grey';
} };

// G3RBL3: the poured mouths, drawn in the frame of its slope
const gerblePaint = (paints, draw) => ({ paints, mark(x, y, z, m) { return draw(x, y * 0.913 + (z - 1.0) * 0.408, m, z, y); } });
const gerblehoney = gerblePaint({ honey: '#f0ec8c' }, (x, q, m) => (m === 'body' && max(abs(x + 0.02) - 0.62 - 0.03 * sin(q * 20), abs(q + 0.1 + 0.05 * sin(x * 7)) - 0.24 - 0.04 * sin(x * 11 + 1)) < 0 ? 'honey' : undefined));
const gerblethirteen = gerblePaint({ red: '#98101f', ink: '#26262c' }, (x, q, m, z, y) => {
  if (m.startsWith('eye')) return;
  if (disc(x + 0.56, q - 0.28, 0.12, 0.15) < 0 || disc(x - 0.2, q - 0.2 + 0.4 * (x - 0.2), 0.17, 0.16) < 0 || (y > 0.72 && z > 0.9 && abs(x + 0.02) < 0.6 && abs(y - 0.84) < 0.05)) return 'red';
  if (x > 0.84 && (disc(y + 0.3, z - 0.7, 0.13, 0.12) < 0 || disc(y - 0.05, z - 0.85, 0.09, 0.12) < 0 || disc(y + 0.12, z - 0.42, 0.08, 0.13) < 0)) return 'ink';
  if (disc(x - 0.6, q - 0.72, 0.08, 0.05) < 0 || disc(x - 0.78, q - 0.66, 0.06, 0.05) < 0) return 'ink';
  if (y < -0.7 && (disc(x + 0.42, z - 0.5, 0.05, 0.04) < 0 || disc(x + 0.16, z - 0.42, 0.06, 0.05) < 0 || disc(x + 0.6, z - 0.4, 0.06, 0.04) < 0)) return 'ink';
});
const gerbleproto = gerblePaint({ ink: '#26262c' }, (x, q, m, z, y) => {
  if (m.startsWith('eye')) return;
  for (const [a, b, r] of [[-0.42, -0.6, 0.1], [-0.12, -0.6, 0.09], [0.18, -0.62, 0.095], [0.48, -0.66, 0.065], [-0.16, -0.84, 0.09], [0.18, -0.86, 0.09], [-0.62, -0.8, 0.075]]) if (disc(x - a, q - b, r, r * 0.8) < 0) return 'ink';
  if (x > 0.84 && (disc(y + 0.1, z - 0.8, 0.07, 0.1) < 0 || disc(y - 0.24, z - 0.72, 0.06, 0.09) < 0 || disc(y + 0.4, z - 0.6, 0.06, 0.08) < 0)) return 'ink';
});
const gerblefubar = gerblePaint({ red: '#720e1a', orange: '#f0502c', wine: '#8a2434' }, (x, q, m, z, y) => {
  if (m.startsWith('eye')) return;
  if (max(rect(x, q + 0.46, 0.68, 0.36, 0.16), q + 0.14 + 0.03 * sin(x * 17)) < 0) return 'red';
  if (disc(x + 0.62, q - 0.26, 0.11, 0.14) < 0) return 'orange';
  for (const [a, b, r] of [[0.08, 0.3, 0.08], [0.24, 0.18, 0.1], [0.34, 0.36, 0.09], [0.48, 0.24, 0.05], [0.44, 0.04, 0.06], [0.18, 0.03, 0.055]]) if (hypot(x - a, q - b) < r) return a > 0.3 && b > 0.3 ? 'wine' : 'orange';
});
const gerblesea = gerblePaint({ teal: '#48dcc4', grey: '#6f7488', grime: '#8c8e98' }, (x, q, m, z) => {
  if (m.startsWith('eye')) return;
  if (line(x, q, -0.42, 0.62, -0.26, 0.0, 0.085 + 0.12 * max(0, q - 0.1)) < 0 || line(x, q, 0.26, 0.62, 0.32, 0.26, 0.13) < 0) return 'teal';
  if (m === 'pit') return 'grime';
  if (abs(x) > 0.84 || q > 0.8) return 'grey';
});

// GARBLE V2.0, drawn in the frame of its top
const garbletwoPaint = (paints, draw) => ({ paints, mark(x, y, z, m) { return draw(x, y * 0.955 + (z - 1.0) * 0.296, m, z, y); } });
const garbletwodrip = garbletwoPaint({ lime: { c: '#8cf070', glow: '#8cf070' } }, (x, q, m) => {
  if (m === 'eye') return;
  const r = hypot(x, q);
  if (r < 0.88 && q > 0.36 - 0.5 * x * x + 0.04 * sin(x * 11) && q > 0.14) return 'lime';
  if (line(x, q, -0.36, 0.46, -0.38, -0.02, 0.06) < 0 || hypot(x - 0.14, q - 0.02) < 0.06) return 'lime';
  if (x < -0.8 && noise(q * 4, 1, 1, 3) > 0.4) return 'lime';
});
const garbletwosalad = garbletwoPaint({ green: { c: '#6cec84', glow: '#7cf490' }, moss: '#3a7a50' }, (x, q, m, z, y) => {
  if (m === 'eye') return;
  const r = hypot(x, q + 0.02), g = noise(x * 14, q * 14, z * 14, 2);
  if (r < 0.6) return m === 'mouth' && hypot(x - 0.1, q) < 0.34 && g > 0.6 ? 'moss' : undefined;
  if (z > 0.72 + 0.4 * (g - 0.5) && (z > 0.9 || y > -0.7)) return g > 0.24 ? 'green' : 'moss';
});
const garbletwoslurb = garbletwoPaint({ orange: '#f0881c' }, (x, q, m) => {
  if (m !== 'mouth') return;
  if (disc(x + 0.12, q - 0.14, 0.1, 0.11) < 0 || disc(x + 0.14, q + 0.16, 0.13, 0.11) < 0 || disc(x - 0.16, q + 0.06, 0.1, 0.1) < 0) return 'orange';
});
const garbletwonyt = garbletwoPaint({ moss: { c: ['#1c4434', '#2f9462', '#4cc486'], mix: 'fade', axis: 'y' } }, (x, q, m) => (m === 'mouth' && disc(x - 0.02, q - 0.1, 0.36, 0.34) + 0.1 * (noise(x * 8, q * 3, 1, 5) - 0.5) < 0 ? 'moss' : undefined));

/** Painting on the fur follows the hairs, so every edge is ragged. */
const peltRag = (x, y, z) => 0.05 * (noise(x * 14, y * 6, z * 6, 4) - 0.5) + 0.03 * (noise(x * 25, y * 25, z * 25, 2) - 0.5);
const pelttemplar = { paints: { cross: '#dc2430', shade: '#8c8a8a' }, mark(x, y, z) {
  const r = peltRag(x, y, z);
  if (z > 0.86) { if (min(rect(x, y - 0.04, 0.14, 0.56), rect(x, y - 0.08, 0.52, 0.14)) + r * 1.4 < 0) return 'cross'; if (max(abs(x), abs(y - 0.03)) > 0.68 + r * 3) return 'shade'; }
  else if (z > 0.74 + 3 * r && noise(x * 9, y * 9, z * 4, 3) > 0.45) return 'shade';
} };
const peltteutonic = { paints: { ink: '#1c1a1e', lilac: { c: '#c4bcd4', clear: 0.3 } }, mark(x, y, z) {
  const r = peltRag(x, y, z);
  if (z > 0.88) { if (min(rect(x, y - 0.04, 0.055, 0.44), rect(x, y - 0.06, 0.4, 0.055)) + r < 0) return 'ink'; }
  const a = abs(x) > abs(y - 0.03) ? y : x, e = max(abs(x), abs(y - 0.03)) + 0.27 * z, k = abs(a) - 0.66;
  if (abs(z - 0.9) < 0.07 + 1.6 * r && e > 0.93) return 'ink';
  if (z < 0.9 && (abs(abs(a) - 0.98 + 0.27 * z) < 0.05 + r || min(rect(abs(a) - 0.32, z - 0.66, 0.035, 0.14), rect(abs(a) - 0.32, z - 0.68, 0.13, 0.035)) + r < 0)) return 'ink';
  if (z < 0.86 && abs(x) > abs(y)) return 'lilac';
} };
const PELT_WOUNDS = [-0.42, 0.34, 0.08, 0.42, -0.08, 0.02, 0.4, 0.1, -0.5, -0.25, 0.3, -0.42, -0.44, -1.22, -0.02, -1.26, 0.42, -1.18];
const peltwounds = canvas({ red: '#d8381c' }, (x, w) => { for (let i = 0; i < PELT_WOUNDS.length; i += 2) if (line(x, w, PELT_WOUNDS[i], PELT_WOUNDS[i + 1] + 0.1, PELT_WOUNDS[i] + 0.04, PELT_WOUNDS[i + 1] - 0.1, 0.06) + 0.08 * (noise(x * 22, w * 9, 1, 3) - 0.5) < 0) return 'red'; });
const heartShape = (x, w, r) => { const a = abs(x) / r, b = w / r; return min(hypot(a - 0.47, b - 0.3) - 0.5, max(a * 0.74 - b * 0.67 - 0.72, b - 0.35, a - 0.9)) * r; };
const peltheart = { paints: { white: '#f8f4f4' }, mark(x, y, z) { return z > 0.86 && heartShape(x, y - 0.06, 0.44) + peltRag(x, y, z) < 0 ? 'white' : undefined; } };

const bigheadmutant = face({ pink: '#e468d4', dot: '#a8a6ac' }, (x, v, ax, m) => {
  if (m === 'eye') return (x < 0 ? v < 0.1 : v > 0.1) ? 'pink' : undefined;
  if (m === 'body' && v > 0.3 && min(hypot(ax - 0.2, v - 0.46), hypot(ax - 0.55, v - 0.43), hypot(ax - 0.8, v - 0.36)) < 0.045) return 'dot';
});
const BIGHEAD_DRIPS = [-0.8, 0.12, -0.62, 0.26, -0.5, 0.1, -0.36, 0.2, -0.16, 0.12, 0.14, 0.18, 0.3, 0.08, 0.46, 0.24, 0.62, 0.14, 0.78, 0.28];
const bigheadgore = face({ blood: '#d41c54' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (v > 0.44) return 'blood';
  for (let i = 0; i < BIGHEAD_DRIPS.length; i += 2) if (line(x, v, BIGHEAD_DRIPS[i], 0.5, BIGHEAD_DRIPS[i], 0.48 - BIGHEAD_DRIPS[i + 1], 0.036) < 0) return 'blood';
  if (min(line(ax, v, 0.33, -0.1, 0.32, -0.17, 0.035), line(ax, v, 0.45, -0.1, 0.46, -0.24, 0.035), line(ax, v, 0.32, -0.1, 0.46, -0.1, 0.03)) < 0) return 'blood';
});
const bigheadtinsel = face({ blue: '#24409c' }, (x, v, ax, m) => { if (m === 'body' && min(stroke(ax, v, [0.55, 0.0, 0.74, -0.18, 0.72, -0.7], 0.032), line(ax, v, 0.42, 0.3, 0.44, 0.6, 0.032)) < 0) return 'blue'; });

const oakskull = face({ bone: '#dcc8bc' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const e = noise(x * 6, v * 6, 2, 5) * 0.06, o = disc(ax - 0.38, v - 0.12, 0.42, 0.42) + e;
  if (o < 0 && !(ax < 0.12 && v < -0.02 && v > -0.24)) return 'bone';
  if (max(ax - 0.62, abs(v + 0.3) - 0.14) + e < 0 && !(ax < 0.13 && v > -0.3)) return 'bone';
  const u = abs(x * 5.4 - round(x * 5.4)); if (ax < 0.55 && v < -0.36 && v > -0.74 && abs(v + 0.55) > 0.03 && u < 0.36) return 'bone';
});

const gluttonpoyo = { paints: { foot: { c: '#f43c4c', clear: 0.3 }, blush: '#e85890', star: '#f0c044' }, mark(x, y, z, m) {
  if (m === 'moss') return abs(x) > 0.38 && y < 0 && z > 0.8 ? 'foot' : undefined;
  if (m === 'body') { if (hypot(abs(x) - 0.52, z - 1.36, y + 0.38) < 0.075) return 'blush'; if (hypot(x - 0.1, y + 0.18, z - 1.86) < 0.1) return 'star'; }
} };

/** Round drops strewn through the resin, one to a cell at most. */
const avoDrops = (names, k, share, seed) => (x, y, z) => { const u = x * k, v = y * k, w = z * k, i = floor(u), j = floor(v), l = floor(w), h = (s) => { const t = sin(i * 127.1 + j * 311.7 + l * 74.7 + s * 53.3 + seed) * 43758.5; return t - floor(t); }; return h(1) < share && hypot(u - i - 0.5, v - j - 0.5, w - l - 0.5) < 0.2 + 0.3 * h(2) ? names[floor(h(3) * names.length)] : undefined; };
const inkSpeck = avoDrops(['violet', 'violet', 'red', 'pink'], 5, 0.4, 5);
const huxleyink = { paints: { violet: '#5c28b4', red: '#e0401c', pink: '#f07c94', dot: '#a03c84' }, mark(x, y, z, m) { if (m === 'body') return inkSpeck(x, y, z); if (m === 'heart' && noise(x * 13, y * 13, z * 13, 3) > 0.7) return 'dot'; } };
const huxleycup = { paints: { cup: '#5c2a1c', steam: '#6c3828' }, mark(x, y, z, m) {
  if (N(y, z) < 0.3 || (m !== 'heart' && m !== 'body')) return;
  const w = V(y, z) + 0.36;
  if (max(abs(x) - 0.24, w - 0.1, -0.2 - w + 2.4 * x * x) < 0 || abs(hypot(x - 0.27, w + 0.02) - 0.085) < 0.032) return 'cup';
  if (w > 0.13 && w < 0.36 && abs(abs(x - 0.03 * sin(w * 24)) - 0.1) < 0.03) return 'steam';
} };

const petriDots = avoDrops(['sky', 'mint', 'sky'], 3.4, 0.9, 9), petriFine = avoDrops(['mint', 'sky', 'pale'], 11, 0.3, 4);
const lilithpetri = { paints: { sky: '#4c9ce0', mint: '#5cd0ac', pale: '#b8c4d0' }, mark(x, y, z, m) { if (m === 'body') return (z > 1.3 ? petriDots(x, y, z) : undefined) ?? petriFine(x, y, z); } };

const insiderhearts = { paints: { heart: '#d83c74', rose: { c: '#f49ca4', clear: 0.4 }, pale: { c: '#f8dcdc', clear: 0.3 } }, mark(x, y, z, m) {
  if (m === 'lid' && z > 0.95 && min(heartShape(x + 0.5, y - 0.44, 0.11), heartShape(x + 0.24, y - 0.44, 0.11)) < 0) return 'heart';
  if (m === 'body' && z < 0.95) { const a = abs(x) > abs(y) ? y : x; if (min(disc(a + 0.34, z - 0.34, 0.2, 0.16), disc(a + 0.56, z - 0.14, 0.09, 0.08), disc(a - 0.5, z - 0.2, 0.12, 0.1)) < 0) return 'rose'; if (disc(a - 0.2, z - 0.52, 0.28, 0.2) < 0) return 'pale'; }
} };
const insiderbuzz = { paints: { red: '#c42c20', green: '#1c8c2c', blue: '#2c44a0', plum: '#7c5484' }, mark(x, y, z, m) {
  if (m === 'lid' && z > 0.95) { if (hypot(x + 0.46, y - 0.62) < 0.07) return 'red'; if (hypot(x + 0.45, y - 0.46) < 0.07) return 'green'; if (hypot(x + 0.44, y - 0.3) < 0.07) return 'blue'; }
  if (m === 'body' && y < -0.7 && abs(z - 0.82) < 0.04) return 'plum';
} };
const insidercow = { paints: { black: '#26221f', red: '#b4281c' }, mark(x, y, z, m) {
  if (m === 'lid') { if (min(disc(x + 0.4, y - 0.36, 0.2, 0.13), disc(x + 0.56, y - 0.66, 0.16, 0.12), disc(x - 0.42, y - 0.6, 0.2, 0.18), disc(x - 0.6, y - 0.34, 0.16, 0.12)) + 0.08 * (noise(x * 6, y * 6, z * 3, 2) - 0.5) < 0) return 'black'; }
  if (m === 'lip' && noise(x * 3.4 + 1, 1, z * 2, 7) > 0.52) return 'black';
  if (m === 'body' && y < -0.7 && abs(z - 0.83) < 0.04) return 'red';
} };
const insiderdrip = { paints: { grey: '#8c5478' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const a = abs(x) > abs(y) ? y : x, t = a * 3.1 + 0.4, h = noise(floor(t + 0.5) * 3.7, 4, 1, 3);
  if (z > 0.8 - 0.42 * h * max(0, 1 - 5 * (t - round(t)) ** 2)) return 'grey';
} };
const insiderstripe = { paints: { blue: '#2c74c0' }, mark(x, y, z, m) { if (m === 'wrap' && x > 0.1 && y + 0.65 + 0.34 * (1.06 - z) > 0.65) return 'blue'; } };

const snoopspot = { paints: { pale: '#e4e0ea' }, mark(x, y, z, m) { if (m === 'lid' && z > 1 && disc(x - 0.34, y - 0.44, 0.15, 0.11) < 0) return 'pale'; } };
const snoopcross = { paints: { white: '#eef4ec' }, mark(x, y, z, m) { if (m === 'lid' && z > 1 && min(line(x, y, -0.02, 0.58, 0.04, -0.12, 0.035), line(x, y, -0.18, 0.06, 0.24, 0.1, 0.035)) < 0) return 'white'; } };
const snoopmask = { paints: { white: '#f0eeea', ink: '#1c1a1e', mauve: '#b484a4', red: '#a4241c', tooth: '#e8e4dc' }, mark(x, y, z, m) {
  const ax = abs(x);
  if (m === 'lid' && z > 1 && rect(x, y - 0.2, 0.48, 0.42, 0.08) < 0) {
    if (min(disc(ax - 0.27, y - 0.26, 0.12, 0.06), disc(x, y - 0.06, 0.06, 0.07), line(ax, y, 0.18, 0.15, 0.34, 0.15, 0.018), line(ax, y, 0, -0.06, 0.05, -0.06, 0.02)) < 0) return 'ink';
    return min(disc(ax - 0.27, y - 0.45, 0.035, 0.09), disc(ax - 0.27, y - 0.04, 0.035, 0.1)) < 0 ? 'mauve' : 'white';
  }
  if (m === 'body' && y < -0.7 && disc(x, z - 0.3, 0.62, 0.22) < 0) {
    const u = x * 6.5, f = abs(u - round(u)); return f < 0.36 && min(abs(z - 0.4 + 0.16 * x * x), abs(z - 0.18 - 0.16 * x * x)) < 0.042 ? 'tooth' : 'red';
  }
} };
const snoopcrown = { paints: { white: '#f0e8e0', drip: '#e4dccc' }, mark(x, y, z, m) {
  if (m === 'lid' && z > 1 && min(stroke(x, y, [0.08, 0.0, 0.05, 0.4, 0.2, 0.24, 0.3, 0.44, 0.4, 0.22, 0.56, 0.36, 0.5, 0.02, 0.08, 0.0], 0.032), line(x, y, 0.2, -0.1, 0.38, -0.09, 0.03)) < 0) return 'white';
} };

const splitcross = { paints: { white: '#efe6ec', dot: '#eee8f0' }, mark(x, y, z, m) { if (z < 1) return; if (m === 'slab' && min(line(x, y, 0.44, 0.34, 0.5, -0.5, 0.034), line(x, y, 0.32, -0.3, 0.64, -0.26, 0.034)) < 0) return 'white'; if (m === 'body' && disc(x + 0.42, y - 0.54, 0.1, 0.1) < 0) return 'dot'; } };
const splitheart = { paints: { white: '#f4f2ec' }, mark(x, y, z, m) { if (z < 1) return; if (m === 'slab' && heartShape(x - 0.5, y + 0.12, 0.15) < 0) return 'white'; if (m === 'body' && min(line(x, y, -0.46, 0.36, -0.44, 0.56, 0.045), line(x, y, -0.28, 0.36, -0.26, 0.56, 0.045)) < 0) return 'white'; } };
const splitmask = { paints: { white: '#f2f0ec', ink: '#1c1a1e', mauve: '#a46c9c', red: '#8c1c14', tooth: '#e0d8d0' }, mark(x, y, z, m) {
  if (m === 'slab' && z > 1) {
    const p = x - 0.46, a = abs(p), w = y + 0.14;
    if (disc(p, w, 0.23, 0.36) < 0) return min(disc(a - 0.11, w - 0.08, 0.07, 0.035), disc(p, w + 0.2, 0.05, 0.05), line(a, w, 0.06, 0.01, 0.15, 0.01, 0.014)) < 0 ? 'ink' : min(disc(a - 0.11, w - 0.2, 0.03, 0.07), disc(a - 0.11, w + 0.09, 0.025, 0.07)) < 0 ? 'mauve' : 'white';
  }
  if ((m === 'base' || m === 'lip') && y < -0.6 && x < 0.1 && disc(x + 0.4, z - 0.42, 0.46, 0.26) < 0) { const u = x * 7, f = abs(u - round(u)); return f < 0.36 && min(abs(z - 0.54), abs(z - 0.3)) < 0.045 ? 'tooth' : 'red'; }
} };
const splitalert = { paints: { red: '#c43428', dark: '#a82420' }, mark(x, y, z, m) { if (m === 'body' && z > 1 && min(line(x, y, -0.36, 0.62, -0.4, 0.04, 0.034), line(x, y, -0.52, 0.18, -0.24, 0.2, 0.03)) < 0) return 'red'; if (m === 'slab' && x > 0.78 - 0.16 * noise(3, y * 4, 1, 5)) return 'dark'; } };
const splitbolt = { paints: { pink: '#f43ca8', white: '#f0ecf8' }, mark(x, y, z, m) { if (z < 1) return; if (m === 'slab' && stroke(x, y, [0.6, 0.12, 0.34, -0.3, 0.52, -0.3, 0.3, -0.56, 0.46, -0.56, 0.36, -0.8], 0.036) < 0) return 'pink'; if (m === 'body' && disc(x + 0.36, y - 0.54, 0.1, 0.1) < 0) return 'white'; } };

const nexxneon = { paints: { sky: '#7cd0dc', lime: '#bce858', tan: '#5c3c34' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'rim' && x + 0.1 < 0.0 + 0.16 * v) return 'sky';
  if (m === 'whisker' && v > 0.02 + (x > 0 ? -0.12 : 0.06)) return 'lime';
} };

// --- DELLA KEY: 9. Global warming [END] ------------------------------------------------------------
// The drowned city behind the glass: each sheet is drawn once for the front and once for the right side.

// Light comes through the block from behind.
const drownedLit = (c) => ({ c, clear: 0.7 });
const drownedWord = (word, u, z) => {
  const k = word.length > 5 ? 0.17 : 0.2, a = -0.725 * word.length * k + 0.22 * k;
  for (let i = 0; i < word.length; i++) if (stroke((u - a - i * k * 1.45) / k, (z - 0.31) / 0.16, LETTER[word[i]], 0.24) < 0) return true;
  return false;
};
// The surface seen from above: long streaks of light with dark water between them.
const drownedWater = (x, y) => {
  const q = y * 0.88 - x * 0.46, s = sin(q * 22 + 13 * noise(x * 2.2, y * 2.2, 5, 9)), k = noise(x * 6, y * 6, 3, 6);
  return s > 1.15 - 0.75 * k ? 'foam' : s > 0.2 && k < 0.42 ? 'wave' : s < 0 && noise(x * 5, y * 5, 8, 6) > 0.64 ? 'weed' : undefined;
};
const drownedTree = (u, z, a, b, r) => hypot(u - a, z - b) < r * (0.75 + 0.5 * noise(u * 14, z * 14, 1, 3));

const drownedParis = (u, z, side) => {
  // Trees first, then the arch, the glass pyramid and the long museum, the tower behind them all.
  if (drownedTree(u, z, side ? -0.72 : 0.12, 1.0, 0.13) || drownedTree(u, z, side ? 0.9 : 0.86, 0.95, 0.11)) return 'tree';
  const p = side ? -0.1 : 0.56, h = side ? 1.58 : 1.42, w = side ? 0.62 : 0.4;
  if (!side) {
    const a = abs(u + 0.36);
    if (a < 0.31 && z < 1.4) return a < 0.13 && z < 1.12 - a * a * 3 ? 'dusk' : z > 1.3 || abs(z - 1.2) < 0.02 ? 'pale' : a > 0.24 ? 'shade' : 'stone';
    if (u > 0.2 && u < 0.92 && z < 1.03) return abs(sin(u * 26)) > 0.75 ? 'shade' : 'stone';
  }
  const t = (h - z) / (h - 0.88);
  if (t > 0 && abs(u - p) < w * t) return abs(abs(u - p) - w * t) < 0.05 || abs(sin((u - p) * 17 + z * 17)) < 0.25 || abs(sin((u - p) * 17 - z * 17)) < 0.25 ? 'pale' : 'shade';
  const e = abs(u - (side ? 0.32 : -0.1)), top = 1.86 - z;
  if (top > 0 && e < 0.028 + 0.2 * (top / 1.0) ** 2.2 && !(z < 1.12 && e < 0.09)) return 'tower';
  if (abs(z - 1.38) < 0.03 && e < 0.12) return 'tower';
  if (!side && u < -0.76 && z < 1.35 - 0.1 * (floor(u * 9) & 1)) return 'dusk';
  return side && z < 1.0 + 0.1 * noise(u * 6, 1, 1, 2) ? 'shade' : undefined;
};
const drownedParisCap = (tower) => ({
  paints: { gold: drownedLit('#f4da78'), foam: '#eef6fa', wave: '#4a7c9c', weed: '#486a2c', tree: drownedLit('#4aa336'), stone: drownedLit('#b8c2d0'), shade: drownedLit('#7886a0'), pale: drownedLit('#eef1f6'), dusk: drownedLit('#2c3a5c'), tower: drownedLit(tower) },
  mark(x, y, z, m) {
    if (m === 'water') return drownedWater(x, y);
    if (m === 'body') return y < 0.3 * z - 0.83 && drownedWord('FRANCE', x, z) ? 'gold' : undefined;
    return y < 0.3 * z - 0.83 ? drownedParis(x * 1.05, z + 0.33, false) : x > 0.86 ? drownedParis(y * 1.05, z + 0.33, true) : undefined;
  },
});
const drownedparis = drownedParisCap('#7c6c26'), drownedparisgreen = drownedParisCap('#3d7f36'), drownedparisred = drownedParisCap('#a3262f'), drownedparisblue = drownedParisCap('#2f4fb4');

const drownedKyoto = (u, z, side) => {
  if (!side) {
    // A red gate on the right, blossom on the left, a stone garden in front of the pagoda.
    const g = u - 0.42, a = abs(g);
    if (a < 0.36 && abs(z - 1.36 - 0.25 * g * g) < 0.05) return 'gate';
    if (a < 0.3 && abs(z - 1.2) < 0.03) return 'gate';
    if (abs(a - 0.22) < 0.045 && z < 1.34) return 'gate';
    if (drownedTree(u, z, -0.76, 1.3, 0.2) || drownedTree(u, z, 0.86, 1.2, 0.13)) return 'bloom';
    if (abs(u + 0.76) < 0.035 && z < 1.2) return 'dusk';
    if (drownedTree(u, z, 0.05, 0.96, 0.12) || drownedTree(u, z, 0.62, 0.93, 0.1)) return 'tree';
    if (hypot((u + 0.4) / 0.27, (z - 1.0) / 0.14) < 1) return hypot(abs(u + 0.4) - 0.1, z - 1.03) < 0.05 ? 'gate' : z > 1.03 ? 'pale' : 'stone';
  } else if (drownedTree(u, z, -0.8, 1.05, 0.17)) return 'bloom';
  else if (abs(u - 0.45) < 0.16 && z < 1.4) return z > 1.26 ? 'gold' : 'pale';
  // Pagoda: five roofs, each wider than the one above it.
  const c = side ? -0.3 : -0.22, k = (z - 0.86) / 0.2, i = floor(k), f = k - i, e = abs(u - c);
  if (i < 5 && e < (0.5 - 0.075 * i) * (f > 0.45 ? 1.15 - f * 0.75 : 0.62)) return f > 0.45 && f < 0.62 ? 'eave' : f > 0.45 ? 'roof' : 'wall';
  if (e < 0.02) return 'roof';
  return noise(u * 5, z * 5, side ? 4 : 2, 7) > 0.62 ? 'roof' : undefined;
};
const drownedkyoto = {
  paints: { gold: drownedLit('#ecc850'), foam: '#e8f6ea', wave: '#2f9a5a', weed: '#963432', tree: drownedLit('#4aa336'), stone: drownedLit('#a9b4b0'), pale: drownedLit('#eceeea'), dusk: drownedLit('#4a3230'), gate: drownedLit('#c8242c'), bloom: drownedLit('#f29aa4'), roof: drownedLit('#2fa274'), eave: drownedLit('#d8c468'), wall: drownedLit('#1d7458') },
  mark(x, y, z, m) {
    if (m === 'water') return drownedWater(x, y);
    if (m === 'body') return y < 0.3 * z - 0.83 && drownedWord('JAPAN', x, z) ? 'gold' : undefined;
    return y < 0.3 * z - 0.83 ? drownedKyoto(x * 1.05, z + 0.33, false) : x > 0.86 ? drownedKyoto(y * 1.05, z + 0.33, true) : undefined;
  },
};

// --- Ritual Master: Bird Watcher (Un-encapsulated) -------------------------------------------------
// The Heron is painted by hand: blue brow, yellow mask, red tip, blue dabs on a white breast, and pupils.

const heronpaint = face({ sky: '#2f9fc0', tip: '#b01f34', dab: '#38b2c0', pupil: '#17151a', lash: '#8c1f44' }, (x, v, ax, m) => {
  if (m === 'mask' || m === 'beak') return v > 0.42 + 0.12 * ax - (ax < 0.14 ? 0.18 : 0) ? 'sky' : v < -0.68 && ax < 0.2 ? 'tip' : undefined;
  if (m === 'eye') return hypot(ax - 0.47, v - 0.41) < 0.075 ? 'pupil' : undefined;
  if (m === 'body' || m === 'fold') return v > 0.5 ? 'sky' : v < -0.45 && min(rect(ax - 0.86, v + 0.62, 0.05, 0.12), rect(ax - 0.52, v + 0.74, 0.055, 0.12), rect(ax - 0.24, v + 0.98, 0.05, 0.08), rect(ax - 0.68, v + 1.02, 0.05, 0.08)) < 0 ? 'dab' : undefined;
}, -0.2);

// --- Doohickeys: Kamenzu ---------------------------------------------------------------------------
// What was painted on the masks: a mouth, a symbol, numbers, a goalkeeper's holes and stripes.

const kamenzuEye = (ax, v, r) => hypot(ax - 0.32, v - 0.06) < r;
const kamenzushy = face({ ink: '#1c1a1e' }, (x, v, ax, m) => (m === 'mask' && disc(x, v + 0.22, 0.13, 0.12) < 0 ? 'ink' : undefined));
const kamenzuatom = face({ ink: '#16181f' }, (x, v, ax, m) => {
  if (m === 'mask' || m === 'rim') { const r = hypot(x, v - 0.46); if (abs(r - 0.24) < 0.04 || r < 0.07 || hypot(x, v - 0.72) < 0.055) return 'ink'; if (kamenzuEye(ax, v, 0.2)) return 'ink'; }
});
const KAMENZU420 = [[-0.27, 0.62, -0.42, 0.42, -0.18, 0.42, -0.27, 0.42, -0.24, 0.62, -0.24, 0.3], [-0.09, 0.58, 0.0, 0.64, 0.08, 0.56, -0.08, 0.34, 0.1, 0.34], [0.22, 0.58, 0.32, 0.64, 0.41, 0.56, 0.38, 0.38, 0.28, 0.33, 0.21, 0.42, 0.22, 0.58]];
const kamenzuhaze = face({ leaf: '#58d23c' }, (x, v, ax, m) => (m === 'mask' && KAMENZU420.some((p) => stroke(x, v, p, 0.042) < 0) ? 'leaf' : undefined));
const KAMENZUHOLES = [-0.5, 0.5, -0.36, 0.4, -0.5, 0.32, 0.5, 0.5, 0.36, 0.4, 0.5, 0.32, -0.16, 0.66, 0.16, 0.66, 0, 0.56, -0.5, -0.04, -0.4, -0.16, 0.5, -0.04, 0.4, -0.16, -0.12, -0.18, 0.12, -0.18, 0, -0.28, 0, -0.1];
const kamenzugoalie = face({ ink: '#1c1a1c', red: '#d0261f' }, (x, v, ax, m) => {
  if (m !== 'mask') return;
  if (poly(ax, v, [-1, 0.24, 0.05, 0.27, 0.24, 0.42, 0.2, 0.26, 0.05, 0.14, -1, 0.12]) < 0 || poly(ax, v, [0.36, -0.42, 0.5, -0.2, 0.62, -0.36, 0.5, -0.42]) < 0) return 'red';
  for (let i = 0; i < KAMENZUHOLES.length; i += 2) if (hypot(x - KAMENZUHOLES[i], v - KAMENZUHOLES[i + 1]) < 0.045) return 'ink';
});

// --- Doohickeys: Piyo ------------------------------------------------------------------------------
// Pupils: a small dot looking at the bill, a white drop in a dark eye, or a gold star.

const piyodot = face({ ink: '#1c181a' }, (x, v, ax, m) => (m === 'eye' && hypot(ax - 0.38, v + 0.03) < 0.062 ? 'ink' : undefined));
const piyodrop = face({ drop: '#efe9ee' }, (x, v, ax, m) => (m === 'eye' && min(disc(ax - 0.42, v + 0.05, 0.07, 0.075), poly(abs(ax - 0.42), v, [-1, 0.14, 0.012, 0.14, 0.06, -0.02, -1, -0.02])) < 0 ? 'drop' : undefined));
const piyostar = face({ star: '#f0dc8c' }, (x, v, ax, m) => {
  if (m !== 'eye') return;
  const p = ax - 0.42, q = v + 0.02, k = 2 * PI / 5, a = atan2(p, q), t = a - k * round(a / k), r = hypot(p, q);
  return r * (cos(t) + 1.2 * abs(sin(t))) < 0.15 ? 'star' : undefined;
});

// --- Doohickeys: MX Blanks -------------------------------------------------------------------------
// A wine stain, a top full of sprinkles, and a small green creature in a pointed hat.

const mxwine = {
  paints: { wine: { c: '#d8748c', flake: '#ffd0dc', density: 0.2 }, drop: '#cc5474' },
  mark(x, y, z) {
    const [u, w] = flat(x, y, z), k = noise(u * 2.2, w * 2.2, 1, 3);
    if (z > 0.85 && abs(x - 0.18 + 0.3 * y) < 0.2 + 0.26 * (k - 0.4)) return 'wine';
    if (z <= 0.85 && y < -0.5 && abs(x - 0.36) < 0.1 + 0.1 * (z - 0.6)) return 'wine';
    const i = floor(u * 6), j = floor(w * 6), h = noise(i * 5.7, j * 3.9, 1, 5), g = noise(i * 3.1, j * 7.3, 2, 5);
    return h > 0.6 && hypot(u * 6 - i - 0.5, w * 6 - j - 0.5) < 1.5 * (g - 0.32) ? 'drop' : undefined;
  },
};
const MXSPRINKLES = ['pink', 'gold', 'teal', 'violet', 'amber', 'green', 'white', 'red'];
const mxsprinkles = {
  paints: { pink: '#e86aa8', gold: '#e8c838', teal: '#2f9cb8', violet: '#a06ac8', amber: '#e08a4a', green: '#2f9a6a', white: '#e4dce8', red: '#c02c48' },
  mark(x, y, z, m) {
    if (m !== 'top') return undefined;
    // Two layers of short bars, each turned its own way.
    for (let l = 0; l < 2; l++) {
      const a = x * 3.3 + l * 0.5 + 9, b = y * 3.3 + l * 0.5 + 9, i = floor(a), j = floor(b), t = noise(i * 7.1, j * 5.3, l, 8) * 9, p = a - i - 0.5, q = b - j - 0.5;
      if (abs(p * cos(t) + q * sin(t)) < 0.44 && abs(q * cos(t) - p * sin(t)) < 0.18) return MXSPRINKLES[floor(noise(i * 3.7, j * 8.9, l + 4, 5) * 97) % 8];
    }
    return undefined;
  },
};
// The creature: body, long snout to the left, arm, two legs, and the hat.
const mxGlep = (x, y) => min(poly(x, y, [-0.36, 0.24, -0.08, 0.3, 0.1, 0.26, 0.16, 0.02, 0.22, -0.28, 0.2, -0.46, 0.08, -0.38, -0.06, -0.48, -0.1, -0.3, -0.02, -0.06, -0.12, 0.04, -0.3, 0.06, -0.18, 0.14]), line(x, y, -0.02, 0.0, 0.3, 0.12, 0.05));
const mxHat = (x, y) => poly(x, y, [-0.12, 0.32, 0.2, 0.27, 0.13, 0.42, 0.04, 0.62, -0.02, 0.44]);
const mxglep = {
  paints: { ink: '#14161c', skin: '#58c08c', hat: '#c49ad8', white: '#f0f0ee' },
  mark(x, y, z) {
    if (z < 0.85) return undefined;
    const p = (x - 0.02) / 1.2, q = (y - 0.02) / 1.2, g = mxGlep(p, q), h = mxHat(p, q);
    if (min(g, h) > 0.055) return undefined;
    if (disc(p, q - 0.2, 0.065, 0.05) < 0) return p < -0.02 ? 'ink' : 'white';
    return h < -0.005 ? 'hat' : g < -0.005 ? 'skin' : 'ink';
  },
};

// Lil Sap: round cheeks, and for Franky one brown brow over the right eye.
const lilsapcheeks = face({ pink: '#f59a7c' }, (x, v, ax, m) => (m === 'body' && disc(ax - 0.7, v + 0.5, 0.1, 0.11) < 0 ? 'pink' : undefined));
const lilsapbean = face({ pink: '#e8509c' }, (x, v, ax, m) => (m === 'body' && disc(ax - 0.7, v + 0.5, 0.09, 0.1) < 0 ? 'pink' : undefined));
const lilsapfranky = face({ pink: '#f4a9b4', brown: '#4a2a26' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (disc(ax - 0.7, v + 0.5, 0.1, 0.11) < 0) return 'pink';
  if (disc((x - 0.52) * 0.97 + (v - 0.4) * 0.24, (v - 0.4) * 0.97 - (x - 0.52) * 0.24, 0.19, 0.1) < 0) return 'brown';
});

// Keesacap: eyes shut in two happy arcs, a leopard's spots, and tabby stripes over the crown.
const keesakarin = face({ ink: '#17151a' }, (x, v, ax) => (stroke(ax, v, [0.33, -0.5, 0.36, -0.36, 0.45, -0.24, 0.6, -0.2], 0.035) < 0 ? 'ink' : undefined));
const KEESASPOTS = [[0.05, 0.62, 0.1], [-0.42, 0.72, 0.08], [0.4, 0.78, 0.09], [-0.12, 0.36, 0.06], [0.24, 0.32, 0.07], [0.62, 0.78, 0.07], [-0.1, 0.92, 0.08]];
const keesaspots = { paints: { ink: '#1d181a' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z);
  if (N(y, z) > 0.4 && disc((abs(x) - 0.71) * 0.95 - (v - 0.26) * 0.3, (v - 0.26) * 0.95 + (abs(x) - 0.71) * 0.3 - 0.03, 0.31, 0.37) < 0) return 'ink';
  for (const [a, b, r] of KEESASPOTS) if (disc(x - a, v - b, r * 1.25, r) < 0) return 'ink';
  if (abs(x) > 0.7 && min(hypot(y + 0.1, z - 0.72) - 0.1, hypot(y - 0.35, z - 0.5) - 0.12, hypot(y + 0.45, z - 0.3) - 0.09, hypot(y - 0.65, z - 0.85) - 0.09) < 0) return 'ink';
} };
const keesasilver = face({ silver: '#b9bcc4', grey: '#7c7f88' }, (x, v, ax, m, a, b, c) => {
  if (m !== 'body') return;
  const w = 0.1 * noise(x * 6, v * 4, 1, 8);
  if (v < 0 && abs(disc(ax - 0.52, v + 0.46, 0.36, 0.34)) < 0.05 && noise(x * 5, v * 5, 2, 17) > 0.46) return ax < 0.5 ? 'silver' : 'grey';
  if (disc(x, v - 0.1, 0.1 + w, 0.36) < 0 || (v < -0.62 && ax < 0.34)) return 'silver';
  if (noise(x * 3, v * 2.2, c * 2, 5) > 0.62) return 'grey';
}, -9);
const keesatabby = face({ dark: '#2b201f' }, (x, v, ax, m) => {
  if (m !== 'body' || v < -0.12) return;
  const w = 0.045 + 0.03 * sin(v * 9 + 1);
  if (abs(ax - 0.12 - 0.05 * v) < w || (v > 0.05 && abs(ax - 0.36 - 0.1 * v) < w * 0.9) || abs(x) < 0.03 * (v > 0.3)) return 'dark';
}, -9);

// Brain: sore, pink skin that runs past the eyes.
const brainsore = face({ sore: '#ef8f9a', yolk: '#efe2a0' }, (x, v, ax, m) => {
  if (m === 'body' && disc(ax - 0.5, v + 0.08, 0.4, 0.2) < 0) return ax < 0.2 ? 'yolk' : 'sore';
}, 0.2);

// KeyForge Blanks: thin gold swirls, grit, dark pools, and a few blue veins like those in a cheese.
const keyforgesand = { paints: { gold: { c: '#c89a4c', metal: true } }, mark(x, y, z) {
  const [u, w] = flat(x, y, z), b = 0.3 * noise(u * 2.6 + 4, w * 2.6, 2, 5), a = noise(u * 1.5, w * 2.2, 1, 21) + b, c = noise(u * 2.4, w * 1.4, 4, 13) + b;
  return abs(a - 0.62) < 0.016 || abs(c - 0.74) < 0.013 ? 'gold' : undefined;
} };
const keyforgegrit = speck(['red', 'blue'], 8, 0.34, 11), keyforgegrime = speck(['dark'], 9, 0.42, 5);
const keyforgeregolith = { paints: { red: '#e0605c', blue: '#3c60b8', dark: '#4a3238' }, mark(x, y, z) {
  if (z > 0.95) return hypot(x - 0.1, y - 0.1) < 0.55 ? keyforgegrit(x, y, z) : undefined;
  return z < 0.5 ? keyforgegrime(x, y, z) : keyforgegrit(x, y, z);
} };
const keyforgepoison = { paints: { pool: '#26202c' }, mark(x, y, z) {
  const [u, w] = flat(x, y, z), k = noise(u * 2.4 + 2, w * 2.4, 3, 9) - 0.5;
  return z > 0.95 ? (disc(x - 0.42, y - 0.42, 0.4, 0.5) + 0.3 * k < 0 ? 'pool' : undefined) : z + 0.9 * k < 0.62 ? 'pool' : undefined;
} };
const keyforgestilton = { paints: { vein: '#5a6cac', haze: '#b0b8d4' }, mark(x, y, z) {
  const [u, w] = flat(x, y, z), k = noise(u * 5, w * 5, 1, 33) - 0.5, d = z > 0.95 ? min(disc(x - 0.02, y + 0.06, 0.15, 0.11), line(x, y, 0.1, -0.16, 0.6, -0.3, 0.02), line(x, y, 0.3, 0.2, 0.56, 0.38, 0.015)) : min(line(u, w, 0.1, 0.5, 0.3, 0.3, 0.02), line(u, w, 5.0, 0.72, 5.4, 0.5, 0.02));
  return d + 0.12 * k < 0 ? 'vein' : d + 0.2 * k < 0.07 ? 'haze' : undefined;
} };

// SMOrca: black hair that comes down on both sides of the nose.
const smorcahair = face({ hair: '#1d1a20' }, (x, v, ax, m) => (m === 'body' && v > 0.26 + 0.42 * max(0, 1 - 2.6 * x * x) ? 'hair' : undefined), -9);

// Layers poured one over the other: a U of colors on the top, bands round the foot.
const fncoloru = {
  paints: { wine: '#a42c40', pink: '#ee52a4', teal: '#78a8ac', orange: '#f27a24', plum: '#a83c80' },
  mark(x, y, z) {
    if (z < 0.5) return;
    if (z < 0.6 + 0.03 * sin(x * 4 + y * 3)) return 'plum';
    if (z < 0.84 || y < -0.42) return 'orange';
    const u = max(abs(x) - 0.3, -0.02 - y + 0.7 * x * x);
    if (u < 0) return abs(x - 0.06) < 0.1 && y > 0.3 ? 'pink' : 'wine';
    return u < 0.17 ? 'pink' : u < 0.3 ? 'teal' : 'orange';
  },
};
const fnslushy = {
  paints: { lime: '#cdea34', moss: '#adb878', yolk: '#f4c838' },
  mark(x, y, z) {
    const drip = 0.72 - (x > 0.5 ? 0.22 * noise(y * 5, 1, 1, 3) : 0.04 * noise(x * 4, y * 4, 1, 5));
    if (z < drip) return;
    if (z < 0.86 || y < -0.5) return z < drip + 0.09 ? 'yolk' : 'moss';
    const u = max(abs(x) - 0.42, -0.1 - y + 0.8 * x * x);
    return u < 0 ? (y > 0.5 && x > 0 ? 'yolk' : 'lime') : y > 0.55 ? 'yolk' : 'moss';
  },
};
const fnsquinch = {
  paints: { lime: '#c8d468', plum: '#7c4890', sky: '#a4c4cc', rust: '#a4442c' },
  mark(x, y, z) {
    const w = 0.03 * sin(x * 5 + y * 4);
    if (z < 0.44 + w) return;
    if (z < 0.66 + w) return 'lime';
    if (z < 0.72 + 1.6 * w) return 'plum';
    if (z < 0.84 || y < -0.42) return 'sky';
    const u = max(abs(x) - 0.38, -0.06 - y + 0.9 * x * x + 2 * w);
    if (u < 0) return rect(x - 0.12, y - 0.46, 0.13, 0.08) < 0 ? 'rust' : 'lime';
    return u < 0.2 ? 'plum' : 'sky';
  },
};

// A lollipop swirl lying in the mouth.
const qutyswirl = face({ swirl: '#d81c74', pale: '#fcc0d4' }, (x, v) => {
  const p = x / 0.34, q = (v + 0.76) / 0.19, r = hypot(p, q);
  if (r > 1) return;
  const t = r * 1.7 - atan2(q, p) / (2 * PI);
  return r > 0.86 || t - floor(t) < 0.42 ? 'swirl' : 'pale';
});

// Marks on the beast's mask.
const starlove = face({ tip: '#a81c2c' }, (x, v, ax, m) => (m === 'fang' && v < -0.36 ? 'tip' : undefined));
const starnoface = face({ violet: '#8a48b4' }, (x, v, ax, m) => (m === 'mask' && ax > 0.26 && ax < 0.44 && (v > 0.36 || (v < 0.1 && v > -0.06)) && line(ax, v, 0.32, 0.56, 0.38, -0.1, 0.05) < 0 ? 'violet' : undefined));
const startotoro = face({ ink: '#1c1c22' }, (x, v, ax, m) => {
  if (m === 'eye') return disc(ax - 0.31, v - 0.2, 0.045, 0.06) < 0 ? 'ink' : undefined;
  if (m !== 'mask' && m !== 'body') return;
  for (const b of [0.04, -0.06, -0.16]) if (line(ax, v, 0.2, b, 0.33, b + 0.03, 0.024) < 0) return 'ink';
});
const starremix = face({ blue: '#2484d0' }, (x, v, ax, m) => (m === 'mask' && min(line(ax, v, 0.16, 0.06, 0.4, -0.16, 0.036), line(ax, v, 0.38, 0.08, 0.2, -0.2, 0.036)) < 0 ? 'blue' : undefined));

// The lower lip of the wolf left white over a dark chin.
const awoogaharvest = { paints: { white: '#ecebea' }, mark(x, y, z, m) { return m === 'jaw' && z > 0.52 - 0.3 * x * x ? 'white' : undefined; } };

const badtripstripes = { paints: { blood: '#6c1a24' }, mark(x, y, z, m) { return m === 'body' && abs(x) > 0.66 && sin(y * 7.4 + 0.8 + 0.5 * sin(z * 5)) > 0.15 ? 'blood' : undefined; } };
const badtripjason = { paints: { red: '#d8301c' }, mark(x, y, z, m) { return (m === 'ball' && hypot(x - (x > 0 ? 0.52 : -0.5), y + 0.27, 1.4 * (z - 1.36)) < (x > 0 ? 0.13 : 0.09)) || (m === 'rim' && y > 0.36 && abs(x) < 0.2 - 0.2 * (0.6 - y)) ? 'red' : undefined; } };

const yamatips = face({ red: '#e0281c' }, (x, v, ax, m) => (m === 'tusk' && v > -0.15 ? 'red' : undefined));
const yamalilith = {
  paints: { stripe: '#5444a4', blood: '#a81c20', white: '#eceaea' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'horn' && v > 0.84 && abs(x) < 0.92 && sin(v * 26) > 0.3) return 'stripe';
    if (m === 'tusk' && v < -0.28 && noise(x * 9, v * 9, 1, 4) > 0.45) return 'blood';
    if (m === 'squint' && abs(v - 0.13 + 0.05 * (x - 0.45)) < 0.04) return 'white';
  },
};
const yamacross = face({ red: '#e0303c' }, (x, v, ax, m) => (m === 'eye' && max(abs(x + 0.47), abs(v - 0.08)) < 0.17 && min(abs(x + 0.47), abs(v - 0.08)) < 0.05 ? 'red' : undefined));
const yamapatina = { paints: { teal: '#3cb4c4' }, mark(x, y, z, m) { return m === 'body' && noise(x * 9, y * 9, z * 9, 6) > 0.7 ? 'teal' : undefined; } };

/** The same long feathers as on the bird itself: 1 on a ridge, -1 between two. */
const ravenlocks = (x, y, z) => { const r = hypot(x - 0.05, y - 0.62, z - 1.6); return sin(atan2(x - 0.05, 0.62 - y) * (r < 0.75 ? 16 : 28) + 3 * noise(x * 2, y * 2, z * 2, 4) + 1.6 * floor(r * 4)); };
const ravenfeather = {
  paints: { pale: '#dfe2e4', dark: '#2a2b30', grey: '#a8aeb6' },
  mark(x, y, z, m) {
    const k = ravenlocks(x, y, z);
    if (m === 'head' || m === 'bib') return k > (m === 'bib' ? 0.1 : 0.55) && 0.82 * y + 0.51 * z < 1.02 ? 'pale' : undefined;
    if (m === 'body') return k < -0.55 ? 'dark' : undefined;
    if (m === 'wing') return noise(x * 6, y * 6, z * 6, 5) > 0.55 ? 'grey' : undefined;
  },
};
const ravensatan = {
  paints: { red: '#c82434', black: '#232126', white: '#eee2e0' },
  mark(x, y, z, m) {
    const s = 0.82 * y + 0.51 * z;
    if (m === 'head' && (s > 1.28 || hypot(x - 0.19, y - 0.24, z - 1.76) < 0.17)) return 'red';
    if ((m === 'head' || m === 'bib') && line(x, s, 0.13, 1.0, 0.04, 0.4, 0.045) < 0) return 'black';
    if (m === 'body' && x > 0.12 + 0.1 * ravenlocks(x, y, z)) return 'white';
  },
};
const ravenhuginn = {
  paints: { black: '#1f1e22' },
  mark(x, y, z, m) {
    const s = 0.82 * y + 0.51 * z;
    if (m === 'head' || m === 'bib') return min(disc(x - 0.16, s - 1.06, 0.13, 0.12), line(x, s, 0.14, 1.02, 0.05, 0.7, 0.04)) < 0 ? 'black' : undefined;
    if (m === 'body') return min(line(x, s, -0.16, -0.02, -0.16, -0.42, 0.045), line(x, s, -0.3, -0.31, -0.02, -0.31, 0.045)) < 0 ? 'black' : undefined;
  },
};
const ravenpatina = { paints: { teal: '#44b0bc' }, mark(x, y, z, m) { return (m === 'wing' || m === 'tip' || m === 'bib') && noise(x * 6, y * 6, z * 6, 8) > (m === 'wing' ? 0.56 : 0.7) ? 'teal' : undefined; } };

// What each dog wears on its chest and round its eye.
const ikichest = (x, v, m) => m === 'body' && v < -0.6 && x > -0.44 && x < 0.4;
const ikibones = face({ ink: '#1f1e22' }, (x, v, ax, m) => (ikichest(x, v, m) && min(line(x, v, -0.34, -0.72, 0.3, -1.0, 0.045), line(x, v, 0.3, -0.72, -0.3, -1.0, 0.045)) < 0 ? 'ink' : undefined));
const ikibuttons = face({ violet: '#7c5cc0', red: '#e03c34', blue: '#84d0e4', white: '#f0e8dc' }, (x, v, ax, m) => {
  if (m === 'sign' && x > 0.54) return 'red';
  if (m === 'cord') return x > 0.08 && x < 0.5 ? 'blue' : undefined;
  if (ikichest(x, v, m)) { if (disc(x + 0.12, v + 0.88, 0.085, 0.06) < 0) return 'violet'; if (disc(x - 0.16, v + 0.88, 0.085, 0.06) < 0) return 'red'; }
});
const ikizoombie = face({ ink: '#1c1b20', blood: '#d82420', lime: '#c0dc64' }, (x, v, ax, m) => {
  if (m === 'face' || m === 'eye') {
    if (min(line(x, v, -0.62, 0.36, -0.36, 0.36, 0.026), line(x, v, -0.55, 0.45, -0.5, 0.27, 0.022), line(x, v, -0.44, 0.45, -0.42, 0.27, 0.022)) < 0) return 'ink';
    if (v < -0.13 && v > -0.42 && abs(x + 0.52) < 0.18 && v > -0.27 - 0.11 * sin(x * 38)) return 'blood';
  }
  if (ikichest(x, v, m) && v > -0.94 - 0.05 * sin(x * 24)) return 'lime';
});
const ikihearts = face({ red: '#b02430', white: '#f8f0ee' }, (x, v, ax, m) => {
  if (m === 'body' && v < -0.6) for (const [a, b] of [[-0.2, -0.86], [0.06, -0.8], [0.3, -0.92], [0.02, -1.0]]) { const p = abs(x - a), q = v - b; if (min(disc(p - 0.045, q - 0.02, 0.05), poly(p, q, [0, 0.03, 0.09, 0.0, 0, -0.09])) < 0) return 'red'; }
});
const ikieva = face({ green: '#4cd878', orange: '#f49c24' }, (x, v, ax, m) => {
  if (m === 'face') { if (line(x, v, -0.66, 0.22, -0.4, 0.2, 0.05) < 0) return 'green'; if (line(x, v, -0.58, -0.2, -0.57, -0.42, 0.04) < 0) return 'orange'; }
});

const graciaimkg = face({ red: '#d8302c', green: '#58c83c', blue: '#8cd4e4', violet: '#7850b0' }, (x, v, ax, m, X, Y, z) => {
  if (m === 'lace') return v > 0.34 ? (ax < 0.1 ? 'red' : ax > 0.25 ? 'violet' : 'green') : v > 0.18 ? (ax < 0.2 ? 'blue' : 'green') : v < 0.0 ? 'violet' : undefined;
  if (m === 'border') return ['green', 'violet', undefined, 'blue', 'red'][floor((x + v + 9) * 3.2) % 5];
}, -9);
const graciazoombie = face({ red: '#d42420', ink: '#1c1b20' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'lip') return;
  if (rect(x, v + 0.52, 0.14, 0.11, 0.04) < 0 && !(v < -0.52 && ax < 0.05)) return 'red';
  if (min(line(x, v, -0.3, -0.16, -0.24, -0.5, 0.02), line(x, v, 0.2, -0.2, 0.36, -0.2, 0.02)) < 0) return 'ink';
  for (let i = 0; i < 3; i++) if (line(x, v, -0.36 + i * 0.02, -0.24 - i * 0.1, -0.22 + i * 0.02, -0.24 - i * 0.1, 0.018) < 0) return 'ink';
});

const goonspecks = { paints: { ink: '#2a1a1a' }, mark(x, y, z, m) { return m === 'slime' ? speck(['ink'], 7, 0.11, 5)(x, y, z) : undefined; } };
const goonsprinkles = {
  paints: { green: '#1c8c50', yellow: '#f4b424', white: '#e4d4e4', plum: '#6a44a8' },
  mark(x, y, z, m) {
    if (m === 'mouth' || (m === 'muzzle' && V(y, z) < -0.68)) return 'plum';
    if (m !== 'slime') return;
    const v = V(y, z);
    for (const [a, b, t, c] of [[0.24, 0.86, 0.3, 'green'], [0.24, 0.56, 1.2, 'yellow'], [0.62, 0.56, 2.1, 'white'], [0.82, 0.1, 1.5, 'white'], [0.56, 0.82, 0.6, 'yellow'], [0.0, 0.8, 1.9, 'white'], [0.86, 0.42, 1.1, 'green']]) if (line(x, v, a - 0.07 * cos(t), b - 0.07 * sin(t), a + 0.07 * cos(t), b + 0.07 * sin(t), 0.036) < 0) return c;
  },
};

const glitchresin = glitchArt({ a: '#5c5f64', tiny: '#6c6f74' }), glitchfile = glitchArt({ a: '#8c8d90', tiny: '#7c7d80' });

// Skeletal Dreaming Egg: a day in three skies. Clouds open on the skull, dark hair falls down both sides.
const EGG_CLOUDS = [[-0.42, 0.38, 0.2, 0.12], [-0.14, 0.46, 0.24, 0.16], [0.18, 0.42, 0.24, 0.13], [0.46, 0.32, 0.2, 0.1], [-0.52, -0.02, 0.2, 0.09], [0.1, -0.12, 0.2, 0.12], [0.36, -0.2, 0.26, 0.13], [0.62, -0.18, 0.16, 0.07]];
const eggSky = (paints) => eggPane({ bone: '#8f8f98', hole: '#1b1a20', ...paints }, (x, p, m, n, z) => {
  let d = 9; for (const [a, b, r, q] of EGG_CLOUDS) d = min(d, disc(x - a, p - b, r, q)); d = max(d, 0.27 - p > 0 && p > 0.06 ? 0.02 : -9);
  if (n > 0.1) { if (d < -0.02) return eggBones(x, p); if (d < 0.035) return 'cloud'; }
  if (m === 'body') {
    const a = abs(x); if (n > 0.1 && p > -0.9 && a > 0.5 && a < 0.86 && sin(a * 34 + 3 * sin(p * 6)) > 0.35) return 'ink';
    if (p < -0.62 && a < 0.5) return abs(p + 0.62) < 0.05 ? 'ink' : disc(x * 0.6, p + 0.92, 0.18, 0.035) < 0 ? 'puff' : 'robe';
    return noise(x * 2.6, z * 5 + p, 1, 4) > 0.7 ? 'puff' : undefined;
  }
  return m === 'lid' && abs(x) > 0.2 ? 'glow' : undefined;
});
const eggmidday = eggSky({ glint: '#3c6cb4', cloud: '#f6f8fc', ink: '#161c34', puff: '#f0f4f8', robe: '#4438a4', glow: '#7c98d8' });
const eggdusk = eggSky({ glint: '#d42ca4', cloud: '#f49044', ink: '#1c1430', puff: '#f4a83c', robe: '#4c2c8c', glow: '#b03cb4' });
const eggmidnight = eggSky({ glint: '#5c4870', cloud: '#a49c98', ink: '#10142c', puff: '#1c2c5c', robe: '#1c5cac', glow: '#54c4d8' });

// Pelt: two more orders.
const pelthospital = { paints: { white: '#f0eef0', blood: '#5c1c20' }, mark(x, y, z) {
  if (z < 0.86) return noise(x * 5, y * 5, z * 5, 8) > 0.72 ? 'blood' : undefined;
  const w = y - 0.04, a = max(abs(x), abs(w)), b = min(abs(x), abs(w));
  return max(b - 0.06 - 0.42 * max(0, a - 0.05), a - 0.5 + 0.55 * max(0, 0.13 - b)) + peltRag(x, y, z) < 0 ? 'white' : undefined;
} };
const peltlazarus = { paints: { green: '#2c7c4c' }, mark(x, y, z) { return z > 0.8 && min(max(abs(x) - 0.11, abs(y - 0.02) - 0.62), max(abs(y - 0.22) - 0.1, abs(x) - 0.44)) + peltRag(x, y, z) < 0 ? 'green' : undefined; } };

// SnoOper: ribs down the glass, a flash across the lid.
const snoopsynth = { paints: { pink: '#ec3c9c' }, mark(x, y, z, m) {
  if (m === 'lid' && z > 1.05 && stroke(x, y, [0.22, 0.5, 0.02, 0.18, 0.18, 0.14, -0.04, -0.16], 0.035) < 0) return 'pink';
  if (m === 'lid' && x < -0.6 && y < 0.5 && y > -0.3 && abs(((z * 6.5) % 1) - 0.5) < 0.16) return 'pink';
} };

// Della Key: New York, before the water reached the roofs.
const YORK = [[-0.86, 1.18, 0.12], [-0.6, 1.42, 0.13], [-0.36, 1.08, 0.11], [-0.12, 1.24, 0.12], [0.12, 1.5, 0.1], [0.34, 1.16, 0.13], [0.6, 1.36, 0.12], [0.84, 1.22, 0.13]];
const drownedYork = (u, z, side) => {
  if (drownedTree(u, z, side ? 0.7 : -0.74, 1.0, 0.2) || drownedTree(u, z, side ? 0.2 : -0.44, 0.94, 0.14) || drownedTree(u, z, 0.78, 0.92, 0.1)) return 'tree';
  const p = side ? -u + 0.1 : u;
  for (const [a, h, w] of YORK) if (abs(p - a) < w && z < h) return abs(p - a) > w - 0.025 ? 'dusk' : sin(p * 60) > 0.2 && sin(z * 45) > 0 ? 'pale' : a * 7 % 2 > 0.4 ? 'stone' : 'shade';
  return z > 1.45 ? 'sky' : 'pale';
};
const drownedyork = {
  paints: { gold: drownedLit('#dcd49c'), foam: '#8cb4b8', wave: '#1c4450', weed: '#26606c', tree: drownedLit('#3c8c3c'), stone: drownedLit('#4ca4b0'), shade: drownedLit('#24707c'), pale: drownedLit('#a4e0ec'), dusk: drownedLit('#143c50'), sky: drownedLit('#58c0d8') },
  mark(x, y, z, m) {
    if (m === 'tower') return;
    if (m === 'water') return drownedWater(x, y);
    if (m === 'body') { if (y < 0.3 * z - 0.83) for (const [w, a] of [['NEW', -0.66], ['YORK', 0.08]]) for (let i = 0; i < w.length; i++) if (stroke((x - a - i * 0.18) / 0.115, (z - 0.31) / 0.12, LETTER[w[i]], 0.17) < 0) return 'gold'; return; }
    return y < 0.3 * z - 0.83 ? drownedYork(x * 1.05, z + 0.33, false) : x > 0.86 ? drownedYork(y * 1.05, z + 0.33, true) : undefined;
  },
};
// Mooly: a word piped across her curls.
const moolylove = face({ pink: '#ec7ca8' }, (x, v, ax, m) => (m === 'body' && min(stroke(x, v - 0.08 * x, [-0.4, 0.64, -0.3, 0.86, -0.34, 0.92, -0.38, 0.8, -0.32, 0.62, -0.2, 0.66, -0.1, 0.74, -0.17, 0.66, -0.1, 0.61, -0.04, 0.68, 0.04, 0.74, 0.08, 0.62, 0.18, 0.74, 0.24, 0.7, 0.36, 0.7, 0.3, 0.77, 0.25, 0.66, 0.36, 0.62], 0.032)) < 0 ? 'pink' : undefined));

export const ART23 = {
  glitchresin, glitchfile, eggmidday, eggdusk, eggmidnight, pelthospital, peltlazarus, snoopsynth, drownedyork, moolylove,
  slicespecks, toadgear, ahrimanmint, xelenaglint, xelenacat, xelenabamboo, mutatonoface, mutatodots, mutatomictlan, glitchmatrix,
  glitchmint, glitchhacked, glitchwind, shmootiejason, shmootiejack, shmootiemictlan, shmootieheart, shmootiegrimace, unseenbayou,
  unseentaro, kevindoomed, kevinsnipe, kevincreeper, kevinmelon, blanksshatter, blankswind, blanksmilk, egghagstone, eggmacabre,
  eggglimmer, eggmoonqueen, eggheart, gelstars, geldots, gelleaves, moonpearl, moonclaw, moonice, moonopal, azicrimson, azicyan,
  aziember, azigoat, azihalf, topretoxic, toprepitaya, topreswamp, devilpitaya, devilsexta, devildemon, looseslime, hafucandy,
  sminchglint, docabeige, docared, grimaceblood, beasteva, logomendis, yongsuone, yongsuwob, yongsulav, yongsusin, yongsufrozen,
  chibispectral, francismelody, francisdragon, francisredacted, nofaceclown, moxieleaf, sauacarbon, sauaspots, sauareddy, sauatoxist,
  sauacoppine, dokkaebiblush, dokkaebimarks, narakanoface, narakadying, narakacactus, mfcglamorous, mfcdenim, mfcuaena, mfchtown,
  mfctex, terrietotoro, terriepharaoh, terriesnowy, terriebluegene, stinkhandsnowy, brdbog, brdjoker, brdbatman, brdgateaux,
  slicksters327, gerblehoney, gerblethirteen, gerbleproto, gerblefubar, gerblesea, garbletwodrip, garbletwosalad, garbletwoslurb,
  garbletwonyt, pelttemplar, peltteutonic, peltwounds, peltheart, bigheadmutant, bigheadgore, bigheadtinsel, oakskull, gluttonpoyo,
  huxleyink, huxleycup, lilithpetri, insiderhearts, insiderbuzz, insidercow, insiderdrip, insiderstripe, snoopspot, snoopcross,
  snoopmask, snoopcrown, splitcross, splitheart, splitmask, splitalert, splitbolt, nexxneon, drownedparis, drownedparisgreen,
  drownedparisred, drownedparisblue, drownedkyoto, heronpaint, kamenzushy, kamenzuatom, kamenzuhaze, kamenzugoalie, piyodot,
  piyodrop, piyostar, mxwine, mxsprinkles, mxglep, lilsapcheeks, lilsapbean, lilsapfranky, keesakarin, keesaspots, keesasilver,
  keesatabby, brainsore, keyforgesand, keyforgeregolith, keyforgepoison, keyforgestilton, smorcahair, fncoloru, fnslushy, fnsquinch,
  qutyswirl, starlove, starnoface, startotoro, starremix, awoogaharvest, badtripstripes, badtripjason, yamatips, yamalilith,
  yamacross, yamapatina, ravenfeather, ravensatan, ravenhuginn, ravenpatina, ikibones, ikibuttons, ikizoombie, ikihearts, ikieva,
  graciaimkg, graciazoombie, goonspecks, goonsprinkles,
};
