// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, carve, paint, dist, clamp, smax, limb } from '../../render/sdf.js';
import { sink } from '../models/models14.js';
import { metal, longMetal, sunk, above, arc, path, edge, less, disc, line, poly, rect, anod, shiny, coat, glows } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, PI } = Math;

// --- Salvun: Motif Enter -----------------------------------------------------------------------------
// A wide eye: a salmon lozenge with a ridge along its middle lies on a green key whose top runs in waves from front to back.

found('salvun-motif-enter', 'body lid rim white pupil', {}, longMetal((u, v) => {
  carve(-(0.075 + 0.075 * cos((2 * PI * u) / 0.56) + above()) * 0.76, 0.02, 0);
  const lid = hypot(u, abs(v + 0.02) + 2.342) - 2.98, r = hypot(u, v + 0.02), R = above();
  if (lid > 0.3) return;
  add(smax(smax(lid, R - 0.17 + abs(v + 0.02) * 0.12, 0.05), -0.2 - R, 0.02) * 0.95, 1);
  carve(max(r - 0.52, 0.02 - R), 0.02, 2);
  add(smax(r - 0.42, hypot(r, R + 1.35) - 1.53, 0.04), 3);
  paint(max(r - 0.19, -R), 4);
}, { wx: 0.68, wy: 0.83, cy: 0.1, high: 1.02, tilt: 0.02, dish: 0, edge: 0.03, corner: 0.05 }), { list: [
  ['Green and salmon', { body: coat('#1d8049'), lid: coat('#f0998a'), rim: '#16382a', white: '#efe6dd', pupil: '#3a3d42' }, 'Aluminium, brass and polycarbonate'],
] });

// --- RAMA WORKS: Dandy -------------------------------------------------------------------------------
// Four cream petals in a cross, each a drop that points to the middle: the clover of GMK Dandy.
found('rama-dandy', 'body petal', {}, metal((u, v) => {
  const p = abs(u + v) * 0.7071 - 0.166, q = abs(u - v) * 0.7071 - 0.166;
  sunk(min(hypot(p, q) - 0.132, rect(p + 0.066, q + 0.066, 0.066, 0.066)), 1);
}), { list: [['Dandy', { body: anod('#769480'), petal: '#e9e3dc' }, 'Aluminium, enamel']] });

// --- Salvun: ZX --------------------------------------------------------------------------------------
// A home computer as a key: a dark hood with the four slanting stripes sits on a clear base, which shows as a
// grooved rim behind it and in the grille below its front edge.
const zxBody = (x, y, z, inset, roof) => {
  const sx = (abs(x) - 1 + 0.215 * z + inset) * 0.97, sy = (abs(y - 0.11 * z) - 1 + 0.16 * z + inset) * 0.96;
  return smax(smax(smax(sx, sy, 0.05), (z - roof) * 0.99, 0.2), -z, 0.03);
};
found('salvun-zx', 'body hood groove red yellow green cyan', {}, (x, y, z) => {
  begin();
  const far = zxBody(x, y, z, 0, 1.41);
  if (far > 0.35) return far * 0.98 - 0.02;
  const hood = smax(0.848 + 0.163 * y - z, y - 0.7, 0.32) * 0.95, X = abs(x);
  add(smax(far, -hood, 0.03), 0);
  if (y > 0.6 && z > 0.8) for (const g of [0.09, 0.27, 0.45]) carve(limb(X, y, z, g, 0.94, 1.03, g, 0.93, 1.5, 0.05), 0.015, 2);
  if (z < 0.6) return dist();
  add(max(zxBody(x, y, z, 0.07, 1.3), hood - 0.03), 0);
  if (y < -0.3) for (const g of [0.082, 0.246]) carve(limb(X, y, z, g, -0.72, 0.74, g, -0.6, 1.2, 0.052), 0.015, 2);
  const gap = max(rect(x, z - 0.9, 0.5 + (0.93 - z) * 0.17, 0.237, 0.03), y + 0.3);
  add(max(zxBody(x, y, z, 0.02, 1.355 + 0.043 * y), hood, -gap), 1);
  if (z > 1.2) { const s = x - 0.39 * (y - 0.09); for (let i = 0; i < 4; i++) sink(max(abs(s - 0.147 * (i - 1.5)) * 0.93 - 0.045, abs(y - 0.09) - 0.195), 0.02, 3 + i); }
  return dist();
}, { step: 0.7, list: [
  ['Black', { body: { c: '#404247', clear: 0.45 }, hood: coat('#4c4d50'), groove: '#26272a', red: '#d6301f', yellow: '#d8cb3c', green: '#5fce3a', cyan: '#22cfd0' }, 'Powder-coated aluminium, clear polycarbonate'],
] });

// --- RAMA WORKS: Darling --------------------------------------------------------------------------
// A strand of DNA in blue and red. RAMA's other cap for the set shows the emblem of the series, so it is left out.
const HELIX = [0.25, 0.43, 0.25, 0.4, -0.255, 0.115, -0.255, -0.1, -0.09, -0.195], STUB = [-0.25, 0.43, -0.25, 0.4, -0.095, 0.313];
found('rama-darling', 'body blue red', {}, metal((u, v) => {
  sunk(min(path(-u, -v, HELIX, 0.029), path(u, v, STUB, 0.029), rect(u, v, 0.135, 0.028, 0.01)), 1);
  sunk(min(path(u, v, HELIX, 0.029), path(-u, -v, STUB, 0.029), rect(u, abs(v) - 0.097, 0.088, 0.028, 0.01)), 2);
}), { list: [['RAMA Helix', { body: coat('#f0eeea'), blue: '#24409a', red: '#c9252b' }, 'White metal, enamel']] });

/** HIBI's flower, pressed into the back. */
const hibi = (x, y, z) => {
  if (y < 0.6 || z > 0.75) return;
  const a = atan2(z - 0.36, x), r = hypot(x, z - 0.36), b = abs(((a / (2 * PI)) * 8 + 8) % 1 - 0.5) * (PI / 4);
  carve(max(disc(r * cos(b) - 0.12, r * sin(b), 0.055, 0.036), 0.93 - y - 0.19 * z), 0.015, 0);
};

// --- HIBI: Darling Horn ------------------------------------------------------------------------------
// A red horn like a shark's fin stands on a white key, wide behind and coming to a point in front, where a V-shaped step runs round it.
const hornKey = metal((u, v) => {
  sunk(poly(u, v, [-0.9, -0.38, -0.5, -0.255, -0.25, -0.19, 0, -0.62, 0.25, -0.19, 0.5, -0.255, 0.9, -0.38, 0.9, -1.3, -0.9, -1.3]), 0, 0.045);
}, { sides: hibi });
found('hibi-darling-horn', 'body horn', {}, (x, y, z) => {
  const d = hornKey(x, y, z), v = y - 0.05, s = clamp(0.53 - v), w = 0.33 * (1 - s * s) + 0.015, out = max((abs(x) - w) * 0.85, v - 0.53, -0.48 - v);
  if (out > 0.5 || z < 0.8) return d;
  const h = 1.04 + 0.7 * (1 - s ** 2.3), a = clamp((abs(x) - 0.028) / max(w - 0.028, 0.02)), k = (1 - a) ** 1.6, slope = ((1.1 * (h - 1)) / max(w, 0.05)) * (0.3 + 1.2 * k);
  add(max((z - 1.04 - (h - 1.04) * k - 0.03) / hypot(1, slope, 1), out, 0.95 - z), 1);
  return min(d, dist());
}, { step: 0.7, list: [['White', { body: coat('#f0eeea'), horn: anod('#cf2a2f') }, 'Aluminium, white e-coat and red anodised']] });

// --- RAMA WORKS: Deep Navy ---------------------------------------------------------------------------
// RAMA's fat X with round ends, a deep white pocket in a navy key.
found('rama-deep-navy', 'body white', {}, metal((u, v) => {
  sunk(line(abs(u), abs(v), 0, 0, 0.312, 0.325, 0.158), 1, 0.08);
}), { list: [['Navy', { body: anod('#2d3350'), white: '#f0eeea' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Deepwell Technik --------------------------------------------------------------------
// The head of a machine from the side, looking right: a wheel for a brain, plugs on the skull, and gaps for the eye and the jaw.
const FACE = [0.2, 0, 0.35, -0.12, 0.39, -0.2, 0.385, -0.228, 0.32, -0.235, 0.32, -0.282, 0.205, -0.282, 0.205, -0.444, 0, -0.444, -0.03, -0.43, -0.048, -0.39, -0.048, -0.2];
const TECHNIK = '#ddd6ec';
found('rama-deepwell-technik', 'body head', {}, metal((u, v) => {
  if (hypot(u, v) > 0.6) return;
  let d = min(hypot(u - 0.015, v - 0.02) - 0.31, poly(u, v, FACE), line(u, v, -0.075, 0.3, -0.075, 0.43, 0.024), line(u, v, 0.1, 0.28, 0.1, 0.378, 0.024), line(u, v, -0.25, 0.135, -0.345, 0.135, 0.025), line(u, v, -0.2, -0.053, -0.38, -0.053, 0.027));
  d = max(d, 0.024 - abs(hypot(u - 0.015, v - 0.03) - 0.05), 0.031 - line(u, v, 0.28, -0.07, 0.6, -0.07, 0.03));
  d = less(less(d, max(abs(v - 0.022) - 0.019, u + 0.22)), max(abs(u - 0.003) - 0.018, 0.285 - v));
  for (let i = 0; i < 4; i++) { const c = [0.14, 0, 0.099, 0.099, 0, 0.14, -0.099, 0.099], p = c[2 * i], q = c[2 * i + 1]; d = max(d, 0.03 - hypot(u - 0.015 - p, v - 0.03 - q), 0.03 - hypot(u - 0.015 + p, v - 0.03 + q)); }
  sunk(min(d, poly(u, v, [0.262, -0.045, 0.335, -0.045, 0.352, -0.097, 0.262, -0.097, 0.24, -0.07]), poly(u, v, [0.243, -0.313, 0.355, -0.313, 0.355, -0.37, 0.33, -0.43, 0.285, -0.465, 0.243, -0.475])), 1);
}), { list: [
  ['Red', { body: anod('#8e3b41'), head: TECHNIK }, 'Aluminium, enamel', 182],
  ['Black', { body: anod('#3c3e42'), head: TECHNIK }, 'Aluminium, enamel', 128],
] });

// --- RAMA WORKS: Deku Plus Ultra Enter ---------------------------------------------------------------
// The words PLUS ULTRA in broad pale letters on a red Enter.
const bar2 = (u, v, a, b, c, d, r = 0.012) => rect(u - (a + b) / 2, v - (c + d) / 2, (b - a) / 2, (d - c) / 2, r);
const letterU = (u, v, a) => less(min(bar2(u, v, a, a + 0.335, -0.285, 0.1, 0.09), bar2(u, v, a, a + 0.335, -0.1, 0.245)), bar2(u, v, a + 0.125, a + 0.215, -0.165, 0.4, 0.035));
const letterL = (u, v, a) => min(bar2(u, v, a, a + 0.153, -0.277, 0.248), poly(u, v, [a, -0.277, a + 0.222, -0.277, a + 0.242, -0.14, a + 0.1, -0.155]));
const PLUS = [
  [-1.68, -1.31, (u, v) => less(min(bar2(u, v, -1.675, -1.53, -0.268, 0.258), bar2(u, v, -1.675, -1.4, -0.1, 0.255), bar2(u, v, -1.56, -1.325, -0.1, 0.255, 0.08)), bar2(u, v, -1.532, -1.437, 0.015, 0.135, 0.025))],
  [-1.28, -1.03, (u, v) => letterL(u, v, -1.275)], [-0.99, -0.65, (u, v) => letterU(u, v, -0.99)],
  [-0.6, -0.31, (u, v) => poly(u, v, [-0.53, 0.24, -0.315, 0.24, -0.315, 0.113, -0.447, 0.113, -0.447, 0.05, -0.38, 0.05, -0.33, 0.025, -0.315, -0.03, -0.315, -0.23, -0.34, -0.28, -0.39, -0.297, -0.597, -0.292, -0.597, -0.165, -0.46, -0.165, -0.46, -0.1, -0.53, -0.1, -0.58, -0.07, -0.597, -0.02, -0.597, 0.17, -0.575, 0.22])],
  [-0.12, 0.23, (u, v) => letterU(u, v, -0.115)], [0.3, 0.55, (u, v) => letterL(u, v, 0.3)],
  [0.54, 0.83, (u, v) => min(bar2(u, v, 0.54, 0.825, 0.113, 0.242), bar2(u, v, 0.607, 0.757, -0.29, 0.2))],
  [0.9, 1.27, (u, v) => less(min(bar2(u, v, 0.905, 1.057, -0.285, 0.245), bar2(u, v, 0.905, 1.15, -0.09, 0.245), bar2(u, v, 1, 1.247, -0.015, 0.245, 0.08), poly(u, v, [1.08, -0.02, 1.21, -0.02, 1.25, -0.07, 1.267, -0.277, 1.142, -0.277, 1.125, -0.1])), bar2(u, v, 1.057, 1.13, 0.03, 0.125, 0.03))],
  [1.31, 1.66, (u, v) => less(less(min(bar2(u, v, 1.313, 1.653, -0.275, 0.1), bar2(u, v, 1.313, 1.653, -0.1, 0.252, 0.08)), bar2(u, v, 1.437, 1.53, -0.055, 0.132, 0.035)), bar2(u, v, 1.437, 1.53, -0.5, -0.165))],
];
found('rama-deku-plus-ultra-enter', 'body letters', {}, longMetal((u, v) => {
  if (abs(v) > 0.4) return;
  for (const [a, b, d] of PLUS) if (u > a - 0.05 && u < b + 0.05) sunk(d(u, v), 1, 0.02);
}, { wx: 0.63 }), { list: [['Red', { body: anod('#c04643'), letters: '#d9d9da' }, 'Aluminium']] });

// --- RAMA WORKS: Demon Sword -------------------------------------------------------------------------
// A flame that licks up out of two broken rings, with four small diamonds in the wave at its foot, all milled into polished gold.
const FLAME = [0.34, -0.06, 0.28, -0.135, 0.22, -0.06, 0.12, 0.01, 0.02, 0.04, -0.038, 0.07, -0.02, 0.105, 0.06, 0.098, 0.12, 0.105, 0.146, 0.15, 0.13, 0.24, 0.095, 0.31, 0.06, 0.335, 0.043, 0.285, 0, 0.35, -0.03, 0.37, -0.042, 0.345, -0.01, 0.3, 0.02, 0.24, 0.035, 0.18, 0, 0.15, -0.1, 0.125, -0.17, 0.09, -0.2, 0.03, -0.185, -0.04, -0.15, -0.055, -0.08, -0.04, 0, -0.042, 0.06, -0.07, 0.12, -0.14, 0.155, -0.23, 0.14, -0.3, 0.09, -0.345, 0.15, -0.36, 0.24, -0.3, 0.32, -0.19];
found('rama-demon-sword', 'body cut', {}, metal((u, v) => {
  if (hypot(u, v) > 0.66) return;
  const a = arc(u, v, 0, -0.02, 0.44, -239, 59, 0.03), b = min(arc(u, v, 0, -0.015, 0.345, 121, 212, 0.028), arc(u, v, 0, -0.015, 0.337, -30, 60, 0.028), arc(u, v, 0, -0.015, 0.368, 206, 330, 0.022));
  const hook = path(u, v, [-0.285, -0.19, -0.25, -0.145, -0.21, -0.135, -0.175, -0.16, -0.168, -0.2], 0.022);
  const wisp = poly(u, v, [-0.175, 0.56, -0.155, 0.5, -0.11, 0.44, -0.06, 0.4, -0.065, 0.37, -0.1, 0.363, -0.15, 0.39, -0.18, 0.45, -0.19, 0.52]) - 0.005;
  const p = abs(abs(u + v + 0.23) * 0.7071 - 0.05), q = abs(abs(u - v - 0.21) * 0.7071 - 0.05);
  sunk(min(a, b, hook, wisp, poly(u, v, FLAME), max(p, q) - 0.028), 1, 0.05);
}), { list: [['Gold PVD', { body: shiny('#b9a568'), cut: shiny('#776330') }, 'Brass with a gold PVD coat']] });

// --- RAMA WORKS: Devoted Concert Penlight ------------------------------------------------------------
// A light stick held up aslant, tube, ring and handle, in light blue enamel that glows in the dark.
found('rama-devoted-concert-penlight', 'body light', {}, metal((u, v) => {
  if (line(u, v, -0.35, -0.48, 0.34, 0.46, 0.16) > 0) return;
  sunk(min(
    poly(u, v, [-0.085, 0.01, 0.28, 0.522, 0.315, 0.528, 0.375, 0.492, 0.415, 0.44, 0.412, 0.415, 0.05, -0.08, 0.025, -0.09, -0.03, -0.06, -0.07, -0.02]),
    less(poly(u, v, [-0.185, -0.1, -0.13, -0.025, -0.108, -0.02, -0.07, -0.065, -0.01, -0.112, 0.014, -0.135, -0.035, -0.205, -0.06, -0.216, -0.12, -0.18, -0.17, -0.13]), line(u, v, -0.115, -0.105, -0.065, -0.145, 0.024)),
    less(poly(u, v, [-0.23, -0.14, -0.2, -0.145, -0.16, -0.2, -0.09, -0.25, -0.085, -0.275, -0.14, -0.31, -0.19, -0.37, -0.215, -0.44, -0.26, -0.5, -0.32, -0.54, -0.345, -0.54, -0.41, -0.49, -0.43, -0.45, -0.41, -0.38, -0.37, -0.33, -0.3, -0.28, -0.27, -0.23]), poly(u, v, [-0.21, -0.215, -0.15, -0.27, -0.22, -0.34, -0.26, -0.43, -0.335, -0.495, -0.39, -0.45, -0.355, -0.37, -0.27, -0.3]))), 1);
}), { list: [['Devoted, glow', { body: anod('#292b3e'), light: glows('#8cc6ea', '#4fd6e4') }, 'Aluminium, enamel that glows in the dark']] });

// --- RAMA WORKS: Devoted Rose ------------------------------------------------------------------------
// An open rose in ten lavender petals round a coiled heart.
const ROSE_PETALS = [
  [-0.045, 0.49, -0.02, 0.45, 0.03, 0.4, 0.1, 0.37, 0.16, 0.3, 0.185, 0.215, 0.15, 0.235, 0.08, 0.285, 0, 0.303, -0.05, 0.287, -0.1, 0.26, -0.15, 0.27, -0.175, 0.31, -0.16, 0.37, -0.1, 0.43],
  [-0.46, -0.01, -0.39, 0, -0.36, 0.05, -0.34, 0.15, -0.28, 0.23, -0.22, 0.26, -0.19, 0.235, -0.235, 0.15, -0.25, 0.03, -0.225, -0.08, -0.215, -0.16, -0.25, -0.205, -0.32, -0.19, -0.4, -0.12],
  [0.215, 0.2, 0.25, 0.255, 0.32, 0.27, 0.39, 0.255, 0.445, 0.215, 0.42, 0.15, 0.435, 0.08, 0.41, 0.01, 0.375, -0.01, 0.365, 0.04, 0.34, 0.1, 0.29, 0.14, 0.235, 0.17],
  [0.1, -0.305, 0.2, -0.295, 0.285, -0.24, 0.32, -0.16, 0.34, -0.08, 0.39, -0.045, 0.44, -0.1, 0.455, -0.17, 0.41, -0.25, 0.415, -0.32, 0.36, -0.32, 0.25, -0.36, 0.17, -0.385, 0.12, -0.35],
  [-0.225, -0.225, -0.15, -0.267, -0.03, -0.295, 0.04, -0.31, 0.085, -0.37, 0.09, -0.45, 0.04, -0.5, -0.02, -0.495, -0.075, -0.52, -0.085, -0.49, -0.065, -0.44, -0.1, -0.37, -0.17, -0.31],
  [-0.19, 0.095, -0.15, 0.2, -0.08, 0.225, 0, 0.263, 0.08, 0.23, 0.13, 0.17, 0.13, 0.125, 0.07, 0.155, -0.05, 0.167, -0.1, 0.14, -0.15, 0.09],
  [-0.19, 0.05, -0.12, 0.07, -0.08, 0.12, -0.06, 0.11, -0.07, 0.05, -0.1, -0.02, -0.08, -0.1, -0.02, -0.17, 0.04, -0.187, 0.02, -0.25, -0.04, -0.258, -0.12, -0.225, -0.175, -0.2, -0.165, -0.1, -0.19, -0.02],
  [0.18, 0.17, 0.21, 0.11, 0.31, 0.06, 0.325, 0, 0.29, -0.1, 0.26, -0.2, 0.2, -0.255, 0.12, -0.26, 0.08, -0.22, 0.1, -0.18, 0.15, -0.13, 0.168, -0.04, 0.152, 0.05, 0.162, 0.13],
  [-0.025, 0.035, 0.02, 0, 0.04, -0.06, 0.11, -0.115, 0.08, -0.145, 0.02, -0.145, -0.03, -0.1, -0.055, -0.03, -0.045, 0.02],
  [-0.01, 0.115, 0.05, 0.115, 0.1, 0.08, 0.115, 0, 0.115, -0.06, 0.08, -0.05, 0.05, 0.01, 0.01, 0.06, -0.01, 0.07],
];
found('rama-devoted-rose', 'body petal', {}, metal((u, v) => {
  if (hypot(u, v) > 0.58) return;
  let d = 1e9;
  for (const p of ROSE_PETALS) d = min(d, poly(u, v, p));
  sunk(d, 1);
}), { list: [['Devoted', { body: anod('#292b3e'), petal: '#a88ab4' }, 'Aluminium, enamel']] });

// --- HIBI: DMG Button --------------------------------------------------------------------------------
// The round button of a handheld console in wine red, with a curved gleam left bare in the enamel. R4 is lower and leans the other way.
const button = (u, v) => { sunk(less(hypot(u, v) - 0.485, arc(u, v, 0, 0, 0.365, 17, 79, 0.043)), 1); };
const DMG = { body: anod('#6c5f6b'), button: '#74113d' };
found('hibi-dmg-button', 'body button', {}, metal(button, { wx: 0.66, sides: hibi }), {
  shapes: { low: { map: metal(button, { wx: 0.68, high: 0.89, tilt: 0.14, sides: hibi }), of: (name) => name === 'R4' } },
  list: [['R1', DMG, 'Anodised aluminium, enamel'], ['R4', DMG, 'Anodised aluminium, enamel']],
});
