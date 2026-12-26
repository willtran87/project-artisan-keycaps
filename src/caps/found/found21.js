// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, clamp, smax, box } from '../../render/sdf.js';
import { metal, sunk, flat, above, KAT, arc, path, soft, edge, less, spun, star, word, disc, line, poly, rect, anod, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, PI } = Math;

// --- RAMA WORKS: Shanshui Chop -------------------------------------------
// The red print of a square name seal: the strokes of the old script stay bare black metal, the ground round them is enamel.

const SEAL = [-0.54, 0.45, 0, 0.46, 0.44, 0.47, 0.5, 0.36, 0.52, 0, 0.53, -0.32, 0.5, -0.46, 0.4, -0.5, -0.35, -0.505, -0.52, -0.48, -0.54, -0.2, -0.55, 0.3];
found('rama-shanshui-chop', 'body seal', {}, metal((u, v) => {
  if (abs(u) > 0.62 || abs(v) > 0.6) return;
  const R = 0.044;
  let ink = u < -0.05
    ? min(poly(u, v, [-0.49, 0.31, -0.28, 0.41, -0.23, 0.39, -0.24, 0.24, -0.4, 0.24, -0.43, 0.29]), path(u, v, [-0.28, 0.38, -0.28, 0.02], R), path(u, v, [-0.39, 0.28, -0.13, 0.28, -0.12, 0.35], R), path(u, v, [-0.42, 0.01, -0.44, 0.15, -0.13, 0.15, -0.11, 0.02], R),
      path(u, v, [-0.44, -0.4, -0.44, -0.12, -0.11, -0.12, -0.11, -0.23, -0.44, -0.23], R), path(u, v, [-0.27, -0.12, -0.27, -0.39, -0.1, -0.39], R))
    : min(rect(u - 0.22, v - 0.24, 0.26, 0.13, 0.05), path(u, v, [0.21, 0.37, 0.21, 0.03], R), path(u, v, [0.03, -0.4, 0.03, 0.03, 0.42, 0.03, 0.44, -0.05, 0.3, -0.075, 0.15, -0.08, 0.15, -0.39, 0.45, -0.39], R),
      path(u, v, [0.32, -0.08, 0.28, -0.17, 0.29, -0.25, 0.43, -0.25, 0.44, -0.17, 0.3, -0.16], R));
  ink = max(ink, -min(disc(u + 0.36, v - 0.33, 0.032, 0.026), disc(u + 0.35, v + 0.165, 0.055, 0.03), disc(u + 0.185, v + 0.165, 0.055, 0.03), disc(u - 0.1, v - 0.285, 0.058, 0.026), disc(u - 0.32, v - 0.29, 0.058, 0.026),
    disc(u - 0.1, v - 0.185, 0.058, 0.026), disc(u - 0.33, v - 0.19, 0.062, 0.026)), -disc(u - 0.36, v + 0.225, 0.055, 0.028));
  sunk(max(poly(u, v, SEAL), -ink), 1, 0.022);
}), { list: [['Black', { body: anod('#1e1e22'), seal: '#96383e' }, 'Brass with a black PVD coat, enamel']] });

// --- RAMA WORKS: Shanshui Shan -------------------------------------------
// The character for mountain in an ancient script: three peaks over a round bowl.
found('rama-shanshui-shan', 'body ink', {}, metal((u, v) => {
  if (abs(u) > 0.6 || abs(v) > 0.65) return;
  sunk(min(path(u, v, [-0.43, 0.26, -0.42, -0.1, -0.41, -0.36, -0.35, -0.44, -0.24, -0.475, -0.05, -0.485, 0.15, -0.47, 0.28, -0.42, 0.38, -0.33, 0.41, -0.2, 0.41, 0, 0.4, 0.245], 0.037),
    path(u, v, [-0.02, 0.44, -0.025, -0.13], 0.034), path(u, v, [-0.4, -0.32, -0.2, -0.245, -0.025, -0.155, 0.15, -0.25, 0.38, -0.33], 0.036)), 1, 0.022);
}), { list: [['Black', { body: anod('#2a2a2c'), ink: '#f0eeea' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Shanshui Shui -------------------------------------------
// The character for water in the same script: a long wave between four short ones.
found('rama-shanshui-shui', 'body ink', {}, metal((u, v) => {
  if (abs(u) > 0.5 || abs(v) > 0.7) return;
  sunk(min(path(u, v, [-0.05, 0.505, 0.02, 0.46, 0.07, 0.36, 0.075, 0.22, 0.05, 0.1, -0.005, -0.05, -0.03, -0.2, -0.01, -0.35, 0.03, -0.47, 0.085, -0.545], 0.034),
    path(u, v, [-0.22, 0.38, -0.16, 0.31, -0.135, 0.23, -0.17, 0.145], 0.036), path(u, v, [-0.16, 0.155, -0.26, 0.085, -0.35, 0.06], 0.03), path(u, v, [-0.21, -0.045, -0.25, -0.14, -0.26, -0.26, -0.24, -0.4, -0.18, -0.53], 0.034),
    path(u, v, [0.24, 0.45, 0.3, 0.37, 0.32, 0.28, 0.29, 0.22, 0.225, 0.195], 0.038), path(u, v, [0.255, 0.015, 0.23, -0.1, 0.24, -0.22, 0.28, -0.32, 0.34, -0.415], 0.036)), 1, 0.022);
}), { list: [['White', { body: coat('#f0eeea'), ink: '#26262b' }, 'Aluminium with a white e-coat, enamel']] });

// --- Salvun: Shashin Miraresu --------------------------------------------
// The sign for a camera in light lines on black: a body with a hump, a round lens and a small dot.
found('salvun-shashin-miraresu', 'body line', {}, metal((u, v) => {
  if (abs(u) > 0.6 || abs(v) > 0.55) return;
  flat(min(path(u, v, [-0.44, 0.17, -0.41, 0.25, -0.34, 0.295, -0.21, 0.295, -0.155, 0.385, 0.165, 0.385, 0.22, 0.3, 0.37, 0.295, 0.45, 0.24, 0.475, 0.16, 0.475, -0.21, 0.44, -0.3, 0.36, -0.35, -0.31, -0.355, -0.4, -0.31, -0.44, -0.22], 0.028, true),
    edge(disc(u - 0.015, v + 0.03, 0.18), 0.03), disc(u + 0.285, v - 0.135, 0.053)), 1);
}), { list: [['Miraresu', { body: coat('#2a2a2d'), line: '#c4c4c2' }, 'Aluminium']] });

// --- Salvun: Shashin Senko -----------------------------------------------
// The sign for "no flash": the outline of a lightning bolt and a small round field with a cross.
found('salvun-shashin-senko', 'body line', {}, metal((u, v) => {
  if (abs(u) > 0.6 || abs(v) > 0.65) return;
  flat(min(path(u, v, [-0.03, 0.5, 0.385, 0.512, 0.11, 0.135, 0.26, 0.14, -0.35, -0.43, -0.12, 0, -0.28, 0.005], 0.027, true),
    less(disc(u - 0.29, v + 0.315, 0.132), min(line(u, v, 0.225, -0.385, 0.355, -0.25, 0.018), line(u, v, 0.225, -0.25, 0.355, -0.38, 0.018)))), 1);
}), { list: [['Senko', { body: coat('#2a2a2d'), line: '#dededc' }, 'Aluminium']] });

// --- RAMA WORKS: Sloth ---------------------------------------------------
// The face of a smiling sloth: shaggy hair all round, patches with laughing eyes, a small nose and a mouth.
const MANE = [-0.2, 0.43, 0, 0.43, 0.08, 0.447, 0.17, 0.44, 0.235, 0.42, 0.235, 0.375, 0.31, 0.335, 0.355, 0.285, 0.345, 0.25, 0.4, 0.16, 0.44, 0.03, 0.46, -0.06, 0.43, -0.08, 0.415, -0.2, 0.37, -0.3, 0.31, -0.385, 0.26, -0.38, 0.15, -0.45, 0, -0.475, -0.2, -0.475];
const MASK = [-0.2, 0.19, 0, 0.19, 0.07, 0.212, 0.15, 0.21, 0.23, 0.18, 0.29, 0.11, 0.335, 0.02, 0.35, -0.055, 0.33, -0.05, 0.3, 0.02, 0.25, 0.1, 0.2, 0.14, 0.14, 0.14, 0.09, 0.11, 0.07, 0.05, 0.09, 0, 0.15, -0.04, 0.24, -0.08, 0.29, -0.12, 0.315, -0.18, 0.3, -0.25, 0.275, -0.285, 0.25, -0.27, 0.2, -0.32, 0.1, -0.385, 0, -0.395, -0.2, -0.395];
found('rama-sloth', 'body fur', {}, metal((u, v) => {
  if (abs(u) > 0.58 || abs(v) > 0.6) return;
  const a = abs(u);
  sunk(min(less(poly(a, v, MANE), min(poly(a, v, MASK), arc(a, v, 0.18, 0.015, 0.038, 10, 170, 0.021))), disc(u + 0.005, v + 0.035, 0.06, 0.042), arc(u, v, -0.005, -0.02, 0.135, 225, 315, 0.022)), 1, 0.018);
}), { list: [['Sloth', { body: anod('#3f2a24'), fur: '#dccba4' }, 'Metal with enamel']] });

// --- RAMA WORKS: Star ----------------------------------------------------
// A jellyfish in thick pink lines: a round dome with two spots over a hem, and four legs that swing.
found('rama-star', 'body jelly', {}, metal((u, v) => {
  if (abs(u) > 0.55 || abs(v) > 0.62) return;
  const [a, b] = spun(u, v, 14, -0.15, 0.265), [c, d] = spun(u, v, 28, 0.063, 0.24);
  sunk(min(path(u, v, [-0.35, 0.01, -0.378, 0.12, -0.365, 0.23, -0.31, 0.35, -0.2, 0.44, -0.05, 0.475, 0.1, 0.472, 0.22, 0.42, 0.31, 0.32, 0.35, 0.18, 0.345, 0.02, 0.362, -0.03, 0.33, -0.07, 0.2, -0.105, 0.05, -0.125, -0.1, -0.125, -0.25, -0.105, -0.34, -0.07, -0.375, -0.02], 0.028, true),
    path(u, v, [-0.34, 0.002, -0.2, -0.018, -0.03, -0.024], 0.026), disc(a, b, 0.138, 0.105), disc(c, d, 0.058, 0.048),
    path(u, v, [-0.25, -0.13, -0.235, -0.22, -0.28, -0.3, -0.36, -0.415], 0.032), path(u, v, [-0.07, -0.13, -0.09, -0.3, -0.08, -0.4, -0.06, -0.435], 0.032),
    path(u, v, [0.11, -0.13, 0.15, -0.27, 0.155, -0.4, 0.11, -0.495], 0.032), path(u, v, [0.245, -0.12, 0.27, -0.26, 0.3, -0.34, 0.35, -0.375], 0.034)), 1, 0.02);
}), { list: [['Purple', { body: anod('#40335a'), jelly: '#d4688c' }, 'Metal with enamel']] });

// --- HIBI: Soyamilk ------------------------------------------------------
// A drink box with a bent straw and the character for soy on its front, milled deep into the top. HIBI's red flower is on the back.
found('hibi-soyamilk', 'body box straw flower', {}, metal((u, v) => {
  if (abs(u) > 0.5 || abs(v) > 0.65) return;
  sunk(min(less(soft(u, v, [-0.34, 0.205, 0.2, 0.205, 0.25, 0.255, 0.245, 0.3, 0.29, 0.28, 0.33, 0.22, 0.33, -0.36, 0.2, -0.485, -0.28, -0.485, -0.34, -0.43], 0.02), rect(u + 0.055, v + 0.147, 0.245, 0.305, 0.05)),
    path(u, v, [-0.33, 0.2, -0.25, 0.27], 0.028), path(u, v, [-0.09, 0.295, 0.25, 0.295], 0.028)), 1, 0.045);
  sunk(min(path(u, v, [-0.31, 0.41, -0.2, 0.375, -0.165, 0.285], 0.028), path(u, v, [-0.12, -0.025, -0.07, 0.025, -0.02, -0.02, 0.01, 0.01, 0.14, -0.125, 0.06, -0.215], 0.024), path(u, v, [-0.1, -0.03, 0, -0.155, -0.125, -0.295, -0.25, -0.17], 0.024),
    path(u, v, [-0.235, -0.25, -0.1, -0.05], 0.024), path(u, v, [-0.19, -0.095, 0.005, -0.295], 0.024)), 2, 0.025);
}, { sides: (x, y, z) => {
  if (y < 0.7) return;
  const a = atan2(z - 0.36, x), r = hypot(x, z - 0.36), w = (PI / 4) * (floor(a / (PI / 4)) + 0.5);
  carve(max(min(r - 0.13, hypot(r * cos(a - w) - 0.148, r * sin(a - w)) - 0.042), 0.94 - 0.13 * z - y), 0.01, 3);
} }), { list: [['Soyamilk', { body: anod('#4f8fc2'), box: '#dcc79c', straw: '#dcdce0', flower: '#a8221c' }, 'Aluminium']] });

// --- Monokei: Soyamilk Kei -----------------------------------------------
// The top is folded like the flap of a milk box: a flat tongue comes in from the back edge over the scoop, and a second fold lies beside it.
found('monokei-soyamilk-kei', 'body fold', {}, metal((u, v) => {
  const s = min(1, abs(u) / 0.66), up = 0.055 * (1 - s * s), top = above();
  const left = poly(u, v, [-0.54, 0.8, 0, -0.075, 0.24, -0.075, 0.24, 0.8]), right = poly(u, v, [0.2, 0.8, 0.2, 0.18, 0.24, 0.255, 0.52, 0.8]);
  if (min(left, right) > 0.1) return;
  sunk(max(edge(min(left, right), 0.022), v - 0.76), 1, 0.012);
  add(smax(right, max(top - up * 0.4, -top - 0.1), 0.008), 0);
  add(smax(left, max(top - up * 0.75, -top - 0.1), 0.008), 0);
  if (v < 0.76 && v > -0.06) flat(abs(u - 0.24) - 0.016, 1);
}, { cy: 0.19, wx: 0.66 }), { list: [['Soyamilk', { body: anod('#d6cda2'), fold: '#ab9760' }, 'Brass']] });

// The sides of a KAT cap are round: they stand upright at the foot and lean in further up. This is the body under its top.
const katSides = (x, y, z) => {
  const t = clamp(z / 1.16), w = t * t, r = 0.06 + 0.14 * t, v = y - 0.03 * t, qx = abs(x) - 1 + 0.31 * w + r, qy = abs(v) - 1 + 0.29 * w + r;
  add(max(smax((hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r) * 0.88, above() * 0.99 + 0.002, 0.09), -z, -max(abs(x) - 0.57, abs(v) - 0.6, 0.75 - z)), 0);
};

// --- KeyLabs Keycaps: KAT Space Dust Andromeda and Gamma -----------------
// The earth from space: the lands and a ring round them are poured in two colors that run into each other, the seas are bare metal.
const ATLANTIC = [0.09, 0.47, 0.17, 0.48, 0.23, 0.44, 0.235, 0.37, 0.19, 0.29, 0.2, 0.225, 0.25, 0.21, 0.32, 0.23, 0.4, 0.2, 0.46, 0.13, 0.36, 0.16, 0.29, 0.155, 0.24, 0.1, 0.225, 0, 0.25, -0.07, 0.32, -0.095, 0.34, -0.15, 0.325, -0.22, 0.345, -0.3, 0.34, -0.44, 0.26, -0.51, 0.15, -0.57, 0, -0.6, 0, -0.54, -0.02, -0.47, 0, -0.4, 0.055, -0.35, 0.06, -0.25, 0.14, -0.17, 0.16, -0.1, 0.13, -0.03, 0.02, 0.03, -0.06, 0.1, -0.16, 0.08, -0.21, 0.1, -0.27, 0.18, -0.14, 0.17, -0.08, 0.24, 0, 0.3];
const PACIFIC = [-0.38, 0.01, -0.26, -0.02, -0.26, -0.1, -0.19, -0.19, -0.16, -0.35, -0.15, -0.45, -0.09, -0.58, -0.17, -0.53, -0.28, -0.4, -0.36, -0.2, -0.385, -0.05];
const globe = metal((U, V) => {
  if (hypot(U, V) > 0.72) return;
  const u = U / 1.07 + 0.045, v = V / 0.9 - 0.035;
  const land = max(hypot(U, V) - 0.6, -0.95 * min(poly(u, v, ATLANTIC), poly(u, v, PACIFIC)));
  sunk(land, 1, 0.045);
  if (land < 0.05) sunk(max(land, min(disc(u + 0.04, v + 0.5, 0.075, 0.16), disc(u - 0.15, v + 0.68, 0.26, 0.11), disc(u - 0.3, v - 0.06, 0.12, 0.14), disc(u - 0.27, v - 0.27, 0.1, 0.07), disc(u - 0.45, v + 0.5, 0.2, 0.17), disc(u - 0.56, v - 0.25, 0.08, 0.2))), 2, 0.045);
}, { ...KAT, sides: katSides });
found('keylabs-kat-space-dust-andromeda', 'body land swirl', { swirl: 'land' }, globe, { list: [['Andromeda', { body: anod('#6b558c'), land: { c: ['#3c3498', '#3c3498', '#463a9c', '#c87c9e', '#cc7c9c'], mix: 'fade', axis: 'x' } }, 'Aluminium']] });
found('keylabs-kat-space-dust-gamma', 'body land swirl', { swirl: 'land' }, globe, { list: [['Gamma', { body: anod('#5f4877'), land: { c: ['#68a4cc', '#68a4cc', '#74acd0', '#94b8d4', '#dc92ac'], mix: 'fade', axis: 'x' }, swirl: '#e08ca6' }, 'Aluminium']] });

// --- RAMA WORKS: KAT Space Dust Eject ------------------------------------
// The word EJECT in round white letters across a red cap.
found('rama-kat-space-dust-eject', 'body word', {}, metal((U, V) => {
  if (abs(V) > 0.3 || abs(U) > 0.6) return;
  const u = U / 1.08, v = V / 0.92, r = 0.026;
  sunk(min(path(u, v, [-0.31, 0.08, -0.405, 0.08, -0.405, -0.13, -0.31, -0.13], r), line(u, v, -0.4, -0.025, -0.33, -0.025, r), path(u, v, [-0.145, 0.08, -0.145, -0.07, -0.165, -0.12, -0.2, -0.135, -0.235, -0.12, -0.25, -0.1], r),
    path(u, v, [0.02, 0.08, -0.075, 0.08, -0.075, -0.13, 0.02, -0.13], r), line(u, v, -0.07, -0.025, 0, -0.025, r), arc(u, v, 0.165, -0.028, 0.106, 48, 312, r), path(u, v, [0.28, 0.08, 0.4, 0.08], r), path(u, v, [0.337, 0.08, 0.337, -0.13], r)), 1);
}, { ...KAT, sides: katSides }), { list: [['Space Dust', { body: anod('#cc2234'), word: '#f4f0ee' }, 'Aluminium']] });

// --- THOK: KAT Space Dust Space Kat --------------------------------------
// A white cat with a round helmet leans over an edge with both paws. The helmet and the outline round the cat are only milled, without color.
const KATZE = [-0.42, -0.3, -0.38, -0.09, -0.39, 0.05, -0.37, 0.075, -0.28, 0.045, -0.01, 0.155, 0.045, 0.225, 0.06, 0.225, 0.11, 0.14, 0.2, 0.07, 0.285, -0.035, 0.225, -0.15, 0.19, -0.265, -0.13, -0.35, -0.17, -0.35, -0.25, -0.295, -0.33, -0.285];
const PAW_L = [-0.405, -0.43, -0.34, -0.39, -0.25, -0.375, -0.18, -0.41, -0.16, -0.47, -0.19, -0.53, -0.25, -0.545, -0.33, -0.51], PAW_R = [0.285, -0.12, 0.33, -0.05, 0.38, -0.02, 0.45, -0.05, 0.475, -0.12, 0.465, -0.19, 0.42, -0.195, 0.35, -0.165];
found('thok-kat-space-dust-space-kat', 'body cat line', { line: 'body' }, metal((U, V) => {
  if (abs(U) > 0.66 || abs(V) > 0.62) return;
  const u = U / 1.08, v = V / 0.9, cat = poly(u, v, KATZE), left = poly(u, v, PAW_L), right = poly(u, v, PAW_R);
  sunk(min(arc(U, V, -0.086, -0.076, 0.463, 14, 204, 0.024), cat - 0.07, left - 0.045, right - 0.05, poly(u, v, [0.1, -0.35, 0.25, -0.05, 0.3, -0.06, 0.47, -0.23]), line(u, v, -0.28, 0.3, -0.17, 0.345, 0.022), line(u, v, -0.35, 0.22, -0.31, 0.265, 0.022)), 2, 0.045);
  if (min(cat, left, right) > 0.05) return;
  sunk(min(left, right, less(cat, min(disc(u + 0.085, v + 0.13, 0.05, 0.063), disc(u - 0.172, v + 0.03, 0.045, 0.058), path(u, v, [0.015, -0.15, 0.04, -0.162, 0.062, -0.125, 0.085, -0.13, 0.105, -0.095], 0.019),
    poly(u, v, [0.055, 0.18, 0.015, 0.085, 0.055, 0.11, 0.095, 0.085]), poly(u, v, [-0.37, 0.02, -0.29, 0.02, -0.33, -0.02, -0.35, -0.085])))), 1, 0.05);
}, { ...KAT, sides: katSides }), { list: [['Space Kat', { body: anod('#2a2e56'), cat: '#dedce6', line: anod('#1c1e3c') }, 'Aluminium']] });
