// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, lerp, smax, smooth, ball, egg, box, limb, cap, tube } from '../../render/sdf.js';
import { raise, sink } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { every } from '../parts.js';
import { metal, above, arc, path, disc, line, poly, rect, anod, shiny, GOLD } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, round, sqrt, sign, PI } = Math;

// Whether the point is near a group of parts. If it isn't, `gap` remembers how far it is at least, and the parts are skipped.

let gap = 9;
const near = (x0, x1, y0, y1, z0, z1, x, y, z) => {
  const g = max(x0 - x, x - x1, y0 - y, y - y1, z0 - z, z - z1);
  if (g > 0.06) gap = min(gap, g + 0.03);
  return g <= 0.06;
};

// --- KBM: Kitsune Kogitsune and Kitsune Maru Shiro ---------------------------
// A plain navy key with a resin fox mask lying on it, held by a magnet. `rise` is how high the mask stands over the top
// at a place, and `groove` paints a line on it, or cuts it in if it is `deep`.
let T = 0;
const mask = (d, high, m) => { T = above() - high; add(smax(d * 0.9, T * 0.7, 0.03), m); };
const groove = (d, m, deep = 0) => { if (deep) carve(max(d, -T - deep), 0.008, m); else paint(max(d, -T - 0.05), m); };
const dome = (d, low, high, w) => { const e = clamp(-d / w); return low + (high - low) * sqrt(1 - (1 - e) * (1 - e)); };
const swelling = (a, v, w, l) => sqrt(max(0, 1 - (a / w) ** 2 - (v / l) ** 2));
const FOX = 'body mask red eye', FOX_NAVY = { body: anod('#404162'), mask: '#e6e4e0', red: { c: '#a3180c', matte: true }, eye: { c: '#14325e', matte: true } };
const FOX_STUFF = 'Anodised aluminium, resin top held by a magnet';

// Kogitsune, the young fox: a pointed face with ears that stand wide apart, a diamond on the brow, dots and hooks below it.
const KO = [-0.5, 0.44, 0.16, 0.435, 0.25, 0.405, 0.38, 0.52, 0.5, 0.645, 0.545, 0.65, 0.565, 0.6, 0.545, 0.3, 0.505, 0.03, 0.51, -0.1, 0.48, -0.26, 0.42, -0.36, 0.3, -0.43, 0.2, -0.5, 0.12, -0.59, 0.06, -0.67, 0.02, -0.695, -0.5, -0.695];
const KO_ARC = [0.16, 0.29, 0.25, 0.225, 0.295, 0.12, 0.265, 0.02, 0.18, -0.065, 0.09, -0.14, 0.13, -0.05, 0.205, 0.025, 0.24, 0.11, 0.225, 0.2];
const KO_EYE = [0.39, -0.165, 0.28, -0.195, 0.17, -0.235, 0.085, -0.325, 0.2, -0.31, 0.31, -0.265];
found('kbm-kitsune-kogitsune', FOX, {}, metal((u, v) => {
  const a = abs(u), d = poly(a, v, KO);
  if (d > 0.1) return;
  const w = lerp(0.42, 0.13, smooth(-0.1, -0.68, v));
  mask(d, smax(smax(dome(d, 0.03, 0.1, 0.09), 0.04 + 0.14 * swelling(a, v - 0.02, 0.55, 0.52), 0.05), v < 0.1 ? 0.03 + 0.17 * swelling(a, 0, w, 1) * smooth(0.1, -0.12, v) : 0, 0.08), 1);
  if (d > -0.02) return;
  groove(poly(a, v, [0.53, 0.58, 0.36, 0.3, 0.375, 0.24, 0.485, 0.1]), 2, 0.05);
  groove(a * 0.85 + abs(v - 0.28) * 0.53 - 0.05, 2);
  groove(poly(a, v, KO_ARC) - 0.004, 2);
  groove(path(a, v, [0.115, 0.09, 0.1, 0.125, 0.14, 0.15, 0.18, 0.125, 0.18, 0.07, 0.15, 0.015, 0.1, -0.05], 0.019), 2);
  groove(min(disc(u, v - 0.115, 0.018), disc(a - 0.065, v - 0.035, 0.018), disc(u, v - 0.035, 0.018), disc(u, v + 0.045, 0.019)), 2);
  groove(min(path(a, v, [0.42, 0, 0.405, -0.06, 0.345, -0.115, 0.27, -0.15, 0.18, -0.165, 0.125, -0.2, 0.085, -0.24], 0.018), path(a, v, [0.35, -0.05, 0.345, -0.11], 0.014), path(a, v, [0.255, -0.1, 0.25, -0.15], 0.014)), 2);
  groove(poly(a, v, KO_EYE) - 0.006, 3, 0.05);
  groove(path(a, v, [0.44, -0.11, 0.43, -0.2, 0.37, -0.285, 0.28, -0.335, 0.17, -0.35], 0.017), 2);
  groove(disc(u, v + 0.585, 0.03, 0.055), 2);
}), { list: [['Navy', FOX_NAVY, FOX_STUFF]] });

// Maru Shiro, the round white one: an egg of a face with tall ears close together, flames over the brow and a small round mouth.
const MARU = [-0.5, 0.455, 0.06, 0.455, 0.065, 0.56, 0.1, 0.72, 0.15, 0.785, 0.19, 0.785, 0.24, 0.75, 0.33, 0.62, 0.41, 0.43, 0.455, 0.2, 0.468, 0, 0.462, -0.15, 0.425, -0.33, 0.33, -0.52, 0.2, -0.66, 0.08, -0.71, -0.5, -0.715];
const MARU_HOOK = [0.085, 0.3, 0.1, 0.35, 0.15, 0.37, 0.21, 0.34, 0.225, 0.27, 0.18, 0.18, 0.12, 0.09, 0.1, 0, 0.078, 0, 0.08, 0.09, 0.13, 0.19, 0.172, 0.27, 0.16, 0.315, 0.13, 0.325];
const MARU_EYE = [0.37, 0.012, 0.3, -0.1, 0.2, -0.19, 0.12, -0.215, 0.15, -0.15, 0.25, -0.06];
found('kbm-kitsune-maru-shiro', FOX, {}, metal((u, v) => {
  const a = abs(u), d = poly(a, v, MARU);
  if (d > 0.1) return;
  mask(d, smax(dome(d, 0.03, 0.11, 0.09), 0.04 + 0.17 * swelling(a, v + 0.13, 0.49, 0.61), 0.05) + 0.03 * smooth(0.12, 0, a) * smooth(0.05, -0.12, v) * smooth(-0.55, -0.35, v), 1);
  if (d > -0.02) return;
  groove(poly(a, v, [0.18, 0.72, 0.135, 0.62, 0.13, 0.47, 0.22, 0.43, 0.34, 0.33, 0.335, 0.43, 0.275, 0.59]), 2, 0.05);
  groove(poly(a, v, [-0.5, 0.4, 0.0, 0.4, 0.045, 0.28, 0.03, 0.1, 0.008, 0, -0.5, 0]) - 0.004, 2);
  groove(poly(a, v, MARU_HOOK) - 0.004, 2);
  groove(min(poly(a, v, [0.3, 0.225, 0.29, 0.15, 0.18, 0.06, 0.22, 0.13, 0.255, 0.2]), poly(a, v, [0.385, 0.14, 0.375, 0.085, 0.31, 0.07, 0.34, 0.12])), 2);
  groove(poly(a, v, MARU_EYE) - 0.005, 3, 0.05);
  groove(poly(a, v, [0.11, -0.085, 0.055, -0.13, 0.035, -0.2, 0.05, -0.28, 0.088, -0.315, 0.072, -0.22, 0.085, -0.15]) - 0.002, 2);
  groove(poly(a, v, [0.385, -0.12, 0.355, -0.205, 0.26, -0.25, 0.18, -0.315, 0.15, -0.27, 0.2, -0.22, 0.31, -0.185]), 2);
  groove(min(disc(a - 0.38, v + 0.225, 0.015), disc(a - 0.342, v + 0.262, 0.016), disc(a - 0.298, v + 0.292, 0.017), disc(a - 0.248, v + 0.32, 0.018)), 2);
  groove(poly(a, v, [-0.5, -0.455, 0.06, -0.463, 0.092, -0.49, 0.06, -0.56, -0.0, -0.605, -0.5, -0.605]), 2);
}), { list: [['Navy', FOX_NAVY, FOX_STUFF]] });

// --- KatzenKinder Capworks: Sentinel -------------------------------------------
// The head of a robot, sculpted in clay on a stock key and cast in two colors: a domed brow plate with a dial for an eye,
// a grille of upright ribs for a mouth, a rolled jaw along the front edge and a round bolt on each side.
const SENTINEL = (x, y, z) => {
  begin();
  const ax = abs(x);
  add(cap(x, y, z, 0.7, 0.1, 0, 1.0), 0);
  paint(0.72 - z - 0.03 * y, 1);
  if (z < 0.5) return dist();
  melt(limb(ax, y, z, 0, -0.5, 0.99, 0.5, -0.47, 0.96, 0.165, 0.15), 0.08, 1);
  melt(box(x, y + 0.12, z - 1.04, 0.47, 0.3, 0.27, 0.17), 0.06, 1);
  melt(box(x, y - 0.1, z - 0.94, 0.66, 0.5, 0.2, 0.12), 0.08, 1);
  melt(egg(ax - 0.59, y + 0.03, z - 1.11, 0.12, 0.17, 0.15), 0.04, 1);
  if (z > 1.0) for (let i = -2.5; i < 3; i++) carve(limb(x, y, z, i * 0.13, -0.02, 1.35, i * 0.132, -0.31, 1.3, 0.026), 0.02, 2);
  const v = (y - 0.36) + 0.14 * (z - 1.2), h = z - 1.14 + 0.12 * (0.36 - y);
  add(smax(box(x, v, h, 0.55 + 0.06 * v, 0.38, 0.38, 0.15), egg(x, v, h + 0.5, 0.92, 0.9, 0.92), 0.12), 1);
  if (z > 1.2) {
    const r = hypot(x, y - 0.38), a = atan2(y - 0.38, x), s = PI / 4, b = a - s * round(a / s);
    sink(min(abs(r - 0.105) - 0.024, r - 0.034), 0.045, 2, 0.02);
    sink(hypot(r * cos(b) - 0.215, r * sin(b)) - 0.034, 0.06, 2, 0.02);
  }
  return dist();
};
const CAST = (top, base, line) => ({ body: base, face: top, line });
found('katzenkinder-sentinel', 'body face line', { line: 'face' }, SENTINEL, { list: [
  ['Orange on white', CAST('#f0954e', '#ece8e0', '#b85a24')],
  ['Raspberry on white', CAST('#c63f5c', '#ece8e0', '#8a2440')],
  ['Coral on white', CAST('#f0676a', '#e9e6d2', '#b23a44')],
  ['Blue on purple', CAST('#5fb4cc', '#5a3270', '#2f7a94')],
  ['Blue on red', CAST('#6cbccc', '#a62c38', '#33808e')],
  ['Cream on red', CAST('#f4e8bc', '#cc4650', '#b89e6a')],
  ['Cream on orange', CAST('#f4e8b4', '#ee9a28', '#b89c5c')],
  ['Red on clear', CAST({ c: '#b81c38', clear: 0.25 }, { c: '#dcd6cc', clear: 0.6 }, '#7c0c22')],
  ['Orange on clear', CAST({ c: '#f09a1c', clear: 0.25 }, { c: '#dcd6cc', clear: 0.6 }, '#b4640c')],
] });

// --- KappaKapps: Undead Clackin' Kapp ------------------------------------------
// A dead man's hand that reaches out of a torn sleeve and holds on to the key: four bony fingers bent over the front edge,
// the thumb down the right side.
const FINGERS = [
  [-0.98, -0.18, [-0.3, 0.1, 1.4, 0.13, -0.5, -0.24, 1.36, 0.1, -0.69, -0.46, 1.25, 0.145, -0.76, -0.64, 0.98, 0.115, -0.72, -0.72, 0.76, 0.07]],
  [-0.48, 0, [-0.14, 0.1, 1.46, 0.13, -0.23, -0.32, 1.42, 0.1, -0.27, -0.6, 1.27, 0.155, -0.26, -0.77, 0.96, 0.125, -0.24, -0.82, 0.7, 0.07]],
  [0, 0.44, [0.12, 0.1, 1.48, 0.13, 0.17, -0.32, 1.44, 0.1, 0.21, -0.61, 1.31, 0.165, 0.26, -0.79, 0.98, 0.135, 0.24, -0.83, 0.7, 0.07]],
  [0.2, 0.96, [0.34, 0.1, 1.44, 0.13, 0.52, -0.26, 1.4, 0.11, 0.68, -0.52, 1.24, 0.16, 0.76, -0.73, 0.96, 0.135, 0.73, -0.79, 0.69, 0.07]],
];
const THUMB = [0.42, 0.45, 1.36, 0.16, 0.7, 0.26, 1.24, 0.13, 0.86, 0.06, 1.0, 0.13, 0.9, -0.06, 0.72, 0.06];
const UNDEAD = (x, y, z) => {
  begin(); gap = 9;
  add(cap(x, y, z, 0.68, 0.05, 0, 1.24), 0);
  if (z < 0.6) return min(dist(), 0.75 - z);
  const w = z - 0.08;
  if (near(-0.7, 0.72, -0.55, 0.5, 0.95, 1.6, x, y, w)) {
    melt(egg(x + 0.02, y - 0.05, w - 1.23, 0.64, 0.46, 0.28), 0.06, 1);
    // Sinews on the back of the hand.
    if (z > 1.3) for (const [a, b] of [[-0.24, -0.46], [-0.12, -0.23], [0.06, 0.17], [0.22, 0.49]]) if (abs(x - (a + b) / 2) < 0.3) melt(limb(x, y, w, a, 0.2, 1.5, b, -0.26, 1.46, 0.05, 0.075), 0.035, 1);
  }
  if (near(-1, 1, -1, 0.25, 0.6, 1.65, x, y, w)) for (const [a, b, p] of FINGERS) if (near(a, b, -1, 0.25, 0.6, 1.65, x, y, w)) { melt(tube(x, y, w, p), 0.05, 1); melt(ball(x - p[8], y - p[9], w - p[10], p[11] + 0.02), 0.03, 1); }
  if (near(0.2, 1.08, -0.18, 0.65, 0.6, 1.55, x, y, w)) { melt(tube(x, y, w, THUMB), 0.05, 1); melt(ball(x - 0.86, y - 0.06, w - 1.0, 0.15), 0.03, 1); }
  // The sleeve: two folds of cloth, the upper one torn slantwise.
  if (near(-0.78, 0.62, -0.05, 0.8, 0.9, 1.72, x, y, z)) {
    const u = x + 0.08, r = (abs(u / 0.61) ** 3 + abs((w - 0.9 + 0.1 * u * u) / 0.68) ** 3) ** (1 / 3), cuff = (r - 1) * 0.6;
    add(smax(smax(cuff - 0.02, y - 0.68, 0.08), 0.12 + 0.12 * x - y + 0.015 * sin(x * 13), 0.04), 2);
    add(smax(smax(cuff - 0.055, y - 0.72, 0.1), 0.34 - 0.16 * x - y + 0.02 * sin(x * 11 + 1), 0.04), 2);
  }
  return min(dist(), gap);
};
found('kappakapps-undead-clackin-kapp', 'body hand sleeve', { hand: 'body', sleeve: 'body' }, UNDEAD, { step: 0.7, list: [
  ['Bronze', { body: shiny('#6c4a38'), hand: shiny('#7e553b'), sleeve: '#5c4030' }, 'Laser-sintered 3D print with a bronze finish'],
] });

// --- JunkDrawer KeyCaps: First Flocked Fuzzy -----------------------------------
// Mou5e: a soft block of a mouse with bead eyes low on the front, a three-cornered nose and two big round ears that lean
// together. The Monty one has blood smeared all round its mouth.
const fluff = (x, y, z) => { if (dist() < 0.1) swell(0.016 * (noise(x * 24, y * 24, z * 24, 5) - 0.5)); };
const MOU5E = (x, y, z) => {
  begin();
  const ax = abs(x);
  add(cap(x, y, z, 0.82, 0.2, 0, 0.98), 0);
  melt(egg(x, y - 0.12, z - 0.85, 0.72, 0.68, 0.26), 0.12, 0);
  // An ear: a round plate, turned a little outwards and back, its top leaning in.
  const h = z - 1.16, py = y - 0.24 - 0.35 * h, px = ax - 0.54 + 0.26 * h, u = px * 0.88 + py * 0.47, n = (py * 0.88 - px * 0.47) * 0.94;
  melt(smax(disc(u, h, 0.47, 0.53), abs(n + 0.08 - 0.45 * u * u) - 0.09, 0.12) * 0.9, 0.07, 0);
  fluff(x, y, z);
  if (y < -0.5) {
    paint(max(poly(ax, z, [-0.5, 0.29, 0.3, 0.24, 0.55, 0.28, 0.82, 0.31, 0.86, 0.25, 0.7, 0.17, 0.52, 0.06, 0.3, 0.12, -0.5, 0.08]), y + 0.6), 3);
    raise(max(poly(ax, z, [-0.5, 0.47, 0.18, 0.47, 0.14, 0.36, 0.06, 0.25, -0.5, 0.25]), y + 0.6), 0.02, 2);
    add(ball(ax - 0.4, y + 0.85, z - 0.64, 0.155), 1);
  }
  return dist();
};
// Chanter: a green mask as large as the top of a fluffy black key, with sleepy eyes, a singing mouth, a dark stone on the
// brow and four rough lilac patches.
const CHANTER = (x, y, z) => {
  begin();
  const ax = abs(x), v = y - 0.04;
  add(cap(x, y, z, 0.82, 0.2, 0, 0.92), 0);
  fluff(x, y, z);
  if (z < 0.7) return dist();
  add(smax(rect(x * (1.03 - 0.12 * v), v, 0.7, 0.73, 0.46), z - 1.0 - 0.16 * sqrt(max(0, 1 - (x / 0.8) ** 2 - (v / 0.84) ** 2)), 0.08), 4);
  if (dist() > 0.25) return dist() - 0.12;
  const T = 1.0 + 0.16 * sqrt(max(0, 1 - (x / 0.8) ** 2 - (v / 0.84) ** 2)), h = z - T;
  melt(limb(ax, v, h, 0.1, 0.22, 0, 0.5, 0.24, -0.02, 0.075, 0.06), 0.08, 4);
  melt(egg(x, v - 0.02, h, 0.13, 0.24, 0.09), 0.08, 4);
  melt(egg(x, v + 0.52, h, 0.24, 0.12, 0.06), 0.08, 4);
  sink(disc(ax - 0.31, v - 0.05, 0.15, 0.11), 0.03, 4);
  add(max(egg(ax - 0.31, v - 0.05, h, 0.12, 0.1, 0.05), v - 0.06), 1);
  sink(disc(x, v + 0.38, 0.2, 0.1), 0.07, 8);
  add(egg(x, v + 0.46, h + 0.03, 0.17, 0.07, 0.05), 4);
  melt(max(abs(hypot(x, v + 0.5) - 0.22) - 0.045, -0.36 - v, abs(h) - 0.06), 0.03, 7);
  const g = 0.012 * sin(x * 42) * sin(v * 42);
  raise(poly(ax, v, [0.19, 0.37, 0.24, 0.62, 0.34, 0.68, 0.46, 0.62, 0.55, 0.46, 0.57, 0.3]) - 0.01, 0.025 + g, 5);
  raise(poly(ax, v, [0.26, -0.1, 0.52, -0.08, 0.5, -0.24, 0.42, -0.4, 0.36, -0.4]) - 0.01, 0.025 + g, 5);
  raise(poly(ax, v, [-0.5, 0.36, 0, 0.36, 0.13, 0.48, 0.16, 0.58, 0.1, 0.68, 0, 0.66, -0.5, 0.66]), 0.035, 6);
  return dist();
};
const felt = (c) => ({ c, matte: true });
found('junkdrawer-first-flocked-fuzzy', 'body eye nose smear face patch gem lip mouth', { nose: 'eye', smear: 'body', face: 'body', patch: 'face', gem: 'body', lip: 'face', mouth: 'body' }, MOU5E, { step: 0.7, list: [
  ['Monty', { body: felt('#f2efe8'), eye: '#b3122c', nose: felt('#b81a34'), smear: felt('#cc3a55') }, 'Resin covered in washable flock'],
  ["Witches' Brew", { body: felt('#22242e'), face: { c: ['#12a067', '#0c6e5a'], mix: 'marble' }, patch: felt('#8086dc'), gem: '#1b2834', lip: '#35c767', mouth: '#0a2a26', eye: '#6a8cd6' }, 'Resin, the sides covered in washable flock'],
  ['Ghost', { body: felt('#e6ecee'), eye: '#6cbbe8', nose: felt('#a2d3ec') }, 'Resin covered in washable flock'],
], shapes: { chanter: { map: CHANTER, step: 0.7, of: (name) => name === "Witches' Brew" } } });

// --- KachaKeys: Neon Tiger -------------------------------------------------------
// The head of a roaring tiger that rises straight out of the key: a blunt muzzle over an open jaw with long fangs, small pale
// eyes far back on the sides, and the ears laid flat towards the back corners.
const TIGER = (x, y, z) => {
  begin(); gap = 9;
  const ax = abs(x), far = ball(x, y, (z - 0.6) * 0.95, 1.5);
  if (far > 0.25) return far;
  add(cap(x, y, z, 0.74, 0.12, 0, 0.8), 0);
  // Neck and skull: one long slope from the brow down to the back corners.
  melt(limb(x * 0.78, y, z, 0, -0.02, 1.16, 0, 0.5, 0.72, 0.46, 0.5), 0.14, 0);
  melt(egg(x, y - 0.06, z - 0.66, 0.86, 0.88, 0.52), 0.14, 0);
  melt(egg(ax - 0.42, y - 0.1, z - 0.92, 0.4, 0.62, 0.38), 0.14, 0);
  if (near(0, 0.7, -0.35, 0.4, 1.1, 1.75, ax, y, z)) melt(limb(ax, y, z, 0.2, -0.04, 1.5, 0.44, 0.16, 1.4, 0.19, 0.15), 0.08, 0);
  const q = (ax - 0.86) * 0.8 + (y - 0.62) * 0.6, r = (y - 0.62) * 0.8 - (ax - 0.86) * 0.6;
  if (near(0.4, 1.2, 0.2, 1.0, 0.75, 1.2, ax, y, z)) melt(egg(q, r, z - 0.98 + 0.25 * q, 0.34, 0.22, 0.1), 0.06, 0);
  // Lower jaw, the hole of the mouth, tongue, then the muzzle whose lips come down to the corners of the mouth.
  if (near(0, 0.6, -1.15, 0.1, 0.55, 1.75, ax, y, z)) {
    melt(box(x, y + 0.56, z - 0.82, 0.38, 0.45, 0.21, 0.17), 0.08, 0);
    carve(box(x, y + 0.75, z - 1.12 - 0.1 * (y + 0.6), 0.29, 0.55, 0.13, 0.1), 0.03, 4);
    add(egg(x, y + 0.68, z - 1.0, 0.17, 0.32, 0.08), 1);
    melt(box(x, y + 0.48, z - 1.4, 0.36, 0.46, 0.2, 0.18), 0.12, 1);
    melt(egg(ax - 0.21, y + 0.72, z - 1.33, 0.23, 0.26, 0.19), 0.05, 1);
    melt(smax(egg(ax - 0.27, y + 0.42, z - 1.16 + 0.35 * (y + 0.4), 0.16, 0.4, 0.2), 0.9 - z, 0.05), 0.06, 1);
    if (near(0, 0.25, -1.15, -0.65, 1.05, 1.75, ax, y, z)) {
      melt(egg(x, y + 0.88, z - 1.55, 0.2, 0.14, 0.1), 0.03, 1);
      carve(egg(ax - 0.11, y + 1.02, z - 1.52, 0.055, 0.07, 0.045), 0.02, 4);
      carve(max(ax - 0.015, y + 0.8, z - 1.48, 1.12 - z), 0.03, 1);
    }
    if (near(0.1, 0.38, -1.02, -0.7, 0.88, 1.32, ax, y, z)) {
      add(limb(ax, y, z, 0.25, -0.82, 1.2, 0.26, -0.88, 0.94, 0.09, 0.025), 3);
      add(limb(ax, y, z, 0.2, -0.9, 0.98, 0.2, -0.94, 1.14, 0.065, 0.025), 3);
    }
    if (near(0.3, 0.6, -0.32, 0.1, 1.15, 1.45, ax, y, z)) {
      carve(egg(ax - 0.46, y + 0.12, z - 1.3, 0.12, 0.17, 0.1), 0.05, 0);
      add(egg(ax - 0.42, y + 0.13, z - 1.31 + 0.2 * (y + 0.13), 0.1, 0.15, 0.09), 2);
    }
  }
  if (z > 0.12 && dist() < 0.1 && (y > -0.1 || z < 0.72)) swell(smooth(0.12, 0.3, z) * 0.013 * sin(26 * (0.6 * ax + 0.75 * (y + z))) * smooth(-0.3, 0.1, y - z + 0.8));
  paint(max(0.1 - q, abs(z - 0.95) - 0.25), 5);
  return min(dist(), gap);
};
found('kachakeys-neon-tiger', 'body muzzle eye tooth mouth ear', { ear: 'muzzle', tooth: 'muzzle', mouth: 'body' }, TIGER, { step: 0.7, list: [
  ['Blue and violet', { body: { c: ['#3422a4', '#1c1454', '#231c74'], mix: 'fade', axis: 'z', clear: 0.3 }, muzzle: { c: ['#207ed2', '#2050ac', '#231c74', '#231c74', '#231c74'], mix: 'fade', axis: 'y', clear: 0.35 }, eye: '#e0e0d6', tooth: '#b4e2f6', mouth: '#100c38', ear: { c: '#5470bc', clear: 0.4 } }],
  ['Green and violet', { body: { c: ['#2c3a9a', '#1c2260', '#181a48'], mix: 'fade', axis: 'z', clear: 0.3 }, muzzle: { c: ['#48b862', '#2a7060', '#1a2450', '#181a48', '#181a48'], mix: 'fade', axis: 'y', clear: 0.35 }, eye: '#e0e0d6', tooth: '#b8eebc', mouth: '#0c1028', ear: { c: '#4a8a80', clear: 0.4 } }],
] });

// --- ICONKEYCAPS x ICONLABS: Holy Toad -------------------------------------------
// The lucky toad of the money god, squatting on curling clouds: a gold coin across its wide mouth, strings of coins down both
// sides, curly brows and hair, a studded bib on its belly and a flame on each elbow.
const TOAD_COINS = [[0.93, -0.36, 1.03], [0.92, -0.12, 1.12], [0.87, 0.12, 1.18], [0.79, 0.35, 1.2]];
const TOAD = (x, y, z) => {
  begin(); gap = 9;
  const ax = abs(x), far = ball(x, y, (z - 0.6) * 0.95, 1.5);
  if (far > 0.25) return far;
  // The clouds: a soft square block, wavy along its upper edge, with curls in its sides and tips like flames.
  const side = ax > abs(y), p = every(side ? y : x, 3, 0.64);
  add(cap(x, y, z, 0.93, 0.22, 0, 0.6 - 0.5 * p * p) - 0.02, 0);
  if (near(0, 1.2, -1.2, 1.2, 0.2, 1.08, ax, y, z)) {
    if (ax > 0.7 && abs(y) < 0.3) melt(limb(ax, y, z, 0.94, 0.04, 0.45, 1.0, 0.02, 0.86, 0.15, 0.02), 0.07, 0);
    if (y > 0.6) melt(limb(ax, y, z, 0.78, 0.86, 0.5, 0.7, 0.98, 1.05, 0.16, 0.02), 0.07, 0);
    if (y < -0.7) melt(limb(ax, y, z, 0.42, -0.93, 0.42, 0.5, -1.0, 0.7, 0.12, 0.02), 0.07, 0);
    if (z < 0.6 && dist() < 0.06) {
      const u = side ? p * sign(x) : p * sign(-x), q = z - 0.33;
      sink(min(arc(u, q, 0, 0, 0.15, -40, 200, 0.045), line(u, q, -0.14, -0.05, -0.31, -0.15, 0.04), arc(u, q, 0.04, 0, 0.055, -200, -20, 0.035)), 0.03, 1, 0.01);
    }
  }
  if (z < 0.36) return min(dist(), 0.5 - z);
  // Body, thighs, arms and feet.
  add(egg(x, y - 0.18, z - 0.84, 0.77, 0.76, 0.62), 2);
  if (near(0.3, 1.15, -1.1, 0.9, 0.4, 1.2, ax, y, z)) {
    melt(egg(ax - 0.62, y - 0.52, z - 0.78, 0.28, 0.34, 0.34), 0.08, 2);
    melt(limb(ax, y, z, 0.56, -0.38, 0.9, 0.8, -0.66, 0.78, 0.2, 0.19), 0.08, 2);
    melt(limb(ax, y, z, 0.8, -0.68, 0.72, 0.74, -0.84, 0.62, 0.17, 0.15), 0.05, 2);
    melt(egg(ax - 0.86, y - 0.44, z - 0.62, 0.17, 0.2, 0.13), 0.05, 2);
    if (z < 0.85) {
      const c = clamp(round((ax - 0.74) / 0.115 + 0.5), -1, 2) - 0.5, e = clamp(round((y - 0.42) / 0.12 + 0.5), -1, 2) - 0.5;
      add(egg(ax - 0.74 - c * 0.115, y + 0.97 - 0.02 * c * c, z - 0.57, 0.068, 0.1, 0.085), 6);
      add(egg(ax - 1.02 + 0.02 * e * e, y - 0.42 - e * 0.12, z - 0.59, 0.09, 0.068, 0.08), 6);
    }
    // The flame on the elbow.
    if (y < -0.5 && dist() < 0.06) {
      const u = ax - 0.8, w = z - 0.84;
      raise(poly(u, w, [-0.16, -0.06, -0.08, -0.13, 0.05, -0.12, 0.23, -0.05, 0.12, -0.01, 0.24, 0.08, 0.1, 0.07, 0.12, 0.18, -0.02, 0.11, -0.13, 0.06]), 0.04, 17);
      paint(max(poly(u, w, [-0.11, -0.04, -0.04, -0.09, 0.05, -0.08, 0.13, -0.045, 0.06, 0, 0.13, 0.055, 0.02, 0.05, -0.07, 0.04]), y + 0.5), 18);
    }
  }
  // Belly and bib.
  if (near(0, 0.6, -1.15, -0.4, 0.4, 1.3, ax, y, z)) {
    const belly = egg(x, y + 0.6, z - 0.88, 0.52, 0.44, 0.44), low = z - 0.9 - 0.6 * x * x;
    melt(belly, 0.03, 5);
    if (belly < 0.12) {
      add(smax(max(belly - 0.035, low), abs(low + 0.13) - 0.13, 0.03), 15);
      const a = ax < 0.23 ? 0.12 : 0.34, m = 0.6 * a * a, c = z > 0.765 + m ? 0.83 + m : 0.7 + m;
      add(ball(ax - a, y + 0.6 + 0.47 * sqrt(max(0, 1 - (a / 0.54) ** 2 - ((c - 0.88) / 0.47) ** 2)), z - c, 0.042), 16);
    }
  }
  if (near(0, 0.8, -0.85, 0.5, 0.75, 1.75, ax, y, z)) {
    // The head, white in front.
    add(egg(x, y + 0.2, z - 1.17, 0.71, 0.62, 0.4), 2);
    melt(egg(ax - 0.4, y + 0.46, z - 1.32, 0.29, 0.27, 0.24), 0.08, 3);
    paint(max(y + 0.26 - 0.1 * ax, ax - 0.7, 1.1 - z), 3);
    // Brow, bridge and nose.
    melt(egg(x, y + 0.24, z - 1.53, 0.3, 0.2, 0.15), 0.03, 3);
    melt(egg(x, y + 0.43, z - 1.49, 0.16, 0.15, 0.14), 0.03, 3);
    if (z > 1.5) paint(max(line(ax, y, 0.1, -0.2, 0.15, -0.31, 0.042), y + 0.1, ax - 0.25), 19);
    // Curls: the brows, then the hair.
    if (near(0.14, 0.8, -0.6, -0.12, 1.33, 1.75, ax, y, z)) add(min(limb(ax, y, z, 0.2, -0.46, 1.6, 0.34, -0.32, 1.6, 0.045, 0.13), ball(ax - 0.52, y + 0.28, z - 1.57, 0.125), ball(ax - 0.67, y + 0.28, z - 1.46, 0.115)), 7);
    if (near(0, 0.7, -0.2, 0.45, 1.3, 1.7, ax, y, z)) {
      add(tube(ax, y, z, [0.03, 0.02, 1.58, 0.07, 0.24, -0.04, 1.58, 0.1, 0.44, -0.08, 1.5, 0.1, 0.56, -0.05, 1.44, 0.12]), 8);
      add(tube(ax, y, z, [0.03, 0.12, 1.55, 0.07, 0.26, 0.1, 1.55, 0.105, 0.5, 0.12, 1.42, 0.11]), 8);
      add(tube(ax, y, z, [0.03, 0.2, 1.52, 0.07, 0.15, 0.26, 1.5, 0.11, 0.3, 0.32, 1.42, 0.11]), 8);
    }
  }
  if (near(0, 0.8, -1.25, -0.35, 0.9, 1.65, ax, y, z)) {
    // Lips, the coin between them, nose and eyes.
    melt(limb(ax, y, z, 0, -0.8, 1.32, 0.66, -0.52, 1.15, 0.15, 0.1), 0.05, 4);
    add(limb(ax, y, z, 0, -0.86, 1.05, 0.64, -0.52, 1.07, 0.11, 0.08), 4);
    const cy = y + 0.8, cz = z - 1.15, q = cz * 0.5 - cy * 0.866, n = cz * 0.866 + cy * 0.5, r = hypot(x, q);
    add(smax(r - 0.32, abs(n) - 0.06, 0.03), 13);
    if (n > 0 && n < 0.09 && r < 0.32 && dist() < 0.05) sink(max(ax, abs(q)) - 0.09, 0.03, 13, 0.015);
    add(egg(x, y + 0.64, z - 1.46 + 0.1 * (y + 0.64), 0.22, 0.16, 0.14), 9);
    add(egg(ax - 0.42, y + 0.56, z - 1.43, 0.175, 0.15, 0.15), 10);
    add(egg(ax - 0.42, y + 0.63, z - 1.49, 0.11, 0.105, 0.105), 11);
  }
  // The strings of coins, and the rope that they hang on.
  if (near(0.5, 1.15, -0.75, 0.65, 0.75, 1.5, ax, y, z)) {
    add(tube(ax, y, z, [0.58, -0.58, 1.12, 0.055, 0.76, -0.68, 1.05, 0.055, 0.92, -0.56, 1.05, 0.055, 0.95, -0.36, 1.06, 0.055]), 14);
    for (const [a, b, c] of TOAD_COINS) {
      const X = ax - a, Y = y - b, Z = z - c;
      if (hypot(X, Y, Z) - 0.26 > dist()) continue;
      const n = X * 0.8 - Y * 0.16 + Z * 0.58, s = X * -0.58 + Z * 0.81, t = Y + 0.16 * n, r = hypot(t, s);
      add(smax(r - 0.235, abs(n) - 0.045, 0.025), 12);
      if (n > 0 && r < 0.12 && dist() < 0.05) sink(max(abs(t + s), abs(t - s)) * 0.7 - 0.06, 0.06, 1, 0.01);
    }
  }
  if (near(0, 0.9, 0.3, 0.8, 1.1, 1.45, ax, y, z)) add(tube(ax, y, z, [0.8, 0.4, 1.2, 0.05, 0.62, 0.62, 1.22, 0.05, 0.3, 0.68, 1.33, 0.05, 0, 0.68, 1.36, 0.05]), 14);
  return min(dist(), gap);
};
found('iconkeycaps-x-iconlabs-holy-toad', 'body deep skin face lip belly toe brow hair nose eye pupil coin gold rope bib stud flame fire mark',
  { nose: 'brow' }, TOAD, {
    step: 0.8, defaults: { face: '#f6e6e2', belly: '#f0e2de', toe: '#f8ecf0', stud: '#f4dc7c', flame: '#f6d470', lip: '#fad6b0', hair: '#f6e090', eye: '#f4d86a', pupil: '#1c1c20', coin: '#f4c61c', gold: GOLD, mark: '#e0405c' }, list: [
      ['Red', { body: '#fae8b8', deep: '#c41c2a', skin: '#c4142c', brow: '#ea2c34', rope: '#6c2430', bib: '#e84a1c', fire: '#2c86c0' }, 'Resin, painted by hand'],
      ['Blue', { body: '#f2ead2', deep: '#4cb4d8', skin: '#1c4f98', brow: '#54bce6', nose: '#2a62ac', rope: '#d8242c', bib: '#3c4048', fire: '#4cc424' }, 'Resin, painted by hand'],
      ['Green', { body: '#742a26', deep: '#d8a040', skin: '#1f7444', brow: '#3cae70', nose: '#1f62b4', rope: '#d8202c', bib: '#3a9c5c', fire: '#1c8494' }, 'Resin, painted by hand'],
    ] });
