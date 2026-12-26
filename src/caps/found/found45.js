// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, clamp, smax, smin, ball, egg, box, limb, ring, slab, tube } from '../../render/sdf.js';
import { raise, sink } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { every, tri } from '../parts.js';
import { metal, sunk, above, path, soft, edge, less, word, disc, line, poly, rect, anod, shiny, coat, glows, BRASS } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round } = Math;

/** THOK's body: a little wider on top and less deep than RAMA's, with a sharper edge. */
const THOK = { wx: 0.67, wy: 0.77, edge: 0.035, corner: 0.13 };

// --- THOK: Terror Below Ulu ----------------------------------------------
// THOK'ULU, an octopus drawn in one winding groove: a round head, two eyes and arms that curl up on both sides. The brass is the underside.
const ULU = [
  [0.355, 0.29, 0.34, 0.37, 0.29, 0.45, 0.2, 0.515, 0.1, 0.53, 0.02, 0.52, -0.08, 0.46, -0.13, 0.38, -0.145, 0.3, -0.145, 0.16],
  [-0.185, 0.05, -0.215, -0.02, -0.215, -0.15, -0.28, -0.24, -0.28, -0.36, -0.24, -0.43, -0.17, -0.455],
  [-0.28, -0.24, -0.34, -0.17, -0.39, -0.145, -0.51, -0.14, -0.49, -0.2, -0.41, -0.24, -0.385, -0.29, -0.385, -0.38, -0.34, -0.48, -0.26, -0.55, -0.18, -0.565, -0.09, -0.54, -0.03, -0.47, -0.005, -0.4, -0.005, -0.1],
  [-0.39, -0.145, -0.4, -0.1, -0.32, -0.04, -0.28, 0.06, -0.32, 0.16, -0.4, 0.22, -0.51, 0.235, -0.47, 0.17, -0.4, 0.12, -0.385, 0.06, -0.42, 0, -0.47, -0.02, -0.5, -0.07],
  [-0.11, -0.05, -0.115, -0.4], [-0.11, -0.27, -0.2, -0.34],
  [0.24, -0.35, 0.14, -0.29, 0.1, -0.2, 0.1, -0.05], [0.1, -0.2, 0.1, -0.36, 0.13, -0.43, 0.18, -0.455, 0.24, -0.42, 0.275, -0.35, 0.275, -0.24, 0.22, -0.2, 0.2, -0.13, 0.2, -0.03],
  [0.275, -0.24, 0.33, -0.17, 0.4, -0.14, 0.38, -0.09, 0.3, -0.03, 0.27, 0.06, 0.3, 0.15, 0.38, 0.21, 0.49, 0.235, 0.46, 0.17, 0.4, 0.13, 0.375, 0.07, 0.42, 0, 0.48, -0.06, 0.495, -0.14, 0.4, -0.14],
  [0.495, -0.14, 0.48, -0.2, 0.42, -0.23, 0.375, -0.29, 0.375, -0.38, 0.32, -0.48, 0.24, -0.55, 0.16, -0.565, 0.08, -0.53, 0.035, -0.48],
];
const ULU_EYES = [[-0.18, 0.13, -0.12, 0.13, -0.085, 0.08, -0.13, 0.05, -0.18, 0.08], [0.045, 0.07, 0.09, 0.125, 0.145, 0.135, 0.135, 0.08, 0.09, 0.045]];
found('thok-terror-below-ulu', 'body groove brass', {}, metal((u, v) => {
  if (rect(u, v, 0.56, 0.62) > 0) return;
  let d = 1e9;
  for (const p of ULU) d = min(d, path(u, v, p, 0.026));
  for (const p of ULU_EYES) d = min(d, path(u, v, p, 0.024, true));
  sunk(d, 1, 0.05);
}, { ...THOK, sides: (x, y, z) => paint(max(z - 0.012, abs(x) - 0.9, abs(y) - 0.9), 2) }), { list: [['Terror Below', { body: coat('#69b899'), groove: coat('#4f9a7e'), brass: BRASS }, 'Powder-coated metal, sandblasted brass underside', 235]] });

// --- THOK: Gargantua, the black hole for GMK Galaxy ---------------------------------------------
// A black hole: a ring that glows in the dark, crossed by a bent band, round a hole that goes down in steps.
found('thok-galaxy-black-hole', 'body glow hole', {}, metal((u, v) => {
  if (disc(u, v, 0.66) > 0) return;
  const r = hypot(u, v - 0.03), band = abs(hypot(u, v - 0.855) - 0.945), ends = hypot(max(abs(u) - 0.49, 0), v - 0.047);
  sunk(max(r - 0.325, 0.085 - band), 0, 0.045);
  sunk(max(r - 0.268, 0.105 - band), 2, 0.12);
  sunk(max(abs(r - 0.41) - 0.05, 0.095 - band), 1, 0.02);
  sunk(abs(u) > 0.49 ? ends - 0.036 : band - 0.036, 1, 0.02);
}, THOK), { list: [['Black', { body: anod('#34353a'), glow: glows('#dcf7f8', '#a9f0f4'), hole: anod('#1d1d21') }, 'Black metal, resin that glows in the dark', 227]] });

// --- THOK: Stachio Bois ----------------------------------------------------
// A brass key with two brass beads for eyes and a black moustache that can be changed: a broad brush, or a handlebar with a monocle on it.
const STACHIO = { wx: 0.68, wy: 0.76, high: 1.04, tilt: 0.02, dish: 0, edge: 0.09, corner: 0.17, sides: (x, y, z) => { if (z < 0.13) carve(max(z - 0.1, 0.975 - max(abs(x), abs(y))) , 0.01, 2); } };
const BRUSH = [-0.1, 0.09, 0.14, 0.09, 0.28, 0.05, 0.37, -0.04, 0.42, -0.16, 0.43, -0.29, -0.1, -0.29];
const beads = (u, v) => add(egg(abs(u) - 0.35, v - 0.14, above() - 0.03, 0.068, 0.068, 0.085), 0);
found('thok-stachio-bois', 'body stache foot', {}, metal((u, v) => {
  beads(u, v);
  const d = less(soft(abs(u), v, BRUSH, 0.05), disc(u, v - 0.17, 0.05, 0.05));
  add(smax(d, abs(above()) - 0.13, 0.1), 1);
}, STACHIO), {
  shapes: { handlebar: { of: (name) => name.includes('monocle'), map: metal((u, v, x, y) => {
    beads(u, v);
    const h = above(), au = abs(u);
    add(egg(au - 0.155, v + 0.07, h - 0.01, 0.155, 0.19, 0.17), 1);
    melt(limb(au, v, h, 0.2, -0.13, 0.03, 0.46, -0.13, 0.03, 0.12, 0.065), 0.1, 1);
    add(smax(abs(hypot(u - 0.35, v - 0.15) - 0.14) - 0.035, abs(h) - 0.1, 0.03), 1);
  }, STACHIO) } },
  list: [
    ['Broad moustache', { body: anod('#b8975c'), stache: { c: '#252423', matte: true }, foot: anod('#85693f') }, 'Brushed brass, black plastic moustache'],
    ['Handlebar with a monocle', { body: anod('#b8975c'), stache: { c: '#252423', matte: true }, foot: anod('#85693f') }, 'Brushed brass, black plastic moustache'],
  ],
});

// --- THOK: The 925 Sterling Silver ---------------------------------------
// A plain Escape of polished silver with a deep scoop. Its hallmark, 925 in a long frame, is on the left side near the back.
found('thok-the-925-sterling-silver', 'body mark', {}, metal(() => {}, { ...THOK, dish: 0.09, edge: 0.05, corner: 0.09, sides: (x, y, z) => {
  if (x > -0.6 || abs(z - 0.36) > 0.3) return;
  const u = 0.4 - y, v = z - 0.36, d = min(edge(rect(u, v, 0.35, 0.17, 0.14), 0.026), word(u, v, '925', { cu: -0.03, tall: 0.18, r: 0.026, wide: 0.6, gap: 0.42 }), disc(u - 0.25, v - 0.08, 0.03));
  carve(max(d, -dist() - 0.012), 0.004, 1);
} }), { list: [['Sterling silver', { body: shiny('#c3c6cb'), mark: coat('#5a5d63') }, 'Solid 925 sterling silver']] });

// --- TTKCAP: Titanium Damascus Series --------------------------------------
// Two kinds of titanium folded together and heated until they shine in many colors. The layers cut through the whole key like stripes on a
// zebra, wavy and slanted, and the wide ones have the knot in the middle where they part. No two are the same; these follow the shop's photos.
const LAYERS = { wx: 0.68, wy: 0.76, edge: 0.025, corner: 0.11, dish: 0.05 };
const damascus = (field, more) => metal(() => {}, { ...LAYERS, ...more, sides: (x, y, z) => {
  if (dist() > 0.04) return;
  const f = field(x, y, z) + 0.5 * noise(x * 1.5 + 4, y * 1.5, z * 1.5, 7) + 0.1 * noise(x * 6 + 4, y * 6, z * 6, 9), t = f / 0.42, s = t - floor(t);
  if (s > 0.28 && s < 0.5) paint(-1, 1);
  else if (s > 0.78) paint(-1, 2);
} });
const layers = (...c) => ({ c, mix: 'fade', axis: 'y', metal: true, satin: true }), across = (...c) => ({ ...layers(...c), axis: 'x' });
found('ttkcap-titanium-damascus-series', 'body dark grey', { grey: 'dark' }, damascus((x, y, z) => 1.1 * y - 0.85 * x - 0.12 * x * y - 1.3 * z), {
  wide: (h, u) => damascus(u < 1.6 ? (x, y, z) => 1.15 * hypot(0.55 * (x - 1.5), y - 1.6 + 0.9 * (z - 1)) : (x, y, z) => {
    const v = y + 0.9 * (z - 1), a = 0.85 * (x - 0.1) + 0.5 * v, b = 0.85 * v - 0.5 * (x - 0.1);
    return (a * a - 1.1 * b * b) / (abs(a) + 0.7 * abs(b) + 0.25);
  }, { h }),
  list: [
    ['Yellow and violet', { body: layers('#a08a98', '#c79a54', '#e2c95a', '#e6e3a6', '#dfe6d4'), dark: layers('#5a48a4', '#7f4fb4', '#3f97a0', '#4a86b4', '#8b4bb2') }, 'Layered titanium, heat colored'],
    ['Pink and gold', { body: layers('#5f97b8', '#9ccbe0', '#b4d8e2', '#eef2d6'), dark: layers('#7a3a4a', '#d39a35', '#dc8a4a', '#e06ac0', '#d458c8') }, 'Layered titanium, heat colored'],
    ['Blue and grey', { body: layers('#5a8fc0', '#62b0e2', '#74bfe8'), dark: layers('#a06f38', '#8f6a4c', '#6c3a5c'), grey: '#7a8488' }, 'Layered titanium, heat colored'],
    ['Blue and yellow 2.25u', { body: across('#a9dbe8', '#c4e6e6', '#ece69c', '#e6d67c'), dark: across('#7a2a78', '#4a35a0', '#2358bc', '#2a6cc0'), grey: '#8a8378' }, 'Layered titanium, heat colored'],
    ['Blue and bronze 1.75u', { body: across('#5fb0de', '#6cbbe6', '#78c4ea'), dark: across('#4a62a8', '#5a4a94', '#8a5a48'), grey: '#76807e' }, 'Layered titanium, heat colored'],
    ['White and violet 1.5u', { body: across('#bfe2ea', '#e2f0e2', '#eee7a0'), dark: across('#8a3040', '#5a2a8c', '#2a5cb8'), grey: '#83857c' }, 'Layered titanium, heat colored'],
  ],
});

// --- Toycap Studio: Neo - Pilot --------------------------------------------
// A small white-faced animal in a leather flying helmet, with a fur collar and a buttoned jacket below, and big goggles pushed up on top.
// The face lies on a slope; v runs up along it and n stands out of it.
found('toycap-neo-pilot', 'body trim ring fur face eye nose lens strap patch stitch', {}, (x, y, z) => {
  const ax = abs(x), v = (y + 0.52) * 0.73 + (z - 0.72) * 0.683, n = (z - 0.72) * 0.73 - (y + 0.52) * 0.683;
  begin();
  add(smax(box(x, y, z - 0.42, 0.97, 0.99, 0.72, 0.26), n, 0.22), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // The jacket and the face sit back in the opening.
  const arch = rect(x, v + 0.33, 0.7, 0.87, 0.36);
  carve(max(arch, min(-n - 0.2, y + 0.9)), 0.08, 0);
  if (y < 0.2 && ax < 0.8) {
    paint(max(arch - 0.02, -0.42 - v, n + 0.1), 4);
    if (z < 0.36) {
      add(box(x, y + 0.88, z - 0.18, 0.1, 0.07, 0.19, 0.04), 1);
      add(egg(x, y + 0.95, abs(z - 0.17) - 0.085, 0.075, 0.05, 0.05), 3);
      add(egg(ax - 0.4, y + 0.9, z - 0.18, 0.19, 0.06, 0.045), 3);
    }
    const k = 1.09, X = x / k, A = ax / k, V = (v - 0.025) / k, N = n / k;
    add(egg(X, V + 0.21, N + 0.06, 0.65, 0.34, 0.36), 3);
    melt(egg(X, V + 0.06, N + 0.04, 0.24, 0.27, 0.3), 0.14, 3);
    melt(egg(A - 0.42, V + 0.02, N + 0.07, 0.19, 0.17, 0.17), 0.08, 3);
    add(ball(A - 0.36, V - 0.02, N - 0.05, 0.165), 5);
    add(egg(A - 0.3, V - 0.29, N - 0.03, 0.13, 0.08, 0.1), 3);
    add(slab(tri(X, -(V + 0.05), 0.075) - 0.025, N, 0.05, 0.325, 0.05), 6);
    carve(min(limb(A, V, N, 0.01, -0.15, 0.31, 0.06, -0.2, 0.3, 0.016), limb(A, V, N, 0.06, -0.2, 0.3, 0.21, -0.15, 0.27, 0.016)), 0.02, 4);
    const w = z - 0.42 - 0.3 * ax * ax;
    if (abs(w) < 0.4) { const d = egg(ax - 0.31, y + 0.94, w, 0.4, 0.17, 0.125); add(d < 0.06 ? d - 0.03 * noise(x * 9, y * 9, z * 9, 3) : d - 0.03, 3); }
  }
  // A seam of stitches beside the opening, a patch over the ear and the strap of the goggles.
  if (ax > 0.7) {
    const s = every(v + 0.05, 8, 0.15);
    if (y < 0.2) add(egg(ax - 0.845, s, n + 0.04, 0.035, 0.055, 0.05), 10);
    const r = hypot(y + 0.28, z - 0.46), t = atan2(z - 0.46, y + 0.28), a = t - round(t / 0.45) * 0.45;
    add(smax(r - 0.29, abs(ax - 0.95) - 0.075, 0.05), 9);
    add(ball(r * cos(a) - 0.26, r * sin(a), ax - 1.02, 0.04), 9);
    add(box(ax - 0.95, y - 0.3 - 0.25 * (z - 0.8), z - 0.8, 0.07, 0.13, 0.33, 0.04), 8);
    add(max(edge(rect(y - 0.32, z - 0.98, 0.17, 0.12, 0.07), 0.035), abs(ax - 0.98) - 0.07), 3);
  }
  if (z > 0.8) {
    const gv = (y - 0.36) * 0.9 + (z - 1.2) * 0.436, gn = (z - 1.2) * 0.9 - (y - 0.36) * 0.436, gx = ax - 0.42, r = hypot(gx, gv);
    add(smax(smin(disc(gx, gv + 0.02, 0.45, 0.42), rect(x, gv - 0.05, 0.4, 0.27, 0.1), 0.12), abs(gn + 0.05) - 0.12, 0.08), 1);
    add(smax(r - 0.37, abs(gn - 0.08) - 0.12, 0.06), 2);
    carve(max(r - 0.23, 0.08 - gn), 0.02, 2);
    add(egg(gx, gv, gn - 0.06, 0.225, 0.225, 0.13), 7);
    const t = atan2(gv, gx), a = t - round(t / 0.628) * 0.628;
    add(ball(r * cos(a) - 0.3, r * sin(a), gn - 0.2, 0.034), 2);
  }
  return dist();
}, { step: 0.8, list: [
  ['Base', { body: '#a2a3a8', trim: '#232c49', ring: '#e6e6e8', fur: '#f0eff0', face: '#74767c', eye: '#26262b', nose: '#d98c98', lens: { c: ['#1c2f7a', '#2a62cc', '#4f93ee'], mix: 'marble', scale: 1.6, metal: true }, strap: '#232c49', patch: '#232c49', stitch: '#dcdcdf' }],
  ['Monochrome', { body: '#262f4c', trim: '#e6e6e8', ring: '#97989c', fur: '#f0eff0', face: '#74767c', eye: '#26262b', nose: '#d98c98', lens: { c: ['#1c2f7a', '#2a62cc', '#4f93ee'], mix: 'marble', scale: 1.6, metal: true }, strap: '#a2a3a8', patch: '#e2e2e5', stitch: '#1d2540' }],
] });

// --- Toro Studio: Guardians of Alhambra --------------------------------------
// Five plump guards seen from their front, each lying in the cap like in a cradle and leaning a little towards the typist: a dog in a horned
// helmet, a veiled lady, a pig with a shield, a one-eyed crocodile and a capybara in a turban. They share one list of parts.
const GUARD = 'body cloth skin face white gold black red gem armour wrap print boot plume hilt';
/** What all five have in common: a rough outer limit, then `draw` with the point leant forward, x, |x| and the point as it was. */
const guard = (draw, high = 0.66) => (x, Y, Z) => {
  const far = box(x, Y, Z - high, 1.02, 0.99, high, 0.2);
  if (far > 0.12) return far - 0.02;
  begin();
  draw(x, Y * 0.96 + (Z - 0.8) * 0.28, 0.82 + (Z - 0.8) * 0.96 - Y * 0.28, abs(x), Y, Z);
  return dist();
};
/** The sole of a boot, turned up towards whoever looks at it: wide at the toes, with a line where the heel begins. */
const sole = (ax, Y, Z, bx, by, bz, a, b, m) => {
  const t = (Y - by) * 0.77 + (Z - bz) * 0.64, p = (ax - bx) * 0.97 + t * 0.242, q = t * 0.97 - (ax - bx) * 0.242, n = (Z - bz) * 0.77 - (Y - by) * 0.64;
  add(smax(disc(p, q, a * (1 - 0.35 * clamp(q / b, -0.6, 0.6)), b), abs(n + 0.06) - 0.2, 0.08), m);
  carve(max(abs(q + b * 0.35) - 0.018, 0.1 - n, abs(p) - a), 0.01, m);
};
const PLUME = [0.05, 0.98, 1.08, 0.09, 0.24, 0.86, 1.18, 0.12, 0.45, 0.78, 1.1, 0.1, 0.66, 0.68, 0.98, 0.08, 0.84, 0.52, 0.84, 0.03];
const STUDS = [0.1, 0.56, 0.28, 0.71, 0.5, 0.7, 0.66, 0.54, 0.86, 0.43, 0.79, 0.31, 0.9, 0.17];
const BROW = [-0.1, 0.39, 0, 0.46, 0.17, 0.66, 0.38, 0.75, 0.6, 0.64, 0.71, 0.46, 0.8, 0.22, 1.2, 0.05, 1.2, 1.4, -0.1, 1.4];
const HELM = [-0.02, 0.44, 0.17, 0.66, 0.38, 0.75, 0.6, 0.64, 0.71, 0.46, 1, 0.4], CHEEK = [0.74, 0.45, 0.82, 0.22, 0.98, 0.12];
const toro = guard((x, y, z, ax, Y, Z) => {
  // Red coat below, armour and sleeves along the sides.
  add(box(x, Y - 0.03, Z - 0.34, 0.94, 0.93, 0.36, 0.16), 1);
  if (Y > -0.8) paint(Y + 0.45, 9);
  if (y > 0.1) paint(0.12 - y, 0);
  add(egg(x, y + 0.45, z - 0.55, 0.78, 0.5, 0.42), 9);
  if (y < -0.3 && dist() < 0.4) {
    const pleat = abs(every(x + Y + Z, 12, 0.2)), cross = abs(every(x - Y - Z, 12, 0.2));
    add(box(ax - 0.33, Y + 0.84, Z - 0.56, 0.32, 0.12, 0.2, 0.08) + 0.012 * max(0, 1 - min(pleat, cross) / 0.03), 9);
    add(limb(ax, Y, Z, 0.05, -0.95, 0.36, 0.64, -0.94, 0.36, 0.04), 4);
    add(limb(ax, Y, Z, 0, -0.86, 0.76, 0.66, -0.7, 0.84, 0.075) + 0.008 * sin(60 * (Y + Z)), 5);
    add(egg(x, y + 0.49, z - 0.94, 0.11, 0.11, 0.07), 9);
    add(egg(x, y + 0.49, z - 0.97, 0.06, 0.06, 0.07), 8);
    // The soles of the boots.
    sole(ax, Y, Z, 0.77, -0.76, 0.72, 0.18, 0.29, 12);
  }
  // The cream head with the tan muzzle, the tongue out.
  add(egg(x, y - 0.2, z - 0.68, 0.92, 0.5, 0.42), 3);
  if (y < 0.1) {
    add(egg(x, y + 0.24, z - 0.72, 0.56, 0.13, 0.27), 4);
    add(limb(ax, y, z, 0, -0.35, 0.92, 0.32, -0.29, 0.88, 0.05), 11);
    melt(limb(ax, y, z, 0.32, -0.29, 0.88, 0.52, -0.18, 0.82, 0.05), 0.02, 11);
    add(limb(ax, y, z, 0.96, 0.05, 0.6, 0.86, -0.18, 0.82, 0.16), 7);
    add(egg(ax - 0.79, y + 0.26, z - 0.95, 0.15, 0.14, 0.12), 2);
  }
  if (z > 0.6 && dist() < 0.25) {
    add(egg(ax - 0.33, y - 0.36, z - 0.9, 0.24, 0.27, 0.2), 2);
    melt(egg(ax - 0.17, y - 0.12, z - 1.02, 0.21, 0.14, 0.16), 0.05, 2);
    add(egg(x, y + 0.06, z - 1.0, 0.125, 0.15, 0.09), 7);
    carve(max(abs(x) - 0.012, abs(y + 0.07) - 0.1, 1.04 - z), 0.01, 7);
    add(egg(x, y - 0.24, z - 1.13, 0.11, 0.075, 0.09), 6);
    add(egg(ax - 0.3, y - 0.57, z - 0.93, 0.2, 0.12, 0.18), 4);
    add(limb(ax, y, z, 0.53, 0.42, 1.01, 0.38, 0.47, 1.08, 0.035, 0.065), 6);
    add(limb(ax, y, z, 0.38, 0.47, 1.08, 0.2, 0.38, 1.09, 0.065, 0.02), 6);
  }
  if (y > 0) {
    // The helmet: a shell over the back of the head with a studded edge, a crest and a plume that falls to the right.
    const shell = min(egg(x, y - 0.42, z - 0.68, 0.98, 0.58, 0.56), box(x, y - 0.5, z - 0.5, 0.97, 0.42, 0.4, 0.25));
    if (shell > 0.2) add(shell - 0.09, 0);
    else {
      add(smax(shell, poly(ax, y, BROW), 0.05), 0);
      const trim = min(path(ax, y, HELM, 0.042), path(ax, y, CHEEK, 0.042));
      if (trim < 0.1) {
        add(smax(smax(trim, shell - 0.05, 0.04), -shell - 0.1, 0.04), 4);
        if (trim < 0) for (let i = 0; i < STUDS.length; i += 2) add(ball(ax - STUDS[i], y - STUDS[i + 1], shell - 0.05, 0.028), 4);
      }
    }
    add(egg(x, y - 0.44, z - 1.15, 0.1, 0.08, 0.09), 4);
    if (abs(x) < 0.2) carve(max(abs(disc(x, y - 0.68, 0.11, 0.14)) - 0.018, 1 - z), 0.01, 0);
    add(egg(x, y - 0.93, z - 0.98, 0.2, 0.12, 0.12), 0);
    add(tube(x, y, z, PLUME) + 0.012 * sin(26 * (y + 0.6 * x)), 13);
    // Square ears at the corners, white inside.
    const ear = max(ax - 0.95, y - 0.98, (1.44 - ax - y) * 0.707);
    add(smax(ear, abs(z - 0.62) - 0.36, 0.07), 2);
    if (z > 0.8 && dist() < 0.02) paint(poly(ax, y, [0.66, 0.89, 0.88, 0.92, 0.88, 0.68]), 4);
  }
  // A short sword in one hand, the end of its sheath in the other.
  if (z < 0.8) return;
  if (x < -0.4) { add(limb(x, y, z, -0.68, -0.1, 1.08, -0.6, 0.36, 1.12, 0.06, 0.03), 4); add(limb(x, y, z, -0.88, -0.14, 1.04, -0.5, -0.16, 1.06, 0.055, 0.045), 14); }
  else if (x > 0.5) add(limb(x, y, z, 0.66, -0.18, 1.06, 0.8, -0.18, 1.06, 0.055), 14);
});
// A lady with a veil under her eyes, printed with the grin of the Toro cat, a white net on her hair, cat ears in the hood and gold everywhere.
const lady = guard((x, y, z, ax, Y, Z) => {
  add(box(x, Y, Z - 0.36, 0.95, 0.96, 0.4, 0.22) + 0.018 * sin(7 * x + 5 * Y - 6 * Z), 0);
  // The face, and the veil over the lower half of it with a ridge for the nose.
  add(egg(x, y - 0.24, z - 0.72, 0.7, 0.42, 0.42), 2);
  const hem = y - 0.02 + 0.55 * ax - 0.75 * ax * ax;
  if (y < 0.4) {
    melt(egg(x, y + 0.62, z - 0.5, 0.84, 0.32, 0.36) + 0.02 * sin(16 * (y - z) - 6 * ax), 0.1, 0);
    const veil = smin(egg(x, y + 0.26, z - 0.68, 0.8, 0.64, 0.6), limb(x, y, z, 0, -0.03, 1.2, 0, -0.45, 1.12, 0.1, 0.17), 0.16);
    add(smax(veil, hem, 0.05), 3);
    if (veil < 0.05 && ax < 0.6) paint(min(
      path(ax, y, [0, -0.2, 0.16, -0.22, 0.3, -0.3, 0.42, -0.24], 0.024), path(ax, y, [0.32, -0.36, 0.22, -0.5, 0.12, -0.66], 0.028), disc(ax - 0.42, y + 0.4, 0.075, 0.1),
      disc(x, y + 0.45, 0.13, 0.085), disc(x, y + 0.54, 0.07, 0.1), poly(ax, y, [0.08, -0.24, 0.2, -0.27, 0.14, -0.38]), disc(ax, y + 0.27, 0.05, 0.04)), 11);
  }
  if (z > 0.8 && y > -0.05 && y < 0.5 && dist() < 0.05) {
    // Eyes that look aside under dark lids.
    paint(poly(ax, y, [0.1, 0.05, 0.2, 0.17, 0.36, 0.25, 0.6, 0.3, 0.58, 0.17, 0.5, 0.02, 0.34, -0.03]), 6);
    paint(poly(ax, y, [0.17, 0.05, 0.3, 0.16, 0.55, 0.22, 0.49, 0.05, 0.32, -0.01]), 4);
    paint(max(disc(ax - 0.29, y - 0.06, 0.1, 0.09), poly(ax, y, [0.16, 0.05, 0.3, 0.15, 0.55, 0.2, 0.46, 0.04, 0.3, 0])), 8);
  }
  if (y > -0.1) {
    // The net hangs from the gold band in two halves, and shows again above it.
    const line1 = 0.76 - 0.5 * ax * ax, low = 0.6 - 0.75 * max(0, ax - 0.06) + 0.02 * sin(14 * ax), net = egg(x, y - 0.4, z - 0.72, 0.98, 0.66, 0.56);
    if (net < 0.15) {
      const g = min(abs(every(x, 14, 0.13)), abs(every(y + 0.4 * ax, 14, 0.11)));
      add(smax(net + 0.03 * max(0, 1 - g / 0.03), max(low - y, y - line1 - 0.32 + 0.5 * ax, 0.04 - y) * 0.8, 0.04), 1);
    } else add(net - 0.06, 1);
    add(smax(egg(x, y - 0.42, z - 0.66, 1.0, 0.62, 0.52), 0.8 - y - 0.5 * ax, 0.05), 0);
    if (net < 0.3) add(min(hypot(net - 0.02, (y - line1 - 0.04) * 0.8), hypot(net - 0.02, (y - line1 + 0.05) * 0.8)) - 0.055, 5);
    add(limb(ax, y, z, 0.7, 0.76, 0.84, 0.86, 1.0, 1.36, 0.27, 0.02), z > 1.08 - 0.3 * (ax - 0.7) ? 12 : 0);
    // The jewel on her forehead.
    if (ax < 0.4) {
      add(slab(max(disc(x, y - 0.5, 0.27, 0.2), y - 0.56), z, 0.9, 1.25, 0.05), 5);
      add(ball(ax - 0.12, y - 0.41, z - 1.26, 0.045), 7);
      add(egg(x, y - 0.31, z - 1.2, 0.045, 0.08, 0.05), 5);
    }
  }
  if (ax > 0.5) {
    // Earrings with red stones, and a cord down each side.
    add(limb(ax, y, z, 0.84, 0.04, 0.94, 0.8, -0.26, 0.96, 0.055, 0.07), 5);
    add(limb(ax, y, z, 0.85, 0, 1.0, 0.82, -0.18, 1.03, 0.025, 0.035), 10);
    add(egg(ax - 0.79, y + 0.4, z - 0.9, 0.15, 0.19, 0.15), 5);
    const u = ax - 0.79, v = y + 0.4, t = atan2(v, u), a = t - round(t / 1.047) * 1.047, q = hypot(u, v);
    if (z > 0.9) add(ball(q * cos(a) - 0.09, q * sin(a), z - 1.03, 0.035), 7);
    add(ball(ax - 0.78, y + 0.63, z - 0.84, 0.06), 5);
    add(limb(ax, y + 0.03 * sin(9 * y), z, 0.97, 0.3, 0.72, 0.96, -0.6, 0.66, 0.045, 0.03), 5);
  }
}, 0.7);
// A pig with a white cloth over its head, a stick in one hand and a big golden shield with six petals in the other.
const pig = guard((x, y, z, ax, Y, Z) => {
  add(box(x, Y, Z - 0.36, 0.94, 0.95, 0.4, 0.2), 2);
  if (Y > -0.35) paint(0.3 - Y - 0.9 * Z, 0);
  if (Y > -0.8) paint(max(Y + 0.35, abs(Z - 0.4) - 0.6), 1);
  // Head, snout, ears; the white cloth lies round it like a scarf.
  add(smin(box(x, y - 0.42, z - 0.62, 0.9, 0.52, 0.42, 0.34), egg(x, y - 0.1, z - 0.7, 0.86, 0.5, 0.42), 0.15), 2);
  if (y > 0.4) add(smax(box(x, y - 0.46, z - 0.62, 0.94, 0.54, 0.47, 0.34), 0.7 + 0.35 * ax * ax - y, 0.05), 0);
  add(egg(x, y - 0.98, z - 0.86, 0.5, 0.1, 0.2), 9);
  add(limb(ax, y, z, 0.95, 0.5, 0.55, 0.92, -0.25, 0.62, 0.1, 0.16), 0);
  if (y < 0) {
    add(egg(x, y + 0.42, z - 0.62, 0.74, 0.24, 0.36), 0);
    add(egg(x, y + 0.24, z - 0.8, 0.42, 0.09, 0.2), 9);
    add(egg(x, y + 0.78, z - 0.42, 0.78, 0.26, 0.4) + (abs(every(x, 8, 0.24)) < 0.02 ? 0.012 : 0), 1);
  }
  if (y > 0.4) {
    const e = limb(ax, y, z, 0.68, 0.72, 0.9, 0.95, 1.0, 1.12, 0.24, 0.04);
    add(e, 2);
    carve(egg(ax - 0.9, y - 0.76, z - 1.08, 0.08, 0.2, 0.14), 0.03, 12);
  }
  if (z > 0.7) {
    paint(disc(ax - 0.7, y - 0.05, 0.17, 0.21), 3);
    add(egg(x, y - 0.12, z - 1.03, 0.3, 0.23, 0.2), 2);
    carve(egg(ax - 0.11, y - 0.15, z - 1.24, 0.055, 0.1, 0.09), 0.02, 3);
    if (dist() < 0.15) {
      raise(disc(ax - 0.26, y - 0.6, 0.085, 0.055), 0.04, 6);
      raise(min(disc(ax - 0.28, y - 0.43, 0.075, 0.07), poly(ax, y, [0.23, 0.48, 0.35, 0.45, 0.46, 0.56])), 0.04, 6);
    }
  }
  if (x < 0.2) {
    // Stick, glove and sleeve, the foot below them, and a horn in a pouch.
    add(limb(x, y, z, -0.42, -0.3, 1.02, -0.6, 0.58, 1.3, 0.06, 0.06) + 0.008 * sin(30 * y), 11);
    add(limb(x, y, z, -0.84, -0.4, 0.78, -0.56, -0.4, 0.92, 0.15, 0.16), 9);
    add(egg(x + 0.38, y + 0.4, z - 0.98, 0.15, 0.15, 0.14), 6);
    add(limb(x, Y, Z, -0.25, -0.78, 1.02, -0.12, -1.0, 0.74, 0.1, 0.02), 4);
    add(egg(x + 0.29, Y + 0.72, Z - 1.0, 0.17, 0.17, 0.16) + 0.012 * sin(30 * x), 10);
    add(limb(x, Y, Z, -0.66, -0.66, 0.5, -0.7, -0.8, 0.66, 0.2, 0.18), 2);
    const [p, q] = [x + 0.7, (Y + 0.8) * 0.77 + (Z - 0.74) * 0.64], n = (Z - 0.74) * 0.77 - (Y + 0.8) * 0.64;
    add(egg(p, q, n, 0.2, 0.22, 0.13), 6);
    carve(min(limb(p, q, n, 0, 0.02, 0.13, 0, 0.24, 0.1, 0.022), limb(abs(p), q, n, 0, 0, 0.13, 0.17, -0.09, 0.08, 0.022)), 0.02, 6);
  }
  if (x > -0.2) {
    const p = x - 0.55, q = (y + 0.45) * 0.9 + (z - 1.0) * 0.436, n = (z - 1.0) * 0.9 - (y + 0.45) * 0.436, r = hypot(p, q);
    add(limb(x, y, z, 0.8, -0.35, 0.6, 0.6, -0.5, 0.8, 0.16, 0.12), 9);
    if (r > 0.75) add(r - 0.6, 5);
    else {
      add(smax(r - 0.53, abs(n) - 0.055, 0.05), 5);
      carve(max(r - 0.43, 0.01 - n), 0.02, 3);
      const t = atan2(q, p) + 0.3, a = t - round(t / 1.0472) * 1.0472, c = r * cos(a), d = r * sin(a);
      add(egg(c - 0.29, d, n - 0.01, 0.15, 0.12, 0.075), 5);
      add(ball(p, q, n - 0.05, 0.05), 5);
      const w = atan2(q, p) + 0.82, b = w - round(w / 1.0472) * 1.0472;
      add(ball(r * cos(b) - 0.105, r * sin(b), n - 0.05, 0.035), 7);
    }
  }
}, 0.72);
// A crocodile with a scar over one eye and a sword between its teeth. It wears plate armour, a white cloth on its back, and carries a horn of sand.
const croc = guard((x, y, z, ax, Y, Z) => {
  add(box(x, Y, Z - 0.34, 0.92, 0.94, 0.38, 0.2), Y > 0 ? 0 : 9);
  if (Y < -0.6) paint(max(-0.5 - Y, 0.45 - ax), 0);
  add(egg(ax - 0.7, y - 0.68, z - 0.72, 0.3, 0.36, 0.42) + 0.012 * sin(16 * y + 10 * ax), 0);
  if (y > 0.5) add(egg(x, y - 0.86, z - 0.8, 0.5, 0.14, 0.3) + 0.015 * sin(34 * x), 0);
  if (y < 0) {
    // The armour in plates, with studs and a belt: w runs on from the top down the front.
    add(egg(x, Y + 0.45, Z - 0.52, 0.86, 0.52, 0.46), 9);
    if (dist() < 0.06 && ax < 0.75 && Y < -0.3) {
      const u = x - 0.12, w = Y + Z + 0.12, b = dist();
      sink(min(abs(every(u, 7, 0.25)), abs(every(w, 9, 0.22))) - 0.014, 0.03, 9);
      add(hypot(every(u - 0.055, 6, 0.25), every(w - 0.05, 8, 0.22), b) - 0.036, 5);
      add(smax(abs(w + 0.02) - 0.055, abs(b) - 0.04, 0.02), 5);
      add(egg(x - 0.02, w + 0.02, b, 0.16, 0.1, 0.09), 5);
    }
    add(limb(x, y, z, -0.24, -0.3, 0.94, 0.55, -0.24, 0.84, 0.11, 0.12) + 0.012 * sin(30 * (y + 0.3 * x)), 10);
  }
  // Pale head, the brown mask with the long snout, and the jaw below it.
  add(egg(x, y - 0.24, z - 0.7, 0.92, 0.52, 0.44), 2);
  if (z > 0.6) {
    add(egg(x, y + 0.08, z - 1.0, 0.31, 0.16, 0.2), 2);
    add(egg(x, y - 0.46, z - 0.78, 0.8, 0.36, 0.42), 3);
    melt(egg(x, y - 0.17, z - 1.08, 0.42, 0.21, 0.23), 0.1, 3);
    melt(egg(ax - 0.2, y - 0.27, z - 1.24, 0.12, 0.1, 0.09), 0.06, 3);
    carve(egg(ax - 0.2, y - 0.27, z - 1.35, 0.055, 0.045, 0.06), 0.02, 6);
    add(limb(ax, y, z, 0.2, 0.0, 1.22, 0.2, -0.14, 1.2, 0.055, 0.015), 4);
    add(limb(ax, y, z, 0.36, 0.03, 1.1, 0.37, -0.12, 1.07, 0.06, 0.015), 4);
    if (x < 0) {
      add(egg(x + 0.47, y - 0.44, z - 1.03, 0.22, 0.15, 0.15), 3);
      if (dist() < 0.08) raise(path(x, y, [-0.4, 0.66, -0.5, 0.45, -0.6, 0.28, -0.72, 0.1], 0.016), 0.015, 7);
    } else {
      add(egg(x - 0.48, y - 0.47, z - 1.02, 0.23, 0.13, 0.15), 4);
      paint(max(abs(disc(x - 0.4, y - 0.47, 0.14, 0.2)) - 0.045, 0.4 - x, 0.95 - z, abs(y - 0.47) - 0.13), 7);
      add(limb(x, y, z, 0.24, 0.52, 1.16, 0.66, 0.66, 1.05, 0.055), 3);
      // The sword, its blade between the teeth.
      add(box(x - 0.56, y - 0.1, z - 1.04, 0.24, 0.1, 0.05, 0.03), 4);
      add(limb(x, y, z, 0.8, 0.22, 1.02, 0.64, -0.08, 1.12, 0.065, 0.07), 11);
      add(limb(x, y, z, 0.74, 0.04, 1.06, 0.92, -0.08, 0.96, 0.06, 0.07), 11);
    }
  }
  if (y > 0.4) {
    add(min(limb(ax, y, z, 0.25, 0.64, 1.02, 0.33, 0.82, 1.14, 0.19, 0.11), limb(ax, y, z, 0.48, 0.76, 0.98, 0.55, 0.98, x < 0 ? 1.12 : 1.26, 0.21, x < 0 ? 0.12 : 0.04)), 12);
  }
  if (x < -0.05 && y < 0.1) {
    // The horn of sand, wrapped in white at its mouth.
    add(egg(x + 0.6, y + 0.68, z - 0.78, 0.4, 0.29, 0.26) + 0.012 * sin(20 * (x - y)), 0);
    add(egg((x + 0.62) * 0.8 - (y + 0.52) * 0.6, (y + 0.52) * 0.8 + (x + 0.62) * 0.6, z - 0.92, 0.26, 0.36, 0.28), 1);
    add(ball(x + 0.36, y + 0.34, z - 1.0, 0.18), 1);
    add(ball(x + 0.28, y + 0.18, z - 1.06, 0.1), 1);
    add(limb(x, y, z, -0.95, -0.1, 0.72, -0.8, -0.18, 0.92, 0.15, 0.12), 3);
    add(egg(every(x + 0.78, 3, 0.11), y + 0.24, z - 1.0, 0.05, 0.09, 0.07), 4);
    add(ball(x + 0.9, y + 0.36, z - 0.96, 0.05), 7);
    add(ball(x + 0.22, y + 0.8, z - 0.92, 0.05), 7);
    add(egg(x + 0.78, Y + 0.84, Z - 0.3, 0.2, 0.18, 0.2), 6);
  } else if (x > 0.4 && y < 0.2) {
    add(limb(x, y, z, 0.95, 0, 0.62, 0.82, -0.26, 0.86, 0.17, 0.15), 3);
    add(limb(x, y, z, 0.7, -0.18, 0.95, 0.94, -0.18, 0.9, 0.05), 5);
    add(egg(x - 0.82, y + 0.5, z - 0.74, 0.19, 0.16, 0.24), 8);
    add(limb(every(x - 0.81, 3, 0.12), y, z, 0, -0.32, 0.98, 0, -0.45, 0.98, 0.05, 0.015), 4);
    add(egg(x - 0.78, Y + 0.84, Z - 0.42, 0.21, 0.2, 0.26), 6);
  }
}, 0.7);
// A sleepy capybara in a wound turban, a notched knife across its belly, showing the soles of its boots.
const capy = guard((x, y, z, ax, Y, Z) => {
  add(box(x, Y, Z - 0.34, 0.93, 0.95, 0.38, 0.2), Y > 0.2 ? 0 : 1);
  if (Y > -0.6) paint(max(Y - 0.05, -Y - 0.5), 9);
  if (y < 0) {
    const belly = egg(x, y + 0.62, z - 0.6, 0.6, 0.42, 0.42), r = hypot(x, y + 0.85);
    add(belly + (belly < 0.05 && min(abs(r - 0.42), max(abs(sin(4 * atan2(y + 0.85, x))) * r * 0.25, r - 0.42)) < 0.02 ? 0.018 : 0), 9);
    add(limb(ax, Y, Z, 0, -0.9, 0.72, 0.62, -0.72, 0.86, 0.085, 0.07) + 0.01 * sin(50 * (Y + Z)), 10);
    add(box(x, Y + 0.93, Z - 0.42, 0.26, 0.05, 0.24, 0.03), 13);
    add(ball(every(x, 4, 0.13), Y + 0.97, Z - 0.46, 0.035), 7);
    sole(ax, Y, Z, 0.77, -0.76, 0.72, 0.21, 0.25, 6);
    add(limb(ax, Y, Z, 0.72, -0.55, 0.5, 0.74, -0.72, 0.6, 0.24, 0.2), 1);
  }
  add(egg(x, y - 0.22, z - 0.7, 0.94, 0.52, 0.46), 2);
  if (y > 0.1) {
    // The turban is wound out from the jewel to both sides.
    const wind = 0.02 * sin(26 * (y - 0.75 + 0.3 * ax) / (0.5 + ax)), low = 0.82 - 0.2 * ax - 0.32 * ax * ax;
    add(smax(smin(egg(x, y - 0.54, z - 0.72, 1.0, 0.56, 0.57), box(x, y - 0.52, z - 0.52, 0.96, 0.44, 0.42, 0.24), 0.08) + wind, low - y, 0.07), 0);
    add(egg(x, y - 0.8, z - 1.2, 0.07, 0.12, 0.09), 5);
  }
  add(hypot(hypot(y - 0.12, z - 0.62) - 0.12, ax - 0.95) - 0.05, 5);
  if (z > 0.7) {
    add(box(x, y - 0.17, z - 0.98, 0.38, 0.33, 0.22, 0.17), 3);
    if (dist() < 0.1) {
      paint(min(disc(ax - 0.09, y - 0.42 - 0.4 * (ax - 0.09), 0.07, 0.035), line(ax, y, 0, 0.36, 0, 0.04, 0.026), line(ax, y, 0, 0.04, 0.09, -0.03, 0.026)), 11);
      raise(disc(x, y - 0.66, 0.05, 0.05), 0.03, 7);
      raise(disc(ax - 0.54, y - 0.44 + 0.25 * (ax - 0.54), 0.13, 0.055), 0.03, 6);
      if (ax > 0.45) paint(max(abs(every(ax - 0.67 - 0.3 * (y - 0.26), 4, 0.075)) - 0.018, abs(y - 0.26) - 0.09), 12);
    }
  }
  if (y < 0.3) {
    // Hands with their cuffs, and the knife.
    add(limb(ax, y, z, 0.95, -0.1, 0.66, 0.74, -0.26, 0.92, 0.14, 0.17), 8);
    add(egg(ax - 0.62, y + 0.36, z - 1.02, 0.17, 0.16, 0.13), 2);
    add(egg(ax - 0.68, y + 0.33, z - 1.04, 0.13, 0.17, 0.14), 13);
    const t = atan2(y + 0.33, ax - 0.68), a = t - round(t / 1.047) * 1.047, r = hypot(ax - 0.68, y + 0.33);
    add(ball(r * cos(a) - 0.1, r * sin(a), z - 1.13, 0.032), 7);
    add(slab(poly(x, y, [-0.24, -0.22, 0.34, -0.06, 0.38, -0.1, 0.42, -0.04, 0.86, 0.06, 0.72, -0.16, 0.46, -0.38, -0.2, -0.44]), z, 1.08, 1.2, 0.04), 4);
    add(limb(x, y, z, -0.3, -0.24, 1.12, -0.26, -0.44, 1.12, 0.09), 6);
    add(egg(abs(x - 0.18) - 0.09, y + 0.4, z - 1.18, 0.045, 0.07, 0.05), 5);
  }
}, 0.7);
found('toro-guardians-of-alhambra', GUARD, {}, toro, { step: 0.85, shapes: {
  lady: { map: lady, step: 0.85, of: (name) => name.startsWith('Succubus') },
  pig: { map: pig, step: 0.85, of: (name) => name.startsWith('Oink') },
  croc: { map: croc, step: 0.85, of: (name) => name.startsWith('Cro ') },
  capy: { map: capy, step: 0.85, of: (name) => name.startsWith('Capy') },
}, list: [
  ['Toro Toro, Alhambra Light', { body: '#96918a', cloth: '#9c2227', skin: '#c9a680', face: '#ece6d8', white: '#eceaea', gold: '#bb8c36', black: '#232327', red: '#a8323f', gem: '#1c3a9c', armour: '#a0948a', print: '#cf7f22', boot: '#2a2a2e', plume: '#f0eeea', hilt: '#c0923f' }],
  ['Toro Toro, Alhambra Dark', { body: '#9d9d90', cloth: '#9c2227', skin: '#cfa06c', face: '#efeae2', white: '#dfe1e2', gold: '#c0923f', black: '#232327', red: '#a8323f', gem: '#b0262b', armour: '#a5a394', print: { c: '#b8741f', metal: true, satin: true }, boot: '#96877e', plume: '#94867c', hilt: '#2a2a2e' }],
  ['Succubus, Alhambra Light', { body: '#8d8885', cloth: '#eceaec', skin: '#f0c9ad', face: '#e2ddd0', white: '#f0eeea', gold: '#b8903f', black: '#6a6a72', red: '#cc3524', gem: '#1d3a9e', wrap: '#1c7a5c', print: '#c39a6c', boot: '#b39a4e' }],
  ['Succubus, Alhambra Dark', { body: '#16697a', cloth: '#f0ddd2', skin: '#f0c9ad', face: '#1f9374', white: '#e6f0ea', gold: { c: '#c07c1c', metal: true, satin: true }, black: '#1a4c5c', red: '#1f6a4a', gem: '#5aa594', wrap: '#c07c1c', print: '#b98a35', boot: '#7fb4b6' }],
  ['Oink Oink, Alhambra Light', { body: '#eceae2', cloth: '#a8873a', skin: '#dcc3b4', face: '#a68c80', white: '#f0eeea', gold: { c: '#cc8420', metal: true, satin: true }, black: '#26262b', red: '#b0262b', armour: '#8a6a5a', wrap: '#9a5a38', print: '#c98a3c', boot: '#dc9f90' }],
  ['Oink Oink, Alhambra Dark', { body: '#e4e8e6', cloth: '#7c7e80', skin: '#f0c4b0', face: '#b0887a', white: '#a8873a', gold: { c: '#cc8420', metal: true, satin: true }, black: '#26262b', red: '#b0262b', armour: '#a8873a', wrap: '#f0eeea', print: '#94817c', boot: '#e08e7a' }],
  ['Cro Cro, Alhambra Light', { body: '#eceaea', cloth: '#b38a35', skin: '#dcd3be', face: '#b0906c', white: '#f0eeea', gold: '#b8862e', black: '#26262b', red: '#c4262b', gem: '#eceaea', armour: '#857a70', wrap: '#b8a090', print: '#c98f2e', boot: '#c39a3c' }],
  ['Cro Cro, Alhambra Dark', { body: '#e6e6e4', cloth: '#ac924a', skin: '#cf9d74', face: '#7e4c30', white: '#f0eeea', gold: { c: '#c07a22', metal: true, satin: true }, black: '#26262b', red: '#d08a2a', gem: '#8c8a4a', armour: '#6a4436', wrap: '#dcdcdc', print: { c: '#c9801f', metal: true, satin: true }, boot: '#85645c' }],
  ['Capy Capy, Alhambra Light', { body: '#a19a92', cloth: '#e6e4de', skin: '#d6c8ba', face: '#eeeae0', white: '#f0eeea', gold: { c: '#cc8420', metal: true, satin: true }, black: '#26262b', red: '#c4262b', gem: '#a19a92', armour: '#8d857c', wrap: '#94405a', print: '#85888c', boot: '#b48f82', plume: '#bb9245' }],
  ['Capy Capy, Alhambra Dark', { body: '#b05f78', cloth: '#ece8e0', skin: '#ab9384', face: '#eed3c8', white: '#f0eeea', gold: { c: '#cc8420', metal: true, satin: true }, black: '#26262b', red: '#c8342a', gem: '#ece8e0', armour: { c: ['#8a4a18', '#b8701f'], mix: 'marble', scale: 2.5, metal: true, satin: true }, wrap: '#94405a', print: '#85787a', boot: '#c4b0a4', plume: '#a9a052' }],
] });
