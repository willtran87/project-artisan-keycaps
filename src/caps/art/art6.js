// Painted artwork for the sculpts in models10.js and models11.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, poly, unrollY } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, cos, atan2, floor, round, PI } = Math;

// Faces tilt back towards the camera. V runs up them and N out of them, as in models2.js.
const C = cos(0.7), S = sin(0.7);
const V = (y, z) => y * C + (z - 0.6) * S, N = (y, z) => (z - 0.6) * C - y * S;

/** A spiral line, 0 at its middle, seen in a disc of radius R. */
const spiral = (u, w, pitch) => { const f = hypot(u, w) / pitch - atan2(w, u) / (2 * PI); return abs(f - round(f)) * pitch; };

/** A five-pointed star, r from the middle to a point. */
const star = (u, w, r) => { const s = (2 * PI) / 5; let a = atan2(u, w); a = abs(a - s * round(a / s)); const q = hypot(u, w); return q * cos(a) * 0.66 + q * sin(a) * 0.9 - r * 0.66; };

/** A stroke through a list of points: x, y, x, y, … */
const stroke = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

// --- Dread -------------------------------------------------------------------------------

const warpink = {
  paints: { ink: '#1b181e', white: '#f2eef0' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'top') return;
    const u = x - 0.4, w = V(y, z) - 0.36, edge = 0.2 * noise(x * 5, y * 5, z * 5, 3) + 0.08 * sin(w * 14);
    if (u + 0.36 + 0.16 * w < edge || w < -0.95 + edge) return;
    const f = hypot(u, w) * 5.5 + 2.4 * noise(x * 3, y * 3, z * 3, 6);
    return f - floor(f) < 0.52 ? 'ink' : 'white';
  },
};

// --- Noodle ---------------------------------------------------------------------------------

const peppermint = {
  paints: { red: '#d82c30' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'tail') return;
    if (m === 'body' && z > 1.02 && y < 0.22 && hypot(x - 0.05, y + 0.16) < 0.56) return abs(x - 0.05) < 0.09 && y > -0.36 ? 'red' : undefined;
    // Bands go round the coils, and round the curl of the tail.
    const t = m === 'tail' ? (atan2(y - 0.02, x + 0.28) / (2 * PI)) * 4 : (atan2(y, x) / (2 * PI)) * 7 + z * 1.6, f = t - floor(t);
    return f < 0.36 ? 'red' : undefined;
  },
};

// --- Dwight ----------------------------------------------------------------------------------

const CLOUDS = [[-0.44, 0.42, 1], [0.42, 0.56, 1.1], [0.02, -0.06, 0.8], [-0.44, -0.12, 0.8], [0.3, -0.34, 1], [-0.12, 0.66, 0.6]];
const miamiclouds = {
  paints: { cloud: '#f2f0f4' },
  mark(x, y, z, m) {
    if (m !== 'face') return;
    const v = V(y, z);
    for (const [a, b, k] of CLOUDS) { const u = (x - a) / k, w = (v - b) / k; if (min(hypot(u, w - 0.03) - 0.07, hypot(u - 0.07, w + 0.02) - 0.05, hypot(u + 0.08, w + 0.02) - 0.05) < 0) return 'cloud'; }
  },
};

const eternaldots = {
  paints: { dot: '#ece8f4' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z);
    for (const [a, b, r] of [[0.72, -0.56, 0.09], [-0.72, -0.6, 0.09], [0.9, -0.1, 0.08], [-0.9, -0.16, 0.08], [0.5, -0.94, 0.08], [-0.52, -0.96, 0.07], [0.8, 0.76, 0.12], [-0.8, 0.76, 0.12]]) if (hypot(x - a, v - b) < r) return 'dot';
  },
};

// --- Octopian -----------------------------------------------------------------------------------

/** Targets for eyes, painted from the middle outwards, and stripes down the throat if asked for. */
const octo = (rings, throat) => ({
  paints: { ...Object.fromEntries(rings.map((c, i) => ['r' + i, c])), ...(throat && { stripe: throat }) },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'iris' || m === 'eye') {
      const e = abs(x) < 0.34 ? hypot(x, v - 0.44) / 0.3 : hypot(abs(x) - 0.53, v - 0.25) / 0.15;
      return 'r' + min(rings.length - 1, floor(e * rings.length));
    }
    if (throat && (m === 'mouth' || m === 'tongue')) { const f = hypot(x, (v + 0.62) * 1.2) / 0.17; return f - floor(f) < 0.5 ? 'stripe' : undefined; }
  },
});

// --- Fubsy ----------------------------------------------------------------------------------------

const sealspots = {
  paints: { spot: '#5c5c5a' },
  mark: (x, y, z, m) => (m === 'body' && V(y, z) > 0.28 && noise(x * 6, y * 6, z * 6, 3) > 0.62 ? 'spot' : undefined),
};

const copperpatch = {
  paints: { copper: { c: '#8c4c34', metal: true } },
  mark: (x, y, z, m) => (m === 'body' && 0.75 * noise(x * 3.2, y * 3.2, z * 3.2, 7) + 0.25 * noise(x * 11, y * 11, z * 11, 2) > 0.62 ? 'copper' : undefined),
};

// --- Soomblank ---------------------------------------------------------------------------------------

const firepanda = {
  paints: { white: '#f4f0e8', nose: '#dc3c34' },
  mark(x, y, z, m) {
    const u = abs(x) / 1.1, w = (y - 0.04) / 1.1;
    if (m === 'ink' && u < 0.05 && abs(w + 0.12) < 0.03) return 'nose';
    if (m !== 'cat') return;
    return min(disc(u - 0.1, w + 0.32, 0.24, 0.2), poly(u, w, [0.0, 0.32, 0.05, 0.32, 0.1, -0.2, 0, -0.2]), poly(u, w, [0.27, 0.24, 0.41, 0.14, 0.41, 0.4])) < 0 ? 'white' : undefined;
  },
};

// --- Dragonscale -----------------------------------------------------------------------------------------

const crp = {
  paints: { splat: '#1d1c1e' },
  mark(x, y, z, m) {
    if (m !== 'scale') return;
    const u = x - 0.04, w = y - 0.12, a = atan2(w, u);
    return hypot(u, w) < 0.26 + 0.09 * sin(a * 5 + 1) + 0.05 * sin(a * 9) ? 'splat' : undefined;
  },
};

const redalertcamo = {
  paints: { grey: '#94969c', red: '#b01c28' },
  mark(x, y, z) {
    if (y < -0.58 + 0.04 * sin(x * 21) && y > -0.95 && z > 0.62) return 'red';
    return noise(x * 3.6, y * 3.6, z * 3.6, 5) > 0.55 ? 'grey' : undefined;
  },
};

const flamefront = {
  paints: { orange: '#f07820', yellow: '#f4c030', red: '#e4482c' },
  mark(x, y, z) {
    const u = x - 0.1, w = unrollY(y, z) + 0.62, d = hypot(u * 0.75, w) + 0.16 * noise(x * 4, y * 4, z * 4, 2);
    if (d > 0.52 || w > 0.34) return;
    return u - 0.4 * w < -0.12 ? 'yellow' : u > 0.42 ? 'red' : 'orange';
  },
};

// --- SS DM ---------------------------------------------------------------------------------------------------

const obito = {
  paints: { violet: '#7444a8', scar: '#e8843c' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'eye') return x > 0 ? 'violet' : undefined;
    return m === 'face' && v < -0.14 && abs(abs(x) - 0.3 - 0.4 * (v + 0.2)) < 0.12 && sin(x * 62) > 0.4 ? 'scar' : undefined;
  },
};

const tricolour = {
  paints: { yellow: '#e4b428', red: '#c8283c', cyan: '#2494bc' },
  mark(x, y, z, m) {
    if (m !== 'band') return;
    return x + 0.3 * V(y, z) < -0.42 ? 'yellow' : x < 0.28 ? 'cyan' : 'red';
  },
};

// --- La Rosa ----------------------------------------------------------------------------------------------------

const passingnotes = {
  paints: { ink: '#1a181c', rule: '#5c9cd0' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    // Lettering scratched across the front in felt tip.
    if (y < -0.72) {
      const u = x + 0.02 * sin(z * 30), w = z - 0.42;
      const d = min(stroke(u, w, [-0.68, 0.2, -0.64, -0.2, -0.42, -0.18, -0.4, 0.22], 0.04), stroke(u, w, [-0.24, -0.2, -0.22, 0.22, -0.02, 0.14, -0.2, 0.0, 0.0, -0.22], 0.04), stroke(u, w, [0.14, 0.2, 0.12, -0.2], 0.04), stroke(u, w, [0.13, 0, 0.36, 0.02], 0.04), stroke(u, w, [0.38, 0.22, 0.34, -0.22], 0.04), stroke(u, w, [0.6, 0.24, 0.56, -0.06], 0.045), hypot(u - 0.54, w + 0.19) - 0.05);
      if (d < 0) return 'ink';
    }
    return abs(unrollY(y, z) + 0.72) < 0.03 && abs(x) > 0.34 || abs(y - 0.6) < 0.03 && z > 0.7 && abs(x) > 0.4 ? 'rule' : undefined;
  },
};

// --- Keybuto III ------------------------------------------------------------------------------------------------------

const tealplates = {
  paints: { teal: '#1c5c5c' },
  mark: (x, y, z, m) => (m === 'curl' || (m === 'helm' && abs(x) > 0.66 && V(y, z) < 0.6) ? 'teal' : undefined),
};

// --- Artkey -------------------------------------------------------------------------------------------------------

/** Ropes of the thumbprint painted by how far out they lie; see `arches` in models11.js. */
const ropes = (...colours) => ({
  paints: Object.fromEntries(colours.map((c, i) => ['k' + i, c])),
  mark(x, y, z, m) {
    if (m === 'body') return;
    const u = max(-0.88, min(0.88, x)), w = max(-0.88, min(0.88, y)), corner = (u - 0.66) * 0.77 - (w + 0.56) * 0.64 > -0.17;
    return 'k' + (corner ? 0 : min(colours.length - 1, max(0, round((hypot(u - 0.34, w + 0.72) - 0.1) / 0.205))));
  },
});

const halendor = {
  paints: { yellow: '#ecb428', orange: '#e06420', red: '#a83028', wine: '#5c2438' },
  mark(x, y, z, m) {
    if (m === 'body') return;
    const t = 0.62 * x - 0.8 * unrollY(y, z) + 0.5 * noise(x * 4, y * 4, z * 4, 5);
    return t < -0.44 ? 'yellow' : t < -0.02 ? 'orange' : t < 0.4 ? 'red' : t < 0.7 ? 'wine' : undefined;
  },
};

// --- Fang ------------------------------------------------------------------------------------------------------------

const redstars = {
  paints: { red: '#c42438', white: '#f0ece8' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'eye' || m === 'iris' || m === 'pupil') return star(abs(x) - 0.53, v - 0.1, 0.24) < 0 ? 'red' : 'white';
    return (m === 'body' || m === 'scale') && v > 0.2 && star(x, v - 0.6, 0.21) < 0 ? 'red' : undefined;
  },
};

// --- Omega --------------------------------------------------------------------------------------------------------------

const pinkdrip = {
  paints: { pink: '#e8788c' },
  mark(x, y, z, m) {
    if (m === 'eye') return;
    if (m === 'limb') return 'pink';
    // It runs down from the groove under the head, over the front and the sides.
    const i = round(x / 0.24), drop = 0.16 + 0.34 * noise(i, 3, 7, 2), v = y - max(0, 0.9 - z) * 0.5;
    return y < 0.12 && (v > -0.12 || (abs(x - i * 0.24) < 0.08 && v > -0.1 - drop)) ? 'pink' : undefined;
  },
};

// --- Resin Party Blanks ---------------------------------------------------------------------------------------------------

const heartlet = {
  paints: { heart: '#f8f4fa' },
  mark(x, y, z) {
    if (z < 0.85) return;
    const u = abs(x + 0.32), w = y + 0.4;
    return min(hypot(u - 0.065, w - 0.03) - 0.08, poly(u, w, [0, 0.04, 0.135, 0.0, 0, -0.15])) < 0 ? 'heart' : undefined;
  },
};

const cherrytop = {
  paints: { red: '#c01c2c', cream: '#ecdcc8' },
  mark(x, y, z) {
    if (z < 0.86 || rect(x, y - 0.02, 0.74, 0.76, 0.12) > 0) return;
    const bay = min(disc(x - 0.3, y - 0.3, 0.28, 0.36), rect(x - 0.4, y - 0.7, 0.34, 0.36, 0.1));
    return x < -0.5 + 0.1 * sin(y * 3) ? 'red' : bay < 0 ? undefined : 'cream';
  },
};

const lemonadetop = {
  paints: { pink: '#ec4c8c', yellow: '#e4e03c' },
  mark(x, y, z) {
    if (z < 0.86 || rect(x, y - 0.02, 0.74, 0.76, 0.12) > 0) return;
    if (disc(x - 0.08, y - 0.34, 0.3, 0.46) < 0) return;
    return x - 0.02 + 0.14 * sin(y * 4) < 0 ? 'pink' : 'yellow';
  },
};

const bluewave = {
  paints: { white: '#f2f2f4' },
  mark: (x, y, z) => (z > 0.86 && rect(x, y - 0.02, 0.74, 0.76, 0.12) < 0 && x > 0.2 - 0.16 * sin(y * 3.4 + 0.6) ? 'white' : undefined),
};

// --- Decaffeinated Watcher --------------------------------------------------------------------------------------------------

const sadclown = {
  paints: { white: '#f0ece4', ink: '#17141a', red: '#d42c28' },
  mark(x, y, z, m) {
    const v = V(y, z), ax = abs(x);
    if (N(y, z) < 0.05) return v < -0.5 || z < 0.5 ? 'ink' : undefined;
    if (m === 'eye') return;
    if (hypot(x, v + 0.3) < 0.14) return 'red';
    const e = disc(ax - 0.38, v - 0.04, 0.3, 0.42);
    if (e < 0) return 'white';
    if (stroke(ax, v, [0.14, 0.58, 0.4, 0.68, 0.7, 0.48], 0.05) < 0) return 'ink';
    // A frown, painted white with a black smile turned upside down in it.
    const f = v + 0.78 + 0.9 * x * x, w = ax - 0.46;
    if (max(abs(f - 0.02) - 0.035, w + 0.06) < 0) return 'ink';
    if (max(abs(f) - 0.13, w) < 0) return 'white';
    return v < -0.5 ? 'ink' : undefined;
  },
};

const totoro = {
  paints: { cream: '#ece8dc', ink: '#2a282c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z);
    if (N(y, z) > 0 && v > 0.52) { const i = round(x / 0.3); return abs(v - 0.7 + 0.5 * abs(x - i * 0.3)) < 0.03 && abs(x - i * 0.3) < 0.07 ? 'ink' : undefined; }
    if (y > -0.4 || disc(x, v + 0.98, 0.8, 0.46) > 0) return;
    const row = round((v + 0.76) / 0.17), u = x / 0.3 + (row & 1) * 0.5, i = u - round(u);
    return abs(v + 0.76 - row * 0.17 + 0.3 * abs(i) * 0.5 - 0.02) < 0.028 && abs(i) < 0.32 ? 'ink' : 'cream';
  },
};

const carboned = {
  paints: { white: '#eeeae2', red: '#c8301c' },
  mark(x, y, z, m) {
    const v = V(y, z), ax = abs(x);
    if (m !== 'body' || N(y, z) < 0) return;
    if (min(disc(ax - 0.07, v + 0.4, 0.045, 0.08), disc(ax - 0.38, v - 0.04, 0.31, 0.42)) < 0) return;
    const d = min(disc(x, v - 0.08, 0.74, 0.54), poly(ax, v, [0.3, 0.4, 0.72, 0.0, 0.76, 0.82]), rect(x, v + 0.52, 0.4, 0.22, 0.08));
    if (v < -0.58 && abs(x / 0.13 - round(x / 0.13)) < 0.12) return;
    return d < 0 ? 'white' : d < 0.09 + 0.02 * sin(atan2(v, x) * 30) ? 'red' : undefined;
  },
};

// --- Lucette ----------------------------------------------------------------------------------------------------------------------

const billy = {
  paints: { red: '#b8242c', white: '#f0e4e0' },
  mark(x, y, z, m) {
    const ax = abs(x);
    if (m === 'cheek') return spiral(ax - 0.6, y + 0.08, 0.11) < 0.026 ? 'white' : 'red';
    if (m !== 'body') return;
    const w = y < -0.7 ? z - 0.44 : z > 0.8 ? y - 0.8 : 9;
    return min(poly(ax, w, [0.03, 0.03, 0.26, 0.12, 0.26, -0.12, 0.03, -0.03]), hypot(x, w) - 0.055) < 0 ? 'red' : undefined;
  },
};

// --- Nonekomata ----------------------------------------------------------------------------------------------------------------------

const tabby = {
  paints: { stripe: '#2c2c30' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'face') return;
    return sin(V(y, z) * 21 + 3 * abs(x) + 2.4 * noise(x * 3, y * 3, z * 3, 4)) > 0.55 ? 'stripe' : undefined;
  },
};

const whiteface = {
  paints: { face: '#e8dcd0' },
  mark: (x, y, z, m) => (m === 'face' && !(abs(x) < 0.3 && V(y, z) > 0.3) ? 'face' : undefined),
};

// --- EzBook ------------------------------------------------------------------------------------------------------------------------------

/** Another sign under the glass; the glass shows wherever the sign isn't. */
const sign = (shape, glass, icon) => ({
  paints: { glass, icon },
  mark(x, y, z, m) { return m !== 'glass' && m !== 'icon' ? undefined : shape(x - 0.02, y) < 0 ? 'icon' : 'glass'; },
});
const bolt = (u, w) => min(poly(u, w, [0.1, 0.32, -0.14, -0.04, 0.02, -0.02]), poly(u, w, [-0.1, -0.32, 0.14, 0.04, -0.02, 0.02])) - 0.012;
const dollar = (u, w) => min(stroke(u, w, [0.14, 0.14, 0.04, 0.2, -0.1, 0.17, -0.13, 0.08, -0.06, 0.01, 0.08, -0.02, 0.13, -0.1, 0.08, -0.18, -0.06, -0.2, -0.14, -0.13], 0.036), max(abs(u) - 0.02, abs(w) - 0.28));
const label = (u, w) => min(max(abs(w) - 0.1, abs(u) - 0.32, 0.028 - abs(u / 0.13 - round(u / 0.13)) * 0.13), max(abs(abs(w) - 0.19) - 0.025, abs(u) - 0.24));

// --- Spooder v1 -----------------------------------------------------------------------------------------------------------------------------

const BACK = [[-0.44, 0.44, 0.1], [-0.02, 0.58, 0.11], [0.42, 0.46, 0.1], [-0.26, 0.82, 0.09], [0.26, 0.84, 0.09], [-0.66, 0.24, 0.07], [0.66, 0.26, 0.07], [0.02, 0.98, 0.07]];
const backdots = (dot) => ({
  paints: { dot },
  mark(x, y, z, m) { if (m === 'back') for (const [a, b, r] of BACK) if (hypot(x - a, y - b) < r) return 'dot'; },
});

// --- Tete --------------------------------------------------------------------------------------------------------------------------------------

const HUES = ['#9c7cc8', '#dc3830', '#e4582c', '#ec8c2c', '#ecc42c', '#a4c83c', '#3ca850', '#2c94c0', '#2c64c4'];
const rainbowscales = {
  paints: Object.fromEntries(HUES.map((c, i) => ['h' + i, c])),
  mark(x, y, z, m) {
    if (m !== 'body') return;
    // Starts at the top and runs anticlockwise, the way the photo does.
    let a = atan2(V(y, z) - 0.26, x - 0.1) / (2 * PI) - 0.2; a -= floor(a);
    return 'h' + min(8, floor(a * 9 + 0.5 * noise(x * 5, y * 5, z * 5, 3)));
  },
};

// --- Cacodemon ------------------------------------------------------------------------------------------------------------------------------------

const taegeuk = {
  paints: { red: '#d8382c', blue: '#2458b8' },
  mark: (x, y, z, m) => (m !== 'horn' ? undefined : x < 0 ? 'red' : 'blue'),
};
const laserhorns = {
  paints: { red: '#dc3c54' },
  mark: (x, y, z, m) => (m === 'horn' && (V(y, z) < 0 || abs(x) > 0.44 && V(y, z) < 0.64 || abs(x) > 0.66) ? 'red' : undefined),
};
const polarize = {
  paints: { white: '#eceae6', black: '#1a191d' },
  mark(x, y, z, m) {
    const light = x < 0;
    if (m === 'body') return light ? 'white' : 'black';
    return m === 'horn' || m === 'tooth' ? (light ? 'black' : 'white') : undefined;
  },
};

// --- jAnus -------------------------------------------------------------------------------------------------------------------------------------------

const rawpatches = {
  paints: { raw: '#8c2024' },
  mark: (x, y, z, m) => (0.7 * noise(x * 3, y * 3, z * 3, 8) + 0.3 * noise(x * 9, y * 9, z * 9, 1) > 0.6 ? 'raw' : undefined),
};

export const ART6 = {
  warpink, peppermint, miamiclouds, eternaldots,
  octoamericana: octo(['#1c1c2c', '#f0ece6', '#2c5cb4', '#f0ece6', '#c82c34', '#2c4c9c']),
  octobloodbath: octo(['#1c1c20', '#5cc8c0', '#c83024', '#1c2024', '#5cc8c0', '#c83024']),
  octorubicon: octo(['#1c1418', '#d8342c', '#f0ece6', '#a8242c', '#f0ece6']),
  octovio: octo(['#2c1c40', '#ece4f0', '#8c5cb4', '#1c1c30', '#d8d0ec', '#6c4ca0']),
  octoghoul: octo(['#1c1a20', '#3cb83c', '#1c1a20', '#d8342c', '#1c1a20', '#3cb83c'], '#1c1418'),
  sealspots, copperpatch, firepanda, crp, redalertcamo, flamefront, obito, tricolour, passingnotes, tealplates,
  halendor,
  bloodronin: ropes('#f0bc2c', '#f0bc2c', '#e88420', '#dc4c20', '#c8281c', '#4c1418'),
  predator: ropes('#e03428', '#7c2c9c', '#d86c74', '#e0907c', '#ecdcc4'),
  redstars, pinkdrip, heartlet, cherrytop, lemonadetop, bluewave, sadclown, totoro, carboned, billy, tabby, whiteface,
  cobaltbolt: sign(bolt, { c: '#142c24', flake: '#5cdc9c', density: 0.4 }, '#e8443c'),
  marsbolt: sign(bolt, { c: '#3c2c9c', flake: '#8c8cf0', density: 0.4 }, '#d8342c'),
  goldendollar: sign(dollar, '#8c9098', '#e8b434'),
  blacklabel: sign(label, '#1a191d', '#e87c8c'),
  goldback: backdots('#c49c4c'), greenback: backdots('#4c8c54'),
  rainbowscales, taegeuk, laserhorns, polarize, rawpatches,
};
