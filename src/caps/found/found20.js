// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { paint, dist, ball } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { long } from '../wide/wide.js';
import { metal, sunk, raised, flat, above, arc, path, soft, edge, less, disc, line, poly, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, floor, round } = Math;

// --- RAMA WORKS: Red-Line Tread --------------------------------------------
// The tread of a car tyre over the whole top: a row of arrow-shaped blocks in the middle and slanted ones on both sides, cut by grooves.

const TREAD = 0.267, folded = (v) => abs(v - TREAD * round(v / TREAD));
found('rama-red-line-tread', 'body groove', {}, metal((u, v) => {
  const a = abs(u), mid = max(folded(v - 0.475 + 0.59 * a) * 0.86 - 0.026, a - 0.31), out = max(folded(v - 0.891 + 0.6 * a) * 0.86 - 0.026, 0.31 - a);
  sunk(min(abs(a - 0.31) - 0.028, mid, out), 1, 0.05);
}), { list: [['Black', { body: anod('#3c3c40'), groove: '#161618' }, 'Anodised aluminium']] });

// --- RAMA WORKS: Red-Line Warning ------------------------------------------
// The warning triangle of a dashboard in black enamel, with the exclamation mark left standing in red metal.
found('rama-red-line-warning', 'body black', {}, metal((u, v) => {
  const mark = min(line(u, v, -0.005, 0.15, -0.005, -0.04, 0.052), disc(u + 0.005, v + 0.178, 0.056));
  sunk(less(soft(u, v, [0, 0.235, 0.235, -0.21, -0.235, -0.21], 0.1), mark), 1);
}), { list: [['Red', { body: anod('#cf3a42'), black: '#1c1d1f' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Redacted --------------------------------------------------
// Two lines of a secret file blacked out with a thick marker, in black enamel on white.
const BLACKED = [-0.42, 0.46, -0.36, 0.465, -0.29, 0.445, -0.05, 0.44, 0.12, 0.435, 0.225, 0.38, 0.25, 0.29, 0.21, 0.17, 0.2, 0.1, 0.16, 0.045, 0.11, 0.075, -0.1, 0.085, -0.32, 0.095, -0.365, 0.14, -0.415, 0.24, -0.42, 0.3, -0.445, 0.34];
const BLACKED2 = [-0.4, -0.1, -0.2, -0.09, 0.05, -0.06, 0.3, -0.03, 0.39, -0.09, 0.43, -0.15, 0.43, -0.22, 0.395, -0.28, 0.375, -0.38, 0.345, -0.43, 0.26, -0.415, 0.05, -0.425, -0.28, -0.46, -0.31, -0.42, -0.39, -0.32, -0.425, -0.24, -0.41, -0.18];
found('rama-redacted', 'body black', {}, metal((u, v) => sunk(min(poly(u, v, BLACKED), poly(u, v, BLACKED2)), 1)), {
  list: [['White', { body: coat('#f0eeea'), black: '#242425' }, 'Aluminium with a white e-coat, enamel']],
});

// --- Salvun: ReForged ------------------------------------------------------
// A fire engraved in burned copper, so that the bright metal shows, with a small dark flame inside it and a spark above.
const FIRE = [0, 0.35, -0.005, 0.24, 0.05, 0.11, 0.13, 0.02, 0.195, -0.1, 0.2, 0, 0.15, 0.125, 0.23, 0.06, 0.29, -0.04, 0.31, -0.18, 0.295, -0.31, 0.345, -0.24, 0.36, -0.16, 0.375, -0.27, 0.33, -0.39, 0.24, -0.5, 0.11, -0.59,
  0.165, -0.51, 0.175, -0.42, 0.135, -0.33, 0.125, -0.44, 0.03, -0.3, 0.01, -0.21, -0.02, -0.29, 0, -0.4, -0.075, -0.315, -0.045, -0.44, -0.065, -0.51, 0, -0.59,
  -0.1, -0.585, -0.21, -0.53, -0.27, -0.43, -0.285, -0.32, -0.26, -0.21, -0.29, -0.095, -0.22, -0.14, -0.185, -0.23, -0.19, -0.15, -0.24, -0.06, -0.255, 0.03, -0.195, 0.145, -0.19, 0.06, -0.15, -0.02, -0.07, -0.095, -0.075, 0, -0.125, 0.1, -0.125, 0.2, -0.08, 0.29];
found('salvun-reforged', 'body fire', {}, metal((u, v) => sunk(min(poly(u, v, FIRE), poly(u, v, [0.1, 0.4, 0.045, 0.32, 0.05, 0.24, 0.095, 0.14, 0.13, 0.22, 0.115, 0.31])), 1, 0.022), { edge: 0.07 }), {
  list: [['Burned copper', { body: anod('#7a5a4b'), fire: anod('#f2b9a0') }, 'Burned copper, engraved']],
});

// --- HIBI: Regal -----------------------------------------------------------
// A fleur-de-lis that stands on the top, with a sharp ridge down its middle and both halves sloping away from it.
const LILY = [-0.1, 0.63, 0, 0.63, 0.02, 0.55, 0.05, 0.45, 0.105, 0.34, 0.14, 0.22, 0.15, 0.09, 0.18, 0.075, 0.25, 0.105, 0.34, 0.12, 0.44, 0.08, 0.52, 0, 0.55, -0.09, 0.535, -0.17, 0.48, -0.235, 0.4, -0.255, 0.33, -0.23, 0.295, -0.165, 0.35, -0.13, 0.34, -0.06,
  0.28, -0.03, 0.2, -0.05, 0.145, -0.12, 0.12, -0.22, 0.14, -0.32, 0.2, -0.385, 0.25, -0.365, 0.255, -0.3, 0.32, -0.31, 0.375, -0.38, 0.375, -0.46, 0.33, -0.525, 0.24, -0.55, 0.16, -0.53, 0.1, -0.46, 0.065, -0.43, 0.045, -0.46, 0.075, -0.59, 0, -0.71, -0.1, -0.71];
found('hibi-regal', 'body lily', { lily: 'body' }, metal((u, v) => {
  const a = abs(u);
  raised(poly(a, (v - 0.045) / 0.95, LILY) * 0.95, 1, 0.13 - 0.19 * a, 0.01);
}), { list: [['Purple', { body: anod('#40345c'), lily: anod('#534473') }, 'Bead-blasted purple metal']], step: 0.7 });

// --- RAMA WORKS: Retrowave Shoe --------------------------------------------
// A high-top basketball shoe with a flash of lightning on its side, in purple enamel; laces, sole and flash are bare brass.
const SHOE = [-0.125, 0.365, -0.06, 0.39, -0.01, 0.355, 0.13, 0.345, 0.18, 0.39, 0.27, 0.25, 0.13, 0.12, 0.15, 0.1, 0.07, 0.025, 0.1, 0.015, 0.03, -0.075, 0.21, 0.015, 0.18, 0.035, 0.28, 0.125, 0.255, 0.145, 0.32, 0.185, 0.375, 0.09, 0.42, -0.05,
  0.3, -0.13, 0.1, -0.235, -0.1, -0.33, -0.28, -0.39, -0.4, -0.39, -0.435, -0.29, -0.42, -0.21, -0.37, -0.16, -0.17, 0, -0.12, 0.09, -0.105, 0.2];
const TONGUE = [-0.08, 0.335, -0.03, 0.31, 0.13, 0.3, 0.18, 0.33, 0.215, 0.27, 0, 0.26, 0, 0.2, 0.04, 0.175, 0.04, 0.12, -0.03, 0.05, -0.08, -0.07, -0.19, -0.155, -0.2, -0.205, -0.24, -0.18, -0.33, -0.2, -0.12, -0.02, -0.075, 0.08, -0.065, 0.2];
const SOLE = [-0.39, -0.305, -0.28, -0.3, -0.1, -0.23, 0.1, -0.115, 0.355, 0.035, 0.375, -0.01, 0.2, -0.105, 0, -0.215, -0.08, -0.28, -0.2, -0.335, -0.37, -0.35];
const LACES = [-0.055, 0.225, -0.05, 0.155, -0.075, 0.085, -0.105, 0.02, -0.145, -0.04, -0.195, -0.085];
found('rama-retrowave-shoe', 'body shoe', {}, metal((u, v) => {
  let laces = 1;
  for (let i = 0; i < 12; i += 2) laces = min(laces, hypot(u - LACES[i], v - LACES[i + 1]) - 0.025);
  sunk(less(poly(u, v, SHOE), min(less(poly(u, v, TONGUE), laces), poly(u, v, SOLE))), 1);
}), { list: [['Brass', { body: shiny('#b8a565'), shoe: '#2c1c56' }, 'Brass, enamel']] });

// --- RAMA WORKS: Retrowave Sun ---------------------------------------------
// A setting sun in yellow enamel, sliced into thinner and thinner stripes towards the horizon.
found('rama-retrowave-sun', 'body sun', {}, metal((u, v) => {
  let slit = 1;
  for (let i = 0; i < 5; i++) slit = min(slit, abs(v + 0.07 + 0.09 * i) - 0.025);
  sunk(less(disc(u, v + 0.015, 0.465, 0.485), slit), 1, 0.022);
}), { list: [
  ['Purple', { body: anod('#50447f'), sun: '#d8b228' }, 'Anodised aluminium, enamel'],
  ['Pink', { body: anod('#e450b6'), sun: '#d8b228' }, 'Anodised aluminium, enamel'],
] });

// --- RAMA WORKS: Rudy ------------------------------------------------------
// A shamrock with a bent stem, leaning to the left: filled with white on blue, left as a bare pocket in brass.
const SHAMROCK = [-0.02, 0.455, 0.04, 0.445, 0.1, 0.39, 0.125, 0.325, 0.18, 0.355, 0.24, 0.36, 0.31, 0.33, 0.345, 0.27, 0.34, 0.2, 0.3, 0.14, 0.215, 0.08, 0.3, 0.085, 0.37, 0.05, 0.41, -0.03, 0.4, -0.1, 0.325, -0.19, 0.325, -0.25, 0.29, -0.32, 0.2, -0.36, 0.12, -0.33,
  0.05, -0.26, -0.02, -0.13, -0.07, -0.115, -0.15, -0.15, -0.25, -0.17, -0.34, -0.14, -0.4, -0.07, -0.41, 0, -0.365, 0.085, -0.37, 0.17, -0.34, 0.25, -0.27, 0.285, -0.18, 0.28, -0.105, 0.195, -0.125, 0.3, -0.1, 0.4, -0.06, 0.445];
found('rama-rudy', 'body leaf', { leaf: 'body' }, metal((u, v) => sunk(min(poly(u, v, SHAMROCK), path(u, v, [-0.05, -0.11, -0.085, -0.2, -0.085, -0.3, -0.055, -0.39, -0.01, -0.44], 0.032)), 1, 0.045)), { list: [
  ['Blue aluminium', { body: anod('#2f3a50'), leaf: '#e2e2e0' }, 'Anodised aluminium, enamel'],
  ['Brass', { body: shiny('#b8a565') }, 'Brass'],
] });

// --- Monokei: Rudy Kei -----------------------------------------------------
// An American football lying aslant, with its two stripes and its laces: filled with white in gold brass, bare in navy.
found('monokei-rudy-kei', 'body ball', { ball: 'body' }, metal((u, v) => {
  const p = (u + v) * Math.SQRT1_2, q = (v - u) * Math.SQRT1_2;
  let lace = line(p, q, -0.225, 0, 0.225, 0, 0.03);
  for (let i = 0; i < 4; i++) lace = min(lace, line(p, q, 0.175 - 0.123 * i, -0.065, 0.175 - 0.123 * i, 0.065, 0.027));
  sunk(less(max(hypot(p, q + 0.2925) - 0.6675, hypot(p, q - 0.2925) - 0.6675), min(lace, abs(abs(p) - 0.392) - 0.029)), 1, 0.04);
}, { cy: 0.14 }), { list: [
  ['Gold brass', { body: shiny('#dab66c'), ball: '#f4f0e6' }, 'Brass with a gold finish, enamel'],
  ['Navy aluminium', { body: anod('#3f618a') }, 'Anodised aluminium'],
] });

// --- THOK: Seafarer Ol' Rusty and Sea Dog ----------------------------------
// A ship's anchor with a ring on top and one at each end of the stock, cut into the cap: dark in rusty metal, and white in navy blue.
const anchor = (deep) => metal((u, v) => {
  const a = abs(u), eye = min(edge(disc(u, v - 0.45, 0.09, 0.1), 0.034), edge(hypot(a - 0.29, v - 0.15) - 0.058, 0.03));
  const bars = min(line(u, v, 0, 0.35, 0, -0.555, 0.033), line(a, v, 0, 0.145, 0.23, 0.145, 0.032), arc(u, v, 0, -0.087, 0.413, -152, -28, 0.033));
  sunk(min(eye, bars, soft(a, v, [0.415, -0.16, 0.285, -0.25, 0.36, -0.275, 0.4, -0.27, 0.44, -0.31], 0.028)), 1, deep);
}, { wx: 0.67, corner: 0.15 });
found('thok-seafarer-ol-rusty', 'body anchor', {}, anchor(0.045), {
  list: [["Ol' Rusty", { body: { c: ['#96713d', '#a37c45', '#ad8850', '#9c7641'], mix: 'marble', scale: 3.4, metal: true, satin: true }, anchor: '#5a3d22' }, 'Metal with a rusty surface']],
});
found('thok-seafarer-sea-dog', 'body anchor', {}, anchor(0.02), { list: [['Sea Dog', { body: coat('#2a476a'), anchor: '#eeeeec' }, 'Metal with a blue coat, white filling']] });

// --- RAMA WORKS: Serika ----------------------------------------------------
// Channels like the traces on a circuit board: a black fork in the middle, a bent yellow line on each side of it and a short black one below.
found('rama-serika', 'body yellow black', {}, metal((u, v) => {
  const a = abs(u);
  sunk(path(a, v, [0.48, 0.61, 0.48, 0.155, 0.222, 0.02, 0.222, -0.6], 0.056), 1);
  sunk(min(path(a, v, [0.258, 0.6, 0.258, 0.285, 0, 0.145, 0, -0.605], 0.056), line(a, v, 0.442, -0.12, 0.442, -0.6, 0.056)), 2);
}), { list: [['Serika', { body: shiny('#c6c8cb'), yellow: '#e2ae14', black: '#333439' }, 'Polished anodised aluminium, enamel']] });

// --- Salvun: Serika --------------------------------------------------------
// Splashes of paint all over a brass cap, and the emblem of the set etched into them: two rings that run into each other like an eddy.
const SPLASH = [-0.48, 0.45, 0.17, 0.14, -0.36, 0.38, 0.07, 0.07, -0.35, 0.25, 0.022, 0.08, -0.44, 0.3, 0.04, 0.09, -0.45, 0.16, 0.05, 0.04, -0.57, 0.25, 0.03, 0.047, -0.53, 0.14, 0.025, 0.04, -0.37, 0.66, 0.026, 0.04, -0.22, -0.34, 0.19, 0.1, 0.08, -0.31, 0.11, 0.05, 0.22, -0.27, 0.07, 0.05,
  -0.03, -0.47, 0.03, 0.08, 0.08, -0.42, 0.035, 0.07, 0.1, 0.575, 0.24, 0.025, 0.03, 0.68, 0.03, 0.07, 0.38, 0.72, 0.065, 0.1, 0.25, 0.46, 0.03, 0.05, 0.35, 0.455, 0.09, 0.027, 0.53, 0.43, 0.026, 0.038, 0.61, 0.365, 0.06, 0.038, 0.38, 0.16, 0.048, 0.04, 0.61, -0.01, 0.05, 0.07, 0.37, -0.06, 0.022, 0.04,
  0.34, -0.19, 0.035, 0.05, 0.62, -0.24, 0.028, 0.045, 0.4, -0.45, 0.026, 0.05, 0.35, -0.54, 0.075, 0.04, 0.54, -0.49, 0.045, 0.024, 0.2, -0.62, 0.035, 0.022, 0.05, -0.68, 0.028, 0.026, -0.06, -0.76, 0.026, 0.036, -0.1, -0.585, 0.03, 0.036, -0.32, -0.54, 0.024, 0.036, -0.36, -0.67, 0.03, 0.034, -0.54, -0.585, 0.032, 0.047,
  -0.44, -0.48, 0.05, 0.04, -0.55, -0.39, 0.022, 0.075, -0.53, -0.18, 0.024, 0.036, -0.44, -0.01, 0.022, 0.03, -0.06, 0.12, 0.05, 0.08, -0.19, 0.05, 0.022, 0.06, 0.25, -0.13, 0.045, 0.025];
const SPLASH2 = [-0.21, 0.71, 0.17, 0.12, -0.03, 0.72, 0.05, 0.07, -0.05, 0.58, 0.022, 0.11, -0.46, 0.65, 0.04, 0.05, -0.47, 0.5, 0.055, 0.065, -0.44, 0.43, 0.045, 0.045, -0.23, 0.435, 0.024, 0.04, -0.15, 0.455, 0.055, 0.03, -0.14, 0.28, 0.022, 0.03, -0.02, 0.31, 0.02, 0.03, 0.25, 0.43, 0.05, 0.078, 0.14, 0.33, 0.05, 0.045,
  0.34, 0.58, 0.022, 0.03, 0.63, 0.5, 0.024, 0.06, 0.64, 0.27, 0.022, 0.085, 0.53, 0.18, 0.07, 0.024, 0.45, 0.1, 0.042, 0.05, 0.63, 0.11, 0.03, 0.04, 0.36, 0.01, 0.12, 0.05, 0.5, 0.035, 0.1, 0.045, 0.28, -0.16, 0.035, 0.09, 0.39, -0.11, 0.03, 0.08, 0.6, -0.17, 0.028, 0.045, 0.2, -0.285, 0.03, 0.035, 0.15, -0.355, 0.022, 0.028,
  0.355, -0.38, 0.026, 0.025, 0.24, -0.47, 0.027, 0.04, 0.23, -0.665, 0.022, 0.032, -0.06, -0.375, 0.03, 0.03, -0.39, -0.335, 0.022, 0.032, -0.33, -0.57, 0.026, 0.045, -0.52, 0.17, 0.05, 0.075, -0.62, 0.04, 0.03, 0.05, -0.49, -0.05, 0.045, 0.09, 0, 0, 0.11, 0.1, -0.27, -0.09, 0.045, 0.09, 0.17, -0.03, 0.04, 0.11,
  -0.15, -0.19, 0.04, 0.03, 0.12, -0.74, 0.07, 0.08, 0.16, -0.55, 0.02, 0.14, 0.33, -0.76, 0.03, 0.03];
const drops = (a, b, list) => {
  let d = 1;
  for (let i = 0; i < list.length; i += 4) if (abs(a - list[i]) < 0.3 && abs(b - list[i + 1]) < 0.3) d = min(d, disc(a - list[i], b - list[i + 1], list[i + 2], list[i + 3]));
  return d;
};
/** Small round drops, one at most in each square of a grid that is `g` wide: `many` says how often there is one. */
const chance = (i, j, s) => { const h = sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5; return h - floor(h); };
const specks = (a, b, g, many, s) => {
  const i = floor(a / g), j = floor(b / g);
  if (chance(i, j, s) > many) return 1;
  const r = g * (0.16 + 0.3 * chance(i, j, s + 1)), room = g - 2 * r;
  return hypot(a - i * g - r - room * chance(i, j, s + 2), b - j * g - r - room * chance(i, j, s + 3)) - r;
};
/** Big splashes on the sides: on the left and right as [y, z, half as long, half as high], in front and behind as [x, z, …]. */
const splashed = (top, left, right, front, low) => metal((u, v, x, y, z) => {
  if (dist() > 0.03) return;
  if (above() > -0.06) flat(min(drops(u, v, top) + (noise((u + v) * 13, (u - v) * 13, 3, 5) - 0.5) * 0.04, specks(u, v, 0.12, 0.13, 4)), 1);
  const r = hypot(u, v), curl = (s) => path(s * u, s * v, [0.03, 0.24, 0.09, 0.175, 0.13, 0.09, 0.143, 0], 0.024);
  flat(min(edge(r - 0.241, 0.025), edge(r - 0.14, 0.026), curl(1), curl(-1)), 2);
}, { corner: 0.14, sides: (x, y, z) => {
  if (dist() > 0.03 || above() > -0.05) return;
  const side = abs(x) > abs(y - 0.04), a = side ? y : x, s = side ? 20 : 30, many = side ? 0.2 : low * (1.1 - 0.7 * z);
  paint(min(drops(a, z, side ? (x < 0 ? left : right) : front) + (noise((a + z) * 12, (a - z) * 12, s, 8) - 0.5) * 0.08, specks(a + 0.3 * z, z * 0.7, 0.16, many, s), specks(a - 0.4 * z, z, 0.11, many, s + 5)), 1);
} });
found('salvun-serika', 'body splash emblem', {}, splashed(SPLASH, [-0.5, 0.45, 0.06, 0.2, 0.3, 0.6, 0.05, 0.1, 0, 0.2, 0.05, 0.12], [0.1, 0.45, 0.25, 0.12, 0.5, 0.7, 0.16, 0.07, -0.45, 0.3, 0.07, 0.2],
  [0.25, 0.12, 0.07, 0.1, -0.3, 0.45, 0.035, 0.1, -0.65, 0.2, 0.09, 0.04, 0.6, 0.25, 0.09, 0.04, -0.1, 0.3, 0.018, 0.25, 0.05, 0.1, 0.1, 0.04], 0.24), {
  shapes: { yellow: { of: (name) => name === 'Yellow', step: 0.85, map: splashed(SPLASH2, [0, 0.5, 0.26, 0.24, -0.6, 0.2, 0.05, 0.12], [0.45, 0.7, 0.09, 0.05, -0.2, 0.75, 0.07, 0.05, -0.6, 0.4, 0.05, 0.12],
    [0.5, 0.75, 0.05, 0.17, 0.2, 0.55, 0.022, 0.3, -0.45, 0.7, 0.09, 0.05, -0.1, 0.1, 0.16, 0.06, 0.35, 0.12, 0.2, 0.07, -0.75, 0.15, 0.06, 0.1, 0.1, 0.8, 0.1, 0.08], 0.42) } },
  list: [
    ['Grey', { body: coat('#4e4f51'), splash: '#cfcebf', emblem: anod('#b39c58') }, 'Brass, cerakote, laser etched, clear coat'],
    ['Yellow', { body: coat('#d8c23e'), splash: '#46474b', emblem: anod('#ab9860') }, 'Brass, cerakote, laser etched, clear coat'],
  ],
});
