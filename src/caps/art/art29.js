// Painted artwork for the sculpts in models56.js and models57.js. Same format as art.js,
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

// Orange glowing through the resin round the mouth and down to the front.
const gargleglow = {
  paints: { amber: { c: '#e8a01c', clear: 0.4 }, honey: { c: '#d8b81c', clear: 0.4 } },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'lip' && m !== 'pit') return undefined;
    const q = y * 0.966 + (z - 1) * 0.259, d = rect(x, q + 0.38, 0.66, 0.5, 0.2) + 0.14 * (noise(x * 4, q * 4, 1, 4) - 0.5) + 0.05 * (noise(x * 40, q * 40, 1, 2) - 0.5);
    return z < 0.5 || d > 0.07 ? undefined : d < 0 ? 'amber' : 'honey';
  },
};

// Christmas lights scattered over the leaves.
const tanukiBulb = ['red', 'orange', 'violet', 'blue', 'red', 'orange'];
const tanukilights = {
  paints: { red: '#d82430', orange: '#ec6c3c', violet: '#7c5cb4', blue: '#2c7ca4' },
  mark(x, y, z, m) {
    if (m !== 'leaf' && m !== 'body') return undefined;
    const f = N(y, z) > 0, u = (f ? x : abs(x) > abs(y) ? y + 6 : x + 12) / 0.21, w = (f ? V(y, z) : z) / 0.21, i = floor(u), j = floor(w), h = sin(i * 12.9 + j * 78.2) * 43758.5, g = h - floor(h);
    return g > 0.5 && hypot(u - i - 0.35 - 0.3 * g, w - j - 0.6 + 0.2 * g) < 0.36 ? tanukiBulb[floor(g * 977) % 6] : undefined;
  },
};

// Things sunk in clear resin are drawn where the eye would find them: each face of the key bends the line of
// sight its own way, and that line is followed until it meets something. brewBent holds the bent lines.
const brewBend = (a, p, q, r) => {
  const d = [-sin(a) * 0.506, cos(a) * 0.506, -0.862], i = -(d[0] * p + d[1] * q + d[2] * r), t = i / 1.5 - (1 - (1 - i * i) / 2.25) ** 0.5;
  return [d[0] / 1.5 + t * p, d[1] / 1.5 + t * q, d[2] / 1.5 + t * r];
};
const brewBent = [brewBend(0.3, 0, 0, 1), brewBend(0.3, 0, -0.966, 0.26), brewBend(0.3, 0.966, 0, 0.26), brewBend(0.3 + PI, 0, 0.966, 0.26), brewBend(0.3 + PI, -0.966, 0, 0.26)];

/** Follow the line of sight from a point on a key h high into what is(x, y, z) says is inside. */
const brewLook = (x, y, z, h, is) => {
  const roof = h - 0.05 * (1 - min(1, abs(x) / 0.72) ** 2), [a, b, c] = brewBent[z > roof - 0.02 ? 0 : abs(y) > abs(x) ? (y < 0 ? 1 : 3) : x > 0 ? 2 : 4];
  for (let t = 0.02, i = 0; i < 60 && t < 2.2; i++) {
    const p = x + a * t, q = y + b * t, r = z + c * t, d = is(p, q, r);
    if (r < 0.03 || abs(p) > 1 || abs(q) > 1) return undefined;
    if (d < 0.01) return [p, q, r];
    t += max(d * 0.8, 0.012);
  }
  return undefined;
};

/** How much light falls on what was found, 0 to 1, a little uneven so that the tones run into each other. */
const brewLight = (p, is) => {
  const e = 0.015, d = is(...p), a = is(p[0] + e, p[1], p[2]) - d, b = is(p[0], p[1] + e, p[2]) - d, c = is(p[0], p[1], p[2] + e) - d, l = hypot(a, b, c) || 1;
  return 0.42 + 0.5 * (-0.56 * a + 0.07 * b + 0.82 * c) / l + 0.16 * (noise(p[0] * 40, p[1] * 40, p[2] * 40, 3) - 0.5);
};
const brewEgg = (x, y, z, a, b, c) => { const k = hypot(x / a, y / b, z / c); return k < 1e-3 ? -min(a, b, c) : (k * (k - 1)) / hypot(x / (a * a), y / (b * b), z / (c * c)); };

// The skull of Lonely Deep, its face turned up towards the front edge.
const lonelyNose = [0, -0.17, 0.065, -0.29, 0.025, -0.33, -0.025, -0.33, -0.065, -0.29];
const lonelyTurn = (y, z) => { const p = y - 0.04, q = z - 0.45; return [(p * 0.766 + q * 0.643) / 1.12, (q * 0.766 - p * 0.643) / 1.12]; };
const lonelyBone = (x, y, z) => {
  const u = x / 1.12, au = abs(u), [v, n] = lonelyTurn(y, z);
  const skull = brewEgg(u, v - 0.13, n + 0.03, 0.4, 0.42, 0.42), cheek = brewEgg(au - 0.22, v + 0.17, n - 0.17, 0.13, 0.1, 0.14), jaw = brewEgg(u, v + 0.34, n - 0.13, 0.22, 0.19, 0.2);
  return min(skull, cheek, jaw) * 1.12;
};
const lonelyIn = (paints) => ({
  paints,
  mark(x, y, z) {
    const p = brewLook(x, y, z, 1.04, lonelyBone);
    if (!p) return undefined;
    const u = p[0] / 1.12, au = abs(u), [v, n] = lonelyTurn(p[1], p[2]);
    if (n > 0 && (disc(au - 0.175, v + 0.04, 0.125, 0.12) < 0 || poly(u, v, lonelyNose) < 0 || (au < 0.17 && abs(v + 0.41) < 0.016))) return 'hole';
    if (n > 0 && v < -0.35 && au < 0.18 && abs(au - 0.045) < 0.01) return 'low';
    const l = brewLight(p, lonelyBone) - (n > 0 ? 0.5 * max(0, 0.05 - abs(disc(au - 0.175, v + 0.04, 0.125, 0.12))) * 5 : 0);
    return l > 0.74 ? 'high' : l > 0.5 ? 'bone' : l > 0.3 ? 'low' : 'dark';
  },
});
const lonelybone = lonelyIn({ high: '#fbf8f2', bone: '#e4ded6', low: '#b0a6a4', dark: '#6e646c', hole: '#201c24' });
const lonelyivory = lonelyIn({ high: '#fbf6dc', bone: '#e8e0bc', low: '#acacac', dark: '#6078a8', hole: '#1c2034' });
const lonelymoss = lonelyIn({ high: '#f0ebe2', bone: '#d8cfc4', low: '#a4a08c', dark: '#5c7860', hole: '#1a241e' });
const lonelygold = lonelyIn({ high: { c: '#f8d040', flake: '#fcec90', density: 0.3 }, bone: { c: '#e8a820', flake: '#f8dc50', density: 0.3 }, low: '#d87c1c', dark: '#cc4c1c', hole: '#2c1810' });

// The camp of Cozy Camp: sandy ground half way down the key, everything standing on it.
const cozyTrees = [-0.56, 0.58, 0.17, -0.2, 0.6, 0.18, 0.18, 0.59, 0.17, 0.53, 0.57, 0.18, -0.58, 0.28, 0.18, -0.25, 0.36, 0.16, 0.14, 0.38, 0.17, 0.5, 0.32, 0.17];
const cozyWood = (x, y, z) => { let d = 9; for (let i = 0; i < cozyTrees.length; i += 3) d = min(d, brewEgg(x - cozyTrees[i], y - cozyTrees[i + 1], z - 0.5, cozyTrees[i + 2], cozyTrees[i + 2], 0.3)); return d; };
const cozyTent = (x, y, z) => max(abs(x - 0.38) - 0.19, abs(y + 0.1) * 0.8 + (z - 0.5) * 0.6 - 0.15, 0.49 - z);
const cozyLog = (x, y, z) => max(abs(x + 0.52) - 0.05, abs(y + 0.1) - 0.14, abs(z - 0.52) - 0.05);
const cozyGround = (x, y, z) => max(rect(x, y, 0.74, 0.74, 0.16), abs(z - 0.47) - 0.03);
const cozyCamp = (x, y, z) => min(cozyGround(x, y, z), cozyWood(x, y, z), cozyTent(x, y, z), cozyLog(x, y, z));
const cozyIn = (paints) => ({
  paints,
  mark(x, y, z) {
    const p = brewLook(x, y, z, 1.1, cozyCamp);
    if (!p) return undefined;
    const l = brewLight(p, cozyCamp), a = cozyTent(...p), b = cozyWood(...p), g = noise(p[0] * 14, p[1] * 14, 1, 7);
    if (a < 0.02) return l > 0.6 ? 'tent' : 'fold';
    if (cozyLog(...p) < 0.02) return 'log';
    if (b < 0.02) return g > 0.66 ? 'shade' : l > 0.72 ? 'leaf' : l > 0.4 ? 'wood' : 'shade';
    if (min(a + 0.01, b) < 0.012 + 0.05 * g) return 'dirt';
    if (rect(p[0], p[1], 0.74, 0.74, 0.16) > -0.025) return 'rim';
    const f = hypot(p[0] + 0.2, p[1] + 0.1) + 0.05 * (g - 0.5);
    return f < 0.07 ? 'ember' : f < 0.15 ? 'fire' : g > 0.72 ? 'dust' : 'sand';
  },
});
const cozyred = cozyIn({ tent: '#f0481c', fold: '#c42818', log: '#8c4830', leaf: '#1c9c5c', wood: '#187048', shade: '#143c48', dirt: '#6c5c4c', rim: '#48b488', fire: '#f0b06c', ember: '#e88c3c', dust: { c: '#e8d2b8', clear: 0.5 }, sand: { c: '#f2dfc8', clear: 0.5 } });
const cozyblue = cozyIn({ tent: '#2c5cb0', fold: '#1c3c84', log: '#8c4c34', leaf: '#1c8c5c', wood: '#186454', shade: '#143c54', dirt: '#5c584c', rim: '#3cb884', fire: '#f4cca0', ember: '#f0b880', dust: { c: '#e8d2b8', clear: 0.5 }, sand: { c: '#f2dfc8', clear: 0.5 } });
const cozygold = cozyIn({ tent: '#94701c', fold: '#5c4418', log: '#a47c1c', leaf: '#c4982c', wood: '#7c5c24', shade: '#4c3c24', dirt: '#6c6c70', rim: '#c89c14', fire: '#6c5c3c', ember: '#3c342c', dust: '#a88420', sand: { c: '#e0b41c', clear: 0.4 } });

// A fresh wound: pink from the eye over the nose to the cheek, and flecks of it around.
const growlerDrops = [-0.93, -0.3, 0.06, -0.98, -0.46, 0.07, -0.9, -0.62, 0.075, -0.96, -0.14, 0.04, -0.84, -0.44, 0.035, -0.78, 0.0, 0.03, -0.3, -0.72, 0.03, -0.08, -0.78, 0.035, 0.1, -0.72, 0.025, 0.22, -0.82, 0.03, 0.34, -0.72, 0.022, 0.06, -0.9, 0.025, -0.16, -0.9, 0.022, -0.7, -0.72, 0.03, 0.14, 0.6, 0.022, 0.46, 0.8, 0.022];
const growlerblood = face({ blood: '#d41c74', stain: '#e888b0' }, (x, v, ax, m) => {
  if (m !== 'body') return undefined;
  let d = min(poly(x, v, [-0.62, -0.18, -0.24, -0.14, -0.02, -0.1, 0.1, -0.44, -0.02, -0.6, -0.34, -0.56, -0.42, -0.72, -0.62, -0.74, -0.66, -0.56, -0.5, -0.42]), 9);
  d += 0.05 * (noise(x * 9, v * 9, 1, 5) - 0.5);
  for (let i = 0; i < growlerDrops.length; i += 3) d = min(d, hypot(x - growlerDrops[i], v - growlerDrops[i + 1]) - growlerDrops[i + 2]);
  return d < 0 ? 'blood' : d < 0.02 ? 'stain' : undefined;
});

// Eldritch Escape: a red shape sunk in the pale whirlpool, all ragged strokes.
const eldritchlove = { paints: { red: '#e8402c', deep: '#c42c20' }, mark(x, y, z, m) {
  if (m !== 'pit') return;
  const u = x + 0.02 + 0.08 * (y - 0.1), h = noise(floor((u + 1) * 16) * 3.7, 1, 1, 4), top = 0.34 + 0.16 * h, foot = -0.5 + 0.9 * abs(u) + 0.16 * h;
  if (abs(u) < 0.36 && y < top && y > foot) return h > 0.62 ? 'deep' : 'red';
} };

// Bassface: blood over the whole key, print included.
const bassfaceblood = { paints: { red: '#d42a1a', bright: '#f04838' }, mark(x, y, z, m) {
  const h = noise(x * 3.4 + 5, y * 3.4, z * 3.4, 6) + 0.35 * noise(x * 11, y * 11, z * 11, 3);
  if (m === 'ink') return h > (y > 0 ? 0.98 : 0.78) || (y < -0.2 && y > -0.3) ? 'bright' : undefined;
  if (h > (z > 1 && y > -0.36 ? 1.08 : 0.86)) return 'red';
} };

// Crux Caps: bright grains in the sandy top.
const cruxgrain = (light, dark) => ({ paints: { light, dark }, mark(x, y, z, m) { if (m !== 'top') return; const h = noise(x * 21, y * 21, 1, 4); return h > 0.66 ? 'light' : h < 0.3 ? 'dark' : undefined; } });
const cruxgym = cruxgrain('#5c5a62', '#38373d'), cruxvector = cruxgrain('#a8acb4', '#7c8088'), cruxlamp = cruxgrain('#5c5850', '#282627'), cruxboulder = cruxgrain('#babcae', '#98988c');

// The M1K crew: watch movements, stars and checked cloth.
const m1kCog = (x, v, a, b, r, k) => hypot(x - a, v - b) - r - 0.022 * (sin(k * atan2(v - b, x - a)) > 0 ? 1 : -1);
const m1kStar = (x, v, r) => { const t = atan2(x, v), k = 2 * PI / 5, a = t - k * round(t / k), p = hypot(x, v) * cos(a), q = hypot(x, v) * abs(sin(a)); return poly(p, q, [0, 0, r, 0, 0.42 * r * 0.809, 0.42 * r * 0.588]) < 0.002 ? (a > 0 ? 'light' : 'dark') : undefined; };
const m1kCheck = (x, v) => { const a = ((x / 0.2) % 1 + 1) % 1 < 0.5, b = ((v / 0.17) % 1 + 1) % 1 < 0.5; return a && b ? 'navy' : a || b ? 'mid' : 'white'; };
const m1kWatch = { pale: '#ecd4c8', gold: { c: '#e4b04c', metal: true }, dark: '#3a2a2c', plate: { c: '#b49a94', metal: true }, ruby: '#d03058' };

const shinobuhair = face({ hair: '#f6f4f2', shade: '#cfcad2', star: '#c4c8d4', ink: '#23223a' }, (x, v, ax, m, a, y, z) => {
  if (m === 'pupil') return hypot(ax - 0.24, v + 0.02) < 0.035 ? 'hair' : undefined;
  if (m !== 'visor' && m !== 'body') return;
  const s = poly(x - 0.44, v - 0.5, [0, 0.28, 0.08, 0.08, 0.28, 0.02, 0.09, -0.08, 0.02, -0.28, -0.08, -0.08, -0.28, -0.02, -0.09, 0.08]);
  if (s < 0) return hypot(x - 0.44, v - 0.5) < 0.05 ? 'ink' : 'star';
  if (z < 0.9) return;
  const h = poly(x, v, [-0.9, 0.66, -0.74, 0.44, -0.6, 0.5, -0.5, 0.3, -0.34, 0.46, -0.22, 0.2, -0.04, 0.46, 0.1, 0.42, 0.2, 0.56, 0.4, 0.6, 0.66, 0.66, 0.6, 0.92, 0.42, 0.84, 0.3, 1.06, 0.06, 0.9, -0.16, 1.14, -0.34, 0.92, -0.62, 1.06, -0.68, 0.84]);
  if (h < 0) return min(line(x, v, -0.6, 0.5, -0.62, 0.8, 0.02), line(x, v, -0.34, 0.46, -0.3, 0.8, 0.02), line(x, v, -0.04, 0.46, 0.0, 0.8, 0.02), line(x, v, 0.2, 0.56, 0.28, 0.84, 0.02)) < 0 ? 'shade' : 'hair';
}, 0.1);
const shinobutictok = face({ ...m1kWatch, iris: '#8cc4ec', flash: '#f4f4f4', bloom: '#8a5c3c' }, (x, v, ax, m, a, y, z) => {
  if (m === 'pupil') return hypot(ax - 0.27, v + 0.06) < 0.045 ? 'dark' : 'iris';
  if (m !== 'visor') return;
  const r = hypot(x + 0.02, v - 0.52), g = hypot(x + 0.04, v - 0.2);
  if (g < 0.05) return 'ruby';
  if (m1kCog(x, v, -0.04, 0.2, 0.13, 11) < 0) return 'gold';
  if (r < 0.06) return 'ruby'; if (r < 0.12) return 'pale'; if (r < 0.19) return 'dark';
  if (poly(x, v, [0.14, 0.72, 0.42, 0.62, 0.5, 0.3, 0.24, 0.24, 0.16, 0.4]) < 0) return hypot(x - 0.36, v - 0.42) < 0.05 ? 'dark' : 'plate';
  if (m1kCog(x, v, -0.42, 0.42, 0.13, 9) < 0) return hypot(x + 0.42, v - 0.42) < 0.05 ? 'dark' : 'pale';
  if (disc(x + 0.5, v - 0.14, 0.12, 0.08) < 0 || line(x, v, 0.3, 0.12, 0.6, 0.14, 0.05) < 0) return 'plate';
  if (abs(r - 0.25) < 0.02) return 'plate';
});
const shinobustar = face({ light: '#ecc47c', dark: '#a87434', navy: '#1e2436', mid: '#8a93aa', white: '#f0f0f2', iris: '#d8a83c' }, (x, v, ax, m) => {
  if (m === 'pupil') return hypot(ax - 0.27, v + 0.11) < 0.04 ? 'iris' : undefined;
  if (m === 'mask') return m1kCheck(x + 0.05, v);
  if (m === 'visor') return m1kStar(x, v - 0.42, 0.4);
});
const shinobuferrum = face({ brass: { c: '#c0a464', metal: true }, dial: { c: '#d4d0c4', metal: true }, dark: '#2a2526', blue: '#4a78a8', flash: '#f0f0f4', ink: '#1b1b20', copper: '#a46434' }, (x, v, ax, m) => {
  if (m === 'mask') return abs(x - 0.17 * round(x / 0.17)) < 0.026 ? 'ink' : undefined;
  if (m === 'pupil') return hypot(ax - 0.24, v + 0.02) < 0.04 ? 'flash' : undefined;
  if (m !== 'visor') return;
  const r = hypot(x - 0.12, v - 0.12), t = atan2(v - 0.12, x - 0.12);
  if (x < -0.2) { const h = noise(x * 9, v * 9, 1, 3); return h > 0.62 ? 'flash' : h > 0.5 ? 'blue' : h > 0.4 ? 'copper' : 'dark'; }
  if (r > 0.5) return sin(t * 34) > 0.5 ? 'dark' : 'dial';
  if (r < 0.14) return 'dark';
  return hypot(r - 0.31, 0.31 * (t - 0.7 * round(t / 0.7))) < 0.055 ? 'dark' : r > 0.44 ? 'copper' : 'brass';
});

const jeritictok = face({ ...m1kWatch, cut: '#643f38' }, (x, v, ax, m) => {
  if (m === 'trim' && v < -0.5 && v > -0.7) return abs(v + 0.6) < 0.035 && abs(((x / 0.09) % 1 + 1) % 1 - 0.5) < 0.24 && ax < 0.2 ? 'cut' : undefined;
  if (m !== 'visor') return;
  const r = hypot(x - 0.24, v - 0.4), q = hypot(x + 0.2, v - 0.26), s = hypot(x - 0.06, v - 0.68);
  if (s < 0.045) return 'ruby'; if (s < 0.1) return 'gold'; if (s < 0.125) return 'cut';
  if (r < 0.05) return 'ruby'; if (r < 0.12) return 'pale'; if (r < 0.15) return 'cut';
  if (m1kCog(x, v, 0.24, 0.4, 0.24, 16) < 0) return 'gold';
  if (q < 0.045) return 'gold'; if (q < 0.1) return 'pale'; if (q < 0.13) return 'cut'; if (q < 0.18) return 'pale'; if (q < 0.21) return 'cut';
  if (hypot(x + 0.36, v - 0.68) < 0.05 || line(x, v, -0.56, 0.5, -0.3, 0.52, 0.018) < 0 || line(x, v, 0.0, 0.1, 0.5, 0.08, 0.02) < 0) return 'cut';
  if (hypot(x - 0.48, v - 0.14) < 0.07) return 'plate';
  return 'pale';
});
const jeristar = face({ light: '#ecc47c', dark: '#a87434', navy: '#1e2436', mid: '#8a93aa', white: '#f0f0f2', ink: '#1c3018' }, (x, v, ax, m) => {
  if (m === 'collar') return m1kCheck(x + 0.05, v + 0.03);
  if (m === 'trim' && v < -0.5 && v > -0.7) return abs(v + 0.6) < 0.035 && abs(((x / 0.09) % 1 + 1) % 1 - 0.5) < 0.24 && ax < 0.2 ? 'ink' : undefined;
  if (m === 'visor') return m1kStar(x, v - 0.38, 0.4);
});
const jeriferrum = face({ ...m1kWatch, steel: { c: '#c4c8d0', metal: true }, night: '#1c2540', ink: '#1b1b20' }, (x, v, ax, m) => {
  if (m === 'eye') return hypot(ax - 0.28, v + 0.09) < 0.06 ? 'steel' : undefined;
  if (m === 'skin') return v < -0.2 && (abs(v + 0.28) < 0.022 && ax < 0.24 || abs(ax - 0.08) < 0.018 || abs(ax - 0.22) < 0.022) ? 'ink' : undefined;
  if (m === 'trim' && v < -0.5 && v > -0.7) return abs(v + 0.6) < 0.035 && abs(((x / 0.09) % 1 + 1) % 1 - 0.5) < 0.24 && ax < 0.2 ? 'dark' : undefined;
  if (m !== 'visor') return;
  const r = hypot(x - 0.2, v - 0.36), q = hypot(x + 0.24, v - 0.22), s = hypot(x - 0.04, v - 0.7);
  if (r < 0.04) return 'gold'; if (r < 0.08) return 'dark'; if (m1kCog(x, v, 0.2, 0.36, 0.17, 14) < 0) return 'steel';
  if (abs(r - 0.29) < 0.026) return 'gold'; if (r < 0.29 && abs(x - 0.2 + 0.6 * (v - 0.36)) < 0.03) return 'gold';
  if (q < 0.05) return 'ruby'; if (q < 0.12) return 'gold'; if (q < 0.15) return 'dark';
  if (s < 0.03) return 'ruby'; if (s < 0.08) return 'gold';
  if (abs(hypot(x + 0.28, v - 0.62) - 0.11) < 0.025) return 'plate';
  if (hypot(x + 0.28, v - 0.62) < 0.05) return 'gold';
  return x < -0.44 || v < 0.1 ? 'night' : undefined;
});

// Topre blanks, painted as if the front were folded up level with the top. Other sides carry on from the edge.
const topreSheet = (x, y, z) => { const d = max(0, 0.96 - z); return y < 0 && -y > abs(x) ? [x, y - d] : abs(x) > abs(y) ? [x + d * (x > 0 ? 1 : -1), y] : [x, y + d]; };
const toprePatches = (paints, draw) => ({ paints, mark(x, y, z) { const [a, b] = topreSheet(x, y, z), k = 0.16; return draw(a + k * (noise(a * 3, b * 3, 1, 5) - 0.5), b + k * (noise(a * 3, b * 3, 7, 5) - 0.5)); } });
const toprehoneydew = toprePatches({ gold: '#f0a828', light: '#7cac60' }, (x, w) => {
  if (min(poly(x, w, [0.16, 0.95, 0.86, 0.95, 0.76, 0.1, 0.5, -0.36, 0.1, -0.3, -0.2, -0.5, -0.24, -0.9, -0.6, -1.3, -0.84, -1.2, -0.76, -0.5, -0.3, -0.24, 0.1, 0.2])) < 0) return 'gold';
  if (disc(x - 0.26, w + 0.72, 0.4, 0.28) < 0 || (x < 0.2 && x > -0.72 && w > -0.3 && w < 0.72 && x + w < 0.5)) return 'light';
});
const topremurasaka = toprePatches({ lime: '#c4c83c', haze: '#84804c', night: '#34164c' }, (x, w) => {
  const d = min(disc(x + 0.74, w + 0.6, 0.62, 0.6), disc(x - 0.78, w - 0.4, 0.62, 0.6));
  return d < -0.07 ? 'lime' : d < 0.03 ? 'haze' : disc(x + 0.1, w - 0.55, 0.3, 0.2) < 0 ? undefined : 'night';
});
const toprerwb = toprePatches({ blue: '#1f4684', red: '#c82432', cream: '#f4d6bc' }, (x, w) => {
  if (poly(x, w, [-1.7, 1.7, 0.3, 1.7, -0.1, 0.62, -0.4, 0.42, -0.8, 0.0, -1.7, 0.2]) < 0) return 'blue';
  if (poly(x, w, [-1.0, -0.2, -0.7, -0.16, -0.2, 0.12, 0.3, 0.34, 0.9, 0.46, 1.4, 0.3, 1.4, -0.1, 0.9, -0.05, 0.5, 0.0, 0.1, -0.22, -0.5, -0.5, -1.0, -0.6]) < 0) return 'red';
  if (poly(x, w, [0.4, -0.3, 1.0, -0.3, 1.2, -0.7, 0.8, -0.9, 0.5, -1.2, 0.1, -1.16, 0.0, -0.9, 0.3, -0.76]) < 0) return 'red';
  if (w < -0.72) return 'cream';
});
const toprehorus = toprePatches({ dark: { c: '#9c6418', clear: 0.35 }, mid: { c: '#c48820', clear: 0.35 } }, (x, w) => { const d = hypot(x, w); return d < 0.22 ? 'dark' : d < 0.4 ? 'mid' : undefined; });

// Zoomah: two feathers of the crest dyed, and the frosted rims of the others.
const zoomahplume = face({ white: '#f2eefa', violet: '#5a34a8' }, (x, v, ax, m, a, y, z) => {
  if (m === 'crest' || m === 'plume' || m === 'brow' || m === 'tuft') return noise(x * 5, v * 5, z * 5, 6) > (m === 'crest' ? 0.68 : m === 'plume' ? 0.6 : 0.46) ? 'white' : undefined;
  if (m === 'body' && v > 0.4 && noise(x * 6, v * 6, 1, 2) > 0.64) return 'violet';
}, -0.6);

// Mjölner: verdigris that has crept in from the edges.
const mjolnerverdigris = { paints: { green: '#3cc48c', brown: '#5c4030' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const e = max(abs(x), abs(y)), h = noise(x * 4, y * 4, z * 4, 3);
  if (z > 0.8 ? e > 0.68 + 0.3 * h : h > 0.66) return 'green';
  if (noise(x * 5, y * 5, z * 5, 8) > 0.66) return 'brown';
} };

// Bubba: dots, bands and slit pupils.
const bubbaDots = (x, y, z, k, r, seed) => { const i = floor(x * k), j = floor(y * k), l = floor(z * k), h = noise(i * 5.7, j * 3.9, l * 4.3, seed), g = noise(i * 3.1, j * 7.3, l * 2.9, seed); return hypot(x * k - i - 0.3 - 0.4 * h, y * k - j - 0.3 - 0.4 * g, z * k - l - 0.5) < r; };
const bubbawitch = { paints: { white: '#f4ecf0' }, mark(x, y, z, m) { if (m === 'body' && (z < 0.8 || y > 0.1) && bubbaDots(x, y, z, 4.2, 0.36, 4)) return 'white'; } };
const bubbapoison = { paints: { ink: '#1b1a1c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const ax = abs(x);
  if (y < -0.45 && ax < 0.6 && z > 0.72 && V(y, z) < -0.27) return 'ink';
  if (N(y, z) > 0.5 && disc(x, V(y, z) - 0.34, 0.15, 0.13) < 0) return 'ink';
  if ((ax > 0.62 && y > 0.05 || y < -0.5 && V(y, z) > -0.56 && V(y, z) < -0.4 || y > 0.2) && bubbaDots(x, y, z, 5, 0.38, 6)) return 'ink';
} };
const bubbaslit = { paints: { ink: '#1b1416', red: '#f82c44' }, mark(x, y, z, m) {
  if (m !== 'pupil' && m !== 'eye') return;
  const v = V(y, z) - 0.26;
  return N(y, z) > 0.8 && abs(abs(x) - 0.7 - 0.15 * v) < 0.05 && abs(v) < 0.19 ? 'ink' : 'red';
} };
const bubbacandy = { paints: { white: '#fbf6f4' }, mark(x, y, z, m) { if (m === 'pupil' && hypot(abs(x) - 0.67, V(y, z) - 0.3) < 0.045) return 'white'; } };

const titopride = face({ red: '#e0343c', orange: '#f08c44', gold: '#e8b83c', green: '#58bc7c', blue: '#5c8ce4' }, (x, v, ax, m) => {
  if (m !== 'body' || ax > 0.62) return;
  const i = floor((x + 0.59) / 0.236);
  return i >= 0 && i < 5 && stroke((x + 0.55 - i * 0.236) / 0.165, (v + 0.47) / 0.125, LETTER['PRIDE'[i]], 0.27) < 0 ? ['red', 'orange', 'gold', 'green', 'blue'][i] : undefined;
});

const titocloud = face({ cloud: { c: '#fcf4fc', matte: true } }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const d = min(disc(x + 0.42, v - 0.46, 0.24, 0.2), disc(x - 0.06, v + 0.03, 0.2, 0.08), disc(x - 0.14, v + 0.34, 0.22, 0.1));
  return d + 0.14 * (noise(x * 9, v * 9, 1, 5) - 0.5) < 0 ? 'cloud' : undefined;
});

const PIXEL_NAMES = { a: 'aqua', b: 'sea', c: 'brown', d: 'tan' };
/** A little picture in square pixels, laid over the top face from edge to edge. */
const pixelArt = (rows, k) => ({ paints: { aqua: '#a8dcd8', sea: '#6cbcb4', brown: '#b4702c', tan: '#e0a45c', rim: { c: '#cfcfca', clear: 0.7 } }, mark(x, y, z) {
  if (z < 0.9) return;
  const i = floor((x + 0.72) / k), j = floor((0.8 - y) / k);
  return PIXEL_NAMES[rows[j]?.[i]];
} });

const blankpickaxe = pixelArt([
  '..bbbbbb....',
  '..baaaaabcd.',
  '...bbbaabdcd',
  '.......cdbab',
  '......cdcaab',
  '.....cdc.baa',
  '....cdc..baa',
  '...cdc...baa',
  '..cdc....bab',
  '.cdc......b.',
  'cdc.........',
  'cc..........',
], 0.12);

const blanksword = pixelArt([
  '..........bb',
  '.........bab',
  '........bab.',
  '.......bab..',
  '......bab...',
  '.b...bab....',
  '.bb.bab.....',
  '..bbab......',
  '..cbb.......',
  '.cdcbb......',
  'bac..bb.....',
  'bb..........',
], 0.12);

const blankStar = (p, q, r) => { let a = atan2(p, q) / (2 * PI / 5); a = abs(a - round(a)) * (2 * PI / 5); const h = hypot(p, q), u = h * cos(a), w = h * sin(a); return (u - r) * 0.247 + w * 0.505 * (1 / 0.97) < 0 && h < r; };
const blankstars = { paints: { rose: '#f4c0e8', cyan: '#54d4e0', plum: '#d45cc0', mint: '#a8ecd0' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  if (blankStar(x + 0.34, y - 0.46, 0.25)) return 'rose';
  if (blankStar(x + 0.42, y - 0.02, 0.21)) return 'cyan';
  if (blankStar(x - 0.14, y - 0.44, 0.21)) return 'plum';
  if (blankStar(x - 0.04, y - 0.06, 0.21)) return 'mint';
} };

const ezioankh = face({ gold: '#eca24a' }, (x, v, ax, m) => (m === 'hood' && (abs(hypot(x * 1.05, v - 0.62) - 0.135) < 0.034 || line(x, v, 0, 0.48, 0, 0.1, 0.036) < 0 || line(x, v, -0.27, 0.37, 0.27, 0.37, 0.032) < 0) ? 'gold' : undefined));
const eziocircle = face({ chalk: '#f4f2ee' }, (x, v, ax, m) => (m === 'hood' && abs(hypot(x, v - 0.42) - 0.25) < 0.045 ? 'chalk' : undefined));

/** A spider's web spun out of the back left corner of the top: threads, and what fills the cells between them. */
const capitalWeb = (paints) => ({ paints, mark(x, y, z, m) {
  if (m !== 'top') return;
  const p = x + 0.63, q = 0.74 - y, r = hypot(p, q), k = PI / 6, a = max(0, min(2.999, atan2(max(q, 0), max(p, 0)) / k)), t = a - floor(a), c = cos((t - 0.5) * k) / cos(k / 2);
  const out = 1.14 * (1 - 0.34 * (0.25 - (t - 0.5) ** 2) * 4 * 0.6) , mid = 0.62 * c * (1 - 0.1 * (0.25 - (t - 0.5) ** 2) * 4);
  if (r > out + 0.05) return;
  if (r > out - 0.05 || abs(r - mid) < 0.045 || r * sin(min(t, 1 - t) * k) < 0.05 || p < 0.05 || q < 0.05) return 'web';
  return ['cell', 'spark', 'cell'][floor(noise(x * 9, y * 9, 1, 4) * 3)];
} });
const capitalcrimson = capitalWeb({ web: '#f4f2f4', cell: { c: '#48080f', flake: '#e8282c', density: 0.22 }, spark: { c: '#6c0c14', flake: '#f03c34', density: 0.22 } });
const capitaltwilight = capitalWeb({ web: '#f4f4f8', cell: { c: '#101a1e', flake: '#48d49c', density: 0.16 }, spark: { c: '#162228', flake: '#e87844', density: 0.28 } });
const capitalveil = capitalWeb({ web: '#0e0d10', cell: { c: '#c89a34', metal: true, flake: '#fff0a4', density: 0.35 }, spark: { c: '#e4bc4c', metal: true, flake: '#fff4b8', density: 0.3 } });

const capitalskull = { paints: { bone: { c: '#2c2c32', matte: true }, dusk: { c: '#1f1f24', matte: true }, hole: { c: '#08080a', matte: true } }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const p = x - 0.02, q = y - 0.06;
  // Turned to the right: a long cranium, the sockets and teeth crowded towards the edge.
  if (min(disc(p - 0.14, q - 0.02, 0.13, 0.14), disc(p - 0.44, q - 0.06, 0.075, 0.12), poly(p, q, [0.29, -0.06, 0.36, -0.06, 0.38, -0.2, 0.27, -0.19])) < 0) return 'hole';
  if (poly(p, q, [0.04, -0.27, 0.42, -0.24, 0.4, -0.44, 0.1, -0.47]) < 0) return abs(q + 0.35) < 0.025 || abs((p * 12) - round(p * 12)) < 0.16 ? 'hole' : 'bone';
  if (min(disc(p + 0.08, q - 0.12, 0.47, 0.42), poly(p, q, [-0.2, 0, 0.5, 0.2, 0.5, -0.16, 0.42, -0.26, 0.02, -0.3, -0.26, -0.24])) < 0) return p + 0.6 * q < -0.24 + 0.2 * noise(x * 6, y * 6, 1, 3) ? 'dusk' : 'bone';
} };

const capitalswirl = { paints: { lime: '#8ce434', pink: '#f42c9c' }, mark(x, y, z, m) {
  const p = x - 0.02, q = y - 0.08, r = hypot(p, q);
  if (m === 'top') {
    // One long curl, from the outer end round to the middle.
    let a = (atan2(q, p) - 0.5) / (2 * PI); a -= floor(a);
    for (let i = 0; i < 3; i++) { const t = a + i, o = 0.56 - 0.225 * t; if (t < 2.15 && abs(r - o) < 0.07) return 'lime'; }
    if (line(x, y, -0.62, 0.24, -0.5, -0.12, 0.06) < 0) return 'pink';
  }
  const [u, w] = flat(x, y, z), i = floor(u * 3.6 + w * 0.7), j = floor(w * 3.6 - u * 0.7), g = noise(i * 5.7, j * 3.9, 1, 6), h = noise(i * 3.1, j * 7.3, 2, 6);
  return g > 0.46 && disc(u * 3.6 + w * 0.7 - i - 0.2 - 0.6 * h, w * 3.6 - u * 0.7 - j - 0.2 - 0.6 * g, 0.1 + 0.5 * (g - 0.42), 0.08 + 0.45 * h * h) < 0 ? 'pink' : undefined;
} };

const horospots = { paints: { ink: '#1f1d20' }, mark(x, y, z, m) {
  if (m !== 'hoodie') return;
  const v = V(y, z), n = N(y, z);
  if (n > 0.2) return min(disc(x + 0.42, v + 0.36, 0.09, 0.07), disc(x + 0.36, v + 0.72, 0.09, 0.06), disc(x - 0.26, v + 0.4, 0.085, 0.07), disc(x - 0.8, v + 0.46, 0.06, 0.08), disc(x - 0.7, v + 0.82, 0.07, 0.06), disc(x - 0.14, v + 0.84, 0.07, 0.05), disc(x + 0.8, v + 0.4, 0.07, 0.05)) < 0 ? 'ink' : undefined;
  const i = floor(y * 3.4), j = floor(z * 3.4), g = noise(i * 5.7, j * 3.9, 1, 6);
  return g > 0.5 && hypot(y * 3.4 - i - 0.5, z * 3.4 - j - 0.5) < 0.3 ? 'ink' : undefined;
} };
const horomask = face({ mask: '#eceaee', plum: '#8c78c8' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (rect(x, v - 0.3, 0.68, 0.46, 0.36) > 0) return;
  return min(poly(ax, v, [0.32, 0.42, 0.54, 0.4, 0.4, 0.68]), poly(ax, v, [0.32, 0.08, 0.54, 0.07, 0.44, -0.16])) < 0 ? 'plum' : 'mask';
}, 0.1);

/** Ink drifting through white resin, thick at the back and sides and thinning out towards the face. */
const petalsmarble = { paints: { ink: '#3c3c42', smoke: '#a4a4aa' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const a = noise(x * 1.8 + 3, y * 1.8, z * 1.8, 4) * 2.6, g = noise(x * 3 + a, y * 3 + a, z * 2.6, 9), k = (z - 0.6) * 0.64 - y * 0.77 > 0.34 ? 0.8 : 0.5;
  return g > k + 0.09 ? 'ink' : g > k ? 'smoke' : undefined;
} };

/** Gold leaf caught in clear resin: thick on the knot, a few flakes further down. */
const endsimgilt = { paints: { glass: { c: '#dcd8d4', clear: 0.5 } }, mark: (x, y, z, m) => m === 'wrap' && z + 0.3 * (noise(x * 6, y * 6, z * 6, 5) - 0.5) < 1.64 ? 'glass' : undefined };

const endsimpatina = { paints: { sea: '#2cb0cc', moss: '#7cb4ae' }, mark(x, y, z, m) {
  const g = noise(x * 7, y * 7, z * 7, 5);
  if (m === 'body' && y < -0.3 && z > 0.72 && z < 1.12 && x > -0.2 && g > 0.36) return g > 0.62 ? 'moss' : 'sea';
  if (m === 'wrap') return noise(x * 3.4 + 2, y * 3.4, z * 3.4, 8) > 0.62 ? 'sea' : g > 0.74 ? 'moss' : undefined;
  return (m === 'wall' || m === 'goo' || m === 'body') && g > 0.76 ? 'moss' : undefined;
} };

const valkyrieone = face({ line: '#4c9c18', red: '#e4343c' }, (x, v, ax, m) => {
  if (m === 'visor') return min(abs(rect(x + 0.5, v - 0.57, 0.1, 0.12, 0.03)) - 0.03, line(x, v, -0.24, 0.45, -0.24, 0.7, 0.036), line(x, v, -0.24, 0.7, -0.32, 0.65, 0.03)) < 0 ? 'line' : undefined;
  if (m === 'skin' && min(line(x, v, -0.36, 0.3, -0.36, 0.12, 0.035), line(x, v, -0.27, 0.3, -0.27, 0.2, 0.03)) < 0) return 'red';
});
const valkyriekevin = face({ line: '#e0503c', rim: { c: '#f4b8ac', clear: 0.5 } }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const i = floor((x + 0.64) / 0.185);
  if (i >= 0 && i < 5 && stroke((x + 0.62 - i * 0.185) / 0.12, (v - 0.55) / 0.09, LETTER['KEVIN'[i]], 0.2) < 0) return 'line';
  if (min(line(x, v, -0.6, 0.36, -0.4, 0.36, 0.03), line(x, v, 0.52, 0.46, 0.64, 0.4, 0.03)) < 0) return 'line';
  return v > 0.67 || ax > 0.73 ? 'rim' : undefined;
});
const valkyrieblot = face({ ink: '#5c1c4c', rust: '#d8602c' }, (x, v, ax, m) => {
  if (m === 'visor') return min(disc(x + 0.5, v - 0.6, 0.1, 0.045), disc(x + 0.28, v - 0.56, 0.07, 0.05), disc(x - 0.36, v - 0.58, 0.12, 0.05), line(x, v, -0.5, 0.36, -0.36, 0.48, 0.025), line(x, v, -0.36, 0.36, -0.5, 0.48, 0.025)) < 0 ? 'ink' : undefined;
  if (m === 'skin' && disc(x - 0.36, v - 0.18, 0.12, 0.1) < 0) return 'rust';
});
const valkyriedrip = face({ line: '#c83c2c', mint: '#a8ecc4' }, (x, v, ax, m) => {
  if (m === 'visor') return x > -0.58 && x < -0.2 && v > 0.36 && v < 0.64 && noise(floor(x * 14) * 3.7, floor(v * 14) * 5.3, 1, 4) > 0.5 ? 'line' : undefined;
  if (m === 'skin' && min(line(x, v, -0.4, 0.3, -0.4, 0.06, 0.04), line(x, v, -0.29, 0.3, -0.29, 0.14, 0.035), disc(x + 0.35, v - 0.24, 0.1, 0.06)) < 0) return 'mint';
});

const oceaneyes = { paints: { cloud: '#f2e6d8', foam: '#b4ece4', teal: '#30a0ac', deep: '#1a5878', night: '#122c48' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), ax = abs(x), j = 0.05 * noise(x * 6, 1, 2, 4);
  if (v < -0.8 + 0.05 * sin(x * 7) + j) return 'night';
  if (v < -0.6 - 0.06 * sin(x * 5 + 1) + j) return 'deep';
  if (v < -0.36 + 0.05 * sin(x * 4 + 2.4)) return 'teal';
  if (v < -0.03 - 0.13 * max(0, 1 - ((ax - 0.44) / 0.42) ** 2) + j) return 'foam';
  if (v > 0.7 && min(disc(x, v - 0.86, 0.42, 0.055), disc(x - 0.02, v - 0.93, 0.2, 0.08), disc(x + 0.86, v - 0.82, 0.13, 0.09), disc(x - 0.92, v - 0.76, 0.12, 0.07)) < 0.02 * noise(x * 12, v * 12, 1, 5)) return 'cloud';
} };

const sunnyboy = { paints: { sun: '#f8e418', ink: '#1c1618', red: '#c81c1c' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'eye') return;
  if (abs(v - 0.44 - 0.03 * noise(x * 9, 1, 1, 6)) < 0.05 && N(y, z) > -0.3) return 'ink';
  if (ax > 0.8 && v > 0.16 && v < 0.46 && N(y, z) > 0) return 'ink';
  if (abs(v + 0.72 - 0.42 * x * x - 0.1 * x) < 0.045 + 0.06 * max(0, x) && ax < 0.7 && N(y, z) > 0) return 'red';
  if (v > 0.44 + 0.42 * (1 - abs(x) ** 1.4 * 1.3)) return noise(x * 9, v * 9, 3, 7) > 0.7 && (ax > 0.5 || v > 0.95) ? 'red' : 'sun';
} };

const starchild = { paints: { gold: { c: '#c8981c', flake: '#fff080', density: 0.45 }, teal: { c: '#176c84', flake: '#58d8f0', density: 0.3 }, copper: { c: '#9c5c18', flake: '#ffd060', density: 0.35 } }, mark(x, y, z, m) {
  if (m === 'eye') return;
  const v = V(y, z), ax = abs(x);
  if (v > 0.2) { const r = hypot((ax - 0.41) / 0.4, (v - 0.3) / 0.46); return m === 'socket' ? 'copper' : r < 1.3 && (ax > 0.2 || v < 0.5) ? 'gold' : ax > 0.72 || v > 0.86 ? 'teal' : undefined; }
  const w = ax + 0.05 * noise(v * 4, x > 0 ? 1 : 5, 2, 3) + 0.16 * min(0, v + 0.3);
  if (w < 0.16 - 0.1 * max(0, v)) return 'gold';
  if (w > 0.36 && w < 0.44) return 'gold';
  if (w > 0.58 && w < 0.78) return 'gold';
  if (w > 0.78) return 'teal';
} };

const watcherbloodied = face({ red: '#a01428', ink: '#1a171b', tooth: '#f4f0ee' }, (x, v, ax, m) => {
  if (m === 'eye') return;
  const r = hypot((ax - 0.41) / 0.4, (v - 0.3) / 0.46), j = 0.03 * noise(x * 9, v * 9, 1, 3);
  if (hypot(x, v - 0.1) < 0.115) return 'ink';
  if (v > 0.2 && r > 0.92 - j && r < 1.12 + j && m === 'body') return 'red';
  if (v > 0.3 && v < 0.78 && ax < 0.13 + 0.4 * (v - 0.4) && v < 0.62 + ax) return 'red';
  if (v < 0.2 && v > -0.12) return (abs(v - 0.12) < 0.05 && ax < 0.72) || (abs(v + 0.02 + 0.12 * ax) < 0.04 && ax < 0.66 && ax > 0.08) || ax < 0.2 ? 'red' : undefined;
  // The mouth: a wide bowl of loose teeth with a red lip.
  const d = max(disc(x, v + 0.2, 0.84, 0.5), v + 0.2 - 0.06 * ax);
  if (d < -0.07) { const row = v > -0.42 ? 0 : 1, u = every4(x + (row ? 0.08 : 0), 0.24); return abs(u) < 0.08 && abs(v + (row ? 0.54 : 0.34)) < 0.075 && ax < (row ? 0.34 : 0.62) ? 'tooth' : 'ink'; }
  if (d < 0.03 + j) return 'red';
  if (v < -0.6 && min(line(x, v, -0.38, -0.6, -0.34, -0.88, 0.05), disc(x + 0.33, v + 0.92, 0.08, 0.06), line(x, v, 0.3, -0.6, 0.28, -0.9, 0.045), disc(x - 0.27, v + 0.94, 0.08, 0.05)) < 0) return 'red';
});
const every4 = (x, w) => x - w * (floor(x / w) + 0.5);

const teefies = face({ dot: '#e8ecee' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  for (const [a, b, r] of [[0, -0.16, 0.06], [0.25, -0.15, 0.045], [0.5, -0.14, 0.045], [-0.25, -0.17, 0.045], [-0.48, -0.18, 0.045], [-0.64, -0.2, 0.035], [0.54, -0.38, 0.05], [0.32, -0.5, 0.065], [0.02, -0.58, 0.06], [-0.34, -0.52, 0.05], [-0.6, -0.4, 0.04]]) if (disc(x - a, v - b, r * 1.3, r * 1.35) < 0) return 'dot';
});

const kittersrings = face({ ink: '#1a191d' }, (x, v, ax, m) => { if (m === 'lens') { const r = hypot(ax - 0.46, v); return (r > 0.06 && r < 0.11) || (r > 0.175 && r < 0.22) ? 'ink' : undefined; } });
const kittersheart = face({ heart: '#ec7468' }, (x, v, ax, m) => { if (m === 'lens') { const p = (ax - 0.46) / 0.15, q = v / 0.15; return (q > 0 ? hypot(abs(p) - 0.5, q) - 0.55 : abs(p) * 0.75 - q * 0.8 - 0.78) < 0 ? 'heart' : undefined; } });
const kittersstar = face({ star: '#e8b89c' }, (x, v, ax, m) => { if (m === 'lens') { const p = ax - 0.46, a = atan2(p, v), s = PI / 5, b = abs(a - 2 * s * round(a / (2 * s))), r = hypot(p, v); return r * (cos(b) + 0.9 * sin(b)) > 0.2 ? 'star' : undefined; } });

const keymoFace = (x, w) => {
  if (disc(abs(x) - 0.32, w - 0.27, 0.07, 0.085) < 0) return 'ink';
  if (max(disc(x, w - 0.07, 0.24, 0.33), w - 0.07) > 0) return;
  if (w > -0.03) return 'tooth';
  return disc(x, w + 0.24, 0.16, 0.115) < 0 ? 'tongue' : 'ink';
};
const KEYMO = { ink: '#26222a', tooth: '#f6f4f4', tongue: '#d44c9c' };
const keymo = { paints: KEYMO, mark: (x, y, z, m) => (m === 'screen' ? keymoFace(x, y - 0.05) : undefined) };
const keymoflip = { paints: KEYMO, mark: (x, y, z, m) => (m === 'screen' ? keymoFace(-x, 0.05 - y - 0.04) : undefined) };

const livblobs = (list, x, y, z) => { const w = z > 0.92 ? y : y - 0.8 * (0.92 - z), u = z > 0.92 || abs(y) > abs(x) ? x : x; for (const [a, b, p, q, name, t = 0] of list) { const c = cos(t), s = sin(t), i = x - a, j = y - b, k = z > 0.92 ? 0 : (0.92 - z) * 0.8; if (disc(i * c + j * s, j * c - i * s, p, q) + k * 0.5 < 0.03 * (noise(x * 8, y * 8, z * 8, 4) - 0.5)) return name; } return undefined; };
const LEAN_BLOBS = [[-0.72, -0.52, 0.22, 0.32, 'grey'], [0.66, 0.6, 0.24, 0.26, 'grey'], [0.36, 0.1, 0.13, 0.1, 'ash'], [-0.42, 0.42, 0.15, 0.2, 'plum', 0.5], [0.12, 0.34, 0.24, 0.16, 'plum', -0.3], [-0.18, -0.14, 0.24, 0.14, 'plum', 0.4], [0.3, -0.22, 0.13, 0.18, 'plum', -0.4], [0.5, 0.62, 0.09, 0.07, 'plum']];
const livlean = { paints: { grey: '#8c8890', ash: '#a49cac', plum: '#5c2ca4', lilac: '#dcacfc' }, mark(x, y, z) {
  if (x > abs(y) && z < 0.98) return z > 0.72 && y > 0.3 ? 'grey' : 'lilac';
  return livblobs(LEAN_BLOBS, x, y, z);
} };
const CYAN_BLOBS = [[-0.12, 0.18, 0.27, 0.26, 'ink'], [0.74, 0.76, 0.3, 0.24, 'ink'], [-0.82, -0.7, 0.2, 0.22, 'ink']];
const livcyan = { paints: { ink: '#2e3036' }, mark: (x, y, z) => livblobs(CYAN_BLOBS, x, y, z) };
const livgreen = { paints: { grey: '#a09c98', ink: '#2c2a26' }, mark(x, y, z) {
  const side = z < 0.98 && abs(x) > abs(y), u = side ? x + (x > 0 ? 1 : -1) * 0.9 * (0.98 - z) : x, w = y - 0.2;
  if (z < 0.98 && !side) return y > 0 && abs(x) < 0.3 ? 'grey' : disc(x + 0.02, z - 0.1, 0.05, 0.05) < 0 ? 'grey' : undefined;
  if (abs(u) > 0.42 && abs(w) < 0.13 + 0.2 * (abs(u) - 0.42) + 0.06 * sin(u * 17) && abs(u) < 1.22) return 'ink';
  if (abs(u) > 0.7) return;
  const a = atan2(w, x), r = hypot(x, w * 0.9);
  if (r < 0.36 + 0.12 * cos(a * 4 - PI) + 0.07 * sin(a * 7 + 1)) return 'grey';
  if (disc(x + 0.06, y + 0.42, 0.07, 0.05) < 0) return 'grey';
} };
const OSEDAX_DOTS = [[0.02, -0.23], [-0.17, -0.16], [0.18, -0.15], [-0.23, 0.04], [0.1, 0.22]];
const osedaxDot = (x, v, r) => { const p = (x > 0 ? x - 0.44 : x + 0.44), q = v - 0.35; for (const [a, b] of OSEDAX_DOTS) if (hypot(p - a, q - b) < r) return true; return false; };
const osedaxcross = face({ white: '#f4f2f2', ink: '#2a282c' }, (x, v, ax, m) => {
  if (m === 'eye') return osedaxDot(x, v, 0.032) ? 'ink' : undefined;
  if (m !== 'iris' && m !== 'pupil') return;
  const p = ax - 0.42, q = v - 0.37;
  return min(line(p, q, -0.1, -0.1, 0.1, 0.1, 0.036), line(p, q, -0.1, 0.1, 0.1, -0.1, 0.036)) < 0 ? 'white' : undefined;
});
const osedaxspots = face({ red: '#d02440' }, (x, v, ax, m) => { if ((m === 'eye' && osedaxDot(x, v, 0.035)) || (m === 'crown' && noise(x * 9, v * 9, 1, 6) > 0.72)) return 'red'; });
const osedaxcarbon = face({ white: '#d4d0cc', red: '#e85c4c' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'tooth' || m === 'mouth') return;
  if (min(line(x, v, -0.62, 0.0, -0.4, 0.08, 0.05), line(x, v, 0.4, 0.08, 0.62, 0.0, 0.05)) < 0) return 'white';
  if (min(line(x, v, -0.6, -0.13, -0.36, -0.05, 0.05), line(x, v, 0.36, -0.05, 0.6, -0.13, 0.05)) < 0) return 'red';
});
const OSEDAX_CANDY = [[-0.05, 0.11, 'pink'], [0.11, 0.05, 'sky'], [0.06, -0.1, 'yellow'], [-0.1, -0.06, 'lime']];
const osedaxcandy = face({ pink: '#e84c6c', sky: '#64b8e0', yellow: '#e8c43c', lime: '#6cc83c', white: '#eceaf0', orange: '#f09430' }, (x, v, ax, m) => {
  if (m === 'iris' || m === 'pupil') { for (const [a, b, c] of OSEDAX_CANDY) if (hypot(x - (x > 0 ? 0.42 : -0.42) - a, v - 0.37 - b) < 0.07) return c; return; }
  if (m === 'tooth') { const i = round(x / 0.125 - 0.5); return v > -0.47 ? (i === 3 ? 'pink' : i === -4 ? 'sky' : undefined) : i === 2 ? 'lime' : i === -3 ? 'orange' : undefined; }
  if (m === 'eye') return osedaxDot(x, v, 0.034) ? (v > 0.3 ? 'orange' : 'pink') : undefined;
  if (m === 'crown' || v > 0.72) return noise(x * 6, v * 6, 2, 9) > 0.74 ? 'lime' : undefined;
}, -0.4);

const toborframe = (inside) => ({ paints: { line: '#f4f4f6' }, mark: (x, y, z, m) => (m === 'dome' && inside(x, y - 0.06) ? 'line' : undefined) });
const toborsquare = toborframe((x, w) => abs(rect(x, w, 0.25, 0.25)) < 0.042);
const toborcircle = toborframe((x, w) => abs(hypot(x, w) - 0.26) < 0.045);
const tobortri = toborframe((x, w) => abs(poly(x, w, [0, 0.33, 0.32, -0.23, -0.32, -0.23])) < 0.042);
const tobornoface = { paints: { white: '#e8e6ea', ink: '#17151b', violet: '#5030a0' }, mark(x, y, z, m) {
  if (m !== 'dome') return;
  const ax = abs(x);
  if (disc(ax - 0.21, y - 0.02, 0.095, 0.125) < 0) return 'ink';
  if (poly(ax, y, [0.14, 0.04, 0.28, 0.04, 0.21, 0.38]) < 0 || poly(ax, y, [0.14, 0, 0.28, 0, 0.21, -0.29]) < 0) return 'violet';
  if (y < -0.2 && abs(disc(x, y + 0.2, 0.1, 0.09)) < 0.034) return 'ink';
  if (hypot(x, y) < 0.52) return 'white';
} };

const squiddySwirl = (x, v) => { const p = x, q = v - 0.52, r = hypot(p, q), a = (atan2(q, -p) + PI) / (2 * PI); for (let i = 0; i < 2; i++) { const R = 0.06 + 0.13 * (a + i); if (a + i < 1.85 && abs(r - R) < 0.036) return true; } return false; };
const squiddywhite = face({ swirl: '#f8f4f2', dusk: '#7c2c30' }, (x, v, ax, m) => (m === 'body' ? (squiddySwirl(x, v) ? 'swirl' : v > 0.72 ? 'dusk' : undefined) : undefined), -0.5);
const squiddyteal = face({ swirl: '#18b0a8' }, (x, v, ax, m) => (m === 'body' && squiddySwirl(x, v) ? 'swirl' : undefined));
const squiddyBlooms = (list, x, v) => { for (const [a, b, r, petal, heart, t = 0] of list) { const p = x - a, q = v - b, d = hypot(p, q); if (d < r * 0.32) return heart; if (d < r * (0.8 + 0.26 * cos(5 * (atan2(q, p) + t)))) return petal; } return undefined; };
const squiddygarden = face({ cream: '#f6e4d8', rose: '#f090a0', gold: '#f0c03c', plum: '#7850b0', orange: '#e88c2c' }, (x, v, ax, m) => (m === 'body' || m === 'fin' ? squiddyBlooms([[0.02, 0.52, 0.34, 'cream', 'rose', 0.3], [-0.42, 0.44, 0.2, 'gold', 'orange'], [0.36, 0.76, 0.2, 'plum', 'gold']], x, v) : undefined));
const squiddylei = face({ cream: '#f2ece0', rose: '#f09ca4', gold: '#f4d048', plum: '#6c48a0', leaf: '#5c8c3c', dark: '#7c4c28' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'fin') return;
  const f = squiddyBlooms([[-0.38, 0.46, 0.25, 'plum', 'gold'], [0.02, 0.66, 0.28, 'cream', 'gold', 0.4], [0.36, 0.6, 0.21, 'rose', 'gold']], x, v);
  if (f) return f;
  if (hypot(x + 0.2, v - 0.66) < 0.15 || hypot(x + 0.24, v - 0.34) < 0.12 || hypot(x - 0.2, v - 0.42) < 0.1) return 'leaf';
  if (ax < 0.4 && v > -0.24 && v < 0.24) { const i = round(v / 0.13), p = x / 0.15 + (i & 1) * 0.5; if (hypot((p - round(p)) * 0.15, v - i * 0.13) < 0.03) return 'dark'; }
});

const letterhearts = { paints: { plum: '#a878d4', blush: '#f4d4cc' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const h = (a, b, r, t) => { const c = cos(t), s = sin(t), p = (x - a) * c + (y - b) * s, q = (y - b) * c - (x - a) * s; return (q > 0 ? hypot(abs(p) - r * 0.45, q) - r * 0.55 : (abs(p) - q * 0.9) * 0.72 - r * 0.72) < 0; };
  if (h(-0.46, 0.38, 0.2, 0.6) || h(0.44, 0.42, 0.2, -0.5) || h(-0.4, -0.44, 0.2, 0.3) || h(0.46, -0.36, 0.2, -0.3)) return 'plum';
  if (h(0.04, 0.46, 0.13, 0.2) || h(0.1, -0.44, 0.13, 0)) return 'blush';
} };
const letterhorns = { paints: { white: '#f8f0ee', red: '#c82430', mint: '#a8f0c8' }, mark(x, y, z, m) {
  if (m === 'heart') return;
  if (z > 0.95) return min(disc(x - 0.36, y - 0.38, 0.1, 0.08), disc(x - 0.24, y - 0.42, 0.06, 0.08)) < 0 ? 'mint' : undefined;
  const [u, w] = abs(x) > abs(y) ? [y, z] : [x, z];
  if (min(disc(abs(u) - 0.18, w - 0.45, 0.07, 0.08)) < 0) return 'red';
  if (max(disc(u, w - 0.18, 0.46, 0.28), -disc(u, w - 0.1, 0.44, 0.24)) < 0 && w > 0.18) return 'white';
} };
const letterfin = { paints: { white: '#fafaff', sea: { c: '#1c9cc4', flake: '#60fcc8', density: 0.5 } }, mark(x, y, z, m) {
  if (m === 'heart') return;
  if (y < 0 && z < 0.9 && abs(y) > abs(x) && poly(x, z, [-0.36, 0.48, -0.06, 0.38, 0.4, 0.52, 0.12, 0.28, 0.24, 0.14, -0.1, 0.22]) < 0) return 'white';
  if (z > 0.9 ? min(disc(x - 0.3, y - 0.5, 0.34, 0.2), disc(x + 0.5, y + 0.44, 0.26, 0.24)) < 0.06 * noise(x * 9, y * 9, 1, 3) : y < 0 && disc(x + 0.55, z - 0.66, 0.24, 0.26) < 0) return 'sea';
} };

const medusadiamond = face({ mark: '#4c4850' }, (x, v, ax, m) => (m === 'face' && abs(x - 0.13) / 0.11 + abs(v - 0.44) / 0.2 < 1 ? 'mark' : undefined));
const medusageiko = face({ red: '#c81824' }, (x, v, ax, m) => {
  if (m === 'face') return hypot(x - 0.03, v - 0.4) < 0.19 && hypot(x + 0.06, v - 0.47) > 0.15 ? 'red' : undefined;
  if (m === 'snake') return min(hypot(x - 0.56, v - 0.5), hypot(x + 0.38, v + 0.56)) < 0.07 ? 'red' : undefined;
});

const CLEANCUT = [[-0.6, 0.52, 0.07], [0.12, 0.66, 0.07], [-0.62, 0.0, 0.05], [0.56, 0.44, 0.06], [0.5, -0.4, 0.045], [-0.2, -0.5, 0.04], [0.62, 0.0, 0.04]];
const CLEANSIDE = [[-0.2, 0.6, 0.05], [0.12, 0.3, 0.06], [-0.4, 0.24, 0.045], [0.3, 0.76, 0.045], [0.02, 0.1, 0.04], [-0.74, 0.3, 0.05]];
const crushcut = { paints: { blood: '#b81828' }, mark(x, y, z, m) {
  if (m === 'heart') return;
  if (z > 1.0) { for (const [a, b, r] of CLEANCUT) if (disc(x - a, y - b, r, r * 1.3) < 0) return 'blood'; return; }
  const u = abs(x) > abs(y) ? y : x;
  for (const [a, b, r] of CLEANSIDE) if (disc(u - a, z - b, r, r * 1.35) < 0) return 'blood';
  if (abs(x) > abs(y) && disc(y - 0.3, z - 0.5, 0.12, 0.17) < 0.05 * noise(y * 9, z * 9, 1, 3)) return 'blood';
  if (y < 0 && abs(y) > abs(x) && min(disc(x + 0.72, z - 0.72, 0.16, 0.2), disc(x - 0.6, z - 0.34, 0.12, 0.24)) < 0.05 * noise(x * 9, z * 9, 1, 3)) return 'blood';
} };

// Max: the husky's mask stops above the eyes; the pale one is touched up in pink and green.
const maxmoon = face({ fur: '#f3f1ee', streak: '#c4c2c6' }, (x, v, ax, m) => { if (m !== 'mask') return; if (line(ax, v, 0.24, 0.42, 0.2, 0.68, 0.045) < 0) return 'streak'; if (v < 0.36 + 0.12 * sin(ax * 9) - 0.5 * max(0, ax - 0.62)) return 'fur'; }, -0.2);
const maxdango = face({ pink: '#f3b4c8', mint: '#a4e0b8' }, (x, v, ax, m, a, y, z) => {
  if (m === 'paw' && abs(v + 0.7) < 0.05 && abs(abs(ax - 0.82) - 0.08) < 0.045) return 'pink';
  if (m !== 'body') return;
  if (disc(ax - 0.26, v - 0.42, 0.11, 0.06) < 0) return 'pink';
  if (disc(ax - 0.33, v + 0.66, 0.09, 0.07) < 0) return 'mint';
  if (ax > 0.84 && v < 0.2 && noise(y * 6, z * 5, 1, 4) > 0.42) return 'pink';
}, -0.9);

// Biine: scribbled eyes.
const biinetotoro = face({ ink: '#26282e', white: '#eef2f4' }, (x, v, ax, m) => {
  if (m === 'eye' && disc(ax - 0.63, v - 0.3, 0.03, 0.05) < 0) return 'white';
  if (m === 'body' && x < 0 && min(line(x, v, -0.94, 0.24, -0.77, 0.3, 0.03), line(x, v, -0.92, 0.12, -0.76, 0.17, 0.03)) < 0) return 'ink';
}, 0);

// Baby Ghost: a painted face, a folded pour in three colors, spatter, and dark drips.
const babyghostdimple = { paints: { white: '#f4f4ee', ink: '#1c1b1e', red: '#e83a30', lip: '#f0a8b8', dust: { c: '#5a78b4', flake: '#c8b0e0', density: 0.35 }, haze: '#5a5a90' }, mark(x, y, z, m) {
  if (m === 'ghost' || m === 'eye' || m === 'pupil' || m === 'mouth' || m === 'tooth') {
    const w = y - 0.04, e = abs(x + 0.03);
    if (m === 'pupil') return 'ink';
    if (m === 'eye') return 'white';
    if (m === 'mouth' || m === 'tooth') return 'lip';
    return disc(e - 0.29, w - 0.16, 0.085, 0.085) < 0 ? 'red' : undefined;
  }
  if (m === 'top') return 'dust';
  if (noise(x * 3, y * 3, z * 5, 6) > 0.62) return 'haze';
} };
const babyghoststripes = { paints: { white: '#f0ece6', pink: '#f2b0a4', teal: '#8cc4b8' }, mark(x, y, z) {
  const w = 0.16 * noise(x * 2.4, y * 2.4, z * 2, 5), t = z > 0.95 ? 1.25 + 0.9 * max(0, 0.85 - hypot(x - 0.12, (y - 0.3) * 0.9)) : z * 1.2 + 0.1;
  return ['pink', 'white', 'teal', 'pink', 'teal', 'white'][floor((t + w) * 4.6) % 6];
} };
const babyghostspecks = { paints: { lilac: '#cdb2ea', deep: '#5a3fa6' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'top') return; const [u, w] = flat(x, y, z), i = floor(u * 5.5), j = floor(w * 5.5), h = noise(i * 5.7, j * 3.9, 1, 5), g = noise(i * 3.1, j * 7.3, 2, 5); if (hypot(u * 5.5 - i - 0.25 - 0.5 * h, (w * 5.5 - j - 0.25 - 0.5 * g) * 0.8) < 0.42 * noise(i * 2.3, j * 9.1, 3, 5) - 0.03) return 'lilac'; if (z < 0.35 && noise(x * 3, y * 3, z * 3, 2) > 0.5) return 'deep'; } };
const babyghostdrips = { paints: { ink: '#3a2c62', deep: '#54398e' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const u = flat(x, y, z)[0];
  if (z < 0.12 + 0.3 * noise(u * 3.4, 1, 1, 8)) return 'deep';
  if (z < 0.92 && noise(u * 4.6, z * 5, 1, 9) > 0.63) return 'ink';
} };

// Geoblank: things set in the plate.
const geoblankhex = { paints: { glow: { c: '#5af0a0', glow: '#5af0a0' }, leaf: '#8ce83c' }, mark(x, y, z, m) {
  if (m !== 'top' || z < 0.98) return;
  const w = y - 0.06, hex = (a, b, r) => { const p = abs(a * 0.94 + b * 0.34), q = abs(b * 0.94 - a * 0.34); return max(p * 0.866 + q * 0.5, q) - r; };
  if (min(hex(x - 0.02, w - 0.0, 0.13), hex(x + 0.28, w + 0.32, 0.13)) < 0) return 'glow';
  if (hypot(x - 0.34, w - 0.5) < 0.26 && noise(x * 15, y * 15, 1, 3) > 0.62) return 'leaf';
} };
const geoblankwild = { paints: { seed: '#b498c4', stem: '#bfaed4', foil: { c: '#d8d4d2', metal: true } }, mark(x, y, z, m) {
  if (m !== 'top' || z < 0.98) return;
  const w = y - 0.06, r = hypot(x - 0.06, w - 0.24);
  if (r < 0.17 && noise(x * 13, y * 13, 1, 7) > 0.34 + r * 1.2) return 'seed';
  if (line(x, w, 0.04, 0.12, -0.12, -0.34, 0.018) < 0) return 'stem';
  if (min(disc(x + 0.36, w - 0.36, 0.1, 0.07), disc(x - 0.24, w + 0.26, 0.09, 0.12), disc(x - 0.52, w + 0.32, 0.05, 0.07)) < 0 && noise(x * 9, y * 9, 1, 2) > 0.36) return 'foil';
} };

// NFT: gold leaf thrown over one corner; spatter with turquoise showing at the edges.
const nftLeaf = (t) => { const q = min(1, max(0, (t + 0.1) / 0.9)); return q * q; };
const nftgold = { paints: { gold: { c: '#d8a838', metal: true }, pale: '#d4b878' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (z > 1.2) {
    if (min(disc(x + 0.12, y + 0.52, 0.09), disc(x + 0.56, y - 0.55, 0.07), disc(x - 0.4, y + 0.5, 0.045)) < 0) return 'pale';
    return noise(x * 8, y * 8, 1, 3) > 0.95 - 0.36 * nftLeaf(x * 0.8 + y * 0.35) ? 'pale' : undefined;
  }
  if ((x > 0.7 || (y < -0.7 && x > 0.45)) && noise(x * 5, y * 5, z * 3.4, 6) > 0.6) return 'gold';
} };
const nftproto = { paints: { white: '#eef0ee', pink: '#f07c90', cyan: '#40c4cc' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (z > 1.2) {
    if (max(abs(x), abs(y)) > 0.735) return 'cyan';
    for (const [a, b, r] of [[-0.56, -0.52, 0.08], [0.1, -0.56, 0.09], [0.55, 0.52, 0.11], [-0.1, 0.56, 0.09], [-0.6, 0.5, 0.05], [0.6, -0.5, 0.05]]) if (hypot(x - a, y - b) < r) return 'pink';
    return noise(x * 13, y * 13, 1, 4) > 0.74 ? 'white' : undefined;
  }
  if (abs(abs(x) - abs(y)) < 0.05) return 'cyan';
  if (noise(x * 6, y * 6, z * 6, 5) > 0.82) return 'pink';
} };

// Vorma: clockwork behind one lens, a slash of light across the other.
const vormagears = face({ dark: '#26262e', light: '#e4e6ea' }, (x, v, ax, m) => {
  if (m !== 'left' && m !== 'right') return;
  const w = v - 0.08;
  if (x < 0) {
    const cog = (a, b, r, k, h) => { const q = hypot(x - a, w - b), t = atan2(w - b, x - a); return max(q - r - 0.028 * (sin(t * k) > 0 ? 1 : -1), h - q); };
    return min(cog(-0.44, -0.06, 0.14, 9, 0.055), cog(-0.52, 0.16, 0.07, 7, 0.025)) < 0 ? 'light' : 'dark';
  }
  const t = x - 0.47 + w * 0.7;
  return abs(t + 0.04) < 0.05 || abs(t - 0.12) < 0.03 || abs(t + 0.19) < 0.025 ? 'light' : 'dark';
}, 0);

// Duality: what is behind the glass, and what is painted round the outside.
const dualityfries = { paints: { fry: '#f2b428', red: '#c02a30', gold: '#f0ac1c' }, mark(x, y, z, m) {
  const w = y - 0.04;
  if (m === 'picture') {
    if (abs(w + 0.02 - 0.05 * sin(abs(x) * 6)) < 0.045 && abs(x) < 0.45) return 'gold';
    if (w > 0 && abs(x) < 0.4) return abs(sin(x * 24)) > 0.35 ? 'fry' : 'gold';
    if (disc(abs(x) - 0.14, w + 0.2, 0.12, 0.09) < 0) return 'gold';
    return 'red';
  }
  if (m !== 'body') return;
  if (y < 0 && abs(y) > abs(x) && z < 0.9) { if (max(abs(z - 0.44 - 0.6 * x * x) - 0.05, abs(x) - 0.5) < 0 || line(abs(x), z, 0.45, 0.62, 0.55, 0.56, 0.03) < 0) return 'gold'; return; }
  if (x > 0.5 && z < 0.86 && write([['FRIES', -0.58, 0.42, 0.16, 0.13, 0]])(y, z)) return 'gold';
} };
const dualitymictlan = { paints: { bone: '#d4d4de', white: '#f0eeea', pink: '#e06a8c', gold: '#e8b024', sky: '#58b4d8', lime: '#a4c43c', dusk: '#8a78b8' }, mark(x, y, z, m) {
  const ax = abs(x), w = y - 0.04;
  if (m === 'picture') {
    if (max(ax - 0.05, w - 0.36, -0.4 - w) < 0) return 'bone';
    for (let i = 0; i < 4; i++) if (max(abs(w - 0.26 + i * 0.14 + 0.32 * ax * ax + 0.06 * ax) - 0.038, ax - 0.44 + 0.03 * i, 0.04 - ax) < 0) return 'bone';
    return;
  }
  if (m === 'flap') return noise(x * 8, y * 8, 1, 7) > 0.66 ? ['lime', 'dusk', 'gold'][floor((x + 2) * 5) % 3] : undefined;
  if (m !== 'body' || z > 0.94) return;
  const [u, h] = flat(x, y, z), p = abs(x) > abs(y) ? y : x, q = z - 0.46;
  if (min(max(abs(p) - 0.045, abs(q) - 0.2), max(abs(p) - 0.15, abs(q - 0.05) - 0.04), max(abs(p) - 0.09, abs(abs(q) - 0.19) - 0.025)) < 0) return 'white';
  if (hypot(p, q * 0.9) < 0.24) return;
  const k = noise(u * 9 + 2 * noise(u * 3, h * 3, 1, 3), h * 11, 1, 5);
  if (k > 0.56) return ['pink', 'gold', 'sky', 'lime', 'pink', 'dusk'][floor((u + 9) * 3.1 + h * 2.7) % 6];
} };
const dualitysimp = { paints: { pink: '#f0c4d0', red: '#e84038', fibre: '#8e7484', core: '#a85862' }, mark(x, y, z, m) {
  const ax = abs(x), w = y - 0.04;
  if (m === 'picture') { if (ax < 0.1) return abs(sin(w * 26)) > 0.3 ? 'core' : 'fibre'; return abs(sin(atan2(w, ax) * 9 + 0.6)) > 0.72 ? 'fibre' : undefined; }
  if (z > 0.8 && y < -0.4 && (m === 'body' || m === 'rim' || m === 'flap')) { const d = min(line(x, y, -0.2, -0.64, 0.66, -0.66, 0.035), line(x, y, 0.6, -0.72, 0.62, -0.34, 0.035), disc(x - 0.5, y + 0.66, 0.16, 0.08)); if (d < 0.02 * sin(x * 30)) return 'red'; }
  if (m !== 'body') return;
  if (y < 0 && -y > ax && x > 0.1 && z > 0.7 && line(x, z, 0.5, 0.9, 0.42, 0.74, 0.035) < 0) return 'red';
  const p = ax > abs(y) ? y : x, e = 0.42 + 0.2 * (sin(p * 11) > 0 ? 1 : -0.4) * abs(sin(p * 11)) ** 0.5 + 0.08 * sin(p * 5 + 1);
  if (z < e) return 'pink';
} };

// Visca: a different picture under the glass each time.
const viscaDots = (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(w * 7), a = u * 6 + (i & 1) * 0.5; return hypot(a - floor(a) - 0.5, w * 7 - i - 0.5) < 0.24; };
const viscaheart = face({ red: '#ee4a34', white: '#f4ece4' }, (x, v, ax, m, a, y, z) => {
  const p = abs(x + 0.6), q = v - 0.24;
  if (m === 'lens') return min(hypot(p - 0.075, q - 0.05) - 0.085, max(p * 0.75 - q * 0.62 - 0.115, q - 0.05)) < 0 ? 'red' : undefined;
  if (m === 'hat' && hypot(x - 0.02, v - 0.86) < 0.15) return 'white';
  if (m === 'pack' && hypot(y - 0.12, z - 0.72) < 0.14) return 'white';
  if (m === 'coat' && viscaDots(x, y, z)) return 'white';
}, -9);
const viscawhat = face({ white: '#f2f2f6', dot: '#4a4a52' }, (x, v, ax, m) => {
  const p = x + 0.6, q = v - 0.24;
  if (m === 'lens') return min(stroke(p, q, [-0.1, 0.12, -0.05, 0.2, 0.05, 0.2, 0.1, 0.12, 0.07, 0.04, 0, -0.01, 0, -0.08], 0.034), hypot(p, q + 0.19) - 0.042) < 0 ? 'white' : undefined;
  if (m === 'muzzle') for (const [a, b] of [[0.2, 0.26], [0.29, 0.32], [0.2, 0.37]]) if (hypot(ax - a, v + b) < 0.028) return 'dot';
}, 0);
const viscalatte = face({ milk: '#f6f0e2' }, (x, v, ax, m) => {
  if (m !== 'lens') return;
  const p = abs(x + 0.6), q = v - 0.24, r = hypot(p, q + 0.04);
  if (min(hypot(p - 0.035, q - 0.19) - 0.045, max(p * 0.8 - (q - 0.19) * 0.6 - 0.065, q - 0.19)) < 0) return 'milk';
  if (r < 0.23 && q < 0.13 - 0.1 * p && p > 0.018 && abs(sin((q - p * 0.9) * 21)) > 0.42) return 'milk';
}, 0);
const viscaice = face({ snow: '#f4f8fc' }, (x, v, ax, m) => {
  if (m !== 'lens') return;
  const p = x + 0.6, q = v - 0.24, r = hypot(p, q), s = PI / 3, t = atan2(q, p), a = t - s * round(t / s), u = r * cos(a), w = r * abs(sin(a));
  return min(max(w - 0.028, u - 0.26), line(u, w, 0.13, 0, 0.21, 0.08, 0.02)) < 0 ? 'snow' : undefined;
}, 0);

/** Rocketeer: a shuttle floating behind the glass, nose to the lower right. */
const rocketeershuttle = face({ hull: '#f2f0ee', tile: '#26242a', far: '#a05048' }, (x, v, ax, m) => {
  if (m !== 'dome') return;
  const w = v - 0.12;
  if (line(x, w, 0.36, -0.13, 0.44, -0.17, 0.07) < 0) return 'tile';
  if (line(x, w, -0.28, 0.1, 0.34, -0.14, 0.125) < 0) return 'hull';
  if (poly(x, w, [-0.3, 0.12, -0.12, 0.5, -0.02, 0.44, 0.02, 0.1]) < 0) return 'hull';
  if (poly(x, w, [-0.12, 0.5, 0.0, 0.42, 0.18, 0.08, 0.0, 0.1]) < 0) return 'tile';
  if (line(x, w, -0.44, 0.04, -0.28, 0.02, 0.05) < 0) return 'tile';
  if (poly(x, w, [-0.3, -0.12, 0.08, -0.16, -0.24, -0.32]) < 0) return 'far';
});

/** Wolfy: the painted marks on the cheeks. */
const wolfybushido = face({ blue: '#4a7eb8', red: '#d86a5c' }, (x, v, ax, m) => {
  if (m !== 'skin') return;
  if (poly(x, v, [0.4, -0.2, 0.54, -0.12, 0.5, -0.28]) < 0) return 'blue';
  if (disc(x + 0.52, v + 0.1, 0.05, 0.07) < 0) return 'red';
});

const wolfyxmas = face({ red: '#e0483c' }, (x, v, ax, m) => (m === 'skin' && disc(ax - 0.44, v + 0.16, 0.06, 0.045) < 0 ? 'red' : undefined));

/** Deimos: orange and green patches on the hood. */
const deimoseva = face({ orange: '#f4a428', green: '#46d068' }, (x, v, ax, m) => {
  if (m !== 'hood') return;
  if (poly(ax, v, [0, 1.12, 0.2, 1.02, 0.08, 0.92, 0.05, 0.78, 0, 0.74]) < 0 || disc(x - 0.72, v - 0.2, 0.05, 0.1) < 0) return 'orange';
  if (disc(ax - 0.3, v - 0.78, 0.09, 0.05) < 0) return 'green';
});

/** Lil’Huey: a red nose, and the seams of the stitched one. */
const lilhueynose = face({ red: '#f0451c' }, (x, v, ax, m) => (m === 'body' && disc(x, v - 0.16, 0.12, 0.13) < 0 ? 'red' : undefined));

const lilhueystitch = face({ thread: '#1e1c1c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (abs(v - 0.58) < 0.022 || (abs(ax - 0.32) < 0.02 && v > -0.2)) return 'thread';
  const p = ax - 0.32 - 0.36 * round((ax - 0.32) / 0.36), q = v - 0.58;
  if (abs(abs(p) - abs(q)) < 0.028 && abs(p) < 0.09) return 'thread';
}, 0.05);

// The bat on the yellow shield.
const TECHBAT = [0, -0.09, 0.06, -0.03, 0.12, -0.05, 0.17, -0.08, 0.2, 0.0, 0.32, 0.09, 0.12, 0.08, 0.07, 0.04, 0.05, 0.1, 0, 0.06];
const techbat = face({ ink: '#1c1d22' }, (x, v, ax, m) => { if (m === 'shield' && poly(ax, (v - 0.74) * 0.9, TECHBAT) < 0.012) return 'ink'; });

// A small skull high on the helmet.
const techskull = face({ bone: '#eceef2', ink: '#262a32' }, (x, v, ax, m) => {
  if (m !== 'shield') return;
  if (disc(ax - 0.085, v - 0.76, 0.05, 0.055) < 0) return 'ink';
  if (min(disc(x, v - 0.79, 0.21, 0.16), rect(x, v - 0.63, 0.14, 0.07, 0.03)) < 0) return 'bone';
});

const techstripes = face({ silver: { c: '#c4c8d0', metal: true } }, (x, v, ax, m) => {
  if (m === 'shield' && ax < 0.32 - 0.09 * round((0.84 - v) / 0.17) && abs(v - 0.84 + 0.17 * round((0.84 - v) / 0.17)) < 0.045 && v > 0.42) return 'silver';
});

// What comes out of a robot that does barf after all.
const doylebarf = face({ tint: { c: '#8a8f5c', metal: true }, bile: '#5a6224' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const w = 0.03 * sin(x * 17) + 0.02 * sin(x * 31 + 2);
  if (min(disc(x + 0.02, v + 0.6 + w, 0.32, 0.18), rect(x, v + 0.46, 0.11, 0.12, 0.03), disc(x + 0.5, v + 0.42, 0.09, 0.09), disc(x - 0.46, v + 0.52, 0.08, 0.085), disc(x - 0.58, v + 0.4, 0.06, 0.06)) < 0) return 'bile';
  if (disc(x, v - 0.12, 0.74, 0.6) < 0.08 * noise(x * 6, v * 6, 1, 4)) return 'tint';
});

const doylegold = face({ gold: { c: '#e8a848', metal: true } }, (x, v, ax, m, a, b, z) => {
  if (noise(x * 13, v * 13, z * 13, 6) > 0.78 && disc(x - 0.4, v - 0.42, 0.42, 0.34) < 0) return 'gold';
});

// Marbled resin, poured in long folded bands.
const slumberswirl = (x, y, z) => { const [u, w] = flat(x, y, z); return sin(11 * (u * 0.8 + 0.6 * w) + 13 * noise(u * 1.6, w * 1.6, 1, 5) + 2.4 * noise(u * 4, w * 4, 2, 9)); };
const slumbermarblepink = { paints: { ink: '#3a2c3c', pale: '#f8c8e0' }, mark(x, y, z, m) { if (m === 'coffin') return; const s = slumberswirl(x, y, z); return s > 0.62 ? 'ink' : s < -0.72 ? 'pale' : undefined; } };
const slumbermarbleblack = { paints: { pink: '#f07cb8', pale: '#d8c0d4' }, mark(x, y, z, m) { if (m === 'coffin') return; const s = slumberswirl(x, y, z); return s > 0.68 ? 'pink' : s < -0.9 ? 'pale' : undefined; } };
const slumberdots = speck(['ember', 'ember', 'teal', 'blue'], 9, 0.22, 4);
const slumberspeckle = { paints: { ember: '#e0502c', teal: '#2c8c84', blue: '#3c5ca4' }, mark(x, y, z, m) { return m === 'top' ? slumberdots(x, y, z) : undefined; } };

// Two stars painted over one eye.
const decapstar = (p, q, r) => { const a = atan2(q, p); return hypot(p, q) - r * (0.68 + 0.32 * cos(5 * a)); };
const decapstars = { paints: { star: '#fbfcff', edge: '#4c6c94', lock: { c: '#7c3448', metal: true } }, mark(x, y, z, m) {
  if (z < 0.85 || x > 0.15 || m === 'hair' || m === 'bun') return;
  const d = min(decapstar(x + 0.32, y - 0.42, 0.23), decapstar(x + 0.24, y - 0.16, 0.18));
  if (d < 0.04) return d < 0 ? 'star' : 'edge';
  // Locks of hair that have come loose on this side.
  if (m === 'band' && x < -0.42 && sin(x * 20 + 3 * sin(y * 4)) > -0.1) return 'lock';
} };
const decapjoker = { paints: { ink: '#1e2024', white: '#eceef0' }, mark(x, y, z, m) { if (m === 'face' && disc(x + 0.32, y + 0.22, 0.055) < 0) return 'ink'; if (m === 'braid' && abs((y * 3.2 + 20) % 1 - 0.5) < 0.18) return 'white'; } };

// Black pads on the white paw.
const meowmono = face({ ink: '#26262a' }, (x, v, ax, m) => { if (m === 'face' && x < -0.74 && v > 0.12 && v < 0.56) return 'ink'; });

// A calavera's cheeks and brows, and a heart on the apron.
const meowcalaca = face({ orange: '#f0683c', yellow: '#f4bc30', red: '#dc3448' }, (x, v, ax, m) => {
  if (m === 'face' && disc(ax - 0.61, v - 0.42, 0.06, 0.1) < 0) return 'orange';
  if ((m === 'face' || m === 'body') && disc((ax - 0.2) * 0.94 + (v - 0.76) * 0.34, (v - 0.76) * 0.94 - (ax - 0.2) * 0.34, 0.12, 0.045) < 0) return 'yellow';
  if (m === 'bib' && x > -0.25 && x < 0.25 && min(disc(abs(x + 0.02) - 0.05, v + 0.4, 0.06, 0.055), poly(abs(x + 0.02), v, [0, -0.42, 0.105, -0.42, 0, -0.55])) < 0) return 'red';
});

// --- Psycho Keycaps: Caspin: x across the face tile, p up it
const caspinSpots = [[-0.42, 0.52], [-0.3, 0.38], [-0.48, 0.3], [0.44, 0.58], [0.38, 0.44], [0.55, 0.36], [-0.34, -0.06], [-0.46, -0.22], [-0.12, -0.02], [0.14, -0.06], [0.36, 0.0], [-0.06, -0.24], [0.2, -0.26], [0.48, -0.12], [-0.02, -0.46], [0.24, -0.42]];
const caspinface = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'face' || m === 'body' ? draw(x, y * 0.976 + (z - 1.1) * 0.216, abs(x), m, y, z) : undefined; } });
const caspinjason = caspinface({ red: '#d8201c', ink: '#1b191d' }, (x, p, ax, m) => {
  if (m !== 'face') return;
  if (min(line(x, p, -0.22, -0.2, -0.38, -0.54, 0.05), line(x, p, 0.26, -0.2, 0.48, -0.5, 0.05), rect(x, p - 0.72, 0.4, 0.07)) < 0) return 'red';
  for (const [a, b] of caspinSpots) if (hypot(x - a, p - b) < 0.045) return 'ink';
});
const caspinsamurai = caspinface({ gold: '#d0b830', white: '#f2f0ec', ink: '#3c3438' }, (x, p, ax, m, y, z) => {
  if (m === 'body') return z > 0.2 && hypot(((y + 3) % 0.44) - 0.22, ((z + 0.04) % 0.4) - 0.2) < 0.05 && ax > 0.7 ? 'gold' : undefined;
  if (min(line(ax, p, 0.26, 0.62, 0.42, 0.5, 0.045), disc(ax - 0.5, p + 0.2, 0.085)) < 0) return 'gold';
  if (stroke(ax, p, [0, -0.36, 0.13, -0.32, 0.22, -0.18], 0.045) < 0) return 'white';
  if (disc(x, p + 0.04, 0.09) < 0 || (abs(p + 0.62) < 0.05 && ((x + 3) % 0.18) < 0.11 && ax < 0.5)) return 'ink';
});
const caspingold = caspinface({ white: '#eef0f0' }, (x, p, ax, m, y, z) => {
  if (m === 'body') {
    if (y > -0.7) return;
    const r = hypot(x * 0.8, z - 0.08);
    return z > 0.1 && (abs(r - 0.3) < 0.045 || abs(r - 0.54) < 0.04 || (z > 0.6 && hypot(((x + 3.1) % 0.36) - 0.18, z - 0.76 + 0.25 * x * x) < 0.05)) ? 'white' : undefined;
  }
  const u = (ax - 0.36) * 0.95 + (p + 0.15) * 0.3, w = (p + 0.15) * 0.95 - (ax - 0.36) * 0.3;
  if (min(disc(x, p + 0.25, 0.135), disc(u, w, 0.16, 0.065)) < 0) return 'white';
  for (let i = -2; i < 3; i++) if (hypot(x - 0.22 * i, p + 0.6 - 0.03 * i * i) < 0.055) return 'white';
});

const pinbotfangs50 = face({ tooth: '#dfe9ee' }, (x, v, ax, m) => {
  if (m !== 'jaw') return;
  if (min(poly(ax, v, [0.3, -0.08, 0.58, -0.05, 0.5, -0.42]), rect(ax - 0.085, v + 0.15, 0.055, 0.065, 0.02), rect(ax - 0.23, v + 0.13, 0.05, 0.06, 0.02)) < 0) return 'tooth';
});

const stilettorasta = { paints: { green: '#1ca044', yellow: '#f0dc6c' }, mark: (x, y, z, m) => (m !== 'top' ? undefined : y > 0.28 ? 'green' : y > -0.14 ? 'yellow' : undefined) };

const clarenceberry = { paints: { blue: '#4c84dc', wine: '#54183c', lilac: '#8c68b4' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), a = noise(x * 5, y * 5, z * 5, 3), b = noise(x * 9, y * 9, z * 9, 8);
  if (hypot(x - 0.72, v + 0.44, (n - 0.2) * 0.4) < 0.1 + 0.12 * b) return 'blue';
  if (m === 'tooth') return a * 0.6 + b * 0.4 > 0.56 ? 'blue' : a < 0.36 ? 'lilac' : undefined;
  if (m === 'socket' || m === 'nose' || m === 'chin') return;
  if (a * 0.5 + b * 0.5 > 0.64) return 'blue';
  if (a < 0.34) return 'wine';
  if (b > 0.62) return 'lilac';
} };

const noseknowsrust = { paints: { rust: '#b88a2c', moss: '#4c8c4c' }, mark(x, y, z, m) {
  const v = V(y, z), a = noise(x * 4, v * 9, 1, 6);
  if (v < -0.62 && a > 0.6) return a > 0.7 ? 'rust' : 'moss';
  if (x > 0.5 && a * 0.6 + noise(x * 5, y * 5, z * 5, 2) * 0.4 > 0.62) return 'moss';
} };

// --- Aero Keys: MechaShark: the teeth have bled into the gums
const mechasharkGums = [[0.2, 0.58, 1.68], [0.5, 0.5, 1.5], [0.6, 0.38, 1.26], [0.65, 0.2, 1.02], [0.18, -0.8, 1.4], [0.48, -0.76, 1.36], [0.62, -0.62, 1.18], [0.67, -0.46, 1.0]];
const mechasharkghoul = { paints: { stain: '#6858b0' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.8) return;
  for (const [a, b, c] of mechasharkGums) if (hypot(abs(x) - a, y - b, z - c) < 0.13 + 0.09 * noise(x * 9, y * 9, z * 9, 5)) return 'stain';
} };

// --- Atelier Axiom: RK-01: a net of rounded cells of very different sizes, drawn on each side of the key on its own
const rk01cells = (x, y, z, k) => {
  const top = z > 0.97, side = abs(x) > abs(y), s = top ? 0 : side ? (x > 0 ? 7 : 13) : (y > 0 ? 19 : 0), u = (top ? x : side ? y : x) * k, w = (top ? y + 4 : z * 1.1 + 9 + s) * k, i = floor(u), j = floor(w);
  let a = 9, b = 9, id = 0;
  for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) {
    const e = i + p, f = j + q, h = noise(e * 5.7 + s, f * 3.9, 1, 21), g = noise(e * 3.1, f * 7.3 + s, 2, 22), t = noise(e * 2.3 + s, f * 4.7, 3, 23), c = cos(t * 6), r = sin(t * 6);
    const P = u - e - h, Q = w - f - g, d = hypot(P * c + Q * r, (Q * c - P * r) * 1.5) - 0.5 * t;
    if (d < a) { b = a; a = d; id = h; } else if (d < b) b = d;
  }
  return [b - a, id, a];
};
const rk01blanc = { paints: { window: { c: '#bab4a8', clear: 0.3 }, deep: { c: '#8a847a', clear: 0.35 } }, mark(x, y, z) {
  const [e, id, a] = rk01cells(x, y, z, 2.9);
  if (e < 0.19 || a > 0.36 || z < 0.07) return;
  return z < 0.97 && id > 0.56 ? 'deep' : 'window';
} };
const rk01noir = { paints: { stone: { c: '#80808e', clear: 0.2 }, rim: { c: '#a4a0b8', clear: 0.2 }, haze: { c: '#5c3c9c', clear: 0.3 }, ink: { c: '#201638', clear: 0.3 } }, mark(x, y, z, m) {
  if (m === 'top') return;
  const [e, id, a] = rk01cells(x, y, z, 2.6);
  if (z < 0.08) return 'haze';
  if (e > 0.18 && a < 0.32 && z < 0.66) return e < 0.3 && x > y ? 'rim' : 'stone';
  return noise(x * 4, y * 4, z * 4, 9) + 0.4 * (z - 0.5) > 0.52 ? 'haze' : 'ink';
} };

// --- B.o.B Handcraft: Rudolph: foil snowflakes laid over the face and the nose
const rudolphFlakes = [[-0.44, 0.56, 0.26], [0.0, 0.62, 0.25], [-0.46, 0.06, 0.25], [0.44, 0.52, 0.22], [0.0, -0.08, 0.22], [0.3, 0.12, 0.23], [0.72, 0.2, 0.18]];
const rudolphsnow = { paints: { flake: { c: '#f4dce0', flake: '#ffffff', density: 0.4 }, silver: { c: '#dfe8e6', flake: '#ffffff', density: 0.4 } }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), snow = (a, b, r) => { const p = x - a, q = v - b, t = atan2(q, p) + a * 3, h = hypot(p, q); return h < r * (0.76 + 0.24 * cos(6 * t)) || h < r * 0.56; };
  if (n < 0) return;
  if (m === 'nose') return snow(0, -0.52, 0.26) ? 'silver' : undefined;
  if (m === 'antler' || m === 'pom' || m === 'base' || m === 'scarf') return;
  for (const [a, b, r] of rudolphFlakes) if (snow(a, b, r)) return r < 0.24 ? 'silver' : 'flake';
} };

// Tiny Little Monster: lenses half full of blue, clear above the waterline.
const tinymonsterlens = { paints: { air: '#c4d4e0' }, mark(x, y, z, m) { return m === 'eye' && y * 0.87 + (z - 0.6) * 0.49 > 0.13 + 0.2 * x ? 'air' : undefined; } };
// Guardian of the East, Fury: red brush strokes that follow the creases of the cheeks and run up to the temples.
const guardianfury = face({ red: '#c43c34' }, (x, w, ax, m) => {
  const v = w < 0.08 ? (w - 0.08) * 0.86 : w - 0.08; if (m !== 'body' || v > 0.3 || v < -0.32) return;
  for (let i = 0; i < 3; i++) if (stroke(ax, v, [0.24, -0.16 + i * 0.07, 0.56, -0.1 + i * 0.09, 0.9, 0.0 + i * 0.12], 0.018) < 0) return 'red';
});
// Beee: big dark eyes with two spots of light, or white ones under heavy brows with a pale belly.
const beeeV = (y, z) => y * 0.9 + (z - 0.6) * 0.435;
const beeeeva = { paints: { spark: '#c8f0a8' }, mark(x, y, z, m) { if (m !== 'eye') return; const v = beeeV(y, z), s = x < 0 ? -1 : 1, p = x - 0.48 * s; return min(disc(p + 0.06 * s, v - 0.22, 0.068), disc(p - 0.09 * s, v - 0.08, 0.075)) < 0 ? 'spark' : undefined; } };
const beeeangry = { paints: { ink: '#2c2a30', milk: '#e8eaee' }, mark(x, y, z, m) {
  const v = beeeV(y, z), ax = abs(x);
  if (m === 'eye') return hypot(ax - 0.47, v - 0.13) < 0.08 ? 'ink' : undefined;
  if (m !== 'body') return;
  if (y < 0.5 && z > 0.8 && rect(ax - 0.48, v - 0.45, 0.23, 0.065, 0.03) < 0) return 'ink';
  if (y < 0 && disc(x, v + 0.86, 0.64, 0.44) < 0) return 'milk';
} };
// S'morie: toasted along one side, brownest at the back, with a blush for the one with rosy cheeks.
const smorieToast = (x, y, z) => { const t = 0.75 * x + 0.35 * y + 0.4 * (noise(x * 30, y * 30, z * 30, 3) - 0.5); return t > 0.86 ? 'brown' : t > 0.66 ? 'gold' : t > 0.48 ? 'cream' : undefined; };
const smorietoast = { paints: { cream: '#f0dcb8', gold: '#dcb884', brown: '#b88848' }, mark(x, y, z, m) { return m === 'body' ? smorieToast(x, y, z) : undefined; } };
const smorieblush = { paints: { cream: '#ecdcb4', gold: '#d8bc84', brown: '#b48c50', rose: '#f4c4c8' }, mark(x, y, z, m) { if (m !== 'body') return; if (hypot(abs(x - 0.03) - 0.48, y + 0.42) + 0.16 * (noise(x * 30, y * 30, z * 30, 5) - 0.5) < 0.18) return 'rose'; return smorieToast(x, y, z); } };
// Jack: a striped football shirt, or a red helmet with white spots and fluffy white hems.
const jackV = (y, z) => V(y, z) - 0.05;
const jackmono = { paints: { ink: '#3c3c42' }, mark(x, y, z, m) { return m === 'shirt' && abs(((abs(x) + 0.12) % 0.48) - 0.36) < 0.12 ? 'ink' : undefined; } };
const JACK_SPOTS = [[-0.74, 0.62, 0.06], [-0.6, 0.72, 0.035], [-0.66, 0.46, 0.04], [-0.36, 0.86, 0.065], [-0.52, 0.52, 0.05], [-0.06, 0.92, 0.04], [0.02, 0.72, 0.06], [0.3, 0.92, 0.075], [0.56, 0.9, 0.05], [0.58, 0.68, 0.07], [0.74, 0.8, 0.045], [0.78, 0.6, 0.05], [0.62, 0.5, 0.045], [-0.84, 0.86, 0.05], [0.88, 0.92, 0.05]];
const jackxma = { paints: { snow: '#f6f4f4', spot: '#f8f4f4' }, mark(x, y, z, m) {
  const v = jackV(y, z), n = N(y, z), ax = abs(x);
  if (m === 'body') {
    const hem = 0.36 - 0.26 * min(1, max(0, (ax - 0.72) / 0.23)) * min(1, max(0, (0.5 - n) / 0.3));
    if (v < hem + 0.1 + 0.02 * abs(sin((ax > 0.98 ? n : x) * 22))) return 'snow';
    if (n > 0.1) for (const [a, b, r] of JACK_SPOTS) if (hypot(x - a, v - b) < r) return 'spot';
  }
  if (m === 'shirt' && v < -0.44 + 0.02 * abs(sin(x * 22))) return 'snow';
} };
// Panda: a white snout, brows and whiskers on the red one; dark patches and pink cheeks on the raccoon; both have a ringed tail.
const pandaV = (y, z) => y * cos(0.86) + (z - 0.6) * sin(0.86);
const pandaRing = (z) => (z > 0.84 && z < 1.0) || (z > 1.2 && z < 1.46);
const pandared = { paints: { milk: '#ece8ea', ink: '#3a2c2c', nose: '#b45434', ring: '#8c3c22' }, mark(x, y, z, m) {
  if (m === 'tail') return pandaRing(z) ? 'ring' : undefined;
  const v = pandaV(y, z), ax = abs(x);
  if (m !== 'body' || (z - 0.6) * cos(0.86) - y * sin(0.86) < 0.2 || v < -0.2) return;
  if (hypot(x, v - 0.27) < 0.055) return 'nose';
  if (disc(x, v - 0.22, 0.27, 0.27) < 0) return 'milk';
  const r = hypot(ax - 0.42, v - 0.44);
  if (r < 0.1) return 'ink';
  if (r < 0.135) return 'milk';
  if (min(line(ax, v, 0.3, 0.68, 0.46, 0.68, 0.05), line(ax, v, 0.44, 0.17, 0.62, 0.21, 0.06)) < 0) return 'milk';
} };
const pandatrash = { paints: { milk: '#e6e6ea', ink: '#34343c', patch: '#3a3a42', pink: '#f0988c' }, mark(x, y, z, m) {
  if (m === 'tail') return z > 0.8 && z < 1.46 ? 'patch' : undefined;
  const v = pandaV(y, z), ax = abs(x);
  if (m !== 'body' || (z - 0.6) * cos(0.86) - y * sin(0.86) < 0.2 || v < -0.2) return;
  if (hypot(x, v - 0.25) < 0.06) return 'ink';
  const r = hypot(ax - 0.42, v - 0.42);
  if (r < 0.1) return 'ink';
  if (r < 0.135) return 'milk';
  if (hypot(ax - 0.6, v - 0.2) < 0.1) return 'pink';
  if (line(ax, v, 0.28, 0.66, 0.5, 0.68, 0.05) < 0) return 'milk';
  const p = (ax - 0.46) * 0.9 + (v - 0.36) * 0.4, q = (v - 0.36) * 0.9 - (ax - 0.46) * 0.4;
  if (disc(p, q, 0.18, 0.27) < 0) return 'patch';
} };

export const ART29 = {
  gargleglow, tanukilights, lonelybone, lonelyivory, lonelymoss, lonelygold, cozyred, cozyblue, cozygold, growlerblood, eldritchlove,
  bassfaceblood, cruxgym, cruxvector, cruxlamp, cruxboulder, shinobuhair, shinobutictok, shinobustar, shinobuferrum, jeritictok,
  jeristar, jeriferrum, toprehoneydew, topremurasaka, toprerwb, toprehorus, zoomahplume, mjolnerverdigris, bubbawitch, bubbapoison,
  bubbaslit, bubbacandy, titopride, titocloud, blankpickaxe, blanksword, blankstars, ezioankh, eziocircle, capitalcrimson,
  capitaltwilight, capitalveil, capitalskull, capitalswirl, horospots, horomask, petalsmarble, endsimgilt, endsimpatina, valkyrieone,
  valkyriekevin, valkyrieblot, valkyriedrip, oceaneyes, sunnyboy, starchild, watcherbloodied, teefies, kittersrings, kittersheart,
  kittersstar, keymo, keymoflip, livlean, livcyan, livgreen, osedaxspots, osedaxcross, osedaxcarbon, osedaxcandy, tobornoface,
  toborsquare, tobortri, toborcircle, squiddywhite, squiddygarden, squiddyteal, squiddylei, letterhearts, letterhorns, letterfin,
  medusadiamond, medusageiko, crushcut, maxmoon, maxdango, biinetotoro, babyghostdimple, babyghoststripes, babyghostspecks,
  babyghostdrips, geoblankhex, geoblankwild, nftgold, nftproto, vormagears, dualityfries, dualitymictlan, dualitysimp, viscaheart,
  viscawhat, viscalatte, viscaice, rocketeershuttle, wolfybushido, wolfyxmas, deimoseva, lilhueynose, lilhueystitch, techbat,
  techskull, techstripes, doylebarf, doylegold, slumbermarblepink, slumbermarbleblack, slumberspeckle, decapstars, decapjoker,
  meowmono, meowcalaca, caspinjason, caspinsamurai, caspingold, pinbotfangs50, stilettorasta, clarenceberry, noseknowsrust,
  mechasharkghoul, rk01blanc, rk01noir, rudolphsnow, tinymonsterlens, guardianfury, beeeeva, beeeangry, smorietoast, smorieblush,
  jackmono, jackxma, pandared, pandatrash,
};
