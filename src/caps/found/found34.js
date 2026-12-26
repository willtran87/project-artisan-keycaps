// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, lerp, smax, smooth, egg, limb, down, cap } from '../../render/sdf.js';
import { sink } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { metal, above, path, edge, spun, star, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, atan2, floor, round, PI } = Math;

// --- Keebwerk: Nord -----------------------------------------------------------------------------
// A plain dark key in three layers: a tall foot, a colored band that shows on all four sides, and a black plate as the top.

found('keebwerk-nord', 'body band plate', { plate: 'body' }, metal((u, v) => { paint(-1, 2); }, {
  corner: 0.15, edge: 0.03, dish: 0.07, high: 1.12,
  sides: () => {
    const r = above();
    if (r < -0.45) return;
    sink(-r - 0.345, 0.02, 1, 0.012);
    paint(-r - 0.345, 1);
    sink(-r - 0.17, 0.035, 2, 0.012);
    paint(-r - 0.17, 2);
  },
}), { list: [
  ['Purple', { body: coat('#4b4e56'), band: coat('#e0a9da'), plate: coat('#2b2a30') }, '', 132],
  ['Blue', { body: coat('#4b4e56'), band: coat('#9ad3f3'), plate: coat('#2b2a30') }, '', 162],
] });

// --- KeLorean: Mall Ninja -----------------------------------------------------------------------
// The head of a ninja as square as the key: a metal brow plate with a point up and a point down, straps hanging from it
// beside the face, two narrow angry eyes, and a cloth mask that lies in folds.
const NINJA_PLATE = [0, 1.27, 0.3, 1.03, 0.62, 0.88, 1.2, 0.88, 1.2, 0.6, 0.55, 0.62, 0.28, 0.46, 0, 0.18];
found('kelorean-mall-ninja', 'body plate lid eye skin', { skin: 'body', lid: 'body', eye: 'lid' }, (x, y, z) => {
  begin();
  const ax = abs(x), v = 0.8 * y + 0.6 * z;
  // The head: upright sides, a brow that is highest above the plate, the hood falling away behind it.
  const side = rect(x, y, 0.98 - 0.05 * z, 0.98 - 0.06 * z, 0.2), roof = z - 1.2 + 0.42 * max(0, 0.15 - y) ** 1.6 + 0.3 * max(0, y - 0.35) + 0.12 * ax * ax;
  add(smax(smax(side, roof * 0.85, 0.22), -z, 0.03), 0);
  if (dist() > 0.3) return dist() - 0.12;
  if (y < 0.4) melt(egg(x, y + 0.5, z - 0.62, 0.66, 0.5, 0.46), 0.2, 0);
  const smoothly = dist();
  if (y < 0.7) {
    // The mask swells out over nose and chin, and its folds run from there to the straps.
    if (v < 0.25 && dist() < 0.12) {
      const f = v - 0.45 * ax * ax + 0.06 * sin(x * 5);
      swell((0.034 * smooth(0.2, 0.6, ax) * smooth(0.25, 0.1, v) + 0.012 * smooth(-0.1, -0.4, v)) * sin(f * 21) * smooth(-0.85, -0.6, v));
    }
    // Eyes in two hollows, the inner corners lower.
    const e = ax - 0.45, a = e * 0.95 - (v - 0.42) * 0.3, b = (v - 0.42) * 0.95 + e * -0.3;
    const o = disc(a, b, 0.35, 0.175);
    if (v < 0.7) {
      paint(max(abs(v - 0.2) - 0.09, ax - 0.62), 4);
      sink(o, 0.07, 2, 0.02);
      paint(disc(a - 0.02, b - 0.02, 0.23, 0.088), 3);
    }
  }
  // The plate goes over the brow and round the corners; the straps hang from it and run on over the hood.
  if (v > -0.45) {
    const n = 0.8 * z - 0.6 * y, band = max(abs(z - 0.62) - 0.14, -0.2 - y);
    const d = min(max(poly(hypot(x, 0.03), v, NINJA_PLATE), 0.62 - n), max(rect(ax - 0.9, v - 0.42, 0.13, 0.82, 0.03), 0.66 - n, 0.3 - z));
    add(min(smax(d, smoothly - 0.075, 0.03), smax(max(band, 0.85 - max(ax, y)), smoothly - 0.03, 0.03)), 1);
  }
  return dist();
}, { step: 0.7, list: [
  ['Gold and plum', { body: { c: '#5d3347', matte: true }, plate: shiny('#dc9a34'), lid: '#1d161a', eye: '#aaa4ae', skin: '#a9672f' }, 'Resin, painted by hand'],
  ['Red and teal', { body: { c: '#1f8fa6', matte: true }, plate: '#b0202f', lid: '#17171c', eye: '#dcdad6' }, 'Resin, painted by hand'],
  ['Silver and green', { body: { c: '#6fe63a', matte: true }, plate: anod('#aeb0b8'), lid: '#23262a', eye: '#6fe63a' }, 'Resin, painted by hand'],
] });

// --- Keychron: Yellow Duck ------------------------------------------------------------------------
// A tall block of clear resin with sharp edges, and in it a round yellow duckling that looks out at the front. The panes are
// left open here, so that only the edges of the block stand round the bird.
found('keychron-yellow-duck', 'body duck beak eye wing foot', { foot: 'body' }, (x, y, z) => {
  begin();
  const w = 1 - 0.255 * z, ax = abs(x), q = y - 0.04 * z, ay = abs(q), in0 = w - 0.055;
  add(smax(max((rect(x, q, w, w, 0.05)) * 0.965, z - 1.42), -z, 0.03), 0);
  if (dist() > 0.4) return dist() - 0.05;
  const wx = (ax - in0) * 0.965, wy = (ay - in0) * 0.965;
  carve(max(min(max(wx, z - 1.375), max(wy, z - 1.375), max(wx, wy)), 0.42 - z), 0.02);
  if (z < 0.37 && z > 0.07) { const a = ax > ay ? ay : ax; paint(a - w + 0.13, 5); }
  // The duckling: a bullet with wide hips, and small brown wings low at its sides.
  if (z > 0.3 && hypot(x, y) < 0.95) {
    const r = hypot(x, y - 0.02), up = max(0, z - 0.55);
    add(smax((r - 0.62 + 0.16 * up * up) * 0.97, hypot(r, (z - 0.68) * 1.02) - 0.68, 0.1), 1);
    if (dist() < 0.1) {
      add(max(egg(ax - 0.59, y - 0.1, z - 0.74, 0.075, 0.18, 0.2), 0.4 - z), 4);
      if (y < 0 && y > -0.53) {
        const v = (z - 1.25) * 0.66 + (y + 0.34) * 0.75;
        paint(disc(ax - 0.31, v - 0.11, 0.065, 0.085), 3);
        add(egg(x, (y + 0.4) * 0.66 - (z - 1.19) * 0.75, v + 0.035, 0.18, 0.09, 0.085), 2);
      }
    }
  }
  return dist();
}, { step: 0.7, list: [
  ['Yellow', { body: { c: '#dfe3e6', clear: 0.6 }, foot: { c: '#cfcfcb', clear: 0.5 }, duck: { c: '#ffd913', clear: 0.5 }, beak: '#f2773f', eye: '#1e1c1c', wing: '#8f5a4a' }],
] });

// --- Keychron: Elegant Goldfish ---------------------------------------------------------------------
// A mint white key whose upper part is clear resin full of green glitter. A red fish swims away in it and a dark one towards
// the typist, and the thick resin shows both again, squeezed together, in the front and in the sides.
const FISH_BODY = [0, 0.39, 0.06, 0.37, 0.115, 0.27, 0.14, 0.1, 0.12, -0.06, 0.06, -0.24, 0.025, -0.36, 0, -0.38], FISH_TAIL = [0, -0.34, 0.07, -0.43, 0.075, -0.52, 0.045, -0.62, 0, -0.55];
const FISH_FIN = [0.1, 0.23, 0.2, 0.21, 0.245, 0.14, 0.2, 0.09, 0.1, 0.1], FISH_BACK = [0.08, -0.08, 0.14, -0.17, 0.13, -0.25, 0.05, -0.2];
found('keychron-elegant-goldfish', 'body water red pale ink ash', { water: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.69, 0.03, 0.03, 1.3), 0);
  if (z < 0.6 || dist() > 0.05) return dist();
  const w = 1 - 0.24 * z, q = y - 0.03 * z, ax = abs(x), ay = abs(q), top = z > 1.245, front = ay > ax;
  const edge0 = 0.8 - 0.07 * (min(ax, ay) / w) ** 2;
  if (z < edge0) return dist();
  paint(-1, 1);
  // Where in the picture this spot looks: squeezed to half its depth in the panes of the sides.
  const t = clamp((1.28 - z) / 0.5), u = top || front ? x : lerp(-0.7, 0.62, t), v = top ? q : front ? lerp(-0.72, 0.6, 1 - t) * (q < 0 ? 1 : -1) : q;
  const fish = (p, r, c, d) => {
    const a = abs(p), fin = min(poly(a, r, FISH_FIN), poly(a, r, FISH_BACK), poly(a, r, FISH_TAIL)), b = poly(a, r, FISH_BODY);
    if (fin < 0.008) paint(-1, c);
    if (b < 0.005) paint(-1, r > 0.15 - 0.4 * a || a < 0.034 ? c : d);
  };
  if (abs(u) < 0.66 && abs(v) < 0.75) {
    fish(u + 0.23 - 0.04 * sin(v * 5), v + 0.05, 2, 3);
    fish((u - 0.35) / 1.25, (-v - 0.22) / 1.25, 4, 5);
  }
  return dist();
}, { list: [
  ['Mint', { body: '#dbe7e0', water: { c: '#cfe4d8', flake: '#0e6a38', density: 0.36 }, red: '#cf2b2e', pale: '#dd8f7c', ink: '#3a3445', ash: '#8b8594' }],
] });

// --- Keychron: Three Pandas -------------------------------------------------------------------------
// A clear key with a green pond in its upper half. Three little pandas lie on the lily pads: one on its back with its feet up,
// one asleep on its belly, one sitting in front of them with a stick of bamboo.
// Each ball: where it is (u, v, height above the pond), how big, and 3 for white or 4 for black.
const PANDAS = [
  [-0.47, 0.3, 0.1, 0.179, 3], [-0.29, -0.04, 0.13, 0.174, 3], [-0.39, 0.45, 0.17, 0.105, 4], [-0.65, 0.28, 0.15, 0.105, 4], [-0.22, 0.17, 0.15, 0.085, 4], [-0.51, 0.02, 0.15, 0.085, 4], [-0.1, -0.05, 0.09, 0.07, 4], [-0.36, -0.22, 0.09, 0.07, 4],
  [0.39, 0.53, 0.13, 0.202, 3], [0.11, 0.35, 0.11, 0.169, 3], [0.59, 0.41, 0.06, 0.1, 4], [0.42, 0.69, 0.08, 0.09, 4], [0.04, 0.51, 0.16, 0.065, 4], [0.2, 0.22, 0.18, 0.065, 4], [0.49, 0.58, 0.29, 0.065, 4],
  [0.28, -0.52, 0.1, 0.188, 3], [0.36, -0.15, 0.17, 0.188, 3], [0.09, -0.52, 0.15, 0.125, 4], [0.4, -0.65, 0.15, 0.125, 4], [0.16, -0.3, 0.14, 0.11, 4], [0.49, -0.39, 0.14, 0.105, 4], [0.22, 0.03, 0.15, 0.07, 4], [0.55, -0.03, 0.15, 0.07, 4],
];
found('keychron-three-pandas', 'body pond pad fur black stalk', { stalk: 'pad' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.09, 0, 1.08), 0);
  if (dist() > 0.35) return dist() - 0.1;
  const v = y - 0.04, top = z - 0.86, waves = 0.05 * sin(x * 5 + 2 * y) + 0.04 * sin(y * 7 - x * 3);
  if (z > 0.4 && z < 1.0) { paint(0.5 + waves - z, 1); if (z < 0.82 && noise(x * 4, y * 4, z * 4, 3) > 0.62) paint(0.52 + waves - z, 2); }
  carve(max(rect(x, v, 0.76, 0.76, 0.16), -top), 0.03, 1);
  if (top < -0.1) return dist();
  if (top < 0.05) {
    paint(max(disc(x + 0.07, v, 0.74), -disc(x + 0.07, v, 0.68)), 2);
    if (noise(x * 3, y * 3, 2, 5) > 0.64) paint(top - 0.05, 2);
    add(max(disc(x - 0.24, v - 0.37, 0.39), top - 0.04, -top - 0.05), 2);
    add(egg(x + 0.17, v + 0.66, top, 0.1, 0.09, 0.09), 3);
    add(egg(x + 0.42, v + 0.36, top, 0.08, 0.08, 0.07), 2);
  }
  for (const [a, b, c, r, m] of PANDAS) { const p = x - a, q = v - b; if (abs(p) < 0.45 && abs(q) < 0.45) add(hypot(p, q, top - c) - r, m); }
  if (dist() > 0.1) return dist();
  // The black that runs across the shoulders, then the faces.
  add(min(limb(x, v, top, -0.22, 0.17, 0.12, -0.51, 0.04, 0.12, 0.09), limb(x, v, top, 0.1, 0.57, 0.06, 0.38, 0.27, 0.06, 0.13)), 4);
  paint(max(min(hypot(x - 0.29, v + 0.16) - 0.057, hypot(x - 0.43, v + 0.2) - 0.057, hypot(x - 0.355, v + 0.26) - 0.026), 0.2 - top), 4);
  paint(max(min(hypot(x + 0.36, v + 0.02) - 0.05, hypot(x + 0.24, v - 0.03) - 0.05), 0.15 - top), 4);
  add(line(x, v, 0.07, -0.08, 0.57, -0.48, 0) < 0.2 ? limb(x, v, top, 0.07, -0.08, 0.27, 0.57, -0.48, 0.27, 0.035) : 9, 5);
  return dist();
}, { step: 0.8, list: [
  ['Green', { body: { c: '#e4ebe0', clear: 0.6 }, pond: { c: '#c4e088', clear: 0.75 }, pad: { c: '#dcefb2', clear: 0.75 }, fur: { c: '#f2f3ec', clear: 0.35 }, black: '#26292c', stalk: '#8fd07a' }],
] });

// --- Keychron: Astronaut ----------------------------------------------------------------------------
// A clear key with a night sky in its upper half: dark blue smoke with clear rifts in it and fat yellow stars, and at the back
// the white helmet of a little astronaut, its black visor turned to the typist.
const SMOKE = [
  [-0.9, 0.24, -0.5, 0.26, -0.2, 0.22, 0, 0.3, 0.2, 0.34, 0.4, 0.27, 0.9, 0.28, 0.9, 0.9, -0.9, 0.9],
  [-0.76, 0.16, -0.44, 0.17, -0.2, 0.16, 0.14, 0.1, 0.2, 0.02, 0.06, -0.1, -0.2, -0.26, -0.34, -0.46, -0.46, -0.9, -0.9, -0.9, -0.9, 0.16],
  [0.33, 0.1, 0.56, 0.2, 0.9, 0.2, 0.9, -0.46, 0.44, -0.4, 0.16, -0.27, 0.12, -0.15],
  [-0.36, -0.9, -0.16, -0.62, 0.04, -0.64, 0.24, -0.54, 0.46, -0.58, 0.58, -0.9],
];
const SKY_STARS = [[-0.44, 0.54, 0.21, 10], [0.52, 0.52, 0.2, 40], [-0.59, 0.03, 0.19, 25], [0.26, 0.04, 0.12, 5], [-0.16, -0.38, 0.13, 50], [0.54, -0.54, 0.21, 20]];
const SKY_STAR = star(5, 0.82, 0.5);
found('keychron-astronaut', 'body smoke rift star suit visor', { rift: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.09, 0, 1.08), 0);
  if (dist() > 0.35) return dist() - 0.1;
  const v = y - 0.04, top = z - 0.9, waves = 0.06 * sin(x * 6 + 2 * y) + 0.05 * sin(y * 7 - x * 3);
  if (z > 0.35 && z < 1.03 && noise(x * 1.7, y * 1.7, z * 7 + 2 * sin(x * 3 + y * 2), 6) < 0.68) paint(0.5 + waves - z, 1);
  carve(max(rect(x, v, 0.76, 0.76, 0.16), -top), 0.03, 2);
  if (top < -0.1) return dist();
  if (top < 0.12) {
    const wx = x + 0.03 * sin(v * 9), wy = v + 0.03 * sin(x * 8);
    let d = 1e9;
    for (const p of SMOKE) d = min(d, poly(wx, wy, p));
    add(smax(max(d, rect(x, v, 0.75, 0.75, 0.16)) * 0.8, abs(top) - 0.05 - 0.03 * noise(x * 5, y * 5, 1, 2), 0.05), 1);
  }
  for (const [a, b, r, t] of SKY_STARS) {
    if (abs(x - a) > 0.4 || abs(v - b) > 0.4) continue;
    const [p, q] = spun(x - a, v - b, t), k = hypot(p, q);
    add(smax((poly(p / r, q / r, SKY_STAR) - 0.18) * r, abs(top - 0.1) - 0.09 + 0.12 * k, 0.06), 3);
  }
  // The astronaut: mostly helmet, a small body with two arms under it.
  const s = x - 0.03, as = abs(s), w = v - 0.42;
  if (hypot(s, w, top - 0.2) < 0.6) {
    add(egg(s, w + 0.06, top - 0.02, 0.16, 0.2, 0.14), 4);
    melt(limb(as, w, top, 0.1, -0.06, 0.04, 0.24, -0.24, 0.05, 0.07), 0.03, 4);
    add(egg(s, w, top - 0.22, 0.25, 0.24, 0.235), 4);
    const a = w * 0.75 + (top - 0.22) * 0.66, n = (top - 0.22) * 0.75 - w * 0.66;
    if (n > 0) { sink(disc(s, a + 0.02, 0.175, 0.125), 0.02, 5, 0.015); paint(hypot(s - 0.07, a - 0.03) - 0.032, 4); }
  }
  return dist();
}, { step: 0.75, list: [
  ['Night blue', { body: { c: '#e2e4e8', clear: 0.6 }, smoke: { c: ['#3d4f75', '#5a7097', '#33425f'], mix: 'marble', scale: 1.4, clear: 0.25 }, rift: { c: '#c6c8d0', clear: 0.6 }, star: { c: '#fae39a', clear: 0.35 }, suit: { c: '#f4f3ee', clear: 0.3 }, visor: '#1b1b20' }],
] });

// --- Keycap Quarry: what their caps share -----------------------------------------------------------
// A slab cut to the size of the whole key, with sharp edges and a top that is only just rounded, on a dark foot. `pic(u, v)`
// says which material shows at a place of the top, in the units of metal.js, and `sides(z)` which one shows on the cut sides.
const slab34 = (pic, sides, half = 0.64) => (h = 1) => (x, y, z) => {
  const t = clamp(z / 0.98), a = h - 0.05 * t, b = 1 - 0.05 * t;
  begin();
  add(smax(smax(rect(x, y, a, b, 0.04), (z - 0.98 + 0.05 * ((x / h) ** 2 + y * y) * 0.6) * 0.99, 0.035), -z, 0.03), 0);
  if (z < 0.56 || dist() > 0.06) return dist();
  const roof = 0.98 - 0.03 * ((x / h) ** 2 + y * y), u = (x * half) / a, v = (y * 0.79) / b;
  paint(-1, z > roof - 0.05 && rect(x, y, a - 0.02, b - 0.02) < 0 ? pic(u, v) : sides(roof - z, u, v));
  return dist();
};
/** The part of a list [upto, part, upto, part, …] that t falls in. */
const layer = (t, list) => { let i = 0; while (i < list.length - 2 && t > list[i]) i += 2; return list[i + 1]; };
/** How many outlines round (cu, cv) lie inside this place, with the way to the next one as a fraction. Each outline is its radius at 12 angles, from the right and on anticlockwise. */
const within = (u, v, cu, cv, outlines) => {
  const r = hypot(u - cu, v - cv), a = (atan2(v - cv, u - cu) / PI) * 6 + 12, i = floor(a), f = a - i;
  let before = 0;
  for (let k = 0; k < outlines.length; k++) {
    const o = outlines[k], p = o[(i + 11) % 12], q = o[i % 12], s = o[(i + 1) % 12], w = o[(i + 2) % 12];
    const R = q + 0.5 * f * (s - p + f * (2 * p - 5 * q + 4 * s - w + f * (3 * (q - s) + w - p)));
    if (r < R) return k + (r - before) / (R - before);
    before = R;
  }
  return outlines.length + (r - before) / 0.2;
};

// --- Keycap Quarry: Fordite -------------------------------------------------------------------------
// Slices of hardened car paint, each drawn from a cap in the maker's pictures. No two are the same, so every plant has its own.
// Parts: 1 white, 2 black, 3 grey, 4 red, 5 blue, 6 yellow, 7 orange, 8 green, 9 glitter, 10 wine, 11 pale.
const cut34 = (list) => (down, u, v) => layer((down + 0.012 * sin(u * 9 + v * 7)) / 0.045, list);
// Jeep: a yellow eye in black, grey and blue, with a red and black arch over it and a second eye on top.
const JEEP_ARCH = [-0.43, -0.09, -0.49, 0.1, -0.46, 0.42, -0.35, 0.65, -0.15, 0.8, 0.12, 0.8, 0.32, 0.67, 0.47, 0.4, 0.54, 0, 0.55, -0.22, 0.48, -0.36, 0.38, -0.37, 0.34, -0.05, 0.3, 0.12, 0.2, 0.28, 0.02, 0.36, -0.15, 0.31, -0.28, 0.15, -0.36, 0.02];
const JEEP_RED = [-0.43, 0.05, -0.47, 0.16, -0.43, 0.42, -0.33, 0.62, -0.14, 0.775, 0.11, 0.775, 0.3, 0.64, 0.45, 0.4, 0.52, 0.02, 0.53, -0.2, 0.45, -0.32, 0.4, -0.26, 0.42, -0.08, 0.36, 0.12, 0.22, 0.31, 0.02, 0.395, -0.18, 0.34, -0.33, 0.2, -0.39, 0.07];
const JEEP_TOP = [-0.36, 0.37, -0.32, 0.57, -0.14, 0.75, 0.1, 0.75, 0.28, 0.61, 0.42, 0.32, 0.39, 0.27, 0.3, 0.33, 0.18, 0.45, 0, 0.51, -0.15, 0.47, -0.28, 0.37];
const JEEP_BLUE = [-0.02, 0.31, 0.2, 0.22, 0.31, 0.05, 0.34, -0.12, 0.31, -0.35, 0.34, -0.44, 0.52, -0.46, 0.3, -0.58, 0.22, -0.8, 0.15, -0.8, 0.14, -0.62, 0, -0.6, -0.2, -0.52, -0.33, -0.35, -0.37, -0.15, -0.33, 0.06, -0.2, 0.24];
const JEEP_OUT = [
  [0.56, 0.56, 0.72, 0.82, 0.71, 0.55, 0.52, 0.575, 0.71, 0.95, 0.66, 0.61], [0.6, 0.62, 0.78, 0.88, 0.77, 0.61, 0.56, 0.64, 0.78, 1.05, 0.72, 0.66], [0.67, 0.72, 0.9, 0.98, 0.88, 0.72, 0.64, 0.76, 0.92, 1.2, 0.84, 0.76],
];
const jeep34 = (u, v) => {
  const t = within(u, v, 0, 0, JEEP_OUT);
  if (t > 1) return layer(t, [1.3, 5, 1.55, 2, 2, 6, 2.35, 2, 2.75, 1, 3.05, 4, 3.3, 2, 3.8, 3, 4, 5, 4.4, 2, 4.75, 4, 9, 1]);
  if (disc(u + 0.06, v + 0.285, 0.155, 0.142) < 0) return 6;
  if (disc(u + 0.01, v + 0.16, 0.27, 0.325) < 0) return 2;
  if (disc(u + 0.02, v + 0.145, 0.315, 0.395) < 0) return 3;
  if (poly(u, v, JEEP_BLUE) < 0) return 5;
  if (poly(u, v, [-0.31, -0.53, -0.24, -0.8, 0.08, -0.8, -0.1, -0.63]) < 0) return disc(u + 0.14, v + 0.75, 0.05, 0.05) < 0 ? 4 : 2;
  if (poly(u, v, JEEP_ARCH) > 0.012) return 1;
  const d = poly(u, v, JEEP_TOP), e = d + 0.35 * max(0, 0.5 - v);
  if (d < 0) return disc(u + 0.05, v - 0.67, 0.08, 0.035) < 0 ? 1 : layer(-e, [0.03, 1, 0.042, 9, 0.064, 5, 0.092, 4, 1, 3]);
  return d > 0.05 && poly(u, v, JEEP_RED) < 0.008 ? 4 : 2;
};
// Kenworth: a dark eye in a rounded triangle, ring after ring of orange, blue, white, navy, yellow and sky blue.
const KENWORTH = [
  [0.18, 0.2, 0.2, 0.2, 0.18, 0.13, 0.12, 0.14, 0.18, 0.21, 0.2, 0.18], [0.36, 0.3, 0.28, 0.295, 0.255, 0.19, 0.165, 0.18, 0.225, 0.29, 0.31, 0.336], [0.62, 0.47, 0.4, 0.435, 0.36, 0.26, 0.225, 0.24, 0.29, 0.37, 0.42, 0.52],
  [0.8, 0.69, 0.63, 0.72, 0.48, 0.34, 0.31, 0.335, 0.4, 0.53, 0.58, 0.71], [0.95, 0.82, 0.76, 0.85, 0.57, 0.385, 0.355, 0.385, 0.49, 0.61, 0.64, 0.81], [1.1, 0.95, 0.98, 1, 0.74, 0.465, 0.43, 0.46, 0.6, 0.72, 0.78, 0.965],
];
const kenworth34 = (u, v) => layer(within(u, v, -0.16, -0.17, KENWORTH), [0.35, 2, 1, 9, 2, 7, 2.42, 5, 3, 1, 3.22, 8, 3.52, 6, 3.74, 1, 4, 11, 4.7, 1, 5, 2, 5.28, 9, 5.42, 1, 5.64, 10, 5.76, 1, 5.88, 5, 6, 4, 6.4, 1, 6.7, 2, 6.9, 1, 7.1, 5, 7.5, 1, 9, 2]);
// Jeep Gladiator: a glittering blue disc in red, inside three thin blue lines that nearly fill the square.
const gladiator34 = (u, v) => {
  if (disc(u - 0.01, v - 0.17, 0.32, 0.33) < 0) return 5;
  const w = v - 0.06, r = ((abs(u) / 0.6) ** 2.6 + (abs(w) / 0.68) ** 2.6) ** (1 / 2.6);
  return layer(r, [0.975, 4, 1.01, 5, 1.045, 4, 1.08, 5, 1.115, 4, 1.15, 5, 1.27, 4, 1.35, 5, 9, 4]);
};
// Corvette: a long red eye with a white rim in fine, wavy layers of pink, wine and grey.
const CORVETTE = [-0.136, 0.06, -0.08, 0.17, 0, 0.21, 0.08, 0.27, 0.16, 0.285, 0.228, 0.22, 0.244, 0.13, 0.22, 0.04, 0.12, 0, 0, -0.02, -0.08, 0.02];
const corvette34 = (u, v) => {
  const e = disc(u - 0.33, v - 0.14, 0.2, 0.08);
  if (e < 0) return 4;
  if (e < 0.02) return 9;
  if (min(e - 0.055, line(u, v, 0, 0.09, 0.3, 0.13, 0.065)) < 0) return u < 0.1 && u > -0.03 && abs(v - 0.1) < 0.02 ? 6 : e < 0.035 ? 1 : 4;
  const wave = v < -0.5 ? -0.07 * abs(sin(u * 9 + 0.6)) * smooth(-0.5, -0.65, v) : 0.008 * sin(u * 16), d = poly(u * 0.4, v + wave, CORVETTE);
  if (d < 0) return abs(d + 0.022) < 0.011 ? 5 : 1;
  return layer(d < 0.45 ? d : 0.17 + ((d - 0.45) % 0.28), [0.025, 9, 0.045, 4, 0.065, 1, 0.09, 4, 0.115, 9, 0.135, 4, 0.16, 11, 0.18, 4, 0.235, 9, 0.255, 10, 0.29, 11, 0.32, 10, 0.345, 3, 0.375, 1, 0.4, 9, 0.43, 11, 9, 10]);
};
// Ford Bronco: black with fine glitter, two white lines that sway past each other, and an oval target.
const BRONCO = [-0.52, 0.85, -0.57, 0.65, -0.59, 0.45, -0.57, 0.25, -0.5, 0.02, -0.42, -0.15, -0.38, -0.28, -0.4, -0.4, -0.47, -0.5, -0.52, -0.62, -0.6, -0.8], BRONCO2 = [-0.08, 0.85, -0.2, 0.65, -0.27, 0.45, -0.285, 0.25, -0.27, 0.05, -0.22, -0.2, -0.2, -0.33, -0.23, -0.45, -0.3, -0.58, -0.39, -0.8];
const bronco34 = (u, v) => {
  if (path(u, v, BRONCO, 0.019) < 0 || path(u, v, BRONCO2, 0.019) < 0) return 1;
  const w = poly(u, v, [-0.8, 0.12, -0.63, -0.02, -0.5, -0.25, -0.56, -0.32, -0.64, -0.42, -0.8, -0.5]);
  if (w < 0.075) return layer(w, [-0.03, u + v < -0.92 ? 5 : 11, 0, 1, 0.025, 2, 0.05, 1, 0.06, 2, 9, 3]);
  if (u > 0) {
    if (disc(u - 0.28, v + 0.21, 0.05, 0.085) < 0) return 11;
    if (abs(disc(u - 0.28, v + 0.19, 0.105, 0.19)) < 0.018) return 3;
    const d = disc(u - 0.275, v + 0.15, 0.225, 0.4);
    if (abs(d) < 0.02) return 1;
    if (abs(d + 0.035) < 0.013 || abs(d - 0.045) < 0.013) return 4;
    if (u * 0.9 + v * 0.55 > 0.97) return 1;
  }
  return 2;
};
// Garbage Truck: chalky white and grey in ragged rings, with thin lines of blue and green and yellow rings in the middle.
const GARBAGE = [
  [0.49, 0.4, 0.42, 0.49, 0.345, 0.2, 0.25, 0.28, 0.39, 0.4, 0.55, 0.5], [0.52, 0.56, 0.53, 0.68, 0.55, 0.42, 0.4, 0.42, 0.54, 0.63, 0.68, 0.7], [0.62, 0.74, 0.8, 0.77, 0.75, 0.55, 0.49, 0.53, 0.64, 0.72, 0.8, 0.8],
  [0.72, 0.86, 0.95, 0.86, 0.85, 0.66, 0.58, 0.64, 0.78, 0.85, 0.95, 0.9], [0.84, 1, 1.08, 1, 1, 0.78, 0.71, 0.74, 0.92, 1, 1.1, 1],
];
const garbage34 = (u, v) => {
  const n = noise(u * 11 + 9, v * 11 + 9, 1, 4) - 0.5, m = noise(u * 26 + 9, v * 26 + 9, 2, 7) - 0.5, k = 0.05 * n + 0.03 * m;
  const a = disc(u - 0.42, v + 0.08, 0.17, 0.22) + k, b = disc(u - 0.27, v + 0.38, 0.09, 0.1) + k, c = disc(u - 0.07, v - 0.01, 0.08, 0.09) + k;
  if (a < 0) return layer(a, [-0.12, 5, -0.075, 11, -0.055, 1, -0.022, 6, -0.012, 1, 9, 8]);
  if (b < 0) return layer(b, [-0.05, 11, -0.022, 6, 9, 8]);
  if (c < 0) return layer(c, [-0.06, 6, -0.035, 1, -0.02, 8, -0.01, 3, 9, 8]);
  const e = disc(u - 0.53, v - 0.26, 0.05, 0.045) + k * 0.5;
  if (e < 0.05) return abs(e) < 0.016 ? 4 : 1;
  if (min(disc(u - 0.03, v + 0.22, 0.07, 0.08), disc(u - 0.22, v - 0.24, 0.05, 0.09), disc(u - 0.04, v - 0.24, 0.05, 0.07)) + k < 0) return 8;
  return layer(within(u, v, 0.12, -0.05, GARBAGE) + 0.5 * n + 0.3 * m, [0.78, 3, 0.9, 8, 0.97, 1, 1.06, 4, 1.5, 1, 1.66, 8, 1.9, 3, 2.06, 5, 2.4, 1, 2.5, 3, 2.84, 1, 3.04, 5, 3.26, 11, 3.42, 8, 3.8, 1, 4.06, 5, 4.35, 1, 4.5, 8, 4.7, 7, 4.84, 1, 5, 10, 5.2, 11, 5.35, 8, 5.5, 1, 5.65, 5, 5.85, 7, 6.05, 1, 6.2, 4, 9, 11]);
};
// Jeep Wrangler, for a 2.25u key: a row of blue drops with white rims in dark purple, wrapped in a white line and in thin layers of every color.
const DROPS = [[-1.21, 0.27, 0.2, 0.3, -12], [-0.68, 0.21, 0.19, 0.25, -18], [0.05, 0.2, 0.19, 0.33, -10], [0.68, 0.15, 0.17, 0.28, 0], [1.3, 0.11, 0.08, 0.17, 0], [-0.87, -0.37, 0.18, 0.18, 0], [-0.41, -0.16, 0.12, 0.15, -20], [0.24, -0.24, 0.13, 0.15, -28], [1.88, 0.02, 0.17, 0.3, -6]];
const WRANGLER = [-1.6, 0.05, -1.62, 0.3, -1.76, 0.42, -1.7, 0.55, -1.4, 0.62, -1.15, 0.7, -1, 0.68, -0.92, 0.42, -0.82, 0.58, -0.4, 0.62, 0.1, 0.65, 0.4, 0.55, 0.8, 0.55, 1.02, 0.44, 1.4, 0.5, 1.62, 0.36, 1.62, 0.02, 1.5, -0.18, 1.18, -0.2, 1.08, -0.5, 0.88, -0.66, 0.45, -0.62, 0.08, -0.45, -0.08, -0.16, -0.2, -0.46, -0.4, -0.54, -0.58, -0.42, -0.74, -0.64, -1, -0.67, -1.3, -0.5, -1.48, -0.28, -1.72, -0.16];
const wrangler34 = (u, v) => {
  let d = 9, far = false;
  for (const [a, b, p, q, t] of DROPS) { if (abs(u - a) > 0.5) continue; const [m, n] = spun(u - a, v - b, t), e = disc(m, n, p, q); if (e < d) { d = e; far = a > 1.5; } }
  if (d < 0.075) return d < -0.05 && far ? 10 : layer(d, [-0.02, 5, 0.04, 1, 0.058, 2, 9, 3]);
  for (const [a, b] of [[-0.33, 0.15], [0.35, 0.1], [1, 0.1], [1.2, -0.33], [0.6, -0.33]]) { const e = disc(u - a, v - b, 0.085, 0.12); if (e < 0) return layer(e, [-0.05, 3, -0.025, 1, -0.012, 2, 9, 1]); }
  if (disc(u - 0.95, v + 0.27, 0.06, 0.1) < 0) return 1;
  const w = poly(u, v, WRANGLER);
  if (w < 0) return layer(w, [-0.14, 10, -0.12, 5, -0.05, 10, 9, 2]);
  if (abs(u) > 1.9 && u < 0 || v < -0.72) return [1, 3, 2, 3][floor((w + 0.03 * sin(u * 5 + v * 6)) / 0.045) % 4];
  return layer(w % 0.34, [0.05, 1, 0.085, 2, 0.115, 3, 0.15, 8, 0.18, 2, 0.21, 4, 0.24, 2, 0.28, 5, 0.31, 3, 9, 2]);
};
const FORDITE = 'Fordite, hardened car paint', at34 = (name) => (n) => n === name;
found('quarry-fordite', 'body white black grey red blue yellow orange green spark wine pale', {}, slab34(jeep34, cut34([1, 1, 2, 3, 3, 2, 4, 6, 5, 1, 6, 2, 9, 3]))(), {
  wide: slab34(wrangler34, cut34([1, 3, 2, 1, 3, 2, 4, 3, 5, 1, 6, 3, 9, 2]), 2.18),
  shapes: {
    kenworth: { map: slab34(kenworth34, cut34([1, 1, 2, 3, 3, 4, 4, 1, 5, 5, 6, 1, 9, 2]))(), of: at34('Kenworth') }, gladiator: { map: slab34(gladiator34, cut34([3, 4, 4, 5, 6, 4, 7, 5, 9, 4]))(), of: at34('Jeep Gladiator') },
    corvette: { map: slab34(corvette34, cut34([1, 11, 2, 10, 3, 9, 4, 11, 5, 4, 6, 9, 9, 10]))(), of: at34('Corvette') }, bronco: { map: slab34(bronco34, cut34([2, 2, 3, 1, 5, 2, 6, 3, 9, 2]))(), of: at34('Ford Bronco') },
    garbage: { map: slab34(garbage34, cut34([1, 1, 2, 3, 3, 1, 4, 8, 5, 3, 6, 1, 9, 3]))(), of: at34('Garbage Truck') },
  },
  defaults: { white: '#f1f0ec', black: '#1f1f23', grey: '#6b6d6b', red: '#dc2222', blue: { c: '#1f58b8', flake: '#6ea6ee', density: 0.3 }, yellow: '#f6d92f', orange: '#ee4e1c', green: '#1f6e48', spark: { c: '#55555a', flake: '#c9c9cc', density: 0.4 }, wine: '#86202c', pale: '#cfd6d6' },
  list: [
    ['Jeep', { body: '#2a2c30' }, FORDITE],
    ['Kenworth', { body: '#2a2c30', blue: '#1a78cf', yellow: '#fbd21a', green: '#17286e', pale: '#25b7dc' }, FORDITE],
    ['Corvette', { body: '#33292b', white: '#f0ebe4', red: '#d8283f', blue: '#4b8ac2', yellow: '#e3a53c', spark: '#4a3a3e', wine: '#7f2a3c', pale: '#c08a92', grey: '#8d8a8e' }, FORDITE],
    ['Ford Bronco', { body: '#232327', black: { c: '#1d1d22', flake: '#8d99a8', density: 0.08 }, grey: { c: '#8c8c90', flake: '#d8d8da', density: 0.4 }, red: '#a92a1e', blue: '#3b82b8', pale: '#a9bfc2' }, FORDITE],
    ['Garbage Truck', { body: '#3a3d3e', white: '#f3f2ee', grey: '#c3c8c5', red: '#c64a63', blue: '#3a6cb2', yellow: '#dfe026', orange: '#dcc79a', green: '#2f7a50', wine: '#5a2129', pale: '#dfe5e3' }, FORDITE],
    ['Jeep Gladiator', { body: '#2a2c30', red: '#ea1c1c' }, FORDITE],
    ['Jeep Wrangler 2.25u', { body: '#26262a', grey: '#6d675c', red: '#c01f24', blue: { c: '#1d74cc', flake: '#7cc0f2', density: 0.3 }, green: '#8fa53a', wine: { c: '#33185a', flake: '#7a3fb0', density: 0.2 } }, FORDITE],
  ],
});

// --- Keycap Quarry: Malachite -----------------------------------------------------------------------
// Slabs of malachite, polished: bands of light and dark green in great arcs, or rings round many small eyes, with black cracks
// where the lumps of stone meet. Parts: 1 dark, 2 deep, 3 mid, 4 light, 5 pale, 6 crack.
const FAN = [
  [0.35, 0.35, 0.35, 0.35, 0.35, 0.33, 0.3, 0.29, 0.3, 0.33, 0.35, 0.35], [0.47, 0.47, 0.47, 0.47, 0.48, 0.45, 0.4, 0.4, 0.42, 0.45, 0.47, 0.47], [0.97, 0.97, 0.97, 0.97, 0.97, 0.87, 0.84, 0.82, 0.85, 0.9, 0.97, 0.97],
  [1.28, 1.28, 1.28, 1.28, 1.33, 1.13, 0.95, 0.92, 0.95, 1, 1.28, 1.28], [1.36, 1.36, 1.36, 1.36, 1.43, 1.2, 0.98, 0.95, 1, 1.1, 1.36, 1.36],
];
const CRACKS = [[0.1, 0.84, -0.1, 0.6, -0.3, 0.3, -0.42, 0.04, -0.5, 0.02, -0.68, -0.12], [-0.42, 0.04, -0.35, -0.25, -0.32, -0.5, -0.26, -0.84], [0.14, 0.82, 0.4, 0.66, 0.66, 0.44]];
const banded34 = (u, v) => {
  if (min(path(u, v, CRACKS[0], 0.016), path(u, v, CRACKS[1], 0.016 + 0.018 * smooth(-0.3, -0.5, v)), path(u, v, CRACKS[2], 0.013), disc(u + 0.44, v - 0.02, 0.05, 0.03)) < 0) return 6;
  const t = within(u, v, 0.62, -0.65, FAN);
  if (t < 5 && u > -0.42) return layer(t, [0.3, 4, 0.42, 5, 0.6, 4, 0.72, 5, 1, 4, 1.7, 1, 2, 2, 2.14, 3, 2.2, 4, 2.4, 3, 2.46, 4, 2.7, 3, 2.76, 5, 2.86, 3, 3.04, 5, 3.5, 2, 3.62, 3, 3.86, 5, 3.92, 4, 4.02, 5, 4.5, 3, 9, 4]);
  if (u > 0) return layer(u * 0.8 + v * 0.45 - 0.4, [0.02, 4, 0.1, 3, 0.13, 4, 0.2, 3, 0.23, 4, 0.3, 2, 9, 3]);
  if (v < 0.35 * u + 0.18) return layer(hypot((u + 0.55) * 1.05, v + 0.75), [0.2, 3, 0.24, 4, 0.33, 3, 0.36, 4, 0.55, 1, 0.58, 3, 0.67, 5, 9, 3]);
  return layer(hypot(u + 1, v - 1), [0.42, 3, 0.47, 4, 0.55, 3, 0.6, 4, 0.63, 3, 0.84, 1, 0.94, 3, 0.965, 5, 1.05, 3, 1.08, 4, 9, 3]);
};
// The one with eyes: where it is, how wide and deep, and how big the dark hole in its middle is.
const EYES = [[-0.55, 0.47, 0.13, 0.17, 0.25], [-0.35, 0, 0.17, 0.2, 0], [-0.22, -0.45, 0.28, 0.37, 0.1], [0.07, 0.28, 0.27, 0.33, 0], [-0.08, 0.2, 0.12, 0.13, 0.22], [0.05, 0.82, 0.2, 0.25, 0], [0.46, 0.7, 0.28, 0.42, 0], [0.45, -0.25, 0.3, 0.34, 0.22], [0.17, -0.68, 0.2, 0.32, 0.28], [0.05, -0.06, 0.18, 0.15, 0], [0.45, -0.7, 0.14, 0.14, 0.2], [-0.14, 0.52, 0.13, 0.16, 0.25], [-0.28, 0.85, 0.26, 0.17, 0]];
const ringed34 = (u, v) => {
  let d = 9, who = 0;
  for (let i = 0; i < EYES.length; i++) { const [a, b, p, q] = EYES[i], e = hypot((u - a) / p, (v - b) / q); if (e < d) { d = e; who = i; } }
  const [, , p, , hole] = EYES[who];
  if (d < hole) return 6;
  if (who === 7 && d < 0.55) return 5;
  if (d > 1.32) return 6;
  if (d > 1.16) return 1;
  return (who & 1 ? [4, 2, 3, 5, 3, 4, 2, 3, 4, 3] : [2, 4, 3, 4, 2, 3, 5, 3, 4, 3])[floor((d * p) / 0.036 + who) % 10];
};
// A slab for a 2u key: long arcs that run from front to back, with one broad pale band full of dark specks.
const long34 = (u, v) => {
  if (min(path(u, v, [0.6, 0.72, 1.1, 0.53, 1.35, 0.5, 1.75, 0.27], 0.012)) < 0) return 1;
  const t = u - 0.3 * max(0, v + 0.2) ** 1.7 + (v > 0.72 - 0.3 * (u - 0.6) && u > 0.6 ? 0.12 : 0);
  const p = layer(t, [-1.62, 3, -1.55, 2, -1.52, 4, -1.36, 1, -1.3, 4, -1.25, 3, -1.18, 4, -1.12, 2, -0.93, 3, -0.84, 1, -0.68, 5, -0.65, 4, -0.36, 5, -0.33, 4, -0.24, 1, -0.2, 4, -0.08, 1, 0.12, 2, 0.36, 1, 0.47, 2, 0.52, 3, 0.6, 5, 0.64, 1, 0.7, 4, 0.78, 2, 0.84, 3, 0.9, 2, 0.94, 4, 1.05, 2, 1.12, 4, 1.25, 2, 1.32, 3, 1.4, 2, 1.45, 4, 9, 2]);
  return p === 5 && t < 0 && noise(u * 17 + 40, v * 17 + 40, 1, 5) > (t > -0.65 ? 0.62 : 0.76) ? 2 : p;
};
const malachiteSide = (down, u, v) => layer((down + 0.06 * sin(u * 4 + v * 3)) / 0.05, [1, 3, 2, 4, 3, 3, 5, 2, 6, 4, 7, 3, 9, 1]);
found('quarry-malachite', 'body dark deep mid light pale crack', {}, slab34(banded34, malachiteSide)(), {
  wide: slab34(long34, malachiteSide, 1.7), shapes: { ringed: { map: slab34(ringed34, malachiteSide)(), of: at34('Ringed') } },
  defaults: { dark: '#07472f', deep: '#0a7a54', mid: '#10a273', light: '#3cc598', pale: '#86deb8', crack: '#1d2622' },
  list: [['Banded', { body: '#1c2422' }, 'Malachite'], ['Ringed', { body: '#1c2422' }, 'Malachite'], ['Banded 2u', { body: '#1c2422' }, 'Malachite']],
});
