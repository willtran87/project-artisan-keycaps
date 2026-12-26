// The most-collected sculpts in the archive after the first ten (see sculpts.js),
// modelled by eye from archive photos in the same way.

import {
  begin, add, melt, carve, paint, swell, dist, clamp, smax, smin, smooth,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube, coil,
} from '../../render/sdf.js';
import {
  every, square, visage, hood, roundEar, pointEar, paw, thorns, posts, strands, bowTie, koi, tri,
} from '../parts.js';
import { noise } from '../../render/noise.js';
import { fugthulhu, FUG_MARKS, FUG_RUNS } from './fugthulhu.js';
import { COSTUMES } from '../sirius/costumes.js';
import { glass } from '../sirius/sirius-dome.js';

const { abs, max, min, hypot, sin, cos, atan2, exp, floor, sign, PI } = Math;

/** A soft body right down to the desk: a wide, h high, with edges rounded by r. */
const lump = (x, y, z, a, h, r) => max(box(x, y, z - h / 2 + 0.12, a, a, h / 2 + 0.12, r), -z);

/** A cap whose top climbs away from the typist: mid high in the middle, tilt steep. */
const wedge = (x, y, z, top, soft, mid, tilt) => smax(cap(x, y, z, top, soft, 0, 1.25), (z - mid - tilt * y) * 0.95, 0.12 + soft);

/** A face that leans back 30 degrees: v runs up it, n out of it (measured from y = 0, z = 0.6). */
const LC = 0.866, LS = 0.5;

const M = {};
const model = (id, maker, archive, mats, fallback, map, more = {}) => {
  M[id] = { maker, name: more.name ?? archive, archive, map, mats: mats.split(' '), fallback, allParts: true, ...more };
};

// --- Nightcaps ---------------------------------------------------------------

// A pillow of a cap whose whole top is a calm face, spread right out to the edges: large almond eyes under brows
// that run down into the sides of the nose, a round tip, wide level lips with a dimple at each end. Below the
// chin the top rolls over into a long smooth front. big is for the eyes and the nose, wide for the mouth, and
// smirk lifts one corner of it.
const bump = (x, y, a, b) => exp(-((x / a) ** 2) - (y / b) ** 2);
const UPPER = [0, 0.035, 0.1, 0.038, 0.12, 0.045, 0.09, 0.038, 0.36, 0.005, 0.02, 0.022], LOWER = [0, -0.065, 0.09, 0.05, 0.12, -0.06, 0.08, 0.045, 0.32, -0.015, 0.02, 0.022];
const eggFace = (x, y, z, cy, big = 1, wide = 1, smirk = 0) => {
  const key = smax(cap(x, y, z, 0.7, 0.2, 0, 1.3), 0.466 * (z - 0.05) - 0.885 * (y + 1), 0.14);
  if (z < 0.6 || key > 0.4) return add(smax(key, (z - 1) * 0.8, 0.22), 0);
  const ax = abs(x), v = y - cy, u = (ax - 0.34) / big, e = (v - 0.16) / big + 0.1 * u, w = v + 0.27 - smirk * x;
  // An almond is what two circles share.
  const lens = smax(hypot(u, e + 0.16), hypot(u, e - 0.16), 0.03) - 0.25;
  const arch = disc(u, e + 0.02, 0.28, 0.24);
  const top = 1.06 - 0.16 * x * x - 0.12 * bump(u, e - 0.02, 0.25, 0.15) + 0.06 * bump(arch, 0, 0.06, 1) * smooth(0, 0.16, e)
    + 0.03 * bump(lens - 0.035, 0, 0.03, 1) + 0.05 * bump(ax - 0.42, v + 0.1, 0.18, 0.13)
    + 0.06 * bump(x, w, 0.3, 0.14) + 0.05 * bump(x, v + 0.55, 0.2, 0.1) - 0.05 * bump(ax - 0.4 * wide, w, 0.05, 0.07);
  add(smax(key, (z - top) * 0.8, 0.22), 0);
  paint(0.72 - z, 1);
  const h = z - 1.05;
  add(max(smax(lens * big, (h + u * u + 2 * e * e) * 0.9, 0.03), -0.2 - h), 2);
  melt(limb(x, v, h, 0, 0.36, 0.04, 0, 0.0, 0.2, 0.05, 0.095 * big), 0.08, 1);
  melt(egg(ax - 0.11 * big, v + 0.01, h - 0.08, 0.075, 0.07, 0.08), 0.04, 1);
  melt(tube(ax / wide, w, h, UPPER) * min(1, wide), 0.02, 3);
  melt(tube(ax / wide, w, h, LOWER) * min(1, wide), 0.02, 3);
};

model('eggface', 'Nightcaps', 'Eggface v2', 'body face eye lip', { face: 'body', eye: 'face', lip: 'face' }, (x, y, z) => {
  begin();
  eggFace(x, y, z, 0.1);
  return dist();
});

model('deviledegg', 'Nightcaps', 'Eggface - Deviled Egg', 'body face eye lip horn', { face: 'body', eye: 'face', lip: 'face', horn: 'body' }, (x, y, z) => {
  begin();
  eggFace(x, y, z, 0.03, 1.14, 0.82, 0.12);
  // Two short fat horns on the back corners.
  if (z > 0.7) melt(limb(abs(x), y, z, 0.54, 0.62, 1.0, 0.56, 0.68, 1.23, 0.19, 0.095), 0.08, 4);
  return dist();
}, { name: 'Deviled Egg' });

// A smooth, plump dome with a small animal's face on its far slope: round cupped ears that stand out at the back
// corners, bead eyes, and a mouth pushed out into a thick ring, as if singing.
model('menloe', 'Nightcaps', 'Menloe', 'body eye mouth ear', { mouth: 'eye', ear: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.92, 0.4, 0, 0.72), 0);
  melt(egg(x, y - 0.02, z - 0.42, 1.0, 1.0, 0.82), 0.3, 0);
  if (y > -0.4 && z > 0.4 && dist() < 0.4) {
    // Ears: discs turned to the front and outwards, hollowed.
    const p = ax - 0.72, q = y - 0.64, h = z - 0.94, u = p * 0.98 + q * 0.126 - h * 0.155, w = q * 0.775 + h * 0.632, n = p * 0.2 - q * 0.62 + h * 0.76;
    melt(egg(u, w, n, 0.215, 0.23, 0.15), 0.07, 3);
    carve(egg(u, w + 0.03, n - 0.13, 0.14, 0.15, 0.13), 0.05, 3);
    // Eyes, each in a shallow socket.
    carve(ball(ax - 0.36, y - 0.59, z - 1.12, 0.13), 0.07, 0);
    add(ball(ax - 0.36, y - 0.6, z - 1.05, 0.09), 1);
    // The snout and the ring of the mouth, a little pointed at the back.
    const v = y - 0.28, r = hypot(x, v - max(0, v) * 0.16);
    melt(limb(x, v, z, 0, 0, 1.06, 0, 0, 1.2, 0.29, 0.17), 0.16, 0);
    melt(hypot(r - 0.16, z - 1.33) - 0.055, 0.12, 0);
    carve(max(r - 0.125, 1.1 - z), 0.03, 2);
  }
  return dist();
}, { step: 0.8 });

// --- Archetype: Logo Blank ------------------------------------------------------
// A sculpted blank with the maker's mark in the middle: a bold triangle laid over a
// hexagon whose blunt corners show on each side of it, and a small knot inside.

model('logoblank', 'Archetype', 'Logo Blank', 'body logo', { logo: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.03), 0);
  if (z > 0.8) {
    const v = y - 0.02, front = tri(x, v, 0.54), hex = max(abs(x), abs(x) * 0.5 + abs(v) * 0.866) - 0.38;
    const knot = max(tri(x, v, 0.19), 0.045 - hypot(x, v));
    const mark = min(abs(front + 0.035) - 0.035, max(abs(hex + 0.025) - 0.025, -front), knot);
    add(slab(mark, z, 0.9, 1.1, 0.02), 1);
  }
  return dist();
});

// --- Artkey: Sirius --------------------------------------------------------------
// A chubby, sulking dog in a flying helmet: a glass dome over its eyes that ends in a
// straight edge, cat ears on the shell round it, ear cups, then jowls and little paws.

// A chubby dog in a flying helmet, looking up out of the cap: a glossy glass dome over the upper half of its face that
// ends in a straight edge, and below it wide jowls that smile while the mouth in the middle sulks. Cat ears on the back
// corners of the shell, a round cup over each ear, a ribbed collar, furry shoulders and two little paws at the front edge.
model('sirius', 'Artkey', 'Sirius', 'body visor fur muzzle nose pad suit paw collar', { muzzle: 'fur', suit: 'body', paw: 'fur', pad: 'body', collar: 'body' }, glass(), { defaults: { nose: '#1b171a', visor: '#1d1b26' }, shapes: COSTUMES });

// --- Fugu and the crossovers -----------------------------------

// A scowling mask with thorns along its edge and a fan at either side, and a heap of fat lobes hanging out from under it.
// Some have a picture painted on the forehead or under the eyes, and that is a shape of its own.
const FUG = { face: 0, trim: 0, eye: 1, lobe: 2, base: 3, badge: 3, fan: 4, spike: 5, barb: 5, thorn: 6, peep: 7, left: 8, right: 8, mark: 9 };
const fugMarked = (drawn, of) => ({ map: fugthulhu({ ...FUG, drawn }), of }), fugRun = (over, of) => ({ map: fugthulhu({ ...FUG, over }), of });
model('fugthulhu', 'Nightcaps', 'ETF x HWS - Fugthulhu', 'body eye tentacle base fin spike thorn peep drop mark', { eye: 'body', tentacle: 'body', base: 'tentacle', fin: 'body', spike: 'body', thorn: 'spike', peep: 'base', drop: 'tentacle', mark: 'body' }, fugthulhu(FUG), { name: 'Fugthulhu', step: 0.5, shapes: {
  leaf: fugMarked(FUG_MARKS.leaf, (name, at) => name === 'Ganja' || [318, 319, 321, 322, 323, 324, 384, 394, 395, 396, 397, 398, 399, 400, 401, 402, 434].includes(at)),
  blots: fugMarked(FUG_MARKS.blots, (name, at) => [26, 34].includes(at)),
  chips: fugRun(FUG_RUNS.chips, (name, at) => [58, 108].includes(at)),
  dots: fugMarked(FUG_MARKS.dots, (name, at) => [155, 209, 210, 232, 233].includes(at)),
  star: fugMarked(FUG_MARKS.star, (name, at) => at === 175),
  stars: fugMarked(FUG_MARKS.stars, (name, at) => at === 258),
  bat: fugMarked(FUG_MARKS.bat, (name, at) => at === 289),
  stitch: fugMarked(FUG_MARKS.stitch, (name, at) => at === 290),
  antlers: fugMarked(FUG_MARKS.antlers, (name, at) => at === 296),
  hands: fugMarked(FUG_MARKS.hands, (name, at) => at === 305),
  horus: fugMarked(FUG_MARKS.horus, (name, at) => [332, 452].includes(at)),
  petals: fugMarked(FUG_MARKS.petals, (name, at) => [333, 453].includes(at)),
  layers: fugRun(FUG_RUNS.layers, (name, at) => at === 445),
  tear: fugMarked(FUG_MARKS.tear, (name, at) => at === 447),
  cheeks: fugMarked(FUG_MARKS.cheeks, (name, at) => at === 450),
  pair: fugMarked(FUG_MARKS.pair, (name, at) => at === 454),
} });

// --- The pufferfish family: Fugu v1, v1.5 and Gen3, and the left half of Fugkotsu ---

/** An angry eye at (u, v), u outwards: a ball r big, sunk into an almond w by t that leans up by a, cut off at h by a heavy lid. */
export const fuguEye = (u, v, a, w, t, h, r, skin, eye) => {
  const b = dist(), p = u * cos(a) + v * sin(a), q = v * cos(a) - u * sin(a);
  if (p * p + q * q > 0.4 || b > 0.4) return;
  const e = smax(disc(p, q, w, t), q - h, 0.07);
  melt(hypot(e - 0.03, b + 0.02) - 0.045, 0.08, skin);
  melt(limb(p, q, b, -w * 1.05, h - 0.02, 0.02, w * 1.1, h + 0.05, 0.03, 0.075, 0.07), 0.1, skin);
  carve(max(e, -b - 0.2), 0.04, skin);
  add(max(egg(p + 0.02, q - h + r * 0.85, b + 0.1, r, r, 0.17), q - h - 0.02), eye);
};

/** A pursed mouth: a ring round a deep hole. */
export const fuguPout = (u, v, r, skin, mouth) => {
  const b = dist(), l = hypot(u, v);
  if (l > 0.5 || b > 0.4) return;
  melt(hypot(l - r, b - 0.03) - r * 0.42, 0.08, skin);
  carve(max(l - r * 0.72, -b - 0.16), 0.03, mouth);
};

/** The nearest of the fat thorns that stand on the skin at a, b, c, lean by p, q, h and are r thick; for those far away a guess will do. */
export const fuguThorns = (x, y, z, list, tip = 0.025) => {
  let d = 9;
  for (const [a, b, c, p, q, h, r = 0.15] of list) d = min(d, (x - a) ** 2 + (y - b) ** 2 > 0.49 ? 0.28 : limb(x, y, z, a, b, c, a + p, b + q, c + h, r, tip));
  return d;
};

/** A fan of n ribs that lies on the flank and spreads downwards from y0, z0. */
export const fuguFin = (y, z, y0, z0, l, n, m) => {
  const b = dist(), r = hypot(y - y0, z0 - z), a = atan2(y - y0, z0 - z), f = abs(cos(a * n));
  if (b < 0.3 && r < l + 0.2) melt(smax(max(r - l * (0.9 + 0.1 * f), (abs(a) - 0.8) * r), abs(b) - 0.02 - 0.12 * (r / l) * (0.4 + 0.6 * f), 0.04), 0.03, m);
};

// The face is the whole of a plump, leaning pillow: two sunken eyes glare from under a V of a brow, the left one wider,
// over a small pursed mouth. Fat thorns stand in two rows along the back edge, a few more low on the front, fins at the sides.
const FUGU_THORNS = [
  [-0.86, 0.6, 0.94, -0.2, 0.06, 0.15, 0.17], [-0.56, 0.84, 1.04, -0.1, 0.14, 0.22, 0.18], [-0.1, 0.9, 1.08, -0.01, 0.14, 0.23, 0.18], [0.36, 0.88, 1.08, 0.05, 0.14, 0.23, 0.18], [0.8, 0.74, 0.98, 0.18, 0.12, 0.18, 0.18],
  [-0.32, 0.58, 1.14, -0.02, 0.06, 0.24, 0.17], [0.1, 0.52, 1.14, 0, 0.05, 0.24, 0.16], [0.54, 0.56, 1.1, 0.06, 0.06, 0.24, 0.17],
];
const FUGU_LOW = [
  [-0.88, 0.2, 0.8, -0.22, 0.0, 0.1, 0.17], [0.88, 0.2, 0.8, 0.22, 0.0, 0.1, 0.17], [-0.82, -0.36, 0.64, -0.22, -0.08, 0.1, 0.17], [0.82, -0.36, 0.64, 0.22, -0.08, 0.1, 0.17],
  [-0.46, -0.64, 0.66, -0.07, -0.22, 0.14, 0.17], [0.04, -0.76, 0.58, 0, -0.24, 0.1, 0.17], [0.52, -0.64, 0.66, 0.07, -0.22, 0.14, 0.17],
  [-0.74, -0.84, 0.34, -0.08, -0.18, 0.05], [-0.22, -0.9, 0.32, -0.01, -0.2, 0.04], [0.36, -0.9, 0.32, 0.02, -0.2, 0.04],
  [-0.5, 0.92, 0.6, -0.03, 0.14, 0.08], [0.06, 0.94, 0.56, 0, 0.14, 0.08], [0.6, 0.92, 0.6, 0.03, 0.14, 0.08],
];
model('fugu', 'Nightcaps', 'Fugu Gen3', 'body face eye mouth spike', { face: 'body', eye: 'body', mouth: 'eye', spike: 'face' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 0.98, 0.26), 0);
  if (dist() > 0.45) return dist() - 0.32;
  if (z > 0.1) {
    melt(egg(x, y - 0.03, z - 0.68 - 0.24 * y, 0.86, 0.86, 0.44), 0.16, 0);
    paint(max(square(x, y - 0.02) - 0.78, 0.66 - z), 1);
  }
  if (ax > 0.6) fuguFin(y, z, 0.1, 0.86, 0.66, 9, 0);
  if (z > 0.6) {
    fuguEye(-(x + 0.4), y - 0.24, 0.42, 0.32, 0.22, 0.14, 0.205, 1, 2);
    fuguEye(x - 0.42, y - 0.16, 0.5, 0.31, 0.18, 0.08, 0.18, 1, 2);
    fuguPout(x, y + 0.2, 0.12, 1, 3);
  }
  melt(fuguThorns(x, y, z, y > 0.3 && z > 0.8 ? FUGU_THORNS : FUGU_LOW), 0.11, 4);
  return dist();
}, { step: 0.7 });

// A soft pillow of a key with a wailing face: smooth lids as big as saucers under round brows, slits of eyes that
// droop at the ends, a short wide nose, and a mouth pulled open and down at both corners, with a few crooked lower
// teeth in it. Drool runs from one corner of it and a drip down the other temple.
const SMEG_MOUTH = [0, -0.045, 0.11, -0.01, 0.22, 0.01, 0.31, -0.04, 0.355, -0.13, 0.345, -0.22, 0.28, -0.255, 0.18, -0.215, 0.09, -0.17, 0, -0.155];
const SMEG_TEETH = [-0.24, 0.08, -0.13, 0.12, -0.03, 0.08, 0.09, 0.12, 0.2, 0.09];
model('smegface', 'Nightcaps', 'ETF x GAF - Smegface', 'body eye mouth tooth lip drip', { eye: 'body', tooth: 'body', mouth: 'body', lip: 'body', drip: 'body' }, (x, y, z) => {
  const key = smax(cap(x, y, z, 0.74, 0.26, 0, 1.34), 0.471 * (z - 0.02) - 0.882 * (y + 1), 0.2);
  begin();
  if (z < 0.6 || key > 0.4) { add(smax(key, (z - 1) * 0.75, 0.24), 0); return dist(); }
  const ax = abs(x), u = ax - 0.33, e = y - 0.27 + 0.2 * u, h = z - 1.06, m = poly(ax, y, SMEG_MOUTH) - 0.015;
  const lid = disc(u, e - 0.04, 0.25, 0.27), slit = smax(hypot(u, e + 0.24), hypot(u, e - 0.24), 0.03) - 0.285;
  const top = 1.06 - 0.17 * x * x - 0.11 * smooth(0.03, -0.05, lid) + 0.12 * bump(u, e - 0.13, 0.17, 0.1) + 0.03 * bump(lid - 0.05, 0, 0.05, 1) * smooth(-0.05, 0.1, e)
    + 0.05 * bump(u, e + 0.075, 0.18, 0.03) + 0.05 * bump(ax - 0.5, y - 0.02, 0.14, 0.12) + 0.05 * bump(x, y + 0.12, 0.44, 0.2)
    - 0.05 * bump(line(ax, y, 0.2, 0.12, 0.47, -0.08, 0), 0, 0.035, 1) - 0.035 * bump(min(line(ax, y, 0.55, 0.24, 0.68, 0.27, 0), line(ax, y, 0.55, 0.17, 0.68, 0.14, 0)), 0, 0.025, 1);
  add(smax(key, (z - top) * 0.75, 0.24), 0);
  add(max(smax(slit, h + 0.045 + u * u + 2 * e * e, 0.03), -0.2 - h), 1);
  melt(limb(x, y, h, 0, 0.5, 0.0, 0, 0.17, 0.14, 0.06, 0.09), 0.09, 0);
  melt(egg(ax - 0.12, y - 0.14, h - 0.07, 0.085, 0.07, 0.08), 0.04, 0);
  if (m < 0.2) {
    // One rolled lip all the way round, sagging with the corners.
    melt(hypot(m - 0.03, h - 0.02 + 0.25 * x * x) - 0.045, 0.06, 4);
    carve(max(m, -0.16 - h), 0.02, 2);
    if (m < 0.03) for (let i = 0; i < 10; i += 2) add(egg(x - SMEG_TEETH[i], y + 0.17 + 0.9 * SMEG_TEETH[i] ** 2, h + 0.03, 0.045, SMEG_TEETH[i + 1] * 0.8, 0.09), 3);
  }
  if (x < 0) melt(tube(x, y, h, [-0.36, -0.2, 0.0, 0.035, -0.39, -0.36, -0.05, 0.035, -0.34, -0.5, -0.1, 0.045]), 0.02, 5);
  else melt(tube(x, y, h, [0.5, 0.66, -0.06, 0.03, 0.65, 0.5, -0.09, 0.04, 0.7, 0.16, -0.12, 0.045]), 0.02, 5);
  return dist();
}, { name: 'Smegface', step: 0.75 });

// The angry pufferfish, torn open from the middle to the right: a rolled edge of skin winds down past the pursed mouth, and
// in the gap lies a skull of swollen lobes, with one narrow eye, a heap of round teeth below it and a small ribbed hand at the side.
const FUGK_THORNS = [
  [-0.86, 0.6, 0.94, -0.2, 0.06, 0.15, 0.17], [-0.56, 0.84, 1.04, -0.1, 0.14, 0.22, 0.18], [-0.14, 0.88, 1.08, -0.02, 0.14, 0.23, 0.18], [-0.34, 0.6, 1.14, -0.02, 0.06, 0.24, 0.17], [0.0, 0.54, 1.14, 0, 0.05, 0.22, 0.15],
];
const FUGK_LOW = [
  [-0.88, 0.2, 0.8, -0.22, 0, 0.1, 0.17], [-0.82, -0.36, 0.64, -0.22, -0.08, 0.1, 0.17], [-0.5, -0.64, 0.66, -0.07, -0.22, 0.14, 0.18], [0.0, -0.76, 0.58, 0, -0.22, 0.08, 0.16],
  [-0.74, -0.84, 0.32, -0.08, -0.18, 0.05], [-0.26, -0.9, 0.3, -0.01, -0.2, 0.04], [-0.5, 0.92, 0.6, -0.03, 0.14, 0.08], [0.1, 0.94, 0.56, 0, 0.14, 0.08],
];
/** The lobes: across, up the face, half as wide and high as they are; the first two are the skull and its cheek. */
const FUGK_LOBES = [[0.48, 0.52, 0.42, 0.4], [0.43, 0.08, 0.37, 0.27], [0.22, -0.28, 0.17, 0.19], [0.5, -0.3, 0.19, 0.2], [0.78, -0.16, 0.17, 0.25], [0.36, -0.6, 0.21, 0.19], [0.71, -0.55, 0.2, 0.22], [0.3, 0.99, 0.24, 0.2], [0.7, 0.92, 0.24, 0.26]];
const FUGK_LID = [0.14, 0.26, 0.08, 0.05, 0.28, 0.38, 0.12, 0.08, 0.52, 0.44, 0.13, 0.095, 0.76, 0.4, 0.07, 0.07, 0.86, 0.28, 0.0, 0.05];
model('fugkotsu', 'Nightcaps', 'ETF x Hello Caps - Fugkotsu', 'body half eye mouth slit', { half: 'body', mouth: 'eye', slit: 'half' }, (x, y, z) => {
  const v = y * 0.8 + (z - 0.6) * 0.6;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 0.98, 0.26), 0);
  if (dist() > 0.45) return dist() - 0.32;
  if (z > 0.1) melt(egg(x, y - 0.03, z - 0.68 - 0.24 * y, 0.86, 0.86, 0.44), 0.16, 0);
  const b = dist(), seam = 0.1 + 0.07 * cos((v - 0.95) * 4.2) + 0.1 * smooth(-0.2, -0.7, v), tear = x - seam;
  if (z > 0.2 && x > -0.3 && v > -1.1) {
    // The gap, the roll of skin along its left side, and what lies in it.
    const gap = smax(-tear, smax(x - 0.9, max(-0.76 - v, v - 1.12), 0.2), 0.1);
    carve(max(gap, -b - 0.12), 0.16, 0);
    melt(smax(hypot(tear + 0.06, b) - 0.075, max(-0.8 - v, y - 0.9), 0.1), 0.06, 0);
    let d = 9;
    FUGK_LOBES.forEach(([a, c, p, q], i) => { const e = egg(x - a, v - c, b + 0.06, p, q, 0.2); d = i === 1 ? smin(d, e, 0.1) : min(d, e); });
    add(smax(d, 0.02 - tear, 0.04), 1);
    if (x > 0.6 && y > -0.4) for (let i = 0; i < 4; i++) melt(limb(x, y, z, 0.76, 0.2, 0.96, 1.05 - 0.02 * i * i, 0.46 - 0.17 * i, 0.78 - 0.03 * i, 0.07, 0.055), 0.015, 1);
    if (z > 0.6) {
      fuguEye(x - 0.46, y - 0.2, 0.2, 0.31, 0.13, 0.07, 0.17, 1, 4);
      melt(tube(x, y, b, FUGK_LID), 0.05, 1);
    }
  }
  if (z > 0.6 && x < 0.3) {
    fuguEye(-(x + 0.4), y - 0.24, 0.42, 0.32, 0.22, 0.14, 0.205, 0, 2);
    fuguPout(x + 0.03, y + 0.2, 0.12, 0, 3);
  }
  if (x < -0.6) fuguFin(y, z, 0.1, 0.86, 0.66, 9, 0);
  if (x < 0.5) melt(fuguThorns(x, y, z, y > 0.3 && z > 0.8 ? FUGK_THORNS : FUGK_LOW), 0.11, 0);
  return dist();
}, { name: 'Fugkotsu', step: 0.7 });

// --- Hooded animals ------------------------------------------------------------------

// A bear hood that is the whole cap: a wide window, round above and pointed under the
// chin, a broad-nosed face looking out, a second small bear on the brow and drawstrings.
model('jamjams', 'SodieCaps', 'Jamjams', 'body face eye nose ear muzzle trim', { muzzle: 'body', trim: 'body', ear: 'body', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.24, 0, 0.92), 0);
  melt(egg(x, y - 0.06, z - 0.62, 0.92, 0.88, 0.5), 0.1, 0);
  if (z > 0.3) {
    const gap = smax(disc(x, y + 0.11, 0.69, 0.58), 0.555 * ax - 0.832 * (y + 0.76), 0.12);
    const edge = 1.12 - 0.3 * x * x - 0.34 * min(0, y) ** 2;
    if (z > 0.6) {
      melt(hypot(gap - 0.03, z - edge) - 0.07, 0.05, 0);
      carve(max(gap, 0.6 - z), 0.03, 0);
      add(smax(egg(x, y + 0.1, z - 0.74, 0.8, 0.76, 0.42), gap, 0.03), 1);
      roundEar(ax, y, z, 0.66, 0.74, 1.02, 0.27, 0, 4);
      // The hat has a small bear's face of its own.
      add(egg(x, y - 0.66, z - 1.08, 0.22, 0.14, 0.1), 5);
      add(min(limb(x, y, z, 0, 0.66, 1.18, 0, 0.6, 1.17, 0.035), limb(ax, y, z, 0, 0.67, 1.18, 0.07, 0.73, 1.15, 0.035)), 6);
      add(egg(ax - 0.33, y - 0.64, z - 1.05, 0.08, 0.075, 0.05), 6);
      // The one inside: almond eyes, a broad puffy muzzle and a small smile.
      add(egg(ax - 0.31, y - 0.12, z - 1.08, 0.125, 0.085, 0.07), 2);
      melt(limb(x, y, z, 0, 0.12, 1.1, 0, -0.12, 1.19, 0.09, 0.12), 0.1, 1);
      melt(egg(ax - 0.14, y + 0.3, z - 1.1, 0.21, 0.16, 0.14), 0.05, 1);
      add(egg(x, y + 0.13, z - 1.28, 0.11, 0.075, 0.06), 3);
      carve(max(abs(hypot(ax - 0.13, y + 0.32) - 0.13) - 0.02, y + 0.36, 1.0 - z), 0.02, 1);
    }
    if (y < -0.5) add(min(limb(ax, y, z, 0.33, -0.76, 0.84, 0.34, -0.95, 0.42, 0.05, 0.06), limb(x, y, z, 0, -0.84, 0.78, 0, -0.96, 0.42, 0.055, 0.07)), 6);
  }
  return dist();
}, { defaults: { eye: '#1d1718', nose: '#1d1718' } });

// A bear in a space helmet: one big domed visor, ears on the back corners, a badge between them
// and a little table hung under the glass.
model('spacejams', 'SodieCaps', 'Spacejams', 'body visor ear knob trim', { ear: 'body', knob: 'trim' }, (x, y, z) => {
  const ax = abs(x), v = y + 0.1;
  begin();
  add(cap(x, y, z, 0.86, 0.34, 0, 0.98), 0);
  melt(egg(x, y, z - 0.6, 0.94, 0.94, 0.54), 0.1, 0);
  if (dist() > 0.8) return dist() - 0.6;
  const glass = disc(x, v, 0.8, 0.64) * 0.6 + rect(x, v, 0.8, 0.64, 0.5) * 0.4;
  carve(max(glass - 0.05, 0.9 - z), 0.05, 0);
  add(smax(glass, ball(x, v, z + 0.42, 1.74), 0.18), 1);
  roundEar(ax, y, z, 0.72, 0.78, 1.12, 0.25, 0, 2);
  // The badge with its three-armed star, a stud either side.
  add(egg(x, y - 0.68, z - 1.06, 0.2, 0.17, 0.15), 3);
  add(min(limb(ax, y, z, 0, 0.68, 1.21, 0.1, 0.77, 1.16, 0.035), limb(ax, y, z, 0, 0.68, 1.21, 0, 0.57, 1.16, 0.035)), 4);
  add(egg(ax - 0.35, y - 0.7, z - 1.04, 0.1, 0.08, 0.09), 4);
  add(box(x, y + 0.86, z - 0.8, 0.42, 0.09, 0.075, 0.03), 4);
  add(limb(ax, y, z, 0.35, -0.92, 0.8, 0.41, -1.0, 0.4, 0.08, 0.07), 4);
  add(egg(x, y + 0.94, z - 0.54, 0.16, 0.08, 0.11), 3);
  return dist();
}, { defaults: { visor: '#1c1c24' } });

// Namong's hooded animals: the suit is the whole cap. Its rolled hood frames a face that
// nearly fills the top and leans towards the typist; mitts sit on the front corners.
// The face lies on a tilted plane: features are placed by (x, v) and the height t.
const suit = (x, y, z, a, b, cy) => {
  const v = y - cy, t = z - 0.16 * v;
  add(cap(x, y, z, 0.84, 0.36, 0, 0.88), 0);
  melt(egg(x, v - 0.02, t - 0.58, 0.97, 0.95, 0.6), 0.14, 0);
  carve(egg(x, v, t - 1.3, a + 0.06, b + 0.06, 0.46), 0.04, 0);
  melt(hypot(disc(x, v, a + 0.05, b + 0.05), t - 1.03) - 0.055, 0.1, 0);
  add(egg(x, v, t - 0.78, a + 0.02, b + 0.02, 0.43), 1);
};
/** A tall ear with a rounded tip, w wide at the foot and h high, facing the typist. A core repeats the rim's colour. */
const leafEar = (ax, y, z, ex, ey, ez, w, h, lean, m, inner, rim, core) => {
  const v = (y - ey) * 0.5 + (z - ez) * 0.866, d = (z - ez) * 0.5 - (y - ey) * 0.866, u = ax - ex - lean * v;
  const c = clamp(v / h), e = hypot(u, v - h * c) - w + (w - 0.05) * c * (0.75 + 0.25 * c);
  melt(smax(e * 0.85, abs(d + 0.03) - 0.1, 0.09), 0.06, m);
  const front = max(-d - 0.02, d - 0.12);
  paint(max(e + rim, front, -v), inner);
  if (core) paint(max(e + rim + 0.1, front, 0.06 - v), m);
};
const mitt = (ax, y, z, px, py, pz, r, m, bean) => {
  const u = (y - py) * 0.8 + (z - pz) * 0.6, n = (z - pz) * 0.8 - (y - py) * 0.6, p = ax - px;
  melt(egg(p, u, n, r, r * 1.08, r * 0.72), 0.04, m);
  if (n > 0) {
    add(egg(p, u + r * 0.32, n - r * 0.56, r * 0.5, r * 0.36, r * 0.28), bean);
    add(egg(abs(p) - r * 0.25, u - r * 0.48, n - r * 0.52, r * 0.2, r * 0.27, r * 0.24), bean);
    add(egg(abs(p) - r * 0.67, u - r * 0.1, n - r * 0.42, r * 0.18, r * 0.25, r * 0.24), bean);
  }
};

model('lessy', 'Namong', 'Lessy', 'body face ear eye nose cheek paw bean belly', { ear: 'face', cheek: 'face', paw: 'body', belly: 'cheek', bean: 'cheek', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), v = y - 0.02, t = z - 0.16 * v;
  begin();
  suit(x, y, z, 0.72, 0.66, 0);
  if (dist() > 0.95) return dist() - 0.75;
  // Tufts of fur down both sides of the hood.
  if (ax > 0.6) melt(limb(ax, every(y + 0.1, 3, 0.26), z, 0.84, 0.06, 0.8, 1.02, -0.06, 0.66, 0.11, 0.03), 0.05, 0);
  // Big ears in their own colour, with a pale band inside the rim.
  if (y > 0.2) leafEar(ax, y, z, 0.64, 0.69, 0.98, 0.35, 0.47, 0.2, 2, 5, 0.075, true);
  // Panda-red cheeks, brow dots, a short muzzle.
  add(egg(ax - 0.55, v + 0.14, t - 0.99, 0.15, 0.3, 0.11), 5);
  paint(max(disc(ax - 0.22, v - 0.28, 0.13, 0.09), 1 - z), 5);
  add(egg(ax - 0.31, v - 0.02, t - 1.15, 0.1, 0.105, 0.06), 3);
  melt(egg(x, v + 0.22, t - 1.12, 0.22, 0.16, 0.13), 0.03, 5);
  add(egg(x, v + 0.12, t - 1.25, 0.095, 0.075, 0.055), 4);
  if (y < -0.3) {
    mitt(ax, y, z, 0.78, -0.82, 0.64, 0.29, 6, 7);
    add(egg(x, y + 0.82, z - 0.5, 0.46, 0.24, 0.38), 8);
  }
  return dist();
}, { defaults: { eye: '#1d1718' } });

model('dalbok', 'Namong', 'Dalbok', 'body face ear eye nose paw bean moon', { ear: 'face', bean: 'face', paw: 'body', moon: 'face', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), v = y - 0.04, t = z - 0.16 * v;
  begin();
  suit(x, y, z, 0.72, 0.62, 0.04);
  if (dist() > 0.95) return dist() - 0.75;
  roundEar(ax, y, z, 0.7, 0.78, 1.18, 0.29, 0, 2);
  add(egg(ax - 0.38, v - 0.02, t - 1.12, 0.1, 0.105, 0.06), 3);
  melt(egg(ax - 0.2, v - 0.24, t - 1.13, 0.09, 0.06, 0.05), 0.02, 1);
  melt(egg(x, v + 0.22, t - 1.12, 0.25, 0.19, 0.13), 0.03, 1);
  add(egg(x, v + 0.1, t - 1.25, 0.11, 0.085, 0.06), 4);
  // The moon on its chest: a crescent hung under the hood.
  add(hypot(hypot(x, z - 1.08) - 0.54, y + 0.86) - 0.15 + 0.5 * max(0, z - 0.6), 7);
  mitt(ax, y, z, 0.78, -0.82, 0.64, 0.29, 5, 6);
  return dist();
}, { defaults: { eye: '#1d1718' } });

model('fenny', 'Namong', 'Fenny', 'body face ear eye nose mask toe belly skull', { ear: 'face', toe: 'face', belly: 'mask', mask: 'face', skull: 'face', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), v = y - 0.02, t = z - 0.16 * v;
  begin();
  suit(x, y, z, 0.68, 0.64, 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (ax > 0.6) melt(limb(ax, every(y + 0.1, 3, 0.26), z, 0.84, 0.06, 0.8, 1.02, -0.06, 0.66, 0.11, 0.03), 0.05, 0);
  // A blaze from the brow down to the nose, smiling eyes.
  if (z > 0.8) {
    paint(max(min(disc(x, v - 0.38, 0.42, 0.28), max(ax - 0.1, abs(v - 0.05) - 0.2)), disc(x, v, 0.61, 0.57)), 5);
    add(max(hypot(hypot(ax - 0.31, v + 0.06) - 0.12, t - 1.15) - 0.047, -v - 0.08), 3);
    melt(egg(x, v + 0.25, t - 1.12, 0.2, 0.15, 0.12), 0.03, 1);
    add(egg(x, v + 0.13, t - 1.24, 0.085, 0.07, 0.05), 4);
  }
  if (y > 0.2) {
    // Tall ears with a white tuft low in each, a little fox skull tied to the brow between them.
    leafEar(ax, y, z, 0.62, 0.65, 0.93, 0.33, 0.56, 0.18, 0, 2, 0.08, false);
    add(tube(ax, y, z, [0.46, 0.66, 1.16, 0.08, 0.54, 0.72, 1.28, 0.07, 0.56, 0.8, 1.42, 0.03]), 6);
    add(egg(x, y - 0.8, z - 1.24, 0.15, 0.13, 0.12), 8);
    add(egg(x, y - 0.68, z - 1.26, 0.08, 0.1, 0.07), 8);
    add(limb(ax, y, z, 0.09, 0.86, 1.3, 0.15, 0.92, 1.42, 0.05, 0.02), 8);
    paint(ball(ax - 0.07, y - 0.77, z - 1.36, 0.045), 3);
  } else if (y < -0.3) {
    melt(egg(ax - 0.76, y + 0.78, z - 0.62, 0.27, 0.27, 0.22), 0.04, 0);
    add(ball(every(ax - 0.76, 3, 0.16), y + 0.96 - 0.8 * (ax - 0.76) ** 2, z - 0.78, 0.09), 6);
    add(egg(x, y + 0.82, z - 0.5, 0.44, 0.24, 0.38), 7);
  }
  return dist();
}, { defaults: { eye: '#1d1718' } });

// A chick in its egg: the shell is the cap, square at the desk and arched over the back,
// broken open in a zigzag across the front.
model('banbani', 'Sandun', 'Banbani', 'body face eye beak cheek foot', { cheek: 'beak', foot: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.9, 0.34, 0, 0.9), hypot(x, max(0, y + 0.1)) - 1.3 + 0.36 * z, 0.12), 0);
  // The rim behind the head, chipped along its edge.
  const lip = 0.03 * sin(atan2(y, x) * 11);
  if (y > -0.4) melt(smax(hypot(disc(x, y, 0.88, 0.88), (z - 0.92) * 0.6) - 0.08, z - 1.12 - lip, 0.03), 0.06, 0);
  add(egg(x, y, z - 0.7, 0.83, 0.84, 0.6), 1);
  const crack = y + 0.52 - 0.16 * x * x + 0.1 * abs(((x * 2.8 + 40.5) % 1) * 2 - 1);
  add(smax(egg(x, y + 0.08, z - 0.58, 0.97, 0.93, 0.7), crack, 0.04), 0);
  // A tuft on the crown and two stubby wings over the rim.
  add(limb(ax, y, z, 0.03, 0.62, 1.12, 0.1, 0.82, 1.36, 0.11, 0.07), 1);
  add(limb(ax, y, z, 0.8, -0.14, 0.96, 0.98, 0.0, 1.06, 0.11, 0.11), 1);
  add(egg(ax - 0.34, y - 0.12, z - 1.23, 0.085, 0.12, 0.06), 2);
  add(egg(x, y - 0.02, z - 1.31, 0.1, 0.07, 0.06), 3);
  paint(max(coil(ax - 0.52, y + 0.12, 0, 0.18, 1.6, 0.045), 1 - z), 4);
  // Three-toed feet, one on each front corner.
  add(min(
    limb(ax, y, z, 0.66, -0.88, 0.62, 0.45, -0.82, 0.82, 0.095, 0.075), limb(ax, y, z, 0.66, -0.88, 0.62, 0.68, -0.76, 0.92, 0.095, 0.075),
    limb(ax, y, z, 0.66, -0.88, 0.62, 0.9, -0.76, 0.78, 0.095, 0.075), limb(ax, y, z, 0.66, -0.88, 0.62, 0.76, -0.97, 0.36, 0.095, 0.085),
  ), 5);
  return dist();
}, { defaults: { eye: '#1d1718', beak: '#e8762c' } });

// A sheep as one soft pillow: a heavy mop of curls over the back half, the face low in front.
model('wooly', 'DELLA KEY', '1. Wooly', 'body face eye nose cheek horn ear bow hoof', { ear: 'face', bow: 'cheek', hoof: 'face', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.9, 0.42, 0, 0.94), 0);
  melt(egg(x, y, z - 0.5, 1.02, 1.0, 0.56), 0.1, 0);
  if (z > 0.12) swell(0.05 * noise(x * 2.4, y * 2.4, z * 2.4, 2) - 0.02);
  add(egg(x, y + 0.1, z - 0.72, 0.84, 0.6, 0.48), 1);
  if (z > 0.6) {
    // The mop, and three rows of ring curls on it.
    melt(egg(x, y - 0.6, z - 0.74, 0.9, 0.42, 0.54), 0.03, 0);
    const sink = z + 0.3 * x * x;
    melt(ring(every(x, 4, 0.41), y - 0.35, sink - 1.21, 0.105, 0.125), 0.03, 0);
    melt(ring(every(x, 3, 0.44), y - 0.61, sink - 1.27, 0.11, 0.125), 0.03, 0);
    melt(ring(every(x, 4, 0.38), y - 0.84, sink - 1.12, 0.1, 0.12), 0.03, 0);
  }
  // Ribbed horns on the back corners, ears at the temples.
  add(limb(ax, y, z, 0.68, 0.68, 1.06, 0.76, 0.8, 1.42, 0.17, 0.05) - 0.014 * sin(z * 42), 5);
  add(limb(ax, y, z, 0.84, 0.08, 0.98, 1.02, -0.04, 0.88, 0.09, 0.12), 6);
  add(egg(ax - 0.31, y + 0.07, z - 1.16, 0.09, 0.105, 0.055), 2);
  add(egg(x, y + 0.22, z - 1.2, 0.1, 0.07, 0.055), 3);
  paint(max(disc(ax - 0.58, y + 0.28, 0.15, 0.14), 0.8 - z), 4);
  // Bow tie, a small bone under it, and the front hooves either side.
  const u = (y + 0.86) * 0.6 + (z - 0.72) * 0.8, n = (z - 0.72) * 0.6 - (y + 0.86) * 0.8;
  add(slab(bowTie(x, u, 0.21), n, -0.12, 0.1, 0.05), 7);
  add(min(limb(ax, y, z, 0, -0.96, 0.5, 0.2, -0.95, 0.44, 0.05), ball(ax - 0.24, y + 0.95, z - 0.41, 0.075)), 5);
  add(limb(ax, y, z, 0.46, -0.84, 0.72, 0.6, -0.92, 0.58, 0.07, 0.12), 8);
  return dist();
}, { name: 'Wooly', defaults: { eye: '#1d1718', nose: '#1d1718' } });

// A cat folded into a loaf: small round ears, the face high on the top, arms and feet
// tucked under the front edge.
model('moomani', 'Sandun', 'Moomani', 'body patch ear eye stripe', { ear: 'patch', stripe: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.26, 0, 1.02), 0);
  melt(egg(x, y, z - 0.5, 0.95, 0.95, 0.56), 0.1, 0);
  leafEar(ax, y, z, 0.62, 0.72, 1.0, 0.23, 0.31, 0.1, 1, 2, 0.08, false);
  if (z > 0.5) {
    paint(max(0.06 - y + 0.12 * cos(x * 5.5), 0.5 - z), 1);
    paint(max(min(rect(x, y - 0.64, 0.05, 0.2, 0.04), rect(ax - 0.2, y - 0.66, 0.05, 0.15, 0.04)), 0.8 - z), 4);
    // Dots for eyes, a little tent of a mouth and two fat whiskers a side.
    paint(max(disc(ax - 0.31, y - 0.22, 0.065, 0.08), 0.8 - z), 3);
    paint(max(line(ax, y, 0, 0.15, 0.16, 0.02, 0.042), 0.8 - z), 3);
    paint(max(min(line(ax, y, 0.56, 0.24, 0.8, 0.29, 0.042), line(ax, y, 0.56, 0.08, 0.8, 0.04, 0.042)), 0.6 - z), 3);
  }
  melt(egg(ax - 0.34, y + 0.84, z - 0.52, 0.32, 0.24, 0.24), 0.04, 0);
  melt(egg(ax - 0.76, y + 0.86, z - 0.2, 0.3, 0.26, 0.22), 0.04, 0);
  return dist();
}, { defaults: { eye: '#2a1d1c' } });

// --- Bro Caps ----------------------------------------------------------------------------

// A squat skull that is the whole cap: a wide bald dome, two huge sockets looking up at the
// typist, a pinched face and a row of long teeth down the front.
model('numbskull', 'Nightcaps', 'Numbskull', 'body eye tooth', { tooth: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.88, 0.34, 0, 0.44), 0);
  melt(egg(x, y - 0.18, z - 0.58, 0.98, 0.84, 0.66), 0.1, 0);
  melt(box(x, y + 0.62, z - 0.42, 0.7, 0.36, 0.42, 0.24), 0.2, 0);
  carve(egg(ax - 1.08, y + 0.62, z - 0.62, 0.3, 0.3, 0.3), 0.16, 0);
  // Sockets, seen square on along their own axis.
  const p = ax - 0.43, q = (y + 0.2) * 0.866 + (z - 1.06) * 0.5, n = (z - 1.06) * 0.866 - (y + 0.2) * 0.5;
  melt(ring(p, q, n + 0.03, 0.36, 0.08), 0.14, 0);
  carve(max(hypot(p, q) - 0.33, -0.16 - n), 0.03, 1);
  if (y < -0.4) {
    const s = z - 0.86 - 0.5 * (y + 0.72);
    carve(max(poly(ax, s, [0.015, 0.1, 0.15, -0.1, 0.09, -0.14, 0.015, -0.08]), y + 0.5), 0.02, 1);
    add(box(every(x, 6, 0.235), y + 0.96, z - 0.32, 0.1, 0.1, 0.25, 0.08), 2);
  }
  return dist();
}, { defaults: { eye: '#1a181c' } });

// --- Pilgrim: a serene mask in a hood, three small horns along the brow ------------------------

/** A calm, smooth mask of a face, k times life size, centred on (0, cy) of a surface at zt. grin lifts the corners of the mouth. */
const mask = (x, y, z, k, cy, zt, skin, eye, lip, grin = 0) => {
  const u = x / k, au = abs(u), v = (y - cy) / k, h = (z - zt) / k, w = 1 + 0.35 * max(0, -v);
  melt(egg(u * w, v, h + 0.12, 0.6, 0.72, 0.34) * k, 0.08 * k, skin);
  carve(egg(au - 0.26, v - 0.13, h - 0.36, 0.2, 0.13, 0.2) * k, 0.12 * k, skin);
  melt(limb(u, v, h, 0, 0.24, 0.17, 0, -0.12, 0.27, 0.045, 0.075) * k, 0.08 * k, skin);
  melt(egg(au - 0.075, v + 0.13, h - 0.22, 0.055, 0.05, 0.05) * k, 0.03 * k, skin);
  add(egg(au - 0.26, v - 0.12, h - 0.14, 0.15, 0.08, 0.065) * k, eye);
  const c = -0.36 + grin * au;
  melt(max(egg(u, v - c - 0.03, h - 0.2, 0.18 + 0.4 * grin, 0.045, 0.05), c - v - 0.01) * k, 0.02 * k, lip);
  melt(egg(u, v - c + 0.05, h - 0.18, 0.13 + 0.3 * grin, 0.05, 0.06) * k, 0.02 * k, lip);
};

model('pilgrim', 'SodieCaps', 'Pilgrim', 'body face eye lip bobble', { face: 'body', lip: 'face', bobble: 'body' }, (x, y, z) => {
  const t = z - 0.14 * y;
  begin();
  add(cap(x, y, z, 0.72, 0.16, 0, 0.98), 0);
  if (z > 0.15) {
    // The hood swells round the face and dips to a point over the brow.
    melt(egg(x, y, t - 0.62, 0.78, 0.9, 0.52), 0.14, 0);
    const v = y + 0.06, oval = max(disc(x * (1 + 0.3 * max(0, -v)), v, 0.62, 0.76), v - 0.62 - 0.5 * abs(x));
    melt(hypot(oval, t - 1.02) - 0.07, 0.08, 0);
    carve(max(oval + 0.02, 0.9 - t), 0.03, 0);
    mask(x, y, t, 1.08, -0.06, 0.94, 1, 2, 3);
    add(limb(every(x, 3, 0.48), y, z, 0, 0.78 - 0.12 * abs(x), 1.02, 0, 0.88 - 0.1 * abs(x), 1.24, 0.14, 0.04), 4);
  }
  return dist();
}, { defaults: { eye: '#1f1a1c' } });

// --- Dental Plan ------------------------------------------------------------------------------

// A grin from one side of the cap to the other: a straight upper lip across the middle, a deep curve below that ends just over
// the front edge, thick gums and two rows of fat square teeth, largest in the middle. Round eyes sit in craters behind it, a big
// one in the middle and one on each back corner, and a fourth looks out of the front under the mouth. v runs up the face, b out of the skin.
const PLAN_TEETH = [[0.09, 0.165, [-0.93, -0.8, -0.66, -0.46, -0.15, 0.2, 0.52, 0.74, 0.86, 0.95]], [-0.225, 0.15, [-0.86, -0.7, -0.5, -0.18, 0.2, 0.58, 0.78, 0.88]]];
const PLAN_EYES = [[0, 0.5, 1.13, 0.3, 0.155], [-0.74, 0.44, 0.98, 0.23, 0.13], [0.74, 0.44, 0.98, 0.23, 0.13], [0, -0.94, 0.4, 0.21, 0.12]];
model('dentalplan', 'Nightcaps', 'Dental Plan', 'body tooth eye gum', { tooth: 'body', eye: 'body', gum: 'body' }, (x, y, z) => {
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 0.98, 0.2), 0);
  const b = dist();
  if (b > 0.4) return b - 0.2;
  if (z > 0.1) melt(egg(x, y - 0.03, z - 0.68 - 0.18 * y, 0.88, 0.88, 0.42), 0.16, 0);
  if (z > 0.15 && dist() < 0.25) {
    const h = dist(), v = y * 0.8 + (z - 0.6) * 0.6;
    for (const [a, c, e, r, q] of PLAN_EYES) {
      const l = hypot(x - a, y - c, z - e);
      if (l > r + 0.2) continue;
      melt(hypot(l - r - 0.03, h) - 0.045, 0.12, 0);
      carve(egg(l, 0, h - 0.06, r, r, 0.22), 0.1, 0);
      add(egg(l, 0, h + 0.12, q, q, 0.14), 2);
    }
    const m = smax(v - 0.33 + 0.05 * x * x, disc(x, v - 0.33, 1.02, 0.97), 0.12);
    if (m < 0.25) {
      melt(hypot(m - 0.03, h - 0.01) - 0.07, 0.08, 0);
      carve(max(m, -h - 0.12), 0.04, 3);
      // The gums swell towards the roots.
      add(smax(max(m + 0.01, 0.2 - abs(v + 0.07)), h - 0.025, 0.1), 3);
      for (const [c, q, at] of PLAN_TEETH) for (let i = 0; i < at.length - 1; i++) {
        const w = (at[i + 1] - at[i]) / 2, u = x - at[i] - w;
        if (abs(u) < w + 0.1) add(box(u, v - c - 0.012 * sin(i * 5 + c), h + 0.01 * sin(i * 7), w - 0.004, q - 0.05 * x * x, 0.1, min(w, 0.095)), 1);
      }
    }
  }
  return dist();
}, { step: 0.7 });

// --- Lion Keyng ---------------------------------------------------------------------------------

// Locks of the mane as x, v, n, radius on the leaning face: from the brow up and back, down past the cheeks,
// and the beard, which hangs to a point near the front edge.
const LION_LOCKS = [
  [0.07, 0.6, 0.56, 0.09, 0.13, 0.82, 0.55, 0.13, 0.19, 0.98, 0.36, 0.13, 0.22, 1.0, 0.02, 0.07],
  [0.3, 0.56, 0.55, 0.09, 0.4, 0.78, 0.5, 0.13, 0.48, 0.94, 0.3, 0.13, 0.5, 0.96, -0.04, 0.07],
  [0.5, 0.48, 0.5, 0.09, 0.63, 0.66, 0.4, 0.13, 0.72, 0.8, 0.18, 0.12, 0.75, 0.82, -0.12, 0.06],
  [0.64, 0.3, 0.4, 0.09, 0.8, 0.38, 0.26, 0.13, 0.89, 0.34, 0.04, 0.12, 0.92, 0.16, -0.16, 0.06],
  [0.64, 0.14, 0.4, 0.1, 0.8, 0.04, 0.26, 0.15, 0.9, -0.18, 0.08, 0.12, 0.92, -0.42, -0.06, 0.05],
  [0.6, -0.06, 0.4, 0.1, 0.74, -0.26, 0.28, 0.15, 0.8, -0.46, 0.12, 0.12, 0.76, -0.68, 0.02, 0.05],
  [0.5, -0.24, 0.4, 0.1, 0.58, -0.46, 0.31, 0.14, 0.57, -0.7, 0.19, 0.11, 0.47, -0.92, 0.12, 0.04],
  [0.3, -0.6, 0.42, 0.08, 0.34, -0.8, 0.31, 0.12, 0.27, -0.98, 0.18, 0.08, 0.17, -1.08, 0.12, 0.04],
  [0.09, -0.68, 0.5, 0.09, 0.13, -0.92, 0.34, 0.12, 0.04, -1.14, 0.12, 0.045],
];

// A lion's head that covers a plain keycap foot from the back edge to the front: a broad barrel of a muzzle leans out
// over an open mouth, small ears sit in the mane at the sides, the beard comes down to a point.
model('lionkeyng', 'Hunger Work Studio', 'Lion Keyng V3', 'body mane eye nose base muzzle', { mane: 'body', nose: 'body', base: 'mane', muzzle: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * LC + Z * LS, n = Z * LC - y * LS;
  begin();
  // The mane narrows to the beard, so that the corners of the foot show in front.
  const w = 1 + 0.9 * max(0, -v - 0.2);
  add(egg(x * w, y - 0.04, z - 0.46, 0.95, 0.97, 0.66), 1);
  if (dist() > 0.6) { swell(0.4); add(cap(x, y, z, 0.74, 0.1, 0, 0.6), 4); return dist(); }
  melt(box(x, v - 0.4, n - 0.02, 0.85, 0.6, 0.53, 0.42), 0.12, 1);
  if (dist() < 0.4) {
    let d = 1e9;
    for (const t of LION_LOCKS) d = min(d, tube(ax, v, n, t));
    melt(d, 0.05 + 0.05 * smooth(0.5, 0.9, v), 1);
    // Fine hair along the locks, and long ropes of it down the back.
    if (dist() < 0.1) {
      const q = v - 0.1, r = hypot(x, q), a = atan2(q, ax), back = smooth(0.45, 0.8, y);
      swell(smooth(0.55, 0.75, r) * (0.016 * sin(a * 24 + 6 * sin(r * 5)) * (1 - back) + 0.045 * back * sin(x * 21 + 2.2 * sin(z * 5 + 1))));
    }
  }
  if (n > 0.1 && v > -1) {
    // Small round ears, turned outwards, half buried in the hair at the upper corners.
    melt(egg((ax - 0.86) * 0.8 + (v - 0.6) * 0.6, (v - 0.6) * 0.8 - (ax - 0.86) * 0.6, n - 0.26, 0.1, 0.15, 0.13), 0.03, 1);
    carve(egg((ax - 0.9) * 0.8 + (v - 0.6) * 0.6, (v - 0.6) * 0.8 - (ax - 0.9) * 0.6, n - 0.38, 0.05, 0.09, 0.08), 0.03, 1);
    // Face: heavy brows that run down to a knot over the nose, narrow eyes under them, full cheeks.
    melt(egg(x, v - 0.16, n - 0.26, 0.62, 0.5, 0.36), 0.05, 0);
    melt(tube(ax, v, n, [0.07, 0.34, 0.6, 0.09, 0.26, 0.38, 0.6, 0.1, 0.52, 0.47, 0.44, 0.07]), 0.06, 0);
    carve(egg(ax - 0.36, v - 0.24 - 0.25 * (ax - 0.36), n - 0.64, 0.18, 0.085, 0.12), 0.05, 0);
    add(egg(ax - 0.36, v - 0.23 - 0.25 * (ax - 0.36), n - 0.52, 0.12, 0.068, 0.07), 2);
    melt(egg(ax - 0.44, v - 0.02, n - 0.44, 0.17, 0.15, 0.13), 0.08, 0);
    melt(limb(x * 0.8, v, n, 0, 0.42, 0.54, 0, 0.0, 0.76, 0.14, 0.18), 0.08, 0);
    // The muzzle: one broad blunt barrel, its halves only parted by a groove, with a wide flat nose on its front edge.
    melt(box(x, v + 0.2, n - 0.62, 0.48, 0.27, 0.37, 0.23), 0.08, 5);
    // Under it the open mouth, small teeth, a full lower lip and the chin.
    melt(egg(x, v + 0.58, n - 0.36, 0.44, 0.24, 0.3), 0.06, 0);
    carve(egg(x, v + 0.51 - 0.25 * x * x, n - 0.76, 0.37, 0.085, 0.26), 0.03, 0);
    add(limb(every(x, 6, 0.09), v, n, 0, -0.58, 0.54, 0, -0.5, 0.6, 0.045, 0.035), 0);
    melt(tube(ax, v, n, [0, -0.66, 0.64, 0.09, 0.2, -0.63, 0.6, 0.085, 0.4, -0.49, 0.48, 0.06]), 0.03, 0);
    melt(smax(poly(ax, v, [0, -0.06, 0.13, -0.06, 0.22, -0.15, 0.2, -0.22, 0.09, -0.27, 0, -0.32]) - 0.02, abs(n - 0.94) - 0.11, 0.07), 0.02, 3);
    carve(egg(ax - 0.13 - 0.4 * (v + 0.2), v + 0.2, n - 1.04, 0.045, 0.055, 0.08), 0.02, 3);
    carve(max(ax - 0.018, abs(v + 0.36) - 0.1, 0.7 - n), 0.03, 5);
  }
  add(cap(x, y, z, 0.74, 0.1, 0, 0.6), 4);
  return max(dist(), -z);
}, { step: 0.7 });

// --- Jelly Key ----------------------------------------------------------------------------------------

// Clear resin with koi swimming in curves just under the surface, trailing long fins.
const pond = (soft, top, big) => (x, y, z) => {
  begin();
  add(cap(x, y, z, top, soft, 0), 0);
  if (big) melt(egg(x, y, z - 0.56, 0.92, 0.92, 0.68), 0.2, 0);
  paint(z - 0.24 - 0.2 * noise(x * 4 + 9, y * 4, z * 4, 3), 3);
  paint(noise(x * 5, y * 5 + 7, z * 5, 8) * 0.5 - 0.12 + (z > 0.7 ? 1 : 0), 4);
  if (z > 0.55) {
    // One great koi round the dome, or a pair chasing each other's tails.
    const s = big || x - 0.5 * y > 0 ? 1 : -1, px = big ? -0.5 * x - 0.86 * y : s * x + 0.06, py = big ? 0.86 * x - 0.5 * y : s * y - 0.02, R = big ? 0.44 : 0.42, k = big ? 1.6 : 1.15;
    const u = (hypot(px, py) - R) / k, v = (R * atan2(py, px)) / k - (big ? 0.2 : 0.02);
    // The tail streams out behind in strands.
    const veil = max(abs(u) - 0.05 - 0.24 * (-0.1 - v), v + 0.1, -0.72 - v, -0.45 - sin(u * 46 + 5 * sin(v * 9)));
    paint(min(koi(u, v), veil), 1);
    paint(min(disc(u, v - 0.2, 0.06, 0.07), disc(u, v + 0.06, 0.075, 0.09)), 2);
  }
  return dist();
};
model('edenflow', 'Jelly Key', 'Zen Pond – Eden Flow artisan keycaps (2025/3/23)', 'body fish spot rock foam', { rock: 'body', foam: 'body' }, pond(0.3, 0.76, true), { name: 'Zen Pond: Eden Flow', defaults: { fish: '#efeae2', spot: '#d8402a' } });
model('serenewaters', 'Jelly Key', 'Zen Pond – Serene Waters artisan keycaps (2024/02/02)', 'body fish spot rock foam', { rock: 'body', foam: 'body' }, pond(0.03, 0.66, false), { name: 'Zen Pond: Serene Waters', defaults: { fish: '#d8402a', spot: '#efeae2' } });

// A pixel town pressed into every side of a rounded block: a round portal, a house, a pipe and
// brick steps. V runs over the top and on down the front.
model('pipeline', 'Jelly Key', '8-Bit Series: Pipeline Battle Artisan Keycaps (2023/10/01)', 'body land roof wall gear path tree', { land: 'tree', wall: 'roof', path: 'gear' }, (x, y, z) => {
  const V = y < 0 ? y - 0.9 * max(0, 0.96 - z) : y;
  begin();
  add(cap(x, y, z, 0.82, 0.24, 0, 1.02), 0);
  if (dist() > 0.24) return dist() - 0.14;
  const tile = (d, h, m) => { if (d < 0.02) { swell(h * smooth(0.02, -0.03, d)); paint(d, m); } };
  if (V > -0.24) {
    // The portal: a riveted ring with a green whirl inside.
    const px = floor(x * 14) / 14 - 0.32, pv = floor(V * 14) / 14 - 0.3, R = hypot(px, pv);
    if (R < 0.36) paint(-1, R < 0.3 && abs(sin(atan2(pv, px) * 1.5 + R * 14)) > 0.4 ? 0 : 6);
    tile(abs(R - 0.42) - 0.075, 0.07, 4);
    tile(rect(x + 0.02, V - 0.86, 0.5, 0.07), 0.06, 1);
    // The house, its windows and roof.
    tile(rect(x + 0.48, V - 0.16, 0.3, 0.34), 0.08, 3);
    tile(rect(every(x + 0.48, 2, 0.26), every(V - 0.14, 2, 0.28), 0.085, 0.09), -0.03, 5);
    tile(rect(x + 0.48, V - 0.56, 0.37, 0.09), 0.12, 2);
  } else {
    tile(rect(x, V + 0.36, 0.86, 0.08), 0.07, 1);
    // Brick steps, a column of coins and a pipe down the front.
    const steps = rect(x + 0.52, V + 0.98, 0.32, 0.48);
    tile(steps, 0.06, 2);
    paint(max(steps, 0.02 - abs(((V * 6 + 60) % 1) - 0.5) * 0.12), 3);
    tile(rect(x, every(V + 0.95, 3, 0.3), 0.09, 0.09), 0.07, 5);
    tile(rect(x - 0.5, V + 1.0, 0.2, 0.5), 0.08, 6);
    tile(rect(x - 0.5, V + 0.6, 0.28, 0.1), 0.14, 6);
  }
  return dist();
}, { name: '8-Bit: Pipeline Battle', step: 0.8 });

// --- Memento Mori: a faceted bird-like skull in a bed of bones ------------------------------------------

const MORI = [0, 0.86, 0.34, 0.88, 0.76, 0.62, 0.84, 0.2, 0.7, -0.12, 0.42, -0.4, 0.24, -0.96, 0, -1.0, -0.24, -0.96, -0.42, -0.4, -0.7, -0.12, -0.84, 0.2, -0.76, 0.62, -0.34, 0.88];
const PLATE = [0, 0.84, 0.26, 0.78, 0.24, 0.2, 0.17, -0.3, 0.1, -0.52, 0, -0.42];

model('mementomori', 'Nightcaps', 'Memento Mori', 'body eye bone', { bone: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.1, 0, 0.52), 2);
  // Stumps of bone, crowded round the skull.
  add(posts(x, y, z, 15, 0.87, 0.6, 0.165, 0.14), 2);
  add(posts(x, y, z, 9, 0.6, 0.72, 0.17, 0.08), 2);
  if (z > 0.4) {
    // A broad faceted brow, cheeks falling away either side, a long narrow snout.
    const fall = 0.4 * max(0, -y - 0.05), roof = max(z - 1.3 + fall, z - 1.5 + 0.6 * ax + fall, z - 1.2 - 0.5 * (0.95 - y));
    add(smax(poly(x, y, MORI), max(roof * 0.82, 0.62 - z), 0.03), 0);
    carve(egg(ax - 0.5, y - 0.1, z - 1.2, 0.225, 0.36, 0.26), 0.03, 1);
    // The ridged beak plate laid over the middle, ending in two points above the snout.
    const lid = z - 1.44 + 0.34 * ax + 0.42 * max(0, -y + 0.1) + 0.3 * max(0, y - 0.55);
    add(max(smax(poly(ax, y, PLATE), lid * 0.85, 0.02), 0.8 - z), 0);
    carve(max(line(x, y, 0, 0.6, 0, -0.4, 0.012), lid * 0.85 - 0.02, -0.04 - lid), 0.02, 0);
    carve(egg(ax - 0.1, y + 0.72, z - 1.02, 0.045, 0.16, 0.12), 0.03, 0);
  }
  return dist();
}, { step: 0.75 });

// --- Vandal: a carved idol with coin eyes and heavy lips ----------------------------------------------------

// A soft carved pillow with coin eyes and heavy lips in a round hollow.
model('vandal', 'KBK-KWK', 'Vandal', 'body eye lip', { lip: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.32, 0), 0);
  melt(egg(x, y, z - 0.5, 0.92, 0.92, 0.6), 0.1, 0);
  // Fine carved grain, running down the top and fanning out over the front.
  const g = y < -0.7 ? atan2(x, 1.25 - z) * 26 : x * 40;
  swell(0.0045 * sin(g + 4 * noise(x * 2, y * 2, z * 2, 4)));
  if (z > 0.6) {
    const eye = hypot(ax - 0.31, y - 0.34);
    melt(hypot(eye - 0.22, z - 1.05) - 0.035, 0.07, 0);
    carve(max(eye - 0.2, 0.96 - z), 0.02, 0);
    add(max(eye - 0.185, z - 1.02), 1);
    melt(limb(x, y, z, 0, 0.32, 1.08, 0, 0.06, 1.13, 0.045, 0.08), 0.07, 0);
    // Full lips standing in a round hollow.
    const w = y + 0.28;
    carve(egg(x, w, z - 1.16, 0.33, 0.33, 0.24), 0.05, 0);
    add(egg(x, w - 0.1, z - 1.0, 0.26, 0.125, 0.16), 2);
    melt(egg(x, w + 0.11, z - 1.0, 0.24, 0.125, 0.17), 0.02, 2);
    carve(max(disc(x, w + 0.01, 0.23, 0.022), 1.0 - z), 0.02, 2);
  }
  return dist();
}, { step: 0.75 });

// --- Matae: Keysune --------------------------------------------------------------------------------------------

// A curled-up fox: one great domed head with fur combed back from a tiny face, a paw lifted at
// the left front corner and a fat two-coloured tail wrapped along the front.
model('keysune', 'Matae Keycaps', 'Keysune', 'body ear eye nose paw bean tail tip', { paw: 'body', tail: 'body', tip: 'ear', bean: 'ear', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.9, 0.2, 0, 0.5), 0);
  const fur = 0.008 * strands(x, y, -1.1, 26);
  melt(egg(x, y - 0.14, z - 0.5, 0.99, 0.88, 0.7) - fur, 0.08, 0);
  if (dist() > 0.8) return dist() - 0.6;
  leafEar(ax, y, z, 0.7, 0.62, 0.92, 0.21, 0.38, 0.25, 1, 1, 0.07, false);
  carve(egg(ax - 0.76, y - 0.6, z - 1.12, 0.07, 0.08, 0.1), 0.03, 1);
  add(egg(ax - 0.34, y + 0.1, z - 1.12, 0.085, 0.06, 0.06), 2);
  melt(egg(x, y + 0.24, z - 1.08, 0.15, 0.11, 0.1), 0.06, 0);
  add(egg(x, y + 0.26, z - 1.17, 0.06, 0.045, 0.04), 3);
  mitt(-x, y, z, 0.7, -0.5, 0.84, 0.31, 4, 5);
  // The tail lies from under the paw to the right front corner; its tip matches the ears.
  const tail = tube(x, y, z, [-0.42, -0.72, 0.52, 0.2, 0.0, -0.68, 0.6, 0.34, 0.5, -0.6, 0.6, 0.36, 0.88, -0.24, 0.52, 0.18]) - 0.006 * sin(z * 34 + x * 9);
  add(tail, x + 0.1 * sin((y - z) * 9) < 0.34 ? 6 : 7);
  return dist();
}, { step: 0.75, defaults: { eye: '#1d1718', nose: '#1d1718' } });

// --- PrimeCaps x Eat The Food: Al Bumen ------------------------------------------------------------------------------
// An Eggface cast inside a thick block of clear resin.

// An Eggface cast inside a thick block of clear resin: the face fills the block, squared off at
// its edges, with a thin wall of resin standing round it.
model('albumen', 'PrimeCaps', 'Al Bumen (Primecaps x ETF)', 'body face eye lip', { eye: 'face', lip: 'face' }, (x, y, z) => {
  const v = y - 0.04;
  begin();
  if (z > 0.5) {
    add(box(x, v, z - 0.68, 0.66, 0.67, 0.2, 0.14), 1);
    mask(x, y, z, 1.12, 0.06, 0.84, 1, 2, 3, 0.22);
    carve(-rect(x, v, 0.66, 0.67, 0.14), 0.03);
  }
  add(smax(cap(x, y, z, 0.8, 0.06, 0), -down(rect(x, v, 0.7, 0.7, 0.14), z, 0.84), 0.03), 0);
  return dist();
}, { name: 'Al Bumen' });

// --- Big Bad Wolf ---------------------------------------------------------------------------------------------------------

/** Rows of pointed tufts of fur hanging down over each other, w wide and h apart, none quite like the next. Returns 0..1. */
const wolfTufts = (s, t, w, h) => {
  let best = 0;
  for (let k = floor(t / h), i = 0; i < 2; i++, k++) {
    // q runs from the tip up to where the tuft goes in under the row above.
    const q = (t / h - k + 0.7) / 1.8, o = s / w + 0.5 * (k & 1), c = floor(o + 0.5), p = abs(o - c - (0.6 - q) * 0.5 * sin(c * 4.1 + k * 2.3)), wide = 0.58 * min(1, 1.6 * q + 0.08);
    if (q > 0 && q < 1 && p < wide) best = max(best, (1 - 0.75 * q) * Math.sqrt(1 - (p / wide) ** 2));
  }
  return best;
};

// A wolf out of a rubber-hose cartoon, looking up out of the cap: two tall pie-cut eyes sunk side by side in a raised
// plate, a round nose just in front of them, and a very wide smiling muzzle that wraps round to both sides, with a fang
// hanging at each corner of the mouth. Tufts of fur hang below it and all round the head; the ears are folded over the
// far corners.
model('bigbadwolf', 'Rubrehose', 'Big Bad Wolf (BBW)', 'body muzzle eye pupil nose claw ear lip face', { muzzle: 'body', claw: 'muzzle', ear: 'body', nose: 'pupil', lip: 'muzzle', face: 'muzzle' }, (x, y, z) => {
  // v runs up the face, n comes out of it: it leans back 60 degrees.
  const ax = abs(x), v = y * LC + (z - 0.55) * LS, n = (z - 0.55) * LC - y * LS;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.24, 0, 1.12), n - 0.16 + 0.1 * x * x, 0.24), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (dist() < 0.14 && z > 0.1) {
    if (y < -0.5 && ax + y < 0.1) swell(0.12 * wolfTufts(x, v, 0.4, 0.27) * smooth(-0.36, -0.5, v));
    else swell(0.09 * (ax > y ? wolfTufts(y, z, 0.4, 0.3) : wolfTufts(x, z, 0.4, 0.3)));
  }
  if (v > 0.3) {
    add(limb(every(x, 5, 0.27), v, n, 0, 0.72, 0.02, 0.03, 0.97, 0.02, 0.17, 0.07), 0);
    // Ears: broad flaps that point out over the corners, hollow in front.
    const u = (ax - 0.58) * 0.77 + (v - 0.6) * 0.64, w = (v - 0.6) * 0.77 - (ax - 0.58) * 0.64;
    add(smax(line(u, w, 0.02, 0, 0.4, 0, 0) - 0.25 + 0.2 * max(0, u), abs(n - 0.04 - 0.16 * u) - 0.11, 0.09) * 0.9, 6);
    carve(egg(u - 0.2, w + 0.02, n - 0.2 - 0.16 * u, 0.25, 0.14, 0.13), 0.03, 6);
  }
  if (n > 0) {
    // The plate and the eyes in it. They look aside: the slice is cut out on the same side of both.
    const e = ax - 0.29 + 0.1 * (v - 0.4), t = v - 0.4;
    add(smin(egg(ax - 0.3, v - 0.38, n - 0.1, 0.36, 0.51, 0.36), egg(x, v - 0.24, n - 0.1, 0.34, 0.5, 0.36), 0.1), 8);
    const o = disc(e, t, 0.165, 0.31), p = x < 0 ? -e : e;
    carve(max(o, 0.31 - n), 0.03, 3);
    if (o < 0.1) add(max(o, n - 0.4, 0.1 - n, -p - 0.04, abs(t + 0.06) - 0.75 * (p + 0.04)), 2);
  }
  if (v < 0.5) {
    const s = x * x;
    // Lower lip, then the muzzle over it, curling up into a smile at both ends; the cheek runs on down past the corner.
    add(smax(hypot(v + 0.53 - 0.3 * s, n - 0.34 + 0.34 * s) - 0.09, ax - 0.86, 0.1) * 0.9, 7);
    melt(tube(ax, v, n, [0.84, 0.0, 0.02, 0.18, 0.88, -0.34, -0.02, 0.18, 0.8, -0.72, 0.04, 0.13]), 0.08, 1);
    add(smax(hypot(v + 0.16 - 0.27 * s, n - 0.44 + 0.42 * s) - 0.27 + 0.09 * s, ax - 0.97, 0.16) * 0.85, 1);
    melt(egg(x, v + 0.17, n - 0.48, 0.36, 0.28, 0.28), 0.14, 1);
    add(egg(x, v - 0.01, n - 0.73, 0.22, 0.155, 0.14), 4);
    add(tube(ax, v, n, [0.72, -0.2, 0.32, 0.1, 0.73, -0.4, 0.36, 0.085, 0.68, -0.56, 0.33, 0.025]), 5);
  }
  return dist();
}, { step: 0.7, defaults: { pupil: '#1a1618', nose: '#1a1618', eye: '#efe9dc' } });

// --- Alpha Keycaps: Salvador --------------------------------------------------------------------------------------------------

// A scowling cat's head cut to a cube and looking up at you, combed all over with long strokes of fur that fan out from
// between its eyes. Heavy brows slant down over the eyes, two big puffs of muzzle sit low on the front under a small
// nose, the cheeks bulge out past the key, and small ears stand on the far corners.
const SALV_EYE = [0.15, -0.2, 0.34, -0.27, 0.62, -0.15, 0.74, 0.05, 0.64, 0.14], SALV_BROW = [0.12, -0.1, 0.2, 0.14, 0.46, 0.34, 0.8, 0.42, 0.78, 0.18, 0.44, 0.02];
model('salvador', 'Alpha Keycaps', 'Salvador', 'body mask eye nose ear inner brow', { mask: 'body', ear: 'mask', nose: 'eye', inner: 'ear', brow: 'mask' }, (x, y, z) => {
  // v runs up the face, n comes out of it: it leans back 60 degrees.
  const ax = abs(x), v = y * LC + (z - 0.55) * LS, n = (z - 0.55) * LC - y * LS;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.34, 0, 1.24), n - 0.4 + 0.16 * x * x + 0.12 * (v - 0.1) ** 2, 0.3), 0);
  if (dist() > 0.6) return dist() - 0.3;
  if (z > 0.12) {
    // Cheeks wider than the key.
    melt(egg(ax - 0.5, v + 0.42, n - 0.02, 0.52, 0.46, 0.44), 0.2, 0);
    const r = hypot(ax, v + 0.16), a = atan2(v + 0.16, ax), comb = sin(a * 17 + 1.8 * sin(r * 5));
    swell(0.022 * comb * smooth(0.3, 0.6, r) * smooth(-0.85, -0.2, n));
  }
  if (v > 0.5) {
    // Ears.
    const u = ax - 0.7, w = v - 0.94, e = smax(smax((abs(u) - 0.24 + 0.4 * (w + 0.1)) * 0.93, w - 0.25, 0.14), abs(n + 0.06) - 0.14, 0.08);
    melt(smax(max(e, -0.2 - w), ax - 0.92, 0.08), 0.08, 4);
    carve(egg(u + 0.01, w - 0.01, n - 0.13, 0.13, 0.18, 0.14), 0.03, 5);
  }
  if (n > 0.1 && v < 0.6) {
    // Eyes sunk in under the brows, a broad bridge between them.
    carve(egg(ax - 0.43, v + 0.1 - 0.4 * (ax - 0.43), n - 0.6, 0.34, 0.2, 0.28), 0.08, 0);
    add(max(egg(ax - 0.43, v + 0.08 - 0.3 * (ax - 0.43), n - 0.26, 0.28, 0.22, 0.16), poly(ax, v, SALV_EYE)), 2);
    melt(limb(ax, v, n, 0.13, 0.0, 0.46, 0.68, 0.29, 0.27, 0.12, 0.16) - 0.012 * sin(ax * 32 - v * 12), 0.1, 0);
    if (n > 0.3 || ax > 0.4) paint(poly(ax, v, SALV_BROW), 6);
    melt(limb(x, v, n, 0, 0.2, 0.36, 0, -0.36, 0.46, 0.17, 0.13), 0.12, 0);
    // Muzzle: two puffs, a chin under them, the nose where they meet.
    add(smin(egg(ax - 0.24, v + 0.62, n - 0.3, 0.35, 0.25, 0.27), egg(x, v + 0.83, n - 0.24, 0.26, 0.11, 0.2), 0.05), 1);
    add(smax(egg(x, v + 0.44, n - 0.54, 0.19, 0.12, 0.1), (ax * 0.8 - (v + 0.6) * 0.6), 0.04), 3);
  }
  return dist();
}, { step: 0.7 });

// --- Tokkipee: Sakura Blanks -----------------------------------------------------------------------------------------------------------

/** A five-petalled blossom about r wide, each petal nicked at its tip. */
const blossom = (x, y, r) => {
  const s = PI * 0.4;
  let a = atan2(x, y); a -= s * Math.round(a / s);
  const l = hypot(x, y), u = l * cos(a) - r * 0.54, v = l * sin(a);
  return max(disc(u, v, r * 0.46, r * 0.38), (u - r * 0.3 - abs(v) * 1.6) * 0.5);
};

// A plain cap whose top and upper edge are a second colour, with a cherry blossom and two loose petals on it.
model('sakurablank', 'Tokkipee', 'Sakura Blanks (MX)', 'body tile flower', { tile: 'body', flower: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0.03), 0);
  if (z > 0.8) {
    paint(0.88 - z, 1);
    const f = min(blossom(x + 0.12, y - 0.24, 0.4), disc((x - 0.02) * 0.9 + (y + 0.32) * 0.4, (y + 0.32) * 0.9 - (x - 0.02) * 0.4, 0.075, 0.13), disc((x - 0.34) * 0.8 - (y + 0.24) * 0.6, (y + 0.24) * 0.8 + (x - 0.34) * 0.6, 0.075, 0.13));
    add(slab(min(f, hypot(x + 0.12, y - 0.24) - 0.09), z, 0.9, 1.07, 0.05), 2);
  }
  return dist();
}, { name: 'Sakura Blanks' });

// --- Castle ------------------------------------------------------------------------------------------------------------------------------

// A round tower on a square foot, courses of stone on the wall and sixteen merlons round a floor just below them.
model('castle', 'Nightcaps', 'Castle Caps', 'body floor gate', { floor: 'body', gate: 'floor' }, (x, y, z) => {
  begin();
  const t = clamp(z / 0.98), w = 1 - 0.12 * t, r = 0.24 + 0.46 * smooth(0, 0.8, z);
  const wall = rect(x, y, w, w, r) * 0.94;
  add(smax(smax(wall, z - 0.98, 0.05), -z, 0.04), 0);
  if (z < 1.0 && dist() < 0.3) {
    // Uneven courses of stone.
    const course = z * 5.4 + 0.5 * noise(x * 2, y * 2, 0, 3), row = floor(course);
    const joint = ((atan2(y, x) * 3.4 + row * 0.37 + 40) % 1) - 0.5;
    swell(-0.03 * max(0, 1 - 5 * min(course - row, 1 - course + row), 0.6 - 9 * abs(joint)) * (z > 0.05 ? 1 : 0));
  }
  const s = PI / 8;
  let a = atan2(y, x) + s / 2; a -= s * Math.round(a / s);
  add(smax(max(abs(wall + 0.1) - 0.1, abs(hypot(x, y) * a) - 0.105), max(0.8 - z, z - 1.2), 0.03), 0);
  carve(max(smax(wall + 0.21, hypot(x, y) - 0.72, 0.1), 0.91 - z), 0.03, 1);
  // An arched gate, with a rim of stone round it.
  const arch = min(rect(x, z - 0.2, 0.16, 0.2), hypot(x, z - 0.4) - 0.16);
  melt(max(abs(arch - 0.03) - 0.03, abs(y + 0.93) - 0.07), 0.03, 0);
  carve(max(arch, y + 0.8), 0.02, 2);
  return dist();
}, { name: 'Castle Caps', step: 0.75, defaults: { gate: '#241f22' } });

// --- Exoboy -------------------------------------------------------------------------------------------------------------------------------------

// The helmet is as wide as the cap and leans back to look up at you: a thick rim with the glass bulging out of
// it. Below hang a padded mouthpiece, a row of slots, stub arms and a gadget on the chest.
model('exoboy', 'Artkey', 'Exoboy', 'body rim face eye pupil pad', { rim: 'body', pad: 'rim' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.28, 0, 0.84), 0);
  // v runs up the face, w sticks out of it.
  const v = (y - 0.18) * 0.83 + (z - 0.94) * 0.56, w = (z - 0.94) * 0.83 - (y - 0.18) * 0.56;
  add(egg(x, v, w, 0.82, 0.76, 0.46), 1);
  melt(ring(x, v * 1.05, w - 0.2, 0.7, 0.14), 0.05, 1);
  add(egg(x, v - 0.03, w - 0.2, 0.63, 0.6, 0.41), 2);
  if (w > 0.3) {
    paint(disc(ax - 0.24, v - 0.05, 0.135, 0.2), 3);
    paint(disc(ax - 0.22, v - 0.03, 0.06, 0.105), 4);
  }
  add(limb(ax, v, w, 0, -0.6, 0.36, 0.27, -0.58, 0.34, 0.17, 0.16), 1);
  add(smax(hypot(y - 0.18, z - 0.94) - 0.2, abs(ax - 0.89) - 0.1, 0.08), 5);
  carve(limb(every(x, 5, 0.16), y, z, 0, -0.78, 0.76, 0, -0.93, 0.5, 0.05), 0.02, 1);
  add(limb(ax, y, z, 0.86, -0.08, 0.72, 0.9, -0.36, 0.5, 0.12, 0.14), 0);
  add(ball(ax - 0.9, y + 0.46, z - 0.42, 0.14), 5);
  add(box(x - 0.46, y + 0.93, z - 0.36, 0.13, 0.09, 0.11, 0.04), 5);
  return dist();
}, { defaults: { pupil: '#16141a', eye: '#d8d4e0', face: '#2a2632' } });

// --- Trixie ----------------------------------------------------------------------------------------------------------------------------------------

const SNORKEL = [0.76, 0.2, 1.24, 0.08, 0.87, -0.2, 1.08, 0.09, 0.8, -0.56, 0.98, 0.09, 0.56, -0.74, 1.0, 0.09];

// A hippo that is all head: the muzzle spans the whole cap, with diving goggles (two frog's eyes on top, a snorkel at
// one side) right above it. Fat fists rest on the front corners, claws up; more claws hang from the collar.
model('trixie', 'T-Lab', 'Trixie', 'body ear eye pupil nose muzzle arm bow mask toe snorkel', { muzzle: 'body', ear: 'body', arm: 'body', bow: 'arm', nose: 'pupil', mask: 'ear', toe: 'nose', snorkel: 'mask' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(lump(x, y, z, 0.95, 0.86, 0.42), 0);
  melt(egg(x, y - 0.36, z - 0.8, 0.94, 0.64, 0.68), 0.12, 0);
  roundEar(ax, y, z, 0.78, 0.62, 1.16, 0.18, 0, 1);
  add(egg(x, y + 0.34, z - 0.86, 0.92, 0.58, 0.48), 5);
  if (z > 0.7) {
    // The goggles lean back; v runs up them, w out of the glass.
    const v = (y - 0.3) * 0.87 + (z - 1.36) * 0.5, w = (z - 1.36) * 0.87 - (y - 0.3) * 0.5;
    const frame = rect(x, v, 0.66, 0.28, 0.24), bend = 0.2 * x * x;
    add(egg(ax - 0.29, v, w + bend, 0.29, 0.26, 0.17), 2);
    paint(max(disc(ax - 0.23, v + 0.01, 0.14, 0.17), 0.05 - hypot(x - 0.25 * sign(x) + 0.07, v - 0.07)), 3);
    add(hypot(frame, w - 0.08 + bend) - 0.095, 8);
    roundEar(ax, y, z, 0.32, 0.56, 1.58, 0.15, 8, 1);
    add(tube(x, y, z, SNORKEL), 10);
    add(egg(ax - 0.34, y + 0.27, z - 1.31, 0.13, 0.11, 0.08), 4);
  }
  add(limb(ax, y, z, 0.86, -0.3, 0.44, 0.7, -0.8, 0.42, 0.25, 0.28), 6);
  add(ball(every(ax - 0.7, 3, 0.19), y + 0.96, z - 0.62 + 0.3 * abs(ax - 0.7), 0.095), 9);
  add(ball(every(x, 4, 0.16), y + 0.88, z - 0.36, 0.11), 7);
  return dist();
}, { defaults: { eye: '#f4f0ea', pupil: '#1a1618', nose: '#1a1618' } });

// --- Unikorn -------------------------------------------------------------------------------------------------------------------------------------------

const MANE_FALL = [-0.3, 0.46, 1.3, 0.24, -0.72, 0.24, 1.12, 0.24, -0.86, -0.1, 0.84, 0.2, -0.88, -0.42, 0.56, 0.12];
const MANE_SWEEP = [-0.1, 0.42, 1.4, 0.2, 0.24, 0.22, 1.42, 0.19, 0.5, 0.3, 1.3, 0.13, 0.5, 0.46, 1.3, 0.08];

// A plush cube of a head: the muzzle covers the lower half of the face, the eyes sit far apart above its corners.
// The mane is swept over the crown and down one side, the hooves stick up at the front corners.
model('unikorn', 'Goldenstar Keycap', 'Unikorn', 'body mane horn ear eye muzzle hoof glint', { muzzle: 'body', ear: 'mane', hoof: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(lump(x, y, z, 0.93, 0.96, 0.42), 0);
  melt(egg(x, y - 0.24, z - 0.78, 0.92, 0.72, 0.62), 0.1, 0);
  pointEar(ax, y, z, 0.62, 0.62, 1.2, 0.2, 0.38, 0.16, 0, 3);
  add(egg(x, y + 0.43, z - 0.86, 0.84, 0.54, 0.46), 5);
  carve(egg(ax - 0.24, y + 0.31, z - 1.31, 0.06, 0.05, 0.05), 0.02, 4);
  add(egg(ax - 0.57, y - 0.15, z - 1.23, 0.19, 0.23, 0.15), 4);
  paint(ball(ax - 0.51, y - 0.2, z - 1.39, 0.085), 7);
  // Locks: the crown with one long fall on the left, a sweep to the right and a curl over the forehead.
  let d = smin(egg(x + 0.02, y - 0.52, z - 1.14, 0.78, 0.36, 0.3), tube(x, y, z, MANE_FALL), 0.12);
  d = smin(d, tube(x, y, z, MANE_SWEEP), 0.06);
  add(d - 0.025 * sin((x * 0.55 - y + 0.4 * z) * 21), 1);
  add(limb(x, y, z, 0.02, 0.46, 1.4, 0.02, 0.56, 1.84, 0.15, 0.03) + 0.018 * sin(z * 32 + x * 12), 2);
  // Round soles, facing you.
  const p = (y + 0.86) * 0.8 + (z - 0.45) * -0.6, q = (z - 0.45) * 0.8 + (y + 0.86) * 0.6;
  add(smax(hypot(ax - 0.7, q) - 0.26, abs(p) - 0.13, 0.12), 6);
  add(egg(ax - 0.22, y + 0.84, z - 0.16, 0.22, 0.16, 0.2), 0);
  return dist();
}, { step: 0.75, defaults: { eye: '#1d1718', glint: '#fbf8f0', horn: '#f0c75a' } });

// --- Mummy II ---------------------------------------------------------------------------------------------------------------------------------------------

const MUM_EYE = [0.1, 0.17, 0.64, 0.4, 0.7, 0.24, 0.42, 0.05, 0.18, 0.06];
const MUM_CHEEK = [0.05, 0.2, 1.1, 0.08, 0.24, -0.03, 1.08, 0.1, 0.54, -0.05, 1.02, 0.11, 0.8, 0.14, 0.94, 0.08];

// Bound up in rags: one bandage pulled down over the brow, a second across the jaw with two tusks standing out of
// it, and between them slit eyes, sagging cheeks and the two holes of a nose. A knot sits on one far corner.
model('mummy', 'KBK-KWK', 'Mummy II', 'body socket wrap', { socket: 'body', wrap: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.88, 0.18, 0, 1.0), 0);
  if (dist() > 0.5) return dist() - 0.35;
  // Down the sides the rags lie in overlapping bands.
  const w = (y * 0.3 + z + 0.07 * cos(x * 5) + 0.05 * x) * 4.6, f = w - floor(w);
  if (z < 0.9) swell(0.045 * (1 - f) - 0.01);
  if (z > 0.6) {
    melt(egg(x, y, z - 0.86, 0.76, 0.76, 0.24), 0.06, 0);
    // Cheeks: a fold that runs from the bridge of the nose round under each eye.
    melt(tube(ax, y, z, MUM_CHEEK), 0.08, 0);
    carve(down(poly(ax, y, MUM_EYE), z, 0.88), 0.03, 1);
    melt(egg(x, y + 0.05, z - 1.08, 0.2, 0.2, 0.12), 0.04, 0);
    carve(egg(ax - 0.095 - 0.2 * (0.05 - y), y + 0.05, z - 1.2, 0.075, 0.16, 0.2), 0.02, 0);
    // The bandages, the knot, the tusks, and the lip under the jaw.
    add(box(x, y - 0.55 - 0.05 * x + 0.16 * x * x, z - 0.98 + 0.14 * x * x, 0.84, 0.15, 0.17, 0.12), 2);
    add(min(ball(x + 0.62, y - 0.8, z - 1.06, 0.17), ball(x + 0.36, y - 0.84, z - 1.08, 0.14)), 2);
    add(limb(ax, y, z, 0.5, -0.4, 1.06, 0.5, -0.02, 1.18, 0.14, 0.04), 0);
    add(box(x, y + 0.52 - 0.03 * x + 0.05 * x * x, z - 0.98 + 0.12 * x * x, 0.84, 0.17, 0.18, 0.11), 2);
    melt(limb(ax, y, z, 0, -0.84, 0.98, 0.44, -0.74, 0.96, 0.08, 0.04), 0.04, 0);
  }
  return dist();
}, { step: 0.7 });

// --- Painted blanks ------------------------------------------------------------------------------------------------------------------------------------------------

model('gmkblank', 'SodieCaps', 'Blank Keycaps (GMK Style)', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.05, 0.05), 0);
  return dist();
}, { name: 'Painted Blank' });

// A plain soft cap cast in two pours: the second colour covers the top and spills a little way down the sides.
model('blank', 'CozCaps', 'Blanks', 'body tile', { tile: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.1, 0.03), 0);
  paint(0.83 - z, 1);
  return dist();
});

// --- Artkey: Porcus ------------------------------------------------------------------------------------------------------------------------------------------------------

// A round little pig: a glass helmet over the upper half, the snout right in the middle of the face, a fluffy
// muzzle around it. Headphones at the sides, fists at the front corners and a ribbed hose between them.
model('porcus', 'Artkey', 'Porcus v1.5', 'body helmet ear snout nostril arm mouth', { ear: 'helmet', snout: 'body', arm: 'helmet', mouth: 'nostril' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(lump(x, y, z, 0.92, 0.94, 0.45), 0);
  if (dist() > 0.9) return dist() - 0.65;
  melt(egg(x, y + 0.34, z - 0.74, 0.8, 0.56, 0.48) - 0.012 * strands(x, y, -0.4, 11), 0.1, 0);
  // The helmet ends in a raised edge that crosses the brow.
  const dome = egg(x, y - 0.2, z - 0.84, 0.88, 0.76, 0.68), rim = 0.76 + 0.1 * x * x - 0.7 * y - 0.71 * z;
  add(smax(dome, rim, 0.05), 1);
  add(smax(dome - 0.05, abs(rim) - 0.045, 0.04), 1);
  pointEar(ax, y, z, 0.66, 0.54, 1.24, 0.25, 0.33, 0.28, 1, 2);
  // v runs up the snout, w points out of it.
  const v = (y + 0.36) * 0.8 + (z - 1.08) * 0.6, w = (z - 1.08) * 0.8 - (y + 0.36) * 0.6;
  add(smax(disc(x, v, 0.4, 0.33), abs(w) - 0.26, 0.14), 3);
  carve(egg(ax - 0.15 - 0.2 * v, v, w - 0.27, 0.08, 0.15, 0.12), 0.02, 4);
  carve(limb(ax, y, z, 0, -0.88, 0.76, 0.36, -0.76, 0.9, 0.05), 0.03, 6);
  add(smax(hypot(y - 0.14, z - 0.8) - 0.3, abs(ax - 0.9) - 0.09, 0.08), 5);
  add(limb(ax, y, z, 0.88, -0.26, 0.46, 0.68, -0.78, 0.32, 0.2, 0.23), 5);
  add(ball(every(x, 9, 0.15), y + 0.96 - 0.3 * x * x, z - 0.46 - 0.4 * x * x, 0.095), 5);
  return dist();
}, { name: 'Porcus v1.5', defaults: { nostril: '#3a1c22' } });

// --- Cosmonaut ------------------------------------------------------------------------------------------------------------------------------------------------------------------

const HOSE = [-0.44, -0.6, 1.0, 0.12, -0.7, -0.62, 0.98, 0.11, -0.74, -0.8, 0.9, 0.1, -0.5, -0.96, 0.84, 0.09, 0.4, -0.97, 0.84, 0.09, 0.78, -0.84, 0.86, 0.1, 0.86, -0.4, 0.94, 0.1, 0.88, 0.2, 0.92, 0.1, 0.9, 0.7, 0.86, 0.09];

// A space helmet: the visor bulges out of a thick ring almost as wide as the cap. Under it a panel of buttons, and
// a ribbed hose that hooks in at one near corner, follows the front edge and climbs the far side.
model('cosmonaut', 'Booper-Omniclectic', 'Cosmonaut v2', 'body visor ring hose button', { ring: 'body', hose: 'body', button: 'visor' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.88, 0.14, 0, 0.98), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (z > 0.4) {
    melt(ring(x + 0.04, y - 0.22, z - 0.98, 0.71, 0.12), 0.05, 2);
    add(egg(x + 0.04, y - 0.22, z - 0.9, 0.65, 0.65, 0.44), 1);
    const far = min(0.74 - x, y + 0.48);
    add(far > 0.15 ? far : tube(x, y, z, HOSE) + 0.025 * smooth(0.6, 1, cos((x + y) * 21)), 3);
    carve(ball(every(x + 0.02, 2, 0.24), y + 0.74, z - 1.0, 0.075), 0.02, 2);
    add(egg(x - 0.42, y + 0.72, z - 0.98, 0.11, 0.11, 0.08), 4);
    add(egg(abs(x + 0.04) - 0.79, y - 0.1, z - 1.04, 0.07, 0.12, 0.08), 4);
  }
  return dist();
}, { step: 0.75 });

// --- Skulthulhu --------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Tentacles as x, v, n, radius: v runs up the leaning face, n out of it. First those that lie on the front:
// a fat one each side of the jaw, the left one curled in at its tip, the right one ending in a knob at the corner,
// and thin strands under the jaw.
const SKT = [
  [0.26, 0.04, 0.46, 0.1, 0.4, -0.2, 0.53, 0.16, 0.44, -0.62, 0.48, 0.175, 0.56, -0.96, 0.27, 0.135, 0.8, -1.1, 0.12, 0.1, 0.97, -1.04, 0.1, 0.105],
  [-0.26, 0.04, 0.46, 0.1, -0.42, -0.2, 0.53, 0.16, -0.57, -0.64, 0.45, 0.165, -0.62, -0.98, 0.24, 0.12, -0.42, -1.1, 0.16, 0.085, -0.3, -0.96, 0.27, 0.06],
  [-0.12, -0.12, 0.46, 0.08, -0.13, -0.5, 0.46, 0.075, -0.02, -0.86, 0.37, 0.03],
  [0.02, -0.12, 0.46, 0.08, 0.03, -0.54, 0.47, 0.075, 0.13, -0.96, 0.31, 0.03],
  [0.15, -0.1, 0.46, 0.07, 0.19, -0.44, 0.46, 0.06, 0.25, -0.7, 0.4, 0.03],
];
// Then one on each side, in ordinary x, y, z: out from under the cheekbone, down the wall and up again in a hook.
const SKT_SIDE = [0.66, 0.06, 1.06, 0.12, 0.82, -0.16, 0.97, 0.16, 0.92, -0.46, 0.7, 0.17, 0.95, -0.6, 0.42, 0.16, 0.96, -0.46, 0.18, 0.14, 0.97, -0.18, 0.12, 0.125, 0.96, 0.04, 0.26, 0.115, 0.94, 0.04, 0.48, 0.1, 0.92, -0.14, 0.56, 0.07, 0.94, -0.26, 0.46, 0.045];

// One eye socket, seen on the face.
const SKT_EYE = [0.12, 0.15, 0.2, 0.0, 0.66, 0.08, 0.67, 0.5, 0.42, 0.4];

// The upper half of the cap is a skull: a broad crown that runs down into the back, a dent in the forehead, angry brows,
// slanted sockets framed by bars of cheekbone, and a small square upper jaw with two slots for a nose. Fat tentacles
// pour out from under it.
model('skulthulhu', 'Hunger Work Studio', 'Skulthulhu', 'body skull eye base', { skull: 'body', base: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * LC + Z * LS, n = Z * LC - y * LS;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.34, 0, 1.42), n - 0.36, 0.26), 3);
  if (dist() > 0.5) return dist() - 0.3;
  for (const t of SKT) {
    let d = 1e9;
    for (let i = 0; i < t.length - 4; i += 4) d = smin(d, limb(x, v, n, t[i], t[i + 1], t[i + 2], t[i + 4], t[i + 5], t[i + 6], t[i + 3], t[i + 7]), 0.06);
    melt(d, 0.03, 0);
  }
  melt(tube(ax, y, z, SKT_SIDE), 0.03, 0);
  // Temples bulge out beside the skull.
  melt(limb(ax, y, z, 0.82, 0.36, 1.02, 0.9, 0.5, 0.5, 0.17, 0.12), 0.08, 0);
  if (z > 0.5) {
    const u = v - 0.15, crown = smax(box(x, v - 0.5, n - 0.06, 0.8, 0.62, 0.58, 0.44), egg(x, v - 0.46, n + 0.04, 1.0, 0.76, 0.72), 0.1);
    melt(crown, 0.05 + 0.2 * smooth(0.4, 0.8, y), 1);
    if (dist() < 0.05) { paint(crown - 0.05, 1); paint(max(z - 0.98, 0.5 - y), 3); }
    melt(box(x, u + 0.14, n - 0.36, 0.23, 0.2, 0.25, 0.07), 0.05, 1);
    if (n > 0.2) {
      // A dent in the forehead, the sockets, then the bars of bone round them.
      carve(egg(x, u - 0.62, n - 0.9, 0.35, 0.25, 0.41), 0.05, 1);
      carve(slab(poly(ax, u, SKT_EYE), n, 0.56, 2, 0.03), 0.03, 2);
      melt(tube(ax, u, n, [0.04, 0.23, 0.62, 0.1, 0.28, 0.38, 0.64, 0.105, 0.52, 0.53, 0.54, 0.105, 0.7, 0.6, 0.4, 0.09]), 0.07, 1);
      melt(tube(ax, u, n, [0.68, 0.54, 0.42, 0.09, 0.75, 0.3, 0.38, 0.085, 0.78, 0.1, 0.36, 0.1]), 0.05, 1);
      melt(tube(ax, u, n, [0.12, -0.05, 0.57, 0.08, 0.4, -0.05, 0.54, 0.08, 0.66, 0.03, 0.44, 0.085, 0.84, 0.0, 0.32, 0.09]), 0.05, 1);
      melt(limb(x, u, n, 0, 0.26, 0.58, 0, -0.06, 0.62, 0.09, 0.15), 0.06, 1);
      carve(egg(ax - 0.1 - 0.14 * (0.1 + u), u + 0.13, n - 0.66, 0.055, 0.11, 0.17), 0.02, 3);
      melt(box(x, u + 0.33, n - 0.5, 0.22, 0.04, 0.1, 0.03), 0.03, 1);
    }
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- Observer: bug eyes and long fingers drawn down over the face ------------------------------------------------------------------------------------------------------------------------------

// For each finger: tip, knuckle, and where it leaves the back of the hand.
const OBS_HAND = [[0.1, 0.5, 1.13, 0.27, 0.0, 1.16, 0.42], [0.38, 0.27, 1.14, 0.5, -0.12, 1.14, 0.62], [0.68, 0.34, 1.03, 0.73, -0.06, 1.03, 0.79], [0.9, 0.24, 0.84, 0.92, -0.14, 0.84, 0.92]];

// Bulging eyes on the far edge, and two hands laid over the cap from the sides: long fingers with painted nails
// reach up between and below the eyes, their backs run down the front. The middle stays bare.
model('observer', 'Lividity', 'Observer', 'body eye hand nail', { hand: 'body', nail: 'hand' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.24, 0, 1.0), 0);
  if (dist() > 0.5) return dist() - 0.24;
  melt(egg(x, y - 0.1, z - 0.8, 0.74, 0.74, 0.32), 0.1, 0);
  add(ball(ax - 0.42, y - 0.64, z - 1.14, 0.25), 1);
  // The back of the hand, sinking into the front.
  melt(limb(ax * 0.8, y, z, 0.54, -0.6, 0.78, 0.54, -0.9, 0.2, 0.2, 0.14), 0.12, 0);
  for (let i = 0; i < 4; i++) {
    const [tx, ty, tz, kx, ky, kz, bx] = OBS_HAND[i];
    const d = min(limb(ax, y, z, tx, ty, tz, kx, ky, kz, 0.07, 0.095), limb(ax, y, z, kx, ky, kz, bx, -0.64, 0.86, 0.095, 0.085));
    add(d, 2);
    const u = ax - tx, v = y - ty;
    add(egg(u, v + 0.02, z - tz - 0.05, 0.06, 0.13, 0.055), 3);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#1a171b' } });

// --- Golden Star: Velites -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

const VEL_LOCK = [0.56, 0.2, 1.0, 0.17, 0.72, -0.12, 0.98, 0.16, 0.7, -0.5, 0.96, 0.16, 0.5, -0.82, 0.92, 0.13, 0.3, -0.92, 0.84, 0.09];

// A warrior in a lion skin: the beast's head is the hood, its nose and fangs hang over a human face that fills
// the lower half, and the mane falls in thick locks on both sides of it.
model('velites', 'Goldenstar Keycap', 'Velites', 'body face fang eye nose lip', { lip: 'face', nose: 'face' }, (x, y, z) => {
  const ax = abs(x), h = z - 0.26 * y;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 0.84, 0.26), 0);
  if (dist() > 0.6) return dist() - 0.1;
  const fur = 0.024 * strands(x, y, 0.4, 14) * smooth(0.12, 0.4, hypot(x, y - 0.4));
  swell(fur);
  if (z < 0.3) return dist();
  carve(egg(x, y + 0.42, h - 1.02, 0.6, 0.52, 0.36), 0.08, 0);
  add(egg(x, y + 0.36, h - 0.74, 0.54, 0.54, 0.34), 1);
  // Human nose, lips and chin.
  melt(limb(x, y, h, 0, -0.1, 1.06, 0, -0.28, 1.12, 0.06, 0.08), 0.06, 1);
  melt(egg(x, y + 0.76, h - 0.94, 0.2, 0.12, 0.12), 0.08, 1);
  add(min(limb(ax, y, h, 0, -0.45, 1.08, 0.26, -0.48, 1.0, 0.06, 0.03), limb(ax, y, h, 0, -0.56, 1.05, 0.2, -0.53, 1.0, 0.065, 0.035)), 5);
  // The hood: brow, upper jaw, and a lock a side that curls in under the chin.
  melt(egg(x, y - 0.5, h - 0.8, 0.8, 0.44, 0.36) - fur, 0.06, 0);
  melt(egg(ax - 0.19, y - 0.2, h - 1.06, 0.27, 0.22, 0.18) - fur, 0.05, 0);
  melt(tube(ax, y, h, VEL_LOCK) - fur, 0.04, 0);
  carve(egg(ax - 0.4, y - 0.46, h - 1.2, 0.17, 0.08, 0.1), 0.04, 0);
  add(egg(ax - 0.38, y - 0.46, h - 1.09, 0.12, 0.07, 0.07), 3);
  add(egg(x, y - 0.3, h - 1.27, 0.19, 0.12, 0.12), 4);
  add(limb(ax, y, h, 0.21, 0.08, 1.16, 0.18, -0.28, 1.14, 0.11, 0.025), 2);
  return dist();
}, { step: 0.62, defaults: { eye: '#1a1618', fang: '#efd86a' } });

// --- Ditto -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

const DITTO = [-0.94, -0.9, 0.94, -0.9, 0.84, -0.3, 0.8, 0.2, 0.83, 0.6, 0.92, 0.95, 0.66, 0.8, 0.5, 0.82, 0.34, 0.96, 0.18, 0.94, 0.0, 1.03, -0.18, 0.94, -0.34, 0.96, -0.5, 0.82, -0.66, 0.8, -0.92, 0.95, -0.83, 0.6, -0.8, 0.2, -0.84, -0.3];

// A slab of jelly with a waist: two horns and a lumpy crown along the far edge, the near edge rolling over softly.
// Two dots and a flat mouth sit close under the crown.
model('ditto', 'Myth Caps', 'Ditto', 'body smile', { smile: 'body' }, (x, y, z) => {
  begin();
  const t = clamp(z), out = poly(x / (1.06 - 0.06 * t), y / (1.06 - 0.06 * t), DITTO) - 0.03;
  // The top rolls over towards the typist.
  const roll = clamp(-y, 0, 1.1);
  add(smax(smax(out, (z - 1.0 + 0.36 * roll ** 3) * 0.75, 0.13), -z, 0.04), 0);
  if (z > 0.8) {
    carve(max(hypot(abs(x) - 0.2, y - 0.73) - 0.055, 0.88 - z), 0.02, 1);
    carve(max(line(x, y, -0.27, 0.52, 0.27, 0.56, 0.05), 0.88 - z), 0.02, 1);
  }
  return dist();
}, { step: 0.8 });

// --- KeyForge: Shishi ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

const SHI_JAW = [0, -0.63, 1.06, 0.12, 0.4, -0.61, 1.05, 0.12, 0.66, -0.3, 1.03, 0.08, 0.74, -0.04, 1.02, 0.05, 0.66, -0.3, 1.02, 0.05, 0.46, -0.65, 1.02, 0.13, 0.64, -0.96, 0.96, 0.11];

// The guardian lion's face fills the whole cap: a round jewel on the forehead, cloud-edged brows, a broad nose
// on a drooping upper lip, bared teeth with long fangs, and a jaw that sweeps out into curls at the near corners.
model('shishi', 'KeyForge', 'Shishi', 'body brow eye tooth mouth nose', { brow: 'body', nose: 'brow', tooth: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), h = z - 0.24 * y;
  begin();
  add(wedge(x, y, z, 0.88, 0.18, 0.94, 0.24), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (z < 0.4) return dist();
  melt(egg(x, y - 0.0, h - 0.82, 0.78, 0.84, 0.28), 0.08, 0);
  add(ball(x, y - 0.6, h - 1.06, 0.22), 1);
  add(limb(ax, y, h, 0.6, 0.7, 0.98, 0.94, 0.92, 1.0, 0.13, 0.04), 1);
  add(min(limb(ax, y, h, 0.78, 0.44, 0.96, 0.88, 0.2, 0.94, 0.11, 0.06), limb(ax, y, h, 0.78, 0.08, 0.96, 0.9, -0.18, 0.94, 0.11, 0.06)), 0);
  add(egg(ax - 0.44, y - 0.2, h - 1.07, 0.16, 0.12, 0.12), 2);
  // Brows, rising from the nose, with a row of little clouds along the top.
  add(limb(ax, y, h, 0.12, 0.26, 1.2, 0.66, 0.46, 1.08, 0.08, 0.08), 1);
  add(ball(every(ax - 0.47, 3, 0.17), y - 0.38 - 0.4 * ax * ax, h - 1.12, 0.1), 1);
  // Mouth, teeth above and below, then the lip and the jaw round them.
  const smile = y + 0.33 - 0.3 * ax * ax;
  carve(max(abs(smile) - 0.21, ax - 0.62, 0.93 - h), 0.03, 4);
  add(box(every(x, 7, 0.16), abs(smile) - 0.125, h - 0.99, 0.078, 0.08, 0.1, 0.04), 3);
  add(limb(ax, y, h, 0.4, -0.12, 1.16, 0.39, -0.45, 1.13, 0.095, 0.02), 3);
  melt(limb(ax, y, h, 0.14, -0.05, 1.13, 0.56, -0.08, 1.04, 0.17, 0.11), 0.04, 1);
  add(egg(x, y - 0.12, h - 1.22, 0.16, 0.14, 0.13), 5);
  melt(egg(ax - 0.17, y - 0.07, h - 1.19, 0.12, 0.09, 0.09), 0.04, 5);
  melt(tube(ax, y, h, SHI_JAW), 0.03, 1);
  add(coil(ax - 0.8, y + 0.8, h - 0.96, 0.21, 1.4, 0.08, 0.1), 1);
  return dist();
}, { step: 0.7 });

// --- Puppeteer: fingers where the teeth should be --------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// A melted skull draped over a lump of flesh: big sockets, a bulb of a nose, and a long gaping mouth that runs
// down the front, with four fat fingers hanging out of it like teeth and a thumb below. Holes in the cheeks.
model('puppeteer', 'Lividity', 'Puppeteer', 'body skull finger mouth eye', { skull: 'body', finger: 'skull', mouth: 'body', eye: 'mouth' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.18, 0, 0.92), 0);
  if (dist() > 0.5) return dist() - 0.35;
  swell(0.07 * (noise(x * 5, y * 5, z * 5, 11) - 0.5));
  if (z < 0.3) return dist();
  carve(egg(ax - 0.84, y + 0.3, z - 0.72, 0.14, 0.13, 0.2), 0.05, 4);
  melt(egg(x, y - 0.42, z - 0.76, 0.93, 0.52, 0.5), 0.05, 1);
  melt(limb(ax, y, z, 0.62, 0.3, 0.98, 0.82, 0.02, 0.72, 0.2, 0.12), 0.1, 1);
  if (y > -0.2) {
    melt(egg(x, y - 0.34, z - 1.2, 0.17, 0.15, 0.13), 0.06, 1);
    carve(egg(ax - 0.45, y - 0.44, z - 1.24, 0.19, 0.17, 0.18), 0.05, 4);
    carve(egg(ax - 0.07, y - 0.3, z - 1.33, 0.045, 0.055, 0.08), 0.02, 4);
  }
  if (y > 0.6) return dist();
  // The mouth lies on a slope that follows the front of the cap.
  const h = z - 1.04 - 0.34 * y, m = rect(x, y + 0.38, 0.45 - 0.05 * y, 0.5, 0.14);
  melt(hypot(m, h) - 0.085, 0.06, 1);
  carve(max(m + 0.05, -0.3 - h), 0.02, 3);
  add(limb(every(x, 4, 0.2), y, h, 0, 0.08, 0.02, 0, -0.36, 0.03, 0.115, 0.095) - 0.012 * sin(y * 34), 2);
  add(ball(every(x, 5, 0.16), y + 0.82, h + 0.05, 0.085), 1);
  add(limb(x, y, h, 0.26, -0.82, 0.02, 0.2, -0.6, 0.08, 0.11, 0.09), 2);
  return dist();
}, { step: 0.7, defaults: { mouth: '#251d20' } });

// --- Nayru: a pointed spirit mask --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// The outline of the mask: a broad forehead, narrowing to a chin.
const NAYRU = [0, 0.86, 0.5, 0.84, 0.78, 0.64, 0.86, 0.3, 0.8, 0.02, 0.62, -0.24, 0, -0.86, -0.62, -0.24, -0.8, 0.02, -0.86, 0.3, -0.78, 0.64, -0.5, 0.84];
const NAY_FACE = [-0.1, 0.06, 0.9, 0.12, 0.62, -0.4, 0, -0.95, -0.62, -0.4], NAY_MARK = [0.24, 0.6, 0.48, 0.62, 0.38, 0.86];

// An owl mask set into a soft cap. The forehead sweeps over both eyes and dips into a beak; the heart-shaped face is
// sunk in below it, but stands proud where it comes to a point near the front. Leaf-shaped eyes slant to the beak.
model('nayru', 'Fraktal Kaps', 'Nayru', 'body mask eye mark face', { mask: 'body', mark: 'mask', face: 'mask' }, (x, y, z) => {
  const ax = abs(x), h = z - 0.22 * y;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 0.86, 0.22), 0);
  if (dist() > 0.5) return dist() - 0.25;
  melt(egg(x, y - 0.02, h - 0.6, 0.9, 0.92, 0.44), 0.1, 0);
  if (z > 0.4) {
    const rim = poly(x, y, NAYRU);
    paint(max(rim, 0.6 - h), 1);
    // The face: a round for each eye over a V.
    const heart = max(rim + 0.03, min(hypot(ax - 0.45, y - 0.14) - 0.36, poly(ax, y, NAY_FACE)));
    const low = clamp(-y - 0.2, 0, 0.7), face = 0.86 + 0.17 * smooth(0.4, -0.25, y) - 0.42 * low * low - 0.1 * ax * ax;
    carve(max(heart, 0.6 - h), 0.08, 1);
    add(smax(heart + 0.01, h - face, 0.14), 4);
    melt(limb(x, y, h, 0, 0.46, 0.86, 0, -0.2, 1.04, 0.26, 0.045), 0.1, 1);
    const u = ax - 0.45, v = y - 0.12, p = u * 0.62 + v * 0.78, q = v * 0.62 - u * 0.78;
    add(smax(max(hypot(p, q - 0.2) - 0.34, hypot(p, q + 0.2) - 0.34), abs(h - face) - 0.08, 0.06), 2);
    paint(max(poly(ax, y, NAY_MARK), 0.8 - h), 3);
    paint(max(min(line(ax, y, 0.52, -0.2, 0.62, -0.13, 0.04), hypot(ax - 0.34, y + 0.34) - 0.06), 0.6 - h), 3);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17141a' } });

// --- The pillow ghost ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// A stuffed pillow: a plump body on a square sheet whose four corners are pinched out. Two stubby arms, two tilted
// eyes and a round mouth caught mid-boo.
model('ghost', 'CYSM', 'Booo', 'body eye mouth', { mouth: 'eye' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  const px = x * (1.03 - 0.03 * min(1, y * y)), py = y * (1.03 - 0.03 * min(1, x * x));
  add(cap(px, py, z, 0.88, 0.26, 0, 0.92), 0);
  melt(egg(x, y, z - 0.62, 0.86, 0.86, 0.46), 0.14, 0);
  melt(limb(ax, ay, z, 0.6, 0.6, 0.72, 0.87, 0.87, 0.74, 0.18, 0.035), 0.16, 0);
  melt(limb(ax, ay, z, 0.8, 0.8, 0.16, 0.97, 0.97, 0.04, 0.12, 0.03), 0.12, 0);
  melt(limb(ax, y, z, 0.78, 0.06, 0.88, 0.86, 0.14, 1.08, 0.13, 0.085), 0.04, 0);
  if (z > 0.8) {
    const ex = ax - 0.27, ey = y - 0.34;
    carve(down(disc(ex * 0.96 + ey * 0.26, ey * 0.96 - ex * 0.26, 0.12, 0.165), z, 0.96), 0.04, 1);
    carve(down(rect(x, y + 0.08, 0.105, 0.19, 0.1), z, 0.94), 0.04, 2);
  }
  return dist();
}, { defaults: { eye: '#1a171b', mouth: '#1a171b' } });

export const MODELS = M;
