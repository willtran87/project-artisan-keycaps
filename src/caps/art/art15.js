// Painted artwork for the sculpts in models28.js and models29.js. Same format as art.js,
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

/** Ribbon like a candy cane: stripes wound round it. */
const charmingwind = (x, y, z) => { const k = z > 0.99 ? hypot(x, y) * 3.2 + z * 2.0 : (z + (abs(x) < abs(y) ? x * (y > 0 ? 1 : -1) : -y * (x > 0 ? 1 : -1)) * 0.9) * 4; return k - floor(k) < 0.45; };
const charmingcane = { paints: { cane: '#d8201c' }, mark(x, y, z, m) { if (m === 'ribbon' && charmingwind(x, y, z)) return 'cane'; } };
const charmingjade = { paints: { cane: '#d8201c', snow: '#ece8e0' }, mark(x, y, z, m) {
  if (m === 'ribbon') return charmingwind(x, y, z) ? 'cane' : undefined;
  if (m !== 'body') return;
  const u = abs(y) > abs(x) ? x * (y > 0 ? -1 : 1) : y * (x > 0 ? 1 : -1), k = (u * 1.0 + z * 0.75) * 3.6; return k - floor(k) < 0.36 ? 'snow' : undefined;
} };

/** Dots at the same distance from each other on the lid and on every side. */
const charmingspot = (x, y, z, w, r) => { const top = z > 0.8, u = top ? x : abs(x) > abs(y) ? y + 5 : x, v = top ? y + 7 : z - 0.02, j = floor(v / w), p = u / w + (j & 1) * 0.5; return hypot(p - floor(p) - 0.5, v / w - j - 0.5) * w < r; };
const charmingdots = { paints: { rose: '#f01c74', dot: '#e4241c' }, mark(x, y, z, m) { if (m === 'ribbon') return charmingspot(x + 0.1, y + 0.1, z, 0.2, 0.05) ? 'dot' : undefined; return charmingspot(x, y, z, 0.42, 0.115) ? 'rose' : undefined; } };
const charmingpolka = { paints: { dot: '#d8441c' }, mark(x, y, z, m) { if (m === 'ribbon' && charmingspot(x + 0.1, y + 0.1, z, 0.2, 0.05)) return 'dot'; } };

/** The smoke round the BOOM! on the television, shaded in clouds; the shape has the letters and the star. */
const galaxyboom = { paints: { puff: '#f4ece4', shade: '#c8b8b0' }, mark(x, y, z, m) {
  return m === 'screen' ? noise(x * 5.1, (0.392 * (y + 1.02) + 0.92 * (z - 0.3)) * 6, 1, 3) > 0.62 ? 'shade' : 'puff' : undefined;
} };

/** Capsule Keepers: a face and a playing field on the floor of the window, and seams on the balls. */
const keepersseat = [[-0.02, -0.28], [0.4, -0.3], [0.6, -0.02]];
const keepers = (paints, draw, seam) => ({ paints: { line: '#f4f2ee', ...paints }, mark(x, y, z, m) {
  const v = (y - 0.16) * 0.94 + (z - 1.2) * 0.34;
  if (m === 'court') return draw(x + 0.08, v, abs(x + 0.08));
  if (m !== 'ball') return;
  if (z < 0.8) return seam(x + 0.08, (z - 0.46) * 0.86 + (y + 0.76) * 0.51 - 0.02, 0.24);
  let i = 0; for (let k = 1; k < 3; k++) if (hypot(x - keepersseat[k][0], v - keepersseat[k][1]) < hypot(x - keepersseat[i][0], v - keepersseat[i][1])) i = k;
  return seam((x - keepersseat[i][0]) * 0.8 + (v - keepersseat[i][1]) * 0.6, (v - keepersseat[i][1]) * 0.8 - (x - keepersseat[i][0]) * 0.6, 0.2);
} });
const keepersslam = keepers({ ink: '#2c1c18', clay: '#b85038' }, (x, v, ax) => (abs(hypot((ax - 0.3) / 0.17, (v - 0.2) / 0.14) - 1) < 0.24 && v > 0.2 ? 'line' : abs(rect(x + 0.1, v + 0.12, 0.42, 0.2)) < 0.025 || abs(hypot(x + 0.1, v + 0.12) - 0.14) < 0.025 ? 'line' : rect(x + 0.32, v + 0.12, 0.2, 0.2) < 0 ? 'clay' : undefined), (a, b, r) => (abs(a) < 0.02 || abs(b) < 0.02 || r > 0.22 && abs(hypot(abs(a) - r * 1.1, b) - r * 0.6) < 0.02 ? 'ink' : undefined));

const keepersfield = (x, v) => abs(rect(x, v + 0.16, 0.5, 0.18)) < 0.022 || abs(x) < 0.022 && v < 0.02;
const keeperspass = keepers({ ink: '#2c2828', lace: '#f4f2ee', mint: '#d8ece4' }, (x, v, ax) => (disc(ax - 0.28, v - 0.24, 0.14, 0.13) < 0 ? 'mint' : keepersfield(x, v) ? 'line' : v > 0.08 ? 'ink' : undefined), (a, b) => (abs(b) < 0.024 && abs(a) < 0.1 || abs(abs(a) - 0.05) < 0.014 && abs(b) < 0.06 || abs(abs(a) - 0.13) < 0.018 ? 'lace' : undefined));
const keepersbat = keepers({ stitch: '#dc2c24', ink: '#2c2624' }, (x, v, ax) => (line(ax, v, 0.12, 0.12, 0.48, 0.28, 0.035) < 0 || disc(ax - 0.24, v - 0.12, 0.09, 0.07) < 0 || keepersfield(x, v) ? 'line' : v > 0.12 ? 'ink' : undefined), (a, b, r) => (abs(hypot(abs(a) - r * 1.3, b) - r * 0.8) < 0.02 ? 'stitch' : undefined));
const keepersheart = (a, b) => max(hypot(abs(a) - 0.065, b - 0.04) - 0.085, -b) < 0 || (b <= 0.04 && b > -0.15 && abs(a) < 0.145 + b * 0.95);
const keepersgoal = keepers({ ink: '#1c1c1e', dark: '#285030' }, (x, v, ax) => { const a = (ax - 0.28) * 0.76, b = (v - 0.24) * 0.76; if (keepersheart(a, b)) return keepersheart(a * 1.8, b * 1.8) ? undefined : 'line'; return abs(hypot(x * 1.2, v + 0.08) - 0.09) < 0.03 || keepersfield(x, v) ? 'line' : v > 0.14 ? 'dark' : undefined; }, (a, b, r) => { if (hypot(a, b) < r * 0.34) return 'ink'; const t = atan2(b, a) / (2 * PI) * 5, k = t - floor(t) - 0.5; return hypot(a, b) > r * 0.76 && abs(k) < 0.24 ? 'ink' : undefined; });
const keepersspin = keepers({ line: '#dce89c', seam: '#3c4428', tan: '#e89018' }, (x, v, ax) => { const a = ax - 0.28, b = v - 0.24, r = hypot(a, b); if (r < 0.2) { const k = r / 0.1 - atan2(b, a) / (2 * PI); return k - floor(k) < 0.5 ? 'line' : 'tan'; } return abs(v + 0.04 - 0.03 * sin(x * 26)) < 0.025 && ax < 0.2 || keepersfield(x, v) ? 'line' : v > 0.18 ? 'tan' : undefined; }, (a, b, r) => (abs(hypot(a - r * 1.2, b) - r * 1.0) < 0.025 ? 'seam' : undefined));

// Pictures inside the window of the Virtual Frontier arcade machines; t runs up the leaning glass.
const frontierGlass = (paints, draw) => ({ paints, mark(x, y, z, m) {
  const t = y * 0.7 + (z - 0.7) * 0.714 - 0.15;
  if (m === 'screen') return draw(x, t);
  // Two slanting stickers on the visor.
  if (m === 'body' && y < 0.72 && t > 0.6 && min(abs(x + 0.34 - 0.5 * (t - 0.7)) - 0.09, abs(x - 0.4 - 0.5 * (t - 0.7)) - 0.05) < 0) return 'sticker';
} });
const frontierStar = (x, t, a, b) => hypot(x - a, t - b) * (1 + 0.35 * cos(5 * atan2(x - a, t - b))) < 0.05;
const frontierNine = (x, t, a, b) => abs(t - b) < 0.045 && abs(abs(x - a) - 0.075) > 0.02 && abs(x - a) < 0.13;

const frontierracer = frontierGlass({ sticker: '#e03428', sky: '#48b4d4', road: '#34363c', curb: '#e8382c', white: '#f2f0ee', car: '#f03424', helmet: '#3c8ce8', wheel: '#1c1a1e', bush: '#40a838', pipe: '#5cc848', sign: '#28488c', gold: '#f8c020' }, (x, t) => {
  if (rect(x + 0.36, t - 0.42, 0.17, 0.08, 0.05) < 0) return hypot(x + 0.45, t - 0.42) < 0.05 ? 'gold' : 'white';
  if (rect(x - 0.48, t - 0.24, 0.18, 0.1, 0.03) < 0) return frontierNine(x, t, 0.48, 0.24) ? 'gold' : 'sign';
  // The car, coming round the bend.
  const p = x - 0.02 + 0.2 * t, q = t + 0.02;
  if (disc(p, q - 0.13, 0.075, 0.075) < 0) return 'helmet';
  if (min(rect(abs(p) - 0.23, q + 0.02, 0.06, 0.11, 0.03), rect(abs(p) - 0.18, q - 0.14, 0.045, 0.06, 0.02)) < 0) return 'wheel';
  if (rect(p, q + 0.15, 0.24, 0.035, 0.02) < 0) return 'white';
  if (rect(p, q + 0.02, 0.15, 0.13, 0.06) < 0) return abs(p) < 0.03 ? 'white' : 'car';
  if (rect(x - 0.44, t + 0.12, 0.12, 0.05, 0.02) < 0 || rect(x - 0.44, t + 0.24, 0.08, 0.1) < 0) return 'pipe';
  if (hypot((x - 0.42) / 0.3, (t + 0.48) / 0.24) < 1) return 'bush';
  if (x < -0.2 && t < -0.24) return (floor(x * 7) + floor(t * 9)) & 1 ? 'white' : 'wheel';
  const edge = t - 0.3 + 0.55 * abs(x + 0.1);
  if (edge < 0 && edge > -0.11) return floor((x + t * 0.3) * 7 + 20) & 1 ? 'curb' : 'white';
  return edge > 0 ? 'sky' : 'road';
});

const frontierLetters = (x, t) => {
  const p = x + 0.02 - 0.22 * t, q = t + 0.08 - 0.1 * x;
  return min(line(p, q, -0.42, 0.24, -0.42, -0.24, 0.075), line(p, q, -0.38, -0.02, -0.12, 0.26, 0.07), line(p, q, -0.34, 0.02, -0.1, -0.26, 0.07), abs(disc(p - 0.24, q, 0.17, 0.21)) - 0.07);
};
const frontierFight = (paints) => frontierGlass(paints, (x, t) => {
  const d = frontierLetters(x, t);
  if (d < 0) return 'letter';
  if (d < 0.035) return 'shadow';
  if (disc(x - 0.02, t - 0.4, 0.1, 0.09) < 0) return 'lamp';
  if (t > 0.3 && t < 0.5) return [-0.46, -0.3, 0.2, 0.36, 0.52].some((a) => frontierStar(x, t, a, 0.4)) ? 'star' : 'band';
  if (t > 0.26 && t < 0.3) return 'star';
  return hypot(x - 0.1, t + 0.5) < 0.42 || noise(x * 4, t * 4, 1, 6) > 0.62 ? 'glow' : 'back';
});
const frontierknockout = frontierFight({ sticker: '#f0a030', letter: '#e0241c', shadow: '#8c1c18', back: '#d8841c', glow: '#f0b43c', band: '#2c5c84', star: '#f0b020', lamp: '#dcdcd8' });
const frontierimpact = frontierFight({ sticker: '#c8a8dc', letter: '#ece6e4', shadow: '#5c1414', back: '#7c1c18', glow: '#a83420', band: '#2c6c9c', star: '#e8a428', lamp: '#dcd8d4' });

const frontiergreat = frontierGlass({ sticker: '#2c2a2c', night: { c: '#1c2240', flake: '#6c84d8', density: 0.1 }, line: '#2c78d0', eye: '#b4e4f4', cell: '#6cb8d8' }, (x, t) => {
  // Two domes of small cells, flat along the top, for eyes.
  const p = abs(x) - 0.28, d = max(disc(p, t - 0.1, 0.2, 0.24), t - 0.14);
  if (d < 0) { const i = round((t + 0.1) / 0.09), g = p / 0.1 + (i & 1) * 0.5; return d < -0.02 && hypot((g - round(g)) * 0.1, t + 0.1 - i * 0.09) > 0.042 ? 'cell' : 'eye'; }
  return min(abs(t - 0.32), abs(t + 0.28)) < 0.022 ? 'line' : 'night';
});

// Falling blocks, a letter to a cell.
const frontierRows = ['.......', '.......', 'RR.PPP.', '...O..B', 'Y.OOO.C', 'YY..CCC'], frontierHue = { R: 'red', P: 'purple', O: 'orange', Y: 'yellow', C: 'cyan', B: 'blue' };
const frontierWow = write([['WOW', -0.52, 0.38, 0.14, 0.085, 0]]);
const frontierstack = frontierGlass({ sticker: '#c468b8', back: '#1c4888', line: '#143060', red: '#f04430', purple: '#b440c0', orange: '#f8982c', yellow: '#f4d03c', cyan: '#58c8e0', blue: '#3c84dc', gold: '#f8d044', sign: '#90c4e4' }, (x, t) => {
  if (rect(x - 0.48, t - 0.24, 0.17, 0.09, 0.03) < 0) return frontierNine(x, t, 0.48, 0.24) ? 'gold' : 'sign';
  if (frontierWow(x, t)) return 'gold';
  if ([0.2, 0.36].some((a) => frontierStar(x, t, a, 0.44))) return 'gold';
  const i = floor((x + 0.72) / 0.205), j = floor((0.62 - t) / 0.2), hue = frontierHue[frontierRows[j]?.[i]];
  if (!hue) return 'back';
  return (x + 0.72) / 0.205 - i > 0.88 || (0.62 - t) / 0.2 - j > 0.88 ? 'line' : hue;
});

// The coral collection: a rope ring round a pool, with polyps beside it, in place of the big flower.
const ATLANTIS_POLYP = [[-0.27, -0.18, 0.13], [0.03, -0.28, 0.13], [-0.06, 0.0, 0.13], [0.6, 0.12, 0.13], [0.36, 0.48, 0.16], [0.68, 0.46, 0.12], [0.6, -0.42, 0.11], [0.04, 0.6, 0.1]];
const atlantisRope = (paints) => ({
  paints,
  mark(x, y, z, m) {
    if (z < 0.6) return undefined;
    const p = x - 0.17 * (z - 0.92), q = y - 0.06 + 0.56 * (z - 0.92), u = p + 0.12, w = q + 0.16, r = hypot(u, w), f = hypot(p + 0.4, q - 0.58);
    for (const [a, b, c] of ATLANTIS_POLYP) { const d = hypot(p - a, q - b); if (d < c) return d < c * 0.45 ? 'core' : 'polyp'; }
    if (abs(r - 0.48) < 0.15) { if (abs(r - 0.48) > 0.125) return 'line'; const k = atan2(w, u) / (2 * PI) * 9 + (r - 0.48) * 4; return ['one', 'two', 'three'][((floor(k) % 3) + 3) % 3]; }
    if (r < 0.35) return 'pool';
    if (f < 0.26) { if (f < 0.1) return 'core'; const k = atan2(q - 0.58, p + 0.4) / (2 * PI) * 6 + f * 3; return floor(k) & 1 ? 'one' : 'two'; }
    if (m === 'body' && z < 0.96) return undefined;
    return noise(x * 8, y * 8, 1, 4) > 0.74 ? 'moss' : 'deep';
  },
});
const atlantisrope = atlantisRope({ one: '#ffc23c', two: '#ff9a5a', three: '#ffb4c4', line: '#8c4838', pool: '#4c9c90', polyp: '#ff8a5c', core: '#ffc8c8', deep: '#33404e', moss: '#e8b820' });
const atlantisropeyellow = atlantisRope({ one: '#ffc428', two: '#e8341c', three: '#ff9c64', line: '#7c2c1c', pool: '#d8b428', polyp: '#e8401c', core: '#fff0e0', deep: '#1c6660', moss: '#8cc43c' });

// Retro TV: what is on. The pictures stand upright on the corner, the way the caps are photographed: p runs right, q up.
const universalityScreen = (paints, draw) => ({ paints: Object.fromEntries(Object.entries(paints).map(([k, c]) => [k, { c, matte: true }])), mark(x, y, z, m) { return m === 'screen' ? draw((x + y) * 0.7071, (y - x) * 0.7071) : undefined; } });
const UNIVERSALITY_CRATER = [[-0.62, 0.12, 0.15], [-0.34, 0.6, 0.15], [0.16, 0.78, 0.13], [0.48, 0.36, 0.17], [0.05, 0.06, 0.18], [0.44, -0.24, 0.13], [-0.28, -0.42, 0.14], [0.08, -0.74, 0.1]];
const orangiumplanet = universalityScreen({ yellow: '#f4c81c', white: '#fff2c8', amber: '#ffb038', rose: '#ff7c50' }, (p, q) => {
  for (const [a, b, r] of UNIVERSALITY_CRATER) { const d = hypot(p - a, (q - b) * 1.15) + 0.12 * (noise(p * 6, q * 6, 1, 12) - 0.5); if (d < r * 0.7) return 'yellow'; if (d < r * 1.08 && noise(p * 9, q * 9, 1, 5) > 0.34) return 'white'; }
  const n = noise(p * 4, q * 3, 1, 8); return n > 0.6 ? 'amber' : n < 0.36 ? 'rose' : undefined;
});
const galaxytelly = universalityScreen({ foil: '#3a2cf0', ring: '#a8a2cc', haze: '#54509c', sun: '#d8d4d8', core: '#b8c04c', teal: '#3cb4d4', orange: '#ff7428' }, (p, q) => {
  if (hypot(p + 0.46, q + 0.12) < 0.11) return 'teal'; if (hypot(p - 0.2, q + 0.2) < 0.11) return 'orange';
  const r = hypot(p + 0.04, q - 0.2); if (hypot(p + 0.08, q - 0.24) < 0.12) return 'core'; if (r < 0.21) return 'sun';
  if (abs(r - 0.38) < 0.06 && noise(p * 14, q * 14, 1, 3) > 0.36) return 'haze'; if (min(abs(r - 0.5), abs(r - 0.74)) < 0.024 && noise(p * 12, q * 12, 1, 6) > 0.26) return 'ring';
  return noise(floor((p + q) * 5) * 1.7, floor((q - p) * 6) * 2.3, 1, 7) > 0.64 ? 'foil' : undefined;
});
const herocosmonaut = universalityScreen({ visor: '#16161a', glint: '#f4f2ee', suit: '#dcd6cc', shade: '#9c958c', orange: '#f4703c', gold: '#d8b03c' }, (p, q) => {
  const d = disc(p - 0.0, q - 0.36, 0.38, 0.35); if (hypot(p - 0.22, q - 0.38) < 0.05) return 'glint'; if (d < 0) return 'visor'; if (d < 0.05) return 'shade';
  if (line(p, q, -0.52, 0.36, -0.36, -0.22, 0.055) < 0 || hypot(p - 0.0, q + 0.22) < 0.14 || hypot(p - 0.62, q - 0.34) < 0.12 || line(p, q, -0.46, -0.32, -0.24, -0.42, 0.06) < 0 || line(p, q, 0.44, -0.2, 0.72, -0.12, 0.05) < 0) return 'orange';
  const body = min(disc(p - 0.02, q - 0.36, 0.56, 0.54), disc(p - 0.22, q + 0.28, 0.66, 0.44), line(p, q, -0.5, 0.3, -0.3, -0.4, 0.17));
  if (body < 0) return abs(sin(p * 9 - q * 13 + 4 * noise(p * 3, q * 3, 1, 4))) < 0.24 ? 'shade' : 'suit';
  return q < 0 && abs(sin(q * 15 + p * 9)) < 0.3 ? (p < -0.4 ? 'gold' : 'glint') : undefined;
});
const milkyway = universalityScreen({ star: '#e8ecf0', arm: '#aab4bc', dust: '#6c757e' }, (p, q) => {
  const u = p - 0.02, w = (q - 0.06) * 1.12, r = hypot(u, w), n = noise(p * 16, q * 16, 1, 3), s = cos(2 * (atan2(w, u) + 2.6 * Math.log(r + 0.05))) + 0.7 * (noise(p * 5, q * 5, 1, 9) - 0.5);
  if (r < 0.09) return 'star'; if (r > 0.86) return n > 0.86 ? 'arm' : undefined;
  return s > 0.5 ? (n > 0.6 ? 'star' : 'arm') : s > 0 ? 'dust' : n > 0.8 ? 'dust' : undefined;
});
const starrynight = universalityScreen({ night: '#24407c', stroke: '#6c9cd0', pale: '#e4e4c8', moon: '#f0c83c', cypress: '#1c1f22', hill: '#a8c4d8', lamp: '#f0b830', rust: '#a8603c' }, (p, q) => {
  if (hypot(p - 0.7, q - 0.4) < 0.13 || hypot(p + 0.2, q - 0.66) < 0.09) return 'moon';
  if (disc(p + 0.48 + 0.1 * sin(q * 6), q + 0.26, 0.15 * (1 - 0.6 * clamp01(q + 0.5)), 0.62) < 0) return 'cypress';
  if (q < -0.6 + 0.1 * p) return hypot(p + 0.14, q + 0.72) < 0.06 || hypot(p - 0.06, q + 0.78) < 0.05 ? 'lamp' : 'cypress';
  const edge = 0.02 - 0.62 * (p + 0.2); if (p > -0.3 && q < edge && q > edge - 0.3) return abs(q - edge + 0.24) < 0.04 ? 'moon' : 'hill';
  const r = hypot(p - 0.18, q - 0.2), k = r < 0.36 ? r * 17 - atan2(q - 0.2, p - 0.18) : q * 11 + 2.4 * sin(p * 4), s = sin(k), n = noise(p * 7, q * 7, 1, 6);
  return s > 0.5 ? (n > 0.56 ? 'pale' : 'stroke') : s < -0.75 && n > 0.62 ? 'rust' : 'night';
});
const clamp01 = (v) => max(0, min(1, v));

// Confidence: magenta on the left, blue on the right, with a ragged meeting line.
const CONFIDENCE_BLUE = { body: 'blue', streak: 'navy', cloud: 'sky', drip: 'pale', deep: 'navy', rim: 'sky', edge: 'pale' };
const confidencegem = { paints: { blue: '#3c84ec', navy: '#2848c8', sky: '#58b4f4', pale: '#94d4fc' }, mark(x, y, z, m) { return x + 0.4 * (noise(x * 4, y * 4, z * 3, 7) - 0.5) + 0.3 * (0.8 - z) * 0.4 > 0.12 ? CONFIDENCE_BLUE[m] : undefined; } };

// Euphoria Gem: yellow-green on the left, pink and blue on the right, pale petals over the crown.
const euphoriagem = { paints: { olive: '#c8cc30', pink: '#f050c0', blue: '#1c78c8', petal: '#f4e4dc', mint: '#7cd4cc' }, mark(x, y, z, m) {
  if (m === 'edge') return undefined;
  const c = (x + y) * 0.7071, n = noise(x * 4, y * 4, z * 1.6, 4), k = noise(x * 6, y * 6, z * 5, 9);
  if (z > 0.72 && k > 0.5) return c > 0.3 ? 'mint' : 'petal';
  if (c < -0.1 + 0.3 * (n - 0.5)) return n > 0.68 ? 'pink' : 'olive'; return n + 0.5 * c > 0.66 ? 'blue' : 'pink';
} };

// Act of Creation: two caps have another figure in the glass.
const cosmosWire = (paints, h, draw) => ({ paints, mark(x, y, z, m) { const t = (z - h) * 0.75, p = x - 0.17 * t, q = y - 0.05 + 0.56 * t; return draw(p, q, m, z); } });
const infinityloop = cosmosWire({ wire: '#eceae6', glass: { c: '#1c1a5c', clear: 0.2 }, opal: '#3c78e4', red: '#a02440' }, 0.9, (p, q, m, z) => {
  if (hypot(p - 0.02, q - 0.24) < 0.14) return 'opal';
  for (const [a, b, r, w, c, s] of [[0, 0, 0.8, 0.026, 9, 9], [0.02, 0.02, 0.7, 0.04, 9, 9], [0, 0.1, 0.52, 0.038, 0.9, 2.2], [0.06, 0.18, 0.36, 0.034, 9, 9], [0.0, 0.23, 0.23, 0.026, 9, 9]]) { const d = hypot(p - a, (q - b) * 1.06); if (abs(d - r - 0.02 * sin(atan2(q - b, p - a) * 3)) < w && !(c < 9 && abs(atan2(q - b, p - a) - c) < s * 0.2)) return 'wire'; }
  if (hypot(p + 0.12, q + 0.16) < 0.1) return 'red';
  return m === 'wire' || m === 'opal' || m === 'veil' ? 'glass' : undefined;
});
const phoenixspell = cosmosWire({ wire: '#efe0dc', red: { c: '#f4405c', clear: 0.3 }, orange: '#f49a34', gold: '#e8c440' }, 0.95, (p, q, m, z) => {
  const r = hypot(p, q - 0.1);
  if (r < 0.68) for (let i = 0; i < 6; i++) { const a = i * 1.047 + 0.2, c = cos(a), s = sin(a), u = p * c + (q - 0.1) * s, w = (q - 0.1) * c - p * s; if (min(abs(u - 0.4 - 0.06 * sin(w * 13 + i)), abs(u - 0.16 - 0.05 * sin(w * 11 + 2 * i))) < 0.019 && abs(w) < 0.56) return 'wire'; if (abs(hypot(u - 0.56, w) - 0.09) < 0.019) return 'wire'; }
  const n = noise(p * 4, q * 4, z * 4, 5); return z < 0.36 ? (n > 0.5 ? 'gold' : 'orange') : n > 0.62 ? 'orange' : m === 'wire' || m === 'opal' || m === 'veil' ? 'red' : undefined;
});

// A Big Toothed Life: spots for the cheetah, sprinkles for the donut.
const toothedAround = (x, y) => (atan2(y, x) + PI) * 1.05;
const cheetahlife = { paints: { spot: '#1d1c22' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'half') return undefined; const s = toothedAround(x, y), i = floor(s * 2.5), j = floor(z * 2.6 + (i & 1) * 0.5), a = noise(i * 5.1, j * 3.3, 1, 4), b = noise(i * 2.7, j * 6.1, 2, 8); return hypot(s * 2.5 - i - 0.3 - 0.4 * a, z * 2.6 + (i & 1) * 0.5 - j - 0.3 - 0.4 * b) < 0.17 + 0.16 * a ? 'spot' : undefined; } };
const donutlife = { paints: { mint: '#58d4c4', gold: '#f8c030', rose: '#f47ca4' }, mark(x, y, z, m) { if (m !== 'half') return undefined; const s = toothedAround(x, y), i = floor(s * 4.6), j = floor(z * 4.6 + (i & 1) * 0.5), a = noise(i * 5.1, j * 3.3, 1, 4), b = noise(i * 2.7, j * 6.1, 2, 8); return b > 0.36 && hypot(s * 4.6 - i - 0.3 - 0.4 * a, z * 4.6 + (i & 1) * 0.5 - j - 0.3 - 0.4 * b) < 0.24 ? ['mint', 'gold', 'rose'][floor(a * 29) % 3] : undefined; } };

// --- Fly to the moon: what is on the television ---
const MOON_PITS = [[0.3, 0.34, 0.19], [-0.02, 0.1, 0.17], [-0.42, 0.3, 0.13], [0.45, -0.1, 0.13], [0.12, -0.3, 0.15], [-0.3, -0.14, 0.1], [-0.48, -0.42, 0.14], [0.5, -0.46, 0.12], [-0.12, -0.56, 0.1], [0.24, -0.62, 0.08], [0.02, 0.52, 0.13], [-0.28, 0.6, 0.08], [0.58, 0.06, 0.07], [-0.6, 0.02, 0.07]];
/** Moon ground lit from the upper left: pits dark on the near side, bright on the far one, with a pale lip. */
const moonGround = (x, y) => {
  for (const [a, b, r] of MOON_PITS) {
    const p = (x - a) / r, q = (y - b) / r, d = hypot(p, q), s = q * 0.75 - p * 0.66;
    if (d < 0.86) return s > 0.3 ? 'deep' : s < -0.35 ? 'pale' : 'dust';
    if (d < 1.2) return s > 0.35 ? 'pale' : s < -0.45 ? 'dust' : undefined;
  }
  const h = noise(x * 5, y * 5, 1, 7);
  return h > 0.62 ? 'pale' : h < 0.34 ? 'dust' : 'ground';
};
const MOON_PAINT = { ground: '#a9a9a7', pale: '#cfcfcb', dust: '#84848a', deep: '#54545a' };
const moonfull = { paints: MOON_PAINT, mark(x, y, z, m) { return m === 'glass' ? moonGround(x, y) ?? 'ground' : undefined; } };
/** The near half of the moon under a black sky, and a flag planted on it. */
const moonflag = { paints: { ...MOON_PAINT, sky: { c: '#1b1a22', flake: '#8c90b0', density: 0.1, matte: true }, pole: '#8c8c90', red: '#d8343c', white: '#f4f1ee', blue: '#3454a4' }, mark(x, y, z, m) {
  if (m !== 'glass') return;
  const p = x + 0.02, q = y - 0.52, a = p * 0.98 - q * 0.17, b = q * 0.98 + p * 0.17;
  if (abs(a - 0.2) < 0.23 && abs(b) < 0.145) return a < 0.15 && b > -0.02 ? 'blue' : floor((b + 0.145) / 0.058) & 1 ? 'white' : 'red';
  if (line(x, y, -0.14, 0.12, -0.04, 0.68, 0.024) < 0) return 'pole';
  const top = 0.2 + 0.03 * sin(x * 17) + 0.02 * sin(x * 31 + 1) - 0.5 * max(0, abs(x + 0.02) - 0.36) ** 1.4 - (abs(x) > 0.6 ? 4 * (abs(x) - 0.6) : 0);
  return y > top ? 'sky' : moonGround(x, y) ?? 'ground';
} };

/** Life on planets: stars in the sky, clouds on the big planet, a rusty small one, pale dust on the moon. The shape has the rest. */
const planetvisit = { paints: { night: { c: '#20266c', flake: '#a884d8', density: 0.16 }, foam: '#8ce0d8', rust: '#a84a28', pale: '#c4c4c0' }, mark(x, y, z, m) {
  if (m === 'screen') return 'night';
  const s = x / 0.71, t = (0.392 * (y + 1.02) + 0.92 * (z - 0.3) - 0.68) / 0.53;
  if (m === 'ground') return noise(s * 6, t * 6, 1, 3) > 0.6 ? 'pale' : undefined;
  if (m === 'globe') return noise(s * 5, t * 5, 2, 9) > 0.55 ? 'foam' : undefined;
  if (m === 'glow' && t < -0.3 && s < -0.5) return 'rust';
} };

/** Year of the Dragon: the grooves of the character on the coin are dark. */
const elderbeard = { paints: { a: '#6a4ab4', b: '#2c7cd8', c: '#28b4cc', d: '#8a78bc', e: '#6c4490', f: '#f09a28', g: '#ec6424', h: '#d43020' }, mark(x, y, z, m) {
  if (m !== 'beard') return;
  const v = V(y, z), t = max(0, min(1, (-0.02 - v) / 0.98)), u = (x + 0.05 * t) / (0.12 + 0.62 * t ** 0.75);
  return 'abcdefgh'[max(0, min(7, floor((u + 1) * 4)))];
} };

// --- Cans Craft: the labels. They run round the front; up is z. ---
const can = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'body' && y < 0.2 ? draw(x, z, y) : undefined; } });
/** Lettering with a pen of its own width, since the labels are small. */
const canWord = (word, a, b, k, h, tilt, r) => (x, z) => { for (let i = 0; i < word.length; i++) { const p = x - a - i * k * 1.4, q = z - b - tilt * x; if (p > -r && p < k + r && stroke(p, q, canLetters(word[i], k, h), r) < 0) return true; } return false; };
const canCut = {}, canLetters = (c, k, h) => canCut[c + k + h] ??= LETTER[c].map((n, i) => n * (i & 1 ? h : k));
const canTaste = write([['ORIGINAL', -0.3, 1.0, 0.075, 0.05, -0.02]]), canKola = canWord('KOLA', -0.64, 0.66, 0.25, 0.17, 0.07, 0.038);
const cankola = can({ ink: '#fbf0f0' }, (x, z) => (canKola(x, z) || canTaste(x, z) || line(x, z, -0.6, 0.39, 0.6, 0.47, 0.022) < 0 ? 'ink' : undefined));
const canPop = canWord('POPSI', -0.42, 0.42, 0.13, 0.085, 0, 0.026);
const canpopsi = can({ ink: '#f6f6f8', red: '#d8323c', blue: '#1c48a8' }, (x, z) => {
  if (canPop(x, z)) return 'ink';
  const p = x + 0.02, q = (z - 0.8) * 1.05, r = hypot(p, q);
  if (r > 0.28) return;
  const wave = 0.09 * sin(p * 9);
  return r > 0.245 ? 'ink' : q > 0.06 + wave ? 'red' : q < -0.06 + wave ? 'blue' : 'ink';
});
const canBeast = canWord('BEAST', -0.42, 0.42, 0.125, 0.075, 0, 0.022);
const canbeast = can({ ink: '#e8ecec', claw: '#48e030' }, (x, z) => {
  if (canBeast(x, z)) return 'ink';
  for (const c of [-0.22, 0, 0.22]) if (stroke(x - c, z, [-0.04, 0.96, -0.05, 0.78, 0.07, 0.76, 0.02, 0.54], 0.05) < 0) return 'claw';
  if (abs(z - 1.02) < 0.022 && abs(x) < 0.6 && (x * 14 - floor(x * 14)) < 0.55) return 'ink';
});
const canFruit = canWord('FRUITA', -0.74, 0.66, 0.19, 0.17, 0.02, 0.042);
const canfruita = can({ ink: '#2434a0', edge: '#fbe8d4', leaf: '#6cac34' }, (x, z) => (canFruit(x, z) ? 'ink' : disc(x + 0.04, z - 0.92, 0.26, 0.07) < 0 ? 'leaf' : (z < 0.48 && abs(disc(x, z - 0.66, 0.72, 0.3)) < 0.024) ? 'edge' : undefined));
const canSpirit = canWord('SPIRIT', -0.7, 0.66, 0.18, 0.15, 0.03, 0.034), canLime = write([['LEMONLIME', -0.5, 1.0, 0.065, 0.035, -0.04]]);
const canspirit = can({ ink: '#f2f8f0' }, (x, z) => (canSpirit(x, z) || canLime(x, z) || stroke(x, z, [-0.7, 0.4, 0.62, 0.44, 0.86, 0.62, 0.76, 0.7, 0.9, 0.88, 0.6, 0.87], 0.022) < 0 ? 'ink' : undefined));

// --- KyBook: what the cat has for a face. p and q run from -1 to 1 across the glass. ---
const kyball = (paints, draw) => ({ paints, mark(x, y, z, m) { return draw((x - 0.1) / 0.53, (y - 0.24) / 0.53, m, x, y, z); } });
const kyspace = kyball({ sky: { c: '#232a3c', flake: '#5878a0', density: 0.12 }, moon: '#c4c6ca', pit: '#8e9096', ship: '#f0f0ee', red: '#e03030', gold: '#f0c42c', star: '#f4f4f4' }, (p, q, m) => {
  if (m !== 'glass') return;
  if (disc(p - 0.32, q + 0.46, 0.64, 0.5) < 0) { const h = min(abs(hypot(p - 0.5, q + 0.2) - 0.16), abs(hypot(p - 0.02, q + 0.5) - 0.13), abs(hypot(p - 0.56, q + 0.62) - 0.1)); return h < 0.04 ? 'pit' : 'moon'; }
  const a = (p + 0.3) * 0.8 + (q - 0.42) * 0.6, b = (q - 0.42) * 0.8 - (p + 0.3) * 0.6;
  if (disc(a, b, 0.46, 0.2) < 0) return a > 0.2 ? 'gold' : disc(a - 0.02, b, 0.09, 0.09) < 0 ? 'gold' : 'ship';
  if (disc(a + 0.26, abs(b) - 0.24, 0.16, 0.13) < 0) return 'gold';
  if (disc(a + 0.52, b, 0.17, 0.17) < 0) return 'red';
  if (min(hypot(p + 0.7, q + 0.1), hypot(p - 0.5, q - 0.5), hypot(p + 0.5, q + 0.5)) < 0.075) return 'star';
});
const kymuertos = kyball({ dark: '#26242a', gem1: '#f0cc3c', gem2: '#7c4cb4', gem3: '#ec8cb4', bone: { c: '#fbf9f5', matte: true }, blue: { c: '#2ca8ec', matte: true }, violet: '#6c3cb0', rose: '#f07ca4', sun: '#f8d02c', red: '#ec5030' }, (p, q, m, x, y) => {
  if (m === 'glass') {
    if (min(disc(p, q - 0.2, 0.68, 0.6), disc(p, q + 0.46, 0.42, 0.36)) < 0) {
      if (disc(abs(p) - 0.31, q + 0.04, 0.24, 0.19) < 0 || poly(abs(p), q, [0, -0.16, 0.12, -0.36, 0, -0.32]) < 0) return 'blue';
      if (hypot(p, q - 0.34) < 0.09 || hypot(p, q - 0.56) < 0.07) return 'violet';
      return abs(q + 0.6) < 0.035 && abs(p) < 0.28 ? 'dark' : 'bone';
    }
    const a = atan2(q, p) * 14 / (2 * PI), i = floor(a), r = hypot(p, q);
    return r < 0.92 && abs(a - i - 0.5) < 0.38 ? ['gem1', 'gem2', 'gem3'][(i + 15) % 3] : 'dark';
  }
  // Every toe has its own color.
  if (m === 'pad' && y > -0.63) return [['rose', 'red', 'blue'], ['red', 'blue', 'sun']][x > 0.1 ? 1 : 0][(x > 0.1 ? floor((x - 0.46) / 0.14) : floor((x + 0.7) / 0.14)) % 3];
});
const kyPink = write([['PINK', -0.44, 0.02, 0.17, 0.19, 0]]);
const kypink = kyball({ ink: '#f08cac' }, (p, q, m) => (m === 'glass' && (kyPink(p, q) || (abs(p) < 0.6 && abs(abs(q) - 0.48) < 0.055)) ? 'ink' : undefined));
const kyhand = (p, q) => disc(p + 0.46, q, 0.25, 0.2) < 0 || stroke(p, q, [-0.3, -0.06, -0.1, -0.42], 0.05) < 0 || stroke(p, q, [-0.44, -0.1, -0.34, -0.56], 0.055) < 0 || stroke(p, q, [-0.6, -0.08, -0.6, -0.48], 0.05) < 0 || stroke(p, q, [-0.3, 0.08, 0.0, 0.06], 0.06) < 0;
const kyterror = kyball({ ink: '#2c2832' }, (p, q, m) => (m === 'glass' && (kyhand(p, q + 0.04) || kyhand(-p, -0.04 - q)) ? 'ink' : undefined));

/** Folds x into a cell w wide, centred on 0. */
const tvCell = (x, w) => x - w * round(x / w);

/** The picture on the tube of a Retro TV: x across it, w up it. */
const tvScreen = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'screen' ? draw(x, 0.543 * (y + 0.96) + 0.84 * (z - 0.42) - 0.6) : undefined; } });

const TV_HELLO = [
  [-0.5, -0.12, -0.38, 0.02, -0.29, 0.18, -0.33, 0.24, -0.38, 0.12, -0.4, -0.12, -0.33, 0.03, -0.26, 0.02, -0.25, -0.12],
  [-0.23, -0.1, -0.12, -0.02, -0.11, 0.05, -0.17, 0.05, -0.19, -0.06, -0.12, -0.12, -0.05, -0.08],
  [-0.05, -0.08, 0.05, 0.12, 0.05, 0.22, 0.0, 0.2, -0.01, -0.06, 0.05, -0.12, 0.1, -0.08],
  [0.1, -0.08, 0.2, 0.12, 0.2, 0.22, 0.15, 0.2, 0.14, -0.06, 0.2, -0.12, 0.26, -0.06],
  [0.36, 0.05, 0.28, 0.02, 0.27, -0.08, 0.34, -0.12, 0.41, -0.06, 0.4, 0.03, 0.36, 0.05, 0.5, 0.06],
];
const tvGreeting = (paints) => tvScreen({ grey: '#a8aaac', line: '#3c3e44', white: { c: '#fbfaf6', clear: 0.9 }, ...paints }, (x, w) => {
  if (rect(x, w, 0.6, 0.385, 0.06) > 0) return 'grey';
  if (w > 0.29) return abs(w - 0.335) < 0.022 && x < 0.3 && sin(x * 38) > -0.5 ? 'line' : 'grey';
  if (x < -0.52) return sin(w * 60) > 0.2 ? 'line' : 'grey';
  if (w < -0.21 && w > -0.31 && x > -0.46) return 'abcdef'[min(5, floor((x + 0.46) / 0.17))];
  for (let i = 0; i < 5; i++) if (stroke(x, w - 0.03, TV_HELLO[i], 0.028) < 0) return 'h' + i;
  return 'white';
});
const tvhellocolor = tvGreeting({ h0: '#6cc04c', h1: '#f4a020', h2: '#ee3c5c', h3: '#5c8ae0', h4: '#20b8b0', a: '#1c1c20', b: '#c8c8cc', c: '#f8c820', d: '#f07a28', e: '#e84060', f: '#28a8d8' });
const tvhelloink = tvGreeting({ h0: '#17171a', h1: '#17171a', h2: '#17171a', h3: '#17171a', h4: '#17171a', a: '#1c1c20', b: '#34383c', c: '#4c5458', d: '#8c9296', e: '#b8bcc0', f: '#dcdee0' });
const tvhal = tvScreen({ red: { c: '#fc2420', clear: 0.8 }, core: { c: '#ffd0c0', clear: 0.9 }, rim: '#5a0c14' }, (x, w) => {
  const r = hypot(x + 0.13, w - 0.04);
  if (r < 0.29) return r > 0.255 ? 'rim' : hypot(x + 0.1, w - 0.01) < 0.07 ? 'rim' : hypot(x + 0.2, w - 0.15) < 0.055 ? 'core' : 'red';
});
const tvgreat = tvScreen({ ball: { c: '#3ca4e4', clear: 0.8 }, net: '#12406c', dash: { c: '#74d0f0', clear: 0.8 } }, (x, w) => {
  for (const [a, b, r] of [[-0.31, 0.06, 0.21], [0.24, 0.12, 0.23]]) {
    const d = hypot(x - a, w - b);
    if (d < r) return abs(tvCell(x - a, 0.11)) < 0.018 || abs(tvCell(w - b, 0.11)) < 0.018 ? 'net' : 'ball';
  }
  const s = w + 0.24 - 0.35 * x * x;
  if (abs(tvCell(s, 0.09)) < 0.02 && s < 0.05 && s > -0.14 && abs(x) < 0.52 && sin(x * 30 + floor(s * 11) * 2) > 0.05) return 'dash';
  if (w > 0.2 && x < -0.05 && sin(x * 40) > 0.4 && sin(w * 34) > 0.3) return 'dash';
});
const tverror = tvScreen({ mark: { c: '#fcac20', clear: 0.9 } }, (x, w) => {
  if (min(stroke(x, w, [-0.42, 0.2, -0.17, 0.04, -0.36, -0.16], 0.065), stroke(x, w, [0.4, 0.24, 0.2, 0.08, 0.44, -0.06], 0.065)) < 0) return 'mark';
  if (stroke(x, w, [-0.08, -0.22, 0.02, -0.28, 0.16, -0.27, 0.24, -0.18], 0.045) < 0) return 'mark';
});

// What the tiger cubs hold: a wallet with an S on it, or a telephone.
const cubWallet = (x, v, ax, m) => {
  if (m !== 'item') return;
  const u = x - 0.06 + 0.2 * (v + 0.6), w = v + 0.6;
  if (stroke(u, w, [0.13, 0.1, 0.0, 0.16, -0.12, 0.09, -0.08, 0.0, 0.08, -0.04, 0.1, -0.13, -0.02, -0.18, -0.14, -0.12], 0.036) < 0 || line(u, w, 0.02, 0.24, 0.0, -0.25, 0.018) < 0) return 'bronze';
  if (abs(v + 0.13 - 0.1 * x) < 0.017) return 'line';
  if (v > -0.24 + 0.1 * x && v < -0.13 + 0.1 * x) return 'edge';
};
const cubswallet = face({ bronze: '#a8703c', line: '#0c5478', edge: '#6cd0e4' }, cubWallet);
const cubsphone = face({ bronze: '#7c4420', bump: '#58d4d4', glass: '#14242c', line: '#0c6c74' }, (x, v, ax, m) => {
  if (m !== 'item') return;
  const b = rect(x + 0.13, v + 0.27, 0.19, 0.16, 0.06);
  if (min(disc(x + 0.21, v + 0.2, 0.06), disc(x + 0.21, v + 0.34, 0.06), disc(x + 0.07, v + 0.27, 0.06)) < 0) return 'glass';
  if (b < 0) return b > -0.022 ? 'line' : 'bump';
  if (min(stroke(x, v, [-0.02, -0.5, -0.02, -0.7, -0.13, -0.72], 0.034), stroke(x, v, [0.1, -0.5, 0.1, -0.74], 0.034), stroke(x, v, [0.25, -0.49, 0.12, -0.61, 0.25, -0.74], 0.032)) < 0) return 'bronze';
});

// The wrappings of a hippo that is also a mummy.
const happyhippowraps = { paints: { band: '#e0b45c', gap: '#6c5424', hide: '#8c9430' }, mark(x, y, z, m) {
  if (m !== 'hippo' && m !== 'spot') return;
  const u = 0.955 * x + 0.296 * y, v = 0.824 * y - 0.255 * x + 0.506 * (z - 0.54);
  if (u > 0.06 && v < 0.06) return 'hide';
  if (u > -0.02 && v < 0.0) return;
  const a = atan2(v - 0.2, u - 0.5) * 7 + 0.9 * noise(u * 5, v * 5, 1, 4), s = a - floor(a);
  return s < 0.2 ? 'gap' : 'band';
} };

// Signs cut into the Viking Novelty keys; d is the distance to the sign.
const vikingnovSign = (sign, paints, rusty) => ({ paints, mark(x, y, z, m) {
  if (m === 'top') {
    if (sign(x, y, abs(x)) < 0) return 'ink';
    if (sign(x - 0.036, y + 0.036, abs(x - 0.036)) < 0) return 'lip';
  }
  if (!rusty) return;
  const n = 0.34 * (noise(x * 5, y * 11, z * 9, 3) - 0.5) + 0.3 * (noise(x * 16, y * 16, z * 16, 8) - 0.5);
  if (m === 'top') return min(disc(x - 0.16, y + 0.42, 0.44, 0.26), disc(x + 0.42, y - 0.5, 0.18, 0.3), disc(x - 0.62, y + 0.4, 0.1, 0.3)) + n < 0 ? 'verdigris' : undefined;
  return noise(x * 1.7 + 4, y * 1.7, z * 1.4, 6) + n * 0.7 > (x < -0.6 ? 0.5 : 0.62) ? 'verdigris' : undefined;
} });
const VIKINGNOV_HORN = [0.5, 0.56, 0.6, 0.42, 0.6, 0.26, 0.52, 0.13, 0.39, 0.09, 0.31, 0.27, 0.42, 0.33, 0.49, 0.43];
const VIKINGNOV_DOME = [0.16, 0.34, 0.27, 0.26, 0.35, 0.06, 0.16, 0.06], VIKINGNOV_NOSE = [0, 0.4, 0.11, 0.37, 0.11, -0.16, 0, -0.27];
const VIKINGNOV_CHEEK = [0.43, -0.17, 0.29, -0.17, 0.27, -0.29, 0.18, -0.38, 0.21, -0.44, 0.44, -0.41, 0.47, -0.3];
const vikingnovHelm = (x, y, ax) => min(poly(ax, y, VIKINGNOV_HORN), poly(ax, y, VIKINGNOV_DOME), poly(ax, y, VIKINGNOV_NOSE), rect(ax - 0.29, y + 0.05, 0.13, 0.055), poly(ax, y, VIKINGNOV_CHEEK));
const VIKINGNOV_BLADE = [-0.5, 0.62, -0.33, 0.6, 0.21, 0.02, 0.09, -0.08, -0.47, 0.44];
const vikingnovSwords = (x, y, ax) => {
  const b = poly(x, y, VIKINGNOV_BLADE), c = poly(-x, y, VIKINGNOV_BLADE), hilt = min(line(ax, y, 0.13, -0.2, 0.32, -0.01, 0.036), line(ax, y, 0.29, -0.17, 0.4, -0.29, 0.042), disc(ax - 0.48, y + 0.38, 0.07));
  return min(b, max(c, 0.05 - b), hilt);
};
const VIKINGNOV_BIT = [-0.1, 0.47, -0.02, 0.62, 0.61, 0.26, 0.54, 0.08, 0.25, -0.36, 0.3, -0.1, 0.26, 0.1, 0.13, 0.28];
const vikingnovHaft = (x, y, a) => { const s = 0.62 * x + 0.785 * y, t = 0.785 * x - 0.62 * y; return max(abs(t + 0.045) - 0.078, s - a, -0.76 - s, s < a - 0.24 && abs(tvCell(s + 0.6 * t - a, 0.16)) < 0.024 ? 0.01 : -9); };
const vikingnovAxe = (x, y) => min(poly(x, y, VIKINGNOV_BIT), vikingnovHaft(x, y, 0.2), line(x, y, 0.24, 0.6, 0.34, 0.54, 0.035));
const vikingnovHammer = (x, y) => {
  const s = 0.65 * (x - 0.18) + 0.76 * (y - 0.31), t = 0.76 * (x - 0.18) - 0.65 * (y - 0.31);
  return min(rect(abs(t) - 0.25, s, 0.085, 0.19, 0.04), max(rect(t, s, 0.105, 0.12, 0.02), 0.035 - hypot(s, t)), vikingnovHaft(x, y, 0.06), disc(x - 0.33, y - 0.46, 0.05, 0.035));
};
const vikingnovShield = (x, y) => {
  const r = hypot(x, y - 0.02), a = atan2(y - 0.02, x), k = a - (PI / 4) * round(a / (PI / 4));
  return min(max(abs(r - 0.51) - 0.085, 0.045 - hypot(r * cos(k) - 0.51, r * sin(k))), max(0.028 - abs(abs(x) - 0.12), 0.028 - abs(abs(x) - 0.28), r - 0.385, 0.17 - r), r - 0.09);
};
const VIKINGNOV_COPPER = { ink: { c: '#33302f', matte: true }, lip: '#d88860', verdigris: { c: '#6cc4b4', matte: true } }, VIKINGNOV_BLACK = { ink: '#141518', lip: '#c8cace' };
const vikingnovhelm = vikingnovSign(vikingnovHelm, VIKINGNOV_COPPER, true), vikingnovswords = vikingnovSign(vikingnovSwords, VIKINGNOV_BLACK), vikingnovaxe = vikingnovSign(vikingnovAxe, VIKINGNOV_COPPER, true);
const vikingnovshield = vikingnovSign(vikingnovShield, { ink: '#141518', lip: '#8c8e94' }), vikingnovhammer = vikingnovSign(vikingnovHammer, VIKINGNOV_COPPER, true);

// The scenes inside the Astrovert's resin, drawn the way they face us: u across, v up.
const astroScene = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'scene' ? draw(0.955 * x + 0.296 * y, 0.824 * y - 0.255 * x + 0.506 * (z - 0.54)) : undefined; } });
const astroStar = (u, v, r) => hypot(u, v) - r * (0.68 + 0.32 * cos(5 * atan2(u, v)));
const ASTRO_STARS = [[0.86, -0.06, 0.1], [0.4, -0.56, 0.08], [-0.6, -0.3, 0.07], [0.42, 0.86, 0.08]];

const astroSurfer = (u, v) => {
  for (const [a, b, r] of ASTRO_STARS) if (astroStar(u - a, v - b, r) < 0) return 'star';
  const head = disc(u - 0.3, v - 0.56, 0.2, 0.19);
  if (head < 0) return disc(u - 0.36, v - 0.49, 0.13, 0.11) < 0 ? (disc(u - 0.31, v - 0.53, 0.03) < 0 ? 'white' : 'visor') : stroke(u, v, [0.18, 0.66, 0.34, 0.7, 0.46, 0.62], 0.03) < 0 ? 'suit' : 'white';
  if (min(disc(u + 0.4, v - 0.22, 0.075, 0.085), disc(u - 0.64, v - 0.12, 0.08)) < 0) return 'glove';
  const arms = min(stroke(u, v, [-0.12, 0.48, -0.32, 0.42, -0.4, 0.28], 0.085), stroke(u, v, [0.24, 0.34, 0.46, 0.3, 0.6, 0.18], 0.075));
  const left = stroke(u, v, [-0.06, 0.2, -0.22, 0.06, -0.38, -0.14, -0.44, -0.24], 0.1), right = stroke(u, v, [0.12, 0.18, 0.28, 0.02, 0.32, -0.24], 0.1), legs = min(left, right);
  const body = poly(u, v, [-0.2, 0.54, 0.14, 0.44, 0.24, 0.3, 0.16, 0.12, -0.1, 0.14, -0.18, 0.3]), all = min(arms, legs, body);
  if (all < 0) {
    if (min(line(u, v, -0.4, -0.02, -0.22, -0.1, 0.034), line(u, v, 0.2, -0.08, 0.4, -0.08, 0.034), line(u, v, -0.03, 0.36, 0.1, 0.3, 0.036), line(u, v, -0.45, 0.32, -0.34, 0.32, 0.02)) < 0) return 'white';
    if (legs < 0 && v < -0.13) return v > -0.18 ? 'suit' : 'glove';
    return (abs(body) < 0.02 && arms > -0.05 && legs > -0.07) || (abs(legs) < 0.02 && body < 0) ? 'fold' : 'suit';
  }
  if (min(all, head) < 0.045) return 'deep';
  const b = stroke(u, v, [-0.56, -0.22, -0.02, -0.42, 0.72, -0.24], 0.04);
  if (b < 0) return 'board';
  if (poly(u, v, [-0.2, -0.22, -0.02, -0.12, 0.14, -0.22, -0.02, -0.36]) < 0) return 'glow';
  const r = hypot(u - 0.05, v * 1.1), a = atan2(v, u), s = sin(r * 21 + a * 1.6 + 5 * noise(u * 2.4, v * 2.4, 1, 5));
  if (r > 0.6 && s > 0.62 && noise(u * 5, v * 5, 1, 9) > (u < 0 ? 0.42 : 0.56)) return 'foam';
  return s < -0.25 ? 'deep' : undefined;
};
const astrosea = astroScene({ star: { c: '#ffd83c', clear: 1 }, white: '#f2f0ea', visor: '#1c1a1e', suit: { c: '#f87c28', clear: 0.5 }, fold: '#a83c14', glove: '#4c5058', deep: '#0e3244', foam: '#c4e4ec', board: '#f08048', glow: '#4cd4dc' }, astroSurfer);
const astroseared = astroScene({ star: { c: '#ffd83c', clear: 1 }, white: '#f4f0ea', visor: '#1c1a1e', suit: { c: '#f04424', clear: 0.5 }, fold: '#8c1c14', glove: '#b4b6ba', deep: '#241014', foam: '#dcd8da', board: '#e06038', glow: '#e4502c' }, astroSurfer);
const astroseapink = astroScene({ star: { c: '#ffd83c', clear: 1 }, white: '#fbe4ee', visor: '#2a2438', suit: { c: '#f494c8', clear: 0.5 }, fold: '#a8407c', glove: '#58c4e4', deep: '#241c5c', foam: '#c8b4f0', board: '#5cc8ec', glow: '#3cc4f0' }, astroSurfer);

const ASTRO_LEAVES = [[-0.66, 0.36, 1], [-0.5, -0.22, 2], [0.06, -0.6, 0], [0.64, -0.32, 3], [0.8, 0.3, 1], [0.44, 0.82, 2], [-0.3, 0.92, 3], [-0.98, -0.1, 1], [0.5, -0.86, 0], [-0.4, -0.72, 3]];
const ASTRO_SPARKS = [[0.88, -0.02, 0.07], [0.5, -0.36, 0.075], [-0.58, 0.1, 0.075], [-0.3, -0.42, 0.075], [0.66, 0.44, 0.065], [-0.66, 0.56, 0.06], [0.14, -0.66, 0.065]];
const astroSloth = (u, v) => {
  if (disc(u - 0.0, v - 0.6, 0.21, 0.19) < 0) return disc(u - 0.11, v - 0.54, 0.1, 0.1) < 0 ? 'visor' : hypot(u + 0.06, v - 0.59) < 0.065 ? (hypot(u + 0.06, v - 0.59) < 0.035 ? 'visor' : 'glove') : line(u, v, 0.02, 0.76, 0.18, 0.68, 0.028) < 0 ? 'suit' : 'white';
  if (stroke(u, v, [-0.04, 0.3, 0.12, 0.4, 0.24, 0.4], 0.065) < 0) return u > 0.16 ? 'glove' : 'suit';
  const s = astroStar(u - 0.36, v - 0.27, 0.27);
  if (s < 0) return s < -0.04 || u + v > 0.62 ? 'star' : 'gold';
  if (min(disc(u - 0.04, v + 0.22, 0.15, 0.085), disc(u - 0.34, v + 0.08, 0.17, 0.085)) < 0) return sin(u * 50) > 0.55 ? 'white' : 'glove';
  const body = min(disc(u + 0.2, v - 0.32, 0.2, 0.2), disc(u + 0.12, v - 0.16, 0.24, 0.17)), legs = min(stroke(u, v, [-0.08, 0.14, 0.1, 0.08, 0.26, -0.04], 0.09), stroke(u, v, [-0.16, 0.08, -0.12, -0.06, -0.02, -0.16], 0.09));
  if (disc(u - 0.09, v - 0.17, 0.06) < 0) return 'visor';
  if (min(body, legs) < 0) return min(abs(legs), abs(body + 0.06)) < 0.018 ? 'fold' : abs(u - 0.16) < 0.028 && legs < 0 ? 'white' : 'suit';
  if (rect(u + 0.42, v - 0.38, 0.07, 0.2, 0.04) < 0) return sin(v * 40) > 0 ? 'glove' : 'visor';
  if (stroke(u, v, [-0.42, 0.1, -0.34, -0.12, -0.18, -0.24], 0.055) < 0) return 'fold';
  for (const [a, b, r] of ASTRO_SPARKS) if (astroStar(u - a, v - b, r) < 0) return 'star';
  // Rosettes of pointed leaves, each lying over the next.
  for (const [a, b, k] of ASTRO_LEAVES) {
    const p = u - a, q = v - b, r = hypot(p, q), t = atan2(p, q) / (2 * PI) * 7 + k * 0.4, f = abs(t - round(t)), w = min(0.5, 1.25 * (1 - r / 0.46));
    if (r < 0.46 && f < w) return f > w - 0.02 / max(r, 0.08) ? 'under' : f < 0.012 / max(r, 0.05) ? 'rib' : r > 0.24 ? 'tip' : undefined;
  }
  return 'under';
};
const astrojungle = astroScene({ star: { c: '#ffd83c', clear: 1 }, gold: '#e8a018', white: '#f0eee8', visor: '#221c20', suit: { c: '#f4702c', clear: 0.5 }, fold: '#98300c', glove: '#4a4c54', under: '#0c4c28', rib: '#1c7030', tip: { c: '#84e84c', clear: 0.6 } }, astroSloth);
const astrojunglepink = astroScene({ star: { c: '#ffd83c', clear: 1 }, gold: '#e8a018', white: '#fbe8f2', visor: '#3c3448', suit: { c: '#f09ccc', clear: 0.5 }, fold: '#a84888', glove: '#a890d0', under: '#2c2470', rib: '#2c4ca4', tip: { c: '#44d0e0', clear: 0.6 } }, astroSloth);

const heiststripes = face({ red: '#b83448', teal: '#3cacb8' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (line(ax, v, 0.52, 0.02, 0.62, -0.1, 0.05) < 0) return 'teal';
  if (line(ax, v, 0.42, -0.08, 0.52, -0.24, 0.05) < 0) return 'red';
});

const heistlick = face({ red: '#a8303c' }, (x, v, ax, m) => (m === 'face' && ax < 0.1 && v < -0.2 ? 'red' : undefined));

const heistcow = face({ brown: '#6c5450', green: '#5ca45c', amber: '#f09c34' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (line(x, v, -0.42, -0.06, -0.52, -0.24, 0.05) < 0) return 'amber';
  if (line(x, v, -0.54, 0.0, -0.64, -0.16, 0.05) < 0) return 'green';
  if (disc(x + 0.6, v + 0.12, 0.26, 0.24) + 0.05 * sin(x * 9) < 0 || disc(x - 0.6, v + 0.34, 0.2, 0.26) < 0) return 'brown';
});

/** A ladybird on the front leaf. */
const sweedbug = {
  paints: { red: '#e42c28', ink: '#1c181c' },
  mark(x, y, z, m) {
    if (z < 0.8 || !['leaf', 'low', 'rib', 'dark'].includes(m)) return;
    const u = (x - 0.52) * 0.8 + (y + 0.18) * 0.6, w = (y + 0.18) * 0.8 - (x - 0.52) * 0.6;
    if (disc(u, w - 0.17, 0.1, 0.07) < 0) return 'ink';
    if (disc(u, w, 0.16, 0.18) < 0) return abs(u) < 0.022 || disc(abs(u) - 0.085, w - 0.06, 0.035) < 0 || disc(abs(u) - 0.08, w + 0.07, 0.035) < 0 ? 'ink' : 'red';
  },
};

const duckiesea = { paints: { teal: '#2cb0c8', foam: '#ece8dc' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const t = abs(x) > abs(y) ? y : x, w = z - 0.34 - 0.03 * sin(t * 6);
  if (w > -0.02) return 'teal';
  if (disc(abs(t + 0.1) - 0.42, z - 0.14 + 0.05 * t, 0.12, 0.05) < 0 || disc(t - 0.02, z - 0.2, 0.04) < 0) return 'foam';
} };

const duckiegift = { paints: { ribbon: '#1c3c38', star: '#f0dcd0', gold: '#f4c030', red: '#e8403c', blue: '#3c98dc' }, mark(x, y, z, m) {
  if (m === 'wall' || m === 'tip') {
    const a = atan2(x, y) / 0.42, i = Math.round(a), b = z - 0.86 - 0.5 * ((i * 0.37 + 9) % 1);
    return hypot((a - i) * 0.32, b * 0.7) < 0.085 ? ['red', 'gold', 'blue'][(i + 12) % 3] : undefined;
  }
  if (m !== 'body' && m !== 'rim') return;
  const t = abs(x) > abs(y) ? y : x, q = abs(abs(t) - 0.02);
  if (q < 0.17) return q > 0.14 && m === 'body' ? 'star' : m === 'body' || z < 0.72 ? 'ribbon' : undefined;
  if (m === 'body') { const a = abs(abs(t) - 0.55), b = abs(z - 0.24); if ((a < 0.022 && b < 0.1) || (b < 0.022 && a < 0.1)) return 'star'; }
} };

const duckiesalmon = { paints: { fat: '#fce4c8' }, mark(x, y, z, m) {
  const t = abs(x) > abs(y) ? y : x;
  if (m === 'body' && abs(((z * 7 + 1.2 * sin(t * 4.4) + 20) % 1) - 0.5) < 0.17) return 'fat';
} };

const duckiewaves = { paints: { foam: '#eef0ec' }, mark(x, y, z, m) {
  if (m !== 'body' || z > 0.36) return;
  const t = abs(x) > abs(y) ? y : x, r = Math.floor(z / 0.13), u = ((t + 9 + (r & 1) * 0.15) / 0.3) % 1, d = hypot((u - 0.5) * 0.3, z - r * 0.13);
  return d < 0.05 || (d > 0.085 && d < 0.13) ? 'foam' : undefined;
} };

const duckiecorn = { paints: { red: '#f05028', dark: '#1c1a1e', ice: '#f4f0ec' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'rim') return;
  return Math.sin((abs(x) > abs(y) ? y : x) * 13) > 0 ? 'red' : undefined;
} };

// The cloth of Terrarium v1's pots: sprigs, falling rain, a loose grid.
const potCloth = (ink, draw) => ({ paints: { ink }, mark(x, y, z, m) { if (m !== 'body') return; const side = abs(x) > abs(y); return draw(side ? y + 0.1 : x, z) ? 'ink' : undefined; } });
const potSprigs = (ink) => potCloth(ink, (u, z) => { const i = round(u / 0.4), p = u - i * 0.4 - 0.04 * sin(z * 9 + i), q = abs(p), k = (z + i * 0.1) / 0.24; return q < 0.022 || (q < 0.15 && abs(k - floor(k) - 0.35 - q * 2.4) < 0.16 + q * 0.5); });
const sprigpot = potSprigs('#cce0a4'), sprigpale = potSprigs('#d8e8b4');
const potRain = (u, z) => { const i = floor(u / 0.13), p = u - i * 0.13 - 0.065, k = (z + 0.13 * (i & 1) + 0.05 * sin(i * 3)) / 0.3; return abs(p) < 0.032 && abs(k - floor(k) - 0.5) < 0.3; };
const rainpot = potCloth('#c4f4f4', potRain), rainpale = potCloth('#d4f8f8', potRain);
const gridpot = potCloth('#ecdcbc', (u, z) => { const p = u / 0.36 + 0.06 * sin(z * 8), q = (z + 0.03 * sin(u * 7)) / 0.25; return abs(p - round(p)) < 0.075 || abs(q - round(q) + 0.2) < 0.1; });

// Backs of the insects on Miracle Islands, u from tail to head and w across, and the veins in the resin below them.
const miracleBack = (paints, draw) => ({ paints, mark(x, y, z, m) { if (m === 'body') return abs(noise(x * 2.6 + 3, y * 2.6, z * 3, 31) - 0.5) < 0.028 ? 'vein' : undefined; if (m !== 'bug' && m !== 'head') return; const P = (x + y) * 0.707 - 0.2, Q = (y - x) * 0.707 - 0.02; return draw(P * 0.97 + Q * 0.24, Q * 0.97 - P * 0.24, m); } });
const jewelbeetle = miracleBack({ gold: '#e8e04c', line: '#14606c', vein: '#fcc048' }, (u, w, m) => (m !== 'bug' ? undefined : abs(w) < 0.025 ? 'line' : abs(abs(w + 0.01) - 0.105) < 0.032 ? 'gold' : undefined));
const longhorn = miracleBack({ red: '#e42c3c', dark: '#3c7428', vein: '#5cd0b0' }, (u, w, m) => (m === 'head' ? (u > 0.42 ? 'red' : undefined) : disc(u + 0.06, w + 0.13, 0.12, 0.05) < 0 ? 'red' : abs(w) < 0.022 || abs(u - 0.14) < 0.024 ? 'dark' : undefined));
const spreadladybird = miracleBack({ white: '#fcf8ec', black: '#241c1c', vein: '#a8d848' }, (u, w, m) => {
  if (m !== 'bug') return;
  if (abs(w) < 0.02 + 0.22 * max(0, 0.08 - u) || u > 0.22) return 'black';
  for (const [a, b] of [[0.1, 0.12], [-0.06, 0.16], [-0.18, 0.14]]) if (hypot(u - a, abs(w) - b) < 0.042) return 'white';
});
const bigspots = miracleBack({ black: '#201a1c', vein: '#f07ca8' }, (u, w, m) => (m === 'bug' && (disc(u - 0.02, abs(w) - 0.12, 0.1, 0.06) < 0 || abs(w) < 0.014 || abs(u - 0.24) < 0.022) ? 'black' : undefined));
const snailshell = miracleBack({ dark: '#443070', pale: '#a88cd0', vein: '#d8ec70' }, (u, w, m) => { if (m !== 'bug') return; const k = (hypot(u, w * 1.35) * 9.5 - atan2(w * 1.35, u) / (2 * PI)), f = k - floor(k); return f < 0.3 ? 'dark' : f > 0.72 ? 'pale' : undefined; });

// Dwarf Factory: Vivarium: what lies under the glass, drawn as it looks over the near corner of the key.
const vivariumTilt = 0.76, vivariumGleam = [286, 0, 312, 26, 322, 58, 314, 92, 292, 126];
const vivariumScene = (paints, draw) => ({ paints: Object.fromEntries(Object.entries(paints).map(([k, c]) => [k, k === 'bead' ? c : { c, matte: true }])), mark(x, y, z, m) {
  if (m === 'shelf') return paints.stone ? 'stone' : paints.gem ? 'gemlit' : 'shelf';
  const a = 0.707;
  let p = (x + y) * a, q = (y - x) * a * sin(vivariumTilt) + z * 1.5 * cos(vivariumTilt);
  // The insect lies in the middle of the glass, below the spot you look through.
  if (m !== 'body') { const t = (z - 0.95) / 0.862, k = x - 0.15 * t, l = y + 0.484 * t; p = (k + l) * a; q = (l - k) * a * 0.9 + 0.98; if (stroke(205 + 128 * p, 226 - 128 * q, vivariumGleam, 3.4) < 0) return 'gleam'; }
  const u = 205 + 128 * p, w = 226 - 128 * q, k = m === 'body' ? 1 : 0.8;
  return draw(205 + (u - 205) * k, 104 + (w - 104) * k, m, x, y, z) ?? (m === 'body' || m === 'glass' ? undefined : 'ground');
} });
/** An oval between two points, r wide: [distance, along, across]. */
const vivariumLeaf = (u, w, ax, ay, bx, by, r) => { const l = hypot(bx - ax, by - ay), c = (bx - ax) / l, s = (by - ay) / l, p = (u - (ax + bx) / 2) * c + (w - (ay + by) / 2) * s, q = (w - (ay + by) / 2) * c - (u - (ax + bx) / 2) * s; return [hypot(p / (l / 2), q / r) - 1, p / (l / 2), q / r]; };
const vivariumSkirt = (u, w, x, y) => {
  if (w > 250 && abs(u - 228) < 56 && (w - 250 + 0.005 * (u - 228) ** 2) % 19 < 8) return 'shelf';
  if ((x < -0.5 || y > 0.4) && noise(w * 0.06, u * 0.02, 1, 3) > 0.4) return 'plank';
  const k = noise(u * 0.05, w * 0.05, 2, 9);
  if (k > 0.62) return k > 0.76 ? 'cup' : 'moss';
};
/** True on thin lines that cross a wing at even steps. */
const vivariumBar = (p, k, w) => abs(p * k - round(p * k)) < w;

const vivariumWings = [
  [[194, 96, 190, 56, 168, 22, 134, 0, 116, 18, 114, 58, 126, 92, 154, 100], 196, 94, 'wing'],
  [[196, 94, 150, 98, 120, 98, 110, 122, 120, 152, 150, 164, 176, 156, 190, 130], 198, 94, 'low'],
  [[206, 98, 214, 138, 234, 162, 266, 172, 278, 152, 256, 118, 228, 102], 204, 96, 'low'],
  [[214, 90, 236, 56, 276, 36, 312, 44, 322, 72, 306, 100, 262, 114], 214, 92, 'far'],
];
const vivariumPapillon = (paints) => vivariumScene(paints, (u, w, m, x, y) => {
  if (m === 'body') return vivariumSkirt(u, w, x, y);
  if (hypot(u - 213, w - 66) < 12 || hypot(u - 204, w - 90) < 10) return 'bead';
  if (stroke(u, w, [210, 56, 200, 34, 206, 8], 3.2) < 0 || stroke(u, w, [217, 56, 232, 28, 254, 12], 3.2) < 0) return 'brass';
  const [t, along] = vivariumLeaf(u, w, 200, 96, 184, 156, 11);
  if (t < 0) return vivariumBar(along, 2.5, 0.16) ? 'edge' : 'low';
  for (const [shape, hx, hy, paint] of vivariumWings) {
    const d = poly(u, w, shape);
    if (d > 0) continue;
    if (d > -5) return 'edge';
    const g = atan2(w - hy, u - hx) * 4, r = hypot(u - hx, w - hy);
    if (paint === 'far') return r > 82 ? 'wing' : abs(g - round(g)) * r / 4 < 3.4 || abs(r - 40) < 3 || abs(r - 64) < 3 ? 'gap' : 'brass';
    if (d > -11 && vivariumBar(g, 1.5, 0.22)) return 'dot';
    if (abs(g - round(g)) * r / 4 < 2.2 || abs(r - 58) < 2.2) return 'edge';
    return r < 22 ? 'brass' : paint;
  }
  const b = stroke(u, w, [70, 120, 110, 158, 158, 176, 204, 196, 252, 190, 290, 160, 322, 116], 15);
  if (b < 0) return (b + 3 * sin(u * 0.09 + w * 0.05)) % 7 < -4 ? 'pale' : 'wood';
  if (hypot(u - 90, w - 112) < 10 || hypot(u - 104, w - 186) < 11 || hypot(u - 334, w - 116) < 14 || hypot(u - 316, w - 152) < 9) return 'cup';
  if (noise(u * 0.045, w * 0.045, 3, 6) > 0.72) return 'wood';
});

const vivariumOars = [[212, 58, 104, 30, 17], [208, 76, 100, 88, 17], [224, 62, 328, 76, 18], [220, 78, 298, 142, 17]], vivariumLily = [[82, 124, 100, 182, 13], [60, 166, 112, 182, 12], [322, 90, 330, 140, 11]], vivariumPads = [[134, 120, 25], [146, 186, 21], [196, 208, 24], [246, 120, 14]];
const vivariumLibellule = (paints) => vivariumScene(paints, (u, w, m, x, y) => {
  if (m === 'body') return hypot((u - 206) / 60, (w - 240) / 17) < 1 || (w > 262 && abs(u - 206) < 36 - (w - 262) * 0.2 && w % 16 < 11) ? 'stone' : vivariumSkirt(u, w > 236 ? w - 60 : w, x, y);
  if (hypot(u - 208, w - 36) < 11 || hypot(u - 230, w - 34) < 11 || hypot(u - 216, w - 56) < 9) return 'bead';
  const [t, along] = vivariumLeaf(u, w, 214, 78, 188, 160, 12);
  if (t < 0) return vivariumBar(along, 2.6, 0.14) ? 'edge' : 'low';
  if (hypot((u - 216) / 17, (w - 66) / 20) < 1) return 'brass';
  for (const l of vivariumOars) {
    const [d, p, q] = vivariumLeaf(u, w, ...l);
    if (d < 0) return p < -0.32 ? (abs(q) < 0.25 ? 'edge' : 'brass') : d > -0.24 || abs(q) < 0.12 || vivariumBar(p, 4, 0.1) ? 'edge' : 'wing';
  }
  const b = stroke(u, w, [184, 104, 168, 132, 178, 162, 212, 178, 256, 174, 296, 152, 316, 130], 13);
  if (b < 0) return (b + 3 * sin(u * 0.09 + w * 0.05)) % 7 < -4 ? 'pale' : 'wood';
  if (vivariumLily.some((l) => vivariumLeaf(u, w, ...l)[0] < 0)) return 'cup';
  for (const [a, c, r] of vivariumPads) { const e = hypot(u - a, (w - c) * 1.5), g = atan2(w - c, u - a); if (e < r && abs(g - 0.6) > 0.25) return e > r - 4 || abs(sin(g * 5)) < 0.18 ? 'padrim' : 'pad'; }
});

const vivariumGems = [[70, 160, 92, 108, 13], [100, 176, 116, 128, 13], [318, 150, 330, 86, 13], [300, 150, 304, 110, 10], [130, 210, 148, 178, 10]], vivariumGems2 = [[158, 246, 136, 200, 15], [204, 268, 192, 226, 18], [244, 268, 258, 232, 13], [104, 232, 92, 204, 10]];
const vivariumGem = (u, w, list) => { for (const l of list) { const [d, , q] = vivariumLeaf(u, w, ...l); if (d < 0) return q > 0.1 ? 'gem' : 'gemlit'; } };
const vivariumScarabee = (paints) => vivariumScene(paints, (u, w, m, x, y) => {
  const g = vivariumGem(u, w, vivariumGems2);
  if (g) return g;
  if (m === 'body') return vivariumSkirt(u, w > 236 ? w - 60 : w, x, y);
  if (hypot(u - 243, w - 60) < 7) return 'bead';
  if (hypot(u - 203, w - 62) < 7) return 'bead';
  // Head and shoulders in dark plates, with two hooked horns.
  if (stroke(u, w, [212, 44, 192, 30, 186, 8, 200, -8], 4.5) < 0 || stroke(u, w, [234, 44, 254, 30, 260, 8, 246, -8], 4.5) < 0) return 'wood';
  const h = hypot((u - 223) / 24, (w - 56) / 20);
  if (h < 1) return h > 0.72 || abs(u - 223) < 3 || abs(w - 60) < 2.5 ? 'brass' : 'wood';
  const [a, , c] = vivariumLeaf(u, w, 206, 68, 146, 114, 15), [e] = vivariumLeaf(u, w, 226, 68, 216, 142, 16);
  if (a < 0) return a > -0.3 || abs(c) > 0.6 ? 'brass' : 'red';
  if (e < 0) return e < -0.3 && noise(u * 0.2, w * 0.2, 1, 4) > 0.55 ? 'edge' : 'brass';
  const [t, p] = vivariumLeaf(u, w, 200, 66, 180, 146, 27);
  if (t < 0) return vivariumBar(p, 3, 0.17) ? 'edge' : 'low';
  for (const l of [[174, 88, 80, 66, 21], [226, 102, 298, 166, 21]]) { const [d, r, q] = vivariumLeaf(u, w, ...l); if (d < 0) return d > -0.22 || abs(q) < 0.1 || vivariumBar(r, 1.5, 0.05) ? 'edge' : 'wing'; }
  const b = stroke(u, w, [236, 156, 238, 196, 262, 214], 20);
  if (b < 0) return b > -6 || hypot((u % 18) - 9, (w % 18) - 9) > 7 ? 'wood' : 'edge';
  if (stroke(u, w, [172, 118, 146, 150, 150, 170], 5) < 0) return 'low';
  return vivariumGem(u, w, vivariumGems);
});

const vivariumBrass = { gleam: '#fbfbfa', brass: '#c08450', edge: '#1e2026', bead: '#e4382c', wood: '#8c5844', pale: '#b88068' };
const vivariumceleste = vivariumPapillon({ ...vivariumBrass, wing: '#38b8d0', low: '#2c9cc8', dot: '#c4ecf0', cup: '#e04c74', shelf: '#e8a078', plank: '#3c98a4', moss: '#d83c2c', gap: '#241c1c', ground: '#1e1a1c' });
const vivariummarigold = vivariumPapillon({ ...vivariumBrass, wing: '#f0a028', low: '#e4502c', dot: '#fae4b4', cup: '#f0b428', wood: '#a87034', pale: '#d09c58', shelf: '#d8682c', plank: '#d08c44', moss: '#4c9430', gap: '#241c14', ground: '#1c1812' });
const vivariumplum = vivariumLibellule({ ...vivariumBrass, wing: '#30b4bc', low: '#2cacc8', cup: '#e44438', pad: '#d85c28', padrim: '#e88c4c', stone: '#a8a098', shelf: '#e8a078', plank: '#3c98a4', moss: '#c83c2c', ground: '#4a2030' });
const vivariumpond = vivariumLibellule({ ...vivariumBrass, wing: '#ec4824', low: '#f09024', cup: '#f0c468', pad: '#5c8c48', padrim: '#8cb464', wood: '#a87034', pale: '#d09c58', stone: '#a4a094', shelf: '#d8682c', plank: '#d08c44', moss: '#5c8c30', ground: '#1c3a2c' });
const vivariumruby = vivariumScarabee({ ...vivariumBrass, wing: '#34b8c8', low: '#2878b0', red: '#e45030', brass: '#cc9c64', gem: '#b8304c', gemlit: '#ec7c94', shelf: '#e8a078', plank: '#3c98a4', moss: '#d83434', cup: '#e46c84', ground: '#3a1a26' });

// Goldenstar Keycap: Hundun: faces and markings painted on the lid and the limbs of the cube.
const hundunPrint = (x, v, a, b, r) => min(disc(x - a, v - b, r, r * 0.8), disc(x - a + r * 1.1, v - b - r * 1.1, r * 0.36, r * 0.5), disc(x - a, v - b - r * 1.5, r * 0.36, r * 0.5), disc(x - a - r * 1.1, v - b - r * 1.1, r * 0.36, r * 0.5));
const hundunPrints = [[0.93, 0.36, 0.09], [0.97, -0.08, 0.08], [0.84, -0.62, 0.1], [-0.9, 0.34, 0.09], [-0.88, -0.6, 0.09]];
const hundunpale = face({ ink: '#1e1c20', pink: '#f04c94', violet: '#8c3cb4' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'limb' && m !== 'lip') return;
  if (hundunPrints.some(([a, b, r]) => hundunPrint(x, v, a, b, r) < 0)) return 'ink';
  if (stroke(x, v, [-0.3, 0.74, 0, 0.68, 0.2, 0.76, 0.44, 0.7], 0.04) < 0) return 'pink';
  if (v > 0.9 && x > 0.1) return 'violet';
  if (disc(x + 0.5, v - 0.8, 0.09, 0.07) < 0 || disc(x - 0.6, v - 0.88, 0.1, 0.07) < 0) return 'ink';
}, -2);
const hundunbuu = face({ ink: '#1e1a1c', hair: '#6428b8', glove: '#f0dc2c' }, (x, v, ax, m) => {
  if (m === 'limb') return v > 0.1 || (x > 0 && v < -0.35) ? 'glove' : undefined;
  if (m !== 'body' && m !== 'lip') return;
  if (v > 0.94 + 0.05 * sin(x * 9) || (x < -0.62 && v > 0.72)) return 'hair';
  if (stroke(ax, v, [0.14, 0.72, 0.34, 0.82], 0.035) < 0 || disc(ax - 0.27, v - 0.68, 0.07, 0.035) < 0) return 'ink';
}, -2);
const hundunpika = face({ ink: '#1c1a18', red: '#e43c20', white: '#f8f6f0' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'lip' && m !== 'limb') return;
  if (disc(ax - 0.31, v - 0.79, 0.03) < 0) return 'white';
  if (disc(ax - 0.34, v - 0.76, 0.09) < 0 || disc(x, v - 0.66, 0.07, 0.05) < 0) return 'ink';
  if (disc(ax - 0.72, v - 0.62, 0.14) < 0) return 'red';
}, -2);
const hunduncheshire = face({ ink: '#1c141c', eye: '#d8e438', stripe: '#d83c8c' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'limb') return;
  const d = disc(ax - 0.34, v - 0.8, 0.18, 0.1);
  if (d < 0) return disc(ax - 0.34, v - 0.8, 0.045, 0.09) < 0 ? 'ink' : 'eye';
  if (d < 0.035) return 'ink';
  if ((m === 'limb' || ax > 0.7 || v > 0.9) && sin((v * 1.1 - ax * 0.4) * 17) > 0.25) return 'stripe';
}, -2);

// Goldenstar Keycap: Namicorn: paint on the muzzle, the cheeks and the hoof.
const namicornsmoke = face({ smoke: '#c8c8cc' }, (x, v, ax, m) => {
  if (m === 'muzzle' && x > 0.12 && abs(sin(x * 9 + 2.4 * sin(v * 11)) + 0.5 * sin(v * 17 + x * 5)) < 0.26) return 'smoke';
});
const namicornCrown = [-0.08, -0.05, -0.09, 0.07, -0.03, 0.01, 0, 0.09, 0.03, 0.01, 0.09, 0.07, 0.08, -0.05];
const namicornnotes = face({ ink: '#2a2028', aqua: '#7cd4d0' }, (x, v, ax, m) => {
  if (m === 'body' && abs(disc(ax - 0.67, v - 0.04, 0.21, 0.26)) < 0.03) return 'aqua';
  if (m === 'muzzle' && (stroke(x, v, [0.2, -0.32, 0.2, -0.6], 0.022) < 0 || abs(disc(x - 0.2, v + 0.5, 0.07, 0.06)) < 0.02 || stroke(x, v, [0.4, -0.54, 0.4, -0.34, 0.56, -0.3, 0.56, -0.5], 0.024) < 0 || min(disc(x - 0.37, v + 0.55, 0.05, 0.035), disc(x - 0.53, v + 0.51, 0.05, 0.035)) < 0)) return 'ink';
  if (m === 'sole' && poly(x - 0.72, v + 0.78, namicornCrown) < 0) return 'ink';
});
const namicornSwirl = (x, v, a, b, r) => { const p = x - a, q = v - b, d = hypot(p, q), t = atan2(q, p) / (2 * PI) + d / 0.12; return d > r ? 9 : abs(t - floor(t) - 0.5) * 0.12 - 0.026; };
const namicornskull = face({ gold: '#ecc82c', violet: '#9c3cc0', pink: '#f0509c', orange: '#f49030', cross: '#f4f2f0', aqua: '#38b8c0' }, (x, v, ax, m) => {
  if (m === 'muzzle') {
    if (namicornSwirl(ax, v, 0.27, -0.34, 0.17) < 0) return 'gold';
    if (namicornSwirl(ax, v, 0.56, -0.4, 0.13) < 0) return 'violet';
    if (abs(v + 0.6 + 0.02 * sin(x * 26)) < 0.018 && ax < 0.5) return 'violet';
  }
  if (m === 'body') {
    const d = hypot(ax - 0.67, v - 0.04), a = atan2(v - 0.04, ax - 0.67);
    if (d < 0.3 + 0.03 * cos(a * 10) && v < 0.3) return d > 0.255 ? 'orange' : 'pink';
    if (abs(hypot(ax - 0.3, v - 0.12) - 0.06) < 0.022) return 'violet';
    if (disc(x, v - 0.1, 0.1, 0.08) < 0) return 'pink';
    if (disc(ax - 0.34, v + 0.06, 0.05, 0.03) < 0) return 'orange';
    if (disc(ax - 0.18, v + 0.05, 0.035) < 0) return 'aqua';
  }
  if (m === 'sole' && min(rect(x - 0.72, v + 0.78, 0.02, 0.09), rect(x - 0.72, v + 0.75, 0.055, 0.02)) < 0) return 'cross';
});

// Longshou, Puffycorn and Dynacorn: flames and scrolls in silver line on one side of the muzzle or the hood.
const lionFlame = (p, q) => stroke(p, q, [-0.2, -0.12, -0.06, -0.16, 0.06, -0.08, 0, 0.04, 0.1, 0.12, 0.02, 0.2], 0.026) < 0 || stroke(p, q, [0.06, -0.08, 0.2, -0.04, 0.16, 0.08, 0.24, 0.16], 0.024) < 0 || stroke(p, q, [-0.12, 0.0, -0.1, 0.12, -0.18, 0.2], 0.022) < 0;

const longshoushogun = face({ silver: '#c8ccd2' }, (x, v, ax, m) => (m === 'belly' && lionFlame(x - 0.36, v + 0.66) ? 'silver' : undefined));

const dynacornshogun = face({ silver: '#b4babf' }, (x, v, ax, m) => (m === 'muzzle' && lionFlame(x - 0.42, v + 0.66) ? 'silver' : undefined));

const puffycornsilver = face({ silver: '#aeb6bc' }, (x, v, ax, m) => (m === 'body' && lionFlame(ax - 0.62, v - 0.66) ? 'silver' : undefined));

const puffycornimperia = face({ amber: '#f08034' }, (x, v, ax, m) => (m === 'eye' && v > 0.5 ? 'amber' : undefined));

const puffycornswirl = face({ red: '#e04850' }, (x, v, ax, m) => {
  if (m !== 'orb') return;
  const p = x - (x > 0 ? 0.2 : -0.2), q = v - 0.84, a = atan2(q, p) / (2 * PI), r = hypot(p, q) / 0.062 - a;
  return r - floor(r) < 0.5 ? 'red' : undefined;
});

// Arashiyama: teal strokes fanning up the fox's forehead round the crescent.
const kitsunearashiyama = face({ teal: '#2a6c6c' }, (x, v, ax, m) => (m === 'body' && (stroke(ax, v, [0.1, 0.26, 0.17, 0.42, 0.27, 0.6, 0.26, 0.76], 0.03) < 0 || stroke(ax, v, [0.2, 0.26, 0.42, 0.52, 0.42, 0.68], 0.03) < 0) ? 'teal' : undefined));

// The Revenants: what Yollo's two eyes are doing. p and q run -1 to 1 across each eye.
const yolloEye = (draw) => ({ paints: { ink: '#1b191d', light: '#f4f0e8' }, mark(x, y, z, m) { if (m !== 'eye' || z < 1) return; const L = x < 0.1, r = L ? 0.205 : 0.144; return draw((L ? x + 0.25 : x - 0.31) / r, (L ? y - 0.32 : y - 0.26) / r); } });

const yollosparkle = yolloEye((p, q) => (disc(abs(p) - 0.3, q - 0.05, 0.19, 0.23) < 0 ? 'light' : min(disc(p, q - 0.12, 0.74, 0.6), rect(p, q + 0.5, 0.4, 0.3, 0.05)) < 0 ? 'ink' : undefined));

const yollobored = yolloEye((p, q) => (abs(q - 0.12 - 0.12 * p) < 0.12 || disc(p - 0.3, q + 0.1, 0.36, 0.28) < 0 ? 'ink' : undefined));

const yollodazed = yolloEye((p, q) => (disc(p - 0.1, q + 0.05, 0.32, 0.5) < 0 ? 'ink' : undefined));

const yollocross = yolloEye((p, q) => (q > 0.5 - 0.5 * p || disc(p - 0.25, q - 0.05, 0.3, 0.36) < 0 ? 'ink' : undefined));

// Elle's paint: a trident and a vine, a golden spray, waves.
const elleheritage = face({ red: '#c41c50' }, (x, v, ax, m) => {
  if (m === 'body' && min(line(ax, v, 0.09, 0.32, 0.09, 0.22, 0.024), line(ax, v, 0, 0.2, 0.09, 0.2, 0.024), line(ax, v, 0, 0.34, 0, 0.12, 0.024)) < 0) return 'red';
  if (m === 'trunk') { const q = v + 0.62, w = q - 0.2 * Math.round(q / 0.2); if (abs(q) < 0.36 && min(line(ax, w, 0, 0.09, 0.09, 0, 0.026), line(ax, w, 0, -0.09, 0.05, -0.03, 0.022)) < 0) return 'red'; }
});

const ellecintamani = face({ gold: '#c8843c' }, (x, v, ax, m) => {
  if (m !== 'trunk') return;
  if (min(disc(x, v + 0.34, 0.045, 0.1), line(ax, v, 0.03, -0.46, 0.15, -0.34, 0.026), disc(x, v + 0.62, 0.05), disc(x, v + 0.76, 0.036)) < 0) return 'gold';
});

const elleseigaiha = face({ gold: '#c89c48' }, (x, v, ax, m) => {
  if (m === 'trunk' && min(line(ax, v, 0.12, -0.8, 0.24, -0.56, 0.026), line(ax, v, 0.24, -0.56, 0.14, -0.4, 0.026), line(ax, v, 0.14, -0.4, 0.05, -0.48, 0.024), line(ax, v, 0.34, -0.72, 0.46, -0.52, 0.024), line(ax, v, 0.46, -0.52, 0.4, -0.38, 0.024), disc(ax - 0.28, v + 0.32, 0.03)) < 0) return 'gold';
  if (m === 'body' && v > 0.2 && ax < 0.34) { const row = Math.round((v - 0.2) / 0.13), u = x + (row & 1) * 0.11, h = hypot(u - 0.22 * Math.round(u / 0.22), v - 0.13 * row - 0.14); if (abs(h - 0.09) < 0.022) return 'gold'; }
});

// The skulls' face paint: dots over the brows, petals or strokes round the sockets, marks on the cheeks.
const petals = (p, q, r, k, w) => abs(disc(p, q, r) - 0.03 * cos(atan2(q, p) * k)) < w;

// Rainbow teeth, lips and eyelids, one flat color after another.
const rainbow = (t) => ['r', 'o', 'y', 'g', 'b'][min(4, max(0, floor(t * 5)))];
const RAINBOW = { r: '#d83428', o: '#ec8424', y: '#ecc828', g: '#38a444', b: '#2c64c4' };

const reyiris = face({ ...RAINBOW, blue: '#2c78d0', violet: '#7c3c9c', amber: '#ec8c24' }, (x, v, ax, m) => {
  if (m === 'tooth') return rainbow((x + 0.375) / 0.75);
  if (m === 'jaw' && min(line(x, v, 0, -0.76, 0, -1.0, 0.026), line(x, v, -0.09, -0.86, 0.09, -0.86, 0.026)) < 0) return 'violet';
  if (m !== 'skull') return;
  if (v > 0.4 && min(disc(ax - 0.34, v - 0.54, 0.06), disc(ax - 0.2, v - 0.52, 0.035), disc(ax - 0.49, v - 0.53, 0.04), disc(ax - 0.62, v - 0.48, 0.03)) < 0) return 'blue';
  const p = ax - 0.42, q = v - 0.17, a = atan2(q, p);
  if (a > -2.6 && a < 1.0 && petals(p, q, 0.31, 9, 0.035)) return cos(a * 9) < -0.7 ? 'amber' : 'violet';
});

const reyeva = face({ red: '#dc2c20', ink: '#242028' }, (x, v, ax, m) => {
  if (m !== 'skull') return;
  if (min(line(ax, v, 0.36, -0.06, 0.34, -0.16, 0.022), line(ax, v, 0.46, -0.06, 0.47, -0.16, 0.022), line(ax, v, 0.56, -0.02, 0.6, -0.12, 0.022), line(ax, v, 0.36, 0.42, 0.3, 0.56, 0.026), line(ax, v, 0.5, 0.42, 0.52, 0.56, 0.024)) < 0) return 'red';
});

const reyhaze = face({ violet: '#8450b4' }, (x, v, ax, m) => (m === 'skull' && (line(ax, v, 0.16, 0.42, 0.44, 0.53, 0.04) < 0 || line(ax, v, 0.44, 0.53, 0.72, 0.42, 0.045) < 0) ? 'violet' : undefined));

const reyserenity = face({ pink: '#d87ca8', blue: '#7cb8dc' }, (x, v, ax, m) => {
  if (m !== 'skull') return;
  if (min(disc(ax - 0.36, v - 0.55, 0.05), disc(ax - 0.52, v - 0.53, 0.035), disc(ax - 0.65, v - 0.45, 0.03)) < 0) return 'pink';
  if (x > 0 && stroke(x, v, [0.68, 0.44, 0.74, 0.28, 0.68, 0.14, 0.76, 0.0], 0.026) < 0) return 'pink';
  if (stroke(ax, v, [0.1, 0.5, 0.16, 0.56, 0.24, 0.53], 0.022) < 0) return 'blue';
});

const reyklaxxon = face({ red: '#c42c28', green: '#6cb840', ink: '#26282a' }, (x, v, ax, m) => {
  if (m === 'orb') { const h = hypot(ax - 0.42 + (x < 0 ? -0.04 : 0.04), v - 0.16); return h < 0.06 ? 'ink' : h < 0.12 ? 'green' : undefined; }
  if (m !== 'skull') return;
  if (x < 0 && write([['OZ', -0.6, 0.53, 0.1, 0.07, 0]])(x, v)) return 'red';
  if (x > 0 && (stroke(abs(x - 0.38), v, [0, 0.48, 0.07, 0.54], 0.024) < 0 || stroke(abs(x - 0.38), v, [0, 0.56, 0.07, 0.62], 0.024) < 0 || stroke(abs(x - 0.44), v, [0, -0.1, 0.07, -0.05], 0.024) < 0)) return 'red';
});

const reinairis = face({ ...RAINBOW, amber: '#ec9c2c' }, (x, v, ax, m) => {
  if (m === 'lip') return rainbow((x + 0.2) / 0.4);
  if (m === 'lid') return v > 0.36 ? 'b' : v > 0.3 ? 'g' : 'y';
  if (m === 'ring') { const p = ax - 0.34, q = v - 0.18, a = atan2(q, p); if (cos(a * 12) > 0.6 && abs(hypot(p / 0.27, q / 0.3) - 0.9) < 0.11) return 'amber'; } });

// Spider webs run from a corner: spokes with threads between them.
const cheekWeb = (p, q) => { const h = hypot(p, q), a = atan2(q, p), s = abs(sin(a * 4)); return h < 0.4 && (s * h < 0.02 || abs(((h + 0.03 * s) * 8) % 1 - 0.5) < 0.13); };

const reinalabyrinth = face({ rust: '#d0542c', teal: '#48b4a0', dark: '#33272c' }, (x, v, ax, m) => {
  if (m === 'ring' && x < 0) return 'dark';
  if (m === 'iris') return abs(ax - 0.34) < 0.022 ? 'teal' : undefined;
  if (m !== 'face') return;
  if (v < -0.1 && ax > 0.26 && cheekWeb(ax - 0.64, v + 0.16)) return 'rust';
  if (disc(x, v - 0.6, 0.045, 0.09) < 0) return 'rust';
  if (disc((ax - 0.12) * 0.9 + (v - 0.58) * 0.4, (v - 0.58) * 0.9 - (ax - 0.12) * 0.4, 0.03, 0.06) < 0) return 'teal';
});

const reinaklaxxon = face({ red: '#c42c30' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (x < 0 && write([['OZ', -0.56, -0.28, 0.09, 0.07, 0]])(x, v)) return 'red';
  if (x > 0) for (const h of [-0.22, -0.32, -0.42]) if (stroke(abs(x - 0.42), v, [0, h, 0.07, h + 0.05], 0.022) < 0) return 'red';
});

const guerrerairis = face({ ...RAINBOW, white: '#eceaea', violet: '#7c3494', amber: '#ec9c2c' }, (x, v, ax, m) => {
  if (m === 'tooth') return rainbow((x + 0.375) / 0.75);
  if (m === 'lid') return v > 0.26 ? 'b' : v > 0.18 ? 'g' : 'y';
  if (m === 'brim') return ((x + 9.12) * 3.6) % 1 < 0.26 ? 'white' : undefined;
  if (m === 'ring') { const a = atan2(v - 0.1, ax - 0.34); return cos(a * 11) > 0.6 && hypot(ax - 0.34, v - 0.1) > 0.23 ? 'amber' : undefined; }
  if (m !== 'skull') return;
  if (v < -0.6) return min(line(x, v, 0, -0.72, 0, -0.98, 0.032), line(x, v, -0.11, -0.84, 0.11, -0.84, 0.032)) < 0 ? 'violet' : undefined;
  if (x > 0.34 && v < 0.02) { const t = (v + 0.12 + 0.18 * (x - 0.6)) / 0.075; return t > 2 || t < -2 ? undefined : ['r', 'y', 'g', 'b'][floor(t + 2)]; }
});

const guerreraeva = face({ red: '#dc2c28', green: '#4cb83c' }, (x, v, ax, m) => {
  if (m === 'brim') return abs(ax - 0.36) < 0.04 ? 'green' : undefined;
  if (m !== 'skull' || x < 0) return;
  if (min(line(x, v, 0.3, -0.1, 0.27, -0.22, 0.024), line(x, v, 0.42, -0.1, 0.43, -0.22, 0.024), line(x, v, 0.54, -0.04, 0.6, -0.15, 0.024)) < 0) return 'red';
});

const guerreraserenity = face({ blue: '#58a8d8' }, (x, v, ax, m) => (m === 'skull' && x > 0 && stroke(x, v, [0.62, 0.3, 0.7, 0.16, 0.6, 0.02, 0.68, -0.12, 0.56, -0.2], 0.026) < 0 ? 'blue' : undefined));

const guerreraklaxxon = face({ red: '#c42c2c' }, (x, v, ax, m) => {
  if (m === 'brim') return abs(((abs(x) + 0.05) * 2.2) % 1 - 0.7) < 0.1 && abs(x) > 0.2 ? 'red' : undefined;
  if (m !== 'skull' || x < 0) return;
  for (const h of [-0.14, -0.22, -0.3]) if (stroke(abs(x - 0.4), v, [0, h, 0.07, h + 0.05], 0.022) < 0) return 'red';
  if (stroke(abs(x - 0.4), v, [0, 0.34, 0.08, 0.41], 0.03) < 0 || abs(rect(x - 0.7, v - 0.02, 0.055, 0.09)) < 0.018) return 'red';
});

const guerrerainferno = face({ ink: '#2a2a30', red: '#d83420' }, (x, v, ax, m) => {
  if (m === 'ring') { const a = atan2(v - 0.1, ax - 0.34); return hypot(ax - 0.34, v - 0.1) > 0.265 - 0.02 * cos(a * 11) ? 'red' : undefined; }
  if (m !== 'skull') return;
  if (v < -0.6) return min(abs(disc(x, (v + 0.84) * 0.7, 0.09)), 9) < 0.02 ? 'ink' : disc(x, (v + 0.84) * 0.7, 0.06) < 0 ? 'red' : undefined;
  if (v < -0.2 && ax < 0.36) return abs(((ax + 0.075) % 0.15) - 0.075) < 0.018 || abs(v + 0.34) < 0.016 ? 'ink' : undefined;
  if (x > 0 && (min(disc(x - 0.2, v - 0.37, 0.036), disc(x - 0.34, v - 0.39, 0.036), disc(x - 0.48, v - 0.37, 0.034)) < 0 || stroke(x, v, [0.52, -0.04, 0.6, -0.16, 0.74, -0.14, 0.72, -0.26], 0.02) < 0)) return 'ink';
});

export const ART15 = {
  charmingcane, charmingjade, charmingdots, charmingpolka, galaxyboom, keepersslam, keeperspass, keepersbat, keepersgoal,
  keepersspin, frontierracer, frontierknockout, frontierimpact, frontiergreat, frontierstack, atlantisrope, atlantisropeyellow,
  orangiumplanet, galaxytelly, herocosmonaut, milkyway, starrynight, confidencegem, euphoriagem, infinityloop, phoenixspell,
  cheetahlife, donutlife, moonfull, moonflag, planetvisit, elderbeard, cankola, canpopsi, canbeast, canfruita, canspirit, kyspace,
  kymuertos, kypink, kyterror, tvhellocolor, tvhelloink, tvhal, tvgreat, tverror, cubswallet, cubsphone, happyhippowraps,
  vikingnovhelm, vikingnovswords, vikingnovaxe, vikingnovshield, vikingnovhammer, astrosea, astroseared, astroseapink, astrojungle,
  astrojunglepink, heiststripes, heistlick, heistcow, sweedbug, duckiesea, duckiegift, duckiesalmon, duckiewaves, duckiecorn,
  sprigpot, sprigpale, rainpot, rainpale, gridpot, jewelbeetle, longhorn, spreadladybird, bigspots, snailshell, vivariumceleste,
  vivariummarigold, vivariumplum, vivariumpond, vivariumruby, hundunpale, hundunbuu, hundunpika, hunduncheshire, namicornsmoke,
  namicornnotes, namicornskull, longshoushogun, dynacornshogun, puffycornsilver, puffycornimperia, puffycornswirl, yollosparkle,
  yollobored, yollodazed, yollocross, kitsunearashiyama, elleheritage, ellecintamani, elleseigaiha, reyiris, reyeva, reyhaze,
  reyserenity, reyklaxxon, reinairis, reinalabyrinth, reinaklaxxon, guerrerairis, guerreraeva, guerreraserenity, guerreraklaxxon,
  guerrerainferno,
};
