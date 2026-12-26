// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, carve, dist, clamp, smax, ball, egg, ring } from '../../render/sdf.js';
import { metal, longMetal, sunk, flat, above, KAT, arc, path, soft, edge, less, spun, word, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, cos, atan2, PI } = Math;

// --- RAMA WORKS: Inukuma --------------------------------------------------
// The set's seal: its name in four brushed katakana, two over two, in a square frame with round corners.

found('rama-inukuma', 'body beige', {}, metal((u, v) => {
  const d = rect(u, v, 0.47, 0.5);
  if (d > 0.05) return;
  sunk(min(
    edge(rect(u + 0.004, v + 0.008, 0.412, 0.434, 0.09), 0.029),
    path(u, v, [-0.32, 0.155, -0.18, 0.255, -0.045, 0.31], 0.029), line(u, v, -0.17, 0.23, -0.2, 0.05, 0.027),
    path(u, v, [0.08, 0.265, 0.2, 0.31, 0.29, 0.31, 0.17, 0.175, 0.065, 0.045], 0.024), path(u, v, [0.1, 0.198, 0.2, 0.175, 0.28, 0.115], 0.027),
    line(u, v, -0.165, -0.065, -0.29, -0.26, 0.03), path(u, v, [-0.18, -0.118, -0.075, -0.12, -0.185, -0.335], 0.028),
    path(u, v, [0.045, -0.165, 0.19, -0.122, 0.31, -0.122, 0.165, -0.265], 0.027), line(u, v, 0.135, -0.25, 0.21, -0.31, 0.031),
  ), 1);
}), { list: [['Navy and beige', { body: anod('#262e42'), beige: '#e0b57f' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Ishtar ---------------------------------------------------
// The planet Venus, cut into gold: a round pocket in which the lit side stands up, with bands of cloud across it, and the night side on the right is empty.
const VENUS = [-0.371, 0.174, -0.327, 0.257, -0.238, 0.348, -0.134, 0.401, 0, 0.421, 0.134, 0.397, 0.2, 0.364, 0.241, 0.288, 0.267, 0.212, 0.275, 0.114, 0.255, 0.008, 0.2, -0.144, 0.156, -0.227, 0.089, -0.311, -0.007, -0.364, -0.104, -0.404, -0.193, -0.371, -0.29, -0.295, -0.364, -0.204, -0.398, -0.114, -0.413, 0, -0.401, 0.091];
const BANDS = [[0.094, 0.315, 0.312, 0.232], [-0.094, 0.262, 0.312, 0.106], [-0.227, 0.203, 0.138, 0.05], [0.024, 0.151, 0.059, 0.135], [-0.446, 0.174, -0.29, 0.098], [-0.189, 0.059, -0.098, 0.021], [-0.01, -0.017, 0.04, -0.036],
  [-0.475, 0.071, -0.371, 0.05], [-0.416, 0.038, 0.056, -0.159], [-0.261, -0.086, -0.238, -0.101], [-0.475, -0.068, -0.148, -0.189], [0.134, -0.073, 0.282, -0.132], [-0.416, -0.204, -0.208, -0.295], [-0.097, -0.286, 0.104, -0.368], [0.082, -0.261, 0.163, -0.292]];
found('rama-ishtar', 'body cut', { cut: 'body' }, metal((u, v) => {
  const o = disc(u, v, 0.45, 0.465);
  if (o > 0.05) return;
  let d = -poly(u, v, VENUS);
  for (const b of BANDS) d = min(d, line(u, v, ...b, 0.027));
  sunk(max(o, d), 1, 0.055);
}), { list: [['Gold', { body: shiny('#cfbb88'), cut: shiny('#a98d55') }, 'Gold-toned brass']] });

// --- HIBI: Jamon Bacon ----------------------------------------------------
// A strip of bacon lying aslant: four wavy lines between two straight ends.
found('hibi-jamon-bacon', 'body white', {}, metal((u, v) => {
  const a = u * 0.688 + v * 0.725 + 0.01, b = v * 0.688 - u * 0.725, w = 0.027 * cos(((a + 0.045) * 2 * PI) / 0.272);
  if (abs(a) > 0.55 || abs(b) > 0.36) return;
  let d = rect(abs(a) - 0.425, b + 0.012, 0.031, 0.228, 0.025);
  for (const m of [0.19, 0.062, -0.082, -0.215]) d = min(d, max((abs(b - m - w) - 0.036) * 0.85, abs(a) - 0.43));
  sunk(d, 1);
}), { list: [['Bacon', { body: anod('#a92323'), white: '#e6e3df' }, 'Anodised aluminium, enamel']] });

// --- HIBI: Jamon Egg ------------------------------------------------------
// A fried egg: the white cap is the white, with a round yolk that has a curved shine and a dot at its upper left.
found('hibi-jamon-egg', 'body yolk', {}, metal((u, v) => {
  const d = disc(u, v + 0.02, 0.362, 0.378);
  if (d > 0.05) return;
  sunk(less(d, min(arc(u, v, 0, -0.02, 0.305, 113, 159, 0.025), disc(u + 0.05, v - 0.29, 0.03))), 1, 0.03);
}), { list: [['White', { body: coat('#e9e8e4'), yolk: '#e3a91f' }, 'Aluminium with a white e-coat, enamel']] });

// --- RAMA WORKS: Kouhai ---------------------------------------------------
// The set's emblem cut into brass: a round disc with a ragged ring of flames round it, and small flames that have come loose.
const FLAMES = [0, 0.375, 0.1, 0.365, 0.19, 0.31, 0.285, 0.2, 0.41, 0.245, 0.42, 0.21, 0.375, 0.09, 0.375, 0, 0.35, -0.06, 0.3, -0.12, 0.32, -0.18, 0.295, -0.25, 0.325, -0.3, 0.3, -0.33, 0.2, -0.33, 0.17, -0.38, 0.09, -0.41, 0, -0.4, -0.08, -0.36, -0.15, -0.33, -0.2, -0.32, -0.24, -0.36, -0.28, -0.34, -0.325, -0.22, -0.35, -0.065, -0.415, -0.07, -0.445, 0.05, -0.44, 0.15, -0.4, 0.22, -0.33, 0.27, -0.25, 0.285, -0.17, 0.3, -0.09, 0.345];
found('rama-kouhai', 'body cut', { cut: 'body' }, metal((u, v) => {
  if (hypot(u, v - 0.02) > 0.6) return;
  const isles = min(disc(u, v, 0.283, 0.295), soft(u, v, [-0.27, 0.205, -0.36, 0.06, -0.4, 0.1, -0.39, 0.16, -0.34, 0.205], 0.008), soft(u, v, [0.28, 0.17, 0.365, 0.17, 0.33, 0.1, 0.3, 0.1], 0.01));
  sunk(min(
    less(poly(u, v, FLAMES), isles),
    soft(u, v, [-0.21, 0.355, -0.2, 0.42, -0.155, 0.455, -0.1, 0.445, -0.05, 0.465, 0, 0.44, 0.01, 0.425, -0.04, 0.425, -0.1, 0.405, -0.15, 0.38], 0.008), path(u, v, [0.05, 0.425, 0.075, 0.45, 0.105, 0.425], 0.018),
    soft(u, v, [0.41, 0.09, 0.44, 0.09, 0.45, 0.06, 0.425, 0.035, 0.41, 0.05], 0.008), soft(u, v, [0.42, -0.025, 0.43, -0.08, 0.425, -0.13, 0.39, -0.145, 0.35, -0.13, 0.39, -0.07], 0.008),
    soft(u, v, [-0.375, -0.18, -0.4, -0.22, -0.38, -0.3, -0.365, -0.36, -0.32, -0.405, -0.28, -0.4, -0.33, -0.32, -0.35, -0.25], 0.008), line(u, v, -0.165, -0.385, -0.1, -0.405, 0.024),
  ), 1, 0.05);
}), { list: [['Brass', { body: shiny('#b98d74'), cut: shiny('#8f6650') }, 'Brass']] });

// --- Salvun: Lavender -----------------------------------------------------
// A sprig of lavender in black enamel: buds in pairs up a stem that is only hinted at, with a long leaf on either side. The coat goes from light in front to darker lavender behind and at the foot.
const BUDS = [[-0.03, 0.65, -0.05, 0.56], [-0.175, 0.29, -0.13, 0.225], [0.04, 0.27, 0, 0.175], [-0.17, 0.105, -0.115, 0.05], [0.07, 0.09, 0.02, 0.01], [-0.12, -0.235, -0.05, -0.32], [0.12, -0.145, 0.075, -0.265]];
found('salvun-lavender', 'body ink top', { top: 'body' }, metal((u, v) => {
  flat(rect(u, v, 0.66, 0.81), 2);
  if (abs(u) > 0.5) return;
  let d = min(path(u, v, [-0.115, 0.475, -0.065, 0.4, -0.012, 0.455], 0.018), line(u, v, -0.063, 0.4, -0.06, 0.315, 0.02), soft(u, v, [-0.165, -0.045, -0.07, -0.085, -0.025, -0.1, 0.035, -0.085, 0, -0.13, -0.025, -0.185, -0.055, -0.12], 0.01),
    soft(u, v, [-0.31, -0.49, -0.2, -0.48, -0.09, -0.49, 0.02, -0.545, 0.08, -0.6, 0, -0.57, -0.1, -0.545, -0.2, -0.54], 0.012), soft(u, v, [0.365, -0.15, 0.38, -0.24, 0.35, -0.34, 0.28, -0.42, 0.22, -0.5, 0.235, -0.42, 0.29, -0.34, 0.34, -0.25], 0.012),
    soft(u, v, [0.02, -0.42, 0.09, -0.41, 0.12, -0.36, 0.135, -0.37, 0.145, -0.47, 0.2, -0.6, 0.27, -0.72, 0.24, -0.72, 0.15, -0.58, 0.09, -0.45], 0.014));
  for (const [a, b, c, e] of BUDS) { const [p, q] = spun(u - (a + c) / 2, v - (b + e) / 2, (-atan2(a - c, b - e) * 180) / PI); d = min(d, disc(p, q, 0.042, 0.085)); }
  sunk(d, 1, 0.03);
}), { list: [['Lavender', { body: { c: ['#ab9dd2', '#bcb0de', '#cdc3e8', '#d6cdec'], mix: 'fade', axis: 'z', matte: true }, top: { c: ['#ddd6f0', '#d2c9ea', '#b9add9', '#9b8dc2'], mix: 'fade', axis: 'y', matte: true }, ink: '#25232b' }, 'Aluminium with a two-tone cerakote, enamel']] });

// --- RAMA WORKS: Lavender Enter --------------------------------------------
// The word Lavender cut across an Enter key in a flowing hand, with a swash under its first letter and a few petals at both ends.
const SCRIPT = [
  [-1.118, -0.009, -0.994, 0.033, -0.876, 0.089, -0.758, 0.173, -0.667, 0.31, -0.628, 0.424, -0.641, 0.469, -0.68, 0.474, -0.745, 0.408, -0.804, 0.279, -0.837, 0.143], [-0.883, -0.012, -0.948, -0.131, -1.04, -0.237, -1.138, -0.28, -1.21, -0.271, -1.249, -0.207, -1.223, -0.139, -1.17, -0.116, -1.105, -0.139, -1.033, -0.199],
  [-0.994, -0.265, -0.889, -0.374, -0.758, -0.447, -0.601, -0.485, -0.444, -0.477, -0.301, -0.435, -0.189, -0.397], [-0.621, -0.012, -0.693, -0.002, -0.771, -0.063, -0.83, -0.176, -0.83, -0.245, -0.784, -0.252, -0.706, -0.176, -0.614, -0.025],
  [-0.569, -0.002, -0.621, -0.146, -0.647, -0.23, -0.608, -0.252, -0.536, -0.184, -0.44, -0.002, -0.471, -0.146, -0.477, -0.237, -0.431, -0.245, -0.359, -0.146, -0.327, -0.025, -0.294, 0.003, -0.281, -0.055, -0.287, -0.108, -0.222, -0.075, -0.18, -0.04, -0.098, 0.004, -0.033, -0.009, -0.041, -0.062, -0.114, -0.115, -0.18, -0.131],
  [-0.18, -0.053, -0.221, -0.176, -0.212, -0.237, -0.155, -0.248, -0.065, -0.205, 0.016, -0.119, 0.079, -0.015, 0.057, -0.138, 0, -0.262], [0.033, -0.214, 0.131, -0.072, 0.213, -0.005, 0.27, -0.009, 0.245, -0.129, 0.204, -0.224, 0.245, -0.237, 0.343, -0.138, 0.425, -0.005, 0.507, -0.015],
  [0.352, -0.119, 0.327, -0.224, 0.368, -0.252, 0.45, -0.176, 0.515, -0.043], [0.752, 0.408, 0.638, 0.156, 0.556, -0.072, 0.527, -0.205, 0.556, -0.237, 0.621, -0.195, 0.703, -0.043, 0.785, 0.006, 0.842, -0.009, 0.826, -0.072, 0.769, -0.115, 0.695, -0.131],
  [0.695, -0.053, 0.654, -0.176, 0.662, -0.237, 0.72, -0.248, 0.809, -0.205, 0.916, -0.043, 0.916, -0.005, 1.079, -0.002, 1.03, -0.138, 1.006, -0.224, 1.03, -0.237, 1.082, -0.176], [0.989, -0.034, 0.94, -0.176, 0.929, -0.256],
];
const PETALS = [[-1.275, 0.408, -1.242, 0.413, -1.206, 0.348, -1.203, 0.279, -1.242, 0.294, -1.288, 0.355], [-1.327, 0.249, -1.295, 0.249, -1.203, 0.196, -1.21, 0.165, -1.295, 0.17, -1.334, 0.203],
  [1.12, 0.165, 1.128, 0.26, 1.169, 0.317, 1.21, 0.279, 1.177, 0.194], [1.243, 0.289, 1.259, 0.365, 1.308, 0.399, 1.341, 0.365, 1.295, 0.308], [1.202, 0.165, 1.235, 0.222, 1.284, 0.249, 1.329, 0.203, 1.275, 0.194]];
found('rama-lavender-enter', 'body cut', { cut: 'body' }, longMetal((u, v) => {
  if (abs(u) > 1.45 || v > 0.6 || v < -0.6) return;
  let d = 1e9;
  for (const p of SCRIPT) d = min(d, path(u, v, p, 0.025));
  for (const p of PETALS) d = min(d, poly(u, v, p));
  sunk(d, 1, 0.04);
}), { list: [['Lavender', { body: anod('#b3a3d4'), cut: anod('#7e6cab') }, 'Anodised aluminium']] });

// --- RAMA WORKS: Lazurite -------------------------------------------------
// The corner of a page border from the Renaissance: two lines round a corner, a framed block in the other one, and leaves, scrolls and dots between them, all sunk into gold.
const LEAVES = [
  [-0.3, 0.45, -0.285, 0.47, -0.2, 0.44, -0.12, 0.41, -0.07, 0.35, -0.07, 0.25, -0.09, 0.21, -0.18, 0.21, -0.24, 0.25, -0.275, 0.32], [0.05, 0.43, 0.04, 0.38, 0.055, 0.33, 0.02, 0.27, 0.03, 0.23, 0.08, 0.24, 0.14, 0.28, 0.18, 0.36, 0.165, 0.43, 0.11, 0.465],
  [0.07, 0.17, 0.1, 0.19, 0.19, 0.175, 0.24, 0.23, 0.3, 0.32, 0.36, 0.37, 0.43, 0.39, 0.49, 0.36, 0.515, 0.29, 0.5, 0.22, 0.44, 0.17, 0.38, 0.175, 0.36, 0.22, 0.385, 0.28, 0.37, 0.315, 0.33, 0.315, 0.31, 0.26, 0.3, 0.18, 0.25, 0.12, 0.19, 0.095, 0.13, 0.11, 0.08, 0.14],
  [-0.3, 0, -0.29, 0.07, -0.24, 0.09, -0.19, 0.07, -0.13, 0.11, -0.09, 0.08, -0.11, 0.02, -0.17, -0.04, -0.23, -0.06, -0.28, -0.04],
  [-0.02, 0.06, -0.05, 0.03, -0.045, -0.06, -0.08, -0.13, -0.17, -0.2, -0.22, -0.27, -0.225, -0.33, -0.19, -0.39, -0.12, -0.42, -0.05, -0.4, -0.02, -0.34, -0.04, -0.27, -0.09, -0.25, -0.14, -0.28, -0.17, -0.26, -0.16, -0.22, -0.08, -0.21, 0, -0.17, 0.035, -0.1, 0.03, -0.02, 0.005, 0.04],
];
found('rama-lazurite', 'body cut', { cut: 'body' }, metal((u, v) => {
  sunk(min(abs(max(-0.485 - u, v - 0.655)) - 0.027, abs(max(-0.38 - u, v - 0.538)) - 0.027, abs(max(0.195 - u, v + 0.085)) - 0.027), 1);
  sunk(max(0.29 - u, v + 0.19), 0, 0.05);
  if (u < -0.35 || u > 0.55 || v < -0.45 || v > 0.5) return;
  let d = min(disc(u - 0.415, v - 0.045, 0.052), disc(u - 0.09, v + 0.312, 0.052));
  for (const p of LEAVES) d = min(d, poly(u, v, p));
  sunk(d, 1);
}), { list: [['Gold', { body: shiny('#d4be82'), cut: shiny('#a98a49') }, 'Brass with a polished gold PVD coat']] });

// --- Salvun: Lunar Footprint ----------------------------------------------
// The print of an astronaut's boot, pressed aslant into the top: a deep sole with eight bars across it.
const SOLE = [-0.22, 0.57, -0.1, 0.56, 0, 0.49, 0.1, 0.36, 0.2, 0.2, 0.35, 0, 0.43, -0.12, 0.46, -0.25, 0.4, -0.4, 0.32, -0.53, 0.24, -0.6, 0.08, -0.64, -0.05, -0.61, -0.13, -0.52, -0.2, -0.38, -0.26, -0.2, -0.34, 0, -0.43, 0.15, -0.46, 0.28, -0.42, 0.39, -0.32, 0.5];
const TREAD = [[-0.39, 0.25, -0.09, 0.38], [-0.385, 0.14, -0.03, 0.31], [-0.35, 0.05, 0.03, 0.22], [-0.28, -0.04, 0.1, 0.13], [-0.21, -0.145, 0.16, 0.035], [-0.125, -0.255, 0.21, -0.07], [-0.06, -0.365, 0.26, -0.175], [0, -0.49, 0.3, -0.3]];
found('salvun-lunar-footprint', 'body cut', { cut: 'body' }, metal((u, v) => {
  const s = poly(u, v, SOLE);
  if (s > 0.05) return;
  sunk(s, 0, 0.06);
  let d = 1e9;
  for (const b of TREAD) d = min(d, line(u, v, ...b, 0.03));
  sunk(d, 1, 0.12);
}), { list: [
  ['Moon Dust', { body: { c: '#56515a', matte: true, flake: '#77717d', density: 0.06 }, cut: coat('#34313a') }, 'Aluminium with a cerakote called Moon Dust'],
  ['Brass', { body: anod('#c69a70'), cut: anod('#80593a') }, 'Brass, bead-blasted, clear coat'],
] });

// --- Salvun: Maestro Bach Insignia ----------------------------------------
// The seal of Johann Sebastian Bach: his initials and their mirror image woven into each other, with leaves all round, under a crown.
const WOVEN = [[0.251, 0.113, 0.182, 0.087, 0.125, -0.02, 0.048, -0.162, 0, -0.244, 0.048, -0.315, 0.125, -0.377, 0.22, -0.41, 0.287, -0.4, 0.364, -0.339], [0.146, 0.122, 0.077, 0.081, 0, 0.013, 0.096, -0.114, 0.192, -0.215, 0.297, -0.256], [0.199, -0.026, 0.174, -0.138, 0.125, -0.256, 0.057, -0.374, 0, -0.457, 0.062, -0.522]];
const LOOPS = [[0.199, -0.026, 0.287, -0.088, 0.333, -0.162, 0.326, -0.25, 0.285, -0.304, 0.244, -0.325, 0.201, -0.321], [0.146, 0.122, 0, 0.163, 0.077, 0.199, 0.172, 0.214, 0.239, 0.181, 0.278, 0.122, 0.273, 0.069], [0.251, 0.113, 0.353, 0.104, 0.393, 0.033, 0.376, -0.038, 0.335, -0.069],
  [0.266, -0.315, 0.281, -0.398, 0.266, -0.481, 0.218, -0.564, 0.142, -0.599, 0.065, -0.593, 0, -0.546]];
const SPRIGS = [[0.024, 0.175, 0.029, 0.228, 0.077, 0.278, 0.062, 0.205], [0.177, 0.199, 0.216, 0.246, 0.287, 0.254, 0.254, 0.205], [0.35, 0.11, 0.444, 0.116, 0.422, 0.075, 0.378, 0.065], [0.482, -0.026, 0.431, -0.055, 0.402, -0.088, 0.35, -0.088, 0.393, -0.12, 0.407, -0.162, 0.383, -0.221, 0.331, -0.259, 0.393, -0.242, 0.429, -0.185, 0.443, -0.114],
  [0.354, -0.274, 0.383, -0.292, 0.458, -0.315, 0.422, -0.351, 0.369, -0.345], [0.285, -0.475, 0.307, -0.445, 0.369, -0.431, 0.35, -0.469, 0.311, -0.488], [0.206, -0.575, 0.235, -0.552, 0.295, -0.601, 0.225, -0.608], [0.046, -0.601, 0.081, -0.605, 0.107, -0.634, 0.11, -0.688, 0.062, -0.658]];
found('salvun-maestro-bach-insignia', 'body brass', {}, metal((u, v) => {
  const x = abs(u - 0.02);
  if (x > 0.52 || v > 0.72 || v < -0.72) return;
  let d;
  if (v > 0.29) {
    d = less(poly(x, v, [0, 0.345, 0.225, 0.298, 0.285, 0.44, 0.2, 0.462, 0, 0.45]), less(poly(x, v, [0, 0.365, 0.2, 0.335, 0.235, 0.415, 0, 0.425]), min(disc(x, v - 0.394, 0.05, 0.02), disc(x - 0.13, v - 0.38, 0.036, 0.02))));
    d = min(d, disc(x, v - 0.555, 0.034, 0.042), line(x, v, 0, 0.55, 0, 0.45, 0.014), path(x, v, [0.04, 0.505, 0.075, 0.55, 0.05, 0.6, 0.04, 0.64, 0, 0.668], 0.016), disc(x - 0.17, v - 0.525, 0.038, 0.044), line(x, v, 0.17, 0.52, 0.16, 0.45, 0.014), line(x, v, 0.26, 0.44, 0.3, 0.505, 0.022), path(x, v, [0.27, 0.55, 0.31, 0.56, 0.345, 0.54], 0.018));
  } else {
    d = min(disc(x - 0.235, v - 0.046, 0.04, 0.043), disc(x - 0.327, v + 0.028, 0.04, 0.046), edge(disc(x - 0.112, v + 0.504, 0.055, 0.03), 0.013), edge(disc(x - 0.209, v + 0.298, 0.038, 0.025), 0.012));
    for (const p of WOVEN) d = min(d, path(x, v, p, 0.021));
    for (const p of LOOPS) d = min(d, path(x, v, p, 0.014));
    for (const p of SPRIGS) d = min(d, poly(x, v, p) - 0.004);
  }
  flat(d, 1);
}), { list: [['Black', { body: coat('#2c2d31'), brass: anod('#dcbd74') }, 'Brass with a black cerakote, laser etched']] });

// --- RAMA WORKS: Maestro Enter --------------------------------------------
// A bar of gold with five staff lines, which run into the outline of a large M in the middle; a small note hangs in its notch.
const EM = [0.294, 0.506, 0.196, 0.506, 0, -0.262, -0.196, 0.506, -0.294, 0.506, -0.294, -0.608, -0.208, -0.608, -0.208, 0.29, 0, -0.4, 0.208, 0.29, 0.208, -0.608, 0.294, -0.608];
found('rama-maestro-enter', 'body cut', { cut: 'body' }, longMetal((u, v) => {
  const x = abs(u);
  if (x > 1.32 || v > 0.58 || v < -0.68) return;
  let d = min(poly(u, v, EM), line(x, v, 0.25, 0.484, 1.25, 0.484, 0.022), line(x, v, 0.165, -0.586, 1.25, -0.586, 0.022));
  for (const s of [0.245, -0.05, -0.348]) d = min(d, line(x, v, 0.355, s, 1.25, s, 0.022));
  sunk(min(d, disc(u + 0.024, v - 0.452, 0.048, 0.05), path(u, v, [0.02, 0.425, 0.06, 0.42, 0.098, 0.475, 0.028, 0.18], 0.017)), 1, 0.045);
}), { list: [['Gold PVD', { body: shiny('#d8bc7a'), cut: shiny('#a47c33') }, 'Brass with a polished gold PVD coat']] });

// Caps of the KAT and KAM kind have sides that swell outwards. This fills them out over the straight body, more so the higher `p` is, and then draws the top.
const plump = (draw, o, p) => metal(() => {}, { ...o, sides: (x, y, z) => {
  const k = clamp(z / o.high) ** p, r = 0.05 + (o.corner - 0.05) * k, qx = abs(x) - 1 - (o.wx - 1) * k + r, qy = abs(y - o.cy * k) - 1 - (o.wy - 1) * k + r;
  add(smax(smax((hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r) * 0.88, above() + 0.04, 0.05), -z, 0.03), 0);
  if (z > o.high - o.dish - 0.25) draw(x, y - o.cy);
} });

// --- Salvun: KAT Iron -----------------------------------------------------
// Element: iron as in the periodic table, Fe with the number 26, and the weight 55.845 below. Porphyrin Ring: the molecule that holds iron in blood, four rings of five corners round one atom.
const IRON = { ...KAT, high: 1.28, tilt: -0.05, dish: 0.035, edge: 0.05, corner: 0.14 };
found('salvun-kat-iron', 'body ink', {}, plump((u, v) => {
  if (abs(u) > 0.6 || abs(v) > 0.62) return;
  flat(v > 0 ? min(path(u, v, [-0.19, 0.55, -0.385, 0.55, -0.385, 0.28], 0.024), line(u, v, -0.385, 0.42, -0.21, 0.42, 0.024), arc(u, v, -0.06, 0.365, 0.092, 0, 312, 0.024), line(u, v, -0.15, 0.365, 0.03, 0.365, 0.02),
    word(u, v, '26', { cu: 0.335, cv: 0.43, tall: 0.2, r: 0.021, wide: 0.6, gap: 0.24 }))
    : min(word(u, v, '55', { cu: -0.29, cv: -0.355, tall: 0.23, r: 0.021, wide: 0.52, gap: 0.22 }), disc(u + 0.07, v + 0.465, 0.028), word(u, v, '845', { cu: 0.255, cv: -0.355, tall: 0.23, r: 0.021, wide: 0.54, gap: 0.27 })), 1);
}, IRON, 1.6), {
  list: [['Element', { body: anod('#a6a8ab'), ink: '#2b2b2f' }, 'Stainless steel, laser etched'], ['Porphyrin Ring', { body: anod('#a6a8ab'), ink: '#2b2b2f' }, 'Stainless steel, laser etched']],
  shapes: { ring: { of: (name) => name === 'Porphyrin Ring', map: plump((u, v) => {
    if (abs(u) > 0.62 || abs(v) > 0.62) return;
    const x = abs(u), y = abs(v), p = max(x, y), q = min(x, y);              // the four quarters are alike, only the double lines are not
    flat(min(disc(u, v, 0.055), disc(p - 0.255, q, 0.024), line(p, q, 0.1, 0, 0.2, 0, 0.018), path(p, q, [0.3, 0.075, 0.39, 0.167, 0.571, 0.12, 0.571, 0], 0.018), line(p, q, 0.39, 0.167, 0.35, 0.35, 0.018),
      v > 0 ? min(line(x, v, 0.115, 0.4, 0.075, 0.52, 0.014), line(x, v, 0.292, 0.315, 0.33, 0.19, 0.014)) : min(line(x, v, 0, -0.515, 0.07, -0.515, 0.014), line(x, v, 0.17, -0.335, 0.3, -0.292, 0.014), line(x, v, 0.325, -0.05, 0.4, -0.125, 0.014)),
      line(x, v, 0.515, -0.08, 0.515, 0.08, 0.014)), 1);
  }, IRON, 1.6) } },
});

// --- THOK: 80s After Dark Diskette ----------------------------------------
// A floppy disk seen from below makes the whole top: a shutter of bare metal, a round hub with its two holes, a cut corner, and a notch along the front edge.
const KAM = { wx: 0.715, wy: 0.715, cy: 0, high: 1.12, tilt: 0, dish: 0.06, bowl: false, edge: 0.04, corner: 0.13 };
found('thok-80s-after-dark-diskette', 'body bare gap', { gap: 'body' }, plump((u, v) => {
  const s = rect(u + 0.01, v - 0.7, 0.45, 0.32, 0.12), hub = disc(u, v + 0.02, 0.212), notch = rect(u, v + 0.8, 0.47, 0.23, 0.08), cut = 1.22 - v + u;
  sunk(cut, 0, 0.1); sunk(notch, 0, 0.09);
  sunk(max(min(abs(notch), abs(cut)) - 0.016, abs(v) - 0.72, -0.62 - u), 2, 0.1);
  flat(max(s, -0.14 - u), 1); flat(hub, 1);
  sunk(min(edge(s, 0.02), max(s, abs(u + 0.145) - 0.018), edge(hub - 0.018, 0.018)), 2, 0.05);
  const [a, b] = spun(u + 0.11, v - 0.02, -15);
  sunk(min(rect(u, v + 0.03, 0.045, 0.05, 0.02), rect(a, b, 0.03, 0.055, 0.02)), 2, 0.05);
}, KAM, 2.25), { list: [
  ['Silver', { body: anod('#2d3a5a'), bare: anod('#cfcfd2'), gap: '#141a2c' }, 'Aluminium with a dark blue coat, silver window'],
  ['Gold', { body: anod('#2d3a5a'), bare: anod('#dcc189'), gap: '#141a2c' }, 'Brass with a dark blue coat, gold window'],
] });

// --- Captus: Kavala Santorini ---------------------------------------------
// A church on Santorini: a white tower with eight sides and an arched blue window in each, under a flat blue rim and a blue dome.
found('captus-kavala-santorini', 'body blue', {}, (x, y, z) => {
  const p = max(abs(x), abs(y)), q = min(abs(x), abs(y)), s = p * 0.924 + q * 0.383 - 0.896, t = abs(q * 0.924 - p * 0.383);
  begin();
  add(smax(s, abs(z - 0.43) - 0.43, 0.02), 0);
  if (s > -0.2 && s < 0.2 && z < 0.85) carve(max(z > 0.61 ? hypot(t, z - 0.61) - 0.16 : max(t - 0.16, 0.1 - z), -s - 0.075), 0.015, 1);
  add(smax(s - 0.012, abs(z - 0.87) - 0.022, 0.012), 1);
  add(max(ball(x, y, z - 0.88, 0.835), 0.86 - z), 1);
  return dist();
}, { list: [['Santorini', { body: coat('#eceae6'), blue: coat('#94b2de') }, 'Machined aluminium']] });
