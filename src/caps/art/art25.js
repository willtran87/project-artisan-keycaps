// Painted artwork for the sculpts in models48.js and models49.js. Same format as art.js,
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

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// Where a spot lies on the picture, as the camera sees it: [right, up].
const oceanView = (x, y, z) => [0.955 * x + 0.296 * y, -0.255 * x + 0.824 * y + 0.506 * (z - 0.54)];

const luckypiggy = { paints: { dot: '#f6f0ec', leaf: '#4cc070', lemon: '#d8e04c', wing: '#ff9ce8', lilac: '#c894ff' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const [u, w] = oceanView(x, y, z);
  for (const [a, b, r] of [[0.0, 0.3, 0.085], [-0.86, 0.08, 0.08], [0.56, -0.44, 0.085]]) if (hypot(u - a, w - b) < r) return 'dot';
  // A leaf behind each ear, a butterfly on the flank.
  for (const [a, b, s] of [[0.86, 0.62, 1], [-0.52, 0.94, -1]]) { const p = (u - a) * s, q = w - b, d = disc(p + 0.3 * q, q, 0.13, 0.2); if (d < 0) return d < -0.05 ? 'lemon' : 'leaf'; }
  const p = u - 0.88, q = w + 0.2; if (disc(p + 0.09 - 0.3 * q, q, 0.075, 0.16) < 0) return 'lilac'; if (disc(p - 0.09 - 0.3 * q, q, 0.075, 0.16) < 0) return 'wing'; if (disc(p + 0.06, q + 0.21, 0.1, 0.045) < 0) return 'leaf';
} };

const donutpiggy = { paints: { glaze: '#4c2a22', yellow: '#f8d02c', blue: '#5cc4ec', red: '#e83c34', pink: '#f05cb4' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const t = atan2(y, x), edge = 0.8 + 0.09 * sin(t * 5 + 1) + 0.05 * sin(t * 8);
  if (z < edge - (y < -0.5 ? 0.08 : 0)) return;
  const [u, w] = oceanView(x, y, z), i = floor(u / 0.25), j = floor(w / 0.25), h = noise(i * 3.7, j * 5.3, 1, 3), g = noise(i * 5.1, j * 2.9, 2, 5);
  return hypot(u / 0.25 - i - 0.25 - 0.5 * h, w / 0.25 - j - 0.25 - 0.5 * g) < 0.25 ? ['yellow', 'blue', 'red', 'yellow', 'blue', 'pink'][floor(h * 131) % 6] : 'glaze';
} };

const dottiepiggy = { paints: { patch: '#2a282c' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'ear') return;
  const [u, w] = oceanView(x, y, z);
  if (min(disc(u - 0.6, w - 0.18, 0.36, 0.42), disc(u - 0.52, w + 0.28, 0.27, 0.2)) + 0.05 * sin(u * 9 + w * 5) < 0) return 'patch';
  if (m === 'body' && disc(u + 0.02, w - 1.0, 0.42, 0.14) < 0) return 'patch';
} };

const hoodpiggy = { paints: { hood: '#565c62', spot: '#26242a' }, mark(x, y, z, m) {
  if (m === 'eye') return y > -0.3 ? 'hood' : undefined;
  if (m !== 'body' && m !== 'ear') return;
  const [u, w] = oceanView(x, y, z);
  if (m === 'body' && max(abs(x) - 0.52 - 0.12 * sin(y * 5), z < 0.8 ? 1 : -1, y - 0.86, -0.62 - y) < 0) return 'hood';
  if (m === 'body' && y < -0.55 && abs(x) < 0.3 && z > 0.55) return 'hood';
  if (x > 0.5) for (const [a, b] of [[0.72, 0.62], [0.84, 0.72], [0.96, 0.55], [1.0, 0.36], [0.9, 0.08], [1.0, 0.14], [0.86, -0.1], [0.66, -0.2], [0.74, -0.36], [0.92, -0.26]]) if (hypot(u - a, w - b) < 0.05) return 'spot';
} };

const milkshakepiggy = { paints: { berry: '#f880ac', dot: '#f48ca4' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const [u, w] = oceanView(x, y, z);
  if (z > 0.3 && u + 0.6 * w > 0.62 + 0.09 * sin(w * 9 + u * 3) && w > -0.28) return 'berry';
  for (const [a, b, r] of [[0.06, 0.22, 0.09], [0.4, -0.56, 0.08], [0.58, -0.42, 0.055], [0.24, -0.66, 0.05], [0.74, -0.52, 0.06], [-0.66, -0.3, 0.05]]) if (hypot(u - a, w - b) < r) return 'dot';
} };

// Corals as big as flowers, seen through the resin: middle, radius, petals, turn, paint, paint of the gaps.
const oceanFlowers = (paints, rest, list) => ({ paints, mark(x, y, z) {
  const [u, w] = oceanView(x, y, z);
  for (const [a, b, r, k, t, m, gap, dot] of list) {
    const p = u - a, q = w - b, h = hypot(p, q), s = (atan2(q, p) / (2 * PI)) * k + t, o = abs(s - round(s));
    if (h > r * (1.05 - 0.6 * o * o)) continue;
    if (h < r * 0.2) return dot ?? gap;
    if (o > 0.39) return gap;
    return m;
  }
  return rest(x, y, z, u, w);
} });
const cerealcoral = oceanFlowers({ sea: { c: '#58c4d4', clear: 0.3 }, haze: { c: '#a4d8dc', clear: 0.3 }, blue: '#5464ac', navy: '#343c78', teal: '#3cbcc4', dark: '#1c7c90', orange: '#ffb430', rust: '#d88418', pink: '#ff8c98', rose: '#f0506c', magenta: '#d82464', plum: '#7c1c4c', gold: '#f0b030' }, (x, y, z, u, w) => (z > 1.0 && max(abs(x), abs(y)) > 0.5 ? 'haze' : 'sea'), [
  [0.2, 0.62, 0.3, 6, 0, 'teal', 'dark', 'gold'], [-0.34, 0.04, 0.46, 9, 0.3, 'blue', 'navy'], [0.36, -0.52, 0.3, 9, 0, 'orange', 'rust'], [0.78, -0.06, 0.24, 5, 0.2, 'pink', 'rose'], [0.7, 0.24, 0.17, 5, 0, 'pink', 'magenta'], [-0.24, 0.62, 0.26, 6, 0.2, 'magenta', 'plum'],
]);
const marshmallowcoral = oceanFlowers({ sea: { c: '#9cd4d0', clear: 0.3 }, white: '#eef4f0', shade: '#a4c4c0', yellow: '#fff050', ochre: '#ecc830', pink: '#f41c8c', wine: '#b81468' }, (x, y, z) => (noise(x * 5, y * 5, z * 5, 9) > 0.55 && z < 0.95 ? 'white' : 'sea'), [
  [-0.28, 0.14, 0.19, 4, 0.3, 'pink', 'wine'], [-0.42, 0.0, 0.14, 3, 0.3, 'pink', 'wine'], [0.84, 0.02, 0.21, 6, 0, 'yellow', 'ochre'], [0.22, 0.58, 0.3, 8, 0, 'white', 'shade'], [0.24, 0.1, 0.27, 7, 0.4, 'white', 'shade'], [-0.44, -0.3, 0.27, 6, 0.1, 'white', 'shade'], [0.3, -0.5, 0.34, 9, 0.2, 'white', 'shade'], [0.66, -0.14, 0.26, 6, 0.2, 'white', 'shade'], [-0.3, 0.48, 0.25, 7, 0.2, 'white', 'shade'], [-0.16, -0.72, 0.2, 6, 0.2, 'white', 'shade'], [-0.72, 0.06, 0.2, 6, 0.2, 'white', 'shade'],
]);

const oxHead = (y, z) => [(y - 0.12) * C + (z - 1.62) * S, (z - 1.62) * C - (y - 0.12) * S];
const oxNote = (x, y, z, m, list) => { if (m !== 'sack') return; const s = abs(x) > abs(y) && x > 0 ? 5 + y : x; for (const [a, b, t] of list) { const p = s - a, q = z - b, d = rect(p * cos(t) + q * sin(t), q * cos(t) - p * sin(t), 0.085, 0.13, 0.01); if (d < 0) return d > -0.028 ? 'paper' : 'note'; } };
const OX_NOTES = [[-0.86, 0.3, 0.4], [-0.42, 0.36, 0.3], [-0.12, 0.38, -0.2], [0.46, 0.36, 0.2], [0.72, 0.28, -0.3], [4.5, 0.42, 0.3], [4.8, 0.5, 0.5], [5.2, 0.62, 0.3], [5.42, 0.66, 0.1]];
// Bundles of notes: two to a block, a paper band round each.
const oxBundle = (x, y, z) => { const u = x + 0.76, w = (y + 0.34) * C + (z - 1.34) * S, i = u * 0.95 - w * 0.3, j = abs(w * 0.95 + u * 0.3) - 0.21; return abs(j) < 0.035 ? 'paper' : abs(i) < 0.022 ? 'crack' : undefined; };
const thugox = { paints: { gold: '#ffcc3c', dark: '#7c4c14' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'head') return;
  const [u, w] = oceanView(x, y, z);
  if (y < 0.1 && z > 0.9) { const d = hypot(u + 0.0, (w - 0.42) * 0.9); if (w < 0.5 && abs(d - 0.36) < 0.045) return 'gold'; const s = stroke(u, w + 0.02, [0.09, 0.09, -0.06, 0.09, -0.06, 0.0, 0.09, 0.0, 0.09, -0.09, -0.08, -0.09], 0.028); if (s < 0 || (abs(u - 0.012) < 0.017 && abs(w + 0.02) < 0.16)) return 'gold'; if (s < 0.03) return 'dark'; }
} };
const goldieox = { paints: { shade: '#1a1a1e', glint: '#f0f0f0', note: '#30a8b0', paper: '#d8f4f0', crack: '#1c6c78' }, mark(x, y, z, m) {
  if (m === 'load') return oxBundle(x, y, z);
  if (m === 'head' || m === 'eye' || m === 'navel') { const [v, n] = oxHead(y, z); if (n > 0.1 && abs(v - 0.07) < 0.085 - 0.02 * (abs(x) < 0.05) && abs(x) < 0.42) return abs(abs(x) - 0.2) < 0.045 && abs(v - 0.07) < 0.03 ? 'glint' : 'shade'; }
  return oxNote(x, y, z, m, OX_NOTES);
} };
const collarox = { paints: { tie: '#e0202c', dot: '#f4ece8', note: '#188c50', paper: '#e8f0e4', crack: '#0c4c2c' }, mark(x, y, z, m) {
  if (m === 'load') return oxBundle(x, y, z);
  if (m === 'body' && y < 0.1) { const [u, w] = oceanView(x, y, z), p = u + 0.03 - 0.12 * w, q = 0.2 - w; if (q > 0 && q < 0.42 && abs(p) < min(0.045 + 0.24 * q, (0.44 - q) * 0.9)) return hypot((p * 8.5) - round(p * 8.5), q * 8.5 - 0.5 - round(q * 8.5 - 0.5)) < 0.3 ? 'dot' : 'tie'; }
  return oxNote(x, y, z, m, OX_NOTES);
} };
const spartacusox = { paints: { cone: '#e88880', dark: '#5c1410', scar: '#f8dc7c' }, mark(x, y, z, m) {
  if (m === 'load') { const u = x + 0.76, w = (y + 0.34) * C + (z - 1.34) * S, n = (z - 1.34) * C - (y + 0.34) * S, i = u * 0.95 - w * 0.3, j = abs(w * 0.95 + u * 0.3) - 0.21, r = hypot(i, j); if (n > 0.1) return r < 0.05 ? 'dark' : r < 0.1 ? 'cone' : r < 0.135 ? 'dark' : undefined; }
  if (m === 'body') { const [u, w] = oceanView(x, y, z); if (z > 1 && y < 0) for (const o of [0, 0.09]) if (line(u, w, 0.12 + o, 0.12, 0.3 + o, -0.08, 0.016) < 0) return 'scar'; }
} };

// The wooden sheets of the block stay bare; everything above them is painted.
const metaphorWood = (z) => { const k = z / 0.16, i = floor(k); return k - i > 0.74 - 0.12 * (i % 3) ? 'band' : 'wood'; };
const METAPHOR_WOOD = { wood: '#fce8bc', band: '#e0b474', cut: '#6c5034' };
const emeraldstream = { paints: { ...METAPHOR_WOOD, moss: '#b8b830', dark: '#6c7424', water: { c: '#2ca8b8', flake: '#c0fff8', density: 0.2 }, deep: '#1c505c', glass: { c: '#a8a48c', clear: 0.3 }, rust: '#b06c34' }, mark(x, y, z) {
  const a = noise(x * 5, y * 5, z * 5, 7) - 0.5, b = noise(x * 13, y * 13, z * 13, 3) - 0.5;
  if (z < 1.08) {
    // Two falls: one near the left end of the front, one in the middle of the right side.
    const s = x > abs(y) ? 5 + y : x, low = min(abs(s + 0.5) - 0.17, abs(s - 5.05) - 0.17) < 0.1 * a ? 0.5 : 0.76;
    if (z < low + 0.14 * a + 0.1 * b) return metaphorWood(z);
    if (z < low + 0.03 + 0.14 * a + 0.1 * b) return 'cut';
    if (low < 0.6) return b > 0.15 ? 'deep' : 'water';
    return b > 0.0 ? 'moss' : 'dark';
  }
  const d = disc(x + 0.06, y + 0.24, 0.42, 0.25) + 0.3 * a;
  if (d < 0) return b > 0.16 ? 'moss' : 'water'; if (d < 0.07) return 'deep';
  if (y > 0.02 && x > -0.1 + 0.6 * a && x < 0.5) return 'glass';
  if (y > 0.4 && x < 0 && a > 0.05) return 'rust';
  return b > -0.02 ? 'moss' : 'dark';
} };
const caribbeanisland = { paints: { sea: { c: '#2c98e8', flake: '#7cd0ff', density: 0.08 }, sand: '#ecd8a8', cut: '#8c6438', moss: '#b4bc2c', dark: '#74881c', surf: '#c4ece4', lagoon: { c: '#30b8c8', flake: '#d0fff8', density: 0.12 }, deep: '#1c7cb8' }, mark(x, y, z) {
  const a = noise(x * 4, y * 4, z * 4, 7) - 0.5, b = noise(x * 12, y * 12, z * 12, 3) - 0.5;
  if (z > 1.12) {
    const r = disc(x + 0.02 + 0.3 * a, y - 0.24, 0.4, 0.26) + 0.3 * a;
    if (r < -0.13) return hypot(x + 0.04, y - 0.28) < 0.12 + 0.1 * a ? 'sand' : b > 0 ? 'moss' : 'dark';
    if (r < 0) return b > -0.04 ? 'moss' : 'dark'; if (r < 0.05) return 'cut'; if (r < 0.13) return 'sand'; if (r < 0.19) return 'surf';
    const k = r * 7 + 2 * a; return k - floor(k) < 0.3 ? 'surf' : r > 0.4 + a * 0.5 ? 'deep' : 'lagoon';
  }
  // Stepped sheets of wood run round under the lagoon, broken near the corner.
  const s = x > abs(y) ? 5 + y : x, i = floor(s / 0.2), h = noise(i * 3.1, 2, 1, 5), low = 0.6 + 0.2 * h;
  if (z < low) return 'sea'; if (z < low + 0.14) return z > low + 0.1 ? 'cut' : 'sand';
  if (hypot(x - 0.6, y + 0.66, z - 1.0) < 0.14) return b > 0 ? 'moss' : 'dark';
  return a > 0.1 ? 'surf' : b < -0.14 ? 'cut' : 'lagoon';
} };
const orchidcanyon = { paints: { ...METAPHOR_WOOD, band: '#d8a468', moss: '#b4b828', dark: '#707c20', opal: { c: '#34305c', flake: '#5c8cf4', density: 0.3 }, violet: { c: '#4c3470', flake: '#40e0c0', density: 0.2 } }, mark(x, y, z) {
  const a = noise(x * 5, y * 5, z * 5, 7) - 0.5, b = noise(x * 13, y * 13, z * 13, 3) - 0.5;
  // The canyon starts in the middle of the top and falls down the right side.
  const c = z > 1.1 ? line(x, y, -0.12, 0.1, 0.6, -0.12, 0.13) + 0.22 * a : x > abs(y) ? abs(y + 0.16) - 0.2 + 0.25 * a : 9;
  if (c < 0 && z > 0.36 + 0.2 * a) return b > 0.05 ? 'violet' : 'opal';
  const s = x > abs(y) ? 5 + y : x, low = 0.84 + 0.3 * a + 0.12 * b + (s > 5.1 ? 0.12 : 0);
  if (z < low) return metaphorWood(z); if (z < low + 0.035) return 'cut';
  if (x < -0.3 && y < 0.1 && a > -0.02 && z > 1.05) return 'wood';
  return b > -0.03 ? 'moss' : 'dark';
} };

// Patches of clay side by side, one after the other round the hood and down the walls.
const bunPatches = (paints, order, seed) => ({ paints, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'fluff') return;
  const low = max(0, 0.6 - z), t = atan2(y, x) / (2 * PI) + 0.5 + 0.09 * (noise(x * 4, y * 4, z * 5, seed) - 0.5) + 0.05 * sin(low * 9);
  return order[floor(t * 14) % order.length];
} });
const jetblackbun = bunPatches({ white: '#f4f2ec', pink: '#f83c9c', violet: '#8450d4' }, ['violet', 'pink', 'white', 'violet', 'pink', 'white', 'pink', 'violet', 'white', 'pink', 'violet', 'white', 'violet', 'pink'], 3);
const wintersoldierbun = bunPatches({ white: '#dcdee0', grey: '#9c9ea2', black: '#48484c' }, ['grey', 'black', 'grey', 'white', 'grey', 'white', 'black', 'grey', 'white', 'grey', 'black', 'white', 'grey', 'black'], 7);
const jellypunda = { paints: { patch: { c: '#2a282e', matte: true } }, mark(x, y, z, m) { if ((m === 'face' || m === 'cheek') && z > 1 && disc((abs(x) - 0.37) * 0.9 + (y - 0.1) * 0.4, (y - 0.1) * 0.9 - (abs(x) - 0.37) * 0.4, 0.2, 0.25) < 0) return 'patch'; } };

const cassiopeialeaf = { paints: { shard: { c: '#1cb8b8', metal: true }, glint: { c: '#74f0ec', metal: true }, dim: '#1c6c6c' }, mark(x, y, z) {
  const rim = max(abs(x), abs(y - 0.04)), near = z > 1.0 ? 0.62 + 0.24 * (rim > 0.44) : z > 0.72 ? 0.8 : 0.6;
  const a = noise(x * 13 + 3 * z, y * 9, z * 12, 5); if (a < 1.34 - near) return;
  const c = noise(x * 21, y * 17, z * 19, 9); return z < 0.7 ? 'dim' : c > 0.52 ? 'glint' : 'shard';
} };

// Forbidden Realm, the old version: three landscapes. p runs across the near corner, q away from it; on the slopes the edges
// go in steps, one to every sheet of wood.
const oldrealm = (paints, draw) => ({ paints: { wood: { c: '#f2e4d0', clear: 0.15 }, seam: { c: '#b08c70', clear: 0.15 }, slab: '#e0d2be', rim: '#84695a', haze: '#d4ccc0', ...paints }, mark(x, y, z) {
  const a = noise(x * 5, y * 5, z * 5, 7) - 0.5, b = noise(x * 13, y * 13, z * 13, 3) - 0.5, p = (x + y) * 0.7071, q = (y - x) * 0.7071, i = floor(z / 0.15 + 0.2);
  const s = noise(x * 2.6 + 1.4 * a, y * 2.6 + z, z * 2.6 - a, 11), wisp = abs(s * 6 - round(s * 6));
  const moss = (l) => { for (const [i, j, r, w] of l) if (disc(p - i, q - j, r, w) + 0.2 * a + 0.1 * b < 0) return b > 0.02 ? 'moss' : 'shade'; };
  const slab = (l) => { for (const [i, j, r, w, t] of l) { const u = p - i, v = q - j, d = disc(u + t * v, v, r, w) + 0.1 * a; if (d < 0) return d > -0.05 && v < 0.02 ? 'rim' : 'slab'; } };
  return draw({ p, q, z, a, b, wisp, moss, slab, top: z > 1.24, step: noise(i * 3.7, 1.5, 2, 5) - 0.5, near: x > -y - 1.4 && q < 0.35 });
} });
const oldrealmcliff = oldrealm({ moss: '#94984c', shade: '#6c6c38', smoke: '#b8b0a6', white: '#e8e6e2' }, ({ p, q, z, a, b, wisp, moss, slab, top, step }) => {
  // A round island in steps stands in the smoke, over the near corner.
  const f = hypot(p * 0.9 + 0.04, q * 0.85 + 0.56) + 0.6 * max(0, 1.24 - z) + 0.16 * a + 0.05 * b;
  if (q < 0.1 && f < 0.6) {
    if (wisp < 0.11) return 'white';
    if (f < 0.12 + 0.2 * max(0, p)) return 'haze';
    if (f < 0.33) return b > 0.12 ? 'haze' : b > -0.04 ? 'moss' : 'shade';
    return f < 0.38 || (f > 0.48 && f < 0.53) ? 'rim' : 'slab';
  }
  if (top) return slab([[0.0, 0.08, 0.15, 0.17, 0.4], [-0.16, 0.52, 0.2, 0.12, 0.4]]) ?? moss([[-0.16, 0.3, 0.14, 0.12], [0.6, -0.14, 0.2, 0.16], [-0.66, 0.0, 0.12, 0.2], [0.3, 0.36, 0.12, 0.1]]) ?? (wisp < 0.13 ? 'white' : 'haze');
  if (q > 0.35) return;
  const bowl = abs(p) - 0.36 - 0.42 * z + 0.3 * step;
  if (z > 0.46 + 0.1 * a && bowl < 0) return wisp < 0.13 ? 'white' : 'smoke';
  if (z > 0.7 && bowl < 0.3 + 0.2 * step) return bowl < 0.05 ? 'rim' : b > 0 ? 'moss' : 'shade';
});
const oldrealmvalley = oldrealm({ moss: '#a4ac38', shade: '#6c742c', rust: '#a0683c', river: '#544a5c', glint: '#8c84ac' }, ({ p, q, z, a, b, wisp, moss, slab, top, step }) => {
  // The river bends round the island on the near corner and leaves down both slopes.
  const f = hypot(p - 0.06, (q + 0.42) * 0.95) + 0.05 * a;
  if (top) {
    const bank = f - 0.5 - 0.12 * p;
    if (f < 0.42) return slab([[0.1, -0.36, 0.2, 0.17, 0.3], [0.08, -0.6, 0.12, 0.2, 0]]) ?? (p < 0.0 && b > 0.04 ? 'rust' : b > -0.02 ? 'moss' : 'shade');
    if (bank < 0.17 + 0.1 * a) return wisp < 0.12 ? 'glint' : 'river';
    if (bank < 0.2 + 0.1 * a) return 'rim';
    return slab([[-0.44, 0.22, 0.24, 0.13, 0.5], [0.42, 0.3, 0.26, 0.15, -0.5], [-0.72, -0.05, 0.12, 0.14, 0]]) ?? moss([[0.04, 0.6, 0.18, 0.12], [-0.12, 0.16, 0.3, 0.12], [0.62, 0.06, 0.2, 0.14]]) ?? 'haze';
  }
  if (q > 0.3) return;
  if (z > 0.52 + 0.3 * step && abs(p + 0.5) < 0.05 + 0.16 * (z - 0.4) + 0.12 * step) return 'river';
  if (z > 0.78 + 0.3 * step && abs(p - 0.76) < 0.2 + 0.2 * step) return wisp < 0.1 ? 'glint' : 'river';
  if (z > 0.78 + 0.6 * a && p > -0.42 && p < -0.05) return b > 0.06 ? 'rust' : b > -0.04 ? 'moss' : 'shade';
  if (z > 0.9 + 0.5 * a && (abs(p + 0.72) < 0.16 || abs(p - 0.42) < 0.13)) return b > 0 ? 'moss' : 'shade';
  if (z > 1.12 && abs(p) > 0.8) return 'slab';
});
const oldrealmlake = oldrealm({ moss: '#9ca84c', shade: '#6c7c3c', milk: '#a8bcc0', white: '#e4e8e8', blue: '#24a8d0', deep: '#1484b0' }, ({ p, q, z, a, b, wisp, moss, slab, top, step }) => {
  // The lake fills the near corner, milky above and bright blue along its bed.
  if (top) {
    if (q < 0.12 + 0.3 * a - 0.5 * p * p) return wisp < 0.17 ? 'white' : 'milk';
    return slab([[0.28, 0.42, 0.26, 0.13, -0.4], [-0.32, 0.26, 0.22, 0.1, 0.4]]) ?? moss([[-0.06, 0.46, 0.14, 0.12], [0.26, 0.24, 0.16, 0.1], [-0.6, 0.0, 0.16, 0.16], [0.68, -0.04, 0.12, 0.16]]) ?? 'haze';
  }
  if (q > 0.35) return;
  const t = oldrealmUnit((z - 0.45) / 0.8), side = max(-p - 0.36 - 0.26 * t, p - 0.44 - 0.3 * t) + 0.22 * step + 0.05 * a, d = max(side, 0.47 - z + 0.03 * a);
  if (d < 0) return d > -0.09 || z < 0.62 ? (z < 0.53 ? 'deep' : 'blue') : wisp < 0.17 ? 'white' : 'milk';
  if (z > 0.6 && side < 0.05) return 'rim';
  if (z > 0.8 + 0.5 * a && p < 0 && side < 0.36) return b > 0 ? 'moss' : 'shade';
});
const oldrealmUnit = (v) => max(0, min(1, v));

// Legendary Castles, Skypiea: islands of moss on a glittering sea in place of the clockwork.
const LEGENDARY_ISLE = [-0.36, 0.44, -0.14, 0.56, 0.12, 0.54, 0.4, 0.3, 0.33, 0.08, 0.15, -0.12, 0.08, -0.4, -0.12, -0.58, -0.3, -0.5, -0.25, -0.17, -0.3, 0.14];
const legendaryisles = { paints: { moss: '#a8b428', shade: '#6c7c20', cliff: '#74583c', stone: '#c4c0b4', dark: '#54504c', sea: { c: ['#14b0b0', '#1cc8c4'], mix: 'marble', scale: 2, clear: 0.3, flake: '#b0fcf0', density: 0.3 }, ring: { c: '#d0a850', metal: true } }, mark(x, y, z, m) {
  if (z < 0.86) return;
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, a = noise(x * 6, y * 6, z * 6, 5) - 0.5, b = noise(x * 14, y * 14, z * 14, 3) - 0.5;
  if (z > 1.1) {
    const w = hypot(p - 0.5, q + 0.0), t = atan2(q, p - 0.5);
    if (w < 0.12) return w < 0.035 || (w < 0.095 + 0.02 * Math.sign(sin(t * 9)) && w > 0.055) ? 'stone' : 'dark';
    if (disc(p - 0.08, q - 0.16, 0.13, 0.22) + 0.08 * a < 0) return b > -0.1 ? 'stone' : 'dark';
    if (disc(p + 0.27, q + 0.62, 0.07, 0.08) < 0) return b > 0 ? 'stone' : 'cliff';
    const d = min(poly(p, q, LEGENDARY_ISLE), disc(p + 0.6, q - 0.06 - 0.3 * (p + 0.6), 0.16, 0.24), disc(p - 0.53, q + 0.13, 0.24, 0.2)) + 0.12 * a;
    if (d < 0) return b > 0.0 ? 'moss' : 'shade';
    if (min(poly(p, q + 0.08, LEGENDARY_ISLE), disc(p + 0.6, q + 0.02 - 0.3 * (p + 0.6), 0.16, 0.24), disc(p - 0.53, q + 0.2, 0.24, 0.2)) + 0.12 * a < 0) return 'cliff';
  }
  const o = disc(p, q + 0.26, 0.72, 0.6) + 0.9 * max(0, 1.2 - z);
  if (abs(o) < 0.026 && q < 0.05) return 'ring';
  if (o < 0 || m === 'line' || m === 'gear' || m === 'steel' || m === 'pit' || m === 'side' || m === 'well') return o < 0 ? 'sea' : 'cloudy';
} };
legendaryisles.paints.cloudy = { c: '#ccdcd0', clear: 0.35 };

// Halloween Token, Jack-o’-Brain: the red that shows through the frosted crown.
const jackobrain = { paints: { blush: { c: '#f0a4b4', clear: 0.35 }, faint: { c: '#f4c8d0', clear: 0.35 } }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.85) return;
  const a = noise(x * 4, y * 4, z * 4, 6) - 0.5, f = hypot(x + 0.25, (y + 0.15) * 0.9) + 0.35 * a;
  return f < 0.42 ? 'blush' : f < 0.56 ? 'faint' : undefined;
} };

// --- Jelly Key: Ancient Flame: a pine cone slice, the same cap turned three ways
const flameLobes = (p, q) => min(
  stroke(p, q, [0.52, -0.2, 0.66, -0.24, 0.82, -0.15, 0.98, -0.21, 1.1, -0.17], 0.085), disc(p - 0.72, q - 0.05, 0.15, 0.125),
  disc((p - 0.68) * 0.86 + (q - 0.42) * 0.5, (q - 0.42) * 0.86 - (p - 0.68) * 0.5, 0.27, 0.12),
  stroke(p, q, [0.44, -0.46, 0.62, -0.62, 0.8, -0.72], 0.09), stroke(p, q, [0.3, 0.52, 0.42, 0.68, 0.6, 0.82], 0.08),
);
const flameScales = (a, z) => {
  const t = z - 0.3 * (1 - a * a) + 0.16 * (noise(a * 2.1, z * 2.3, 1, 5) - 0.5), i = round(t / 0.35), s = a + 0.41 * i + 0.2, c = s - 0.86 * round(s / 0.86);
  return disc(c, t - 0.35 * i, 0.33, 0.06 + 0.06 * noise(i * 3.1, round(s / 0.86) * 2.3, 1, 6));
};
const flameAt = (X, Y, z) => {
  if (z > 1.14) {
    const p = (0.88 - X - Y) * 0.707, q = (X - Y) * 0.707, r = hypot(p, q), a = atan2(q, p);
    if (r < 0.17) return noise(X * 17, Y * 17, 1, 2) > 0.5 ? 'seed' : 'wood';
    if (r < 0.34) return sin(a * 20) > 0.82 ? 'wood' : 'pale';
    const b = a - 0.36 * round(a / 0.36), k = disc(r - 0.42, b * 0.42, 0.055, 0.062), d = flameLobes(p, q);
    if (k < 0) return 'pale';
    if (d < 0) return abs(q + 0.19) < 0.1 && sin(q * 70 + p * 22) > 0.55 ? 'pale' : 'wood';
    if (r < 0.5 || d < 0.045) return 'rim';
    return d < 0.045 + 0.09 * noise(X * 9, Y * 9, 1, 4) ? 'navy' : undefined;
  }
  const side = abs(X) > abs(Y), a = side ? Y : X, near = side ? X > 0 : Y > 0, s = 1 - a;
  if (near && s < 1.15) {
    const low = 0.36 + 0.85 * s + 0.12 * (noise(a * 5, 1, 1, 3) - 0.5);
    if (z > low && s < 0.72) { const g = z * 4.6, j = round(g), e = s * 6 + 0.5 * (j & 1); return hypot(e - round(e), g - j) < 0.2 ? 'seed' : 'cream'; }
    if (s < 0.62 + 0.42 * (1.1 - z)) { const g = z * 3.6 + 2 * noise(a * 2, z * 2, 2, 8), j = round(g), e = s * 3.6 + 0.5 * (j & 1), h = hypot(e - round(e), g - j); return h < 0.16 ? 'seed' : h < 0.28 ? 'cream' : 'bark'; }
  }
  const d = flameScales(a, z);
  return d < 0 ? 'bark' : d < 0.022 ? 'rim' : d < 0.055 || noise(a * 3, z * 4, 3, 9) > 0.68 ? 'navy' : 'sky';
};
const ANCIENT_FLAME = { wood: '#e08a30', pale: '#f6d498', cream: { c: '#ffe8b4', clear: 0.6 }, seed: '#a4561f', rim: '#34141a', navy: '#1c4cac', bark: { c: '#dc8438', clear: 0.35 }, sky: { c: '#30b4ec', clear: 0.35, flake: '#b8f0ff', density: 0.2 } };
const ancientflame1 = { paints: ANCIENT_FLAME, mark: (x, y, z) => flameAt(y, -x, z) };
const ancientflame2 = { paints: ANCIENT_FLAME, mark: (x, y, z) => flameAt(-y, x, z) };
const ancientflame3 = { paints: ANCIENT_FLAME, mark: (x, y, z) => flameAt(x, y, z) };

// --- Jelly Key: Like & Unlike: the white thumb, up or down
const LIKE_THUMB = [-0.3, -0.5, -0.32, -0.01, -0.2, 0.08, -0.05, 0.31, -0.01, 0.5, 0.05, 0.57, 0.13, 0.52, 0.16, 0.38, 0.11, 0.13, 0.37, 0.14, 0.46, 0.06, 0.45, -0.03, 0.5, -0.1, 0.47, -0.2, 0.49, -0.28, 0.43, -0.35, 0.4, -0.44, 0.3, -0.5];
const likeAt = (x, w) => poly(x, w, LIKE_THUMB) < 0 || rect(x + 0.51, w + 0.24, 0.115, 0.25, 0.05) < 0;
const likeThumb = (up) => ({ paints: { white: { c: '#f2f2f6', matte: true }, shade: '#0c58a8', light: { c: '#1a84d8', clear: 0.3 } }, mark(x, y, z) {
  if (z < 0.92) return y < -0.6 && disc(x - 0.14, z - 0.8, 0.46, 0.17) + 0.06 * noise(x * 9, z * 9, 1, 2) < 0 ? 'light' : undefined;
  const w = up * (y - (up > 0 ? 0.02 : 0.08)), u = (x - 0.05) / 1.08;
  return likeAt(u, w / 1.08) ? 'white' : likeAt(u - 0.05, w / 1.08 + up * 0.05) ? 'shade' : undefined;
} });
const jellylike = likeThumb(1), jellyunlike = likeThumb(-1);

// --- PrimeCaps: Winston v1: a dark cloud over the middle of the lip
const winstonnimbus = { paints: { deep: '#2f78c4', mid: '#64aee0' }, mark: (x, y, z) => { if (z < 0.55) return; const d = disc(x - 0.12 + 0.2 * y, y + 0.14, 0.42, 0.36) + 0.5 * (noise(x * 3, y * 3, z * 3, 4) - 0.5); return d < -0.05 ? 'deep' : d < 0.12 ? 'mid' : undefined; } };

// --- PrimeCaps: Meet Popsi Skull: verdigris in the hollows of the bronze; a galaxy fading out to black
const popsibismyth = { paints: { green: { c: '#58bcbc', matte: true } }, mark: (x, y, z, m) => (m === 'socket' || 0.6 * noise(x * 3, y * 3, z * 3, 21) + 0.4 * noise(x * 11, y * 11, z * 11, 4) > (m === 'hand' ? 0.57 : 0.67) ? 'green' : undefined) };
const popsizero = { paints: { blue: { c: '#3c6cf0', flake: '#a8d8ff', density: 0.3 }, violet: { c: '#8a3cd8', flake: '#f0a0f0', density: 0.3 } }, mark(x, y, z, m) { if (m !== 'face' && m !== 'tooth') return; const d = abs(x - 0.04) + 0.3 * (noise(x * 4, V(y, z) * 4, 1, 3) - 0.5); return d > 0.42 ? undefined : noise(x * 3.4, y * 3.4, z * 3.4, 11) > 0.5 ? 'violet' : 'blue'; } };

// --- PrimeCaps: Trichromia: light caught in the hair, and paint on horn and face
const trichromiacinder = { paints: { gold: '#ffd81c', lime: '#d8f048', orange: '#ff7a18' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z), d = disc(x + 0.18, v - 0.72, 0.42, 0.3) + 0.4 * (noise(x * 7, v * 3, 1, 3) - 0.5); return d < -0.06 ? (noise(x * 9, v * 4, 2, 4) > 0.58 ? 'lime' : 'gold') : d < 0.06 || (x < -0.7 && noise(x * 8, v * 4, z, 6) > 0.62) ? 'orange' : undefined; } };
const trichromiamossy = { paints: { teal: '#22c8c0', gold: '#e8c42c', rust: '#a8481c', red: '#e0302c', green: '#a4cc40' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'horn' || m === 'bump') return x > 0.86 && v > 0.5 ? 'green' : sin(x * 25 + 4 * v) * sin(v * 27 - 3 * x) > 0.42 ? 'red' : undefined;
  if (m !== 'body') return;
  const b = v + 0.06 * sin(x * 9), g = noise(x * 8, v * 2.6, z, 5);
  if (x > -0.05) return b > 0.0 && b < 0.26 && g > 0.42 ? 'teal' : b > -0.14 && b < 0.03 && g > 0.35 ? 'gold' : g > 0.72 ? 'rust' : undefined;
  return g > 0.68 ? 'gold' : g < 0.27 ? 'teal' : undefined;
} };
const TRICHROMIA_RAINBOW = ['red', 'orange', 'yellow', 'green', 'blue', 'violet'];
const trichromiavision = { paints: { red: '#f0402c', orange: '#ff8a1c', yellow: '#f8d02c', green: '#4cb878', blue: '#3c7cdc', violet: '#7c50c8' }, mark(x, y, z, m) { if (m !== 'face' && m !== 'lash') return; const v = V(y, z) - 0.02 - 0.12 * (x + 0.35), i = floor((x + 0.74) / 0.115); return abs(v) < 0.085 + 0.03 * sin(x * 21) && i < 6 ? TRICHROMIA_RAINBOW[max(0, i)] : undefined; } };
const maryjaneSpeck = speck(['white', 'lime', 'red', 'green', 'violet', 'green', 'white', 'lime'], 8.5, 0.34, 7);
const trichromiamary = { paints: { white: '#e8e8ea', lime: '#c4d468', red: '#e04a34', green: '#3a8c5c', violet: '#4a3ca0', grey: '#a8988f' }, mark: (x, y, z, m) => (m === 'body' ? maryjaneSpeck(x, y, z) : m === 'face' && noise(x * 2.6, V(y, z) * 2.6, 1, 6) > 0.5 ? 'grey' : undefined) };

// --- PrimeCaps: Keybookey: inks that ran through the clear block
const keybookeymcfly = { paints: { hot: { c: '#f0309c', clear: 0.3 }, warm: { c: '#f27cbc', clear: 0.2 }, blue: { c: '#2c8cc8', clear: 0.3 }, sky: '#8cc0dc' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), g = 0.5 * (noise(x * 1.8, y * 1.8, z * 1.8, 5) - 0.5), p = min(max(x + 0.66 - g, v - 0.7), v + 0.86 - g, v < -0.4 ? abs(x + 0.02 + g) - 0.05 : 9), q = 0.74 + g - x;
  return p < 0 ? 'hot' : p < 0.13 ? 'warm' : v < -0.55 ? undefined : q < 0 ? 'blue' : q < 0.08 ? 'sky' : undefined;
} };
const keybookeyspinal = { paints: { ring: { c: '#5a30b8', clear: 0.2 } }, mark(x, y, z, m) { if (m !== 'body') return; const d = disc(x, V(y, z) - 0.05, 0.86, 0.84); return abs(d) < 0.09 && N(y, z) > 0.05 ? 'ring' : undefined; } };

// --- PrimeCaps: Chaos Cap: what is sealed under the clear top
const chaosTop = (paints, draw) => ({ paints, mark(x, y, z) { return z > 1.21 ? draw(x, y - 0.04) : undefined; } });
const PALM_LEAVES = [[-0.46, 0.2, -0.22, 0.36], [-0.32, 0.46, -0.16, 0.44], [-0.02, 0.6, 0.0, 0.46], [0.26, 0.5, 0.14, 0.42], [0.42, 0.24, 0.24, 0.36], [0.3, 0.02, 0.2, 0.2], [-0.3, 0.02, -0.18, 0.22]];
const chaospalm = chaosTop({ palm: '#2f8fae', dark: '#46586c', peach: '#f6b890', rose: '#f088a8', pink: '#e45cb4', pale: '#f8d0cc' }, (x, w) => {
  if (stroke(x, w, [0.06, -0.46, -0.03, -0.24, 0.0, 0.02, 0.03, 0.24], 0.045) < 0) return 'palm';
  for (const [a, b, p, q] of PALM_LEAVES) if (stroke(x, w, [0.03, 0.25, p, q, a, b], 0.042) < 0) return 'palm';
  if (w < -0.42 - 0.24 * (x * x) - (x > 0.3 ? 0.2 * (x - 0.3) : 0) && w > -0.64 - 0.06 * x && x > -0.66) return x > 0.26 && w < -0.5 + 0.1 * x ? 'dark' : 'palm';
  if (hypot(x - 0.03, w) < 0.62) return sin(w * 42) > 0.86 ? 'pale' : w > 0.26 ? 'peach' : w > -0.04 ? 'rose' : 'pink';
});
const chaosduck = chaosTop({ teal: '#237870', moss: '#3c8c5c', water: '#1f5cc0', foam: '#c8d8e8', navy: '#183a78', duck: '#f6d62c', shade: '#d8a41c', bill: '#e8a08c', foot: '#e8745c', plum: '#7c4078', ink: '#201c20' }, (x, w) => {
  if (max(abs(x), abs(w)) > 0.61) return 'ink';
  if (disc(x + 0.36, w - 0.42, 0.045) < 0) return 'ink';
  if (min(disc(x + 0.52, w - 0.29, 0.13, 0.055), disc(x + 0.5, w - 0.21, 0.1, 0.035)) < 0) return 'bill';
  if (min(disc(x + 0.3, w - 0.36, 0.19, 0.18), disc(x - 0.13, w + 0.05, 0.42, 0.19), line(x, w, -0.22, 0.24, -0.14, 0.02, 0.13), line(x, w, 0.4, 0.02, 0.58, 0.1, 0.05)) < 0) return disc(x - 0.17, w + 0.03, 0.24, 0.09) < 0 && w < 0.0 + 0.2 * x ? 'shade' : 'duck';
  if (min(disc(x + 0.24, w + 0.36, 0.14, 0.09), disc(x - 0.16, w + 0.36, 0.12, 0.08)) < 0) return 'foot';
  const g = noise(x * 4, w * 9, 1, 3);
  if (w < -0.02 + 0.08 * sin(x * 7)) return g > 0.68 ? 'foam' : g < 0.3 ? 'navy' : 'water';
  return disc(x - 0.4, w - 0.42, 0.08, 0.13) < 0 && g > 0.42 ? 'plum' : g > 0.64 ? 'moss' : 'teal';
});
const chaossushi = chaosTop({ rice: '#e4eaec', edge: '#9cc8e4', yellow: '#f4ee28', green: '#94cc1c', orange: '#ff9a5c' }, (x, w) => {
  if (rect(x + 0.08, w - 0.09, 0.1, 0.09, 0.01) < 0) return 'yellow';
  if (rect(x + 0.03, w + 0.09, 0.1, 0.085, 0.01) < 0) return 'green';
  if (rect(x - 0.15, w - 0.02, 0.08, 0.09, 0.01) < 0) return 'orange';
  const d = hypot(x, w) - 0.38 - 0.05 * (noise(x * 6, w * 6, 1, 4) - 0.5); return d < 0 ? 'rice' : d < 0.045 ? 'edge' : undefined;
});
const chaosegg = chaosTop({ white: '#e2e4dc', rim: '#c4c6bc', yolk: '#eca42c', deep: '#dc8a1c', toast: '#b4ae8c', crust: '#948e6c' }, (x, w) => {
  const y = hypot(x - 0.1, w + 0.1), e = hypot(x - 0.12, w + 0.12) - 0.51;
  if (y < 0.14) return 'deep';
  if (y < 0.21) return 'yolk';
  if (e < 0) return e > -0.05 ? 'rim' : 'white';
  const t = min(disc(x + 0.36, w - 0.42, 0.26, 0.2), rect(x + 0.4, w - 0.08, 0.2, 0.34, 0.08)); return t < -0.045 ? 'toast' : t < 0 ? 'crust' : undefined;
});

// Vrul: the forehead round the third eye is left pale; and granite, freckled black.
const vrulcrown = face({ pale: '#c0d0ec' }, (x, v, ax, m) => { if (m === 'mask' && v > 0.52 + 0.1 * Math.cos(ax * 7)) return 'pale'; });
const vrulspeckle = { paints: { fleck: '#3c3c44', grey: '#a8a4a8' }, mark(x, y, z, m) { if (m !== 'mask' && m !== 'bone') return; const n = noise(x * 9, y * 9, z * 9, 3); if (n > 0.74) return 'fleck'; if (n > 0.67) return 'grey'; } };

// Murv: a bunch of flowers over one corner; a toadstool with its tongue out; and black tears.
const murvflower = face({ petal: '#e8b81c', middle: '#2c5cac', red: '#b42420', leaf: '#2c6c34' }, (x, v, ax, m) => {
  if (m !== 'body' || x < 0.4) return;
  for (const [a, b, r] of [[0.7, 0.76, 0.29], [1.0, 0.5, 0.24]]) { const p = x - a, q = v - b, t = atan2(q, p), d = hypot(p, q); if (d < r * 0.3) return 'middle'; if (d < r * 0.48) return 'red'; if (d < r * (0.8 + 0.25 * cos(t * 5))) return 'petal'; }
  if (disc(x - 0.95, v - 0.74, 0.16, 0.12) < 0 || disc(x - 1.0, v - 0.16, 0.12, 0.2) < 0 || disc(x - 0.46, v - 0.94, 0.16, 0.08) < 0) return 'leaf';
}, -0.6);
const MURV_SPOTS = [[-0.58, -0.62, 0.21, 0.17], [-0.06, -0.42, 0.19, 0.15], [0.44, -0.6, 0.14, 0.13], [0.84, -0.24, 0.15, 0.2], [-0.15, 0.95, 0.32, 0.12], [0.76, 0.84, 0.16, 0.2]];
const murvtoad = face({ spot: { c: '#c81c24', matte: true }, red: '#cc2028', tongue: '#ec98b0' }, (x, v, ax, m) => {
  if (m === 'body') { for (const [a, b, c, d] of MURV_SPOTS) if (disc(x - a, v - b, c, d) < 0) return 'spot'; return; }
  if (m !== 'face' && m !== 'mouth') return;
  if (disc(x, v + 0.09, 0.1, 0.055) < 0) return 'tongue';
  if (m === 'face' && v < 0.0 && disc(x, v + 0.02, 0.23, 0.13) < 0) return 'red';
}, -0.6);
const murvtears = face({ tear: '#1c1b1f' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'shine') return; const p = ax - 0.6;
  if (v < 0.3 && min(line(p, v, -0.1, 0.24, -0.11, -0.06, 0.028), line(p, v, 0.0, 0.22, 0.01, -0.24, 0.03), line(p, v, 0.1, 0.24, 0.12, -0.1, 0.028), disc(p + 0.11, v + 0.08, 0.055, 0.08), disc(p - 0.01, v + 0.27, 0.06, 0.085), disc(p - 0.12, v + 0.13, 0.055, 0.08)) < 0) return 'tear';
});

// Winston v2: the lower lip is stained dark red.
const winston2lip = { paints: { red: '#6c1c3c' }, mark(x, y, z, m) { if (m === 'throat' && disc(x, z - 0.42, 0.42, 0.24 + 0.03 * cos(x * 14)) < 0 && y < 0) return 'red'; } };

// Oofvana: fangs beside the tongue; hearts that were broken and taped.
const oofvanaHeart = (x, v, r) => line(x, v + 0.62, -0.16, 0.1, 0.12, -0.12, r);
const oofvanafangs = face({ fang: '#f0eef0', tape: '#d8c8a8', blood: '#b41c28' }, (x, v, ax, m) => {
  if (m === 'mouth' || m === 'head') { if (poly(ax, v, [0.13, 0.15, 0.27, 0.13, 0.19, -0.06]) < 0) return 'fang'; return; }
  if (m === 'heart') { if (line(x, v + 0.6, -0.12, -0.08, -0.02, 0.04, 0.035) < 0 || disc(x - 0.12, v + 0.56, 0.06, 0.07) < 0) return 'tape'; if (line(x, v + 0.6, 0, 0.16, 0.03, -0.0, 0.025) < 0) return 'blood'; }
});
const oofvanascar = face({ scar: '#1f1c20', edge: '#7c6048' }, (x, v, ax, m) => { if (m !== 'heart') return; const d = oofvanaHeart(x, v, 0.045); if (d < 0) return 'scar'; if (d < 0.025) return 'edge'; });

// Little Foot: poured in layers from pale to black; and a clown, with a blue line through each eye.
const littlefootsplit = { paints: { a: '#c8c8cc', b: '#a4a4a8', c: '#77777b', d: '#4c4c50' }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'pupil' || m === 'suit') return; const w = V(y, z) + 0.03 * noise(x * 3, y * 3, z * 3, 2);
  if (w > 0.82) return 'a'; if (m === 'body' && w > 0.5) return floor((w - 0.5) * 22) % 2 ? 'b' : 'c'; if (w < -0.55) return 'd';
} };
const littlefootclown = face({ blue: '#2c74c4', red: '#d41c28' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'pupil' || m === 'toe' || m === 'nose' || m === 'suit') return;
  if (m === 'foot') return v > -0.66 && ax < 0.8 ? 'red' : undefined;
  if (disc(ax - 0.42, v - 0.94, 0.075, 0.05) < 0) return 'red';
  if (v > 0.12 ? abs(ax - 0.42) < 0.036 + 0.05 * max(0, 0.45 - v) / 0.3 && v < 0.84 : disc(ax - 0.44, v - 0.02, 0.09, 0.14) < 0) return 'blue';
  if (disc(ax - 0.66, v + 0.18, 0.13, 0.1) < 0 || disc(x, v + 0.12, 0.24, 0.07) < 0) return 'red';
});

// 8 Bit Heart: broken and mended with gold, which has pooled along the foot of the heart.
const BITHEART_ROWS = ['.##...##.', '####.####', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....'];
const bitheartCell = (u, w) => BITHEART_ROWS[3 - floor(w)]?.[floor(u + 4.5)] === '#';
const bitheartcracks = { paints: { gold: { c: '#dca42c', metal: true, flake: '#fce07c', density: 0.3 } }, mark(x, y, z) {
  let fine = false; if (z > 1) { const u = x / 0.114, w = (y - 0.05) / 0.114 ; if (!bitheartCell(u, w) && (bitheartCell(u, w + 0.45) || bitheartCell(u + 0.4, w)) && noise(x * 4, y * 4, 1, 6) > 0.42) return 'gold'; fine = bitheartCell(u, w); }
  const s = 1.9, a = x * s + 0.5 * noise(x * 5, y * 5, z * 5, 8), b = y * s + 0.5 * noise(x * 5, y * 5, z * 5, 9), c = z * s, i = floor(a), j = floor(b), k = floor(c); let p = 9, q = 9;
  for (let l = -1; l < 2; l++) for (let m = -1; m < 2; m++) for (let o = -1; o < 2; o++) { const e = i + l, f = j + m, g = k + o, h = Math.sin(e * 127.1 + f * 311.7 + g * 74.7) * 43758.5453, r = h - floor(h), t = r * 91.7 - floor(r * 91.7), w = r * 53.3 - floor(r * 53.3), d = hypot(e + 0.15 + 0.7 * r - a, f + 0.15 + 0.7 * t - b, g + 0.15 + 0.7 * w - c); if (d < p) { q = p; p = d; } else if (d < q) q = d; }
  if (q - p < (fine ? 0.03 : 0.05)) return 'gold';
} };

// Iced Z: a green leaf between the brows; the paint of a kabuki actor, with waves round the block; and gold, over water lilies.
const icedzFace = (paints, draw) => ({ paints, mark(x, y, z, m) { const v = (y * cos(0.35) + (z - 0.95) * Math.sin(0.35) - 0.01) / 0.94; return draw(x / 0.94, v, abs(x) / 0.94, m, x, y, z); } });
const icedzleaf = icedzFace({ leaf: '#1c9c44' }, (x, v, ax, m) => { if (m === 'body' && poly(ax, v, [-0.2, 0.84, 0.16, 0.86, 0.14, 0.74, 0.05, 0.66, 0.02, 0.52, -0.2, 0.52]) < 0) return 'leaf'; });
const ICEDZ_RED = [[0.1, 0.8, 0.13, 0.5, 0.05, 0.36], [0.14, 0.12, 0.4, 0.06, 0.76, 0.16], [0.22, -0.02, 0.46, -0.12, 0.76, -0.06], [0.3, 0.44, 0.52, 0.62, 0.62, 0.8]];
const icedzkabuki = icedzFace({ red: '#d01c28', ink: '#1c1a20', blue: '#3868b4' }, (x, v, ax, m, a, y, z) => {
  if (m === 'side') { if (x > abs(y)) { if (y < -0.42 + 0.12 * noise(1, y * 6, z * 6, 3)) return 'ink'; const w = abs(((z * 3.2 + 0.35 * Math.sin(y * 9)) % 1) - 0.5); return w < 0.22 ? 'blue' : undefined; } if (abs(z - 0.32 - 0.06 * Math.sin(x * 11)) < 0.06 || line(x, z, 0.5, 0.1, 0.8, 0.5, 0.07) < 0) return 'ink'; if (poly(ax, z, [-0.2, 0.95, 0.08, 0.95, 0.16, 0.6, 0.4, 0.5, -0.2, 0.46]) < 0) return 'red'; return; }
  if (m === 'body') { if (stroke(ax, v, [0.14, 0.42, 0.32, 0.52, 0.6, 0.44], 0.045) < 0) return 'ink'; for (const p of ICEDZ_RED) if (stroke(ax, v, p, 0.04) < 0) return 'red'; if (stroke(ax, v, [0.28, -0.24, 0.42, -0.3], 0.03) < 0 || disc(x, v + 0.76, 0.05, 0.05) < 0) return 'ink'; if (disc(x, v + 0.62, 0.05, 0.07) < 0) return 'red'; }
});
const icedzlotus = icedzFace({ gold: { c: '#dca83c', metal: true }, petal: '#ecdce4', heart: '#e8b424' }, (x, v, ax, m, a, y, z) => {
  if (m === 'side') { const u = x > abs(y) ? y : x; for (const [p, q, r] of x > abs(y) ? [[-0.45, 0.7, 0.2], [0.1, 0.35, 0.22], [0.4, 0.85, 0.17]] : [[-0.55, 0.36, 0.22], [0.2, 0.28, 0.2]]) { const d = hypot(u - p, z - q), t = atan2(z - q, u - p); if (d < r * 0.35) return 'heart'; if (d < r * (0.8 + 0.25 * cos(t * 5))) return 'petal'; } return; }
  if (m === 'body') { if (disc(x, v - 0.62, 0.055, 0.055) < 0) return 'gold'; const p = ax - 0.35, q = v - 0.23 + 0.5 * p * p; if (abs(disc(p, q, 0.2, 0.075)) < 0.022 || stroke(ax, v, [0.1, 0.36, 0.28, 0.46, 0.56, 0.38], 0.022) < 0) return 'gold'; }
});

// Crip Keeper: raw flesh over half the face, stars on the scarf.
const cripkeepergore = face({ gore: '#8c1c38', raw: '#b83450', dark: '#4c1c3c', star: '#e8ecf6' }, (x, v, ax, m, a, y, z) => {
  if (m === 'scarf') { const p = x * 3.4, q = v * 3.4 + z, h = hypot(p - floor(p) - 0.5, q - floor(q) - 0.5); return h < 0.2 ? 'star' : undefined; }
  if (m !== 'body') return; const n = noise(x * 4, v * 4, 2, 5);
  if (x + 0.35 * v + 1.6 * (n - 0.5) < 0.42 && v < 0.62 + 0.6 * (n - 0.5)) return n > 0.6 ? 'raw' : n < 0.38 ? 'dark' : 'gore';
}, -9);

// And drips of colored glass, no two alike.
const CRIPKEEPER_GEMS = ['red', 'amber', 'green', 'violet', 'wine'];
const cripkeepergems = face({ red: '#a8202c', amber: '#cc801c', green: '#1f5c50', violet: '#342c60', wine: '#7c1830' }, (x, v, ax, m) => m === 'drip' ? CRIPKEEPER_GEMS[(floor((x + 2) * 6.3) * 3 + (v < -0.22 ? 1 : 0) + (v < -0.5 ? 1 : 0)) % 5] : undefined, -9);

// The eyes of the lion on the beast's head: an iris, a pupil and a light in it.
const arunaIris = (iris, pupil, lid = 9) => face({ iris, pupil, light: '#ffffff', lid: '#2c2a34' }, (x, v, ax, m) => {
  if (m !== 'ball') return; const p = ax - 0.57, q = v - 0.16, r = hypot(p, q);
  if (q - 0.5 * p > lid) return 'lid';
  return hypot(x - (x > 0 ? 0.57 : -0.57) - 0.06, q - 0.07) < 0.035 ? 'light' : r < 0.065 ? 'pupil' : r < 0.145 ? 'iris' : undefined;
});
const arunamoon = arunaIris('#c04860', '#2c2028', 0.09);
const arunajade = arunaIris('#54888c', '#2c5c60', 0.12);
const arunaruby = arunaIris('#c43c44', '#a42c34');
const arunaamber = arunaIris('#c87428', '#2c2220');
const arunaash = arunaIris('#a0a4ac', '#5c6068');
// The lion's eyes: rings, half-closed lids, or a red flame in each.
const lionEye = (ax, v) => hypot(ax - 0.56, v - 0.27);
const lionbrunorings = face({ night: '#2c5878', sky: '#28a8cc' }, (x, v, ax, m) => { if (m !== 'ball') return; const r = lionEye(ax, v); return r < 0.06 ? 'night' : r < 0.12 ? 'sky' : undefined; });
const lionbrunolids = face({ lid: '#34323c', deep: '#5c5878' }, (x, v, ax, m) => { if (m !== 'ball') return; const l = v - 0.32 - 0.35 * (ax - 0.56); return l > 0 ? 'lid' : lionEye(ax, v) < 0.1 ? 'deep' : undefined; });
const lionbrunodusk = face({ night: '#3c3450', sea: '#50d0c4' }, (x, v, ax, m) => { if (m === 'ball') return lionEye(ax, v) < 0.1 ? 'night' : undefined; if ((m === 'brow' || m === 'fur') && x > 0.3 && v > 0.4) return 'sea'; });
const lionbrunoflames = face({ red: '#dc3040' }, (x, v, ax, m) => { if (m === 'ball') { const p = ax - 0.55, q = v - 0.27; return hypot(p + 0.01, q + 0.05) < 0.08 || line(p, q, 0.04, 0.0, 0.0, 0.14, 0.035) < 0 ? 'red' : undefined; } if (m === 'seal') return hypot(ax - 0.9, v + 0.7) < 0.09 ? 'red' : undefined; });
// Marks on the mask's forehead: two dots, a triangle with a dot at each corner, a star; spots on the horns.
const messengerdots = face({ sea: '#6cd0c8' }, (x, v, ax, m) => (m === 'mask' && hypot(ax - 0.15, v - 0.33) < 0.062 ? 'sea' : undefined));
const messengerpale = face({ milk: '#ecece8' }, (x, v, ax, m) => (m === 'mask' && hypot(ax - 0.15, v - 0.33) < 0.055 ? 'milk' : undefined));
const messengersun = face({ sun: '#f4ac34', plum: '#9068cc', rose: '#f43c74' }, (x, v, ax, m) => {
  if (m !== 'mask') return; if (hypot(ax - 0.64, v - 0.0) < 0.045) return 'rose';
  const t = max(ax * 0.866 + (v - 0.33) * 0.5, 0.33 - v) - 0.1; return hypot(x, v - 0.33) < 0.035 ? 'rose' : t < -0.045 ? 'sun' : t < 0.02 ? 'plum' : undefined;
});
const messengerstar = face({ red: '#cc3438', milk: '#f4f0f0', slate: '#4c5054' }, (x, v, ax, m) => {
  if (m === 'horn' || m === 'twin') return hypot(ax - 0.44, v - 0.58) < 0.075 || hypot(ax - 0.46, v - 0.84) < 0.075 ? 'milk' : undefined;
  if (m !== 'mask') return; const q = v - 0.33, s = (2 * PI) / 5, a = atan2(x, q), b = abs(a - s * round(a / s)), r = hypot(x, q);
  return r * (cos(b) + 1.2 * sin(b)) < 0.2 ? 'red' : ax > 0.3 && v < 0.42 ? 'slate' : undefined;
});
// Yellow and teal marbling with a pair of real eyes behind the goggles; black bubbles with copper on the mask.
const nprUp = (y, z) => y * 0.955 + (z - 1.14) * 0.296;
const nproutside = { paints: { teal: '#2c6c74', white: '#a89c94', iris: '#345888', pupil: '#1c1a20' }, mark(x, y, z, m) {
  if (m === 'body') { const n = noise(x * 2.1 + 4, y * 2.1, z * 2.1, 5); return abs((n * 4) % 1 - 0.5) < 0.15 ? 'teal' : undefined; }
  if (m !== 'lens') return; const p = abs(x) - 0.33, q = nprUp(y, z) - 0.25, r = hypot(p, q); return r < 0.035 ? 'pupil' : r < 0.085 ? 'iris' : abs(q) < 0.075 * (1 - (p / 0.17) ** 2) ? 'white' : undefined;
} };
const nprfuel = { paints: { shine: '#8c94a4', copper: '#e09454', dot: '#1c5878' }, mark(x, y, z, m) {
  if (m === 'body') { const u = abs(x) > abs(y) ? y : x, a = u * 5.5 + 0.5 * (floor(z * 5.5) & 1), b = z * 5.5; return hypot(a - floor(a) - 0.4, b - floor(b) - 0.62) < 0.24 ? 'shine' : undefined; }
  const v = nprUp(y, z); if (m === 'mask') return noise(x * 3, v * 5, 2, 9) > 0.66 ? 'copper' : undefined;
  if (m === 'filter') return hypot(abs(abs(x) - 0.52) - 0.07, v + 0.33) < 0.05 ? 'dot' : undefined;
} };
// Second colors on the headdress that some of the tribal Brunos wear.
const tribalmictlan = face({ sea: '#34b8c8', night: '#2c2a34' }, (x, v, ax, m) => (m === 'petal' && floor(atan2(v - 0.42, ax) / 0.56 + 9.3) & 1 ? 'sea' : m === 'skin' && v > -0.16 && v < 0.02 && ax > 0.06 && ax < 0.44 && hypot((ax - 0.24) / 0.18, (v + 0.1) / 0.12) > 0.95 ? 'night' : undefined));
const tribalawaken = face({ night: '#2c3858', gold: '#f4cc44' }, (x, v, ax, m) => (m === 'feather' && floor((atan2(v - 0.16, ax) + 1.2) / 0.42) & 1 ? 'night' : m === 'mouth' && x > 0.08 ? 'gold' : undefined));
const triballazurite = face({ deep: '#2458a4', gold: '#f0a838' }, (x, v, ax, m) => (m === 'skin' && v > -0.32 && v < 0 && ax > 0.08 && noise(x * 13, v * 13, 2, 3) > 0.62 ? 'deep' : m === 'roll' && noise(x * 8, v * 8, 1, 3) > 0.62 ? 'gold' : undefined));
// Red ash blown over the hunter's jaguar and feathers; red rims on the moon warrior's discs.
const tribe1ash = { paints: { red: '#dc4c48' }, mark(x, y, z, m) { const t = m === 'beast' ? 0.78 - 0.2 * x : m === 'feather' ? 0.72 : 9; return noise(x * 11, y * 11, z * 11, 4) > t ? 'red' : undefined; } };
const tribe1moon = face({ red: '#c03c3c' }, (x, v, ax, m) => (m === 'disc' && hypot(ax - 0.76, v + 0.24) > 0.155 ? 'red' : m === 'tail' && abs(((v - 0.8 * ax) * 7 + 40) % 1 - 0.5) < 0.16 ? 'red' : undefined), -0.3);
// What is painted on Bruno's caps, glasses and cheeks.
const urbanstripes = face({ sky: '#28c0e4' }, (x, v, ax, m) => (m === 'frame' && ax > 0.05 && ax < 0.5 && floor((ax * 0.8 + v) * 9 + 40) & 1 ? 'sky' : undefined));
const urbanflame = face({ mist: '#e8ecf8', haze: '#a8a0d0' }, (x, v, ax, m) => {
  if (m !== 'cap') return;
  const d = poly(x, v, [-0.46, 0.38, -0.36, 0.5, -0.38, 0.62, -0.2, 0.58, -0.12, 0.74, 0.02, 0.6, 0.18, 0.72, 0.22, 0.58, 0.44, 0.6, 0.34, 0.46, 0.46, 0.38, 0.2, 0.42, 0.0, 0.36, -0.2, 0.44]);
  return d < -0.05 ? 'haze' : d < 0.015 ? 'mist' : undefined;
});
const urbanflower = face({ plum: '#8468cc', sun: '#f4a438', gold: '#f0a830', sea: '#34b8c8', plumhair: '#7458bc' }, (x, v, ax, m) => {
  if (m === 'cap') { const p = x, q = v - 0.62, r = hypot(p, q), a = atan2(q, p); return r < 0.11 ? 'sun' : r < 0.2 + 0.1 * cos(a * 5 - PI / 2) ? 'plum' : undefined; }
  if (m === 'frame') return ax > 0.08 && ax < 0.5 && v > -0.24 && floor(ax * 9) & 1 ? 'gold' : undefined;
  if (m === 'beard') return ax > 0.3 ? 'plumhair' : undefined;
  if (m === 'skin' && v > -0.12 && v < 0.05 && ax < 0.45) return abs(((x * 7 + 50) % 1) - 0.5) < 0.17 ? 'sea' : undefined;
});
const urbanheart = face({ sky: '#a4d4f4', rose: '#e8405c', gold: '#f4cc44' }, (x, v, ax, m) => {
  if (m === 'cap') { const p = abs(x + 0.02), q = v - 0.6; return hypot(p - 0.12, q - 0.03) < 0.14 || (q < 0.03 && p + 0.95 * -q < 0.25) || hypot(x + 0.48, v - 0.55) < 0.05 || min(line(x, v, 0.3, 0.44, 0.4, 0.58, 0.035), line(x, v, 0.44, 0.4, 0.54, 0.54, 0.035)) < 0 ? 'sky' : undefined; }
  if (m === 'skin') return x < -0.16 && v > -0.2 ? 'rose' : x > 0.16 && v < -0.36 && x < 0.6 ? 'gold' : undefined;
  if (m === 'beard') return v < -0.82 ? 'rose' : undefined;
  if (m === 'curl') return x > 0.38 ? 'rose' : undefined;
});
const urbancrosses = face({ milk: '#f0f2dc', sea: '#305880' }, (x, v, ax, m) => {
  if (m === 'cap') { for (const [a, b, k] of [[0.06, 0.58, 1], [0.42, 0.52, 0.8]]) { const p = abs(x - a) / k, q = (v - b) / k; if (max(p - 0.035 - 0.3 * max(0, -q - 0.08), abs(q) - 0.17) < 0 || max(p - 0.12, abs(q - 0.03) - 0.035) < 0) return 'milk'; } return x < -0.2 && x > -0.56 && abs(((v - 0.03 * sin(x * 24)) * 9 + 9) % 1 - 0.5) < 0.2 && v > 0.42 && v < 0.7 ? 'milk' : undefined; }
  if (m === 'skin' && v < 0.1) return noise(x * 4.5 + 3, v * 4.5, 1, 8) > 0.74 ? 'sea' : undefined;
});

// Blood on the jaw of the second Tribe.
const tribemoon = face({ dark: '#343238', red: '#b83034' }, (x, v, ax, m) => {
  if (m === 'skin' && v < -0.72 - 0.25 * ax * ax && v > -1.2) return 'dark';
  if (m === 'patch' && hypot(x + 0.2, v + 0.42) > 0.15 && noise(x * 9, v * 9, 1, 4) > 0.52) return 'dark';
});

// Red creeping over the yellow of the sac, the left horn red to its root.
const parasitenight = face({ red: '#e8402c', yellow: '#f8d81c' }, (x, v, ax, m, a, b, z) => {
  if (m === 'horn' && x < 0) return 'red';
  if (m === 'stripe' && noise(x * 9, v * 9, z * 5, 8) > 0.62) return 'red';
});

// Striped rims and chevrons, dots or a cross down the ridge of the visor.
const lancelotkan = face({ dark: '#454d5e', red: '#d42440' }, (x, v, ax, m, a, b, z) => {
  if (m === 'trim' && ((ax > 0.3 && ax < 0.46) || (ax > 0.6 && ax < 0.76))) return 'dark';
  if (m === 'ridge') { const f = (v + 0.72 - 0.75 * ax) / 0.24; if (v < 0.2 && f - floor(f) > 0.54) return 'red'; }
  if (m === 'tuft' && (z > 1.98 || hypot(x, b - 0.03) > 0.22)) return 'red';
  if (m === 'neck' && z > 1.56) return 'red';
}, -9);
const lancelotmetro = face({ red: '#ec5038', navy: '#244468', teal: '#34b4b0', cream: '#fcd08c' }, (x, v, ax, m, a, b) => {
  if (m === 'ridge') { if (hypot(x, v - 0.06) < 0.078) return 'red'; if (hypot(x, v + 0.18) < 0.078) return 'navy'; if (hypot(x, v + 0.41) < 0.078) return 'teal'; }
  if (m === 'crown' && ax < 0.3) return 'teal';
  if (m === 'neck' && ax > 0.12) return 'cream';
}, -9);
const lancelotterror = face({ sky: '#74bce8' }, (x, v, ax, m) => {
  if (m === 'ridge' && (v > 0.2 || max(ax - 0.03, abs(v + 0.12) - 0.13) < 0 || max(ax - 0.085, abs(v + 0.08) - 0.035) < 0)) return 'sky';
}, -9);

// Paint on the cat's face plate.
const mewmecha = face({ orange: '#fc9c2c', red: '#f03c24' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  const p = abs(ax - abs(v - 0.37)), r = hypot(x, v - 0.37);
  if (r < 0.055) return 'red';
  if (r < 0.095 || (r < 0.19 && p < 0.045)) return 'orange';
  if (min(line(ax, v, 0.53, 0.35, 0.6, 0.38, 0.018), line(ax, v, 0.53, 0.26, 0.6, 0.25, 0.018)) < 0) return 'orange';
});
const mewdracula = face({ plum: '#a07cc8', cream: '#f8ecc8', teal: '#58b8bc' }, (x, v, ax, m) => {
  if (m === 'paw') return hypot(ax - 0.38, v + 0.35) < 0.05 || hypot(ax - 0.5, v + 0.38) < 0.045 ? 'teal' : hypot(ax - 0.6, v + 0.36) < 0.045 ? 'cream' : undefined;
  if (m !== 'face') return;
  const r = hypot(ax - 0.36, v - 0.05);
  if (r < 0.055) return 'cream';
  if (r < 0.095 || disc(ax - 0.17, v - 0.33, 0.055, 0.038) < 0 || min(line(ax, v, 0.5, 0.36, 0.59, 0.35, 0.022), line(ax, v, 0.5, 0.27, 0.59, 0.25, 0.022)) < 0) return 'plum';
});
const mewfrost = face({ plum: '#6860ac' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (min(line(x, v, 0, 0.55, 0, 0.32, 0.034), line(ax, v, 0.13, 0.55, 0.13, 0.42, 0.034)) < 0) return 'plum';
  if (min(line(ax, v, 0.5, 0.37, 0.6, 0.32, 0.022), line(ax, v, 0.53, 0.46, 0.62, 0.41, 0.022), line(ax, v, 0.33, 0.04, 0.46, 0.05, 0.022), line(ax, v, 0.32, -0.04, 0.44, -0.05, 0.022)) < 0) return 'plum';
});

// Festival paint on the astronaut's skull and fittings.
const astromictlan = face({ pink: '#f04884', plum: '#7a54c4', orange: '#fca434', teal: '#2cc0cc', yellow: '#f4d430' }, (x, v, ax, m, a, b, z) => {
  if (m === 'skull') return min(hypot(ax - 0.06, v + 0.05), hypot(ax - 0.36, v + 0.4)) < 0.034 ? 'pink' : min(hypot(ax - 0.11, v - 0.0), hypot(ax - 0.2, v + 0.42)) < 0.034 ? 'plum' : hypot(ax - 0.28, v + 0.36) < 0.034 ? 'orange' : undefined;
  if (m === 'teeth') return ['orange', 'teal', 'plum', 'yellow', 'pink', 'orange'][floor((x + 0.3) / 0.1)];
  if (m === 'stud') return ax < 0.42 ? 'orange' : ax < 0.53 ? undefined : 'teal';
  if (m === 'plate' && z < 0.95) return 'teal';
  if (m === 'plate' || m === 'blob') return v > 0.3 && m === 'plate' ? 'yellow' : undefined;
  if (m === 'gem' && v < 0.6) return 'yellow';
  if (m === 'band' && v < 0.6) return 'plum';
}, -9);
const astroindigo = face({ blue: '#4080bc' }, (x, v, ax, m) => {
  if (m !== 'skull') return;
  const p = (ax - 0.29) / 0.24, q = (v + 0.19) / 0.17, r = hypot(p, q), t = atan2(q, p) / 0.7854;
  if (r > 1.0 && r < 1.22 && abs(t - round(t)) < 0.22) return 'blue';
  if (min(hypot(ax - 0.05, v + 0.0), hypot(ax - 0.12, v + 0.45)) < 0.03) return 'blue';
});
const astrokitsune = face({ red: '#e02c3c', pink: '#f4c0bc', pale: '#e4e8fa' }, (x, v, ax, m) => {
  if (m === 'skull') {
    if (line(ax, v, 0, -0.14, 0.15, 0.03, 0.035) < 0 || max(0.42 - ax, -v - 0.12) < 0) return 'red';
    const r = hypot(ax - 0.27, v + 0.4); if (r < 0.03) return 'red'; if (r < 0.055) return 'pink';
    if (disc((ax - 0.23) * 0.96 + (v + 0.17) * 0.28, (v + 0.17) * 0.96 - (ax - 0.23) * 0.28, 0.22, 0.16) < 0) return 'pale';
  }
  if (m === 'jaw' && ax < 0.16) return 'red';
  if (m === 'collar' && ax > 0.32) return 'pink';
});

// The lion's face paint.
const lioneleuler = face({ dark: '#3c3e60', pale: '#ccd4f0' }, (x, v, ax, m) => {
  if (m === 'face' && v < -0.13 && abs(x + 0.07) > 0.14) return 'pale';
  if (m === 'beard' && abs(x + 0.07) > 0.17) return 'dark';
});
const lionellionel = face({ pink: '#f84c88', plum: '#7c54bc', orange: '#fcb048', yellow: '#f8d048', black: '#302e36' }, (x, v, ax, m) => {
  const p = x + 0.07;
  if (m === 'face') {
    if (disc((p - 0.21) * 0.94 - (v - 0.2) * 0.34, (v - 0.2) * 0.94 + (p - 0.21) * 0.34, 0.055, 0.1) < 0) return 'plum';
    for (let i = 0; i < 4; i++) if (disc(p + 0.42 - 0.09 * i, v - 0.17 - 0.025 * i, 0.027, 0.052) < 0) return 'pink';
    if (min(hypot(p + 0.44, v + 0.08), hypot(p + 0.38, v + 0.13), hypot(p + 0.47, v - 0.02)) < 0.032) return 'pink';
    const r = hypot(p - 0.09, v - 0.19); if (r < 0.03) return 'orange'; if (r < 0.062) return 'pink';
    if (hypot(p - 0.34, v - 0.21) < 0.04) return 'yellow';
    if (disc(p - 0.35, v + 0.17, 0.08, 0.06) < 0) return 'plum';
  }
  if (m === 'ring' && v < -0.09 && v > -0.14) return 'yellow';
  if (m === 'fur' && noise(x * 2, v * 2, 1, 6) > 0.5) return 'plum';
  if ((m === 'tip' || m === 'end') && ax > 0.2 && v > 0.66) return 'black';
});
const lionelawaken = face({ gold: '#f8dc3c', sky: '#80c8f0', red: '#f03c54', navy: '#28304a' }, (x, v, ax, m, a, b, z) => {
  const p = x + 0.07;
  if (m === 'cuff' || m === 'tip' || m === 'end') { const k = floor(atan2(x, v - 0.42) / 0.36 + 20) % 3; return m === 'cuff' ? (k === 0 ? 'navy' : undefined) : k === 1 ? 'navy' : k === 2 && x < 0 ? 'sky' : undefined; }
  if (m === 'face' || m === 'muzzle') { if (p > 0.05 + 0.5 * max(0, -0.16 - v) || (abs(p) < 0.13 && v < 0.02 && v > -0.2)) return 'gold'; if (p > -0.1 && v < -0.24 && abs((v + 0.4 * p) * 9 - floor((v + 0.4 * p) * 9) - 0.5) < 0.16) return 'gold'; }
  if (m === 'ear' && x > 0) return 'gold';
  if (m === 'beard' && abs(p) > 0.13) return 'gold';
  if (m === 'ring' && x > 0.6 && v < -0.1) return 'sky';
  if (m === 'fur') { const q = noise(x * 7, b * 7, z * 7, 12); if (v > 0.75 && ax < 0.5) return 'gold'; if (q > 0.66) return 'red'; }
}, -9);

// Face paint for the dog.
const ASTRODOGE_BLAZE = [0, -0.16, 0.12, 0.0, 0.42, 0.28, 0.26, 0.27, 0.22, 0.42, 0, 0.42];
const astrodogeeuler = face({ mauve: '#8f88bc' }, (x, v, ax, m) => {
  if (m === 'face' && poly(ax, v, ASTRODOGE_BLAZE) < 0) return 'mauve';
});
const astrodogemictlan = face({ pink: '#f84c84', teal: '#48c4cc', gold: '#f8cc40', peach: '#fcb480', plum: '#8c58c4' }, (x, v, ax, m, a, b, z) => {
  if (m === 'face') {
    const r = hypot(x, v + 0.03);
    if (r < 0.06) return 'pink'; if (r < 0.115) return 'teal';
    if (hypot(ax - 0.27, v + 0.07) < 0.062 || line(ax, v, 0.17, -0.13, 0.27, -0.12, 0.022) < 0) return 'pink';
    if (hypot(ax - 0.2, v - 0.18) < 0.062 || line(ax, v, 0.12, 0.09, 0.16, 0.15, 0.028) < 0) return 'pink';
    if (hypot(ax - 0.34, v - 0.29) < 0.055) return x < 0 ? 'gold' : 'peach';
  }
  if (m === 'ear' && ax > 0.76 && v < 0.5) return 'plum';
  if (m === 'corner' && ax > 0.86 && v > -0.85) return 'teal';
});
const astrodogeawaken = face({ red: '#ec3c4c', gold: '#f8dc50' }, (x, v, ax, m, a, b, z) => {
  if (m === 'face' && min(line(x, v, 0, 0.3, 0, -0.1, 0.045), line(ax, v, 0, 0.26, 0.2, 0.27, 0.032), line(ax, v, 0.2, 0.27, 0.38, 0.2, 0.03), line(ax, v, 0, 0.08, 0.22, 0.09, 0.033), line(ax, v, 0, -0.13, 0.16, -0.12, 0.035), line(ax, v, 0.16, -0.12, 0.25, -0.04, 0.03), line(ax, v, 0.46, 0.26, 0.56, 0.36, 0.032)) < 0) return 'red';
  if (m === 'muzzle' && v < -0.58) return 'gold';
});

// Masks and pipes of the grinning cat.
const meoeden = face({ green: '#2c8a6c', dark: '#2c2c32' }, (x, u, ax, m) => {
  const v = m === 'mask' ? u - 0.08 : u;
  if (m === 'mask' && min(disc(ax - 0.34, v - 0.43, 0.17, 0.17), line(ax, v, 0.26, 0.4, 0.25, 0.16, 0.04), line(ax, v, 0.4, 0.4, 0.42, 0.2, 0.045), line(ax, v, 0.37, 0.5, 0.36, 0.7, 0.035), disc(ax - 0.7, v - 0.38, 0.09, 0.15), line(ax, v, 0.52, 0.5, 0.56, 0.26, 0.035)) < 0) return 'green';
  if (m === 'bowl') { const f = (x - 0.2 * v) * 8; if (f - floor(f) > 0.5) return 'dark'; }
  if (m === 'fur' && v < -0.55) return 'green';
});
const meofirefly = face({ pink: '#f844b0', blue: '#409ce8', sky: '#64c4e8', green: '#34c060', white: '#f8f0f4', red: '#f04c5c' }, (x, u, ax, m) => {
  const v = m === 'mask' || m === 'spot' ? u - 0.08 : u;
  if (m === 'mask') {
    const r = hypot(ax - 0.56, v - 0.36); if (r < 0.032) return 'white'; if (r < 0.085) return 'pink';
    if (disc(ax - 0.34, v - 0.2, 0.08, 0.06) < 0 || ax < 0.15 || (v > 0.62 && ax < 0.4)) return 'pink';
    if (v < 0.2 + 0.16 * ax) return 'blue';
  }
  if (m === 'spot' && disc((ax - 0.35) * 0.97 + (v - 0.41) * 0.2, (v - 0.41) * 0.97 - (ax - 0.35) * 0.2, 0.085, 0.055) < 0) return 'pink';
  if (m === 'claw' && x > 0) return 'sky';
  if (m === 'bowl') return x < 0.47 ? 'sky' : x < 0.55 ? 'green' : undefined;
  if (m === 'fur' && ax > 0.72 && v < 0) return 'red';
});
const meoemerald = face({ mint: '#7ce0d0', grey: '#a09cac' }, (x, v, ax, m) => {
  if (m === 'mask') {
    const f = (x * 0.92 - v * 0.5 + 0.05 * sin(v * 11)) / 0.4, k = floor(f + 0.5);
    if (abs(f - k) < 0.075) return k & 1 ? 'mint' : 'grey';
    if (hypot(ax - 0.6, v - 0.38) < 0.055) return 'mint';
  }
  if (m === 'fur' && ax > 0.62) return 'mint';
});

const unikornRise = (t) => max(0, min(1, t));

// --- P.Craft Studio: Limited Raffle: Tau. Flame has one amber brow, Picton one white one.
const tauflame = face({ amber: '#f0a828', coral: '#f07038' }, (x, v, ax, m) => {
  if (m === 'brow' || (m === 'body' && v > -0.3)) return x > 0 ? 'amber' : undefined;
  if (m === 'muzzle' && x > 0 && (v < -0.8 || x > 0.36)) return 'coral';
});
const taupicton = face({ white: '#f2f2f0' }, (x, v, ax, m) => {
  if ((m === 'brow' || m === 'body') && x > 0.1 && v > -0.4) return 'white';
  if (m === 'muzzle' && abs(x - 0.34 - 0.1 * sin(v * 9)) < 0.05) return 'white';
});

// --- Goldenstar Keycap: Unicoatl
const unicoatlchico = face({ blood: '#d83c2c', ink: '#2c282a' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (v < -0.38 && noise(x * 6.5, v * 6.5, 1, 4) > 0.62) return 'blood';
  if (stroke(ax, v, [0.5, -0.12, 0.44, -0.3], 0.05) < 0) return 'ink';
});
const unicoatltonatiuh = face({ ink: '#2c2826' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (stroke(ax, v, [0.36, 0.02, 0.32, -0.14, 0.38, -0.32, 0.48, -0.44], 0.02) < 0) return 'ink';
  for (let i = 0; i < 4; i++) if (line(ax, v, 0.27 + 0.02 * i, 0 - 0.13 * i, 0.41 + 0.02 * i, -0.02 - 0.13 * i, 0.016) < 0) return 'ink';
  if (min(disc(ax - 0.05, v - 0.06, 0.035, 0.06), disc(x, v - 0.17, 0.03, 0.05), disc(ax - 0.12, v - 0.18, 0.04, 0.025)) < 0) return 'ink';
});
const unicoatldualidad = face({ ink: '#36363e' }, (x, v, ax, m) => {
  if (m === 'hat' && ax > 0.4 && sin(ax * 22 + 3 * sin(v * 13)) > 0.45) return 'ink';
  if (m !== 'body') return;
  const p = ax - 0.27, q = v - 0.12;
  if (stroke(p, q, [-0.15, 0.1, 0.13, 0.1, 0.13, -0.09, -0.07, -0.09, -0.07, 0.02, 0.05, 0.02], 0.026) < 0) return 'ink';
  if (max(poly(x, v, [-0.52, -0.16, -0.24, 0.0, -0.3, -0.36, -0.44, -0.6, -0.56, -0.48]), 0.055 - abs(hypot(x + 0.42, v + 0.34) - 0.05)) < 0) return 'ink';
  if (stroke(x, v, [0.4, -0.1, 0.46, -0.26, 0.38, -0.42], 0.035) < 0) return 'ink';
});
const unicoatlmictlan = face({ violet: '#8040b8', pink: '#f04c88', lime: '#c4dc2c', sea: '#2cb4cc', gold: '#f49c2c' }, (x, v, ax, m) => {
  if (m === 'socket' && hypot(ax - 0.63, v) > 0.19) return 'pink';
  if (m !== 'body' && m !== 'seam') return;
  if (min(stroke(x, v, [0, 0.3, 0, -0.4], 0.045), stroke(ax, v, [0, 0.14, 0.18, 0.12, 0.22, 0.04], 0.038), stroke(ax, v, [0, 0.3, 0.11, 0.32], 0.034), stroke(ax, v, [0, -0.4, 0.12, -0.37], 0.034)) < 0) return 'violet';
  if (m === 'seam') return;
  if (disc((x - 0.27) + (v - 0.28) * 0.4, v - 0.28, 0.07, 0.04) < 0) return 'sea';
  if (disc(x + 0.2, v - 0.3, 0.045, 0.04) < 0) return 'gold';
  if (disc((x + 0.26) - (v + 0.14) * 0.5, v + 0.14, 0.035, 0.07) < 0) return 'pink';
  if (disc((x - 0.24) + (v + 0.14) * 0.5, v + 0.14, 0.035, 0.07) < 0) return 'lime';
});

// --- Goldenstar Keycap: Bailin
const bailincryo = face({ slate: '#3c6478' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'seam') return;
  if (min(disc(x, v - 0.36, 0.055, 0.1), disc((ax - 0.16) * 0.85 + (v - 0.31) * 0.5, (v - 0.31) * 0.85 - (ax - 0.16) * 0.5, 0.08, 0.036), disc(ax - 0.07, v - 0.16, 0.036, 0.045)) < 0) return 'slate';
});
const bailinjade = face({ gold: '#e8ac30', sea: '#34b4d8', plum: '#a050c4' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'seam') return;
  const r = hypot(x, v - 0.56);
  if (min(disc(x, v - 0.16, 0.04, 0.05), disc(ax - 0.2, v - 0.2, 0.032, 0.042)) < 0) return 'sea';
  if (min(disc(x, v - 0.16, 0.08, 0.09), disc(ax - 0.2, v - 0.2, 0.065, 0.075)) < 0 || r < 0.17 || abs(r - 0.33) < 0.022) return 'gold';
  if (r < 0.31) return sin(atan2(x, 0.56 - v) * 12) > 0 ? 'sea' : 'plum';
});
const bailinjinluan = face({ red: '#d42c24', gold: '#ecb42c', sky: '#44b8e4', ink: '#4c2c28' }, (x, v, ax, m) => {
  if (!['body', 'seam', 'muzzle'].includes(m)) return;
  const d = ax * 1.1 + abs(v - 0.27);
  if (d < 0.12) return 'sky';
  if (d < 0.18) return 'gold';
  if (v > 0.2 && abs(hypot(x, v - 0.56) - 0.3) < 0.06 - 0.06 * unikornRise((ax - 0.2) / 0.16)) return 'gold';
  if (disc(ax - 0.26, v - 0.13, 0.055, 0.05) < 0) return 'red';
  if (v < 0.12 && v > -0.62 && abs(ax - 0.07 - 0.05 * max(0, -v - 0.45)) < 0.045) return 'red';
  if (abs(disc(ax - 0.61, v, 0.2, 0.24)) < 0.026) return 'ink';
});

// --- Goldenstar Keycap: Unidemort
const unidemortVeins = (x, v, k, seed) => abs(noise(x * k, v * k, 1, seed) - 0.5);
const unidemortcracks = face({ crack: '#8c8488', stitch: '#4c4448', rust: '#9c5c48' }, (x, v, ax, m) => {
  if (m === 'seam' && v > -0.1) return 'stitch';
  if (m !== 'body' && m !== 'muzzle') return;
  if (disc(x + 0.36, v + 0.68, 0.13, 0.04) < 0) return 'rust';
  if (m === 'body' && unidemortVeins(x, v, 3.4, 5) < 0.022) return 'crack';
});
const unidemortash = face({ soot: '#2c272a' }, (x, v, ax, m) => {
  if (m === 'body' && noise(x * 7, v * 7, 1, 3) > 0.7 - 0.12 * unikornRise((v - 0.1) / 0.4)) return 'soot';
  if (m === 'muzzle' && v < -0.6 && noise(x * 7, v * 7, 1, 8) > 0.62) return 'soot';
});
const unidemortHead = (x, v, m, y, z) => m === 'snake' && x > 0.5 && v > 0.52 && (z - 0.6) * C - y * S > 0.42;
const unidemortdeath = face({ blood: '#d83c30', scar: '#2a262a', ember: '#ec4434' }, (x, v, ax, m, X, y, z) => {
  if (unidemortHead(x, v, m, y, z)) return 'ember';
  if ((m === 'body' || m === 'seam') && min(poly(x, v, [0, 0.34, 0.12, 0.26, 0.07, 0.17, 0.22, 0.12, 0.06, 0.06, 0.02, -0.1, -0.07, 0.05, -0.22, 0.06, -0.09, 0.16, -0.17, 0.26]), stroke(ax, v, [0.36, 0.18, 0.5, 0.3, 0.46, 0.14, 0.42, -0.12, 0.34, -0.26], 0.028)) < 0) return 'scar';
  if (['body', 'muzzle', 'hand', 'skull'].includes(m) && noise(x * 8, v * 8, 1, 6) > 0.74) return 'blood';
});
const unidemortavada = face({ spark: '#6cf048', venom: { c: '#54cc30', clear: 0.3 } }, (x, v, ax, m, X, y, z) => {
  if (unidemortHead(x, v, m, y, z)) return 'venom';
  if (m === 'snake' && min(abs(noise(x * 4.2, y * 4.2, z * 4.2, 2) - 0.5), abs(noise(x * 4.2, y * 4.2, z * 4.2, 12) - 0.5)) < 0.022) return 'spark';
  if (m === 'body' && v > 0.16 && unidemortVeins(x, v, 3, 9) < 0.03) return 'spark';
  if ((m === 'hand' || m === 'lapel') && unidemortVeins(x, v, 5, 4) < 0.025) return 'spark';
}, -9);

// --- Goldenstar Keycap: Nyxie
const nyxiemistletoe = { paints: { snow: '#f8f4f2' }, mark(x, y, z, m) { return m === 'body' && noise(x * 5, y * 5, z * 5, 7) > 0.7 ? 'snow' : undefined; } };
const nyxiegeisha = face({ tear: '#e03c24' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'eye' && m !== 'iris') return;
  if (min(poly(x, v, [-0.05, -0.34, 0.06, -0.34, 0.05, 0.06]), rect(ax - 0.42, v + 0.18, 0.035, 0.14)) < 0) return 'tear';
});

// Hornless: the paint on its hood, face and paws.
const hornlessSpecks = [[0.0, 0.78], [0.14, 0.84], [-0.13, 0.86], [0.28, 0.72], [-0.28, 0.73], [0.02, 0.92], [0.4, 0.92], [-0.4, 0.94], [0.72, 0.52], [-0.72, 0.52], [0.22, 0.97], [-0.22, 0.99], [0.84, 0.7], [-0.84, 0.7], [0.86, 0.36], [-0.86, 0.36], [0.92, 0.12], [-0.92, 0.12]];
const hornlessDot = (x, v, r) => { for (let i = 0; i < hornlessSpecks.length; i++) if (disc(x - hornlessSpecks[i][0], v - hornlessSpecks[i][1], r) < 0) return i; return -1; };
const hornlessStar = (ax, v, k, r, w) => { const p = ax - 0.57, q = v - 0.75; return hypot(p, q) - r - w * cos(atan2(q, p) * k); };

const hornlessgalarian = face({ blue: '#4a78c0', pale: '#f4eef4', rose: '#d8a8c8' }, (x, v, ax, m) => {
  if (m === 'orb') return abs(hornlessStar(ax, v, 5, 0.085, 0.03)) < 0.03 ? 'pale' : undefined;
  if (m === 'body') { const i = hornlessDot(x, v, 0.045); return i < 0 ? undefined : i % 4 === 3 ? 'rose' : 'blue'; }
  if (m === 'pad') { const p = ax - 0.8, q = v + 0.91; return abs(((hypot(p, q) * 14 - atan2(q, p) / 6.283) % 1 + 1) % 1 - 0.5) < 0.2 && hypot(p, q) < 0.1 ? 'pale' : undefined; }
});

const hornlessfluffy = face({ rose: '#ee7a98', sky: '#5cc4e4', red: '#d4263c', plum: '#8a4cc0', white: '#f6f4f2' }, (x, v, ax, m) => {
  if (m === 'body') { const i = hornlessDot(x, v, 0.05); return i < 0 ? undefined : ['rose', 'sky', 'red', 'plum'][i % 4]; }
  if (m === 'orb') return abs(disc(ax - 0.57, v - 0.75, 0.16, 0.15)) < 0.022 || disc(ax - 0.53, v - 0.79, 0.045) < 0 ? 'white' : undefined;
  if (m === 'toe') return ax > 0.9 ? 'sky' : ax > 0.8 ? 'plum' : ax > 0.7 ? 'plum' : 'red';
  if (m === 'face' && min(disc(ax - 0.7, v + 0.36, 0.035), disc(ax - 0.65, v + 0.36, 0.035), disc(ax - 0.675, v + 0.4, 0.035)) < 0) return 'red';
});

const hornlessmictlan = face({ ink: '#262428', plum: '#8c3cb4', rose: '#ec5aa0', gold: '#f4b828', teal: '#4ab8c0', orange: '#f08a3c', white: '#f6f4f2' }, (x, v, ax, m) => {
  if (m === 'orb') return hypot(ax - 0.57, v - 0.75) < 0.05 ? 'teal' : hornlessStar(ax, v, 6, 0.11, 0.025) > 0 ? 'plum' : undefined;
  if (m === 'body') { const i = hornlessDot(x, v, 0.04); return i < 0 ? undefined : ['teal', 'orange', 'rose', 'gold'][i % 4]; }
  if (m === 'pad') return hypot(ax - 0.8, v + 0.91) < 0.055 ? 'teal' : undefined;
  if (m !== 'face' && m !== 'muzzle' && m !== 'seam') return;
  // Sewn shut from cheek to cheek, a cross over the seam, petals under the chin and at the temples.
  const e = v + 0.24 + 0.32 * x * x, i = round(x / 0.15), s = x - i * 0.15;
  if (abs(e) < 0.03 || (abs(e) < 0.12 && abs(s) < 0.032 * (1 - abs(e) / 0.14) && ax < 0.74)) return 'ink';
  if (rect(x, v + 0.22, 0.04, 0.32) < 0 || rect(x, v + 0.02, 0.15, 0.045) < 0) return 'plum';
  const r = hypot(ax - 0.5, v + 0.86);
  if (r < 0.2) return 'gold';
  if (r < 0.29) return 'orange';
  if (r < 0.36) return 'teal';
  if (hypot(ax - 0.34, v - 0.04) < 0.07 || hypot(ax - 0.4, v - 0.12) < 0.08) return 'gold';
  for (let k = 0; k < 4; k++) if (hypot(ax - 0.4 - k * 0.1, v + 0.24 - k * 0.02 + 0.12 * (k - 1) * 0.3) < 0.035) return 'rose';
});

// Nethervore: raw patches in the hide, and what floats in the throat.
const nethervoreEyes = (x, v) => min(line(x + 0.17, v + 0.68, -0.055, -0.055, 0.055, 0.055, 0.022), line(x + 0.17, v + 0.68, -0.055, 0.055, 0.055, -0.055, 0.022), line(x - 0.17, v + 0.66, -0.055, -0.055, 0.055, 0.055, 0.022), line(x - 0.17, v + 0.66, -0.055, 0.055, 0.055, -0.055, 0.022));

const nethervoreog = face({ raw: '#e2462a', blue: '#4c5cb0', slate: '#5a6876' }, (x, v, ax, m, X, Y, Z) => {
  const q = noise(x * 5, v * 5, 1, 5);
  if (m === 'body') return q > 0.66 && v > 0.12 ? 'raw' : undefined;
  if (m === 'nose') return v > 0.36 && q < 0.42 ? 'slate' : undefined;
  if (m === 'fur') return noise(X * 6, Y * 6, Z * 6, 8) > 0.68 ? 'blue' : undefined;
}, -9);
const nethervoreabyss = face({ steel: '#b8b4b0' }, (x, v, ax, m) => (m === 'maw' && nethervoreEyes(x, v) < 0 ? 'steel' : undefined));
const nethervoreember = face({ ink: '#221c1c' }, (x, v, ax, m) => (m === 'maw' && (nethervoreEyes(x, v) < 0 || disc(x - 0.02, v + 0.82, 0.03, 0.05) < 0) ? 'ink' : undefined));

// Vessel: blood over the cloth, most of it from under the button.
const vesselblood = face({ blood: '#b4201e' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const w = x + 0.03 * sin(v * 20);
  if (v < 0 && v > -0.34 && min(abs(w - 0.42) - 0.03 - 0.1 * (v + 0.34) * 0.4, abs(w - 0.33) - 0.024 + 0.1 * max(0, -0.2 - v), abs(w - 0.51) - 0.024 + 0.2 * max(0, -0.14 - v)) < 0) return 'blood';
  const i = floor(x * 7), j = floor(v * 7), g = noise(i * 3.1, j * 7.3, 2, 11), h = noise(i * 5.7, j * 3.9, 1, 11);
  return hypot(x * 7 - i - 0.2 - 0.6 * h, v * 7 - j - 0.2 - 0.6 * g) < 0.9 * (g - 0.4) ? 'blood' : undefined;
});

// The porcelain machines: clouds, stripes and compass stars in blue and white.
const porcelainCloud = (p, q, k) => { const u = p / k, w = q / k, d = min(disc(u, w, 0.5, 0.3), disc(u - 0.6, w + 0.12, 0.4, 0.22), disc(u + 0.6, w + 0.1, 0.4, 0.22), disc(u + 0.05, w - 0.25, 0.32, 0.26)); return min(abs(d) - 0.12, hypot(u, w) - 0.14) * k; };
const porcelainStar = (p, q, r) => max(min(abs(p), abs(q)) - 0.36 * (r - hypot(p, q)), hypot(p, q) - r);
const unikornporcelain = face({ blue: '#2458b4', sky: '#6aa8e8', white: '#f2f3f6' }, (x, v, ax, m) => {
  if (m === 'mask') return min(porcelainCloud(ax - 0.46, v + 0.18, 0.13), porcelainCloud(x, v + 0.62, 0.1)) < 0 ? 'white' : undefined;
  if (m === 'hair' || m === 'curl') return sin((ax * 0.4 + v) * 30) > 0.5 ? 'sky' : undefined;
  if (m === 'mane' || m === 'plait') return sin(v * 44 - ax * 10) > 0.1 ? 'white' : undefined;
  if (m === 'ear') return abs(((v - 0.7) * 9) % 1 - 0.5) < 0.2 ? 'blue' : undefined;
  if (m === 'body') { const p = x - 0.02, q = v - 0.2, r = hypot(p, q); return abs(r - 0.15) < 0.022 || porcelainStar(p, q, 0.11) < 0 ? 'blue' : undefined; }
}, -9);
const unikorngravel = face({ ink: '#303034', pale: '#dededc' }, (x, v, ax, m) => {
  if (m === 'body' && v > -0.1) return abs(disc(x + 0.57, v - 0.17, 0.27, 0.27)) < 0.04 && x < -0.4 ? 'pale' : v < 0.46 ? 'ink' : undefined;
  if (m === 'mask' && ax > 0.6 && v > -0.3) return 'ink';
  if (m === 'inner') return v > 0.94 ? 'ink' : undefined;
  if (m === 'mane') return sin(v * 30) > 0.3 ? 'pale' : undefined;
}, -9);
const unikorncyber = face({ red: '#d83a48', ink: '#3a2a2c', teal: '#5cc0bc', lemon: '#f4e08c', mint: '#8cd0a0', pink: '#f0a0bc', white: '#f8f2ea' }, (x, v, ax, m) => {
  if (m === 'body') {
    if (stroke(x, v, [-0.2, -0.04, -0.12, 0.06, -0.16, 0.12, -0.04, 0.2, -0.08, 0.28], 0.016) < 0 || stroke(x, v, [-0.12, 0.06, 0.02, 0.05], 0.014) < 0) return 'ink';
    return poly(ax, v, [0.4, 0.04, 0.72, -0.06, 0.5, -0.12]) < 0 ? 'red' : undefined;
  }
  if (m === 'curl' && ax > 0.55) return ax > 0.8 ? 'lemon' : ax > 0.68 ? 'mint' : 'teal';
  if (m === 'belly') return ['red', 'lemon', 'mint'][floor(v * 14 + 60) % 3];
}, -9);
const nawaporcelain = face({ blue: '#2a58b8', sky: '#6aa8e8', white: '#f2f3f6' }, (x, v, ax, m, X, Y, Z) => {
  if (m === 'plate') return min(porcelainCloud(x - 0.22, v - 0.62, 0.17), porcelainCloud(x + 0.3, v - 0.6, 0.15), porcelainCloud(x, v + 0.05, 0.16), porcelainCloud(ax - 0.76, v - 0.2, 0.12), abs(hypot(x, v - 0.27) - 0.07) - 0.022) < 0 || (ax > 0.62 && v < 0.12 && abs(((ax - v) * 9) % 1 - 0.5) < 0.16) ? 'white' : undefined;
  if (m === 'pupil') return porcelainStar(ax - 0.31, v - 0.3, 0.125) < 0 ? undefined : 'white';
  if (m === 'horn') return v > 1.0 ? 'white' : undefined;
  if (m === 'lash') return abs(((ax + v) * 10) % 1 - 0.5) < 0.25 ? 'sky' : undefined;
  if (m === 'tag') return abs(((Z + Y * 0.5 + 2) * 9) % 1 - 0.5) < 0.24 ? 'sky' : undefined;
  if (m === 'disc') { const r = hypot(ax - 0.45, v + 0.52); return r > 0.35 && r < 0.385 && sin(atan2(v + 0.52, ax - 0.45) * 16) > 0 ? 'white' : undefined; }
  if (m === 'body' && Z > 0.1) return v < 0.02 && abs(((ax - 0.62) * 9) % 1 - 0.5) < 0.24 && ax > 0.72 ? 'blue' : undefined;
}, -9);
const nawagravel = face({ pale: '#cfcfcd', ink: '#2c2d31' }, (x, v, ax, m) => {
  if (m === 'plate') return disc(ax - 0.62, v - 0.3, 0.2, 0.8) > 0 && ax > 0.4 && ax < 0.9 && abs(disc(ax - 0.62, v - 0.3, 0.2, 0.8)) < 0.07 || rect(x, v - 0.17, 0.06, 0.025) < 0 || abs(disc(ax - 0.1, v - 0.66, 0.16, 0.3)) < 0.045 ? 'pale' : undefined;
  if (m === 'body' && v < -0.02) return ax > 0.78 && abs(((ax - 0.62) * 9) % 1 - 0.5) < 0.2 ? 'ink' : undefined;
});
const nawacyber = face({ magenta: '#e0287c', orange: '#f08040', lemon: '#f4e08c', mint: '#8cd8b0', red: '#d83a48', violet: '#8c70cc', ink: '#2a2430', lilac: '#a8a4dc', rose: '#ec94b4' }, (x, v, ax, m, X, Y, Z) => {
  if (m === 'body') { if (Z < 0.05 || v > 0.2) return; const r = rect(ax - 0.45, v + 0.5, 0.42, 0.42, 0.3); return r < 0.03 ? 'magenta' : r < 0.07 ? 'orange' : r < 0.11 ? 'lemon' : r < 0.17 ? 'mint' : undefined; }
  if (m === 'pupil') return v > 0.33 ? 'lilac' : v > 0.27 ? undefined : v > 0.22 ? 'mint' : 'violet';
  if (m === 'plate') {
    if (v < 0.0 && ax < 0.5) return min(disc(x, v + 0.09, 0.13, 0.14), disc(ax - 0.26, v - 0.01, 0.13, 0.12)) > 0 ? 'orange' : 'violet';
    if (poly(ax, v, [0.2, 0.5, 0.28, 0.62, 0.36, 0.48]) < 0 || abs(disc(x, v - 0.16, 0.07, 0.04)) < 0.018) return 'red';
    if (abs(rect(x + 0.62, v - 0.12, 0.1, 0.035)) < 0.015 || (x > 0.5 && v < 0.14 && abs(((x - v) * 9) % 1 - 0.5) < 0.12)) return 'ink';
    return v > 0.72 ? (ax > 0.4 ? 'lilac' : 'rose') : undefined;
  }
  if (m === 'wheel') return abs(ax - 0.45 + 0.4 * (v + 0.52)) < 0.045 ? 'orange' : undefined;
}, -9);

// --- Latrialum's resins. u and w run from -1 to 1 across the clear top and carry on down the sides.
const prismaticMatte = (paints) => Object.fromEntries(Object.entries(paints).map(([k, f]) => [k, typeof f === 'string' ? { c: f, matte: true } : { matte: true, ...f }]));
const prismaticSheet = (paints, draw, tall = false) => ({ paints: prismaticMatte(paints), mark(x, y, z, m) {
  if (z > (tall ? 1.08 : 0.97)) return draw(x / (tall ? 0.64 : 0.69), (y - 0.055) / (tall ? 0.68 : 0.71), m);
  const s = 1.05 + ((tall ? 1.14 : 1.03) - z) * 1.25, side = abs(x) > abs(y - 0.03);
  return side ? draw(x > 0 ? s : -s, y / 0.85, m) : draw(x / 0.85, y > 0 ? s : -s, m);
} });
const prismaticFog = (u, w, s) => noise(u + 7, w + 7, 1, s) * 0.6 + noise(u * 2.3 + 7, w * 2.3 + 7, 2, s + 3) * 0.28 + noise(u * 5 + 7, w * 5 + 7, 3, s + 5) * 0.12;
const prismaticVein = (u, w, k, s) => abs(2 * prismaticFog(u * k, w * k, s) - 1);
/** How deep a point lies in trails of points u, w, radius: 1 on the middle line, 0 at the edge. */
const prismaticTrails = (u, w, list) => {
  let best = -9;
  for (const p of list) for (let i = p.length > 3 ? 3 : 0; i < p.length; i += 3) {
    const j = max(0, i - 3), dx = p[i] - p[j], dy = p[i + 1] - p[j + 1], t = max(0, min(1, ((u - p[j]) * dx + (w - p[j + 1]) * dy) / (dx * dx + dy * dy + 1e-6)));
    best = max(best, 1 - hypot(u - p[j] - dx * t, w - p[j + 1] - dy * t) / (p[j + 2] + (p[i + 2] - p[j + 2]) * t));
  }
  return best;
};
const prismaticSmoke = (u, w, list, seed, amp) => prismaticTrails(u + amp * 2 * (prismaticFog(u * 2.4, w * 2.4, seed) - 0.5), w + amp * 2 * (prismaticFog(u * 2.4 + 9, w * 2.4, seed + 1) - 0.5), list);
/** Torn leaf along trails: k sets how small the pieces are, gate how few. */
const prismaticLeaf = (list, names, seed, k = 7, gate = 0.5) => (u, w) => {
  const d = prismaticTrails(u, w, list); if (d < -0.5) return;
  const n = noise(u * k + 50, w * k + 50, 1, seed) * 0.55 + noise(u * k * 2.2 + 50, w * k * 2.2 + 50, 2, seed + 1) * 0.45;
  if (n < gate - 0.12 * min(d, 0.6)) return;
  return names[floor(noise(floor(u * 21) * 5.3 + 90, floor(w * 21) * 3.7 + 90, 3, seed + 2) * 97) % names.length];
};
/** Loose crumbs, thickest in the middle of their trails. */
const prismaticDust = (list, names, seed, much = 0.6) => (u, w) => {
  const d = prismaticTrails(u, w, list); if (d < -0.7) return;
  const i = floor(u * 21), j = floor(w * 21), h = noise(i * 5.7 + 90, j * 3.9 + 90, 1, seed), g = noise(i * 3.1 + 90, j * 7.3 + 90, 2, seed);
  return h < 0.25 + much * 0.45 * (d + 0.7) ? names[floor(g * 197) % names.length] : undefined;
};
/** Pools of colour with a bright and a dark way of folding. */
const prismaticFolds = (list, ways, seed, amp = 0.14) => (u, w) => {
  for (let i = 0; i < list.length; i++) {
    const d = prismaticSmoke(u, w, list[i], seed + i * 7, amp); if (d < 0) continue;
    const r = prismaticVein(u, w, 3.2, seed + 3 + i); return ways[i][r < 0.13 ? 1 : r > 0.4 || d < 0.1 ? 2 : 0];
  }
};
/** The Flakes keys: layers of leaf over a top with thin veins in it. */
const prismaticTop = (paints, layers, k, seed, wide = 0.06, deep = 1) => prismaticSheet(paints, (u, w, m) => {
  for (const f of layers) { const hit = f(u, w); if (hit) return hit; }
  if (m !== 'top') return;
  const r = prismaticVein(u, w, k, seed); return r < wide ? 'veil' : r > deep ? 'deep' : undefined;
}, true);

// --- Latrialum: Flakes: Prismatic
const prismaticFoil = { silver: '#e4e8f4', blue: '#5c8cf0', violet: '#a484f0', green: '#6cdcc0', pink: '#f4a0b8', gold: '#f0c878', ink: '#23222e' };
const prismaticMix = ['silver', 'blue', 'ink', 'violet', 'green', 'silver', 'ink', 'pink'];
const prismaticluna = prismaticTop({ ...prismaticFoil, veil: '#d4d4d8' }, [prismaticLeaf([[-0.75, 0.75, 0.24, -0.2, 0.8, 0.26, 0.4, 0.55, 0.16], [-0.7, -0.75, 0.2, -0.15, -0.55, 0.24, 0.5, -0.25, 0.2]], prismaticMix, 3, 8, 0.5)], 1.8, 4);
const prismaticsubterfuge = prismaticTop({ ...prismaticFoil, veil: '#6c7676' }, [prismaticLeaf([[-0.1, 0.9, 0.42, 0.0, 0.45, 0.34, 0.0, -0.1, 0.14, 0.02, -0.4, 0.06]], ['pink', 'gold', 'silver', 'pink', 'green', 'gold'], 5, 11, 0.5)], 1.7, 6, 0.05);
const prismaticpetal = prismaticTop({ ...prismaticFoil, veil: '#f8dadc' }, [prismaticLeaf([[-0.2, 0.95, 0.14, -0.1, 0.6, 0.3, 0.45, 0.45, 0.24], [-0.2, 0.55, 0.14, -0.3, 0.0, 0.2, -0.5, -0.1, 0.16], [-0.2, -0.4, 0.2, 0.05, -0.6, 0.16], [0.45, -0.3, 0.12]], ['ink', 'silver', 'violet', 'ink', 'green', 'gold', 'blue'], 9, 9, 0.52)], 1.9, 8);
const prismaticglacial = prismaticTop({ ...prismaticFoil, sky: '#a8c4f4', veil: '#2c6890' }, [prismaticLeaf([[-0.1, 1.0, 0.24, -0.06, 0.45, 0.3, 0.05, 0.1, 0.26, -0.08, -0.55, 0.22]], ['silver', 'silver', 'sky', 'silver', 'violet'], 11, 9, 0.49)], 1.6, 12, 0.09);
const prismaticgloom = prismaticTop({ ...prismaticFoil, sky: '#a8b4f8', veil: '#8c94b8', deep: '#241a22' }, [prismaticLeaf([[0.05, 1.0, 0.18, 0.0, 0.6, 0.24, 0.0, 0.1, 0.36, -0.02, -0.65, 0.14]], ['silver', 'sky', 'blue', 'violet', 'green'], 13, 12, 0.52)], 1.4, 14, 0.07, 0.4);

// --- Latrialum: Flakes: Seraphic
const seraphicFoil = { black: '#170a18', wine: '#7c1c44', rose: '#f05c8c', spark: '#fcd0dc' };
const seraphicMix = ['black', 'black', 'wine', 'black', 'rose', 'black', 'spark'];
const seraphiciridium = prismaticTop({ ...seraphicFoil, veil: '#d870d0', deep: '#34187c' }, [prismaticLeaf([[0.85, 0.95, 0.3, 0.5, 0.6, 0.3, 0.1, 0.2, 0.26], [-0.85, -0.05, 0.12, -0.8, -0.4, 0.14], [0.75, 0.3, 0.14, 0.7, -0.4, 0.08]], seraphicMix, 21, 9, 0.5)], 1.9, 22, 0.1, 0.36);
const seraphicvoid = prismaticTop({ ...seraphicFoil, veil: '#3c64dc', deep: '#081458' }, [prismaticLeaf([[0.55, 0.85, 0.32, 0.25, 0.5, 0.26, 0.0, 0.2, 0.18], [-0.6, 0.2, 0.2, -0.75, -0.05, 0.18]], ['black', 'wine', 'rose', 'black', 'rose', 'wine', 'spark'], 23, 9, 0.49)], 1.7, 24, 0.09, 0.38);
const seraphicdolomite = prismaticTop({ ...seraphicFoil, veil: '#f47cdc', deep: '#a8188c' }, [prismaticLeaf([[-0.9, 0.2, 0.18, -0.3, 0.35, 0.2, 0.3, 0.32, 0.16], [0.75, 0.75, 0.2, 0.75, 0.35, 0.28, 0.65, 0.05, 0.12]], ['black', 'spark', 'black', 'wine', 'black', 'spark'], 25, 9, 0.5)], 2, 26, 0.09, 0.42);

// --- Latrialum: Flakes: Exalted
const exaltedFoil = { copper: '#d88860', dull: '#a8684c', dark: '#54342c', flash: '#f8ccb0' }, exaltedMix = ['copper', 'dull', 'copper', 'flash', 'copper', 'dark', 'dull'];
const exaltedluna = prismaticTop({ ...exaltedFoil, veil: '#c8ccd8', deep: '#4c505c' }, [prismaticLeaf([[-0.6, 0.95, 0.4, -0.45, 0.5, 0.42, -0.4, 0.15, 0.26], [0.5, 0.9, 0.24, 0.7, 0.45, 0.28, 0.6, 0.15, 0.16], [1.25, 0.6, 0.22, 1.35, 0.1, 0.24, 1.3, -0.25, 0.14], [-1.3, 0.6, 0.3, -1.4, 0.0, 0.3]], exaltedMix, 31, 5, 0.51)], 1.5, 32, 0.07, 0.34);
const exaltedvitriol = prismaticTop({ ...exaltedFoil, veil: '#6ca4b8', deep: '#143c54' }, [prismaticLeaf([[-0.7, 0.4, 0.3, 0.0, 0.3, 0.4, 0.6, 0.55, 0.36], [-0.3, 0.8, 0.24, 0.5, 0.85, 0.24], [-0.9, -0.7, 0.3, 0.1, -0.85, 0.24, 0.8, -0.7, 0.22], [1.2, 0.8, 0.26, 1.3, 0.0, 0.26, 1.35, -0.7, 0.24], [-0.4, -1.25, 0.2, 0.5, -1.35, 0.2]], exaltedMix, 33, 6, 0.55)], 1.6, 34, 0.06, 0.4);
const exaltedoxidation = prismaticTop({ ...exaltedFoil, veil: '#a4e8dc', deep: '#229084' }, [prismaticLeaf([[0.35, 0.95, 0.26, 0.3, 0.55, 0.34, 0.1, 0.15, 0.22], [-0.5, 0.5, 0.14, -0.4, 0.15, 0.14], [1.2, 0.6, 0.22, 1.25, -0.1, 0.24, 1.3, -0.7, 0.14], [-0.7, -1.2, 0.18, 0.2, -1.15, 0.2, 0.8, -1.3, 0.16], [0.1, -0.8, 0.12, 0.6, -0.75, 0.14], [-1.3, 0.2, 0.2, -1.4, -0.4, 0.2]], exaltedMix, 35, 6, 0.52)], 1.8, 36, 0.08, 0.42);
const exaltedsubterfuge = prismaticTop({ ...exaltedFoil, copper: '#e08c78', veil: '#4c566a', deep: '#0c0e14' }, [prismaticLeaf([[0.15, 0.95, 0.24, 0.15, 0.6, 0.3, 0.5, 0.35, 0.14], [0.0, 0.7, 0.2, -0.5, 0.35, 0.28, -0.75, 0.0, 0.16]], exaltedMix, 37, 9, 0.5)], 1.5, 38, 0.08, 0.42);

// --- Latrialum: Flakes: Alchemic (Gold/Silver)
const alchemicGold = { gold: '#e0b04c', rich: '#a87420', flash: '#fcecb0', shade: '#4c3410' }, alchemicSilver = { silver: '#dcdce8', lilac: '#a49cd8', grey: '#7c7c94', dusk: '#2c2a3c' };
const alchemicGolds = ['gold', 'rich', 'gold', 'flash', 'shade'], alchemicSilvers = ['silver', 'lilac', 'grey', 'silver', 'dusk'];
const alchemicspectral = prismaticSheet({ ...alchemicGold, ...alchemicSilver, veil: '#8cd4c8', teal: '#2f9c90', sea: '#54bcae', smoke: '#2a3036' }, (() => {
  const g = prismaticLeaf([[-0.2, 0.85, 0.24, 0.2, 0.45, 0.34, 0.7, 0.35, 0.2]], alchemicGolds, 41, 7, 0.47), s = prismaticLeaf([[-0.8, 0.6, 0.22, -0.4, 0.25, 0.3]], alchemicSilvers, 43, 7, 0.5);
  return (u, w) => { const hit = g(u, w) ?? s(u, w); if (hit) return hit; const f = prismaticFog(u * 1.3 + 3, w * 1.3, 45), t = 0.55 * u - 0.75 * w - 0.55 + 1.7 * (f - 0.5), r = prismaticVein(u, w, 2, 46); return t < -0.12 ? (r < 0.06 ? 'grey' : undefined) : t < 0.02 ? 'smoke' : r < 0.07 ? 'veil' : r > 0.35 ? 'teal' : 'sea'; };
})(), true);
const alchemicsubterfuge = prismaticTop({ ...alchemicGold, ...alchemicSilver, veil: '#4c5c74', deep: '#0c0e14' }, [prismaticLeaf([[0.75, 0.85, 0.22, 0.35, 0.45, 0.36, 0.3, 0.05, 0.24]], alchemicGolds, 47, 7, 0.47), prismaticLeaf([[-0.75, 0.8, 0.3, -0.5, 0.45, 0.3, -0.75, 0.1, 0.24]], ['lilac', 'grey', 'dusk', 'lilac', 'silver'], 49, 9, 0.5)], 1.6, 48, 0.07, 0.42);
const alchemicglacier = prismaticTop({ ...alchemicGold, ...alchemicSilver, veil: '#f2f2f0', deep: '#c4c4c2' }, [prismaticLeaf([[-0.55, 0.95, 0.2, -0.35, 0.6, 0.4, 0.15, 0.7, 0.28]], alchemicGolds, 51, 6, 0.44), prismaticLeaf([[0.6, 0.9, 0.3, 0.7, 0.5, 0.26, 0.85, 0.3, 0.14]], ['dusk', 'lilac', 'grey', 'silver'], 53, 8, 0.47)], 1.6, 52, 0.08, 0.44);
const alchemicbarroth = prismaticTop({ ...alchemicGold, ...alchemicSilver, veil: '#a89888', deep: '#4a3c34' }, [prismaticLeaf([[0.65, 0.95, 0.3, 0.55, 0.7, 0.26], [-0.1, 0.85, 0.2, 0.05, 0.4, 0.26]], alchemicGolds, 55, 7, 0.46), prismaticLeaf([[-0.55, 0.75, 0.2, -0.55, 0.3, 0.24], [0.15, 0.25, 0.16, 0.05, -0.25, 0.2], [0.65, 0.0, 0.1]], ['silver', 'lilac', 'silver', 'grey'], 57, 8, 0.47)], 1.9, 56, 0.1, 0.42);

// --- Latrialum: Flakes: Kaleidoscopic (Wild Flakes)
const kaleidoscopicwisp = prismaticTop({ berry: '#8c2c54', plum: '#5c2440', rust: '#d8785c', aqua: '#3cb4bc', veil: '#c4ecec' }, [prismaticLeaf([[-0.4, 0.9, 0.24, -0.1, 0.6, 0.34, 0.2, 0.35, 0.26], [-0.5, 0.3, 0.14, -0.55, -0.1, 0.16], [-0.35, -0.55, 0.16, 0.0, -0.75, 0.14], [0.55, 0.1, 0.12]], ['berry', 'berry', 'plum', 'rust', 'berry'], 61, 8, 0.52)], 1.8, 62, 0.08);
const kaleidoscopiclush = prismaticTop({ teal: '#1c9ca4', aqua: '#48c4c4', deepsea: '#107078', veil: '#f4c8be' }, [prismaticLeaf([[0.0, 1.0, 0.14, -0.02, 0.5, 0.2, 0.0, 0.0, 0.14], [-0.1, -0.1, 0.16, -0.1, -0.35, 0.16], [-0.6, -0.4, 0.18, -0.35, -0.7, 0.2]], ['teal', 'aqua', 'teal', 'deepsea'], 63, 8, 0.45)], 1.7, 64, 0.06);
const kaleidoscopiclilac = prismaticTop({ flame: '#f4704c', peach: '#f8b084', gold: '#d8c484', blue: '#3c64d8', rose: '#f07ca8', veil: '#9444d0', deep: '#4a1088' }, [prismaticLeaf([[0.75, 0.75, 0.24, 0.65, 0.4, 0.24]], ['flame', 'peach', 'flame', 'rose'], 65, 8, 0.52), prismaticLeaf([[-0.2, 0.9, 0.2, 0.1, 0.5, 0.26, 0.4, 0.0, 0.24], [-0.6, -0.4, 0.16, -0.1, -0.6, 0.2, 0.4, -0.5, 0.2]], ['blue', 'gold', 'rose', 'flame', 'blue'], 67, 10, 0.58)], 1.7, 66, 0.07, 0.42);
const kaleidoscopicarctic = prismaticTop({ blue: '#2f6cd8', cyan: '#2cb0dc', violet: '#7c6ce0', navy: '#243c94', veil: '#f6f6f4' }, [prismaticLeaf([[-0.15, 1.0, 0.16, -0.05, 0.4, 0.24, 0.0, -0.1, 0.22, -0.02, -0.9, 0.16], [0.3, 0.9, 0.08], [0.65, -0.1, 0.07], [0.3, -0.7, 0.07]], ['blue', 'cyan', 'violet', 'cyan', 'navy', 'blue'], 69, 8, 0.48)], 1.6, 68, 0.06);

// --- Latrialum: Flakes: Chimeric
const chimericFoil = { ...exaltedFoil, silver: '#e4e4f0', lilac: '#a8a4d8', dusk: '#1c2430' }, chimericSilver = ['silver', 'dusk', 'silver', 'lilac'], chimericCopper = ['copper', 'dull', 'flash', 'copper', 'dark'];
const chimericluna = prismaticTop({ ...chimericFoil, veil: '#c0bcc4', deep: '#5c5862' }, [prismaticLeaf([[0.45, 0.95, 0.3, 0.55, 0.6, 0.24], [0.55, 0.2, 0.14, 0.35, -0.2, 0.18], [0.8, 0.1, 0.12, 0.8, -0.25, 0.14], [-0.45, -0.85, 0.12]], chimericCopper, 71, 7, 0.47), prismaticLeaf([[-0.55, 0.75, 0.24, -0.35, 0.4, 0.38, -0.15, 0.0, 0.2]], chimericSilver, 73, 9, 0.5)], 1.7, 72, 0.08, 0.4);
const chimericvitriol = prismaticTop({ ...chimericFoil, veil: '#7ccce0', deep: '#123c48' }, [prismaticLeaf([[-0.75, -0.55, 0.24, -0.6, -0.9, 0.24], [0.7, 0.85, 0.14, 0.8, 0.3, 0.14], [-0.3, -0.8, 0.12]], chimericCopper, 75, 8, 0.47), prismaticLeaf([[0.45, 0.9, 0.24, 0.35, 0.4, 0.34, 0.25, -0.3, 0.28, 0.2, -0.7, 0.2]], ['dusk', 'dusk', 'silver', 'dusk', 'lilac'], 77, 8, 0.5)], 1.6, 76, 0.1, 0.4);
const chimericoxidation = prismaticTop({ ...chimericFoil, veil: '#9ce4c8', deep: '#1c8464' }, [prismaticLeaf([[0.5, 0.95, 0.26, 0.55, 0.6, 0.22], [-0.3, 0.5, 0.26, -0.55, 0.05, 0.28], [0.55, -0.25, 0.22, 0.8, -0.4, 0.16], [0.7, -1.25, 0.24, 1.25, -0.8, 0.16]], chimericCopper, 79, 7, 0.47), prismaticLeaf([[-0.65, 0.85, 0.28, -0.4, 0.6, 0.2], [0.1, 0.2, 0.2, 0.3, 0.0, 0.2], [-0.3, -0.5, 0.18, 0.2, -0.6, 0.2], [-0.2, -1.2, 0.2, 0.3, -1.15, 0.16]], chimericSilver, 81, 8, 0.5)], 1.7, 80, 0.07, 0.42);

// --- Latrialum: Melodic (Glitter)
const melodicBits = { teal: '#2c9ca0', aqua: '#70ccd0', wine: '#8c3450', rose: '#e89cb0', gold: '#d8bc84', sky: '#6c98dc' };
const melodicHex = (u, w, list) => { for (const [a, b, r, name] of list) { const p = abs(u - a), q = abs(w - b); if (max(p * 0.87 + q * 0.5, q) < r) return max(p * 0.87 + q * 0.5, q) < r * 0.55 && noise(u * 30 + 60, w * 30 + 60, 1, 4) > 0.6 ? 'glint' : name; } };
const melodicTop = (paints, hexes, dusts, k, seed) => prismaticSheet({ ...melodicBits, glint: '#f4f0f4', ...paints }, (u, w, m) => { const hit = melodicHex(u, w, hexes); if (hit) return hit; for (const f of dusts) { const d = f(u, w); if (d) return d; } if (m === 'glass' && prismaticVein(u, w, k, seed) < 0.06) return 'veil'; });
const melodicsprinkles = melodicTop({ veil: '#f4f2f0', berry: '#b85c78' }, [[0.02, 0.1, 0.07, 'teal'], [-0.35, -0.85, 0.09, 'sky'], [-0.18, -0.8, 0.07, 'teal'], [0.75, 0.9, 0.07, 'aqua'], [-0.7, 0.55, 0.05, 'aqua']], [prismaticDust([[-0.9, 0.7, 1.2, 0.9, 0.5, 1.2], [-0.8, -0.8, 1.0, 0.9, -0.9, 1.0], [-0.6, -1.4, 0.4, 0.4, -1.4, 0.4], [1.4, -0.4, 0.5]], ['berry', 'rose', 'teal', 'gold', 'berry', 'aqua', 'rose'], 83, -0.16)], 1.7, 82);
const melodicconfetti = melodicTop({ veil: '#f6f2ec' }, [[-0.05, -0.32, 0.13, 'teal'], [0.12, -0.62, 0.1, 'teal'], [0.45, 0.0, 0.08, 'aqua'], [-0.4, -0.3, 0.06, 'teal'], [0.35, 0.95, 0.06, 'aqua'], [0.4, -0.55, 0.08, 'teal']], [prismaticDust([[-0.5, -0.15, 0.24, 0.05, -0.45, 0.42, 0.5, -0.05, 0.36, 0.95, 0.3, 0.24], [0.4, 0.9, 0.2, 0.55, 0.5, 0.14]], ['wine', 'rose', 'teal', 'wine', 'gold', 'wine', 'aqua'], 85, 0.26)], 1.6, 84);
const melodicreverie = melodicTop({ veil: '#c4b0ec', deep: '#5a3c9c', blue: '#1c5cc8', cyan: '#2c98dc', pearl: '#d8c0e0', lime: '#6cd0a0' }, [[-0.42, 0.45, 0.16, 'pearl'], [-0.42, 0.12, 0.17, 'cyan'], [-0.42, -0.3, 0.17, 'blue'], [0.55, 0.2, 0.13, 'pearl'], [0.02, -0.55, 0.17, 'pearl'], [0.35, -0.35, 0.12, 'pearl'], [0.1, 0.85, 0.06, 'cyan'], [0.6, 0.65, 0.06, 'lime'], [0.35, -0.9, 0.05, 'cyan']], [prismaticDust([[-0.6, 0.3, 0.3, 0.6, 0.2, 0.3]], ['rose', 'gold', 'aqua'], 87, -0.1)], 1.5, 86);

// --- Latrialum: Cursed. Ink that has crept through the clear block.
const cursedposeidon = prismaticSheet({ blue: '#1a38b8', lit: '#4870e4', deep: '#0c1a6c', lace: '#d4e2f0', haze: '#7c94b4', ink: '#0c0f18', wisp: '#8c94a0' }, (() => {
  const blobs = prismaticFolds([[[-0.05, 0.32, 0.56]], [[-0.02, -0.52, 0.5]]], [['blue', 'lit', 'deep'], ['blue', 'lit', 'deep']], 91, 0.08), lace = prismaticFolds([[[-0.75, 0.8, 0.4, 0.0, 0.95, 0.2, 0.7, 0.75, 0.5], [0.8, 0.4, 0.2], [-0.8, -0.9, 0.36, 0.5, -0.95, 0.3, 0.75, -0.6, 0.44]]], [['lace', 'ink', 'haze']], 93, 0.3);
  return (u, w, m) => (m === 'glass' ? blobs(u, w) ?? lace(u, w) ?? 'ink' : prismaticVein(u, w, 1.8, 94) < 0.035 ? 'wisp' : undefined);
})());
const cursedmarauder = prismaticSheet({ ink: '#0c2450', blue: '#1c5c9c', navy: '#081430', haze: '#7cb0c4', veil: '#d8ecf0' }, (() => {
  const f = prismaticFolds([[[-0.8, 0.75, 0.3, -0.2, 0.75, 0.32, 0.3, 0.7, 0.2], [0.75, 0.6, 0.24, 0.6, 0.1, 0.42, 0.75, -0.5, 0.36], [0.2, -0.25, 0.26, 0.05, -0.65, 0.3], [-0.75, 0.15, 0.22, -0.7, -0.15, 0.14]]], [['ink', 'blue', 'navy']], 95, 0.34);
  return (u, w, m) => { if (m === 'glass') { const hit = f(u, w); if (hit) return hit; } const r = prismaticVein(u, w, 2, 96); return r < 0.07 ? 'veil' : r > 0.4 ? 'haze' : undefined; };
})());
const cursedvalley = prismaticSheet({ moss: '#124034', fern: '#2c7c5c', night: '#081c1a', lime: '#9cb43c', olive: '#5c7820', wood: '#1c2c24', field: '#727e4c' }, (() => {
  const f = prismaticFolds([[[0.85, 0.95, 0.4, 0.55, 0.45, 0.48, 0.75, -0.1, 0.36], [0.1, 0.5, 0.2, 0.2, 0.0, 0.18], [-0.75, -0.2, 0.26, -0.5, -0.65, 0.44, 0.0, -0.85, 0.28], [-0.7, -1.3, 0.5, 0.1, -1.6, 0.5]]], [['moss', 'fern', 'night']], 97, 0.3);
  return (u, w, m) => { const hit = (m === 'glass' || w < -1) && f(u, w); if (hit) return hit; if (m === 'glass') { const r = prismaticVein(u, w, 1.2, 98); return r < 0.12 ? 'lime' : r > 0.4 ? 'olive' : undefined; } return w < -1 ? (u + 0.4 * (prismaticFog(u, w, 90) - 0.5) > 0.1 && u < 0.9 ? 'field' : 'wood') : undefined; };
})());
const cursedmikrokosmos = prismaticSheet({ plum: '#5c2ca8', orchid: '#a468e8', dusk: '#2c1060', lilac: '#c49cf0', mauve: '#9464d8' }, (() => {
  const f = prismaticFolds([[[-0.95, 0.95, 0.24, 0.0, 1.0, 0.3, 0.95, 0.9, 0.4, 0.95, 0.2, 0.26, 0.98, -0.4, 0.16], [-0.98, 0.5, 0.14, -0.95, -0.5, 0.24, -0.8, -0.95, 0.24, 0.3, -1.0, 0.18, 0.9, -1.0, 0.14]]], [['plum', 'orchid', 'dusk']], 99, 0.24);
  return (u, w, m) => { if (m === 'glass') { const hit = f(u, w); if (hit) return hit; const r = prismaticVein(u, w, 1.1, 100); return r < 0.09 ? 'lilac' : r > 0.45 ? 'mauve' : undefined; } const r = prismaticVein(u * 2.2, w * 0.8, 1.5, 101); return r < 0.08 ? 'mauve' : r > 0.36 ? 'dusk' : undefined; };
})());

// --- Latrialum: Encapsulated: Meetup. Four mascots, and the resin round them.
const meetupSpots = (u, w, k, seed, much) => { const p = u * k + 40, q = w * k + 40, i = floor(p), j = floor(q); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const h = noise((i + a) * 5.7, (j + b) * 3.9, 1, seed), g = noise((i + a) * 3.1, (j + b) * 7.3, 2, seed); if (hypot(p - i - a - h, q - j - b - g) < much * max(0, noise((i + a) * 9.1, (j + b) * 2.7, 3, seed) - 0.3)) return true; } return false; };
const pugetOrca = [0.64, 0.37, 0.62, 0.53, 0.46, 0.67, 0.23, 0.75, -0.06, 0.74, -0.25, 0.68, -0.38, 0.77, -0.49, 0.73, -0.46, 0.57, -0.46, 0.46, -0.6, 0.3, -0.69, 0.1, -0.68, -0.1, -0.62, -0.25, -0.55, -0.41, -0.48, -0.57, -0.41, -0.48, -0.41, -0.3, -0.45, -0.12, -0.28, -0.08, -0.25, -0.13, -0.29, -0.24, -0.19, -0.29, -0.06, -0.18, 0.07, -0.05, 0.25, 0.03, 0.46, 0.15];
const meetuppuget = prismaticSheet({ black: '#16191a', white: '#f2f4f4', smoke: '#4c6c94', pale: '#90b0d0' }, (u, w, m) => {
  if (m === 'glass') {
    if (poly(u, w, pugetOrca) < 0) return min(disc(u - 0.15 - 0.2 * (w - 0.37), w - 0.37, 0.21, 0.14), poly(u, w, [0.17, 0.05, 0.27, 0.17, 0.58, 0.28, 0.46, 0.15]), poly(u, w, [-0.55, 0.03, -0.16, 0.0, -0.48, -0.1])) < 0 ? 'white' : 'black';
    const r = prismaticVein(u, w, 1.4, 111); return r < 0.07 ? 'smoke' : r > 0.44 ? 'pale' : undefined;
  }
});
const karlCloud = [-0.76, -0.16, -0.68, 0.03, -0.57, 0.23, -0.46, 0.44, -0.3, 0.59, -0.11, 0.65, 0.08, 0.58, 0.25, 0.44, 0.36, 0.31, 0.52, 0.18, 0.63, 0, 0.72, -0.15, 0.68, -0.26, 0.46, -0.27, 0.25, -0.32, -0.08, -0.31, -0.36, -0.25, -0.57, -0.27, -0.74, -0.25];
const meetupkarl = prismaticSheet({ fog: '#f4f8f8', rim: '#1c7c94', eye: '#1a1c20', red: '#a81c34', foam: '#a8dce4', deep: '#1c889c', wisp: '#80ccd8' }, (u, w, m) => {
  if (m === 'glass') {
    const d = poly(u, w, karlCloud);
    if (d < 0.02) {
      if (d > -0.045) return 'rim';
      if (min(hypot(u + 0.26, w - 0.17), hypot(u - 0.04, w - 0.17)) < 0.055) return 'eye';
      if (disc(u + 0.11, w - 0.05, 0.06, 0.045) < 0 || min(line(u, w, -0.03, 0.54, -0.03, 0.31, 0.022), line(u, w, 0.075, 0.54, 0.075, 0.31, 0.022), line(u, w, -0.03, 0.5, 0.075, 0.5, 0.02), line(u, w, -0.03, 0.39, 0.075, 0.39, 0.02), line(u, w, -0.03, 0.54, -0.16, 0.38, 0.018), line(u, w, 0.075, 0.54, 0.22, 0.26, 0.018)) < 0) return 'red';
      return 'fog';
    }
    if (meetupSpots(u, w, 4.5, 5, 0.9)) return 'foam';
    return prismaticVein(u, w, 1.8, 113) > 0.42 ? 'deep' : undefined;
  }
  return prismaticVein(u, w, 2.2, 114) < 0.05 ? 'wisp' : undefined;
});
const pezzaCrust = [-0.84, 0.41, -0.59, 0.61, -0.34, 0.72, -0.04, 0.76, 0.28, 0.72, 0.53, 0.62, 0.73, 0.46, 0.585, 0.27, 0.34, 0.42, 0.04, 0.48, -0.34, 0.39, -0.67, 0.22], pezzaSlice = [-0.67, 0.24, -0.34, 0.39, 0.04, 0.48, 0.34, 0.43, 0.585, 0.27, 0.57, -0.24, 0.48, -0.15, 0.46, -0.52, 0.35, -0.52, 0.33, -0.26, 0, -0.78];
const meetuppezza = prismaticSheet({ line: '#141214', crust: '#dcb488', cheese: '#e8b008', meat: '#dc4068', lip: '#d83c50', foam: '#ec8ca4', deep: '#a80c30' }, (u, w, m) => {
  if (m !== 'glass') return;
  const a = poly(u, w, pezzaCrust), b = poly(u, w, pezzaSlice);
  if (min(abs(a), abs(b)) < 0.038) return 'line';
  if (a < 0) return 'crust';
  if (b < 0) return min(hypot(u + 0.115, w - 0.015), hypot(u - 0.13, w - 0.025)) < 0.05 ? 'line' : disc(u - 0.01, w + 0.085, 0.055, 0.035) < 0 ? 'lip' : min(hypot(u + 0.26, w - 0.25) - 0.15, hypot(u - 0.37, w - 0.2) - 0.12, hypot(u + 0.02, w + 0.42) - 0.155) < 0 ? 'meat' : 'cheese';
  if (meetupSpots(u, w, 4.2, 9, 0.95)) return 'foam';
  return prismaticVein(u, w, 1.9, 115) > 0.42 ? 'deep' : undefined;
});
const hiveBands = [[0.82, 0.63, 0.1, 0.38], [0.575, 0.385, 0.48, 0.56], [0.33, 0.13, 0.6, 0.65], [0.085, -0.115, 0.68, 0.71], [-0.165, -0.37, 0.73, 0.76]];
const meetuphive = prismaticSheet({ honey: '#ecb818', ink: '#101828', foam: '#c8d4e0', blue: '#34588c', wisp: '#7c8898' }, (u, w, m) => {
  if (m === 'glass') {
    if (disc(u, w + 0.37, 0.1, 0.13) < 0) return 'ink';
    for (const [t, b, p, q] of hiveBands) if (w < t && w > b) { const k = (t - w) / (t - b); if (abs(u) < p + (q - p) * (p < 0.2 ? Math.sqrt(k) : k)) return 'honey'; }
    if (w < 0.68 && w > -0.3 && abs(u) < 0.7 - 0.25 * max(0, w)) return 'ink';
    if (meetupSpots(u, w, 5, 12, w < -0.4 ? 1.2 : 0.85)) return 'foam';
    return prismaticVein(u, w, 2.2, 117) < 0.09 ? 'blue' : undefined;
  }
  return prismaticVein(u, w, 1.9, 118) < 0.045 ? 'wisp' : undefined;
});

// --- Latrialum: Encapsulated: Command Seal
const commandseal = prismaticSheet({ vein: '#98142c', ember: '#58081a', night: '#280a48' }, (u, w, m) => { if (m !== 'glass') return; const r = prismaticVein(u, w, 1.7, 121), g = w + 0.8 * (prismaticFog(u * 1.5, w * 1.5, 122) - 0.5); return r < 0.04 ? 'vein' : g < -0.12 ? 'ember' : g < 0.2 ? 'night' : undefined; });
const commandsealfiery = prismaticSheet({ vein: '#7c1016', ember: '#3c080a', scar: '#cc4c48' }, (u, w, m) => { const r = prismaticVein(u * 1.2, w * 0.8, 2, 123); if (m === 'glass') return r < 0.07 ? 'vein' : r > 0.38 ? 'ember' : undefined; if (m === 'body') return u < -0.3 && r < 0.05 ? 'scar' : undefined; });
const commandsealgolden = prismaticSheet({ gold: '#dca82c', flash: '#fcdc70', smoke: '#1c241c' }, (() => { const f = prismaticDust([[0.2, 1.0, 0.36, 0.75, 0.8, 0.4, 0.9, 0.1, 0.24, 0.6, -0.8, 0.34], [-0.4, -0.8, 0.3], [-0.9, 0.4, 0.2]], ['gold', 'gold', 'flash'], 125, -0.12); return (u, w, m) => (m === 'glass' ? f(u, w) ?? (prismaticVein(u, w, 1.5, 126) > 0.4 ? 'smoke' : undefined) : undefined); })());

// --- Latrialum: Textured: Gawr
const gawrResin = (paints, seed, k, wide) => prismaticSheet(paints, (u, w, m) => { if (m !== 'glass') return; const r = prismaticVein(u, w, k, seed); return r < wide ? 'vein' : r > 0.42 ? 'deep' : undefined; });
const gawrmajorelle = gawrResin({ vein: '#b4d4ec', deep: '#4c84b8' }, 131, 1.8, 0.09), gawrxueyu = gawrResin({ vein: '#c83018', deep: '#4c0408' }, 133, 1.6, 0.07);
const gawra = prismaticSheet({ sea: { c: ['#6cb8bc', '#80c8ca'], mix: 'marble', scale: 2 }, tooth: '#f4f8f8', vein: '#98d4d4' }, (u, w, m) => {
  if (m === 'eye') return;
  if (m !== 'body') for (const [a, r] of [[-0.6, 0.12], [-0.2, 0.15], [0.24, 0.15], [0.59, 0.12]]) if (w < -0.26 && w > -0.26 - 1.7 * (r - abs(u - a))) return 'tooth';
  const r = prismaticVein(u, w, 1.7, 135); return m === 'body' ? undefined : r < 0.07 ? 'vein' : m === 'upper' || m === 'lower' ? 'sea' : undefined;
});

// --- Latrialum: Textured: Stained Glass. Panes traced from the caps: a colour and the points round it, with a lead line on every edge.
const leadedPanes = (cx, cy, kx, ky, list) => list.map(([name, ...p]) => [name, p.map((q, i) => (i % 2 ? (cy - q) / ky : (q - cx) / kx))]);
const leadedGlass = (u, w, panes, r) => { let hit; for (const [name, p] of panes) { const d = poly(u, w, p); if (abs(d) < r) return 'lead'; if (d < 0) hit = name; } return hit; };
const leadedVeins = (u, w, m) => { const r = prismaticVein(u, w, 1.6, 141); return m !== 'glass' ? undefined : r < 0.07 ? 'frost' : r > 0.4 ? 'cloud' : undefined; };
const mikuHair = leadedPanes(320, 340, 260, 290, [
  ['blue', 222, 200, 262, 170, 320, 158, 385, 170, 432, 200, 425, 246, 380, 230, 330, 226, 280, 230, 222, 246], ['aqua', 62, 235, 100, 205, 132, 198, 134, 312, 60, 322], ['blue', 134, 194, 186, 183, 150, 255, 136, 292], ['aqua', 216, 225, 218, 262, 188, 306, 172, 298],
  ['tie', 206, 166, 226, 174, 156, 312, 136, 302], ['tie', 432, 180, 452, 172, 504, 312, 484, 322], ['pale', 290, 236, 225, 262, 194, 330, 206, 380, 236, 418, 246, 340, 262, 280], ['azure', 318, 240, 390, 250, 432, 290, 440, 340, 402, 415, 398, 350, 370, 285],
  ['deep', 284, 250, 356, 340, 348, 432, 304, 416, 250, 350, 262, 290], ['pale', 326, 274, 380, 300, 402, 364, 362, 344], ['aqua', 436, 235, 442, 232, 468, 315, 450, 320, 432, 280], ['deep', 164, 312, 184, 320, 196, 385, 256, 492, 236, 502, 190, 455, 164, 385],
  ['deep', 476, 322, 456, 330, 436, 390, 400, 440, 360, 502, 392, 506, 450, 440, 474, 380], ['aqua', 470, 200, 530, 215, 510, 285], ['blue', 530, 230, 582, 236, 582, 322, 516, 312], ['teal', 520, 325, 582, 345, 582, 440], ['teal', 118, 325, 60, 345, 60, 430],
]);
const mikuTails = leadedPanes(0, 0, 1, -1, [['azure', 1.02, 0.36, 1.02, 0.05, 1.7, -0.3, 2.35, -0.5, 2.35, -0.1, 1.6, 0.2], ['pale', 1.02, 0.05, 1.02, -0.36, 2.35, -1.05, 2.35, -0.5, 1.7, -0.3]]);
const stainedmiku = prismaticSheet({ lead: '#14161e', blue: '#3c8cb4', azure: '#5ca8cc', deep: '#1c70b0', aqua: '#6cb4b0', pale: '#94c0b8', teal: '#1c8478', tie: '#8c1c58', frost: '#eef0f2', cloud: '#a4acb0' }, (u, w, m) => leadedGlass(abs(u) > 1.02 ? abs(u) : u, w, abs(u) > 1.02 ? mikuTails : mikuHair, 0.027) ?? leadedVeins(u, w, m));
const blossomHair = leadedPanes(905, 362, 214, 238, [
  ['rose', 788, 168, 818, 205, 842, 250, 796, 270, 780, 200], ['rose', 1012, 162, 1024, 200, 1010, 266, 955, 220], ['pink', 794, 304, 830, 246, 905, 212, 980, 232, 1024, 282, 1030, 345, 988, 290, 950, 262, 905, 250, 850, 272],
  ['rose', 788, 325, 815, 290, 880, 252, 870, 295, 835, 345, 795, 352], ['pink', 880, 262, 870, 330, 880, 358, 835, 372, 822, 358, 850, 310], ['rose', 905, 250, 882, 300, 890, 355, 910, 388, 942, 355, 957, 300, 938, 262], ['pink', 958, 268, 990, 310, 1022, 362, 985, 364, 955, 342, 960, 300],
  ['bow', 695, 310, 748, 318, 752, 355, 700, 358], ['bow', 688, 372, 752, 360, 757, 386, 694, 412], ['bow', 1060, 292, 1100, 286, 1112, 330, 1065, 332], ['bow', 1060, 338, 1118, 344, 1118, 374, 1064, 366], ['bud', 768, 260, 788, 264, 790, 300, 768, 300], ['bud', 1014, 240, 1042, 250, 1036, 286, 1014, 284],
  ['pink', 795, 400, 740, 445, 802, 448], ['rose', 804, 378, 846, 384, 874, 434, 822, 432], ['rose', 804, 445, 842, 445, 846, 490, 884, 536, 835, 532, 806, 480], ['rose', 978, 378, 1022, 384, 1010, 428, 956, 426], ['pink', 1030, 378, 1092, 428, 1022, 430], ['rose', 988, 435, 1032, 435, 1022, 492, 985, 532, 960, 526, 985, 490],
]);
const blossomLotus = leadedPanes(930, 487, 300, 153, [
  ['leaf', 903, 662, 985, 675, 1022, 715, 1012, 748, 960, 742, 912, 702], ['petal', 890, 692, 930, 720, 988, 780, 935, 780, 888, 732], ['petal', 868, 735, 925, 784, 866, 786], ['leaf', 662, 742, 780, 722, 858, 722, 846, 756, 760, 758], ['petal', 768, 764, 832, 754, 844, 788, 768, 790],
  ['leaf', 1040, 702, 1120, 692, 1196, 715, 1120, 742, 1078, 742], ['leaf', 1026, 776, 1050, 722, 1088, 714, 1062, 768],
]);
const blossomWaves = leadedPanes(0, 0, 1, -1, [['petal', 1.14, 0.8, 1.5, 0.55, 1.55, 0.1, 1.2, 0.34], ['leaf', 1.14, 0.28, 1.5, 0.02, 1.6, -0.5, 1.22, -0.12], ['petal', 1.18, -0.2, 1.65, -0.6, 1.55, -0.95, 1.24, -0.62]]);
const stainedBlossom = (paints, r) => prismaticSheet({ frost: '#f6f4f6', cloud: '#c8c4c8', gold: { c: '#d8ac24', flake: '#fcec94', density: 0.3 }, ...paints }, (u, w, m) => {
  if (m === 'glass' && min(hypot(u + 0.64, w - 0.126), hypot(u - 0.66, w - 0.185)) < 0.085) return 'gold';
  return leadedGlass(u, w, w < -1.02 ? blossomLotus : u > 1.02 ? blossomWaves : u > -1.02 ? blossomHair : [], r) ?? leadedVeins(u, w, m);
});
const stainedblossomdark = stainedBlossom({ lead: '#141a34', rose: '#c08c98', pink: '#d8a4ac', bow: '#3c90d0', bud: '#f4f4f4', leaf: '#58a4a4', petal: '#2c78a8' }, 0.027), stainedblossomlight = stainedBlossom({ lead: '#fdfbfd', rose: '#c01c84', pink: '#d8489c', bow: '#70ccd0', bud: '#f8e8d8', leaf: '#5cc4c0', petal: '#2c80dc' }, 0.012);
const iotaHair = leadedPanes(932, 366, 237, 274, [
  ['mauve', 865, 215, 935, 207, 935, 264, 800, 376, 752, 412, 788, 295, 826, 302, 866, 262], ['mauve', 935, 207, 1002, 215, 985, 246, 1008, 288, 1042, 248, 1082, 290, 1138, 462, 1070, 548, 1068, 380, 935, 265], ['mauve', 752, 420, 802, 550, 802, 614, 735, 614, 716, 592, 716, 480], ['shade', 802, 375, 824, 365, 835, 440, 860, 555, 862, 614, 804, 614, 802, 480],
  ['shade', 1042, 373, 1068, 380, 1060, 614, 1002, 614, 1028, 455], ['mauve', 1136, 465, 1146, 490, 1146, 602, 1130, 614, 1062, 614, 1070, 550], ['shade', 830, 352, 888, 308, 890, 438, 838, 425], ['mauve', 888, 308, 932, 278, 932, 440, 890, 438], ['shade', 932, 278, 976, 312, 972, 438, 932, 440], ['mauve', 976, 312, 1040, 370, 1030, 430, 972, 438],
  ['orchid', 840, 440, 868, 442, 868, 535, 848, 500], ['wine', 868, 442, 898, 444, 898, 564, 868, 535], ['orchid', 898, 444, 934, 446, 934, 584, 898, 564], ['cream', 934, 446, 1020, 444, 1016, 510, 988, 555, 934, 584],
  ['horn', 1045, 164, 1054, 185, 1042, 240, 1008, 288, 984, 246], ['horn', 700, 95, 772, 90, 832, 190, 845, 92, 864, 92, 864, 262, 826, 302, 696, 238, 696, 188, 772, 222, 742, 140],
]);
const iotaTwigs = [[-0.2, -0.9, -0.17, -1.12, -0.46, -1.28, -0.7, -1.55, -0.87, -1.55, -1.1, -1.43], [-0.85, -1.57, -0.8, -1.83, -0.52, -2.06]], iotaDigits = [[-0.38, -1.38, -0.2, -1.38, -0.2, -1.7, -0.38, -1.7, -0.38, -1.38, -0.2, -1.7], [-0.09, -1.38, 0.09, -1.38, 0.09, -1.7, -0.09, -1.7, -0.09, -1.38, 0.09, -1.7], [0.2, -1.38, 0.38, -1.38, 0.38, -1.52, 0.2, -1.6, 0.2, -1.7, 0.38, -1.7]];
const stainediota = prismaticSheet({ lead: '#121014', mauve: '#c4a8b0', shade: '#a08c94', orchid: '#8c2470', wine: '#5c0c14', cream: '#f4ecd4', horn: '#a01418', twig: '#c42848', frost: '#f2eeee', cloud: '#bcb8b8' }, (u, w, m) => {
  if (w < -0.88) { for (const p of iotaDigits) if (stroke(u, w, p, 0.03) < 0) return 'lead'; for (const p of iotaTwigs) if (stroke(u, w, p, 0.042) < 0) return 'twig'; }
  if (abs(u + 0.94) < 0.05 && abs(w - 0.14) < 0.15) return 'horn';
  return (abs(u) < 1.02 && w > -1 ? leadedGlass(u, w, iotaHair, 0.028) : undefined) ?? leadedVeins(u, w, m);
});

// --- Latrialum: Retired: AquariCaps. Bettas painted in clear water: where, which way, how big, then their fins as fans.
const aquariFish = (u, w, { at: [a, b, turn, k], fans, slim = 1 }) => {
  const c = cos(turn), s = sin(turn), p = ((u - a) * c + (w - b) * s) / k, q = ((w - b) * c - (u - a) * s) / k;
  if (hypot(p - 0.6, q - 0.03) < 0.035) return 'eye';
  if (min(disc(p - 0.18, q, 0.36, 0.115 * slim), disc(p - 0.54, q, 0.15, 0.09)) < 0) return p > 0.42 ? 'head' : noise(p * 16 + 40, q * 16 + 40, 1, 7) > 0.62 ? 'scale' : 'fish';
  for (const [x, y, dir, wide, R, main, streak, rim] of fans) {
    const r = hypot(p - x, q - y); if (r > R * 1.1) continue;
    let t = atan2(q - y, p - x) - dir; t -= 2 * PI * round(t / (2 * PI)); if (abs(t) > wide) continue;
    const edge = R * (0.95 + 0.04 * sin(t * 13) - 0.16 * (t / wide) ** 6); if (r > edge) continue;
    const ray = sin(t * 23 + 5 * noise(r * 5 + 20, t * 2 + 20, 1, 3)); return r > edge * 0.88 || (ray < -0.8 && r > R * 0.35) ? rim : ray > 0.45 && noise(r * 9 + 30, t * 5 + 30, 2, 5) > 0.42 ? streak : main;
  }
};
const aquariTank = (paints, fish, weeds, seed) => ({ paints: prismaticMatte({ eye: '#101014', weed: '#a4a030', stone: '#d8d0c4', pebble: '#8c8478', shine: '#dcecec', deep: '#7c9896', ...paints }), mark(x, y, z, m) {
  if (m !== 'water') return;
  const u = x / 0.9, w = y / 0.9, top = z > 0.66;
  if (top) { const hit = aquariFish(u, w, fish); if (hit) return hit; for (const p of weeds) if (stroke(u, w, p, 0.042) < 0) return 'weed'; }
  if (hypot(u - 0.66, w - 0.55) < 0.07 || hypot(u + 0.62, w - 0.2) < 0.055) return 'stone'; if (hypot(u + 0.45, w - 0.76) < 0.05 || hypot(u - 0.7, w + 0.35) < 0.05) return 'pebble';
  const r = abs(noise(x * 4 + 40, y * 4 + 40, z * 4 + 9, seed) + 0.4 * noise(x * 9 + 40, y * 9 + 40, z * 9 + 9, seed + 2) - 0.7), f = noise(x * 6 + 40, y * 6 + 40, z * 6 + 9, seed + 1);
  return r < 0.02 ? 'shine' : f < 0.27 ? 'deep' : undefined;
} });
const aquarioneset = ['blue', 'white', 'navy'], aquaribettaone = aquariTank({ fish: '#1c78bc', scale: '#a8d4e4', head: '#2c90cc', blue: '#1474b8', white: '#9cd0dc', navy: '#0c3470' },
  { at: [0.02, -0.1, 1.66, 1.22], fans: [[0.14, 0.05, 1.9, 0.95, 0.42, ...aquarioneset], [0.14, -0.05, -1.9, 0.95, 0.4, ...aquarioneset], [-0.02, 0, PI, 0.95, 0.72, ...aquarioneset]] }, [[-0.85, -0.25, -0.6, 0.0, -0.62, 0.3], [-0.6, 0.0, -0.42, -0.1], [-0.8, 0.3, -0.6, 0.1]], 5);
const aquaribettatwo = aquariTank({ fish: '#3ca0a4', scale: '#94d8d0', head: '#48a8b4', teal: '#2c8490', ice: '#88ccd0', navy: '#141c50', plum: '#5c3c8c' },
  { at: [0.2, 0.04, 0.1, 1.14], slim: 0.75, fans: [[-0.02, 0.0, 3.0, 1.2, 0.64, 'teal', 'ice', 'navy'], [0.22, 0.06, 1.6, 0.85, 0.5, 'plum', 'ice', 'navy'], [0.2, -0.06, -1.65, 0.85, 0.48, 'navy', 'plum', 'teal']] }, [[-0.85, 0.75, -0.4, 0.7, -0.1, 0.6], [-0.4, 0.7, -0.3, 0.45, -0.45, 0.3], [-0.85, -0.4, -0.5, -0.45, -0.2, -0.65], [-0.5, -0.45, -0.55, -0.75]], 9);
const aquarithreeset = ['red', 'gold', 'maroon'], aquaribettathree = aquariTank({ fish: '#d02434', scale: '#3c1020', head: '#ec6428', red: '#b81c30', gold: '#dcb890', maroon: '#4c0c24' },
  { at: [0.02, 0.1, -0.28, 1.22], fans: [[0.1, 0.04, 1.75, 0.95, 0.52, ...aquarithreeset], [0.14, -0.04, -1.7, 0.95, 0.48, ...aquarithreeset], [0.0, 0, PI, 1.15, 0.7, ...aquarithreeset]] }, [[-0.75, -0.3, -0.55, -0.5, -0.5, -0.85], [-0.55, -0.5, -0.3, -0.6, -0.2, -0.82], [-0.72, -0.62, -0.53, -0.62]], 13);
const aquarifourset = ['navy', 'pale', 'ink'], aquaribettafour = aquariTank({ fish: '#b8b8cc', scale: '#5c5080', head: '#c8ccd8', navy: '#34487c', pale: '#a8b8d0', ink: '#181c3c', plum: '#7c4c90', lilac: '#c094c4' },
  { at: [-0.02, -0.04, 1.35, 1.2], fans: [[0.1, 0.04, 1.9, 1.0, 0.5, 'plum', 'lilac', 'ink'], [0.14, -0.04, -1.85, 1.0, 0.48, ...aquarifourset], [-0.02, 0, PI, 1.1, 0.72, ...aquarifourset]] }, [[-0.85, 0.4, -0.65, 0.5, -0.6, 0.75], [-0.65, 0.5, -0.8, 0.65]], 17);
const aquaribettafive = aquariTank({ fish: '#d4cc3c', scale: '#f0e878', head: '#dcd854', lemon: '#d8cc30', cream: '#f0ec9c', teal: '#0c5450', forest: '#083c40' },
  { at: [0.08, 0.04, 0.95, 1.2], fans: [[0.08, 0.05, 2.1, 0.75, 0.44, 'teal', 'lemon', 'forest'], [-0.02, 0, 3.4, 0.95, 0.5, 'lemon', 'cream', 'lemon'], [-0.02, 0, 3.4, 0.95, 0.78, 'teal', 'lemon', 'forest'], [0.14, -0.05, -1.9, 0.7, 0.42, 'lemon', 'cream', 'lemon']] }, [[-0.4, 0.55, -0.2, 0.75, 0.1, 0.85], [-0.2, 0.75, -0.25, 0.9], [0.35, 0.6, 0.5, 0.75, 0.45, 0.9], [0.5, 0.75, 0.75, 0.55]], 21);

// --- Latrialum: Retired: Nightwalkers. Crackled silver on the mask, black in the cracks.
const nightbeastlord = { paints: { crack: '#16161a', plate: '#8c8c8e' }, mark(x, y, z, m) {
  if (m !== 'mask' && m !== 'eye') return;
  const p = x * 9 + 40, q = V(y, z) * 9 + 40, i = floor(p), j = floor(q); let a = 9, b = 9, k = 0;
  for (let s = -1; s < 2; s++) for (let t = -1; t < 2; t++) { const d = hypot(p - i - s - noise((i + s) * 5.7, (j + t) * 3.9, 1, 3), q - j - t - noise((i + s) * 3.1, (j + t) * 7.3, 2, 3)); if (d < a) { b = a; a = d; k = noise((i + s) * 7.7, (j + t) * 1.9, 3, 5); } else if (d < b) b = d; }
  return b - a < 0.2 || abs(x) < 0.02 ? 'crack' : k > 0.55 ? 'plate' : undefined;
} };

/** Marks on the block only, the figure in the window stays clean. */
const retrosquatchside = (draw) => (x, y, z, m) => (m === 'body' || m === 'rim' ? draw(x, y, z) : undefined);
const retrosquatchsquares = { paints: { sand: '#b89468' }, mark(x, y, z, m) { return m === 'hole' && (x > 0.08) === (y > 0.02) ? 'sand' : undefined; } };
const RETROSQUATCH_DOTS = [-0.5, 0.72, 0.09, -0.02, 0.78, 0.1, 0.36, 0.62, 0.08, -0.26, 0.4, 0.1, 0.2, 0.3, 0.12, 0.6, 0.26, 0.08, -0.7, 0.18, 0.09, 4.6, 0.8, 0.1, 5.1, 0.6, 0.12, 5.5, 0.3, 0.08, 4.7, 0.3, 0.14];
const retrosquatchdots = {
  paints: { white: '#ece8ea', grey: '#9c9ca4' },
  mark(x, y, z, m) {
    if (m !== 'body' || (y > 0 && y > abs(x))) return;
    const u = x > abs(y) ? y + 5 : x;
    for (let i = 0; i < RETROSQUATCH_DOTS.length; i += 3) if (hypot(u - RETROSQUATCH_DOTS[i], z - RETROSQUATCH_DOTS[i + 1]) < RETROSQUATCH_DOTS[i + 2]) return i % 2 ? 'grey' : 'white';
  },
};
const retrosquatchsplash = { paints: { pink: '#e85c84', green: '#7cd45c', sky: '#4c70d8' }, mark: retrosquatchside(speck(['pink', 'green', 'pink', 'sky'], 4.6, 0.32, 8)) };
const retrosquatchstars = speck(['white'], 6, 0.22, 5), retrosquatchholes = speck(['ink'], 4, 0.2, 9);
const retrosquatchorbit = {
  paints: { white: '#ece8ee', ink: '#2a2420', blue: '#2c8cd0', cuff: '#262428' },
  mark(x, y, z, m) {
    if (m === 'body') return retrosquatchstars(x, y, z);
    if (m === 'hole') return retrosquatchholes(x, y, z);
    if (m === 'figure' && disc(x + 0.36, y - 0.32, 0.07) < 0) return 'blue';
    return m === 'limb' && y < -0.2 && x < 0 ? 'cuff' : undefined;
  },
};

const RNGER_RINGS = [0.45, 0.2, 0.17, -0.15, 0.62, 0.13, -0.7, 0.35, 0.14, 0.15, 0.95, 0.1, 5, 0.3, 0.15, 5.35, 0.62, 0.19, 4.65, 0.55, 0.12, 5.6, 0.2, 0.13];
const rngerrings = {
  paints: { blue: '#1c84e0', ink: '#24242c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const right = x > abs(y) * 0.98, u = right ? y + 5 : x, w = z;
    if (!right && y > -0.45) return;
    for (let i = 0; i < RNGER_RINGS.length; i += 3) { const d = hypot(u - RNGER_RINGS[i], w - RNGER_RINGS[i + 1]) / RNGER_RINGS[i + 2]; if (d < 1) return d < 0.55 ? 'ink' : 'blue'; }
  },
};
const rngercheeks = face({ red: '#e04420' }, (x, v, ax, m) => (m === 'body' && disc(ax - 0.62, v + 0.5, 0.11, 0.13) < 0 ? 'red' : undefined));

const seraphwound = {
  paints: { red: '#c43c30', hole: '#17151a' },
  mark(x, y, z, m) {
    if (m !== 'skull' || y > 0.3) return;
    const v = (y + 0.08) * 0.607 + (z - 0.74) * 0.691, d = hypot(x - 0.02, v - 0.66), a = atan2(v - 0.66, x);
    if (d < 0.11) return 'hole';
    return d < 0.27 + 0.07 * sin(a * 5) + 0.05 * sin(a * 11) || line(x, v, 0.04, 0.5, 0.02, 0.26, 0.07 + 0.03 * sin(v * 30)) < 0 ? 'red' : undefined;
  },
};

/** A tilted trefoil on the front, goo running down from the edge, scorched finger tips. */
const fastquachwaste = {
  paints: { ink: '#1c1c20', goo: '#4cd054', rust: '#6c4428' },
  mark(x, y, z, m) {
    if (m === 'hand' && z < 0.9) return 'ink';
    if (m === 'face' && x > 0.3) return 'goo';
    if (m !== 'body') return;
    if (y < -0.7 && abs(y) > abs(x)) {
      const d = hypot(x - 0.04, z - 0.34), a = atan2(z - 0.34, x - 0.04) + PI / 2 + 0.1, s = a - (2 * PI / 3) * round(a / (2 * PI / 3));
      if (d < 0.07 || (d > 0.11 && d < 0.33 && abs(s) < 0.52)) return 'ink';
      if (z > 0.6 + 0.3 * sin(x * 11 + 1) * sin(x * 5) && abs(x) < 0.7) return 'goo';
    }
    return noise(x * 2.6, y * 2.6, z * 2.2, 12) > 0.66 ? 'rust' : undefined;
  },
};

/** Brickwork on the key, black hoops on the prison clothes. */
const fastquachbricks = {
  paints: { red: '#c04434', dark: '#8c3830', moss: '#7c8468', ink: '#1e1e22' },
  mark(x, y, z, m) {
    if (m === 'suit') return sin((y - 0.25 * x) * 21) > 0.15 ? 'ink' : undefined;
    if (m === 'face') return sin((y + 0.3 * x) * 24) > 0.25 ? 'ink' : undefined;
    if (m !== 'body') return;
    const u = (abs(x) > abs(y) ? y + 5 : x) / 0.4, w = z / 0.22, j = floor(w), i = u + (j & 1) * 0.5, f = i - floor(i), g = w - j;
    if (f < 0.16 || g < 0.24) return;
    const h = noise(floor(i) * 5.3, j * 3.7, 1, 7);
    return h > 0.62 ? 'moss' : h > 0.42 ? 'red' : 'dark';
  },
};

const warlockquarter = (x, v, at) => (x < 0) === (v < at);
const warlocksquares = {
  paints: { ink: '#332c2a' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'skull') return;
    if (m === 'face' || m === 'lip' || m === 'eye' || m === 'wound') return warlockquarter(x, v, 0.14) ? 'ink' : undefined;
    return warlockquarter(x, v, 0.0) ? undefined : 'ink';
  },
};
const warlockstar = face({ red: '#d02834' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'lip') return;
  return line(ax, v, 0, 0.16, 0.48, 0.2, 0.13 - 0.22 * ax) < 0 || line(x, v, 0, 0.78, 0, 0.18, 0.02 + 0.13 * (0.78 - v)) < 0 || (v < 0.1 && ax < 0.045 && v > -0.45) ? 'red' : undefined;
});
const warlockrot = {
  paints: { red: '#d0303c', bone: '#8c70a0' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'arm') return noise(x * 3, v * 5, 1, 21) > 0.47 ? 'red' : undefined;
    if (m === 'robe') return sin(v * 26 + 2 * x) > 0.35 ? 'red' : undefined;
    if (m === 'lip') return 'red';
    if (m !== 'face') return;
    const ax = abs(x);
    if (disc(ax - 0.3, v - 0.12, 0.17, 0.08) < 0 || line(ax, v, 0.05, 0.56, 0.36, 0.5, 0.05) < 0 || disc(ax - 0.1, v + 0.36, 0.045, 0.1) < 0 || line(x, v, 0, 0.42, 0, 0.26, 0.04) < 0 || disc(ax - 0.32, v + 0.3, 0.06, 0.1) < 0) return 'red';
    return noise(x * 6, v * 6, 1, 4) > 0.62 ? 'bone' : undefined;
  },
};

const jesterbellestar = face({ red: '#cc2430' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'lip') return;
  if (m === 'lip') return 'red';
  return line(ax, v, 0, 0.14, 0.44, 0.17, 0.1 - 0.18 * ax) < 0 || line(x, v, 0, 0.78, 0, 0.1, 0.045) < 0 || line(x, v, 0, 0.1, 0, -0.4, 0.1 + 0.13 * (v - 0.1)) < 0 ? 'red' : undefined;
});
const jesterbellerot = {
  paints: { red: '#d83038', ink: '#3c342e', plum: '#3c2c40' },
  mark(x, y, z, m) {
    const v = V(y, z), ax = abs(x);
    if (m === 'body') return noise(x * 4, y * 3, z * 4, 8) > 0.6 ? 'ink' : undefined;
    if (m === 'lip') return v > -0.06 ? 'red' : 'plum';
    if (m !== 'face') return;
    if (disc(x, v - 0.62, 0.12, 0.2) < 0 || disc(x + 0.34, v - 0.56, 0.08) < 0 || poly(ax, v, [0.5, 0.26, 0.5, -0.04, 0.32, -0.12, 0.2, 0.06, 0.3, 0.2]) < 0 || disc(x, v - 0.2, 0.05, 0.16) < 0 || disc(x, v + 0.38, 0.12, 0.08) < 0 || disc(x, v - 0.06, 0.12, 0.05) < 0) return 'red';
    return v < 0.02 ? 'plum' : undefined;
  },
};
const jesterbellesquares = {
  paints: { ink: '#2c2826' },
  mark(x, y, z, m) { const v = V(y, z), on = warlockquarter(x, v, 0.12); return (m === 'body' || m === 'hood' ? !on : on) ? 'ink' : undefined; },
};

export const ART25 = {
  luckypiggy, donutpiggy, dottiepiggy, hoodpiggy, milkshakepiggy, cerealcoral, marshmallowcoral, thugox, goldieox, collarox,
  spartacusox, emeraldstream, caribbeanisland, orchidcanyon, jetblackbun, wintersoldierbun, jellypunda, cassiopeialeaf,
  oldrealmcliff, oldrealmvalley, oldrealmlake, legendaryisles, jackobrain, ancientflame1, ancientflame2, ancientflame3, jellylike,
  jellyunlike, winstonnimbus, popsibismyth, popsizero, trichromiacinder, trichromiamossy, trichromiavision, trichromiamary,
  keybookeymcfly, keybookeyspinal, chaospalm, chaosduck, chaossushi, chaosegg, vrulcrown, vrulspeckle, murvflower, murvtoad,
  murvtears, winston2lip, oofvanafangs, oofvanascar, littlefootsplit, littlefootclown, bitheartcracks, icedzleaf, icedzkabuki,
  icedzlotus, cripkeepergore, cripkeepergems, arunamoon, arunajade, arunaruby, arunaamber, arunaash, lionbrunorings, lionbrunolids,
  lionbrunodusk, lionbrunoflames, messengerdots, messengerpale, messengersun, messengerstar, nproutside, nprfuel, tribalmictlan,
  tribalawaken, triballazurite, tribe1ash, tribe1moon, urbanstripes, urbanflame, urbanflower, urbanheart, urbancrosses, tribemoon,
  parasitenight, lancelotkan, lancelotmetro, lancelotterror, mewmecha, mewdracula, mewfrost, astromictlan, astroindigo, astrokitsune,
  lioneleuler, lionellionel, lionelawaken, astrodogeeuler, astrodogemictlan, astrodogeawaken, meoeden, meofirefly, meoemerald,
  tauflame, taupicton, unicoatlchico, unicoatltonatiuh, unicoatldualidad, unicoatlmictlan, bailincryo, bailinjade, bailinjinluan,
  unidemortcracks, unidemortash, unidemortdeath, unidemortavada, nyxiemistletoe, nyxiegeisha, hornlessgalarian, hornlessfluffy,
  hornlessmictlan, nethervoreog, nethervoreabyss, nethervoreember, vesselblood, unikornporcelain, unikorngravel, unikorncyber,
  nawaporcelain, nawagravel, nawacyber, prismaticluna, prismaticsubterfuge, prismaticpetal, prismaticglacial, prismaticgloom,
  seraphiciridium, seraphicvoid, seraphicdolomite, aquaribettaone, aquaribettatwo, aquaribettathree, aquaribettafour,
  aquaribettafive, exaltedluna, exaltedvitriol, exaltedoxidation, exaltedsubterfuge, alchemicspectral, alchemicsubterfuge,
  alchemicglacier, alchemicbarroth, kaleidoscopicwisp, kaleidoscopiclush, kaleidoscopiclilac, kaleidoscopicarctic, meetuppuget,
  meetupkarl, meetuppezza, meetuphive, cursedposeidon, cursedmarauder, cursedvalley, cursedmikrokosmos, stainedmiku,
  stainedblossomdark, stainedblossomlight, stainediota, chimericluna, chimericvitriol, chimericoxidation, melodicsprinkles,
  melodicconfetti, melodicreverie, commandseal, commandsealfiery, commandsealgolden, gawrmajorelle, gawrxueyu, gawra, nightbeastlord,
  retrosquatchsquares, retrosquatchdots, retrosquatchsplash, retrosquatchorbit, rngerrings, rngercheeks, seraphwound, fastquachwaste,
  fastquachbricks, warlocksquares, warlockstar, warlockrot, jesterbellestar, jesterbellerot, jesterbellesquares,
};
