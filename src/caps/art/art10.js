// Painted artwork for the sculpts in models18.js and models19.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line } from '../../render/sdf.js';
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

const LETTER = { N: [0, -1, 0, 1, 1, -1, 1, 1], O: [0, 1, 1, 1, 1, -1, 0, -1, 0, 1], T: [0, 1, 1, 1, 0.5, 1, 0.5, -1], F: [1, 1, 0, 1, 0, -1, 0, 0.1, 0.8, 0.1], R: [0, -1, 0, 1, 1, 1, 1, 0.1, 0, 0.1, 1, -1], S: [1, 1, 0, 1, 0, 0, 1, 0, 1, -1, 0, -1], A: [0, -1, 0.5, 1, 1, -1], L: [0, 1, 0, -1, 1, -1], E: [1, 1, 0, 1, 0, 0, 0.8, 0, 0, 0, 0, -1, 1, -1], I: [0.5, 1, 0.5, -1], P: [0, -1, 0, 1, 1, 1, 1, 0, 0, 0] };

const write = (rows) => (x, w) => { for (const [word, a, b, k, h, tilt] of rows) for (let i = 0; i < word.length; i++) { const p = x - a - i * k * 1.45, q = w - b - tilt * x; if (stroke(p / k, q / h, LETTER[word[i]], 0.16) < 0) return true; } return false; };

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// --- KeyCravings: Uruk-Key ---------------------------------------------------------------------

const urukpatina = { paints: { copper: '#94583e' }, mark(x, y, z, m) { return m === 'body' && noise(x * 5, y * 5, z * 5, 7) + 0.4 * noise(x * 12, y * 12, z * 12, 3) > 0.8 ? 'copper' : undefined; } }; // art

// --- Level caps: Lurker -----------------------------------------------------------------------

const lurkerobey = { paints: { red: '#b42438', white: '#dfe2f0' }, mark(x, y, z, m) { if (m === 'jaw' || m === 'tooth') return 'white'; if (m === 'hole') return x < 0 ? 'white' : undefined; if (m !== 'body') return; if (disc(x, y + 0.42, 0.42, 0.3) < 0 && abs(x) < 0.12 - y * 0.5) return 'red'; const [u, w] = flat(x, y, z); return noise(u * 4.2, w * 4.2, 1, 11) > 0.66 ? 'red' : undefined; } }; // art

// --- Nightcaps: Eggface v3 ------------------------------------------------------------------------

/** An open painted eye at (±a, b): pupil, ring, white. */
const eggfaceeye = (ax, v, a, b, iris) => { const r = hypot(ax - a, v - b - 0.01); return r < 0.038 ? 'ink' : r < 0.092 ? iris : 'white'; };
/** A clown in black and white: streaked hair, ringed eyes, a ruff below. */
const eggfaceclown = (night) => face({ white: '#ecebe8', ink: '#1a191c', grey: '#77767a', dusk: '#4a494d' }, (x, v, ax, m) => {
  if (m === 'eye') return eggfaceeye(ax, v, 0.29, 0.28, 'grey');
  if (hypot(x, v - 0.06) < 0.13) return 'ink';
  if (disc(ax - 0.29, v - 0.28, 0.21, 0.125) < 0 || stroke(ax, v, [0.1, 0.43, 0.28, 0.51, 0.48, 0.44], 0.035) < 0 || line(ax, v, 0.29, 0.18, 0.27, -0.04, 0.035) < 0) return 'ink';
  if (night && hypot(ax - 0.3, v - 0.57) < 0.055) return 'ink';
  if (stroke(ax, v, [0, -0.13, 0.12, -0.1, 0.34, -0.14, 0.42, -0.1], 0.045) < 0) return 'ink';
  if (line(ax, v, 0, -0.26, 0.12, -0.25, 0.025) < 0) return night ? 'ink' : 'grey';
  const f = disc(x, v - 0.1, 0.6, 0.66);
  if (f < -0.035 && v < 0.62) return 'white';
  if (night && abs(hypot(x + 0.05, v - 0.7) - 0.17) < 0.045 && v > 0.62) return 'white';
  if (f < 0.02) return 'ink';
  if (v < -0.3 && v > -0.78 && ax < 0.78) return abs(sin(atan2(x, v - 0.2) * 13)) > 0.72 || v < -0.72 ? 'ink' : 'white';
  if (night) { if (v < -0.78) { for (const [a, b] of [[-0.5, -0.98], [0, -1.02], [0.5, -0.98]]) if (abs(x - a) + abs(v - b) + 1.6 * min(abs(x - a), abs(v - b)) < 0.15) return 'white'; return 'dusk'; } return abs(sin(ax * 17 + 2 * sin(v * 4))) > 0.86 ? 'white' : 'dusk'; }
  return sin((v + 0.7 * ax) * 21 + 2 * sin(ax * 6)) > 0.1 ? 'ink' : 'white';
}, -9);
const eggfaceragdoll = eggfaceclown(false); // art
const eggfacenightingale = eggfaceclown(true); // art

/** Black lacquer cut through to an oil-slick base, the same on both sides of the face. */
const eggfaceslick = (iris, tint, seed) => face({ ink: '#17161a', white: '#d8d4d8', iris, violet: '#7a6ad0', teal: '#46b49c', gold: '#c29a38', rose: '#cc5c78', sea: '#3c7ccc' }, (x, v, ax, m) => {
  if (m === 'eye') return eggfaceeye(ax, v, 0.29, 0.28, 'iris');
  if (disc(ax - 0.29, v - 0.28, 0.2, 0.12) < 0 || (m === 'lip' && v < -0.12)) return 'ink';
  const f = disc(x, v - 0.1, 0.6, 0.66), c = tint(x, v, f);
  if (m === 'nose') return c;
  if (abs(f - 0.02) < 0.035) return c;
  const k = f < 0 ? sin(ax * 15 + 3 * sin(v * 9 + seed)) : sin((ax * (seed === 7 ? 1 : 0.35) + v * 0.8) * 13 + 3.4 * sin(ax * 4 + v * 2 + seed));
  return k > (f < 0 ? 0 : 0.35) ? c : 'ink';
}, -9);
const eggfaceviolet = eggfaceslick('#c080d0', (x, v) => (v > 0.5 ? 'violet' : v > 0.02 ? (abs(x) < 0.12 ? 'sea' : 'teal') : v > -0.7 ? 'gold' : 'violet'), 3); // art
const eggfacegreen = eggfaceslick('#7cd44c', (x, v, f) => (f < 0.05 ? 'rose' : v < -0.75 ? 'teal' : v < -0.2 ? 'sea' : x < 0 ? 'gold' : 'violet'), 7); // art

const eggfacefire = face({ skin: '#f0c49c', ink: '#1a181b', teal: '#3c9ca0', white: '#ecebe8', iris: '#8c84d8', pink: '#ec7084', shade: '#a47860', flame: '#e8842c', cream: '#f0d8b8', ember: { c: '#54180f', flake: '#d8542c', density: 0.3 } }, (x, v, ax, m) => {
  if (m === 'eye') return eggfaceeye(ax, v, 0.29, 0.28, 'iris');
  if (stroke(ax, v, [0.1, 0.45, 0.28, 0.53, 0.5, 0.45], 0.045) < 0) return 'ink';
  if (disc(ax - 0.29, v - 0.28, 0.2, 0.12) < 0) return v > 0.3 ? 'teal' : 'ink';
  const q = disc(x, v + 0.22, 0.3, 0.2);
  if (q < 0) return q < -0.07 ? (v < -0.24 ? 'flame' : 'ember') : 'ink';
  if (hypot(ax - 0.4, v - 0.06) < 0.1) return 'pink';
  const f = disc(x, v - 0.08, 0.56, 0.68);
  if (f < -0.02 && v < 0.68) return 'skin';
  if (f < 0.03) return 'ink';
  if (v < -0.72) return abs(((x + 9) % 0.26) - 0.13) < 0.06 || v > -0.77 ? 'ink' : 'cream';
  if (v < -0.42 && ax < 0.45) return 'shade';
  if (ax > 0.86) return x > 0 ? 'ember' : 'ink';
  return sin((ax + 0.3 * v) * 30 + 2 * sin(v * 7)) > 0.35 ? 'ink' : 'teal';
}, -9);

// --- PrimeCaps: Xenolurv ------------------------------------------------------------------------------

const xenorelic = face({ bone: '#c49a74', dark: '#8c6248', amber: { c: '#e8742c', glow: '#e8742c' } }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const p = ax - 0.3, q = v - 0.56 + 0.1 * p;
  if (disc(p, q, 0.14, 0.07) < 0) return 'amber';
  if (disc(p, q, 0.2, 0.12) < 0 || disc(ax - 0.05, v - 0.52, 0.03, 0.05) < 0) return 'dark';
  return v > 0.26 + 0.25 * x * x ? 'bone' : undefined;
});
const xenosugar = face({ white: '#ecebf0', ink: '#1d1a20', pink: '#e0306c', gold: '#f0b428', blue: '#2c50c0', green: '#2ca878', orange: '#ec7c2c' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const p = ax - 0.38, q = v - 0.5, r = hypot(p, q), a = atan2(q, p);
  if (r < 0.06) return 'gold';
  if (r < 0.14 + 0.05 * cos(a * 8)) return 'pink';
  if (disc(x, v - 0.36, 0.07, 0.085) < 0) return disc(x, v - 0.36, 0.035, 0.045) < 0 ? 'ink' : 'blue';
  if (disc(x, v - 0.78, 0.09, 0.06) < 0) return 'pink';
  if (abs(hypot(x, v - 0.56) - 0.16) < 0.025 && v > 0.58) return 'orange';
  if (abs(r - 0.25) < 0.02 && abs(sin(a * 2.5)) > 0.35) return v > 0.5 ? 'blue' : p > 0 ? 'orange' : 'green';
  if (hypot(ax - 0.12, v - 0.17) < 0.035 || hypot(x, v - 0.1) < 0.035) return 'green';
  return disc(x, v - 0.4, 0.73, 0.6) > 0 || disc(ax - 0.44, v - 0.07, 0.2, 0.13) < 0 ? 'ink' : 'white';
});
const xenolamps = face({ lamp: { c: '#ff5c24', glow: '#ff5c24' }, mist: '#9c9698', wire: '#a83038', dark: '#2c2629' }, (x, v, ax, m) => {
  if (m === 'knob') return hypot(x, v + 0.3) < 0.06 ? 'dark' : undefined;
  if (m !== 'visor') return;
  if (hypot(ax - 0.36, v - 0.5) < 0.055) return 'lamp';
  if (abs(hypot(x - 0.02, v - 0.24) - 0.24) < 0.02 && x > 0.1) return 'wire';
  return noise(x * 2.6, v * 2.6, 1, 6) > 0.55 ? 'mist' : undefined;
});
const xenomilk = face({ cream: '#e8d8c8', coral: '#e88068', mint: '#8cc4b4', rose: '#d8a498' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const r = hypot(x, (v - 0.44) * 1.2), k = (((atan2(v - 0.44, x) / (2 * PI) + r * 2.6 + 0.12 * noise(x * 5, v * 5, 1, 2)) % 1) + 1) % 1;
  return r < 0.05 ? 'mint' : k < 0.3 ? 'coral' : k < 0.55 ? 'cream' : k < 0.75 ? 'rose' : k < 0.86 ? 'mint' : 'cream';
});
const xenocross = face({ ink: '#1d1a18' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const p = ax - 0.38, q = v - 0.58;
  return min(line(p, q, -0.08, -0.08, 0.08, 0.08, 0.026), line(p, q, -0.08, 0.08, 0.08, -0.08, 0.026), stroke(ax, v, [0, 0.17, 0.3, 0.19, 0.45, 0.24], 0.028), line(ax, v, 0.45, 0.33, 0.47, 0.17, 0.024)) < 0 ? 'ink' : undefined;
});

// --- Ritual Master: Blind Watcher ------------------------------------------------------------------------

const watchernight = face({ ink: '#17161a', cream: '#ecdfa4' }, (x, v, ax, m) => (m === 'body' ? (rect(x, v - 0.26, 0.8, 0.62, 0.4) < 0 ? 'ink' : 'cream') : undefined), -9);
const watchernug = face({ gold: { c: '#b8a458', metal: true } }, (x, v, ax, m, X, y, z) => (m !== 'eye' && hypot(x * 0.9, v - 0.3) < 0.62 && noise(x * 3.2, v * 3.2, 1, 9) + 0.5 * max(0, 0.4 - ax) > 0.56 ? 'gold' : undefined));
const watchertarnish = face({ gold: { c: '#a08c60', metal: true } }, (x, v, ax, m) => (m !== 'eye' && abs(disc((ax - 0.4) * 0.98 - (v - 0.26) * 0.17, (v - 0.26) * 0.98 + (ax - 0.4) * 0.17, 0.31, 0.39)) < 0.035 ? 'gold' : undefined));
const watcherredead = { paints: { umber: '#7c5430', ochre: '#a87c44', soot: '#241c1a', slate: '#4c5450', tooth: '#a8a890', gum: '#141214' }, mark(x, y, z, m) { // art
  const v = V(y, z), ax = abs(x), n = N(y, z);
  if (m !== 'body') return m === 'eye' ? 'gum' : 'soot';
  if (n > 0.1 && disc(x, v + 0.42, 0.31, 0.22) < 0) { const q = v + 0.42; return disc(x, q, 0.26, 0.17) < 0 && abs(((x + 9) % 0.1) - 0.05) > 0.013 && abs(q) > 0.02 ? 'tooth' : 'gum'; }
  const a = atan2(x, v - 0.3), k = noise(a * 7 + 1.2 * sin(hypot(x, v) * 6), hypot(x, v - 0.3) * 2.6, y * 2, 4) + 0.12 * sin(a * 30 + 4 * sin(v * 5));
  return k > 0.7 ? 'ochre' : k > 0.5 ? 'umber' : k < 0.2 ? 'slate' : undefined;
} };

// --- SodieCaps: Sheetfaced Pilgrim --------------------------------------------------------------------------

/** How far a point is from the folds: down the middle, inner edge, outer edge. */
const sheetfolds = (x, v) => { const ax = abs(x); return [min(line(x, v, 0, 0.9, 0, 0.04, 0), stroke(ax, v, [0, 0.04, 0.12, -0.3, 0.26, -0.8, 0.3, -1.2], 0)), stroke(ax, v, [0.7, 0.9, 0.7, 0.5, 0.68, 0, 0.7, -0.5, 0.74, -1.2], 0)]; };
const sheetfright = face({ ink: '#1b1a1d', white: '#eeeeea' }, (x, v, ax, m, X, y, z) => {
  if (m !== 'body') return;
  const [a, b] = sheetfolds(x, v), w = 0.03 + 0.05 * noise(x * 4, v * 5, 1, 3), side = ax > 0.76 ? abs(((y + 9.1) % 0.42) - 0.21) - 0.01 : 9, d = min(a, b, side);
  return d < w ? 'ink' : d < w + 0.045 ? 'white' : undefined;
}, -9);
const sheettrinket = face({ copper: { c: '#a8603c', metal: true } }, (x, v, ax, m) => { const [a, b] = sheetfolds(x, v); return m === 'body' && min(a, b) < 0.085 ? 'copper' : undefined; }, -9);
const sheetmictlan = face({ violet: '#8c44e0', cyan: '#3cc8dc', yellow: '#f0dc1c', pink: '#d82c94', orange: '#f08c30', white: '#ecebe8' }, (x, v, ax, m, X, y, z) => {
  if (m === 'body') { const [a, b] = sheetfolds(x, v); return a < 0.045 ? 'violet' : ax < 0.8 && b < 0.045 ? 'cyan' : ax > 0.7 && abs(N(y, z) + 0.02) < 0.05 ? 'yellow' : ax > 0.7 && abs(N(y, z) + 0.26) < 0.05 ? 'pink' : undefined; }
  const r = hypot(ax - 0.35, v - 0.34);
  return r < 0.055 ? 'pink' : r < 0.14 ? 'orange' : 'white';
}, -9);
const sheetgalaxy = face({ star: '#dce048', pale: '#8c90e0', deep: '#3c3c94' }, (x, v, ax, m) => {
  const p = abs(ax - 0.35), q = abs(v - 0.33);
  if (m !== 'body') return min(p * 3 + q, p + q * 3) < 0.17 ? 'star' : 'pale';
  return v < 0.1 && noise(x * 5, v * 3.4, 1, 8) > 0.56 ? 'pale' : noise(x * 26, v * 26, 1, 2) > 0.8 ? 'deep' : undefined;
}, -9);

// --- Nightcaps: Eggface v1.ii ---------------------------------------------------------------------------------

const smooth01 = (t) => { const c = max(0, min(1, t)); return c * c * (3 - 2 * c); };

/** Up and out of the sloping top of the key, which is all face. */
const eggtop = (y, z) => [y * cos(0.32) + (z - 1.05) * sin(0.32), (z - 1.05) * cos(0.32) - y * sin(0.32)];

const eggfacemakeup = { paints: { white: '#ecebe8', brow: '#54484a', lash: '#26202a', teal: '#1c8470', pink: '#d8147c' }, mark(x, y, z, m) { // art
  const [v, n] = eggtop(y, z), ax = abs(x); if (n < -0.2) return;
  if (m === 'lip' || disc(x, v + 0.21, 0.28, 0.12) < 0) return 'pink';
  if (m === 'eye') return v > 0.27 ? 'lash' : 'teal';
  if (hypot(x + 0.42, v + 0.02) < 0.045 || stroke(ax, v, [0.16, 0.34, 0.32, 0.4, 0.52, 0.36], 0.03) < 0) return 'lash';
  if (stroke(ax, v, [0.12, 0.46, 0.3, 0.53, 0.54, 0.48], 0.035) < 0) return 'brow';
  return 'white';
} };
const eggfacearcade = (() => { // art
  const dots = speck(['yellow', 'blue', 'orange', 'violet', 'mist'], 3.4, 0.3, 21), big = [[0, 0.7, 0.21, 0.13, 'green'], [-0.46, 0.72, 0.15, 0.1, 'blue'], [0.48, 0.74, 0.14, 0.13, 'mist'], [-0.52, 0.02, 0.09, 0.09, 'yellow'], [0.5, 0.02, 0.13, 0.12, 'orange'], [-0.44, -0.5, 0.2, 0.17, 'mist'], [0.48, -0.32, 0.1, 0.12, 'mist'], [-0.06, -0.68, 0.12, 0.09, 'yellow'], [0.26, -0.6, 0.13, 0.11, 'blue'], [0.08, -0.44, 0.07, 0.06, 'orange']];
  return { paints: { green: '#3cb48c', blue: '#2c80d0', yellow: '#d0c838', orange: '#e87c34', violet: '#7c40b8', mist: '#626c84', pink: '#d8187c' }, mark(x, y, z, m) {
    const [v, n] = eggtop(y, z); if (n < -0.2) return dots(x, y, z);
    if (m === 'eye') return x < 0 ? 'blue' : 'violet'; if (m === 'nose') return v < 0.34 ? 'pink' : undefined;
    for (const [a, b, p, q, c] of big) if (disc(x - a, v - b, p, q) < 0) return c;
  } };
})();
const eggfaceurban = { paints: { peach: '#ec7c5c', pink: '#f0989c', orange: '#f49c50', ink: '#1a181c', blue: '#7088d0', dusk: '#5c5890', slate: '#4c6480', moss: '#6c9c88' }, mark(x, y, z, m) { // art
  const [v, n] = eggtop(y, z), ax = abs(x);
  if (m === 'eye') return 'orange';
  if (n > -0.22 && ax < 0.6) { const k = noise(x * 13, v * 1.5, 1, 5) + 0.16 * smooth01((0.3 - v) * 3) + 0.1 * smooth01((ax - 0.3) * 4); return k > 0.8 && v < 0.42 ? 'ink' : k < 0.2 ? 'moss' : noise(x * 4, v * 2, 1, 3) > 0.62 ? 'pink' : v > 0.5 && x < 0 ? 'orange' : 'peach'; }
  if (n > -0.3) { const q = (((v + 9) % 0.2) - 0.1); return hypot(ax - 0.68, q) < 0.055 ? 'blue' : 'ink'; }
  const k = (hypot((ax > 0.7 ? y + 0.1 : x), z - 0.35) / 0.13) % 3;
  return k < 1 ? 'dusk' : k < 2 ? 'ink' : 'slate';
} };
// Poured paint: thin lines that never quite cross.
const eggfacefund = { paints: { ink: '#2a282a', grey: '#8c847c', gold: '#a08c64' }, mark(x, y, z) { // art
  const a = 2.6 * noise(x * 1.5, y * 1.5, z * 1.5, 8), s = sin((x * 0.8 + y * 0.5 - z * 0.6 + a) * 15), w = noise(x * 1.3, y * 1.3, z * 1.3, 15);
  return s > 0.72 - 0.9 * max(0, w - 0.35) ? 'ink' : s > 0.35 - 0.5 * max(0, w - 0.35) ? (w > 0.66 ? 'gold' : 'grey') : undefined;
} };

// --- Unbranded.caps: Sleepy --------------------------------------------------------------------------------

/** Up and out of the cat's flat face, which leans back less than most. */
const catface = (y, z) => [y * cos(0.42) + (z - 0.94) * sin(0.42), (z - 0.94) * cos(0.42) - y * sin(0.42)];

const sleepyhearts = {
  paints: { ink: '#1f1c20', blush: '#a02c38' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const ax = abs(x), [v, n] = catface(y, z);
    if (n > -0.08) return disc(ax - 0.27, v + 0.21, 0.07, 0.11) < 0 ? 'blush' : undefined;
    if (ax < abs(y) || z > 0.92) return;
    const p = abs(y + 0.02), q = z - 0.56;
    return hypot(p - 0.09, q - 0.08) < 0.115 || (q < 0.08 && q > -0.24 && p < 0.19 + 0.75 * (q - 0.03)) ? 'ink' : undefined;
  },
};
const sleepyagate = { paints: { gold: { c: '#c89c38', metal: true }, dark: '#8c6c24' }, mark(x, y, z, m) { // art
  const [v, n] = catface(y, z); if (m !== 'body' || n < -0.1) return;
  const e = 0.06 * noise(x * 14, v * 14, 1, 3);
  for (const [a, b, r] of [[0.16, 0.36, 0.1], [0.08, -0.04, 0.1], [0.36, 0.42, 0.08], [-0.46, 0.46, 0.09], [0.12, -0.36, 0.09]]) if (hypot(x - a, v - b) < r + e - 0.02) return noise(x * 22, v * 22, 2, 5) > 0.6 ? 'dark' : 'gold';
} };
/** Torn foil of several colors, thicker in drifts. */
const sleepyfoil = (paints, seed, fill) => {
  const names = Object.keys(paints);
  return { paints, mark(x, y, z, m) {
    if (m === 'eye' || m === 'ear') return;
    const [u, w] = flat(x, y, z), h = noise(u * 11, w * 11, 1, seed), d = noise(u * 2.1, w * 2.1, 2, seed);
    return h > fill - 0.26 * d ? names[floor(noise(floor(u * 5) * 1.7, floor(w * 5) * 2.3, 3, seed) * 97) % names.length] : undefined;
  } };
};
const sleepynoir = sleepyfoil({ gold: '#c8a040', pale: '#e8d07c', rust: '#b85024' }, 4, 0.86);
const sleepymistle = sleepyfoil({ moss: '#5c5c34', amber: '#f0883c', pine: '#4c5040', rust: '#b04c28' }, 9, 0.8);

// --- Archetype: Sýn ----------------------------------------------------------------------------------------------

const syncracks = face({ ink: '#28201c' }, (x, v, ax, m) => (m === 'body' && min(stroke(x, v, [-0.22, 0.2, -0.16, 0.08, -0.24, 0.04, -0.2, -0.06, -0.32, -0.02], 0.022), stroke(x, v, [0.2, 0.2, 0.26, 0.1, 0.2, 0.06, 0.28, -0.04, 0.34, -0.02], 0.022)) < 0 ? 'ink' : undefined));
const syntoxic = face({ ink: '#14604c', drip: '#d4e41c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (rect(x + 0.44, v + 0.4, 0.1, 0.1, 0.05) < 0) return 'drip';
  return min(stroke(x, v, [0.12, 0.2, 0.1, 0.06, 0.02, -0.02, 0.0, -0.12], 0.014), stroke(x, v, [-0.4, 0.2, -0.44, 0.08], 0.014), stroke(x, v, [0.02, -0.02, 0.24, -0.08], 0.012)) < 0 ? 'ink' : undefined;
});
const syncore = face({ violet: '#6c5498', ink: '#1f1c28', pale: '#c4b0dc' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (hypot(x - 0.6, v + 0.5) < 0.06 || hypot(x - 0.6, v + 0.66) < 0.045) return 'ink';
  const edge = disc(x + 0.04, v + 0.04, 0.46, 0.3) - 0.08 * (noise(x * 6, v * 6, 1, 2) - 0.5);
  if (edge < 0) return noise(x * 13, v * 13, 1, 7) > 0.84 ? 'pale' : 'violet';
  return max(abs(x) - 0.36, abs(v + 0.56) - 0.14) < 0 && noise(x * 5, v * 5, 1, 4) > 0.5 ? 'violet' : undefined;
});

// --- Girlycaps Studios: Mecha-01 -----------------------------------------------------------------------------------

const mechaface = (paints, two, more) => ({ paints, mark(x, y, z, m) {
  if (m === 'hair') return two(x) ? 'second' : undefined;
  return m === 'face' || m === 'eye' ? more(abs(x) - 0.38, (y + 0.12) * 0.6 + (z - 0.45) * 0.8 + 0.08, x, m) : undefined;
} });
const mechamiku = mechaface({ second: '#242226', pink: '#f04ca4', pale: '#a8d0c8' }, (x) => abs(x + 0.02) < 0.09, (p, q, x, m) => (m === 'eye' ? (q < -0.09 ? 'pale' : undefined) : disc(p + 0.1, q + 0.26, 0.085, 0.055) < 0 ? 'pink' : undefined));
const mechasumi = mechaface({ second: '#232226', blood: '#cc2c20', pale: '#b8b4b0' }, (x) => x > 0.02, (p, q, x, m) => {
  if (m === 'eye') return q < -0.1 ? 'pale' : undefined;
  return q < -0.14 && q > -0.2 - 0.14 * abs(sin(p * 26 + 1)) && abs(p) < 0.16 ? 'blood' : undefined;
});
const mechaneon = mechaface({ second: '#d8408c', pink: '#d83c7c' }, (x) => x > 0.06, (p, q, x, m) => (m === 'eye' && q < -0.07 ? 'pink' : undefined));

// --- Jelly Key: Enigma Path ---------------------------------------------------------------------------------------------

/** Glass of the rose window, one color a petal from three o'clock round, and of the lancets under it. */
const enigmaglass = (...c) => ({
  paints: Object.fromEntries(c.map((h, i) => ['g' + i, h])),
  mark(X, Y, Z, m) {
    const x = X / 1.1, y = (Y * 0.9 + (Z - 0.68) * 0.435) / 1.1;
    if (m === 'petal') return 'g' + (round(atan2(y - 0.24, x + 0.13) / (PI / 5)) + 10) % 10;
    if (m === 'pane') return 'g' + (10 + (noise(x * 8, y * 5, 1, 3) > 0.52 ? 1 : 0));
  },
});
const enigmadark = enigmaglass('#8c2c9c', '#7c2c9c', '#4c2c9c', '#4c2ca4', '#3c54b0', '#2c74b8', '#2c84b0', '#2c98b0', '#c02c94', '#d02c9c', '#1c5088', '#3c2c8c');
const enigmaspire = enigmaglass('#5c50a0', '#6c4c98', '#7c3c84', '#8c2c58', '#a03048', '#a84430', '#8c7c24', '#6c8c3c', '#3c6ca4', '#4c5ca8', '#6c7c38', '#7c3c5c');
const enigmaprison = enigmaglass('#e02c98', '#d02464', '#d42430', '#e44424', '#f0903c', '#8c1c34', '#b03060', '#f07c34', '#6c3c8c', '#d82c9c', '#c42030', '#5c1430');
const enigmaknight = enigmaglass('#1c5c40', '#1c5034', '#1c5c38', '#2c7c30', '#4c9c2c', '#7cac24', '#a0a42c', '#a8a434', '#2c7ca0', '#2c70a4', '#2c7c3c', '#1c4c44');

// --- okeydokey studio: Spook -----------------------------------------------------------------------------------------------

/** A sweet with XOXO on it, showing through the front between the sleeves. */
const spookheart = (heart, pink) => ({
  paints: { heart, pink },
  mark(x, y, z, m) {
    if (m !== 'body' || y > -0.2 || z > 0.95) return;
    const w = z - 0.62, a = abs(x);
    if (!(hypot(a - 0.12, w - 0.06) < 0.16 || (w < 0.08 && w > -0.32 && a < 0.27 + 0.8 * (w - 0.02)))) return;
    const i = floor((x + 0.22) / 0.11), p = x + 0.165 - i * 0.11, q = w - 0.02;
    if (i < 0 || i > 3 || abs(q) > 0.055) return 'heart';
    return (i & 1 ? abs(hypot(p, q) - 0.035) < 0.017 : min(line(p, q, -0.03, -0.04, 0.03, 0.04, 0.014), line(p, q, -0.03, 0.04, 0.03, -0.04, 0.014)) < 0) ? 'pink' : 'heart';
  },
});
const spooksweetblue = spookheart('#8cc4ec', '#d85cb0'), spooksweetpurple = spookheart('#cc9cf0', '#e03cb0');
const spookdrip = { paints: { violet: '#9c94d4' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'arm') return; const u = abs(x) > abs(y) ? y : x; return z < 0.42 + 0.13 * sin(u * 9 + 1) + 0.06 * sin(u * 21) ? 'violet' : undefined; } };

// --- trmk: Nugget ---------------------------------------------------------------------------------

const nuggetsmoke = canvas({ green: '#3c8c34', blue: '#24406c' }, (x, w, a, z) => {
  const h = noise(x * 3.4, w * 3.4, z * 2, 5), g = noise(x * 2.2 + 7, w * 2.2, z * 2, 9);
  return abs(h - 0.5) < 0.045 && g > 0.42 ? 'green' : g > 0.6 && noise(x * 14, w * 14, 1, 2) > 0.4 ? 'blue' : undefined;
});
const nuggetclub = canvas({ white: '#ecdce0', blue: '#2458a8' }, (x, w) => {
  if (rect(x, w, 0.5, 0.5, 0.12) > 0) return;
  const a = abs(x), stem = max(a - 0.04 - 0.5 * max(0, -w - 0.18) ** 1.2, w - 0.05, -0.38 - w);
  return min(hypot(x, w - 0.2) - 0.16, hypot(a - 0.18, w + 0.06) - 0.16, stem) < 0 ? 'blue' : 'white';
});
/** A four-pointed star: pinched in between its points. */
const nuggetpinch = (p, q) => abs(p) ** 0.6 + abs(q) ** 0.6;

const nuggetstars = canvas({ pink: '#d8449c' }, (x, w) => {
  const p = x - 0.14, q = w - 0.24, u = x + 0.12, k = w + 0.14, a = atan2(u, k);
  return nuggetpinch(p, q) < 0.42 || hypot(u, k) < 0.085 + 0.045 * cos(a * 5) ? 'pink' : undefined;
});

// --- Zorbcaps: Shepherd ------------------------------------------------------------------------------

const shepherdladybug = {
  paints: { ink: '#1f1c20' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const [u, w] = flat(x, y, z), a = u > 3 ? u - 5 : u < -3 ? u + 5 : u;
    if (z < 0.9 && abs(x) > abs(y)) return hypot(a + 0.42, z - 0.34) < 0.12 || hypot(a - 0.24, z - 0.6) < 0.13 || hypot(a - 0.5, z - 0.2) < 0.1 ? 'ink' : undefined;
    const v = V(y, z);
    return hypot(x - 0.62, v - 0.7) < 0.09 || hypot(x + 0.74, v - 0.34) < 0.09 || hypot(x + 0.72, v + 0.72) < 0.1 || hypot(x - 0.1, y - 0.6) < 0.11 || hypot(x + 0.5, y - 0.5) < 0.12 ? 'ink' : undefined;
  },
};

// --- Artkey: Raiji -----------------------------------------------------------------------------------

const raijigira = face({ red: '#a43c24' }, (x, v, ax, m) => {
  if (m === 'belly') return min(hypot(x + 0.1, v + 0.5) - 0.1, hypot(x - 0.24, v + 0.56) - 0.075, hypot(x + 0.4, v + 0.66) - 0.09, hypot(x - 0.02, v + 0.76) - 0.095, hypot(x - 0.4, v + 0.78) - 0.085, hypot(x + 0.26, v + 0.91) - 0.07, hypot(x - 0.18, v + 0.95) - 0.06) < 0 ? 'red' : undefined;
  return m === 'body' && v > 0.3 && noise(x * 5, v * 5, 1, 6) > 0.66 ? 'red' : undefined;
}, -0.6);
const raijicoleus = face({ green: '#94d83c' }, (x, v, ax, m) => (m === 'body' && v > 0.42 && abs(sin(ax * 13 + 1.4 * sin(v * 7))) > 0.72 ? 'green' : undefined), -0.8);

// --- Artkey: Queen -----------------------------------------------------------------------------------

const queenasleep = face({ ink: '#241c24', skin: '#f4d0c4' }, (x, v, ax, m) => {
  if (m !== 'eye' && m !== 'pupil' && m !== 'glint') return;
  const c = v + 0.21 + 0.08 - 2 * (ax - 0.32) ** 2;
  return abs(c) < 0.03 ? 'ink' : 'skin';
});

// --- Lo-Ki Caps: KiBuu -------------------------------------------------------------------------

const kibuucyclops = face({ white: '#ece8e8', blue: '#2c74c8', ink: '#1a1c24', tear: '#4c84a4' }, (x, v, ax, m) => {
  if (m === 'horn' || m === 'body' || m === 'brow') {
    const d = ax - 0.24 * (1 - ((v - 0.62) / 0.4) ** 2);
    if (d < 0 && m !== 'body' || (d < 0 && v > 0.3)) { const r = hypot(x, (v - 0.6) * 0.8); return r < 0.08 ? 'ink' : r < 0.14 ? 'blue' : 'white'; }
    if (disc(x, v - 0.12, 0.05, 0.12) < 0 || disc(ax - 0.68, v + 0.04, 0.055, 0.085) < 0) return 'tear';
  }
}, -0.4);

// --- Craftkey: Mr.Soma ----------------------------------------------------------------------------

const somatuxedo = face({ ink: '#201d20', shirt: '#ece8e4', line: '#241c1c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (abs(hypot(x, v + 0.5) - 0.14) < 0.03 && v < -0.55) return 'line';
  const lapel = v + 0.86 - 0.62 * ax;
  if (ax < 0.16 && v < -0.68 - 0.3 * ax) return 'shirt';
  return lapel < 0 && ax > 0.08 ? (lapel > -0.09 && ax < 0.3 ? 'shirt' : 'ink') : undefined;
}, -0.4);
const somaholly = face({ star: '#d02430', leaf: '#1c7448', berry: '#c81c28', gold: '#f4d830', bow: '#a01c24', line: '#a0705c' }, (x, v, ax, m) => {
  const star = (u, w, r) => hypot(u, w) < r * (0.74 + 0.26 * cos(5 * (atan2(w, u) - PI / 2)));
  if (m === 'hat') {
    if (star(x, v - 0.74, 0.2)) return 'star';
    if (hypot(ax - 0.52, v - 0.56) < 0.085) return 'berry';
    const p = (ax - 0.56) * 0.7, a = v - 0.66; return min(disc(p + a * 0.7, a * 0.7 - p, 0.2, 0.075), disc(p - a * 0.7, a * 0.7 + p, 0.2, 0.075)) < 0 ? 'leaf' : undefined;
  }
  if (m !== 'body') return;
  if (star(x + 0.64, v + 0.54, 0.15)) return 'gold';
  if (abs(v + 0.78) < 0.03 + 0.28 * ax && ax < 0.24) return ax < 0.05 ? 'leaf' : 'bow';
  return abs(hypot(ax - 0.09, v + 0.48) - 0.09) < 0.024 && v < -0.5 ? 'line' : undefined;
}, -0.6);
const somamask = face({ white: '#e8e0e4', rust: '#a4545c', teal: '#7cc8b8', plum: '#3c1c54', orange: '#e0704c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (v < -0.6 && v > -0.78 && ax < 0.24 - 0.8 * (v + 0.6) * -1) return 'teal';
  if (ax < 0.07 && v > -0.62) return 'rust';
  if (ax < 0.17 && v > -0.66) return 'white';
  if (hypot(ax - 0.4, v + 0.36) < 0.29) return 'plum';
  return ax > 0.42 && v < -0.5 && abs(sin((v + 0.6 * ax) * 11)) > 0.8 ? 'orange' : undefined;
}, -0.6);
const somareptile = face({ yellow: '#e4dc4c', ink: '#17151a', dark: '#3c2c78', pale: '#a89cd8' }, (x, v, ax, m, X, y, z) => {
  if (m === 'eye' || m === 'pupil' || m === 'shine') { const p = abs(ax - 0.36), q = abs(v + 0.36); return p < 0.075 - 0.5 * q || (p < 0.035 && q < 0.14) ? 'ink' : 'yellow'; }
  if (m !== 'body') return;
  const h = noise(x * 3.4, v * 3.4, z * 2, 6), d = noise(x * 9, v * 9, z * 5, 7);
  return d > 0.74 ? 'pale' : abs(h - 0.56) < 0.045 || h > 0.7 ? 'dark' : undefined;
}, -0.8);
const somapumpkin = face({ ink: '#2c1410', tooth: '#d8b480', bone: '#dcdce0', band: '#6c34a0', gem: '#d42c24' }, (x, v, ax, m) => {
  if (m === 'hat') {
    if (v < 0.42 && v > 0.3) return hypot(x - 0.44, v - 0.36) < 0.08 ? 'gem' : 'band';
    return disc(ax - 0.17, v - 0.8, 0.085, 0.07) < 0 || (v < 0.7 && v > 0.58 && abs(ax - 0.045) < 0.028) ? 'bone' : undefined;
  }
  if (m !== 'body') return;
  if (abs(v + 0.7 - 0.3 * x * x) < 0.06 && ax < 0.56) return abs(((x + 9.05) % 0.22) - 0.11) < 0.055 ? 'tooth' : 'ink';
  return abs(abs(x) - 0.3) < 0.018 || ax < 0.014 || abs(ax - 0.62) < 0.018 ? 'ink' : undefined;
}, -0.6);

// --- Jelly Key: Analog Archive ----------------------------------------------------------------------

const analogcamoHelper = (paints, seed) => ({ paints, mark(x, y, z, m) { if (m !== 'body' && m !== 'foot') return; const a = noise(x * 1.7 + 4, y * 1.7, z * 1.7, seed), b = noise(x * 1.7, y * 1.7 + 7, z * 1.7, seed + 3), k = Object.keys(paints); return a > 0.58 ? k[0] : a < 0.4 ? k[1] : b > 0.58 ? k[2] : undefined; } });
const analogjungle = { ...analogcamoHelper({ green: '#3c8c34', brown: '#9c5c4c', ink: '#201f22' }, 5) };
const analogacid = { ...analogcamoHelper({ grey: '#8c9298', ink: '#232428', lime: '#c4dc3c' }, 8) };

// --- Jelly Key: Magician Klown ----------------------------------------------------------------

const klownpowder = face({ gold: '#f0cc2c', blue: '#2c50b0' }, (x, v, ax, m) => (m === 'iris' ? (x > 0.42 ? 'gold' : undefined) : undefined));
const klowncracks = { paints: { ink: '#2c3038' }, mark(x, y, z, m) { return 'curl puff quilt check suit body frame'.includes(m) && noise(x * 4.2, y * 4.2 + 3, z * 9, 6) > 0.66 ? 'ink' : undefined; } };
const klownslime = { paints: { slime: { c: '#1ca878', clear: 0.4 }, lime: { c: '#a0d838', clear: 0.3 } }, mark(x, y, z, m) { const v = V(y, z); if (x > 0.16 || !'curl puff lens star frame body finger cuff ruffle pom button'.includes(m)) return; if (m === 'frame') return x < -0.12 ? 'lime' : undefined; return m === 'curl' || m === 'puff' ? (v < 0.3 ? 'lime' : undefined) : v < -0.36 + 0.3 * x ? 'slime' : 'lime'; } };

// --- SodieCaps: Freakjams ---------------------------------------------------------------------------

const freakjason = face({ red: '#d42824', ink: '#1d1b20' }, (x, v, ax, m) => {
  if (m === 'body') return;
  if (m === 'mask') {
    for (const [a, b] of [[-0.46, 0.4], [-0.2, 0.44], [-0.56, -0.1], [-0.5, -0.28], [-0.38, -0.42], [-0.22, -0.5]]) if (hypot(x - a, v - b) < 0.04) return 'ink';
    return line(x, v, -0.24, 0.36, -0.08, 0.26, 0.05) < 0 || line(x, v, -0.56, -0.12, -0.4, 0.0, 0.07) < 0 ? 'red' : undefined;
  }
  return 'skull flesh torn wrap orb'.includes(m) && noise(x * 9 + v * 4, v * 11 - x * 5, 1, 11) > 0.67 ? 'red' : undefined;
}, -0.6);

// --- Bad Habit Caps: The Shade --------------------------------------------------------------------------

const shadeblots = { paints: { ink: '#28272a', wash: '#8c8c8c' }, mark(x, y, z, m) { if (m === 'face') { const h = noise(x * 2.6, y * 2.6 + z * 2, 1, 7); return h > 0.62 ? 'ink' : h > 0.54 ? 'wash' : undefined; } if (m !== 'body') return; return hypot(x - 0.1, (z - 0.2) * 0.8) < 0.13 + 0.05 * sin(z * 20) || speckshade(x, y, z) ? 'ink' : undefined; } };
const speckshade = speck(['ink'], 6, 0.22, 4);

// --- Bogan Caps: Blindbag -----------------------------------------------------------------------------------

const blindbaggoo = (() => { const s = speck(['lime'], 2.6, 0.24, 9); return { paints: { lime: '#a4ec28' }, mark(x, y, z, m) { if (m === 'body' || m === 'bag') return s(x, y, z); return (m === 'tooth' || m === 'gum' || m === 'tongue') && noise(x * 6, y * 6, z * 6, 5) > 0.63 ? 'lime' : undefined; } }; })();

// --- haoN: Slayer ----------------------------------------------------------------------------------------------

const slayerrust = { paints: { green: '#30b824' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'body') return z > 0.5 && noise(x * 3, y * 3, z * 3, 4) > 0.6 ? 'green' : undefined; return m === 'helm' && (hypot(abs(x) - 0.42, v - 0.44) < 0.3) && noise(x * 5, v * 5, 1, 3) > 0.52 ? 'green' : undefined; } };
const slayerlime = { paints: { lime: '#d0dc30' }, mark(x, y, z, m) { const v = V(y, z), ax = abs(x); if (m === 'helm') return line(ax, v, 0.42, 0.34, 0.42, 0.6, 0.045) < 0 || line(ax, v, 0.32, 0.47, 0.52, 0.47, 0.045) < 0 ? 'lime' : undefined; return m === 'body' && noise(x * 4, y * 4, z * 4, 8) > 0.66 ? 'lime' : undefined; } };
const slayerstripes = { paints: { white: '#f0c4cc' }, mark(x, y, z, m) { return m === 'horn' && abs(sin(atan2(V(y, z) - 0.24, abs(x) - 0.5) * 8.5)) > 0.72 ? 'white' : undefined; } };

// --- LandCaps: Barong v2 --------------------------------------------------------------------------------------------

const barongodd = face({ red: '#d83c28', cyan: '#2cb4e0', lilac: '#8c7cc4' }, (x, v, ax, m) => (m === 'ring' || m === 'iris' ? (x < 0 ? 'red' : 'cyan') : m === 'curl' ? 'lilac' : undefined), -0.4);
const barongembers = face({ ember: '#e4641c', dark: '#54283c' }, (x, v, ax, m) => {
  const h = noise(x * 5, v * 3, 1, 6);
  if (m === 'band' && ax < 0.5 && v < 0.6) return h > 0.5 + 0.5 * (v - 0.4) ? 'ember' : undefined;
  return (m === 'face' || m === 'wing' || m === 'lip') && h > 0.66 ? 'dark' : undefined;
}, -0.4);

// --- Mastonon.kaps: ShittierFace ------------------------------------------------------------------------------------------

const shittierstraps = face({ blue: '#3c5cd0', grey: '#a8b8bc', ice: '#d4dce4' }, (x, v, ax, m) => {
  if (m === 'eye') return x < 0 ? 'grey' : 'ice';
  if ((m === 'iris' || m === 'pupil') && x < 0) return 'grey';
  if (m === 'pupil') return 'blue';
  return m === 'body' && min(line(ax, v, 0.86, 0.16, 0.62, -0.36, 0.055), line(ax, v, 0.62, -0.36, 0.6, -1.1, 0.055), line(ax, v, 0.6, -0.98, 1.0, -0.98, 0.05)) < 0 ? 'blue' : undefined;
}, -0.7);
const shittierveins = { paints: { ink: '#1f2a24', violet: '#6c3c94', green: '#58c070' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'lid') return; if (z < 0.24 + 0.05 * sin(x * 4 + y * 3)) return 'violet'; const h = noise(x * 2.4, y * 2.4, z * 1.6, 13); return abs(h - 0.5) < 0.022 || (V(y, z) > 0.66 && h > 0.46) ? 'ink' : undefined; } };

// --- MUBAI: Fluid Mask ----------------------------------------------------------------------------------------------------------

const FLUIDTYPE = { F: [1, 1, 0, 1, 0, -1, 0, 0.1, 0.8, 0.1], L: [0, 1, 0, -1, 1, -1], U: [0, 1, 0, -1, 1, -1, 1, 1], I: [0.5, 1, 0.5, -1], D: [0, 1, 0, -1, 0.7, -1, 1, 0.4, 0.7, 1, 0, 1], G: [1, 1, 0, 1, 0, -1, 1, -1, 1, 0, 0.6, 0], H: [0, 1, 0, -1, 0, 0, 1, 0, 1, 1, 1, -1], T: [0, 1, 1, 1, 0.5, 1, 0.5, -1], S: [1, 1, 0, 1, 0, 0, 1, 0, 1, -1, 0, -1] };
/** Which letter of the word painted on the brim covers this spot, or -1. */
const fluidword = (word, k, x, v) => { for (let i = 0; i < word.length; i++) if (stroke((x + (word.length * k * 1.5 - k * 0.5) / 2 - i * k * 1.5) / k, (v - 0.4) / 0.09, FLUIDTYPE[word[i]], 0.24) < 0) return i; return -1; };
const fluidtoxic = face({ lime: '#b8dc1c', ink: '#1d1c20' }, (x, v, ax, m) => (m === 'brim' ? (fluidword('FLUID', 0.15, x, v) >= 0 ? 'lime' : undefined) : m === 'cap' && ax > 0.5 ? 'ink' : undefined), -0.9);
const fluidghost = face({ red: '#b0241c', ink: '#1d1c20' }, (x, v, ax, m) => {
  if (m === 'brim') return fluidword('FLUID', 0.15, x, v) >= 0 ? 'red' : undefined;
  if (m !== 'mask') return;
  const w = v + 0.55 - 0.34 * (x - 0.1) * (x - 0.1);
  return ax < 0.52 && (abs(w) < 0.022 || (abs(w) < 0.07 && abs(((x + 9) % 0.11) - 0.055) < 0.018)) ? 'ink' : undefined;
}, -0.1);
const FLUIDRAINBOW = ['red', 'orange', 'yellow', 'green', 'blue', 'violet'];
const fluidlights = (grin) => ({ paints: { red: '#dc3430', orange: '#ec8c2c', yellow: '#f0b830', green: '#3cb058', blue: '#3c98dc', violet: '#7c4cb0', white: '#ecebe8', ink: '#1d1c20' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'brim') { const i = fluidword('LIGHTS', 0.13, x, v); return i < 0 ? undefined : FLUIDRAINBOW[i]; }
  if (m === 'disc') { const r = hypot(y + 0.06, z - 0.52); return ['violet', 'white', 'yellow', 'green', 'white', 'red', 'blue'][floor(r / 0.055)]; }
  if (m === 'eye') return x < 0 ? 'white' : undefined;
  if (m === 'drip') return x < -0.4 ? 'green' : x < 0.35 ? 'yellow' : 'blue';
  if (!grin || m !== 'mask') return;
  const w = v + 0.54 - 0.5 * (x + 0.28) * (x + 0.28), a = abs(x + 0.28);
  return a < 0.26 && abs(w) < 0.075 * (1 - a * 2) + 0.02 ? (abs(w) < 0.014 || abs(((x + 9) % 0.09) - 0.045) < 0.014 ? 'white' : 'ink') : undefined;
} });
const fluidlight = fluidlights(false), fluidgrin = fluidlights(true);

export const ART10 = {
  urukpatina, lurkerobey, eggfaceragdoll, eggfacenightingale, eggfaceviolet, eggfacegreen, eggfacefire, xenorelic, xenosugar,
  xenolamps, xenomilk, xenocross, watchernight, watchernug, watchertarnish, watcherredead, sheetfright, sheettrinket, sheetmictlan,
  sheetgalaxy, eggfacemakeup, eggfacearcade, eggfaceurban, eggfacefund, sleepyhearts, sleepyagate, sleepynoir, sleepymistle,
  syncracks, syntoxic, syncore, mechamiku, mechasumi, mechaneon, enigmadark, enigmaspire, enigmaprison, enigmaknight, spooksweetblue,
  spooksweetpurple, spookdrip, nuggetsmoke, nuggetclub, nuggetstars, shepherdladybug, raijigira, raijicoleus, queenasleep,
  kibuucyclops, somatuxedo, somaholly, somamask, somareptile, somapumpkin, analogjungle, analogacid, klownpowder, klowncracks,
  klownslime, freakjason, shadeblots, blindbaggoo, slayerrust, slayerlime, slayerstripes, barongodd, barongembers, shittierstraps,
  shittierveins, fluidtoxic, fluidghost, fluidlight, fluidgrin,
};
