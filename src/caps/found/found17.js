// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, paint, dist, clamp, smax, ball, down } from '../../render/sdf.js';
import { every } from '../parts.js';
import { metal, longMetal, sunk, flat, above, path, soft, edge, less, spun, disc, line, poly, rect, anod, shiny, coat, glows } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sign, PI } = Math;

/** Strokes with round ends: [u, v, half its length, …], all lying across and `r` to either side. */
const dashes = (u, v, p, r) => { let d = 1e9; for (let i = 0; i < p.length; i += 3) d = min(d, line(u, v, p[i] - p[i + 2], p[i + 1], p[i] + p[i + 2], p[i + 1], r)); return d; };
/** A conifer round u = cu: a trunk down to `foot`, and for every tier of drooping branches [top, half its width, how far it droops, …]. */
const fir = (u, v, cu, foot, tiers, r = 0.022) => {
  const x = abs(u - cu); let d = line(x, v, 0, foot + r, 0, tiers[0] - 0.02, r);
  for (let i = 0; i < tiers.length; i += 3) { const [t, w, h] = [tiers[i], tiers[i + 1], tiers[i + 2]]; d = min(d, poly(x, v, [-0.02, t + 0.01, 0.01, t + 0.01, w * 0.5, t - h * 0.55, w, t - h, w * 0.45, t - h * 0.85, -0.02, t - h * 0.5]) - 0.008); }
  return d;
};

// --- KeyLabs: November Fog -------------------------------------------------
// Two pale green clouds among line drawings of a mountain ridge, a fir and wisps of fog. The Enter has a whole landscape:
// two hills under the moon, firs, a bird and a river that ends in a waterfall.
const FOG_ENTER = longMetal((u, v) => {
  if (abs(u) > 1.75 || v > 0.72) return;
  sunk(min(disc(u - 0.205, v - 0.515, 0.133), soft(u, v, [-0.77, -0.16, -0.77, -0.13, -0.6, 0, -0.38, 0.2, -0.25, 0.295, -0.16, 0.31, -0.06, 0.275, 0.04, 0.19, 0.125, 0.1, 0.25, 0.23, 0.33, 0.28, 0.42, 0.285, 0.52, 0.235, 0.68, 0.09, 0.85, -0.04, 0.98, -0.14, 0.97, -0.165], 0.015)), 1);
  sunk(min(
    u < 0 ? min(fir(u, v, -1.5, -0.52, [0.4, 0.1, 0.1, 0.22, 0.13, 0.11, 0.03, 0.15, 0.13, -0.17, 0.18, 0.16]), fir(u, v, -1.03, -0.12, [0.51, 0.1, 0.1, 0.33, 0.125, 0.11, 0.14, 0.145, 0.135]))
      : min(fir(u, v, 1.525, -0.49, [0.4, 0.1, 0.1, 0.24, 0.125, 0.12, 0.04, 0.14, 0.12, -0.13, 0.175, 0.17]), fir(u, v, 0.62, -0.65, [-0.24, 0.1, 0.1, -0.37, 0.125, 0.11])),
    v > 0.05 ? min(dashes(u, v, [-1.285, 0.51, 0.03, -0.595, 0.515, 0.05, -0.185, 0.465, 0.025, -0.745, 0.275, 0.03, 0.635, 0.535, 0.035, 0.85, 0.33, 0.045, 1.145, 0.115, 0.025, 1.295, 0.355, 0.015], 0.025),
      path(u, v, [1.075, 0.43, 1.11, 0.52, 1.19, 0.545, 1.24, 0.62, 1.29, 0.645, 1.36, 0.645], 0.026), line(u, v, 1.19, 0.545, 1.255, 0.51, 0.026))
      : min(path(u, v, [-0.795, -0.65, -0.795, -0.48, -0.74, -0.43, -0.6, -0.415, -0.29, -0.392, -0.255, -0.36, -0.29, -0.328, -0.45, -0.32, -0.485, -0.285, -0.44, -0.25, -0.36, -0.235, 0.14, -0.235], 0.023),
        line(u, v, -0.65, -0.515, -0.65, -0.645, 0.026), line(u, v, -0.46, -0.515, -0.46, -0.645, 0.026), line(u, v, -0.295, -0.515, -0.295, -0.645, 0.026), path(u, v, [-0.155, -0.645, -0.155, -0.5, -0.115, -0.44, -0.06, -0.43], 0.024))), 2, 0.01);
});
found('keylabs-november-fog', 'body cloud line', {}, metal((u, v) => {
  sunk(min(disc(u - 0.135, v - 0.1, 0.097), disc(u - 0.26, v - 0.2, 0.137), disc(u - 0.39, v - 0.165, 0.095), disc(u - 0.48, v - 0.087, 0.083), rect(u - 0.31, v - 0.08, 0.175, 0.077),
    disc(u + 0.335, v + 0.302, 0.105), disc(u + 0.21, v + 0.18, 0.155), disc(u + 0.04, v + 0.22, 0.115), disc(u - 0.02, v + 0.304, 0.103), rect(u + 0.155, v + 0.3, 0.18, 0.107)), 1);
  sunk(min(path(u, v, [-0.525, 0.1, -0.3, 0.29, -0.22, 0.375, -0.13, 0.405, -0.04, 0.375, 0.06, 0.265], 0.023), path(u, v, [-0.52, 0.255, -0.43, 0.35, -0.36, 0.362, -0.29, 0.31], 0.022),
    fir(u, v, -0.11, -0.03, [0.33, 0.1, 0.1, 0.21, 0.13, 0.125]), dashes(u, v, [-0.42, 0.03, 0.03, 0.215, -0.105, 0.04, 0.4, -0.255, 0.04, 0.275, -0.355, 0.08], 0.021)), 2, 0.01);
}), { wide: FOG_ENTER, list: [
  ['November Fog', { body: anod('#57514a'), cloud: { c: '#aab7b1', matte: true }, line: '#d0d0ce' }, 'Aluminium or brass, enamel', 133],
  ['November Fog 2.25u', { body: anod('#57514a'), cloud: { c: '#aab7b1', matte: true }, line: '#d0d0ce' }, 'Aluminium or brass, enamel', 153],
] });

// --- HIBI: November Fog Owl ------------------------------------------------
// The face of an owl in fine engraved outlines: its brow is a fir between two birds, its eyes are filled with enamel that glows.
found('hibi-november-fog-owl', 'body line eye', {}, metal((u, v) => {
  const x = abs(u); if (x > 0.5 || v > 0.55 || v < -0.58) return;
  const out = v > 0.12 || (x < 0.13 && v > -0.09) ? min(poly(x, v, [-0.1, 0.5, 0.025, 0.5, 0.075, 0.41, 0.026, 0.415, 0.026, 0.385, 0.09, 0.295, 0.026, 0.305, 0.026, 0.275, 0.105, 0.18, 0.026, 0.195, 0.026, 0.155, 0.12, 0.045, 0.028, 0.07, 0.028, -0.07, -0.1, -0.07]),
    poly(x, v, [0.37, 0.33, 0.33, 0.345, 0.28, 0.32, 0.25, 0.26, 0.2, 0.22, 0.185, 0.165, 0.21, 0.155, 0.235, 0.2, 0.32, 0.235, 0.29, 0.265, 0.31, 0.3, 0.37, 0.31])) : 1;
  const eye = min(abs(poly(x, v, [0.43, 0.1, 0.35, 0, 0.25, -0.06, 0.11, -0.095, 0.02, -0.24, 0.095, -0.32, 0.11, -0.3, 0.07, -0.235, 0.09, -0.22, 0.16, -0.285, 0.25, -0.31, 0.35, -0.285, 0.42, -0.21, 0.45, -0.08, 0.415, 0.03, 0.445, 0.09])),
    path(x, v, [0.39, -0.03, 0.392, -0.11, 0.365, -0.18, 0.31, -0.225, 0.25, -0.24, 0.18, -0.22, 0.125, -0.16], 0));
  sunk(min(abs(out) - 0.011, min(eye, abs(poly(x, v, [-0.1, -0.3, 0, -0.3, 0.075, -0.385, 0, -0.535, -0.1, -0.535]))) - 0.013), 1, 0.015);
  sunk(poly(x, v, [0.325, -0.07, 0.335, -0.11, 0.305, -0.165, 0.24, -0.185, 0.19, -0.145, 0.26, -0.11]), 2, 0.02);
}), { list: [['November Fog', { body: shiny('#d9dadb'), line: '#3a3a3d', eye: glows('#93cbc5', '#8ff0e4') }, 'Aluminium or brass, enamel that glows']] });

// --- HIBI: November Fog Tree -----------------------------------------------
// A forest without any drawing of a tree: ten round grooves of different widths run from the back edge to the front like trunks in the fog.
const TRUNKS = [-0.565, 0.03, -0.445, 0.04, -0.31, 0.05, -0.155, 0.06, 0, 0.05, 0.14, 0.04, 0.25, 0.031, 0.355, 0.029, 0.457, 0.029, 0.565, 0.029];
found('hibi-november-fog-tree', 'body groove', {}, metal((u) => {
  const r = above(); let d = 1e9;
  for (let i = 0; i < TRUNKS.length; i += 2) d = min(d, hypot(u - TRUNKS[i], r) - TRUNKS[i + 1]);
  carve(d, 0.012, 1);
}), { list: [['November Fog', { body: anod('#615a52'), groove: anod('#3a342e') }, 'Aluminium or brass']] });

/** The eight round petals of HIBI's sign, which is on the back of their caps. */
const petals = (x, y) => { const a = atan2(y, x), w = PI / 4, b = (floor(a / w) + 0.5) * w; return min(line(x, y, 0, 0, 0.112 * cos(b), 0.112 * sin(b), 0.036), hypot(x, y) - 0.105); };
const hibi = (m) => (x, y, z) => { if (y > 0.7 && z < 0.7 && abs(x) < 0.3) carve(max(petals(x, z - 0.38), -dist() - 0.03), 0.012, m); };

// --- HIBI: NTD ---------------------------------------------------------------
// Two cartridges for old games consoles, with the slot for their contacts on the front. The grey one has notched rails on both
// sides and a sunken grip, the purple one a lid with a long button under it and five vents on each side.
const port = (x, y, z, m) => { if (y < -0.6 && z > 0.7) { const d = dist(); carve(max(rect(x, z - 0.86, 0.56, 0.085), -d - 0.03), 0.01, m); carve(max(rect(x, z - 0.86, 0.5, 0.032, 0.03), -d - 0.09), 0.01, m + 1); } };
found('hibi-ntd', 'body port slot sign line', {}, metal((u, v) => {
  const x = abs(u);
  sunk(x - 0.48, 0, 0.018);
  sunk(rect(u, v - 0.49, 0.415, 0.26, 0.05), 0, 0.022 + 0.05 * clamp((v - 0.23) / 0.5));
  flat(max(edge(rect(u, v - 0.49, 0.415, 0.26, 0.05), 0.014), v - 0.7), 4);
  sunk(rect(u, v + 0.56, 0.42, 0.4, 0.05), 0, 0.018 + 0.075 * clamp((v + 0.78) / 0.6));
  sunk(rect(u, v + 0.36, 0.17, 0.165), 0, 0.018 + 0.075 * clamp((v + 0.78) / 0.6) + 0.045 * clamp((v + 0.53) / 0.33));
  flat(min(max(edge(rect(u, v + 0.56, 0.42, 0.4, 0.05), 0.017), -v - 0.72), max(abs(x - 0.17) - 0.014, abs(v + 0.34) - 0.17)), 4);
  sunk(x > 0.3 ? abs(x - 0.488) - 0.017 : 1, 4, 0.055);
  sunk(max(abs(v - 0.275 * max(-2, min(2, round(v / 0.275)))) - 0.021, 0.488 - x), 4, 0.06);
}, { sides: (x, y, z) => { port(x, y, z, 1); hibi(3)(x, y, z); } }), {
  shapes: { purple: { of: (name) => name === 'Purple', map: metal((u, v) => {
    const x = abs(u);
    sunk(rect(u, v - 0.3, 0.515, 0.37, 0.06), 0, 0.02 + 0.035 * clamp((v + 0.07) / 0.74));
    sunk(max(abs(x - 0.39) - 0.018, 0.4 - abs(v - 0.3)), 4, 0.045);
    flat(edge(rect(u, v - 0.3, 0.515, 0.37, 0.06), 0.016), 4);
    flat(edge(rect(u, v + 0.335, 0.34, 0.078, 0.075), 0.016), 4);
    sunk(rect(u, v + 0.335, 0.34, 0.078, 0.075), 0, 0.035 + 0.3 * max(0, v + 0.335));
    sunk(max(abs(x - 0.135) - 0.014, abs(v + 0.335) - 0.07), 4, 0.08);
  }, { sides: (x, y, z) => {
    port(x, y, z, 1); hibi(3)(x, y, z);
    if (abs(x) > 0.5 && y > 0.3) { const v = y - 0.55, w = v - 0.08 * max(-2, min(2, round(v / 0.08))); carve(max(abs(w) - 0.02, 0.565 - abs(x), 0.83 - z, -dist() - 0.045), 0.008, 4); }
  } }) } },
  list: [
    ['Grey', { body: anod('#747a89'), port: '#5c5b55', slot: '#26262b', sign: '#3f1a75', line: anod('#3f434f') }, 'Anodised aluminium, enamel', 155],
    ['Purple', { body: anod('#7d38b0'), port: '#5c5b55', slot: '#26262b', sign: '#2a2d35', line: anod('#421563') }, 'Anodised aluminium, enamel', 224],
  ] });

// --- Monokei: NTD ------------------------------------------------------------
// A games console in white: a raised flap for the cartridge across the middle, and in front of it two bands that run down to the
// foot, each with a purple switch.
found('monokei-ntd', 'body switch print', {}, metal(() => {}, { sides: (x, y, z) => {
  const v = y - 0.05, a = abs(x) - 0.267;
  if (y < 0) add(max(min(abs(a) - 0.172, rect(a, v + 0.325, 0.205, 0.08, 0.03)), dist() - 0.026, v + 0.1), 0);
  if (z < 0.85) return;
  sunk(rect(a, v + 0.325, 0.166, 0.058, 0.02), 1, -0.004);
  const r = above(), d = smax(rect(x, v - 0.17, 0.65, 0.29, 0.015), r - 0.095 + 0.22 * (v - 0.28) * (v - 0.28), 0.03);
  add(max(d, -r - 0.1), 0);
  paint(max(edge(rect(x, v - 0.175, 0.495, 0.1, 0.02), 0.013), 0.04 - r), 2);
  paint(max(rect(x - 0.435, v - 0.655, 0.115, 0.032, 0.02), abs(r) - 0.03), 2);
} }), { list: [['NTD', { body: coat('#e6e5e2'), switch: '#5d2f86', print: coat('#c9c8c6') }, 'White-coated metal']] });

// --- Salvun: Oblivion Git ------------------------------------------------------
// The red diamond of Git with its branching line left standing in the metal. The second one is sprinkled with grey all over.
found('salvun-oblivion-git', 'body red', {}, metal((u, v) => {
  const d = (abs(u) + abs(v + 0.015)) * 0.7071; if (d > 0.5) return;
  sunk(less(soft(u, v, [0, 0.445, 0.445, 0, 0, -0.475, -0.455, 0], 0.062),
    min(disc(u, v - 0.2, 0.082), disc(u - 0.21, v + 0.02, 0.082), disc(u, v + 0.24, 0.082), line(u, v, 0, 0.2, 0, -0.24, 0.036), line(u, v, 0, 0.2, 0.21, -0.02, 0.036), line(u, v, 0, 0.2, -0.26, 0.47, 0.042))), 1);
}, { high: 1.12 }), { list: [
  ['Git', { body: coat('#4b4b4c'), red: { c: '#dc3420', matte: true } }, 'Aluminium with cerakote, enamel'],
  ['Git Sprinkled', { body: { c: ['#474748', '#868b8e'], mix: 'spots', scale: 1.7, matte: true }, red: { c: '#dc3420', matte: true } }, 'Aluminium with cerakote, enamel'],
] });

/** The handwriting that giggles on the Enters of Olive and Olivia: three times "hi" in one stroke, whose last tail swings up. Its outline, to about 0.15 off. */
const HI = [-0.498, -0.2, -0.498, -0.14, -0.478, -0.04, -0.43, 0.048, -0.366, 0.132, -0.286, 0.212, -0.222, 0.252, -0.182, 0.256, -0.158, 0.232, -0.166, 0.192, -0.214, 0.128, -0.278, 0.04, -0.325, -0.062, -0.254, -0.016, -0.206, 0.012, -0.162, 0.018, -0.126, 0, -0.098, -0.048, -0.074, -0.154, 0.05, -0.058, 0.086, -0.008, 0.138, 0.036, 0.194, 0.056, 0.242, 0.048, 0.262, 0.016, 0.25, -0.04, 0.178, -0.136, 0.194, -0.16, 0.226, -0.17, 0.29, -0.144,
  0.402, -0.056, 0.466, -0.02, 0.494, -0.032, 0.494, -0.068, 0.466, -0.11, 0.37, -0.202, 0.298, -0.254, 0.226, -0.288, 0.17, -0.296, 0.114, -0.284, 0.066, -0.248, 0.034, -0.198, -0.03, -0.25, -0.086, -0.286, -0.134, -0.294, -0.174, -0.276, -0.198, -0.24, -0.222, -0.158, -0.35, -0.26, -0.406, -0.284, -0.45, -0.284, -0.482, -0.26];
const hihihi = (u, v) => {
  let d = max(abs(u) - 1.37, abs(v + 0.02) - 0.28);
  if (d > 0.15) return d;
  d = 1e9;
  for (let k = -1; k < 2; k++) { const x = u - 0.872 * k; if (abs(x) < 0.68) { const [a, b] = spun(x, v, -35, 0.318, 0.168); d = min(d, poly(x, v, HI) - 0.004, disc(a, b, 0.097, 0.066)); } }
  return d;
};

// --- HIBI: Olive -----------------------------------------------------------------
// A dark red dome of enamel bulges out of the middle, and grooves run round it in rings right up to the edge.
found('hibi-olive', 'body stone groove', {}, metal((u, v, x, y, z) => {
  const q = hypot(u, v + 0.01), k = max(0, round((q - 0.41) / 0.1));
  if (q > 0.33) sunk(abs(q - 0.41 - 0.1 * k) - 0.017, 2, 0.04);
  if (q < 0.42) { carve(max(q - 0.35, -above() - 0.05), 0.012, 0); add(max(ball(u, v + 0.01, z - 0.78, 0.415), q - 0.34), 1); }
}, { edge: 0.03, sides: hibi(2) }), { list: [['Olive', { body: anod('#8b8b6a'), stone: '#7a1410', groove: anod('#66674f') }, 'Anodised aluminium, enamel']] });

// --- HIBI: Olive Enter --------------------------------------------------------------
// The word "hihihi" by hand in white, with straight grooves across the whole key that keep clear of it.
found('hibi-olive-enter', 'body white groove', {}, longMetal((u, v) => {
  const t = hihihi(u, v), w = v + 0.015;
  sunk(max(abs(w - 0.135 * round(w / 0.135)) - 0.025, 0.115 - t), 2, 0.04);
  sunk(t, 1);
}, { edge: 0.03, sides: hibi(1) }), { list: [['Olive', { body: anod('#8f906e'), white: { c: '#d9d8d0', matte: true }, groove: anod('#66674f') }, 'Anodised aluminium, enamel']] });

// --- HIBI: Olivia --------------------------------------------------------------------
// A small flower of four petals, whose outline is repeated in fine grooves right up to the edge.
found('hibi-olivia', 'body groove', {}, metal((u, v) => {
  const a = abs(u), b = abs(v + 0.02), q = min(hypot(max(a - 0.1, 0), b) + max(0, 0.1 - a) * 0.3, hypot(a, max(b - 0.1, 0)) + max(0, 0.1 - b) * 0.3), k = max(0, round((q - 0.07) / 0.088));
  sunk(abs(q - 0.07 - 0.088 * k) - 0.019, 1, 0.035);
  sunk(hypot(a, b) - 0.03, 1, 0.03);
}, { edge: 0.03, sides: hibi(1) }), { list: [['Olivia', { body: anod('#ab8a72'), groove: anod('#836350') }, 'Anodised aluminium']] });

// --- HIBI: Olivia Enter ------------------------------------------------------------------
// The same "hihihi" in black, in a smooth pocket that follows it all round. Outside of that the whole top is cut into little pyramids.
found('hibi-olivia-enter', 'body black cut', {}, longMetal((u, v) => {
  const t = hihihi(u, v), p = 0.12, a = abs(u - p * round(u / p)), b = abs(v - p * round(v / p));
  carve(-above() - (t < 0.105 ? 0.04 : 0.9 * max(a, b)), 0.004, t > 0.105 && max(a, b) > 0.036 ? 2 : 0);
  sunk(t, 1, 0.075);
}, { edge: 0.03, sides: hibi(2) }), { list: [['Olivia', { body: anod('#b8977f'), black: { c: '#26262b', matte: true }, cut: anod('#a07f6b') }, 'Anodised aluminium']] });

// --- RAMA WORKS: Olivia++ hihihi Enter ------------------------------------------------------
// The handwritten "hihihi" cut deep into the mirror of the top, without any color in it.
found('rama-olivia-plus-plus-hihihi-enter', 'body cut floor', {}, longMetal((u, v) => {
  const t = hihihi(u, v);
  sunk(t, 2, 0.06);
  flat(edge(t - 0.012, 0.018), 1);
}), { list: [['Rose PVD', { body: shiny('#a07964'), cut: shiny('#f6d2bf'), floor: shiny('#734f40') }, 'Metal with a rose PVD coat']] });

// --- RAMA WORKS: Oni ------------------------------------------------------------------------
// A flower with five petals and two stalks, drawn with a thick black pen.
found('rama-oni', 'body ink', {}, metal((u, v) => {
  if (abs(u) > 0.45 || abs(v) > 0.62) return;
  sunk(min(disc(u - 0.005, v - 0.13, 0.09), poly(u, v, [-0.02, 0.06, 0.04, 0.06, 0.09, -0.18, -0.01, -0.16]),
    path(u, v, [-0.04, 0.2, -0.12, 0.31, -0.155, 0.43, -0.13, 0.475, -0.05, 0.505, 0.05, 0.505, 0.115, 0.49, 0.125, 0.42, 0.1, 0.31, 0.05, 0.2], 0.021),
    path(u, v, [0.06, 0.19, 0.12, 0.29, 0.2, 0.34, 0.285, 0.365, 0.335, 0.3, 0.345, 0.22, 0.31, 0.13, 0.235, 0.055], 0.021), path(u, v, [0.08, 0.12, 0.2, 0.065, 0.28, 0, 0.325, -0.055, 0.31, -0.11, 0.25, -0.19, 0.18, -0.235, 0.13, -0.21, 0.07, -0.13, 0.03, -0.02], 0.021),
    path(u, v, [-0.07, 0.19, -0.17, 0.27, -0.27, 0.3, -0.34, 0.27, -0.355, 0.2, -0.33, 0.08, -0.27, -0.02], 0.021), path(u, v, [-0.06, 0.07, -0.16, 0.03, -0.265, -0.04, -0.28, -0.11, -0.24, -0.17, -0.16, -0.24, -0.11, -0.26, -0.07, -0.23, -0.03, -0.14, 0, 0], 0.021),
    path(u, v, [0.015, -0.15, -0.005, -0.3, -0.03, -0.42, -0.07, -0.53], 0.02), path(u, v, [0.055, -0.17, 0.08, -0.3, 0.08, -0.42, 0.05, -0.55], 0.02)), 1);
}), { list: [['White with black', { body: coat('#eeece8'), ink: '#232326' }, 'Aluminium with a white coat, enamel']] });

// --- RAMA WORKS: Oni Enter ---------------------------------------------------------------------
// A word in Japanese letters across the key, "aru hyuma" (アル・ヒューマ).
found('rama-oni-enter', 'body ink', {}, longMetal((u, v) => {
  if (abs(u) > 1.75 || abs(v) > 0.4) return;
  sunk(u < -0.6 ? min(path(u, v, [-1.6, 0.22, -1.2, 0.2, -1.26, 0.13, -1.34, 0.05], 0.035), path(u, v, [-1.475, 0.1, -1.48, 0, -1.53, -0.1, -1.62, -0.175], 0.035),
    path(u, v, [-0.995, 0.2, -1, 0.05, -1.04, -0.08, -1.12, -0.195], 0.035), path(u, v, [-0.84, 0.195, -0.855, -0.2, -0.75, -0.14, -0.665, -0.05], 0.035))
    : min(disc(u + 0.475, v + 0.01, 0.06), path(u, v, [-0.24, 0.185, -0.25, -0.15, -0.24, -0.195, -0.19, -0.215, 0.05, -0.215], 0.035), line(u, v, -0.24, 0, 0.045, 0.095, 0.035),
      path(u, v, [0.26, 0.01, 0.48, 0, 0.445, -0.22], 0.034), line(u, v, 0.2, -0.225, 0.55, -0.235, 0.036), line(u, v, 0.7, -0.04, 1.09, -0.05, 0.04),
      path(u, v, [1.22, 0.1, 1.635, 0.09, 1.55, -0.03, 1.44, -0.15], 0.036), path(u, v, [1.3, -0.06, 1.4, -0.17, 1.51, -0.28], 0.038)), 1);
}), { list: [['White with black', { body: coat('#eeece8'), ink: '#232326' }, 'Aluminium with a white coat, enamel']] });
