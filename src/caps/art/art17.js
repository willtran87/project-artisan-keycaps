// Painted artwork for the sculpts in models32.js and models33.js. Same format as art.js,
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

// Latrialum's keys: pictures caught in the clear top. u and w run from -1 to 1 across it.
const latriMatte = (paints) => Object.fromEntries(Object.entries(paints).map(([k, f]) => [k, typeof f === 'string' ? { c: f, matte: true } : { ...f, matte: true }]));
const latriTop = (paints, draw, from = 'glass') => ({ paints: latriMatte(paints), mark(x, y, z, m) { return m === from ? draw(x / 0.69, (y - 0.06) / 0.71, x, y, z) : undefined; } });
const latriFog = (u, w, s) => noise(u * 1.0 + 7, w * 1.0 + 7, 1, s) * 0.6 + noise(u * 2.3 + 7, w * 2.3 + 7, 2, s + 3) * 0.28 + noise(u * 5 + 7, w * 5 + 7, 3, s + 5) * 0.12;

/** How deep a point lies inside a drifting trail of points u, w, radius: 1 on its middle line, below 0 outside. */
const latriTrail = (u, w, p) => {
  let best = -9;
  for (let i = 3; i < p.length; i += 3) {
    const dx = p[i] - p[i - 3], dy = p[i + 1] - p[i - 2], t = max(0, min(1, ((u - p[i - 3]) * dx + (w - p[i - 2]) * dy) / (dx * dx + dy * dy)));
    best = max(best, 1 - hypot(u - p[i - 3] - dx * t, w - p[i - 2] - dy * t) / (p[i - 1] + (p[i + 2] - p[i - 1]) * t));
  }
  return best;
};

/** The same trail with its edges blown about. */
const latriSmoke = (u, w, p, seed, amp = 0.2) => latriTrail(u + amp * 2 * (latriFog(u * 2.4, w * 2.4, seed) - 0.5), w + amp * 2 * (latriFog(u * 2.4 + 9, w * 2.4, seed + 1) - 0.5), p);
const latriRidge = (u, w, k, seed) => abs(2 * latriFog(u * k, w * k, seed) - 1);

const adriftTrail = [0.62, 0.95, 0.36, 0.42, 0.45, 0.4, 0.05, 0, 0.3, -0.3, -0.45, 0.2, -0.52, -0.95, 0.12];
const adriftink = latriTop({ foam: '#e4e8e6', haze: '#8ea9b4', blue: '#1b86c4', deep: '#0e4a86' }, (u, w) => {
  const d = latriSmoke(u, w, adriftTrail, 4, 0.22), r = latriRidge(u, w, 3.4, 9);
  if (d > 0.12) return r < 0.2 ? 'foam' : r < 0.36 ? 'haze' : w > 0.2 ? 'blue' : 'haze';
  if (d > -0.3 && w > 0.05) return r < 0.3 ? 'blue' : 'deep';
});

const tempestLoops = [[-0.95, -0.55, 0.12, -0.72, 0.0, 0.12, -0.45, 0.72, 0.09, -0.2, 0.8, 0.06, -0.15, 0.42, 0.08, 0.2, 0.42, 0.15, 0.5, 0.72, 0.18, 0.95, 0.86, 0.12], [-0.8, -0.4, 0.13, -0.3, -0.3, 0.1, 0.15, -0.18, 0.13, 0.42, 0.1, 0.17, 0.5, 0.6, 0.12], [-0.6, -0.7, 0.05, 0.1, -0.82, 0.07, 0.4, -0.78, 0.03], [-0.75, 0.3, 0.05, -0.3, 0.05, 0.05, -0.2, 0.4, 0.07]];
const tempestink = latriTop({ ink: '#0f3f62', wash: '#3a8fbb', thin: '#a9cfdf' }, (u, w) => {
  let d = -9; for (const p of tempestLoops) d = max(d, latriSmoke(u, w, p, 12, 0.13));
  return d > 0.35 ? 'ink' : d > 0 ? 'wash' : d > -0.45 ? 'thin' : undefined;
});

const lamentBlob = [[-0.66, 0.6, 0.3, -0.25, 0.42, 0.54, 0.08, 0.26, 0.42], [0.0, 0.1, 0.24, 0.12, -0.3, 0.13, 0.16, -0.56, 0.16, 0.06, -0.92, 0.07], [0.1, 0.32, 0.16, 0.42, 0.36, 0.08, 0.8, 0.26, 0.04], [0.1, 0.1, 0.14, 0.4, -0.02, 0.07, 0.62, -0.16, 0.035]];
const lamentink = latriTop({ ink: '#2a2263', fold: '#4b419a', dark: '#17133c' }, (u, w) => {
  let d = -9; for (const p of lamentBlob) d = max(d, latriSmoke(u, w, p, 21, 0.11));
  if (d > 0) { const r = latriRidge(u, w * 0.7, 3, 5); return r < 0.13 ? 'fold' : r > 0.42 ? 'dark' : 'ink'; }
});

const styxTrail = [0.78, 0.86, 0.26, 0.45, 0.4, 0.2, 0.1, -0.05, 0.17, -0.25, -0.45, 0.2, -0.75, -0.92, 0.24];
const styxink = latriTop({ foam: '#f0e2dc', haze: '#d2707a', vein: '#4a0c14' }, (u, w) => {
  const d = latriSmoke(u, w, styxTrail, 31, 0.2), r = latriRidge(u, w, 4, 8);
  if (d > 0.1) return r < 0.19 ? 'foam' : r < 0.42 ? 'haze' : undefined;
  if (d > -0.5) return r < 0.09 ? 'foam' : r < 0.16 ? 'haze' : undefined;
  if (latriRidge(u, w, 2.4, 3) < 0.05) return 'vein';
});

const nautCloth = [[-0.72, 0.9, 0.1, -0.52, 0.5, 0.42, -0.1, 0.42, 0.36, 0.3, 0.5, 0.1], [-0.25, 0.2, 0.26, -0.05, -0.04, 0.14, 0.12, -0.3, 0.3, 0.4, -0.5, 0.36, 0.72, -0.8, 0.28]];
const nautink = latriTop({ red: '#e3261f', fold: '#a5120f', pale: '#e9d8d2' }, (u, w) => {
  let d = -9; for (const p of nautCloth) d = max(d, latriSmoke(u, w, p, 41, 0.1));
  if (d > 0) return hypot(u + 0.06, w + 0.02) < 0.24 && latriRidge(u, w, 5, 2) < 0.17 ? 'pale' : latriRidge(u, w * 0.6, 2.6, 7) < 0.12 ? 'fold' : 'red';
});

/** Blots: u, w, radius, paint. The edge of each is torn. */
const splatterBlots = (u, w, list, seed) => { for (const [a, b, r, m] of list) if (hypot(u - a, w - b) < r * (0.1 + 1.6 * noise(u * 12 + 9, w * 12 + 9, r * 9, seed))) return m; };
/** Fine drops, thickest round u = a, w = b. */
const splatterDrops = (u, w, a, b, reach, names, seed) => {
  const k = 9, i = floor(u * k), j = floor(w * k), h = noise(i * 5.7 + 50, j * 3.9 + 50, 1, seed), g = noise(i * 3.1 + 50, j * 7.3 + 50, 2, seed);
  return h > 0.5 + 0.35 * hypot(u - a, w - b) / reach && hypot(u * k - i - 0.5, w * k - j - 0.5) < 0.62 * g + 0.12 ? names[floor(g * 97) % names.length] : undefined;
};

const shoriBlots = [[-0.5, 0.55, 0.16, 'yellow'], [-0.1, 0.5, 0.14, 'yellow'], [-0.12, 0.2, 0.2, 'olive'], [0.02, 0.05, 0.16, 'yellow'], [-0.5, 0.05, 0.14, 'yellow'], [-0.1, -0.35, 0.18, 'olive'], [0.3, 0.75, 0.12, 'yellow'], [-0.75, -0.3, 0.08, 'olive']];
const shoriSwoosh = [[-0.08, 0.72, 0.1, 0.35, 0.72, 0.15, 0.56, 0.3, 0.13, 0.48, -0.2, 0.12, 0.2, -0.65, 0.12, -0.02, -0.95, 0.05], [-0.42, 0.28, 0.07, -0.3, -0.05, 0.08], [-0.5, -0.5, 0.07, -0.2, -0.56, 0.15]];
const shorisplat = latriTop({ yellow: '#d8c61e', olive: '#7f7a1a', cream: '#ece8dc', grey: '#a6a498' }, (u, w) => {
  let d = -9; for (const p of shoriSwoosh) d = max(d, latriSmoke(u, w, p, 6, 0.08));
  return d > 0.1 ? (latriRidge(u, w, 5, 2) < 0.24 ? 'cream' : 'grey') : splatterBlots(u, w, shoriBlots, 3) ?? splatterDrops(u, w, -0.3, 0, 1, ['yellow', 'olive'], 5);
});

const arcusBlots = [[-0.36, 0.48, 0.15, 'yellow'], [-0.52, 0.2, 0.14, 'yellow'], [-0.36, 0.02, 0.24, 'yellow'], [-0.26, -0.26, 0.2, 'yellow'], [-0.6, -0.14, 0.15, 'yellow'], [-0.14, 0.36, 0.26, 'brown'], [-0.55, 0.5, 0.18, 'brown'], [-0.3, 0.16, 0.24, 'brown'], [-0.28, -0.66, 0.24, 'green'], [0.02, -0.56, 0.18, 'green'], [-0.6, -0.52, 0.16, 'green'], [-0.24, -0.9, 0.13, 'green'], [0.46, -0.12, 0.29, 'red'], [0.5, 0.42, 0.24, 'navy'], [0.8, -0.5, 0.2, 'navy']];
const arcussplat = latriTop({ yellow: '#ece018', green: '#22c23c', red: '#e2483a', brown: '#7a3412', navy: '#1c2740' }, (u, w) => splatterBlots(u, w, arcusBlots, 7) ?? splatterDrops(u, w, -0.3, w > -0.3 ? 0.1 : -0.7, 0.7, w > -0.35 ? ['yellow', 'brown', 'red'] : ['green'], 9));

const irisBlots = [[0.12, 0.68, 0.24, 'navy'], [0.32, 0.5, 0.2, 'navy'], [0.28, 0.26, 0.22, 'yellow'], [0.5, 0.05, 0.14, 'yellow'], [0.1, 0.42, 0.12, 'yellow'], [0.62, 0.38, 0.25, 'red'], [0.72, -0.4, 0.16, 'red'], [-0.3, 0.05, 0.26, 'pink'], [-0.2, -0.18, 0.18, 'red'], [0.12, -0.36, 0.34, 'navy'], [0.02, -0.62, 0.22, 'navy'], [-0.75, 0.1, 0.13, 'green'], [-0.34, -0.26, 0.18, 'green'], [-0.55, -0.86, 0.22, 'green'], [-0.12, 0.92, 0.12, 'navy'], [0.5, 0.86, 0.13, 'blue']];
const irissplat = latriTop({ navy: '#181a33', yellow: '#ecd61c', red: '#cc2636', pink: '#c81e5a', green: '#1f9a3c', blue: '#2a3f8c' }, (u, w) => splatterBlots(u, w, irisBlots, 13) ?? splatterDrops(u, w, 0.1, 0, 1.1, u > 0.3 ? ['red', 'pink', 'yellow'] : ['navy', 'green', 'blue'], 4));

const cloud52 = [-0.85, 0.1, 0.16, -0.5, 0.34, 0.27, -0.1, 0.24, 0.24, 0.2, -0.06, 0.2, 0.46, 0.06, 0.13, 0.76, 0.28, 0.33];
const cloudsplat = latriTop({ blue: '#2e9cc8', black: '#14201c', plum: '#3d2340' }, (u, w) => {
  const d = latriSmoke(u, w, cloud52, 17, 0.2), e = latriSmoke(u, w + 0.16, cloud52, 19, 0.3);
  return e > 0.3 && u < 0.88 ? 'black' : d > 0.05 ? 'blue' : e > 0 ? 'plum' : splatterDrops(u, w, 0, 0.2, 0.6, ['blue', 'plum'], 8);
});

const vengeanceBlots = [[-0.72, 0.88, 0.13, 'red'], [-0.55, 0.7, 0.14, 'red'], [-0.46, 0.48, 0.13, 'red'], [-0.7, 0.32, 0.12, 'red'], [-0.3, 0.3, 0.1, 'red'], [-0.12, 0.12, 0.14, 'red'], [0.02, -0.06, 0.15, 'red'], [-0.08, -0.24, 0.12, 'red'], [0.14, -0.3, 0.14, 'red'], [-0.3, -0.5, 0.12, 'red'], [0.2, -0.62, 0.13, 'red'], [0.5, -0.74, 0.12, 'red'], [0.12, -0.86, 0.1, 'red'], [0.72, -0.82, 0.09, 'red']];
const vengeancesplat = latriTop({ red: '#e0282c', smoke: '#b07ab4', mist: '#7c3480', dark: '#2e0c34' }, (u, w) => {
  const m = splatterBlots(u, w, vengeanceBlots, 5) ?? splatterDrops(u + 0, w, -0.1, 0.1, 0.5, ['red'], 6); if (m) return m;
  const r = latriRidge(u * 0.5 - w * 0.2, w * 1.6 + u * 0.5, 1.9, 11);
  return r < 0.035 ? 'smoke' : r < 0.11 ? 'mist' : r > 0.42 ? 'dark' : undefined;
});

/** White gold leaf: small torn flakes, thick along a trail and thinning out beside it. */
const radiantLeaf = (trail, seed, k = 15) => (u, w) => {
  const d = latriTrail(u, w, trail), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7 + 90, j * 3.9 + 90, 1, seed), g = noise(i * 3.1 + 90, j * 7.3 + 90, 2, seed);
  if (h < 0.42 + 0.3 * max(0, 0.6 - d) + (d < -0.6 ? 9 : 0)) return;
  if (abs(u * k - i - 0.5) + abs(w * k - j - 0.5) < 0.35 + 0.6 * g) return ['leaf', 'leaf', 'glint', 'leaf', 'spark'][floor(g * 197) % 5];
};
const radiantBits = { leaf: '#17151f', glint: '#cdbdf2', spark: '#f0d9b0' };
const sonataSpots = [[-0.48, -0.22, 0.13], [-0.16, -0.24, 0.12], [-0.38, -0.42, 0.13], [-0.62, 0.02, 0.09]], sonataBits = radiantLeaf([-0.6, 0.3, 0.16, -0.2, 0.72, 0.36, 0.1, 0.95, 0.3, -0.2, 0.2, 0.2], 3);
const radiantsonata = latriTop({ ...radiantBits, spot: '#f3e6c6' }, (u, w) => { for (const [a, b, r] of sonataSpots) if (hypot(u - a, w - b) < r) return 'spot'; return sonataBits(u, w); }, 'top');
const radiantmirage = latriTop(radiantBits, radiantLeaf([0.1, 0.9, 0.18, -0.2, 0.55, 0.3, -0.3, 0.2, 0.18, -0.36, -0.1, 0.08], 5), 'top');
const wineBits = radiantLeaf([-0.05, 0.95, 0.3, 0.05, 0.4, 0.34, 0.15, -0.1, 0.2, 0.0, -0.45, 0.1], 8);
const radiantwine = latriTop({ leaf: '#a487c4', glint: '#e4dcfa', spark: '#f2dcb4', silk: '#8a1338' }, (u, w) => wineBits(u, w) ?? (latriRidge(u, w, 2.6, 5) < 0.06 && w < 0.4 ? 'silk' : undefined), 'top');
const divinaBits = radiantLeaf([-0.6, -0.12, 0.2, -0.2, 0.1, 0.3, 0.0, 0.5, 0.14, 0.1, -0.05, 0.3, 0.62, -0.2, 0.2], 6);
const radiantdivina = latriTop({ leaf: '#c79fd0', glint: '#f0e6fa', spark: '#f0c890', mist: '#a9bcc2', veil: '#4f7f94' }, (u, w) => divinaBits(u, w) ?? (w < -0.62 + 0.5 * (latriFog(u * 2, w * 2, 3) - 0.5) ? 'mist' : latriRidge(u, w, 2.2, 9) < 0.05 ? 'veil' : undefined), 'top');
const radiantredemption = latriTop(radiantBits, radiantLeaf([-0.1, 0.95, 0.24, -0.16, 0.5, 0.26, -0.2, 0.1, 0.12, -0.12, -0.35, 0.1, -0.16, -0.7, 0.06], 11), 'top');

// Tears and other faces for the bunnies, measured like the outline: x and y from the middle of the window.
const bunnyFace = (paints, draw) => ({ paints: latriMatte(paints), mark(x, y, z, m) { if (m === 'bunny' || m === 'eye' || m === 'mouth') return draw(abs(x), y - 0.02, m); } });
const bunnytears = bunnyFace({ tear: '#1f9fe0' }, (a, q, m) => { if (m !== 'eye' || q < -0.2) { if (min(disc(a - 0.36, q + 0.24, 0.11, 0.05), line(a, q, 0.34, -0.26, 0.33, -0.5, 0.045), line(a, q, 0.4, -0.26, 0.4, -0.38, 0.03)) < 0) return 'tear'; } });
const bunnyblood = bunnyFace({ blood: '#9c1420' }, (a, q, m) => { if (m !== 'eye' || q < -0.22) { if (min(disc(a - 0.33, q + 0.3, 0.13, 0.035), line(a, q, 0.33, -0.3, 0.33, -0.48, 0.032), line(a, q, 0.4, -0.3, 0.41, -0.38, 0.024)) < 0) return 'blood'; } });
const bunnycursed = bunnyFace({ ink: '#1d3a12', smile: '#84c22c' }, (a, q) => (disc(a - 0.31, q + 0.14, 0.068) < 0 ? 'ink' : max(disc(a, q + 0.28, 0.15, 0.15), q + 0.28) < 0 ? 'smile' : undefined));

// What each ghost wears.
const ghostieWear = (paints, draw) => ({ paints: latriMatte(paints), mark(x, y, z, m) { return z > 0.8 ? draw(x * 0.92 - 0.02, y * 0.92, m) : undefined; } });
const ghostieHeart = (p, q, k) => { const a = abs(p) / k, b = q / k; return min(hypot(a - 0.42, b - 0.3) - 0.5, max(a * 0.75 + abs(b) * 0.62 - 0.72, b - 0.3)) < 0; };
const ghostiedragon = ghostieWear({ gold: { c: ['#8a6420', '#d9a93a', '#f6da80'], mix: 'marble', scale: 6 } }, (p, q, m) => (m === 'glass' && min(stroke(p, q, [-0.12, 0.42, -0.2, 0.55, -0.34, 0.62, -0.4, 0.78], 0.04), stroke(p, q, [-0.2, 0.55, -0.16, 0.66], 0.03), stroke(p, q, [0.32, 0.36, 0.36, 0.5, 0.32, 0.6, 0.36, 0.76], 0.04), stroke(p, q, [0.36, 0.5, 0.43, 0.56], 0.03)) < 0 ? 'gold' : undefined));
const ghostielove = ghostieWear({ heart: '#a81230' }, (p, q, m) => (m === 'ghost' && ghostieHeart(p + 0.06, q + 0.2, 0.13) ? 'heart' : undefined));
const ghostiecrown = ghostieWear({ gold: { c: ['#b08a3c', '#f0d488'], mix: 'marble', scale: 6 }, }, (p, q, m) => { const a = (p - 0.2) * 0.97 + (q - 0.52) * 0.2, b = (q - 0.52) * 0.97 - (p - 0.2) * 0.2; return m === 'glass' && b > -0.09 && b < 0.03 + 0.12 * abs(2 * abs(((a / 0.24 + 0.5) * 3 % 1 + 1) % 1 - 0.5)) && abs(a) < 0.14 ? 'gold' : undefined; });
const akumaHorns = [[-0.08, 0.4, -0.1, 0.52, 0.02, 0.6, 0.1, 0.72, 0.13, 0.58, 0.06, 0.47], [0.3, 0.32, 0.36, 0.42, 0.34, 0.56, 0.42, 0.64, 0.47, 0.46, 0.42, 0.28, 0.36, 0.12]];
const ghostieakuma = ghostieWear({ rust: '#b4543c', horn: '#d8242a', gloom: '#1c0c0e', haze: '#6a1a18' }, (p, q, m) => {
  if (m === 'glass') return min(stroke(p, q, akumaHorns[0], 0.045), stroke(p, q, akumaHorns[1], 0.045)) < 0 ? 'horn' : undefined;
  if (m === 'line') return hypot(p - 0.1, q - 0.12) < 0.17 ? 'rust' : undefined;
  if (m === 'ghost') { const d = hypot(p - 0.02, q + 0.02) + 0.25 * (latriFog(p * 6, q * 6, 3) - 0.5); return d < 0.17 ? 'gloom' : d < 0.25 ? 'haze' : undefined; }
});
const ghostiemiku = ghostieWear({ hair: '#3fd0be', tie: '#c21c72', heart: '#eaf4ee' }, (p, q, m) => {
  if (m === 'ghost') return ghostieHeart(p + 0.06, q + 0.2, 0.12) ? 'heart' : undefined;
  if (m !== 'glass') return;
  if (min(disc(p + 0.02, q - 0.45, 0.075), disc(p - 0.4, q - 0.3, 0.075)) < 0) return 'tie';
  if (min(stroke(p, q, [-0.1, 0.5, -0.3, 0.44, -0.55, 0.3], 0.07), stroke(p, q, [0.48, 0.28, 0.55, 0.05, 0.54, -0.3, 0.6, -0.5], 0.075)) < 0) return 'hair';
});

/** A brushed character: strokes of u, w, half-width; it casts a thin shadow and catches light along its upper edge. */
const kanjiBrush = (paints, strokes, k = 0.86, du = 0, dw = 0) => {
  const at = (u, w) => { let d = -9; for (const s of strokes) d = max(d, latriTrail(u, w, s)); return d; };
  return latriTop(paints, (x, y) => {
    const u = (x - du) / k, w = (y - dw) / k;
    if (at(u, w) > 0) return at(u - 0.05, w + 0.07) > 0 ? 'ink' : 'lit';
    if (at(u - 0.05, w + 0.09) > 0) return 'shade';
  });
};
const kanjiheaven = kanjiBrush({ ink: '#1a171a', lit: '#5a4a4c', shade: '#8c1a18' }, [[-0.5, 0.62, 0.1, 0.55, 0.82, 0.13], [-0.78, 0.06, 0.09, 0.8, 0.24, 0.13], [0.08, 0.72, 0.1, 0.02, 0.15, 0.13, -0.25, -0.4, 0.12, -0.75, -0.85, 0.05], [0.06, 0.1, 0.08, 0.35, -0.4, 0.13, 0.85, -0.78, 0.16]]);
const kanjiholy = kanjiBrush({ ink: '#e8edf0', lit: '#ffffff', shade: '#11567c' }, [[-0.5, 0.78, 0.09, 0.5, 0.88, 0.13, 0.1, 0.3, 0.12, -0.75, -0.12, 0.05], [-0.4, 0.5, 0.08, 0.15, 0.15, 0.13, 0.85, -0.12, 0.16], [-0.42, -0.42, 0.08, 0.42, -0.34, 0.11], [0.02, -0.12, 0.1, 0.0, -0.8, 0.11], [-0.7, -0.88, 0.09, 0.75, -0.8, 0.13]]);
const kanjideath = kanjiBrush({ ink: '#9c9a1c', lit: '#cfd04a', shade: '#7c2470' }, [[-0.75, 0.74, 0.12, 0.75, 0.86, 0.13], [-0.3, 0.7, 0.09, -0.5, 0.25, 0.1, -0.82, -0.05, 0.06], [-0.42, 0.28, 0.08, -0.02, 0.3, 0.11, -0.22, -0.3, 0.12, -0.75, -0.85, 0.07], [-0.5, -0.05, 0.08, -0.3, -0.22, 0.08], [0.75, 0.3, 0.11, 0.25, -0.02, 0.09], [0.22, 0.55, 0.11, 0.2, -0.55, 0.12, 0.42, -0.8, 0.12, 0.82, -0.72, 0.12, 0.85, -0.42, 0.06]]);
const kanjilife = kanjiBrush({ ink: '#86c41e', lit: '#c0ee50', shade: '#a9b0a2' }, [[-0.4, 0.8, 0.12, -0.7, 0.2, 0.08], [-0.5, 0.42, 0.1, 0.6, 0.5, 0.12], [-0.42, -0.14, 0.1, 0.5, -0.06, 0.12], [-0.8, -0.8, 0.11, 0.85, -0.72, 0.14], [0.04, 0.95, 0.12, 0.04, -0.75, 0.13]]);
const kanjihana = kanjiBrush({ ink: '#a892c8', lit: '#d0c0e6', shade: '#17133a' }, [[-0.85, 0.6, 0.09, 0.85, 0.7, 0.12], [-0.32, 0.92, 0.11, -0.26, 0.42, 0.08], [0.34, 0.95, 0.11, 0.24, 0.45, 0.08], [-0.25, 0.32, 0.11, -0.5, -0.1, 0.1, -0.95, -0.42, 0.05], [-0.45, -0.1, 0.11, -0.46, -0.9, 0.12], [0.78, 0.12, 0.12, 0.42, -0.12, 0.09, 0.04, -0.28, 0.05], [0.18, 0.32, 0.12, 0.15, -0.55, 0.11, 0.35, -0.82, 0.12, 0.8, -0.78, 0.13, 0.9, -0.42, 0.05]], 0.86);

// KAT: leaf that clings to the back of the cap, and a wave.
const katTop = (paints, draw) => ({ paints, mark(x, y, z) { return z > 0.55 ? draw(x / 0.64, (y - 0.06) / 0.68, z) : undefined; } });
const katLeaf = (trail, seed, k = 0.5) => (u, w) => { const d = latriSmoke(u, w, trail, seed, 0.16), n = latriFog(u * 5.2, w * 5.2, seed + 2); return d > 0 && n > k - 0.12 * d ? (n > k + 0.1 ? 'lit' : 'leaf') : undefined; };
const katGold = { leaf: { c: '#b9852c', metal: true }, lit: { c: '#f0ca60', metal: true } };
const kathaven = katTop(katGold, katLeaf([-0.85, 0.1, 0.24, -0.5, 0.6, 0.34, 0.0, 0.95, 0.3, -0.2, 0.35, 0.3, -0.6, -0.4, 0.16, 0.6, 0.95, 0.2], 3, 0.52));
const katironLeaf = katLeaf([-0.5, 0.4, 0.34, 0.05, 0.9, 0.46, 0.2, 0.3, 0.4, 0.05, -0.2, 0.22], 7, 0.49);
const katiron = katTop({ leaf: { c: '#a8604c', metal: true }, lit: { c: '#eaa890', metal: true }, dark: '#131416' }, (u, w) => katironLeaf(u, w) ?? (latriSmoke(u, w, [0.0, 0.98, 0.5, 0.2, 0.4, 0.4, 0.05, -0.4, 0.24, -0.1, -1.0, 0.12], 5, 0.22) > 0 ? 'dark' : undefined));
const katpearl = katTop(katGold, katLeaf([-0.2, 0.98, 0.26, 0.4, 0.6, 0.36, 0.85, 0.2, 0.34, 0.2, 0.2, 0.14], 9, 0.5));
const katrespite = katTop({ leaf: '#211a14', lit: { c: '#d0a24a', metal: true } }, katLeaf([-0.6, 0.84, 0.24, -0.1, 0.62, 0.44, 0.2, 0.34, 0.3, 0.7, 0.2, 0.16], 23, 0.47));
const katWave = [[-0.05, 0.62, 0.17, -0.42, 0.72, 0.18, -0.68, 0.36, 0.2, -0.45, 0.05, 0.17, -0.2, 0.22, 0.09, -0.36, 0.38, 0.06], [-0.1, 0.62, 0.17, 0.35, 0.58, 0.22, 0.85, 0.44, 0.2], [0.2, 0.5, 0.17, 0.3, 0.0, 0.14, 0.05, -0.5, 0.17, -0.1, -0.95, 0.18], [0.1, -0.5, 0.16, 0.5, -0.62, 0.22, 0.85, -0.5, 0.12], [0.45, 0.2, 0.12, 0.8, 0.12, 0.13]];
const kateimi = katTop({ foam: '#cfeeea', spray: '#58aedb', deep: '#0f2a8c' }, (u, w, z) => {
  if (z < 0.95) return;
  let d = -9; for (const p of katWave) d = max(d, latriSmoke(u, w, p, 15, 0.08));
  const r = latriRidge(u, w, 4.6, 3);
  return d > 0 ? (r < 0.26 ? 'foam' : 'spray') : d > -0.3 && r < 0.09 ? 'spray' : undefined;
});

// The blanks of Ritual Master.
const blankmiami = { paints: latriMatte({ pink: '#e8297e' }), mark: (x, y, z) => (z > 0.56 ? 'pink' : undefined) };
const dropsBlobs = [[-0.32, 0.0, 0.19, 0.17], [0.1, 0.28, 0.18, 0.18], [0.06, -0.34, 0.19, 0.17], [0.37, 0.24, 0.075, 0.08], [0.54, 0.2, 0.065, 0.075], [-0.6, 0.04, 0.065, 0.07], [0.35, -0.38, 0.065, 0.07], [0.5, -0.38, 0.055, 0.06]];
const blankdrops = { paints: latriMatte({ black: { c: '#201f26', flake: '#6a6880', density: 0.06 }, cream: '#f2f2e4', grey: '#a6a4b4', ash: '#64626f' }), mark(x, y, z) {
  if (z > 0.95) for (const [a, b, p, q] of dropsBlobs) if (disc(x - a, y - 0.04 - b, p, q) < 0) return 'cream';
  return z > 0.82 ? 'black' : z > 0.4 + 0.12 * x + 0.05 * sin(5 * y) ? 'grey' : 'ash';
} };
const blankreveal = { paints: latriMatte({ pink: '#f2a4bc' }), mark: (x, y, z) => (z > 1.0 - 1.0 * (y + 0.74) - 0.12 * (1 - min(1, x * x / 0.5)) ? 'pink' : undefined) };
const wailCuts = [[-0.36, 0.54, 0.035, -0.04, 0.12, 0.09, 0.06, 0.0, 0.11, 0.36, -0.42, 0.045, 0.38, -0.56, 0.03], [0.4, 0.56, 0.03, 0.1, 0.16, 0.075, -0.05, -0.02, 0.09, -0.4, -0.46, 0.055]];
const blankwail = { paints: latriMatte({ blood: '#8c1a14' }), mark(x, y, z) {
  if (z < 0.95) return;
  let d = -9; for (const p of wailCuts) d = max(d, latriTrail(x + 0.03 * sin(y * 17), y - 0.08 + 0.03 * sin(x * 19), p));
  return d > 0 ? 'blood' : undefined;
} };

// The Ocularium's eye, seen from the typist's side: p to the right, q up.
const oculariumView = (paints, draw) => ({ paints, mark(x, y, z, m) { if (m !== 'orb') return; const Y = (y - 0.02) / 0.7, Z = (z - 1.02) / 0.7, X = x / 0.7, a = X * 0.96 + Y * 0.28, b = Y * 0.96 - X * 0.28; return draw(a, b * 0.72 + Z * 0.7, Z * 0.72 - b * 0.7); } });
const oculariumpunkn = oculariumView({ black: '#1c1512' }, (p, q) => {
  if (min(disc(abs(p) - 0.36, q - 0.3, 0.2, 0.23), disc(p, q + 0.04, 0.13, 0.15)) < 0) return 'black';
  if (max(hypot(p, q + 0.02) - 0.78, 0.6 - hypot(p, (q - 0.12) * 0.98), q + 0.16 - 0.05 * sin(p * 14)) < 0) return 'black';
});
const summoningLines = Array.from({ length: 9 }, (_, i) => { const a = i * 2 * PI / 9 + 0.2, b = a + 2.15; return [0.92 * cos(a), 0.92 * sin(a), 0.92 * cos(b), 0.92 * sin(b)]; });
const oculariumsummon = oculariumView({ core: '#f0442e', mark: '#a01858', pink: '#f43a9c', gap: '#2a1420', lime: '#a8d838' }, (p, q) => {
  const r = hypot(p, q - 0.02);
  if (r < 0.4) return min(rect(p, q - 0.06, 0.05, 0.2), rect(p, q - 0.1, 0.14, 0.05)) < 0 ? 'mark' : 'core';
  if (r > 0.93 && q < 0) return 'lime';
  if (r < 0.5 || r > 0.84) return 'pink';
  for (const [a, b, c, d] of summoningLines) if (line(p, q, a, b, c, d, 0.052) < 0) return 'pink';
  return 'gap';
});
const oculariumpalantir = oculariumView({ slit: '#f05ad0', glow: '#a02a80' }, (p, q) => { const d = abs(p + 0.04 + 0.06 * q); return d < 0.05 ? 'slit' : d < 0.13 ? 'glow' : undefined; });
const oculariumtears = oculariumView({ pale: '#a6d8f2', deep: '#1c5f9e' }, (p, q) => { const r = latriRidge(p, q, 2.6, 6); return r < 0.07 ? 'pale' : r > 0.36 ? 'deep' : undefined; });

// The titanium lions: every lock of the mane has its own heat color; the face stays one tone.
const lionMetal = (c) => ({ c, metal: true });
const lionLockPaint = (names, paints) => ({ paints, mark(x, y, z, m) {
  if (m !== 'mane') return;
  const v = y * cos(0.45) + (z - 0.92) * sin(0.45), t = hypot(x * 1.02, (v + 0.02) * (v > 0 ? 1.12 : 0.94)) + 0.7 * max(0, 0.8 - z);
  const w = atan2(v + 0.02, abs(x)) * 3.1 + 0.42 * sin(t * 5.4 + 0.6) + 0.5 * noise(x * 1.6, y * 1.6, z * 1.6, 5) + 9.2;
  return names[(floor(w) * 2 + (x > 0 ? 1 : 0)) % names.length];
} });
const lionheat = lionLockPaint(['blue', 'violet', 'gold', 'pink', 'violet'], { blue: lionMetal('#5460a4'), violet: lionMetal('#8258a8'), gold: lionMetal('#b8906c'), pink: lionMetal('#bc6cae') });
const lionsea = lionLockPaint(['teal', 'steel', 'green', 'teal', 'steel'], { teal: lionMetal('#38888c'), steel: lionMetal('#50709c'), green: lionMetal('#58a898') });

// Helmutt Halfhelm: the jaw paint that isn't a part of its own.
const halfhelmtropic = face({ dark: '#17141c' }, (x, v, ax, m) => { if (m === 'jaw' && (abs(hypot(x - 0.06, (v + 0.95) * 1.1) - 0.3) < 0.06 && v > -0.9 || abs(ax - 0.42) < 0.05 && v > -0.75)) return 'dark'; });

// --- Booper-Omniclectic: Monkey v2: Miso, Blanks v2 and Petunia ---
const misoglint = face({ white: { c: '#ffffff', matte: true } }, (x, v, ax, m) => { if ((m === 'eye' || m === 'pupil') && min(disc(ax - (x < 0 ? 0.42 : 0.38), v - 0.31, 0.07), disc(ax - (x < 0 ? 0.52 : 0.48), v - 0.13, 0.04)) < 0) return 'white'; });
const misofire = face({ white: { c: '#ffffff', matte: true }, orange: '#f8a838', red: '#ec3c50' }, (x, v, ax, m) => { if (m !== 'eye' && m !== 'pupil') return; if (min(disc(ax - (x < 0 ? 0.42 : 0.38), v - 0.33, 0.07), disc(ax - (x < 0 ? 0.56 : 0.52), v - 0.12, 0.045)) < 0) return 'white'; if (m === 'eye') return v < 0.04 ? 'orange' : v < 0.17 ? 'red' : undefined; });
const misoStar = (p, q, r) => { const s = (2 * PI) / 5, a0 = atan2(p, q), a = a0 - s * round(a0 / s), h = hypot(p, q), u = h * cos(a), w = abs(h * sin(a)); return u * 0.6 + w * 0.8 - r * 0.6; };
const misostar = face({ red: '#d01c30', pale: '#f6c4c8' }, (x, v, ax, m) => { if (m === 'eye' || m === 'pupil') return misoStar(ax - 0.44, v - 0.2, 0.2) < 0 ? 'red' : 'pale'; if (m === 'body' && misoStar(x - 0.03, v - 0.7, 0.17) < 0) return 'red'; });
const blanksheart = { paints: { line: '#d8c8f0' }, mark(x, y, z, m) { if (m === 'top' && stroke(x, y - 0.09, [-0.05, -0.5, -0.03, -0.36, 0.2, -0.2, 0.4, 0.04, 0.42, 0.22, 0.3, 0.36, 0.13, 0.33, 0.0, 0.16, -0.13, 0.33, -0.3, 0.36, -0.42, 0.22, -0.4, 0.04, -0.24, -0.18, -0.03, -0.36], 0.036) < 0) return 'line'; } };
const blanksflake = { paints: { line: '#fce4ee' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const p = x, q = y - 0.07, s = PI / 4, k = round(atan2(q, p) / s), a = atan2(q, p) - k * s, h = hypot(p, q), u = h * cos(a), w = abs(h * sin(a));
  if (h < 0.1) return h < 0.05 ? undefined : 'line';
  if (k & 1 ? min(max(w - 0.02, u - 0.38), abs(hypot(u - 0.47, w) - 0.085) - 0.022) < 0 : min(max(w - 0.02, u - 0.52), line(u, w, 0.3, 0, 0.42, 0.13, 0.02), hypot(u - 0.52, w) - 0.05) < 0) return 'line';
} };
const blanksalien = { paints: { green: '#28c43c', dark: '#14241c' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const q = y - 0.17, ax = abs(x), d = max(disc(x, q, 0.38, 0.33), poly(ax, q, [0, 0.4, 0.42, 0.4, 0.4, 0, 0.07, -0.33, 0, -0.33]));
  if (d < 0) return min(disc((ax - 0.18) * 0.88 + (q + 0.01) * 0.48, (q + 0.01) * 0.88 - (ax - 0.18) * 0.48, 0.145, 0.085), disc(ax, q + 0.24, 0.05, 0.025)) < 0 ? 'dark' : 'green';
} };
const blankscross = { paints: { red: { c: '#d02c28', matte: true } }, mark(x, y, z, m) { if (m === 'top' && min(line(x, y, -0.36, -0.24, 0.3, 0.44, 0.055), line(x, y, -0.46, 0.3, 0.44, -0.12, 0.045)) < 0) return 'red'; } };
const petuniaglint = face({ white: { c: '#ffffff', matte: true } }, (x, v, ax, m) => { if (m === 'eye' && disc(x < 0 ? x + 0.42 : x - 0.42, v - 0.26, 0.04) < 0) return 'white'; });
const petuniasugar = face({ black: '#1c1a20', purple: '#6c38a0', gold: '#f08c1c' }, (x, v, ax, m, a, y, z) => {
  const p = ax - 0.45, q = v - 0.2, h = hypot(p, q * 0.86);
  if (m === 'eye') return h < 0.055 ? 'black' : undefined;
  if (m === 'flower') return min(hypot(x + 0.17, v - 0.8), hypot(x - 0.13, v - 0.76), hypot(ax - 0.67, v - 0.64)) < 0.09 || (x < -0.03 && x > -0.4) ? 'gold' : undefined;
  if (m !== 'body') return;
  if (h < 0.19 || poly(p, q, [0.1, 0.16, 0.32, 0.22, 0.2, 0.04]) < 0 || poly(p, q, [0.12, -0.02, 0.32, -0.1, 0.1, -0.14]) < 0) return 'black';
  const t = atan2(q, p), s = PI / 5, b = t - s * round(t / s);
  if (hypot(h * cos(b) - 0.235, h * sin(b)) < 0.045) return 'purple';
});

// --- Stupid Fruit: Yaatana v2, Stupid Tree v1 and Flambert ---
const yaatana2chin = face({ lime: '#b8c824' }, (x, v, ax, m) => { if ((m === 'head' || m === 'body') && max(abs(x - 0.02) - 0.2 - 0.03 * v, abs(v + 0.26) - 0.17) < 0) return 'lime'; });
const tree1pupils = face({ glint: '#7c7468' }, (x, v, ax, m) => { if (m === 'eye' && disc(ax - 0.3, v - 0.48, 0.055) < 0) return 'glint'; });
const tree1sherbet = { paints: { yellow: '#f6e894', aqua: '#7ccce0', pink: '#f47c94', navy: '#5c70b8', violet: '#a47cd0' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'socket') return;
  const v = V(y, z), w = 0.5 * (noise(x * 2.5, v * 2.5, z * 2, 3) - 0.5), a = x + w, b = v + w;
  if (b < -0.62) return a < 0 ? 'navy' : a < 0.55 ? 'pink' : 'yellow';
  if (a > 0.12 && b < -0.35 && a > 0.5) return 'pink';
  if (a > 0.2) return 'yellow';
  if (a > -0.08 && b > 0.05) return 'aqua';
  if (a > -0.38 && b < -0.14) return 'pink';
  if (a < -0.7) return 'violet';
} };
const tree1tears = face({ blue: '#2c70b0' }, (x, v, ax, m) => { if (m === 'body' && v < 0.22 && (x < 0 ? abs(x + 0.55 + 0.05 * sin(v * 5)) - 0.09 - 0.03 * sin(v * 9) : abs(x - 0.68 - 0.08 * v) - 0.07) < 0) return 'blue'; }, 0.1);
const tree1log = face({ log: '#74564c', pale: '#a88c84' }, (x, v, ax, m) => { const e = 0.12 * (noise(x * 4, v * 4, 1, 5) - 0.5); if (m === 'body' && max(ax - 0.66, -0.42 - v) + e < 0) return noise(x * 9, v * 3, 2, 7) > 0.62 ? 'pale' : 'log'; }, 0.1);
const flambertspots = { paints: { black: '#2c1a10', gold: '#f8d860' }, mark(x, y, z, m) {
  if (m === 'tongue') return line(x, V(y, z), -0.5, -0.33, -0.3, -0.17, 0.035) < 0 ? 'black' : undefined;
  if (m !== 'body' && m !== 'foot') return;
  const v = V(y, z);
  if (N(y, z) > 0.2 && v > 0.4) { const l = x < 0, p = l ? x + 0.4 : x - 0.42, q = v - 0.68; if (min(line(p, q, -0.2, 0.09, 0.2, -0.1, 0.12), line(p, q, -0.2, -0.13, 0.2, 0.13, 0.12)) < 0) return 'black'; }
  const [u, w] = flat(x, y, z), i = floor(u * 1.9), j = floor(w * 2.8 + (i & 1) * 0.5), g = noise(i * 5.3, j * 3.7, 1, 6), h = noise(i * 2.9, j * 6.1, 2, 6), d = disc(u * 1.9 - i - 0.4 - 0.2 * g, (w * 2.8 + (i & 1) * 0.5 - j - 0.4 - 0.2 * h) * 0.75, 0.32, 0.24);
  if (d < 0) return d < -0.11 ? 'gold' : 'black';
} };

// Blood down from the crown and round the mouth.
const stumpblood = face({ blood: '#a03424' }, (x, v, ax, m) => (m === 'body' && disc(x - 0.2, v - 0.24, 0.56, 0.8) + 0.8 * (noise(x * 5, v * 2.4, 1, 5) - 0.42) < 0 ? 'blood' : undefined));
// Copper rubbed onto the ridges of the bark.
const stumpcopper = { paints: { copper: { c: '#d0845c', metal: true } }, mark(x, y, z, m) { if (m !== 'body') return; const n = N(y, z), u = n > 0.1 ? x : x + (x > 0 ? 1 : -1) * (0.2 - n); return noise(u * 11, V(y, z) * 2.2, 1, 4) > 0.63 ? 'copper' : undefined; } };

// Slime running from the nose to the chin.
const grimacespill = face({ slime: '#a4f02c' }, (x, v, ax, m) => {
  if (m === 'head' && min(disc(x + 0.04, v - 0.18, 0.13, 0.08), disc(x + 0.12, v - 0.1, 0.1, 0.07)) < 0) return 'slime';
  if (m === 'lip' && min(disc(x + 0.14, v - 0.04, 0.12, 0.05), rect(x + 0.18, v + 0.62, 0.27, 0.16, 0.12)) < 0) return 'slime';
  if (m === 'body' && line(x, v, -0.16, -0.82, 0, -1.0, 0.07) < 0) return 'slime';
});
// A clown at the end of the shift: blue lids, run mascara, rouge, yellow hair.
const grimaceclown = face({ blue: '#2c64c8', ink: '#241c1c', rouge: '#c4583c', hair: '#f4d420', white: '#f8f6f4', red: '#d82c24', pupil: '#2c3444' }, (x, v, ax, m) => {
  const X = ax - 0.44;
  if (m === 'eye') return disc(X, v - 0.6, 0.075) < 0 ? 'pupil' : undefined;
  if (m === 'head') {
    if (ax > 0.76 && v > 0.62) return 'hair';
    if (v > 0.74 && disc(X, v - 0.72, 0.26, 0.18) < 0) return 'blue';
    if (disc(X, v - 0.37 - 0.03 * sin(x * 50), 0.22, 0.09) < 0) return 'ink';
    if (disc(ax - 0.8, v - 0.34, 0.12, 0.26) < 0) return x > 0 && disc(ax - 0.78, v - 0.3, 0.05, 0.1) < 0 ? 'white' : 'rouge';
    if (disc(x, v - 0.22, 0.42, 0.1) < 0) return 'red';
  }
  if (m === 'body') {
    if (stroke(x + 0.5, v + 0.93, [-0.16, 0.1, -0.16, -0.1, -0.16, 0, 0.14, 0, 0.14, 0.1, 0.14, -0.1], 0.035) < 0) return 'red';
    if (min(disc(x - 0.4, v + 0.86, 0.12, 0.06), disc(x - 0.22, v + 0.92, 0.05, 0.05)) < 0) return 'white';
  }
}, -1);

// Three colors of feather, and red let run under the point of the quill.
const quillspill = { paints: { red: '#dc1c34', blue: '#38a8dc', yellow: '#f4d420' }, mark(x, y, z, m) {
  const t = ((x + 0.4) * 0.57 + (y + 0.53) * 0.822) / 1.44;
  if (m !== 'top' && m !== 'body') return t > 0.82 ? 'yellow' : t > 0.62 ? 'blue' : undefined;
  return m === 'top' && z > 0.9 && poly(x, y, [-0.58, -0.6, -0.52, -0.2, -0.42, -0.46, -0.2, -0.56]) < 0 ? 'red' : undefined;
} };
// Sheets of opal foil below the feather.
const quillopal = { paints: { green: { c: '#1cb88c', flake: '#8cf4cc', density: 0.2 }, blue: '#1c58c8', teal: '#20849c' }, mark(x, y, z, m) {
  if (m !== 'top' && m !== 'body') return;
  const g = noise(floor(x * 4 + y) * 1.7, floor(y * 5 - x) * 2.3, 1, 6), k = m === 'top' ? 0 : 0.2;
  return g > 0.72 + k ? 'green' : g < 0.2 - k ? 'blue' : g > 0.6 + k ? 'teal' : undefined;
} };
// Coral cast against the blue, corner to corner.
const quillhalf = { paints: { coral: '#f45850', haze: '#d8a8b0' }, mark(x, y, z, m) { if (m !== 'top' && m !== 'body') return; const d = x - 0.32 * y - 0.42; return d > 0.1 ? 'coral' : d > -0.08 ? 'haze' : undefined; } };
// Flecks of rust, thickest low on the right.
const quillrust = { paints: { rust: '#a04c34', dust: '#d8947c' }, mark(x, y, z, m) {
  if (m !== 'top' && m !== 'body') return;
  const g = noise(x * 13, y * 13, z * 13, 5) + (z > 0.9 ? 0.1 : 0) + 0.1 * (x - y);
  return g > 0.92 ? 'rust' : g > 0.82 ? 'dust' : undefined;
} };

// Violet and pink dabs over the back and the skirt.
const hammudab = (x, y, z, seed) => { const [u, w] = flat(x, y, z); return noise(u * 4.2, w * 4.2, 1, seed); };
const hammuspots = { paints: { violet: '#8858a0', pink: '#f084ac' }, mark(x, y, z, m) { if (m !== 'body' || (N(y, z) > 0.15 && V(y, z) > -0.5 && V(y, z) < 0.7)) return; const g = hammudab(x, y, z, 5); return g > 0.68 ? 'violet' : g < 0.24 ? 'pink' : undefined; } };
const hammugreen = { paints: { green: '#1cc474' }, mark(x, y, z, m) { return m === 'body' && N(y, z) < 0.12 && hammudab(x, y, z, 3) > 0.66 ? 'green' : undefined; } };

// Black patches of a poison dart frog, thickest on the crown.
const symbiofrog = { paints: { ink: '#2a2830' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'brow') return; const v = V(y, z), g = noise(x * 4.4, v * 3.4, N(y, z) * 3, 8); return g > (m === 'brow' ? 0.56 : 0.7) ? 'ink' : undefined; } };
const symbiofrogs = { paints: { ink: '#2a1c20' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'brow') return; return noise(x * 13, y * 13, z * 13, 8) > 0.8 ? 'ink' : undefined; } };

// Green strings among the black.
const skoolystrands = { paints: { lime: '#a4cc54' }, mark(x, y, z, m) { if ((m !== 'body' && m !== 'flesh') || (x < -0.1 && y < 0.5)) return; const v = V(y, z); return noise(x * 11 + 3 * sin(v * 4), v * 3, N(y, z) * 2, 4) > 0.64 ? 'lime' : undefined; } };
// Fire in the strings: orange, then olive yellow at the edge.
const skoolyembers = { paints: { gold: '#d0a838', orange: '#d8582c' }, mark(x, y, z, m) {
  if ((m !== 'body' && m !== 'flesh') || (x < 0 && V(y, z) > -0.3)) return;
  const v = V(y, z), g = noise(x * 9 + 3 * sin(v * 4), v * 2.6, N(y, z) * 2, 4);
  return g > 0.68 ? (abs(x) > 0.45 || v < -0.5 ? 'gold' : 'orange') : undefined;
} };

// Short brown dashes, in rows.
const albisonlouis = { paints: { tan: '#a06840' }, mark(x, y, z, m) { if (m !== 'hair' && m !== 'spot') return; const v = V(y, z), i = floor(v * 5), p = x * 5 + (i & 1) * 0.5; return disc(p - round(p) + 0.2 * sin(i * 3), v * 5 - i - 0.5, 0.2, 0.42) < 0 && noise(round(p), i, 1, 3) > 0.3 ? 'tan' : undefined; } };

// Slime over some of the teeth.
const geekgums = face({ lime: '#a8f014' }, (x, v, ax, m) => (m === 'tooth' && noise(x * 5, v * 6, 1, 4) > 0.56 ? 'lime' : undefined));
// One teal plait down the crown.
const geekriver = face({ teal: '#14bca0' }, (x, v, ax, m) => (m === 'crown' && v > 0.52 && ax < 0.24 + 0.1 * sin(v * 9) ? 'teal' : undefined), -0.4);
// Pale green feathers fanned out behind one eye.
const geekfan = face({ mint: '#7cd48c' }, (x, v, ax, m) => (m === 'body' && x > 0.5 && v > 0.05 && sin(atan2(v - 0.36, x - 0.4) * 9) > 0 ? 'mint' : undefined), -0.1);
// Slit pupils, a blue scale on the crown.
const geekreptar = face({ ink: '#1c1a20', blue: '#48b8d0' }, (x, v, ax, m) => (m === 'eye' && disc(ax - 0.39, v - 0.25, 0.045, 0.14) < 0 ? 'ink' : m === 'crown' && disc(x + 0.05, v - 0.86, 0.12, 0.1) < 0 ? 'blue' : undefined), -0.4);

// Holes of a goalkeeper's mask and a red moustache.
const beloogahockey = { paints: { ink: '#2c2a30', red: '#ec3c1c' }, mark(x, y, z, m) {
  const ax = abs(x), w = (y - 0.02) / 0.98;
  if (m === 'face' || m === 'lip') return min(disc(ax - 0.27, w - 0.42, 0.055, 0.065), disc(ax - 0.28, w - 0.64, 0.06, 0.08)) < 0 ? 'ink' : disc(x, w + 0.02, 0.31, 0.11) < 0 ? 'red' : undefined;
  if (y < -0.7 && z < 0.8 && disc(ax - 0.3, z - 0.42, 0.085, 0.05) < 0) return 'ink';
} };

// Purple round the jaw and behind the pane.
const beloogaskeletor = { paints: { purple: '#5c3488' }, mark(x, y, z, m) {
  const ax = abs(x), w = (y - 0.02) / 0.98;
  if (m === 'face' || m === 'cheek') return w < -0.14 && ax > 0.5 - 0.06 * sin(w * 12) ? 'purple' : undefined;
  return m === 'body' && z > 0.62 + 0.42 * max(y, -0.5) + (ax > 0.7 ? 0.12 : 0.06) ? 'purple' : undefined;
} };

// Mr Worldwide: a dark mask over the brows, and a dalmatian's spots.
const worldwidemask = face({ mask: '#2c1c6c' }, (x, v, ax, m) => { if ((m === 'body' || m === 'brow') && max(disc(ax - 0.42, v - 0.1, 0.4, 0.36), 0.08 - ax) < 0) return 'mask'; });
const WORLDWIDE_SPOTS = [[-0.46, 0.46, 0.09], [0.02, 0.3, 0.1], [0.18, 0.72, 0.08], [0.6, 0.38, 0.12], [-0.72, -0.4, 0.12], [-0.3, 0.74, 0.07], [0.5, -0.42, 0.06], [0.28, -0.72, 0.09], [0.86, -0.3, 0.1], [-0.42, -0.74, 0.08], [0.72, -0.72, 0.08], [-0.86, 0.12, 0.08]];
const worldwidespots = face({ ink: '#28262c' }, (x, v, ax, m) => { if (m === 'body' || m === 'muzzle' || m === 'brow' || m === 'base') for (const [a, b, r] of WORLDWIDE_SPOTS) if (disc(x - a, v - b, r, r * 1.2) < 0) return 'ink'; }, -0.4);

// Neko: smile, squint, nose and whiskers are part of the shape ('line' and 'nose'); cheeks, forehead and some eyes differ.
const nekoFox = (paints, cheek) => face(paints, (x, v, ax, m) => {
  if (m === 'line' || m === 'nose') return ax > 0.72 ? 'mark' : 'ink';
  if (m !== 'body') return;
  if (stroke(ax, v, [0.2, 0.46, 0.27, 0.54, 0.22, 0.62], 0.04) < 0 || stroke(ax, v, [0.38, 0.52, 0.43, 0.58, 0.4, 0.66], 0.035) < 0) return 'mark';
  return cheek(x, v, ax);
});
const nekokitsune = nekoFox({ ink: '#34343c', mark: '#c82c34' }, (x, v, ax) => { if (poly(ax, v, [0.58, 0.14, 0.94, 0.24, 0.94, 0.06]) < 0 || poly(ax, v, [0.62, 0.0, 0.92, -0.06, 0.84, -0.24]) < 0) return 'mark'; });
const nekopainful = nekoFox({ ink: '#2c2428', mark: '#f08c7c' }, (x, v, ax) => { if (poly(ax, v, [0.54, 0.16, 0.92, 0.22, 0.92, 0.06]) < 0 || poly(ax, v, [0.6, 0.02, 0.9, -0.06, 0.8, -0.22]) < 0) return 'mark'; });
const nekokurama = nekoFox({ ink: '#2c2020', mark: '#2c2020' }, (x, v, ax) => { if (poly(ax, v, [0.56, 0.2, 0.9, 0.34, 0.92, 0.2]) < 0 || poly(ax, v, [0.58, 0.08, 0.94, 0.12, 0.92, -0.02]) < 0 || poly(ax, v, [0.6, -0.04, 0.92, -0.1, 0.84, -0.24]) < 0) return 'mark'; });
const nekoheart = (x, v) => min(disc(abs(x) - 0.075, v - 0.05, 0.1), poly(abs(x), v, [0, 0.08, 0.165, 0.02, 0, -0.18])) < 0;
// Hearts cover the closed eyes; what sticks out of them takes the colour of the skin.
const nekocupid = face({ ink: '#7c6464', heart: '#f0503c', whisker: '#4c9ce0', nose: '#f48c74', skin: '#fcdccc' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'line' && m !== 'nose') return;
  if (m === 'nose') return 'nose';
  if (nekoheart(ax - 0.44, v - 0.33)) return 'heart';
  if (m === 'line') return ax > 0.72 ? 'whisker' : v < 0.16 ? 'ink' : 'skin';
});
const nekoantique = face({ ink: '#5c3c20', bronze: '#c89048' }, (x, v, ax, m) => { if (m === 'line' || m === 'nose') return ax > 0.72 || v > 0.3 || (ax > 0.2 && v > 0.16) ? 'bronze' : 'ink'; });

// Shiba: painted beads down the hood of one, a red cross on the paw of another.
const shibabeads = face({ red: '#d83c34', blue: '#3474c4', green: '#3cac84', white: '#f4f0ec' }, (x, v, ax, m) => { if (m === 'body' && ax > 0.76 && v < 0.5 && v > -0.55) { const i = floor((v + 0.6) / 0.16), q = (v + 0.6) / 0.16 - i - 0.5; if (hypot(q * 0.16, ax - 0.9) < 0.085) return ['red', 'blue', 'white', 'green'][(i + (x > 0 ? 0 : 2)) & 3]; } }, -0.2);
const shibacross = face({ red: '#d0302c' }, (x, v, ax, m) => { if (m === 'paw' && x > 0 && min(line(x, v, 0.7, -0.84, 0.94, -0.6, 0.035), line(x, v, 0.72, -0.62, 0.92, -0.8, 0.03)) < 0) return 'red'; });

// --- the darumas -----------------------------------------------------------------------------------------
/** A toothed wheel: r out to the teeth, n teeth, spokes. */
const darumaGear = (u, w, r, n, spokes) => { const d = hypot(u, w), a = atan2(w, u); return d < r * (1 + 0.14 * (cos(a * n) > 0 ? 1 : -1)) && d > r * 0.74 || (d < r && abs(sin(a * spokes / 2)) * d < r * 0.14) || abs(d - r * 0.22) < r * 0.12; };
const DARUMA_FUKU = [[-0.75, 0.95, -0.45, 0.75], [-0.95, 0.5, -0.3, 0.5, -0.9, -0.2], [-0.55, 0.2, -0.55, -0.95], [0.0, 0.9, 1.0, 0.9], [0.15, 0.6, 0.85, 0.6, 0.85, 0.25, 0.15, 0.25, 0.15, 0.6], [0.0, -0.1, 0.95, -0.1, 0.95, -0.9, 0.0, -0.9, 0.0, -0.1], [0.5, -0.1, 0.5, -0.9], [0.0, -0.5, 0.95, -0.5]];
const DARUMA_KICHI = [[-0.85, 0.6, 0.85, 0.6], [0, 1.0, 0, 0.15], [-0.6, 0.15, 0.6, 0.15], [-0.55, -0.25, 0.55, -0.25, 0.55, -0.95, -0.55, -0.95, -0.55, -0.25]];
const DARUMA_MATSURI = [[-0.4, 0.95, -0.9, 0.2], [-0.45, 0.75, 0.0, 0.7, -0.5, 0.1], [0.2, 0.9, 0.9, 0.2], [0.75, 0.85, 0.2, 0.25], [-0.45, 0.0, 0.45, 0.0], [-0.8, -0.35, 0.8, -0.35], [0, -0.35, 0, -0.95], [-0.45, -0.6, -0.65, -0.9], [0.45, -0.6, 0.65, -0.9]];
const DARUMA_SUMI = [[0, 1.0, 0, 0.6], [-0.7, 0.85, -0.7, 0.5, 0.7, 0.5, 0.7, 0.85], [-0.75, 0.2, 0.8, 0.2], [-0.65, 0.2, -0.95, -0.8], [0.1, 0.0, -0.45, -0.95], [0.1, -0.3, 0.75, -0.95], [-0.45, -0.1, -0.35, -0.4], [0.6, -0.05, 0.4, -0.35]];
const darumaGlyph = (glyph, x, v, k = 0.23, r = 0.034) => { const u = x / k, w = (v + 0.6) / k; for (const s of glyph) if (stroke(u, w, s, r / k) < 0) return true; return false; };

const DARUMA_DOTS = [[-0.94, 0.3, 0.06], [-0.9, 0.56, 0.06], [0.94, 0.42, 0.055], [-0.98, 0.06, 0.05], [0.96, 0.12, 0.05]];
const darumafuku = face({ ink: '#2c2420', dot: '#ecac34', blue: '#8cc4e4', white: '#f4f2ee' }, (x, v, ax, m) => {
  if (m === 'disc' && darumaGlyph(DARUMA_FUKU, x, v, 0.24, 0.026)) return 'ink';
  if (m === 'eye' || m === 'pupil') { if (x > 0) return min(line(x, v, 0.34, -0.01, 0.52, 0.17, 0.032), line(x, v, 0.34, 0.17, 0.52, -0.01, 0.032)) < 0 ? 'ink' : 'white'; return disc(x + 0.42, v - 0.08, 0.1) < 0 && disc(x + 0.47, v - 0.11, 0.08) > 0 ? 'blue' : 'white'; }
  if (m === 'body') for (const [a, b, r] of DARUMA_DOTS) if (disc(x - a, v - b, r) < 0) return 'dot';
}, -0.6);
const darumakichi = { paints: { ink: '#2c2828', gold: { c: '#e0b044', metal: true } }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'disc') return darumaGlyph(DARUMA_KICHI, x, v, 0.22) ? 'ink' : undefined;
  if (m === 'pupil') return hypot(abs(x) - 0.41, v - 0.08) < 0.075 ? 'ink' : undefined;
  if (m === 'body' && v > -0.35) { const u = x * 3.6, w = y * 3.6, i = floor(u), j = floor(w); if (hypot(u - i - 0.3 - 0.4 * noise(i * 5.7, j * 3.9, 1, 2), w - j - 0.3 - 0.4 * noise(i * 3.1, j * 7.3, 2, 2)) < 0.2) return 'gold'; }
} };
const darumatengu = face({ pale: '#fcd8d0', blue: '#9cd0e0', pink: '#f07c80', ink: '#26242a', white: '#f8f6f2' }, (x, v, ax, m) => {
  if (m === 'disc') return darumaGlyph(DARUMA_MATSURI, x, v, 0.23, 0.028) ? 'pale' : undefined;
  if (m === 'pupil' || m === 'eye') { const d = hypot(ax - 0.42, v - 0.08); return d > 0.055 && d < 0.115 ? 'ink' : 'white'; }
  if (m !== 'body') return;
  if (disc(ax - 0.9, v - 0.56, 0.08) < 0) return 'pink';
  if (v > 0.6 && ax > 0.2 && abs(((ax * 0.8 + v) * 7) % 1 - 0.5) < 0.22 && noise(x * 5, v * 5, 1, 3) > 0.42) return 'blue';
  if (v < 0.3 && ax < 0.98 && noise(x * 6, v * 5, 2, 7) > 0.74) return 'blue';
}, -0.5);
const darumaiwa = face({ pale: '#c8c4c4', orange: '#f08430', ink: '#201e24' }, (x, v, ax, m) => {
  if (m === 'disc') return darumaGlyph(DARUMA_SUMI, x, v) ? 'pale' : hypot(x, v + 0.6) > 0.3 ? (x * 0.6 - v < 0.72 ? 'pale' : 'orange') : undefined;
  if (m === 'claw' && v < -0.68) return 'orange';
  if (m === 'brow' && v < 0.3 && ax > 0.7) return 'orange';
  if (m === 'pupil') return hypot(ax - 0.41, v - 0.08) < 0.07 ? 'ink' : 'orange';
});
const darumapuff = { paints: { lime: '#54e450', ink: '#1c1a1e', skin: '#80584c', bone: '#c0b8b4', hole: '#1c3c2c', red: '#f85440' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'eye' || m === 'pupil') return v > 0.16 ? 'skin' : hypot(ax - 0.43, v - 0.07) < 0.075 ? 'ink' : 'red';
  if (m === 'disc') { if (min(disc(x, v + 0.54, 0.2, 0.16), rect(x, v + 0.74, 0.11, 0.09, 0.03)) < 0) return disc(ax - 0.085, v + 0.56, 0.055) < 0 || (v < -0.7 && abs(ax - 0.045) < 0.014) || disc(x, v + 0.66, 0.025) < 0 ? 'hole' : 'bone'; return; }
  if (m !== 'body') return;
  if (z > 1.12 || N(y, z) < 0) { const u = x * 1.3 + 9, w = (z > 1.12 ? y : y > 0 ? 1.6 - z : z) * 1.3 + 9.2, i = floor(u), j = floor(w), p = u - i - 0.5, q = w - j - 0.5, t = atan2(q, (i + j) & 1 ? p : -p) / (2 * PI) + 0.5, d = hypot(p, q) / 0.3 - t; return abs(d - round(d)) < 0.2 && hypot(p, q) < 0.52 ? 'lime' : undefined; }
  if (noise(x * 5, v * 4, 3, 9) > 0.66) return 'lime';
} };

/** Loose clockwork behind glass: wheels of brass and steel on a dark ground. */
const DARUMA_WHEELS = [[-0.42, 0.26, 0.29, 12, 4, 'brass'], [0.14, 0.42, 0.22, 10, 4, 'steel'], [0.52, 0.2, 0.25, 11, 4, 'pale'], [0.08, 0.1, 0.13, 8, 3, 'brass'], [-0.72, 0.0, 0.14, 8, 3, 'steel']];
const darumaClock = (x, v) => { if (hypot(x - 0.08, v - 0.1) < 0.05 || hypot(x + 0.42, v - 0.26) < 0.06) return 'ruby'; for (const [a, b, r, n, k, p] of DARUMA_WHEELS) if (darumaGear(x - a, v - b, r, n, k)) return p; };
const DARUMA_STAR = Array.from({ length: 10 }, (_, i) => { const a = (PI * i) / 5, r = i & 1 ? 0.135 : 0.32; return [r * sin(a), 0.26 + r * cos(a)]; }).flat();
/** The pane with its painted eyes taken off (pane is the colour of the bare glass) and the picture moved down to it. */
const darumaface = (pane, paints, draw, from) => face({ pane, ...paints }, (x, v, ax, m) => (m === 'eye' ? draw(x, v + 0.17, ax, 'visor') ?? 'pane' : draw(x, v + (m === 'visor' ? 0.17 : 0.12), ax, m)), from);
const darumastar = darumaface('#d0401c', { gold: { c: '#ecc868', metal: true }, dark: '#a82c14' }, (x, v, ax, m) => {
  if (m === 'visor') { const d = poly(x, v, DARUMA_STAR), t = (atan2(x, v - 0.26) / (2 * PI)) * 5; return d < 0.02 ? (d > -0.045 || abs(t - round(t)) < 0.09 ? 'gold' : 'dark') : undefined; }
  if (m === 'rim' && noise(x * 9, v * 9, 1, 3) > 0.56) return 'gold';
  if (m === 'claw' && v < -0.7) return 'gold';
});
const darumaradar = darumaface('#1c9068', { grid: '#0c3c34', red: '#e8402c', lime: '#a0e874' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  if (poly(ax, v, [0, 0.4, 0.09, 0.22, 0, 0.26]) < 0.01) return 'red';
  if (hypot(x + 0.34, v - 0.12) < 0.05 || hypot(x - 0.42, v - 0.2) < 0.05) return 'lime';
  if (abs(((x + 2.11) * 4.5) % 1 - 0.5) > 0.36 || abs(((v + 2) * 4.5) % 1 - 0.5) > 0.36) return 'grid';
});
const darumaferrum = darumaface('#54503c', { brass: { c: '#d8b860', metal: true }, steel: { c: '#c4c8cc', metal: true }, pale: '#f4ecd8', ruby: '#e02c44', bar: '#dcd8c4' }, (x, v, ax, m) => {
  if (m === 'visor') return darumaClock(x, v);
  if (m === 'disc') return darumaGear(x, v + 0.5, 0.22, 16, 4) ? 'bar' : undefined;
}, -0.3);
const darumatictok = darumaface('#4c3c34', { brass: { c: '#d09c5c', metal: true }, steel: { c: '#b8a89c', metal: true }, pale: { c: '#e4c8a0', metal: true }, ruby: '#e84834', bar: '#e0ac68' }, (x, v, ax, m) => (m === 'visor' ? darumaClock(x, v) : m === 'disc' && (darumaGear(x + 0.06, v + 0.44, 0.15, 10, 4) || darumaGear(x - 0.12, v + 0.6, 0.1, 8, 3)) ? 'bar' : undefined));
const darumatobi = darumaface('#f49c34', { deep: '#d8701c', light: '#fcc050', red: '#c02c30', white: '#f8f2ea', skin: '#f8d8b8', ink: '#2c2428', iris: '#6c6880' }, (x, v, ax, m) => {
  if (m === 'visor') {
    if (x > 0.24 && v > 0.0) { const e = disc(x - 0.54, v - 0.2, 0.26, 0.14); if (v > 0.38) return 'ink'; return hypot(x - 0.5, v - 0.2) < 0.075 ? 'ink' : hypot(x - 0.5, v - 0.2) < 0.13 ? 'iris' : e < 0 ? 'white' : e < 0.05 ? 'ink' : 'skin'; }
    const d = hypot(x + 0.3, v - 0.22), s = (atan2(v - 0.22, x + 0.3) + 2.4 * d) * 9 / (2 * PI), t = s - floor(s); return d < 0.07 ? 'ink' : t < 0.2 ? 'deep' : t > 0.72 ? 'light' : undefined;
  }
  if (m === 'disc') { const w = v + 0.5, d = min(rect(x, w + 0.03, 0.2, 0.05, 0.04), disc(x + 0.1, w - 0.03, 0.08), disc(x - 0.02, w - 0.08, 0.09), disc(x - 0.13, w - 0.02, 0.07), disc(x - 0.04, w + 0.1, 0.055)); return d < 0 ? 'red' : d < 0.06 ? 'white' : undefined; }
  if (ax < 0.045 && v < 0 && m !== 'disc') return 'red';
});

const bushidoseiryuu = face({ gold: { c: '#c49c58', metal: true }, ink: '#24242c' }, (x, v, ax, m) => {
  if (m === 'disc') { const r = hypot(x, v + 0.56); if (r > 0.27) return 'gold'; return min(line(x, v, 0, -0.72, 0, -0.42, 0.045), line(abs(x), v, 0.06, -0.72, 0.17, -0.48, 0.042)) < 0 ? 'gold' : undefined; }
  if (m === 'claw' && v > -0.5 - 0.1 * ax) return 'gold';
  if (m === 'guard' && abs(v - 0.02) > 0.24) return 'gold';
}, -0.2);
const bushidoeva = face({ lime: '#5cf08c', red: '#d83c2c', green: '#4cc868' }, (x, v, ax, m) => {
  if (m === 'disc') return stroke(x, v, [-0.2, -0.42, -0.04, -0.42, -0.04, -0.7, -0.2, -0.7, -0.2, -0.42], 0.034) < 0 || stroke(x, v, [0.06, -0.48, 0.14, -0.42, 0.14, -0.7], 0.034) < 0 || line(x, v, 0.06, -0.7, 0.22, -0.7, 0.03) < 0 ? 'lime' : undefined;
  if (m === 'guard' && abs(v - 0.02) > 0.22) return 'green';
}, -0.2);
const bushidotonyoku = face({ gold: { c: '#f4c42c', flake: '#fff088', density: 0.2 } }, (x, v, ax, m) => {
  if (m === 'disc') { const r = hypot(x, v + 0.56); return r > 0.25 || (r > 0.1 && r < 0.16) ? 'gold' : undefined; }
  if (m === 'guard' && abs(v - 0.02) < 0.1) return 'gold';
}, -0.2);
const bushidotictok = face({ gold: { c: '#d8a860', metal: true }, steel: { c: '#c0b8b0', metal: true }, red: '#b43828', ruby: '#d82c44' }, (x, v, ax, m) => {
  if (m === 'disc') return hypot(x - 0.16, v + 0.44) < 0.04 ? 'ruby' : darumaGear(x + 0.05, v + 0.45, 0.14, 10, 4) ? 'gold' : darumaGear(x - 0.03, v + 0.68, 0.14, 12, 4) ? 'steel' : undefined;
  if (m === 'eye' && hypot(ax - 0.42, v - 0.08) < 0.17 && hypot(ax - 0.42, v - 0.08) > 0.12) return 'steel';
  if (m === 'body' && v > 0.75 && abs(hypot(x, v - 0.98) - 0.22) < 0.06) return 'red';
}, -0.2);
const bushidoferrum = face({ bar: '#d8d4c0', ink: '#24262c', blue: '#3444a0' }, (x, v, ax, m) => {
  if (m === 'disc') return darumaGear(x, v + 0.56, 0.22, 14, 4) ? 'bar' : undefined;
  if (m === 'horn' && v > 0.4 && line(ax, v, 0.28, 0.36, 0.4, 0.86, 0.022) < 0) return 'ink';
  if (m === 'guard' && abs(v - 0.02) < 0.08) return 'blue';
}, -0.2);

// --- Fry Guy: tears, cheeks, a mask and a full face of stripes -----------------------------------------------
const fryguytears = face({ blue: '#5080d8' }, (x, v, ax, m) => { if (m === 'body' && (stroke(ax, v, [0.76, -0.4, 0.74, -0.7, 0.72, -0.84], 0.055) < 0 || (ax < 0.48 && v < 0.02 && poly(ax, v, [0, 0.0, 0.3, 0.0, 0.48, -0.72, 0.3, -0.96, 0, -0.98]) < 0))) return 'blue'; });
const fryguypika = face({ red: '#f0301c', ink: '#2c2420', glint: '#f8f4f0' }, (x, v, ax, m) => {
  if ((m === 'eye' || m === 'pupil' || m === 'iris') && disc(x - (x > 0 ? 0.7 : -0.86), v + 0.14, 0.06) < 0) return 'glint';
  if (m === 'body' && disc(ax - 0.74, v + 0.68, 0.13) < 0) return 'red';
  if (m === 'body' && disc(ax - 0.07, v - 0.1, 0.035) < 0) return 'ink';
});
const fryguylantern = face({ mask: '#1c3c30' }, (x, v, ax, m) => { if ((m === 'body' || m === 'lid') && (v > -0.62 + 0.3 * ax && v < 0.1 + 0.05 * ax && ax > 0.34 || (v > -0.06 && v < 0.12))) return 'mask'; });
const fryguymaul = face({ ink: '#28201f' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'lid') return;
  if (stroke(ax, v, [0, 0.3, 0.05, 0.0], 0.1) < 0 || stroke(ax, v, [0.3, 0.05, 0.46, -0.2, 0.46, -0.6, 0.6, -0.95], 0.07) < 0 || stroke(ax, v, [0.62, 0.36, 0.6, 0.16, 0.8, 0.06], 0.05) < 0) return 'ink';
  if (stroke(ax, v, [0.96, 0.0, 0.98, -0.3], 0.05) < 0 || stroke(ax, v, [0.94, -0.44, 0.78, -0.62, 0.92, -0.72, 0.76, -0.94], 0.05) < 0 || stroke(ax, v, [0.1, -0.98, 0.16, -1.14], 0.07) < 0) return 'ink';
});

// Thumper Bumper: the white spots of a toadstool.
const thumperagaric = { paints: { white: '#fceee8' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.7) return;
  const u = atan2(y, x) * 2.9 + 40, w = z * 3.6, j = floor(w), t = u + 0.5 * (j & 1), i = floor(t);
  if (hypot(t - i - 0.35 - 0.3 * noise(i * 5.7, j * 3.9, 1, 3), w - j - 0.35 - 0.3 * noise(i * 3.1, j * 7.3, 2, 3)) < 0.31) return 'white';
} };

// Warts of a fly agaric, over the round caps only.
const goomcoomwarts = { paints: { wart: '#f6f0ea' }, mark(x, y, z, m) {
  if (m !== 'cap') return;
  const i = floor(x * 4.6 + 20), j = floor(y * 4.6 + 20), h = noise(i * 5.7, j * 3.9, 1, 3), g = noise(i * 3.1, j * 7.3, 2, 5);
  return hypot(x * 4.6 + 20 - i - 0.3 - 0.4 * h, y * 4.6 + 20 - j - 0.3 - 0.4 * g) < 0.14 + 0.2 * g ? 'wart' : undefined;
} };

// The desert dweller's breathing tube, a small dark hook between the eyes.
const fryguynoseplug = face({ tube: '#2a2630' }, (x, v, ax, m) => (m === 'face' && stroke(x, v, [-0.04, -0.1, 0.04, -0.13, 0.1, -0.09], 0.035) < 0 ? 'tube' : undefined));

// Eyes gone round and round, and spots like snow on the sleeping bag.
const happycamperdizzy = { paints: { line: '#2a2c34', snow: '#f1efec' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'eye' || m === 'pupil' || m === 'shine') { const p = abs(x) - 0.37, q = v - 0.35, r = hypot(p, q), a = atan2(q, p * (x > 0 ? 1 : -1)) / (2 * PI) + r / 0.085; return r < 0.19 && a - floor(a) < 0.45 ? 'line' : undefined; }
  if (m !== 'bag') return;
  const [u, w] = flat(x, y, z), k = 3.6, i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, 7), g = noise(i * 3.1, j * 7.3, 2, 2);
  return hypot(u * k - i - 0.2 - 0.6 * h, w * k - j - 0.2 - 0.6 * g) < 0.1 + 0.16 * h ? 'snow' : undefined;
} };

// A calico: black over one side of the face, orange over the other, white down the middle.
const happycampercalico = { paints: { black: '#24222a', orange: '#e8842c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), e = 0.12 * noise(x * 4, v * 4, 1, 3);
  if (x < -0.3 + e - 0.35 * max(0, 0.45 - v) * (v > 0.1 ? 1 : 0.6)) return x < -0.72 && v < 0.35 ? 'orange' : 'black';
  if (x > 0.12 + e + 0.7 * max(0, 0.5 - v)) return x > 0.84 && v < 0.5 ? 'black' : 'orange';
} };

// The rind and seeds of a melon: dark streaks down the head.
const happycampermelon = { paints: { streak: '#4a2030' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), w = 0.045 * noise(x * 6, v * 6, 1, 4);
  for (const [a, b, c, d, r] of [[-0.12, 0.98, -0.1, 0.6, 0.05], [0.12, 0.98, 0.08, 0.62, 0.05], [0, 0.94, 0, 0.5, 0.045], [-0.72, 0.1, -0.5, 0.02, 0.05], [0.72, 0.1, 0.5, 0.02, 0.05], [-0.12, 0.12, -0.16, -0.06, 0.045], [0.18, 0.12, 0.2, -0.04, 0.045], [-0.86, 0.36, -0.7, 0.3, 0.045], [0.86, 0.36, 0.7, 0.3, 0.045]]) if (line(x, v, a, b, c, d, r - 0.02 + w) < 0) return 'streak';
} };

// Bands of orange wound round the wizard's yellow hat.
const magehatband = { paints: { band: '#c8783c' }, mark(x, y, z, m) {
  if (m !== 'hat') return;
  const v = V(y, z) + x * 0.1, w = v + 0.12 * x + 0.05 * noise(x * 3, v * 3, 1, 5);
  return abs(w - 0.6) < 0.065 || (abs(w - 0.84) < 0.035 && x < 0.2) ? 'band' : undefined;
} };

// One blue eye and one red, like the glasses.
const mageglasses = { paints: { blue: '#2038a8', red: '#c81c24' }, mark(x, y, z, m) { return m === 'eye' ? (x < 0.07 ? 'blue' : 'red') : undefined; } };

// Tears running down from both eyes.
const magetears = face({ tear: '#5a30b8' }, (x, v, ax, m) => (m === 'face' && v < 0.0 && v > -0.42 && abs(abs(x - 0.07) - 0.3 - 0.02 * sin(v * 20)) < 0.055 + 0.015 * sin(v * 31) ? 'tear' : undefined));

// Happy Camper: the faces are drawn with a brush.
const camperSmile = (x, v, ax, my, mr) => (v < 0.52 && abs(hypot(ax - 0.44, v - 0.5) - 0.13) < 0.042) || (v < my + 0.05 && abs(hypot(ax - mr, v - my) - mr) < 0.042);

/** The painted face in place of the plain one; skin is the colour of the bare head. */
const camperface = (skin, paints, draw) => face({ skin, ...paints }, (x, v, ax, m) => (m === 'eye' || m === 'mouth' ? draw(x, v, ax, 'head') ?? 'skin' : draw(x, v, ax, m)));

const campercult = camperface('#f1efec', { ink: '#201e22' }, (x, v, ax, m) => (m === 'head' && camperSmile(x, v, ax, 0.27, 0.115) ? 'ink' : undefined));

const camperunicorn = camperface('#f3f1ee', { ink: '#201e22', sun: '#ecc820', sea: '#2c58c8', peach: '#f09050' }, (x, v, ax, m) => {
  if (m === 'head') return camperSmile(x, v, ax, 0.2, 0.12) ? 'ink' : undefined;
  if (m === 'cuff') return ax < 0.36 + 0.5 * (v + 0.2) ? 'sun' : ax > 0.8 ? 'sea' : undefined;
  if (m === 'bag') return ax > 0.86 ? 'sea' : hypot(x, v + 0.46) < 0.27 ? 'peach' : undefined;
});

const camperpanda = camperface('#f3f1ee', { ink: '#232125' },(x, v, ax, m) => {
  if (m !== 'head') return;
  const p = (ax - 0.4) * 0.8 + (v - 0.38) * 0.6, q = (v - 0.38) * 0.8 - (ax - 0.4) * 0.6;
  if (disc(p, q, 0.16, 0.22) < 0 || disc(x, v - 0.22, 0.09) < 0) return 'ink';
});

const campermaple = camperface('#f4f0ea', { ink: '#2a1c16', amber: '#f07c34', glint: '#f6f0e8' }, (x, v, ax, m) => {
  if (m !== 'head') return;
  if (disc(x, v - 0.24, 0.095, 0.075) < 0) return 'ink';
  if (disc(ax - 0.42, v - 0.5, 0.2, 0.18) < 0) return line(ax, v, 0.42, 0.42, 0.42, 0.57, 0.045) < 0 ? 'ink' : 'amber';
});

// Flipper.
const flippercaller = { paints: { pink: '#e4a4dc' }, mark(x, y, z, m) { return m === 'body' && x < -0.36 + 0.5 * y && z > 0.16 - 0.4 * y ? 'pink' : undefined; } };

const flipperdelft = { paints: { delft: '#2a7ccc' }, mark(x, y, z, m) {
  const k = m === 'head' ? 0.1 * (y + 0.2) + (z > 1.36 ? 0.1 : -0.02) : m === 'body' ? (x > 0.3 ? 0.03 : 0) : 0;
  return noise(x * 5, y * 5, z * 5, 7) * 0.6 + noise(x * 13, y * 13, z * 13, 8) * 0.4 + k > 0.6 ? 'delft' : undefined;
} };

const flipperbanana = { paints: { rot: '#54382c' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'button') return;
  return noise(x * 5, y * 5, z * 5, 21) > 0.7 || speck(['rot'], 4, 0.16, 5)(x, y, z) ? 'rot' : undefined;
} };

const flipperhack = { paints: { flame: '#ff8250' }, mark(x, y, z, m) { return m === 'body' && y < -0.3 && abs(y) > abs(x) * 0.9 && write([['HACK', -0.2, 0.2, 0.16, 0.14, 0.08]])(x, z) ? 'flame' : undefined; } };

// Catjam: coat patterns and a graveyard.
const catjamRise = (t) => max(0, min(1, t));

const catjamcalico = face({ ginger: '#e8742c', soot: '#2a2628', milk: '#f3f0ea' }, (x, v, ax, m) => {
  if (m === 'fold') return x < 0 ? 'ginger' : 'soot';
  if (m === 'muzzle') return v < -0.56 && ax < 0.12 ? 'soot' : 'ginger';
  if (m !== 'face') return;
  if (v < -0.6 && ax < 0.17 && v > -0.75) return 'soot';
  if (ax < 0.15 + 0.3 * catjamRise(v - 0.1) + 0.25 * catjamRise(-0.2 - v) && v > -0.55) return 'ginger';
  return v > -0.26 + 0.06 * noise(x * 9, v * 9, 1, 3) ? 'soot' : undefined;
});

const catjamnecro = face({ slime: '#a4e440' }, (x, v, ax, m) => ((m === 'face' || m === 'muzzle') && v < -0.52 - 0.06 * noise(x * 14, 1, 1, 2) && v > -0.72 && ax < 0.34 ? 'slime' : undefined));

const catjamchurch = { paints: { night: '#16181e' }, mark(x, y, z, m) {
  if (m !== 'body' || z > 0.75) return;
  const [u] = flat(x, y, z), c = u - 0.5 * round(u / 0.5), h = 0.32 + 0.1 * noise(round(u / 0.5) * 3.7, 1, 1, 9);
  return z < 0.13 + 0.05 * noise(u * 5, 2, 1, 4) || min(rect(c, z - h, 0.035, 0.2), rect(c, z - h - 0.08, 0.11, 0.035)) < 0 ? 'night' : undefined;
} };

// Kyuna: masks, robes and streaks of color in the hair. Coordinates follow the figure, which sits a little to the right.
const kyunaMask = (x, v) => {
  const p = abs(x - 0.74), q = v - 0.32;
  if (line(p, q, 0.05, -0.02, 0.13, 0.05, 0.03) < 0) return 'ink';
  if (line(p, q, 0, 0.06, 0, 0.17, 0.022) < 0 || line(p, q, 0.06, 0.08, 0.1, 0.16, 0.02) < 0 || disc(p, q + 0.2, 0.04, 0.03) < 0) return 'red';
};

const kyunadots = face({ ink: '#201c22', red: '#d02838', blossom: '#f0a0c0' }, (x, v, ax, m, X, y, z) => {
  if (m === 'mask') return kyunaMask(x, v);
  if (m === 'body') { const p = x * 4.4, q = v * 5.4 + 0.5 * (floor(p) & 1); return hypot(p - floor(p) - 0.5, q - floor(q) - 0.5) < 0.26 ? 'blossom' : undefined; }
}, -9);

const kyunacupid = face({ ink: '#201c22', red: '#d02838', love: '#e43c28' }, (x, v, ax, m, X, y, z) => {
  if (m === 'mask') return kyunaMask(x, v);
  if (m === 'body') { const p = x * 2.7 + 0.35, q = v * 3.4 + 0.5 * (floor(p) & 1), u = abs(p - floor(p) - 0.5), w = q - floor(q) - 0.45; return max(hypot(max(u - 0.13, 0), max(w, 0)) - 0.17, u - 0.3 - w) < 0 ? 'love' : undefined; }
}, -9);

const kyunanoface = face({ ink: '#201c22', violet: '#8c5cc8', red: '#d83028', pale: '#f1efec' }, (x, v, ax, m, X, y, z) => {
  const p = abs(x - 0.74), q = v - 0.32;
  if (m === 'mask') return disc(p - 0.08, q - 0.02, 0.05, 0.03) < 0 || disc(p, q + 0.17, 0.06, 0.03) < 0 ? 'ink' : abs(p - 0.09) < 0.03 && abs(q) > 0.06 && abs(q) < 0.18 ? 'violet' : undefined;
  if (m === 'skin' || m === 'cheek') return abs(abs(x - 0.1) - 0.4) < 0.05 + 0.3 * (v + 0.34) && v < -0.24 && v > -0.48 ? 'violet' : undefined;
  if (m === 'body' && abs(abs(x - 0.1) - 0.62) < 0.15 && abs(v + 0.52) < 0.13) return floor(x * 12) + floor(v * 12) & 1 ? 'pale' : 'red';
}, -9);

const kyunayasha = face({ moon: '#f1efec', plum: '#a04cc0', ink: '#201c22' }, (x, v, ax, m) => {
  const a = abs(x - 0.1);
  if (m === 'body') return abs(disc(a - 0.6, v + 0.56, 0.1, 0.12)) < 0.035 ? 'moon' : undefined;
  if (m === 'cuff') return line(a, v, 0.36, -0.7, 0.42, -0.84, 0.025) < 0 ? 'ink' : undefined;
  if (m === 'skin' || m === 'cheek') return line(a, v, 0.5, -0.36, 0.76, -0.24, 0.035) < 0 ? 'plum' : undefined;
}, -9);

const kyunaquinn = face({ rose: '#e85ca4', blue: '#3c54c8', red: '#d02c34', moon: '#f1efec' }, (x, v, ax, m, X, y, z) => {
  if (m === 'hair' || m === 'mask') return x > 0.16 + 0.3 * (0.7 - v) ? (x < 0.42 + 0.3 * (0.7 - v) ? 'blue' : 'rose') : undefined;
  if (m === 'body') { const p = x * 2.4 + v * 3, q = x * 2.4 - v * 3; return floor(p) + floor(q) & 1 ? 'red' : undefined; }
}, -9);

// Yuito.
const yuitoflowers = face({ ink: '#2c5cc0' }, (x, v, ax, m) => {
  if (m !== 'leg' && m !== 'body') return;
  const p = ax - 0.58, q = v + 0.86, r = hypot(p, q), a = atan2(q, p);
  return (r < 0.04 + 0.09 * abs(cos(a * 2.5)) && r > 0.02) || (m === 'body' && disc(ax - 0.66, v + 0.44, 0.06) < 0) ? 'ink' : undefined;
});

const yuitohearts = face({ love: '#e84430' }, (x, v, ax, m) => {
  if (m !== 'leg' && m !== 'body') return;
  const u = abs(ax - 0.62), w = m === 'leg' ? v + 0.82 : v + 0.42;
  return max(hypot(max(u - 0.045, 0), max(w, 0)) - 0.06, u - 0.1 - w) < 0 ? 'love' : undefined;
});

const yuitoyusho = face({ red: '#d83034', plum: '#8c3ca8', gold: '#f0c42c' }, (x, v, ax, m) => {
  if (m === 'skin' || m === 'cheek') return ax > 0.52 && (abs(v + 0.1 - 0.1 * ax) < 0.028 || abs(v + 0.22 - 0.1 * ax) < 0.028) ? 'red' : disc(x, v - 0.26, 0.05, 0.06) < 0 ? 'plum' : undefined;
  if (m === 'leg') { const e = v + 1.0 - 0.08 * cos((ax - 0.46) * 5); return abs(e) < 0.035 ? 'gold' : e < 0 && e > -0.14 ? 'plum' : undefined; }
});

const yuitojoker = face({ red: '#d02c30', blue: '#2c4878', jade: '#3c9848', gold: '#e8c02c', bloom: '#a890d8' }, (x, v, ax, m) => {
  if (m === 'skin' || m === 'cheek' || m === 'mouth') {
    if (disc(x, v + 0.24, 0.2 - 0.0 * x, 0.1) < 0 || line(ax, v, 0.12, -0.24, 0.32, -0.12, 0.03) < 0 || disc(x, v + 0.06, 0.07, 0.055) < 0) return 'red';
    return abs(ax - 0.4) < 0.1 - 0.4 * abs(v + 0.02) ? 'blue' : undefined;
  }
  if (m === 'belt') return floor((x + 2) * 9) & 1 ? 'gold' : undefined;
  if (m === 'hair') return abs(x - 0.36 - 0.2 * (0.7 - v)) < 0.05 ? 'gold' : undefined;
  if (m === 'leg') return abs(hypot(ax - 0.6, v + 0.88) - 0.1 - 0.02 * sin(atan2(v + 0.88, ax - 0.6) * 5)) < 0.03 ? 'bloom' : undefined;
});

const yuitofire = face({ ember: '#f4c02c', ink: '#221c1e', red: '#d02c24' }, (x, v, ax, m) => {
  if (m === 'leg') return v < -0.88 + 0.09 * sin(x * 13) ? 'ember' : undefined;
  if (m === 'body') return x > 0.5 && noise(x * 7, v * 7, 1, 6) > 0.52 ? (noise(x * 9, v * 9, 1, 8) > 0.5 ? 'ink' : 'ember') : undefined;
  if (m === 'hair' || m === 'side') return noise(x * 4, v * 4, 1, 12) > 0.58 ? 'ember' : noise(x * 4, v * 4, 1, 14) > 0.54 ? 'red' : undefined;
  if (m === 'skin' || m === 'cheek') return min(line(x, v, 0.62, -0.06, 0.56, -0.22, 0.025), line(x, v, 0.6, -0.14, 0.7, -0.24, 0.025), line(x, v, 0.5, -0.08, 0.52, -0.14, 0.022), line(x, v, 0.72, -0.08, 0.7, -0.14, 0.022)) < 0 ? 'red' : undefined;
});

// Drageris: what it has in its eyes.
const dragerisspiral = face({ swirl: '#e9e7ea' }, (x, v, ax, m) => (m === 'iris' && abs(hypot(ax - 0.55, v - 0.55) - 0.08 - 0.02 * sin(atan2(v - 0.55, ax - 0.55))) < 0.022 ? 'swirl' : undefined));

const dragerisheart = face({ love: '#e0283c', white: '#f3f1ee' }, (x, v, ax, m) => {
  if (m !== 'eye' && m !== 'iris') return;
  const u = abs(ax - 0.56), w = v - 0.56;
  return max(hypot(max(u - 0.065, 0), max(w - 0.02, 0)) - 0.08, u * 0.8 - 0.13 - w) < 0 ? 'love' : 'white';
});

// Diviana: what glows on the visor.
const divianastar = face({ ember: '#f8a81c', deep: '#d8400c', star: '#fce05c' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const p = x, q = v - 0.34, a = atan2(p, q), r = hypot(p, q);
  if (r < 0.055 + 0.05 * cos(a * 5)) return 'star';
  const n = noise(x * 6, v * 9, 1, 3); return n > 0.6 ? 'ember' : n < 0.38 ? 'deep' : undefined;
});

const divianaswirl = face({ rose: '#e048a0', blue: '#2c3cc8', love: '#e83c94' }, (x, v, ax, m) => {
  if (m === 'face') return max(hypot(max(abs(x - 0.52) - 0.03, 0), max(v + 0.12, 0)) - 0.045, abs(x - 0.52) - 0.08 - (v + 0.12)) < 0 ? 'love' : undefined;
  if (m !== 'visor') return;
  const n = noise(x * 4 + 2 * noise(x * 3, v * 5, 1, 5), v * 7, 1, 3); return n > 0.58 ? 'rose' : n < 0.42 ? 'blue' : undefined;
});

const divianasmoke = face({ ash: '#dfe6dc', deep: '#16401c' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const n = noise(x * 4 + 2 * noise(x * 5, v * 5, 1, 6), v * 8, 1, 9); return n > 0.56 ? 'ash' : n < 0.4 ? 'deep' : undefined;
});

const divianabolt = face({ spark: '#f8c02c' }, (x, v, ax, m) => (m === 'visor' && abs(v - 0.38 - 0.06 * sin(x * 13) - 0.03 * sin(x * 31)) < 0.03 ? 'spark' : undefined));

const divianacards = face({ ink: '#4c2c28', ember: '#d8643c' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const n = noise(x * 5, v * 8, 1, 4); return n > 0.6 ? 'ink' : n < 0.36 ? 'ember' : undefined;
});

// Sentinel: marks on the brow.
const sentinelring = face({ chalk: '#cfd6dc', ink: '#28507c' }, (x, v, ax, m) => (m === 'body' && abs(disc(x, v - 0.7, 0.15, 0.11)) < 0.035 ? 'chalk' : m === 'bead' && disc(x, v + 0.66, 0.085, 0.2) < 0 ? 'chalk' : undefined));

const sentinelcoals = face({ coal: '#c0282c' }, (x, v, ax, m) => (m === 'body' && disc(x, v - 0.7, 0.08, 0.06) < 0 ? 'coal' : undefined));

const sentinelwave = face({ foam: '#f0e88c' }, (x, v, ax, m) => (m === 'body' && (disc(x, v - 0.68, 0.07, 0.05) < 0 || disc(ax - 0.16, v - 0.74, 0.07, 0.05) < 0) ? 'foam' : undefined));

const sentinelfangs = face({ fang: '#f6e4c8', amber: '#fcd07c' }, (x, v, ax, m) => ((m === 'lip' || m === 'jaw') && disc(ax - 0.27, v + 0.38, 0.06, 0.08) < 0 ? 'fang' : m === 'bead' && ax < 0.04 ? 'amber' : undefined));

// Lil'Zombie: blood round the mouth and the open skull, a gold tooth, bronze worn into the blue.
const lilzombiegold = { paints: { gold: '#c07c28' }, mark(x, y, z, m) { if (m === 'tooth' && x > 0.18 && x < 0.38 && V(y, z) > -0.16) return 'gold'; } };
const lilzombieblood = face({ red: '#c81c34' }, (x, v, ax, m) => {
  if (m === 'tooth') return noise(x * 6, v * 6, 1, 4) > 0.66 ? 'red' : undefined;
  if (m === 'patch') return noise(x * 7, v * 7, 1, 2) > 0.62 ? 'red' : undefined;
  if (m !== 'body') return;
  if (v > 0.6 && noise(x * 4, v * 5, 1, 9) > 0.5) return 'red';
  if (min(disc(x + 0.32, v + 0.58, 0.1, 0.16), disc(x - 0.3, v + 0.5, 0.05, 0.09), disc(x + 0.12, v + 0.52, 0.12, 0.05)) + 0.05 * noise(x * 9, v * 9, 1, 3) < 0) return 'red';
}, -0.5);
const lilzombiebronze = { paints: { bronze: { c: '#a87434', metal: true } }, mark(x, y, z, m) { if ((m === 'body' || m === 'tooth') && noise(x * 4, y * 4, z * 6, 12) > (m === 'body' ? 0.68 : 0.72)) return 'bronze'; } };

// Ronron: a white bib and dots; red smears and a red tongue; paint round the foot of the key.
const ronronDots = [-0.76, -0.34, 0.05, 0.09, -0.54, -0.36, 0.08, 0.1, -0.2, -0.28, 0.09, 0.12, 0.17, -0.28, 0.1, 0.15, 0.5, -0.36, 0.1, 0.13, 0.75, -0.2, 0.05, 0.1, 0.78, -0.42, 0.05, 0.08];
const ronronbib = face({ milk: '#f0ece4', hole: '#2468b8' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(disc(x + 0.4, v + 0.02, 0.04), disc(x - 0.42, v + 0.02, 0.04)) < 0) return 'hole';
  if (min(disc(x + 0.4, v + 0.02, 0.09), disc(x - 0.42, v + 0.02, 0.09)) < 0) return 'milk';
  if (rect(x, v + 0.98, 0.76, 0.4, 0.2) + 0.08 * noise(x * 14, v * 5, 1, 2) < 0.03) return 'milk';
  for (let i = 0; i < ronronDots.length; i += 4) if (disc(x - ronronDots[i], v - ronronDots[i + 1], ronronDots[i + 2], ronronDots[i + 3]) < 0) return 'milk';
}, -0.4);
const ronronnurse = { paints: { red: '#d8242c' }, mark(x, y, z, m) {
  if (m !== 'body') return; const v = V(y, z), n = N(y, z);
  if (n > 0.1 && poly(abs(x), v, [0, -0.02, 0.1, -0.22, 0.2, -0.5, 0, -0.56]) + 0.05 * noise(x * 14, v * 6, 1, 2) < 0.02) return 'red';
  if (noise(x * 4.4, v * 4.4, n * 4, 21) > 0.74) return 'red';
} };
const ronrontoxic = { paints: { lime: '#b8dc1c' }, mark(x, y, z, m) { if (m === 'body' && z < 0.2 + 0.16 * noise(x * 7, y * 7, 1, 5)) return 'lime'; } };

// Olive: camouflage in black, white and red; red smears.
const olivecamo = { paints: { milk: '#ece6dc', red: '#d0282e' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), ax = abs(x), g = 0.1 * noise(x * 9, v * 9, 1, 4);
  if (m === 'tongue') return poly(x, v, [-0.12, -0.36, 0.06, -0.4, 0.1, -0.7, 0.3, -0.82, 0.3, -1.1, -0.14, -1.1, -0.02, -0.72]) + g < 0.03 ? 'milk' : undefined;
  if (m === 'ear') return noise(x * 3, v * 3, n * 3, 14) > 0.7 ? 'red' : undefined;
  if (m !== 'body' || n < 0) return;
  if (min(disc(x - 0.02, v - 0.72, 0.1, 0.24), disc(x - 0.5, v - 0.08, 0.1, 0.15), disc(x + 0.58, v - 0.12, 0.08, 0.16)) + g < 0.03) return 'red';
  if (min(disc(ax - 0.42, v - 0.58, 0.36, 0.36), disc(x, v - 0.1, 0.15, 0.15)) + g < 0.05) return 'milk';
} };
const olivenurse = { paints: { red: '#d8281e' }, mark(x, y, z, m) { if ((m === 'body' || m === 'ear') && noise(x * 3, V(y, z) * 3, N(y, z) * 3, 25) > 0.66) return 'red'; } };

// Lil'Mutant: a drip of black down the forehead and blots on the cheeks.
const mutantblots = face({ ink: '#262327' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(line(x, v, 0.0, 0.78, 0.02, 0.62, 0.05), line(x, v, 0.02, 0.62, -0.03, 0.46, 0.025), disc(x + 0.03, v - 0.46, 0.05)) < 0) return 'ink';
});

// Mage Blank: moon and stars, a twist of pale resin, clockwork, a dark core, a pressed petal.
const mageStar = (p, q, r) => { const a = atan2(p, q); return hypot(p, q) - r * (0.72 + 0.34 * cos(5 * a)); };
const mageStars = [-0.38, 0.38, 0.02, 0.46, 0.44, 0.34, -0.12, 0.12, -0.44, -0.04, 0.34, -0.42, -0.2, -0.38];
const magesleep = canvas({ silver: '#dcdcf0' }, (x, w, ax, z) => {
  if (z < 0.95) return;
  for (let i = 0; i < 14; i += 2) if (mageStar(x - mageStars[i], w - mageStars[i + 1], 0.1) < 0) return 'silver';
  if (max(disc(x - 0.22, w + 0.04, 0.16), -disc(x - 0.16, w - 0.02, 0.14)) < 0) return 'silver';
});
const mageberserk = canvas({ lilac: '#dccdf0', haze: '#f0a48c' }, (x, w, ax, z) => {
  if (z < 0.95) return;
  const p = x + 0.24 * noise(x * 4, w * 4, 1, 3), q = w + 0.24 * noise(x * 4, w * 4, 1, 8) - 0.14, d = disc(p - 0.1, q, 0.44, 0.42);
  if (d < 0) { const t = sin(19 * hypot(p - 0.1, q - 0.02) + 6 * noise(x * 6, w * 6, 1, 11)); return t > -0.1 ? 'lilac' : t > -0.55 ? 'haze' : undefined; }
});
const mageGear = (p, q, R) => { const r = hypot(p, q), a = atan2(q, p); return min(abs(r - R) - 0.045 - 0.02 * (cos(12 * a) > 0 ? 1 : 0), max(r - R, abs(sin(a * 1.5)) * r - 0.028), r - 0.06); };
const magehaste = canvas({ ink: '#2a1c14', brass: '#6c4418' }, (x, w, ax, z) => (z < 0.95 ? undefined : mageGear(x + 0.1, w - 0.12, 0.27) < 0 ? 'ink' : mageGear(x - 0.28, w + 0.28, 0.17) < 0 ? 'brass' : undefined));
const mageamethyst = canvas({ deep: '#4c149c' }, (x, w, ax, z) => (z > 0.95 && rect(x, w, 0.5, 0.5, 0.2) + 0.5 * (noise(x * 4, w * 4, 1, 6) - 0.4) < 0 ? 'deep' : undefined));
const magepetal = canvas({ petal: '#f8dccc', vein: '#c47c68' }, (x, w, ax, z) => {
  if (z < 0.95) return;
  const p = x * 0.8 + w * 0.6 - 0.02, q = w * 0.8 - x * 0.6 - 0.04, d = disc(p, q - 0.5 * p * p, 0.44, 0.24);
  if (d < 0 && (d > -0.045 || abs(q - 0.5 * p * p) < 0.02 || abs(abs(q - 0.5 * p * p) - 0.1 - 0.1 * p) < 0.014)) return d > -0.045 ? 'vein' : 'petal';
  return d < 0 && noise(p * 5, q * 5, 1, 3) > 0.42 ? 'petal' : undefined;
});

/** What shows through the arch of the Gateway: draw(x, y) with the middle of the window at 0, 0. */
const gateway = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'pane' ? draw(x, y - 0.01) : undefined; } });

/** How far round a spiral a spot is, 0 to 1. */
const gatewayTurn = (x, y, k, a) => { const t = (atan2(y, x) + a) / (2 * PI) + hypot(x, y) * k; return t - floor(t); };

const gatewaylime = gateway({ lime: '#c0e424', deep: '#4c8c38', dot: '#e8ecd8' }, (x, y) => {
  for (const [a, b] of [[-0.32, -0.32], [0.08, 0.34], [0.34, 0.16], [-0.3, 0.2], [0.33, -0.18]]) if (disc(x - a, y - b, 0.055) < 0) return 'dot';
  const r = hypot(x, y);
  return r < 0.36 && gatewayTurn(x, y, 3.6, 0.4) < 0.5 ? 'lime' : r > 0.44 && noise(x * 7 + 9, y * 7 + 9, 1, 3) > 0.52 ? 'lime' : 'deep';
});

const gatewaybliss = gateway({ sky: '#3c84d8', cloud: '#f0f4f8', hill: '#6cb42c', far: '#4c8c24' }, (x, y) => {
  const hill = -0.12 + 0.1 * sin(x * 4 + 0.6);
  if (y < hill - 0.12 + 0.2 * x) return 'far';
  if (y < hill) return 'hill';
  return noise(x * 6 + 4, y * 9 + 2, 1, 8) > 0.56 ? 'cloud' : 'sky';
});

const gatewayrainbow = gateway({ plum: '#8c5cc0', blue: '#3c6cb0', teal: '#349484', yellow: '#dcc83c', orange: '#f0741c', red: '#dc2030', pink: '#d8488c' }, (x, y) => {
  const t = gatewayTurn(x + 0.03, y - 0.08, -0.9, -1.1);
  return ['plum', 'blue', 'teal', 'yellow', 'orange', 'red', 'pink'][min(6, floor((1 - t) * 7))];
});

const gatewaygold = gateway({ gold: { c: '#e0a440', metal: true, flake: '#fcdc8c', density: 0.3 }, milk: '#ece4dc' }, (x, y) => (gatewayTurn(x, y, 3.4, 0.4) < 0.52 ? 'gold' : 'milk'));

// --- Lividity: Biine. Small painted marks round the eyes, patches and stripes.
const biinepumpkin = face({ ink: '#231a16', dot: '#58d83c' }, (x, v, ax, m) => { if (m === 'body' && rect(ax - 0.55, v - 0.37, 0.15, 0.2, 0.05) < 0) return 'ink'; if (m === 'spot' && disc(ax - 0.62, v - 0.13, 0.05) < 0) return 'dot'; });
const biinedroid = { paints: { blue: '#1c48a4', grey: '#9ca4a4', red: '#e0241c', ink: '#26262a' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x); if (m === 'spot') return x > 0 ? 'red' : 'grey'; if (m !== 'body') return;
  if (N(y, z) > 0) { if (x < 0 && rect(x + 0.55, v - 0.37, 0.15, 0.18, 0.03) < 0) return 'blue'; if (ax > 0.42 && ax < 0.98 && v > 0.66 && v < 0.98 && !(ax > 0.62 && ax < 0.68)) return 'blue'; if (disc(ax - 0.78, v + 0.6, 0.13, 0.08) < 0 || disc(ax - 0.7, v + 0.82, 0.12, 0.075) < 0) return 'ink'; }
  else if (z > 0.62 && z < 0.98 && ax > 0.6 && abs(y - 0.45) < 0.3) return 'blue';
} };
const biinewave = face({ teal: '#48ccbc', ink: '#1f1d2c' }, (x, v, ax, m) => { if (m !== 'body') return; if (stroke(ax, v, [0.57, 0.28, 0.63, 0.0], 0.045) < 0 || disc(ax - 0.65, v + 0.16, 0.05) < 0) return 'teal'; if (disc(ax - 0.8, v - 0.16, 0.055) < 0) return 'ink'; });
const biinetears = face({ ink: '#221c24' }, (x, v, ax, m) => { if (m === 'body' && (stroke(ax, v, [0.57, 0.28, 0.63, 0.06], 0.045) < 0 || disc(ax - 0.67, v + 0.12, 0.045) < 0)) return 'ink'; });
const biinetiger = { paints: { ink: '#29292c' }, mark(x, y, z, m) {
  if (m !== 'body' || abs(x) < 0.5) return; const s = abs(x) > 0.86 ? y * 0.9 + 0.35 * z : 0.8 * V(y, z) + 0.5 * abs(x), f = s * 3.6 + 1.2 * noise(x * 3, y * 3, z * 3, 5), k = f - floor(f);
  if (k < 0.32 * (noise(x * 2.2 + 7, y * 2.2, z * 2.2, 9) > 0.42 ? 1 : 0) && z < 0.92) return 'ink';
} };

// --- Lividity: Gouge. Ink spattered across the brow.
const gougeink = { paints: { ink: '#1d1c20' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z), d = hypot(abs(x) - 0.45, (v - 0.36) * 1.3), h = noise(x * 11, v * 11, 1, 4); if (d < 0.36 && h > 0.52 + d * 0.7) return 'ink'; } };

// The gills of one colorway are edged in pink.
const gougepink = { paints: { pink: '#f04858' }, mark(x, y, z, m) { if (m === 'rim' && y < -0.17 && abs(x) < 0.72) return 'pink'; } };

// --- Lividity: Gramps and Parasyte. Splashes of blood.
const grampsblood = { paints: { blood: '#8c1a1c' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z), d = min(hypot(x + 0.74, (v + 0.24) * 0.7), hypot(x - 0.76, v - 0.4) + 0.04); if (d < 0.14 + 0.34 * (noise(x * 9, v * 9, z * 4, 7) - 0.4)) return 'blood'; } };
const parasytesplash = (color) => ({ paints: { blood: color }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'skull') return; const h = noise(x * 8, y * 8, z * 8, 3), d = min(hypot(x + 0.78, y - 0.2, (z - 0.8) * 0.7), hypot(x - 0.5, y - 0.32, z - 1.0), hypot(x + 0.46, y - 0.16, (z - 1.05) * 0.8) + 0.12); if (d < 0.2 + 0.4 * (h - 0.45)) return 'blood';
} });
const parasyteblood = parasytesplash('#a01c1c'), parasytestain = parasytesplash('#46309a');

// --- Lividity: Mute. One cheek of the mask in the color of the scar.
const mutelagoon = face({ blue: '#5a9cdc' }, (x, v, ax, m) => { if (m === 'mask' && x < -0.22 + 0.06 * Math.sin(v * 13) && x > -0.76 && v < 0.1) return 'blue'; });
const mutesizzurp = face({ lilac: '#7c5cbc' }, (x, v, ax, m) => { if (m === 'mask' && x < -0.32 + 0.05 * Math.sin(v * 13) && x > -0.68 && v < 0.0 && v > -0.62) return 'lilac'; });

// --- trmk: Osas. Face paint.
const osashfo = face({ violet: '#4c3890' }, (x, v, ax, m) => { if (m !== 'face') return; for (const [a, b, r] of [[-0.2, 0.64, 0.075], [-0.21, 0.34, 0.045], [-0.21, 0.24, 0.04], [0.16, 0.34, 0.055]]) if (hypot(x - a, v - b) < r) return 'violet'; if (stroke(x, v, [0.15, 0.68, 0.16, 0.48], 0.045) < 0 || stroke(x, v, [-0.21, 0.52, -0.21, 0.44], 0.04) < 0) return 'violet'; });
const osasclown = face({ blue: '#2458b4', red: '#cc1c24' }, (x, v, ax, m) => {
  if (m !== 'face') return; if (disc(x, v + 0.07, 0.15, 0.1) < 0) return 'red'; const d = abs(ax - 0.37) / 0.22 + abs(v - 0.12) / 0.3; if (d < 1 && d > 0.62) return 'blue'; if (stroke(ax, v, [0.28, 0.5, 0.42, 0.56, 0.52, 0.5], 0.04) < 0) return 'red';
  if (stroke(ax, v, [0.0, -0.37, 0.24, -0.36, 0.42, -0.22], 0.06) < 0) return 'red'; if (stroke(ax, v, [0.0, -0.46, 0.2, -0.44], 0.06) < 0) return 'red';
});
const osasstripes = face({ navy: '#1c4c90' }, (x, v, ax, m) => {
  if (m !== 'face') return; for (const p of [[0, 0.8, 0, 0.42], [0.16, 0.84, 0.22, 0.56], [0.36, 0.8, 0.32, 0.5], [0.62, 0.68, 0.42, 0.48], [0.84, 0.44, 0.6, 0.36], [0.76, 0.08, 0.5, -0.12, 0.42, -0.5]]) if (stroke(ax, v, p, 0.042) < 0) return 'navy';
});
const osaspuppet = face({ red: '#d42428', ink: '#201e20' }, (x, v, ax, m) => {
  if (m === 'face' && stroke(ax, v, [0.06, -0.37, 0.24, -0.4, 0.29, -0.5, 0.28, -0.7], 0.035) < 0) return 'ink'; if (m !== 'face') return;
  const r = hypot(ax - 0.64, v - 0.0); if (r < 0.04 || (r > 0.075 && r < 0.125)) return 'red';
});
const osasbirch = face({ cream: '#ece6d6', ink: '#1c2c3a' }, (x, v, ax, m) => {
  if (m === 'eye') return hypot(ax - 0.37, v - 0.17) < 0.045 ? 'ink' : undefined; if (m !== 'face') return; const d = v > 0.36 ? hypot(ax, (v - 0.36) * 1.15) : ax;
  if (v > -0.42 && abs(d - 0.52 + (v < 0.36 ? 0.18 * (0.36 - v) : 0)) < 0.045 && !(v < 0.27 && v > 0.03)) return 'cream'; if (v > 0.24 && abs(d - 0.3) < 0.042) return 'cream'; if (disc(x, v - 0.5, 0.045, 0.1) < 0) return 'cream';
});

// --- trmk: Kapybara. A green lip; mint claws.
const kapylip = face({ green: '#4cc438' }, (x, v, ax, m) => { if (m === 'snout' && v < -0.18) return 'green'; });
const kapyclaws = face({ mint: '#6cdcaa' }, (x, v, ax, m) => { if (m === 'paw' && ax < 0.24) return 'mint'; });

const hellblankheart = { paints: { red: '#d8261e' }, mark(x, y, z) {
  if (z > 0.98) {
    const u = x + 0.08, w = y - 0.02, d = stroke(u, w, [0.02, 0.36, -0.14, 0.52, -0.36, 0.5, -0.5, 0.26, -0.44, -0.04, -0.28, -0.4, -0.16, -0.66, 0.06, -0.5, 0.36, -0.12, 0.52, 0.14, 0.52, 0.4, 0.34, 0.52, 0.14, 0.46, 0.02, 0.36], 0.075);
    return min(d, line(u, w, 0.02, 0.2, 0.0, -0.18, 0.035), line(u, w, -0.1, 0.03, 0.14, 0.07, 0.035)) < 0 ? 'red' : undefined;
  }
  // The painting bent round the clear edges.
  if (y < -0.6) return max(abs(x + 0.24) - 0.17, 0.84 - z) < 0 ? 'red' : undefined;
  return x > 0.6 && abs(disc(y - 0.2, z - 0.86, 0.3, 0.09)) < 0.035 ? 'red' : undefined;
} };

const hellblankwindow = { paints: { ink: '#4c4a56' }, mark(x, y, z) {
  if (z < 1.0) return;
  // A flag of four panes waving to the right, with a loose swoosh of shadow left of it and under it.
  const wave = 0.09 * sin(x * 6.6), u = x - 0.08, w = y - 0.06 - wave, r = 0.038;
  const d = min(abs(rect(u, w, 0.4, 0.44)) - r, max(min(abs(u), abs(w)) - r, rect(u, w, 0.4, 0.44)));
  return min(d, stroke(x, y, [-0.5, 0.36, -0.52, -0.1, -0.42, -0.5, -0.1, -0.56, 0.3, -0.5, 0.48, -0.42], 0.036)) < 0 ? 'ink' : undefined;
} };

const snackeysmelon = { paints: { seed: '#3c1420' }, mark(x, y, z, m) { return m === 'flesh' && min(line(x, y, 0.08, 0.18, 0.19, 0.35, 0.075), line(x, y, -0.32, -0.02, -0.14, 0.06, 0.085), line(x, y, 0.1, -0.14, 0.28, -0.26, 0.075)) < 0 ? 'seed' : undefined; } };

const snackeyscoconut = { paints: { milk: '#968c8a' }, mark(x, y, z, m) { return m === 'flesh' && ((x / 0.36) ** 4 + ((y - 0.04) / 0.36) ** 4) < 1 ? 'milk' : undefined; } };

const snackeysbanana = { paints: { seed: '#d8a85c' }, mark(x, y, z, m) { return m === 'flesh' && min(disc(x, y - 0.17, 0.1), disc(x + 0.12, y + 0.05, 0.1), disc(x - 0.13, y + 0.03, 0.1)) < 0 ? 'seed' : undefined; } };

const snackeysgrape = { paints: { seed: '#dcdce4' }, mark(x, y, z, m) { return m === 'flesh' && min(line(x, y, -0.18, -0.04, -0.12, 0.1, 0.08), line(x, y, 0.12, -0.04, 0.2, 0.1, 0.08)) < 0 ? 'seed' : undefined; } };

const snackeysPips = [-0.38, 0.4, -0.12, 0.44, 0.14, 0.36, 0.4, 0.42, -0.42, 0.12, -0.2, 0.2, 0.04, 0.12, 0.3, 0.18, -0.3, -0.12, -0.04, -0.14, 0.2, -0.08, 0.44, -0.06, -0.42, -0.38, -0.16, -0.36, 0.1, -0.4, 0.34, -0.32];
const snackeysdragon = { paints: { seed: '#2c2028' }, mark(x, y, z, m) {
  if (m !== 'flesh') return;
  for (let i = 0; i < 32; i += 2) if (disc(x - snackeysPips[i], y - snackeysPips[i + 1], i % 3 ? 0.055 : 0.04, i % 3 ? 0.04 : 0.055) < 0) return 'seed';
} };

const randalInk = (paints, draw) => face(paints, (x, v, ax, m) => draw(x / 1.12, (v - 0.3) / 1.12 + 0.3, ax / 1.12, m));

const randaltears = randalInk({ red: '#e03828' }, (x, v, ax, m) => (m === 'skin' && poly(ax, v, [0.32, 0.03, 0.5, 0.03, 0.42, -0.2]) < 0 ? 'red' : undefined));

const randalbaryon = randalInk({ ink: '#1e1a20', iris: '#e02838' }, (x, v, ax, m) => {
  if (m === 'eye') return disc(ax - 0.3, v - 0.1, 0.045) < 0 ? 'iris' : undefined;
  if (m === 'skin' && min(disc(ax - 0.3, v - 0.1, 0.2, 0.13), line(ax, v, 0.38, 0.08, 0.44, -0.12, 0.03)) < 0) return 'ink';
});

const randaljoker = randalInk({ ink: '#1e2430', iris: '#e02838', red: '#cc1c30' }, (x, v, ax, m) => {
  if (m === 'eye') return disc(ax - 0.3, v - 0.1, 0.045) < 0 ? 'iris' : undefined;
  if (m === 'skin') return disc(ax - 0.3, v - 0.1, 0.19, 0.125) < 0 ? 'ink' : disc(x, v + 0.05, 0.1, 0.09) < 0 ? 'red' : undefined;
  if (m === 'fang' && v > 0.42) return 'red';
  if (m === 'beard' && min(abs(v + 0.34 - 0.5 * ax * ax) - 0.055 + 0.08 * ax, 0.5 - ax) < 0 && ax < 0.46) return 'red';
});

const randalshiro = randalInk({ ink: '#24222a' }, (x, v, ax, m) => (m === 'skin' && line(ax, v, 0.16, 0.24, 0.5, 0.3, 0.05) < 0 ? 'ink' : undefined));

const randalmictlan = randalInk({ ink: '#1c1a22', pink: '#e84c80', gold: '#ecc82c', sun: '#e8542c' }, (x, v, ax, m) => {
  if (m === 'skin') return min(disc(ax - 0.3, v - 0.1, 0.19, 0.125), disc(x, v + 0.02, 0.12, 0.12)) < 0 ? 'ink' : line(ax, v, 0.38, 0.0, 0.38, -0.14, 0.035) < 0 ? 'pink' : undefined;
  if (m === 'beard' && v < -0.52) { const r = hypot(x, v + 0.52); return r < 0.12 ? undefined : r < 0.21 ? 'gold' : r < 0.34 ? 'sun' : undefined; }
});

const ranadalstars = randalInk({ violet: '#7c3494' }, (x, v, ax, m) => {
  if (m === 'socket' && abs(ax - 0.27) ** 0.6 + abs(v - 0.06) ** 0.6 < 0.33) return 'violet';
});

const ranadaltears = randalInk({ violet: '#7c3ca8' }, (x, v, ax, m) => ((m === 'skull' || m === 'socket') && v < -0.04 && poly(ax, v, [0.2, -0.03, 0.35, -0.03, 0.26, -0.24]) < 0 ? 'violet' : undefined));

const ranadalmictlan = randalInk({ ink: '#1c1a22', gold: '#f0c81c', cyan: '#2ca4dc', red: '#e0342c' }, (x, v, ax, m) => {
  if (m === 'socket' && ax < 0.13) return v < 0.05 ? 'cyan' : 'ink';
  if (m === 'socket') return disc(ax - 0.27, v - 0.06, 0.09) < 0 ? 'gold' : 'ink';
  if (m !== 'skull') return;
  if (disc(ax - 0.27, v - 0.06, 0.235, 0.205) < 0) return 'cyan';
  if (min(disc(x, v - 0.28, 0.06, 0.07), disc(ax - 0.12, v - 0.3, 0.05)) < 0) return 'red';
  if (v < -0.28 && v > -0.55 && ax < 0.29) return 'gold';
});

const robgentleman = face({ ink: '#1f1d22' }, (x, v, ax, m) => {
  if (m === 'hat' && min(max(abs(v - 0.42) - 0.03 - 0.32 * abs(x), ax - 0.28), 0.05 - hypot(x, v - 0.42) > 0 ? -1 : 1) < 0) return 'ink';
  if (m === 'hat' && v > 0.72 && line(ax, v, 0.28, 0.98, 0.44, 0.88, 0.045) < 0) return 'ink';
  if (m === 'face' && min(line(ax, v, 0.03, -0.5, 0.14, -0.55, 0.05), line(ax, v, 0.14, -0.55, 0.2, -0.5, 0.03)) < 0) return 'ink';
});

const robtobiano = face({ ink: '#1f1d22' }, (x, v, ax, m) => {
  if (m === 'hat' && min(disc((x + 0.36) * 0.95 + (v - 0.42) * 0.3, v - 0.42, 0.2, 0.26), disc(x - 0.36, v - 0.36, 0.13, 0.17), disc(x - 0.62, v - 0.62, 0.1, 0.18), disc(x + 0.7, v - 0.2, 0.08, 0.14), disc(x + 0.25, v - 1.12, 0.3, 0.1)) < 0) return 'ink';
  if (m === 'body' && min(disc(x + 0.7, v + 0.66, 0.14, 0.1), disc(x - 0.2, v + 0.86, 0.22, 0.09), disc(x - 0.8, v + 0.5, 0.12, 0.16)) < 0) return 'ink';
}, -9);

const robtaegeukgi = face({ ink: '#201e24' }, (x, v, ax, m) => {
  if (m !== 'hat') return;
  for (const [a, b, t, q] of [[-0.42, 0.5, 0.35, 0.17], [0.06, 0.32, 0.35, 0.17], [0.52, 0.4, -0.4, 0.15], [-0.72, 0.22, 0.25, 0.12]]) {
    const p = (x - a) * cos(t) - (v - b) * sin(t), w = (x - a) * sin(t) + (v - b) * cos(t);
    if (abs(w) < q && abs(p) < 0.13 && abs(p - 0.09 * Math.round(p / 0.09)) < 0.028 && (abs(w) > 0.018 || abs(p) < 0.04)) return 'ink';
  }
});

const robredalert = face({ red: '#d4202c' }, (x, v, ax, m) => {
  if (m !== 'hat') return;
  const p = x - 0.04, q = v - 0.4, a = atan2(p, q), t = a - (2 * PI / 5) * Math.round(a / (2 * PI / 5)), r = hypot(p, q);
  return r * cos(t) + r * abs(sin(t)) * 1.38 < 0.235 ? 'red' : undefined;
});

const robazure = face({ red: '#ec3424', white: '#ecebe8' }, (x, v, ax, m) => {
  if ((m === 'goggle' || m === 'rim') && ax > 0.39) return 'red';
  if (m === 'ball' && abs(v - 0.62) < 0.05) return 'white';
  if ((m === 'hat' || m === 'body') && ax > 0.7 && min(line(ax, v, 0.8, 0.28, 0.98, 0.12, 0.05), line(ax, v, 0.8, 0.1, 0.98, 0.3, 0.05)) < 0) return 'white';
}, -9);

const ofeliagrid = { paints: { copper: '#9c5430' }, mark(x, y, z, m) {
  if (m !== 'face' && m !== 'lip') return;
  const ax = abs(x), v = y - 0.02;
  const d = Math.abs(ax - 0.25) + Math.abs(v + 0.02) - 0.12;
  return min(abs(d) - 0.024, max(min(abs(ax - 0.25), abs(v + 0.02)) - 0.022, -d), abs(v - 0.27) - 0.02) < 0 ? 'copper' : undefined;
} };

const ofeliatears = { paints: { sky: '#8cb8c4', pale: '#d0dce0' }, mark(x, y, z, m) {
  if (m !== 'face') return;
  const ax = abs(x), v = y - 0.02;
  if (min(disc(ax - 0.42, v + 0.1, 0.07, 0.045), disc(ax - 0.19, v + 0.13, 0.05, 0.035), disc(ax - 0.31, v + 0.21, 0.07, 0.04), disc(ax - 0.31, v + 0.36, 0.06, 0.04)) < 0) return 'pale';
  return max(abs(ax - 0.3) - 0.1 + 0.15 * abs(v + 0.12), v + 0.01, -0.42 - v) < 0 ? 'sky' : undefined;
} };

const ofeliathird = { paints: { red: '#d8383c', white: '#f0e8e8', blush: '#e88c8c' }, mark(x, y, z, m) {
  if (m !== 'face') return;
  const d = disc(x, y - 0.3, 0.16, 0.085);
  return d < -0.02 ? 'white' : d < 0.03 ? 'red' : d < 0.075 ? 'blush' : undefined;
} };

const ofeliablood = { paints: { red: '#c41c24', shade: '#a08c80' }, mark(x, y, z, m) {
  if (m !== 'face' && m !== 'lip') return;
  const ax = abs(x), v = y - 0.02;
  if (min(line(ax, v, 0.34, -0.01, 0.46, 0.06, 0.03), line(x, v, 0, -0.12, 0.02, -0.24, 0.045), line(x, v, 0.12, -0.31, 0.15, -0.46, 0.032)) < 0) return 'red';
} };

const ofeliastars = { paints: { star: '#c8ccd0' }, mark(x, y, z, m) {
  if (m !== 'face') return;
  const ax = abs(x), v = y - 0.02;
  return min(disc(ax - 0.15, v + 0.12, 0.03), disc(ax - 0.28, v + 0.13, 0.038), disc(ax - 0.4, v + 0.08, 0.03), disc(ax - 0.21, v + 0.23, 0.028), disc(ax - 0.36, v + 0.24, 0.028), disc(x, v - 0.02, 0.026), disc(x, v + 0.44, 0.03), disc(ax - 0.12, v + 0.46, 0.025), disc(ax - 0.42, v - 0.18, 0.028), disc(ax - 0.14, v - 0.3, 0.024)) < 0 ? 'star' : undefined;
} };

/** Artwork on the roof of a shirouu blank: draw(x, y, |x|, material, z). */
const collabRoof = (paints, draw) => ({ paints, mark(x, y, z, m) { return z > 0.55 && y > -0.88 ? draw(x, y, abs(x), m, z) : undefined; } });

// Nekomata: what is embroidered on the eyepatch.
const nekobow = collabRoof({ mark: '#39404f' }, (x, y, ax, m) => { if (m !== 'patch') return; const u = x - 0.45, w = y + 0.27, a = abs(u); if (max(abs(w) - 0.035 - 0.42 * a, a - 0.19) < 0 && a > 0.045) return 'mark'; if (line(a, w, 0.03, -0.06, 0.1, -0.17, 0.028) < 0 || hypot(u, w) < 0.03) return 'mark'; });
const nekobone = collabRoof({ mark: '#f0ecec' }, (x, y, ax, m) => { if (m !== 'patch') return; const u = x - 0.45, w = y + 0.27, r = hypot(u, w); if (abs(r - 0.085) < 0.035) return 'mark'; for (const a of [2.6, 0.45, 4.6]) { const p = u * cos(a) + w * sin(a), q = abs(w * cos(a) - u * sin(a)); if ((p > 0.08 && p < 0.2 && q < 0.028) || hypot(p - 0.2, q - 0.04) < 0.042) return 'mark'; } });
const nekoswirl = collabRoof({ mark: '#f0a0a0', dot: '#3c94ec' }, (x, y, ax, m) => { if (m !== 'patch') return; const u = x - 0.47, w = y + 0.36, r = hypot(u, w), a = atan2(w, u); if (abs(r - 0.1 - 0.012 * a) < 0.036 && !(a > 0.3 && a < 1.5)) return 'mark'; if (hypot(u + 0.03, w - 0.2) < 0.055) return 'mark'; if (hypot(x - 0.18, y + 0.1) < 0.045 || hypot(x - 0.3, y + 0.13) < 0.05 || hypot(x - 0.7, y + 0.15) < 0.055) return 'dot'; });
const nekogear = collabRoof({ mark: '#2c5cd8' }, (x, y, ax, m) => { if (m !== 'patch') return; const u = x - 0.46, w = y + 0.27, r = hypot(u, w); if (r < 0.105 + 0.035 * cos(atan2(w, u) * 8)) return 'mark'; if (hypot(x - 0.18, y + 0.1) < 0.045 || hypot(x - 0.73, y + 0.18) < 0.045) return 'mark'; });
const nekonote = collabRoof({ mark: '#9cc4e4' }, (x, y, ax, m) => { if (m !== 'patch') return; if (min(disc(x - 0.4, y + 0.38, 0.085, 0.065), line(x, y, 0.46, -0.37, 0.5, -0.15, 0.03), line(x, y, 0.5, -0.15, 0.61, -0.23, 0.035)) < 0) return 'mark'; if (hypot(x - 0.24, y + 0.16) < 0.045) return 'mark'; });

// Tsuneko: flower collar, blushing cheeks, cloudy sky, stars, a slice of cake.
const tsunekotuzi = { paints: { petal: '#ecd890', leaf: '#f0ecf0', dark: '#54202c' }, mark(x, y, z, m) {
  if (y < -0.75 && z < 0.72) {
    const w = z - 0.42, r = hypot(x, w), a = atan2(x, w);
    if (r < 0.035) return 'dark'; if (r < 0.1 + 0.03 * cos(a * 5)) return 'petal';
    if (abs(disc(abs(x) - 0.3, w - 0.01, 0.1, 0.075)) < 0.035 || line(abs(x), w, 0.17, -0.1, 0.25, -0.15, 0.03) < 0) return 'leaf';
  } else if (m === 'body' && y > 0.3 && abs(abs(x) - 0.12) < 0.05) return 'dark';
} };
const tsunekoblush = { paints: { cheek: '#9cb8c0', shine: '#c8b0e0' }, mark(x, y, z, m) { if (z < 0.55 || y < -0.86) return; if (rect(abs(x) - 0.64, y + 0.62, 0.11, 0.065, 0.06) < 0) return 'cheek'; if (m === 'eye' && hypot(abs(x) - 0.43 + (x > 0 ? 0.1 : -0.1), y + 0.14) < 0.06) return 'shine'; } };
const tsunekosky = { paints: { shine: '#eef6fc', low: '#2c84c0', cloud: '#a8d4f0' }, mark(x, y, z, m) {
  if (m === 'eye') { const u = x - 0.43 * (x > 0 ? 1 : -1), w = y + 0.25; if (hypot(u + 0.08, w - 0.08) < 0.052) return 'shine'; if (disc(u - 0.01, w + 0.09, 0.1, 0.05) < 0) return 'low'; }
  if ((m === 'body' || m === 'bow') && z < 0.5) { const [u] = flat(x, y, z); if (z < 0.2 + 0.13 * abs(sin(u * 4.1)) + 0.05 * sin(u * 9)) return 'cloud'; }
} };
const tsunekostars = { paints: { star: '#f4d8b4', spark: '#e8e4dc' }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'ring') { const u = abs(x) - 0.43, w = y + 0.25, a = atan2(u, w), k = a - round(a / 1.2566) * 1.2566, r = hypot(u, w); if (r * (cos(k) + 2.1 * abs(sin(k))) < 0.27) return 'star'; }
  if (m === 'body' && z < 0.75) for (const [a, b, s] of [[0.5, 0.52, 0.1], [-0.35, 0.3, 0.12], [0.05, 0.62, 0.07], [0.3, 0.16, 0.07], [-0.65, 0.6, 0.07]]) { if (abs(x) > abs(y) && abs(y - a) * 1.6 + abs(z - b) < s) return 'spark'; }
} };
const tsunekocake = { paints: { cream: '#ecc890', sponge: '#b8683c' }, mark(x, y, z, m) { if ((m !== 'body' && m !== 'bow') || z > 0.62) return; const k = z + 0.015 * sin(x * 5 + y * 3); if (k > 0.5) return 'cream'; if (k > 0.36) return 'sponge'; if (k > 0.25) return 'cream'; if (k > 0.12) return 'sponge'; return 'cream'; } };

// Kitsune Mask: an eye for a third eye, a smile, a moon in the clouds, a dreamer's blush.
const kitsuneeye = collabRoof({ ring: '#2494e0', white: '#f4f6f8', core: '#16181e' }, (x, y, ax, m) => { const r = hypot(x, y + 0.02); if (r < 0.055) return 'core'; if (r < 0.08) return 'ring'; if (r < 0.13) return 'white'; if (r < 0.195) return 'ring'; });
const kitsunesmile = collabRoof({ line: '#d8389c', crown: '#ecd89c', stroke: '#f0cc9c' }, (x, y, ax, m) => {
  if (stroke(ax, y, [0, -0.36, 0.1, -0.44, 0.24, -0.47, 0.36, -0.42, 0.41, -0.35], 0.04) < 0 || hypot(ax - 0.28, y + 0.24) < 0.065) return 'line';
  if (min(disc(ax - 0.6, y + 0.2, 0.09, 0.045), disc(ax - 0.6, y + 0.4, 0.09, 0.045)) < 0) return 'stroke';
  if (min(disc(x, y - 0.06, 0.06, 0.1), disc(ax - 0.12, y - 0.02, 0.05, 0.075), line(ax, y, 0, -0.05, 0.16, -0.05, 0.035), disc(ax - 0.27, y + 0.04, 0.05, 0.04)) < 0) return 'crown';
});
const kitsunemoon = collabRoof({ moon: '#f4dca0', cloud: '#e4ecf4' }, (x, y, ax) => { if (min(hypot(ax - 0.17, y + 0.1) - 0.06, hypot(ax - 0.27, y + 0.06) - 0.07, hypot(ax - 0.38, y + 0.1) - 0.05, rect(ax - 0.25, y + 0.12, 0.17, 0.035, 0.03)) < 0) return 'cloud'; if (hypot(x, y - 0.02) < 0.15) return 'moon'; });
const kitsunedream = { paints: { cheek: '#c494d4', white: '#f0ecf4', frill: '#a45cc0' }, mark(x, y, z) {
  const ax = abs(x); if (z < 0.3 && z > 0.14 - 0.02 * cos(x * 9) && z < 0.25 + 0.03 * cos(x * 9) && y < -0.7 && ax < 0.85) return 'frill'; if (z < 0.55 || y < -0.86) return;
  if (hypot(ax - 0.55, y + 0.52) < 0.14) return 'cheek'; if (hypot(ax - 0.3, y + 0.42) < 0.055 || rect(x, y + 0.5, 0.18, 0.045, 0.04) < 0 || rect(x, y + 0.43, 0.05, 0.075, 0.04) < 0) return 'white';
} };

// Sad: lashes and brush strokes round the one eye.
const sadsolstice = { paints: { gold: { c: '#e0b040', metal: true } }, mark(x, y, z, m) {
  if (m !== 'body') return; const w = z > 0.9 ? y : -0.72 - (0.92 - z), u = x + 0.06; if (y > 0 && z < 0.9) return;
  if (abs(hypot(u * 0.8, w - 0.18) - 0.62) < 0.035 && w < -0.32 && abs(u) < 0.44) return 'gold';
  if (min(line(u, w, 0, -0.36, 0.02, -0.72, 0.04), line(u, w, -0.36, -0.28, -0.46, -0.66, 0.04), line(u, w, 0.36, -0.28, 0.5, -0.66, 0.04)) < 0) return 'gold';
} };
const sadvoir = { paints: { ink: '#22262e', sky: '#4c9cdc', pale: '#8cb4dc' }, mark(x, y, z, m) {
  if (m !== 'body') return; const u = x + 0.06, w = y + 0.02;
  if (z > 0.86) {
    if (min(line(u, w, 0.42, 0.06, 0.62, 0.14, 0.03), line(u, w, 0.46, -0.02, 0.66, 0.02, 0.03), line(u, w, 0.3, -0.14, 0.34, -0.26, 0.025), line(u, w, 0.16, -0.19, 0.18, -0.3, 0.025), line(u, w, 0.02, -0.2, 0.02, -0.3, 0.025)) < 0) return 'ink';
    if (line(x, y, -0.7, 0.42, -0.1, 0.8, 0.07) < 0 || (y > 0.72 + 0.1 * sin(x * 7) && x > -0.2) || (x > 0.6 && y > -0.1 + 0.2 * sin(x * 30))) return 'sky';
  } else if (x > 0 && x > abs(y)) return y > -0.35 + 0.14 * sin(z * 11) ? 'pale' : undefined;
  if (z < 0.86 && x > 0.72 && y > -0.62 + 0.2 * sin(z * 9)) return 'pale';
} };
const sadblood = { paints: { vein: '#c83040' }, mark(x, y, z, m) { if (m !== 'white') return; const u = x + 0.06, w = y + 0.02; if (min(line(u, w, -0.46, 0.02, -0.26, -0.02, 0.016), line(u, w, -0.26, -0.02, -0.14, 0.03, 0.014), line(u, w, -0.3, -0.12, -0.12, -0.08, 0.016), line(u, w, 0.44, 0, 0.32, -0.06, 0.016)) < 0) return 'vein'; } };

// This Guise: cracks and veins.
const guiseveins = { paints: { vein: '#e8482c' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'top') return; const w = 0.034;
  if (z > 1.0) { for (const [a, k] of [[-0.4, 1], [-0.08, 2], [0.24, 3], [0.5, 4]]) if (abs(x - a - 0.1 * sin(y * 6 + k * 2) - 0.05 * sin(y * 13 + k)) < w) return 'vein'; }
  else if (y < -0.55 && abs(x) < 0.7) { if (abs(x - 0.02 - 0.05 * sin(z * 12)) < 0.035 && z > 0.72) return 'vein'; }
  else if (abs(x) > abs(y)) { for (const [a, k] of [[-0.3, 1], [0.25, 2]]) if (abs(z - 0.72 - 0.2 * a - 0.09 * sin(y * 6 + k * 2)) < 0.035) return 'vein'; }
} };
const guiseice = { paints: { vein: '#3c98dc' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'top') return;
  if (z > 1.0) return min(line(x, y, 0.1, 0.66, 0.04, 0.0, 0.035), line(x, y, 0.04, 0.0, -0.22, -0.24, 0.035), line(x, y, 0.04, 0, 0.34, -0.06, 0.028), line(x, y, -0.22, -0.24, -0.3, -0.62, 0.035), line(x, y, 0.08, 0.5, 0.26, 0.62, 0.03)) < 0 ? 'vein' : undefined;
  if (y < -0.5 && abs(y) > abs(x)) return min(line(x, z, -0.5, 0.52, -0.56, 0.3, 0.032), line(x, z, -0.56, 0.3, -0.72, 0.3, 0.032), line(x, z, -0.72, 0.3, -0.92, 0.16, 0.032), line(x, z, -0.24, 0.98, -0.3, 1.05, 0.03)) < 0 ? 'vein' : undefined;
  if (x > 0) return min(line(y, z, 0.0, 1.05, -0.12, 0.7, 0.032), line(y, z, -0.12, 0.7, 0.02, 0.42, 0.032), line(y, z, 0.02, 0.42, -0.2, 0.1, 0.032), line(y, z, 0.02, 0.42, 0.26, 0.34, 0.028)) < 0 ? 'vein' : undefined;
} };

// Choker: the gown, the goat's robe, the cat's face, the cracked heart.
const chokerbelle = { paints: { seam: '#d8a018' }, mark(x, y, z, m) {
  if (m !== 'body' || z > 0.93) return; const [u] = flat(x, y, z), a = u > 3 ? u - 5 : u < -3 ? u + 5 : u;
  if (abs(a) < 0.04) return 'seam';
  const c = a - 0.5 * (a < 0 ? -1 : 1); if (abs(z - 0.5 - 0.7 * c * c) < 0.036 || abs(z - 0.18 - 0.7 * c * c) < 0.034) return 'seam';
} };
const chokergoat = { paints: { plum: '#7c4050', gold: '#f0b850', fold: '#b87420' }, mark(x, y, z, m) {
  if (m === 'heart') return min(line(abs(x), y, 0.04, -0.2, 0.17, -0.04, 0.022), line(x, y, 0, 0.06, 0, -0.1, 0.022)) < 0 ? 'fold' : undefined;
  if (m !== 'body') return; const w = z > 0.93 ? y : -0.72 - (0.95 - z), s = min(1, abs(x) / 0.7);
  if (z > 0.8 && abs(x) < 0.32 && w < -0.2 && w > -0.68 + 0.09 * abs(sin(x * 10))) return abs(w + 0.5) < 0.026 ? 'fold' : 'gold';
  if (y < -0.2 && w < -0.32 - 0.5 * s + 0.05 * sin(x * 14)) return abs(y) > abs(x) || z > 0.9 || y < -0.55 ? 'plum' : undefined;
} };
const chokerkitty = { paints: { ink: '#1c1c24', white: '#f4f2f4', bow: '#d02c34' }, mark(x, y, z, m) {
  if (z < 0.88 || m === 'band') return; const ax = abs(x);
  if (max(abs(x - 0.27) * 1.0 - 0.04 - 0.55 * abs(x - 0.27), abs(y - 0.13) - 0.03 - 0.45 * abs(x - 0.27), abs(x - 0.27) - 0.16) < 0) return 'bow';
  if (m === 'body') { if (poly(ax, y, [0.36, 0.02, 0.33, 0.24, 0.14, 0.1]) < 0) return 'white'; if (min(line(ax, y, 0.46, 0.0, 0.64, 0.03, 0.026), line(ax, y, 0.45, -0.11, 0.65, -0.13, 0.026), line(ax, y, 0.42, -0.21, 0.6, -0.29, 0.026)) < 0) return 'ink'; }
} };
const chokercrack = { paints: { crack: '#3c4454', slime: '#a4d42c' }, mark(x, y, z, m) {
  if (m === 'heart') return stroke(x, y, [0.02, 0.1, -0.05, 0.0, 0.05, -0.08, -0.03, -0.18, 0.02, -0.34], 0.024) < 0 ? 'crack' : undefined;
  if (m !== 'body' && m !== 'back') return; const [u, w] = flat(x, y, z);
  if (z > 0.9) return min(line(x, y, 0.4, 0.62, 0.56, 0.3, 0.05), line(x, y, 0.36, 0.14, 0.5, 0.06, 0.04)) < 0 ? 'slime' : undefined;
  return min(line(u, w, 0.1, -8.72, 0.5, -8.8, 0.05), line(u, w, 0.5, -8.8, 0.62, -8.62, 0.05), line(u, w, 5.3, 0.4, 5.7, 0.62, 0.05), line(u, w, 4.5, 0.3, 4.8, 0.2, 0.05), line(u, w, -0.8, -8.55, -0.6, -8.7, 0.045)) < 0 ? 'slime' : undefined;
} };

// Gimme: dressed up as food and friends. Eyes and a mouth sit high on the top.
const gimmeSmile = (x, y, cy) => min(hypot(abs(x) - 0.2, y - cy) - 0.055, stroke(x, y, [-0.13, cy - 0.17, 0, cy - 0.21, 0.14, cy - 0.16], 0.036));
const gimmeburger = { paints: { ink: '#201a1a', white: '#f6f2ea', cheese: '#f4d010', meat: '#5c3420', green: '#2c8c4c', red: '#d02c24' }, mark(x, y, z, m) {
  if (m !== 'top') return; if (gimmeSmile(x, y, 0.56) < 0) return 'ink';
  if (y < 0.26 && y > 0.16) return 'white'; const a = -0.04 + 0.045 * sin(x * 9 + 1), b = -0.26 + 0.03 * sin(x * 6), c = -0.42 + 0.03 * sin(x * 11 + 2);
  if (y <= 0.16 && y > a) return 'cheese'; if (y <= a && y > b) return 'meat'; if (y <= b && y > c) return 'green'; if (y <= c && y > -0.56) return 'red';
} };
const gimmedog = { paints: { ink: '#201a1a', bun: '#d8784c', leek: '#2cb46c', mustard: '#f4d020', ketchup: '#b81c28' }, mark(x, y, z, m) {
  const w = z > 0.9 ? y : y - 0.9 + z; if (m === 'hand') return;
  if (m === 'top') { if (gimmeSmile(x, y, 0.44) < 0) return 'ink'; }
  if (abs(abs(x) - 0.66 + (z > 0.9 ? 0 : 0.2 * (z - 0.9))) < 0.05 && y < 0.5 && (z > 0.88 || y < -0.7)) return 'leek';
  if (z > 0.88 || y < -0.7) { if (w < 0.12 && w > -1.1 && abs(x - 0.14 - 0.07 * sin(w * 9)) < 0.045) return 'mustard'; if (w < 0.14 && w > -0.98 && abs(x + 0.16 - 0.08 * sin(w * 8 + 1)) < 0.075) return 'ketchup'; }
  if (z <= 0.88 && abs(x) > 0.72) return 'bun';
} };
const gimmeWords = write([['THOCK', -0.6, -0.22, 0.175, 0.125, 0], ['LIFE', -0.44, -0.54, 0.175, 0.125, 0]]);
const gimmethug = { paints: { ink: '#22242c', red: '#d42830', dark: '#8c1820', slate: '#4c5870' }, mark(x, y, z, m) {
  if (m === 'hand') return;
  if (y > 0.5 && y < 0.75 && z > 0.4) { const u = abs(x), w = y - 0.62; if (hypot(u, w) < 0.07 || (u < 0.34 && abs(abs(w) - 0.05 - 0.4 * u) < 0.02)) return 'dark'; return 'red'; }
  if (m !== 'top') return; if (min(line(abs(x), y, 0.03, 0.52, 0.12, 0.46, 0.045)) < 0) return 'red';
  if (hypot(abs(x) - 0.22, y - 0.28) < 0.06 || (hypot(x, y - 0.17) < 0.11 && y < 0.18)) return 'ink';
  if (disc(x - 0.38, y - 0.14, 0.035, 0.07) < 0 || gimmeWords(x, y)) return 'slate';
} };
const gimmeslime = { paints: { ink: '#1c1a1e', eye: '#f4e03c', maw: '#5c2420', tooth: '#f4dc6c', tongue: '#f4a8b0' }, mark(x, y, z, m) {
  if (m !== 'top') return; const ax = abs(x);
  if (hypot(ax - 0.05, y - 0.42) < 0.032) return 'ink'; const e = disc(ax - 0.1, y - 0.44, 0.115, 0.17); if (e < 0) return 'eye'; if (e < 0.035) return 'ink';
  if (abs(hypot(x, y - 0.22) - 0.07) < 0.026) return 'ink';
  const lip = 0.06 + 0.35 * x * x, maw = max(disc(x, y + 0.04, 0.38, 0.46), y - lip); if (disc(x + 0.12, y + 0.46, 0.13, 0.14) < 0) return 'tongue';
  if (maw < 0) return y > lip - 0.14 - 0.035 * cos(x * 26) ? 'tooth' : 'maw'; if (maw < 0.04) return 'ink';
  if (min(line(ax, y, 0.38, 0.1, 0.52, 0.22, 0.03), stroke(x, y, [0.2, -0.5, 0.42, -0.42, 0.54, -0.28], 0.028)) < 0) return 'ink';
} };

// MeOw: coats.
const meowcalico = face({ ginger: '#d89058', black: '#2c2a30' }, (x, v, ax, m, px, y, z) => { if (m !== 'body') return; const k = 0.08 * (noise(x * 6, v * 6, z * 6, 3) - 0.5); if (x < -0.16 + k && v > 0.14 + k * 2) return 'ginger'; if (x > 0.12 + k && v > 0.52 - 2 * k && x < 0.4) return 'ginger'; if (x > 0.36 + k && v > 0.2 + k - 0.9 * max(0, x - 0.55)) return 'black'; }, -2);
const meowmoon = face({ moon: '#e8d83c' }, (x, v, ax, m) => { if (m === 'body' && max(hypot(x, v - 0.52) - 0.15, 0.13 - hypot(x - 0.02, v - 0.62)) < 0) return 'moon'; });
const meowtabby = face({ dark: '#48525f' }, (x, v, ax, m, px, y, z) => { if (m !== 'body') return; const k = noise(x * 11, v * 5, z * 5, 7); if (v > 0.3 && ax < 0.42 && k > 0.52 - 0.3 * (v - 0.3)) return 'dark'; if (ax > 0.76 && v < 0.35 && k > 0.55) return 'dark'; }, -2);

// Fukubo: Hedwig's flecks.
const fukuboflecks = { paints: { fleck: '#2c2a2e' }, mark(x, y, z, m) { if ((m !== 'body' && m !== 'brow') || z < 1.12) return; const k = 7, i = floor(x * k), j = floor(y * k), h = noise(i * 5.7, j * 3.9, 1, 9), g = noise(i * 3.1, j * 7.3, 2, 9); if (h > 0.4 && abs(x * k - i - 0.3 - 0.4 * g) < 0.26 && abs(y * k - j - 0.3 - 0.4 * h) < 0.16) return 'fleck'; } };

export const ART17 = {
  lionheat, lionsea, adriftink, tempestink, lamentink, styxink, nautink, shorisplat, arcussplat, irissplat, cloudsplat,
  vengeancesplat, radiantsonata, radiantmirage, radiantwine, radiantdivina, radiantredemption, bunnytears, bunnyblood, bunnycursed,
  ghostiedragon, ghostielove, ghostiecrown, ghostieakuma, ghostiemiku, kanjiheaven, kanjiholy, kanjideath, kanjilife, kanjihana,
  kathaven, katiron, katpearl, katrespite, kateimi, blankmiami, blankdrops, blankreveal, blankwail, oculariumpunkn, oculariumsummon,
  oculariumpalantir, oculariumtears, halfhelmtropic, misoglint, misofire, misostar, blanksheart, blanksflake, blanksalien,
  blankscross, petuniaglint, petuniasugar, yaatana2chin, tree1pupils, tree1sherbet, tree1tears, tree1log, flambertspots, stumpblood,
  stumpcopper, grimacespill, grimaceclown, quillspill, quillopal, quillhalf, quillrust, hammuspots, hammugreen, symbiofrog,
  symbiofrogs, skoolystrands, skoolyembers, albisonlouis, geekgums, geekriver, geekfan, geekreptar, beloogahockey, beloogaskeletor,
  worldwidemask, worldwidespots, nekokitsune, nekopainful, nekokurama, nekocupid, nekoantique, shibabeads, shibacross,
  bushidoseiryuu, bushidoeva, bushidotonyoku, bushidotictok, bushidoferrum, darumafuku, darumakichi, darumatengu, darumaiwa,
  darumapuff, darumastar, darumaradar, darumaferrum, darumatictok, darumatobi, fryguytears, fryguypika, fryguylantern, fryguymaul,
  thumperagaric, goomcoomwarts, fryguynoseplug, happycamperdizzy, happycampercalico, happycampermelon, magehatband, mageglasses,
  magetears, campercult, camperunicorn, camperpanda, campermaple, flippercaller, flipperdelft, flipperbanana, flipperhack,
  catjamcalico, catjamnecro, catjamchurch, kyunadots, kyunacupid, kyunanoface, kyunayasha, kyunaquinn, yuitoflowers, yuitohearts,
  yuitoyusho, yuitojoker, yuitofire, dragerisspiral, dragerisheart, divianastar, divianaswirl, divianasmoke, divianabolt,
  divianacards, sentinelring, sentinelcoals, sentinelwave, sentinelfangs, lilzombiegold, lilzombieblood, lilzombiebronze, ronronbib,
  ronronnurse, ronrontoxic, olivecamo, olivenurse, mutantblots, magesleep, mageberserk, magehaste, mageamethyst, magepetal,
  gatewaylime, gatewaybliss, gatewayrainbow, gatewaygold, biinepumpkin, biinedroid, biinewave, biinetears, biinetiger, gougeink,
  gougepink, grampsblood, parasyteblood, parasytestain, mutelagoon, mutesizzurp, osashfo, osasclown, osasstripes, osaspuppet,
  osasbirch, kapylip, kapyclaws, hellblankheart, hellblankwindow, snackeysmelon, snackeyscoconut, snackeysbanana, snackeysgrape,
  snackeysdragon, randaltears, randalbaryon, randaljoker, randalshiro, randalmictlan, ranadalstars, ranadaltears, ranadalmictlan,
  robgentleman, robtobiano, robtaegeukgi, robredalert, robazure, ofeliagrid, ofeliatears, ofeliathird, ofeliablood, ofeliastars,
  nekobow, nekobone, nekoswirl, nekogear, nekonote, tsunekotuzi, tsunekoblush, tsunekosky, tsunekostars, tsunekocake, kitsuneeye,
  kitsunesmile, kitsunemoon, kitsunedream, sadsolstice, sadvoir, sadblood, guiseveins, guiseice, chokerbelle, chokergoat,
  chokerkitty, chokercrack, gimmeburger, gimmedog, gimmethug, gimmeslime, meowcalico, meowmoon, meowtabby, fukuboflecks,
};
