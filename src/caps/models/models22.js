// Sculpts modelled by eye from archive photos, like those in models14.js. The 200
// of this set are in models20.js to models23.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, tri } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models21.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Keyzen: Gaon ---------------------------------------------------------------------------------
// A plump cushion of a head with short soft corners for ears: a plaster cross high on the brow, two big flat oval eyes
// set wide under it, and one smooth jaw worn like a band round the lower part, with a dot at either end of the mouth.

const gaonJaw = [0, -0.1, 0.12, -0.13, 0.24, -0.3, 0.36, -0.43, 0.5, -0.47, 0.66, -0.41, 0.8, -0.2, 0.93, 0.07, 1.03, 0.1, 1.3, 0.0, 1.3, -1.6, -0.4, -1.6, -0.4, -0.1];

model('1d2804dc', 'Keyzen', 'Gaon', 'body jaw cross eye shine tooth', { jaw: 'body', tooth: 'shine' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.4, 1.12, 0.32, 0.5), 0);
  // Ears: the two back corners of the cushion, pinched a little.
  melt(limb(ax, y, z, 0.56, 0.44, 0.84, 0.88, 0.76, 1.12, 0.3, 0.06), 0.22, 0);
  if (n > -0.4) {
    melt(egg(x, v - 0.3, n - 0.06, 0.94, 0.78, 0.4), 0.3, 0);
    if (v < 0.4) {
      // The jaw reaches the desk, swells in the middle and has a gently wavy foot.
      const j = poly(ax, v, gaonJaw);
      raise(smax(j, -0.14 - n, 0.1), 0.085 - (0.03 - 0.014 * cos(ax * 12)) * smooth(0.4, 0.05, z), 1, 0.1);
      melt(smax(egg(x, v + 0.56, n - 0.28, 0.84, 0.46, 0.33), j + 0.02, 0.1), 0.14, 1);
    }
  }
  if (n > 0) {
    raise(disc(ax - 0.48, v + 0.12, 0.24, 0.3), 0.06, 3, 0.05);
    if (material() === 3) paint(disc(x - (x > 0 ? 0.43 : -0.53), v + 0.02, 0.075, 0.085), 4);
    sink(max(abs(v + 0.68 - 0.1 * ax * ax + 0.018 * sin(ax * 24 + 1)) - 0.015, ax - 0.4), 0.035, 1);
    raise(disc(ax - 0.45, v + 0.65, 0.075, 0.085), 0.02, 5, 0.03);
    const w = v - 0.58, p = (x + w) * 0.707, q = (x - w) * 0.707;
    raise(min(rect(p, q, 0.42, 0.1, 0.03), rect(p, q, 0.1, 0.42, 0.03)), 0.06, 2);
  }
  return dist();
}, { step: 0.7 });

// --- Bungkee: Bungkee -----------------------------------------------------------------------------
// An otter swaddled in a blanket: a wide oval face in the round hood, flippers held to its cheeks, a big safety pin below.

model('2a59fa2e', 'Bungkee', 'Bungkee', 'body face muzzle nose eye paw pin brow', { muzzle: 'face', brow: 'nose', paw: 'nose', pin: 'paw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.28, 1.0, 0.32, 0.28), 0);
  const h = n > -0.6 ? disc(x, v - 0.25, 0.83, 0.64) : 9;
  if (n < 0.45) melt(smax(h - 0.06, max(n - 0.3, -0.5 - n), 0.1), 0.08, 0);
  if (n > -0.1) {
    // Left side of the blanket lies over the right one.
    const fold = x - 0.16 - 0.1 * sin((v + 0.4) * 4) + 0.3 * smooth(-0.55, -0.25, v);
    raise(max(fold, v + 0.2), 0.05, 0, 0.06);
    melt(hypot(h - 0.02, n - 0.32) - 0.12, 0.08, 0);
    carve(max(h + 0.07, 0.2 - n), 0.05, 0);
    add(max(egg(x, v - 0.25, n - 0.12, 0.79, 0.6, 0.42), 0.15 - n), 1);
    // A soft muzzle with a small smile, nose on top of it.
    melt(egg(ax - 0.14, v - 0.02, n - 0.46, 0.24, 0.18, 0.15), 0.04, 2);
    melt(egg(x, v + 0.06, n - 0.46, 0.13, 0.11, 0.12), 0.04, 2);
    add(egg(x, v - 0.2, n - 0.56, 0.15, 0.105, 0.09), 3);
    add(egg((ax - 0.42) * 0.96 + (v - 0.24) * 0.26, (v - 0.24) * 0.96 - (ax - 0.42) * 0.26, n - 0.43, 0.15, 0.115, 0.09), 4);
    add(egg(ax - 0.21, v - 0.5, n - 0.45, 0.075, 0.085, 0.07), 7);
    // Flippers, three grooves in each.
    const p = ax - 0.6, q = v + 0.08;
    add(egg(p, q, n - 0.43, 0.21, 0.24, 0.15), 5);
    if (material() === 5 && dist() < 0.05) swell(-0.025 * smooth(0.6, 1, cos((atan2(q + 0.24, p + 0.1) - 0.95) * 11)));
    // The pin: eye of the spring, the two wires and the cap.
    const t = n - 0.46;
    add(ring(x + 0.56, v + 0.8, t, 0.13, 0.065), 6);
    add(tube(x, v, t, [-0.52, -0.94, 0, 0.065, -0.1, -0.86, 0.02, 0.065, 0.42, -0.6, 0.04, 0.085]), 6);
    add(limb(x, v, t, -0.5, -0.68, 0, -0.26, -0.6, -0.04, 0.07), 6);
    add(tube(x, v, t, [0.2, -0.48, 0.03, 0.12, 0.58, -0.38, 0.03, 0.135, 0.64, -0.5, 0.03, 0.125, 0.42, -0.6, 0.03, 0.105]), 6);
  }
  return dist();
}, { step: 0.65 });

// --- haoN: Apawstle V2 ----------------------------------------------------------------------------
// A ghost with fangs for a hem looking out of a studded helmet: big ears on the corners, a gem on the brow,
// a fat paw at either side of the face and a pleated robe underneath.

const apawstleFace = [0, 0.5, 0.56, 0.44, 0.7, 0.06, 0.62, -0.3, 0.52, -0.24, 0.39, -0.5, 0.26, -0.28, 0.14, -0.58, 0, -0.36, -0.2, -0.34, -0.2, 0.5];

model('4be00033', 'haoN', 'Apawstle V2', 'body horn gem stud face eye paw pad robe rib', { stud: 'horn', eye: 'gem', pad: 'stud', robe: 'body', rib: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.18, 1.0, 0.16, 0.2), y * 0.6 + z * 0.8 - 1.16, 0.2), 0);
  if (v < -0.3 || z < 0.45) paint(-1, 8);
  // Pleats of the robe sweep from the middle round to the sides.
  if (v < -0.4) {
    const u = v + 0.62 - 0.24 * ax, i = clamp(round(u / 0.25), -2, 0);
    add(max(wedge(x, y, z, 1.0, 0.16, 1.2, 0.3, 0.24) + 0.07 * min(abs(u - i * 0.25) * 8, 1.2) ** 3, u - 0.13), i & 1 ? 9 : 8);
  }
  // Helmet: a round shell with an arched brow, coming down both sides to the paws.
  const arch = v - 0.38 + 0.8 * x * x;
  add(smax(smax(wedge(x, y, z, 0.96, 0.34, 1.22, 0.42, 0.3), hypot(x * 0.8, (y + 0.06) * 0.95, (z - 0.3) * 0.98) - 0.98, 0.1), -arch, 0.08), 0);
  melt(min(limb(x, y, z, 0, 0.5, 1.12, 0, 0.44, 1.34, 0.14, 0.03), limb(x, y, z, 0, 0.7, 0.8, 0, 0.78, 1.08, 0.13, 0.03)), 0.06, 0);
  if (n > -0.6 && ax > 0.1) {
    // Broad ears filling the back corners, drawn up to a point.
    const q = v - 0.42, p = ax - 0.57 - 0.34 * q, w = 0.45 * (1 - max(q / 0.76, 0) ** 1.6);
    if (q < 0.8) melt(smax(hypot(p, (n - 0.04) * 0.9) * 0.84 - max(w, 0.01) * 0.84 + 0.01 * sin(p * 30) * clamp(w * 5), -q, 0.16), 0.07, 1);
  }
  if (n > 0) {
    // The gem in its setting, two studs to either side.
    raise(disc(x, v - 0.62, 0.25, 0.2), 0.05, 0, 0.05);
    add(egg(x, v - 0.62, n - 0.44, 0.19, 0.145, 0.12), 2);
    add(min(egg(ax - 0.37, v - 0.45, n - 0.49, 0.1, 0.1, 0.09), egg(ax - 0.72, v - 0.12, n - 0.45, 0.1, 0.12, 0.09)), 3);
    const f = poly(ax, v, apawstleFace);
    add(smax(egg(x, v, n - 0.06, 0.78, 0.8, 0.42), max(f, 0.12 - n), 0.05), 4);
    if (material() === 4) {
      carve(max(disc((ax - 0.33) * 0.97 - (v - 0.17) * 0.2, (v - 0.17) * 0.97 + (ax - 0.33) * 0.2, 0.2, 0.12), 0.35 - n), 0.02, 5);
      sink(abs(hypot((ax + 0.04) * 1.5, v + 0.08) - 0.14) - 0.016 + 9 * max(0, abs(v + 0.08) - 0.09), 0.05, 4, 0.02);
    }
    // Paws beside the chin.
    add(egg((ax - 0.7) * 0.97 + (v + 0.4) * 0.22, (v + 0.4) * 0.97 - (ax - 0.7) * 0.22, n - 0.4, 0.33, 0.38, 0.33), 6);
    add(egg(ax - 0.65, v + 0.6, n - 0.65, 0.14, 0.095, 0.09), 7);
    add(min(ball(ax - 0.46, v + 0.5, n - 0.63, 0.065), ball(ax - 0.57, v + 0.4, n - 0.71, 0.065), ball(ax - 0.73, v + 0.4, n - 0.72, 0.065), ball(ax - 0.86, v + 0.5, n - 0.63, 0.065)), 7);
    add(egg(x, v + 0.72, n - 0.36, 0.09, 0.11, 0.09), 2);
  }
  return dist();
}, { step: 0.6 });

// --- KeyLabs Keycaps: Ronin -----------------------------------------------------------------------
// A shaggy bear's head as big as the key: broad muzzle and nose low on the front, two fangs, small eyes close under
// the brim of a wide, low straw hat tied with a knot.

const roninNose = [0, 0.02, 0.2, 0.08, 0.27, -0.01, 0.14, -0.15, 0.05, -0.22, 0.03, -0.34, 0, -0.34, -0.1, -0.34, -0.1, 0.02];

model('d683d591', 'KeyLabs Keycaps', 'Ronin', 'body hat knot eye nose patch muzzle jaw tooth mouth', { patch: 'body', muzzle: 'body', jaw: 'muzzle', tooth: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.95, 0.4, 1.16, 0.3, 0.34), hypot(x * 0.84, y * 0.84, (z - 0.45) * 0.7) - 0.96, 0.2), 0);
  melt(egg(ax - 0.9, y + 0.02, z - 0.88, 0.14, 0.16, 0.18), 0.05, 0);
  if (n > 0) {
    // Cheeks and brows, then the muzzle.
    melt(egg(ax - 0.6, v + 0.42, n - 0.2, 0.36, 0.46, 0.3), 0.12, 0);
    melt(limb(ax, v, n, 0.16, 0.14, 0.44, 0.7, 0.22, 0.28, 0.08, 0.07), 0.08, 0);
    const p = ax - 0.5, q = v + 0.03;
    if (dist() < 0.06) paint(disc(p * 0.85 + q * 0.5, q * 0.85 - p * 0.5, 0.25, 0.17), 5);
    melt(egg(ax - 0.26, v + 0.36, n - 0.46, 0.34, 0.3, 0.33), 0.04, 6);
    melt(limb(x, v, n, 0, 0.26, 0.34, 0, -0.08, 0.6, 0.13, 0.17), 0.08, 0);
    add(smax(poly(ax, v, roninNose) - 0.02, abs(n - 0.6 + 0.3 * v) - 0.26, 0.08), 4);
    add(ball(ax - 0.44, v - 0.02, n - 0.49, 0.115), 3);
    // Lips drawn back over a bearded chin, a fang at each corner.
    carve(egg(x, v + 0.66, n - 0.6, 0.36, 0.08, 0.24), 0.04, 9);
    melt(egg(x, v + 0.86, n - 0.32, 0.34, 0.18, 0.24) - 0.006 * sin(x * 30), 0.08, 7);
    add(limb(ax, v, n, 0.37, -0.54, 0.64, 0.35, -0.8, 0.62, 0.085, 0.025), 8);
  }
  if (material() < 1 && dist() < 0.05) swell(0.014 * sin((ax > 0.9 ? y : x) * 30 + v * 6 * sign(x) + 5 * noise(x * 4, v * 4, n * 4, 5)) * noise(x * 6, v * 9, n * 6, 8));
  // The hat: a low ribbed cone with a frayed rim, drooping at the sides.
  const p = y - 0.52, h = z - 1.14 + 0.1 * x * x, r = hypot(x / 1.12, p / 0.62);
  if (h > -0.4) {
    const a = atan2(p, x);
    add(smax(max((h - 0.4 * (1 - r)) * 0.86 - 0.01 * sin(a * 36), -h - 0.1 + 0.3 * (1 - r)), (r - 1) * 0.6 - 0.012 * sin(a * 25), 0.05), 1);
    add(box(x, p + 0.1, h - 0.38, 0.2, 0.13, 0.11, 0.08), 2);
    if (material() === 2) carve(box(x, p + 0.16, h - 0.47, 0.12, 0.045, 0.1, 0.03), 0.03, 2);
    add(tube(ax, p, h, [0.17, -0.1, 0.34, 0.07, 0.25, -0.28, 0.24, 0.055]), 2);
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#2a1618' } });

// --- T-Lab: Tolaga --------------------------------------------------------------------------------
// Somebody sitting in a bird costume: a big soft hood with a wide window, beak and eyes on top of it, a frilled
// collar, a short feathered body and two feet stuck out in front.

model('5e0b07e0', 'T-Lab', 'Tolaga', 'body face white pupil beak collar feather skirt foot spot cheek ink shine', { collar: 'white', skirt: 'feather', foot: 'beak', spot: 'body', cheek: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const side = ax > abs(y), u = side ? y : x, out = side ? ax : abs(y);
  begin();
  add(wedge(x, y, z, 0.8, 0.26, 0.96, 0.2, 0.26), 6);
  // Overlapping feathers in three rows, the lowest standing on the board.
  if (z < 0.9) {
    const sl = out + 0.35 * z;
    add(egg(every(u, 4, 0.46), z - 0.2, sl - 0.88, 0.29, 0.26, 0.13) * 0.9, 7);
    add(egg(every(u, 5, 0.35), z - 0.4, sl - 0.9, 0.22, 0.22, 0.12) * 0.9, 6);
    add(egg(every(u, 4, 0.39), z - 0.6, sl - 0.88, 0.23, 0.2, 0.1) * 0.9, 6);
  }
  // Hood, as wide as the key and soft all round.
  const hood = smax(smax(box(x, y - 0.04, z - 1.02, 0.95, 0.88, 0.5, 0.4), n - 0.46, 0.3), -0.02 - (v + 0.26 + 0.55 * max(0, -n)), 0.1);
  add(hood, 0);
  const frill = every(x, 5, 0.38), fy = every(y - 0.1, 5, 0.36);
  add(min(egg(frill, v + 0.38, n - 0.46, 0.2, 0.18, 0.1), egg(ax - 0.9, fy, z - 0.66, 0.08, 0.17, 0.16)), 5);
  // Spots down the sides.
  if (material() === 0) paint(min(ball(ax - 0.92, y + 0.12, z - 1.0, 0.11), ball(ax - 0.92, y - 0.2, z - 1.1, 0.12), ball(ax - 0.92, y - 0.1, z - 0.84, 0.1), ball(ax - 0.92, y - 0.46, z - 0.92, 0.11)), 9);
  // Small round eyes on the top corners.
  add(ball(ax - 0.7, v - 0.82, n - 0.32, 0.18), 2);
  if (material() === 2) paint(ball(ax - 0.75, v - 0.82, n - 0.49, 0.11), 3);
  if (n > 0) {
    const w = rect(x, v - 0.23, 0.68, 0.38, 0.26);
    raise(abs(w - 0.03) - 0.05, 0.04, 0, 0.06);
    carve(max(w, 0.32 - n), 0.05, 0);
    add(smax(egg(x, v - 0.23, n - 0.1, 0.86, 0.58, 0.37), w - 0.03, 0.03), 1);
    if (material() === 1) {
      paint(disc(ax - 0.47, v - 0.05, 0.1, 0.08), 10);
      paint(disc(ax - 0.25, v - 0.25, 0.085, 0.145), 11);
      paint(disc(x - (x > 0 ? 0.27 : -0.23), v - 0.32, 0.04, 0.05), 12);
    }
    // Beak, ridged down the middle.
    add(smax(smax(ax * 0.62 + (v - 0.98) * 0.78, 0.66 - v, 0.16), n - 0.7 + 0.5 * ax + 0.5 * ax * ax, 0.14), 4);
    // Feet kicked out in front, wider at the toes.
    add(smax(limb(ax, v, n, 0.46, -0.5, 0.42, 0.64, -0.82, 0.58, 0.09, 0.21), abs(n - 0.52 + 0.35 * (v + 0.66)) - 0.11, 0.06), 8);
  }
  return dist();
}, { step: 0.6, defaults: { ink: '#1e1a1c', pupil: '#1c1a1e', white: '#f4f2ee', shine: '#f8f6f2' } });

// --- Sandun: Jammy --------------------------------------------------------------------------------
// A hamster sculpted into the whole upper half of the key: broad cheeks from side to side, small round ears on the
// back corners, arms folded round a big sunflower seed and feet stuck out beside it.

model('c39c092b', 'Sandun', 'Jammy', 'body ear inner muzzle nose eye belly seed stripe foot hand brow', { ear: 'body', inner: 'muzzle', belly: 'muzzle', seed: 'muzzle', hand: 'body', brow: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.24, 1.06, 0.38, 0.28), 0);
  if (n > -0.2) {
    // Head and cheeks in one soft mass, ears on its corners.
    melt(egg(x, v - 0.5, n - 0.2, 0.8, 0.42, 0.34), 0.12, 0);
    melt(egg(ax - 0.5, v - 0.28, n - 0.28, 0.38, 0.28, 0.26), 0.1, 0);
    const e = hypot(ax - 0.56, v - 0.9) - 0.2, d = n - 0.18;
    add(smax(e, abs(d) - 0.09, 0.07), 1);
    if (d > 0) { carve(max(e + 0.06, 0.04 - d), 0.03, 1); paint(max(e + 0.05, -d), 2); }
  }
  if (n > 0) {
    // Belly and haunches.
    add(egg(x, v + 0.3, n - 0.28, 0.6, 0.38, 0.24), 6);
    melt(egg(ax - 0.7, v + 0.24, n - 0.26, 0.24, 0.32, 0.24), 0.06, 0);
    add(egg((ax - 0.63) * 0.97 + (v + 0.38) * 0.25, (v + 0.38) * 0.97 - (ax - 0.63) * 0.25, n - 0.48, 0.115, 0.24, 0.13), 9);
    melt(limb(ax, v, n, 0.8, 0.12, 0.3, 0.42, -0.02, 0.56, 0.16, 0.12), 0.06, 0);
    add(ball(ax - 0.32, v + 0.03, n - 0.62, 0.095), 10);
    // The seed, ribbed from end to end.
    const q = v + 0.12, w = 0.3 * (1 - 0.45 * smooth(0.05, -0.38, q));
    add(egg(x * (0.3 / w), q, n - 0.52, 0.3, 0.36, 0.26) * 0.8, 7);
    if (material() === 7) paint(-1, abs(abs(x / w) - 0.42) < 0.17 ? 8 : 7);
    // Face.
    add(egg(x, v - 0.38, n - 0.52, 0.21, 0.16, 0.13), 3);
    add(egg(x, v - 0.46, n - 0.63, 0.085, 0.06, 0.055), 4);
    add(ball(ax - 0.29, v - 0.53, n - 0.5, 0.095), 5);
    add(egg((ax - 0.27) * 0.9 - (v - 0.71) * 0.4, (v - 0.71) * 0.9 + (ax - 0.27) * 0.4, n - 0.44, 0.1, 0.055, 0.07), 11);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1b1a1c' } });

// --- Kaphaus: Bocah Seal --------------------------------------------------------------------------
// A laughing seal pup, smooth as a pebble: bead eyes set wide, a broad flat nose, whiskers like a moustache over a
// shallow, open smile.

const sealNose = [0, 0.4, 0.24, 0.4, 0.3, 0.3, 0.22, 0.2, 0.09, 0.15, 0.06, 0.02, 0, 0.01, -0.1, 0.01, -0.1, 0.4];

model('ce165faf', 'Kaphaus', 'Bocah Seal', 'body eye nose whisker mouth lip', { nose: 'body', whisker: 'body', mouth: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.5, 1.08, 0.34, 0.5), 0);
  if (n > 0) {
    melt(egg(x, v + 0.12, n - 0.12, 0.9, 0.84, 0.38), 0.26, 0);
    // Smile: a soft hollow, a full lower lip only where it is deepest.
    const m = smax(disc(x, v + 0.04, 0.4, 0.46), v + 0.06 - 0.3 * x * x, 0.08);
    melt(egg(x, v + 0.54, n - 0.42, 0.34, 0.12, 0.14), 0.12, 5);
    carve(max(m, 0.36 - n), 0.12, 4);
    // Whisker pads, combed outwards and down.
    const p = (ax - 0.46) * 0.96 - (v - 0.05) * 0.28, q = (v - 0.05) * 0.96 + (ax - 0.46) * 0.28 + 0.35 * (ax - 0.46) ** 2;
    melt(egg(p, q, n - 0.42, 0.4, 0.17 - 0.06 * p, 0.2) * 0.9 - (n > 0.4 ? 0.014 * sin(atan2(q, p + 0.62) * 30) * smooth(-0.4, -0.1, p) : 0), 0.07, 3);
    // Furrowed brow and nose.
    if (dist() < 0.06) swell(0.018 * sin((v - 0.6) * 36) * smooth(0.36, 0.2, ax) * smooth(0.44, 0.5, v) * smooth(0.84, 0.76, v));
    raise(poly(ax, v, sealNose), 0.07, 2, 0.07);
    add(ball(ax - 0.66, v - 0.4, n - 0.36, 0.17), 1);
  }
  return dist();
}, { step: 0.65 });

// --- Lo-Ki Caps: Purrtual Reality -----------------------------------------------------------------
// A cat's face filling the soft top of a key, eyes hidden behind a flat glossy headset, paws on the front.

model('e0b322fa', 'Lo-Ki Caps', 'Purrtual Reality', 'body face visor nose muzzle fang paw dot', { face: 'body', muzzle: 'face', paw: 'nose', dot: 'face' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const base = z;
  // The top sinks a little towards the typist.
  z += 0.06 - 0.2 * min(0, y + 0.1);
  add(max(cap(x, y, z, 0.88, 0.24, 0, 1.0) * 0.95, -base), 0);
  // Ears pulled up out of the back corners.
  melt(limb(ax, y, z, 0.5, 0.58, 0.84, 0.79, 0.8, 1.36, 0.27, 0.04), 0.16, 0);
  if (z > 0.7) {
    // Face plate with a soft rim, open towards the ears.
    const plate = rect(x, y - 0.02, 0.74, 0.8, 0.3);
    raise(abs(plate - 0.05) - 0.05, 0.05, 0, 0.08);
    paint(plate, 1);
    if (dist() < 0.05) paint(tri(ax - 0.6, y - 0.62, 0.13), 7);
    // Cheeks, each with a line round it, and the fangs beside them.
    melt(egg(ax - 0.25, y + 0.32, z - 0.94, 0.31, 0.3, 0.14), 0.06, 4);
    sink(max(abs(hypot(ax - 0.27, y + 0.3) - 0.4) - 0.022, y + 0.26), 0.05, 1);
    if (material() === 4) paint(min(disc(ax - 0.2, y + 0.32, 0.045), disc(ax - 0.35, y + 0.36, 0.045), disc(ax - 0.33, y + 0.2, 0.045)), 7);
    add(limb(ax, y, z, 0.6, -0.54, 1.0, 0.66, -0.24, 1.0, 0.08, 0.03), 5);
    // The headset: a flat slab with rounded corners.
    const lens = rect(x, y - 0.3, 0.6, 0.3, 0.13);
    add(smax(lens, abs(z - 1.0 + 0.05 * x * x) - 0.13, 0.07), 2);
    add(smax(tri(x, -0.04 - y, 0.16) - 0.07, abs(z - 1.04) - 0.13, 0.1), 3);
  }
  if (y < 0 && base < 0.75) {
    // Paws at the foot of the front: a pad and four toes each.
    const p = ax - 0.5, q = base - 0.26, o = y + 1.0 - 0.17 * base;
    add(min(egg(p, q, o, 0.19, 0.12, 0.11), ball(abs(p) - 0.095, q - 0.18, o, 0.085), ball(abs(p) - 0.24, q - 0.08, o, 0.08)), 6);
  }
  return dist();
}, { step: 0.7 });

// --- Omega Keycaps: Elephant King -----------------------------------------------------------------
// A weeping, bearded little king zipped into an elephant suit, crown over one ear.

model('98965fc7', 'Omega Keycaps', 'Elephant King', 'body rim inner face lash mouth beard tear crown stitch eye', { rim: 'body', inner: 'body', tear: 'stitch' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.14, 0.4, 0.26), 0);
  // Ears folded down the sides, padded inside.
  const e = disc(y - 0.16, z - 0.82, 0.46, 0.48);
  add(smax(e, abs(ax - 1.0 + 0.12 * (z - 0.8)) - 0.08, 0.08), 0);
  add(smax(e + 0.08, abs(ax - 1.05 + 0.12 * (z - 0.8)) - 0.08, 0.08), 2);
  // Stitching along the back edge and round the foot of the suit.
  if (dist() < 0.12 && z < 0.4) {
    const s = ax > abs(y) ? y : x;
    add(egg(every(s, 5, 0.38), z - 0.16, (ax > abs(y) ? ax : abs(y)) - 0.98, 0.11, 0.045, 0.05), 9);
  }
  if (n > -0.2) {
    const V = v + 0.2, w = disc(x, V, 0.84, 0.6);
    // Row of stitches over the hood.
    const a = atan2(V, ax * 0.72), i = round(a / 0.26);
    if (V > 0 && i > 0 && i < 5) { const c = i * 0.26, px = 1.05 * cos(c), pv = 0.79 * sin(c); raise(rect((ax - px) * sin(c) - (V - pv) * cos(c), (ax - px) * cos(c) + (V - pv) * sin(c), 0.1, 0.035, 0.03), 0.05, 9); }
    melt(hypot(w, n - 0.4) - 0.1, 0.03, 1);
    carve(max(w + 0.05, 0.26 - n), 0.04, 1);
    const q = egg(x, V, n - 0.12, 0.86, 0.62, 0.34);
    add(q, 3);
    // Beard over the lower half of the face, rough all over.
    const top = V + 0.02 + 0.42 * ax * ax;
    add(smax(q - 0.05, top, 0.05), 6);
    if (material() === 6 && dist() < 0.05) swell(0.035 * (noise(x * 13, v * 13, n * 13, 6) - 0.4));
    if (n > 0.2) {
      // Closed eyes drooping outwards, a button nose, tears, and a mouth turned right down.
      raise(min(line(ax, V, 0.2, 0.38, 0.29, 0.26, 0.03), line(ax, V, 0.29, 0.26, 0.42, 0.18, 0.045), line(ax, V, 0.42, 0.18, 0.62, 0.14, 0.03)), 0.03, 4);
      add(ball(x, V - 0.17, n - 0.47, 0.06), 5);
      add(egg((ax - 0.58) * 0.95 - (V + 0.06) * 0.3, (V + 0.06) * 0.95 + (ax - 0.58) * 0.3, n - 0.4, 0.17, 0.12, 0.1), 7);
      const m = hypot(x, (V + 0.36) * 1.1);
      if (V > -0.4) add(min(hypot(m - 0.19, n - 0.5) - 0.07, hypot(m - 0.1, n - 0.5) - 0.06), 5);
      add(ball(ax - 0.17, V + 0.38, n - 0.49, 0.085), 5);
    }
    // Trunk, tusks and button eyes on the brow.
    add(limb(x, v, n, 0, 0.64, 0.36, 0, 0.84, 0.84, 0.2, 0.12), 0);
    if (dist() < 0.05 && ax < 0.24 && n > 0.45) swell(-0.02 * smooth(0.6, 1, cos(n * 34)));
    add(egg(ax - 0.3, v - 0.6, n - 0.46, 0.085, 0.1, 0.09), 9);
    add(ball(ax - 0.27, v - 0.9, n - 0.24, 0.09), 10);
  }
  // Crown with beaded points, perched on one corner.
  const cx = x - 0.58 - 0.2 * (v - 0.8), cy = n - 0.36, cz = v - 0.74, R = hypot(cx, cy);
  if (R < 0.4 && cz > -0.3) {
    const s = PI / 2.5, b = atan2(cy, cx) + 0.3, d = b - s * round(b / s), px = R * cos(d), py = R * sin(d);
    add(smax(abs(R - 0.17 - 0.12 * cz) - 0.05, abs(cz - 0.1) - 0.13, 0.03), 8);
    add(min(limb(px, py, cz, 0.18, 0, 0.18, 0.23, 0, 0.32, 0.06, 0.03), ball(px - 0.24, py, cz - 0.35, 0.06)), 8);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1c1a1e' } });

// --- T-Art Universe: Huskey -----------------------------------------------------------------------
// A panting husky behind an enormous visor, ears in chunky frames, a pod clipped to either side.

const huskeyVisor = [0, 0.6, 0.62, 0.52, 0.86, 0.36, 0.86, 0.1, 0.74, -0.16, 0.36, -0.14, 0.2, -0.02, 0, 0.0, -0.1, 0.0, -0.1, 0.6];
const huskeyEar = [0.24, 0.4, 0.45, 1.16, 0.8, 1.2, 0.98, 0.4];
const huskeyMuff = [0, -0.1, 0.8, -0.14, 0.98, -0.12, 1.16, -0.2, 1.02, -0.27, 1.14, -0.37, 0.98, -0.42, 1.02, -0.52, 0.8, -0.6, 0.4, -0.66, 0, -0.6, -0.2, -0.6, -0.2, -0.1];

model('5cdb4178', 'T-Art Universe', 'Huskey', 'body shell frame inner visor nose tongue paw pod', { paw: 'body', pod: 'frame', inner: 'shell' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.2, 1.1, 0.1, 0.2), z > 0.45 && y > -0.2 ? 1 : 0);
  // Back of the head, with the pods on its sides.
  add(smax(rect(x, v - 0.3, 0.84, 0.42, 0.14), smax(n - 0.34, -0.5 - n, 0.1), 0.1), 1);
  add(smax(disc(v - 0.24, n + 0.02, 0.3, 0.26), abs(ax - 0.92) - 0.12, 0.06), 8);
  if (n > -0.5) {
    const e = poly(ax, v, huskeyEar);
    add(smax(e, abs(n - 0.06) - 0.12, 0.03), 3);
    add(smax(smax(e, -(e + 0.15), 0.03), abs(n - 0.12) - 0.16, 0.04), 2);
  }
  if (n > -0.3) {
    // Fluffy cheeks running out to three tufts, muzzle in the middle.
    add(smax(poly(ax, v, huskeyMuff) - 0.02, abs(n - 0.2) - 0.2 + 0.16 * ax * ax, 0.14), 0);
    melt(egg(ax - 0.29, v + 0.4, n - 0.36, 0.44, 0.29, 0.34), 0.08, 0);
    melt(egg(x, v + 0.2, n - 0.44, 0.24, 0.24, 0.24), 0.08, 0);
    add(smax(poly(ax, v, huskeyVisor) - 0.02, n - 0.54 + 0.24 * ax * ax, 0.09), 4);
    add(smax(egg(x, v + 0.26, n - 0.67, 0.27, 0.2, 0.15), -v - 0.46 + 0.4 * ax, 0.05), 5);
    // Tongue with a crease down it.
    add(smax(rect(x, v + 0.77, 0.19, 0.26, 0.15), abs(n - 0.54 - 0.3 * (v + 0.6)) - 0.08 - 0.05 * smooth(0, 0.08, ax), 0.05), 6);
    add(egg(ax - 0.8, v + 0.76, n - 0.24, 0.27, 0.24, 0.27), 7);
    if (material() === 7 && dist() < 0.05 && v < -0.68) swell(-0.035 * smooth(0.035, 0, abs(abs(ax - 0.8) - 0.09)));
  }
  return dist();
}, { step: 0.6 });

// --- KBK-KWK: WARus II ---------------------------------------------------------------------------
// A walrus with a high smooth forehead: a brow of soft folds, deep eyes halfway down, and a bristly moustache in two
// fat lobes that runs to the foot of the key. A small flower sits on one corner.

model('a7b7ff28', 'KBK-KWK', 'WARus II', 'body eye', { eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.12, 0.36, 0.36), 0);
  // Moustache, combed down and outwards, ending in a ragged hem on the desk.
  if (n > -0.4 && v < 0.2) {
    melt(tube(ax, v, n, [0.28, -0.42, 0.42, 0.24, 0.45, -0.62, 0.32, 0.42, 0.58, -0.84, 0.08, 0.41]), 0.06, 0);
    if (dist() < 0.05) swell(smooth(-0.32, -0.55, v) * 0.034 * sin(atan2(ax - 0.05, 0.1 - v) * 28 + 5 * noise(x * 3, v * 3, 1, 3)) * (0.6 + 0.4 * sin(v * 15 + 7 * noise(x * 4, v * 4, 2, 5))));
    carve(limb(ax, v, n, 0, -0.5, 0.78, 0, -1.2, 0.5, 0.03, 0.08), 0.08, 0);
  }
  if (n > 0) {
    // Brow: one big fold that dips over the nose, softer ones above it, bags under the eyes.
    melt(tube(ax, v, n, [0, 0.02, 0.42, 0.1, 0.16, 0.06, 0.43, 0.11, 0.38, 0.17, 0.4, 0.12, 0.62, 0.17, 0.32, 0.12, 0.88, 0.0, 0.16, 0.1]), 0.1, 0);
    melt(tube(ax, v, n, [0, 0.27, 0.37, 0.06, 0.2, 0.32, 0.36, 0.07, 0.44, 0.41, 0.31, 0.07, 0.7, 0.4, 0.2, 0.05]), 0.08, 0);
    melt(ring(ax - 0.48, v + 0.16, n - 0.42, 0.23, 0.06), 0.1, 0);
    // Deep round sockets with something flat at the bottom.
    carve(egg(ax - 0.48, v + 0.16, n - 0.54, 0.18, 0.17, 0.3), 0.04, 0);
    add(egg(ax - 0.48, v + 0.16, n - 0.28, 0.18, 0.17, 0.06), 1);
    // Bone nose with two slits.
    melt(egg(x, v + 0.17, n - 0.42, 0.18, 0.2, 0.19), 0.08, 0);
    carve(limb(ax, v, n, 0.06, -0.14, 0.66, 0.09, -0.28, 0.62, 0.035, 0.045), 0.02, 0);
  }
  // The flower on the corner: five fat petals round a bud.
  if (x > 0 && z > 0.8) {
    const p = x - 0.45, q = y - 0.46, t = z - 1.09, r = hypot(p, q), s = (2 * PI) / 5;
    let a = atan2(q, p) + 0.4;
    a -= s * round(a / s);
    if (r < 0.5) { melt(egg(r * cos(a) - 0.16, r * sin(a), t, 0.16, 0.13, 0.11), 0.02, 0); melt(ball(p, q, t - 0.07, 0.09), 0.02, 0); }
  }
  return dist();
}, { step: 0.6 });

// --- Suited Up Keycaps: Cavalier -----------------------------------------------------------------
// The chess knight lying on a square plinth, nose in the near corner, mane blown over the far side.

const CAVALIER_MANE = [-0.76, 0.42, 0.56, 0.13, -0.66, 0.64, 0.64, 0.2, -0.42, 0.84, 0.68, 0.19, -0.05, 0.9, 0.74, 0.21, 0.36, 0.8, 0.78, 0.25, 0.68, 0.5, 0.74, 0.26, 0.82, 0.12, 0.66, 0.23, 0.86, -0.3, 0.58, 0.15];

model('e4c95ea0', 'Suited Up Keycaps', 'Cavalier', 'body base mane eye muzzle ear', { base: 'body', mane: 'body', muzzle: 'body', ear: 'mane', eye: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.95, 0.05, 0, 0.44), 1);
  if (z > 0.3) {
    // Neck, sawn off square at the bottom.
    add(smax(smin(egg(x - 0.52, y + 0.2, z - 0.52, 0.42, 0.86, 0.34), limb(x, y, z, 0.1, 0.5, 0.6, 0.54, -0.7, 0.52, 0.34, 0.38), 0.1), -0.88 - y, 0.05), 0);
    // Head: skull, long nose, round cheek.
    melt(tube(x, y, z, [-0.28, 0.46, 0.72, 0.32, -0.42, 0.0, 0.84, 0.28, -0.5, -0.56, 0.78, 0.22]), 0.06, 0);
    melt(egg(x - 0.04, y - 0.06, z - 0.76, 0.42, 0.45, 0.33), 0.06, 0);
    melt(limb(x, y, z, -0.64, 0.3, 0.9, -0.68, -0.5, 0.84, 0.13, 0.12), 0.08, 0);
    // Muzzle with flared nostrils and a lip.
    melt(egg(x + 0.48, y + 0.76, z - 0.68, 0.36, 0.23, 0.3), 0.08, 0);
    melt(limb(x, y, z, -0.3, -0.68, 0.86, -0.2, -0.84, 0.74, 0.13, 0.1), 0.05, 0);
    melt(limb(x, y, z, -0.64, -0.68, 0.86, -0.7, -0.8, 0.78, 0.1, 0.08), 0.05, 0);
    carve(egg(x + 0.24, y + 0.71, z - 0.97, 0.075, 0.09, 0.09), 0.03, 0);
    carve(egg(x + 0.68, y + 0.71, z - 0.95, 0.06, 0.075, 0.09), 0.03, 0);
    carve(tube(x, y, z, [-0.78, -0.92, 0.7, 0.02, -0.46, -0.95, 0.78, 0.03, -0.16, -0.82, 0.58, 0.03]), 0.03, 0);
    paint(max(y + 0.66 + 0.25 * (x + 0.5), 0.45 - z, x - 0.02), 4);
    // Cheekbone, brow and eye.
    melt(tube(x, y, z, [-0.62, 0.36, 1.06, 0.06, -0.44, 0.36, 1.13, 0.07, -0.26, 0.22, 1.1, 0.05]), 0.06, 0);
    carve(egg(x + 0.46, y - 0.2, z - 1.17, 0.17, 0.12, 0.12), 0.04, 0);
    add(egg(x + 0.45, y - 0.2, z - 1.05, 0.12, 0.09, 0.09), 3);
    melt(limb(x, y, z, -0.36, 0.06, 1.06, -0.36, -0.32, 0.96, 0.05, 0.04), 0.07, 0);
    // Mane in locks.
    const m = tube(x, y, z, CAVALIER_MANE);
    if (m < 0.12) {
      const a = atan2(y - 0.05, x - 0.05), r = hypot(x - 0.05, y - 0.05);
      add(m - 0.03 * sin(a * 11 - r * 13 + 4 * noise(x * 3, y * 3, 1, 4)) - 0.014 * sin(a * 29 - r * 24 + 5 * noise(x * 4, y * 4, 2, 6)), 2);
    }
    add(smax(limb(x, y, z, -0.24, 0.66, 0.92, -0.32, 0.96, 1.0, 0.14, 0.04), -limb(x, y, z, -0.24, 0.7, 1.05, -0.32, 0.92, 1.1, 0.07, 0.02), 0.03), 5);
  }
  return dist();
}, { step: 0.55, defaults: {} });

// --- Suited Up Keycaps: Snapjaw ------------------------------------------------------------------
// A snapping turtle: a domed shell of plates with short spikes covers the key, the head pokes out of its thick
// collar at the front, and two heavy forelegs with claws stand on the near corners.

const SNAPJAW_SPIKES = [[0, 0.4, 1.26, 0, 0.44, 1.48], [0.5, 0.26, 1.1, 0.58, 0.3, 1.28], [0.5, 0.74, 0.92, 0.58, 0.86, 1.06], [0.82, 0.06, 0.78, 0.96, 0.06, 0.9], [0, 0.94, 0.76, 0, 1.06, 0.88]];

model('5bfb0959', 'Suited Up Keycaps', 'Snapjaw', 'body shell head eye spike foot', { shell: 'body', head: 'body', spike: 'shell', foot: 'body', eye: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.9, 0.12, 0, 0.5), 0);
  // Shell, cut into plates: one on top, a ring of six, a ring of ten.
  const q = y - 0.12, R = square(x, q * 1.06), h = max(z - 0.22, 0), s = max((hypot(R / 1.0, h / 1.14) - 1) * 0.86, 0.2 - z);
  melt(s, 0.05, 1);
  if (s < 0.06 && material() === 1) {
    const t = hypot(x, q), a = abs(atan2(x, q)), e = atan2(h, t);
    const cut = (w) => { const i = (a / w + 0.5) % 1; return min(i, 1 - i) * w * t; };
    swell(-0.05 * smooth(0.055, 0.01, min(abs(e - 1.16) * 1.1, abs(e - 0.6), e > 1.16 ? 9 : e > 0.6 ? cut(PI / 3) : cut(PI / 5))));
  }
  for (const p of SNAPJAW_SPIKES) melt(limb(ax, y, z, p[0], p[1], p[2], p[3], p[4], p[5], 0.17, 0.04), 0.05, 4);
  if (n > 0) {
    // The hole the neck comes out of, with a thick segmented rim.
    const m = n - 0.1, w = v - 0.06, a = atan2(ax, w), r = hypot(x, w);
    carve(egg(x, v - 0.05, m - 0.86, 0.51, 0.54, 0.46), 0.03, 1);
    const rim = hypot(r - 0.57, m - 0.58 + 0.16 * (1 - cos(a)) * 0.5) - 0.1;
    melt(max(rim - 0.012 * abs(sin(a * 7)), a - 1.8), 0.05, 1);
    // Head: broad, flat on top, with a beak and a wide sour smile.
    add(egg(x, v + 0.02, m - 0.62, 0.48, 0.46, 0.42), 2);
    melt(egg(x, v - 0.18, m - 0.74, 0.38, 0.19, 0.2), 0.05, 2);
    melt(egg(x, v - 0.02, m - 0.88, 0.21, 0.13, 0.15), 0.06, 2);
    carve(tube(ax, v, m, [0, -0.17, 1.02, 0.045, 0.12, -0.1, 1.0, 0.045, 0.24, -0.14, 0.92, 0.05, 0.38, 0.0, 0.8, 0.055]), 0.02, 2);
    melt(limb(ax, v, m, 0, -0.25, 0.93, 0.18, -0.24, 0.87, 0.06), 0.05, 2);
    carve(ball(ax - 0.05, v - 0.05, m - 1.03, 0.025), 0.02, 2);
    carve(egg(ax - 0.22, v - 0.17, m - 0.94, 0.11, 0.085, 0.1), 0.03, 2);
    add(egg(ax - 0.22, v - 0.165, m - 0.88, 0.09, 0.07, 0.07), 3);
    melt(limb(ax, v, m, 0.09, 0.26, 0.9, 0.32, 0.29, 0.78, 0.04, 0.05), 0.05, 2);
    // Upper arms tucked in under the shell, bars of the belly plate between them.
    add(tube(ax, v, n, [0.84, -0.18, 0.3, 0.16, 0.68, -0.38, 0.5, 0.16, 0.44, -0.44, 0.58, 0.1]), 0);
    add(limb(ax, v, n, 0, -0.64, 0.52, 0.36, -0.62, 0.52, 0.09), 0);
    melt(limb(ax, v, n, 0, -0.84, 0.4, 0.4, -0.82, 0.4, 0.09), 0.03, 0);
  }
  // Forelegs: a round knee over a thick foot with claws.
  if (y < 0) {
    add(egg(ax - 0.72, y + 0.74, z - 0.52, 0.27, 0.27, 0.28), 0);
    add(limb(ax, y, z, 0.76, -0.82, 0.32, 0.78, -0.88, 0.12, 0.22, 0.21), 5);
    add(limb(abs(abs(ax - 0.78) - 0.08) - 0.055, y, z, 0, -1.02, 0.18, 0, -1.08, 0.06, 0.075, 0.05), 5);
  }
  return dist();
}, { step: 0.65 });

// --- Suited Up Keycaps: Infernus -----------------------------------------------------------------
// A big scowling skull set flat into a block of flame: round eyes bulging under heavy brows, a row of upper teeth, and
// the bottom teeth left behind on their own in the fire.

model('fd5b8234', 'Suited Up Keycaps', 'Infernus', 'body skull brow eye jaw teeth hole', { skull: 'body', brow: 'skull', jaw: 'skull', teeth: 'jaw', hole: 'skull', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.02, 0.34, 0.2), 0);
  if (dist() < 0.12) {
    // Flames licking up and round the sides.
    const w = v * 13 - 6 * ax * ax + 6 * noise(x * 2.2, v * 2.2, n * 2.2, 3);
    swell((0.03 * sin(w) + 0.012 * sin(w * 2.3 + 2)) * smooth(-1.02, -0.75, v) * smooth(1.3, 1.0, hypot(x, y)));
  }
  if (n > 0) {
    // Cranium up to the back edge, brow, and cheekbones that end in a hard corner.
    melt(egg(x, v - 0.4, n - 0.2, 0.77, 0.6, 0.46), 0.05, 1);
    melt(box(x, v - 0.02, n - 0.34, 0.74, 0.34, 0.2, 0.14), 0.1, 1);
    melt(tube(ax, v, n, [0.38, -0.24, 0.46, 0.12, 0.66, -0.2, 0.38, 0.12, 0.74, -0.32, 0.32, 0.07]), 0.05, 1);
    carve(egg(ax - 0.62, v + 0.58, n - 0.42, 0.26, 0.2, 0.5), 0.04, 0);
    // Sockets with round eyes bulging out of them.
    carve(egg(ax - 0.35, v + 0.0, n - 0.64, 0.25, 0.21, 0.24), 0.06, 6);
    melt(tube(ax, v, n, [0.08, 0.06, 0.62, 0.08, 0.3, 0.27, 0.62, 0.12, 0.55, 0.26, 0.52, 0.11, 0.7, 0.06, 0.4, 0.07]), 0.06, 2);
    add(ball(ax - 0.34, v + 0.0, n - 0.51, 0.165), 3);
    // Nose hole, bridge with frown lines.
    melt(limb(x, v, n, 0, 0.12, 0.6, 0, -0.1, 0.66, 0.08, 0.09), 0.06, 1);
    carve(limb(ax, v, n, 0.05, 0.18, 0.72, 0.1, 0.46, 0.68, 0.025, 0.02), 0.04, 1);
    // Upper jaw pushed forward, a row of blunt teeth along it.
    melt(egg(x, v + 0.33, n - 0.42, 0.42, 0.28, 0.3), 0.07, 4);
    carve(max(poly(ax, v, [0, -0.05, 0.12, -0.25, 0.06, -0.31, 0, -0.26]), 0.48 - n), 0.03, 6);
    const e = every(x, 6, 0.135);
    melt(egg(e, v + 0.52 - 0.3 * x * x, n - 0.58 + 0.6 * x * x, 0.076, 0.13, 0.12), 0.02, 4);
    carve(tube(ax, v, n, [0, -0.71, 0.44, 0.07, 0.4, -0.65, 0.38, 0.05]), 0.05, 0);
    // The bottom row, sitting in the fire on its own.
    add(egg(every(x, 5, 0.14), v + 0.86 - 0.3 * x * x, n - 0.38 + 0.45 * x * x, 0.08, 0.115, 0.13), 5);
  }
  return dist();
}, { step: 0.6 });

// --- Suited Up Keycaps: Duke v2 ------------------------------------------------------------------
// A pug wearing the keycap as a studded coat: folded ears, a rope of skin over the nose, and a long face.

const DUKE_BLAZE = [0, 0.24, 0.1, 0.3, 0.14, 0.5, 0.26, 0.74, 0.12, 0.78, 0.04, 0.86, 0, 0.84];

model('c3dcdfd2', 'Suited Up Keycaps', 'Duke v2', 'body base ear eye nose muzzle blaze lip', { base: 'body', ear: 'body', nose: 'body', muzzle: 'body', blaze: 'body', eye: 'nose', lip: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.12, 1.06, 0.3, 0.16), 1);
  // Studs along the hem.
  if (z < 0.4) {
    const e = abs(x) > abs(y) ? every(y, 6, 0.32) : every(x, 6, 0.32), q = max(ax, abs(y));
    add(ball(e, q - 0.96, z - 0.17, 0.055), 1);
  }
  if (n > -0.2) {
    // Head: square and heavy, cheeks wider than the forehead.
    melt(smax(egg(x, v - 0.02, n - 0.12, 0.92, 0.98, 0.56), n - 0.62, 0.2), 0.05, 0);
    melt(egg(ax - 0.5, v + 0.3, n - 0.24, 0.4, 0.42, 0.36), 0.12, 0);
    // Forehead creases running down to the bridge.
    if (v > 0.2 && dist() < 0.06) swell(0.025 * sin(atan2(ax, v - 0.05) * 15) * smooth(0.3, 0.45, v) * smooth(0.6, 0.35, ax));
    // Ears folded forward over the top corners.
    melt(smax(egg((ax - 0.76) * 0.9 + (v - 0.62) * 0.3, (v - 0.62) * 0.95 - (ax - 0.76) * 0.3, n - 0.3, 0.17, 0.28, 0.13), 0.24 - n - 0.4 * (ax - 0.76), 0.06), 0.02, 2);
    // Eyes in creased lids.
    carve(egg(ax - 0.52, v - 0.21, n - 0.65, 0.2, 0.16, 0.18), 0.05, 0);
    melt(ring(ax - 0.52, (v - 0.21) * 1.15, n - 0.55, 0.17, 0.045), 0.04, 0);
    add(ball(ax - 0.52, v - 0.21, n - 0.49, 0.145), 3);
    melt(limb(ax, v, n, 0.3, 0.33, 0.62, 0.62, 0.41, 0.48, 0.05, 0.05), 0.05, 0);
    // Muzzle: two flews hanging from the nose, turned down, with the corners tucked up.
    melt(egg(x, v + 0.58, n - 0.4, 0.6, 0.25, 0.28), 0.05, 5);
    carve(tube(ax, v, n, [0, -0.4, 0.76, 0.08, 0.34, -0.56, 0.68, 0.085, 0.62, -0.67, 0.53, 0.07, 0.77, -0.54, 0.38, 0.05]), 0.02, 7);
    melt(tube(ax, v, n, [0, -0.14, 0.6, 0.21, 0.32, -0.24, 0.58, 0.24, 0.56, -0.4, 0.47, 0.18, 0.69, -0.45, 0.38, 0.1]), 0.015, 5);
    carve(limb(x, v, n, 0, -0.08, 0.82, 0, -0.34, 0.8, 0.025), 0.03, 5);
    // The rope of skin over the nose, then the nose.
    melt(tube(ax, v, n, [0, 0.14, 0.78, 0.07, 0.2, 0.08, 0.76, 0.07, 0.44, -0.02, 0.66, 0.06, 0.66, -0.12, 0.5, 0.04]), 0.03, 5);
    add(egg(x, v - 0.03, n - 0.82, 0.16, 0.1, 0.1), 4);
    carve(ball(ax - 0.075, v - 0.0, n - 0.92, 0.035), 0.02, 4);
    if (material() === 0) paint(poly(ax, v + 0.05 * noise(x * 9, v * 9, 1, 3), DUKE_BLAZE), 6);
  }
  return dist();
}, { step: 0.65, defaults: {} });

// --- Simulacra Caps: Greasy Bear -----------------------------------------------------------------
// A bear's big soft head filling the whole key, small ears and eyes, a round snout, and a salmon clamped crosswise in
// its mouth at the foot of the front.

model('228de962', 'Simulacra Caps', 'Greasy Bear', 'body ear snout nose eye fish tail', { ear: 'body', snout: 'body', nose: 'snout', eye: 'body', fish: 'body', tail: 'fish' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.24, 1.1, 0.34, 0.3), 0);
  if (n > -0.4) {
    melt(egg(x, v - 0.02, n - 0.1, 0.95, 0.95, 0.46), 0.12, 0);
    melt(egg(ax - 0.4, v - 0.42, n - 0.34, 0.36, 0.26, 0.2), 0.16, 0);
    // Soft fur combed away from the face.
    if (dist() < 0.06) {
      const a = atan2(ax, v + 1.1 - 0.5 * ax), r = hypot(x, v);
      swell(smooth(0.4, 0.66, r) * smooth(0.05, 0.4, z) * 0.012 * sin(a * 30 + 7 * noise(x * 2.4, v * 2.4, n * 2.4, 4)));
    }
    // Small ears at the top corners.
    add(smax(hypot(ax - 0.8, v - 0.8) - 0.18, abs(n - 0.02) - 0.1, 0.08), 1);
    carve(egg(ax - 0.79, v - 0.78, n - 0.17, 0.1, 0.1, 0.1), 0.03, 1);
  }
  if (n > 0) {
    // Small eyes squeezed under a soft scowl.
    carve(egg(ax - 0.37, v - 0.08, n - 0.72, 0.2, 0.13, 0.28), 0.05, 0);
    add(egg((ax - 0.37) * 0.95 + (v - 0.08) * 0.3, (v - 0.08) * 0.95 - (ax - 0.37) * 0.3, n - 0.5, 0.14, 0.095, 0.09), 4);
    melt(tube(ax, v, n, [0.12, 0.12, 0.58, 0.07, 0.36, 0.27, 0.58, 0.09, 0.66, 0.26, 0.42, 0.08]), 0.08, 0);
    carve(limb(x, v, n, 0, 0.2, 0.66, 0, 0.8, 0.5, 0.03, 0.02), 0.09, 0);
    // Snout, thick at the root, straight at you.
    melt(limb(x, v, n, 0, -0.1, 0.42, 0, -0.27, 0.77, 0.32, 0.245), 0.12, 2);
    melt(limb(ax, v, n, 0, -0.34, 0.7, 0.2, -0.56, 0.58, 0.2, 0.2), 0.08, 2);
    add(egg(x, v + 0.22, n - 0.94, 0.215, 0.18, 0.1), 3);
    carve(egg(ax - 0.085, v + 0.23, n - 1.02, 0.055, 0.065, 0.08), 0.015, 3);
    // The catch, with its tail hanging over the edge.
    const w = v + 0.17;
    add(tube(x, w, n, [-0.95, -0.44, 0.44, 0.09, -0.68, -0.54, 0.56, 0.2, -0.2, -0.61, 0.66, 0.25, 0.3, -0.58, 0.62, 0.22, 0.7, -0.48, 0.5, 0.15, 0.9, -0.45, 0.42, 0.1]), 5);
    if (material() === 5 && dist() < 0.04) swell(-0.03 * smooth(0.035, 0.0, abs(x + 0.54 - 1.6 * (w + 0.55) * (w + 0.55))) - 0.02 * smooth(0.03, 0, abs(w + 0.56 - 0.14 * x)) * smooth(-0.5, -0.4, x) - 0.04 * smooth(0.05, 0.02, hypot(x + 0.74, w + 0.46)));
    melt(slab(poly(x, w, [-0.16, -0.76, 0.34, -0.72, 0.24, -0.98, 0.02, -0.84]), n, 0.4, 0.58, 0.04), 0.03, 5);
    add(tube(x, w, n, [0.88, -0.43, 0.42, 0.11, 1.03, -0.51, 0.36, 0.11, 1.09, -0.72, 0.24, 0.06]), 6);
  }
  return dist();
}, { step: 0.55 });

// --- Hunger Work Studio: Grizzlekey Bear ---------------------------------------------------------
// A grizzly's head sitting on a tall plain key: a broad skull with round ears at its corners, small eyes deep under a
// wrinkled brow, a long square snout that reaches out over the front edge with the mouth shut and turned down, and
// ragged cheek fur that hangs over the sides.

/** Locks of cheek fur, right half: root, bend and point, each with its thickness. */
const GRIZZLE_LOCKS = [
  [0.46, -0.32, 1.12, 0.2, 0.6, -0.42, 0.92, 0.15, 0.66, -0.42, 0.72, 0.05], [0.6, -0.2, 1.1, 0.2, 0.76, -0.24, 0.86, 0.15, 0.81, -0.18, 0.62, 0.05],
  [0.62, 0.02, 1.1, 0.2, 0.78, 0.0, 0.82, 0.15, 0.83, 0.08, 0.56, 0.05], [0.62, 0.24, 1.1, 0.2, 0.78, 0.27, 0.86, 0.15, 0.81, 0.36, 0.63, 0.05],
  [0.56, 0.44, 1.1, 0.2, 0.7, 0.54, 0.86, 0.15, 0.73, 0.62, 0.66, 0.05], [0.36, 0.52, 1.1, 0.2, 0.42, 0.72, 0.88, 0.15, 0.44, 0.8, 0.7, 0.05],
  [0.12, 0.54, 1.1, 0.2, 0.15, 0.74, 0.86, 0.15, 0.16, 0.82, 0.66, 0.05],
];

model('93cbb8d5', 'Hunger Work Studio', 'Grizzlekey Bear', 'body head nose hollow', { head: 'body', nose: 'head', hollow: 'head' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.66, 0.08, 0, 0.98), 0);
  if (z < 0.3) return dist();
  // The skull: the forehead slopes back, the crown falls away behind the ears.
  let h = smax(box(x, y - 0.1, z - 1.1, 0.74, 0.6, 0.6, 0.36), max((z - 1.42) * 0.7 - (y + 0.46) * 0.7, (z - 1.62) * 0.88 + (y - 0.05) * 0.47), 0.16);
  for (const l of GRIZZLE_LOCKS) h = smin(h, tube(ax, y, z, l), 0.07);
  if (h < 0.08) {
    // Fur in long grooves that fan out from the nose, over the skull and down the cheeks.
    const a = atan2(z - 1.0, ax), g = noise(x * 2.5, y * 2.5, z * 2.5, 5);
    h -= (0.013 + 0.01 * smooth(1.35, 1.1, z)) * smooth(0.3, 0.55, hypot(ax, z - 1.12)) * sin((y > 0.45 ? ax * 26 : a * 15 + 5 * y) + 6 * g);
  }
  add(h, 1);
  // Round ears on the corners of the skull, open to the front.
  if (z > 1.1) {
    melt(smax(hypot(ax - 0.69, z - 1.62) - 0.25, abs(y - 0.12) - 0.15, 0.16), 0.08, 1);
    carve(egg(ax - 0.7, y + 0.04, z - 1.64, 0.16, 0.13, 0.16), 0.04, 1);
  }
  if (y < 0) {
    // Heavy brow, the folds that run up from between the eyes, and small eyes in deep sockets.
    melt(tube(ax, y, z, [0.12, -0.45, 1.36, 0.1, 0.32, -0.46, 1.44, 0.1, 0.5, -0.38, 1.38, 0.07]), 0.06, 1);
    carve(tube(ax, y, z, [0.03, -0.54, 1.4, 0.035, 0.1, -0.36, 1.6, 0.03]), 0.05, 1);
    carve(tube(ax, y, z, [0.2, -0.5, 1.55, 0.03, 0.36, -0.3, 1.66, 0.025]), 0.04, 1);
    melt(tube(ax, y, z, [0.3, -0.5, 1.05, 0.1, 0.52, -0.4, 1.08, 0.12]), 0.08, 1);
    carve(egg(ax - 0.37, y + 0.56, z - 1.24, 0.15, 0.17, 0.12), 0.04, 3);
    add(ball(ax - 0.36, y + 0.46, z - 1.23, 0.105), 1);
    // The snout: one thick square bar, a little wider at the end, that reaches out past the key.
    const a = -(y + 0.3) * 0.96 - (z - 1.22) * 0.28, b = (z - 1.22) * 0.96 - (y + 0.3) * 0.28;
    melt(box(x, a - 0.28, b + 0.04, 0.23 + 0.06 * a, 0.44, 0.19, 0.13), 0.08, 1);
    if (dist() < 0.05 && a < 0.5) swell(-0.014 * smooth(0.05, 0, abs(b - 0.1 + 0.25 * a - 0.06)) * smooth(0.2, 0.26, ax));
    // Muzzle and chin under it.
    melt(egg(ax - 0.12, y + 0.8, z - 0.9, 0.2, 0.32, 0.17), 0.05, 1);
    melt(tube(ax, y, z, [0, -0.94, 0.68, 0.1, 0.2, -0.84, 0.64, 0.09]), 0.05, 1);
    // Nose pad, its nostrils looking up at the player.
    add(egg(x, y + 0.98, z - 1.0, 0.25, 0.18, 0.17), 2);
    carve(egg(ax - 0.12, y + 1.14, z - 1.03, 0.07, 0.13, 0.075), 0.02, 3);
    // The mouth: shut, and turned down at the corners.
    carve(tube(ax, y, z, [0, -1.1, 0.79, 0.035, 0.15, -1.06, 0.79, 0.04, 0.29, -0.92, 0.68, 0.05, 0.33, -0.8, 0.56, 0.03]), 0.02, 3);
  }
  return dist();
}, { step: 0.6 });

// --- Simulacra Caps: Geekrilla -------------------------------------------------------------------
// A gorilla in a turned-up cap that says GEEK, roaring: one huge round mouth takes the lower half of the front.

// Strokes as x, y, x, y in a cell that runs 0…1 across and −1…1 up.
const GEEKRILLA_G = [0.95, 1, 0.2, 1, 0.2, 1, 0, 0.7, 0, 0.7, 0, -0.7, 0, -0.7, 0.2, -1, 0.2, -1, 1, -1, 1, -1, 1, -0.35, 1, -0.35, 0.7, -0.35];
const GEEKRILLA_E = [1, 1, 0, 1, 0, 1, 0, -1, 0, -1, 1, -1, 0, 0, 0.85, 0], GEEKRILLA_K = [0, 1, 0, -1, 1, 1, 0, 0, 0, 0, 1, -1];
const GEEKRILLA_WORD = [GEEKRILLA_G, GEEKRILLA_E, GEEKRILLA_E, GEEKRILLA_K];
const geekrillaWord = (p, q) => {
  let d = 9;
  const i = clamp(floor((p + 0.5) / 0.25), 0, 3), g = GEEKRILLA_WORD[i], u = p + 0.5 - i * 0.25 - 0.05;
  for (let k = 0; k < g.length; k += 4) d = min(d, line(u, q, g[k] * 0.155, g[k + 1] * 0.115, g[k + 2] * 0.155, g[k + 3] * 0.115, 0.024));
  return d;
};

model('30d08538', 'Simulacra Caps', 'Geekrilla', 'body face hat letter eye mouth tongue teeth ear lip', { face: 'body', hat: 'body', letter: 'hat', mouth: 'body', tongue: 'eye', teeth: 'lip', ear: 'body', eye: 'body', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.08, 0.22, 0.26), 0);
  // Soft fur running back from the face.
  if (dist() < 0.05) {
    const a = atan2(ax, v + 0.3), r = hypot(x, v + 0.3);
    swell(0.013 * sin(a * 27 + 5 * noise(x * 3, v * 3, n * 3, 4)) * smooth(0.4, 0.6, r) * smooth(0.02, 0.3, z));
  }
  if (n > -0.2) {
    // Ears, the crown of the cap, and its strap coming round over them.
    add(smax(hypot((ax - 0.86) * 1.2, v - 0.04) - 0.2, abs(n - 0.24) - 0.1, 0.08), 8);
    carve(egg(ax - 0.87, v - 0.04, n - 0.38, 0.09, 0.12, 0.1), 0.03, 8);
    melt(egg(x, v - 0.6, n - 0.12, 0.66, 0.4, 0.4), 0.05, 2);
    melt(limb(ax, v, n, 0.55, 0.52, 0.26, 0.86, 0.42, 0.08, 0.1, 0.1), 0.03, 2);
    melt(ring(ax - 0.82, v - 0.46, n - 0.18, 0.08, 0.045), 0.02, 2);
    // Face: hard brow, bridge, cheeks.
    melt(egg(x, v - 0.02, n - 0.24, 0.66, 0.52, 0.42), 0.08, 1);
    melt(tube(ax, v, n, [0.04, 0.17, 0.66, 0.08, 0.3, 0.28, 0.66, 0.1, 0.62, 0.28, 0.44, 0.08]), 0.06, 1);
  }
  if (n > 0) {
    carve(egg(ax - 0.36, v - 0.1, n - 0.74, 0.19, 0.115, 0.2), 0.04, 1);
    add(egg((ax - 0.36) * 0.96 + (v - 0.09) * 0.25, (v - 0.09) * 0.96 - (ax - 0.36) * 0.25, n - 0.56, 0.14, 0.085, 0.09), 4);
    melt(limb(ax, v, n, 0.3, -0.06, 0.62, 0.6, 0.0, 0.42, 0.06, 0.05), 0.07, 1);
    // Wide flat nose.
    melt(egg(ax - 0.14, v + 0.04, n - 0.74, 0.17, 0.11, 0.14), 0.05, 1);
    melt(limb(x, v, n, 0, 0.18, 0.64, 0, 0.0, 0.78, 0.08, 0.1), 0.06, 1);
    carve(egg(ax - 0.13, v + 0.045, n - 0.87, 0.08, 0.055, 0.06), 0.02, 1);
    // The roar: a muzzle that ends in one round lip, open to the back.
    melt(limb(x, v, n, 0, -0.44, 0.24, 0, -0.59, 0.62, 0.58, 0.48), 0.08, 9);
    carve(egg(x, v + 0.62, n - 0.84, 0.4, 0.4, 0.52), 0.03, 5);
    add(hypot(hypot(x, v + 0.6) - 0.46, n - 0.76) - 0.085, 9);
    add(egg(every(x, 5, 0.145), v + 0.31 + 0.8 * x * x, n - 0.8 + 0.4 * x * x, 0.095, 0.14, 0.11), 7);
    add(tube(x, v, n, [0, -0.54, 0.42, 0.15, 0, -0.74, 0.62, 0.18, 0, -0.88, 0.7, 0.14]), 6);
    // The brim, turned up: straight along the brow, arched over the top, with the word cut into it.
    const w = v - 0.47, t = n - 0.58 + 0.12 * w;
    add(smax(smax(rect(x, w - 0.2 + 0.28 * x * x, 0.66, 0.23, 0.18), 0.02 - w - 0.1 * x * x, 0.05), abs(t) - 0.1, 0.05), 2);
    if (t > 0.03 && material() === 2) carve(max(geekrillaWord(x, w - 0.2 + 0.14 * x * x), 0.03 - t), 0.012, 3);
  }
  return dist();
}, { step: 0.55 });

// --- Monstera Keycaps: Masai ---------------------------------------------------------------------
// A big cat's mask set into a block of mane: ears out at the corners, eyes narrowed, two teeth over the lip.

const MASAI_FACE = [0, 0.34, 0.14, 0.5, 0.42, 0.6, 0.6, 0.36, 0.58, 0.06, 0.64, -0.16, 0.5, -0.38, 0.24, -0.56, 0, -0.64];
const MASAI_EYE = [0.15, 0.02, 0.24, 0.13, 0.48, 0.24, 0.5, 0.12, 0.38, 0.0];

model('902fd7d1', 'Monstera Keycaps', 'Masai', 'body face ear rim lid eye nose mouth fang mark teeth', { face: 'body', ear: 'body', rim: 'face', nose: 'face', mouth: 'face', mark: 'face', lid: 'face', eye: 'body', fang: 'body', teeth: 'fang' }, (X, y, z) => {
  const Z = z - 0.6, V = y * C + Z * S, N = Z * C - y * S;
  begin();
  add(wedge(X, y, z, 0.92, 0.12, 1.06, 0.3, 0.14), 0);
  // Mane in thick locks, all pointing away from the nose.
  if (dist() < 0.09) {
    const a = atan2(abs(X), V + 0.02), r = hypot(X, V + 0.02), q = a * 5.4 + 1.5 * noise(X * 2, V * 2, N * 2, 3) + 0.5 * sin(r * 5);
    swell(0.065 * (abs(q - floor(q) - 0.5) * 2 - 0.6) * smooth(0.4, 0.65, r) * smooth(0, 0.3, z) + 0.01 * sin(a * 36 + 5 * r));
  }
  if (N > 0) {
    // The mask is worked out a size smaller and scaled up.
    const ax = abs(X) / 1.14, x = X / 1.14, v = V / 1.14, n = N / 1.14 + 0.055;
    // The mask: two lobes over the brows, broad cheeks, a small chin.
    const f = poly(ax, v, MASAI_FACE);
    add(smax(f - 0.02, n - 0.45 - 0.1 * smooth(0.6, 0, hypot(x, v)), 0.12), 1);
    melt(tube(ax, v, n, [0.08, 0.1, 0.56, 0.06, 0.26, 0.26, 0.52, 0.06, 0.52, 0.36, 0.42, 0.05]), 0.06, 1);
    melt(limb(x, v, n, 0, 0.24, 0.48, 0, -0.06, 0.58, 0.07, 0.07), 0.06, 1);
    // Ears: a thick rim round a hollow.
    const p = (ax - 0.68) * 0.8 - (v - 0.68) * 0.6, q = (v - 0.68) * 0.8 + (ax - 0.68) * 0.6, e = disc(p, q + 0.02, 0.16 - 0.1 * q, 0.25);
    add(smax(e, abs(n - 0.32) - 0.14, 0.06), 3);
    carve(max(disc(p, q + 0.06, 0.09 - 0.08 * q, 0.18), 0.36 - n), 0.02, 2);
    // Eyes in dark lids.
    const w = poly(ax, v, MASAI_EYE);
    carve(max(w - 0.03, 0.48 - n), 0.02, 4);
    add(max(w - 0.035, n - 0.49), 4);
    add(max(w + 0.022, n - 0.51), 5);
    // Nose, muzzle, and a lip with the lower teeth sticking up.
    melt(egg(ax - 0.12, v + 0.22, n - 0.52, 0.17, 0.1, 0.12), 0.04, 1);
    add(smax(poly(ax, v, [0, -0.02, 0.1, -0.02, 0, -0.14]) - 0.015, n - 0.68, 0.03), 6);
    melt(egg(x, v + 0.48, n - 0.44, 0.26, 0.1, 0.12), 0.03, 1);
    carve(tube(ax, v, n, [0, -0.34, 0.64, 0.05, 0.2, -0.37, 0.6, 0.05, 0.33, -0.3, 0.54, 0.035]), 0.02, 7);
    add(tube(ax, v, n, [0.28, -0.4, 0.53, 0.06, 0.32, -0.3, 0.59, 0.05, 0.38, -0.2, 0.6, 0.015]), 8);
    add(egg(every(x, 5, 0.085), v + 0.37, n - 0.59, 0.036, 0.05, 0.04), 10);
    if (material() === 1) paint(min(disc(ax - 0.17 - 0.2 * (v - 0.42), v - 0.42, 0.06, 0.1), disc(ax - 0.53, v + 0.16, 0.06, 0.08)), 9);
  }
  return dist();
}, { step: 0.55 });

// --- Keysense: Monking ---------------------------------------------------------------------------
// The Monkey King, unimpressed: a head as wide as the key, hair swept up and back, a circlet with two curls, a big bald
// muzzle in a beard, and a narrow row of prayer beads over the hem of the robe.

model('8ff4881', 'Keysense', 'Monking', 'body face muzzle band eye ear bead robe nose hair', { face: 'body', muzzle: 'face', band: 'body', ear: 'muzzle', bead: 'band', robe: 'body', nose: 'muzzle', eye: 'body', hair: 'body' }, (X, y, z) => {
  const Z = z - 0.6, V = y * C + Z * S, N = Z * C - y * S;
  begin();
  // The robe shows as a pleated strip under the beads.
  add(cap(X, y, z, 0.94, 0.06, 0, 0.36), 7);
  if (z < 0.4 && dist() < 0.05) swell(0.014 * sin((abs(X) > abs(y) ? y : X) * 32) * smooth(0, 0.15, z));
  add(smax(wedge(X, y, z, 0.93, 0.28, 1.12, 0.28, 0.34), 0.34 - z, 0.06), 9);
  if (N > -0.6) {
    const x = X, ax = abs(X), v = V, n = N;
    // Beard and whiskers, combed down from the face.
    melt(egg(x, v + 0.28, n - 0.14, 0.96, 0.68, 0.48), 0.12, 0);
    if (dist() < 0.06 && v < 0.34) {
      const a = atan2(ax, v - 0.1 + 0.3 * smooth(0, 0.4, ax)), w = a * 14 + 2.4 * noise(x * 3, v * 3, 1, 5);
      swell(0.036 * (abs(sin(w)) - 0.6) * smooth(0.45, 0.62, hypot(x, v + 0.14)));
    }
    // Hair: a quiff rolled up from the circlet and combed over the back.
    const q = egg(x + 0.02, v - 0.68, n - 0.22, 0.86, 0.46, 0.58);
    if (q < 0.1) {
      const w = (x + 0.1) * (14 - 5 * (v - 0.4)) + 1.3 * sin((v - 0.4) * 4) + 0.8 * noise(x * 2, v * 2, n * 2, 3);
      melt(q - 0.055 * (abs(sin(w)) - 0.6), 0.04, 9);
    }
    // Ears with a ring in the lobe.
    add(smax(hypot((ax - 0.93) * 1.15, v - 0.0) - 0.21, abs(n - 0.16) - 0.1, 0.08), 5);
    carve(egg(ax - 0.94, v - 0.01, n - 0.3, 0.1, 0.13, 0.1), 0.03, 5);
    add(ring(ax - 0.91, v + 0.26, n - 0.22, 0.05, 0.028), 3);
  }
  if (N > 0) {
    // Face, worked out a size smaller and scaled up.
    const ax = abs(X) / 1.24, x = X / 1.24, v = (V + 0.02) / 1.24, n = N / 1.24 + 0.1;
    // Face round the eyes: heavy lids, a flat stare.
    melt(egg(x, v - 0.16, n - 0.44, 0.58, 0.26, 0.3), 0.04, 1);
    carve(egg(ax - 0.29, v - 0.1, n - 0.8, 0.2, 0.08, 0.16), 0.03, 1);
    add(egg((ax - 0.29) * 0.98 + (v - 0.09) * 0.16, (v - 0.09) * 0.98 - (ax - 0.29) * 0.16, n - 0.65, 0.16, 0.062, 0.07), 4);
    melt(tube(ax, v, n, [0.08, 0.14, 0.75, 0.05, 0.28, 0.21, 0.74, 0.055, 0.54, 0.24, 0.56, 0.05]), 0.03, 1);
    // Muzzle: a wide bare bib, small nose at the top of it, small sour mouth.
    add(smin(egg(ax - 0.12, v + 0.24, n - 0.54, 0.32, 0.27, 0.34), egg(x, v + 0.06, n - 0.6, 0.27, 0.18, 0.28), 0.1), 2);
    melt(egg(x, v - 0.06, n - 0.84, 0.12, 0.09, 0.12), 0.03, 8);
    carve(egg(ax - 0.05, v - 0.045, n - 0.95, 0.03, 0.035, 0.05), 0.015, 8);
    carve(tube(ax, v, n, [0, -0.09, 0.89, 0.028, 0.11, -0.1, 0.88, 0.03, 0.2, -0.17, 0.83, 0.025]), 0.02, 2);
    // Circlet, thin at the temples, curling back on itself in the middle.
    const b = 0.34 + 0.05 * smooth(0.45, 0.1, ax);
    add(smax(hypot(v - b, max(0, dist() - 0.03)) - 0.05 - 0.02 * smooth(0.5, 0.1, ax), ax - 0.82, 0.03), 3);
    add(hypot(hypot(ax - 0.11, v - 0.4) - 0.07, n - 0.8) - 0.045, 3);
  }
  // Beads all the way round.
  if (z < 0.6) {
    const side = abs(X) > abs(y), e = side ? every(y, 8, 0.262) : every(X, 8, 0.262);
    add(ball(e, max(abs(X), abs(y)) - 0.94, z - 0.34, 0.125), 6);
  }
  return dist();
}, { step: 0.55 });

// --- CozCaps: Big Mouth v2 ----------------------------------------------------------------------
// A squat toad that is mostly mouth, with one horn on its brow and a stub of a tongue at the back.

const BIGMOUTH_CT = cos(0.46), BIGMOUTH_ST = sin(0.46);

model('32325572', 'CozCaps', 'Big Mouth v2', 'body horn eye tongue maw', { maw: 'body' }, (x, y, z) => {
  const ax = abs(x), q = y + 0.74, h = z - 0.92, u = h * BIGMOUTH_CT + q * BIGMOUTH_ST, o = h * BIGMOUTH_ST - q * BIGMOUTH_CT;
  begin();
  add(cap(x, y, z, 0.8, 0.3, 0, 0.62), 0);
  // Back, haunches and the four stubby feet.
  melt(egg(x, y - 0.42, z - 0.42, 0.78, 0.62, 0.44), 0.06, 0);
  melt(egg(ax - 0.64, y - 0.5, z - 0.34, 0.32, 0.42, 0.4), 0.06, 0);
  melt(egg(ax - 0.76, y + 0.6, z - 0.12, 0.24, 0.34, 0.16), 0.08, 0);
  // The head is a hood round the mouth and falls away to the back.
  const d = disc(x, u, 0.71, 0.67);
  melt(egg(x, u - 0.04, o + 0.3, 0.9, 0.78, 0.56), 0.06, 0);
  melt(hypot(d - 0.08, o - 0.02 + 0.2 * x * x) - 0.12, 0.08, 0);
  carve(max(d, -0.5 - o), 0.1, 4);
  // A ledge inside the lower lip, and the tongue behind it.
  add(smax(egg(x, u + 0.66, o + 0.24, 0.6, 0.2, 0.14), d - 0.02, 0.05), 4);
  add(smin(egg(ax - 0.12, u + 0.02, o + 0.36, 0.18, 0.23, 0.22), box(x, u + 0.1, o + 0.36, 0.27, 0.2, 0.2, 0.14), 0.08), 3);
  if (z > 0.7) {
    for (const [a, b, c, r] of [[0.15, 0.76, 0.0, 0.1], [0.42, 0.66, -0.06, 0.07], [0.34, 0.74, -0.3, 0.075]]) melt(ball(ax - a, u - b, o - c, r), 0.04, 0);
    add(tube(x, y, z, [0, -0.1, 1.3, 0.21, 0, 0.12, 1.5, 0.15, 0, 0.46, 1.66, 0.03]), 1);
    melt(ball(ax - 0.22, y - 0.62, z - 0.84, 0.13), 0.05, 0);
  }
  // Eyes in raised rings on the sides of the head.
  const ey = y + 0.24, ez = z - 1.12;
  melt(egg(ax - 0.74, ey, ez, 0.2, 0.25, 0.25), 0.05, 0);
  carve(egg(ax - 0.95, ey, ez - 0.1, 0.17, 0.18, 0.2), 0.03, 0);
  add(egg(ax - 0.83, ey, ez - 0.07, 0.13, 0.16, 0.17), 2);
  if (dist() < 0.05 && material() === 0) swell(0.018 * (noise(x * 9, y * 9, z * 9, 5) - 0.5) + (y > 0.15 ? 0.03 * smooth(0.6, 0.8, noise(x * 5, y * 5, z * 5, 8)) : 0));
  return dist();
}, { step: 0.6 });

// --- Sludgekidd: Bub --------------------------------------------------------------------------------
// A soft lump of sludge with odd eyes, one curled and one crossed, suckers round its edge and four fat teeth from side to side.

const BUB_SUCKERS = [[-0.72, 0.6, 0.94, 0.17, 0.4], [-0.84, -0.04, 0.84, 0.16, 0.8], [0.76, 0.52, 0.92, 0.16, 0.4], [0.85, -0.1, 0.84, 0.15, 0.8], [0.12, 0.82, 0.9, 0.17, 0]];
const BUB_TEETH = [[-0.61, 0.22, 0], [-0.2, 0.235, -0.03], [0.21, 0.225, -0.02], [0.6, 0.2, 0.05]];

model('db79b608', 'Sludgekidd', 'Bub', 'body face eye tooth gum wart horn knob', { face: 'body', eye: 'tooth', gum: 'body', wart: 'tooth', horn: 'gum', knob: 'gum' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.86, 0.46, 0, 1.04), 0);
  if (z > 0.3 && dist() < 0.45) {
    if (z > 0.75) {
      // One long brow, a frown between the eyes, and soft folds between them and the gums.
      melt(tube(x, y, z, [-0.64, 0.3, 0.94, 0.09, -0.32, 0.42, 1.0, 0.1, 0.02, 0.26, 1.0, 0.09, 0.36, 0.5, 1.02, 0.12, 0.7, 0.3, 0.95, 0.09]), 0.12, 0);
      melt(tube(x, y, z, [-0.7, -0.2, 0.95, 0.07, -0.3, -0.2, 1.01, 0.07, 0.1, -0.16, 1.02, 0.07, 0.72, -0.24, 0.96, 0.07]), 0.09, 0);
      paint(max(disc(x, y + 0.02, 0.74, 0.42), 0.6 - z), 1);
      // Curled eye on the left, a bigger crossed one on the right: flat buttons with thin grooves.
      const p = x + 0.3, q = y - 0.1, r = x - 0.37, s = y - 0.12;
      carve(egg(p, q, z - 1.14, 0.29, 0.28, 0.2), 0.04, 1);
      add(egg(p, q, z - 0.99, 0.21, 0.2, 0.15), 2);
      carve(coil(p, q, z - 1.14, 0.17, 1.6, 0.034, 0.1), 0.02, 2);
      carve(egg(r, s, z - 1.15, 0.32, 0.33, 0.2), 0.04, 1);
      add(egg(r, s, z - 0.99, 0.235, 0.25, 0.19), 2);
      carve(max(min(line(r, s, -0.05, 0.24, 0.05, -0.24, 0.012), line(r, s, -0.24, -0.05, 0.24, 0.05, 0.012)), 1.06 - z), 0.03, 2);
    }
    // Suckers: ribbed buttons with a hole in the middle.
    for (const [a, b, c, k, t] of BUB_SUCKERS) {
      const u = x - a, w = y - b, h = z - c, e = hypot(u, w, h);
      if (e > 0.4) { add(e - 0.3, 0); continue; }
      const m = b > 0.3 && a > -0.5 ? 7 : 5;
      add(egg(u, w, h, k, k, k * 0.8) - (b < 0.8 ? 0.012 * cos(8 * atan2(w, u)) : 0), m);
      if (b < 0.8) carve(ball(u - sign(a) * 0.12 * t - sign(a) * 0.05, w, h - 0.13, 0.05), 0.03, m);
    }
    add(tube(x, y, z, [-0.86, -0.08, 0.96, 0.07, -0.94, -0.24, 0.9, 0.1, -0.96, -0.42, 0.76, 0.05]), 6);
    if (y < 0.05) {
      // Teeth like eggs, each hanging down the front from its own cup of gum.
      for (const [a, r, l] of BUB_TEETH) {
        const u = x - a, v = y + 0.66, w = z - 0.8 - l, s = -0.84 * v - 0.54 * w, n = 0.84 * w - 0.54 * v;
        add(egg(u / (1 - 0.35 * max(0, s)), s, n, r, 0.42, r * 0.95) * 0.9, 3);
        add(smax(egg(u, s + 0.12, n, r + 0.02, 0.33, r * 0.95 + 0.02), s + 0.18 - 1.6 * u * u, 0.04), 4);
      }
      for (const [a, b, c] of [[0.46, -0.3, 1.1], [0.62, -0.26, 1.08], [0.56, -0.38, 1.13]]) melt(ball(x - a, y - b, z - c, 0.09), 0.02, 4);
    }
  }
  if (dist() < 0.05 && material() < 2) swell(0.014 * sin(y * 16 + 6 * noise(x * 2, y * 2, z * 2, 3)) * smooth(0.35, 0.8, noise(x * 3, y * 3, z * 3, 6)));
  return dist();
}, { step: 0.6 });

// --- Sludgekidd: Fingychomp ---------------------------------------------------------------------------
// A mouth that opens along the ridge of the cap: six curled teeth in a row, a crossed eye on either slope.

const FINGYCHOMP_TEETH = [[0.7, 0.88, 0.13, 0.24, -0.04], [0.41, 1.0, 0.17, 0.46, -0.13], [0.12, 1.04, 0.13, 0.26, 0], [-0.18, 1.02, 0.17, 0.46, -0.02], [-0.5, 0.93, 0.14, 0.32, 0.03], [-0.79, 0.76, 0.165, 0.44, 0.12]];

model('f2d6cddf', 'Sludgekidd', 'Fingychomp', 'body lip eye tooth gum', { lip: 'body', gum: 'lip', eye: 'tooth' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.62, 0.34, 0, 0.98), 0);
  melt(limb(x, y, z, 0, 0.46, 0.7, 0, -0.4, 0.68, 0.3, 0.32), 0.2, 0);
  // Folds of skin running round the eyes and down to the hem.
  if (dist() < 0.08) swell(0.032 * smooth(0.04, 0.24, z) * sin(24 * hypot(ax - 0.78, y * 0.8, z - 0.62) + 5 * noise(x * 2.6, y * 2.6, z * 2.6, 3)) * smooth(0.2, 0.45, ax));
  if (z > 0.3) {
    paint(ax - 0.5 - 0.1 * sin(y * 7), 1);
    const u = ax - 0.66, e = u * 0.8 - (z - 0.84) * 0.6, n = u * 0.6 + (z - 0.84) * 0.8;
    melt(egg(e, y - 0.04, n + 0.06, 0.27, 0.38, 0.14), 0.06, 0);
    add(egg(e, y - 0.04, n - 0.02, 0.18, 0.28, 0.1), 2);
    carve(max(min(line(e, y, -0.12, 0.3, 0.14, -0.24, 0.014), line(e, y, -0.2, -0.08, 0.2, 0.16, 0.014)), 0.04 - n), 0.03, 2);
    for (const [b, c, r, t, k] of FINGYCHOMP_TEETH) {
      melt(ball(x + 0.36, y - b, z - c + 0.02, r + 0.035), 0.04, 4);
      add(tube(x, y, z, [-0.32, b, c - 0.01, r, -0.16, b, c + 0.04, r, 0.0, b + k * 0.12, c + 0.06, r * 0.88, 0.16, b + k * 0.4, c + 0.05, r * 0.6, t, b + k, c, 0.03]), 3);
    }
  }
  return dist();
}, { step: 0.55 });

// --- CozCaps: XP ----------------------------------------------------------------------------------
// A pillow with a face on top: a dimple and a small cross for eyes, a wide grin, a fat tongue out over the front, a bean below it.

model('37c21845', 'CozCaps', 'XP', 'body tongue eye maw cross bean', { eye: 'body', maw: 'body', cross: 'eye', bean: 'tongue' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.92, 0.56, 0, 1.1), 0);
  if (z > 0.6) {
    const w = y + 0.05;
    // The grin is a crescent, fattest where it turns up at the corners.
    const top = w + 0.14 - 0.5 * x * x, low = -w - 0.46 + 0.86 * x * x, open = smax(smax(top, low, 0.12), abs(x) - 0.74, 0.14);
    melt(max(hypot(open - 0.05, z - 1.0 + 0.2 * x * x) - 0.085 + 0.06 * x * x, w - 0.3), 0.1, 0);
    carve(max(open, 0.84 - z), 0.06, 3);
    carve(egg(x + 0.27, w - 0.4, z - 1.15, 0.2, 0.2, 0.15), 0.04, 2);
    const p = (x - 0.3) * 0.98 + (w - 0.42) * 0.17, r = (w - 0.42) * 0.98 - (x - 0.3) * 0.17;
    carve(max(min(line(p, r, -0.1, -0.1, 0.1, 0.1, 0.035), line(p, r, -0.1, 0.1, 0.1, -0.1, 0.035)), 0.94 - z), 0.03, 4);
    // A broad lumpy tongue lying over the lower lip.
    const t = x + 0.04, a = smax(disc(t, w + 0.42, 0.43, 0.44), w + 0.15 - 0.3 * x * x, 0.1);
    const roof = 1.2 - 0.5 * max(0, -w - 0.42) - 0.3 * t * t;
    add(smax(a, max(z - roof, 0.7 - z), 0.16), 1);
    if (material() === 1 && dist() < 0.05) swell(-0.03 * smooth(0.05, 0, abs(t)) - 0.02 * smooth(0.6, 0.75, noise(x * 9, y * 9, 1, 4)));
  }
  if (y < -0.7) add(smin(egg(x - 0.02, y + 0.93, z - 0.45, 0.11, 0.08, 0.075), egg(x - 0.16, y + 0.92, z - 0.5, 0.1, 0.08, 0.08), 0.04), 5);
  return dist();
}, { step: 0.7 });

// --- Booper-Omniclectic: Bruce ------------------------------------------------------------------------
// A shark coming straight up out of the board: a slab of chin, jaws open to the sky, a fat muzzle and a peak of brow over them.

const bruceLow = (x) => 0.56 + 0.26 * x * x, bruceHigh = (x) => 1.12 - 0.72 * x * x;

model('3f1dbada', 'Booper-Omniclectic', 'Bruce', 'body jaw eye tooth maw', { jaw: 'body', maw: 'body' }, (x, y, z) => {
  const ax = abs(x), b = y - 0.16 * z;
  begin();
  add(cap(x, b, z, 0.62, 0.34, 0, 1.36), 0);
  // Brow running up to a peak, and the muzzle that overhangs the mouth.
  melt(limb(x, y, z, 0, 0.46, 1.2, 0, 0.0, 1.34, 0.3, 0.24), 0.2, 0);
  melt(egg(x, y + 0.08, z - 1.14, 0.68, 0.44, 0.27), 0.14, 0);
  melt(egg(ax - 0.54, y - 0.02, z - 1.16, 0.17, 0.26, 0.22), 0.18, 0);
  // The chin is the front of the key; the hide wraps round its corners.
  melt(box(x, y + 0.5 - 0.1 * z, z - 0.28, 0.72, 0.46, 0.34, 0.14), 0.08, 0);
  if (ax > 0.5 && z < 0.8 && dist() < 0.06) swell(-0.03 * smooth(0.1, 0.9, sin((y - 0.5 * z) * 17 + 2)) * smooth(0.55, 0.4, abs(y - 0.25)) * smooth(0.06, 0.2, z) * smooth(0.8, 0.6, z));
  const lo = bruceLow(x), hi = bruceHigh(x);
  paint(max(z - lo, y + 0.6, ax - 0.76), 1);
  if (y < 0.1 && z > 0.4 && dist() < 0.3) {
    carve(max(smax(smax(lo - z, z - hi, 0.06), ax - 0.72, 0.06), y + 0.12), 0.05, 4);
    // Seven big teeth above, nine crowded ones below.
    const p = every(x, 7, 0.18), a = x - p, ha = bruceHigh(a) + 0.02, fa = -0.48 - 0.24 * a * a;
    add(limb(p, y, z, 0, fa, ha, 0, fa - 0.05, ha - 0.25 + 0.2 * a * a, 0.09, 0.014), 3);
    const q = every(x, 9, 0.145), c = x - q, hc = bruceLow(c), fc = -0.82 + 0.12 * c * c;
    add(limb(q, y, z, 0, fc, hc - 0.02, 0, fc + 0.05, hc + 0.14 - 0.12 * c * c, 0.075, 0.016), 3);
  }
  carve(ball(ax - 0.14, y + 0.3, z - 1.42, 0.04), 0.03, 0);
  add(ball(ax - 0.62, y + 0.12, z - 1.22, 0.13), 2);
  return dist();
}, { step: 0.55, defaults: { eye: '#17151a', tooth: '#f1efec' } });

// --- Navacaps: Drooga -----------------------------------------------------------------------------------
// A dragon's head that is the cap: a broad smooth muzzle out over the front edge, tusks up at the corners of its mouth, two fangs down.

const DROOGA_FANGS = [[0.28, -0.62, 1.03, 0.3, -0.92, 0.84], [0.54, -0.76, 0.92, 0.52, -0.46, 1.1], [0.8, -0.56, 0.86, 0.78, -0.26, 1.03]];

model('e4762330', 'Navacaps', 'Drooga', 'body head eye fang nostril crest patch', { head: 'body', fang: 'eye', nostril: 'head', crest: 'body', patch: 'crest' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.88, 0.24, 0, 0.98), 0);
  if (z < 0.5 && y < -0.5 && dist() < 0.06) swell(0.022 * sin(z * 25 - 5 * x * x + 2 * noise(x * 3, 1, z * 3, 5)));
  if (z > 0.3) {
    // Skull, and the jaw that swells out to the front edge.
    melt(egg(x, y - 0.12, z - 0.72, 0.92, 0.9, 0.42), 0.08, 1);
    melt(egg(x, y + 0.4, z - 0.74, 0.86, 0.56, 0.34), 0.1, 1);
    paint(max(0.46 + 0.22 * x * x - z, y + 0.2), 1);
    melt(limb(x, y, z, 0, 0.36, 1.04, 0, -0.4, 1.0, 0.18, 0.15), 0.18, 1);
    melt(tube(ax, y, z, [0.24, 0.16, 1.06, 0.08, 0.46, 0.28, 1.05, 0.1, 0.74, 0.22, 0.97, 0.1]), 0.16, 1);
    // Low knobs of hide down the edges and along the back.
    for (const [a, b, r] of [[0.78, 0.48, 0.19], [0.84, 0.1, 0.16], [0.36, 0.78, 0.18], [0.66, 0.74, 0.17]]) melt(egg(ax - a, y - b, z - 0.88, r, r * 1.2, r * 0.75) + 0.014 * sin(x * 19 + y * 23), 0.14, 5);
    if (y > 0.5 && ax < 0.3 + 0.1 * noise(x * 6, y * 6, 1, 2)) paint(0.68 + 0.6 * ax - y, 6);
    if (dist() < 0.05 && material() !== 0) swell(0.035 * (noise(x * 6.5, y * 6.5, z * 5, 3) - 0.5) * smooth(-0.3, 0.2, y));
    // Small eyes in smooth sockets.
    carve(egg(ax - 0.48, y + 0.02, z - 1.16, 0.18, 0.2, 0.12), 0.07, 1);
    add(egg(ax - 0.48, y + 0.02, z - 1.05, 0.12, 0.155, 0.09), 2);
    // Nostrils, and the lip that dips to a point between them.
    melt(egg(ax - 0.15, y + 0.36, z - 1.07, 0.13, 0.13, 0.1), 0.09, 1);
    carve(ball(ax - 0.15, y + 0.41, z - 1.19, 0.06), 0.03, 4);
    if (dist() < 0.06) carve(max(min(line(ax, y, 0, -0.72, 0.12, -0.62, 0.012), line(ax, y, 0.12, -0.62, 0.66, -0.56, 0.012)), 0.7 - z), 0.05);
    for (const [a, b, c, d, e, f] of DROOGA_FANGS) add(limb(ax, y, z, a, b, c, d, e, f, 0.1, 0.02), 3);
  }
  return dist();
}, { step: 0.55 });

// --- Navacaps: Symbio G2 ----------------------------------------------------------------------------
// A plain key with a small top, filled by a snarling mask: big torn eyes with horns up the edges, a drooping lip, four fat fangs.

const SYMBIO_EYE = [0.09, -0.1, 0.18, -0.24, 0.42, -0.3, 0.6, -0.2, 0.68, 0.04, 0.69, 0.4, 0.62, 0.76, 0.56, 0.5, 0.5, 0.34, 0.45, 0.44, 0.38, 0.2, 0.3, 0.32, 0.25, 0.1, 0.16, 0.18];
const SYMBIO_MASK = [0, -0.34, 0.3, -0.38, 0.46, -0.36, 0.72, -0.46, 0.66, -0.26, 0.72, -0.02, 0.72, 0.76, 0, 0.76];

model('7262a9e7', 'Navacaps', 'Symbio G2', 'body plate mask eye tooth', { plate: 'body', mask: 'plate', tooth: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y - 0.03 * z, z, 0.72, 0.05, 0.03, 0.98), 0);
  if (z > 0.7 && dist() < 0.3) {
    const w = y - 0.07;
    const mask = poly(ax, w, SYMBIO_MASK) + 0.015 * sin(x * 31) * smooth(0, -0.3, w), eye = poly(ax, w, SYMBIO_EYE);
    paint(max(rect(x, w, 0.76, 0.76, 0.1), 0.86 - z), 1);
    raise(mask, 0.05, 2);
    if (material() === 2 && dist() < 0.05) {
      // Stringy skin between the eyes, and a groove down the nose.
      const a = atan2(x, w + 0.75);
      swell(0.016 * sin(a * 26 + 5 * noise(x * 4, w * 4, 1, 3)) * smooth(0.64, 0.4, w) * smooth(-0.3, 0, w));
    }
    // The lip droops to either side over the teeth.
    melt(tube(ax, w, z, [0, -0.24, 1.0, 0.07, 0.3, -0.32, 1.0, 0.06, 0.64, -0.4, 0.97, 0.04]), 0.05, 2);
    raise(eye, 0.06, 3, 0.05);
    for (const [a, r] of [[0.095, 0.1], [0.285, 0.09]]) add(tube(ax, w, z, [a, -0.34, 0.98, r * 0.8, a, -0.46, 1.0, r, a * 0.96, -0.72, 0.98, 0.02]), 4);
  }
  return dist();
}, { step: 0.7 });

// --- Ritual Master: Speaker -----------------------------------------------------------------------------
// A soft square of skin that is nearly all mouth: lips from corner to corner, a few pegs of teeth between them, a ragged hem.

model('919bb82', 'Ritual Master', 'Speaker', 'body lip tooth maw', { lip: 'body', maw: 'lip', tooth: 'lip' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.9, 0.42, 0, 0.86), 0);
  // Ragged hem.
  if (z < 0.3 && dist() < 0.1) swell(0.06 * smooth(0.28, 0.02, z) * (0.3 + noise(x * 5, y * 5, 1, 4)));
  if (z > 0.3) {
    const w = y + 0.1 - 0.05 * x, k = max(0, 1 - (ax / 0.94) ** 2);
    // The lower lip is one fat roll over the front, the upper one thinner with a bow in it.
    melt(egg(x, w + 0.36, z - 0.68, 0.96, 0.46, 0.44), 0.1, 0);
    melt(egg(x, w - 0.36, z - 0.68, 0.94, 0.48, 0.34), 0.08, 0);
    melt(tube(ax, w, z, [0, 0.17, 1.02, 0.12, 0.22, 0.24, 1.03, 0.14, 0.52, 0.18, 0.95, 0.12, 0.9, 0.0, 0.72, 0.06]), 0.12, 0);
    paint(disc(x, w - 0.7 * max(0, 0.75 - z), 0.98, w > 0 ? 0.44 - 0.06 * smooth(0.2, 0, ax) : 0.92), 1);
    // The slit runs right out to the sides of the key.
    const line0 = w - 0.02 - 0.03 * cos(ax * 7);
    carve(max(abs(line0) - 0.02 - 0.07 * k, 0.78 - 0.3 * ax - z), 0.07, 3);
    if (dist() < 0.05 && material() === 1) swell(0.01 * sin(x * 34 + 3 * noise(x * 3, y * 3, 1, 2)) * smooth(0.4, 0.05, abs(w)));
    // Teeth hang from the upper gum.
    add(box(every(x - 0.04, 4, 0.22), w - 0.06, z - 0.94, 0.095, 0.1, 0.13, 0.06), 2);
  }
  // The groove from the lip up to the back edge, between two soft ridges.
  if (z > 0.6 && y > 0.25) { melt(limb(ax, y, z, 0.17, 0.3, 0.94, 0.2, 0.7, 0.84, 0.06, 0.06), 0.14, 0); carve(limb(x, y, z, 0, 0.36, 1.1, 0, 0.84, 0.95, 0.06, 0.1), 0.12); }
  return dist();
}, { step: 0.6 });

// --- BrewCaps: Regular Guys -------------------------------------------------------------------------------
// A soft square key that is all face: bored-out pupils under a wrinkled brow, a broad nose, and a grin the width of the cheeks.

model('e2f256d1', 'BrewCaps', 'Regular Guys', 'body tooth lip brow lid pupil gap', { tooth: 'body', lip: 'body', brow: 'body', lid: 'body', gap: 'lip' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.92, 0.36, 0, 1.0), 0);
  if (z > 0.55 && dist() < 0.45) {
    // The face follows the key where it rolls over to the front.
    const t = z - 1.0 + 0.5 * max(0, -y - 0.5) ** 2 + 0.12 * max(0, ax - 0.4) ** 2;
    // Cheeks, chin and forehead swell; eye sockets sink between them.
    melt(egg(ax - 0.56, y + 0.0, t + 0.08, 0.26, 0.26, 0.16), 0.12, 0);
    melt(egg(x, y + 0.84, t + 0.06, 0.62, 0.2, 0.12), 0.22, 0);
    carve(egg(ax - 0.36, y - 0.4, t - 0.1, 0.28, 0.18, 0.17), 0.08, 0);
    melt(tube(ax, y, t, [0.1, 0.55, 0.02, 0.07, 0.34, 0.67, 0.04, 0.08, 0.66, 0.56, -0.02, 0.06]), 0.05, 0);
    if (min(line(ax, y, 0.16, 0.59, 0.36, 0.66, 0.065), line(ax, y, 0.36, 0.66, 0.64, 0.57, 0.055)) < 0) paint(-1, 3);
    // Almond eyes with a drilled pupil.
    const e = max(disc(ax - 0.36, y - 0.28, 0.27, 0.21), disc(ax - 0.36, y - 0.5, 0.27, 0.21));
    if (disc(ax - 0.36, y - 0.4, 0.28, 0.16) < 0) paint(-1, 4);
    melt(max(hypot(e, t + 0.03) - 0.032, e - 0.04), 0.02, 4);
    add(smax(e + 0.02, abs(t + 0.05) - 0.05, 0.03), 0);
    carve(max(disc(ax - 0.36, y - 0.39, 0.08), -0.1 - t), 0.02, 5);
    // Nose: a bridge that widens to a flat wedge.
    melt(limb(x, y, t, 0, 0.74, 0.02, 0, 0.26, 0.1, 0.05, 0.12), 0.08, 0);
    melt(box(x, y - 0.13, t - 0.08, 0.17 - 0.3 * clamp(y - 0.13, -0.1, 0.12), 0.11, 0.14, 0.09), 0.08, 0);
    melt(egg(ax - 0.17, y - 0.1, t - 0.02, 0.09, 0.08, 0.1), 0.04, 0);
    // The grin.
    const v = y + 0.4 - 0.16 * x * x, open = max(disc(x, v + 0.12, 0.72, 0.36), disc(x, v - 0.32, 0.86, 0.54));
    melt(hypot(open - 0.045, t) - 0.06, 0.05, 2);
    carve(max(open, -0.12 - t), 0.03, 6);
    const up = max(abs(every(x, 6, 0.21)) - 0.094, abs(v - 0.09) - 0.085), low = max(abs(every(x, 7, 0.155)) - 0.066, abs(v + 0.1) - 0.075);
    add(max(min(up, low), open + 0.02, abs(t + 0.05) - 0.05), 1);
    // Creases from the nose round the mouth.
    carve(tube(ax, y, t, [0.28, 0.1, 0.09, 0.03, 0.62, -0.06, 0.05, 0.035, 0.83, -0.38, 0.0, 0.03]), 0.06, 0);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a' } });

// --- Nightcaps: ETF x HWS: Binge Idol (Idyl Smyl) -----------------------------------------------------------
// A stone idol on a square key: sleepy slits for eyes up top, and a mouth hanging open over the whole front.

const BINGE_TEETH = [[-0.76, -0.5, 0.09], [-0.58, -0.43, 0.1], [-0.3, -0.4, 0.15], [0.06, -0.4, 0.16], [0.36, -0.42, 0.12], [0.63, -0.5, 0.14]];

model('d39c2300', 'Nightcaps', 'ETF x HWS - Binge Idol (Idyl Smyl)', 'body eye gum tooth tongue maw face', { face: 'body', gum: 'body', tooth: 'body', tongue: 'body', maw: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.26, 0, 0.98), 0);
  if (z > 0.25) {
    // Brow, bags and a flat nose.
    melt(egg(ax - 0.36, y - 0.6, z - 0.95, 0.26, 0.15, 0.13), 0.05, 0);
    carve(egg(ax - 0.37, y - 0.45, z - 1.1, 0.22, 0.1, 0.14), 0.04, 0);
    add(egg(ax - 0.37, y - 0.45, z - 0.95, 0.18, 0.08, 0.07), 1);
    melt(tube(ax, y, z, [0.2, 0.33, 0.99, 0.05, 0.4, 0.3, 1.0, 0.06, 0.62, 0.4, 0.96, 0.05]), 0.04, 0);
    melt(limb(x, y, z, 0, 0.56, 1.0, 0, 0.26, 1.1, 0.06, 0.13), 0.06, 0);
    melt(ball(ax - 0.14, y - 0.24, z - 1.06, 0.11), 0.04, 0);
    carve(egg(ax - 0.09, y - 0.15, z - 1.1, 0.045, 0.05, 0.06), 0.02, 0);
    // Upper lip in two rolls that sag at the ends.
    melt(tube(ax, y, z, [0, 0.1, 1.03, 0.06, 0.4, 0.1, 1.02, 0.07, 0.72, -0.02, 0.95, 0.08, 0.9, -0.3, 0.8, 0.07]), 0.05, 0);
    const mouth = max(rect(x, y + 0.62, 0.78, 0.58, 0.3), 0.4 - z);
    carve(mouth, 0.06, 5);
    add(smax(cap(x, y, z, 0.8, 0.26, 0, 0.84) + 0.06, 0.3 - z, 0.05), 5);
    melt(tube(ax, y, z, [0, 0.0, 1.05, 0.09, 0.4, -0.02, 1.04, 0.09, 0.76, -0.16, 0.95, 0.09, 0.93, -0.44, 0.76, 0.09]), 0.03, 0);
    add(tube(ax, y, z, [0, -0.17, 1.0, 0.13, 0.4, -0.2, 0.98, 0.13, 0.7, -0.36, 0.88, 0.11, 0.78, -0.48, 0.8, 0.09]), 2);
    add(tube(ax, y, z, [0, -0.28, 0.97, 0.11, 0.4, -0.31, 0.95, 0.11, 0.7, -0.44, 0.84, 0.09]), 2);
    for (const [a, b, r] of BINGE_TEETH) add(box(x - a, y - b + 0.02, z - 0.96 + 0.2 * abs(a) ** 2, r, 0.11, 0.11, 0.075), 3);
    // Tongue lolling to one side, and the lower lip under it.
    add(tube(x, y, z, [-0.52, -0.76, 0.74, 0.18, -0.26, -0.8, 0.78, 0.225, 0.06, -0.84, 0.76, 0.225, 0.3, -0.84, 0.7, 0.15]), 4);
    melt(tube(ax, y, z, [0, -1.0, 0.5, 0.11, 0.5, -0.97, 0.52, 0.11, 0.84, -0.78, 0.58, 0.12, 0.94, -0.48, 0.68, 0.09]), 0.05, 0);
    melt(min(ball(ax - 0.86, y + 0.68, z - 0.72, 0.15), ball(ax - 0.74, y + 0.86, z - 0.62, 0.13)), 0.04, 0);
  }
  // Where the skin is a color of its own it stops in drips down the sides.
  if (material() === 0 && z > 0.5) paint(max(0.74 + 0.12 * sin(x * 9 + y * 11) - z, -0.62 - y), 6);
  return dist();
}, { name: 'ETF x HWS: Binge Idol (Idyl Smyl)', step: 0.6 });

// --- Nightcaps: Puppet Master ------------------------------------------------------------------------
// A sour old toad: a broad slab of forehead for the top of the key, big eyes under crashing brows, and a muzzle arched over the
// whole front. Two crystals stand on its brow and one in its lip.

/** A six-sided crystal standing on 0 along the third axis, r thick and h tall. */
const puppetShard = (a, b, t, r, h) => max(max(abs(a) * 0.866 + abs(b) * 0.5, abs(b)) - r * min(1, (h - t) / (h * 0.42)), -t - 0.08) * 0.8;

model('c3ff6a76', 'Nightcaps', 'Puppet Master', 'body horn eye', { horn: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.76, 0.28, 1.06, 0.2, 0.2), 0);
  if (n > -0.35) {
    // Forehead: wide and flat, its lower edge cut into a scowl.
    const scowl = 0.2 + 0.34 * smooth(0.04, 0.62, ax) - v;
    melt(smax(egg(x, v - 0.56, n + 0.06, 0.9, 0.56, 0.36), scowl, 0.12), 0.16, 0);
    if (n > -0.1) {
      carve(egg(ax - 0.5, v - 0.08, n - 0.42, 0.27, 0.2, 0.24), 0.08, 0);
      add(ball(ax - 0.49, v - 0.08, n - 0.2, 0.2), 2);
      // A lid drawn down over the inner half of each eye, and the bag under it.
      melt(tube(ax, v, n, [0.1, 0.12, 0.3, 0.07, 0.42, 0.31, 0.27, 0.06, 0.74, 0.34, 0.12, 0.05]), 0.08, 0);
      melt(tube(ax, v, n, [0.26, -0.03, 0.26, 0.045, 0.48, -0.14, 0.26, 0.05, 0.76, -0.04, 0.12, 0.04]), 0.06, 0);
      // The muzzle: one swelling from the nose down to both front corners, with a thick rim.
      const arch = v + 0.1 + 0.95 * ax * ax;
      melt(smax(egg(x, v + 0.55, n - 0.02, 0.92, 0.62, 0.4), arch, 0.1), 0.05, 0);
      melt(max(hypot(arch * 0.7 + 0.05, n - 0.36 + 0.42 * ax * ax) - 0.06, -0.86 - v), 0.05, 0);
      carve(egg(x, v + 0.86, n - 0.32, 0.18, 0.085, 0.12), 0.03, 0);
      melt(hypot(disc(x, v + 0.86, 0.19, 0.095), n - 0.24) - 0.03, 0.04, 0);
      if (dist() < 0.05 && material() === 0) swell(0.016 * noise(x * 5, v * 5, n * 5, 5));
      add(puppetShard(x, (v + 0.42) * 0.9 - (n - 0.38) * 0.44, (n - 0.38) * 0.9 + (v + 0.42) * 0.44, 0.1, 0.27), 1);
    }
    const w = v - 0.46, t = n - 0.28, k = v - 0.8, j = n - 0.14;
    add(puppetShard(x - 0.03, w * 0.8 - t * 0.6, t * 0.8 + w * 0.6, 0.12, 0.32), 1);
    add(puppetShard(x + 0.05, k * 0.6 - j * 0.8, j * 0.6 + k * 0.8, 0.12, 0.32), 1);
  }
  return dist();
}, { step: 0.65 });

// --- Zorbcaps: Orxplorer -----------------------------------------------------------------------------------
// An orc that is half jaw: one smooth bucket from cheek to cheek and down to the desk, two square teeth on its edge and an
// eyeglass on a strap.

const orxplorerJaw = [-1, 0.12, 0, 0.12, 0.6, 0.06, 0.9, -0.06, 0.98, -0.3, 1.02, -1.7, -1, -1.7], orxplorerEar = [-0.42, 0.42, -0.3, 0.22, -0.06, 0.28, 0.62, 0.86, 0.02, 0.84, -0.34, 0.7];
const orxplorerPores = [[-0.09, 0.05], [0.01, 0.09], [0.09, 0.02], [-0.03, -0.04], [0.06, -0.08]];

model('c9d13345', 'Zorbcaps', 'Orxplorer', 'body strap rim lens eye tooth', { strap: 'body', rim: 'strap', eye: 'lens', lens: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.14, 1.12, 0.26, 0.1), 0);
  // Pointed ears lying back along the sides.
  if (ax > 0.6 && dist() < 0.45) {
    const e = poly(y, z, orxplorerEar), side = 1 - 0.14 * z / 1.12;
    melt(smax(e, ax - side - 0.12, 0.04), 0.02, 0);
    carve(max(e + 0.075, side + 0.02 - ax), 0.03, 0);
    add(smax(poly(y * 1.5 + 0.02, z * 1.5 - 0.27, orxplorerEar) / 1.5, ax - side - 0.08, 0.03), 0);
  }
  if (n > -0.1) {
    // The face sits back between forehead and jaw.
    carve(smax(max(ax - 0.84, v - 0.58 + 0.06 * x * x), max(-0.1 - v, 0.15 - n + 0.1 * ax), 0.12), 0.06, 0);
    if (v > 0.6) sink(min(line(ax, v, 0.03, 0.74, 0.1, 1.1, 0.02), line(ax, v, 0.2, 0.76, 0.42, 1.0, 0.02), line(x, v, 0, 0.8, 0, 1.0, 0.01)), 0.05, 0);
    const s = v - 0.68 + 0.12 * x * x;
    raise(max(abs(s) - 0.065, -0.12 - n), 0.05, 1, 0.03);
    // Cheekbones, a skull's nose, hollows between them.
    melt(limb(ax, v, n, 0.3, 0.25, 0.18, 0.78, 0.32, 0.1, 0.07, 0.07), 0.08, 0);
    melt(limb(x, v, n, 0.03, 0.52, 0.2, 0.03, 0.24, 0.24, 0.08, 0.12), 0.06, 0);
    carve(egg(abs(x - 0.03) - 0.055, v - 0.24, n - 0.38, 0.03, 0.08, 0.08), 0.02, 0);
    carve(egg(ax - 0.52, v - 0.14, n - 0.2, 0.13, 0.06, 0.12), 0.04, 0);
    carve(egg(x + 0.36, v - 0.41, n - 0.28, 0.22, 0.12, 0.13), 0.04, 0);
    add(ball(x + 0.35, v - 0.4, n - 0.2, 0.105), 4);
    melt(tube(x, v, n, [-0.12, 0.45, 0.3, 0.045, -0.34, 0.55, 0.26, 0.045, -0.62, 0.5, 0.2, 0.045]), 0.03, 0);
    // The jaw: swollen in the middle, rolling over into the front of the key.
    melt(smax(smax(poly(ax, v, orxplorerJaw), n - 0.42 + 0.16 * x * x + 0.2 * (v + 0.3) ** 2, 0.14), -0.96 - y, 0.2), 0.03, 0);
    for (const [a, b] of orxplorerPores) if (dist() < 0.05) carve(max(disc(ax - 0.56 - a, v + 0.2 - b, 0.036), 0.2 - n), 0.015, 0);
    add(min(box(x + 0.22, v - 0.17, n - 0.3, 0.115, 0.08, 0.08, 0.02), box(x - 0.28, v - 0.16, n - 0.3, 0.115, 0.08, 0.08, 0.02)), 5);
    // The eyeglass.
    const g = hypot(x - 0.42, v - 0.5);
    add(smax(g - 0.235, abs(n - 0.26) - 0.11, 0.05), 2);
    carve(max(g - 0.14, 0.31 - n), 0.03, 2);
    add(egg(x - 0.42, v - 0.5, n - 0.29, 0.13, 0.13, 0.07), 3);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- Zorbcaps: Golem v3 --------------------------------------------------------------------------------------
// A block of worn stone: a brow with a square spiral cut into its middle, over seven great lumps of teeth that run down into the front.

const golemthreeSpiral = [-0.04, 0.0, 0.05, 0.0, 0.05, -0.09, -0.13, -0.09, -0.13, 0.1, 0.15, 0.1, 0.15, -0.19, -0.23, -0.19, -0.23, 0.2, 0.25, 0.2, 0.25, -0.2];
const golemthreeTeeth = [0.12, 0.17, 0.11, 0.15, 0.18, 0.12, 0.14];
const golemthreeBrow = [0.3, 1.1, 0.96, 0.86, 0.94, 0.52, 0.72, 0.46, 0.42, 0.3, 0.3, 0.26];

model('12cc91be', 'Zorbcaps', 'Golem v3', 'body block teeth jaw eye', { block: 'body', teeth: 'body', jaw: 'teeth', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.3, 1.1, 0.24, 0.24), 0);
  if (n > -0.5) {
    // Hollows for the eyes, under brows that slant in towards the stone.
    carve(egg((ax - 0.64) * 0.94 - (v - 0.28) * 0.34, (v - 0.28) * 0.94 + (ax - 0.64) * 0.34, n - 0.3, 0.27, 0.15, 0.2), 0.05, 0);
    melt(smax(poly(ax, v, golemthreeBrow), n - 0.4 + 0.24 * ax, 0.07), 0.03, 0);
    add(ball(ax - 0.62, v - 0.31, n - 0.2, 0.1), 4);
    carve(smax(abs(v - 0.14 - 0.05 * x * x) - 0.09, 0.14 - n, 0.05), 0.05, 0);
    // The brow stone, bevelled all round.
    const t = n - 0.4 + 0.12 * (v - 0.6);
    add(smax(max(ax - 0.47 + 0.08 * v, 0.14 - v, v - 1.02), max(t, t * 0.6 + 0.3 - v * 0.8, t * 0.6 + (ax + 0.08 * v) * 0.8 - 0.31), 0.03), 1);
    if (n > 0.2 && material() === 1) {
      let d = 9;
      for (let i = 2; i < golemthreeSpiral.length; i += 2) d = min(d, line(x, v - 0.66, golemthreeSpiral[i - 2], golemthreeSpiral[i - 1], golemthreeSpiral[i], golemthreeSpiral[i + 1], 0.023));
      sink(d, 0.05, 1, 0.015);
    }
    // Teeth, running down into the jaw.
    if (v < 0.5) {
      melt(smax(box(x, v + 0.62, n - 0.02, 0.97, 0.64, 0.27, 0.22), -0.95 - y, 0.2), 0.08, 0);
      const i = clamp(round(x / 0.27 + 3), 0, 6), p = x - (i - 3) * 0.27 - 0.025 * sin(i * 2.6), b = 0.3 - 0.24 * x * x;
      const l = golemthreeTeeth[i] - 0.1 + 0.05 * ax;
      melt(egg(p, v - l + 0.1, n - b, 0.142, 0.2, 0.15), 0.03, 2);
      melt(smax(limb(p, v, n, 0.01, l - 0.2, b + 0.01, 0.02 - 0.05 * sin(i * 1.9), -0.62 - 0.12 * sin(i * 4.1), b - 0.03, 0.142, 0.1), -0.99 - y, 0.1), 0.07, 2);
      if (material() === 2) paint(v - l + 0.3, 3);
    }
    if (dist() < 0.05) swell(0.05 * noise(x * 4.5, v * 4.5, n * 4.5, 5) - 0.02);
  }
  // Everything from the lip down is jaw.
  if (material() === 0) paint(v - max(0, y + 0.3) * C + (n > 0.1 ? 0.06 : 0.14), 3);
  return dist();
}, { step: 0.65 });

// --- Zorbcaps: Golem v2 ----------------------------------------------------------------------------------------
// A rough key of cut clay. The top is its face: one brow, a pair of slots, and a lip with nicks in it.

const golemtwoNicks = [[-0.3, 0.08, 0.26], [-0.04, 0.05, 0.14], [0.2, 0.08, 0.24]];

model('65cba128', 'Zorbcaps', 'Golem v2', 'body band eye', { band: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.7, 0.03, 0, 1.02), 0);
  // Knife cuts along the edges of the top.
  carve(-(z - 1.02 + 0.62 * max(0, -y - 0.42)) * 0.85, 0.02, 0);
  carve(-(z - 1.02 + 0.8 * max(0, y - 0.6)) * 0.78, 0.02, 0);
  carve(-(z - 1.02 + 0.8 * max(0, ax - 0.56 + 0.05 * sin(y * 7))) * 0.78, 0.02, 0);
  carve(-(ax + abs(y - 0.02) - 1.78 + 0.5 * z) * 0.68, 0.04, 0);
  if (z > 0.3 && dist() < 0.3) {
    // One groove runs round the head under the brow, which drops between the eyes.
    const brow = y - 0.2 + 0.22 * smooth(0.27, 0.22, ax), lip = -0.14 + 0.03 * sin(x * 9 + 1) - y, g = max(brow, lip);
    carve(max(g, 0.89 - z), 0.03, 1);
    if (ax > 0.5) carve(max(g, 0.94 - 0.294 * z - ax), 0.03, 1);
    // The eyes.
    const e = rect(ax - 0.41, y - 0.1, 0.17, 0.11, 0.05);
    carve(max(e, 0.76 - z), 0.02, 0);
    add(max(rect(ax - 0.41, y - 0.1, 0.155, 0.1, 0.05), z - 0.83 - 0.03 * noise(x * 9, y * 9, 1, 2)), 2);
    // Nicks in the lip and the brow, a crack out of the corner of one eye.
    for (const [a, w, h] of golemtwoNicks) carve(max((abs(x - a - 0.1 * (y + 0.12)) - w * clamp((y + 0.14 + h) / h)) * 0.9, y + 0.1, 0.88 - z), 0.015, 0);
    carve(max((abs(x - 0.22 - 0.15 * (y - 0.5)) - 0.05 * clamp((y - 0.42) / 0.26)) * 0.9, 0.42 - y, 0.92 - z), 0.015, 0);
    if (x > 0.5) carve(max(abs(y - 0.02 + 0.5 * (0.95 - z) + 0.05 * sin(z * 14)) - 0.022, 0.92 - 0.3 * z - x), 0.02, 0);
  }
  if (dist() < 0.05) swell(0.03 * (noise(x * 3.2, y * 3.2, z * 3.2, 4) - 0.5));
  return dist();
}, { step: 0.7 });

// --- Ritual Master: Xeno Watcher ----------------------------------------------------------------------------------
// A skull under glass, smooth as a pebble: eyes like lamps in wide shallow rings, and rows of teeth that barely stand out.

const xenoFang = [0.5, -0.06, 0.68, -0.06, 0.66, -0.34, 0.55, -0.62], xenoTusk = [0.66, -0.96, 0.9, -0.96, 0.88, -0.62, 0.74, -0.28];
const xenoNose = [-1, 0.24, 0.09, 0.23, 0.2, 0.02, 0.17, -0.05, 0.08, -0.05, 0, 0.01, -1, 0.01];

model('909e035d', 'Ritual Master', 'Xeno Watcher', 'body ring eye nose jaw tooth mouth fang seam', { ring: 'body', eye: 'body', nose: 'body', jaw: 'body', tooth: 'jaw', mouth: 'jaw', fang: 'jaw', seam: 'jaw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.34, 1.02, 0.18, 0.24), 0);
  if (n > -0.5) {
    melt(egg(x, v - 0.36, n - 0.02, 0.88, 0.62, 0.28), 0.14, 0);
    melt(egg(x, v + 0.44, n - 0.02, 0.84, 0.52, 0.24), 0.14, 0);
    paint(v - 0.02, 4);
    if (dist() < 0.05 && ax > 0.3 && abs(v - 0.02) < 0.045) { paint(-1, 8); swell(-0.012); }
    if (n > 0 && dist() < 0.3) {
      // Each eye sits in a wide dish with a thin rim.
      const e = hypot(ax - 0.42, v - 0.32), r = disc((ax - 0.45) * 0.96 + (v - 0.3) * 0.2, (v - 0.3) * 0.96 - (ax - 0.45) * 0.2, 0.36, 0.39);
      if (abs(r) < 0.03) paint(-1, 1);
      swell(0.03 * smooth(0.05, 0, abs(r)) - 0.05 * smooth(-0.02, -0.12, r));
      if (e < 0.25) paint(-1, 1);
      add(ball(ax - 0.42, v - 0.32, n - 0.17, 0.185), 2);
      // The nose, a flat plate with two holes.
      raise(poly(ax, v, xenoNose), 0.05, 3, 0.05);
      carve(egg(ax - 0.09, v - 0.06, n - 0.38, 0.035, 0.07, 0.1), 0.02, 3);
      // A shallow mouth between two rows of teeth, and a smaller row inside it.
      sink(rect(x, v + 0.47, 0.46, 0.15, 0.06), 0.06, 6, 0.04);
      raise(max(abs(every(x, 6, 0.16)) - 0.066, abs(v + 0.2) - 0.12), 0.03, 5, 0.05);
      raise(max(abs(every(x, 8, 0.105)) - 0.038, abs(v + 0.47) - 0.06), 0.035, 5, 0.04);
      raise(max(abs(every(x, 7, 0.13)) - 0.052, abs(v + 0.7) - 0.09), 0.03, 5, 0.05);
      // Fangs down, tusks up.
      raise(poly(ax, v, xenoFang), 0.04, 7, 0.06);
      raise(poly(ax, v, xenoTusk), 0.045, 7, 0.06);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Ritual Master: Protoplasmoid v3 (Windowlicker) ---------------------------------------------------------------------
// A skull set in the front of a tall narrow block of resin, its tongue hanging down below it against the glass.

const windowlickerNose = [-1, 0.0, 0.06, 0.0, 0.16, -0.24, 0.07, -0.3, 0, -0.24, -1, -0.24];

model('5fecb260', 'Ritual Master', 'Protoplasmoid v3 (Windowlicker)', 'body skull socket eye nose tongue', { eye: 'skull', socket: 'body', nose: 'socket', tongue: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.6, 0.06, 1.5, 0.56, 0.1), 0);
  if (n > 0.1 && dist() < 0.5) {
    // A shallow window leaves the edges of the block standing round the skull.
    carve(max(rect(x, v + 0.02, 0.67 - 0.14 * v, 0.62, 0.14), 0.47 - n), 0.03, 0);
    const N = n - 0.26, w = (v + 0.15) * 0.92;
    // The cranium fills the top of it; brow, cheekbones and upper jaw hang below.
    add(egg(x, w - 0.42, N, 0.67, 0.48, 0.34), 1);
    melt(limb(ax, w, N, 0.14, 0.26, 0.26, 0.6, 0.3, 0.16, 0.09, 0.09), 0.07, 1);
    melt(tube(ax, w, N, [0.24, -0.16, 0.26, 0.11, 0.52, -0.15, 0.24, 0.11, 0.73, 0.02, 0.18, 0.09, 0.67, 0.3, 0.12, 0.08]), 0.05, 1);
    melt(egg(x, w + 0.2, N - 0.14, 0.52, 0.2, 0.22), 0.05, 1);
    carve(egg(ax - 0.39, w - 0.1, N - 0.32, 0.25, 0.22, 0.25), 0.04, 2);
    add(ball(ax - 0.385, w - 0.1, N - 0.19, 0.155), 3);
    if (w > 0.5 && ax < 0.1) sink(line(x, w, 0.02 * sin(w * 20), 0.52, 0, 0.9, 0.012), 0.03, 2, 0.02);
    carve(max(poly(ax, w - 0.24, windowlickerNose), 0.16 - N), 0.02, 4);
    // The dark under the teeth.
    carve(max(rect(x, w + 0.52, 0.56, 0.17, 0.1), 0.14 - N), 0.05, 2);
    const t = 0.24 * x * x;
    add(limb(every(x, 8, 0.124), w, N, 0, -0.32 + t, 0.28, 0, -0.43 + t, 0.3, 0.066, 0.052), 1);
  }
  // The tongue comes out between them and down the front, split by a groove.
  if (y < -0.3 && z < 1) {
    const q = x + 0.1 * smooth(0.5, 0.1, z), d = min(limb(0, y, z, 0, -0.6, 0.62, 0, -0.85, 0.47, 0.1), limb(0, y, z, 0, -0.85, 0.47, 0, -0.97, 0.12, 0.1, 0.08));
    add(smax(d - 0.03 * smooth(0.3, 0, abs(q)) + 0.04 * smooth(0.06, 0, abs(q)), abs(q) - 0.25 + 0.1 * smooth(0.3, 0.05, z), 0.1), 5);
  }
  return dist();
}, { step: 0.65 });

// --- Kaphaus: Gatekeeper ---------------------------------------------------------------------------------------------------------
// A long, let-down face, nearly as wide as the key, pushing out of a block that is all pipes and holes.

const gatekeeperMask = [-1, 0.68, 0.3, 0.7, 0.66, 0.82, 0.86, 0.7, 0.85, 0.36, 0.73, 0.08, 0.74, -0.18, 0.6, -0.45, 0.58, -0.78, 0.34, -0.98, -1, -1.0];
// Pipes in the front, x v a b, in the top, x y a b, and in the sides, y z a b.
const gatekeeperFront = [[-0.84, 0.06, 0.09, 0.15], [-0.78, -0.42, 0.1, 0.17], [-0.62, -0.86, 0.15, 0.09], [0.86, 0.14, 0.1, 0.13], [0.8, -0.38, 0.1, 0.22], [0.6, -0.86, 0.15, 0.1]];
const gatekeeperTop = [[-0.06, 0.6, 0.17, 0.12], [-0.5, 0.64, 0.15, 0.1], [0.4, 0.64, 0.16, 0.1]];
const gatekeeperSide = [[0.12, 0.56, 0.2, 0.25], [-0.34, 0.78, 0.1, 0.12], [-0.36, 0.34, 0.13, 0.13], [0.6, 0.74, 0.12, 0.12], [0.52, 0.24, 0.17, 0.11], [0.04, 0.14, 0.18, 0.07]];

model('2585c84e', 'Kaphaus', 'Gatekeeper', 'body mask eye chin hole pipe', { mask: 'body', eye: 'mask', chin: 'mask', hole: 'body', pipe: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.06, 0.1, 0.16), 0);
  if (dist() < 0.2) {
    if (n > -0.1 && z < 1) for (const [a, b, p, q] of gatekeeperFront) {
      const d = disc(x - a, v - b, p, q);
      if (d < 0.2) { melt(hypot(d, n - 0.09) - 0.055, 0.04, a > 0.8 || a === 0.6 ? 5 : 0); carve(max(d + 0.025, (b < -0.6 ? 0.06 : -0.1) - n), 0.02, 4); }
    }
    if (z > 0.8) for (const [a, b, p, q] of gatekeeperTop) {
      const d = disc(x - a, y - b, p, q);
      if (d < 0.2) { melt(hypot(d, z - 1.05) - 0.055, 0.04, 0); carve(max(d + 0.025, 0.86 - z), 0.02, 4); }
    }
    if (ax > 0.7) for (const [a, b, p, q] of gatekeeperSide) {
      const d = disc((y - a) * (x > 0 ? 1 : 0.9), z - b, p, q), s = 0.98 - 0.095 * z;
      if (d < 0.2) { melt(hypot(d, ax - s + 0.03) - 0.055, 0.05, 0); carve(max(d + 0.025, s - 0.14 - ax), 0.03, 4); }
    }
  }
  if (n > 0) {
    // The mask: wide at the brow, long in the lip.
    melt(smax(poly(ax, v, gatekeeperMask), n - 0.36 + 0.1 * ax, 0.2), 0.02, 1);
    melt(limb(ax, v, n, 0.12, 0.54, 0.31, 0.7, 0.68, 0.22, 0.09, 0.11), 0.1, 1);
    melt(limb(x, v, n, 0, 0.44, 0.31, 0, -0.06, 0.36, 0.1, 0.2), 0.14, 1);
    carve(egg(ax - 0.48, v - 0.38, n - 0.42, 0.28, 0.23, 0.16), 0.05, 1);
    add(ball(ax - 0.48, v - 0.38, n - 0.25, 0.21), 2);
    // The mouth is one deep arch over a round, scratched chin.
    melt(tube(ax, v, n, [0, -0.08, 0.42, 0.13, 0.32, -0.18, 0.37, 0.12, 0.56, -0.5, 0.26, 0.1]), 0.1, 1);
    carve(tube(ax, v, n, [0, -0.25, 0.54, 0.08, 0.26, -0.33, 0.5, 0.075, 0.44, -0.6, 0.43, 0.05, 0.45, -0.76, 0.4, 0.02]), 0.05, 1);
    melt(smax(disc(x, v + 0.63, 0.39, 0.3), n - 0.42 + 0.1 * (v + 0.63), 0.14), 0.02, 3);
    if (dist() < 0.04) {
      if (material() === 3) sink(min(line(x, v, -0.14, -0.5, 0.0, -0.8, 0.012), line(x, v, 0.0, -0.44, 0.12, -0.76, 0.012), line(x, v, -0.16, -0.7, 0.16, -0.58, 0.012)), 0.025, 3, 0.02);
      else if (material() === 1 && x > 0.2) sink(min(line(x, v, 0.36, 0.14, 0.48, -0.14, 0.012), line(x, v, 0.32, -0.04, 0.5, 0.04, 0.012)), 0.03, 1, 0.02);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- PrimeCaps: Lurv v2 --------------------------------------------------------------------------------------
// A sloth, all smile, with both hands folded over the top of a heart.

const lurvtwoHeart = [-1, -0.7, 0, -0.7, 0.14, -0.62, 0.34, -0.64, 0.42, -0.76, 0.28, -0.92, 0, -1.04, -1, -1.04];

model('d0c7788a', 'PrimeCaps', 'Lurv v2', 'body trim face patch eye nose mouth paw heart', { trim: 'body', face: 'body', nose: 'patch', mouth: 'nose', patch: 'face', paw: 'patch', heart: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.12, 0.2, 0.16), 0);
  // A tuft of hair at the parting.
  melt(tube(x, v, n, [0.2, 0.86, 0.0, 0.16, -0.12, 1.0, 0.02, 0.12, -0.3, 1.12, 0.04, 0.03]), 0.12, 0);
  if (n > -0.3) {
    // Coat below, combed down from the tuft, and the round face let into it.
    const f = disc(x, v - 0.32, 0.87, 0.66);
    if (dist() < 0.06 && f > -0.02) swell(0.018 * smooth(0.04, 0.3, z) * sin(atan2(x + 0.15, 1.35 - v) * 46 + 3 * noise(x * 3, v * 3, n * 3, 4)));
    melt(max(hypot(f, n - 0.14) - 0.06, v - 1, 0.36 - v), 0.08, 1);
    if (n > 0) {
      melt(egg(x, v - 0.32, n - 0.08, 0.85, 0.65, 0.3), 0.03, 2);
      // Smooth patches, sagging outwards, with a round eye high in each.
      const p = (ax - 0.57) * 0.86 - (v - 0.36) * 0.51, q = (v - 0.36) * 0.86 + (ax - 0.57) * 0.51;
      const patch = disc(p, q, 0.35, 0.25);
      if (patch < 0.04) raise(patch, 0.035, 3, 0.06);
      carve(ball(ax - 0.47, v - 0.44, n - 0.44, 0.185), 0.04, 3);
      add(ball(ax - 0.47, v - 0.44, n - 0.25, 0.155), 4);
      // A broad closed smile, then the flat nose over it.
      const lip = max(disc(x, v - 0.1, 0.4, 0.3), v - 0.05 - 0.42 * x * x);
      if (lip < 0.04) raise(lip, 0.05, 6, 0.06);
      carve(tube(ax, v, n, [0, 0.03, 0.45, 0.035, 0.22, 0.05, 0.42, 0.035, 0.44, 0.13, 0.36, 0.03]), 0.015, 6);
      melt(limb(x, v, n, 0, 0.58, 0.3, 0, 0.34, 0.35, 0.11, 0.13), 0.06, 5);
      melt(egg(x, v - 0.25, n - 0.42, 0.2, 0.135, 0.12), 0.04, 5);
      carve(egg(ax - 0.08, v - 0.24, n - 0.54, 0.035, 0.045, 0.06), 0.01, 5);
      // The heart, then the hands on it: three long fingers each.
      add(smax(poly(ax, v, lurvtwoHeart), n - 0.44 + 0.7 * x * x + 0.5 * (v + 0.8) ** 2, 0.1), 8);
      let d = 9;
      for (let i = -1; i < 2; i++) d = min(d, tube(ax, v, n, [0.045, -0.5 + i * 0.075, 0.42, 0.055, 0.22, -0.46 + i * 0.105, 0.47, 0.08, 0.48, -0.47 + i * 0.12, 0.42, 0.088, 0.72, -0.6 + i * 0.11, 0.26, 0.085]));
      add(d, 7);
      melt(limb(ax, v, n, 0.8, -0.7, 0.12, 0.84, -0.78, 0.08, 0.14, 0.14), 0.05, 1);
    }
  }
  return dist();
}, { step: 0.6 });

// --- PrimeCaps: Lurv ---------------------------------------------------------------------------------------------
// The first of the sloths: drooping rings round its eyes, a mouth like a plate, long fingers over a heart.

const lurvHeart = [-1, -0.72, 0, -0.72, 0.12, -0.62, 0.3, -0.62, 0.38, -0.74, 0.25, -0.9, 0, -1.06, -1, -1.06];
const lurvMouth = [-1, 0.08, 0.2, 0.08, 0.42, 0.14, 0.46, 0.06, 0.34, -0.14, 0.16, -0.25, -1, -0.25];

model('b12b6052', 'PrimeCaps', 'Lurv', 'body patch eye mouth paw heart', { mouth: 'patch', paw: 'patch', heart: 'eye', patch: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.22, 1.12, 0.18, 0.18), 0);
  melt(tube(x, v, n, [-0.24, 0.84, 0.0, 0.2, 0.08, 1.02, 0.06, 0.16, 0.32, 1.2, 0.08, 0.03]), 0.12, 0);
  if (n > -0.3) {
    // Long hair down the sides, the face a smooth bulge between.
    melt(egg(ax - 0.64, v + 0.62, n - 0.04, 0.32, 0.3, 0.24), 0.12, 0);
    const f = disc(x, v - 0.3, 0.88, 0.7);
    if (dist() < 0.06 && f > -0.04) swell(0.022 * smooth(0.04, 0.3, z) * sin(atan2(x - 0.15, 1.4 - v) * 38 + 3.4 * noise(x * 3, v * 3, n * 3, 6)));
    if (n > 0) {
      melt(egg(x, v - 0.3, n - 0.08, 0.88, 0.68, 0.33), 0.02, 0);
      // Rings.
      const r = smin(hypot(ax - 0.48, v - 0.46) - 0.28, line(ax, v, 0.56, 0.36, 0.78, 0.14, 0.12), 0.2);
      if (r < 0.03) { raise(r, 0.06, 1, 0.06); carve(max(disc(ax - 0.48, v - 0.46, 0.2, 0.2), 0.33 - 0.14 * ax - n), 0.04, 1); }
      add(ball(ax - 0.48, v - 0.46, n - 0.24, 0.15), 2);
      // The plate with its grin, and the nose sitting on top.
      const m = poly(ax, v, lurvMouth) - 0.03;
      if (m < 0.03) raise(m, 0.07, 3, 0.06);
      carve(tube(ax, v, n, [0, -0.09, 0.46, 0.045, 0.2, -0.06, 0.44, 0.045, 0.37, 0.04, 0.37, 0.035]), 0.015, 3);
      melt(egg(x, v - 0.17, n - 0.42, 0.24, 0.12, 0.12), 0.03, 3);
      carve(egg(ax - 0.08, v - 0.18, n - 0.54, 0.03, 0.035, 0.05), 0.015, 3);
      // Heart and hands.
      add(smax(poly(ax, v, lurvHeart), n - 0.44 + 0.7 * x * x + 0.5 * (v + 0.8) ** 2, 0.1), 5);
      let d = 9;
      for (let i = -1; i < 2; i++) d = min(d, tube(ax, v, n, [0.04, -0.56 + i * 0.07, 0.44, 0.05, 0.2, -0.48 + i * 0.095, 0.47, 0.068, 0.5, -0.46 + i * 0.11, 0.39, 0.075, 0.76, -0.57 + i * 0.1, 0.22, 0.068]));
      add(d, 4);
    }
  }
  return dist();
}, { step: 0.6 });

// --- SodieCaps: Summoner -----------------------------------------------------------------------------------------------------------------------
// A skull in a crumpled wizard's hat, laid out in the sunken top of a plain key.

model('6978d686', 'SodieCaps', 'Summoner', 'body tray hat skull socket eye tooth', { tray: 'body', hat: 'body', skull: 'body', socket: 'skull', eye: 'socket', tooth: 'skull' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0, 0.98), 0);
  if (z > 0.6) {
    carve(max(rect(x, y - 0.04, 0.63, 0.63, 0.12), 0.9 - z), 0.03, 1);
    // Everything leans a touch to one side.
    const p = x * 0.995 + (y - 0.1) * 0.1, q = (y - 0.1) * 0.995 - x * 0.1 + 0.1, ap = abs(p), t = z - 0.9;
    // Skull: broad at the eyes, teeth hanging over the front edge.
    add(smax(egg(p, q + 0.26, t + 0.02, 0.58, 0.46, 0.35), -0.66 - q, 0.05), 3);
    melt(egg(ap - 0.38, q + 0.44, t - 0.08, 0.16, 0.14, 0.14), 0.06, 3);
    carve(egg(ap - 0.25, q + 0.27, t - 0.36, 0.17, 0.14, 0.2), 0.03, 4);
    add(ball(ap - 0.25, q + 0.27, t - 0.16, 0.085), 5);
    melt(limb(p, q, t, 0, -0.16, 0.3, 0, -0.38, 0.34, 0.04, 0.05), 0.04, 3);
    carve(egg(ap - 0.035, q + 0.42, t - 0.4, 0.025, 0.035, 0.06), 0.015, 4);
    if (dist() < 0.04 && material() === 3) sink(line(ap, q, 0.12, -0.5, 0.46, -0.4, 0.014), 0.03, 3, 0.02);
    melt(limb(ap, q, t, 0, -0.44, 0.27, 0.42, -0.54, 0.16, 0.055, 0.045), 0.05, 3);
    add(limb(every(p, 9, 0.1), q + 0.4 * p * p, t, 0, -0.57, 0.2 - 0.3 * p * p, 0, -0.63, 0.14 - 0.3 * p * p, 0.048, 0.042), 6);
    // The hat: a floppy brim, then a cone wound with creases to a bent tip.
    const b = q + 0.02 - 0.12 * p * p;
    const cone = tube(p, q, t, [0, 0.0, -0.02, 0.56, -0.05, 0.36, 0.06, 0.37, -0.14, 0.7, 0.12, 0.19, -0.26, 0.86, 0.16, 0.09]);
    add(smax(cone, -b, 0.04), 2);
    if (material() === 2 && dist() < 0.06) swell(0.03 * sin(q * 26 + 5 * p + 5 * noise(p * 3, q * 3, t * 3, 4)) + 0.02 * noise(p * 14, q * 14, t * 14, 2));
    add(egg(p, b, t - 0.08, 0.72, 0.08, 0.37) - 0.015 * noise(p * 9, q * 9, t * 9, 6), 2);
  }
  return dist();
}, { step: 0.6 });

// --- GTB: Stereo Bandit ----------------------------------------------------------------------------
// A soft bundle standing upright: a neckerchief in gentle chevrons down the whole front, paper 3D glasses from side to side, and a
// hat resting on them, its brim curled up either end.

model('b1b31c98', 'GTB', 'Stereo Bandit', 'body point frame left right hat brim fold', { point: 'body', right: 'left', hat: 'body', brim: 'hat', frame: 'body', fold: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y - 0.07 * z, z, 0.82, 0.34, 0, 1.3), 0);
  // The flap: a broad triangle over the front, its tip near the desk; round the sides the cloth hangs in level folds.
  const flap = y < 0 ? 0.16 + 0.62 * ax - z : 1, t = 0.09 * smooth(0.06, -0.04, flap) * smooth(1, 0.75, ax);
  if (y < 0) swell((t + 0.07 * smooth(0.5, 0, ax) * smooth(0.0, 0.3, z)) * smooth(1.05, 0.85, z));
  if (dist() < 0.05) {
    const u = t > 0.03 ? z - 0.62 * ax : 0.8 * z + 0.1 * sin(x * 3 + y * 3), g = sin(u * 25 + 5 * noise(x * 1.6, z * 1.6, y * 1.6, 5));
    if (g > 0.6) paint(-1, 7);
    if (y < -0.5 && ax < 0.24 - 0.1 * noise(x * 6, z * 6, 2, 4) && t > 0.03) paint(-1, 1);
    swell(0.014 * g * smooth(0.02, 0.2, z));
  }
  if (z > 0.6) {
    // Glasses: one straight bar leaning back, a notch for the nose, a pane set in either side.
    const p = y + 0.66, q = z - 1.08, u = p * 0.643 + q * 0.766, n = q * 0.643 - p * 0.766, notch = max(ax * 0.8 - (0.02 - u) * 0.6, u - 0.02);
    add(smax(max(rect(x, u, 1.05, 0.2, 0.05), -notch), abs(n - 0.05) - 0.09, 0.04), 2);
    carve(max(rect(ax - 0.52, u - 0.015, 0.32, 0.125, 0.03), 0.09 - n), 0.02, x < 0 ? 3 : 4);
    // Their arms run back along the head.
    add(box(ax - 0.9, y + 0.12, z - 1.1, 0.11, 0.42, 0.08, 0.03), 2);
    // Hat: a wide brim tipped forward and curled up at the ends, with a low pinched crown.
    const o = disc(x, y - 0.21, 1.0, 0.63), h = 1.36 + 0.1 * y + 0.26 * x * x;
    add(smax(o, abs(z - h) - 0.07, 0.07), 5);
    if (material() === 5) paint(-0.1 - o, 6);
    melt(egg(x, y - 0.28, z - 1.38, 0.52, 0.36, 0.36), 0.08, 5);
    carve(limb(x, y, z, 0, -0.1, 1.74, 0, 0.6, 1.8, 0.09, 0.09), 0.08, 5);
  }
  return dist();
}, { step: 0.6 });

// --- Hot Keys Project: Specter ---------------------------------------------------------------------
// A gas mask looking out of a hood: two round panes, a filter in front and a can on either side.

model('6bb0a89b', 'Hot Keys Project', 'Specter', 'body stud mask rim lens ring plug can', { stud: 'body', mask: 'body', rim: 'mask', ring: 'can', plug: 'ring', can: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.12, 0.36, 0.14), 0);
  // Cloth falls in soft pleats down the sides.
  if (n < 0.24 && dist() < 0.05) swell(0.014 * sin((abs(y) > abs(x) ? x : y) * 17 + 2 * z));
  if (n > 0) {
    const arch = max(disc(x, v + 0.06, 0.74, 0.86), -0.86 - v);
    raise(abs(arch - 0.05) - 0.05, 0.05, 0, 0.05);
    carve(max(arch, 0.1 - n), 0.05, 0);
    // Strap ends riveted to the hood.
    for (const [a, b, r] of [[0.6, 0.62, 0.075], [0.68, 0.52, 0.06], [0.7, 0.64, 0.05]]) add(ball(ax - a, v - b, n - 0.4, r), 1);
    // Mask.
    add(egg(x, v + 0.04, n - 0.1, 0.68, 0.84, 0.32), 2);
    melt(limb(x, v, n, 0, -0.16, 0.34, 0, -0.42, 0.42, 0.18, 0.3), 0.08, 2);
    melt(limb(ax, v, n, 0.1, -0.44, 0.42, 0.44, -0.5, 0.44, 0.2, 0.17), 0.06, 2);
    const e = disc(ax - 0.31, v - 0.2, 0.25, 0.3), t = n - 0.4 + 0.18 * (ax - 0.31);
    add(smax(e - 0.045, abs(t) - 0.09, 0.03), 3);
    carve(max(e, 0.05 - t), 0.01, 4);
    // Filter.
    const f = hypot(x, v + 0.46);
    add(smax(f - 0.32, abs(n - 0.66) - 0.14, 0.05), 5);
    carve(max(f - 0.21, 0.74 - n), 0.02, 5);
    add(smax(f - 0.185, abs(n - 0.7) - 0.09, 0.03), 6);
    if (material() === 6 && n > 0.74 && min(rect(ax - 0.06, v + 0.46, 0.018, 0.09), rect(x, v + 0.36, 0.1, 0.018)) < 0) swell(-0.03);
    // Cans pointing down and out, ribbed, with a cross on the lid.
    const p = (ax - 0.7) * 0.72 - (v + 0.6) * 0.52 + (n - 0.5) * 0.46, q = (ax - 0.7) * 0.585 + (v + 0.6) * 0.81, s = (n - 0.5) * 0.888 - ((ax - 0.7) * 0.72 - (v + 0.6) * 0.52) * 0.518;
    const r = hypot(q, s);
    add(smax(r - 0.26 - 0.03 * smooth(-0.05, 0.08, p) + 0.03 * smooth(0.035, 0.02, abs(p + 0.05)), abs(p) - 0.2, 0.04), 7);
    if (material() === 7 && p > 0.17 && (min(abs(q), abs(s)) < 0.02 || abs(r - 0.21) < 0.018)) swell(-0.025);
  }
  return dist();
}, { step: 0.6, defaults: { lens: '#c8ccd4' } });

// --- Ritual Master: Insectoid ----------------------------------------------------------------------
// An insect's head melted over a cap: a soft lumpy brow, large eyes at its corners, thin ringed feelers lying down the
// sides, and below the drooping lip a small wrinkled mouth between two smooth claws.

const insectoidcrease = [[0.08, 0.1, 0.14, 0.44, 0.1, 0.8, 0.04], [0.16, 0.02, 0.32, 0.4, 0.4, 0.9, 0.05], [0.24, -0.04, 0.34, 0.1, 0.36, 0.24, 0.03]];
const insectoidlip = [0.0, -0.1, 0.42, 0.07, 0.2, -0.2, 0.47, 0.1, 0.46, -0.26, 0.45, 0.115, 0.7, -0.16, 0.38, 0.1, 0.88, 0.06, 0.26, 0.06];
const insectoidclaw = [0.4, -0.44, 0.2, 0.14, 0.62, -0.5, 0.18, 0.21, 0.66, -0.72, 0.15, 0.21, 0.5, -0.92, 0.17, 0.16, 0.32, -0.92, 0.2, 0.09];

model('e954b588', 'Ritual Master', 'Insectoid', 'body eye feeler claw mouth', { feeler: 'body', claw: 'body', mouth: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.32, 1.02, 0.16, 0.24), 4);
  if (n > -0.5) {
    // The mouth: folds hanging one over the next, their edges torn.
    if (n > 0 && v < 0) {
      const w = (v - 0.45 * x * x + 0.05 * noise(x * 9, v * 3, 1, 6)) * 5.6, f = w - floor(w);
      add(smax(rect(x, v + 0.6, 0.62, 0.42, 0.1), n - 0.2 - 0.08 * (1 - f) * smooth(0, 0.2, f) - 0.04 * noise(x * 8, floor(w) * 3, 1, 4), 0.05) * 0.8, 4);
    }
    // Claws curling in from either side, flat across the back, fingers on the inner edge.
    if (ax > 0.15 && v < 0) {
      add(min(tube(ax, v, n, insectoidclaw), limb(ax, v, n, 0.5, -0.64, 0.24, 0.27, -0.66, 0.26, 0.1, 0.05)), 3);
      if (material() === 3 && dist() < 0.05) swell(0.025 * (noise(x * 6, v * 6, n * 5, 5) - 0.4));
    }
    // One heavy brow across the whole width.
    const edge = -0.14 - 0.12 * smooth(0.05, 0.4, ax) + 0.3 * smooth(0.5, 0.95, ax);
    const plate = max(rect(x, v - 0.36, 0.88 - 0.12 * smooth(0.3, 1, v), 0.66, 0.16), edge - v);
    add(smax(plate, egg(x, v - 0.3, n, 1.08, 1.12, 0.5), 0.08), 0);
    if (n > 0) {
      if (v > -0.15 && dist() < 0.14) {
        // Wandering creases that run down to the bridge, folds and pits between them.
        const p = ax + 0.13 * (noise(x * 3.2, v * 4.6, 1, 9) - 0.5), q = v + 0.1 * (noise(x * 4, v * 3, 2, 5) - 0.5), t = max(0, 0.35 - 0.2 * ax * ax - n);
        for (const [a, b, c, d, e, g, r] of insectoidcrease) carve(min(line(p, q, a, b, c, d, r), line(p, q, c, d, e, g, r * 0.7)) + t + 0.03, 0.1, 0);
        if (dist() < 0.05) swell(0.08 * (noise(x * 3.6, v * 3.6, n * 3, 3) - 0.5));
      }
      // The lip rolls outwards and droops, a second ribbed fold hanging under it.
      add(egg(ax - 0.44, v + 0.35 - 0.2 * (ax - 0.44) ** 2, n - 0.28, 0.4, 0.14, 0.15), 0);
      melt(tube(ax, v, n, insectoidlip), 0.05, 0);
      // Eyes in deep sockets at the outer corners, just above the lip.
      carve(ball(ax - 0.57, v - 0.16, n - 0.46, 0.27), 0.05, 0);
      add(egg(ax - 0.57, v - 0.16, n - 0.33, 0.205, 0.225, 0.2), 1);
    }
    // Feelers rooted at the top corners.
    melt(egg(ax - 0.52, v - 0.96, n - 0.08, 0.2, 0.12, 0.14), 0.07, 0);
    add(tube(ax, v, n, [0.6, 0.92, 0.12, 0.1, 0.82, 0.82, 0.14, 0.1, 0.92, 0.54, 0.15, 0.1, 0.95, 0.12, 0.09, 0.1, 0.9, -0.2, 0.08, 0.08]), 2);
    if (material() === 2 && dist() < 0.05) swell(0.018 * sin(atan2(v - 0.1, ax - 0.3) * 26));
  }
  return dist();
}, { step: 0.5 });

// --- SodieCaps: Poser: Nubbinator Collaboration ----------------------------------------------------
// Somebody far gone in a bear suit: a big pale face right down the front, buttons for eyes, a wide slack mouth and the tongue out.

model('8dacbeda', 'SodieCaps', 'Poser - Nubbinator Collaboration', 'body ear muzzle bear face eye cross lip tooth tongue string mouth', { ear: 'body', muzzle: 'body', bear: 'body', eye: 'face', lip: 'face', tooth: 'face', tongue: 'face', string: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.12, 0.36, 0.2), 0);
  // The bear on the hood: ears, eyes and a snub nose.
  add(smax(hypot(ax - 0.7, v - 0.88) - 0.29, abs(n - 0.22 + 0.3 * (ax - 0.7)) - 0.12, 0.08), 0);
  if (n > 0) carve(egg(ax - 0.71, v - 0.89, n - 0.42 + 0.3 * (ax - 0.7), 0.21, 0.21, 0.1), 0.03, 1);
  if (n > 0) {
    add(egg(x, v - 0.84, n - 0.36, 0.22, 0.17, 0.14), 2);
    add(egg(ax - 0.33, v - 0.82, n - 0.38, 0.09, 0.07, 0.08), 3);
    raise(min(line(ax, v, 0, 0.84, 0.07, 0.9, 0.028), line(x, v, 0, 0.84, 0, 0.76, 0.028)), 0.03, 3, 0.02);
    const o = disc(x, v + 0.13, 0.84, 0.8);
    raise(abs(o - 0.05) - 0.05, 0.045, 0, 0.08);
    if (dist() < 0.05 && material() === 0) swell(0.016 * noise(x * 9, v * 9, n * 9, 3));
    carve(max(o, 0.22 - n), 0.09, 0);
    add(smax(egg(x, v + 0.13, n - 0.02, 1.0, 1.0, 0.4), o, 0.04), 4);
    // Buttons, stitched on with a cross.
    const e = hypot(ax - 0.39, v - 0.15), p = ax - 0.39, q = v - 0.15;
    add(smax(e - 0.3, abs(n - 0.42) - 0.1, 0.08), 5);
    if (e < 0.33) { const c = min(line(x < 0 ? -p : p, q, -0.14, -0.13, 0.12, 0.14, 0.036), line(x < 0 ? -p : p, q, 0.12, -0.14, -0.11, 0.14, 0.036)); add(max(c, abs(n - 0.52) - 0.03), 6); }
    // Small nose, slack mouth.
    melt(tube(x, v, n, [0, 0.06, 0.4, 0.06, 0, -0.17, 0.46, 0.11]), 0.08, 4);
    melt(egg(ax - 0.13, v + 0.19, n - 0.44, 0.1, 0.08, 0.08), 0.05, 4);
    const m = disc(x, v + 0.52 + 0.3 * x * x, 0.42, 0.15);
    melt(max(abs(m) - 0.06, abs(n - 0.42) - 0.08), 0.06, 7);
    carve(max(m, 0.28 - n), 0.03, 11);
    for (let i = -2; i < 3; i++) add(box(x - i * 0.13, v + 0.45 + 0.03 * i * i, n - 0.43, 0.056, 0.055, 0.05, 0.02), 8);
    add(smax(tube((x - 0.06) * 0.62, v, n, [0, -0.56, 0.38, 0.11, 0.0, -0.7, 0.47, 0.12, 0.02, -0.92, 0.42, 0.11]), n - 0.56, 0.05), 9);
    // Drawstrings.
    add(tube(ax, v, n, [0.42, -0.9, 0.3, 0.05, 0.46, -1.08, 0.3, 0.05]), 10);
  }
  return dist();
}, { name: 'Poser: Nubbinator Collaboration', step: 0.5, defaults: { cross: '#1d1c20', mouth: '#2a1618' } });

// --- Alpha Keycaps: Jedi Blinker -------------------------------------------------------------------
// Blinker with his hood up: a tall hood that comes to a soft point, thick over the brow and thin round the jaw, fur combed
// outwards, big oval eyes, and a small mouth turned down between heavy cheeks.

const blinkertilt = [Math.cos(0.12), Math.sin(0.12)];

model('d88fe1bd', 'Alpha Keycaps', 'Jedi Blinker', 'body fur eye nose lid', { fur: 'body', nose: 'eye', lid: 'fur' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, bx = sqrt(x * x + 0.015) + 0.24;
  begin();
  // Pointed over the head, wide and square at the jaw.
  const o = v > 0 ? disc(bx, v, 1.21, 1.27) : rect(x, v + 0.2, 0.97, 0.74, 0.3);
  add(smax(smax(cap(x, y, z, 0.78, 0.3, 0, 1.68), n - 0.36, 0.16), o * 0.8, 0.16), 0);
  if (n > 0) {
    const f = v > -0.05 ? disc(bx, v + 0.05, 1.07, 1.1) : rect(x, v + 0.32, 0.83, 0.54, 0.24);
    carve(max(f, 0.1 - n), 0.05, 0);
    add(smax(egg(x, v + 0.06, n - 0.06, 0.94, 1.02, 0.34), f + 0.02, 0.05), 1);
    // Heavy cheeks either side of the mouth, a round chin below it.
    melt(tube(ax, v, n, [0.16, -0.24, 0.4, 0.12, 0.44, -0.38, 0.38, 0.2, 0.6, -0.62, 0.3, 0.17]), 0.1, 1);
    melt(egg(x, v + 0.66, n - 0.32, 0.28, 0.2, 0.16), 0.06, 1);
    if (material() === 1 && dist() < 0.06) {
      const a = atan2(x, v + 0.12), r = hypot(x, v + 0.12);
      swell(0.036 * (noise(a * 17 + 2 * noise(x * 4, v * 4, 1, 3), r * 5, 1, 7) - 0.5) * smooth(0.08, 0.3, r));
    }
    carve(tube(ax, v, n, [0, -0.43, 0.5, 0.06, 0.17, -0.48, 0.5, 0.055, 0.3, -0.66, 0.48, 0.045]), 0.04, 1);
    // Eyes: tall ovals leaning together, each in a thin lid.
    const p = (ax - 0.43) * blinkertilt[0] + (v - 0.27) * blinkertilt[1], q = (v - 0.27) * blinkertilt[0] - (ax - 0.43) * blinkertilt[1];
    add(egg(p, q, n - 0.3, 0.28, 0.35, 0.13), 4);
    add(egg(p, q, n - 0.33, 0.24, 0.31, 0.17), 2);
    // Nose.
    add(smax(poly(x, v, [-0.2, -0.1, 0, -0.03, 0.2, -0.1, 0.12, -0.17, 0, -0.22, -0.12, -0.17]) - 0.02, abs(n - 0.44) - 0.08, 0.05), 3);
  }
  return dist();
}, { step: 0.5 });

// --- Archetype: ExoKolk ----------------------------------------------------------------------------
// An octopus in armour: a long faceted helmet over a heap of rolled-up arms, on a slab of rock.

const exokolkside = [0.86, 1.0, 0.3, 0.96, -0.12, 1.06, -0.5, 0.96, -0.72, 0.6, -0.9, 0.52, -1.02, 0.78, -0.86, 1.28, -0.46, 1.72, 0.1, 1.96, 0.62, 1.82, 0.9, 1.36];
const exokolkhook = [0.24, -0.72, 0.95, 0.12, 0.3, -0.94, 0.56, 0.135, 0.44, -1.02, 0.32, 0.14, 0.66, -1.0, 0.36, 0.13, 0.76, -0.9, 0.6, 0.115, 0.64, -0.86, 0.8, 0.1, 0.5, -0.94, 0.72, 0.085];

model('14557300', 'Archetype', 'ExoKolk', 'body tip helmet light node neck base', { tip: 'body', neck: 'body', node: 'light', base: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(box(x, y, z - 0.08, 1.02, 1.02, 0.09, 0.02) - 0.03 * noise(x * 5, y * 5, z * 5, 2), 6);
  if (z > 0.1) {
    add(smax(cap(x, y, z, 0.62, 0.3, 0, 1.0), abs(x) - 0.8, 0.1), 5);
    // Arms rolled up on the flanks and at the back corners, one more hooked in front.
    const q = (z - 0.5) * 0.72 - (ax - 0.8) * 0.69, n = (ax - 0.8) * 0.72 + (z - 0.5) * 0.69;
    add(coil(-(y + 0.3), q, n - 0.04, 0.5, 1.7, 0.155, 0.3), 0);
    add(coil(-(y - 0.56), q - 0.06, n + 0.02, 0.44, 1.5, 0.15, 0.55), 0);
    add(tube(ax, y, z, exokolkhook), 1);
    add(ball(ax - 0.27, y + 1.04, z - 0.74, 0.07), 4);
    // Helmet: a ridge down the middle, sides falling away in flat panels.
    if (z > 0.4) {
      const width = 0.58 - 0.4 * smooth(0.15, -0.8, y) - 0.08 * smooth(0.5, 0.95, y);
      const lean = max(0, (ax - 0.09) * 0.35, (ax - 0.27) * 0.95, (ax - 0.42) * 2.4);
      const d = max(poly(y, z, exokolkside) + lean, ax - width) * 0.7;
      add(d, 2);
      // Panel lines, the visor gap, and a lamp on each temple.
      if (material() === 2 && d < 0.05) {
        if (abs(ax - 0.22 - 0.1 * smooth(-0.8, 0.4, y)) < 0.014 || abs(y + 0.42 + 0.3 * ax) < 0.014) swell(-0.02);
      }
      add(box(ax - 0.52, y - 0.02, z - 1.26 + 0.1 * y, 0.12, 0.2, 0.08, 0.03), 3);
      add(box(ax - 0.42, y + 0.4, z - 1.08 + 0.2 * (y + 0.4), 0.13, 0.17, 0.08, 0.02), 5);
      add(box(ax - 0.5, y + 0.42, z - 1.13 + 0.2 * (y + 0.4), 0.07, 0.1, 0.04, 0.01), 3);
    }
  }
  return dist();
}, { step: 0.55, defaults: { light: '#c8ccd0' } });

// --- Nightcaps: Half-Shell v1 ----------------------------------------------------------------------
// A turtle shell sitting on a plain cap: soft plates that wander over a high dome, and a thick rim turned out all the way round.

model('b33e4c58', 'Nightcaps', 'Half-Shell v1', 'body shell rim', { shell: 'body', rim: 'shell' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.12, 0, 0.8), 0);
  const u = x * 0.86, w = (y - 0.02) * 0.86, r = (abs(u) ** 2.8 + abs(w) ** 2.8) ** (1 / 2.8), low = 0.62 - 0.12 * smooth(0.5, 1, abs(x * y) * 1.4);
  // Rim: a soft lip cut into plates.
  if (z > 0.3) {
    const a = atan2(x, y) * 16 / (2 * PI);
    add(smax(r - 0.95, abs(z - low - 0.02 - 0.12 * smooth(0.95, 0.75, r)) - 0.1, 0.1) + 0.014 * smooth(0.09, 0, abs(a - round(a)) * r), 2);
    // Dome of plates pushed out of true, each swelling to a knob in the middle, the furrows between them soft.
    const h = low + 0.06 + 0.74 * sqrt(max(0, 1 - (r / 0.79) ** 2.4));
    const d = max(r - 0.74, (z - h) * 0.62);
    if (d < 0.12) {
      const g = 1 + 0.2 * r * r, X0 = x * g + 0.3 * (noise(x * 1.9, y * 1.9, 1, 7) - 0.5), Y0 = y * g + 0.3 * (noise(x * 1.9, y * 1.9, 5, 3) - 0.5), p = X0 * 0.96 - Y0 * 0.28 + 0.1, q = Y0 * 0.96 + X0 * 0.28 + 0.08, k = 0.6;
      const i = round(q / (k * 0.866)), j = round(p / k - (i & 1) * 0.5) + (i & 1) * 0.5;
      let e = 9;
      const ox = p - j * k, oy = q - i * k * 0.866;
      let bx = ox, by = oy, best = ox * ox + oy * oy;
      for (let s = -1; s < 2; s++) for (let t = -1; t < 2; t++) {
        const i2 = i + s, j2 = round(p / k - (i2 & 1) * 0.5) + t + (i2 & 1) * 0.5, X = p - j2 * k, Y = q - i2 * k * 0.866, D = X * X + Y * Y;
        if (D < best) { best = D; bx = X; by = Y; }
      }
      e = k / 2 - max(abs(bx), abs(bx) * 0.5 + abs(by) * 0.866);
      add(d - 0.055 * smooth(-0.01, 0.1, e) - 0.035 * smooth(0.12, 0.28, e) + 0.012 * smooth(0.03, 0, abs(e - 0.11)), 1);
    } else add(d - 0.08, 1);
  }
  return dist();
}, { step: 0.55 });

// --- Ritual Master: Helmutt ------------------------------------------------------------------------
// A battered helmet strapped together over a sharp faceted muzzle.

model('d41f3508', 'Ritual Master', 'Helmutt', 'body snout strap slot rivet', { snout: 'body', strap: 'body', rivet: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.08, 1.08, 0.16, 0.06), 0);
  // Cheek flaps folded back along the sides, riveted.
  if (ax > 0.7 && n < 0.2) {
    add(box(ax - 0.95 + 0.12 * z, y + 0.1, z - 0.42, 0.06, 0.8, 0.3, 0.04), 0);
    for (const [a, b] of [[-0.62, 0.3], [-0.2, 0.52], [0.24, 0.6]]) add(ball(ax - 1.02 + 0.12 * b, y - a, z - b, 0.075), 4);
  }
  if (n > 0) {
    // Lower edge of the helmet: an arch of torn, rounded teeth.
    const arch = 0.14 - 0.9 * max(0, (ax - 0.3) / 0.55) ** 1.7;
    const edge = arch - 0.15 * abs(sin(x * 8 + 0.6)) + 0.06;
    // Muzzle: flat faces meeting in one point.
    const w = v + 0.36, peak = max(ax * 0.72 + w * 0.12, w * 1.05 - ax * 0.1, -w * 0.8);
    add(max(n - 0.78 + 0.86 * peak, ax - 0.86, -0.95 - v, v - 0.3) * 0.75, 1);
    if (v < edge) paint(max(ax - 0.84, 0.05 - n), 1);
    if (material() === 1 && dist() < 0.04) swell(-0.014 * smooth(0.9, 1, sin(atan2(x, w + 0.02) * 7 + 5 * noise(x * 2, v * 2, 1, 2))));
    const o = max(ax - 0.95 + 0.06 * v, v - 0.97 - 0.04 * sin(x * 7), (edge - v) * 0.75, -0.9 - v);
    add(smax(o, n - 0.5 + 0.14 * smooth(0.4, 0.95, ax) - 0.05 * smooth(0.14, 0.02, v - edge), 0.05), 0);
    // Corners bent up.
    melt(limb(ax, v, n, 0.6, 0.8, 0.34, 0.9, 1.06, 0.46, 0.17, 0.05), 0.05, 0);
    // Slots to see through, plates standing proud above and below them.
    const s = rect(ax - 0.5, v - 0.42 - 0.03 * x, 0.36, 0.07, 0.02);
    if (material() === 0) raise(max(abs(s - 0.12) - 0.11, ax - 0.88), 0.09, 0, 0.06);
    carve(max(s, 0.18 - n), 0.015, 3);
    for (const [a, b, c] of [[0.56, 0.74, 0.17], [0.5, 0.2, 0.14], [-0.52, 0.74, 0.17], [-0.62, 0.18, 0.12]]) carve(max(abs(x - a - 0.06 * (v - b)) - 0.022, abs(v - b) - c, 0.38 - n), 0.04, 0);
    if (material() === 0 && dist() < 0.05) swell(0.05 * (noise(x * 5, v * 5, n * 5, 3) - 0.4));
    // Three straps bound over the middle.
    for (const [c, k, r] of [[-0.21, -0.12, 0.1], [0.0, 0.04, 0.12], [0.2, 0.14, 0.095]]) add(tube(x, v, n, [c + k, 0.96, 0.42, r, c + k * 0.3, 0.6, 0.55, r, c - k * 0.2, 0.3, 0.58, r, c, 0.02, 0.56, r * 1.1]), 2);
    if (material() === 2 && dist() < 0.05) swell(0.05 * (noise(x * 8, v * 5, 2, 4) - 0.4));
  }
  return dist();
}, { step: 0.5, defaults: { slot: '#1c1a1c' } });

// --- Navacaps: Pokcap G2 ---------------------------------------------------------------------------
// A boar demon: a third eye on the brow, a snout, two long tusks and a heavy lower lip.

model('61bd4719', 'Navacaps', 'Pokcap G2', 'body ear snout nostril eye gem tusk', { ear: 'body', snout: 'body', eye: 'body', gem: 'eye', tusk: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.1, 0.34, 0.2), 0);
  // Folds hanging off the sides.
  if (dist() < 0.06 && n < 0.3) swell(0.016 * sin(z * 17 + 5 * noise(x * 2, y * 2, z * 2, 2)));
  if (n > 0) {
    // Ears folded over at the corners.
    melt(limb(ax, v, n, 0.44, 0.88, 0.28, 0.88, 0.82, 0.32, 0.1, 0.12), 0.05, 0);
    melt(limb(ax, v, n, 0.9, 0.8, 0.3, 0.8, 0.44, 0.32, 0.11, 0.05), 0.04, 0);
    carve(egg(ax - 0.68, v - 0.66, n - 0.44, 0.16, 0.14, 0.16), 0.03, 1);
    // Brow bunched up over the snout, with creases running up it.
    melt(tube(ax, v, n, [0.06, 0.12, 0.4, 0.09, 0.36, 0.34, 0.38, 0.1, 0.72, 0.44, 0.26, 0.07]), 0.06, 0);
    if (v > 0.2 && ax < 0.6 && dist() < 0.05) swell(0.018 * sin(atan2(ax, v + 0.1) * 24 + 2 * noise(x * 4, v * 4, 1, 2)));
    // Eyes.
    const p = (ax - 0.42) * 0.93 + (v - 0.12) * 0.37, q = (v - 0.12) * 0.93 - (ax - 0.42) * 0.37;
    carve(egg(p, q, n - 0.46, 0.26, 0.15, 0.14), 0.05, 0);
    add(egg(p, q, n - 0.35, 0.18, 0.105, 0.1), 4);
    add(egg(x, v - 0.58, n - 0.42, 0.115, 0.125, 0.12), 5);
    // Cheeks, then the snout: broad below, narrow at the top.
    melt(limb(ax, v, n, 0.3, -0.2, 0.36, 0.72, -0.1, 0.24, 0.12, 0.12), 0.06, 0);
    melt(limb(x, v, n, 0, 0.2, 0.42, 0, -0.1, 0.52, 0.09, 0.2), 0.06, 2);
    melt(tube(ax, v, n, [0, 0.16, 0.6, 0.06, 0.15, -0.04, 0.68, 0.07, 0.28, -0.25, 0.6, 0.08, 0, -0.32, 0.66, 0.07]), 0.04, 2);
    melt(limb(x, v, n, 0, 0.1, 0.62, 0, -0.28, 0.66, 0.045, 0.05), 0.03, 2);
    carve(egg((ax - 0.125) * 0.92 + (v + 0.15) * 0.38, (v + 0.15) * 0.92 - (ax - 0.125) * 0.38, n - 0.72, 0.06, 0.115, 0.16), 0.02, 3);
    // Mouth line, and the lip and chin under it.
    carve(tube(ax, v, n, [0, -0.38, 0.42, 0.05, 0.4, -0.34, 0.38, 0.05, 0.86, -0.42, 0.26, 0.04]), 0.05, 0);
    melt(tube(ax, v, n, [0, -0.6, 0.3, 0.2, 0.5, -0.62, 0.26, 0.19, 0.84, -0.7, 0.1, 0.14]), 0.06, 0);
    if (v < -0.6 && dist() < 0.05) swell(0.014 * sin((v + 0.16 * ax * ax) * 24 + 3 * noise(x * 3, v * 3, 1, 4)));
    // Tusks standing up past the eyes.
    add(tube(ax, v, n, [0.5, -0.46, 0.36, 0.13, 0.68, -0.4, 0.48, 0.145, 0.83, -0.14, 0.52, 0.115, 0.86, 0.12, 0.5, 0.075, 0.82, 0.38, 0.46, 0.018]), 6);
  }
  return dist();
}, { step: 0.6, defaults: { nostril: '#3a2c2c' } });

// --- Symbio Keys: Fenrir V2 ------------------------------------------------------------------------
// A wolf in a spiked mask as wide as the key, a big soft muzzle under it, and a mane of leaf-shaped locks round a combed beard.

const fenrirmask = [0, 0.84, 0.1, 0.6, 0.3, 0.64, 0.4, 0.5, 0.78, 0.58, 0.68, 0.36, 1.0, 0.26, 0.76, 0.08, 0.9, -0.12, 0.62, -0.12, 0.6, -0.4, 0.4, -0.26, 0, -0.32, -0.2, 0.2];
const fenrirlock = [[0.62, -0.5, 0.1], [0.84, -0.38, 0.09], [0.6, -0.82, 0.1], [0.82, -0.72, 0.105], [0.94, -0.6, 0.08]];

model('b9b67d86', 'Symbio Keys', 'Fenrir V2', 'body ear mask patch brow eye pupil muzzle nose beard lock crown', { ear: 'body', patch: 'mask', brow: 'mask', muzzle: 'mask', nose: 'muzzle', beard: 'body', lock: 'body', crown: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.1, 1.0, 0.22, 0.1), 0);
  // Mane: tufts all round the sides.
  if (n < 0.3 && dist() < 0.07) swell(0.06 * (noise((abs(y) > ax ? x : y) * 6.5, z * 2.6, 1, 3) - 0.4));
  if (n > -0.4) {
    add(tube(ax, v, n, [0.52, 0.56, 0.24, 0.21, 0.59, 0.82, 0.36, 0.175, 0.67, 1.1, 0.45, 0.04]), 0);
    if (n > 0) carve(tube(ax, v, n, [0.53, 0.66, 0.55, 0.14, 0.62, 0.92, 0.55, 0.06]), 0.03, 1);
  }
  if (n > 0) {
    add(egg(x, v - 0.88, n - 0.22, 0.26, 0.13, 0.12), 11);
    // Chest fur falling from the chin in long locks.
    if (v < 0.05) melt(egg(x, v + 0.56, n - 0.17, 0.54, 0.46, 0.25), 0.08, 9);
    if (dist() < 0.05 && material() === 0) swell(0.04 * (noise(x * 13, v * 4, n * 4, 6) - 0.5) * smooth(-0.98, -0.8, v));
    if (v < -0.2 && dist() < 0.06) swell(0.05 * sin(x * 19 + 4 * noise(x * 2.4, v * 2.4, 1, 5) + 5 * v * x) * smooth(-0.98, -0.7, v));
    if (v < 0) for (const [a, b, r] of fenrirlock) { const p = ax - a, q = v - b; add(egg(p * 0.94 + q * 0.34, q * 0.94 - p * 0.34, n - 0.22, r, 0.23, 0.12), 10); }
    // The mask, thick at the brow and thin out along the spikes.
    const m = poly(ax / 1.05, v / 1.08, fenrirmask), top = 0.52 - 0.24 * ax * ax;
    add(smax(m, max(n - top - 0.05 * smooth(0, -0.2, m), top - 0.2 - n), 0.05), 2);
    melt(limb(x, v, n, 0, 0.7, 0.44, 0, 0.12, 0.56, 0.05, 0.1), 0.06, 2);
    // Eyes sunk under slanting brows.
    const p = (ax - 0.33) * 0.92 + (v - 0.2) * 0.39, q = (v - 0.2) * 0.92 - (ax - 0.33) * 0.39;
    paint(max(disc(p - 0.02, q, 0.3, 0.17), 0.3 - n), 3);
    carve(egg(p, q, n - 0.6, 0.21, 0.13, 0.15), 0.03, 3);
    add(egg(p, q, n - 0.42, 0.17, 0.1, 0.1), 5);
    add(ball(p + 0.02, q, n - 0.5, 0.055), 6);
    melt(limb(ax, v, n, 0.16, 0.3, 0.57, 0.42, 0.44, 0.5, 0.055, 0.04), 0.03, 4);
    // Muzzle in two round halves.
    melt(egg(ax - 0.2, v + 0.15, n - 0.54, 0.26, 0.2, 0.18), 0.05, 7);
    melt(limb(ax, v, n, 0.34, -0.2, 0.48, 0.56, -0.18, 0.4, 0.13, 0.08), 0.05, 7);
    carve(line(ax, v, 0.02, -0.28, 0.4, -0.3, 0.012) + max(0, 0.45 - n), 0.04, 7);
    add(egg(x, v - 0.02, n - 0.68, 0.15, 0.09, 0.09), 8);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#e8e6e0', pupil: '#1c1a1e' } });
