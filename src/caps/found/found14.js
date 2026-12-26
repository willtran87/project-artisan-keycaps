// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, carve, dist, clamp, smax, smin, smooth, slab } from '../../render/sdf.js';
import { every } from '../parts.js';
import { metal, longMetal, sunk, flat, SA, path, soft, edge, less, spun, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, sign, PI } = Math;

// --- RAMA WORKS: Maestro Half Note ---------------------------------------
// A dotted half note sunk into bare gold: an open, tilted head, the stem running out over the back edge, and its dot.

const MAESTRO = shiny('#d3b065'), NOTE = shiny('#b48b46');
found('rama-maestro-half-note', 'body note', {}, metal((u, v) => {
  const [a, b] = spun(u, v, 42, -0.1, -0.23), [c, d] = spun(u, v, 37, -0.1, -0.235);
  sunk(min(less(disc(a, b, 0.265, 0.19), disc(c, d, 0.215, 0.08)), max(abs(u - 0.112) - 0.027, -0.2 - v), disc(u - 0.245, v + 0.22, 0.08)), 1, 0.05);
}), { list: [['Gold PVD', { body: MAESTRO, note: NOTE }, 'Brass with a polished gold PVD coat']] });

// --- RAMA WORKS: Maestro Quarter Note ------------------------------------
// The dotted quarter note that goes with it: a solid head, with the stem running down over the front edge.
found('rama-maestro-quarter-note', 'body note', {}, metal((u, v) => {
  const [a, b] = spun(u, v, 42, -0.1, 0.2);
  sunk(min(disc(a, b, 0.265, 0.19), max(abs(u + 0.31) - 0.027, v - 0.15), disc(u - 0.245, v - 0.19, 0.08)), 1, 0.05);
}), { list: [['Gold PVD', { body: MAESTRO, note: NOTE }, 'Brass with a polished gold PVD coat']] });

// --- Monokei: SA Maestro --------------------------------------------------
// Four white piano keys on a tall SA cap, with the three black keys between them standing up from the back edge. SA sides bulge a little.
const belly = (scene, high, by) => (x, y, z) => { const t = clamp(z / high), k = 1 - by * t * (1 - t); return scene(x * k, y * k, z); };
found('monokei-sa-maestro', 'body keys', {}, belly(metal((u, v, x, y, z) => {
  const a = every(u, 3, 0.33);
  sunk(max(abs(a) - 0.02, abs(v + 0.36) - 0.22), 1, 0.02);
  add(max(slab(rect(a, v - 0.21, 0.072, 0.43, 0.015), z, 1.2, 1.42, 0.03), -v - 0.22), 1);
}, { ...SA, belly: 1 }), SA.high, 0.28), { list: [['White and black', { body: coat('#f0eeea'), keys: coat('#26262b') }, 'Metal']] });

// HIBI's mark in the back of its caps: a flower of eight petals, bare or filled with material m.
const flower = (m = 0) => (x, y, z) => {
  if (y < 0.6 || z > 0.7) return;
  const r = hypot(x, z - 0.36), a = atan2(z - 0.36, x), k = (floor(a / (PI / 4)) + 0.5) * (PI / 4);
  carve(max(min(r - 0.1, line(r * cos(a - k), r * sin(a - k), 0.08, 0, 0.17, 0, 0.042)), 0.95 - 0.148 * z - y), 0.01, m);
};
const bloom = flower();
/** A petal or leaf from one point to another, w wide to either side in the middle. */
const leaf = (u, v, ax, ay, bx, by, w) => {
  const L = hypot(bx - ax, by - ay) / 2, dx = (bx - ax) / (2 * L), dy = (by - ay) / (2 * L), p = (u - (ax + bx) / 2) * dx + (v - (ay + by) / 2) * dy, q = abs((v - (ay + by) / 2) * dx - (u - (ax + bx) / 2) * dy);
  const R = (L * L + w * w) / (2 * w);
  return max(hypot(p, q + R - w) - R, abs(p) - L);
};

// --- HIBI: Pudding --------------------------------------------------------
// Five soft folds start side by side on the left edge, fan out over the top and run down the right side and round the front corner.
// The left side, the back and the front below the last fold stay flat; the back has HIBI's flower.
found('hibi-pudding', 'body', {}, (x, y, z) => {
  const t = clamp(z / 1.08), hx = 1 - 0.36 * t, hy = 1 - 0.21 * t, v = y - 0.05 * t;
  const far = max(abs(x) - 1.05, abs(y) - 1.05, z - 1.2);
  if (far > 0.3) return far;
  const p = clamp((x + 0.64) / 1.28) ** 1.3, e = clamp((x - 0.64) / 0.36), n = (0.565 - 0.11 * p + 0.04 * e - y) / (0.313 + 0.1 * p + 0.095 * e);
  const fold = 0.07 * (abs(sin(PI * min(n, 4))) - 0.35), s = min(1, abs(x) / 0.64), open = 0.05 + 0.4 * smooth(-0.6, 0.5, x) * smooth(-0.2, 0.8, z);
  const roof = z - (1.07 - 0.03 * v - 0.055 * (1 - s * s)) - fold, right = (x - hx) * 0.95 - fold * 0.8, front = (-v - hy) * 0.97 - fold * 0.8 - 0.05 * smooth(-0.6, 0, x);
  begin();
  add(smax(smax(smax(smax(roof, right, 0.28), front, open), smax(-x - hx, v - hy, 0.05) * 0.95, 0.04), -z, 0.03), 0);
  if (y < -0.5) carve(max((hypot((x + 0.68) / 1.17, z / 1.03) - 1) * 0.9, (v + hy - 0.02) * 0.97), 0.03, 0);
  bloom(x, y, z);
  return dist();
}, { list: [['Maroon', { body: anod('#6d1550') }, 'Metal']], step: 0.7 });

// --- RAMA WORKS: Masterpiece Master ---------------------------------------
// The character for a master craftsman, sunk deep into bare gold: an open box with an axe in it.
found('rama-masterpiece-master', 'body sign', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.5) return;
  sunk(min(rect(u + 0.033, v - 0.4, 0.417, 0.05, 0.015), rect(u + 0.405, v, 0.045, 0.45, 0.015), rect(u + 0.015, v + 0.4, 0.435, 0.05, 0.015),
    poly(u, v, [-0.27, 0.275, 0, 0.285, 0.18, 0.315, 0.26, 0.24, 0, 0.18, -0.27, 0.16]), poly(u, v, [-0.27, 0.2, -0.175, 0.2, -0.175, 0, -0.2, -0.13, -0.27, -0.29, -0.335, -0.22, -0.285, -0.08]),
    rect(u - 0.075, v - 0.025, 0.275, 0.05, 0.015), rect(u - 0.08, v + 0.15, 0.05, 0.165, 0.015)), 1, 0.07);
}), { list: [['Gold PVD', { body: shiny('#cfba7d'), sign: shiny('#9c803e') }, 'Brass with a gold PVD coat']] });

// --- RAMA WORKS: Metaverse R2 ---------------------------------------------
// One upright diamond, a pocket with enamel on its floor: red in raw metal, white in black.
found('rama-metaverse-r2', 'body diamond', {}, metal((u, v) => sunk((abs(u) + abs(v) * 0.96 - 0.345) * 0.72, 1, 0.08)), { list: [
  ['Raw', { body: shiny('#b9bbbd'), diamond: '#dc4a4f' }, 'Metal, enamel'],
  ['Black', { body: shiny('#2b2b2e'), diamond: '#f0eeea' }, 'Metal, enamel'],
] });

// --- RAMA WORKS: Metropolis Enter -----------------------------------------
// A line on a transit map that changes track and becomes an arrow to the left, with five dots going on behind it.
found('rama-metropolis-enter', 'body line', {}, longMetal((u, v) => {
  if (abs(v) > 0.4) return;
  sunk(min(path(u, v, [-1.23, 0, 0, 0, 0.09, 0.035, 0.25, 0.195, 0.34, 0.235, 0.655, 0.235], 0.065), path(u, abs(v), [-1.24, 0, -1.02, 0.205], 0.067), disc(every(u - 0.815, 5, 0.217), v, 0.07)), 1);
}), { list: [['Metropolis', { body: anod('#4dc1b0'), line: '#292f34' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Metropolis Novelty ---------------------------------------
// A large circle with a slash through it, longer than the circle is wide: the sign for nothing, in dark enamel on red.
found('rama-metropolis-novelty', 'body sign', {}, metal((u, v) => {
  sunk(min(less(disc(u, v, 0.43, 0.453), disc(u, v, 0.315, 0.335)), line(u, v, -0.39, -0.41, 0.385, 0.405, 0.058)), 1);
}), { list: [['Metropolis', { body: anod('#c44843'), sign: '#262c30' }, 'Anodised aluminium, enamel']] });

// --- HIBI: Mictlan --------------------------------------------------------
// A sugar skull cut into black: its outline, eyes and nose are grooves, and on its forehead lies a flower of colored petals and dots.
found('hibi-mictlan', 'body groove purple red gold pink', {}, metal((u, v) => {
  const a = abs(u);
  if (max(a, abs(v)) > 0.6) return;
  const head = smin(smin(disc(u, v - 0.065, 0.41, 0.4), disc(a - 0.2, v + 0.25, 0.19, 0.17), 0.04), disc(u, v + 0.37, 0.21, 0.145), 0.04);
  sunk(min(edge(head, 0.032), soft(a, v, [0.105, -0.14, 0.235, -0.145, 0.25, -0.2, 0.2, -0.235, 0.14, -0.205], 0.053), soft(u, v, [0, -0.3, 0.035, -0.365, 0.02, -0.385, -0.02, -0.385, -0.035, -0.365], 0.032)), 1, 0.05);
  if (v > -0.05) {
    sunk(min(leaf(u, v, 0, 0.27, 0, -0.02, 0.062), leaf(a, v, 0.065, 0.325, 0.25, 0.28, 0.04)), 2, 0.015);
    sunk(leaf(a, v, 0.045, 0.285, 0.24, 0.1, 0.055), 3, 0.015);
    sunk(disc(u, v - 0.34, 0.048), 4, 0.015);
    sunk(min(disc(a - 0.275, v - 0.2, 0.034), disc(a - 0.135, v - 0.05, 0.034)), 5, 0.015);
  }
}, { sides: bloom }), { list: [['Black', { body: anod('#343438'), groove: '#101013', purple: '#4a2bb8', red: '#d2432a', gold: '#d8922a', pink: '#b8185f' }, 'Anodised aluminium, enamel']] });

// --- THOK: Mika -----------------------------------------------------------
// The smiling face of a Shiba Inu on a rounded tan cap: the head and ears are only a groove, the cheeks, brows and inner ears white resin.
found('thok-mika', 'body groove white black tongue', {}, metal((U, v) => {
  const u = U / 1.08, a = abs(u);
  if (max(a, abs(v)) > 0.62) return;
  sunk(path(a, v, [0.478, -0.05, 0.465, 0.06, 0.44, 0.19, 0.435, 0.33, 0.41, 0.47, 0.365, 0.522, 0.3, 0.5, 0.165, 0.415, 0, 0.43], 0.028), 1, 0.05);
  const jaw = min(line(a, v, 0, -0.225, 0.075, -0.255, 0.024), line(a, v, 0.075, -0.255, 0.15, -0.23, 0.024), max(disc(u, v + 0.255, 0.108, 0.112), v + 0.24));
  const dark = min(soft(a, v, [-0.1, -0.115, 0.055, -0.115, 0.03, -0.19, 0, -0.24, -0.1, -0.24], 0.033), jaw);
  sunk(less(poly(a, v, [-0.2, -0.03, 0, -0.03, 0.1, -0.045, 0.17, -0.1, 0.25, -0.165, 0.33, -0.183, 0.42, -0.155, 0.495, -0.1, 0.475, -0.2, 0.425, -0.3, 0.33, -0.405, 0.2, -0.49, 0.1, -0.53, 0, -0.545, -0.2, -0.545]), dark - 0.036), 2, 0.02);
  sunk(min(soft(a, v, [0.225, 0.325, 0.325, 0.4, 0.34, 0.275], 0.024), disc(a - 0.2, v - 0.155, 0.06, 0.047)), 2, 0.02);
  sunk(min(dark, disc(a - 0.215, v + 0.003, 0.054, 0.072)), 3, 0.02);
  flat(disc(u, v + 0.3, 0.06, 0.04), 4);
}, { wx: 0.7, wy: 0.77, corner: 0.2, edge: 0.07 }), { list: [['Mika', { body: coat('#e6b46c'), groove: coat('#c8924e'), white: '#ece8ea', black: '#201f1b', tongue: '#cf5159' }, 'Brass with a tan coat, resin in three colors']] });

// --- Monokei: Mika --------------------------------------------------------
// The head of a Shiba Inu from the side, dark on white, with a white cheek and only a line for the jaw. The back of the cap is upright.
const SHIBA = [0.045, 0.475, -0.1, 0.41, -0.2, 0.345, -0.29, 0.25, -0.36, 0.13, -0.4, 0, -0.42, -0.13, -0.41, -0.18, -0.34, -0.27, -0.2, -0.38, -0.08, -0.445, 0.005, -0.47, 0, -0.43, -0.08, -0.3, -0.14, -0.19, -0.16, -0.11, -0.14, -0.04,
  -0.1, 0.015, -0.04, 0.035, 0.02, 0.025, 0.08, -0.01, 0.14, -0.033, 0.25, -0.035, 0.39, -0.02, 0.415, -0.01, 0.4, 0.01, 0.3, 0.06, 0.225, 0.115, 0.22, 0.18, 0.18, 0.25, 0.11, 0.315, 0.06, 0.34, 0.02, 0.345, 0.04, 0.43];
const UPRIGHT = { wx: 0.66, wy: 0.79, cy: 0.18, corner: 0.17 };
found('monokei-mika', 'body dog', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.55) return;
  const head = less(less(poly(u, v, SHIBA), path(u, v, [-0.055, 0.33, -0.01, 0.4, 0.06, 0.475], 0.017)), soft(u, v, [0.09, 0.1, 0.18, 0.1, 0.15, 0.065], 0.02));
  sunk(min(head, path(u, v, [0.395, -0.01, 0.405, -0.05, 0.365, -0.12, 0.32, -0.155, 0.2, -0.148, 0.1, -0.165, 0.03, -0.215, -0.01, -0.28, -0.015, -0.34], 0.02)), 1, 0.015);
}, UPRIGHT), { list: [['Mika', { body: coat('#f2f1ee'), dog: '#43494c' }, 'Metal']] });

// --- Salvun: MilkyWay Satellite -------------------------------------------
// The Earth with the Americas, Africa and Europe left standing in brass and the sea cut deep into it, and the dashes of two orbits round it.
const LAND = [
  [-0.1, 0.42, -0.1, 0.3, -0.08, 0.25, -0.03, 0.19, -0.03, 0.14, -0.1, 0.1, -0.17, 0.04, -0.175, -0.02, -0.15, -0.05, -0.04, -0.075, 0, -0.12, 0.02, -0.1, 0.05, -0.14, 0.035, -0.19, 0.05, -0.25, 0.02, -0.285, -0.03, -0.32,
    -0.05, -0.42, -0.12, -0.42, -0.115, -0.29, -0.065, -0.24, -0.08, -0.18, -0.12, -0.135, -0.18, -0.115, -0.17, -0.06, -0.21, -0.03, -0.215, 0.02, -0.25, 0.09, -0.29, 0.135, -0.42, 0.15, -0.35, 0.42],
  [0.155, 0.25, 0.13, 0.2, 0.15, 0.16, 0.21, 0.145, 0.275, 0.155, 0.42, 0.15, 0.32, 0.4, 0.17, 0.4], [0.27, 0.115, 0.22, 0.105, 0.2, 0.05, 0.2, -0.005, 0.165, -0.02, 0.165, -0.05, 0.21, -0.068, 0.27, -0.048, 0.42, -0.05, 0.42, 0.12]];
const DASHES = [[-0.28, 0.505, -0.22, 0.465], [-0.32, 0.455, -0.31, 0.38], [-0.16, 0.41, -0.13, 0.375], [-0.28, 0.305, -0.255, 0.24], [-0.4, 0.207, -0.33, 0.207], [-0.48, 0.175, -0.49, 0.14, -0.475, 0.105], [-0.42, 0.05, -0.365, 0.01]];
found('salvun-milkyway-satellite', 'body sea orbit', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.6) return;
  const globe = disc(u, v + 0.035, 0.335, 0.348);
  sunk(edge(globe, 0.013), 2, 0.02);
  sunk(less(globe, min(...LAND.map((p) => poly(u, v, p)))), 1, 0.07);
  const f = v + 0.007 < u ? -1 : 1;
  sunk(min(...DASHES.map((p) => path(u * f, (v + 0.007) * f, p, 0.014))), 2, 0.02);
}, { ...UPRIGHT, cy: 0.12 }), { list: [['Brass', { body: anod('#c9b172'), sea: '#3d4a6b', orbit: '#a07f3c' }, 'Brass, enamel']] });

// --- HIBI: MilkyWay Satellite ---------------------------------------------
// A planet with bands of cloud inside a ring, and a moon that interrupts the ring. HIBI's flower on the back is filled too.
found('hibi-milkyway-satellite', 'body navy', {}, metal((u, v) => {
  if (max(abs(u), abs(v)) > 0.55) return;
  const x = u + 0.015, bay = (a, b, r = 0.045) => rect(a, b, 0.3, r, r);
  const clouds = min(bay(u + 0.225, v - 0.155), bay(u + 0.36, v - 0.025), bay(u + 0.435, v + 0.112), bay(u - 0.355, v - 0.037), bay(u - 0.32, v + 0.107, 0.038), bay(u - 0.2, v + 0.19), rect(u + 0.34, v - 0.09, 0.2, 0.05));
  const moon = disc(u + 0.295, v - 0.283, 0.068);
  sunk(min(less(disc(x, v + 0.015, 0.297, 0.308), less(disc(x, v + 0.015, 0.258, 0.27), clouds)), less(edge(disc(x, v + 0.018, 0.4, 0.418), 0.022), moon - 0.035), moon), 1);
}, { sides: flower(1) }), { list: [['Gold PVD', { body: shiny('#cbb97c'), navy: '#202a3b' }, 'Brass with a polished gold PVD coat, enamel']] });
