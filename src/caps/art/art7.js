// Painted artwork for the sculpts in models12.js and models13.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, unrollX, unrollY } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, cos, atan2, floor, round, PI } = Math;

// Faces tilt back towards the camera. V runs up them and N out of them, as in models2.js.
const C = cos(0.7), S = sin(0.7);
const V = (y, z) => y * C + (z - 0.6) * S, N = (y, z) => (z - 0.6) * C - y * S;
// The two Goldenstar figures sit more upright.
const UP = (y, z) => y * 0.64 + (z - 0.8) * 0.768 - 0.03, OUT = (y, z) => (z - 0.8) * 0.64 - y * 0.768 + 0.06;

/** A stroke through a list of points: x, y, x, y, … */
const stroke = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

/** Distance to the nearest of a scatter of round blots, `k` to the unit; `bare` of them are left out. */
const blots = (x, y, z, k, seed, bare = 0.5) => {
  let d = 9;
  const a = floor(x * k), b = floor(y * k), c = floor(z * k);
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let l = -1; l < 2; l++) {
    const p = a + i, q = b + j, r = c + l, h = (t) => noise(p * 7.31 + t, q * 5.17 + t * 3, r * 6.43 - t, seed);
    if (h(1.5) < bare) continue;
    d = min(d, hypot(x * k - p - 0.2 - 0.6 * h(2.5), y * k - q - 0.2 - 0.6 * h(3.5), z * k - r - 0.2 - 0.6 * h(4.5)) - 0.2 - 0.36 * h(5.5));
  }
  return d / k;
};

// --- Fraktal Kaps ------------------------------------------------------------------------------

const chips = {
  paints: { dark: '#2c4440', mid: '#5c8478', pale: '#b8d0bc' },
  mark(x, y, z) {
    if (z < 1.08 + 0.12 * noise(x * 6, y * 6, 1, 4)) return;
    const a = noise(floor(x * 9 + 3 * noise(x * 5, y * 5, 1, 2)) * 3.7, floor(y * 9 + 3 * noise(x * 5, y * 5, 2, 7)) * 5.3, 1, 6);
    return a < 0.4 ? 'dark' : a < 0.55 ? 'mid' : a < 0.72 ? 'pale' : undefined;
  },
};

const mood = (ink, up) => ({
  paints: { ink, pale: '#c4bcac' },
  mark(x, y, z) {
    if (z < 0.84) return;
    const w = y - 0.02, ax = abs(x);
    if (up) {
      if (min(disc(ax - 0.19, w - 0.17, 0.055, 0.1), stroke(ax, w, [0.09, 0.4, 0.2, 0.46, 0.31, 0.4], 0.03)) < 0) return 'ink';
      const r = hypot(x, w + 0.04);
      return abs(r - 0.36) < 0.045 && w < -0.18 ? 'ink' : undefined;
    }
    const e = hypot(ax - 0.28, w - 0.24);
    if (e < 0.08) return 'pale';
    if (abs(e - 0.13) < 0.035) return 'blue';
    const r = hypot(x, w + 0.62);
    return abs(r - 0.38) < 0.045 && w > -0.46 ? 'ink' : undefined;
  },
});
const smile = mood('#1c1b20', true), frown = mood('#c49c4c', false);
frown.paints.blue = '#1c68ac';

const grime = {
  paints: { ink: '#17161a', smoke: '#5c6470' },
  mark(x, y, z) {
    if (z > 0.8 && hypot(x + 0.02, (y - 0.06) * 1.3) < 0.24 + 0.16 * noise(x * 6, y * 6, 1, 3)) return noise(x * 9, y * 9, 1, 8) > 0.5 ? 'ink' : 'smoke';
    return min(blots(x, y, z, 3.1, 5, 0.52), blots(x, y, z, 7, 9, 0.56)) < 0 ? 'ink' : undefined;
  },
};

const goldstar = {
  paints: { gold: '#f0c83c' },
  mark(x, y, z, m) {
    if (m !== 'top') return;
    const s = (2 * PI) / 5; let a = atan2(x, y - 0.03); a = abs(a - s * round(a / s)); const q = hypot(x, y - 0.03);
    return abs(q * cos(a) * 0.66 + q * sin(a) * 0.9 - 0.14) < 0.035 ? 'gold' : undefined;
  },
};

// --- Bonsai -----------------------------------------------------------------------------------------

const coins = {
  paints: { edge: '#6c4414', face: '#f0c860' },
  mark(x, y, z, m) {
    if (m !== 'sand') return;
    const k = 4.2, i = floor(y * k), u = x * k + (i & 1) * 0.5, p = u - floor(u) - 0.5, q = y * k - i - 0.5, r = hypot(p, q);
    return r > 0.47 ? 'edge' : r < 0.26 ? 'face' : undefined;
  },
};

// --- Hellcap V1 ---------------------------------------------------------------------------------------

const lustdrip = {
  paints: { milk: '#ece8ec' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = abs(x) > abs(y) ? y : x, drip = 0.62 - 0.26 * sin(u * 9 + 1) * sin(u * 4.3 + 2);
    return z > drip && z < drip + 0.34 ? 'milk' : undefined;
  },
};

// --- Garbo Puss ---------------------------------------------------------------------------------------------

const tuxpuss = {
  paints: { white: '#ecebec' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z), w = 0.12 * noise(x * 5, y * 5, z * 5, 3);
    if (N(y, z) > 0.1 && abs(x + 0.06) < 0.1 + 0.34 * max(0, 0.72 - v) + w && v > 0.05) return 'white';
    return x > 0.7 && z < 0.5 + w * 3 ? 'white' : undefined;
  },
};

// --- Ribbit ----------------------------------------------------------------------------------------------------

const BERRIES = [[-0.34, 0.86, 0.2], [0.3, 0.84, 0.16], [0.02, 0.62, 0.16], [-0.62, 0.52, 0.13], [0.62, 0.62, 0.12], [-0.4, 0.62, 0.17], [-0.1, 1.0, 0.18], [0.8, 0.2, 0.14], [-0.82, 0.16, 0.14]];
const blackberries = {
  paints: { ink: '#1a171c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z), w = 0.05 * noise(x * 7, y * 7, z * 7, 3);
    for (const [a, b, r] of BERRIES) if (hypot(x - a, v - b) < r + w) return 'ink';
  },
};

// --- Goldenstar -------------------------------------------------------------------------------------------------------

const petals = {
  paints: { pink: '#dc7494' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'hood') return;
    const d = blots(x, y, z, 2.8, 6, 0.55);
    return d < -0.05 ? 'pink' : undefined;
  },
};

const cow = {
  paints: { black: '#262428' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'hood' && m !== 'face') return;
    const v = UP(y, z);
    if (m === 'face') return hypot(abs(x) - 0.47, v - 0.03) < 0.2 + 0.12 * noise(x * 6, v * 6, 1, 3) || (abs(x) < 0.1 && abs(v - 0.06) < 0.04) ? 'black' : undefined;
    return noise(x * 2.6 + 4, y * 2.6, z * 2.6, 8) > 0.58 ? 'black' : undefined;
  },
};

const duskmuzzle = {
  paints: { dusk: '#34343c' },
  mark(x, y, z, m) { return m === 'muzzle' && UP(y, z) < -0.3 - 0.3 * x * x + 0.022 * sin(x * 34) ? 'dusk' : undefined; },
};

const cheshire = {
  paints: { tooth: '#ecebe4', dark: '#141318', teal: '#349cac' },
  mark(x, y, z, m) {
    const v = UP(y, z), n = OUT(y, z), ax = abs(x);
    if (m === 'muzzle' && n > 0.5) {
      const w = v + 0.7 - 0.5 * x * x;
      if (abs(w) < 0.085 && ax < 0.56) return abs(((x + 9) / 0.09) % 1 - 0.5) > 0.36 || abs(w) > 0.062 ? 'dark' : 'tooth';
    }
    if (m === 'body' && n > 0.1 && v > -0.6 && ax > 0.7 && abs(((v + 9) / 0.2) % 1 - 0.5) < 0.2) return 'teal';
  },
};

const raineyes = {
  paints: { green: '#28b44c', white: '#e8e4ec' },
  mark(x, y, z, m) {
    const v = V(y, z), ax = abs(x);
    if (m === 'muzzle' && line(ax, v, 0.34, -0.32, 0.64, -0.2, 0.03) < 0) return 'white';
    if (m === 'muzzle' && line(ax, v, 0.18, -0.5, 0.46, -0.42, 0.024) < 0) return 'green';
  },
};

const FLOWERS = [[-0.36, -0.2, 0], [0.3, -0.28, 0], [0.12, 0.24, 0], [-0.14, 0.34, 0], [0.56, -0.46, 0], [-0.24, -0.46, 0], [0.12, -0.56, 0], [-0.58, -0.44, 0]];
const flowers = {
  paints: { red: '#dc3c44', leaf: '#5cac5c' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'muzzle') return;
    const v = V(y, z);
    for (const [a, b] of FLOWERS) {
      const u = x - a, w = v - b, r = hypot(u, w);
      if (r < 0.06 + 0.035 * cos(atan2(w, u) * 5)) return 'red';
      if (line(u, w, 0.1, 0.02, 0.17, 0.07, 0.022) < 0) return 'leaf';
    }
  },
};

// --- Kaphaus blanks --------------------------------------------------------------------------------------------------------

const icechunks = {
  paints: { ice: { c: '#4c9cac', clear: 0.4 }, pale: { c: '#a4dce0', clear: 0.3 }, deep: '#1c4454' },
  mark(x, y, z) {
    const u = unrollX(x, z), w = unrollY(y, z);
    if (hypot((u + 0.02) * 0.9, w + 0.52) > 0.6 + 0.3 * noise(u * 4, w * 4, 1, 3)) return;
    const a = noise(floor(u * 7 + 2 * noise(u * 5, w * 5, 1, 2)) * 3.7, floor(w * 7 + 2 * noise(u * 5, w * 5, 2, 7)) * 5.3, 1, 6);
    return a < 0.42 ? 'ice' : a < 0.55 ? 'pale' : a < 0.7 ? 'deep' : undefined;
  },
};

const splash = {
  paints: { red: '#ec1c1c' },
  mark(x, y, z) {
    const u = unrollX(x, z), w = unrollY(y, z);
    if (hypot(u - 0.06, (w - 0.2) * 0.8) < 0.36 + 0.24 * noise(u * 4, w * 4, 1, 5)) return 'red';
    const f = floor((u + 9) / 0.36), c = (f + 0.5) * 0.36 - 9, len = 0.3 + 1.1 * noise(f * 3.3, 2, 1, 4);
    if (abs(u - c) < 0.05 && w < 0.1 && w > -len) return 'red';
    return blots(u, w, 1, 3.4, 8, 0.56) < 0 ? 'red' : undefined;
  },
};

// --- Nightmare ------------------------------------------------------------------------------------------------------------------

const zdots = {
  paints: { a: '#ec3044', b: '#f08c3c', c: '#b8dc2c', d: '#24b48c', e: '#e85c98' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const side = abs(x) > 0.8, u = side ? y : x, w = side ? z * 1.1 : V(y, z), k = 5.6, i = floor(w * k), p = u * k + (i & 1) * 0.5, j = floor(p);
    const h = noise(j * 5.7, i * 3.9, 1, 3), r = hypot(p - j - 0.5, w * k - i - 0.5);
    if (r > 0.2 + 0.28 * h) return;
    if (w < -0.72) return h > 0.5 ? 'e' : 'd';
    return 'abcd'[floor(h * 40) % 4];
  },
};

// --- Skippy -------------------------------------------------------------------------------------------------------------------------

const goldcheek = {
  paints: { gold: { c: '#cc9830', metal: true } },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'cheek') return;
    const v = V(y, z), h = noise(x * 8, y * 8, z * 8, 5);
    return h > 0.5 + 0.5 * hypot(x + 0.62, v - 0.24) ? 'gold' : undefined;
  },
};

const galaxy = {
  paints: { blue: '#1c5cb4', teal: '#2c94b8', violet: '#4c3c98', star: '#d8ecf4' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'cheek') return;
    const v = V(y, z), n = N(y, z);
    if (n < 0.1 || hypot(x * 1.1, v - 0.26) > 0.52 + 0.24 * noise(x * 5, v * 5, 1, 6)) return;
    const h = noise(x * 5, v * 5, 1, 9);
    return noise(x * 21, v * 21, 1, 3) > 0.8 ? 'star' : h < 0.4 ? 'violet' : h < 0.55 ? 'blue' : 'teal';
  },
};

// --- Gobblers --------------------------------------------------------------------------------------------------------------------------

const reddots = {
  paints: { red: '#c01c44' },
  mark(x, y, z, m) {
    if (m !== 'ball') return;
    const v = V(y, z) + 0.22, ax = abs(x);
    if (line(ax, v, 0.08, -0.02, 0.2, 0.06, 0.03) < 0 || disc(x, v + 0.14, 0.05, 0.03) < 0) return 'red';
    for (const [a, b] of [[0.3, 0.3], [0.5, 0.06], [0.32, -0.2], [0.08, 0.4], [0.5, -0.24], [0.16, -0.38], [0.0, 0.2], [0.58, 0.28]]) if (hypot(ax - a, v - b) < 0.055) return 'red';
  },
};

const hairface = {
  paints: { skin: '#b85414', glow: '#e87824' },
  mark(x, y, z, m) {
    if (m !== 'ball') return;
    const v = V(y, z) + 0.3, ax = abs(x), a = atan2(v + 0.05, x), r = hypot(x, v + 0.05);
    if (r < 0.3) {
      if (hypot(ax - 0.12, v - 0.03) < 0.07 || disc(x, v + 0.14, 0.06, 0.03) < 0 || hypot(x, v - 0.17) < 0.05) return;
      return hypot(ax - 0.12, v - 0.03) < 0.1 ? 'glow' : 'skin';
    }
    return r < 0.6 && v > -0.2 && sin(a * 22 + 3 * noise(x * 4, v * 4, 1, 2)) > 0.62 ? 'skin' : undefined;
  },
};

// --- Tigo ---------------------------------------------------------------------------------------------------------------------------------

const bolt = {
  paints: { bolt: '#ecc41c' },
  mark(x, y, z, m) {
    if (m !== 'gem') return;
    const w = V(y, z) + 0.5;
    return stroke(x, w, [0.05, 0.14, -0.05, 0.0, 0.05, 0.0, -0.05, -0.14], 0.035) < 0 ? 'bolt' : undefined;
  },
};

// --- Dread v2 --------------------------------------------------------------------------------------------------------------------------------

const limefleck = {
  paints: { lime: '#c0d824', pale: '#dce0dc' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    if (min(blots(x, y, z, 3.6, 4, 0.55), blots(x, y, z, 8, 7, 0.57)) < 0) return 'lime';
    return blots(x + 5, y, z, 7, 12, 0.56) < 0 ? 'pale' : undefined;
  },
};

// --- Ysa ---------------------------------------------------------------------------------------------------------------------------------------

const facepaint = (paints, list) => ({
  paints,
  mark(x, y, z, m) {
    if (m !== 'face') return;
    const v = V(y, z);
    for (const [name, p, r, both] of list) if (stroke(both ? abs(x) : x, v, p, r) < 0) return name;
  },
});
const flarepaint = facepaint({ ink: '#1c1a1e' }, [['ink', [-0.36, -0.02, 0.36, -0.12], 0.03], ['ink', [0.14, 0.14, 0.2, -0.62], 0.028], ['ink', [0.28, 0.14, 0.32, -0.5], 0.028]]);
const grogpaint = facepaint({ blue: '#2470b8' }, [['blue', [-0.3, 0.1, -0.24, -0.1, -0.34, -0.26], 0.045], ['blue', [-0.2, -0.3, -0.26, -0.44, -0.16, -0.54], 0.04], ['blue', [0.0, 0.12, 0.02, -0.02], 0.03]]);
const myrapaint = facepaint({ ink: '#1c181c', red: '#dc2030' }, [['ink', [0.1, 0.12, 0.26, 0.02, 0.4, 0.1], 0.024, 1], ['ink', [0.24, -0.02, 0.22, -0.22], 0.022, 1], ['ink', [0.36, -0.06, 0.3, -0.3], 0.02, 1], ['red', [0.34, -0.34, 0.2, -0.4, 0.24, -0.54], 0.035, 1], ['ink', [0.0, -0.58, 0.0, -0.72], 0.03, 1]]);

// --- Arcade Cabinets --------------------------------------------------------------------------------------------------------------------------------

/** A picture for the screen: u and w run from about -0.55 to 0.55. */
const screen = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'screen' ? draw(x * 0.9, ((y + 0.66) * 0.66 + (z - 0.6) * 0.751 - 0.63) * 1.02) : undefined; } });

const BLOCKS = { a: [[-1, 3], [-1, 2], [0, 2], [-1, 1]], b: [[0, 1], [1, 1], [0, 0], [1, 2]], c: [[-1, -4], [0, -4], [1, -4], [2, -4], [3, -4]], d: [[1, -3], [2, -3], [3, -3], [3, -2]], e: [[-5, 1], [-5, 0], [-5, -1], [-5, -2], [-5, -3], [-5, -4]], f: [[2, 4], [3, 4], [3, 3]] };
const tetris = screen({ a: '#4cd4a4', b: '#2c7ce0', c: '#ecc42c', d: '#6c3c98', e: '#1c3c94', f: '#d42c3c' }, (u, w) => {
  const k = 9.4, i = floor(u * k), j = floor(w * k), p = u * k - i, q = w * k - j;
  if (p < 0.12 || q < 0.12) return;
  for (const [n, l] of Object.entries(BLOCKS)) for (const [a, b] of l) if (a === i && b === j) return n;
});
const villain = screen({ red: '#b41c1c', dark: '#5c0c10', horn: '#e8dcc0', eye: '#4cdc3c', dim: '#2c3044' }, (u, w) => {
  const a = abs(u), r = hypot(u, w + 0.02);
  if (min(line(a, w, 0.2, 0.28, 0.3, 0.44, 0.03), hypot(u, w - 0.36) - 0.03) < 0) return 'horn';
  if (r > 0.34) return a > 0.44 && abs(w) < 0.3 && floor((w + 5) * 9) % 2 ? 'dim' : undefined;
  if (hypot(u, w - 0.13) < 0.075) return 'eye';
  if (disc(u, w + 0.13, 0.24, 0.15) < 0) return abs(w + 0.13) > 0.06 && abs(((u + 9) / 0.1) % 1 - 0.5) < 0.32 ? 'horn' : 'dark';
  return noise(u * 9, w * 9, 1, 3) > 0.56 ? 'dark' : 'red';
});
const pills = screen({ red: '#e43020', blue: '#28a0dc', gold: '#f0b024', orange: '#e87424', grey: '#8c9498', ink: '#1c1a20', rim: '#6c7c84' }, (u, w) => {
  for (const [a, b, t, one, two] of [[-0.3, 0.26, 1.2, 'red', 'blue'], [0.28, 0.24, 2.4, 'red', 'gold'], [-0.24, -0.16, 0.5, 'red', 'gold']]) {
    const p = (u - a) * cos(t) + (w - b) * sin(t), q = (w - b) * cos(t) - (u - a) * sin(t);
    if (hypot(max(0, abs(p) - 0.07), q) < 0.08) return p > 0 ? one : two;
  }
  for (const [a, b, c] of [[0.2, 0.0, 'gold'], [0.42, -0.06, 'gold'], [0.02, -0.3, 'orange'], [0.24, -0.26, 'orange'], [0.44, -0.28, 'grey'], [-0.36, -0.38, 'orange']]) {
    const p = abs(u - a), q = w - b;
    if (hypot(p, q) < 0.095 || line(p, q, 0.05, 0.07, 0.08, 0.13, 0.02) < 0) return hypot(p - 0.04, q - 0.01) < 0.022 || (p < 0.05 && abs(q + 0.045) < 0.016) ? 'ink' : c;
  }
  return rect(u, w, 0.54, 0.47, 0.1) > -0.035 ? 'rim' : undefined;
});
const robots = screen({ dot: '#3c64b8' }, (u, w) => {
  const k = 15, i = floor(u * k), j = floor(w * k);
  if (hypot(u * k - i - 0.5, w * k - j - 0.5) > 0.42) return;
  // Two square-headed figures side by side.
  const a = abs(i + 3.5) < abs(i - 2.5) ? i + 4 : i - 2, b = j + 2, h = [0b01110, 0b10101, 0b11111, 0b01110, 0b11111, 0b10101, 0b01010][4 - b];
  return h !== undefined && a >= -2 && a <= 2 && (h >> (a + 2)) & 1 ? 'dot' : undefined;
});

// --- Lich and Ugro -------------------------------------------------------------------------------------------------------------------------------------------

const bloodskull = {
  paints: { blood: '#b0182c' },
  mark(x, y, z, m) {
    if (m !== 'skull') return;
    const v = V(y, z), h = noise(x * 5, v * 5, 1, 4);
    return h + 0.7 * max(0, v - 0.5) + 0.5 * max(0, -0.02 - v) - 0.25 * max(0, x) > 0.66 ? 'blood' : undefined;
  },
};

const necroslime = {
  paints: { slime: '#a4dc1c' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'body' && N(y, z) > 0.2 && v < -0.2) {
      const f = floor((x + 9) / 0.2), len = 0.06 + 0.42 * noise(f * 2.7, 3, 1, 6);
      if (abs(x) < 0.66 && (v > -0.29 || (v > -0.24 - len && abs((x + 9) / 0.2 - f - 0.5) < 0.26))) return 'slime';
    }
    return m === 'wrap' && noise(x * 6, v * 6, 1, 7) > 0.68 ? 'slime' : undefined;
  },
};

// --- Darth Looga ----------------------------------------------------------------------------------------------------------------------------------------------------

const tigerking = {
  paints: { spot: '#3c2414', green: '#2c8c6c' },
  mark(x, y, z, m) {
    if (m !== 'face') return;
    const v = V(y, z);
    for (const [a, b] of [[0.1, 0.64], [0.28, 0.56], [0.42, 0.44], [0.12, 0.46], [0.44, 0.1], [0.48, 0.26]]) if (hypot(abs(x) - a, v - b) < 0.045) return 'spot';
    return line(abs(x), v, 0.28, 0.4, 0.6, 0.35, 0.03) < 0 ? 'green' : undefined;
  },
};

const santo = {
  paints: { mask: '#a4a6b0', seam: '#7c7e88' },
  mark(x, y, z, m) {
    if (m !== 'face') return;
    const v = V(y, z), ax = abs(x);
    if (v < 0.06 && ax < 0.46) return;
    return abs(v - 0.06) < 0.03 || (ax < 0.03 && v > 0.36) ? 'seam' : 'mask';
  },
};

// --- Felix --------------------------------------------------------------------------------------------------------------------------------------------------------------------

const cracks = {
  paints: { crack: '#0c3c34' },
  mark(x, y, z, m) {
    if (m !== 'visor') return;
    const v = V(y, z) - 0.14;
    return min(stroke(x, v, [-0.7, 0.06, -0.44, 0.0, -0.3, 0.1, -0.06, 0.02, 0.1, 0.1, 0.36, 0.0, 0.6, 0.08], 0.02), stroke(x, v, [-0.3, 0.1, -0.24, 0.3], 0.018), stroke(x, v, [-0.06, 0.02, -0.12, -0.3], 0.018), stroke(x, v, [0.36, 0.0, 0.3, -0.3], 0.018), stroke(x, v, [0.1, 0.1, 0.18, 0.3], 0.018)) < 0 ? 'crack' : undefined;
  },
};

const seeds = {
  paints: { seed: '#f0d8c8', leaf: '#dc7078' },
  mark(x, y, z, m) {
    if (m !== 'visor') return;
    const v = V(y, z) - 0.14, a = abs(x);
    if (min(line(a, v, 0, 0.22, 0.2, 0.1, 0.035), line(a, v, 0, 0.22, 0.09, 0.02, 0.03), line(a, v, 0, 0.24, 0, 0.04, 0.03)) < 0) return 'leaf';
    const k = 6, i = floor(v * k), p = x * k + (i & 1) * 0.5;
    return disc(p - floor(p) - 0.5, v * k - i - 0.5, 0.13, 0.2) < 0 ? 'seed' : undefined;
  },
};

// --- No Escape -----------------------------------------------------------------------------------------------------------------------------------------------------------------------

const spiral = {
  paints: { ink: '#1c1b1f' },
  mark(x, y, z, m) {
    if (m !== 'cell' && m !== 'body') return;
    if (z < 0.5 || rect(x, y - 0.04, 0.66, 0.64, 0.08) > 0) return;
    const w = y - 0.04, r = (x ** 4 + w ** 4) ** 0.25 / 0.17 - atan2(w, x) / (2 * PI) + 0.5 * noise(x * 6, w * 6, 1, 3);
    return r - floor(r) < 0.5 ? 'ink' : undefined;
  },
};

export const ART7 = {
  chips, smile, frown, grime, goldstar, coins, lustdrip, tuxpuss, blackberries, petals, cow, duskmuzzle, cheshire, raineyes, flowers,
  icechunks, splash, zdots, goldcheek, galaxy, reddots, hairface, bolt, limefleck, flarepaint, grogpaint, myrapaint,
  tetris, villain, pills, robots, bloodskull, necroslime, tigerking, santo, cracks, seeds, spiral,
};
