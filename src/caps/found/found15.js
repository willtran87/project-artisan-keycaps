// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, paint, dist, clamp, smax } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { metal, sunk, flat, above, SA, path, soft, edge, less, disc, line, poly, rect, anod, shiny, coat, glows, JET } from '../models/metal.js';

const { abs, max, min, hypot, round, sqrt } = Math;

// --- RAMA WORKS: Minimal Black X ----------------------------------------
// RAMA's fat X with round ends in white enamel, on glossy black.

found('rama-minimal-black-x', 'body x', {}, metal((u, v) => {
  sunk(line(abs(u + 0.004), abs(v + 0.004), 0, 0, 0.318, 0.34, 0.15), 1, 0.03);
}), { list: [['Black PVD', { body: JET, x: '#ebebea' }, 'Brass with a black PVD coat, enamel']] });

// --- RAMA WORKS: Minimal Shapes -----------------------------------------
// One plain shape in the middle of a white cap: a red square, a green triangle or a blue circle, with soft corners.
const plain = (d) => metal((u, v) => sunk(d(u, v), 1, 0.025));
found('rama-minimal-shapes', 'body shape', {}, plain((u, v) => rect(u, v + 0.01, 0.328, 0.345, 0.085)), {
  shapes: {
    triangle: { map: plain((u, v) => soft(u, v, [0, 0.294, 0.314, -0.27, -0.314, -0.27], 0.06)), of: (name) => name === 'Green Triangle' },
    circle: { map: plain((u, v) => disc(u, v + 0.012, 0.326, 0.346)), of: (name) => name === 'Blue Circle' },
  },
  list: [
    ['Red Square', { body: coat('#efefed'), shape: '#d93848' }, 'Aluminium with a white e-coat, enamel', 236],
    ['Green Triangle', { body: coat('#efefed'), shape: '#74b249' }, 'Aluminium with a white e-coat, enamel', 217],
    ['Blue Circle', { body: coat('#efefed'), shape: '#236fbe' }, 'Aluminium with a white e-coat, enamel', 265],
  ],
});

// --- RAMA WORKS: Mizu Glow, Mizu White, SA Mizu -------------------------
// The character for water, large in the middle of the top. The same drawing on all three caps.
const WATER = [
  [-0.415, 0.23, -0.125, 0.22, -0.07, 0.165, -0.125, -0.03, -0.22, -0.2, -0.36, -0.362, -0.445, -0.272, -0.31, -0.12, -0.23, 0.01, -0.2, 0.108, -0.415, 0.115],
  [-0.047, 0.445, 0.068, 0.445, 0.063, 0.3, 0.09, 0.18, 0.13, 0.09, 0.23, 0.185, 0.315, 0.3, 0.405, 0.226, 0.29, 0.1, 0.185, -0.005, 0.29, -0.14, 0.455, -0.258,
    0.378, -0.372, 0.23, -0.255, 0.13, -0.12, 0.065, 0.01, 0.064, -0.39, 0.035, -0.45, -0.03, -0.47, -0.175, -0.46, -0.197, -0.345, -0.047, -0.352],
];
const water = (u, v) => sunk(max(rect(u, v, 0.48, 0.5), min(poly(u, v, WATER[0]), poly(u, v, WATER[1]))), 1, 0.03);
found('rama-mizu-glow', 'body water', {}, metal(water), {
  list: [['Navy with glow', { body: anod('#333c47'), water: glows('#82e3ea') }, 'Anodised aluminium, enamel that glows in the dark']],
});
found('rama-mizu-white', 'body water', {}, metal(water), {
  list: [['White with navy', { body: coat('#efefed'), water: '#2c3741' }, 'Aluminium with a white coat, enamel']],
});
// The SA cap is taller, its sides bulge and its top is a round bowl.
const SAMIZU = { ...SA, wx: 0.69, wy: 0.68, corner: 0.15, edge: 0.06 };
found('rama-sa-mizu', 'body water', {}, metal(water, {
  ...SAMIZU,
  sides: (x, y, z) => {
    const t = clamp(z / SAMIZU.high) ** 1.6, ax = abs(x) - 1 + (1 - SAMIZU.wx) * t + 0.12, ay = abs(y - 0.02 * t) - 1 + (1 - SAMIZU.wy) * t + 0.12;
    const side = (hypot(max(ax, 0), max(ay, 0)) + min(max(ax, ay), 0) - 0.12) * 0.92;
    add(max(smax(smax(side, above(), 0.06), -z, 0.03), 0.56 - max(abs(x), abs(y))), 0);
  },
}), {
  list: [
    ['Blue', { body: anod('#2f3a47'), water: glows('#7f9ccb', '#7fd8e2') }, 'Enamel that glows in the dark', 469],
    ['White', { body: coat('#e9e9e7'), water: '#2d3843' }, 'White coat, enamel', 273],
  ],
});

// --- RAMA WORKS: Modern Dolch, Modern Dolch Light ------------------------
// After the emblem of the old Dolch computers: a plain cap with one square pocket in the front right corner, filled with color.
const dolch = metal((u, v) => sunk(rect(u - 0.24, v + 0.39, 0.3, 0.3, 0.025), 1, 0.055));
found('rama-modern-dolch', 'body square', {}, dolch, {
  list: [
    ['Grey', { body: anod('#66676b'), square: '#54b0ac' }, 'Anodised aluminium, resin infill', 674],
    ['Red', { body: anod('#88474f'), square: '#3b383d' }, 'Anodised aluminium, resin infill', 422],
  ],
});
found('rama-modern-dolch-light', 'body square', {}, dolch, {
  list: [
    ['Grey', { body: anod('#5a5b5f'), square: '#83858b' }, 'Aluminium with a grey infill'],
    ['Cyan', { body: anod('#5a5b5f'), square: '#6fa3a3' }, 'Aluminium with a cyan infill'],
    ['Red', { body: anod('#5a5b5f'), square: '#dc6275' }, 'Aluminium with a red infill'],
  ],
});

// --- RAMA WORKS: Modern Dolch Swirl --------------------------------------
// A soft silicone cap, dark grey with big swirls of cyan, and a very shallow X with cut-off arms pressed into the top.
const CUTX = [0, 0, 0, 0.2, 0.19, 0.5, 0.4, 0.5, 0.4, 0.35, 0.17, 0];
found('rama-modern-dolch-swirl', 'body smear swirl', {}, metal((u, v) => {
  sunk(poly(abs(u), abs(v), CUTX), 0, 0.03);
}, {
  sides: (x, y, z) => {
    if (abs(dist()) > 0.06) return;
    const a = x * 0.75 + y * 0.45 + z * 0.48, b = y * 0.8 - x * 0.6, c = z * 0.88 - x * 0.27 - y * 0.35, w = noise(a * 1.3, b * 1.3, c * 1.3, 14) * 1.6;
    const n = noise(a * 0.9 + 2, b * 2.9 + w, c * 2.9 + 4 - w, 3);
    if (n > 0.53) paint(-1, n > 0.55 ? 2 : 1);
  },
}), { list: [['Swirl', { body: coat('#41444c'), smear: coat('#4f8488'), swirl: coat('#64cecc') }, 'Silicone']] });

// --- THOK: Momo Yume -----------------------------------------------------
// A sleeping peach with two leaves and a stem, cut as a groove into a pink cap with round corners and a turned-in foot.
const PEACH = [0, 0.235, -0.12, 0.238, -0.22, 0.21, -0.305, 0.13, -0.35, 0, -0.338, -0.12, -0.28, -0.25, -0.19, -0.365, -0.09, -0.45, 0.015, -0.485, 0.11, -0.445, 0.21, -0.355, 0.3, -0.235, 0.352, -0.1, 0.362, 0, 0.33, 0.12, 0.25, 0.2, 0.13, 0.24];
const LEAVES = [[-0.01, 0.3, -0.06, 0.4, -0.18, 0.455, -0.29, 0.445, -0.36, 0.41, -0.32, 0.31, -0.24, 0.22], [0, 0.28, 0.07, 0.355, 0.19, 0.385, 0.29, 0.35, 0.37, 0.27, 0.29, 0.18], [0.032, 0.44, 0.01, 0.34, -0.01, 0.24, -0.022, 0.13]];
found('thok-momo-yume', 'body line', { line: 'body' }, metal((u, v) => {
  if (above() > 0.2) return;
  const e = abs(u - 0.0) - 0.15;
  sunk(min(path(u, v, PEACH, 0.028, true), ...LEAVES.map((p) => path(u, v, p, 0.027)), path(e, v, [-0.042, -0.055, -0.02, -0.09, 0.02, -0.09, 0.042, -0.055], 0.025), line(u, v, -0.07, -0.23, 0.066, -0.23, 0.028)), 1, 0.042);
}, {
  wx: 0.67, corner: 0.17, edge: 0.06,
  sides: (x, y, z) => { if (z < 0.4) carve(0.93 * (0.94 + 0.45 * z - max(abs(x), abs(y))), 0.04); },
}), { list: [['Pink', { body: coat('#f2c1b3'), line: coat('#dba99c') }, 'Brass with a pink powder coat']] });

// --- RAMA WORKS: Monochrome O --------------------------------------------
// RAMA's O, a wide flat ring cut into steel, under a coat that runs from green through cyan to pink.
found('rama-monochrome-o', 'body top o rim', {}, metal((u, v) => {
  const e = max(abs(u) - 0.59, abs(v) - 0.74);
  if (e < 0) flat(-1, 1); else flat(-1, 3);
  sunk(less(disc(u, v + 0.01, 0.495, 0.515), disc(u, v + 0.01, 0.205)), 2, 0.05);
}), { list: [['Multicolour PVD', {
  body: { c: ['#b0639f', '#7c86bd', '#2fb2a4', '#35b591', '#3fa0b4', '#6a9cc0'], mix: 'fade', axis: 'x', metal: true },
  top: { c: ['#7fd98a', '#6fdf74', '#55cf5c', '#4fae4c', '#5a4a34', '#4a2430'], mix: 'fade', axis: 'x', metal: true },
  o: { c: ['#16cfd2', '#16cfd2', '#12c2c8', '#12a6c0', '#1c5c96', '#173d70'], mix: 'fade', axis: 'x', metal: true },
  rim: shiny('#d9568f'),
}, 'Stainless steel with a PVD coat in many colors']] });

// --- RAMA WORKS: Monochrome Wave -----------------------------------------
// RAMA's wave: five hollow flutes across the whole top with sharp ridges between them. Black, with a few white specks.
found('rama-monochrome-wave', 'body', {}, metal((u, v) => {
  const w = v - 0.025 - 0.29 * clamp(round((v - 0.025) / 0.29), -2, 2);
  carve(hypot(w, above() - 0.175) - 0.227, 0.008);
}, { dish: 0, edge: 0.03, corner: 0.1 }), { list: [['Black', { body: { ...anod('#2b2b2d'), flake: '#e8e8ea', density: 0.012 } }, 'Anodised aluminium']] });

// --- RAMA WORKS: Moonlight Campfire --------------------------------------
// A flame inside a flame over two crossed logs, drawn with one even groove in pale gold.
const drop = (u, v, r, top) => { const s = r / top, c = sqrt(1 - s * s); return min(disc(u, v, r), poly(u, v, [0, top, r * c, r * s, 0, 0, -r * c, r * s])); };
const LOGS = [
  [-0.345, -0.31, -0.31, -0.262, 0.235, -0.03, 0.29, -0.028, 0.322, -0.065, 0.345, -0.13, 0.318, -0.17, 0.25, -0.198, -0.28, -0.43, -0.32, -0.4, -0.345, -0.31],
  [0.212, -0.07, 0.25, -0.19], [-0.085, -0.115, -0.26, -0.035, -0.31, -0.025, -0.345, -0.07, -0.362, -0.13, -0.335, -0.17, -0.27, -0.2, -0.24, -0.06],
  [0.07, -0.345, 0.28, -0.43, 0.325, -0.385, 0.35, -0.31, 0.32, -0.27, 0.262, -0.252],
];
const MOON = shiny('#b9a970'), CUT = shiny('#8a7a48');
found('rama-moonlight-campfire', 'body line', { line: 'body' }, metal((u, v) => {
  if (above() > 0.2) return;
  const f = min(edge(drop(u + 0.012, v - 0.105, 0.168, 0.32), 0.024), edge(drop(u + 0.012, v - 0.105, 0.085, 0.15), 0.022));
  sunk(min(f, ...LOGS.map((p) => path(u, v, p, 0.023)), line(u, v, 0.285, -0.09, 0.303, -0.145, 0.024), line(u, v, -0.297, -0.085, -0.31, -0.13, 0.024)), 1, 0.04);
}), { list: [['Gold PVD', { body: MOON, line: CUT }, 'Brass with a gold PVD coat']] });

// --- RAMA WORKS: Moonlight Fox -------------------------------------------
// A sitting fox that looks over its shoulder to the left, its tail with a pale tip curled up behind it, in one even groove.
const FOX = [
  [0.045, 0.21, 0.075, 0.31, 0.085, 0.41, 0.05, 0.408, -0.04, 0.345, -0.1, 0.278, -0.14, 0.253, -0.2, 0.235, -0.255, 0.17, -0.352, 0.125, -0.345, 0.09, -0.26, 0.05, -0.128, 0.015, -0.128, -0.05, -0.15, -0.14, -0.18, -0.19, -0.252, -0.265,
    -0.19, -0.335, -0.1, -0.398, 0, -0.43, 0.09, -0.43, 0.17, -0.41, 0.265, -0.33, 0.325, -0.22, 0.332, -0.09, 0.285, 0.03, 0.19, 0.135, 0.06, 0.205],
  [0.055, 0.2, 0.12, 0.06, 0.158, -0.1, 0.162, -0.25, 0.145, -0.41], [0.165, -0.115, 0.24, -0.045, 0.33, -0.09],
];
found('rama-moonlight-fox', 'body line', { line: 'body' }, metal((u, v) => {
  if (above() > 0.2) return;
  sunk(min(...FOX.map((p) => path(u, v, p, 0.023))), 1, 0.04);
}), { list: [['Gold PVD', { body: MOON, line: CUT }, 'Brass with a gold PVD coat']] });
