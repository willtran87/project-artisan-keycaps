// Painted artwork for the sculpts in models26.js and models27.js. Same format as art.js,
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

/** The same for a face that leans by a instead, its middle lifted by up. */
const leaning = (a, up, paints, draw) => { const c = cos(a), s = sin(a); return { paints, mark(x, y, z, m) { return (z - 0.6) * c - y * s > 0 ? draw(x, y * c + (z - 0.6) * s - up, abs(x), m, x, y, z) : undefined; } }; };

/** Where a point lies on whichever side of the cap it belongs to: [along, up]. */
const flat = (x, y, z) => (z > 0.95 ? [x, y] : abs(x) > abs(y) ? [y + 5 * (x > 0 ? 1 : -1), z] : [x, z - 9]);

const LETTER = {
  A: [0, -1, 0.5, 1, 1, -1], B: [0, -1, 0, 1, 0.8, 0.8, 0.8, 0.2, 0, 0, 1, -0.3, 0.9, -0.9, 0, -1], C: [1, 1, 0, 0.8, 0, -0.8, 1, -1], D: [0, -1, 0, 1, 1, 0.5, 1, -0.5, 0, -1], E: [1, 1, 0, 1, 0, 0, 0.8, 0, 0, 0, 0, -1, 1, -1],
  F: [1, 1, 0, 1, 0, -1, 0, 0.1, 0.8, 0.1], G: [1, 1, 0, 0.8, 0, -0.8, 1, -1, 1, 0, 0.5, 0], H: [0, 1, 0, -1, 0, 0, 1, 0, 1, 1, 1, -1], I: [0.5, 1, 0.5, -1], J: [1, 1, 1, -0.8, 0.5, -1, 0, -0.7], K: [0, 1, 0, -1, 0, 0, 1, 1, 0, 0, 1, -1],
  L: [0, 1, 0, -1, 1, -1], M: [0, -1, 0, 1, 0.5, 0, 1, 1, 1, -1], N: [0, -1, 0, 1, 1, -1, 1, 1], O: [0, 1, 1, 1, 1, -1, 0, -1, 0, 1], P: [0, -1, 0, 1, 1, 1, 1, 0, 0, 0], Q: [0.6, -0.4, 1, -1, 0, -1, 0, 1, 1, 1, 1, -1], R: [0, -1, 0, 1, 1, 1, 1, 0.1, 0, 0.1, 1, -1],
  S: [1, 1, 0, 1, 0, 0, 1, 0, 1, -1, 0, -1], T: [0, 1, 1, 1, 0.5, 1, 0.5, -1], U: [0, 1, 0, -1, 1, -1, 1, 1], V: [0, 1, 0.5, -1, 1, 1], W: [0, 1, 0.2, -1, 0.5, 0.2, 0.8, -1, 1, 1], X: [0, 1, 1, -1, 0.5, 0, 0, -1, 1, 1], Y: [0, 1, 0.5, 0, 1, 1, 0.5, 0, 0.5, -1], Z: [0, 1, 1, 1, 0, -1, 1, -1],
};

const write = (rows) => (x, w) => { for (const [word, a, b, k, h, tilt] of rows) for (let i = 0; i < word.length; i++) { const p = x - a - i * k * 1.45, q = w - b - tilt * x; if (stroke(p / k, q / h, LETTER[word[i]], 0.16) < 0) return true; } return false; };

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// Pictures behind the glass of the Novuz visor.
const novuznoface = face({ ink: '#1c1b1e', lilac: '#a888c4' }, (x, v, ax, m) => {
  if (m !== 'glass') return;
  if (disc(ax - 0.32, v - 0.02, 0.15, 0.08) < 0) return 'ink';
  if (disc(x, v + 0.54, 0.14, 0.06) < 0) return 'ink';
  if (poly(ax, v, [0.23, 0.13, 0.39, 0.13, 0.35, 0.38, 0.28, 0.38]) < 0 || poly(ax, v, [0.23, -0.1, 0.39, -0.1, 0.33, -0.48, 0.28, -0.48]) < 0) return 'lilac';
});
const novuzpumpkin = face({ ink: '#1d1b1c' }, (x, v, ax, m) => {
  if (m !== 'glass') return;
  if (disc(ax - 0.33, v - 0.04 - 0.4 * (ax - 0.33), 0.2, 0.16) < 0) return 'ink';
  const g = v + 0.6 - 0.62 * x * x;
  if (ax < 0.56 && abs(g) < 0.045) return 'ink';
  if (ax < 0.6 && abs(g) < 0.12 && abs(((x * 5 + 40) % 1) - 0.5) < 0.12) return 'ink';
});
const novuzwitch = face({ pale: '#efe6f8', deep: '#4c2488', gold: { c: '#c08a34', flake: '#f4d070', density: 0.3 } }, (x, v, ax, m) => {
  if (m !== 'glass') return;
  const p = x - 0.05, q = v + 0.14, a = atan2(q, p) / (2 * PI), t = a * 3 - hypot(p, q) * 3.4, f = t - floor(t), g = a * 2 - hypot(p, q) * 2.1 + 0.3;
  if (f < 0.22) return 'pale';
  if (f > 0.7) return 'deep';
  if (g - floor(g) < 0.16) return 'gold';
});
const novuzanalog = face({ ink: '#1f1c20', white: '#ffffff', blush: '#eeb0b4', pink: '#e0689c' }, (x, v, ax, m) => {
  if (m !== 'glass') return;
  if (hypot(ax - 0.33 + (x > 0 ? 0 : 0), v - 0.06) < 0.17) return hypot(ax - 0.29, v - 0.13) < 0.055 || hypot(ax - 0.38, v - 0.0) < 0.035 ? 'white' : 'ink';
  if (disc(ax - 0.5, v + 0.2, 0.11, 0.08) < 0) return 'blush';
  const s = v + 0.24 + 0.05 * cos(x * 15);
  if (ax < 0.2 && abs(s) < 0.035) return 'ink';
  const o = poly(ax, v, [0, -0.22, 0.12, -0.22, 0.09, -0.36, 0, -0.42]);
  if (o < 0.035) return o < -0.01 ? 'pink' : 'ink';
});
const novuzmictlan = face({ orange: '#ee6e20', light: '#f4c890', teal: '#50b0b0', rose: '#d0405c' }, (x, v, ax, m) => {
  if (m !== 'glass') return;
  const p = x, q = v + 0.16, r = hypot(p, q), k = PI / 4, a = atan2(q, p), b = a - k * round(a / k), u = r * cos(b), w = r * sin(b);
  const l = disc(u - 0.26, w, 0.23, 0.095);
  if (l < 0) return disc(u - 0.24, w, 0.1, 0.042) < 0 ? 'light' : 'orange';
  const c = a - k / 2 - k * round((a - k / 2) / k), e = disc(r * cos(c) - 0.46, r * sin(c), 0.09, 0.045);
  if (e < 0) return round((a - k / 2) / k) & 1 ? 'teal' : 'rose';
});
// The Joker's painted mouth and the tear under one eye.
const kill4joker = face({ red: '#c81e2c', blue: '#2c5a84' }, (x, w, ax, m) => {
  if (m === 'eye') return;
  const v = w + 0.09;
  if (stroke(ax, v, [0, -0.32, 0.14, -0.32, 0.34, -0.43, 0.5, -0.56], 0.065) < 0) return 'red';
  if (poly(x, v, [-0.42, 0.16, -0.26, 0.16, -0.3, 0.02, -0.33, -0.08, -0.36, 0.02]) < 0) return 'blue';
});
const goonbagSpots = [-0.42, 0.66, 0.14, 0.16, 0.74, 0.11, 0.56, 0.56, 0.12, -0.66, 0.38, 0.08, 4.6, 0.7, 0.13, 5.1, 0.4, 0.15, 5.5, 0.85, 0.12, 4.9, 0.95, 0.09, 5.55, 0.28, 0.1, -0.7, -8.84, 0.1, 0.4, -8.9, 0.09];
const goonbagsickelodeon = { paints: { spot: '#c0589c' }, mark(x, y, z, m) { if (m !== 'body') return; const [u, w] = flat(x, y, z); for (let i = 0; i < goonbagSpots.length; i += 3) if (hypot(u - goonbagSpots[i], w - goonbagSpots[i + 1]) < goonbagSpots[i + 2]) return 'spot'; } };
// Blocks of poured color on the Destroyer heads.
const vorrhzion = face({ green: '#1f8468', gold: '#e8c028', black: '#26282c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (v < -0.85) return 'black';
  if (x < 0.02 + 0.06 * sin(v * 9) && v > 0.02 + 0.1 * sin(x * 6)) return 'green';
  if (x > -0.06 + 0.1 * sin(v * 5) && x < 0.42 + 0.3 * v * v - 0.2 * v) return 'gold';
}, -9);
const vorrharqbust = face({ white: '#eeeae6' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'hair') return;
  if (hypot((x + 0.02 - 0.12 * v) / 0.42, (v - 0.22) / 0.58) + 0.12 * sin(atan2(v - 0.2, x) * 5) < 1) return 'white';
});
const chucksplarika = face({ ink: '#44464c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (ax > 0.05 + 0.05 * sin(v * 12) && ax < 0.8 + 0.06 * sin(v * 8 + x * 3) && v > -0.24 && v < 0.94 - 2 * (ax - 0.43) ** 2 && noise(x * 3, v * 3, 1, 8) > 0.3) return 'ink';
});
const chuckzion = face({ gold: '#e2b41c', teal: '#1f8468' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'lip' && m !== 'nose') return;
  if (x < -0.6 + 0.08 * sin(v * 9) && v < 0.5 || (x < -0.2 && v < -0.02 + 0.06 * sin(x * 11) && v > -0.36) || (x < 0.1 && v < -0.8)) return 'gold';
  if (v < -0.02 + 0.25 * sin(x * 4 + 0.4) * 0.4 && x > -0.24 || (x < -0.72 && v >= 0.5)) return 'teal';
});
// Teeth gone brown at the root.
const goonbagflesh = face({ rot: '#7c2a24' }, (x, v, ax, m, a, y, z) => {
  if (m === 'tooth' && v > 0.2 && noise(x * 3.4, v * 4, 1, 9) > 0.52) return 'rot';
  if (m === 'lower' && v < -0.68 && noise(x * 3.7, v * 4, 1, 3) > 0.5) return 'rot';
});

const fvccboiZig = (u, w) => stroke(u, w, [0.06, 0.15, -0.05, 0.0, 0.05, 0.01, -0.06, -0.15], 0.035);
const fvccboibolt = leaning(0.56, 0, { bolt: '#f0a060', gleam: '#a8e4ec' }, (x, v, ax, m) => { if (m !== 'lens' && m !== 'iris') return; if (fvccboiZig(ax - 0.47, v - 0.14) < 0) return x < 0 ? 'bolt' : 'gleam'; });
const fvccboibolts = face({ gleam: '#58d0e0' }, (x, v, ax, m) => { if ((m === 'lens' || m === 'pupil') && fvccboiZig(ax - 0.47, v - 0.13) < 0) return 'gleam'; });
const fvccboiheart = leaning(0.56, 0, { heart: '#f0609c' }, (x, v, ax, m) => { if (m !== 'lens' && m !== 'iris') return; const u = abs(ax - 0.47), w = v - 0.16; if (min(disc(u - 0.07, w - 0.05, 0.09), poly(u, w, [0, 0.07, 0.158, 0.03, 0, -0.17, -0.158, 0.03])) < 0) return 'heart'; });
const fvccboichin = face({ red: '#cc2824' }, (x, v, ax, m, _x, y, z) => { if (m === 'body' && v < -0.5 && x > -0.56 && x < 0.02 + 0.05 * sin(v * 20) && v > -0.92 + 0.08 * sin(x * 16)) return 'red'; if (z > 1.15 && m === 'hat' && abs(x) < 0.5 && abs(y - 0.68) < 0.16) return 'red'; });
const fvccboislime = face({ slime: '#b4f01c' }, (x, v, ax, m) => { const d = rect(x, v + 0.46 + 0.42 * x * x, 0.62, 0.13, 0.12); if (m === 'body' && d > 0.03 && d < 0.1 && (v < -0.5 || ax > 0.3) && v + 0.46 + 0.42 * x * x > -0.1) return 'slime'; });
const trashpandalow = { paints: { grey: '#a09ea2' }, mark(x, y, z, m) { if (m === 'body' && z < 0.42 + 0.05 * sin(x * 22 + y * 19)) return 'grey'; } };
const trashpandashag = { paints: { black: '#241820' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z), a = atan2(v + 0.1, x); if (sin(a * 30 + 5 * noise(x * 3, v * 3, z * 3, 4) + 2 * hypot(x, v + 0.1)) < 0.1 + 0.9 * min(1, abs(x) * 0.5 + 0.35 * (v < 0 ? 1 : 0)) - 0.9) return 'black'; if (v > 0.35 && abs(x) < 0.3) return 'black'; } };
const trashpandaTuft = (ax, v, m) => m !== 'nose' && m !== 'eye' && line(ax, v, 0.2, 0.55, 0.38, 0.62, 0.055) < 0;
const trashpandabrow = leaning(0.7, 0.14, { brow: '#f1ece4' }, (x, v, ax, m) => { if (trashpandaTuft(ax, v, m)) return 'brow'; });
// The same brows, and no drool: where it would leave the pale chin it is fur again.
const trashpandaclean = leaning(0.7, 0.14, { brow: '#f1ece4', fur: '#ec7434' }, (x, v, ax, m) => { if (trashpandaTuft(ax, v, m)) return 'brow'; const f = 0.022 * sin(atan2(v, x) * 34); if (m === 'goo' && max(disc(x, v + 0.76, 0.92 + f, 0.74 + f), v + 0.12) > 0) return 'fur'; });
const trashpandacorgi = { paints: { cream: '#d4c8b8' }, mark(x, y, z, m) { if (m === 'body' && V(y, z) < -0.08 + 0.1 * sin(x * 24)) return 'cream'; } };
const trashpandapupil = leaning(0.56, 0.08, { pupil: '#1c1a24' }, (x, v, ax, m) => { if (m === 'eye' && min(hypot(x + 0.32, v - 0.31), hypot(x - 0.39, v - 0.34), hypot(x + 0.41, v + 0.07) - 0.02, hypot(x - 0.49, v + 0.03) - 0.02) < 0.055) return 'pupil'; });
const qoalashiner = leaning(0.52, 0, { bruise: '#8478a8' }, (x, v, ax, m) => { if (m === 'body' && disc(x - 0.42, v - 0.1, 0.26, 0.2) < 0) return 'bruise'; });
const bubblues = face({ blue: '#4c8cdc' }, (x, v, ax, m) => { if (m === 'eye' && (hypot(x + 0.34, v - 0.07) < 0.09 || (x > 0 && abs((v - 0.16) - 0.25 * (x - 0.42)) < 0.03))) return 'blue'; });
const visceraskin = { paints: { teal: '#24c4a4' }, mark(x, y, z, m) { if (m === 'rib' && abs(x) > 0.38 && abs(x) < 0.8 && V(y, z) < 0.42 && V(y, z) > -0.34) return 'teal'; } };
const visceraspots = { paints: { snow: '#dce4f4' }, mark(x, y, z, m) { if (m !== 'rib') return; const v = V(y, z); for (const [a, b] of [[-0.6, 0.1], [0.4, 0.42], [0.5, 0.0], [0.78, 0.24], [-0.3, 0.55]]) if (disc(x - a, v - b, 0.1, 0.05) < 0) return 'snow'; } };

// LeOni: patches of a second color in the ropes, a jewel on the brow.
const leonirope = (names, k) => (x, v, y, z) => { const a = noise(x * 2.6 + 3, y * 2.6, z * 2.6, k); return a > 0.62 ? names[0] : a < 0.36 ? names[1] : undefined; };
const leonijewel = (x, v) => disc(x, v - 0.24, 0.075, 0.11) < 0;
const leoniscandi = face({ teal: '#4cac9c', brown: '#8c5c48', sky: '#5ca0c4' }, (x, v, ax, m) => { if (m === 'crest' && leonijewel(x, v)) return 'teal'; if (m === 'lock' && ax > 0.46 && v < 0.62) return 'brown'; if (m === 'crest' && ax > 0.2) return 'sky'; }, -9);
const leoniawakenrope = leonirope(['sun', 'ice'], 4);
const leoniawaken = face({ sun: '#f4dc48', ice: '#94cce4', navy: '#24385c' }, (x, v, ax, m, _x, y, z) => { if (m === 'crest' && leonijewel(x, v)) return 'navy'; if (m === 'crest' && ax > 0.2) return 'sun'; if (m === 'body' || m === 'braid') return leoniawakenrope(x, v, y, z); }, -9);
const leonibetherope = leonirope(['plum', 'rust'], 7);
const leonibetheone = face({ plum: '#b478cc', rust: '#e88c38', pine: '#2c6c78', leaf: '#6ccc6c' }, (x, v, ax, m, _x, y, z) => { if (m === 'crest' && ax < 0.17 && v > 0.12) return leonijewel(x, v) ? 'plum' : 'pine'; if (m === 'face' && ax < 0.13 && v < -0.12 && v > -0.34) return 'leaf'; if (m === 'braid') return leonibetherope(x, v, y, z); }, -9);
// SS DMG: the pattern on the brim differs.
const ssdmg = (paints, brim) => face(paints, (x, v, ax, m, _x, y, z) => (m === 'body' ? brim(x, v - 0.2 * x, y, z) : undefined), -9);
const ssdmgheart = (p, q, k) => { const a = abs(p / k), b = q / k; return hypot(a - 0.42, b - 0.3) < 0.5 || (b < 0.45 && b > -0.95 && a < (b + 0.95) * 0.72); };
const ssdmgkiwi = ssdmg({ white: '#f6f6f2' }, (x, w) => (ssdmgheart(x + 0.42, w - 0.5, 0.13) || ssdmgheart(x + 0.02, w - 0.49, 0.1) || ssdmgheart(x - 0.36, w - 0.46, 0.08) || ssdmgheart(x + 0.76, w - 0.36, 0.08) ? 'white' : undefined));
const ssdmgburst = (p, q, r) => { const a = atan2(q, p), d = hypot(p, q); return d < r * (0.34 + 0.66 * abs(cos(a * 4)) ** 5); };
const ssdmgdistinguished = ssdmg({ pale: '#dcd4e8' }, (x, w) => (ssdmgburst(x + 0.44, w - 0.48, 0.24) || ssdmgburst(x - 0.42, w - 0.46, 0.17) || ssdmgburst(x + 0.0, w - 0.5, 0.13) || disc(x + 0.76, w - 0.4, 0.055) < 0 || disc(x + 0.2, w - 0.56, 0.04) < 0 || disc(x - 0.2, w - 0.42, 0.04) < 0 ? 'pale' : undefined));
const ssdmgrem = ssdmg({ white: '#f4f2ee' }, (x, w) => (w > 0.6 - 0.09 * abs(sin(x * 7)) || ssdmgheart(x + 0.76, 0.42 - w, 0.1) || disc(x + 0.2, w - 0.35, 0.09, 0.07) < 0 ? 'white' : undefined));
const ssdmgrin = ssdmg({ plate: '#ccc8c4', ink: '#242228' }, (x, w) => { if (rect(x + 0.18, w - 0.5, 0.4, 0.19, 0.05) > 0) return; const p = x + 0.18, q = w - 0.5, r = hypot(p, q), a = atan2(q, p); if ((r < 0.15 && abs(r - 0.075 - 0.02 * a) < 0.028) || line(p, q, 0.1, 0.07, 0.2, 0.14, 0.025) < 0 || line(p, q, -0.1, -0.1, -0.17, -0.06, 0.025) < 0) return 'ink'; return abs(p) > 0.27 && abs(p) < 0.34 && abs(((q * 8 + 8.5) % 1) - 0.5) < 0.28 ? 'ink' : 'plate'; });
const ssdmggrid = ssdmg({ code: '#38889c', dark: '#1c2c38' }, (x, w, y, z) => { const a = noise(x * 13, w * 4, z * 4, 3); return a > 0.64 ? 'code' : a < 0.3 ? 'dark' : undefined; });
// Drake: what is cast behind the glass.
const drakeswirl = (names, turn, a0, one, two) => face({ ...names, shine: '#fbfcfc' }, (x, v, ax, m) => { if (m !== 'visor') return; const q = (v - 0.24) * 1.3, r = hypot(x, q), a = (atan2(q, x) / (2 * PI) + r * turn + a0 + 9) % 1; if (abs(hypot(x + 0.5, v - 0.2) - 0.27) < 0.025 && x < -0.56 && v > 0.16) return 'shine'; const [p, k] = Object.keys(names); return a < one ? p : a < two ? k : undefined; });
const drakeblade = (x, v) => { for (const s of [-1, 1]) { const p = x * s * 0.88 + (v - 0.22) * 0.47, q = (v - 0.22) * 0.88 - x * s * 0.47; if (abs(q) < 0.035 && p > -0.62 && p < 0.52) return p < -0.24 ? (p > -0.31 ? 'guard' : 'grip') : 'steel'; } };
const drakesamurai = face({ steel: '#e4ecf4', grip: '#3c84e8', guard: '#f8bc28', shine: '#f4f8fc' }, (x, v, ax, m) => { if (m !== 'visor') return; if (abs(hypot(x + 0.86, v - 0.22) - 0.26) < 0.03 && x > -0.78) return 'shine'; return drakeblade(x, v); });
const drakekami = drakeswirl({ red: '#f03c20', bone: '#f1ece0' }, 1.5, 0.1, 0.4, 0.68);
const drakevenom = drakeswirl({ ink: '#28202c', pale: '#f8c8f0' }, 1.4, 0.3, 0.42, 0.56);
const draketaro = drakeswirl({ milk: '#f6f8f6', plum: '#8478d0' }, 0.7, 0.35, 0.36, 0.48);
const drakelunar = { paints: { spark: '#6cc8f4', pale: '#e8e0fc', deep: '#5c34c0' }, mark(x, y, z, m) { if (m !== 'visor') return; const h = noise(x * 5 + z * 3, z * 6 - x * 2, 3, 5); return h > 0.66 ? 'spark' : h > 0.58 ? 'pale' : h < 0.4 ? 'deep' : undefined; } };

// Shenrong: red stars inside the ball, a light on it and in each eye.
const shenrongstar = (p, q, r) => { const a = atan2(p, q), d = hypot(p, q), k = (2 * PI) / 5; return d < r * (0.42 + 0.58 * abs(((a / k + 9.5) % 1) - 0.5) * 2) ; };
const shenrongstars = face({ star: '#c81c1c', light: '#fff6e8' }, (x, v, ax, m) => {
  if (m === 'orb') { const q = v + 0.46; if (disc(x - 0.09, q - 0.1, 0.05) < 0) return 'light'; return shenrongstar(x + 0.02, q + 0.01, 0.085) || shenrongstar(x + 0.15, q - 0.05, 0.07) || shenrongstar(x - 0.15, q + 0.04, 0.07) || shenrongstar(x + 0.06, q + 0.15, 0.07) ? 'star' : undefined; }
  if ((m === 'eye' || m === 'pupil') && disc(ax - 0.44, v - 0.59, 0.05) < 0) return 'light';
});
// Herold: a light in each eye, and what is painted on the muzzle.
const herold = (paints, draw) => face({ light: '#f4f4f0', ...paints }, (x, v, ax, m, _x, y, z) => (m === 'eye' ? (disc(ax - 0.55, v + 0.11, 0.05) < 0 ? 'light' : undefined) : draw(x, v + 0.07, ax - (m === 'face' ? 0.09 : 0), m, y, z)), -9);
const heroldmarshmallow = herold({ blush: '#e04c64', spot: '#f4f0c8' }, (x, v, ax, m) => { if (m === 'face' && ax > 0.4 && ax < 0.72 && min(abs(v + 0.23 + 0.2 * ax - 0.1), abs(v + 0.34 + 0.2 * ax - 0.1)) < 0.03) return 'blush'; if (m === 'horn' && ax > 0.3 && noise(x * 7, v * 7, 2, 4) > 0.66) return 'spot'; });
const heroldnoface = herold({ tear: '#6c4c84' }, (x, v, ax, m) => { if (m === 'face' && rect(ax - 0.48, v + 0.29, 0.065, 0.12, 0.04) < 0) return 'tear'; });
const herolddracula = herold({ blood: '#d8203c', amber: '#f4a02c', dot: '#f4e8f0' }, (x, v, ax, m) => { if (m === 'face') for (const a of [0.46, 0.6]) { const p = ax - a, q = v + 0.27, r = hypot(p, q); if (r < 0.085 && (r > 0.035 || q > 0) && !(p < 0 && q < 0)) return 'blood'; } if (m === 'mane' && noise(x * 8, v * 8, 3, 6) > 0.72) return 'dot'; });
const heroldjade = herold({ gill: '#d83440' }, (x, v, ax, m) => { if (m !== 'face' || ax < 0.42 || ax > 0.76) return; const p = v + 0.3 + 0.6 * abs(ax - 0.58); return abs(p - 0.0) < 0.028 || abs(p - 0.12) < 0.028 ? 'gill' : undefined; });
const heroldnavi = herold({ pale: '#c4f0fc', amber: '#fcac30' }, (x, v, ax, m) => { if ((m === 'hair' || m === 'mane') && noise(x * 9, v * 9, 1, 8) > 0.72) return 'amber'; if (m !== 'face') return; const r = hypot(x, v + 0.2), a = atan2(x, v + 0.2); return (r > 0.16 && abs(sin(a * 3.5 + 0.4)) < 0.2 + 0.1 * r) || noise(x * 12, v * 12, 4, 3) > 0.78 ? 'pale' : undefined; });
// Ricko: pupils and lights, and the paint on his cheeks.
const ricko = (paints, draw) => face(paints, (x, v, ax, m) => draw(x, v + 0.17, ax, m));
const rickocarbon = ricko({ stripe: '#4c4844', bone: '#f1efe8' }, (x, v, ax, m) => { if (m === 'face' && ax > 0.38 && v < -0.3 && abs(v + 0.38 - 0.5 * (ax - 0.45)) < 0.03) return 'stripe'; if (m === 'brow' && ax > 0.28 && ax < 0.36) return 'bone'; });
const rickobushido = ricko({ slate: '#5c6c7c', white: '#f4f0ec' }, (x, v, ax, m) => { if (m === 'face' && ax > 0.4 && abs(v + 0.36 - 0.6 * (ax - 0.5)) < 0.03) return 'slate'; if (m === 'brow' && ax > 0.3 && ax < 0.37) return 'white'; });
const rickomictlan = ricko({ gold: '#f0a83c', sky: '#64c4dc', rose: '#e464b4' }, (x, v, ax, m) => { if (m === 'face') { if (disc(x + 0.42, v + 0.36, 0.045) < 0) return 'gold'; if (disc(x + 0.32, v + 0.44, 0.04) < 0) return 'sky'; } if (m === 'brow' && abs(((ax * 9) % 1) - 0.5) < 0.16) return 'rose'; if (m === 'pad' && v < -0.44) return 'rose'; });
const rickosweeties = ricko({ tear: '#40b4e0', peach: '#f4b45c', rose: '#f470a4' }, (x, v, ax, m) => { if (m === 'face' && disc(ax - 0.4, v + 0.38, 0.045, 0.08) < 0) return 'tear'; if (m === 'brow' && ax < 0.2) return 'peach'; if (m === 'pad' && v < -0.4) return 'rose'; });
const rickowinter = ricko({ blue: '#3c70b4', amber: '#f0a430' }, (x, v, ax, m) => { if (m === 'face' && (disc(ax - 0.4, v + 0.38, 0.04) < 0 || disc(ax - 0.49, v + 0.3, 0.035) < 0 || disc(ax - 0.3, v + 0.45, 0.035) < 0)) return 'blue'; if (m === 'body' && v > 0.76 && ax < 0.42) return 'blue'; if (m === 'tip' && v < -0.6) return 'amber'; });
// Capruda: the painted grin of the Joker, smeared over the beak.
const caprudajoker = face({ red: '#e03c38', green: '#5c9c5c', lime: '#a8d040' }, (x, v, ax, m, _x, y, z) => { if (m === 'beak' && v < -0.04 - 0.1 * noise(x * 14, v * 14, 2, 3) - 0.25 * max(0, 0.3 - ax) * (ax > 0.14 ? 1 : 0)) return 'red'; if (m === 'band' && v < -0.3) return 'green'; if (m === 'scroll' && noise(x * 3, y * 3, z * 3, 5) > 0.58) return 'lime'; }, -9);

// Swirls drawn in the outer eyes.
const vandalSwirl = (x, y) => { const u = x < -0.03 ? x + 0.67 : x - 0.64, w = y - 0.16, r = hypot(u, w); let t = r / 0.095 - atan2(w, u) / (2 * PI); t -= floor(t); return r < 0.19 && t < 0.45; };
const vandalspiral = { paints: { ink: '#5c4638' }, mark: (x, y, z, m) => (m.startsWith('eye') && abs(x + 0.03) > 0.38 && vandalSwirl(x, y) ? 'ink' : undefined) };
const vandalpink = { paints: { ink: '#e0407c' }, mark: (x, y, z, m) => (m.startsWith('eye') && abs(x + 0.03) > 0.38 && vandalSwirl(x, y) ? 'ink' : undefined) };

const kobutsutaro = face({ ink: '#3c3848' }, (x, v, ax, m) => { if (m === 'body' && min(disc(ax - 0.68, v + 0.12, 0.08), disc(ax - 0.72, v + 0.44, 0.09), disc(ax - 0.5, v + 0.62, 0.06)) < 0) return 'ink'; });
const kobutsuevil = face({ ink: '#23262c' }, (x, v, ax, m) => {
  if (m !== 'eye' && m !== 'iris' && min(stroke(x, v, [-0.62, 0.98, -0.5, 0.62], 0.05), stroke(x, v, [-0.46, 1.0, -0.36, 0.66], 0.045)) < 0) return 'ink';
  if (disc(ax - 0.4, v - 0.18, 0.21, 0.12) < 0) return 'ink';
});
const kobutsufloat = face({ red: '#c8303e', ink: '#322a34', hair: '#e0582c' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'iris') return;
  if (stroke(ax, v, [0.44, 0.84, 0.42, 0.4, 0.5, 0.1, 0.52, -0.16, 0.4, -0.34], 0.035) < 0) return 'red';
  if (disc(ax - 0.4, v - 0.2, 0.25, 0.14) < 0) return 'ink';
  if (disc(x, v - 0.05, 0.2, 0.09) < 0) return 'red';
  if (v > 0.5 && ax > 0.8) return 'hair';
});

const janus15cross = face({ chalk: '#f6efe6' }, (x, v, ax, m) => { if (m === 'body' && min(stroke(x, v, [-0.58, 0.84, -0.52, 0.2], 0.045), stroke(x, v, [-0.72, 0.42, -0.36, 0.46], 0.045)) < 0) return 'chalk'; });
const janus15star = face({ lime: '#d6e02c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(poly(x, v, [-0.13, 0.42, -0.06, 0.74, 0.02, 0.42]), poly(x, v, [-0.24, 0.42, -0.4, 0.66, -0.31, 0.38]), poly(x, v, [0.12, 0.42, 0.26, 0.64, 0.18, 0.38]), disc(x + 0.06, v + 0.1, 0.07, 0.06)) < 0) return 'lime';
});
const janus15blood = speck(['red'], 5, 0.36, 5);
const janus15bloodart = { paints: { red: '#e0561c' }, mark: (x, y, z, m) => (m === 'body' ? janus15blood(x, y, z) : undefined) };

const lilith2kirsche = face({ red: '#e02c34', pink: '#f2a08c' }, (x, v, ax, m) => { v -= 0.1; if (m !== 'body') return; if (ax > 0.8 || v > 0.6 + 0.2 * ax * ax) return 'red'; if (disc(x, v + 0.04, 0.15, 0.14) < 0 || stroke(ax, v, [0.1, 0.42, 0.28, 0.56, 0.5, 0.61, 0.68, 0.5], 0.05) < 0) return 'red'; if (disc(ax - 0.52, v + 0.12, 0.05) < 0) return 'pink'; });
const lilith2tears = face({ gold: '#d8b850', leaf: '#7cc83c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  v -= 0.1;
  if (poly(ax, v, [0.36, 0.14, 0.5, 0.15, 0.44, -0.2]) < 0) return 'gold';
  if (v > 0.55 && min(disc(ax, v - 0.62, 0.05), disc(ax - 0.17, v - 0.68, 0.045), disc(ax - 0.08, v - 0.78, 0.045), disc(ax - 0.32, v - 0.76, 0.045)) < 0) return 'leaf';
});
const lilith2kohl = face({ ink: '#3c4444' }, (x, v, ax, m) => { v -= 0.1; if (m === 'body' && min(stroke(ax, v, [0.2, 0.16, 0.42, 0.13, 0.62, 0.24], 0.03), poly(ax, v, [0.28, 0.14, 0.56, 0.14, 0.42, -0.03])) < 0) return 'ink'; });

const franksmile = leaning(0.42, 0.36, { ink: '#242226', red: '#b82844' }, (x, v, ax, m) => {
  if (m === 'hair' || m === 'clamp') return;
  if (disc(ax - 0.32, v - 0.02, 0.22, 0.19) < 0) return 'ink';
  if (stroke(ax, v, [0, -0.63, 0.24, -0.66, 0.5, -0.44], 0.085) < 0) return 'red';
});

const frankgoatee = leaning(0.42, 0.36, { ink: '#26242a' }, (x, v, ax, m) => { if (m !== 'clamp' && m !== 'bolt' && rect(x, v + 1.0, 0.2, 0.24, 0.08) < 0) return 'ink'; });

const rmfdots = face({ red: '#cc2430' }, (x, v, ax, m) => { v -= 0.12; if (m === 'eye' && min(disc(x + 0.42, v + 0.07, 0.09), disc(x + 0.62, v - 0.06, 0.07), disc(x + 0.24, v - 0.13, 0.075), disc(x - 0.3, v - 0.14, 0.075), disc(x - 0.52, v + 0.03, 0.09)) < 0) return 'red'; });
const rmfrim = face({ white: '#f2ece6' }, (x, v, ax, m) => { v -= 0.12; if (m === 'eye' && disc(ax - 0.42 + (x < 0 ? -0.03 : 0.03), v - 0.09, 0.23, 0.2) > 0) return 'white'; });
const rmfnoface = face({ white: '#d4d8d6' }, (x, v, ax, m) => { v -= 0.12; if (m === 'body' && min(poly(ax, v, [0.34, 0.46, 0.54, 0.46, 0.46, 0.8]), poly(ax, v, [0.36, -0.28, 0.54, -0.28, 0.45, -0.62])) < 0) return 'white'; });

const trdlflame = face({ red: '#c42c28' }, (x, v, ax, m) => { if (m === 'beak' && (v < -0.38 + 0.5 * ax || disc(ax - 0.5, v + 0.12, 0.2, 0.07) < 0)) return 'red'; });

const striderstare = face({ ink: '#26242a', pink: '#d0607c' }, (x, v, ax, m) => {
  if (m === 'eye' && disc(ax - 0.6, v - 0.14, 0.06, 0.08) < 0) return 'pink';
  if ((m === 'eye' || m === 'slot') && stroke(ax, v, [0.4, 0.2, 0.6, 0.25, 0.82, 0.21, 0.84, 0.06], 0.032) < 0) return 'ink';
});

// Agent “the OG”: hoops round the sleeves.
const agentjokir = { paints: { hoop: '#5c4490' }, mark(x, y, z, m) { return m === 'sleeve' && sin(V(y, z) * 26 + 1.2 + x) > 0.1 ? 'hoop' : undefined; } };

// Anopthia: lilac spots down the sides and along the chin.
const ANOPTHIA_SPOTS = [[0.9, 0.3, 0.16], [0.86, -0.18, 0.17], [0.62, -0.6, 0.15], [0.96, -0.62, 0.14], [0.2, -0.86, 0.13], [0.2, 0.9, 0.14], [-0.9, 0.1, 0.15], [-0.84, -0.4, 0.14]];
const anopthiakitty = { paints: { spot: '#9c80d0' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z); for (const [a, b, r] of ANOPTHIA_SPOTS) if (hypot(x - a, v - b) < r) return 'spot'; } };

// Rings of color like the lines of a map, spreading from the nose and mouth.
const anopthiatopo = face({ red: '#ec3c20', orange: '#f88c18', yellow: '#f8dc18', green: '#1c8c50', blue: '#2c50b0' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const d = min(disc(x, v - 0.26, 0.16, 0.24), disc(x, v + 0.32, 0.32, 0.15)) + 0.05 * sin(atan2(v, x) * 5);
  return d < 0.03 ? 'red' : d < 0.12 ? 'orange' : d < 0.28 ? 'yellow' : d < 0.44 ? 'green' : d < 0.56 ? 'blue' : undefined;
});

// Two crosses where the eyes would be.
const anopthiawaifu = face({ ink: '#2c7c74' }, (x, v, ax) => (min(line(ax, v, 0.2, 0.56, 0.54, 0.36, 0.05), line(ax, v, 0.28, 0.34, 0.46, 0.6, 0.05)) < 0 ? 'ink' : undefined));

// Halvar: white flashes up the helmet, spots, and a splash or two.
const halvarkokomo = face({ white: '#f4f1ec' }, (x, v, ax, m) => (m === 'helm' && stroke(ax, v, [0.62, 0.1, 0.76, 0.34, 0.76, 0.8], 0.11) < 0 ? 'white' : undefined));
const halvartokyo = face({ mint: '#8ce0e4' }, (x, v, ax, m) => (m === 'helm' && min(disc(x + 0.72, v - 0.3, 0.14, 0.12), disc(x + 0.7, v - 0.66, 0.1, 0.09), line(x, v, 0.66, 0.5, 0.86, 0.86, 0.09)) < 0 ? 'mint' : undefined));
const halvarsiricka = face({ ink: '#2a2826' }, (x, v, ax, m) => (m === 'helm' && min(disc(x + 0.76, v - 0.82, 0.1), disc(x + 0.76, v - 0.5, 0.09), disc(x + 0.6, v - 0.24, 0.09), disc(x + 0.34, v - 0.08, 0.085), line(x, v, 0.6, 0.86, 0.84, 0.48, 0.1)) < 0 ? 'ink' : undefined));

// Pepper: a striped melon on her hat.
const peppermelon = { paints: { stripe: '#3c7c4c' }, mark(x, y, z, m) { return m === 'pet' && sin((x + 0.08) * 15 + 0.7 * sin(V(y, z) * 14)) > 0.4 ? 'stripe' : undefined; } };

// Glossa: snow run down over the brain.
const glossasnow = { paints: { snow: '#f4f1ee' }, mark(x, y, z, m) { return m === 'brain' && x < 0.12 + 0.1 * sin(y * 9) && V(y, z) > 0.82 + 0.08 * sin(x * 13) ? 'snow' : undefined; } };

// Paddle: light on the water; daisies.
const paddlepool = { paints: { light: '#f0f6f0' }, mark(x, y, z, m) {
  if ((m !== 'body' && m !== 'back' && m !== 'ring') || z > 0.36) return;
  const [u, w] = flat(x, y, z), k = 4.2, i = floor(u * k), j = floor(w * k); let a = 9, b = 9;
  for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) { const d = hypot(i + p + noise((i + p) * 5.3, (j + q) * 3.7, 1, 4) - u * k, j + q + noise((i + p) * 3.3, (j + q) * 6.1, 2, 4) - w * k); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
  return b - a < 0.17 ? 'light' : undefined;
} };
const PADDLE_DAISIES = [[-0.72, 0.18], [-0.24, 0.3], [0.34, 0.16], [0.86, 0.34], [4.32, 0.36], [4.78, 0.16], [5.2, 0.4], [5.66, 0.2]];
const paddledaisy = { paints: { petal: '#f6f3ee', heart: '#f0b01c' }, mark(x, y, z, m) {
  if ((m !== 'body' && m !== 'back' && m !== 'ring') || z > 0.43) return;
  const [u, w0] = flat(x, y, z), w = w0 < -2 ? w0 + 9 : w0;
  for (const [a, b] of PADDLE_DAISIES) { const p = u - a, q = w - b, d = hypot(p, q); if (d < 0.06) return 'heart'; if (d < 0.165 + 0.05 * cos(atan2(q, p) * 6)) return 'petal'; }
} };

// Carapace: blood round the teeth; stripes on the jaw.
const carapacejauz = face({ blood: '#e02424' }, (x, v, ax, m) => (m === 'body' && v > -0.42 + 0.14 * sin(ax * 21) && v < 0.3 && ax < 0.98 ? 'blood' : m === 'tooth' && v > -0.24 ? 'blood' : undefined));
const carapacestripe = face({ band: '#3c4c70' }, (x, v, ax, m) => (m === 'body' && v < -0.36 && sin(v * 21 + 2 * ax) > 0.5 && ax > 0.24 + 0.1 * sin(v * 9) ? 'band' : undefined));

// Sleeping Beastie: blue dots all over its hide.
const BEASTIE_DOTS = [[-0.86, 0.3], [-0.3, 0.86], [0.1, 0.72], [0.36, 0.9], [-0.18, 0.5], [0.24, 0.4], [-0.44, 0.08], [0.5, 0.12], [0.86, 0.2], [0.02, 0.02], [-0.72, -0.4], [0.76, -0.44], [-0.8, 0.02]];
const beastiedots = face({ dot: '#2c8cc8' }, (x, v, ax, m) => { if (m !== 'body') return; for (const [a, b] of BEASTIE_DOTS) if (hypot(x - a, v - b) < 0.062) return 'dot'; });

// --- PrimeCaps: Al Bumen: Sunny Side, painted on the slope below the window
const albumenpocari = { paints: { ink: '#f0f2f8' }, mark(x, y, z, m) { return m === 'body' && y < -0.5 && (write([['POCARI', -0.66, 0.76, 0.16, 0.12, 0], ['SWEAT', -0.54, 0.44, 0.16, 0.12, 0]])(x, z) || line(x, z, -0.55, 0.2, 0.55, 0.2, 0.035) < 0) ? 'ink' : undefined; } };
const albumencharles = { paints: { ink: '#1c1a1c', red: '#fa4440' }, mark(x, y, z, m) { if (m !== 'body') return undefined; if (z < 0.34 || (x > 0.7 && y < 0.3)) return 'red'; return (y < -0.5 && abs(x) < 0.72 && abs(z - 0.72 - 0.05 * sin(x * 14)) < 0.035) || (abs(x) > 0.68 && y > -0.7 && abs(z - 0.72 - 0.05 * sin(y * 14)) < 0.04) ? 'ink' : undefined; } };
const albumenscript = [[-0.76, 0.1, -0.64, 0.44, -0.55, 0.16, -0.43, 0.46, -0.37, 0.14, -0.25, 0.3, -0.19, 0.14, -0.09, 0.28], [-0.02, 0.14, 0.04, 0.54], [0.13, 0.14, 0.2, 0.56], [0.15, 0.15, 0.3, 0.18, 0.3, 0.32, 0.42, 0.16, 0.52, 0.33, 0.6, 0.18, 0.75, 0.36]];
const albumenpack = { paints: { red: '#b01c24', ink: '#1a181a' }, mark(x, y, z, m) { if (m !== 'body') return undefined; if (y < -0.5 && albumenscript.some((l) => stroke(x, z, l, 0.03) < 0)) return 'ink'; const a = y < -0.5 && abs(x) < 0.92 ? abs(x) : abs(y); return z > 0.98 - 0.6 * a * a ? 'red' : undefined; } };

// --- Booper-Omniclectic: Cosmonaut v3, what is behind the visor
const cosmonautcat = face({ fur: '#17171c', eye: '#a4ec34', white: '#f0f0ec', star: '#8cc8f8' }, (x, v, ax, m) => {
  if (m !== 'visor') return undefined;
  if (disc(ax - 0.22, v - 0.2, 0.05) < 0) return 'fur';
  if (disc(ax - 0.22, v - 0.2, 0.145) < 0) return 'eye';
  return min(disc(x, v - 0.08, 0.46, 0.34), poly(ax, v, [0.1, 0.36, 0.44, 0.2, 0.42, 0.74])) < 0 ? 'fur' : undefined;
}, 0.3);
const cosmonautskelly = face({ bone: '#c4bcc0', ink: '#1a171a' }, (x, v, ax, m) => {
  if (m !== 'visor') return undefined;
  if (min(disc(ax - 0.17, v - 0.34, 0.085, 0.115), poly(ax, v, [-0.05, 0.25, 0.02, 0.25, 0.1, 0.1, -0.05, 0.1])) < 0 || (v < 0.0 && v > -0.16 && (abs(v + 0.05) < 0.018 || abs(ax - 0.09) < 0.016 || ax < 0.012))) return 'ink';
  return min(disc(x, v - 0.37, 0.46, 0.37), rect(x, v - 0.0, 0.27, 0.19, 0.06)) < 0 ? 'bone' : undefined;
}, 0.3);
const cosmonautstars = face({ eye: '#64b4e0', white: '#f6f4ee' }, (x, v, ax, m) => {
  if (m !== 'visor') return undefined;
  const a = ax - 0.27, b = v - 0.36, s = (abs(a) + 0.02) * (abs(b) + 0.012);
  if (rect(a, b, 0.16, 0.26, 0.15) > 0) return undefined;
  return s < 0.0052 && abs(b) < 0.2 ? 'white' : 'eye';
}, 0.3);

// Paint run down the veins from the vessels.
const heartRuns = [
  [0.02, 0.66, -0.05, 0.32, 0.07, 0.0, 0.0, -0.2], [-0.05, 0.32, -0.27, 0.12, -0.33, -0.16, -0.3, -0.3], [-0.27, 0.12, -0.47, 0.0], [0.07, 0.0, 0.25, -0.2],
  [0.14, 0.62, 0.32, 0.34, 0.45, 0.06, 0.43, -0.12], [0.32, 0.34, 0.24, 0.1], [0.45, 0.06, 0.58, -0.08], [-0.2, 0.62, -0.4, 0.36, -0.54, 0.12],
];
const heartDrip = (c) => ({ paints: { drip: c }, mark(x, y, z, m) {
  const p = (y + 0.3) * 0.6 + (z - 0.9) * 0.8, q = (z - 0.9) * 0.6 - (y + 0.3) * 0.8, X = (x - 0.02 + 0.08 * p) * 0.875;
  if ((m === 'heart' || m === 'vein') && (p > 0.62 || (q > 0 && heartRuns.some((r) => stroke(X, p + 0.12, r, 0.045 + 0.05 * max(0, p)) < 0)))) return 'drip';
} });
const heartpink = heartDrip('#ee4c8c'), heartoil = heartDrip('#20223a');

/** Small round dots, one in most cells of a loose grid. */
const giftDots = (u, w, k, r, seed) => { const i = floor(u * k), j = floor(w * k), a = noise(i * 5.7, j * 3.9, 1, seed), b = noise(i * 3.1, j * 7.3, 2, seed); return a > 0.3 && hypot(u - (i + 0.25 + 0.5 * b) / k, w - (j + 0.25 + 0.5 * a) / k) < r; };
const giftsnow = { paints: { dot: '#f2f0ec' }, mark(x, y, z, m) { return m === 'body' && giftDots(...flat(x, y, z), 4.6, 0.05, 5) ? 'dot' : undefined; } };
const giftmint = { paints: { dot: '#eef6f8', stripe: '#b4e8e4' }, mark(x, y, z, m) {
  if (m === 'body') return giftDots(...flat(x, y, z), 3, 0.06, 9) ? 'dot' : undefined;
  if (m === 'ribbon') { const a = z > 1.06 ? hypot(x - 0.1, y - 0.04) * 5 : (abs(x - 0.1) < 0.16 ? y - z : x - z) * 3.6; return a - floor(a) < 0.42 ? 'stripe' : undefined; }
} };
const giftstripes = { paints: { red: '#d02434' }, mark(x, y, z, m) { const a = (x + y * 0.9 + (z - 1) * 0.8) * 1.9 + 0.2; return m === 'body' && a - floor(a) < 0.5 ? 'red' : undefined; } };

const cheeseypalm = { paints: { blush: '#ee8a24', warm: '#f4a828' }, mark(x, y, z, m) { const v = (y + 0.86) * 0.682 + (z - 0.55) * 0.731, d = disc(x + 0.04, v - 0.56, 0.3, 0.2); return m === 'hand' ? (d < 0 ? 'blush' : d < 0.08 ? 'warm' : undefined) : undefined; } };

const spooktears = { paints: { blood: '#8c1c44' }, mark(x, y, z, m) { const ax = abs(x), w = 0.14 * noise(x * 9, y * 3, 1, 4); return z > 0.5 && m !== 'eye' && (abs(hypot(ax - 0.26, y - 0.32) - 0.2) < 0.05 && y < 0.34 || rect(ax - 0.3, y + 0.14, 0.05 + w * 0.6, 0.34 + w, 0.05) < 0) ? 'blood' : undefined; } };

const avokiwi = { paints: { core: '#a8c468', seed: '#26301c' }, mark(x, y, z, m) { if (m !== 'flesh') return; const Y = y + 0.1, r = hypot(x, Y * 0.86), a = atan2(x, Y), i = round(a * 3.4) / 3.4; for (const [R, o] of [[0.5, 0], [0.57, 0.5]]) { const b = (round(a * 3.4 - o) + o) / 3.4; if (hypot(r * sin(a - b), r * cos(a - b) - R) < 0.027) return 'seed'; } return r < 0.44 ? 'core' : undefined; } };
const avoorange = { paints: { pulp: '#f0842c' }, mark(x, y, z, m) { if (m !== 'flesh') return; const Y = y + 0.1, a = atan2(x, Y) / (2 * PI) * 8, r = hypot(x, Y), d = rect(x * (1 + 0.14 * y), y - 0.02, 0.6, 0.78, 0.47); return d < -0.07 && abs(a - round(a)) * r * 0.785 > 0.035 && r > 0.3 ? 'pulp' : undefined; } };
const avodragon = { paints: { seed: '#34343c' }, mark(x, y, z, m) { return (m === 'flesh' || (m === 'pit' && y > 0.06)) && giftDots(x + 0.3 * y, y - 0.2 * x, 5.2, 0.032, 4) ? 'seed' : undefined; } };

const capturednails = { paints: { blue: '#38a4e8' }, mark(x, y, z, m) { return m === 'nail' && (x < -0.27 || (x > 0.05 && y < 0.1)) ? 'blue' : undefined; } };

// Warbl: whatever is painted on the forehead.
const warblstar = face({ ink: '#1c1b20' }, (x, v, ax, m) => { const p = abs(x), q = abs(v - 0.66); if (m === 'face' && v > 0.4 && p ** 0.62 + q ** 0.62 < 0.4) return 'ink'; });
const warbldots = face({ dot: '#7a2c50' }, (x, v, ax, m) => { if (m === 'face' && hypot(ax - 0.1, abs(v - 0.68) - 0.08) < 0.045) return 'dot'; });
const warblnoface = face({ mauve: '#9a78c8' }, (x, v, ax, m) => { if (m !== 'face') return; if (disc(ax - 0.4 - 0.1 * (v - 0.7), v - 0.7, 0.1, 0.16) < 0 || disc(ax - 0.4, v - 0.09, 0.09, 0.06) < 0) return 'mauve'; });
const warblbrows = face({ shade: '#3c5a5c' }, (x, v, ax, m) => { if (m === 'face' && line(ax, v, 0.32, 0.62, 0.22, 0.82, 0.085) < 0) return 'shade'; });
const warblcarnage = { paints: { ink: '#1d1a1e', string: '#a82420' }, mark(x, y, z, m) { if (m === 'mouth') return sin(x * 26) > 0.55 ? 'string' : undefined; if (m !== 'face') return; const v = V(y, z); if (v < 0.2) { if (v > -0.72 || abs(x) < 0.5) return 'ink'; return; } if (cos(atan2(x, v - 0.05) * 8 + 2 * noise(x * 3, v * 3, 1, 6) - 1) > -0.15 || v < 0.4) return 'ink'; } };

// Rat King: black specks on the key, or rats with white patches.
const ratkingdapple = { paints: { snow: '#eceaf2' }, mark(x, y, z, m) { if (m === 'rat' && noise(x * 3.4, y * 3.4, z * 3.4, 8) > 0.63) return 'snow'; } };
const ratkingdeadbeaut = { paints: { ink: '#26262a' }, mark(x, y, z, m) { if (m === 'body') return speck(['ink'], 4, 0.4, 11)(x, y, z); } };

// Zombie Kitty: bone showing through the wound, green spots on the brow.
const zombiekittygore = face({ bone: '#ecd8bc', spot: '#5c8a4c' }, (x, v, ax, m) => {
  if (m === 'rim' && x < 0.26 && v > 0.42) return 'bone';
  if (m === 'body' && x < 0.1 && x > -0.6 && v > 0.46 && v < 0.84 && noise(floor(x * 9), floor(v * 9), 1, 5) > 0.62 && hypot(x * 9 - floor(x * 9) - 0.5, v * 9 - floor(v * 9) - 0.5) < 0.36) return 'spot';
});

// Pandaboo: rouge, and odd colors on the hood.
const pandaboohandarbeit = { paints: { rouge: '#c49ae0', violet: '#6a3a9c', orange: '#ec5c20' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'face' && hypot(abs(x) - 0.36, v + 0.4) < 0.1) return 'rouge'; if (m === 'patch' && x > 0) return 'violet'; if (m === 'ear' && x < 0) return 'orange'; } };
const pandabooblush = face({ rouge: '#d83c58' }, (x, v, ax, m) => { if (m === 'face' && disc(ax - 0.36, v + 0.36, 0.085, 0.06) < 0) return 'rouge'; });

// Mona Lucy: the view behind her, and striped sleeves.
const monalucyland = { paints: { dusk: '#3c7890', soil: '#a85c44', deep: '#6c3c34' }, mark(x, y, z, m) { if (m !== 'back') return; const w = y - 0.06 + 0.05 * sin(x * 9); return w < -0.32 ? 'deep' : w < 0.0 ? 'soil' : w < 0.24 ? 'dusk' : undefined; } };
const monalucystripes = { paints: { ink: '#1f1d21' }, mark(x, y, z, m) { if (m === 'suit' && abs(x) > 0.24 && sin((y + 0.3 * abs(x)) * 42) > 0.1) return 'ink'; } };
const monalucyclouds = { paints: { cloud: '#dce8f6' }, mark(x, y, z, m) { if (m !== 'back') return; const w = y - 0.06, i = round(w / 0.24), q = w - i * 0.24, p = x + 0.14 * (i % 2 ? 1 : -1); if (q > -0.05 && q < 0.05 * cos(p * 13) + 0.015) return 'cloud'; } };

// Lickely: clouds, the pot's dark mouth, and teeth in all colors.
const lickelyclouds = { paints: { red: '#b02830' }, mark(x, y, z, m) { if (m !== 'body') return; const [u, w] = flat(x, y, z), p = u * 1.5 + 0.35, q = w * 2.6 + 0.2, i = round(p), j = round(q), a = p - i, b = q - j; if ((i + j) % 2 === 0 && z > 0.94 && x < 0.3 && y > -0.3) return; if ((i + j) % 2 === 0 && b > -0.14 && hypot(a * 1.15, b * 1.5) < 0.36 + 0.09 * cos(a * 15)) return 'red'; } };
const lickelypot = { paints: { dark: '#2c3440', tan: '#d8b490' }, mark(x, y, z, m) { if (m !== 'body') return; if (z < 0.66) return 'tan'; if (z > 0.9 && hypot(x, y) < 0.42) return 'dark'; } };
const lickelyjester = { paints: { gold: '#ecb824', violet: '#8a5cd0', pink: '#f060a4', teal: '#1c98ac', lime: '#8cc830' }, mark(x, y, z, m) { if (m === 'tooth') return x < 0.07 ? 'gold' : x < 0.16 ? 'violet' : x < 0.265 ? 'pink' : x < 0.375 ? 'teal' : 'lime'; } };

// the golden boy: two pink spots.
const goldenboyblush = face({ rouge: '#ec6070' }, (x, v, ax, m) => { if (m === 'body' && hypot(ax - 0.62, v + 0.32) < 0.085) return 'rouge'; });

// Manic Jack: the puppet's curled cheeks, and two letters on the left side.
const manicjackswirl = { paints: { red: '#dc3440', ink: '#1c1a1e' }, mark(x, y, z, m) { if (m !== 'body') return; if (z < 0.86 + 0.2 * y) return 'ink'; const p = abs(x) - 0.56, q = y - 0.0, r = hypot(p, q); if (r < 0.125 && r > 0.075 && !(p < 0 && q < 0)) return 'red'; if (r < 0.035) return 'red'; } };

const manicjackletters = write([['M', -0.42, 0.52, 0.34, 0.2, 0.0], ['G', 0.06, 0.34, 0.3, 0.17, 0.0]]);
const manicjackinitials = { paints: { ink: '#1b1a1e' }, mark(x, y, z, m) { if (m === 'body' && x < -0.72 && z < 0.9 && manicjackletters(-y, z)) return 'ink'; } };

// Grom: a mouth, or a blush of shyness and a belt.
const gromreaper = face({ ink: '#1b1a1e' }, (x, v, ax, m) => { if (m === 'face' && v < -0.1 && v > -0.36 && ax < 0.17 * (v + 0.38) / 0.24 && v < -0.16 + 0.3 * ax) return 'ink'; });
const gromshy = { paints: { ink: '#1b1a1e', belt: '#4a1c20', gold: '#d8b430' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'face' && disc(x, v + 0.24, 0.07, 0.045) < 0 && N(y, z) > 0) return 'ink'; if (m === 'body' && y < -0.6 && z < 0.5) { if (disc(x, z - 0.3, 0.14, 0.1) < 0) return 'gold'; if (abs(z - 0.3 + 0.14 * x * x) < 0.07) return 'belt'; } } };

const hootabsinthe = { paints: { moss: '#8cb42c' }, mark(x, y, z, m) { return m !== 'eye' && noise(x * 5, y * 5, z * 5, 4) * 0.6 + 0.75 - z > (m === 'claw' ? 0.5 : 0.4) ? 'moss' : undefined; } };

const dragonpharaoh = face({ gold: '#e8c43c', ink: '#26242a' }, (x, v, ax, m) => {
  if (m !== 'eye' && m !== 'pupil' && m !== 'lash' && m !== 'streak') return undefined;
  const p = x * 0.93 + v * 0.367, q = v * 0.93 - x * 0.367, r = hypot(p, q);
  if (r < 0.06) return 'ink';
  if (r < 0.12) return 'gold';
  if (r < 0.165) return 'ink';
  return min(disc(p, q, 0.28, 0.25), line(p, q, -0.45, -0.08, 0, 0.02, 0.09), line(p, q, 0.44, 0.1, 0, 0, 0.09)) < 0 && abs(q - 0.12 * p) > 0.02 ? 'gold' : undefined;
});

const astirdblood = face({ blood: '#d8344c' }, (x, v, ax, m) => {
  if (m === 'tooth' || m === 'eye' || m === 'nose' || m === 'horn') return undefined;
  const e = 0.03 * sin(v * 40) + 0.02 * sin(x * 50);
  if (m === 'ear') return noise(x * 6, v * 6, 1, 5) > 0.6 ? 'blood' : undefined;
  return line(ax, v, 0.19, 0.02, 0.24, -0.4, 0.085 + e) < 0 ? 'blood' : undefined;
}, -0.5);

const astirdgreen = face({ black: '#2c281e', green: '#4ca03c' }, (x, v, ax, m) => {
  if (m === 'eye') return hypot(x, v - 0.48) < 0.09 + 0.04 * sin(atan2(v - 0.48, x) * 5) ? 'green' : undefined;
  if (m !== 'body') return undefined;
  const e = 0.04 * sin(x * 22) + 0.03 * sin(v * 31);
  return min(disc(x, v - 0.6, 0.42, 0.36), line(ax, v, 0.3, 0.42, 1.05, 0.0, 0.12)) < e ? 'black' : undefined;
}, -0.5);

const coquistripe = { paints: { stripe: '#c8d45c' }, mark(x, y, z, m) { if (m !== 'frog' || z < 1.3) return undefined; const e = 0.02 * sin(y * 16); return min(line(x, y, 0.02, -0.4, 0.1, 0.5, 0.045), line(x, y, -0.2, -0.16, -0.12, 0.5, 0.04), line(x, y, 0.24, -0.1, 0.28, 0.4, 0.035)) < e ? 'stripe' : undefined; } };

const coquiink = { paints: { ink: '#2c2018', fog: '#f4c860' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'top') return undefined;
  const [u, w] = flat(x, y, z);
  if (z > 0.95) return hypot(x, y) < 0.62 && noise(x * 5, y * 5, 1, 8) > 0.42 ? 'ink' : undefined;
  const a = abs(x) > abs(y) ? y : x, h = noise(floor((a + 2) * 4.2), abs(x) > abs(y) ? 3 : 1, 2, 6), s = abs(((a + 2) * 4.2) % 1 - 0.5 + 0.14 * sin(z * 9 + h * 9));
  return h > 0.42 && z > 1.0 - h * 0.95 && s < 0.17 + 0.1 * z * h || z > 0.92 - 0.1 * h ? 'ink' : undefined;
} };

const coquispots = { paints: { spot: '#f1ecec' }, mark(x, y, z, m) {
  if (m !== 'body') return undefined;
  const u = abs(x) > abs(y) ? y : x, k = abs(x) > abs(y) ? 1 : -1;
  return min(disc(u + 0.5, z - 0.32, 0.12, 0.15), disc(u - 0.12, z - 0.38, 0.11, 0.14), disc(u + 0.16 * k, z - 0.74, 0.075, 0.1), disc(u - 0.56, z - 0.24, 0.08, 0.1), disc(u - 0.42, z - 0.7, 0.07, 0.09)) < 0 ? 'spot' : undefined;
} };

const coquijinro = { paints: { ink: '#1c1c24' }, mark(x, y, z, m) {
  if (m !== 'body' || y > -0.5 || abs(x) > -y) return undefined;
  const w = z - 0.46, a = x + 0.34, b = x - 0.34;
  return min(stroke(a, w, [-0.2, 0.26, 0.06, 0.26, -0.06, 0.12, -0.2, 0.0], 0.04), line(a, w, -0.06, 0.12, 0.05, 0.02, 0.04), line(a, w, 0.18, 0.3, 0.18, -0.04, 0.04), stroke(a, w, [-0.14, -0.1, -0.14, -0.26, 0.2, -0.26], 0.04),
    stroke(b, w, [-0.18, 0.26, 0.17, 0.26, 0.17, 0.12, -0.17, 0.12, -0.17, -0.02, 0.19, -0.02], 0.04), line(b, w, 0, -0.04, 0, -0.24, 0.04), line(b, w, -0.24, -0.25, 0.24, -0.25, 0.04)) < 0 ? 'ink' : undefined;
} };

const coquimask = { paints: { ink: '#2c2844' }, mark(x, y, z, m) { return m === 'frog' && abs(z - 1.44 + 0.4 * max(0, y + 0.1)) < 0.06 && abs(x) > 0.12 ? 'ink' : undefined; } };

const caffeinePupils = (x, v, p) => { for (const [a, b, r] of p) if (hypot(x - a, v - b) < r) return true; return false; };

const caffeinecookie = face({ ink: '#1c1c22', white: '#f4f2ee' }, (x, v, ax, m) => {
  if (m === 'eye') return caffeinePupils(x, v, [[-0.46, 0.31, 0.1], [0.42, 0.44, 0.1]]) ? 'ink' : undefined;
  const e = 0.02 * sin(x * 37) + 0.02 * sin(x * 61 + 1), top = -0.3 + 0.5 * ax ** 2.4;
  return ax < 0.86 && v < top + e && v > -0.72 + 0.72 * ax ** 2 + e ? 'ink' : undefined;
});

const caffeinecalcifer = face({ ink: '#1c1c22', gold: '#f0cc2c', red: '#d02c1c', amber: '#f08024' }, (x, v, ax, m) => {
  if (m === 'eye') return caffeinePupils(x, v, [[-0.46, 0.38, 0.11], [0.42, 0.44, 0.11]]) ? 'ink' : undefined;
  if (min(disc(ax - 0.26, v + 0.5, 0.2, 0.09), line(x, v, -0.2, -0.46, 0.2, -0.46, 0.07)) < 0) return 'red';
  const e = 0.05 * sin(x * 9 + 1) + 0.04 * sin(v * 11);
  if (disc(x, v + 0.42, 0.62, 0.42) < e || line(x, v, 0.05, -0.2, 0.16, 0.86, 0.17) < e) return 'gold';
  return disc(x, v + 0.1, 0.8, 0.85) < e ? 'amber' : undefined;
}, -0.1);

const caffeinetotoro = face({ ink: '#26222a', cream: '#dcd8c4' }, (x, v, ax, m) => {
  if (m === 'eye') return caffeinePupils(x, v, [[-0.47, 0.33, 0.095], [0.43, 0.4, 0.095]]) ? 'ink' : undefined;
  const b = disc(x - 0.04, v + 1.0, 0.94, 0.62);
  if (b < 0) {
    for (const [a, c] of [[-0.42, -0.62], [0.06, -0.54], [0.52, -0.6], [-0.62, -0.86], [-0.18, -0.82], [0.28, -0.8], [0.7, -0.84]]) if (min(line(x, v, a - 0.11, c - 0.05, a, c + 0.02, 0.035), line(x, v, a, c + 0.02, a + 0.11, c - 0.05, 0.035)) < 0) return 'ink';
    return 'cream';
  }
  if (min(line(x, v, -0.09, 0.34, 0.06, 0.35, 0.03), line(x, v, -0.06, 0.0, 0.07, 0.0, 0.03)) < 0) return 'ink';
  return v > 0.76 && abs((x * 3.4 + 9) % 1 - 0.5) < 0.17 && v < 0.96 || ax > 0.84 && v > -0.3 && v < 0.6 && abs((v * 3.6 + 9) % 1 - 0.5) < 0.16 ? 'ink' : undefined;
}, -0.7);

const caffeinedoraemon = face({ ink: '#1c1c22', white: '#eceae6', red: '#c02028', dark: '#5c1418' }, (x, v, ax, m) => {
  if (m === 'eye') return caffeinePupils(x, v, [[-0.37, 0.29, 0.1], [0.39, 0.27, 0.1]]) ? 'ink' : undefined;
  const nose = rect(x, v - 0.14, 0.13, 0.15, 0.06);
  if (nose < -0.02) return 'red';
  if (nose < 0.015 || line(x, v, 0, 0, 0, -0.2, 0.02) < 0) return 'ink';
  const mouth = max(v + 0.28, disc(x, v + 0.26, 0.7, 0.5));
  if (mouth < -0.03) return disc(x, v + 0.78, 0.36, 0.17) < 0 ? 'red' : 'dark';
  if (mouth < 0.01) return 'ink';
  for (const s of [-0.12, 0, 0.12]) if (line(ax, v, 0.68, s * 0.8 - 0.06, 0.96, s * 1.5 - 0.02, 0.018) < 0) return 'ink';
  const h = v - 0.3 + 0.5 * max(0, ax - 0.5) ** 2;
  return h < -0.02 ? 'white' : h < 0.02 ? 'ink' : undefined;
}, -0.7);

const slugbee = face({ ink: '#3a363a', gold: '#e8c81c' }, (x, v, ax, m, a, b, z) => {
  if (m === 'foot') return z > 0.2 && z < 0.32 ? 'gold' : undefined;
  if (m === 'eye') return undefined;
  const w = v + 0.12 * x * x;
  return w > 0.74 || w < 0.12 && w > -0.22 ? 'ink' : undefined;
}, -9);

const slugdepth = { paints: { lime: '#a4e46c', sky: '#48b0ec', night: '#3c2c88' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z);
  if (m !== 'body' && m !== 'ear') return undefined;
  if (n > 0 && hypot(x, v - 0.62) < 0.085) return 'sky';
  if (abs(x) > 0.66 && n < 0.3) for (const [a, b] of [[-0.3, 0.6], [-0.15, 0.75], [-0.1, 0.52], [0.05, 0.66], [0.15, 0.46], [-0.35, 0.4]]) if (disc(y - a, z - b, 0.045, 0.07) < 0) return 'lime';
  return undefined;
} };

const slugboy = { paints: { ink: '#2a282c' }, mark(x, y, z, m) {
  if (m !== 'body' || abs(x) < 0.66 || N(y, z) > 0.3) return undefined;
  for (const [a, b] of [[-0.3, 0.6], [-0.15, 0.75], [-0.12, 0.52], [0.04, 0.66], [0.05, 0.42], [-0.28, 0.4], [0.18, 0.54]]) if (disc(y - a, z - b, 0.05, 0.08) < 0) return 'ink';
  return undefined;
} };

const slugslime = face({ rust: '#c85c24', blue: '#2c98c4', teal: '#40b494' }, (x, v, ax, m) => {
  if (m !== 'body') return undefined;
  const e = 0.03 * sin(v * 17);
  if (min(line(ax, v, 0.46, 0.5, 0.52, 0.16, 0.075), line(ax, v, 0.56, 0.2, 0.86, -0.7, 0.03), disc(ax - 0.95, v + 0.85, 0.2, 0.14)) < e * 0.6) return 'rust';
  return v < -0.42 - 0.2 * x * x ? 'blue' : v < -0.24 - 0.2 * x * x ? 'teal' : undefined;
}, -0.6);

const monarchrainbow = { paints: { orange: '#f08c24', gold: '#f4d42c', green: '#3cb04c', blue: '#2c6cd8', violet: '#5c3cb4' }, mark(x, y, z, m) { if (m !== 'crown') return undefined; return [undefined, 'orange', 'gold', 'green', 'blue', 'violet'][floor(max(0, min(0.999, (0.44 - x) / 0.88)) * 6)]; } };

// Blood on a teddy.
const lilbosswarberry = { paints: { blood: '#d42434' }, mark(x, y, z, m) {
  if (m === 'patch') return min(disc(x - 0.42, y - 0.28, 0.1, 0.12), disc(x - 0.4, y - 0.04, 0.05, 0.05)) < 0 ? 'blood' : undefined;
  if (m !== 'body') return;
  return min(line(x, y, -0.54, -0.1, -0.56, -0.5, 0.045), line(x, y, -0.14, 0.52, -0.06, 0.3, 0.06), line(x, y, -0.44, 0.52, -0.4, 0.38, 0.05), line(x, y, 0.62, -0.32, 0.58, -0.48, 0.05), line(x, y, 0.42, -0.62, 0.32, -0.74, 0.055), line(x, y, 0.02, -0.8, 0.14, -0.78, 0.04)) < 0 ? 'blood' : undefined;
} };

// Every plate of the shell its own color.
const ninjaturtlesplash = { paints: { purple: '#9450c8', wine: '#b0304c', blue: '#3c8cd0', green: '#54d03c' }, mark(x, y, z, m) {
  if (m === 'band') return abs(x) > 0.72 ? 'green' : undefined;
  if (m !== 'shell') return;
  const w = y - 0.02, ax = abs(x);
  if (w < -0.4 || max(ax - 0.36 + 0.4 * abs(w - 0.2), abs(w - 0.2) - 0.22) < 0) return;
  if (w < 0 && ax < 0.3) return 'green';
  return x < -0.1 ? 'purple' : w > 0.12 ? 'wine' : 'blue';
} };

// Soot round the eyes, with pink sores on it.
const gojiirradiance = face({ soot: '#1c3440', sore: '#e8b0d8' }, (x, v, ax, m) => {
  if (m === 'ridge') return noise(x * 6, v * 6, 1, 4) > 0.62 ? 'soot' : undefined;
  if (m !== 'body' || v < -0.1) return;
  if (min(disc(ax - 0.42, v - 0.14, 0.05, 0.06), disc(ax - 0.54, v - 0.18, 0.045, 0.07), disc(ax - 0.31, v - 0.1, 0.045, 0.05)) < 0) return 'sore';
  return disc(ax - 0.44, v - 0.26, 0.34, 0.26) + 0.12 * (noise(x * 7, v * 7, 2, 5) - 0.5) < 0 ? 'soot' : undefined;
});
const gojianger = face({ soot: '#2c1a20' }, (x, v, ax, m) => (m === 'body' && disc(ax - 0.44, v - 0.18, 0.24, 0.15) + 0.14 * (noise(x * 8, v * 8, 2, 7) - 0.5) < 0 ? 'soot' : undefined));

// Black tufts in white fleece.
const daisypatches = { paints: { tuft: '#2a2a2e' }, mark(x, y, z, m) {
  return m === 'body' && min(disc(x + 0.86, y + 0.16, 0.2, 0.3), disc(x - 0.3, y + 0.9, 0.15, 0.24), disc(x - 0.12, y - 0.72, 0.3, 0.16)) + 0.2 * (noise(x * 8, y * 8, z * 8, 4) - 0.5) < 0 ? 'tuft' : undefined;
} };
// Greasepaint: a line from each eye to the corner of the mouth.
const daisyclown = face({ red: '#d82440' }, (x, v, ax, m) => (m === 'face' && min(line(ax, v, 0.36, 0.2, 0.36, -0.06, 0.035), line(ax, v, 0.36, -0.06, 0.24, -0.2, 0.035), line(ax, v, 0.24, 0.72, 0.25, 0.5, 0.035)) < 0 ? 'red' : undefined));
// Gold running from the eyes.
const daisyposeidon = face({ gold: { c: '#d4a868', metal: true } }, (x, v, ax, m) => (m === 'face' && min(line(ax, v, 0.3, 0.2, 0.33, -0.12, 0.05 + 0.03 * noise(x * 14, v * 5, 1, 2)), line(ax, v, 0.2, 0.18, 0.2, 0.02, 0.02), disc(x, v - 0.62, 0.055), disc(ax - 0.1, v - 0.56, 0.026)) < 0 ? 'gold' : undefined));

// A mint dot between the eyes.
const betchibindi = face({ mint: '#5cc8a4' }, (x, v, ax, m) => (disc(x + 0.06, v - 0.42, 0.14) < 0 ? 'mint' : undefined));
// Dipped in chocolate from above; gold seeds on the strawberry below.
const betchichocolate = { paints: { choc: '#4c2432', seed: '#dca878' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'neck') return;
  if (v > -0.02 - 0.16 * sin(x * 8 + 0.6) - 0.1 * noise(x * 4, 1, 1, 3)) return abs(x) > 0.86 || z < 0.45 ? undefined : 'choc';
  const [u, w] = N(y, z) > 0.2 ? [x, v] : flat(x, y, z), j = floor(w * 4.4), p = u * 4.4 + (j & 1) * 0.5;
  return disc(p - round(p), w * 4.4 - j - 0.5, 0.17, 0.28) < 0 ? 'seed' : undefined;
} };
// Strawberries.
const betchiberries = { paints: { berry: '#e8304c', leaf: '#6c6038', seed: '#7c1c30' }, mark(x, y, z) {
  const v = V(y, z), n = N(y, z), p = n > 0.15 ? [x, v] : x > 0 ? [y + 4, z] : [x, z - 5];
  for (const [a, b, t] of [[-0.1, 0.5, 0.3], [0.66, 0.74, -0.4], [0.36, -0.64, 0.3], [-0.64, -0.38, -0.2], [4.1, 0.55, 0.2], [-0.4, -4.7, 0.2]]) {
    const q = (p[0] - a) * cos(t) + (p[1] - b) * sin(t), w = (p[1] - b) * cos(t) - (p[0] - a) * sin(t);
    if (hypot(q, w) > 0.3) continue;
    if (max(abs(q) - 0.13, abs(w - 0.11 - 0.05 * cos(q * 40)) - 0.045) < 0 || line(q, w, 0, 0.1, 0.05, 0.22, 0.02) < 0) return 'leaf';
    if (max(abs(q) - 0.17 * min(1, max(0, (w + 0.28) * 5)), w - 0.12, -0.23 - w) < 0) return hypot((q * 13 + round(w * 13) * 0.5) - round(q * 13 + round(w * 13) * 0.5), w * 13 - round(w * 13)) < 0.26 ? 'seed' : 'berry';
  }
} };
// Half flayed.
const betchiflesh = { paints: { flesh: { c: ['#f47c8c', '#e84c64', '#f8b4bc'], mix: 'marble' } }, mark(x, y, z) {
  const v = V(y, z);
  return x < 0.02 + 0.1 * sin(v * 5) - 0.24 * min(1, max(0, -0.6 - v * 2)) ? 'flesh' : undefined;
} };

// Six bands of paint from the helm down to the chin.
const gravelknightpride = { paints: { red: '#e8242c', orange: '#f88c20', yellow: '#f4d42c', green: '#30c438' }, mark(x, y, z, m) {
  const v = V(y, z) + 0.12 * (noise(x * 5, z * 5, y * 5, 3) - 0.5);
  if (m === 'hole') return v > 0.55 ? 'orange' : 'red';
  if (m === 'gum') return 'green';
  return v > 0.62 ? 'red' : v > 0.42 ? 'orange' : v > 0.22 ? 'yellow' : v > -0.36 ? 'green' : undefined;
} };

// Cream spots in clusters.
const pumpskullspots = face({ cream: '#f0d8b8' }, (x, v, ax, m) => (m === 'body' && min(disc(x + 0.3, v - 0.74, 0.05, 0.07), disc(x + 0.14, v - 0.68, 0.06, 0.05), disc(x + 0.24, v - 0.58, 0.05), disc(x + 0.04, v - 0.56, 0.045), disc(x + 0.42, v + 0.62, 0.05, 0.06), disc(x + 0.28, v + 0.7, 0.045), disc(x + 0.4, v + 0.8, 0.04)) < 0 ? 'cream' : undefined));

export const ART14 = {
  novuznoface, novuzpumpkin, novuzwitch, novuzanalog, novuzmictlan, kill4joker, goonbagsickelodeon, goonbagflesh, vorrhzion,
  vorrharqbust, chucksplarika, chuckzion, fvccboibolt, fvccboibolts, fvccboiheart, fvccboichin, fvccboislime, trashpandalow,
  trashpandashag, trashpandabrow, trashpandaclean, trashpandacorgi, trashpandapupil, qoalashiner, bubblues, visceraskin,
  visceraspots, shenrongstars, heroldmarshmallow, heroldnoface, herolddracula, heroldjade, heroldnavi, rickocarbon, rickobushido,
  rickomictlan, rickosweeties, rickowinter, caprudajoker, leoniscandi, leoniawaken, leonibetheone, ssdmgkiwi, ssdmgdistinguished,
  ssdmgrem, ssdmgrin, ssdmggrid, drakesamurai, drakekami, drakevenom, draketaro, drakelunar, vandalspiral, vandalpink, kobutsutaro,
  kobutsuevil, kobutsufloat, janus15cross, janus15star, janus15blood: janus15bloodart, lilith2kirsche, lilith2tears, lilith2kohl,
  franksmile, frankgoatee, rmfdots, rmfrim, rmfnoface, trdlflame, striderstare, agentjokir, anopthiakitty, anopthiatopo,
  anopthiawaifu, halvarkokomo, halvartokyo, halvarsiricka, peppermelon, glossasnow, paddlepool, paddledaisy, carapacejauz,
  carapacestripe, beastiedots, albumenpocari, albumencharles, albumenpack, cosmonautcat, cosmonautskelly, cosmonautstars, heartpink,
  heartoil, giftsnow, giftmint, giftstripes, capturednails, cheeseypalm, spooktears, avokiwi, avoorange, avodragon, warblstar,
  warbldots, warblnoface, warblbrows, warblcarnage, ratkingdapple, ratkingdeadbeaut, zombiekittygore, pandaboohandarbeit,
  pandabooblush, monalucyland, monalucystripes, monalucyclouds, lickelyclouds, lickelypot, lickelyjester, goldenboyblush,
  manicjackswirl, manicjackinitials, gromreaper, gromshy, hootabsinthe, dragonpharaoh, astirdblood, astirdgreen, coquistripe,
  coquiink, coquispots, coquijinro, coquimask, caffeinecookie, caffeinecalcifer, caffeinetotoro, caffeinedoraemon, slugbee,
  slugdepth, slugboy, slugslime, monarchrainbow, lilbosswarberry, ninjaturtlesplash, gojiirradiance, gojianger, daisypatches,
  daisyclown, daisyposeidon, betchibindi, betchichocolate, betchiberries, betchiflesh, gravelknightpride, pumpskullspots,
};
