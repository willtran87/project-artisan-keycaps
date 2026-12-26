// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, dist, clamp } from '../../render/sdf.js';
import { paw } from '../parts.js';
import { metal, longMetal, sunk, flat, above, SA, arc, path, edge, less, word, disc, line, poly, rect, anod, shiny, coat, glows } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, PI } = Math;

/** Cut `d` into whatever surface is there, `deep` below it: also works on the sides. */
const skin = (d, m, deep = 0.035) => { const s = dist(); carve(max(d, -s - deep), 0.012, m); };
/** HIBI's mark, a flower of eight petals, in the middle of the back. */
const hibi = (x, y, z, m, deep = 0.04) => {
  if (y < 0.6 || z > 0.65 || abs(x) > 0.3) return;
  const w = z - 0.365, t = PI / 4, a = atan2(w, x), k = a - t * (floor(a / t) + 0.5), r = hypot(x, w);
  skin(line(r * cos(k), r * sin(k), 0.02, 0, 0.145, 0, 0.05), m, deep);
};

// --- RAMA WORKS: Finer Things --------------------------------------------
// A cut diamond seen from the side, in eight facets of turquoise enamel on a white cap.
found('rama-finer-things', 'body stone', {}, metal((u, v) => {
  const a = abs(u);
  if (a > 0.5 || abs(v) > 0.5) return;
  sunk(min(
    poly(a, v, [0.44, 0.182, 0.31, 0.312, 0.262, 0.175]), poly(a, v, [0.075, 0.338, 0.255, 0.338, 0.205, 0.19]),
    poly(u, v, [-0.14, 0.17, 0, 0.33, 0.14, 0.17]), poly(u, v, [-0.195, 0.122, 0.195, 0.122, 0, -0.45]),
    poly(a, v, [0.445, 0.13, 0.245, 0.122, 0.066, -0.4, 0.09, -0.4]),
  ), 1);
}), { list: [['White', { body: coat('#f0eeea'), stone: '#6fcfc3' }, 'Aluminium with a white coat, enamel']] });

// --- RAMA WORKS: First Love ----------------------------------------------
// A broken heart, drawn with one line that ends in the crack from both sides.
const CRACK = [-0.013, 0.235, -0.06, 0.02, 0.035, 0.02, 0, -0.15];
found('rama-first-love', 'body heart', {}, metal((u, v) => {
  if (abs(u) > 0.55 || abs(v) > 0.55) return;
  sunk(min(
    arc(u, v, -0.195, 0.13, 0.21, 30, 225, 0.034), arc(u, v, 0.195, 0.13, 0.21, -45, 105, 0.034),
    path(u, v, [-0.343, -0.018, 0, -0.41, 0.343, -0.018], 0.034), path(u, v, CRACK, 0.034), path(u, v, [0.14, 0.333, 0.155, 0.2, 0.12, 0.14], 0.034),
  ), 1);
}), { list: [['Lilac', { body: anod('#484168'), heart: '#836fe6' }, 'Anodised aluminium, enamel']] });

// --- Salvun: SA Fledgling -------------------------------------------------
// A little bird in flight with its eyes shut, and a heart in front of its beak: thin brown lines on a pink cap in SA profile.
const BIRD = [
  [-0.145, 0.14, -0.2, 0.23, -0.26, 0.29, -0.33, 0.32, -0.4, 0.29, -0.43, 0.24, -0.405, 0.1, -0.42, -0.03, -0.4, -0.14, -0.34, -0.23, -0.24, -0.29, -0.04, -0.34],
  [-0.425, 0.275, -0.48, 0.255, -0.435, 0.215], [-0.35, 0.25, -0.32, 0.22, -0.29, 0.235],
  [-0.2, 0.23, -0.16, 0.285, -0.08, 0.31, 0, 0.335, 0.09, 0.385, 0.17, 0.445, 0.21, 0.46, 0.24, 0.425, 0.225, 0.36, 0.16, 0.31],
  [-0.145, 0.14, -0.05, 0.21, 0.05, 0.225, 0.25, 0.24, 0.4, 0.25, 0.505, 0.28], [0.5, 0.23, 0.45, 0.165, 0.38, 0.137, 0.28, 0.13],
  [0.35, 0.085, 0.29, 0.033, 0.21, 0.017, 0.12, 0.05], [0.235, -0.025, 0.15, -0.058, 0, -0.06, 0.06, -0.135, 0.12, -0.26, 0.2, -0.44, 0.275, -0.56], [0.02, -0.375, 0.09, -0.41, 0.17, -0.485],
];
const TOES = [-0.27, -0.29, -0.22, -0.3, -0.12, -0.335, -0.07, -0.34];
found('salvun-sa-fledgling', 'body line', {}, metal((u, v) => {
  if (above() > 0.15) return;
  let d = min(disc(u + 0.545, v - 0.415, 0.032, 0.036), disc(u + 0.493, v - 0.43, 0.027, 0.036), poly(u, v, [-0.575, 0.4, -0.468, 0.415, -0.513, 0.35]));
  for (const p of BIRD) d = min(d, path(u, v, p, 0.022));
  for (let i = 0; i < 8; i += 2) d = min(d, line(u, v, TOES[i], TOES[i + 1], TOES[i] - 0.012, TOES[i + 1] - 0.07, 0.014));
  flat(d, 1);
}, SA), { list: [['Fledgling', { body: coat('#ee8fb5'), line: coat('#8a4b45') }, 'Metal with a pink coat, engraved']] });

// --- Asero Foundry: SA Fledgling Enter ------------------------------------
// "hella tight" in a brush script, cut into a dark slate blue Enter in SA profile without any other color.
const HELLA = [
  [-1.78, -0.07, -1.67, 0.05, -1.59, 0.18, -1.57, 0.14, -1.64, 0.01, -1.76, -0.21],
  [-1.74, -0.17, -1.64, -0.07, -1.53, -0.03, -1.51, -0.06, -1.56, -0.18, -1.53, -0.26, -1.46, -0.22, -1.36, -0.13, -1.25, -0.09, -1.18, -0.01, -1.2, 0.04, -1.25, 0.02, -1.33, -0.06, -1.38, -0.17, -1.35, -0.25, -1.25, -0.24, -1.13, -0.17],
  [-1.13, -0.17, -1.01, -0.06, -0.9, 0.07, -0.86, 0.19, -0.9, 0.21, -0.97, 0.13, -1.01, -0.02, -1.05, -0.17, -1.03, -0.25, -0.96, -0.23, -0.83, -0.14],
  [-0.83, -0.14, -0.72, -0.02, -0.63, 0.07, -0.58, 0.19, -0.62, 0.21, -0.68, 0.14, -0.74, -0.02, -0.78, -0.17, -0.75, -0.25, -0.68, -0.23, -0.57, -0.16],
  [-0.28, 0.01, -0.33, 0.03, -0.44, -0.02, -0.56, -0.15, -0.57, -0.22, -0.51, -0.23, -0.42, -0.18, -0.28, -0.04, -0.34, -0.16, -0.33, -0.24, -0.26, -0.25, -0.17, -0.16, -0.08, -0.07],
  [0.07, -0.09, 0.15, 0.03, 0.23, 0.13, 0.17, -0.02, 0.13, -0.17, 0.14, -0.23, 0.21, -0.21, 0.38, -0.09, 0.47, 0.03, 0.42, -0.07, 0.38, -0.19, 0.4, -0.25, 0.47, -0.22, 0.6, -0.15],
  [0.04, 0.03, 0.17, 0.06, 0.3, 0.06], [0.5, 0.115, 0.525, 0.14],
  [0.83, 0.05, 0.72, 0.04, 0.63, -0.06, 0.57, -0.15, 0.6, -0.18, 0.69, -0.15, 0.78, -0.07, 0.83, 0.04, 0.83, -0.14, 0.81, -0.28, 0.78, -0.42, 0.71, -0.47, 0.66, -0.44, 0.69, -0.35, 0.79, -0.24, 0.93, -0.14],
  [0.93, -0.14, 1, -0.09, 1.11, 0.04, 1.2, 0.18, 1.22, 0.14, 1.14, 0, 1.02, -0.21], [1.04, -0.17, 1.15, -0.06, 1.26, -0.03, 1.28, -0.06, 1.22, -0.18, 1.25, -0.26, 1.32, -0.23, 1.42, -0.1],
  [1.42, -0.1, 1.5, 0, 1.59, 0.13, 1.53, -0.02, 1.49, -0.17, 1.5, -0.23, 1.57, -0.21, 1.76, -0.06], [1.4, 0.03, 1.53, 0.06, 1.67, 0.06],
];
found('asero-sa-fledgling-enter', 'body word', {}, longMetal((u, v) => {
  if (above() > 0.12 || abs(v + 0.13) > 0.5) return;
  let d = 1e9;
  for (const p of HELLA) d = min(d, path(u, v, p, 0.034));
  sunk(d, 1, 0.06);
}, SA), { list: [['Fledgling', { body: coat('#3d4152'), word: coat('#23252f') }, 'Metal with a dark coat, engraved']] });

// --- HIBI: Fleuriste ------------------------------------------------------
// A small flower shop on gold: the walls and the frame of the awning are cut in, its three panels, the front and the step stand,
// and a purple flower is on the front. HIBI's own flower is on the back, in the same enamel.
const SHOP = [-0.05, 0.44, 0.3, 0.44, 0.36, 0.35, 0.435, 0.3, 0.435, 0.15, 0.385, 0.12, 0.385, 0.01, 0.31, 0.01, 0.31, -0.03, 0.365, -0.03, 0.365, -0.18, 0.31, -0.18, 0.31, -0.215, 0.385, -0.215, 0.385, -0.305, 0.435, -0.305, 0.435, -0.49, -0.05, -0.49];
const FRONT = [-0.05, 0.09, 0, 0.09, 0.08, 0.1, 0.145, 0.13, 0.19, 0.11, 0.255, 0.09, 0.255, -0.3, -0.05, -0.3];
found('hibi-fleuriste', 'body flower cut', { cut: 'body' }, metal((u, v) => {
  const a = abs(u);
  if (a > 0.6 || abs(v) > 0.6) return;
  const stand = min(poly(a, v, FRONT), rect(u, v + 0.395, 0.375, 0.035),
    poly(a, v, [-0.05, 0.38, 0.075, 0.38, 0.105, 0.19, 0.06, 0.155, 0, 0.145, -0.05, 0.145]), poly(a, v, [0.135, 0.38, 0.25, 0.38, 0.31, 0.3, 0.38, 0.255, 0.38, 0.18, 0.32, 0.15, 0.27, 0.145, 0.165, 0.19]));
  sunk(less(poly(a, v, SHOP), stand), 2, 0.045);
  const w = v + 0.11, k = atan2(w, u), t = PI / 3, b = k - t * round(k / t), r = hypot(u, w);
  sunk(less(line(r * cos(b), r * sin(b), 0, 0, 0.088, 0, 0.05), disc(u, w, 0.04)), 1);
}, { edge: 0.035, sides: (x, y, z) => hibi(x, y, z, 1) }), { list: [['Gold', { body: shiny('#c2b88c'), flower: '#6d2a62', cut: shiny('#877b52') }, 'Brass with a gold PVD coat, enamel']] });

// --- RAMA WORKS: Foundation -----------------------------------------------
// The mark of the set: an f and an i in five plain shapes, in orange, red, green, teal and pink.
const HOOK = [-0.445, -0.48, -0.445, 0, -0.43, 0.13, -0.385, 0.25, -0.305, 0.345, -0.19, 0.415, -0.05, 0.45, 0.13, 0.455, 0.13, 0.17, -0.04, 0.17, -0.115, 0.145, -0.16, 0.09, -0.178, 0, -0.178, -0.48];
found('rama-foundation', 'body orange red green teal pink', {}, metal((u, v) => {
  if (abs(u) > 0.55 || abs(v) > 0.6) return;
  sunk(poly(u, v, HOOK), 1);
  sunk(rect(u - 0.315, v - 0.32, 0.13, 0.14, 0.015), 2);
  sunk(disc(u - 0.005, v + 0.025, 0.122, 0.125), 3);
  sunk(rect(u - 0.003, v + 0.345, 0.127, 0.145, 0.015), 4);
  sunk(max(rect(u - 0.315, v + 0.19, 0.13, 0.3, 0.015), disc(u + 0.02, v - 0.0, 0.465, 0.53)), 5);
}), { list: [['Foundation', { body: anod('#514d4a'), orange: '#ee8b22', red: '#b84a2b', green: '#a8b06c', teal: '#2a727d', pink: '#dc9c84' }, 'Aluminium, enamel']] });

// --- Salvun: Fox ----------------------------------------------------------
// The print of a fox's paw, turned a little to the right: four toes with claws and the pad, all cut into copper.
const PAW = [
  [-0.255, 0.43, -0.265, 0.31, -0.205, 0.23, -0.17, 0.1, -0.2, -0.02, -0.27, -0.08, -0.37, -0.05, -0.425, 0.05, -0.4, 0.17, -0.33, 0.28],
  [0.03, 0.61, 0.01, 0.51, 0.055, 0.4, 0.055, 0.31, 0.02, 0.24, -0.05, 0.21, -0.13, 0.24, -0.19, 0.33, -0.18, 0.44, -0.11, 0.5, -0.04, 0.52],
  [0.38, 0.51, 0.35, 0.3, 0.31, 0.16, 0.24, 0.105, 0.16, 0.14, 0.115, 0.24, 0.135, 0.33, 0.2, 0.395, 0.28, 0.415],
  [0.46, 0.13, 0.42, 0.01, 0.435, -0.1, 0.4, -0.22, 0.3, -0.29, 0.22, -0.26, 0.18, -0.16, 0.2, -0.06, 0.27, 0.005, 0.36, 0.03],
  [0, -0.08, 0.045, -0.13, 0.05, -0.25, 0.085, -0.38, 0.16, -0.42, 0.205, -0.5, 0.18, -0.59, 0.11, -0.615, 0, -0.57, -0.12, -0.57, -0.22, -0.49, -0.33, -0.475, -0.39, -0.44, -0.4, -0.36, -0.35, -0.295, -0.24, -0.26, -0.14, -0.18, -0.07, -0.095],
];
found('salvun-fox', 'body paw', { paw: 'body' }, metal((u, v) => {
  if (abs(u) > 0.6) return;
  let d = 1e9;
  for (const p of PAW) d = min(d, poly(u, v, p));
  sunk(d, 1, 0.055);
}), { list: [['Copper', { body: anod('#bf8474'), paw: anod('#8f5a4f') }, 'Copper with a ceramic coat and a clear coat']] });

// --- HIBI: Frost Witch 2 --------------------------------------------------
// A flower of four pointed petals that stands out of the top with bevelled edges, with a drop of pale enamel in each petal. HIBI's mark is on the back.
const PETAL = [-0.35, -0.35, -0.35, 0.33, -0.2, 0.31, -0.08, 0.245, 0, 0.21, 0.08, 0.245, 0.2, 0.325, 0.385, 0.4, 0.4, 0.385, 0.325, 0.2, 0.245, 0.08, 0.21, 0, 0.245, -0.08, 0.31, -0.2, 0.33, -0.35];
found('hibi-frost-witch-2', 'body ice slope mark', { slope: 'body', mark: 'body' }, metal((u, v, x, y, z) => {
  const a = abs(u), b = abs(v);
  if (a > 0.5 || b > 0.5) return;
  const d = poly(a, b, PETAL) - 0.008, top = z - 1.115;
  add(max(d, (d + (z - 1.065)) * 0.72, top, 0.9 - z), d > -0.046 ? 2 : 0);
  const p = (a + b) * 0.7071 - 0.198, q = (a - b) * 0.7071;
  carve(max(hypot(p, abs(q) + 0.15) - 0.192, -top - 0.03), 0.01, 1);
}, { sides: (x, y, z) => hibi(x, y, z, 3) }), { list: [['Frost Witch', { body: anod('#403a69'), ice: '#e2e4ee', slope: anod('#7d75a8'), mark: anod('#29244a') }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Fuji Mount ----------------------------------------------
// A round field with Mount Fuji: dark ridge below, a snow cap in light blue above it.
const RIDGE = [-0.5, -0.29, -0.3, -0.165, -0.17, -0.08, -0.145, -0.135, -0.115, -0.1, -0.04, -0.155, 0.005, -0.15, 0.065, -0.08, 0.11, -0.08, 0.14, -0.115, 0.165, -0.08, 0.295, -0.165, 0.5, -0.29, 0.5, -0.6, -0.5, -0.6];
found('rama-fuji-mount', 'body navy snow', {}, metal((u, v) => {
  if (abs(u) > 0.5 || abs(v) > 0.5) return;
  const r = disc(u, v + 0.01, 0.393, 0.415);
  sunk(min(less(r, disc(u + 0.004, v + 0.01, 0.329, 0.345)), max(r, poly(u, v, RIDGE))), 1);
  sunk(poly(u, v, [-0.18, -0.03, -0.1, 0.04, -0.045, 0.092, 0.035, 0.092, 0.1, 0.02, 0.165, -0.025, 0.14, -0.05, 0.07, -0.035, 0.02, -0.09, -0.02, -0.11, -0.065, -0.09, -0.11, -0.055, -0.15, -0.065]), 2);
}), { list: [['Fuji', { body: anod('#8c7f97'), navy: { c: '#262d35', matte: true }, snow: '#aab2d8' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Fuji Pagoda ----------------------------------------------
// A pagoda of two storeys with swung roofs, in black lines on blue grey.
found('rama-fuji-pagoda', 'body line', {}, metal((u, v) => {
  const a = abs(u + 0.004);
  if (a > 0.5 || abs(v) > 0.5) return;
  sunk(min(
    path(a, v, [0, 0.36, 0.025, 0.285, 0.085, 0.21, 0.165, 0.165, 0.262, 0.145, 0.235, 0.09, 0.185, 0.057, 0, 0.057], 0.026), poly(u, v, [-0.024, 0.37, 0.024, 0.37, 0.05, 0.26, 0, 0.27, -0.055, 0.26]),
    line(a, v, 0.163, 0.05, 0.163, -0.07, 0.02), line(a, v, 0, -0.072, 0.16, -0.072, 0.022),
    path(a, v, [0.16, -0.075, 0.25, -0.09, 0.345, -0.068, 0.315, -0.135, 0.24, -0.19, 0, -0.19], 0.025),
    line(a, v, 0.213, -0.2, 0.213, -0.385, 0.02), line(a, v, 0.128, -0.2, 0.128, -0.375, 0.02), line(a, v, 0, -0.382, 0.21, -0.382, 0.021),
  ), 1);
}), { list: [['Fuji', { body: anod('#56626f'), line: coat('#1f222a') }, 'Anodised aluminium, enamel']] });

// --- HIBI: Future Funk ----------------------------------------------------
// Two sparkles where grooves cross, a big one behind on the right and a small one in front on the left. The grooves run on down the sides.
found('hibi-future-funk', 'body groove', { groove: 'body' }, metal(() => {}, { edge: 0.035, sides: (x, y, z) => {
  if (dist() > 0.12) return;
  const t = clamp(1 - z / 1.02), Y = y - 0.05 - 0.1 * t, X = x - 0.272, V = Y - 0.302, p = x + 0.385, q = Y + 0.505;
  const cross = (a, b, w, r) => { const c = w + r - abs(a), e = w + r - abs(b); return r - hypot(max(c, 0), max(e, 0)) - min(max(c, e), 0); };
  let d = z > 0.8 ? cross(X, V, 0.024, 0.24) : min(abs(X), abs(V)) - 0.024;
  if (z > 0.8) d = min(d, max(cross(p, q, 0.028, 0.11), abs(p) - 0.14, abs(q) - 0.14), poly(p, q, [-0.035, 0.12, 0.035, 0.12, 0.014, 0.515, -0.014, 0.515]), poly(q, p, [-0.035, 0.12, 0.035, 0.12, 0.014, 0.415, -0.014, 0.415]));
  d = min(d, max(abs(p) - 0.024, q + 0.1), max(abs(q) - 0.024, p + 0.1));
  skin(d, 1, 0.04);
  hibi(x, y, z, 1);
} }), { list: [['Future Funk', { body: shiny('#b5b8bc'), groove: anod('#83868b') }, 'Raw aluminium, polished outside']] });

// --- HIBI: Galaxy ---------------------------------------------------------
// A spiral galaxy in grooves on black, with a yellow core, a purple and a blue planet in round pockets and ten white stars. HIBI's mark is on the back in purple.
const ARMS = [
  [-0.44, 0.34, -0.3, 0.34, -0.15, 0.32, 0, 0.28, 0.15, 0.22, 0.28, 0.14, 0.37, 0.05, 0.41, -0.02, 0.427, -0.07], [-0.43, 0.045, -0.41, -0.03, -0.33, -0.12, -0.21, -0.21, -0.07, -0.28, 0.1, -0.335, 0.25, -0.36, 0.43, -0.365],
  [-0.4, 0.16, -0.34, 0.19, -0.24, 0.205, -0.12, 0.2, 0.02, 0.17, 0.15, 0.12, 0.25, 0.05, 0.305, -0.02, 0.294, -0.06, 0.217, -0.095, 0.096, -0.097, -0.035, -0.065, -0.145, -0.016, -0.19, 0.05], [0.154, 0, 0.19, -0.032, 0.205, -0.085],
  [0.414, -0.175, 0.326, -0.205, 0.206, -0.212, 0.053, -0.192, -0.112, -0.137, -0.243, -0.06, -0.305, 0.016, -0.285, 0.065, -0.221, 0.085, -0.128, 0.08],
];
const STARS = [-0.28, 0.46, -0.04, 0.4, 0.4, 0.4, 0.31, 0.25, 0.415, 0.15, -0.405, -0.19, -0.19, -0.35, -0.08, -0.49, 0.125, -0.46, 0.345, -0.485];
found('hibi-galaxy', 'body yellow purple blue white groove mark', { groove: 'body', mark: 'purple' }, metal((u, v) => {
  if (above() > 0.12 || abs(u) > 0.55 || abs(v) > 0.6) return;
  let d = min(disc(u - 0.21, v - 0.38, 0.068), disc(u + 0.355, v + 0.4, 0.088), max(disc(u, v, 0.095), -v - 0.25 * u)), s = 1e9;
  for (const p of ARMS) d = min(d, path(u, v, p, 0.02));
  sunk(d, 5, 0.045);
  for (let i = 0; i < 20; i += 2) s = min(s, (abs(u - STARS[i]) + abs(v - STARS[i + 1]) - 0.036) * 0.7071);
  sunk(s, 4, 0.012);
  const lid = above() + 0.012;                           // the planets stand in their pockets up to here
  add(max(disc(u, v, 0.064), -v - 0.25 * u, lid), 1);
  add(max(disc(u - 0.21, v - 0.38, 0.036), lid), 2);
  add(max(disc(u + 0.355, v + 0.4, 0.055), lid), 3);
}, { sides: (x, y, z) => hibi(x, y, z, 6) }), { list: [['Black', { body: anod('#303033'), yellow: '#d2c53c', purple: '#8a2496', blue: '#3a86b2', white: '#eceae6', groove: anod('#17171a'), mark: '#7f62b4' }, 'Anodised aluminium, four enamels']] });

// --- KeeBee: Galaxy Enter -------------------------------------------------
// Two planets, one with a ring, among stars, small moons and streaks, in pale glowing resin on a dark top. The sides shine in the colors of a dark rainbow.
const BARS = [-0.77, 0.487, -0.36, -0.59, 0.343, -0.085, -0.11, -0.313, 0.44, 0.055, -0.483, 0.885, -1.33, 0.047, -0.98, -1.33, -0.118, -1.14, -0.91, -0.178, -0.59];
const MOONS = [-1.583, -0.1, 0.076, 0.031, -0.442, -0.456, 0.076, 0.031, 0.291, 0.335, 0.076, 0.031, 1.55, 0.01, 0.088, 0.042, -0.953, -0.055, 0.4, 0.033, 0.821, 0.03, 0.29, 0.029, 0.668, 0.495, 0, 0.05, 1.423, 0.489, 0, 0.046, -1.453, -0.453, 0, 0.046];
const SPARK = [0, 0.125, 0.03, 0.045, 0.045, 0.03, 0.12, 0, 0.045, -0.03, 0.03, -0.045, 0, -0.125, -0.03, -0.045, -0.045, -0.03, -0.12, 0, -0.045, 0.03, -0.03, 0.045];
const SATURN = [0.51, 0.11, 0.36, 0.08, 0.305, 0.035, 0.35, -0.01, 0.52, -0.042, 0.82, -0.062, 1.12, -0.038, 1.29, 0, 1.34, 0.045, 1.28, 0.095, 1.13, 0.12];
found('keebee-galaxy-enter', 'body top light', { top: 'body' }, longMetal((u, v, end) => {
  if (above() > 0.12) return;
  flat(rect(u, v, end - 0.02, 0.77, 0.1), 1);
  let d = path(u, v, SATURN, 0.027);
  for (let i = 0; i < BARS.length; i += 3) d = min(d, line(u, v, BARS[i], BARS[i + 1], BARS[i + 2], BARS[i + 1], 0.031));
  for (let i = 0; i < MOONS.length; i += 4) d = min(d, abs(hypot(u - MOONS[i], v - MOONS[i + 1]) - MOONS[i + 2]) - MOONS[i + 3]);
  d = min(d, poly(u + 1.478, v - 0.354, SPARK), poly(u + 0.124, v - 0.033, SPARK), poly(u - 1.346, v + 0.45, SPARK));
  sunk(d, 2, 0.015);
}, { edge: 0.035 }), { list: [['Dark rainbow', { body: { c: ['#2f4b3e', '#454a30', '#55502f', '#5d4f5c', '#3f3f4b', '#2c4850'], mix: 'bands', axis: 'x', scale: 0.38, metal: true }, top: anod('#282d31'), light: glows('#dcdedb') }, 'Brass with a dark rainbow PVD coat, glowing resin']] });
