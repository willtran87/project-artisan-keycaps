// Painted artwork for the sculpts in models24.js and models25.js. Same format as art.js,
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

// Sheets of ink that run from the top over the edges and down the walls, for Jelly Eden.
const jellyroot = (seed, all, buds, drips, zone) => (x, y, z) => {
  const inks = zone?.(x, y, z) ?? all;
  const top = z > 1.03, side = abs(x) > abs(y), u = side ? y : x;
  const r = hypot(x + 0.05, y - 0.05), a = atan2(y - 0.05, x + 0.05);
  if (top || z > 0.96) for (const [p, q, s, name] of buds) { const d = hypot(x - p, y - q); if (d < s) return d > s * 0.72 || d < s * 0.3 ? name : inks[inks.length - 1]; }
  for (const [p, on, w, low, name] of drips) if (side === on && (on ? x > 0 : y < 0)) { const e = abs(u - p - 0.05 * (noise(z * 4, p * 9, 2, seed) - 0.5) - (top ? 0 : p * 0.3 * (1 - z))); if (!top && z > low && e < w) return name; if (!top && z > low - 0.06 && hypot(e, z - low) < w * 1.5) return name; }
  const wave = noise(x * 2.1, y * 2.1, z * 2.1, seed + 3);
  const s = top ? noise(cos(a) * 5 * r ** 0.4 + 3 * wave, sin(a) * 5 * r ** 0.4 + r * 7, 1, seed) : noise(u * 15 + 3.6 * wave, z * 2.2, side ? 5 : 2, seed);
  const k = clampInk(0.62 * s + 0.62 * wave - 0.12);
  return inks[min(inks.length - 1, floor(k * inks.length))];
};
const clampInk = (k) => max(0, min(0.999, k));
const jellyeden = (seed, colors, inks, buds, drips, zone) => ({ paints: Object.fromEntries(Object.entries(colors).map(([k, c]) => [k, { c, clear: 0.3 }])), mark: jellyroot(seed, inks, buds, drips, zone) });

const edenfern = jellyeden(4, { deep: '#0c8c50', leaf: '#4cb82c', lime: '#94cc20', pale: '#c4dc50', blue: '#18a4d8' }, ['deep', 'leaf', 'lime', 'pale', 'lime', 'leaf', 'pale'],
  [[0.42, -0.42, 0.13, 'blue'], [0.5, 0.2, 0.1, 'blue'], [0.44, 0.5, 0.07, 'blue']], [[0.42, false, 0.075, 0.1, 'blue'], [0.24, false, 0.04, 0.34, 'blue'], [0.58, false, 0.035, 0.24, 'blue'], [-0.3, true, 0.05, 0.4, 'blue'], [0.2, true, 0.05, 0.3, 'blue'], [0.42, true, 0.035, 0.52, 'blue']], (x, y, z) => (z < 0.55 && x > -0.5 ? ['deep', 'deep', 'leaf', 'deep', 'leaf', 'lime'] : undefined));
const edensiren = jellyeden(9, { night: '#3c2464', violet: '#8038a8', lilac: '#b478cc', rose: '#e4148c', magenta: '#a81c84', aqua: '#6cc4dc' }, ['rose', 'violet', 'night', 'lilac', 'violet', 'lilac', 'night'],
  [[0.36, -0.4, 0.1, 'aqua'], [-0.4, 0.44, 0.12, 'aqua'], [-0.1, 0.36, 0.1, 'lilac'], [0.44, 0.3, 0.11, 'aqua'], [0.2, 0.02, 0.09, 'lilac']], [[0.3, false, 0.06, 0.2, 'aqua'], [0.06, false, 0.035, 0.4, 'aqua'], [0.3, true, 0.06, 0.25, 'aqua'], [0.5, true, 0.04, 0.4, 'aqua']], (x, y, z) => (x < -0.12 && y < 0.1 ? ['rose', 'rose', 'magenta', 'rose', 'lilac'] : undefined));
const edensylvan = jellyeden(14, { deep: '#0c70a0', blue: '#1494c0', teal: '#10a890', green: '#14b45c', mint: '#88dcb0' }, ['green', 'teal', 'blue', 'deep', 'blue', 'teal', 'green'],
  [[0.4, -0.12, 0.1, 'mint'], [-0.36, 0.1, 0.08, 'mint'], [0.1, -0.36, 0.08, 'mint'], [-0.2, 0.5, 0.11, 'mint']], [[0.1, false, 0.045, 0.3, 'mint'], [-0.5, false, 0.05, 0.22, 'mint'], [0.34, false, 0.03, 0.5, 'mint'], [0, true, 0.05, 0.36, 'mint'], [0.36, true, 0.04, 0.2, 'mint']], (x, y, z) => (z < 0.75 || y > 0.42 ? ['green', 'teal', 'green', 'teal', 'blue', 'green'] : undefined));
const edenhive = jellyeden(21, { red: '#e0283c', coral: '#f05850', peach: '#f49878', gold: '#f4b030', pink: '#f47480' }, ['red', 'coral', 'pink', 'peach', 'coral', 'pink', 'red'],
  [[-0.4, 0.44, 0.09, 'red'], [0.4, 0.3, 0.09, 'red']], [[-0.1, false, 0.045, 0.3, 'gold'], [0.3, false, 0.035, 0.16, 'red'], [-0.4, false, 0.035, 0.44, 'gold'], [0.1, true, 0.04, 0.3, 'peach']], (x, y, z) => (z > 0.6 && hypot(x + 0.1, y + 0.2) < 0.45 ? ['gold', 'peach', 'gold', 'coral', 'gold'] : undefined));
const edengrove = jellyeden(28, { plum: '#5c2460', wine: '#a02850', rose: '#d83c5c', dusk: '#38407c', blue: '#4ca8d0', lime: '#a8b830', olive: '#6c7424' }, ['plum', 'wine', 'dusk', 'rose', 'wine', 'plum', 'rose'],
  [[0.38, -0.4, 0.1, 'blue'], [0.4, 0.44, 0.12, 'lime'], [0.16, 0.5, 0.07, 'lime'], [-0.42, 0.42, 0.09, 'rose']], [[0.34, false, 0.06, 0.12, 'blue'], [0.14, false, 0.04, 0.3, 'blue'], [0.54, false, 0.03, 0.3, 'lime'], [0.1, true, 0.06, 0.2, 'lime'], [0.4, true, 0.05, 0.36, 'lime']], (x, y, z) => (z < 0.3 && (x < -0.4 || y > 0.2) ? ['lime', 'olive', 'lime', 'plum'] : undefined));

/** Clouds of glitter for Cosmic: each path is drowned in noise until it billows. */
const cosmiccloud = (paints, seed, ...paths) => ({
  paints,
  mark(x, y, z, m) {
    if (m !== 'glass' && z < 0.7) return;
    for (const [name, spark, r, p] of paths) {
      const a = noise(x * 3.4, y * 3.4, 1, seed) - 0.5, b = noise(x * 3.4, y * 3.4, 2, seed) - 0.5;
      const d = stroke(x + 0.34 * a, y + 0.34 * b, p, r) + 0.3 * (noise(x * 8, y * 8, 3, seed) - 0.5);
      if (d < 0) return noise(x * 11, y * 11, 4, seed) > 0.56 ? spark : name;
      if (d < 0.16 && noise(x * 21, y * 21, 5, seed) > 0.72) return name;
    }
  },
});
const cosmicnemesis = cosmiccloud({ teal: { c: '#3ca898', flake: '#d4f4f0', density: 0.5 }, pale: { c: '#9cdcd4', flake: '#ffffff', density: 0.6 } }, 5, ['teal', 'pale', 0.15, [-0.52, -0.5, -0.3, -0.22, 0.1, -0.26, 0.36, 0.12, 0.46, 0.5]]);
const cosmiciliad = cosmiccloud({ gold: { c: '#b88434', flake: '#f8e098', density: 0.5 }, pale: { c: '#ecc868', flake: '#fff4cc', density: 0.6 } }, 8, ['gold', 'pale', 0.19, [-0.36, -0.36, -0.04, -0.24]], ['gold', 'pale', 0.13, [0.24, -0.46, 0.32, 0, 0.46, 0.26]]);
const cosmiceuphoria = cosmiccloud({ blue: { c: '#1c78a8', flake: '#7ce0f0', density: 0.4 }, deep: { c: '#1c4c80', flake: '#58c0d8', density: 0.4 }, pink: { c: '#c8508c', flake: '#f4b4d4', density: 0.4 }, plum: { c: '#98386c', flake: '#f090c0', density: 0.4 } }, 12, ['pink', 'plum', 0.14, [-0.5, 0.46, -0.2, 0.4, 0.12, 0.08, 0.3, 0.14]], ['blue', 'deep', 0.17, [-0.44, 0, -0.3, -0.3, 0, -0.42, 0.34, -0.4, 0.4, -0.16]]);
const cosmicflux = cosmiccloud({ silver: { c: '#8cb0c4', flake: '#f0fcff', density: 0.6 }, pale: { c: '#c8e0e8', flake: '#ffffff', density: 0.6 } }, 16, ['silver', 'pale', 0.13, [-0.34, 0.5, -0.12, 0.34, 0.14, 0.2, 0.06, -0.1, 0.2, -0.3]]);
const cosmicosiris = cosmiccloud({ silver: { c: '#9ca4a4', flake: '#fcf4fc', density: 0.6 }, pale: { c: '#dcdce0', flake: '#ffffff', density: 0.6 } }, 23, ['silver', 'pale', 0.11, [0.46, 0.46, 0.1, 0.34, 0.16, 0.06, -0.3, -0.04, -0.42, -0.3, -0.06, -0.46]]);

/** Splashes of darker resin round a Guthans visor. */
const guthansladybug = { paints: { dot: '#1c181c' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'face') return; const [u, w] = flat(x, y, z), i = floor(u * 2.5 + (floor(w * 2.6) & 1) * 0.5), j = floor(w * 2.6); const h = noise(i * 5.7, j * 3.9, 1, 3), g = noise(i * 3.1, j * 7.3, 2, 3); return hypot(u * 2.5 + (j & 1) * 0.5 - i - 0.35 - 0.3 * h, w * 2.6 - j - 0.35 - 0.3 * g) < 0.36 * h + 0.06 ? 'dot' : undefined; } };

const cherryskeleton = { paints: { ink: { c: '#1c1b1f', matte: true } }, mark(x, y, z) {
  if (z < 0.86) return;
  const ax = abs(x), w = y - 0.02, p = (ax - 0.3) * 0.86 + (w - 0.36) * 0.5, q = (w - 0.36) * 0.86 - (ax - 0.3) * 0.5;
  if (disc(p, q, 0.2, 0.125) < 0 || disc(ax - 0.08, w - 0.06, 0.06, 0.085) < 0) return 'ink';
  if (rect(x, w + 0.26 - 0.1 * ax, 0.34, 0.075, 0.04) < 0 || (ax < 0.36 && abs(abs(ax - 0.12) - 0.12) < 0.035 && abs(w + 0.26) < 0.16)) return 'ink';
} };
const cherrymiami = { paints: { pink: '#e07ca0', teal: '#0c7c74', black: '#1c1b1f' }, mark(x, y, z) {
  const [u] = z > 0.95 ? [0] : flat(x, y, z), low = 0.62 + 0.24 * (noise(u * 6, 3, 1, 7) - 0.5) + 0.08 * sin(u * 11);
  return z > low ? 'pink' : z > 0.36 ? 'teal' : 'black';
} };

/** Blue shimmer over the top of a Topre FN, thinning out to white low on the walls. */
const toprearctic = { paints: { blue: { c: '#1c78b8', flake: '#58b8e8', density: 0.15 }, pale: '#7cb4cc' }, mark(x, y, z) {
  if (z < 0.5 || abs(x) > 0.74) return;
  if (z > 0.95 && hypot(x, y - 0.42) < 0.3 + 0.16 * (noise(x * 5, y * 5, 1, 3) - 0.5)) return 'pale';
  return y > 0.66 && z < 0.95 ? undefined : 'blue';
} };

// Pictures inside the Potion jars; x runs across and y along the jar.
const potionpumpkin = { paints: { flesh: '#e06818', ink: '#1c1a24', stem: '#5c9c2c' }, mark(x, y, z, m) {
  if ((m !== 'body' && m !== 'brew') || y < -0.9) return;
  const p = x - 0.02, q = y + 0.26, ap = abs(p);
  if (disc(p - 0.04, q - 0.47, 0.17, 0.11) < 0) return 'stem';
  if (disc(p, q, 0.58, 0.46) > 0) return;
  if (poly(ap, q, [0.1, 0.08, 0.32, 0.06, 0.2, 0.28]) < 0) return 'ink';
  if (rect(p, q + 0.15 - 0.25 * ap * ap, 0.34, 0.09, 0.03) < 0 && !(abs(p + 0.1) < 0.06 && q > -0.15) && !(abs(p - 0.12) < 0.06 && q < -0.15)) return 'ink';
  return 'flesh';
} };
const potionnug = { paints: { leaf: { c: '#2c8468', flake: '#e05048', density: 0.16 }, dark: { c: '#1c3c34', flake: '#58b890', density: 0.2 }, pale: '#58b094' }, mark(x, y, z, m) {
  if ((m !== 'body' && m !== 'brew') || y < -0.94) return;
  const d = min(disc(x - 0.02, y - 0.1, 0.38, 0.44), disc(x + 0.12, y + 0.5, 0.6, 0.36), disc(x - 0.54, y + 0.34, 0.24, 0.22)) + 0.34 * (noise(x * 7, y * 7, 1, 6) - 0.5);
  if (d > 0) return;
  const h = noise(x * 11, y * 11, 2, 9);
  return h < 0.4 ? 'dark' : h > 0.66 ? 'pale' : 'leaf';
} };
const potionkwiat = { paints: { navy: '#20307c', sky: '#2c7cd0', sun: '#ecd42c', red: '#c02430', orange: '#ec9428', green: '#249048' }, mark(x, y, z, m) {
  if ((m !== 'body' && m !== 'brew') || y < -0.92) return;
  const p = x, q = y - 0.24, a = atan2(q, p), r = hypot(p, q * 1.2) - 0.03 * sin(a * 9), ax = abs(x);
  if (r < 0.1) return 'navy'; if (r < 0.19) return 'sun'; if (r < 0.32) return 'sky'; if (r < 0.43) return 'navy';
  const f = disc(ax - 0.62, y + 0.12 - 0.1 * x, 0.17, 0.2); if (f < 0) return y + 0.12 > 0.02 ? 'orange' : f < -0.05 ? 'sun' : 'red';
  if (disc(ax - 0.42, y + 0.66, 0.14, 0.17) < 0) return y > -0.66 ? 'navy' : 'red';
  if (disc(ax - 0.76, y + 0.62, 0.09, 0.13) < 0) return 'sky';
  if (ax < 0.055 || (ax < 0.36 && abs(abs(y + 0.45 - 0.3 * ax) - 0.12) < 0.045)) return 'green';
} };

// Half masks and scars for Hel.
const helgelora = { paints: { white: '#ece6e0', gold: '#c88c2c', silver: '#8c8c94' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'face' || m === 'lip') return v < -0.02 - 0.5 * abs(x + 0.05) * (x < -0.05 ? 1.5 : 0) + 0.05 * sin(x * 21) ? 'white' : undefined;
  if (m === 'scar') return noise(x * 5 + 2 * noise(x * 3, v * 3, 1, 4), v * 5, 1, 9) > 0.52 ? 'gold' : undefined;
  if (m === 'rose' && x < 0 && v > 0) return 'silver';
} };
const helglass = { paints: { teal: '#3c948c', amber: '#ec9034', white: '#e4dcd8' }, mark(x, y, z, m) { if (m !== 'scar') return; const k = V(y, z) - 0.7 * (x - 0.19) + 0.24 * noise(x * 6, y * 6, 1, 3); return k < 0.02 ? 'teal' : k < 0.16 ? 'white' : k > 0.36 && k < 0.5 ? 'amber' : undefined; } };
const helmonarch = { paints: { wing: '#ec8c1c' }, mark(x, y, z, m) { if (m !== 'scar') return; const v = V(y, z), p = x - 0.25, q = v - 0.2; return (disc(p * 0.8 + q * 0.6, q * 0.8 - p * 0.6, 0.26, 0.13) < 0 && abs(sin((p - q) * 16)) > 0.4) ? 'wing' : undefined; } };
const helmint = { paints: { rose: '#eceae6', deep: '#0c4c3c' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'rose' && v > 0) return x > 0 ? 'rose' : 'deep'; } };
const mirunit = { paints: { dark: '#24242c', red: '#c43030' }, mark(x, y, z, m) { if (m === 'tooth') return x < 0 ? 'dark' : undefined; } };

const fujislice = (x, y, a, b, r) => { const p = x - a, q = y - b, d = hypot(p, q); if (d > r) return; if (d > r * 0.9) return 'peel'; const s = atan2(q, p) / PI * 3; return d > r * 0.8 || abs(s - round(s)) * d < 0.022 || d < 0.04 ? 'pith' : 'flesh'; };
const fujilemon = { paints: { peel: '#f8ec7c', pith: '#fdfbe6', flesh: '#e8b814' }, mark: (x, y, z) => (z < 0.9 ? undefined : fujislice(x, y, -0.34, 0.42, 0.28) ?? fujislice(x, y, 0.2, 0.46, 0.27) ?? fujislice(x, y, 0.12, 0.02, 0.27) ?? fujislice(x, y, -0.36, -0.14, 0.28)) };

const fujijoker = { paints: { hair: '#2c6e48', tear: '#2c66c8' }, mark(x, y, z, m) { if (m !== 'body') return; if (z > 1.0 && y > -0.66) return 'hair'; if (y < -0.5 && abs(abs(x) - 0.42) < 0.06 && z > 0.55 && z < 1.14) return 'tear'; } };

const fujiseeds = [[-0.16, 0.42, 0.25], [-0.18, 0.2, 0.1], [-0.18, -0.02, -0.1], [0.16, 0.42, -0.25], [0.18, 0.2, -0.1], [0.18, -0.02, 0.1]];
const fujiapple = { paints: { flesh: '#f3e8c4', seed: '#b8762e' }, mark(x, y, z, m) { if (m !== 'body' || z < 0.95 + 0.05 * cos(x * 8.5) || y < -0.8) return; for (const [a, b, t] of fujiseeds) { const p = (x - a) * cos(t) + (y - b) * sin(t), q = (y - b) * cos(t) - (x - a) * sin(t); if (disc(p, q, 0.115, 0.05) < 0) return 'seed'; } return 'flesh'; } };

const puddingleaf = (x, y, t) => { const p = x * cos(t) + y * sin(t), q = y * cos(t) - x * sin(t), u = p - 0.27; return abs(u) < 0.24 && abs(q) < 0.13 * cos(u * 6) + 0.035 * abs(sin(u * 20)); };
const puddingholly = { paints: { leaf: '#1f5c38', berry: '#c4202c' }, mark(x, y, z, m) { if (m !== 'sauce' || z < 0.95) return; const w = y - 0.12; for (const [a, b] of [[-0.08, 0.08], [0.09, 0.1], [0.01, -0.06]]) if (hypot(x - a, w - b) < 0.105) return 'berry'; if (puddingleaf(x, w, 3.0) || puddingleaf(x, w, 0.1) || puddingleaf(x, w, -1.5)) return 'leaf'; } };

const puddingspots = [[-0.62, 0.38, 0.13, 0.17], [-0.2, 0.2, 0.12, 0.15], [0.16, 0.5, 0.14, 0.12], [0.56, 0.24, 0.17, 0.16], [0.72, 0.62, 0.09, 0.12], [-0.86, 0.1, 0.12, 0.08], [0.2, 0.08, 0.13, 0.06]];
const puddingcow = { paints: { patch: '#26252a' }, mark(x, y, z, m) { if (m !== 'body') return; const u = abs(y) > abs(x) ? x : y; for (const [a, b, p, q] of puddingspots) if (disc(u - a, z - b, p, q) < 0.05 * (noise(u * 7, z * 7, 1, 5) - 0.5)) return 'patch'; } };

const rozglam = { paints: { gold: '#ecc83c', lime: '#a4e83c' }, mark(x, y, z, m) { if (m !== 'head' || z < 1.2) return; for (const [a, r] of [[-0.3, 0.075], [0.2, 0.06], [0.34, 0.075]]) if (abs(x - a - 0.04 * sin(y * 14)) < r && y < 0.22 && y > (a === 0.2 ? -0.3 : -0.12)) return a > 0.25 ? 'lime' : 'gold'; } };

const tutrespots = { paints: { spot: '#dcc832' }, mark(x, y, z, m) { if (m === 'body') return speck(['spot'], 3.6, 0.17, 8)(x, y, z); } };

const qblanktarget = { paints: { red: '#dc3a34', white: '#f4e6e6' }, mark(x, y, z, m) { if (m !== 'top') return; const r = hypot(x, y + 0.12); if (r < 0.56) return floor(r / 0.1) % 2 ? 'white' : 'red'; } };

const qblankblots = [[-0.52, 0.42, 0.09, 0.2], [0.36, -0.28, 0.13, 0.045], [0.24, -0.2, 0.06, 0.06]];
const qblanksplatter = { paints: { ink: '#1f1d20', pink: '#f8bcdc' }, mark(x, y, z, m) { if (m === 'top') { for (const [a, b, p, q] of qblankblots) if (disc(x - a, y - b, p, q) < 0) return 'ink'; if (hypot(x + 0.05, y + 0.33) < 0.21) return 'pink'; } if (m === 'body' && z < 0.86 && noise(x * 3, y * 3, z * 4, 12) > 0.7) return 'ink'; } };

const qblankfugazi = { paints: { gold: { c: '#d8a83c', metal: true } }, mark(x, y, z, m) { if (m !== 'top') return; const g = noise(x * 14, y * 14, 1, 4); if (disc(x + 0.02, y + 0.58, 0.36, 0.09) < 0.12 * (g - 0.7)) return 'gold'; if (disc(x - 0.5, y - 0.24, 0.13, 0.1) < 0.1 * (g - 0.6) || disc(x + 0.42, y - 0.3, 0.12, 0.1) < 0.1 * (g - 0.6)) return 'gold'; } };

const qblanksunset = { paints: { ink: '#201d20', pale: '#f8c8b4' }, mark(x, y, z, m) { if (m === 'top') { if (disc(abs(x) - 0.46, y + 0.4, 0.17, 0.15) < 0) return 'pale'; return; } if (m !== 'body' || z > 0.7) return; if (y < -0.7 && abs(x) < abs(y)) { const p = x, q = (z - 0.3) * 1.2, r = hypot(p, q); return r < 0.06 + 0.13 * (0.5 + 0.5 * cos(atan2(q, p) * 7)) ? 'ink' : undefined; } if (abs(x) > abs(y)) return write([['SET', -0.56, 0.42, 0.27, 0.21, 0]])(x > 0 ? y : -y, z) ? 'ink' : undefined; } };

const newwormspecks = { paints: { speck: '#a4d43c', band: '#8c84ac', deep: '#54437c' }, mark(x, y, z, m) { if (m === 'skirt') { if (z > 0.78) return 'band'; if (speck(['speck'], 5, 0.16, 6)(x, y, z)) return 'speck'; } if (m === 'body' && noise(x * 9, y * 9, z * 9, 3) > 0.76) return 'speck'; } };

const newwormcookie = { paints: { black: '#232226', cream: '#efece6' }, mark(x, y, z, m) { if (m === 'skirt' || m === 'pit' || (m === 'ridge' && hypot(x, y - 0.05) < 0.62)) return; const d = x * 0.8 + y * 0.9 + 0.3 * (noise(x * 4, y * 4, z * 4, 9) - 0.5); if (d > 0.62 && x > 0.05 && y > -0.1) return noise(x * 9, y * 9, 1, 2) > 0.74 ? 'cream' : 'black'; } };

// The big orange bloom of Aurora Borealis, painted over the coral mound: rings of petals with bright rims.
const odysseybloom = { paints: { petal: '#f8542c', rim: '#ffac3c', deep: '#c02c20' }, mark(x, y, z, m) {
  if (m !== 'coral' && m !== 'tip') return;
  const q = x + 0.08, w = y - 0.34, h = z - 0.72, r = hypot(q, w, h) || 1, c = (h * 0.9 - w * 0.44) / r, v = w * 0.9 + h * 0.44, a = atan2(v, q), t = Math.acos(max(-1, min(1, c)));
  for (let i = 0; i < 4; i++) {
    const e = 0.34 + 0.36 * i - 0.13 * abs(cos(a * (1.5 + i * 0.5) + i * 1.3));
    if (t < e) return t > e - 0.1 ? 'rim' : t < e - 0.27 ? 'deep' : 'petal';
  }
  return 'deep';
} };

/** Characters pressed into the top of a mooncake: strokes as x, y, x, y in a box of ±1, set at (cx, cy), k in size. */
const MOONCAKE_RI = [[-0.6, 0.9, 0.6, 0.9, 0.6, -0.9, -0.6, -0.9, -0.6, 0.9], [-0.6, 0, 0.6, 0]];
const MOONCAKE_JIN = [[-0.9, 0.2, 0, 0.95, 0.9, 0.2], [-0.5, 0.15, 0.5, 0.15], [-0.6, -0.3, 0.6, -0.3], [0, 0.15, 0, -0.9], [-0.9, -0.9, 0.9, -0.9]];
const MOONCAKE_DOU = [[0.25, 0.9, 0.25, -0.9], [-0.9, -0.25, 0.9, -0.15], [-0.7, 0.75, -0.35, 0.5], [-0.8, 0.3, -0.45, 0.1]];
const MOONCAKE_FANG = [[0.8, 0.9, -0.8, 0.9, -0.8, -0.9, 0.9, -0.9], [-0.2, 0.45, 0.7, 0.45], [0.25, 0.45, 0.25, -0.45], [-0.3, -0.45, 0.8, -0.45], [0.25, 0, 0.7, 0]];
const MOONCAKE_YUE = [[-0.5, 0.9, 0.5, 0.9, 0.5, -0.9], [-0.5, 0.9, -0.5, -0.4, -0.8, -0.9], [-0.5, 0.35, 0.5, 0.35], [-0.5, -0.2, 0.5, -0.2]];
const MOONCAKE_BING = [[-0.9, 0.4, -0.5, 0.95, -0.1, 0.4], [-0.75, 0.2, -0.25, 0.2, -0.25, -0.5, -0.75, -0.5, -0.75, 0.2], [0.1, 0.4, 0.95, 0.4], [0.1, -0.15, 0.95, -0.15], [0.3, 0.8, 0.3, -0.9], [0.7, 0.8, 0.7, -0.9]];
const MOONCAKE_SHENG = [[-0.8, 0.9, -0.8, -0.9], [-0.3, 0.9, -0.3, -0.9], [-0.8, 0.9, -0.3, 0.9], [-0.8, 0.1, -0.3, 0.1], [0.0, 0.5, 0.9, 0.5], [0.45, 0.9, 0.3, 0.2, 0.0, 0.0], [0.5, 0.2, 0.9, 0.0], [0.1, -0.35, 0.8, -0.35, 0.7, -0.9], [0.4, -0.1, 0.1, -0.9]];
const MOONCAKE_DU = [[-0.8, 0.9, -0.8, -0.9], [-0.25, 0.9, -0.25, -0.9], [-0.8, 0.9, -0.25, 0.9], [-0.8, 0.1, -0.25, 0.1], [0.1, 0.2, 0.9, 0.2], [0.5, 0.8, 0.5, -0.8], [0.0, -0.8, 1.0, -0.8]];
const mooncakeText = (chars, r) => (x, y) => { for (const [glyph, cx, cy, k] of chars) { const u = (x - cx) / k, w = (y - cy) / k; if (abs(u) > 1.3 || abs(w) > 1.3) continue; for (const s of glyph) if (stroke(u, w, s, r / k) < 0) return true; } return false; };
const mooncakeStamp = (ink, chars, r) => { const at = mooncakeText(chars, r); return { paints: { ink }, mark(x, y, z, m) { return m === 'body' && z > 0.95 && at(x, y) ? 'ink' : undefined; } }; };
const mooncakeGold = [[MOONCAKE_FANG, -0.22, 0.22, 0.17], [MOONCAKE_RI, 0.23, 0.22, 0.17], [MOONCAKE_DOU, -0.22, -0.22, 0.17], [MOONCAKE_JIN, 0.23, -0.22, 0.17]];
const mooncakeseal = mooncakeStamp('#9c4410', mooncakeGold, 0.03);
const mooncakeviolet = mooncakeStamp({ c: '#c88c50', metal: true }, mooncakeGold, 0.03);
const mooncakenight = mooncakeStamp({ c: '#cc9c54', metal: true }, [[MOONCAKE_BING, -0.22, 0.22, 0.19], [MOONCAKE_YUE, 0.23, 0.22, 0.17], [MOONCAKE_SHENG, -0.22, -0.22, 0.19], [MOONCAKE_DU, 0.23, -0.22, 0.18]], 0.026);

/** One big character for autumn, brushed across the whole top. */
const MOONCAKE_QIU = [[-0.62, 0.8, -0.2, 0.92], [-0.95, 0.42, 0.02, 0.5], [-0.42, 0.86, -0.46, -0.95], [-0.44, 0.4, -0.95, -0.25], [-0.42, 0.35, -0.02, -0.1], [0.52, 0.85, 0.48, 0.1, 0.05, -0.9], [0.48, 0.12, 0.98, -0.85], [0.2, 0.45, 0.3, 0.12], [0.9, 0.5, 0.72, 0.15]];
const mooncakeAutumn = (ink, edge) => { const at = mooncakeText([[MOONCAKE_QIU, 0, 0, 0.52]], 0.055); return { paints: { ink, edge }, mark(x, y, z, m) { if (z < 0.95) return; if (m !== 'rim' && at(x, y)) return 'ink'; if (m === 'body' && max(abs(x), abs(y)) > 0.62 + 0.1 * noise(x * 6, y * 6, 1, 4)) return 'edge'; } }; };
const mooncakeautumn = mooncakeAutumn({ c: '#a87430', metal: true }, '#f0d8b0'), mooncakeblossom = mooncakeAutumn('#8c3a18', '#dc8828');

/** The party on the television: a mirror ball, and four dancers under it. */
const discoparty = { paints: { night: '#38408c', beam: '#a4b0d8', ball: '#f0f2f8', glint: '#ff6c88', teal: '#24ccc0', pink: '#ff58b4', lilac: '#f4bcf8', red: '#f83848', yellow: '#ffbc38', cream: '#fff0d0', skin: '#cc8458', hair: '#4a2c3c', violet: '#9054cc' }, mark(x, y, z, m) {
  if (m !== 'screen') return;
  const w = 0.543 * (y + 1.02) + 0.84 * (z - 0.3), s = x / 0.82, t = (w - 0.75) / 0.58;
  if (disc(s + 0.05, t - 0.62, 0.2, 0.24) < 0) return noise(floor(s * 9), floor(t * 8), 1, 5) > 0.5 ? 'ball' : noise(floor(s * 9), floor(t * 8), 2, 5) > 0.5 ? 'glint' : 'teal';
  if (disc(s + 0.34, t - 0.26, 0.2, 0.2) < 0) return 'pink';
  if (disc(s - 0.56, t - 0.5, 0.17, 0.2) < 0) return 'hair';
  if (disc(s - 0.16, t - 0.2, 0.11, 0.13) < 0) return t > 0.24 ? 'red' : 'cream';
  if (disc(s - 0.6, t - 0.28, 0.09, 0.1) < 0) return 'skin';
  if (disc(s + 0.36, t + 0.14, 0.2, 0.26) < 0) return 'lilac';
  if (stroke(s, t, [-0.24, -0.42, -0.02, -0.44, -0.12, -0.86], 0.13) < 0 || stroke(s, t, [-0.7, 0.2, -0.82, -0.12, -0.62, -0.36], 0.12) < 0) return 'teal';
  if (disc(s + 0.66, t + 0.52, 0.17, 0.2) < 0) return 'red';
  if (stroke(s, t, [0.12, -0.02, 0.2, -0.3], 0.13) < 0 || stroke(s, t, [0.02, 0.1, -0.06, 0.32], 0.05) < 0) return 'yellow';
  if (stroke(s, t, [0.1, -0.5, 0.06, -0.74], 0.07) < 0 || stroke(s, t, [0.3, -0.5, 0.4, -0.66], 0.07) < 0) return 'cream';
  if (stroke(s, t, [0.62, 0.08, 0.52, -0.24], 0.15) < 0 || stroke(s, t, [0.72, 0.2, 0.86, 0.56], 0.08) < 0) return 'teal';
  if (stroke(s, t, [0.56, -0.44, 0.44, -0.7], 0.12) < 0) return 'violet';
  if (disc(s - 0.88, t + 0.04, 0.1, 0.26) < 0) return 'red';
  return t > 0.1 && abs(((s * 2.1 + t * 0.9) % 1 + 1) % 1 - 0.5) < 0.12 ? 'beam' : 'night';
} };

/** Toppings for the pastries. */
const sweetdrizzle = { paints: { choc: '#3c2420' }, mark(x, y, z, m) { if (m !== 'icing') return; const u = y * 0.86 - x * 0.5, w = x * 0.86 + y * 0.5; return abs(sin(u * 6.4 + 1.1 * sin(w * 4) + 0.4)) < 0.34 + 0.16 * sin(w * 9) ? 'choc' : undefined; } };
const sweetstrawberry = { paints: { berry: '#dc1c28', seed: '#f4b440', leaf: '#1c9444', cut: '#f8d8d4' }, mark(x, y, z, m) {
  if (z < 0.8 || (m !== 'icing' && m !== 'well')) return;
  if (stroke(x, y, [-0.36, 0.34, -0.12, 0.42, 0.12, 0.4], 0.07) < 0 || stroke(x, y, [-0.2, 0.52, -0.12, 0.42, 0.0, 0.54], 0.045) < 0) return 'leaf';
  if (poly(x, y, [0.12, -0.24, 0.24, 0.12, 0.42, 0.1, 0.5, -0.1, 0.42, -0.26]) < 0.05) return line(x, y, 0.2, -0.16, 0.34, 0.02, 0.05) < 0 ? 'cut' : 'berry';
  if (poly(x, y, [-0.34, 0.3, 0.12, 0.3, 0.1, 0.02, -0.04, -0.16, -0.22, -0.04]) < 0.07) { const i = floor((x + y * 0.5) * 7), j = floor(y * 7); return (i + j) % 2 === 0 && hypot((x + y * 0.5) * 7 - i - 0.5, y * 7 - j - 0.5) < 0.3 ? 'seed' : 'berry'; }
} };
const sweetScatter = (x, y, k, r, seed, long = 1) => { const i = floor(x * k), j = floor(y * k), a = noise(i * 5.7, j * 3.9, 1, seed), b = noise(i * 3.1, j * 7.3, 2, seed), t = 6 * a, p = x * k - i - 0.3 - 0.4 * a, q = y * k - j - 0.3 - 0.4 * b; return hypot((p * cos(t) + q * sin(t)) / long, q * cos(t) - p * sin(t)) < r ? floor(a * 91 + b * 57) : -1; };
const sweetsprinkle = { paints: { white: '#f4f2ec', orange: '#f08c1c', black: '#22201f' }, mark(x, y, z, m) { if (m !== 'icing') return; const s = sweetScatter(x, y, 3.9, 0.17, 7, 1.7); return s < 0 ? undefined : ['white', 'orange', 'black'][s % 3]; } };
const sweetnuts = { paints: { choc: '#54302a', caramel: '#e08a1c', nut: '#a85430', pale: '#f4e4bc' }, mark(x, y, z, m) {
  if (m !== 'icing' && m !== 'well') return;
  const r = hypot(x, y);
  if (r > 0.68) return;
  if (r > 0.52) return 'caramel';
  const s = r < 0.42 ? sweetScatter(x, y, 4.4, 0.3, 5, 1.2) : -1;
  return s < 0 ? 'choc' : s % 2 ? 'nut' : 'pale';
} };
const sweetjam = { paints: { jam: '#dc1c34', cream: '#f8f4f0', drip: '#f09428', nut: '#c86a44', shine: '#f46878' }, mark(x, y, z, m) {
  if (m !== 'icing' && m !== 'well') return;
  if (x + y > -0.1 && y > -0.5 && abs(((x * 0.7 + y * 0.7) * 4.4 % 1 + 1) % 1 - 0.5) < 0.13 && x * 0.7 + y * 0.7 > 0.16 && x * 0.7 + y * 0.7 < 0.86) return 'drip';
  const a = hypot(x - 0.02, y), b = hypot(x - 0.06, y + 0.02);
  if (b < 0.38) return sweetScatter(x, y, 3.6, 0.22, 3) > 0 && y > 0 ? 'nut' : disc(x + 0.1, y + 0.16, 0.14, 0.05) < 0 ? 'shine' : 'jam';
  if (a < 0.58) return 'cream';
} };

/** Cloth on the pillow: laid out along its face, so that the pattern runs over the folds. */
const pillowFace = (paints, draw) => ({ paints, mark(x, y, z) { const v = y * C + (z - 0.72) * S, n = (z - 0.72) * C - y * S, k = 0.05 * sin(v * 5), q = 0.05 * sin(x * 5); return draw(x + k, v + q, n); } });
const pillowcheck = pillowFace({ black: '#222226' }, (x, v, n) => ((floor(x / 0.31 + 0.5) + floor(v / 0.31) + (n < -0.1 ? floor(n / 0.31) : 0)) & 1 ? 'black' : undefined));
const pillowplaid = pillowFace({ red: '#dc2030', black: '#2e2c32' }, (x, v, n) => { const a = floor(x / 0.33 + 0.5) & 1, b = (floor(v / 0.33) + (n < -0.1 ? floor(n / 0.33) : 0)) & 1; return a && b ? 'black' : a || b ? undefined : 'red'; });
const PILLOW_DOTS = [[-0.72, 0.72], [0.6, 0.82], [-0.05, 0.36], [-0.3, -0.24], [0.62, 0.08], [0.3, -0.5], [-0.86, 0.1], [-0.84, -0.8], [0.88, -0.78], [0.0, 1.02]];
const pillowDots = (dot) => pillowFace({ dot }, (at, v, n) => {
  const x = at - 1.96 * Math.round(at / 1.96);   // the same dots again on a wider pillow
  if (n > -0.2) { for (const [a, b] of PILLOW_DOTS) if (hypot(x - a, v - b) < 0.17) return 'dot'; } else if (hypot(abs(x) - 0.5, v - 0.2) < 0.17) return 'dot'; });
const pillowpolka = pillowDots('#f4f4f2'), pillowlagoon = pillowDots('#50c0ec');

/** The reindeer that takes the teddy's place at Christmas. */
const advenreindeer = { paints: { white: '#f8f6f2', pupil: '#17151a', pine: '#2c9c5c' }, mark(x, y, z, m) {
  if (m === 'body') return z > 1.1 + 0.08 * sin(x * 7) ? 'white' : undefined;
  if (m === 'bear' && y > 0) return 'pine';
  if (m !== 'bear' && m !== 'patch' && m !== 'brim') return;
  const a = (x + 0.42) / 0.76 + 0.05, b = (z - 0.56) / 0.76 - 0.46, c = (y + 0.9) / 0.76 - 0.12, p = a * cos(0.3) + b * sin(0.3), up = b * cos(0.3) - a * sin(0.3), v = up * 0.7 + c * 0.714, n = up * 0.714 - c * 0.7;
  if (n < 0.05 || abs(p) > 0.5 || abs(v) > 0.4) return;
  const d = hypot(abs(p) - 0.22, v - 0.09);
  return d < 0.06 ? 'pupil' : d < 0.155 ? 'white' : undefined;
} };

/** The crew behind the windscreen: something green, and an astronaut at the wheel. */
const astrocrew = { paints: { glass: '#241f3c', green: '#a4d43c', pink: '#ec4888', visor: '#58c0c4', white: '#e8dcec' }, mark(x, y, z, m) {
  if (m === 'sea') return 'glass';
  if (m === 'grid') return x > -0.1 ? 'visor' : 'pink';
  if (m === 'land') return x < -0.14 ? 'green' : 0.77 * (z - 1.02) + 0.64 * (y + 0.42) > -0.06 ? 'white' : 'pink';
} };

/** Faces on the front of the brain caps. */
const kerebroCross = (x, z, cx) => min(line(x, z, cx - 0.09, 0.48, cx + 0.09, 0.62, 0.035), line(x, z, cx - 0.09, 0.62, cx + 0.09, 0.48, 0.035)) < 0;
const kerebrofoe = { paints: { green: '#1cc83c', gold: '#e8c81c' }, mark(x, y, z, m) { if (m !== 'body') return; if (y < -0.7 && (kerebroCross(x, z, -0.32) || abs(hypot(x - 0.32, z - 0.55) - 0.085) < 0.035)) return 'gold'; return x > 0 ? 'green' : undefined; } };
const kerebrodead = { paints: { blood: '#cc1828', ink: '#1c1c1e' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (y < -0.7 && (kerebroCross(x, z, -0.32) || kerebroCross(x, z, 0.32))) return 'ink';
  const ax = abs(x), Y = y - 0.03;
  if (ax < 0.56 || abs(Y) > 0.5) return;
  return ax < 0.7 || hypot((ax - 0.71) * 1.4, ((Y * 3.4 + (x > 0 ? 0.2 : 0.5)) % 1 + 1) % 1 / 3.4 - 0.147) < 0.085 ? 'blood' : undefined;
} };

// Goldenstar's caps: one design to a colorway, worn by Ace on two panels and by Scoot on one.
const aceCurl = (u, w, r) => { const h = hypot(u, w), t = h / 0.085 - atan2(w, u) / (2 * PI); return h < r && t - floor(t) < 0.5; };
const aceIngot = (x, w) => poly(x, w, [-0.3, 0.06, -0.16, 0.02, -0.1, 0.13, 0.1, 0.13, 0.16, 0.02, 0.3, 0.06, 0.2, -0.13, -0.2, -0.13]) < 0;
const aceCoin = (u, w) => abs(hypot(u, w) - 0.085) < 0.03;
const aceArrow = (ax, w, k) => stroke(ax, w, [0.36 * k, 0.15, 0.12 * k, 0, 0.36 * k, -0.15], 0.034) < 0;

const acecarbon = face({ ink: '#343136', ember: '#ec622c' }, (x, v, ax, m) => {
  if (m !== 'panel') return;
  const u = ax - 0.31, w = v - 0.67, cross = min(line(u, w, -0.11, -0.13, 0.11, 0.13, 0.036), line(u, w, -0.11, 0.13, 0.11, -0.13, 0.036)) < 0;
  return (x < 0) === cross ? 'ember' : 'ink';
});
const acecandy = face({ pink: '#ec4c94', blush: '#f8ccd0' }, (x, v, ax, m) => {
  if (m === 'panel' && aceCurl(ax - 0.31, v - 0.68, 0.19)) return 'pink';
  if (m === 'face' && disc(ax - 0.68, v + 0.28, 0.2, 0.16) < 0) return 'blush';
});
const acelaser = face({ beam: '#6cdcec' }, (x, v, ax, m) => { if (m === 'panel' && aceArrow(ax, v - 0.68, 1.1)) return 'beam'; if (m === 'sleeve' && abs(sin(x * 14 + v * 6)) < 0.2) return 'beam'; });
const aceworldcup = face({ sky: '#78bcec', ink: '#2f3038', gold: '#ecb834' }, (x, v, ax, m) => {
  if (m !== 'panel') return;
  if (stroke(x, v, [0.37, 0.8, 0.23, 0.8, 0.23, 0.68, 0.37, 0.68, 0.37, 0.8, 0.37, 0.54, 0.24, 0.54], 0.03) < 0) return 'ink';
  if (hypot(x + 0.34, v - 0.78) < 0.075 || hypot(x + 0.34, v - 0.58) < 0.075) return 'gold';
  if (ax < 0.14 || x < -0.48) return 'sky';
});
const acetet = face({ gold: '#f0b834', ink: '#2a262b' }, (x, v, ax, m) => {
  if (m === 'panel' && aceIngot(x, v - 0.72)) return 'gold';
  if ((m === 'panel' || m === 'cap') && (aceCoin(ax - 0.5, v - 0.56) || aceCoin(ax - 0.76, v - 0.78))) return 'gold';
  if (m === 'sleeve' && (aceCoin(x - 0.36, v + 0.94) || aceCoin(x - 0.7, v + 0.83))) return 'gold';
  if (m === 'face') { if (stroke(ax, v, [0.1, -0.22, 0.22, -0.34, 0.31, -0.56, 0.36, -0.66], 0.042) < 0) return 'ink'; if (v > -0.31 && abs(disc(ax - 0.37, v + 0.12, 0.24, 0.13)) < 0.025) return 'gold'; }
});

const scootcarbon = face({ ink: '#343136' }, (x, v, ax, m) => { if (m === 'panel' && min(rect(x, v - 0.77, 0.15, 0.036), rect(x, v - 0.77, 0.036, 0.15)) < 0) return 'ink'; });
const scootcandy = face({ pink: '#ec4c94' }, (x, v, ax, m) => { if (m === 'panel' && aceCurl(ax - 0.21, v - 0.76, 0.17)) return 'pink'; });
const scootlaser = face({ beam: '#6cdcec' }, (x, v, ax, m) => { if (m === 'panel' && (aceArrow(ax, v - 0.74, 0.9) || hypot(ax - 0.07, v - 0.94) < 0.035)) return 'beam'; });
const scootworldcup = face({ sky: '#78bcec', ink: '#2f3038' }, (x, v, ax, m) => {
  if (m !== 'panel') return;
  if (stroke(x, v, [-0.1, 0.92, 0.1, 0.92, -0.02, 0.62], 0.036) < 0) return 'ink';
  if (abs(ax - 0.27) < 0.075) return 'sky';
});
const scoottet = face({ gold: '#f0b834' }, (x, v, ax, m) => { if ((m === 'panel' && aceIngot(x * 1.15, v - 0.8)) || ((m === 'panel' || m === 'cap') && aceCoin(ax - 0.5, v - 0.62))) return 'gold'; });

const unibotcarbon = face({ ink: '#3a373c', ember: '#ec702c' }, (x, v, ax, m) => {
  if (m === 'face' && stroke(ax, v, [0.44, 0.08, 0.36, -0.06, 0.36, -0.12], 0.022) < 0) return 'ink';
  if (m === 'mane' && v > 0 && sin((v + 0.3 * ax + 0.3 * x * x) * 23) < -0.86) return 'ember';
});
const unibotoptimus = face({ slate: '#64666c' }, (x, v, ax, m) => { if (m === 'jaw' && (abs(ax - 0.38) < 0.035 || (ax > 0.38 && abs(v + 0.56) < 0.03) || abs(ax - 0.7) < 0.035)) return 'slate'; });
const unibotevangelion = face({ blood: '#d82c34', ink: '#38303c' }, (x, v, ax, m) => {
  if (m === 'jaw' && stroke(x, v, [0.36, -0.48, 0.52, -0.48, 0.52, -0.74, 0.36, -0.74, 0.36, -0.48], 0.032) < 0) return 'blood';
  if (m === 'jaw' && line(x, v, 0.68, -0.48, 0.68, -0.74, 0.034) < 0) return 'blood';
  if (m === 'base' && abs(sin(x * 9)) < 0.22) return 'ink';
});

const mandriloctopus = face({ red: '#d43464' }, (x, v, ax, m) => { if (m === 'face' && v > -0.36) return 'red'; });

const aunihallow = face({ ink: '#2c2a30', bone: '#f2f0ee' }, (x, v, ax, m) => {
  if (x < 0.03) return;
  const k = x * 6.5, tooth = abs(k - floor(k) - 0.5);
  if (m === 'right' && v < 0.1 && v > -0.4 && v + 0.12 * x * x < -0.02 + 0.13 * (0.5 - tooth) * 2 - 0.04) return 'ink';
  if (m === 'snout' && abs(v + 0.4 - 0.2 * x * x) < 0.022) return 'bone';
  if (m === 'snout' && tooth < 0.13 && abs(v + 0.4 - 0.2 * x * x) < 0.09) return 'bone';
});
// Six stripes, red at the top.
const auniStripes = { red: '#ea4238', orange: '#f2943c', yellow: '#f4e044', green: '#4cb454', blue: '#4068d0', violet: '#7a48b4' };
const auniStripe = (v, top, wide) => ['red', 'orange', 'yellow', 'green', 'blue', 'violet'][max(0, min(5, floor((top - v) / wide)))];
const aunipride = face({ ink: '#302c30', ...auniStripes }, (x, v, ax, m) => { if (m === 'right' || m === 'snout') return auniStripe(v + 0.1 * x * x, 0.5, 0.22); if (m === 'body' && x < 0 && disc(x + 0.52, v - 0.2, 0.21, 0.26) - 0.03 * cos(atan2(v - 0.2, x + 0.52) * 11) < 0) return 'ink'; });
const auniporcelain = face({ blue: '#4070d0', pale: '#a8c0ec' }, (x, v, ax, m) => {
  if (m === 'body' || m === 'muzzle') { if (min(stroke(x, v, [-0.1, 0.24, -0.16, 0.04, -0.12, -0.14, -0.2, -0.34], 0.026), stroke(x, v, [-0.16, 0.04, -0.28, 0.1], 0.026), stroke(x, v, [-0.12, -0.14, -0.26, -0.12], 0.026), stroke(x, v, [-0.42, -0.36, -0.5, -0.5, -0.36, -0.54], 0.026)) < 0) return 'blue'; }
  if (m === 'right' && min(abs(hypot(x - 0.52, v - 0.2) - 0.34), abs(hypot(x - 0.14, v - 0.02) - 0.13)) < 0.022) return 'pale';
});

const nawamilk = face({ gold: '#f0c838', red: '#e8504c', blue: '#5c9ce0' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const h = hypot(x + 0.98, v - 0.5);
  if (h < 0.34) return h < 0.14 ? undefined : h < 0.2 ? 'blue' : h < 0.27 ? 'gold' : 'red';
  if (min(max(abs(ax - 0.76) * 2.4 + abs(v + 0.12), 0) - 0.13, abs(ax - 0.76) + abs(v + 0.12) * 2.4 - 0.13) < 0) return 'gold';
  if (x > 0.8 && v > 0.28 && abs(v - 0.46 - 0.4 * (x - 0.9)) < 0.05) return 'gold';
});
const nawarem = face({ ink: '#2f2d33', pink: '#ee90b4' }, (x, v, ax, m) => {
  if (m === 'body') {
    if (stroke(ax, v, [0.54, 0.38, 0.65, 0.44], 0.022) < 0 || stroke(ax, v, [0.5, 0.47, 0.59, 0.55], 0.022) < 0) return 'ink';
    if (min(line(x, v, 0.6, -0.1, 0.82, 0.1, 0.024), line(x, v, 0.6, 0.1, 0.82, -0.1, 0.024)) < 0) return 'pink';
  }
  if (m === 'shell' && ax < 0.17 && hypot(ax - 0.27, v + 0.48) > 0.2) return 'ink';
  if (m === 'rim' && v > 0.42) return 'ink';
});
const nawamictlan = face({ violet: '#7c58c0', pink: '#e494b4', gold: '#e8d050' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (hypot(ax - 0.34, v - 0.3) < 0.265 + 0.025 * cos(atan2(v - 0.3, ax - 0.34) * 10)) return 'violet';
  if (abs(hypot(ax - 0.76, v + 0.22) - 0.09) < 0.025 || disc(ax - 0.04, v - 0.48, 0.05, 0.05) < 0) return 'pink';
  if (stroke(ax, v, [0.24, 0.61, 0.42, 0.67], 0.024) < 0) return 'gold';
});

// The bare half of the whale: a sewn grin, and bone worn into dark cracks round the eye.
const anawaGrin = (x, v) => { const k = x * 8, t = abs(k - floor(k) - 0.5), w = v + 0.03; return x > 0.03 && x < 0.62 && (abs(w) < 0.026 || (t < 0.17 && abs(w) < 0.085)); };
const anawaCrack = (x, v) => { const h = hypot(x - 0.38, v - 0.3), t = atan2(v - 0.3, x - 0.38); return h > 0.27 && v > 0.12 && sin(t * 9 + 5 * sin(h * 11)) > 0.5; };
const anawahallow = face({ ink: '#2c2a30' }, (x, v, ax, m) => { if (x > 0.03 && (m === 'right' || m === 'mark') && (anawaGrin(x, v) || anawaCrack(x, v))) return 'ink'; });
const anawacontest = face({ ink: '#2f2b2f' }, (x, v, ax, m) => { if (x > 0.03 && (m === 'right' || m === 'mark') && (anawaGrin(x, v) || anawaCrack(x, v))) return 'ink'; });
const anawabw = face({ pale: '#dcdce0', ink: '#3a393e' }, (x, v, ax, m) => {
  if (m === 'pupil' && min(abs(x - 0.38 + v - 0.3), abs(x - 0.38 - v + 0.3)) < 0.034) return 'ink';
  if (m === 'right') { const t = atan2(v - 0.3, x - 0.38), h = hypot(x - 0.38, v - 0.3); if (v > 0.2 && abs(h - 0.35) < 0.035 && sin(t * 16) > 0) return 'pale'; if (x > 0.5 && v < 0.02 && sin((x * 0.7 - v) * 34) > 0.45) return 'pale'; }
  if (m === 'body' && abs(disc(x + 0.64, v + 0.08, 0.12, 0.18)) < 0.03) return 'ink';
});
const anawamiami = face({ orange: '#ee7434', ink: '#4c3c3c', white: '#f2f0ec', leaf: '#6cac3c' }, (x, v, ax, m) => {
  if (m === 'pupil' && min(abs(x - 0.38 + v - 0.3), abs(x - 0.38 - v + 0.3)) < 0.03) return 'white';
  if (m !== 'right') return;
  const h = hypot(x - 0.38, v - 0.3), t = atan2(v - 0.3, x - 0.38), e = 0.29 + 0.03 * cos(t * 9);
  if (h < e) return h > e - 0.035 ? 'ink' : 'orange';
  if (stroke(x, v, [0.12, 0.44, 0.14, 0.64, 0.26, 0.7, 0.3, 0.62], 0.022) < 0 || stroke(x, v, [0.66, 0.14, 0.7, -0.06, 0.58, -0.2], 0.022) < 0) return 'ink';
  if (disc(x - 0.72, v - 0.16, 0.05) < 0 || disc(x - 0.6, v + 0.08, 0.04) < 0) return 'orange';
  if (disc(x - 0.74, v + 0.1, 0.05, 0.07) < 0) return 'leaf';
});
const anawapride = face({ ink: '#302c30', ...auniStripes }, (x, v, ax, m) => { if (m === 'right') return auniStripe(v + 0.08 * x, 0.68, 0.23); if (m === 'body' && x < 0 && hypot(x + 0.38, v - 0.3) < 0.24 + 0.045 * cos(atan2(v - 0.3, x + 0.38) * 11)) return 'ink'; });

// The paint on Wojtek's face: panda patches, tiger stripes, the clown's diamonds, heavy eyebrows, leopard spots.
const wojtekpo = face({ ink: '#1f1c20' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const p = ax - 0.45, q = v - 0.06;
  if (hypot((p * 0.94 + q * 0.34) / 0.23, (q * 0.94 - p * 0.34) / 0.3) < 1) return 'ink';
});

const TIGER = [[0.12, 0.62, 0.2, 0.42], [0.3, 0.72, 0.36, 0.5], [0.62, 0.2, 0.86, 0.3], [0.64, 0.02, 0.88, 0.06], [0.62, -0.16, 0.86, -0.2], [0.58, -0.34, 0.8, -0.46], [0.62, 0.42, 0.82, 0.56], [0.24, 0.06, 0.34, -0.06]];
const wojtekrambear = face({ ink: '#241c1a', white: '#f4ece0' }, (x, v, ax, m) => {
  if (m === 'muzzle') return abs(v + 0.42 - 0.1 * floor(ax * 8)) < 0.018 && ax > 0.22 ? 'ink' : undefined;
  if (m !== 'body') return;
  for (const [a, b, c, d] of TIGER) if (line(ax, v, a, b, c, d, 0.04) < 0) return 'ink';
  if (disc(ax - 0.46, v - 0.38, 0.15, 0.08) < 0 || disc(ax - 0.48, v + 0.12, 0.17, 0.1) < 0 || (ax > 0.5 && v < -0.5)) return 'white';
});

const wojtekcomedian = face({ blue: '#2c7ca0', red: '#a4281c', dark: '#2c2a24' }, (x, v, ax, m) => {
  if (m === 'body' && max(abs(ax - 0.44) / 0.22 + abs(v - 0.07) / 0.38, 0) < 1) return 'blue';
  if ((m === 'muzzle' || m === 'body') && abs(v + 0.62 - 0.9 * (ax - 0.3) * (ax - 0.3) - 0.24 * ax) < 0.12 && ax < 0.82 && ax > 0.05) return 'red';
  if (m === 'body' && abs(v - 0.45 + 0.1 * ax) < 0.03 && ax > 0.26 && ax < 0.56) return 'dark';
});

const wojtekpink = face({ dark: '#4c2430', pale: '#f8c0cc' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (line(ax, v, 0.2, 0.26, 0.6, 0.4, 0.06) < 0) return 'dark';
  if (disc(ax, v, 0.62, 0.5) < 0) return 'pale';
});

const wojtekpuffs = face({ ink: '#2c1a1c' }, (x, v, ax, m) => {
  if (m !== 'body' || (ax < 0.26 && v < 0.3)) return;
  const i = floor(ax * 6), j = floor(v * 6), h = noise(i * 5.1, j * 3.3, 1, 6), g = noise(i * 2.7, j * 6.1, 2, 6);
  if (hypot(ax * 6 - i - 0.3 - 0.4 * h, v * 6 - j - 0.3 - 0.4 * g) < 0.26) return 'ink';
});

// Pink along the edge of the skull, where the skin has been drawn back.
const stitchespink = face({ pink: '#ee80bc' }, (x, v, ax, m) => (m === 'skull' && (x < -0.6 || x > 0.46 + 0.2 * v) ? 'pink' : undefined));

const MELLY_MOO = [-0.62, 0.62, 0.3, 0.14, 0.24, 0.62, 0.34, 0.16, 0.78, 0.2, 0.15, 0.3, -0.86, -0.16, 0.16, 0.26, 0.8, -0.72, 0.24, 0.24, -0.88, -0.85, 0.14, 0.2, -0.2, 0.88, 0.2, 0.08];
const mellymoo = face({ ink: '#1c1b1f' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const w = 0.05 * sin(x * 9) + 0.05 * sin(v * 11);
  for (let i = 0; i < MELLY_MOO.length; i += 4) if (disc(x - MELLY_MOO[i] + w, v - MELLY_MOO[i + 1] + w, MELLY_MOO[i + 2], MELLY_MOO[i + 3]) < 0) return 'ink';
}, -0.6);

const ramiheart = face({ pink: '#f6788e' }, (x, v, ax, m) => (m === 'body' && min(disc(ax - 0.075, v + 0.64, 0.085), poly(ax, v, [-0.1, -0.62, 0.15, -0.67, 0, -0.84, -0.1, -0.76])) < 0 ? 'pink' : undefined));

const MOOING_SPOTS = [0.02, 0.76, 0.17, 0.15, -0.86, 0.3, 0.12, 0.2, 0.84, 0.2, 0.14, 0.24, -0.62, -0.92, 0.26, 0.12, 0.56, -0.98, 0.2, 0.11, 0.86, -0.72, 0.1, 0.14, 0.7, 0.72, 0.2, 0.12];
const mooingspots = face({ ink: '#2a2a30' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  for (let i = 0; i < MOOING_SPOTS.length; i += 4) if (disc(x - MOOING_SPOTS[i] + 0.03 * sin(v * 14), v - MOOING_SPOTS[i + 1] + 0.03 * sin(x * 12), MOOING_SPOTS[i + 2], MOOING_SPOTS[i + 3]) < 0) return 'ink';
}, -0.7);
const mooingdaisy = face({ petal: '#dcf0f4', heart: '#f0dc3c' }, (x, v, ax, m) => {
  if (m !== 'body' || v > -0.7) return;
  for (const [a, b] of [[-0.52, -1.04], [0.54, -1.03]]) { const p = x - a, q = (v - b) * 1.5, r = hypot(p, q); if (r < 0.07) return 'heart'; if (r < 0.24 && abs(sin(atan2(q, p) * 4)) > 0.4) return 'petal'; }
});
const mooingtiffany = { paints: { pale: '#c4ece6' }, mark: (x, y, z, m) => {
  if (m !== 'body' || z > 0.5) return;
  const [u, w] = flat(x, y, z), p = abs(u) > 2 ? u : abs(u), q = w > 0 ? w : w + 9;
  if (min(disc(p, q - 0.36, 0.12, 0.06), disc(p - 0.36 + 0.4 * (q - 0.32), q - 0.34, 0.2, 0.07), disc(p - 0.26, q - 0.14, 0.15, 0.055), disc(p - 0.72, q - 0.2, 0.13, 0.06)) < 0) return 'pale';
} };
const mooingcaramel = { paints: { brown: '#a8642c' }, mark: (x, y, z, m) => (m === 'body' && (z < 0.16 + 0.05 * sin(x * 9) || (abs(x) > 0.8 && z < 0.9 + 0.1 * sin(y * 6) && z > 0.56)) ? 'brown' : undefined) };
const mooingpocket = face({ ink: '#1d1c20', white: '#f3f3f4', red: '#cc2030' }, (x, v, ax, m) => {
  if (m === 'body') {
    if (disc(ax - 0.38, v - 0.45, 0.2, 0.17) < 0) return 'white';
    if (v < -0.7) { const d = disc(x, v + 1.0, 0.5, 0.16); if (abs(d) < 0.02) return 'ink'; if (d < 0) return 'white'; }
  }
  if (m !== 'muzzle') return;
  if (disc(x, v - 0.1, 0.13, 0.11) < 0) return 'red';
  if (min(line(x, v, 0, 0.0, 0, -0.2, 0.03), line(ax, v, 0, -0.2, 0.13, -0.32, 0.03)) < 0) return 'ink';
  if (min(line(ax, v, 0.52, 0.06, 0.74, 0.14, 0.022), line(ax, v, 0.6, -0.12, 0.8, -0.12, 0.022), line(ax, v, 0.52, -0.32, 0.72, -0.4, 0.022)) < 0) return 'ink';
});

const dollyotis = face({ brown: '#5c342c', dot: '#e8a0b0', teal: '#7cc0c0' }, (x, v, ax, m, X, y, z) => {
  if (m === 'face') return poly(x, v, [0.02, 0.7, 0.1, 0.32, 0.02, 0.14, 0.16, 0.16, 0.6, 0.14, 0.62, -0.2, 0.8, -0.2, 0.8, 0.7]) < 0 ? 'brown' : undefined;
  if (m !== 'body') return;
  if (v < -0.62 + 0.08 * sin(x * 14) && N(y, z) > 0) return 'dot';
  const [u, w] = flat(x, y, z), i = round(u / 0.34), j = round(w / 0.34), r = hypot(u - i * 0.34, w - j * 0.34);
  if (r < 0.09) return (i + j) & 1 ? 'dot' : 'teal';
}, -9);
const dollysamhain = face({ ink: '#231d24', web: '#e8d4ec' }, (x, v, ax, m, X, y, z) => {
  if (m === 'face') {
    if (poly(ax, v, [-0.1, 0.62, 0.05, 0.56, 0.16, 0.6, 0.34, 0.48, 0.42, 0.3, 0.28, 0.36, 0.2, 0.28, 0.1, 0.36, -0.1, 0.24]) < 0) return 'ink';
    const r = hypot(x, v + 1.12); if (v < -0.62 && (abs(r - 0.3) < 0.022 || abs(r - 0.42) < 0.022 || abs(sin(atan2(x, v + 1.12) * 4)) < 0.12)) return 'web';
    return;
  }
  if (m !== 'body') return;
  const [u, w] = flat(x, y, z), i = floor(u / 0.44), j = floor(w / 0.44), p = u - i * 0.44 - 0.22, q = w - j * 0.44 - 0.22;
  if ((i + 2 * j) % 3 !== 0 && disc(p + 0.3 * q, q, 0.09, 0.17) < 0) return 'ink';
}, -9);
const dollymilli = face({ dark: '#50505e', pale: '#ecd4dc' }, (x, v, ax, m, X, y, z) => {
  if (m === 'face') {
    if (min(line(ax, v, 0, 0.64, 0, 0.36, 0.035), line(ax, v, 0.16, 0.6, 0.12, 0.34, 0.035), line(ax, v, 0.34, 0.5, 0.26, 0.28, 0.035)) < 0) return 'dark';
    if (min(line(ax, v, 0.74, -0.18, 0.56, -0.36, 0.03), line(ax, v, 0.68, -0.42, 0.48, -0.5, 0.03), line(ax, v, 0.56, -0.64, 0.42, -0.62, 0.03)) < 0) return 'dark';
    return;
  }
  if (m !== 'body') return;
  const [u, w] = flat(x, y, z), i = round(u / 0.42), j = round(w / 0.42), r = hypot(u - i * 0.42, w - j * 0.42);
  if ((i + j) & 1 ? abs(r - 0.1) < 0.032 : r < 0.045) return 'pale';
}, -9);
const dollycreep = face({ thread: '#243c30', brain: '#f46cac', dark: '#48305c' }, (x, v, ax, m, X, y, z) => {
  if (m === 'face') {
    if (disc(x - 0.36, v - 0.46, 0.24, 0.17) < 0) return 'brain';
    for (const [a, b, c, d] of [[-0.62, 0.22, -0.16, 0.56], [-0.7, -0.44, -0.4, -0.66]]) {
      if (line(x, v, a, b, c, d, 0.022) < 0) return 'thread';
      const l = hypot(c - a, d - b), t = ((x - a) * (c - a) + (v - b) * (d - b)) / l, h = ((x - a) * (d - b) - (v - b) * (c - a)) / l;
      if (t > 0 && t < l && abs(h) < 0.075 && abs(t - round(t / 0.13) * 0.13) < 0.02) return 'thread';
    }
    if (disc(ax - 0.36, v + 0.06, 0.32, 0.26) < 0 && v > -0.1) return 'dark';
  }
}, -9);
const dollydreamy = face({ cream: '#f6e4ec', pink: '#ee4c8c' }, (x, v, ax, m, X, y, z) => {
  if (m === 'body' && noise(x * 2.4, y * 2.4, z * 2.4, 21) > 0.56) return 'cream';
  if (m === 'trim' && ax > 0.6 && v < 0.3 && v > -0.4) return 'pink';
}, -9);

const LEO_BOW = ['yellow', 'yellow', 'green', 'teal', 'green', 'blue', 'navy', 'violet', 'violet', 'red', 'red', 'red', 'orange', 'orange'];
const leorainbow = face({ yellow: '#f8d038', green: '#3c9c5c', teal: '#2c8478', blue: '#3c74c0', navy: '#3c60b8', violet: '#9c7cd0', red: '#e04858', orange: '#f49a3c' }, (x, v, ax, m) => {
  if (m === 'mane') { const a = round((atan2(x, v + 0.03) / (2 * PI)) * 14); return LEO_BOW[(a + 14) % 14]; }
  if (m === 'face' && disc(ax - 0.64, v + 0.24, 0.06, 0.035) < 0) return 'red';
}, -9);
const leocarbon = face({ ink: '#34363c', amber: '#f8842a' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (min(disc(ax - 0.62, v + 0.24, 0.035), disc(ax - 0.7, v + 0.3, 0.035), disc(ax - 0.61, v + 0.35, 0.035)) < 0) return 'ink';
  if (poly(ax, v, [0.24, -0.4, 0.42, -0.34, 0.35, -0.56]) < 0) return 'amber';
});

const nezukeypika = face({ red: '#dc3428', pale: '#dcdad4' }, (x, v, ax, m) => (m === 'face' && disc(ax - 0.62, v + 0.14, 0.09) < 0 ? 'red' : m === 'eye' && disc(ax - 0.41, v - 0.2, 0.065) < 0 ? 'pale' : undefined));

const zeroStarShape = (x, w, r) => { const a = atan2(x, w), s = (2 * PI) / 5, b = abs(a - s * round(a / s)), h = hypot(x, w); return h * cos(b) + h * sin(b) * 1.35 - r; };

// --- Zero: locks in several colors, prints on the shirt ---
/** Which lock of hair: 0 in the middle, then the next on the left, the next on the right, and so on. */
const zeroLock = (y, z, x) => { const i = round((atan2(x, N(y, z) + 0.4) + 0.06) / (PI / 10)); return i < 0 ? -2 * i - 1 : 2 * i; };
const zeroHair = (paints, locks, print, mouth) => ({ paints, mark(x, y, z, m) { return m === 'hair' ? locks[zeroLock(y, z, x) % locks.length] : m === 'body' && N(y, z) > 0.3 && print ? print(x, V(y, z) + 0.33, abs(x)) : m === 'skin' && N(y, z) > 0.4 && mouth ? mouth(x, V(y, z) + 0.12, abs(x)) : undefined; } });
const zerostar = face({ gold: '#f8d024' }, (x, v, ax, m) => (m === 'body' && zeroStarShape(x, v + 0.34, 0.12) < 0 ? 'gold' : undefined), 0.3);
const zerobadminton = zeroHair({ navy: '#2048a4', blue: '#1c7cd0', teal: '#3cc0c4', gold: '#f4dc24' }, ['gold', 'teal', 'teal', 'navy', 'blue', 'blue', 'navy', 'navy', 'blue', 'blue', 'teal', 'navy', 'navy'],
  (x, w, ax) => (min(disc(x, w + 0.12, 0.08, 0.05), line(ax, w, 0.04, 0.0, 0.05, 0.1, 0.022), line(ax, w, 0.12, -0.03, 0.17, 0.05, 0.022)) < 0 ? 'gold' : undefined));
const zeromictlan = zeroHair({ red: '#d8283c', gold: '#f0b42c', orange: '#f07c1c', teal: '#3c9c94', purple: '#7c4cac', white: '#f0ece8' }, ['teal', 'orange', 'purple', 'red', 'red', 'gold', 'gold', 'purple', 'orange', 'red', 'teal', 'gold', 'purple'],
  (x, w, ax) => (min(line(ax, w, 0.02, -0.2, 0.3, 0.2, 0.04), line(ax, w, 0.4, -0.2, 0.52, 0.2, 0.03)) < 0 ? 'white' : undefined), (x, w, ax) => (min(line(x, w, -0.1, 0.0, 0.1, 0.2, 0.032), line(x, w, -0.1, 0.2, 0.1, 0.0, 0.032)) < 0 ? 'white' : undefined));
const zerotaro = zeroHair({ purple: '#7c50b4', teal: '#2c9c8c', dot: '#38b8a4' }, ['purple', 'teal', 'teal', 'purple', 'purple'],
  (x, w, ax) => (disc(ax - 0.1, w, 0.075) < 0 ? 'dot' : undefined));

// --- Tina: prints on the cap ---
const tinanike = face({ ink: '#4c505c' }, (x, v, ax, m) => (m === 'crown' && poly(x - 0.12, v - 0.76, [-0.3, 0.0, -0.22, -0.12, -0.1, -0.1, 0.34, 0.12, -0.08, -0.02, -0.18, -0.03]) < 0 ? 'ink' : undefined));
const tinaseika = face({ ink: '#2c2e36' }, (x, v, ax, m) => { const p = x - 0.3, q = v - 0.72, t = max(abs(p) * 0.866 + q * 0.5, -q); return m === 'crown' && abs(t - 0.09) < 0.03 ? 'ink' : undefined; });
const tinabadminton = face({ ink: '#2050a0', gold: '#f0e040' }, (x, v, ax, m) => {
  const p = x - 0.12, a = abs(p), q = v - 0.72;
  if (m === 'crown' && min(disc(p, q + 0.1, 0.13, 0.09), line(a, q, 0.05, 0.05, 0.06, 0.17, 0.03), line(a, q, 0.16, 0.0, 0.22, 0.09, 0.03)) < 0) return 'ink';
  if (m === 'scarf' && hypot(x * 8 - round(x * 8), v * 8 - round(v * 8)) < 0.26) return 'gold';
});
const tinablink = face({ pink: '#f8b0c4', black: '#2e282e' }, (x, v, ax, m) => (m === 'crown' || m === 'left' ? ((floor((x + 3) * 5.5) + floor((v + 3) * 5.5)) & 1 ? 'pink' : 'black') : undefined));

// --- BUNN: what is on the screen, in screen coordinates ---
const bunnScreen = (paints, draw) => ({ paints, mark(x, y, z, m) { const w = y * 0.98 + (z - 1.0) * 0.2 + 0.16; return draw(x, w, abs(x), m, z); } });
const bunncrane = bunnScreen({ paper: '#f2eee8' }, (x, w, ax, m) => (m === 'screen' && (poly(x + 0.12, w - 0.02, [-0.36, 0.1, -0.22, 0.08, -0.14, -0.16, 0.14, -0.16, 0.34, 0.14, 0.14, 0.06, 0.1, 0.32, -0.02, 0.1, -0.12, 0.24, -0.14, 0.02, -0.22, 0.14])) < 0.01 ? 'paper' : undefined));
const bunntiger = bunnScreen({ ink: '#2c2220', white: '#f8f0e4', iris: '#4c3420', blush: '#f48c28' }, (x, w, ax, m, z) => {
  if (m === 'ear' && z > 1.36) return 'ink';
  if (m === 'body' && z > 0.45 && z < 0.95 && ax > 0.8 && abs(((w * 7) % 1 + 1) % 1 - 0.5) < 0.2 && w > 0.1) return 'ink';
  if (m === 'rim' && poly(x, w - 0.68, [-0.16, 0.1, -0.06, 0.02, 0, -0.1, 0.06, 0.02, 0.16, 0.1, 0, 0.06]) < 0.015) return 'ink';
  if (m !== 'screen') return;
  const e = disc(ax - 0.36, w + 0.02, 0.17, 0.155);
  if (e < 0 && w < 0.07 + 0.16 * (ax - 0.36)) return disc(ax - 0.36, w, 0.11, 0.12) < 0 ? 'iris' : 'white';
  if (abs(w - 0.08 - 0.16 * (ax - 0.36)) < 0.03 && ax > 0.17 && ax < 0.54) return 'ink';
  if (disc(ax - 0.13, w - 0.2, 0.09, 0.05) < 0) return 'ink';
  if (min(disc(x, w + 0.09, 0.07, 0.04), line(ax, w, 0, -0.12, 0.09, -0.24, 0.022), line(x, w, 0, -0.1, 0, -0.18, 0.02)) < 0) return 'ink';
  if (disc(ax - 0.46, w + 0.24, 0.1, 0.07) < 0) return 'blush';
});
const bunngengar = bunnScreen({ red: '#f07868', ink: '#241420', tooth: '#f4ead8' }, (x, w, ax, m) => {
  if (m !== 'screen') return;
  const lid = w - 0.2 - 0.45 * (ax - 0.3), e = max(disc(ax - 0.32, w - 0.14, 0.18, 0.14), lid);
  if (e < 0) return disc(ax - 0.29, w - 0.13, 0.045, 0.06) < 0 ? 'ink' : 'red';
  const g = max(abs(w + 0.17 - 0.5 * x * x) - 0.11 + 0.12 * x * x, ax - 0.5);
  if (g < 0) return abs((((x + 5) * 6.5) % 1) - 0.5) < 0.09 ? 'ink' : 'tooth';
  if (g < 0.03) return 'ink';
});
const bunnbouquet = bunnScreen({ petal: '#fce4d8', heart: '#fff6ee', seam: '#dc8478' }, (x, w, ax, m) => {
  if (m !== 'screen') return;
  const a = atan2(x, w), r = hypot(x, w), s = PI / 4, i = round(a / s), b = a - s * i, p = r * cos(b), q = abs(r * sin(b));
  if (r < 0.06) return 'heart';
  if (disc(q, p - (i & 1 ? 0.18 : 0.24), i & 1 ? 0.045 : 0.075, i & 1 ? 0.08 : 0.15) < 0) return i & 1 ? 'heart' : 'petal';
  const h = 11, u = x * h + (floor(w * h) & 1) * 0.5; if (hypot(u - floor(u) - 0.5, w * h - floor(w * h) - 0.5) > 0.46) return 'seam';
});
const bunnmonster = bunnScreen({ white: '#f6f4f0', ink: '#1a181d', mouth: '#4ca4e4', deep: '#0c2458' }, (x, w, ax, m) => {
  if (m !== 'screen') return;
  if (min(disc(x + 0.14, w - 0.2, 0.17, 0.17), disc(x - 0.18, w - 0.16, 0.18, 0.18)) < 0) return min(disc(x + 0.12, w - 0.17, 0.055), disc(x - 0.14, w - 0.2, 0.055)) < 0 ? 'ink' : 'white';
  if (max(disc(x, w + 0.08, 0.3, 0.26), w + 0.1) < 0) return disc(x, w + 0.3, 0.16, 0.08) < 0 ? 'mouth' : 'deep';
  if (abs(sin(x * 11 + 3 * sin(w * 7)) + 0.3 * sin(w * 20)) < 0.16) return 'deep';
});

// --- Oreo: a different color on each side ---
const oreoharley = { paints: { red: '#a01c4c', blue: '#1c40a0', rose: { c: '#c88ca0', flake: '#f4e4ec', density: 0.5 }, sky: { c: '#6c9cd0', flake: '#e4f0fc', density: 0.5 } }, mark(x, y, z, m) { return m === 'goggle' || m === 'patch' ? (x < 0 ? 'red' : 'blue') : m === 'lens' ? (x < 0 ? 'rose' : 'sky') : undefined; } };

// --- Catnap: eyes and bedding ---
const catnapEye = (x, v) => [x - (x > 0 ? 0.38 : -0.38), v - 0.4];
const catnapblack = face({ ink: '#1d1a1c', shine: '#f8f4ec' }, (x, v, ax, m) => { if (m !== 'eye' && m !== 'pupil') return; const [p, q] = catnapEye(x, v); return min(disc(p, q - 0.07, 0.035), disc(p + 0.05, q - 0.02, 0.025)) < 0 ? 'shine' : undefined; });
const catnapiota = face({ red: '#b8282a', dot: '#f4e8e4', teal: '#48ccb4', ink: '#22403c' }, (x, v, ax, m) => {
  if (m === 'body' && v > 0.78 - 0.25 * (ax - 0.5)) return ax > 0.3 ? 'red' : undefined;
  if (m === 'cuff' || m === 'blanket') { const r = floor(v * 4.4), u = x * 3.4 + (r & 1) * 0.5; return hypot(u - round(u), v * 4.4 - r - 0.5) < 0.2 ? 'dot' : undefined; }
  if (m === 'pupil') { const [p, q] = catnapEye(x, v); return disc(p, q, 0.035, 0.09) < 0 ? 'ink' : 'teal'; }
});
const catnapexcite = face({ stripe: '#54565e', brown: '#8c5c38', ink: '#2a2624' }, (x, v, ax, m) => {
  if (m === 'body' && (line(ax, v, 0, 0.72, 0, 0.98, 0.035) < 0 || line(ax, v, 0.13, 0.76, 0.14, 0.96, 0.03) < 0 || line(ax, v, 0.68, 0.25, 0.86, 0.27, 0.03) < 0 || line(ax, v, 0.68, 0.15, 0.84, 0.13, 0.03) < 0)) return 'stripe';
  if (m === 'body' && max(abs(hypot(ax - 0.075, v - 0.14) - 0.075) - 0.024, v - 0.14) < 0) return 'ink';
});
const catnapdepresso = face({ lid: '#4c98dc', ink: '#241f2c', stripe: '#4c34a0', iris: '#a8a0d0' }, (x, v, ax, m) => {
  if (m === 'body' && line(ax, v, 0, 0.74, 0.03, 0.98, 0.06) < 0) return 'stripe';
  if (m === 'body' && line(x, v, -0.02, 0.09, 0.1, 0.11, 0.025) < 0) return 'ink';
  if (m !== 'eye' && m !== 'pupil') return;
  const p = ax - 0.38, q = v - 0.4 - 0.18 * p;
  return q > 0.075 ? 'lid' : q > 0.02 ? 'ink' : disc(p + 0.03, q + 0.03, 0.05) < 0 ? 'ink' : disc(p + 0.03, q + 0.03, 0.1, 0.1) < 0 ? 'iris' : 'white';
});
const catnapjiji = face({ white: '#f6f3ee', ink: '#1a181c' }, (x, v, ax, m) => (m === 'pupil' ? (disc(ax - 0.34, v - 0.39, 0.05, 0.085) < 0 ? 'ink' : 'white') : undefined));

// --- Ki: painted eyes, clothes and marks ---
const KIC = cos(0.55), KIS = sin(0.55), kiV = (y, z) => y * KIC + (z - 0.6) * KIS;
const kiEye = (x, v) => [x - (x > 0 ? 0.32 : -0.32), v - 0.38];
const kiSide = (x, y, z) => abs(x) > 0.7 && (z - 0.6) * KIC - y * KIS < 0.3;
const kiHeart = (p, q, r) => min(disc(abs(p) - r * 0.45, q - r * 0.2, r * 0.55), poly(abs(p), q, [0, r * 0.3, r * 0.95, r * 0.1, 0, -r]));
const kicupid = { paints: { red: '#e42a28', pink: '#f42c94', white: '#fbeef4', lash: '#4c2c44' }, mark(x, y, z, m) {
  const v = kiV(y, z), ax = abs(x), [p, q] = kiEye(x, v);
  if (kiSide(x, y, z)) { const u = y - 0.1, w = z - 0.88; return m === 'body' && x > 0 && min(disc(u, w - 0.06, 0.2, 0.08), disc(u - 0.04, w + 0.05, 0.15, 0.06), disc(u - 0.07, w + 0.14, 0.1, 0.05)) < 0 ? 'white' : undefined; }
  if (y > 0.4) return;
  if (m === 'eye' || m === 'pupil') return kiHeart(p, q, 0.12) < 0 ? 'red' : undefined;
  if (m === 'mask' && disc(ax - 0.56, v + 0.34, 0.09) < 0) return 'pink';
  if (m === 'belly' && z > 0.5) return 'pink';
  if (m === 'belly' && min(kiHeart(x, z - 0.27, 0.18), line(x, z, -0.42, 0.16, 0.42, 0.34, 0.025), line(x, z, 0.42, 0.34, 0.33, 0.38, 0.025), line(x, z, 0.42, 0.34, 0.35, 0.24, 0.025)) < 0) return 'red';
} };
const kipadfoot = { paints: { olive: '#a09c30', dark: '#5c5c20', purple: '#6c2c7c', white: '#f0ece4', gem: '#f0502c', shine: '#f8f6f0' }, mark(x, y, z, m) {
  const v = kiV(y, z), ax = abs(x), [p, q] = kiEye(x, v);
  if (m === 'pupil') return disc(p + 0.04, q - 0.06, 0.035) < 0 ? 'shine' : undefined;
  if (m === 'belly') { if (min(line(ax, z, 0, 0.14, 0.3, 0.28, 0.03), line(ax, z, 0.3, 0.28, 0.4, 0.24, 0.03)) < 0) return 'white'; if (disc(x, z - 0.24, 0.07, 0.09) < 0) return 'gem'; if (ax > 0.42) return 'olive'; if (z > 0.42 - 0.3 * (0.4 - ax)) return 'purple'; }
  if (m === 'sleeve') { const u = kiSide(x, y, z) ? y : x; return abs((((u + 0.4 * (z - 0.8) * u + 4) * 3.2) % 1) - 0.5) < 0.16 ? 'dark' : 'olive'; }
} };
const kikrypto = { paints: { red: '#a4302c', gold: '#ecb824', logo: '#dc3c24', ink: '#26222a', shine: '#f8f6f4' }, mark(x, y, z, m) {
  const v = kiV(y, z), ax = abs(x), [p, q] = kiEye(x, v);
  if (m === 'sleeve' && y > -0.5) return 'red';
  if (m === 'pupil') return min(disc(p + 0.04, q - 0.05, 0.05), disc(p - 0.05, q + 0.05, 0.03)) < 0 ? 'shine' : undefined;
  if (m === 'body' && y < 0.4 && min(line(ax, v, 0.12, 0.65, 0.22, 0.73, 0.028), line(ax, v, 0.22, 0.73, 0.44, 0.71, 0.028)) < 0) return 'ink';
  if (m === 'belly') { const w = z - 0.32, s = poly(ax, w, [0, 0.2, 0.36, 0.2, 0.5, 0.06, 0, -0.27]); if (s < 0) return s > -0.05 || min(line(x, w, 0.2, 0.08, -0.12, 0.09, 0.028), line(x, w, -0.14, 0.07, 0.12, -0.03, 0.032), line(x, w, 0.12, -0.05, -0.08, -0.09, 0.028)) < 0 ? 'logo' : 'gold'; }
} };
const kicarbon = { paints: { orange: '#f47c1c', navy: '#2f3e60', ink: '#2c2f3a' }, mark(x, y, z, m) {
  const v = kiV(y, z), ax = abs(x), [p, q] = kiEye(x, v);
  if (kiSide(x, y, z)) return (m === 'body' || m === 'sleeve') && y > -0.5 && max(abs(y - 0.08) - 0.5, abs(z - 0.62) - 0.34) < 0 ? (max(abs(abs(y - 0.08) - 0.1) - 0.05, abs(abs(z - 0.7) - 0.1) - 0.07) < 0 ? 'orange' : 'navy') : undefined;
  if (m === 'eye' || m === 'pupil') return hypot(p, q) < 0.14 && min(abs(p - q), abs(p + q)) < 0.045 ? 'orange' : undefined;
  if (m === 'mask' && min(disc(ax - 0.24, v + 0.02, 0.03), disc(ax - 0.2, v + 0.14, 0.03), disc(ax - 0.31, v + 0.1, 0.03)) < 0) return 'ink';
  if (m === 'inner' && abs(((v * 9) % 1) - 0.5) < 0.2) return 'orange';
} };
const kishiba = { paints: { fur: '#e08838', ink: '#2a2220', white: '#f6f2ee', pink: '#ec8898', red: '#a82c26' }, mark(x, y, z, m) {
  const v = kiV(y, z), ax = abs(x), [p, q] = kiEye(x, v);
  if ((m === 'body' || m === 'sleeve' || m === 'belly') && abs(z - 0.55) < 0.05) return 'red';
  if (kiSide(x, y, z)) return;
  if (m === 'eye' || m === 'pupil') return abs(q + 0.02 + 1.6 * p * p) < 0.028 ? 'ink' : undefined;
  if (m === 'body' && disc(ax - 0.2, v - 0.68, 0.08, 0.06) < 0) return 'white';
  if (m === 'mask' && disc(ax - 0.56, v + 0.34, 0.09) < 0) return 'pink';
  if (m === 'belly') return ax > 0.48 ? 'fur' : undefined;
} };

// --- PrimeCaps: Nuther Skull ---
const NUC = cos(1), NUS = sin(1);
const nutherface = (paints, draw) => ({ paints, mark(x, y, z, m) { return (z - 0.6) * NUC - y * NUS > 0.05 ? draw(x, y * NUC + (z - 0.6) * NUS, abs(x), m) : undefined; } });
const nuthercalaca = nutherface({ yellow: '#f0d020', red: '#e82c50', blue: '#2894cc', black: '#1b191c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const p = (ax - 0.42) * 0.99 - (v - 0.13) * 0.12, q = (v - 0.13) * 0.99 + (ax - 0.42) * 0.12;
  if (abs(disc(p, q, 0.4, 0.34)) < 0.06) return 'yellow';
  if (min(abs(line(ax, v, 0, 0.0, 0.18, -0.36, 0.05)) - 0.035, line(ax, v, 0, -0.45, 0.14, -0.43, 0.03)) < 0) return 'yellow';
  if (line(x, v, 0, 0.56, 0, 1.0, 0.055) < 0 || stroke(ax, v, [0.2, 0.92, 0.5, 0.78], 0.05) < 0) return 'blue';
  if (stroke(ax, v, [0.56, 0.9, 0.72, 0.66], 0.055) < 0 || disc(ax - 0.76, v + 0.16, 0.12, 0.05) < 0) return 'red';
  if (stroke(ax, v, [0.72, 0.92, 0.86, 0.6], 0.04) < 0 || disc(ax - 0.14, v + 0.98, 0.03, 0.07) < 0) return 'yellow';
  if (abs(v - 0.47 - 0.1 * ax) < 0.028 && ax < 0.62) { const i = round(ax / 0.13); if (abs(ax - i * 0.13) < 0.03) return ['red', 'blue', 'red', 'black', 'blue'][i % 5]; }
  if (min(disc(ax - 0.2, v - 0.66, 0.07, 0.03), disc(ax - 0.36, v + 0.24, 0.04, 0.025), disc(ax - 0.5, v + 0.98, 0.05, 0.035), disc(ax - 0.84, v + 0.7, 0.04, 0.07)) < 0) return 'black';
});

const nuthergaze = nutherface({ red: '#e03024' }, (x, v, ax, m) => { if (m === 'body' && min(rect(x, v - 0.64, 0.09, 0.24, 0.05), rect(x, v - 0.64, 0.24, 0.08, 0.05)) < 0) return 'red'; });

const nutherclown = {
  paints: { green: '#5c9424', red: '#d42420', blue: '#2c9cc0', dot: '#1c1c20', lip: '#cc2020' },
  mark(x, y, z, m) {
    const v = y * NUC + (z - 0.6) * NUS, n = (z - 0.6) * NUC - y * NUS, ax = abs(x);
    if (m === 'body' && (n < 0.06 && (ax > 0.7 || y > 0.5))) return 'green';
    if (n < 0) return;
    if (m === 'eye') return hypot(ax - 0.42, v - 0.13) < 0.06 ? 'dot' : undefined;
    if (m !== 'body') return;
    if (poly(ax, v, [0.28, 0.38, 0.44, 0.78, 0.62, 0.38]) < 0 || disc(ax - 0.46, v + 0.24, 0.17, 0.08) < 0) return 'blue';
    if (disc(x, v + 0.14, 0.2, 0.28) < 0 && v < 0.06) return 'red';
    if (disc(x, v + 0.76, 0.8, 0.34) < 0 && disc(x, v + 0.36, 0.7, 0.16) > 0) return 'lip';
    if (min(disc(x + 0.42, v - 0.8, 0.3, 0.13), disc(x - 0.5, v - 0.78, 0.2, 0.08)) < 0) return 'red';
  },
};

// --- LazyCaps: Grimm ---
const GRIMM_DOTS = [-0.84, 0.5, -0.76, 0.74, -0.54, 0.84, -0.26, 0.86, 0.02, 0.8, 0.3, 0.92, 0.6, 0.96, 0.84, 0.82, 0.92, 0.56, -0.86, 0.1, -0.7, -0.1, -0.44, -0.18, -0.18, -0.1, 0.5, -0.08, 0.8, 0.04];
const grimmhandsome = face({ red: '#c4442c', white: '#f2f0ec', yellow: '#d8b834' }, (x, v, ax, m) => {
  if (m === 'socket' || m === 'nose' || m === 'patch') return;
  for (let i = 0; i < GRIMM_DOTS.length; i += 2) if (disc(x - GRIMM_DOTS[i], v - GRIMM_DOTS[i + 1], i > 0 && i < 14 ? 0.1 : 0.06, i > 0 && i < 14 ? 0.07 : 0.05) < 0) return 'red';
  const lip = v + 0.42 - 0.08 * x - 0.1 * x * x;
  if (ax > 0.06 && ax < 0.92 && abs(lip - 0.07 + 0.02 * sin(x * 9)) < 0.07 * (1.1 - 0.5 * ax)) return 'white';
  if (disc(((x + 9) % 0.18) - 0.09, lip + 0.2, 0.055, 0.075) < 0) return 'yellow';
});

const grimmdiablo = face({ black: '#26262a' }, (x, v, ax, m) => {
  if (m === 'socket' || m === 'nose') return;
  const lip = v + 0.42 - 0.08 * x - 0.1 * x * x;
  if (stroke(x, v, [-0.78, 0.68, -0.46, 0.74, -0.2, 0.62], 0.09) < 0 || stroke(x, v, [0.16, 0.74, 0.44, 0.9, 0.74, 0.9], 0.09) < 0) return 'black';
  if (ax > 0.16 && ax < 0.9 && abs(lip - 0.07) < 0.075) return 'black';
  if (poly(x - 0.02, v, [-0.11, -0.54, 0.11, -0.52, 0, -0.76]) < 0) return 'black';
});

const grimmfreezer = { paints: { frost: '#e8eef6' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), e = 0.05 * noise(x * 6, y * 6, z * 6, 5);
  if (m === 'body' && (v > 0.62 - e || (n > 0 && v > 0.1 && abs(x) < 0.14 + e))) return 'frost';
  if (m === 'jaw' && n > 0 && disc(x, v + 0.76, 0.8 + e, 0.2 + e) < 0) return 'frost';
} };

// --- Unknown Keycaps: Stoner ---
const stonerhellboi = { paints: { dark: '#7c141c' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 1.1) return;
  const ax = abs(x);
  if (min(disc(ax - 0.4 + 0.3 * (y - 0.44), y - 0.44, 0.1, 0.17), stroke(ax, y, [0.16, -0.1, 0.42, 0.04], 0.035), rect(x, y - 0.24, 0.03, 0.17), rect(x, y - 0.2, 0.1, 0.03)) < 0) return 'dark';
} };

const stonerfrank = { paints: { green: '#84c430', dark: '#3c4a34', spot: '#5c8c2c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (x > 0.7 && hypot(y - 0.1, z - 0.7) < 0.13) return 'green';
  if (z < 1.12 && y > -0.7) return;
  if (y > 0.5 + 0.1 * sin(x * 11)) return;
  const u = x - 0.16 * round(x / 0.16), t = 0.02 * sin(x * 9);
  if (abs(x) < 0.56 && min(abs(y - 0.28 - t) - 0.03, max(abs(u) - 0.025, abs(y - 0.28 - t) - 0.11)) < 0) return 'dark';
  if (min(disc(x + 0.4, y + 0.02, 0.11, 0.07), hypot(x - 0.36, y + 0.1) - 0.05, hypot(x - 0.52, y + 0.04) - 0.06) < 0) return 'spot';
  return 'green';
} };

const stonerdead = { paints: { pale: '#ecece4' }, mark: (x, y, z, m) => (m === 'body' && z > 1.1 && write([['DEAD', -0.52, 0.32, 0.17, 0.17, 0.02]])(x, y) ? 'pale' : undefined) };

const stonernofeez = { paints: { white: '#f4f0f6' }, mark: (x, y, z, m) => (m === 'body' && z > 1.1 && rect(abs(x) - 0.36, y - 0.2, 0.05, 0.19, 0.04) < 0 ? 'white' : undefined) };

// Wormhog: Cavity Filling's red patch from eye to snout, Oni 1's black smudge round it.
const wormhogpatch = face({ red: '#ea3c26' }, (x, v, ax, m) => { if (m === 'body' && min(disc(x, v + 0.04, 0.44, 0.42), line(x, v, 0, 0.1, 0, 0.6, 0.16)) < 0) return 'red'; });
const wormhogsmudge = face({ soot: '#2a2428' }, (x, v, ax, m) => { if (m === 'body' && disc(x, v + 0.02, 0.46, 0.38) < 0.22 * (noise(x * 6, v * 6, 1, 5) - 0.5)) return 'soot'; });

// Ari: the wink of light in OG's eyes, Starpaw's darker right eye, Cafe's dipped claws.
const ariwink = face({ shine: '#fbfaf6' }, (x, v, ax, m) => { if (m === 'eye' && disc(x - (x > 0 ? 0.48 : -0.32), v - 0.24, 0.085) < 0) return 'shine'; });
const aripair = face({ rose: '#f28c98' }, (x, v, ax, m) => { if (m === 'eye' && x > 0) return 'rose'; });
const ariclaw = face({ milk: '#f8f4ec' }, (x, v, ax, m) => { if (m === 'claw' && v < -0.46) return 'milk'; });

// Toadster: Toadtoro's bib with three marks, Skyfade's camouflage, Roadkill's crossed eyes and open belly.

const toadstertoroMark = (x, v) => max(disc(x, v, 0.15, 0.13), -0.05 - v + 0.05 * cos(x * 26));
const toadstertoro = { paints: { bib: '#ece0c8', mark: '#3c3834' }, mark(x, y, z, m) {
  if ((m !== 'body' && m !== 'belly') || y > -0.4 || z > 0.95) return;
  if (min(toadstertoroMark(x, z - 0.72), toadstertoroMark(abs(x) - 0.29, z - 0.48)) < 0) return 'mark';
  if (disc(x, z - 0.42, 0.56, 0.52) < 0) return 'bib';
} };
const toadstercamo = { paints: { deep: '#3464cc', mid: '#5c90e8' }, mark(x, y, z, m) { if (m === 'eye' || m === 'pupil' || m === 'mouth') return; const a = noise(x * 2.6, y * 2.6, z * 2.6, 21); if (a > 0.62) return 'deep'; if (a < 0.34) return 'mid'; } };
const toadsterwound = {
  paints: { cross: '#1c1a1c', blood: '#9c1c20', flesh: '#c8a868', scab: '#22241c' },
  mark(x, y, z, m) {
    const v = V(y, z), n = N(y, z), ax = abs(x);
    if (m === 'eye' || m === 'pupil') { const u = ax - 0.41, w = v - 0.27; return n > 0.6 && min(line(u, w, -0.08, -0.08, 0.08, 0.08, 0.032), line(u, w, -0.08, 0.08, 0.08, -0.08, 0.032)) < 0 ? 'cross' : undefined; }
    if (m === 'mouth') return ax < 0.5 ? 'blood' : undefined;
    if (y < -0.4 && z < 0.98) {
      const r = disc(x - 0.04, z - 0.42, 0.42, 0.28) - 0.06 * noise(x * 9, z * 9, 1, 8);
      if (r < -0.14) return 'flesh';
      if (r < 0) return 'blood';
      if (ax < 0.5 && z > 0.9 - 0.26 * max(0, sin(x * 17 + 1)) * noise(floor(x * 5.4), 1, 1, 4) * 2) return 'blood';
      if (noise(x * 9, v * 9, 3, 12) > 0.8) return 'blood';
    }
    if (n < 0.3 && noise(x * 4, y * 4, z * 4, 31) > 0.66) return 'scab';
  },
};

// Brox: Serik's painted triangle, Assimov's orange stripes, the dark patches round Deadpool's eyes.
const broxmark = face({ chalk: '#f2f0ea' }, (x, v, ax, m) => { if (m === 'body' && abs(max(ax * 0.86 + (v - 0.66) * 0.5, 0.66 - v - 0.02) - 0.1) < 0.045) return 'chalk'; });
const broxasiimov = face({ orange: '#f47c24', ink: '#2c4048' }, (x, v, ax, m) => {
  if (m === 'ear' && x < 0) return 'orange';
  if (m !== 'body') return;
  if (stroke(ax, v, [0.18, 0.84, 0.3, 0.72, 0.3, 0.6, 0.18, 0.5], 0.05) < 0 || disc(ax - 0.66, v - 0.02, 0.1, 0.13) < 0) return 'orange';
  if (min(line(ax, v, 0, 0.66, 0.12, 0.76, 0.04), line(ax, v, 0, 0.66, 0.12, 0.56, 0.04)) < 0) return 'ink';
});
const broxmask = face({ black: '#2c2a2c' }, (x, v, ax, m) => { if (m === 'body' && poly(ax, v, [0.16, 0.12, 0.2, 0.42, 0.42, 0.7, 0.74, 0.62, 0.72, 0.3, 0.6, 0.08, 0.4, 0.04]) < 0) return 'black'; });

export const ART13 = {
  edenfern, edensiren, edensylvan, edenhive, edengrove, cosmicnemesis, cosmiciliad, cosmiceuphoria, cosmicflux, cosmicosiris,
  toprearctic, guthansladybug, cherryskeleton, cherrymiami, potionpumpkin, potionnug, potionkwiat, helgelora, helglass, helmonarch,
  helmint, mirunit, fujilemon, fujijoker, fujiapple, puddingholly, puddingcow, rozglam, tutrespots, qblanktarget, qblanksplatter,
  qblankfugazi, qblanksunset, newwormspecks, newwormcookie, odysseybloom, mooncakeseal, mooncakeautumn, mooncakenight,
  mooncakeviolet, mooncakeblossom, discoparty, sweetdrizzle, sweetstrawberry, sweetsprinkle, sweetnuts, sweetjam, pillowcheck,
  pillowpolka, pillowplaid, pillowlagoon, advenreindeer, astrocrew, kerebrofoe, kerebrodead, acecarbon, acecandy, acelaser,
  aceworldcup, acetet, scootcarbon, scootcandy, scootlaser, scootworldcup, scoottet, unibotcarbon, unibotoptimus, unibotevangelion,
  mandriloctopus, aunihallow, aunipride, auniporcelain, nawamilk, nawarem, nawamictlan, anawahallow, anawacontest, anawabw,
  anawamiami, anawapride, stitchespink, wojtekpo, wojtekrambear, wojtekcomedian, wojtekpink, wojtekpuffs, mellymoo, ramiheart,
  mooingspots, mooingdaisy, mooingtiffany, mooingcaramel, mooingpocket, dollyotis, dollysamhain, dollymilli, dollycreep, dollydreamy,
  leorainbow, leocarbon, nezukeypika, zerostar, zerobadminton, zeromictlan, zerotaro, tinanike, tinaseika, tinabadminton, tinablink,
  bunncrane, bunntiger, bunngengar, bunnbouquet, bunnmonster, oreoharley, catnapblack, catnapiota, catnapexcite, catnapdepresso,
  catnapjiji, kicupid, kipadfoot, kikrypto, kicarbon, kishiba, nuthercalaca, nuthergaze, nutherclown, grimmhandsome, grimmdiablo,
  grimmfreezer, stonerhellboi, stonerfrank, stonerdead, stonernofeez, wormhogpatch, wormhogsmudge, ariwink, aripair, ariclaw,
  toadstertoro, toadstercamo, toadsterwound, broxmark, broxasiimov, broxmask,
};
