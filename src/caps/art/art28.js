// Painted artwork for the sculpts in models54.js and models55.js. Same format as art.js,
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

// The figure in the hat, looking out over the collar of its coat; x and y on the top face.
const WATCH_HAT = [-0.32, 0.15, -0.1, 0.19, 0.09, 0.46, 0.2, 0.37, 0.34, 0.43, 0.36, 0.13, 0.5, 0, 0.1, 0.05], WATCH_FACE = [-0.32, 0.12, 0.47, 0, 0.37, -0.2, -0.32, 0];
const WATCH_COAT = [-0.42, 0.06, -0.37, -0.18, -0.67, -0.52, -0.6, -0.6, -0.15, -0.63, 0.42, -0.58, 0.35, -0.38, 0.43, -0.25, 0, -0.08];
const watchog = { paints: { ink: '#17161a', eye: { c: '#30e878', glow: '#30e878' }, neck: '#2c5c3c' }, mark(x, y, z) {
  if (z < 0.95) return;
  if (min(rect(x + 0.08 + 0.2 * (y - 0.02), y - 0.02, 0.075, 0.042), rect(x - 0.2 + 0.2 * (y + 0.05), y + 0.05, 0.075, 0.042)) < 0) return 'eye';
  if (min(poly(x, y, WATCH_HAT), poly(x, y, WATCH_COAT)) < 0) return 'ink';
  if (poly(x, y, WATCH_FACE) < 0) return x > 0.22 && y < -0.1 ? 'neck' : 'ink';
} };
const watchrorschach = { paints: { cloth: '#a0602f', ink: '#241c26', smear: '#ece428', lit: '#f2d58c', mask: '#efeae2' }, mark(x, y, z) {
  const top = z > 0.95, front = !top && y < 0 && -y > abs(x);
  if (top) {
    const hat = poly(x, y, WATCH_HAT), coat = poly(x, y, WATCH_COAT), mask = poly(x, y, WATCH_FACE);
    if (coat < 0) return coat > -0.03 ? 'ink' : stroke(x, y, [-0.22, 0, 0.02, -0.25, 0.1, -0.5], 0.065) < 0 ? 'lit' : 'cloth';
    if (hat < 0) return hat > -0.03 ? 'ink' : 'cloth';
    if (mask < 0) return min(disc(x + 0.1, y - 0.02, 0.08, 0.05), disc(x - 0.12, y + 0.04, 0.05, 0.08), disc(x - 0.3, y + 0.08, 0.07, 0.045)) < 0 ? 'ink' : 'mask';
    if (min(hat, coat, mask) < 0.025) return 'ink';
    return stroke(x, y, [-0.42, 0.8, -0.3, 0.45, -0.18, 0.15], 0.06) < 0 || stroke(x, y, [0.2, -0.55, 0.28, -0.9], 0.07) < 0 ? 'smear' : undefined;
  }
  if (front && (stroke(x, z, [0.27, 1.1, 0.3, 0.86], 0.07) < 0 || stroke(x, z, [-0.8, 0.52, -0.56, 0.42, -0.36, 0.46, -0.16, 0.32, 0.04, 0.24, 0.2, 0.3], 0.026) < 0)) return 'smear';
} };
const WATCH_BRIM = [-0.2, 0.3, 0, 0.32, 0.1, 0.58, 0.2, 0.45, 0.31, 0.52, 0.35, 0.16, 0.45, 0.04, 0.1, 0.2];
const watchallcaps = { paints: { panel: '#2a9068', hat: '#80503a', band: '#2a2024', mask: '#9aa8b4', eye: '#ffffff', ink: '#1c1a1e' }, mark(x, y, z) {
  if (z < 0.95) return;
  const panel = rect(x, y + 0.04, 0.55, 0.49, 0.14) < 0;
  x = (x + 0.02) / 1.18; y = (y + 0.04) / 1.16;
  if (poly(x, y, WATCH_BRIM) < 0) return abs(y - 0.31 + 0.32 * x) < 0.035 && x > -0.02 && x < 0.34 ? 'band' : 'hat';
  if (!panel) return;
  if (poly(x, y, [-0.12, 0.27, 0.32, 0.1, 0.24, -0.1, 0.08, -0.16, -0.04, 0.02]) < 0) return min(rect(x - 0.02, y - 0.13, 0.05, 0.03), rect(x - 0.19, y - 0.06, 0.045, 0.03)) < 0 ? 'eye' : 'mask';
  if (min(stroke(x, y, [-0.16, 0.18, -0.3, 0, -0.45, -0.22, -0.46, -0.46], 0.032), stroke(x, y, [-0.16, 0.14, -0.1, -0.12, 0.05, -0.45], 0.032), stroke(x, y, [0.32, -0.02, 0.43, -0.2, 0.42, -0.46], 0.032), stroke(x, y, [0.24, -0.16, 0.12, -0.3, 0.06, -0.46], 0.032), stroke(x, y, [-0.3, -0.12, -0.2, -0.22, -0.24, -0.46], 0.024)) < 0) return 'ink';
  return 'panel';
} };
const watchfrosty = { paints: { snow: '#fbfafc', hat: '#54545e', ink: '#221e26', scarf: '#c8283a', petal: '#ec7cb4', sky: '#4a9ce0', sea: '#2c66b4', straw: '#e0a828', stick: '#5c3830' }, mark(x, y, z) {
  if (z > 0.95 || (y < 0 && -y > abs(x))) {
    const w = z > 0.95 ? y : -0.72 - (1 - z) * 0.9;
    if (min(disc(x - 0.24, w - 0.16, 0.06), disc(x - 0.33, w - 0.1, 0.045)) < 0) return 'petal';
    const p = (x - 0.26) * 0.96 - (w - 0.2) * 0.26, q = (w - 0.2) * 0.96 + (x - 0.26) * 0.26;
    if (min(rect(p, q - 0.2, 0.17 + 0.1 * q, 0.22, 0.02), line(x, w, -0.18, 0.24, 0.42, 0, 0.045)) < 0) return q > 0.02 && q < 0.09 ? 'ink' : 'hat';
    const s = min(stroke(x, w, [-0.34, 0.16, -0.06, -0.08, 0.26, -0.26], 0.075), stroke(x, w, [-0.12, -0.16, -0.2, -0.5, -0.24, -0.84], 0.1));
    if (s < 0) return s > -0.024 ? 'ink' : 'scarf';
    if (min(disc(x + 0.02, w - 0.08, 0.034), disc(x - 0.18, w, 0.034)) < 0) return 'ink';
    if (disc(x - 0.07, w + 0.02, 0.045) < 0) return 'scarf';
    if (min(disc(x - 0.1, w - 0.02, 0.26, 0.19), disc(x + 0.12, w + 0.36, 0.48, 0.25)) < 0) return 'snow';
    if (min(line(x, w, -0.36, 0.36, -0.36, 0.62, 0.034), line(x, w, -0.48, 0.5, -0.22, 0.5, 0.034), disc(x - 0.5, w - 0.48, 0.045), disc(x + 0.56, w - 0.1, 0.04)) < 0) return 'sky';
    if (min(abs(disc(x + 0.36, w + 1.16, 0.13, 0.11)) - 0.028, line(x, w, 0.2, -1, 0.2, -1.28, 0.032), line(x, w, 0.06, -1.14, 0.34, -1.14, 0.032), disc(x - 0.4, w + 0.86, 0.04), disc(x + 0.62, w + 0.94, 0.04), disc(x - 0.48, w + 1.4, 0.045)) < 0) return 'sea';
    return;
  }
  if (x > 0) {
    if (line(y, z, 0.02, 0.44, 0.18, 0.72, 0.035) < 0) return 'stick';
    if (line(y, z, 0.18, 0.72, 0.28, 0.9, 0.085) < 0) return 'straw';
    if (min(disc(y + 0.4, z - 0.6, 0.045), disc(y + 0.32, z - 0.22, 0.045), line(y, z, 0.4, 0.3, 0.56, 0.46, 0.028), line(y, z, 0.4, 0.46, 0.56, 0.3, 0.028), disc(y - 0.6, z - 0.7, 0.04)) < 0) return 'sea';
  } else if (min(line(y, z, -0.4, 0.3, -0.4, 0.56, 0.03), line(y, z, 0.1, 0.5, 0.1, 0.8, 0.03)) < 0) return 'sky';
} };
// Two colors in one pour: the clear resin left at the back, with a dripping edge; the brows are painted.
const m132cherry = { paints: { gel: { c: '#ecc4cc', clear: 0.6 }, ink: '#1c181c' }, mark(x, y, z, m) {
  if (z > 0.9 && rect(abs(x) - 0.33, y - 0.52, 0.07, 0.024, 0.02) < 0) return 'ink';
  if (m === 'body' && y > 0.24 + 0.07 * sin(x * 13 + 1) + 0.6 * max(0, 1 - z) + (z < 0.95 ? 0.05 * sin(z * 16) : 0)) return 'gel';
} };
const m132band = { paints: { pale: '#ff8cae' }, mark(x, y, z, m) { if (m === 'body' && z > 0.97 && abs(y - 0.32) < 0.13 + 0.02 * sin(x * 8)) return 'pale'; } };
// Flames that sparkle: the glitter thins out over the front.
const fahrenheitglitter = { paints: { spark: { c: '#54283a', flake: '#ff86b0', density: 0.75 } }, mark(x, y, z, m) { if (m === 'flame') return 'spark'; } };
// Paint on the dog's mask.
const boomMark = (p, hit) => ({ paints: p, mark(x, y, z, m) { return N(y, z) > 0.2 ? hit(x, V(y, z), m) : undefined; } });
const boomRays = (u, w, k) => { const a = atan2(w, u); return (hypot(u * 1.1, w * 0.86) - k * (0.62 + 0.42 * abs(cos(a * 3.5 + 0.35)) ** 2 * (0.85 + 0.25 * cos(a * 3 + 1)))) * 0.55; };
const boomcoco = boomMark({ ink: '#1c1a1d' }, (x, v, m) => { if (m !== 'face') return; const d = boomRays(abs(x) - 0.38, v - 0.17, 0.29); return d > 0.03 && d < 0.07 ? 'ink' : undefined; });
const boomEss = (x, v) => stroke(x - 0.06, v - 0.52, [0.1, 0.13, 0, 0.17, -0.09, 0.1, -0.05, 0.02, 0.06, -0.02, 0.1, -0.1, 0.02, -0.17, -0.1, -0.13], 0.035) < 0;
const booms = boomMark({ patch: '#7c2028', ink: '#1d1a1e', cream: '#f4e8dc' }, (x, v, m) => {
  if (m === 'face' && x < 0.1 + 0.1 * v && v > -0.16 + 0.2 * (x + 0.6)) return boomEss(x, v) ? 'ink' : 'patch'; if (m === 'face' && boomEss(x, v)) return 'ink';
  if (x < 0 && m === 'star') return 'cream';
  if (x < 0 && m === 'mark') return 'ink';
});
const boomm = boomMark({ gold: '#f2c81c' }, (x, v, m) => { if (m === 'face' && stroke(abs(x), v, [0, 0.42, 0.02, 0.56, 0.08, 0.63, 0.13, 0.56, 0.15, 0.4], 0.032) < 0) return 'gold'; });
// Dollar signs on the lenses and in the eyes.
const wareaglerich = { paints: { cash: '#c8d428', ink: '#1c1a1e' }, mark(x, y, z, m) {
  const v = V(y, z), u = abs(x) - 0.36, w = v - 0.74, sgn = (p, q, k) => min(stroke(p / k, q / k, [0.8, 0.9, -0.6, 0.9, -0.7, 0.1, 0.7, -0.1, 0.6, -0.9, -0.8, -0.9], 0.3), line(p / k, q / k, 0, 1.5, 0, -1.5, 0.2)) < 0;
  if (m === 'lens' && sgn(u * (x < 0 ? -1 : 1), w, 0.085)) return 'cash';
  if (m === 'iris') return abs(abs(x) - 0.42) < 0.028 ? 'cash' : 'ink';
  if ((m === 'beak' || m === 'tip') && abs(v - 0.12) < 0.06 && abs(x) < 0.12 && N(y, z) > 0.66) return 'ink';
} };
// Coat patterns: the tabby with a white face and bib, and the calico.
const nekoashen = { paints: { dark: '#4c4c54', white: '#f4f2f4' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), a = abs(x), h = noise(x * 9, v * 9, n * 9, 3) * 0.1;
  if (m === 'leg') return a < 0.2 || (a > 0.36 && a < 0.46) ? 'white' : 'dark';
  if (m === 'tail') return abs(((x + 2) * 4) % 1 - 0.5) < 0.24 ? 'white' : 'dark';
  if (m !== 'body') return;
  if (n > 0.15) {
    if (v < -0.42) return a < 0.5 ? 'white' : undefined;
    if (v < 0.08 + h - 0.26 * a || (v < 0.44 && a < 0.12 + h - 0.12 * v)) return 'white';
    if (disc(a - 0.56, v - 0.12, 0.24 + h, 0.2 + h) < 0) return 'dark';
    if (v > 0.5 && a < 0.34 && abs(((x + 2) * 5.5) % 1 - 0.5) < 0.16) return 'dark';
  }
} };
const nekocalico = { paints: { brown: '#4a342c', orange: '#f2a834' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), h = noise(x * 8, v * 8, n * 8, 5) * 0.12;
  if (m === 'tail') return x < -0.12 && x > -0.36 ? 'brown' : x > 0.2 ? 'brown' : undefined;
  if (m !== 'body' && m !== 'ear') return;
  if (n > 0.15) {
    if (disc(x + 0.52, v - 0.42, 0.34 + h, 0.36 + h) < 0) return 'brown';
    if (disc(x - 0.54, v - 0.44, 0.42 + h, 0.42 + h) < 0) return 'orange';
    if (v > -0.45) return;
  }
  if (v < -0.4 && n > 0.15) return;
  const s = noise(x * 2.4 + 3, y * 2.4, z * 2.4, 11);
  return s > 0.6 ? 'brown' : s < 0.38 ? 'orange' : undefined;
} };
// The bloody gums behind the stitches.
const demoncatgums = { paints: { blood: '#c02c34' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'cheek' && v < -0.8 && v > -0.95 - 0.05 * sin(x * 21) && (abs(x + 0.52) < 0.16 || abs(x - 0.3) < 0.24)) return 'blood'; } };

// --- Inkblot Caps: Blank R1 -------------------------------------------------------------------------------------
// Dye runs over the top and down the sides: 'top' gets x and y, 'front' gets x and the height, 'side' gets y and the height.
const blankr1Part = (x, y, z) => (z > 1.09 ? 'top' : abs(x) > abs(y) ? 'side' : y < 0 ? 'front' : 'back');
const blankr1Cloud = (a, b, c, seed) => 0.6 * noise(a * 4.2, b * 6.5, c * 4, seed) + 0.4 * noise(a * 10, b * 14, c * 9, seed + 1);

const blankr1midnight = { paints: { cloud: '#1f4476', deep: '#173258', moon: '#f4f4ee', star: '#c8d4f0' }, mark(x, y, z) {
  const part = blankr1Part(x, y, z), w = part === 'front' ? y - (1.1 - z) : y;
  if (part === 'top') {
    if (max(hypot(x - 0.24, y - 0.36) - 0.12, 0.105 - hypot(x - 0.18, y - 0.39)) < 0) return 'moon';
    for (const [a, b] of [[-0.42, 0.5], [-0.2, 0.36], [0.5, 0.52], [-0.02, 0.58], [0.52, 0.28]]) if (hypot(x - a, y - b) < 0.027) return 'star';
  }
  const lump = part === 'side' ? 0.24 * (1 - abs(y + 0.1) / 0.8) : -0.26 + 0.68 * max(0, 1 - hypot((x - 0.22) / 0.8, (w + 0.2) / 0.46)) + 0.75 * max(0, 1 - hypot((x - 0.15) / 1.1, (w + 1.2) / 0.36));
  if (w > 0.2) return undefined;
  const k = 1.9 * blankr1Cloud(x, w * 0.8, z, 5) - 0.42 + lump;
  return k > 0.74 ? 'deep' : k > 0.6 ? 'cloud' : undefined;
} };

const blankr1heart = { paints: { meat: '#8a2846', dark: '#5c1834', ink: '#1f1419' }, mark(x, y, z) {
  if (blankr1Part(x, y, z) !== 'top') return undefined;
  const p = (x + 0.02) / 1.1, q = (y - 0.0) / 1.16, u = p * 0.97 - q * 0.22, v = q * 0.97 + p * 0.22;
  let d = min(disc(u, v + 0.0, 0.31, 0.33), poly(u, v, [-0.31, 0, 0.3, 0, 0.22, -0.34, 0.08, -0.54, -0.08, -0.48, -0.25, -0.28]));
  d = min(d, line(u, v, -0.06, 0.26, -0.14, 0.47, 0.042), line(u, v, 0.06, 0.28, 0.06, 0.5, 0.042), line(u, v, 0.16, 0.24, 0.25, 0.42, 0.042), line(u, v, 0.26, 0.08, 0.38, 0.12, 0.045));
  if (d > 0.03) return undefined;
  if (d > -0.028) return 'ink';
  if (stroke(u, v, [-0.26, 0.1, -0.12, 0.17, 0.04, 0.12, 0.12, -0.04, 0.26, -0.08], 0.022) < 0 || stroke(u, v, [-0.2, -0.24, 0.0, -0.2, 0.2, -0.16], 0.024) < 0 || stroke(u, v, [0.0, -0.2, -0.06, -0.38], 0.022) < 0) return 'ink';
  return noise(x * 8, y * 8, 1, 4) + 0.5 * u > 0.62 || v < -0.34 ? 'dark' : 'meat';
} };

const blankr1night = { paints: { wisp: '#5d6c74', cloud: '#aeb8bc', moon: '#f4f2e6', star: '#c4ccd0' }, mark(x, y, z) {
  const part = blankr1Part(x, y, z);
  if (part === 'top' && hypot(x + 0.02, y - 0.12) < 0.115) return 'moon';
  const [a, b] = part === 'side' ? [y + 3, z] : part === 'front' ? [x, z - 3] : [x, y];
  const i = floor(a * 9), j = floor(b * 9), h = noise(i * 5.7, j * 3.9, 1, 8);
  let lump = -0.22;
  if (part === 'top') lump = max(0.42 * (1 - hypot((x - 0.18) / 0.62, (y - 0.5) / 0.22)), 0.42 * (1 - hypot((x + 0.3) / 0.42, (y + 0.36) / 0.24)), -0.3);
  if (part === 'front') lump = max(0.4 * (1 - hypot((x - 0.05) / 0.75, (z - 0.55) / 0.2)), -0.3);
  if (part === 'side') lump = max(0.4 * (1 - hypot((y - 0.05) / 0.22, (z - 0.55) / 0.45)), -0.3);
  const k = 0.55 * noise(a * 4, b * 9, 2, 11) + 0.45 * noise(a * 11, b * 17, 2, 12) + lump;
  if (k > 0.78) return 'cloud';
  if (k > 0.62) return 'wisp';
  return h > 0.78 && hypot(a * 9 - i - 0.5, b * 9 - j - 0.5) < 0.24 ? 'star' : undefined;
} };

const blankr1calcifer = { paints: { gold: '#ffd458', amber: '#ffaa40', ember: '#f07038', ink: '#241418', white: '#fffaf0', lip: '#ec3454', tongue: '#ffa848' }, mark(x, y, z) {
  if (blankr1Part(x, y, z) !== 'front') return undefined;
  const w = z - 0.66, ax = abs(x - 0.01), e = hypot(ax - 0.32, w - 0.07);
  if (e < 0.165) return e > 0.135 || e < 0.045 ? 'ink' : 'white';
  const m = max(w + 0.18 - 0.25 * x * x, -(w + 0.5 - 1.5 * x * x), abs(x) - 0.38);
  if (m < 0.03) return m > -0.02 ? 'ink' : hypot(x / 0.24, (w + 0.5) / 0.16) < 1 ? 'tongue' : 'lip';
  const r = hypot(x * 1.15, w * 0.95 + 0.12) + 0.3 * (noise(x * 9, z * 9, 1, 3) - 0.5);
  return r < 0.48 ? 'gold' : r < 0.68 ? 'amber' : r < 0.86 ? 'ember' : undefined;
} };

const blankr1Folds = [[-0.7, 0.95, -0.5, 0.8, -0.56, 0.6, -0.36, 0.42, -0.44, 0.2], [-0.4, 1.02, -0.22, 0.86, -0.26, 0.66], [-0.2, 0.55, -0.02, 0.38, -0.08, 0.14], [-0.06, 1.0, 0.1, 0.84, 0.04, 0.64, 0.22, 0.46, 0.16, 0.26], [0.3, 1.0, 0.4, 0.8, 0.34, 0.62], [-0.84, 0.5, -0.7, 0.34, -0.74, 0.14]];
const blankr1scream = { paints: { bone: '#f3e8d0', brown: '#9a6c44', ink: '#15151a', grey: '#6a6a70', orange: '#e8843a', sand: '#ecc668', wood: '#8a4e2c', blue: '#26344e', foam: '#c4d0dc' }, mark(x, y, z) {
  const part = blankr1Part(x, y, z);
  if (part === 'front') {
    if (x > 0.62) return sin(z * 16 + x * 9) > 0.2 ? 'wood' : 'ink';
    for (const p of blankr1Folds) if (stroke(x, z, p, 0.035) < 0) return 'grey';
    return 'ink';
  }
  if (part === 'side') return x > 0 ? (sin(y * 17 + 3 * sin(z * 6)) > 0.35 ? 'foam' : y > 0.62 ? 'sand' : 'blue') : sin(y * 20 + z * 5) > 0.1 ? 'brown' : 'wood';
  if (part === 'back') return sin(z * 14 + 2 * sin(x * 4)) > 0 ? 'orange' : 'sand';
  // The head, leaning a little, between the hands.
  const p = x - 0.05, q = y - 0.12, a = 0.25 + 0.18 * q, h = disc(p, q, a, 0.42);
  if (disc(abs(p) - 0.105, q - 0.1, 0.045, 0.05) < 0) return 'ink';
  if (disc(p, q + 0.2, 0.08, 0.11) < 0) return disc(p, q + 0.2, 0.035, 0.06) < 0 ? 'brown' : 'ink';
  if (h < 0.0) return (h > -0.05 && q < 0.0) || line(p, q, 0, 0.0, 0.02, -0.05, 0.02) < 0 ? 'brown' : 'bone';
  if (h < 0.045) return q < 0.1 ? 'brown' : 'ink';
  const hand = min(stroke(x, y, [-0.36, -0.62, -0.34, -0.3, -0.26, 0.02, -0.27, 0.14], 0.045), stroke(x, y, [0.44, -0.62, 0.42, -0.3, 0.35, 0.0, 0.37, 0.12], 0.045));
  if (hand < 0.045) return hand < 0 ? 'bone' : 'brown';
  if (y > 0.52 + 0.05 * sin(x * 9)) return y > 0.62 ? 'orange' : 'sand';
  if (y < -0.3 && x > -0.4 && x < 0.45) return 'ink';
  if (x < -0.12) return abs(x + 0.5 + 0.4 * (y - 0.1)) < 0.04 || abs(x + 0.28 + 0.4 * (y - 0.1)) < 0.03 ? 'wood' : y > 0.2 && x > -0.5 ? 'orange' : 'ink';
  return x > 0.28 ? (sin(y * 15 + 5 * x) > 0.3 ? 'foam' : 'blue') : 'ink';
} };

// --- BasilKeys: Blank ---------------------------------------------------------------------------------------------
// Gold cracks of uneven width, poured under a thick clear coat.
const basilblankSeeds = Array.from({ length: 512 }, (_, i) => 0.15 + 0.7 * noise(i * 7.31, i * 3.17, i * 1.73, 21));
const basilblankveins = { paints: { gold: { c: '#d0a040', flake: '#f4dc8c', density: 0.25 } }, mark(x, y, z) {
  const a = x * 1.5 + 4.35, b = y * 1.5 + 4.2, c = z * 1.5 + 2.2, i = floor(a), j = floor(b), k = floor(c);
  let d = 9, e = 9;
  for (let p = i - 1; p < i + 2; p++) for (let q = j - 1; q < j + 2; q++) for (let r = k - 1; r < k + 2; r++) {
    const s = ((p & 7) * 64 + (q & 7) * 8 + (r & 7)) % 512, h = hypot(a - p - basilblankSeeds[s], b - q - basilblankSeeds[(s + 131) % 512], c - r - basilblankSeeds[(s + 277) % 512]);
    if (h < d) { e = d; d = h; } else if (h < e) e = h;
  }
  return e - d < 0.06 + 0.12 * max(0, min(1, 3 * noise(x * 1.4 + 3, y * 1.4, z * 1.4, 9) - 1.1)) ? 'gold' : undefined;
} };

// --- BasilKeys: Beta Gertie -----------------------------------------------------------------------------------------
// The pumpkin hen carries two leaves and a curl of vine behind her comb.
const betagertievine = { paints: { leaf: '#6cc82e', vein: '#3c8a1e' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.55) return undefined;
  const p = x + 0.36, q = y - 0.42, r = x - 0.24, s = y - 0.36;
  const a = max(hypot(p, q) - 0.34, 0.06 - hypot(p - 0.26, q + 0.24)), b = hypot(r, s) - 0.27;
  if (b < 0) return b > -0.035 || abs(r * 0.5 + s * 0.87 - 0.02) < 0.018 || abs(r * 0.9 - s * 0.3) < 0.018 ? 'vein' : 'leaf';
  if (a < 0) return a > -0.035 || min(abs(p * 0.8 + q * 0.6), abs(p * 0.1 + q), abs(p + q * 0.1)) < 0.017 ? 'vein' : 'leaf';
  return stroke(x, y, [0.16, 0.12, 0.13, -0.02, -0.02, -0.1, -0.22, -0.09, -0.3, 0.0, -0.22, 0.05], 0.045) < 0 ? 'leaf' : undefined;
} };

// --- Inkblot Caps: Stalker ---------------------------------------------------------------------------------------------
// The lid is a playing card in one color and carries an Ñ in the other.
const stalkerClub = (p, q, k) => min(hypot(p, q - 0.09 * k) - 0.075 * k, hypot(abs(p) - 0.085 * k, q + 0.03 * k) - 0.075 * k, max(abs(p) - 0.02 * k - 0.3 * max(0, -0.06 * k - q), abs(q + 0.08 * k) - 0.09 * k));
const stalkerace = { paints: { ink: '#1d1b20' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 1.06) return undefined;
  const at = write([['A', -0.58, 0.4, 0.2, 0.13, 0]]), low = write([['A', -0.58, 0.42, 0.13, 0.085, 0]]);
  return at(x, y) || low(-x, -y) || stalkerClub(x + 0.48, y - 0.12, 0.9) < 0 || stalkerClub(x - 0.02, y - 0.06, 1.7) < 0 || stalkerClub(-x + 0.51, -y - 0.22, 0.7) < 0 ? 'ink' : undefined;
} };
const stalkerenie = { paints: { sky: { c: '#6cc4f0', glow: '#8cd8ff' }, rose: { c: '#f07aa0', glow: '#ff9cbc' } }, mark(x, y, z, m) {
  if (m !== 'body' || z < 1.06) return undefined;
  if (stroke(x, y, [-0.44, 0.02, -0.44, 0.3, -0.12, 0.02, -0.12, 0.3], 0.048) < 0) return 'sky';
  return stroke(x, y, [-0.46, 0.43, -0.34, 0.5, -0.22, 0.43, -0.1, 0.5], 0.04) < 0 ? 'rose' : undefined;
} };

// --- KrakenKap: Cacodemon v2: orange roots under the horns, patina, a yellow crest -------------------
const cacohornroots = { paints: { ember: '#f0861c' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z); if (disc(abs(x) - 0.68, v - 0.56 - 0.04 * noise(x * 9, v * 9, 1, 2), 0.27, 0.2) < 0) return 'ember'; } };

const cacopatina = { paints: { copper: { c: '#8c5238', metal: true } }, mark(x, y, z, m) { if (m === 'body' || m === 'bump' || m === 'ridge') return 0.8 * noise(x * 6, y * 6, z * 6, 7) + 0.5 * noise(x * 15, y * 15, z * 15, 3) > 0.76 ? 'copper' : undefined; } };

const cacodaisy = { paints: { petal: '#f0cc1c' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z); if (min(line(x, v, 0, 0.98, 0, 0.8, 0.05), line(abs(x), v, 0, 0.98, 0.12, 0.84, 0.05)) < 0) return 'petal'; } };

// --- KrakenKap: Kong: pupils, frosted hair -----------------------------------------------------------
const kongpupils = { paints: { ink: '#26222a' }, mark(x, y, z, m) { if ((m === 'eye' || m === 'eye2') && disc(abs(x) - 0.45, V(y, z) - 0.09, 0.075, 0.1) < 0) return 'ink'; } };

const kongmono = { paints: { ink: '#28272b', frost: '#c8c8d0' }, mark(x, y, z, m) {
  const v = V(y, z), a = atan2(x, v + 0.1), r = hypot(x, v + 0.1);
  if (m === 'hair') return noise(a * 13, r * 2.4, z, 5) + 0.9 * max(0, r - 0.92) + 0.5 * max(0, -N(y, z)) > 0.72 ? 'ink' : undefined;
  if (m === 'sprig') return noise(x * 9, y * 9, z * 9, 4) > 0.68 ? 'ink' : undefined;
  if (m === 'body' && N(y, z) > 0.4 && abs(x) < 0.2 && v > 0.22 && v < 0.5 && noise(x * 22, v * 5, 1, 3) > 0.62) return 'frost';
} };

// --- KrakenKap: BuBloe: painted fingers and drops ----------------------------------------------------
const bubloemictlan = { paints: { red: '#dc2c20', sky: '#48b8e4', lilac: '#9c78c4', gold: '#f4b41c', orange: '#f08424', milk: '#f6f5f2' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'glove') return x < 0 ? (v > 0.2 ? (x < -0.84 ? 'sky' : x < -0.69 ? 'red' : 'gold') : x > -0.62 ? 'orange' : undefined) : (v > -0.36 ? 'red' : v < -0.52 ? 'orange' : undefined);
  if (m === 'drip') return v < -0.84 ? 'lilac' : v < -0.74 ? 'sky' : undefined;
  if (m === 'splat') return x + v < -0.62 ? 'lilac' : v > -0.86 ? 'orange' : undefined;
  if (m === 'star') return hypot(x - 0.08, v + 0.36) < 0.09 ? 'gold' : undefined;
  if (m === 'skull') { if (disc(x + 0.78, v - 0.7, 0.07, 0.05) < 0 || disc(x - 0.42, v - 0.88, 0.09, 0.05) < 0) return 'gold'; if (disc(x + 0.78, v - 0.56, 0.06) < 0) return 'orange'; if (disc(x + 0.34, v - 0.48, 0.06) < 0 || disc(x - 0.3, v - 0.55, 0.05) < 0) return 'red'; if (disc(x - 0.5, v - 0.56, 0.16, 0.1) < 0) return 'milk'; }
} };

const bubloemoon = { paints: { milk: '#f4ece4' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'mouth' || m === 'tongue' || m === 'star') { const p = x - 0.12, q = v + 0.3, r = hypot(p, q), t = r / 0.23 - atan2(q, p) / (2 * PI); return r < 0.7 && t - floor(t) < 0.45 ? 'milk' : undefined; }
  if (m === 'skull') { for (let i = 0; i < 3; i++) if (disc(x + 0.86 - 0.14 * i, v - 0.5 + 0.01 * i, 0.045, 0.08) < 0 || disc(x - 0.36 - 0.1 * i, v - 0.55 - 0.06 * i, 0.035, 0.07) < 0) return 'milk'; }
} };

const bubloespots = { paints: { milk: '#f8dcec', gold: '#ecd454' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'skull' && (disc(x + 0.66, v - 0.44, 0.13, 0.05) < 0 || disc(x - 0.42, v - 0.62, 0.12, 0.07) < 0)) return 'milk'; } };

const bubloedaisy = { paints: { petal: '#f6f5f2', gold: '#f4c41c' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'skull' || m === 'socket') {
    const p = x - 0.14, q = v - 0.76, r = hypot(p, q);
    if (disc(x + 0.5, v - 0.63, 0.17, 0.19) < 0) return 'gold';
    if (r < 0.09) return 'gold';
    if (r < 0.24 + 0.05 * cos(atan2(q, p) * 9)) return 'petal';
  }
  if (m === 'drip' && v < -0.8) return 'gold';
} };

// --- MUBAI: Pilot Duck: camouflage, lit lenses, a dotted scarf, a pumpkin on the ear -----------------
const duckcamo = { paints: { sand: '#c8ac94', ink: '#22261e' }, mark(x, y, z, m) { if (m !== 'body') return; const a = noise(x * 5, y * 5, z * 5, 21), b = noise(x * 5.4, y * 5.4, z * 5.4, 8); return a > 0.62 ? 'sand' : b > 0.62 ? 'ink' : undefined; } };

const ducklenses = { paints: { pink: '#f07cc0', mint: '#8ce8d8' }, mark(x, y, z, m) { if (m !== 'lens') return; const h = noise(x * 9, y * 9, z * 9, 3); return h > 0.6 ? 'mint' : h < 0.42 ? 'pink' : undefined; } };

const duckdots = face({ dot: '#f4d43c' }, (x, v, ax, m) => { if (m === 'scarf' && (disc(x + 0.44, v + 0.76, 0.09, 0.075) < 0 || disc(x - 0.22, v + 0.9, 0.09, 0.075) < 0)) return 'dot'; });

const duckjack = { paints: { ink: '#2c1a20', scar: '#5c1820' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'face') { if (min(line(x, v, 0, 0.3, 0, 0.62, 0.022), line(x, v, -0.09, 0.4, 0.09, 0.42, 0.02), line(x, v, -0.09, 0.5, 0.09, 0.52, 0.02)) < 0) return 'scar'; return; }
  if (m === 'pad' && abs(y + 0.12) < 0.34 && z > 0.18) { const p = y + 0.12, q = z - 0.48; if (disc(abs(p) - 0.12, q - 0.09, 0.055, 0.075) < 0 || disc(p, q + 0.02, 0.03) < 0 || abs(q + 0.13 - 0.8 * p * p) < 0.025 && abs(p) < 0.2) return 'ink'; }
} };

// --- MUBAI: BB-Bear v2: a spotted bottle, red cheeks -------------------------------------------------
const bearcowspots = { paints: { milk: '#fbf9fa' }, mark(x, y, z, m) { if (m === 'bottle') return noise(x * 13 + 3, V(y, z) * 11, 1, 11) > 0.58 ? 'milk' : undefined; } };

const bearblush = { paints: { red: '#e0382c' }, mark(x, y, z, m) { if (m === 'fur' && disc(abs(x) - 0.55, V(y, z) - 0.14, 0.13, 0.11) < 0 && N(y, z) > 0) return 'red'; } };

const LIONJIANGSHI_SPOTS = [-0.38, -0.02, 0.03, -0.3, -0.3, 0.045, -0.14, -0.46, 0.05, 0.04, -0.2, 0.035, 0.12, 0.02, 0.03, 0.36, -0.24, 0.04, 0.3, -0.42, 0.035, 0.42, -0.02, 0.03, -0.05, 0.06, 0.025, -0.44, -0.2, 0.03, -0.9, -0.06, 0.045, -0.78, -0.2, 0.05, -0.66, -0.44, 0.055, -0.6, -0.32, 0.035, 0.84, -0.02, 0.05, 0.92, -0.16, 0.04, 0.72, -0.36, 0.05, 0.64, -0.5, 0.04];
/** Blood spattered over the face and the curls. */
const lionjiangshi = face({ blood: '#a01c38' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'curl') return;
  for (let i = 0; i < LIONJIANGSHI_SPOTS.length; i += 3) if (hypot(x - LIONJIANGSHI_SPOTS[i], (v - LIONJIANGSHI_SPOTS[i + 1]) * 0.85) < LIONJIANGSHI_SPOTS[i + 2]) return 'blood';
});
/** The small gem differs from the big one. */
const lionzerotwo = face({ bead: '#46b85c', drop: '#f27c9c' }, (x, v, ax, m) => (v > 0.76 ? undefined : m === 'gem' ? 'bead' : m === 'stone' ? 'drop' : undefined));
/** Petals painted on the cheeks. */
const lionmictlan = face({ bead: '#ee7a34', drop: '#eab43c', pink: '#f4408c', gold: '#e8b43c' }, (x, v, ax, m) => {
  if (v < 0.76 && m === 'gem') return 'bead';
  if (v < 0.76 && m === 'stone') return 'drop';
  if (m !== 'face') return;
  if (line(ax, v, 0.38, -0.3, 0.38, -0.42, 0.036) < 0) return 'gold';
  if (min(line(ax, v, 0.29, -0.34, 0.33, -0.45, 0.034), line(ax, v, 0.47, -0.32, 0.43, -0.43, 0.034)) < 0) return 'pink';
});
/** An arrow under each eye, pointing up at it. */
const lionhyper = face({ teal: '#1fa2b4' }, (x, v, ax, m) => (m === 'face' && min(line(ax, v, 0.25, -0.24, 0.31, -0.42, 0.026), line(ax, v, 0.25, -0.24, 0.17, -0.31, 0.026), line(ax, v, 0.25, -0.24, 0.35, -0.28, 0.026)) < 0 ? 'teal' : undefined));

/** Blood running from under the cloth, on one side only. */
const blindstreaks = (x, v) => min(line(x, v, -0.42, 0.14, -0.38, -0.22, 0.028), line(x, v, -0.32, 0.14, -0.29, -0.1, 0.026)) < 0;
const blindtears = face({ blood: '#c8202c' }, (x, v, ax, m) => (m === 'face' && blindstreaks(x, v) ? 'blood' : undefined));
const blindstitch = face({ blood: '#c0202c', thread: '#8c2430' }, (x, v, ax, m) => {
  if (m === 'face') return blindstreaks(x, v) ? 'blood' : undefined;
  if (m !== 'band') return;
  const p = ax - 0.3, q = v - 0.3 + 0.1 * x;
  return min(line(p, q, -0.08, -0.09, 0.08, 0.09, 0.024), line(p, q, -0.08, 0.09, 0.08, -0.09, 0.024)) < 0 ? 'thread' : undefined;
});
const blindsan = face({ blood: '#c4203c' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  return min(poly(x, v, [-0.24, 0.7, -0.08, 0.68, -0.13, 0.48]), poly(x, v, [-0.48, 0.16, -0.24, 0.14, -0.32, -0.18]), poly(x, v, [0.24, 0.1, 0.48, 0.08, 0.38, -0.24])) < 0 ? 'blood' : undefined;
});
/** Rows of small rust-red marks, like writing, on brow and cheeks. */
const blindgrit = face({ rust: '#a4583c' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (v > 0.52) return min(line(x, v, -0.06, 0.62, -0.06, 0.78, 0.02), line(x, v, 0.1, 0.66, 0.1, 0.76, 0.018), line(x, v, -0.2, 0.6, -0.2, 0.68, 0.018)) < 0 ? 'rust' : undefined;
  if (ax < 0.17 || v > 0.12) return;
  const r = floor((v + 1) / 0.085), k = (v + 1) / 0.085 - r;
  return k < 0.45 && noise(x * 11, r * 3.7, 1, 5) > 0.56 ? 'rust' : undefined;
});

/** The blue only reaches the lower half of the snout. */
const badpigblue = face({ lilac: '#b8a2cc' }, (x, v, ax, m) => (m === 'snout' && v > 0.04 + 0.16 * noise(x * 7, v * 7, 1, 4) ? 'lilac' : undefined));

/** Two coats of paint running down over each other below the eyes. */
const pigeonfriend = face({ pale: '#a6a5ae', black: '#1e1c22', yellow: '#ffd838' }, (x, v, ax, m, X, y, z) => {
  if (m !== 'body') return;
  if (v > 0) return noise(x * 6, v * 6, 2, 8) > 0.77 ? 'pale' : undefined;
  if (ax > 0.86 || z < 0.14) return;
  const edge = -0.12 - 0.12 * abs(sin(x * 4.2 + 0.5)) - 0.05 * noise(x * 8, 0, 0, 3);
  if (v > edge) return v < edge + 0.14 ? 'pale' : undefined;
  const drip = -0.5 - 0.3 * noise(x * 7, 1, 0, 4) - (abs(sin(x * 7 + 0.8)) > 0.7 ? 0.24 : 0) + 0.35 * ax * ax;
  return v < drip ? 'yellow' : 'black';
}, -0.6);
/** A white blaze over the beak, a white spot under one eye. */
const pigeonbtggf = face({ white: '#eceae8' }, (x, v, ax, m) => (m === 'body' && min(line(x, v, 0.02, 0.86, -0.02, 0.5, 0.05), line(x, v, -0.24, 0.84, 0.2, 0.78, 0.045), disc(x - 0.7, v + 0.06, 0.09)) < 0 ? 'white' : undefined));
/** Shredded banknotes in clear resin. */
const pigeoncash = { paints: { note: '#a9ae90', pale: '#c6c6aa', ink: '#6f7a5e', dark: '#363a30' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const [u, w] = flat(x, y, z);
  for (let i = 0; i < 5; i++) {
    const a = i * 0.67 + 0.3, p = u * cos(a) + w * sin(a), q = w * cos(a) - u * sin(a), k = p / 0.34 + i * 0.37, j = floor(k), h = noise(j * 3.3 + i, floor(q / 0.9 + j * 0.3) * 2.7, i, 9);
    if (h > 0.58 && k - j < 0.42) { const s = q / 0.09; return (k - j < 0.07 || (h > 0.78 && s - floor(s) < 0.4)) ? 'ink' : i & 1 ? 'note' : 'pale'; }
  }
  return noise(x * 4, y * 4, z * 4, 5) > 0.56 ? 'dark' : undefined;
} };
const pigeontest = face({ teal: '#27a4a4' }, (x, v, ax, m) => (m === 'body' && min(disc(x + 0.56, v - 0.42, 0.12), disc(x + 0.5, v + 0.12, 0.1, 0.09), disc(x + 0.14, v + 0.62, 0.12, 0.1), disc(x - 0.5, v + 0.36, 0.13, 0.1), disc(x - 0.36, v - 0.06, 0.09), disc(x - 0.2, v - 0.55, 0.08)) < 0 ? 'teal' : undefined));

/** Red and green confetti, thickest at the crown. */
const digmanfestive = { paints: { red: '#cc2e34', dark: '#6c2428', green: '#1f5c40' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'foot') return;
  const k = 5.4, i = floor(x * k), j = floor(y * k), l = floor(z * k), h = noise(i * 5.7, j * 3.9, l * 4.3, 2), g = noise(i * 3.1, j * 7.3, l * 5.1, 6);
  if (g < (z > 1.35 ? 0.42 : 0.62)) return;
  return hypot(x * k - i - 0.5, y * k - j - 0.5, z * k - l - 0.5) < 0.42 ? (h > 0.55 ? 'red' : h > 0.42 ? 'dark' : 'green') : undefined;
} };

// --- Unbranded.caps: Special Editions
const specialV = (y, z) => y * cos(0.42) + (z - 0.94) * sin(0.42);
const specialface = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'body' && (z - 0.94) * cos(0.42) - y * sin(0.42) > -0.05 ? draw(x, specialV(y, z), abs(x)) : undefined; } });
const specialeva = specialface({ gold: '#dcb040' }, (x, v) => { if (stroke(x, v, [-0.24, -0.1, -0.2, -0.4], 0.055) < 0 || stroke(x, v, [0.3, -0.1, 0.31, -0.32], 0.055) < 0 || disc(x + 0.52, v - 0.02, 0.05, 0.1) < 0 || disc(x - 0.56, v - 0.06, 0.07, 0.06) < 0) return 'gold'; });
const specialPuzzle = (x, v, a, b, k) => { const p = (x - a) * 0.88 + (v - b) * 0.47, q = (v - b) * 0.88 - (x - a) * 0.47; return min(rect(p, q, 0.6 * k, 0.6 * k, 0.05), hypot(abs(p) - 0.8 * k, q) - 0.3 * k, hypot(p, abs(q) - 0.8 * k) - 0.3 * k); };
const specialjingle = specialface({ silver: { c: '#a8a49c', flake: '#f4f4f4', density: 0.4 }, gold: { c: '#d0a048', flake: '#fff0b8', density: 0.4 }, white: '#f6e8ee', pink: '#ec9cb4' }, (x, v, ax) => {
  if (stroke(x, v, [-0.26, -0.1, -0.22, -0.42], 0.065) < 0) return 'gold';
  if (abs(v - 0.16 - 0.03 * sin(x * 14)) < 0.06 + 0.05 * max(0, ax - 0.4) && ax < 0.74) return 'silver';
  if (specialPuzzle(x, v, 0.32, 0.6, 0.17) < 0) return 'white';
  if (min(specialPuzzle(x, v, 0.46, -0.16, 0.14), specialPuzzle(x, v, 0.6, 0.0, 0.1)) < 0) return 'pink';
});
const specialjangle = specialface({ gold: { c: '#dca830', flake: '#fff0a8', density: 0.4 }, white: '#ffffff', blue: '#7cc8ec' }, (x, v) => {
  const p = abs(x) - 0.28; if (max(abs(p) - 0.13 + 0.25 * max(0, -v - 0.15), -0.46 - v, v - 0.02) < 0) return 'gold';
  if (min(specialPuzzle(x, v, 0.2, 0.6, 0.15), specialPuzzle(x, v, 0.34, 0.44, 0.11)) < 0) return 'white';
  if (x > 0.5 && x < 0.72 && abs(v + 0.02) < 0.16 && sin(v * 50) > 0) return 'blue';
  if (disc(x + 0.52, v - 0.08, 0.07, 0.1) < 0) return 'blue';
});

// --- Unbranded.caps: Bread
const breadface = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'face' ? draw(x, specialV(y, z), abs(x)) : undefined; } });
// Wet jam catches the light along one edge.
const breadGlint = (x, v) => stroke(x, v, [0.62, 0.3, 0.6, -0.1, 0.62, -0.5], 0.03 + 0.02 * sin(v * 7)) < 0;
const breadjam = breadface({ pale: { c: '#ff4858', matte: true }, glint: '#f8a898' }, (x, v, ax) => { if (disc(ax - 0.27, v - 0.12, 0.085, 0.17) < 0) return 'pale'; if (breadGlint(x, v)) return 'glint'; });
const breadplain = breadface({ glint: '#f8a898', white: '#ffecc8' }, (x, v) => { if (breadGlint(x, v)) return 'glint'; if (stroke(x, v, [-0.1, 0.62, 0.1, 0.56, 0.3, 0.6], 0.05) < 0) return 'white'; });
const breadpuff = breadface({ black: '#100e12', teal: '#107c9c', shine: '#d8f0f4', rim: '#14485c', smile: '#f6dce4' }, (x, v, ax) => {
  const p = x > 0 ? x - 0.27 : x + 0.27, q = v - 0.12;
  if (disc(p + 0.03, q - 0.11, 0.045, 0.06) < 0) return 'shine';
  const e = disc(p, q, 0.14, 0.23); if (e < -0.03) return 'teal'; if (e < 0) return 'rim';
  if (max(abs((ax - 0.5) - 0.3 * (v - 0.6)) * 0.88 + (v - 0.6) * 0.45 - 0.07, 0.5 - v) < 0) return 'black';
  if (abs(v + 0.24 - 0.9 * x * x) < 0.022 && ax < 0.15) return 'smile';
});

// --- Zouabi Co.: PoChan
const pochanfaceless = face({ plum: '#8c4490' }, (x, v, ax, m) => { if (m !== 'face') return; if (max(disc(ax - 0.44, v - 0.44, 0.1, 0.2), 0.42 - v) < 0 || disc(ax - 0.52, v + 0.06, 0.17, 0.13) < 0) return 'plum'; });

// --- Zy.cap: Blanktronault
const blankStar = (p, q, r) => hypot(p, q) - r * (0.45 + 0.55 * abs(cos(2 * atan2(q, p))) ** 3);
const blankdark = { paints: { pale: '#b8bec2', star: '#dfe3e5', grey: '#80888e' }, mark(x, y, z, m) {
  if (m !== 'body') return; const [u, w] = flat(x, y, z);
  if (z < 0.95) {
    const s = abs(x) > abs(y) ? [[-0.1, 0.55, 0.26], [-0.62, 0.2, 0.12], [0.6, 0.7, 0.16]] : [[-0.42, 0.55, 0.22], [0.42, 0.26, 0.2]], a = abs(x) > abs(y) ? y : x;
    for (const [c, d, r] of s) if (blankStar((a - c) * 0.9 + (z - d) * 0.4, (z - d) * 0.9 - (a - c) * 0.4, r) < 0) return 'star';
  }
  return blankdots(x, y, z) ?? (noise(u * 2.4 + w, w * 4, 2, 9) > 0.8 ? 'grey' : undefined);
} };
const blankdots = speck(['pale', 'grey', 'pale'], 3.4, 0.26, 21);
const blankspecks = speck(['teal', 'teal', 'orange', 'red', 'grey'], 4.6, 0.26, 33);
const blankmilky = { paints: { teal: '#20a898', orange: '#f07430', red: '#d8402c', grey: '#989ca0', white: '#e6e6e6', gold: '#f0b41c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (x > abs(y) && z < 0.95) {
    const p = (y + 0.1) * 0.8 + (z - 0.5) * 0.6, q = (z - 0.5) * 0.8 - (y + 0.1) * 0.6;
    if (disc(p, q, 0.3, 0.16) < 0) return hypot(p - 0.05, q) < 0.07 ? 'grey' : 'white'; if (max(abs(q) - 0.24, abs(p + 0.22) - 0.1) < 0) return 'gold';
  }
  if (y < -abs(x) && z < 0.95 && min(abs(hypot(x + 0.16, z - 0.26) - 0.1), abs(hypot(x - 0.42, z - 0.5) - 0.09)) < 0.03) return 'grey';
  return blankspecks(x, y, z);
} };
const blanklight = { paints: { dark: '#2a3034', mid: '#5a646c', white: '#f2f1ee', red: '#d42020', gold: '#f4c41c' }, mark(x, y, z, m) {
  if (m === 'moon' || m === 'crater') {
    // Here the legs lie over the moon.
    const leg = min(line(x, y, 0.1, -0.1, 0.26, -0.34, 0.1), line(x, y, 0.16, 0.0, 0.5, -0.08, 0.1));
    if (leg < 0) { const r = hypot(x - 0.08, y + 0.02); return abs(r - 0.32) < 0.025 ? 'red' : abs(r - 0.21) < 0.04 ? 'gold' : 'white'; } return;
  }
  if (m === 'body') return blankblots(x, y, z);
} };
const blankblots = speck(['dark', 'mid', 'dark'], 2.7, 0.27, 45);

// --- Zy.cap: Gozbat
const gozbatspots = speck(['dot'], 7.5, 0.34, 12);
const gozbatmono = { paints: { dot: '#3c4046' }, mark(x, y, z, m) { return m === 'back' ? gozbatspots(x, 5, V(y, z)) : undefined; } };

// --- Zy.cap: Nifffy
const nifffyChecks = (x, y, z) => (floor(atan2(y - 0.1, abs(x)) * 3.4 + 20) + floor(z * 4.6 + 0.3)) & 1;
const nifffyLeaf = (p, q, r) => hypot(p, q) - r * (0.42 + 0.58 * abs(cos(2.5 * atan2(p, q))) ** 2);
const nifffykimetsu = { paints: { brown: '#8c4830', red: '#dc2c50', pink: '#e0507c', tip: '#b03c70' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'cloak') return nifffyChecks(x, y, z) ? 'brown' : undefined;
  if (m === 'belly') { if (min(nifffyLeaf(x + 0.24, v + 0.56, 0.2), nifffyLeaf(x - 0.38, v + 0.3, 0.15)) < 0) return 'red'; return; }
  if (m === 'hair') return sin(x * 32) < -0.5 || v < 0.6 ? 'tip' : undefined;
  if (m === 'face') { if (nifffyLeaf(x - 0.36, v - 0.68, 0.17) < 0) return 'red'; if (disc(ax - 0.35, v - 0.45, 0.185) < 0) return 'pink'; }
} };
const nifffynavy = { paints: { sky: '#3c98d0', dot: '#3cc0b8', vein: '#d0ecf4', red: '#d8283c', wine: '#c81c50', plum: '#6c34a4' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'cloak') return nifffyChecks(x, y, z) ? 'wine' : undefined;
  if (m === 'belly') return sin(atan2(v - 0.02, x) * 13) > 0.35 ? 'sky' : undefined;
  if (m === 'face') return sin(hypot(ax - 0.33, v - 0.42) * 30) > 0.3 ? 'sky' : undefined;
  if (m === 'hair') return sin(x * 32) < -0.2 ? 'red' : undefined;
  if (m === 'body' || m === 'arm') { const a = noise(x * 4, y * 4, z * 4, 8); return abs(a - 0.5) < 0.03 ? 'vein' : navyDots(x, y, z); }
} };
const navyDots = speck(['dot'], 7, 0.24, 14);

// --- Booper-Omniclectic: Grumbles
const grumblesvander = face({ blue: '#74b4dc', pink: '#ec58d8', dark: '#1e1e1c' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'iris') return x < 0 ? 'blue' : undefined;
  if (m !== 'face' && m !== 'fringe') return;
  if (stroke(x, v, [0.66, 0.2, 0.5, -0.12, 0.34, -0.2, 0.44, -0.4, 0.4, -0.62], 0.05 + 0.03 * sin(v * 60)) < 0) return 'pink';
  if (stroke(x, v, [0.02, 0.62, 0.1, 0.48], 0.04) < 0 || stroke(x, v, [-0.64, 0.08, -0.6, -0.16], 0.06) < 0) return 'pink';
});

// Winter Wok: a knitted pattern of snow on the coat; black pupils that don't quite agree.
const winterwoksweater = { paints: { snow: '#f2e6e6' }, mark(x, y, z, m) {
  if (m !== 'body') return; const u = abs(x) > abs(y) ? y : x, r = floor(z / 0.15), p = u / 0.17 + (r & 1) * 0.5, q = z / 0.15 - r - 0.5;
  if (z > 1) return hypot(x / 0.24 - round(x / 0.24), y / 0.24 - round(y / 0.24)) < 0.17 ? 'snow' : undefined;
  return abs(p - round(p)) + abs(q) < 0.32 ? 'snow' : undefined;
} };
const winterwokkenny = face({ ink: '#1c1a1e' }, (x, v, ax, m) => (/eye|glint/.test(m) && hypot(ax - 0.29, v - 0.13) < 0.062 ? 'ink' : undefined));

// Blue-eyes Toon Dragon, Mictlan: every tooth and claw in another neon color. Each spot takes the color of the nearest one.
const TOON_DRAGON_NEON = {
  tooth: [[-0.98, -0.4, 'green'], [-0.78, -0.33, 'pink'], [-0.54, -0.2, 'blue'], [-0.32, -0.12, 'orange'], [-0.14, 0.02, 'violet'], [-0.03, 0.19, 'pink'], [0.06, 0.0, 'violet'], [0.02, -0.2, 'blue'], [-0.12, -0.45, 'orange'], [-0.34, -0.66, 'pink']],
  claw: [[-0.97, -0.88, 'green'], [-0.74, -0.88, 'pink'], [-0.51, -0.88, 'orange'], [0.27, -0.88, 'green'], [0.48, -0.88, 'blue'], [0.68, -0.88, 'pink'], [0.89, -0.88, 'orange'], [0.4, 0.15, 'blue'], [0.68, 0.33, 'green'], [0.94, 0.07, 'pink'], [0.7, -0.27, 'orange'], [-0.04, 0.44, 'green']],
};
const toondragonmictlan = { paints: { green: '#7ce488', pink: '#f43c8c', orange: '#f98c30', blue: '#4c70e4', violet: '#9c4ce0' }, mark(x, y, z, m) {
  const l = TOON_DRAGON_NEON[m]; if (!l) return; const v = V(y, z); let d = 9, c; for (const [a, b, name] of l) { const e = hypot(x - a, v - b); if (e < d) { d = e; c = name; } } return c;
} };

// Blue-eyes Toon Dragon, EVA 01: the claws of the right foot are yellow, the rest orange.
const toondragoneva = { paints: { yellow: '#fcec38' }, mark(x, y, z, m) { return m === 'claw' && x > 0 && y < -0.7 && z < 0.7 ? 'yellow' : undefined; } };

// Capybara: pale patches on the flanks; a cow's markings with a curl on either side, and a chick for a fruit.
const capybaraspots = { paints: { pale: '#e8c48c' }, mark(x, y, z, m) { return m === 'fur' && abs(x) > 0.5 && min(hypot(y - 0.1, z - 0.62) - 0.14, hypot(y + 0.06, z - 0.86) - 0.08, hypot(y - 0.32, z - 0.86) - 0.09) < 0.05 * noise(y * 9, z * 9, 1, 4) ? 'pale' : undefined; } };
const capybaracow = { paints: { white: '#fbf8f2', curl: '#f0a0b4', ink: '#241c20', cheek: '#f490ac' }, mark(x, y, z, m) {
  const ax = abs(x);
  if (m === 'fruit') { if (y > 0.2) return; if (hypot(ax - 0.17, z - 1.92) < 0.05) return 'ink'; if (disc(x, z - 1.84, 0.065, 0.045) < 0 || hypot(ax - 0.28, z - 1.8) < 0.06) return 'cheek'; return; }
  if (m !== 'fur') return;
  if (ax > 0.5 && z < 1.12) { const p = y - 0.3, q = z - 0.76, r = hypot(p, q), a = atan2(q, p) / (2 * PI), k = r / 0.13 - a; if (r < 0.33 && abs(k - round(k)) < 0.24) return 'curl'; if (r < 0.36) return; }
  return noise(x * 2.2 + 4, y * 2.2, z * 2.2, 6) > 0.6 ? 'white' : undefined;
} };

// Yutu: gold swirls by the eye and on the haunch; violet stars.
const yutuswirls = { paints: { gold: '#c88c1c' }, mark(x, y, z, m) {
  if (m !== 'body') return; const p = -0.69 * x - 0.724 * y, q = abs(0.724 * x - 0.69 * y), a = hypot(p + 0.02, z - 1.2), b = hypot(p + 0.45, z - 0.72);
  return q > 0.4 && ((a < 0.24 && p < 0 && abs(a / 0.09 - round(a / 0.09)) < 0.22) || (b < 0.36 && abs(b / 0.11 - round(b / 0.11)) < 0.22)) ? 'gold' : undefined;
} };
const yutustars = { paints: { violet: '#8c84dc' }, mark(x, y, z, m) {
  if (m !== 'body') return; const p = -0.69 * x - 0.724 * y, q = abs(0.724 * x - 0.69 * y); if (q < 0.4) return;
  const star = (a, b, r) => { const s = abs(p - a), t = abs(z - b); return s ** 0.5 + t ** 0.5 < r ** 0.5; }; return star(-0.42, 0.92, 0.22) || star(-0.7, 1.2, 0.12) || star(-0.15, 1.12, 0.1) ? 'violet' : undefined;
} };

// Hindsight: black cracks running down from the nut and through both eyes, and one from the nose.
const hindsightcracks = face({ crack: '#1d1b1e' }, (x, v) => {
  const j = 0.03 * sin(v * 17);
  if (v < 0.3 && stroke(x + j, v, [-0.42, 0.3, -0.45, -0.3, -0.5, -0.5, -0.62, -0.74], v > -0.3 ? 0.05 : 0.026) < 0) return 'crack';
  if (v < 0.3 && stroke(x + j, v, [0.42, 0.3, 0.46, -0.3, 0.55, -0.5, 0.7, -0.78], v > -0.3 ? 0.05 : 0.026) < 0) return 'crack';
  if (stroke(x + j, v, [0.12, -0.46, 0.16, -0.62, 0.02, -0.96], 0.035) < 0 || stroke(x, v, [0.14, -0.72, 0.24, -0.95], 0.025) < 0) return 'crack';
});

// Hindsight by Violence: blue tears over a black face, dark irises, and a red burst in the glass.
const hindsightviolence = { paints: { tear: '#3ca4dc', iris: '#26282e', burst: '#e4442c' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'glass') { const a = atan2(y - 0.3, x), r = hypot(x, y - 0.3); return r < 0.13 + 0.12 * sin(a * 5 + 1) + 0.08 * sin(a * 3) ? 'burst' : undefined; }
  if (N(y, z) < 0.05) return undefined;
  if (m === 'eye') return hypot(ax - 0.46, v + 0.08) < 0.085 ? 'iris' : undefined;
  if (m !== 'body') return undefined;
  const j = 0.04 * sin(v * 13 + x * 3);
  return stroke(x + j, v, [-0.42, 0.3, -0.36, 0.12], 0.04) < 0 || stroke(x + j, v, [0.42, 0.3, 0.44, 0.1], 0.04) < 0 || stroke(x + j, v, [-0.42, -0.24, -0.5, -0.5, -0.56, -0.95], 0.045) < 0 || stroke(x + j, v, [0.56, -0.24, 0.66, -0.55, 0.8, -0.8], 0.045) < 0 || stroke(x + j, v, [0.2, -0.46, 0.26, -0.6], 0.05) < 0 ? 'tear' : undefined;
} };

// Oblivion: a blue, a red and a green whisker.
const oblivionwhiskers = face({ blue: '#2c64d8', green: '#30b83c' }, (x, v, ax, m) => (m === 'whisker' ? (v > 0.17 ? 'blue' : v < -0.05 ? 'green' : undefined) : undefined), -1);

// Pinky: a pink pupil in the empty socket.
const pinkysocket = face({ pink: '#ee3c98' }, (x, v, ax, m) => (m === 'hollow' && hypot(x - 0.46, v - 0.14) < 0.075 ? 'pink' : undefined));

// Hold This: blood thrown across the white key.
const holdthisblood = { paints: { blood: '#d43040', faint: '#e08890' }, mark(x, y, z, m) {
  if (m !== 'body') return undefined;
  if (z > 0.95) {
    const j = 0.03 * sin(y * 9);
    if (stroke(x + j, y, [-0.46, 0.7, -0.26, 0.2, -0.02, -0.12], 0.035) < 0) return 'blood';
    if (stroke(x, y + j, [-0.64, -0.18, -0.2, -0.28, 0.3, -0.3], 0.02) < 0 || disc(x - 0.12, y - 0.38, 0.05) < 0 || disc(x - 0.4, y - 0.5, 0.04) < 0) return 'faint';
    return undefined;
  }
  const [u, w] = flat(x, y, z);
  if (y < 0 && abs(y) > abs(x)) return disc(x + 0.56, z - 0.72, 0.09, 0.06) < 0 || disc(x - 0.86, z - 0.2, 0.09, 0.16) < 0 || disc(x + 0.76, z - 0.5, 0.04) < 0 ? 'blood' : undefined;
  return disc(abs(u) - 5, w - 0.62, 0.13, 0.2) < 0 || disc(abs(u) - 4.7, w - 0.36, 0.06) < 0 || disc(abs(u) - 5.42, w - 0.75, 0.05, 0.12) < 0 ? 'blood' : undefined;
} };

// Weedn't: grey-green tufts under the clear pane, thickest round the spiral.
const descentmoss = { paints: { moss: '#a4b89c', leaf: '#5c8c58' }, mark(x, y, z, m) { if (m !== 'top' && m !== 'body') return; if (z < 0.84 || y > 0.62) return; const h = noise(x * 6, y * 6, 1, 5) + 0.4 * noise(x * 15, y * 15, 2, 6); return h > 0.86 ? 'moss' : h > 0.8 ? 'leaf' : undefined; } };

// Glutton: spit running down the chin from under the teeth.
const GLUTTON_DRIPS = [[-0.36, -0.86, 0.09], [-0.1, -0.74, 0.07], [0.12, -0.96, 0.1], [0.32, -0.7, 0.07]];
const gluttondrool = face({ drool: '#b4b0a8' }, (x, v, ax, m) => { if (m !== 'body' || v > -0.46) return; let d = max(abs(x + 0.04) - 0.44, abs(v + 0.56) - 0.1 - 0.03 * sin(x * 13)); for (const [a, b, r] of GLUTTON_DRIPS) d = min(d, line(x, v, a, -0.55, a, b, r)); return d < 0 ? 'drool' : undefined; });

// Moon: a white streak down the nose.
const gemoeeymoon = face({ chalk: '#e8e8e8' }, (x, v, ax, m) => (m === 'body' && line(x, v, 0.05, 0.3, -0.04, -0.12, 0.045) < 0 ? 'chalk' : undefined));

// CMYW: a sprig of green on one cheek.
const rushbleaf = face({ leaf: '#1c8c6c' }, (x, v, ax, m) => (m === 'body' && min(stroke(x, v, [0.62, -0.62, 0.72, -0.2], 0.025), stroke(x, v, [0.54, -0.3, 0.69, -0.36, 0.84, -0.26], 0.035), stroke(x, v, [0.52, -0.46, 0.66, -0.5, 0.82, -0.44], 0.035)) < 0 ? 'leaf' : undefined));

// The black cross on the badge of each ear flap.
const rushbCross = (v, ax, m, y, z) => m === 'badge' && ax > 0.9 && abs(abs(v - 0.18) - abs(N(y, z) + 0.2)) < 0.035;

// Gelora: red round the eyes and down the cheeks, black bars under them.
const rushbmask = face({ red: '#d02c2c', ink: '#222024' }, (x, v, ax, m, _, y, z) => {
  if (rushbCross(v, ax, m, y, z)) return 'ink';
  if (m !== 'body' || N(y, z) < 0) return;
  if (line(ax, v, 0.62, -0.1, 0.8, -0.2, 0.045) < 0) return 'ink';
  if (disc(ax - 0.38, v - 0.1, 0.42, 0.26) < 0 || stroke(ax, v, [0.6, -0.1, 0.8, -0.42, 0.74, -0.8, 0.5, -0.94], 0.045) < 0) return 'red';
}, -9);

// Moon: pale brushstrokes on the forehead and cheeks.
const rushbmoon = face({ chalk: '#c4c4c4', ink: '#222024' }, (x, v, ax, m, _, y, z) => (rushbCross(v, ax, m, y, z) ? 'ink' : m === 'body' && N(y, z) > 0 && ax > 0.44 && v < 0.6 && noise(x * 5 + v * 3, v * 13, 1, 8) > 0.68 ? 'chalk' : undefined), -9);

const metal25 = (c) => ({ c, metal: true });

// Space Kid: what shows on the glass of the helmet.
const spacekideyes = face({ milk: '#f6f6f2', ink: '#141318' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const p = ax - 0.33, q = v - 0.3;
  if (min(disc(p + (x > 0 ? 0.05 : -0.05), q - 0.1, 0.085, 0.1), disc(p - (x > 0 ? 0.08 : -0.02), q + 0.02, 0.05), disc(p, q + 0.13, 0.045)) < 0) return 'milk';
  if (disc(p, q, 0.2, 0.235) < 0) return 'ink';
  if (min(disc(p, q, 0.27, 0.31), line(ax, v, 0.5, 0.5, 0.58, 0.6, 0.04)) < 0) return 'milk';
});
const spacekidgalaxy = face({ violet: '#8a30b0', blue: '#2f7fd0', pale: '#86b8ec' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const p = x - 0.12, q = v - 0.32, r = hypot(p, q), s = sin(atan2(q, p) * 2 + 9 * r + 1.5 * noise(x * 4, v * 4, 1, 3));
  if (r < 0.1) return 'pale';
  if (s > 0.62 && r < 0.5) return r < 0.32 ? 'pale' : 'blue';
  if (s > 0.0) return x + 0.4 * v > 0.05 ? 'blue' : 'violet';
  if (s < -0.7) return 'violet';
});

// Meowlin: the moon on the hood, the rings in the eyes, the painted skull faces.
const meowlinMoon = (x, v) => max(hypot(x, v - 0.88) - 0.15, 0.125 - hypot(x - 0.09, v - 0.92));
const meowlinmoon = face({ gold: metal25('#e09a4c') }, (x, v, ax, m) => (m === 'body' && meowlinMoon(x, v) < 0 ? 'gold' : undefined));
const meowlinrings = face({ iris: '#a8c4f4' }, (x, v, ax, m) => (m === 'eye' && disc(ax - 0.34, v - 0.35, 0.128, 0.143) > 0 ? 'iris' : undefined));
const meowlinMarks = (x, v, ax) => {
  if (min(disc(ax - 0.5, v - 0.15, 0.15, 0.045)) < 0) return 'orange';
  if (min(disc(ax - 0.12, v - 0.52, 0.045, 0.065)) < 0) return 'pink';
  if (min(disc(ax, v - 0.53, 0.04, 0.09), disc(ax - 0.36, v - 0.02, 0.04, 0.05), disc(ax - 0.47, v - 0.03, 0.04, 0.05), disc(ax - 0.57, v - 0.05, 0.035, 0.05)) < 0) return 'plum';
};
const meowlinmictlan = face({ orange: '#f07a28', pink: '#c8347c', plum: '#4c2c6c' }, (x, v, ax, m) => (m === 'face' ? meowlinMarks(x, v, ax) : undefined));
const meowlinglow = face({ orange: '#f08040', pink: '#b060e0', plum: '#4038c0', ink: '#141318', skin: { c: '#58b4f4', glow: '#58b4f4' } }, (x, v, ax, m) => {
  if (m === 'face') { const d = hypot(ax - 0.34, v - 0.35); return d > 0.19 && d < 0.27 && v > 0.36 && sin(atan2(v - 0.35, ax - 0.34) * 7) > 0.2 ? 'plum' : meowlinMarks(x, v, ax); }
  if (m !== 'orb' || disc(x, v + 0.62, 0.34, 0.3) > 0) return;
  if (min(disc(ax - 0.19, v + 0.58, 0.08, 0.09), disc(x, v + 0.69, 0.08, 0.06)) < 0) return 'ink';
  if (disc(ax - 0.1, v + 0.42, 0.035, 0.05) < 0) return 'pink';
  return disc(ax - 0.24, v + 0.74, 0.06, 0.04) < 0 ? 'orange' : 'skin';
});

// Dandi: cracks mended with gold.
const DANDI_CRACKS = [[-0.98, 0.3, -0.86, 0.12, -0.84, -0.12, -0.66, -0.34, -0.62, -0.6, -0.5, -0.82, -0.3, -1.05], [0.92, 0.75, 0.9, 0.45, 1.0, 0.2, 0.9, 0.02, 0.72, -0.05], [0.9, 0.02, 1.02, -0.2, 1.0, -0.42], [-0.45, 0.98, -0.15, 0.94, 0.0, 1.0, 0.2, 0.96], [0.0, 1.0, 0.02, 0.8]];
const dandikintsugi = face({ gold: metal25('#d8a040') }, (x, v, ax, m) => {
  if (m !== 'body') return;
  let d = 9; for (const c of DANDI_CRACKS) d = min(d, stroke(x, v, c, 0.045));
  return min(d, disc(x + 0.6, v + 0.5, 0.1, 0.09), disc(x - 0.82, v + 0.0, 0.13, 0.08)) + 0.03 * noise(x * 9, v * 9, 1, 2) < 0.012 ? 'gold' : undefined;
}, -0.6);

// The cat somebody saw in a blot of ink.
const blankrorschcat = { paints: { ink: '#2a2826' }, mark(x, y, z) {
  if (z < 0.9) return;
  const w = 0.02 * Math.sin(x * 23) + 0.02 * Math.sin(y * 29);
  const d = min(poly(x, y, [-0.54, 0.6, -0.04, 0.5, -0.4, 0.06]), poly(x, y, [0.4, 0.64, 0.05, 0.44, 0.42, 0.3]), disc(x + 0.17, y - 0.17, 0.09, 0.085), disc(x - 0.12, y - 0.19, 0.09, 0.085), disc(x + 0.15, y + 0.13 - 0.2 * (x + 0.15), 0.25, 0.12), disc(x - 0.31, y + 0.02 - 0.3 * (x - 0.31), 0.14, 0.14), disc(x + 0.45, y + 0.2, 0.035), max(disc(x - 0.02, y + 0.25, 0.11, 0.06), -disc(x - 0.02, y + 0.23, 0.08, 0.035)));
  if (d + w < 0) return 'ink';
} };

// Letters pressed into the front with a hot tool.
const blankround = (u, w, a, b) => max(disc(u, w, a, b), -disc(u, w, a * 0.45, b * 0.45));
const blankword = (letters) => (x, y, z) => { if (y > -0.6 || abs(x) > abs(y) - 0.04 || z > 0.75) return; const u = x, w = z - 0.42; if (letters(u, w) < 0) return 'burnt'; };
const blankboom = { paints: { burnt: '#3c0c12' }, mark: blankword((u, w) => min(line(u, w, -0.42, 0.17, -0.42, -0.13, 0.035), blankround(u + 0.33, w + 0.05, 0.11, 0.1), blankround(u + 0.08, w - 0.0, 0.12, 0.12), blankround(u - 0.17, w - 0.04, 0.115, 0.11), stroke(u, w, [0.32, -0.14, 0.32, 0.02, 0.42, 0.02, 0.42, -0.14, 0.42, 0.02, 0.52, 0.02, 0.52, -0.14], 0.03))) };
const blanksnap = { paints: { burnt: '#7c6c34' }, mark: blankword((u, w) => min(stroke(u, w, [-0.3, 0.09, -0.41, 0.1, -0.42, 0.0, -0.31, -0.04, -0.32, -0.13, -0.43, -0.13], 0.03), stroke(u, w, [-0.17, -0.13, -0.17, 0.07, -0.04, 0.07, -0.02, -0.13], 0.032), blankround(u - 0.15, w + 0.03, 0.11, 0.11), line(u, w, 0.25, 0.08, 0.25, -0.14, 0.03), line(u, w, 0.42, 0.08, 0.42, -0.24, 0.032), blankround(u - 0.51, w + 0.02, 0.1, 0.1))) };

// The red bow, on the side of the head.
const n3kobow = face({ bow: '#e0202c', knot: '#ec3a40' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const u = (x - 0.46) * 0.88 - (v - 0.62) * 0.47, w = (v - 0.62) * 0.88 + (x - 0.46) * 0.47;
  if (disc(u, w, 0.1, 0.11) < 0) return 'knot';
  if (disc(abs(u) - 0.23, w, 0.2, 0.18) < 0 && disc(u, w, 0.125, 0.135) > 0) return 'bow';
});

// What is on her cap.
const stelladrip = face({ drip: '#8a68b8', lid: '#c8a08c', sore: '#9c2030' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'iris' || m === 'pupil' || m === 'line') { const q = v - 0.11 - 0.12 * (ax - 0.29); return q > -0.035 ? 'lid' : 'sore'; }
  if (m !== 'hat') return;
  const b = 0.62 - 0.22 * x * x, h = [0.08, 0.2, 0.12, 0.27, 0.15, 0.24, 0.09][clampi(floor((x + 0.63) / 0.18), 6)], t = abs((x + 0.63) / 0.18 - floor((x + 0.63) / 0.18) - 0.5);
  if (ax < 0.63 && v > b && v < b + 0.07 + (t < 0.3 ? h : 0)) return 'drip';
});
const clampi = (i, n) => max(0, min(n, i));
const stellastar = (u, w, r) => { const a = atan2(w, u) * 3; return hypot(u, w) - r * (0.72 + 0.28 * cos(a * 2)); };
const stellastars = face({ star: '#d42434', sky: '#9ccce0', red: '#c81c2c' }, (x, v, ax, m) => {
  if (m === 'hat') for (const [a, b] of [[-0.54, 0.68], [-0.19, 0.78], [0.19, 0.77], [0.54, 0.66]]) if (stellastar(x - a, v - b, 0.125) < 0) return 'star';
  if (m === 'body' && (abs(v - 0.1) < 0.26 || v < -0.72)) return 'sky';
}, -9);
const stellazero = face({ gold: '#e0a82c', red: '#d02430', black: '#2a2830' }, (x, v, ax, m) => {
  if (m === 'hat') { if (ax < 0.62 && v < 0.74 - 0.5 * x * x) return abs(x) < 0.17 && abs(v - 0.62) < 0.05 + 0.05 * (1 - ax / 0.17) ? 'gold' : 'black'; }
  if (m === 'body' && v < -0.45) return 'red';
}, -9);
const stellaomg = face({ word: '#a8dcf4' }, (x, v, ax, m) => { if (m === 'hat' && (disc(x + 0.56, v - 0.64, 0.05) < 0 || write([['OMG', -0.32, 0.77, 0.17, 0.1, 0]])(x, v + 0.12 * x * x))) return 'word'; });

// Nail varnish: one yellow nail with a face on it, and a different color for every finger.
const capturedgrin = { paints: { yellow: '#ccd42c', ink: '#1c1c20' }, mark(x, y, z, m) { if (m !== 'nail' || x < 0.18 || y > 0.17) return; const u = x - 0.42, w = y - 0.0; return min(disc(u - 0.03, abs(w) - 0.045, 0.026), disc(u + 0.05, abs(w) - 0.04, 0.03, 0.026)) < 0 ? 'ink' : 'yellow'; } };
const capturedpolish = { paints: { teal: '#2c9c9c', orange: '#ec8420', purple: '#5030a0', yellow: '#e4cc1c', plum: '#4c1428' }, mark(x, y, z, m) { if (m === 'nail') return y > 0.2 ? (x < 0.03 ? 'purple' : 'yellow') : x > 0.1 ? 'plum' : y > -0.17 ? 'orange' : 'teal'; } };

export const ART28 = {
  watchog, watchrorschach, watchallcaps, watchfrosty, m132cherry, m132band, fahrenheitglitter, boomcoco, booms, boomm, wareaglerich,
  nekoashen, nekocalico, demoncatgums, blankr1midnight, blankr1heart, blankr1night, blankr1calcifer, blankr1scream, basilblankveins,
  betagertievine, stalkerace, stalkerenie, cacohornroots, cacopatina, cacodaisy, kongpupils, kongmono, bubloemictlan, bubloemoon,
  bubloespots, bubloedaisy, duckcamo, ducklenses, duckdots, duckjack, bearcowspots, bearblush, lionjiangshi, lionzerotwo,
  lionmictlan, lionhyper, blindtears, blindstitch, blindsan, blindgrit, badpigblue, pigeonfriend, pigeonbtggf, pigeoncash,
  pigeontest, digmanfestive, specialeva, specialjingle, specialjangle, breadjam, breadplain, breadpuff, pochanfaceless, blankdark,
  blankmilky, blanklight, gozbatmono, nifffykimetsu, nifffynavy, grumblesvander, winterwoksweater, winterwokkenny, toondragonmictlan,
  toondragoneva, capybaraspots, capybaracow, yutuswirls, yutustars, hindsightcracks, hindsightviolence, oblivionwhiskers,
  pinkysocket, holdthisblood, descentmoss, gluttondrool, gemoeeymoon, rushbleaf, rushbmask, rushbmoon, spacekideyes, spacekidgalaxy,
  meowlinmoon, meowlinrings, meowlinmictlan, meowlinglow, dandikintsugi, blankrorschcat, blankboom, blanksnap, n3kobow, stelladrip,
  stellastars, stellazero, stellaomg, capturedgrin, capturedpolish,
};
