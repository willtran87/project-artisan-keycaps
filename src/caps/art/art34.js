// Painted artwork for the sculpts in models66.js and models67.js. Same format as art.js,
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

// Splashes of blood on the jester's skull.
const jesterblood = face({ blood: '#c81c30' }, (x, v, ax, m) => {
  if (m !== 'skull') return;
  if (min(disc(x - 0.44 - 0.4 * (v + 0.07), v + 0.07, 0.08, 0.045), disc(x + 0.17, v + 0.25, 0.05, 0.06), disc(x + 0.02, v - 0.24, 0.035), disc(x - 0.6, v - 0.06, 0.035)) < 0) return 'blood';
});

// White blossoms printed on the snake's purple cushion.
const yearsnakeBlooms = [0.62, -0.62, 0.86, -0.2, -0.86, 0.3, 0.5, 0.86, -0.4, 0.84, 0.28, -0.86, -0.86, -0.44];
const yearsnakepetals = { paints: { petal: '#f0e4f0' }, mark(x, y, z, m) {
  if (m !== 'cloth' || z < 0.3) return;
  for (let i = 0; i < yearsnakeBlooms.length; i += 2) {
    const p = x - yearsnakeBlooms[i], q = y - yearsnakeBlooms[i + 1], r = hypot(p, q);
    if (r < 0.13 && r > 0.03 && r < 0.09 + 0.05 * cos(atan2(q, p) * 5)) return 'petal';
  }
} };

// Pale grey spots scattered over the suit.
const pepperspots = { paints: { spot: '#b4bac8' }, mark(x, y, z, m) { return m === 'body' && speck(['spot'], 3.6, 0.34, 5)(x, y, z) ? 'spot' : undefined; } };

// Green down the right side, stepping in towards the front.
const slimersplit = { paints: { green: { c: ['#58b437', '#86d162'], mix: 'marble', clear: 0.25 } }, mark(x, y, z, m) { return m === 'body' && x > (y > 0.02 ? 0.14 : -0.14) + 0.12 * (noise(x * 3, y * 3, z * 3, 4) - 0.5) ? 'green' : undefined; } };

// Suited Up Blanks: camouflage poured over the key, running down its sides.
const awolTop = [[0.18, -0.36, 0.34, 0.17], [-0.5, -0.24, 0.17, 0.2], [-0.12, 0.2, 0.26, 0.09], [0.34, 0.54, 0.2, 0.1], [-0.2, 0.52, 0.16, 0.07], [-0.36, 0.06, 0.12, 0.06]];
const awolRuns = [[[-0.62, 0.16, 0.34], [-0.2, 0.2, 0.62], [0.2, 0.1, 0.3]], [[-0.34, 0.1, 0.85], [0.14, 0.09, 0.2], [0.5, 0.2, 0.7]]], awolNavy = [[[-0.9, 0.2, 0.36], [0.02, 0.1, 0.62], [0.5, 0.2, 0.2]], [[-0.7, 0.13, 0.4], [-0.02, 0.12, 0.3], [0.84, 0.12, 0.5]]];
const awolcamo = { paints: { navy: '#20245e', slate: '#6d6880', olive: '#aeab3a' }, mark(x, y, z) {
  const j = noise(x * 5, y * 5, z * 5, 4) - 0.5;
  if (z > 0.86) {
    if (disc(x - 0.2, y + 0.37, 0.14, 0.075) + 0.06 * j < 0) return 'slate';
    for (const [a, b, c, d] of awolTop) if (disc(x - a, y - b, c, d) + 0.16 * j < 0) return 'navy';
    return x + 0.25 * y + 0.5 * j > 0.42 ? 'slate' : undefined;
  }
  const side = abs(x) > abs(y) ? 1 : 0, u = (side ? y : x) + 0.1 * j, w = 0.9 - z;
  for (const [c, h, l] of awolRuns[side]) if (w < l - 0.5 * max(0, abs(u - c) - h * 0.6) && abs(u - c) < h) return 'olive';
  for (const [c, h, l] of awolNavy[side]) if (w > l - 0.3 * j && abs(u - c) < h + 0.08 * w) return 'navy';
  return w < 0.08 + 0.2 * j ? 'olive' : 'slate';
} };

// Jeans: yellow flicked over the pocket, a red blot on the waistband, a yellow edge at the foot.
const jeanssplash = { paints: { yellow: '#d8c437', red: '#d8405c' }, mark(x, y, z, m) {
  const j = noise(x * 9, y * 9, z * 9, 3) - 0.5;
  if (z > 0.7) {
    if (disc(x - 0.02, y - 0.62, 0.13, 0.1) + 0.1 * j < 0 && m !== 'loop') return 'red';
    if (disc(x + 0.44, y + 0.16, 0.14, 0.09) + 0.08 * j < 0) return 'yellow';
    const p = x + 0.44, q = y + 0.16, a = atan2(q, p), r = hypot(p, q);
    if (r < 0.56 + 0.2 * j && abs(a - 0.1) < 0.6 && sin(a * 17) > 0.45 + 0.6 * r) return 'yellow';
    return;
  }
  if (y < -0.5 && z < 0.12 + 0.3 * j - 0.16 * x && x < 0.3 && x > -0.96) return 'yellow';
} };

// CAPZ: what is painted on the front of the cap.
const banditOne = (x, v) => min(stroke(x, v, [-0.17, 0.7, 0.03, 0.82, 0.0, 0.47], 0.05), line(x, v, -0.16, 0.46, 0.16, 0.46, 0.05));
const banditone = face({ white: '#f4f2f4' }, (x, v, ax, m) => (m === 'hat' && banditOne(x, v) < 0 ? 'white' : undefined));
const banditNyc = write([['NY', -0.46, 0.66, 0.19, 0.15, 0]]);
const banditnyc = face({ white: '#f4f2f4' }, (x, v, ax, m) => {
  if (m !== 'hat') return;
  const w = v + 0.2 * x * x, r = hypot((x - 0.34) * 0.95, w - 0.67);
  return banditNyc(x, w) || (abs(r - 0.13) < 0.038 && x < 0.4) || disc(x + 0.19, w - 0.54, 0.035) < 0 || disc(x - 0.1, w - 0.54, 0.035) < 0 ? 'white' : undefined;
});
const banditsplat = face({ lime: '#a4ec28', pale: '#c4cdb0' }, (x, v, ax, m) => {
  if (m !== 'hat') return;
  const p = x + 0.02, q = v - 0.68, a = atan2(q, p), r = hypot(p * 0.72, q);
  if (r < 0.15 + 0.05 * sin(a * 5 + 1) + 0.035 * sin(a * 9)) return disc(p - 0.04, q - 0.02, 0.13, 0.06) < 0 || disc(p + 0.12, q + 0.1, 0.05) < 0 ? 'pale' : 'lime';
  if (disc(p + 0.34, q + 0.06, 0.045, 0.035) < 0 || disc(p - 0.34, q + 0.1, 0.04, 0.03) < 0 || disc(p + 0.27, q + 0.16, 0.035) < 0) return 'lime';
});

// Prism Iris: the colors of the rainbow.
const weatherbow = { paints: { red: '#d8241c', orange: '#f0781c', yellow: '#f4c02c', blue: '#2c78c4', violet: '#40289c' }, mark(x, y, z, m) {
  return m === 'bow' ? ['violet', 'blue', 'yellow', 'orange', 'red'][min(4, max(0, floor((hypot(x + 0.06, y - 0.12) - 0.19) / 0.077)))] : undefined;
} };

// Gnarl: every scrap of the shelf mixed into one pour.
const gnarlflu = { paints: { pink: '#d8308c', fire: '#f05c28', lime: '#dcdc58', green: '#1c7a48', silver: '#a49eac', teal: '#62a4b8', pale: '#eeeaa8', plum: '#5c4668' }, mark(x, y, z, m) {
  const j = noise(x * 2.6, y * 2.6, z * 2.6, 6), g = noise(x * 6, y * 6, z * 6, 9);
  if (m === 'eye') return g > 0.74 ? 'pink' : undefined;
  if (m === 'tooth') return y < -0.45 - 0.4 * j ? 'pale' : undefined;
  if (m === 'maw') return j > 0.5 ? 'plum' : 'silver';
  if (g > 0.72) return 'green';
  if (hypot(x + 0.34, y + 0.34) < 0.32 + 0.24 * (g - 0.5) || hypot(x + 0.3, y - 0.8) < 0.2) return 'fire';
  if (hypot(x + 0.66, y + 0.2) < 0.5 + 0.4 * (j - 0.5)) return 'pink';
  if (hypot(x - 0.1, y - 0.5) < 0.36 + 0.3 * (j - 0.5)) return g > 0.45 ? 'silver' : 'pink';
  if (z < 0.75) return j > 0.62 ? 'teal' : j > 0.54 ? 'silver' : j < 0.4 ? 'lime' : undefined;
} };

// Khan: white war paint, and the rings and horns shaded by hand.
const khanbars = face({ white: '#f2f0ee', red: '#ee5a34' }, (x, v, ax, m) => {
  if (m === 'ring') return sin(atan2(v + 0.44, ax - 0.84) * 3 + (x > 0 ? 1 : 0)) > 0.1 ? 'red' : undefined;
  if (m === 'body' && (line(ax, v, 0.46, 0.6, 0.42, 0.46, 0.05) < 0 || line(ax, v, 0.4, -0.12, 0.37, -0.3, 0.04) < 0 || line(ax, v, 0.54, -0.06, 0.51, -0.22, 0.04) < 0)) return 'white';
}, -9);
const khandrops = face({ white: '#f2f0ee', red: '#dc2c34', yellow: '#f6c838', cream: '#f8e4a4' }, (x, v, ax, m, a, b, c) => {
  const j = 0.12 * (noise(a * 9, b * 9, c * 9, 7) - 0.5);
  if (m === 'ring') return v > -0.36 + j ? 'yellow' : v < -0.52 + j ? 'red' : undefined;
  if (m === 'horn') return v < 0.12 + j ? 'yellow' : v < 0.3 + j ? 'cream' : undefined;
  if (m === 'body' && (line(ax, v, 0.46, 0.58, 0.38, 0.48, 0.055) < 0 || min(disc(ax - 0.45, v + 0.07, 0.085, 0.06), line(ax, v, 0.45, -0.1, 0.43, -0.27, 0.035)) < 0)) return 'white';
}, -9);

// Mecha Dra: thorns painted on the chest, red bands round the elbows.
const mechathorns = { paints: { leaf: '#5cc47c', red: '#c42c28' }, mark(X, Y, Z, m) {
  const x = X / 0.94, z = Z / 0.94;
  if (m === 'plate') { const g = abs(x) * 0.8 + z * 0.5, k = g * 4.2 - floor(g * 4.2); return abs(z * 0.9 - abs(x) * 0.75 - 0.12) < 0.1 * k ? 'leaf' : undefined; }
  if (m === 'frame' && abs(x) > 0.7) return abs(z - 0.74) > 0.085 ? 'red' : undefined;
} };

/** Goob, one-off paint: pale spots over the brow, or hearts by the eyes. */
const goobspecspots = face({ dot: '#f2f8fc' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  return min(disc(x + 0.02, v - 0.5, 0.11, 0.1), disc(x + 0.08, v - 0.27, 0.075), disc(x - 0.26, v - 0.42, 0.065), disc(x + 0.36, v - 0.42, 0.055, 0.075), disc(x - 0.5, v - 0.58, 0.055, 0.08), disc(x + 0.6, v - 0.62, 0.045, 0.08), disc(x + 0.42, v - 0.72, 0.06, 0.05), disc(x - 0.32, v - 0.74, 0.055, 0.05), disc(x + 0.28, v - 0.86, 0.05, 0.04), disc(ax - 0.5, v + 0.1, 0.13, 0.045)) < 0 ? 'dot' : undefined;
});
const goobspecheart = (p, q, r) => min(hypot(abs(p) - 0.5 * r, q - 0.3 * r) - 0.56 * r, max(abs(p) * 0.75 + (0.05 * r - q) * 0.7 - 0.72 * r, q - 0.25 * r)) < 0;
const goobspechearts = face({ pale: '#f8c8c4' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  return goobspecheart(ax - 0.86, v - 0.3, 0.12) || goobspecheart(ax - 0.8, v - 0.02, 0.08) ? 'pale' : undefined;
});

/** rekt as a dragonfruit: seeds through the flesh, and a green scale on the side. */
const REKT_SEEDS = [[0.1, 1.3], [0.34, 1.22], [0.5, 1.02], [0.26, 0.98], [0.12, 0.9], [0.42, 0.78], [0.2, 0.7], [0.64, 0.8], [0.7, 1.12], [0.14, 0.44], [0.4, 0.5], [0.6, 0.38], [0.26, 0.24], [0.5, 0.18], [0.76, 0.56], [0.12, 0.12], [0.8, 0.24]];
const rektdragonfruit = { paints: { seed: '#4c4850', scale: '#dce8a8' }, mark(x, y, z, m) {
  if (m === 'inner' || m === 'pane') { const f = y + 1 - 0.86 * min(1, z / 1.45), u = f > 0.2 ? 0.7 + f : x; for (const [a, b] of REKT_SEEDS) if (hypot(u - a, z - b) < 0.04) return 'seed'; return; }
  return m === 'body' && x > 0.6 && disc(y - 0.1, z - 0.86, 0.075, 0.15) < 0 ? 'scale' : undefined;
} };

/** Nekros as a sugar skull: a flower on the brow, petals round the eye and chin, and a stitched hem. */
const nekrossugar = face({ orange: '#f4902c', yellow: '#f4cc28', violet: '#8c78d8', aqua: '#6cc8d0', pink: '#f07088', pale: '#d8dce0' }, (x, v, ax, m) => {
  if (m === 'skull') {
    const p = x + 0.05, q = v - 0.06, r = hypot(p, q), a = atan2(q, p), k = a / 0.5;
    if (r < 0.075) return 'yellow';
    if (q > 0 && r > 0.11 && r < 0.27 && abs(k - round(k)) < 0.3) return round(k) % 2 ? 'orange' : 'violet';
    if (q > -0.02 && r > 0.31 && r < 0.37 && abs(k - round(k)) < 0.18) return 'aqua';
    if (disc(x + 0.42, v + 0.38, 0.07, 0.045) < 0 || disc(x + 0.17, v + 0.3, 0.05, 0.06) < 0) return 'yellow';
    if (disc(x + 0.29, v + 0.4, 0.05) < 0) return 'orange';
    if (disc(x + 0.05, v + 0.78, 0.045) < 0) return 'violet';
    if (disc(abs(p) - 0.17, v + 0.78 - 0.3 * abs(p), 0.08, 0.04) < 0) return 'yellow';
  }
  if (m === 'body' && v < -0.62) {
    if (abs(ax + 0.8 * (v + 0.8) - 0.74) < 0.035) return 'aqua';
    if (disc(ax - 0.84, v + 0.72, 0.045) < 0) return 'yellow';
    if (disc(ax - 0.66, v + 0.68, 0.035) < 0) return 'violet';
    if (disc(ax - 0.9, v + 0.92, 0.05, 0.035) < 0) return 'pink';
    if (min(rect(ax - 0.62, v + 0.94, 0.06, 0.02), rect(ax - 0.62, v + 0.94, 0.02, 0.06)) < 0) return 'pale';
  }
});
/** Nekros in green and violet: orange stitches along the ribbon, orange on the peak. */
const nekroseva = face({ orange: '#f4a428' }, (x, v, ax, m) => {
  if (m === 'trim') return sin((v - ax * 0.6) * 30) > 0.1 ? 'orange' : undefined;
  return m === 'body' && v > 0.72 && abs(ax - 0.9 * (1.02 - v)) < 0.04 ? 'orange' : undefined;
}, -0.2);

// 26Studio Asterisk Jeri: hearts for eyes, an arrow through a heart on the belly, brows and lashes, a small wing on each side.
const jeriHeart = (u, w, s) => poly(abs(u) / s, w / s, [0, 0.42, 0.2, 0.74, 0.52, 0.84, 0.86, 0.66, 0.94, 0.3, 0.74, -0.12, 0, -0.86]) * s;
const jeriWing = (p, q) => min(line(p, q, -0.22, -0.26, -0.2, 0.08, 0.1), line(p, q, -0.18, 0.12, 0.34, 0.4, 0.085), line(p, q, -0.12, -0.02, 0.3, 0.17, 0.08), line(p, q, -0.16, -0.16, 0.18, -0.05, 0.075));
const jericupid = { paints: { red: '#e01c20', white: '#f4eef0', ink: '#4c4450', rim: '#c01450' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), ax = abs(x);
  if (m === 'eye') return jeriHeart(ax - 0.34, v - 0.57, 0.145) < 0 ? 'red' : undefined;
  if (m === 'white' && n > 0.1 && v < -0.5) {
    const p = x - 0.02, q = v + 0.74;
    if (jeriHeart(p * 0.96 + q * 0.2, q * 0.96 - p * 0.2, 0.18) < 0) return 'red';
    if (stroke(p, q, [-0.38, -0.1, 0.36, 0.09], 0.026) < 0 || stroke(p, q, [0.24, 0.16, 0.38, 0.09, 0.27, 0.0], 0.026) < 0 || stroke(p, q, [-0.4, 0.0, -0.3, -0.08, -0.36, -0.18], 0.026) < 0) return 'red';
    return undefined;
  }
  if (m !== 'body') return undefined;
  if (n > 0.2 && v > 0.4) {
    if (disc((ax - 0.2) * 0.9 - (v - 0.86) * 0.4, (v - 0.86) * 0.9 + (ax - 0.2) * 0.4, 0.085, 0.045) < 0) return 'white';
    if (stroke(ax, v, [0.56, 0.64, 0.68, 0.72], 0.028) < 0 || stroke(ax, v, [0.57, 0.55, 0.72, 0.58], 0.028) < 0) return 'ink';
  }
  if (ax > 0.6 && n < 0.3) { const d = jeriWing(y - 0.26, z - 0.72); return d < -0.02 ? 'white' : d < 0.035 ? 'rim' : undefined; }
  return undefined;
} };

// ACkeys JawsCat: whiskers scratched into the cheeks, and a sun-bleached fleck or two on the shark.
const jawscatwhisker = { paints: { pale: '#f8dc98', fleck: '#c4ccd0' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'fur') return min(line(ax, v, 0.3, 0.24, 0.5, 0.1, 0.02), line(ax, v, 0.26, 0.14, 0.42, -0.04, 0.02)) < 0 ? 'pale' : undefined;
  if (m === 'body' && y < 0.1 && noise(y * 13, z * 13, x * 3, 5) > 0.76) return 'fleck';
  return undefined;
} };

// Amano Studio Retro Glitch: columns of glyphs hanging in the resin, palms on the sides, the dark shore along the front.
const retroglitchGlyph = [LETTER.N, LETTER.T, LETTER.X, LETTER.Y, LETTER.Z, LETTER.K, [0, 1, 1, 1, 0.3, -1], [0, 1, 1, 1, 1, -1, 0, -1, 0, 1], [0, 1, 1, 1, 0.4, 0.1, 1, 0, 1, -1, 0, -1], [0, 0.9, 1, 1, 1, 0.1, 0, -1, 1, -1], [0.4, 1, 0, 0, 1, 0, 0.6, 1, 0.6, -1]];
/** Is there a glyph here? Columns are a wide, rows b high; the letters are drawn to fill their cell. */
const retroglitchText = (u, w, a, b, seed) => {
  const i = floor(u / a), j = floor(w / b), h = noise(i * 7.3, j * 4.7, 1, seed);
  if (noise(i * 3.3, j * 9.1, 2, seed) < 0.2) return false;
  return stroke((u / a - i - 0.16) / 0.64, (w / b - j - 0.5) / 0.36, retroglitchGlyph[floor(h * 173) % retroglitchGlyph.length], 0.21) < 0;
};
const retroglitchPalm = (u, w, s) => {
  const p = u / s, q = w / s;
  return min(stroke(p, q, [0, 0, 0.1, -0.5, 0.06, -1.1], 0.09), stroke(p, q, [0, 0, 0.35, 0.4, 0.75, 0.25], 0.1), stroke(p, q, [0, 0, 0.5, 0.05, 0.8, -0.3], 0.1), stroke(p, q, [0, 0, -0.1, 0.5, -0.5, 0.65], 0.1), stroke(p, q, [0, 0, -0.5, 0.15, -0.85, -0.05], 0.1), stroke(p, q, [0, 0, -0.35, -0.2, -0.6, -0.55], 0.09)) < 0;
};
const retroglitchhacked = { paints: { glyph: { c: '#f0963c', matte: true }, palm: { c: '#1c1a1c', matte: true }, faint: { c: '#8c7c70', matte: true } }, mark(x, y, z) {
  if (z > 1.1) {
    const X = x, Y = y - 0.036;
    if (max(abs(X), abs(Y)) > 0.62) return undefined;
    if (X > -0.36 ? retroglitchText(X + 0.36, Y + 0.6, 0.32, 0.3, 4) : retroglitchText(X + 0.62, Y + 0.6, 0.23, 0.24, 9)) return 'glyph';
    const shore = -0.3 + 0.1 * round(2 * noise(floor(X * 6), 2, 1, 3)), wall = 0.4 + 0.06 * round(noise(floor(Y * 6), 5, 1, 3) * 2);
    return (Y < shore && X > -0.34) || (X > wall && Y < 0.36) ? 'palm' : undefined;
  }
  // Palms stand on the side walls; the front has the black shore under its edge and lines of small print below.
  if (abs(x) > abs(y - 0.02)) {
    const u = x > 0 ? y : -y;
    if (retroglitchPalm(u - 0.16, z - 0.8, 0.34) || retroglitchPalm(u + 0.34, z - 0.5, 0.42)) return 'palm';
    if (z < 0.14 + 0.1 * noise(u * 6, 1, 1, 2)) return 'palm';
    return z > 0.24 && retroglitchText(u, z, 0.3, 0.24, 6) ? 'glyph' : undefined;
  }
  if (z > 0.8 + 0.08 * round(noise(floor(x * 5), 3, 1, 8) * 2) - 0.08 && x > -0.5) return z < 1.02 && retroglitchText(x + 0.5, z - 0.79, 0.27, 0.24, 5) ? 'glyph' : 'palm';
  const row = z * 8 - floor(z * 8);
  return z > 0.12 && z < 0.78 && row > 0.3 && row < 0.75 && noise(x * 15, floor(z * 8) * 5, 1, 7) > 0.46 ? (noise(x * 3, z * 3, 2, 5) > 0.6 ? 'glyph' : 'faint') : undefined;
} };

// Animech Guma Boi: glassy eyes, dark above and pale below, warm cheeks, snow-white dots over the poncho.
const GUMA_DOTS = [-0.82, -0.36, -0.66, -0.56, -0.86, -0.74, -0.62, -0.88, -0.22, -0.66, -0.3, -0.88, 0.3, -0.7, 0.5, -0.62, 0.46, -0.82, 0.68, -0.78, 0.8, -0.56, 0.62, -0.94, 0.86, -0.9, 0.84, -0.32];
const gumanyc = face({ deep: '#1c2c6c', night: '#14162c', sky: '#50b4f0', shine: '#f4f6fa', rosy: '#f4849c', dot: '#f6eef0' }, (x, v, ax, m) => {
  if (m === 'eye') {
    if (disc(ax - 0.37, v - 0.08, 0.1, 0.085) < 0) return disc(ax - 0.42, v - 0.13, 0.03) < 0 ? 'shine' : 'night';
    return v < -0.05 ? 'sky' : v > 0.12 ? 'deep' : undefined;
  }
  if (m === 'skin') return disc(ax - 0.5, v + 0.24, 0.085, 0.055) < 0 ? 'rosy' : undefined;
  if (m === 'body' && v < -0.28) for (let i = 0; i < GUMA_DOTS.length; i += 2) if (disc(x - GUMA_DOTS[i], v - GUMA_DOTS[i + 1], 0.045) < 0) return 'dot';
  return undefined;
});

// Bad Magic Trick Beasthood: the hide is stained, purple at the crown and raw pink towards the hem.
const beasthoodamelia = face({ wine: '#5c3448', raw: '#ecb0a4', bruise: '#a88c9c' }, (x, v, ax, m, a, b, c) => {
  if (m !== 'hide') return undefined;
  const k = noise(x * 6, v * 6, 1, 4) - 0.5;
  if (disc(x + 0.06, v - 0.76, 0.24, 0.15) + 0.34 * k < 0 || disc(x - 0.08, v - 0.58, 0.1, 0.12) + 0.2 * k < 0) return 'wine';
  if (disc(x + 0.52, v - 0.52, 0.16, 0.08) + 0.24 * k < 0) return 'bruise';
  return disc(x + 0.12, v - 0.42, 0.42, 0.12) + 0.4 * k < 0 || disc(x - 0.52, v - 0.44, 0.16, 0.26) + 0.36 * k < 0 || disc(x + 0.6, v - 0.8, 0.16, 0.12) + 0.3 * k < 0 ? 'raw' : undefined;
}, -0.5);

// Damon: dark drips running down the skirt, blood from one eye.
const damonbyote = {
  paints: { grape: '#84508c', blood: '#f04430' },
  mark(x, y, z, m) {
    const v = V(y, z), n = N(y, z);
    if (m === 'body') {
      if (n > 0 && stroke(x, v, [0.7, -0.4, 0.8, -0.62, 0.72, -0.8], 0.03) < 0) return 'blood';
      const u = abs(x) > abs(y) ? y + 3 : x, k = u * 3 + 0.4 + 0.3 * sin(u * 5), i = floor(k), f = k - i - 0.5, h = 0.12 + 0.24 * noise(i * 3.7, 2, 1, 5);
      return z > h + 1.3 * f * f ? 'grape' : undefined;
    }
    if (n < 0.2) return;
    if (m === 'eye' || m === 'skull') return stroke(x, v, [0.26, 0.2, 0.36, 0.08, 0.5, -0.1, 0.62, -0.3], 0.035) < 0 || (m === 'skull' && stroke(x, v, [0.12, -0.08, 0.26, -0.16, 0.46, -0.16], 0.028) < 0) || (m === 'skull' && stroke(x, v, [0.56, 0.36, 0.66, 0.1, 0.64, -0.1], 0.02) < 0) ? 'blood' : undefined;
    if (m === 'plate') return stroke(x, v, [0.7, 0.3, 0.7, -0.44, 0.46, -0.52], 0.055) < 0 || disc(x - 0.52, v + 0.38, 0.17, 0.17) < 0 || stroke(x, v, [0.5, -0.5, 0.1, -0.53, -0.34, -0.46], 0.03) < 0 ? 'blood' : undefined;
    if (m === 'arm' && stroke(x, v, [0.8, -0.24, 0.98, -0.12, 1.12, -0.06], 0.04) < 0) return 'blood';
  },
};

// Hellbent blanks: six hand-poured stripes with uneven edges.
const blankspride = {
  paints: { red: '#c4181c', orange: '#f0701c', yellow: '#fcd80c', green: '#0c6448', blue: '#1c60c4', purple: '#34206c' },
  mark(x, y, z, m) {
    if (m !== 'top') return;
    const w = (y - 0.04) + 0.05 * sin(x * 4 + 1) * 0.6 + 0.07 * (noise(x * 3, y * 1.5, 1, 4) - 0.5) - 0.04 * x;
    return w > 0.43 ? 'red' : w > 0.21 ? 'orange' : w > -0.01 ? 'yellow' : w > -0.23 ? 'green' : w > -0.43 ? 'blue' : 'purple';
  },
};

// Grease Caps: the scribbled faces. A page lists strokes as [points, half width].
const greasePage = (list) => (x, y) => { for (const [p, r] of list) if (stroke(x, y, p, r) < 0) return true; return false; };
const greaseLoop = (a, b, p, q, turns = 1, tilt = 0) => { const v = [], n = round(14 * turns); for (let i = 0; i <= n; i++) { const t = i * 2 * PI / 14 + tilt, k = turns > 1 ? 1 - 0.8 * max(0, i - 14) / (n - 14) : 1; v.push(a + p * k * cos(t), b + q * k * sin(t)); } return v; };
const greaseTop = (paints, list, more) => { const on = greasePage(list); return { paints, mark(x, y, z, m) { return z > 0.86 && m !== 'body' && on(x, y) ? 'ink' : more?.(x, y, z, m); } }; };

const greasepen = greaseTop({ ink: '#2c2470' }, [
  [greaseLoop(-0.3, 0.32, 0.16, 0.16, 2.1), 0.024], [greaseLoop(0.28, 0.31, 0.17, 0.16, 2.1, 2), 0.024], [greaseLoop(0.05, -0.3, 0.28, 0.17), 0.026],
  [[-0.5, 0.74, -0.5, -0.76], 0.022], [[-0.3, 0.74, -0.29, 0.48], 0.022], [[-0.33, 0.16, -0.34, -0.78], 0.022], [[-0.17, 0.72, -0.13, 0.4, -0.15, -0.76], 0.022], [[0.0, 0.7, -0.02, -0.12], 0.022], [[0.13, 0.72, 0.13, -0.12], 0.022],
  [[0.32, 0.72, 0.31, 0.48], 0.022], [[0.36, 0.14, 0.4, -0.74], 0.022], [[0.48, 0.7, 0.5, -0.74], 0.022], [[0.63, 0.7, 0.6, -0.4], 0.02], [[-0.03, -0.54, -0.02, -0.74], 0.022], [[0.12, -0.5, 0.12, -0.76], 0.022], [[0.25, -0.5, 0.26, -0.7], 0.022],
]);

const greasetorn = greaseTop({ ink: '#5c1c28', white: '#ece9e6' }, [
  [greaseLoop(-0.32, 0.28, 0.2, 0.2), 0.03], [greaseLoop(0.13, 0.4, 0.15, 0.2, 1, 0.3), 0.03], [greaseLoop(0.09, -0.26, 0.34, 0.14), 0.034],
  [[-0.44, 0.38, -0.2, 0.2], 0.018], [[-0.2, 0.4, -0.44, 0.18], 0.018], [[-0.48, 0.28, -0.16, 0.3], 0.018], [[0.04, 0.5, 0.24, 0.32], 0.018], [[0.22, 0.52, 0.06, 0.28], 0.018],
  [[-0.6, 0.5, -0.4, -0.72], 0.02], [[-0.32, 0.72, -0.32, 0.5], 0.02], [[-0.3, 0.06, -0.16, -0.7], 0.02], [[-0.06, 0.74, -0.02, -0.12], 0.02], [[0.0, -0.42, 0.04, -0.7], 0.02], [[0.16, 0.16, 0.16, -0.12], 0.02], [[0.3, 0.74, 0.44, -0.62], 0.024],
], (x, y, z, m) => (m === 'paper' && rect(x + 0.02, y - 0.02, 0.68, 0.68, 0.08) + 0.12 * (noise(x * 5, y * 5, 1, 9) - 0.5) > 0 ? 'white' : undefined));

const greasemarker = greaseTop({ ink: '#24262c', blue: '#4c44b0' }, [
  [greaseLoop(-0.27, 0.36, 0.19, 0.16), 0.055], [greaseLoop(0.28, 0.35, 0.19, 0.16), 0.055], [greaseLoop(0.1, -0.24, 0.26, 0.17, 1, 0.2), 0.06],
  [[-0.62, 0.2, -0.6, -0.5], 0.036], [[-0.46, 0.18, -0.42, -0.74], 0.036], [[-0.28, 0.1, -0.29, -0.72], 0.034], [[-0.12, 0.7, -0.08, 0.5], 0.034], [[-0.1, 0.14, -0.1, -0.06], 0.034], [[0.06, 0.64, 0.05, 0.02], 0.034], [[0.24, 0.66, 0.26, 0.56], 0.034], [[0.44, 0.7, 0.42, 0.52], 0.034],
  [[0.42, 0.12, 0.48, -0.5], 0.036], [[0.6, 0.66, 0.6, -0.36], 0.036], [[-0.1, -0.52, -0.1, -0.72], 0.034], [[0.08, -0.5, 0.08, -0.76], 0.034], [[0.27, -0.48, 0.28, -0.74], 0.034],
], (x, y, z, m) => (m === 'paper' && min(disc(x + 0.26, y - 0.36, 0.1, 0.09), disc(x - 0.29, y - 0.35, 0.1, 0.09)) < 0 ? 'blue' : undefined));

const greaseBare = greasePage([
  [greaseLoop(-0.2, 0.38, 0.15, 0.13), 0.045], [greaseLoop(0.24, 0.4, 0.16, 0.14), 0.045], [greaseLoop(0.03, -0.24, 0.19, 0.2), 0.05],
  [[-0.6, 0.66, -0.6, -0.68], 0.045], [[-0.38, 0.1, -0.38, -0.68], 0.05], [[0.56, 0.68, 0.56, -0.62], 0.06], [[-0.06, 0.24, -0.06, 0.0], 0.045], [[0.13, 0.24, 0.12, 0.0], 0.045], [[-0.07, -0.5, -0.08, -0.7], 0.05], [[0.16, -0.48, 0.16, -0.7], 0.05], [[-0.28, 0.7, -0.27, 0.54], 0.045], [[-0.1, 0.7, -0.1, 0.54], 0.045], [[0.24, 0.7, 0.24, 0.6], 0.045],
]);
const greaseTicks = greasePage([[[-0.5, 0.88, -0.38, 0.72], 0.04], [[-0.32, 0.9, -0.2, 0.7], 0.04], [[-0.12, 0.88, -0.02, 0.72], 0.04], [[0.22, 0.9, 0.2, 0.68], 0.04], [[0.38, 0.9, 0.36, 0.68], 0.04]]);
const greasebarefive = { paints: { ink: '#2a1418' }, mark(x, y, z, m) { return (m === 'top' && z > 0.92 ? greaseBare(x, y) : y < -0.6 && greaseTicks(x, z)) ? 'ink' : undefined; } };

/** Strokes made smaller and moved over. */
const greaseMoved = (k, dx, dy, list) => list.map(([p, w]) => [p.map((a, i) => a * k + (i % 2 ? dy : dx)), w]);

const greasenote = greaseTop({ ink: '#24381c' }, greaseMoved(0.9, -0.09, -0.05, [
  [greaseLoop(-0.28, 0.0, 0.11, 0.09, 1.9), 0.024], [greaseLoop(0.23, 0.01, 0.11, 0.09, 1.9), 0.024], [[-0.42, 0.03, -0.28, -0.12, -0.1, -0.02, 0.06, 0.14], 0.024], [[0.1, 0.04, 0.26, -0.12, 0.4, -0.02, 0.58, 0.07], 0.024], [[-0.36, 0.15, -0.16, 0.16], 0.02],
  [greaseLoop(-0.03, -0.22, 0.07, 0.08), 0.022], [[-0.55, -0.4, -0.2, -0.46, 0.2, -0.47, 0.62, -0.51], 0.024], [[-0.53, -0.4, -0.4, -0.19, -0.27, -0.43], 0.024], [[0.17, -0.46, 0.28, -0.23, 0.42, -0.48], 0.024],
  [[-0.66, -0.6, -0.2, -0.68, 0.5, -0.73], 0.022], [[-0.68, 0.25, -0.3, 0.29, 0.2, 0.22, 0.66, 0.16], 0.022], [[-0.1, 0.42, 0.1, 0.5, 0.4, 0.4, 0.66, 0.44], 0.02], [[0.0, 0.62, 0.3, 0.6, 0.62, 0.64], 0.018],
  [[-0.66, 0.6, -0.5, 0.52, -0.48, 0.4, -0.6, 0.34], 0.024], [[-0.42, 0.52, -0.26, 0.5, -0.1, 0.66], 0.024], [[-0.68, 0.05, -0.62, -0.1, -0.68, -0.2], 0.018], [[0.64, -0.1, 0.58, -0.22, 0.66, -0.3], 0.018],
]));

// Shishi: glowing splashes on the curls and yellow tips on the flower.
const shishiglow = {
  paints: { green: { c: '#20e84c', glow: '#20e84c' }, sun: '#f0b848' },
  mark(x, y, z, m) {
    const v = V(y, z), n = N(y, z);
    if (m === 'curl') return (x < -0.6 && v > -0.75 && v < -0.24 && v + 0.52 + 0.3 * (x + 0.8) < 0) || (x > 0.6 && v < 0.2 && v > -0.8 && x - 0.86 + 0.25 * (v + 0.3) > 0) || (abs(x) < 0.6 && v < -0.88) || (x > 0.7 && v > 0) || (x < -0.88 && v > 0) ? 'green' : undefined;
    if (m === 'flower' && n > 0.4) return disc(x - 0.46, v + 0.5, 0.13, 0.12) < 0 || disc(x + 0.08, v + 0.93, 0.12, 0.1) < 0 ? 'sun' : undefined;
  },
};

// Acid Witch: the boy robot on a square of blotter, grey smoke below it.
const witchBoy = (a, b) => {
  const u = a * 0.78, w = b * 0.78;
  if (min(disc(u + 0.03, w + 0.07, 0.18, 0.15), disc(u + 0.02, w + 0.15, 0.13, 0.12)) < 0 && w < 0.03 + 0.9 * abs(u + 0.03)) return min(disc(u + 0.1, w + 0.06, 0.034, 0.055), disc(u - 0.05, w + 0.06, 0.034, 0.055), line(u, w, -0.06, -0.19, 0.03, -0.18, 0.012)) < 0 ? 'hair' : 'skin';
  return min(disc(u, w, 0.24, 0.21), poly(u, w, [-0.2, 0.0, -0.34, 0.26, -0.06, 0.17]), poly(u, w, [0.0, 0.19, 0.34, 0.33, 0.21, 0.0])) < 0 ? 'hair' : undefined;
};
const acidwitchboy = {
  paints: { paper: '#d8d8a4', pale: '#dcdcd4', hair: '#1c1c22', skin: '#8cb4d4', smoke: '#aab2ba' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const w = z > 0.95 ? y - 0.03 : -0.72 - (0.98 - z);
    if (z <= 0.95 && !(y < 0 && abs(y) > abs(x))) return;
    const t = 0.1, a = x + 0.12, b = w + 0.1, u = a * cos(t) + b * sin(t), h = b * cos(t) - a * sin(t), g = witchBoy(u / 1.12, h / 1.12);
    if (g) return g;
    if (rect(u, h, 0.47, 0.44) < 0) { const q = atan2(h, u) * 2.2 + 0.3; return hypot(u, h) > 0.42 && abs(q - round(q)) < 0.12 ? 'hair' : noise(x * 3, w * 3, 1, 4) > 0.5 ? 'paper' : 'pale'; }
    const k = noise(x * 3 + 0.6 * sin(w * 7), w * 4, 1, 6);
    return abs(k - 0.5) < 0.05 && w < -0.3 ? 'smoke' : undefined;
  },
};

// ARALE in gold on the black band of the little cap, and three short bars beside it.
const araleWord = [...'ARALE'].map((c, i) => LETTER[c].map((p, j) => (j & 1 ? -0.08 + p * 0.115 : -0.58 + i * 0.215 + p * 0.135)));
const aralename = face({ gold: '#e8b23c' }, (x, v, ax, m) => {
  if (m !== 'band') return;
  const w = v + 0.26 * x * x;
  for (const p of araleWord) if (stroke(x, w, p, 0.03) < 0) return 'gold';
  if (min(line(x, w, 0.55, 0.0, 0.6, 0.0, 0.024), line(x, w, 0.55, -0.08, 0.6, -0.08, 0.024), line(x, w, 0.55, -0.16, 0.6, -0.16, 0.024)) < 0) return 'gold';
});

// Every lump of the mask in another color.
const kinapatches = face({ green: '#62cc88', blue: '#62bce4', cream: '#f0d4a4', violet: '#a484cc' }, (x, v, ax, m) => {
  if (m === 'brow') { if (x > 0.56 && v < 0.62) return 'blue'; if (x < -0.5 && v < 0.5) return 'cream'; if (x > 0.05 && x < 0.5 && v > 0.62) return 'cream'; }
  if ((m === 'bridge' || m === 'brow' || m === 'body') && x < -0.12 && x > -0.4 && v < 0.62 + 0.5 * x + 0.2 && v > -0.02 - x * 0.1) return 'green';
});

// Two children in cone hats on the top of a key, she with braids and he with a little flag, outlined like a sticker.
const flagsHatHer = [-0.66, 0.13, -0.27, 0.5, 0.06, 0.2, -0.1, 0.15, -0.4, 0.1], flagsHatHim = [-0.12, 0.22, 0.28, 0.6, 0.66, 0.2, 0.44, 0.15, 0.1, 0.16];
const flagsStarlet = (p, q, r) => { const s = (2 * PI) / 5; let a = atan2(p, q); a -= s * round(a / s); const k = hypot(p, q); return k * cos(a) * 0.62 + k * abs(sin(a)) * 0.78 - r * 0.62; };
const flagsKid = (p, q, him) => {
  const a = abs(p), face = disc(p, q, 0.19, 0.155);
  if (min(abs(hypot(a - 0.085, q + 0.03) - 0.036) + (q < -0.03 ? 1 : 0), abs(hypot(p, q + 0.055) - 0.045) + (q > -0.07 ? 1 : 0)) < 0.014) return 'ink';
  if (face < 0) return q > (him ? 0.085 + 0.02 * sin(p * 30) : 0.075) ? 'ink' : 'skin';
  if (face < 0.03) return 'ink';
  const coat = poly(a, q, him ? [0, -0.15, 0.1, -0.15, 0.15, -0.36, 0, -0.36] : [0, -0.15, 0.09, -0.15, 0.16, -0.42, 0, -0.42]);
  if (coat < 0) return flagsStarlet(p, q + 0.27, 0.07) < 0 ? 'gold' : 'coat';
  if (disc(a - 0.17, q + 0.31, 0.032) < 0) return 'skin';
  if (min(coat - 0.026, disc(a - 0.17, q + 0.31, 0.055)) < 0) return 'ink';
  if (him ? rect(a - 0.06, q + 0.42, 0.05, 0.06) < 0 : line(a, q, 0.22, -0.02, 0.25, -0.26, 0.034) < 0) return 'ink';
  if (line(a, q, 0.06, -0.4, 0.06, -0.5, 0.03) < 0) return q < -0.48 ? 'ink' : 'skin';
  if (line(a, q, 0.06, -0.4, 0.06, -0.5, 0.052) < 0) return 'ink';
};
const flagscouple = { paints: { ink: '#1b1412', straw: '#f2ab5a', skin: '#f8e2da', coat: '#e01c22', gold: '#f8cc3c', sky: '#58b8ea' }, mark(x, y, z) {
  if (z < 0.98) return;
  const w = (y - 0.02) / 1.12;
  for (const hat of [flagsHatHim, flagsHatHer]) { const d = poly(x, w, hat); if (d < 0) return 'straw'; if (d < 0.028) return 'ink'; if (hat === flagsHatHim) { const k = flagsKid(x - 0.26, w - 0.04, true); if (k) return k; } }
  const her = flagsKid(x + 0.28, w + 0.03, false);
  if (her) return her;
  const f = rect(x - 0.6, w + 0.06 - 0.1 * (x - 0.6), 0.09, 0.075);
  if (f < 0) return flagsStarlet(x - 0.6, w + 0.06, 0.055) < 0 ? 'gold' : w > -0.06 ? 'coat' : 'sky';
  if (f < 0.022 || line(x, w, 0.49, -0.26, 0.5, 0.03, 0.016) < 0) return 'ink';
} };

// A jigsaw of blocks round the letters, dark at the foot of the key and pale at the top.
const flagspuzzle = { paints: { deep: '#2c6684', mid: '#7fb4ca', line: '#5c93ac' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'top') return;
  const [u, w] = flat(x, y, z), top = z > 0.95, i = floor(u / 0.3), j = floor(w / 0.24), a = u / 0.3 - i, b = w / 0.24 - j;
  if (top) return m === 'top' && min(abs(a - 0.5), abs(b - 0.5)) > 0.44 && max(abs(x), abs(y - 0.05)) > 0.58 ? 'line' : undefined;
  const h = noise(i * 5.3, j * 7.1, 3, 5) - 0.5 + (0.5 - z) * 1.5 + (a > 0.35 && a < 0.65 && b < 0.3 ? 0.3 : 0);
  if (h > 0.35) return 'deep';
  if (min(a, b) < 0.09) return 'line';
  return h > 0 ? 'mid' : undefined;
} };

// The mage's show piece: a white spot on a red top that runs down over a rainbow.
const SPELL_RUNS = [-0.6, 0.18, 0.3, 0.06, 0.15, 0.42, 0.42, 0.13, 0.12, 0.75, 0.12, 0.24], SPELL_SIDE = [2.4, 0.17, 0.32, 2.75, 0.14, 0.12, 3.1, 0.16, 0.4, 3.5, 0.17, 0.22];
const spellshowfall = {
  paints: { spot: '#f6eeee', red: '#d81c14', ember: '#ff7420', gold: '#e8c02c', leaf: '#40d054', sea: '#1494a0', deep: '#2848c0' },
  mark(x, y, z) {
    if (z > 0.97) return hypot(x - 0.03, y - 0.02) < 0.17 ? 'spot' : 'red';
    // Round-ended runs on every side; those on the front are placed one by one.
    const front = -y > abs(x), u = front ? x : y + 3, runs = front ? SPELL_RUNS : SPELL_SIDE;
    let w = 0.66;
    for (let i = 0; i < runs.length; i += 3) { const d = (u - runs[i]) / runs[i + 1]; if (d * d < 1) w = min(w, 0.66 - runs[i + 2] * (1 - d * d) ** 0.5); }
    if (z > w) return front && x > -0.42 + 0.25 * noise(x * 5, z * 5, 1, 4) && z < 0.98 - 0.12 * noise(x * 6, 1, 1, 2) ? 'ember' : 'red';
    const h = z + (front ? 0.42 * x + 0.02 : x > 0 ? 0.1 : -0.12) + 0.14 * (noise(x * 4, y * 4, z * 4, 3) - 0.5);
    return z > w - 0.045 ? 'gold' : h > 0.2 ? 'leaf' : h > -0.06 ? 'sea' : 'deep';
  },
};

// Gold flecks on the toad's black back.
const luckytoadback = { paints: { fleck: '#d8a02c' }, mark(x, y, z, m) { if (m !== 'back' || y < 0) return; const i = floor(x * 5), j = floor(y * 5); return hypot(x * 5 - i - 0.5, y * 5 - j - 0.3 - 0.4 * noise(i, j, 1, 2)) < 0.24 ? 'fleck' : undefined; } };

// The peach blushes at the back and is still green on its left side.
const tinypeachblush = {
  paints: { blush: '#ee6c74', rose: '#f28c78', green: '#d0d078', lime: '#e4c878' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    // Finely broken edges, so that one color fades into the next.
    const k = 0.2 * (noise(x * 5, y * 5, z * 5, 4) - 0.5) + 0.34 * (noise(x * 34, y * 34, z * 34, 6) - 0.5), r = hypot(x + 0.3, (y - 0.42) * 0.9) + k, g = -x * 0.75 - y * 0.42 - 0.35 * z + k;
    return r < 0.2 ? 'blush' : r < 0.44 ? 'rose' : g > 0.62 ? 'green' : g > 0.36 ? 'lime' : undefined;
  },
};

const ariumnerdred = { paints: { black: '#1c1a20', red: '#d8202c' }, mark(x, y, z, m) {
  const v = V(y, z), u = x - 0.07;
  if (m === 'eye') return hypot(abs(u) - 0.35, v - 0.43) < 0.045 ? 'black' : undefined;
  if (m === 'third') return hypot(u, v - 0.8) < 0.035 ? 'black' : undefined;
  if (m === 'heart' && abs(v + 0.585 + 0.02 * sin(u * 22)) < 0.04) return 'red';
} };

const ariumscarf = { paints: { white: '#f0ecf4' }, mark(x, y, z, m) {
  const v = V(y, z), a = abs(x);
  if (m === 'hood' && (disc(a - 0.72, v - 0.52, 0.05, 0.09) < 0 || disc(a - 0.84, v - 0.24, 0.05, 0.08) < 0 || disc(a - 0.52, v - 0.74, 0.07, 0.045) < 0)) return 'white';
} };

const ariumfinder = { paints: { red: '#b42c34', green: '#3c6c48', blue: '#2c4490', dark: '#33343c', pale: '#a89c8c', lime: '#b4bc50' }, mark(x, y, z, m) {
  if (m === 'body' && y < 0 && z < 0.78 && -y > abs(x) * 0.9) {
    if (hypot(x + 0.62, z - 0.32) < 0.095) return 'red';
    const k = x + 0.1 * z;
    if (k > -0.34 && k < -0.16) return 'red';
    if (k > -0.12 && k < 0.1) return 'green';
    if (k > 0.13 && k < 0.29) return 'blue';
  }
  if (m === 'glass' && z > 0.9) {
    // The sitter behind the glass: a hunched, shaggy figure with its arms folded.
    const w = y - 0.06, f = 0.035 * sin(x * 31) * cos(w * 27);
    if (disc(x - 0.2, w - 0.33, 0.07, 0.05) < 0) return 'lime';
    if (disc(x + 0.3, w + 0.42, 0.11, 0.05) < 0) return 'pale';
    if (min(disc(x - 0.08, w - 0.22, 0.24, 0.22), disc(x + 0.02, w + 0.14, 0.42, 0.3), line(x, w, -0.36, -0.3, 0.3, -0.42, 0.09)) + f < 0) return stroke(x, w, [-0.3, -0.02, 0, -0.16, 0.3, 0.0], 0.022) < 0 || stroke(x, w, [-0.12, 0.16, 0.08, 0.1, 0.26, 0.18], 0.018) < 0 ? undefined : 'dark';
  }
} };

const BOOMMISC_BOLT = [-0.52, 1.1, 0.5, 1.1, 0.46, 0.82, 0.2, 0.68, -0.1, 0.5, 0.3, 0.34, -0.1, 0.3, -0.42, 0.14, -0.62, -0.2, -0.8, -0.72, -1.3, -0.72, -1.3, 0.3, -0.98, 0.34, -0.72, 0.62];
const boommiscbowie = { paints: { red: '#cc1c30', dark: '#9c1424', blue: '#4c84ac', sky: '#7cc4e8' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'eye') return v < 0.45 && N(y, z) > 0.1 ? 'sky' : undefined;
  if (m !== 'body') return;
  const d = poly(x, v, BOOMMISC_BOLT);
  if (d < 0) return x < -0.9 && v > -0.4 ? 'blue' : noise(x * 6, v * 6, z * 3, 5) > 0.62 ? 'dark' : 'red';
  if (x < -0.5 && (d < 0.07 || (x < -0.6 && v > 0.3))) return 'blue';
} };

const MELVICOMM_SPOTS = [[-0.34, -0.55], [-0.5, -0.44], [-0.62, -0.62], [0.3, -0.5], [0.1, -0.62], [0.3, -0.72], [0.78, -0.48], [0.9, -0.42], [-0.92, -0.5]];
const melvicommgold = { paints: { gold: { c: '#a87c3c', metal: true, flake: '#e8c478', density: 0.2 }, white: '#eef0f6' }, mark(x, y, z, m) {
  if (N(y, z) < -0.05) return;
  const v = V(y, z), a = abs(x);
  if (m === 'ear') return v < 0.5 ? 'white' : undefined;
  if (m !== 'body') return;
  if (disc(a - 0.6, v - 0.46, 0.1, 0.12) < 0 || disc(a - 0.78, v - 0.42, 0.06, 0.14) < 0) return 'gold';
  if (min(disc(a - 0.12, abs(v - 0.62) - 0.085, 0.1, 0.075), disc(x, v - 0.62, 0.1, 0.06)) < 0) return 'gold';
  for (const [b, c] of MELVICOMM_SPOTS) if (hypot(x - b, v - c) < 0.062) return 'gold';
} };
const melvicommhorns = { paints: { red: '#d8201c', white: '#f6f0f0' }, mark(x, y, z, m) {
  const v = V(y, z), a = abs(x), n = N(y, z);
  if (m === 'base') return n > -0.3 && abs(x - 0.06) < 0.42 ? 'white' : undefined;
  if (m !== 'body' || n < 0) return;
  if (poly(a, v, [0.38, 0.12, 0.6, 0.26, 0.7, 0.0]) < 0) return 'red';
  if (abs(v - 0.68 + 0.06 * cos(x * 3)) < 0.035 && a < 0.5) return 'white';
} };
const melvicommkeys = { paints: { black: '#17161a' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z);
  if (m === 'body') return n > 0 && min(disc(x - 0.0, v - 0.52, 0.085, 0.06), stroke(x, v, [0.065, 0.53, 0.12, 0.8, 0.27, 0.68, 0.24, 0.6], 0.024)) < 0 ? 'black' : undefined;
  if (m !== 'base' && m !== 'foot') return;
  const u = y < -0.6 ? x : y + 5, k = (u + 0.16) / 0.42, f = abs(k - round(k)) * 0.42;
  if (f < 0.026 || (z < 0.2 && f < 0.075)) return 'black';
} };

const CYSMOTHERS_SEAL = [
  [-0.2, 0.2, [-0.6, 1, -0.45, 0.75]], [-0.2, 0.2, [-1, 0.5, -0.15, 0.5, -1, -0.35]], [-0.2, 0.2, [-0.58, 0.1, -0.58, -1]], [-0.2, 0.2, [-0.4, 0.0, -0.1, -0.25]],
  [-0.2, 0.2, [0.02, 0.72, 0.95, 0.72, 0.88, -0.85, 0.58, -0.9]], [-0.2, 0.2, [0.45, 0.72, 0.35, -0.2, -0.02, -1]],
  [0.2, 0.2, [-1, 0.05, 1, 0.05]],
  [-0.2, -0.22, [-1, 0.15, 1, 0.15]], [-0.2, -0.22, [0, 1, 0, -1]],
  [0.2, -0.22, [-0.85, 0.85, 0.85, 0.85]], [0.2, -0.22, [-0.08, 0.85, -0.35, -0.85]], [0.2, -0.22, [-0.7, 0.1, 0.62, 0.1, 0.52, -0.85]], [0.2, -0.22, [-1, -0.88, 1, -0.88]],
].map(([a, b, p]) => p.map((c, i) => (i & 1 ? b * 1.05 + 0.05 : a * 1.05) + c * 0.165));
const cysmothersseal = { paints: { ink: '#2c3478' }, mark(x, y, z) {
  if (z < 0.84) return;
  if (abs(rect(x, y - 0.05, 0.5, 0.5, 0.08)) < 0.024) return 'ink';
  if (abs(x) < 0.4) for (const p of CYSMOTHERS_SEAL) if (stroke(x, y, p, 0.019) < 0) return 'ink';
} };

const kurtcommticks = { paints: { cream: '#f4d8a4', black: '#241c1c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (z < 0.13) return 'cream';
  if (N(y, z) > 0 && line(abs(x), V(y, z), 0.32, 0.72, 0.42, 0.79, 0.026) < 0) return 'black';
} };
const kurtcommtears = { paints: { tear: '#285064' }, mark(x, y, z, m) {
  if (m !== 'body' || N(y, z) < 0) return;
  const a = abs(x) - 0.66, v = V(y, z) - 0.16;
  if (min(disc(a, v, 0.075, 0.08), poly(a, v, [-0.07, 0.02, 0, 0.19, 0.07, 0.02])) < 0) return 'tear';
} };
const kurtcommblush = (c, more) => ({ paints: { blush: c, black: '#1a191d' }, mark(x, y, z, m) {
  if (N(y, z) < -0.1) return;
  const a = abs(x), v = V(y, z);
  if (m === 'body') for (const [b, h] of [[0.56, 0.25], [0.73, 0.28], [0.9, 0.31]]) if (line(a, v, b - 0.03, h - 0.055, b + 0.03, h + 0.055, 0.036) < 0) return 'blush';
  if (more && (m === 'eye' || m === 'shine') && hypot(a - 0.57, v - 0.63) < 0.05) return 'black';
} });
const kurtcommpink = kurtcommblush('#f07ca4'), kurtcommnight = kurtcommblush('#f8fcff', true);
const kurtcommforest = { paints: { cream: '#fffaf0', dark: '#4c4a4e', white: '#ece8e4' }, mark(x, y, z, m) {
  const a = abs(x), v = V(y, z);
  if (m === 'eye') return v < 0.51 ? 'white' : undefined;
  if (m !== 'body') return;
  if (y < 0 && disc(x, z - 0.02, 0.88, 0.42) < 0 && a < 0.95) {
    // Grey chevrons on a pale belly.
    const row = z > 0.19 ? 0 : 1, k = x / 0.32 + row * 0.5, f = abs(k - round(k)) * 0.32, h = z - (row ? 0.07 : 0.24) + f * 0.7;
    return abs(h) < 0.03 && f < 0.11 && a < 0.74 - row * 0.05 ? 'dark' : 'cream';
  }
  // Whiskers on the cheeks.
  if (a > 0.72 && y > -0.62 && y < -0.2) for (const h of [0.42, 0.62, 0.82]) if (abs(z - h - 0.2 * (y + 0.4)) < 0.03) return 'dark';
} };

export const ART34 = {
  jesterblood, yearsnakepetals, pepperspots, slimersplit, awolcamo, jeanssplash, banditone, banditnyc, banditsplat, weatherbow,
  gnarlflu, khanbars, khandrops, mechathorns, goobspecspots, goobspechearts, rektdragonfruit, nekrossugar, nekroseva, jericupid,
  jawscatwhisker, retroglitchhacked, gumanyc, beasthoodamelia, damonbyote, blankspride, greasepen, greasetorn, greasemarker,
  greasebarefive, greasenote, shishiglow, acidwitchboy, aralename, kinapatches, flagscouple, flagspuzzle, spellshowfall,
  luckytoadback, tinypeachblush, ariumnerdred, ariumscarf, ariumfinder, boommiscbowie, melvicommgold, melvicommhorns, melvicommkeys,
  cysmothersseal, kurtcommticks, kurtcommtears, kurtcommpink, kurtcommnight, kurtcommforest,
};
