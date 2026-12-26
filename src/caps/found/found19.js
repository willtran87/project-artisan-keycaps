// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, smax, ball } from '../../render/sdf.js';
import { every } from '../parts.js';
import { metal, longMetal, sunk, flat, above, arc, path, soft, word, disc, line, poly, rect, anod, shiny, coat, RAW } from '../models/metal.js';

const { abs, max, min, hypot } = Math;

// --- RAMA WORKS: Pono Geo Kitty -----------------------------------------
// A cat's head made of flat facets: the lines between them are cut into the bare metal.

const KITTY = [0, 0.4, 0.2, 0.32, 0.47, 0.5, 0.475, 0.06, 0.43, -0.2, 0.37, -0.38, 0, -0.505, -0.37, -0.38, -0.43, -0.2, -0.475, 0.06, -0.47, 0.5, -0.2, 0.32];
const FACETS = [
  [0.41, 0.385, 0.31, 0.13, 0.23, 0.285], [0.425, 0.31, 0.425, 0.085, 0.34, 0.085], [0.425, 0.035, 0.34, 0.035, 0.405, -0.09],
  [-0.14, 0.285, 0, 0.34, 0.14, 0.285, 0, 0.22], [0, -0.12, 0.115, 0.055, 0.04, 0.185, 0.2, 0.255, 0.28, 0.065, 0.08, -0.145, 0, -0.145],
  [0, 0.15, 0.065, 0.05, 0, -0.05, -0.065, 0.05], [0.3, 0.01, 0.125, -0.185, 0.33, -0.335, 0.39, -0.18], [0.04, -0.205, 0, -0.25, -0.04, -0.205],
  [0.095, -0.225, 0.29, -0.36, 0, -0.455, -0.29, -0.36, -0.095, -0.225, 0, -0.31],
];
found('rama-pono-geo-kitty', 'body line', { line: 'body' }, metal((u, v) => {
  const all = poly(u, v, KITTY);
  if (all > 0.06) return;
  let f = 1e9;
  for (const p of FACETS) f = min(f, poly(abs(u), v, p));
  sunk(max(all, 0.004 - f), 1, 0.05);
}), { list: [['Rose Gold', { body: shiny('#d9a48c'), line: shiny('#a86d58') }, 'Brass with a rose gold PVD coat']] });

// --- Salvun: Purple Night Finger Heart ------------------------------------
// A hand in white lines that makes a heart with finger and thumb, and a red heart above it.
const HAND = [
  [-0.165, 0.07, -0.19, 0.255, -0.17, 0.27, -0.1, 0.225, -0.055, 0.15], [-0.165, 0.055, 0.1, 0.255, 0.14, 0.26, 0.155, 0.225, 0.02, 0.08, -0.075, -0.03, -0.155, -0.19, -0.17, -0.28],
  [-0.165, 0.055, -0.2, 0, -0.32, -0.28, -0.32, -0.34, -0.285, -0.43, -0.05, -0.68, 0, -0.69, 0.26, -0.635, 0.31, -0.6, 0.32, -0.52, 0.31, -0.42, 0.265, -0.32, 0.19, -0.275, 0.215, -0.23], [0.265, -0.315, 0.315, -0.235, 0.29, -0.15, 0.24, -0.09, 0.195, -0.08, 0.16, -0.03, 0.1, -0.005, 0.06, 0.045, 0.02, 0.06],
  [0.1, -0.01, -0.01, -0.14, -0.065, -0.25, -0.055, -0.335], [0.195, -0.08, 0.085, -0.23, 0.04, -0.32, 0.055, -0.4],
];
found('salvun-purple-night-finger-heart', 'body line heart', {}, metal((u, v) => {
  if (v < 0.31) { let d = 1e9; for (const p of HAND) d = min(d, path(u, v, p, 0.022)); sunk(d, 1, 0.03); }
  else sunk(soft(u, v, [0, 0.605, 0.045, 0.65, 0.095, 0.655, 0.14, 0.62, 0.15, 0.565, 0.1, 0.44, 0, 0.355, -0.1, 0.44, -0.15, 0.565, -0.14, 0.62, -0.095, 0.655, -0.045, 0.65], 0.02), 2, 0.03);
}), { list: [['Black', { body: anod('#2b2b2e'), line: '#dcdee2', heart: '#dc3a30' }, 'Tumbled aluminium, enamel']] });

// --- THOK: Purple-ish -------------------------------------------------------
// The set's cat, sunk deep and filled with light resin, with a grim look and a knife between its teeth.
const CAT = (u, v, w, out) => {                           // w to the side of the body, out: how much wider the wall is than the filling
  const a = u + 0.035, legs = (c, low) => rect(a - c, v - (low + 0.1) / 2, 0.0375 + out, (0.1 - low) / 2 + out, 0.0375 + out);
  const body = soft(a, v, [0, 0.48, 0.14, 0.46, 0.31, 0.57, 0.33, 0.35, w, 0.2, w, -0.38, -w, -0.38, -w, 0.2, -0.33, 0.35, -0.33, 0.57, -0.16, 0.46], 0.015 + out);
  const arch = min(hypot(a + 0.245, v + 0.42) - 0.075, hypot(a - 0.005, v + 0.42) - 0.075, hypot(a - 0.24, v + 0.42) - 0.075) + out;
  return min(max(body, -arch, -0.42 - v), legs(-0.365, -0.51), legs(-0.12, -0.66), legs(0.12, -0.53), legs(0.36, -0.645));
};
const KNIFE = [0.14, 0.17, 0.42, 0.225, 0.48, 0.27, 0.45, 0.19, 0.37, 0.09, 0.25, 0.03, 0.12, 0];
// THOK's cap goes straight up for a bit before it slopes.
const skirt = (x, y, z) => { const t = max(0, z - 0.15) / 0.93; add(smax(smax(rect(x, y - 0.05 * t, 1 - 0.36 * t, 1 - 0.21 * t, 0.08 + 0.12 * t) * 0.94, above() * 0.99, 0.05), -z, 0.03), 0); };
found('thok-purple-ish', 'body resin', {}, metal((u, v, x, y, z) => {
  if (z > 0.835) skirt(x, y, z);
  const out = CAT(u, v, 0.385, 0.045);
  if (out > 0.12) return;
  const a = u + 0.035, e = abs(a), eyes = max(hypot(e - 0.17, v - 0.315) - 0.078, (v - 0.35 - (e - 0.17) * 0.5) * 0.9);
  const grip = max(rect(u + 0.075, v - 0.1, 0.165, 0.09, 0.02), -min(hypot(a + 0.075, v - 0.195) - 0.065, hypot(a - 0.075, v - 0.195) - 0.065)), blade = min(poly(u, v, KNIFE), rect(u - 0.125, v - 0.09, 0.03, 0.105, 0.02));
  const hold = min(eyes, grip, blade);
  sunk(max(out, -blade), 0, 0.05);
  sunk(max(CAT(u, v, 0.385, 0), -hold), 1, 0.065);
  sunk(line(u, v, 0.175, 0.13, 0.175, 0.045, 0.012), 0, 0.03);
}, { corner: 0.2, sides: (x, y, z) => { if (z <= 0.835) skirt(x, y, z); } }), { list: [['Purple', { body: coat('#a28fe2'), resin: '#d6d0ff' }, 'Powder-coated aluminium, resin']] });

// --- Monokei: Purple-ish ---------------------------------------------------
// The same cat as Monokei drew it: smaller, with round eyes and a smile.
found('monokei-purple-ish', 'body fill', {}, metal((u, v) => {
  const a = abs(u);
  if (a > 0.45 || abs(v) > 0.6) return;
  const leg = (c, low) => rect(u - c, v - (low - 0.1) / 2, 0.041, (-0.1 - low) / 2, 0.035), arch = min(hypot(u + 0.18, v + 0.285) - 0.046, hypot(u + 0.002, v + 0.285) - 0.046, hypot(u - 0.175, v + 0.285) - 0.046);
  const body = max(soft(a, v, [-0.1, 0.38, 0, 0.38, 0.125, 0.36, 0.245, 0.425, 0.25, 0.25, 0.29, 0.15, 0.295, -0.35, -0.1, -0.35], 0.008), -arch, -0.285 - v);
  const face = min(disc(a - 0.125, v - 0.225, 0.037), arc(a, v, 0.06, 0.15, 0.052, 180, 360, 0.022));
  sunk(max(min(body, leg(-0.262, -0.352), leg(-0.09, -0.45), leg(0.085, -0.352), leg(0.26, -0.45)), -face), 1, 0.05);
}, { wx: 0.67, wy: 0.81, corner: 0.16 }), { list: [['Purple', { body: anod('#a19ed8'), fill: '#c2c7e8' }, 'Anodised aluminium']] });

// --- Salvun: Terminal ------------------------------------------------------
// An old workstation: a green screen with a prompt, a disk slot, three lamps, and cooling slots down both sides.
const fins = (ys) => (x, y, z) => {
  const side = (abs(x) - 1 + (0.36 * z) / 1.08) * 0.94;
  if (abs(side) > 0.12 || z < 0.03) return;
  let d = 9;
  for (const c of ys) d = min(d, abs(y - c) - 0.035);
  carve(max(d, -side - 0.055), 0.015, 0);
};
const prompt = (u, v, x, y) => min(path(u, v, [x - 0.05, y + 0.1, x + 0.05, y, x - 0.05, y - 0.1], 0.03), line(u, v, x + 0.11, y - 0.12, x + 0.22, y - 0.12, 0.03));
found('salvun-terminal', 'body screen white amber green', { green: 'screen' }, metal((u, v) => {
  sunk(max(rect(u, v - 0.24, 0.4, 0.355, 0.13), -prompt(u, v, -0.22, 0.365)), 1, 0.03);
  sunk(min(rect(u, v + 0.28, 0.4, 0.022, 0.01), poly(u, v, [-0.18, -0.28, 0.16, -0.28, 0.12, -0.375, -0.1, -0.375])), 0, 0.035);
  for (let i = 0; i < 3; i++) sunk(hypot(u + 0.36 - i * 0.2, v + 0.54) - 0.05, 2 + i, 0.012);
}, { corner: 0.2, sides: fins([0.6, 0.4, 0.2, -0.01]) }), {
  shapes: { mvkb: { of: (name) => name.startsWith('MVKB'), map: metal((u, v) => {
    const bezel = rect(u, v - 0.255, 0.49, 0.4, 0.12);
    if (bezel < 0.05) { sunk(bezel, 0, 0.025); sunk(max(rect(u, v - 0.25, 0.43, 0.34, 0.07), -prompt(u, v, -0.18, 0.28)), 1, 0.045); }
    if (v > -0.24) return;
    sunk(min(abs(v + 0.29) - 0.014, rect(u + 0.255, v + 0.56, 0.255, 0.12, 0.05), rect(u - 0.31, every(v + 0.54, 3, 0.095), 0.2, 0.018, 0.015)), 0, 0.03);
    for (let i = 0; i < 3; i++) add(ball(u + 0.4 - i * 0.15, v + 0.56, above() + 0.035, 0.058), 2 + i);
  }, { corner: 0.18, sides: fins([0.65, 0.42, 0.2, -0.02, -0.26]) }) } },
  list: [
    ['Black', { body: anod('#29262c'), screen: '#9fdc8c', white: '#d3dcea', amber: '#dca566', green: '#86cc78' }, 'Black anodised aluminium, resin'],
    ['MVKB, copper screen', { body: coat('#2b2e36'), screen: { ...anod('#b5765e'), flake: '#e8b496', density: 0.1 }, white: '#dfe6ea', amber: '#b3560f', green: '#24861c' }, 'Black coat, copper-colored screen, resin lamps'],
  ],
});

// --- HIBI: Rainy Day Cracked Sidewalk ----------------------------------------
// Bare metal with a cracked surface like a paving slab: one long crack with branches, broken into pieces.
const CRACKS = [
  [0.41, 0.77, 0.5, 0.71, 0.55, 0.675, 0.54, 0.61, 0.6, 0.605, 0.66, 0.56, 0.68, 0.51, 0.45, 0.53, 0.28, 0.54, 0.13, 0.46, 0.2, 0.55, 0.35, 0.66, 0.37, 0.73],
  [0, 0.525, 0.11, 0.55, 0.125, 0.52, 0.045, 0.48, 0.035, 0.39, -0.03, 0.37, -0.12, 0.27, -0.2, 0.12, -0.295, 0.01, -0.265, -0.14, -0.275, -0.26, -0.255, -0.36, -0.3, -0.37, -0.36, -0.27, -0.33, -0.17, -0.365, -0.03, -0.385, 0.07, -0.465, 0.17, -0.45, 0.2, -0.39, 0.16, -0.31, 0.135, -0.25, 0.21, -0.18, 0.34, -0.07, 0.44],
  [-0.275, -0.41, -0.24, -0.385, -0.115, -0.515, -0.135, -0.545, -0.185, -0.525, -0.195, -0.66, -0.24, -0.68, -0.265, -0.65, -0.25, -0.52],
  [-0.475, 0.2, -0.52, 0.24, -0.6, 0.21, -0.72, 0.16, -0.76, 0.1, -0.62, 0.12, -0.57, 0.105, -0.55, 0.17],
];
found('hibi-rainy-day-cracked-sidewalk', 'body crack', { crack: 'body' }, metal((u, v) => {
  if (above() > 0.1) return;
  let d = path(u, v, [-0.115, -0.575, -0.09, -0.7, -0.13, -0.81, -0.12, -0.95], 0.034);
  for (const p of CRACKS) d = min(d, poly(u, v, p));
  sunk(d - 0.006, 1, 0.055);
}), { list: [['Raw aluminium', { body: RAW, crack: anod('#9ea2a7') }, 'Raw aluminium, clear anodised']] });

// --- RAMA WORKS: Rainy Day Raindrop ------------------------------------------
// One light blue drop of rain with a dark glint in it.
found('rama-rainy-day-raindrop', 'body drop', {}, metal((u, v) => {
  const d = min(disc(u + 0.006, v + 0.205, 0.27), soft(u, v, [-0.026, 0.42, 0.03, 0.29, 0.1, 0.155, 0.22, -0.03, 0.25, -0.16, -0.26, -0.16, -0.235, -0.03, -0.12, 0.17, -0.06, 0.31], 0.006));
  sunk(max(d, -soft(u, v, [-0.2, -0.22, -0.175, -0.18, -0.145, -0.195, -0.135, -0.29, -0.09, -0.385, -0.15, -0.335], 0.018)), 1, 0.03);
}), { list: [['Rainy Day', { body: anod('#474b4f'), drop: '#a6dce0' }, 'Anodised aluminium, enamel']] });

// --- Salvun: Red Devils Dokkaebi ---------------------------------------------
// The grinning face of a Korean goblin with heavy brows, big nostrils and tusks, etched into a black coat.
const BROW = [0.335, 0.485, 0.39, 0.46, 0.395, 0.37, 0.42, 0.27, 0.39, 0.195, 0.31, 0.16, 0.34, 0.225, 0.3, 0.315, 0.2, 0.295, 0.175, 0.225, 0.13, 0.16, 0.145, 0.22, 0.12, 0.3, 0.13, 0.35, 0.22, 0.4, 0.275, 0.465];
const TUSK = [0.385, -0.1, 0.35, -0.115, 0.33, -0.15, 0.29, -0.165, 0.29, -0.25, 0.33, -0.37, 0.4, -0.45, 0.38, -0.35, 0.385, -0.25, 0.4, -0.13], FANG = [0.26, -0.25, 0.285, -0.39, 0.25, -0.435, 0.215, -0.45, 0.23, -0.34];
const LOBE = [0, -0.11, 0.05, -0.05, 0.075, 0.01, 0.12, 0.015, 0.17, -0.02, 0.195, -0.08, 0.185, -0.14, 0.16, -0.16, 0, -0.16];
found('salvun-red-devils-dokkaebi', 'body face', {}, metal((u, v) => {
  const a = abs(u);
  if (a > 0.5 || abs(v) > 0.56) return;
  let d;
  if (v > -0.02) {
    const e = hypot(a - 0.185, (v - 0.115) * 0.95);
    d = min(soft(a, v, BROW, 0.008), soft(u, v, [-0.08, 0.265, 0.08, 0.265, 0.085, 0.29, 0.05, 0.32, -0.05, 0.32, -0.085, 0.29], 0.01), soft(u, v, [-0.095, 0.17, -0.07, 0.215, 0.07, 0.215, 0.095, 0.17, 0.08, 0.15, 0.04, 0.165, -0.04, 0.165, -0.08, 0.15], 0.01));
    d = min(d, max(e - 0.09, 0.052 - e, 0.05 - hypot(a - 0.115, v - 0.215)), e - 0.022);
  } else d = min(path(a, v, [0.42, -0.21, 0.435, -0.12, 0.42, -0.07, 0.385, -0.045, 0.34, -0.06, 0.28, -0.115, 0.23, -0.14, 0.17, -0.185, 0.12, -0.197, 0.07, -0.187, 0, -0.205], 0.018),
    path(a, v, [0.325, -0.425, 0.29, -0.465, 0.22, -0.497, 0.16, -0.5, 0.12, -0.49, 0.07, -0.508, 0, -0.515], 0.019), poly(a, v, TUSK), soft(a, v, FANG, 0.005),
    rect(a - 0.043, v + 0.275, 0.032, 0.04, 0.01), rect(a - 0.125, v + 0.275, 0.033, 0.04, 0.01), poly(a, v, [0.175, -0.24, 0.235, -0.215, 0.215, -0.3, 0.18, -0.3]),
    rect(a - 0.041, v + 0.445, 0.029, 0.04, 0.012), rect(a - 0.11, v + 0.44, 0.024, 0.03, 0.008), rect(a - 0.175, v + 0.432, 0.018, 0.028, 0.008));
  if (abs(v + 0.02) < 0.2) d = min(d, soft(u, v, [-0.05, 0.12, 0.05, 0.12, 0.085, 0.06, 0.05, 0.05, 0.05, -0.02, 0, -0.075, -0.05, -0.02, -0.05, 0.05, -0.085, 0.06], 0.005),
    max(soft(a, v, LOBE, 0.004), -path(a, v, [0.088, -0.18, 0.092, -0.11, 0.115, -0.085, 0.13, -0.09], 0.014)));
  flat(d, 1);
}), { list: [
  ['Dokkaebi', { body: coat('#2a2b2f'), face: '#e6e8e8' }, 'Black coat, etched picture'],
  ['Copper (giveaway)', { body: coat('#2b2b2c'), face: anod('#d3967a') }, 'Copper with a black coat, etched picture', 2],
] });

// --- RAMA WORKS: Red Devils Horangi --------------------------------------------
// A tiger's face in a few white strokes: brows, eyes that run down into the nose, muzzle and whiskers.
const TIGER = [0, -0.09, 0.055, -0.088, 0.085, -0.055, 0.082, 0.04, 0.07, 0.14, 0.085, 0.21, 0.14, 0.26, 0.21, 0.29, 0.295, 0.285, 0.26, 0.235, 0.2, 0.185, 0.135, 0.165, 0.125, 0.12, 0.145, 0.02, 0.18, -0.06, 0.16, -0.125, 0.1, -0.165, 0.045, -0.195, 0.028, -0.235, 0.045, -0.275, 0.11, -0.31, 0.17, -0.315,
  0.22, -0.29, 0.262, -0.22, 0.265, -0.12, 0.23, -0.015, 0.3, 0.03, 0.34, 0.08, 0.345, 0.05, 0.315, 0.01, 0.265, -0.03, 0.29, -0.1, 0.35, -0.08, 0.4, -0.03, 0.44, 0.06, 0.45, 0.03, 0.43, -0.06, 0.385, -0.125, 0.31, -0.165, 0.312, -0.28, 0.285, -0.37, 0.225, -0.45, 0.21, -0.43, 0.235, -0.385,
  0.2, -0.375, 0.145, -0.39, 0.12, -0.47, 0.085, -0.515, 0, -0.52, -0.1, -0.52, -0.1, -0.09];
found('rama-red-devils-horangi', 'body lines', {}, metal((u, v) => {
  const a = abs(u + 0.005);
  if (a > 0.52 || abs(v) > 0.58) return;
  sunk(v > 0.34 ? soft(a, v, [-0.1, 0.47, 0, 0.47, 0.09, 0.49, 0.17, 0.495, 0.235, 0.48, 0.235, 0.47, 0.15, 0.465, 0.06, 0.425, 0, 0.39, -0.1, 0.39], 0.007) : max(soft(a, v, TIGER, 0.006), -disc(u, v + 0.407, 0.083, 0.05)), 1, 0.03);
}), { list: [['Blue', { body: anod('#1f58a6'), lines: '#d9deea' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Red Devils Taeguk ------------------------------------------------
// The red and blue halves of the Korean flag's circle, curled into each other, on white.
found('rama-red-devils-taeguk', 'body red blue', {}, metal((u, v) => {
  const x = u + 0.005, y = v + 0.012, all = disc(x, y, 0.49, 0.517), up = -(x * 0.125 + y * 0.22) / 0.253, a = hypot(x + 0.22, y - 0.13), b = hypot(x - 0.22, y + 0.13);
  if (all > 0.06) return;
  sunk(max(all, min(up, a - 0.232), 0.28 - b), 1, 0.03);
  sunk(max(all, min(-up, b - 0.232), 0.28 - a), 2, 0.03);
}), { list: [['White', { body: coat('#f2f1ef'), red: '#c6262f', blue: '#28497d' }, 'Aluminium, enamel']] });

// --- RAMA WORKS: Red Dragon Fire -----------------------------------------------------
// The character for fire in broad strokes, for the dragon's flame.
const FIRE = [
  [-0.07, 0.445, 0.05, 0.445, 0.047, 0.25, 0.06, 0.1, 0.1, -0.03, 0.17, -0.17, 0.28, -0.28, 0.435, -0.35, 0.37, -0.46, 0.2, -0.38, 0.08, -0.24, 0, -0.06, -0.08, -0.22, -0.18, -0.34, -0.37, -0.455, -0.44, -0.35, -0.28, -0.27, -0.17, -0.15, -0.1, 0, -0.068, 0.2],
  [-0.29, 0.3, -0.195, 0.26, -0.23, 0.12, -0.31, -0.045, -0.41, 0.015, -0.34, 0.13], [0.285, 0.3, 0.385, 0.255, 0.31, 0.08, 0.23, -0.035, 0.14, 0.025, 0.2, 0.11],
];
found('rama-red-dragon-fire', 'body fire', {}, metal((u, v) => sunk(min(...FIRE.map((p) => poly(u, v, p))), 1, 0.035)), { list: [
  ['Red Fire', { body: anod('#6c262a'), fire: '#e0111f' }, 'Anodised aluminium, enamel', 491], ['Gold Fire', { body: anod('#b28348'), fire: '#1f2020' }, 'Anodised aluminium, enamel', 624],
] });

// --- RAMA WORKS: Red Dragon Enter -------------------------------------------------------
// A long dragon that winds across the key: horned head with whiskers on the left, spiked back, four clawed feet and a flaming tail.
const DRAGON = [-1.15, 0.19, -1.09, 0.24, -1.02, 0.27, -0.95, 0.28, -0.96, 0.35, -0.92, 0.37, -0.9, 0.33, -0.86, 0.3, -0.84, 0.37, -0.81, 0.4, -0.79, 0.34, -0.76, 0.31, -0.69, 0.35, -0.62, 0.44, -0.59, 0.48, -0.56, 0.46, -0.58, 0.37, -0.52, 0.42, -0.45, 0.51, -0.42, 0.5, -0.44, 0.42, -0.52, 0.33, -0.62, 0.29, -0.69, 0.28, -0.58, 0.27, -0.45, 0.34, -0.42, 0.29, -0.19, 0.35, -0.19, 0.29, -0.04, 0.28, -0.05, 0.21, 0.08, 0.19, 0.07, 0.11, 0.12, 0.09, 0.08, 0.02, 0.12, 0.01, 0.14, -0.05, 0.17, -0.02, 0.21, -0.05, 0.23, 0.01, 0.27, 0.02, 0.23, 0.1, 0.27, 0.13, 0.24, 0.27, 0.29, 0.28, 0.34, 0.25, 0.37, 0.33, 0.44, 0.41, 0.47, 0.37, 0.6, 0.44, 0.62, 0.4, 0.71, 0.45, 0.79, 0.45, 0.79, 0.4, 0.91, 0.41, 0.97, 0.4, 0.96, 0.35, 1.12, 0.26, 1.11, 0.22, 1.06, 0.21, 1.12, 0.12, 1.08, 0.07, 1.12, -0.01, 1.07, -0.03, 1.14, -0.09, 1.25, -0.13, 1.32, -0.1, 1.35, 0.02, 1.27, 0.12, 1.24, 0.25, 1.27, 0.26, 1.28, 0.4, 1.32, 0.45, 1.35, 0.43, 1.41, 0.52, 1.48, 0.57, 1.53, 0.55, 1.51, 0.51, 1.7, 0.5, 1.58, 0.38, 1.68, 0.36, 1.61, 0.25, 1.64, 0.23, 1.58, 0.13, 1.46, 0.07, 1.45, -0.03, 1.4, -0.18, 1.32, -0.28, 1.22, -0.32, 1.14, -0.34, 0.88, -0.28, 0.8, -0.19, 0.74, -0.12, 0.76, -0.06, 0.8, -0.01, 0.8, 0.07, 0.76, 0.13, 0.69, 0.15, 0.63, 0.12, 0.6, 0.04, 0.58, -0.17, 0.52, -0.28, 0.41, -0.37, 0.27, -0.43, 0.18, -0.44, 0.04, -0.41, -0.08, -0.37, -0.14, -0.32, -0.21, -0.26, -0.3, -0.21, -0.28, -0.1, -0.3, -0.02, -0.37, 0.03, -0.58, 0.02, -0.6, -0.03, -0.69, 0.01, -0.7, -0.07, -0.82, -0.03, -0.8, -0.1, -0.96, -0.07, -0.99, -0.13, -1.05, -0.12, -1.07, -0.06, -1.13, -0.05];
const SNOUT = [-1.13, -0.05, -1.14, -0.11, -1.19, -0.11, -1.21, -0.17, -1.26, -0.13, -1.33, -0.15, -1.34, -0.09, -1.4, -0.08, -1.35, -0.03, -1.28, -0, -1.19, 0.01, -1.15, 0.05, -1.19, 0.05, -1.25, 0.05, -1.32, 0.04, -1.42, 0.07, -1.45, 0.09, -1.41, 0.11, -1.46, 0.15, -1.43, 0.18, -1.38, 0.2, -1.33, 0.2, -1.29, 0.27, -1.25, 0.24, -1.19, 0.24, -1.15, 0.19];
const DEYE = [-1.06, 0.1, -1.04, 0.15, -1, 0.17, -0.94, 0.18, -0.96, 0.13, -1, 0.09];
const FEET = [
  [-0.21, -0.26, -0.3, -0.29, -0.41, -0.26, -0.49, -0.3, -0.52, -0.28, -0.51, -0.24, -0.58, -0.23, -0.58, -0.2, -0.49, -0.17, -0.52, -0.1, -0.49, -0.07, -0.44, -0.09, -0.38, -0.17, -0.32, -0.16, -0.27, -0.13, -0.16, -0.21],
  [-0.08, -0.37, -0.08, -0.42, -0.16, -0.39, -0.23, -0.42, -0.22, -0.46, -0.14, -0.46, -0.2, -0.54, -0.2, -0.6, -0.16, -0.61, -0.09, -0.54, -0.04, -0.62, -0.01, -0.61, -0.02, -0.5, 0.04, -0.41],
  [0.75, -0.13, 0.66, -0.15, 0.64, -0.13, 0.67, -0.08, 0.63, -0.04, 0.63, -0.01, 0.69, -0.02, 0.7, 0.04, 0.75, 0.04, 0.76, -0.03, 0.79, -0.1],
  [1.02, -0.31, 1.02, -0.37, 0.92, -0.41, 0.88, -0.46, 0.91, -0.47, 0.98, -0.46, 0.99, -0.54, 1.03, -0.53, 1.05, -0.48, 1.1, -0.53, 1.14, -0.51, 1.1, -0.39, 1.15, -0.32],
];
const WHISKERS = [[-1.39, 0.2, -1.41, 0.25, -1.47, 0.24, -1.55, 0.19, -1.61, 0.18, -1.67, 0.22, -1.67, 0.31, -1.61, 0.37, -1.51, 0.4, -1.37, 0.38, -1.32, 0.42, -1.34, 0.47, -1.41, 0.48, -1.43, 0.53], [-1.04, -0.1, -1.12, -0.24, -1.11, -0.3, -0.99, -0.24, -0.88, -0.21, -0.83, -0.24, -0.81, -0.33, -0.77, -0.35, -0.69, -0.29, -0.63, -0.32, -0.57, -0.36]];
found('rama-red-dragon-enter', 'body dragon', {}, longMetal((u, v) => {
  if (above() > 0.1 || abs(u) > 1.8 || abs(v) > 0.68) return;
  let d = max(poly(u, v, DRAGON), -poly(u, v, DEYE));
  if (u < -1) d = min(d, poly(u, v, SNOUT), path(u, v, WHISKERS[0], 0.022));
  if (v < 0 && u < -0.5) d = min(d, path(u, v, WHISKERS[1], 0.022));
  if (v < 0.08) for (const p of FEET) d = min(d, poly(u, v, p));
  sunk(d - 0.004, 1, 0.035);
}), { list: [
  ['Red Dragon', { body: anod('#742a2e'), dragon: '#d80a1c' }, 'Anodised aluminium, enamel', 368], ['Gold Dragon', { body: anod('#ab7c42'), dragon: '#1f2020' }, 'Anodised aluminium, enamel', 625],
] });

// --- RAMA WORKS: Red-Line Push-to-Start ----------------------------------------------------
// A car's start button: ENGINE START STOP in black under a small white lamp.
found('rama-red-line-push-to-start', 'body letters lamp', {}, metal((u, v) => {
  if (v > 0.42) return sunk(rect(u + 0.005, v - 0.53, 0.15, 0.053, 0.053), 2, 0.03);
  sunk(v > 0.11 ? word(u, v, 'ENGINE', { cu: -0.005, cv: 0.262, tall: 0.155, r: 0.023, wide: 0.52, gap: 0.53 }) : v > -0.27 ? word(u, v, 'START', { cu: -0.008, cv: -0.085, tall: 0.226, r: 0.029, wide: 0.57, gap: 0.34 })
    : word(u, v, 'STOP', { cu: -0.01, cv: -0.467, tall: 0.222, r: 0.029, wide: 0.57, gap: 0.38 }), 1, 0.03);
}), { list: [['Red', { body: anod('#bd2f38'), letters: '#1c2024', lamp: '#e3dfdf' }, 'Anodised aluminium, enamel']] });
