// Painted artwork for the sculpts in models16.js and models17.js. Same format as art.js,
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

/** The same for the figures of models17.js that stand up straighter: see up() and out() there. */
const steep = (paints, draw, from = 0) => ({ paints, mark(x, y, z, m) { return (z - 0.86) * 0.6 - y * 0.8 > from || m === 'cloth' ? draw(x, y * 0.6 + (z - 0.86) * 0.8, abs(x), m, x, y, z) : undefined; } });

/** Where a point lies on whichever side of the cap it belongs to: [along, up]. */
const flat = (x, y, z) => (z > 0.95 ? [x, y] : abs(x) > abs(y) ? [y + 5 * (x > 0 ? 1 : -1), z] : [x, z - 9]);

/** Uneven chips scattered over every side, k to the unit: names[i] or nothing. */
const chips = (names, k, fill, seed, only) => (x, y, z, m) => {
  if (!only.split(' ').includes(m)) return;
  const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed);
  const a = h * 40, p = u * k - i - 0.3 - 0.4 * g, q = w * k - j - 0.3 - 0.4 * h, c = p * cos(a) + q * sin(a), s = q * cos(a) - p * sin(a);
  return abs(c) * (1 + g) + abs(s) * (2.2 - g) < fill ? names[floor((h + g) * 97) % names.length] : undefined;
};

// --- Rubrehose --------------------------------------------------------------------------------

const terrazzo = (() => {
  const chip = chips(['red', 'gold', 'teal', 'ink', 'gold', 'blue'], 4.6, 0.42, 3, 'body');
  return {
    paints: { red: '#d02c30', gold: '#e4c848', teal: '#4ca4a8', ink: '#22262a', blue: '#6c9cd0', blood: '#c4202c' },
    mark(x, y, z, m) {
      if (m === 'face') return abs(x + 0.08) > 0.07 && y < 0.3 ? 'blood' : undefined;
      if (m === 'figure') return line(x, y, 0.0, 0.2, 0.2, -0.06, 0.04) < 0 || line(x, y, -0.06, 0.24, -0.04, 0.04, 0.04) < 0 ? 'blood' : undefined;
      return chip(x, y, z, m);
    },
  };
})();

const haring = {
  paints: { gold: '#ecc83c', green: '#4cac54' },
  mark(x, y, z, m) { return m === 'hole' && abs(sin(x * 15 + 2 * sin(y * 9)) + sin(y * 13)) < 0.3 ? (x + y > 0 ? 'gold' : 'green') : undefined; },
};

const cherries = {
  paints: { red: '#c81c2c', green: '#3c8c3c' },
  mark(x, y, z, m) {
    if (m !== 'body' || z > 0.95 || y > -0.5) return;
    for (const [a, b] of [[-0.42, 0.42], [0.28, 0.6], [0.36, 0.2]]) {
      if (min(hypot(x - a + 0.1, z - b), hypot(x - a - 0.08, z - b + 0.03)) < 0.075) return 'red';
      if (min(line(x, z, a - 0.1, b, a + 0.02, b + 0.2, 0.018), line(x, z, a + 0.08, b, a + 0.02, b + 0.2, 0.018)) < 0) return 'green';
    }
  },
};

// --- SodieCaps, Keycat ------------------------------------------------------------------------------

const bloodcowl = { paints: { red: '#b41c24' }, mark(x, y, z, m) { return m === 'body' && noise(x * 2.6, y * 2.6, z * 2.6, 6) > 0.56 ? 'red' : undefined; } };

const catbusgrin = face({ white: '#f6f2e6', brown: '#6c2c1c', gold: '#f0d43c', ink: '#1d1418' }, (x, v, ax, m) => {
  const q = v + 0.01;
  if (m !== 'face' && m !== 'muzzle' && m !== 'eye' && m !== 'nose' && m !== 'cheek') return;
  if (disc(ax - 0.3, q - 0.06, 0.1, 0.085) < 0) return ax > 0.28 && ax < 0.33 ? 'ink' : 'gold';
  const g = q + 0.27 - 0.5 * x * x;
  if (abs(g) < 0.085 - 0.1 * ax * ax && ax < 0.44) return abs(((ax + 9) / 0.11) % 1 - 0.5) < 0.12 || abs(g) < 0.012 ? 'brown' : 'white';
  if (abs(g) < 0.11 && ax < 0.48) return 'brown';
  if (q > 0.2 && ax < 0.16 - 0.4 * max(0, 0.34 - q)) return 'brown';
  return m === 'eye' || m === 'cheek' ? 'gold' : undefined;
});

const totorobelly = face({ white: '#ecebe8', blue: '#2c4c94', green: '#3ca44c', ink: '#1c1c24' }, (x, v, ax, m) => {
  const q = v + 0.01;
  if (!'face muzzle eye nose cheek'.includes(m)) return;
  if (disc(x - 0.06, q - 0.42, 0.13, 0.08) < 0) return 'green';
  if (hypot(ax - 0.3, q - 0.12) < 0.095) return hypot(ax - 0.29, q - 0.12) < 0.04 ? 'ink' : 'white';
  if (disc(x, q - 0.04, 0.08, 0.04) < 0) return 'ink';
  if (disc(x, q + 0.44, 0.52, 0.38) < 0) { const i = round(x / 0.22), p = x - i * 0.22; return abs(q + 0.27 + 0.16 * abs(p) * 2) < 0.03 && abs(i) < 2 && abs(p) < 0.075 ? 'blue' : 'white'; }
  return m === 'face' ? undefined : 'none';
});

const shiba = (paints) => face(paints, (x, v, ax, m) => {
  const q = v + 0.01;
  if (!'face muzzle eye nose cheek'.includes(m)) return;
  if (line(ax, q, 0.18, -0.02, 0.42, 0.08, 0.024) < 0) return 'ink';
  if (disc(ax - 0.17, q - 0.24, 0.06, 0.05) < 0) return 'spot';
  if (disc(ax - 0.44, q + 0.16, 0.1, 0.055) < 0) return 'spot';
  if (disc(x, q + 0.34, 0.07, 0.06) < 0) return 'tongue';
  return m === 'eye' ? 'coat' : m === 'cheek' ? 'white' : undefined;
});
const shibared = shiba({ ink: '#3c141c', spot: '#5cc4dc', tongue: '#e8506c', coat: '#dc3c38', white: '#f1efec' });
const shibamint = shiba({ ink: '#5c7c78', spot: '#f1efec', tongue: '#ecc4c4', coat: '#c8e4d8', white: '#f1f2ee' });

// --- Fraktal Kaps ------------------------------------------------------------------------------------------

const primaries = (a, b, c) => ({
  paints: { a, b, c },
  mark(x, y, z, m) { if (m !== 'banana' && m !== 'tip') return; const k = floor(noise(x * 5, y * 5, z * 5, 4) * 7) % 3; return y > 0.3 ? 'c' : k === 0 ? 'a' : k === 1 ? 'b' : 'c'; },
});
const primaryblue = primaries('#ecc81c', '#d8342c', '#2c5cc0'), primaryred = primaries('#ecc81c', '#ecc81c', '#d8342c');

// --- MelonKeys, trmk, DRiiiP ----------------------------------------------------------------------------------

const nirtears = face({ tear: '#f08098' }, (x, v, ax, m) => (m === 'face' && abs(ax - 0.36) < 0.045 - 0.05 * (v + 0.1) && v < -0.08 ? 'tear' : undefined));

const tarotears = face({ tear: '#3c3478', teal: '#3cb0a4' }, (x, v, ax, m) => (m === 'face' && v < -0.08 && abs(ax - 0.3 - 0.2 * (v + 0.1)) < 0.03 ? 'tear' : undefined));

const inksketch = {
  paints: { ink: '#24242a' },
  mark(x, y, z, m) {
    if (m === 'pupil' || m === 'gem') return;
    const v = V(y, z), n = N(y, z);
    return (m === 'hair' ? sin(x * 44 + v * 9) > 0.72 : m === 'face' ? false : sin((x - v) * 26 + 5 * noise(x * 3, v * 3, n * 3, 2)) > 0.86) ? 'ink' : undefined;
  },
};

const oakstar = face({ red: '#c4202c', dark: '#5c1418' }, (x, v, ax, m) => {
  if (m !== 'body') return m === 'pupil' ? 'dark' : undefined;
  if (abs(hypot(ax - 0.39, v - 0.14) - 0.24) < 0.05) return 'red';
  const p = x, q = v - 0.56, a = atan2(p, q), s = (2 * PI) / 5, b = abs(a - s * round(a / s)), r = hypot(p, q);
  return r * (cos(b) + 1.35 * sin(b)) < 0.19 ? 'red' : undefined;
}, -0.2);

const greenspray = {
  paints: { green: '#3cac2c', pale: '#a4a8a4', dark: '#2c2e32' },
  mark(x, y, z, m) {
    if (m === 'tooth' || m === 'eye') return noise(x * 6, y * 6, z * 6, 3) > 0.66 ? 'dark' : undefined;
    if (m !== 'body' && m !== 'top') return;
    const h = noise(x * 2.4, y * 2.4, z * 2.0, 8);
    return h > 0.62 ? 'green' : h < 0.3 ? 'pale' : undefined;
  },
};

const goldpatches = { paints: { gold: '#b48c34', grey: '#a8a6a4' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'top') return; const h = noise(x * 2.6, y * 2.6, z * 2.6, 5); return h > 0.66 ? 'gold' : h < 0.32 ? 'grey' : undefined; } };

// --- Save Caps, Krap Shop -----------------------------------------------------------------------------------------

const cancelx = {
  paints: { blue: '#2c98f0', deep: '#2070d0' },
  mark(x, y, z, m) {
    if (m === 'crown') return;
    const a = abs(x), b = abs(y - 0.02), t = min(1, max(0, 1.08 - z));
    if (z > 0.95) return abs(a - b) < 0.12 && max(a, b) > 0.1 ? 'blue' : undefined;
    return abs(a - b) < 0.24 && z > 0.3 && t < 0.8 ? 'deep' : undefined;
  },
};

const blackycat = face({ white: '#f1efec' }, (x, v, ax, m) => (m === 'body' && min(line(ax, v, 0, -0.81, 0.17, -0.67, 0.065), line(ax, v, 0, -0.81, 0.17, -0.95, 0.065)) < 0 ? 'white' : undefined), -0.4);

// --- Mastonon.kaps ------------------------------------------------------------------------------------

/** The top face with the front below it, drawn as one sheet; other sides get draw(±0.74, up, 0.74). */
const canvas = (paints, draw) => ({ paints, mark(x, y, z) { const w = z > 0.95 ? y - 0.03 : -0.72 - (0.98 - z); return z > 0.95 || (y < 0 && abs(y) > abs(x)) ? draw(x, w, abs(x), z) : draw(x > 0 ? 0.74 : -0.74, y, 0.74, z); } });

const copperframe = canvas({ copper: '#d08c70', silver: '#b4b4b8', gold: '#7c5830', ink: '#28262a' }, (x, w, a, z) => {
  if (a > 0.7 || w < -1.6) return z < 0.9 && a > 0.7 ? 'gold' : undefined;
  if (w > 0.6 || a > 0.62) return undefined;
  const d = max(a - 0.36 - (w < -0.7 ? 0.08 * (-w - 0.7) : 0), w - 0.42);
  if (d > 0.0 && d < 0.09) return 'silver';
  if (d >= 0.09) return w < -0.75 ? 'gold' : 'copper';
  return noise(x * 9, w * 3, 1, 5) > 0.6 ? 'silver' : 'ink';
});
const sixpanes = canvas({ silver: '#a8a8b0', pane: '#2c2a30', ink: '#17161a', violet: '#6c5c94' }, (x, w, a) => {
  if (a > 0.7) return abs(((w + 9) % 0.4) - 0.2) < 0.06 ? 'violet' : undefined;
  if (a > 0.5) return abs(a - 0.53) < 0.035 ? 'ink' : 'silver';
  for (const b of [0.34, -0.1, -0.54, -1.0]) if (rect(a - 0.18, w - b, 0.085, 0.14, 0.02) < 0) return 'pane';
  return abs(w + 0.74) < 0.025 ? 'ink' : 'silver';
});
const lowriderm = canvas({ sky: '#7cd0ec', white: '#e4ecf0', deep: '#1c3cc4', gold: '#b89c54' }, (x, w, a) => {
  if (a > 0.7) return abs(((w + 9) % 0.8) - 0.4) < 0.07 ? 'white' : undefined;
  for (const [p, q, h] of [[-0.18, 0.12, 0.22], [0.2, 0.02, 0.3]]) { const u = x - p, v = w - q; if (max(abs(u) - 0.18 + 0.3 * max(0, abs(v) - h + 0.12), abs(v) - h) < 0) return rect(u - 0.03, v - 0.06, 0.075, 0.13, 0.01) < 0 ? 'gold' : 'deep'; }
  if (a < 0.14) return 'white';
  return abs(a - 0.21) < 0.025 ? 'deep' : abs(a - 0.27) < 0.04 ? 'sky' : undefined;
});
const palmsunset = canvas({ sun: '#f4f0f4', ink: '#241c38', pink: '#c44cc4', violet: '#6c4cd0' }, (x, w, a, z) => {
  const s = hypot(x, w - 0.02);
  if (s < 0.33 && !(w < 0.02 && ((w + 9) % 0.09) < 0.022 + 0.05 * max(0, -w))) return 'sun';
  const palm = (u, v) => { if (abs(u - 0.06 * sin(v * 5)) < 0.03 && v < 0 && v > -0.5) return true; const q = atan2(v, u), r = hypot(u, v); return r < 0.23 && r > 0.02 && abs(sin(q * 3.5 + 1.2 * r * 4)) > 0.82 && v > -0.16; };
  if (a > 0.7) { if (palm(w - 0.1, (z - 0.66) * 1.0)) return 'ink'; return z < 0.4 ? 'pink' : z < 0.6 ? 'violet' : undefined; }
  if (w < -0.72) { if (palm(a - 0.42, w + 0.98)) return 'ink'; return ((w + 9) % 0.16) < 0.09 ? 'pink' : 'violet'; }
});
const tealswoosh = canvas({ night: '#1a2440', teal: '#5cc0c4', blue: '#2848b8', dust: '#2c7c94' }, (x, w, a) => {
  if (a > 0.7) return;
  const c = x < -0.3 ? -0.22 : x > 0.3 ? 0.42 : -0.22 + 0.64 * (0.5 - 0.5 * cos((x + 0.3) / 0.6 * PI)), d = abs(w - c) - 0.13;
  if (d < 0) return 'blue';
  if (d < 0.05 && a < 0.56) return 'teal';
  if (a > 0.56) return 'blue';
  if (a > 0.5) return 'teal';
  return noise(x * 16, w * 3, 1, 3) > 0.62 ? 'dust' : 'night';
});

// --- Nork: Bakeneko -----------------------------------------------------------------------------------------

const cat = (paints, draw) => steep(paints, (x, v, ax, m, X, y, z) => draw(x, v + 0.2, ax, m, y, z));
const witchmarks = cat({ white: '#dcdcdc', grey: '#8c8c90' }, (x, v, ax, m) => {
  if (m === 'mask' && ax > 0.44 && v > 0.22) return 'white';
  if (hypot(ax - 0.2, v - 0.62) < 0.045 || hypot(x, v - 0.36) < 0.03) return 'white';
  if (min(line(ax, v, 0.38, 0.12, 0.5, 0.0, 0.02), line(ax, v, 0.38, 0.0, 0.5, 0.12, 0.02)) < 0) return 'grey';
});
const kronlines = cat({ cyan: { c: '#5ce8f4', glow: '#5ce8f4' }, red: '#c82c4c' }, (x, v, ax, m, y, z) => {
  if (m === 'cloth') return abs(z - 0.16 - 0.04 * sin((x + y) * 9)) < 0.03 ? 'cyan' : undefined;
  if (!'body muzzle mask'.includes(m)) return;
  if (min(stroke(ax, v, [0.18, 0.66, 0.34, 0.6, 0.62, 0.56, 0.72, 0.36, 0.66, 0.06, 0.5, -0.04], 0.026), stroke(ax, v, [0.06, 0.42, 0.24, 0.44], 0.03)) < 0) return 'cyan';
  if (m === 'mask' && ax > 0.44 && v > 0.24) return 'cyan';
});
const gourdspots = { paints: { gold: '#f0a81c' }, mark(x, y, z, m) { if (m === 'body') return (z - 0.86) * 0.6 - y * 0.8 > 0.3 && line(abs(x), y * 0.6 + (z - 0.86) * 0.8, 0.2, 0.3, 0.27, 0.46, 0.04) < 0 ? 'gold' : undefined; if (m !== 'cloth') return; const u = abs(x) > abs(y) ? y : x, a = ((u + 9) % 0.36) - 0.18, b = ((z + 9.1) % 0.34) - 0.17; return abs(hypot(a, b) - 0.1) < 0.035 ? 'gold' : undefined; } };
const zombeeblood = cat({ red: '#cc1c1c', ink: '#1d1b20', syrup: '#8c1c14' }, (x, v, ax, m) => {
  if (m === 'cloth') return noise(x * 4, v * 2, 1, 6) > 0.5 ? 'syrup' : undefined;
  if (m === 'eye' && x < 0) return 'ink';
  if ((m === 'mask' || m === 'muzzle') && (disc(x + 0.36, v - 0.02, 0.07, 0.12) < 0 || disc(x + 0.06, v + 0.4, 0.05, 0.1) < 0)) return 'red';
});

// --- okeydokey studio: Stripes --------------------------------------------------------------------------------------

const paw = (x, v) => min(disc(x, v, 0.1, 0.085), disc(abs(x) - 0.055, v - 0.13, 0.036, 0.045), disc(abs(x) - 0.14, v - 0.07, 0.036, 0.045));
// The tiger's front has a slope of its own: v counts up it from the lower edge.
const tiger = (paints, draw) => ({ paints, mark(x, y, z, m) { return (z - 0.12) * 0.61 - (y + 1) * 0.792 > -0.8 ? draw(x, (y + 1) * 0.61 + (z - 0.12) * 0.792, abs(x), m) : undefined; } });
const loveheart = tiger({ heart: '#94dcbc', pink: '#e87ca4' }, (x, v, ax, m) => {
  const w = v - 0.48, a = ax;
  if (m !== 'body' || max(hypot(a - 0.12, w - 0.06) - 0.16, -9) > 0 && !(w < 0.08 && w > -0.34 && a < 0.27 + 0.8 * (w - 0.02))) return;
  return abs(w - 0.02) < 0.05 && a < 0.22 && abs(((x + 9) % 0.11) - 0.055) < 0.03 ? 'pink' : 'heart';
});
const calico = tiger({ brown: '#6c4c40', orange: '#f49c6c', pink: '#f08ca8' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'ear') return;
  if (paw((x + 0.36) / 1.3, (v - 0.4) / 1.3) < 0) return 'pink';
  if (hypot(x + 0.56, v - 1.46) < 0.36) return 'brown';
  return hypot((x - 0.52) * 0.8, v - 1.4) < 0.36 || hypot(x + 0.86, v - 0.62) < 0.32 ? 'orange' : undefined;
});
const floofpaws = tiger({ white: '#f1ede4', brown: '#b04424' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (paw((ax - 0.42) / 1.6, (v - 0.42) / 1.6) < 0) return 'brown';
  return rect(x, v - 0.98, 0.16, 0.13, 0.08) < 0 ? 'white' : undefined;
});

// --- T-Lab: Spookie --------------------------------------------------------------------------------------------------------

const eyes = (paints, draw) => steep(paints, (x, v, ax, m, X, y, z) => (m === 'eye' || m === 'pupil' ? draw(ax - 0.42, v + 0.18, x) ?? 'white' : draw(9, v, x, m, ax, z)));
const sleepyeyes = eyes({ white: '#e8ecf0', ink: '#17151a' }, (p, q) => (p < 5 && stroke(p, q, [-0.12, 0.0, -0.05, -0.05, 0.05, -0.05, 0.12, 0.0], 0.03) < 0 ? 'ink' : undefined));
const tigerhat = eyes({ white: '#f07424', ink: '#1d1b1e' }, (p, q, x, m, ax) => {
  if (p < 5) return min(line(p, q, -0.08, -0.08, 0.08, 0.08, 0.025), line(p, q, -0.08, 0.08, 0.08, -0.08, 0.025)) < 0 ? 'ink' : undefined;
  return m === 'hat' && abs(sin(x * 11 + 0.6 * sin(q * 6))) > 0.93 && ax > 0.24 ? 'ink' : undefined;
});
const bobhat = eyes({ white: '#f1efec', ink: '#17151a', blue: '#4c94e4', red: '#b8281c' }, (p, q, x, m, ax) => {
  if (p < 5) { const r = hypot(p + 0.02, q - 0.0); return r < 0.06 ? 'ink' : r < 0.15 ? 'blue' : undefined; }
  if (m === 'hat') return q < 0.36 + 0.1 * sin(x * 5) ? 'blue' : undefined;
  return m === 'sleeve' && ax < 0.3 ? 'red' : undefined;
});
const balloons = steep({ sky: '#5ca8b4', gold: '#f0b428', tan: '#e08c4c', blue: '#4c9cc0' }, (x, v, ax, m) => {
  if (m !== 'hat') return;
  for (const [a, b, c] of [[0.36, 0.54, 'sky'], [0.5, 0.46, 'gold'], [0.64, 0.52, 'sky']]) { if (hypot(x - a, v - b) < 0.065) return c; if (abs(x - a) < 0.02 && v < b && v > b - 0.26) return 'tan'; }
});
const spiraleyes = eyes({ white: '#2c2434', green: '#4cb480', gold: '#c87c20' }, (p, q, x, m, ax) => {
  if (p < 5) { const r = hypot(p, q), a = atan2(q, p); return abs(((r / 0.11 - a / (2 * PI) + 9) % 1) - 0.5) < 0.26 && r < 0.2 ? 'green' : undefined; }
  return m === 'hat' && hypot((ax - 0.52) * 0.7, q - 0.4) < 0.09 ? 'gold' : undefined;
});

// --- Archetype, Artkey, Level caps -------------------------------------------------------------------------------------------------

const clownpatch = {
  paints: { white: '#ecebe4', violet: '#5c4cb8' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'lid') return;
    const ax = abs(x), w = y * 0.6 + (z - 0.86) * 0.8;
    if ((z - 0.86) * 0.6 - y * 0.8 < 0.15 || disc(ax, w - 0.08, 0.64, 0.54) > 0) return;
    return hypot(ax - 0.27, w - 0.36) < 0.085 || hypot(ax - 0.3, w + 0.13) < 0.06 ? 'violet' : 'white';
  },
};
const goldgear = steep({ gold: '#d09c34', ink: '#1c1d24', red: '#b82424' }, (x, v, ax, m) => {
  if (m === 'ear') return v > 0.6 ? 'gold' : undefined;
  if (m !== 'lens' || x > 0.1) return m === 'phone' && abs(sin(v * 24)) > 0.85 ? 'gold' : undefined;
  const p = x + 0.42, q = v - 0.08, r = hypot(p, q), a = atan2(q, p);
  return abs(r - 0.24) < 0.03 || (r > 0.28 && abs(sin(a * 5)) > 0.8) || abs(r - 0.09) < 0.03 ? 'gold' : r < 0.06 ? 'red' : undefined;
}, -0.2);
const purpleclouds = {
  paints: { lilac: '#9c94d8', violet: '#3c34a8' },
  mark(x, y, z, m) {
    if (m !== 'body' || z > 0.95) return;
    const u = abs(x) > abs(y) ? y : x, a = ((u + 9.2) % 0.72) - 0.36, b = z - 0.52 - 0.2 * sin(floor((u + 9.2) / 0.72) * 2.4);
    const d = min(disc(a, b, 0.24, 0.07), disc(a + 0.06, b - 0.06, 0.12, 0.07));
    return d < 0 ? (b < -0.0 ? 'violet' : 'lilac') : undefined;
  },
};

// --- SirReal Caps: Grinix --------------------------------------------------------------------------------------------------------------------

const LETTER = { N: [0, -1, 0, 1, 1, -1, 1, 1], O: [0, 1, 1, 1, 1, -1, 0, -1, 0, 1], T: [0, 1, 1, 1, 0.5, 1, 0.5, -1], F: [1, 1, 0, 1, 0, -1, 0, 0.1, 0.8, 0.1], R: [0, -1, 0, 1, 1, 1, 1, 0.1, 0, 0.1, 1, -1], S: [1, 1, 0, 1, 0, 0, 1, 0, 1, -1, 0, -1], A: [0, -1, 0.5, 1, 1, -1], L: [0, 1, 0, -1, 1, -1], E: [1, 1, 0, 1, 0, 0, 0.8, 0, 0, 0, 0, -1, 1, -1], I: [0.5, 1, 0.5, -1], P: [0, -1, 0, 1, 1, 1, 1, 0, 0, 0] };
const write = (rows) => (x, w) => { for (const [word, a, b, k, h, tilt] of rows) for (let i = 0; i < word.length; i++) { const p = x - a - i * k * 1.45, q = w - b - tilt * x; if (stroke(p / k, q / h, LETTER[word[i]], 0.16) < 0) return true; } return false; };
const sale = write([['NOT', -0.42, 0.66, 0.17, 0.08, 0], ['FOR', -0.42, 0.43, 0.17, 0.08, 0], ['SALE', -0.48, 0.2, 0.17, 0.08, 0]]);
const notforsale = face({ ink: '#5c1c1c' }, (x, v, ax, m) => (m === 'body' && sale(x, v) ? 'ink' : undefined), -0.3);

const moopatch = face({ ink: '#1d1b1f', white: '#f1efec', red: '#d42028' }, (x, v, ax, m) => {
  const h = v - 0.62;
  if (m === 'body' && (hypot(ax - 0.06, h) < 0.085 || (h < 0.02 && h > -0.17 && ax < 0.15 + 0.85 * h))) return 'red';
  if (m === 'tooth') return (round(x / 0.213) + (v + 0.51 - 0.18 * x * x < 0 ? 10 : 9)) & 1 ? 'ink' : undefined;
  if (m === 'gum') return 'ink';
  if (m !== 'body') return x > 0 ? 'ink' : 'white';
  const lash = line(ax, v, 0.28, 0.36, 0.54, 0.36, 0.035) < 0 || (abs(((ax + 9) % 0.09) - 0.045) < 0.018 && v < 0.36 && v > 0.24 && abs(ax - 0.41) < 0.14);
  if (lash) return x > 0 ? 'white' : 'ink';
  const spot = noise(x * 2.6 + 3, v * 2.6, 1, 4) > 0.6 && ax > 0.55 && v > 0.3;
  return (x > 0) !== spot ? 'ink' : 'white';
}, -0.6);

const facelessmask = face({ white: '#e4e8ec', violet: '#4c3c9c', ink: '#1d1c22' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const d = max(disc(x, v - 0.24, 0.62, 0.6), 0.04 - v);
  if (d > 0) return;
  if (disc(ax - 0.34, v - 0.38, 0.13, 0.045) < 0 || disc(ax - 0.34, v - 0.24, 0.1, 0.035) < 0) return 'ink';
  return max(abs(ax - 0.34) - 0.09 * (0.72 - v) / 0.24, abs(v - 0.6) - 0.11) < 0 || max(abs(ax - 0.34) - 0.06, abs(v - 0.12) - 0.055) < 0 ? 'violet' : 'white';
}, -0.3);

const sakurachrome = face({ pink: '#f0a8b4', red: '#d83c50', green: '#2cc834', ink: '#1d1c20' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  for (const [a, b] of [[-0.5, 0.36], [-0.3, 0.62], [-0.56, 0.7], [-0.22, 0.26], [-0.08, 0.84]]) { const r = hypot(x - a, v - b); if (r < 0.03) return 'red'; if (r < 0.085 + 0.035 * cos(atan2(v - b, x - a) * 5)) return 'pink'; }
  const p = (x - 0.4) * 0.6 + (v - 0.5) * 0.8, q = (v - 0.5) * 0.6 - (x - 0.4) * 0.8;
  return abs(p) < 0.42 && abs(q) < 0.11 ? (abs(q) < 0.06 ? 'green' : 'ink') : undefined;
}, -0.4);

const campmask = face({ ink: '#1d1c20', red: '#a81c28' }, (x, v, ax, m) => {
  if (m === 'low') return noise(x * 5, v * 5, 1, 7) > 0.62 && v < -0.7 ? 'red' : undefined;
  if (m !== 'body') return;
  if (disc(ax - 0.36, v - 0.44, 0.1, 0.075) < 0) return 'ink';
  for (const [a, b] of [[0.08, 0.6], [0.08, 0.36], [0.08, 0.12], [0.22, 0.24], [0.56, 0.24], [0.62, 0.52]]) if (hypot(ax - a, v - b) < 0.04) return 'ink';
  return line(x, v, 0.42, 0.28, 0.6, 0.06, 0.035) < 0 || line(ax, v, 0.0, 0.76, 0.0, 0.9, 0.06) < 0 ? 'red' : undefined;
}, -0.3);

// --- Bailong: Superman Bubble ------------------------------------------------------------------------------------------------------------------------------

const hoods = (paints, draw) => face(paints, (x, v, ax, m) => draw(x, v - 0.62, ax, m), -0.1);
const pandaskull = hoods({ white: '#f1efec', ink: '#1d1c20' }, (x, w, ax, m) => {
  if (m !== 'mark' && m !== 'hood') return;
  if (hypot(ax - 0.045, w - 0.01) < 0.028) return 'ink';
  return disc(x, w - 0.02, 0.12, 0.09) < 0 || rect(x, w + 0.09, 0.07, 0.04, 0.01) < 0 ? 'white' : m === 'mark' ? 'ink' : undefined;
});
const crosscap = hoods({ white: '#f1efec', red: '#dc4058' }, (x, w, ax, m) => {
  if (m === 'mark') return min(line(x, w, -0.05, -0.05, 0.05, 0.05, 0.022), line(x, w, -0.05, 0.05, 0.05, -0.05, 0.022)) < 0 ? 'white' : 'red';
  const r = hypot(x, w), a = atan2(w, x);
  return m === 'hood' && w > -0.04 && abs(r - 0.22) < 0.04 && abs(((a * 7) / PI + 9) % 1 - 0.5) < 0.3 ? 'white' : undefined;
});
const crescentcat = hoods({ gold: '#f0b428', white: '#e8e8ea' }, (x, w, ax, m) => (m === 'mark' || m === 'hood' ? (hypot(x, w) < 0.11 && hypot(x - 0.05, w - 0.05) > 0.085 ? 'gold' : m === 'mark' ? 'white' : undefined) : undefined));
const firtree = hoods({ green: '#1c7c3c', red: '#c41c28', gold: '#f0c838' }, (x, w, ax, m) => {
  if (m !== 'mark' && m !== 'hood') return;
  if (hypot(x, w - 0.14) < 0.03) return 'gold';
  return w < 0.13 && w > -0.13 && ax < 0.03 + 0.55 * ((0.13 - w) % 0.13) + 0.3 * (0.13 - w) ? 'green' : m === 'mark' ? 'red' : undefined;
});
const bulbspots = hoods({ dark: '#1c4c40', hood: '#5cb89c' }, (x, w, ax, m) => (m === 'mark' ? (max(ax * 0.9 + abs(w - 0.02) * 0.6 - 0.09) < 0 ? 'dark' : 'hood') : m === 'hood' && disc(ax - 0.13, w + 0.12, 0.05, 0.045) < 0 ? 'dark' : undefined));

// --- Hello Caps, Key Capital --------------------------------------------------------------------------------------------------------------------------------

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };
const lemonfleck = (() => { const s = speck(['lemon'], 7, 0.5, 3); return { paints: { lemon: '#f4dc6c', white: '#ecebe4', ash: '#c4ccc8', burn: '#5c4c34' }, mark(x, y, z, m) { if (m !== 'body') return; if (z > 0.98 && x < 0.08) return hypot(x - 0.1, y + 0.3) < 0.13 ? 'burn' : y < -0.2 ? 'ash' : 'white'; return s(x, y, z); } }; })();
const violetfleck = (() => { const s = speck(['violet'], 5.4, 0.36, 8); return { paints: { violet: '#5c4498' }, mark(x, y, z, m) { return m === 'body' ? s(x, y, z) : undefined; } }; })();
const mummystripes = { paints: { ink: '#2c2a2e' }, mark(x, y, z, m) { if (m !== 'body') return; const [u, w] = flat(x, y, z); return abs(sin((w + 0.34 * u) * 8 + 1.6 * sin(u * 3))) < 0.42 + 0.26 * sin(u * 5) ? 'ink' : undefined; } };
const rip = write([['RIP', -0.5, 0, 0.26, 0.2, 0]]);
const ripstone = { paints: { ink: '#1a191c', drip: '#6c5440' }, mark(x, y, z, m) { if (m !== 'body') return; if (z < 0.95 && y < 0 && abs(y) > abs(x) && rip(x, z - 0.54)) return 'ink'; const u = abs(x) > abs(y) ? y : x; return z < 0.98 && noise(u * 7, 1, z * 1.1, 4) > 0.68 ? 'drip' : undefined; } };
const snowflecks = (() => { const s = speck(['snow'], 4.6, 0.3, 5); return { paints: { snow: '#e8ecf4' }, mark(x, y, z, m) { return m === 'body' && z < 0.96 ? s(x, y, z) : undefined; } }; })();
const beigesplat = (() => { const s = speck(['red', 'red', 'pink'], 3.6, 0.36, 12); return { paints: { red: '#c81c2c', pink: '#e05c74' }, mark(x, y, z, m) { return m === 'body' && (s(x, y, z) || noise(x * 2.4, y * 2.4, z * 1.4, 9) > 0.72) ? 'red' : undefined; } }; })();

export const ART9 = {
  terrazzo, haring, cherries, bloodcowl, catbusgrin, totorobelly, shibared, shibamint, primaryblue, primaryred, nirtears, tarotears, inksketch,
  oakstar, greenspray, goldpatches, cancelx, blackycat,
  copperframe, sixpanes, lowriderm, palmsunset, tealswoosh, witchmarks, kronlines, gourdspots, zombeeblood, loveheart, calico, floofpaws,
  sleepyeyes, tigerhat, bobhat, balloons, spiraleyes, clownpatch, goldgear, purpleclouds, notforsale, moopatch, facelessmask, sakurachrome, campmask,
  pandaskull, crosscap, crescentcat, firtree, bulbspots, lemonfleck, violetfleck, mummystripes, ripstone, snowflecks, beigesplat,
};
