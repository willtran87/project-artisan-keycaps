// Painted artwork for the sculpts in models6.js and models7.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, poly, unrollX, unrollY } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, cos, atan2, floor, round, PI } = Math;

// Faces tilt back towards the camera. V runs up them and N out of them, as in models2.js.
const C = cos(0.7), S = sin(0.7);
const V = (y, z) => y * C + (z - 0.6) * S, N = (y, z) => (z - 0.6) * C - y * S;

const heart = (u, w, r) => min(hypot(abs(u) - r * 0.45, w - r * 0.3) - r * 0.52, poly(abs(u), w, [0, r * 0.5, r * 0.92, r * 0.1, 0, -r]));
const star = (u, w, r) => hypot(u, w) - r * (0.68 + 0.32 * cos(atan2(u, w) * 5));

// --- Capthulhu ------------------------------------------------------------------------

const splat = {
  paints: { ink: '#7c4490' },
  mark(x, y, z, m) {
    const v = V(y, z) + 0.2;
    if (m === 'mouth') return 'ink';
    if (m !== 'body' || N(y, z) < 0.3) return;
    return hypot(x, v) < 0.4 + 0.17 * cos(atan2(x, v) * 9) ? 'ink' : undefined;
  },
};

// --- Skeletal Eggface -------------------------------------------------------------------

const autumn = {
  paints: { rust: '#b4582c', gold: '#d09c3c', leaf: '#6c6c3c', bark: '#5c4030' },
  mark(x, y, z, m) {
    if (m === 'skull') return noise(x * 5, y * 5, z * 5, 3) > 0.66 ? 'rust' : undefined;
    if (m !== 'body') return;
    const u = unrollX(x, z), v = unrollY(y, z), i = floor(u / 0.26 + 40), j = floor(v / 0.26 + 40 + (i & 1) * 0.5), p = noise(i * 3.1, j * 2.7, 1, 5);
    const a = (u / 0.26 + 40 - i - 0.5) * 0.26, b = (v / 0.26 + 40 + (i & 1) * 0.5 - j - 0.5) * 0.26, t = p * 6;
    if (disc(a * cos(t) + b * sin(t), b * cos(t) - a * sin(t), 0.13, 0.075) > 0.01) return;
    return p > 0.62 ? 'rust' : p > 0.5 ? 'gold' : p > 0.38 ? 'leaf' : 'bark';
  },
};

const bonepond = {
  paints: { ink: '#1c1c22', white: '#e8e8e8' },
  mark(x, y, z, m) {
    if (m === 'eye') return;
    const u = unrollX(x, z), v = unrollY(y, z), q = noise(u * 1.6 + 0.4 * sin(v * 3), v * 4.6, 2, 7);
    if (m === 'skull') return noise(u * 3 + 0.5 * sin(v * 4), v * 9, 2, 7) > 0.62 ? 'ink' : undefined;
    return q > 0.56 ? 'ink' : q < 0.42 ? 'white' : undefined;
  },
};

const moonsnow = {
  paints: { snow: '#e8eef4', moon: '#f0ead8' },
  mark(x, y, z, m) {
    const u = unrollX(x, z), v = unrollY(y, z);
    if (m === 'body' && hypot(x - 0.42, y - 0.6) < 0.2) return 'moon';
    if (m === 'eye') return;
    const i = round(u / 0.17), j = round(v / 0.17);
    return hypot(u / 0.17 - i - 0.5 * noise(i, j, 1, 2) + 0.25, v / 0.17 - j - 0.5 * noise(j, i, 3, 2) + 0.25) < 0.17 ? 'snow' : undefined;
  },
};

const camellia = {
  paints: { red: '#c43444', pink: '#ec8ca0', teal: '#3c9490', leaf: '#4c7c4c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = abs(unrollX(x, z)), v = unrollY(y, z);
    for (const [px, py, r] of [[0.6, 0.58, 0.22], [0.62, -0.62, 0.24], [0.74, 0.2, 0.13]]) {
      const q = hypot(u - px, v - py), t = 0.8 + 0.2 * cos(atan2(v - py, u - px) * 5);
      if (q < r * 0.3) return 'pink';
      if (q < r * t) return q > r * 0.55 && q < r * 0.68 ? 'pink' : 'red';
      if (q < r * 1.3 && noise(u * 12, v * 12, 1, 3) > 0.52) return 'leaf';
    }
    if (v < -1.0 && v > -1.1) return 'teal';
    return v < -1.2 && v > -1.3 ? 'red' : undefined;
  },
};

// --- Lemi ------------------------------------------------------------------------------------

const foreheadpatch = {
  paints: { white: '#f2f0ec' },
  mark(x, y, z, m) { return m === 'body' && rect(x, V(y, z) - 0.46, 0.13, 0.12) < 0 && N(y, z) > 0 ? 'white' : undefined; },
};

const scribbled = {
  paints: { ink: '#1c1a1c' },
  mark(x, y, z, m) {
    if (m === 'inner' || m === 'horn' || m === 'bow' || N(y, z) < 0.05) return;
    const v = V(y, z) - 0.16 - 0.08 * x;
    return abs(x) < 0.76 + 0.06 * sin(v * 40) && abs(v) < 0.17 + 0.045 * sin(x * 19) ? 'ink' : undefined;
  },
};

// --- Sleepkey ------------------------------------------------------------------------------------

const patchwork = {
  paints: { teal: '#2c8c90', night: '#23283c', spark: { c: '#4c6c84', flake: '#b8dce0', density: 0.3 }, glow: { c: '#9cec8c', glow: '#9cec8c' } },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z), u = x + 0.05 * sin(v * 5), q = unrollY(y, z) + 0.05;
    if (hypot(x + 0.36, q + 0.76) < 0.25 && hypot(x + 0.26, q + 0.7) > 0.2) return 'glow';
    if (star(x - 0.36, q + 0.9, 0.24) < 0) return 'glow';
    return ['teal', 'night', 'spark'][(((round(u / 0.36) + 2 * round(q / 0.36)) % 3) + 3) % 3];
  },
};

// --- Blanks -------------------------------------------------------------------------------------------

const jester = {
  paints: { white: { c: '#ece8f0', flake: '#c0a4e4', density: 0.2 } },
  mark(x, y, z, m) { return m === 'top' && noise(x * 6, y * 6, 1, 6) + 0.5 - 1.6 * disc(x + 0.05, y, 0.16, 0.16) > 0.8 ? 'white' : undefined; },
};

// --- Gulp ------------------------------------------------------------------------------------------------

const toadspots = (hue) => ({
  paints: { spot: hue },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'belly') return disc(x + 0.24, v + 0.34, 0.2, 0.26) + 0.05 * sin(x * 30) < 0 || hypot(x - 0.4, v + 0.2) < 0.1 || hypot(x - 0.24, v + 0.5) < 0.07 ? 'spot' : undefined;
    return m === 'body' && noise(x * 5, y * 5, z * 5, 9) > 0.68 ? 'spot' : undefined;
  },
});

// --- Telepunk ------------------------------------------------------------------------------------------------
// Pictures on the screen: u across, w up, 0.5 by 0.38 from the middle.

const screen = (paints, draw) => ({ paints, mark: (x, y, z, m) => (m === 'screen' ? draw((x + 0.18) / 1.2, (V(y, z) - 0.3) / 1.2) : undefined) });

const smirk = screen({ ink: '#1c1a1e' }, (u, w) => {
  const smile = max(abs(hypot(u, w - 0.02) - 0.2) - 0.025, w + 0.05);
  return min(hypot(abs(u) - 0.17, w - 0.08) - 0.05, smile, line(u, w, 0.2, 0.2, 0.32, 0.24, 0.02)) < 0 ? 'ink' : undefined;
});

const betta = screen({ orange: '#f07c34', white: '#f2ece4', yellow: '#f0c43c', ink: '#1c2428' }, (u, w) => {
  if (hypot(u + 0.24, w - 0.05) < 0.03) return 'ink';
  if (disc(u + 0.1, w - 0.02, 0.25, 0.13) < 0) return u > -0.1 && u < 0 ? 'white' : 'orange';
  if (max(hypot(u - 0.2, w) - 0.24, 0.08 - u) < 0) return sin(atan2(w, u - 0.02) * 14) > 0 ? 'white' : 'yellow';
  return max(disc(u + 0.02, w - 0.14, 0.2, 0.14), 0.08 - w) < 0 || max(disc(u + 0.02, w + 0.12, 0.16, 0.14), w + 0.06) < 0 ? 'yellow' : undefined;
});

const roar = screen({ ink: '#2a2030', white: '#f0e8f4' }, (u, w) => {
  const face = disc(u, w - 0.02, 0.32, 0.31) + 0.03 * sin(atan2(w, u) * 13);
  if (face > 0) return;
  if (poly(abs(u), w, [0.05, 0.05, 0.22, 0.17, 0.2, 0.06]) < 0) return 'white';
  const maw = rect(u, w + 0.14, 0.17, 0.08);
  return maw < 0 && abs(w + 0.14) > 0.02 + 0.05 * abs(sin(u * 32)) ? 'white' : 'ink';
});

const clownface = screen({ white: '#f2eeea', red: '#d82c34', blue: '#2c6cc4', ink: '#1e1c22' }, (u, w) => {
  if (hypot(u, w - 0.0) < 0.07) return 'red';
  if (hypot(abs(u) - 0.14, w - 0.12) < 0.035) return 'ink';
  if (poly(abs(u) - 0.14, w - 0.12, [-0.06, 0, 0, 0.14, 0.06, 0, 0, -0.14]) < 0) return 'blue';
  if (max(disc(u, w + 0.1, 0.2, 0.12), w + 0.08) < 0) return 'red';
  if (hypot(abs(u) - 0.33, w - 0.16) < 0.14) return 'red';
  return disc(u, w, 0.3, 0.31) < 0 ? 'white' : undefined;
});

const snowwitch = screen({ ice: '#6cb4ec', pale: '#dceefa', ink: '#16181f' }, (u, w) => {
  if (disc(abs(u) - 0.12, w - 0.04, 0.06, 0.04) < 0) return 'pale';
  if (line(u, w, -0.08, -0.13, 0.08, -0.13, 0.02) < 0) return 'ink';
  if (disc(u, w + 0.01, 0.22, 0.24) < 0) return 'ice';
  return poly(abs(u), w, [0, 0.34, 0.34, 0.1, 0.4, -0.34, 0.24, -0.3, 0.2, 0.1]) < 0 ? 'pale' : undefined;
});

// --- Amelia ----------------------------------------------------------------------------------------------------

const redsplash = {
  paints: { red: '#d83c50' },
  mark: (x, y, z, m) => (m === 'face' && noise(x * 4, y * 4, z * 4, 8) > 0.6 ? 'red' : undefined),
};

// --- M-107 --------------------------------------------------------------------------------------------------------

/** Tiger stripes, three to a side and three over the brow, whatever else goes on top, and the clothes below. */
const tiger = (ink, cloth, paints = {}, more = () => undefined) => ({
  paints: { stripe: ink, cloth, ...paints },
  mark(x, y, z, m) {
    const v = V(y, z), a = abs(x), over = more(x, v, m);
    if (over) return over;
    if (m === 'body') return 'cloth';
    if (m !== 'face') return;
    if (v > 0.52) return min(line(a, v, 0, 0.98, 0, 0.6, 0.05), line(a, v, 0.24, 0.98, 0.17, 0.64, 0.045), line(a, v, 0.44, 0.92, 0.34, 0.68, 0.035)) < 0 ? 'stripe' : undefined;
    const q = (v + 0.12 * a + 0.96) / 0.24, w = abs(q - round(q));
    return a > 0.6 + w * 0.7 && w < 0.24 ? 'stripe' : undefined;
  },
});

const scrawled = tiger('#2c5c2c', '#a82428', { gold: '#e8b83c' }, (x, v, m) => (m === 'panel' && abs(v + 0.5 - 0.05 * sin(x * 23)) < 0.028 ? 'gold' : undefined));
const yeetiblue = tiger('#26305c', '#2c4c94', { spot: '#4c84d4', silver: '#c8d0d8' }, (x, v, m) => (m === 'brow' && hypot(abs(x) - 0.38, v - 0.64) < 0.055 ? 'spot' : m === 'panel' ? 'silver' : undefined));
const compass = tiger('#2c3470', '#8c3c5c', { hair: '#e0608c' }, (x, v, m) => (m === 'face' && v > 0.7 - 0.1 * abs(sin(x * 9)) ? 'hair' : undefined));

const daruma = {
  paints: { ink: '#231e20', gold: '#e8b43c', hood: '#cc2c30' },
  mark(x, y, z, m) {
    const v = V(y, z), a = abs(x);
    if (m === 'face' && (v > 0.74 - 0.4 * a * a || N(y, z) < -0.1)) return 'hood';
    if (m === 'panel') return v + 0.5 < 0.02 + 0.07 * abs(sin(x * 11)) ? 'gold' : undefined;
    if (m === 'brow') return 'ink';
    if (m !== 'face' && m !== 'muzzle') return;
    return a > 0.12 && min(line(a, v, 0.14, -0.02, 0.44, 0.0, 0.05), line(a, v, 0.44, 0.0, 0.56, 0.12, 0.035)) + 0.012 * sin(a * 60) < 0 ? 'ink' : undefined;
  },
};

const strawhat = {
  paints: { ink: '#231f24', scar: '#a85444', gold: '#f0c03c', shirt: '#c42c30' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'body') return 'shirt';
    if (m === 'panel') return 'gold';
    if (m !== 'face' && m !== 'brow') return;
    if (min(line(x, v, 0.28, 0.02, 0.46, 0.02, 0.018), line(x, v, 0.34, 0.06, 0.34, -0.02, 0.014), line(x, v, 0.41, 0.06, 0.41, -0.02, 0.014)) < 0) return 'scar';
    return v > 0.6 + 0.14 * abs(((x * 3.2 + 9.2) % 1) - 0.5) * 2 - 0.12 || (abs(x) > 0.72 && v > 0.1) ? 'ink' : undefined;
  },
};

// --- Goober -----------------------------------------------------------------------------------------------------------

const leopard = {
  paints: { ink: '#24202c', tan: '#b0a0c8' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = unrollX(x, z), v = unrollY(y, z), i = round(u / 0.3), j = round(v / 0.3 + (i & 1) * 0.5);
    const a = u / 0.3 - i + 0.3 * noise(i, j, 1, 4) - 0.15, b = v / 0.3 + (i & 1) * 0.5 - j + 0.3 * noise(j, i, 2, 4) - 0.15, r = hypot(a, b);
    if (r < 0.17) return 'tan';
    return r < 0.34 && sin(atan2(b, a) * 3 + i * 2 + j) > -0.5 ? 'ink' : undefined;
  },
};

// --- Revenant ------------------------------------------------------------------------------------------------------------

const streaked = {
  paints: { red: '#b02828', gold: '#d8a43c' },
  mark(x, y, z, m) {
    if (m !== 'skull') return;
    const p = noise(x * 8, V(y, z) * 3.4, 1, 6);
    return p > 0.66 ? 'red' : p < 0.27 ? 'gold' : undefined;
  },
};

// --- Battle Bear ------------------------------------------------------------------------------------------------------------

const midnight = {
  paints: { blood: '#c0202c' },
  mark: (x, y, z, m) => (m !== 'eye' && (noise(x * 8, y * 8, z * 8, 3) > 0.71 || (V(y, z) < -0.3 && noise(x * 5, y * 1.6, z * 1.6, 4) > 0.62)) ? 'blood' : undefined),
};

// --- OctoBoi -----------------------------------------------------------------------------------------------------------------------

const brow = (paints, draw) => ({ paints, mark: (x, y, z, m) => (m === 'body' && N(y, z) > -0.1 ? draw(x, V(y, z)) : undefined) });

const swirled = brow({ cream: '#fcd8a4' }, (x, v) => {
  const r = hypot(x, v - 0.46), a = atan2(v - 0.46, x);
  return r < 0.22 && abs(((r / 0.1 - a / (2 * PI) + 4) % 1) - 0.5) < 0.24 ? 'cream' : undefined;
});
const twohearts = brow({ pink: '#ecb4bc' }, (x, v) => (min(heart(x + 0.12, v - 0.42, 0.13), heart(x - 0.14, v - 0.5, 0.1)) < 0 ? 'pink' : undefined));
const pearlheart = brow({ pearl: { c: '#e8ecf0', flake: '#a4e4e4', density: 0.3 } }, (x, v) => (heart(x, v - 0.44, 0.19) < 0 ? 'pearl' : undefined));
const anya = brow({ petal: '#f8d048', heart: '#e87c34' }, (x, v) => {
  const q = hypot(x + 0.1, v - 0.46);
  return q < 0.05 ? 'heart' : q < 0.13 + 0.06 * cos(atan2(v - 0.46, x + 0.1) * 5) ? 'petal' : undefined;
});
const starry = {
  paints: { ink: '#1a1c2c' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'arm') return;
    const v = V(y, z), i = round(x / 0.36 + (round(v / 0.36) & 1) * 0.5), j = round(v / 0.36);
    return star(x - (i - (j & 1) * 0.5) * 0.36, v - j * 0.36, 0.13) < 0 ? 'ink' : undefined;
  },
};

// --- Kibou ------------------------------------------------------------------------------------------------------------------------------

const vnmk = {
  paints: { teal: '#4cdcc4' },
  mark(x, y, z, m) {
    if (m !== 'helmet' || N(y, z) < 0.2) return;
    const v = V(y, z) - 0.57, w = 0.032, l = (ax, ay, bx, by) => line(x, v, ax, ay, bx, by, w);
    return min(l(-0.52, 0.11, -0.42, -0.11), l(-0.42, -0.11, -0.32, 0.11), l(-0.2, -0.11, -0.2, 0.11), l(-0.2, 0.11, -0.05, -0.11), l(-0.05, -0.11, -0.05, 0.11), l(0.08, -0.11, 0.08, 0.11), l(0.08, 0.11, 0.17, -0.03), l(0.17, -0.03, 0.26, 0.11), l(0.26, 0.11, 0.26, -0.11), l(0.4, -0.11, 0.4, 0.11), l(0.4, 0, 0.53, 0.11), l(0.4, 0, 0.53, -0.11)) < 0 ? 'teal' : undefined;
  },
};

const hat = (paints, draw) => ({ paints, mark: (x, y, z, m) => (m === 'helmet' && N(y, z) > 0.2 ? draw(x / 0.86, (V(y, z) - 0.57) / 0.86) : undefined) });
const letterbadge = hat({ white: '#ece8f0', ink: '#241f30' }, (x, v) => {
  if (hypot(x, v) > 0.21) return;
  return min(line(abs(x), v, 0, 0.12, 0.09, -0.12, 0.028), line(x, v, -0.06, -0.04, 0.06, -0.04, 0.022)) < 0 ? 'ink' : 'white';
});
const crescent = hat({ gold: { c: '#e8b840', metal: true } }, (x, v) => (hypot(x, v - 0.02) < 0.3 && hypot(x, v - 0.13) > 0.26 ? 'gold' : undefined));

// --- 5. Della ------------------------------------------------------------------------------------------------------------------------------

const leaflet = {
  paints: { leaf: '#5c9c58' },
  mark: (x, y, z, m) => ((m === 'patch' || m === 'body') && z > 0.7 && min(disc((x - 0.02) * 0.8 + (y - 0.44) * 0.6, (y - 0.44) * 0.8 - (x - 0.02) * 0.6, 0.12, 0.05), disc((x + 0.08) * 0.6 - (y - 0.4) * 0.8, (y - 0.4) * 0.6 + (x + 0.08) * 0.8, 0.1, 0.045)) < 0 ? 'leaf' : undefined),
};

const locket = {
  paints: { peach: '#eca47c', brown: '#5c3a2a' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'patch') return;
    if (z > 0.8 && heart(x + 0.02, y + 0.02, 0.2) < 0) return 'brown';
    const v = unrollY(y, z) + 0.12 * sin(x * 3 + 0.4);
    return m === 'body' && v < -0.44 && v > -0.62 ? 'peach' : undefined;
  },
};

const redalert = {
  paints: { ink: '#2c2a2c', red: '#e0382c', amber: '#f0a83c', green: '#4cb868' },
  mark(x, y, z, m) {
    if (m !== 'body' || y > -0.6 || rect(x, z - 0.42, 0.56, 0.23) > 0) return;
    const i = round(x / 0.18), q = hypot(x - i * 0.18, z - 0.5);
    if (q < 0.055 && abs(i) < 3) return ['red', 'amber', 'green'][(i + 3) % 3];
    return rect(x, z - 0.3, 0.4, 0.035) < 0 ? 'amber' : 'ink';
  },
};

const botanical = {
  paints: { wood: '#8c5c38', coral: '#ec7c68', teal: '#4cc0b0', gold: '#ecc04c' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'patch') return;
    if (z < 0.26) return 'wood';
    const u = x + 0.02, w = y - 0.02, q = hypot(u, w), t = atan2(w, u);
    if (z < 0.6) return;
    return q < 0.09 ? 'gold' : q < 0.38 + 0.16 * cos(t * 8) ? (abs(q - 0.3) < 0.03 ? 'teal' : 'coral') : q < 0.5 + 0.12 * cos(t * 8 + PI) ? 'teal' : undefined;
  },
};

// --- Bhole Blank -----------------------------------------------------------------------------------------------------------------------------------

const oliviablot = {
  paints: { ink: '#242022', gold: '#c89c4c' },
  mark(x, y, z, m) {
    if (m === 'hole') return 'ink';
    if (m !== 'top') return;
    const q = hypot(x, y) + 0.22 * noise(x * 4, y * 4, 1, 3);
    return q < 0.42 ? 'ink' : q < 0.48 ? 'gold' : undefined;
  },
};

// --- Puffy --------------------------------------------------------------------------------------------------------------------------------------------------

const noface = {
  paints: { plum: '#8c5ca4', ink: '#1e1c20', mask: '#f0eef0' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'belly') return;
    const a = abs(x), v = V(y, z);
    if (N(y, z) < 0.1) return;
    return min(poly(a, v, [0.36, 0.44, 0.52, 0.44, 0.45, 0.66]), poly(a, v, [0.37, 0.12, 0.51, 0.12, 0.44, -0.24])) < 0 ? 'plum' : disc(x, v + 0.1, 0.74, 0.86) < 0 ? 'mask' : m === 'belly' ? 'ink' : undefined;
  },
};

const jackolantern = {
  paints: { ink: '#3c2418' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'belly') return;
    const a = abs(x), v = V(y, z);
    if (N(y, z) < 0.1) return;
    const tooth = abs(((x * 3.6 + 9.5) % 1) - 0.5) < 0.22;
    const grin = max(disc(x, v + 0.1, 0.76, 0.62 - (tooth ? 0.1 : 0)), v + 0.2 - 0.42 * x * x + (tooth ? 0.1 : 0));
    return min(poly(a, v, [0.2, 0.16, 0.68, 0.14, 0.42, 0.56]), grin) < 0 ? 'ink' : undefined;
  },
};

const rainbowheart = {
  paints: { red: '#ec5c60', gold: '#f4c84c', green: '#6cc880', blue: '#5c9cec' },
  mark(x, y, z, m) {
    const v = V(y, z) + 0.42;
    if (m !== 'belly' && m !== 'body') return;
    if (heart(x, v, 0.46) > 0) return;
    return ['blue', 'green', 'gold', 'red'][max(0, min(3, floor((v + 0.4) / 0.18)))];
  },
};

// --- Balo ------------------------------------------------------------------------------------------------------------------------------------------------------------

const pinkoo = {
  paints: { white: '#f0ece4', pink: '#ec7c88' },
  mark(x, y, z, m) {
    if (m !== 'face') return;
    const v = V(y, z);
    return v < -0.12 ? undefined : abs(x) < 0.09 ? 'pink' : abs(x) < 0.2 ? 'white' : undefined;
  },
};

// --- Miru --------------------------------------------------------------------------------------------------------------------------------------------------------------------

const hooded = (paints, draw) => ({ paints, mark: (x, y, z, m) => draw(x / 1.25, (V(y, z) - 0.05) / 1.25, m) });

const carvedface = hooded({ ink: '#5c3430' }, (x, w, m) => (m === 'face' && min(abs(disc(abs(x) - 0.24, w - 0.04, 0.1, 0.1)) - 0.012, line(x, w, -0.1, -0.2, 0.1, -0.2, 0.016)) < 0 ? 'ink' : undefined));

const eggspots = hooded({ white: '#eef6f4' }, (x, w, m) => {
  if (m !== 'face') return;
  const j = round(w / 0.25), i = round(x / 0.32 + (j & 1) * 0.5);
  return hypot(x - (i - (j & 1) * 0.5) * 0.32, w - j * 0.25) < 0.055 ? 'white' : undefined;
});

const snowface = hooded({ coal: '#242226', carrot: '#ec8434', holly: '#2f7c44', berry: '#d42c34' }, (x, w, m) => {
  if (m === 'body' && min(hypot(x - 0.02, w - 0.63), hypot(x + 0.1, w - 0.67)) < 0.055) return 'berry';
  if (m === 'body' && disc(abs(x + 0.04) - 0.2, w - 0.66, 0.15, 0.07) < 0) return 'holly';
  if (m !== 'face') return;
  if (hypot(abs(x) - 0.22, w - 0.12) < 0.075) return 'coal';
  if (poly(x, w, [-0.05, 0.05, -0.05, -0.07, 0.26, -0.06]) < 0) return 'carrot';
  const i = round(x / 0.13);
  return abs(i) < 3 && hypot(x - i * 0.13, w + 0.3 - 0.022 * i * i) < 0.036 ? 'coal' : undefined;
});

const brushed = hooded({ ink: '#1f1d20' }, (x, w, m) => (m === 'face' && abs(w - 0.06 - 0.12 * x) < 0.17 + 0.03 * sin(x * 21) + 0.05 * noise(x * 3, w * 26, 1, 2) - 0.02 ? 'ink' : undefined));

// --- Four Fiends ---------------------------------------------------------------------------------------------------------------------------------------------------------------

const sprig = {
  paints: { ink: '#1b1a1c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const u = unrollX(x, z), v = unrollY(y, z);
    return z > 0.9 && y > 0.12 + 0.12 * sin(x * 9) ? 'ink' : z < 0.3 && abs(sin((abs(x) > abs(y) ? v : u) * 16)) > 0.6 + z ? 'ink' : undefined;
  },
};

// --- Bird Watcher -------------------------------------------------------------------------------------------------------------------------------------------------------------------

const bluejay = {
  paints: { pale: '#c4ccd8', ink: '#1e2230' },
  mark(x, y, z, m) {
    if (m === 'bowl') return 'pale';
    if (m !== 'body') return;
    const a = abs(x);
    if (a > 0.42 + 0.16 * y && y < 0.0) return a > 0.5 + 0.16 * y ? 'pale' : 'ink';
    return a < 0.12 && y > 0.3 ? 'ink' : undefined;
  },
};

const nighthawk = {
  paints: { pale: '#ece4d4', ember: '#e87828', gold: '#f0b440' },
  mark(x, y, z, m) {
    if (m === 'bowl') return 'pale';
    if (m !== 'body' && m !== 'hem') return;
    const v = unrollY(y, z), u = unrollX(x, z), t = -0.62 + 0.26 * abs(((u * 2.6 + 9) % 1) - 0.5) * 2 + 0.05 * sin(u * 13);
    return v < t - 0.24 ? 'gold' : v < t ? 'ember' : undefined;
  },
};

// --- Renko ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Pictures in the window: u across, w up, 0.43 by 0.51 from the middle.

const inlay = (paints, draw) => ({ paints, mark: (x, y, z, m) => (m === 'gem' ? draw(x / 1.2, (V(y, z) - 0.06) / 1.2) : undefined) });

const houndstooth = inlay({ pale: '#c4c4c4', ink: '#2a282c' }, (u, w) => {
  const a = (((u + w * 0.0) / 0.22 + 20) % 1), b = ((w / 0.22 + 20) % 1), p = (a + b) % 0.5 < 0.25;
  return a < 0.5 ? (b < 0.5 ? 'ink' : p ? 'ink' : 'pale') : b < 0.5 ? (p ? 'ink' : 'pale') : 'pale';
});

const rosewindow = inlay({ night: '#1c2c34', rose: '#d42c44', deep: '#8c1c30', leaf: '#3c9464' }, (u, w) => {
  const q = hypot(u, w - 0.06), a = atan2(w - 0.06, u);
  if (q < 0.27 + 0.025 * cos(a * 5)) return abs(((q / 0.1 - a / (2 * PI) + 6) % 1) - 0.5) < 0.13 ? 'deep' : 'rose';
  return disc((abs(u) - 0.18) * 0.8 - (w + 0.26) * 0.6, (w + 0.26) * 0.8 + (abs(u) - 0.18) * 0.6, 0.17, 0.07) < 0 ? 'leaf' : 'night';
});

const irises = (paints, lid, slit) => inlay(paints, (u, w) => {
  const q = hypot(u, w);
  if (max(hypot(u, w - 0.34), hypot(u, w + 0.34)) - lid > 0) return 'lid';
  if (slit ? disc(u, w, 0.05, 0.2) < 0 : q < 0.1) return 'ink';
  if (q < 0.25) return sin(atan2(w, u) * 16) > 0.2 ? 'iris' : 'ring';
  return 'white';
});
const blueeye = irises({ lid: '#2c3c74', ink: '#16161e', iris: '#4ca4ec', ring: '#2c74cc', white: '#eceef2' }, 0.62, false);
const ocularis = irises({ lid: '#ec9cb0', ink: '#1c1418', iris: '#f4c43c', ring: '#ec8434', white: '#f0dc9c' }, 0.56, true);

const goldmask = inlay({ teal: '#2c8480', gold: '#d8a43c', ink: '#1c2a2c', red: '#c44430' }, (u, w) => {
  const a = abs(u);
  if (disc(a - 0.15, w - 0.08, 0.08, 0.045) < 0) return 'ink';
  if (rect(u, w + 0.2, 0.13, 0.04) < 0) return 'red';
  if (rect(u, w, 0.03, 0.12) < 0 || line(a, w, 0.05, 0.2, 0.26, 0.16, 0.03) < 0) return 'gold';
  if (rect(u, w, 0.28, 0.32, 0.12) < 0) return 'teal';
  return sin(atan2(w, u) * 14) > 0 ? 'gold' : 'ink';
});

// --- Little Oso --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

const bloodshot = {
  paints: { red: '#d83440', ink: '#1c1a1e' },
  mark(x, y, z, m) {
    if (m !== 'eye') return;
    const u = abs(x) - 0.18, w = V(y, z) - 0.71;
    return hypot(u, w) < 0.05 ? 'ink' : noise(x * 14, y * 14, z * 14, 2) > 0.62 ? 'red' : undefined;
  },
};

// --- Tool of the Trade --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

const goldleaf = {
  paints: { gold: { c: '#d8a43c', metal: true } },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'top') return;
    const u = unrollX(x, z), v = unrollY(y, z);
    return u - v > 1.12 + 0.5 * (noise(u * 4, v * 4, 1, 5) - 0.5) && v < 0.1 && v > -0.95 ? 'gold' : undefined;
  },
};

const fourtwenty = {
  paints: { ink: '#201a14' },
  mark(x, y, z, m) {
    if (m !== 'body' || y > -0.6) return;
    const v = unrollY(y, z) + 1.2, l = (ax, ay, bx, by) => line(x, v, ax, ay, bx, by, 0.04);
    return min(l(-0.3, 0.17, -0.42, -0.03), l(-0.42, -0.03, -0.22, -0.03), l(-0.27, 0.06, -0.27, -0.17), l(-0.1, 0.15, 0.06, 0.15), l(0.06, 0.15, 0.06, 0.02), l(0.06, 0.02, -0.1, -0.15), l(-0.1, -0.15, 0.08, -0.15), abs(disc(x - 0.3, v, 0.1, 0.15)) - 0.04) < 0 ? 'ink' : undefined;
  },
};

// --- Sokratis -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

const eyes = (paints, draw) => ({ paints, mark: (x, y, z, m) => (m === 'eye' || m === 'pupil' ? draw((abs(x) - 0.47) / 1.2, (V(y, z) - 0.02) / 1.2, m, x, y, z) : undefined) });

const swirls = eyes({ orange: '#ec8434', white: '#f0ece4' }, (u, w) => {
  const r = hypot(u, w), a = atan2(w, u);
  return abs(((r / 0.1 - a / (2 * PI) + 5) % 1) - 0.5) < 0.22 ? 'orange' : 'white';
});
// The bib's feathers are white with orange tips, row by row.
const swirleyes = { ...swirls, mark: (x, y, z, m) => (m === 'belly' ? ((hypot(x, V(y, z) + 0.1) / 0.19) % 1 > 0.6 ? 'orange' : 'white') : swirls.mark(x, y, z, m)) };
const heavylids = eyes({ ink: '#1e2024' }, (u, w) => (w > 0.04 ? 'ink' : undefined));
const spattered = eyes({ red: '#d02c34' }, (u, w, m, x, y, z) => (m === 'eye' && noise(x * 11, y * 11, z * 11, 6) > 0.6 ? 'red' : undefined));

// --- Melvi --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

const snowcat = {
  paints: { carrot: '#ec8030', coal: '#242226', blush: '#e85c58' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z);
    if (disc(x, v - 0.16, 0.1, 0.065) < 0) return 'carrot';
    if (min(hypot(x - 0.18, v + 0.32), hypot(x - 0.18, v + 0.52)) < 0.06) return 'coal';
    return disc(abs(x) - 0.64, v - 0.04, 0.12, 0.075) < 0 ? 'blush' : undefined;
  },
};

// --- Mute -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

const crosses = {
  paints: { red: '#c43c3c' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z), t = (px, py, r) => min(line(x, v, px - r, py - r, px + r, py + r, 0.03), line(x, v, px - r, py + r, px + r, py - r, 0.03));
    return min(t(-0.34, 0.62, 0.11), t(0.36, 0.66, 0.09), t(0.78, 0.3, 0.09), t(-0.8, 0.26, 0.09)) < 0 ? 'red' : undefined;
  },
};

const potato = {
  paints: { yellow: '#ecc848' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    const v = V(y, z), i = round(x / 0.5 + (round(v / 0.42) & 1) * 0.5), j = round(v / 0.42);
    return hypot(x - (i - (j & 1) * 0.5) * 0.5, v - j * 0.42) < 0.1 + 0.08 * noise(i, j, 1, 3) ? 'yellow' : undefined;
  },
};

const bloodmoney = {
  paints: { red: '#a8242c', gold: '#e0ac3c', ink: '#242428' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'eye') return x < 0 ? 'gold' : 'red';
    if (m === 'body' && hypot(x - 0.5, v - 0.56) < 0.3 + 0.05 * sin(x * 20)) return 'red';
    if (x < -0.3 && x > -0.56 && v < 0.12 && v > -0.3 - 0.3 * abs(sin(x * 16))) return 'gold';
    return m === 'body' && noise(x * 3, y * 3, z * 3, 5) > 0.58 ? 'ink' : undefined;
  },
};

export const ART4 = {
  splat, autumn, bonepond, moonsnow, camellia, foreheadpatch, scribbled, patchwork, jester,
  ironspots: toadspots('#a4c8dc'), copperspots: toadspots('#5cc0cc'),
  smirk, betta, roar, clownface, snowwitch, redsplash, scrawled, yeetiblue, compass, daruma, strawhat,
  leopard, streaked, midnight, swirled, twohearts, pearlheart, anya, starry,
  vnmk, letterbadge, crescent,
  leaflet, locket, redalert, botanical, oliviablot, noface, jackolantern, rainbowheart, pinkoo,
  carvedface, eggspots, snowface, brushed, sprig, bluejay, nighthawk,
  houndstooth, rosewindow, blueeye, goldmask, ocularis, bloodshot, goldleaf, fourtwenty,
  swirleyes, heavylids, spattered, snowcat, crosses, potato, bloodmoney,
};
