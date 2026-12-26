// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, paint, clamp, smax, limb, ring } from '../../render/sdf.js';
import { metal, sunk, flat, above, arc, path, soft, edge, less, spun, disc, line, poly, rect, anod, shiny, coat, glows } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, round, PI, SQRT1_2 } = Math;

/** An outline that is the same on both sides: `p` is its right half, from the back to the front. */
const both = (p) => { const q = [...p]; for (let i = p.length - 2; i >= 0; i -= 2) if (p[i]) q.push(-p[i], p[i + 1]); return q; };
/** n round petals of radius r, `out` from the middle, the first one at `from` degrees. */
const petals = (u, v, n, out, r, from = 90) => {
  const s = (2 * PI) / n, f = (from * PI) / 180, d = hypot(u, v);
  let a = atan2(v, u) - f;
  a -= s * round(a / s);
  return hypot(d * cos(a) - out, d * sin(a)) - r;
};
/** HIBI's own mark, a flower with eight petals, cut into the back of the key. */
const hibi = (part) => (x, y, z) => {
  if (y > 0.7 && z < 0.7) carve(max(min(petals(x, z - 0.36, 8, 0.135, 0.056), hypot(x, z - 0.36) - 0.12), 0.965 - 0.15 * z - y), 0.012, part);
};

// --- HIBI: Orange Boi ----------------------------------------------------
// A raised cat's arm in orange outline with its five pink pads.
const ARM = [0, 0.365, 0.05, 0.4, 0.115, 0.412, 0.19, 0.39, 0.25, 0.345, 0.29, 0.28, 0.297, 0.2, 0.355, 0.165, 0.39, 0.11, 0.401, 0.04, 0.383, -0.04, 0.33, -0.14, 0.222, -0.275, 0.222, -0.438, 0, -0.438];
const PALM = both([0.03, 0.08, 0.06, 0.005, 0.145, -0.095, 0.11, -0.153, 0, -0.133]);
found('hibi-orange-boi', 'body fur pads', {}, metal((u, v) => {
  const a = abs(u);
  if (hypot(u, v) > 0.65) return;
  sunk(path(a, v, ARM, 0.038), 1, 0.022);
  const [p, q] = spun(a, v, -12, 0.114, 0.238), [s, t] = spun(a, v, -30, 0.243, 0.032);
  sunk(min(disc(p, q, 0.084, 0.108), disc(s, t, 0.08, 0.102), soft(u, v, PALM, 0.04)), 2, 0.025);
}, { sides: hibi(1) }), { list: [['Rose gold', { body: shiny('#c6aa98'), fur: '#d4866a', pads: '#c9537a' }, 'Brass with a rose gold PVD coat, enamel']] });

// --- HIBI: Peach Blossom ---------------------------------------------------
// One large peach blossom with five round petals, a deep pocket full of pink enamel.
found('hibi-peach-blossom', 'body blossom', {}, metal((u, v) => {
  sunk(min(petals(u, v + 0.015, 5, 0.275, 0.196), hypot(u, v + 0.015) - 0.27), 1, 0.055);
}, { edge: 0.11, sides: hibi(0) }), { list: [['Silver', { body: shiny('#b4b5b8'), blossom: '#d58ea0' }, 'Brass with a silver PVD coat, enamel']] });

// --- Asero Foundry: Peach Blossom --------------------------------------------
// A small pink blossom with a white heart; behind it the tips of five more petals look out.
found('asero-peach-blossom', 'body blossom', {}, metal((u, v) => {
  const w = v - 0.022, d = hypot(u, w);
  if (d > 0.6) return;
  const front = min(petals(u, w, 5, 0.205, 0.122), d - 0.19);
  sunk(min(less(front, d - 0.098), less(petals(u, w, 5, 0.27, 0.145, 54), front - 0.048)), 1, 0.025);
}, { corner: 0.16 }), { list: [['White', { body: coat('#e6e4e4'), blossom: '#dda3c6' }, 'Aluminium with a white powder coat, enamel']] });

// --- RAMA WORKS: Peaches n Cream Lite Leaf -------------------------------------
// A white leaf that hangs to the right, with its veins left in green metal.
const LEAF = [-0.307, 0.546, -0.268, 0.525, -0.214, 0.454, -0.125, 0.405, 0, 0.359, 0.116, 0.32, 0.205, 0.262, 0.28, 0.168, 0.321, 0.07, 0.33, -0.037, 0.313, -0.162, 0.295, -0.216, 0.24, -0.215, 0.286, -0.287, 0.348, -0.368, 0.384, -0.448, 0.378, -0.52, 0.34, -0.552, 0.295, -0.529, 0.27, -0.5, 0.271, -0.439, 0.232, -0.35, 0.17, -0.311, 0.027, -0.327, -0.09, -0.305, -0.205, -0.234, -0.295, -0.118, -0.348, 0.016, -0.375, 0.177, -0.371, 0.373, -0.345, 0.49];
const VEINS = [[-0.28, 0.377, -0.223, 0.248, -0.134, 0.123, -0.027, -0.002, 0.08, -0.109, 0.2, -0.188, 0.33, -0.245], [-0.15, 0.108, -0.185, 0.07, -0.241, 0.073, -0.282, 0.109], [-0.02, 0.004, 0.027, 0.052, 0.04, 0.141, 0.027, 0.23], [0.148, -0.145, 0.188, -0.1, 0.206, -0.002, 0.191, 0.091], [0.062, -0.118, 0.027, -0.171, -0.036, -0.195, -0.129, -0.186]];
found('rama-peaches-n-cream-lite-leaf', 'body cream', {}, metal((u, v) => {
  if (hypot(u, v) > 0.8) return;
  let d = poly(u, v, LEAF);
  if (d < 0.1) for (const p of VEINS) d = less(d, path(u, v, p, 0.021));
  sunk(d, 1, 0.022);
}), { list: [['Green', { body: anod('#6b9d78'), cream: '#f0eeea' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Peaches n Cream Lite Peach ------------------------------------
// A peach in a thick white line, standing on two leaves in a thinner one.
const PEACH = [0, 0.365, 0.05, 0.325, 0.1, 0.298, 0.205, 0.239, 0.304, 0.145, 0.355, 0.03, 0.36, -0.06, 0.335, -0.15, 0.26, -0.225, 0.134, -0.256, 0, -0.235, -0.09, -0.253, -0.175, -0.248, -0.262, -0.19, -0.312, -0.09, -0.321, 0, -0.29, 0.14, -0.205, 0.245, -0.1, 0.305, -0.05, 0.33];
found('rama-peaches-n-cream-lite-peach', 'body cream', {}, metal((u, v) => {
  if (hypot(u, v) > 0.7) return;
  sunk(min(
    path(u, v, PEACH, 0.039, true), path(u, v, [-0.054, 0.022, -0.056, -0.1, -0.036, -0.19, 0.01, -0.24], 0.04),
    path(u, v, [-0.33, -0.171, -0.423, -0.23, -0.355, -0.28, -0.277, -0.35, -0.17, -0.38, -0.071, -0.359, -0.005, -0.31, 0.045, -0.375, 0.134, -0.409, 0.241, -0.368, 0.33, -0.314, 0.437, -0.296, 0.42, -0.234, 0.366, -0.162], 0.025),
  ), 1, 0.02);
}), { list: [['Peach', { body: anod('#c78f82'), cream: '#f0eeea' }, 'Anodised aluminium, enamel']] });

// --- THOK: Pharaoh ---------------------------------------------------------
// The head of an Egyptian cat from the side, in black, with its ear and eye left in gold. Below the neck the metal runs out in a slope.
const CAT = [-0.012, 0.627, 0.009, 0.596, 0.011, 0.391, 0.098, 0.368, 0.196, 0.323, 0.255, 0.262, 0.27, 0.2, 0.32, 0.132, 0.38, 0.07, 0.38, 0.025, 0.34, -0.073, 0.295, -0.123, 0.098, -0.154, 0.068, -0.198, 0.066, -0.279, 0.086, -0.377, 0.062, -0.4, -0.027, -0.386, -0.152, -0.323, -0.357, -0.19, -0.4, -0.145, -0.402, -0.09, -0.375, 0.016, -0.312, 0.168, -0.241, 0.248, -0.191, 0.275, -0.125, 0.462, -0.054, 0.596];
found('thok-pharaoh', 'body black', {}, metal((U, V) => {
  const u = U * 0.89, v = V, d = poly(u, v, CAT);
  if (d > 0.3) return;
  const turn = atan2(v + 0.15, u + 0.41) * 180 / PI;     // from -27 at the neck to -41 where the slope meets the top
  sunk(less(less(d, soft(u, v, [-0.052, 0.49, -0.05, 0.28, -0.125, 0.225, -0.1, 0.36], 0.016)), soft(u, v, [0.095, 0.138, 0.136, 0.168, 0.176, 0.18, 0.2, 0.142], 0.016)), 1, 0.045);
  if (v < 0) sunk(less(poly(u, v, [-0.4, -0.13, 0.06, -0.36, 0.086, -0.377, 0.122, -0.54, 0.088, -0.588, 0.03, -0.56]), d), 0, 0.045 * clamp((turn + 41) / 14));
}, { wx: 0.72, wy: 0.785, cy: 0.04, corner: 0.2, edge: 0.06 }), { list: [['Pharaoh', { body: anod('#c5a267'), black: '#26262b' }, 'Brass with a matte gold sand PVD coat, black filling']] });

// --- RAMA WORKS: Pharaoh Ankh ------------------------------------------------
// The ankh, small and slender, in black on mirror-bright gold.
found('rama-pharaoh-ankh', 'body black', {}, metal((u, v) => {
  const a = abs(u);
  if (hypot(u, v) > 0.6) return;
  sunk(min(
    path(a, v, [0, 0.413, 0.055, 0.395, 0.09, 0.345, 0.099, 0.285, 0.085, 0.2, 0.052, 0.105, 0.012, 0.02], 0.026),
    poly(a, v, [-0.1, 0.03, 0.05, 0.034, 0.255, 0.056, 0.255, -0.042, 0.05, -0.022, -0.1, -0.02]),
    poly(u, v, both([0.024, 0.02, 0.046, -0.455])),
  ), 1, 0.03);
}), { list: [['Pharaoh', { body: shiny('#d2b57c'), black: '#26262b' }, 'Brass with a gold PVD coat, enamel']] });

// --- RAMA WORKS: Pharaoh Eye of Horus --------------------------------------------
// The Eye of Horus in black: brow, eye with its iris, the drop below it and the long tail that rolls up.
const EYE = [-0.41, 0.132, -0.295, 0.177, -0.152, 0.239, -0.045, 0.27, 0.045, 0.266, 0.17, 0.23, 0.295, 0.18, 0.416, 0.155, 0.41, 0.1, 0.312, 0.087, 0.205, 0.034, 0.098, -0.023, 0.009, -0.052, -0.098, -0.064, 0.1, -0.27, 0.09, -0.33, -0.193, -0.1, -0.157, -0.28, -0.157, -0.39, -0.19, -0.39, -0.202, -0.296, -0.223, -0.225, -0.28, -0.166, -0.282, -0.141, -0.25, -0.109, -0.257, -0.055, -0.312, 0.004, -0.41, 0.087];
const WHITE = [-0.277, 0.109, -0.2, 0.145, -0.107, 0.178, 0.077, 0.2, 0.17, 0.165, 0.277, 0.12, 0.2, 0.08, 0.09, 0.032, 0, 0.012, -0.098, 0.012, -0.188, 0.052];
const BROW = [-0.415, 0.237, -0.295, 0.265, -0.152, 0.325, -0.036, 0.356, 0.062, 0.352, 0.187, 0.313, 0.3, 0.27, 0.42, 0.248];
found('rama-pharaoh-eye-of-horus', 'body black', {}, metal((u, v) => {
  if (hypot(u, v) > 0.65) return;
  sunk(min(
    path(u, v, BROW, 0.03), less(poly(u, v, EYE), less(poly(u, v, WHITE), hypot(u + 0.012, v - 0.155) - 0.09)),
    path(u, v, [0.09, -0.298, 0.17, -0.354, 0.25, -0.38, 0.33, -0.359, 0.376, -0.296, 0.375, -0.234, 0.33, -0.2, 0.288, -0.234, 0.288, -0.29], 0.022),
  ), 1, 0.03);
}), { list: [['Pharaoh', { body: shiny('#d2b57c'), black: '#26262b' }, 'Brass with a gold PVD coat, enamel']] });

// --- RAMA WORKS: Pink on Navy -------------------------------------------------
// Four pink drops with their points together, like a flower or the arrow keys.
found('rama-pink-on-navy', 'body pink', {}, metal((u, v) => {
  const w = v + 0.013, a = max(abs(u), abs(w)), b = min(abs(u), abs(w));
  sunk(min(hypot(a - 0.313, b) - 0.176, poly(a, b, [0.066, 0, 0.184, 0.12, 0.3, 0.12, 0.3, -0.12, 0.184, -0.12])), 1, 0.03);
}), { list: [['Pink on navy', { body: anod('#34435f'), pink: '#c56f9d' }, 'Aluminium, enamel']] });

// --- RAMA WORKS: Polybius X and O -----------------------------------------------
// RAMA's X inside its O, in two enamels that glow in the dark: turquoise and green.
found('rama-polybius-x-and-o', 'body ring cross', {}, metal((u, v) => {
  const w = v + 0.01, r = hypot(u, w);
  if (r > 0.6) return;
  sunk(edge(r - 0.35, 0.045), 1, 0.025);
  const p = abs(u + w) * SQRT1_2, q = abs(u - w) * SQRT1_2;
  sunk(min(rect(p, q, 0.212, 0.052, 0.02), rect(p, q, 0.052, 0.212, 0.02)), 2, 0.025);
}), { list: [['Polybius', { body: anod('#2d2d30'), ring: glows('#9df5a6'), cross: glows('#74e8dc') }, 'Anodised aluminium, two glow-in-the-dark enamels']] });

// --- RAMA WORKS: Pono Grey Kitty --------------------------------------------------
// A cat's face as a shallow pocket in the dark grey metal, with ears, round eyes and nose cut deeper and filled with pink.
const KITTY = both([0, 0.357, 0.116, 0.337, 0.214, 0.288, 0.446, 0.373, 0.485, 0.335, 0.473, 0.24, 0.42, 0, 0.392, -0.045, 0.468, -0.08, 0.43, -0.13, 0.4, -0.19, 0.366, -0.216, 0.312, -0.28, 0.223, -0.35, 0.116, -0.382, 0, -0.391]);
found('rama-pono-grey-kitty', 'body face pink', { face: 'body' }, metal((u, v) => {
  const a = abs(u);
  if (hypot(u, v) > 0.7) return;
  sunk(soft(u, v, KITTY, 0.004), 1, 0.045);
  const eye = max(hypot(a - 0.214, v + 0.085) - 0.103, -max(hypot(a - 0.222, v + 0.087) - 0.066, 0.05 - hypot(a - 0.176, v + 0.07)));
  sunk(min(eye, soft(a, v, [0.255, 0.216, 0.393, 0.252, 0.352, 0.07], 0.02), soft(u, v, [-0.045, -0.172, 0.045, -0.172, 0, -0.215], 0.014)), 2, 0.055);
}), { list: [['Grey', { body: anod('#34343a'), face: anod('#26262b'), pink: '#d97f7a' }, 'Anodised aluminium, enamel']] });

// --- Monokei: Panda Face -------------------------------------------------------
// Two caps: a laughing panda with its tongue out, white on black aluminium, and two stalks of bamboo cut as lines into brass.
const PANDA = both([0, 0.321, 0.107, 0.316, 0.205, 0.284, 0.268, 0.23, 0.32, 0.16, 0.393, 0.07, 0.423, -0.037, 0.4, -0.145, 0.33, -0.243, 0.223, -0.332, 0.116, -0.377, 0, -0.391]);
const panda = metal((u, v) => {
  const a = abs(u);
  if (hypot(u, v) > 0.65) return;
  const patch = limb(a, v, 0, 0.142, 0.115, 0, 0.212, 0.022, 0, 0.066, 0.073), wink = path(a, v, [0.225, 0.062, 0.165, 0.088, 0.128, 0.078, 0.156, 0.124], 0.02);
  const nose = min(disc(u, v + 0.018, 0.074, 0.042), path(a, v, [0, -0.04, 0, -0.105, 0.036, -0.152, 0.08, -0.167, 0.15, -0.146], 0.019));
  const tongue = min(path(a, v, [0.078, -0.18, 0.076, -0.25, 0.05, -0.305, 0, -0.32], 0.02), path(u, v, [0, -0.215, 0, -0.3], 0.018));
  sunk(min(less(poly(u, v, PANDA), min(less(patch, wink), nose, tongue)), path(a, v, [0.17, 0.355, 0.232, 0.366, 0.3, 0.335, 0.332, 0.28, 0.34, 0.23], 0.024)), 1, 0.025);
});
const BAMBOO = [
  [0.137, 0.432, 0.22, 0.415, 0.288, 0.355, 0.215, 0.25, 0.188, 0.159, 0.116, 0.165, 0.045, 0.232, 0.1, 0.32, 0.137, 0.432],
  [0.205, 0.19, 0.302, 0.245, 0.37, 0.186, 0.396, 0.105, 0.286, 0.05, 0.205, -0.02, 0.15, 0.02, 0.116, 0.105],
  [0.045, 0.232, 0.02, 0.14, -0.04, 0.04, 0, 0.018, 0.06, 0.045, 0.116, 0.105, 0.116, 0.165],
  [-0.04, 0.04, -0.04, -0.03, -0.02, -0.095, 0.027, -0.145, 0.09, -0.11, 0.205, -0.02],
  [-0.05, -0.04, -0.12, -0.105, -0.208, -0.145, -0.19, -0.215, -0.134, -0.266, -0.07, -0.19, 0.027, -0.145],
  [-0.208, -0.145, -0.29, -0.225, -0.388, -0.262, -0.37, -0.335, -0.295, -0.395, -0.235, -0.325, -0.134, -0.266],
  [-0.24, -0.345, -0.18, -0.4, -0.107, -0.42, -0.07, -0.3, 0.027, -0.16],
  [-0.05, 0.02, -0.13, 0.04, -0.196, 0.145, -0.11, 0.105, -0.05, 0.02], [-0.07, -0.03, -0.17, -0.035, -0.258, 0.055, -0.15, 0.045, -0.08, 0.005],
  [0.14, -0.06, 0.22, -0.03, 0.34, -0.105, 0.235, -0.115, 0.14, -0.06],
];
const bamboo = metal((u, v) => {
  if (hypot(u, v) > 0.65) return;
  let d = 1e9;
  for (const p of BAMBOO) d = min(d, path(u, v, p, 0.014));
  sunk(d, 1, 0.022);
});
found('monokei-panda-face', 'body line', {}, panda, { shapes: { bamboo: { map: bamboo, step: 0.85, of: (name) => name.includes('bamboo') } }, list: [
  ['Aluminium panda', { body: anod('#303034'), line: '#f4f1ea' }, 'Black aluminium with a white filling', 100],
  ['Brass bamboo', { body: shiny('#cfa468'), line: shiny('#8a6034') }, 'Brass, engraved', 105],
] });

// --- Salvun: Pacific ----------------------------------------------------------
// A warplane seen from the front, its propeller over the rings of a gunsight, etched into a coat that runs from light blue at the back to navy.
found('salvun-pacific', 'body etch', {}, metal((u, v) => {
  const a = abs(u), w = v + 0.1, r = hypot(u, w);
  if (r > 0.75) return;
  let d = min(r - 0.062, edge(r - 0.142, 0.021), arc(u, w, 0, 0, 0.292, -200, 20, 0.022), arc(u, w, 0, 0, 0.292, 36, 144, 0.022));
  for (const t of [0, 120, -120]) { const [p, q] = spun(u, w, t); if (q > 0) d = min(d, limb(p, q, 0, 0, 0.17, 0, 0, 0.49, 0, 0.036, 0.083)); }
  d = min(d, path(a, v, [0, 0.036, 0.223, 0.066, 0.44, 0.122], 0.021), path(a, v, [0, -0.105, 0.15, -0.1, 0.31, -0.073, 0.41, -0.042], 0.021));
  flat(d, 1);
}, { edge: 0.07, corner: 0.14 }), { list: [['Pacific', { body: { c: ['#1f2d3e', '#294a66', '#4a7d9c', '#78b0c6', '#9ccbd8'], mix: 'fade', axis: 'y', matte: true }, etch: '#e6dedb' }, 'Metal with a coat that fades from light blue to navy']] });

// --- Salvun: Aperture Priority REC -------------------------------------------------
// The shutter button of an old camera: a polished steel ring on a red key, with a red dish in its middle.
found('salvun-aperture-priority-rec', 'body steel fill', {}, metal((u, v) => {
  const r = hypot(u, v);
  if (r > 0.7) return;
  const h = above();
  sunk(edge(r - 0.355, 0.04), 0, 0.05);
  add(smax(r - 0.35, max(h - 0.115, -h - 0.1), 0.025), 1);
  carve(max(r - 0.185, 0.05 - h), 0.02, 1);
  if (r < 0.172) paint(h - 0.075, 2);
}, { wx: 0.67, wy: 0.68, cy: 0.03, high: 1.02, tilt: 0.02, dish: -0.06, bowl: true, edge: 0.13, corner: 0.26 }), { list: [['Red', { body: coat('#cc3820'), steel: shiny('#aeb0b4'), fill: '#d8432f' }, 'Aluminium with a red cerakote coat, stainless steel button']] });
