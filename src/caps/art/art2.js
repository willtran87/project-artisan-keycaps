// Painted artwork for the sculpts in models2.js and models3.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, poly, unrollY } from '../../render/sdf.js';
import { C, S } from '../models/models2.js';

const { abs, min, hypot, atan2, floor, round, PI } = Math;

const skirt = (z) => z < 0.93;
/** Down the front of a Bean, measured so that his eyes come at 0.16 and his mouth at -0.13. */
const bean = (y, z) => { const v = unrollY(y, z); return v > -0.5 ? v + 0.15 : v < -0.65 ? v : v * 2.0 + 0.65; };
/** A sparkle with four points. */
const sparkle = (x, y, cx, cy, r) => abs(x - cx) ** 0.55 + abs(y - cy) ** 0.55 < r ** 0.55;
const cellHash = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5; return v - floor(v); };
/** Loose confetti: which of `count` colours a dot here has, or -1 between dots. */
const confetti = (x, y, size, r, count, fill = 1) => {
  const i = floor(x / size), j = floor(y / size), h = cellHash(i, j);
  if (h > fill) return -1;
  const dx = x / size - i - 0.3 - 0.4 * cellHash(j, i + 7), dy = y / size - j - 0.3 - 0.4 * cellHash(i + 3, j);
  return hypot(dx, dy) * size < r * (0.7 + 0.5 * h) ? floor(cellHash(i + 9, j + 5) * count) : -1;
};

// --- DeagCaps: Bean -----------------------------------------------------------------

const beanstars = {
  paints: { star: '#f4e8dc' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'arm' && m !== 'belly') return;
    const v = bean(y, z);
    if (sparkle(x, v, -0.32, 0.14, 0.34) || sparkle(x, v, 0.32, 0.14, 0.34) || sparkle(x, v, 0.04, -0.98, 0.26) || sparkle(x, v, -0.46, -0.62, 0.18) || sparkle(x, v, 0.5, -1.3, 0.18)) return 'star';
    if (confetti(x + 3, v + 3, 0.42, 0.035, 1, 0.8) === 0) return 'star';
  },
};

const beanface = {
  paints: { mask: '#f4f1ee', mauve: '#b9a0cc', maw: '#d8301f', tooth: '#eceae4', ink: '#1b191d' },
  mark(x, y, z, m) {
    if (m === 'eye' || m === 'mouth') return 'ink';
    const v = bean(y, z), ax = abs(x);
    if (m === 'cheek') return 'mauve';
    if (v > -0.62) {
      if (disc(x, v - 0.1, 0.74, 0.44) > 0) return;
      return poly(ax, v, [0.24, 0.3, 0.42, 0.3, 0.33, 0.54]) < 0 || poly(ax, v, [0.26, -0.02, 0.4, -0.02, 0.33, -0.28]) < 0 ? 'mauve' : 'mask';
    }
    if (disc(x, v + 1.12, 0.46, 0.27) > 0) return;
    if (v > -0.98) return abs(((x + 2) % 0.17) - 0.085) < 0.065 ? 'tooth' : undefined;
    return disc(x, v + 1.18, 0.32, 0.17) < 0 ? 'maw' : undefined;
  },
};

const monokuma = {
  paints: { white: '#efe9ec', black: '#1c1a1e', red: '#d4401f', pink: '#e8a8b0' },
  mark(x, y, z, m) {
    const side = x < 0.02 ? 'white' : 'black', v = bean(y, z);
    if (m === 'cheek') return 'pink';
    if (m === 'eye') return x < 0 ? 'black' : 'red';
    if (m === 'mouth') return abs(((x + 1) % 0.07) - 0.035) < 0.012 || x < 0 ? 'black' : 'white';
    if (m === 'body' && x > 0 && line(x, v, 0.16, 0.1, 0.56, 0.24, 0.06) < 0) return 'red';
    if (m === 'body' && abs(disc(x, v - 0.0, 0.24, 0.17)) < 0.018) return x < 0 ? 'black' : 'white';
    const b = hypot(x + 0.02, v + 1.05);
    if (v < -0.6 && b < 0.36) return min(line(x, v, -0.1, -0.97, 0.06, -1.13, 0.025), line(x, v, 0.06, -0.97, -0.1, -1.13, 0.025)) < 0 || b > 0.325 ? 'black' : 'white';
    return side;
  },
};

// --- Alpha Keycaps ---------------------------------------------------------------------

const cartoon = {
  paints: { ink: '#17161a', white: '#f6f5f2' },
  mark(x, y, z, m) {
    const v = y - 0.02, ax = abs(x);
    if (m === 'pupil') return hypot(ax - 0.24, v - 0.1) < 0.045 ? 'white' : 'ink';
    if (m === 'eye') return 'ink';
    if (m === 'body') return (z < 1.02 && abs(ax - abs(y - 0.03)) < 0.045) || (z > 0.95 && abs(rect(x, y - 0.03, 0.69, 0.72, 0.12)) < 0.025) || rect(x, v, 0.61, 0.66, 0.18) < 0 ? 'ink' : undefined;
    return min(abs(0.24 + 0.08 * x - v), abs(v + 0.2 + 0.42 * x), abs(v + 0.32 - 0.62 * x) + (v + 0.2 + 0.42 * x > 0 ? 9 : 0), abs(v - 0.42 - 0.06 * x)) < 0.032 ? 'ink' : undefined;
  },
};

const hollow = {
  paints: { red: '#a01c26', black: '#1a191c' },
  mark(x, y, z, m) {
    const v = y - 0.02;
    if ((m === 'brow' || m === 'face') && v > -0.05) {
      for (const [a, b, w] of [[0.02, 0.04, 0.09], [0.3, 0.22, 0.05], [0.5, 0.36, 0.05]]) if (abs(x - a - (v - 0.3) * (a - b) * 1.6) < w * min(1, (v + 0.02) * 1.8)) return 'red';
    }
    if (m === 'patch') return x + v * 0.9 < -0.44 ? 'black' : poly(x, v, [0.12, -0.36, 0.56, -0.3, 0.56, -0.46]) < 0 || poly(x, v, [0.1, -0.5, 0.5, -0.52, 0.5, -0.62]) < 0 ? 'red' : undefined;
  },
};

const sadfrog = {
  paints: { ink: '#1c2a1e', lip: '#7a4a26' },
  mark(x, y, z, m) {
    if (m !== 'body' || z < 0.95) return;
    const ax = abs(x);
    if (line(ax, y, 0.42, 0.5, 0.6, 0.34, 0.045) < 0) return 'ink';
    if (rect(ax - 0.5, y + 0.02, 0.18, 0.1, 0.09) < 0) return disc(ax - 0.5, y + 0.02, 0.07) < 0 ? 'ink' : 'lip';
  },
};

const ranger = {
  paints: { purple: '#5a2c96', green: '#6fd23c', red: '#d8283a', blue: '#2a5ac8' },
  mark(x, y, z, m) {
    if (m === 'suit' && x > 0 && y > -0.46) return 'green';
    if (m !== 'body') return;
    if (z > 0.985) return 'purple';
    if (z < 0.74) return;
    if (y < -0.6) for (const [a, c] of [[-0.6, 'red'], [-0.42, 'blue'], [-0.26, 'green'], [0.56, 'red']]) if (hypot(x - a, (z - 0.85) * 1.3) < 0.06) return c;
    return 'green';
  },
};

const giltcross = {
  paints: { gold: { c: '#b08850', metal: true, flake: '#f4dca0', density: 0.2 } },
  mark: (x, y, z, m) => (m === 'body' && (abs(x) < 0.1 || abs(y - 0.16) < 0.09) ? 'gold' : undefined),
};

// --- Artkey ------------------------------------------------------------------------------

const ink2 = {
  paints: { black: '#1d1c1f', white: '#ece9e6', red: '#cc1c24' },
  mark(x, y, z, m) {
    if (m === 'eye') return 'red';
    if (m === 'nostril') return 'black';
    if (m === 'mane' && (y + 0.06) * C + (z - 0.78) * S < 0.24) return 'red';
    return x < 0.03 ? 'black' : 'white';
  },
};

const orbits = {
  paints: { sun: { c: '#eaa02c', glow: '#ffc04a' }, mars: '#d85a2c', sea: '#3fa89a', dune: '#c49a6a', track: { c: '#4a5a7c', clear: 0.3 } },
  mark(x, y, z, m) {
    if (m !== 'visor') return;
    const v = y - 0.12, r = hypot(x, v);
    if (r < 0.15) return 'sun';
    for (const [a, b, q, c] of [[0.18, 0.4, 0.1, 'mars'], [0.42, -0.16, 0.09, 'sea'], [-0.24, -0.38, 0.09, 'dune'], [-0.34, 0.14, 0.06, 'sea']]) if (hypot(x - a, v - b) < q) return c;
    return abs(((r + 0.02) % 0.13) - 0.065) < 0.014 ? 'track' : undefined;
  },
};

const visorflag = {
  paints: { red: { c: '#a8202c', clear: 0.5, flake: '#f0a090', density: 0.1 }, blue: { c: '#1c44d0', clear: 0.5, flake: '#c0d8ff', density: 0.12 } },
  mark(x, y, z, m) {
    if (m !== 'visor') return;
    const u = x * 0.9 + (y - 0.08) * 0.44, v = (y - 0.08) * 0.9 - x * 0.44;
    if (disc(u - 0.32, v, 0.33) < 0) return 'red';
    if (disc(u + 0.32, v, 0.33) < 0) return 'blue';
    return v > 0 ? 'red' : 'blue';
  },
};

const hypnosis = {
  paints: { white: '#f2e8f0' },
  mark(x, y, z, m) {
    if (m !== 'visor') return;
    const t = hypot(x, y - 0.1) / 0.2 - atan2(y - 0.1, x) / (2 * PI);
    return abs(t - round(t)) < 0.27 ? 'white' : undefined;
  },
};

// --- Nightcaps ----------------------------------------------------------------------------------

const piccolo = (x, y) => [x / 1.75, (y - 0.24) / 1.75];
const juggalo = {
  paints: { ink: '#141316' },
  mark(x, y, z, m) {
    if (z < 0.85) return;
    const [u, v] = piccolo(x, y), au = abs(u);
    if (m === 'lip') return 'ink';
    if (poly(au, v, [0, -0.1, 0.2, -0.2, 0.42, -0.12, 0.46, -0.2, 0.2, -0.44, 0, -0.46]) < 0) return 'ink';
    if (m !== 'eye' && (disc(au - 0.17, v - 0.16, 0.12, 0.055) < 0 || poly(au, v, [0.1, 0.02, 0.17, 0.08, 0.24, 0.02, 0.17, -0.08]) < 0)) return 'ink';
    if (abs(disc(au - 0.34, v - 0.42, 0.13, 0.12)) < 0.03 && v > 0.36) return 'ink';
    if (disc(u, v + 0.02, 0.05) < 0) return 'ink';
  },
};

const arcade = {
  paints: { yellow: '#f0cc2c', orange: '#ee8a34', pink: '#d82a7c', blue: '#2a84c8', green: '#2fb46a', silver: { c: '#a8acb4', metal: true }, plum: '#5a1c94', leaf: { c: '#3c9a5c', metal: true } },
  mark(x, y, z, m) {
    const [u, v] = piccolo(x, y);
    if (m === 'eye') return u < 0 ? 'yellow' : 'leaf';
    if (z > 0.95 && disc(u, v + 0.02, 0.07, 0.09) < 0) return 'plum';
    if (m === 'lip') return;
    const w = unrollY(y, z), k = x + (z < 1 ? (1 - z) * Math.sign(x) : 0);
    const c = hypot(u, v) < 0.3 ? -1 : confetti(k + 4, w + 4, 0.4, 0.13, 6, 0.8);
    return c < 0 ? undefined : ['yellow', 'orange', 'pink', 'blue', 'green', 'silver'][c];
  },
};

const facetpaint = {
  paints: { teal: '#5aa09c', blue: '#2c84b8', cream: '#eae2d0', ink: '#26231f', red: '#8c1a2c' },
  mark(x, y, z, m) {
    if (m === 'eye') return 'red';
    if (m === 'brow') return 'red';
    if (m === 'lip') return;
    const ax = abs(x), v = unrollY(y, z);
    if (disc(ax - 0.3, v - 0.12, 0.1, 0.2) < 0) return 'teal';
    if (min(line(ax, v, 0.54, 0.24, 0.6, -0.12, 0.055), disc(ax - 0.61, v + 0.18, 0.11)) < 0) return 'blue';
    if (min(line(ax, v, 0.1, -0.36, 0.13, -0.62, 0.05), disc(ax - 0.22, v + 0.78, 0.17, 0.1)) < 0) return 'cream';
    if (min(line(ax, v, 0.7, 0.2, 0.8, -0.16, 0.05), disc(ax - 0.82, v + 0.2, 0.1)) < 0 || poly(ax, v, [0, -0.78, 0.13, -1.05, 0.07, -1.2, 0, -1.22]) < 0) return 'ink';
  },
};

const xcross = {
  paints: { white: '#eef0f2', navy: '#1c2a78', pale: '#8fb8dc' },
  mark(x, y, z, m) {
    if (m === 'eye' || m === 'lip' || m === 'brow') return;
    const v = unrollY(y, z), u = x + (z < 1 ? (1 - z) * Math.sign(x) : 0);
    if (abs(abs(u) - abs(v - 0.3) + 0.03 * Math.sin(v * 13)) < 0.05) return 'white';
    const c = confetti(u + 4, v + 4, 0.2, 0.07, 3, 0.75);
    return c === 0 ? 'pale' : c > 0 ? 'navy' : undefined;
  },
};

const candycane = {
  paints: { white: '#f2f0f4' },
  mark: (x, y, z, m) => (m === 'logo' && abs(((y - x * 0.75 + 3) % 0.25) - 0.125) < 0.055 ? 'white' : undefined),
};

const cloudy = {
  paints: { cloud: '#f4f6f8', red: '#d02426' },
  mark(x, y, z, m) {
    if (hypot(x, y + 0.02) < 0.19 && z > 1) return 'red';
    if (m !== 'body') return;
    const v = unrollY(y, z);
    for (const [a, b, k] of [[-0.6, 0.5, 1], [0.56, 0.62, 1.2], [-0.62, -0.5, 0.9], [0.44, -1.2, 1.1], [0.66, -0.1, 0.8], [-0.3, -1.36, 0.9]]) {
      const u = (x - a) / k, w = (v - b) / k;
      if (min(disc(u, w - 0.05, 0.13, 0.09), disc(u + 0.15, w, 0.11, 0.06), disc(u - 0.15, w, 0.12, 0.055)) < 0) return 'cloud';
    }
  },
};

// --- Others ------------------------------------------------------------------------------------------

const splatter = {
  paints: { blood: '#a81c2c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = unrollY(y, z), u = x + (z < 1 ? (1 - z) * Math.sign(x) : 0);
    return confetti(u + 5, v + 5, 0.24, 0.04, 1, 0.55) === 0 || (x > 0.72 && confetti(y + 4, z * 1.6, 0.4, 0.17, 1, 0.8) === 0) ? 'blood' : undefined;
  },
};

const vexed = {
  paints: { red: '#dc2438' },
  mark(x, y, z, m) {
    if (m !== 'body' || skirt(z)) return;
    const u = x - 0.5, v = y - 0.52, au = abs(u), av = abs(v);
    return hypot(au - 0.17, av - 0.17) < 0.13 && hypot(au - 0.17, av - 0.17) > 0.07 && au + av < 0.27 ? 'red' : undefined;
  },
};

const treasure = {
  paints: { ink: '#1c1a1c', red: '#d02434' },
  mark(x, y, z, m) {
    if (m === 'logo') return;
    const v = unrollY(y, z), u = x + (z < 1 ? (1 - z) * Math.sign(x) : 0);
    if (min(line(u, v, 0.1, -1.16, 0.4, -1.42, 0.05), line(u, v, 0.4, -1.16, 0.1, -1.42, 0.05)) < 0) return 'red';
    const r = hypot(u - 0.3, v + 0.2), t = atan2(v + 0.2, u - 0.3) * 6;
    return abs(r - 1.02) < 0.035 && abs(t - round(t)) < 0.27 && !(u > 0 && v < -1) ? 'ink' : undefined;
  },
};

const rivets = {
  paints: { ink: '#1b1a1c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const Y = y - 0.02, Z = z - 0.78, v = Y * C + Z * S, n = Z * C - Y * S, ax = abs(x);
    if (n < 0.05) return;
    if (ax < 0.025 && v < -0.52) return 'ink';
    const a = atan2(v - 0.14, ax - 0.33) / (2 * PI) * 10;
    return abs(hypot(ax - 0.33, v - 0.14) - 0.275) < 0.024 && abs(a - round(a)) < 0.16 ? 'ink' : undefined;
  },
};

/** Height up the Last Pilot's window, which leans back. */
const pilot = (y, z) => y * C + (z - 0.6) * S + 0.08;
const bloodtears = {
  paints: { blood: '#c81c22', white: '#f8f6f2' },
  mark(x, y, z, m) {
    const v = pilot(y, z);
    if (m === 'tooth') return confetti(x + 3, y + 3, 0.16, 0.045, 1, 0.8) === 0 ? 'blood' : undefined;
    if (m !== 'face') return;
    const ax = abs(x);
    if (disc(ax - 0.23, v - 0.02, 0.2, 0.225) < 0) return v > 0.08 ? 'white' : 'blood';
    return abs(((ax + 0.02) % 0.1) - 0.05) < 0.022 && ax > 0.08 && ax < 0.38 && v < 0 && v > -0.42 + 1.1 * abs(ax - 0.22) ? 'blood' : undefined;
  },
};

const crewskull = {
  paints: { ink: '#17161a', bone: '#f2f2f0' },
  mark(x, y, z, m) {
    if (m !== 'face' && m !== 'lip' && m !== 'mane') return;
    const v = pilot(y, z), ax = abs(x);
    if (m === 'mane') return 'ink';
    if (disc(ax - 0.23, v - 0.02, 0.18, 0.215) < 0 || poly(ax, v, [0, -0.1, 0.05, -0.2, 0, -0.18]) < 0) return 'ink';
    if (v < -0.24 && abs(((ax + 0.05) % 0.1) - 0.05) < 0.016) return 'ink';
    return disc(x, v - 0.04, 0.54, 0.46) < 0 || rect(x, v + 0.36, 0.32, 0.18, 0.06) < 0 ? 'bone' : 'ink';
  },
};

const pinkeye = {
  paints: { pink: '#f02c94' },
  mark: (x, y, z, m) => (m === 'plate' && hypot(x + 0.06, y - 0.06) < 0.27 ? 'pink' : undefined),
};

export const ART2 = {
  pinkeye, beanstars, beanface, monokuma, cartoon, hollow, sadfrog, ranger, giltcross, ink2, orbits, visorflag, hypnosis, juggalo, arcade, facetpaint, xcross,
  candycane, cloudy, splatter, vexed, treasure, rivets, bloodtears, crewskull,
};
