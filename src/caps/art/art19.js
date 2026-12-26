// Painted artwork for the sculpts in models36.js and models37.js. Same format as art.js,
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

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// Space Whale, SplashX: orange splashes sunk into the fingers.
const spacewhalesplash = { paints: { splash: '#f4a02c' }, mark(x, y, z, m) { return m === 'finger' && noise(x * 5.5, y * 5.5, z * 5.5, 3) > 0.67 ? 'splash' : undefined; } };

// The Zaza, Arcade Floor: every topping in its own neon color.
const zazaNeon = [[-0.36, -0.4, 'pink'], [-0.46, 0.42, 'violet'], [-0.12, 0.17, 'green'], [0.24, -0.16, 'yellow'], [0.47, 0.22, 'pink'], [-0.52, 0.02, 'blue'], [0.12, -0.5, 'violet'], [0.17, 0.47, 'yellow']];
const zazaarcade = { paints: { pink: '#f43c6c', violet: '#b44cc8', green: '#5ce428', yellow: '#f0d82c', blue: '#2c74e0' }, mark(x, y, z, m) {
  if (m !== 'sausage' && m !== 'mushroom') return;
  let best = 9, c; for (const [a, b, k] of zazaNeon) { const d = hypot(x - a, y - b); if (d < best) { best = d; c = k; } }
  return c;
} };

// Karkinos: Hulk's brows, painted brains and a splash of frost.
const karkinosbrows = face({ ink: '#26252a' }, (x, v, ax, m) => (m === 'head' && line(ax, v, 0.13, -0.02, 0.44, 0.1, 0.045) < 0 ? 'ink' : undefined));
const karkinosparty = { paints: { gold: '#d89030', rose: '#cc3c78', teal: '#1cb4ac', violet: '#7438b0' }, mark(x, y, z, m) { if (m !== 'brain') return; const t = x + 0.35 * noise(x * 3, y * 3, 1, 4) - 0.6 * (y - 0.4); return t < -0.35 ? 'gold' : t < -0.05 ? 'rose' : t < 0.38 ? 'teal' : 'violet'; } };
const karkinosbrigid = { paints: { sky: '#64b0dc', pink: '#f0889c', violet: '#8c60c8' }, mark(x, y, z, m) { if (m !== 'brain') return; return x < -0.42 + 0.1 * sin(y * 9) ? 'sky' : x < 0 ? 'pink' : x > 0.5 && y < 0.1 ? 'pink' : 'violet'; } };
const karkinosfrost = face({ snow: '#eef2f4' }, (x, v, ax, m) => (m === 'head' && min(stroke(x, v, [-0.26, 0.3, -0.22, 0.02, -0.08, -0.08], 0.085), disc(x + 0.36, v - 0.02, 0.12, 0.06), disc(x - 0.04, v - 0.12, 0.13, 0.05)) < 0 ? 'snow' : undefined));

// Care Bare v2: a pink forehead, a gilded one.
const carebareneon = face({ pink: '#fc44ac' }, (x, v, ax, m) => (m === 'bear' && v > 0.62 + 0.06 * sin(x * 7) ? 'pink' : undefined), -0.3);
const carebaremilk = face({ gold: { c: '#b89038', metal: true } }, (x, v, ax, m) => (m !== 'nose' && m !== 'eye' && v > 0.42 - 0.3 * ax * ax ? 'gold' : undefined), -0.5);

// C.Y.O Keycaps, Blanks: pictures cast into the top.
const cyotaro = { paints: { sun: '#fcd81c', sea: '#74c4b8', sky: '#d8d0ec' }, mark(x, y, z) { if (z < 0.82) return; const k = y - 0.14 * cos(x * 3.2) - 0.03 * sin(x * 6); return k < -0.04 ? 'sun' : k < 0.2 ? 'sea' : 'sky'; } };
const cyoSpots = [[-0.28, 0.3, 0.1, 'red'], [0.36, 0.34, 0.15, 'red'], [-0.44, -0.12, 0.13, 'red'], [0.02, 0.04, 0.075, 'red'], [0.24, -0.36, 0.13, 'red'], [-0.14, -0.22, 0.1, 'tan'], [-0.32, 0.12, 0.06, 'tan'], [0.08, 0.44, 0.065, 'tan'], [0.3, -0.08, 0.07, 'tan']];
const cyoGrit = speck(['ink', 'ash', 'ink'], 6, 0.12, 7);
const cyoqod = { paints: { red: '#d42844', tan: '#e4bc88', ink: '#4c5058', ash: '#8c949c' }, mark(x, y, z, m) { if (z > 0.86) for (const [a, b, r, c] of cyoSpots) if (disc(x - a, y - b, r, r) < 0) return c; return cyoGrit(x, y, z, m); } };
const cyodots = { paints: { pink: '#e4a0b0', teal: '#5cbc9c' }, mark(x, y, z) { if (z < 0.85) return; return disc(x, y - 0.32, 0.2) < 0 ? 'pink' : disc(x, y + 0.24, 0.24) < 0 ? 'teal' : undefined; } };
const cyobaloo = { paints: { white: '#f0f2f0', teal: '#84ccc4' }, mark(x, y, z) {
  if (y > 0.2 || (z < 0.85 && -y < abs(x))) return;
  const w = (z > 0.85 ? y + 0.72 : z - 0.88) - 0.3 * x * x - 0.02;
  return w > 0.36 || w < -0.32 ? undefined : w > 0.24 || w < -0.18 ? 'white' : 'teal';
} };
const cyohydro = { paints: { white: '#f4f6f4', deep: '#148c84' }, mark(x, y, z) {
  const side = abs(x) > abs(y), u = side ? y : x, k = noise((side ? y + 5 : x) * 2.2, z * 3.4, 3, 5);
  if (z > 0.84 - 0.18 * k) return z > 0.9 && disc(x + 0.52, y - 0.5, 0.16, 0.1) < 0 ? 'deep' : 'white';
  if (stroke(u, z, side ? [-0.7, 0.5, -0.4, 0.6, 0, 0.56, 0.3, 0.4, 0.7, 0.44] : [-0.6, 0.36, -0.3, 0.24, 0.02, 0.26, 0.18, 0.42, 0.2, 0.6], 0.035 + 0.05 * k) < 0) return 'white';
  return k < 0.36 ? 'deep' : undefined;
} };

// --- Just Another Keymaker: MX Blanks ---------------------------------------------------------------
// Inlays that go right through the top: small grins, and the spots of the maker's toadstools.

const mxInlay = (ink, draw) => ({ paints: { ink }, mark(x, y, z) { return z > 0.8 && draw(x, y - 0.04, abs(x)) < 0 ? 'ink' : undefined; } });

const mxsmirk = mxInlay('#1e1a1c', (x, w, ax) => min(disc(ax - 0.19, w - 0.22, 0.09, 0.085), stroke(ax, w, [0, -0.24, 0.1, -0.22, 0.18, -0.14], 0.08)));

const mxgrin = mxInlay('#3a2018', (x, w, ax) => min(disc(ax - 0.2, w - 0.27, 0.12, 0.13), stroke(ax, w, [0, -0.3, 0.16, -0.26, 0.33, -0.08], 0.095)));

const mxpatch = mxInlay('#1c1618', (x, w) => min(disc(x + 0.24, w - 0.34, 0.14, 0.13), disc(x - 0.26, w - 0.32, 0.17, 0.15), disc(x + 0.28, w + 0.06, 0.1), disc(x - 0.08, w - 0.02, 0.055), disc(x - 0.42, w + 0.12, 0.1, 0.08), disc(x - 0.07, w + 0.34, 0.085)));

const mxdepths = mxInlay('#5c8486', (x, w) => min(disc(x + 0.12, w - 0.34, 0.2, 0.17), disc(x - 0.32, w + 0.04, 0.18, 0.15), disc(x + 0.24, w + 0.3, 0.16, 0.14)));

// Only the top of this one is packed with silver glitter.
const mxdewy = { paints: { side: { c: '#4c2a84', flake: '#c890e4', density: 0.28 } }, mark(x, y, z) { return z < 0.84 ? 'side' : undefined; } };

// --- Just Another Keymaker: Magic Fungkeys ------------------------------------------------------------
// One colorway has a few big, ragged blots instead of spots.

const fungkeyblots = { paints: { blot: '#2a241c', plain: '#f47c14' }, mark(x, y, z) {
  const u = x + 0.1 * noise(x * 5, y * 5, z * 5, 3), w = y + 0.1 * noise(x * 5, y * 5, z * 5, 8);
  return min(disc(u + 0.02, w - 0.06, 0.27, 0.22), disc(u - 0.2, w + 0.28, 0.18, 0.24), disc(u + 0.36, w + 0.1, 0.2, 0.17), disc(u - 0.72, w - 0.3, 0.2, 0.24), disc(u - 0.6, w + 0.62, 0.16, 0.18), disc(u + 0.72, w + 0.4, 0.16, 0.2), disc(u + 0.62, w - 0.62, 0.22, 0.18), disc(u + 0.12, w + 0.88, 0.2, 0.13), disc(u - 0.22, w - 0.72, 0.18, 0.15)) < 0 ? 'blot' : 'plain';
} };

// --- Monstera Keycaps: Mortimer ------------------------------------------------------------------------

const mortSlit = (ax, v) => disc(ax - 0.36, v - 0.36, 0.055, 0.14);

const mortimerhaku = face({ claw: '#d0a050' }, (x, v, ax, m) => (m === 'hand' && v > -0.16 ? 'claw' : undefined));

const mortimercat = face({ slit: '#17141a' }, (x, v, ax, m) => (m === 'eye' && mortSlit(ax, v) < 0 ? 'slit' : undefined));

const mortimerbus = face({ slit: '#1c1418', maw: '#4a121c', tongue: '#b42c2c', tooth: '#f2eee6', nose: '#cc3a34' }, (x, v, ax, m) => {
  if (m === 'eye') return mortSlit(ax, v) < 0 ? 'slit' : undefined;
  if (m === 'body' && tri2(ax, v - 0.4) < 0) return 'nose';
  if (m !== 'belly' && m !== 'body') return;
  const w = v + 0.38, d = disc(x, w, 0.5, 0.37), i = round(atan2(w * 1.3, x) / (PI / 5.5));
  if (hypot(x - 0.46 * cos((i * PI) / 5.5), w - 0.32 * sin((i * PI) / 5.5)) < 0.085) return 'tooth';
  return d > 0 ? undefined : disc(x, w + 0.17, 0.36, 0.16) < 0 ? 'tongue' : 'maw';
});
const tri2 = (ax, w) => max(ax * 0.86 - w * 0.5 - 0.06, w - 0.05);

const mortimernook = face({ mask: '#6c3018', lid: '#cc7434', iris: '#4a48a8' }, (x, v, ax, m) => {
  if (m === 'eye') return v > 0.4 ? 'lid' : disc(ax - 0.33, v - 0.36, 0.085, 0.09) < 0 ? 'iris' : undefined;
  if ((m === 'body' || m === 'socket') && min(disc(ax - 0.36, v - 0.37, 0.28, 0.24), rect(x, v - 0.4, 0.3, 0.09)) < 0) return 'mask';
});

// --- Hellbent Caps: golden boy v3 -----------------------------------------------------------------------

const goldenvlids = face({ blue: '#2c7cd8', ink: '#17151a' }, (x, v, ax, m) => (m !== 'eye' && m !== 'pupil' ? undefined : v + 0.12 * ax > 0.24 ? undefined : v + 0.12 * ax > 0.13 ? 'blue' : 'ink'));

const goldenvpants = face({ iris: '#3c8cdc', ink: '#1c1a1e', red: '#d8302c', white: '#f4f2ec', brown: '#4c2420' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'pupil') { const r = hypot(ax - 0.34, v - 0.14); return r < 0.055 ? 'ink' : r < 0.12 ? 'iris' : undefined; }
  if (m === 'cheek' || m === 'body') {
    if (min(disc(ax - 0.58, v + 0.3, 0.045), disc(ax - 0.7, v + 0.36, 0.045), disc(ax - 0.62, v + 0.46, 0.045)) < 0) return 'red';
    if (min(line(ax, v, 0.28, 0.46, 0.24, 0.56, 0.025), line(ax, v, 0.38, 0.47, 0.38, 0.58, 0.025), line(ax, v, 0.48, 0.45, 0.53, 0.55, 0.025)) < 0) return 'ink';
  }
  if (v < -0.74 && m !== 'cheek') return ax < 0.1 ? 'red' : v < -0.83 ? 'brown' : 'white';
});

const goldenvcount = face({ fang: '#f4f2ee', ink: '#211c24' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'pupil') return hypot(ax - 0.36, v - 0.14) < 0.075 ? 'ink' : undefined;
  if (v < -0.5 && max(abs(ax - 0.24) - 0.12 + 0.5 * abs(v + 0.5), -0.72 - v) < 0) return 'fang';
});

const goldenvdevil = face({ ink: '#1c1418' }, (x, v, ax, m) => (m === 'body' || m === 'crease' || m === 'cheek') && min(stroke(ax, v, [0, -0.4, 0.26, -0.42, 0.32, -0.5, 0.33, -0.68, 0.38, -0.72], 0.05), disc(x, v + 0.86, 0.1, 0.06)) < 0 ? 'ink' : undefined);

// --- Hellbent Caps: dancin’ daisy ------------------------------------------------------------------------

const daisyrainbow = face({ red: '#d22c30', plum: '#3a2c78', navy: '#242452', blue: '#2468c8', teal: '#1c8478', green: '#5cb42c', yellow: '#f2c81c', orange: '#ee7820' }, (x, v, ax, m) => (m === 'petal' ? ['navy', 'plum', 'red', 'orange', 'yellow', 'green', 'teal', 'blue'][(floor(atan2(v - 0.26, x) / (PI / 4)) + 9) % 8] : undefined));

// --- LazyCaps: Lazy Blanks -----------------------------------------------------------------------------------

const lazyblankspill = { paints: { goo: '#6c2420' }, mark(x, y, z, m) {
  if (m === 'crate' || m === 'figure') return;
  if (z > 1.18) return min(disc(x + 0.32, y + 0.3, 0.16, 0.1), disc(x - 0.16, y + 0.12, 0.15, 0.1), disc(x - 0.34, y + 0.42, 0.14, 0.08)) < 0 ? 'goo' : undefined;
  const u = y < -0.5 ? x : y + 2.4, d = min(disc(x + 0.12, z - 0.94 + (y < -0.4 ? 0 : 9), 0.11, 0.11), line(u, z, -0.12, 0.98, -0.16, 1.1, 0.045), disc(u + 0.6, z - 0.78, 0.13, 0.14), disc(u + 0.32, z - 0.2, 0.2, 0.17), disc(u - 1.0, z - 0.2, 0.22, 0.3), line(u, z, 0.92, 0.3, 0.8, 0.46, 0.04), disc(u - 2.4, z - 0.66, 0.16, 0.2), disc(u - 2.9, z - 0.2, 0.2, 0.18));
  return d < 0 ? 'goo' : undefined;
} };

const lazyblankmag = { paints: { lime: '#c4e82c', plum: '#6c2c90', fleck: '#7c8c74' }, mark(x, y, z, m) {
  if (m === 'crate' || m === 'figure') return;
  if (z > 1.02) { const d = abs(hypot(x * 0.9, y - 0.5) - 0.98 + 0.05 * sin(x * 5)); if (d < 0.09) return 'lime'; if (d < 0.17) return 'plum'; }
  const k = 7, i = floor(x * k), j = floor(y * k), l = floor(z * k), h = noise(i * 5.7 + l, j * 3.9, l * 7.1, 5);
  return h > 0.66 && hypot(x * k - i - 0.5, y * k - j - 0.5, z * k - l - 0.5) < 0.42 ? 'fleck' : undefined;
} };

// --- LazyCaps: Lazy Daze ---------------------------------------------------------------------------------------

const dazeAt = (x, y) => [(x + 0.06) * 0.888 - (y - 0.1) * 0.46, (x + 0.06) * 0.46 + (y - 0.1) * 0.888];

const lazydazecow = { paints: { patch: '#201c1c' }, mark(x, y, z, m) {
  if (m !== 'figure' && m !== 'belly') return;
  const [p, q] = dazeAt(x, y);
  return min(disc(p + 0.27, q - 0.12, 0.08, 0.1), disc(p - 0.45, q - 0.24, 0.1, 0.12), disc(p - 0.2, q - 0.4, 0.09, 0.08), disc(p + 0.3, q - 0.5, 0.1, 0.12), disc(p - 0.04, q - 0.66, 0.08, 0.07)) < 0 ? 'patch' : undefined;
} };

const lazydazechu = { paints: { mark: '#2c74a8', ink: '#1c1c22' }, mark(x, y, z, m) {
  const [p, q] = dazeAt(x, y), a = abs(p);
  if (m === 'belly' && min(max(abs(a - 0.15) - 0.09, abs(q - 0.02 - 0.7 * abs(a - 0.15)) - 0.05), max(a - 0.1, abs(q - 0.2 - 0.7 * a) - 0.05)) < 0) return 'mark';
  if (m === 'figure' && q > 0.4 && min(disc(p, q - 0.76, 0.1, 0.06), disc(a - 0.28, q - 0.56, 0.05, 0.08)) < 0) return 'ink';
} };

// --- Sonder Caps: Bird Brainz -----------------------------------------------------------------------------------

const birdrot = { paints: { rot: '#3ce858' }, mark(x, y, z, m) { return (m === 'beak' || m === 'gape') && min(ball2(x + 0.52, z - 0.58, 0.13), ball2(x + 0.4, z - 0.42, 0.1), line(x, z, 0.5, 0.4, 0.62, 0.72, 0.05), line(x, z, 0.44, 0.52, 0.68, 0.56, 0.035)) < 0 ? 'rot' : undefined; } };
const ball2 = (a, b, r) => hypot(a, b) - r;

// The rim of a ladybird: black poured over the top, dots below it.
const blanksdotty = { paints: { black: '#33353a', dot: '#1f1d20' }, mark(x, y, z) { if (z > 0.7 + 0.05 * sin(x * 4 + y * 3)) return 'black'; return speck(['dot'], 4.2, 0.5, 5)(x, y, z); } };

// Rings in the resin, a little off centre.
const blankslagoon = { paints: { deep: '#5a9edc', pale: '#eef4f8', mid: '#9cc8ea' }, mark(x, y, z) { if (z < 0.9) return; const r = hypot(x + 0.12, (y + 0.02) * 1.1) + 0.05 * noise(x * 4, y * 4, 1, 3); return r < 0.2 ? 'mid' : r < 0.36 ? 'pale' : r < 0.41 ? 'deep' : r < 0.47 ? 'mid' : r < 0.51 ? 'deep' : undefined; } };

// Bare metal where the red has been scratched off.
const metaljawscars = { paints: { bare: '#c3bcc0' }, mark(x, y, z, m) { if (m !== 'jaw') return; if (z > 0.8) return min(line(x, y, -0.02, -0.02, 0.18, -0.36, 0.05), line(x, y, 0.34, 0.3, 0.46, 0.08, 0.04), line(x, y, 0.62, -0.02, 0.86, 0.06, 0.05), line(x, y, -0.36, 0.28, -0.5, 0.1, 0.035)) < 0 ? 'bare' : undefined; return x > 0.7 && line(y, z, -0.6, 0.7, -0.74, 0.4, 0.05) < 0 ? 'bare' : undefined; } };

// The dog's face lies flatter than the others: B runs up it.
const bullyV = (y, z) => y * cos(0.45) + (z - 0.6) * sin(0.45);
const bullymint = { paints: { dark: '#3a2620' }, mark(x, y, z, m) { if (m !== 'muzzle' && m !== 'lip') return; const v = bullyV(y, z); return disc(x, v + 0.06, 0.2, 0.2) + 0.08 * noise(x * 20, v * 6, 1, 2) < 0 ? 'dark' : undefined; } };
const bullyDots = [-0.78, 0.56, 0.1, 0.08, -0.66, -0.2, 0.08, 0.16, -0.34, 0.06, 0.1, 0.07, -0.26, -0.34, 0.09, 0.1, 0.24, -0.5, 0.12, 0.13, 0.6, -0.16, 0.09, 0.14, 0.76, 0.12, 0.05, 0.08, 0.72, -0.5, 0.06, 0.13, 0.08, -0.82, 0.12, 0.08, 0.44, -0.84, 0.09, 0.07, -0.6, -0.62, 0.05, 0.08];
const bullyspots = { paints: { spot: '#242226' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'muzzle' && m !== 'lip' && m !== 'ear') return; const v = bullyV(y, z); for (let i = 0; i < bullyDots.length; i += 4) if (disc(x - bullyDots[i], v - bullyDots[i + 1], bullyDots[i + 2], bullyDots[i + 3]) < 0) return 'spot'; } };
const bullycandy = { paints: { blue: '#8ccfe8' }, mark(x, y, z, m) { return (m === 'muzzle' || m === 'lip') && bullyV(y, z) + 0.2 * noise(x * 4, z * 3, 1, 4) > -0.36 ? 'blue' : undefined; } };
const bullynoface = { paints: { mark: '#a878b8' }, mark(x, y, z, m) { const v = bullyV(y, z), a = abs(x); if (m === 'hood') return; if (m === 'body' && (line(a, v, 0.3, 0.5, 0.5, 0.52, 0.06) < 0 || disc(a - 0.66, v + 0.1, 0.05, 0.2) < 0)) return 'mark'; } };

// The robot cat's whiskers and open mouth.
const ferretdora = face({ ink: '#26242a', lid: '#26242a', tongue: '#e8b0a0', bell: '#c02a34', gold: '#c8963c' }, (x, v, ax, m) => {
  if (m === 'chest' && v > -0.52) return 'bell';
  if (m === 'eye') return line(ax, v, 0.5, 0.42, 0.7, 0.42, 0.045) < 0 ? 'lid' : undefined;
  if (m !== 'muzzle') return;
  if (min(line(ax, v, 0.28, 0.1, 0.46, 0.16, 0.018), line(ax, v, 0.3, 0.02, 0.5, 0.02, 0.018), line(ax, v, 0.28, -0.06, 0.46, -0.12, 0.018)) < 0) return 'ink';
  const d = disc(x, v + 0.32, 0.1, 0.12); return d < -0.05 ? 'tongue' : d < 0 ? 'ink' : undefined;
});
const ferretsun = face({ brown: '#a8602c' }, (x, v, ax, m) => (m === 'body' && v > 0.0 && disc(ax - 0.72, v - 0.52, 0.36, 0.42) < 0.03 * sin(v * 20) ? 'brown' : undefined));
const ferretmask = face({ dark: '#3a3d42', pupil: '#242428' }, (x, v, ax, m) => (m === 'body' && (rect(x, v - 0.55, 0.6, 0.15, 0.05) < 0.03 * sin(x * 40) || hypot(ax - 0.6, v - 0.4) < 0.25) ? 'dark' : m === 'eye' && hypot(ax - 0.59, v - 0.42) < 0.085 ? 'pupil' : undefined));
const ferretpupil = face({ pupil: '#26262c' }, (x, v, ax, m) => (m === 'eye' && hypot(ax - 0.6, v - 0.4) < 0.105 ? 'pupil' : undefined));

// A cat's slit pupils behind the glass.
const streampawslit = face({ slit: '#231a1c', glow: '#f6a83c' }, (x, v, ax, m) => (m !== 'lens' && m !== 'pupil' ? undefined : disc(ax - 0.37, v - 0.1, 0.05, 0.16) < 0 ? 'slit' : hypot(ax - 0.37, v - 0.1) < 0.13 ? 'glow' : undefined));

// Candy stripes round the hood.
const m4illeecandy = { paints: { red: '#cf2c20' }, mark(x, y, z, m) { if (m !== 'body') return; const a = atan2(x, V(y, z) - 0.1) * 2.6; return cos(a * 2) > 0.45 ? 'red' : undefined; } };

// --- Varsity Keys: Merlin: brush strokes on the face ---
const merlinface = (paints, draw) => face(paints, (x, v, ax, m) => (m === 'face' ? draw(x, v, ax) : undefined));
const MERLIN_BROW = [0.2, 0.02, 0.34, 0.12, 0.62, 0.15];
const merlinwofb = face({ ink: '#1d1c20', chalk: '#f1efec' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'eye' && m !== 'pupil') return;
  if (x < 0) return m === 'face' && stroke(x, v, [-0.62, 0.13, -0.42, 0.14, -0.24, 0.06], 0.035) < 0 ? 'ink' : undefined;
  // A stitched patch over the other eye.
  if (min(stroke(x, v, [0.34, 0.02, 0.56, -0.24], 0.042), stroke(x, v, [0.34, -0.22, 0.58, 0.0], 0.042)) < 0) return 'chalk';
  if (min(disc(x - 0.44, v + 0.1, 0.2), stroke(x, v, [0.4, 0.12, 0.44, -0.1, 0.6, -0.4], 0.07)) < 0) return 'ink';
});
const merlinimkg = merlinface({ plum: '#7c58b8', lime: '#74d03c' }, (x, v, ax) => (stroke(ax, v, MERLIN_BROW, 0.05) < 0 ? 'plum' : stroke(ax, v, [0.34, -0.33, 0.5, -0.38, 0.66, -0.26], 0.05) < 0 ? 'lime' : undefined));
const merlincarbon = merlinface({ rust: '#e85a18', ink: '#232228' }, (x, v, ax) => (stroke(ax, v, MERLIN_BROW, 0.04) < 0 ? 'rust' : stroke(ax, v, [0.36, -0.32, 0.5, -0.34, 0.64, -0.26], 0.03) < 0 ? 'ink' : undefined));
const merlinsamurai = merlinface({ chalk: '#d8d6d8' }, (x, v, ax) => (abs(disc(ax - 0.44, v + 0.1, 0.205)) < 0.02 && v < 0 ? 'chalk' : undefined));
const merlineva = merlinface({ mint: '#4cdc8c', amber: '#f4a024' }, (x, v, ax) => (stroke(ax, v, MERLIN_BROW, 0.05) < 0 ? 'mint' : stroke(ax, v, [0.52, -0.3, 0.55, -0.6], 0.045) < 0 ? 'amber' : undefined));

// --- Varsity Keys: Helios: marks round the eyes and on the forehead ---
const heliosmarks = (paints, draw) => face(paints, draw);
const heliosglint = (ax, v) => stroke(ax, v, [0.38, -0.06, 0.52, -0.02], 0.035);
const heliosbofw = heliosmarks({ ink: '#1d1c20', chalk: '#f1efec' }, (x, v, ax, m) => {
  if (m === 'eye') return heliosglint(ax, v) < 0 ? 'chalk' : undefined;
  if (m !== 'body' && m !== 'crest') return;
  if (min(stroke(x, v, [0, 0.52, 0, 0.2], 0.03), stroke(x, v, [-0.11, 0.41, 0.11, 0.41], 0.028), stroke(x, v, [-0.1, 0.3, 0.1, 0.3], 0.028)) < 0) return 'ink';
  if (min(stroke(x, v, [-0.82, -0.12, -0.72, -0.28], 0.035), stroke(x, v, [0.82, -0.1, 0.78, -0.4], 0.03), stroke(x, v, [0.68, -0.22, 0.88, -0.26], 0.03)) < 0) return 'ink';
});
const heliosimkg = heliosmarks({ sky: '#6cd0dc', lime: '#78d43c', red: '#d83c34', plum: '#7c58b8' }, (x, v, ax, m) => {
  if (m === 'brow') return hypot(ax - 0.24, v - 0.1) < 0.36 ? 'sky' : undefined;
  if (m === 'eye') return heliosglint(ax, v) < 0 ? 'plum' : undefined;
  if (m === 'beard') return disc(x, v + 0.66, 0.34, 0.17) < 0 ? 'lime' : undefined;
  if (m !== 'body') return;
  if (stroke(ax, v, [0.74, -0.08, 0.66, -0.26], 0.04) < 0) return 'lime';
  if (stroke(ax, v, [0.84, -0.2, 0.7, -0.36], 0.04) < 0) return 'red';
});
const helioscarbon = heliosmarks({ chalk: '#f0ead8', ink: '#232228' }, (x, v, ax, m) => {
  if (m === 'eye') return min(stroke(ax, v, [0.39, 0.03, 0.53, -0.13], 0.032), stroke(ax, v, [0.39, -0.13, 0.53, 0.03], 0.032)) < 0 ? 'chalk' : undefined;
  if (m !== 'body') return;
  if (stroke(ax, v, [0.84, -0.18, 0.7, -0.32], 0.045) < 0) return 'chalk';
  if (stroke(ax, v, [0.8, -0.06, 0.7, -0.18], 0.035) < 0) return 'ink';
});
const helioseva = heliosmarks({ mint: '#4cdc84', amber: '#f4a024', ink: '#1d1c20' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'crest') return;
  if (v < 0.4 && poly(ax, v, [0, 0.36, 0.17, 0.4, 0.07, 0.24, 0.05, 0.02, 0, 0]) < 0) return 'amber';
  if (stroke(ax, v, [0.76, -0.02, 0.74, -0.2, 0.68, -0.36], 0.045) < 0) return 'amber';
  if (stroke(ax, v, [0.86, -0.08, 0.83, -0.3, 0.86, -0.56], 0.035) < 0) return 'ink';
  if (stroke(ax, v, [0.95, 0.02, 0.93, -0.3, 0.97, -0.6], 0.035) < 0) return 'mint';
});

// --- Bad and Booj Keys: Blanks: the letters inked, a palm tree in their place, zebra stripes ---
const badpicture = (paints, draw) => ({ paints, mark(x, y, z, m) { return z > 0.85 ? draw(x, y - 0.03, m === 'letter') : undefined; } });
const badpink = badpicture({ ink: '#f43c94' }, (x, w, letter) => (letter ? 'ink' : undefined));
const badlilac = badpicture({ ink: '#b49cf0' }, (x, w, letter) => (letter ? 'ink' : undefined));
const badpalm = badpicture({ ink: '#3c2620', sand: '#e8d0b0' }, (x, w, letter) => {
  let d = stroke(x, w, [-0.1, -0.5, -0.02, -0.2, 0.06, 0.14], 0.055);
  for (const p of [[0.06, 0.16, 0.22, 0.34, 0.42, 0.24], [0.06, 0.16, 0.26, 0.16, 0.4, -0.02], [0.06, 0.16, -0.1, 0.36, -0.3, 0.32], [0.06, 0.16, -0.16, 0.18, -0.34, 0.02], [0.06, 0.16, 0.08, 0.4, 0.2, 0.5]]) d = min(d, stroke(x, w, p, 0.05));
  return d < 0 ? 'ink' : letter ? 'sand' : undefined;
});
const badzebra = {
  paints: { ink: '#1e1c22', mint: '#6cd49c', gold: '#c89438' },
  mark(x, y, z, m) {
    if (m === 'letter') return x > 0.24 && y < 0.1 ? 'gold' : 'mint';
    if (m !== 'skirt') return;
    const u = flat(x, y, z)[0], k = u * 2.6 + 0.6 * noise(u * 3, z * 4, 1, 3);
    return abs(k - round(k)) < 0.05 + 0.42 * z ? 'ink' : undefined;
  },
};
const BADBANDS = ['orange', 'orange', 'blue', 'pink', 'pink', 'lime', 'lime'];
const badrainbow = badpicture({ ink: '#1e1c22', orange: '#f08030', blue: '#5088d8', pink: '#f05c98', lime: '#d4e83c' }, (x, w, letter) => (letter ? 'ink' : rect(x, w, 0.62, 0.58, 0.08) < 0 ? BADBANDS[floor((w + 0.58 + 0.05 * sin(x * 6)) * 5.8)] : undefined));

// --- DustyCaps: Solar: planets, drawn on the disc on which they are seen through the resin ---
const solartone = (name, c, k = 0.2) => {
  const mix = (t, a) => '#' + [1, 3, 5].map((i) => round(parseInt(c.slice(i, i + 2), 16) * (1 - a) + t * a).toString(16).padStart(2, '0')).join('');
  return { [name + 0]: { c: mix(10, k * 1.2), clear: 0.45 }, [name + 1]: { c, clear: 0.45 }, [name + 2]: { c: mix(255, k), clear: 0.45 } };
};
/** a and b run over the disc from -1 to 1; tone darkens the side away from the light. */
const solar = (cy, h, r) => (colors, draw) => ({
  paints: Object.assign({}, ...Object.entries(colors).map(([name, c]) => solartone(name, c))),
  mark(x, y, z, m) {
    if (m !== 'planet') return;
    const c = z - h, q = y + cy, a = (0.9553 * x + 0.2955 * q) / r, b = (-0.2548 * x + 0.8239 * q + 0.5062 * c) / r;
    const e = Math.sqrt(max(0, 1 - a * a - b * b)), t = -0.52 * a + 0.62 * b + 0.6 * e + 0.12 * (noise(x * 14, y * 14, z * 14, 5) - 0.5);
    return draw(a, b, e) + (t < 0.22 ? 0 : t < 0.78 ? 1 : 2);
  },
});
const solarcherry = solar(0.05, 0.45, 0.9), solarsa = solar(0.02, 0.5, 0.78);
const SOLAR_NORTH = [-0.86, 0.36, -0.7, 0.62, -0.4, 0.86, 0.04, 0.88, -0.02, 0.66, -0.2, 0.52, -0.2, 0.36, -0.34, 0.36, -0.36, 0.22, -0.2, 0.1, -0.24, 0.06, -0.48, 0.26, -0.62, 0.34];
const SOLAR_SOUTH = [-0.12, 0.02, 0.02, 0.16, 0.24, 0.1, 0.44, -0.08, 0.36, -0.3, 0.2, -0.48, 0.12, -0.74, 0.02, -0.62, 0.04, -0.34, -0.12, -0.14];
const solarland = (u, w) => (dx, dy, k) => min(poly((u - dx) / k, (w - dy) / k, SOLAR_NORTH), poly((u - dx) / k, (w - dy) / k, SOLAR_SOUTH));
const EARTH = { sea: '#2f86d0', land: '#3c7a40', sand: '#c4b078', ice: '#e4ecf0' };
const solarearth = (from) => (a, b) => {
  const g = 0.09 * (noise(a * 6, b * 6, 1, 4) - 0.5), d = solarland(a + g, b + g)(...from);
  if (b < -0.84 + g) return 'ice';
  if (d < 0) return noise(a * 5, b * 5, 2, 7) + (d > -0.07 ? 0.2 : 0) > 0.66 ? 'sand' : 'land';
  return 'sea';
};
const solarearthcherry = solarcherry(EARTH, solarearth([0, 0, 1])), solarearthsa = solarsa(EARTH, solarearth([0.16, 0.12, 0.92]));
const solarmarsdraw = (a, b) => {
  const g = noise(a * 9, b * 9, 1, 3);
  if (min(disc(a + 0.4, b - 0.12, 0.07, 0.12), disc(a + 0.36, b + 0.14, 0.09, 0.07), disc(a + 0.7, b + 0.04, 0.05, 0.1), stroke(a, b, [-0.05, 0.0, 0.2, 0.06, 0.5, 0.0], 0.05)) < 0.1 * (g - 0.55)) return 'soot';
  return noise(a * 2.4, b * 3.4, 2, 8) > 0.56 ? 'dust' : 'rust';
};
const MARS = { rust: '#d8481c', dust: '#e87034', soot: '#5a2418' };
const solarmarscherry = solarcherry(MARS, solarmarsdraw), solarmarssa = solarsa({ ...MARS, rust: '#e8581c', dust: '#f48430' }, solarmarsdraw);
const solarjupiterdraw = (tilt) => (a, b) => {
  const p = a * cos(tilt) + b * sin(tilt), q = b * cos(tilt) - a * sin(tilt), w = q + 0.05 * (noise(p * 4, q * 10, 1, 3) - 0.5) + 0.12 * p * p, s = disc(p + 0.06, q + 0.28, 0.2, 0.12);
  if (s < -0.05) return 'spot';
  if (s < 0.02) return 'cream';
  const k = noise(p * 3, w * 16, 3, 5);
  if (abs(w + 0.12) < 0.05 || abs(w - 0.28) < 0.09 || abs(w + 0.44) < 0.09 || abs(w - 0.62) < 0.05) return k > 0.36 ? 'rust' : 'cream';
  return k > 0.62 ? 'sand' : 'cream';
};
const solarjupitercherry = solarcherry({ cream: '#e8d4a4', sand: '#cfa870', rust: '#d88440', spot: '#c85c24' }, solarjupiterdraw(0.18));
const solarjupitersa = solarsa({ cream: '#d8cc9c', sand: '#c0a870', rust: '#d0702c', spot: '#b44c1c' }, solarjupiterdraw(0.3));
const solarvenus = solarcherry({ gold: '#f0a01c', deep: '#d47c14' }, (a, b) => (noise(a * 9, b * 9, 1, 6) * 0.6 + noise(a * 3, b * 3, 2, 6) * 0.4 > 0.52 ? 'deep' : 'gold'));
const solaruranus = solarcherry({ ice: '#a0dcdc' }, () => 'ice');
const solarluna = solarsa({ grey: '#a4aca4', dark: '#6c746c', pale: '#ccd2ca' }, (a, b) => { const k = noise(a * 2.6, b * 2.6, 1, 9) * 0.6 + noise(a * 9, b * 9, 2, 4) * 0.4, s = hypot(a - 0.1, b + 0.2); return s < 0.07 || k > 0.58 ? 'dark' : s < 0.13 || k < 0.4 ? 'pale' : 'grey'; });
const solarneptune = solarsa({ blue: '#2c8ce4', pale: '#a4d4f8', deep: '#1c64c0' }, (a, b) => { const k = noise(a * 2, (b - 0.25 * a) * 8, 1, 5); return k > 0.72 && b > -0.3 ? 'pale' : k < 0.34 ? 'deep' : 'blue'; });

// --- Hello Caps: Bongo Splat v2: fur marks and light in the eyes ---
const bongosheet = (x, y, z) => { const o = max(0, 0.98 - z); return abs(x) > abs(y - 0.03) ? [x + (x > 0 ? 1 : -1) * o * 0.8, y - 0.03] : [x, y - 0.03 + (y > 0 ? 1 : -1) * o * 0.8]; };
const bongoart = (paints, draw) => ({ paints, mark(x, y, z, m) { const [u, w] = bongosheet(x, y, z); return draw(u, w, abs(u), m, z); } });
const bongotiger = bongoart({ ink: '#1c1a22', nose: '#f4a4ac' }, (u, w, au, m) => {
  if (m === 'muzzle') return disc(u, w + 0.28, 0.07, 0.06) < 0 ? 'nose' : undefined;
  if (m !== 'body') return;
  if (min(stroke(u, w, [0, 1.4, 0, 0.26], 0.07), stroke(au, w, [0.21, 1.4, 0.2, 0.4], 0.065)) < 0) return 'ink';
  if (au > 0.8 && min(stroke(au, w, [0.98, 0.56, 1.5, 0.5], 0.08), stroke(au, w, [0.98, 0.2, 1.5, 0.12], 0.08)) < 0) return 'ink';
});
const bongobee = bongoart({ ink: '#3c2028', chalk: '#f6f0f0', blush: '#ec9c74', honey: '#c87c34' }, (u, w, au, m) => {
  if (m === 'eye') return min(disc(au - 0.25, w - 0.1, 0.065), disc(au - 0.35, w - 0.05, 0.045)) < 0 ? 'chalk' : undefined;
  if (m === 'paw' || m === 'pad' || m === 'ear') return;
  if (min(stroke(au, w, [0.06, 0.3, 0.1, 0.4, 0.19, 0.42], 0.03), disc(au - 0.25, w - 0.38, 0.06)) < 0) return 'ink';
  if (disc(au - 0.46, w + 0.2, 0.11, 0.06) < 0) return 'blush';
  if (w < -0.5 && w > -0.8 && min(stroke(u, w, [-0.16, -0.5, -0.16, -0.66], 0.05), stroke(u, w, [0, -0.5, 0, -0.76], 0.05), stroke(u, w, [0.16, -0.5, 0.16, -0.7], 0.05), stroke(u, w, [-0.2, -0.54, 0.2, -0.54], 0.05)) < 0) return 'honey';
  if (w < -0.96 && w > -1.12) return 'ink';
});
const bongogrookey = bongoart({ chalk: '#f8f4ec', gold: '#f4d468', lip: '#ec6038', ink: '#6c3420' }, (u, w, au, m) => {
  if (m === 'eye') return hypot(u + (u < 0 ? 0.27 : -0.31), w - 0.07) < 0.065 || max(disc(au - 0.29, w - 0.02, 0.17, 0.18), 0.07 - disc(au - 0.27, w - 0.08, 0.2, 0.2) - 0.07) < 0 ? 'chalk' : undefined;
  if (m === 'paw' || m === 'pad' || m === 'ear') return;
  if (w > -0.74 && disc(u, w + 0.36, 0.46, 0.17) < 0) return disc(au - 0.09, w + 0.29, 0.03) < 0 ? 'ink' : 'lip';
  if (min(disc(au - 0.27, w - 0.04, 0.34, 0.34), disc(u, w + 0.2, 0.5, 0.24)) < 0) return 'gold';
});
const bongosobble = bongoart({ navy: '#1c2c64', deep: '#28488c', pale: '#aac0cc' }, (u, w, au, m) => {
  if (m === 'eye') return abs(disc(u + (u < 0 ? 0.24 : -0.27), w - 0.03, 0.075, 0.09)) < 0.026 ? 'navy' : undefined;
  if (m === 'paw' || m === 'pad' || m === 'ear') return;
  if (stroke(au, w, [0.42, -0.2, 0.6, -0.16], 0.055) < 0) return 'deep';
  if (disc(au - 0.07, w + 0.3, 0.035, 0.032) < 0) return 'navy';
  if (disc(u, w + 0.06, 0.2, 0.34) < 0) return 'pale';
});

// --- Sublyme Keys: Introvert: paint on the masks ---
const introvertmask = (paints, draw) => face(paints, (x, v, ax, m, ...p) => (m === 'mask' ? draw(x, v, ax) : m === 'eye' || m === 'wink' ? draw(x, v, ax, true) : draw(x, v, ax, false, m, ...p)));
const introvertcaramel = introvertmask({ ink: '#201c1c' }, (x, v, ax, eye, m) => {
  if (eye || m) return;
  const j = 0.07 * (noise(x * 16, 1, 1, 3) - 0.5) + 0.05 * sin(x * 40), k = ax - 0.27;
  if (v < 0.1 && v > -0.24 + 3 * j && abs(k) < 0.15 + j) return 'ink';
  if (v < -0.48 && v > -0.66 + 2 * j && ax < 0.1) return 'ink';
});
const introverttangerine = introvertmask({ ink: '#2a2826' }, (x, v, ax, eye) => (eye && x > 0 && min(stroke(x, v, [0.31, 0.0, 0.31, 0.6], 0.04), stroke(x, v, [0.1, 0.28, 0.52, 0.28], 0.04)) < 0 ? 'ink' : undefined));
const introvertbandit = introvertmask({ ink: '#1d1a1e', heart: '#e4c4a4', rose: '#e88c98' }, (x, v, ax, eye, m) => {
  if (m) return;
  if (eye) { const p = abs(ax - 0.31), q = v - 0.27; return max(p + 0.9 * abs(q + 0.02) - 0.13 - (q > 0 ? 0.02 : 0), q - 0.07 - 0.1 * p) < 0 ? (x < 0 ? 'heart' : 'rose') : undefined; }
  if (v < -0.06 - 0.12 * x * x || v > 0.7 - 0.3 * x * x) return 'ink';
});
const introvertdrip = introvertmask({ ink: '#4a3490', chalk: '#ece8e4' }, (x, v, ax, eye, m, px, py, pz) => {
  if (eye) return;
  if (m) return m === 'body' && speck(['chalk'], 3.4, 0.2, 5)(px, py, pz);
  return v < -0.12 + 0.07 * sin(x * 13) + 0.06 * sin(x * 23 + 1) - 0.1 * abs(x) ? 'ink' : undefined;
});
const INTROVERT_HOLES = [[-0.3, -0.3], [-0.12, -0.24], [-0.14, -0.42], [-0.34, -0.48], [0.14, -0.4], [0.34, -0.34], [0.3, -0.52], [0, -0.58], [0.44, -0.12], [-0.16, 0.62], [0.12, 0.66]];
const introvertdie = introvertmask({ ink: '#241a1a', red: '#d02c1c', rust: '#a45a28', moss: '#1c2c1c' }, (x, v, ax, eye, m, px, py, pz) => {
  if (eye) return;
  if (m) return m === 'body' ? speck(['moss'], 6, 0.3, 4)(px, py, pz) : undefined;
  for (const [a, b] of INTROVERT_HOLES) if (disc(x - a, v - b, 0.058) < 0) return 'ink';
  if (min(stroke(x, v, [-0.42, -0.36, -0.34, -0.18], 0.045), stroke(x, v, [0.34, -0.44, 0.24, -0.22], 0.04)) < 0 || poly(x, v, [-0.14, 0.74, 0.18, 0.74, 0.02, 0.5]) < 0) return 'red';
  const n = noise(x * 13, v * 13, 1, 5);
  return n > 0.84 ? 'red' : n < 0.17 && v < 0 ? 'rust' : undefined;
});
const introvertnecro = introvertmask({ ink: '#1c1a28', lime: '#d8e07c', chalk: '#d0d0d8' }, (x, v, ax, eye, m, px, py, pz) => {
  if (eye) return abs(v - 0.28 - 0.12 * x) < 0.04 ? 'ink' : undefined;
  if (m) return m === 'body' ? speck(['chalk', 'ink'], 3.6, 0.22, 8)(px, py, pz) : undefined;
  if (v < -0.44 && v > -0.68 && abs(x) < 0.05 + (v < -0.6 ? 0.05 : 0)) return 'lime';
});

// --- Text Styles: acrylic frame v1: embroidery, stitch by stitch ---
const stitched = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'cloth' && z > 0.74 ? draw(x, y - 0.03) : undefined; } });
const threads = (a, light, dark) => (noise(a * 26, 1, 1, 7) > 0.5 ? light : dark);
/** A petal from the middle to (a, b), w across at its widest; undefined outside it. */
const petal = (x, w, a, b, wide, from = 0.05) => { const l = hypot(a, b), u = (x * a + w * b) / l, s = (w * a - x * b) / l, t = u / l; return t > from && t < 1 && abs(s) < wide * Math.sqrt(sin(PI * t ** 1.2)) ? [t, s] : undefined; };
const stitchlilac = stitched({ gold: '#d4ac34', umber: '#6c5420', lilac: '#bc94bc', mauve: '#8c6494' }, (x, w) => {
  const q = hypot(x, w - 0.02);
  if (q < 0.11) return noise(x * 24, w * 24, 1, 3) > 0.5 ? 'gold' : 'umber';
  for (let i = 0; i < 9; i++) { const l = 0.44 + 0.05 * sin(i * 5), p = petal(x, w - 0.02, l * cos(i * 0.698 + 0.2), l * sin(i * 0.698 + 0.2), 0.1, 0.15); if (p) return threads(p[1] * 0.9 + i, 'lilac', 'mauve'); }
});
const LILY = [[0.06, 0.64], [-0.46, 0.4], [-0.58, -0.28], [0.5, -0.4], [0.64, 0.22], [0.08, -0.38]];
const stitchlily = stitched({ rose: '#d83c8c', deep: '#a41c5c', blush: '#f0a4b4', butter: '#f0dc94', leaf: '#3c7048', moss: '#285034' }, (x, w) => {
  for (const [a, b] of LILY) { const p = petal(x, w, a, b, 0.14); if (p) { const e = abs(p[1]) / 0.14; return p[0] > 0.76 || e > 0.42 ? threads(p[1] + a, 'rose', 'deep') : p[0] < 0.16 ? 'leaf' : p[0] < 0.6 && e < 0.25 ? 'butter' : threads(p[1] + p[0], 'blush', 'butter'); } }
  const l = petal(x + 0.06, w + 0.3, -0.34, -0.3, 0.07, 0);
  if (l) return threads(l[1] + l[0], 'leaf', 'moss');
});
const TWCKM = [[0.17, 0.3], [-0.24, 0.2], [-0.36, -0.12], [-0.22, -0.46], [0.3, -0.34], [0.38, 0.0]];
const stitchtwckm = stitched({ lime: '#d8f024', olive: '#7c9418', chalk: '#f2f0ea' }, (x, w) => {
  if (hypot(x, w - 0.18) < 0.11) return 'chalk';
  for (const [a, b] of TWCKM) { const p = petal(x, w - 0.18, a, b, 0.105, 0.1); if (p) return abs(p[1]) < 0.022 && p[0] > 0.3 && p[0] < 0.85 ? 'olive' : 'lime'; }
});
const stitchwave = stitched({ red: '#cc2030', crimson: '#a01828', chalk: '#f2f2f0', pale: '#a8bcd8', blue: '#5478b4', navy: '#24409c', ink: '#23222a' }, (x, w) => {
  const g = 0.05 * sin(x * 24) * sin(w * 24), k = noise(x * 3 + 3, (w - 0.3 * x * x) * 12, 1, 6);
  // Foam along the crest that curls over to the right, and a smaller head of foam in the corner.
  const crest = min(disc(x + 0.52, w - 0.1, 0.17, 0.13), disc(x + 0.3, w - 0.2, 0.22, 0.14), disc(x + 0.06, w - 0.12, 0.15, 0.13), disc(x - 0.08, w - 0.02, 0.09, 0.08)) + g;
  if (min(crest, disc(x + 0.44, w + 0.44, 0.2, 0.15) + g) < 0) return noise(x * 13, w * 13, 1, 3) > 0.68 ? 'pale' : 'chalk';
  if (min(disc(x + 0.34, w + 0.08, 0.38, 0.24), disc(x + 0.7, w, 0.2, 0.3)) < 0 && x < 0.04) return k > 0.62 ? 'pale' : k > 0.45 ? 'navy' : 'blue';
  if (w > -0.2 + 0.22 * max(0, x - 0.3)) {
    if (disc(x - 0.16, w + 0.12, 0.12, 0.06) < 0) return w > -0.1 ? 'chalk' : 'ink';
    return disc(x - 0.18, w - 0.22, 0.44, 0.38) < 0 ? threads(w + 0.4 * x, 'red', 'crimson') : undefined;
  }
  return k > 0.62 ? 'chalk' : k > 0.52 ? 'pale' : k < 0.36 ? 'navy' : 'blue';
});
const stitchstarry = stitched({ navy: '#1c2c64', blue: '#3c60ac', pale: '#9cb4dc', chalk: '#ecebe4', gold: '#ecb82c', butter: '#f4e4a0', pine: '#34543c', bark: '#1c2c24' }, (x, w) => {
  if (poly(x, w, [-0.58, -0.72, -0.5, -0.3, -0.42, 0.02, -0.34, -0.3, -0.2, -0.72]) + 0.03 * sin(w * 30) < 0) return threads(x + w * 0.2, 'pine', 'bark');
  for (const a of [-0.38, 0.38]) {
    const r = hypot(x - a, w - 0.42), k = noise(x * 16, w * 16, 1, 2);
    if (r < 0.1) return a > 0 || k > 0.5 ? 'gold' : 'butter';
    if (r < 0.2) return k > 0.5 ? 'butter' : 'chalk';
    if (r < 0.29) return k > 0.45 ? 'chalk' : 'pale';
  }
  // The wind: a pale stream that comes in from the left and curls over in the middle.
  const g = 0.06 * (noise(x * 12, w * 12, 1, 5) - 0.5), r = hypot((x - 0.1) * 0.8, w + 0.12);
  const s = r * 5.2 - atan2(w + 0.12, x - 0.1) / (2 * PI);
  if (r < 0.31 && s - floor(s) + g * 4 < 0.5) return r < 0.24 ? 'chalk' : 'pale';
  if (abs(w - 0.12 + 0.12 * sin(x * 4)) + g < 0.05 && x < 0.3) return 'pale';
  if (abs(w + 0.42 - 0.2 * x) + g < 0.03 || abs(w + 0.62 - 0.3 * x) + g < 0.03) return 'pale';
  if (w < -0.55 && noise(x * 9, w * 9, 1, 8) > 0.74) return 'gold';
  return noise(x * 5, w * 13, 1, 9) > 0.5 ? 'blue' : 'navy';
});

// Orange guts on one side of the skull, yellow on the other.
const tbonecandy = { paints: { orange: '#f07820' }, mark(x, y, z, m) { return m === 'body' && x > 0.04 * sin(y * 9) ? 'orange' : undefined; } };

// White spots on the cap, one pair of them beside the eyes.
const richardspots = face({ white: '#f8f6f2' }, (x, v, ax, m) => (m === 'head' && min(disc(ax - 0.62, v - 0.08, 0.075, 0.06), disc(x + 0.02, v - 0.72, 0.1, 0.09), disc(x - 0.42, v - 0.68, 0.06), disc(x + 0.44, v - 0.56, 0.05), disc(x - 0.2, v - 0.95, 0.06, 0.04), disc(x - 0.64, v - 0.4, 0.045), disc(x + 0.3, v - 0.92, 0.045)) < 0 ? 'white' : undefined));

// Moustache, bow tie and two buttons.
const richardbowtie = face({ ink: '#2a2a2e' }, (x, v, ax, m) => {
  if (m === 'head') return min(line(ax, v, 0, 0.21, 0.09, 0.17, 0.055), line(ax, v, 0.1, 0.16, 0.23, 0.18, 0.03)) < 0 ? 'ink' : undefined;
  return m === 'body' && min(poly(ax, v, [0, -0.46, 0.2, -0.36, 0.2, -0.62, 0, -0.52]), disc(x, v + 0.49, 0.05), disc(x, v + 0.68, 0.035), disc(x, v + 0.82, 0.035)) < 0 ? 'ink' : undefined;
});

// Pink running down from the tip.
const richardslurp = face({ pink: '#e07898' }, (x, v, ax, m) => (m === 'head' && v > 0.86 - 0.1 * sin(x * 13 + 1) - 0.05 * sin(x * 5) ? 'pink' : undefined), -9);

// Wool dyed in patches round the head.
const alpacapsrainbow = { paints: { red: '#d42c30', orange: '#ec7c20', green: '#64b438', blue: '#2c84d4', purple: '#6c48b0' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z) + 0.12 * (noise(x * 4, y * 4, z * 4, 7) - 0.5), u = x + 0.12 * (noise(x * 4, z * 4, y * 4, 3) - 0.5);
  if (v < -0.42) return u < 0.1 ? 'red' : u < 0.6 ? 'orange' : undefined;
  if (v > 0.42) return u < -0.45 ? undefined : u < 0.25 ? 'green' : u < 0.7 ? 'blue' : 'purple';
  return u < -0.4 ? (v < 0.05 ? 'orange' : undefined) : u > 0.4 ? (v > 0.05 ? 'green' : undefined) : undefined;
} };

// One eye and its lid in purple, and the other round ear green.
const lilahandarbeit = face({ plum: '#7c3c94', leaf: '#348c58' }, (x, v, ax, m) => (x > 0 && (m === 'eye' || m === 'lid') ? 'plum' : x < 0 && m === 'inner' ? 'leaf' : undefined));

// Ink that ran into the hollows of the face, with a few drops on the front and side.
const trappedproto = { paints: { ink: '#e03434' }, mark(x, y, z) {
  const ax = abs(x), u = y - 0.02, r = 0.05 * (noise(x * 8, y * 8, z * 8, 5) - 0.5);
  if (z > 1.0) return min(line(ax, u, 0, 0.42, 0.34, 0.38, 0.08), rect(x, u - 0.0, 0.17, 0.42, 0.08), disc(ax - 0.28, u + 0.3, 0.07, 0.045), line(x, u, 0.3, -0.12, 0.62, -0.3, 0.018), disc(x + 0.45, u - 0.05, 0.04)) + r < 0 ? 'ink' : undefined;
  return y < 0 && abs(y) > ax ? (disc(x + 0.02, z - 0.72, 0.11, 0.09) + r < 0 ? 'ink' : undefined) : x > 0 && min(disc(y + 0.38, z - 0.86, 0.08, 0.12), disc(y + 0.12, z - 0.7, 0.05, 0.07)) + r < 0 ? 'ink' : undefined;
} };

/** Splashes thrown outwards from the middle of the top. */
const trappedburst = (x, y, r, k, seed) => { const a = atan2(y, x), q = noise(cos(a) * k, sin(a) * k, 1, seed), w = noise(cos(a) * k * 2.6, sin(a) * k * 2.6, 2, seed); return hypot(x, y * 0.9) - r - 0.3 * (q - 0.5) - 0.26 * (w - 0.5) - 0.11 * sin(a * 17 + 9 * q); };

// Red and blue splashed round a pale face, running over the edge.
const trappedbento = { paints: { red: '#e04a3c', navy: '#34607c' }, mark(x, y, z) {
  if (z < 0.98) return trappedburst(x, y, 0.84, 3, 11) + 0.45 * (0.98 - z) < 0.02 && z > 0.4 ? 'navy' : undefined;
  const d = trappedburst(x, y - 0.02, 0.5, 5, 3); if (d < 0) return;
  return sin(atan2(y, x) * 5 + 4 * noise(x * 3, y * 3, 1, 9)) > 0.05 ? 'red' : 'navy';
} };

const trappedisland = { paints: { sand: '#f4dc94' }, mark(x, y, z) { return z > 1.0 && trappedburst(x, y - 0.02, 0.55, 6, 6) < 0 ? 'sand' : undefined; } };

// Paint worked into the folds and rubbed off the high places, thinner towards the plate.
const URUKC = cos(0.22), URUKS = sin(0.22);
const urukpaint = (paints, draw) => ({ paints, mark(x, y, z, m) { const v = y * URUKC + (z - 0.5) * URUKS, n = (z - 0.5) * URUKC - y * URUKS; return draw(x, v, abs(x), m, n + 0.16 * (noise(x * 5, y * 5, z * 5, 4) - 0.5), n); } });
const urukwrinkle = (ax, v) => v > 0.14 && v < 0.6 && ax > 0.1 && ax < 0.56 && abs(sin(v * 11 - 2.5 * ax * ax + 0.6)) > 0.94;

const urukartworn = urukpaint({ dark: '#446c28', pale: '#c4d870' }, (x, v, ax, m, k) => (m !== 'body' ? undefined : urukwrinkle(ax, v) ? 'pale' : k < 0.2 ? 'dark' : undefined));
const urukartasagi = urukpaint({ deep: '#3c6478', mid: '#4484ac', white: '#e4f0f0' }, (x, v, ax, m, k) => (m !== 'body' ? undefined : urukwrinkle(ax, v) && x < 0 ? 'white' : x > 0.04 && v > -0.14 ? 'deep' : k < 0.2 ? 'mid' : undefined));
const urukartcyber = urukpaint({ plum: '#8c2c84', pale: '#f888b0' }, (x, v, ax, m, k) => (m !== 'body' ? undefined : urukwrinkle(ax, v) ? 'pale' : k < 0.2 ? 'plum' : undefined));
const urukartbeans = urukpaint({ rust: '#d85c1c', pale: '#f8d080' }, (x, v, ax, m, k) => (m !== 'body' ? undefined : urukwrinkle(ax, v) ? 'pale' : k < 0.18 ? 'rust' : undefined));
const urukartvlad = urukpaint({ red: '#b02c28', blood: '#d83430', pale: '#c4bcb8' }, (x, v, ax, m, k) => {
  if (m === 'tusk') return v < -0.58 + 0.05 * sin(x * 30) ? 'blood' : undefined;
  if (m !== 'body') return;
  return urukwrinkle(ax, v) ? 'pale' : disc(ax - 0.38, v + 0.2 - 0.3 * (ax - 0.38), 0.42, 0.26) + 0.3 * (0.4 - k) < 0 ? 'red' : undefined;
});

// Frogs, seen from above: x across the back, y along it.
const coquibred = { paints: { ink: '#2c2830' }, mark(x, y, z, m) {
  if (m !== 'frog' || z < 1.06) return undefined;
  return min(disc(x + 0.12, y + 0.62, 0.055, 0.06), disc(x - 0.06, y + 0.56, 0.06, 0.06), disc(x + 0.02, y + 0.36, 0.075, 0.07), line(x, y, 0.2, -0.22, 0.12, 0.1, 0.05), line(x, y, 0.12, -0.04, 0.36, 0.0, 0.06),
    line(x, y, -0.26, -0.2, -0.2, 0.16, 0.065), line(x, y, -0.2, 0.1, -0.04, 0.28, 0.06), line(x, y, 0.2, 0.3, 0.24, 0.56, 0.06), line(x, y, -0.34, 0.34, -0.2, 0.56, 0.06), disc(abs(x) - 0.55, y + 0.1, 0.06, 0.05)) < 0 ? 'ink' : undefined;
} };

const coquiskull = { paints: { ink: '#26242e' }, mark(x, y, z, m) {
  if (m !== 'frog' || z < 1.02) return undefined;
  const ax = abs(x), w = y - 0.02, head = min(disc(x, w - 0.06, 0.34, 0.27), rect(x, w + 0.22, 0.19, 0.13, 0.05));
  if (head < 0) return min(disc(ax - 0.15, w - 0.03, 0.085, 0.1), poly(ax, w, [0, -0.06, 0.06, -0.16, 0, -0.14])) < 0 || (w < -0.24 && abs(ax - 0.07) < 0.022) ? 'ink' : undefined;
  return head < 0.085 || min(disc(ax - 0.17, y + 0.56, 0.055, 0.055), disc(ax - 0.42, y - 0.3, 0.06, 0.09), disc(x, y - 0.62, 0.09, 0.07)) < 0 ? 'ink' : undefined;
} };

const coquisunflower = { paints: { petal: '#ffe04c', seed: '#7c4420' }, mark(x, y, z, m) {
  if (m !== 'body' || y > -0.5 || abs(x) > -y) return undefined;
  const p = x + 0.08, q = (z - 0.42) * 1.05, r = hypot(p, q);
  return r < 0.15 ? 'seed' : r < 0.27 + 0.07 * cos(atan2(q, p) * 11) ? 'petal' : undefined;
} };

const mazardrose = face({ line: '#e45cb4' }, (x, v, ax, m) => {
  if (m !== 'eye') return undefined;
  const p = ax / 1.13 - 0.35, q = (v - 0.01) / 1.06 - 0.12, r = hypot(p, q);
  return abs(r - 0.15) < 0.024 || r < 0.13 && min(line(p, q, -0.1, 0.02, 0.03, -0.04, 0.02), line(p, q, 0.01, 0.12, 0.03, -0.04, 0.02), line(p, q, 0.03, -0.04, 0.05, -0.12, 0.02)) < 0 ? 'line' : undefined;
});

const mazardcash = face({ green: '#1c8c50', gold: '#dc9c24' }, (x, v, ax, m) => {
  if (m === 'tooth') return x > 0.27 && x < 0.45 && v > -0.46 ? 'gold' : undefined;
  if (m !== 'eye') return undefined;
  const p = (ax / 1.13 - 0.35) * (x > 0 ? 1 : -1), q = (v - 0.01) / 1.06 - 0.12;
  return stroke(p, q, [0.1, 0.09, -0.06, 0.11, -0.1, 0.05, 0.1, -0.04, 0.06, -0.11, -0.1, -0.1], 0.03) < 0 || abs(p) < 0.02 && abs(q) < 0.18 ? 'green' : undefined;
});

const oleecarrot = face({ leaf: '#2c7c50', pink: '#f05ca4' }, (x, v, ax, m) => {
  if (m === 'horn') return poly(ax - 0.44, v, [-0.055, 0.98, 0.0, 1.26, 0.06, 0.98]) < 0 ? 'pink' : undefined;
  return m === 'cheek' && ax > 0.53 || m === 'face' && x > 0.58 && x < 0.68 && abs(v + 0.36) < 0.09 ? (x > 0 ? 'leaf' : undefined) : undefined;
});

const oathanastacia = { paints: { olive: '#7c8450', dot: '#ece8c8', wine: '#74283c', gold: '#a88c3c', pink: '#e8a49c' }, mark(x, y, z, m) {
  const ax = abs(x);
  if (m === 'hand' || m === 'sleeve') return undefined;
  if (y < -0.62 || z < 0.8) return z < 0.98 && ax > 0.9 && y > -0.6 ? undefined : noise(x * 6, y * 6, z * 6, 4) > 0.58 ? 'wine' : undefined;
  if (line(ax, y, 0.02, -0.58, 0.1, -0.26, 0.045) < 0) return 'pink';
  const w = y - 0.42 * ax;
  if (abs(w - 0.02) < 0.04 && sin(x * 42) > 0) return 'dot';
  if (w > -0.62 && w < 0.24) return 'olive';
  return abs(y - 0.68 + 0.5 * x * x) < 0.05 && sin(x * 30) > -0.3 && ax < 0.42 ? 'gold' : undefined;
} };

const oathkandy = { paints: { pink: '#f88078', deep: '#f46058', white: '#fcf0ee' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.8) return undefined;
  const e = max(abs(x), abs(y - 0.02)) + 0.07 * sin(x * 13) + 0.06 * sin(y * 11 + 1);
  return e > 0.66 ? 'white' : e > 0.44 ? 'pink' : 'deep';
} };

const oathdingy = { paints: { olive: '#8c8c54', rust: '#9c6c3c' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.85) return undefined;
  if (abs(y + 0.36 - 0.62 * abs(x)) < 0.04) return 'olive';
  return abs(y - 0.66 + 0.4 * x * x) < 0.04 && sin(x * 26) > -0.4 && abs(x) < 0.4 ? 'rust' : undefined;
} };

const hamstercross = face({ silver: '#4c5058' }, (x, v, ax, m) => (m === 'face' || m === 'lid') && min(line(ax, v, 0.36, 0.36, 0.76, -0.04, 0.05), line(ax, v, 0.74, 0.34, 0.36, 0.0, 0.05)) < 0 ? 'silver' : undefined);

const hamsterlash = face({ ink: '#20242c' }, (x, v, ax, m) => (m === 'face' || m === 'lid') && line(ax, v, 0.3, 0.26, 0.68, 0.06, 0.045) < 0 ? 'ink' : undefined);

const hamsterclown = face({ ink: '#242028', red: '#e03830' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'lid') return undefined;
  if (disc(ax - 0.46, v - 0.2, 0.26, 0.2) < 0.03 * sin(ax * 50)) return 'ink';
  return v < -0.12 && abs(v + 0.36 - 0.42 * ax * ax) < 0.1 + 0.03 * sin(ax * 9) && ax < 0.82 ? 'red' : undefined;
});

const hamstercheek = face({ red: '#dc3038' }, (x, v, ax, m) => m === 'face' && disc(ax - 0.62, v + 0.36, 0.16, 0.16) < 0 ? 'red' : undefined);

const oinkHeart = (x, v, k) => { const a = abs(x) / k, b = v / k; return min(hypot(a - 0.45, b - 0.3) - 0.5, poly(a, b, [0, 0.4, 0.86, 0.02, 0, -1])) * k; };

const oinkcow = face({ ink: '#242228', white: '#f4f2f0' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'cheek' && m !== 'hoof') return undefined;
  const p = x + 0.42, q = v - 0.24;
  if (disc(p, q, 0.17, 0.2) < 0) return 'white';
  if (min(disc(p + 0.02, q - 0.06, 0.27, 0.28), disc(p + 0.18, q - 0.1, 0.2, 0.16), disc(p - 0.02, q + 0.22, 0.16, 0.12)) < 0) return 'ink';
  return min(oinkHeart(x - 0.64, v + 0.28, 0.15), disc(x - 0.16, v - 0.9, 0.24, 0.12), disc(x - 0.62, v + 0.86, 0.13, 0.12), disc(x + 0.74, v + 0.44, 0.17, 0.05)) < 0 ? 'ink' : undefined;
});

const oinkvalentine = face({ red: '#dc3444', white: '#f8f0f0', ink: '#2c2026', pink: '#f4a0b0' }, (x, v, ax, m) => {
  if (m === 'ear') return v < 0.72 + 0.5 * (ax - 0.7) ? 'pink' : undefined;
  if (m === 'cheek') return x < 0 ? (min(line(x, v, -0.62, -0.23, -0.62, -0.41, 0.024), line(ax, v, 0.58, -0.23, 0.66, -0.23, 0.02), line(ax, v, 0.58, -0.41, 0.66, -0.41, 0.02)) < 0 ? 'white' : undefined) : (stroke(x, v, [0.56, -0.24, 0.56, -0.38, 0.62, -0.42, 0.68, -0.38, 0.68, -0.24], 0.024) < 0 ? 'white' : undefined);
  if (m !== 'body') return undefined;
  const h = oinkHeart(x, v + 0.42, 0.13);
  if (h < 0) return 'white';
  if (h < 0.035) return 'ink';
  if (oinkHeart(x - 0.2, v - 0.76, 0.12) < 0) return 'red';
  return min(line(x, v, 0.42, 0.02, 0.6, 0.06, 0.025), line(x, v, 0.52, 0.12, 0.5, -0.04, 0.025)) < 0 ? 'white' : undefined;
});

const oinkjustice = face({ moon: '#f4c830', ink: '#2c2024' }, (x, v, ax, m) => {
  if (m !== 'body') return undefined;
  if (disc(x, v - 0.64, 0.12) < 0 && disc(x + 0.06, v - 0.67, 0.1) > 0) return 'moon';
  return poly(ax, v, [0.28, 0.3, 0.5, 0.42, 0.56, 0.24, 0.42, 0.24]) < 0 ? 'ink' : undefined;
});

const oinkserika = face({ ink: '#28262a', white: '#f4f2ee' }, (x, v, ax, m) => {
  if (m === 'hoof') return x < 0 ? 'white' : undefined;
  if (m !== 'body' && m !== 'cheek') return undefined;
  const r = hypot(ax - 0.66, v + 0.26);
  if (r < 0.055 || abs(r - 0.12) < 0.028 || abs(r - 0.21) < 0.035) return 'ink';
  const p = x - 0.42, q = v - 0.24, e = hypot(p, q);
  return abs(e - 0.2) < 0.032 && (p < 0.04 && q > -0.02 || p > 0.06 && q < 0.02) ? 'white' : undefined;
});

const monstarespots = face({ lilac: '#a88cd4' }, (x, v, ax, m) => m === 'body' && min(disc(x - 0.84, v + 0.18, 0.16, 0.2), disc(x + 0.86, v + 0.1, 0.12, 0.14), poly(ax, v, [0.62, -0.96, 0.84, -0.56, 1.1, -0.96])) < 0 ? 'lilac' : undefined, -0.4);

const monstaremech = face({ ink: '#28242c' }, (x, v, ax, m) => m === 'horn' && v < 0.8 ? 'ink' : undefined, -0.6);

const monstareodd = face({ violet: '#7450c4', green: '#28a05c' }, (x, v, ax, m) => x < 0 ? undefined : m === 'eye' ? 'violet' : m === 'iris' ? 'green' : undefined);

// --- Luna Keycaps: Cat Bento: what is in the box
const bentosushi = { paints: { nori: '#1f1e22', rice: '#f6f5f1', carrot: '#e8582c', corn: '#f4c430', salmon: '#f08438', tuna: '#d82c30', pea: '#74c83c' }, mark(x, y, z, m) {
  if (m === 'body' && z > 0.86 && abs(rect(x, y + 0.02, 0.67, 0.7, 0.16)) < 0.045 && y < 0.5) return 'nori';
  if (m === 'first' || m === 'second') { const v = y + (m === 'first' ? 0.13 : 0.47), u = x + 0.33, r = hypot(u, v * 1.15); return r < 0.13 ? (v > 0.02 ? 'carrot' : u > 0 ? 'corn' : 'nori') : r < 0.2 ? 'rice' : undefined; }
  if (m === 'third') return x > 0.38 ? 'pea' : disc(x - 0.2, y + 0.13, 0.1, 0.11) < 0 ? 'nori' : 'rice';
  if (m === 'fourth') return x < 0.24 ? 'tuna' : sin((y + 0.4 * x) * 34) > 0.35 ? 'rice' : 'salmon';
} };
const bentocalcifer = { paints: { yolk: '#fcc01c', nori: '#2a2024', char: '#6c2418', white: '#f8f4ec', ink: '#1c1618', lip: '#b01c18' }, mark(x, y, z, m) {
  if (m === 'third') return disc(x - 0.32, y + 0.13, 0.12, 0.09) < 0 ? 'yolk' : undefined;
  if (m === 'fourth') return disc(x - 0.32, y + 0.47, 0.12, 0.09) < 0 ? 'yolk' : undefined;
  if (m === 'first' || m === 'second') return abs(x + 0.35 + 0.03 * sin(y * 20)) < 0.025 || noise(x * 9, y * 9, z * 9, 2) > 0.66 ? 'char' : undefined;
  if (z > 0.93 && y < 0.02 && y > -0.72 && abs(x) < 0.66) return 'nori';
  if (y < -0.7 && z < 0.8) { const e = hypot(abs(x) - 0.22, z - 0.56); return e < 0.04 ? 'ink' : e < 0.1 ? 'white' : disc(abs(x) - 0.09, z - 0.32, 0.13, 0.055) < 0 ? 'lip' : undefined; }
} };
const bentodimsum = { paints: { wrap: '#ecc430', roe: '#f47c38', stripe: '#a87438', heart: '#8c5c40' }, mark(x, y, z, m) {
  if (m === 'third') { const r = hypot(x - 0.3, (y + 0.12) * 1.3); return r < 0.09 ? 'roe' : r > 0.23 ? 'wrap' : undefined; }
  if (m !== 'body') return;
  if (y < -0.7 && min(disc(abs(x) - 0.07, z - 0.72, 0.09, 0.06), abs(x) + abs(z - 0.66) - 0.12) < 0) return 'heart';
  if (abs(x) > 0.76 && abs(y - 0.02) < 0.24 && abs(abs(y - 0.02) - 0.1) < 0.035 && z > 0.5) return 'stripe';
} };
const bentomoms = { paints: { cream: '#fce4f0', heart: '#e464ac', star: '#fcd034', ink: '#26242c', gold: '#d8a430' }, mark(x, y, z, m) {
  if (m === 'first' || m === 'second') { const u = x + 0.33, v = y + 0.3, a = atan2(v, u), r = hypot(u, v * 0.8); return min(disc(abs(u) - 0.06, v - 0.05, 0.085, 0.08), abs(u) + abs(v + 0.02) - 0.14) < 0 ? 'heart' : r > 0.2 && sin(a * 9) > 0.35 ? 'cream' : undefined; }
  if (m === 'fourth') return hypot(abs(x - 0.32) - 0.08, y + 0.47) < 0.036 || hypot(x - 0.32, y + 0.55) < 0.026 ? 'ink' : disc(x - 0.3, y + 0.33, 0.1, 0.07) < 0 ? 'star' : undefined;
  if (m === 'third') return hypot(x - 0.46, y + 0.11) < 0.09 ? 'star' : undefined;
  if (m === 'body' && y < -0.75 && abs(disc(x, z - 0.62, 0.26, 0.09)) < 0.035) return 'gold';
  if (z > 0.95 && m === 'body' && hypot(abs(x) - 0.42, y - 0.18) < 0.07) return 'heart';
} };
const bentotea = { paints: { face: '#ecebee', violet: '#8c5cb4', lime: '#8cd428', choc: '#6c3828', crepe: '#ecd040', edge: '#b89428' }, mark(x, y, z, m) {
  if (m === 'body') { if (z < 0.9) return; if (disc(x, y - 0.19, 0.36, 0.15) < 0) return hypot(abs(x) - 0.2, y - 0.32) < 0.04 ? 'violet' : 'face'; if (x > 0.02 && y < 0 && y > -0.75 && x < 0.62) return y > -0.75 + 1.2 * max(0, x - 0.1) ? 'crepe' : undefined; return; }
  if (m === 'first') return x > -0.34 ? 'lime' : undefined;
  if (m === 'second') return y < -0.47 ? 'choc' : noise(x * 12, y * 12, z * 12, 4) > 0.62 ? 'choc' : undefined;
  if (m === 'third' || m === 'fourth') return noise(x * 14, y * 14, z * 14, 4) > 0.7 ? 'edge' : 'crepe';
} };

// --- MUBAI: Fluid Corrosion Mask: the colour of the word on the brim and the spiral on each headphone
const corrosionSpiral = (x, y, z) => { const a = abs(x) - 0.88, b = y + 0.02, c = z - 0.54, p = 0.33 * a + 0.94 * b, q = 0.135 * b + 0.907 * c - 0.385 * a, r = hypot(p, q), k = r / 0.135 - atan2(q, p) / (2 * PI); return r < 0.37 && k - floor(k) < 0.48; };
const corrosion = (word, spiral, more = {}, extra = () => undefined) => ({ paints: { word, spiral, ...more }, mark(x, y, z, m) {
  if (m === 'disc') return corrosionSpiral(x, y, z) ? 'spiral' : undefined;
  if (m === 'word') return 'word';
  return extra(x, y, z, m);
} });
const CORROSION_LOVIN = [[0, 1, 0, -1], [0.7, -0.9, 0.7, 0, 1.5, 0, 1.5, -0.9, 0.7, -0.9], [2.2, 0.05, 2.6, -0.95, 3.0, 0.05], [3.7, 0, 3.7, -0.95], [3.7, 0.8, 3.7, 0.75], [4.4, -0.95, 4.4, 0.05, 5.2, 0, 5.2, -0.95], [5.8, 1, 5.8, 0.6], [6.4, 0, 6.4, -0.95], [6.4, 0.8, 6.4, 0.75], [7.3, 0.8, 7.3, -0.9, 7.6, -0.95], [7.0, 0.1, 7.7, 0.1]];
const corrosionMcWord = (x, v) => CORROSION_LOVIN.some((p) => stroke((x + 0.55) / 0.142, (v - 0.66) / 0.14, p, 0.2) < 0);
const corrosionmc = { paints: { gold: '#f8d030', white: '#f0eeea', red: '#d0202c' }, mark(x, y, z, m) {
  if (m === 'disc') return corrosionSpiral(x, y, z) ? 'white' : undefined;
  if (m === 'brim' || m === 'word') return N(y, z) > 0.4 && corrosionMcWord(x, V(y, z)) ? 'gold' : m === 'word' ? 'red' : undefined;
  if (m === 'body' && y < -0.6 && z < 0.5) { const u = x - 0.02, w = z - 0.24, o = disc(u, w, 0.2, 0.17); if (o < 0) return abs(hypot(abs(u) - 0.05, (w + 0.05) * 0.5) - 0.05) < 0.018 && w > -0.06 ? 'gold' : 'red'; return abs(u) < 0.06 ? 'red' : undefined; }
} };
const corrosionhfo = corrosion('#f0c020', '#d8dcf0');
const corrosion2077 = corrosion('#d468cc', '#e8284c');
const corrosionwhite = corrosion('#c8c8cc', '#b02824');
const corrosiontoxic = corrosion('#e0e0dc', '#b8d428');

// --- Psycho Keycaps: Kathuloo
const kathuloopharaoh = { paints: { ink: '#231d1c' }, mark(x, y, z, m) { const a = abs(x); if (m === 'brow' && V(y, z) > 0.1 && a > 0.44 && a < 0.86) { const k = (a - 0.44) / 0.14; return k - floor(k) < 0.5 ? 'ink' : undefined; } } };
const kathuloobluegene = { paints: { deep: '#184c9c' }, mark(x, y, z, m) { if (m === 'body') return 'deep'; } };
const kathuloobudgie = { paints: { teal: '#3c9cac', gold: '#f4c42c' }, mark(x, y, z, m) { if (m !== 'arm') return; const h = noise(x * 2.6, V(y, z) * 5, 1, 9); return abs(x) < 0.42 ? undefined : h > 0.56 ? 'teal' : h < 0.42 ? 'gold' : undefined; } };

// --- Bludgeoned Kaps: Polyphemus
const polyphemusblud = { paints: { blood: '#c01c38' }, mark(x, y, z, m) { if (m === 'skin' && (hypot(x + 0.6, y - 0.6) < 0.13 || noise(x * 9, y * 9, z * 9, 11) > 0.76)) return 'blood'; } };
const polyphemusgold = { paints: { gold: '#ece04c' }, mark(x, y, z, m) { const v = V(y, z); if ((m === 'skin' || m === 'lid') && (x > 0.35 + 0.12 * sin(v * 9) - (v < 0.05 ? 0.5 : 0))) return 'gold'; if (m === 'gum' && x > 0.05) return 'gold'; } };

// --- Emotikeys: Frowny: the picture behind the face
const frownymoon = { paints: { moon: { c: ['#b4b4b4', '#d8d8d4', '#8c8c8c'], mix: 'marble', scale: 1.6 }, ice: '#dcdcd8' }, mark(x, y, z, m) {
  if ((m === 'face' || m === 'lip') && disc(x - 0.2, y - 0.26, 0.46, 0.46) < 0) return 'moon';
  if (m === 'body' && z < 0.95 && (noise(x * 14, y * 14, z * 14, 3) > 0.8 || (x > 0.7 && abs(y - 0.15 + 0.4 * (z - 0.5) + 0.08 * sin(z * 20)) < 0.05))) return 'ice';
} };
const frownydia = { paints: { ink: '#2a2a30', white: '#ecebe6', pink: '#e868a0', teal: '#48bcb0', gold: '#f0b83c', violet: '#8468b0' }, mark(x, y, z, m) {
  const a = abs(x), w = y - 0.04;
  if (m === 'stitch') return ['pink', 'gold', 'teal', 'white'][floor((x + y + 3) * 7) % 4];
  if (m === 'face' || m === 'lip') return disc(x, w - 0.07, 0.06, 0.09) < 0 ? 'ink' : w > 0.38 && line(a, w, 0.1, 0.44, 0.24, 0.6, 0.03) < 0 ? 'violet' : abs(x) < 0.026 && w > 0.3 && w < 0.6 ? 'gold' : disc(x, w - 0.12, 0.6, 0.6) > 0 ? 'ink' : undefined;
  if (m !== 'body' || z > 0.93) return;
  if (y < -0.7) { if (min(rect(x, z - 0.52, 0.045, 0.24, 0.02), rect(x, z - 0.6, 0.16, 0.045, 0.02)) < 0) return 'white'; }
  const [p, q] = a > abs(y) ? [y, z] : [x, z], i = floor(p * 4), j = floor(q * 4), h = noise(i * 3.7, j * 5.1, 1, 8), u = p * 4 - i - 0.5, t = q * 4 - j - 0.5, b = h * 9;
  if (disc(u * cos(b) + t * sin(b), t * cos(b) - u * sin(b), 0.42, 0.22) < 0) return ['pink', 'teal', 'gold', 'violet', 'white'][floor(h * 83) % 5];
} };
const frownyrosary = { paints: { ink: '#1c1b1d', chalk: '#e8e8e4', horn: '#2c2c2e' }, mark(x, y, z, m) {
  const a = abs(x), w = y - 0.04;
  if (m === 'eye') return line(a, w, 0.18, 0.33, 0.46, 0.18, 0.024) < 0 || disc(a - 0.3, w - 0.2, 0.07, 0.06) < 0 ? 'ink' : undefined;
  if (m === 'face') return stroke(x, w, [-0.22, 0.44, -0.28, 0.66, -0.11, 0.54, 0, 0.69, 0.11, 0.54, 0.28, 0.66, 0.22, 0.44, -0.22, 0.44], 0.022) < 0 ? 'chalk' : stroke(a, w, [0.42, 0.44, 0.53, 0.52, 0.5, 0.66], 0.05) < 0 ? 'horn' : undefined;
  if (m !== 'body' || y > -0.7) return;
  const s = z - 0.86 - 0.14 * x * x; const k = x * 7.5;
  if (min(rect(x, z - 0.46, 0.035, 0.2, 0.01), rect(x, z - 0.52, 0.11, 0.035, 0.01)) < 0 || (abs(s + 0.1 * (0.7 - a)) < 0.03 && abs(k - round(k)) < 0.3)) return 'ink';
} };
const frownysimp = { paints: { white: '#ecdce4', ink: '#231a22', red: '#d85048', chalk: '#f0c4d4', deep: '#5c3470' }, mark(x, y, z, m) {
  const w = y - 0.04;
  if (m === 'face' || m === 'lip') { const i = floor(x * 4.2 + 0.5 * (floor(w * 4.6) & 1)), j = floor(w * 4.6), u = x * 4.2 + 0.5 * (j & 1) - i - 0.5, t = w * 4.6 - j - 0.5, r = hypot(u, t); return r < 0.17 ? 'ink' : r < 0.42 ? 'white' : noise(x * 4, y * 4, 1, 5) > 0.52 ? 'red' : undefined; }
  if (m === 'rim' && y < -0.35 && abs(x) > 0.2 && noise(x * 9, y * 9, z * 9, 4) > 0.4) return 'red';
  if (m === 'body') { if (y < -0.7 && z > 0.72 && abs(x) > 0.15 && noise(x * 13, 1, z * 5, 4) > 0.5) return 'red'; if (y < -0.7 && stroke(x, z - 0.44, [-0.17, 0, 0.17, 0, 0, 0, 0.1, 0.11, 0, 0, 0.1, -0.11, 0, 0, -0.1, 0.11, 0, 0, -0.1, -0.11], 0.028) < 0) return 'chalk'; if (abs(x) > 0.75 && z > 0.7 - 0.12 * (sin(y * 14) > 0.2 ? 1 : 0)) return 'chalk'; }
} };
const frownypatina = { paints: { brass: { c: '#d8a83c', metal: true }, steel: { c: '#c4c4bc', metal: true }, dark: '#5c4c34', glass: '#e8dcb0' }, mark(x, y, z, m) {
  const w = y - 0.04;
  if (m !== 'face' && m !== 'lip' && m !== 'eye') return;
  for (const [a, b, r, k] of [[-0.31, 0.26, 0.31, 16], [0.29, 0.18, 0.25, 13]]) { const p = x - a, q = w - b, d = hypot(p, q) + 0.018 * (sin(atan2(q, p) * k) > 0 ? 1 : 0); if (abs(d - r) < 0.035) return 'brass'; if (abs(d - r) < 0.055) return 'dark'; }
  if (m === 'eye') return;
  if (hypot(abs(x) - 0.48, w - 0.6) < 0.05) return 'steel';
  const h = noise(x * 6, w * 6, 1, 12); return h > 0.64 ? 'dark' : h < 0.34 ? 'steel' : undefined;
} };

// --- Kapsule Lab: Kurt
const kurtmatcha = { paints: { leaf: '#a8dc74', blush: '#9c8c58', cream: '#e8ecb4' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z); if (z < 0.16) return 'cream'; if (N(y, z) > 0 && (disc(x - 0.2, v - 0.86, 0.14, 0.065) < 0 || disc(x - 0.42, v - 0.84, 0.12, 0.07) < 0)) return 'leaf'; if (N(y, z) > 0 && disc(abs(x) - 0.76, v - 0.34, 0.12, 0.06) < 0) return 'blush'; } };
const kurtstripes = (c) => ({ paints: { blush: c }, mark(x, y, z, m) { if (m !== 'body' || N(y, z) < 0) return; const p = abs(x) - 0.7 - 0.35 * (V(y, z) - 0.31), k = p / 0.14; if (abs(V(y, z) - 0.31) < 0.1 && abs(k) < 1.35 && abs(k - round(k)) < 0.27) return 'blush'; } });
const kurttangerine = kurtstripes('#fce4d4');
const kurtreindeer = { paints: { gold: { c: '#e0b02c', metal: true } }, mark(x, y, z, m) { if (m === 'body' && V(y, z) > 0.45 && noise(x * 6, y * 6, z * 6, 14) > 0.68) return 'gold'; } };
const kurtnoface = { paints: { violet: '#7438b8' }, mark(x, y, z, m) { if (m !== 'body' || N(y, z) < 0) return; const a = abs(x) - 0.6, v = V(y, z) - 0.22; if ((v > 0.57 && v < 0.84 && abs(a) < 0.1 * (0.84 - v) / 0.27) || (v < 0.17 && v > -0.1 && abs(a) < 0.085 * (v + 0.1) / 0.27)) return 'violet'; } };

// --- RADcaps: Reticent Evil
const reticentdime = { paints: { milk: { c: '#f4ecf4', matte: true } }, mark(x, y, z, m) { const v = V(y, z); if (N(y, z) < 0) return; if (m === 'body' && v < -0.12 && abs(x) > 0.2 && abs(x) < 0.72) return 'milk'; if (m === 'hide' && v > -0.75 && abs(x) > 0.25 && noise(x * 4, y * 4, z * 4, 6) > 0.52) return 'milk'; } };
const reticentband = (c, a, b, low) => ({ paints: { stripe: { c, matte: true } }, mark(x, y, z, m) { if (N(y, z) < 0 || (m !== 'body' && m !== 'hide')) return; const v = V(y, z), w = 0.05 * sin(v * 13); if (v < 0.62 && v > low && x > a + w && x < b + w) return 'stripe'; } });
const reticentashes = reticentband('#c42c44', 0.24, 0.66, -0.62), reticentwilliam = reticentband('#f0ece0', 0.22, 0.72, -1.2);
const reticentvermillion = { paints: { mint: { c: '#a4dcc0', matte: true } }, mark(x, y, z, m) { const v = V(y, z); if (N(y, z) < 0) return; if (m === 'body' && v < -0.1 && abs(x) > 0.16 && abs(x) < 0.74) return 'mint'; if (m === 'hide' && ((x > 0.18 && x < 0.5 + 0.06 * sin(v * 12)) || x < -0.72)) return 'mint'; } };

// --- Raw Studio: Chompy
const chompyDots = (x, y, z, k, seed) => { const a = atan2(x, -y) * k, b = z * k * 1.1, i = floor(a), j = floor(b), h = noise(i * 3.3, j * 4.7, 1, seed), g = noise(i * 5.9, j * 2.3, 2, seed); return hypot(a - i - 0.3 - 0.4 * h, b - j - 0.3 - 0.4 * g) < 0.12 + 0.32 * h ? 1 + (floor(g * 91) & 1) : 0; };
const chompySide = (x, y, z) => abs(x) > 0.62 || (z < 0.75 && abs(x) > 0.4) || y > 0.35;
const chompyog = { paints: { teal: '#34b4b4', orange: '#f06c34' }, mark(x, y, z, m) { if (m === 'body' && chompySide(x, y, z)) return [undefined, 'teal', 'orange'][chompyDots(x, y, z, 3.4, 5)]; } };
const chompypurple = { paints: { lilac: '#a484c8' }, mark(x, y, z, m) { if (m === 'body' && chompySide(x, y, z) && chompyDots(x, y, z, 3.4, 5)) return 'lilac'; } };
const chompycyan = { paints: { deep: '#1c8ca4' }, mark(x, y, z, m) { if (m === 'body' && chompySide(x, y, z) && chompyDots(x, y, z, 3.4, 5)) return 'deep'; } };
const chompywarboys = { paints: { white: '#e4dcd8', dust: '#c49c84' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z); if (N(y, z) < 0.2) return; if (disc(x, v + 0.12, 0.66, 0.5) < 0.03 * sin(x * 20)) return 'white'; if (v < -0.3 && noise(x * 4, y * 4, z * 4, 5) > 0.45) return 'dust'; } };
const chompyunder = { paints: { bone: '#ece0c8', gap: '#5c4c44', orange: '#f49c2c', violet: '#8c60b4', petal: '#f07c74', sun: '#f8c42c', teal: '#30b4b0' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), right = x > 0.02 * sin(v * 20);
  if (right && (m === 'horn' || m === 'stripe' || m === 'hand' || m === 'foot')) return 'bone';
  if (m === 'stripe') return 'orange'; if (m === 'hand') return 'violet';
  if (right && m === 'eye') return 'gap'; if (right && (m === 'iris' || m === 'pupil')) return undefined; if (right && m === 'tongue') return 'gap';
  if (m !== 'body') return;
  const e = hypot(x, v - 0.5); if (n > 0.4 && e < 0.33 + 0.03 * sin(atan2(v - 0.5, x) * 10)) return right ? 'sun' : 'petal';
  if (right) return (n < 0.75 || v < -0.45) && sin(v * 26 + 5 * noise(x * 3, y * 3, z * 3, 2)) > 0.82 ? 'gap' : 'bone';
  if (chompySide(x, y, z) || v < -0.4) { const k = chompyDots(x, y, z, 3.0, 9); return k === 1 ? 'orange' : k === 2 ? 'violet' : undefined; }
} };

// --- alheckz: Gobblin
const gobblincovalent = { paints: { ember: '#fc9424' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'nose') return; const v = V(y, z), a = abs(x); if (N(y, z) > 0 && (abs(disc(a - 0.4, v - 0.54, 0.21, 0.17)) < 0.025 || (m === 'body' && stroke(a, v, [0.02, 0.62, 0.2, 0.62, 0.2, 0.34, 0.02, 0.3], 0.03) < 0) || line(a, v, 0.04, 0.68, 0.36, 0.78, 0.022) < 0)) return 'ember'; } };

// Gooey Keys: Imperial. Pink running into teal, spattered with yellow.
const imperialspeck = speck(['spot'], 6, 0.2, 5);
const imperialyurm = { paints: { teal: '#2cb8c4', spot: '#ecdc34', deep: '#14808c', plum: '#a03c94' }, mark(x, y, z, m) {
  if (imperialspeck(x, y, z)) return 'spot';
  if (x * 0.9 - y * 0.7 + (0.9 - z) * 0.35 + 1.3 * (noise(x * 2.2, y * 2.2, z * 2.2, 4) - 0.5) > 0.22) return m === 'gap' ? 'deep' : 'teal';
  if (m === 'gap') return 'plum';
} };

// KiyoKaps: Pengy. Eyes with a glint, an eye against evil on the belly, and the white, ragged face of a present bird.
const pengystar = face({ glint: '#f8f0f4' }, (x, v, ax, m) => { if (m === 'eye' && line(ax - 0.36, v - 0.38, 0, -0.06, 0, 0.07, 0.035) < 0) return 'glint'; });
const pengyevil = face({ white: '#f4f8fc', sky: '#5cb4f0', ink: '#1c3c94' }, (x, v, ax, m) => {
  const r = hypot(x, v - 0.02);
  if ((m === 'body' || m === 'belly') && r < 0.2) return r < 0.06 ? 'ink' : r < 0.12 ? 'sky' : 'white';
});
const pengydeli = face({ ink: '#1c1a20', snow: '#f8f8f8' }, (x, v, ax, m) => {
  if (m === 'body' || m === 'eye' || m === 'belly') {
    const e = disc(ax - 0.36, v - 0.38, 0.18, 0.21);
    if (e < 0) return e > -0.055 || line(ax, v, 0.36, 0.33, 0.36, 0.43, 0.035) < 0 ? 'ink' : 'snow';
    if (hypot(x, v + 0.16) < 0.09) return 'snow';
    const jag = 0.09 * abs(((ax * 3.4) % 1) - 0.5);
    if (v > 0.14 - 0.5 * max(0, 0.26 - ax) + jag && !(v > 0.62 + 1.2 * abs(x + 0.12))) return 'snow';
  }
}, 0);

// Phage Caps: Cycle (Encap). Spatters of dried red.
const encapspeck = speck(['blood'], 5, 0.17, 3);
const encapspecks = { paints: { blood: '#a83038' }, mark(x, y, z, m) { return m === 'body' || m === 'pan' || m === 'front' ? encapspeck(x, y, z) : undefined; } };

// Vice Caps: Laundry. Rugby stripes, a lumberjack's checks, and a monster's spots.
const laundryposh = { paints: { navy: '#3c2c80' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const w = y + 0.05 * x + 0.03 * sin(x * 5) + (x > 0 ? 0.08 : 0);
  if (min(abs(w - 0.62), abs(w - 0.14), abs(w + 0.36)) < 0.06) return 'navy';
} };
const laundryplaid = { paints: { black: '#2c2828', grey: '#6c5458' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const i = floor(x / 0.2 + 0.04 * sin(y * 7)) & 1, j = floor(y / 0.2 + 0.04 * sin(x * 7)) & 1;
  return i && j ? 'black' : i || j ? 'grey' : undefined;
} };
const laundryspots = [-0.66, 0.66, 0.14, -0.7, 0.2, 0.14, -0.16, 0.2, 0.15, -0.38, -0.5, 0.18, 0.72, 0.3, 0.16, 0.38, -0.29, 0.13, 0.69, -0.7, 0.14];
const laundrydots = { paints: { purple: '#8468b8' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  for (let i = 0; i < laundryspots.length; i += 3) if (hypot(x - laundryspots[i], y - laundryspots[i + 1]) < laundryspots[i + 2]) return 'purple';
} };

// NOT Caps: Float. Blue freckles.
const floatspeck = speck(['blue'], 7, 0.15, 9);
const floatspots = { paints: { blue: '#3ca0dc' }, mark(x, y, z, m) { return m.startsWith('side') ? undefined : floatspeck(x, y, z); } };

// Panduuh Caps: Blanks. A thorny ring with a dripping smiley in it, in black ink.
const panduuhomt = { paints: { ink: '#241c22' }, mark(x, y, z) {
  if (z < 0.95) return;
  const p = x - 0.05, q = y - 0.08, r = hypot(p, q), a = p + 0.03, b = q - 0.03;
  if (abs(r - 0.46) < 0.035) return 'ink';
  for (let i = -2; i < 3; i++) { const t = PI + i * 0.45, u = p * cos(t) + q * sin(t) - 0.46, w = q * cos(t) - p * sin(t); if (u > 0 && u < 0.2 && abs(w) < 0.12 * (1 - u / 0.2)) return 'ink'; }
  if (abs(hypot(a, b) - 0.24) < 0.03 || min(line(a, b, -0.12, -0.22, -0.12, -0.33, 0.025), line(a, b, 0.1, -0.22, 0.1, -0.36, 0.025)) < 0) return 'ink';
  if (min(line(a, b, -0.13, 0.12, -0.05, 0.04, 0.022), line(a, b, -0.13, 0.04, -0.05, 0.12, 0.022), line(a, b, 0.05, 0.12, 0.13, 0.04, 0.022), line(a, b, 0.05, 0.04, 0.13, 0.12, 0.022)) < 0) return 'ink';
  if (b < -0.03 && abs(hypot(a, b + 0.01) - 0.13) < 0.022) return 'ink';
} };

// The setting sun that hangs in the gate, and the pearls down the sides of the Taro.
const toriisun = { paints: { sun: '#c8e02c' }, mark(x, y, z, m) { if (m === 'body' && z > 0.9 && hypot(x, y + 0.04) < 0.16) return 'sun'; } };
const toriiDots = [-0.72, 0.22, 0.15, -0.42, 0.3, 0.09, -0.24, 0.16, 0.12, 0.08, 0.3, 0.15, 0.32, 0.12, 0.09, 0.6, 0.24, 0.16, 0.84, 0.44, 0.09, -0.6, 0.52, 0.08, 0.36, 0.5, 0.07, 0.68, 0.62, 0.1];
const toriipearls = { paints: { pearl: '#64469a' }, mark(x, y, z, m) {
  if (m !== 'body' || z > 0.9) return;
  const u = abs(x) > abs(y) ? -y : x;
  for (let i = 0; i < toriiDots.length; i += 3) if (disc(u - toriiDots[i], z * 1.05 - toriiDots[i + 1], toriiDots[i + 2], toriiDots[i + 2] * 0.85) < 0) return 'pearl';
} };

const mizheart = face({ heart: '#e01c24' }, (x, v, ax, m) => {
  const p = (x - 0.5) * 0.94 + (v + 0.3) * 0.34, q = (v + 0.3) * 0.94 - (x - 0.5) * 0.34;
  if (m === 'face' && min(disc(abs(p) - 0.085, q - 0.05, 0.1), poly(abs(p), q, [0, 0.08, 0.175, 0.02, 0, -0.2])) < 0) return 'heart';
});
const mizziggy = face({ ink: '#1f1c1e', flame: '#f0561c' }, (x, v, ax, m) => { if (m !== 'hat' && m !== 'crease') return; if (v > 0.1 && x > 0.46) return 'flame'; if (v > 0.1 && x > 0.35) return 'ink'; });

const apevampire = face({ blood: '#c81c28' }, (x, v, ax, m) => {
  if (m === 'muzzle' && (disc(x + 0.34, v + 0.62, 0.09, 0.11) < 0 || line(x, v, 0.4, -0.8, 0.44, -0.98, 0.05) < 0)) return 'blood';
  if (m === 'body' && ax > 0.55 && noise(x * 5, v * 4, 1, 5) > 0.68) return 'blood';
});
const apefiery = { paints: { soot: '#3c2c2c' }, mark(x, y, z, m) { const v = V(y, z); if ((m === 'body' && noise(x * 9, v * 9, z * 3, 4) + 0.3 * (abs(x) - 0.75) > 0.6) || (m === 'brow' && noise(x * 8, v * 8, 1, 6) > 0.7)) return 'soot'; } };

const voodooglaze = face({ violet: '#5c34a8', pink: '#e83cb4', white: '#f4eef0', green: '#2c8c3c', red: '#e0342c' }, (x, v, ax, m) => {
  if ((m === 'body' || m === 'lip') && v < -0.3 && disc(x, v + 0.8, 0.74 + 0.08 * sin(v * 17 + x * 5), 0.52 + 0.06 * sin(x * 13)) < 0) return 'violet';
  if (m === 'tongue' || m === 'mouth') { if (line(x, v, 0.06, -0.8, 0.18, -0.94, 0.055) < 0) return 'white'; if (line(x, v, 0.24, -0.68, 0.3, -0.8, 0.055) < 0) return 'green'; if (line(x, v, -0.22, -0.7, -0.14, -0.9, 0.06) < 0) return 'red'; }
});
const voodootiki = face({ yellow: '#f4bc20', red: '#d8241c', green: '#4ca82c', brown: '#4c2c20', white: '#f4f0ea', black: '#1c1a1c' }, (x, v, ax, m) => {
  if (m === 'hair') return v > 0.6 && ax > 0.4 && ax < 0.56 ? 'red' : ax < 0.17 ? 'green' : ax < 0.32 ? 'brown' : ax < 0.68 ? 'yellow' : 'brown';
  if (m === 'body' && v < -0.36) return disc(ax - 0.68, v + 0.76, 0.2, 0.24) < 0 ? 'brown' : 'green';
  if (m === 'tongue' || m === 'mouth') return v < -0.9 - 0.06 * sin(x * 21) && v > -1.04 && ax < 0.32 ? 'white' : 'black';
}, -0.4);
const voodoobeige = { paints: { blood: '#b0202c', ink: '#1c1a1c' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), p = abs(x) - 0.45, q = v + 0.01;
  if (m === 'eye' || m === 'pupil') return n > 0.3 && min(line(p, q, -0.11, -0.12, 0.11, 0.1, 0.045), line(p, q, -0.11, 0.1, 0.11, -0.12, 0.045)) < 0 ? 'ink' : undefined;
  if (m === 'body' || m === 'lip' || m === 'hair') return speck(['blood'], 8, 0.24, 5)(x, y, z);
} };

const lumbercorn = { paints: { rust: '#f05420', corn: '#f4b41c' }, mark(x, y, z) {
  const u = abs(x) > abs(y) ? y + 7 : x + 3, e = 0.26 * noise(u * 9, 1, 1, 3) + 0.1 * noise(u * 23, 1, 1, 5);
  return z < 0.27 + 0.4 * e ? 'corn' : z < 0.42 + e ? 'rust' : undefined;
} };
const lumbersire = { paints: { ink: '#22202a' }, mark(x, y, z, m) { if (m === 'top' && min(disc(x - 0.08, y - 0.4, 0.09), disc(x + 0.4, y + 0.14, 0.09), disc(x - 0.12, y + 0.42, 0.09)) < 0) return 'ink'; } };
const lumbermenace = { paints: { pink: '#f078c4' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const w = y - 0.05, r = hypot(x, w), a = atan2(w, x);
  if (r < 0.1 || (abs(r - 0.52) < 0.09 && (abs(a - 1.75) < 0.28 || abs(a + 1.95) < 0.34))) return 'pink';
} };

const nuggetstripes = { paints: { brown: '#5c3420' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'body' && N(y, z) > 0 && v > 0.3 && min(line(x, v, -0.26, 0.48, -0.18, 0.74, 0.07), line(x, v, 0.26, 0.48, 0.18, 0.74, 0.07), line(x, v, 0, 0.42, 0, 0.72, 0.06)) < 0) return 'brown';
} };

// Resin poured in ribbons: a slow wander (0 to 1), and thin wisps drawn along it.
const protoPour = (paints, k, seed, tilt, draw) => ({ paints, mark(x, y, z, m) {
  if (m !== 'top') return;
  const p = x * cos(tilt) + y * sin(tilt), q = y * cos(tilt) - x * sin(tilt);
  const a = noise(p * k, q * k * 0.6, 1, seed), b = noise(p * k + 5, q * k * 0.6 + 3, 2, seed + 1);
  const h = noise(p * k * 1.6 + a * 3, q * k * 0.5 + b * 2, 3, seed + 2), w = abs(((h * 5 + a * 2) % 1) - 0.5);
  return draw(x, y - 0.05, h, w, a);
} });
const protogreen = protoPour({ moss: '#3c9c20', leaf: '#74c024', sun: '#d4dc24', pale: '#f0f4a8' }, 1.8, 3, 0.5, (x, y, h, w) => {
  if (line(x + 0.06 * sin(y * 7), y, -0.18, 0.44, 0.24, -0.5, 0.045) < 0 || (w < 0.05 && x > -0.2)) return 'pale';
  return y + 0.9 * (h - 0.4) > 0.3 || h > 0.56 ? 'sun' : h > 0.4 || w < 0.16 ? 'leaf' : 'moss';
});
const protoink = protoPour({ ink: '#19181c', smoke: '#84868c', milk: '#f0f0ee', mist: '#c4c8ca' }, 1.8, 6, 0, (x, y, h, w) => {
  const e = abs(x + 0.08) - 0.17 - 0.5 * y * y - 0.24 * (h - 0.5);
  if (e < 0) return w < 0.1 ? 'mist' : 'milk';
  return e < 0.05 || (x < -0.3 && w < 0.09) ? 'smoke' : 'ink';
});
const protosky = protoPour({ deep: '#1440a4', blue: '#2474d4', pale: '#8cc4f0', white: '#f2f8fc' }, 1.9, 8, -0.5, (x, y, h, w) => {
  if (disc(x - 0.14, y + 0.04, 0.17 + 0.2 * (h - 0.5), 0.12) < 0 || w < 0.07) return 'white';
  return h > 0.58 || (w < 0.16 && y > 0) ? 'pale' : h > 0.44 ? 'blue' : 'deep';
});
const protorose = protoPour({ wine: '#8c1028', red: '#d0183c', pink: '#ee90a4', pale: '#f8dce0' }, 2.2, 5, 0.1, (x, y, h, w) => {
  if (disc(x - 0.12, y + 0.56, 0.17, 0.13) < 0) return w < 0.2 ? 'pink' : 'pale';
  if (disc(x - 0.2 - 0.1 * y, y, 0.12, 0.42) < 0) return 'wine';
  return w < 0.07 ? 'pale' : h > 0.68 || y < -0.58 ? 'pink' : h > 0.44 ? 'red' : 'wine';
});
const protodusk = protoPour({ sea: '#2c84cc', sky: '#5cb4e8', pale: '#bce0f4', rose: '#d83464', plum: '#9c5ca8' }, 1.9, 11, 1.2, (x, y, h, w) => {
  const e = y + 0.14 + 0.5 * (h - 0.5) + 0.1 * sin(x * 5);
  if (w < 0.06) return 'pale';
  return e > 0.1 ? (h > 0.5 ? 'sky' : 'sea') : e > 0 || (e < -0.2 && h > 0.44) ? 'plum' : 'rose';
});

const juggyshanshui = { paints: { chalk: '#d8d6d2' }, mark(x, y, z, m) {
  if (m !== 'body' || y > -0.6 || z > 0.86) return;
  const w = z - 0.5;
  if (min(stroke(x, w, [-0.72, 0.2, -0.7, -0.14, -0.3, -0.18], 0.032), stroke(x, w, [-0.52, 0.16, -0.51, -0.14], 0.03), stroke(x, w, [-0.34, 0.14, -0.31, -0.18], 0.032),
    stroke(x, w, [0.34, 0.2, 0.18, 0, 0.36, -0.16], 0.032), stroke(x, w, [0.48, 0.18, 0.76, -0.18], 0.032), stroke(x, w, [0.74, 0.16, 0.5, -0.16], 0.03)) < 0) return 'chalk';
} };

const arlocracks = face({ ink: '#1c1b1d' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  const p = ax + 0.02 * sin(v * 30);
  if (min(stroke(p, v, [0.78, -0.36, 0.62, -0.52, 0.48, -0.7, 0.44, -0.84], 0.032), stroke(p, v, [0.76, -0.64, 0.62, -0.52], 0.026), stroke(p, v, [0.3, -0.5, 0.24, -0.66, 0.3, -0.86], 0.028), stroke(p, v, [0.09, -0.8, 0.14, -1.0], 0.028), stroke(p, v, [0.72, 0.02, 0.56, 0.16], 0.026), stroke(p, v, [0.02, 0.1, 0.05, -0.08], 0.026)) < 0) return 'ink';
});
const arlonoface = face({ plum: '#842ca4' }, (x, v, ax, m) => { if (m === 'face' && (poly(ax, v, [0.42, 0.06, 0.74, -0.0, 0.6, 0.3]) < 0 || poly(ax, v, [0.42, -0.44, 0.66, -0.42, 0.62, -0.7, 0.52, -0.82]) < 0)) return 'plum'; });
const arloheart = face({ heart: '#7c1428' }, (x, v, ax, m) => {
  const p = x + 0.5, q = v + 0.6;
  if (m === 'face' && min(disc(abs(p) - 0.05, q - 0.04, 0.062), poly(abs(p), q, [0, 0.06, 0.108, 0.02, 0, -0.12])) < 0) return 'heart';
});
const arlowitch = face({ gold: '#d8a03c' }, (x, v, ax, m) => { if (m === 'face' && (poly(ax, v, [0.46, 0.06, 0.76, -0.02, 0.66, 0.26]) < 0 || line(ax, v, 0.2, -0.86, 0.28, -1.0, 0.05) < 0)) return 'gold'; });

const godricspots = face({ ink: '#1f1e1c' }, (x, v, ax, m) => { if (m === 'body' && min(disc(x - 0.02, v - 0.52, 0.17), max(disc(x, v - 0.94, 0.18, 0.12), -disc(x, v - 0.96, 0.09, 0.045)), disc(ax - 0.42, v - 0.62, 0.12, 0.13), disc(ax - 0.5, v - 0.94, 0.09, 0.07)) < 0) return 'ink'; }, -0.6);
const godriczeta = face({ blue: '#3ca4ec' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const w = v - 0.74, r = hypot(x, w * 1.1);
  if (r < 0.13 || abs(r - 0.33) < 0.035 || line(ax, w, 0.08, -0.06, 0.5, -0.24, 0.032) < 0 || line(x, w, 0, 0.1, 0, 0.4, 0.032) < 0) return 'blue';
  if (poly(x, w, [-0.66, -0.3, -0.44, -0.36, -0.5, -0.12]) < 0 || line(x, w, 0.38, -0.32, 0.52, -0.1, 0.03) < 0) return 'blue';
}, -0.6);
const godricryuk = face({ blue: '#2c4c94', ink: '#1c1b20' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (v > 0.62 + 0.24 * noise(x * 6, 1, 1, 4) + 0.1 * noise(x * 14, v * 3, 1, 7)) return 'blue';
  if (disc(ax - 0.36, v - 0.06, 0.34 + 0.09 * sin(v * 26), 0.15 + 0.05 * sin(ax * 22)) < 0) return 'ink';
}, -0.6);

// --- Lo-Ki Caps: the pictures on the tubes, and one bone ----------------------------------------------

const teleblankbone = { paints: { bone: '#dcdcd8', mist: '#74747c' }, mark(x, y, z, m) {
  if (m !== 'screen') return;
  const u = x + 0.06, w = y - 0.2 - 0.25 * (x + 0.06), d = min(line(u, w, -0.2, -0.02, 0.2, 0.02, 0.06), hypot(abs(u) - 0.24, abs(w) - 0.07) - 0.075);
  return d < 0 ? 'bone' : d < 0.05 * noise(x * 14, y * 14, 1, 6) ? 'mist' : undefined;
} };

const teleblankconfetti = { paints: { red: '#d8402e', blue: '#2c5cc0', white: '#e8e4e0' }, mark(x, y, z, m) {
  if (m !== 'screen') return;
  const i = floor((x + 0.8 * y) * 5.5), j = floor((y - 0.5 * x) * 9), h = noise(i * 5.1, j * 3.7, 1, 15);
  if (noise(x * 21, y * 21, 3, 8) > 0.9) return 'white';
  return h > 0.76 ? 'red' : h < 0.24 ? 'blue' : undefined;
} };

const telepunkTube = (paints, draw) => face(paints, (x, v, ax, m) => (m === 'screen' ? draw(x + 0.19, v - 0.33) : undefined));

const telepunksmile = telepunkTube({ ink: '#2a2418' }, (u, w) => {
  if (disc(abs(u) - 0.24, w - 0.14, 0.075, 0.1) < 0) return 'ink';
  return max(abs(hypot(u, w - 0.1) - 0.36) - 0.04, w + 0.06) < 0 ? 'ink' : undefined;
});

const telepunkdevil = telepunkTube({ ink: '#1c181c' }, (u, w) => {
  const au = abs(u);
  if (disc(au - 0.2, w - 0.08, 0.075, 0.08) < 0 || line(au, w, 0.08, 0.2, 0.36, 0.36, 0.045) < 0) return 'ink';
  return min(max(abs(hypot(u, (w - 0.16) * 1.05) - 0.42) - 0.04, w + 0.06), line(au, w, 0.36, -0.08, 0.44, -0.02, 0.03)) < 0 ? 'ink' : undefined;
});

const telepunklantern = telepunkTube({ ink: '#1e1a1c' }, (u, w) => {
  const au = abs(u);
  if (disc((au - 0.28) * 0.85 + (w - 0.18) * 0.5, (w - 0.18) * 0.85 - (au - 0.28) * 0.5, 0.15, 0.105) < 0) return 'ink';
  const t = 0.05 * (floor((u + 2) * 7) % 2 ? 1 : -0.6);
  return au < 0.42 && w < -0.1 - 0.4 * t + 0.1 * au && w > -0.32 + t ? 'ink' : undefined;
});

const telepunkghost = telepunkTube({ blue: { c: '#48b4fc', glow: '#5cc4ff' } }, (u, w) => {
  const p = u - 0.05, palm = disc(p, w + 0.2, 0.17, 0.18);
  const tips = min(disc(p + 0.17, w - 0.12, 0.055, 0.12), disc(p + 0.03, w - 0.18, 0.055, 0.14), disc(p - 0.11, w - 0.17, 0.055, 0.13), disc(p - 0.24, w - 0.05, 0.055, 0.11), line(p, w, -0.36, 0.0, -0.27, -0.05, 0.05));
  return min(palm, tips) < 0 ? 'blue' : undefined;
});

const telepunkstoner = telepunkTube({ ink: '#1f2420', red: '#b83c2c' }, (u, w) => {
  const e = disc(abs(u) - 0.23, w - 0.12, 0.11, 0.13);
  if (disc(abs(u) - 0.23, w - 0.13, 0.045, 0.045) < 0) return 'red';
  return e < 0 || max(abs(hypot(u, w - 0.08) - 0.36) - 0.04, w + 0.1) < 0 ? 'ink' : undefined;
});

const telegazeTube = (paints, draw) => face(paints, (x, v, ax, m, a, y, z) => draw(x, v - 0.38, m, x, v, z));

const telegazeproto = telegazeTube({ red: { c: '#e02c28', flake: '#7c1418', density: 0.2 }, ink: '#26241f', smoke: '#6c685c' }, (u, w, m) => {
  if (m !== 'screen') return;
  const r = hypot(u, w - 0.02), a = atan2(w, u);
  if (r < 0.19) return 'red';
  const s = r - 0.33 - 0.07 * sin(a * 2 + 1);
  return abs(s) < 0.045 ? 'ink' : abs(s + 0.05) < 0.05 && a > 0 ? 'smoke' : undefined;
});

const telegazecurse = telegazeTube({ white: '#f0ece8', red: '#c42c34', ink: '#2a2024', ring: '#7c1c24' }, (u, w, m) => {
  if (m === 'iris') return abs(hypot(u, w + 1.04) - 0.2) < 0.025 ? 'ring' : undefined;
  if (m !== 'screen') return;
  if (abs(u - 0.2 - 0.05 * w) < 0.02 || line(u, w, -0.5, 0.3, 0.05, 0.36, 0.022) < 0) return 'ink';
  const q = w + 0.05, lens = max(hypot(u, q + 0.36) - 0.6, hypot(u, q - 0.42) - 0.66), r = hypot(u - 0.03, q);
  if (lens > 0) return lens < 0.035 ? 'ink' : undefined;
  if (r > 0.21) return 'white';
  const a = atan2(q, u - 0.03) - 0.4, k = a - (2 * PI / 3) * round(a / (2 * PI / 3));
  return r < 0.045 || r > 0.185 || hypot(r - 0.12, k * 0.12) < 0.035 ? 'ink' : 'red';
});

const telegazeuzumakey = telegazeTube({ ink: '#211e24', white: '#f4ecf4' }, (u, w, m, x, v) => {
  const curl = (p, q, pitch) => { const t = hypot(p, q) / pitch - atan2(q, p) / (2 * PI); return t - floor(t) < 0.45; };
  if (m === 'iris' || m === 'pupil') return curl(x, v + 0.66, 0.13) ? 'ink' : 'white';
  if (m !== 'screen') return;
  const a = hypot(u - 0.24, w - 0.16), b = hypot(u + 0.14, w + 0.08);
  if (b < 0.05) return 'ink';
  if (b < 0.14) return 'white';
  if (b < 0.24) return sin(atan2(w + 0.08, u + 0.14) * 14) > 0 ? 'ink' : 'white';
  if (a < 0.32) return curl(u - 0.24, w - 0.16, 0.09) ? 'ink' : 'white';
  return w > 0.05 - 0.6 * (u + 0.2) && sin((u * 0.8 + w) * 40) > -0.2 ? 'ink' : undefined;
});

const telegazethird = telegazeTube({ blue: '#2c60c0', skin: '#ec9c84', teal: '#2c94a4', gold: '#f0cc2c', red: '#d83c2c' }, (u, w, m, x, v) => {
  if (m === 'body') return v > -0.3 ? 'blue' : undefined;
  if (m !== 'screen') return;
  const r = disc(u, w - 0.02, 0.36, 0.27);
  if (r < -0.2) return 'red';
  if (r < -0.12) return 'gold';
  if (r < -0.02) return 'teal';
  return r < 0.05 ? 'gold' : w < -0.14 ? (sin(u * 34) > 0.5 && w < -0.26 ? 'red' : 'skin') : undefined;
});

const telegazefloat = telegazeTube({ red: '#a83420', ink: '#3c3038', gold: '#e8b820' }, (u, w, m, x, v) => {
  if (m === 'lid' || m === 'orb') return abs(x) < 0.05 && abs(v + 0.21) > 0.07 ? 'red' : undefined;
  if (m === 'body') return abs(x) < 0.045 && v < 0 ? 'red' : undefined;
  if (m !== 'screen') return;
  const q = w - 0.06, lens = max(hypot(u, q + 0.62) - 0.72, hypot(u, q - 0.62) - 0.7);
  if (lens < 0) return abs(u) < 0.035 ? 'ink' : hypot(u, q) < 0.12 ? 'gold' : undefined;
  if (lens < 0.035) return 'ink';
  return abs(u) < 0.032 ? 'red' : undefined;
});

// --- Level caps: Crème, two painted skulls ------------------------------------------------------------

const cremecalico = face({ rust: '#a85c24', brown: '#5c3420', black: '#232024' }, (x, v, ax, m) => {
  if (m !== 'skull') return;
  const k = noise(x * 5, v * 5, 1, 9) - 0.5;
  if (hypot((x + 0.62) * 0.9, v - 0.34) + 0.3 * k < 0.42) return hypot(x + 0.5, v - 0.26) + 0.35 * k < 0.26 ? 'brown' : 'rust';
  return hypot((x - 0.62) * 1.1, v - 0.62) + 0.4 * k < 0.42 ? 'black' : undefined;
}, -2);

const cremeshadow = face({ plum: '#4c2c5c', white: '#f0eef4' }, (x, v, ax, m) => {
  if (m !== 'skull') return;
  const k = noise(x * 6, v * 6, 2, 4) - 0.5;
  if (v > 0.52 && hypot(x, (v - 0.78) * 1.2) < 0.44 && noise(x * 8 + 3, v * 8, 1, 12) > 0.46) return 'white';
  return v > 0.5 + 0.3 * k || ax > 0.7 + 0.2 * k ? 'plum' : undefined;
}, -2);

// --- Rath: a bloody brow, crossed eyes and patina -----------------------------------------------------

const rathboywatchman = face({ blood: '#dc2418' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const u = x + 0.48, w = v - 0.74 - 0.22 * u;
  return abs(u) < 0.42 && abs(w) < 0.17 * (1 - abs(u) / 0.46) + 0.04 && noise(x * 5 + v * 4, v * 17, 1, 5) > 0.32 ? 'blood' : undefined;
}, -2);

const rathboysam = face({ cream: '#f0c078' }, (x, v, ax, m) => {
  if (m !== 'eye') return;
  const p = ((ax - 0.5) + (v - 0.38)) * 0.707, q = ((v - 0.38) - (ax - 0.5)) * 0.707;
  return min(abs(p) - 0.03 - 0.25 * abs(q), abs(q) - 0.03 - 0.25 * abs(p)) < 0 ? 'cream' : undefined;
});

const snowokpatina = face({ teal: '#2c6c74' }, (x, v, ax, m, a, y, z) => {
  if (m !== 'goggle' && m !== 'fur' && m !== 'ear') return;
  const k = noise(x * 3.5, v * 4, 1, 3);
  if (m === 'goggle') return hypot((x - 0.05) * 0.8, (v - 0.58) * 1.8) + 0.4 * (k - 0.5) < 0.42 ? 'teal' : undefined;
  return k > (m === 'fur' && x > 0 && v < -0.2 ? 0.45 : 0.68) ? 'teal' : undefined;
});

// --- Ritual Master: ink run out of the bowls ----------------------------------------------------------

const geowatcherink = face({ ink: '#1e1c20' }, (x, v, ax, m) => {
  if (m === 'bowl') return v > 0.12 - 0.22 * noise(x * 26, v * 3, 1, 2) ? 'ink' : undefined;
  return m === 'body' && noise(x * 11, v * 11, 1, 21) > 0.9 ? 'ink' : undefined;
});

export const ART19 = {
  spacewhalesplash, zazaarcade, karkinosbrows, karkinosparty, karkinosbrigid, karkinosfrost, carebareneon, carebaremilk, cyotaro,
  cyoqod, cyodots, cyobaloo, cyohydro, mxsmirk, mxgrin, mxpatch, mxdepths, mxdewy, fungkeyblots, mortimerhaku, mortimercat,
  mortimerbus, mortimernook, goldenvlids, goldenvpants, goldenvcount, goldenvdevil, daisyrainbow, lazyblankspill, lazyblankmag,
  lazydazecow, lazydazechu, birdrot, blanksdotty, blankslagoon, metaljawscars, bullymint, bullyspots, bullycandy, bullynoface,
  ferretdora, ferretsun, ferretmask, ferretpupil, streampawslit, m4illeecandy, merlinwofb, merlinimkg, merlincarbon, merlinsamurai,
  merlineva, heliosbofw, heliosimkg, helioscarbon, helioseva, badpink, badlilac, badpalm, badzebra, badrainbow, solarearthcherry,
  solarearthsa, solarmarscherry, solarmarssa, solarjupitercherry, solarjupitersa, solarvenus, solaruranus, solarluna, solarneptune,
  bongotiger, bongobee, bongogrookey, bongosobble, introvertcaramel, introverttangerine, introvertbandit, introvertdrip,
  introvertdie, introvertnecro, stitchlilac, stitchlily, stitchtwckm, stitchwave, stitchstarry, tbonecandy, richardspots,
  richardbowtie, richardslurp, alpacapsrainbow, lilahandarbeit, trappedproto, trappedbento, trappedisland, urukartworn, urukartasagi,
  urukartcyber, urukartbeans, urukartvlad, coquibred, coquiskull, coquisunflower, mazardrose, mazardcash, oleecarrot, oathanastacia,
  oathkandy, oathdingy, hamstercross, hamsterlash, hamsterclown, hamstercheek, oinkcow, oinkvalentine, oinkjustice, oinkserika,
  monstarespots, monstaremech, monstareodd, bentosushi, bentocalcifer, bentodimsum, bentomoms, bentotea, corrosionmc, corrosionhfo,
  corrosion2077, corrosionwhite, corrosiontoxic, kathuloopharaoh, kathuloobluegene, kathuloobudgie, polyphemusblud, polyphemusgold,
  frownymoon, frownydia, frownyrosary, frownysimp, frownypatina, kurtmatcha, kurttangerine, kurtreindeer, kurtnoface, reticentdime,
  reticentashes, reticentwilliam, reticentvermillion, chompyog, chompypurple, chompycyan, chompywarboys, chompyunder,
  gobblincovalent, imperialyurm, pengystar, pengyevil, pengydeli, encapspecks, laundryposh, laundryplaid, laundrydots, floatspots,
  panduuhomt, toriisun, toriipearls, mizheart, mizziggy, apevampire, apefiery, voodooglaze, voodootiki, voodoobeige, lumbercorn,
  lumbersire, lumbermenace, nuggetstripes, protogreen, protoink, protosky, protorose, protodusk, juggyshanshui, arlocracks,
  arlonoface, arloheart, arlowitch, godricspots, godriczeta, godricryuk, teleblankbone, teleblankconfetti, telepunksmile,
  telepunkdevil, telepunklantern, telepunkghost, telepunkstoner, telegazeproto, telegazecurse, telegazeuzumakey, telegazethird,
  telegazefloat, cremecalico, cremeshadow, rathboywatchman, rathboysam, snowokpatina, geowatcherink,
};
