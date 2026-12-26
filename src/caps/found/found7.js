// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, carve, paint, dist, clamp, smax, ball, ring, slab } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { metal, sunk, raised, flat, above, SA, KAT, path, soft, edge, less, word, disc, line, poly, rect, anod, shiny, coat, oil } from '../models/metal.js';

const { abs, max, min, hypot, sin, PI } = Math;

const eye = (u, v, cu, cv, a, b) => disc(u - cu, v - cv, a, b);
/** RAMA's X and O, read off the maker's own pictures. */
const bigX = (u, v) => line(abs(u + 0.005), abs(v + 0.01), 0, 0, 0.315, 0.335, 0.15);
const bigO = (u, v) => less(disc(u + 0.005, v + 0.014, 0.49, 0.515), disc(u + 0.005, v + 0.014, 0.2, 0.21));

// --- RAMA WORKS: Civilizations Parthenon ---------------------------------
// The front of the Parthenon: a double gable, a beam, eight columns in pairs and two steps, all drawn as lines.
const parthenon = (w) => metal((u, v) => {
  const a = abs(u + 0.005);
  if (a > 0.5 || v > 0.55 || v < -0.55) return;
  const gable = poly(u + 0.005, v, [0, 0.465, 0.445, 0.175, 0.425, 0.155, -0.425, 0.155, -0.445, 0.175]);
  const roof = less(gable, min(line(a, v, 0.01, 0.392, 0.3, 0.2, 0.036 - w * 0.5), poly(u + 0.005, v, [0, 0.35 - w * 0.75, 0.24 - w * 1.8, 0.195, w * 1.8 - 0.24, 0.195])));
  const beam = less(rect(a, v - 0.115, 0.375, 0.05), rect(a, v - 0.13, 0.325, 0.034 - w * 0.5));
  const row = min(abs(a - 0.309) - w, abs(a - 0.234) - w, abs(a - 0.132) - w, abs(a - 0.054) - w);
  const steps = less(min(rect(a, v + 0.325, 0.4, 0.05), rect(a, v + 0.415, 0.44, 0.07)), min(rect(a, v + 0.334, 0.355, 0.035 - w * 0.6), rect(a, v + 0.418, 0.39, 0.037 - w * 0.6)));
  sunk(min(roof, beam, max(row, abs(v + 0.1) - 0.18), steps), 1, 0.018);
});
found('rama-civilizations-parthenon', 'body line', {}, parthenon(0.03), {
  shapes: { white: { map: parthenon(0.019), of: (name) => name === 'White' } },
  list: [
    ['Brass', { body: shiny('#bcb089'), line: '#f0eeea' }, 'Brass with a PVD coat, enamel', 591],
    ['White', { body: coat('#ecebe8'), line: '#96714c' }, 'White-coated aluminium, enamel', 388],
  ],
});

// --- RAMA WORKS: Classic Blue X/O ----------------------------------------
// The maker's big X, or its big O, in the blue of the set on a white cap.
found('rama-classic-blue-x-o', 'body mark', {}, metal((u, v) => sunk(bigX(u, v), 1, 0.05)), {
  shapes: { o: { map: metal((u, v) => sunk(bigO(u, v), 1, 0.05)), of: (name) => name === 'O' } },
  list: [
    ['X', { body: coat('#f0eeea'), mark: '#2c55ae' }, 'Coated metal, enamel', 223],
    ['O', { body: coat('#f0eeea'), mark: '#2c55ae' }, 'Coated metal, enamel', 178],
  ],
});

// --- RAMA WORKS: Cojiro Nezumi -------------------------------------------
// A round face with big ears, whiskers, tall eyes and a little cap with a hole on its forehead.
found('rama-cojiro-nezumi', 'body line', {}, metal((u, v) => {
  const a = abs(u + 0.008);
  if (a > 0.55 || v > 0.42 || v < -0.42) return;
  const ear = path(a, v, [0.2, 0.015, 0.29, 0.022, 0.35, 0.08, 0.4, 0.17, 0.41, 0.25, 0.378, 0.322, 0.28, 0.31, 0.19, 0.265, 0.125, 0.205], 0.023);
  const cheek = path(a, v, [0.32, 0.015, 0.37, -0.05, 0.38, -0.13, 0.35, -0.21, 0.27, -0.275, 0.15, -0.325, 0, -0.34], 0.023);
  const hairs = min(path(a, v, [0.27, -0.072, 0.35, -0.033, 0.43, -0.03], 0.022), path(a, v, [0.29, -0.15, 0.38, -0.132, 0.455, -0.155], 0.022), path(a, v, [0.265, -0.222, 0.34, -0.225, 0.415, -0.27], 0.022));
  const hat = less(min(disc(a, v - 0.175, 0.13, 0.12), rect(a, v - 0.13, 0.122, 0.07), rect(a, v - 0.05, 0.145, 0.035, 0.03)), disc(a, v - 0.145, 0.033, 0.042));
  const nose = min(poly(u + 0.008, v, [0.045, -0.17, 0.035, -0.2, 0.01, -0.22, -0.01, -0.22, -0.035, -0.2, -0.045, -0.17]), path(a, v, [0.005, -0.215, 0.03, -0.253, 0.062, -0.243], 0.02));
  sunk(min(ear, cheek, hairs, hat, nose, soft(a, v, [0.225, 0.19, 0.32, 0.23, 0.325, 0.16, 0.25, 0.105], 0.02), eye(a, v, 0.118, -0.105, 0.046, 0.1)), 1);
}), { list: [['Cojiro', { body: anod('#b15fe2'), line: '#1f2550' }, 'Aluminium']] });

// --- RAMA WORKS: Cojiro Niwatori -----------------------------------------
// A plump rooster from the side in light blue, with a comb, a small beak and a wing drawn as one curved line.
const ROOSTER = [0.01, 0.435, 0.1, 0.445, 0.2, 0.43, 0.27, 0.38, 0.325, 0.29, 0.355, 0.26, 0.365, 0.21, 0.435, 0.185, 0.43, 0.16, 0.37, 0.13, 0.35, 0.09, 0.325, 0.06, 0.365, -0.03, 0.4, -0.13, 0.4, -0.2, 0.37, -0.28, 0.3, -0.345, 0.17, -0.38, 0.175, -0.465,
  -0.045, -0.465, -0.05, -0.385, -0.16, -0.36, -0.28, -0.3, -0.37, -0.22, -0.43, -0.12, -0.445, -0.08, -0.41, -0.05, -0.445, 0.01, -0.44, 0.08, -0.38, 0.1, -0.27, 0.1, -0.16, 0.075, -0.03, 0.105, -0.015, 0.2, 0.02, 0.265, 0.055, 0.305, 0.0, 0.4];
found('rama-cojiro-niwatori', 'body bird', {}, metal((u, v) => {
  const wing = max(disc(u + 0.085, v + 0.03, 0.29, 0.16), -disc(u + 0.085, v - 0.03, 0.33, 0.18), -0.21 - v);
  sunk(less(poly(u, v, ROOSTER), min(wing, eye(u, v, 0.21, 0.2, 0.036, 0.065))), 1);
}), { list: [['Cojiro', { body: anod('#343d74'), bird: anod('#7289e2') }, 'Aluminium']] });

// --- RAMA WORKS: Colorchrome C and X -------------------------------------
// The many-colored coat is green on top, teal inside the letter, and turns to teal in front and violet at the sides, with a pink edge.
const CHROME = [['Multicolour PVD', { body: oil('#2f8a45', '#4fc25a', '#3aa14b', '#2a6e44'), mark: oil('#0f8f98', '#13a5a8', '#1787a0'), front: oil('#4fd3dc', '#52d8c4', '#62d99c'), side: oil('#c765ae', '#987bcc', '#69a5d8'), rim: shiny('#c2407e') }, 'Stainless steel, multicolour PVD']];
const chrome = (mark) => metal((u, v) => sunk(mark(u, v), 1, 0.06), { sides: (x, y, z) => {
  const t = clamp(z / 1.08), a = abs(x) - 1 + 0.36 * t, b = abs(y - 0.05 * t) - 1 + 0.21 * t;
  if (max(a, b) < -0.05) return;
  paint(-1, above() > -0.075 ? 4 : a > b ? 3 : 2);
} });
found('rama-colorchrome-c', 'body mark front side rim', {}, chrome((u, v) => less(disc(u - 0.024, v + 0.01, 0.454, 0.5), min(disc(u - 0.036, v + 0.01, 0.271, 0.315), poly(u, v, [0.04, -0.008, 0.9, 0.66, 0.9, -0.68])))), { list: CHROME });
found('rama-colorchrome-x', 'body mark front side rim', {}, chrome(bigX), { list: CHROME });

// --- Salvun: Cobalt --------------------------------------------------------
// A grey key splashed with pink from the left and blue from the right and the front. Etched into it is the element cobalt: Co, its number 27 and its weight 58.93.
const PINK = [[-0.46, 0.5, -0.42, 0.66, -0.37, 0.75, -0.33, 0.62, -0.3, 0.77, -0.2, 0.79, -0.12, 0.73, -0.03, 0.66, -0.04, 0.53, -0.12, 0.54, -0.2, 0.62, -0.3, 0.58], [-0.36, 0.5, -0.25, 0.51, -0.19, 0.43, -0.09, 0.42, -0.1, 0.33, -0.2, 0.34, -0.25, 0.2, -0.29, 0.22, -0.28, 0.33, -0.38, 0.3],
  [0.34, 0.8, 0.55, 0.8, 0.62, 0.68, 0.56, 0.6, 0.54, 0.48, 0.5, 0.6, 0.42, 0.62, 0.4, 0.7], [-0.66, 0.03, -0.57, 0.03, -0.48, 0.08, -0.4, 0.01, -0.41, -0.05, -0.46, -0.11, -0.56, -0.15, -0.66, -0.2]];
const BLUE = [[0.32, 0.1, 0.42, 0.18, 0.5, 0.12, 0.66, 0.1, 0.66, 0.02, 0.5, 0.01, 0.42, 0.04, 0.36, 0.01], [0.45, -0.08, 0.55, -0.12, 0.6, -0.06, 0.68, -0.02, 0.68, -0.36, 0.6, -0.26, 0.52, -0.2],
  [-0.39, -0.6, -0.35, -0.6, -0.32, -0.72, -0.24, -0.74, -0.25, -0.9, -0.36, -0.9], [-0.49, -0.7, -0.43, -0.63, -0.43, -0.77], [0.25, -0.76, 0.32, -0.67, 0.36, -0.74, 0.42, -0.9, 0.3, -0.9]];
const all = (u, v, shapes) => { let d = 1e9; for (const p of shapes) d = min(d, poly(u, v, p)); return d; };
found('salvun-cobalt', 'body pink blue etch', {}, metal((u, v) => {
  flat(min(all(u, v, PINK), line(u, v, 0.08, 0.11, 0.11, 0.03, 0.03), line(u, v, 0.47, 0.4, 0.48, 0.35, 0.022), line(u, v, -0.36, -0.03, -0.31, -0.07, 0.022), line(u, v, -0.03, -0.17, 0.0, -0.13, 0.02), path(u, v, [-0.55, -0.24, -0.51, -0.42, -0.44, -0.55], 0.028), line(u, v, -0.55, -0.6, -0.57, -0.7, 0.024)), 1);
  flat(min(all(u, v, BLUE), line(u, v, 0.11, -0.18, 0.15, -0.24, 0.028), line(u, v, 0.37, 0.18, 0.42, 0.24, 0.018), path(u, v, [0.5, -0.45, 0.54, -0.62, 0.5, -0.8], 0.034), line(u, v, 0.14, -0.6, 0.14, -0.7, 0.035), line(u, v, -0.04, -0.82, 0.04, -0.8, 0.04)), 2);
  const c = less(edge(disc(u + 0.31, v - 0.36, 0.142, 0.188), 0.05), poly(u, v, [-0.31, 0.36, 0.0, 0.5, 0.0, 0.24]));
  const o = edge(disc(u - 0.075, v - 0.295, 0.12, 0.13), 0.045);
  flat(min(c, o, word(u, v, '27', { cu: 0.4, cv: 0.535, tall: 0.135, r: 0.022, wide: 0.66, gap: 0.42 }), word(u, v, '58', { cu: -0.275, cv: -0.415, tall: 0.215, r: 0.03, wide: 0.58, gap: 0.42 }), word(u, v, '93', { cu: 0.265, cv: -0.415, tall: 0.215, r: 0.03, wide: 0.58, gap: 0.42 }), eye(u, v, 0, -0.52, 0.032, 0.032)), 3);
}, { sides: (x, y, z) => {
  if (above() > -0.02 || max(abs(x) - 1 + z / 3, abs(y) - 1 + z / 5) < -0.06) return;
  const west = noise(y * 6 + 3, z * 1.7, 2, 5) + 0.35 * noise(y * 15, z * 4, 7, 6), rest = noise(x * 5 + 7, z * 3, y * 5, 9) + 0.4 * noise(x * 13, z * 8, y * 13, 3);
  const left = abs(x) - 1 + z / 3 > abs(y) - 1 + z / 5 && x < 0;
  if (left) paint(west > 0.76 ? -1 : 1, 1); else paint(rest > 0.86 ? -1 : 1, 2);
} }), { list: [['Cobalt', { body: coat('#b7bfc3'), pink: coat('#dc329e'), blue: coat('#3c3cb2'), etch: coat('#9a8380') }, 'Aluminium with a ceramic coat, etched']] });

// --- Salvun for SA Copper --------------------------------------------------
// Solid copper that was turned blue-green with a patina; the drawing is cut through to the bare copper with a laser. All three are in SA profile, each for its own row.
const PATINA = { c: ['#2b5566', '#22586e', '#286980', '#357d97', '#2b6379', '#3f869f'], mix: 'marble', scale: 5.2, matte: true, flake: '#8a5342', density: 0.03 }, BARE = coat('#e8a892');
const OLD_COPPER = 'Copper with a forced patina, clear coat';
// Copper Blank: nothing on it but the patina.
found('salvun-copper-blank', 'body', {}, metal(() => {}, { ...SA, tilt: -0.1 }), { list: [['Copper', { body: PATINA }, OLD_COPPER]] });
// Copper Alchemy X: the alchemists' sign for copper, a cross with three bars; the outer bars end in rings.
found('salvun-copper-alchemy-x', 'body bare', {}, metal((u, v) => {
  const a = abs(u - 0.02), b = abs(v - 0.03), ring = less(disc(a - 0.335, b - 0.165, 0.066), disc(a - 0.335, b - 0.165, 0.021));
  flat(min(line(a, b, 0, 0, 0.29, 0.455, 0.029), line(a, b, 0.245, 0.46, 0.375, 0.46, 0.032), line(a, b, 0, 0.165, 0.29, 0.165, 0.027), ring, line(a, b, 0, 0, 0.19, 0, 0.026), line(a, b, 0.19, 0, 0.19, 0.05, 0.026)), 1);
}, SA), { list: [['Copper', { body: PATINA, bare: BARE }, OLD_COPPER]] });
// Cu Element: the sign Cu with the number 29 behind it and the weight 63.546 in front.
found('salvun-cu-element', 'body bare', {}, metal((u, v) => {
  const c = less(edge(disc(u + 0.32, v - 0.31, 0.135, 0.172), 0.045), poly(u, v, [-0.32, 0.31, 0.0, 0.52, 0.0, 0.12]));
  const s = min(path(u, v, [-0.08, 0.33, -0.08, 0.17, -0.05, 0.128, 0.01, 0.12, 0.095, 0.17], 0.04), line(u, v, 0.1, 0.33, 0.1, 0.12, 0.04));
  flat(min(c, s, word(u, v, '29', { cu: 0.41, cv: 0.405, tall: 0.13, r: 0.022, wide: 0.62, gap: 0.45 }), word(u, v, '63', { cu: -0.375, cv: -0.47, tall: 0.12, r: 0.021, wide: 0.6, gap: 0.5 }), word(u, v, '546', { cu: -0.03, cv: -0.47, tall: 0.12, r: 0.021, wide: 0.6, gap: 0.5 }), eye(u, v, -0.225, -0.53, 0.024, 0.024)), 1);
}, { ...SA, tilt: 0.1 }), { list: [['Copper', { body: PATINA, bare: BARE }, OLD_COPPER]] });

// --- Salvun: GMK Copper ----------------------------------------------------
// A copper cap with a shiny aluminium plate set into its top. Cu and four round pins of the copper below come up through holes in the plate.
const plated = (plate, pu, pv, pr, own) => metal((u, v) => {
  const c = less(edge(disc(u + 0.185, v - 0.01, 0.165, 0.182), 0.052), poly(u, v, [-0.185, 0.01, 0.1, 0.2, 0.1, -0.18]));
  const s = min(path(u, v, [0.125, 0.09, 0.125, -0.12, 0.165, -0.175, 0.24, -0.18, 0.33, -0.13], 0.052), line(u, v, 0.345, 0.09, 0.345, -0.18, 0.052));
  const pins = min(c, s, disc(abs(u) - pu, abs(v) - pv, pr));
  raised(plate(u, v), 1, 0.035, 0.03);
  sunk(pins - 0.026, 2, 0);
  raised(pins, 0, 0.04, 0.015);
}, own);
found('salvun-gmk-copper', 'body plate gap', {}, plated((u, v) => rect(u, v, 0.59, 0.725, 0.11), 0.34, 0.485, 0.092, { cy: 0.14, wx: 0.68, wy: 0.81, tilt: -0.03 }), {
  shapes: { mtnu: { map: plated((u, v) => rect(u, v, 0.645, 0.645, 0.3), 0.395, 0.4, 0.085, { wx: 0.74, wy: 0.74, cy: 0.05, tilt: -0.03, bowl: true, corner: 0.36 }), of: (name) => name === 'MTNU' } },
  list: ['CYL', 'MTNU'].map((n) => [n, { body: coat('#ca8573'), plate: shiny('#c6c4be'), gap: '#2a1a18' }, 'Copper with an aluminium top']),
});

// --- Salvun: KAT Cyberspace ------------------------------------------------
// The little beetle that programmers draw for a fault, in gold on purple.
found('salvun-kat-cyberspace', 'body bug', {}, metal((u, v) => {
  const a = abs(u);
  const shell = edge(disc(u, v + 0.012, 0.196, 0.25), 0.036), inside = min(line(a, v, 0, 0.1, 0, -0.25, 0.034), path(a, v, [0, 0.085, 0.1, 0.09, 0.18, 0.135], 0.026));
  const legs = min(path(a, v, [0.17, 0.15, 0.24, 0.215, 0.32, 0.325], 0.034), line(a, v, 0.2, -0.03, 0.335, -0.03, 0.034), path(a, v, [0.18, -0.15, 0.25, -0.195, 0.31, -0.28], 0.034));
  flat(min(shell, inside, legs), 1);
}, KAT), { list: [['Cyberspace', { body: anod('#775f88'), bug: coat('#c9a85e') }, 'Coated metal']] });

// --- Salvun: Cosmos ----------------------------------------------------------
// A satellite with four long aerials. Its body is the round polished screw that stands out of the clear black key; the aerials are cut into the top.
found('salvun-cosmos', 'body groove washer screw hollow', {}, metal((u, v, x, y, z) => {
  const a = abs(u), e = v - 0.25;
  sunk(min(disc(u, e, 0.315), line(a, v, 0.3, 0.17, 0.485, -0.455, 0.026), line(a, v, 0.215, 0.0, 0.322, -0.58, 0.026)), 1, 0.06);
  raised(disc(u, e, 0.262), 2, -0.01);
  add(ball(u, e, above() + 0.07, 0.215), 3);
  carve(max(abs(v - 0.25) - 0.012, a - 0.2, 0.09 - above()), 0.01, 1);
}, { cy: 0.15, wx: 0.675, wy: 0.8, tilt: -0.03, sides: (x, y, z) => {
  if (z > 0.6) return;
  const t = z / 1.08, a = 1 - 0.325 * t, b = 1 - 0.2 * t, s = y - 0.15 * t;
  if (abs(x) - a > abs(s) - b ? abs(s) < b - 0.13 : abs(x) < a - 0.13) paint(-1, 4);
} }), { list: [['Cosmos', { body: { c: '#45464e', clear: 0.5 }, groove: '#17171b', washer: '#3a3a40', screw: shiny('#d4d6da'), hollow: { c: '#2b2b30', clear: 0.3 } }, 'Clear black polycarbonate, aluminium screw']] });

// --- Aiglatson Studio: Motif --------------------------------------------------
// A flower with six petals on a thick white plate, with an orange line inside its edge and a yellow middle, on a blue key whose sides are pleated like a paper cup.
const FLUTE = (t) => 0.06 * (1 - abs(sin(3 * PI * min(abs(t), 5 / 6))));
found('aiglatson-motif', 'body white line heart fold', { fold: 'body' }, (x, y, z) => {
  begin();
  const t = clamp(z / 1.08), hx = 1 - 0.34 * t, hy = 1 - 0.23 * t, s = y - 0.15 * t, r = 0.17 - 0.06 * t;
  const fx = FLUTE(s / hy), fy = FLUTE(x / hx), qx = abs(x) - hx + r + fx, qy = abs(s) - hy + r + fy;
  add(smax(smax((hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r) * 0.9, z - 1.08, 0.05), -z, 0.03), 0);
  if (z < 1.03 && (qx > qy ? fx : fy) > 0.03) paint(-1, 4);
  if (z < 0.95) return dist();
  const v = y - 0.15, a = abs(x), petal = (w) => min(line(a, abs(v), 0, 0, 0, 0.29, w), line(a, abs(v), 0, 0, 0.251, 0.145, w));
  add(slab(petal(0.187), z, 1, 1.17, 0.03), 1);
  carve(max(less(petal(0.145), petal(0.103)), 1.155 - z), 0.01, 2);
  carve(max(disc(x, v, 0.09), 1.145 - z), 0.01, 3);
  return dist();
}, { step: 0.75, list: [['Motif', { body: anod('#0a80ea'), white: '#f3eee1', line: '#ea4a22', heart: '#f4bb12', fold: anod('#0859b0') }, 'Aluminium, enamel']] });
