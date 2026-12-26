// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { carve, clamp, lerp } from '../../render/sdf.js';
import { metal, longMetal, sunk, flat, above, arc, path, edge, spun, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, atan2, floor, PI } = Math;


// --- RAMA WORKS: Birch ---------------------------------------------------
// A drink in a short glass, drawn in white, with a stick and a piece of ice; the drink itself lies a step deeper than the glass.

const DRINK = [-0.33, 0.04, -0.23, 0.075, -0.2, 0.1, -0.13, 0.08, -0.08, 0.02, 0, -0.005, 0.1, -0.005, 0.19, 0.02, 0.18, 0.09, 0.23, 0.1, 0.26, 0.05, 0.32, 0.03, 0.32, -0.355, 0.2, -0.405, 0, -0.427, -0.2, -0.4, -0.33, -0.35];
found('rama-birch', 'body white drink', {}, metal((u, v) => {
  sunk(poly(u, v, DRINK), 2, 0.07);
  sunk(min(disc(u + 0.322, v - 0.455, 0.052), line(u, v, -0.315, 0.43, -0.25, 0.235, 0.025), path(u, v, [0.03, 0.208, 0.1, 0.25, 0.135, 0.212], 0.024)), 2, 0.05);
  const gap = line(u, v, -0.33, 0.47, -0.262, 0.265, 0.05);
  sunk(max(min(edge(disc(u, v - 0.255, 0.374, 0.128), 0.026), path(u, v, [-0.374, 0.25, -0.374, -0.35, -0.34, -0.41, -0.2, -0.468, 0, -0.492, 0.2, -0.468, 0.34, -0.41, 0.374, -0.35, 0.374, 0.25], 0.026)), -gap), 1);
}), { list: [['Birch', { body: anod('#2b4150'), white: '#ece9e4', drink: '#e6c4ad' }, 'Aluminium, two enamels']] });

// --- Aiglatson Studio: Black Snail ----------------------------------------
// A snail's shell milled deep into the top: one round groove that winds inwards, with a thin wall left standing between its turns.
const WHORL = [0.63, 0.615, 0.58, 0.54, 0.49, 0.437, 0.385, 0.358, 0.335, 0.295, 0.275, 0.255, 0.22, 0.2, 0.19, 0.183, 0.155, 0.13, 0.115, 0.1, 0.09, 0.08, 0, 0, 0, 0, 0, 0];
const whorl = (deg) => { const s = clamp((deg + 45) / 45, 0, 26), i = floor(s); return lerp(WHORL[i], WHORL[i + 1], s - i); };
found('aiglatson-black-snail', 'body', {}, metal((u, v) => {
  const x = u + 0.1, y = v + 0.085, r = hypot(x, y);
  if (r > 0.75) return;
  let a = (atan2(y, x) * 180) / PI, d = 1e9;
  if (a < -75) a += 360;
  for (let k = 0; k < 3; k++) {
    const out = whorl(a + 360 * k), inn = whorl(a + 360 * k + 360), w = (out - inn) / 2 - 0.021;
    if (w > 0.01) d = min(d, disc(r - (out + inn) / 2, above(), w, 0.03 + 0.95 * w));
  }
  carve(max(d, -0.43 - v), 0.015, 0);
}), { step: 0.7, list: [['Black', { body: anod('#3f4043') }, 'Aluminium, black']] });

// --- RAMA WORKS: Bleached O and Bleached X ---------------------------------
// RAMA's thick O and X in black on a white key.
const BLEACHED = { body: coat('#f0eeea'), black: '#26262b' }, BLEACH = 'Aluminium with a white e-coat, black infill';
found('rama-bleached-o', 'body black', {}, metal((u, v) => { sunk(edge(hypot(u, v) - 0.34, 0.145), 1); }), { list: [['White', BLEACHED, BLEACH]] });
found('rama-bleached-x', 'body black', {}, metal((u, v) => { sunk(line(abs(u), abs(v), 0, 0, 0.305, 0.315, 0.15), 1); }), { list: [['White', BLEACHED, BLEACH]] });

// --- RAMA WORKS and HIBI: Botanical Leaf ------------------------------------
// The outline of a deeply cut leaf on its stalk, with a midrib and little buds along it. HIBI made the same drawing again, a little smaller and on a darker key.
const LEAF = [-0.04, 0.415, 0.1, 0.46, 0.22, 0.488, 0.36, 0.495, 0.376, 0.38, 0.355, 0.285, 0.27, 0.26, 0.19, 0.205, 0.265, 0.225, 0.35, 0.22, 0.305, 0.08, 0.2, 0.055, 0.1, 0, 0.19, 0.022, 0.285, 0, 0.245, -0.145, 0.12, -0.14, 0.0, -0.175, 0.08, -0.215, 0.155, -0.29, 0.1, -0.315, 0.02, -0.325, -0.07, -0.31, -0.16, -0.28,
  -0.28, -0.22, -0.36, -0.14, -0.385, -0.055, -0.31, -0.08, -0.22, -0.145, -0.26, -0.06, -0.385, 0.05, -0.335, 0.2, -0.25, 0.165, -0.17, 0.075, -0.165, 0.2, -0.215, 0.31, -0.1, 0.375, -0.05, 0.275, -0.022, 0.34];
const RIB = [-0.175, -0.51, -0.17, -0.4, -0.15, -0.27, -0.1, -0.03, -0.04, 0.12, 0.02, 0.215, 0.12, 0.34, 0.24, 0.44, 0.35, 0.49], BUDS = [-0.15, -0.03, -0.075, -0.108, -0.075, 0.12, -0.015, 0.06, 0, 0.23, 0.045, 0.185];
const leaf = (u, v, r) => {
  let d = min(path(u, v, LEAF, r, true), path(u, v, RIB, r));
  for (let i = 0; i < 12; i += 4) d = min(d, line(u, v, BUDS[i], BUDS[i + 1], (BUDS[i] + BUDS[i + 2]) / 2 - 0.01, (BUDS[i + 1] + BUDS[i + 3]) / 2 - 0.02, r), line(u, v, BUDS[i + 2], BUDS[i + 3], (BUDS[i] + BUDS[i + 2]) / 2 - 0.01, (BUDS[i + 1] + BUDS[i + 3]) / 2 - 0.01, r));
  return d;
};
const BOTANY = { body: anod('#466262'), line: '#90a99f' }, HIBOTANY = { body: anod('#1e3a39'), line: '#9cc0b8' }, ENAMELED = 'Anodised aluminium, enamel';
const smaller = (f, at) => metal((u, v) => { if (abs(u) < 0.5) sunk(f(u / 0.955, (v + at) / 0.955, 0.026) * 0.955, 1, 0.012); });
found('rama-botanical-leaf', 'body line', {}, metal((u, v) => { if (abs(u) < 0.5) sunk(leaf(u, v, 0.027), 1, 0.012); }), { list: [['Leaf', BOTANY, ENAMELED]] });
found('hibi-botanical-2-leaf', 'body line', {}, smaller(leaf, 0.013), { list: [['Dark green', HIBOTANY, ENAMELED]] });

// --- RAMA WORKS and HIBI: Botanical Succulent -------------------------------
// A round cactus with ribs and spines in a bowl. HIBI made this drawing again as well.
const SPINES = [0.215, 0.47, 0.16, 0.385, 0.32, 0.355, 0.245, 0.305, 0.375, 0.205, 0.265, 0.19, 0.355, 0.04, 0.265, 0.075, 0.185, 0.325, 0.085, 0.27, 0.2, 0.16, 0.095, 0.16, 0.19, -0.015, 0.095, 0.02, 0.205, -0.065, 0.2, -0.12, 0.04, -0.11, 0.05, -0.14];
const cactus = (u, v, r) => {
  const a = abs(u);
  let d = path(a, v, [0, 0.478, 0.12, 0.455, 0.22, 0.39, 0.3, 0.27, 0.335, 0.14, 0.31, 0.01, 0.23, -0.1], r);
  d = min(d, path(a, v, [0.05, 0.46, 0.11, 0.39, 0.155, 0.28, 0.17, 0.15, 0.155, 0, 0.105, -0.13], r), line(a, v, 0, 0.43, 0, 0.53, r * 0.7));
  for (let i = 0; i < SPINES.length; i += 4) d = min(d, line(a, v, SPINES[i], SPINES[i + 1], SPINES[i + 2], SPINES[i + 3], r * 0.7));
  d = min(d, path(a, v, [0, -0.153, 0.15, -0.143, 0.27, -0.12, 0.37, -0.085], r), path(a, v, [0, -0.263, 0.15, -0.253, 0.27, -0.23, 0.36, -0.195], r));
  return min(d, path(a, v, [0.305, -0.005, 0.36, -0.045, 0.367, -0.17, 0.335, -0.27, 0.27, -0.37, 0.18, -0.445, 0.09, -0.48, 0, -0.488], r), path(a, v, [0.165, -0.475, 0.1, -0.495, 0, -0.503], r * 0.9));
};
found('rama-botanical-succulent', 'body line', {}, metal((u, v) => { if (abs(u) < 0.5) sunk(cactus(u, v, 0.026), 1, 0.012); }), { list: [['Succulent', BOTANY, ENAMELED]] });
found('hibi-botanical-2-succulent', 'body line', {}, smaller(cactus, 0.022), { list: [['Dark green', HIBOTANY, ENAMELED]] });

// --- Asero Foundry: Boulder El Capitan and Boulder Half Dome ----------------
// The two rock faces of Yosemite, each etched dark into a bowl-shaped round emblem: El Capitan with the sun beside it, Half Dome with its steep side in shadow.
// The metal is mottled: pale and silvery on the top, brown, gold and blue-grey down the sides.
const PATINA = { body: { c: ['#535a57', '#5f5d4c', '#716547', '#665c43', '#565a53'], mix: 'fade', axis: 'x', metal: true, satin: true }, top: { c: ['#d9d6c9', '#c6cccc', '#d8d5c8'], mix: 'fade', axis: 'x', metal: true, satin: true }, etch: '#55575d' }, ETCHED = 'Metal with a mottled patina, etched';
const boulder = (draw) => metal((u, v) => {
  flat(rect(u, v, 0.62, 0.77, 0.1), 1);
  if (hypot(u, v) < 0.6) sunk(min(draw(u, v), arc(u, v, 0.01, 0.09, 0.45, 180, 360, 0.03)), 2, 0.012);
}, { edge: 0.03 });
found('asero-boulder-el-capitan', 'body top etch', {}, boulder((u, v) => min(
  disc(u - 0.375, v - 0.275, 0.108),
  poly(u, v, [-0.47, 0.09, -0.37, 0.09, -0.3, 0.29, -0.06, 0.35, -0.09, 0.25, -0.19, 0.2, -0.24, 0.1, -0.215, -0.11, -0.11, -0.18, -0.06, -0.28, 0, -0.36, -0.12, -0.36, -0.28, -0.28, -0.41, -0.12]),
  poly(u, v, [-0.09, 0.32, 0, 0.32, 0.01, 0.17, 0.065, 0.1, 0.075, -0.2, 0.12, -0.35, 0.06, -0.36, 0.02, -0.24, 0.015, 0, -0.04, 0.1, -0.085, 0.2]),
  path(u, v, [-0.06, 0.32, 0.14, 0.3, 0.205, 0.06, 0.305, 0.05, 0.36, -0.13], 0.028),
)), { list: [['Patina', PATINA, ETCHED]] });
found('asero-boulder-half-dome', 'body top etch', {}, boulder((u, v) => min(
  path(u, v, [-0.36, -0.12, -0.305, 0.05, -0.24, 0.06, -0.18, 0.315, 0, 0.32, 0.12, 0.27], 0.028),
  poly(u, v, [0, 0.35, 0.12, 0.31, 0.27, 0.21, 0.4, 0.11, 0.49, 0.11, 0.43, -0.12, 0.33, -0.16, 0.2, 0, 0.14, 0.18, 0.06, 0.29]),
  poly(u, v, [0, 0.25, 0.06, 0.2, 0.1, 0.02, 0.18, -0.16, 0.1, -0.235, 0.01, -0.25]),
)), { list: [['Patina', { ...PATINA, body: { ...PATINA.body, c: ['#5b5141', '#4a473d', '#3f403b', '#4d493e'] } }, ETCHED]] });

// --- Monokei: BoW Hangul ---------------------------------------------------
// A smiling face made of three Hangul letters, as Koreans type it: a kieuk for each eye and a eu for the mouth.
found('monokei-bow-hangul', 'body letter', {}, metal((u, v) => {
  const x = u < 0 ? u + 0.325 : u - 0.325;
  sunk(min(rect(x, v - 0.188, 0.148, 0.028), rect(x + 0.02, v - 0.055, 0.13, 0.028), rect(x - 0.114, v - 0.075, 0.034, 0.14), rect(u, v + 0.2, 0.14, 0.027)), 1, 0.012);
}), { list: [
  ['BoW', { body: anod('#ecebe7'), letter: '#1d1d1f' }, 'Anodised metal, black on white'],
  ['WoB', { body: anod('#303032'), letter: '#f0eeea' }, 'Anodised metal, white on black'],
] });

// --- RAMA WORKS: Bread -----------------------------------------------------
// A basket with two long loaves, a round one and ears of wheat, all of it engraved in lines.
found('rama-bread', 'body cut', {}, metal((u, v) => {
  if (abs(u) > 0.55 || abs(v) > 0.55) return;
  const r = 0.022;
  let d = min(path(u, v, [-0.4, -0.085, 0.36, -0.085, 0.235, -0.465, -0.28, -0.465], r, true), line(u, v, -0.42, -0.07, 0.375, -0.07, r));
  d = min(d, path(u, v, [-0.28, -0.07, -0.45, 0.21, -0.462, 0.29, -0.42, 0.342, -0.35, 0.335, -0.29, 0.29, -0.235, 0.22], r), line(u, v, -0.12, -0.07, -0.15, -0.005, r));
  d = min(d, path(u, v, [-0.15, 0.08, -0.215, 0.2, -0.215, 0.32, -0.175, 0.385, -0.12, 0.395, -0.065, 0.35, -0.03, 0.25, 0, 0.12], r));
  d = min(d, path(u, v, [-0.06, -0.07, -0.13, 0.04, -0.08, 0.09, 0, 0.122, 0.1, 0.09, 0.165, 0.03, 0.198, -0.07], r), path(u, v, [-0.02, 0.09, 0.01, 0.05, 0.05, 0.065, 0.08, 0.035, 0.12, 0.04], 0.014));
  for (const [a, b, c, e] of [[-0.36, 0.225, -0.26, 0.16], [-0.27, 0.075, -0.18, 0.015], [-0.15, 0.24, -0.055, 0.16]]) d = min(d, line(u, v, a, b, c, e, r));
  for (const [a, b, tilt, tip] of [[0.18, 0.18, 12, 0.19], [0.31, 0.29, -20, 0.17], [0.305, 0.13, -58, 0.175], [0.29, 0, -66, 0.13]]) {
    const [x, y] = spun(u, v, tilt, a, b);
    d = min(d, edge(disc(x, y, 0.045, 0.085), 0.017), line(x, y, 0, 0.09, 0, tip, r));
  }
  sunk(min(d, line(u, v, 0.2, -0.06, 0.225, 0.1, 0.018)), 1, 0.03);
}), { list: [['Gold', { body: shiny('#c4ab6e'), cut: shiny('#a06f30') }, 'Brass with a gold PVD coat']] });

// --- Monokei: British Racing Green Flag and Car -------------------------------
// Two crossed checkered flags on the small key, and an old British sports car from the side on the wide one, both cut into brass and dark green inside.
const CHECKS = [[0.1, 0.34, 0.21, 0.34, 0.19, 0.22, 0.075, 0.23], [0.055, 0.105, 0.165, 0.11, 0.13, -0.01, 0.01, -0.02], [0.19, 0.22, 0.31, 0.195, 0.285, 0.085, 0.165, 0.11], [0.345, 0.3, 0.44, 0.23, 0.43, 0.13, 0.32, 0.195], [0.3, 0.075, 0.395, 0.01, 0.365, -0.1, 0.275, -0.035], [0.44, 0.15, 0.535, 0.14, 0.5, 0.015, 0.41, 0.03], [0.375, -0.11, 0.48, -0.1, 0.455, -0.24, 0.345, -0.22]];
const TRIM = { body: anod('#dcbd82'), green: '#22493d' };
found('monokei-british-racing-green-flag-and-car', 'body green', {}, metal((u, v) => {
  const a = abs(u);
  if (a > 0.6 || abs(v) > 0.45) return;
  let d = min(line(a, v, 0.1, 0.355, 0, -0.02, 0.018), line(a, v, 0, -0.02, 0.1, -0.4, 0.018), path(a, v, [0.1, 0.33, 0.2, 0.335, 0.33, 0.305, 0.44, 0.23, 0.44, 0.15, 0.535, 0.14, 0.455, -0.235, 0.345, -0.215, 0.255, -0.155, 0.235, -0.1, 0.27, -0.04, 0.2, -0.013, 0.03, -0.015], 0.013));
  for (const c of CHECKS) d = min(d, poly(a, v, c));
  sunk(d, 1, 0.05);
}), { wide: longMetal((u, v) => {
  if (abs(v) > 0.6 || abs(u) > 1.95) return;
  const r = 0.017, back = hypot(u + 0.83, v + 0.26), front = hypot(u - 1.18, v + 0.26);
  let d = path(u, v, [-1.72, -0.12, -1.77, 0.17, -1.45, 0.19, -1.1, 0.32, -0.75, 0.45, -0.4, 0.475, 0, 0.48, 0.2, 0.465, 0.29, 0.42, 0.5, 0.21, 1, 0.2, 1.3, 0.17, 1.5, 0.14, 1.65, 0.08, 1.73, 0, 1.745, -0.08, 1.72, -0.16], r);
  d = min(d, path(u, v, [-1.82, 0.15, -1.77, -0.06], r), edge(rect(u + 1.6, v + 0.165, 0.24, 0.045, 0.045), r), edge(rect(u - 1.66, v + 0.22, 0.1, 0.042, 0.042), r));
  d = min(d, path(u, v, [-1.66, -0.22, -1.55, -0.3, -1.4, -0.335, -1.22, -0.34, -1.12, -0.18, -1.02, -0.07, -0.84, -0.015, -0.67, -0.06, -0.56, -0.17, -0.5, -0.36, 0.8, -0.36, 0.89, -0.18, 1, -0.07, 1.18, -0.015, 1.34, -0.05, 1.45, -0.15, 1.51, -0.32, 1.64, -0.275], r));
  d = min(d, max(min(edge(back - 0.27, r), edge(front - 0.27, r)), v + 0.08), edge(back - 0.17, r), edge(front - 0.17, r), back - 0.105, edge(front - 0.095, r));
  d = min(d, path(u, v, [-1.23, 0.17, -0.4, 0.172, 0.2, 0.2, 0.5, 0.21], r), path(u, v, [-0.51, 0.39, -0.47, 0.1, -0.385, -0.255, 0.48, -0.255, 0.49, 0.08, 0.42, 0.19], r), line(u, v, -0.46, 0.09, -0.33, 0.09, r));
  d = min(d, path(u, v, [-1.02, 0.18, -0.8, 0.31, -0.63, 0.38, -0.51, 0.39], r), path(u, v, [-0.38, 0.18, -0.42, 0.395, 0, 0.4, 0.12, 0.35, 0.22, 0.21], r), path(u, v, [0.27, 0.42, 0.2, 0.39, 0.33, 0.2], r));
  d = min(d, line(u, v, -0.26, 0.21, -0.13, 0.33, 0.014), line(u, v, -0.09, 0.26, 0.02, 0.37, 0.014), edge(rect(u - 0.66, v - 0.02, 0.12, 0.06, 0.055), r), line(u, v, 0.52, 0.02, 0.83, 0.02, 0.014), edge(disc(u - 0.83, v - 0.285, 0.045), r), line(u, v, 0.83, 0.2, 0.83, 0.24, r));
  sunk(d, 1);
}), list: [['Flag', TRIM, 'Brass, dark green inside'], ['Car 2.25u', { ...TRIM, body: anod('#e3cd92') }, 'Brass, dark green inside']] });
