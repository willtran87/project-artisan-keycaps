// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { carve, paint, dist, cap } from '../../render/sdf.js';
import { long } from '../wide/wide.js';
import { metal, longMetal, sunk, flat, above, arc, path, soft, edge, less, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sign, PI } = Math;

/** The nearest of n copies of `f` round the middle: f is the one at the back, and draws in its own u and v. */
const around = (n, u, v, f) => {
  const s = (2 * PI) / n, k = round(atan2(u, v) / s);
  let d = 1e9;
  for (let i = -1; i < 2; i++) { const a = (k + i) * s, c = cos(a), e = sin(a); d = min(d, f(u * c - v * e, v * c + u * e)); }
  return d;
};
const chance = (a, b, c, k) => { const t = sin(a * 127.1 + b * 311.7 + c * 74.7 + k * 19.3) * 43758.5453; return t - floor(t); };
/** Paint thrown at the cap in round drops. `sorts` has for each size of drop how far they lie apart, which share of the places has one, and how big they are at most, as a share of that distance; `long` stretches them to the front right. */
const spatter = (x, y, z, sorts, m, seed, long = 1) => {
  if (dist() > 0.03) return;
  const p = ((x - y) * 0.7071) / long, q = (x + y) * 0.7071;
  for (const [s, share, r] of sorts) {
    seed += 5;
    const a = p / s + 50, b = q / s + 50, c = z / s + 50, i = floor(a - 0.5), j = floor(b - 0.5), k = floor(c - 0.5);
    for (let n = 0; n < 8; n++) {
      const A = i + (n & 1), B = j + ((n >> 1) & 1), C = k + (n >> 2), h = chance(A, B, C, seed);
      if (h < share && hypot(a - A - 0.25 - 0.5 * chance(A, B, C, seed + 1), b - B - 0.25 - 0.5 * chance(A, B, C, seed + 2), c - C - 0.25 - 0.5 * chance(A, B, C, seed + 3)) < r * (0.55 + (0.45 * h) / share)) return paint(-1, m);
    }
  }
};

// --- RAMA WORKS: Higanbana ---------------------------------------------------
// The spider lily as a wheel of six curled petals, each a groove round a hollow. All of it is bare gold-colored metal.
const PETAL = [0.045, 0.345, -0.03, 0.36, -0.105, 0.325, -0.145, 0.25, -0.13, 0.16, -0.07, 0.09, -0.06, 0.19, -0.075, 0.215, -0.045, 0.235];
found('rama-higanbana', 'body cut', { cut: 'body' }, metal((u, v) => {
  const a = u * 1.06, b = v * 0.96;
  if (hypot(a, b) < 0.5) sunk(around(6, a, b, (x, y) => min(arc(x, y, -0.02, 0.23, 0.2, 48, 264, 0.022), soft(x, y, PETAL, 0.004))), 1, 0.05);
}), { list: [['Gold', { body: shiny('#c4b88a'), cut: shiny('#847a55') }, 'Polished metal']] });

// --- Salvun: Higanbana -------------------------------------------------------
// A black cap spattered with red. A spider lily lies across the top in gold, its thin stalk bent to the front left.
const STAMENS = [-0.3, 0.05, -0.46, 0.13, -0.28, 0.08, -0.46, 0.26, -0.24, 0.1, -0.4, 0.33, -0.2, 0.1, -0.32, 0.35, -0.2, 0.1, -0.22, 0.33, -0.15, 0.1, -0.1, 0.36, -0.07, 0.1, 0.04, 0.33, 0.12, 0, 0.15, 0.27, 0.16, 0, 0.23, 0.17, 0.2, -0.06, 0.3, 0.05, 0.2, -0.1, 0.39, 0.05, 0.2, -0.12, 0.48, -0.13, 0.1, -0.2, 0.38, -0.25];
const DROPS = [[0.28, 0.36, 0.32], [0.15, 0.4, 0.3]];
found('salvun-higanbana', 'body spot flower', {}, metal((u, v, x, y, z) => {
  spatter(x, y, z, DROPS, 1, 7);
  if (abs(v) > 0.65) return;
  let d = min(poly(u, v, [-0.36, 0.09, -0.29, 0.17, -0.18, 0.21, -0.05, 0.21, 0.05, 0.14, 0.16, 0.06, 0.24, -0.03, 0.27, -0.12, 0.2, -0.2, 0.06, -0.21, -0.06, -0.16, -0.12, -0.08, -0.3, -0.03]), path(u, v, [-0.08, -0.12, -0.15, -0.28, -0.25, -0.42, -0.36, -0.5, -0.49, -0.545], 0.02));
  for (let i = 0; i < STAMENS.length; i += 4) d = min(d, line(u, v, STAMENS[i], STAMENS[i + 1], STAMENS[i + 2], STAMENS[i + 3], 0.018));
  flat(d, 2);
}, { sides: (x, y, z) => { if (z < 0.85) spatter(x, y, z, DROPS, 1, 7); } }), { list: [['Black and red', { body: coat('#26262b'), spot: coat('#a8323a'), flower: coat('#e3c58a') }, 'Metal, spattered coat']] });

// --- Asero Foundry: Higanbana ------------------------------------------------
// The emblem of the set in white enamel on red: five petals turning round the middle, each with a hooked thread and an outer blade.
const BLADE = [-0.175, 0.395, -0.1, 0.44, 0, 0.463, 0.1, 0.46, 0.2, 0.437, 0.285, 0.405, 0.18, 0.385, 0.105, 0.353, 0, 0.385, -0.095, 0.357, -0.13, 0.385];
const LOBE = [-0.105, 0.268, -0.07, 0.325, 0, 0.345, 0.08, 0.325, 0.115, 0.265, 0.08, 0.19, 0, 0.12, -0.022, 0.07, 0, 0.17, 0.025, 0.22, 0.01, 0.268, -0.04, 0.285], WEDGE = [-0.005, 0.255, -0.06, 0.26, -0.11, 0.235, -0.11, 0.15, -0.075, 0.07, -0.045, 0.11, -0.035, 0.2];
found('asero-higanbana', 'body enamel', {}, metal((u, v) => {
  const a = u * 1.05, b = v * 0.96;
  if (hypot(a, b) < 0.55) sunk(around(5, a, b, (x, y) => min(poly(x, y, BLADE), poly(x, y, LOBE), poly(x, y, WEDGE), path(x, y, [0.015, 0.03, 0.06, 0.09, 0.18, 0.17, 0.26, 0.235, 0.275, 0.29, 0.24, 0.325, 0.2, 0.31, 0.175, 0.28], 0.017))), 1, 0.016);
}), { list: [['Red', { body: anod('#b83a52'), enamel: '#e9e6e6' }, 'Metal, enamel']] });

// --- Salvun: Honor, RAMA WORKS: Honor Kabuto ---------------------------------
// The emblem of the set, a samurai helmet in even lines: a ring over a bowl, and a forked horn at each side.
const kabuto = (u, v) => {
  const x = abs(u), fork = max(min(path(x, v, [0.56, 0.32, 0.46, 0.285, 0.41, 0.22, 0.378, 0.08, 0.352, -0.05, 0.376, -0.16, 0.386, -0.36], 0.036), path(x, v, [0.2, 0.292, 0.31, 0.275, 0.357, 0.21, 0.378, 0.08], 0.036)), x - 0.53, 0.24 - x, -0.3 - v);
  return min(edge(disc(x, v - 0.14, 0.148), 0.037), less(path(x, v, [0.12, 0.12, 0.2, 0.075, 0.28, 0.015, 0.345, -0.055], 0.034), disc(x, v - 0.14, 0.13)), path(x, v, [0.345, -0.085, 0.27, -0.165, 0.18, -0.225, 0.09, -0.26, -0.01, -0.273], 0.034), fork);
};
// Salvun's is etched bright through a coat that is spattered with paint: white drops on navy, or many more dark ones on white, drawn out by the throw.
const honor = (sorts, seed, long) => metal((u, v, x, y, z) => {
  spatter(x, y, z, sorts, 1, seed, long);
  flat(kabuto(u / 0.8, v / 0.76) * 0.78 - 0.006, 2);
}, { sides: (x, y, z) => { if (z < 0.85) spatter(x, y, z, sorts, 1, seed, long); } });
found('salvun-honor', 'body spot logo', {}, honor([[0.38, 0.45, 0.4], [0.18, 0.42, 0.34], [0.09, 0.35, 0.3]], 13, 1.15), {
  shapes: { light: { map: honor([[0.3, 0.42, 0.42], [0.16, 0.5, 0.38], [0.09, 0.4, 0.33]], 4, 1.7), of: (name) => name === 'Light' } },
  list: [
    ['Dark', { body: coat('#2a4357'), spot: coat('#a9bbc4'), logo: coat('#dcd8da') }, 'Aluminium, ceramic coat, laser etched', 176],
    ['Light', { body: coat('#eceae8'), spot: coat('#26303c'), logo: coat('#9a989d') }, 'Aluminium, ceramic coat, laser etched', 200],
  ],
});
// RAMA's is cut deep into gold metal, and larger.
found('rama-honor-kabuto', 'body cut', { cut: 'body' }, metal((u, v) => { sunk(kabuto(u, v), 1, 0.06); }), { list: [['Gold PVD', { body: shiny('#c0b27c'), cut: shiny('#6f6543') }, 'Brass with a gold PVD coat']] });

// --- RAMA WORKS: Honor Katana ------------------------------------------------
// The top is cut in two by one curved stroke from the back right to the front left corner: a steep wall on its left, a long bevel on its right.
found('rama-honor-katana', 'body bevel wall', {}, metal((u, v) => {
  const s = hypot(u + 1.706, v - 1.11) - 2.214;
  carve((-above() - min(2.6 * (s + 0.058), 0.95 * (0.085 - s))) * 0.45, 0.01, 1);
  if (s < -0.022) paint(dist() < 0.02 && above() < -0.012 && abs(s + 0.04) < 0.03 ? -1 : 1, 2);
}), { list: [['Mist PVD', { body: shiny('#7e8084'), bevel: anod('#e2e4e6'), wall: anod('#4c4e52') }, 'Brass with a mist PVD coat']] });

// --- HIBI: Geo Hoot ----------------------------------------------------------
// An owl's face of straight-edged pieces: its outline is cut in, and eyes, forehead, cheeks, beak, wings and belly stand in it at the height of the top.
const OWL = [-0.2, 0.32, 0.09, 0.32, 0.19, 0.21, 0.25, 0.28, 0.3, 0.4, 0.36, 0.465, 0.41, 0.42, 0.4, 0.28, 0.32, 0.11, 0.4, 0.035, 0.4, -0.335, 0.14, -0.615, 0, -0.57, -0.2, -0.57];
const PIECES = [
  [-0.2, 0.045, 0, 0.045, 0.05, 0.12, 0.15, 0.19, 0.09, 0.24, -0.2, 0.24], [0.05, 0.02, 0.13, 0.035, 0.24, 0.1, 0.32, 0.25, 0.2, 0.21, 0.09, 0.13], [0.05, -0.035, 0.1, -0.19, 0.18, -0.21, 0.31, 0, 0.25, 0.045],
  [-0.2, -0.09, 0.035, -0.09, 0.07, -0.2, 0, -0.285, -0.2, -0.285], [-0.2, -0.36, 0.04, -0.355, 0.1, -0.25, 0.17, -0.275, 0.12, -0.53, 0, -0.46, -0.2, -0.46], [0.32, -0.13, 0.33, -0.31, 0.17, -0.49, 0.2, -0.32],
];
found('hibi-geo-hoot', 'body cut', { cut: 'body' }, metal((u, v) => {
  const x = abs(u), y = v - 0.06;
  let d = poly(x, y, OWL);
  if (d > 0.2) return;
  for (const p of PIECES) d = max(d, -poly(x, y, p));
  sunk(d, 1, 0.055);
}), { list: [['Rose gold', { body: shiny('#d3b19a'), cut: shiny('#7b5744') }, 'Brass with a rose gold PVD coat']] });

// --- HIBI: Grey Hooty --------------------------------------------------------
// A grumpy round owl cut in two depths, with half-shut eyes and a fan-shaped bib in pink enamel.
const HOOTY = [-0.2, 0.4, 0, 0.4, 0.14, 0.385, 0.2, 0.435, 0.25, 0.455, 0.295, 0.425, 0.32, 0.32, 0.345, 0.18, 0.365, 0.09, 0.415, 0.07, 0.455, 0, 0.465, -0.1, 0.45, -0.2, 0.42, -0.27, 0.385, -0.275, 0.34, -0.225, 0.27, -0.3, 0.185, -0.39, 0.185, -0.445, 0.165, -0.46, 0.05, -0.46, 0.03, -0.42, -0.2, -0.42];
const RUFF = [-0.2, 0.035, 0, 0.035, 0.035, 0.07, 0.1, 0.015, 0.17, -0.01, 0.25, 0.005, 0.245, -0.07, 0.305, -0.17, 0.245, -0.255, 0.2, -0.17, 0.12, -0.09, 0, -0.055, -0.2, -0.055];
found('hibi-grey-hooty', 'body deep pink', { deep: 'body' }, metal((u, v) => {
  const x = abs(u), d = poly(x, v, HOOTY);
  if (d > 0.2) return;
  sunk(d, 0, 0.03);
  sunk(edge(d, 0.013), 1, 0.045);
  sunk(min(poly(x, v, [0.185, 0.315, 0.245, 0.39, 0.275, 0.37, 0.285, 0.28, 0.25, 0.265]), poly(x, v, [-0.2, 0.3, 0.09, 0.3, 0.035, 0.23, 0.02, 0.18, -0.2, 0.18]), poly(x, v, RUFF)), 1, 0.065);
  sunk(min(max(edge(disc(x - 0.172, v - 0.145, 0.071), 0.031), v - 0.145), max(disc(x, v + 0.28, 0.18, 0.15), -0.285 - v), rect(x, v + 0.31, 0.036, 0.055)), 2, 0.035);
}), { list: [['Grey and pink', { body: anod('#70747a'), deep: anod('#4a4d52'), pink: '#d79ac9' }, 'Metal, enamel']] });

// --- RAMA WORKS: Houhai Chuan'r Run ------------------------------------------
// The running man of a green exit sign, left bare in a white field, with a skewer in his hand; the characters for "drop in" stand at the left.
const RUNNER = [-0.09, 0.235, 0.14, 0.24, 0.2, 0.17, 0.235, 0.09, 0.4, 0.09, 0.4, 0, 0.23, 0, 0.165, 0.075, 0.125, -0.03, 0.2, -0.14, 0.23, -0.21, 0.285, -0.24, 0.33, -0.35, 0.235, -0.35, 0.165, -0.27, 0.09, -0.15, 0.03, -0.11, -0.005, -0.18, -0.05, -0.29, -0.15, -0.335, -0.25, -0.41, -0.31, -0.4, -0.29, -0.33, -0.21, -0.27, -0.11, -0.19, -0.09, -0.08, -0.045, 0, -0.045, 0.12, -0.09, 0.09, -0.11, 0.03, -0.165, 0.03, -0.17, 0.09];
found('rama-houhai-chuanr-run', 'body enamel', {}, metal((u, v) => {
  if (abs(u) > 0.55 || abs(v) > 0.6) return;
  const field = poly(u, v, [-0.21, 0.455, 0.44, 0.455, 0.44, -0.39, 0.33, -0.475, -0.33, -0.475, -0.44, -0.44, -0.44, -0.35, -0.29, -0.25, -0.21, -0.19]);
  const bare = min(poly(u, v, RUNNER), disc(u - 0.115, v - 0.335, 0.074, 0.062), poly(u, v, [0.29, 0.14, 0.28, 0.23, 0.33, 0.28, 0.4, 0.24, 0.38, 0.13]), line(u, v, 0.335, 0.15, 0.335, 0.05, 0.018), path(u, v, [0.24, 0.47, 0.265, 0.39, 0.33, 0.34, 0.36, 0.4, 0.35, 0.47], 0.026), poly(u, v, [0.07, -0.5, 0.16, -0.41, 0.31, -0.41, 0.23, -0.5]));
  const left = min(edge(rect(u + 0.345, v - 0.4, 0.083, 0.04), 0.018), edge(rect(u + 0.345, v - 0.26, 0.095, 0.045), 0.018), line(u, v, -0.345, 0.455, -0.345, 0.185, 0.02), path(u, v, [-0.43, -0.17, -0.43, 0.05, -0.27, 0.05, -0.27, -0.17, -0.32, -0.17], 0.022));
  sunk(min(less(field, bare), left), 1, 0.014);
}), { list: [['Green', { body: anod('#2c9d63'), enamel: '#e4e5e4' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Houhai Duck! ------------------------------------------------
// A warning triangle with a startled duck's head in it, and the characters for "careful" to its left and right, in white on red.
const DUCK = [-0.105, 0.1, -0.02, 0.125, -0.005, 0.085, 0.08, 0.035, 0.12, -0.04, 0.185, -0.09, 0.19, -0.16, 0.165, -0.22, 0.175, -0.31, 0.2, -0.36, 0.12, -0.41, 0.04, -0.435, -0.045, -0.44, -0.05, -0.35, -0.09, -0.305, -0.16, -0.27, -0.175, -0.21, -0.165, -0.12, -0.18, -0.06, -0.16, 0.01, -0.11, 0.055];
found('rama-houhai-duck', 'body enamel', {}, metal((u, v) => {
  if (abs(u) > 0.55 || abs(v) > 0.6) return;
  const bill = less(poly(u, v, [-0.11, -0.2, -0.05, -0.125, 0, -0.095, 0.12, -0.115, 0.125, -0.2, 0.105, -0.325, 0.05, -0.335, 0.02, -0.35, -0.05, -0.29]), min(disc(u + 0.035, v + 0.205, 0.016), disc(u - 0.058, v + 0.17, 0.016))) - 0.006;
  const sign = min(path(u, v, [-0.075, 0.305, -0.045, 0.375, 0, 0.392, 0.05, 0.36, 0.385, -0.245, 0.395, -0.31, 0.345, -0.362, 0.24, -0.366], 0.03), path(u, v, [-0.175, 0.165, -0.395, -0.24, -0.405, -0.31, -0.355, -0.362, -0.12, -0.366], 0.03), line(u, v, -0.177, 0.4, -0.125, 0.245, 0.027), disc(u + 0.1, v - 0.175, 0.026));
  const left = min(path(u, v, [-0.33, 0.385, -0.33, 0.21, -0.365, 0.208], 0.018), line(u, v, -0.4, 0.335, -0.42, 0.265, 0.018), line(u, v, -0.262, 0.325, -0.235, 0.255, 0.018));
  const right = min(line(u, v, 0.215, 0.305, 0.207, 0.235, 0.018), path(u, v, [0.283, 0.3, 0.283, 0.22, 0.3, 0.203, 0.35, 0.203, 0.35, 0.235], 0.018), line(u, v, 0.295, 0.378, 0.325, 0.355, 0.018), line(u, v, 0.385, 0.315, 0.41, 0.262, 0.018));
  sunk(min(less(poly(u, v, DUCK), min(bill, disc(u + 0.105, v + 0.09, 0.024), disc(u - 0.042, v + 0.037, 0.024))), sign, left, right) - 0.003, 1, 0.012);
}), { list: [['Red', { body: anod('#d02c40'), enamel: '#f0eeee' }, 'Anodised aluminium, enamel']] });

// --- Salvun: Indigo Continuity -----------------------------------------------
// Dark patinated copper with a mitsudomoe, three commas turning in a ring, lasered down to the bright metal.
found('salvun-indigo-continuity', 'body mark side', { side: 'body' }, metal((u, v) => {
  const b = v + 0.02;
  if (hypot(u, b) < 0.6) flat(min(edge(disc(u, b, 0.49, 0.52), 0.027), around(3, u * 1.02, b * 0.96, (x, y) => min(disc(x + 0.005, y - 0.23, 0.175), poly(x, y, [-0.02, 0.405, -0.14, 0.38, -0.25, 0.32, -0.34, 0.23, -0.39, 0.145, -0.41, 0.055, -0.33, 0.14, -0.24, 0.185, -0.17, 0.13, -0.1, 0.1, 0, 0.2])))), 1);
}, { sides: () => paint(above() + 0.07, 2) }), { list: [['Dark patina', { body: { c: ['#5d646b', '#77706f', '#69757c'], mix: 'marble', matte: true }, mark: coat('#e2a07c'), side: { c: ['#4a3836', '#6b4a42', '#53403f'], mix: 'marble', matte: true } }, 'Copper, antique patina, clear coat']] });

// --- HIBI: Indigo Impermanence -----------------------------------------------
// A polished brass Enter with a branching crack over the front of its top. At the right it widens into a pit with three holes and breaks out over the front edge.
const PIT = [0.4, -0.79, 0.4, -0.72, 0.65, -0.56, 0.8, -0.55, 1, -0.47, 1.39, -0.24, 1.37, -0.05, 1.47, -0.22, 1.66, -0.24, 1.88, -0.12, 1.93, 0.02, 1.97, -0.2, 1.87, -0.24, 1.78, -0.38, 1.56, -0.47, 1.54, -1, 1.4, -1, 1.34, -0.7, 1.1, -0.65, 0.85, -0.73, 0.66, -0.7];
found('hibi-indigo-impermanence', 'body crack hole', {}, longMetal((u, v) => {
  if (v > 0.25 || u < -1.2) return;
  sunk(min(path(u, v, [-1.09, 0.11, -0.62, -0.08, -0.43, -0.25, -0.32, -0.31, -0.23, -0.42, 0.03, -0.48, 0.12, -0.62, 0.42, -0.76], 0.026), path(u, v, [-0.62, -0.08, -0.56, 0.05, -0.5, 0.09], 0.026), path(u, v, [-0.47, -0.25, -0.56, -0.46, -0.54, -0.6, -0.72, -0.85], 0.028), poly(u, v, PIT)), 1, 0.07);
  sunk(min(disc(u - 1, v + 0.59, 0.085, 0.05), poly(u, v, [1.17, -0.52, 1.27, -0.44, 1.48, -0.64, 1.5, -1, 1.43, -1, 1.33, -0.68]), poly(u, v, [1.37, -0.37, 1.43, -0.3, 1.52, -0.44, 1.51, -0.5])), 2, 0.3);
}), { list: [['Raw brass', { body: shiny('#c29a42'), crack: shiny('#6e5b43'), hole: coat('#1d1814') }, 'Raw brass, mirror polished']] });

// --- Monokei: Indigo Red -----------------------------------------------------
// Two crosses and two dashes like stitches of thread, one cross red and the rest white, on blue.
found('monokei-indigo-red', 'body white red', {}, metal((u, v) => {
  const cross = (x, y) => min(line(x, y, -0.133, -0.143, 0.133, 0.143, 0.046), line(x, y, -0.133, 0.143, 0.133, -0.143, 0.046));
  sunk(cross(u + 0.323, v - 0.325), 2, 0.032);
  sunk(min(cross(u - 0.31, v + 0.345), line(u, v, 0.177, 0.325, 0.443, 0.325, 0.048), line(u, v, -0.456, -0.345, -0.19, -0.345, 0.048)), 1, 0.032);
}, { corner: 0.18 }), { list: [['Blue', { body: anod('#5a82a6'), white: '#f0ece4', red: '#a83236' }, 'Anodised aluminium, enamel']] });
