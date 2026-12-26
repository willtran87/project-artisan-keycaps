// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, smax, smooth, ball, egg, box, limb, ring, slab, cap, tube } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { every } from '../parts.js';
import { metal, raised, arc, path, edge, word, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sqrt, PI } = Math;

/** HIBI's mark, a ring of ten short petals cut into the middle of the back. */
const mark = (x, y, z) => {
  if (y < 0.7 || z > 0.75) return;
  let a = atan2(z - 0.42, x);
  const r = hypot(x, z - 0.42), s = PI / 5;
  a -= s * (floor(a / s) + 0.5);
  carve(max(line(r * cos(a), r * sin(a), 0.15, 0, 0.2, 0, 0.034), 0.94 - y - 0.34 * z), 0.01, 0);
};

// --- HIBI: JWST ------------------------------------------------------------
// The mirror of the James Webb telescope: eighteen gold hexagons in one thick plate, parted by slots, round a black one in the middle.
const hex6 = (x, y, r) => max(abs(y), 0.866 * abs(x) + 0.5 * abs(y)) - r;
found('hibi-jwst', 'body mirror', {}, metal((u, v) => {
  const p = 0.286, R = p / sqrt(3), y0 = v - 0.03, a0 = atan2(u, y0), a = a0 - (PI / 3) * round(a0 / (PI / 3)), r = hypot(u, y0), x = abs(r * sin(a)), y = r * cos(a);
  const plate = min(hex6(x, y - p, p / 2), hex6(x, y - 2 * p, p / 2), hex6(x - 0.866 * p, y - 1.5 * p, p / 2));
  const slot = min(line(x, y, 0, 1.5 * p, R / 2, 1.5 * p, 0.02), line(x, y, R / 2, 1.5 * p, R, p, 0.02), line(x, y, R, p, 0.68 * R, 0.68 * p, 0.02), line(x, y, R / 2, 1.5 * p, 0.79 * R, 1.79 * p, 0.02));
  raised(max(plate, -slot, -(hex6(x, y, p / 2) + 0.004)), 1, 0.17, 0.008);
  raised(max(plate + 0.02, slot - 0.004), 0, 0.125);                // the slots, black down in the plate
  raised(hex6(x, y, 0.108), 0, 0.2, 0.04);
}, { sides: mark }), { list: [['Gold and black', { body: anod('#2a2a2d'), mirror: shiny('#dcb668') }, 'Black anodised aluminium, brass with a PVD coat']] });

// --- HIBI: Relegendables -----------------------------------------------------
// A key in two parts, like the ones whose clear lid comes off: a mirror-bright brass top with a flat face on a black base.
found('hibi-relegendables', 'body top', {}, metal((u, v, x, y, z) => { paint(0.77 - z, 1); carve(abs(z - 0.77) - 0.008, 0.012); }, {
  wx: 0.655, wy: 0.75, high: 1.08, dish: 0.012, edge: 0.035, corner: 0.11, tilt: 0.02,
  sides: (x, y, z) => { mark(x, y, z); paint(0.77 - z, 1); },
}), { list: [
  ['Silver with Black', { body: anod('#29292b'), top: shiny('#c6c8cb') }, 'Brass with a silver PVD coat, black anodised aluminium'],
  ['Gold with Black', { body: anod('#29292b'), top: shiny('#c9a75c') }, 'Brass with a gold PVD coat, black anodised aluminium'],
  ['Gold with White', { body: anod('#dededf'), top: shiny('#c9a75c') }, 'Brass with a gold PVD coat, aluminium'],
] });

// --- HydraKey: Ceramic Keycaps ----------------------------------------------
// A plain key, slip cast in pale earthenware: tall, flat on top, with soft edges under a clear glaze.
found('hydrakey-ceramic-keycaps', 'body', {}, metal(() => {}, { wx: 0.64, wy: 0.64, cy: 0.05, high: 1.34, tilt: 0, dish: 0.004, edge: 0.12, corner: 0.17 }), {
  list: [['Clear glaze', { body: '#c9c7b4' }, 'Slip-cast earthenware under a clear glaze']],
});

// --- Hirosart: Purple Koi ----------------------------------------------------
// A tall clear key. Two white koi circle each other under its top over a magenta pool: one with black spots in front, its tail at
// the back left, and one with a red crown behind. Below them aqua and pink froth runs down the sides over purple into deep blue.
const KOI_A = [0.36, -0.54, 0, 0.09, 0.15, -0.45, 0, 0.17, -0.12, -0.36, 0, 0.19, -0.38, -0.12, 0, 0.145, -0.49, 0.12, 0, 0.09, -0.49, 0.26, 0, 0.06];
const KOI_B = [-0.12, 0.66, 0, 0.085, 0.06, 0.54, 0, 0.145, 0.32, 0.38, 0, 0.155, 0.5, 0.14, 0, 0.11, 0.55, -0.04, 0, 0.06];
// Outlines of the tails and fins.
const KOI_AF = [[-0.55, 0.2, -0.62, 0.48, -0.47, 0.74, -0.36, 0.5, -0.08, 0.58, -0.22, 0.32, -0.42, 0.18], [0.02, -0.46, -0.14, -0.42, -0.42, -0.46, -0.44, -0.59, -0.12, -0.61], [0.02, -0.36, 0.2, -0.36, 0.17, -0.14, 0.07, -0.05], [-0.32, -0.16, -0.14, -0.24, -0.14, -0.06, -0.24, 0.05]];
const KOI_BF = [[0.61, 0.04, 0.66, -0.14, 0.58, -0.4, 0.45, -0.25, 0.2, -0.27, 0.31, -0.07, 0.47, 0.02], [0.02, 0.4, 0.26, 0.32, 0.23, 0.12, 0.1, 0.04, 0.02, 0.18], [0.2, 0.6, 0.36, 0.48, 0.64, 0.6, 0.6, 0.71, 0.36, 0.7], [0.34, 0.2, 0.46, 0.08, 0.3, 0.02]];
found('hirosart-purple-koi', 'body wash drip foam petal pool deep fish spot crown', {}, (x, y, z) => {
  begin();
  // The clear top is left out: the scene ends in a slope, w above it, that rises to the back, and the koi lie on that.
  const y0 = y - 0.04, w = z - 0.25 * y0 - 1.09, e = smax(cap(x, y, z, 0.69, 0.1, 0, 1.4), w * 0.96, 0.08);
  add(e, 0);
  if (e > 0.32) return e - 0.2;
  if (w > -0.16) {
    const well = rect(x, y0, 0.66, 0.66, 0.14);
    carve(max(well, -w - 0.1 + 0.05 * noise(x * 5, y * 5, 1, 4)), 0.05, 5);
    if (well < -0.02 && noise(x * 6.5, y * 6.5, 2, 9) > 0.6 - 0.12 * smooth(0.2, 0.55, hypot(x + 0.05, y0 - 0.1))) { paint(-1, 4); swell(0.015); }
    for (let i = 0; i < 2; i++) {
      const t = (w - 0.03) * 1.15, f = tube(x, y0, t, i ? KOI_B : KOI_A);
      if (f > 0.7) continue;
      add(f * 0.9, 7);
      if (abs(t) < 0.3) for (const p of i ? KOI_BF : KOI_AF) melt(slab(poly(x, y0, p), w, 0.0, 0.08, 0.05), 0.05, 7);
      if (f < 0.04) {
        if (i) paint(disc(x - 0.0, y0 - 0.58, 0.11, 0.1), 9);
        else paint(min(disc(x - 0.14, y0 + 0.43, 0.105, 0.09), disc(x + 0.11, y0 + 0.42, 0.12, 0.06), disc(x + 0.1, y0 + 0.24, 0.1, 0.06), disc(x + 0.42, y0 + 0.1, 0.08, 0.12), disc(x + 0.48, y0 - 0.18, 0.05, 0.07), hypot(x - 0.33, y0 + 0.49) - 0.034), 8);
      }
    }
  }
  if (e < -0.06 || w > -0.03) return dist();
  const side = abs(x) > abs(y0), u = side ? y0 : x, q = side ? (x < 0 ? 11 : 31) : y < 0 ? 0 : 21, n = noise(u * 3 + q, 1, 1, 5), top = 0.66 + 0.34 * n + 0.12 * abs(u);
  if (z > top) { if (noise(u * 2 + q, z * 2.5, 3, 8) > 0.6) paint(-1, 5); return dist(); }
  const k = u * 7.5 + 0.7 * noise(u * 4 + q, z * 2.4, 1, 7) + q, i = floor(k), c = abs(k - i - 0.5), h = noise(i * 3.7, q, 1, 9);
  const pink = (side ? (x < 0 ? u - 0.1 : 0.3 - u) : y < 0 ? x - 0.2 : -x) + 0.7 * (noise(u * 3 + q, 4, 2, 3) - 0.5) > 0;
  if (z > top - 0.06 - 0.24 * h) { paint(-1, pink ? 4 : 3); if (dist() < 0.05) swell(0.025); }
  else if (z < 0.14 + 0.2 * noise(u * 6 + q, 3, 1, 2)) paint(-1, 6);
  else if (h > 0.3 && z > top * (0.95 - h) && c < 0.3) { paint(-1, 2); if (dist() < 0.05) swell(0.015); }
  else paint(-1, noise(u * 2.5 + q, z * 2, 5, 6) > 0.56 ? 5 : 1);
  return dist();
}, { step: 0.7, list: [['Purple', {
  body: { c: ['#6f62ab', '#54468c'], clear: 0.7 }, wash: { c: ['#4a35a8', '#6a3fa6'], clear: 0.3 }, drip: { c: ['#8fa0dc', '#a78bd4'] }, foam: '#94cfd2', petal: '#ef7fc4', pool: { c: ['#a3158a', '#c423a0'], clear: 0.3 },
  deep: { c: '#2f2ab8', clear: 0.3 }, fish: '#f1eeec', spot: '#1d1b22', crown: '#e2431c',
}]] });

// --- HLZZ: QiQi -----------------------------------------------------------------
// A key that is a weary face: heavy lids over big eyes, thick brows and a red nose on the top, the chin on the plain front,
// an ear on either side and brown hair in fat locks over the back and round behind the ears.
found('hlzz-qiqi', 'body hair brow lid white pupil nose blush', {}, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.69, 0.045, 0.0, 1.06), ax = abs(x);
  add(e, 0);
  if (e > 0.45) return e - 0.3;
  // Hair: the cap itself, thicker. On top its edge comes down in three slanting locks.
  const lock = x < -0.12 ? 0.55 - 0.24 * (x + 0.62) : x < 0.28 ? 0.56 - 0.26 * (x + 0.12) : 0.54 - 0.5 * (x - 0.28);
  const over = z > 1.0 ? lock - y : max(min(0.24 - y, max(-0.36 + 0.3 * (0.6 - z) - y, z - 0.6 - 0.25 * y)), 0.2 + 0.12 * sin(y * 16) - z);
  const p = z > 1.0 ? 0.5 * x + 0.87 * y : ax > abs(y) ? 0.8 * y + 0.35 * z : 0.75 * x + 0.3 * z, ridge = abs(sin(p * (z > 1.0 ? 17 : 13) + 0.6));
  add(smax(e - 0.07 - 0.06 * ridge, over, 0.06) * 0.85, 1);
  melt(egg(ax - 0.85, y + 0.06, z - 0.8, 0.13, 0.26, 0.19), 0.02, 3);
  if (z > 0.9) {
    const u = ax - 0.29, h = z - 1.06;
    add(egg(u, y + 0.17, h, 0.2, 0.26, 0.07), 4);
    paint(max(disc(u, y + 0.13, 0.12, 0.18), -h), 5);
    add(smax(egg(u, y - 0.0, h, 0.235, 0.24, 0.15), -0.03 - y, 0.03), 3);
    add(box(u * 0.98 + (y - 0.36) * 0.2, (y - 0.36) * 0.98 + u * 0.2, h, 0.21, 0.07, 0.07, 0.03), 2);
    add(egg(x, y + 0.5, h, 0.145, 0.145, 0.07), 6);
    if (y < -0.45) paint(max(min(line(ax, y, 0.27, -0.53, 0.25, -0.65, 0.018), line(ax, y, 0.36, -0.53, 0.34, -0.65, 0.018), line(ax, y, 0.45, -0.53, 0.43, -0.65, 0.018)), 0.98 - z), 7);
  }
  return dist();
}, { step: 0.75, list: [['Brown hair', { body: '#f3cd9f', hair: '#956654', brow: '#38231f', lid: '#efb979', white: '#f3e4cc', pupil: '#1d1715', nose: '#dc231d', blush: '#ee8468' }]] });

// --- HLZZ: Monkey King -----------------------------------------------------------
// The Monkey King's head in silver, looking up at the typist: a pointed crest of hair, the band whose two ends curl up over the
// brow, stones for eyes, a flat nose, a long upper lip with the corners of the mouth down, a beard and pointed ears.
found('hlzz-monkey-king', 'body face band eye', { face: 'body', band: 'face' }, (x, y, z) => {
  begin();
  // u, v, h: across the face, up it, and out of it. It leans back 40 degrees.
  const ax = abs(x), v = y * 0.766 + (z - 0.82) * 0.643, h = (z - 0.82) * 0.766 - y * 0.643;
  add(smax(rect(x, y - 0.14, 0.76, 0.72, 0.3), max(-z, z - 0.6), 0.1), 0);
  const hull = hypot(x * 1.1, y, z - 0.9) - 1.32;
  if (hull > 0.15) return hull;
  melt(egg(x, v - 0.04, h + 0.12, 0.85, 0.86, 0.6), 0.15, 0);
  melt(egg(x, v - 0.6, h + 0.16, 0.5, 0.56, 0.5), 0.2, 0);
  melt(egg(x, v + 0.82, h - 0.18, 0.4, 0.36, 0.4), 0.14, 0);
  const d0 = dist();
  if (d0 > 0.3) return d0 - 0.12;
  // Hair combed away from the face.
  const a = atan2(x, v + 0.15), r = hypot(x, v + 0.15);
  if (r > 0.4) swell(0.022 * sin(a * 24 + 2.2 * sin(r * 11)) * smooth(0.4, 0.6, r));
  add(egg(ax - 0.87 - 0.16 * (v - 0.3), v - 0.28, h + 0.12, 0.075, 0.29, 0.16), 0);
  if (h > 0.05) {
    // The bare face: a furrowed brow, cheeks, and the long upper lip.
    const fold = ax < 0.42 ? 0.022 * cos(x * 38) : 0;
    melt(egg(ax, v + 0.0, h - 0.38, 0.54, 0.19, 0.17) - fold, 0.08, 1);
    melt(egg(ax - 0.38, v + 0.4, h - 0.32, 0.2, 0.12, 0.18), 0.06, 1);
    melt(egg(x, v + 0.54, h - 0.42, 0.37, 0.25, 0.27), 0.07, 1);
    // Eyes, slanting down to the nose, each in a rim.
    const p = ax - 0.36, q = v + 0.17 - 0.3 * p;
    add(egg(p, q, h - 0.44, 0.225, 0.13, 0.085), 1);
    add(egg(p, q, h - 0.48, 0.16, 0.085, 0.075), 3);
    melt(limb(x, v, h, 0, -0.08, 0.5, 0, -0.29, 0.64, 0.08, 0.1), 0.05, 1);
    melt(egg(ax - 0.11, v + 0.32, h - 0.62, 0.1, 0.075, 0.08), 0.03, 1);
    carve(limb(ax, v, h, 0, -0.6, 0.72, 0.32, -0.71, 0.54, 0.05), 0.03, 0);
    melt(limb(ax, v, h, 0, -0.7, 0.63, 0.2, -0.75, 0.57, 0.05), 0.02, 1);
  }
  // The band and its curls.
  if (v > 0) {
    const s = hypot(ax - 0.21, v - 0.44);
    add(smax(abs(v - 0.24 - 0.03 * smooth(0.6, 0.2, ax)) - 0.065, max(d0 - 0.075, abs(h) - 0.7), 0.04), 2);
    if (h > 0) add(smax(min(abs(s - 0.15) - 0.055, s - 0.05), d0 - 0.1, 0.04), 2);
  }
  return dist();
}, { step: 0.6, list: [
  ['Green eyes', { body: shiny('#989ea6'), face: shiny('#cfd3d8'), band: shiny('#dde1e6'), eye: { c: '#1fa04e', clear: 0.3 } }, 'Cast in 99.9 silver'],
  ['Red eyes', { body: shiny('#989ea6'), face: shiny('#cfd3d8'), band: shiny('#dde1e6'), eye: { c: '#c81f55', clear: 0.3 } }, 'Cast in 99.9 silver'],
] });

// --- HLZZ: Conception Tiger --------------------------------------------------------
// A tiger's head chased in silver, turned to the left and snarling, on a square plate with cut corners. The plate lies on a plain,
// nearly upright base of titanium with the maker's name on one side and the letters CP on the back.
const TIGER = [-0.73, 0.58, -0.81, 0.35, -0.8, 0, -0.84, -0.3, -0.74, -0.5, -0.55, -0.64, -0.44, -0.8, 0, -0.86, 0.43, -0.83, 0.7, -0.68, 0.82, -0.35, 0.82, 0.35, 0.8, 0.8, 0.43, 0.82, 0, 0.86, -0.36, 0.82, -0.58, 0.72];
found('hlzz-conception-tiger', 'body plate dark tiger', { tiger: 'plate' }, (x, y, z) => {
  begin();
  const t = clamp(z), w = 1 - 0.05 * t, sq = max(rect(x, y, w, w, 0.08), (abs(x) + abs(y) - 2 * w + 0.15) * 0.707), top = 1.1 + 0.095 * y, h = z - top;
  const hull = max(sq, h - 0.5);
  if (hull > 0.1) return hull;
  add(smax(sq, max(h + 0.09, -z), 0.03), 0);
  add(smax(sq + 0.005, max(h, -h - 0.075), 0.03), 1);
  if (z < 0.85) {
    if (x < -0.8) carve(max(word(-y, z, 'HLZZ', { cv: 0.42, tall: 0.4, r: 0.035 }), -0.94 - x), 0.01, 2);
    if (y > 0.8) carve(max(word(-x, z, 'CP', { cv: 0.45, tall: 0.4, r: 0.035 }), 0.94 - y), 0.01, 2);
    return dist();
  }
  // The low ground of the relief: mane in long locks, running out from behind the cheek.
  if (h < -0.03) return dist();
  const out = poly(x, y, TIGER);
  if (out > 0.12) return min(dist(), out + 0.02);
  const a = atan2(y - 0.1, x - 0.05), r = hypot(x - 0.05, y - 0.1), lock = sin(a * 19 + r * 5) * smooth(0.25, 0.5, r);
  add(smax(out, h - 0.09 - 0.035 * lock, 0.08) * 0.8, lock < -0.35 ? 2 : 3);
  // Skull with stripes across it, brows, cheek with a ruff, jaw, muzzle.
  const s = sin(hypot(x + 0.05, (y + 0.1) * 1.1) * 48 + 5 * noise(x * 4, y * 4, 1, 4));
  melt(egg(x + 0.05, y - 0.44, h, 0.68, 0.38, 0.3) - 0.012 * s, 0.05, 3);
  if (y > 0.5 && s < -0.35 && h < 0.4) paint(egg(x + 0.05, y - 0.44, h, 0.7, 0.4, 0.32), 2);
  melt(egg(x - 0.36, y + 0.06, h, 0.29, 0.36, 0.24), 0.04, 3);
  paint(max(abs(hypot(x - 0.18, y + 0.02) - 0.27) - 0.028, -(x - 0.24), h - 0.4, y - 0.2), 2);
  melt(egg(x + 0.34, y + 0.7, h, 0.27, 0.15, 0.24), 0.05, 3);
  melt(egg(x + 0.06, y + 0.62, h, 0.2, 0.2, 0.2), 0.08, 3);
  melt(egg(x + 0.42, y + 0.06, h - 0.05, 0.4, 0.27, 0.34), 0.05, 3);
  melt(limb(x, y, h, -0.22, 0.34, 0.24, -0.58, 0.04, 0.34, 0.13, 0.12), 0.06, 3);
  // Whisker lines on the muzzle.
  if (dist() < 0.02 && x > -0.5 && y < 0.1) for (const c of [0.02, -0.1, -0.2]) paint(max(line(x, y, -0.4, c - 0.05, -0.1, c + 0.04, 0.018), h - 0.45), 2);
  paint(max(disc(x + 0.62, y + 0.1, 0.19, 0.17), h - 0.5), 2);
  // Eyes under heavy brows; the far one is nearly round the corner.
  if (y > 0) {
    carve(egg(x - 0.0, y - 0.26, h - 0.36, 0.21, 0.145, 0.19), 0.03, 2);
    add(egg(x + 0.02, y - 0.26, h - 0.22, 0.13, 0.105, 0.1), 3);
    paint(hypot(x + 0.045, y - 0.26) - 0.042, 2);
    carve(egg(x + 0.62, y - 0.3, h - 0.3, 0.1, 0.12, 0.17), 0.03, 2);
    add(egg(x + 0.62, y - 0.29, h - 0.16, 0.06, 0.08, 0.08), 3);
    melt(limb(x, y, h, -0.22, 0.4, 0.32, 0.4, 0.44, 0.2, 0.085, 0.07), 0.03, 3);
    melt(limb(x, y, h, -0.28, 0.38, 0.32, -0.64, 0.46, 0.2, 0.08, 0.06), 0.03, 3);
    if (dist() < 0.02 && y > 0.34 && y < 0.56) for (const c of [-0.5, -0.36, -0.06, 0.08, 0.22]) paint(max(line(x, y, c, 0.42, c + (c < -0.2 ? -0.06 : 0.07), 0.54, 0.02), h - 0.5), 2);
  }
  // Nose, open mouth, teeth.
  add(egg(x + 0.63, y + 0.07, h - 0.32, 0.155, 0.13, 0.13), 3);
  paint(max(disc(x + 0.56, y + 0.12, 0.045, 0.07), h - 0.6), 2);
  if (y < -0.2 && x < 0.1) carve(max(poly(x, y, [-0.72, -0.38, -0.5, -0.36, -0.08, -0.32, -0.04, -0.42, -0.2, -0.6, -0.6, -0.6]), 0.06 - h), 0.03, 2);
  if (y < -0.3 && x < -0.1) {
    const k = every(x + 0.41, 4, 0.1);
    add(smax(max(abs(k) - 0.04, abs(y + 0.39) - 0.035), h - 0.3, 0.02), 3);
    add(smax(max(abs(k) - 0.04, abs(y + 0.58) - 0.03), h - 0.24, 0.02), 3);
    add(limb(x, y, h, -0.67, -0.36, 0.26, -0.66, -0.52, 0.26, 0.055, 0.02), 3);
    add(limb(x, y, h, -0.17, -0.34, 0.26, -0.18, -0.5, 0.26, 0.055, 0.02), 3);
  }
  // Ear.
  if (x > 0.2 && y > 0.3) melt(egg(x - 0.64 - 0.5 * (y - 0.68), y - 0.68, h - 0.06, 0.15, 0.2, 0.18), 0.03, 3);
  if (x > 0.2) paint(max(disc(x - 0.65 - 0.5 * (y - 0.66), y - 0.66, 0.07, 0.12), h - 0.4), 2);
  return dist();
}, { step: 0.6, list: [['Silver on titanium', { body: anod('#8f8d8a'), plate: shiny('#85888f'), tiger: shiny('#c9ccd1'), dark: shiny('#54565e') }, 'Sterling silver, titanium alloy']] });

// --- HyperX: Coco the Cozy Cat ---------------------------------------------------------
// A plump tan cat with a white belly, wound in a thick teal scarf with snowflakes whose end hangs down in front. She looks up at the
// typist with her eyes shut, one ear out and a beanie with a white bobble over the other. Her name is on the back of the scarf.
const flake = (p, q, r = 0.2) => {
  const l = hypot(p, q);
  if (l > r + 0.1) return l - r;
  let a = atan2(q, p);
  a -= (PI / 3) * round(a / (PI / 3));
  const u = l * cos(a), v = abs(l * sin(a));
  return min(line(u, v, 0.04, 0, r, 0, 0.022), line(u, v, r * 0.58, 0, r * 0.86, r * 0.3, 0.02));
};
const FRONT = [[-0.56, 1.29], [0.33, 1.3], [0.02, 1.03], [0.78, 1.05]], BEHIND = [[0.66, 1.12], [-0.8, 0.95]], FLANK = [[-0.45, 1.2], [0.25, 1.02], [0.62, 1.22]];
found('hyperx-coco-the-cozy-cat', 'body belly scarf flake stripe eye pink bobble', { belly: 'flake', eye: 'stripe', bobble: 'flake' }, (x, y, z0) => {
  begin();
  const z = z0 / 0.94;
  const hull = max(rect(x, y, 1.06, 1.1, 0.4), z - 2.08, (hypot(x, y) + z - 2.75) * 0.7);
  if (hull > 0.12) return hull * 0.94;
  const wide = 1 - 0.07 * clamp(z) ** 2, body = rect(x, y, wide, wide, 0.32);
  add(smax(body, max(-z, z - 1.1), 0.1), 0);
  const side = abs(x) > abs(y), low = 0.8 - 0.13 * y;
  if (z < 1.0 && dist() < 0.03) {
    // Belly, and the marks on the sides and the back.
    if (y < -0.5) paint(max(abs(x + 0.02) - 0.86 + 0.26 * z * z, y + 0.72), 1);
    if (y > 0.6) paint(abs(z - 0.42 - 0.05 * cos(x * 9.5) - 0.06 * smooth(0.5, 0.75, abs(x))) - 0.075 + 0.5 * max(0, abs(x) - 0.6), 4);
    if (side && abs(x) > 0.7) paint(min(path(y, z, [-0.5, 0.86, -0.22, 0.6, 0.12, 0.74], 0.06), line(y, z, -0.62, 0.42, -0.4, 0.45, 0.055), disc(y - 0.05, z - 0.42, 0.045, 0.07), line(y, z, 0.42, 0.5, 0.6, 0.44, 0.05)), 4);
  }
  if (z > 0.95) {
    // Head.
    add(egg(x, y - 0.1, z - 1.24, 0.82, 0.8, 0.49), 0);
    const v = (y + z) * 0.707;
    if (y < 0.1 && dist() < 0.03) {
      paint(poly(x, v, [-0.1, 1.15, 0.1, 1.15, 0.2, 0.92, 0.4, 0.55, -0.4, 0.55, -0.2, 0.92]), 1);
      paint(line(abs(x), v, 0.25, 0.97, 0.45, 0.88, 0.034), 5);
      paint(min(disc(x, v - 0.905, 0.065, 0.04), arc(abs(x), v, 0.055, 0.85, 0.055, 180, 360, 0.018)), 6);
    }
    // One ear.
    const t = y - 0.06 - 0.3 * (z - 1.6);
    melt(limb(x, t * 2, z, -0.42, 0, 1.52, -0.5, 0, 1.92, 0.33, 0.09) * 0.6, 0.04, 0);
    paint(max(limb(x, 0, z, -0.45, 0, 1.68, -0.5, 0, 1.86, 0.17, 0.05), abs(t + 0.14) - 0.13, 1.67 - z), 6);
  }
  // Scarf: a thick roll round the neck with the head coming out of it, a fold over it on the left, and two ends.
  const top = 1.47 - 0.05 * y, r = rect(x, y, 0.98, 0.98, 0.46);
  const roll = smax(smax(r + 0.55 * max(0, z - 1.02) ** 1.4, max(low - z, z - top), 0.16), -max(rect(x, y - 0.06, 0.64, 0.64, 0.45), 1.2 - z), 0.12);
  add(roll, 2);
  if (y < -0.4 && x < 0.3) {
    add(smax(smax(rect(x + 0.02, y, 0.98, 1.05, 0.46) + 0.55 * max(0, z - 1.02) ** 1.4, max(low + 0.01 - z, z - top - 0.02), 0.12), max(x + 0.27 - 0.25 * (z - 1.15), y + 0.5), 0.05), 2);
    if (z < 1.15) add(smax(smax(rect(x, y, 1.0, 1.07, 0.3), y + 0.7, 0.05), max(rect(x + 0.6, z - 0.72, 0.3, 0.26, 0.05)), 0.06), 2);
    if (z < 1.15) add(smax(smax(rect(x, y, 1.0, 1.02, 0.3), y + 0.7, 0.05), max(rect(x + 0.36, z - 0.62, 0.28, 0.3, 0.05)), 0.06), 2);
  }
  if (z > 0.35 && z < 1.5 && dist() < 0.02) {
    let f = 9;
    if (z > low) {
      if (y < -0.5 && !side) for (const [a, b] of FRONT) f = min(f, flake(x - a, z - b));
      else if (y > 0.5 && !side) {
        for (const [a, b] of BEHIND) f = min(f, flake(x - a, z - b, 0.18));
        f = min(f, word(-(x + 0.06) * 0.98 + (z - 0.93) * 0.2, (z - 0.93) * 0.98 + (x + 0.06) * 0.2, 'COCO', { tall: 0.27, r: 0.037, wide: 0.8, gap: 0.36 }));
      } else if (side) for (const [a, b] of FLANK) f = min(f, flake(y - a, z - b, 0.18));
    } else if (y < -0.9) f = min(flake(x + 0.72, z - 0.66, 0.17), flake(x + 0.24, z - 0.5, 0.17));
    paint(max(f, 0.62 - hypot(x, y)), 3);
  }
  // Beanie, tipped over to the right and back, with a rolled edge.
  if (z > 1.2) {
    const hx = x - 0.33, hy = y - 0.3, hz = z - 1.56, far = hypot(hx, hy, hz);
    if (far > 0.95) { add(far - 0.82, 2); return dist() * 0.94; }
    const n = hx * 0.36 + hy * 0.4 + hz * 0.84, across = sqrt(max(0, far * far - n * n));
    add(smax(egg(across, 0, n + 0.02, 0.46, 0.46, 0.45), -n - 0.02, 0.05), 2);
    add(egg(across - 0.43, 0, n + 0.0, 0.09, 1, 0.11), 2);
    melt(limb(x, y, z, 0.42, 0.5, 1.75, 0.5, 0.8, 1.62, 0.2, 0.12), 0.15, 2);
    if (dist() < 0.02 && across < 0.6 && hy < 0.1 && n > 0.02) paint(min(abs(hypot(hx + 0.05, n + 0.25) - 0.5) - 0.02, abs(hypot(hx + 0.35, n - 0.5) - 0.62) - 0.02), 3);
    add(ball(x - 0.52, y - 0.88, z - 1.58, 0.17), 7);
  }
  return dist() * 0.94;
}, { step: 0.7, list: [['Teal scarf', {
  body: { c: '#dfb78d', matte: true }, belly: { c: '#efebe6', matte: true }, scarf: { c: '#1b9bae', matte: true }, flake: { c: '#f2f4f4', matte: true }, stripe: { c: '#6d5242', matte: true }, eye: { c: '#493229', matte: true }, pink: { c: '#ee8ba2', matte: true },
}, '3D-printed nylon']] });
