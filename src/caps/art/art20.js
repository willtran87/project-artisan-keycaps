// Painted artwork for the sculpts in models38.js and models39.js. Same format as art.js,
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

// Dwarf's Bakery: what is inside the clear key. top(x, y) draws the top face, side(a, z, right) a wall: a runs along it, z up it.
const bakeryWave = (a, k, seed) => 0.05 * (noise(a * k, seed, 3, seed) - 0.5) * 2;
const bakery = (paints, top, side) => ({ paints: { rim: { c: '#d9d6cc', clear: 0.5 }, ...paints }, mark(x, y, z) {
  const w = 1 - 0.26 * z, right = abs(x) > abs(y - 0.03);
  if (z > 1.055) return top(x, y - 0.04);
  return side((right ? y * (x > 0 ? 1 : -1) + 5 : x * (y < 0 ? 1 : -1)) / w, z, right && x > 0);
} });
const bakeryHoles = (u, w, list) => { let d = 9; for (const [a, b, r] of list) d = min(d, disc(u - a, w - b, r, r * 0.88)); return d; };
const bakeryBits = (u, w, list) => { for (const [a, b, t, name, l = 0.05] of list) if (line(u, w, a - l * cos(t), b - l * sin(t), a + l * cos(t), b + l * sin(t), 0.032) < 0) return name; };

const bakeryCheeseTop = [[-0.18, 0.28, 0.13], [0.09, 0.3, 0.05], [-0.34, -0.06, 0.055], [0.07, 0.02, 0.06], [0.45, -0.04, 0.1], [-0.2, -0.42, 0.13], [0.12, -0.24, 0.045], [0.4, 0.42, 0.06]];
const bakeryCheeseSide = [[-0.62, 0.78, 0.11], [0.02, 0.86, 0.11], [-0.12, 0.5, 0.06], [0.06, 0.36, 0.12], [0.6, 0.6, 0.13], [-0.55, 0.28, 0.12], [0.45, 0.16, 0.08], [4.3, 0.3, 0.12], [4.62, 0.62, 0.15], [4.98, 0.85, 0.14], [5.22, 0.36, 0.09], [5.5, 0.62, 0.13], [5.72, 0.24, 0.1]];
const bakerycheese = bakery({ cheese: { c: ['#e8860e', '#f2a010', '#fbb70e', '#ffc414'], mix: 'fade', axis: 'z', clear: 0.35 }, hole: { c: '#cc5416', clear: 0.35 }, lip: { c: '#e87c1c', clear: 0.35 } },
  (x, y) => { if (y > 0.57 + 0.04 * sin(x * 16)) return 'rim'; const d = bakeryHoles(x, y, bakeryCheeseTop); return d > 0 ? 'cheese' : bakeryHoles(x - 0.03, y + 0.03, bakeryCheeseTop) < 0 ? 'hole' : 'lip'; },
  (a, z) => { const d = bakeryHoles(a, z, bakeryCheeseSide); return d > 0 ? 'cheese' : bakeryHoles(a - 0.03, z + 0.03, bakeryCheeseSide) < 0 ? 'hole' : 'lip'; });

const bakerysandwich = bakery({ toast: '#ffd21c', shine: '#ffe562', crust: { c: '#d08418', clear: 0.35 }, dark: '#8a4a10', cheese: { c: '#ffb80c', clear: 0.35 }, patty: { c: '#743c1c', clear: 0.35 }, tomato: { c: '#c8261a', clear: 0.35 }, leaf: { c: '#3cae34', clear: 0.35 }, leaf0: { c: '#17742a', clear: 0.35 }, bun: { c: ['#c46a1c', '#e09034', '#eaa648'], mix: 'fade', axis: 'z', clear: 0.35 } },
  (x, y) => {
    // A slice of toast with a waist, standing clear of the cheese under it.
    const d = min(rect(x + 0.03, y - 0.2, 0.55, 0.3, 0.17), rect(x + 0.02, y + 0.16, 0.5, 0.38, 0.12));
    if (d < -0.075) return abs(x + 0.02 + 0.3 * y) < 0.13 ? 'shine' : 'toast';
    if (d < 0) return 'crust';
    if (d < 0.05 && y < 0.3) return 'dark';
    return y > 0.45 || x < -0.62 ? 'rim' : 'cheese';
  },
  (a, z) => {
    const f = z + bakeryWave(a, 4, 3);
    if (f > 0.96) return 'crust'; if (f > 0.76) return disc((a * 2.3 + 9) % 1 - 0.5, f - 0.86, 0.2, 0.05) < 0 ? 'crust' : 'cheese';
    if (f > 0.61) return 'patty'; if (f > 0.5) return 'tomato';
    const l = 0.34 + 0.055 * sin(a * 15) + bakeryWave(a, 7, 9); return z > l ? (z < l + 0.05 || sin(a * 15 + 0.6) > 0.7 ? 'leaf0' : 'leaf') : 'bun';
  });

const bakeryCake = [[-0.42, 0.4, 0.4, 'lemon'], [-0.2, 0.44, 1.2, 'berry'], [0.16, 0.38, -0.6, 'berry'], [0.4, 0.3, 0.2, 'lemon'], [0.36, -0.02, 0.8, 'berry'], [-0.42, -0.24, 0.6, 'berry'], [-0.3, -0.42, 1.9, 'lemon'], [0.02, -0.2, 0.1, 'lemon'], [0.44, -0.3, 1.5, 'lemon'], [0.26, 0.16, 0.5, 'lime'], [0.3, -0.48, 0.5, 'lemon'], [-0.44, 0.18, 1.4, 'lemon']];
const bakerycupcake = bakery({ cocoa: { c: '#5a2812', clear: 0.35 }, glaze: '#a8501c', glow: '#c8701e', cherry: '#d8201c', stone: '#4c0c0c', lemon: '#ffc41c', berry: '#f02c1c', lime: '#b4d43c', pink: { c: '#f4b4a8', clear: 0.35 }, cream: { c: '#fdeee0', clear: 0.35 }, cake: { c: '#e0a03c', clear: 0.35 }, crumb: { c: '#a45c1c', clear: 0.35 }, paper: { c: '#f1e6c4', clear: 0.35 }, pleat: { c: '#cbb888', clear: 0.35 } },
  (x, y) => {
    const d = rect(x, y + 0.02, 0.6, 0.57, 0.14) + 0.022 * sin(x * 24) + 0.022 * sin(y * 25);
    if (d > 0) return y < -0.5 || d < 0.05 ? (d < 0.05 ? 'pink' : 'cocoa') : 'rim';
    if (d > -0.075) return 'cocoa';
    for (const [a, b, r] of [[-0.29, 0.03, 0.14], [-0.06, 0.26, 0.13], [0.15, 0.04, 0.11]]) { const e = hypot(x - a, y - b) - r; if (e < 0) return e < -r * 0.62 ? 'stone' : e < -r * 0.42 ? 'glow' : 'cherry'; }
    if (disc(x + 0.08, y + 0.44, 0.08, 0.1) < 0) return 'lime';
    if (min(rect(x - 0.18, y + 0.3, 0.09, 0.035), rect(x - 0.18, y + 0.3, 0.035, 0.09)) < 0) return 'berry';
    return bakeryBits(x, y, bakeryCake) ?? (d < -0.2 && noise(x * 4, y * 4, 1, 5) > 0.42 ? 'glow' : 'glaze');
  },
  (a, z) => {
    const f = z + 0.025 * sin(a * 21) + bakeryWave(a, 5, 4);
    if (f > 0.93) return 'cocoa'; if (f > 0.86) return 'pink'; if (f > 0.8) return 'cream';
    if (z > 0.5 + 0.015 * sin(a * 9)) return noise(a * 9, z * 11, 1, 6) > 0.66 ? 'crumb' : 'cake';
    return z < 0.12 + 0.3 * abs(((a * 2.4 + 20) % 1) - 0.5) * 2 && z > 0.05 ? 'pleat' : 'paper';
  });

const bakerySugar = [[0.1, 0.24, 1.9, 'milk'], [0.26, 0.24, 1.2, 'sky'], [0.34, 0.42, 0.2, 'red'], [0.46, 0.2, 0.9, 'lemon'], [0.12, -0.24, 0.4, 'red'], [0.26, -0.08, 2.2, 'green'], [0.48, -0.16, 2.2, 'green'], [0.06, -0.42, 0.3, 'sky'], [0.36, -0.36, 2.5, 'sky'], [-0.24, -0.3, 1.2, 'sky'], [-0.36, 0.02, 1.1, 'red'], [-0.3, 0.24, 0.4, 'sky'], [0.24, -0.5, 0.2, 'milk']];
const bakerywaffle = bakery({ waffle: { c: '#e09a38', clear: 0.35 }, edge: { c: '#f2ba58', clear: 0.35 }, pit: '#7e2a12', pit2: '#b4541c', choc: '#4e3022', choc2: '#7a5038', butter: '#fae4a8', milk: '#f6f0e6', sky: '#5cbcec', red: '#e02a24', lemon: '#f4d02c', green: '#1c8a4c', bake: { c: '#cf7c26', clear: 0.35 }, crack: { c: '#7c3410', clear: 0.35 } },
  (x, y) => {
    if (x < -0.64 || y > 0.6) return 'rim';
    const s = bakeryBits(x, y, bakerySugar); if (s) return s;
    const c = min(disc(x - 0.34, y - 0.34, 0.34, 0.3), disc(x - 0.08, y - 0.36, 0.17, 0.14), disc(x - 0.5, y - 0.04, 0.22, 0.2), disc(x - 0.2, y - 0.06, 0.16, 0.15)) + 0.02 * sin(x * 22 + y * 13);
    if (c < 0) return c < -0.08 && noise(x * 5, y * 5, 1, 3) > 0.6 ? 'choc2' : 'choc';
    if (rect((x + 0.03) * 0.9 + (y + 0.02) * 0.4, (y + 0.02) * 0.9 - (x + 0.03) * 0.4, 0.12, 0.12, 0.03) < 0) return 'butter';
    const p = ((x + 2) / 0.205) % 1, q = ((y + 2.06) / 0.205) % 1;
    return p > 0.26 && q > 0.26 ? (p > 0.8 || q < 0.46 ? 'pit2' : 'pit') : p < 0.1 || q > 0.92 ? 'edge' : 'waffle';
  },
  (a, z, right) => {
    if (right && z > 1.0 - 0.34 * smoothBump(a - 5.1, 0.34) - 0.02 * sin(a * 30)) return 'choc';
    const f = (z + 0.7 * bakeryWave(a, 2.6, 7) + 0.3 * bakeryWave(a, 9, 2)) / 0.235, k = f - floor(f);
    return k < 0.17 ? 'crack' : k > 0.72 ? 'edge' : (floor(f) & 1) ? 'waffle' : 'bake';
  });
function smoothBump(a, w) { const t = max(0, 1 - (a / w) ** 2); return t * t * (3 - 2 * t); }

// The hot dog lies across the top and a little way down the front, so it is drawn on one sheet.
const bakeryhotdog = { paints: { bun: { c: ['#c8681c', '#dc822c', '#e8983c'], mix: 'fade', axis: 'z', clear: 0.35 }, seed: '#f6dc9c', dog: '#c81e18', dog0: '#86100f', dog2: '#ec4a34', mustard: '#ffb224', leaf: { c: '#4cb83c', clear: 0.35 }, leaf2: '#8cdc64', leaf0: { c: '#14682a', clear: 0.35 } }, mark(x, y, z) {
  const w = z > 1.05 ? y - 0.04 : y < 0 && abs(y) > abs(x) ? -0.7 - (1.08 - z) : undefined;
  if (w !== undefined) {
    const s = x * 0.955 + w * 0.2955, t = w * 0.955 - x * 0.2955, c = -0.06 - 0.09 * t, d = line(s, t, -0.11, 0.42, -0.01, -0.66, 0.25);
    if (d < 0) { if (t < 0.58 && t > -0.68 && abs(s - c - 0.13 * sin(t * 21)) < 0.075 - 0.035 * abs(cos(t * 21)) + 0.03) return 'mustard'; return d > -0.055 || s - c > 0.17 ? 'dog0' : s - c < -0.06 && s - c > -0.15 ? 'dog2' : 'dog'; }
    const e = d - 0.2 - 0.05 * sin(t * 13 + (s > c ? 2 : 0)) + 0.1 * smoothBump(t - 0.7, 0.3);
    if (e < 0 && t < 0.62) return e > -0.035 || d < 0.025 ? 'leaf0' : sin(t * 27 + (s - c) * 9) > 0.1 ? 'leaf2' : 'leaf';
    if (t > 0.72) return 'rim';
  }
  const [p, q] = flat(x, y, z), i = floor(p * 6), j = floor(q * 6), f = noise(i * 5.7, j * 3.9, 1, 7), g = noise(i * 3.1, j * 7.3, 2, 7);
  return z > 0.55 && g > 0.5 && disc(p * 6 - i - 0.3 - 0.4 * f, q * 6 - j - 0.3 - 0.4 * g, 0.2, 0.3) < 0 ? 'seed' : 'bun';
} };
bakeryhotdog.paints.rim = { c: '#d9d6cc', clear: 0.5 };

// McWhale: the number stencilled on the left plate of the tray.
const mcwhaleDigits = { 2: [0, 0.8, 0.5, 1, 1, 0.6, 0, -1, 1, -1], 3: [0, 1, 1, 0.9, 0.4, 0.1, 1, -0.4, 0.5, -1, 0, -0.9], 4: [0.8, -1, 0.8, 1, 0, -0.4, 1.1, -0.4], 5: [1, 1, 0, 1, 0, 0.1, 0.9, 0, 0.9, -0.9, 0, -1], 6: [0.9, 1, 0.1, 0.4, 0, -0.9, 1, -0.9, 1, 0, 0, -0.1], 7: [0, 1, 1, 1, 0.4, -1], 8: [0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, -1, 1, -1, 1, 0], 9: [1, 0.1, 0, 0.1, 0, 1, 1, 1, 1, 0, 0.3, -1] };
const mcwhalePlate = (number, ink = '#26262c') => ({ paints: { ink }, mark(x, y, z, m) { if (m !== 'plate' || y > -0.9 || x > -0.36) return; for (let i = 0; i < 2; i++) if (stroke((x + 0.86 - 0.25 * i) / 0.16, (z - 0.32) / 0.15, mcwhaleDigits[number[i]], 0.2) < 0) return 'ink'; } });
const mcwhale46 = mcwhalePlate('46'), mcwhale86 = mcwhalePlate('86'), mcwhale97 = mcwhalePlate('97'), mcwhale53 = mcwhalePlate('53'), mcwhale48 = mcwhalePlate('48'), mcwhale98 = mcwhalePlate('98'), mcwhale92 = mcwhalePlate('92'), mcwhale93 = mcwhalePlate('93');

// Keycasaurus: the baby dinosaurs under the glass. Each is a list of rounded limbs [x, up, height, radius, x, up, height, radius, paint];
// the nearest one shows, lit from the upper left in three tones (paint0 dark, paint1, paint2 light).
const saurusTones = (name, ...c) => Object.fromEntries(c.map((h, i) => [name + i, h]));
const saurusRelief = (u, w, limbs) => {
  let top = -9, name = 'void', p = 0, q = 0, k = 1;
  for (const [a, b, h, r, c, d, g, s, m] of limbs) {
    const i = c - a, j = d - b, l = i * i + j * j, t = l ? min(1, max(0, ((u - a) * i + (w - b) * j) / l)) : 0, R = r + (s - r) * t, e = u - a - i * t, f = w - b - j * t, o = R * R - e * e - f * f;
    if (o > 0 && h + (g - h) * t + Math.sqrt(o) > top) { top = h + (g - h) * t + Math.sqrt(o); name = m; p = e / R; q = f / R; k = Math.sqrt(o) / R; }
  }
  if (name === 'void') return name;
  const lit = k < 0.32 ? 0 : 0.62 * k - 0.4 * p + 0.62 * q + 0.5 * (noise(u * 9, w * 9, 1, 4) - 0.5);
  return name + (lit < 0.3 ? 0 : lit < 0.74 ? 1 : 2);
};
// Screen coordinates of the dome: u to the right, w up, both −1…1. The glass shines in two long arcs.
const saurus = (paints, limbs, detail) => ({ paints: { void: '#1d1614', glint: '#f4f7f6', ...paints }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const u = (x * 0.955 + y * 0.2955) / 0.81, w = ((y * 0.955 - x * 0.2955) * 0.862 + (z - 0.68) * 0.506) / 0.77, r = hypot(u, w), a = atan2(w, u);
  if (abs(r - 0.87) < 0.045 * min(1, (a + 0.35) * 1.6, (1.75 - a) * 1.6) || abs(r - 0.86) < 0.03 * min(1, (a + 3.2) * 2, (-1.6 - a) * 2)) return 'glint';
  return detail(u, w, r) ?? saurusRelief(u, w, limbs);
} });
const saurusEye = (u, w, a, b, r, slit) => { const d = disc(u - a, w - b, r, r * 0.92); return d < 0 ? (disc(u - a - 0.01, w - b, r * (slit ? 0.22 : 0.42), r * (slit ? 0.7 : 0.42)) < 0 ? 'pupil' : 'eye') : d < 0.045 ? 'skin0' : undefined; };
// Back, tail and legs lie much the same way in all four.
const saurusBack = [[-0.42, 0.5, 0, 0.3, -0.66, 0.1, 0, 0.34, 'skin'], [-0.66, 0.1, 0, 0.34, -0.56, -0.5, 0, 0.36, 'skin'], [-0.56, -0.5, 0, 0.34, -0.02, -0.84, 0, 0.2, 'skin'], [-0.02, -0.84, 0, 0.2, 0.62, -0.68, 0, 0.14, 'skin'], [0.62, -0.68, 0, 0.14, 0.95, -0.2, 0, 0.09, 'skin']];
const saurusLeg = [[-0.3, -0.62, 0.2, 0.27, 0.1, -0.16, 0.3, 0.15, 'skin'], [0.1, -0.16, 0.3, 0.14, 0.6, -0.4, 0.25, 0.1, 'skin']];

const saurusTwrex = [
  ...saurusBack, [-0.36, 0.12, 0, 0.24, -0.1, -0.4, 0, 0.24, 'pale'], [0.1, -0.62, 0, 0.16, 0.6, -0.66, 0, 0.12, 'pale'], ...saurusLeg,
  [0.6, -0.4, 0.25, 0.1, 0.8, 0.06, 0.25, 0.08, 'foot'], [-0.5, 0.12, 0.2, 0.13, -0.16, -0.02, 0.25, 0.08, 'skin'], [-0.16, -0.02, 0.25, 0.07, -0.02, 0.06, 0.25, 0.05, 'skin'],
  [-0.12, 0.24, 0.15, 0.17, 0.72, 0.18, 0.15, 0.1, 'pale'], [-0.2, 0.58, 0.3, 0.34, 0.3, 0.6, 0.35, 0.27, 'skin'], [0.3, 0.6, 0.35, 0.27, 0.72, 0.46, 0.35, 0.17, 'skin'], [-0.12, 0.8, 0.55, 0.09, 0.36, 0.72, 0.6, 0.09, 'skin'],
];
const saurusTwrexFace = (u, w) => {
  if (disc(u - 0.42, w - 0.2, 0.12, 0.18) < 0) return abs(u - 0.43) < 0.02 && w < 0.24 ? 'tongue0' : 'tongue1';
  if (u > 0.3 && u < 0.88 && abs(w - 0.31 + 0.12 * (u - 0.5)) < 0.075) return abs(((u * 9) % 1) - 0.5) < 0.3 ? 'tooth' : 'void';
  return saurusEye(u, w, 0.02, 0.6, 0.16) ?? (line(u, w, -0.2, 0.78, 0.2, 0.68, 0.035) < 0 ? 'skin0' : undefined);
};
const saurushallow = saurus({ ...saurusTones('skin', '#0f4c54', '#1c8c94', '#46bcc0'), ...saurusTones('pale', '#6c6458', '#a39c8c', '#cfc8b6'), ...saurusTones('foot', '#6c3414', '#b0602a', '#d88a44'), tongue0: '#8c1010', tongue1: '#e0241c', tooth: '#f2ead0', eye: '#ffc21a', pupil: '#17120e' }, saurusTwrex, saurusTwrexFace);
const saurusrexed = saurus({ ...saurusTones('skin', '#6e1614', '#c23026', '#ec6450'), ...saurusTones('pale', '#7c5c44', '#b89470', '#dcc09a'), ...saurusTones('foot', '#6e1614', '#b83026', '#e25c48'), tongue0: '#8c0c10', tongue1: '#f0201c', tooth: '#f2ead0', eye: '#ffc21a', pupil: '#17120e' }, saurusTwrex, saurusTwrexFace);

const saurusHammerit = (paints) => saurus(paints, [
  ...saurusBack, [0.0, -0.4, 0, 0.3, 0.3, -0.5, 0, 0.2, 'pale'], [0.95, -0.2, 0, 0.12, 0.72, 0.62, 0, 0.12, 'skin'],
  [0.3, -0.1, 0.2, 0.17, 0.44, -0.56, 0.2, 0.16, 'skin'], [0.3, -0.06, 0.25, 0.14, 0.72, 0.24, 0.25, 0.11, 'skin'], [-0.3, -0.2, 0.25, 0.18, 0.16, 0.04, 0.3, 0.14, 'skin'], [0.16, 0.04, 0.3, 0.13, 0.32, 0.34, 0.3, 0.09, 'skin'],
  [-0.46, 0.44, 0.35, 0.42, -0.2, 0.52, 0.35, 0.34, 'head'], [-0.14, 0.26, 0.4, 0.2, 0.02, 0.34, 0.4, 0.16, 'pale'], [-0.02, 0.62, 0.5, 0.17, 0.14, 0.78, 0.5, 0.05, 'pale'], [-0.5, 0.14, 0.6, 0.16, -0.5, -0.12, 0.6, 0.03, 'pale'],
  [0.28, 0.58, 0.5, 0.17, 0.54, 0.54, 0.5, 0.17, 'club'],
], (u, w) => {
  for (const [a, b, r] of [[-0.58, -0.28, 0.1], [-0.64, -0.5, 0.1], [-0.36, -0.68, 0.09], [-0.12, -0.8, 0.085], [0.14, -0.84, 0.075], [0.4, -0.8, 0.065]]) { const d = disc(u - a, w - b, r, r * 0.85); if (d < 0) return w - b < -0.3 * r ? 'pale1' : 'pale2'; if (d < 0.03) return 'skin0'; }
  return saurusEye(u, w, -0.4, 0.48, 0.15);
});
const saurushammerit = saurusHammerit({ ...saurusTones('skin', '#0c4038', '#14786a', '#3cb09a'), ...saurusTones('head', '#1c3c14', '#3f7428', '#7aa848'), ...saurusTones('pale', '#6c5c40', '#b49c70', '#e4d4a4'), ...saurusTones('club', '#7c5a14', '#c89428', '#ecc458'), eye: '#c8b46c', pupil: '#17150f' });

const saurusRazord = (paints) => saurus(paints, [
  ...saurusBack, [-0.3, 0.1, 0, 0.2, 0.0, -0.5, 0, 0.26, 'pale'], [0.1, -0.7, 0, 0.12, 0.6, -0.66, 0, 0.1, 'pale'], ...saurusLeg, [0.52, -0.42, 0.25, 0.13, 0.8, 0.0, 0.25, 0.11, 'skin'],
  [-0.4, 0.14, 0.2, 0.13, 0.04, -0.08, 0.3, 0.08, 'skin'], [0.04, -0.08, 0.3, 0.08, 0.16, 0.24, 0.35, 0.1, 'skin'], [0.68, -0.02, 0.5, 0.05, 0.7, 0.26, 0.5, 0.08, 'claw'],
  [-0.3, 0.42, 0.25, 0.18, 0.6, 0.36, 0.25, 0.1, 'pale'], [-0.46, 0.6, 0.35, 0.18, 0.0, 0.7, 0.4, 0.26, 'skin'], [0.0, 0.7, 0.4, 0.26, 0.7, 0.48, 0.35, 0.13, 'skin'],
], (u, w) => saurusEye(u, w, -0.06, 0.7, 0.2, true) ?? (stroke(u, w, [-0.7, 0.5, -0.3, 0.52, 0.2, 0.47, 0.76, 0.42], 0.03) < 0 ? 'mouth' : u < -0.44 && u > -0.66 && w < 0.12 && w > -0.4 && ((w * 7 + 9) % 1) < 0.36 ? 'stripe' : undefined));
const saurusriptide = saurusRazord({ ...saurusTones('skin', '#1e3a5c', '#4a6e90', '#9cb4c4'), ...saurusTones('pale', '#6c6860', '#aca698', '#dcd6c6'), ...saurusTones('claw', '#a8541c', '#e0a45c', '#f6ead0'), eye: '#f0781a', pupil: '#17120e', mouth: '#16202c', stripe: '#e0b03c' });

const saurusbumper = [
  ...saurusBack, [-0.3, 0.05, 0, 0.2, -0.1, -0.5, 0, 0.2, 'pale'], ...saurusLeg, [0.6, -0.4, 0.25, 0.1, 0.62, 0.02, 0.25, 0.09, 'skin'], [0.62, 0.02, 0.25, 0.07, 0.56, 0.18, 0.25, 0.05, 'pale'], [0.62, 0.02, 0.25, 0.07, 0.72, 0.18, 0.25, 0.05, 'pale'],
  [-0.42, 0.08, 0.2, 0.13, -0.1, 0.0, 0.25, 0.08, 'skin'], [-0.1, 0.0, 0.25, 0.07, 0.16, 0.06, 0.25, 0.05, 'skin'],
  [-0.2, 0.5, 0.3, 0.36, 0.14, 0.5, 0.35, 0.3, 'skin'], [-0.4, 0.7, 0.4, 0.17, 0.0, 0.8, 0.45, 0.17, 'bump'], [0.0, 0.8, 0.45, 0.16, 0.42, 0.56, 0.4, 0.15, 'bump'], [0.3, 0.34, 0.45, 0.17, 0.46, 0.22, 0.45, 0.1, 'beak'],
];
const saurusBumperFace = (u, w) => { const e = saurusEye(u, w, -0.03, 0.5, 0.19); if (e) return e; for (const [a, b] of [[-0.46, 0.62], [-0.34, 0.66], [-0.22, 0.7], [-0.08, 0.74], [0.08, 0.74], [0.22, 0.68], [0.34, 0.58], [0.4, 0.46]]) { const d = disc(u - a, w - b, 0.055); if (d < 0) return w - b > -0.01 ? 'bump2' : 'bump1'; if (d < 0.025) return 'bump0'; } };
const saurusterra = saurus({ ...saurusTones('skin', '#6a3412', '#b8682c', '#e49c54'), ...saurusTones('pale', '#7c5234', '#c08c5c', '#e8c08c'), ...saurusTones('bump', '#4c3626', '#94724c', '#ccac7c'), ...saurusTones('beak', '#6c5844', '#b4a080', '#dccdaa'), eye: '#3cb4b8', pupil: '#17120e' }, saurusbumper, saurusBumperFace);

// Kook: the right half of the head in another color, and black stones and a gold tooth in the grin.
const kookhalves = { paints: { red: '#a01c22', lime: '#c4e03a', yolk: '#ecc84c', blue: '#2a6cd4', rust: '#b0522e', maroon: '#5c1418' }, mark(x, y, z, m) { return m === 'pupil' ? (x < 0 ? 'blue' : undefined) : m === 'finger' ? (x < -0.09 ? 'rust' : undefined) : x < 0 ? undefined : { body: 'red', eye: 'lime', tooth: 'yolk', gum: 'maroon' }[m]; } };
const kookbling = { paints: { stone: '#1b1a20', gold: { c: '#c8a83c', metal: true, flake: '#fff0a8', density: 0.4 } }, mark(x, y, z, m) { if (m !== 'tooth') return; const v = V(y, z); return x > 0.45 && v < -0.3 ? 'gold' : (abs(x + 0.11) < 0.11 && v > -0.4) || (abs(x - 0.56) < 0.12 && v > -0.3) || (x < -0.47 && v < -0.3) ? 'stone' : undefined; } };
// Eyelids half down.
const kooklids = { paints: { lid: '#ece6b4' }, mark(x, y, z, m) { return (m === 'eye' || m === 'pupil') && V(y, z) > 0.27 ? 'lid' : undefined; } };

// --- Dwarf Factory: The Panzer II: a starfish draped over the left track.
const panzerstar = { paints: { star: '#f0562c' }, mark(x, y, z, m) {
  if (z < 0.5 || (m !== 'track' && m !== 'sand' && m !== 'hull')) return;
  const p = 0.7071 * (x + y) + 0.5, q = 0.7071 * (y - x) + 0.12, a = atan2(q, p) + 0.3, r = hypot(p, q), k = abs(((a / (2 * PI)) * 5 + 50) % 1 - 0.5) * 2;
  if (r < 0.1 + 0.2 * k * k) return 'star';
} };

// --- Dwarf Factory: The Anura Fruit: rinds, seeds and a leaf on the head. Walls are unrolled to [along, up], the slope is [x, y].
const anuraWall = (x, y, z) => (y > 0.5 && abs(y) > abs(x) ? [x + 9, z] : abs(x) > abs(y) ? [y + 5 * (x > 0 ? 1 : -1), z] : [x, z]);
const anuraRind = (y, z, m) => m === 'body' && (y > 0.6 || z < 0.44 + 0.3 * (y + 0.8));
const anuraSeed = (x, y, list, a, b) => { for (const [p, q, t] of list) { const u = (x - p) * cos(t) + (y - q) * sin(t), v = (y - q) * cos(t) - (x - p) * sin(t); if (disc(u, v, a, b) < 0) return true; } return false; };
const anuraPips = [[-0.5, -0.62, 1.2], [-0.05, -0.72, 0.6], [-0.62, -0.1, 1.4], [0.6, 0.1, 1.2], [0.1, -0.56, 1]];
const anuraFall = (y, z) => (y < -0.55 ? -0.55 - hypot(y + 0.55, z - 0.6) : y);
const anuraScatter = (x, y, k, r, seed) => { const i = floor(x * k), j = floor(y * k), a = noise(i * 5.7, j * 3.9, 1, seed), b = noise(i * 3.1, j * 7.3, 2, seed); return hypot(x * k - i - 0.25 - 0.5 * a, y * k - j - 0.25 - 0.5 * b) < r; };
const anuraStar = (x, y, z) => { const p = x + 0.13, q = y - 0.3, a = atan2(q, p), r = hypot(p, q); return z > 1 && r < 0.05 + 0.08 * abs(cos(a * 2.5)); };
const anurakiwi = { paints: { seed: '#26301c', line: '#e0a428' }, mark(x, y, z, m) {
  if (m === 'pulp' && anuraSeed(x, anuraFall(y, z), anuraPips, 0.085, 0.05)) return 'seed';
  if (m === 'body' && y < -0.7 && z > 0.24 && z < 0.31) return 'line';
} };
const anurapineapple = { paints: { net: '#3c6c1c', leaf: '#1f6c34' }, mark(x, y, z, m) {
  if (anuraRind(y, z, m)) { const [s, h] = anuraWall(x, y, z), a = (s + h) * 3.6, b = (s - h) * 3.6; if (abs(a - round(a)) < 0.13 || abs(b - round(b)) < 0.13) return 'net'; }
  if (m === 'face' && anuraStar(x, y, z)) return 'leaf';
  if (m === 'diver' && hypot(x - 0.47, y + 0.46) < 0.05 + 0.07 * abs(cos(atan2(y + 0.46, x - 0.47) * 2.5))) return 'leaf';
} };
const anuradragon = { paints: { seed: '#2c2428', leaf: '#3c9c3c', tip: '#f4e4d0' }, mark(x, y, z, m) {
  if (m === 'pulp' && anuraScatter(x, anuraFall(y, z), 6.2, 0.24, 3)) return 'seed';
  if (anuraRind(y, z, m)) { const [s, h] = anuraWall(x, y, z), i = floor(h * 3.4), u = s * 2.1 + (i & 1) * 0.5, a = abs(u - floor(u) - 0.5), b = h * 3.4 - i - 0.75 + 2.2 * a; if (a < 0.34 && b < 0 && b > -0.6) return b > -0.3 ? 'leaf' : 'tip'; }
} };
const anuramelon = { paints: { seed: '#2c2428', stripe: '#1f7c4c' }, mark(x, y, z, m) {
  if (m === 'pulp' && anuraSeed(x, anuraFall(y, z), anuraPips, 0.085, 0.055)) return 'seed';
  if (m === 'body') { const [s] = anuraWall(x, y, z); if (sin(s * 7 + 1.4 * sin(z * 9 + s * 2)) > 0.35) return 'stripe'; }
  if (m === 'face' || m === 'diver') { const face = m === 'face', w = face ? y - 0.3 : y + 0.44, u = (face ? x + 0.12 : x - 0.5) * 0.9 + w * 0.43, e = abs(u + 0.025 * sin(w * 26)); if (face && w * 0.9 - (x + 0.12) * 0.43 < -0.17) return; if (e < 0.035 || abs(e - 0.13) < 0.022) return 'stripe'; }
} };
const anurastrawberry = { paints: { seed: '#f0c040', dot: '#fbe4d8', pip: '#2c3c24' }, mark(x, y, z, m) {
  if (m === 'body') { const [s, h] = anuraWall(x, y, z); if (anuraScatter(s, h, 4.2, 0.2, 5)) return 'seed'; }
  if (m === 'skin' && x > 0.2 && y < -0.2 && anuraScatter(x, y, 9, 0.24, 2)) return 'dot';
  if (m === 'ring' && anuraScatter(x, y, 6, 0.26, 4)) return 'pip';
} };

// --- Dwarf Factory: The Anura 2.0: the patterns on the hood. [across, up] seen from the front of the head.
const anuraHood = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'crown' ? draw(0.7071 * (x + y) - 0.02, (0.7071 * (y - x) - 0.22) * 0.84 + (z - 0.98) * 0.54 - 0.03) : undefined; } });
const anurapondspots = anuraHood({ dot: '#fbe4f0' }, (u, v) => { const j = floor(v / 0.1), a = u / 0.15 + (j & 1) * 0.5; return hypot((a - round(a)) * 0.15, v - (j + 0.5) * 0.1) < 0.03 ? 'dot' : undefined; });
const anurapondpatch = anuraHood({ snow: '#f0ecf0' }, (u, v) => (min(disc(u + 0.09, v - 0.2, 0.12, 0.07), disc(u + 0.15, v - 0.12, 0.07, 0.07), disc(u - 0.03, v - 0.14, 0.05, 0.04), disc(u - 0.1, v - 0.24, 0.05, 0.03)) < 0 ? 'snow' : undefined));
const anurapondrings = anuraHood({ ring: '#f4d8cc' }, (u, v) => { const r = hypot(u, (v - 0.23) * 1.3); return r < 0.035 || abs(r - 0.1) < 0.026 ? 'ring' : undefined; });
const anurapondstripes = anuraHood({ line: '#f4ecdc' }, (u, v) => (v > 0.1 && min(line(u, v, 0, 0.12, 0, 0.32, 0.022), line(abs(u), v, 0.07, 0.13, 0.13, 0.28, 0.022)) < 0 ? 'line' : undefined));

// --- Dwarf Factory: The Curiosity Bottle: five faces on the same mould.
const curioRun = (x, v, l) => { let d = 9; for (let i = 0; i < l.length - 3; i += 3) { const a = l[i + 3] - l[i], b = l[i + 4] - l[i + 1], t = max(0, min(1, ((x - l[i]) * a + (v - l[i + 1]) * b) / (a * a + b * b))); d = min(d, hypot(x - l[i] - a * t, v - l[i + 1] - b * t) - l[i + 2] - (l[i + 5] - l[i + 2]) * t); } return d; };
/** An almond: across, up, half width, half height, tilt. */
const curioLens = (x, v, a, b, w, h, t) => { const p = (x - a) * cos(t) + (v - b) * sin(t), q = (v - b) * cos(t) - (x - a) * sin(t); return abs(p) < w ? abs(q) - h * (1 - (p / w) * (p / w)) : 1; };
const curioPatch = [[-0.6, 0.34, -0.48, 0.46, 0.03, 0.54, 0.72, 0.67, 0.71, 0.5, 0.34, 0.47, 0.2, 0.37, -0.24, 0.3, -0.58, 0.1], [-0.56, -0.17, -0.03, 0.1, 0.17, 0.02, 0.1, -0.42, -0.07, -0.57, -0.25, -0.41], [0.33, 0.24, 0.58, 0.05, 0.58, -0.11, 0.3, -0.16, 0.22, -0.09], [0.89, 0.42, 0.86, 0, 0.66, 0.2, 0.74, 0.32]];
const curioLight = (x, v) => { for (const l of curioPatch) if (poly(x, v, l) < 0) return true; return min(curioLens(x, v, 0.45, -0.24, 0.2, 0.05, 0.25), curioLens(x, v, 0.45, -0.35, 0.2, 0.055, 0.25), curioLens(x, v, 0.47, -0.6, 0.2, 0.1, 0.2)) < 0; };
const curiomerc = face({ mask: '#1c1a1e', eye: '#f0ece8', light: '#f0625c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(curioLens(x, v, -0.1, 0.17, 0.2, 0.075, 0.22), curioLens(x, v, 0.56, 0.4, 0.14, 0.07, 0.25)) < 0) return 'eye';
  if (min(poly(x, v, [-0.24, 0.7, 0.2, 0.22, 0.12, -0.34, -0.38, 0.09]), poly(x, v, [0.38, 0.84, 0.7, 0.58, 0.86, 0.05, 0.9, -0.16, 0.58, 0.18, 0.36, 0.42]), stroke(x, v, [-0.25, 0.9, -0.24, 0.66], 0.025), stroke(x, v, [0.12, -0.3, 0.07, -0.57, 0.08, -0.72, 0.0, -1.0], 0.032)) < 0) return 'mask';
  if (curioLight(x, v)) return 'light';
}, -0.1);
const curiospirit = face({ white: '#eceae6', orange: '#f04e1c', ink: '#1c1a1e', shade: '#c4c4c2' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(poly(x, v, [-0.13, 0.74, 0.02, 0.31, -0.29, 0.25]), poly(x, v, [-0.23, 0.03, 0.12, 0.08, 0.08, -0.42]), poly(x, v, [0.3, 0.82, 0.55, 0.56, 0.34, 0.51]), poly(x, v, [0.52, 0.32, 0.74, 0.38, 0.77, 0.06])) < 0) return 'orange';
  if (min(curioLens(x, v, -0.08, 0.18, 0.22, 0.075, 0.24), curioLens(x, v, 0.54, 0.44, 0.16, 0.07, 0.28), curioLens(x, v, 0.45, -0.24, 0.2, 0.075, 0.25), curioLens(x, v, 0.45, -0.35, 0.18, 0.075, 0.25), disc(x - 0.77, v + 0.2, 0.045)) < 0) return 'ink';
  if (stroke(x, v, [-0.24, 0.05, -0.04, 0.1, 0.12, 0.16], 0.016) < 0) return 'ink';
  if (rect(x - 0.02, v - 0.02, 0.84 + 0.04 * sin(v * 7), 0.94, 0.3) < 0) return 'white';
}, -0.2);
const curioteen = face({ light: '#cfe244' }, (x, v, ax, m) => (m === 'body' && curioLight(x, v) ? 'light' : undefined), -0.1);
const curiomouse = face({ ink: '#1f1a18', shine: '#f8f4ec', cheek: '#ee3228', light: '#fce468' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(disc(x + 0.03, v - 0.22, 0.035), disc(x - 0.6, v - 0.45, 0.03)) < 0) return 'shine';
  if (min(curioLens(x, v, -0.08, 0.19, 0.2, 0.085, 0.2), curioLens(x, v, 0.55, 0.41, 0.14, 0.085, 0.25), disc(x - 0.47, v - 0.1, 0.11, 0.08)) < 0) return 'ink';
  if (min(stroke(x, v, [0.26, -0.14, 0.33, -0.27, 0.45, -0.27, 0.5, -0.12, 0.6, -0.24, 0.7, -0.09], 0.022), stroke(x, v, [-0.98, 0.42, -0.86, 0.26], 0.035)) < 0) return 'ink';
  if (min(disc(x + 0.24, v + 0.24, 0.19), disc(x - 0.84, v - 0.28, 0.11, 0.15)) < 0) return 'cheek';
  if (curioLight(x, v)) return 'light';
}, -0.2);
const curioplumber = face({ red: '#d8303c', white: '#f2ece4', ink: '#1c181a', hair: '#8c3420', lip: '#8c3c30', light: '#ecc890' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (stroke(x, v, [-0.7, 0.62, -0.7, 0.82, -0.58, 0.76, -0.56, 0.68, -0.7, 0.62], 0.018) < 0) return 'ink';
  if (disc(x + 0.64, v - 0.72, 0.22, 0.18) < 0) return 'white';
  if (poly(x, v, [-1.3, 0.2, -0.95, 0.24, -0.48, 0.5, 0.03, 0.7, 0.66, 0.82, 1.3, 0.9, 1.3, 2, -1.3, 2]) < 0) return 'red';
  if (min(disc(x + 0.06, v - 0.18, 0.055, 0.07), disc(x - 0.49, v - 0.45, 0.05, 0.06), curioRun(x, v, [-0.02, -0.1, 0.02, 0.12, -0.19, 0.08, 0.3, -0.09, 0.08, 0.54, -0.05, 0.08, 0.68, 0.06, 0.07, 0.73, 0.27, 0.02]), stroke(x, v, [0.29, -0.52, 0.33, -0.7, 0.52, -0.71, 0.58, -0.54, 0.68, -0.6, 0.86, -0.4, 0.8, -0.24], 0.025), disc(x - 0.8, v + 0.08, 0.035)) < 0) return 'ink';
  const e = min(curioLens(x, v, -0.09, 0.17, 0.2, 0.085, 0.22), curioLens(x, v, 0.47, 0.45, 0.15, 0.08, 0.28));
  if (e < 0) return 'white';
  if (e < 0.03 || min(curioRun(x, v, [-0.28, 0.37, 0.03, -0.12, 0.46, 0.045, 0.03, 0.4, 0.02]), curioRun(x, v, [0.28, 0.57, 0.03, 0.42, 0.68, 0.04, 0.56, 0.69, 0.02])) < 0) return 'hair';
  if (curioLens(x, v, 0.47, -0.21, 0.19, 0.075, 0.25) < 0) return 'lip';
  if (curioLight(x, v)) return 'light';
}, -0.2);

// --- Dwarf Factory: The Underworld: enamel in curls and dots, the same on both halves. Each piece: which paint, then points with their radius.
const underworldInk = { teal: '#34c0b8', plum: '#a840b4', gold: '#fcc808', coral: '#f0485a', amber: '#fa7810' };
const underworldArt = (roles, list, more) => {
  const paints = Object.fromEntries(Object.entries(roles).map(([k, v]) => [k, underworldInk[v]]));
  return { paints, mark(x, y, z, m) {
    if (z < 0.8 + 0.04 * y || m !== 'skull') return;
    const ax = abs(x);
    for (const [k, ...l] of list) if ((l.length === 3 ? hypot(ax - l[0], y - l[1]) - l[2] : curioRun(ax, y, l)) < 0.006) return k;
    return more?.(ax, y);
  } };
};
const underworldLordly = [
  ['T', 0.51, 0.79, 0.045], ['R', 0.36, 0.79, 0.04], ['O', 0.23, 0.8, 0.03], ['P', 0, 0.8, 0.04], ['P', 0.7, 0.76, 0.02, 0.58, 0.66, 0.045, 0.45, 0.65, 0.025], ['R', 0.16, 0.76, 0.04, 0.05, 0.67, 0.02], ['Y', 0.31, 0.68, 0.075, 0.17, 0.66, 0.06, 0.04, 0.5, 0.02],
  ['O', 0.6, 0.57, 0.045], ['R', 0.61, 0.45, 0.04], ['T', 0.6, 0.34, 0.03], ['P', 0.7, 0.5, 0.025, 0.65, 0.25, 0.04, 0.7, 0.0, 0.03], ['O', 0.74, 0.16, 0.03], ['R', 0.73, 0.04, 0.03], ['O', 0, 0.38, 0.045], ['P', 0.05, 0.26, 0.036],
  ['J', 0, 0.18, 0.026, 0.055, 0.1, 0.022], ['R', 0, 0.06, 0.03, 0.065, -0.02, 0.022], ['T', 0.575, -0.1, 0.04], ['R', 0.47, -0.11, 0.032], ['R', 0.32, -0.1, 0.02, 0.22, -0.14, 0.035, 0.12, -0.12, 0.02], ['O', 0.7, -0.15, 0.025, 0.5, -0.215, 0.042, 0.26, -0.19, 0.022],
  ['T', 0.5, -0.29, 0.025, 0.37, -0.32, 0.055, 0.36, -0.42, 0.03], ['P', 0.51, -0.4, 0.042], ['J', 0.27, -0.28, 0.02, 0.16, -0.33, 0.045, 0.13, -0.43, 0.03], ['K', 0.065, -0.38, 0.032], ['J', 0.37, -0.61, 0.04], ['T', 0.53, -0.6, 0.045, 0.46, -0.69, 0.04, 0.24, -0.72, 0.022], ['O', 0.18, -0.6, 0.026], ['K', 0.09, -0.61, 0.042, 0.09, -0.69, 0.042],
];
const underworldLadylike = [
  ['L', 0.4, 0.8, 0.025, 0.52, 0.8, 0.045, 0.66, 0.81, 0.02], ['L', 0.73, 0.7, 0.02, 0.71, 0.58, 0.045, 0.71, 0.46, 0.02], ['L', 0.72, 0.16, 0.02, 0.72, 0.05, 0.042, 0.72, -0.06, 0.02], ['L', 0.7, -0.17, 0.035, 0.52, -0.13, 0.02], ['A', 0.61, 0.7, 0.03, 0.53, 0.63, 0.035], ['A', 0.6, 0.03, 0.035, 0.66, -0.05, 0.02],
  ['F', 0.12, 0.81, 0.03], ['T', 0, 0.78, 0.04], ['A', 0.27, 0.71, 0.028], ['G', 0.27, 0.77, 0.032], ['G', 0.21, 0.73, 0.032], ['G', 0.33, 0.73, 0.032], ['G', 0.235, 0.665, 0.032], ['G', 0.305, 0.665, 0.032], ['J', 0, 0.59, 0.04], ['F', 0, 0.68, 0.05], ['F', 0.09, 0.62, 0.05], ['F', 0.055, 0.51, 0.05],
  ['F', 0.65, 0.35, 0.032], ['T', 0.65, 0.25, 0.042], ['J', 0.62, 0.15, 0.03], ['C', 0, 0.36, 0.015, 0, 0.23, 0.045, 0, 0.1, 0.015], ['J', 0.045, 0.02, 0.026, 0.075, 0.07, 0.016],
  ['F', 0.48, -0.05, 0.034], ['T', 0.29, -0.15, 0.04], ['A', 0.18, -0.09, 0.03], ['U', 0.47, -0.13, 0.03, 0.36, -0.17, 0.045, 0.35, -0.27, 0.035, 0.43, -0.31, 0.02], ['F', 0.24, -0.27, 0.03], ['A', 0.5, -0.38, 0.045], ['L', 0.37, -0.4, 0.034], ['T', 0.29, -0.36, 0.028],
  ['L', 0.52, -0.6, 0.03, 0.5, -0.7, 0.042], ['L', 0.36, -0.7, 0.042, 0.24, -0.71, 0.02], ['J', 0.38, -0.59, 0.03],
];
const underworldLips = (ax, y) => (min(poly(ax, y, [0, -0.35, 0.09, -0.31, 0.26, -0.46, 0, -0.46]), poly(ax, y, [0, -0.54, 0.24, -0.54, 0.12, -0.67, 0, -0.69])) < 0 ? 'K' : undefined);
const underworldGuiding = [
  ['T', 0.71, 0.76, 0.05, 0.58, 0.77, 0.06, 0.42, 0.71, 0.045, 0.33, 0.62, 0.02], ['O', 0.35, 0.82, 0.025, 0.28, 0.76, 0.035, 0.35, 0.69, 0.02], ['P', 0.1, 0.81, 0.04], ['Y', 0, 0.72, 0.046], ['T', 0, 0.59, 0.036], ['R', 0.22, 0.71, 0.042, 0.14, 0.64, 0.04, 0.05, 0.5, 0.018],
  ['O', 0.6, 0.62, 0.044], ['T', 0.69, 0.53, 0.046], ['Y', 0.7, 0.41, 0.038], ['O', 0.71, 0.3, 0.036], ['Y', 0.69, 0.19, 0.03, 0.67, 0.04, 0.04, 0.59, -0.06, 0.025], ['O', 0, 0.39, 0.046], ['T', 0, 0.27, 0.028], ['R', 0, 0.16, 0.02, 0, 0.09, 0.035, 0.05, 0.0, 0.028], ['Y', 0.16, -0.07, 0.036], ['O', 0.26, -0.13, 0.036],
  ['T', 0.75, -0.09, 0.03, 0.64, -0.2, 0.055, 0.46, -0.23, 0.05, 0.26, -0.25, 0.022], ['R', 0.12, -0.31, 0.022, 0.14, -0.39, 0.045], ['Y', 0.44, -0.31, 0.02, 0.41, -0.41, 0.045], ['P', 0.54, -0.39, 0.038], ['O', 0.31, -0.42, 0.036],
  ['O', 0.51, -0.61, 0.03, 0.42, -0.69, 0.05, 0.28, -0.65, 0.04, 0.14, -0.69, 0.025], ['R', 0.12, -0.58, 0.032], ['Y', 0, -0.7, 0.036], ['T', 0.26, -0.57, 0.03], ['P', 0.4, -0.58, 0.03],
];
const underworldlord = underworldArt({ T: 'teal', P: 'plum', Y: 'gold', R: 'coral', O: 'amber', J: 'gold', K: 'coral' }, underworldLordly);
const underworldlordday = underworldArt({ T: 'coral', P: 'gold', Y: 'teal', R: 'plum', O: 'amber', J: 'gold', K: 'amber' }, underworldLordly);
const underworldlady = underworldArt({ L: 'plum', F: 'coral', G: 'gold', J: 'gold', A: 'amber', T: 'teal', C: 'teal', U: 'gold', K: 'amber' }, underworldLadylike, underworldLips);
const underworldladyday = underworldArt({ L: 'gold', F: 'amber', G: 'plum', J: 'gold', A: 'teal', T: 'teal', C: 'amber', U: 'plum', K: 'coral' }, underworldLadylike, underworldLips);
const underworldguide = underworldArt({ T: 'teal', P: 'plum', Y: 'gold', R: 'coral', O: 'amber' }, underworldGuiding);

// MOZIcaps Hakarri: wisps of white hanging in the resin, with a paler haze where they bunch up. Every color gets a run of its own.
const hakarriWisps = (haze, seed) => ({ paints: { wisp: '#f3f0ef', haze }, mark(x, y, z, m) {
  if (m !== 'window') return undefined;
  const a = x + 0.55 * noise(x * 2.4, y * 2.4, 3, seed), b = y + 0.75 * noise(x * 2.4 + 7, y * 2.4, 5, seed + 1);
  const k = noise(x * 1.9, y * 1.9, 2, seed + 3), n = min(abs(noise(a * 4.2, b * 2.3, 1, seed + 2) - 0.5), abs(noise(a * 3.1 + 4, b * 3.7, 6, seed + 4) - 0.5) + 0.02);
  if (n < 0.012 + 0.07 * max(0, k - 0.46)) return 'wisp';
  return n < 0.035 + 0.3 * max(0, k - 0.42) ? 'haze' : undefined;
} });
const hakarrisky = hakarriWisps('#a4d4e6', 21), hakarriviolet = hakarriWisps('#d8bce6', 34), hakarrired = hakarriWisps('#f29c8c', 47), hakarripeach = hakarriWisps('#fcdcc4', 58), hakarrisea = hakarriWisps('#a4e2d8', 63);

// Exocorn: camouflage; painted teeth and flourishes; hazard stripes and a warning sign; ink cracks and copper.
const exocornashen = { paints: { dark: '#5c5c62', mid: '#a8a29c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const q = noise(x * 3.6, y * 3.6, z * 5, 4);
  return q > 0.62 ? 'dark' : q < 0.34 ? 'mid' : undefined;
} };
const exocornmictlan = { paints: { ink: '#201c22', gold: '#f09030', pink: '#e85cac', lime: '#c4d038' }, mark(x, y, z, m) {
  const ax = abs(x);
  if (m === 'visor') return y < 0.06 && ax < 0.8 && abs(ax * 9 - round(ax * 9)) < 0.16 ? 'ink' : undefined;
  if (m === 'lens') { const p = (y - 0.36) * 0.94 + (z - 1.48) * 0.34; return abs(p + 0.055 - 0.035 * abs(sin(ax * 15))) < 0.024 ? 'gold' : undefined; }
  if (m !== 'body' || y > -0.2) return;
  const u = V(y, z);
  if (abs(hypot(ax - 0.42, u + 0.56) - 0.12) < 0.03 && !(ax < 0.42 && u > -0.56)) return 'pink';
  if (disc(ax - 0.7, u + 0.6, 0.05, 0.09) < 0 || disc(ax - 0.64, u + 0.42, 0.08, 0.04) < 0) return 'lime';
} };
const exocornbiohazard = { paints: { ink: '#2e2c30', red: '#dc2c28', bone: '#f4f0ec' }, mark(x, y, z, m) {
  if (m === 'disc') { const a = y - 0.02, b = z - 0.56, r = hypot(a, b); return r > 0.28 || abs(a + b) < 0.05 ? 'red' : disc(a, b - 0.05, 0.15, 0.13) < 0 || rect(a, b + 0.12, 0.09, 0.06) < 0 ? 'bone' : undefined; }
  if (m !== 'body' && m !== 'visor' && m !== 'back') return;
  const u = V(y, z);
  if (m === 'body' && y < 0 && N(y, z) > 0.44 && u > -0.7 && u < -0.14) { const s = (x + u * 0.8) * 4.4; return s - floor(s) < 0.55 ? 'ink' : undefined; }
  return noise(x * 6, y * 6, z * 6, 9) > 0.68 ? 'ink' : undefined;
} };
const exocornmint = { paints: { ink: '#34302e', copper: '#cc7c48', gold: '#d0a844' }, mark(x, y, z, m) {
  if (m === 'disc') { const a = y - 0.02, b = z - 0.56; return abs(a - 0.02) < 0.028 || abs(b - 0.12) < 0.028 || (abs(b + 0.12) < 0.028 && a > 0) ? 'gold' : undefined; }
  if (m !== 'body' && m !== 'visor') return;
  const u = V(y, z);
  if (m === 'body' && N(y, z) > 0.44 && abs(rect(x, u - 0.34, 0.76, 0.5, 0.12)) < 0.05) return 'copper';
  const p = noise(x * 2.4, y * 2.4, z * 2.4, 6);
  if (abs(p - 0.5) < 0.022) return 'ink';
  return noise(x * 13, y * 13, z * 13, 3) > 0.8 ? 'copper' : undefined;
} };

// Hellboy: striped horns; frost lines; a harlequin star; circuit lines.
const hellboymonarch = face({ grey: '#a490b0', red: '#c43860' }, (x, v, ax, m) => {
  if (m === 'horn') return abs(v - 0.7 - 0.4 * (ax - 0.47)) < 0.07 ? 'grey' : undefined;
  return m === 'hair' && v < -0.35 && sin(v * 40 + ax * 30) > 0.1 ? 'red' : undefined;
}, -0.3);
const hellboyyeeti = face({ blue: '#1c5078' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (stroke(ax, v, [0.5, 0.14, 0.66, 0.24, 0.7, 0.4], 0.03) < 0) return 'blue';
  if (min(disc(ax - 0.62, v + 0.02, 0.05), disc(ax - 0.6, v + 0.18, 0.035)) < 0) return 'blue';
});
const hellboycobalt = face({ blue: '#283c98' }, (x, v, ax, m) => {
  if (m === 'horn') return ax > 0.47 ? 'blue' : undefined;
  if (m !== 'body') return;
  const a = atan2(x - 0.38, v - 0.08), k = abs(a - (2 * PI / 5) * round(a / (2 * PI / 5))), r = hypot(x - 0.38, v - 0.08);
  if (r * cos(k) + 0.95 * r * sin(k) < 0.27 && r > 0) return 'blue';
  if (rect(x + 0.6, v + 0.12, 0.07, 0.1) < 0) return 'blue';
});
const hellboydalgona = face({ white: '#f4f2ea', gold: '#c89428' }, (x, v, ax, m) => {
  if (m === 'horn') return abs(v - 0.7 - 0.4 * (ax - 0.47)) < 0.045 ? 'white' : undefined;
  if (m === 'body' && stroke(ax, v, [0.76, 0.22, 0.68, 0.12, 0.68, -0.14, 0.76, -0.24], 0.025) < 0) return 'gold';
});
const hellboyencore = face({ pale: '#dce4e4' }, (x, v, ax, m) => {
  if (m === 'body' && min(stroke(ax, v, [0.76, 0.34, 0.66, 0.24, 0.72, 0.02, 0.62, -0.1], 0.024), stroke(ax, v, [0.8, 0.2, 0.76, 0.0, 0.7, -0.14], 0.02)) < 0) return 'pale';
});

// Edenhorn: black cracks and a running eye; scorch marks; lightning under the eye; vines.
const edenhorngenesis = { paints: { ink: '#262428' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'muzzle') return;
  const v = V(y, z), n = N(y, z);
  if (m === 'body' && n > 0.2 && (disc(x + 0.57, v + 0.05, 0.28, 0.3) < 0 || (abs(x + 0.55) < 0.22 && v < 0 && v > -0.34 - 0.24 * sin(x * 30)))) return 'ink';
  if (x > -0.2 || m === 'body') { const q = noise(x * 2.7, y * 2.7, z * 2.7, 12); if (abs(q - 0.5) < 0.022) return 'ink'; }
} };
const edenhornseraph = { paints: { ink: '#2c2628' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), n = N(y, z);
  if (n > 0.2 && disc(x + 0.57, v + 0.05, 0.25, 0.28) < 0) return 'ink';
  if (v < -0.66) return 'ink';
  return v > -0.1 - 0.12 * sin(x * 24) && noise(x * 7, y * 7, z * 7, 7) > 0.62 ? 'ink' : undefined;
} };
const edenhornparafuse = face({ pink: '#c438b4', dark: '#3a383e' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(stroke(x, v, [-0.62, -0.2, -0.56, -0.36, -0.64, -0.4, -0.58, -0.6], 0.028), stroke(x, v, [-0.48, -0.18, -0.46, -0.34], 0.022)) < 0) return 'pink';
  if (abs(v + 0.72 + 0.5 * (ax - 0.7)) < 0.04 && ax > 0.48) return 'dark';
});
const edenhorneden = { paints: { vine: '#4c8448' }, mark(x, y, z, m) {
  return (m === 'body') && abs(noise(x * 2.4, y * 2.4, z * 2.4, 5) - 0.5) < 0.028 ? 'vine' : undefined;
} };

// Canvas. The face covers the top and folds a little way over the front edge; u, w run over it, p is how far
// down the front or the sides a point lies.
const canvasEase = (a, b, q) => { const t = max(0, min(1, (q - a) / (b - a))); return t * t * (3 - 2 * t); };
const canvasMask = (paints, mask, collar, extra) => ({ paints, mark(x, y, z) {
  const p = 1.0 - z, ax = abs(x), front = y < 0 && abs(y) > ax;
  if (p < 0.06) return ax > 0.7 ? undefined : mask(x, y - 0.03, ax);
  const more = extra?.(x, y, z, p, ax, front);
  if (more) return more;
  if (!front) return p < 0.12 ? 'ink' : p < 0.24 ? 'gold' : p < 0.28 ? 'ink' : undefined;
  if (p < 0.16 && ax < 0.7) return mask(x, -0.72 - p, ax);
  const d = stroke(ax, -p, collar, 0);
  if (d < 0.042) return 'gold';
  if (d < 0.075) return 'ink';
  let i = 0; while (i < collar.length - 4 && collar[i + 3] > -p) i += 2;
  const at = collar[i] + (collar[i + 2] - collar[i]) * max(0, min(1, (collar[i + 1] + p) / (collar[i + 1] - collar[i + 3])));
  return ax < at ? 'neck' : undefined;
} });
const CANVAS_OPEN = [0.78, -0.04, 0.66, -0.24, 0.46, -0.32, 0.36, -0.46, 0.32, -1.1], CANVAS_SHUT = [0.78, -0.04, 0.66, -0.24, 0.2, -0.27, 0.06, -0.34, 0.05, -1.1];

const canvasclown = canvasMask({ skin: '#f4e8d8', neck: '#ecd4b8', ink: '#1e1c20', gold: '#f0bc1c', red: '#d42820', blue: '#2c78a4', pink: '#f08874', white: '#faf6f0' }, (x, w, ax) => {
  if (disc(x, w - 0.04, 0.13) < 0) return 'red';
  if (disc(ax - 0.27, w - 0.32, 0.06, 0.075) < 0) return 'ink';
  if (disc(ax - 0.28, w - 0.32, 0.11) < 0) return 'white';
  if (abs(ax - 0.28) * 0.85 + abs(w - 0.34) * 0.8 < 0.18) return 'blue';
  if (disc(ax - 0.13, w - 0.18, 0.12, 0.14) < 0) return 'gold';
  if (stroke(ax, w, [0, -0.32, 0.16, -0.28, 0.32, -0.14, 0.38, -0.16], 0.03) < 0) return 'ink';
  if (disc(ax - 0.08, w + 0.33, 0.15, 0.085) < 0) return 'red';
  if (disc(x, w + 0.28, 0.36, 0.2) < 0 && w < -0.16) return 'white';
  if (disc(ax - 0.48, w + 0.08, 0.17, 0.24) < 0 && disc(ax - 0.36, w - 0.0, 0.13, 0.16) > 0) return 'pink';
  if (w > 0.6 - 0.16 * abs(sin(x * 7 + 0.6)) * canvasEase(0.1, 0.5, ax)) return 'ink';
  return 'skin';
}, CANVAS_OPEN, (x, y, z, p, ax, front) => {
  if (front && min(line(x, p, -0.09, 0.62, 0.09, 0.78, 0.03), line(x, p, -0.09, 0.78, 0.09, 0.62, 0.03)) < 0) return 'ink';
  const c = hypot(x + 1, y + 1, z) - 0.42;
  return c < 0 ? 'blue' : c < 0.05 ? 'ink' : undefined;
});
const canvasearth = canvasMask({ skin: '#f4ece0', neck: '#c03028', ink: '#22202a', gold: '#dcb81c', red: '#d83428', blue: '#2c84a8', pink: '#f08478', white: '#faf6f0' }, (x, w, ax) => {
  if (ax > 0.4 && w > 0.4 - 0.1 * (ax - 0.4) && hypot(ax - 0.4, w - 0.5) > 0.06) return 'ink';
  if (max(ax * 0.8 - (w - 0.5) * 0.8, w - 0.68) < 0 && w > 0.5) return 'red';
  if (abs(hypot(ax - 0.28, (w - 0.24) * 1.2) - 0.17) < 0.034 && w > 0.24) return 'ink';
  if (abs(hypot(ax - 0.28, (w - 0.14) * 1.2) - 0.13) < 0.03 && w > 0.15) return 'ink';
  if (disc(x, w - 0.06, 0.13, 0.085) < 0) return 'gold';
  if (stroke(ax, w, [0, -0.08, 0.16, -0.1, 0.32, -0.02], 0.052) < 0) return 'ink';
  if (disc(x, w + 0.2, 0.2, 0.11) < 0 && w < -0.13) return w > -0.21 && abs(ax * 9 - round(ax * 9)) > 0.12 ? 'white' : 'red';
  if (disc(ax - 0.36, w - 0.02, 0.21, 0.2) < 0) return 'pink';
  if (stroke(ax, w, [0.6, 0.1, 0.62, -0.16, 0.52, -0.3], 0.07) < 0) return 'blue';
  if (abs(hypot(x, w + 0.54) - 0.08) < 0.026 && w > -0.54) return 'ink';
  return 'skin';
}, CANVAS_SHUT, (x, y, z, p, ax, front) => {
  const u = front ? ax - 0.52 : abs(y) - 0.42, q = front ? p - 0.7 : p - 0.62, r = hypot(u, q * 1.2);
  return abs(r - 0.17) < 0.026 || (r < 0.17 && abs(max(abs(u), abs(q)) - 0.06) < 0.018) ? 'gold' : undefined;
});
const canvaslion = canvasMask({ skin: '#f4e8d4', neck: '#ecd0a8', ink: '#24222a', gold: '#f4bc28', red: '#e03c28', teal: '#2c94a0', pink: '#f49c98', green: '#6cb83c', white: '#faf6f0' }, (x, w, ax) => {
  if (disc(x, w - 0.56, 0.085) < 0) return x + 0.4 * sin(w * 30) * 0.08 > 0 ? 'gold' : 'ink';
  if (stroke(ax, w, [0.14, 0.38, 0.3, 0.5, 0.5, 0.46], 0.032) < 0) return 'ink';
  if (disc(ax - 0.3, w - 0.3, 0.06) < 0) return 'ink';
  if (disc(ax - 0.31, w - 0.31, 0.17, 0.095) < 0) return 'green';
  if (stroke(ax, w, [0.14, 0.2, 0.32, 0.18, 0.5, 0.3], 0.028) < 0) return 'ink';
  if (disc(ax - 0.12, w - 0.02, 0.15, 0.09) < 0) return 'gold';
  if (stroke(ax, w, [0, -0.07, 0.14, -0.11, 0.28, -0.06], 0.032) < 0) return 'ink';
  if (disc(x, w + 0.27, 0.19, 0.17) < 0) return w > -0.24 && abs(ax - 0.1) < 0.035 ? 'white' : w > -0.26 ? 'red' : 'pink';
  if (disc(x, w + 0.27, 0.235, 0.215) < 0) return 'ink';
  if (min(stroke(ax, w, [0.28, 0.0, 0.58, 0.08], 0.016), stroke(ax, w, [0.28, -0.05, 0.6, -0.06], 0.016)) < 0) return 'ink';
  if (disc(ax - 0.36, w + 0.24, 0.1, 0.13) < 0) return 'gold';
  if (disc(ax - 0.38, w + 0.24, 0.15, 0.18) < 0) return 'teal';
  if (ax < 0.1 && w > 0) return 'pink';
  if (w > 0.36 + 0.2 * (0.5 - ax)) return 'pink';
  if (ax > 0.6 && sin(w * 14) > 0.3) return w > 0 ? 'red' : 'teal';
  return 'skin';
}, CANVAS_OPEN, (x, y, z, p, ax, front) => (front && [0.36, 0.58, 0.8].some((q) => abs(p - q + 0.45 * ax - 0.02) < 0.035 && ax < 0.17) ? 'teal' : undefined));
const canvasgoddess = canvasMask({ skin: '#f6f0e6', neck: '#e06028', ink: '#22222a', gold: '#d09c2c', red: '#c83440', blue: '#3c94a8', pink: '#f49880', white: '#faf6f0' }, (x, w, ax) => {
  if (disc(x + 0.3, w - 0.62, 0.13) < 0) return 'red';
  if (w > 0.6 - 0.62 * canvasEase(0.36, 0.7, x) - 0.1 * canvasEase(0.5, 0.7, -x)) return 'ink';
  if (disc(ax - 0.31, w - 0.14, 0.055) < 0) return 'ink';
  if (stroke(ax, w, [0.12, 0.15, 0.3, 0.215, 0.5, 0.17], 0.026) < 0) return 'ink';
  if (disc(ax - 0.31, w - 0.13, 0.15, 0.065) < 0) return 'white';
  if (disc(ax - 0.32, w - 0.27, 0.19, 0.095) < 0) return 'blue';
  if (stroke(ax, w, [0.13, 0.4, 0.3, 0.46, 0.52, 0.38], 0.024) < 0) return 'ink';
  if (stroke(ax, w, [0.055, 0.2, 0.05, 0.0, 0.09, -0.1, 0, -0.13], 0.018) < 0) return 'ink';
  if (disc(ax - 0.44, w + 0.06, 0.19, 0.17) < 0 && disc(ax - 0.38, w - 0.04, 0.2, 0.17) > 0) return 'pink';
  if (disc(ax - 0.05, w + 0.36, 0.1, 0.055) < 0) return abs(w + 0.36) < 0.014 ? 'ink' : 'red';
  if (stroke(ax, w, [0, -0.5, 0.05, -0.49], 0.018) < 0) return 'ink';
  return 'skin';
}, CANVAS_OPEN);
const canvasheart = (a, b, r) => { const p = abs(a) / r, q = b / r; return min(disc(p - 0.45, q - 0.3, 0.55), max(p * 0.75 + abs(min(q, 9)) * 0.62 - 0.72, q - 0.4)) * r; };
const canvasbunny = { paints: { ink: '#2a2628', white: '#f4f0ec', gold: '#ecb42c', pink: '#e8648c', rose: '#dc5c60', green: '#8cc83c', blue: '#4888b8' }, mark(x, y, z) {
  const ax = abs(x), top = z > 0.96, side = !top && ax > abs(y);
  const u = side ? y : x, w = top ? y - 0.03 : -0.72 - (0.98 - z);
  if (!side) {
    const a = abs(u);
    if (w > -0.95) {
      const ear = max(disc(a - 0.15, w - 0.52, 0.1, 0.28), 0.22 - w), head = min(disc(u, w - 0.06, 0.34, 0.33), disc(u, w + 0.16, 0.24, 0.18));
      if (disc(a - 0.13, w - 0.13, 0.045, 0.055) < 0 || disc(u, w + 0.08, 0.065, 0.045) < 0 || stroke(a, w, [0, -0.1, 0.02, -0.18, 0.12, -0.2], 0.018) < 0) return 'ink';
      if (disc(a - 0.13, w - 0.12, 0.09, 0.1) < 0) return 'white';
      if (disc(a - 0.14, w - 0.13, 0.15, 0.14) < 0) return 'gold';
      if (disc(a - 0.24, w + 0.08, 0.075) < 0) return 'pink';
      if (disc(a - 0.15, w - 0.5, 0.03, 0.18) < 0) return 'ink';
      if (min(head, ear) < 0) return 'white';
      if (min(head, ear) < 0.05) return 'ink';
      const ruff = max(a - 0.46 - 0.4 * (-0.3 - w), w + 0.3, -0.62 + 0.06 * sin(u * 30) - w);
      if (ruff < 0) return 'white';
      if (ruff < 0.04) return 'ink';
    }
  }
  for (const [c, a, b, r] of side ? [['green', -0.1, -0.96, 0.17], ['pink', 0.42, -0.86, 0.15], ['blue', -0.5, -1.36, 0.22], ['gold', 0.4, -1.4, 0.17]] : [['rose', -0.36, -1.16, 0.18], ['green', 0.16, -1.4, 0.15], ['gold', 0.6, -1.12, 0.15], ['blue', 0.62, -1.5, 0.14], ['pink', -0.52, 0.42, 0.12], ['gold', 0.54, 0.3, 0.11]]) {
    const d = canvasheart(u - a, w - b, r);
    if (d < 0) return c;
    if (d < 0.04) return 'ink';
  }
} };

// Thi Bull: a rainbow fringe; painted flowers; stars and flowers round the eye.
const thibullflower = (x, v, a, b, r) => { const p = hypot(x - a, v - b), t = atan2(x - a, v - b); return p - r * (0.72 + 0.28 * cos(t * 5)); };
const thibullrainbow = { paints: { plum: '#743c94', blue: '#2c50b0', green: '#54ac3c', gold: '#f8cc20', amber: '#f0842c', red: '#e04834' }, mark(x, y, z, m) {
  if (m !== 'hair' || y > 0.55) return;
  const a = atan2(x + 0.05, 1.3 - V(y, z));
  return ['plum', 'blue', 'green', 'gold', 'amber', 'red'][max(0, min(5, floor((a + 0.72) / 0.24)))];
} };
const thibullturns = face({ pink: '#dc4c94', gold: '#f4cc3c', green: '#8cc468', violet: '#a46cc8' }, (x, v, ax, m) => {
  if (m === 'paw') { const d = thibullflower(ax, v, 0.86, -0.62, 0.15); return d < -0.1 ? 'gold' : d < 0 ? 'pink' : undefined; }
  if (m === 'ear') return sin(v * 26) > 0.5 ? 'gold' : undefined;
  if (m !== 'body') return;
  if (thibullflower(x, v, 0.24, 0.26, 0.085) < 0) return 'pink';
  if (thibullflower(x, v, 0.22, 0.02, 0.075) < 0) return 'violet';
  if (thibullflower(x, v, 0.42, 0.3, 0.07) < 0) return 'green';
});
const thibullsweet = face({ teal: '#4cbcb0', pink: '#f07ca8', gold: '#f0dc50' }, (x, v, ax, m) => {
  if (m === 'hair') return v > 0.92 + 0.08 * sin(x * 22) ? 'teal' : undefined;
  if (m === 'pupil') return disc(ax - 0.56, v + 0.08, 0.05) < 0 ? 'gold' : undefined;
  if (m !== 'body') return;
  if (min(thibullflower(x, v, 0.24, 0.24, 0.08), thibullflower(x, v, 0.36, 0.04, 0.07), thibullflower(x, v, -0.36, 0.28, 0.06)) < 0) return 'pink';
  if (min(thibullflower(x, v, 0.2, 0.06, 0.065), thibullflower(x, v, 0.4, 0.26, 0.065), disc(ax - 0.62, v + 0.02, 0.27, 0.29)) < 0) return 'teal';
});

/** Laser: a bolt on the crown of the cap. */
const unifluidbolt = face({ bolt: '#48c4cc' }, (x, v, ax, m) => (m === 'hat' && poly(x, v, [0.52, 0.96, 0.4, 0.78, 0.52, 0.78, 0.3, 0.6, 0.66, 0.84, 0.54, 0.84, 0.72, 0.98]) < 0.01 ? 'bolt' : undefined), -0.6);

/** Death Eater: pale racing stripes on the brim, and drips of red. */
const unifluidstripes = face({ pale: '#a8a6a8' }, (x, v, ax, m) => (m === 'brim' && (abs(x - 0.16) < 0.045 || abs(x - 0.33) < 0.07 || abs(x - 0.52) < 0.05) ? 'pale' : undefined));

/** Ronald: the arches on both ear pads. */
const unifluidarch = { paints: { gold: '#f0bc28' }, mark(x, y, z, m) { return m === 'emblem' && abs(hypot((abs(y - 0.02) - 0.085) / 0.085, max(0, z - 0.6) / 0.2 + (z < 0.6 ? 0 : 0)) - 1) < 0.35 && z > 0.42 ? 'gold' : undefined; } };

/** Hazard: warning stripes over the crown and brim. */
const unifluidhazard = { paints: { acid: '#a4dc30' }, mark(x, y, z, m) { return m === 'hat' && z > 0.35 && ((abs(x) * 1.0 + y * 1.4 + 9) * 1.55) % 1 < 0.42 ? 'acid' : undefined; } };

/** Peach: round blushes on the face of the hood. */
const teemoblush = face({ blush: '#e0809c' }, (x, v, ax, m) => (m === 'body' && disc(ax - 0.62, v - 0.46, 0.1) < 0 ? 'blush' : undefined));

/** Potterhead: round glasses and a scar like a bolt. */
const basilikornwizard = face({ wire: '#1c1a1e', scar: '#d8602c' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'muzzle') return;
  if (abs(disc(ax - 0.6, v, 0.29, 0.29)) < 0.03 || (ax < 0.33 && abs(v - 0.06) < 0.025)) return 'wire';
  if (m === 'face' && poly(x, v, [-0.2, 0.3, -0.06, 0.34, -0.1, 0.24, -0.02, 0.24, -0.18, 0.08, -0.13, 0.19, -0.22, 0.19]) < 0.005) return 'scar';
});

/** Syntherine: tiger stripes down the unicorn's face. */
const basilikornstripes = face({ ink: '#282030' }, (x, v, ax, m) => ((m === 'face' || m === 'muzzle') && abs(abs(ax - 0.3 - 0.12 * v * v) - 0.1) < 0.034 && v > -0.6 ? 'ink' : undefined));

/** Vesuvius: lava in the cracks. */
const basilikornlava = face({ lava: '#f48c1c', black: '#2a282c' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'muzzle') return;
  const d = min(stroke(x, v, [-0.72, 0.3, -0.42, 0.24, -0.3, 0.32, -0.12, 0.3], 0), stroke(x, v, [-0.34, -0.12, -0.26, -0.26, -0.3, -0.4, -0.2, -0.5], 0), stroke(x, v, [0.28, 0.36, 0.42, 0.18, 0.4, 0.0, 0.54, -0.16, 0.5, -0.4], 0));
  return d < 0.036 ? 'lava' : d < 0.062 ? 'black' : undefined;
});

/** Seraph: three red claw marks across the forehead. */
const basilikornclaws = face({ red: '#d02c20' }, (x, v, ax, m) => (m === 'face' && stroke(x, v, [-0.42, 0.02, -0.3, 0.14, -0.24, 0.32], 0.026) * stroke(x, v, [-0.3, -0.06, -0.16, 0.08, -0.1, 0.28], 0.026) * stroke(x, v, [-0.16, -0.08, -0.03, 0.06, 0.02, 0.24], 0.026) < 0 ? 'red' : undefined));

/** Viridian: gold leaf rubbed along the seam. */
const cornusagold = face({ gold: '#d8b05c' }, (x, v, ax, m) => (m === 'body' && abs(v - 0.16 + 0.3 * x * x) < 0.12 && ax < 0.7 && noise(x * 15, v * 15, 1, 5) > 0.62 ? 'gold' : undefined));

/** Seraph: black flecks above the muzzle and under the eyes. */
const cornusaspots = face({ ink: '#2a2422' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const i = floor(x * 9), j = floor(v * 9), h = noise(i * 5.7, j * 3.9, 1, 3);
  if ((v > 0.32 || (ax > 0.42 && v < 0.0 && v > -0.3)) && hypot(x * 9 - i - 0.3 - 0.4 * h, v * 9 - j - 0.5) < 0.2 + 0.3 * h) return 'ink';
});

/** Dark Eva: glowing red circuits cut into the blue plates. */
const automatoncircuit = face({ red: '#c84c34' }, (x, v, ax, m) => (m === 'plate' && min(abs(abs(x - 0.36) - 0.14) + (v > 0.42 && v < 0.6 ? 0 : 9), stroke(x, v, [0.62, 0.42, 0.7, 0.3, 0.86, 0.3, 0.92, 0.5], 0), stroke(x, v, [0.2, 0.9, 0.34, 1.0, 0.6, 1.0], 0), stroke(x, v, [0.86, 0.66, 0.94, 0.9], 0)) < 0.026 ? 'red' : undefined), -0.5);

/** Porcelain: brushed blue waves on the plates, cheek and jaw. */
const automatonporcelain = face({ blue: '#4c88cc' }, (x, v, ax, m) => {
  if (m === 'plate' && v > 0.2 && v < 0.46 && x > 0.3 && ((x * 6 + v * 5 + 9) % 1 < 0.3 || (x * 6 - v * 5 + 9) % 1 < 0.22)) return 'blue';
  if (m === 'plate' && v > 0.92 && abs(sin(x * 13) * 0.04 + v - 1.0) < 0.024) return 'blue';
  if (m === 'skin' && min(stroke(x, v, [0.12, -0.1, 0.3, -0.18, 0.5, -0.14], 0.022), abs(hypot(x - 0.36, v + 0.36) - 0.07) - 0.018) < 0) return 'blue';
}, -0.5);

// --- Latrialum's clear tops. u and w run from -1 to 1 across them.
const imperialSheet = (paints, draw, from = 'glass') => ({
  paints: Object.fromEntries(Object.entries(paints).map(([k, f]) => [k, typeof f === 'string' ? { c: f, matte: true } : { matte: true, ...f }])),
  mark(x, y, z, m) { return m === from ? draw(x / 0.69, (y - 0.06) / 0.71) : undefined; },
});
const imperialFog = (u, w, s) => noise(u + 7, w + 7, 1, s) * 0.6 + noise(u * 2.3 + 7, w * 2.3 + 7, 2, s + 3) * 0.28 + noise(u * 5 + 7, w * 5 + 7, 3, s + 5) * 0.12;
/** Thin bright lines where the fog folds over: 0 on a line. */
const imperialVein = (u, w, k, s) => abs(2 * imperialFog(u * k, w * k, s) - 1);
/** How deep a point lies in a trail of points u, w, radius: 1 on its middle line, 0 at its edge. */
const imperialTrail = (u, w, p) => {
  let best = -9;
  for (let i = p.length > 3 ? 3 : 0; i < p.length; i += 3) {
    const j = max(0, i - 3), dx = p[i] - p[j], dy = p[i + 1] - p[j + 1], t = max(0, min(1, ((u - p[j]) * dx + (w - p[j + 1]) * dy) / (dx * dx + dy * dy + 1e-6)));
    best = max(best, 1 - hypot(u - p[j] - dx * t, w - p[j + 1] - dy * t) / (p[j + 2] + (p[i + 2] - p[j + 2]) * t));
  }
  return best;
};
const imperialTrails = (u, w, list) => { let d = -9; for (const p of list) d = max(d, imperialTrail(u, w, p)); return d; };
/** Trails with their edges blown about by amp. */
const imperialSmoke = (u, w, list, seed, amp) => imperialTrails(u + amp * 2 * (imperialFog(u * 2.4, w * 2.4, seed) - 0.5), w + amp * 2 * (imperialFog(u * 2.4 + 9, w * 2.4, seed + 1) - 0.5), list);
/** Torn leaf along trails: k sets how small the pieces are, gate how few. */
const imperialLeaf = (list, names, seed, k = 7, gate = 0.5) => (u, w) => {
  const d = imperialTrails(u, w, list); if (d < -0.5) return;
  const n = noise(u * k + 50, w * k + 50, 1, seed) * 0.55 + noise(u * k * 2.2 + 50, w * k * 2.2 + 50, 2, seed + 1) * 0.45;
  if (n < gate - 0.12 * min(d, 0.6)) return;
  return names[floor(noise(floor(u * 21) * 5.3 + 90, floor(w * 21) * 3.7 + 90, 3, seed + 2) * 97) % names.length];
};
/** Loose glitter, thickest in the middle of its trails. */
const imperialDust = (list, names, seed, much = 0.6) => (u, w) => {
  const d = imperialTrails(u, w, list); if (d < -0.7) return;
  const i = floor(u * 23), j = floor(w * 23), h = noise(i * 5.7 + 90, j * 3.9 + 90, 1, seed), g = noise(i * 3.1 + 90, j * 7.3 + 90, 2, seed);
  return h < 0.25 + much * 0.45 * (d + 0.7) ? names[floor(g * 197) % names.length] : undefined;
};

const platinum = { leaf: '#e6e8ee', dull: '#8d919c', dark: '#1c1d24' }, platinumMix = ['leaf', 'leaf', 'dull', 'leaf', 'dark'];
const destructionLeaf = imperialLeaf([[-0.35, 0.9, 0.3, -0.3, 0.45, 0.3, -0.55, 0.05, 0.34], [-0.3, 0.6, 0.2, 0.4, 0.75, 0.26]], platinumMix, 3, 6, 0.47);
const imperialdestruction = imperialSheet({ ...platinum, mist: '#4a5a72' }, (u, w) => destructionLeaf(u, w) ?? (imperialVein(u, w, 1.8, 4) < 0.07 && w < 0.2 ? 'mist' : undefined), 'top');
const serpentLeaf = imperialLeaf([[-0.5, 0.85, 0.16, 0.1, 0.75, 0.2, 0.65, 0.85, 0.16], [0.1, 0.7, 0.16, 0.25, 0.35, 0.18, 0.1, 0.1, 0.12], [-0.6, 0.3, 0.18, -0.35, -0.1, 0.26, -0.45, -0.4, 0.14]], platinumMix, 7, 6, 0.46);
const imperialserpent = imperialSheet({ ...platinum, vein: '#cfe4c8', deep: '#2f6a44' }, (u, w) => serpentLeaf(u, w) ?? (imperialVein(u, w, 1.7, 8) < 0.06 ? 'vein' : abs(w + 0.45 + 0.7 * (u - 0.1)) < 0.03 && u > -0.4 && u < 0.45 ? 'deep' : undefined), 'top');
const mistletoeLeaf = imperialLeaf([[-0.9, 0.55, 0.2, -0.6, 0.85, 0.22, 0.0, 0.7, 0.26, 0.5, 0.75, 0.12], [0.2, 0.25, 0.16, 0.25, 0.0, 0.1]], ['leaf', 'dark', 'dull', 'violet', 'dark'], 11, 10, 0.54);
const imperialmistletoe = imperialSheet({ ...platinum, violet: '#8a6cc0' }, mistletoeLeaf, 'top');
const indigoLeaf = imperialLeaf([[0.1, 0.95, 0.18, 0.02, 0.4, 0.16, 0.0, 0.1, 0.09], [-0.1, -0.35, 0.1, -0.15, -0.8, 0.12]], ['leaf', 'dark', 'leaf', 'violet'], 13, 9, 0.52);
const indigoVeins = [[-0.75, 0.2, 0.05, -0.62, -0.1, 0.07, -0.5, -0.5, 0.06, -0.15, -0.5, 0.07], [0.0, -0.1, 0.07, 0.35, -0.25, 0.07, 0.3, -0.7, 0.05, 0.15, -0.9, 0.05], [0.45, 0.8, 0.05, 0.4, 0.3, 0.07, 0.3, -0.2, 0.07]];
const imperialindigo = imperialSheet({ ...platinum, violet: '#b49af0', foam: '#b8dcf4', blue: '#2f86d8' }, (u, w) => { const m = indigoLeaf(u, w); if (m) return m; const d = imperialSmoke(u, w, indigoVeins, 5, 0.12); return d > 0.62 ? 'foam' : d > -0.8 ? 'blue' : undefined; }, 'top');
const vapourLeaf = imperialLeaf([[-0.7, 0.85, 0.2, 0.0, 0.8, 0.22, 0.65, 0.85, 0.16], [-0.6, 0.7, 0.24, -0.6, 0.2, 0.28, -0.55, -0.2, 0.2], [0.55, 0.6, 0.16, 0.6, 0.15, 0.14]], ['dark', 'dark', 'leaf', 'dark', 'dull'], 17, 6, 0.46);
const imperialvapour = imperialSheet({ ...platinum, mist: '#c4cccc' }, (u, w) => vapourLeaf(u, w) ?? (imperialVein(u, w, 2, 3) < 0.07 && w < 0.1 ? 'mist' : undefined), 'top');

const serenicFoil = { black: '#101c22', teal: '#2cc0b8', violet: '#a07ae4', pale: '#d2f2f0' };
const vitriolBits = imperialLeaf([[-0.5, 0.75, 0.3, 0.1, 0.45, 0.4, 0.55, 0.65, 0.4], [-0.3, 0.3, 0.28, 0.4, 0.05, 0.3]], ['black', 'black', 'teal', 'pale', 'black', 'violet'], 21, 9, 0.52);
const serenicvitriol = imperialSheet({ ...serenicFoil, mist: '#5fa8b4' }, (u, w) => vitriolBits(u, w) ?? (imperialVein(u, w, 1.8, 6) < 0.05 ? 'mist' : undefined), 'top');
const solusBits = imperialLeaf([[-0.6, 0.8, 0.22, 0.0, 0.8, 0.28, 0.25, 0.6, 0.18], [0.0, 0.7, 0.26, -0.05, 0.3, 0.22, -0.25, -0.2, 0.14]], ['black', 'black', 'teal', 'black', 'violet'], 23, 8, 0.5);
const serenicsolus = imperialSheet({ ...serenicFoil, vein: '#d8f29a', deep: '#3f8f10' }, (u, w) => { const m = solusBits(u, w); if (m) return m; const r = imperialVein(u, w, 2, 9); return r < 0.06 ? 'vein' : r > 0.44 ? 'deep' : undefined; }, 'top');
const galeBits = imperialLeaf([[-0.1, 0.95, 0.16, -0.1, 0.45, 0.24, -0.3, 0.0, 0.14], [0.0, 0.6, 0.16, 0.2, 0.15, 0.14, 0.42, 0.2, 0.08], [0.05, 0.1, 0.1, 0.02, -0.65, 0.1]], ['black', 'black', 'black', 'black', 'teal'], 25, 7, 0.48);
const serenicgale = imperialSheet({ ...serenicFoil, vein: '#a8f0e6' }, (u, w) => galeBits(u, w) ?? (imperialVein(u, w, 1.6, 12) < 0.05 && w < 0.2 ? 'vein' : undefined), 'top');
const plasmaBits = imperialLeaf([[0.1, 0.8, 0.2, 0.05, 0.45, 0.16], [-0.35, -0.3, 0.12, -0.4, -0.75, 0.14]], ['violet', 'pale', 'violet', 'teal'], 27, 9, 0.5);
const serenicplasma = imperialSheet({ ...serenicFoil, foam: '#c4d6e6', haze: '#46617e' }, (u, w) => { const m = plasmaBits(u, w); if (m) return m; const r = imperialVein(u * 0.7 + w * 0.4, w * 1.2 + u * 0.5, 1.4, 14); return r < 0.05 ? 'foam' : r < 0.17 ? 'haze' : undefined; }, 'top');
const coreBits = imperialLeaf([[-0.05, 0.9, 0.3, 0.1, 0.6, 0.26, 0.02, 0.05, 0.16], [0.4, 0.5, 0.1, 0.4, 0.2, 0.06], [-0.35, -0.2, 0.06, -0.62, -0.42, 0.1]], ['black', 'black', 'teal', 'black'], 29, 9, 0.52);
const sereniccore = imperialSheet({ ...serenicFoil, vein: '#d8efe8' }, (u, w) => coreBits(u, w) ?? (imperialVein(u, w, 1.7, 15) < 0.05 ? 'vein' : undefined), 'top');

const cataclysmCoal = { coal: '#141318', glint: '#4a4a58' }, cataclysmMix = ['coal', 'coal', 'coal', 'glint'];
const cataclysmicglacier = imperialSheet(cataclysmCoal, imperialLeaf([[-0.7, 0.85, 0.2, 0.1, 0.75, 0.32, 0.8, 0.7, 0.34], [0.2, 0.6, 0.4, 0.15, 0.1, 0.3, 0.05, -0.55, 0.14]], cataclysmMix, 31, 6, 0.46), 'top');
const strikerCoal = imperialLeaf([[-0.05, 0.95, 0.24, 0.1, 0.5, 0.36, 0.4, 0.2, 0.26], [-0.05, 0.4, 0.2, -0.15, -0.2, 0.18, 0.0, -0.9, 0.12]], cataclysmMix, 33, 9, 0.5);
const cataclysmicessence = imperialSheet({ ...cataclysmCoal, vein: '#86c4e8', deep: '#0a3f86' }, (u, w) => { const m = strikerCoal(u, w); if (m) return m; const r = imperialVein(u, w, 1.8, 16); return r < 0.05 ? 'vein' : r > 0.45 ? 'deep' : undefined; }, 'top');
const baneCoal = imperialLeaf([[-0.55, 0.8, 0.3, -0.2, 0.3, 0.36, 0.15, -0.3, 0.26]], cataclysmMix, 35, 11, 0.48), baneDust = imperialDust([[-0.7, 0.7, 0.8, 0.3, -0.5, 0.9]], ['smoke', 'coal'], 36, 0.12);
const cataclysmicbane = imperialSheet({ ...cataclysmCoal, smoke: '#77706a' }, (u, w) => baneCoal(u, w) ?? baneDust(u, w), 'top');
const ioCoal = imperialLeaf([[0.75, 0.85, 0.3, 0.4, 0.4, 0.34, -0.1, 0.1, 0.24, -0.35, -0.1, 0.2]], cataclysmMix, 37, 10, 0.5);
const cataclysmicio = imperialSheet({ ...cataclysmCoal, lime: '#b8c04a', olive: '#6a7630', night: '#10140e' }, (u, w) => {
  if (hypot(u - 0.55, w + 0.45) < 0.26 || hypot(u + 0.5, w + 0.62) < 0.11) return 'night';
  const r = imperialVein(u * 0.7 + 0.4 * w, w - 0.4 * u, 2.2, 18); return ioCoal(u, w) ?? (r < 0.06 ? 'lime' : r < 0.24 ? 'olive' : undefined);
}, 'top');
const eveCoal = imperialLeaf([[0.1, 0.95, 0.12, 0.05, 0.6, 0.14, 0.05, 0.3, 0.26, -0.2, 0.05, 0.28], [-0.55, 0.2, 0.08, -0.2, 0.25, 0.12], [-0.2, -0.1, 0.18, -0.12, -0.5, 0.08]], cataclysmMix, 39, 8, 0.47);
const cataclysmiceve = imperialSheet({ ...cataclysmCoal, vein: '#f8d8dc' }, (u, w) => eveCoal(u, w) ?? (imperialVein(u, w, 1.8, 19) < 0.05 ? 'vein' : undefined), 'top');

const cursedFoil = { black: '#1e1016', red: '#c01a26', ember: '#f0583c' };
const midnightBits = imperialLeaf([[-0.3, 0.75, 0.2, 0.2, 0.7, 0.3, 0.65, 0.45, 0.24], [0.6, 0.35, 0.16, 0.55, -0.2, 0.22]], ['red', 'red', 'ember', 'red', 'black'], 41, 9, 0.51);
const cursedmidnight = imperialSheet({ ...cursedFoil, mist: '#4e6076' }, (u, w) => midnightBits(u, w) ?? (imperialVein(u, w, 1.6, 20) < 0.06 ? 'mist' : undefined), 'top');
const cursedWineBits = imperialLeaf([[-0.1, 0.95, 0.22, 0.0, 0.5, 0.26, -0.12, 0.05, 0.22, -0.1, -0.4, 0.16]], ['red', 'ember', 'red', 'black', 'red'], 43, 9, 0.51);
const cursedwine = imperialSheet({ ...cursedFoil, silk: '#8c1a3c', spot: '#ee9ab0' }, (u, w) => (hypot(u - 0.62, w + 0.55) < 0.08 ? 'spot' : cursedWineBits(u, w) ?? (imperialVein(u, w, 2, 21) < 0.07 ? 'silk' : undefined)), 'top');
const majorelleBits = imperialLeaf([[0.1, 0.95, 0.22, 0.02, 0.5, 0.26], [0.0, 0.25, 0.28, 0.05, -0.15, 0.28, -0.02, -0.8, 0.18]], ['black', 'black', 'black', 'red', 'black'], 45, 9, 0.55);
const cursedmajorelle = imperialSheet({ ...cursedFoil, vein: '#c0dcf0', deep: '#4680b8' }, (u, w) => { const m = majorelleBits(u, w); if (m) return m; const r = imperialVein(u, w, 2.2, 22); return r < 0.07 ? 'vein' : r > 0.42 ? 'deep' : undefined; }, 'top');
const heartBits = imperialLeaf([[0.0, 0.95, 0.3, -0.05, 0.6, 0.24, 0.15, 0.3, 0.32, 0.0, -0.05, 0.26, 0.02, -0.75, 0.14]], ['black', 'black', 'red', 'black', 'black'], 47, 7, 0.51);
const cursedlovestruck = imperialSheet({ ...cursedFoil, vein: '#f4c8c8' }, (u, w) => heartBits(u, w) ?? (imperialVein(u, w, 2, 23) < 0.06 ? 'vein' : undefined), 'top');
const redemptionBits = imperialLeaf([[0.05, 0.95, 0.2, -0.05, 0.4, 0.24, -0.12, -0.1, 0.22, -0.12, -0.8, 0.16]], ['black', 'red', 'black', 'black', 'black'], 49, 10, 0.55);
const cursedredemption = imperialSheet({ ...cursedFoil, vein: '#c8baf0', deep: '#5a3cae' }, (u, w) => { const m = redemptionBits(u, w); if (m) return m; const r = imperialVein(u, w, 1.9, 24); return r < 0.07 ? 'vein' : r > 0.44 ? 'deep' : undefined; }, 'top');

// --- Latrialum: Seiche. Waves dyed from left to right, and stains on the moon.
const seichePride = ['violet', 'blue', 'green', 'gold', 'orange', 'red'];
const seicheunity = { paints: { violet: '#7a4cc8', blue: '#4ab4dc', green: '#7fae58', gold: '#d0b428', orange: '#ec7a4c', red: '#cc2038', stain: '#a86a08' }, mark(x, y, z, m) {
  if (m === 'moon') return noise(x * 10 + 9, y * 10 + 9, 1, 4) > 0.62 ? 'stain' : undefined;
  if (m !== 'wave') return;
  const u = x / 0.69, w = (y - 0.06) / 0.71;
  return u < -0.32 ? seichePride[w > -0.5 - 0.35 * max(0, u + 0.6) * 3 || u > -0.52 ? 1 : 0] : u < 0.0 && w < -0.84 ? 'green' : u < 0.27 && w < -0.3 ? 'gold' : (w > -0.22 || u > 0.735) ? 'red' : 'orange';
} };
const seicheStain = (c, seed, much, glass) => ({ paints: { stain: { c, matte: true }, ...glass }, mark(x, y, z, m) {
  if (m === 'moon') return noise(x * 10 + 9, y * 10 + 9, 1, seed) > much ? 'stain' : undefined;
  if (m === 'glass' && glass) { const r = imperialVein(x * 1.4, y * 1.4, 1.8, seed); return r < 0.06 ? 'vein' : undefined; }
} });
const seicheroasted = seicheStain('#b06a10', 6, 0.55, { vein: { c: '#a8662a', matte: true } }), seicheore = seicheStain('#8fe6da', 8, 0.6), seichemoon = seicheStain('#7af0ee', 5, 0.7, { vein: { c: '#2a62c8', matte: true } }), seichenight = seicheStain('#a81a30', 9, 0.68);

// --- Latrialum: Ouroboros. A ring stirred by hand: cu, cw, radius, half its thickness, and where it is thickest.
const ouroborosBand = (u, w, [cu, cw, R, t, turn, seed]) => {
  const p = u - cu, q = (w - cw) * 1.03, a = atan2(q, p), d = hypot(p, q) - R - 0.05 * sin(2 * a + seed) - 0.05 * (imperialFog(p * 3, q * 3, seed) - 0.5);
  return [1 - abs(d) / (t * (0.75 + 0.45 * cos(a - turn))), d / t, a];
};
const sparta = [0.0, 0.2, 0.44, 0.13, 1.2, 1], spartaTail = [[0.02, 0.7, 0.05, 0.2, 0.74, 0.04, 0.36, 0.6, 0.03], [0.1, 0.62, 0.04, 0.42, 0.5, 0.05]];
const ourosparta = imperialSheet({ ring: '#f0e8e2', fold: '#c9a8a4', stain: '#4c0a12' }, (u, w) => {
  const [b, r, a] = ouroborosBand(u, w, sparta);
  if (b > 0 || imperialTrails(u, w, spartaTail) > 0) return noise(a * 4 + 9, r * 2.5 + 9, 1, 3) > 0.62 ? 'fold' : 'ring';
  if (imperialVein(u, w, 2.2, 25) < 0.07) return 'stain';
});
const cloverRings = [[0.0, 0.22, 0.4, 0.05, 2.4, 2], [0.07, 0.17, 0.3, 0.045, 3.4, 4], [-0.08, 0.2, 0.33, 0.035, 0, 6]], cloverSpray = imperialDust([[-0.2, 0.7, 0.3, 0.5, 0.4, 0.3, 0.4, -0.05, 0.2], [-0.4, 0.4, 0.2, -0.3, -0.1, 0.15]], ['spray', 'mist'], 51, 0.34);
const ouroclover = imperialSheet({ ring: '#eef4ea', spray: '#a9d8b4', mist: '#3f9a5c', deep: '#07341c' }, (u, w) => {
  for (const r of cloverRings) if (ouroborosBand(u, w, r)[0] > 0) return 'ring';
  return cloverSpray(u, w) ?? (imperialVein(u, w, 1.4, 26) > 0.42 ? 'deep' : undefined);
});
const holeSpray = imperialDust([[-0.5, 0.65, 0.2, 0.0, 0.75, 0.2, 0.45, 0.5, 0.2], [-0.5, 0.1, 0.24, 0.0, -0.12, 0.14, 0.4, 0.1, 0.2]], ['spray', 'mist', 'mist'], 53, 0.2);
const ourohole = imperialSheet({ ring: '#dd97a0', fold: '#9c5a66', ink: '#0f0d10', spray: '#e8c4c8', mist: '#7e5a62' }, (u, w) => {
  const p = u + 0.06, q = w - 0.3, d = hypot(p, q), a = atan2(q, p);
  if (hypot(p - 0.03, q + 0.01) < 0.15) return 'ink';
  if (d < 0.46 + 0.03 * sin(3 * a)) { const s = ((d * 9 + a / 2.1 + 0.8 * noise(p * 5 + 9, q * 5 + 9, 1, 5)) % 1 + 1) % 1; return s < 0.2 ? 'fold' : d > 0.3 && s > 0.72 && a > -2 && a < 1.4 ? 'ink' : 'ring'; }
  return d < 0.95 ? holeSpray(u, w) : undefined;
});
const ouroquasar = imperialSheet({ ring: '#17141a', fold: '#4a444c', vein: '#fbe8ea' }, (u, w) => {
  const [b, r, a] = ouroborosBand(u, w, [0.0, 0.32, 0.34, 0.15, 2.6, 8]);
  if (b > 0) return noise(a * 5 + 9, r * 2 + 9, 1, 6) > 0.7 ? 'fold' : 'ring';
  if (imperialVein(u, w, 1.5, 27) < 0.05) return 'vein';
});
const terrorCurls = [[0.045, 0.12, 0.3, 0.2, 0.42, 0.32, 0.34, 0.3, 0.16, 0.12, 0.08, -0.02, 0.22, 0.02, 0.46, 0.2, 0.56], [0.045, 0.2, 0.62, -0.1, 0.66, -0.35, 0.5, -0.2, 0.3, -0.12, 0.05, 0.1, -0.12, 0.35, -0.1, 0.48, 0.12, 0.44, 0.45, 0.2, 0.62], [0.035, -0.62, 0.32, -0.45, 0.46, -0.25, 0.3, -0.5, 0.22]];
const ouroterror = imperialSheet({ ring: '#d2cc8e', edge: '#f2e8f4', deep: '#6a0a6c', silk: '#e050d8' }, (u, w) => {
  let d = 9; for (const p of terrorCurls) d = min(d, stroke(u, w, p.slice(1), p[0]));
  d += 0.05 * (noise(u * 9 + 9, w * 9 + 9, 1, 7) - 0.5);
  if (d < 0) return 'ring'; if (d < 0.05) return noise(u * 7 + 9, w * 7 + 9, 2, 7) > 0.5 ? 'edge' : undefined;
  const r = imperialVein(u, w, 1.4, 28); return r < 0.035 ? 'silk' : r > 0.44 ? 'deep' : undefined;
});

// --- Latrialum: Empyrean. Glitter in drifts, with a thread of silver where it settled.
const bloodDrift = [[-0.9, 0.85, 0.14, -0.4, 0.5, 0.16, -0.45, 0.2, 0.2, -0.15, -0.25, 0.22, 0.4, -0.3, 0.26, 0.85, -0.15, 0.2], [0.0, 0.6, 0.2, 0.5, 0.7, 0.34], [0.35, -0.4, 0.26, 0.2, -0.85, 0.24, 0.7, -0.8, 0.3]];
const bloodThread = [[-0.85, 0.95, 0.04, -0.4, 0.5, 0.05, 0.1, 0.6, 0.06, 0.3, 0.3, 0.05, -0.2, 0.05, 0.08, -0.25, -0.2, 0.04], [0.75, -0.05, 0.07, 0.35, -0.3, 0.05, 0.0, -0.6, 0.08, 0.05, -0.9, 0.06, 0.8, -0.95, 0.04]], bloodDust = imperialDust(bloodDrift, ['red', 'dark', 'rose', 'dark', 'red'], 61, 0.32);
/** A thread of silver that frays into grey and breaks. */
const empyreanThread = (list, seed) => (u, w) => { const d = imperialSmoke(u, w, list, seed, 0.09); if (d < -0.3) return; const h = noise(u * 11 + 60, w * 11 + 60, 1, seed); return h + 0.35 * d > 0.62 ? 'silver' : h + 0.35 * d > 0.36 ? 'grey' : undefined; };
const bloodSilver = empyreanThread(bloodThread, 6), empyreanblood = imperialSheet({ silver: '#ece4e6', grey: '#8c7c82', red: '#c01e3c', rose: '#e8707e', dark: '#640c1e' }, (u, w) => bloodSilver(u, w) ?? bloodDust(u, w));
const pandoraDust = imperialDust([[-0.8, 0.9, 0.4, -0.75, 0.0, 0.34], [0.75, 0.3, 0.26, 0.6, -0.5, 0.26], [-0.6, 0.6, 0.4, 0.0, 0.3, 0.3], [-0.5, -0.6, 0.24, 0.4, -0.8, 0.2]], ['teal', 'blue', 'deep', 'deep'], 63, 0.24);
const pandoraThread = [[-0.55, 0.0, 0.03, -0.45, -0.35, 0.07, -0.65, -0.65, 0.05, -0.2, -0.7, 0.07, 0.0, -0.35, 0.08, 0.1, 0.0, 0.05, 0.55, 0.12, 0.05], [0.58, 0.1, 0.05, 0.5, -0.25, 0.05, 0.62, -0.6, 0.04], [-0.35, -0.3, 0.05, -0.1, -0.15, 0.05]];
const pandoraSilver = empyreanThread(pandoraThread, 8), empyreanpandora = imperialSheet({ silver: '#e0eaf0', grey: '#7c94a8', teal: '#2c98b8', blue: '#205a9c', deep: '#123e66' }, (u, w) => pandoraSilver(u, w) ?? pandoraDust(u, w));
const chalcidDust = imperialDust([[-0.85, 0.8, 0.24, -0.4, 0.6, 0.2, 0.2, 0.6, 0.2, 0.65, 0.35, 0.24, 0.6, -0.2, 0.17, 0.4, -0.6, 0.17], [-0.5, 0.3, 0.12, -0.65, -0.1, 0.14, -0.5, -0.4, 0.12], [-0.1, -0.7, 0.14, 0.2, -0.65, 0.18, 0.15, -0.95, 0.16], [0.7, -0.75, 0.14, 0.75, -0.95, 0.1]], ['teal', 'gold', 'teal', 'mint', 'gold'], 65, 0.6);
const empyreanchalcis = imperialSheet({ teal: '#2f9c9c', gold: '#d89a5c', mint: '#92e6d4' }, chalcidDust);
const paradiseDust = imperialDust([[-0.1, 0.8, 0.2, 0.2, 0.5, 0.34, 0.25, 0.1, 0.2], [0.2, 0.75, 0.2, 0.9, 0.7, 0.14], [-0.35, 0.25, 0.13], [-0.7, -0.85, 0.16, -0.3, -0.5, 0.24, 0.05, 0.0, 0.2], [0.0, -0.6, 0.14, 0.7, -0.7, 0.14]], ['a', 'b', 'a', 'c', 'b'], 67, 0.72);
const empyreanparadise = imperialSheet({ lilac: '#b880e8', plum: '#7a44b4', blush: '#e8bcf2', ice: '#a4bcdc', slate: '#5c7098' }, (u, w) => { const m = paradiseDust(u, w); return m && (w + 0.3 * u > 0.1 ? { a: 'lilac', b: 'plum', c: 'blush' } : { a: 'ice', b: 'slate', c: 'ice' })[m]; });
const ayaDust = imperialDust([[-0.4, 0.8, 0.08, -0.35, 0.55, 0.1], [-0.3, 0.3, 0.22, 0.1, 0.35, 0.2], [0.05, 0.1, 0.1, 0.1, -0.4, 0.13], [-0.05, -0.7, 0.18, 0.5, -0.75, 0.24, 0.85, -0.7, 0.2]], ['red', 'rose', 'red', 'dark'], 69, 0.85);
const empyreanaya = imperialSheet({ red: '#c84a5a', rose: '#e8a0a6', dark: '#a0344a', haze: '#c4d2dc' }, (u, w) => ayaDust(u, w) ?? (imperialSmoke(u, w, [[-0.6, 0.6, 0.3, 0.2, 0.1, 0.4, 0.3, -0.5, 0.36]], 9, 0.2) > 0 ? 'haze' : undefined));

// --- Latrialum: Corrupted. Folds of dye eating into the milk.
const corruptedFolds = (list, ways, seed, amp = 0.14) => (u, w) => {
  for (let i = 0; i < list.length; i++) {
    const d = imperialSmoke(u, w, list[i], seed + i * 7, amp); if (d < 0) continue;
    const r = imperialVein(u, w, 3.2, seed + 3 + i); return ways[i][r < 0.13 ? 1 : r > 0.4 || d < 0.1 ? 2 : 0];
  }
};
const corruptediridium = imperialSheet({ pink: '#cc2a9c', lit: '#ec74c4', dark: '#86186c', blue: '#1a40b4', sky: '#4a74d8', navy: '#121c5c', wisp: '#c2d0e8' }, (u, w) => corruptedFolds([[[-0.9, 0.9, 0.3, -0.6, 0.3, 0.42, -0.5, -0.35, 0.26], [-0.5, 0.6, 0.4, 0.05, 0.6, 0.26], [-0.4, 0.1, 0.2, 0.0, 0.0, 0.1], [-0.3, -0.4, 0.14, -0.2, -0.65, 0.07]], [[0.0, 0.85, 0.24, 0.5, 0.75, 0.16, 0.8, 0.6, 0.08], [0.2, 0.55, 0.26, 0.6, 0.35, 0.13], [0.1, 0.3, 0.2, 0.45, 0.02, 0.17], [0.0, 0.0, 0.16, 0.05, -0.38, 0.1]]], [['pink', 'lit', 'dark'], ['blue', 'sky', 'navy']], 71)(u, w) ?? (imperialVein(u, w, 1.8, 30) < 0.04 && u > 0 && w < 0 ? 'wisp' : undefined));
const corruptedyutou = imperialSheet({ dye: '#6258c4', lit: '#948adc', dark: '#362e8c' }, corruptedFolds([[[-0.85, 1, 0.3, -0.8, 0.0, 0.3, -0.85, -0.95, 0.34], [-0.7, 0.7, 0.4, -0.1, 0.45, 0.45, 0.4, 0.4, 0.26], [0.1, 0.55, 0.2, 0.6, 0.72, 0.09], [-0.1, 0.2, 0.3, 0.1, -0.2, 0.22, 0.45, -0.1, 0.12], [-0.6, -0.1, 0.2, -0.55, -0.7, 0.12]]], [['dye', 'lit', 'dark']], 73));
const corruptedyuebing = imperialSheet({ dye: '#a81848', lit: '#d4547c', dark: '#5a0a28' }, corruptedFolds([[[-0.8, 0.8, 0.5, 0.0, 0.7, 0.5, 0.8, 0.8, 0.4], [-0.8, 0.2, 0.4, -0.75, -0.6, 0.4], [0.0, 0.5, 0.5, 0.3, 0.0, 0.42, 0.6, -0.2, 0.2], [0.8, 0.5, 0.3, 0.85, -0.1, 0.16], [-0.6, -0.5, 0.3, -0.25, -0.85, 0.18]]], [['dye', 'lit', 'dark']], 75, 0.12));
const corruptedfou = imperialSheet({ rose: '#ee9ca8', blush: '#f9ccd0', deep: '#cc7484', dye: '#6058b4', lit: '#a49cdc', dark: '#363080' }, corruptedFolds([[[-0.35, 0.6, 0.2, 0.2, 0.7, 0.3, 0.7, 0.75, 0.24], [0.1, 0.5, 0.26, 0.6, 0.1, 0.24, 0.75, 0.05, 0.12]], [[-0.85, -0.05, 0.1, -0.7, -0.5, 0.26, -0.75, -0.85, 0.2], [-0.45, 0.0, 0.07, -0.4, -0.5, 0.18], [-0.12, -0.15, 0.06, -0.2, -0.6, 0.16], [-0.7, -0.7, 0.28, 0.1, -0.75, 0.24, 0.3, -0.55, 0.12]]], [['rose', 'blush', 'deep'], ['dye', 'lit', 'dark']], 77));
const psychedelicCells = ['#3f8cc4', '#2fa886', '#d82c26', '#f0762a', '#f0c224', '#28b89a'];
const corruptedpsychedelic = imperialSheet({ ...Object.fromEntries(psychedelicCells.map((c, i) => ['c' + i, { c, flake: '#f4f4dc', density: 0.1 }])), line: '#141216' }, (u, w) => {
  const p = u + 0.16 * (imperialFog(u * 3, w * 3, 31) - 0.5), q = w + 0.16 * (imperialFog(u * 3 + 5, w * 3, 33) - 0.5);
  // Cells of colour, large and small, with black lines left between them.
  let a = 9, b = 9, k = 0; const g = 3.7, i0 = floor(p * g), j0 = floor(q * g);
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const s = i0 + i + 30, t = j0 + j + 30, d = hypot(p * g - i0 - i - noise(s * 17, t * 31, 1, 5), q * g - j0 - j - noise(s * 23, t * 13, 2, 5)); if (d < a) { b = a; a = d; k = noise(s * 7, t * 19, 3, 5); } else if (d < b) b = d; }
  if (b - a < 0.13) return 'line';
  const h = w + 0.7 * (k - 0.5); return hypot(u - 0.35, w + 0.25) < 0.3 ? 'c5' : h > 0.72 ? 'c0' : h > 0.35 ? (k > 0.62 ? 'c2' : 'c1') : h > -0.38 ? 'c2' : h > -0.66 ? 'c3' : 'c4';
});

// --- Latrialum: Encapsulated: Chaldea and Textured: Moiety. What drifts in the resin round them.
const chaldeaVeins = (paints, k, seed, wide = 0.05) => imperialSheet(paints, (u, w) => { const r = imperialVein(u, w, k, seed); return r < wide ? 'vein' : r > 0.43 && paints.deep ? 'deep' : undefined; });
const chaldeadark = chaldeaVeins({ vein: '#a02034', deep: '#1c0a30' }, 1.3, 34, 0.035), chaldeaalter = imperialSheet({ red: '#c41c20', deep: '#131a5c', vein: '#3a58c8' }, (u, w) => (imperialSmoke(u, w, [[0.3, 0.95, 0.16, 0.45, 0.7, 0.14], [0.95, -0.9, 0.18, 0.6, -0.4, 0.07, 0.75, -0.1, 0.04], [-0.9, -0.2, 0.05, -0.5, -0.5, 0.04], [-0.9, 0.7, 0.06, -0.6, 0.85, 0.05]], 35, 0.16) > 0 ? 'red' : u + w > 0.35 ? 'deep' : imperialVein(u, w, 1.8, 36) < 0.05 ? 'vein' : undefined));
const chaldeaswirl = chaldeaVeins({ vein: '#9a86f0', deep: '#3a2cae' }, 1.7, 37), chaldearedeemed = chaldeaVeins({ vein: '#e0d6f6' }, 2, 38, 0.06);
const moietysilk = (vein, deep, seed) => chaldeaVeins({ vein, deep }, 1.7, seed, 0.05);
const moietypearl = moietysilk('#bcd2ea', '#5a7cb0', 41), moietyxue = moietysilk('#d85a4c', '#5c0610', 42), moietylove = moietysilk('#f8d0d2', '#d87e88', 43), moietyroyal = moietysilk('#8a62dc', '#1c0a52', 44);
const moietymiku = { paints: { berry: { c: '#96204e', matte: true }, vein: { c: '#4fb8ae', matte: true }, deep: { c: '#07504a', matte: true } }, mark(x, y, z, m) {
  const u = x / 0.69, w = (y - 0.06) / 0.71;
  if (m === 'line') return (u < -0.56 && w > 0.56) || hypot(u + 0.34, w - 0.6) < 0.1 || (u > -0.26 && w > 0.57) || (u > -0.29 && w > 0.06 && w < 0.35) || (w < -0.02 && w > -0.27 && u < -0.36 && u + 2.4 * w < -0.7) || (u < -0.74 && w < -0.05 && w > -0.24) || hypot(u + 0.63, w + 0.48) < 0.1 || hypot(u + 0.78, w + 0.86) < 0.1 ? 'berry' : undefined;
  if (m === 'glass') { const r = imperialVein(u, w, 1.5, 45); return r < 0.05 ? 'vein' : r > 0.42 ? 'deep' : undefined; }
} };

// --- Latrialum: Retired: SeaCaps. Broken glass, and the thing that lies in it.
const seacapsGlass = (x, y, z, seed) => { const g = (k, s) => noise(x * k + 40, y * k + 40, z * k + 9, s), r = abs(g(4, seed) + 0.4 * g(9, seed + 2) - 0.7), f = g(6, seed + 1); return r < 0.018 ? 'foam' : f > 0.67 ? 'pale' : f < 0.31 ? 'deep' : undefined; };
const seacapsScene = (paints, draw, seed) => ({ paints, mark(x, y, z, m) { return m === 'sea' ? (z > 0.7 && draw(x / 0.86, y / 0.86)) || seacapsGlass(x, y, z, seed) : undefined; } });
const seacapsCoral = (u, w, a, b, k) => min(...[[0, -0.3, 0, 0.1, -0.25, 0.35], [0, 0.0, 0.25, 0.25, 0.2, 0.45], [-0.12, 0.2, -0.35, 0.1], [0, -0.1, 0.3, -0.05]].map((p) => stroke((u - a) / k, (w - b) / k, p, 0.09)));
const octopusArms = [[0, 0, -0.2, 0.36, -0.34, 0.5, -0.46, 0.38], [0, 0, -0.42, 0.08, -0.56, -0.02], [0, 0, -0.36, -0.28, -0.5, -0.4, -0.4, -0.52], [0, 0, 0.04, -0.42, 0.16, -0.58], [0, 0, 0.36, -0.24, 0.52, -0.22], [0, 0, 0.26, 0.3, 0.44, 0.34, 0.5, 0.2]];
const seaoctopi = seacapsScene({ red: { c: '#9e2622', matte: true }, dark: { c: '#5e1216', matte: true }, gold: '#d8a81c', pale: '#a4ecca', deep: '#2aa27a', foam: '#d8f6e8' }, (u, w) => { const p = u + 0.18, q = w + 0.02; if (hypot(p, q) < 0.27) return hypot(p - 0.04, q + 0.1) < 0.09 ? 'dark' : noise(p * 9 + 9, q * 9 + 9, 1, 3) > 0.62 ? 'dark' : 'red'; for (const a of octopusArms) if (stroke(p, q, a, 0.115 - 0.07 * hypot(p, q)) < 0) return hypot(p, q) > 0.34 && noise(p * 12 + 9, q * 12 + 9, 2, 3) > 0.66 ? 'pale' : 'red'; if (seacapsCoral(u, w, 0.62, 0.42, 0.62) < 0) return 'gold'; }, 3);
const rayDots = [[0.18, -0.3, 0.05], [0.36, -0.22, 0.07], [0.3, -0.42, 0.06], [0.5, -0.38, 0.06], [0.42, -0.58, 0.06], [0.56, -0.18, 0.045], [0.26, -0.14, 0.04], [0.52, -0.6, 0.04], [0.4, -0.05, 0.04]], rayShells = [[-0.05, 0.42, 0.1], [-0.28, 0.12, 0.1], [0.0, -0.02, 0.07], [0.2, 0.6, 0.09]];
const searay = seacapsScene({ blue: '#175a86', dot: '#eef6f4', gold: '#a8a41e', seed: '#1d1c14', pale: '#9ad8c0', deep: '#1f7a64', foam: '#c4ecdc' }, (u0, w0) => {
  const u = (u0 + 0.04) / 1.18, w = (w0 - 0.04) / 1.18;
  for (const [a, b, r] of rayDots) if (hypot(u - a, w - b) < r) return 'dot';
  if (poly(u, w, [0.05, -0.2, 0.3, -0.12, 0.44, 0.1, 0.66, -0.1, 0.7, -0.42, 0.5, -0.75, 0.32, -0.78, 0.18, -0.5]) - 0.02 < 0 || stroke(u, w, [0.12, -0.2, -0.05, -0.08], 0.03) < 0) return 'blue';
  if (min(disc(u - 0.05, w - 0.22, 0.09, 0.05), disc(u - 0.16, w - 0.02, 0.045, 0.09)) < 0) return 'seed';
  for (const [a, b, r] of rayShells) if (abs(u - a) + abs(w - b) < r * 1.2) return 'dot';
  if (seacapsCoral(u, w, -0.12, 0.66, 0.7) < 0) return 'gold';
}, 5);
const seaship = seacapsScene({ hull: '#6e4630', plank: '#a07850', sail: '#e6ecea', red: '#c02858', gold: '#b0a02a', pale: '#9ce0d2', deep: '#1c7c84', foam: '#c8f0ec' }, (u0, w0) => {
  const u = (u0 - 0.05) / 1.35, w = (w0 + 0.08) / 1.35;
  if (poly(u, w, [-0.42, 0.0, -0.3, -0.12, -0.05, -0.16, 0.2, -0.12, 0.42, -0.08, 0.38, -0.36, 0.1, -0.42, -0.2, -0.32]) < 0) return abs(w + 0.24 + 0.1 * u * u) < 0.03 ? 'plank' : 'hull';
  if (poly(u, w, [0.02, 0.02, 0.22, 0.08, 0.3, 0.34, 0.16, 0.34, 0.12, 0.16]) < 0) return 'red';
  if (min(stroke(u, w, [-0.05, -0.1, -0.02, 0.3], 0.035), poly(u, w, [-0.32, 0.04, -0.08, 0.26, -0.08, -0.04]), stroke(u, w, [0.32, -0.08, 0.34, 0.1], 0.04)) < 0) return 'sail';
  if (seacapsCoral(u0, w0, -0.35, 0.6, 0.62) < 0) return 'gold';
}, 7);
const sealifesaver = seacapsScene({ buoy: '#9cc8d8', strap: '#e07a4c', hole: '#1c3c4a', weed: '#3f9a2c', dark: '#1c5c1c', pale: '#4a9cac', deep: '#174c5c', foam: '#7cbcc8' }, (u, w) => {
  const p = (u + 0.36) / 1.12, q = (w - 0.02) / 1.12, d = hypot(p, q);
  if (d < 0.13) return 'hole';
  if (d < 0.37) { const a = atan2(q, p) + 0.1; return abs(sin(2 * a)) * d < 0.13 ? 'strap' : 'buoy'; }
  if (min(seacapsCoral(u, w, 0.35, 0.42, 0.7), seacapsCoral(u, w, 0.45, -0.1, 0.8), seacapsCoral(-u, w, -0.68, 0.18, 0.6)) < 0) return noise(u * 9 + 9, w * 9 + 9, 1, 5) > 0.6 ? 'dark' : 'weed';
}, 9);
const seaseashell = seacapsScene({ shell: '#dfe8ea', shade: '#93a9b2', moss: '#8a7c34', dark: '#33352a', pale: '#8ab4ba', deep: '#27505a', foam: '#c0dade' }, (u, w) => {
  // Whorls that widen towards the foot, each with a shadow under its lip.
  const p = (u + 0.22) * 0.98 + (w - 0.05) * 0.16, q = (w - 0.05) * 0.98 - (u + 0.22) * 0.16, t = 0.72 - q;
  if (t > 0 && t < 1.32) { const s = Math.sqrt(t / 1.32) * 4.6, f = s - floor(s); if (abs(p) < 0.03 + 0.31 * t * (1 - 0.35 * max(0, t - 1.05) * 3) + 0.05 * sin(f * PI)) return f > 0.78 ? 'shade' : 'shell'; }
  if (seacapsCoral(u, w, 0.42, 0.32, 0.66) < 0) return 'moss';
  if (poly(u, w, [0.05, -0.2, 0.3, 0.1, 0.45, -0.3, 0.2, -0.75, -0.1, -0.7]) < 0) return 'dark';
}, 11);

// --- Goldenstar Keycap: the Automatons. Paint on the face, in x, v.
const woolooPorcelain = [[-0.5, 0.0, -0.42, -0.3, -0.22, -0.5], [-0.56, -0.2, -0.42, -0.45, -0.3, -0.62], [0.5, -0.1, 0.42, -0.35, 0.3, -0.5]];
const autowoolooporcelain = face({ blue: '#1f55b4' }, (x, v, ax, m) => {
  if (m === 'face') return min(...woolooPorcelain.map((p) => stroke(x, v, p, 0.028)), hypot(x, (v + 0.27) / 1.06) > 0.5 && v < -0.45 ? -1 : 1, abs(v + 0.68 + 0.02 * sin(x * 40)) + max(0, ax - 0.13) - 0.022) < 0 ? 'blue' : undefined;
  if (m === 'plate') return abs((v + 0.9 * ax * ax * 0.6 - 0.28) % 0.12) < 0.035 ? 'blue' : undefined;
  if (m === 'horn') return Math.sin(v * 46 + 8 * ax) > 0.55 ? 'pale' : undefined;
  if (m === 'tuft') return abs(sin(x * 9)) * 0.3 + abs(v - 0.86) < 0.12 ? 'blue' : undefined;
}, -0.6);
autowoolooporcelain.paints.pale = '#a8c4ec';
const autowoolooblink = face({ blush: '#e87894', stripe: '#3c4046', fang: '#f0dc64', nose: '#c8283c', lash: '#2a2630' }, (x, v, ax, m) => {
  if (m === 'face') return disc(ax - 0.36, v + 0.27, 0.13, 0.055) < 0 || disc(x, v + 0.68, 0.09, 0.045) < 0 ? 'blush' : disc(x, v + 0.17, 0.075) < 0 ? 'nose' : min(line(ax, v, 0.44, -0.13, 0.5, -0.2, 0.02), line(ax, v, 0.34, -0.16, 0.36, -0.23, 0.02)) < 0 ? 'lash' : undefined;
  if (m === 'horn') return sin(v * 34 - 14 * ax) > 0.25 ? 'stripe' : undefined;
  if (m === 'shine' && v < -0.3) return 'fang';
}, -0.6);
const autowooloogravel = face({ pale: '#e2e3e6', dark: '#33353b' }, (x, v, ax, m) => {
  if (m === 'face') { if (ax < 0.13 && v > -0.4) return; const d = hypot(ax - 0.05, v - 0.08); return d > 0.3 && sin(d * 34) > 0.2 ? 'pale' : undefined; }
  if (m === 'horn') return v > 0.86 + 0.05 * sin(ax * 40) ? 'pale' : undefined;
}, -0.6);
const autowooloocyber = face({ crack: '#17151a', rose: '#e8405c', aqua: '#2aa8c4', rivet: '#f0a828', band: '#6fd84a', cherry: '#d8506c' }, (x, v, ax, m) => {
  if (m === 'face') return min(stroke(x, v, [0.36, -0.12, 0.4, -0.26, 0.5, -0.3, 0.52, -0.42], 0.022), stroke(x, v, [0.24, -0.14, 0.24, -0.24, 0.3, -0.24], 0.02), stroke(x, v, [-0.4, -0.14, -0.38, -0.28, -0.5, -0.36, -0.44, -0.48], 0.022), stroke(x, v, [-0.24, -0.16, -0.2, -0.24], 0.02)) < 0 ? 'crack' : disc(ax - 0.06, v + 0.7, 0.05, 0.03) < 0 ? 'cherry' : undefined;
  if (m === 'plate') return x < 0.05 ? 'rose' : 'aqua';
  if (m === 'line' && v > 0.16 - 0.9 * max(0, ax - 0.5)) return 'rivet';
  if (m === 'horn') return v > 0.62 && v < 0.8 ? 'band' : undefined;
}, -0.6);

const baraBlueWaves = (p, q) => abs(((hypot((((p * 4) % 1) + 1) % 1 - 0.5, (((q * 6) % 1) + 1) % 1) * 3) % 1) - 0.5) < 0.17;
const autobaraporcelain = face({ blue: '#1f56b6', pale: '#dfe8f4' }, (x, v, ax, m) => {
  if (m === 'face') return (v > 0.34 || v < -0.2) && sin(v * 30 + 5 * sin(ax * 7)) > 0.6 ? 'blue' : undefined;
  if (m === 'steel') return baraBlueWaves(x, v) ? 'pale' : undefined;
  if (m === 'ear') return x > 0 && sin(ax * 60) > 0.3 && v > 0.55 ? 'blue' : undefined;
  if (m === 'beard') return sin(x * 11 + 4 * sin(v * 6)) > 0.8 ? 'blue' : undefined;
  if (m === 'cuff') return sin(v * 60 + 20 * ax) > 0.35 ? 'blue' : undefined;
  if (m === 'tusk') return x > 0 && v < -0.33 && ax < 0.5 ? 'blue' : undefined;
}, -0.6);
const autobaragravel = face({ black: '#1f2024' }, (x, v, ax, m) => { if (m === 'face' && v > -0.05) return sin(hypot(ax - 0.36, v - 0.2) * 30 + 3.4 * sin(atan2(v - 0.2, ax - 0.36) * 3)) > 0.35 ? 'black' : undefined; }, -0.6);
const autobarablink = face({ olive: { c: '#a09c88', matte: true }, black: '#1f1c22', dot: '#e8e2e0', gum: '#e0647c' }, (x, v, ax, m) => {
  if (m === 'pupil' && x > 0) return 'olive';
  if (m === 'face') return v > 0.38 && v < 0.6 && sin(x * 56 + 6 * v) > 0.2 ? 'black' : undefined;
  if (m === 'steel' || (m === 'strap' && v > 0.6)) return hypot((((x * 7) % 1) + 1) % 1 - 0.5, (((v * 7) % 1) + 1) % 1 - 0.5) < 0.2 ? 'dot' : undefined;
}, -0.6);
const autobaracyber = face({ green: '#5ccc3c', brow: '#c8706c', mauve: '#9a2c54', blood: '#c41c24', white: '#f4eeea', moss: '#3f5a44', plum: '#5a2a78', lemon: '#f0cc2a' }, (x, v, ax, m) => {
  if (m === 'strap' && v > 0.55) return 'green';
  if (m === 'steel') return v < -0.4 ? 'moss' : undefined;
  if (m === 'rim') return x + v < 0.5 ? 'mauve' : undefined;
  if (m === 'face') return min(stroke(x, v, [-0.4, 0.86, -0.3, 0.8, -0.34, 0.72, -0.2, 0.7], 0.022), stroke(x, v, [-0.5, 0.56, -0.44, 0.46, -0.5, 0.36], 0.022)) < 0 ? 'blood' : undefined;
  if (m === 'tusk') return x > 0 && ax < 0.52 && noise(x * 16 + 9, v * 16 + 9, 1, 4) > 0.56 ? 'blood' : undefined;
  if (m === 'ear') return x > 0 ? (v > 0.86 ? 'white' : 'plum') : undefined;
  if (m === 'beard') return noise(x * 9 + 9, v * 5 + 9, 1, 6) > 0.62 ? 'green' : undefined;
}, -0.6);
const autobaraeva = face({ red: '#d8342c', ash: '#36343e' }, (x, v, ax, m) => {
  if (m === 'pupil') return x < 0 ? 'ash' : 'red';
  if (m === 'ear') return x < 0 && ax < 0.72 ? 'red' : undefined;
  if (m === 'tusk') return noise(x * 14 + 9, v * 14 + 9, 1, 4) > 0.5 ? 'red' : undefined;
  if (m === 'lens') return abs(x - 0.33) > 0.06 && sin(v * 40) > 0 ? 'red' : undefined;
}, -0.6);

const autosokratisporcelain = face({ blue: '#1f56b6', pale: '#cfe2f4', white: '#f6eee4' }, (x, v, ax, m) => {
  if (m === 'cord') return sin(x * 44) > 0.4 && ax > 0.3 ? 'white' : undefined;
  if (m === 'lash') { const d = hypot(x + 0.44, v + 0.06); return d > 0.27 && d < 0.4 ? 'blue' : undefined; }
  if (m === 'lens') return hypot(x + 0.13, v + 0.08) < 0.14 && x + 0.13 + 0.06 * sin((v + 0.08) * 24) > 0 ? 'blue' : undefined;
  if (m === 'beak') return v < -0.42 ? 'blue' : undefined;
  if (m === 'socket') return abs(sin(x * 16) * sin(v * 16)) < 0.1 ? 'pale' : undefined;
  if (m === 'wheel') return hypot(x - 0.4, v + 0.04) > 0.19 ? 'blue' : undefined;
  if (m === 'skull') return noise(x * 6 + 9, v * 9 + 9, 1, 3) > 0.62 ? 'blue' : undefined;
}, -0.8);
const autosokratiscyber = face({ green: '#4fae5c', rose: '#c8508c', red: '#d02c3c', eye: '#efe6e2', night: '#2a2c3a', wheelred: '#d8202c', cream: '#e4dcb0' }, (x, v, ax, m) => {
  if (m === 'skull') return sin(v * 50) > 0.45 && sin(x * 19) > -0.35 ? 'green' : undefined;
  if (m === 'lash') { const d = hypot(x + 0.44, v + 0.06); return d > 0.42 && v < 0 ? 'rose' : undefined; }
  if (m === 'eye' && x < 0) { const f = v + 0.05 * sin(x * 8); return abs(((f * 7) % 1 + 1) % 1 - 0.5) < 0.17 ? 'night' : hypot(x + 0.44, (((f + 0.07) * 7 % 1 + 1) % 1 - 0.5) / 7) < 0.05 ? 'red' : 'eye'; }
  if (m === 'lens') return disc(x + 0.13, v + 0.08, 0.085, 0.045) < 0 ? (hypot(x + 0.13, v + 0.08) < 0.035 ? 'red' : 'eye') : undefined;
  if (m === 'socket') return v < -0.2 && sin(v * 60 - 30 * x) > 0.3 ? 'green' : undefined;
}, -0.8);
const autosokratisblink = face({ pink: '#f09ab8', dark: '#3c3e46', white: '#f8e6ee', dot: '#2a2030', wine: '#74283c', spoke: '#f6e4b4' }, (x, v, ax, m) => {
  if (m === 'socket') return sin(v * 30 - 7 * x) > 0 ? 'dark' : undefined;
  if (m === 'eye' && x < 0) { const p = x + 0.44, q = v + 0.04; return hypot(p, q) < 0.05 || abs(sin(atan2(q, p) * 4)) * hypot(p, q) > 0.05 ? 'spoke' : undefined; }
}, -0.8);
/** The pink cat's face printed on the crown. */
autosokratisblink.mark = ((mark) => (x, y, z, m) => {
  if (m === 'skull' && z > 0.95) { const p = x + 0.36, q = y - 0.34; if (min(disc(p, q, 0.23, 0.17), poly(abs(p), q, [0.05, 0.1, 0.17, 0.3, 0.23, 0.04])) < 0) return min(disc(abs(p) - 0.1, q - 0.01, 0.035, 0.05), disc(p, q + 0.08, 0.035, 0.03)) < 0 ? 'dot' : 'white'; if (min(disc(p, q - 0.03, 0.3, 0.24), poly(abs(p), q, [0.02, 0.1, 0.17, 0.37, 0.3, 0.04])) < 0) return 'pink'; return; }
  if (m === 'body' && V(y, z) < -0.4) return 'wine'; if (m === 'body' && z > 0.55) return hypot((((x * 5 + y) % 1) + 1) % 1 - 0.5, (((y * 5 - z * 3) % 1) + 1) % 1 - 0.5) < 0.22 ? 'dot' : undefined;
  return mark(x, y, z, m);
})(autosokratisblink.mark);
const autosokratisgravel = { paints: { pale: '#d6d8db', dark: '#2b2d33' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'skull') return sin((x + y) * 24) > 0.1 ? 'pale' : undefined; if (m === 'socket') return v < -0.18 && sin(atan2(v + 0.04, x - 0.4) * 9) > 0.5 ? 'pale' : undefined; } };
const autosokratiseva = { paints: { rust: '#d8542c', coal: '#4c4858', plum: { c: '#5c4c80', matte: true }, feather: '#6c589c' }, mark(x, y, z, m) { const v = V(y, z), d = hypot(x - 0.4, v + 0.04); if (m === 'iris' && x < 0) return 'plum'; if (m === 'body' && x > 0.75 && z < 0.55) return 'feather'; if (m === 'body' && (x < 0.02 || v < -0.42)) return 'coal'; if (m === 'socket') return abs(d - 0.36) < 0.02 && v < 0 ? 'rust' : undefined; if (m === 'body' && z > 0.95 && y < 0.05 && x > 0) return hypot((((x * 6) % 1) + 1) % 1 - 0.5, 0) < 0.2 ? 'rust' : undefined; } };

/** Slow clouds and thin veins, for swirls in poured resin. */
const celestialFog = (u, w, s) => noise(u + 7, w + 7, 1, s) * 0.6 + noise(u * 2.3 + 7, w * 2.3 + 7, 2, s + 3) * 0.28 + noise(u * 5 + 7, w * 5 + 7, 3, s + 5) * 0.12;
const celestialVein = (u, w, k, s) => abs(2 * celestialFog(u * k, w * k, s) - 1);
const celestialMatte = (paints) => Object.fromEntries(Object.entries(paints).map(([k, f]) => [k, typeof f === 'string' ? { c: f, matte: true } : { ...f, matte: true }]));

/** Torn flakes of violet leaf, thick along a trail of points u, w, radius and thin beside it. */
const celestialLeaf = (trail, seed, k = 15) => (u, w) => {
  let d = -9;
  for (let i = 3; i < trail.length; i += 3) {
    const dx = trail[i] - trail[i - 3], dy = trail[i + 1] - trail[i - 2], t = max(0, min(1, ((u - trail[i - 3]) * dx + (w - trail[i - 2]) * dy) / (dx * dx + dy * dy)));
    d = max(d, 1 - hypot(u - trail[i - 3] - dx * t, w - trail[i - 2] - dy * t) / (trail[i - 1] + (trail[i + 2] - trail[i - 1]) * t));
  }
  const i = floor(u * k), j = floor(w * k), h = noise(i * 5.7 + 90, j * 3.9 + 90, 1, seed), g = noise(i * 3.1 + 90, j * 7.3 + 90, 2, seed);
  if (h < 0.46 + 0.34 * max(0, 0.7 - d) + (d < -0.5 ? 9 : 0)) return;
  if (abs(u * k - i - 0.5) + abs(w * k - j - 0.5) < 0.35 + 0.6 * g) return ['leaf', 'violet', 'leaf', 'pink', 'leaf', 'violet', 'spark'][floor(g * 197) % 7];
};
const celestialArt = (trail, seed, veil, wide, more = {}) => {
  const leaf = celestialLeaf(trail, seed);
  return { paints: celestialMatte({ leaf: '#4a1c44', violet: '#8c3cc8', pink: '#e48cc0', spark: '#f6d4f0', veil, ...more }), mark(x, y, z, m) {
    if (z < 0.7) return;
    const u = x / 0.69, w = (y - 0.06) / 0.71;
    return leaf(u, w) ?? (m === 'top' && celestialVein(u, w, 1.9, seed + 4) < wide ? 'veil' : undefined);
  } };
};
const celestialsubterfuge = celestialArt([-1.0, 0.1, 0.2, -0.5, 0.5, 0.36, 0.1, 0.5, 0.26, 0.6, 0.62, 0.34, 0.9, 0.3, 0.12], 3, '#26262c', 0.05, { leaf: '#7c3c50', pink: '#e0a0a4' });
const celestialglacier = celestialArt([0.55, 0.95, 0.3, 0.2, 0.5, 0.36, -0.12, 0.24, 0.36, -0.3, -0.2, 0.14], 5, '#f8f6f4', 0.07);
const celestialsolstice = celestialArt([-0.4, -0.1, 0.24, 0.0, 0.2, 0.34, 0.45, 0.45, 0.28, 0.5, 0.85, 0.14], 7, '#5c6c7c', 0.07, { leaf: '#94465c' });
const celestialglare = celestialArt([0.05, 1.0, 0.2, 0.12, 0.45, 0.24, -0.1, 0.0, 0.26, -0.3, -0.3, 0.32, -0.1, -0.8, 0.2], 9, '#8ee4ea', 0.07, { leaf: '#2c1838', violet: '#6c3cb8' });
const celestialeve = celestialArt([0.0, 1.0, 0.2, -0.06, 0.5, 0.26, -0.14, 0.1, 0.24, -0.34, -0.7, 0.24], 11, '#f8d4d8', 0.07, { leaf: '#3c1428' });

/** What floats under the clear tops: veins in the resin, and shapes in place of the plain pearl. */
const saiteiTop = (paints, k, wide, seed, draw) => ({ paints: celestialMatte(paints), mark(x, y, z, m) {
  if (z < 0.9 || m === 'body') return;
  const hit = draw?.(x, y, m); if (hit) return hit === 'none' ? undefined : hit;
  if (m === 'glass') { const r = celestialVein(x, y, k, seed); return r < wide ? 'veil' : r > 0.4 && paints.deep ? 'deep' : undefined; }
} });
const saiteiCrescent = (x, q) => max(disc(x, q, 0.6), -disc(x, q - 0.14, 0.515));
const saiteiHeart = (x, w, k) => { const a = abs(x) / k, b = w / k; return min(hypot(a - 0.45, b - 0.3) - 0.55, max(a * 0.72 + abs(b - 0.1) * 0.7 - 0.8, b - 0.3)); };
const saiteilunar = saiteiTop({ veil: '#c8c4ba', edge: '#c81440' }, 2.1, 0.06, 3, (x, y, m) => (m === 'moon' && saiteiCrescent(x, y - 0.01) > -0.035 ? 'edge' : undefined));
const saiteiaegir = saiteiTop({ veil: '#4c94ac', deep: '#0a2430', rim: '#9cd4e0', pale: '#1f5668' }, 2.3, 0.08, 5, (x, y, m) => (m === 'moon' ? (saiteiCrescent(x, y - 0.01) > -0.05 ? 'rim' : 'pale') : undefined));
const saiteixueyu = saiteiTop({ veil: '#c42c20', deep: '#4c0408' }, 2.2, 0.06, 8);
const saiteilovestruck = saiteiTop({ veil: '#f8c0c4', heart: '#b80c28', glass: '#e88c98' }, 2.0, 0.06, 6, (x, y, m) => (saiteiHeart(x, y + 0.05, 0.155) < 0 ? 'heart' : m === 'pearl' ? 'glass' : undefined));
const saiteiroyal = saiteiTop({ veil: '#8468d0', deep: '#1c0654' }, 2.2, 0.07, 10);
const saikoulunar = saiteiTop({ veil: '#bcb8b0', smoke: '#a4a29a', edge: '#d41450' }, 2.1, 0.05, 13, (x, y, m) => (m === 'pearl' && hypot(x, y - 0.41) > 0.105 ? 'edge' : m === 'glass' && celestialVein(x, y, 3.2, 5) < 0.05 && y > -0.2 ? 'smoke' : undefined));
const saikouaegir = saiteiTop({ veil: '#3f8096', deep: '#0a2834', shine: '#e4f2f4', foam: '#c4e0e6' }, 2.4, 0.09, 15, (x, y, m) => (m === 'pearl' && x * 0.6 + (y - 0.41) > 0.02 ? 'shine' : m === 'glass' && y < -0.42 && noise(x * 9, y * 14, 2, 4) > 0.72 ? 'foam' : undefined));
const saikouxueyu = saiteiTop({ veil: '#b42420', deep: '#480408' }, 2.4, 0.06, 18);
const saikoulovestruck = saiteiTop({ veil: '#f8c4c8', heart: '#b80c28', glass: '#e88c98', foam: '#fbe8e6' }, 2.0, 0.07, 21, (x, y, m) => (saiteiHeart(x, y - 0.4, 0.18) < 0 ? 'heart' : m === 'pearl' ? 'glass' : m === 'glass' && y < -0.3 && noise(x * 8, y * 12, 2, 9) > 0.76 ? 'foam' : undefined));
const saikouroyal = saiteiTop({ veil: '#8c70d8', deep: '#200860', gold: { c: ['#c89c4c', '#ecd08c', '#f8e8b8'], mix: 'marble', scale: 5 }, glass: '#3c1c9c' }, 2.2, 0.07, 23, (x, y, m) => {
  const b = y - 0.41, a = abs(x);
  return max(b - 0.2 + 0.13 * abs(((a / 0.11 + 1) % 2) - 1), -b - 0.15, a - 0.2 - 0.15 * b) < 0 ? 'gold' : m === 'pearl' ? 'glass' : undefined;
});

// Markings of the four dogs.
const doggobear = face({ white: '#f0eef4', cream: '#ece8cc', black: '#26262c' }, (x, v, a, m) => {
  if (m === 'inner') return 'cream';
  if (m !== 'head' && m !== 'body' && m !== 'mouth') return;
  if (disc(a - 0.13, v - 0.54, 0.055, 0.06) < 0) return 'cream';
  if (disc(a - 0.34, v - 0.2, 0.2, 0.13) < 0 && v > 0.13) return 'black';
  const edge = 0.06 * noise(x * 12, v * 12, 1, 3);
  if (poly(a, v, [0, 0.5, 0.05, 0.34, 0.16, 0.16, 0.34, 0.06, 0.6, 0.22, 0.82, 0.2, 0.74, -0.06, 0.5, -0.3, 0.24, -0.46, 0.1, -0.82, 0, -0.9]) < edge - 0.02) return 'white';
}, 0.05);
const doggocorgi = { paints: { white: '#f0eeea', amber: '#d88c3c' }, mark(x, y, z, m) {
  if (m !== 'head' && m !== 'body' && m !== 'mouth') return;
  const v = V(y, z), n = N(y, z), a = abs(x), e = 0.08 * noise(x * 9, v * 9, z * 5, 6);
  if (n < 0.02) return;
  if (v > 0.12) return a < 0.06 + e * 0.6 + (v < 0.3 ? 0.4 * (0.3 - v) : 0) && v < 0.66 ? 'white' : undefined;
  return a < 0.72 + e && z > 0.12 ? 'white' : z < 0.16 ? 'amber' : undefined;
} };
const doggopete = face({ black: '#1c1b20' }, (x, v, a, m) => {
  if ((m === 'ear' || m === 'inner') && x > 0) return 'black';
  if (m === 'head' || m === 'body') { const d = hypot(x + 0.28, (v - 0.28) * 1.05) - 0.19 - 0.012 * sin(atan2(v - 0.28, x + 0.28) * 5); if (abs(d) < 0.036) return 'black'; }
}, 0.1);

// Patterns on the toads: stripes and dots on the band, flecks on the back, teeth of two colors.
const toadCamo = (x, v, k, s) => noise(x * k + 5, v * k * 1.4 + 5, 1, s);
const toadhalloween = face({ ink: '#2a2838', sun: '#f4b02c', orange: '#ee7038', dusk: '#8c5a28' }, (x, v, a, m) => {
  if (m === 'band') { const c = ((x + 9.09) % 0.3) - 0.15; return a < 0.56 && v > 0.52 && disc(c + 0.4 * (v - 0.6), v - 0.62, 0.055, 0.1) < 0 ? 'ink' : undefined; }
  if (m === 'ridge') return a > 0.42 && abs(((x * 9 + 90) % 1) - 0.5) < 0.34 ? 'sun' : undefined;
  if (m === 'back') return a > 0.54 ? 'dusk' : undefined;
  if (m === 'tooth') return (x > 0.28 && v > -0.36 && x < 0.47) || (x < -0.09 && x > -0.28 && v < -0.36) || (x > 0.47 && v < -0.36) ? 'orange' : undefined;
}, -0.4);
const toadcopper = face({ aqua: '#8cd4dc', rust: '#d86c50', brown: '#4c2c30', plum: '#6c444c' }, (x, v, a, m) => {
  if (m === 'back') return x > 0.2 ? 'aqua' : noise(x * 6 + 4, v * 9, 1, 7) > 0.7 ? 'aqua' : undefined;
  if (m === 'band') return v > 0.62 && a < 0.52 ? 'rust' : undefined;
  if (m === 'rim') return ((atan2(v - 0.55, a - 0.74) * 8) / (2 * PI) + 8.5) % 1 < 0.62 ? 'aqua' : undefined;
  if (m === 'tooth') return v > -0.36 && (x < -0.28 || x > 0.28) ? 'plum' : undefined;
}, -0.4);
const toadhyperfuse = face({ white: '#f0eef4', aqua: '#58d0dc', grey: '#8c8ca4' }, (x, v, a, m) => {
  if (m === 'back') return toadCamo(x, v, 3.4, 9) > 0.62 ? 'white' : undefined;
  if (m === 'band') return disc(a - 0.16, v - 0.53, 0.06, 0.08) < 0 ? 'grey' : undefined;
  if (m === 'ridge') return a > 0.42 && abs(((x * 9 + 90) % 1) - 0.5) < 0.24 ? 'white' : undefined;
  if (m === 'tooth') return v > -0.36 && a < 0.19 ? 'aqua' : undefined;
}, -0.4);
const toadcamping = face({ brown: '#7c4438', green: '#2c7c5c', white: '#f2ece4' }, (x, v, a, m) => {
  if (m === 'band') return hypot(x, v - 0.6) < 0.055 ? 'brown' : hypot(a - 0.3, v - 0.52) < 0.05 ? 'green' : undefined;
  if (m === 'back') return noise(x * 5 + 3, v * 12, 1, 4) > 0.78 ? 'white' : undefined;
  if (m === 'hose') return abs(((v * 3.4 + 9) % 1) - 0.5) < 0.22 ? 'white' : undefined;
  if (m === 'body') return a > 0.5 && v < -0.45 ? 'white' : undefined;
}, -0.5);
const toadbloodmoon = face({ white: '#f2efec', red: '#c02430', grey: '#6c7078' }, (x, v, a, m) => {
  if (m === 'band') return hypot(x, v - 0.53) < 0.045 || disc((a - 0.24) * 0.8 + (v - 0.53) * 0.6, (v - 0.53) * 0.8 - (a - 0.24) * 0.6, 0.045, 0.09) < 0 ? 'white' : undefined;
  if (m === 'back') return a > 0.54 ? (x > 0 ? 'grey' : 'red') : a > 0.18 ? (x < 0 ? 'grey' : undefined) : undefined;
  if (m === 'body') return a > 0.5 && v < -0.45 ? 'red' : undefined;
}, -0.5);

// Face paint of the serpent's lady.
const serpentFace = (paints, draw) => face(paints, (x, v, a, m) => (m === 'face' || m === 'chin' ? draw(x, v, a, m) : undefined), 0.2);
const serpentdairi = serpentFace({ aqua: '#84d0dc' }, (x, v, a, m) => { if (m === 'face' && (line(a, v, 0.08, -0.3, 0.3, -0.27, 0.025) < 0 || line(a, v, 0.18, -0.48, 0.32, -0.44, 0.02) < 0 || line(a, v, 0.2, -0.54, 0.32, -0.51, 0.018) < 0)) return 'aqua'; });
const serpentfree = serpentFace({ wine: '#7c1c34' }, (x, v, a, m) => { if (m === 'face' && a > 0.06 && (line(a, v, 0.08, -0.29, 0.3, -0.27, 0.025) < 0 || line(a, v, 0.14, -0.42, 0.15, -0.56, 0.026) < 0 || line(a, v, 0.24, -0.4, 0.26, -0.5, 0.024) < 0)) return 'wine'; });
const serpentblood = serpentFace({ black: '#26242a', grey: '#8c8a90' }, (x, v, a, m) => { if (m === 'face' && disc(a - 0.18, v + 0.35, 0.14, 0.05) < 0) return 'black'; if (m === 'face' && line(a, v, 0.17, -0.47, 0.17, -0.54, 0.026) < 0) return 'grey'; });
const serpentsparkle = serpentFace({ blue: '#5c84bc' }, (x, v, a, m) => (m === 'face' && line(a, v, 0.08, -0.29, 0.3, -0.27, 0.03) < 0 ? 'blue' : undefined));
const serpentflame = serpentFace({ ink: '#1e1c22' }, (x, v, a, m) => { if (m === 'face' && (disc(a - 0.18, v + 0.36, 0.15, 0.075) < 0 || line(a, v, 0.13, -0.42, 0.13, -0.52, 0.026) < 0 || line(a, v, 0.23, -0.42, 0.23, -0.5, 0.024) < 0)) return 'ink'; });

// Two-colored brows of the oni.
const oniunder = face({ pink: '#e054a8', aqua: '#40b8cc', violet: '#7c44b4' }, (x, v, a, m) => {
  if (m === 'brow' || m === 'skin') { const r = hypot((x - 0.45) / 0.15, (v - 0.16) / 0.19); if (x > 0.2 && r < 1.65 && r > 1.25 ? abs(((atan2(v - 0.16, x - 0.45) * 2.4 + 9) % 1) - 0.5) < 0.3 : x > 0.2 && r < 1.25) return 'aqua'; }
  if (m === 'skin') return disc(x + 0.02, v + 0.08, 0.4, 0.17) < 0.03 - 0.08 * noise(x * 9, v * 9, 1, 2) || noise(x * 5 + 2, v * 5 + 2, 1, 8) > 0.72 ? 'pink' : undefined;
  if (m === 'ear') return v < -0.02 ? 'violet' : undefined;
}, 0.1);
const onifree = face({ ember: '#e8481c', wine: '#6c2034' }, (x, v, a, m) => {
  if (m === 'horn') return v < 0.24 ? 'ember' : undefined;
  if (m === 'skin' || m === 'brow') return v > 0.36 && (x < -0.3 || x > 0.3) ? 'wine' : undefined;
}, 0.1);
const onibordeaux = face({ sand: '#e0b45c', tan: '#b06c38' }, (x, v, a, m) => {
  if (m === 'brow' || m === 'skin') return v > 0.36 - 0.3 * x && x > -0.02 ? 'sand' : v > 0.4 ? 'tan' : x > 0.16 && v > 0.0 ? 'tan' : undefined;
}, 0.1);

// Little patterns on the war helmets: dots, streaks and picture tiles.
const darthDots = (x, v, k, s, r = 0.3) => { const i = floor(x * k), j = floor(v * k); return hypot(x * k - i - 0.5, v * k - j - 0.5) < r * noise(i * 5.7 + 40, j * 3.9 + 40, 1, s) * 1.5 && noise(i * 2.9 + 40, j * 6.1 + 40, 2, s) > 0.5 ? floor(noise(i * 7.7 + 40, j * 1.9 + 40, 3, s) * 97) : -1; };
const darthmetro = face({ red: '#e0482c', gold: '#eca438', jade: '#3cac90', ink: '#24262c' }, (x, v, a, m) => {
  if (m === 'pad' || m === 'belt' || m === 'skirt') { const k = darthDots(x, v, 9, 3); if (k >= 0) return ['red', 'gold', 'jade'][k % 3]; }
  if (m === 'skull') return darthDots(a, v, 11, 5) >= 0 && a > 0.26 ? 'ink' : undefined;
}, -0.6);
const darthbeone = face({ lilac: '#a06cb8', mint: '#7ccc88', peach: '#f0a45c', red: '#e04430', cream: '#ece4bc' }, (x, v, a, m) => {
  if (m === 'skull') return a > 0.26 && v < -0.18 && abs(((v * 7 + a * 2 + 9) % 1) - 0.5) < 0.17 ? 'mint' : undefined;
  if (m === 'pad') { const r = hypot(a - 0.73, v + 0.16); return r < 0.05 ? 'red' : r < 0.09 ? 'mint' : r < 0.13 ? 'lilac' : undefined; }
  if (m === 'plate') return x > 0 ? 'lilac' : 'mint';
  if (m === 'skirt') { const k = noise(x * 3 + 4, v * 3 + 4, 1, 5); return k > 0.66 ? 'lilac' : k < 0.34 ? 'mint' : k > 0.56 ? 'cream' : undefined; }
}, -0.8);
const darthanalog = face({ pink: '#f0a4bc', rose: '#a83054', mint: '#7cc4b0', sun: '#f0e08c' }, (x, v, a, m) => {
  if (m === 'pad' && v > -0.6) { const r = hypot(a - 0.8, v + 0.2); return r < 0.09 ? 'rose' : r < 0.14 ? 'sun' : r < 0.18 ? 'mint' : undefined; }
}, -0.6);
const darthearth = face({ sand: '#f0d8c0', sea: '#1c5468', rust: '#a45434' }, (x, v, a, m) => {
  if (m === 'pad' && v > -0.6) { const r = disc(a - 0.73, v + 0.16, 0.11, 0.075); return abs(r) < 0.028 || hypot(a - 0.73, v + 0.16) < 0.03 ? 'sand' : undefined; }
  if (m === 'skull') return (line(a, v, 0.26, -0.3, 0.3, -0.4, 0.025) < 0 || line(a, v, 0.36, -0.2, 0.42, -0.28, 0.022) < 0) ? 'rust' : undefined;
}, -0.6);
const darthlaser = face({ red: '#e02c50', ink: '#1c1a28', aqua: '#5ccce0' }, (x, v, a, m) => {
  if (m === 'pad' && v > -0.6) return noise(a * 7 + 3, v * 7 + 9, 1, 5) > 0.58 ? 'red' : undefined;
  if (m === 'pad') return darthDots(a, v, 9, 7, 0.4) >= 0 ? 'red' : undefined;
  if (m === 'body') return v > 0.1 && x > -0.4 && a > 0.26 && noise(x * 3 + 3, v * 3 + 3, 1, 9) > 0.6 ? 'ink' : undefined;
}, -0.6);

// Flecks on the hummingbirds.
const hummingdairi = face({ aqua: '#8cd8dc' }, (x, v, a, m) => (m === 'ruff' && (hypot(a - 0.44, v + 0.06) < 0.05 || hypot(a - 0.52, v + 0.16) < 0.045 || hypot(a - 0.38, v + 0.17) < 0.04) ? 'aqua' : undefined));
const hummingsparkle = face({ blue: '#4c7cb4', white: '#e8ecf0', yellow: '#f0c03c', red: '#cc3438' }, (x, v, a, m, X, y, z) => {
  if (m === 'ruff') return hypot(a - 0.44, v + 0.06) < 0.05 || hypot(a - 0.54, v + 0.15) < 0.045 || hypot(a - 0.4, v + 0.17) < 0.04 ? 'blue' : undefined;
  if (m === 'horn') return a < 0.56 ? 'yellow' : undefined;
  if (m === 'wreath') { const k = noise(x * 9 + 3, y * 9 + 3, z * 9, 4); return k > 0.62 ? 'yellow' : k < 0.36 ? 'red' : undefined; }
  if (m === 'body') return noise(x * 5 + 3, y * 5 + 3, z * 5, 8) > 0.68 ? 'white' : undefined;
}, -9);
const hummingmictlan = face({ violet: '#7450c0', pink: '#ec3c78', orange: '#f0a03c', gold: '#f0c02c', aqua: '#34b8d0', white: '#f0eef2' }, (x, v, a, m, X, y, z) => {
  if (m === 'ruff') return hypot(a - 0.44, v + 0.12) < 0.05 ? 'pink' : hypot(a - 0.3, v + 0.34) < 0.06 ? 'orange' : a > 0.42 && noise(x * 5 + 2, v * 5 + 2, 1, 6) > 0.5 ? 'violet' : undefined;
  if (m === 'horn') return a < 0.5 ? 'violet' : undefined;
  if (m === 'beak') return v < -0.5 ? 'pink' : undefined;
  if (m === 'mask') return v > 0.36 && a < 0.34 && v < 0.84 ? 'coal' : undefined;
  if (m === 'ink') return v < 0.42 && v > 0.3 ? 'gold' : v > 0.73 || (v < 0.52 && a < 0.2) ? 'aqua' : undefined;
  if (m === 'wreath') return noise(x * 9 + 3, y * 9 + 3, z * 9, 4) > 0.6 ? 'violet' : undefined;
  if (m === 'body') { const k = noise(x * 13 + 3, y * 13 + 3, z * 13, 8); return k > 0.8 ? 'aqua' : k < 0.2 ? 'gold' : undefined; }
}, -9);
hummingmictlan.paints.coal = '#26242c';

// What is painted on Sam's blades and shoulder plates.
const samMalanga = (a, v) => abs(((v * 5.5 - a * 2 + 9) % 1) - 0.5) < 0.24;
const sammalanga = face({ aqua: '#48b8cc', gold: '#f4c420' }, (x, v, a, m) => {
  if (m === 'crest') return a > 0.36 && v > 0.12 && samMalanga(a, v) ? 'aqua' : undefined;
  if (m === 'blade') return v < 0.62 && samMalanga(a, v) ? 'aqua' : undefined;
  if (m === 'panel') return hypot(a - 0.68, v - 0.2) < 0.065 || hypot(a - 0.82, v - 0.1) < 0.045 ? 'aqua' : undefined;
}, 0.05);
const samsparkle = face({ red: '#cc3c40', yellow: '#f0c440', orange: '#e08040' }, (x, v, a, m) => {
  if (m === 'crest') return a > 0.42 ? 'red' : a > 0.28 ? 'orange' : undefined;
  if (m === 'panel' || m === 'guard') { const k = v + 0.14 * noise(x * 6 + 3, v * 3, 1, 4); return k > 0.36 ? 'red' : k > 0.12 ? 'yellow' : undefined; }
}, 0.05);
const samfree = face({ gold: '#f4c81c', orange: '#e87420' }, (x, v, a, m) => (m === 'blade' ? (v < 0.62 ? 'orange' : 'gold') : undefined), 0.05);
const samdairi = face({ aqua: '#4cc4d0', violet: '#6440a4' }, (x, v, a, m) => (m === 'panel' || m === 'guard' ? (v < 0.02 + 0.2 * (a - 0.6) ? 'aqua' : undefined) : undefined), 0.05);
const samflame = face({ ink: '#1e1c22' }, (x, v, a, m) => {
  if (m !== 'panel') return;
  const p = abs(a - 0.72), q = v - 0.14;
  return max(abs(q - 0.05 + 0.9 * abs(p - 0.05)) - 0.035, p - 0.12) < 0 || max(abs(q + 0.1 + 0.9 * abs(p - 0.04)) - 0.03, p - 0.09) < 0 ? 'ink' : undefined;
}, 0.05);

// The faces of Ranger Doge: what is painted over the slits of the eyes.
const dogeEye = (ax, v, k) => disc((ax - 0.39) * 0.88 + (v + 0.04) * 0.47, (v + 0.04) * 0.88 - (ax - 0.39) * 0.47, 0.22 * k, 0.095 * k);
const dogescandi = face({ blue: '#4c90b0' }, (x, v, ax, m) => { if ((m === 'doge' || m === 'eye') && disc(ax - 0.21, v + 0.02, 0.085, 0.085) < 0) return 'blue'; });
const dogekitsune = face({ red: '#dc3c40', white: '#f4efe8' }, (x, v, ax, m) => {
  if (m === 'eye' && dogeEye(ax, v, 1) > -0.03) return 'red';
  if (m === 'doge' && min(disc(x, v - 0.04, 0.055), disc(ax - 0.12, v - 0.12, 0.05, 0.035), disc(x, v + 0.44, 0.06, 0.05)) < 0) return 'red';
  if (m === 'cheek' && abs(hypot(ax - 0.55, v + 0.28) - 0.08) < 0.025) return 'white';
});
const dogeawaken = face({ gold: '#f0c83c', ink: '#1f2438', red: '#e4304c' }, (x, v, ax, m) => {
  if (m === 'doge' && v > -0.14 && ax < 0.16 - 0.9 * (0.08 - v)) return 'ink';
  if (m === 'cheek' && disc(ax - 0.56, v + 0.3, 0.07) < 0) return 'red';
});
const dogenorman = face({ bone: '#e4e4c4', ink: '#1a2638' }, (x, v, ax, m) => { if (m === 'doge' && (abs(x) * 1.6 + abs(v + 0.02) < 0.12 || (v < -0.28 && ax > 0.05 && ax < 0.36 && v > -0.44))) return 'bone'; });

// Dabruno in red and white: eyes outlined, a mark on the forehead, dark whiskers on the cheeks.
const dabrunokanketsu = face({ red: '#c42c3c', ink: '#3a393f' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  const p = (ax - 0.28) * 0.96 + (v + 0.02) * 0.26, q = (v + 0.02) * 0.96 - (ax - 0.28) * 0.26;
  if (disc(p, q + 0.01, 0.25, 0.15) < 0) return 'red';
  if (v > 0.1 && min(abs(disc(x, v - 0.36, 0.09, 0.13)) - 0.025, line(ax, v, 0.2, 0.36, 0.27, 0.42, 0.03)) < 0) return 'red';
  if (line(ax, v, 0.16, -0.24, 0.36, -0.2, 0.035) < 0) return 'ink';
});

const dabrunoscandi = face({ pink: '#e4a8c4' }, (x, v, ax, m) => { if (m === 'face' && v > 0.2 - 0.1 * (ax < 0.12 ? 1 : 0)) return 'pink'; });
const dabrunobetheone = face({ violet: '#a070b8', red: '#ec3c24' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (disc(x, v - 0.26, 0.05) < 0) return 'red';
  if (min(disc(ax - 0.12, v - 0.26, 0.07, 0.06), disc(ax - 0.44, v + 0.12, 0.05)) < 0) return 'violet';
});

// Kaizilla: curls of paint on the child's cheeks.
const kaizillaearth = face({ clay: '#a8483c', brown: '#b46444' }, (x, v, ax, m) => {
  if (m === 'body' && ((v > 0.15 && v < 0.76 && ax < 0.42 - 0.3 * max(0, v - 0.5)) || (v < -0.1 && v > -0.76 && ax < 0.7))) return 'brown';
  if (m === 'face' && stroke(ax, v, [0.34, -0.12, 0.27, -0.2, 0.17, -0.22, 0.15, -0.29, 0.22, -0.31], 0.026) < 0) return 'clay';
}, 0.45);
const kaizillametropolis = face({ teal: '#4cb894', ember: '#f0643c' }, (x, v, ax, m, X, Y, z) => {
  if (m === 'plate' && floor(atan2(v - 0.24, N(Y, z)) * 3.4 + (ax > 0.14 ? 1 : 0) + (ax > 0.42 ? 1 : 0)) % 2 === 0) return 'teal';
  if ((m === 'arm' || m === 'fist') && noise(x * 7, v * 7, z * 7, 4) > 0.68) return 'ember';
}, -2);
const kaizillalazurite = face({ blue: '#2c64b4' }, (x, v, ax, m) => { if (m === 'face' && x > 0 && min(stroke(x, v, [0.1, -0.26, 0.2, -0.22, 0.32, -0.14], 0.028), disc(x - 0.2, v + 0.33, 0.03)) < 0) return 'blue'; });

// Master Rua: paint round the eyes.
const ruaLiner = (color, a, b, tail) => face({ liner: color }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'slot') return;
  const p = (ax - 0.33) * 0.93 + (v - 0.03) * 0.36, q = (v - 0.03) * 0.93 - (ax - 0.33) * 0.36;
  if (m === 'face' && disc(p - 0.02, q + 0.015, a, b) < 0) return 'liner';
  if (tail && m === 'face' && min(line(ax, v, 0.46, 0.08, 0.62, 0.14, 0.03), line(ax, v, 0.38, -0.1, 0.52, -0.22, 0.026)) < 0) return 'liner';
});
const ruaoblivion = ruaLiner('#f0c020', 0.23, 0.15, true), ruajungle = ruaLiner('#f0902c', 0.27, 0.17, true), ruabloodmoon = ruaLiner('#2a2226', 0.25, 0.16, false);

// The crown of Bones: round dots along the band, and pebbles that each have a color of their own.
const bonesDots = (ax, v) => min(disc(ax - 0.33, v - 0.52, 0.075), disc(ax - 0.58, v - 0.52, 0.075)) < 0;
const bonesmictlan = {
  paints: { orange: '#f09838', ink: '#2c2a30', red: '#f04068', blue: '#28b4c4', violet: '#7c5cbc' },
  mark(x, y, z, m) {
    const v = V(y, z), ax = abs(x);
    if (m === 'crown' && N(y, z) > 0.5 && bonesDots(ax, v)) return ax > 0.48 ? 'violet' : 'orange';
    if (m === 'teeth') return x < -0.46 ? 'blue' : x > 0.17 && x < 0.37 ? 'red' : undefined;
    if (m !== 'brain') return undefined;
    const w = atan2(v - 0.6, N(y, z)) * 2.8, j = floor(w), i = floor(x * 3.8 + 0.5 * (j & 1));
    return ['orange', 'ink', 'red', 'violet', 'blue', 'ink', 'violet'][floor(noise(i * 5.1, j * 7.7, 2, 5) * 97) % 7];
  },
};
const bonescopper = face({ patina: '#7cd8dc' }, (x, v, ax, m) => { if (m === 'crown' && bonesDots(ax, v)) return 'patina'; if (m === 'teeth' && (x < -0.26 || x > 0.17)) return 'patina'; }, 0.45);
const bonesmizu = face({ navy: '#2c4468' }, (x, v, ax, m) => { if (m === 'crown' && bonesDots(ax, v)) return 'navy'; }, 0.45);
const boneshyperfuse = face({ aqua: '#48ccd0', ash: '#8c909c' }, (x, v, ax, m) => { if (m === 'teeth') return x < -0.46 || x > 0.17 ? 'ash' : x > -0.27 ? 'aqua' : undefined; });

// Ritual Skull, Colorful Wood: red petals on the left, yellow on the right, tan folds at the neck, slats in blue and yellow.
const ritualpetals = {
  paints: { red: '#dc3029', yellow: '#f8c828', tan: '#d8ac7c' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'bone' && x < -0.3 && v > 0.12) return 'red';
    if (m === 'petal' && x > 0) return 'yellow';
    if (m === 'jaw' && round(x * 6.05) & 1) return 'yellow';
    if (m === 'body' && N(y, z) > 0.08 && v < -0.4) return 'tan';
  },
};

// Red spills over a pale blue face, as if something had gone off inside.
const scrapbotspills = {
  paints: { red: '#e0201c' },
  mark(x, y, z, m) {
    if (m !== 'face' && m !== 'body') return;
    const Z = z - 0.95, v = y * 0.94 + Z * 0.342, n = Z * 0.94 - y * 0.342;
    if (n < 0) return;
    if (m === 'face' && x > 0.15) { const k = (x - 0.2) / 0.13, i = Math.floor(k); if (i >= 0 && i < 4 && abs(k - i - 0.5) < 0.32 && v > 0.02 - [0.12, 0.06, 0.2, 0.1][i]) return 'red'; }
    if (stroke(x, v, [-0.26, 0.42, -0.2, 0.32], 0.035) < 0 || stroke(x, v, [-0.16, -0.02, -0.1, -0.14], 0.03) < 0) return 'red';
  },
};

// A red swirl on the bare lens.
const scrapbotswirl = {
  paints: { red: '#e0201c' },
  mark(x, y, z, m) {
    if (m !== 'lens') return;
    const v = y * 0.94 + (z - 0.95) * 0.342, a = x - 0.4, b = v - 0.2, k = hypot(a, b) * 11 - atan2(b, a) / (2 * PI);
    if (k - floor(k) < 0.5) return 'red';
  },
};

// Three sets of paint for the unicorn in its suit: camouflage, sugar-skull ornaments, and white contour lines with one eye drawn as a spiral.
const gskcornashen = { paints: { dark: '#5c5c62', mid: '#a8a29c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const q = noise(x * 3.6, y * 3.6, z * 5, 4);
  return q > 0.62 ? 'dark' : q < 0.34 ? 'mid' : undefined;
} };
const gskcornmictlan = { paints: { ink: '#201c22', gold: '#f09030', pink: '#e85cac', lime: '#c4d038' }, mark(x, y, z, m) {
  const ax = abs(x);
  if (m === 'visor') return y < 0.06 && ax < 0.8 && abs(ax * 9 - round(ax * 9)) < 0.16 ? 'ink' : undefined;
  if (m === 'lens') { const p = (y - 0.36) * 0.94 + (z - 1.48) * 0.34; return abs(p + 0.055 - 0.035 * abs(sin(ax * 15))) < 0.024 ? 'gold' : undefined; }
  if (m !== 'body' || y > -0.2) return;
  const u = V(y, z);
  if (abs(hypot(ax - 0.42, u + 0.56) - 0.12) < 0.03 && !(ax < 0.42 && u > -0.56)) return 'pink';
  if (disc(ax - 0.7, u + 0.6, 0.05, 0.09) < 0 || disc(ax - 0.64, u + 0.42, 0.08, 0.04) < 0) return 'lime';
} };
const gskcornlines = { paints: { chalk: '#ece8dc', ink: '#26262a' }, mark(x, y, z, m) {
  if (m === 'body' || m === 'back') { const p = 6 * noise(x * 1.7, y * 1.7, z * 1.7, 5); return abs(p - round(p)) < 0.1 ? 'chalk' : undefined; }
  const v = V(y, z);
  if (m === 'clasp') return abs(x) < 0.15 && v < -0.5 && abs(x * 9 - round(x * 9)) < 0.2 ? 'ink' : undefined;
  if (m === 'disc') { const a = y - 0.02, b = z - 0.56, q = hypot(a, b) * 9 - atan2(b, a) / PI; return abs(q - round(q)) < 0.16 ? 'ink' : undefined; }
  if (x > -0.02 || (m !== 'face' && m !== 'eye' && m !== 'pupil')) return;
  const a = x + 0.42, b = v + 0.03, q = hypot(a, b) * 8 - atan2(b, a) / (2 * PI);
  return hypot(a, b) < 0.34 && q - floor(q) < 0.38 ? 'chalk' : 'ink';
} };
const gskcorneclipse = { paints: { pink: '#f0a0d4' }, mark(x, y, z, m) {
  if (m !== 'disc') return;
  const a = y - 0.02, b = z - 0.56, q = hypot(a, b) * 9 - atan2(b, a) / (2 * PI);
  return q - floor(q) < 0.42 && hypot(a, b) < 0.28 ? 'pink' : undefined;
} };

// Keycasaurus: the other three litters.
const saurushammeritterra = saurusHammerit({ ...saurusTones('skin', '#5c3410', '#b87828', '#e4b058'), ...saurusTones('head', '#6c4418', '#c08838', '#ecc880'), ...saurusTones('pale', '#7c5a34', '#c8a064', '#f0dcae'), ...saurusTones('club', '#8c5a18', '#d8962c', '#f4c868'), eye: '#d89a34', pupil: '#17120e' });
const saurusrazorterra = saurusRazord({ ...saurusTones('skin', '#4c2410', '#a45424', '#dc8c48'), ...saurusTones('pale', '#6c4830', '#b48c60', '#e4c498'), ...saurusTones('claw', '#7c5434', '#d4ac74', '#f6e4c0'), eye: '#f4941c', pupil: '#17120e', mouth: '#2c140c', stripe: '#e0a03c' });
const saurusbumpersilas = saurus({ ...saurusTones('skin', '#1c3c14', '#4c8428', '#9cc454'), ...saurusTones('pale', '#5c5c3c', '#a4a474', '#d4d4a4'), ...saurusTones('bump', '#4c4834', '#948c68', '#ccc49c'), ...saurusTones('beak', '#6c5c3c', '#c0a878', '#ecdcb4'), eye: '#e8a424', pupil: '#17120e' }, saurusbumper, saurusBumperFace);

// The Curiosity Bottle: the geisha, white with red on her lips and cheeks and yellow over the eyes.
const curiogeisha = face({ ink: '#1c181a', red: '#d8241c', amber: '#f4a41c', flame: '#e8641c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(curioLens(x, v, -0.08, 0.16, 0.22, 0.045, 0.24), curioLens(x, v, 0.55, 0.4, 0.17, 0.045, 0.3), curioLens(x, v, -0.2, 0.5, 0.14, 0.05, 0.3), curioLens(x, v, 0.42, 0.74, 0.13, 0.045, 0.45)) < 0) return 'ink';
  if (min(disc(x + 0.1, v + 0.16, 0.055), disc(x - 0.86, v - 0.1, 0.055, 0.07), disc(x - 0.4, v + 0.2, 0.075, 0.06), disc(x - 0.52, v + 0.19, 0.075, 0.06), curioLens(x, v, 0.47, -0.27, 0.13, 0.07, 0.05)) < 0) return 'red';
  if (curioLens(x, v, -0.03, 0.27, 0.27, 0.1, 0.36) < 0) return x > 0.08 ? 'flame' : 'amber';
  if (curioLens(x, v, 0.62, 0.53, 0.21, 0.09, 0.42) < 0) return x > 0.7 ? 'flame' : 'amber';
}, -0.1);

const underworldguideday = underworldArt({ T: 'coral', P: 'amber', Y: 'teal', R: 'teal', O: 'gold' }, underworldGuiding);

// Canvas: a hare in a peach dress over the top and the front, hills, water and dusk on the sides.
const canvaslapine = { paints: { ink: '#2a2024', peach: '#f0ac7c', pink: '#ec5c94', green: '#3c8c3c', grass: '#6cb43c', blue: '#2c9cdc', foam: '#c4e8f4', plum: '#6c3c9c', gold: '#ecb81c', red: '#e03030', white: '#faf6f0' }, mark(x, y, z) {
  const ax = abs(x), top = z > 0.96, side = !top && ax > abs(y), w = top ? y - 0.03 : -0.72 - (0.98 - z);
  const land = (h, a) => { const e = h + 0.05 * sin(a * 7); return e > 0.62 ? (sin(a * 9 + h * 14) > 0.3 ? 'grass' : 'green') : e > 0.57 ? 'ink' : e > 0.26 ? (sin(h * 60 + a * 5) > 0.75 ? 'foam' : 'blue') : e > 0.22 ? 'ink' : sin(a * 8 + h * 9) > 0.55 ? 'pink' : 'plum'; };
  if (side) return z > 0.93 ? 'ink' : land(z, y);
  const head = disc(x, w - 0.08, 0.36, 0.33), ear = max(disc(ax - 0.2, w - 0.55, 0.1, 0.22), 0.3 - w);
  if (w > -0.34) {
    if (min(disc(ax - 0.15, w - 0.13, 0.05, 0.07), stroke(ax, w, [0, -0.02, 0.02, -0.08, 0.1, -0.09], 0.016), stroke(ax, w, [0.1, 0.24, 0.22, 0.25], 0.016)) < 0) return 'ink';
    if (max(disc(ax - 0.15, w - 0.02, 0.05, 0.05)) < 0) return 'pink';
    if (ear < 0) return ear > -0.045 ? 'ink' : 'pink';
    if (head < 0) return 'peach';
    if (head < 0.04) return 'ink';
  }
  const d = ax - 0.15 - 0.42 * smooth3(-0.25, -1.1, w);
  if (w < -0.2 && d < 0) {
    const pocket = disc(x, w + 1.42, 0.3, 0.38);
    if (canvasheart(x, w + 1.34, 0.12) < 0) return 'red';
    return pocket < -0.05 ? 'blue' : pocket < 0 ? 'ink' : 'peach';
  }
  if (w < -0.2 && d < 0.045) return 'ink';
  return top ? (w > 0.42 ? (sin(x * 9 + w * 14) > 0.3 ? 'gold' : 'green') : w > 0.0 ? 'blue' : 'plum') : land(z * 0.9, x);
} };
function smooth3(a, b, q) { const t = max(0, min(1, (q - a) / (b - a))); return t * t * (3 - 2 * t); }

// Thi Bull: letters and sums on the first day at school, and two painters with splashes on their berets.
const thibullbell = face({ red: '#e8502c', blue: '#2c6cc0', green: '#8cc87c', gold: '#f0b83c' }, (x, v, ax, m) => {
  if (m === 'muzzle') return min(stroke(x, v, [-0.42, -0.5, -0.32, -0.2, -0.22, -0.5], 0.03), line(x, v, -0.38, -0.38, -0.26, -0.38, 0.025)) < 0 ? 'green' : stroke(x, v, [0.18, -0.4, 0.2, -0.14, 0.34, -0.18, 0.22, -0.27, 0.36, -0.33, 0.18, -0.4], 0.03) < 0 ? 'blue' : stroke(x, v, [0.42, -0.5, 0.3, -0.52, 0.3, -0.66, 0.42, -0.66], 0.03) < 0 ? 'red' : undefined;
  if (m !== 'body') return;
  if (min(line(x, v, -0.3, 0.42, -0.2, 0.54, 0.02), line(x, v, -0.2, 0.42, -0.3, 0.54, 0.02)) < 0) return 'red';
  if (min(line(x, v, -0.12, 0.5, 0.02, 0.5, 0.02), disc(x + 0.05, v - 0.57, 0.022), disc(x + 0.05, v - 0.43, 0.022)) < 0) return 'gold';
  if (min(line(x, v, -0.16, 0.3, -0.04, 0.3, 0.02), line(x, v, -0.1, 0.24, -0.1, 0.36, 0.02)) < 0) return 'gold';
});
const thibullsplash = (fringe) => ({ paints: { plum: '#743c94', blue: '#2c60b8', green: '#54ac3c', gold: '#f8cc20', amber: '#f0842c', red: '#e04834', ink: '#241c1e' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'bow') { const q = noise(x * 8 + 9, y * 8 + 9, z * 8, 4); return q > 0.66 ? 'red' : q < 0.34 ? 'gold' : noise(x * 9, y * 9, z * 9, 8) > 0.68 ? 'green' : undefined; }
  if (m === 'hair' && fringe && y < 0.55) return ['blue', 'blue', 'green', 'gold', 'amber', 'red'][max(0, min(5, floor((atan2(x + 0.05, 1.3 - v) + 0.72) / 0.24)))];
  if (m === 'muzzle' && min(stroke(x, v, [-0.12, -0.42, -0.28, -0.46, -0.42, -0.4, -0.46, -0.32], 0.028)) < 0) return 'ink';
  if (m === 'body' && v > 0.12 && abs(x) < 0.36) for (const [a, b, n] of [[-0.2, 0.46, 'green'], [-0.08, 0.3, 'gold'], [0.1, 0.44, 'red'], [0.24, 0.28, 'blue'], [-0.26, 0.2, 'red'], [0.3, 0.5, 'amber']]) if (thibullflower(x, v, a, b, 0.075) < 0) return n;
} });
const thibullbunny = thibullsplash(true), thibulllapine = thibullsplash(false);

// Ouroboros: a cloud of green in the dark, a brush ring on lilac, a thin ring in the colors of a flame, and smoke on basalt.
const ouroparadise = imperialSheet({ ring: '#1f8c84', mist: '#3cc4b4', deep: '#0c3c3c', dust: '#1c5c74' }, (u, w) => {
  const [b, r, a] = ouroborosBand(u, w, [0.02, 0.34, 0.34, 0.19, 1.4, 3]);
  if (b > 0) return noise(a * 5 + 9, r * 3 + 9, 1, 4) > 0.56 ? 'mist' : noise(a * 5 + 9, r * 3 + 9, 1, 4) < 0.36 ? 'deep' : 'ring';
  if (hypot(u - 0.02, w - 0.34) < 0.16) return 'dust';
  return imperialVein(u, w, 1.5, 31) < 0.035 && w > -0.3 ? 'dust' : undefined;
});
const ourodionysus = imperialSheet({ ring: '#2a1874', fold: '#4c34a4', silk: '#e0d4f0', deep: '#9474bc' }, (u, w) => {
  const [b, r, a] = ouroborosBand(u, w, [0.02, 0.4, 0.36, 0.09, 2.6, 5]);
  if (b > 0) return noise(a * 5 + 9, r * 2 + 9, 1, 6) > 0.64 ? 'fold' : 'ring';
  const v = imperialVein(u, w, 1.9, 33); return v < 0.07 ? 'silk' : v > 0.42 ? 'deep' : undefined;
});
const ouroanillo = imperialSheet({ gold: '#e8b43c', sky: '#4cb8dc', teal: '#2c8ca4', rose: '#c86ca0' }, (u, w) => {
  const [b, , a] = ouroborosBand(u, w, [0.0, 0.36, 0.3, 0.065, 3.4, 2]);
  if (b > 0) return a > 1.9 || a < -1.7 ? 'gold' : a > 1.1 ? 'rose' : a > -0.4 ? 'sky' : 'teal';
});
const ourobasalt = imperialSheet({ ring: '#f0f0f2', fold: '#a4a6ac', mist: '#5c6068', haze: '#34383e' }, (u, w) => {
  for (const r of [[-0.02, 0.3, 0.3, 0.075, 2.4, 1], [0.0, 0.3, 0.14, 0.05, 0.5, 4]]) { const [b, q, a] = ouroborosBand(u, w, r); if (b > 0) return noise(a * 4 + 9, q * 2 + 9, 1, 3) > 0.62 ? 'fold' : 'ring'; }
  const s = imperialSmoke(u, w, [[0.3, 0.3, 0.16, 0.75, 0.35, 0.22], [0.4, 0.2, 0.18, 0.3, -0.4, 0.14, 0.45, -0.85, 0.1]], 12, 0.2);
  return s > 0 ? (imperialVein(u, w, 3, 13) < 0.1 ? 'fold' : s > 0.08 ? 'mist' : 'haze') : undefined;
});

export const ART20 = {
  saurushammeritterra, saurusrazorterra, saurusbumpersilas, curiogeisha, underworldguideday, canvaslapine, thibullbell, thibullbunny, thibulllapine, ouroparadise, ourodionysus, ouroanillo, ourobasalt,
  bakerycheese, bakerysandwich, bakerycupcake, bakerywaffle, bakeryhotdog, mcwhale46, mcwhale86, mcwhale97, mcwhale53, mcwhale48,
  mcwhale98, mcwhale92, mcwhale93, saurushallow, saurusrexed, saurushammerit, saurusriptide, saurusterra, kookhalves, kookbling,
  kooklids, panzerstar, anurakiwi, anurapineapple, anuradragon, anuramelon, anurastrawberry, anurapondspots, anurapondpatch,
  anurapondrings, anurapondstripes, curiomerc, curiospirit, curioteen, curiomouse, curioplumber, underworldlord, underworldlordday,
  underworldlady, underworldladyday, underworldguide, hakarrisky, hakarriviolet, hakarrired, hakarripeach, hakarrisea, exocornashen,
  exocornmictlan, exocornbiohazard, exocornmint, hellboymonarch, hellboyyeeti, hellboycobalt, hellboydalgona, hellboyencore,
  edenhorngenesis, edenhornseraph, edenhornparafuse, edenhorneden, canvasclown, canvasearth, canvaslion, canvasgoddess, canvasbunny,
  thibullrainbow, thibullturns, thibullsweet, unifluidbolt, unifluidstripes, unifluidarch, unifluidhazard, teemoblush,
  basilikornwizard, basilikornstripes, basilikornlava, basilikornclaws, cornusagold, cornusaspots, automatoncircuit,
  automatonporcelain, imperialdestruction, imperialserpent, imperialmistletoe, imperialindigo, imperialvapour, serenicvitriol,
  serenicsolus, serenicgale, serenicplasma, sereniccore, cataclysmicglacier, cataclysmicessence, cataclysmicbane, cataclysmicio,
  cataclysmiceve, cursedmidnight, cursedwine, cursedmajorelle, cursedlovestruck, cursedredemption, seicheunity, seicheroasted,
  seicheore, seichemoon, seichenight, ourosparta, ouroclover, ourohole, ouroquasar, ouroterror, empyreanblood, empyreanpandora,
  empyreanchalcis, empyreanparadise, empyreanaya, corruptediridium, corruptedyutou, corruptedyuebing, corruptedfou,
  corruptedpsychedelic, chaldeadark, chaldeaalter, chaldeaswirl, chaldearedeemed, moietypearl, moietyxue, moietylove, moietyroyal,
  moietymiku, seaoctopi, searay, seaship, sealifesaver, seaseashell, autowoolooporcelain, autowoolooblink, autowooloogravel,
  autowooloocyber, autobaraporcelain, autobaragravel, autobarablink, autobaracyber, autobaraeva, autosokratisporcelain,
  autosokratiscyber, autosokratisblink, autosokratisgravel, autosokratiseva, celestialsubterfuge, celestialglacier,
  celestialsolstice, celestialglare, celestialeve, saiteilunar, saiteiaegir, saiteixueyu, saiteilovestruck, saiteiroyal, saikoulunar,
  saikouaegir, saikouxueyu, saikoulovestruck, saikouroyal, doggobear, doggocorgi, doggopete, toadhalloween, toadcopper,
  toadhyperfuse, toadcamping, toadbloodmoon, serpentdairi, serpentfree, serpentblood, serpentsparkle, serpentflame, oniunder,
  onifree, onibordeaux, darthmetro, darthbeone, darthanalog, darthearth, darthlaser, hummingdairi, hummingsparkle, hummingmictlan,
  sammalanga, samsparkle, samfree, samdairi, samflame, dogescandi, dogekitsune, dogeawaken, dogenorman, dabrunokanketsu,
  dabrunoscandi, dabrunobetheone, kaizillaearth, kaizillametropolis, kaizillalazurite, ruaoblivion, ruajungle, ruabloodmoon,
  bonesmictlan, bonescopper, bonesmizu, boneshyperfuse, ritualpetals, scrapbotspills, scrapbotswirl, gskcornashen, gskcornmictlan,
  gskcornlines, gskcorneclipse,
};
