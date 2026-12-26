// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, carve, paint, dist, clamp, lerp, smax, smooth, cap } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { metal, longMetal, sunk, flat, arc, path, edge, less, spun, word, disc, line, poly, rect, anod, coat, glows } from '../models/metal.js';

const { abs, max, min, hypot, cos, atan2, floor, round, sqrt, PI } = Math;

/** HIBI's little flower with eight petals, filled, on the back of a cap at (a, b). */
const hibi = (x, y, z, m, a = 0.07, b = 0.42) => {
  if (y < 0.5) return;
  const p = x - a, q = z - b, r = hypot(p, q);
  if (r < 0.3) carve(max((r - 0.145 - 0.035 * cos(8 * atan2(q, p))) * 0.7, -dist() - 0.04), 0.012, m);
};

// --- RAMA WORKS: Wasabi --------------------------------------------------
// Four drops of enamel that meet with their points, like the leaves of a wasabi plant.
found('rama-wasabi', 'body leaf', {}, metal((u, v) => {
  const p = abs(u + 0.005), q = abs(v + 0.02), a = min(p, q), b = max(p, q);
  sunk(min(disc(a, b - 0.238, 0.137), poly(a, b, [0, 0.055, 0.094, 0.137, -0.094, 0.137])), 1);
}), { list: [
  ['Green', { body: anod('#2c2c2e'), leaf: '#85a586' }, 'Anodised aluminium, enamel'],
  ['Pink', { body: anod('#2c2c2e'), leaf: '#e5afad' }, 'Anodised aluminium, enamel'],
] });

// --- RAMA WORKS: Wavez ---------------------------------------------------
// The set's emblem, a sound wave of five bars, in pale green enamel that glows.
found('rama-wavez', 'body wave', {}, metal((u, v) => {
  const a = abs(u + 0.012), i = min(2, round(a / 0.222)), up = [0.365, 0.19, 0.035][i], low = [-0.495, -0.305, -0.14][i];
  sunk(line(a, v, i * 0.222, low, i * 0.222, up, 0.061), 1);
}), { list: [['Dark grey', { body: anod('#505052'), wave: glows('#9dbd94', '#8cf08a') }, 'Metal, enamel that glows in the dark']] });

// --- RAMA WORKS: Yeeti ---------------------------------------------------
// The set's little yeti: a smiling face in thick fur with a tuft on top and a horn on either side.
const YETI = [0.12, 0.19, 0.2, 0.175, 0.26, 0.12, 0.285, 0.065, 0.265, 0.03, 0.33, -0.02, 0.36, -0.085, 0.345, -0.115, 0.355, -0.17, 0.34, -0.25, 0.3, -0.295, 0.2, -0.325, 0, -0.34, 0, 0.2];
const TUFT = [0.12, 0.17, 0.07, 0.24, 0.01, 0.295, -0.06, 0.32, -0.1, 0.31, -0.095, 0.255, -0.13, 0.265, -0.175, 0.26, -0.165, 0.225, -0.16, 0.17];
const YETI_FACE = [0.17, 0.015, 0.2, -0.03, 0.245, -0.12, 0.245, -0.19, 0.21, -0.235, 0.13, -0.265, 0, -0.275, -0.13, -0.265, -0.21, -0.24, -0.255, -0.19, -0.255, -0.12, -0.225, -0.04, -0.195, -0.005, -0.165, -0.03, -0.12, -0.025, -0.085, -0.05, -0.03, -0.02, 0.01, -0.038, 0.06, -0.02, 0.1, -0.03];
const HORN = [0.41, 0.27, 0.44, 0.26, 0.465, 0.18, 0.455, 0.1, 0.43, 0.05, 0.37, -0.01, 0.315, 0.04, 0.325, 0.075, 0.31, 0.13, 0.35, 0.155, 0.385, 0.22];
found('rama-yeeti', 'body fur', {}, metal((u, v) => {
  const a = abs(u);
  sunk(min(less(min(poly(a, v, YETI), poly(u, v, TUFT)), poly(u, v, YETI_FACE)), poly(a, v, HORN), disc(abs(u + 0.008) - 0.141, v + 0.135, 0.038), arc(u, v, -0.003, -0.155, 0.065, 200, 340, 0.021)), 1);
}), { list: [['Yeeti', { body: coat('#ededed'), fur: '#5c76c2' }, 'Aluminium, enamel']] });

// --- RAMA WORKS: Zooted 4:20 ---------------------------------------------
// The time 4:20 as on a digital clock, in green enamel that glows.
const SEG = (a, b) => max(abs(a) - 0.033, (abs(a) + abs(b) - 0.095) * 0.75);
const DIGITS = [[-0.425, 0.1], [-0.222, 0.097], [-0.222, -0.12], [-0.07, -0.12], [0.132, 0.095], [0.21, 0.095], [0.21, -0.12], [0.413, 0.1], [0.413, -0.117]];
const FLATS = [[-0.325, -0.007], [0.03, 0.2], [0.03, -0.015], [0.03, -0.23], [0.312, 0.205], [0.312, -0.225]];
found('rama-zooted-4-20', 'body light', {}, metal((u, v) => {
  let d = min(rect(u + 0.147, v, 0.028, 0.028, 0.01), rect(u + 0.147, v + 0.213, 0.028, 0.028, 0.01));
  for (const [a, b] of DIGITS) d = min(d, SEG(u - a, v - b));
  for (const [a, b] of FLATS) d = min(d, SEG(v - b, u - a));
  sunk(d, 1, 0.02);
}), { list: [['Purple grey', { body: anod('#615f74'), light: glows('#7cf26c', '#7cff6c') }, 'Anodised aluminium, glow enamel']] });

// --- RAMA WORKS: Zooted Leaf ---------------------------------------------
// A hemp leaf with seven blades, filled with dark green enamel.
const BLADES = [
  [-0.04, 0.435, -0.015, 0.3, 0.025, 0.12, 0.02, -0.05, 0.005, -0.2, -0.04, -0.2, -0.085, -0.05, -0.095, 0.1, -0.075, 0.28],
  [-0.405, 0.24, -0.3, 0.16, -0.2, 0.05, -0.12, -0.1, -0.045, -0.21, -0.09, -0.23, -0.2, -0.11, -0.32, 0.02],
  [0.38, 0.26, 0.27, 0.17, 0.14, 0.06, 0.06, -0.08, 0.005, -0.2, 0.06, -0.2, 0.2, -0.06, 0.31, 0.1],
  [-0.44, -0.195, -0.35, -0.195, -0.25, -0.19, -0.15, -0.215, -0.08, -0.24, -0.06, -0.295, -0.2, -0.29, -0.32, -0.275],
  [0.455, -0.085, 0.33, -0.1, 0.2, -0.145, 0.06, -0.215, 0.04, -0.28, 0.19, -0.25, 0.32, -0.19],
  [-0.16, -0.45, -0.13, -0.37, -0.055, -0.3, -0.02, -0.34, -0.09, -0.4],
  [0.18, -0.435, 0.14, -0.36, 0.04, -0.285, 0.02, -0.335, 0.1, -0.39],
];
found('rama-zooted-leaf', 'body leaf', {}, metal((u, v) => {
  let d = min(disc(u + 0.01, v + 0.26, 0.075), line(u, v, -0.012, -0.3, -0.012, -0.455, 0.02));
  for (const p of BLADES) d = min(d, poly(u, v, p));
  sunk(d - 0.004, 1, 0.045);
}), { list: [['Green', { body: anod('#6d9566'), leaf: '#3a4c3d' }, 'Anodised aluminium, enamel']] });

// --- Salvun: Zooted Leaf -------------------------------------------------
// Grey cerakote with pale splashes all over, and a hemp leaf milled through it down to the bare copper.
const COPPER_BLADES = [
  [-0.105, 0.44, -0.06, 0.25, -0.03, 0.1, -0.04, -0.15, -0.12, -0.15, -0.165, 0, -0.15, 0.2, -0.125, 0.38],
  [-0.49, 0.22, -0.45, 0.21, -0.32, 0.1, -0.2, -0.02, -0.12, -0.15, -0.17, -0.22, -0.28, -0.11, -0.36, 0.02, -0.43, 0.15],
  [0.385, 0.26, 0.3, 0.22, 0.17, 0.1, 0.06, -0.05, -0.04, -0.16, 0.03, -0.2, 0.15, -0.08, 0.27, 0.06, 0.32, 0.17, 0.39, 0.23],
  [-0.51, -0.21, -0.44, -0.19, -0.3, -0.185, -0.18, -0.21, -0.15, -0.29, -0.3, -0.285, -0.42, -0.25, -0.5, -0.23],
  [0.46, -0.12, 0.4, -0.11, 0.25, -0.13, 0.1, -0.17, 0.01, -0.21, 0, -0.28, 0.13, -0.27, 0.27, -0.22, 0.36, -0.15, 0.45, -0.135],
  [-0.25, -0.45, -0.22, -0.37, -0.14, -0.29, -0.09, -0.33, -0.17, -0.39, -0.22, -0.45],
  [0.16, -0.45, 0.13, -0.37, 0.06, -0.31, -0.02, -0.28, -0.05, -0.35, 0.04, -0.39, 0.11, -0.45],
];
const splash = (x, y, z) => { if (abs(dist()) < 0.05 && (noise(x * 9, y * 9, z * 9, 5) > 0.7 || noise(x * 19, y * 19, z * 19, 9) > 0.69)) paint(-1, 2); };
found('salvun-zooted-leaf', 'body leaf splash', {}, metal((u, v, x, y, z) => {
  splash(x, y, z);
  const p = u - 0.02;
  let d = min(disc(p + 0.075, v + 0.24, 0.1), line(p, v, -0.078, -0.3, -0.07, -0.52, 0.018));
  for (const b of COPPER_BLADES) d = min(d, poly(p, v, b));
  sunk(d, 1, 0.03);
}, { sides: (x, y, z) => { if (z <= 0.835) splash(x, y, z); } }), { list: [['Copper', { body: coat('#7c7f7b'), leaf: anod('#f0a184'), splash: coat('#c2c0c8') }, 'Copper with a cerakote coat']] });

// --- RAMA WORKS: Yuru ----------------------------------------------------
// A puppy with big fluffy ears that sticks out its tongue, in cream on burgundy.
const PUPPY = [-0.535, 0.35, -0.49, 0.35, -0.465, 0.41, -0.39, 0.34, -0.3, 0.23, -0.21, 0.155, -0.1, 0.165, 0.01, 0.145, 0.06, 0.2, 0.17, 0.32, 0.28, 0.42, 0.345, 0.46, 0.375, 0.41, 0.425, 0.415, 0.42, 0.36, 0.46, 0.345, 0.385, 0.21, 0.365, 0.08, 0.32, -0.05, 0.26, -0.17, 0.29, -0.25, 0.35, -0.32, 0.23, -0.42, 0.25, -0.46, 0.15, -0.53, 0, -0.585, -0.12, -0.59, -0.26, -0.55, -0.37, -0.48, -0.43, -0.42, -0.405, -0.39, -0.5, -0.3, -0.44, -0.22, -0.43, -0.14, -0.45, -0.05, -0.5, 0.1, -0.515, 0.25];
const EAR_L = [-0.44, 0.265, -0.4, 0.26, -0.32, 0.15, -0.39, 0.155, -0.405, 0.1, -0.4, -0.04, -0.45, 0.06, -0.475, 0.17, -0.47, 0.24];
const EAR_R = [0.3, 0.26, 0.22, 0.23, 0.11, 0.12, 0.22, 0.165, 0.21, 0.11, 0.245, 0.09, 0.255, -0.02, 0.3, 0.07, 0.315, 0.18, 0.31, 0.24];
const MUZZLE = [-0.11, 0.08, -0.17, 0.06, -0.185, 0, -0.17, -0.08, -0.16, -0.17, -0.2, -0.23, -0.28, -0.26, -0.33, -0.29, -0.345, -0.34, -0.3, -0.44, -0.2, -0.52, -0.1, -0.54, 0, -0.52, 0.1, -0.44, 0.14, -0.37, 0.145, -0.32, 0.1, -0.28, 0.02, -0.255, -0.05, -0.2, -0.06, -0.12, -0.05, 0, -0.035, 0.05, -0.07, 0.08];
found('rama-yuru', 'body cream', {}, metal((u, v) => {
  const head = less(poly(u, v, PUPPY), min(poly(u, v, EAR_L) - 0.008, poly(u, v, EAR_R) - 0.008, poly(u, v, MUZZLE), disc(u + 0.255, v + 0.15, 0.034), disc(u - 0.04, v + 0.155, 0.034)));
  const mouth = min(disc(u + 0.105, v + 0.265, 0.052, 0.037), path(u, v, [-0.23, -0.335, -0.18, -0.38, -0.14, -0.38, -0.105, -0.345, -0.07, -0.38, -0.03, -0.38, 0.015, -0.335], 0.02), less(disc(u + 0.107, v + 0.435, 0.07, 0.078), disc(u + 0.107, v + 0.435, 0.032, 0.036)));
  sunk(min(head, mouth), 1);
}), { list: [['Burgundy', { body: anod('#4a262d'), cream: '#dedcd8' }, 'Anodised metal, enamel']] });

// --- HIBI: Zen Pond Koi --------------------------------------------------
// A koi cut into a white cap, white itself, with six red patches; HIBI's flower on the back is red as well.
const KOI = [-0.33, 0.355, -0.28, 0.39, -0.2, 0.405, -0.1, 0.395, 0, 0.42, 0.08, 0.4, 0.14, 0.355, 0.175, 0.315, 0.1, 0.3, 0.03, 0.28, 0.07, 0.21, 0.1, 0.1, 0.11, 0, 0.09, -0.12, 0.11, -0.24, 0.1, -0.33, 0.14, -0.34, 0.17, -0.09, 0.23, -0.15, 0.26, -0.22, 0.25, -0.33, 0.32, -0.295, 0.41, -0.31, 0.35, -0.38, 0.2, -0.465, 0.1, -0.46, 0, -0.42, -0.08, -0.35, -0.11, -0.38, -0.14, -0.3, -0.12, -0.18, -0.09, -0.1, -0.09, 0.03, -0.14, 0.04, -0.15, -0.05, -0.21, -0.18, -0.25, -0.08, -0.23, 0.05, -0.2, 0.1, -0.28, 0.1, -0.35, 0.16, -0.4, 0.22, -0.42, 0.3, -0.4, 0.34];
const PATCHES = [
  [-0.25, 0.31, -0.22, 0.35, -0.16, 0.365, -0.09, 0.325, -0.04, 0.215, -0.1, 0.235, -0.17, 0.275, -0.23, 0.275],
  [0.03, 0.1, 0.07, 0.095, 0.11, 0.05, 0.095, -0.09, 0.07, -0.09, 0.04, -0.04, 0.005, -0.02, 0.015, 0.05],
  [-0.09, 0.035, -0.06, 0.01, -0.035, -0.06, -0.05, -0.115, -0.09, -0.135, -0.075, -0.05], [0.18, -0.09, 0.235, -0.14, 0.23, -0.18, 0.17, -0.17],
  [0.01, -0.215, 0.055, -0.215, 0.055, -0.3, 0.085, -0.385, 0.06, -0.4, 0.02, -0.35, -0.005, -0.3], [0.2, -0.455, 0.26, -0.44, 0.355, -0.38, 0.33, -0.365, 0.25, -0.405],
];
found('hibi-zen-pond-koi', 'body line red', {}, metal((u, v) => {
  const k = poly(u, v, KOI);
  sunk(k, 0, 0.03);
  sunk(min(edge(k, 0.016), disc(u + 0.335, v - 0.24, 0.028), path(u, v, [-0.4, 0.33, -0.34, 0.425], 0.014), path(u, v, [-0.4, 0.2, -0.4, 0.13], 0.014)), 1, 0.03);
  let d = 9;
  for (const p of PATCHES) d = min(d, poly(u, v, p));
  sunk(d - 0.012, 2, 0.05);
}, { sides: (x, y, z) => hibi(x, y, z, 2) }), { list: [['White', { body: coat('#ececec'), line: coat('#bfc1c6'), red: '#c03a2c' }, 'Metal, enamel']] });

// --- HIBI: Zen Pond Zen --------------------------------------------------
// A brush-drawn circle in red, open at the top left, with a white koi swimming up inside it.
const SWIMMER = [0, 0.305, 0.03, 0.27, 0.04, 0.2, 0.03, 0.14, 0.07, 0.11, 0.09, 0.05, 0.085, 0.005, 0.06, 0.04, 0.01, 0.06, 0.01, 0, 0.04, -0.03, 0.08, -0.09, 0.04, -0.09, 0.05, -0.13, 0.1, -0.22, 0.12, -0.3, 0.095, -0.355, 0.07, -0.31, 0.06, -0.2, 0.04, -0.2, 0.03, -0.28, 0, -0.36, -0.03, -0.34, -0.03, -0.28, 0, -0.2, 0.02, -0.13, -0.02, -0.125, -0.045, -0.09, -0.04, -0.05, -0.08, 0.01, -0.1, 0.05, -0.17, 0, -0.175, 0.05, -0.15, 0.1, -0.1, 0.15, -0.095, 0.22, -0.06, 0.28, -0.03, 0.3];
found('hibi-zen-pond-zen', 'body red koi', {}, metal((u, v) => {
  const p = u + 0.01, q = v + 0.027, t = ((atan2(q, p) * 180 / PI - 133 + 720) % 360) / 340;
  const brush = t < 1 ? abs(hypot(p, q) - 0.437) - lerp(0.02, 0.049, smooth(0, 0.35, t)) : 9;
  sunk(min(brush, disc(u + 0.318, v - 0.305, 0.018), disc(u + 0.165, v - 0.355, 0.056)), 1);
  sunk(poly(u, v, SWIMMER) - 0.006, 2);
}, { sides: (x, y, z) => hibi(x, y, z, 1) }), { list: [['Navy', { body: anod('#14375f'), red: '#d1432c', koi: '#e2e2e2' }, 'Metal, enamel']] });

// --- HIBI: Vaporwave -----------------------------------------------------
// A wide cap in light blue: two hands reach for each other in front of a purple grid, with white lightning between them.
const HANDS = [
  [-1.21, 0.16, -1.05, 0.17, -0.85, 0.25, -0.72, 0.29, -0.6, 0.28, -0.42, 0.22, -0.26, 0.16, -0.13, 0.05, -0.03, -0.08, -0.07, -0.1, -0.1, -0.19, -0.33, -0.19, -0.38, -0.1, -0.5, -0.03, -0.66, 0.04, -0.75, 0, -0.86, -0.09, -1, -0.17, -1.13, -0.22],
  [0, -0.04, 0.1, -0.02, 0.3, 0, 0.45, 0.05, 0.7, 0.09, 0.95, 0.1, 1.06, 0.12, 1.19, -0.22, 1.08, -0.22, 0.9, -0.2, 0.72, -0.17, 0.6, -0.22, 0.5, -0.28, 0.46, -0.4, 0.22, -0.4, 0.2, -0.25, 0.25, -0.18, 0.3, -0.1, 0.15, -0.085, 0, -0.08],
];
const BOLTS = [
  [-1.655, -0.47, -1.645, -0.52, -1.6, -0.53, -1.19, -0.235, -1.205, -0.16, -1.235, -0.16], [-0.29, 0.265, 0.25, 0.42, 0.285, 0.39, 0.275, 0.34, 0.01, 0, -0.02, 0.01, -0.06, 0.06, 0.1, 0.28, -0.23, 0.205],
  [-0.23, -0.24, -0.14, -0.235, -0.17, -0.37, 0.12, -0.2, 0.15, -0.265, -0.24, -0.53, -0.28, -0.54, -0.32, -0.5], [0.8, 0.14, 0.95, 0.135, 1.6, 0.35, 1.63, 0.385, 1.6, 0.425, 1.55, 0.42, 0.88, 0.2],
];
const FINGERS = [[-0.4, 0.11, -0.33, 0, -0.29, -0.18], [-0.3, 0.1, -0.22, -0.03, -0.19, -0.18], [-0.74, 0.16, -0.66, 0.05], [0.27, -0.09, 0.43, 0.04], [0.24, -0.22, 0.4, -0.1], [0.31, -0.42, 0.31, -0.24], [0.4, -0.42, 0.4, -0.27]];
found('hibi-vaporwave', 'body grid bolt hand', {}, longMetal((u, v) => {
  if (abs(u) > 1.75 || v > 0.55 || v < -0.65) return;
  const a = clamp(round((u + 1.513) / 0.333), 0, 9), b = clamp(round((v + 0.385) / 0.333), 0, 2);
  let hand = 9, bolt = 9, gap = 9;
  for (const p of HANDS) hand = min(hand, poly(u, v, p));
  for (const p of BOLTS) bolt = min(bolt, poly(u, v, p));
  sunk(max(rect(u + 1.513 - a * 0.333, v + 0.385 - b * 0.333, 0.142, 0.145, 0.015), 0.05 - hand, 0.045 - bolt), 1);
  sunk(bolt - 0.006, 2);
  if (hand > 0.03) return;
  for (const p of FINGERS) gap = min(gap, path(u, v, p, 0.016));
  flat(max(hand, -gap), 3);
}), { list: [['Vaporwave', { body: anod('#19b4cf'), grid: '#8b4fe0', bolt: '#eceaec', hand: coat('#80888b') }, 'Anodised metal, enamel']] });

// --- HIBI: Villanelle Pudding --------------------------------------------
// A pudding whose fluted top is turned: the folds start at the left edge, sweep forward and run down the right side.
const pudding = (x, y, z) => {
  const T = clamp(z / 1.08), w = clamp((x + 0.64) / 1.34), q = w ** 1.8;
  const left = -x - 1 + 0.36 * T, back = y - 1 + 0.16 * T, front = -y - 1 + 0.26 * T, right = x - 1 + 0.36 * T;
  const far = max(left, back, front, right, z - 1.1);
  if (far > 0.35) return far * 0.9 - 0.06;
  const s = (lerp(0.57, 0.52, q) - y) / lerp(0.31, 0.485, q), f = s - floor(s), fold = 0.075 * sqrt(max(0.02, 1 - (2 * f - 1) ** 2)) - 0.04;
  const roof = z - (1.08 - 0.12 * (1 - (1 - clamp((x + 0.64) / 1.1)) ** 2));
  const n = hypot((x + 0.64) / 1.08, z / 1.05) - 1, e = clamp(n / 0.5), lip = 0.06 * sqrt(max(0, 1 - (2 * e - 1) ** 2)) - 0.05 * (1 - smooth(-0.04, 0, n));    // e: from the flat part of the front to its corner
  const drape = smax(roof, right * 0.94, 0.62) - fold;
  begin();
  add(smax(smax(smax(drape, (front - lip) * 0.95, 0.07), max(left, back) * 0.94, 0.05), -z, 0.03) * 0.8, 0);
  hibi(x, y, z, 1);
  return dist();
};
found('hibi-villanelle-pudding', 'body mark', {}, pudding, { step: 0.7, list: [['Pink', { body: anod('#d9c4df'), mark: anod('#9d8aa6') }, 'Anodised aluminium']] });

// --- Salvun: X-Ray -------------------------------------------------------
// A white foot under a clear plate: screw posts, a red lamp, a chip and tracks show through, and one steel screw holds it all.
const TRACK = [0.56, 0.06, 0.56, 0.69, 0.13, 0.69, 0.11, 0.62, 0.45, 0.58, 0.46, 0.1];
found('salvun-x-ray', 'body clear pale dark red steel', {}, metal((u, v, x, y, z) => {
  const a = abs(u), b = abs(v), post = hypot(a - 0.31, b - 0.42);
  paint(0.72 - z, 1);
  flat(min(path(a, b, TRACK, 0.018, true), abs(hypot(u, v - 0.42) - 0.1) - 0.014), 2);
  flat(min(rect(u + 0.305, v, 0.075, 0.215, 0.02), rect(u - 0.235, v - 0.14, 0.045, 0.08, 0.01), rect(u - 0.37, v - 0.08, 0.045, 0.085, 0.01), rect(u - 0.235, v + 0.08, 0.045, 0.085, 0.01), rect(u - 0.365, v + 0.145, 0.045, 0.085, 0.01)), 0);
  flat(disc(u, v - 0.42, 0.064), 4);
  flat(post - 0.092, 0);
  sunk(post - 0.056, 3, 0.09);
  const dot = hypot(abs(u + 0.305) - 0.102, abs(b - 0.1) - 0.05), slot = max(abs(((u + 0.005) / 0.078 + 8) % 1 - 0.5) * 0.078 - 0.02, abs(u + 0.005) - 0.156);
  flat(min(dot - 0.03, line(u, v, 0.235, 0.1, 0.235, 0.18, 0.018), line(u, v, 0.365, -0.18, 0.365, -0.105, 0.018), max(slot, abs(v + 0.35) - 0.055)), 3);
  flat(max(slot, abs(v + 0.47) - 0.065), 0);
  const h = max(a, a * 0.5 + b * 0.866);
  sunk(hypot(u, v) - 0.135, 5, 0.02);
  sunk(h - 0.062, 3, 0.09);
}, { sides: (x, y, z) => { if (z <= 0.84) { paint(0.72 - z, 1); carve(max(abs(z - 0.72) - 0.014, -dist() - 0.02), 0.012, 1); } } }), { list: [['White', { body: coat('#eeeeea'), clear: { c: '#c4c5c6', clear: 0.5 }, pale: '#a4a6a8', dark: '#55575a', red: '#dc302c', steel: anod('#b4b6b8') }, 'Powder-coated aluminium, polycarbonate']] });

// --- XVX: Holy Beasts White Tiger ----------------------------------------
// Bare aluminium with holes in its sides. Escape has four claw marks and "TIGER 01"; the Enter has a tiger's head, breath and waves and "TIGER 02".
/** A claw mark from (ax, ay) to (bx, by): pointed at both ends, w wide at its widest, which is `peak` of the way along, with a torn edge. */
const claw = (u, v, ax, ay, bx, by, w, peak = 0.7) => {
  const dx = bx - ax, dy = by - ay, l = hypot(dx, dy), t = clamp(((u - ax) * dx + (v - ay) * dy) / (l * l));
  return (hypot(u - ax - dx * t, v - ay - dy * t) - w * sqrt(max(0, t < peak ? t / peak : (1 - t) / (1 - peak))) * (0.8 + 0.4 * abs(((t * 5 + 0.3) % 1) - 0.5) * 2)) * 0.8;
};
/** A hole in a side: an oval round (a, b) with its half axes, turned by `turn` degrees, silver at the rim and black inside. */
const hole = (p, q, a, b, ha, hb, turn = 0) => {
  const [x, y] = spun(p, q, turn, a, b), d = disc(x, y, ha, hb);
  carve(max(d, -dist() - 0.07), 0.012, 0);
  carve(max(d + 0.03, -dist() - 0.1), 0.012, 1);
};
const holes = (y, z) => { hole(y, z, 0.45, 0.43, 0.17, 0.33, -8); hole(y, z, -0.36, 0.7, 0.13, 0.22, -8); hole(y, z, -0.33, 0.28, 0.17, 0.24, -14); };
const oh = (u, v, a, b, w, h) => edge(rect(u - a, v - b, w, h, h * 0.8), 0.022);
const HEAD = [
  [-0.08, -0.02, -0.03, 0.02, 0.03, 0.03, 0.06, 0, 0.01, -0.05, -0.04, -0.08],
  [0.55, 0.45, 0.73, 0.545, 0.76, 0.5, 0.97, 0.555, 1, 0.515, 1.18, 0.54, 1.12, 0.5, 1.32, 0.545, 1.2, 0.41, 1, 0.43, 0.8, 0.44],
  [0.77, 0.24, 0.85, 0.4, 1.12, 0.43, 1.18, 0.4, 1.15, 0.27, 1, 0.17], [0.25, 0.16, 0.45, 0.27, 0.66, 0.29, 0.6, 0.13, 0.48, 0.05, 0.35, 0.03, 0.47, 0.12, 0.44, 0.17],
  [0.73, 0.2, 0.76, 0.1, 0.7, 0, 0.6, -0.08, 0.545, -0.19, 0.54, -0.1, 0.6, 0, 0.7, 0.08], [0.02, -0.2, 0.1, -0.22, 0.18, -0.2, 0.16, -0.34, 0.09, -0.29],
  [1.47, 0.5, 1.53, 0.38, 1.49, 0.26, 1.57, 0.34, 1.52, 0.19, 1.57, 0.16, 1.33, 0.16, 1.45, 0.28], [1.32, -0.2, 1.5, -0.18, 1.7, -0.13, 1.83, 0.01, 1.8, -0.17, 1.66, -0.28, 1.48, -0.26],
  [1.53, -0.35, 1.65, -0.39, 1.84, -0.32, 1.76, -0.44, 1.65, -0.47, 1.56, -0.42], [1.52, -0.45, 1.6, -0.56, 1.73, -0.59, 1.64, -0.65, 1.55, -0.61],
  [0.6, -0.65, 0.75, -0.63, 0.9, -0.56, 1, -0.44, 1.02, -0.55, 1.12, -0.67, 1, -0.6, 0.85, -0.67], [0.27, -0.46, 0.35, -0.56, 0.48, -0.6, 0.42, -0.66, 0.32, -0.58],
];
const BROW = [-0.04, 0, 0.03, 0.1, 0.17, 0.17, 0.2, 0.3, 0.3, 0.38, 0.5, 0.45, 0.7, 0.49], JAW = [-0.05, -0.05, 0, -0.17, 0.1, -0.22, 0.16, -0.19, 0.25, -0.1, 0.38, -0.11, 0.46, -0.2, 0.475, -0.32];
const BREATH = [
  [-0.63, -0.26, -0.45, -0.3, -0.2, -0.27, 0, -0.32, 0.1, -0.41], [-0.98, -0.38, -0.75, -0.5, -0.35, -0.52, 0, -0.65], [-0.25, -0.42, 0, -0.46, 0.3, -0.65],
  [0.27, -0.24, 0.36, -0.19, 0.42, -0.35, 0.52, -0.39, 0.66, -0.35, 0.85, -0.1, 1.1, 0.08, 1.3, 0.09, 1.5, 0.04, 1.68, 0.1, 1.73, 0.22, 1.65, 0.35, 1.82, 0.48],
  [0.48, -0.5, 0.75, -0.48, 0.9, -0.3, 1.05, -0.05, 1.2, 0.03],
];
found('xvx-holy-beasts-white-tiger', 'body ink gold etch', {}, metal((u, v) => {
  let d = min(claw(u, v, -0.51, 0.4, -0.07, 0.65, 0.036, 0.75), claw(u, v, -0.49, 0.05, 0.31, 0.62, 0.055, 0.8), claw(u, v, -0.31, -0.23, 0.53, 0.62, 0.085), claw(u, v, 0.13, -0.28, 0.53, 0.28, 0.042, 0.82));
  if (v < -0.25) {
    for (const [c, a] of [['T', -0.41], ['I', -0.235], ['G', -0.065], ['E', 0.165], ['R', 0.395]]) d = min(d, word(u, v, c, { cu: a, cv: -0.41, tall: 0.15, r: 0.023, wide: 1.15 }));
    d = min(d, oh(u, v, 0.24, -0.67, 0.115, 0.07), path(u, v, [0.42, -0.6, 0.47, -0.6, 0.47, -0.74], 0.022));
  }
  sunk(d, 1, 0.05);
  sunk(line(u, v, -0.47, -0.66, -0.25, -0.66, 0.036), 2);
}, { wx: 0.66, sides: (x, y, z) => {
  if (abs(dist()) > 0.24) return;
  if (x > 0.5) holes(y, z);
  else if (x < -0.5) carve(max(min(claw(y, z, 0.8, 0.52, 0.1, 0.92, 0.05, 0.5), claw(y, z, 0.7, 0.34, -0.2, 0.8, 0.05, 0.6), claw(y, z, 0.72, 0.12, -0.62, 0.74, 0.08, 0.5), claw(y, z, 0.3, 0.08, -0.62, 0.52, 0.05, 0.5)), -dist() - 0.04), 0.012, 1);
  else if (y < -0.5) {
    carve(max(min(edge(rect(x, z - 0.52, 0.82 - 0.32 * z, 0.38, 0.1), 0.012), path(x, z, [-0.6, 0.72, -0.35, 0.8, -0.1, 0.76, 0.2, 0.8, 0.45, 0.72], 0.012), path(x, z, [-0.45, 0.28, -0.1, 0.24, 0.3, 0.3, 0.55, 0.42], 0.012)), -dist() - 0.02), 0.01, 3);
    hole(x, z, 0, 0.53, 0.4, 0.17);
  }
} }), { wide: longMetal((u, v) => {
  let d = 9, w = 9;
  if (u < -0.25) {
    for (const [c, a] of [['T', -1.62], ['I', -1.42], ['G', -1.18], ['E', -0.83], ['R', -0.48]]) d = min(d, word(u, v, c, { cu: a, cv: 0.455, tall: 0.18, r: 0.024, wide: 1.6 }));
    d = min(d, oh(u, v, -1.62, 0.15, 0.14, 0.085), path(u, v, [-1.41, 0.23, -1.14, 0.23, -1.13, 0.15, -1.4, 0.14, -1.42, 0.06, -1.12, 0.06], 0.024));
    sunk(hypot(abs(u + 1.655) - 0.1, v + 0.5) - 0.062, 2);
  }
  if (u > -0.2) {
    for (const p of HEAD) d = min(d, poly(u, v, p));
    d = max(d, -min(path(u, v, [0.9, 0.27, 1, 0.24, 1.1, 0.36], 0.02), line(u, v, 0.34, 0.17, 0.44, 0.2, 0.018)));
    d = min(d, path(u, v, BROW, 0.024), path(u, v, JAW, 0.022), claw(u, v, 0.1, 0.1, 0.28, 0.12, 0.025, 0.4), claw(u, v, 0.28, 0.26, 0.37, 0.34, 0.03), claw(u, v, 0.4, 0.29, 0.46, 0.34, 0.025), claw(u, v, 1.2, 0.27, 1.38, 0.46, 0.05, 0.6), claw(u, v, 1.57, 0.41, 1.68, 0.57, 0.045, 0.6));
    d = min(d, arc(u, v, 1.26, -0.34, 0.15, 10, 330, 0.036), arc(u, v, 1.27, -0.34, 0.06, -60, 200, 0.022), arc(u, v, 1.26, -0.4, 0.21, 215, 385, 0.045));
  }
  if (u > -1.1 && v < 0.55) for (const p of BREATH) w = min(w, path(u, v, p, 0.02));
  sunk(max(w, 0.02 - d), 3, 0.03);
  sunk(d, 1, 0.05);
}, { wx: 0.66, sides: (x, y, z) => {
  if (abs(dist()) > 0.24) return;
  if (x > 1.8) holes(y, z);
  else if (y < -0.5) { hole(x, z, -1.28, 0.49, 0.33, 0.2); hole(x, z, -0.52, 0.49, 0.4, 0.23); hole(x, z, 0.38, 0.7, 0.28, 0.13, -8); hole(x, z, 0.38, 0.35, 0.45, 0.16, -6); hole(x, z, 1.16, 0.52, 0.36, 0.2, -30); }
} }), list: [
  ['Escape', { body: anod('#d3d5d8'), ink: '#26272c', gold: '#c98a2c', etch: anod('#8f9297') }, 'Aluminium, engraving filled by hand'],
  ['Enter 2.25u', { body: anod('#d3d5d8'), ink: '#26272c', gold: '#c98a2c', etch: anod('#8f9297') }, 'Aluminium, engraving filled by hand'],
] });
