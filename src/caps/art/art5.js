// Painted artwork for the sculpts in models8.js and models9.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, poly } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, cos, atan2, floor, round, PI } = Math;

// Faces tilt back towards the camera. V runs up them and N out of them, as in models2.js.
const C = cos(0.7), S = sin(0.7);
const V = (y, z) => y * C + (z - 0.6) * S, N = (y, z) => (z - 0.6) * C - y * S;

/** A spiral line, 0 at its middle, seen in a disc of radius R. */
const spiral = (u, w, pitch) => { const f = hypot(u, w) / pitch - atan2(w, u) / (2 * PI); return abs(f - round(f)) * pitch; };

// --- Dolly v1 ----------------------------------------------------------------------------

const ranebo = {
  paints: { red: '#dc3428', orange: '#ec8024', yellow: '#f0d42c', green: '#3c9c48', blue: '#2458b4', indigo: '#3c2c7c' },
  mark(x, y, z, m) {
    if (m !== 'face') return;
    const v = V(y, z);
    return v > 0.32 ? 'red' : v > 0.14 ? 'orange' : v > -0.1 ? 'yellow' : v > -0.36 ? 'green' : v > -0.66 ? 'blue' : 'indigo';
  },
};

// --- Spooder v2 -----------------------------------------------------------------------------

const DOTS = [[-0.42, 0.5, 0.16], [0.02, 0.62, 0.15], [0.44, 0.5, 0.15], [-0.2, 0.86, 0.13], [0.26, 0.88, 0.13], [-0.6, 0.2, 0.1], [0.62, 0.2, 0.1]];
const abdomen = (dot) => ({
  paints: { dot },
  mark: (x, y, z, m) => (m === 'back' && DOTS.some(([a, b, r]) => hypot(x - a, y - b) < r) ? 'dot' : undefined),
});

// --- Wrapped II --------------------------------------------------------------------------------

const bloodwrap = {
  paints: { blood: '#a01418', clot: '#4c080c' },
  mark(x, y, z) {
    const q = V(y, z), p = noise(x * 1.7 + 2, q * 6.5 + x * 0.8, 1, 4);
    return p > 0.7 ? 'clot' : p > 0.58 ? 'blood' : undefined;
  },
};

// --- Blanks -----------------------------------------------------------------------------------------

const icedcoffee = {
  paints: { milk: '#ece4d4', coffee: { c: '#a07c4c', clear: 0.4 }, crack: '#6c4c2c' },
  mark(x, y, z) {
    if (z < 0.8 || max(abs(x), abs(y - 0.03)) > 0.68) return;
    const r = hypot(x + 0.02, y - 0.02);
    if (r < 0.12 || (r < 0.56 && spiral(x + 0.02, y - 0.02, 0.24) < 0.045)) return 'milk';
    return abs(noise(x * 3, y * 3, 0, 8) - 0.5) < 0.02 ? 'crack' : 'coffee';
  },
};

const boi = {
  paints: { white: '#f4f2ee', black: '#1a1a1e' },
  mark(x, y, z) {
    if (z < 0.7) return;
    if (disc(abs(x) - 0.12, y - 0.1, 0.06, 0.12) < 0) return 'black';
    return disc(x, y - 0.08, 0.42, 0.32) < 0 ? 'white' : undefined;
  },
};

// --- Hungercorn ----------------------------------------------------------------------------------------

const picnic = {
  paints: { sky: '#5cbcdc', duck: '#f4f0e8', bill: '#ecb42c', ink: '#22202a' },
  mark(x, y, z, m) {
    if (m !== 'tongue') return;
    const v = V(y, z) + 0.6;
    if (hypot(x - 0.03, v + 0.02) < 0.045) return 'bill';
    if (hypot(x + 0.03, v - 0.05) < 0.02) return 'ink';
    if (disc(x, v + 0.02, 0.13, 0.12) < 0) return 'duck';
    return rect(x, v, 0.24, 0.17, 0.03) < 0 ? 'sky' : undefined;
  },
};

const potofgold = {
  paints: { red: '#d4342c', orange: '#ec8c2c', yellow: '#ecd83c', green: '#3c9c4c', blue: '#2c68c0', gold: { c: '#d09c34', metal: true } },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'tongue') return noise(x * 4.5, v * 4.5, 2, 3) > 0.62 ? 'gold' : ['red', 'orange', 'yellow', 'green', 'blue'][min(4, max(0, floor((x + 0.36) / 0.145)))];
    return m === 'hood' && noise(x * 5, y * 5, z * 5, 2) > 0.6 ? 'green' : undefined;
  },
};

// --- Eggface: Nest Egg --------------------------------------------------------------------------------------

const inkleaf = {
  paints: { ink: '#1c1810' },
  mark(x, y, z, m) {
    if (m !== 'body' || y > 0) return;
    // A leaf fanned out over the forehead from between the brows.
    const w = (z - 0.97) * 0.9 + (y + 0.86) * 0.45, a = atan2(x, w), r = hypot(x, w);
    const k = round(a / 0.62) * 0.62, reach = 0.4 * (1 - 0.16 * abs(k));
    return abs(k) < 2.2 && r < reach && abs(r * sin(a - k)) < 0.05 * sin((PI * r) / reach) + 0.008 ? 'ink' : undefined;
  },
};

const fern = {
  paints: { ink: '#1a1a1e' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z);
    // Two fronds: one arching over the crown, one down the left side.
    const frond = (u, t, len) => {
      if (t < 0 || t > 1) return false;
      const w = abs(u);
      return w < 0.018 || (w < len * sin(PI * (0.12 + 0.88 * t)) ** 0.7 && sin((t * 9 + w * 2.2) * 2 * PI) > 0.1);
    };
    return frond(x - 0.08 - 0.34 * (1 - (v - 0.24) / 0.74) ** 2, (v - 0.24) / 0.74, 0.32) || frond(x + 0.8 - 0.3 * v, (v + 0.42) / 0.9, 0.2) ? 'ink' : undefined;
  },
};

const mage = {
  paints: { night: '#17171f', star: { c: '#5c8ce0', metal: true }, pit: '#14141c' },
  mark(x, y, z, m) {
    const v = V(y, z), left = x + 0.02 < 0.12 * sin(v * 6.5) * (v > 0 ? 1 : 0.4);
    if (m === 'body') return left ? 'night' : undefined;
    return m === 'eye' ? (left ? 'star' : 'pit') : undefined;
  },
};

// --- Kepler -----------------------------------------------------------------------------------------------------

const elfsuit = {
  paints: { red: '#a02c30' },
  mark(x, y, z, m) { const v = V(y, z); return m === 'shirt' && (v > -0.7 || (v < -0.84 && v > -0.92)) ? 'red' : undefined; },
};

const bellringer = {
  paints: { gum: '#7c3020', tooth: '#f4f0e8' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = x + 0.42, w = V(y, z) + 0.42;
    if (max(abs(abs(u) - 0.06) - 0.045, abs(w - 0.02) - 0.05) < 0) return 'tooth';
    return disc(u, w, 0.16, 0.12) < 0 ? 'gum' : undefined;
  },
};

const frost = {
  paints: { dash: '#6cb8e4', cheek: '#ec7c94' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'shirt') return;
    const v = V(y, z);
    if (hypot(abs(x) - 0.52, v + 0.34) < 0.07) return 'cheek';
    const i = round(x / 0.19), w = v / 0.24 + (i & 1) * 0.5, j = round(w);
    return disc(x - i * 0.19, (w - j) * 0.24, 0.03, 0.065) < 0 ? 'dash' : undefined;
  },
};

// --- Goonblank -------------------------------------------------------------------------------------------------------

const bruise = {
  paints: { ink: '#5c2c9c' },
  mark(x, y, z, m) {
    if (m !== 'body' || z < 0.8) return;
    const e = 0.12 * noise(x * 6, y * 6, 1, 3) - 0.06;
    return min(rect(x + 0.02, y - 0.1, 0.14, 0.32, 0.06), rect(x - 0.06, y + 0.12, 0.28, 0.16, 0.06)) + e < 0 ? 'ink' : undefined;
  },
};

const huffed = {
  paints: { gold: '#a06c2c' },
  mark: (x, y, z, m) => (m === 'body' && 0.6 * noise(x * 4, V(y, z) * 4, z * 3, 6) + 0.4 * noise(x * 11, V(y, z) * 11, z * 9, 2) + 0.3 * max(0, -V(y, z) - 0.1) > 0.68 ? 'gold' : undefined),
};

// --- Nell & Herc ----------------------------------------------------------------------------------------------------------

const cocoaspots = {
  paints: { cocoa: '#8c5048' },
  mark: (x, y, z, m) => (m === 'body' && noise(x * 3.4 + 1, y * 3.4, z * 3.4, 5) > 0.63 ? 'cocoa' : undefined),
};

// --- Hang In There ------------------------------------------------------------------------------------------------------------

const hypno = {
  paints: { white: '#f0ece8', red: '#d02c34' },
  mark(x, y, z, m) {
    if (m !== 'body' || z < 0.8 || disc(x, y + 0.24, 0.16, 0.26) > 0) return;
    return spiral(x, (y + 0.24) * 0.65, 0.085) < 0.02 ? 'white' : 'red';
  },
};

const fairyglitter = {
  paints: { glitter: { c: '#6cbc3c', flake: '#dcf48c', density: 0.4 } },
  mark: (x, y, z, m) => (m === 'body' && z > 0.88 ? 'glitter' : undefined),
};

// --- Microdose ---------------------------------------------------------------------------------------------------------------------

const icepill = {
  paints: { red: '#d8242c', sky: '#8cd0ec' },
  mark(x, y, z, m) {
    const q = (y - 0.04) * 0.87 - (x + 0.02) * 0.5, p = (x + 0.02) * 0.87 + (y - 0.04) * 0.5;
    if (m === 'pill') return disc(p, q - 0.04, 0.17, 0.13) < 0 ? 'red' : undefined;
    return m === 'half' && q > -0.22 - 0.3 * p * p ? 'sky' : undefined;
  },
};

// --- Voidwalker -----------------------------------------------------------------------------------------------------------------------

const buzzcross = {
  paints: { cross: '#f0ece4', strip: '#c4c8cc' },
  mark(x, y, z, m) {
    if (m !== 'screen') return;
    const w = V(y, z) - 0.32;
    if (w < -0.36) return 'strip';
    return max(min(abs(x - w * 0.9), abs(x + w * 0.9)) - 0.075, hypot(x, w) - 0.27) < 0 ? 'cross' : undefined;
  },
};

const lens = {
  paints: { ring: '#4c4a50', edge: '#a8a6ac', deep: '#0e0d10' },
  mark(x, y, z, m) {
    if (m !== 'screen') return;
    const r = hypot(x, V(y, z) - 0.22);
    return r < 0.08 ? 'ring' : r < 0.17 ? 'deep' : r < 0.21 ? 'edge' : r < 0.29 ? 'deep' : r < 0.36 ? 'ring' : undefined;
  },
};

const pines = {
  paints: { dusk: '#b89868', mist: '#d4d0c4', tree: '#5c8080', far: '#94aca8' },
  mark(x, y, z, m) {
    if (m !== 'screen') return;
    const v = V(y, z), tree = (w, o, top) => { const i = round((x - o) / w), t = top + 0.18 * noise(i, w * 9, 3, 4) - v; return t > 0 && abs(x - o - i * w) < 0.012 + 0.16 * t + 0.4 * (t % 0.1); };
    if (tree(0.26, 0.04, 0.16)) return 'tree';
    if (tree(0.2, 0.12, 0.3)) return 'far';
    return v > 0.42 ? 'dusk' : 'mist';
  },
};

const astromech = {
  paints: { blue: '#2464b8', dark: '#14161c', glint: '#c8ccd4', red: '#d8342c' },
  mark(x, y, z, m) {
    if (m !== 'screen') return;
    const v = V(y, z), r = hypot(x + 0.02, v - 0.36);
    if (hypot(x + 0.08, v - 0.42) < 0.04) return 'glint';
    if (r < 0.17) return 'dark';
    if (hypot(x - 0.3, v - 0.16) < 0.08) return 'dark';
    if (hypot(x - 0.08, v - 0.06) < 0.045) return 'red';
    return r < 0.22 || max(abs(x + 0.32) - 0.12, abs(v - 0.1) - 0.05) < 0 || max(abs(x + 0.32) - 0.12, abs(v + 0.04) - 0.05) < 0 || (v > 0.44 && abs(x) > 0.3) ? 'blue' : undefined;
  },
};

// --- Xayru ---------------------------------------------------------------------------------------------------------------------------------

const warpaint = {
  paints: { ink: '#231d1c' },
  mark(x, y, z, m) {
    if (m === 'eye' || m === 'shell') return;
    const ax = abs(x), v = V(y, z);
    const p = noise(ax * 5 + 0.6 * sin(v * 5), v * 4, 1, 9);
    if (m === 'face') return p > 0.56 || line(ax, v, 0.08, 0.14, 0.66, 0.62, 0.03) < 0 ? 'ink' : undefined;
    return p > 0.5 ? 'ink' : undefined;
  },
};

const weeping = {
  paints: { tar: '#17161a', pale: '#f0d8cc' },
  mark(x, y, z, m) {
    const ax = abs(x), v = V(y, z);
    if (m === 'body') return hypot(ax - 0.84, v + 0.3) < 0.16 ? 'tar' : undefined;
    if (m !== 'face') return;
    for (const [px, b] of [[0.2, -0.34], [0.32, -0.46], [0.44, -0.28], [0.55, -0.22]]) if (line(ax, v, px, -0.08, px, b, 0.026) < 0 || hypot(ax - px, v - b) < 0.045) return 'tar';
    return v > 0.42 || line(ax, v, 0.03, 0.2, 0.05, -0.1, 0.035) < 0 ? 'pale' : undefined;
  },
};

// --- Joy Boy -------------------------------------------------------------------------------------------------------------------------------------

const flames = {
  paints: { ox: '#6c1c20' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const p = noise(x * 2.2 + y, z * 2.2 - y * 0.7, y * 2, 6);
    return abs(p - 0.52) < 0.085 && abs(x) > 0.42 ? 'ox' : undefined;
  },
};

// --- Lunar Allium ------------------------------------------------------------------------------------------------------------------------------------

const blackfrond = {
  paints: { ink: '#15151a' },
  mark(x, y, z, m) {
    if (m === 'neck') return 'ink';
    const a = atan2(y, x), i = round(a / 0.31), end = 1.1 - 0.95 * noise(i, 3, 1, 7);
    return z > 1.12 || (abs(a - i * 0.31 + 0.05 * sin(z * 9 + i)) < 0.035 + 0.05 * noise(i, z * 4, 2, 2) && z > end) ? 'ink' : undefined;
  },
};

// --- Encapsulated ----------------------------------------------------------------------------------------------------------------------------------------

const inlay = (ink, draw) => ({ paints: { ink }, mark: (x, y, z, m) => (m === 'glass' && draw(x, y - 0.03) ? 'ink' : undefined) });
const SIGIL = [0, 0.5, 0.07, 0.34, 0.24, 0.42, 0.17, 0.22, 0.05, 0.12, 0.08, -0.08, 0.26, -0.02, 0.18, -0.2, 0.07, -0.24, 0, -0.5];
const HORN = [0.32, 0.42, 0.44, 0.46, 0.4, 0.26, 0.48, 0.06, 0.62, 0.12, 0.56, -0.1, 0.4, -0.12, 0.28, 0.16];
const skullAt = (u, w, k) => {
  u /= k; w /= k;
  const head = min(disc(u, w - 0.06, 0.24, 0.21), rect(u, w + 0.17, 0.13, 0.1, 0.02));
  return head < 0 && disc(abs(u) - 0.1, w - 0.03, 0.07, 0.065) > 0 && disc(u, w + 0.09, 0.03, 0.04) > 0 && (w > -0.2 || abs(sin(u * 34)) > 0.35);
};

const deletex = inlay('#c4c8cc', (x, y) => max(min(abs(x - y * 0.55), abs(x + y * 0.55)) - 0.12, abs(y) - 0.44) < 0);
const deltaframe = inlay('#d8643c', (x, y) => { const t = poly(x, y - 0.08, [-0.4, 0.38, 0.4, 0.38, 0, -0.44]); return t < 0 && t > -0.09; });
const alchemy = inlay('#6cac9c', (x, y) => {
  const ax = abs(x), ay = abs(y);
  return min(line(ax, ay, 0, 0, 0.42, 0.5, 0.032), line(ax, y, 0, 0.18, 0.46, 0.18, 0.028), line(ax, y, 0, -0.2, 0.46, -0.2, 0.028), line(ax, y, 0, 0, 0.24, 0, 0.026)) < 0 || hypot(ax - 0.48, y - 0.18) < 0.06 || hypot(ax - 0.48, y + 0.2) < 0.06 || max(abs(ax - 0.42) - 0.1, abs(ay - 0.5) - 0.03) < 0;
});
const threegraves = inlay({ c: '#a8843c', flake: '#f0d47c', density: 0.4 }, (x, y) => skullAt(x + 0.28, y - 0.28, 1.05) || skullAt(x - 0.3, y - 0.24, 0.95) || skullAt(x, y + 0.26, 1.2));
const dragonmark = inlay('#1c1628', (x, y) => poly(abs(x), y, SIGIL) < 0 || poly(abs(x), y, HORN) < 0);

// --- Jikininkey ---------------------------------------------------------------------------------------------------------------------------------------------

/** One brush of color through a clear cast. */
const brushed = (ink, inside) => ({ paints: { ink }, mark: (x, y, z, m) => (m !== 'hole' && (m === 'rim' || inside(x, V(y, z), 0.24 * noise(x * 3, V(y, z) * 3, z, 3) - 0.12)) ? 'ink' : undefined) });
const inkblack = brushed('#26262a', (x, v, e) => abs(x * 0.7 + v * 0.55 - 0.1 + e) < 0.3 || (x > 0.3 && v < 0 && x < 0.8));
const inkgreen = brushed('#2cac64', (x, v, e) => (x < 0.02 + e && v < 0.62) || (v > 0.72 && x > 0.3));
const inkblue = brushed('#1c48b0', (x, v, e) => x > 0.16 + e && v < 0.86);

// --- Booger ------------------------------------------------------------------------------------------------------------------------------------------------------

const snotbase = {
  paints: { slime: { c: '#4cc43c', clear: 0.5, flake: '#c4f48c', density: 0.2 } },
  mark: (x, y, z, m) => (m === 'body' && z < 0.24 + 0.12 * noise(x * 5, y * 5, 1, 2) ? 'slime' : undefined),
};

const rosettes = {
  paints: { ink: '#1c1a22' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z);
    if (abs(x) < 0.66 && v > -0.62 && v < 0.6) return;
    const p = noise(x * 7, y * 7, z * 7, 4);
    return p > 0.53 && p < 0.66 ? 'ink' : undefined;
  },
};

// --- Hootie -----------------------------------------------------------------------------------------------------------------------------------------------------------

const dizzy = {
  paints: { swirl: '#a4c0e0', blush: '#ecc4b4' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'feather') return v > -0.2 && sin(x * 9.2 + 1.6) > 0.4 ? 'blush' : undefined;
    if (m !== 'eye' && m !== 'pupil' && m !== 'lid') return;
    return spiral((abs(x) - 0.44) * (x < 0 ? -1 : 1), v - 0.34, 0.165) < 0.032 ? 'swirl' : undefined;
  },
};

// --- Schrodinger ---------------------------------------------------------------------------------------------------------------------------------------------------------

const porcelain = {
  paints: { blue: '#2450b4' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'body') return abs(v + 0.42) < 0.03 && abs(x) < 0.4 ? 'blue' : undefined;
    if (m !== 'fur') return;
    for (const [a, b, p, q] of [[-0.14, 0.52, 0.06, 0.1], [-0.3, 0.5, 0.05, 0.08], [-0.78, 0.2, 0.07, 0.05], [-0.8, 0.08, 0.06, 0.04], [-0.12, 0.3, 0.05, 0.04]]) if (disc(x - a, v - b, p, q) < 0) return 'blue';
    return abs(hypot(x + 0.5, v - 0.14) - 0.2) < 0.025 && v < 0.24 ? 'blue' : undefined;
  },
};

const marigold = {
  paints: { ink: '#241e2a', petal: '#dcd878' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'body') { const p = noise(x * 5, y * 5, z * 5, 6); return p > 0.66 ? 'petal' : p < 0.34 ? 'ink' : undefined; }
    if (m !== 'fur') return;
    const u = x + 0.5, w = v - 0.14, r = hypot(u, w), a = atan2(w, u);
    if (abs(r - 0.25) < 0.04 && cos(a * 9) > 0.2) return 'petal';
    if (r > 0.17 && r < 0.22) return 'ink';
    return hypot(abs(x + 0.4) - 0.1, v - 0.62) < 0.05 || line(x, v, -0.1, 0.62, -0.14, 0.34, 0.03) < 0 ? 'ink' : undefined;
  },
};

const voltcat = {
  paints: { tip: '#2a2428', cheek: '#d8402c' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if ((m === 'fur' || m === 'ear') && z > 1.24) return 'tip';
    return m === 'fur' && hypot(x + 0.28, v + 0.09) < 0.1 ? 'cheek' : undefined;
  },
};

export const ART5 = {
  ranebo, bloodwrap, icedcoffee, boi, picnic, potofgold, inkleaf, fern, mage, elfsuit, bellringer, frost, bruise, huffed, cocoaspots, hypno, fairyglitter,
  icepill, buzzcross, lens, pines, astromech, warpaint, weeping, flames, blackfrond, deletex, deltaframe, alchemy, threegraves, dragonmark, inkblack, inkgreen,
  inkblue, snotbase, rosettes, dizzy, porcelain, marigold, voltcat,
  mooncrumbs: abdomen('#8cacf0'), icecrumbs: abdomen('#a8dcf0'), grapecrumbs: abdomen('#a4b0f0'),
};
