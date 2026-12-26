// Painted artwork for the sculpts in models64.js and models65.js. Same format as art.js,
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

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// Paint rubbed off the edges of a bounty hunter's helmet.
const bf03wear = { paints: { silver: { c: '#a9a6a0', metal: true }, rust: '#7c4a34' }, mark(x, y, z, m) {
  const v = V(y, z), g = noise(x * 11, v * 11, z * 5, 3), h = noise(x * 3.2, v * 3.2, 2, 8);
  if (m === 'base') return h > 0.6 ? 'rust' : undefined;
  if (m === 'body' || m === 'patch' || m === 'rim') return g > 0.7 && h > (m === 'rim' ? 0.42 : 0.5) ? 'silver' : undefined;
} };

// Rings on the eyes of the square skull.
const commswirl = { paints: { ring: '#fbd0cc' }, mark(x, y, z, m) { if (m === 'eye') { const r = hypot(abs(x) - 0.4, y - 0.06) * 13; return r - floor(r) > 0.55 ? 'ring' : undefined; } } };

// Sugar strands on pink icing.
const specsprinkle = { paints: { red: '#e03850', orange: '#f49a2c', blue: '#6470b8', white: '#f4e4f0' }, mark(x, y, z, m) {
  if (m !== 'icing' || z < 0.82) return;
  const i0 = floor(x * 3.6), j0 = floor(y * 3.6);
  for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) {
    const g = noise(i * 5.7, j * 3.9, 1, 5), h = noise(i * 3.1, j * 7.3, 2, 5), a = g * 9 + h * 14, u = x - (i + 0.25 + 0.5 * g) / 3.6, w = y - (j + 0.25 + 0.5 * h) / 3.6, c = 0.075 * cos(a), s = 0.075 * sin(a);
    if (line(u, w, -c, -s, c, s, 0.04) < 0) return ['red', 'orange', 'blue', 'white'][(((i * 3 + j * 2 + floor(g * 4)) % 4) + 4) % 4];
  }
} };

// A blue glow that has bled into clear resin round the coffin.
const partyglow = { paints: { blue: { c: '#4a9cd8', clear: 0.3 } }, mark(x, y, z, m) { if ((m === 'body' || m === 'top') && 1.1 - hypot(x - 0.62, (y + 0.05) * 0.8, (z - 0.72) * 1.1) * 1.5 + 0.34 * (noise(x * 40, y * 40, z * 40, 6) - 0.5) > 0.5) return 'blue'; } };

// Blood under the eyes, spots of it on the sides, and yellow bile running out under the teeth.
const MIMIC_SPOTS = [[-0.34, 0.74, 0.06], [-0.06, 0.6, 0.05], [0.22, 0.66, 0.045], [-0.44, 0.44, 0.045], [-0.2, 0.32, 0.055], [0.12, 0.36, 0.045], [-0.02, 0.12, 0.035]];
const mimicplague = { paints: { blood: '#f42c34', bile: '#e8e070', spot: '#e01c28' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), ax = abs(x);
  if (n > 0.05 && ax < 0.8) {
    if (m === 'body' && v < -0.2) {
      const u = x + 0.02, d = min(max(abs(u) - 0.25, abs(v + 0.5) - 0.3), line(u, v, -0.16, -0.7, -0.17, -0.9, 0.095), line(u, v, 0.15, -0.7, 0.18, -1.12, 0.095), disc(u - 0.2, v + 1.04, 0.16, 0.08));
      if (d < 0) return 'bile';
    }
    if (m !== 'eye' && m !== 'tooth' || (m === 'tooth' && v > -0.24)) {
      const e = min(line(ax, v, 0.28, 0.06, 0.4, -0.04, 0.12), line(ax, v, 0.42, -0.06, 0.58, -0.22, 0.09)) + 0.12 * (noise(x * 9, v * 9, 1, 4) - 0.5);
      if (e < 0) return 'blood';
    }
  }
  if (m === 'body' && ax > 0.72 && n < 0.1 && z < 0.9) for (const [a, b, r] of MIMIC_SPOTS) if (disc(y - a, z - b, r * 1.5) < 0) return 'spot';
} };

// Pentamod: coloured flakes in the black top only.
const pentamodsummer = { paints: { green: '#2fae5c', blue: '#3c5cc4', gold: '#d8c050', dark: '#1c5a4c' }, mark(x, y, z, m) { return m === 'top' ? speck(['green', 'blue', 'dark', 'gold', 'green', 'dark', 'blue'], 13, 0.6, 4)(x, y, 1) : undefined; } };
const pentamodember = { paints: { red: '#c8402c', green: '#2c8c4c', ember: '#7c2c24' }, mark(x, y, z, m) { return m === 'top' ? speck(['red', 'ember', 'ember', 'green', 'ember'], 10, 0.42, 9)(x, y, 1) : undefined; } };

// Heckula: spatters of red over the black fur and face.
const heckulablood = { paints: { blood: '#e4202c' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'face' && m !== 'puck') return;
  const v = V(y, z), a = noise(x * 5 + 9, y * 5 + 9, z * 5, 8), b = noise(x * 13 + 9, y * 13 + 9, z * 13, 3);
  if (m === 'puck') return a > 0.74 ? 'blood' : undefined;
  if (m === 'face' && hypot(x / 0.56, (v + 0.6) / 0.34) < 0.8 + 0.4 * b) return 'blood';
  if (m === 'face') return b > 0.86 - 0.12 * (hypot(x + 0.1, v + 0.2) < 0.45) - 0.3 * (x < -0.6) ? 'blood' : undefined;
  return a > (x < 0 ? 0.6 : 0.76) ? 'blood' : undefined;
} };

// Ridges: torn gold leaf across the middle of the fins and up two of their tips.
const ridgesleaf = { paints: { gold: { c: ['#ecc048', '#fbdc80', '#cc982c'], mix: 'marble', scale: 5, metal: true }, pale: { c: '#fff0b8', metal: true } }, mark(x, y, z) {
  const near = min(hypot((x + 0.1) / 0.36, (y + 0.42) / 0.42), hypot((x - 0.76) / 0.2, (y + 0.05) / 0.5), hypot((x + 0.02) / 0.16, (y - 0.4) / 0.34), hypot((x - 0.4) / 0.14, (y + 0.4) / 0.3));
  const r = noise(x * 9 + 5, y * 9 + 5, z * 9, 2) + 0.4 * (noise(x * 21 + 5, y * 21 + 5, z * 21, 7) - 0.5);
  if (r < 0.06 + 0.5 * near) return;
  return noise(x * 13 + 9, y * 13 + 40, z * 13, 6) > 0.6 ? 'pale' : 'gold';
} };

// Infernal Brimcap: black flakes and blue foil behind the sign and down the walls.
const infernalfoil = { paints: { foil: { c: ['#2c86f8', '#54b4fc', '#3c62f0'], mix: 'marble', scale: 4 }, deep: '#6a38f4', soot: '#241f38' }, mark(x, y, z, m) {
  if (m === 'rim') return;
  const a = noise(x * 5 + 9, y * 5 + 9, z * 4, 4), b = noise(x * 10 + 9, y * 10 + 9, z * 9, 7);
  if (z > 1.05) return hypot(x, y) < 0.6 ? (a > 0.58 ? 'foil' : m === 'sign' || a < 0.46 ? 'soot' : undefined) : b > 0.8 ? 'foil' : undefined;
  if (x > 0.6 && x > -y) return z > 0.72 && abs(y + 0.05) < 0.42 ? (abs(y + 0.05) < 0.24 && a > 0.4 ? 'deep' : 'soot') : z > 0.3 && y < -0.1 && a + 0.4 * b < 0.52 ? 'soot' : undefined;
  return y < 0 && z > 1.08 - 0.34 * (x + 1) * a - 0.4 * b - 0.12 * (x > -0.3) ? (a > 0.72 ? 'deep' : 'soot') : undefined;
} };

// SodieCaps: strokes of green and spots of red over the violet keys.
const sodiebrows = face({ red: '#e8302c', green: '#28b058' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(line(x, v, -0.58, 0.68, -0.74, 0.08, 0.075), line(x, v, -0.82, 0.46, -0.46, 0.38, 0.07), line(x, v, 0.32, 0.7, 0.72, 0.6, 0.065), line(x, v, 0.52, 0.82, 0.46, 0.54, 0.06)) < 0) return 'green';
  if (min(disc(x + 0.34, v - 0.76, 0.2, 0.11), disc(x + 0.22, v - 0.58, 0.08, 0.06), disc(x - 0.52, v - 0.42, 0.18, 0.11), disc(x - 0.26, v - 0.86, 0.07, 0.06), disc(x - 0.78, v - 0.4, 0.05, 0.04), disc(x + 0.62, v - 0.24, 0.05, 0.05)) < 0) return 'red';
});
const sodiespots = face({ red: '#e8302c', pink: '#f49080' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(disc(x - 0.16, v + 0.86, 0.16, 0.12), disc(x - 0.02, v + 0.7, 0.05, 0.06), disc(x - 0.6, v + 0.74, 0.08, 0.06), disc(x - 0.78, v + 0.56, 0.07, 0.05), disc(x - 0.88, v + 0.36, 0.05, 0.05), disc(x - 0.8, v - 0.72, 0.09, 0.06), disc(x - 0.6, v - 0.9, 0.07, 0.04)) < 0) return 'red';
  if (disc(x + 0.52, v + 0.74, 0.08, 0.05) < 0) return 'pink';
}, -0.4);

/** Shards of foil: each little cell takes one of the names, or none. */
const shards = (names, k, part, seed) => (x, y, z) => { const h = noise(floor(x * k) * 5.3, floor((y - z) * k) * 4.7, 1, seed); return h < part ? names[floor(h * 991) % names.length] : undefined; };

const enlightenedOpal = shards(['coral', 'rose', 'gold', 'mint', 'lilac'], 13, 0.45, 5), enlightenedSpark = speck(['teal', 'green', 'blue', 'teal'], 9, 0.2, 8);
const enlightenednova = { paints: { coral: '#f0805c', rose: '#f0a4b0', gold: '#f0c890', mint: '#7ce0a8', lilac: '#b8b0ec', teal: '#40d8e0', green: '#58e8a0', blue: '#5878f4' }, mark: (x, y, z, m) => (m === 'deep' ? enlightenedOpal(x, y, z) : m === 'line' ? undefined : enlightenedSpark(x, y, z)) };
const enlightenedFire = shards(['rust', 'orange', 'plum', 'rust'], 14, 0.4, 3), enlightenedGlow = shards(['magenta', 'violet', 'magenta', 'orange', 'violet', 'gold', 'magenta', 'green', 'blue'], 15, 0.55, 9);
const enlightenednight = { paints: { rust: '#a04c20', orange: '#e8842c', plum: '#7c2ca0', magenta: '#e034c0', violet: '#8c30e4', gold: '#e8b838', green: '#58b050', blue: '#3c78f0' }, mark(x, y, z, m) {
  if (m === 'body') return z < 0.35 && noise(x * 5, y * 5, z * 5, 2) > 0.5 ? undefined : enlightenedFire(x, y, z);
  // The colored foil lies thickest towards the right and the front.
  if (m === 'top' && noise(x * 3, y * 3, 1, 4) + 0.35 * (x - y) > 0.42) return enlightenedGlow(x, y, z);
} };

// The stem seen twice, once through the top and once through the front, with the marks round it.
const clearboiHook = (x, w) => stroke(x, w, [-0.1, 0.13, 0.08, 0.15, 0.12, 0.06, 0.12, -0.08, 0.04, -0.14, -0.05, -0.12], 0.045);
const clearboiPlus = (x, w) => min(rect(x, w, 0.11, 0.035), rect(x, w, 0.035, 0.11));
const clearboishell = { paints: { well: { c: '#8a856c', clear: 0.35 }, post: { c: '#dcd8be', clear: 0.3 }, cross: '#6c6750', mark: '#f0eede', edge: { c: '#e8e4cc', clear: 0.4 } }, mark(x, y, z) {
  const post = (u, w) => (rect(u, w, 0.17, 0.045) < 0 || rect(u, w, 0.045, 0.17) < 0 ? 'cross' : disc(u, w, 0.25) < 0 ? 'post' : undefined);
  if (z > 1.18) {
    if (y > 0.5) return 'edge';
    const w = y + 0.36;
    return post(x, w) ?? (clearboiHook(x + 0.36, y - 0.2) < 0 || clearboiHook(x - 0.42, y - 0.22) < 0 || clearboiPlus(x - 0.46, y + 0.32) < 0 ? 'mark' : rect(x, y + 0.2, 0.56, 0.62, 0.06) < 0 ? 'well' : undefined);
  }
  if (y < -0.6 && abs(y) > abs(x)) return post(x, z - 0.78) ?? (clearboiPlus(x - 0.48, z - 0.7) < 0 || clearboiPlus(x + 0.38, z - 0.34) < 0 ? 'mark' : rect(x, z - 0.66, 0.66 - 0.1 * z, 0.5, 0.04) < 0 ? 'well' : undefined);
  if (x > 0.6) return clearboiPlus(y - 0.1, z - 0.7) < 0 || clearboiHook(y + 0.4, z - 0.62) < 0 ? 'mark' : rect(y, z - 0.62, 0.6, 0.5, 0.04) < 0 ? 'well' : undefined;
} };

const bstocksHole = (x, v) => { const a = x + 0.52, b = v + 0.42; return hypot(a, b) - 0.1 - 0.13 * max(0, sin(atan2(b, a) * 5 + 1)) ** 4; };
const bstocksCut = (x, v) => line(x, v, 0.61, -0.04, 0.52, -0.7, 0.022);
/** Stripes of a rolled-up sweet, centred on (0, 0). */
const bstocksSwirl = (u, w, turn, pitch = 0.1) => { const r = hypot(u, w), t = r / pitch - atan2(w, u) / (2 * PI) + turn; return t - floor(t) < 0.5; };
const bstocksDots = (seed, k, r) => { const s = speck([1], k, r, seed); return (x, v) => s(x, v + 9, 0.96) === 1; };

const pentamercStar = [0, 1, 2, 3, 4, 5].map((i) => { const a = -PI / 2 + (i * 4 * PI) / 5; return [-0.08 + 0.58 * cos(a), 0.02 + 0.58 * sin(a)]; }).flat();
const pentamercspinel = face({ glow: { c: '#b04c74', clear: 0.3 }, haze: { c: '#843a58', clear: 0.25 }, shine: '#c87c98', dark: '#2c1420' }, (x, v, ax, m, _x, y, z) => {
  if (bstocksHole(x, v) < -0.04 || bstocksCut(x, v) < 0) return 'dark';
  if (m === 'patch') return;
  const d = min(stroke(x, v, pentamercStar, 0), abs(hypot(x + 0.08, v - 0.02) - 0.6));
  if (d < 0.055) return 'glow';
  if (d < 0.1 + 0.04 * noise(x * 6, v * 6, 1, 3) && noise(x * 13, v * 13, 2, 5) > 0.3) return 'haze';
}, 0);
const pentamercpvt = face({ white: '#f2eeea', dark: '#241218' }, (x, v, ax, m) => {
  if (m === 'patch') return 'white';
  if (m === 'eye' || m === 'bridge') return;
  const w = noise(x * 5, v * 5, 1, 6) - 0.5;
  // White rubbed round the lenses, over the brow in two patches and down into the folds of the hole.
  if (ax < 0.88 && v > 0.05 + 0.16 * w + 0.07 * sin(x * 13) && v < 0.68 + 0.1 * w && !(ax < 0.2 && v > 0.58)) return 'white';
  if (v >= 0.6 && v < 0.98 + 0.1 * w && ax > 0.17 + 0.3 * w && ax < 0.8 + 0.2 * w) return 'white';
  if (min(disc(x - 0.62, v + 0.4, 0.17, 0.32), disc(x - 0.5, v + 0.36, 0.18, 0.2)) + 0.12 * w < 0) return 'white';
  const r = hypot(x + 0.52, v + 0.42), a = atan2(v + 0.42, x + 0.52);
  if (r > 0.1 && r < 0.3 + 0.1 * w && sin(a * 5 + 1) > 0.1 + w) return 'white';
  if (r <= 0.1) return 'dark';
}, 0);

const bstocksRed = [-0.62, -0.08, -0.45, -0.38, -0.2, -0.56, 0.06, -0.6, 0.34, -0.52, 0.66, -0.2];
const bstocksSplat = bstocksDots(4, 5, 0.09), bstocksSplat2 = bstocksDots(9, 5, 0.1);
const bstockswhy = face({ blue: '#48a4ec', red: '#dc2c2c', blood: '#7c1a1e', black: '#1a181b' }, (x, v, ax, m) => {
  if (m === 'eye') { const u = ax - 0.43; return v > 0.31 + 0.3 * (ax - 0.12) + 0.03 * sin(x * 21) ? 'black' : hypot(u, v - 0.33) < 0.06 ? 'black' : hypot(u, v - 0.33) < 0.14 ? 'red' : undefined; }
  if (m === 'bridge') return 'blood';
  if (bstocksCut(x, v) < 0) return 'blood';
  // Blood has run down from between the lenses, over the clown's paint.
  if (stroke(x, v, [0.34, 0.16, 0.27, -0.2, 0.26, -0.95], 0.07 + 0.05 * (v < -0.2)) < 0 || stroke(x, v, [0.3, -0.2, 0.66, 0.02, 0.92, 0.1], 0.035) < 0 || poly(x, v, [-0.8, 0.2, -0.36, 0.18, -0.5, -0.06]) < 0 || stroke(x, v, [-0.6, -0.72, -0.3, -0.86], 0.05) < 0) return 'blood';
  if (disc(x + 0.06, v + 0.14, 0.2, 0.21) < 0) return 'red';
  if (stroke(x, v, bstocksRed, 0.1) < 0) return 'red';
  if (poly(x, v, [-0.28, 0.12, -0.52, 0.0, -0.5, -0.2, -0.38, -0.36]) < 0.01 || poly(x, v, [0.36, 0.2, 0.74, 0.2, 0.52, -0.14]) < 0.01 || poly(ax, v, [0.28, 0.64, 0.58, 0.64, 0.42, 0.92]) < 0) return 'blue';
  if (bstocksSplat(x, v)) return 'blood';
}, 0);
const bstocksbuggin = face({ blue: '#2c80e0', red: '#e02420', blood: '#7c1c20', pink: '#c83450', smear: '#e09890' }, (x, v, ax, m) => {
  if (m === 'eye') return bstocksSwirl(ax - 0.43, v - 0.4, x < 0 ? 0.2 : 0.6) ? 'pink' : undefined;
  if (m === 'bridge') return;
  if (poly(ax, v, [0.3, 0.15, 0.56, 0.15, 0.43, -0.1]) < 0.01 || poly(ax, v, [0.3, 0.64, 0.58, 0.64, 0.45, 0.88]) < 0) return 'blue';
  if (stroke(x, v, [-0.9, 0.5, -0.8, 0.1, -0.64, -0.3], 0.13) < 0 || stroke(x, v, [0.02, 0.74, 0.2, 0.86, 0.3, 1.0], 0.09) < 0 || stroke(x, v, [0.16, 0.16, 0.05, -0.1, -0.05, -0.36, -0.32, -0.8], 0.065) < 0 || stroke(x, v, [0.7, 0.66, 0.92, 0.5], 0.04) < 0) return 'blood';
  if (disc(x + 0.02, v + 0.1, 0.15, 0.16) < 0) return 'smear';
  if (stroke(x, v, bstocksRed, 0.105) < 0) return 'red';
  if (bstocksSplat2(x, v)) return 'red';
}, 0);
const bstockszoned = face({ black: '#1a191c', grey: '#8088a0', dot: '#1a191c' }, (x, v, ax, m) => {
  if (m === 'eye') { const u = ax - 0.43, w = v - 0.4, k = 1 + 0.12 * sin(atan2(w, u) * 5); return bstocksSwirl(u * k, w * k, x < 0 ? 0.3 : 0.75, 0.115) ? 'grey' : undefined; }
  if (m === 'patch') return 'black';
  if (m === 'bridge') return;
  const d = rect(x, v - 0.4, 0.75, 0.2, 0.08), spikes = min(line(x, v, -0.34, 0.6, -0.38, 0.78, 0.035), line(x, v, 0.4, 0.6, 0.38, 0.8, 0.035), line(x, v, -0.76, 0.6, -0.84, 0.68, 0.04), line(x, v, 0.76, 0.6, 0.84, 0.72, 0.03), line(x, v, -0.7, 0.2, -0.72, 0.06, 0.04), line(x, v, -0.22, 0.2, -0.22, 0.08, 0.03), line(x, v, 0.28, 0.2, 0.28, 0.02, 0.035), line(x, v, 0.76, 0.2, 0.78, 0.06, 0.03));
  if (min(d - 0.07 - 0.03 * sin(x * 17), spikes) < 0) return 'black';
  if (min(line(x, v, 0.46, -0.62, 0.4, -0.8, 0.045), line(x, v, 0.7, -0.6, 0.72, -0.82, 0.04), disc(x + 0.94, v - 0.4, 0.04), disc(x - 0.95, v - 0.24, 0.035)) < 0) return 'black';
}, 0);
const bstocksPetal = (x, v) => { for (let i = 0; i < 8; i++) { const a = -0.62 + i * 0.185, t = (a - 0.03) * 0.8, p = x - a, q = v + 0.88 - 0.12 * a * a; if (disc(p - q * t, q + p * t, 0.062, 0.14) < 0) return i % 2 ? 'yellow' : 'purple'; } };
const bstocksvalor = face({ pink: '#e868c0', yellow: '#ecd838', orange: '#f8a050', purple: '#9450d8', wet: '#0c0b10' }, (x, v, ax, m) => {
  if (m === 'eye') { const u = ax - 0.43, w = v - 0.4, a = atan2(w * 1.3, u), k = (a / (2 * PI)) * 7; return hypot(u, w * 1.3) > 0.09 && hypot(u * 0.8, w * 1.3) < 0.2 && abs(k - floor(k) - 0.5) < 0.2 ? 'yellow' : undefined; }
  if (m === 'bridge') return;
  if (m === 'patch' || bstocksCut(x, v) < 0) return 'wet';
  for (const i of [0.26, 0.48, 0.71]) if (disc(ax - i, v - 0.13 - (x > 0 ? 0 : 0.04), 0.075) < 0) return 'pink';
  for (const i of [-0.62, -0.32, -0.02, 0.28, 0.58]) if (disc(x - i, v - 0.72, 0.07) < 0) return 'pink';
  // A heart for a nose.
  if (min(disc(ax - 0.095, v + 0.12, 0.115, 0.105), poly(ax, v, [-0.1, -0.13, 0.2, -0.16, 0, -0.4, -0.2, -0.16])) < 0) return 'orange';
  return v < -0.65 ? bstocksPetal(x, v) : undefined;
}, -0.4);
const bstocksxx = face({ black: '#19181b', dark: '#3c3a44' }, (x, v, ax, m) => {
  if (m === 'eye') { const u = ax - 0.43, w = v - 0.4; return min(line(u, w, -0.15, 0.1, 0.15, -0.1, 0.045), line(u, w, 0.15, 0.1, -0.15, -0.1, 0.045)) < 0 ? 'black' : undefined; }
  if (m === 'bridge') return noise(x * 9, v * 9, 1, 3) > 0.5 ? 'black' : undefined;
  if (bstocksHole(x, v) < 0) return hypot(x + 0.5, v + 0.42) < 0.06 ? 'dark' : 'black';
}, 0);

const miscproto = face({ dark: '#34363e', amber: { c: '#dcbc78', clear: 0.3 } }, (x, v, ax, m) => {
  if (m === 'eye') return hypot(x + 0.52, v - 0.37) < 0.075 || hypot(x - 0.5, v - 0.38) < 0.06 ? 'dark' : x < 0 ? 'amber' : undefined;
  if (bstocksHole(x, v) < -0.03 || bstocksCut(x, v) < 0) return 'dark';
}, 0);
const miscsodie = face({ dark: '#3c3440', blood: '#a03c44', dusk: '#7c6470', blush: '#e0988c' }, (x, v, ax, m) => {
  if (m === 'eye') return bstocksSwirl(ax - 0.43, v - 0.4, 0.3, 0.13) && hypot(ax - 0.43, v - 0.4) < 0.2 ? 'blush' : undefined;
  if (bstocksHole(x, v) < -0.04 || bstocksCut(x, v) < 0) return 'dark';
  // Red has bled into the resin under the lenses.
  const h = noise(x * 5, v * 5, 1, 7) - 0.9 * hypot(x + 0.05, (v + 0.3) * 1.1);
  if (m === 'body' && v < 0.2) return h > 0.16 && noise(x * 12, v * 12, 1, 2) > 0.48 ? 'blood' : h > -0.04 && noise(x * 11, v * 11, 1, 2) > 0.4 ? 'dusk' : undefined;
}, 0);
const miscSplash = bstocksDots(6, 6, 0.13);
const miscblood = face({ red: '#e85434', blood: '#7c1c28', flush: '#d8685c', dark: '#26282a' }, (x, v, ax, m) => {
  if (m === 'eye') return bstocksSwirl(ax - 0.43, v - 0.4, x < 0 ? 0.1 : 0.5) ? 'red' : undefined;
  if (bstocksCut(x, v) < 0) return 'dark';
  const d = rect(x - 0.43, v - 0.4, 0.31, 0.19, 0.08);
  if (x > 0.1 && d < 0.09 && v < 0.5) return 'flush';
  if (stroke(x, v, [0.12, 0.16, 0.2, 0.02, 0.24, -0.34], 0.05) < 0 || stroke(x, v, [0.4, 0.1, 0.8, 0.22, 0.9, 0.62], 0.07) < 0 || stroke(x, v, [0.74, 0.16, 0.8, -0.2], 0.045) < 0 || stroke(x, v, [0.12, -0.02, -0.3, -0.2, -0.66, -0.12], 0.026) < 0 || stroke(x, v, [-0.2, 0.1, -0.05, -0.04], 0.06) < 0) return 'blood';
  if (disc(x - 0.02, v + 0.72, 0.1) < 0 || stroke(x, v, [-0.18, -0.6, 0.02, -0.72, 0.06, -0.92], 0.028) < 0) return 'blood';
  if (v < 0.24 && miscSplash(x, v)) return 'blood';
}, 0);
const MISCBUNNY = [-0.55, 0.2, -0.36, 0.18, -0.07, 0.23, 0.1, 0.38, 0.34, 0.51, 0.61, 0.55, 0.62, 0.48, 0.39, 0.41, 0.15, 0.22, 0.18, 0.03, 0.46, 0.28, 0.78, 0.27, 0.79, 0.07, 0.65, -0.02, 0.38, -0.17, 0.49, -0.35, 0.52, -0.55, 0.46, -0.73, 0.25, -0.8, -0.03, -0.77, -0.2, -0.71, -0.38, -0.48, -0.53, -0.44, -0.62, -0.22, -0.6, -0.01];
const MISCEAR = [0.18, 0.07, 0.42, 0.31, 0.74, 0.29, 0.74, 0.08, 0.36, -0.09];
const miscbunny = canvas({ white: '#f0eef0', ink: '#1c1a22', lilac: '#a47cd4' }, (x, w, ax, z) => {
  if (z < 0.98) return;
  const u = x / 0.93, v = (w - 0.02) / 0.93;
  if (poly(u, v, MISCEAR) < 0) return 'lilac';
  if (poly(u, v, MISCBUNNY) < 0) {
    const e = hypot(u + 0.19, v + 0.32);
    if ((e < 0.16 && e > 0.055) || stroke(u, v, [-0.1, -0.25, 0.08, -0.2], 0.05) < 0 || stroke(u, v, [-0.32, -0.03, -0.2, 0.02, -0.07, -0.08], 0.05) < 0 || stroke(u, v, [0.03, -0.5, 0.29, -0.6], 0.035) < 0 || stroke(u, v, [0.1, -0.4, 0.34, -0.48], 0.035) < 0 || stroke(u, v, [-0.52, 0.12, -0.45, -0.02], 0.055) < 0 || disc(u + 0.55, v + 0.26, 0.09, 0.12) < 0) return 'lilac';
    return 'white';
  }
  if (poly(u, v, MISCBUNNY) < 0.1 && v > -0.75) return 'ink';
}, 0);

// Half black, half white, with a star in each eye.
const dragonyinyang = face({ black: '#26242a', white: '#f4f1ee', grey: '#77747a', dim: '#4c4a52', red: '#e0342c', pale: '#c4bcb8' }, (x, v, ax, m) => {
  const left = x + 0.03 * sin(v * 9) < 0;
  if (m === 'eye') {
    const u = ax - 0.5, w = v - 0.05, a = x < 0 ? -u - 0.02 : u - 0.03, s = sqrtStar(a * 0.96 + w * 0.26, w * 0.96 - a * 0.26);
    if (hypot(a - 0.11, w + 0.13) < 0.05 || hypot(a + 0.1, w - 0.13) < 0.045) return left ? 'white' : 'red';
    return s < 0 ? (left ? 'white' : 'red') : hypot(a, w) < 0.215 ? (left ? 'dim' : 'white') : left ? 'black' : 'grey';
  }
  if (m === 'nose') return 'grey';
  if (m === 'tooth') return left ? 'white' : 'black';
  if (m === 'crest' || m === 'curl') {
    if (!left) for (const [a, b, c, d] of DRAGONMARKS) if (rect((x - a) * 0.9 + (v - b) * 0.4, (v - b) * 0.9 - (x - a) * 0.4, c, d, 0.03) < 0) return 'red';
  } else if (poly(ax, v, [0.5, -1.1, 0.56, -0.74, 0.62, -0.84, 0.66, -0.76, 0.8, -1.1]) < 0) return left ? 'pale' : 'black';
  return left ? 'black' : undefined;
}, -9);
const DRAGONMARKS = [[0.06, 0.82, 0.09, 0.05], [0.2, 0.72, 0.11, 0.055], [0.16, 0.97, 0.08, 0.05], [0.36, 0.66, 0.06, 0.055], [0.5, 0.69, 0.06, 0.05], [0.66, 0.6, 0.055, 0.05], [0.8, 0.56, 0.035, 0.09], [0.6, 0.84, 0.08, 0.035], [0.86, 0.76, 0.035, 0.08]];
const sqrtStar = (u, w) => Math.sqrt(abs(u) / 0.23) + Math.sqrt(abs(w) / 0.23) - 1;
const dragonemo = face({ lid: '#5ca8e0', ring: '#3a2cb0', deep: '#2c1c6c', pale: '#e4e8f8', plum: '#7430c4', blue: '#3040d0', night: '#2a1c74' }, (x, v, ax, m, _x, y, z) => {
  if (m === 'eye') {
    const u = ax - 0.46, w = v - 0.05, r = hypot(u, w);
    // The lid hangs lowest towards the snout.
    if (w > 0.06 + 0.34 * (ax - 0.5)) return 'lid';
    return r < 0.055 ? 'deep' : r < 0.12 ? 'pale' : r < 0.185 ? 'deep' : r < 0.225 ? 'ring' : undefined;
  }
  if (m === 'fin') return z < 0.34 ? 'night' : z < 0.52 ? 'blue' : z < 0.64 ? 'plum' : undefined;
  if (m === 'crest') return v > dragonemoEdge(ax) + 0.2 ? (ax < 0.1 && v < 0.92 ? 'plum' : 'lid') : undefined;
}, -9);
const dragonemoEdge = (ax) => 0.36 + 0.24 * min(1, max(0, (ax - 0.05) / 0.35)) - 0.34 * min(1, max(0, (ax - 0.6) / 0.4));

// Large green eyes with a cross of light in them.
const rascalaniya = face({ ink: '#1c2c2c', green: '#4c9434', lime: '#a8d848', white: '#f8f6f4', shade: '#f0d4cc', piping: '#a8b428', pink: '#f0a094' }, (x, v, ax, m, _x, y, z) => {
  if (m === 'body') return abs(z - 0.13) < 0.024 ? 'piping' : undefined;
  if (m === 'inner') return ax < 0.76 ? 'pink' : undefined;
  if (m !== 'face') return;
  const u = ax - 0.45, w = v + 0.13, r = disc(u, w, 0.155, 0.2);
  if (disc(u, w, 0.03, 0.09) < 0 || disc(u, w, 0.07, 0.03) < 0) return 'lime';
  if (disc(u, w, 0.1, 0.145) < 0) return 'green';
  if (r < 0) return 'ink';
  if (stroke(ax, v, [0.2, -0.14, 0.26, 0.04, 0.42, 0.1, 0.6, 0.08, 0.69, -0.06], 0.028) < 0 || stroke(ax, v, [0.3, 0.2, 0.44, 0.24, 0.54, 0.22], 0.018) < 0) return 'ink';
  if (disc(u, w, 0.24, 0.21) < 0) return 'white';
}, -9);

/** Lashes, brows and lips of a sleeping face; what else is painted on it comes from extra(). */
const hunterFace = (x, v, ax, extra) => {
  if (stroke(ax, v, [0.09, -0.06, 0.16, -0.1, 0.24, -0.1, 0.32, -0.05], 0.019) < 0 || line(ax, v, 0.3, -0.08, 0.34, -0.12, 0.012) < 0) return 'ink';
  if (stroke(ax, v, [0.09, 0.04, 0.2, 0.07, 0.31, 0.04], 0.012) < 0) return 'browline';
  if (min(disc(ax - 0.045, v + 0.42, 0.06, 0.035), disc(x, v + 0.465, 0.085, 0.035)) < 0) return 'lip';
  const e = extra(x, v, ax);
  if (e) return e;
  if (disc(ax - 0.2, v + 0.02, 0.14, 0.07) < 0 || disc(ax - 0.27, v + 0.26, 0.09, 0.07) < 0) return 'blush';
};
const HUNTER_HEM = [-0.2, 0.3, 0.12, 0.3, 0.32, 0.2, 0.44, 0.02, 0.58, -0.2, 0.86, -0.42, 0.9, -1.4, -0.2, -1.4], HUNTER_STITCH = [0, 0.42, 0.17, 0.41, 0.33, 0.33, 0.47, 0.19, 0.57, 0.02];
/** The hood's patterns: d runs out from the opening, t along the row of triangles. */
const hunterArc = (ax, v) => poly(ax, v, HUNTER_HEM);
const hunterStitch = (ax, v, f) => { for (let i = 0; i < HUNTER_STITCH.length; i += 2) if (f(ax - HUNTER_STITCH[i], v - HUNTER_STITCH[i + 1])) return true; return false; };
const hunterdusk = face({ ink: '#2a2024', browline: '#5c3834', lip: '#b42028', blush: '#eca898', blood: '#a01c24', white: '#f4f0e8', red: '#a42c24', teal: '#2ca4a4', wine: '#7c2420', black: '#201c20', yellow: '#f0c828', scarlet: '#d83020', blue: '#3c8cc8', stripe: '#8c2420' }, (x, v, ax, m) => {
  if (m === 'face') return hunterFace(x, v, ax, (a, b) => (min(disc(a - 0.24, b + 0.2, 0.09, 0.035), line(a, b, 0.2, -0.2, 0.2, -0.27, 0.014), line(a, b, 0.25, -0.2, 0.25, -0.33, 0.016), line(a, b, 0.3, -0.18, 0.3, -0.28, 0.014)) < 0 ? 'blood' : undefined));
  if (m === 'hood') return hunterStitch(ax, v, (p, q) => max(abs(p), abs(q)) < 0.062 && abs(abs(p) - abs(q)) < 0.028) ? 'white' : undefined;
  if (m === 'crown') { const d = hunterArc(ax, v), t = x / 0.24 + 0.5 - floor(x / 0.24 + 0.5), q = (d - 0.19) / 0.22, k = abs(t - 0.5) * 2; return q > 0.88 || q < 0.08 ? 'black' : abs(k - q) < 0.24 ? 'teal' : k < q ? undefined : 'wine'; }
  if (m === 'band') { const p = (0.66 * v - 0.75 * ax + 3) / 0.36, q = (hunterArc(ax, v) - 0.36) / 0.32, k = p - floor(p) - 0.5; return abs(abs(k) - abs(q)) < 0.085 || abs(k) > 0.46 ? 'stripe' : undefined; }
  if (m === 'feather') { const p = (ax - 0.64) * 0.78 + (v - 0.8) * 0.62, q = (v - 0.8) * 0.78 - (ax - 0.64) * 0.62; return p < -0.14 || q < -0.07 ? undefined : p < 0.0 ? 'yellow' : p < 0.13 ? 'scarlet' : 'black'; }
  if (m === 'bead') { const i = floor(x / 0.17 + 0.5); return i === 2 ? 'red' : abs(i) === 1 ? 'teal' : undefined; }
  if (m === 'gem') { const t = atan2(v - 0.15, x) * 3; return hypot(x, v - 0.15) < 0.07 && sin(t) > 0.2 ? (x + v > 0.15 ? 'yellow' : 'blue') : undefined; }
  if (m === 'dress') return abs(v + 0.72 + 0.4 * (ax - 0.3)) < 0.03 && ax < 0.36 ? 'white' : abs(v + 0.92) < 0.022 && (x * 9) % 1 > -0.4 && abs((x * 7 + 20) % 1) < 0.55 ? 'white' : undefined;
}, -9);
const hunternight = face({ ink: '#2a2024', browline: '#5c3834', lip: '#981c28', blush: '#e08c74', white: '#ece8ea', dot: '#b09ca8', black: '#242026', wine: '#5c2430', star: '#2a262c', grey: '#8c8890' }, (x, v, ax, m) => {
  if (m === 'face') return hunterFace(x, v, ax, (a, b, c) => (min(line(c, b, 0.23, -0.2, 0.23, -0.29, 0.03), line(c, b, 0.23, -0.15, 0.23, -0.2, 0.012)) < 0 ? 'ink' : disc(a, b - 0.045, 0.025) < 0 ? 'lip' : undefined));
  if (m === 'hood') return hunterStitch(ax, v, (p, q) => hypot(p, q) < 0.045 || hypot(p - 0.08, q + 0.03) < 0.04) ? 'dot' : undefined;
  if (m === 'crown') { const d = hunterArc(ax, v), t = x / 0.24 + 0.5 - floor(x / 0.24 + 0.5), q = (d - 0.19) / 0.22, k = abs(t - 0.5) * 2; return q > 0.84 || q < 0.12 || abs(k - q) < 0.2 ? 'white' : undefined; }
  if (m === 'band') { const p = (0.66 * v - 0.75 * ax + 3) / 0.22, q = hunterArc(ax, v) - 0.36, k = (p - floor(p) - 0.5) * 0.22; return abs(q) > 0.14 || hypot(k, q - (floor(p) % 2 ? 0.09 : -0.09)) < 0.085 ? 'white' : undefined; }
  if (m === 'bead') { const i = floor(x / 0.17 + 0.5); return i % 2 ? 'wine' : undefined; }
  if (m === 'gem') return hypot(x, v - 0.15) * (1 + 0.35 * sin(atan2(v - 0.15, x) * 6)) < 0.055 ? 'star' : undefined;
  if (m === 'brow') return abs(v - 0.13 - 0.12 * x * x) < 0.018 ? 'white' : undefined;
  if (m === 'dress') return abs(v + 0.72 + 0.4 * (ax - 0.3)) < 0.024 && ax < 0.36 ? 'white' : abs(v + 0.9) < 0.03 && abs((x * 7 + 20) % 1) < 0.5 ? 'white' : undefined;
}, -9);

// --- Smyleey x Godmade: Junkee ---
const junkeesplash = face({ mint: '#a4ecd0', gold: '#dcc41c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(disc(x - 0.02 + 0.4 * (v - 0.7), v - 0.7, 0.24, 0.06), disc(x + 0.26, v - 0.78, 0.14, 0.055), disc(x - 0.52 + 0.5 * (v - 0.68), v - 0.68, 0.075, 0.075)) + 0.03 * sin(x * 31 + v * 17) < 0) return 'mint';
  if (abs(stroke(ax, v, [0.08, 0.5, 0.3, 0.58, 0.5, 0.56], 0)) < 0.04) return 'gold';
});

// --- Sublyme Keys: Keybop ---
const keybopmoss = {
  paints: { moss: '#cdeea8', dust: '#8c78c0' },
  mark(x, y, z, m) {
    const v = V(y, z), n = N(y, z);
    if (m === 'visor') return noise(x * 26, v * 26, n * 9, 6) > 0.83 ? 'dust' : undefined;
    if (m === 'snout') return abs(x - 0.05 - 0.1 * v) < 0.05 + 0.03 * sin(v * 21) && v > 0.12 ? 'moss' : undefined;
    if (m !== 'body') return;
    if (n > 0.1 && disc(x - 0.02, v + 0.56, 0.4, 0.22) + 0.07 * sin(x * 24) * (v < -0.5 ? 1 : 0.2) < 0) return 'moss';
    return noise(x * 5 + 2, y * 5, z * 5, 9) > 0.76 ? 'moss' : undefined;
  },
};

// --- Sublyme Keys: Thocksteady ---
const thocksteadyfleck = {
  paints: { mint: '#b4d0b0', dust: '#a4b0c4' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z);
    if (N(y, z) > 0.1 && disc(x, v + 1.0, 0.44, 0.14) < 0) return 'mint';
    if (noise(x * 7, y * 7, z * 7, 11) > 0.8) return 'mint';
    if (noise(x * 24, y * 24, z * 24, 8) > 0.84) return 'dust';
  },
};

// Zy.cap: Pumskull and Shadow Cat. Which flank a point lies on, how far along it, and how high.
const zySide = (x, y, z) => (z > 1.02 ? undefined : abs(x) > abs(y) ? [x > 0 ? 1 : 2, x > 0 ? y : -y] : [y < 0 ? 0 : 3, y < 0 ? x : -x]);
const zyFlock = [
  [0, -0.6, 0.26, 0.19, 1], [0, -0.26, 0.68, 0.2, 0], [0, 0.06, 0.3, 0.16, 1], [0, 0.56, 0.46, 0.25, 0],
  [1, -0.5, 0.66, 0.2, 1], [1, -0.4, 0.22, 0.17, 0], [1, 0.02, 0.44, 0.22, 0], [1, 0.4, 0.74, 0.16, 1], [1, 0.56, 0.3, 0.21, 1],
  [2, -0.5, 0.3, 0.2, 0], [2, 0, 0.6, 0.2, 1], [2, 0.5, 0.4, 0.22, 0], [3, -0.5, 0.4, 0.22, 1], [3, 0, 0.6, 0.2, 0], [3, 0.5, 0.35, 0.2, 1],
];
// Drops running down from the upper edge: true where the paint has run.
const zyRun = (s, t, z, k, seed) => {
  const u = t * k + 20, i = floor(u), h = noise(i * 3.7, s * 5.1, 1, seed), g = noise(i * 7.9, s * 2.3, 2, seed), w = 0.2 + 0.14 * g, c = abs(u - i - 0.35 - 0.3 * h), end = 0.74 - 0.55 * h;
  return z > end ? c < w * (0.62 + 0.5 * max(0, z - 0.72) * 4) : hypot(c / k, z - end) < (w / k) * 1.1;
};

const pumlanterns = {
  paints: { red: '#ff7a32', amber: '#ffae2c', black: '#241c1c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const at = zySide(x, y, z);
    if (!at) return;
    for (const [s, a, b, k, c] of zyFlock) {
      if (s !== at[0]) continue;
      const p = (at[1] - a) / k, q = (z - b) / k;
      if (abs(p) > 1.2 || abs(q) > 1.9) continue;
      if (min(disc(abs(p) - 0.36, q - 0.12, 0.17, 0.24), disc(p, q + 0.42, 0.24, 0.2)) < 0) return 'black';
      if (min(disc(p, q, 1, 0.88), stroke(p, q, [0, 0.8, 0.1, 1.2, 0.42, 1.5], 0.17)) < 0) return c ? 'amber' : 'red';
    }
    return speck(['amber', 'red'], 6, 0.2, 9)(x, y, z);
  },
};
const catghosts = {
  paints: { pale: '#c0ecc2', green: '#46d244', black: '#1a2c30', blue: '#3f9cc0' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const at = zySide(x, y, z);
    if (!at) return;
    for (const [s, a, b, k, c] of zyFlock) {
      if (s !== at[0]) continue;
      const p = (at[1] - a) / k, q = (z - b) / k;
      if (abs(p) > 1.5 || abs(q) > 1.7) continue;
      if (min(disc(abs(p) - 0.34, q - 0.32, 0.15, 0.24), disc(p, q + 0.24, 0.17, 0.24)) < 0) return 'black';
      if (max(abs(p) - 0.62 - 0.34 * max(0, 0.2 - q) - 0.12 * sin(5 * q), hypot(p, max(0, q - 0.2)) - 1.15, -1 - 0.22 * sin(p * 6) - q) < 0) return c ? 'green' : 'pale';
    }
    return speck(['blue', 'green'], 6, 0.2, 9)(x, y, z);
  },
};
const pumdrips = {
  paints: { dark: '#5c4346', red: '#e8203a', navy: '#3c4e74' },
  mark(x, y, z, m) {
    const at = zySide(x, y, z);
    if (m === 'tree') return noise(x * 5, y * 5, 1, 3) > 0.56 ? 'red' : undefined;
    if (m !== 'body' && m !== 'moon') return;
    if (at) return z < 0.8 && !zyRun(at[0], at[1], z, 5, 8) ? 'dark' : undefined;
    const r = hypot(x - 0.02, y - 0.1), a = atan2(y - 0.1, x - 0.02);
    if (abs(r - 0.47) < 0.05 + 0.16 * noise(a * 3.2 + 9, r * 3, 1, 6)) return 'red';
    return speck(['navy'], 7, 0.28, 5)(x, y, z);
  },
};
const catsplash = {
  paints: { dark: '#56444f', rust: '#ff9444', white: '#f0e9e6' },
  mark(x, y, z, m) {
    if (m === 'cross' || m === 'rim') return y > 0.45 || (x < -0.52 && y > 0.1) ? 'white' : undefined;
    if (m === 'stone') return noise(x * 8, y * 8, 1, 2) > 0.5 ? 'white' : undefined;
    if (m === 'cat') return (x > 0.42 && y > -0.14) || (x > 0.2 && x < 0.34 && y < -0.14 && y > -0.26) ? 'white' : undefined;
    if (m === 'ledge' || m === 'rock') return noise(x * 6, y * 6, z * 3, 7) > 0.62 ? 'rust' : undefined;
    if (m !== 'body' && m !== 'moon') return;
    const at = zySide(x, y, z);
    if (at) return z > 0.86 ? undefined : zyRun(at[0], at[1], z, 6, 4) ? 'rust' : 'dark';
    const r = hypot(x, y - 0.12), a = atan2(y - 0.12, x);
    if (abs(r - 0.42) < 0.03 + 0.2 * noise(a * 4 + 9, r * 4, 1, 3)) return 'white';
  },
};
// Bad Habit Caps: The Graduate v2. Flecks of paint in the eyes.
const graduatedots = { paints: { rust: '#a8402c', red: '#e24a3c', cream: '#f2ead8', gold: '#e0b83c' }, mark(x, y, z, m) {
  if (m !== 'dotL' && m !== 'dotR') return;
  const v = y * C + (z - 0.86) * S;
  if (m === 'dotL') return v > 0.33 ? 'rust' : disc(x + 0.36, v - 0.16, 0.05) < 0 ? 'red' : undefined;
  return v > 0.34 ? 'gold' : disc(x - 0.36, v - 0.25, 0.05) < 0 ? 'cream' : disc(x - 0.41, v - 0.13, 0.05) < 0 ? 'red' : undefined;
} };

// LazyCaps: DSA Blanks and SA Blanks, poured in patches. Blobs are lists of x, y, radius along a stroke.
const lazyBlob = (x, y, p) => { let d = 9; for (let i = 0; i < p.length - 3; i += 3) { const dx = p[i + 3] - p[i], dy = p[i + 4] - p[i + 1], t = min(1, max(0, ((x - p[i]) * dx + (y - p[i + 1]) * dy) / (dx * dx + dy * dy + 1e-6))); d = min(d, hypot(x - p[i] - t * dx, y - p[i + 1] - t * dy) - p[i + 2] - t * (p[i + 5] - p[i + 2])); } return d; };
/** Edges that wander like poured resin. */
const lazyEdge = (x, y, z, k = 0.12) => k * 2 * (noise(x * 3.4, y * 3.4, z * 3.4, 5) - 0.5) + k * 0.8 * (noise(x * 9, y * 9, z * 9, 3) - 0.5);

const lazydsagold = { paints: { gold: { c: '#dcb052', flake: '#fbe6a4', density: 0.25 } }, mark(x, y, z, m) {
  if (m === 'top' && lazyBlob(x, y, [-0.3, 0.36, 0.09, 0.42, 0.46, 0.1, 0.3, 0.1, 0.13, -0.1, -0.06, 0.12]) + lazyEdge(x, y, z, 0.06) < 0) return 'gold';
  if (m === 'top' && min(hypot(x + 0.32, y - 0.2) - 0.14, hypot(x + 0.12, y + 0.42) - 0.14) + lazyEdge(x, y, z, 0.06) < 0) return 'gold';
} };

const lazydsadots = { paints: { blue: { c: '#2264dc', flake: '#7cb0ff', density: 0.15 } }, mark(x, y, z, m) {
  const e = lazyEdge(x, y, z, 0.05);
  if (m === 'top') return min(poly(x, y, [-0.32, 0.18, -0.12, 0.34, -0.02, 0.2, -0.1, 0.08]), poly(x, y, [-0.06, -0.06, 0.24, -0.02, 0.2, -0.4, 0.06, -0.32])) + e * 0.6 < 0 ? 'blue' : undefined;
  if (z > 0.8) return;
  if (x > abs(y)) return min(0.24 - z * 0.3 - hypot(y + 0.42, z - 0.36), 0.4 * z - 0.36 + 0.2 * y) + e > 0 ? undefined : hypot(y + 0.42, z - 0.36) + e < 0.13 ? undefined : 'blue';
  if (-y > abs(x)) return z < 0.26 + 2.4 * e ? 'blue' : undefined;
  if (y > abs(x)) return z < 0.6 + 2 * e ? 'blue' : undefined;
} };

/** Patches of several colors all over a blank: seeds as x, y, z, color name; the nearest one wins. */
const lazyPatches = (paints, seeds, k = 0.5) => ({ paints, mark(x, y, z) {
  const u = x + k * (noise(x * 3, y * 3, z * 3, 2) - 0.5), v = y + k * (noise(x * 3, y * 3, z * 3, 7) - 0.5), w = z + k * (noise(x * 3, y * 3, z * 3, 9) - 0.5);
  const j = 0.16 * (noise(x * 8, y * 8, z * 8, 4) - 0.5);
  let b = 9, m; for (const [a, c, e, name] of seeds) { const d = hypot(u - a + j, v - c - j, w - e + j); if (d < b) { b = d; m = name; } } return m;
} });

const lazydsaharlequin = lazyPatches({ red: { c: '#cc2c54', flake: '#f0789a', density: 0.15 }, blue: { c: '#4c9cd2', flake: '#b4e0fa', density: 0.15 } }, [
  [-0.1, 0.1, 0.85, 'red'], [0.22, -0.12, 0.85, 'red'], [0.02, 0.2, 0.9, 'red'], [-0.4, 0.44, 0.85], [-0.42, -0.2, 0.85], [0.1, 0.56, 0.85], [0.56, 0.2, 0.85, 'blue'], [0.52, 0.58, 0.8, 'red'], [-0.2, -0.56, 0.85],
  [0.5, -0.56, 0.7, 'blue'], [-0.7, -0.8, 0.3, 'red'], [-0.3, -0.92, 0.5], [-0.1, -0.95, 0.14, 'blue'], [0.3, -0.92, 0.36, 'red'], [0.64, -0.92, 0.2], [0.9, -0.6, 0.3], [0.9, -0.2, 0.5, 'blue'], [0.92, 0.1, 0.2, 'red'], [0.86, 0.5, 0.4], [0.9, 0.8, 0.2, 'blue'],
]);

const lazydsaclown = lazyPatches({ pink: { c: '#dc4c86', flake: '#ffaccc', density: 0.2 }, amber: { c: '#d08a3a', flake: '#f6cc8c', density: 0.15 }, deep: { c: '#1c64b0', flake: '#64b0f0', density: 0.12 }, moss: '#5c7030' }, [
  [0.12, 0.34, 0.85, 'pink'], [-0.1, 0.22, 0.85, 'pink'], [-0.42, 0.46, 0.85], [0.5, 0.1, 0.85], [0.4, -0.2, 0.85], [-0.46, -0.3, 0.85], [-0.42, 0.06, 0.85, 'amber'], [-0.08, -0.08, 0.85, 'amber'], [0.0, -0.52, 0.85, 'pink'], [0.5, -0.36, 0.85, 'pink'], [0.2, -0.4, 0.85],
  [-0.6, -0.86, 0.4, 'deep'], [0.0, -0.9, 0.45, 'pink'], [0.5, -0.88, 0.45, 'deep'], [-0.5, -0.95, 0.1, 'pink'], [0.2, -0.96, 0.1, 'amber'], [0.86, -0.6, 0.4, 'pink'], [0.86, -0.2, 0.5, 'deep'], [0.92, 0.1, 0.2, 'amber'], [0.86, 0.4, 0.5, 'pink'], [0.88, 0.76, 0.3, 'deep'], [0, 0.9, 0.4, 'moss'], [-0.92, 0.3, 0.4, 'moss'], [-0.9, -0.3, 0.3, 'amber'],
]);

const lazydsariver = { paints: { blue: { c: '#3468c4', flake: '#8cb4f4', density: 0.2 }, deep: { c: '#1c48b4', flake: '#6c94f0', density: 0.1 } }, mark(x, y, z, m) {
  if (lazyBlob(x, y, [-0.8, -0.38, 0.2, -0.36, -0.12, 0.19, 0.2, 0.12, 0.15, 0.6, 0.44, 0.26, 1.0, 0.84, 0.34]) + lazyEdge(x, y, z, 0.07) < 0) return m === 'top' ? 'blue' : 'deep';
} };

const lazysaviolet = { paints: { violet: { c: ['#86749c', '#aa98bc'], mix: 'marble', flake: '#f6d8f4', density: 0.4 } }, mark(x, y, z) {
  const e = lazyEdge(x, y, z, 0.16);
  if (-y > abs(x) && z < 1.2) return min(hypot((x + 0.44) / 0.3, (z - 0.62) / 0.5), hypot((x - 0.42) / 0.2, (z - 0.72) / 0.4), hypot((x - 0.6) / 0.34, (z - 0.05) / 0.2)) + e * 5 < 1 ? 'violet' : undefined;
  if (z > 1.1) return lazyBlob(x, y, [-0.1, 0.24, 0.07, 0.44, 0.5, 0.08]) + e * 0.7 < 0 ? 'violet' : undefined;
  return noise(x * 2.4, y * 2.4, z * 2, 6) + e * 0.6 > 0.58 ? 'violet' : undefined;
} };

const lazysaframe = { paints: { blue: { c: '#2468cc', flake: '#8cc0ff', density: 0.15 } }, mark(x, y, z, m) {
  if (m === 'top') return;
  const e = lazyEdge(x, y, z, 0.05), u = abs(x) > abs(y) ? y : x;
  return z > 0.98 - 0.42 * u * u * u * u * 4 + 1.4 * e ? 'blue' : undefined;
} };

// M1K ART: Yuni. The curls behind the horn come in several colors; the scarf is woven in black and white.
const yunicurls = { paints: { blue: '#5aa4d8', pink: '#f08a9c', yellow: '#f2d468' }, mark(x, y, z, m) { if (m === 'crown') return ['blue', 'pink', undefined, 'yellow', 'pink'][(Math.round(x * 5 + 5.5) + (y > 0.62 ? 2 : 0)) % 5]; } };
const yuniweave = { paints: { ink: '#1c1b20' }, mark(x, y, z, m) { if (m === 'bead') { const v = V(y, z); return sin(x * 26) * sin(v * 26 + 0.8) > 0.12 ? 'ink' : undefined; } } };

// Squiggles of bright metal under black gloss, folded like the brain the crown stands in for.
const crownsteel = { paints: { fold: '#77777c', glint: '#b9b9bd' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const q = y + min(0, z - 0.95), p = x - (x > 0 ? 1 : -1) * min(0, z - 0.95) * (abs(x) > 0.75 ? 1 : 0);
  const w = abs(sin(6.5 * q + 3 * sin(p * 6.4 + 1.1 * sin(q * 6)) + 1.2 * sin(p * 2.3)));
  return w < 0.24 ? 'glint' : w < 0.52 ? 'fold' : undefined;
} };
/** Round splashes of many sizes: the nearest of a jittered grid of drops, at two scales. */
const crownDrops = (x, y, z, k, r, seed) => {
  const u = (x - (abs(x) > 0.75 ? (x > 0 ? 1 : -1) * min(0, z - 0.8) : 0)) * k, w = (y + min(0, z - 0.95)) * k, i = floor(u), j = floor(w);
  for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
    const g = noise((i + a) * 5.7, (j + b) * 3.9, 1, seed), h = noise((i + a) * 3.1, (j + b) * 7.3, 2, seed), s = noise((i + a) * 9.1, (j + b) * 1.7, 3, seed);
    if (hypot(u - i - a - g, w - j - b - h) < r * max(0, s - 0.25) * 2) return true;
  }
  return false;
};
const crowndibble = { paints: { drop: '#cdeedd' }, mark: (x, y, z) => (crownDrops(x, y, z, 2.3, 0.4, 3) || crownDrops(x, y, z, 3.9, 0.36, 8) ? 'drop' : undefined) };
const crownmolten = { paints: { soot: '#23292c' }, mark: (x, y, z) => (crownDrops(x, y, z, 2.8, 0.42, 5) || crownDrops(x, y, z, 5.5, 0.4, 12) || (y + z < 0.1 && noise(x * 4, y * 4, z * 4, 7) > 0.5) ? 'soot' : undefined) };

// Sheets of foil adrift in the clear half, and gold in the green triangle.
const goldstonefoil = { paints: { teal: '#46b6a0', gold: '#e8a53c', sky: '#7fc4dc', leaf: '#4bd05c', fleck: '#ecd77c' }, mark(x, y, z, m) {
  if (m === 'mark') return noise(x * 17, y * 17, 1, 21) > 0.71 ? 'fleck' : undefined;
  if (m !== 'top') return;
  const h = noise(x * 6, y * 6, z * 6, 15);
  if (h < 0.6) return;
  return ['teal', 'sky', 'gold', 'leaf', 'teal'][floor(noise(x * 2.4, y * 2.4, z * 2.4, 16) * 39) % 5];
} };
const blankdot = { paints: { ink: '#15161c' }, mark: (x, y, z, m) => (m === 'mark' && hypot(x, y + 0.02) < 0.115 ? 'ink' : undefined) };

// Glitter on the face only; the hide on the sides stays dull.
const blebluglitter = face({ spark: { c: '#2b2b30', flake: '#86dc3c', density: 0.34 } }, (x, v, ax, m) => (m === 'body' ? 'spark' : undefined), 0.16);
const bleblurust = face({ rust: '#d08a34' }, (x, v, ax, m) => { if (m === 'body' && min(disc(x - 0.02, v + 0.8, 0.12, 0.07), disc(x + 0.34, v + 0.84, 0.08, 0.05), disc(x - 0.36, v + 0.9, 0.09, 0.05)) < 0) return 'rust'; }, 0);

// --- Mastonon.kaps: Klassic Kustomz Blanks: a racing car's livery, worn at every edge.
const KLASSIC_2 = [-0.24, 0.1, -0.19, 0.17, -0.1, 0.17, -0.05, 0.09, -0.08, 0.0, -0.25, -0.17, -0.04, -0.17];
const klassicgulf = {
  paints: { orange: { c: '#ec8c44', metal: true }, dark: '#17161a', spoke: '#7c6420', white: '#fbf9f4', yellow: { c: '#e8c838', metal: true }, logo: '#d44a34', navy: '#2c4c94', rust: '#8c4c2c' },
  mark(x, y, z) {
    const ax = abs(x), wear = noise(x * 9, y * 9, z * 9, 11);
    if (z > 0.95) {
      if (ax > 0.67 - 0.07 * wear * wear || y < -0.62 + 0.1 * wear * wear) return wear > 0.42 ? 'dark' : undefined;
      if (ax < 0.4 && y > -0.02 && y < 0.6) {
        if (ax > 0.31) return 'yellow';
        const r = hypot(x, y - 0.29);
        return r < 0.09 ? 'yellow' : r < 0.17 ? 'spoke' : r < 0.27 ? 'yellow' : 'dark';
      }
      if (ax < 0.18) return wear > 0.72 ? 'rust' : 'orange';
      if (ax < 0.28) return 'dark';
      return;
    }
    if (y < 0 && abs(y) > ax - 0.02) {
      const q = z - 0.62, d = hypot(x / 0.43, q / 0.33);
      if (z > 0.88 && ax < 0.24) return 'white';
      const line40 = 0.2 + 0.22 * Math.exp(-(((ax - 0.36) / 0.16) ** 2));
      if (d < 1 && z > 0.36 - (ax < 0.06 ? -0.14 : 0) - 0.06 * wear) {
        const w = q + 0.02;
        if (stroke(x, w, KLASSIC_2, 0.036) < 0 || abs(disc(x - 0.15, w, 0.1, 0.17)) < 0.036) return 'dark';
        return 'white';
      }
      if (z < line40) return wear > 0.7 || z < 0.05 ? 'rust' : 'orange';
      if (z < line40 + 0.09) return 'dark';
      if (z > 0.86 && wear > 0.35) return 'dark';
      return ax > 0.9 - 0.3 * z - 0.1 * wear ? 'dark' : undefined;
    }
    if (ax > 0.6) {
      const q = z - 0.66;
      if (z > 0.93 && wear > 0.4) return 'dark';
      for (const [c, k] of [[-0.2, 1.35], [0.32, 0.8]]) { const d = hypot((y - c) / (0.15 * k), q / (0.25 * k)); if (d < 1) return d > 0.82 ? 'white' : abs(q) < 0.07 * k ? 'navy' : 'logo'; }
      if (z < 0.24 + 0.12 * y) return wear > 0.7 ? 'rust' : 'orange';
      if (z < 0.32 + 0.12 * y) return 'dark';
      return abs(abs(y) - 1 + 0.3 * z) < 0.05 && wear > 0.35 ? 'dark' : undefined;
    }
  },
};

// --- Nork: Church: the patches on the robe.
const churchpatch = { paints: { patch: '#28a44c' }, mark(x, y, z, m) { if (m !== 'body') return; const [u, w] = abs(x) > abs(y) ? [y, z] : [x, z]; if (noise(u * 6, w * 4.4, 2, 3) > 0.62) return 'patch'; } };
const churchpetal = { paints: { petal: '#e8c8d4', bead: '#d42c2c' }, mark(x, y, z, m) { if (m !== 'body' || y > -0.6) return; if (disc(x + 0.06, z - 0.46, 0.065) < 0) return 'bead'; if (min(disc(x - 0.02, z - 0.28, 0.06), disc(x + 0.62, z - 0.12, 0.2, 0.1), disc(x - 0.6, z - 0.12, 0.2, 0.09)) < 0) return 'petal'; } };

// --- 1of1Keycaps: Blanks: a spiral on the top, long streaks down the sides.
const blanksswirl = {
  paints: { cream: '#ece6dc', ochre: '#c49a50', night: '#2e2450' },
  mark(x, y, z) {
    const X = x + (z < 0.95 ? (abs(x) > abs(y) ? (x > 0 ? 1 : -1) * (0.95 - z) : 0) : 0), Y = y + (z < 0.95 && abs(y) >= abs(x) ? (y > 0 ? 1 : -1) * (0.95 - z) : 0);
    const p = X + 0.14, q = (Y - 0.16) * 1.08, r = hypot(p, q), a = atan2(q, p) / (2 * PI) + 0.06 * noise(x * 3, y * 3, z * 3, 5);
    let t = (r / 0.62) ** 0.7 * 1.9 - a; const lap = floor(t); t -= lap;
    if (lap > 1 || r > 0.9) { const s = 0.5 + 0.5 * sin((X * 1.2 - Y) * 4 + 3 * noise(X * 1.6, Y * 1.6, 2, 6)); return s > 0.8 - (X < -0.6 ? 0.2 : 0) || z < 0.16 + 0.3 * noise(X * 2, Y * 2, 3, 9) ? 'ochre' : s < 0.12 ? 'night' : undefined; }
    return t < 0.36 ? undefined : t < 0.7 ? 'cream' : 'ochre';
  },
};

// AstroHux: a galaxy behind the glass, two clouds of glitter with a star between them.
const astroPoints = []; for (let i = 0; i < 10; i++) astroPoints.push((i % 2 ? 0.45 : 1) * sin((i * PI) / 5), (i % 2 ? 0.45 : 1) * cos((i * PI) / 5));
const astroStar = (u, w, r) => poly(u / r, w / r, astroPoints);
const astrohuxgalaxy = face({ violet: { c: '#6a54d8', flake: '#b8b0ff', density: 0.25 }, blue: { c: '#2c94f4', flake: '#a8f0ff', density: 0.3 }, star: '#b4a8ec', shine: '#e8f0f0' }, (x, v, ax, m) => {
  if (m !== 'glass') return;
  const w = v - 0.3;
  if (astroStar(x, w + 0.02, 0.21) < 0) return 'star';
  const n = noise(x * 7, w * 7, 1, 6);
  if (disc(ax - 0.33, w + 0.05 - 0.1 * x, 0.26, 0.24) + 0.12 * (n - 0.5) < 0) return noise(x * 5 + 3, w * 5, 2, 9) > 0.5 ? 'blue' : 'violet';
  if (disc(x + 0.1, w - 0.27, 0.07, 0.03) < 0) return 'shine';
});

// Raw ehg: verdigris creeping in from the rim of the yolk and along the edges of the key.
const rawehgpatina = { paints: { rust: '#7cc4bc', pale: '#a4dcd4' }, mark(x, y, z, m) {
  const n = noise(x * 6, y * 6, z * 6, 4), g = noise(x * 17, y * 17, z * 17, 8), r = hypot(x, y - 0.03);
  if (m === 'yolk') { const e = r + 0.22 * (n - 0.5) + 0.12 * (g - 0.5); return e > 0.42 ? (g > 0.55 ? 'pale' : 'rust') : undefined; }
  const q = max(abs(x), abs(y));
  return (r < 0.8 && z > 0.8 && n + 0.4 * g > 0.8) || (q > 0.76 && z > 0.72 && n + 0.5 * g > 0.76) || (z < 0.7 && n > 0.74) ? 'rust' : undefined;
} };

export const ART33 = {
  bf03wear, commswirl, specsprinkle, partyglow, mimicplague, sodiebrows, sodiespots, pentamodsummer, pentamodember, heckulablood,
  ridgesleaf, infernalfoil, dragonyinyang, dragonemo, rascalaniya, hunterdusk, hunternight, enlightenednova, enlightenednight,
  clearboishell, pentamercspinel, pentamercpvt, bstockswhy, bstocksbuggin, bstockszoned, bstocksvalor, bstocksxx, miscproto,
  miscsodie, miscblood, miscbunny, junkeesplash, keybopmoss, thocksteadyfleck, pumlanterns, catghosts, pumdrips, catsplash,
  graduatedots, lazydsagold, lazydsadots, lazydsaharlequin, lazydsaclown, lazydsariver, lazysaviolet, lazysaframe, yunicurls,
  yuniweave, crownsteel, crowndibble, crownmolten, goldstonefoil, blankdot, blebluglitter, bleblurust, klassicgulf, churchpatch,
  churchpetal, blanksswirl, astrohuxgalaxy, rawehgpatina,
};
