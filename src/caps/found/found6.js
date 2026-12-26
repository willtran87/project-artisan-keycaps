// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, carve, paint, dist, smax, ring, cap } from '../../render/sdf.js';
import { every } from '../parts.js';
import { metal, longMetal, sunk, raised, flat, above, path, soft, edge, less, line, poly, rect, anod, shiny, coat, glows, JET } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, PI } = Math;


// --- shared by a few of them ----------------------------------------------------------------------

const rnd = (i, j, k, n) => { const s = sin(i * 127.1 + j * 311.7 + k * 74.7 + n * 53.3) * 43758.5453; return s - floor(s); };
/** Drops of paint of many sizes that were flicked at the cap: at most one in every cube of side s, `r` the largest. */
const drops = (x, y, z, s, r, n) => {
  const i = floor(x / s), j = floor(y / s), k = floor(z / s), R = r * rnd(i, j, k, n) ** 2, at = (m) => 0.5 + (rnd(i, j, k, n + m) - 0.5) * (1 - (2 * R) / s);
  return hypot(x - (i + at(1)) * s, y - (j + at(2)) * s, z - (k + at(3)) * s) - R;
};
/** The level of a flat face through three points [x, y, z, x, y, z, x, y, z]: below 0 under it. */
const facet = ([a, b, c, d, e, f, g, h, i]) => {
  let nx = (e - b) * (i - c) - (f - c) * (h - b), ny = (f - c) * (g - a) - (d - a) * (i - c), nz = (d - a) * (h - b) - (e - b) * (g - a);
  const l = hypot(nx, ny, nz) * (nz < 0 ? -1 : 1); nx /= l; ny /= l; nz /= l;
  return (x, y, z) => (x - a) * nx + (y - b) * ny + (z - c) * nz;
};
/** Where the front and the back of the standard body are at height z. */
const frontAt = (z) => -1 + 0.24 * z, backAt = (z) => 1 - 0.148 * z;
/** HIBI's mark, a flower with eight petals, in the middle of the back. */
const bloom = (x, z) => { const a = atan2(z, x), w = PI / 4, b = a - w * (floor(a / w) + 0.5), l = hypot(x, z); return min(l - 0.115, hypot(l * cos(b) - 0.135, l * sin(b)) - 0.05); };

// --- Captus: Brutalist Level ----------------------------------------------------------------------
// A block with upright sides whose top is a stair: four treads and a wide landing at the back (a little lower here than the real one, to fit the picture).
found('captus-brutalist-level', 'body', {}, (x, y, z) => {
  begin();
  let d = max((0.25 * z - 0.67 * (y + 0.96)) / 0.715, z - 0.68);
  for (let i = 0; i < 5; i++) d = min(d, smax(-0.72 + 0.3 * i - y, z - 0.8 - 0.16 * i, 0.03));
  add(smax(smax(d, max(abs(x), y + 0.03) - 0.96, 0.03), -z, 0.03), 0);
  return dist();
}, { list: [['Level', { body: anod('#484c59') }, 'Machined aluminium']] });

// --- Captus: Brutalist Streamline -----------------------------------------------------------------
// Two flat ramps side by side that rise to the back and get narrower, each with a slanting flank on its left.
const RAMP = facet([-0.9, -0.75, 1.036, 0.9, -0.75, 1.036, 0, 0.965, 1.38]), FLANK_L = facet([-0.916, -0.75, 1.036, -0.91, 0.97, 1.11, -0.406, 0.965, 1.38]);
const FLANK_M = facet([0, -0.75, 1.036, -0.089, 0.965, 1.06, 0.363, 0.965, 1.38]), FLANK_R = facet([0.916, -0.75, 1.036, 0.91, 0.965, 1.1, 0.68, 0.965, 1.38]);
found('captus-brutalist-streamline', 'body', {}, (x, y, z) => {
  const ramp = RAMP(x, y, z), left = smax(smax(ramp, FLANK_L(x, y, z), 0.02), x + 0.052 * (y + 0.75), 0.02), right = smax(smax(ramp, FLANK_M(x, y, z), 0.02), FLANK_R(x, y, z), 0.02);
  begin();
  add(smax(smax(min(left, right), max((abs(x) - 1 + 0.081 * z) * 0.996, (0.241 * z - y - 1) * 0.972, y - 1 + 0.03 * z), 0.02), -z, 0.03), 0);
  return dist();
}, { list: [['Streamline', { body: anod('#464b59') }, 'Machined aluminium']] });

// --- RAMA WORKS: Bushido Path of the Warrior ------------------------------------------------------
// The character for path, 道, from 武士道, cut into gold-coated brass as one deep flat pocket.
const HEAD = [-0.2, 0.46, -0.04, 0.46, -0.08, 0.575, 0.02, 0.575, 0.07, 0.46, 0.23, 0.46, 0.29, 0.575, 0.38, 0.575, 0.34, 0.47, 0.5, 0.47, 0.5, 0.385, 0.19, 0.375, 0.15, 0.29, 0.45, 0.3, 0.45, -0.28, -0.15, -0.28, -0.15, 0.29, 0.05, 0.28, 0.1, 0.375, -0.2, 0.375];
const WAY = [-0.52, 0.31, -0.23, 0.3, -0.23, 0.18, -0.41, -0.02, -0.23, -0.03, -0.23, -0.18, -0.28, -0.27, -0.2, -0.335, -0.08, -0.37, 0.5, -0.36, 0.5, -0.45, -0.05, -0.46, -0.2, -0.42, -0.32, -0.33, -0.46, -0.475, -0.52, -0.41, -0.41, -0.29, -0.3, -0.12, -0.52, -0.11, -0.52, 0, -0.34, 0.205, -0.52, 0.22];
found('rama-bushido-path-of-the-warrior', 'body', {}, metal((u, v) => {
  const bars = min(rect(u - 0.15, v - 0.16, 0.22, 0.04), rect(u - 0.15, v, 0.22, 0.04), rect(u - 0.15, v + 0.165, 0.22, 0.04));
  sunk(min(less(poly(u, v, HEAD), bars), poly(u, v, WAY), poly(u, v, [-0.465, 0.54, -0.39, 0.595, -0.265, 0.42, -0.34, 0.365])), 0, 0.06);
}), { list: [['PVD brass', { body: shiny('#a19868') }, 'Brass with a PVD coat']] });

// --- Salvun: Bushido Samurai ----------------------------------------------------------------------
// An emblem like a samurai helmet etched down to the brass, on a white or black coat that is spattered with blood: fine drops on the top, big ones in front.
const HELM = [0.43, 0.275, 0.365, 0.21, 0.325, 0.1, 0.305, 0, 0.33, -0.09, 0.36, -0.2], BROW = [0.12, 0.1, 0.22, 0.05, 0.3, -0.01], JAW = [0.3, 0, 0.21, -0.12, 0.11, -0.185, 0, -0.205];
const BLOOD = [-0.02, 0.42, 0.21, 0.1, 0.55, 0.13, 0.62, 0.12, 0.13, 0.4, 0.13, 0.12, -0.62, 0.84, 0.1, -0.48, 0.72, 0.05, -0.5, 0.36, 0.08, -0.72, 0.2, 0.06, 0.42, 0.66, 0.06, 0.5, 0.92, 0.08, 0.14, 0.86, 0.05, -0.28, 0.6, 0.045, 0.62, 0.42, 0.05, -0.3, 0.12, 0.07, 0.3, 0.32, 0.04, -0.12, 0.93, 0.05];
found('salvun-bushido-samurai', 'body brass blood', {}, metal(() => {}, { sides: (x, y, z) => {
  if (dist() > 0.05) return;
  const u = abs(x), v = y - 0.05;
  if (z > 0.8) flat(min(edge(hypot(x, v - 0.12) - 0.112, 0.036), path(u, v, HELM, 0.034), path(u, v, [0.22, 0.24, 0.29, 0.215, 0.335, 0.14], 0.034), path(u, v, BROW, 0.03), path(u, v, JAW, 0.036)), 1);
  if (z < 0.8 || rect(x, v - 0.03, 0.44, 0.27) > 0) paint(min(drops(x, y, z, 0.13, 0.05, 1), drops(x + 0.3, y, z, 0.23, 0.08, 5)), 2);
  if (y < -0.68) {
    let d = line(x, z, -0.02, 0.42, -0.24, 0.8, 0.03);
    for (let i = 0; i < BLOOD.length; i += 3) d = min(d, hypot(x - BLOOD[i], z - BLOOD[i + 1]) - BLOOD[i + 2]);
    paint(d, 2);
  } else if (z > 0.8) paint(min(hypot(x + 0.31, v + 0.18) - 0.035, hypot(x - 0.3, v + 0.17) - 0.03, hypot(x + 0.38, v - 0.57) - 0.05, hypot(x - 0.38, v - 0.6) - 0.06, hypot(x - 0.37, v + 0.42) - 0.055), 2);
} }), { list: [
  ['Dark', { body: coat('#2b292a'), brass: coat('#cf9d47'), blood: coat('#e0302a') }, 'Brass with a cerakote coat, laser etched', 187],
  ['Light', { body: coat('#ece8e5'), brass: coat('#a5834e'), blood: coat('#d3201f') }, 'Brass with a cerakote coat, laser etched', 206],
] });

// --- Salvun: Camping ------------------------------------------------------------------------------
// A camp fire of three flames, etched down to the metal, on a coat spattered with white paint.
const FLAMES = [[-0.05, 0.47, 0, 0.41, 0.06, 0.31, 0.085, 0.2, 0.07, 0.11, 0, -0.02, -0.08, -0.14, -0.12, -0.24, -0.12, -0.34, -0.09, -0.43, -0.045, -0.5, -0.13, -0.48, -0.22, -0.41, -0.29, -0.31, -0.31, -0.2, -0.29, -0.08, -0.23, 0.02, -0.13, 0.15, -0.08, 0.24, -0.06, 0.34],
  [0.155, 0.1, 0.18, 0.03, 0.175, -0.03, 0.12, -0.15, 0.05, -0.24, 0.01, -0.33, 0, -0.4, -0.025, -0.34, -0.03, -0.26, 0, -0.18, 0.06, -0.1, 0.12, -0.03, 0.15, 0.04],
  [0.265, 0, 0.31, -0.07, 0.33, -0.16, 0.31, -0.25, 0.26, -0.32, 0.15, -0.42, 0.085, -0.49, 0.09, -0.39, 0.13, -0.3, 0.2, -0.22, 0.24, -0.13, 0.26, -0.05]];
found('salvun-camping', 'body metal paint', {}, metal(() => {}, { sides: (x, y, z) => {
  if (dist() > 0.05) return;
  const v = y - 0.05;
  paint(min(drops(x, y, z, 0.15, 0.06, 2), drops(x + 0.07, y, z + 0.04, 0.19, 0.08, 3), drops(x, y + 0.2, z, 0.27, 0.12, 8)), 2);
  if (z > 0.8) flat(min(poly(x, v, FLAMES[0]), poly(x, v, FLAMES[1]), poly(x, v, FLAMES[2])) - 0.004, 1);
} }), { list: [
  ['Classic copper', { body: coat('#24633f'), metal: coat('#b8613f'), paint: coat('#dce5e4') }, 'Copper with a cerakote coat, laser etched', 134],
  ['Burgundy brass', { body: coat('#6a2023'), metal: coat('#d3b768'), paint: coat('#e6e6e6') }, 'Brass with a cerakote coat, laser etched', 134],
] });

// --- HIBI: Camping Enter --------------------------------------------------------------------------
// The outline of two mountains with snow on them, engraved as one dark line in a silver Enter.
const RANGE = [-1.22, -0.41, -1.15, -0.335, -1.07, -0.305, -0.97, -0.3, -0.9, -0.25, -0.79, -0.08, -0.7, 0.045, -0.6, 0.105, -0.55, 0.11, -0.49, 0.06, -0.38, -0.05, -0.34, -0.065, -0.28, -0.02, 0, 0.23, 0.24, 0.435, 0.3, 0.46, 0.35, 0.42, 0.5, 0.2, 0.58, 0.1, 0.7, 0.02, 0.83, -0.02, 0.88, -0.07, 1, -0.25, 1.1, -0.38, 1.2, -0.45,
  1.07, -0.42, 0.95, -0.33, 0.77, -0.14, 0.735, -0.14, 0.74, -0.22, 0.83, -0.345, 0.7, -0.28, 0.6, -0.18, 0.45, 0.09, 0.38, 0.16, 0.32, 0.12, 0.2, -0.14, 0.11, -0.3, 0.15, -0.14, 0.22, 0.12, 0.2, 0.175, 0.14, 0.14, 0.03, -0.03, -0.05, -0.115, -0.03, -0.01, -0.14, -0.06, -0.33, -0.22, -0.36, -0.29, -0.2, -0.48, -0.33, -0.44, -0.45, -0.33, -0.53, -0.2, -0.6, -0.1, -0.72, -0.27, -0.85, -0.38, -0.81, -0.28, -0.96, -0.33, -1.07, -0.35];
found('hibi-camping-enter', 'body line', {}, longMetal((u, v) => { if (rect(u, v, 1.3, 0.56) < 0) sunk(path(u, v, RANGE, 0.028, true), 1, 0.03); }), { list: [['Silver PVD', { body: anod('#c3c4c6'), line: coat('#4a4c51') }, 'Brass with a silver PVD coat']] });

// --- HIBI: Carbon ---------------------------------------------------------------------------------
// The top is a honeycomb of six-sided columns that end at different heights, like carbon atoms in a sheet. HIBI's flower is cut into the back.
const COLUMNS = [0, 0, 0.05, 0, 0.39, 0, 0, -0.39, 0.09, 0, 0.78, 0.03, 0, -0.78, 0, 0.3, 0.585, 0.15, 0.3, 0.195, 0.11, 0.3, -0.195, 0, 0.3, -0.585, 0.06, -0.3, 0.585, 0.1, -0.3, 0.195, 0.11, -0.3, -0.195, 0.02, -0.3, -0.585, 0.09,
  0.6, 0, 0.1, 0.6, 0.39, 0.04, 0.6, 0.78, 0.02, 0.6, -0.39, 0.05, 0.6, -0.78, 0.03, -0.6, 0, 0, -0.6, 0.39, 0.06, -0.6, 0.78, 0.02, -0.6, -0.39, 0.06, -0.6, -0.78, 0];
found('hibi-carbon', 'body', {}, metal((u, v, x, y, z) => {
  const t = z / 1.04, wall = rect(x, y - 0.05 * t, 1 - 0.31 * t, 1 - 0.22 * t, 0.05 + 0.07 * t) * 0.95;
  if (wall > 0.2) return;
  for (let i = 0; i < COLUMNS.length; i += 3) {
    const a = abs(u - COLUMNS[i]), b = abs(v - COLUMNS[i + 1]), d = max(b, a * 0.89 + b * 0.456 - 0.0) - 0.192;
    if (d < 0.2 && COLUMNS[i + 2]) raised(smax(max(b - 0.192, a * 0.89 + b * 0.456 - 0.178), wall, 0.03), 0, COLUMNS[i + 2], 0.015);
  }
}, { wx: 0.69, wy: 0.78, high: 1.04, tilt: 0.02, dish: 0.045, edge: 0.03, corner: 0.12, sides: (x, y, z) => { if (y > 0.6) carve(max(bloom(x, z - 0.38), backAt(z) - 0.09 - y), 0.012, 0); } }),
{ list: [['Carbon', { body: anod('#383d4c') }, 'Anodised aluminium']] });

// --- KeyLabs: Chaos Theory ------------------------------------------------------------------------
// One groove that starts as a dot on the back, winds over the top and ends as an arrow on the front. It is filled with two of five colors, which change half way.
const FIRST = [0.035, 0.9, 0.035, 0.49, -0.365, 0.49, -0.365, 0.13, 0.44, 0.13, 0.44, -0.09], THEN = [0.44, -0.09, 0.44, -0.24, -0.21, -0.24, -0.21, -0.575, 0.012, -0.575, 0.012, -0.9];
const ARROW = [0, 0.35, 0.03, 0.37, 0.25, 0.73, 0.25, 0.79, 0.2, 0.79, 0.05, 0.62, -0.05, 0.62, -0.2, 0.79, -0.25, 0.79, -0.25, 0.73, -0.03, 0.37];
const FIVE = { Pink: '#c868b2', Purple: '#a084c0', Green: '#4fb06a', Yellow: '#e3bf45', Red: '#d24545' };
found('keylabs-chaos-theory', 'body first second', {}, metal((u, v) => {
  sunk(path(u, v, FIRST, 0.054), 1, 0.035); sunk(path(u, v, THEN, 0.054), 2, 0.035);
}, { sides: (x, y, z) => {
  if (y > 0.6) carve(max(min(hypot(x, z - 0.56) - 0.235, max(abs(x - 0.035) - 0.054, 0.7 - z)), backAt(z) - 0.05 - y), 0.012, 1);
  if (y < -0.5) carve(max(min(soft(x, z, ARROW, 0.025), max(abs(x - 0.006) - 0.052, 0.6 - z)), y - frontAt(z) - 0.05), 0.012, 2);
} }), { list: Object.keys(FIVE).flatMap((a) => Object.keys(FIVE).filter((b) => b !== a).map((b) => [`${a} and ${b.toLowerCase()}`, { body: anod('#352f47'), first: FIVE[a], second: FIVE[b] }, 'Anodised aluminium, enamel'])) });

// --- HIBI: Chaos Theory Butterfly -----------------------------------------------------------------
// The Lorenz attractor as two pairs of loops that look like a butterfly, in glowing enamel. The coat goes from blue at the edges to red on the top, orange in front and plum at the sides.
const WING = [0.43, 0.4, 0.425, 0.27, 0.36, 0, 0.29, -0.23, 0.2, -0.45, 0.13, -0.555, 0.08, -0.545, 0.035, -0.44, 0.005, -0.25, 0.03, -0.05, 0.1, 0.11, 0.2, 0.24, 0.32, 0.34], CORE = [0.31, 0.17, 0.3, 0.07, 0.24, -0.11, 0.17, -0.3, 0.13, -0.375, 0.1, -0.355, 0.085, -0.27, 0.085, -0.14, 0.11, -0.02, 0.17, 0.07, 0.24, 0.14];
found('hibi-chaos-theory-butterfly', 'body violet rose coral amber rust plum glow', {}, metal((u, v) => {
  const r = (abs(u / 0.64) ** 2.8 + abs(v / 0.79) ** 2.8) ** 0.357;
  if (above() > -0.06) { paint(r - 0.93, 1); paint(r - 0.8, 2); paint(r - 0.56, 3); }
  const a = abs(u) / 0.94, b = v / 0.94 - 0.04;
  sunk(min(path(a, b, WING, 0.029, true), path(a, b, CORE, 0.027, true)), 7, 0.018);
}, { sides: (x, y, z) => {
  const t = z / 1.08, w = 1 - 0.36 * t, e = y > 0 ? 1 - 0.16 * t : 1 - 0.26 * t;
  if (z > 0.98) return;
  if (abs(y) > e - 0.07 && abs(x) < w - 0.1) { const d = rect(x, z - 0.5, w - 0.15, 0.4, 0.12); paint(d, 5); paint(d + 0.07, 4); }
  else if (abs(x) > w - 0.07) paint(rect(y, z - 0.5, e - 0.13, 0.41, 0.12), 6);
  if (y > 0.6) carve(max(bloom(x, z - 0.38), backAt(z) - 0.03 - y), 0.012, 7);
} }), { list: [['Butterfly', { body: anod('#4443e6'), violet: anod('#7a49dc'), rose: anod('#b04fb4'), coral: anod('#e25a72'), amber: anod('#d98a35'), rust: anod('#9a3a35'), plum: anod('#7d2f78'), glow: glows('#a9fcfb') }, 'Brass with a PVD coat, glowing enamel']] });

// --- RAMA WORKS: Chocolatier Golden Ticket --------------------------------------------------------
// The golden ticket that chocolate bars hide: an entrance ticket with bitten corners, engraved as two lines, one inside the other.
const ticket = (a, b, w, h, r) => max(rect(a, b, w, h), r - hypot(a - w, b - h));
found('rama-chocolatier-golden-ticket', 'body', {}, metal((u, v) => {
  const a = abs(u), b = abs(v);
  sunk(min(edge(ticket(a, b, 0.445, 0.32, 0.125), 0.022), edge(ticket(a, b, 0.355, 0.215, 0.095), 0.02)), 0, 0.045);
}), { list: [['Gold PVD', { body: shiny('#c9a83c') }, 'Metal with a gold PVD coat']] });

// --- RAMA WORKS: Chocolatier X and O --------------------------------------------------------------
// RAMA's fat X with round ends and the ring that goes with it, cut into blue metal as flat pockets.
found('rama-chocolatier-x-and-o', 'body', {}, metal((u, v) => sunk(line(abs(u), abs(v), 0, 0, 0.305, 0.325, 0.16), 0, 0.06)), {
  list: [['Blue PVD X', { body: shiny('#3a68a6') }, 'Metal with a blue PVD coat']],
});

// --- HIBI: Cinder ---------------------------------------------------------------------------------
// A camp fire: four logs lying together, seen from their sawn ends, and a flame that the wind blows to the right, in orange enamel.
const FIRE = [0.22, 0.41, 0.2, 0.36, 0.215, 0.3, 0.165, 0.2, 0.16, 0.11, 0.055, 0.045, 0.03, 0.07, 0.045, 0.18, -0.01, 0.18, -0.03, 0.07, -0.1, 0.06, -0.18, 0, -0.26, -0.17, -0.36, -0.17, -0.385, -0.24, -0.36, -0.3, -0.28, -0.31, -0.37, -0.38, -0.36, -0.47, -0.28, -0.53, -0.22, -0.5, -0.13, -0.33, -0.04, -0.2, -0.03, -0.25, -0.08, -0.32, -0.08, -0.54, -0.02, -0.585, 0.08, -0.54, 0.04, -0.31, 0.09, -0.3, 0.26, -0.42, 0.33, -0.4, 0.355, -0.31, 0.2, -0.23, 0.17, -0.19, 0.03, -0.17, 0.045, -0.08, 0, -0.06, -0.17, -0.12, -0.19, -0.17, -0.16, -0.19, -0.1, -0.16, -0.17, -0.26, -0.22, -0.25, -0.23, -0.19, -0.19, -0.1, -0.14, -0.06, 0, -0.01, 0.07, -0.02, 0.11, -0.06, 0.2, -0.03, 0.28, 0.06, 0.22, 0.04, 0.2, 0.14, 0.26, 0.25];
found('hibi-cinder', 'body fire', {}, metal((U, V) => {
  const u = U / 0.94, v = V / 0.94 - 0.04;
  if (rect(u + 0.02, v + 0.09, 0.42, 0.53) > 0) return;
  const holes = min(line(u, v, 0.12, 0.025, 0.17, 0.09, 0.02), rect(u + 0.31, v + 0.225, 0.04, 0.036, 0.015), line(u, v, -0.25, -0.37, -0.31, -0.45, 0.045), rect(u + 0.015, v + 0.395, 0.032, 0.045, 0.01), hypot(u - 0.005, v + 0.505) - 0.036, line(u, v, 0.275, -0.35, 0.295, -0.335, 0.022));
  sunk(min(less(poly(u, v, FIRE), holes), line(u, v, 0.275, 0.14, 0.32, 0.225, 0.034)), 1, 0.014);
}), { list: [['Orange', { body: anod('#30393d'), fire: coat('#e85c20') }, 'Anodised aluminium, enamel']] });

// --- THOK: Cinder ---------------------------------------------------------------------------------
// One wide ring that glows orange, in polished black.
found('thok-cinder', 'body ring', {}, metal((u, v) => sunk(edge(hypot(u, v) - 0.4, 0.07), 1, 0.03), { wx: 0.67, wy: 0.76, corner: 0.17 }),
  { list: [['Black PVD', { body: JET, ring: glows('#ff6f1c') }, 'Brass with a black PVD coat, glowing enamel']] });

// --- RAMA WORKS: Civilizations Great Wall ---------------------------------------------------------
// The Great Wall of China as a line drawing in white enamel: two watchtowers with roofs, battlements between and beside them, and a few bricks.
const BRICKS = [-1.25, -1.18, -0.245, -1.21, -1.08, -0.36, -0.74, -0.63, -0.32, -0.88, -0.79, -0.45, -0.23, -0.13, -0.225, -0.33, -0.18, -0.39, 0.08, 0.23, -0.225, 0.18, 0.31, -0.39, 0.62, 0.73, -0.32, 0.775, 0.87, -0.45, 1.085, 1.15, -0.245, 1.18, 1.22, -0.36];
const box2 = (u, v, a, b, c, d) => abs(rect(u - (a + b) / 2, v - (c + d) / 2, (b - a) / 2, (d - c) / 2));
found('rama-civilizations-great-wall', 'body white', {}, longMetal((u, v) => {
  if (rect(u, v + 0.02, 1.4, 0.56) > 0) return;
  const a = abs(u), t = abs(a - 0.7375);
  let d = min(box2(a, v, 0.49, 0.985, -0.55, 0.165), box2(a, v, 0.985, 1.335, -0.5, 0.03), max(box2(u, v, -0.6, 0.6, -0.52, 0.025), a - 0.49));
  d = min(d, line(a, v, 0, -0.095, 0.49, -0.095, 0), line(a, v, 0.49, -0.22, 0.985, -0.22, 0), line(a, v, 0.985, -0.075, 1.335, -0.075, 0));
  d = min(d, box2(a, v, -0.07, 0.07, 0.025, 0.125), box2(a, v, 0.245, 0.385, 0.025, 0.125), box2(a, v, 1.1, 1.23, 0.03, 0.135));
  d = min(d, box2(t, v, 0.08, 0.205, 0.165, 0.265), line(t, v, 0.15, 0.265, 0.15, 0.36, 0), path(t, v, [0, 0.36, 0.185, 0.36, 0.1, 0.41, 0, 0.51], 0), path(t, v, [0.055, -0.08, 0.055, 0.03, 0.085, 0.07, 0.125, 0.07, 0.155, 0.03, 0.155, -0.08], 0, true));
  for (let i = 0; i < BRICKS.length; i += 3) d = min(d, line(u, v, BRICKS[i], BRICKS[i + 2], BRICKS[i + 1], BRICKS[i + 2], 0));
  flat(d - 0.027, 1);
}), { list: [['Brass', { body: shiny('#575038'), white: '#eceae6' }, 'Brass with a PVD coat, enamel']] });
