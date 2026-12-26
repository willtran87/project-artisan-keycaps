// Painted artwork for the sculpts in models34.js and models35.js. Same format as art.js,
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

const LETTER = {
  A: [0, -1, 0.5, 1, 1, -1], B: [0, -1, 0, 1, 0.8, 0.8, 0.8, 0.2, 0, 0, 1, -0.3, 0.9, -0.9, 0, -1], C: [1, 1, 0, 0.8, 0, -0.8, 1, -1], D: [0, -1, 0, 1, 1, 0.5, 1, -0.5, 0, -1], E: [1, 1, 0, 1, 0, 0, 0.8, 0, 0, 0, 0, -1, 1, -1],
  F: [1, 1, 0, 1, 0, -1, 0, 0.1, 0.8, 0.1], G: [1, 1, 0, 0.8, 0, -0.8, 1, -1, 1, 0, 0.5, 0], H: [0, 1, 0, -1, 0, 0, 1, 0, 1, 1, 1, -1], I: [0.5, 1, 0.5, -1], J: [1, 1, 1, -0.8, 0.5, -1, 0, -0.7], K: [0, 1, 0, -1, 0, 0, 1, 1, 0, 0, 1, -1],
  L: [0, 1, 0, -1, 1, -1], M: [0, -1, 0, 1, 0.5, 0, 1, 1, 1, -1], N: [0, -1, 0, 1, 1, -1, 1, 1], O: [0, 1, 1, 1, 1, -1, 0, -1, 0, 1], P: [0, -1, 0, 1, 1, 1, 1, 0, 0, 0], Q: [0.6, -0.4, 1, -1, 0, -1, 0, 1, 1, 1, 1, -1], R: [0, -1, 0, 1, 1, 1, 1, 0.1, 0, 0.1, 1, -1],
  S: [1, 1, 0, 1, 0, 0, 1, 0, 1, -1, 0, -1], T: [0, 1, 1, 1, 0.5, 1, 0.5, -1], U: [0, 1, 0, -1, 1, -1, 1, 1], V: [0, 1, 0.5, -1, 1, 1], W: [0, 1, 0.2, -1, 0.5, 0.2, 0.8, -1, 1, 1], X: [0, 1, 1, -1, 0.5, 0, 0, -1, 1, 1], Y: [0, 1, 0.5, 0, 1, 1, 0.5, 0, 0.5, -1], Z: [0, 1, 1, 1, 0, -1, 1, -1],
};

const write = (rows) => (x, w) => { for (const [word, a, b, k, h, tilt] of rows) for (let i = 0; i < word.length; i++) { const p = x - a - i * k * 1.45, q = w - b - tilt * x; if (stroke(p / k, q / h, LETTER[word[i]], 0.16) < 0) return true; } return false; };

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// PhangKey: Fukubo Glaring
const sorenstripes = face({ stripe: '#ee6a22' }, (x, v, ax, m) => {
  if (m === 'brow' && (stroke(ax, v, [0.86, 0.98, 0.6, 0.72, 0.56, 0.52], 0.03) < 0 || stroke(ax, v, [0.5, 0.86, 0.34, 0.66, 0.3, 0.46], 0.03) < 0 || stroke(ax, v, [0.92, 0.62, 0.8, 0.5], 0.03) < 0)) return 'stripe';
});
const uglastripes = face({ stripe: '#a9bb74' }, (x, v, ax, m) => {
  if (m === 'brow' && (stroke(ax, v, [0.84, 0.94, 0.62, 0.74, 0.58, 0.5], 0.028) < 0 || stroke(ax, v, [0.24, 0.92, 0.2, 0.76, 0.02, 0.62], 0.028) < 0)) return 'stripe';
});
const redcometowl = face({ ink: '#1d1a1d' }, (x, v, ax, m) => {
  if (m === 'brow' || m === 'beak' || m === 'eye' || m === 'pupil') return;
  if (poly(ax, v, [-0.3, -0.66, 0.26, -0.66, 0.18, -0.8, -0.3, -0.8]) < 0) return 'ink';
  for (const [a, b] of [[0.55, -0.46], [0.7, -0.38], [0.84, -0.26], [0.68, -0.54], [0.82, -0.44]]) if (disc(ax - a, v - b, 0.055, 0.035) < 0) return 'ink';
});

// Slime Scholar. On the leaning top of a Garble q runs away from the typist, and r out from the middle of the mouth.
const garbleTop = (paints, t, h, draw) => ({ paints, mark(x, y, z, m) { const q = y * cos(t) + (z - h) * sin(t), n = (z - h) * cos(t) - y * sin(t); return draw(x, y < 0 && m !== 'mouth' ? q - 0.8 * max(0, -n - 0.12) : q, n, m, y, z); } });
const spectralband = { paints: { ink: '#1b1f28', plum: '#7d5fae' }, mark(x, y, z, m) { if (m === 'eye' || m === 'mouth') return; const k = z + 0.05 * sin(x * 5) - 1.1 * max(0, abs(x) - 0.74); return k < 0.27 ? 'ink' : k < 0.34 ? 'plum' : undefined; } };
const blackholesplat = garbleTop({ ink: '#1c1b1f' }, 0.307, 1.02, (x, q, n, m, y, z) => {
  if (m === 'eye') return;
  const a = atan2(q - 0.08, x + 0.06), r = hypot(x + 0.06, q - 0.08);
  if (z < 0.1) return 'ink';
  if (r < 0.3 && noise(x * 7, q * 7, 1, 3) > 0.56) return;
  if (r < 0.6 + (0.4 + 0.3 * noise(a * 2, 1, 1, 8)) * max(0, sin(a * 8 + 1.2 * sin(a * 2 + 1))) ** 1.3 && (q < 0.5 || r < 0.6)) return 'ink';
});
const LESSONS = [[-0.66, 0.62, 0.09, 0.16], [-0.34, 0.36, 0.17, 0.1], [0.12, 0.3, 0.19, 0.13], [0.5, 0.42, 0.12, 0.09], [0.76, 0.66, 0.07, 0.15]];
const lessonsspots = garbleTop({ ink: '#1c1b1f' }, 0.307, 1.02, (x, q, n, m, y, z) => {
  if (m === 'eye') return;
  const u = x + 0.06, w = q - 0.08;
  if (disc(u - 0.03, w - 0.02, 0.13, 0.12) < 0) return 'ink';
  if (max(hypot(u, w) - 0.6, 0.44 - hypot(u + 0.02, w + 0.08), 0.05 - w + 0.35 * u) < 0) return 'ink';
  // Cow patches round the skirt, each one a little different.
  const e = abs(x) > abs(y) ? y : x, k = abs(x) > abs(y) ? 3 : 0;
  if (z < 0.85) for (const [a, b, c, d] of LESSONS) if (disc(e - a + (k && 0.2), z - b - 0.03 * sin(e * 14 + k), c, d) < 0) return 'ink';
});
const butterflyeffect = garbleTop({ pale: '#eef8b0', gold: '#f2e23a' }, 0.25, 0.98, (x, q, n, m) => {
  const u = x - 0.08, w = q;
  if (m === 'mouth' && abs(u) > 0.02 && min(disc(abs(u) - 0.19, w - 0.11, 0.17, 0.12), disc(abs(u) - 0.14, w + 0.13, 0.12, 0.11)) < 0) return 'pale';
  for (const [a, b] of [[0.02, -0.66], [-0.1, -0.62], [0.66, -0.3], [-0.2, 0.62], [0.22, 0.6]]) if (disc(x - a, q - b, 0.06, 0.05) < 0) return 'gold';
});
const devilsruin = garbleTop({ ink: '#1d1a20' }, 0.25, 0.98, (x, q, n, m, y, z) => {
  if (m === 'eye' || m === 'eyeb') return;
  const r = hypot(x, q - 0.02), a = atan2(q - 0.02, x);
  if (hypot(x + 0.02, q - 0.04) < 0.17) return 'ink';
  if (abs(r - 0.64) < 0.09 * (1 - 0.5 * (abs(a) < 1.2 ? 1 : 0)) && (a > 0.95 || a < -0.35)) return 'ink';
  for (const [b, c, k] of [[0.28, -0.22, 0.045], [-0.2, -0.36, 0.05], [0.3, 0.3, 0.04]]) if (hypot(x - b, q - c) < k) return 'ink';
  if (n < -0.25) for (const [b, c, k] of [[-0.6, 0.55, 0.05], [-0.2, 0.32, 0.09], [0.24, 0.5, 0.04], [0.3, 0.38, 0.04], [0.62, 0.62, 0.05], [0.7, 0.3, 0.06], [-0.7, 0.3, 0.05]]) if (disc((abs(x) > abs(y) ? y : x) - b, z - c, k * 1.5, k) < 0) return 'ink';
});
const magicmustache = garbleTop({ ink: '#25242b' }, 0.25, 0.98, (x, q, n, m) => {
  if (m !== 'eye' && m !== 'eyeb' && max(hypot(x, q - 0.02) - 0.7, 0.55 - hypot(x, q + 0.12), 0.18 - q) < 0) return 'ink';
});

// Destroyer Caps: Fisherman's Friend
const poserzion = face({ teal: '#1d8f86', gold: '#f2c414', red: '#d8323a', leaf: '#5cc030' }, (x, v, ax, m) => {
  if (m === 'lip') return v > 0.1 ? 'teal' : x > 0 && v > -0.02 ? 'leaf' : 'gold';
  if (m !== 'face') return;
  if (hypot(x + 0.04, v - 0.6) < 0.1) return 'red';
  return v > 0.24 ? 'teal' : x > 0 && v > 0.1 ? 'leaf' : 'gold';
});
const splarika = { paints: { ink: '#23222a', white: '#ece9e2' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z);
  if (m === 'face') return n > 0.3 && (abs(x) < 0.3 - 0.5 * max(0, v - 0.42) && v > 0.2 && v < 0.8) ? 'ink' : v < 0.35 ? 'white' : undefined;
  if (m === 'tongue') return abs(x) > 0.2 || noise(x * 6, v * 6, 1, 2) > 0.68 ? 'ink' : undefined;
  if (m !== 'body') return;
  const f = noise(x * 6, y * 6, z * 6, 9);
  return z < 0.75 ? (f > 0.6 ? 'ink' : f > 0.36 ? 'white' : undefined) : f > 0.68 ? 'ink' : undefined;
} };
const livelovelaugh = { paints: { mint: '#4fc79a', red: '#c22a3c', plum: '#5a2fa8' }, mark(x, y, z, m) {
  const v = V(y, z), f = noise(x * 5, y * 5, z * 5, 21), g = noise(x * 4, y * 4, z * 4, 33);
  if (m === 'body') return z > 1.0 && f > 0.3 ? 'plum' : f > 0.62 ? 'mint' : g > 0.64 ? 'red' : g < 0.36 ? 'plum' : undefined;
  if (m === 'tongue') return noise(x * 11, v * 11, 2, 4) > 0.66 ? 'red' : undefined;
  if (m === 'face' || m === 'lip') return f > 0.68 ? 'mint' : undefined;
} };

// Destroyer Caps: Elo Havel
const crandycron = { paints: { gold: '#f8b51c' }, mark(x, y, z, m) { return m === 'body' && (abs(x) > 0.86 || z < 0.24) ? 'gold' : undefined; } };
const bugabooelo = { paints: { pink: '#e0389c', plum: '#7a4a9c', lime: '#b8c832' }, mark(x, y, z, m) {
  const v = V(y, z), f = noise(x * 3, y * 3, z * 3, 14);
  if (m === 'body' || m === 'face') { if (v > 0.72 + 0.5 * (f - 0.5) - 0.2 * x) return f > 0.62 ? 'plum' : 'pink'; if (m === 'body') return f > 0.62 ? 'pink' : f < 0.34 ? 'lime' : undefined; }
} };

// Destroyer Caps: Yarp. Two dots on the eye: x, up, radius.
const yarpDots = (color, a, b, extra) => face({ dot: color, ...(extra && { extra: extra[0] }) }, (x, v, ax, m) => {
  if (m === 'eye') { for (const [p, q, r] of [a, b]) if (hypot(x - p, v - 0.3 - q) < r) return 'dot'; }
  if (extra && extra[1](x, v, m)) return 'extra';
});
const yarprelish = yarpDots('#e8ecf6', [-0.12, 0.13, 0.12], [0.14, -0.14, 0.17]);
const yarphotdog = yarpDots('#e8ecf6', [-0.02, -0.08, 0.1], [0.2, 0.02, 0.125]);
const yarpkarbala = yarpDots('#f2d9c4', [-0.18, 0.24, 0.12], [0.14, -0.06, 0.18], ['#2f9a58', (x, v, m) => m === 'body' && (hypot(x - 0.62, v + 0.4) < 0.09 || hypot(x + 0.66, v + 0.52) < 0.08)]);
const yarpstupid = yarpDots('#2c2320', [-0.24, 0.26, 0.08], [0.06, 0.02, 0.19]);
const yarpbat = yarpDots('#1c1a1e', [0.16, 0.02, 0.19], [-0.08, -0.32, 0.09]);

// Sphynx: a stripe across the eye, a slit pupil, a spiral; spots on the tongue.
const sphynxV = (y, z) => (y + 0.95) * 0.545 + (z - 0.3) * 0.839 - 0.5; // up the face, from the middle of the eye
const hungersphynxspots = (x, y, r, k) => { const i = round(x * k), j = round(y * k), g = noise(i * 3.7, j * 5.1, 2, 6); return hypot(x * k - i - 0.5 * (g - 0.5), y * k - j - 0.5 * (noise(i * 2.3, j * 7.9, 3, 6) - 0.5)) < r * (0.6 + g); };
const hungersphynxlaser = { paints: { teal: '#2cc4c8', blue: '#4468d8' }, mark(x, y, z, m) { if (m === 'eye' && abs(sphynxV(y, z) - 0.5 * (abs(x) - 0.43)) < 0.045) return 'teal'; if (m === 'tongue') return abs(x) < 0.12 ? 'blue' : hungersphynxspots(x, y + z, 0.24, 9) ? 'teal' : undefined; } };
const hungersphynxslit = { paints: { amber: '#f0a448', glint: '#f8a03c' }, mark(x, y, z, m) { if (m === 'eye') { const p = x - (x > 0 ? 0.43 : -0.43), q = sphynxV(y, z), u = p * 0.94 + q * 0.34, w = q * 0.94 - p * 0.34; if (disc(u, w, 0.075, 0.2) < 0) return 'amber'; } if (m === 'tongue' && hungersphynxspots(x, y + z, 0.22, 10)) return 'glint'; } };
const hungersphynxspiral = { paints: { lime: '#a4ec4c', moss: '#a8dc3c' }, mark(x, y, z, m) { if (m === 'eye') { const p = x - (x > 0 ? 0.43 : -0.43), q = sphynxV(y, z), r = hypot(p, q), a = atan2(q, p) / (2 * PI); const w = r / 0.115 - a; if (abs(w - round(w)) < 0.27) return 'lime'; } if (m === 'tongue' && hungersphynxspots(x, y + z, 0.26, 9)) return 'moss'; } };

// Lion Keyng V2: gold dust blown over the front of the key; silver rubbed over the high parts of the face.
const lionkeyngsand = { paints: { gold: '#c88c2c' }, mark(x, y, z, m) { if (m === 'base' && -y > abs(x) - 0.05 && noise(x * 13, y * 13, z * 13, 4) > 0.44 + 0.9 * abs(z - 0.34 - 0.1 * x)) return 'gold'; } };
const lionkeyngrub = { paints: { silver: { c: '#b8b0bc', metal: true }, dull: '#7c70ac' }, mark(x, y, z, m) { if (m !== 'body') return; const h = (z - 0.92) * 0.93 - y * 0.37 + 0.36 * noise(x * 7, y * 7, z * 7, 3) - 0.14 * abs(x); return h > 0.72 ? 'silver' : h > 0.5 ? 'dull' : undefined; } };

// Garbage Keyng: blue blots on the grey one; pale brows and pads with red on them.
const garbagekeyngfresh = { paints: { blue: '#4c94dc' }, mark(x, y, z, m) { if ((m === 'mane' || m === 'body') && noise(x * 2.6 + 3, y * 2.6, z * 2.6, 5) > (m === 'body' ? 0.7 : 0.54)) return 'blue'; } };
const garbagekeyngpanic = { paints: { pale: '#ecd8d6', red: '#b83848', olive: '#84803c' }, mark(x, y, z, m) { if (m !== 'body') return; const v = y * 0.9 + (z - 0.85) * 0.435, a = abs(x), h = noise(x * 4, y * 4, z * 4, 7); if (v < -0.16 && a < 0.46) return 'pale'; if (v > 0.36 + 0.3 * (a - 0.2) && v < 0.72 && a > 0.12 && a < 0.8) return h > 0.62 ? 'red' : 'pale'; if (v > 0.68) return h > 0.56 ? 'olive' : h < 0.4 ? 'red' : undefined; } };

// Void Owl: the tuft between the brows, patches on the crown and lashes under the eyes.
const voidowltuft = (x, v) => poly(abs(x), v + 0.04 * sin(x * 40), [0, -0.3, 0.12, -0.12, 0.34, 0.2, 0.26, 0.56, 0, 0.62]) < 0;
const voidowllash = (x, v, from, to) => { const p = abs(x) - 0.5, r = hypot(p, v - 0.12); return v < 0.02 && r > from && r < to && abs(p) < 0.24 && sin(p * 42) > -0.35; };
const voidowlpharao = face({ gold: '#dcb040', dust: '#8c8c94' }, (x, v, ax, m) => { if (m === 'brow' && (voidowltuft(x, v) || (ax > 0.3 && v < 0.62 + 0.25 * (ax - 0.4) && v > 0.32 + 0.4 * (ax - 0.4) && ax < 0.62))) return 'gold'; if (m === 'body' && voidowllash(x, v, 0.34, 0.52)) return 'gold'; if (m === 'body' && ax > 0.66 && ax < 0.86 && v < 0.12 && v > -0.14) return 'dust'; });
const voidowlminakami = face({ red: '#e8344c', navy: '#1c4c94' }, (x, v, ax, m) => { if (m === 'brow' && disc(x, v - 0.58 + 0.03 * sin(x * 34), 0.36, 0.22) < 0) return 'red'; if (m === 'body' && voidowllash(x, v, 0.34, 0.48)) return 'navy'; });
const voidowltortoise = face({ orange: '#ec8428', pale: '#e8eeec' }, (x, v, ax, m) => { if (m === 'brow' && voidowltuft(x, v)) return 'orange'; if (m === 'body' && disc(ax - 0.24, v + 0.2, 0.09, 0.07) < 0) return 'orange'; if (m === 'body' && (disc(ax - 0.74, v + 0.24, 0.1, 0.09) < 0 || disc(ax - 0.5, v + 0.62, 0.09, 0.12) < 0)) return 'pale'; });
const voidowlterror = face({ red: '#d4283c' }, (x, v, ax, m) => { if (m === 'brow' && disc(x, v - 0.6, 0.42, 0.3) < 0.06 * sin(x * 30) && noise(x * 9, v * 5, 1, 3) > 0.36) return 'red'; }, -0.3);
const voidowlliberation = face({ amber: '#f4a030', cream: '#f0dc8c', tan: '#dca048' }, (x, v, ax, m) => { if (m === 'brow') { if (voidowltuft(x * 1.25, v * 1.25 - 0.02)) return 'amber'; if (voidowltuft(x, v)) return 'cream'; if (ax > 0.76) return 'cream'; } if (m === 'body' && ax > 0.6 && v < 0.3 && v > -0.44 && hypot(ax - 0.5, v - 0.12) > 0.28 && noise(x * 7, v * 3, 1, 5) > 0.38) return 'tan'; });

// Threadward v2: daisies on the button and the chin, a tide line, petals round the jaw, glue running from the seam.
const threadwarddaisy = face({ petal: '#f2f0ec', ink: '#28272b' }, (x, v, ax, m) => { if (m === 'inset' || m === 'button') { const p = x - 0.5, q = v - 0.22, r = hypot(p, q); if (r < 0.2 + 0.06 * cos(atan2(q, p) * 10)) return 'petal'; } if (m === 'jaw') { const p = x - 0.24, q = v + 0.86, r = hypot(p, q); if (r < 0.1) return 'ink'; if (r < 0.28 + 0.08 * cos(atan2(q, p) * 12)) return 'petal'; } });
const threadwardtide = { paints: { blue: '#3ca8e0', foam: '#dce8ec', teal: '#2c9cc4' }, mark(x, y, z, m) { const s = abs(x) > abs(y) ? y : x, h = z - 0.05 * sin(s * 5 + 1); if (m === 'jaw' || m === 'body') { if (h < 0.09) return 'foam'; if (h < 0.24) return 'blue'; } if (m === 'inset') { const p = x - 0.5, q = V(y, z) - 0.22; if (sin(atan2(q, p) * 9) > 0.3) return 'teal'; } } };
const threadwardpetals = face({ orange: '#ff8038', violet: '#b8a0e8', teal: '#2c8cb4' }, (x, v, ax, m) => { if (m === 'jaw') { const i = round((x + 0.06) / 0.27), p = x + 0.06 - i * 0.27, q = v + 0.86 - 0.03 * i * i; if (disc(p + 0.12 * i * q, q, 0.095, 0.17) < 0) return i & 1 ? 'violet' : 'orange'; } if (m === 'inset' || m === 'button') { const p = x - 0.5, q = v - 0.22; if (hypot(p, q) > 0.15 && cos(atan2(q, p) * 8) > 0.72) return 'violet'; } if (m === 'cross' && x - 0.5 + v - 0.22 < -0.03) return 'teal'; }, -0.4);
const threadwarddrip = face({ ink: '#2a292d' }, (x, v, ax, m) => { if (m !== 'jaw') return; const e = v + 0.27 + 0.2 * x - 0.1 * x * x; if (e > -0.1 - 0.2 * noise(x * 11, 1, 2, 5) ** 2 - (abs(x - 0.36) < 0.035 ? 0.26 : 0) - (abs(x + 0.62) < 0.04 ? 0.12 : 0)) return 'ink'; });

// Lucy: one eye of another color; violet blots in the fur.
const lucyred = { paints: { red: '#d8243c' }, mark(x, y, z, m) { if (m === 'eye' && x < 0.02) return 'red'; } };
const lucyfur = { paints: { violet: '#8c64cc' }, mark(x, y, z, m) { if ((m === 'body' || m === 'gloveR' || m === 'glove') && noise(x * 3.1 + 2, y * 3.1, z * 2.6, 8) > (m === 'body' ? 0.62 : 0.7)) return 'violet'; } };

// Wolf with a Pearl Necklace: a thick black outline on the backdrop, yellow stars, bands of cloud.
const pearlwolfoutline = { paints: { ink: '#1c1b1f' }, mark(x, y, z, m) { if (m !== 'back') return; const w = y - 0.06; if (min(disc(x - 0.04, w - 0.16, 0.38, 0.36), poly(x, w, [-0.38, 0.2, -0.42, 0.54, -0.3, 0.58, 0, 0.44]) - 0.02, rect(x - 0.07, w + 0.4, 0.42, 0.34, 0.1)) < 0) return 'ink'; } };
const pearlwolfclouds = { paints: { cloud: '#dce8f6' }, mark(x, y, z, m) { if (m !== 'back') return; const w = y - 0.02, i = round(w / 0.26), q = w - i * 0.26, p = x + 0.17 * (i & 1 ? 1 : -1); if (q > -0.055 && q < 0.055 * cos(p * 12) + 0.015) return 'cloud'; } };
const pearlwolfstar = (p, q, r) => { const a = abs(p), b = abs(q); return a * b < 0.0011 * (r / 0.12) && a + b < r; };
const pearlwolfstars = { paints: { gold: '#ecd44c' }, mark(x, y, z, m) { if (m !== 'back') return; const w = y - 0.06; if (pearlwolfstar(x + 0.4, w + 0.12, 0.15) || pearlwolfstar(x - 0.42, w - 0.52, 0.13) || pearlwolfstar(x + 0.02, w - 0.57, 0.1) || pearlwolfstar(x + 0.46, w - 0.5, 0.09) || pearlwolfstar(x + 0.44, w + 0.5, 0.1)) return 'gold'; } };

// Loosette: the white bands of a towel down the front; blood from the mouth and dark pores.
const loosettetowel = { paints: { white: '#dce8f8' }, mark(x, y, z, m) { if (m === 'body' && y < -0.6 && abs(x) < 0.62 && (abs(z - 0.6 - 0.02 * sin(x * 9)) < 0.045 || abs(z - 0.4 + 0.02 * sin(x * 8)) < 0.045)) return 'white'; } };
const loosettegore = { paints: { blood: '#a41c24', pore: '#7c9c74' }, mark(x, y, z, m) { if (m !== 'body') return; const s = z > 1.0 ? y : -0.72 - (1.04 - z); if (y < -0.3 && s < -0.5 && (abs(x) < 0.2 + 0.05 * sin(s * 22) && s > -0.94 - 0.1 * noise(x * 9, 1, 1, 2) || hypot(x - 0.4, s + 0.68) < 0.085 || hypot(x + 0.34, s + 0.98) < 0.06 || hypot(x - 0.16, s + 1.12) < 0.05)) return 'blood'; if (abs(x) > 0.7 && z < 0.95) { const p = y * 2.6, q = z * 2.8 + 0.3, i = round(p), j = round(q); if (disc(p - i, q - j - 0.2 * (i & 1), 0.15, 0.25) < 0) return 'pore'; } } };

// Hogwig: laughing eyes and a striped scarf for the four houses, wide eyes with yellow lights for the count.
const hogwigwink = (x, y, z) => { const p = abs(x) - 0.42, q = V(y, z) - 0.13, r = hypot(p, q); return q > -0.01 && abs(r - 0.125) < 0.036; };
const hogwigstripe = (x, y, k = 14) => sin(atan2(y, x) * k) > 0.1;
const hogwighouse = (ink, band, tip) => ({ paints: { ink, band, tip }, mark(x, y, z, m) { if (m === 'eye' && hogwigwink(x, y, z)) return 'ink'; if (m === 'scarf' && hogwigstripe(x, y)) return 'band'; if (m === 'disc' && V(y, z) < 0.16 && hypot(abs(x) - 0.42, V(y, z) - 0.09) > 0.47) return 'tip'; } });
const hogwiglion = { paints: hogwighouse('#7c2c28', '#e8c42c', '#f8e8cc').paints, mark: hogwighouse().mark };
const hogwigraven = { paints: hogwighouse('#2c2c34', '#26282e', '#b4ecf8').paints, mark: hogwighouse().mark };
const hogwigsnake = { paints: hogwighouse('#24302c', '#1c3430', '#d4f8c4').paints, mark: hogwighouse().mark };
const hogwigbadger = { paints: hogwighouse('#30343a', '#2c343c', '#faf0c0').paints, mark: hogwighouse().mark };
const hogwigcount = { paints: { ink: '#1f1d22', gold: '#e8c41c' }, mark(x, y, z, m) { if (m !== 'eye') return; const p = abs(x) - 0.42, q = V(y, z) - 0.16, s = x > 0 ? 1 : -1; if (hypot(p * s + 0.09, q - 0.05) < 0.075 || hypot(p * s - 0.13, q) < 0.045) return 'gold'; if (hypot(p, q) < 0.2) return 'ink'; } };

const lagoseeds = face({ white: '#f4f2f4', seed: '#1d1c20' }, (x, v, ax, m, X, y, z) => {
  if (m !== 'body' && m !== 'zip') return;
  const p = x - 0.12, q = v + 0.98, d = disc(p, q, 0.52, 0.5);
  if (d > 0 || z < 0.06) return;
  const i = floor(p * 7 + 0.5 * (floor(q * 6) & 1)), j = floor(q * 6), h = noise(i * 5.3, j * 7.1, 1, 4);
  return disc(p * 7 + 0.5 * (j & 1) - i - 0.35 - 0.3 * h, q * 6 - j - 0.5, 0.24, 0.32) < 0 ? 'seed' : 'white';
}, -0.6);

const dinosnow = { paints: { snow: '#e6eaf4' }, mark(x, y, z, m) {
  if (m !== 'screen') return;
  const i = floor(x * 6), j = floor(y * 6), h = noise(i * 5.7, j * 3.9, 1, 8), g = noise(i * 3.1, j * 7.3, 2, 8);
  return y > 0 && hypot(x * 6 - i - 0.3 - 0.4 * h, y * 6 - j - 0.3 - 0.4 * g) < 0.17 && h > 0.45 ? 'snow' : undefined;
} };

/** A crack that wanders: a line through points with a rough edge. */
const sabreCrack = (x, v, list, r) => { let d = 9; for (const p of list) d = min(d, stroke(x, v, p, 0)); return d < r * (0.55 + 0.9 * noise(x * 9, v * 9, 1, 3)); };
const SABRE_SUN = [[0.86, 0.86, 0.5, 0.7, 0.2, 0.52, -0.1, 0.4, -0.42, 0.26, -0.6, -0.1, -0.66, -0.5, -0.8, -1.1], [0.2, 0.5, 0.34, 0.1, 0.5, -0.12, 0.46, -0.4, 0.7, -0.7, 0.86, -1.1], [0.46, -0.4, 0.3, -0.7, 0.1, -0.9, -0.3, -1.1]];
const SABRE_LAVA = [[0.24, 1.0, 0.26, 0.7, 0.2, 0.46, 0.04, 0.2, -0.14, -0.1, -0.34, -0.5, -0.5, -0.86, -0.8, -1.1], [0.24, 0.5, 0.42, 0.2, 0.48, -0.1, 0.62, -0.42, 0.6, -0.8, 0.66, -1.1]];
const sabresun = face({ crack: '#c0184c' }, (x, v) => (sabreCrack(x, v, SABRE_SUN, 0.062) ? 'crack' : undefined), -0.7);
const sabrelava = face({ crack: '#ff9058' }, (x, v) => (sabreCrack(x, v, SABRE_LAVA, 0.07) ? 'crack' : undefined), -0.7);

/** White cream over red: it runs out along the tufts. */
const sabrecream = face({ cream: '#f6c6ca' }, (x, v, ax, m) => { const w = v - 0.1; return m === 'mane' && hypot(x, w * (w > 0 ? 0.72 : 1.5)) < 0.52 + 0.2 * noise(atan2(x, w) * 6, 1, 1, 5) ? 'cream' : undefined; }, 0.1);

/** Painted eyes and red cheeks on the face, pale strokes like rain on the outside. */
const eggcelcozy = { paints: { ink: '#2a211e', blush: '#e88478', brow: '#a8744c', rain: '#a4bcdc', deep: '#1c2c5c' }, mark(x, y, z, m) {
  const ax = abs(x), p = (y - 0.1) * cos(0.24) + (z - 1.22) * sin(0.24);
  if (m === 'eye') return hypot(ax - 0.25 - 0.02 * (x > 0 ? 1 : -1), p - 0.14) < 0.062 ? 'ink' : undefined;
  if (m === 'face') return disc(ax - 0.4, p + 0.1, 0.13, 0.1) < 0 ? 'blush' : abs(p - 0.29 + 0.5 * (ax - 0.24) ** 2) < 0.024 && abs(ax - 0.25) < 0.15 ? 'brow' : undefined;
  if (m !== 'body') return;
  const u = (abs(x) > abs(y - 0.1) ? y + 5 : x) * 5, w = z * 2.6, i = floor(u), j = floor(w + 0.5 * (i & 1)), h = noise(i * 5.1, j * 3.7, 1, 6);
  const a = u - i - 0.5 - 0.2 * (h - 0.5), b = w + 0.5 * (i & 1) - j - 0.5;
  return abs(a) < 0.24 * min(1, max(0, 0.9 - 1.2 * b)) && abs(b) < 0.4 ? (h > 0.42 ? 'rain' : 'deep') : undefined;
} };

const winstonV = (y, z) => y * cos(0.36) + (z - 0.8) * sin(0.36);
const winstonpits = { paints: { pit: '#dc4a92', deep: '#a02c66' }, mark(x, y, z, m) {
  if (m !== 'snout' && m !== 'bill') return;
  const v = winstonV(y, z), j = round(v / 0.21), u = x / 0.23 + 0.5 * (j & 1), i = round(u), d = hypot((u - i) * 0.23, v - j * 0.21);
  return d < 0.05 ? 'deep' : d < 0.078 ? 'pit' : undefined;
} };
const winstontoucan = { paints: { gold: '#f8b81c', teal: '#1c8c8c' }, mark(x, y, z, m) {
  const v = winstonV(y, z);
  if (m === 'snout') return v < 0.12 ? 'gold' : undefined;
  if (m === 'side') return abs(y + 0.45 + 0.12 * z) < 0.07 ? 'gold' : abs(y + 0.3 + 0.12 * z) < 0.08 ? 'teal' : undefined;
} };

// Tapioca pearls sunk to the bottom of the wax, over the front edge and round the sides.
const waxstampPearls = [-0.42, -0.3, -0.16, -0.36, 0.1, -0.44, 0.38, -0.34, -0.3, -0.5, -0.02, -0.52, 0.26, -0.56, 0.5, -0.52, -0.56, -0.66, -0.14, -0.7, 0.14, -0.74, 0.44, -0.72, -0.46, -0.86, 0.02, -0.9, 0.6, -0.86, -0.7, -0.94, 0.3, -0.92, 0.7, -1.04];
const waxstampboba = {
  paints: { pearl: '#1c1a22' },
  mark(x, y, z, m) {
    if (m !== 'lid' && m !== 'drip') return;
    const top = z > 1.0, side = !top && abs(x) > abs(y);
    if (side) { const i = floor(y * 4), h = noise(i * 5.7, 1, 1, 5); return hypot(y * 4 - i - 0.5, (z - 0.72 - 0.24 * (h - 0.5)) * 4) < 0.26 && y < 0.5 ? 'pearl' : undefined; }
    if (!top && y > 0) return;
    const w = top ? y : -0.74 - (1.02 - z);
    for (let i = 0; i < waxstampPearls.length; i += 2) if (hypot(x - waxstampPearls[i], w - waxstampPearls[i + 1]) < 0.06) return 'pearl';
  },
};

// A sailor's tattoo: MOM across the heart, a cross either side of it.
const nerdvanamomWord = write([['MOM', -0.1, -0.555, 0.11, 0.05, 0]]);
const nerdvanamom = face({ ink: '#1a1618', band: '#f0e4d8' }, (x, v, ax, m) => {
  if (m === 'heart') { if (nerdvanamomWord(x, v)) return 'ink'; if (abs(v + 0.555) < 0.085) return 'band'; }
  if (m === 'skin' && min(line(abs(x - 0.07) - 0.4, v + 0.45, -0.06, -0.06, 0.06, 0.06, 0.02), line(abs(x - 0.07) - 0.4, v + 0.45, -0.06, 0.06, 0.06, -0.06, 0.02)) < 0) return 'ink';
});

// A sash of mixed colors across the belly, round the heart.
const nerdvanacake = face({ lime: '#b8e02c', aqua: '#2cbcb0', violet: '#6430b4' }, (x, v, ax, m) => {
  if (m !== 'skin' || abs(v + 0.58) > 0.2 + 0.04 * sin(x * 9)) return;
  const h = noise(x * 5, v * 7, 1, 4); return h > 0.6 ? 'aqua' : h > 0.38 ? 'lime' : 'violet';
});

// A pink sheen worn into the nose and lip.
const koalagareblush = face({ blush: '#d8bccc' }, (x, v, ax, m) => { if ((m === 'nose' && disc(x - 0.02, v + 0.02, 0.1, 0.19) + 0.05 * noise(x * 14, v * 14, 1, 3) < 0) || (m === 'face' && disc(x + 0.12, v + 0.33, 0.12, 0.05) < 0)) return 'blush'; });

// Blood on the teeth and the chin.
const oldmateDrops = [[-0.24, -0.14, 0.05], [0.04, -0.2, 0.04], [0.22, -0.16, 0.05], [-0.1, -0.52, 0.055], [0.02, -0.62, 0.045], [0.2, -0.46, 0.035], [0.44, 0.0, 0.045], [0.34, -0.36, 0.035], [-0.3, -0.24, 0.045]];
const oldmateblood = face({ blood: '#d0141c' }, (x, v, ax, m) => { if (m === 'body' || m === 'tooth') for (const [a, b, r] of oldmateDrops) if (hypot(x - a, v - b) < r) return 'blood'; }, 0.1);

// A cow-hide cap: white patches on black.
const oldmatecow = { paints: { white: '#f2f0ee' }, mark(x, y, z, m) { if (m === 'hat' && noise(x * 2.6, y * 2.6, z * 2.2, 11) > 0.52) return 'white'; } };

// Candy-cane frames, striped round each lens.
const bludgercandy = { paints: { red: '#d8142c' }, mark(x, y, z, m) { if (m !== 'frame') return; const v = V(y, z), a = atan2(v - 0.36, abs(x) - 0.51); return N(y, z) < 0.3 ? (floor(y * 5) & 1 ? 'red' : undefined) : floor((a / PI) * 5 + 10.2) & 1 ? 'red' : undefined; } };

// Tapioca pearls over the robe and along the bottom of the key.
const haikuPearls = [-0.36, -0.44, -0.72, -0.62, -0.5, -0.78, -0.2, -0.72, 0.1, -0.6, 0.02, -0.86, 0.36, -0.7, 0.62, -0.62, 0.3, -0.92, 0.66, -0.86, 0.86, -0.76, -0.84, -0.86, -0.3, -0.98, 0.52, -1.04, -0.56, 0.02];
const haikuboba = { paints: { pearl: '#17141c' }, mark(x, y, z, m) { if (m !== 'robe' && m !== 'body') return; const v = V(y, z); if (N(y, z) < 0) return; for (let i = 0; i < haikuPearls.length; i += 2) if (hypot(x - haikuPearls[i], v - haikuPearls[i + 1]) < 0.06) return 'pearl'; } };

// Baubles hung all over the mane, and a red nose.
const kaibaubles = {
  paints: { red: '#dc2c3c', blue: '#2c74cc', violet: '#8450c0' },
  mark(x, y, z, m) {
    if (m === 'face' && hypot(x, V(y, z) - 0.17, N(y, z) - 0.86) < 0.11) return 'red';
    if (m !== 'body') return;
    const [u, w] = N(y, z) > 0.02 ? [x, V(y, z)] : flat(x, y, z), i = floor(u / 0.3), j = floor(w / 0.27), h = noise(i * 5.7, j * 3.9, 1, 9);
    if (h > 0.42 && hypot(u - (i + 0.5) * 0.3, w - (j + 0.5) * 0.27) < 0.085) return ['red', 'blue', 'red', 'violet'][(i + 2 * j) & 3];
  },
};

// Ground spice scattered over the pale face.
const kaispiceDots = speck(['spice'], 7, 0.13, 5);
const kaispice = { paints: { spice: '#8c4c2c' }, mark(x, y, z, m) { return m === 'face' || m === 'brow' || m === 'beard' ? kaispiceDots(x, y, z) : undefined; } };

// Blue stripes on the corners of the jaw, blue between the plates, dark rings on the prongs.
const jormundstripes = face({ blue: '#2464b4', ring: '#54585f' }, (x, v, ax, m) => {
  if (m === 'plate' && v > 0.49 && v < 0.62) return 'blue';
  if (m === 'prong' && floor(v * 11) & 1) return 'ring';
  if (m === 'lip' && ax > 0.56 && v < -0.08 && floor(v * 9) & 1) return 'blue';
});

// The lower half of the mane left the color of cream.
const mirgrintoro = face({ cream: '#ecdcac' }, (x, v, ax, m) => { if (m === 'mane' && v < -0.35 && x < 0.3) return 'cream'; });

// Frost caught in the folds of the chest.
const fenrironefrost = { paints: { frost: '#f2f2f4' }, mark(x, y, z, m) { if (m === 'chest' && z < 0.66 && z > 0.16 + 0.1 * sin(x * 31) && sin(x * 27 + 2 * noise(x * 3, z * 3, 1, 4)) > 0.25) return 'frost'; } };

// --- Bowbie: Sealbie, Toe Beans and Blanks. Painted between the layers of a clear key, on the top and on the front.

/** Top of the key as [x, y]; the front as [x, height] with 9 taken off, the right side as [y, height] with 5 added. */
const sealbieLash = (x, y, z) => z > 0.98 ? 'top' : abs(x) > abs(y) ? 'side' : y < 0 ? 'front' : 'back';

const sealbiescribble = { paints: { red: '#b01c30' }, mark(x, y, z, m) {
  const s = sealbieLash(x, y, z);
  if (s === 'side' && min(line(y, z, -0.2, 0.25, 0.02, 0.85, 0.032), line(y, z, 0.05, 0.25, -0.18, 0.85, 0.032), line(y, z, 0.18, 0.3, 0.12, 0.8, 0.03)) < 0) return 'red';
  if (s === 'front' && min(line(x, z, -0.55, 0.42, -0.28, 0.44, 0.032), line(x, z, -0.32, 0.42, -0.46, 0.26, 0.03), line(x, z, -0.16, 0.36, 0.08, 0.38, 0.032), line(x, z, 0.2, 0.44, 0.24, 0.34, 0.03), line(x, z, 0.36, 0.46, 0.28, 0.24, 0.03), line(x, z, 0.44, 0.44, 0.48, 0.36, 0.03), line(x, z, 0.62, 0.46, 0.5, 0.26, 0.03)) < 0) return 'red';
} };

const sealbiestitch = { paints: { thread: '#e4e6f4' }, mark(x, y, z, m) {
  const s = sealbieLash(x, y, z), a = s === 'side' ? y : x;
  if (s === 'top' || m !== 'body') return;
  if (abs(z - 0.2) < 0.035 && abs(a) < 0.84 && abs((a * 3.4) % 1) < 0.56) return 'thread';
  if (s === 'side' && abs(y + 0.86 - 0.24 * z) < 0.04 && z > 0.2 && (z * 4) % 1 < 0.56) return 'thread';
} };

const sealbietabby = { paints: { stripe: '#8c4428', ear: '#f4a49c', belly: '#fbeee6' }, mark(x, y, z, m) {
  const s = sealbieLash(x, y, z), ax = abs(x);
  if (s === 'top' && m === 'body') {
    if (min(line(ax, y, 0.16, 0.42, 0.18, 0.58, 0.045), line(x, y, 0, 0.4, 0, 0.6, 0.045)) < 0) return 'stripe';
    if (poly(ax, y, [0.36, 0.52, 0.6, 0.6, 0.6, 0.38]) < 0) return 'ear';
    if (min(line(ax, y, 0.38, -0.36, 0.64, -0.3, 0.035), line(ax, y, 0.42, -0.47, 0.64, -0.44, 0.035)) < 0) return 'stripe';
  }
  if (s === 'front' && disc(x, z - 0.02, 0.6, 0.52) < 0) return 'belly';
  if (s === 'side' && m === 'body' && min(line(y, z, -0.8, 0.72, -0.5, 0.78, 0.04), line(y, z, -0.8, 0.56, -0.52, 0.6, 0.04)) < 0) return 'stripe';
} };

const sealbieblue = { paints: { blue: '#2c3c94' }, mark(x, y, z, m) { return sealbiescribble.mark(x, y, z, m) && 'blue'; } };

const sealbiespeck = { paints: { ink: '#3c4c84', blue: '#5c88d8' }, mark(x, y, z, m) { return m === 'body' ? speck(['ink', 'blue'], 6, 0.16, 7)(x, y, z) : undefined; } };

const toebeancat = { paints: { dark: '#3c2420', stripe: '#a04c28', pink: '#ec6c70' }, mark(x, y, z, m) {
  if (sealbieLash(x, y, z) !== 'front') return;
  const ax = abs(x), w = z - 0.5;
  if (abs(stroke(ax, w, [0.4, 0.14, 0.62, 0.24, 0.6, 0.02], 0)) < 0.035) return 'pink';
  if (min(line(ax, w, 0.13, 0.12, 0.14, 0.24, 0.04), line(x, w, 0, 0.1, 0, 0.26, 0.04)) < 0) return 'stripe';
  if (min(disc(ax - 0.26, w + 0.04, 0.055, 0.065), line(ax, w, 0, -0.08, 0.09, -0.13, 0.028), line(ax, w, 0.48, -0.1, 0.7, -0.06, 0.026), line(ax, w, 0.48, -0.17, 0.7, -0.19, 0.026)) < 0) return 'dark';
  if (disc(ax - 0.4, w + 0.14, 0.07, 0.045) < 0) return 'pink';
} };

const toebeankoi = { paints: { white: '#f4f2ee', orange: '#ec5424', foam: '#8cdce0' }, mark(x, y, z, m) {
  const s = sealbieLash(x, y, z);
  if (s === 'front') {
    const p = (x + 0.08) * 0.95 - (z - 0.62) * 0.3, q = (z - 0.62) * 0.95 + (x + 0.08) * 0.3 + 0.05 * sin(p * 6);
    if (min(disc(p, q, 0.34, 0.1), poly(p, q, [0.28, 0, 0.56, 0.12, 0.5, -0.02, 0.56, -0.1])) < 0) return sin(p * 13 + 1) > -0.1 ? 'orange' : 'white';
    if (min(line(p, q, -0.12, 0.06, -0.04, 0.17, 0.035), line(p, q, -0.14, -0.06, -0.08, -0.17, 0.035)) < 0) return 'orange';
  }
  if (m === 'body' && noise(x * 5, y * 5, z * 5, 21) > 0.74) return 'foam';
} };

const toebeanheart = { paints: { red: '#dc1440', pale: '#fbb4d4', cloud: '#f8a0cc' }, mark(x, y, z, m) {
  const heart = (u, w, r) => min(disc(abs(u) - 0.45 * r, w - 0.2 * r, 0.6 * r), poly(abs(u), w, [0, 0.4 * r, 1.0 * r, 0.05 * r, 0, -1.0 * r]));
  const top = z > 1.0, u = x, w = top ? y + 0.14 : z - 0.36;
  if (!top && sealbieLash(x, y, z) !== 'front') return;
  if (top && m !== 'bean') return;
  if (heart(u + 0.12, w, 0.17) < 0) return 'red';
  if (heart(u - 0.17, w - 0.02, 0.16) < 0) return 'pale';
  if (!top && disc(x, z - 0.08, 0.6, 0.55) < 0) return 'cloud';
} };

const toebeanfruit = { paints: { aqua: '#24b8dc', red: '#e02440', purple: '#4c24a8', green: '#8cc45c', yellow: '#f4c420', grey: '#54505c' }, mark(x, y, z, m) {
  const s = sealbieLash(x, y, z);
  if (m === 'bean') return min(line(x, y, -0.14, -0.26, 0.02, -0.12, 0.06), line(x, y, 0.04, -0.1, 0.16, -0.02, 0.045)) < 0 ? 'aqua' : undefined;
  if (s === 'side') {
    if (line(y, z, -0.5, 0.35, -0.42, 0.66, 0.085) < 0) return 'yellow';
    if (disc(y + 0.02, z - 0.7, 0.16, 0.2) < 0) return 'green';
    if (min(disc(y - 0.42, z - 0.5, 0.1, 0.1), line(y, z, 0.42, 0.5, 0.54, 0.82, 0.03), line(y, z, 0.12, 0.3, 0.3, 0.24, 0.05)) < 0) return 'red';
    if (disc(y - 0.62, z - 0.24, 0.13, 0.1) < 0) return 'purple';
  } else if (s === 'front') {
    if (disc(x + 0.6, z - 0.72, 0.21, 0.17) < 0) return 'green';
    if (line(x, z, 0.3, 0.7, 0.5, 0.92, 0.11) < 0) return 'yellow';
    if (line(x, z, -0.66, 0.4, -0.3, 0.3, 0.07) < 0) return 'grey';
    if (min(disc(x - 0.3, z - 0.34, 0.12, 0.08), line(x, z, 0.42, 0.36, 0.62, 0.42, 0.045), disc(x + 0.02, z - 0.55, 0.06)) < 0) return 'red';
  } else if (s === 'top' && m !== 'paw' && m !== 'toe') {
    if (hypot(x + 0.6, y - 0.58) < 0.13) return 'purple';
    if (hypot(x - 0.6, y - 0.56) < 0.13) return 'red';
  }
} };

const toebeansprig = { paints: { stem: '#2c7c40', flower: '#6c4cc0' }, mark(x, y, z, m) {
  if (sealbieLash(x, y, z) !== 'front') return;
  const w = z - 0.3;
  for (const [a, b] of [[-0.1, 0.52], [0.24, 0.46], [0.52, 0.34]]) for (let i = 0; i < 4; i++) { const t = 0.45 + i * 0.18, p = -0.25 + (a + 0.25) * t + (i % 2 ? 0.05 : -0.04), q = -0.12 + (b + 0.12) * t; if (disc(x - p, w - q, 0.062, 0.055) < 0) return 'flower'; }
  if (min(line(x, w, -0.25, -0.12, -0.1, 0.5, 0.025), line(x, w, -0.25, -0.12, 0.24, 0.44, 0.025), line(x, w, -0.25, -0.12, 0.52, 0.32, 0.025), line(x, w, -0.5, -0.16, 0.1, -0.1, 0.035), line(x, w, -0.3, -0.1, -0.5, 0.06, 0.035)) < 0) return 'stem';
} };

const blankswave = { paints: { foam: '#eef4f6', mist: '#9cd4e2', deep: '#123c88', teal: '#1ca4c4' }, mark(x, y, z, m) {
  // A crest climbing the left side and curling over to the right, dark water under it.
  if (m === 'glass') return;
  const u = z > 0.9 ? x : x * 0.8, w = z > 0.9 ? y : y < -0.6 ? -0.72 - (0.95 - z) : y, k = noise(x * 3.2, y * 3.2, z * 3.2, 11) - 0.5;
  const crest = w - 0.18 - 0.22 * sin(u * 2.4 + 0.4) + 0.3 * k, back = hypot(u - 0.28, w + 0.36) - 0.62 + 0.2 * k;
  if (back < 0 && crest < -0.05) return back > -0.1 ? 'mist' : 'deep';
  if (crest < 0.1 && crest > -0.12) return 'foam';
  if (crest < 0) return u < -0.3 ? 'foam' : 'mist';
  return k > 0.17 ? 'mist' : crest > 0.35 ? 'teal' : undefined;
} };

const blanksscissors = { paints: { butter: '#f8f49c', edge: '#fbfae0', ink: '#3c2c2c', blade: '#aab2de', skin: '#ece4e0' }, mark(x, y, z) {
  if (z < 0.85) return;
  const p = x * 0.98 + y * 0.1, q = y;
  if (min(abs(disc(x - 0.33, y - 0.56, 0.1)) - 0.045, abs(disc(x - 0.4, y - 0.36, 0.1)) - 0.045, poly(x, y, [-0.5, 0.32, 0.25, 0.32, 0.32, 0.46, 0.2, 0.46, -0.5, 0.42])) < 0) return 'blade';
  if (min(line(x, y, -0.46, 0.06, -0.42, 0.34, 0.045), line(x, y, 0.42, 0.06, 0.42, 0.3, 0.045), line(x, y, -0.2, -0.44, -0.3, -0.6, 0.045), line(x, y, 0.2, -0.44, 0.28, -0.6, 0.045), disc(x + 0.33, y + 0.6, 0.075, 0.06), disc(x - 0.31, y + 0.6, 0.075, 0.06)) < 0) return 'skin';
  const b = disc(p, q + 0.08, 0.46, 0.42);
  if (b < 0) {
    const e = abs(x) - 0.19, f = y - 0.1;
    if (abs(e) + abs(f) < 0.1 && (abs(e) < 0.035 || abs(f) < 0.035)) return 'ink';
    if (y < 0.0 && abs(hypot(x, y - 0.0) - 0.085) < 0.028) return 'ink';
    return b > -0.05 ? 'edge' : 'butter';
  }
} };

const blanksheart36 = { paints: { butter: '#f8f49c', edge: '#fbfae0', ink: '#3c2c2c', heart: '#2c9cb4', skin: '#ece4e0', blush: '#f8b8a4' }, mark(x, y, z) {
  if (z < 0.85) return;
  const u = abs(x), w = y + 0.17;
  if (min(disc(u - 0.075, w - 0.03, 0.095), poly(u, w, [0, 0.06, 0.17, 0.02, 0, -0.18])) < 0) return 'heart';
  if (min(disc(u - 0.2, w + 0.02, 0.07, 0.06), line(u, y, 0.24, -0.4, 0.27, -0.56, 0.042), disc(u - 0.3, y + 0.58, 0.075, 0.06)) < 0) return 'skin';
  const b = rect(x, y + 0.02, 0.56, 0.38, 0.2);
  if (b < 0) {
    if (disc(u - 0.2, y - 0.16, 0.045) < 0 || (y < 0.12 && abs(hypot(x, y - 0.12) - 0.085) < 0.028)) return 'ink';
    if (disc(u - 0.35, y - 0.08, 0.07, 0.05) < 0) return 'blush';
    return b > -0.05 ? 'edge' : 'butter';
  }
} };

const blanksbear = { paints: { line: '#c8486c', fur: '#c4c0ec' }, mark(x, y, z) {
  if (z < 0.85) return;
  // Sitting sideways, nose up to the left, one round ear.
  const b = min(poly(x, y, [-0.33, 0.4, -0.26, 0.5, -0.05, 0.54, 0.1, 0.46, 0.1, 0.3, 0.17, 0.05, 0.3, -0.16, 0.32, -0.42, -0.3, -0.46, -0.32, -0.2, -0.22, 0.05, -0.18, 0.28, -0.3, 0.32]) - 0.035, disc(x - 0.1, y - 0.53, 0.09), disc(x - 0.38, y + 0.42, 0.13, 0.085));
  if (b < 0) return b > -0.055 || line(x, y, 0.06, -0.24, -0.06, -0.44, 0.026) < 0 || line(x, y, -0.16, -0.24, -0.2, -0.42, 0.026) < 0 || line(x, y, 0.2, -0.26, 0.28, -0.42, 0.026) < 0 ? 'line' : 'fur';
} };

const blanksbell = { paints: { gold: { c: '#f0c42c', flake: '#fcf0a0', density: 0.3 }, ink: '#14182c' }, mark(x, y, z) {
  if (z < 0.85) return;
  const d = hypot(x, y - 0.02), q = y - 0.02;
  if (min(disc(x, y - 0.46, 0.085), abs(q - 0.0) - 0.05 + (abs(x) > 0.46 ? 9 : 0), disc(x, q + 0.2, 0.12), line(x, q, 0, -0.2, 0, -0.4, 0.045)) < 0) return 'ink';
  if (d < 0.43) return d > 0.355 ? 'ink' : 'gold';
} };

// --- Keyzen: Vermillion, Usami and Yongsu V2

const vermillionsin = { paints: { soot: '#2c2024' }, mark(x, y, z, m) {
  const ax = abs(x);
  if (m === 'beak' || m === 'eye') return;
  if (min(disc(ax - 0.84, y - 0.74, 0.18, 0.14), disc(ax - 0.36, y - 0.14, 0.1, 0.12), disc(ax - 0.17, y - 0.55, 0.075, 0.13)) < 0 && z > 0.9) return 'soot';
  if (z < 0.9 && ax > 0.6 && noise(x * 3, y * 4, z * 5, 6) > 0.64) return 'soot';
} };

const usamiFront = (y, z) => [V(y, z), N(y, z)];

const usamimoon = { paints: { moon: '#f0dc84' }, mark(x, y, z, m) { const [v, n] = usamiFront(y, z); return n > 0 && m === 'body' && max(disc(x, v - 0.4, 0.2, 0.16), -disc(x, v - 0.5, 0.17, 0.14)) < 0 ? 'moon' : undefined; } };

const usamitotoro = { paints: { dark: '#3c3e54', cream: '#eceaf4' }, mark(x, y, z, m) {
  const [v, n] = usamiFront(y, z), ax = abs(x);
  if (m !== 'body' || n < -0.2) return;
  for (let i = 0; i < 3; i++) if (disc((ax - 0.82) * 0.95 + (v - 0.18 + i * 0.2) * 0.25, v - 0.18 + i * 0.2, 0.085, 0.05) < 0) return 'dark';
  if (n > 0) {
    for (const [a, b] of [[0, -0.7], [0.23, -0.72], [0.12, -0.86], [0.35, -0.88]]) if (max(disc(ax - a, v - b, 0.075, 0.06), -disc(ax - a, v - b + 0.05, 0.06, 0.045)) < 0) return 'dark';
    if (disc(x, v + 0.98, 0.52, 0.4) < 0) return 'cream';
  }
} };

const usamisoju = { paints: { label: '#f4f0ec', ink: '#1c1a1e' }, mark(x, y, z, m) {
  const [v, n] = usamiFront(y, z), w = v + 0.84;
  if (m !== 'body' || n < 0) return;
  if (min(line(x, w, -0.13, 0.14, -0.2, 0.0, 0.03), line(x, w, -0.13, 0.12, -0.06, 0.02, 0.03), line(x, w, -0.13, 0.0, -0.13, -0.09, 0.03), line(x, w, -0.22, -0.1, -0.04, -0.1, 0.03), line(x, w, 0.04, 0.14, 0.2, 0.14, 0.028), line(x, w, 0.12, 0.13, 0.05, 0.03, 0.028), line(x, w, 0.12, 0.13, 0.2, 0.03, 0.028), line(x, w, 0.02, -0.04, 0.23, -0.04, 0.028), line(x, w, 0.13, -0.04, 0.13, -0.15, 0.028)) < 0) return 'ink';
  if (disc(x, w, 0.32, 0.26) < 0) return 'label';
} };

const usamicinna = { paints: { blue: '#3cc0ec' }, mark(x, y, z, m) { const [v, n] = usamiFront(y, z); return m === 'body' && n > 0 && disc(abs(x) - 0.75, v + 0.94, 0.14, 0.09) < 0 ? 'blue' : undefined; } };

const usamitiger = { paints: { stripe: '#26222c' }, mark(x, y, z, m) {
  const [v, n] = usamiFront(y, z), ax = abs(x);
  if (m !== 'body' || n < -0.2) return;
  if (min(line(ax, v, 0.8, 0.02, 0.98, 0.12, 0.04), line(ax, v, 0.8, -0.14, 0.98, -0.1, 0.045), line(ax, v, 0.8, -0.32, 0.96, -0.34, 0.04)) < 0) return 'stripe';
  if (n > 0 && min(line(x, v, -0.14, 0.42, 0.14, 0.5, 0.036), line(x, v, -0.12, 0.3, 0.16, 0.38, 0.036), line(x, v, -0.04, 0.56, 0.05, 0.24, 0.036)) < 0) return 'stripe';
} };

const yongsubrow = face({ dot: '#f0eae8' }, (x, v, ax, m) => { if (m === 'body' && disc(ax - 0.3, v - 0.42, 0.095, 0.075) < 0) return 'dot'; });

// --- rtg_caps_: LogJam, Old Birdo and Walter

const logjamcane = { paints: { red: '#e02c24' }, mark(x, y, z, m) { return m === 'log' && sin(x * 9 + (z - y) * 5 + 1.2) > 0.25 ? 'red' : undefined; } };

const birdotongue = face({ tongue: '#ec3c34', ink: '#1c1a1e' }, (x, v, ax, m) => {
  if (m !== 'beak') return;
  if (poly(ax, v, [0.02, 0.34, 0.07, 0.0, 0.085, -0.5, 0, -0.56]) < 0) return 'tongue';
  if (disc(x, v + 0.5, 0.15, 0.17) < 0) return 'ink';
});

const birdopink = face({ milk: '#f8eef4' }, (x, v, ax, m) => { if (m === 'beak' && ax < 0.13 + 0.4 * max(0, v)) return 'milk'; });

const birdodots = { paints: { dot: '#ecece8', yellow: '#f0d020' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), ax = abs(x);
  if (m === 'beak') { const k = poly(ax, v, [-0.5, 0.58, 0.03, 0.58, 0.36, 0.18, 0.4, -0.06, 0.3, -0.52, 0.17, -0.86, 0.05, -0.97, -0.5, -0.97]); return k > -0.17 && k < -0.05 && v > -0.5 ? 'yellow' : undefined; }
  if (m === 'body' && n > 0 && v < -0.35) for (const [a, b] of [[-0.45, -0.5], [-0.3, -0.76], [-0.02, -1.02], [0.36, -0.72], [0.52, -0.46], [0.3, -0.98], [-0.52, -0.96]]) if (disc(x - a, v - b, 0.1) < 0) return 'dot';
} };

const waltercream = face({ cream: '#c4dcec', mist: '#7c94a4' }, (x, v, ax, m, X, y, z) => { if (m !== 'body') return; const k = v + 0.3 - 0.5 * ax + 0.35 * (noise(x * 4, v * 4, z * 2, 9) - 0.5); return k > 0.08 ? 'cream' : k > -0.06 ? 'mist' : undefined; }, -0.3);

// --- Unknown Keycaps: Stoner “PlainHead”. Drawings under the clear top.

const plainheadpetals = { paints: { petal: '#f0508c' }, mark(x, y, z, m) { return m === 'top' && min(disc((x - 0.2) * 0.9 + (y - 0.56) * 0.4, (y - 0.56) * 0.9 - (x - 0.2) * 0.4, 0.14, 0.07), disc((x - 0.36) * 0.7 - (y - 0.36) * 0.7, (y - 0.36) * 0.7 + (x - 0.36) * 0.7, 0.12, 0.065), disc(x + 0.02, y - 0.38, 0.08, 0.055)) < 0 ? 'petal' : undefined; } };

const plainhead420 = { paints: { chalk: '#e4e4ea' }, mark(x, y, z) { const w = (y - 0.32) * 1.05; return z > 1.2 && min(line(x, w, -0.48, 0.34, -0.5, -0.02, 0.05), line(x, w, -0.5, -0.02, -0.2, -0.02, 0.05), line(x, w, -0.26, 0.34, -0.26, -0.24, 0.05), stroke(x, w, [-0.1, 0.24, 0.02, 0.35, 0.12, 0.24, -0.1, -0.22, 0.14, -0.22], 0.05), abs(disc(x - 0.38, w - 0.06, 0.13, 0.25)) - 0.05) < 0 ? 'chalk' : undefined; } };

const plainheadsun = { paints: { teal: '#28a8b8', purple: '#7c4ca0', ray: '#fbf0b8', red: '#f4541c' }, mark(x, y, z, m) {
  if (z < 1.2) return;
  const p = x, q = y - 0.12, r = hypot(p, q), a = atan2(p, q);
  if (r < 0.26) return 'teal';
  if (r < 0.36 + 0.04 * cos(a * 12)) return 'purple';
  if (m === 'top' && r > 0.44 && r < 0.8 && cos(a * 7) > 0.55) return cos(a * 3.5) > 0 ? 'ray' : 'red';
} };

const plainheadcross = { paints: { chalk: '#f0e8ee', smoke: '#a07c9c' }, mark(x, y, z, m) {
  if (z > 1.2 && min(line(x, y, 0.02, 0.64, -0.02, 0.06, 0.042), line(x, y, -0.24, 0.24, 0.24, 0.3, 0.042)) < 0) return 'chalk';
  if (m === 'top' && noise(x * 4, y * 4, 1, 14) > 0.62) return 'smoke';
} };

const plainheadvapor = { paints: { hot: '#f83c74', sky: '#b4e4f4' }, mark(x, y, z, m) {
  if (m === 'top') return x + 0.5 * y > 0.55 ? 'hot' : noise(x * 3, y * 3, 1, 5) > 0.6 ? 'sky' : undefined;
  if (m === 'body' && z > 0.78 && z < 1.2 && x > 0.6) return 'hot';
} };

// Unknown Keycaps: words and crosses scratched into the coffin lid, and pupils for the ones still awake.
const brainDeadLid = (paints, lid, pupil) => ({ paints, mark(x, y, z, m) {
  if (m === 'slab') return lid(x, y) ? 'ink' : undefined;
  if (m === 'eye' && pupil) return pupil(abs(x) - 0.41, y * 0.6 + (z - 0.86) * 0.8 + 0.32) ? 'pupil' : undefined;
} });
const brainDeadCross = (x, y) => min(rect(x, y - 0.12, 0.03, 0.2, 0), rect(x, y - 0.19, 0.13, 0.03, 0)) < 0;
const brainDeadWord = write([['DEAD', -0.36, 0.1, 0.15, 0.16, 0]]);
const braindeadword = brainDeadLid({ ink: '#5c5a60' }, brainDeadWord);
const braindeadcross = brainDeadLid({ ink: '#eceae0' }, brainDeadCross);
const braindeadwave = brainDeadLid({ ink: '#e4e0f4', pupil: '#1c1a22' }, brainDeadCross, (p, q) => disc(p, q + 0.08, 0.2, 0.15) < 0);
const braindeadleaf = brainDeadLid({ ink: '#c4e0c4', pupil: '#2c2830' }, (x, y) => min(line(x, y, -0.32, -0.04, 0.32, 0.26, 0.035), line(x, y, -0.32, 0.26, 0.32, -0.04, 0.035)) < 0, (p, q) => disc(p, q + 0.1, 0.12) < 0);
const braindeadtomb = brainDeadLid({ ink: '#d8442c' }, (x, y) => min(rect(x, y - 0.12, 0.03, 0.2, 0), rect(x, y - 0.05, 0.13, 0.03, 0)) < 0);

// Inkblot Caps: only the outline of the pupils glows.
const jack2neon = { paints: { dark: '#26262a' }, mark(x, y, z, m) {
  if (m !== 'pupil') return;
  const p = x - (x < 0 ? -1 : 1) * 0.4, q = y - 0.36;
  return max(disc(p, q, 0.13, 0.15), -0.93 * p - 0.37 * q - 0.82 * hypot(p, q) + 0.05) < 0 ? 'dark' : undefined;
} };
const jackCheeks = (c) => ({ paints: { blush: c }, mark(x, y, z, m) { return m === 'body' && z > 0.9 && disc(abs(x) - 0.52, y - 0.05, 0.12, 0.08) < 0 ? 'blush' : undefined; } });
const jack1blush = jackCheeks('#f4b4b4'), jack1mauve = jackCheeks('#e0a8bc');

// Inkblot Caps: what looks out from under the hatch, and the paint on the rest of the key.
const stalkerEvery = (a, k, s) => a - s * max((1 - k) / 2, min((k - 1) / 2, round(a / s + ((k + 1) % 2) / 2) - ((k + 1) % 2) / 2));
const stalkerLook = (paints, eyes, rest) => ({ paints, mark(x, y, z, m) {
  if (m === 'pit') return eyes(x, z - 0.84);
  const [u, w] = flat(x, y, z);
  return u === x && z <= 0.95 && y > 0 ? undefined : rest(u, w, z > 0.95 ? 0 : u !== x ? 2 : 1, y);
} });
const stalkerstriker = stalkerLook({ white: '#ffffff', ink: '#16182c' }, (x, w) => {
  const d = disc(abs(x) - 0.24, w, 0.13);
  return d < 0 && (d > -0.04 || disc(abs(x) - 0.24 - 0.04 * (x < 0 ? -1 : 1), w - 0.02, 0.05) < 0) ? 'white' : undefined;
}, (u, w, side, y) => {
  if (side === 0) {
    const d = hypot(u, y - 0.1);
    if (d > 0.36) return;
    const a = stalkerEvery(atan2(u, y - 0.1), 5, (2 * PI) / 5), p = d * sin(a), q = d * cos(a);
    return disc(p, q - 0.22, 0.085, 0.085) < 0 ? 'white' : 'ink';
  }
  // Milk running over the edge.
  if (side === 1 && (w > -8.5 || min(line(u, w, -0.5, -8.4, -0.48, -8.74, 0.07), disc(u + 0.48, w + 8.76, 0.11), line(u, w, -0.06, -8.4, -0.06, -8.6, 0.08), disc(u + 0.06, w + 8.64, 0.11), line(u, w, 0.42, -8.4, 0.42, -8.68, 0.07), disc(u - 0.42, w + 8.72, 0.12)) < 0) && abs(u) < 0.76) return 'white';
  if (side === 2 && y < -0.3 && min(line(u, w, 4.3, 0.56, 4.44, 0.6, 0.06), line(u, w, 4.44, 0.62, 4.46, 0.42, 0.07)) < 0) return 'white';
});
const stalkerrainbow = stalkerLook({ white: '#f2f1ee', a: '#a4d02c', b: '#f4d424', c: '#f08c24', d: '#e0343c', e: '#7844a8', f: '#2c6cd0' }, (x, w) => {
  const d = disc(abs(x) - 0.24, w, 0.12);
  return d < 0 && (d > -0.035 || disc(abs(x) - 0.27, w - 0.04, 0.035) < 0) ? 'white' : undefined;
}, (u, w, side, y) => (side < 2 && abs(u + 0.02) < 0.5 ? 'abcdef'[floor((u + 0.52) * 6)] : undefined));
const stalkerEye = (u, w, a, b, k) => { const p = (u - a) / k, q = (w - b) / k, d = max(hypot(p, q + 0.6), hypot(p, q - 0.6)) - 1.15; return d > 0 ? undefined : hypot(p, q) < 0.2 ? 'ink' : hypot(p, q) < 0.42 ? 'iris' : 'white'; };
const stalkereyes = stalkerLook({ white: '#f4f2f0', iris: '#84868c', ink: '#1c181c', gap: '#6c2030', glow: '#f07c88' }, (x, w) => stalkerEye(x, w, -0.04, 0, 0.26), (u, w, side, y) => {
  for (const [a, b, k] of [[-0.36, -8.68, 0.2], [4.72, 0.52, 0.2], [5.36, 0.34, 0.2], [0.26, 0.42, 0.19]]) { const e = stalkerEye(u, w, a, b, k); if (e) return e; }
  let d1 = 9, d2 = 9; const p = u * 2.7, q = w * 2.7;
  for (let i = floor(p) - 1; i < floor(p) + 3; i++) for (let j = floor(q) - 1; j < floor(q) + 3; j++) { const d = hypot(p - i - 0.7 * noise(i * 5.7, j * 3.9, 1, 3), q - j - 0.7 * noise(i * 3.1, j * 7.3, 2, 5)); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
  return d2 - d1 < 0.16 ? 'gap' : d1 < 0.24 ? 'glow' : undefined;
});
// Arcade, as its photo has it: under a black light, where only the carpet pattern and the eyes shine.
const stalkerNeon = (c) => ({ c, glow: c });
const stalkerarcade = stalkerLook({ pink: stalkerNeon('#f8386c'), green: stalkerNeon('#2ce888'), orange: stalkerNeon('#f8904c'), violet: stalkerNeon('#5c34e4') }, (x, w) => {
  const u = abs(x) - 0.24;
  return hypot(u, w) > 0.13 ? undefined : hypot(x < 0 ? x + 0.3 : x - 0.19, w - 0.05) < 0.075 ? 'violet' : 'pink';
}, (u, w, side) => {
  const tri = (a, b, k, t) => { const at = (i) => { const g = t + (i * 2 * PI) / 3; return [a + 1.2 * k * cos(g), b + 1.2 * k * sin(g)]; }; return stroke(u, w, [...at(0), ...at(1), ...at(2), ...at(3)], 0.034) < 0; };
  const loop = (a, b, r) => abs(hypot(u - a, w - b) - 1.15 * r) < 0.036, bolt = (a, b, k) => stroke(u, w, [a - k, b + k, a + 0.5 * k, b + 0.8 * k, a - 0.4 * k, b - 0.1 * k, a + k, b - 0.2 * k, a + 0.2 * k, b - k], 0.026) < 0;
  const wave = (a, b, k) => stroke(u, w, [a - k, b - 0.5 * k, a - 0.4 * k, b + 0.4 * k, a + 0.2 * k, b - 0.3 * k, a + k, b + 0.6 * k], 0.03) < 0;
  if (side === 0) return tri(-0.34, 0.3, 0.15, 0.3) || tri(0.36, -0.22, 0.13, 1.2) ? 'pink' : loop(0.3, 0.3, 0.1) || wave(-0.3, -0.24, 0.14) ? 'green' : bolt(0.0, 0.12, 0.1) || bolt(0.06, -0.42, 0.08) ? 'orange' : undefined;
  if (side === 1) return tri(-0.4, -8.48, 0.15, 0.4) || tri(0.34, -8.72, 0.17, 1.9) ? 'pink' : loop(-0.6, -8.8, 0.1) || wave(0.3, -8.8, 0.16) || wave(-0.62, -8.3, 0.1) ? 'green' : bolt(0.06, -8.42, 0.1) ? 'orange' : undefined;
  const a = 5 * (u > 0 ? 1 : -1);
  return tri(a + 0.4, 0.56, 0.14, 0.8) || tri(a - 0.1, 0.24, 0.13, 2.1) ? 'pink' : loop(a - 0.4, 0.38, 0.09) || wave(a + 0.5, 0.24, 0.12) ? 'green' : bolt(a, 0.6, 0.12) ? 'orange' : undefined;
});
// Blanks: a pale, chalky top that the rust has eaten into, on rusty sides.
const blanksrust = { paints: { chalk: { c: ['#ced6de', '#b6bec8', '#dce2e8'], mix: 'marble', matte: true } }, mark(x, y, z) { return z > 0.9 && noise(x * 3.2, y * 3.2, 1, 7) + 0.3 * noise(x * 9, y * 9, 2, 3) > 0.54 ? 'chalk' : undefined; } };
const stalkerRip = write([['RIP', -0.3, -0.24, 0.16, 0.11, 0]]);
const stalkergrave = stalkerLook({ white: '#eceaec', ink: '#1e1d21' }, (x, w) => max(abs(disc(abs(x) - 0.24, w - 0.03, 0.12, 0.1)) - 0.026, w - 0.02) < 0 ? 'white' : undefined, (u, w, side, y) => {
  if (side === 0) {
    const s = rect(u, y - 0.04, 0.44, 0.5, 0.12);
    if (abs(s) < 0.03) return 'ink';
    if (s > 0) return;
    if (stalkerRip(u, y)) return 'ink';
    const skull = min(disc(u, y - 0.28, 0.17, 0.14), rect(u, y - 0.12, 0.09, 0.07, 0.02));
    return abs(skull) < 0.022 || disc(abs(u) - 0.07, y - 0.26, 0.045) < 0 || disc(u, y - 0.17, 0.02) < 0 ? 'ink' : undefined;
  }
  if (stroke(u, w, [0.44, -8.36, 0.28, -8.5, 0.42, -8.64, 0.32, -8.86], 0.034) < 0 || stroke(u, w, [0.28, -8.5, 0.1, -8.58], 0.03) < 0 || stroke(u, w, [-0.86, -8.72, -0.6, -8.62, -0.46, -8.78, -0.36, -8.74], 0.03) < 0 || stroke(u, w, [4.9, 0.9, 5, 0.7, 4.86, 0.5, 4.98, 0.3], 0.03) < 0) return 'ink';
  const i = floor(u * 7), j = floor(w * 7), h = noise(i * 5.7, j * 3.9, 1, 3), g = noise(i * 3.1, j * 7.3, 2, 5);
  return hypot(u * 7 - i - 0.2 - 0.6 * h, w * 7 - j - 0.2 - 0.6 * g) < 0.6 * (g - 0.44) ? 'ink' : undefined;
});
const stalkersoot = stalkerLook({ white: '#f4f3ee', ink: '#1c1c1f', star: '#ffd02c', gold: '#ffe888' }, (x, w) => {
  const d = hypot(abs(x) - 0.22, w);
  return d < 0.03 ? 'ink' : d < 0.125 ? 'white' : undefined;
}, (u, w, side, y) => {
  if (side === 1) { const p = u, q = w + 8.68, r = hypot(p, q); if (r < 0.2 + 0.07 * cos(atan2(q, p) * 6)) return r < 0.08 ? 'gold' : 'star'; }
  if (side === 0) return;
  const row = w - (side === 1 ? -9 : 0);
  return abs(row - 0.44 - 0.03 * sin(u * 9)) < 0.018 || (abs(stalkerEvery(u + (row > 0.44 ? 0.1 : 0), 20, 0.3)) < 0.017 && abs(row - (row > 0.44 ? 0.6 : 0.24)) < 0.11) ? 'ink' : undefined;
});

// Rath: painted tips, a mask round the eyes, a head of golden hair.
const teenrootTips = (c, from, wave) => ({ paints: { tip: c }, mark(x, y, z, m) { return m === 'body' && V(y, z) > from + wave * (noise(x * 7, 1, 1, 6) - 0.5) - 0.1 * abs(x) ? 'tip' : undefined; } });
const teenrootmoss = teenrootTips('#5c9c4c', 1.0, 0.24), teenrootstraw = teenrootTips('#ece0a0', 0.86, 0.5);
const teenrootmask = face({ mask: '#26282c' }, (x, v, ax, m) => (m === 'body' && rect(ax - 0.5 + 0.1 * (v - 0.1), v - 0.12 - 0.2 * (ax - 0.5), 0.33, 0.33, 0.1) + 0.05 * (noise(x * 8, v * 3, 1, 3) - 0.5) < 0 ? 'mask' : undefined));
const teenrootgold = { paints: { gold: '#f0c81c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), ax = abs(x), n = N(y, z);
  return v > 0.56 - 0.1 * ax + 0.08 * noise(x * 9, 1, 1, 3) || (n > 0 && line(ax, v, 0.2, 0.2, 0.74, 0.44, 0.11) < 0) ? 'gold' : undefined;
} };

/** An orange tide up the skirt with a ragged edge, black and white licks on it. */
const leaftiger = { paints: { flame: '#ff8422', stripe: '#1f1c1e', lick: '#f6f2ea' }, mark(x, y, z, m) {
  if (m !== 'body' || z > 0.86) return;
  const u = abs(x) > abs(y) ? y : x, t = u * 3.4 + 0.3, w = z - 0.62 - 0.1 * sin(u * 4 + 1);
  if (w > 0) return;
  const f = t - round(t), g = z - 0.4 - 0.12 * sin(round(t) * 2.4);
  if (hypot((f + g * 0.9) * 0.29, g * 0.45) < 0.085) return round(t) % 2 ? 'stripe' : 'lick';
  return 'flame';
} };

/** Two red clown points over the eyes. */
const bangbangbrow = face({ red: '#e0302a' }, (x, v, ax, m) => {
  if (m !== 'skull') return;
  const a = abs(x + 0.05 + 0.06 * v) - 0.18;
  if (poly(a, v + 0.1, [-0.11, 0.2, 0.12, 0.17, 0.0, 0.4]) < 0) return 'red';
});

const bangbangrainbow = face({ green: '#28c04e', mint: '#3cc8a0', blue: '#2a70e0', violet: '#4a3494', yellow: '#eed440', red: '#f03c30' }, (x, v, ax, m) => {
  if (m !== 'lock') return;
  const a = atan2(v + 0.05, x + 0.05);
  if (a > 1.35 && a < 2.1) return 'green';
  if (a >= 2.1 && a < 2.75) return 'mint';
  if (a >= 2.75 || a < -2.9) return 'blue';
  if (a < -2.2) return 'violet';
  if (a > 0.55) return 'yellow';
  if (a > -0.9) return 'red';
});

const bangbangdreams = face({ gold: '#dcc44c' }, (x, v, ax, m) => {
  if (m !== 'lock') return;
  const a = atan2(v + 0.05, x + 0.05);
  if (sin(a * 4.5 + 0.8) > 0.1) return 'gold';
});

/** Pale dots in the lion's eyes and a cross on one cheek. */
const shidreams = face({ mint: '#6fdcd0', cross: '#ee9ad4' }, (x, v, ax, m) => {
  if (m === 'spark' && v > 0.3) return 'mint';
  if (m === 'face' && min(line(x, v, 0.32, -0.36, 0.5, -0.5, 0.025), line(x, v, 0.48, -0.34, 0.34, -0.52, 0.025)) < 0) return 'cross';
});

/** Tears running from both eyes. */
const shihyper = face({ tear: '#22b0c0' }, (x, v, ax, m) => {
  if (m === 'spark' && v > 0.3) return 'tear';
  if (m === 'face' && min(line(ax, v, 0.24, -0.25, 0.24, -0.4, 0.028), line(ax, v, 0.33, -0.25, 0.34, -0.5, 0.032), line(ax, v, 0.42, -0.22, 0.43, -0.36, 0.028)) < 0) return 'tear';
});

const shihoney = face({ lip: '#ee7a3c' }, (x, v, ax, m) => {
  if (m === 'face' && disc(x, v + 0.48, 0.15, 0.11) < 0 && disc(x, v + 0.48, 0.045, 0.045) > 0) return 'lip';
});

const dancehoney = face({ lip: '#ee7a48' }, (x, v, ax, m) => {
  const d = rect(x, v + 0.36 - 0.5 * x * x, 0.36, 0.13, 0.1);
  if (m === 'face' && d > -0.03 && d < 0.09) return 'lip';
});

const dancedora = face({ red: '#a01c34' }, (x, v, ax, m) => {
  if (m === 'face' && disc(x, v + 0.09, 0.09, 0.075) < 0) return 'red';
});

/** A torn white patch round one eye. */
const elipatch = face({ white: '#f6f2f2' }, (x, v, ax, m) => {
  if (m === 'face' && (poly(x - 0.34, v, [-0.16, -0.12, -0.22, 0.08, -0.1, 0.2, -0.2, 0.38, -0.04, 0.3, 0.02, 0.44, 0.08, 0.26, 0.26, 0.24, 0.24, 0.02, 0.1, -0.16])) < 0) return 'white';
});

const elipika = { paints: { tip: '#221e1e', cheek: '#c43020' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'ear' && ax * 0.78 + v * 0.62 > 1.0) return 'tip';
  if (m === 'face' && N(y, z) > 0.3 && disc(ax - 0.5, v + 0.16, 0.08) < 0) return 'cheek';
} };

/** Dark stripes under both eyes. */
const elistripes = face({ scar: '#6e2c34' }, (x, v, ax, m) => {
  if (m === 'face' && abs(v + 0.18 - 0.1 * (ax - 0.4)) < 0.09 && ax > 0.28 && ax < 0.62 && abs((ax - 0.32) / 0.115 - round((ax - 0.32) / 0.115)) < 0.24) return 'scar';
});

const inkmpika = { paints: { tip: '#221e1e', cheek: '#c43024' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'ear' && v > 0.86) return 'tip';
  if ((m === 'body' || m === 'muzzle') && N(y, z) > 0 && disc(ax - 0.72, v + 0.5, 0.07) < 0) return 'cheek';
} };

/** A red war stripe over one eye and down the cheek. */
const inkmgod = face({ blood: '#b02a30' }, (x, v, ax, m) => {
  if (m === 'muzzle' || m === 'eye') return;
  if (poly(x, v, [0.02, 1.0, 0.3, 0.98, 0.32, 0.6, 0.5, 0.26, 0.56, 0.0, 0.4, 0.02, 0.32, 0.3, 0.1, 0.62]) < 0) return 'blood';
  if (poly(x, v, [0.62, -0.28, 0.84, -0.26, 0.82, -0.46, 0.7, -0.42]) < 0) return 'blood';
});

/** Whiskers and round pupils. */
const inkmderp = face({ ink: '#1c1a1e' }, (x, v, ax, m) => {
  if (m === 'eye' && disc(x - 0.52 * (x > 0 ? 1 : -1) + 0.02, v + 0.06, 0.06, 0.08) < 0) return 'ink';
  if (m === 'muzzle' && min(line(ax, v, 0.16, -0.36, 0.42, -0.24, 0.024), line(ax, v, 0.16, -0.5, 0.48, -0.44, 0.024), line(ax, v, 0.14, -0.62, 0.42, -0.68, 0.024)) < 0) return 'ink';
});

const inkmwade = face({ ink: '#26222a' }, (x, v, ax, m) => {
  if (m === 'body' && inkmPatch(ax - 0.6, v + 0.04, 0.3, 0.32) < 0) return 'ink';
});
const inkmPatch = (x, y, a, b) => disc(x * 0.94 + y * 0.34, y * 0.94 - x * 0.34, a, b);

const g094pika = { paints: { tip: '#221e1e', cheek: '#d02c24' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z);
  if (abs(x) > 0.7 && z > 1.24) return 'tip';
  if (N(y, z) > 0 && min(disc(x - 0.44, v - 0.1, 0.075), disc(x + 0.92, v + 0.04, 0.07)) < 0) return 'cheek';
} };

/** Painted eyebrows and a big drooping moustache; flowers on the collar. */
const frank2mucha = { paints: { hair: '#221e26', leaf: '#3a8a48', bloom: '#2c60b8', heart: '#e8c028' }, mark(x, y, z, m) {
  const ax = abs(x), v = V(y, z), n = N(y, z);
  if (m === 'base') {
    const u = abs(x) > abs(y) ? y : x, p = u * 2.6 - round(u * 2.6), q = (z - 0.24) * 2.6, r = hypot(p, q);
    if (r < 0.1) return 'heart';
    if (r < 0.34) return cos(atan2(q, p) * 6) > 0 ? 'bloom' : 'leaf';
    return;
  }
  if (n < 0.2) return;
  if ((m === 'body' || m === 'lip') && stroke(ax, v, [0, -0.2, 0.18, -0.21, 0.34, -0.34, 0.38, -0.44], 0.065) < 0) return 'hair';
  if (m === 'body' && stroke(ax, v, [0.12, 0.5, 0.34, 0.46, 0.6, 0.28], 0.05) < 0) return 'hair';
} };

/** Blue on the nose and running from the corners of the mouth. */
const frank2blue = face({ blue: '#1c50b8' }, (x, v, ax, m) => {
  if (m === 'body' && disc(x, v + 0.03, 0.11, 0.13) < 0) return 'blue';
  if ((m === 'body' || m === 'lip') && min(stroke(x, v, [0.33, -0.44, 0.38, -0.6, 0.35, -0.74], 0.05), stroke(x, v, [-0.33, -0.46, -0.37, -0.56], 0.05)) < 0) return 'blue';
}, 0.2);

// Martian King: a striped shirt with braces and greasepaint, a scaly glaze, a ruff collar with one big button
const martianburger = face({ brown: '#6e2f22', white: '#f3ece2', ink: '#26211f', hair: '#8a3a28' }, (x, v, ax, m, X, y, z) => {
  if (m === 'body') return ax < 0.62 + 0.1 * (z < 0.5) && z > 0.08 ? (sin(hypot(x, v - 0.1) * 26) > 0 ? 'brown' : 'white') : undefined;
  if (m === 'face' && v > 0.6 + 0.12 * sin(x * 40)) return 'hair';
  if (m === 'face' && (disc(ax - 0.24, v - 0.29, 0.05, 0.1) < 0 || disc(ax - 0.28, v + 0.17, 0.1, 0.025) < 0)) return 'ink';
}, -9);
const martianscales = face({ white: '#dfe6f0', blue: '#3558a0' }, (x, v, ax, m, X, y, z) => {
  if (m === 'body') { const a = Math.abs(x) > Math.abs(y) ? y : x, r = floor(z / 0.17), u = a / 0.2 + (r & 1) * 0.5; return disc((u - floor(u) - 0.5) * 0.2, z - (r + 0.5) * 0.17, 0.06, 0.055) < 0 ? 'white' : undefined; }
  if (m === 'face' && v > 0.55 && sin(x * 34) > -0.2) return 'blue';
}, -9);
const martiancollar = face({ red: '#cf2430', gold: '#f0d028', ink: '#1c1b20', brow: '#8fcfcf' }, (x, v, ax, m, X, y, z) => {
  if (m === 'body') { if (disc(x - 0.04, v + 1.04, 0.12, 0.1) < 0) return disc(x - 0.04, v + 1.04, 0.045, 0.045) < 0 ? 'ink' : 'gold'; return abs(hypot(x, v + 0.1) - 0.93) < 0.07 && v < -0.2 ? 'red' : undefined; }
  if (m === 'face' && v > 0.24) return 'brow';
}, -0.2);

// Carol: a bandit mask, the bell on its ribbon
const carolmask = face({ ink: '#2b2a2e' }, (x, v, ax, m) => (m === 'body' && disc(ax - 0.28, v - 0.72, 0.3, 0.2) < 0.03 * sin(x * 40) ? 'ink' : undefined));
const carolbell = face({ red: '#d3222c', gold: '#f2cf2e' }, (x, v, ax, m) => { if (m === 'body' && v < -0.7 && v > -0.95) return disc(x, v + 0.83, 0.09) < 0 ? 'gold' : ax < 0.36 && abs(v + 0.82) < 0.05 + 0.1 * ax ? 'red' : undefined; });

// Troy: painted faces
const troyjoker = face({ green: '#1f9148', red: '#e8442c', glint: '#f6f4f0' }, (x, v, ax, m) => {
  if (m === 'face') { if (abs(ax - 0.21) * 1.7 + abs(v - 0.47) < 0.24) return 'green'; return abs(hypot(x, v - 0.4) - 0.13) < 0.035 && v < 0.36 ? 'red' : undefined; }
  if (m === 'eye' && abs(ax - 0.21) * abs(v - 0.49) < 0.0004) return 'glint';
  if (m === 'wolf' && v < -0.58 && v > -0.68 && ax < 0.44) return 'red';
});
const troystars = face({ ink: '#262325', tongue: '#e9e2de' }, (x, v, ax, m) => { if (m === 'eye' && (min(abs(ax - 0.21), abs(v - 0.49)) < 0.02 || disc(ax - 0.21, v - 0.49, 0.04) < 0)) return 'ink'; if (m === 'face' && disc(x, v - 0.27, 0.03, 0.05) < 0) return 'tongue'; });
const troyglints = face({ glint: '#f8f6f2', blush: '#f0928c' }, (x, v, ax, m) => { if (m === 'eye' && (disc(ax - 0.19, v - 0.52, 0.035) < 0 || disc(ax - 0.24, v - 0.45, 0.022) < 0)) return 'glint'; if (m === 'face' && disc(ax - 0.34, v - 0.35, 0.05, 0.035) < 0) return 'blush'; });
const troysharingan = face({ ink: '#1f1b1d', red: '#d3222c' }, (x, v, ax, m) => { if (m === 'eye') { const p = ax - 0.21, q = v - 0.49, r = hypot(p, q); return r < 0.022 || (abs(r - 0.055) < 0.022 && sin(atan2(q, p) * 3) > 0.3) ? 'ink' : undefined; } if (m === 'wolf' && v > -0.12) return 'red'; });
const troysleepy = face({ ink: '#2b2a2e', gold: '#f2c81c' }, (x, v, ax, m) => { if (m === 'eye' && abs(v - 0.49) < 0.022 && abs(ax - 0.21) < 0.05) return 'ink'; if (m === 'face' && disc(ax - 0.3, v - 0.33, 0.035) < 0) return 'gold'; });

// JawZ: moustaches, a word on the belly, tongues
const jawzautumn = face({ ink: '#1f1a26', tongue: '#ef7f8c', red: '#d42830', gold: '#f2b41c' }, (x, v, ax, m) => {
  if (m === 'face' && stroke(ax, v, [0.12, 0.6, 0.2, 0.55, 0.32, 0.57, 0.38, 0.63], 0.045) < 0) return 'ink';
  if (m === 'mouth' && disc(x - 0.04, v + 0.08, 0.2, 0.12) < 0) return 'tongue';
  if (m === 'belly') return ax > 0.4 ? 'red' : ax > 0.3 ? 'gold' : undefined;
});
const jawzsoju = face({ ink: '#1c1b20', lash: '#f08a80' }, (x, v, ax, m) => {
  if (m === 'belly' && (stroke(x, v, [-0.2, -0.26, -0.3, -0.24, -0.34, -0.31, -0.23, -0.37, -0.27, -0.45, -0.37, -0.43], 0.022) < 0 || abs(disc(x + 0.11, v + 0.39, 0.055, 0.06)) < 0.02 || stroke(x, v, [0.12, -0.32, 0.12, -0.46, 0.05, -0.52, -0.02, -0.5], 0.022) < 0 || stroke(x, v, [0.2, -0.3, 0.21, -0.41, 0.28, -0.41, 0.31, -0.3, 0.33, -0.42], 0.022) < 0)) return 'ink';
  if (m === 'eye' && v > 0.76) return 'lash';
});
const jawzhungry = face({ blue: '#3f8fe2', red: '#dc342e' }, (x, v, ax, m, X, y, z) => {
  if (m === 'body' && v < 0.02 && z > 0.36) return x < 0 ? 'blue' : 'red';
  if (m === 'fist' && x < 0) return 'blue';
  if (m === 'stripe' && floor(ax * 19 / (2 * PI) + 0.06) % 2) return 'blue';
}, -9);
const jawzmouse = face({ tongue: '#f093a0', button: '#f2ece0' }, (x, v, ax, m) => { if (m === 'mouth' && disc(x + 0.02, v + 0.07, 0.2, 0.13) < 0) return 'tongue'; if ((m === 'pants' || m === 'stripe') && disc(ax - 0.15, v + 0.75, 0.045) < 0) return 'button'; });
const jawzwario = face({ ink: '#1d1a1e', gold: '#f0cc20', blue: '#3c50b8' }, (x, v, ax, m) => {
  if (m === 'face' && (stroke(ax, v, [0.06, 0.53, 0.18, 0.64, 0.24, 0.53, 0.34, 0.65, 0.4, 0.54], 0.035) < 0)) return 'ink';
  if ((m === 'eye' || m === 'face') && v > 0.84 && ax > 0.4 && ax < 0.76) return 'ink';
  if (m === 'belly') return v > -0.36 && abs(ax - 0.27) > 0.05 ? 'gold' : disc(ax - 0.2, v + 0.48, 0.035) < 0 ? 'gold' : undefined;
  if (m === 'pants' && v > -0.72 && ax > 0.4) return 'blue';
});

// Toni: blotches and freckles
const tonihyper = face({ plum: '#8f3f9c', mint: '#5bd6c2' }, (x, v, ax, m) => {
  if (m === 'horn') return v < 0.98 ? 'mint' : 'plum';
  if (m === 'hat' && (v < 0.46 && x > -0.1 && x < 0.34 || disc(x + 0.7, v - 0.5, 0.13) < 0 || disc(x + 0.62, v - 0.95, 0.1) < 0 || disc(x - 0.7, v - 0.55, 0.1) < 0)) return 'plum';
  if (m === 'face' && (disc(x + 0.02, v - 0.24, 0.035) < 0 || disc(x - 0.14, v - 0.28, 0.03) < 0 || disc(x - 0.56, v + 0.24, 0.05) < 0 || disc(x + 0.4, v + 0.36, 0.05, 0.04) < 0 || disc(x + 0.22, v + 0.44, 0.09, 0.04) < 0 || disc(x + 0.55, v + 0.22, 0.04) < 0)) return 'plum';
});
const tonibeamer = face({ mint: '#9fe6d8', rose: '#ee576b' }, (x, v, ax, m) => { if (m === 'horn' && v < 0.98) return 'rose'; if (m === 'face' && disc(x + 0.42, v + 0.36, 0.09, 0.07) < 0) return 'mint'; if (m === 'hat' && (line(x, v, -0.62, 0.52, -0.5, 0.58, 0.035) < 0 || line(x, v, 0.6, 0.62, 0.7, 0.56, 0.035) < 0 || line(x, v, 0.02, 0.92, 0.12, 0.92, 0.03) < 0)) return 'mint'; if (m === 'hair' && sin(v * 26) > 0.5) return 'mint'; }, -0.5);
const tonibananie = face({ slate: '#55585f', gold: '#ecc028' }, (x, v, ax, m, X, y, z) => { if (m === 'face' && stroke(x, v, [-0.52, -0.3, -0.48, -0.42], 0.03) < 0 || m === 'face' && stroke(x, v, [-0.34, -0.42, -0.28, -0.5], 0.03) < 0 || m === 'face' && stroke(x, v, [-0.12, -0.44, -0.06, -0.52], 0.03) < 0) return 'slate'; if (m === 'body' && z < 0.24) return 'slate'; if (m === 'hair' && sin(v * 24) > 0.55) return 'gold'; }, -9);
const tonimono = face({ ink: '#2b2b30', red: '#d8342a' }, (x, v, ax, m) => {
  if (m === 'horn' && v < 0.98) return 'ink';
  if (m === 'face') { if (disc(x + 0.04, v - 0.2, 0.035) < 0 || disc(x - 0.1, v - 0.26, 0.03) < 0 || disc(x + 0.6, v + 0.12, 0.05, 0.07) < 0 || disc(x + 0.24, v + 0.46, 0.08, 0.07) < 0 || disc(x - 0.5, v + 0.42, 0.08, 0.05) < 0) return 'ink'; return min(line(x, v, 0.46, -0.24, 0.64, -0.2, 0.012), line(x, v, 0.52, -0.16, 0.5, -0.29, 0.012), line(x, v, 0.6, -0.14, 0.58, -0.27, 0.012)) < 0.006 ? 'red' : undefined; }
  if (m === 'hair' && sin(v * 24 + 4 * noise(x * 4, v * 4, 1, 2)) > 0.2) return 'red';
}, -0.5);
const tonicandy = face({ white: '#f8f4ee', red: '#c62c28', gold: '#e8c82c', brow: '#dcb98a' }, (x, v, ax, m, X, y, z) => {
  if (m === 'hat') { const i = floor(x / 0.24 + 0.5 * (floor(v / 0.2) & 1)), j = floor(v / 0.2), h = noise(i * 5.3, j * 7.1, 1, 9); return disc(x - (i + 0.5 - 0.5 * (j & 1)) * 0.24, v - (j + 0.5) * 0.2, 0.03 + 0.05 * h) < 0 ? 'white' : undefined; }
  if (m === 'face' && disc(ax - 0.5, v + 0.24, 0.07, 0.08) < 0) return 'red';
  if (m === 'body' && sin(x * 11 + v * 16) > 0.1) return 'red';
  if (m === 'hair' && sin(v * 24) > 0.4) return 'gold';
}, -9);

// The Deem v2: black brows streaked with red
const deemstreaks = face({ red: '#d8243c' }, (x, v, ax, m) => (m === 'brow' && sin(atan2(x, v - 0.3) * 9 + 1) > 0.35 ? 'red' : undefined), -9);

// ESC Wiz: slime in the beard
const escwizslime = face({ slime: '#c4e41c' }, (x, v, ax, m) => (m === 'beard' && v < 0.09 && (ax < 0.05 ? v > -0.5 : ax > 0.12 && ax < 0.54 && v > -0.2 - 0.34 * noise(x * 7 + 3, 1, 1, 21)) ? 'slime' : undefined));

// The right half of the fox's face is grey.
const kitsunepatch = face({ grey: '#7c7472', dark: '#5c5452' }, (x, v, ax, m) => { if (x > 0 && v < 0.62 - 0.6 * (x - 0.3) ** 2 && v > 0.1 - 0.4 * x && x < 0.66) { if (m === 'face' || m === 'brow') return 'grey'; if (m === 'stripe') return 'dark'; } });
const arborreactive = { paints: { yellow: '#f0e830' }, mark(x, y, z, m) { if (m === 'body' && z < 0.24 + 0.5 * noise(x * 3.4, y * 3.4, z * 2, 4)) return 'yellow'; } };
const arborhill = { paints: { green: '#1c7460' }, mark(x, y, z, m) { if (m === 'body' && z < 0.3 + 0.04 * sin(x * 5 + y * 3)) return 'green'; } };
const arbordemons = { paints: { black: '#1f1c2c', pink: '#e070c8', blue: '#5c9ce8' }, mark(x, y, z, m) { if (m !== 'body') return; const n = noise(x * 5.4, y * 5.4, z * 5.4, 7); return n > 0.7 ? 'pink' : n < 0.3 ? 'blue' : noise(x * 4, y * 4, z * 4, 9) > 0.55 ? 'black' : undefined; } };
const RESINLORD_EYE = [[-0.32, 0.6], [0.42, 0.22], [-0.08, -0.5]];
const resinlordcross = face({ ink: '#1c181c' }, (x, v, ax, m) => { if (m === 'eye') for (const [a, b] of RESINLORD_EYE) { const p = abs(x - a), q = abs(v - b); if (min(p, q) < 0.036 && max(p, q) < 0.15) return 'ink'; } });
const resinlordlake = face({ teal: '#28c4c0', hot: '#fcc074' }, (x, v, ax, m) => {
  if (m === 'body') return poly(x, v, [-0.44, 0.3, 0.06, 0.34, 0.04, 0.16, 0.34, 0.04, 0.4, -0.4, 0.26, -0.78, -0.22, -0.88, -0.1, -0.68, 0.0, -0.6, 0.0, -0.36, -0.42, -0.14]) + 0.05 * noise(x * 7, v * 7, 1, 3) < 0 ? 'teal' : undefined;
  if (m === 'eye') for (const [a, b] of RESINLORD_EYE) if (hypot(x - a - 0.02, v - b) < 0.085) return 'hot';
});
const smunkeystripes = face({ orange: '#f88a2c' }, (x, v, ax, m) => { if (m === 'body' && (min(line(ax, v, 0.62, 0.02, 0.7, -0.24, 0.032), line(ax, v, 0.78, 0.06, 0.86, -0.18, 0.032)) < 0 || (abs(x - 0.12) < 0.035 && v > 0.66))) return 'orange'; });
const smunkeymint = face({ white: '#fbf8f4' }, (x, v, ax, m) => { if ((m === 'eye' || m === 'pupil') && abs(hypot(ax - 0.54, v - 0.25) - 0.09) < 0.024 && v > 0.25) return 'white'; });
const chomperkaeru = face({ lid: '#f8f4f0', ink: '#1c1a1e', gold: '#f0c44c', spot: '#ccd884' }, (x, v, ax, m, _, y, z) => {
  if (m === 'pupil' || m === 'glint') { const q = v - 0.66; return abs(q) < 0.085 ? (abs(q + 0.02) < 0.03 && abs(ax - 0.57) < 0.05 ? 'gold' : 'ink') : 'lid'; }
  if ((m === 'body' && hypot(x - 0.24, v - 0.72) < 0.075) || (m === 'tail' && min(hypot(x + 0.36, v + 0.62) - 0.09, hypot(x + 0.52, v + 0.5) - 0.055, hypot(x + 0.3, v + 0.42) - 0.05) < 0)) return 'spot';
});
const chompermint = face({ ink: '#17151a', white: '#fbf8f4' }, (x, v, ax, m) => { if (m === 'pupil' || m === 'glint') return stroke(ax - 0.57, v - 0.66, [-0.07, -0.05, 0, 0.09, 0.07, -0.05], 0.028) < 0 ? 'white' : 'ink'; });
const chomperspots = face({ sky: '#48b4f0' }, (x, v, ax, m) => { if ((m === 'body' || m === 'jaw' || m === 'tail') && min(hypot(x + 0.3, v + 0.56) - 0.05, hypot(x + 0.18, v + 0.66) - 0.045, hypot(x + 0.34, v + 0.72) - 0.04, hypot(x + 0.2, v + 0.48) - 0.035, hypot(x - 0.3, v - 0.7) - 0.05, hypot(x + 0.28, v - 0.76) - 0.045, hypot(x - 0.62, v + 0.62) - 0.05, hypot(x - 0.72, v + 0.52) - 0.04) < 0) return 'sky'; });
const baitcarbon = face({ orange: '#f0842c' }, (x, v, ax, m) => { if ((m === 'lip' && (x > 0.12 || v > 0.36)) || (m === 'face' && x > 0.12 + 0.12 * sin(v * 9) && v < 0.02 && (x > 0.3 || v < -0.2))) return 'orange'; });
const baitoctopus = face({ yellow: '#f4e020', pink: '#f050c0', ink: '#6c1884' }, (x, v, ax, m) => {
  if (m === 'bulb' || m === 'dot') { const p = ax - 0.67, q = v - 0.8; return stroke(p, q, [-0.13, 0.03, -0.08, -0.08, 0.02, -0.11, 0.11, -0.04], 0.028) < 0 ? 'ink' : undefined; }
  const t = x - (v > 0.1 ? 0.12 - 0.1 * (v - 0.1) + 0.2 * (0.8 - v) : 0.5 + 0.12 * (-v)) - 0.03 * sin(v * 14);
  if (m === 'body' || m === 'lip' || m === 'face') return t > -0.18 && t < 0.02 ? 'yellow' : t > 0 && t < 0.18 ? 'pink' : undefined;
});
const baitcrosses = face({ ink: '#1f1d20' }, (x, v, ax, m) => { if (m === 'bulb' || m === 'dot') { const p = x - (x > 0 ? 0.67 : -0.67), q = v - 0.8; if (stroke(p, q, [-0.17, 0.12, 0.17, -0.1], 0.026) < 0 || stroke(p, q, [-0.02, 0.22, 0.04, -0.18], 0.026) < 0) return 'ink'; } });
const pleurobird = { paints: { yellow: '#f4c42c' }, mark(x, y, z, m) { if (m !== 'body') return; const ax = abs(x); if (hypot(ax - 0.83, y - 0.04, z - 0.87) < 0.25) return 'yellow'; if (z > 0.8 && y > -0.1) { const i = round(x * 6), j = round(y * 6), h = noise(i * 3.3, j * 2.7, 1, 5); if (h > 0.42 && hypot(x * 6 - i - 0.5 * (h - 0.5), y * 6 - j) < 0.27 && abs(x + 0.1) < 0.6) return 'yellow'; } } };
const pleurochatter = { paints: { mint: '#60e4c0', white: '#fbf6fb' }, mark(x, y, z, m) { const ax = abs(x); if (m === 'eye') return hypot(ax - 0.86, y + 0.02, z - 1.02) < 0.08 ? 'white' : undefined; if (m === 'body' && ax > 0.6 && min(line(y, z, -0.1, 0.68, -0.4, 0.66, 0.06), line(y, z, -0.02, 0.44, -0.36, 0.42, 0.06)) < 0) return 'mint'; } };
const PLEURO_SPOT = [[-0.5, 0.5, 0.95, 0.13], [0.1, 0.66, 1.0, 0.12], [0.52, 0.42, 1.0, 0.15], [-0.62, -0.2, 0.95, 0.14], [0.0, 0.04, 1.05, 0.15], [0.5, -0.3, 0.98, 0.12], [-0.3, -0.72, 0.8, 0.13], [0.24, -0.8, 0.74, 0.1], [0.72, -0.5, 0.74, 0.12], [0.94, 0.34, 0.6, 0.15], [0.96, -0.1, 0.4, 0.11], [-0.7, -0.6, 0.62, 0.11], [0.4, -0.98, 0.34, 0.1], [-0.4, -0.98, 0.3, 0.12], [0.86, -0.62, 0.26, 0.09], [-0.3, 0.24, 1.05, 0.07], [0.3, 0.2, 1.05, 0.06], [-0.95, 0.4, 0.6, 0.14]];
const pleurocheese = { paints: { yellow: '#f0dc3c' }, mark(x, y, z, m) { if (m === 'body') for (const [a, b, c, k] of PLEURO_SPOT) if (hypot(x - a, y - b, (z - c) * 0.35) < k * 1.15 + 0.05 * (noise(x * 7, y * 7, z * 7, 2) - 0.5)) return 'yellow'; } };
const bullsword = (paints) => face(paints, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const q = v - 0.44 - 0.03 * sin((x + 0.7) * 2.2);
  if (abs(q) < 0.045 && x > -0.14 && x < 0.64 - 2 * max(0, q)) return 'steel';
  if (hypot(x + 0.18, q) < 0.075) return 'gold';
  if (abs(q) < 0.045 && x > -0.68 && x < -0.18) return 'grip';
  if (abs(v - 0.2 - 0.1 * sin(x * 6)) < 0.03 && noise(x * 4, v * 4, 1, 3) > 0.45) return 'smoke';
});
const bullkatana = bullsword({ steel: '#f4eee4', gold: '#f4bc34', grip: '#d03828', smoke: '#7c2c28' }), bullkatanablue = bullsword({ steel: '#f4f0e8', gold: '#f4c444', grip: '#4078d8', smoke: '#30508c' });
const bullwings = face({ pale: '#f4c4b8' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const q = v - 0.32;
  if (stroke(ax, q, [0.05, 0.19, 0.15, 0.03, 0.12, -0.13], 0.034) < 0) return 'pale';
  const t = (ax - 0.24) * 0.9 + (q + 0.1) * 0.44;
  if (poly(ax, q, [0.22, -0.16, 0.25, 0.04, 0.4, 0.14, 0.68, 0.24, 0.62, 0.02, 0.44, -0.12]) < 0) return abs((q - 0.5 * ax + 2) % 0.1 - 0.05) < 0.016 && t > 0.08 ? undefined : 'pale';
});
const demonword = write([['DEMON', -0.6, 0.36, 0.18, 0.18, 0.1]]);
const bulldemon = face({ pink: '#f8589c', grey: '#6480b8' }, (x, v, ax, m) => { if (m !== 'visor') return; if (demonword(x, v)) return 'pink'; if (abs(hypot(x - 0.1, v - 0.1) - 0.32) < 0.03) return 'grey'; });

// --- T-Art Universe: Bunniez: a picture on the goggles, with the pale lip of the glass over the nose.
const bunniezArt = (paints, draw) => face({ lip: '#f0d0c8', ...paints }, (x, v, ax, m) => {
  if (m !== 'visor') return undefined;
  return draw(x, v - 0.2, ax) ?? (stroke(ax, v, [0, 0.06, 0.12, 0.04, 0.2, -0.07, 0.26, -0.11], 0.026) < 0 ? 'lip' : undefined);
});
const bunniezwings = bunniezArt({ wing: '#f8e4da' }, (x, v, ax) => (min(line(ax, v, 0.06, 0.12, 0.2, -0.12, 0.035), line(ax, v, 0.2, -0.08, 0.66, 0.16, 0.035), line(ax, v, 0.2, -0.1, 0.62, 0.05, 0.03), line(ax, v, 0.2, -0.13, 0.52, -0.06, 0.03), line(ax, v, 0.2, -0.16, 0.4, -0.15, 0.03)) < 0 ? 'wing' : undefined));
const bunniezswords = bunniezArt({ lip: '#7c88a4', steel: '#dfe4ec', hilt: '#3470d0', gold: '#f0c028', smoke: '#1a3c84' }, (x, v) => {
  for (const s of [1, -1]) {
    const p = x * s;
    if (hypot(p - 0.16, v + 0.07) < 0.055) return 'gold';
    if (line(p, v, 0.16, -0.07, 0.5, -0.2, 0.04) < 0) return 'hilt';
    if (line(p, v, 0.16, -0.07, -0.42, 0.2, 0.03) < 0) return 'steel';
  }
  return noise(x * 3.4, v * 5, 1, 5) > 0.62 ? 'smoke' : undefined;
});
const bunniezscript = bunniezArt({ gold: '#f0bc3c' }, (x, v) => {
  const w = v - 0.1 * x;
  if (stroke(x, w, [-0.68, 0.17, -0.58, -0.13, -0.44, 0.17], 0.034) < 0) return 'gold';
  return x > -0.42 && x < 0.62 && abs(w + 0.04 - 0.075 * sin(x * 33)) < 0.036 ? 'gold' : stroke(x, w, [-0.12, 0.14, -0.14, -0.08], 0.03) < 0 ? 'gold' : undefined;
});
const bunnieznotes = bunniezArt({ note: '#f4bc24', wing: '#f4dcd8' }, (x, v, ax) => {
  if (min(disc(x + 0.12, v + 0.13, 0.085, 0.065), disc(x - 0.16, v + 0.09, 0.085, 0.065), line(x, v, -0.05, -0.12, -0.05, 0.15, 0.03), line(x, v, 0.23, -0.08, 0.23, 0.19, 0.03), line(x, v, -0.05, 0.15, 0.23, 0.19, 0.05)) < 0) return 'note';
  return min(line(ax, v, 0.32, 0.02, 0.46, 0.16, 0.035), line(ax, v, 0.34, 0.0, 0.5, 0.06, 0.03)) < 0 ? 'wing' : undefined;
});
const BUNNIEZ_CANDLE = [-0.66, 0.1, 0.15, 0, -0.46, -0.06, 0.08, 1, -0.26, 0.04, 0.08, 0, -0.07, 0.0, 0.1, 1, 0.12, -0.04, 0.09, 0, 0.3, -0.06, 0.06, 1, 0.46, -0.13, 0.05, 1, 0.65, 0.06, 0.18, 0];
const bunniezchart = bunniezArt({ lip: '#7c8c90', up: '#2cd878', fall: '#d8242c' }, (x, v) => {
  for (let i = 0; i < BUNNIEZ_CANDLE.length; i += 4) { const p = abs(x - BUNNIEZ_CANDLE[i]), q = abs(v - BUNNIEZ_CANDLE[i + 1]), h = BUNNIEZ_CANDLE[i + 2]; if (min(max(p - 0.055, q - h), max(p - 0.018, q - h - 0.05)) < 0) return BUNNIEZ_CANDLE[i + 3] ? 'fall' : 'up'; }
  return undefined;
});

// --- 8o8keys: peepo: a spotted bath robe, and a rainbow running out from under black eyes.
const PEEPO_SPOTS = [-0.56, -0.5, -0.2, -0.42, 0.16, -0.46, 0.5, -0.36, -0.36, -0.72, 0.0, -0.76, 0.34, -0.7, -0.88, -0.36, 0.9, -0.62, -0.2, -0.96, 0.18, -0.98, 0.52, -0.92, -0.58, -0.94, 0.86, -0.92, -0.88, -0.7];
const peepotaro = face({ spot: '#24222c' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'arm') return undefined;
  for (let i = 0; i < PEEPO_SPOTS.length; i += 2) if (disc(x - PEEPO_SPOTS[i], v - PEEPO_SPOTS[i + 1], 0.075, 0.065) < 0) return 'spot';
  return undefined;
}, -0.6);
const peeporainbow = face({ red: '#dc2a24', orange: '#f47c20', yellow: '#f8cc20', green: '#1f8c48', blue: '#2438b0', violet: '#5c2a94', pale: '#e4dce4' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'pupil' || m === 'arm') return undefined;
  if (v > 0.12 + 0.12 * sin(x * 9 + 1) - 0.12 * ax) return undefined;
  if (v < -0.86 && noise(x * 4, v * 3, 1, 3) > 0.5) return 'pale';
  return ['red', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'violet'][floor(max(0, min(7.9, (x + 0.12 * sin(v * 4) + 0.95) / 0.24)))];
}, -0.6);

// --- Bhomass Caps: oil on a black yolk, and gold leaf across a blindfold.
const ehgholo = { paints: { red: '#b8482c', gold: '#b08c3c', green: '#34907c', blue: '#3450a8', violet: '#5c3c98' }, mark(x, y, z, m) {
  if (m !== 'yolk') return undefined;
  const t = noise(x * 2.2, y * 2.2, 1, 9) + 0.35 * noise(x * 9, y * 9, 2, 4) + 0.3 * x;
  return t < 0.38 ? 'red' : t < 0.45 ? 'gold' : t < 0.5 ? 'green' : t < 0.58 ? undefined : t < 0.68 ? 'blue' : t < 0.76 ? 'violet' : undefined;
} };
const tantrumgold = face({ leaf: { c: '#d8b458', metal: true } }, (x, v, ax) => (noise(x * 7, v * 9, 1, 12) + 0.35 * noise(x * 17, v * 17, 2, 3) > 0.92 + 0.5 * max(0, abs(v - 0.05) - 0.35) + 0.4 * max(0, ax - 0.7) ? 'leaf' : undefined));

// --- Craftkey: Misa: blushes, freckles, and what the skirt is printed with.
const misaPrint = (paints, draw) => face({ blush: '#f69494', ...paints }, (x, v, ax, m) => {
  const d = draw(x, v, ax, m);
  return d === 'none' ? undefined : d ?? (m === 'face' && v > -0.2 && disc(ax - 0.33, v + 0.03, 0.085, 0.06) < 0 ? 'blush' : undefined);
}, -0.4);
const misadream = misaPrint({ star: '#fce46c', lilac: '#c48ce4', pink: '#f0a0cc', dark: '#34303a' }, (x, v, ax, m) => {
  if (m === 'body') return hypot((x * 3.1 + 9) % 1 - 0.5, (v * 3.1 + 9 + 0.5 * floor(x * 3.1 + 9)) % 1 - 0.5) < 0.17 ? 'star' : ax < 0.6 && v > 0.55 ? 'lilac' : undefined;
  if (m === 'dress') { const n = noise(x * 5, v * 8, 1, 4); return n > 0.6 ? 'pink' : n < 0.4 ? 'lilac' : undefined; }
  return m === 'plush' && x < 0 && disc(x + 0.76, v + 0.46, 0.09, 0.09) > 0 ? 'dark' : undefined;
});
const misacira = misaPrint({ gold: '#d08a2c', freckle: '#f09070', dark: '#8a3818' }, (x, v, ax, m) => {
  if (m === 'dress') return abs(sin(v * 24 + 2 * sin(x * 9))) < 0.3 ? 'gold' : undefined;
  if (m === 'plush') return hypot(abs(ax - 0.76) - 0.07, v + 0.4) < 0.03 || line(ax, v, 0.7, -0.5, 0.82, -0.5, 0.02) < 0 ? 'dark' : undefined;
  return m === 'face' && v < 0.08 && v > -0.14 && ax > 0.17 && noise(x * 19, v * 19, 1, 3) > 0.62 ? 'freckle' : undefined;
});
const misawens = misaPrint({ blush: '#f8a890', snow: '#f2f0f2', red: '#d42a30' }, (x, v, ax, m) => {
  if (m === 'dress') return abs(v + 0.8) < 0.045 ? (floor(x * 14) & 1 ? 'snow' : 'red') : undefined;
  if (m === 'frill') return v < -0.5 || ax > 0.52 ? 'snow' : undefined;
  if (m === 'plush') return v > -0.24 ? (v < -0.2 ? 'snow' : 'red') : undefined;
  return undefined;
});
const misacreep = misaPrint({ patch: '#6c5a80', stitch: '#241c28', heart: '#e8407c' }, (x, v, ax, m) => {
  if (m === 'plush') return disc(ax - 0.7, v + 0.5, 0.1, 0.09) < 0 ? 'heart' : undefined;
  if (m !== 'face') return undefined;
  if (v < -0.34) return 'none';
  const e = v + 0.12 - 0.5 * x - 0.06 * sin(x * 8);
  return abs(e + 0.05) < 0.02 ? 'stitch' : (x > 0 && e < -0.05) || (x < -0.2 && v > 0.12) ? 'patch' : 'none';
});
const misarumi = misaPrint({ spot: '#5c1c2c', ring: '#c8b428' }, (x, v, ax, m) => {
  if (m === 'body') return hypot((x * 2.9 + 9.2) % 1 - 0.5, (v * 2.9 + 9 + 0.5 * floor(x * 2.9 + 9.2)) % 1 - 0.5) < 0.24 ? 'spot' : undefined;
  if (m === 'dress') return abs(hypot((x * 4 + 9) % 1 - 0.5, (v * 4 + 9) % 1 - 0.5) - 0.3) < 0.1 ? 'ring' : undefined;
  return undefined;
});

// --- Craftkey: Bl!nk: a face on the glass and stickers on the case.
const blinkArt = (paints, glass, front) => ({ paints, mark(x, y, z, m) {
  if (m === 'screen') return glass(x, y - 0.05);
  return y < -0.6 && abs(x) < 0.86 && front ? front(x, z, m) : undefined;
} });
const blinkCross = (x, w, a, r) => min(line(x, w, -a, -a, a, a, r), line(x, w, -a, a, a, -a, r));
const blinkConfetti = (x, y, names) => { const i = floor(x * 5.5), j = floor(y * 7), h = noise(i * 7.7, j * 5.3, 1, 8); return h > 0.55 && abs(y * 7 - j - 0.5) < 0.22 && abs(x * 5.5 - i - 0.5) < 0.34 ? names[floor(h * 91) % names.length] : undefined; };
const blinkzap = blinkArt({ ink: '#2e2430', blue: '#6c9cc0', pink: '#f45c8c', yellow: '#fadc2c' }, (x, w) => {
  if (blinkCross(x + 0.3, w - 0.25, 0.13, 0.05) < 0) return x + w < -0.05 ? 'pink' : 'blue';
  if (blinkCross(x - 0.28, w - 0.25, 0.13, 0.055) < 0) return 'ink';
  const mouth = poly(x, w, [-0.44, -0.0, 0, -0.1, 0.44, 0.0, 0.36, -0.28, 0.16, -0.44, -0.18, -0.44, -0.36, -0.28]);
  if (mouth < 0) return disc(x - 0.02, w + 0.38, 0.2, 0.11) < 0 ? 'pink' : abs(w + 0.17) < 0.03 && x < 0.02 ? 'blue' : 'ink';
  return undefined;
}, (x, z, m) => (disc(x + 0.66, z - 0.6, 0.13, 0.14) < 0 ? (min(hypot(abs(x + 0.66) - 0.045, z - 0.65) - 0.025, max(abs(hypot(x + 0.66, z - 0.6) - 0.07) - 0.018, z - 0.58)) < 0 ? 'ink' : 'yellow') : rect(x - 0.24, z - 0.48 - 0.1 * x, 0.36, 0.1, 0.04) < 0 ? (abs(z - 0.48 - 0.1 * x) < 0.035 && sin(x * 40) > 0 ? 'pink' : 'ink') : blinkConfetti(x, z, ['yellow', 'blue', 'yellow'])));
const blinkbyte = blinkArt({ ink: '#221c2c', pale: '#a4c8f0', yellow: '#fae45c', red: '#f0503c', green: '#7ce86c' }, (x, w) => {
  if (poly(x, w, [-0.24, 0.48, -0.4, 0.2, -0.29, 0.21, -0.36, 0.0, -0.14, 0.28, -0.26, 0.28, -0.14, 0.48]) < 0) return 'yellow';
  if (blinkCross(x - 0.24, w - 0.24, 0.15, 0.055) < 0) return 'pale';
  if (min(stroke(x, w, [-0.38, -0.2, -0.32, -0.36, -0.1, -0.4, 0.2, -0.4, 0.4, -0.38, 0.44, -0.24, 0.32, -0.2], 0.035)) < 0) return 'ink';
  return noise(floor(x * 15) * 3.3, floor(w * 15) * 5.1, 1, 6) > 0.8 ? 'yellow' : undefined;
}, (x, z) => (poly(x, z, [-0.52, 0.42, -0.36, 0.74, -0.2, 0.42]) < 0 ? (line(x, z, -0.36, 0.5, -0.36, 0.62, 0.025) < 0 ? 'ink' : poly(x, z, [-0.52, 0.42, -0.36, 0.74, -0.2, 0.42]) > -0.035 ? 'red' : 'yellow') : rect(x - 0.4, z - 0.48, 0.3, 0.08, 0.06) < 0 ? (rect(x - 0.4, z - 0.48, 0.3, 0.08, 0.06) > -0.025 ? 'ink' : x < 0.36 ? 'red' : x < 0.5 ? 'yellow' : 'pale') : blinkConfetti(x, z, ['green', 'pale'])));
/** Lamps on a grid: on(i, j) says which are lit. */
const blinkLamps = (x, w, on, lit) => { const k = 0.125, i = floor(x / k + 0.5), j = floor(w / k + 0.5); return on(i, j) ? lit : max(abs(x / k - i), abs(w / k - j)) < 0.4 ? 'dim' : undefined; };
const blinkHazard = (x, z) => (z < 0.2 && sin((x + z) * 16) > 0 ? 'lamp' : undefined);
const blinkluka = blinkArt({ lamp: '#f0e86c', dim: '#3a3c50', grey: '#8c8ca0' }, (x, w) => blinkLamps(x, w, (i, j) => (abs(abs(i) - 2.5) < 1 && j > 0 && j < 4) || (j < 0 && j > -4 && abs(i) < 5.5 + j), 'lamp'), (x, z, m) => (m === 'base' ? undefined : rect(x + 0.3, z - 0.56, 0.32, 0.075) < 0 && sin(x * 34) > -0.4 ? 'grey' : hypot(x - 0.24, z - 0.54) < 0.085 ? 'lamp' : rect(x - 0.52, z - 0.54, 0.09, 0.08) < 0 ? 'grey' : undefined));
const blinkerry = blinkArt({ lamp: '#3cc494', dim: '#20222e', red: '#f0603c', ink: '#3a3228', grey: '#4c4e58' }, (x, w) => {
  if (hypot(x + 0.38, w - 0.5) < 0.075) return 'red';
  if (rect(x - 0.2, w - 0.5, 0.32, 0.07) < 0 && sin(x * 42) > -0.3) return 'grey';
  return blinkLamps(x, w, (i, j) => (abs(abs(i) - 2.5) < 1 && j > -1 && j < 3) || (j === -2 && abs(i) < 2), 'lamp');
}, (x, z, m) => (m === 'base' ? (z < 0.18 && abs(x - 0.2) < 0.26 && sin((x + z) * 24) > 0 ? 'ink' : undefined) : abs(rect(x - 0.22, z - 0.56, 0.4, 0.13, 0.03)) < 0.018 || (rect(x - 0.22, z - 0.56, 0.27, 0.05) < 0 && sin(x * 30) > -0.2) || (abs(x + 0.56) < 0.2 && abs(abs(z - 0.53) - 0.045) < 0.02) ? 'ink' : undefined));
const blinkzino = blinkArt({ lamp: '#f0e45c', dim: '#3a3c50', grey: '#a09cb4', tan: '#c87c50' }, (x, w) => blinkLamps(x, w, (i, j) => (abs(abs(i) - 2.5) < 1 && j > 0 && j < 4) || (j === -1 && abs(i) < 4) || (j === -2 && abs(i) === 3) || (j === -4 && i > 2) || (j === -5 && i !== 0 && i !== -3), 'lamp'), (x, z, m) => (m === 'base' ? blinkHazard(x, z) : rect(x + 0.24, z - 0.64, 0.4, 0.07) < 0 && sin(x * 30) > -0.4 ? 'grey' : hypot(x - 0.44, z - 0.63) < 0.08 ? 'lamp' : rect(x - 0.34, z - 0.4, 0.4, 0.07, 0.03) < 0 ? 'tan' : undefined));

// --- Fraktal Kaps: burnt tip and yellow roots; a pink crown; white icing poured over one corner.
const hexopusbanana = { paints: { burnt: '#7a4210', yolk: '#ecc81c', char: '#5c5c64' }, mark(x, y, z, m) {
  if (m === 'head') return z > 1.6 && hypot(x, y) < 0.25 ? 'burnt' : undefined;
  if (m !== 'body') return undefined;
  const r = hypot(x, y), a = atan2(x, -y);
  return z > 0.56 ? (z < 0.72 && r < 0.4 ? 'char' : undefined) : r > 0.24 && r < 0.6 && noise(a * 2, 1, 1, 4) > 0.36 ? 'yolk' : undefined;
} };
const hexopussticky = { paints: { pink: { c: '#e01c64', flake: '#ff7cac', density: 0.2 } }, mark(x, y, z, m) { return m === 'head' && z > 1.68 + 0.05 * sin(atan2(y, x) * 3) ? 'pink' : undefined; } };
const dragonkorn = { paints: { icing: '#e6e2f4', shade: '#c4bce4' }, mark(x, y, z, m) {
  const e = x * 0.9 - y * 0.62 + 0.1 * noise(x * 6, y * 6, 1, 3) - 0.02 - 1.6 * max(0, 0.98 - z);
  return e > 0 && z > 0.7 ? (m === 'pit' ? 'shade' : 'icing') : undefined;
} };

// --- KBK-KWK: Boxhead II: spiral eyes, and something blue run out of the corner of the mouth.
const boxheadspiral = { paints: { line: '#5c5650' }, mark(x, y, z, m) {
  if (m !== 'eye') return undefined;
  const p = abs(x) - 0.33, q = y - 0.24, t = hypot(p, q) / 0.075 - atan2(q, p) / (2 * PI);
  return t - floor(t) < 0.45 ? 'line' : undefined;
} };
const boxheaddrool = { paints: { blue: '#2c5cb8' }, mark(x, y, z, m) {
  const w = y - 0.04, drip = w > -0.72 && z > 0.8 && disc(x + 0.24, w + 0.52, 0.15 - 0.2 * max(0, -0.5 - w), 0.15) < 0;
  return m === 'body' || m === 'mouth' ? (drip || (m === 'mouth' && x < -0.12 && w < -0.24) ? 'blue' : undefined) : undefined;
} };

export const ART18 = {
  sorenstripes, uglastripes, redcometowl, spectralband, blackholesplat, lessonsspots, butterflyeffect, devilsruin, magicmustache,
  poserzion, splarika, livelovelaugh, crandycron, bugabooelo, yarprelish, yarphotdog, yarpkarbala, yarpstupid, yarpbat,
  hungersphynxlaser, hungersphynxslit, hungersphynxspiral, lionkeyngsand, lionkeyngrub, garbagekeyngfresh, garbagekeyngpanic,
  voidowlpharao, voidowlminakami, voidowltortoise, voidowlterror, voidowlliberation, threadwarddaisy, threadwardtide,
  threadwardpetals, threadwarddrip, lucyred, lucyfur, pearlwolfoutline, pearlwolfclouds, pearlwolfstars, loosettetowel, loosettegore,
  hogwiglion, hogwigraven, hogwigsnake, hogwigbadger, hogwigcount, lagoseeds, dinosnow, sabresun, sabrelava, sabrecream, eggcelcozy,
  winstonpits, winstontoucan, waxstampboba, nerdvanamom, nerdvanacake, oldmateblood, oldmatecow, koalagareblush, bludgercandy,
  haikuboba, kaibaubles, kaispice, jormundstripes, mirgrintoro, fenrironefrost, sealbiescribble, sealbiestitch, sealbietabby,
  sealbieblue, sealbiespeck, toebeancat, toebeankoi, toebeanheart, toebeanfruit, toebeansprig, blankswave, blanksscissors,
  blanksheart36, blanksbear, blanksbell, vermillionsin, usamimoon, usamitotoro, usamisoju, usamicinna, usamitiger, yongsubrow,
  logjamcane, birdotongue, birdopink, birdodots, waltercream, plainheadpetals, plainhead420, plainheadsun, plainheadcross,
  plainheadvapor, braindeadword, braindeadcross, braindeadwave, braindeadleaf, braindeadtomb, jack2neon, jack1blush, jack1mauve,
  stalkerstriker, stalkerarcade, blanksrust, stalkerrainbow, stalkereyes, stalkergrave, stalkersoot, teenrootmoss, teenrootstraw, teenrootmask, teenrootgold,
  leaftiger, bangbangbrow, bangbangrainbow, bangbangdreams, shidreams, shihyper, shihoney, dancehoney, dancedora, elipatch, elipika,
  elistripes, inkmpika, inkmgod, inkmderp, inkmwade, g094pika, frank2mucha, frank2blue, martianburger, martianscales, martiancollar,
  carolmask, carolbell, troyjoker, troystars, troyglints, troysharingan, troysleepy, jawzautumn, jawzsoju, jawzhungry, jawzmouse,
  jawzwario, tonihyper, tonibeamer, tonibananie, tonimono, tonicandy, deemstreaks, escwizslime, kitsunepatch, arborreactive,
  arborhill, arbordemons, resinlordcross, resinlordlake, smunkeystripes, smunkeymint, chomperkaeru, chompermint, chomperspots,
  baitcarbon, baitoctopus, baitcrosses, pleurobird, pleurochatter, pleurocheese, bullkatana, bullkatanablue, bullwings, bulldemon,
  bunniezwings, bunniezswords, bunniezscript, bunnieznotes, bunniezchart, peepotaro, peeporainbow, ehgholo, tantrumgold, misadream,
  misacira, misawens, misacreep, misarumi, blinkzap, blinkbyte, blinkluka, blinkerry, blinkzino, hexopusbanana, hexopussticky,
  dragonkorn, boxheadspiral, boxheaddrool,
};
