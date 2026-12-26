// Painted artwork for the sculpts in models4.js and models5.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, poly, unrollX, unrollY } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, floor } = Math;

const top = (z) => z > 0.86;

// --- Fraktal Blank ------------------------------------------------------------------

const mouldspots = {
  paints: { pink: '#e8507c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = unrollY(y, z), u = unrollX(x, z);
    if (z < 0.9) return (abs(u) > 0.62 && abs(v) < 0.62 && rect(abs(v) - 0.42, z - 0.5, 0.34, 0.3, 0.1) < 0) || hypot(u - 0.3, v + 1.2) < 0.07 || hypot(u + 0.4, v + 1.36) < 0.05 ? 'pink' : undefined;
    const corner = abs(x) + abs(y) * 1.05 > 1.16 + 0.05 * sin(x * 9);
    return corner || hypot(x + 0.02, y + 0.14) < 0.2 || hypot(x + 0.16, y - 0.24) < 0.09 || hypot(x - 0.2, y - 0.4) < 0.08 || hypot(x - 0.42, y - 0.1) < 0.06 || hypot(x + 0.42, y + 0.02) < 0.05 ? 'pink' : undefined;
  },
};

const crossed = {
  paints: { sky: '#a8ccd8', rose: '#ec8c8c', dot: '#e4e0d8' },
  mark(x, y, z, m) {
    if (m !== 'body' || !top(z)) return;
    if (line(x, y, -0.4, -0.4, 0.4, 0.42, 0.12) < 0) return 'rose';
    if (line(x, y, 0.4, -0.4, -0.4, 0.42, 0.12) < 0) return 'sky';
    return min(hypot(abs(x) - 0.44, y), hypot(x, abs(y) - 0.44)) < 0.065 ? 'dot' : undefined;
  },
};

// LET IT SNOW, in marker pen.
const scrawl = {
  paints: { ink: '#1f2a38' },
  mark(x, y, z, m) {
    if (m !== 'body' || !top(z)) return;
    const w = 0.036, u = x + 0.06 * y, l = (ax, ay, bx, by) => line(u, y, ax, ay, bx, by, w), T = (c, a, b) => min(l(c - 0.12, a, c + 0.12, a), l(c, a, c, b));
    const one = min(l(-0.4, 0.58, -0.4, 0.34), l(-0.4, 0.34, -0.22, 0.34), l(-0.08, 0.58, -0.08, 0.34), l(-0.08, 0.58, 0.08, 0.58), l(-0.08, 0.46, 0.06, 0.46), l(-0.08, 0.34, 0.08, 0.34), T(0.34, 0.58, 0.34));
    const two = min(l(-0.14, 0.16, -0.14, -0.1), T(0.14, 0.16, -0.1));
    const three = min(l(-0.4, -0.32, -0.56, -0.38), l(-0.56, -0.38, -0.42, -0.48), l(-0.42, -0.48, -0.58, -0.58), l(-0.28, -0.58, -0.28, -0.32), l(-0.28, -0.32, -0.12, -0.58), l(-0.12, -0.58, -0.12, -0.32), abs(disc(u - 0.09, y + 0.45, 0.1, 0.13)) - w, l(0.28, -0.32, 0.34, -0.58), l(0.34, -0.58, 0.42, -0.42), l(0.42, -0.42, 0.5, -0.58), l(0.5, -0.58, 0.56, -0.32));
    return min(one, two, three) < 0 ? 'ink' : undefined;
  },
};

// --- Box Head -------------------------------------------------------------------------

const thiswayup = {
  paints: { ink: '#23241f' },
  mark(x, y, z, m) {
    if (m !== 'body' || x < 0.7 || z > 1.0) return;
    return min(poly(y, z, [-0.34, 0.6, 0.34, 0.6, 0, 0.94]), rect(y, z - 0.42, 0.15, 0.2)) < 0 ? 'ink' : undefined;
  },
};

// --- Bongoface --------------------------------------------------------------------------------

const darkstripes = {
  paints: { ink: '#1d1719' },
  mark(x, y, z, m) {
    if (m === 'eye') return;
    const v = unrollY(y, z), u = unrollX(x, z), w = 0.05 + 0.03 * noise(u * 4, v * 4, 1, 3);
    return abs(((u * 0.75 + v * 0.55 + 0.12 * sin(v * 5) + 5.1) % 0.62) - 0.31) < w * 1.2 ? 'ink' : undefined;
  },
};

const catface = {
  paints: { ink: '#1c191c' },
  mark(x, y, z, m) {
    if (m !== 'face' && m !== 'lip') return;
    const a = abs(x);
    return min(line(a, y, 0.16, -0.04, 0.38, 0.02, 0.018), line(a, y, 0.16, -0.12, 0.38, -0.13, 0.018), line(a, y, 0.14, -0.2, 0.32, -0.28, 0.018), disc(x, y + 0.0, 0.1, 0.075), line(x, y, 0, 0, 0, -0.2, 0.014)) < 0 ? 'ink' : undefined;
  },
};

const fan = {
  paints: { cream: '#f0e4dc' },
  mark(x, y, z, m) {
    if (m !== 'body' || z < 0.85) return;
    const q = y - 0.62;
    return min(line(x, q, 0, 0.02, 0, 0.2, 0.05), line(abs(x), q, 0.1, 0, 0.24, 0.17, 0.05)) < 0 ? 'cream' : undefined;
  },
};

// --- Crescent Cap ----------------------------------------------------------------------------------

const ribs = {
  paints: { bone: '#eeeae4', ink: '#17161a' },
  mark(x, y, z, m) {
    if (m === 'moon') return hypot(x - 0.36, y - 0.14) < 0.07 || (abs(y + 0.16) < 0.09 && x > 0.22 && x < 0.42 && abs(((x + 1) % 0.07) - 0.035) < 0.014) || line(x, y, 0.22, -0.16, 0.42, -0.16, 0.012) < 0 ? 'ink' : undefined;
    if (m !== 'body' || !top(z)) return;
    return min(line(x, y, -0.22, 0.2, -0.22, -0.16, 0.032), line(x, y, -0.09, 0.27, -0.09, -0.24, 0.032), line(x, y, 0.04, 0.24, 0.04, -0.22, 0.032)) < 0 ? 'bone' : undefined;
  },
};

// --- Mortem -------------------------------------------------------------------------------------------

const xmarks = {
  paints: { ink: '#2a2826', red: '#c42c2c' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'floor') return;
    const u = unrollX(x, z), v = unrollY(y, z);
    if (min(line(u, v, -0.62, -0.78, -0.3, -1.06, 0.05), line(u, v, -0.34, -0.76, -0.6, -1.1, 0.05)) < 0) return 'red';
    const i = floor(u / 0.3 + 9), j = floor(v / 0.3 + 9), p = noise(i * 3.7, j * 2.9, 1, 5);
    return hypot(u / 0.3 + 9 - i - 0.3 - 0.4 * p, v / 0.3 + 9 - j - 0.7 + 0.4 * p) < 0.17 ? 'ink' : undefined;
  },
};

// --- Hellcap, Cross Cap --------------------------------------------------------------------------------

/** Paint running off the front and right edges of the top face. */
const runs = (x, y, z, start) => {
  const v = unrollY(y, z), u = unrollX(x, z);
  const front = -0.62 - start, long = 0.2 + 0.36 * noise(floor(u * 5.5) * 3.1, 2, 1, 7), c = u * 5.5 - floor(u * 5.5) - 0.5;
  if (v < front && abs(u) < 0.85) return v > front - 0.12 || (abs(c) < 0.3 && v > front - long);
  return false;
};

const bloodedge = {
  paints: { blood: '#c81c24' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = unrollX(x, z), v = unrollY(y, z);
    return runs(x, y, z, -0.12) || (noise(u * 9, v * 9, 2, 3) > 0.83 && v < 0.1) ? 'blood' : undefined;
  },
};

const slimedots = {
  paints: { lime: '#a4c43c', ink: '#1b1c1e' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = unrollX(x, z), v = unrollY(y, z);
    if (z > 0.93 && v > -0.3 - 0.16 * sin(u * 5)) return hypot(abs(u) - 0.45, v - 0.42) < 0.12 || hypot(u - 0.3, v + 0.02) < 0.06 ? 'lime' : 'ink';
    if (v < -0.72 && !runs(x, y, z, 0.1)) return noise(u * 4.2, v * 4.2, 1, 8) > 0.72 ? 'lime' : 'ink';
    return 'lime';
  },
};

const slaughter = {
  paints: { ink: '#1b1a1c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = unrollX(x, z), v = unrollY(y, z);
    return noise(u * 3.6 + 3, v * 2.2, 1, 6) > 0.56 || (v < -1.2 && !runs(x, y, z, 0.3)) ? 'ink' : undefined;
  },
};

const twotone = {
  paints: { pink: '#e8848c', ink: '#231f22' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = unrollX(x, z), v = unrollY(y, z), edge = 0.5 + 0.05 * sin(u * 6 + v * 4);
    if (z > edge) return 'ink';
    return noise(u * 4, v * 4, 2, 9) > 0.7 ? 'ink' : 'pink';
  },
};

// --- Watcher ----------------------------------------------------------------------------------------------

const splashed = {
  paints: { blood: '#7c1424' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = unrollX(x, z), v = unrollY(y, z);
    const slash = line(u, v, -0.3, -1.0, 0.5, -0.36, 0.13 + 0.07 * sin(u * 13));
    const spray = noise(u * 5.5, v * 5.5, 3, 4) > 0.78;
    return min(slash, line(u, v, 0.32, 0.5, 0.36, 0.2, 0.09), line(u, v, -0.05, 1.0, 0.0, -0.2, 0.02), line(u, v, -1.0, -0.3, 0.9, 0.05, 0.02)) < 0 || spray ? 'blood' : undefined;
  },
};

const owlbeak = {
  paints: { ink: '#1d1a1a' },
  mark: (x, y, z, m) => (m === 'body' && poly(abs(x), y, [0, -0.06, 0.12, -0.2, 0, -0.52]) < 0 ? 'ink' : undefined),
};

// --- Zed --------------------------------------------------------------------------------------------------------

const branches = {
  paints: { bark: '#2c2226', bloom: '#ec9cb4' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'skull') return;
    const u = unrollX(x, z), v = unrollY(y, z);
    const twig = min(line(u, v, -0.7, -1.3, -0.5, -0.4, 0.05), line(u, v, -0.5, -0.4, -0.62, 0.5, 0.04), line(u, v, -0.54, -0.5, 0.1, -0.8, 0.035), line(u, v, -0.56, 0.1, -0.2, 0.62, 0.03));
    if (twig < 0.1 && noise(u * 9, v * 9, 1, 12) > 0.66) return 'bloom';
    return twig < 0 ? 'bark' : undefined;
  },
};

// --- Fugu --------------------------------------------------------------------------------------------------------------

const cobweb = {
  paints: { web: '#dce6f4' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = unrollX(x, z), v = unrollY(y, z);
    if (noise(u * 2, v * 2, 1, 2) < 0.42) return;
    const r = (a, b, c) => abs(((u * a + v * b + 0.2 * sin(u * 3 + v * 2 + c) + 9) % 0.46) - 0.23) < 0.012;
    return r(1, 0.35, 0) || r(-0.4, 1, 2) || r(0.75, 0.8, 4) ? 'web' : undefined;
  },
};

// --- Coyote -----------------------------------------------------------------------------------------------------------------

const badger = {
  paints: { ink: '#26262a', red: '#c4302c' },
  mark(x, y, z, m) {
    const v = unrollY(y, z), a = abs(x);
    if (m === 'body') return a > 0.5 || v < -0.95 || (y > 0.3 && a > 0.12) ? 'ink' : undefined;
    if (m === 'snout') return min(poly(a, v, [0, 0.12, 0.16, 0.44, 0, 0.36]), line(a, v, 0.5, -0.62, 0.55, -0.78, 0.05)) < 0 ? 'red' : undefined;
    return undefined;
  },
};

const gore = {
  paints: { blood: '#4a1418' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'snout') return;
    const v = unrollY(y, z), a = x * 1.1;
    return v < -0.44 && v > -1.25 && noise(a * 5, v * 3.4, 1, 5) > 0.6 - 0.12 * max(0, 1 - abs(v + 0.6) * 4) ? 'blood' : undefined;
  },
};

// --- Bara ---------------------------------------------------------------------------------------------------------------------

const bloodied = {
  paints: { blood: '#a41c20', cloth: '#24262e' },
  mark(x, y, z, m) {
    if (m === 'body') return y > 0.3 && z > 0.8 ? 'cloth' : undefined;
    return (m === 'face' || m === 'horn') && noise(x * 5.5, y * 5.5, z * 5.5, 7) > 0.68 ? 'blood' : undefined;
  },
};

/** Copper gone green: teal paint caught in the hollows and streaks. */
const verdigris = {
  paints: { teal: '#3cc0c8', ink: '#1a1a1e' },
  mark(x, y, z, m) {
    if (m === 'eye' || m === 'pupil') return;
    const n = noise(x * 7, y * 7, z * 7, 21);
    if (m === 'mane' || m === 'body') return n > 0.6 ? 'teal' : n < 0.42 ? 'ink' : undefined;
    return n > (m === 'face' ? 0.84 : 0.76) ? 'teal' : undefined;
  },
};

export const ART3 = {
  mouldspots, crossed, scrawl, thiswayup, darkstripes, catface, fan, ribs, xmarks, bloodedge, slimedots, slaughter, twotone,
  splashed, owlbeak, branches, cobweb, badger, gore, bloodied, verdigris,
};
