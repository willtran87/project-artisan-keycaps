// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, carve, dist, clamp, smax, smooth } from '../../render/sdf.js';
import { metal, longMetal, sunk, flat, path, edge, less, word, disc, line, poly, rect, anod, shiny, coat, glows } from '../models/metal.js';

const { abs, max, min, hypot, atan2, floor, round, PI } = Math;

/** Like metal(), for a key whose foot stands straight up as far as `step` before the walls lean inwards: a slightly bigger key, cut off all round. */
const footed = (draw, o, step) => {
  const p = 1 + (step * (1 - o.wx)) / (o.high - step), q = 1 + (step * (1 - o.wy)) / (o.high - step), { sides } = o;
  const m = metal((u, v) => draw(u * p, v * q), { ...o, wx: o.wx / p, wy: o.wy / q, sides: sides && ((x, y, z) => sides(x * p, y * q, z)) });
  return (x, y, z) => max(m(x / p, y / q, z), rect(x, y, 1, 1, 0.08)) * 0.96;
};

// --- THOK: Awareness ------------------------------------------------------
// The red ribbon laid as one line: it draws a heart, crosses over itself and runs out flat to both sides.
const THOK = { wx: 0.66, wy: 0.79, cy: 0.05, high: 1.08, corner: 0.17, edge: 0.06 };
const RIBBON = [-0.01, 0.335, -0.09, 0.39, -0.18, 0.412, -0.265, 0.385, -0.318, 0.32, -0.33, 0.235, -0.3, 0.125, -0.24, 0.01, -0.15, -0.105, -0.05, -0.2, 0.06, -0.275, 0.18, -0.32, 0.3, -0.342, 0.43, -0.343];
const RIBBON2 = [-0.01, 0.335, 0.08, 0.39, 0.17, 0.412, 0.25, 0.385, 0.302, 0.32, 0.317, 0.235, 0.29, 0.125, 0.23, 0.01, 0.075, -0.17];
found('thok-awareness', 'body ribbon', {}, footed((u, v) => {
  if (abs(u) > 0.55 || v > 0.55 || v < -0.46) return;
  const over = path(u, v, RIBBON, 0.064), under = min(path(u, v, RIBBON2, 0.064), path(u, v, [-0.44, -0.343, -0.32, -0.34, -0.2, -0.315, -0.06, -0.265], 0.064));
  sunk(min(over, v > 0.15 ? under : max(under, 0.032 - over)), 1, 0.05);
}, THOK, 0.13), { list: [['White', { body: coat('#ebe7e6'), ribbon: { c: '#b01f2e', matte: true } }, 'Metal with a white coat']] });

// --- THOK: Soju Red -------------------------------------------------------
// The screw top of a soju bottle as a key: a flat top with a knurled band round it, two ridges below and a wide foot with a row of slits.
const QUARTER = (x, y, a, b, r) => {                     // how far along the wall a point is, from the middle of the front to the middle of the side
  const X = abs(x), Y = abs(y), p = X - a + r, q = Y - b + r;
  if (p < 0) return X;
  if (q < 0) return a - r + (PI / 2) * r + (b - r - Y);
  return a - r + atan2(p, q) * r;
};
found('thok-soju-red', 'body', {}, (x, y, z) => {
  const t = clamp(z / 1.1), a = 1 - 0.2 * t, b = 1 - 0.16 * t, r = 0.36 + 0.06 * t, Y = y - 0.02 * t, qx = abs(x) - a + r, qy = abs(Y) - b + r;
  let wall = (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r) * 0.97;
  begin();
  if (wall > 0.3 || z > 1.4) return max(wall, z - 1.1) - 0.05;
  for (const g of [0.835, 0.66, 0.44]) { const w = g - z; wall += 0.065 * smooth(-0.012, 0.012, w) * (1 - smooth(0.02, 0.1, w)); }
  add(smax(smax(wall, z - 1.1, 0.05), -z, 0.04), 0);
  if (abs(dist()) < 0.12) {
    const L = a + b - (2 - PI / 2) * r, s = QUARTER(x, Y, a, b, r), k = L / 11, n = L / 3;
    if (z > 0.8 && z < 1.08) carve(max(line((floor(s / k) + 0.5) * k - s, z, 0, 0.905, 0, 1.005, 0.034), -wall - 0.035), 0.012, 0);
    if (z < 0.3) carve(max(line((floor(s / n) + 0.5) * n - s, z, -0.24, 0.15, 0.24, 0.15, 0.034), -wall - 0.05), 0.012, 0);
  }
  return dist();
}, { step: 0.7, list: [['Red', { body: coat('#e52a3a') }, 'Solid brass with a red powder coat']] });

// --- Zaprisco: Solid Titanium --------------------------------------------
// A plain key of blasted titanium, with nothing on it.
const PLAIN = { wx: 0.63, wy: 0.76, high: 1.1, dish: 0.07, edge: 0.045, corner: 0.1 };
found('zaprisco-solid-titanium', 'body', {}, metal(() => {}, PLAIN), { wide: longMetal(() => {}, PLAIN), list: [
  ['Raw titanium', { body: anod('#a8a49b') }, 'Titanium'],
  ['Azure', { body: anod('#4fa3c4') }, 'Anodised titanium'],
  ['Magenta', { body: anod('#c95a9b') }, 'Anodised titanium'],
  ['Raw titanium 2u', { body: anod('#a8a49b') }, 'Titanium'],
  ['Raw titanium 2.25u', { body: anod('#a8a49b') }, 'Titanium'],
  ['Raw titanium 2.75u', { body: anod('#a8a49b') }, 'Titanium'],
] });

// --- RAMA WORKS: 80082 ----------------------------------------------------
// RAMA's big round-ended X in slate grey.
found('rama-80082', 'body x', {}, metal((u, v) => sunk(line(abs(u + 0.004), abs(v), 0, 0, 0.312, 0.335, 0.153), 1, 0.045)), { list: [
  ['Pink', { body: anod('#ec6582'), x: { c: '#3d424e', matte: true } }, 'Anodised aluminium, enamel', 631],
  ['Blue', { body: anod('#66c8e0'), x: { c: '#3d424e', matte: true } }, 'Anodised aluminium, enamel', 423],
] });

// --- RAMA WORKS: GMK A Shrimp ---------------------------------------------
// A shrimp curled up from the side: a big head with a ringed eye and a second eye in front, three rings of tail, a fan and three little legs.
const SHRIMP = [-0.42, 0.14, -0.41, 0.17, -0.35, 0.27, -0.26, 0.36, -0.17, 0.4, -0.08, 0.41, 0.02, 0.385, 0.1, 0.32, 0.15, 0.23, 0.175, 0.12, 0.165, 0.04, 0.12, -0.01, 0.03, -0.045, -0.09, -0.07, -0.17, -0.1, -0.3, -0.115, -0.325, -0.155, -0.36, -0.155, -0.405, -0.205, -0.435, -0.195, -0.44, 0];
const RINGS = [
  [0.075, 0.405, 0.12, 0.413, 0.2, 0.385, 0.28, 0.31, 0.325, 0.21, 0.32, 0.1, 0.28, 0.02, 0.2, -0.03, 0.18, -0.015, 0.208, 0.08, 0.197, 0.2, 0.155, 0.3, 0.085, 0.385],
  [0.375, 0.22, 0.4, 0.21, 0.42, 0.12, 0.41, 0.03, 0.37, -0.04, 0.3, -0.09, 0.25, -0.095, 0.22, -0.07, 0.3, -0.02, 0.35, 0.08, 0.363, 0.2],
  [0.4, -0.09, 0.395, -0.14, 0.35, -0.2, 0.28, -0.232, 0.23, -0.21, 0.21, -0.135, 0.25, -0.13, 0.32, -0.125, 0.37, -0.095],
  [0.19, -0.2, 0.22, -0.25, 0.25, -0.27, 0.29, -0.265, 0.285, -0.32, 0.25, -0.4, 0.2, -0.43, 0.14, -0.43, 0.115, -0.41, 0.09, -0.42, 0.075, -0.37, 0.085, -0.32, 0.065, -0.28, 0.085, -0.24, 0.13, -0.21],
  [-0.09, -0.1, -0.04, -0.1, -0.06, -0.17, -0.085, -0.18], [-0.012, -0.09, 0.027, -0.09, 0.032, -0.18, 0.008, -0.19], [0.05, -0.08, 0.088, -0.075, 0.105, -0.145, 0.08, -0.16],
];
found('rama-gmk-a-shrimp', 'body shrimp', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.52) return;
  const eye = disc(u + 0.195, v - 0.068, 0.076), front = disc(u + 0.43, v - 0.065, 0.075);
  let d = min(less(less(poly(u, v, SHRIMP), eye), front), disc(u + 0.195, v - 0.068, 0.036), disc(u + 0.43, v - 0.065, 0.036));
  for (const p of RINGS) d = min(d, poly(u, v, p));
  sunk(d, 1, 0.02);
}), { list: [['Red', { body: anod('#a84446'), shrimp: '#c6cfec' }, 'Anodised aluminium, enamel']] });

// --- KBM: Abyssal ----------------------------------------------------------
// The two signs for "deep sea" in a bold serif hand, blue on a nearly black wide key.
const DROP = [-1.15, 0.615, -1.11, 0.602, -1.04, 0.54, -1, 0.47, -0.998, 0.42, -1.025, 0.395, -1.06, 0.4, -1.09, 0.46];
const WAVE = [-0.99, 0.02, -0.9, -0.1, -0.92, -0.19, -0.98, -0.3, -1.06, -0.38, -1.14, -0.415, -1.07, -0.35, -1.02, -0.24, -0.995, -0.12];
const DEEP = [
  [-0.845, 0.62, -0.75, 0.55, -0.75, 0.43, -0.77, 0.4, -0.845, 0.345], [-0.35, 0.425, -0.24, 0.43, -0.24, 0.155, -0.3, 0.18, -0.33, 0.22, -0.33, 0.39],
  [-0.68, 0.4, -0.6, 0.35, -0.592, 0.24, -0.65, 0.15, -0.74, 0.05, -0.765, 0.105, -0.83, 0.175, -0.735, 0.14, -0.685, 0.19, -0.675, 0.26],
  [-0.49, 0.33, -0.41, 0.28, -0.41, 0.07, -0.36, 0.03, -0.33, 0.045, -0.325, 0.145, -0.245, 0.09, -0.245, -0.045, -0.38, 0.018, -0.43, 0.015, -0.485, -0.035],
  [-0.65, 0, -0.585, -0.04, -0.568, -0.12, -0.6, -0.28, -0.602, -0.46, -0.63, -0.5, -0.648, -0.47, -0.65, -0.28, -0.66, -0.1], [-0.42, -0.19, -0.35, -0.165, -0.265, -0.24, -0.34, -0.23],
  [-0.66, -0.1, -0.64, -0.27, -0.7, -0.36, -0.78, -0.415, -0.86, -0.435, -0.77, -0.365, -0.7, -0.265, -0.665, -0.16], [-0.57, -0.12, -0.555, -0.24, -0.5, -0.36, -0.385, -0.495, -0.47, -0.478, -0.55, -0.4, -0.6, -0.29, -0.61, -0.18],
];
const SEA = [
  [0.22, 0.665, 0.305, 0.57, 0.3, 0.51, 0.26, 0.385, 0.19, 0.29, 0.075, 0.222, 0.145, 0.29, 0.195, 0.4, 0.22, 0.53], [0.7, 0.4, 0.79, 0.44, 0.88, 0.365, 0.79, 0.385],
  [0.338, 0.46, 0.425, 0.375, 0.42, -0.365, 0.355, -0.46, 0.338, -0.45], [0.7, 0.26, 0.8, 0.27, 0.8, -0.45, 0.66, -0.645, 0.625, -0.6, 0.56, -0.525, 0.68, -0.555, 0.715, -0.48, 0.718, 0.2],
];
const THIN = [-0.78, 0.535, -0.32, 0.405, -0.835, -0.053, -0.37, -0.195, 0.28, 0.54, 0.78, 0.4, 0.4, 0.365, 0.555, 0.31, 0.615, 0.282, 0.74, 0.25, 0.235, 0.07, 0.36, 0.025, 0.42, 0.005, 0.74, -0.08, 0.84, -0.06, 1.095, -0.138, 0.562, 0.145, 0.562, -0.27, 0.4, -0.365, 0.495, -0.398, 0.56, -0.37, 0.74, -0.425];
found('kbm-abyssal', 'body signs', {}, longMetal((u, v) => {
  if (abs(u) > 1.25 || abs(v) > 0.72) return;
  let d = 1e9;
  for (let i = 0; i < THIN.length; i += 4) d = min(d, line(u, v, THIN[i], THIN[i + 1], THIN[i + 2], THIN[i + 3], 0.021));
  if (u < -0.15) { d = min(d, poly(u, v, DROP), poly(u, v + 0.315, DROP), poly(u, v, WAVE)); for (const p of DEEP) d = min(d, poly(u, v, p)); }
  else { d = min(d, poly(u - 1.07, v + 0.057, DROP), poly(u - 1.07, v + 0.372, DROP), poly(u - 1.063, v + 0.082, WAVE)); for (const p of SEA) d = min(d, poly(u, v, p)); }
  sunk(d, 1, 0.018);
}), { list: [['Black and blue', { body: coat('#262631'), signs: { c: '#689de6', matte: true } }, 'Metal']] });

// --- RAMA WORKS: Aegyptus --------------------------------------------------
// The eye of Horus, engraved into golden metal and left bare.
const HORUS = [
  [-0.43, 0.335, -0.33, 0.39, -0.2, 0.43, -0.05, 0.445, 0.1, 0.43, 0.22, 0.395, 0.335, 0.335],
  [-0.41, 0.145, -0.33, 0.215, -0.22, 0.27, -0.08, 0.303, 0.06, 0.292, 0.19, 0.24, 0.31, 0.147, 0.42, 0.146], [-0.41, 0.145, -0.31, 0.065, -0.2, 0], [0.31, 0.147, 0.2, 0.06, 0.09, -0.01],
  [-0.17, -0.03, -0.175, -0.14, -0.22, -0.215, -0.095, -0.44, -0.085, -0.06], [-0.015, -0.05, 0.05, -0.18, 0.13, -0.29, 0.22, -0.37, 0.32, -0.405, 0.41, -0.38, 0.465, -0.3, 0.45, -0.22, 0.39, -0.185, 0.325, -0.21, 0.31, -0.27, 0.345, -0.315, 0.385, -0.285],
];
found('rama-aegyptus', 'body cut', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.56) return;
  let d = min(abs(disc(u + 0.06, v - 0.13, 0.163)) - 0.02, abs(disc(u + 0.06, v - 0.13, 0.062)) - 0.021);
  for (const p of HORUS) d = min(d, path(u, v, p, 0.023));
  sunk(d, 1, 0.045);
}), { list: [['Gold', { body: shiny('#a99b67'), cut: shiny('#857541') }, 'Aluminium in polished gold']] });

// --- RAMA WORKS: Aegyptus Enter --------------------------------------------
// The three pyramids of Giza in engraved lines: edges, the ridge between light and shade, and short dashes for the courses of stone.
const GIZA = [[-0.66, 0.41, -1.57, -0.405, -0.25, 0.01, -1.05, -0.405], [0.2, 0.41, -0.67, -0.405, 0.62, 0.01, -0.18, -0.405], [0.87, 0.245, 0.2, -0.405, 1.57, -0.41, 0.6, -0.405]];
const STONES = [-1.46, -1.08, -0.405, -1.01, -0.68, -0.41, -0.59, -0.21, -0.41, -0.14, 0.19, -0.415, 0.27, 0.56, -0.415, 0.63, 1.48, -0.405, -1.32, -1.03, -0.27, -1.07, -0.94, -0.09, -0.72, -0.56, 0.175, -0.59, -0.38, 0.045,
  -0.83, -0.71, -0.045, -0.77, -0.46, -0.195, -0.97, -0.78, -0.34, -0.14, -0.04, -0.025, -0.31, -0.2, -0.145, -0.46, -0.16, -0.28, 0.25, 0.37, 0.175, 0.07, 0.32, 0.04, -0.02, 0.38, -0.165, 0.05, 0.27, -0.33, 0.42, 0.54, -0.06, 0.59, 0.69, -0.1,
  0.49, 0.58, -0.2, 0.38, 0.6, -0.305, 0.8, 0.99, -0.04, 0.72, 0.99, -0.21, 1.04, 1.18, -0.125, 1.04, 1.36, -0.295];
found('rama-aegyptus-enter', 'body cut', {}, longMetal((u, v) => {
  if (abs(u) > 1.66 || v > 0.5 || v < -0.5) return;
  let d = 1e9;
  for (const [a, b, ...p] of GIZA) for (let i = 0; i < 6; i += 2) d = min(d, line(u, v, a, b, p[i], p[i + 1], 0.021));
  for (let i = 0; i < STONES.length; i += 3) d = min(d, line(u, v, STONES[i], STONES[i + 2], STONES[i + 1], STONES[i + 2], 0.02));
  sunk(d, 1, 0.03);
}), { list: [['Gold', { body: shiny('#a99b67'), cut: shiny('#857541') }, 'Aluminium in polished gold']] });

// --- THOK: Agent 01 Barcode ------------------------------------------------
// A gun metal key with a groove all the way round, a barcode and its number etched into the back half of the top, and on the left edge five slots and a polished plate.
const CODE = [-0.6, 0.035, -0.5, 0.018, -0.425, 0.03, -0.335, 0.018, -0.272, 0.022, -0.17, 0.028, -0.07, 0.028, 0.01, 0.018, 0.125, 0.03, 0.225, 0.025, 0.295, 0.018, 0.375, 0.026, 0.45, 0.014];
const SPY = { wx: 0.68, wy: 0.8, cy: 0.05, high: 1.12, corner: 0.17, edge: 0.05 };
found('thok-agent-01-barcode', 'body code plate groove', { groove: 'body' }, footed((u, v) => {
  let d = 1e9;
  if (v > -0.03) for (let i = 0; i < CODE.length; i += 2) d = min(d, abs(u - CODE[i]) - CODE[i + 1]);
  flat(max(d, -v, abs(u) - 0.66), 1);
  if (v < 0.02 && v > -0.2) flat(min(word(u, v, '640509', { cu: -0.4, cv: -0.1, tall: 0.12, r: 0.011, wide: 0.38, gap: 0.22 }), word(u, v, '040147', { cu: 0.21, cv: -0.1, tall: 0.12, r: 0.011, wide: 0.42, gap: 0.24 })), 1);
}, { ...SPY, sides: (x, y, z) => {
  if (abs(dist()) > 0.2) return;
  carve(max(abs(z - 0.62) - 0.022, -dist() - 0.045), 0.012, 3);
  if (x < -0.45 && z > 0.6) {
    const v = y - 0.05;
    for (let i = 0; i < 5; i++) carve(max(abs(v - 0.13 - i * 0.1) - 0.024, 0.76 - z, x + 0.62, -dist() - 0.09), 0.01, 3);
    add(max(rect(v + 0.28, 0, 0.18, 1), dist() - 0.02, 0.98 - z, x + 0.625), 2);
  }
} }, 0.14), { list: [['Gunmetal', { body: anod('#747476'), code: '#a4a4a6', plate: shiny('#d4d4d6'), groove: '#333336' }, 'Coated in gun metal grey, laser engraved']] });

// --- RAMA WORKS: Agent 01 Fingerprint --------------------------------------
// A fingerprint between the four corners of a viewfinder, filled so that it glows blue.
const PRINT = [
  [-0.12, 0.41, -0.2, 0.37, -0.29, 0.28, -0.345, 0.17, -0.37, 0.05, -0.365, -0.06, -0.335, -0.165], [-0.045, 0.43, 0.04, 0.425, 0.13, 0.39, 0.22, 0.31, 0.3, 0.19, 0.345, 0.06, 0.36, -0.05, 0.355, -0.12],
  [0.155, 0.265, 0.09, 0.307, 0.03, 0.325, -0.04, 0.33, -0.13, 0.305, -0.21, 0.24, -0.265, 0.14, -0.285, 0.03, -0.28, -0.07, -0.25, -0.15, -0.2, -0.21, -0.14, -0.243, -0.05, -0.25],
  [-0.175, 0.115, -0.14, 0.165, -0.08, 0.205, 0, 0.215, 0.07, 0.19, 0.13, 0.13, 0.17, 0.03, 0.18, -0.08, 0.165, -0.18, 0.12, -0.26, 0.05, -0.32, -0.04, -0.35, -0.13, -0.345, -0.22, -0.305, -0.285, -0.245],
  [0.205, 0.21, 0.245, 0.11, 0.268, 0, 0.27, -0.1, 0.255, -0.2], [-0.235, -0.405, -0.15, -0.44, -0.05, -0.45, 0.05, -0.43, 0.14, -0.385, 0.225, -0.285],
  [-0.2, 0.04, -0.19, -0.04, -0.155, -0.11, -0.1, -0.14, -0.045, -0.125, -0.015, -0.08, -0.01, -0.02, -0.025, 0.04], [0.02, -0.215, 0.06, -0.16, 0.08, -0.08, 0.075, 0, 0.05, 0.07, 0, 0.115, -0.04, 0.115, -0.08, 0.08, -0.1, 0.02, -0.095, -0.04, -0.08, -0.075],
];
found('rama-agent-01-fingerprint', 'body glow', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.56) return;
  let d = poly(abs(u), abs(v), [0.32, 0.5, 0.47, 0.5, 0.47, 0.335, 0.405, 0.335, 0.405, 0.43, 0.32, 0.43]);
  for (const p of PRINT) d = min(d, path(u, v, p, 0.024));
  sunk(d, 1, 0.02);
}), { list: [['Raw aluminium with glow infill', { body: shiny('#989a9e'), glow: glows('#74c0f2', '#2f8fe8') }, 'Polished raw aluminium, enamel that glows blue']] });

// --- RAMA WORKS: Agent 01 Garrote ------------------------------------------
// Two gloves that hold a wire tight between them, filled so that they glow blue.
const GLOVE = [1.33, 0.385, 1.42, 0.37, 1.49, 0.31, 1.525, 0.22, 1.52, 0.08, 1.48, -0.05, 1.455, -0.15, 1.455, -0.26, 1.42, -0.3, 1.35, -0.3, 1.33, -0.26, 1.3, -0.2, 1.24, -0.185, 1.16, -0.21, 1.1, -0.27, 1.09, -0.34, 1.115, -0.4, 1.09, -0.45, 1.03, -0.455, 0.96, -0.4,
  0.86, -0.25, 0.79, -0.1, 0.76, -0.04, 0.73, 0.02, 0.685, 0.14, 0.71, 0.18, 0.78, 0.21, 0.81, 0.21, 0.8, 0.29, 0.82, 0.325, 0.89, 0.355, 0.925, 0.35, 0.92, 0.41, 0.95, 0.45, 1.02, 0.48, 1.06, 0.47, 1.09, 0.5, 1.18, 0.54, 1.21, 0.53, 1.29, 0.34];
found('rama-agent-01-garrote', 'body glow', {}, longMetal((u, v) => {
  const a = abs(u);
  if (a > 1.65 || abs(v) > 0.66) return;
  let d = poly(a, v, GLOVE), cut = min(line(a, v, 0.8, 0.27, 0.845, 0.155, 0.017), line(a, v, 0.915, 0.38, 0.97, 0.255, 0.017), line(a, v, 1.06, 0.5, 1.12, 0.36, 0.017), line(a, v, 1.27, 0.42, 1.335, 0.275, 0.017));
  cut = min(cut, line(a, v, 0.97, 0.06, 1.09, -0.155, 0.017), line(a, v, 1.17, 0.175, 1.24, -0.13, 0.017));
  d = min(less(d, cut), poly(a, v, [1.5, -0.315, 1.53, -0.39, 1.06, -0.585, 1.015, -0.51]));
  if (a < 0.8) d = min(d, rect(max(abs(a - 0.1 - 0.193 * clamp(round((a - 0.1) / 0.193), 0, 3)) - 0.055, 0), v + 0.042, 0.022, 0.026));
  sunk(d, 1, 0.02);
}), { list: [['Raw aluminium with glow infill', { body: shiny('#989a9e'), glow: glows('#74c0f2', '#2f8fe8') }, 'Polished raw aluminium, enamel that glows blue']] });

// --- RAMA WORKS: Amethyst --------------------------------------------------
// A pear-cut stone from above: its edges are filled lines, the facets between them bare metal.
const PEAR = [-0.2, 0.61, 0.012, 0.605, 0.03, 0.58, 0.1, 0.46, 0.2, 0.28, 0.28, 0.12, 0.33, -0.02, 0.355, -0.15, 0.355, -0.27, 0.32, -0.4, 0.25, -0.5, 0.15, -0.58, 0.05, -0.615, 0, -0.62, -0.2, -0.62];
const FACETS = [
  [0.028, 0.47, 0.045, 0.46, 0.12, 0.34, 0.055, 0.29], [0.08, 0.255, 0.145, 0.297, 0.185, 0.205], [0.055, 0.19, 0.075, 0.207, 0.207, 0.135, 0.18, 0.04, 0.08, 0.13], [0.24, 0.075, 0.287, -0.05, 0.213, 0.005],
  [0.105, 0.045, 0.165, -0.01, 0.14, -0.082], [0.21, -0.045, 0.3, -0.13, 0.22, -0.24, 0.155, -0.28, 0.16, -0.17], [0.315, -0.195, 0.32, -0.29, 0.285, -0.388, 0.25, -0.26], [0.215, -0.292, 0.25, -0.43, 0.115, -0.41, 0.14, -0.34],
  [-0.077, -0.385, 0, -0.425, 0.077, -0.385, 0.008, -0.555, -0.008, -0.555], [0.1, -0.455, 0.228, -0.475, 0.17, -0.53, 0.04, -0.578], [0, 0.27, 0.05, 0.08, 0.125, -0.165, 0.11, -0.31, 0, -0.38, -0.11, -0.31, -0.125, -0.165, -0.05, 0.08],
];
found('rama-amethyst', 'body gem', {}, metal((u, v) => {
  const a = abs(u);
  if (a > 0.42 || abs(v) > 0.68) return;
  let holes = 1e9;
  for (const p of FACETS) holes = min(holes, poly(a, v, p));
  sunk(less(poly(a, v, PEAR), holes - 0.004), 1, 0.015);
}), { list: [['Purple with blue glow', { body: anod('#322d45'), gem: { ...glows('#7fd2f0', '#2f9be8'), matte: true } }, 'Anodised aluminium, enamel that glows blue']] });
