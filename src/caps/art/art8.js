// Painted artwork for the sculpts in models14.js and models15.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, unrollX, unrollY } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, cos, atan2, floor, round, PI } = Math;

// Faces tilt back towards the camera. V runs up them and N out of them, as in models2.js.
const C = cos(0.7), S = sin(0.7);
const V = (y, z) => y * C + (z - 0.6) * S, N = (y, z) => (z - 0.6) * C - y * S;

/** A stroke through a list of points: x, y, x, y, … */
const stroke = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

/** Artwork drawn on the sloping face: draw(x, v, |x|, material) names the paint. */
const face = (paints, draw, from = 0) => ({ paints, mark(x, y, z, m) { return N(y, z) > from ? draw(x, V(y, z), abs(x), m) : undefined; } });

/** Round dots scattered over every side, `k` to the unit. */
const dotted = (names, k, r, seed, only = 'body') => (x, y, z, m) => {
  if (!only.split(' ').includes(m)) return;
  const u = abs(x) > abs(y) && z < 0.95 ? y + 4 : x, w = z < 0.95 ? z * 1.2 + 7 : y, i = floor(w * k), p = u * k + (i & 1) * 0.5, j = floor(p);
  const h = noise(j * 5.7, i * 3.9, 1, seed), g = noise(j * 3.1, i * 7.3, 2, seed);
  return hypot(p - j - 0.3 - 0.4 * h, w * k - i - 0.3 - 0.4 * g) < r * (0.55 + 0.9 * g) ? names[floor(h * 97) % names.length] : undefined;
};

/** Loose chips of foil or sprinkles: the plane cut in uneven cells, some of them coloured. */
const chipped = (names, k, fill, seed) => (u, w) => {
  const a = noise(floor(u * k + 2 * noise(u * 5, w * 5, 1, 2)) * 3.7, floor(w * k + 2 * noise(u * 5, w * 5, 2, 7)) * 5.3, 1, seed);
  return a < fill ? names[floor(a * 971) % names.length] : undefined;
};

// --- Nightcaps ----------------------------------------------------------------------------------

const purplestripe = face({ purple: '#5c2c74' }, (x, v, ax, m) => (m === 'body' && ax < 0.13 + 0.05 * sin(v * 9) + 0.5 * max(0, v - 0.45) ? 'purple' : undefined));

const trina = face({ ink: '#241c2c', white: '#ece4f0', blue: '#8c90c8', skin: '#dc94ac' }, (x, v, ax, m) => {
  if (m === 'lid') return v < 0.3 ? 'ink' : undefined;
  if (m === 'face' && line(ax, v, 0.16, 0.2, 0.48, 0.22, 0.05) < 0 && abs(((x + 9) / 0.075) % 1 - 0.5) < 0.24) return 'white';
  if (m === 'face' && line(ax, v, 0.0, 0.25, 0.54, 0.08, 0.04) < 0) return 'blue';
  if (v > -0.2) return m === 'body' && v > 0.86 ? 'white' : undefined;
  // A thin hand laid across the chest.
  for (const t of [0, 1, 2, 3]) if (stroke(x, v, [-0.52, -0.5 - t * 0.02, -0.26, -0.3 - t * 0.1, 0.06, -0.42 - t * 0.1], 0.032) < 0) return 'white';
  if (stroke(x, v, [-0.62, -0.3, -0.5, -0.5, -0.6, -0.8], 0.09) < 0) return 'skin';
  return noise(x * 5, v * 5, 1, 4) > 0.62 ? 'ink' : undefined;
}, 0.05);

const purplerobe = face({ ink: '#17161c', blue: '#5c6490', grey: '#8c94a4', pale: '#9ca0cc' }, (x, v, ax, m) => {
  if (m === 'lid') return v < 0.32 ? 'ink' : undefined;
  if (m !== 'body') return;
  if (abs(hypot(x, (v - 0.2) * 0.9) - 0.78) < 0.03) return 'grey';
  if (abs(ax - 0.2 + 0.16 * v) < 0.04 + 0.03 * sin(v * 40)) return 'ink';
  if (ax < 0.16) return 'grey';
  return hypot(ax - 0.62, v + 0.5) < 0.2 + 0.1 * noise(x * 6, v * 6, 1, 3) ? 'pale' : v < 0.1 ? 'blue' : undefined;
}, -0.1);

const knighthelm = face({ bone: '#c8b494', gold: '#a88c50', dim: '#54483c' }, (x, v, ax) => {
  // Visor with slots, the opening under it, a bevor and a collar.
  const helm = max(disc(x, v - 0.16, 0.6, 0.72), -v - 0.5);
  if (abs(helm) < 0.03) return 'bone';
  if (helm < 0) {
    const brim = v - 0.16 + 0.24 * ax;
    if (abs(brim) < 0.035 || (ax < 0.022 && brim > 0)) return 'bone';
    if (brim > 0) { const i = floor((v + 4) / 0.17), p = ((ax + (i & 1) * 0.06 + 4) / 0.13) % 1; return ax < 0.46 && brim < 0.46 && abs(p - 0.5) < 0.2 && abs(((v + 4) / 0.17) % 1 - 0.5) < 0.34 ? undefined : 'gold'; }
    if (abs(v + 0.02) < 0.03 && ax < 0.36) return 'dim';
    if (abs(v + 0.16) < 0.05 && ax < 0.3) return 'bone';
    return abs(v + 0.4) < 0.045 && abs(((x + 9) / 0.12) % 1 - 0.5) < 0.24 ? 'bone' : v < -0.24 ? 'dim' : undefined;
  }
  if (abs(v + 0.62 + 0.2 * ax) < 0.028 || abs(v + 0.8 + 0.2 * ax) < 0.028) return 'bone';
  return line(ax, v, 0.78, 0.3, 0.78, 0.5, 0.02) < 0 || line(ax, v, 0.72, 0.4, 0.84, 0.4, 0.018) < 0 ? 'bone' : undefined;
}, -0.1);

const terror = (draw) => face({ bone: '#d0c8bc', ink: '#121116', grey: '#6c6864', white: '#f4f2ee' }, draw, -0.1);
const terrorgrin = terror((x, v, ax) => {
  const head = disc(x, v - 0.24, 0.62, 0.78);
  if (head > 0) return ax < 0.2 && v < -0.5 && noise(x * 9, v * 3, 1, 4) > 0.44 ? 'grey' : undefined;
  if (disc(ax - 0.27, v - 0.52, 0.17, 0.11) < 0) return hypot(ax - 0.24, v - 0.54) < 0.045 ? 'white' : 'ink';
  if (disc(ax - 0.05, v - 0.32, 0.045, 0.09) < 0) return 'ink';
  const w = v + 0.02 - 0.32 * x * x, m = max(abs(w) - 0.2, ax - 0.54);
  if (m < 0.05) return m > -0.055 ? (abs(((x + 9) / 0.1) % 1 - 0.5) < 0.32 ? 'white' : 'ink') : 'ink';
  return noise(x * 7, v * 9, 1, 3) > 0.62 ? 'ink' : v < -0.24 ? 'grey' : 'bone';
});
const terrorfangs = terror((x, v, ax) => {
  const head = max(disc(x, v - 0.1, 0.64, 0.9));
  if (head > 0) return;
  const e = hypot(ax - 0.27, v - 0.54);
  if (e < 0.21) return e < 0.12 ? 'white' : e > 0.175 ? 'bone' : 'ink';
  const d = max(rect(x, v + 0.12, 0.5, 0.42, 0.2));
  if (d < 0) {
    const p = abs(((x + 9.05) / 0.2) % 1 - 0.5) * 0.2, up = 0.26 - v, lo = v + 0.5;
    return p < 0.075 - 0.2 * up || p < 0.06 - 0.22 * lo ? 'white' : 'ink';
  }
  return d < 0.07 ? 'bone' : noise(x * 8, v * 8, 1, 6) > 0.5 ? 'bone' : 'ink';
});

/** The same for a face that lies on a nearly level top: v runs back across it, and on down the front. */
const topFace = (paints, draw) => ({ paints, mark(x, y, z, m) { return draw(x, y + 0.1 + (y > 0 ? 9 : -1) * max(0, 0.85 - z), abs(x), m, z); } });

const goateeman = topFace({ ink: '#3c2c30' }, (x, v, ax) => {
  const p = v - 0.12;
  if (stroke(ax, p, [0.1, 0.32, 0.24, 0.4, 0.46, 0.34], 0.055) < 0) return 'ink';
  if (stroke(ax, p, [0, -0.24, 0.2, -0.28, 0.27, -0.38], 0.035) < 0) return 'ink';
  return disc(x, p + 0.58, 0.2, 0.11) < 0 || abs(p + 0.37) < 0.016 && ax < 0.2 ? 'ink' : undefined;
});

const souredunit = topFace({ lime: '#8ce044', black: '#17161b', gold: '#d0a020', mint: '#9ce0c0', lemon: '#d8dc6c' }, (x, v, ax, m, z) => {
  if (z < 0.42) return 'lime';
  if (z < 0.6) return 'black';
  for (const [a, b, r, c] of [[-0.3, 0.72, 0.05, 'mint'], [0.02, 0.6, 0.07, 'gold'], [0.28, 0.76, 0.055, 'lemon'], [0.36, 0.44, 0.075, 'gold'], [0.5, 0.62, 0.05, 'lemon']]) if (hypot(x - a, v - b) < r) return c;
});

const posies = topFace({ pink: '#f49cc0', gold: '#c8c43c', lilac: '#b088e0', cream: '#f0e88c' }, (x, v) => {
  for (const [a, b, c, k] of [[-0.2, 0.62, 'cream', 0.13], [0.16, 0.42, 'pink', 0.14], [0.42, 0.7, 'lilac', 0.12]]) {
    const u = x - a, w = v - b, r = hypot(u, w);
    if (r < 0.5 * k) return 'gold';
    if (r < k + 0.05 * cos(atan2(w, u) * 5)) return c;
  }
});

const goldeyes = topFace({ white: '#ece4d4', orange: '#e08c1c', ink: '#1c1a1c' }, (x, v, ax) => {
  const r = hypot(ax - 0.28, v - 0.28);
  return r < 0.09 ? 'ink' : r < 0.14 ? 'orange' : r < 0.215 ? 'white' : undefined;
});

const albinauric = topFace({ ink: '#121318', shine: '#e8ecf0', grey: '#6c7480' }, (x, v, ax) => {
  const p = (ax - 0.36) * 0.86 + (v - 0.26) * 0.5, q = (v - 0.26) * 0.86 - (ax - 0.36) * 0.5, d = disc(p, q, 0.31, 0.2);
  if (d < 0) return hypot(ax - 0.44, v - 0.38) < 0.045 ? 'shine' : 'ink';
  return d < 0.05 && noise(x * 9, v * 9, 1, 2) > 0.5 ? 'grey' : noise(x * 3, v * 9, 1, 5) > 0.7 ? 'grey' : undefined;
});

// --- Plain keys ---------------------------------------------------------------------------------

const confettichips = {
  paints: { pink: '#e84c94', blue: '#3c94d8', gold: '#f0c02c', teal: '#5cc4b8', lilac: '#b088d8', cream: '#f4dcc0' },
  mark(x, y, z) { return z > 0.72 + 0.14 * noise(x * 5, y * 5, 1, 3) ? chipped(['pink', 'blue', 'gold', 'teal', 'lilac', 'cream'], 8, 0.62, 5)(x, y) : undefined; },
};

const citrus = {
  paints: { peel: '#f47cb8', flesh: '#e4408c', pith: '#fce0ec' },
  mark(x, y, z) {
    if (z < 0.6) return;
    for (const [a, b] of [[-0.3, 0.34], [0.3, 0.12], [-0.12, -0.3]]) {
      const u = x - a, w = y - b, r = hypot(u, w);
      if (r < 0.27) return r > 0.235 ? 'peel' : r > 0.19 ? 'pith' : abs(((atan2(w, u) / PI + 1) * 4) % 1 - 0.5) > 0.4 || r < 0.03 ? 'pith' : 'flesh';
    }
  },
};

const leafflakes = {
  paints: { gold: { c: '#e09c2c', metal: true }, orange: '#d8601c', green: '#2c7c54', pale: '#c8b46c' },
  mark(x, y, z) { return z > 0.66 + 0.24 * noise(x * 4, y * 4, 1, 3) ? chipped(['gold', 'orange', 'green', 'gold', 'pale'], 9, 0.5, 4)(unrollX(x, z), unrollY(y, z)) : undefined; },
};

// --- Raw Studio's paintings: a flat top face, |x| and |y| up to about 0.74 ------------------------

const canvas = (paints, draw) => ({ paints, mark(x, y, z) { const w = z > 0.9 ? y - 0.03 : -0.72 - (0.98 - z); return z > 0.9 || (y < 0 && abs(y) > abs(x)) ? draw(x, w, abs(x)) : draw(x > 0 ? 0.74 : -0.74, y, 0.74); } });

const noluv = canvas({ yellow: '#ecdc24', red: '#c82c24', pink: '#ec8cc0', blue: '#3c9cd8', ink: '#17161c', white: '#f4f0ea', green: '#7cc43c', orange: '#f0962c' }, (x, w) => {
  // Two faces, nose to nose.
  const seam = 0.14 + 0.1 * sin(w * 7 + 1);
  if (stroke(x, w, [0.12, 0.7, 0.18, 0.4, 0.06, 0.12, 0.16, 0.0, 0.08, -0.12, 0.2, -0.3], 0.022) < 0) return 'ink';
  for (const [a, b] of [[-0.12, 0.32], [0.44, 0.24]]) {
    const d = disc(x - a, w - b, 0.15, 0.065);
    if (hypot(x - a, w - b) < 0.05) return 'ink';
    if (d < 0) return 'white';
    if (d < 0.028 || line(x, w, a - 0.14, b + 0.13, a + 0.14, b + 0.16, 0.028) < 0) return 'ink';
  }
  if (x < -0.32 - 0.1 * sin(w * 6)) return sin(hypot(x + 0.9, w - 0.1) * 46 + 5 * noise(x * 4, w * 4, 1, 3)) > 0.1 ? 'blue' : 'ink';
  if (hypot(x + 0.2, w + 0.12) < 0.09) return hypot(x + 0.2, w + 0.12) < 0.05 ? 'red' : 'ink';
  if (w < -0.36) return disc(x - 0.1, w + 0.56, 0.15, 0.07) < 0 ? 'red' : disc(x - 0.1, w + 0.56, 0.19, 0.1) < 0 ? 'ink' : x < -0.2 ? 'orange' : x > 0.42 ? 'pink' : 'white';
  return x < seam ? (w < 0 ? 'green' : 'yellow') : w > 0.02 ? 'red' : 'pink';
});

const kusozu = canvas({ ink: '#1c181c', bone: '#efe4d0', pink: '#dc3c84', orange: '#ec8c2c', blue: '#3ca4cc', violet: '#6c3c8c' }, (x, w) => {
  // A hooded skull, with a fan of petals beside it.
  const h = disc(x - 0.14, w - 0.26, 0.34, 0.38);
  if (h < 0 && w > 0.36 - 0.3 * (x - 0.14)) return sin((w - 0.4 * x) * 44) > 0.2 ? 'violet' : 'ink';
  const s = disc(x - 0.12, w - 0.12, 0.23, 0.29);
  if (s < 0) {
    if (min(disc(abs(x - 0.1) - 0.1, w - 0.17, 0.065, 0.07), disc(x - 0.08, w - 0.05, 0.03, 0.05)) < 0) return 'ink';
    return abs(w + 0.07) < 0.045 && abs(((x + 9) / 0.06) % 1 - 0.5) > 0.32 ? 'ink' : 'bone';
  }
  const u = x + 0.42, q = w + 0.32, r = hypot(u, q), a = atan2(q, u);
  if (r < 0.1) return r < 0.05 ? 'ink' : 'orange';
  if (r < 0.46 && x < 0.12) { const i = floor(r / 0.14), p = ((a / PI + 1) * (4 + i * 2)) % 1; return abs(p - 0.5) < 0.3 && abs((r / 0.14) % 1 - 0.5) < 0.36 ? ['pink', 'orange', 'blue', 'violet'][floor((a / PI + 1) * (4 + i * 2)) % 4] : 'ink'; }
  if (x > -0.2 && w < 0) return stroke(abs(x - 0.16), w, [0, -0.2, 0.18, -0.24], 0.02) < 0 || stroke(abs(x - 0.16), w, [0, -0.34, 0.18, -0.38], 0.02) < 0 || stroke(abs(x - 0.16), w, [0, -0.5, 0.18, -0.54], 0.02) < 0 ? 'bone' : 'ink';
  if (h < 0.06) return 'ink';
  return w > 0.4 && sin(x * 17 + w * 9) > 0.86 ? 'pink' : undefined;
});

const mightycat = canvas({ night: '#26283c', dusk: '#54587c', brick: '#6c3c1c', gap: '#2c1810', red: '#d8301c', gold: '#ecb02c', green: '#3c9c3c', blue: '#2c6cc0', cat: '#15141a' }, (x, w) => {
  const cat = min(disc(x - 0.38, w - 0.12, 0.16, 0.1), disc(x - 0.24, w - 0.22, 0.09, 0.085), line(x, w, 0.18, 0.28, 0.18, 0.35, 0.03), line(x, w, 0.3, 0.28, 0.31, 0.35, 0.03), line(x, w, 0.52, 0.14, 0.62, 0.4, 0.03));
  if (cat < 0) return 'cat';
  // Its rainbow falls off the roof.
  const r = hypot(x - 0.74, w + 0.98), k = floor((r - 0.72) / 0.062);
  if (x > -0.5 && w < 0.06 && k >= 0 && k < 4) return ['blue', 'green', 'gold', 'red'][k];
  if (w < 0.02 + 0.06 * x) { const i = floor(w / 0.15); return abs((w / 0.15 - i) - 0.5) > 0.4 || abs((((x + 9) / 0.3 + (i & 1) * 0.5) % 1) - 0.5) > 0.45 ? 'gap' : 'brick'; }
  return noise(x * 4, w * 5, 1, 5) > 0.52 ? 'dusk' : 'night';
});

const brandmark = canvas({ fire: '#ec5c1c', soot: '#1c1816' }, (x, w, ax) => {
  const d = min(
    line(ax, w, 0, 0.66, 0, -0.6, 0.045), stroke(ax, w, [0.12, 0.62, 0.36, 0.5, 0.18, 0.2, 0.0, 0.04], 0.045),
    stroke(ax, w, [0, 0.1, 0.42, -0.26, 0, -0.56], 0.05), line(ax, w, 0.34, 0.5, 0.42, 0.62, 0.03), line(ax, w, 0, -0.56, 0.22, -0.64, 0.03),
  );
  return d < 0 ? 'fire' : d < 0.05 ? 'soot' : noise(x * 14, w * 14, 1, 4) > 0.66 ? 'fire' : undefined;
});

const sunflowers = canvas({ sky: '#e8dc2c', swirl: '#a4c43c', leaf: '#3c9c3c', church: '#1c5c7c', dark: '#14304c', teal: '#2c9ca0', gold: '#ecb01c', seed: '#6c4418' }, (x, w) => {
  const roof = min(max(abs(x - 0.32) - 0.1 * (0.78 - w) / 0.4, 0.02 - w, w - 0.72), max(abs(x + 0.0) - 0.5, w - 0.14 - 0.1 * (1 - abs(x) / 0.5), -0.06 - w));
  if (roof < 0) return w > 0.3 ? 'church' : abs(((x + 9) / 0.11) % 1 - 0.5) < 0.2 && w < 0.12 ? 'teal' : 'dark';
  if (w > 0) return x > 0.52 ? (sin(x * 30 + w * 12) > 0 ? 'teal' : 'church') : sin(hypot(x + 0.3, w - 0.42) * 30 + 3 * noise(x * 3, w * 3, 1, 2)) > 0.3 ? 'swirl' : 'sky';
  const k = 4.6, i = floor(w * k), p = x * k + (i & 1) * 0.5, r = hypot(p - floor(p) - 0.5, w * k - i - 0.5);
  return w > -0.14 ? 'leaf' : r < 0.17 ? 'seed' : r < 0.38 ? 'gold' : noise(x * 9, w * 9, 1, 3) > 0.5 ? 'leaf' : 'teal';
});

// --- Artkey ----------------------------------------------------------------------------------------

const whitedots = { paints: { white: '#f0ece8' }, mark: dotted(['white'], 3.6, 0.27, 5) };
const inkdots = { paints: { ink: '#4c5054' }, mark: dotted(['ink'], 3.4, 0.22, 8) };
const winedots = { paints: { wine: '#a82838' }, mark: dotted(['wine'], 3.4, 0.2, 9) };
const foilstreaks = {
  paints: { green: '#1cd48c', blue: '#2c8cd0' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'slit') return;
    const v = V(y, z), a = noise(x * 2.2 + 3, v * 11, 1, 4);
    return a > 0.72 ? 'green' : a < 0.24 && noise(x * 3, v * 9, 2, 8) > 0.55 ? 'blue' : undefined;
  },
};
const toraneko = face({ ink: '#2c1a14', white: '#f1ece4' }, (x, v, ax, m) => {
  if (m === 'paw') return sin(ax * 30 + v * 8) > 0.6 ? 'ink' : undefined;
  if (m !== 'face') return;
  if (disc(ax - 0.47, v - 0.14, 0.18, 0.12) < 0 && v > 0.09) return abs(ax - 0.47 + 0.4 * (v - 0.14)) < 0.022 ? 'ink' : 'white';
  return ax < 0.36 - 0.2 * (0.8 - v) && v > 0.26 && abs((((v + 0.4 * x * x) + 4) / 0.12) % 1 - 0.5) < 0.17 ? 'ink' : ax > 0.5 && abs(((v + 4) / 0.16) % 1 - 0.5) < 0.16 ? 'ink' : undefined;
}, -0.2);

// --- Bad and Booj, Jelly Key, 8o8keys, BKM -----------------------------------------------------------

const duckworklash = face({ ink: '#1c1a1e' }, (x, v, ax, m) => {
  if (m === 'pupil' || m === 'eye' || x > 0) return;
  for (let i = 0; i < 7; i++) { const a = 0.2 + i * 0.9; if (line(x + 0.44, v + 0.03, 0.27 * cos(a), 0.24 * sin(a), 0.42 * cos(a), 0.38 * sin(a), 0.026) < 0) return 'ink'; }
});

const embers = {
  paints: { fire: '#ec7c1c' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'mask') return;
    const v = V(y, z), ax = abs(x);
    return ax < 0.03 || abs(v - 0.72 + 0.3 * ax) < 0.03 || (m === 'body' && abs(((z + 4) / 0.26) % 1 - 0.5) < 0.12) ? 'fire' : undefined;
  },
};

const emm = face({ white: '#f8f4e8', ink: '#1a181c' }, (x, v, ax, m) => {
  if (m === 'eye') return;
  if (stroke(ax, v, [0, -0.3, 0.1, -0.22, 0.17, -0.32, 0.17, -0.5], 0.04) < 0 || line(ax, v, 0, -0.3, 0, -0.5, 0.04) < 0) return 'white';
  return (x < 0 ? line(ax, v, 0.24, 0.76, 0.42, 0.78, 0.035) : line(ax, v, 0.2, 0.6, 0.38, 0.6, 0.035)) < 0 ? 'ink' : undefined;
}, -0.2);

const studdots = { paints: { red: '#d8283c', ink: '#2c2028', cream: '#f0ead0' }, mark(x, y, z, m) { const d = dotted(['red', 'ink', 'red'], 3.4, 0.24, 6)(x, y, z, m); return d ?? (m === 'stud' && x < 0 ? 'cream' : undefined); } };
const blueflecks = { paints: { blue: '#2c3c94' }, mark: dotted(['blue'], 8.5, 0.24, 5, 'body stud') };

const clockbrain = { paints: { gold: '#d8c05c', dark: '#a48434' }, mark(x, y, z, m) { return m === 'brain' ? (abs(hypot(abs(x) - 0.18, V(y, z) - 0.76) - 0.11) < 0.025 ? 'dark' : 'gold') : undefined; } };

const jokersmile = face({ red: '#d8301c' }, (x, v, ax, m) => (m === 'face' && abs(v + 0.08 - 0.55 * x * x) < 0.055 && ax > 0.08 && ax < 0.44 ? 'red' : undefined));
const adamvisor = face({ gold: '#f0dc1c' }, (x, v, ax, m) => (m === 'visor' && (abs(v - 0.45) < 0.02 || (abs(v - 0.38) < 0.06 && abs(((x + 9) / 0.16) % 1 - 0.5) < 0.24 && ax < 0.34)) ? 'gold' : undefined));

// --- Archetype to Craftkey ------------------------------------------------------------------------------

const starfoil = {
  paints: { mint: '#a4e8c4', pink: '#f0b4d0', lemon: '#ece49c', sky: '#a8d0ec' },
  mark(x, y, z, m) { return m === 'lid' ? chipped(['mint', 'pink', 'lemon', 'sky'], 5.5, 0.52, 6)(unrollX(x, z), unrollY(y, z)) : undefined; },
};
const agushair = {
  paints: { ink: '#1a181c', red: '#c82c24', white: '#f0ebe0' },
  mark(x, y, z, m) {
    if (m !== 'lid') return m === 'body' && y < -0.8 && abs(x + 0.4) > 0.2 && z < 0.4 && noise(x * 3, z * 3, 1, 4) > 0.5 ? 'red' : undefined;
    const d = z > 1.25 ? y + 0.1 : -0.75 - (1.3 - z), u = abs(x) > 0.75 ? y * 1.3 : x;
    const run = -0.34 + 0.16 * sin(u * 13) + 0.08 * sin(u * 23 + 1);
    if (d > run) return 'ink';
    if (z < 1.25 && z > 1.04) return z > 1.14 ? 'red' : 'white';
    return y < -0.6 && line(abs(x), z, 0.14, 0.92, 0.34, 0.99, 0.03) < 0 ? 'ink' : undefined;
  },
};
const thirdeye = { paints: { white: '#f4f2ee', ink: '#17151a', line: '#8ca01c' }, mark(x, y, z, m) { if (m !== 'lid' || z < 1.2) return; const r = hypot(x, y + 0.3); return r < 0.07 ? 'ink' : r < 0.15 ? 'white' : y > -0.1 && abs(x) < 0.02 ? 'line' : undefined; } };
const oblivmark = { paints: { ink: '#2c2c30', pale: '#94a09c' }, mark(x, y, z, m) { if (m !== 'lid' || z < 1.2) return; const w = y - 0.1; const d = min(line(x, w, 0, 0.42, 0, -0.42, 0.045), line(x, w, -0.36, 0.06, 0.36, 0.06, 0.04), line(x, w, -0.24, -0.26, 0.02, 0.0, 0.035), line(x, w, 0.24, -0.26, -0.02, 0.0, 0.035)); return d < 0 ? 'ink' : abs(hypot(x, w) - 0.56) < 0.04 ? 'pale' : undefined; } };

const star5 = (x, w, R) => { const s = (2 * PI) / 5; let d = 9; for (let i = 0; i < 5; i++) { const a = PI / 2 + i * s, b = a + 2 * s; d = min(d, line(x, w, R * cos(a), R * sin(a), R * cos(b), R * sin(b), 0.024)); } return d; };
const pent666 = face({ fire: '#f4702c' }, (x, v, ax, m) => {
  if (m !== 'dome') return;
  const w = v - 0.48;
  if (star5(x, w, 0.22) < 0 || abs(hypot(x, w) - 0.25) < 0.026) return 'fire';
  const u = x + 0.0, i = round(u / 0.19), p = u - i * 0.19, q = v - 0.1;
  return abs(i) < 2 && min(abs(hypot(p, q + 0.03) - 0.05) - 0.02, line(p, q, -0.045, 0, 0.0, 0.1, 0.02)) < 0 ? 'fire' : undefined;
});
const gearwork = face({ brass: { c: '#8c6c34', metal: true }, ruby: '#c01c5c', pale: '#ece8f0' }, (x, v, ax, m) => {
  if (m !== 'dome') return;
  const w = v - 0.36, r = hypot(x, w), a = atan2(w, x);
  if (r < 0.055) return 'ruby';
  if (abs(r - 0.33 - 0.024 * Math.sign(sin(a * 14))) < 0.035 || abs(r - 0.13) < 0.025 || (r > 0.13 && r < 0.33 && abs(sin(a * 2.5)) < 0.13)) return 'brass';
  return noise(x * 6, v * 6, 1, 4) > 0.68 ? 'pale' : undefined;
});
const batscar = face({ red: '#b0181c', skin: '#c88c70', pale: '#ece4dc' }, (x, v, ax, m) => {
  if (m === 'eye') return 'pale';
  if (m === 'gum' || m === 'body') { if (v < -0.02 && v > -0.78 && ax < 0.6) return (m === 'gum' || x > 0) && line(x, v, 0.18, -0.1, 0.46, -0.5, 0.035) < 0 ? 'red' : 'skin'; }
}, -0.05);

// --- Fraktal Kaps, SodieCaps, CYSM, Hello Caps ---------------------------------------------------------------

const appledots = face({ red: '#e04450', violet: '#4c3c9c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (abs(disc(ax - 0.4, v - 0.34, 0.28, 0.23)) < 0.04 && v < 0.3) return 'violet';
  if (v < 0.68) return;
  const k = 6.4, i = floor(v * k), p = x * k + (i & 1) * 0.5;
  return hypot(p - floor(p) - 0.5, v * k - i - 0.5) < 0.27 ? 'red' : undefined;
}, -0.4);

const GLYPH = { G: [1, 1, 0, 1, 0, -1, 1, -1, 1, 0, 0.55, 0], O: [0, 1, 1, 1, 1, -1, 0, -1, 0, 1], A: [0, -1, 0.5, 1, 1, -1], W: [0, 1, 0.25, -1, 0.5, 0.4, 0.75, -1, 1, 1], Y: [0, 1, 0.5, 0, 1, 1, 0.4, -1] };
const goaway = {
  paints: { ink: '#1c1816' },
  mark(x, y, z) {
    if (z < 0.95) return;
    const w = y - 0.04;
    for (const [t, a, b] of [['G', -0.26, 0.32], ['O', 0.06, 0.32], ['A', -0.42, -0.3], ['W', -0.2, -0.3], ['A', 0.04, -0.3], ['Y', 0.26, -0.3]]) { if (stroke((x - a) / 0.18, (w - b) / 0.13, GLYPH[t], 0.17) < 0) return 'ink'; }
  },
};

const petalbite = {
  paints: { petal: '#f0e8f4', gold: '#e0bc48', grass: '#94b87c' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'mouth') return;
    const side = m === 'body' && abs(x) > abs(y) + 0.1 && N(y, z) < 0.24, u = side ? y : x, w = side ? z : V(y, z) + 5;
    for (const [a, b] of [[-0.44, 0.62], [0.3, 0.3], [0.62, 0.8], [-0.2, 0.2], [0.12, 0.76], [-0.24, 5.34], [0.24, 5.22], [-0.08, 5.06], [0.74, 5.66], [-0.76, 5.7], [-0.72, 4.96], [0.76, 4.86], [0.3, 4.24], [-0.36, 4.2]]) {
      const p = u - a, q = w - b, r = hypot(p, q);
      if (r < 0.045) return 'gold';
      if (r < 0.1 + 0.05 * cos(atan2(q, p) * 5)) return 'petal';
    }
    return noise(u * 4, w * 4, 1, 6) > 0.66 ? 'grass' : undefined;
  },
};

const tearbars = face({ violet: '#5c4cac' }, (x, v, ax, m) => (m === 'face' && v < -0.18 && v > -0.3 && ax > 0.2 && ax < 0.46 && abs(((ax + 9) / 0.085) % 1 - 0.5) < 0.24 ? 'violet' : undefined));
const tanukimask = {
  paints: { dark: '#3c2018', leaf: '#b8b444', vein: '#7c7c2c' },
  mark(x, y, z, m) {
    const v = V(y, z), ax = abs(x);
    if (m === 'face') return disc(ax - 0.33, v + 0.03, 0.22, 0.19) < 0 ? 'dark' : undefined;
    if (m !== 'body') return;
    const w = v - 0.84; return max(disc(abs(x) - 0.06, w, 0.13, 0.1)) < 0 ? (abs(x) < 0.02 ? 'vein' : 'leaf') : undefined;
  },
};
const palmleaf = { paints: { olive: '#8c7c54' }, mark(x, y, z, m) { return m === 'body' && noise(x * 2.5 + 2, y * 8, z * 5, 5) > 0.68 ? 'olive' : undefined; } };

// --- Jelly Key's arcade screens: u and w run from about -0.6 to 0.6 ---------------------------------------------

const screen = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'screen' ? draw(x * 0.9, (y * 0.685 + (z - 0.7) * 0.728 - 0.13) * 0.91) : undefined; } });
const bricks = (u, w, k) => { const i = floor(w * k); return abs(w * k - i - 0.5) > 0.38 || abs(((u * k * 0.5 + (i & 1) * 0.5 + 9) % 1) - 0.5) > 0.43; };

const lavabeast = screen({ wall: '#c8b098', mortar: '#5c4438', red: '#d82c24', green: '#3c8c3c', white: '#f0e8dc', gold: '#f4b02c', ink: '#1c1418' }, (u, w) => {
  const r = disc(u - 0.02, w - 0.18, 0.3, 0.2);
  if (r < 0) return min(hypot(u + 0.1, w - 0.22), hypot(u - 0.12, w - 0.2)) < 0.04 ? 'white' : abs(w - 0.1) < 0.03 && abs(u) < 0.18 ? 'ink' : sin(u * 30 + w * 14) > 0.4 ? 'green' : 'red';
  if (min(line(u, w, -0.3, 0.16, -0.46, 0.0, 0.05), line(u, w, 0.32, 0.18, 0.5, 0.3, 0.05)) < 0) return 'green';
  if (disc(u - 0.04, w + 0.2, 0.09, 0.1) < 0) return 'gold';
  if (w < -0.36) return abs(((u + 9) / 0.12) % 1 - 0.5) < 0.3 && abs(u) > 0.16 ? 'red' : 'ink';
  if (w > 0.34) return 'ink';
  return bricks(u, w, 9) ? 'mortar' : 'wall';
});
const jungleloot = screen({ dark: '#142014', leaf: '#2c7c34', lime: '#6cb43c', rock: '#8c8c84', blue: '#2c84bc', gold: '#c89c2c' }, (u, w) => {
  for (const [a, b, c] of [[-0.14, -0.2, 'blue'], [0.3, 0.06, 'gold']]) { const p = u - a, q = w - b; if (min(rect(p, q, 0.13, 0.055, 0.02), rect(p, q - 0.07, 0.065, 0.045, 0.01), line(p, q, 0, 0.09, 0.16, 0.1, 0.018)) < 0) return abs(((p + 9) / 0.06) % 1 - 0.5) < 0.16 && q < -0.02 ? 'dark' : c; }
  if (u < -0.24 && w > 0.02 && noise(u * 5, w * 5, 1, 3) > 0.3) return noise(u * 14, w * 14, 1, 2) > 0.6 ? 'dark' : 'rock';
  const h = sin(atan2(w - 0.3, u - 0.06) * 9 + 5 * hypot(u, w)), n = noise(u * 6, w * 6, 1, 7);
  return n > 0.6 ? (h > 0.2 ? 'lime' : 'leaf') : n > 0.42 && h > 0 ? 'leaf' : 'dark';
});
const pinball = screen({ felt: '#2c9c4c', pale: '#7ccc8c', red: '#d82c2c', gold: '#f0c03c', white: '#f4f0e4', blue: '#2c5cb4' }, (u, w) => {
  const a = abs(u);
  if (min(line(a, w, 0.18, 0.36, 0.42, 0.3, 0.03), line(a, w, 0.48, 0.16, 0.48, -0.02, 0.03), line(a, w, 0.34, -0.22, 0.12, -0.32, 0.035)) < 0) return 'red';
  if (rect(u, w - 0.1, 0.13, 0.08, 0.02) < 0) return abs(w - 0.1) < 0.028 && a < 0.08 ? 'red' : 'white';
  for (const [p, q, c] of [[0.26, 0.12, 'gold'], [0.3, -0.06, 'red'], [0, -0.12, 'red'], [0.16, 0.24, 'gold'], [0, -0.38, 'blue']]) if (hypot(a - p, w - q) < 0.055) return c;
  return noise(u * 5, w * 5, 1, 4) > 0.58 ? 'pale' : 'felt';
});
const battletanks = screen({ ground: '#7c4420', brick: '#dc6c2c', mortar: '#3c1c10', tree: '#2c7c2c', lime: '#6cac34', blue: '#2c84d0', dark: '#14304c' }, (u, w) => {
  const p = u - 0.06, q = w - 0.08;
  if (min(rect(p, q, 0.14, 0.09, 0.02), line(p, q, 0.1, 0.02, 0.24, 0.02, 0.022)) < 0) return abs(q) > 0.05 && abs(((p + 9) / 0.06) % 1 - 0.5) < 0.2 ? 'dark' : 'blue';
  if (u < -0.24 && w > -0.18 && w < 0.24) return noise(u * 12, w * 12, 1, 3) > 0.5 ? 'tree' : 'lime';
  const wall = (w > 0.26 && abs(u - 0.08) > 0.12) || (w < -0.2 && abs(u) > 0.09) || (u > 0.36 && w < 0.0);
  return wall ? (bricks(u, w, 9) ? 'mortar' : 'brick') : 'ground';
});
const flappy = screen({ sky: '#5cc4d8', cloud: '#eaf4ee', town: '#8cd0c0', pipe: '#3ca43c', shade: '#1c6c2c', bird: '#f0c02c', white: '#f8f6f0', red: '#e8502c', ink: '#1a181c' }, (u, w) => {
  const b = hypot(u + 0.22, (w - 0.14) * 1.15);
  if (hypot(u + 0.15, w - 0.17) < 0.04) return hypot(u + 0.14, w - 0.17) < 0.018 ? 'ink' : 'white';
  if (line(u, w, -0.12, 0.1, -0.05, 0.1, 0.03) < 0) return 'red';
  if (b < 0.12) return 'bird';
  for (const [a, lo, hi] of [[-0.42, -0.24, 9], [0.02, -0.12, 9], [0.36, -0.3, 0.16]]) if ((w < lo || w > hi) && abs(u - a) < (abs(w - lo) < 0.07 || abs(w - hi) < 0.07 ? 0.105 : 0.08)) return u > a + 0.03 ? 'shade' : 'pipe';
  return w < -0.18 + 0.05 * abs(sin(u * 11)) ? 'town' : w < -0.04 + 0.07 * abs(sin(u * 8)) ? 'cloud' : 'sky';
});

export const ART8 = {
  purplestripe, trina, purplerobe, knighthelm, terrorgrin, terrorfangs, goateeman, souredunit, posies, goldeyes, albinauric,
  confettichips, citrus, leafflakes, noluv, kusozu, mightycat, brandmark, sunflowers,
  whitedots, inkdots, winedots, foilstreaks, toraneko, duckworklash, embers, emm, studdots, blueflecks, clockbrain, jokersmile, adamvisor,
  starfoil, agushair, thirdeye, oblivmark, pent666, gearwork, batscar, appledots, goaway, petalbite, tearbars, tanukimask, palmleaf,
  lavabeast, jungleloot, pinball, battletanks, flappy,
};
