// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, dist, clamp, lerp, smax, smin, smooth, box, ring } from '../../render/sdf.js';
import { every } from '../parts.js';
import { metal, longMetal, sunk, arc, path, edge, less, spun, disc, line, poly, rect, anod, shiny, coat, glows } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, round, PI } = Math;

// HIBI's own mark, a flower of eight petals, which is cut into the back of its caps and filled like the picture on top.

const PETALS = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((a) => [cos((a * PI) / 180), sin((a * PI) / 180)]);
const hibiMark = (x, y, z) => {
  if (y < 0.5 || abs(x) > 0.25 || abs(z - 0.38) > 0.25) return;
  let d = hypot(x, z - 0.38) - 0.1;
  for (const [c, s] of PETALS) d = min(d, line(x, z - 0.38, c * 0.05, s * 0.05, c * 0.125, s * 0.125, 0.045));
  carve(max(d, -dist() - 0.035), 0.012, 1);
};
const HIBI = { sides: hibiMark };

// --- HIBI: Tiramisu Cat Chef ---------------------------------------------
// A round cat's face in one line, with ears, whiskers and a tall chef's hat, filled with pale grey enamel.
const CAT = [-0.3, -0.17, -0.32, -0.25, -0.29, -0.36, -0.205, -0.47, -0.1, -0.52, 0, -0.53, 0.115, -0.505, 0.23, -0.435, 0.3, -0.32, 0.31, -0.225, 0.29, -0.13, 0.255, -0.07];
found('hibi-tiramisu-cat-chef', 'body enamel', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.65) return;
  const hat = min(arc(u, v, -0.195, 0.312, 0.087, 0, 290, 0.027), arc(u, v, -0.05, 0.4, 0.09, -40, 235, 0.027), arc(u, v, 0.125, 0.327, 0.088, -105, 165, 0.027),
    path(u, v, [-0.16, 0.23, -0.13, 0.07], 0.026), path(u, v, [0.098, 0.24, 0.086, 0.07], 0.026), path(u, v, [-0.15, 0.03, -0.02, 0.07, 0.11, 0.055], 0.03),
    line(u, v, -0.08, 0.245, -0.07, 0.155, 0.024), line(u, v, 0.02, 0.252, 0.02, 0.162, 0.024));
  const face = min(path(u, v, CAT, 0.027), path(u, v, [-0.273, -0.11, -0.262, -0.03, -0.227, -0.005, -0.16, -0.07], 0.027), path(u, v, [0.071, -0.07, 0.15, -0.005, 0.175, -0.035, 0.182, -0.11], 0.027),
    line(u, v, -0.3, -0.255, -0.25, -0.255, 0.024), line(u, v, -0.28, -0.345, -0.245, -0.343, 0.024), line(u, v, 0.17, -0.262, 0.232, -0.26, 0.024), line(u, v, 0.16, -0.343, 0.218, -0.35, 0.024),
    disc(u + 0.175, v + 0.243, 0.038), disc(u - 0.091, v + 0.245, 0.038), path(u, v, [-0.107, -0.293, -0.075, -0.322, -0.038, -0.29, 0, -0.322, 0.03, -0.293], 0.024));
  sunk(min(hat, face) - 0.004, 1, 0.028);
}, HIBI), { list: [['Tiramisu', { body: shiny('#a89d76'), enamel: '#dcd7d4' }, 'Brass, enamel']] });

// --- HIBI: Tiramisu Enter ------------------------------------------------
// The name of the dessert in round, joined handwriting along the whole key, filled with the same pale grey.
const TIRA = [
  [-1.488, 0.1, -1.548, 0.17, -1.55, 0.245, -1.49, 0.3, -1.37, 0.305, -1.233, 0.27, -1.11, 0.265, -1.036, 0.33], [-1.296, 0.245, -1.315, -0.125, -1.356, -0.265, -1.452, -0.315, -1.55, -0.235],
  [-1.11, -0.015, -1.123, -0.234, -1.055, -0.33, -0.973, -0.289, -0.9, -0.12, -0.871, 0.05, -0.808, -0.007, -0.726, -0.005, -0.78, -0.166, -0.767, -0.3, -0.699, -0.335, -0.603, -0.289, -0.51, -0.11],
  [-0.301, -0.001, -0.411, -0.001, -0.507, -0.097, -0.542, -0.207, -0.493, -0.316, -0.411, -0.335, -0.329, -0.289, -0.272, -0.15], [-0.268, 0.012, -0.274, -0.207, -0.26, -0.316, -0.205, -0.336, -0.123, -0.275, -0.065, -0.12],
  [-0.049, 0.007, -0.068, -0.152, -0.068, -0.344], [-0.05, -0.2, 0.041, -0.07, 0.123, -0.029, 0.155, -0.07, 0.145, -0.338], [0.17, -0.2, 0.233, -0.07, 0.329, -0.001, 0.375, -0.056, 0.356, -0.207, 0.37, -0.316, 0.425, -0.336, 0.493, -0.275, 0.56, -0.1],
  [0.584, 0.007, 0.567, -0.234, 0.589, -0.316, 0.644, -0.336, 0.712, -0.275, 0.808, -0.07, 0.868, 0.05, 0.9, -0.09, 0.97, -0.2, 0.96, -0.29, 0.9, -0.335, 0.845, -0.32], [0.93, -0.335, 1.05, -0.25, 1.11, -0.09],
  [1.1, 0.018, 1.135, 0, 1.137, -0.207, 1.164, -0.308, 1.219, -0.33, 1.301, -0.262, 1.36, -0.1], [1.384, 0.007, 1.37, -0.207, 1.392, -0.308, 1.438, -0.333, 1.507, -0.275, 1.57, -0.11],
];
found('hibi-tiramisu-enter', 'body enamel', {}, longMetal((u, v) => {
  if (abs(v) > 0.55 || abs(u) > 1.75) return;
  let d = min(disc(u + 1.09, v - 0.122, 0.06), disc(u - 0.592, v - 0.13, 0.06));
  for (const p of TIRA) d = min(d, path(u, v, p, 0.052));
  sunk(d, 1, 0.028);
}, HIBI), { list: [['Tiramisu', { body: shiny('#a89d76'), enamel: '#dcd7d4' }, 'Brass, enamel']] });

// --- RAMA WORKS: Truffelschwein ------------------------------------------
// Three caps in polished pink-brown metal without any enamel. This one is a plump piggy bank from the side, drawn as one engraved line.
const PIG = [
  0.38, 0.09, 0.34, 0.18, 0.26, 0.275, 0.152, 0.346, 0.027, 0.377, -0.1, 0.355, -0.17, 0.423, -0.223, 0.448, -0.259, 0.412, -0.236, 0.355, -0.236, 0.257, -0.339, 0.11, -0.434, 0.105, -0.385, -0.14, -0.357, -0.163,
  -0.25, -0.323, -0.214, -0.472, -0.134, -0.47, -0.107, -0.386, 0.018, -0.405, 0.166, -0.39, 0.196, -0.475, 0.273, -0.47, 0.286, -0.305, 0.34, -0.198, 0.38, -0.073, 0.38, 0.09, 0.428, 0.2, 0.343, 0.341, 0.41, 0.4,
];
const PINK = { body: shiny('#b98d76'), cut: shiny('#7d5644') }, SUNK = { ...PINK, cut: shiny('#9c735f') }, PINKISH = 'Polished metal';
found('rama-truffelschwein-pig', 'body cut', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.65) return;
  sunk(min(path(u, v, PIG, 0.028), disc(u + 0.22, v - 0.105, 0.047)), 1, 0.05);
}), { list: [['Truffelschwein', PINK, PINKISH]] });

// The second one is a dollar sign, sunk into the top.
const DOLLAR = [
  -0.04, 0.46, 0.04, 0.46, 0.04, 0.38, 0.15, 0.36, 0.24, 0.29, 0.29, 0.22, 0.1, 0.18, 0.07, 0.24, 0.035, 0.25, 0.035, 0.09, 0.16, 0.06, 0.26, -0.02, 0.31, -0.14, 0.29, -0.25, 0.22, -0.33, 0.13, -0.38, 0.04, -0.39, 0.04, -0.49,
  -0.04, -0.49, -0.04, -0.39, -0.15, -0.36, -0.25, -0.29, -0.31, -0.16, -0.12, -0.13, -0.08, -0.22, -0.035, -0.26, -0.035, -0.06, -0.15, -0.02, -0.23, 0.04, -0.28, 0.14, -0.27, 0.26, -0.21, 0.34, -0.13, 0.38, -0.04, 0.39,
];
found('rama-truffelschwein-money', 'body cut', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.65) return;
  const bowls = min(max(disc(u + 0.02, v - 0.18, 0.08, 0.08), u + 0.035), max(disc(u - 0.03, v + 0.18, 0.1, 0.095), 0.035 - u));
  sunk(less(poly(u, v, DOLLAR), bowls), 1, 0.05);
}), { list: [['Truffelschwein', SUNK, PINKISH]] });

// The Enter says oink! in a slanted brush script, sunk like the dollar sign.
const OINK = [
  [-1.59, -0.26, -1.55, -0.12, -1.42, -0.04, -1.23, -0.01, -1.04, -0.04, -0.84, -0.15, -0.86, -0.22, -1.05, -0.14, -1.03, -0.23, -1.1, -0.36, -1.21, -0.45, -1.36, -0.48, -1.49, -0.45, -1.58, -0.36],
  [-0.84, -0.15, -0.79, -0.06, -0.68, -0.02, -0.61, -0.04, -0.63, -0.12, -0.72, -0.32, -0.71, -0.39, -0.66, -0.42, -0.47, -0.32, -0.45, -0.45, -0.77, -0.48, -0.88, -0.46, -0.9, -0.38, -0.86, -0.22],
  [-0.47, -0.32, -0.39, -0.06, -0.32, -0.02, -0.25, -0.05, -0.26, -0.23, -0.1, -0.06, -0.01, -0.02, 0.08, -0.06, 0.07, -0.15, 0.03, -0.29, 0.04, -0.38, 0.1, -0.4, 0.21, -0.33, 0.23, -0.45, 0.03, -0.48, -0.08, -0.46, -0.12, -0.36, -0.1, -0.23, -0.32, -0.48, -0.42, -0.47, -0.47, -0.43],
  [0.21, -0.33, 0.24, -0.12, 0.32, 0.15, 0.41, 0.33, 0.53, 0.42, 0.66, 0.44, 0.76, 0.41, 0.79, 0.33, 0.74, 0.19, 0.59, -0.06, 0.45, -0.23, 0.66, -0.08, 0.82, -0.02, 0.92, -0.04, 0.92, -0.12, 0.84, -0.22, 0.73, -0.33, 0.73, -0.39, 0.78, -0.41, 0.97, -0.26, 1.03, -0.38, 0.9, -0.45, 0.74, -0.48,
    0.59, -0.47, 0.53, -0.39, 0.57, -0.29, 0.71, -0.17, 0.64, -0.19, 0.37, -0.48, 0.27, -0.47, 0.22, -0.44],
  [1.44, 0.38, 1.51, 0.42, 1.6, 0.44, 1.64, 0.4, 1.6, 0.27, 1.27, -0.25, 1.2, -0.25, 1.19, -0.19, 1.3, 0.09],
];
const OHOLE = [-1.17, -0.15, -1.18, -0.26, -1.26, -0.37, -1.34, -0.41, -1.41, -0.38, -1.43, -0.29, -1.4, -0.18, -1.32, -0.12, -1.23, -0.1], KHOLE = [0.64, 0.31, 0.58, 0.3, 0.49, 0.19, 0.42, 0.01, 0.39, -0.12, 0.42, -0.12, 0.55, 0.08];
found('rama-truffelschwein-oink-enter', 'body cut', {}, longMetal((u, v) => {
  if (abs(v) > 0.6 || abs(u) > 1.8) return;
  let d = min(disc(u + 0.62, v - 0.122, 0.14, 0.078), disc(u - 1.19, v + 0.393, 0.137, 0.09));
  for (const p of OINK) d = min(d, poly(u, v, p));
  sunk(max(d, -poly(u, v, OHOLE), -poly(u, v, KHOLE)), 1, 0.05);
}), { list: [['Truffelschwein', SUNK, PINKISH]] });

// --- RAMA WORKS: Tuzi ----------------------------------------------------
// A white rabbit's face with tall ears. Its oval eyes and the small mouth are left in the metal.
const BUNNY = [
  -0.36, -0.07, -0.34, 0.12, -0.31, 0.28, -0.25, 0.4, -0.2, 0.45, -0.16, 0.47, -0.12, 0.44, -0.1, 0.36, -0.09, 0.19, 0, 0.2, 0.08, 0.19, 0.09, 0.28, 0.11, 0.38, 0.15, 0.45, 0.2, 0.48, 0.25, 0.45, 0.29, 0.34, 0.32, 0.2, 0.34, 0.03,
  0.35, -0.12, 0.34, -0.23, 0.3, -0.31, 0.23, -0.41, 0.13, -0.47, 0.02, -0.5, -0.1, -0.48, -0.21, -0.42, -0.29, -0.32, -0.34, -0.2,
];
const NOSE = [-0.02, -0.08, 0.02, -0.08, 0.03, -0.14, 0.05, -0.16, 0.11, -0.15, 0.11, -0.18, 0.08, -0.2, 0.04, -0.2, 0, -0.18, -0.04, -0.21, -0.08, -0.2, -0.11, -0.17, -0.05, -0.16, -0.02, -0.13];
found('rama-tuzi-bunny', 'body white', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.65) return;
  sunk(max(poly(u, v, BUNNY), -disc(abs(u + 0.005) - 0.225, v + 0.11, 0.056, 0.07), 0.02 - poly(u, v, NOSE)), 1);
}), { list: [['Tuzi', { body: anod('#aaa5de'), white: '#eeeeec' }, 'Anodised aluminium, enamel']] });

// A full moon behind a curling cloud, white, with the lines between them left in the metal.
const RISING = [0.4, 0.19, 0.29, 0.18, 0.21, 0.17, 0.13, 0.12, 0.09, 0.05, 0.08, 0.01, 0.01, 0, -0.06, -0.03, -0.12, -0.07, -0.15, -0.12, -0.28, -0.12, -0.5, -0.12, -0.5, 0.6, 0.4, 0.6];
const CLOUD = [
  -0.44, -0.31, -0.4, -0.25, -0.33, -0.19, -0.24, -0.16, -0.13, -0.17, -0.1, -0.13, -0.08, -0.07, -0.03, -0.04, 0.09, -0.03, 0.11, 0.03, 0.14, 0.1, 0.21, 0.14, 0.28, 0.15, 0.37, 0.11, 0.43, 0.02, 0.44, -0.07, 0.4, -0.17, 0.33, -0.24, 0.33, -0.3, 0.29, -0.37, 0.23, -0.41,
  0.17, -0.42, 0.12, -0.4, 0.06, -0.44, 0, -0.45, -0.08, -0.43, -0.14, -0.37, -0.18, -0.32, -0.26, -0.3, -0.36, -0.3, -0.43, -0.32,
];
found('rama-tuzi-moon', 'body white', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.65) return;
  const curls = min(path(u, v, [-0.12, -0.14, -0.11, -0.22, -0.07, -0.275, -0.01, -0.29, 0.05, -0.27, 0.077, -0.225, 0.065, -0.185, 0.04, -0.17], 0.019), path(u, v, [0.09, -0.02, 0.13, -0.09, 0.19, -0.13, 0.25, -0.13, 0.295, -0.08, 0.29, -0.035, 0.26, -0.01, 0.22, -0.03], 0.019));
  sunk(min(max(disc(u + 0.018, v - 0.102, 0.327), poly(u, v, RISING)), less(poly(u, v, CLOUD), curls)), 1);
}), { list: [['Tuzi', { body: anod('#9a5aab'), white: '#eeeeec' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Umbra ---------------------------------------------------
// A tall ring like RAMA's O, in cyan that shines on the dark metal: the edge of the sun round the shadow in an eclipse.
found('rama-umbra', 'body ring', {}, metal((u, v) => {
  sunk(less(disc(u, v + 0.005, 0.28, 0.51), disc(u, v + 0.005, 0.152, 0.257)), 1);
}), { list: [['Dark grey', { body: anod('#39424e'), ring: glows('#12cbe2') }, 'Anodised metal, enamel']] });

// --- HIBI: Universe ------------------------------------------------------
// A planet with a tilted ring in thick dark lines. The ring passes in front of it at the lower right, and in its middle is a small, whirling core.
found('hibi-universe', 'body enamel', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.65) return;
  const [a, b] = spun(u, v, 46, -0.007, -0.02), r = hypot(u + 0.008, v + 0.024);
  const ring = max(edge(disc(a, b, 0.555, 0.205), 0.042), min(b, 0.33 - r)), core = hypot(u + 0.018, v - 0.005);
  sunk(min(abs(r - 0.338) - 0.037, ring, abs(core - 0.156) - 0.034, max(path(u, v, [0.05, 0.14, 0.025, 0.04, -0.045, -0.025, -0.14, -0.04], 0.03), core - 0.16)), 1, 0.02);
}, HIBI), { list: [['Gold', { body: shiny('#ccb97f'), enamel: '#1a2b30' }, 'Brass with a gold PVD coat, enamel']] });

// --- RAMA WORKS: Ursa ----------------------------------------------------
// The set's bear as a lake monster: head, neck and one hump over two lines of waves, all in green on brown.
const TESSIE = [-0.351, -0.103, -0.479, 0.149, -0.575, 0.369, -0.685, 0.473, -0.77, 0.505, -0.849, 0.514, -0.937, 0.484, -0.973, 0.396, -1.019, 0.347, -1.101, 0.325, -1.11, 0.281, -1.055, 0.204, -0.986, 0.177, -0.877, 0.188, -0.781, 0.122, -0.712, -0.015, -0.69, -0.152, -0.693, -0.275];
const HUMP = [-0.077, -0.24, 0.082, -0.056, 0.301, 0.081, 0.42, 0.125, 0.534, 0.141, 0.63, 0.133, 0.699, 0.108, 0.822, -0.001, 0.87, -0.09, 0.918, -0.207];
found('rama-ursa', 'body line', {}, longMetal((u, v) => {
  if (abs(v) > 0.7 || abs(u) > 1.3) return;
  const k = (2 * PI) / 0.734, t = (u - 0.405) * k, wave = 0.083 * cos(t), slope = hypot(1, 0.083 * k * sin(t));
  const lake = max(min(abs(v + 0.215 - wave), abs(v + 0.47 - wave)) / slope - 0.046, abs(u - 0.04) - 1.12);
  sunk(min(lake, path(u, v, TESSIE, 0.046), path(u, v, HUMP, 0.046), disc(u + 0.849, v - 0.344, 0.05)), 1, 0.014);
}), { list: [['Tessie', { body: anod('#776d67'), line: '#7bab7a' }, 'Aluminium, enamel']] });

// --- HIBI: Trackday ------------------------------------------------------
// Two cars seen from behind, as if the front of the key had been cut straight through them. Both are measured from the maker's drawings.
// The ends they share: the flat cut in front, which leans back, and the steeper back.
const carEnds = (d, y, z, k) => smax(smax(smax(d, (0.39 * z - 1 - y) * 0.93, 0.035), y - 1 + 0.1 * z, k), -z, 0.03);

// The Red Head is a Testarossa: wide flat shoulders, ribs over the air intakes on both sides, and a sunken engine deck behind the roof.
found('hibi-trackday-red-head', 'body rib', {}, (x, y, z) => {
  const ax = abs(x), roof = 1.165 - (y < -0.2 ? 0.52 : 0.29) * (y + 0.2) ** 2, low = smax((ax - 1 + 0.12 * z * z) * 0.98, (z - 0.707 - 0.159 * y) * 0.98, 0.07);
  const high = smax((ax - 0.8 + 0.373 * (z - 0.58)) * 0.935, (z - roof) * 0.92, 0.07);
  begin();
  add(carEnds(smin(low, high, 0.05), y, z, 0.12), 0);
  carve(max(ax - 0.55 - 0.05 * smooth(0.24, 0.5, y), 0.24 - y, y - 0.86, 0.87 - 0.05 * y - z), 0.02, 0);
  if (ax > 0.8 && z > 0.2 && z < 0.72) {
    const t = clamp((y + 0.55) / 1.25), top = lerp(0.54, 0.64, t), i = clamp(round(((top - z) / (top - 0.27)) * 2), 0, 2);
    carve(max(abs(z - top + ((top - 0.27) * i) / 2) - 0.028, abs(y - 0.07) - 0.62, -dist() - 0.045), 0.01, 1);
  }
  return dist() * 0.92;
}, { list: [['Red', { body: anod('#c9242f'), rib: anod('#7c0f1a') }, 'Anodised aluminium']] });

// The Whale Tail is an old 911: a rounded roof that slopes down to a big flat spoiler with black slats, and soft wings on both sides.
found('hibi-trackday-whale-tail', 'body slats', {}, (x, y, z) => {
  const ax = abs(x), roof = 1.135 - (y < -0.22 ? 0.45 : 0.36) * (y + 0.22) ** 2, wing = 0.62 - 0.161 * y - 0.127 * y * y, lean = lerp(0.4, 0.72, smooth(-0.6, 0.5, y));
  let low = smax((ax - 1 + 0.29 * z) * 0.96, (z - wing) * 0.94, 0.06);
  low = smax(low, 0.062 - hypot(ax - 0.745, z - wing - 0.03), 0.04);
  const high = smax((ax - 0.7 + (z > 0.67 ? lean : 0.35) * (z - 0.67)) * 0.8, (z - roof) * 0.9, 0.08);
  begin();
  add(carEnds(smin(low, high, 0.04), y, z, 0.05), 0);
  if (y > 0.2 && z > 0.6) {
    melt(smax(box(x, y - 0.76, z - 0.86, 0.565, 0.28, 0.115, 0.05), (0.86 - z + (y - 0.76) * 0.45) * 0.9 - 0.06, 0.03), 0.07, 0);
    const field = rect(x, y - 0.765, 0.505, 0.215, 0.05);
    carve(max(field, 0.92 - z), 0.01, 1);
    if (field < 0.05) add(max(abs(every(y - 0.765, 4, 0.098)) - 0.022, ax - 0.47, abs(z - 0.93) - 0.036), 0);
  }
  return dist() * 0.92;
}, { list: [['Silver', { body: anod('#cdd4d9'), slats: '#232528' }, 'Anodised aluminium, enamel']] });

// --- THOK: Tiramisu Slice ------------------------------------------------
// The dessert itself: three white layers with thin brown ones between them, and five ladyfingers under cocoa on top.
const layer = (x, v, z, lo, hi, a, b, r, k) => { const w = lerp(a, b, clamp((z - lo) / (hi - lo))); return smax(rect(x, v, w, w, r) * 0.95, max(lo - z, z - hi), k); };
found('thok-tiramisu-slice', 'body band cocoa', {}, (x, y, z) => {
  const v = y - 0.05 * clamp(z), f = v / 0.304 - clamp(round(v / 0.304), -2, 2), bump = max(0, 1 - 4 * f * f);
  begin();
  add(layer(x, v, z, 0, 0.19, 1, 0.985, 0.13, 0.05), 0);
  add(layer(x, v, z, 0.16, 0.275, 0.975, 0.975, 0.15, 0.02), 1);
  add(layer(x, v, z, 0.26, 0.6, 0.95, 0.85, 0.16, 0.03), 0);
  add(layer(x, v, z, 0.57, 0.69, 0.885, 0.885, 0.17, 0.02), 1);
  add(layer(x, v, z, 0.67, 0.94, 0.86, 0.775, 0.19, 0.03), 0);
  const top = 1.045 - 0.06 * (1 - min(1, abs(x) / 0.76) ** 2) + 0.045 * bump;
  if (z > 0.7) add(smax(rect(x, v, 0.735 + 0.03 * bump, 0.77, 0.2) * 0.95, max((z - top) * 0.85, top - 0.13 - z), 0.03), 2);
  return dist() * 0.95;
}, { list: [['Tiramisu', { body: coat('#ece7e3'), band: coat('#63301f'), cocoa: { c: '#7d4030', flake: '#dcb3a2', density: 0.07, matte: true } }, 'Aluminium']] });
