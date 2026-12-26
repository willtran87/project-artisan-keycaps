// Painted artwork for the sculpts in models20.js and models21.js. Same format as art.js,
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

/** Smoke of dye in clear resin. Gives a slow cloud 0…1, thin bright threads along its folds, and a second cloud. */
const flakeSmoke = (x, y, z, k, seed) => {
  const a = noise(x * k, y * k, z * k, seed), b = noise(x * k + 7, y * k + 2, z * k, seed + 1);
  const p = x * k * 1.5 + a * 4, q = y * k * 1.5 + b * 4, n = noise(p, q, z * k * 1.5, seed + 2) * 0.65 + noise(p * 2.3, q * 2.3, z * k * 3, seed + 3) * 0.35;
  return [n, 1 - min(1, abs(n - 0.5) * 11), a];
};

const flakeInked = (paints, k, seed, draw) => ({ paints, mark(x, y, z, m) { if (m === 'gold') return; const [n, t, a] = flakeSmoke(x, y, z, k, seed); return draw(n, t, a, x, y, z, m); } });

const flakeSmoky = (n, t) => (t > 0.62 ? 'thread' : n > 0.54 ? 'pale' : n < 0.4 ? 'deep' : undefined);

/** Ribbons of poured color: long folds running along (u, v, w), bent by slow noise. The order repeats across them. */
const primeRibbons = (colors, [u, v, w], bend, count, seed, order) => ({
  paints: Object.fromEntries(colors.map((c, i) => ['r' + i, c])),
  mark(x, y, z) {
    const a = noise(x * 1.2 + 3, y * 1.2, z * 1.2, seed), b = noise(x * 1.2, y * 1.2 + 5, z * 1.2, seed + 1);
    const n = noise(x * 1.1 + a * 1.7, y * 1.1 + b * 1.7, z * 1.1 + a, seed + 2);
    const i = floor((x * u + y * v + z * w + n * bend + 9) * count) % order.length;
    return 'r' + order[i];
  },
});

// LazyCaps: patterns cast into the top slab.
const lazyFace = (paints, draw) => ({ paints, mark(x, y, z, m) { return z > 0.8 && m === 'top' ? draw(x, y, z) : undefined; } });
const lazyDots = [-0.38, 0.5, 0.1, 0.36, 0.55, 0.12, 0, 0.07, 0.1, -0.36, -0.42, 0.1, 0.36, -0.36, 0.1];
const lazyDrops = [-0.42, 0.6, 0.05, -0.3, 0.44, 0.065, 0.02, 0.62, 0.05, 0.12, 0.5, 0.08, 0.36, 0.62, 0.05, 0.48, 0.46, 0.06, -0.46, 0.22, 0.05, -0.3, 0.06, 0.08, -0.08, 0.3, 0.05, 0.16, 0.08, 0.13, 0.4, 0.2, 0.04, 0.5, 0.08, 0.06, -0.46, -0.16, 0.05, -0.3, -0.34, 0.08, -0.12, -0.08, 0.06, 0.04, -0.2, 0.09, 0.3, -0.2, 0.05, 0.42, -0.32, 0.1, -0.02, -0.5, 0.06, 0.03, -0.52, 0.06];
const lazydots = lazyFace({ dot: { c: '#a9a4ea', matte: true } }, (x, y) => { for (let i = 0; i < lazyDots.length; i += 3) if (disc(x - lazyDots[i], y - lazyDots[i + 1], lazyDots[i + 2]) < 0) return 'dot'; });
const lazydrops = lazyFace({ ink: { c: '#2c2a2c', matte: true } }, (x, y) => {
  for (let i = 0; i < lazyDrops.length; i += 6) {
    const [a, b, r, c, d, s] = lazyDrops.slice(i, i + 6);
    if (disc(x - a, y - b, r) < 0 || disc(x - c, y - d, s) < 0 || line(x, y, a, b, c, d, 0.028) < 0) return 'ink';
  }
});
const lazyMouth = [-0.46, 0.14, -0.3, 0.05, -0.26, -0.02, -0.14, -0.02, -0.12, 0.06, 0.1, 0.06, 0.12, -0.02, 0.24, -0.02, 0.28, 0.06, 0.46, 0.14, 0.38, -0.12, 0.2, -0.2, 0.06, -0.2, 0.04, -0.12, -0.08, -0.12, -0.1, -0.2, -0.24, -0.2, -0.38, -0.1];
const lazyjack = { paints: { ink: { c: '#2b1c18', matte: true }, blood: '#e2381c' }, mark(x, y, z) {
  if (z > 0.8) {
    if (poly(abs(x) - 0.28, y - 0.3, [0, 0.27, -0.16, -0.16, 0.17, -0.18]) < 0.01) return 'ink';
    if (poly(x, y + 0.36, lazyMouth) < 0) return 'ink';
  }
  const [u, w] = flat(x, y, z), i = floor(u * 5.5), j = floor(w * 5.5), h = noise(i * 5.7, j * 3.9, 1, 3), g = noise(i * 3.1, j * 7.3, 2, 5);
  return hypot(u * 5.5 - i - 0.2 - 0.6 * h, w * 5.5 - j - 0.2 - 0.6 * g) < 0.8 * (g - 0.42) ? 'blood' : undefined;
} };
const lazyneon = lazyFace({ moon: '#ece6a8', blue: '#6b6cc4' }, (x, y) => {
  const p = x * 3.1 + y * 1.3, q = y * 3.1 - x * 1.3, i = round(p), j = round(q), odd = (i + j) & 1, h = noise(i * 5.7, j * 3.9, 1, 3), g = noise(i * 3.1, j * 7.3, 2, 5), d = hypot(p - i - 0.3 * (h - 0.5), q - j - 0.3 * (g - 0.5));
  return odd ? (d < 0.14 + 0.2 * g ? 'blue' : undefined) : d < 0.27 + 0.14 * h + 0.12 * y ? 'moon' : undefined;
});

// Hunger Work Studio: spiral and faces cast into the slab.
const synthFace = (paints, draw) => ({ paints, mark(x, y, z, m) { return z > 0.8 && m === 'top' ? draw(x, y) : undefined; } });
const synthGrin = (x, y) => (disc(x + 0.2, y - 0.32, 0.1) < 0 || disc(x - 0.24, y - 0.36, 0.1) < 0 || stroke(x, y, [-0.38, -0.34, -0.2, -0.06, 0.03, -0.38, 0.18, -0.02, 0.4, -0.22], 0.065) < 0);
const synthspiral = synthFace({ red: { c: '#d8301f', matte: true } }, (x, y) => { const r = hypot(x, y - 0.05), a = atan2(y - 0.05, x) / (2 * PI); if (r > 0.52) return; const f = r / 0.33 - a, k = f - floor(f); return r > 0.07 && k < 0.6 ? 'red' : undefined; });
const synthjack = synthFace({ ink: { c: '#1e1410', matte: true } }, (x, y) => (synthGrin(x, y) ? 'ink' : undefined));
const synthmoon = synthFace({ dust: { c: '#c6c4d6', flake: '#ffffff', density: 0.4 } }, (x, y) => (synthGrin(x, y) ? 'dust' : undefined));
const synthsky = synthFace({ sky: { c: '#52b8dc', matte: true } }, (x, y) => (disc(abs(x) - 0.22, y - 0.34, 0.11, 0.1) < 0 || stroke(x, y, [-0.36, -0.12, -0.32, -0.34, -0.16, -0.4, 0, -0.26, 0.16, -0.4, 0.32, -0.34, 0.36, -0.12], 0.075) < 0 ? 'sky' : undefined));
const synthterm = synthFace({ lit: { c: '#66c04a', matte: true } }, (x, y) => (disc(x + 0.26, y - 0.32, 0.14) < 0 || disc(x - 0.22, y - 0.31, 0.14) < 0 || disc(x + 0.2, y + 0.12, 0.24, 0.12) < 0 || line(x, y, -0.2, -0.14, 0.42, -0.2, 0.09) < 0 ? 'lit' : undefined));

// Phage Caps: purple splashes over pink.
const phagesplat = { paints: { splash: { c: '#8a4ad8', flake: '#b894f4', density: 0.2 } }, mark(x, y, z, m) { return m === 'body' && (noise(x * 3, y * 3, z * 3, 6) > 0.74 || noise(x * 11, y * 11, z * 11, 9) > 0.8) ? 'splash' : undefined; } };

// Frumpzkeys: pictures and splatter under the top.
const frumpDrops = (x, y, k, seed) => { const i = floor(x * k), j = floor(y * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(x * k - i - 0.3 - 0.4 * h, y * k - j - 0.3 - 0.4 * g) < 1.1 * (g - 0.52); };
const frumpBlot = (x, y) => disc(x, y - 0.06, 0.64, 0.8) + 0.2 * (noise(x * 2.6 + 3, y * 2.6, 1, 5) - 0.5);
const frumpsplat = (paints) => ({ paints, mark(x, y, z, m) {
  if (m !== 'top') { const [u, w] = flat(x, y, z); return y < 0 && frumpDrops(u, w, 5, 3) ? 'drop' : undefined; }
  if (frumpBlot(x, y) > 0) return 'rim';
  return disc(x + 0.14, y - 0.4, 0.1, 0.08) < 0 || disc(x - 0.12, y - 0.1, 0.1, 0.12) < 0 || disc(x - 0.1, y + 0.4, 0.06, 0.07) < 0 || frumpDrops(x, y, 6, 8) ? 'spot' : undefined;
} });
const frumpwhite = frumpsplat({ rim: { c: '#1c1c22', matte: true }, spot: { c: '#1c1c22', matte: true }, drop: '#26262c' });
const frumppurple = frumpsplat({ rim: '#eceaf4', spot: '#d4d2ee', drop: '#dcdcf0' });
const frumpsun = { paints: { hole: { c: '#26201f', matte: true }, red: '#b8203c' }, mark(x, y, z, m) { if (m === 'top') return disc(x, y - 0.12, 0.29, 0.3) < 0 ? 'hole' : undefined; const [u, w] = flat(x, y, z); return frumpDrops(u, w, 4, 12) ? 'red' : undefined; } };
const frumpHat = [-0.36, -0.06, -0.3, 0.2, -0.14, 0.38, 0.06, 0.42, 0.26, 0.32, 0.4, 0.06, 0.48, -0.2, -0.16, -0.26, -0.1, 0.1, -0.22, 0.06, -0.34, -0.12];
const frumpsanta = { paints: { ink: { c: '#241c20', matte: true }, red: '#dc2030', fur: '#f6f2f0' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  x *= 0.86; y = (y + 0.02) * 0.86;
  const pom = disc(x + 0.42, y + 0.12, 0.13), brim = line(x, y, -0.12, -0.32, 0.44, -0.28, 0.1), hat = poly(x, y, frumpHat);
  if (pom < 0) return pom > -0.05 ? 'ink' : 'fur';
  if (brim < 0) return brim > -0.05 ? 'ink' : 'fur';
  return hat < -0.02 ? 'red' : hat < 0.035 ? 'ink' : undefined;
} };
const frumpWord = write([['BEPIS', -0.44, -0.47, 0.125, 0.085, 0]]);
const frumpcola = { paints: { label: '#1c6cc4', red: '#e2482a', white: '#f2f0ec' }, mark(x, y, z, m) {
  if (m !== 'top' || rect(x, y - 0.02, 0.6, 0.66, 0.03) > 0) return;
  const d = disc(x, y - 0.18, 0.36), w = y - 0.18 + 0.1 * sin(x * 6) - 0.35 * x;
  if (d < 0) return d > -0.05 ? 'white' : w > 0.08 ? 'red' : w > -0.1 ? 'white' : 'label';
  return frumpWord(x, y) ? 'white' : 'label';
} };

const royalsoul = flakeInked({ deep: '#0a3550', pale: '#1f86ad', thread: '#5cc4dc' }, 1.5, 3, flakeSmoky);
const royalchaos = flakeInked({ deep: '#235008', pale: '#6cae1c', thread: '#b9e25a' }, 1.5, 12, flakeSmoky);
const royalhallow = flakeInked({ amber: '#f0a83c', fire: '#e2521a', deep: '#c22d10', thread: '#ffb46a' }, 1.4, 21, (n, t, a, x, y, z) => { const up = z * 0.7 + y * 0.45 + (a - 0.5) * 0.7; return t > 0.75 ? 'thread' : up > 0.95 ? 'amber' : up > 0.4 ? 'fire' : 'deep'; });
const royalblossom = flakeInked({ rose: '#efa9b4', mint: '#8fc0b2', pale: '#f6dcdc', mist: '#d3dcd6' }, 1.4, 31, (n, t, a, x, y, z) => { const up = z + y * 0.4 + x * 0.35 + (a - 0.5) * 0.8; return up < 0.25 ? 'mint' : t > 0.7 ? 'pale' : up < 0.65 ? 'mist' : 'rose'; });
const royalbeast = flakeInked({ smoke: '#6f7080', thread: '#b2b4c4' }, 1.3, 41, (n, t, a, x, y, z) => (z > 1.05 ? (n > 0.62 ? 'smoke' : undefined) : t > 0.66 ? 'thread' : n > 0.48 ? 'smoke' : undefined));

const primeribbon = primeRibbons(['#dc3430', '#f07a34', '#2fa4b4', '#c42a5c', '#c4c040', '#2c62a8'], [0.8, 0.25, -0.5], 2.4, 11, 5, [0, 0, 1, 2, 0, 3, 4, 2, 0, 5, 3, 0, 1]);
const primeduo = primeRibbons(['#17171a', '#f0f0f4', '#8f9098'], [0.4, 0.6, 0.6], 2.8, 6, 12, [0, 0, 0, 1, 1, 2, 0, 0, 1, 2]);
const primeglacier = primeRibbons(['#2258bc', '#48a4e6', '#eaf4fb', '#122a62'], [-0.4, 0.5, 0.7], 2.8, 7, 26, [0, 0, 1, 2, 1, 0, 3, 3, 0, 1, 1, 2]);
const primetiger = primeRibbons(['#32140a', '#b2480e', '#ec8420', '#5c220c'], [1, 0.2, 0.3], 2.2, 9, 33, [0, 0, 1, 2, 1, 3, 0, 3, 2, 1]);
const primehype = primeRibbons(['#e27ad0', '#86808c', '#bfeedd', '#5e5a66'], [0.6, -0.5, 0.5], 2.8, 7, 47, [0, 0, 1, 2, 2, 1, 0, 3, 1]);

const flakechroma = flakeInked({ red: '#e02a22', orange: '#f5821e', yellow: '#f3d92a', green: '#1c9a36', blue: '#1f62d0', violet: '#8a3f9e', white: '#f4e6e0', vein: '#17351e' }, 1.1, 51, (n, t, a, x, y, z) => {
  if (t > 0.8 && x > -0.4 && y > -0.75) return 'vein';
  const p = x + (n - 0.5) * 2, q = y + (a - 0.5) * 1.2 - max(0, 0.9 - z) * 0.9;
  if (q < -0.7) return p > 0.35 ? 'yellow' : 'red';
  if (p < -0.3) return q > 0.05 ? 'blue' : t > 0.55 ? 'white' : q > -0.2 ? 'violet' : 'red';
  return p < 0.05 ? (q > 0.25 ? 'green' : 'orange') : p > 0.42 ? 'yellow' : q > 0.55 ? 'yellow' : 'green';
});
const flakespike = flakeInked({ dark: '#25282a', gold: '#ccb822', pale: '#ecd86a' }, 1.5, 61, (n, t, a, x, y, z) => { const up = y * 0.8 + z * 0.5 + (n - 0.5) * 1.6; return up > 0.75 ? (t > 0.7 ? 'gold' : 'dark') : t > 0.66 ? 'pale' : 'gold'; });
const flakeichor = flakeInked({ dark: '#5c0618', lit: '#d92446' }, 1.1, 71, (n, t, a, x, y, z, m) => (m !== 'top' ? undefined : n < 0.42 ? 'dark' : n > 0.62 ? 'lit' : undefined));
const flakekekkai = flakeInked({ dark: '#0a2a7c', lit: '#1f8fd8', foam: '#a8ecf4' }, 1.6, 81, (n, t, a, x, y, z, m) => (m !== 'top' ? undefined : t > 0.62 && a > 0.42 ? 'foam' : n > 0.55 ? 'lit' : n < 0.42 ? 'dark' : undefined));
const flakesakura = flakeInked({ deep: '#d83a60', pale: '#f08aa4', thread: '#fbd0d8' }, 1.4, 91, flakeSmoky);

/** The top of a low key with the front below it, drawn as one sheet. */
const lowsheet = (paints, draw) => ({ paints, mark(x, y, z) { return z > 0.86 ? draw(x, y - 0.03, z) : y < 0 && abs(y) > abs(x) ? draw(x, z - 1.59, z) : undefined; } });

// --- PrimeCaps: Cherry Blanks ----------------------------------------------------------------------

/** Pale clouds of pigment: a ring of them round the top, long petals hanging down every side. */
const primecloud = (puff) => ({ paints: { puff }, mark(x, y, z) {
  if (z > 0.86) return min(disc(x + 0.44, y + 0.02, 0.22, 0.32), disc(x + 0.06, y - 0.5, 0.36, 0.17), disc(x - 0.44, y - 0.1, 0.24, 0.3), disc(x - 0.08, y + 0.44, 0.36, 0.2)) < 0 ? 'puff' : undefined;
  const [u] = flat(x, y, z), a = u > 2 ? u - 5 : u < -2 ? u + 5 : u;
  return min(poly(a, z, [-0.86, 0.12, -0.6, 0.76, -0.22, 0.8, -0.42, 0.3]), disc(a - 0.02 - 0.1 * z, z - 0.34, 0.13, 0.36), poly(a, z, [0.92, 0.1, 0.72, 0.78, 0.3, 0.76, 0.5, 0.34])) < 0.03 ? 'puff' : undefined;
} });
const primesublime = primecloud({ c: '#cce89c', clear: 0.3 }); // art
const primemcfly = primecloud({ c: '#f47cc8', clear: 0.3 }); // art

/** Thin white line work: an eye in rings, in a triangle. */
const primeaeon = { paints: { line: '#f0ecf4' }, mark(x, y, z) {
  if (z < 0.86) return;
  const w = y - 0.02, r = hypot(x, w), t = max(abs(x) * 0.866 + w * 0.5, -w) - 0.29;
  return min(abs(r - 0.43) - 0.028, abs(t) - 0.026, abs(r - 0.17) - 0.028, r - 0.06) < 0 ? 'line' : undefined;
} };

/** Ribbons of every color curling round a violet eye and running off down the front. */
const primebeach = lowsheet({ violet: '#4c2ca0', red: '#e8402c', orange: '#f0742c', yellow: '#f8d84c', cyan: '#3cc0dc', green: '#a4cc34' }, (x, w) => {
  const p = x - 0.16, q = w - 0.06, r = hypot(p / 0.84, q), a = atan2(q, p);
  if (abs(r - 0.36 - 0.04 * cos(a)) < 0.075 - 0.045 * cos(a - 0.2) || disc(p + 0.02, q - 0.04, 0.13, 0.06) < 0) return 'violet';
  if (stroke(x, w, [0.0, -0.36, 0.16, -0.46, 0.34, -0.42], 0.06) < 0) return 'red';
  if (disc(x - 0.28, w + 0.24, 0.13, 0.08) < 0) return 'green';
  if (disc(x - 0.58, w + 0.24, 0.1, 0.3) < 0 || disc(x + 0.05, w + 1.32, 0.26, 0.1) < 0 || disc(x - 0.7, w + 1.2, 0.1, 0.16) < 0) return 'cyan';
  if (a > 0.2 && a < 3 && abs(r - 0.57 - 0.03 * a) < 0.055) return a < 1.1 ? 'orange' : 'red';
  if (stroke(x, w, [-0.4, 0.62, -0.42, 0.2, -0.38, -0.36, -0.2, -0.78, 0.14, -1.02, 0.6, -1.12], 0.07) < 0 || stroke(x, w, [-0.62, 0.56, -0.64, -0.1, -0.7, -0.75, -0.62, -1.2, -0.3, -1.4], 0.06) < 0) return 'yellow';
  return stroke(x, w, [-0.52, 0.6, -0.53, 0.2, -0.51, -0.16], 0.045) < 0 ? 'red' : undefined;
});

/** A whirlpool that fills the top and washes over the edge. */
const primevoid = { paints: { teal: '#1ca4b4', pale: '#6cdce4' }, mark(x, y, z) {
  const k = max(0, 0.9 - z), u = x, w = y - 0.04, r = max(hypot(u, w), 0.86 * max(abs(u), abs(w))) + 0.8 * k, a = atan2(w, u) / (2 * PI);
  if (r > 0.98) return;
  const t = r / 0.42 + a + 0.3 * noise(x * 2.4, y * 2.4, z * 2.4, 5), f = t - floor(t), wide = r < 0.5 ? 0.46 : 0.2 + 0.7 * noise(x * 3, y * 3, z * 3, 8);
  return f < wide ? (f > wide * 0.35 && f < wide * 0.6 ? 'pale' : 'teal') : undefined;
} };

// --- Stupid Fruit: Blanks --------------------------------------------------------------------------

/** Five fields of color fenced off with thick wobbly black lines. */
const fruitpanels = canvas({ ink: '#1d1c20', violet: '#8c44c0', green: '#1cc484', yellow: '#e8e41c', orange: '#ec5020', blue: '#90ace8' }, (x, w) => {
  const m = 0.05 * sin(w * 9) - 0.02 * w, s = x - 0.08 - m;
  if (abs(s) < 0.075) return 'ink';
  if (s < 0) { const a = w - 0.3 - 0.06 * sin(x * 8), b = w + 0.36 - 0.05 * sin(x * 7); return abs(a) < 0.06 || abs(b) < 0.06 ? 'ink' : a > 0 ? 'violet' : b > 0 ? 'green' : 'yellow'; }
  const c = w - 0.06 - 0.05 * sin(x * 9); return abs(c) < 0.06 ? 'ink' : c > 0 ? 'orange' : 'blue';
});

/** Two dabs and a smile in silver, green at the corners, six dots on the front. */
const fruitquarter = canvas({ silver: '#fcfcfc', green: '#3c8c64', dot: '#1d1c20', gold: '#d8bc6c' }, (x, w, ax, z) => {
  if (z > 0.95) {
    if (min(rect(ax - 0.21, w - 0.24, 0.11, 0.24, 0.09), max(disc(x, w + 0.24, 0.38, 0.26), -disc(x, w + 0.08, 0.36, 0.2))) < 0) return 'silver';
    if (hypot(ax - 0.68, w - 0.66) < 0.26 || hypot(x - 0.66, w + 0.66) < 0.24) return 'green';
    return noise(x * 6, w * 6, 1, 4) > 0.74 && x < -0.3 ? 'gold' : undefined;
  }
  for (const [a, b] of [[0, -0.95], [-0.16, -1.06], [0.16, -1.06], [-0.2, -1.2], [0.2, -1.2], [-0.28, -1.34], [0.28, -1.34]]) if (hypot(x - a, w - b) < 0.055) return 'dot';
  if (hypot(ax - 0.94, w + 1.2) < 0.36 + 0.1 * noise(x * 5, w * 5, 1, 2)) return 'green';
});

/** Two glowing eyes and a ragged grin. */
const fruitwind = canvas({ glow: { c: '#bcf07c', glow: '#8cf04c' } }, (x, w, ax, z) => (z > 0.95 && min(disc(ax - 0.27, w - 0.24, 0.13, 0.12), max(poly(x, w, [-0.32, -0.12, 0, -0.17, 0.34, -0.06, 0.18, -0.5, 0.05, -0.44, -0.1, -0.52]))) < 0 ? 'glow' : undefined));

/** A face from an old film: arched brows, lashes, small dark lips. Bow tie on the front, black tails behind. */
const fruitfilm = canvas({ ink: '#232226' }, (x, w, ax, z) => {
  if (z > 0.95) {
    const e = hypot(ax - 0.29, w - 0.2);
    if (e < 0.075 || (abs(disc(ax - 0.29, w - 0.19, 0.19, 0.1)) < 0.026 && (x > 0 || w < 0.2))) return 'ink';
    if (stroke(ax, w, [0.12, 0.37, 0.28, 0.44, 0.46, 0.37], 0.036) < 0 || line(ax, w, 0.14, 0.6, 0.3, 0.62, 0.03) < 0) return 'ink';
    if (disc(ax - 0.065, w + 0.08, 0.03, 0.045) < 0) return 'ink';
    return min(disc(ax - 0.07, w + 0.27, 0.11, 0.065), disc(x, w + 0.31, 0.15, 0.06)) < 0 ? 'ink' : undefined;
  }
  if (ax === 0.74) return z < 0.62 + 0.2 * sin(w * 5) ? 'ink' : undefined;
  const t = w + 1.22; return max(ax - 0.42, abs(t) - 0.05 - 0.2 * ax) < 0 || (ax > 0.8 && z < 0.4) ? 'ink' : undefined;
});

/** Turquoise bloom on old copper, and a dark drop. */
const fruitcopper = { paints: { bloom: '#5cb8c8', drop: '#3c4044' }, mark(x, y, z) {
  const w = y - 0.04;
  if (z > 0.95 && min(hypot(x, w + 0.14) - 0.21, max(abs(x) * 0.92 + (w - 0.36) * 0.4, -0.06 - w)) < 0) return 'drop';
  return noise(x * 4, y * 4, z * 4, 12) + 0.5 * noise(x * 11, y * 11, z * 11, 3) > (z > 0.95 ? 0.92 : 0.98) ? 'bloom' : undefined;
} };

// --- Frumpzkeys: Cherry Blank v3 -------------------------------------------------------------------

/** Olive slime running up the sides, a few drops of it over the edge. */
const frumpzpoison = { paints: { slime: '#b6b02a' }, mark(x, y, z) {
  if (z > 0.86) return min(disc(x + 0.5, y - 0.5, 0.12, 0.2), disc(x + 0.56, y + 0.12, 0.16, 0.12), disc(x - 0.16, y + 0.62, 0.09, 0.16)) < 0 ? 'slime' : undefined;
  const [u] = flat(x, y, z), n = 0.5 + 0.5 * sin(u * 8 + 2.4 * sin(u * 3));
  return z < 0.24 + 0.6 * n + 0.1 * noise(u * 5, z * 5, 1, 3) && noise(u * 3.4, z * 1.8, 2, 6) < 0.66 ? 'slime' : undefined;
} };

/** Blood runs down the screen and stops at the black. */
const frumpzbond = { paints: { black: { c: '#1c1a1c', flake: '#6c6464', density: 0.12 } }, mark(x, y, z, m) {
  if (m !== 'top' || z < 0.76) return;
  const w = y - 0.04, a = abs(x + 0.06);
  return max(w - 0.16 - 0.08 * sin(a * 9), a - 0.42 + 0.3 * min(0.6, max(0, -0.15 - w))) < 0 && max(a - 0.09, -0.16 - w) > 0 ? 'black' : undefined;
} };

/** A small violet dragon with orange wings, cut out and set in the gold. */
const frumpzspyro = lowsheet({ violet: '#7c3c9c', orange: '#e87828', belly: '#ecc054', blue: '#4c5cac', edge: '#f0dcc0', eye: '#fcf8f0' }, (x, w, z) => {
  if (z < 0.86) return;
  const head = disc(x + 0.02, w - 0.2, 0.17, 0.14), horn = min(poly(x, w, [-0.16, 0.28, -0.26, 0.54, -0.04, 0.34]), poly(x, w, [0.0, 0.34, 0.14, 0.56, 0.14, 0.28]));
  const wing = min(poly(x, w, [-0.12, 0.02, -0.46, 0.22, -0.4, -0.02, -0.24, -0.16]), poly(x, w, [0.12, 0.02, 0.52, 0.14, 0.42, -0.1, 0.18, -0.14]));
  const trunk = disc(x + 0.02, w + 0.16, 0.13, 0.22), leg = min(line(x, w, -0.1, -0.3, -0.24, -0.48, 0.06), line(x, w, 0.08, -0.28, 0.14, -0.5, 0.06), line(x, w, 0.12, -0.26, 0.34, -0.46, 0.065));
  if (hypot(abs(x + 0.02) - 0.075, w - 0.21) < 0.035) return 'eye';
  if (horn < 0) return 'orange';
  if (head < 0) return 'violet';
  if (disc(x + 0.05, w + 0.16, 0.07, 0.19) < 0) return 'belly';
  if (trunk < 0) return 'violet';
  if (leg < 0) return w < -0.4 ? 'blue' : 'violet';
  if (wing < 0) return 'orange';
  return min(head, horn, wing, trunk, leg) < 0.05 ? 'edge' : undefined;
});

/** A slashed signature across the lid, and a line of blue where the two pours meet. */
const frumpzcyber = { paints: { ink: '#1f2a30', blue: '#1c9cac' }, mark(x, y, z) {
  if (z > 0.74 && z < 0.8) return 'blue';
  if (z < 0.85) return;
  const w = y - 0.1 - 0.05 * x;
  if (write([['CYBERPUNK', -0.53, 0, 0.078, 0.075, 0]])(x, w)) return 'ink';
  return line(x, w, -0.62, -0.02, -0.46, 0.1, 0.022) < 0 || line(x, w, -0.4, -0.13, 0.1, -0.1, 0.02) < 0 || line(x, w, 0.5, 0.08, 0.66, 0.08, 0.022) < 0 ? 'ink' : undefined;
} };

/** A candle-orange disc with a black flame in the clear. */
const frumpzspooky = { paints: { orange: '#f0801c', black: '#1c1a1c' }, mark(x, y, z) {
  if (z < 0.82) return;
  const w = y - 0.04; if (hypot(x, w) > 0.46) return;
  return min(hypot(x + 0.03, w + 0.1) - 0.15, poly(x, w, [-0.17, -0.06, 0.06, 0.3, 0.14, 0.24, 0.12, -0.12])) < 0.02 ? 'black' : 'orange';
} };

// --- LAZERCAPS: The Gatekeeper ---------------------------------------------------------------------

/** Black vines curling over the white sides. */
const gatekeepervines = { paints: { ink: '#1d1c20' }, mark(x, y, z, m) {
  if (m !== 'body' || (z > 0.93 && max(abs(x), abs(y)) < 0.66)) return;
  const [u] = flat(x, y, z), a = u > 2 ? u - 5 : u < -2 ? u + 5 : u, c = a - 0.44 * round(a / 0.44), k = round(a / 0.44) & 1 ? 1 : -1, q = z - 0.46 - 0.1 * k, r = hypot(c, q), t = atan2(q * k, c) / (2 * PI) + r / 0.17;
  return (r < 0.23 && t - floor(t) < 0.5) || abs(z - 0.46 - 0.24 * sin(a * 7.1)) < 0.065 ? 'ink' : undefined;
} };

// --- Fraktal Kaps: Dollface ------------------------------------------------------------------------

/** Black stitches running out from the corners of the mouth. */
const dollfacestitch = { paints: { ink: '#1e1d22' }, mark(x, y, z, m) {
  if (m !== 'face' && m !== 'lip') return;
  const ax = abs(x), w = y - 0.02, q = w + 0.16 - 0.3 * (ax - 0.36);
  return ax > 0.34 && (abs(q) < 0.03 || (abs(q) < 0.12 && abs(ax - 0.44) < 0.025) || (abs(q) < 0.1 && abs(ax - 0.55) < 0.025)) ? 'ink' : undefined;
} };

/** Ragged red round the mouth, streaks through the eyes, orange hair at the sides. */
const dollfaceclown = { paints: { red: '#cc2028', orange: '#e4701c', black: '#26232a' }, mark(x, y, z, m) {
  if (m !== 'face') return;
  const ax = abs(x), w = y - 0.02;
  if (ax > 0.52 && w > -0.1) return 'orange';
  if (abs(ax - 0.42 - 0.05 * sin(w * 9)) < 0.045 && w < 0.2 && w > -0.3) return 'red';
  if (ax < 0.09 && w > 0.4) return 'red';
  return hypot(ax - 0.34, w - 0.42) < 0.27 ? 'black' : undefined;
} };

/** Leaf-green cheeks, and a dark blot over the nose. */
const dollfacesnorkel = { paints: { green: '#b8dc34', dark: '#245c94' }, mark(x, y, z, m) {
  if (m !== 'face') return;
  const ax = abs(x), w = y - 0.02;
  if (poly(ax, w, [0.34, 0.12, 0.72, 0.24, 0.6, -0.2]) < 0) return 'green';
  return disc(x - 0.03, w - 0.15, 0.3, 0.2) + 0.12 * noise(x * 9, w * 9, 1, 4) < 0.05 ? 'dark' : undefined;
} };

/** A green mask from the brow to the chin on a black head. */
const dollfaceaku = { paints: { green: '#34ac5c', red: '#d42c34' }, mark(x, y, z, m) {
  if (m !== 'face') return;
  const ax = abs(x), w = y - 0.02;
  if (w > 0.6 && ax > 0.2) return 'red';
  return min(disc(x, w - 0.24, 0.42, 0.22), disc(x, w + 0.26, 0.54, 0.34)) < 0 ? 'green' : undefined;
} };

// Five kinds of skin for Men v. Droids. Only the skin is painted.
const droidSkin = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'body' ? draw(x, y, z) : undefined; } });
const droidpanels = droidSkin({ seam: '#4c2c10', worn: '#c49414' }, (x, y, z) => {
  const top = z > 1.24, d = top ? min(abs(rect(x + 0.1, y - 0.1, 0.5, 0.46, 0.08)), abs(x + 0.62) + 0.01) : min(abs(z - 1.12), abs(z - 0.56 - 0.1 * x), abs(abs(x) > abs(y) ? y : x + 0.7));
  if (d < 0.022 || (top && hypot(x + 0.62, y + 0.5) < 0.045)) return 'seam';
  if (noise(x * 4, y * 4, z * 4, 5) > 0.74) return 'worn';
});
const droidscales = droidSkin({ dark: '#246c80', sheen: '#b48cc4' }, (x, y, z) => {
  const top = z > 1.24, u = top ? x : abs(x) > abs(y) ? y : x, v = top ? y : z, r = floor(v / 0.13), f = v / 0.13 - r;
  if (!top) return f < 0.24 ? 'dark' : noise(u * 12, v * 12, 1, 3) > 0.66 ? 'sheen' : undefined;
  const k = u / 0.15 + (r & 1) * 0.5, c = abs(k - floor(k) - 0.5);
  return f < 0.12 + 0.6 * c ? 'dark' : f > 0.72 ? 'sheen' : undefined;
});
const droidhide = droidSkin({ gap: '#3c3828', pale: '#c8bc84' }, (x, y, z) => {
  const top = z > 1.24, u = (top ? x : abs(x) > abs(y) ? y : x) + 0.03 * sin(z * 9 + y * 8), v = (top ? y : z) + 0.02 * sin(x * 11), r = floor(v / 0.15), k = u / 0.17 + (r & 1) * 0.5;
  const c = max(abs(k - floor(k) - 0.5), abs(v / 0.15 - r - 0.5));
  return c > 0.38 ? 'gap' : c < 0.2 ? 'pale' : undefined;
});
const droidcrease = droidSkin({ fold: '#b87c70', raw: '#c04830' }, (x, y, z) => {
  const n = noise(x * 5, y * 5, z * 5, 3), w = abs(sin((x * 7 + y * 9 + z * 8) + 5 * n));
  if (n > 0.76) return 'raw';
  return w < 0.2 ? 'fold' : undefined;
});
const droidgrain = droidSkin({ fold: '#54301f', pale: '#a87058' }, (x, y, z) => {
  const w = sin((x * 6 - y * 10 + z * 7) + 6 * noise(x * 3, y * 3, z * 3, 6));
  return w < -0.72 ? 'fold' : w > 0.82 ? 'pale' : undefined;
});

const clearIce = (c) => ({ c, clear: 0.5 });

// Jelly Key: Retro TV series, Classics Reimagined: what is on the screen, in x and v.
// The screen looks more to the front than other faces, and leans with the helmet.
const tvScreen = (paints, draw) => ({ paints, mark(x, Y, Z0, m) { if (m === 'visor') { const Z = Z0 - 0.6, v = (Y + 0.1 * max(0, Z) ** 2) * 0.68 + Z * 0.73; return draw(x * 0.93, v + 0.03, abs(x) * 0.93); } } });
const reimaginedskrik = tvScreen({ flame: '#e0701c', skull: '#b8a83c', dark: '#2c2010', shine: '#8c6c4c' }, (x, v) => {
  if (disc(x + 0.02, v - 0.24, 0.17, 0.21) < 0 || disc(x + 0.02, v - 0.06, 0.1, 0.13) < 0) return min(disc(abs(x + 0.02) - 0.07, v - 0.28, 0.04, 0.05), disc(x + 0.02, v - 0.08, 0.05, 0.08)) < 0 ? 'dark' : 'skull';
  if (line(abs(x + 0.02), v, 0.13, 0.12, 0.24, -0.02, 0.05) < 0) return 'skull';
  return abs(((x * 5.5 + 0.6 * sin(v * 5)) % 1 + 1) % 1 - 0.5) < 0.17 && v < 0.12 + 0.2 * sin(x * 13) ? 'flame' : undefined;
});
const reimaginedghosts = tvScreen({ ghost: '#30d83c', pale: '#8cf48c' }, (x, v) => {
  const n = noise(x * 11 + 3 * v, v * 3 - x * 2, 1, 5) + 0.25 - 0.55 * hypot(x + 0.05, v - 0.1);
  return n > 0.66 ? 'pale' : n > 0.46 ? 'ghost' : undefined;
});
const reimaginedcaptain = tvScreen({ white: '#ecebe8', grey: '#6c7078', ink: '#121216' }, (x, v) => {
  if (disc(abs(x) - 0.16, v - 0.38, 0.1, 0.1) < 0) return 'ink';
  if (disc(x, v - 0.22, 0.15, 0.14) < 0) return min(disc(abs(x) - 0.05, v - 0.25, 0.028, 0.05), disc(x, v - 0.14, 0.07, 0.025)) < 0 ? 'ink' : 'white';
  if (disc(x, v + 0.08, 0.14, 0.14) < 0) return v < -0.04 ? 'white' : 'ink';
  if (disc(abs(x) - 0.22, v + 0.02, 0.065, 0.06) < 0 || disc(abs(x) - 0.13, v + 0.34, 0.1, 0.055) < 0) return 'white';
  const r = hypot(x, v - 0.05);
  return r > 0.44 && abs(((atan2(v - 0.05, x) * 3.2) % 1 + 1) % 1 - 0.5) < 0.13 ? 'grey' : undefined;
});
const reimaginedwaves = tvScreen({ blue: '#2c8cd8', pale: '#7cc8f0', star: '#c8d8f0' }, (x, v) => {
  for (const [a, b] of [[-0.2, 0.2], [0.16, -0.06]]) { const p = (x - a) * 0.94 + (v - b) * 0.34, q = (v - b) * 0.94 - (x - a) * 0.34; if (disc(p, q, 0.13, 0.25) < 0) return (floor(p * 14) + floor(q * 14)) & 1 ? 'pale' : 'blue'; }
  return noise(floor(x * 28) * 3.1, floor(v * 28) * 5.3, 1, 4) > 0.84 ? 'star' : undefined;
});
const reimagineddino = tvScreen({ white: '#e8e8e6', grey: '#74747c' }, (x, v) => {
  if (stroke(x, v, [-0.26, 0.3, -0.12, 0.34, -0.08, 0.14, 0.08, -0.02, 0.3, 0.06], 0.07) < 0 || disc(x + 0.02, v - 0.04, 0.17, 0.15) < 0 || stroke(x, v, [-0.08, 0, -0.1, -0.22, -0.02, -0.22], 0.04) < 0 || stroke(x, v, [0.1, 0, 0.1, -0.2, 0.18, -0.2], 0.04) < 0) return 'white';
  if (min(rect(x - 0.18, v + 0.42, 0.13, 0.042, 0), rect(x - 0.18, v + 0.42, 0.042, 0.13, 0)) < 0 || abs(hypot(x - 0.34, v - 0.3) - 0.09) < 0.028) return 'white';
  return noise(floor(x * 24) * 3.7, floor(v * 24) * 2.9, 1, 8) > 0.8 ? 'grey' : undefined;
});

// Jelly Key: Timber Haven, Peaceful: what has settled on the roof and the turf.
const timbersprinkles = { paints: { red: '#e02c50', teal: '#2cb0a8', white: '#f8ecec' }, mark(x, y, z, m) {
  if (m === 'roof') return speck(['red', 'teal', 'red', 'white'], 5, 0.27, 3)(x, y, 1);
  if (m === 'door' || (m === 'frame' && y < 0)) return ((atan2(z - (z > 0.94 ? 1.09 : 0.66), x - (x > 0.4 ? 0.68 : x < -0.3 ? -0.56 : 0.06)) * 2.2) % 1 + 1) % 1 < 0.45 ? 'white' : undefined;
  if (m === 'fence') return ((x * 7 + z * 5) % 1 + 1) % 1 < 0.4 ? 'red' : undefined;
} };
const timbersnow = { paints: { snow: '#f2f6f8', wreath: '#1c7c50', bow: '#e02c30' }, mark(x, y, z, m) {
  if (m === 'frame' && y < 0 && z > 0.92 && abs(x - 0.06) < 0.3) return disc(x - 0.06, z - 0.97, 0.14, 0.06) < 0 ? 'bow' : 'wreath';
  if (m === 'roof' || m === 'ground') return noise(x * 5, y * 5, z * 4, 6) > 0.43 ? 'snow' : undefined;
  if (m === 'tile') return z > 1.0 ? 'snow' : undefined;
} };
const timberfall = { paints: { gold: '#f8b83c', plum: '#7c4490' }, mark(x, y, z, m) { if (m === 'roof') return speck(['gold', 'plum', 'gold'], 5, 0.2, 6)(x, y, 1); } };
const timbernight = { paints: { coral: '#ec7040', pink: '#c46cc0', blue: '#4c6cc8' }, mark(x, y, z, m) { if (m === 'roof') return speck(['coral', 'pink', 'blue', 'pink'], 7, 0.26, 6)(x, y, 1); } };
const timberivy = { paints: { deep: '#1c7434', lime: '#a8e034' }, mark(x, y, z, m) { if (m === 'roof') { const n = noise(x * 4.5, y * 4.5, z * 4, 4); return x > 0.15 && n > 0.56 ? 'deep' : n < 0.32 ? 'lime' : undefined; } } };

// Booper-Omniclectic: Leafy, a blade of each color.
const leafydankbow = { paints: { blue: '#2c48c8', red: '#e42c40', orange: '#f88420', yellow: '#f4e020', green: '#1ca880' }, mark(x, y, z, m) {
  if (m !== 'leaf') return; const a = atan2(x, y + 0.2);
  return a < -1.3 || a > 2.1 ? 'yellow' : a < -0.44 ? 'green' : a < 0.44 ? 'blue' : a < 1.32 ? 'red' : 'orange';
} };

// Latrialum: Encapsulated, Year of the Rabbit: the painted faces.
const lunarFace = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'rabbit' || m === 'edge' ? draw(x / 1.12, y / 1.12 - 0.02, abs(x) / 1.12, m) : undefined; } });
const lunaroni = lunarFace({ red: '#d41c30', ink: '#1d1c20' }, (x, w, ax) => {
  if (disc(ax - 0.27, w + 0.12, 0.085, 0.095) < 0) return 'ink';
  if (stroke(ax, w, [0.17, 0.5, 0.2, 0.2, 0.13, 0.06, 0.16, -0.06], 0.035) < 0 || stroke(ax, w, [0.45, 0.02, 0.3, 0.04, 0.2, -0.06], 0.03) < 0 || stroke(ax, w, [0.45, -0.18, 0.3, -0.26, 0.2, -0.4], 0.035) < 0) return 'red';
  if (stroke(ax, w, [0, -0.18, 0.05, -0.22, 0.13, -0.19], 0.02) < 0) return 'red';
});
const lunarfunguy = lunarFace({ white: '#f4f4ec', ink: '#1c3c20', moss: '#1c5c28' }, (x, w) => {
  for (const [a, b] of [[0.01, 0.1], [-0.3, -0.12]]) { const r = hypot(x - a, w - b); if (r < 0.04) return 'ink'; if (r < 0.095) return 'white'; }
  if (min(line(x, w, 0.2, -0.2, 0.36, -0.04, 0.022), line(x, w, 0.2, -0.04, 0.36, -0.2, 0.022)) < 0) return 'ink';
  if (disc(x - 0.01, w + 0.16, 0.12, 0.045) < 0 || disc(x - 0.01, w + 0.12, 0.05, 0.05) < 0) return 'ink';
  if (stroke(x, w, [0.24, 0.56, 0.19, 0.42, 0.26, 0.32, 0.23, 0.16], 0.028) < 0 || stroke(x, w, [-0.18, -0.26, -0.08, -0.38, -0.14, -0.52], 0.028) < 0 || line(x, w, -0.02, -0.26, -0.1, -0.4, 0.022) < 0) return 'moss';
});
const lunarrebuild = lunarFace({ ink: '#1d1a22', gold: '#f4c020', grey: '#a8a4a8', pink: '#e02c6c' }, (x, w, ax, m) => {
  if (m === 'edge') return 'ink';
  if (max(abs(w + 0.09 - 0.35 * (ax - 0.22)) - 0.055, abs(ax - 0.22) - 0.11) < 0) return 'gold';
  if (max(abs(w + 0.09 - 0.35 * (ax - 0.22)) - 0.09, abs(ax - 0.22) - 0.15) < 0) return 'ink';
  if (line(x, w, 0, 0.16, 0, 0.0, 0.03) < 0 || line(ax, w, 0, -0.19, 0.44, -0.12, 0.024) < 0) return 'ink';
  if (min(line(ax, w, 0.36, 0.09, 0.42, 0.07, 0.02), line(ax, w, 0.36, -0.03, 0.43, -0.03, 0.02)) < 0) return 'pink';
  if (w > -0.17 + 0.16 * ax) return;
  const tooth = abs(((ax * 5.2) % 1) - 0.5) * 0.26;
  return abs(w + 0.32 - 0.25 * ax * ax + tooth) < 0.028 && ax < 0.36 || line(x, w, 0, -0.46, 0, -0.6, 0.025) < 0 ? 'ink' : 'grey';
});
const lunarboro = lunarFace({ ink: '#1d1c20', brown: '#a8682c', red: '#b81c24' }, (x, w, ax, m) => {
  if (m === 'edge') return 'ink';
  if (disc(ax - 0.2, w - 0.0, 0.045, 0.065) < 0) return 'ink';
  if (poly(ax, w, [0.4, 0.24, 0.16, 0.2, 0.2, 0.06, 0.4, 0.12]) < 0) return 'brown';
  if (max(disc(x - 0.01, w + 0.34, 0.19, 0.2), w + 0.22) < 0) return abs(x - 0.01) < 0.018 && w > -0.42 ? 'ink' : 'red';
  if (max(disc(x - 0.01, w + 0.34, 0.24, 0.25), w + 0.17) < 0 || abs(w + 0.18 + 0.04 * sin(x * 38)) < 0.03) return 'ink';
});
const lunarStrokes = [[-0.27, 0.36, 'red'], [0.27, 0.36, 'red'], [-0.32, 0.18, 'orange'], [0.32, 0.18, 'orange'], [-0.16, 0.08, 'yellow'], [0.12, 0.08, 'yellow'], [-0.14, -0.18, 'green'], [0.36, -0.16, 'green'], [-0.3, -0.26, 'blue'], [0.24, -0.27, 'blue'], [-0.18, -0.4, 'violet'], [0.02, -0.42, 'violet'], [0.2, -0.4, 'violet']];
const lunarpride = lunarFace({ white: '#f0eef0', red: '#e44060', orange: '#f08838', yellow: '#e8cc34', green: '#88b854', blue: '#5cb8dc', violet: '#9468cc' }, (x, w, ax) => {
  if (disc(ax - 0.25, w + 0.06, 0.125, 0.055) < 0) return 'white';
  if (min(line(ax, w + 0.22, 0, 0, 0.045, 0.045, 0.02), line(ax, w + 0.22, 0, 0, 0.045, -0.045, 0.02)) < 0) return 'blue';
  for (const [a, b, c] of lunarStrokes) if (line(x, w, a, b - 0.03, a, b + 0.03, 0.026) < 0) return c;
});

// Dreadkeys: Altered Ego: paint spattered through the clear base.
const egoSplats = (paints, names, r, seed, k = 6) => { const f = speck(names, k, r, seed); return { paints, mark(x, y, z, m) { if (m === 'body') return f(x, y, z); } }; };
const egolime = egoSplats({ lime: '#94d024', dark: '#2c4c14' }, ['lime', 'lime', 'dark'], 0.34, 5, 4.4);
const egostars = egoSplats({ orange: '#e8942c', pale: '#8ca4e0', white: '#d8dcf0' }, ['pale', 'orange', 'white'], 0.15, 3);
const egomurder = egoSplats({ red: '#d42c1c', gold: '#d8b820' }, ['red', 'red', 'gold'], 0.18, 7, 5);
const egodreams = { paints: { ink: '#4c4854', green: '#c0d4bc', lilac: '#d0b0dc' }, mark(x, y, z, m) { if (m !== 'body') return; const n = noise(x * 3, y * 3, z * 3, 9); return n > 0.73 ? 'ink' : n > 0.54 ? 'green' : n < 0.34 ? 'lilac' : undefined; } };
const egopineapple = { paints: { shorts: '#a03c1c', gum: '#c8482c' }, mark(x, y, z, m) { if (m === 'body' && y < -0.68 && disc(x, z - 0.72, 0.46, 0.3) < 0) return z < 0.66 ? 'shorts' : 'gum'; } };

// CYSM: Ice Cube: what is frozen inside.

const iceShield = (x, y) => max(disc(x, y, 0.29, 0.29), (abs(x) * 0.72 - y * 0.7) - 0.24);
const iceMirror = write([['CYSM', -0.42, 0.42, 0.15, 0.09, 0]]);
const icebadge = { paints: { line: clearIce('#6c7a84'), dim: clearIce('#98a6ae') }, mark(x, y, z) {
  if (z < 0.8) return; const d = iceShield(x, y + 0.02);
  if (min(rect(x, y, 0.16, 0.05, 0.01), rect(x, y, 0.05, 0.16, 0.01)) < 0) return;
  if (d < 0) return d > -0.05 ? 'line' : 'dim';
  if (iceMirror(-x, y)) return 'line';
} };
const iceheart = { paints: { heart: '#c42c30' }, mark(x, y, z) { const ax = abs(x), w = y + 0.02; if (z > 0.8 && min(hypot(ax - 0.15, w - 0.1) - 0.17, max(ax * 0.75 + abs(w - 0.02) * 0.66 - 0.23, w - 0.12)) < 0) return 'heart'; } };
const iceDots = [[0, 0, 0.14, 'ink'], [-0.02, 0.32, 0.1, 'blue'], [0.02, -0.33, 0.1, 'blue'], [-0.27, 0.25, 0.055, 'ink'], [0.34, 0.23, 0.055, 'ink'], [-0.24, -0.1, 0.055, 'ink'], [0.31, -0.13, 0.055, 'ink'], [-0.33, -0.3, 0.055, 'ink']];
const icenoface = { paints: { ink: '#1a191d', blue: '#34389c' }, mark(x, y, z) { if (z > 0.8) for (const [a, b, r, c] of iceDots) if (hypot(x - a, y - b) < r) return c; } };

// EchoppCaps: GlassKey: fruit under the clear top, or a cross.
const glassSlices = [[-0.38, 0.5, 0.28], [0.3, 0.46, 0.28], [0.3, -0.02, 0.27], [-0.36, -0.06, 0.29], [-0.38, -0.48, 0.29], [0.33, -0.46, 0.3]];
const glasscitrus = { paints: { flesh: '#f89048', pith: '#fcd4a8' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.9) return;
  for (let i = 5; i >= 0; i--) { const [a, b, r] = glassSlices[i], p = x - a, q = y - b, k = hypot(p, q); if (k < r) return k > r - 0.035 || k < 0.03 || abs(((atan2(q, p) / PI * 4.5) % 1 + 1) % 1 - 0.5) * k < 0.016 ? 'pith' : 'flesh'; }
} };
const glassmelon = { paints: { rind: '#1c5c50', pith: '#dcdc9c', flesh: '#e43c30', seed: '#241c1e' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.9) return;
  for (const [a, b, t] of [[0.3, 0.46, 0.8], [-0.4, 0.42, -0.6], [-0.3, 0.02, 0.2], [0.4, 0.0, 0.7], [-0.4, -0.44, -0.4], [0.26, -0.42, 0.3]]) {
    const p = (x - a) * cos(t) + (y - b) * sin(t), q = (y - b) * cos(t) - (x - a) * sin(t) - 0.12, k = hypot(p, q);
    if (q < 0 && k < 0.34) return k > 0.28 ? 'rind' : k > 0.245 ? 'pith' : hypot(((p * 7 + 9) % 1) - 0.5, ((q * 7 + 9) % 1) - 0.5) < 0.24 ? 'seed' : 'flesh';
  }
} };
const glasscross = { paints: { pale: clearIce('#5cd4dc') }, mark(x, y, z, m) { if (m === 'body' && z > 0.9 && min(rect(x, y + 0.24, 0.2, 0.065, 0.02), rect(x, y + 0.24, 0.065, 0.2, 0.02)) < 0) return 'pale'; } };

// --- Gaia’s Creature: Aubrey
// Black stripes on the tiger in her crown.
const aubreytiger = { paints: { stripe: '#2a2020' }, mark(x, y, z, m) {
  if (m !== 'pet') return;
  const v = V(y, z), ax = abs(x);
  if (stroke(ax, v, [0.42, 0.68, 0.6, 0.66], 0.035) < 0 || stroke(ax, v, [0.4, 0.54, 0.6, 0.48], 0.035) < 0 || stroke(ax, v, [0, 0.92, 0.0, 1.3], 0.04) < 0 || stroke(ax, v, [0.13, 0.96, 0.2, 1.24], 0.035) < 0) return 'stripe';
} };

// Porcus: a grid of white bars with a yellow stripe across the glass and one odd ear, and a mask with a black bar and two pale eyes.
const porcusmondrian = face({ white: '#eceff2', yellow: '#f0b428', blue: '#3a9cc4' }, (x, v, ax, m) => {
  if (m === 'hose') return x < 0 ? 'blue' : undefined;
  if (m === 'ear' || m === 'lobe') return x > 0 ? 'yellow' : undefined;
  if (m !== 'helmet') return;
  if (abs(v - 0.44) < 0.025 || abs(v - 0.2) < 0.025 || (abs(x - 0.36) < 0.025 && v > 0.2)) return 'white';
  if (v > 0.2 && v < 0.33 && x < 0.36) return 'yellow';
  if (x > 0.36 && v > 0.44) return 'blue';
});
const porcustalkative = face({ black: '#26222a', pale: '#e8dcd8' }, (x, v, ax, m) => {
  if (m !== 'helmet') return;
  if (ax < 0.07) return 'black';
  if (disc((ax - 0.42) * 0.9 + (v - 0.36) * 0.4, (v - 0.36) * 0.9 - (ax - 0.42) * 0.4, 0.17, 0.085) < 0) return 'pale';
});

// Hipo: the white spots of a toadstool.
const hiposhroom = { paints: { spot: '#f4eee6' }, mark(x, y, z, m) {
  if (m !== 'helmet') return;
  const a = atan2(x, V(y, z) + 0.1) * 2.2, r = hypot(x, V(y, z) + 0.1) * 3.4, i = round(r), q = a * (i > 3 ? 1.5 : 1), j = round(q);
  return hypot((q - j) * 0.9, r - i) < 0.24 + 0.1 * noise(i * 3.7, j * 5.1, 1, 2) ? 'spot' : undefined;
} };

// Devourer: eyes red above and white below, and a black panel at each side of the red belly.
const devourersumi = face({ white: '#f2eeea', black: '#34323c' }, (x, v, ax, m) => {
  if (m === 'lens') return v < -0.04 || (v > 0.2 && v < 0.54) ? 'white' : undefined;
  if (m === 'body' && ax > 0.42) return 'black';
}, -0.6);

// Pictures on the front of the tall key under the skeleton hands: draw(x, height, front).
const hugface = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'body' ? draw(x, z, y < 0 && abs(y) > abs(x) - 0.02, y) : undefined; } });

const hugmiami = hugface({ pink: '#ff8cc4' }, (x, z, front) => {
  const ax = abs(x), p = (ax - 0.4) * 0.94 + (z - 0.66) * 0.34, q = (z - 0.66) * 0.94 - (ax - 0.4) * 0.34;
  if (front && (disc(p, q, 0.25, 0.17) < 0 || poly(ax, z, [0.02, 0.5, 0.19, 0.24, 0.03, 0.3]) < 0 || disc(ax - 0.38, z - 0.2, 0.055) < 0)) return 'pink';
});

const huggingerbread = hugface({ icing: '#f4f2f4', red: '#ff7464', teal: '#30c4a4', gold: '#fcc86c' }, (x, z, front, y) => {
  if (!front) return abs(x) > abs(y) + 0.02 && abs(abs(x) - abs(y)) < 0.09 ? 'icing' : x < 0 && floor(z * 6) % 2 === 0 ? 'red' : undefined;
  if (abs(y) - abs(x) < 0.09) return 'icing';
  const r = hypot(x + 0.46, z - 0.34), a = atan2(z - 0.34, x + 0.46);
  if (r < 0.2) return sin(a * 4 + r * 14) > -0.1 ? 'red' : 'icing';
  const d = z > 0.42 ? hypot(x - 0.4, z - 0.42) : abs(x - 0.4), k = z > 0.42 ? atan2(z - 0.42, x - 0.4) * 2.2 : z * 9 + (x > 0.4 ? 0 : 3);
  if (z > 0.12 && d < 0.17 && d > 0.1) return 'icing';
  if (z > 0.12 && d >= 0.17 && d < 0.27) return ['red', 'teal', 'gold'][(floor(k) + 9) % 3];
});

const hugporcelain = hugface({ navy: '#4860c4', blue: '#7cacf0' }, (x, z, front, y) => {
  const u = front ? x : (y + 0.1) * (x > 0 ? 1 : -1), w = z - 0.42;
  if (front) {
    const r = hypot(u + 0.06, w - 0.1), a = atan2(w - 0.1, u + 0.06);
    if (r < 0.045) return 'blue';
    if (r < 0.17 + 0.05 * cos(a * 5 + 1.4)) return 'navy';
    if (stroke(u, w, [-0.95, 0.1, -0.7, 0.14, -0.45, 0.0, -0.2, 0.02], 0.026) < 0 || stroke(u, w, [0.1, 0.12, 0.36, 0.08, 0.5, -0.12, 0.42, -0.4], 0.028) < 0) return 'navy';
    if (disc((u + 0.5) * 0.8 + (w + 0.12) * 0.6, (w + 0.12) * 0.8 - (u + 0.5) * 0.6, 0.12, 0.045) < 0 || disc(u - 0.42, w - 0.26, 0.05, 0.14) < 0 || disc(u - 0.68, w + 0.02, 0.1, 0.045) < 0) return 'blue';
  } else if (min(stroke(u, w, [-0.5, -0.3, -0.36, 0.0, -0.44, 0.24], 0.026), stroke(u, w, [0.3, 0.2, 0.5, 0.06, 0.4, -0.16], 0.03)) < 0) return 'navy';
});

// The bear's red cheeks run down in two drips each.
const CARE_BARE_CHEEK = [0.34, 0.12, 0.44, 0.02, 0.62, 0.1, 0.72, 0.02, 0.7, -0.34, 0.6, -0.2, 0.54, -0.36, 0.44, -0.22];

const carebarecheeks = face({ red: '#e03020' }, (x, v, ax, m) => (m !== 'body' && m !== 'eye' && poly(ax, v + 0.08, CARE_BARE_CHEEK) < 0 ? 'red' : undefined));
// More eyes: one on each cheek, one on each side of the chest, one on the forehead.
const kirineriseyes = face({ red: '#d8281c', gold: '#f49c2c' }, (x, v, ax, m) => {
  if (m === 'crest') return disc(x, v - 0.6, 0.075, 0.15) < 0 ? (disc(x, v - 0.6, 0.035, 0.06) < 0 ? 'gold' : 'red') : undefined;
  if (m !== 'body' && m !== 'coat' && m !== 'chest') return;
  const e = min(max(disc(ax - 0.72, v + 0.02, 0.2, 0.15), disc(ax - 0.72, v + 0.12, 0.24, 0.17)), disc(ax - 0.36, v + 0.52, 0.17, 0.09));
  if (e < 0) return min(disc(ax - 0.72, v + 0.03, 0.06), disc(ax - 0.36, v + 0.52, 0.05)) < 0 ? 'gold' : 'red';
});

/** Angle between two directions, 0 … PI. */
const tomatieTurn = (a, b) => abs(a - b - 2 * PI * round((a - b) / (2 * PI)));

const TOMATIESPOTS = [[-1.95, 0.82, 0.11], [-1.72, 0.66, 0.07], [-2.2, 0.9, 0.07], [-2.35, 0.68, 0.09], [-1.2, 0.8, 0.09], [-0.98, 0.92, 0.07], [-1.4, 0.58, 0.11], [-0.62, 0.76, 0.09], [-0.25, 0.9, 0.09], [-0.1, 0.62, 0.07], [0.35, 0.86, 0.1], [-2.75, 0.86, 0.09], [-3.0, 0.64, 0.09], [-1.58, 0.97, 0.06], [-0.8, 0.56, 0.07], [2.75, 0.94, 0.09], [1.6, 0.96, 0.08]];

/** Black spots round the middle, and drips of the same black running out from under the leaves. */
const tomatiewyrm = { paints: { ink: '#1c1a20' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const r = hypot(x, y), a = atan2(y, x);
  for (const [b, h, s] of TOMATIESPOTS) if (hypot(tomatieTurn(a, b) * r, (z - h) * 1.1) < s) return 'ink';
  for (const [b, l, w] of [[-2.5, 0.78, 0.11], [-0.35, 0.74, 0.12], [0.9, 0.8, 0.12], [2.3, 0.75, 0.1]]) if (z > 0.8 && r < l && tomatieTurn(a, b) * r < w * (0.35 + 0.65 * r / l)) return 'ink';
} };

/** Ragged red stripes from the stalk down to the board. */
const tomatieblaze = { paints: { flame: '#d42448', gold: '#f8c834' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const r = hypot(x, y), a = atan2(y, x) + 0.16 * (noise(x * 5, y * 5, z * 5, 4) - 0.5), u = a * 8 / (2 * PI) + 0.3, t = abs(u - round(u));
  return t < 0.12 + 0.05 * noise(x * 9, y * 9, z * 9, 6) ? 'flame' : t > 0.36 ? 'gold' : undefined;
} };

/** Seeds pressed into the icing. */
const jellyseeds = { paints: { seed: '#8c1c24' }, mark(x, y, z, m) {
  if (m !== 'icing') return;
  const [u, w] = flat(x, y, z), i = floor(u * 4.5), j = floor(w * 4.5);
  return hypot(u * 4.5 - i - 0.25 - 0.5 * noise(i * 5.3, j * 2.9, 1, 8), w * 4.5 - j - 0.25 - 0.5 * noise(i * 3.7, j * 6.1, 2, 8)) < 0.13 ? 'seed' : undefined;
} };

/** A gold star and a dark one, cast into the front of the bag. */
const bagStar = (u, w, r) => { const a = atan2(u, w), t = abs(a * 5 / (2 * PI) - round(a * 5 / (2 * PI))) * 2; return hypot(u, w) < r * (1 - 0.55 * t); };
const bagstars = { paints: { gold: { c: '#f4ec70', clear: 0.7 }, dark: '#6c7444' }, mark(x, y, z, m) {
  if (m !== 'body' || y > -0.6 || abs(x) > 0.85) return;
  return bagStar(x + 0.3, z - 0.46, 0.17) ? 'gold' : bagStar(x + 0.62, z - 0.5, 0.15) ? 'dark' : undefined;
} };

const tamagoog = face({ patch: '#ee9e34' }, (x, v, ax, m, _x, y, z) => { if (m === 'body' && (disc(x + 0.86, v - 0.3, 0.22, 0.26) < 0 || disc(x - 0.3, v + 0.72, 0.24, 0.16) < 0 || disc(x - 0.1, v - 0.86, 0.24, 0.12) < 0 || disc(x + 0.9, v + 0.5, 0.16, 0.2) < 0)) return 'patch'; }, -2);
const tamagomoon = face({ gold: '#e8a81c' }, (x, v, ax, m) => { if (m === 'body' && disc(x, v - 0.93, 0.2, 0.17) < 0 && disc(x, v - 1.02, 0.17, 0.16) > 0) return 'gold'; });
const tamagotom = face({ pupil: '#1a181a', fur: '#48484e' }, (x, v, ax, m) => { if (m === 'eye' && disc(ax - 0.36, v - 0.22, 0.11) < 0) return 'pupil'; if (m === 'face' && ax > 0.15 + 0.5 * max(0, 0.34 - v)) return 'fur'; });
const tamagoswirl = face({ pale: '#f8d0cc', stripe: '#ec8088' }, (x, v, ax, m) => { if (m === 'body' && (abs(disc(x - 0.42, v + 0.78, 0.36, 0.2)) < 0.05 || disc(x - 0.46, v + 0.76, 0.14, 0.06) < 0)) return 'pale'; if (m === 'face' && v > 0.33 && (abs(x) < 0.035 || abs(ax - 0.13) < 0.035)) return 'stripe'; });
const takomaul = face({ ink: '#262326' }, (x, v, ax, m) => { if (m === 'body' && (stroke(ax, v, [0, 0.3, 0.05, -0.1], 0.09) < 0 || stroke(ax, v, [0.9, 0.24, 0.62, 0.12, 0.5, 0.2], 0.07) < 0 || stroke(ax, v, [0.5, -0.16, 0.3, -0.04], 0.05) < 0 || stroke(ax, v, [0.24, -0.2, 0.42, -0.42, 0.7, -0.46], 0.05) < 0)) return 'ink'; });
const takookami = face({ red: '#b01c34' }, (x, v, ax, m) => { if (m === 'ring' && ax < 0.45) return hypot(x, v - 0.56) < 0.34 ? 'red' : undefined; if ((m === 'body' || m === 'ring') && (poly(ax, v, [0, 0.32, 0.1, 0.3, 0, -0.14]) < 0 || stroke(ax, v, [0.36, -0.3, 0.5, -0.2], 0.045) < 0 || stroke(ax, v, [0.62, -0.36, 0.8, -0.38, 0.96, -0.24], 0.045) < 0)) return 'red'; });
const keymeraspots = face({ dot: '#ec5834' }, (x, v, ax, m) => { if (m === 'body' && disc(ax - 0.14, v - 0.26, 0.085) < 0) return 'dot'; });
const daisyAt = (x, y, cx, cy, r) => { const p = x - cx, q = y - cy, d = hypot(p, q); return d < r * 0.34 ? 'heart' : d < r * (0.86 + 0.26 * cos(atan2(q, p) * 6 + cx * 9)) ? 'petal' : disc(p - r * 0.95, q - r * 0.6, r * 0.34, r * 0.6) < 0 ? 'leaf' : undefined; };
const gertiedaisy = { paints: { petal: { c: '#ffffff', matte: true }, heart: '#f4a814', leaf: '#205c40' }, mark(x, y, z, m) { if (m === 'wing') return 'leaf'; if (m === 'body' && z > 0.2) return daisyAt(x, y, 0.48, -0.5, 0.36) ?? daisyAt(x, y, 0.56, 0.6, 0.2) ?? daisyAt(x, y, -0.36, -0.76, 0.23); } };
const rexpatches = face({ patch: '#64488c' }, (x, v, ax, m) => { if (m === 'body' && (rect(x - 0.58, v - 0.44, 0.24, 0.2, 0.12) < 0 || rect(x + 0.6, v - 0.46, 0.24, 0.21, 0.12) < 0)) return 'patch'; });
const rexdrips = { paints: { cream: '#eef4f0' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'body' && v > 0.52 - 0.12 * cos(x * 9 + 0.6) - 0.08 * sin(x * 17) && y < 0.62) return 'cream'; } };
const rexfringe = face({ hair: '#2c2a30', stitch: '#50705a' }, (x, v, ax, m, _x, y, z) => { if (m === 'face' && v > 0.02 - 0.09 * abs((((x * 4.6) % 1) + 1) % 1 - 0.5) * 2) return 'hair'; if (m === 'body' && x > 0.7 && z > 0.2 && (abs(y - 0.02) < 0.03 && abs(z - 0.72) < 0.28 || abs(y) < 0.14 && abs(abs(z - 0.72) - 0.13) < 0.035)) return 'stitch'; }, -9);
const tsunekogaze = (low) => face({ light: '#f8fcfa', low }, (x, v, ax, m) => { if (m !== 'eye') return; const p = x - (x > 0 ? 0.43 : -0.43); if (disc(p + 0.07, v - 0.12, 0.05) < 0) return 'light'; if (disc(p, v + 0.05, 0.09, 0.045) < 0) return 'low'; }, -1);
const tsunekoshine = tsunekogaze('#7cd0bc'), tsunekomauve = tsunekogaze('#a88894');
const rettoleaf = face({ leaf: '#2c9478', pale: '#e4ece0' }, (x, v, ax, m) => { if (m === 'belly' && disc(x - 0.06, v + 0.9, 0.2, 0.08) < 0) return 'leaf'; if (m === 'ear' && disc(ax - 0.75, v - 0.9, 0.09) < 0) return 'pale'; });
const synthEyes = (x, y, w, h, r) => disc(abs(x) - w, y - h, r) < 0;
const synthhapster = synthFace({ ink: '#1e1614' }, (x, y) => ((abs(hypot(x, y + 0.02) - 0.47) < (x < 0.1 ? 0.075 : 0.045) && !(x > 0.12 && y > 0.12)) || synthEyes(x, y, 0.16, 0.14, 0.085) || stroke(x, y, [-0.24, -0.12, -0.12, -0.24, 0.08, -0.25, 0.24, -0.13], 0.05) < 0 ? 'ink' : undefined));
const synthbinge = synthFace({ ink: '#1e1414' }, (x, y) => (disc(abs(x + 0.1) - 0.11, y - 0.06, 0.045) > 0 && (line(x, y, -0.28, -0.1, -0.22, 0.34, 0.1) < 0 || line(x, y, 0.02, -0.1, 0.06, 0.28, 0.09) < 0 || disc(x + 0.04, y + 0.1, 0.36, 0.15) < 0 || line(x, y, 0.26, -0.14, 0.42, -0.24, 0.07) < 0 || line(x, y, -0.22, -0.42, 0.04, -0.44, 0.04) < 0) ? 'ink' : undefined));
const synthsadster = synthFace({ glow: '#2f6e38' }, (x, y) => (abs(hypot(x, y) - 0.46) < 0.05 || synthEyes(x, y, 0.16, 0.14, 0.08) || stroke(x, y, [-0.24, -0.24, -0.1, -0.1, 0.1, -0.12, 0.22, -0.26], 0.045) < 0 ? 'glow' : undefined));
const synthvortex = { paints: { ink: '#1c1a1e' }, mark(x, y, z, m) {
  if (z < 0.62) return y < -0.5 && (disc(x + 0.5, z - 0.42, 0.06) < 0 || disc(x + 0.3, z - 0.34, 0.07) < 0 || disc(x + 0.12, z - 0.44, 0.05) < 0) ? 'ink' : undefined;
  if (m !== 'top') return; if (max(abs(x), abs(y)) > 0.6 && y < 0.1) return 'ink';
  const r = hypot(x, y - 0.06), f = r / 0.27 + atan2(y - 0.06, x) / (2 * PI); return r < 0.05 || (r < 0.47 && f - floor(f) < 0.4) ? 'ink' : undefined;
} };
const synthquery = synthFace({ white: '#f2f0f4' }, (x, y) => (stroke(x, y, [-0.1, 0.32, 0.02, 0.42, 0.15, 0.32, 0.12, 0.14, 0.01, 0.0, 0.01, -0.14], 0.065) < 0 || disc(x - 0.01, y + 0.36, 0.08) < 0 ? 'white' : undefined));
const synthcurls = synthFace({ white: '#f4f0ec' }, (x, y) => (abs(hypot(x - 0.27, y - 0.26) - 0.12) < 0.065 || stroke(x, y, [-0.36, 0.06, -0.42, -0.14, -0.28, -0.38], 0.075) < 0 || stroke(x, y, [-0.16, 0.38, -0.16, 0.14, 0.0, -0.04, -0.02, -0.34], 0.085) < 0 ? 'white' : undefined));
const synthjam = { paints: { white: '#f0ecf6', grape: '#8c30cc' }, mark(x, y, z, m) {
  if (m === 'top' && z > 0.8) return disc(x + 0.12, y - 0.1, 0.3, 0.13) < 0 || (x < -0.38 && y > -0.12) || disc(x - 0.2, y - 0.62, 0.42, 0.14) < 0 || disc(x - 0.5, y + 0.56, 0.2, 0.12) < 0 ? 'white' : undefined;
  return z > 0.44 + 0.22 * sin(4 * x + 2.6 * y) ? (x < -0.6 && y > -0.2 ? 'white' : 'grape') : undefined;
} };
const synthmidas = synthFace({ glint: { c: '#b4a68c', flake: '#ece4d4', density: 0.35 } }, (x, y) => (synthEyes(x, y, 0.23, 0.28, 0.115) || stroke(x, y, [-0.3, -0.1, -0.24, -0.23, -0.06, -0.25, 0.12, -0.21, 0.32, -0.13], 0.085) < 0 ? 'glint' : undefined));
const synthcopper = { ...synthmidas, paints: { glint: { c: '#bc8450', flake: '#f2cc98', density: 0.35 } } };
const synthshreds = synthFace({ grey: '#8e929c' }, (x, y) => ((x > -0.24 && hypot(x + 0.28, y + 0.34) > 0.72 + 0.05 * sin(9 * x)) || (x < -0.36 && y > 0.12 && y - 0.12 < 0.9 * (-0.3 - x) + 0.16) || (x < -0.44 && y < -0.06) ? 'grey' : undefined));
const synthfly = synthFace({ line: '#e6e650' }, (x, y) => (stroke(x, y, [-0.2, -0.26, -0.06, 0.02, 0.12, 0.2, 0.42, 0.28], 0.065) < 0 ? 'line' : undefined));
const synthflyred = synthFace({ line: '#f6b85c', dusk: '#7c2c74' }, (x, y) => (stroke(x, y, [-0.02, 0.44, -0.06, 0.2, 0.04, 0.04, 0.06, -0.2], 0.05) < 0 ? 'line' : stroke(x, y, [0.18, 0.14, 0.12, -0.04, 0.16, -0.2], 0.05) < 0 ? 'dusk' : undefined));
const synthclouds = synthFace({ cloud: '#f4f0f2' }, (x, y) => (abs(x + 0.03) < 0.05 + 0.46 * abs(y - 0.02) ? 'cloud' : undefined));
const synthfroth = synthFace({ foam: '#f6eef0' }, (x, y) => (disc(x + 0.28, y - 0.2, 0.2, 0.17) < 0 || disc(x - 0.06, y - 0.02, 0.22, 0.2) < 0 || disc(x - 0.4, y + 0.16, 0.16, 0.26) < 0 || disc(x + 0.02, y - 0.26, 0.4, 0.06) < 0 ? 'foam' : undefined));
const synthoasis = synthFace({ sun: '#f4c440' }, (x, y) => ((x > -0.36 && x < 0.0 && y > 0.14) || abs(y - 0.06 - 0.03 * sin(7 * x)) < 0.13 || disc(x - 0.02, y + 0.3, 0.2, 0.17) < 0 ? 'sun' : undefined));
const synthoasisday = { ...synthoasis, paints: { sun: '#fba85c' } };
const synthbubble = synthFace({ pink: '#ec7c94' }, (x, y) => (synthEyes(x, y, 0.17, 0.26, 0.085) || stroke(x, y, [-0.34, 0.0, -0.2, -0.2, 0, -0.27, 0.2, -0.2, 0.34, 0.0], 0.06) < 0 ? 'pink' : undefined));
/** Dark threads that branch through the resin, thicker in a few places. */
const synthvein = (vein) => ({ paints: { vein }, mark: (x, y, z) => (abs(noise(x * 2.6 + 3, y * 2.6, z * 2.6, 21) - 0.5) < 0.05 * noise(x * 1.7, y * 1.7, z * 1.7, 8) ** 2 * 1.7 ? 'vein' : undefined) });
const synthgrape = synthvein('#8c2c94'), synthsherbert = synthvein('#b01c64');
const synthmucus = synthFace({ rust: '#b4603a', speck: '#4c5a34' }, (x, y) => (synthEyes(x, y, 0.25, 0.26, 0.12) || stroke(x, y, [-0.32, -0.08, -0.2, -0.26, 0, -0.32, 0.2, -0.26, 0.32, -0.08], 0.085) < 0 ? 'rust' : disc(x + 0.03, y - 0.04, 0.045) < 0 || disc(x - 0.12, y + 0.06, 0.035) < 0 || disc(x - 0.32, y - 0.5, 0.05) < 0 || disc(x + 0.48, y + 0.1, 0.05) < 0 ? 'speck' : undefined));
const synthhoney = synthFace({ blue: '#6496bc' }, (x, y) => (synthEyes(x, y, 0.22, 0.27, 0.11) || stroke(x, y, [-0.36, -0.06, -0.16, -0.18, 0.1, -0.23, 0.36, -0.22], 0.07) < 0 ? 'blue' : undefined));
const synthcocoa = { ...synthsky, paints: { sky: '#6e6455' } };
const synthbanana = { paints: { ink: '#1c1a1c', yellow: '#f0d834' }, mark(x, y, z, m) {
  if (m !== 'top' || z < 0.8) return y < 0 && (disc(x - 0.44, z - 0.45, 0.13, 0.2) < 0 || line(x, z, 0.02, 0, 0.14, 0.7, 0.08) < 0 || (z > 0.6 && x > 0.1 && x < 0.62)) ? 'ink' : disc(y - 0.1, z - 0.42, 0.2, 0.24) < 0 ? 'ink' : undefined;
  if (disc(abs(x - 0.06) - 0.07, y - 0.08, 0.035) < 0 || line(x, y, 0.0, -0.04, 0.12, -0.04, 0.025) < 0) return 'ink';
  if (disc(x + 0.12, y - 0.36, 0.26, 0.13) < 0 || (y < -0.12 + 0.16 * sin(5.5 * x + 2.6) && y > -0.52 + 0.1 * sin(4 * x))) return 'yellow';
  return (x > 0.18 && y > 0.2 + 0.4 * (0.5 - x)) || (x > 0.2 && y < -0.36) ? 'ink' : undefined;
} };

const rettonoface = face({ mark: '#b874d0' }, (x, v, ax, m) => { if (m === 'face' && (disc(ax - 0.47, v - 0.72, 0.07, 0.13) < 0 || disc(ax - 0.46, v - 0.0, 0.08, 0.2) < 0)) return 'mark'; });
const rettococo = face({ white: '#f2eee8' }, (x, v, ax, m) => { if ((m === 'body' || m === 'face') && v > -0.42 && (disc(ax - 0.26, v - 0.71, 0.075) < 0 || (v < 0.22 && v < 0.33 - 0.3 * abs(ax - 0.3) - 0.12 * ax && rect(x, v - 0.24, 0.76, 0.58, 0.42) < 0))) return 'white'; });
const rettopatch = face({ white: '#fcf0f2', blush: '#f8907c' }, (x, v, ax, m) => { if (m !== 'body' && m !== 'face') return; if (disc(x - 0.49, v - 0.4, 0.24, 0.34) < 0) return 'white'; if (disc(ax - 0.58, v - 0.12, 0.1, 0.05) < 0) return 'blush'; });
const rettofroggie = face({ dot: '#141614', brow: '#f0e4d0' }, (x, v, ax, m) => { if (m === 'ear' && disc(ax - 0.74, v - 0.9, 0.07) < 0) return 'dot'; if (m === 'body' && disc(x, v - 0.87, 0.12, 0.05) < 0) return 'brow'; });

export const ART11 = {
  synthspiral, synthjack, synthmoon, synthsky, synthterm, synthhapster, synthbinge, synthsadster, synthvortex, synthquery, synthcurls, synthjam, synthmidas, synthcopper, synthshreds, synthfly, synthflyred, synthclouds, synthfroth, synthoasis, synthoasisday, synthbubble, synthgrape, synthsherbert, synthmucus, synthhoney, synthcocoa, synthbanana, phagesplat, frumpwhite, frumppurple, frumpsun, frumpsanta, frumpcola,
  lazydots, lazydrops, lazyjack, lazyneon, royalsoul, royalchaos, royalhallow, royalblossom, royalbeast, primeribbon, primeduo,
  primeglacier, primetiger, primehype, flakechroma, flakespike, flakeichor, flakekekkai, flakesakura, primesublime, primemcfly,
  primeaeon, primebeach, primevoid, fruitpanels, fruitquarter, fruitwind, fruitfilm, fruitcopper, frumpzpoison, frumpzbond,
  frumpzspyro, frumpzcyber, frumpzspooky, gatekeepervines, dollfacestitch, dollfaceclown, dollfaceaku, dollfacesnorkel, droidpanels,
  droidscales, droidhide, droidcrease, droidgrain, reimaginedskrik, reimaginedghosts, reimaginedcaptain, reimaginedwaves,
  reimagineddino, timbersprinkles, timbersnow, timberfall, timbernight, timberivy, leafydankbow, lunaroni, lunarfunguy, lunarrebuild,
  lunarboro, lunarpride, egolime, egostars, egomurder, egodreams, egopineapple, icebadge, iceheart, icenoface, glasscitrus,
  glassmelon, glasscross, aubreytiger, porcusmondrian, porcustalkative, hiposhroom, devourersumi, hugmiami, huggingerbread,
  hugporcelain, carebarecheeks, kirineriseyes, tomatiewyrm, tomatieblaze, jellyseeds, bagstars, tamagoog, tamagomoon, tamagotom,
  tamagoswirl, takomaul, takookami, keymeraspots, gertiedaisy, rexpatches, rexdrips, rexfringe, tsunekoshine, tsunekomauve,
  rettoleaf, rettonoface, rettococo, rettopatch, rettofroggie,
};
