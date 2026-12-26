// Painted artwork for the sculpts in models42.js and models43.js. Same format as art.js,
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

// Copper gone green, with the metal showing through in patches.
const madlabspatina = { paints: { green: '#4c9c8c', deep: '#5c8c4c' }, mark(x, y, z, m) { if (m === 'eye' || m === 'tooth' || m === 'horn' || m === 'band') return; const k = noise(x * 4.5, y * 4.5, z * 4.5, 7) + 0.45 * noise(x * 12, y * 12, z * 12, 3); return k > 0.72 ? 'green' : k > 0.62 ? 'deep' : undefined; } };

// The Voir blanks: one drawn eye each, with the hair that belongs to it. Everything on the top face
// uses x and w, w running up the key.
const voirTop = (paints, top, side) => ({ paints, mark(x, y, z) { return z > 0.9 && abs(x) < 0.78 && abs(y - 0.03) < 0.78 ? top(x, y - 0.03) : side?.(x, y, z); } });

// Cocogoat: a red and blue iris under thick lashes, pale blue hair round the edges.
const voircocogoat = voirTop({ ink: '#231f26', white: '#fbf8f4', red: '#e0444c', blue: '#3c88b0', orange: '#f4935c', sky: '#64b8e4', ice: '#b4dcf0' }, (x, w) => {
  if (stroke(x, w, [-0.6, 0.06, -0.42, 0.16, -0.24, 0.34, 0.08, 0.4, 0.34, 0.3, 0.5, 0.12], 0.055) < 0 || line(x, w, 0.12, 0.4, 0.2, 0.56, 0.032) < 0 || line(x, w, 0.3, 0.32, 0.44, 0.48, 0.032) < 0 || line(x, w, 0.42, 0.22, 0.6, 0.32, 0.032) < 0) return 'ink';
  if (line(x, w, 0.34, -0.14, 0.52, -0.06, 0.03) < 0) return 'ink';
  const i = disc(x + 0.02, w - 0.08, 0.23, 0.31);
  if (i < 0) {
    if (hypot(x - 0.1, w - 0.02) < 0.07 || hypot(x + 0.12, w - 0.24) < 0.045) return 'white';
    if (disc(x + 0.01, w - 0.13, 0.1, 0.17) < 0) return w > 0.16 ? 'ink' : 'blue';
    return w < -0.08 ? 'orange' : w > 0.26 ? 'ink' : 'red';
  }
  if (i < 0.035) return 'ink';
  if (poly(x, w, [-0.46, 0.14, -0.24, 0.34, 0.1, 0.4, 0.36, 0.28, 0.48, 0.08, 0.28, -0.18, -0.2, -0.2]) < 0) return 'white';
  if (poly(x, w, [-0.8, 0.8, -0.3, 0.8, -0.46, 0.5, -0.56, 0.24, -0.62, 0.42, -0.72, -0.1, -0.8, 0.1]) < 0) return 'ice';
  if (poly(x, w, [0.3, 0.8, 0.8, 0.8, 0.8, -0.2, 0.7, 0.1, 0.64, 0.5, 0.5, 0.66]) < 0) return 'sky';
}, (x, y, z) => (x > abs(y) && z > 0.34 + 0.3 * abs(sin(y * 7)) - 0.5 * y || x < -abs(y) && z > 0.5 - 0.5 * y ? 'sky' : y > abs(x) ? 'sky' : undefined));

// OG Kaguya Shinomiya: red eye, black fringe and a lock of hair falling over the front corner.
const voirkaguya = voirTop({ ink: '#201d2a', white: '#fdfbfd', red: '#b42848', dark: '#4c1c34', pink: '#f4a4bc', side: '#c8c6c8' }, (x, w) => {
  if (poly(x, w, [0.1, 0.8, 0.8, 0.8, 0.8, -0.8, 0.62, -0.8, 0.6, 0.1, 0.52, 0.36, 0.4, 0.42, 0.26, 0.6]) < 0) return 'ink';
  if (line(x, w, -0.62, 0.5, 0.4, 0.56, 0.03) < 0 || line(x, w, -0.44, 0.76, -0.4, 0.42, 0.032) < 0 || line(x, w, -0.18, 0.78, -0.16, 0.36, 0.036) < 0 || line(x, w, 0.08, 0.76, 0.12, 0.36, 0.04) < 0 || line(x, w, 0.3, 0.6, 0.36, 0.3, 0.05) < 0) return 'ink';
  if (stroke(x, w, [-0.6, 0.12, -0.42, 0.18, -0.2, 0.26, 0.1, 0.24, 0.5, 0.02], 0.045) < 0 || line(x, w, -0.42, 0.18, -0.46, 0.02, 0.03) < 0) return 'ink';
  const i = disc(x + 0.14, w + 0.04, 0.25, 0.29);
  if (i < 0) {
    if (hypot(x + 0.32, w - 0.04) < 0.075 || hypot(x - 0.0, w - 0.12) < 0.05) return 'white';
    return w < -0.2 ? 'pink' : w > 0.1 ? 'ink' : disc(x + 0.14, w + 0.02, 0.09, 0.13) < 0 ? 'dark' : 'red';
  }
  if (i < 0.03) return 'ink';
  if (hypot(x + 0.06, w + 0.44) < 0.035 || hypot(x - 0.08, w + 0.42) < 0.035) return 'ink';
  if (poly(x, w, [-0.5, 0.14, -0.2, 0.26, 0.1, 0.24, 0.42, 0.04, 0.2, -0.22, -0.34, -0.26]) < 0) return 'white';
}, (x, y, z) => (y < -abs(x) && abs(x - 0.46 - 0.24 * z) < 0.1 ? 'ink' : y > abs(x) ? 'ink' : x > abs(y) ? 'side' : undefined));

// Chika Fujiwara: a big round blue eye, pink hair, a loose scribble of a fringe.
const voirchika = voirTop({ ink: '#1c1a22', white: '#fcfafa', navy: '#1c3c80', blue: '#2c64b0', light: '#8cd4f4', skin: '#f0d6c0' }, (x, w) => {
  if (stroke(x, w, [-0.52, 0.52, -0.46, 0.72, -0.4, 0.6, 0.02, 0.56, 0.04, 0.42], 0.034) < 0 || stroke(x, w, [0.02, 0.4, 0.12, 0.7, 0.2, 0.42, 0.3, 0.68, 0.46, 0.4, 0.1, 0.5], 0.034) < 0 || stroke(x, w, [0.52, 0.62, 0.6, 0.2, 0.52, -0.1, 0.3, -0.42, 0.2, -0.74], 0.04) < 0) return 'ink';
  if (stroke(x, w, [-0.46, 0.04, -0.3, 0.2, 0.0, 0.26, 0.24, 0.12, 0.38, -0.12, 0.38, -0.3], 0.05) < 0 || line(x, w, -0.28, 0.2, -0.4, 0.3, 0.03) < 0 || line(x, w, -0.08, 0.24, -0.12, 0.38, 0.03) < 0) return 'ink';
  const i = disc(x + 0.02, w + 0.2, 0.27, 0.37);
  if (i < 0) {
    if (hypot(x + 0.12, w + 0.0) < 0.07 || hypot(x - 0.16, w + 0.24) < 0.045) return 'white';
    if (abs(hypot(x + 0.02, (w + 0.3) * 1.1) - 0.15) < 0.035 && w < -0.32) return 'light';
    return i > -0.06 || disc(x + 0.02, w + 0.14, 0.08, 0.1) < 0 ? 'navy' : 'blue';
  }
  if (i < 0.035) return 'ink';
  if (disc(x - 0.02, w + 0.24, 0.42, 0.42) < 0 && w < 0.1) return 'white';
  if (w < 0.34 && x < 0.56 + 0.3 * min(0, w)) return 'skin';
}, (x, y, z) => (y < -abs(x) && x < 0.1 + 0.3 * z || x < -abs(y) && y < 0.2 ? 'skin' : undefined));

// Alter: a pale gold eye drawn in pencil, blond fringe, the red mark and a black coat climbing the front.
const voiralter = voirTop({ pen: '#54505c', gold: '#ecc884', deep: '#a8885c', white: '#f8f2ee', skin: '#f2d2b0', hair: '#dcb478', coat: '#1c2040', red: '#d8402c' }, (x, w) => {
  if (max(abs(x), abs(w)) > 0.72) return;
  if (line(x, w, -0.56, 0.3, 0.5, 0.62, 0.028) < 0 || stroke(x, w, [-0.6, 0.12, -0.38, 0.26, 0.0, 0.3, 0.4, 0.26, 0.54, 0.1], 0.045) < 0 || stroke(x, w, [-0.12, -0.46, 0.34, -0.38, 0.4, -0.2], 0.026) < 0) return 'pen';
  const r = disc(x - 0.02, w + 0.04, 0.29, 0.34);
  if (abs(r + 0.02) < 0.032) return 'pen';
  if (r < 0) return abs(hypot(x - 0.02, w) - 0.075) < 0.032 && w < 0.04 ? 'pen' : abs(r + 0.13) < 0.025 ? 'deep' : 'gold';
  if (poly(x, w, [-0.5, 0.14, -0.3, 0.26, 0.4, 0.26, 0.48, 0.08, 0.34, -0.36, -0.2, -0.4]) < 0) return 'white';
  if (line(x, w, 0.02, -0.58, 0.02, -0.76, 0.04) < 0 || line(x, w, -0.08, -0.56, 0.02, -0.66, 0.03) < 0 || line(x, w, 0.12, -0.56, 0.02, -0.66, 0.03) < 0) return 'red';
  if (w > 0.42 + 0.2 * abs(((x * 3.1 + 9) % 1) - 0.5) * 2 + 0.3 * x) return 'hair';
  return 'skin';
}, (x, y, z) => { if (y < -abs(x)) { if (abs(x - 0.06) < 0.05 && z > 0.78) return 'red'; return z < 0.5 + 0.22 * x + 0.12 * abs(((x * 2.3 + 9) % 1) - 0.5) ? 'coat' : z > 0.8 ? 'skin' : undefined; } return x > abs(y) && z < 0.4 - 0.7 * y - 0.3 ? 'coat' : undefined; });

// Millennium Puzzle: a hard cartoon eye floating on clear resin with a yellow fringe above it.
const voirpuzzle = voirTop({ ink: '#241410', cream: '#fdf4d4', red: '#b8242c', wine: '#5c1418', white: '#ffffff', bolt: '#f8e424' }, (x, w) => {
  if (stroke(x, w, [-0.64, 0.14, -0.48, 0.16, -0.1, 0.36, 0.3, 0.3, 0.62, 0.36], 0.058) < 0 || stroke(x, w, [-0.48, 0.14, -0.4, -0.46, -0.06, -0.5, 0.16, -0.56, 0.42, -0.42], 0.05) < 0 || line(x, w, 0.56, 0.32, 0.36, -0.2, 0.052) < 0) return 'ink';
  if (poly(x, w, [-0.48, 0.16, -0.1, 0.36, 0.56, 0.32, 0.36, -0.44, -0.4, -0.46]) < 0) {
    const i = hypot(x - 0.04, w - 0.12) - 0.25;
    if (i < 0) return hypot(x + 0.06, w - 0.2) < 0.075 || hypot(x + 0.12, w - 0.0) < 0.06 ? 'white' : i > -0.05 ? 'ink' : x < 0.04 ? 'wine' : 'red';
    return 'cream';
  }
  if (poly(x, w, [-0.5, 0.52, -0.24, 0.8, 0.1, 0.8, 0.06, 0.6, 0.72, 0.64, 0.76, 0.12, 0.6, 0.44, -0.04, 0.42, -0.1, 0.56]) < 0) return 'bolt';
});

// Thelonius, Corduroy: the bib of his overalls, one button gone.
const thelonbib = { paints: { fur: '#9c5c2c', blue: '#8cd0e8', pale: '#ecd2a4' }, mark(x, y, z, m) {
  if (m === 'foot') { const a = min(hypot((x + 0.53) * 1.5, y + 0.52), hypot((x - 0.46) * 1.3, y + 0.44)); return a < 0.15 ? 'pale' : 'fur'; }
  if (m !== 'belly') return;
  if (hypot(x - 0.18, y - 0.08) < 0.06) return 'blue';
  return y > 0.02 && abs(x + 0.12) > 0.055 && abs(x - 0.17) > 0.055 ? 'fur' : undefined;
} };

// Beach Day: sunglasses, a whistle on a cord, bow on the trunks, sand and surf along the front.
const thelonbeach = { paints: { ink: '#1c181c', white: '#f6f4f2', red: '#d0202c', sand: '#d6cec0', foam: '#eef2f4' }, mark(x, y, z, m) {
  if (m === 'body') { const s = y + 0.46 + 0.05 * sin(x * 9) + 0.03 * sin(x * 21); return s < 0 ? 'sand' : s < 0.05 ? 'foam' : undefined; }
  if ((m === 'bear' || m === 'eye' || m === 'muzzle') && y > 0.3 && abs(x) < 0.27 && (disc(abs(x) - 0.105, y - 0.575, 0.115, 0.075) < 0 || abs(y - 0.61) < 0.03)) return 'ink';
  if (m === 'bear' && x < -0.44 && y > 0.12) return y > 0.3 && y < 0.35 ? 'ink' : 'red';
  if (m === 'belly') { if (min(line(abs(x), y, 0.24, 0.24, 0.0, -0.04, 0.032), hypot(x, y + 0.08) - 0.05) < 0) return hypot(x, y + 0.08) < 0.05 ? 'white' : 'ink'; if (y < -0.24) return min(abs(hypot(abs(x) - 0.08, (y + 0.32) * 1.4) - 0.06) - 0.022, line(abs(x), y, 0, -0.32, 0.08, -0.46, 0.025)) < 0 ? 'white' : 'red'; }
} };

// Topography: contour colors from red hot spots out to a cold blue.
const thelonheat = { paints: { a: '#e03c34', b: '#f4d03c', c: '#3cb464', d: '#2c80b4', e: '#4c3c9c' }, mark(x, y, z, m) {
  if (m === 'body') return;
  const d = min(disc(x - 0.0, y + 0.14, 0.11, 0.2), disc(x + 0.02, y - 0.45, 0.05, 0.04) + 0.01, disc(x + 0.54, y + 0.5, 0.07, 0.13), disc(x - 0.47, y + 0.43, 0.07, 0.13), line(x, y, -0.5, 0.12, -0.57, 0.24, 0.03), line(x, y, 0.53, 0.3, 0.57, 0.52, 0.035), hypot(abs(x) - 0.21, y - 0.72) - 0.02);
  return d < 0 ? 'a' : d < 0.06 ? 'b' : d < 0.12 ? 'c' : d < 0.17 ? 'd' : 'e';
} };

// Jack Skellington: pinstripes and lapels, white paws, hollow eyes.
const thelonjack = { paints: { ink: '#2a282c', bone: '#efe8d8' }, mark(x, y, z, m) {
  if (m === 'bear') { if (y > 0.3 && abs(x) < 0.32) return disc(abs(x + 0.01) - 0.115, y - 0.575, 0.065, 0.085) < 0 ? 'ink' : undefined; return x < -0.5 && y > 0.16 || x > 0.48 && y > 0.44 ? undefined : 'ink'; }
  if (m === 'eye') return y > 0.52 ? 'ink' : 'bone';
  if (m === 'belly') { if (disc(abs(x) - 0.08, y - 0.26, 0.09, 0.05) < 0) return 'ink'; if (y > 0.12 - 0.1 * abs(x) && abs(x) < 0.3 * (y - 0.02) / 0.26) return 'bone'; return abs(every20(x + 0.12 * y, 0.15)) < 0.022 ? 'bone' : undefined; }
  if (m === 'leg') return abs(abs(x) - 0.33) < 0.03 ? 'bone' : undefined;
} };
const every20 = (x, w) => x - w * round(x / w);

// California State Flag: the red star over his shoulder and the grass he sits on.
const thelonflag = { paints: { red: '#e02c3c', grass: '#2c9c5c' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.9) return;
  const u = x + 0.5, w = y - 0.6, a = atan2(u, w), k = 2 * PI / 5, q = abs(a - k * round(a / k));
  if (hypot(u, w) * (cos(q) + 1.35 * sin(q)) < 0.17) return 'red';
  if (disc(x, y + 0.6, 0.66, 0.12) < 0) return 'grass';
} };

// Sole pair, DOOM MOOD: the villain's mask misted over the treads in gold.
const soledoomn = { paints: { gold: '#d4b064', dark: '#343c50' }, mark(x, y, z, m) {
  if (m !== 'sole') return; const u = x + 0.2, w = y - 0.1, r = hypot(u, w), g = noise(x * 5, y * 5, 1, 8);
  if (r < 0.28) return max(abs(u) - 0.17, abs(w) - 0.13) < 0 && max(abs(u - 0.05) - 0.1, abs(w) - 0.05) > 0 ? 'dark' : 'gold';
  if (r < 0.62 + 0.1 * g && r > 0.33) return g > 0.62 ? 'dark' : 'gold';
  if (max(abs(x - 0.48) - 0.2, abs(y - 0.08) - 0.1) < 0) return max(abs(x - 0.48) - 0.11, abs(y - 0.08) - 0.045) < 0 ? 'dark' : 'gold';
  if (abs(u) < 0.07 && w < 0) return 'gold';
} };
const soledooms = { paints: { gold: '#cca050', dark: '#343c50' }, mark(x, y, z, m) {
  if (m !== 'sole') return; const ax = abs(x), g = noise(x * 5, y * 5, 1, 5);
  const e = max(ax - 0.36 > 0 ? ax - 0.36 : 0.36 - ax, abs(y - 0.12));
  if (e < 0.05) return 'gold'; if (e < 0.13) return 'dark'; if (e < 0.22) return 'gold';
  if (abs(y - 0.5) < 0.09 + 0.05 * g && ax < 0.85) return 'gold';
  if (hypot(x, y + 0.2) < 0.62 && y < 0 && g > 0.36) return y < -0.5 && ax < 0.3 ? 'dark' : 'gold';
} };

// Friday the 13th: the machete on one, the hockey mask on the other.
const soleblade = { paints: { steel: '#e4e6e6', red: '#dc3424' }, mark(x, y, z, m) {
  if (y < -0.93 && z < 0.68) return hypot(x - 0.1, z - 0.56) < 0.045 ? 'red' : undefined;
  if (m !== 'sole') return;
  if (poly(x, y, [-0.3, 0.32, -0.2, 0.26, -0.02, -0.4, 0.14, -0.5, 0.12, -0.94, 0.02, -0.7, -0.26, -0.2]) < 0) return 'red';
  if (poly(x, y, [-0.24, 0.86, 0.14, 0.82, 0.14, 0.6, 0.04, 0.2, 0.18, -0.2, 0.14, -0.5, -0.02, -0.4, -0.18, 0.18, -0.34, 0.36, -0.2, 0.4, -0.16, 0.7]) < 0) return 'steel';
} };
const solemask = { paints: { ink: '#3a3c42', red: '#dc342c' }, mark(x, y, z, m) {
  if (m !== 'sole' || z < 0.78) return; const ax = abs(x);
  if (hypot((ax - 0.37) * 0.85, y - 0.26) < 0.12) return 'ink';
  if (min(hypot(ax - 0.34, y - 0.8), hypot(ax - 0.15, y - 0.74)) < 0.06) return 'ink';
  if (max(abs(y - 0.57) - 0.045, ax - 0.36) < 0 || poly(ax, y, [0, 0.42, 0, 0.66, 0.14, 0.6]) < 0) return 'red';
  if (line(ax, y, 0.38, -0.36, 0.56, -0.68, 0.055) < 0) return 'red';
  if (min(hypot(ax - 0.66, y + 0.12), hypot(ax - 0.13, y + 0.64) - 0.015, hypot(ax - 0.29, y + 0.6), hypot(x, y + 0.42) + 0.01, hypot(ax - 0.68, y + 0.84), hypot(ax - 0.14, y + 0.86)) < 0.062) return 'ink';
} };

// Freddy Krueger: his jumper.
const solejumper = { paints: { green: '#4c6c48', blood: '#c0242c' }, mark(x, y, z, m) {
  if (m === 'sole') { const s = y + 0.05 * sin(x * 4) + 0.1 * x; return abs(s - 0.5 * round(s / 0.5)) < 0.125 ? 'green' : undefined; }
  const [u, w] = flat(x, y, z); return noise(u * 4, w * 7, 1, 3) > 0.72 ? 'blood' : undefined;
} };

// Chicago Soul: '23 painted across the front.
const solechicago = { paints: { ink: '#34343a' }, mark(x, y, z, m) {
  if (m !== 'body' || y > -0.8 || abs(x) > 0.9) return;
  const h = (z - 0.27) * 0.5;
  if (line(x, h, -0.6, 0.13, -0.63, 0.07, 0.034) < 0) return 'ink';
  if (stroke(x + 0.24, h, [-0.2, 0.08, -0.12, 0.13, 0.08, 0.13, 0.14, 0.07, -0.2, -0.13, 0.2, -0.13], 0.032) < 0) return 'ink';
  if (stroke(x - 0.38, h, [-0.2, 0.13, 0.1, 0.13, 0.17, 0.07, 0.1, 0.005, -0.04, 0.005, 0.1, 0.005, 0.19, -0.07, 0.1, -0.13, -0.2, -0.13], 0.032) < 0) return 'ink';
} };

// Cretin, Head in the Clouds: black mould creeping out of the sockets and over the gums.
const cretinrot = { paints: { rot: '#1e2424', jade: '#1c7c64' }, mark(x, y, z, m) {
  const g = noise(x * 6, y * 6, z * 6, 4);
  if (m === 'core') return g > 0.55 ? 'rot' : 'jade';
  if (m !== 'body') return;
  const ax = abs(x), e = hypot(ax - 0.36, y - 0.5);
  if (e < 0.4 && y > 0.4 && g > 0.6) return 'rot';
  if (y < 0.1 && y > -0.35 && z > 0.7 && g > 0.66) return 'rot';
  if (y < -0.95 && abs(x + 0.18) < 0.05 && z > 0.26 && z < 0.5) return 'rot';
} };

// GunDog, Gold Marble: gold hair-lines scratched across the black in every direction.
const gundogscratch = { paints: { gold: '#d8a83c', pale: '#f0d488' }, mark(x, y, z) {
  for (let i = 0; i < 7; i++) {
    const a = i * 2.399 + 0.4, u = x * cos(a) + y * sin(a) + (z - 0.6) * sin(a * 3), w = y * cos(a) - x * sin(a) + (z - 0.6) * cos(a * 2);
    const k = 0.42 + 0.06 * i, j = floor(u / k), h = noise(j * 3.7, i * 5.3, 1, 6), c = floor(w / 0.8), g = noise(j * 2.1 + c * 4.3, i * 3.1, 2, 9);
    if (g > 0.42 && abs(u - (j + 0.2 + 0.6 * h) * k + 0.1 * (w - c * 0.8)) < 0.016) return g > 0.7 ? 'pale' : 'gold';
  }
} };

// Red Oni, Joker: a clown's red nose and blue diamonds over and under the eyes.
const onijoker = face({ red: '#e03024', blue: '#2c7ca0' }, (x, v, ax, m) => {
  if (m !== 'body') return; if (hypot(x, v + 0.13) < 0.11) return 'red';
  if (max(abs(ax - 0.4) - 0.075 + 0.25 * abs(v - 0.3), abs(v - 0.3) - 0.11) < 0 || max(abs(ax - 0.42) - 0.06, abs(v + 0.1) - 0.08) < 0) return 'blue';
});

// --- Fraktal Kaps: Fraktal Blank (KAT) ------------------------------------------------------------------
// A dark edge along the back and the marks written on the top.
const fraktalKatEdge = (x, y, z, low) => (z > 0.96 ? y > low(x) : y > (x < -0.4 ? 0.16 : 0.42) && z > 0.8 - 0.12 * x);

const fraktalkatsky = { paints: { dark: { c: '#2f3148', flake: '#7478a0', density: 0.2 } }, mark(x, y, z) {
  if (fraktalKatEdge(x, y, z, (u) => 0.44 - 0.1 * min(1, 3.4 * (u + 0.05) ** 2))) return 'dark';
  if (z > 0.96 && min(disc(x + 0.18, y - 0.08, 0.095), disc(x - 0.28, y - 0.08, 0.1), disc(x - 0.38, y + 0.38, 0.095), disc(x - 0.08, y + 0.16, 0.105), disc(x + 0.24, y + 0.34, 0.095)) < 0) return 'dark';
} };

const fraktalkatprice = { paints: { ink: '#ccd0f4', foot: { c: ['#8a7c70', '#6c625c', '#9c8c7c'], mix: 'marble' } }, mark(x, y, z) {
  if (z > 0.94) {
    if (min(stroke(x, y, [-0.36, 0.42, -0.34, 0.0, -0.28, -0.42], 0.085), stroke(x, y, [-0.36, 0.42, -0.12, 0.44, 0.02, 0.5], 0.08), stroke(x, y, [-0.33, 0.02, -0.04, 0.06], 0.075)) < 0) return 'ink';
    if (stroke(x, y, [0.12, -0.2, 0.42, -0.14, 0.38, 0.0, 0.24, 0.03, 0.12, -0.08, 0.1, -0.24, 0.2, -0.38, 0.42, -0.36], 0.05) < 0) return 'ink';
  }
  return z < 0.5 + 0.12 * sin(x * 4 + y * 3) ? 'foot' : undefined;
} };

const fraktalkatcookie = { paints: { dark: '#25262b', dot: '#6c707a', dim: '#9a9ea8' }, mark(x, y, z) {
  if (fraktalKatEdge(x, y, z, (u) => 0.4 + 0.1 * u + 0.18 * (u + 0.1) ** 2)) return 'dark';
  return z > 0.3 ? speck(['dot', 'dim', 'dot'], z > 0.95 ? 6.5 : 5, 0.32, 5)(x, y, z) : undefined;
} };

const fraktalkatthrone = { paints: { foot: { c: ['#9cacc8', '#7c8ca8', '#c4d0e0'], mix: 'marble', scale: 1.5 } }, mark(x, y, z) { return z < 0.27 + 0.05 * sin(x * 3) ? 'foot' : undefined; } };

const fraktalkatice = { paints: { inner: { c: '#b9b2ba', clear: 0.6 }, stem: { c: '#ece9f0', clear: 0.8 } }, mark(x, y, z) {
  if (z > 0.96) return min(max(abs(x) - 0.14, abs(y) - 0.045), max(abs(y) - 0.14, abs(x) - 0.045)) < 0 ? 'stem' : undefined;
  const u = abs(x) > abs(y) ? y : x;
  return z > 0.1 && z < 0.56 && abs(u) < 0.82 - 0.26 * z ? 'inner' : undefined;
} };

// Fraktal Kaps: Grumpus. Two greens side by side, a night sky with a grey band, a grey band alone.
const grumpusenvy = { paints: { lime: '#54b434', dark: '#127a3c', cream: '#d4ecc4' }, mark(x, y, z, m) { if (m !== 'body') return; if (z > 0.93 && abs(x) < 0.66 && abs(y - 0.05) < 0.68) return x < 0.04 ? 'lime' : 'dark'; return noise(x * 4, y * 4, z * 4, 9) > 0.7 ? 'cream' : undefined; } };
const grumpuscosmos = { paints: { ash: '#5c5a5e', blue: '#2458b8', violet: '#7a48c0', pink: '#f42c64', silver: '#c4ccd4' }, mark(x, y, z, m) {
  if (m === 'mouth') return abs(x) > 0.36 ? 'pink' : undefined; if (m === 'brow') return abs(x) > 0.33 && x < 0 ? 'blue' : undefined; if (m !== 'body') return;
  const w = y - 0.3 + 0.1 * x; if (z > 0.6 && w > -0.33 && w < 0.13) { if (hypot(abs(x) - 0.36, y - 0.03) < 0.04 || hypot(abs(x) - 0.24, y + 0.0) < 0.035) return 'silver'; return 'ash'; }
  if (z > 0.85) { const n = noise(x * 6, y * 6, 1, 6); return n > 0.68 ? 'blue' : n < 0.26 ? 'violet' : undefined; }
} };
const grumpuskarbon = { paints: { grey: '#6c7076' }, mark(x, y, z, m) { return m === 'body' && y > -0.02 && y < 0.42 && z > 0.6 ? 'grey' : undefined; } };

// Fraktal Kaps: drops of the inlay's color down the walls of the sunken keys, more of it at the feet.
const SUNKEN_DROPS = [[-0.62, 0.62, 0.05], [-0.3, 0.72, 0.035], [0.12, 0.6, 0.06], [0.44, 0.76, 0.04], [0.66, 0.5, 0.05], [-0.74, 0.34, 0.05], [-0.42, 0.42, 0.07], [-0.08, 0.36, 0.04], [0.3, 0.38, 0.05], [0.58, 0.26, 0.07], [-0.56, 0.16, 0.05], [-0.2, 0.14, 0.075], [0.16, 0.12, 0.05], [0.4, 0.1, 0.04], [0.8, 0.14, 0.04], [-0.02, 0.8, 0.035], [0.7, 0.78, 0.03]];
const sunkenSpot = (x, y, z, k) => { const s = abs(x) > abs(y), u = s ? y * (x > 0 ? 1 : -1) : x; if (z < 0.22 && abs(x) + abs(y) > 1.72 - 0.9 * z) return true; for (const [a, b, r] of SUNKEN_DROPS) if (disc(u - a, z - b, r * k, r * k * 1.3) < 0) return true; return false; };
const sunkenDrops = (drop, k) => ({ paints: { drop }, mark: (x, y, z, m) => (m === 'body' && z < 0.94 && sunkenSpot(x, y, z, k) ? 'drop' : undefined) });
const sunkenred = sunkenDrops('#d8202c', 1.1), sunkenpink = sunkenDrops('#c8246c', 1.1);
const sunkenkopper = { paints: { drop: '#a4dcf0', skin: '#c0605c' }, mark(x, y, z, m) {
  if (m === 'body') return z < 0.94 && sunkenSpot(x, y, z, 1.15) ? 'drop' : undefined; const w = y - 0.06, u = x * 0.9 - w * 0.436, v = w * 0.9 + x * 0.436;
  // The skin has closed over half the anchor: only thin lines are left of it.
  if (v > 0.38 && u < 0.05) return 'skin'; if (abs(u) < 0.6 && v < -0.1 && abs(hypot(u, v) - 0.53) > 0.045) return 'skin'; return abs(u) > 0.03 && abs(u) < 0.5 && v > -0.4 && abs(v - 0.29) > 0.025 ? 'skin' : undefined;
} };
const sunkenpalette = { paints: { blue: '#1c50b8', red: '#dc2420' }, mark(x, y, z, m) { if (m !== 'anchor') return; const w = y - 0.06, u = x * 0.9 - w * 0.436, v = w * 0.9 + x * 0.436; if (abs(u) > 0.38 && v < 0.1) return u < 0 && v < -0.18 ? 'blue' : 'red'; if (v > 0.2) return u > 0.12 && v < 0.36 ? undefined : 'blue'; return v < -0.24 ? (u < -0.3 && u > -0.56 ? 'blue' : 'red') : undefined; } };
const aweighcookies = { paints: { crumb: '#8c8e96' }, mark: (x, y, z, m) => (m === 'body' ? speck(['crumb'], 6, 0.3, 4)(x, y, z) : undefined) };

// Raw Studio: Coeur. Pigment brushed over the front of the key; gold run out of the wound; a doodled backdrop.
const coeurdust = { paints: { rust: '#b42c18' }, mark(x, y, z, m) { return m === 'body' && noise(x * 12, y * 12, z * 12, 3) > 0.5 + 0.5 * (y + 0.52) - 0.3 * x * (y < 0 ? 0.3 : 1) + (z < 0.8 ? 0.34 : 0) ? 'rust' : undefined; } };
const coeurgold = { paints: { gold: { c: '#e4ac1c', flake: '#fce478', density: 0.2 }, copper: { c: '#c8642c', metal: true } }, mark(x, y, z, m) {
  if (m === 'body') return z > 0.8 && y < 0.1 + 0.3 * (x - 0.2) && hypot((x - 0.12) * 0.9, y + 0.42) < 0.44 + 0.2 * noise(x * 6, y * 6, 1, 4) || (z <= 0.8 && y < 0 && abs(x - 0.1) < 0.4 && z > 0.72 - 0.4 * noise(x * 9, 1, 1, 7) ** 2) ? 'gold' : undefined;
  const w = y - 0.05; return m !== 'hole' && abs(w - 0.1 - 0.12 * sin(x * 7 + 1)) < 0.1 + 0.05 * sin(x * 23) ? 'copper' : undefined;
} };
const coeur420 = { paints: { dark: '#166438', deep: '#0f4c2c' }, mark(x, y, z, m) { if (m !== 'body') return; const [u, w] = flat(x, y, z), k = noise(u * 5, w * 5, 1, 5) * 9 + u * 3; return abs(k - round(k)) < 0.17 ? 'dark' : z < 0.12 ? 'deep' : undefined; } };

// Raw Studio: Camazotz. A stroke of the brush runs from (a, b) to (c, d) and thins out on the way.
const camazotzSlash = (x, v, a, b, c, d, r) => { const p = c - a, q = d - b, t = max(0, min(1, ((x - a) * p + (v - b) * q) / (p * p + q * q))); return hypot(x - a - t * p, v - b - t * q) < r * (1 - 0.75 * t); };
const camazotzbow = face({ ink: '#232226' }, (x, v, ax, m) => ((m === 'face' || m === 'body') && (camazotzSlash(ax, v, 0.32, 0.36, 0.54, 0.6, 0.05) || camazotzSlash(ax, v, 0.42, -0.02, 0.68, 0.08, 0.05) || camazotzSlash(ax, v, 0.5, -0.13, 0.66, -0.07, 0.035)) ? 'ink' : undefined));
const camazotzwob = face({ white: '#f4f4f4' }, (x, v, ax, m) => ((m === 'face' || m === 'body') && (camazotzSlash(ax, v, 0.44, 0.27, 0.42, 0.56, 0.085) || camazotzSlash(ax, v, 0.5, 0.02, 0.56, -0.2, 0.07)) ? 'white' : undefined));
const camazotzcarbon = face({ orange: '#f47c1c' }, (x, v, ax, m) => ((m === 'face' || m === 'body') && (camazotzSlash(ax, v, 0.42, -0.02, 0.7, 0.14, 0.055) || camazotzSlash(ax, v, 0.44, -0.12, 0.64, -0.02, 0.045) || camazotzSlash(ax, v, 0.36, 0.44, 0.52, 0.52, 0.045)) ? 'orange' : undefined));
const camazotzmictlan = face({ orange: '#f47820', violet: '#8c50b4', pink: '#f08898', teal: '#1c84a4', lime: '#c4cc2c' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'crown') return; const r = disc((ax - 0.47) * 0.9 + (v - 0.17) * 0.4, (v - 0.17) * 0.9 - (ax - 0.47) * 0.4, 0.23, 0.15);
  if (r < 0) return v > 0.24 ? 'lime' : 'orange'; if (v > 0.24 && r < 0.08 && ax < 0.5) return 'teal'; if (v > 0.05 && ax > 0.6) return x > 0 ? 'violet' : 'orange';
  const w = v + 0.12 - 0.7 * ax * ax; if (ax > 0.18 && v > -0.36) { if (abs(w + 0.03) < 0.035) return 'violet'; if (abs(w - 0.05) < 0.035) return x > 0 ? 'orange' : 'pink'; if (ax > 0.6 && v < 0.0) return v < -0.16 ? 'teal' : 'pink'; }
});

// Raw Studio: Anubis. Pale and orange bars; tears of paint under the eyes, a violet bridge to the nose.
const anubiswob = face({ white: '#f4f4f4' }, (x, v, ax, m) => (m === 'eye' && disc((ax - 0.42) * 0.94 + (v - 0.27) * 0.34, (v - 0.27) * 0.94 - (ax - 0.42) * 0.34, 0.14, 0.05) < 0 ? 'white' : undefined));
const anubiscarbon = face({ white: '#f0ecdc' }, (x, v, ax, m) => (m === 'body' && v > 0.6 && ax < 0.13 ? 'white' : undefined), -0.4);
const anubismictlan = face({ violet: '#7c3c9c', orange: '#f47820', teal: '#2c8cac', pink: '#f07088', ink: '#242226', red: '#d84428' }, (x, v, ax, m) => {
  if (m === 'brow' && v > 0.76) return 'orange'; if (m === 'stripe') { const i = floor((v + 1.1) / 0.2); return i % 3 === 1 ? 'orange' : i % 3 === 2 ? 'teal' : undefined; }
  if (m !== 'face') return; if (disc(ax - 0.2, v + 0.03, 0.035, 0.07) < 0) return 'orange'; if (disc(ax - 0.33, v + 0.07, 0.035, 0.08) < 0) return 'teal'; if (disc(ax - 0.47, v + 0.02, 0.035, 0.07) < 0) return 'pink';
  if (hypot(ax - 0.57, v - 0.05) < 0.035 || hypot(ax - 0.4, v + 0.18) < 0.03) return 'ink'; if (v < 0.36 && v > -0.16 && ax < 0.035 + 0.14 * abs(v - 0.06)) return 'violet';
});

// Raw Studio: Snawfus. An orange patch round each eye, black behind the scrolls and down the sides.
const snawfusmictlan = face({ orange: '#f47c1c', ink: '#28262a', violet: '#8450ac', teal: '#2484b0', gold: '#f0c02c' }, (x, v, ax, m) => {
  const p = (ax - 0.4) * 0.92 + (v - 0.2) * 0.4, q = (v - 0.2) * 0.92 - (ax - 0.4) * 0.4; if (m === 'lash') { const i = floor((atan2(ax - 0.41, 0.18 - v) + 1.2) / 0.5); return i === 1 || i === 3 ? 'teal' : i === 4 ? 'violet' : undefined; }
  if (m === 'flower') return hypot(x, v - 0.42) < 0.05 ? 'gold' : undefined; if (m !== 'body') return;
  if (disc(p, q - 0.03, 0.23, 0.15) < 0 || camazotzSlash(ax, v, 0.52, 0.32, 0.62, 0.56, 0.11)) return 'orange'; return v < -0.42 && (ax > 0.42 || v < -0.6) || ax > 0.7 && v < 0.1 ? 'ink' : undefined;
}, -0.6);

// Raw Studio: Baphomet. Blue round the eyes, orange and violet along the cheeks, black under the coat.
const baphometmictlan = face({ blue: '#1c8cc4', ink: '#28262a', orange: '#f47820', violet: '#9c70c0', gold: '#f0c838' }, (x, v, ax, m) => {
  if (m !== 'body') return; const p = (ax - 0.4) * 0.9 + (v - 0.28) * 0.43, q = (v - 0.28) * 0.9 - (ax - 0.4) * 0.43;
  if (disc(p, q - 0.02, 0.26, 0.17) < 0) return 'blue'; if (v < -0.62 - 0.12 * sin(x * 13)) return 'ink'; if (ax > 0.34 && v < -0.02 && v > -0.4) { const s = abs(ax * 9 - round(ax * 9)); if (s < 0.24 && noise(ax * 7, 1, 1, 3) > 0.4) return ax < 0.5 ? 'violet' : 'gold'; }
}, -0.6);

// Raw Studio: Bastet. Bars of four colors, drops of paint over the nose and by the eyes, a black lower jaw.
const bastetmictlan = face({ pink: '#f0607c', teal: '#1c90c4', orange: '#f47820', ink: '#242226', violet: '#8c5cb8' }, (x, v, ax, m) => {
  if (m === 'bar') { const i = floor((ax > abs(v + 0.08) ? v : x) * 5.4 + 20.5) % 4; return i === 0 ? 'pink' : i === 1 ? 'teal' : i === 2 ? 'orange' : undefined; } if (m !== 'face') return;
  if (v < -0.5 + 0.05 * sin(x * 26) + (abs(ax - 0.15) < 0.035 ? 0.12 : 0)) return 'ink'; if (disc(ax - 0.12, v - 0.24, 0.045, 0.08) < 0) return 'orange'; if (disc(x, v - 0.22, 0.05, 0.1) < 0) return 'teal';
  if (x > 0) { if (disc(x - 0.5, v + 0.14, 0.04, 0.08) < 0) return 'pink'; if (disc(x - 0.62, v + 0.08, 0.045, 0.1) < 0) return 'violet'; if (hypot(x - 0.38, v + 0.13) < 0.035 || hypot(x - 0.72, v - 0.02) < 0.04) return 'ink'; }
}, -0.6);

// Verdigris: copper showing through where the patina has worn off, mostly on the hood and round the rim.
const willieverdigris = { paints: { copper: '#7c4836', pale: '#48b4b4' }, mark(x, y, z, m) { if (m === 'eye' || m === 'nose' || m === 'cheek' || m === 'ear') return; const h = noise(x * 3.2, y * 3.2, z * 3.2, 11); return h > 0.68 ? 'copper' : h < 0.24 ? 'pale' : undefined; } };

// Red bleeding down the forehead from the jewel to the eyes.
const oldboycoagula = face({ red: '#c4505a' }, (x, v, ax, m) => { if (m === 'jewel') return; const h = noise(x * 7, v * 7, 1, 5); if (v > 0.24 && ax < 0.1 + 0.34 * max(0, v - 0.24) + 0.16 * (h - 0.4)) return 'red'; if (h > 0.56 && v < 0.24 && v > -0.12 && ax < 0.5) return 'red'; });

const spot = (x, v, a, b, r, q = r) => disc(x - a, v - b, r, q) < 0;

// Sailor Doom: make-up and masks.
const sailordoomlash = face({ ink: '#2a2730' }, (x, v, ax, m) => { if (m === 'face' && line(ax, v, 0.52, -0.12, 0.6, -0.17, 0.025) < 0) return 'ink'; });
const sailordoomsummer = face({ pink: '#e8207c', palm: '#d8a878' }, (x, v, ax, m) => {
  if (m === 'body') return v < -0.2 && noise(x * 3, v * 3, 2, 4) > 0.56 ? 'pink' : ax > 0.5 && v < 0.5 && v > 0.1 && ax < 0.9 ? 'pink' : disc(ax - 0.24, v - 0.86, 0.12, 0.07) < 0 ? 'pink' : undefined;
  if (m !== 'face') return;
  if (spot(ax, v, 0.56, -0.18, 0.045)) return 'pink';
  if (min(line(x, v, 0.36, -0.62, 0.4, -0.44, 0.018), line(x, v, 0.29, -0.46, 0.4, -0.42, 0.02), line(x, v, 0.4, -0.42, 0.51, -0.47, 0.02), line(x, v, 0.4, -0.42, 0.45, -0.36, 0.02)) < 0) return 'palm';
});
const sailordoomgrill = face({ navy: { c: '#2f3150', matte: true }, lash: '#1a1a26', pink: '#e07c98' }, (x, v, ax, m) => {
  if (m === 'face') return v > -0.24 - 0.2 * smoothstep(0.1, 0.4, ax) + 0.12 * max(0, ax - 0.5) && v > -0.44 ? 'navy' : disc(x, v + 0.62, 0.13, 0.05) < 0 ? 'pink' : undefined;
  if ((m === 'eye' || m === 'pupil' || m === 'shine') && v > -0.05) return 'lash';
});
const sailordoomburglar = face({ ink: { c: '#1f1c1e', matte: true }, blush: '#e08c70', white: '#f3efdc' }, (x, v, ax, m) => {
  if (m !== 'face') return m === 'body' && v < -0.55 ? (v < -0.86 ? 'white' : ax > 0.62 ? 'ink' : undefined) : undefined;
  if (disc(ax - 0.36, v + 0.08, 0.31, 0.27) < 0 || max(abs(v + 0.02) - 0.1, ax - 0.3) < 0) return 'ink';
  const s = v + 0.66 - 0.6 * x * x;
  if (rect(x + 0.02, v + 0.6, 0.05, 0.035) < 0) return 'white';
  if (max(abs(s) - 0.055 + 0.04 * ax, ax - 0.48) < 0 || line(ax, v, 0.44, -0.55, 0.56, -0.5, 0.022) < 0) return 'ink';
  if (spot(ax, v, 0.56, -0.42, 0.13, 0.1) || spot(x, v, 0, -0.42, 0.06)) return 'blush';
});
const smoothstep = (a, b, t) => { const k = max(0, min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

// Joypie: cheeks, stitches, sauce.
const joypieweekachu = face({ red: '#cc1c3c' }, (x, v, ax, m) => { if (m === 'body' && spot(ax, v, 0.64, -0.6, 0.15)) return 'red'; });
const joypiescrow = face({ ink: '#1f1d20', blush: '#a88088' }, (x, v, ax, m) => {
  if (m === 'brow') return x > 0 ? 'ink' : undefined;
  if (m !== 'body') return;
  if (min(line(x, v, 0.42, 0.08, 0.44, 0.36, 0.04), line(ax, v, 0.52, -0.1, 0.62, -0.05, 0.03), line(ax, v, 0.24, -0.68, 0.42, -0.62, 0.035), line(ax, v, 0.33, -0.56, 0.35, -0.74, 0.03)) < 0 || (x > 0 && line(ax, v, 0.28, 0.22, 0.6, 0.24, 0.04) < 0)) return 'ink';
  if (spot(ax, v, 0.66, -0.6, 0.17, 0.14)) return 'blush';
});
const joypiebawler = face({ slit: '#eee03c' }, (x, v, ax, m) => { if ((m === 'eye' || m === 'shine') && rect(ax - 0.39, v + 0.26, 0.04, 0.12, 0.03) < 0) return 'slit'; });
const joypiesundae = face({ sauce: '#241a1c', orange: '#f0b488', yellow: '#ecdf6a' }, (x, v, ax, m, a, b, z) => {
  if (m !== 'body') return m === 'wisp' && x > 0 ? 'sauce' : undefined;
  if (v > 0.66 - 0.06 * sin(x * 9) || stroke(x, v, [-0.42, 0.7, -0.45, 0.4, -0.44, 0.0], 0.11 - 0.08 * smoothstep(0.4, -0.1, v)) < 0 || stroke(x, v, [0.22, 0.8, 0.17, 0.42, 0.24, 0.16, 0.42, 0.04, 0.66, -0.06, 0.72, -0.36], 0.11) < 0 || poly(x, v, [0.62, 0.9, 1.2, 0.9, 1.2, 0.1, 0.8, -0.1, 0.72, 0.36]) < 0 || spot(x, v, 0.66, -0.68, 0.12, 0.09)) return 'sauce';
  if (spot(ax, v, 0.44, -0.62, 0.13, 0.11)) return 'orange';
  if (spot(x, v, 0, -0.86, 0.17, 0.1)) return 'yellow';
});
const joypiemogo = face({ skin: '#eebcb4' }, (x, v, ax, m) => { if (m === 'body' && (disc(ax - 0.46, v + 0.2, 0.27, 0.28) < 0 || disc(ax - 0.5, v + 0.44, 0.17, 0.1) < 0 || disc(x, v + 0.74, 0.19, 0.22) < 0)) return 'skin'; });

// Dead Kitty: lashes, and what is left of the other eye.
const lashes = (x, v) => min(line(x, v, -0.64, 0.5, -0.7, 0.62, 0.035), line(x, v, -0.52, 0.52, -0.52, 0.68, 0.038), line(x, v, -0.4, 0.5, -0.34, 0.62, 0.035));
const deadkittyclay = face({ red: '#dc242a', dark: '#9c1820' }, (x, v, ax, m) => {
  if (m === 'body' && lashes(x, v) < 0) return 'red';
  if (m === 'skull' && disc((x - 0.46) * 0.9 + (v - 0.14) * 0.44, (v - 0.14) * 0.9 - (x - 0.46) * 0.44, 0.13, 0.2) < 0) return noise(x * 9, v * 9, 1, 6) > 0.58 ? 'dark' : 'red';
});
const deadkittymono = face({ red: '#dc242a' }, (x, v, ax, m) => {
  if (m === 'body' && lashes(x, v) < 0) return 'red';
  if (m !== 'skull') return;
  const p = x - 0.46, q = (v - 0.13) * 0.85, r = hypot(p, q), a = atan2(q, p) / (2 * PI), t = r / 0.085 - a;
  if (r < 0.2 && abs(t - round(t)) < 0.33) return 'red';
});
const deadkittydora = face({ mouth: '#b01c2a', ink: '#1d1c20' }, (x, v, ax, m) => {
  if (m === 'body' && x < 0 && poly(x, v, [-0.86, -0.4, -0.12, -0.42, -0.12, -0.82, -0.5, -0.84, -0.78, -0.68]) < 0) return 'mouth';
  if (m === 'skull' && min(line(x, v, 0.36, 0.24, 0.56, 0.0, 0.045), line(x, v, 0.56, 0.24, 0.36, 0.0, 0.045)) < 0) return 'ink';
});
const deadkittydidi = face({ red: '#d8283c' }, (x, v, ax, m) => {
  if (m === 'skull' && (abs(disc(x - 0.38, v - 0.12, 0.09, 0.13)) < 0.03 && x > 0.35 || line(x, v, 0.34, -0.01, 0.34, 0.25, 0.03) < 0 || line(x, v, 0.58, -0.01, 0.58, 0.1, 0.032) < 0 || spot(x, v, 0.58, 0.2, 0.038))) return 'red';
});
const deadkittynezuko = face({ green: '#6cb830', dark: '#3f7c1c', pink: '#ee8c94', ink: '#2a1a1e' }, (x, v, ax, m) => {
  if (m === 'body' && x < 0) { const p = (x + 0.3) * 0.98 + (v + 0.52) * 0.2, q = (v + 0.52) * 0.98 - (x + 0.3) * 0.2; if (rect(p, q, 0.25, 0.12, 0.03) < 0) return abs(p) < 0.025 ? 'dark' : 'green'; }
  if (m === 'skull') return disc(x - 0.46, v - 0.14, 0.045, 0.09) < 0 ? 'ink' : disc(x - 0.46, v - 0.14, 0.13, 0.15) < 0 ? 'pink' : undefined;
});

// Bad Kitty: her four moods.
const badHeart = (p, q, k) => min(disc(abs(p) - 0.4 * k, q - 0.25 * k, 0.55 * k), max(abs(p) * 0.75 - (q + 1.0 * k) * 0.66, q - 0.3 * k)) ;
const badGlasses = (x, v) => {
  const p = (x + 0.72) * 0.66 + (v - 0.5) * 0.75, q = (v - 0.5) * 0.66 - (x + 0.72) * 0.75, a = badHeart(abs(p) - 0.22, q, 0.2);
  return a < -0.055 ? 'green' : a < 0 || max(abs(p) - 0.1, abs(q) - 0.05) < 0 ? 'purple' : undefined;
};
const badHands = (x, v) => {
  const f = min(disc(x + 0.36, v + 0.6, 0.18, 0.14), line(x, v, -0.38, -0.5, -0.34, -0.26, 0.06));
  if (f < 0) return f > -0.028 || (v < -0.52 && abs(((x + 0.36) / 0.09) - round((x + 0.36) / 0.09)) < 0.16) ? 'fold' : 'fist';
  if (min(disc(x - 0.42, v + 0.5, 0.15, 0.09), disc(x - 0.28, v + 0.55, 0.09, 0.12), disc(x - 0.54, v + 0.42, 0.1, 0.12)) < 0) return hypot(x - 0.44, v + 0.5) < 0.07 ? 'mint2' : 'mint';
};
const BAD_PAINT = { ink: '#1d1c20', green: '#5cc83c', purple: '#7c40b8', fist: '#fbf8f5', fold: '#a49c98', mint: '#a8dcea', mint2: '#80c0d4', red: '#dc2838' };
const badkittyog = face(BAD_PAINT, (x, v, ax, m) => { if (m !== 'body') return; if (spot(ax, v, 0.4, 0.02, 0.13, 0.18)) return 'ink'; return badGlasses(x, v) ?? badHands(x, v); });
const badkittywatsup = face({ ...BAD_PAINT, green: '#2f9c34' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (spot(ax, v, 0.4, 0.0, 0.13, 0.18) || stroke(ax, v, [0.18, 0.24, 0.36, 0.34, 0.56, 0.27, 0.62, 0.18], 0.05) < 0) return 'ink';
  const p = abs(x + 0.18), q = abs(v - 0.58);
  if (stroke(p, q, [0.04, 0.17, 0.05, 0.05, 0.17, 0.04], 0.025) < 0) return 'red';
  return badGlasses(x, v) ?? badHands(x, v);
});
const badkittyyami = face({ ink: '#1d1c20', blue: '#3aa8ec', purple: '#7a44c0', orange: '#f27a1c', red: '#e02430', white: '#f5f2ee', pink: '#ee5c80', yellow: '#f6c41c' }, (x, v, ax, m) => {
  if (m === 'knot') return spot(ax, v, 0.0, 0, 0.01) ? 'ink' : undefined;
  if (m !== 'body' && m !== 'nose') return;
  const e = hypot(ax - 0.46, v - 0.06), a = atan2(v - 0.06, ax - 0.46);
  if (e < 0.1 + 0.035 * cos(a * 8)) return 'orange';
  if (e < 0.15) return 'purple';
  if (e < 0.18) return 'blue';
  if (e < 0.235) return 'purple';
  if (e < 0.29 + 0.02 * cos(a * 9)) return 'blue';
  const t = max(ax * 0.86 + (v + 0.02) * 0.5, -(v + 0.36));
  if (t < 0) return t > -0.07 ? 'red' : 'white';
  if (m === 'nose') return 'white';
  const g = v + 0.62 - 0.12 * x * x;
  if (ax < 0.72 && (abs(g) < 0.035 || (abs(g) < 0.1 && abs(x / 0.14 - round(x / 0.14)) < 0.17))) return 'ink';
  if (v > 0.2 && e < 0.42 && e > 0.33 && abs(a * 2.2 - round(a * 2.2)) < 0.32) return 'pink';
  if (abs(x) * 1.2 + abs(v - 0.3) < 0.13) return 'yellow';
  if (badHeart(x, v - 0.62, 0.12) < 0) return 'pink';
  if (stroke(x, v, [-0.66, 0.5, -0.56, 0.62, -0.36, 0.6, -0.22, 0.5], 0.04) < 0) return 'purple';
  if (spot(x, v, -0.2, 0.74, 0.1, 0.05) || spot(x, v, -0.8, 0.6, 0.05, 0.1)) return 'blue';
  if (spot(x, v, 0.1, 0.8, 0.1, 0.045) || spot(x, v, -0.66, 0.74, 0.05, 0.08)) return 'orange';
  if (spot(ax, v, 0.32, -0.84, 0.17, 0.045)) return 'yellow';
  if (spot(ax, v, 0.52, -0.92, 0.17, 0.04)) return 'pink';
});
const badkittyoddie = face({ navy: '#22223c', white: '#f6f3ec', pink: '#dc3478', tongue: '#f27cac' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  for (const c of [-0.42, 0.42]) {
    const d = max(disc(x - c, v + 0.1, 0.29, 0.42), -(v + 0.1));
    if (d < 0) return d > -0.07 || disc(x - c + 0.08, v - 0.16, 0.12, 0.11) < 0 ? 'navy' : 'white';
  }
  const s = max(disc(x, v + 0.36, 0.52, 0.5), v + 0.36 + 0.06 * (1 - x * x));
  if (s < 0) return s > -0.075 ? 'navy' : disc(x - 0.12, v + 0.8, 0.26, 0.15) < 0 ? 'tongue' : 'pink';
});

// Chainsawjams: a rainbow blade, and warpaint.
const RAINBOW = ['blue', 'green', 'yellow', 'orange'];
const chainsawjamsunicorn = face({ blue: '#2450b4', green: '#2c9c3c', yellow: '#f6cc1c', orange: '#f0801c' }, (x, v, ax, m, a, y, z) => { if (m === 'blade') return RAINBOW[max(0, min(3, floor((N(y, z) - 0.42) / 0.12)))]; });
const chainsawjamsunit = face({ red: '#e8341c', green: '#7cdc3c' }, (x, v, ax, m, a, y, z) => {
  if (m === 'blade' || m === 'tooth') return N(y, z) < 0.62 ? 'green' : undefined;
  if (m === 'face' && min(line(ax, v, 0.62, -0.14, 0.68, -0.36, 0.03), line(ax, v, 0.5, -0.16, 0.54, -0.42, 0.03), line(ax, v, 0.28, 0.2, 0.36, 0.34, 0.03)) < 0) return 'red';
});

// The painted skull on Mictlan: petals of dots round black eyes, straps that swap color in the middle.
const karasuDots = [[-0.62, 0.6, 1], [-0.58, 0.38, 1], [-0.4, 0.31, 1], [-0.2, 0.36, 1], [-0.1, 0.5, 1], [-0.12, 0.66, 1], [0.1, 0.68, 0], [0.12, 0.5, 0], [0.26, 0.35, 0], [0.42, 0.31, 0], [0.56, 0.38, 0], [0.64, 0.52, 0]];
const karasumictlan = face({ cyan: '#28b4c4', violet: '#6a34b8', pink: '#f0349c', gold: '#f0c020', orange: '#f07820' }, (x, v, ax, m, X, y, z) => {
  if (m === 'strap') return v > 0.3 ? (x < 0 ? 'violet' : 'cyan') : (x < 0.08) === (v > -0.15) ? 'cyan' : 'violet';
  if (m === 'face') for (const [a, b, g] of karasuDots) if (disc(x - a, v - b, 0.055) < 0) return g ? 'gold' : 'orange';
  if (m !== 'body') return;
  if (v < -0.62 && x < 0.35) return 'pink';
  return noise(X * 1.6, y * 1.6, z * 1.6, 4) > 0.52 ? 'cyan' : undefined;
}, -9);

// A red spill across one eye.
const karasudeathwish = face({ red: '#d02c34' }, (x, v, ax, m) => { if (m !== 'pupil' && hypot(x + 0.42, (v - 0.52) * 1.3) + 0.12 * noise(x * 6, v * 6, 1, 2) < 0.4 && v > 0.27) return 'red'; });

// The rose on his cloak.
const karasubaldy = face({ red: '#e02c3c' }, (x, v, ax, m) => { if ((m === 'body' || m === 'face') && disc(x - 0.7, v + 0.76, 0.15, 0.13) < 0) return 'red'; }, -9);

// Tapioca pearls all over the sides.
const littaro = { paints: { pearl: '#1c1824' }, mark(x, y, z, m) {
  if (m !== 'body' || z > 1.12) return;
  const [u, w] = abs(x) > abs(y) ? [y + (x > 0 ? 0.35 : 0.1), z] : [x, z], k = 0.56, j = floor(w / 0.4), i = floor(u / k + (j % 2) * 0.5);
  const a = (i + 0.5 - (j % 2) * 0.5) * k + 0.05 * sin(i * 5 + j * 3), b = (j + 0.5) * 0.4 + 0.04 * cos(i * 4 + j);
  return disc(u - a, w - b, 0.2, 0.155) < 0 ? 'pearl' : undefined;
} };

// Its top was poured white and runs down into the teal.
const liticedup = { paints: { white: '#eef4f4' }, mark(x, y, z, m) { if (m === 'body' && x < -0.42 + 0.34 * max(0, z - 0.7) * 2.4 + 0.3 * (noise(x * 5, y * 5, z * 5, 3) - 0.5)) return 'white'; } };

// The bandless one with a scream in the glass.
const scythescream = face({ white: '#f2f2f0', black: '#141416' }, (x, v, ax, m) => {
  if (m !== 'glass') return;
  const w = v + 0.07;
  if (disc(x + 0.33, w - 0.08, 0.14, 0.19) < 0 || disc(x - 0.44, w - 0.26, 0.15, 0.16) < 0) return 'black';
  if (disc(x - 0.06, w + 0.06, 0.15, 0.16) < 0 || w < -0.44 + 0.09 * sin(x * 16) + 0.04 * sin(x * 31)) return 'black';
  return 'white';
});

// Red hearts and glitter adrift in the dark.
const scythehearts = face({ red: '#d01c20', dust: '#b8a8a8' }, (x, v, ax, m) => {
  if (m !== 'glass') return;
  const w = v + 0.07;
  for (const [a, b, r] of [[-0.36, 0.26, 0.15], [0.3, 0.34, 0.17], [0.52, -0.02, 0.14], [-0.2, -0.36, 0.15], [-0.62, 0.02, 0.1], [0.12, -0.46, 0.12]]) { const p = abs(x - a) / r, q = (w - b) / r; if (hypot(p - 0.45, q - 0.3) < 0.62 || (q < 0.35 && p < (q + 1.05) * 0.78)) return 'red'; }
  if (hypot(x + 0.45, w + 0.22) < 0.2 && noise(x * 22, w * 22, 1, 2) > 0.55) return 'dust';
});

// Labels for the crown caps, drawn as somebody would with a fine brush.
const nukaScript = [
  [-0.4, 0.06, -0.36, 0.34, -0.23, 0.08, -0.17, 0.36], [-0.11, 0.25, -0.1, 0.11, 0.01, 0.11, 0.03, 0.25], [0.1, 0.08, 0.13, 0.36], [0.25, 0.26, 0.13, 0.18, 0.25, 0.09], [0.4, 0.24, 0.32, 0.23, 0.31, 0.12, 0.4, 0.12], [0.41, 0.26, 0.42, 0.1, 0.47, 0.08],
  [-0.44, -0.05, -0.26, 0.01, -0.05, -0.02, 0.16, 0.0, 0.43, 0.0],
  [-0.17, -0.14, -0.27, -0.12, -0.32, -0.24, -0.27, -0.35, -0.15, -0.34], [-0.06, -0.18, -0.08, -0.31, 0.03, -0.32, 0.04, -0.18, -0.06, -0.18], [0.13, -0.1, 0.11, -0.33], [0.29, -0.19, 0.21, -0.2, 0.2, -0.31, 0.29, -0.31], [0.3, -0.17, 0.32, -0.33, 0.37, -0.34],
];
const crownlabel = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'label' && z > 0.9 ? draw(x, y - 0.04) : undefined; } });
const crownnuka = crownlabel({ white: '#f6f0ee' }, (x, w) => (nukaScript.some((p) => stroke(x, w, p, 0.026) < 0) ? 'white' : undefined));
const crowngrape = crownlabel({ grape: '#b41cc0', stalk: '#5a4428' }, (x, w) => {
  if (stroke(x, w, [-0.05, 0.36, 0.05, 0.3, 0.01, 0.2], 0.03) < 0) return 'stalk';
  for (const [a, b] of [[-0.18, 0.12], [-0.06, 0.13], [0.06, 0.13], [0.18, 0.12], [-0.12, 0.0], [0, 0.0], [0.12, 0.0], [-0.06, -0.12], [0.06, -0.12], [0, -0.24]]) if (hypot(x - a, w - b) < 0.066) return 'grape';
});
const crownPoints = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i) => { const a = PI / 2 + 0.2 + (i * PI) / 5, r = i % 2 ? 0.14 : 0.32; return [r * cos(a), r * sin(a)]; });
const crownstar = crownlabel({ white: '#f4efe4' }, (x, w) => (poly(x, w, crownPoints) - 0.03 < 0 ? 'white' : undefined));
const crownpop = crownlabel({ red: '#e04048', blue: '#24409c' }, (x, w) => {
  const s = 0.06 * sin(x * 7);
  if (hypot(x, w) > 0.41) return;
  return w > 0.045 + s ? 'red' : w < -0.07 + s ? 'blue' : undefined;
});

// The twisted key turned straight again, so that ribbon and drips follow its edges.
const untwist = (x, y, z) => { const t = min(1, z / 1.06), a = 0.38 * t * (0.55 + 0.45 * t), c = cos(a), s = sin(a), w = 1 - 0.38 * t - 0.26 * t * (1 - t); return [(x * c + y * s) / w, (y * c - x * s) / w]; };
const spiralgift = { paints: { ribbon: '#4c9c80', dot: '#a08c80' }, mark(x, y, z, m) {
  const [p, q] = untwist(x, y, z), top = m === 'top';
  if (top ? min(abs(p), abs(q)) < 0.2 : abs(abs(p) > abs(q) ? q : p) < 0.2) return 'ribbon';
  if (top) return hypot(abs(p) - 0.58, abs(q) - 0.58) < 0.12 ? 'dot' : undefined;
  const u = abs(p) > abs(q) ? q : p;
  return min(hypot(abs(u) - 0.55, (z - 0.72) * 1.1), hypot(abs(u) - 0.72, (z - 0.32) * 1.1), hypot(abs(u) - 0.36, (z - 0.3) * 1.1)) < 0.075 ? 'dot' : undefined;
} };
const spiralblood = { paints: { blood: '#c0141c', blush: '#f4b8b8' }, mark(x, y, z, m) {
  if (m === 'top') return;
  const [p, q] = untwist(x, y, z), side = abs(p) > abs(q), u = side ? q : p, i = floor(u * 2.2), a = (i + 0.5) / 2.2, h = 0.18 + 0.14 * noise(i * 3.7, side ? 5 : 1, 2, 3);
  if (z < 0.16 || (abs(u - a) < 0.085 && z < h + 0.14)) return 'blood';
  for (const [b, c] of side ? [[-0.45, 0.56], [0.1, 0.62], [0.6, 0.55]] : [[-0.68, 0.52], [-0.2, 0.56], [0.24, 0.52], [0.64, 0.57]]) if (disc(u - b, z - c - 0.02, 0.085, 0.105) < 0) return 'blood';
  return !side && z < 0.56 + 0.1 * p ? 'blush' : undefined;
} };

// Stitches scratched into the torn throat.
const ROADCUT = [[-0.84, -0.97, -0.3, -0.76], [-0.78, -0.82, -0.7, -1.02], [-0.66, -0.78, -0.6, -0.98], [-0.55, -0.74, -0.49, -0.94], [-0.44, -0.71, -0.38, -0.9]];
const roadcut = (paints) => face(paints, (x, v, ax, m) => { if (m === 'throat') return ROADCUT.some((s) => line(x, v, ...s, 0.026) < 0) ? 'cut' : noise(x * 9, v * 9, 1, 3) > 0.6 && paints.stain ? 'stain' : undefined; }, -9);
const roadkillwound = roadcut({ cut: '#a81c48', stain: '#d88098' });
const roadkillink = roadcut({ cut: '#7c1434', stain: '#a84060' });
// Ink blots on the clear half only.
const roadkillblots = { paints: { ink: '#161618' }, mark(x, y, z, m) { if ((m === 'fur' || m === 'body') && x > -0.06 && noise(x * 3.4 + 2, y * 3.4, z * 3.4, 7) > 0.56) return 'ink'; } };

// Kyler's killer whale patches.
// Pale spots across the whale's back.
const kylerspots = face({ spot: '#7484c4' }, (x, v, ax, m) => { if (m === 'body' && min(hypot(ax - 0.26, v - 0.78), hypot(ax - 0.62, v - 0.72), hypot(ax - 0.24, v - 0.52), hypot(ax - 0.5, v - 0.95)) < 0.066) return 'spot'; }, -9);
const kylerorca = { paints: { white: '#ecebe6' }, mark(x, y, z, m) { if (m === 'back') return 'white'; } };

/** Splashes of blood over the wrappings; the tips of the teeth are dipped in it. */
const decofSplash = (x, y, z, k) => noise(x * 3.1 + 7, y * 3.1, z * 3.1, 12) > k || noise(x * 6.3, y * 6.3 + 4, z * 6.3, 31) > k + 0.12;
const decofblood = { paints: { blood: '#b4142c' }, mark(x, y, z, m) { return (m === 'body' && decofSplash(x, y, z, 0.66)) || (m === 'tooth' && y * 0.66 + (z - 0.6) * 0.7513 + 0.9 < 0.4 - 0.62 * x * x + 0.1 * noise(x * 9, 1, 2, 5)) ? 'blood' : undefined; } };
const decofnile = { paints: { blood: '#8c1428' }, mark(x, y, z, m) { return m === 'body' && decofSplash(x, y, z, 0.7) ? 'blood' : undefined; } };
const decofScraps = speck(['teal', 'grey', 'pink', 'grey', 'gold', 'grey', 'red'], 6, 0.42, 9);
const decofplastic = { paints: { teal: '#6cc8c4', pink: '#dc70a8', gold: '#dcbc4c', red: '#d85c4c', grey: '#a0a4a8' }, mark(x, y, z, m) { return m === 'body' ? decofScraps(x, y, z) : undefined; } };

const blankv3neon = { paints: { neon: '#4ce46c' }, mark(x, y, z, m) { return m === 'body' && max(abs(x), abs(y)) > 0.8 ? 'neon' : undefined; } };

// Old Scratch: lines around the mask and the eyes; paint on the brow; spots.
const scratchEdge = (x, v) => min(disc(abs(x) - 0.39, v - 0.24, 0.42, 0.42), rect(x, v + 0.06, 0.74, 0.38, 0.24));
const scratchneon = face({ neon: '#4ce46c' }, (x, v, ax, m) => {
  if (m === 'mask' || m === 'body') return abs(scratchEdge(x, v) + 0.01) < 0.05 ? 'neon' : undefined;
  if (m === 'eye' || m === 'eyeb') return disc(ax - 0.37, v - 0.26, 0.09, 0.13) > 0 ? 'neon' : undefined;
}, -0.2);
const scratchmictlan = { paints: { lime: '#a8cc34', pink: '#ec5490', orange: '#ec7c34', teal: '#2c94a0', violet: '#4c3c94' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (z > 0.8) return disc(x, y - 0.5, 0.1, 0.17) < 0 ? 'lime' : disc(abs(x) - 0.24, y - 0.52, 0.06, 0.14) < 0 ? 'pink' : disc(abs(x) - 0.4, y - 0.6, 0.06, 0.1) < 0 ? 'orange' : undefined;
  const [u, w] = flat(x, y, z), i = floor(w * 4), p = u * 3 + i * 0.5, j = floor(p);
  return disc((p - j - 0.5) / 3, (w * 4 - i - 0.5) / 4, 0.07, 0.1) < 0 ? ['teal', 'violet', 'orange', 'lime'][(i + j * 3 + 40) % 4] : undefined;
} };
const scratchDots = speck(['ink'], 3.6, 0.36, 4);
const scratchtaro = { paints: { ink: '#1f1d22', gold: '#e4b43c' }, mark(x, y, z, m) {
  if (m === 'body') return scratchDots(x, y, z);
  if (m !== 'tooth') return;
  const v = V(y, z);
  return v > -0.56 + 0.28 * x * x + 0.04 * sin(x * 13) ? 'gold' : hypot(((x * 5 + 40) % 1) - 0.5, (v + 0.71 - 0.28 * x * x) * 5) < 0.34 ? 'ink' : undefined;
} };
const scratch2sprinkles = { paints: { navy: '#2c3c9c', red: '#c42c3c', green: '#4c7c5c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const [u, w] = flat(x, y, z), i = floor(u * 3), j = floor(w * 3), h = noise(i * 5.7, j * 3.9, 1, 3), a = h * 6.3, p = u - (i + 0.5) / 3, q = w - (j + 0.5) / 3;
  return line(p, q, -0.06 * cos(a), -0.06 * sin(a), 0.06 * cos(a), 0.06 * sin(a), 0.03) < 0 ? ['navy', 'red', 'green'][floor(h * 97) % 3] : undefined;
} };

const blankheart = { paints: { heart: '#d8142c' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.9) return;
  const p = abs((x + 0.22) * 0.95 + (y + 0.55) * 0.3), q = (y + 0.55) * 0.95 - (x + 0.22) * 0.3;
  return min(disc(p - 0.065, q - 0.05, 0.075), max(p * 0.75 + abs(q - 0.05) * 0.66 - 0.1, q - 0.06)) < 0 ? 'heart' : undefined;
} };

// --- Sludgekidd: Bheezlebun: blood round the mouth of the rabbit of Caerbannog ---
const BHEEZLEBUN_SPOTS = [-0.62, 0.42, 0.1, -0.74, -0.42, 0.09, 0.7, -0.5, 0.12, 0.62, 0.46, 0.08, -0.36, 0.62, 0.07, 0.4, 0.78, 0.06, -0.5, -0.78, 0.07];
const bheezlebunblood = face({ blood: '#b01822', dark: '#7c0f1a' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'lid') return;
  const k = 0.1 * noise(x * 6, v * 6, 1, 3);
  if (disc(x, v + 0.06, 0.6, 0.5) + k < 0.02) return disc(x, v + 0.02, 0.45, 0.4) < 0 ? 'dark' : 'blood';
  if (min(line(x, v, -0.44, -0.3, -0.48, -0.82, 0.05), line(x, v, 0.36, -0.4, 0.4, -0.72, 0.06), line(x, v, -0.12, -0.5, -0.14, -0.9, 0.05), line(x, v, 0.14, 0.4, 0.2, 0.7, 0.05)) < 0) return 'blood';
  for (let i = 0; i < BHEEZLEBUN_SPOTS.length; i += 3) if (hypot(x - BHEEZLEBUN_SPOTS[i], v - BHEEZLEBUN_SPOTS[i + 1]) < BHEEZLEBUN_SPOTS[i + 2] + k * 0.3) return 'blood';
});

// --- Sludgekidd: Scully: a rainbow poured over the skull ---
const scullyrain = { paints: { red: '#e23a1e', orange: '#ee7a20', gold: '#d2a424', green: '#6f9a2c', blue: '#2c5cc0', violet: '#6c3a9c' }, mark(x, y, z, m) {
  if (m !== 'skull') return;
  const k = 0.16 * (noise(x * 3, y * 3, 1, 5) - 0.5), r = hypot(x - 0.12, y + 0.4) + k;
  if (x + 0.2 * y + k > 0.68) return 'violet';
  if (y + 0.5 * x + k > 0.62) return x > 0.42 ? 'violet' : 'blue';
  if (r < 0.34) return 'red';
  if (r < 0.62 && x > -0.4) return 'orange';
  return x < -0.52 - k ? 'green' : 'gold';
} };

// --- Gothcaps: Sunken Mason: OBEY in dripping letters over a red spill, and red thrown at black ---
const sunkenmasonword = write([['OBEY', -0.68, 0.42, 0.25, 0.24, -0.05]]);
const sunkenmasonspots = speck(['red'], 5, 0.42, 6);
const sunkenmasonobey = { paints: { ink: '#1d2119', red: '#d8301c' }, mark(x, y, z, m) {
  if (m === 'seal') return;
  const front = y < -0.6 && z < 1.0;
  if (front && sunkenmasonword(x, z)) return 'ink';
  const k = 0.16 * (noise(x * 5, y * 5, z * 5, 2) - 0.5);
  if (front) return x > -0.62 + k && x < 0.12 + k && z > 0.1 + 0.55 * abs(sin(x * 9)) || z > 0.78 + k && x < 0.5 ? 'red' : sunkenmasonspots(x, y, z);
  if (z > 0.95 && y < -0.42 + 0.3 * x * x + k * 2 && x < 0.5) return 'red';
  return x < 0.7 || z > 0.9 ? sunkenmasonspots(x + 0.2, y, z) : undefined;
} };
const sunkenmasonblobs = speck(['red'], 2.6, 0.5, 4);
const sunkenmasonstigmata = { paints: { red: { c: '#d8281e', clear: 0.3 } }, mark(x, y, z, m) {
  if (m === 'seal') return;
  if (z < 0.97 && z > 0.62 + 0.34 * sin(x * 5 + y * 4) + 0.4 * (noise(x * 9, y * 9, 1, 3) - 0.5)) return noise(x * 6, y * 6, z * 5, 5) > 0.64 ? undefined : 'red';
  if (z < 0.4 && noise(x * 9, y * 9, z * 3, 4) > 0.7) return 'red';
  if (z > 0.95 && noise(x * 3 + 4, y * 3, 1, 8) > 0.74) return 'red';
  return sunkenmasonblobs(x, y, z) ?? sunkenmasonspots(x, y, z);
} };

// --- Gothcaps: Brimcap V2: milk run over the front ---
const brimcap2milk = { paints: { grape: '#3f2a62' }, mark(x, y, z, m) {
  if (m === 'seal') return;
  if (z > 1.0) return y < -0.38 - 0.16 * sin(x * 7 + 1) && x > -0.36 && x < 0.52 ? 'grape' : undefined;
  if (y > -0.55 || abs(x) > 0.86) return;
  return z > 0.46 - 0.34 * max(0, sin(x * 13 + 0.8)) * (0.6 + 0.4 * sin(x * 4)) && z < 0.7 + 0.14 * sin(x * 6 + 2) ? 'grape' : undefined;
} };

// --- Gothcaps: Sunken Visitor: paint on the masks ---
const sunkenvisitorAt = (x, y) => { const w = y - 0.02, ax = abs(x), p = (ax - 0.27) * 0.85 + (w + 0.02) * 0.53, q = (w + 0.02) * 0.85 - (ax - 0.27) * 0.53; return [w, p, q]; };
const sunkenvisitorSwirl = (p, q) => ((hypot(p, q * 1.2) / 0.088 + atan2(q, p) / (2 * PI)) % 1 + 1) % 1 < 0.5;
const sunkenvisitorCross = (x, w, t) => min(line(x, w, 0.02 + t, 0.58, -t, 0.16, 0.05), line(x, w, -0.16, 0.26 - t, 0.16, 0.28 + t, 0.045));
/** Paint running down from under both eyes: drips at fixed places, each with its own length. */
const SUNKENVISITOR_TEARS = [0.12, -0.4, 0.21, -0.27, 0.3, -0.24, 0.39, -0.08];
const sunkenvisitorTears = (x, w) => { let d = 9; for (let i = 0; i < 8; i += 2) { const u = SUNKENVISITOR_TEARS[i], len = SUNKENVISITOR_TEARS[i + 1] - (x > 0 ? 0.05 * (i & 2) : 0.03); d = min(d, line(abs(x), w, u, -0.17 + (u - 0.12) * 0.7, u, len, 0.042)); } return d; };
const SUNKENVISITOR_DOTS = [-0.36, 0.4, -0.32, 0.26, -0.18, 0.42, -0.14, 0.28, 0.16, 0.3, 0.2, 0.44, 0.34, 0.38, 0.36, 0.25, -0.2, -0.33, 0.2, -0.33, -0.1, -0.42, 0.1, -0.42, 0, -0.52];
const sunkenvisitorjace = { paints: { ink: '#1c1a22', red: '#de2f2c' }, mark(x, y, z, m) {
  if (m !== 'head' || z < 1) return;
  const w = y - 0.02, ax = abs(x);
  if (min(line(ax, w, 0, 0.13, 0.15, 0.26, 0.05), line(ax, w, 0.07, -0.24, 0.13, -0.36, 0.036)) < 0) return 'red';
  for (let i = 0; i < SUNKENVISITOR_DOTS.length; i += 2) if (hypot(x - SUNKENVISITOR_DOTS[i], w - SUNKENVISITOR_DOTS[i + 1]) < 0.04) return 'ink';
} };
const sunkenvisitorcry = { paints: { ink: '#1b1820' }, mark(x, y, z, m) {
  if (m !== 'head' || z < 1) return;
  const w = y - 0.02;
  if (min(sunkenvisitorCross(x, w, 0), sunkenvisitorTears(x, w)) < 0) return 'ink';
} };
const SUNKENVISITOR_DRIPS = [-0.56, 0.44, -0.38, 0.22, -0.2, 0.4, 0, 0.16, 0.2, 0.42, 0.36, 0.26, 0.54, 0.46];
const sunkenvisitorSplash = (x, z) => { let d = max(abs(x) - 0.62, abs(z - 0.72 - 0.05 * sin(x * 9)) - 0.12); for (let i = 0; i < 14; i += 2) d = min(d, line(x, z, SUNKENVISITOR_DRIPS[i], 0.7, SUNKENVISITOR_DRIPS[i], SUNKENVISITOR_DRIPS[i + 1], 0.055)); return d < 0; };
const sunkenvisitorbeige = { paints: { ink: '#1d1b1c', red: '#e02c26', pale: '#b8b4a4' }, mark(x, y, z, m) {
  const [w, p, q] = sunkenvisitorAt(x, y);
  if (z > 1) { if (m === 'eye') return sunkenvisitorSwirl(p, q) ? 'pale' : 'ink'; if (m === 'head') return sunkenvisitorTears(x, w) < 0 ? 'ink' : sunkenvisitorCross(x, w, 0.05) < 0 ? 'red' : undefined; return; }
  if (y < -0.6 && m !== 'head' && sunkenvisitorSplash(x, z)) return 'ink';
} };
const sunkenvisitorDust = speck(['red'], 5, 0.36, 9);
const sunkenvisitorsus = { paints: { ink: '#17151c', red: { c: '#ec3428', clear: 0.35 }, pale: '#e6e4e0' }, mark(x, y, z, m) {
  const [w, p, q] = sunkenvisitorAt(x, y);
  if (z > 1) { if (m === 'eye') return sunkenvisitorSwirl(p, q) ? 'pale' : 'ink'; if (m === 'head') return sunkenvisitorTears(x, w) < 0 ? 'red' : sunkenvisitorCross(x, w, 0.02) < 0 ? 'ink' : undefined; return sunkenvisitorDust(x, y, z); }
  if (m === 'head') return;
  return y < -0.6 && sunkenvisitorSplash(x, z + 0.04) ? 'red' : sunkenvisitorDust(x, y, z);
} };
const SUNKENVISITOR_LEAVES = [-0.52, 0.5, 0.2, 0.14, 0.5, 0.36, 0.16, 0.2, 0.36, -0.5, 0.18, 0.15, -0.42, -0.4, 0.13, 0.17, 0.56, -0.12, 0.09, 0.14];
const sunkenvisitortrip = { paints: { leaf: '#5a6a2c', stem: '#3a4a20' }, mark(x, y, z, m) {
  if (m === 'head' || m === 'eye' || z < 0.95) return;
  for (let i = 0; i < SUNKENVISITOR_LEAVES.length; i += 4) { const d = disc(x - SUNKENVISITOR_LEAVES[i], y - SUNKENVISITOR_LEAVES[i + 1], SUNKENVISITOR_LEAVES[i + 2], SUNKENVISITOR_LEAVES[i + 3]) + 0.12 * (noise(x * 9, y * 9, 1, 2) - 0.5); if (d < 0) return noise(x * 14, y * 14, 2, 3) > 0.6 ? 'stem' : 'leaf'; }
} };

// --- Gothcaps: Pillars: ink let down into clear resin, in pads on top and in columns down the sides ---
/** How deep inside a pad a point of the top lies (0…1), or nothing. */
const pillarsPad = (x, y, seed, k) => {
  const i = floor(x * k), j = floor(y * k);
  let best;
  for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) {
    const r = 0.22 + 0.5 * noise(a * 7.1, b * 3.7, 1, seed), d = hypot(x * k - a - noise(a * 5.3, b * 9.1, 2, seed), (y * k - b - noise(a * 2.9, b * 6.7, 3, seed)) * 1.1);
    if (d < r && r > 0.3) best = max(best ?? 0, 1 - d / r);
  }
  return best;
};
/** Paint for a tall key: top(x, y) on the top, side(along, z) on the walls. */
const pillarsInk = (paints, top, side) => ({ paints, mark(x, y, z) { return z > 1.32 + 0.2 * y ? top(x, y) : abs(x) > abs(y) ? side(y + (x > 0 ? 3 : -3), z) : side(x, z); } });
const pillarsColumn = (a, seed) => noise(a * 5.2, 1, 1, seed) * 0.72 + noise(a * 13, 2, 1, seed) * 0.34;
const PILLARSMIAMI_RUNS = [-0.56, 0.5, 0.07, -0.34, 0.78, 0.045, -0.12, 1.0, 0.04, 0.16, 0.86, 0.045, 0.44, 0.42, 0.075, 0.66, 0.8, 0.05];
const pillarsmiami = pillarsInk({ sky: '#2fb4ea', aqua: '#84e6f6', lilac: '#b888ec', pink: { c: '#f452b8', clear: 0.5 }, plum: { c: '#c43ca4', clear: 0.4 }, deep: { c: '#8444c0', clear: 0.4 }, water: '#5ca4f0' }, (x, y) => {
  const p = pillarsPad(x, y, 5, 3.4);
  if (disc(x + 0.12, y + 0.5, 0.32, 0.12) + 0.1 * (noise(x * 9, y * 9, 1, 2) - 0.5) < 0) return 'pink';
  if (p === undefined) return 'water';
  return x + 0.4 * y > 0.12 ? (p < 0.3 ? 'deep' : 'lilac') : p < 0.3 ? 'sky' : 'aqua';
}, (a, z) => {
  const c = pillarsColumn(a, 3), u = a > 1 ? a - 3 : a < -1 ? a + 3 : a;
  if (a > -1) for (let i = 0; i < 18; i += 3) if (abs(u - PILLARSMIAMI_RUNS[i] * 1.05) < PILLARSMIAMI_RUNS[i + 2] * (1 + 0.5 * sin(z * 9 + i)) && z > PILLARSMIAMI_RUNS[i + 1]) return a > 1 && i % 2 ? 'lilac' : 'pink';
  if (z > 1.26) return a > 1 ? 'lilac' : 'pink';
  if (z < 0.16 + 0.8 * c) return noise(a * 11, z * 2.4, 1, 4) > 0.56 ? 'deep' : 'plum';
  return a < -1 && noise(a * 7, z * 3, 1, 6) > 0.45 ? 'sky' : undefined;
});
const pillarscarbon = pillarsInk({ ink: '#232a38', slate: '#46536a', sand: '#b48a5c', earth: '#7c5a40' }, (x, y) => {
  const r = abs(hypot(x + 0.02, (y - 0.1) * 1.2) - 0.17) - 0.028;
  if (r < 0) return 'slate';
  return x > 0.3 + 0.3 * noise(x * 4, y * 4, 1, 3) ? 'earth' : noise(x * 5, y * 5, 1, 6) > 0.62 ? 'slate' : 'ink';
}, (a, z) => {
  const c = pillarsColumn(a, 7), warm = (a > 1 ? 1 : a) > 0.2 + 0.3 * (noise(a * 6, z * 4, 1, 2) - 0.5);
  if (z > 0.3 + 0.95 * c) return z > 1.27 && noise(a * 8, 1, 1, 2) > 0.4 ? 'slate' : undefined;
  const f = noise(a * 12, z * 2.6, 1, 5);
  return warm ? (f > 0.52 ? 'sand' : 'earth') : f > 0.6 ? 'slate' : 'ink';
});
const pillarspeaches = pillarsInk({ rust: { c: '#cc6a3c', clear: 0.35 }, peach: { c: '#e89c70', clear: 0.35 }, milk: '#f4e2d8', cream: '#e8bca4' }, (x, y) => {
  const p = pillarsPad(x + 0.1, y, 11, 3.6);
  return p === undefined ? 'rust' : p < 0.3 ? 'milk' : p < 0.7 ? 'cream' : 'milk';
}, (a, z) => {
  const c = pillarsColumn(a, 12);
  if (z > 0.42 + 0.85 * c) return z > 1.27 ? 'peach' : undefined;
  const f = noise(a * 12, z * 2.2, 1, 5);
  return f > 0.64 ? 'milk' : f > 0.46 ? 'peach' : 'rust';
});

// --- KUG: hides, hats and blotting paper ---------------------------------------------------------------

const greaseboytalrasha = { paints: { gold: { c: '#b8983c', metal: true }, plum: '#a0349c', white: '#dcd8e4' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (z > 0.86 && y > -0.1 + 0.05 * sin(x * 6)) return 'gold';
  if (y < -0.62 && z > 0.66 + 0.1 * noise(x * 9, 1, 1, 3)) return 'white';
  return z > 0.9 && noise(x * 6 + y * 4, y * 9 - x * 5, 1, 8) > 0.66 ? 'plum' : undefined;
} };

const greaseboycandycorn = { paints: { white: '#f4f0ec', yellow: '#f4c01c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const k = 0.1 * sin(x * 7 + 1) + 0.12 * (noise(x * 4, y * 4, 1, 5) - 0.5);
  if (z > 0.86) return y > -0.04 + k || (x < -0.42 + 0.25 * (y + 0.6) + k && y > -0.62) ? 'white' : x > 0.18 + k && y < -0.3 + k ? 'yellow' : undefined;
  return z < 0.78 + k && y > -0.75 ? 'yellow' : undefined;
} };

const greaseboypandowo = { paints: { white: '#efeeec' }, mark(x, y, z, m) {
  const ax = abs(x);
  if (m === 'eye') { const u = ax - 0.29, w = y - 0.23, s = x < 0 ? 1 : -1; return min(hypot(u * s + 0.05, w - 0.06) - 0.085, hypot(u * s - 0.07, w + 0.07) - 0.055) < 0 ? 'white' : undefined; }
  if (m !== 'body' || z < 0.88) return;
  return max(ax - 0.68 - 0.04 * sin(y * 9), 0.35 * ax - y - 0.66 + 0.8 * max(0, ax - 0.34), y - 0.64) < 0 ? 'white' : undefined;
} };

const sortingStar = (u, w, r) => { const a = atan2(u, w), k = 2 * PI / 5, f = a - k * round(a / k); return hypot(u, w) * (0.55 + 0.45 * abs(f) / 0.63) - r * 0.62; };
/** Paint for the key alone, not for the hat on it. */
const sortingkey = (art) => ({ paints: art.paints, mark: (x, y, z, m) => (m === 'hat' || m === 'band' ? undefined : art.mark(x, y, z, m)) });
const sortingstars = sortingkey(canvas({ mist: '#5cc4cc', pale: '#d4f0ec', star: '#f4c4b4' }, (x, w) => {
  if (min(sortingStar(x + 0.3, w + 0.02, 0.14), sortingStar(x - 0.02, w + 0.2, 0.15), sortingStar(x + 0.24, w + 0.46, 0.13)) < 0) return 'star';
  const d = hypot(x + 0.08, (w + 0.24) * 0.9) + 0.36 * (noise(x * 5, w * 5, 1, 4) - 0.5), k = noise(x * 17, w * 17, 1, 9);
  return d < 0.62 && k > 0.52 ? 'pale' : d < 0.54 || (d < 0.85 && k > 0.8) ? 'mist' : undefined;
}));

const sortingcream = sortingkey(canvas({ green: '#7cdc1c', teal: '#4ca4bc' }, (x, w, ax, z) => {
  const k = noise(x * 5 + 1, w * 5, 1, 12);
  if (z > 0.9) return k > 0.68 && x < 0.3 ? 'green' : noise(x * 9, w * 6, 1, 7) > 0.8 ? 'teal' : undefined;
  if (z < 0.76 && abs(x + 0.3 - 0.14 * sin(w * 5)) < 0.11 + 0.08 * sin(w * 9)) return 'green';
  return z < 0.76 && noise(x * 4 + w * 3, w * 7, 1, 15) > 0.78 ? 'teal' : undefined;
}));

const sortingdawn = sortingkey(canvas({ blue: '#1c6cd8', orange: '#f4702c', pink: '#ec4ca4' }, (x, w, ax, z) => {
  const k = 0.2 * (noise(x * 5, w * 5, 1, 6) - 0.5);
  if (max(abs(x + 0.46 + 0.1 * w) - 0.17 + 0.1 * w + k, w - 0.16, -1.15 - w) < 0) return 'blue';
  if (max(abs(x - 0.06 - 0.35 * (w + 0.4)) - 0.14 + 0.2 * w + k, w - 0.14, -1.1 - w) < 0) return 'orange';
  return z < 0.9 && x > 0.7 && noise(w * 4, z * 4, 1, 3) > 0.62 ? 'pink' : undefined;
}));

const sortingarcade = { paints: { pink: '#d42c9c', yellow: '#f0dc2c', green: '#3cc83c', blue: '#4c7cc8', red: '#e43c3c' }, mark(x, y, z, m) {
  if (m !== 'hat' && m !== 'band') return;
  const k = noise(x * 5, y * 5, z * 5, 6); if (k < 0.54) return;
  return ['pink', 'yellow', 'blue', 'green', 'red', 'pink'][min(5, floor(noise(x * 3.2 + 4, y * 3.2, z * 3.2, 9) * 6))];
} };

const sortingmono = { paints: { white: '#f0f0ee' }, mark(x, y, z, m) {
  if (m !== 'top' && m !== 'body') return;
  if (z > 0.95) return stroke(x, y, [-0.5, 0.3, -0.36, 0.04, -0.46, -0.2, -0.24, -0.3, -0.06, -0.12, -0.1, -0.44, 0.04, -0.6], 0.035 + 0.075 * noise(x * 7, y * 7, 1, 3)) < 0 ? 'white' : undefined;
  const [u] = flat(x, y, z); return abs(noise(u * 2.6, z * 2.6, 1, 8) - 0.5) < 0.02 ? 'white' : undefined;
} };

// Bats across a scrap of paper.
const acidBats = (u, w) => { const p = u - 0.15 * floor(w / 0.13), i = floor(p / 0.24), q = p - i * 0.24 - 0.12, h = w - floor(w / 0.13) * 0.13 - 0.06; return abs(h - 0.05 * abs(sin(q * 26)) + 0.02) < 0.024 + (abs(q) < 0.03 ? 0.03 : 0) && abs(q) < 0.1; };
// The head on the stamps: black hair in two points, a pale face, two eyes.
const acidBoy = (a, b) => {
  const u = a * 0.78, w = b * 0.78;
  if (min(disc(u + 0.03, w + 0.08, 0.16, 0.15), disc(u + 0.02, w + 0.14, 0.12, 0.12)) < 0 && w < 0.05 + 0.9 * abs(u + 0.03)) return min(disc(u + 0.1, w + 0.05, 0.035, 0.065), disc(u - 0.04, w + 0.05, 0.035, 0.065)) < 0 ? 'hair' : 'skin';
  return min(disc(u, w, 0.24, 0.21), poly(u, w, [-0.2, 0.0, -0.34, 0.26, -0.06, 0.17]), poly(u, w, [0.0, 0.19, 0.34, 0.33, 0.21, 0.0])) < 0 ? 'hair' : undefined;
};
const acidTurn = (x, w, a, b, t) => [(x - a) * cos(t) + (w - b) * sin(t), (w - b) * cos(t) - (x - a) * sin(t)];

const acidsynesthesia = canvas({ paper: '#e8b48c', flower: '#d0643c', ink: '#5c3830', red: '#d43440', blue: '#2c5ca4', green: '#7cdc3c', plum: '#9c1c7c', pink: '#dc5c94' }, (x, w, ax, z) => {
  const [u, h] = acidTurn(x, w, -0.02, 0.16, -0.25), p = rect(u, h, 0.36, 0.34);
  if (p < 0) { if (p > -0.035) return 'ink'; const a = u - 0.18 * round(u / 0.18), b = h - 0.18 * round(h / 0.18), r = hypot(a, b); return r < 0.03 ? 'ink' : r < 0.075 ? 'flower' : 'paper'; }
  const k = noise(x * 8, w * 8, 1, 3), d = hypot(x - 0.04, w + 0.14) + 0.3 * (k - 0.5);
  if (z > 0.62 && x < 0.73 && d < 0.6) { if (x > 0.38 && w > -0.3) return 'plum'; const c = noise(x * 7 + 5, w * 7, 1, 8); return c > 0.66 ? 'green' : c > 0.5 ? 'blue' : c > 0.24 ? 'red' : undefined; }
  return z < 0.4 + 0.12 * x && x < 0.73 ? 'pink' : undefined;
});

const acidloathing = canvas({ teal: '#2c4854', white: '#eceeea', ink: '#24262c' }, (x, w, ax, z) => {
  const [u, h] = acidTurn(x, w, 0.12, 0.2, 0.15);
  if (rect(u, h, 0.3, 0.24) < 0) return acidBats(u, h) ? 'ink' : 'white';
  if (x > 0.73) return;
  const k = 0.12 * (noise(x * 4, w * 4, 1, 5) - 0.5), r = hypot(x - 0.08, (w - 0.1) * 0.9), a = atan2(w - 0.1, x - 0.08);
  if (abs(r - 0.52 + k + 0.06 * a) < 0.075 && a < 2.7 && a > -3) return 'teal';
  if (disc(x + 0.12 + k, w + 0.86, 0.3, 0.34) < k) return 'teal';
  return stroke(x, w, [-0.36, -0.56, 0.2, -0.7, 0.52, -0.5, 0.6, -0.2], 0.05 + k) < 0 ? 'teal' : undefined;
});

const acidloathingtwo = canvas({ chalk: '#e8e8e6', paper: '#a4a4a8', ink: '#34343a' }, (x, w, ax, z) => {
  const u = x + 0.02, h = w - 0.04, r = hypot(u, h), a = atan2(h, u) / (2 * PI) + 0.5, wob = 0.03 * (noise(x * 9, w * 9, 1, 2) - 0.5);
  if (x < 0.73 && w > -0.74) { const t = (r + wob) / 0.29 - a; if (abs(t - round(t)) * 0.29 < 0.048 && r < 0.66 && round(t) >= 0) return 'chalk'; if (r < 0.4) return acidBats(u, h) ? 'ink' : 'paper'; return; }
  // Down one corner and along the foot.
  if (abs(z - 0.2 + wob) < 0.05 || (z < 0.96 && abs(abs(x) - 0.98 + 0.26 * z + 0.05) < 0.035 && x < 0)) return 'chalk';
});

const acidastralclassic = canvas({ paper: '#d8d8a8', hair: '#1c1c22', skin: '#9cc4e4', smoke: '#b4bcc4', ink: '#3c3c40' }, (x, w, ax, z) => {
  const [u, h] = acidTurn(x, w, 0.02, 0.08, -0.12);
  const b = acidBoy(u, h); if (b) return b;
  if (rect(u, h, 0.44, 0.42) < 0) return noise(x * 6, w * 14, 1, 4) > 0.74 ? 'ink' : 'paper';
  if (x > 0.73) return;
  const k = noise(x * 3 + 0.6 * sin(w * 7), w * 4, 1, 6);
  return abs(k - 0.5) < 0.05 && w < -0.1 ? 'smoke' : undefined;
});

const acidastral = canvas({ red: '#d42c30', hair: '#1c1a20', skin: '#f4dccc', blue: '#2458b8', green: '#1c8c4c', yellow: '#e8c81c' }, (x, w, ax, z) => {
  const [u, h] = acidTurn(x, w, 0.0, 0.05, 0.12);
  const b = acidBoy(u, h); if (b) return b;
  if (rect(u, h, 0.44 + 0.015 * sin(h * 50), 0.45 + 0.015 * sin(u * 50)) < 0) return 'red';
  if (x < 0.73) {
    if (stroke(x, w, [-0.6, 0.0, -0.46, 0.44, -0.1, 0.56, 0.4, 0.58], 0.025 + 0.04 * noise(x * 8, w * 8, 1, 4)) < 0) return 'blue';
    if (stroke(x, w, [0.3, 0.56, 0.58, 0.36, 0.55, -0.1, 0.62, -0.5, 0.5, -0.8], 0.03 + 0.04 * noise(x * 8, w * 8, 1, 7)) < 0) return 'green';
    if (stroke(x, w, [-0.52, -0.3, -0.36, -0.6, -0.44, -0.95], 0.08 + 0.06 * noise(x * 6, w * 6, 1, 9)) < 0) return 'yellow';
    return;
  }
  return abs(noise(w * 3.2, z * 3.2, 1, 5) - 0.5) < 0.025 ? (z > 0.55 ? 'blue' : 'green') : undefined;
});

// --- Lividity: MAL-Fn in slime and smears ---------------------------------------------------------------

const malfnabducted = face({ slime: '#6cd41c', ink: '#242022' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'brow') return;
  if (min(hypot(x + 0.03, v - 0.98), hypot(x - 0.09, v - 0.88), hypot(x + 0.1, v - 0.85)) < 0.065) return 'ink';
  return min(disc(x + 0.52, v - 0.86, 0.2, 0.1), disc(x - 0.36, v - 0.52, 0.28, 0.1), disc(x + 0.56, v - 0.0, 0.13, 0.16), disc(x + 0.84, v - 0.5, 0.1, 0.16), disc(x - 0.16, v + 0.93, 0.24, 0.1), disc(x - 0.8, v + 0.5, 0.12, 0.2), disc(x + 0.4, v + 0.88, 0.1, 0.1)) + 0.09 * (noise(x * 7, v * 7, 1, 4) - 0.5) < 0 ? 'slime' : undefined;
}, -9);

const malfnhypno = face({ teal: '#6cccc4', mist: '#7ca4c8' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const d = hypot(x * 1.05, (v - 0.2) * 1.1) + 0.3 * (noise(x * 5, v * 5, 1, 4) - 0.5);
  return d < 0.42 ? 'teal' : d < 0.56 ? 'mist' : undefined;
}, -9);

const malfnsubzero = face({ blue: '#2c64b4', white: '#eceef2' }, (x, v, ax, m) => {
  const k = noise(x * 5, v * 5, 1, 13);
  if (m === 'brow') return k > 0.72 ? 'white' : undefined;
  if (m !== 'body') return;
  return (v > 0.12 && ax > 0.16 && k > 0.44) || (v < 0.1 && k > 0.68) ? 'blue' : undefined;
}, -9);

// --- Lividity: streaks, drips and stripes on the melted eyes ----------------------------------------------------

/** Artwork for the small square top: draw gets (x, y, |x|, z) on top, side(along, up, x) the skirt. */
const babyshriiek = (paints, draw) => ({ paints, mark: (x, y, z, m) => draw(x, y, abs(x), z, m, z < 1.17 && abs(x) > abs(y) + 0.02) });
const babyshriiekrun = (ax, y, r) => stroke(ax, y, [0.21, 0.24, 0.18, 0.02, 0.21, -0.22], r) < 0;

const babyshriiekcarbon = babyshriiek({ pink: '#f060a8', white: '#e6e6ee' }, (x, y, ax, z, m, side) => {
  if (side) return min(line(y, z, -0.42, 0.42, 0.32, 0.84, 0.095), line(y, z, 0.24, 0.38, -0.3, 0.9, 0.095)) < 0 ? 'pink' : undefined;
  if (z > 1.1 && babyshriiekrun(ax, y, 0.065)) return 'pink';
  const w = z > 1.17 ? y : -0.6 - (1.17 - z);
  if (y < 0 && min(line(ax, w, 0.12, -0.42, 0.27, -0.44, 0.045), line(ax, w, 0.15, -0.46, 0.14, -0.82, 0.045), line(ax, w, 0.25, -0.46, 0.27, -0.8, 0.04), disc(ax - 0.12, w + 0.97, 0.04), disc(ax - 0.27, w + 0.92, 0.035)) < 0) return 'white';
});

const babyshriiekeuphoria = babyshriiek({ white: '#f6f2f6', ink: '#241c28' }, (x, y, ax, z, m, side) => {
  if (z > 1.1 && !side && babyshriiekrun(ax, y, 0.055)) return 'white';
  const w = z > 1.17 ? y : -0.6 - (1.17 - z);
  if (!side && y < 0 && min(line(ax, w, 0.13, -0.42, 0.25, -0.42, 0.035), line(ax, w, 0.19, -0.42, 0.19, -0.56, 0.045), line(ax, w, 0.19, -0.6, 0.19, -0.76, 0.075), disc(ax - 0.17, w + 0.92, 0.045), disc(ax - 0.25, w + 0.98, 0.03)) < 0) return 'ink';
});

const babyshriiekheart = (u, w, k) => { const p = abs(u) / k, q = w / k; return p * p + (q - 0.7 * Math.sqrt(p)) ** 2 < 0.8; };

const babyshriiektaro = babyshriiek({ teal: '#34b8b4', dot: '#26242c' }, (x, y, ax, z, m, side) => {
  if (m === 'socket') return babyshriiekheart(ax - 0.21, y - 0.28, 0.125) ? 'teal' : undefined;
  if (z > 1.14) return ax > 0.32 && min(disc(ax - 0.44, y + 0.12, 0.045), disc(ax - 0.4, y + 0.28, 0.055), disc(ax - 0.52, y + 0.34, 0.045), disc(ax - 0.42, y + 0.44, 0.05)) < 0 ? 'dot' : undefined;
  if (side) { const i = floor(y * 2.4), j = floor(z * 3.4); return hypot(y * 2.4 - i - 0.35 - 0.3 * noise(i, j, 1, 3), z * 3.4 - j - 0.35 - 0.3 * noise(i, j, 5, 3)) < 0.2 + 0.14 * noise(i, j, 9, 3) ? 'dot' : undefined; }
  return m === 'body' && z < 0.9 && min(disc(ax - 0.78, z - 0.5, 0.05), disc(ax - 0.84, z - 0.3, 0.05), disc(ax - 0.7, z - 0.78, 0.045)) < 0 ? 'dot' : undefined;
});

const babyshriiektiger = babyshriiek({ white: '#fbf4ea', ink: '#26201c' }, (x, y, ax, z, m, side) => {
  if (z > 1.1 && !side && babyshriiekrun(ax, y, 0.058)) return 'white';
  if (z > 1.14 && y > 0.4) return min(rect(x, y - 0.56, 0.17, 0.03), rect(x, y - 0.56, 0.05, 0.08)) < 0 ? 'ink' : undefined;
  if (!side) return;
  for (let i = -1; i < 2; i++) { const q = z - 0.62 - i * 0.02 - 0.22 * (y - i * 0.42), p = y - i * 0.42; if (abs(q) < 0.33 && abs(p + 0.05 * sin(q * 14)) < 0.12 * (1 - abs(q) / 0.36) + 0.035) return 'ink'; }
});

const babyshriieksaiyan = babyshriiek({ white: '#e6f0f4' }, (x, y, ax, z, m, side) => {
  if (z > 1.1 && !side) return y > -0.28 && y < 0.3 && abs(ax - 0.2 - 0.035 * sin(y * 22)) < 0.052 ? 'white' : undefined;
  if (!side) return;
  for (const [a, b, l] of [[-0.5, 0.36, 0.3], [-0.18, 0.8, 0.3], [0.14, 0.42, 0.32], [0.44, 0.82, 0.28], [0.66, 0.4, 0.26]]) { const p = y - a, q = z - b; if (abs(p) < l && abs(q - 0.4 * p + 0.045 * sin(p * 22)) < 0.075 * (1 - abs(p) / (l * 1.2))) return 'white'; }
});

// --- Lividity: LivBean (DE ------------------------------------------------------------------------------------------

const livbeanxxx = face({ blood: '#cc3426', cream: '#f0b880' }, (x, v, ax, m) => {
  if (m === 'tip' || m === 'tipr') return noise(x * 9, v * 9, 1, 4) > 0.6 ? 'cream' : undefined;
  if (m === 'horn' || m === 'hornr') return noise(x * 8, v * 8, 1, 7) > 0.62 ? 'blood' : undefined;
  if (m === 'hand') return noise(x * 6, v * 6, 1, 3) > 0.4 ? 'blood' : undefined;
  if (m !== 'body') return;
  const k = noise(x * 7, v * 7, 2, 5);
  return min(line(x, v, -0.02, -0.02, 0.0, -0.4, 0.09), line(x, v, 0.0, -0.4, -0.08, -0.62, 0.05), disc(x + 0.24, v + 0.12, 0.09, 0.06), disc(x - 0.26, v + 0.2, 0.09, 0.07)) < 0.1 * (k - 0.5) ? 'blood' : undefined;
}, -1);

const livbeansplavender = face({ ink: '#1e1c20', lilac: '#b8a0e0' }, (x, v, ax, m) => {
  if (m === 'tip' || m === 'tipr') return noise(x * 9, v * 9, 1, 4) > 0.7 ? 'lilac' : undefined;
  if (m === 'horn' || m === 'hornr') return noise(x * 8, v * 8, 1, 7) > 0.66 ? 'ink' : undefined;
  if ((m === 'eye' || m === 'eyer') && v < 0.27) return 'ink';
  return m === 'body' && v < 0.28 && v > -0.42 && abs(ax - 0.43 - 0.02 * sin(v * 26)) < 0.055 + 0.03 * v ? 'ink' : undefined;
}, -1);

const livbeanchips = (paints, k, cut) => face(paints, (x, v, ax, m) => {
  if (m !== 'body' || hypot(x, v - 0.05) > 0.95) return;
  const p = x * k + 9, q = v * k + 9, i = floor(p), j = floor(q), g = noise(i * 5.3, j * 3.1, 1, 6), h = noise(i * 2.7, j * 6.1, 4, 6);
  return abs(p - i - 0.3 - 0.4 * g) + abs(q - j - 0.3 - 0.4 * h) < 0.6 * (noise(i * 4.1, j * 5.7, 7, 6) - cut) ? Object.keys(paints)[h > 0.5 ? 1 : 0] : undefined;
}, 0.2);
const livbeancarbon = livbeanchips({ ice: '#a8c8ec', rose: '#c8a4e0' }, 4.4, 0.3);
const livbeandepths = livbeanchips({ violet: '#a488f8', lilac: '#7c60ec' }, 4.4, 0.3);

const livbeanorange = face({ red: '#c4342a' }, (x, v, ax, m, a, y, z) => {
  if (m !== 'body' && m !== 'hand') return;
  for (const k of [4.6, 8.4]) { const p = x * k + 9, q = v * k + 9, i = floor(p), j = floor(q), g = noise(i * 5.3, j * 3.1, 1, k), h = noise(i * 2.7, j * 6.1, 4, k); if (hypot(p - i - 0.3 - 0.4 * g, q - j - 0.3 - 0.4 * h) < 0.42 * (noise(i * 4.1, j * 5.7, 7, k) - 0.35)) return 'red'; }
}, -0.2);

// --- Lividity: Liiterbox ----------------------------------------------------------------------------------------------

const liiterboxrun = (ax, v, r) => stroke(ax, v, [0.3, 0.44, 0.27, 0.2, 0.31, -0.08], r) < 0;

const liiterboxnoface = face({ ink: '#1e1e22', violet: '#6a68b8' }, (x, v, ax, m) => {
  if (m === 'socket') return liiterboxrun(ax, v, 0.045) ? 'ink' : undefined;
  if (m !== 'face') return;
  return poly(ax, v, [0.24, -0.26, 0.48, -0.26, 0.4, -0.42, 0.34, -0.56]) < 0 || poly(ax, v, [0.18, 0.74, 0.36, 0.74, 0.28, 0.6]) < 0 ? 'violet' : undefined;
});

const liiterboxeuphoria = face({ white: '#f8f2f8', ink: '#221c26' }, (x, v, ax, m) => {
  if (m === 'socket') return liiterboxrun(ax, v, 0.045) ? 'white' : undefined;
  if (m !== 'face') return;
  return min(line(ax, v, 0.26, -0.2, 0.42, -0.2, 0.035), line(ax, v, 0.34, -0.22, 0.34, -0.36, 0.045), line(ax, v, 0.35, -0.38, 0.36, -0.46, 0.075), disc(ax - 0.33, v + 0.6, 0.045), disc(ax - 0.2, v + 0.54, 0.04)) < 0 ? 'ink' : undefined;
});

const liiterboxtaro = face({ teal: '#2ea4a0', dot: '#28242e' }, (x, v, ax, m) => {
  if (m === 'socket') return babyshriiekheart(ax - 0.28, v - 0.4, 0.11) ? 'teal' : undefined;
  if (m !== 'face') return;
  return min(disc(ax - 0.48, v + 0.02, 0.045), disc(ax - 0.6, v - 0.06, 0.045), disc(ax - 0.56, v + 0.14, 0.05), disc(ax - 0.44, v + 0.24, 0.05), disc(ax - 0.34, v + 0.34, 0.05), disc(ax - 0.7, v + 0.04, 0.045), disc(ax - 0.5, v + 0.36, 0.045)) < 0 ? 'dot' : undefined;
});

const liiterboxtiger = face({ white: '#fbf4ec', ink: '#241e1c' }, (x, v, ax, m) => {
  if (m === 'socket') return liiterboxrun(ax, v, 0.05) ? 'white' : undefined;
  if (m === 'limb') return sin(v * 17 + ax * 9) > 0.55 ? 'ink' : undefined;
  if (m !== 'face') return;
  if (poly(ax, v, [0.52, 0.66, 0.74, 0.92, 0.74, 0.62, 0.62, 0.54]) < 0) return 'white';
  if (min(rect(x, v - 0.6, 0.17, 0.03), rect(x, v - 0.6, 0.05, 0.09)) < 0) return 'ink';
  for (let i = 0; i < 3; i++) { const p = ax - 0.5, q = v - 0.16 + i * 0.17 + 0.35 * p; if (p > 0 && abs(q) < 0.06 * Math.min(1, p * 5)) return 'ink'; }
}, -0.4);

const liiterboxbeerus = face({ amber: '#f0902c', gold: '#ecc41c' }, (x, v, ax, m) => {
  if (m === 'socket') return liiterboxrun(ax, v, 0.05) ? 'amber' : undefined;
  return m === 'face' && x > 0 && disc(x - 0.72, v - 0.66, 0.1, 0.07) < 0 ? 'gold' : undefined;
});

// --- SM caps: cheeks of the Doll ------------------------------------------------------------------------------------------

const dollblush = face({ pink: '#f8a4bc' }, (x, v, ax, m) => (m === 'face' && disc(ax - 0.52, v + 0.52, 0.12, 0.065) < 0 ? 'pink' : undefined));
const dolldots = face({ white: '#f0f0f0' }, (x, v, ax, m) => (m === 'face' && hypot(ax - 0.44, v + 0.56) < 0.075 ? 'white' : undefined));
const dolltears = face({ teal: '#28b0c0' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  return min(line(ax, v, 0.42, -0.34, 0.66, -0.34, 0.04), line(ax, v, 0.44, -0.34, 0.42, -0.54, 0.035), line(ax, v, 0.54, -0.34, 0.54, -0.64, 0.035), line(ax, v, 0.64, -0.34, 0.66, -0.5, 0.035)) < 0 ? 'teal' : undefined;
});
const dollcross = face({ pink: '#f080cc' }, (x, v, ax, m) => (m === 'face' && min(line(x, v, 0.42, -0.42, 0.62, -0.64, 0.03), line(x, v, 0.62, -0.44, 0.42, -0.62, 0.03)) < 0 ? 'pink' : undefined));

// --- SM caps: Toad Li -------------------------------------------------------------------------------------------------------

const toadliblush = face({ pink: '#f8a4bc' }, (x, v, ax, m) => (m === 'face' && disc(ax - 0.3, v + 0.6, 0.08, 0.055) < 0 ? 'pink' : undefined));
const toadlidrips = face({ teal: '#28b0bc' }, (x, v, ax, m) => (m === 'face' && ax > 0.14 && v > -0.54 - 0.1 * sin(ax * 34) ? 'teal' : undefined));
const toadlicross = face({ pink: '#f080d0' }, (x, v, ax, m) => (m === 'face' && min(line(x, v, 0.22, -0.52, 0.4, -0.68, 0.03), line(x, v, 0.4, -0.52, 0.22, -0.68, 0.03)) < 0 ? 'pink' : undefined));
const toadlistripes = face({ red: '#c42c28' }, (x, v, ax, m) => (m === 'face' && ax > 0.18 && abs(sin(ax * 14 + v * 9)) < 0.3 ? 'red' : undefined));
const toadlitips = face({ rust: '#b86c50' }, (x, v, ax, m) => {
  if (m === 'face') return ax > 0.14 && v > -0.5 - 0.06 * sin(ax * 40) ? 'rust' : undefined;
  return m === 'tooth' && ((ax > 0.46 && v < -0.26) || (ax < 0.46 && v < -0.12)) ? 'rust' : undefined;
});

// --- SM caps: Egg Supreman ---------------------------------------------------------------------------------------------------

const eggsuphearts = face({ pink: '#fc3c78' }, (x, v, ax, m) => (m === 'eye' && babyshriiekheart(x - 0.38 * Math.sign(x) + 0.02, v - 0.02, 0.1) ? 'pink' : undefined));
const eggsupswirl = face({ teal: '#2cc0b4' }, (x, v, ax, m) => {
  if (m !== 'eye') return;
  const p = ax - 0.37, q = (v - 0.02) * 1.25, t = hypot(p, q) / 0.11 - atan2(q, p) / (2 * PI);
  return hypot(p, q) < 0.19 && t - floor(t) < 0.5 ? 'teal' : undefined;
});
const eggsupplaid = face({ pale: '#ccc8f8' }, (x, v, ax, m) => (m === 'eye' && min(abs(ax - 0.38 + (v - 0.02)), abs(ax - 0.38 - (v - 0.02))) < 0.045 ? 'pale' : undefined));

// --- BKM Caps: Blobbert ----------------------------------------------------------------------------------------------------------

const blobbertspots = (x, y, z, k, r, seed) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), g = noise(i * 5.3, j * 3.1, 1, seed), h = noise(i * 2.7, j * 6.1, 4, seed); return hypot(u * k - i - 0.3 - 0.4 * g, w * k - j - 0.3 - 0.4 * h) < r * (0.35 + noise(i * 4.1, j * 5.7, 7, seed)); };

const blobbertcheese = { paints: { yellow: '#f4e430' }, mark: (x, y, z, m) => (m === 'body' && (blobbertspots(x, y, z, 2.1, 0.21, 4) || blobbertspots(x, y, z, 3.1, 0.12, 9)) ? 'yellow' : undefined) };
const blobbertgoo = { paints: { goo: '#d8f4e4', mint: '#7ce4a4' }, mark(x, y, z, m) {
  if (m === 'knob') return;
  const e = hypot(x * 1.02, (y + 0.02) * 1.0) - 0.8 - 0.1 * sin(atan2(y, x) * 5 + 1) - 0.05 * sin(atan2(y, x) * 9) + 1.3 * max(0, 0.98 - z);
  if (e < 0) return m === 'body' && y < -0.2 && (y < -0.5 || noise(x * 4, y * 4, 1, 5) > 0.5) ? 'mint' : m === 'mouth' ? undefined : 'goo';
  return blobbertspots(x, y, z, 1.9, 0.12, 6) ? 'mint' : undefined;
} };
const blobbertgold = { paints: { gold: { c: '#dca838', metal: true } }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (z > 0.9) { const p = abs(x); return y > -0.3 && y < 0.5 && min(line(p, y, 0.2, -0.1, 0.31, 0.2, 0.035), line(p, y, 0.1, -0.02, 0.21, 0.28, 0.035)) < 0 ? 'gold' : undefined; }
  return abs(x) > abs(y) && line(y, z, -0.1, 0.35, 0.02, 0.8, 0.045) < 0 ? 'gold' : undefined;
} };
const blobbertband = { paints: { yellow: '#fcd008', pink: '#f050d0', dot: '#c868e0' }, mark(x, y, z, m) {
  if (m !== 'body') return m === 'mouth' || m === 'tooth' ? undefined : undefined;
  const w = z > 0.95 ? y : y < 0 ? -0.6 - (1.05 - z) : 9, u = x - 0.18 + 0.36 * w + 0.03 * sin(w * 11), k = z < 0.95 && abs(x) > abs(y) ? 9 : u;
  if (abs(k) < 0.1) return 'yellow';
  if (k > 0 && k < 0.26 + 0.02 * sin(w * 9)) return 'pink';
  return z > 0.95 && blobbertspots(x, y, z, 5.2, 0.12, 8) ? 'dot' : undefined;
} };

// --- BKM Caps: what floats in the mouth of G4rble ---------------------------------------------------------------------------------

const GARBLE_TEETH = [[-0.5, -0.02, 0.9, 0.3], [-0.36, 0.22, 0.75, -0.65], [-0.2, 0.4, 0.4, -0.9], [0.02, 0.48, 0, -1], [0.22, 0.38, -0.4, -0.9], [0.38, 0.2, -0.75, -0.65], [0.5, 0.0, -0.9, -0.3], [-0.56, -0.38, 0.9, 0.3], [-0.42, -0.56, 0.5, 0.85], [-0.2, -0.64, 0.1, 1], [0.04, -0.72, 0, 1], [0.24, -0.68, -0.1, 1], [0.44, -0.6, -0.4, 0.9], [0.62, -0.44, -0.8, 0.5]];
const garbleteeth = face({ tooth: '#fbfbf6', worm: '#dc4a44' }, (x, v, ax, m) => {
  if (m !== 'pool') return;
  for (const [a, b, p, q] of GARBLE_TEETH) { const s = (x - a) * p + (v - b) * q, t = (x - a) * q - (v - b) * p; if (s > -0.06 && s < 0.15 && abs(t) < 0.055 * (1 - s / 0.17)) return 'tooth'; }
  return stroke(x, v, [0.12, 0.06, 0.02, 0.0, 0.0, -0.1, 0.12, -0.18, 0.1, -0.3, -0.02, -0.36], 0.045) < 0 ? 'worm' : undefined;
});
const garblecell = (x, v, k) => { const p = x * k, q = v * k, i = floor(p), j = floor(q); let a = 9, b = 9; for (let s = -1; s < 2; s++) for (let t = -1; t < 2; t++) { const d = hypot(i + s + noise((i + s) * 5.3, (j + t) * 3.1, 1, 4) - p, j + t + noise((i + s) * 2.7, (j + t) * 6.1, 4, 4) - q); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a; };
const garblegold = face({ deep: '#e49818', pale: '#fcd860' }, (x, v, ax, m) => { if (m !== 'pool') return; const c = garblecell(x, v, 4.5); return c < 0.12 ? 'deep' : c > 0.62 ? 'pale' : undefined; });
const garblecracks = face({ deep: '#e83c70', pale: '#fc94b4' }, (x, v, ax, m) => { if (m !== 'pool') return; if (v < -0.62) return 'pale'; return garblecell(x + 0.2 * v, v, 5) < 0.1 ? 'deep' : undefined; });
const garblecookie = face({ cookie: '#d8a070', chip: '#4c2c20' }, (x, v, ax, m) => {
  if (m !== 'pool') return;
  const p = x - 0.04, q = v + 0.28, bite = hypot(p - 0.12, q - 0.26) - 0.12;
  if (hypot(p, q) < 0.25 + 0.02 * sin(atan2(q, p) * 7) && bite > 0) return min(disc(p + 0.1, q + 0.04, 0.045), disc(p - 0.08, q + 0.1, 0.05), disc(p + 0.01, q - 0.1, 0.045), disc(p - 0.14, q - 0.02, 0.035)) < 0 ? 'chip' : 'cookie';
  return min(disc(p - 0.02, q - 0.42, 0.05, 0.08), disc(p + 0.16, q - 0.34, 0.04), disc(p - 0.18, q - 0.38, 0.04, 0.05), disc(p - 0.13, q - 0.24, 0.035)) < 0 ? 'cookie' : undefined;
});
const garblehook = face({ red: '#d02430', white: '#fbfbf8' }, (x, v, ax, m) => {
  if (m !== 'pool') return;
  const h = stroke(x, v, [-0.06, 0.26, -0.06, -0.38, -0.02, -0.5, 0.08, -0.56, 0.18, -0.5, 0.22, -0.36, 0.22, -0.2], 0.04), barb = line(x, v, 0.22, -0.18, 0.13, -0.32, 0.035), eye = abs(hypot(x + 0.06, v - 0.33) - 0.06) - 0.03;
  if (min(h, barb, eye) < 0) return 'red';
  return (v < -0.42 && abs(sin(x * 24)) > 0.8) || (v < 0.1 && v > -0.3 && ax > 0.46 && abs(sin(v * 24)) > 0.8) ? 'white' : undefined;
});
// spots on its white flanks
const garbleflank = (x, v) => { const i = floor(x * 4), j = floor(v * 4); return hypot(x * 4 - i - 0.5, v * 4 - j - 0.5) < 0.36 * noise(i * 3.3, j * 5.1, 2, 7); };
const garblebait = { paints: { ...garblehook.paints, green: '#7cb838', ochre: '#d8a030' }, mark(x, y, z, m) { if (m === 'body') { const [u, w] = flat(x, y, z); return z < 0.9 && garbleflank(u, w) ? (noise(floor(u * 4), 3, 1, 2) > 0.5 ? 'green' : 'ochre') : undefined; } return garblehook.mark(x, y, z, m); } };

// Voir: Kaguya blushing, a laugh with the eye pinched shut, and Chika looking down from the other side.
const voirkaguyablush = { paints: { ...voirkaguya.paints, blush: '#f6dce6' }, mark: (x, y, z, m) => voirkaguya.mark(x, y, z, m) ?? (z > 0.9 && y < -0.3 ? 'blush' : undefined) };
const voircute = voirTop({ ink: '#201d2a', white: '#fdfbfd', red: '#c23c58', pink: '#f4a8c0', side: '#d8d6d4' }, (x, w) => {
  if (poly(x, w, [-0.1, 0.8, 0.8, 0.8, 0.8, -0.8, 0.66, -0.8, 0.62, -0.1, 0.5, 0.2, 0.3, 0.44, 0.06, 0.6]) < 0) return 'ink';
  if (min(line(x, w, -0.56, 0.74, -0.46, 0.26, 0.04), line(x, w, -0.34, 0.78, -0.3, 0.3, 0.04), line(x, w, -0.12, 0.76, -0.08, 0.34, 0.045), line(x, w, 0.12, 0.6, 0.16, 0.3, 0.04), line(x, w, -0.6, 0.56, 0.1, 0.62, 0.03)) < 0) return 'ink';
  if (stroke(x, w, [-0.44, -0.06, -0.24, 0.08, 0.1, 0.1, 0.38, 0.0, 0.56, -0.14], 0.045) < 0) return 'ink';
  const i = max(disc(x - 0.02, w + 0.02, 0.27, 0.28), w - 0.08);
  if (i < 0) return w < -0.18 ? 'pink' : 'red';
  if (i < 0.03 || stroke(x, w, [-0.34, -0.1, -0.24, -0.26, -0.1, -0.34], 0.025) < 0) return 'ink';
  if (poly(x, w, [-0.3, 0.02, 0.4, 0.02, 0.48, -0.12, 0.3, -0.26, -0.2, -0.24]) < 0) return 'white';
}, (x, y, z) => (y < -abs(x) && abs(x - 0.6 - 0.1 * z) < 0.07 ? 'ink' : x > abs(y) && y < -0.3 && z > 0.6 ? 'ink' : y > abs(x) ? 'ink' : undefined));
const CHIKA_INK = { ink: '#1c1a22', white: '#fcfafa', navy: '#1c3c80', blue: '#2c64b0', light: '#8cd4f4', skin: '#f0d6c0' };
/** An eye half closed under a flat lid. */
const voirlazy = (fringe) => voirTop(CHIKA_INK, (x, w) => {
  if (fringe(x, w) < 0) return 'ink';
  if (min(line(x, w, -0.46, 0.14, 0.52, 0.02, 0.045), line(x, w, 0.52, 0.02, 0.6, 0.1, 0.03), line(x, w, -0.3, -0.12, -0.24, -0.3, 0.025), line(x, w, 0.26, -0.3, 0.36, -0.2, 0.025)) < 0) return 'ink';
  const lid = w - 0.09 + 0.12 * x, i = max(disc(x - 0.04, w + 0.06, 0.26, 0.3), lid);
  if (i < 0) return hypot(x + 0.06, w + 0.04) < 0.05 || hypot(x - 0.18, w + 0.18) < 0.04 ? 'white' : disc(x - 0.04, w + 0.24, 0.13, 0.05) < 0 ? 'light' : i > -0.05 || disc(x - 0.04, w + 0.05, 0.08, 0.1) < 0 ? 'navy' : 'blue';
  if (lid < 0 && disc(x - 0.04, w + 0.05, 0.42, 0.24) < 0) return 'white';
  if (w < 0.3 && x > -0.52) return 'skin';
}, (x, y, z) => (y < -abs(x) && x > -0.2 - 0.2 * z ? 'skin' : undefined));
const voirchikaright = voirlazy((x, w) => stroke(x, w, [-0.56, 0.3, -0.3, 0.72, -0.12, 0.6, -0.16, 0.46, 0.2, 0.5, 0.44, 0.34], 0.034));
const voirchikachaser = voirlazy((x, w) => min(stroke(x, w, [-0.62, 0.36, -0.5, 0.7, -0.34, 0.3, -0.18, 0.72, -0.06, 0.34, 0.08, 0.74, 0.18, 0.36, 0.36, 0.72, 0.42, 0.4], 0.032), line(x, w, -0.5, 0.5, 0.42, 0.54, 0.026), stroke(x, w, [-0.6, 0.3, -0.58, -0.3, -0.4, -0.7], 0.034)));

// Bottle nCap: a pair of cherries.
const crowncherry = crownlabel({ red: '#d42018' }, (x, w) => (min(disc(x + 0.16, w + 0.16, 0.13), disc(x - 0.15, w + 0.12, 0.13), stroke(x, w, [-0.14, -0.06, 0.02, 0.28, 0.14, -0.02], 0.032), curl(x, w)) < 0 ? 'red' : undefined));
function curl(x, w) { return min(disc(x + 0.12, w - 0.26, 0.13, 0.065), disc(x - 0.14, w - 0.3, 0.1, 0.055)); }

// Dead Kitty: one painted for the day of the dead, one with goggles and dungarees, one in a straw hat.
const deadkittyyama = face({ orange: '#f07c28', blue: '#5c9ce0', violet: '#9c54c0', gold: '#f0b824', pink: '#ec5088', ink: '#1d1c20' }, (x, v, ax, m) => {
  if (m === 'body') {
    for (const [a, b, r, q, c] of [[-0.62, 0.74, 0.09, 0.05, 'gold'], [-0.4, 0.8, 0.05, 0.1, 'blue'], [-0.2, 0.74, 0.1, 0.06, 'gold'], [-0.76, 0.52, 0.05, 0.09, 'orange'], [-0.12, 0.54, 0.05, 0.09, 'violet'], [-0.7, -0.12, 0.1, 0.045, 'pink'], [-0.72, 0.02, 0.1, 0.045, 'pink']]) if (spot(x, v, a, b, r, q)) return c;
    if (min(line(x, v, -0.66, -0.56, -0.2, -0.58, 0.04), ...[-0.6, -0.48, -0.36, -0.24].map((a) => line(x, v, a, -0.46, a, -0.68, 0.028))) < 0) return 'violet';
    return x < -0.1 && min(line(x, v, -0.3, -0.24, -0.16, -0.34, 0.05)) < 0 ? 'gold' : undefined;
  }
  if (m !== 'skull') return;
  if (spot(x, v, 0.46, 0.14, 0.08)) return 'ink';
  if (spot(x, v, 0.46, 0.14, 0.17, 0.2)) return 'gold';
  if (abs(v + 0.32 - 0.04 * sin(x * 40)) < 0.035 && x > 0.2) return 'orange';
  for (const [a, b, c] of [[0.2, 0.62, 'blue'], [0.34, 0.5, 'orange'], [0.6, 0.44, 'blue'], [0.72, 0.24, 'orange'], [0.2, 0.36, 'orange'], [0.18, 0.12, 'blue'], [0.26, -0.12, 'orange'], [0.7, -0.08, 'blue']]) if (spot(x, v, a, b, 0.055)) return c;
});
const deadkittyminion = face({ blue: '#2450a4', navy: '#1a3878', ink: '#201c1c', steel: '#b8bcc4' }, (x, v, ax, m) => {
  if (m === 'eye') return undefined;
  if (m !== 'body') return;
  if (abs(v - 0.16 - 0.1 * x) < 0.07 && x < -0.55) return 'ink';
  const e = hypot(x + 0.4, v - 0.14); if (e < 0.33 && e > 0.2) return 'steel';
  if (v < -0.42 && x < 0.02) return max(abs(x + 0.4) - 0.16, abs(v + 0.62) - 0.09) < 0 ? 'navy' : v > -0.5 && abs(x + 0.45) < 0.3 || v < -0.5 ? 'blue' : undefined;
  return line(x, v, -0.5, -0.3, -0.2, -0.32, 0.04) < 0 ? 'ink' : undefined;
});
const deadkittystraw = face({ ink: '#1f1c1e', red: '#d02c3c', straw: '#f0b42c', band: '#d42c28', gold: '#d8b04c', white: '#f8f4ec' }, (x, v, ax, m) => {
  if (m === 'body') {
    if (v > 0.74 && x < -0.05) return v < 0.8 ? 'band' : 'straw';
    if (v > 0.5 + 0.13 * abs(((x * 5 + 9) % 1) - 0.5) * 2 && x < 0.0) return 'ink';
    if (poly(x, v, [-0.62, -0.46, -0.02, -0.34, -0.02, -0.7, -0.4, -0.66]) < 0) return v < -0.6 ? 'white' : 'red';
    return min(line(x, v, -0.62, -0.2, -0.46, -0.26, 0.022), line(x, v, -0.58, -0.3, -0.54, -0.16, 0.022)) < 0 ? 'ink' : undefined;
  }
  if (m === 'skull') { if (spot(x, v, 0.46, 0.14, 0.17, 0.2)) return hypot(x - 0.46, v - 0.12) < 0.08 ? 'white' : 'ink'; return poly(x, v, [0.14, -0.4, 0.6, -0.2, 0.62, -0.32, 0.16, -0.54]) < 0 ? 'gold' : undefined; }
});

export const ART22 = {
  voirkaguyablush, voircute, voirchikaright, voirchikachaser, crowncherry, deadkittyyama, deadkittyminion, deadkittystraw,
  madlabspatina, voircocogoat, voirkaguya, voirchika, voiralter, voirpuzzle, thelonbib, thelonbeach, thelonheat, thelonjack,
  thelonflag, soledoomn, soledooms, soleblade, solemask, solejumper, solechicago, cretinrot, gundogscratch, onijoker, fraktalkatsky,
  fraktalkatprice, fraktalkatcookie, fraktalkatthrone, fraktalkatice, grumpusenvy, grumpuscosmos, grumpuskarbon, sunkenred,
  sunkenkopper, sunkenpalette, aweighcookies, coeurdust, coeurgold, coeur420, camazotzbow, camazotzwob, camazotzcarbon,
  camazotzmictlan, anubiswob, anubiscarbon, anubismictlan, snawfusmictlan, baphometmictlan, bastetmictlan, sunkenpink,
  willieverdigris, oldboycoagula, sailordoomlash, sailordoomsummer, sailordoomgrill, sailordoomburglar, joypieweekachu, joypiescrow,
  joypiebawler, joypiesundae, joypiemogo, deadkittyclay, deadkittymono, deadkittydora, deadkittydidi, deadkittynezuko, badkittyog,
  badkittywatsup, badkittyyami, badkittyoddie, chainsawjamsunicorn, chainsawjamsunit, karasumictlan, karasudeathwish, karasubaldy,
  littaro, liticedup, scythescream, scythehearts, crownnuka, crowngrape, crownstar, crownpop, spiralgift, spiralblood, roadkillwound,
  roadkillink, roadkillblots, kylerorca, kylerspots, decofblood, decofnile, decofplastic, blankv3neon, scratchneon, scratchmictlan,
  scratchtaro, scratch2sprinkles, blankheart, bheezlebunblood, scullyrain, sunkenmasonobey, sunkenmasonstigmata, brimcap2milk,
  sunkenvisitorjace, sunkenvisitorcry, sunkenvisitorbeige, sunkenvisitorsus, sunkenvisitortrip, pillarsmiami, pillarscarbon,
  pillarspeaches, greaseboytalrasha, greaseboycandycorn, greaseboypandowo, sortingstars, sortingcream, sortingdawn, sortingarcade,
  sortingmono, acidsynesthesia, acidloathing, acidloathingtwo, acidastralclassic, acidastral, malfnabducted, malfnhypno,
  malfnsubzero, babyshriiekcarbon, babyshriiekeuphoria, babyshriiektaro, babyshriiektiger, babyshriieksaiyan, livbeanxxx,
  livbeansplavender, livbeanorange, livbeancarbon, livbeandepths, liiterboxnoface, liiterboxeuphoria, liiterboxtaro, liiterboxtiger,
  liiterboxbeerus, dollblush, dolldots, dolltears, dollcross, toadliblush, toadlidrips, toadlicross, toadlistripes, toadlitips,
  eggsuphearts, eggsupswirl, eggsupplaid, blobbertcheese, blobbertgoo, blobbertgold, blobbertband, garbleteeth, garblegold,
  garblecracks, garblecookie, garblebait,
};
