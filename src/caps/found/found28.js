// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, lerp, smax, smin, smooth, ball, egg, limb, ring, slab, cap, tube } from '../../render/sdf.js';
import { raise } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { every } from '../parts.js';
import { metal, flat, above, path, edge, disc, line, poly, rect, anod, shiny } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sqrt, PI } = Math;

// --- Cadlab CNC: Forged Damascus ---------------------------------------------
// Layers of light and dark steel, cut so that they run in nested bows over the top. On the sides they lie flat, with a bundle of thin ones above the foot.

const BOWS = [
  [0.055, -0.7, 0.16, -0.5, -0.02, -0.45, -0.2, -0.5, -0.42, -0.7, -0.62],
  [0.032, -0.7, 0.37, -0.45, 0.17, -0.3, -0.03, -0.27, -0.2, -0.32, -0.42, -0.5, -0.68, -0.62, -0.78],
  [0.022, -0.7, 0.51, -0.42, 0.25, -0.2, 0.02, -0.15, -0.2, -0.2, -0.42, -0.46, -0.8],
  [0.02, -0.7, 0.63, -0.3, 0.23, -0.09, -0.02, -0.06, -0.2, -0.11, -0.4, -0.34, -0.8],
  [0.02, -0.7, 0.76, -0.2, 0.22, 0, -0.06, 0.04, -0.23, -0.02, -0.42, -0.23, -0.8],
  [0.022, -0.6, 0.79, -0.1, 0.23, 0.09, -0.04, 0.14, -0.25, 0.06, -0.45, -0.14, -0.8],
  [0.036, -0.46, 0.82, -0.25, 0.52, 0, 0.25, 0.15, 0, 0.26, -0.26, 0.15, -0.45, -0.05, -0.8],
  [0.045, 0, 0.27, 0.2, 0.12, 0.38, 0.03, 0.7, 0.1],
].map(([r, ...p]) => [r, p]);
const BAND9 = [-0.24, 0.85, 0, 0.5, 0.2, 0.33, 0.4, 0.28, 0.7, 0.31, 0.7, 0.85], PATCH10 = [-0.12, 0.85, 0, 0.64, 0.2, 0.5, 0.38, 0.47, 0.7, 0.54, 0.7, 0.85], BAND11 = [0.02, -0.75, 0.3, -0.55, 0.5, -0.52, 0.7, -0.56, 0.7, -0.66, 0.45, -0.68, 0.25, -0.69];
found('cadlab-cnc-forged-damascus', 'body light mid dark', {}, metal((u, v) => {
  if (abs(above()) > 0.04) return;
  flat(-1, 1);
  flat(min(poly(u, v, BAND9), poly(u, v, BAND11), disc(u + 0.72, v + 0.2, 0.26, 0.36)), 2);
  for (const [r, p] of BOWS) flat(path(u, v, p, r), 3);
  flat(edge(poly(u, v, PATCH10), 0.02), 3);
}, { edge: 0.035, sides: (x, y, z) => {
  if (z > 0.86 || dist() > 0.05) return;
  const w = z + 0.05 * sin(x * 2.2 + 0.6) + 0.04 * sin(y * 2 + 1);
  if (w < 0.18) paint(-1, 2);
  else if (w < 0.48) paint(abs(every(w - 0.33, 3, 0.1)) - 0.024, 2);
} }), { list: [['One of one', { body: anod('#4c4c50'), light: anod('#b4b3b7'), mid: anod('#77777a'), dark: anod('#47474b') }, 'Forged Damascus steel, polished', 1]] });

// --- Cadlab CNC: Timascus ----------------------------------------------------
// Titanium alloys in layers, coloured with a flame. The blue ones are cut along the layers, the bronze one across a wild pattern.
const LAID = (x, y, z) => { const w = z + 0.05 * noise(x * 2 + 3, y * 1.6, z * 1.5, 5); return abs(w / 0.12 - round(w / 0.12)) * 0.12 - 0.032; };
const WILD = (x, y, z) => { const w = z * 0.8 + 0.25 * x + 0.85 * noise(x * 1.5 + 4, y * 1.5 + 1, z * 2.1, 11); return abs(w / 0.13 - round(w / 0.13)) * 0.13 - 0.033; };
const layered = (f, m) => metal(() => {}, { edge: 0.035, corner: 0.09, sides: (x, y, z) => { if (dist() < 0.04) paint(f(x, y, z), above() > -0.03 ? m : 1); } });
found('cadlab-cnc-timascus', 'body layer heart', { heart: 'layer' }, layered(LAID, 2), {
  shapes: { wild: { map: layered(WILD, 2), step: 0.85, of: (name) => name === 'Bronze' } },
  list: [
    ['Blue', { body: shiny('#2b2833'), layer: { c: ['#8a6f46', '#6d5590', '#2f62c4', '#2f8fdc', '#59b9e6'], mix: 'fade', axis: 'z', metal: true }, heart: shiny('#8a5640') }, 'Titanium Damascus, flame-coloured'],
    ['Bronze', { body: shiny('#4c2b1f'), layer: shiny('#93805a'), heart: shiny('#80543c') }, 'Titanium Damascus, flame-coloured'],
  ] });

// --- Bunnylake: Confetti Blank -----------------------------------------------
// A plain blank painted with pink nail polish that is full of small blue and cream-yellow sticks.
const bits = (p, q, seed, cell) => {
  const i = floor(p / cell), j = floor(q / cell), a = noise(i, j, 1, seed) * PI, c = cos(a) * cell * 0.4, s = sin(a) * cell * 0.4, x = p - (i + 0.5) * cell, y = q - (j + 0.5) * cell;
  return noise(i, j, 2, seed) > 0.7 ? 1 : line(x, y, -c, -s, c, s, 0.019);
};
found('bunnylake-confetti-blank', 'body blue cream', {}, metal(() => {}, { edge: 0.09, corner: 0.2, sides: (x, y, z) => {
  if (dist() > 0.03) return;
  const top = above() > -0.05, [p, q] = top ? [x, y] : abs(x) > abs(y - 0.05) ? [y + 7, z] : [x + 13, z];
  paint(bits(p, q, 3, 0.15), 2);
  paint(bits(p + 0.07, q + 0.05, 8, 0.14), 1);
} }), { list: [['Pink with confetti', { body: '#e0366c', blue: '#2590cc', cream: '#ecd9a2' }, 'Blank keycap painted with nail polish']] });

// --- CannonKeys: M7 Game Console ---------------------------------------------
// A small games console: a raised block with a sunken screen and a pixel heart, a lower deck in front with a cross and two round buttons, and four holes in each side.
const HEART = (u, v) => { const a = abs(u); return min(rect(a - 0.13, v - 0.14, 0.065, 0.1), rect(u, v - 0.09, 0.25, 0.09), rect(u, v - 0.06, 0.19, 0.12), rect(u, v - 0.02, 0.13, 0.14), rect(u, v + 0.02, 0.065, 0.16)); };
found('cannonkeys-m7-game-console-keycaps', 'body screen heart pad keys dark', { dark: 'heart' }, (x, y, z) => {
  const t = clamp(z / 1.2), roof = 1.2 + 0.03 * (y - 0.8);
  begin();
  const side = rect(x, y + 0.055 * t, 1 - 0.23 * t, 1 - 0.135 * t, 0.15) * 0.97;
  add(smax(smax(side, z - roof, 0.06), -z, 0.04), 0);
  if (dist() > 0.4) return dist();
  carve(max(-rect(x, y - 0.18, 0.74, 0.62, 0.14), 0.86 - z, y + 0.2), 0.04);
  carve(max(-rect(x, y - 0.2, 0.71, 0.6, 0.14), 0.86 - z, z - 0.96, y + 0.2), 0.02, 0);
  if (z > 0.95 && y > -0.5) {
    const v = y - 0.21;
    carve(max(rect(x, v, 0.55, 0.42, 0.08), roof - 0.09 - z), 0.02, 5);
    add(max(rect(x, v, 0.525, 0.395, 0.07), z - roof + 0.07), 1);
    raise(HEART(x, v - 0.02), 0.03, 2);
  } else if (y < -0.3 && z > 0.6) {
    const v = y + 0.69, p = x + 0.4, cross = min(rect(p, v, 0.2, 0.08, 0.03), rect(p, v, 0.08, 0.2, 0.03)), keys = min(hypot(x - 0.27, v + 0.09), hypot(x - 0.46, v - 0.09)) - 0.105;
    carve(max(min(cross - 0.03, line(x, v, 0.27, -0.09, 0.46, 0.09, 0.125)), 0.79 - z), 0.01, 5);
    add(smax(cross, abs(z - 0.86) - 0.08, 0.03), 3);
    add(smax(keys, abs(z - 0.86) - 0.09, 0.03), 4);
    paint(max(line(x, v, 0.27, -0.09, 0.46, 0.09, 0.09), 0.76 - z, z - 0.82), 4);
  }
  if (z < 0.8) carve(hypot(every(y + 0.05, 4, 0.36), z - 0.62) - 0.05 + 0.4 * max(0, 0.75 - abs(x)), 0.01, 5);
  return dist();
}, { step: 0.8, list: [
  ['Black', { body: anod('#3a3a3d'), screen: '#a3a3a6', heart: '#262629', pad: '#4490cc', keys: '#ff74b6' }],
  ['Gray', { body: anod('#a9a69c'), screen: '#6b9873', heart: '#26262a', pad: '#2a2827', keys: '#7d3550' }],
  ['Blue-Gray', { body: anod('#7a88ad'), screen: '#6c9078', heart: '#2a2a2a', pad: '#ff7330', keys: '#35a25c' }],
  ['Teal', { body: anod('#1fb2d6'), screen: '#8f9db0', heart: '#28282b', pad: '#e8e8ea', keys: '#dc9c10' }],
  ['Green', { body: anod('#52c0a2'), screen: '#a5a8a8', heart: '#28282b', pad: '#cf940c', keys: '#e2e2de' }],
  ['Red', { body: anod('#ea4249'), screen: '#ab9a9a', heart: '#28282b', pad: '#ece6df', keys: '#2b2827' }],
  ['Purple', { body: anod('#a883cc'), screen: '#b2aeb4', heart: '#28282b', pad: '#44c4b5', keys: '#eea60a' }],
  ['Black with orange and grey', { body: anod('#3d4247'), screen: '#86b0c8', heart: '#26292d', pad: '#e5a06e', keys: '#94c0de' }],
].map((l) => [...l, 'Anodised aluminium, silicone buttons']) });

// --- CatCaps: Bobby the Walrus -----------------------------------------------
// A walrus face on a plain key: round eyes under tufted brows, two nostrils, a wide shaggy moustache over the front edge and two fat tusks.
const WHISKERS = [
  [0.08, -0.62, 0.93, 0.11, -0.91, 0.76], [0.28, -0.62, 0.93, 0.36, -0.95, 0.72], [0.42, -0.62, 0.92, 0.61, -0.97, 0.61], [0.54, -0.56, 0.9, 0.82, -0.89, 0.54], [0.62, -0.44, 0.9, 0.92, -0.64, 0.57],
];
found('catcaps-bobby-the-walrus', 'body hair eye tusk', { hair: 'body', tusk: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.03, 1.02), 0);
  if (dist() > 0.5) return dist() - 0.25;
  melt(egg(x, y + 0.34, z - 0.86, 0.72, 0.52, 0.27), 0.12, 0);
  carve(max(ax - 0.36, y + 0.95 - 0.27 * z, (0.22 - z) * 0.35), 0.12, 0);
  if (z > 0.8) {
    melt(egg(ax - 0.5, y - 0.28, z - 0.98, 0.26, 0.28, 0.16), 0.08, 0);
    if (y > 0) {
      const p = ax - 0.55, q = y - 0.24, a = atan2(q, p), w = (a - 0.75) / 0.75, f = w - clamp(round(w), -1, 1);
      melt(smax(ball(p - 0.08, (q - 0.08) * 0.95, (z - 0.98) * 0.95, 0.3) + 0.26 * f * f, -(p + q + 0.05), 0.08), 0.05, 1);
    }
    add(ball(ax - 0.52, y - 0.17, z - 1.12, 0.195), 2);
    carve(ball(ax - 0.11, y + 0.06, z - 1.12, 0.075), 0.03);
  }
  if (y < 0) {
    const t = z - 0.36;
    add(egg(ax - 0.47 - 0.05 * t, y + 0.95 - 0.18 * t, t, 0.175 - 0.05 * clamp(-t * 3), 0.15, 0.35), 3);
    let d = egg(x, y + 0.6 - 0.12 * ax * ax, z - 0.94 + 0.12 * ax * ax, 0.82, 0.26, 0.17);
    for (let i = 0; i < 5; i++) { const w = WHISKERS[i]; d = smin(d, limb(ax, y, z, w[0], w[1], w[2], w[3], w[4], w[5], 0.125, 0.105), 0.02); }
    melt(d, 0.05, 1);
  }
  return dist();
}, { step: 0.75, list: [
  ['Grape Herd', { body: '#9a6d9e', eye: '#2fa572' }],
  ['Snow Herd', { body: '#8db4d4', eye: '#efe9d4' }],
  ['Watermelon Herd', { body: '#69b48c', eye: '#dc3348' }],
  ['Toxic Sludge Herd', { body: { c: ['#2c6846', '#3c7843', '#6b8b41'], mix: 'marble', metal: true, satin: true }, eye: '#ddd338' }],
  ['Blood Rust', { body: anod('#b23a1e'), eye: '#e2718c' }],
  ['Prototype, yellow and orange', { body: '#eedb35', hair: '#ef7a2a', eye: '#ef7a2a', tusk: '#eedb35' }],
  ['Prototype, blue and coral', { body: '#6683ae', hair: '#e8646a', eye: '#e8646a' }],
  ['Prototype, coral', { body: '#e2535e', hair: '#ea6670', eye: '#ea6670' }],
] });

// --- BRIZ: Step the Ceph -----------------------------------------------------
// A cephalopod sitting on a rock: a big smooth head with two knobs behind and three flat eyes on top, over a skirt of arms that hang and loop down all round.
// The same points with every corner cut off, so that a tube through them bends softly.
const round4 = (p) => { const o = p.slice(0, 4), n = p.length / 4; for (let i = 0; i < n - 1; i++) for (const t of [0.25, 0.75]) if (!(i === 0 && t < 0.5) && !(i === n - 2 && t > 0.5)) for (let k = 0; k < 4; k++) o.push(lerp(p[i * 4 + k], p[i * 4 + 4 + k], t)); return [...o, ...p.slice(-4)]; };
const ARMS = [
  [0.09, 0.45, 1.15, 0.13, 0.12, 0.92, 0.85, 0.14, 0.13, 1.02, 0.42, 0.13], [0.24, 0.45, 1.15, 0.13, 0.42, 0.9, 0.85, 0.14, 0.44, 1.0, 0.45, 0.13],
  [0.36, 0.42, 1.18, 0.14, 0.68, 0.76, 0.85, 0.14, 0.76, 0.9, 0.42, 0.13], [0.42, 0.32, 1.16, 0.14, 0.88, 0.46, 0.85, 0.14, 0.97, 0.56, 0.44, 0.13],
  [0.42, 0.22, 1.12, 0.13, 0.92, 0.18, 0.85, 0.14, 1.0, 0.24, 0.42, 0.13], [0.42, 0.1, 1.08, 0.12, 0.86, -0.12, 0.86, 0.12, 1.0, -0.12, 0.56, 0.11, 0.98, -0.42, 0.42, 0.11, 0.84, -0.44, 0.62, 0.1],
  [0.4, 0, 1.02, 0.12, 0.78, -0.4, 0.84, 0.12, 0.94, -0.72, 0.58, 0.11, 0.7, -0.96, 0.44, 0.11], [0.34, -0.2, 0.95, 0.11, 0.56, -0.68, 0.82, 0.12, 0.6, -0.98, 0.58, 0.12, 0.28, -1.0, 0.44, 0.11, 0.16, -0.88, 0.66, 0.1],
].map(round4).map((p) => { let n = 0, c = [0, 0, 0], r = 0; for (let i = 0; i < p.length; i += 4, n++) for (let k = 0; k < 3; k++) c[k] += p[i + k]; c = c.map((v) => v / n); for (let i = 0; i < p.length; i += 4) r = max(r, hypot(p[i] - c[0], p[i + 1] - c[1], p[i + 2] - c[2]) + p[i + 3]); return { p, a: c[0], b: c[1], c: c[2], r }; });
found('briz-step-the-ceph', 'body rock eye left right', { left: 'eye', right: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.08, 0, 0.62), 1);
  if (dist() > 1.4) return dist() - 1.2;
  if (dist() < 0.07 && z < 0.7) swell(-0.055 * smooth(0.42, 0.62, noise(x * 9 + 3, y * 9, z * 9, 4)) * smooth(0.02, 0.2, z));
  const q0 = clamp((z - 0.35) / 0.8);
  add(smax(hypot(max(abs(x) - 0.35, 0), max(abs(y - 0.03) - 0.35, 0)) - lerp(0.56, 0.24, q0 * (0.4 + 0.6 * q0)), max(0.46 - z, z - 1.3), 0.12) * 0.85, 0);
  let d = 1e9;
  const far = hypot(max(abs(x) - 0.35, 0), max(abs(y) - 0.35, 0), max(z - 1.0, 0)) - 0.74;
  if (far > 0.17 || dist() > 0.36) d = max(far - 0.05, dist() - 0.24);
  else if (z > 0.25 && z < 1.5) {
    const X = ax * 1.07, Y = y * 1.07, Z = z - 0.05;
    const near = dist() + 0.085;
    for (let i = 0; i < ARMS.length; i++) { const a = ARMS[i], q = min(d, near) + a.r; if ((X - a.a) ** 2 + (Y - a.b) ** 2 + (Z - a.c) ** 2 < q * q) d = min(d, tube(X, Y, Z, a.p) * 0.92); }
  }
  melt(d - 0.012, 0.07, 0);
  if (z > 0.75) {
    melt(egg(x, y - 0.22, z - 1.24, 0.56, 0.5, 0.36), 0.14, 0);
    melt(egg(x, y + 0.42, z - 1.3, 0.5, 0.56, 0.42), 0.1, 0);
    melt(limb(ax, y, z, 0.3, 0.25, 1.3, 0.45, 0.44, 1.46, 0.2, 0.18), 0.1, 0);
    const e = dist();
    if (z > 1.3 && e < 0.1) { const p = hypot(x, (y + 0.24) * 0.9) - 0.14, q = hypot(ax - 0.25, (y + 0.62) * 0.9) - 0.14; add(smax(p, e - 0.035, 0.04), 2); add(smax(q, e - 0.035, 0.04), x < 0 ? 3 : 4); }
  }
  return dist();
}, { step: 0.85, list: [
  ['Pink on stone', { body: '#d182bb', rock: '#b9a6a3', eye: '#55bcc0' }],
  ['Lime on blue', { body: '#c5dd8e', rock: '#62a8da', eye: '#5aa8dc' }],
  ['Coral on lime', { body: '#dc6079', rock: '#cfdc9c', eye: '#5a9fd6' }],
  ['Teal', { body: '#6fc6c3', rock: '#76c4bd', eye: '#d3e07c' }],
  ['Grey', { body: '#83828b', rock: '#85848c', eye: '#ec8636' }],
  ['Orange on white', { body: '#f2a066', rock: '#e4dfd9', eye: '#9470c0' }],
  ['Orange', { body: '#f4a878', rock: '#f0a272', eye: '#cde08a' }],
  ['White on grey', { body: '#eeebe5', rock: '#7b7b83', eye: '#ec86a4', left: '#e8e08c', right: '#6cc2c4' }],
  ['Purple on pink', { body: '#8c60b8', rock: '#d585b2', eye: '#bcdc58' }],
  ['Blue on yellow', { body: '#63aee6', rock: '#e4dc94', eye: '#ee9098' }],
  ['Lime on grey', { body: '#bfe287', rock: '#74757f', eye: '#efeee6' }],
  ['Gold on stone', { body: shiny('#b08645'), rock: { c: '#cbbfb8', flake: '#d8b04c', density: 0.2 }, eye: shiny('#b08645') }],
  ['Copper and verdigris on red', { body: { c: ['#a86240', '#b57250', '#8fbfb8'], mix: 'marble', metal: true, satin: true }, rock: '#d2566c', eye: { c: ['#a86240', '#b57250', '#8fbfb8'], mix: 'marble', metal: true, satin: true } }],
] });

// --- Capsmiths: Succulent Echeveria ------------------------------------------
// A rosette of thick round leaves, three rings of five and three buds in the middle, in a white pot with slanting ridges and a round opening.
/** Two of n leaves in a ring that are nearest: middle at (R, Z), rising by `tilt` degrees, `len`, `wid` and `fat` half their size. The first one points to `from`. */
const leaves = (x, y, z, n, from, R, Z, tilt, len, wid, fat) => {
  const s = 2 * PI / n, r = hypot(x, y), w = atan2(y, x) - (from * PI) / 180, i = round(w / s), c = cos((tilt * PI) / 180), e = sin((tilt * PI) / 180);
  if (hypot(r - R, z - Z) - len - 0.1 > dist()) return 1e9;
  let d = 1e9;
  for (const k of [i, w / s > i ? i + 1 : i - 1]) {
    const a = w - k * s, p = r * cos(a) - R, q = r * sin(a), h = z - Z, l = p * c + h * e, u = h * c - p * e;
    d = min(d, egg(l, q * (1 + 0.55 * clamp(-l / len)) * (1 + 0.25 * clamp(l / len - 0.45)), u - 0.35 * q * q - 0.25 * l * l, len, wid, fat));
  }
  return d * 0.85;
};
found('capsmiths-succulent-echeveria', 'body pot', {}, (x, y, z) => {
  const t = clamp(z / 0.64), r = hypot(x, y);
  begin();
  const wall = lerp(rect(x, y, 1, 1, 0.24), r - 0.9, t * 0.8);
  if (max(wall, z - 0.64) > 1.4) return max(wall, z - 0.64) - 1.2;
  const run = abs(x) > abs(y) ? y * (x > 0 ? 1 : -1) : -x * (y > 0 ? 1 : -1);
  add(smax(smax(wall - (abs(wall) < 0.1 ? 0.02 * sin((run + 0.8 * z) * 22) : 0), z - 0.64, 0.06), -z, 0.03) * 0.8, 1);
  carve(max(r - 0.76, 0.54 - z), 0.03, 0);
  add(egg(x, y, z - 0.75, 0.4, 0.4, 0.5), 0);
  const far = hypot(x, y, (z - 0.9) * 1.2) - 1.02;
  if (far > 0.2) add(far - 0.05, 0);
  else if (z > 0.4) {
    add(leaves(x, y, z, 5, -90, 0.64, 0.76, 16, 0.36, 0.33, 0.14), 0);
    add(leaves(x, y, z, 5, 90, 0.5, 0.99, 30, 0.34, 0.29, 0.13), 0);
    add(leaves(x, y, z, 5, -90, 0.32, 1.22, 42, 0.28, 0.22, 0.12), 0);
    add(leaves(x, y, z, 3, 90, 0.12, 1.45, 60, 0.2, 0.115, 0.1), 0);
  }
  return dist();
}, { step: 0.75, list: [
  ['Mint', { body: { c: '#b6f0d9', clear: 0.5 }, pot: '#f2f1ee' }],
  ['Sakura', { body: { c: '#fbb8c8', clear: 0.5 }, pot: '#f2f1ee' }],
  ['Lavender', { body: { c: '#cbb6e8', clear: 0.5 }, pot: '#f2f1ee' }],
  ['White', { body: { c: '#f2f1ee', clear: 0.2 }, pot: '#f2f1ee' }],
] });

// --- Capsmiths: Rose ---------------------------------------------------------
// A rose that grows out of a square foot: four broad petals wound round each other flare over the edge, four smaller ones inside them, and a rolled-up heart.
/** The lip of a petal as [u, v, height, …], with its corners cut off twice so that it bends softly. */
const lip = (p) => { for (let r = 0; r < 2; r++) { const o = p.slice(0, 3), n = p.length / 3; for (let i = 0; i < n - 1; i++) for (const t of [0.25, 0.75]) if ((i || t > 0.5) && (i < n - 2 || t < 0.5)) for (let k = 0; k < 3; k++) o.push(lerp(p[i * 3 + k], p[i * 3 + 3 + k], t)); p = [...o, ...p.slice(-3)]; } return p; };
/** With the middle and the radius of the circle round it. */
const round1 = (p) => { let a = 0, b = 0, r = 0; const n = p.length / 3; for (let i = 0; i < p.length; i += 3) { a += p[i] / n; b += p[i + 1] / n; } for (let i = 0; i < p.length; i += 3) r = max(r, hypot(p[i] - a, p[i + 1] - b)); return { p, a, b, r }; };
const OUTER = [
  [-0.92, 0.02, 1.2, -0.92, 0.6, 1.42, -0.68, 0.95, 1.47, -0.25, 0.93, 1.42, 0.05, 0.78, 1.25], [-0.08, 0.76, 1.25, 0.5, 0.98, 1.48, 0.92, 0.78, 1.47, 0.98, 0.2, 1.38, 0.92, -0.16, 1.2],
  [0.99, -0.08, 1.3, 0.92, -0.62, 1.4, 0.4, -0.9, 1.3, -0.1, -0.84, 1.2, -0.44, -0.64, 1.14], [-1.0, 0.18, 1.36, -0.98, -0.4, 1.42, -0.66, -0.84, 1.3, -0.15, -1.02, 1.18, 0.2, -0.96, 1.08],
].map(lip).map(round1), INNER = [
  [-0.4, -0.02, 1.2, -0.52, 0.32, 1.42, -0.2, 0.64, 1.46, 0.3, 0.56, 1.3], [-0.08, 0.34, 1.3, 0.28, 0.5, 1.47, 0.54, 0.22, 1.44, 0.44, -0.1, 1.28], [-0.58, -0.02, 1.26, -0.48, -0.42, 1.38, -0.16, -0.54, 1.36, 0.2, -0.36, 1.24],
  [0.62, 0.2, 1.28, 0.72, -0.24, 1.38, 0.44, -0.6, 1.32, 0.04, -0.62, 1.18], [-0.18, -0.12, 1.3, -0.3, 0.12, 1.46, 0, 0.34, 1.5, 0.28, 0.12, 1.5, 0.26, -0.18, 1.46, 0.02, -0.32, 1.42, -0.16, -0.18, 1.34],
  [-0.08, -0.08, 1.4, -0.12, 0.08, 1.48, 0.04, 0.17, 1.52, 0.15, 0.05, 1.52, 0.1, -0.08, 1.5, 0, -0.06, 1.48, 0.02, 0.03, 1.47],
].map(lip).map(round1);
const petal = (x, y, z, o, r, near) => {
  if ((x - o.a) ** 2 + (y - o.b) ** 2 > (near + o.r + r) ** 2) return near;
  const p = o.p;
  let d = 1e9, top = 0;
  for (let i = 0; i < p.length - 3; i += 3) {
    const a = x - p[i], b = y - p[i + 1], c = p[i + 3] - p[i], e = p[i + 4] - p[i + 1], t = clamp((a * c + b * e) / (c * c + e * e)), q = (a - c * t) ** 2 + (b - e * t) ** 2;
    if (q < d) { d = q; top = lerp(p[i + 2], p[i + 5], t); }
  }
  return smax(sqrt(d) - r, z - top, 0.08);
};
found('capsmiths-rose', 'body', {}, (x, y, z) => {
  const t = clamp(z / 0.85), w = 1 - 0.26 * t ** 0.8;
  begin();
  add(smax(smax(rect(x, y, w, w, 0.1 + 0.4 * t * t), z - 0.92, 0.08), -z, 0.04) * 0.9, 0);
  if (dist() > 1.2) return dist() - 0.9;
  if (z > 0.45) {
    const s = 0.74 + 0.26 * smooth(0.55, 1.4, z) + 0.03 * max(0, z - 1.3);
    const far = max(rect(x, y, 1.04, 1.04, 0.4), z - 1.5);
    if (far > 0.15) { add(far - 0.02, 0); return dist(); }
    let d = (dist() + 0.06) / (s * 0.8);
    for (const p of OUTER) d = min(d, petal(x / s, y / s, z, p, 0.08, d));
    melt(d * s * 0.8, 0.05, 0);
    melt(slab(hypot(x * 0.95, y + 0.02) - 0.72, z, 0.7, 1.08, 0.1), 0.06, 0);
    d = dist() + 0.05;
    if (hypot(x, y) < 1.1) for (const p of INNER) d = min(d, petal(x, y, z, p, 0.078, d));
    melt(d * 0.9, 0.03, 0);
  }
  return dist();
}, { step: 0.7, list: [
  ['Sakura', { body: { c: '#f6b4c9', clear: 0.25 } }],
  ['Laser Purple', { body: { c: '#4d47bb', clear: 0.3 } }],
  ['Laser Pink', { body: { c: '#f4417f', clear: 0.3 } }],
  ['Laser Blue', { body: { c: '#1fb6ec', clear: 0.3 } }],
  ['Red', { body: { c: '#e8232b', clear: 0.2 } }],
  ['Clear', { body: { c: '#dcdad0', clear: 0.75 } }],
  ['Black', { body: '#2a2a2f' }],
  ['Lavender', { body: { c: '#c5bbe6', clear: 0.25 } }],
  ['Mint', { body: { c: '#9fe8cb', clear: 0.25 } }],
  ['Peach', { body: { c: '#fbcf9f', clear: 0.25 } }],
  ['White', { body: { c: '#eef0ea', clear: 0.25 } }],
  ['Gray', { body: { c: '#a9c0d0', clear: 0.25 } }],
] });
