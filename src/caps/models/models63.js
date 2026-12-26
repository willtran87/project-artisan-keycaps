// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, pointEar, paw } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models62.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Lazy Factory: Vaguego: Fauvism ---------------------------------------------------------------------------------
// A sloth in wild colors, modelled in thick strokes: furry brows and a braided beard round a sour mouth, one eye on you,
// a log hugged in both woven arms with the claws showing.

/** The block all five share: a tall key cut by a steep face, falling away again behind the top edge. */
const vagoBlock = (x, y, z, top, soft, k) => smax(wedge(x, y, z, top, soft, 1.58, 0.36, k), z * 0.86 + y * 0.51 - 1.62, 0.1);

/** Strokes of clay in staggered rows, long along v; 0…1, highest along the middle of each. */
const vagoStroke = (u, v, w, h) => {
  const r = floor(v / h), p = u / w + (r & 1) * 0.5, a = 2 * (p - floor(p)) - 1, b = 2 * (v / h - r) - 1;
  return max(0, 1 - 0.75 * a * a - 0.75 * b * b);
};

const vagoHeart = (x, v, r) => { const a = abs(x); return min(hypot(a - 0.48 * r, v - 0.3 * r) - 0.55 * r, max((a - v - 0.9 * r) * 0.707, v - 0.3 * r)); };

const fauvBrow = [0.05, 0.52, 0.1, 0.08, 0.18, 0.74, 0.12, 0.095, 0.46, 0.86, 0.1, 0.1, 0.76, 0.74, 0.06, 0.09, 0.84, 0.44, 0.04, 0.08];
const fauvLid = [0.18, 0.52, 0.17, 0.035, 0.42, 0.66, 0.16, 0.045, 0.68, 0.6, 0.1, 0.035];
const fauvLip = [0, 0.09, 0.42, 0.055, 0.14, 0.04, 0.4, 0.055, 0.24, -0.1, 0.35, 0.045];
const fauvArm = [0.9, 0.2, 0.98, 0.2, 0.96, -0.1, 0.64, 0.25, 0.94, -0.6, 0.36, 0.26];

model('3d487fcf', 'Lazy Factory', 'Vaguego - Fauvism', 'body fur beard nose eye pupil lid hood arm spot log claw heart', { beard: 'fur', lid: 'fur', spot: 'arm', claw: 'log', heart: 'fur', pupil: 'heart' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.08, n = Z * C - y * S, h = n - 0.36;
  begin();
  add(vagoBlock(x, y, z, 0.84, 0.1, 0.1), 7);
  if (dist() > 0.62) return dist() - 0.48;
  paint(max(ax - 0.76, -0.56 - v, -0.4 - h), 0);
  if (ax > 0.4 || v < -0.4) {
    // A fold of cloth over each shoulder and the woven arm coming out of it.
    add(egg(ax - 0.84, y - 0.34, z - 0.96, 0.21, 0.36, 0.3), 7);
    if (material() === 7 && dist() < 0.05) swell(0.018 * sin(26 * (z - 0.6 * y)));
    const a = min(ax > 0.5 ? tube(ax, y, z, fauvArm) : 9, x > 0 ? limb(x, y, z, 0.94, -0.6, 0.36, 0.3, -0.98, 0.2, 0.26, 0.17) : limb(x, y, z, -0.94, -0.6, 0.36, -0.6, -0.96, 0.24, 0.26, 0.18));
    if (a < 0.08) {
      add(a + 0.03 - 0.06 * vagoStroke(0.8 * z - 0.6 * (y + 0.4 * ax), 0.8 * y + 0.6 * z - 0.4 * ax, 0.17, 0.27), 8);
      paint(min(ball(ax - 1.14, y + 0.06, z - 0.82, 0.14), ball(ax - 1.0, y + 0.84, z - 0.4, 0.15), ball(ax - 1.18, y + 0.42, z - 0.34, 0.11)), 9);
    } else add(a, 8);
  }
  if (h > -0.35) {
    // Brows, one furry loop round each eye, and the beard fanning out from the nose.
    if (v > 0) {
      let f = tube(ax, v, h, fauvBrow);
      if (f < 0.08) f -= 0.045 * vagoStroke(v - 0.4 * ax, ax + 0.5 * v, 0.12, 0.2) - 0.02;
      add(f, 1);
    }
    if (v < 0.7) {
      let b = smin(egg(ax - 0.44, v + 0.02, h + 0.02, 0.46, 0.35, 0.34), egg(x, v + 0.17, h - 0.02, 0.56, 0.32, 0.36), 0.1);
      if (b < 0.08) b -= 0.065 * vagoStroke(atan2(x, 0.55 - v) * 0.62, hypot(x, v - 0.55), 0.125, 0.22) - 0.03;
      add(b, disc(x + 0.02, v + 0.3, 0.42, 0.38) < 0 ? 2 : 1);
    }
    // Mouth, nose, eyes under angry lids.
    if (dist() < 0.5) {
      if (v < 0.4) add(tube(ax, v, h, fauvLip), 0);
      if (ax < 0.4) {
        melt(limb(x, v, h, 0, 0.56, 0.08, 0, 0.36, 0.26, 0.08, 0.1), 0.05, 1);
        add(smax(egg(x, v - 0.3, h - 0.34, 0.17, 0.15, 0.13), v - 0.42, 0.05), 3);
        carve(ball(ax - 0.07, v - 0.25, h - 0.47, 0.025), 0.02, 3);
      }
      if (v > 0.15) {
        add(egg(ax - 0.43, v - 0.5, h - 0.06, 0.26, 0.17, 0.15), 4);
        add(egg(x < 0 ? x + 0.32 : x - 0.49, v - 0.51, h - 0.18, 0.08, 0.08, 0.06), 5);
        add(tube(ax, v, h, fauvLid), 6);
      }
    }
    if (v > 0.6) add(smax(vagoHeart(x, v - 0.85, 0.15), abs(h) - 0.06, 0.03), 12);
    // The log with its end grain, claws over the front of it.
    if (v > 0) return max(dist(), -z);
    const t = 0.989 * x + 0.132 * v + 0.066 * h, l = limb(x, v, h, -0.62, -0.75, 0.14, 1.2, -0.51, 0.26, 0.19, 0.225);
    if (l < 0.1) {
      const g = smax(l - 0.012 * sin(atan2(v + 0.66 - 0.13 * x, h - 0.14) * 11 + 3 * x), t - 0.82, 0.03);
      add(t > 0.795 ? g + 0.018 * sin(l * 48) : g, 10);
    } else add(max(l, t - 0.82), 10);
    if (l < 0.4) for (let i = 0; i < 3; i++) add(min(limb(x, v, h, 0.12 * i, -0.94, 0.26, -0.06 + 0.12 * i, -0.68, 0.42, 0.052, 0.03), limb(x, v, h, -0.68 + 0.12 * i, -0.98, 0.2, -0.6 + 0.12 * i, -0.8, 0.34, 0.052, 0.03)), 11);
  }
  return max(dist(), -z);
}, { name: 'Vaguego: Fauvism', step: 0.62 });

// --- Lazy Factory: Vaguego: Cubism -----------------------------------------------------------------------------------
// The sloth taken apart: a flat face outlined with rolls of clay, one eye a knob and the other far too big, half the
// face in another color and a howling mouth pushed out to one side.

const cubFace = [-0.72, 0.84, -0.06, 1.0, 0.62, 0.86, 0.92, 0.3, 0.88, -0.34, 0.5, -0.72, -0.12, -0.94, -0.64, -0.68, -0.9, -0.24, -0.92, 0.34];
const cubRolls = [
  [-0.94, 0.12, 0.02, 0.09, -0.94, 0.38, 0.03, 0.11, -0.78, 0.74, 0.02, 0.09], [-0.62, 0.92, 0.04, 0.09, -0.4, 1.0, 0.04, 0.115, -0.12, 1.02, 0.04, 0.09],
  [0.12, 1.02, 0.05, 0.09, 0.42, 1.0, 0.05, 0.115, 0.74, 0.8, 0.04, 0.11, 0.96, 0.4, 0.03, 0.11, 0.98, 0.24, 0.02, 0.085],
  [0.97, 0.0, 0.03, 0.09, 0.94, -0.3, 0.03, 0.115, 0.72, -0.6, 0.03, 0.115, 0.34, -0.8, 0.04, 0.115, 0.02, -0.98, 0.03, 0.08],
  [-0.14, -0.9, 0.05, 0.085, -0.34, -0.86, 0.05, 0.095], [-0.54, -0.74, 0.04, 0.09, -0.8, -0.54, 0.03, 0.11, -0.95, -0.26, 0.02, 0.105, -0.95, -0.12, 0.02, 0.085],
];
const cubMuzzle = [-0.46, 0.2, -0.22, 0.12, 0.0, 0.2, 0.34, 0.18, 0.46, -0.12, 0.38, -0.42, 0.16, -0.66, -0.16, -0.78, -0.42, -0.6, -0.58, -0.24, -0.58, 0.08];
const cubMouth = [-0.17, 0.0, 0.31, 0.09, 0.36, -0.29, -0.13, -0.38];
const cubLip = [-0.17, -0.46, 0.2, 0.06, 0.12, -0.47, 0.27, 0.085, 0.42, -0.36, 0.2, 0.07, 0.45, -0.05, 0.18, 0.06, 0.36, 0.15, 0.2, 0.06, 0.04, 0.12, 0.24, 0.07, -0.2, 0.05, 0.2, 0.06];

model('cabb840c', 'Lazy Factory', 'Vaguego - Cubism', 'body line left right patch socket muzzle knob eye pupil nose mouth tooth', { left: 'line', patch: 'body', socket: 'patch', muzzle: 'body', nose: 'right', knob: 'nose', pupil: 'body', tooth: 'line', mouth: 'muzzle' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S - 0.06, n = Z * C - y * S, h = n - 0.38;
  begin();
  add(vagoBlock(x, y, z, 0.84, 0.06, 0.06), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (h > -0.3) {
    const f = poly(x, v, cubFace);
    add(smax(f, abs(h + 0.06) - 0.12, 0.05), 3);
    if (material() === 3) {
      if (x < 0.06 + 0.1 * max(0, v)) paint(-1, 2);
      if (v > 0.42 - 0.5 * x * x && x < 0.12 && line(x, v, 0.05, 0.4, -0.04, 0.66, 0.12) > 0) paint(-1, 4);
      paint(disc(x - 0.44, v - 0.53, 0.31, 0.27), 5);
    }
    for (const r of cubRolls) add(tube(x, v, h, r) + 0.012 * sin(9 * x + 7 * v), 1);
    // Muzzle, its lips, and the hole with a string of teeth round it.
    const m = poly(x, v, cubMuzzle);
    add(smax(m - 0.05, h - 0.25 + 0.5 * (x + 0.06) ** 2 + 0.4 * (v + 0.24) ** 2, 0.14), 6);
    add(tube(x, v, h, cubLip), 6);
    const o = poly(x, v, cubMouth);
    carve(max(o, -0.06 - h), 0.03, 11);
    add(tube(x, v, h, [-0.08, 0.0, 0.16, 0.05, 0.27, 0.05, 0.16, 0.055]) - 0.015 * sin(x * 40), 12);
    add(min(limb(x, v, h, -0.05, 0.0, 0.12, 0.01, -0.3, 0.12, 0.055, 0.045), tube(x, v, h, [-0.07, -0.34, 0.16, 0.055, 0.3, -0.25, 0.16, 0.05]) - 0.015 * sin(x * 40)), 12);
    // Knob, nose, the big eye.
    add(ball(x + 0.24, v - 0.6, h - 0.1, 0.15), 7);
    carve(min(ball(x + 0.28, v - 0.6, h - 0.27, 0.035), ball(x + 0.19, v - 0.58, h - 0.27, 0.035)), 0.02, 7);
    add(egg(x - 0.06, v - 0.38, h - 0.16, 0.16, 0.11, 0.12), 10);
    carve(ball(abs(x - 0.06) - 0.06, v - 0.37, h - 0.28, 0.032), 0.02, 10);
    add(egg(x - 0.44, v - 0.54, h - 0.1, 0.22, 0.21, 0.16), 8);
    add(ball(x - 0.47, v - 0.54, h - 0.24, 0.075), 9);
  }
  return dist();
}, { name: 'Vaguego: Cubism', step: 0.65 });

// --- Lazy Factory: Vaguego: Impressionism ----------------------------------------------------------------------------
// The sloth screaming, all of it laid on in short thick dabs: flowers for eyes and nose, a mouth stretched into a tall
// oval, and a hand against each cheek that is a big round rosette with three claws above it.

const impStroke = (x, y, z, v, n) => (n > 0.1
  ? vagoStroke(atan2(x, abs(v - 0.45) + 0.25) * 0.6, v - 0.12 * abs(x), 0.15, 0.25)
  : abs(x) > 0.7 ? vagoStroke(z + 0.3 * y, y, 0.16, 0.24) : vagoStroke(x, z + y, 0.15, 0.24));

model('4c890587', 'Lazy Factory', 'Vaguego - Impressionism', 'body petal core ring coil claw mouth tooth tongue', { ring: 'core', coil: 'petal', claw: 'ring', tooth: 'claw', tongue: 'claw', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.08, n = Z * C - y * S, h = n - 0.36;
  begin();
  add(smax(vagoBlock(x, y, z, 0.86, 0.3, 0.26), hypot(x * 0.8, y * 0.8, (z - 0.3) * 0.62) - 0.94, 0.2), 0);
  if (dist() > 0.75) return dist() - 0.5;
  const b = dist();
  if (b < 0.07) swell(0.1 * impStroke(x, y, z, v, n) - 0.045);
  if (h > -0.5) {
    // Mouth: a rolled rim round a deep hole, teeth top and bottom, the tongue a pebble in the middle.
    const o = rect(x, v + 0.32, 0.25, 0.49, 0.24);
    if (o < 0.3) {
      add(hypot(max(abs(o - 0.03) - 0.03, 0), h - 0.04) - 0.07, 0);
      carve(max(o + 0.02, -0.34 - h), 0.03, 6);
      add(egg(x, v - 0.06, h + 0.03, 0.2, 0.08, 0.08), 7);
      if (material() === 7) carve(max(abs(every(x, 3, 0.11) ) - 0.012, h - 1), 0.01, 7);
      add(egg(x, v + 0.71, h + 0.03, 0.17, 0.06, 0.08), 7);
      add(egg(x + 0.01, v + 0.36, h + 0.08, 0.16, 0.13, 0.17), 8);
    }
    // Eyes: a round bloom in a ring of petals.
    const p = ax - 0.5, q = v - 0.64, r = hypot(p, q), a = atan2(q, p);
    if (r < 0.5) {
      add(hypot(r - 0.21 - 0.025 * cos(8 * a), h - 0.04 + 0.2 * p) - 0.09, 1);
      add(egg(p, q, h - 0.1 + 0.2 * p, 0.175, 0.175, 0.12), 2);
      if (material() === 2) carve(coil(p, q, h - 0.21 + 0.2 * p, 0.17, 1.6, 0.02), 0.03, 2);
    }
    // Nose: dabs pointing four ways.
    add(limb(ax, v, h, 0.05, 0.46, 0.16, 0.2, 0.54, 0.12, 0.066), 1);
    add(limb(ax, v, h, 0.05, 0.42, 0.17, 0.16, 0.29, 0.13, 0.07), 3);
    add(limb(x, v, h, 0, 0.46, 0.16, 0.01, 0.62, 0.14, 0.062), 3);
    // Hands: rosettes turned outwards, three claws behind each.
    const c = (ax - 0.7) * 0.84 - (h - 0.0) * 0.54, w = v + 0.32, k = (ax - 0.7) * 0.54 + (h - 0.0) * 0.84, s = hypot(c, w), t = atan2(w, c);
    if (s < 0.7) {
      add(egg(c, w, k, 0.44, 0.46, 0.14), 4);
      add(hypot(s - 0.39 - 0.02 * cos(13 * t), k - 0.05) - 0.085, 3);
      add(hypot(s - 0.255 - 0.012 * cos(9 * t), k - 0.11) - 0.07, 4);
      add(hypot(s - 0.13, k - 0.15) - 0.062, 2);
      add(ball(c, w, k - 0.14, 0.055), 2);
    }
    for (let i = 0; i < 3; i++) add(limb(ax, v, h, 0.68 + 0.14 * i, 0.06 - 0.04 * i, 0.1 - 0.12 * i, 0.72 + 0.15 * i, 0.42 - 0.05 * i, 0.08 - 0.14 * i, 0.078, 0.06), 5);
  }
  // One more flower on the crown.
  add(egg(ax - 0.13, y - 0.44, z - 1.52, 0.12, 0.14, 0.12), 1);
  add(ball(x, y - 0.4, z - 1.56, 0.12), 2);
  return max(dist(), -z);
}, { name: 'Vaguego: Impressionism', step: 0.6 });

// --- Lazy Factory: Vaguego: Surrealism -------------------------------------------------------------------------------
// The sloth as a room that is also a face: a sofa for a mouth with a cat stretched out on it, two set eyes rolled to the
// side, a plank melting down the wall and a bolster along the front that ends in claws.

const surLock = [0.05, 1.0, 0.12, 0.05, -0.05, 0.92, 0.24, 0.1, 0.03, 0.8, 0.27, 0.115, 0.02, 0.66, 0.22, 0.075, 0.0, 0.52, 0.12, 0.03];
const surCat = [[-0.14, -0.44, 0.25, 0.085, 0.02, -0.41, 0.28, 0.075, 0.2, -0.35, 0.26, 0.07], [-0.16, -0.42, 0.25, 0.045, -0.34, -0.36, 0.23, 0.032], [-0.14, -0.47, 0.25, 0.05, -0.28, -0.55, 0.21, 0.034], [0.2, -0.39, 0.25, 0.04, 0.36, -0.5, 0.22, 0.03], [0.22, -0.33, 0.25, 0.04, 0.46, -0.31, 0.22, 0.03]];

model('de7a7491', 'Lazy Factory', 'Vaguego - Surrealism', 'body wall eye pupil lock nose sofa pillow cat roll claw plank knob', { lock: 'wall', plank: 'wall', roll: 'wall', nose: 'body', sofa: 'body', pillow: 'eye', cat: 'eye', claw: 'cat', knob: 'pupil' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.08, n = Z * C - y * S, h = n - 0.36;
  begin();
  add(vagoBlock(x, y, z, 0.88, 0.05, 0.05), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // A slot with a bar across it in either flank, a curve cut in the front.
  if (ax > 0.8) carve(max(rect(y + 0.2 - 0.5 * (z - 0.6), z - 0.62, 0.1, 0.3, 0.03), -abs(z - 0.62) + 0.04, 0.87 - ax), 0.02, 0);
  if (y < -0.8 && h < -0.05) carve(max(abs(hypot(x + 0.2, z + 0.5) - 0.78) - 0.016, y < -0.8 ? -0.05 - dist() : 1), 0.015, 0);
  if (h > -0.3) {
    carve(max(rect(x + 0.02, v - 0.02, 0.72, 0.84, 0.05), -0.05 - h), 0.03, 1);
    // Walls: a frame with two windows on the right, a melting plank on the left with a switch above it.
    add(smax(rect(x - 0.8, v - 0.06, 0.12, 0.46, 0.03), abs(h) - 0.16, 0.03), 0);
    carve(max(rect(x - 0.8, abs(v - 0.06) - 0.2, 0.05, 0.13, 0.02), 0.0 - h), 0.02, 0);
    add(smax(rect(x + 0.72 - 0.05 * sin(5 * v), v + 0.1, 0.105, 0.6, 0.08), abs(h) - 0.1 - 0.02 * sin(11 * v), 0.05), 11);
    add(box(x + 0.72, v - 0.9, h - 0.06, 0.1, 0.075, 0.06, 0.03), 2);
    add(ball(abs(x + 0.72) - 0.065, v - 0.74, h - 0.08, 0.062), 12);
    // Eyes sunk in round sockets under one heavy lid.
    add(egg(ax - 0.37, v - 0.54, h, 0.31, 0.29, 0.2), 0);
    add(box(ax - 0.37, v - 0.51, h - 0.17, 0.215, 0.15, 0.09, 0.05), 2);
    if (material() === 2) paint(disc((x < 0 ? x + 0.37 : x - 0.37) + 0.15, v - 0.6, 0.12, 0.13), 3);
    add(tube(ax, v, h, [0.0, 0.86, 0.02, 0.13, 0.3, 0.8, 0.15, 0.12, 0.66, 0.78, 0.06, 0.12]), 0);
    const l = tube(x, v, h, surLock);
    add(l < 0.06 ? l + 0.012 * sin(30 * (x + 0.6 * v)) : l, 4);
    add(egg(x, v - 0.17, h - 0.03, 0.145, 0.115, 0.13), 5);
    // Sofa, pillows, cat.
    add(box(x - 0.05, v + 0.4, h - 0.06, 0.58, 0.25, 0.18, 0.1), 6);
    add(box(x + 0.31, v + 0.17, h - 0.17, 0.2, 0.07, 0.08, 0.06), 7);
    add(box(x - 0.42, v + 0.17, h - 0.17, 0.2, 0.07, 0.08, 0.06), 7);
    for (const c of surCat) add(tube(x, v, h, c), 8);
    add(ball(x - 0.27, v + 0.28, h - 0.3, 0.085), 8);
    add(min(ball(x - 0.22, v + 0.19, h - 0.3, 0.035), ball(x - 0.33, v + 0.2, h - 0.3, 0.035)), 8);
    // Bolster in two halves, claws at both ends.
    add(tube(ax, v, h, [0.03, -0.82, 0.06, 0.09, 0.12, -0.82, 0.08, 0.115, 0.66, -0.82, 0.06, 0.11]), 9);
    for (let i = -1; i < 2; i++) add(limb(ax, v, h, 0.64, -0.82 + 0.075 * i, 0.09, 0.93, -0.82 + 0.08 * i, 0.05, 0.042, 0.03), 10);
  }
  return dist();
}, { name: 'Vaguego: Surrealism', step: 0.65 });

// --- Lazy Factory: Vaguego: Minimalism -------------------------------------------------------------------------------
// The sloth with everything left out: a plain faceted key wearing a smooth mask of one brow and one great muzzle, shut
// eyes in the two holes, a notch for a nose and a single line for a sulk.

const minMouth = [-0.44, -0.3, -0.24, -0.18, 0.02, -0.13, 0.28, -0.17, 0.5, -0.28];

model('f771a92', 'Lazy Factory', 'Vaguego - Minimalism', 'body mask heart line', { heart: 'mask', line: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.08, n = Z * C - y * S, h = n - 0.36;
  begin();
  add(vagoBlock(x, y, z, 0.86, 0.04, 0.04), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (h > -0.3) {
    // Shut lids bulging in the eye holes.
    add(egg(ax - 0.47, v - 0.35, h + 0.02, 0.32, 0.22, 0.13), 0);
    carve(tube(ax, v, h, [0.26, 0.27, 0.1, 0.026, 0.46, 0.33, 0.13, 0.03, 0.68, 0.27, 0.08, 0.026]), 0.03, 0);
    // Brow: a band that arches over each eye and comes down the bridge of the nose.
    const t = tube(ax, v, h, [0.0, 0.3, 0.06, 0.13, 0.1, 0.58, 0.07, 0.125, 0.44, 0.72, 0.07, 0.13, 0.76, 0.62, 0.04, 0.115, 0.86, 0.36, 0.0, 0.075]);
    add(smax(t, h - 0.15, 0.06), 1);
    // Muzzle, as wide as the key.
    melt(smax(rect(x, v + 0.35, 0.92, 0.46 - 0.04 * ax, 0.3), h - 0.34 + 0.2 * x * x + 0.24 * (v + 0.3) ** 2, 0.18), 0.06, 1);
    // Nose notch and mouth.
    carve(max(poly(ax, v, [0, 0.24, 0.1, 0.23, 0.17, 0.15, 0.06, 0.05, 0, 0.0]), 0.06 - h), 0.02, 0);
    const m = min(line(x, v, minMouth[0], minMouth[1], minMouth[2], minMouth[3], 0.02), line(x, v, minMouth[2], minMouth[3], minMouth[4], minMouth[5], 0.024), line(x, v, minMouth[4], minMouth[5], minMouth[6], minMouth[7], 0.024), line(x, v, minMouth[6], minMouth[7], minMouth[8], minMouth[9], 0.02));
    if (m < 0.06) sink(m, 0.06, 3, 0.03);
    if (v > 0.6) add(smax(vagoHeart(x, v - 0.86, 0.15), abs(h) - 0.06, 0.03), 2);
  }
  return dist();
}, { name: 'Vaguego: Minimalism', step: 0.7 });

// --- Bro Caps: Slimebro ----------------------------------------------------------------------------------------------
// A river spirit under a load of muck: a blob of a head with a wide sly grin sinks into its own sludge, which runs round
// the edge of the key like two arms and ends in a stubby finger on either side of the mouth.

const slimeArm = [0.0, 0.82, 0.8, 0.2, 0.56, 0.78, 0.8, 0.19, 0.8, 0.5, 0.79, 0.19, 0.82, 0.0, 0.79, 0.185, 0.8, -0.5, 0.79, 0.165, 0.74, -0.7, 0.79, 0.155];
const slimeFinger = [0.78, -0.62, 0.82, 0.14, 0.68, -0.84, 0.88, 0.145, 0.56, -1.0, 0.82, 0.135, 0.5, -1.09, 0.64, 0.095, 0.53, -1.1, 0.46, 0.04];

model('be9af8d4', 'Bro Caps', 'Slimebro', 'body mouth tooth', { mouth: 'body', tooth: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.84, 0.22, 0, 0.88), 0);
  if (dist() > 0.8) return dist() - 0.65;
  // The arms round the edge, lumpy, with runs down the sides.
  melt(tube(ax, y, z, slimeArm), 0.2, 0);
  if (dist() < 0.08) {
    swell(0.075 * (noise(x * 4.5, y * 4.5, z * 4.5, 5) - 0.6) * smooth(0.02, 0.3, z));
    if (z < 0.9) swell(-0.055 * smooth(0.56, 0.72, noise(x * 5, y * 5, z * 5, 12)) * smooth(0.05, 0.25, z));
  }
  // Head, a soft dome that leans forward.
  melt(egg(x, y - 0.0, z - 0.74, 0.7, 0.74, 0.64), 0.09, 0);
  if (dist() < 0.05) swell(0.03 * (noise(x * 5, y * 5, z * 5, 21) - 0.5));
  if (n > 0) {
    // Brow and cheeks, squinting eyes, pits in the skin.
    melt(egg(x, v - 0.36, n - 0.6, 0.44, 0.13, 0.17), 0.12, 0);
    melt(egg(ax - 0.42, v - 0.1, n - 0.5, 0.17, 0.13, 0.16), 0.08, 0);
    melt(egg(ax - 0.28, v - 0.19, n - 0.68, 0.16, 0.09, 0.1), 0.05, 0);
    carve(tube(ax, v, n, [0.13, 0.13, 0.78, 0.022, 0.28, 0.18, 0.77, 0.032, 0.43, 0.24, 0.67, 0.02]), 0.02, 1);
    for (const [a, b, c, r] of [[-0.34, 0.58, 0.6, 0.08], [0.1, 0.72, 0.62, 0.075], [0.4, 0.52, 0.6, 0.07], [-0.1, 0.52, 0.76, 0.065], [-0.1, 0.86, 0.48, 0.07]]) carve(ball(x - a, v - b, n - c, r), 0.05, 0);
    // The grin, a long gap with a row of little teeth in it.
    const c = v + 0.13 - 0.36 * x * x;
    carve(max(hypot(max(ax - 0.48, 0), c) - 0.085 + 0.1 * ax * ax + 0.02 * sin(9 * x), 0.4 - n), 0.04, 1);
    if (ax < 0.5) add(egg(every(x, 7, 0.13), c + 0.06, n - 0.64 + 0.5 * x * x, 0.05, 0.08, 0.07), 2);
    melt(tube(ax, v, n, [0, -0.26, 0.7, 0.05, 0.28, -0.23, 0.65, 0.05, 0.54, -0.06, 0.46, 0.04]), 0.06, 0);
  }
  add(tube(ax, y, z, slimeFinger), 0);
  return dist();
}, { step: 0.65 });

// --- Bro Caps: HAWG --------------------------------------------------------------------------------------------------
// A boar with a grudge: torn ears at the corners, a wrinkled scowl over small eyes, a wet snout, a tusk at each end of
// the slobbering mouth, and rolls of neck down to the base.

model('7ce4fb4', 'Bro Caps', 'HAWG', 'body snout ear eye iris tusk tongue mouth', { snout: 'body', ear: 'body', iris: 'eye', tongue: 'mouth', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, h = n - 0.34;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.2, 1.42, 0.34, 0.18), z * 0.86 + y * 0.51 - 1.44, 0.2), 0);
  if (dist() > 0.85) return dist() - 0.65;
  // Ears: hollow triangles, tips out and up.
  if (z > 0.7 && ax > 0.4) {
    const eu = ax - 0.72 - 0.28 * (v - 0.7), ew = v - 0.7, e = smax(abs(eu) * 0.88 + ew * 0.46 - 0.24, -ew - 0.16, 0.06);
    melt(smax(e, abs(h + 0.02 - 0.12 * ew) - 0.09, 0.06), 0.05, 0);
    carve(max(e + 0.09, 0.02 - h), 0.05, 2);
  }
  // Rolls of neck.
  if (dist() < 0.06 && v < -0.35) swell(0.03 * sin(15 * z + 3 * noise(x * 2, y * 2, z * 2, 4)));
  if (h > -0.3) {
    // Jowls and forehead.
    melt(egg(ax - 0.46, v + 0.2, h - 0.02, 0.44, 0.36, 0.26), 0.12, 0);
    melt(egg(x, v - 0.74, h + 0.04, 0.56, 0.24, 0.18), 0.1, 0);
    carve(egg(ax - 0.42, v - 0.36, h - 0.18, 0.2, 0.12, 0.12), 0.07, 0);
    add(egg(ax - 0.42, v - 0.33, h - 0.13, 0.145, 0.12, 0.11), 3);
    if (material() === 3) paint(disc(x < 0 ? ax - 0.38 : ax - 0.44, v - 0.33, 0.068, 0.072), 4);
    // Scowl: heavy folds running down to the snout, cracks between them.
    melt(limb(ax, v, h, 0.1, 0.42, 0.2, 0.66, 0.6, 0.11, 0.06, 0.075), 0.05, 0);
    melt(limb(ax, v, h, 0.28, 0.17, 0.12, 0.62, 0.2, 0.08, 0.05, 0.05), 0.05, 0);
    if (dist() < 0.06) carve(min(limb(ax, v, h, 0.14, 0.55, 0.22, 0.54, 0.73, 0.14, 0.035), limb(ax, v, h, 0.68, 0.46, 0.14, 0.76, 0.12, 0.1, 0.03), limb(ax, v, h, 0.0, 0.5, 0.22, 0.0, 0.7, 0.17, 0.025)), 0.05, 0);
    // Snout.
    melt(limb(x, v, h, 0, 0.3, 0.12, 0, 0.08, 0.28, 0.17, 0.25), 0.08, 0);
    const p = 0.97 * (v - 0.06) - 0.24 * (h - 0.42), q = 0.97 * (h - 0.42) + 0.24 * (v - 0.06);
    add(smax(smin(disc(x, p + 0.03, 0.3, 0.22), disc(x, p - 0.12, 0.2, 0.17), 0.08), abs(q) - 0.1, 0.07), 1);
    carve(egg(ax - 0.11, p + 0.02, q - 0.1, 0.055, 0.08, 0.08), 0.03, 1);
    // Mouth between the tusks, a fat lower lip, the tip of a tongue.
    const c = v + 0.33 - 0.24 * x * x;
    carve(max(abs(c) - 0.055, ax - 0.62, 0.02 - h), 0.05, 7);
    melt(tube(ax, v, h, [0, -0.46, 0.27, 0.085, 0.2, -0.47, 0.25, 0.085, 0.4, -0.4, 0.2, 0.07, 0.64, -0.24, 0.12, 0.05]), 0.05, 0);
    add(egg(x - 0.34, v + 0.29, h - 0.24, 0.13, 0.065, 0.1), 6);
    add(tube(ax, v, h, [0.57, -0.36, 0.2, 0.1, 0.61, -0.2, 0.3, 0.09, 0.6, -0.06, 0.34, 0.045]), 5);
  }
  if (dist() < 0.05 && material() === 0) swell(0.035 * (noise(x * 6, y * 6, z * 9, 8) - 0.5));
  return dist();
}, { step: 0.65, defaults: { eye: '#f1efec', tusk: '#ece8dc' } });

// --- Bro Caps: Bushi -------------------------------------------------------------------------------------------------
// A samurai glowering out of his armour: a horned helmet with a knob on top, quilted pads at the temples, war mask brows
// tied in the middle, thick lips drawn back off the teeth, a tuft on the chin and wide neck guards flaring at the sides.

const bushiBrim = [0, 0.6, 0.4, 0.09, 0.28, 0.67, 0.35, 0.095, 0.5, 0.83, 0.22, 0.08, 0.59, 1.0, 0.18, 0.065];
const bushiGuard = [0.5, 0.38, 0.92, 0.4, 1.0, 0.12, 1.12, -0.08, 0.98, -0.34, 0.82, -0.52, 0.52, -0.42];
const bushiCollar = [0, -1.0, 0.4, -0.9, 0.72, -0.66, 0.62, -0.4, 0.3, -0.52, 0, -0.62];

/** Either face: thick lips and a tuft of beard, or a leaner one that bares its teeth. */
const bushi = (lean) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, h = n - 0.3;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.34, 1.34, 0.3, 0.2), z * 0.86 + y * 0.51 - 1.4, 0.24), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (h > -0.5) {
    // Neck guards, collar in pleats.
    add(smax(poly(ax, v, bushiGuard), abs(h - 0.02 - 0.12 * (v + 0.1)) - 0.24 + 0.2 * max(0, ax - 0.7), 0.1), 0);
    const g = poly(ax, v, bushiCollar);
    add(smax(g, h - 0.2 + 0.1 * ax, 0.06), 0);
    if (g < 0.02 && dist() < 0.06) swell(-0.022 * smooth(0.6, 1, cos(atan2(x, v + 2.0) * 34)));
    // Head in the shadow between them.
    if (ax < 0.8 && abs(v) < 0.8) {
      if (h > 0) carve(egg(ax - 0.4, v + 0.05, h - 0.2, 0.22, 0.5, 0.18), 0.05, 0);
      add(egg(x, v + 0.1, h - 0.04, lean ? 0.385 : 0.47, 0.52, 0.32), 0);
      melt(egg(x, v + 0.24, h - 0.16, lean ? 0.27 : 0.34, 0.3, 0.24), 0.1, 0);
      carve(egg(ax - 0.24, v - 0.22, h - 0.34, 0.24, 0.1, 0.18), 0.04, 1);
      if (lean) add(egg(ax - 0.21, v - 0.22, h - 0.26, 0.12, 0.05, 0.06), 0);
      // Nose, the fold from it round the mouth.
      melt(limb(x, v, h, 0, 0.28, 0.32, 0, 0.09, 0.45, 0.055, 0.09), 0.04, 0);
      melt(egg(ax - 0.085, v - 0.08, h - 0.4, 0.07, 0.055, 0.07), 0.03, 0);
      melt(tube(ax, v, h, [0.13, 0.12, 0.34, 0.035, 0.36, 0.0, 0.26, 0.045, 0.43, -0.2, 0.2, 0.04, 0.34, -0.4, 0.2, 0.035]), 0.04, 0);
      const c = v + 0.2, w = lean ? 0.31 : 0.36;
      carve(max(disc(x, c, w, 0.11), 0.26 - h), 0.03, 1);
      add(max(egg(every(x, 7, 0.085), c, h - 0.36 + 0.7 * x * x, 0.036, 0.06, 0.05), ax - w), 0);
      const t = lean ? 0.034 : 0.068;
      add(tube(ax, v, h, [0, -0.05, 0.42, t, 0.2, -0.07, 0.38, t, 0.4, -0.2, 0.25, 0.04]), 0);
      add(tube(ax, v, h, [0, -0.35, 0.42, t, 0.2, -0.33, 0.38, t, 0.4, -0.2, 0.25, 0.04]), 0);
      if (lean) melt(egg(x, v + 0.46, h - 0.26, 0.2, 0.1, 0.13), 0.05, 0);
      else add(egg(x + 0.01, v + 0.51, h - 0.38, 0.16, 0.1, 0.13), 0);
    }
    // Mask brows and the cord that ties them.
    const bu = ax - 0.29, bv = v - 0.39;
    add(egg(0.98 * bu - 0.2 * bv, 0.98 * bv + 0.2 * bu, h - 0.32 + 0.12 * ax, 0.3, 0.12, 0.17), 0);
    add(tube(x, v, h, [0, 0.33, 0.44, 0.05, 0, 0.55, 0.44, 0.055]) + 0.014 * sin(v * 60), 0);
    // Temple pads, quilted.
    add(box(ax - 0.76, v - 0.56, h - 0.08, 0.18, 0.21, 0.2, 0.09), 0);
    if (dist() < 0.05 && ax > 0.56 && abs(v - 0.56) < 0.2) swell(-0.02 * max(smooth(0.5, 1, cos((v + 1.3 * ax) * 20)), smooth(0.5, 1, cos((v - 1.3 * ax) * 20))));
    // Helmet: dome, badge, turned-up brim with horn tips, knob.
    add(egg(x, v - 0.84, h - 0.04, 0.5, 0.32, 0.38), 0);
    add(smax(disc(x, v - 0.86, 0.2, 0.17), egg(x, v - 0.84, h - 0.04, 0.54, 0.36, 0.42), 0.03), 0);
    if (dist() < 0.04) carve(min(hypot(disc(x, v - 0.86, 0.13, 0.1), h - 0.45), limb(x, v, h, 0, 0.77, 0.46, 0, 0.95, 0.44, 0.0)) - 0.022, 0.03, 0);
    add(tube(ax, v, h, bushiBrim), 0);
    add(ball(ax - 0.6, v - 1.03, h - 0.18, 0.085), 0);
    add(egg(x, v - 1.18, h - 0.08, 0.12, 0.1, 0.12), 0);
  }
  return max(dist(), -z);
};

model('32c62ead', 'Bro Caps', 'Bushi', 'body shade', { shade: 'body' }, bushi(false), { step: 0.75, shapes: {
  lean: { map: bushi(true), of: (name) => name === 'Unnamed 7' },
} });

// --- EzKeys: Yanz ----------------------------------------------------------------------------------------------------
// A penguin chick dressed for the slopes: a thick aviator hood with scrolls on its flaps, goggles pushed up on top, dark
// feathers hanging into a white face, a stub of a beak and two round mitts held up in front.

const yanzRim = [0, 0.62, 0.12, 0.13, 0.36, 0.56, 0.11, 0.13, 0.62, 0.3, 0.07, 0.13, 0.7, -0.05, 0.05, 0.13, 0.74, -0.4, 0.05, 0.15, 0.68, -0.84, 0.04, 0.15];
const yanzHair = [[-0.62, -0.02, -0.42, -0.3, 0.1, 0.06], [-0.6, 0.24, -0.38, -0.02, 0.12, 0.1], [-0.44, 0.44, -0.33, 0.12, 0.1, 0.06], [-0.18, 0.5, -0.17, 0.06, 0.15, 0.1], [0.07, 0.42, 0.07, 0.14, 0.09, 0.05], [0.3, 0.48, 0.24, 0.1, 0.15, 0.09], [0.42, 0.16, 0.62, -0.16, 0.12, 0.08]];

model('90961c03', 'EzKeys', 'Yanz', 'body strap frame lens hair face mouth beak mitt', { frame: 'mitt', lens: 'strap', mouth: 'frame', beak: 'lens' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, h = n - 0.34;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.3, 1.34, 0.34, 0.22), z * 0.86 + y * 0.51 - 1.4, 0.24), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // The strap runs over the hood behind the rim and down both sides.
  if (dist() < 0.12) {
    const s = abs(h + 0.2 + 0.12 * (v - 0.3)) - 0.11;
    if (v > -0.45) raise(max(s, -0.42 - v), 0.05, 1, 0.04);
  }
  if (h > -0.4) {
    // Face let into the hood, with a thick rolled rim.
    carve(max(disc(x, v + 0.12, 0.64, 0.72), -0.04 - h, -0.9 - v), 0.03, 5);
    add(smax(disc(x, v + 0.14, 0.7, 0.74), abs(h + 0.02 + 0.08 * x * x) - 0.05, 0.03), 5);
    melt(egg(ax - 0.78, v + 0.5, h + 0.04, 0.26, 0.42, 0.24), 0.06, 0);
    add(tube(ax, v, h, yanzRim), 0);
    // Feathers, fat at the root and pointed at the tip.
    for (const [a, b, c, d, r, k] of yanzHair) add(limb(x, v, h - k, a, b, 0.0, c, d, 0.05, r, 0.035), 4);
    // Beak and mouth, mitts.
    add(egg(x - 0.02, v + 0.13, h - 0.12, 0.17, 0.14, 0.12), 6);
    add(egg(x - 0.03, v + 0.06, h - 0.2, 0.1, 0.085, 0.1), 7);
    add(egg(0.97 * (ax - 0.36) - 0.22 * (v + 0.72), 0.97 * (v + 0.72) + 0.22 * (ax - 0.36), h - 0.12, 0.22, 0.33, 0.2), 8);
  }
  // Goggles lying on the crown.
  if (v > 0.5) {
    const p = 0.94 * (v - 0.94) - 0.34 * (h - 0.1), q = 0.94 * (h - 0.1) + 0.34 * (v - 0.94);
    const g = smin(disc(ax - 0.25, p, 0.27, 0.17), disc(x, p - 0.03, 0.3, 0.12), 0.05);
    add(hypot(max(g - 0.03, 0), q) - 0.1, 2);
    add(smax(g, abs(q) - 0.17 + 0.4 * max(0, g + 0.12), 0.08), 3);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Kapsule Lab: Blank Commissions ----------------------------------------------------------------------------------
// A clear square key with steep sides and a bevel round the top, poured to order: the commission lies inside it, over
// the paler block of the stem.

model('f4b845db', 'Kapsule Lab', 'Blank Commissions', 'body core', { core: 'body' }, (x, y, z) => {
  const t = clamp(z / 1.02), w = 1 - 0.15 * t, r = 0.08 + 0.05 * t, a = abs(x) - w + r, b = abs(y - 0.03 * t) - w + r;
  begin();
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.98, z - 1.02, 0.09), -z, 0.04), 0);
  paint(max(rect(x, y - 0.03, 0.66, 0.66, 0.1), 0.94 - z), 1);
  return dist();
}, { step: 0.85 });

// --- EzKeys: Yinz ------------------------------------------------------------------------------------------
// The three no-eyed friends: a white belly of a face in a thick hood, a small ornament for a nose, two big feet.
// Yinz wears ear rolls with a swirl and a headband with a feather in a loop.

/** Their round shoulders: the arch a key is trimmed to, seen from the front. */
const ezArch = (x, z, w, h) => (hypot(max(abs(x) - w + 0.6, 0), max(z - h + 0.6, 0)) - 0.6) * 0.95;
const ezFeet = (ax, v, n, m) => add(egg(ax - 0.3, v + 0.64, n - 0.42, 0.235, 0.31, 0.19), m);

model('9e854dbb', 'EzKeys', 'Yinz', 'body roll face band loop nub heart dot foot swirl', { roll: 'body', swirl: 'body', nub: 'loop', heart: 'loop', dot: 'nub' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.96, 0.3, 1.24, 0.36, 0.26), ezArch(x, z, 0.98, 1.24), 0.08), 0);
  if (dist() > 0.8) return dist() - 0.55;
  // Headband, pressed all over with little dents.
  const b = abs(y - 0.42 - 0.12 * (1.1 - z)) - 0.17;
  if (b < 0.1) { raise(b, 0.06, 3); if (material() === 3) swell(0.012 * sin(x * 30 + z * 34) * sin(y * 32 + z * 8)); }
  // Ear rolls.
  if (ax > 0.6 && n < 0.45) {
    raise(hypot(y + 0.22, z - 0.52) - 0.46, 0.08, 1, 0.08);
    sink(coil(y + 0.22, z - 0.52, 0, 0.36, 1.4, 0.034, x > 0 ? 0.2 : 0.4), 0.06, 9, 0.01);
  }
  if (n > 0) {
    const o = rect(x, v + 0.34, 0.64, 0.7, 0.22);
    melt(max(hypot(o - 0.12, n - 0.34) - 0.16, -v - 1.0), 0.05, 1);
    carve(max(o, 0.36 - n - 0.06), 0.05, 2);
    if (o < 0.06) add(smax(o - 0.03, n - 0.36 + 0.1 * x * x, 0.05), 2);
    // Creases along the top of the roll.
    if (v > 0.35 && ax < 0.56) sink(max(abs(every(x, 8, 0.13)) - 0.016, abs(v - 0.53) - 0.1 - 0.04 * sin(x * 19)), 0.04, 1, 0.01);
    raise(line(ax, v - 0.06, 0.12, 0.08, 0, -0.13, 0.125), 0.09, 6, 0.05);
    add(ball(x, v - 0.09, n - 0.47, 0.1), 7);
    ezFeet(ax, v, n, 8);
  }
  if (v > 0.3) {
    add(tube(ax, v, n, [0, 0.56, 0.5, 0.075, 0.19, 0.8, 0.52, 0.08, 0.21, 0.97, 0.46, 0.08, 0.09, 1.06, 0.4, 0.075]), 4);
    add(tube(x, v, n, [0.01, 0.76, 0.5, 0.07, 0, 1.0, 0.5, 0.09, -0.04, 1.2, 0.42, 0.075]), 5);
  }
  return dist();
}, { step: 0.65 });

// --- EzKeys: Yonz ------------------------------------------------------------------------------------------
// The one in a spotted cowl with a peak over the brow, two curled horns and a ruff of thick tufts.

const yonzEdge = [-0.5, 0.42, 0, 0.42, 0.13, 0.58, 0.36, 0.6, 0.58, 0.46, 0.72, 0.2, 0.8, -0.12, 0.88, -0.45, 0.94, -0.8, 0.97, -2, -0.5, -2];
// Tufts: across, up, which way they point, length.
const yonzTufts = [[0.15, 0.3, -1.8, 0.2], [0.42, 0.28, -2.1, 0.21], [0.6, 0.06, -2.5, 0.21], [0.66, -0.22, -2.75, 0.22], [0.7, -0.5, -2.9, 0.22], [0.7, -0.78, -3.0, 0.22]].map(([a, b, t, l]) => [a, b, cos(t), sin(t), l]);
const yonzSpots = [[0.04, 0.6], [-0.2, 0.86], [0.42, 0.74], [-0.56, 0.62], [-0.86, 0.24], [0.84, 0.28], [-0.92, -0.2], [0.95, -0.16]];

model('9a083109', 'EzKeys', 'Yonz', 'body rim face fur horn spot nose foot', { rim: 'body', spot: 'horn', foot: 'horn', nose: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.93, 0.3, 1.18, 0.32, 0.26), ezArch(x, z, 0.94, 1.18), 0.08), 3);
  const h = z > 0.7 ? tube(ax, y, z, [0.58, 0.2, 0.98, 0.2, 0.82, 0.36, 1.22, 0.22, 0.84, 0.56, 1.46, 0.17, 0.64, 0.68, 1.62, 0.12, 0.46, 0.64, 1.66, 0.06]) : 1;
  if (dist() > 0.6) {
    if (h > dist() - 0.35) return dist() - 0.35;
    begin();
    add(h, 4);
    return h;
  }
  const g = n < -0.35 ? 0.3 : poly(ax, v, yonzEdge);
  if (g < 0.02 && n < 0.3 && dist() < 0.06) swell(0.03 * sin(z * 16 + 5 * abs(sin(y * 7))));
  if (material() === 3 && ax < 0.56 && n > 0.1) paint(max(v - 0.36, disc(x, v + 0.36, 0.6, 0.86)), 2);
  if (n > 0 && v < 0.75) for (const [a, b, c, s, l] of yonzTufts) {
    const p = (ax - a) * c + (v - b) * s, q = (v - b) * c - (ax - a) * s;
    add(egg(p, q, n - 0.36 + 0.2 * a * a, l, 0.135, 0.13), 3);
  }
  raise(-g, 0.07, 0, 0.06);
  if (n > -0.3) {
    raise(max(-g, g - 0.17), 0.02 + 0.14 * smooth(-0.7, 0.1, v), 1, 0.08);
    for (const [a, b] of yonzSpots) if (hypot(x - a, v - b) < 0.2) sink(hypot(x - a, v - b) - 0.062, 0.04, 5, 0.01);
  }
  if (n > 0.1) {
    // A cross for a nose.
    const p = x * 0.97 + (v + 0.02) * 0.24, q = (v + 0.02) * 0.97 - x * 0.24;
    add(smax(min(line(p, q, -0.14, 0, 0.14, 0, 0.08), line(p, q, 0, -0.14, 0, 0.14, 0.08)), abs(n - 0.38) - 0.12, 0.05), 6);
    ezFeet(ax, v, n, 7);
  }
  add(h, 4);
  return dist();
}, { step: 0.66 });

// --- EzKeys: Yunz ------------------------------------------------------------------------------------------
// The pirate: a headscarf with a skull on it that hangs down to the desk in folds, a fringe, beaded braids, a flower nose.

const yunzEdge = [-0.5, 0.52, 0.4, 0.52, 0.62, 0.42, 0.78, 0.16, 0.86, -0.2, 0.9, -0.6, 0.92, -2, -0.5, -2];
// Beads of the braids: across, up, out, half width, half height, material.
const yunzBeads = [
  [0.58, 0.2, 0.4, 0.115, 0.1, 3], [0.62, -0.08, 0.4, 0.14, 0.2, 2], [0.62, -0.36, 0.42, 0.125, 0.1, 3], [0.64, -0.6, 0.4, 0.14, 0.17, 2], [0.62, -0.86, 0.38, 0.12, 0.1, 4],
  [0.79, 0.02, 0.28, 0.12, 0.17, 2], [0.82, -0.22, 0.3, 0.12, 0.1, 4], [0.84, -0.48, 0.28, 0.13, 0.18, 2], [0.85, -0.75, 0.3, 0.12, 0.1, 3], [0.85, -0.98, 0.24, 0.13, 0.14, 2],
];

model('8bb917af', 'EzKeys', 'Yunz', 'body trim hair bead pearl skull socket face petal leaf pip foot sole', { trim: 'body', bead: 'body', pearl: 'bead', skull: 'trim', socket: 'bead', leaf: 'petal', pip: 'bead', foot: 'bead', sole: 'foot' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.36, 1.32, 0.32, 0.3), ezArch(x, z, 0.94, 1.32), 0.08), 2);
  if (dist() > 0.6) return dist() - 0.35;
  const g = poly(ax, v, yunzEdge);
  if (ax < 0.6 && n > 0.1) paint(max(v - 0.34, ax - 0.56), 7);
  raise(-g, 0.08, 0, 0.06);
  if (material() === 0 && dist() < 0.08) swell(0.035 * sin(g * 30) * smooth(0.5, 0.8, ax));
  if (n > 0) {
    if (v > 0.1) {
      raise(max(abs(g + 0.03) - 0.055, ax - 0.6), 0.09, 1, 0.05);
      const i = every(x, 9, 0.13);
      add(egg(i, v - 0.32, n - 0.37 + 0.12 * x * x, 0.07, 0.13, 0.09), 2);
      // The skull, with a row of teeth.
      raise(min(disc(x, v - 0.93, 0.24, 0.19), rect(x, v - 0.74, 0.16, 0.12, 0.05)), 0.1, 5, 0.05);
      if (v > 0.62) sink(max(abs(abs(x) - 0.055) - 0.016, v - 0.74), 0.05, 5, 0.01);
      sink(disc(ax - 0.1, v - 0.91, 0.08, 0.065), 0.05, 6, 0.02);
    }
    for (const [a, b, c, r, h, m] of yunzBeads) add(egg(ax - a, v - b, n - c, r, h, 0.12), m);
    // Five petals round a button.
    if (hypot(x, v) < 0.3) {
      for (let i = 0; i < 5; i++) { const t = 0.3 + i * 1.2566; add(ball(x - 0.14 * sin(t), v + 0.04 - 0.14 * cos(t), n - 0.35, 0.095), i % 2 ? 9 : 8); }
      add(ball(x, v + 0.04, n - 0.42, 0.09), 10);
    }
    ezFeet(ax, v, n, 11);
    paint(max(disc(ax - 0.29, v + 0.68, 0.12, 0.2), 0.45 - n), 12);
  }
  return dist();
}, { step: 0.6 });

// --- Hunger Work Studio: Hidden HungEarl -------------------------------------------------------------------
// Earl in clear resin on a corduroy jacket: monocle, moustache, four big teeth, a bow tie and two little gloves.

/** The jacket: corduroy at the sides, plain in front, gloves with the thumb up, studs at the corners. */
const yearlCoat = (x, y, z, ax, stud) => {
  add(cap(x, y, z, 0.84, 0.1, 0, 0.92), 0);
  if (dist() < 0.06 && ax > -y) swell(0.018 * sin((ax > abs(y) ? y : x) * 32));
  if (y < -0.4) {
    raise(disc(ax - 0.84, z - 0.3, 0.07), 0.05, stud);
  }
};
const yearlGloves = (x, y, z, ax, m) => {
  add(egg(ax - 0.56, y + 1.0, z - 0.27, 0.2, 0.12, 0.17), m);
  add(limb(ax, y, z, 0.46, -1.02, 0.32, 0.41, -0.97, 0.56, 0.085, 0.07), m);
};
// Teeth: across, half width, half height.
const hungearlTeeth = [[-0.4, 0.085, 0.095], [-0.16, 0.14, 0.14], [0.15, 0.14, 0.14], [0.4, 0.085, 0.11]];

model('42b27b8', 'Hunger Work Studio', 'Hidden HungEarl', 'body head ring eye pupil lid stache tooth bow button hand stud', { head: 'body', lid: 'pupil', bow: 'pupil', button: 'stache', stud: 'ring' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.02, Z = z - 0.84, v = Y * 0.92 + Z * 0.39, n = Z * 0.92 - Y * 0.39;
  begin();
  yearlCoat(x, y, z, ax, 11);
  add(box(x, v - 0.1, n - 0.06, 0.74, 0.8, 0.36, 0.14), 1);
  if (dist() > 0.6) return dist() - 0.45;
  if (y < -0.5 && z < 0.75) {
    // Lapels over a knitted shirt.
    const e = z - 0.3 - 0.42 * ax;
    if (e < 0 && ax < 0.75) swell(0.014 * sin(x * 30 + 2 * sin(z * 26)) * sin(z * 34));
    raise(max(abs(e) - 0.045, ax - 0.86), 0.05, 0);
    add(min(egg(ax - 0.15, y + 0.9, z - 0.62, 0.14, 0.1, 0.1), ball(x, y + 0.92, z - 0.62, 0.07)), 8);
    add(ball(x, y + 0.94, z - 0.46, 0.065), 9);
    yearlGloves(x, y, z, ax, 10);
  }
  if (z > 0.4) {
    // Ears, jaw and a heavy lower lip.
    add(egg(ax - 0.8, v - 0.12, n - 0.12, 0.12, 0.27, 0.16), 1);
    carve(egg(ax - 0.85, v - 0.12, n - 0.27, 0.06, 0.16, 0.08), 0.03, 1);
    melt(egg(x, v + 0.48, n - 0.18, 0.78, 0.28, 0.3), 0.08, 1);
    if (n > 0.2) {
      carve(max(rect(x, v + 0.26 - 0.25 * x * x, 0.54, 0.12, 0.1), 0.36 - n), 0.04, 1);
      for (const [a, w, h] of hungearlTeeth) add(box(x - a, v + 0.24 - 0.25 * a * a, n - 0.44, w, h, 0.1, 0.045), 7);
      melt(max(hypot(v + 0.5 - 0.4 * x * x, n - 0.44) - 0.08, ax - 0.6), 0.05, 1);
      melt(egg(x, v - 0.2, n - 0.43, 0.09, 0.13, 0.1), 0.05, 1);
      // Moustache.
      add(tube(ax, v, n, [0.1, 0.08, 0.47, 0.05, 0.3, 0.03, 0.47, 0.07, 0.52, 0.1, 0.44, 0.06, 0.63, 0.21, 0.4, 0.035]), 6);
      // One eye screwed shut, the other behind the monocle.
      melt(egg(x + 0.32, v - 0.34, n - 0.4, 0.19, 0.12, 0.09), 0.05, 1);
      add(tube(x, v, n, [-0.44, 0.38, 0.47, 0.035, -0.33, 0.3, 0.5, 0.04, -0.21, 0.36, 0.48, 0.035]), 5);
      add(ring(x - 0.34, v - 0.4, n - 0.44, 0.18, 0.055), 2);
      add(egg(x - 0.34, v - 0.4, n - 0.4, 0.165, 0.165, 0.11), 3);
      if (material() === 3) paint(disc(x - 0.32, v - 0.45, 0.07), 4);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f1ea', tooth: '#f4f1ea' } });

// --- Hunger Work Studio: Earl Esc: Through The Looking Glass -----------------------------------------------
// Earl as the white rabbit: long woolly ears that hang from the corners of his square head, buck teeth, wrinkles.

model('909c9934', 'Hunger Work Studio', 'Earl Esc - Through The Looking Glass', 'body face ear brow glass ring nose tooth shirt bow button hand', { ear: 'face', glass: 'face', hand: 'face', button: 'bow', nose: 'brow' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.02, Z = z - 0.84, v = Y * 0.92 + Z * 0.39, n = Z * 0.92 - Y * 0.39;
  begin();
  yearlCoat(x, y, z, ax, 9);
  add(box(x, v - 0.1, n - 0.04, 0.76, 0.8, 0.34, 0.12), 1);
  // Ears.
  add(tube(ax, v, n, [0.7, 0.86, 0.24, 0.16, 0.92, 0.7, 0.2, 0.18, 1.02, 0.35, 0.16, 0.16, 1.06, -0.02, 0.14, 0.11]), 2);
  if (material() === 2 && dist() < 0.06) swell(0.03 * noise(x * 9, v * 9, n * 9, 4));
  if (dist() > 0.6) return dist() - 0.45;
  if (y < -0.5 && z < 0.75) {
    // Silver collar, and a shirt front that runs up into the lapels.
    raise(max(0.6 - z + 0.1 * ax, ax - 0.76), 0.04, 8);
    raise(poly(ax, z, [-0.4, -0.2, -0.4, 0.32, 0.1, 0.32, 0.36, 0.4, 0.78, 0.68, 0.62, 0.42, 0.34, 0.2, 0.26, -0.2]), 0.05, 8);
    add(min(egg(ax - 0.15, y + 0.92, z - 0.61, 0.14, 0.1, 0.1), ball(x, y + 0.92, z - 0.61, 0.07)), 9);
    add(ball(x, y + 0.96, z - 0.45, 0.065), 10);
    yearlGloves(x, y, z, ax, 11);
  }
  if (z > 0.4) {
    melt(egg(x, v + 0.46, n - 0.16, 0.77, 0.28, 0.3), 0.08, 1);
    if (n > 0.2) {
      // The mouth, two buck teeth and small ones beside them, a lower lip that climbs at the corners.
      carve(max(rect(x, v + 0.17 - 0.3 * x * x, 0.55, 0.12, 0.1), 0.34 - n), 0.04, 1);
      add(box(ax - 0.135, v + 0.14, n - 0.46, 0.125, 0.15, 0.1, 0.045), 7);
      add(box(ax - 0.37, v + 0.12, n - 0.4, 0.09, 0.09, 0.09, 0.04), 7);
      melt(max(hypot(v + 0.42 - 0.42 * x * x, n - 0.42) - 0.1, ax - 0.62), 0.05, 1);
      melt(egg(x, v + 0.62, n - 0.4, 0.22, 0.09, 0.08), 0.04, 1);
      // Whiskered cheeks in long pink folds.
      for (let i = 0; i < 3; i++) add(tube(ax, v, n, [0.1, 0.18 - 0.07 * i, 0.44, 0.035, 0.34, 0.1 - 0.04 * i, 0.46, 0.04, 0.6, 0.24 - 0.09 * i, 0.38, 0.03]), i === 1 ? 1 : 3);
      add(egg(x, v - 0.26, n - 0.44, 0.09, 0.07, 0.09), 6);
      // Brows, a shut eye, the monocle.
      const t = 0.02 * sin(x * 60);
      add(tube(x, v, n, [-0.52, 0.5, 0.36, 0.05, -0.34, 0.58, 0.42, 0.075, -0.16, 0.5, 0.42, 0.05]) + t, 3);
      add(tube(x, v, n, [0.56, 0.66, 0.36, 0.05, 0.36, 0.72, 0.42, 0.075, 0.16, 0.62, 0.42, 0.05]) + t, 3);
      melt(egg(x + 0.33, v - 0.39, n - 0.36, 0.18, 0.09, 0.1), 0.03, 1);
      sink(tube(x, v, 0, [-0.5, 0.4, 0, 0.018, -0.33, 0.36, 0, 0.018, -0.17, 0.39, 0, 0.018]), 0.05, 1, 0.01);
      add(ring(x - 0.33, v - 0.44, n - 0.45, 0.16, 0.055), 5);
      add(egg(x - 0.33, v - 0.44, n - 0.38, 0.14, 0.14, 0.1), 4);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Hunger Work Studio: Otter-Sans ------------------------------------------------------------------------
// An otter seen nose first: its face fills the whole cap. Two furry cheeks as wide as the key puff out under a big smooth
// nose, with tiny eyes beside it, ears flopped over the back corners, a small chin, one paw closed and one held open.

const ottersansEar = [0.4, 0.88, 0.7, 1.02, 0.98, 0.9, 1.06, 0.52, 1.0, 0.24, 0.88, 0.26, 0.74, 0.5, 0.54, 0.7];
const ottersansArm = [0.84, 0.1, 0.62, 0.2, 0.88, -0.38, 0.46, 0.23, 0.72, -0.74, 0.36, 0.25];

model('3ca88762', 'Hunger Work Studio', 'Otter-Sans', 'body nose eye hole pad', { nose: 'body', eye: 'body', hole: 'body', pad: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.32, 1.12, 0.2, 0.3), 0);
  if (dist() > 0.95) return dist() - 0.75;
  // The head: one broad dome, two full cheeks that meet in a cleft, a tuft over the nose.
  melt(egg(x, v - 0.24, n - 0.08, 0.96, 0.8, 0.46), 0.08, 0);
  if (n > -0.35) {
    const cheek = egg(ax - 0.45, v, n - 0.32, 0.53, 0.35, 0.4);
    melt(cheek, 0.04, 0);
    melt(egg(x, v - 0.82, n - 0.2, 0.5, 0.24, 0.34), 0.1, 0);
    if (v > -0.45 && dist() < 0.06) {
      // Fur: long strokes that sweep outwards from the nose.
      const c = v > 0.4 ? 0.1 : 0.45, a = atan2(v - 0.38, ax + c), r = hypot(ax + c, v - 0.38);
      swell((v > 0.4 ? 0.016 : 0.036) * clamp(n * 3 + 1) * clamp(hypot(ax - 0.47, v - 0.52) * 5 - 0.7) * (vagoStroke(r, a * (0.45 + c), 0.34, 0.135) - 0.4));
    }
  }
  add(tube(ax, y, z, ottersansArm), 0);
  if (n > -0.2) {
    if (v > 0.1) {
      const fold = 0.42 - 0.42 * (ax - 0.4);
      add(smax(poly(ax, v, ottersansEar), abs(n - fold + 0.5 * (ax - v * 0.9 - 0.1) ** 2) - 0.1, 0.16), 0);
      melt(max(line(ax, v, 0.5, 0.86, 0.94, 0.5, 0.07), abs(n - fold - 0.07) - 0.07), 0.08, 0);
      carve(ball(ax - 0.47, v - 0.52, n - 0.53, 0.15), 0.03, 3);
      add(ball(ax - 0.47, v - 0.52, n - 0.44, 0.105), 2);
      if (material() === 2) paint(disc(ax - 0.46, v - 0.51, 0.045), 3);
    }
    // The nose, a big smooth egg, with two nostrils near its lower end and the groove below it.
    add(egg(x, v - 0.5, n - 0.42, 0.36, 0.42, 0.45), 1);
    melt(egg(x, v - 0.2, n - 0.5, 0.25, 0.2, 0.3), 0.1, 1);
    carve(egg(ax - 0.15, v - 0.17, n - 0.76, 0.075, 0.1, 0.13), 0.03, 3);
    if (v < 0) {
      // Chin, the crossed fur on the chest, and the paws.
      add(egg(x, v + 0.44, n - 0.28, 0.32, 0.2, 0.22), 0);
      sink(line(ax, v, 0.36, -0.64, 0, -0.88, 0.02), 0.05, 3, 0.02);
      add(egg(ax - 0.63, v + 0.64, n - 0.24, 0.33, 0.33, 0.28), 0);
      if (x < 0) for (let i = 0; i < 4; i++) add(limb(x, v, n, -0.72, -0.47 - 0.115 * i, 0.48, -0.45, -0.49 - 0.115 * i, 0.48, 0.075, 0.07), 4);
      else {
        carve(egg(x - 0.63, v + 0.64, n - 0.6, 0.25, 0.27, 0.13), 0.03, 0);
        add(egg(x - 0.64, v + 0.71, n - 0.47, 0.14, 0.12, 0.08), 4);
        for (let i = 0; i < 5; i++) { const t = -1.35 + i * 0.68; add(ball(x - 0.63 - 0.24 * sin(t), v + 0.67 - 0.24 * cos(t), n - 0.5, 0.075), 4); }
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Hunger Work Studio: Blank Faced Gang ------------------------------------------------------------------
// A tall plain key in clear resin. The face is poured into the top, in flat blots of color.

import { onKey as b6Key, traced as b6Traced } from '../art/faces.js';

// Poor Taste, Picky Eater: six faces of skin-colored and lilac blots, amber drops and red or blue strokes, traced from their photos.
const b6Gang = [b6Traced([
  0, 1, [-0.11, 0.38, -0.18, 0.34, -0.28, 0.33, -0.37, 0.37, -0.41, 0.43, -0.4, 0.51, -0.32, 0.56, -0.22, 0.56, -0.13, 0.52, -0.09, 0.46],
  0, 1, [0.55, 0.29, 0.44, 0.22, 0.28, 0.22, 0.15, 0.27, 0.08, 0.36, 0.11, 0.46, 0.23, 0.53, 0.39, 0.54, 0.53, 0.48, 0.59, 0.38],
  0, 2, [-0.04, 0.35, -0.08, 0.32, -0.13, 0.32, -0.17, 0.34, -0.19, 0.38, -0.18, 0.42, -0.14, 0.45, -0.09, 0.46, -0.05, 0.44, -0.03, 0.4],
  0, 2, [0.44, 0.44, 0.39, 0.4, 0.33, 0.39, 0.28, 0.42, 0.27, 0.47, 0.28, 0.52, 0.33, 0.56, 0.39, 0.56, 0.44, 0.54, 0.45, 0.49],
  0, 2, [0.47, -0.1, 0.42, -0.14, 0.36, -0.15, 0.31, -0.12, 0.29, -0.08, 0.31, -0.02, 0.36, 0.01, 0.42, 0.02, 0.47, 0, 0.49, -0.05],
  0, 4, [-0.12, -0.47, -0.17, -0.49, -0.23, -0.5, -0.29, -0.48, -0.32, -0.44, -0.31, -0.4, -0.26, -0.38, -0.2, -0.38, -0.14, -0.4, -0.11, -0.43],
  0, 1, [0.03, -0.31, -0.04, -0.35, -0.14, -0.36, -0.22, -0.32, -0.26, -0.27, -0.24, -0.21, -0.17, -0.17, -0.07, -0.16, 0.01, -0.19, 0.05, -0.25],
  0, 2, [-0.16, -0.26, -0.2, -0.29, -0.25, -0.3, -0.3, -0.27, -0.32, -0.23, -0.31, -0.19, -0.26, -0.16, -0.21, -0.15, -0.16, -0.17, -0.15, -0.21],
  0, 2, [0.07, 0.2, 0.05, 0.18, 0.02, 0.18, -0.01, 0.19, -0.02, 0.22, -0.01, 0.25, 0.01, 0.27, 0.05, 0.27, 0.07, 0.26, 0.08, 0.23],
  0, 3, [-0.34, 0.3, -0.21, 0.23, -0.12, 0.15, -0.06, 0.2, -0.16, 0.29, -0.29, 0.36],
  0, 3, [-0.19, 0.35, -0.26, 0.22, -0.19, 0.19, -0.11, 0.31],
  0, 3, [0.11, 0.27, 0.24, 0.21, 0.35, 0.11, 0.42, 0.16, 0.31, 0.28, 0.16, 0.35],
  0, 3, [0.29, 0.37, 0.24, 0.26, 0.17, 0.17, 0.24, 0.13, 0.32, 0.23, 0.38, 0.34],
  0, 3, [0.08, 0.03, 0.05, 0, 0.01, 0, -0.02, 0.02, -0.03, 0.05, -0.02, 0.08, 0.01, 0.1, 0.05, 0.11, 0.08, 0.09, 0.1, 0.06],
  0, 3, [-0.06, 0.03, -0.08, 0.01, -0.11, 0.01, -0.14, 0.02, -0.14, 0.04, -0.14, 0.06, -0.12, 0.08, -0.09, 0.08, -0.06, 0.07, -0.06, 0.05],
  0, 3, [-0.15, -0.22, -0.06, -0.1, 0.07, -0.09, 0.14, -0.17, 0.17, -0.25, 0.28, -0.21, 0.24, -0.11, 0.11, -0.03, -0.1, -0.04, -0.23, -0.18],
  1, 4, [0.24, -0.08, 0.22, 0.07, 0.16, 0.17, 0.09, 0.2, 0.03, 0.13, 0.01, 0, 0.02, -0.15, 0.08, -0.15, 0.16, -0.15, 0.22, -0.15],
  1, 5, [0.23, 0.02, 0.21, 0.1, 0.17, 0.12, 0.13, 0.07, 0.1, -0.03, 0.1, -0.15, 0.13, -0.15, 0.17, -0.15, 0.21, -0.15, 0.24, -0.09],
  1, 4, [-0.13, 0.59, -0.19, 0.68, -0.25, 0.66, -0.29, 0.53, -0.3, 0.34, -0.26, 0.15, -0.2, 0.05, -0.13, 0.08, -0.09, 0.23, -0.09, 0.42],
  1, 0, [-0.16, 0.48, -0.17, 0.52, -0.2, 0.53, -0.22, 0.51, -0.24, 0.45, -0.25, 0.38, -0.23, 0.33, -0.21, 0.32, -0.18, 0.36, -0.16, 0.41],
]), b6Traced([
  0, 1, [-0.6, 0.37, -0.5, 0.58, -0.31, 0.52, -0.19, 0.32, -0.22, 0.12, -0.37, 0.07, -0.5, 0.07, -0.58, 0.2],
  0, 1, [-0.2, -0.18, -0.24, -0.26, -0.33, -0.3, -0.43, -0.29, -0.51, -0.23, -0.54, -0.15, -0.5, -0.07, -0.41, -0.02, -0.31, -0.03, -0.22, -0.09],
  0, 1, [0.19, 0.11, 0.13, 0.02, 0.03, -0.02, -0.08, -0.02, -0.15, 0.04, -0.18, 0.12, -0.13, 0.21, -0.03, 0.26, 0.09, 0.26, 0.17, 0.2],
  0, 1, [0.5, 0, 0.42, -0.13, 0.29, -0.2, 0.15, -0.18, 0.04, -0.08, 0.01, 0.06, 0.07, 0.19, 0.2, 0.27, 0.36, 0.26, 0.47, 0.15],
  0, 2, [-0.04, 0.26, -0.06, 0.19, -0.1, 0.15, -0.16, 0.17, -0.2, 0.22, -0.22, 0.3, -0.21, 0.37, -0.16, 0.41, -0.11, 0.4, -0.06, 0.34],
  0, 3, [-0.12, 0.22, -0.15, 0.16, -0.2, 0.13, -0.24, 0.16, -0.27, 0.23, -0.27, 0.31, -0.24, 0.38, -0.2, 0.4, -0.15, 0.37, -0.12, 0.3],
  0, 2, [0.36, 0.22, 0.34, 0.15, 0.29, 0.12, 0.23, 0.13, 0.19, 0.18, 0.18, 0.26, 0.2, 0.32, 0.25, 0.36, 0.3, 0.35, 0.35, 0.3],
  0, 3, [0.25, 0.15, 0.2, 0.08, 0.15, 0.07, 0.11, 0.11, 0.1, 0.19, 0.13, 0.28, 0.17, 0.36, 0.23, 0.38, 0.27, 0.33, 0.28, 0.25],
  0, 4, [0.3, -0.59, 0.29, -0.62, 0.25, -0.62, 0.2, -0.62, 0.15, -0.61, 0.14, -0.52, 0.15, -0.44, 0.19, -0.41, 0.24, -0.43, 0.29, -0.5],
  0, 4, [-0.14, -0.35, -0.15, -0.39, -0.19, -0.41, -0.23, -0.4, -0.26, -0.37, -0.28, -0.33, -0.26, -0.29, -0.23, -0.27, -0.18, -0.28, -0.15, -0.31],
  0, 3, [0.13, -0.15, 0.1, -0.25, 0.02, -0.29, -0.07, -0.27, -0.14, -0.2, -0.17, -0.09, -0.14, 0, -0.06, 0.06, 0.03, 0.04, 0.11, -0.04],
  0, 5, [-0.14, -0.08, -0.06, -0.02, 0.04, -0.11, -0.04, -0.23, -0.11, -0.2],
  0, 4, [0.04, -0.11, 0.06, -0.19, -0.03, -0.26, -0.04, -0.22],
]), b6Traced([
  0, 1, [-0.21, -0.22, -0.27, -0.3, -0.39, -0.33, -0.52, -0.31, -0.62, -0.23, -0.62, -0.13, -0.59, -0.05, -0.46, -0.01, -0.32, -0.04, -0.23, -0.12],
  0, 1, [-0.13, -0.2, -0.14, -0.27, -0.2, -0.33, -0.29, -0.35, -0.38, -0.33, -0.44, -0.26, -0.44, -0.19, -0.38, -0.13, -0.28, -0.11, -0.19, -0.13],
  0, 1, [0.15, 0.09, 0.13, -0.02, 0.04, -0.11, -0.09, -0.14, -0.21, -0.1, -0.29, -0.01, -0.29, 0.1, -0.2, 0.2, -0.06, 0.23, 0.08, 0.19],
  0, 1, [0.6, 0.4, 0.54, 0.29, 0.39, 0.21, 0.23, 0.19, 0.09, 0.24, 0.04, 0.35, 0.11, 0.48, 0.26, 0.56, 0.44, 0.58, 0.57, 0.52],
  0, 1, [0.45, -0.19, 0.42, -0.27, 0.32, -0.34, 0.2, -0.37, 0.09, -0.36, 0.04, -0.3, 0.07, -0.22, 0.17, -0.14, 0.3, -0.11, 0.41, -0.12],
  0, 2, [0.13, -0.36, 0.13, -0.39, 0.11, -0.41, 0.07, -0.42, 0.03, -0.41, 0.01, -0.38, 0.01, -0.35, 0.04, -0.32, 0.07, -0.32, 0.11, -0.33],
  0, 2, [0.25, 0.46, 0.25, 0.42, 0.22, 0.39, 0.18, 0.38, 0.13, 0.4, 0.11, 0.43, 0.11, 0.48, 0.14, 0.51, 0.19, 0.52, 0.23, 0.5],
  0, 2, [0.43, 0.34, 0.43, 0.3, 0.39, 0.27, 0.35, 0.26, 0.31, 0.28, 0.29, 0.32, 0.29, 0.36, 0.32, 0.39, 0.36, 0.4, 0.41, 0.38],
  0, 2, [0.45, 0.04, 0.45, 0, 0.42, -0.03, 0.38, -0.03, 0.34, -0.02, 0.32, 0.01, 0.32, 0.05, 0.35, 0.08, 0.39, 0.09, 0.43, 0.07],
  0, 4, [0.04, -0.38, 0.04, -0.42, 0.01, -0.45, -0.04, -0.46, -0.09, -0.44, -0.12, -0.41, -0.12, -0.37, -0.09, -0.34, -0.04, -0.33, 0.01, -0.34],
  0, 3, [-0.14, 0.19, -0.15, 0.14, -0.18, 0.11, -0.24, 0.1, -0.29, 0.11, -0.32, 0.15, -0.31, 0.19, -0.28, 0.23, -0.22, 0.24, -0.17, 0.22],
  0, 3, [0.31, 0.15, 0.3, 0.11, 0.26, 0.08, 0.21, 0.06, 0.16, 0.08, 0.14, 0.11, 0.15, 0.15, 0.19, 0.19, 0.24, 0.2, 0.29, 0.19],
  0, 3, [-0.33, -0.17, -0.18, -0.24, 0.03, -0.26, 0.19, -0.2, 0.3, -0.11, 0.25, -0.06, 0.14, -0.11, 0.01, -0.11, -0.15, -0.1, -0.28, -0.07],
]), b6Traced([
  0, 1, [-0.21, 0.32, -0.27, 0.28, -0.34, 0.28, -0.41, 0.31, -0.44, 0.37, -0.42, 0.44, -0.36, 0.49, -0.29, 0.49, -0.22, 0.46, -0.19, 0.39],
  0, 1, [0.58, 0.3, 0.48, 0.24, 0.34, 0.24, 0.23, 0.29, 0.18, 0.39, 0.21, 0.5, 0.32, 0.57, 0.46, 0.57, 0.58, 0.51, 0.6, 0.4],
  0, 2, [0.5, 0.4, 0.46, 0.37, 0.41, 0.37, 0.37, 0.39, 0.35, 0.44, 0.37, 0.48, 0.41, 0.52, 0.46, 0.52, 0.5, 0.49, 0.52, 0.45],
  0, 3, [0.38, 0.26, 0.35, 0.24, 0.3, 0.24, 0.27, 0.26, 0.25, 0.29, 0.26, 0.32, 0.3, 0.34, 0.34, 0.34, 0.37, 0.32, 0.39, 0.29],
  0, 3, [-0.05, 0.29, -0.08, 0.27, -0.11, 0.27, -0.15, 0.29, -0.16, 0.31, -0.15, 0.34, -0.13, 0.36, -0.09, 0.36, -0.06, 0.34, -0.04, 0.32],
  0, 5, [-0.12, 0.47, 0.11, 0.44, 0.3, 0.42, 0.31, 0.48, 0.12, 0.48, -0.11, 0.5],
  0, 1, [0.6, -0.1, 0.55, -0.14, 0.46, -0.15, 0.38, -0.11, 0.35, -0.04, 0.38, 0.03, 0.45, 0.08, 0.55, 0.08, 0.6, 0.04, 0.6, -0.03],
  0, 2, [0.5, -0.04, 0.47, -0.06, 0.43, -0.06, 0.39, -0.04, 0.38, -0.01, 0.39, 0.02, 0.43, 0.05, 0.47, 0.05, 0.5, 0.03, 0.52, 0],
  0, 1, [0.36, -0.15, 0.33, -0.14, 0.3, -0.12, 0.28, -0.09, 0.28, -0.06, 0.31, -0.04, 0.34, -0.05, 0.37, -0.07, 0.39, -0.1, 0.39, -0.13],
  0, 3, [-0.07, 0, 0.04, 0.13, 0.13, -0.03, 0.29, 0.14, 0.3, -0.02, 0.36, 0, 0.3, 0.2, 0.13, 0.03, 0.05, 0.18, -0.13, 0.04],
  0, 1, [-0.14, -0.38, -0.26, -0.38, -0.36, -0.32, -0.41, -0.22, -0.39, -0.12, -0.29, -0.06, -0.17, -0.06, -0.06, -0.13, -0.02, -0.23, -0.05, -0.33],
  0, 2, [-0.09, -0.37, -0.14, -0.41, -0.21, -0.41, -0.27, -0.38, -0.3, -0.33, -0.28, -0.27, -0.23, -0.22, -0.16, -0.22, -0.1, -0.25, -0.07, -0.31],
  0, 2, [0.17, -0.18, 0.15, -0.19, 0.12, -0.19, 0.09, -0.18, 0.08, -0.16, 0.09, -0.13, 0.12, -0.12, 0.15, -0.11, 0.17, -0.13, 0.18, -0.15],
  0, 4, [-0.37, -0.5, -0.41, -0.52, -0.48, -0.52, -0.53, -0.5, -0.56, -0.46, -0.56, -0.42, -0.51, -0.39, -0.44, -0.39, -0.38, -0.41, -0.35, -0.45],
  0, 4, [-0.08, -0.5, -0.11, -0.52, -0.15, -0.52, -0.19, -0.5, -0.21, -0.48, -0.2, -0.46, -0.17, -0.44, -0.13, -0.44, -0.09, -0.46, -0.07, -0.48],
  0, 4, [0.16, 0.18, 0.14, 0.16, 0.1, 0.16, 0.07, 0.18, 0.06, 0.21, 0.07, 0.24, 0.1, 0.26, 0.13, 0.26, 0.16, 0.24, 0.17, 0.21],
]), b6Traced([
  0, 1, [0.57, 0.35, 0.49, 0.26, 0.36, 0.22, 0.22, 0.25, 0.14, 0.33, 0.14, 0.44, 0.22, 0.53, 0.35, 0.57, 0.49, 0.55, 0.57, 0.46],
  0, 2, [0.58, 0.38, 0.53, 0.32, 0.46, 0.3, 0.39, 0.31, 0.34, 0.37, 0.34, 0.44, 0.39, 0.5, 0.46, 0.53, 0.53, 0.51, 0.58, 0.46],
  0, 2, [-0.24, 0.49, -0.27, 0.45, -0.32, 0.43, -0.37, 0.44, -0.4, 0.48, -0.41, 0.54, -0.38, 0.58, -0.33, 0.6, -0.28, 0.59, -0.24, 0.55],
  0, 5, [-0.3, 0.13, -0.25, 0.34, -0.05, 0.41, 0.21, 0.38, 0.44, 0.25, 0.48, 0.32, 0.25, 0.47, -0.06, 0.5, -0.31, 0.39, -0.35, 0.14],
  0, 5, [0.47, 0.22, 0.51, 0.07, 0.55, 0.08, 0.52, 0.23],
  0, 1, [-0.08, 0, -0.14, -0.07, -0.24, -0.1, -0.35, -0.08, -0.42, -0.02, -0.43, 0.07, -0.37, 0.14, -0.26, 0.17, -0.15, 0.15, -0.08, 0.09],
  0, 2, [-0.17, -0.09, -0.2, -0.13, -0.25, -0.15, -0.31, -0.14, -0.34, -0.1, -0.35, -0.04, -0.32, 0, -0.27, 0.02, -0.21, 0.01, -0.18, -0.03],
  0, 3, [-0.08, 0.18, -0.1, 0.15, -0.14, 0.13, -0.18, 0.14, -0.21, 0.18, -0.21, 0.22, -0.19, 0.25, -0.15, 0.27, -0.11, 0.26, -0.08, 0.23],
  0, 3, [0.35, 0.18, 0.33, 0.15, 0.29, 0.14, 0.25, 0.15, 0.22, 0.17, 0.22, 0.2, 0.25, 0.23, 0.29, 0.25, 0.33, 0.24, 0.35, 0.21],
  0, 3, [-0.11, 0.31, -0.01, 0.22, -0.04, -0.01, 0.06, -0.14, 0.19, -0.09, 0.17, -0.03, 0.09, -0.06, 0.05, 0, 0.11, 0.26, -0.05, 0.38],
  0, 1, [0.53, -0.31, 0.46, -0.39, 0.35, -0.42, 0.23, -0.41, 0.15, -0.34, 0.15, -0.25, 0.22, -0.17, 0.34, -0.14, 0.46, -0.16, 0.53, -0.22],
  0, 2, [0.47, -0.36, 0.44, -0.4, 0.39, -0.41, 0.34, -0.4, 0.31, -0.37, 0.31, -0.34, 0.34, -0.3, 0.39, -0.29, 0.44, -0.29, 0.47, -0.32],
  0, 3, [0.18, -0.32, 0.44, -0.17, 0.38, -0.08, 0.14, -0.25],
  0, 2, [-0.06, -0.26, -0.08, -0.29, -0.12, -0.3, -0.16, -0.29, -0.18, -0.26, -0.19, -0.23, -0.16, -0.19, -0.13, -0.18, -0.09, -0.19, -0.06, -0.22],
  0, 4, [-0.15, -0.25, -0.16, -0.28, -0.19, -0.29, -0.21, -0.28, -0.23, -0.26, -0.23, -0.22, -0.22, -0.19, -0.19, -0.18, -0.17, -0.19, -0.15, -0.22],
  0, 2, [0.12, -0.41, 0.1, -0.44, 0.07, -0.45, 0.04, -0.44, 0.01, -0.41, 0.01, -0.38, 0.03, -0.35, 0.07, -0.34, 0.1, -0.35, 0.12, -0.37],
  0, 2, [0.4, -0.01, 0.38, -0.04, 0.35, -0.05, 0.32, -0.04, 0.3, -0.02, 0.3, 0.01, 0.32, 0.04, 0.35, 0.05, 0.38, 0.05, 0.4, 0.02],
]), b6Traced([
  0, 2, [0.54, 0.44, 0.49, 0.41, 0.43, 0.41, 0.39, 0.45, 0.38, 0.5, 0.41, 0.56, 0.47, 0.59, 0.53, 0.59, 0.57, 0.55, 0.57, 0.49],
  0, 1, [0.55, -0.05, 0.37, -0.15, 0.17, -0.13, 0.04, -0.02, 0.02, 0.17, 0.11, 0.34, 0.3, 0.44, 0.49, 0.43, 0.6, 0.31, 0.6, 0.12],
  0, 4, [0.39, 0.28, 0.31, 0.25, 0.22, 0.27, 0.14, 0.33, 0.11, 0.4, 0.14, 0.46, 0.22, 0.48, 0.32, 0.46, 0.4, 0.41, 0.43, 0.34],
  0, 4, [-0.14, 0.25, -0.2, 0.22, -0.27, 0.22, -0.31, 0.26, -0.32, 0.33, -0.29, 0.39, -0.23, 0.42, -0.16, 0.42, -0.11, 0.38, -0.11, 0.31],
  0, 2, [0.03, 0.17, -0.01, 0.15, -0.05, 0.15, -0.08, 0.18, -0.08, 0.22, -0.06, 0.26, -0.02, 0.28, 0.02, 0.28, 0.05, 0.25, 0.06, 0.21],
  0, 2, [0.53, 0.01, 0.49, -0.01, 0.44, -0.01, 0.4, 0.02, 0.39, 0.07, 0.41, 0.11, 0.46, 0.13, 0.51, 0.12, 0.55, 0.09, 0.56, 0.05],
  0, 3, [0.32, 0.09, 0.27, 0.06, 0.21, 0.06, 0.17, 0.1, 0.16, 0.15, 0.19, 0.21, 0.25, 0.24, 0.31, 0.23, 0.35, 0.2, 0.35, 0.14],
  0, 3, [-0.1, 0.1, -0.13, 0.07, -0.17, 0.08, -0.2, 0.1, -0.2, 0.14, -0.18, 0.17, -0.15, 0.2, -0.11, 0.19, -0.08, 0.17, -0.08, 0.13],
  0, 3, [-0.14, -0.27, 0.1, -0.28, 0.33, -0.31, 0.36, -0.19, 0.12, -0.19, -0.13, -0.2],
  0, 1, [0.31, -0.45, 0.26, -0.48, 0.2, -0.47, 0.16, -0.43, 0.15, -0.39, 0.18, -0.34, 0.23, -0.32, 0.29, -0.32, 0.33, -0.36, 0.33, -0.41],
  0, 2, [0.47, -0.49, 0.42, -0.51, 0.37, -0.51, 0.33, -0.48, 0.32, -0.43, 0.35, -0.39, 0.39, -0.37, 0.45, -0.38, 0.48, -0.41, 0.49, -0.46],
  0, 4, [-0.18, -0.32, -0.23, -0.34, -0.3, -0.34, -0.34, -0.3, -0.36, -0.24, -0.33, -0.2, -0.27, -0.17, -0.21, -0.18, -0.16, -0.22, -0.15, -0.27],
  0, 2, [-0.23, -0.36, -0.27, -0.38, -0.31, -0.38, -0.34, -0.35, -0.34, -0.31, -0.32, -0.28, -0.28, -0.26, -0.24, -0.26, -0.22, -0.28, -0.21, -0.32],
  0, 2, [-0.11, -0.47, -0.15, -0.48, -0.19, -0.48, -0.22, -0.45, -0.23, -0.42, -0.21, -0.38, -0.17, -0.37, -0.13, -0.37, -0.1, -0.4, -0.09, -0.44],
  0, 1, [-0.27, -0.47, -0.3, -0.49, -0.34, -0.48, -0.37, -0.46, -0.38, -0.42, -0.36, -0.38, -0.32, -0.36, -0.28, -0.37, -0.25, -0.39, -0.25, -0.43],
])];
const b6GangFace = (draw) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.04, 0.01, 1.16), 0);
  if (dist() < 0.05) { b6Key(x, y, z, 0.78, 1.16); draw(x, y, z, 0.03); }
  return dist();
};

model('e49ccfb7', 'Hunger Work Studio', 'Blank Faced Gang', 'body flesh lilac red amber blue', { flesh: 'body', lilac: 'body', red: 'body', amber: 'body', blue: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.04, 0.01, 1.16), 0);
  return dist();
}, { step: 0.9, shapes: {
  frown: { map: b6GangFace(b6Gang[0]), of: (name, at) => at === 1 },
  shout: { map: b6GangFace(b6Gang[1]), of: (name, at) => at === 2 },
  grin: { map: b6GangFace(b6Gang[2]), of: (name, at) => at === 3 },
  wobble: { map: b6GangFace(b6Gang[3]), of: (name, at) => at === 4 },
  smirk: { map: b6GangFace(b6Gang[4]), of: (name, at) => at === 5 },
  flat: { map: b6GangFace(b6Gang[5]), of: (name, at) => at === 6 },
} });

// --- KB Keycraft: Dude -------------------------------------------------------------------------------------
// A gnome with nothing to show but his nose: a woolly brim right down on it, and beard from there to the desk.

model('9b980a5d', 'KB Keycraft', 'Dude', 'body fringe nose hat brim', { fringe: 'body', brim: 'body', hat: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.32, 1.16, 0.3, 0.26), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (v > 0.45 || (n < 0.05 && y > 0)) paint(0.05 - y, 3);
  if (material() === 3 && dist() < 0.05) swell(0.02 * sin(y * 14 + x * 5));
  if (n > -0.2 && material() === 0) {
    // Beard, combed out and down from under the nose.
    melt(tube(ax, v, n, [0.36, 0.2, 0.3, 0.13, 0.66, -0.15, 0.3, 0.17, 0.78, -0.6, 0.24, 0.17, 0.78, -0.95, 0.12, 0.13]), 0.06, 0);
    melt(tube(ax, v, n, [0.36, 0.05, 0.3, 0.12, 0.54, -0.4, 0.3, 0.13, 0.52, -0.85, 0.22, 0.13]), 0.05, 0);
    if (dist() < 0.06) { const t = atan2(ax, 0.9 - v); swell(0.028 * smooth(0.05, 0.3, z) * sin(t * 34 + 4 * v + 3 * noise(x * 3, v * 3, 1, 5))); }
  }
  if (n > 0 && v < 0.2) {
    const t = atan2(x, 0.05 - v);
    add(smax(disc(x, v + 0.28, 0.58, 0.44), abs(n - 0.38) - 0.14, 0.12) - 0.016 * sin(t * 24), 1);
  }
  add(tube(ax, v, n, [0, 0.58, 0.34, 0.21, 0.42, 0.54, 0.32, 0.21, 0.78, 0.3, 0.18, 0.2, 0.92, -0.1, -0.05, 0.17, 0.95, -0.5, -0.32, 0.15]), 4);
  if (material() === 4 && dist() < 0.05) swell(0.03 * noise(x * 14 + v * 6, v * 14 - x * 6, n * 9, 2));
  add(egg(x, v - 0.04, n - 0.5, 0.39, 0.47, 0.32), 2);
  return dist();
}, { step: 0.65 });

// --- KB Keycraft: Singleshots (SS) -------------------------------------------------------------------------
// Hootie and Xelena again, each poured in a single color.

const singleshotsHootie = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.1, 0.26, 0.2), 0);
  melt(egg(ax - 0.62, y - 0.42, z - 1.02, 0.3, 0.3, 0.16), 0.14, 0);
  if (dist() < 0.06) swell(0.016 * sin(ax > 0.86 ? z * 18 + y * 9 : (v - ax * 0.8) * 18));
  if (n > -0.3) {
    const w = every(x, 5, 0.37), i = round((x - w) / 0.37), sag = n + 0.1 * x * x;
    if (v < 0.2) add(egg(w, v + 0.48 - 0.03 * i * i, sag - 0.2, 0.2, 0.56, 0.2) - 0.02 * sin((v - abs(w) * 1.1) * 18) + 0.05 * clamp(1 - abs(w) / 0.04), 0);
    // Spectacles, with a heavy lid behind each glass.
    const r = hypot(ax - 0.44, (v - 0.36) * 1.08);
    add(slab(r - 0.45, n, 0, 0.46, 0.08), 0);
    add(box(x, v - 0.38, n - 0.32, 0.2, 0.1, 0.14, 0.05), 0);
    add(box(ax - 0.86, v - 0.36, n + 0.06, 0.12, 0.13, 0.34, 0.06), 0);
    carve(slab(r - 0.35, n, 0.24, 1, 0.03), 0.03, 1);
    add(egg(ax - 0.44, v - 0.33, n - 0.26, 0.33, 0.33, 0.12), 0);
    if (n > 0.2 && r < 0.4) {
      sink(abs(hypot(ax - 0.44, v - 0.27) - 0.15) - 0.022, 0.05, 1, 0.01);
      raise(max(r - 0.33, 0.37 - v - 0.5 * (ax - 0.44) ** 2), 0.07, 0, 0.02);
    }
    add(smax(ax * 0.75 + abs(v - 0.02) * 0.62 - 0.14, abs(n - 0.42) - 0.16, 0.08), 0);
  }
  return max(dist(), -z);
};

const singleshotsFace = [-0.5, 0.86, 0.5, 0.8, 0.68, 0.45, 0.68, 0.05, 0.55, -0.22, 0.3, -0.48, 0.1, -0.64, 0, -0.67, -0.5, -0.67];
const singleshotsXelena = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.12, 0.12, 0.2), 0);
  add(box(ax - 0.74, y - 0.68, z - 0.92, 0.18, 0.18, 0.3, 0.09), 0);
  if (dist() > 0.75) return dist() - 0.45;
  const lock = 0.03 * sin((ax + 0.1 * v * v) * 34 + sin(v * 3));
  melt(tube(ax, v, n, [0.3, 0.82, 0.12, 0.22, 0.68, 0.62, 0.1, 0.2, 0.84, 0.15, 0.1, 0.18, 0.83, -0.3, 0.1, 0.17, 0.7, -0.62, 0.14, 0.12]) - lock, 0.05, 0);
  if (v < -0.3 && n > -0.2) {
    add(box(ax - 0.7, v + 0.86, n - 0.06, 0.25, 0.12, 0.17, 0.07), 0);
    add(smax(max(ax * 0.62 - v - 1.14, ax - 0.55), abs(n - 0.12) - 0.13, 0.05), 0);
    add(tube(ax, v, n, [0.58, -0.58, 0.18, 0.06, 0.32, -0.74, 0.26, 0.065, 0.08, -0.92, 0.28, 0.06]), 0);
    add(ball(x, v + 0.93, n - 0.26, 0.13), 0);
  }
  if (n > -0.1) {
    add(smax(poly(ax, v, singleshotsFace) - 0.03, n - 0.5 + 0.3 * x * x + 0.1 * v * v, 0.16), 0);
    if (n > 0.2) {
      melt(limb(x, v, n, 0, 0.2, 0.44, 0, -0.01, 0.5, 0.03, 0.055), 0.08, 0);
      carve(egg(ax - 0.37, v - 0.18, n - 0.53, 0.26, 0.25, 0.1), 0.04, 1);
      add(egg(ax - 0.37, v - 0.18, n - 0.38, 0.225, 0.22, 0.12), 0);
      const e = hypot(ax - 0.37, v - 0.18);
      if (e < 0.22) {
        sink(abs(e - 0.13) - 0.02, 0.05, 1, 0.01);
        sink(e - 0.05, 0.06, 1, 0.01);
      }
      add(tube(ax, v, n, [0.16, 0.45, 0.48, 0.032, 0.36, 0.52, 0.45, 0.045, 0.58, 0.42, 0.36, 0.03]), 0);
      sink(tube(x, v, 0, [-0.17, -0.2, 0, 0.02, 0, -0.28, 0, 0.024, 0.14, -0.26, 0, 0.024, 0.26, -0.15, 0, 0.02]), 0.05, 1, 0.01);
    }
    if (v > 0.2) {
      add(tube(ax, v, n, [0.12, 0.74, 0.48, 0.075, 0.36, 0.74, 0.42, 0.08, 0.6, 0.6, 0.3, 0.08, 0.72, 0.42, 0.22, 0.06]), 0);
      add(tube(ax, v, n, [0, 1.06, 0.34, 0.08, 0.15, 0.8, 0.48, 0.075, 0.11, 0.7, 0.52, 0.06, 0, 0.6, 0.53, 0.065]), 0);
      add(egg(x, v - 0.83, n - 0.46, 0.08, 0.11, 0.08), 0);
      add(egg(ax - 0.3, v - 0.88, n - 0.36, 0.13, 0.08, 0.08), 0);
    }
  }
  return max(dist(), -z);
};

model('7aeddf34', 'KB Keycraft', 'Singleshots (SS)', 'body line', { line: 'body' }, singleshotsHootie, { step: 0.65, shapes: {
  xelena: { map: singleshotsXelena, of: (name) => name === 'Light Pink/Hot Pink Hootie/Xelena' },
} });

// --- KB Keycraft: The Struggle -----------------------------------------------------------------------------
// A big furry fellow with round, frightened eyes, and a green hand that has come round the key and shut his mouth.

const struggleFingers = [
  [-0.8, 0.02, 0.06, 0.2, -0.45, -0.06, 0.24, 0.2, 0.12, -0.03, 0.4, 0.2, 0.52, -0.09, 0.34, 0.15, 0.84, -0.06, 0.28, 0.18, 1.02, -0.05, 0.14, 0.16],
  [-0.8, -0.36, 0.06, 0.2, -0.45, -0.42, 0.24, 0.2, 0.18, -0.4, 0.4, 0.2, 0.54, -0.48, 0.32, 0.14, 0.84, -0.42, 0.28, 0.18, 1.0, -0.42, 0.14, 0.16],
  [-0.8, -0.74, 0.06, 0.19, -0.45, -0.78, 0.22, 0.19, 0.06, -0.78, 0.36, 0.19, 0.42, -0.85, 0.28, 0.13, 0.72, -0.79, 0.24, 0.17, 0.9, -0.79, 0.12, 0.14],
  [-0.7, -1.05, 0.08, 0.13, 0.1, -1.08, 0.18, 0.14, 0.72, -1.06, 0.1, 0.12],
];

model('e180cd52', 'KB Keycraft', 'The Struggle', 'body skin tuft eye iris pupil brow', { tuft: 'skin', brow: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 1.2, 0.2, 0.18), 1);
  if (dist() > 0.7) return dist() - 0.45;
  // The hand lies along the whole left flank.
  raise(min(max(x + 0.74 - 0.1 * v, y - 0.74), max(x + 0.3, v + 0.02)), 0.07, 0, 0.06);
  if (v < 0 && n > -0.12) paint(x - 1.2, 0);
  if (n > -0.2) {
    if (v > -0.05) {
      melt(egg(ax - 0.42, v - 0.34, n - 0.14, 0.42, 0.38, 0.22), 0.06, 1);
      melt(tube(ax, v, n, [0.12, 0.76, 0.26, 0.09, 0.4, 0.78, 0.26, 0.12, 0.78, 0.5, 0.16, 0.08]), 0.05, 6);
      if (n > -0.1) {
        paint(disc(x + 0.52, v - 0.86, 0.2, 0.15), 2);
        carve(max(disc(ax - 0.42, v - 0.33, 0.34, 0.32), 0.24 - n), 0.04, 1);
        add(egg(ax - 0.42, v - 0.33, n - 0.27, 0.31, 0.29, 0.18), 3);
        if (material() === 3) { paint(hypot(ax - 0.42 - 0.05 * sign(x), v - 0.33) - 0.155, 4); paint(hypot(ax - 0.42 - 0.07 * sign(x), v - 0.33) - 0.066, 5); }
      }
    }
    if (v < 0.35) {
      for (const f of struggleFingers) melt(tube(x, v, n, f), 0.05, 0);
      // Tendons and folds at the back of the hand, wrinkles over the knuckles.
      if (n > 0 && x < 0 && dist() < 0.05) swell(0.02 * sin((v * 0.9 + 0.35 * x) * 26) * smooth(-0.1, -0.55, x));
      if (n > 0.3) {
        const k = min(rect(x - 0.12, v + 0.0, 0.12, 0.1), rect(x - 0.18, v + 0.37, 0.12, 0.1), rect(x - 0.06, v + 0.75, 0.12, 0.1));
        if (k < 0.05) sink(max(k, abs(every(x - 0.12, 5, 0.075)) - 0.016), 0.03, 0, 0.01);
      }
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f4f6', pupil: '#1c1a20' } });

// --- KB Keycraft: Hootie BDay One-Offs -------------------------------------------------------------------------------
// The owl again, wide awake: big round spectacles with bare eyeballs in them, a small square beak, and two rows of
// veined feathers down the front.

// Single feathers were cast in other colors: c1 to c4 are the broad ones from left to right, `low` the long row
// below with `mid` in its middle, `crown` the top of the head.
model('2fa43d19', 'KB Keycraft', 'Hootie BDay One-Offs', 'body glasses eye pupil beak feather wing c1 c2 c3 c4 low mid crown', { glasses: 'body', beak: 'body', feather: 'body', wing: 'body', c1: 'feather', c2: 'feather', c3: 'feather', c4: 'feather', low: 'feather', mid: 'low', crown: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.14, 0.2, 0.2), 0);
  // Two tufts with a dip between them.
  melt(egg(ax - 0.5, y - 0.46, z - 1.06, 0.4, 0.28, 0.16), 0.14, 0);
  if (dist() < 0.06) {
    if (ax > 0.72 && n < 0.1) { paint(-1, 6); swell(0.02 * sin(y * 15 + z * 4) + 0.012 * sin(z * 24 - y * 10)); }
    else if (v > 0.6) { paint(-1, 13); swell(0.018 * sin((v - ax * 0.7) * 24)); }
  }
  const b = dist();
  if (n > -0.4 && b < 0.4) {
    if (v < 0.3) {
      // The long row first, down to the foot, then four broad feathers that lie over it.
      const a = every(x, 5, 0.42), c = v + 1.05;
      add(smax(egg(a, c, n - 0.06, 0.23, 0.8, 0.2) + 0.012 * sin(abs(a) * 48), b - 0.05, 0.04), abs(x) < 0.63 ? 12 : 11);
      const d = ax - 0.25 > 0.25 ? ax - 0.74 : ax - 0.25, w = d - 0.16 * (v + 0.3) * (ax > 0.5 ? 1 : 0.5), q = v + 0.27 - (ax > 0.5 ? 0.06 : 0);
      add(smax(egg(w, q, n - 0.18, 0.25, 0.46, 0.22), b - 0.12, 0.06) - 0.014 * sin((v - abs(w) * 0.9) * 30) + 0.03 * clamp(1 - abs(w) / 0.03), x < 0 ? (ax > 0.5 ? 7 : 8) : ax > 0.5 ? 10 : 9);
    }
    // Spectacles.
    const r = hypot(ax - 0.47, v - 0.36);
    add(slab(r - 0.45, n, -0.1, 0.32, 0.1), 1);
    add(hypot(r - 0.385, n - 0.33) - 0.085, 1);
    melt(box(x, v - 0.46, n - 0.28, 0.16, 0.09, 0.13, 0.06), 0.06, 1);
    add(egg(ax - 0.47, v - 0.36, n - 0.26, 0.33, 0.33, 0.1), 2);
    if (n > 0.2) paint(hypot(x < 0 ? x + 0.5 : x - 0.44, v - 0.42) - 0.105, 3);
    add(box(x * 0.94 + v * 0.1, v - 0.12, n - 0.36, 0.13, 0.13, 0.13, 0.05), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f0f0ee', pupil: '#24262c' } });

// --- KiyoKaps: Kiyo --------------------------------------------------------------------------------------------------
// A clear key with the maker's sign lying in it: the character for "pure" inside one turn of a wide brush.

const KIYO_SIGN = [
  -0.92, 0.82, -0.66, 0.62, -1.0, 0.32, -0.76, 0.14, -0.94, -0.86, -0.56, -0.18, -0.2, 0.76, 0.86, 0.76, -0.12, 0.48, 0.8, 0.48, -0.36, 0.2, 1.0, 0.2, 0.33, 1.0, 0.33, 0.2,
  -0.06, -0.06, 0.76, -0.06, -0.06, -0.06, -0.08, -0.6, -0.08, -0.6, -0.24, -0.96, 0.76, -0.06, 0.76, -0.94, 0.76, -0.94, 0.58, -0.88, -0.06, -0.35, 0.76, -0.35, -0.06, -0.62, 0.76, -0.62,
];

model('75a2e573', 'KiyoKaps', 'Kiyo', 'body ink', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.07, 0.03, 1.12), 0);
  if (z > 0.8 && dist() < 0.05) {
    const u = x, w = y - 0.05, r = hypot(u, w), a = atan2(w, u), rough = 0.05 * (noise(a * 4 + 9, r * 5, 1, 3) - 0.5);
    // The brush starts thin at the top right, is widest at the lower left and runs out past its own beginning.
    const low = 0.5 + 0.5 * cos(a + 2.0);
    let d = abs(r - 0.57 - 0.03 * low) - 0.035 - 0.085 * low * low - rough;
    if (a < 0.45 && a > -1.9) d = min(d, abs(r - 0.72 + 0.035 * abs(a + 0.3)) - 0.035 * smooth(0.45, 0.1, a) - rough * 0.6);
    let e = 9;
    for (let i = 0; i < KIYO_SIGN.length; i += 4) e = min(e, line(u / 0.38, w / 0.4, KIYO_SIGN[i], KIYO_SIGN[i + 1], KIYO_SIGN[i + 2], KIYO_SIGN[i + 3], 0.068));
    paint(min(d, e), 1);
  }
  return dist();
});

// --- KiyoKaps: Oni ---------------------------------------------------------------------------------------------------
// A small demon on a soft square key: two tall horns, sulky half-shut eyes, a bell with a tassel at each ear, two blunt
// tusks and a flower on the front edge.

const oniC = cos(0.41), oniS = sin(0.41);

model('92d3b1f4', 'KiyoKaps', 'Oni', 'body eye mouth cheek horn band other cuff bell tassel flower heart', { horn: 'body', other: 'horn', flower: 'tassel' }, (x, y, z) => {
  const ax = abs(x), v = y * oniC + (z - 0.9) * oniS, n = (z - 0.9) * oniC - y * oniS;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.2, 0, 1.5), n - 0.02, 0.18), 0);
  // Horns, tall and a little outwards.
  if (z > 0.9) {
    const h = limb(ax, y, z, 0.5, 0.52, 1.12, 0.6, 0.72, 1.91, 0.22, 0.025);
    melt(h, 0.05, x < 0 ? 4 : 6);
    if (h < 0.02 && dist() < 0.05) {
      const t = z + 0.4 * (y - 0.5);
      if (x < 0) { if (y < 0.66 && (abs(t - 1.33 + 0.2 * (ax - 0.5)) < 0.045 || abs(t - 1.5 + 0.2 * (ax - 0.5)) < 0.04)) paint(-1, 5); } else if (t < 1.36) paint(-1, 7);
    }
  }
  if (n > -0.5) {
    // A heavy lid like a bar, and the eye that hangs from it.
    if (n < 0.3) {
      add(smax(disc(ax - 0.42, v + 0.04, 0.13, 0.17), abs(n - 0.02) - 0.05, 0.05), 1);
      add(smax(line(ax, v, 0.25, 0.16, 0.6, 0.1, 0.065), abs(n - 0.02) - 0.1, 0.04), 1);
    }
    melt(egg(x, v + 0.12, n - 0.02, 0.12, 0.1, 0.1), 0.06, 0);
    if (n > -0.1) {
      paint(disc(x, v + 0.36, 0.11, 0.09), 2);
      paint(disc(ax - 0.54, v + 0.32, 0.095, 0.08), 3);
    }
    melt(limb(ax, v, n, 0.54, -0.68, -0.02, 0.55, -0.68, 0.24, 0.22, 0.11), 0.1, 0);
  }
  // Bells and tassels hang over the sides.
  const by = y - 0.02, bz = z - 0.98;
  add(hypot(ax - 0.94, by, bz) - 0.2 + 0.03 * clamp(1 - abs(bz + 0.35 * by) / 0.035), 8);
  add(box(ax - 1.04 - 0.06 * (0.5 - z), y + 0.1, z - 0.5, 0.08, 0.13 + 0.06 * (0.8 - z), 0.32, 0.04) + 0.012 * sin(y * 50), 9);
  // The flower.
  const p = x, q = (y + 0.95) * 0.5 + (z - 0.5) * 0.87, k = (z - 0.5) * 0.5 - (y + 0.95) * 0.87;
  if (hypot(p, q, k) < 0.6) {
    const a = atan2(p, q), f = a - round(a / (0.4 * PI)) * 0.4 * PI, r = hypot(p, q);
    add(egg(r * sin(f), r * cos(f) - 0.19, k - 0.02, 0.12, 0.14, 0.08), 10);
    add(egg(p, q, k - 0.07, 0.085, 0.085, 0.07), 11);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1f1e22', mouth: '#f0a4a4', cheek: '#f4cfca', heart: '#f4f2ee' } });

// --- KiyoKaps: Dodo --------------------------------------------------------------------------------------------------
// A bird with far too many teeth. A black hood with gold scrolls and three ringed horns, a fat orange upper lip that
// arches from cheek to cheek, a wall of tall teeth, and a plaited cord along the jaw that ends in a ring.

const DODO_HOOD = [-0.01, 0.46, 0.13, 0.43, 0.23, 0.52, 0.28, 0.72, 0.4, 0.82, 0.58, 0.76, 0.76, 0.62, 0.9, 0.46, 0.94, 0.1, 0.95, -0.2, 0.9, -0.44, 1.6, -0.5, 1.6, 1.8, -0.01, 1.8];

model('d620e58b', 'KiyoKaps', 'Dodo', 'body hood trim horn lip tooth ring eye gem', { ring: 'hood', gem: 'body', trim: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.3, 0.24, 0.2), 0);
  // Hood, lying over the head like a thick cloth.
  if (dist() < 0.3) {
    const h = poly(ax, v, DODO_HOOD);
    raise(max(h, -0.62 - v), 0.06, 1, 0.06);
    if (n > 0 && v > 0.5 && ax > 0.03 && dist() < 0.05) paint(abs(h + 0.1) - 0.032, 2);
    if (ax < 0.03 && v > 0.45 && n > 0) swell(-0.03);
    // Scrolls down the sides.
    if (ax > 0.86 && n < 0.2 && dist() < 0.05 && material() === 1) {
      const p = y + 0.1, q = z - 0.72;
      paint(min(line(p, q, -0.36, -0.34, 0.0, 0.0, 0.04), line(p, q, 0.0, 0.0, 0.2, 0.34, 0.04), max(abs(hypot(p + 0.22, q - 0.14) - 0.17) - 0.04, 0.02 - p - 0.22 - q + 0.14 - 0.12), max(abs(hypot(p - 0.3, q + 0.12) - 0.2) - 0.04, p - 0.3 - q - 0.12 - 0.12), line(p, q, 0.5, 0.0, 0.7, 0.3, 0.04)), 2);
    }
  }
  // Horns: a tall one in the middle, a small one at each corner, all standing in orange rings.
  if (v > 0.5) {
    for (const [a, b, c, h, r] of [[0, 0.56, 1.36, 0.62, 0.17], [0.64, 0.46, 1.3, 0.4, 0.12]]) {
      const d = limb(ax, y, z, a, b, c, a * 1.14, b + h * 0.55, c + h, r, 0.02);
      if (d < 0.1) add(d - 0.014 * clamp((c + h - z) * 1.6) * sin((z + 0.5 * y - c) * 34 + atan2(y - b, x)), 3);
      add(ring(ax - a, y - b, z - c - 0.02, r + 0.005, 0.065), 2);
    }
  }
  if (n > -0.2) {
    // Eyes: a black ring round a white ball.
    add(egg(ax - 0.67, v - 0.33, n - 0.24, 0.18, 0.18, 0.12), 6);
    add(egg(ax - 0.66, v - 0.33, n - 0.32, 0.1, 0.105, 0.08), 7);
    // Teeth on a bulging jaw.
    const g = every(x + 0.06 * x * (v + 0.4), 8, 0.23);
    add(smax(egg(x, v + 0.42, n - 0.06, 0.96, 0.66, 0.42) - 0.016 + 0.05 * clamp(1 - (0.115 - abs(g)) / 0.026), max(v + 0.08 + 0.5 * x * x, -0.86 - v + 0.16 * x * x), 0.04), 5);
    // The upper lip in two folds.
    if (ax < 1.1) {
      const s = x * x, f = -0.44 * ax - 3 * s * ax, k = 1 / sqrt(1 + f * f), h = 0.36 - 0.1 * s - 0.2 * s * s, e = max(ax - 0.88, 0);
      const u = v - 0.1 + 0.22 * s + 0.75 * s * s;
      melt((hypot(u * k, n - h, e) - 0.15 + 0.11 * s * s) * 0.8, 0.02, 4);
      melt((hypot((u + 0.15 - 0.12 * s) * k, n - h - 0.08, e) - 0.095 + 0.06 * s * s) * 0.8, 0.02, 4);
    }
    // Plaited cord along the jaw.
    const c = tube(ax, v, n, [0, -0.92, 0.36, 0.09, 0.45, -0.88, 0.3, 0.09, 0.8, -0.76, 0.17, 0.08, 0.93, -0.58, 0.05, 0.065]);
    if (c < 0.12) add((c - 0.022 * sin(ax * 34 + (v + 0.9) * 20)) * 0.9, 4);
  }
  // The ring at its left end.
  const p = x + 0.92, q = v + 0.76, k = n - 0.24;
  add(hypot(hypot(p, q) - 0.15, k) - 0.065, 4);
  add(egg(p, q, k - 0.02, 0.1, 0.1, 0.09), 8);
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f2ede6' } });

// --- KiyoKaps: Zak ---------------------------------------------------------------------------------------------------
// A golem's head of cracked clay: a heavy brow slab, eye blocks sunk under it with a ringed hole in each, a row of
// boulders for a nose, four rock tusks and a golden rune on the forehead.

const zakC = cos(0.42), zakS = sin(0.42);
const ZAK_CRACK = [
  [0.3, 1.0, 0.24, 0.8, 0.34, 0.62, 0.3, 0.5], [-0.02, 0.08, 0.06, 0.2, 0.02, 0.3], [0.06, 0.2, 0.2, 0.26],
  [-0.42, -0.42, -0.3, -0.56, -0.08, -0.4, 0.12, -0.34, 0.3, -0.5, 0.26, -0.72, 0.06, -0.86], [-0.3, -0.56, -0.36, -0.78], [0.3, -0.5, 0.56, -0.46],
  [-0.86, -0.3, -0.76, -0.5, -0.8, -0.72], [0.78, 0.56, 0.9, 0.4],
];
const ZAK_ROCK = [-0.62, -0.05, 0.16, -0.34, -0.1, 0.15, -0.09, -0.12, 0.12, 0.13, -0.15, 0.13, 0.37, -0.12, 0.17, 0.62, -0.05, 0.15];

model('e1a8ad8c', 'KiyoKaps', 'Zak', 'body rock rune crack', { rock: 'body', crack: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * zakC + (z - 1) * zakS, n = (z - 1) * zakC - y * zakS;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.12, 0, 1.6), n - 0.08, 0.12), 0);
  if (n > -0.5) {
    // Eye blocks sit deep under the brow; the forehead between them stays level with it.
    const w = max(0.36 - ax + 0.05 * sin(v * 9), abs(v - 0.21) - 0.29 + 0.05 * (ax - 0.6)), e = hypot(ax - 0.68, v - 0.2);
    carve(max(w, -0.2 - n), 0.03, 3);
    add(box(ax - 0.71, v - 0.13, n + 0.12, 0.27, 0.24, 0.17, 0.05), 0);
    carve(max(e - 0.135, -0.08 - n), 0.02, 3);
    add(slab(e - 0.07, n, -0.2, 0.0, 0.03), 0);
    // Below the boulders the jaw drops a little.
    if (n > -0.1 && dist() < 0.05) {
      let d = 9;
      for (const p of ZAK_CRACK) for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], 0.014));
      if (d < 0.08) sink(d, 0.05, 3, 0.02);
    }
    for (let i = 0; i < ZAK_ROCK.length; i += 3) {
      const r = ZAK_ROCK[i + 2], d = egg(x - ZAK_ROCK[i], v - ZAK_ROCK[i + 1], n - 0.1, r, r * 0.95, r * 1.1);
      if (d < 0.1) add(d - 0.03 * (noise(x * 6 + i, v * 6, n * 6, 5) - 0.5), 1);
    }
    // The rune: an eye in a diamond, a small mark above and below.
    if (n > 0 && ax < 0.36) {
      const q = v - 0.5, e = abs(x) * 0.62 + abs(q) * 0.84 - 0.14;
      raise(min(max(e, 0.05 - hypot(x, q)), hypot(x, q) - 0.03, abs(x) * 0.8 + abs(q - 0.27) * 0.6 - 0.065, abs(x) * 0.8 + abs(q + 0.25) * 0.6 - 0.055), 0.035, 2, 0.02);
    }
  }
  // Tusks of rock: two beside the eyes, two at the lower corners.
  const g = 0.05 * (noise(x * 5, y * 5, z * 5, 2) - 0.5);
  add(limb(ax, y, z, 0.88, 0.0, 0.98, 0.97, 0.2, 1.5, 0.2, 0.07) - g, 1);
  add(limb(ax, y, z, 0.84, -0.7, 0.66, 1.0, -0.72, 1.1, 0.22, 0.09) - g, 1);
  if (x > 0.8) add(box(x - 1.0, y + 0.06, z - 0.46, 0.06, 0.26, 0.09, 0.05), 2);
  if (dist() < 0.04) swell(0.016 * (noise(x * 5, y * 5, z * 5, 8) - 0.5));
  return dist();
}, { step: 0.65 });

// --- Unbranded.caps: Vector ------------------------------------------------------------------------------------------
// A face put together from flat slabs: one eye in profile, one from the front on a thick wedge, a nose like a splinter
// and a mouth on a plate of its own.

const vectorC = cos(0.5), vectorS = sin(0.5);
const VECTOR_LEFT = [-0.82, 0.76, -0.3, 0.94, -0.16, 0.6, -0.36, -0.2, -0.93, 0.34];
const VECTOR_SLAB = [-0.15, 0.95, -0.3, 0.61, 0.64, 0.0, 0.95, 0.84, 0.88, 0.96, 0.2, 1.02];
const VECTOR_NOSE = [-0.03, 0.55, 0.14, 0.46, 0.12, -0.44, -0.42, -0.44];
const VECTOR_MOUTH = [0.14, -0.12, 1.0, -0.88, 0.94, -1.06, -0.98, -1.06, -1.0, -0.94, -0.5, -0.64, 0.0, -0.44];
const VECTOR_LIPS = [-0.42, -0.79, 0.04, 0.03, -0.09, -0.72, 0.08, 0.075, 0.03, -0.74, 0.08, 0.06, 0.15, -0.72, 0.08, 0.075, 0.47, -0.79, 0.04, 0.03];
/** An almond a wide and b high. */
const vectorLid = (p, q, a, b) => { const R = (a * a + b * b) / (2 * b); return hypot(p, abs(q) + R - b) - R; };

model('a2a92507', 'Unbranded.caps', 'Vector', 'body cheek left slab nose mouth lip', { cheek: 'body', left: 'body', slab: 'body', nose: 'body', mouth: 'slab', lip: 'mouth' }, (x, y, z) => {
  const v = y * vectorC + (z - 0.87) * vectorS + 0.05, n = (z - 0.87) * vectorC - y * vectorS;
  begin();
  add(smax(cap(x, y, z, 0.93, 0.08, 0, 1.6), n + 0.03 * (x * x + v * v), 0.1), 0);
  if (v < -0.9 && y < -0.8 && abs(x) < 0.94) paint(-1, 5);
  else if (x > -0.1 + 0.2 * v) paint(-1, 1);
  if (n > -0.35) {
    // The mouth plate.
    add(slab(poly(x, v, VECTOR_MOUTH), n, -0.3, 0.06 - 0.05 * v * v, 0.03) , 5);
    if (v < -0.4 && n > -0.1) {
      melt(limb(abs(x - 0.03), v, n, 0.03, -0.46, 0.02, 0.05, -0.66, 0.04, 0.03, 0.03), 0.05, 5);
      add(tube(x, v, n, VECTOR_LIPS), 6);
      add(limb(abs(x - 0.02), v, n, 0, -0.87, 0.07, 0.38, -0.82, 0.05, 0.08, 0.035), 6);
    }
    // The left eye looks out of the side of the head.
    add(slab(poly(x, v, VECTOR_LEFT), n, -0.3, 0.07, 0.03), 2);
    if (x < 0 && v > 0.1 && n > 0) {
      const p = x + 0.6, q = v - 0.52 + 0.1 * p, e = vectorLid(p, q, 0.31, 0.15);
      raise(abs(e) - 0.034, 0.05, 2, 0.03);
      raise(hypot(p + 0.2, q - 0.01) - 0.12, 0.1, 2, 0.05);
      sink(abs(hypot(p + 0.2, q - 0.01) - 0.065) - 0.016, 0.05, 2, 0.015);
      raise(max(abs(vectorLid(p, q - 0.06, 0.38, 0.27)) - 0.028, 0.06 - q), 0.05, 2, 0.03);
    }
    // The right eye on its thick wedge.
    add(slab(poly(x, v, VECTOR_SLAB), n, -0.3, 0.23, 0.03), 3);
    if (x > 0 && v > 0.1 && n > 0.1) {
      const p = x - 0.53, q = v - 0.6 - 0.06 * p, e = vectorLid(p, q, 0.32, 0.16);
      raise(abs(e) - 0.03, 0.05, 3, 0.03);
      raise(hypot(p, q) - 0.09, 0.05, 3, 0.03);
      sink(hypot(p, q) - 0.03, 0.06, 3, 0.015);
      raise(max(abs(vectorLid(p, q - 0.1, 0.4, 0.2)) - 0.03, 0.1 - q), 0.04, 3, 0.03);
    }
    // The nose stands highest at its lower end.
    add(slab(poly(x, v, VECTOR_NOSE), n, -0.2, 0.22 - 0.1 * v, 0.03), 4);
    if (n > 0.1) for (const a of [-0.22, -0.04]) sink(hypot(x - a, v + 0.33) - 0.045, 0.06, 4, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- Unbranded.caps: Cutie -------------------------------------------------------------------------------------------
// A blocky little robot: a head with a bevelled face plate, two drilled eyes and a grooved mouth, one round lens on
// top, and arms of ringed hose round its sides that end in hands at the front.

const CUTIE_PLATE = [[0.74, 0.3, 0.4, 0.72, 0, 0.72], [0.3, -0.52, 0.2, -0.05, 0, -0.05]];

model('3ff77aed', 'Unbranded.caps', 'Cutie', 'body hole', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.14, 0.98, 0.02, 0.12), 0);
  // The head leans back on the body and stands well out of it.
  add(box(x, v - 0.2, n - 0.1, 0.76, 0.77, 0.4, 0.12), 0);
  if (n > 0.2) {
    let d = 9;
    for (const p of CUTIE_PLATE) for (let i = 2; i < p.length; i += 2) d = min(d, line(ax, v, p[i - 2], p[i - 1], p[i], p[i + 1], 0.036));
    sink(d, 0.1, 1, 0.02);
    carve(max(hypot(ax - 0.22, v - 0.46) - 0.1, 0.36 - n), 0.02, 1);
  }
  // The lens.
  const lens = hypot(x, v - 0.96);
  add(slab(lens - 0.25, n, 0.1, 0.62, 0.1), 0);
  carve(max(lens - 0.135, 0.46 - n), 0.03, 1);
  // Arms: a hose down each side, bent round to the front, with a hand at the end.
  const a = tube(ax, v, n, [0.93, 0.36, 0.02, 0.14, 0.95, -0.42, 0.08, 0.145, 0.82, -0.72, 0.16, 0.14, 0.58, -0.84, 0.2, 0.13]);
  if (a < 0.2) add(a + (v > -0.66 ? 0.055 * clamp(1.25 - abs(every(v + 0.16, 5, 0.22)) / 0.026) : 0), 0);
  add(box(ax - 0.4, v + 0.83, n - 0.22, 0.19, 0.12, 0.13, 0.05), 0);
  if (n > 0.2 && v < -0.7) sink(max(abs(v + 0.86) - 0.014, abs(ax - 0.36) - 0.12), 0.05, 1, 0.02);
  return max(dist(), -z);
}, { step: 0.65, defaults: { hole: '#1b1a1c' } });

// --- Unbranded.caps: Nezukey -----------------------------------------------------------------------------------------
// A girl with a bamboo gag: a smooth square face framed by hair that is parted on one side, sidelong eyes and a small
// ribbon.

const NEZUKEY_FACE = [-0.82, -1.3, -0.84, 0.3, -0.72, 0.62, -0.42, 0.8, 0.1, 0.8, 0.52, 0.66, 0.74, 0.4, 0.84, -0.1, 0.84, -1.3];

model('e6ea76e6', 'Unbranded.caps', 'Nezukey', 'body hair eye pupil gag cord bow', { cord: 'gag', bow: 'hair' }, (x, y, z) => {
  const ax = abs(x), v = y * vectorC + (z - 0.87) * vectorS + 0.05, n = (z - 0.87) * vectorC - y * vectorS;
  begin();
  // Hair is the whole block; the face lies a step deeper.
  add(smax(cap(x, y, z, 0.94, 0.1, 0, 1.6), n - 0.05, 0.1), 1);
  if (dist() < 0.06) swell(0.007 * sin(v > 0.6 && n > -0.1 ? (v + 0.3 * x * abs(x)) * 36 : (ax + 0.15 * v) * 34));
  if (n > -0.4) {
    const f = poly(x, v, NEZUKEY_FACE);
    carve(max(f, -0.2 - n), 0.05, 1);
    add(smax(egg(x, v + 0.12, n + 0.28, 1.2, 1.4, 0.36), f - 0.02, 0.08), 0);
    // The parting, and the big lock that sweeps to the right.
    if (v > 0.5) sink(line(x, v, -0.4, 0.78, -0.3, 1.1, 0.02), 0.06, 1, 0.03);
    // Nose.
    melt(limb(x, v, n, 0.02, 0.1, 0.02, 0.03, -0.25, 0.07, 0.06, 0.09), 0.12, 0);
    // Eyes look to one side: a big pupil and a small one that touches it.
    add(egg(ax - 0.47, v + 0.03, n - 0.04, 0.2, 0.23, 0.09), 2);
    const s = x - 0.47 * sign(x);
    add(egg(s, v + 0.05, n - 0.11, 0.1, 0.1, 0.08), 3);
    add(egg(s + 0.12, v - 0.06, n - 0.1, 0.075, 0.075, 0.07), 3);
    // Bamboo, tied in two places.
    const b = hypot(v + 0.8, n - 0.13);
    if (b < 0.5) {
      add(max(b - 0.19 - 0.03 * smooth(0.54, 0.66, ax) + 0.01 * sin(atan2(v + 0.8, n - 0.13) * 9), ax - 0.67), 4);
      carve(max(b - 0.1, 0.62 - ax, ax - 0.7), 0.02, 4);
      add(hypot(max(abs(ax - 0.3) - 0.03, 0), b - 0.19) - 0.045, 5);
    }
  }
  // Ribbon at the upper right.
  const p = x - 0.95, q = v - 0.62;
  add(min(box(p + 0.03 - 0.2 * q, q - 0.06, n - 0.02, 0.07, 0.15, 0.11, 0.03), box(p - 0.05, q + 0.16, n + 0.04, 0.06, 0.14, 0.09, 0.03)), 6);
  return dist();
}, { step: 0.7, defaults: { pupil: '#17161c' } });

// --- Unbranded.caps: Patches -----------------------------------------------------------------------------------------
// A face quilted from odd scraps: two eyes that do not match, a long nose and full lips on patches of pitted, combed
// and bare ground, all inside thick ropes of hair.

const PATCHES_ROPE = [
  [-0.14, 0.95, 0.04, 0.06, -0.45, 0.92, 0.08, 0.08, -0.7, 0.72, 0.08, 0.08, -0.79, 0.34, 0.08, 0.075, -0.79, -0.1, 0.08, 0.075, -0.75, -0.42, 0.08, 0.075, -0.63, -0.68, 0.08, 0.085],
  [-0.62, 0.92, -0.01, 0.07, -0.88, 0.62, -0.02, 0.07, -0.92, 0.2, 0.0, 0.07, -0.91, -0.31, 0.02, 0.07, -0.78, -0.78, 0.04, 0.085],
  [-0.98, 0.5, -0.1, 0.06, -1.0, -0.31, -0.08, 0.06, -0.93, -0.96, -0.02, 0.08],
  [0.27, 0.95, 0.05, 0.07, 0.61, 0.85, 0.09, 0.09, 0.82, 0.56, 0.09, 0.09, 0.87, 0.12, 0.09, 0.09, 0.85, -0.4, 0.09, 0.095, 0.77, -0.84, 0.08, 0.12],
  [0.98, 0.5, -0.06, 0.06, 1.0, -0.31, -0.04, 0.065, 0.95, -0.98, -0.02, 0.09],
];
const PATCHES_PORE = [-0.74, 0.3, -0.14, 0.42, -0.2, -0.12, -0.76, -0.12];
const PATCHES_COMB = [0.2, 0.06, 0.84, 0.06, 0.76, -1.02, 0.07, -1.02, 0.07, -0.72, 0.36, -0.5];
const PATCHES_CHIN = [-0.76, -1.02, 0.0, -1.02, 0.0, -0.76, -0.36, -0.7];
const PATCHES_LEFT = [-0.69, 0.34, -0.66, 0.68, 0.13, 0.68, 0.14, 0.58, -0.22, 0.44];
const PATCHES_RIGHT = [0.15, 0.55, 0.32, 0.55, 0.7, 0.47, 0.83, 0.28, 0.74, 0.2, 0.24, 0.35];
const PATCHES_LIPS = [-0.32, -0.02, -0.14, 0.17, -0.02, 0.11, 0.1, 0.17, 0.28, 0.0, 0.12, -0.16, -0.02, -0.19, -0.16, -0.17];

model('624b3206', 'Unbranded.caps', 'Patches', 'body ground pore comb scrap skin', { pore: 'body', comb: 'body', scrap: 'body', skin: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * vectorC + (z - 0.87) * vectorS + 0.05, n = (z - 0.87) * vectorC - y * vectorS;
  begin();
  add(smax(cap(x, y, z, 0.93, 0.1, 0, 1.6), n, 0.1), 0);
  if (dist() > 0.6) return dist() - 0.36;
  if (dist() < 0.05 && n < -0.06 &&(ax > 0.8 || y > 0)) swell(0.016 * sin((ax > abs(y) ? y : x) * 20));
  if (n > -0.35) {
    if (n > -0.12) paint(max(ax - 0.84, v - 1.02 + 0.62 * x * x, -1.0 - v), 1);
    if (n > -0.2 && n < 0.3) {
      let d = poly(x, v, PATCHES_PORE);
      if (d < 0.1) {
        raise(d, 0.04, 2, 0.02);
        // Pits, close together but not in rows.
        const j = floor(v / 0.105), i = floor(x / 0.115 + 0.5 * j);
        if (d < -0.02) sink(hypot(x - (i - 0.5 * j + 0.3 + 0.4 * noise(i * 3.7, j * 5.1, 1, 4)) * 0.115, v - (j + 0.5) * 0.105) - 0.026, 0.05, 1, 0.01);
      }
      d = poly(x, v, PATCHES_COMB);
      if (d < 0.1) raise(d, 0.035 + 0.025 * sin(x * 52 + 7 * v + 5 * noise(x * 2, v * 4, 1, 6)), 3, 0.02);
      raise(poly(x, v, PATCHES_CHIN), 0.03, 4, 0.02);
      raise(abs(v - 0.16 + 0.2 * (x - 0.5) ** 2) < 0.2 ? max(abs(v - 0.17 + 0.35 * (x - 0.5) ** 2) - 0.05, abs(x - 0.5) - 0.32) : 0.2, 0.04, 4, 0.03);
      raise(rect(x - 0.42, v - 0.8, 0.26, 0.07, 0.03), 0.02, 4, 0.03);
      // Left eye: a wide open scrap, its upper lid a fan of lashes.
      raise(poly(x, v, PATCHES_LEFT), 0.08, 5, 0.03);
      const p = x + 0.29, q = v - 0.66;
      raise(max(hypot(p, q) - 0.25, 0.03 - q), 0.06, 5, 0.02);
      if (q > 0.12) { const a = atan2(q, p); sink(max(abs(a - PI / 2 - round((a - PI / 2) / 0.42) * 0.42) * 0.2 - 0.014, hypot(p, q) - 0.27), 0.06, 1, 0.01); }
      sink(max(abs(hypot(p, q) - 0.2) - 0.02, q), 0.07, 1, 0.02);
      // Right eye: a pointed scrap with three square lashes.
      raise(poly(x, v, PATCHES_RIGHT), 0.09, 5, 0.03);
      sink(abs(disc(x - 0.5, v - 0.42, 0.19, 0.13)) - 0.014, 0.05, 1, 0.02);
    }
    add(egg(x + 0.29, v - 0.65, n - 0.1, 0.1, 0.1, 0.1), 5);
    add(egg(x - 0.5, v - 0.43, n - 0.1, 0.15, 0.085, 0.09), 5);
    for (const [a, b, t] of [[0.33, 0.69, 0.1], [0.51, 0.67, 0.25], [0.67, 0.6, 0.5]]) add(box((x - a) * cos(t) - (v - b) * sin(t), (v - b) * cos(t) + (x - a) * sin(t), n - 0.03, 0.065, 0.085, 0.1, 0.03), 5);
    // Nose and lips.
    const w = limb(x, v, n, -0.01, 0.38, 0.06, 0.0, -0.02, 0.2, 0.09, 0.13);
    if (w < 0.5) { add(w, 5); melt(egg(ax - 0.13, v + 0.07, n - 0.1, 0.09, 0.09, 0.1), 0.06, 5); }
    if (n > -0.1 && v < -0.2 && v > -0.8) {
      const l = poly(x, v + 0.5, PATCHES_LIPS);
      add(smax(l, egg(x + 0.02, v + 0.5, n - 0.02, 0.36, 0.25, 0.2), 0.04), 5);
      sink(max(abs(v + 0.49 + 0.02 * cos(x * 12)) - 0.014, abs(x + 0.02) - 0.26), 0.06, 1, 0.02);
    }
    if (ax > 0.5 || v > 0.5) for (let i = x < 0.08 ? 0 : 3; i < (x < 0.08 ? 3 : 5); i++) add(tube(x, v, n, PATCHES_ROPE[i]), 0);
  }
  return dist();
}, { step: 0.7, defaults: { ground: '#2a2b2d' } });

// --- alheckz: ASS v2 --------------------------------------------------------------------------------------------
// A plain tall key with a scowl carved into its top: sagging slits for eyes and a square mouth full of round teeth.

const assTwoEye = [0.56, 0.46, 0, 0.055, 0.48, 0.31, 0, 0.09, 0.31, 0.24, 0, 0.105, 0.12, 0.31, 0, 0.055];
const assTwoLip = [0.6, 0.02, 0.0, 0.05, 0.4, 0.09, 0.03, 0.055, 0.2, 0.06, 0.03, 0.05, 0, 0.0, 0.03, 0.045];

model('c7112431', 'alheckz', 'ASS v2', 'body eye mouth tooth fang', { fang: 'tooth' }, (x, y, z) => {
  begin();
  const k = cap(x, y, z, 0.72, 0.09, 0.03, 1.1);
  add(k, 0);
  if (z > 0.6 && k < 0.5) {
    const ax = abs(x), t = z - 1.08;
    // Heavy lids hang over the eyes; a crease runs up the brow on either side of the nose.
    melt(egg(ax - 0.33, y - 0.47, t, 0.22, 0.13, 0.12), 0.08, 0);
    carve(tube(ax, y, t, assTwoEye) + 0.35 * max(0, t), 0.03, 1);
        carve(limb(ax, y, t, 0.07, 0.36, 0.05, 0.17, 0.62, 0.04, 0.03), 0.04, 0);
    // Nose, wrinkled into three folds.
    melt(limb(x, y, t, 0, 0.4, 0.0, 0, 0.18, 0.05, 0.05, 0.09), 0.05, 0);
    melt(egg(ax - 0.09, y - 0.13, t - 0.03, 0.06, 0.09, 0.07), 0.02, 0);
    // The mouth, cut square, under a wavy lip.
    carve(max(rect(x, y + 0.29, 0.56, 0.31, 0.07), 0.78 - z), 0.03, 2);
    melt(tube(ax, y, t, assTwoLip), 0.05, 0);
    add(egg(ax - 0.41, y + 0.11, t, 0.14, 0.15, 0.13), 3);
    add(limb(ax, y, t, 0.135, -0.09, -0.01, 0.135, -0.21, 0.0, 0.11, 0.04), 3);
    add(tube(ax, y, t, [0.45, -0.52, -0.05, 0.11, 0.41, -0.45, -0.02, 0.09, 0.36, -0.36, 0.02, 0.04]), 4);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1d1a19', mouth: '#1f1c1a' } });

// --- alheckz: Chubb ---------------------------------------------------------------------------------------------
// The same tall key with only a few soft dents pressed into it: shut eyes, squeezed cheeks and a double chin.

const chubbEye = [0.5, 0.33, 0.4, 0.4, 0.28, 0.42, 0.18, 0.4, 0.1, 0.34];
const chubbCheek = [0.41, 0.13, 0.31, 0.06, 0.27, -0.02, 0.31, -0.1, 0.41, -0.15];
const chubbChin = [0.48, -0.3, 0.36, -0.42, 0.19, -0.5, 0, -0.52];
const chubbLine = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

model('70591a07', 'alheckz', 'Chubb', 'body crease', {}, (x, y, z) => {
  begin();
  const k = cap(x, y, z, 0.71, 0.09, 0.04, 1.1);
  add(k, 0);
  if (z > 0.8 && k < 0.3) {
    const ax = abs(x);
    sink(disc(x, y + 0.03, 0.18, 0.065), 0.05, 1, 0.02);
    paint(min(chubbLine(ax, y, chubbEye, 0.04), chubbLine(ax, y, chubbCheek, 0.032), chubbLine(ax, y, chubbChin, 0.045)), 1);
    paint(min(line(ax, y, 0, -0.25, 0.14, -0.25, 0.026), line(ax, y, 0, -0.62, 0.05, -0.62, 0.026)), 1);
  }
  return dist();
}, { step: 0.65 });

// --- alheckz: Hyottokey -----------------------------------------------------------------------------------------
// The hyottoko mask as a key: wide eyes, raised brows and a mouth blown out to one side, all in one thick layer of
// color that ends in waves on two more.

const hyottokeyWave = (s, p) => 0.05 * sin(s * 8 + p) + 0.03 * sin(s * 13 + 2 * p);

model('4b0f2c80', 'alheckz', 'Hyottokey', 'body band base eye pupil brow hole', { hole: 'eye' }, (x, y, z) => {
  begin();
  const k = cap(x, y, z, 0.74, 0.1, 0.02, 1.08);
  add(k, 0);
  if (k < 0.06 && z < 0.75) {
    const s = abs(x) > abs(y) ? y + (x > 0 ? 3 : 7) : x;
    paint(z - 0.5 - hyottokeyWave(s, 1), 1);
    paint(z - 0.17 - hyottokeyWave(s, 4), 2);
    if (material() === 0) swell(0.03);
  }
  if (z > 0.7 && k < 0.5) {
    const ax = abs(x), t = z - 1.08;
    // Cheeks, one of them full of air.
    melt(egg(x - 0.46, y + 0.02, t, 0.26, 0.3, 0.13), 0.1, 0);
    melt(egg(x + 0.5, y + 0.08, t, 0.2, 0.24, 0.1), 0.1, 0);
    melt(ring(ax - 0.31, y - 0.33, t, 0.22, 0.05), 0.06, 0);
    add(egg(ax - 0.31, y - 0.33, t, 0.23, 0.24, 0.07), 3);
    add(egg(ax - 0.29, y - 0.3, t - 0.04, 0.105, 0.11, 0.06), 4);
    add(tube(ax, y, t, [0.62, 0.42, 0.04, 0.05, 0.56, 0.59, 0.05, 0.06, 0.34, 0.7, 0.05, 0.05]), 5);
    // Nose.
    melt(limb(x, y, t, 0.03, 0.26, 0.02, 0.03, 0.08, 0.1, 0.05, 0.1), 0.06, 0);
    melt(egg(abs(x - 0.03) - 0.1, y - 0.05, t - 0.06, 0.06, 0.05, 0.06), 0.03, 0);
    carve(egg(abs(x - 0.03) - 0.09, y + 0.01, t - 0.09, 0.045, 0.025, 0.05), 0.02, 0);
    // The mouth, puckered and pushed over to the left, with creases beside it.
    melt(tube(x, y, t, [0.02, -0.26, -0.04, 0.1, -0.14, -0.32, 0.0, 0.12, -0.24, -0.34, 0.03, 0.12]), 0.08, 0);
    const p = (x + 0.24) * 0.95 - (y + 0.34) * 0.3, q = (y + 0.34) * 0.95 + (x + 0.24) * 0.3;
    melt(hypot(disc(p, q, 0.085, 0.15), t - 0.13) - 0.045, 0.03, 0);
    add(egg(p, q, t - 0.13, 0.075, 0.14, 0.04), 6);
    carve(tube(x, y, t, [-0.42, -0.18, 0.05, 0.025, -0.36, -0.3, 0.05, 0.03, -0.42, -0.46, 0.04, 0.025]), 0.04, 0);
  }
  return dist();
}, { step: 0.6 });

// --- alheckz: ASS -----------------------------------------------------------------------------------------------
// The first of these scowls: a bulging face poured over the top of the key, bean-shaped eyes under heavy brows, a
// snub nose, and jagged teeth in a mouth that takes up the whole lower half.

const assOneMouth = [-0.6, 0.08, 0.6, 0.08, 0.56, -0.5, 0.46, -0.68, -0.46, -0.68, -0.56, -0.5];
const assOneTeeth = [[-0.58, 0.0, -0.36, -0.08, -0.43, -0.3], [-0.32, -0.12, -0.12, -0.18, -0.2, -0.4], [-0.05, -0.18, 0.18, -0.16, 0.08, -0.39], [0.27, -0.12, 0.56, 0.0, 0.36, -0.29]];
const assOneTusks = [[-0.5, -0.72, -0.22, -0.72, -0.41, -0.47], [0.2, -0.72, 0.48, -0.72, 0.37, -0.47]];

model('654d5ecb', 'alheckz', 'ASS', 'body face jaw eye mouth tooth', { jaw: 'body' }, (x, y, z) => {
  begin();
  const k = cap(x, y, z, 0.75, 0.1, 0.02, 1.08);
  add(k, 0);
  if (z > 0.6 && k < 0.5) {
    const ax = abs(x), t = z - 1.07, lip = -0.2 + 0.5 * ax * ax;
    paint(0.93 - z, 2);
    paint(max(0.86 - z, lip - y), 1);
    carve(max(poly(x, y, assOneMouth) - 0.02, 0.86 - z), 0.03, 4);
    // Upper lip and face, swollen out over the mouth.
    const u = ax - 0.33;
    melt(smax(smax(rect(x, y - 0.28, 0.7, 0.5, 0.2), lip - y, 0.05), abs(t) - 0.07, 0.08), 0.03, 1);
    melt(tube(ax, y, t, [0, -0.17, 0.03, 0.06, 0.3, -0.12, 0.03, 0.06, 0.62, 0.02, 0.0, 0.06]), 0.04, 1);
    melt(egg(ax - 0.27, y - 0.53, t - 0.05, 0.22, 0.12, 0.1), 0.05, 1);
    carve(limb(x, y, t, 0, 0.4, 0.09, 0, 0.7, 0.07, 0.03), 0.06, 1);
    const eye = smax(disc(u, y - 0.25, 0.25, 0.2), y - 0.35 - 0.3 * u, 0.05);
    carve(max(eye - 0.03, 0.02 - t), 0.03, 1);
    add(smax(eye, abs(t - 0.02) - 0.07, 0.07), 3);
    // Snub nose.
    melt(egg(x, y - 0.03, t - 0.07, 0.15, 0.09, 0.09), 0.05, 1);
    carve(egg(ax - 0.06, y, t - 0.15, 0.035, 0.025, 0.05), 0.01, 1);
    for (const p of assOneTeeth) add(smax(poly(x, y, p) - 0.015, abs(t + 0.02) - 0.08, 0.05), 5);
    for (const p of assOneTusks) add(smax(poly(x, y, p) - 0.015, abs(t + 0.05) - 0.08, 0.05), 5);
  }
  return dist();
}, { step: 0.55 });

// --- BasilKeys: Beartie -----------------------------------------------------------------------------------------
// The little hen in a bear suit: round ears on the back corners, and a cord round the hood that ties in a bow.

/** BasilKeys' soft key: t is how wide the top stays, h its height. */
const beartieBlock = (x, y, z, t, h, edge) => {
  const q = clamp(z / h), w = 1 + (t - 1) * (q - 0.05 * q * (1 - q)), r = 0.12 + 0.24 * q, a = abs(x) - w + r, b = abs(y - 0.03 * q) - w + r;
  return smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93, z - h, edge), -z, 0.04);
};
const beartieBow = [0.05, -0.66, 1.0, 0.04, 0.2, -0.55, 1.07, 0.042, 0.37, -0.55, 1.04, 0.042, 0.45, -0.65, 0.97, 0.042, 0.37, -0.77, 0.89, 0.042, 0.2, -0.77, 0.92, 0.042, 0.05, -0.69, 0.98, 0.04];
const beartieEnds = [0.03, -0.72, 0.96, 0.045, 0.1, -0.85, 0.78, 0.05, 0.19, -0.93, 0.58, 0.05];

model('83fafd26', 'BasilKeys', 'Beartie', 'body ear inner cord face eye beak cheek wing', { ear: 'body', face: 'body', wing: 'body' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.02;
  begin();
  add(beartieBlock(x, y, z, 0.82, 1.0, 0.32), 0);
  if (ax > 0.6) raise(disc(y - 0.02, z - 0.6, 0.18, 0.17), 0.02, 8, 0.03);
  if (z > 0.4) {
    const r = hypot(x, Y);
    melt(egg(ax - 0.6, y - 0.74, z - 1.03, 0.24, 0.2, 0.24), 0.05, 1);
    add(egg(ax - 0.55, y - 0.58, z - 1.12, 0.13, 0.09, 0.13), 2);
    if (r < 0.56) {
      add(max(r - 0.56, abs(z - 0.92) - 0.1), 4);
      add(ball(ax - 0.31, Y - 0.02, z - 1.03, 0.07), 5);
      add(ball(x, Y + 0.05, z - 1.06, 0.12), 6);
      add(egg(ax - 0.38, Y + 0.23, z - 1.02, 0.1, 0.09, 0.05), 7);
    }
    add(ring(x, Y, z - 1.02, 0.59, 0.06), 3);
  }
  // The bow hangs over the front edge.
  if (y < -0.3 && dist() < 0.25) {
    add(tube(ax, y, z, beartieBow), 3);
    add(tube(ax, y, z, beartieEnds), 3);
    add(egg(x, y + 0.69, z - 0.99, 0.09, 0.08, 0.08), 3);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', beak: '#f4a01c' } });

// --- BasilKeys: Boar Steed --------------------------------------------------------------------------------------
// A boar with pricked ears and white tusks, and the little hen riding between its ears.

model('22b704fb', 'BasilKeys', 'Boar Steed', 'body inner snout nostril eye shade tusk hen comb beak', { snout: 'body', shade: 'nostril', inner: 'nostril' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const k = smax(beartieBlock(x, y, z, 0.8, 1.02, 0.45), n - 0.58, 0.3);
  add(k, 0);
  if (z > 0.3) {
    pointEar(ax, y, z, 0.62, 0.5, 0.98, 0.26, 0.62, 0.42, 0, 1);
    if (n > 0) {
      add(smax(disc(x, v + 0.12, 0.31, 0.27), abs(k - 0.05) - 0.08, 0.05), 2);
      carve(egg(ax - 0.12, v + 0.07, k - 0.14, 0.06, 0.09, 0.05), 0.02, 3);
      melt(egg(x, v + 0.4, k - 0.02, 0.13, 0.08, 0.08), 0.04, 2);
      if (k < 0.05) paint(disc(ax - 0.47, v - 0.24, 0.12, 0.1), 5);
      add(ball(ax - 0.5, v - 0.11, k - 0.02, 0.08), 4);
      add(tube(ax, v, k, [0.26, -0.42, 0.05, 0.08, 0.42, -0.45, 0.09, 0.1, 0.55, -0.34, 0.1, 0.085, 0.6, -0.17, 0.09, 0.03]), 6);
    }
    // The rider.
    const Y = y - 0.42, h = z - 1.2;
    add(egg(x, Y, h, 0.33, 0.33, 0.28), 7);
    add(egg(x, Y + 0.1, h - 0.28, 0.06, 0.13, 0.08), 8);
    add(ball(x, Y + 0.3, h - 0.09, 0.065), 9);
    add(ball(ax - 0.15, Y + 0.26, h - 0.12, 0.045), 4);
    add(egg(ax - 0.17, Y + 0.33, h + 0.21, 0.08, 0.09, 0.05), 9);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', tusk: '#f4f1ee' } });

// --- BasilKeys: Pumpkin -----------------------------------------------------------------------------------------
// The little hen inside a pumpkin: a vine round her face, tied with two leaves, and her comb behind it.

const pumpkinLeaf = [0.05, 0.04, 0.2, 0.14, 0.38, 0.11, 0.53, -0.05, 0.6, -0.27, 0.4, -0.29, 0.2, -0.2, 0.08, -0.07];

model('9f3c6a15', 'BasilKeys', 'Pumpkin', 'body vine face eye beak comb leaf wing', { leaf: 'vine', wing: 'face' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04;
  begin();
  add(beartieBlock(x, y, z, 0.7, 1.02, 0.34), 0);
  if (ax > 0.5) raise(disc(y - 0.02, z - 0.58, 0.17, 0.18), 0.02, 7, 0.03);
  if (z > 0.4) {
    const r = hypot(x, Y);
    if (r < 0.6) {
      add(max(r - 0.58, abs(z - 0.95) - 0.1), 2);
      add(ball(ax - 0.31, Y - 0.01, z - 1.05, 0.07), 3);
      add(egg(x, Y + 0.05, z - 1.08, 0.12, 0.1, 0.1), 4);
    }
    melt(limb(x, y, z, 0, 0.7, 1.04, 0, 0.76, 1.19, 0.16, 0.08), 0.04, 5);
    add(ring(x, Y, z - 1.04, 0.61, 0.07), 1);
  }
  if (y < -0.3 && dist() < 0.25) {
    const w = (y < -0.68 ? -0.68 - (1.0 - z) * 0.75 : y) + 0.62, d = poly(ax, w, pumpkinLeaf);
    raise(d, 0.08, 6, 0.04);
    if (material() === 6 && dist() < 0.04) swell(-0.03 * (1 - smooth(0, 0.035, line(ax, w, 0.1, 0, 0.54, -0.22, 0))));
    add(egg(x, y + 0.66, z - 1.0, 0.1, 0.1, 0.09), 6);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', beak: '#f4c01c', comb: '#e02c24' } });

// --- BasilKeys: Whale Gertie ------------------------------------------------------------------------------------
// The little hen as a whale: a round back that ends in two flukes, a pale belly, and her comb for a fin.

const whaleGertieFluke = [0, -0.14, 0.42, -0.16, 0.66, 0.08, 0.74, 0.42, 0.68, 0.5, 0.46, 0.42, 0.2, 0.22, 0, 0.1];

model('e6220f8', 'BasilKeys', 'Whale Gertie', 'body belly comb beak eye wing', { wing: 'comb' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(beartieBlock(x, y, z, 0.76, 1.16, 0.5), hypot(x * 0.71, y * 0.71, z * 0.82) - 1.0, 0.3), 0);
  if (y < -0.4) paint(disc(x, z - 0.02, 0.62, 0.56), 1);
  if (z > 0.5) {
    if (y > 0.2) {
      const w = (z - 1.0) * 0.86 + (y - 0.7) * 0.5, d = (y - 0.7) * 0.86 - (z - 1.0) * 0.5;
      melt(smax(poly(ax, w, whaleGertieFluke) - 0.03, abs(d) - 0.13, 0.14), 0.12, 0);
    }
    melt(tube(x, y, z, [0, 0.1, 1.19, 0.13, 0, -0.13, 1.21, 0.16, 0, -0.38, 1.11, 0.14]), 0.02, 2);
    if (material() === 2 && dist() < 0.05) swell(-0.03 * (1 - smooth(0, 0.04, abs(abs(y + 0.14) - 0.12))));
    add(limb(x, y, z, 0, -0.74, 0.83, 0, -0.95, 0.8, 0.12, 0.03), 3);
    add(ball(ax - 0.31, y + 0.75, z - 0.83, 0.07), 4);
  }
  if (ax > 0.6) raise(disc(y - 0.02, z - 0.66, 0.24, 0.22), 0.03, 5, 0.04);
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Kit Ann Caps: Appa -----------------------------------------------------------------------------------------
// The sky bison's head modelled by hand on a white key: horns, drooping ears, a ragged fringe over the eyes and a broad
// tan muzzle with a flat black nose.

const appaFringe = [-0.8, 0.7, -0.4, 0.66, 0, 0.64, 0.4, 0.66, 0.8, 0.7, 0.8, 0.24, 0.72, 0.04, 0.62, 0.22, 0.54, 0.24, 0.44, 0.06, 0.36, 0.24, 0.28, 0.26, 0.2, 0.12, 0.1, 0.27, 0, 0.26, -0.1, 0.05, -0.22, 0.24, -0.32, 0.23, -0.42, 0.02, -0.52, 0.22, -0.6, 0.2, -0.7, 0.0, -0.8, 0.2];
const appaMuzzle = [-0.66, 0.1, -0.3, 0.12, 0.3, 0.12, 0.66, 0.1, 0.76, -0.12, 0.7, -0.36, 0.44, -0.34, 0.2, -0.44, -0.1, -0.4, -0.36, -0.48, -0.66, -0.4, -0.76, -0.14];

model('a9d829ed', 'Kit Ann Caps', 'Appa', 'body hair arrow horn muzzle nose eye', { hair: 'body', nose: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.76, 0.14, 0, 0.8), 0);
  melt(egg(x, y - 0.02, z - 0.66, 0.9, 0.86, 0.66), 0.14, 0);
  if (dist() < 0.05) swell(0.012 * (noise(x * 5, y * 5, z * 5, 11) - 0.5));
  if (n > 0) {
    raise(rect(x, v - 0.16, 0.6, 0.13, 0.06), 0.015, 6);
    raise(poly(x, v, appaMuzzle), 0.085, 4, 0.06);
    raise(rect(x, v + 0.04, 0.27, 0.13, 0.03), 0.07, 5);
  }
  if (z > 0.6) {
    if (n > -0.2) {
      raise(poly(x, v, appaFringe), 0.12, 1, 0.06);
      if (material() === 1 && dist() < 0.04) swell(0.014 * sin(x * 20 + 3 * sin(v * 6)) * smooth(0.6, 0.4, v));
    }
    raise(max(rect(x, y - 0.42, 0.56 - 0.12 * y, 0.52, 0.08), 0.57 - v), 0.09, 2, 0.04);
  }
  add(tube(ax, y, z, [0.72, 0.04, 1.04, 0.18, 0.9, 0.04, 1.24, 0.16, 0.97, 0.08, 1.5, 0.11, 0.86, 0.16, 1.82, 0.03]), 3);
  // Ears.
  if (ax > 0.5) add(smax(tube(ax, y, z, [0.8, -0.16, 0.94, 0.14, 1.0, -0.32, 0.72, 0.18, 1.1, -0.46, 0.38, 0.05]), abs((ax - 0.95) * 0.86 + (y + 0.3) * 0.5) - 0.1, 0.08), 1);
  return dist();
}, { step: 0.55 });

// --- Kit Ann Caps: Fluffington ----------------------------------------------------------------------------------
// A small bear tucked up in bed: a fat pillow behind its head and a puffy blanket, turned down at the top, for the rest.

const fluffingtonHead = [-0.74, -0.2, 0.74, -0.2, 0.7, 0.3, 0.6, 0.84, -0.6, 0.84, -0.7, 0.3];
const fluffingtonBrow = [0.18, 0.5, 0.26, 0.59, 0.38, 0.59, 0.52, 0.49];
const fluffingtonSmile = [0.0, 0.13, 0.08, 0.14, 0.15, 0.2, 0.17, 0.29];

model('5e5ccc93', 'Kit Ann Caps', 'Fluffington', 'body bear inner blanket ink blush', { blush: 'ink' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(box(x, y - 0.16, z - 0.42, 0.97, 0.86, 0.5, 0.34), -z, 0.04), 0);
  if (z > 0.4) {
    add(smax(poly(x, y, fluffingtonHead) - 0.03, z - 1.04, 0.12), 1);
    melt(egg(ax - 0.6, y - 0.86, z - 0.96, 0.22, 0.22, 0.14), 0.05, 1);
    if (z > 0.9) {
      paint(disc(ax - 0.61, y - 0.86, 0.12, 0.13), 2);
      if (y > 0) {
        paint(chubbLine(ax, y, fluffingtonBrow, 0.034), 4);
        paint(chubbLine(ax, y, fluffingtonSmile, 0.034), 4);
        paint(min(line(ax, y, 0.32, 0.28, 0.36, 0.4, 0.034), line(ax, y, 0.5, 0.24, 0.55, 0.35, 0.034)), 5);
      }
    }
    add(egg(x, y - 0.4, z - 1.04, 0.115, 0.08, 0.06), 4);
  }
  // Blanket, with its turned-down hem standing out all round.
  add(smax(box(x, y + 0.52, z - 0.46, 0.97, 0.52, 0.52, 0.26), -z, 0.04), 3);
  add(smax(box(x, y + 0.24, z - 0.54, 1.05, 0.31, 0.56, 0.2), -z, 0.04), 3);
  return dist();
}, { step: 0.7, defaults: { ink: '#22201f' } });

// --- Kit Ann Caps: Kyos -----------------------------------------------------------------------------------------
// A cat-eared prince: hair in a bun, a fringe with dipped tips, long locks at the sides and eyes of two colors.

const kyosFringe = [[-0.02, -0.15, 0.2], [-0.42, 0.07, 0.19], [0.36, 0.14, 0.17], [0.66, 0.2, 0.15]];
const kyosLock = [0.6, 0.3, 0.9, 0.3, 0.95, -0.2, 0.98, -0.6, 1.08, -0.98, 0.9, -0.98, 0.62, -0.96, 0.68, -0.5, 0.7, -0.1];

model('f7578dd0', 'Kit Ann Caps', 'Kyos', 'body tip inner skin white iris right lash mouth collar ruff', { right: 'iris', collar: 'lash', ruff: 'white' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.2, 0.3, 0.25), 0);
  melt(egg(x, v - 0.3, n - 0.05, 0.88, 0.76, 0.6), 0.1, 0);
  // Bun and ears.
  add(egg(x, y - 0.5, z - 1.62, 0.36, 0.34, 0.33), 0);
  if (material() === 0 && z > 1.35 && dist() < 0.05) swell(0.02 * sin(atan2(y - 0.5, x) * 10));
  pointEar(ax, y, z, 0.76, 0.2, 1.27, 0.29, 0.54, 0.26, 0, 2);
  if (z > 1.45 && ax > 0.6 && material() === 0) paint(1.6 - z, 1);
  if (n > -0.1) {
    paint(rect(x, v + 0.93, 0.2, 0.12, 0.04), 9);
    add(egg(x, v + 0.22, n - 0.3, 0.66, 0.62, 0.38), 3);
    // Eyes.
    if (n > 0.3) {
      const u = ax - 0.36, b = dist();
      if (b < 0.1) {
        paint(disc(u, v + 0.08, 0.215, 0.19), 7);
        paint(disc(u, v + 0.12, 0.185, 0.16), 4);
        paint(disc(u + 0.02, v + 0.11, 0.11, 0.16), x < 0 ? 5 : 6);
        paint(disc(u - 0.04 * sign(x), v + 0.05, 0.04, 0.04), 4);
        paint(smax(max(abs(x) * 1.1 - 0.15 + (-0.48 - v) * 0.7, v + 0.48), -0.7 - v, 0.03), 8);
      }
      melt(egg(x, v + 0.3, n - 0.68, 0.05, 0.05, 0.05), 0.05, 3);
    }
    // Fringe: fat locks from the crown, each dipped at the end.
    for (const [a, b, r] of kyosFringe) {
      const d = tube(x, v, n, [a * 0.4, 0.95, 0.36, 0.2, a * 0.9, 0.5, 0.5, r + 0.03, a, b, 0.68, 0.03]);
      melt(d, 0.03, v < b + 0.34 ? 1 : 0);
    }
    add(tube(ax, v, n, [0.5, 0.75, 0.4, 0.16, 0.76, 0.3, 0.42, 0.14, 0.72, -0.12, 0.46, 0.04]), v < 0.05 ? 1 : 0);
  }
  // Long locks down both sides, flaring at the ends.
  add(smax(poly(ax, v, kyosLock) - 0.02, abs(n - 0.24 + 0.12 * v) - 0.2 + 0.018 * cos((ax - 0.84) * 24), 0.12), v < -0.5 ? 1 : 0);
  if (ax > 0.7) add(egg(ax - 0.98, v + 0.45, n + 0.05, 0.14, 0.5, 0.2) + 0.03 * sin(v * 22), 10);
  return dist() > 0.05 ? dist() : smax(dist(), -z, 0.02);
}, { step: 0.6, defaults: { white: '#f4f0ec', lash: '#2a1f22', mouth: '#e08a98' } });

// --- Jelly Key: Chess series: Crusader's Gambit -----------------------------------------------------------------
// Chess pieces as squat little warriors, all helmet and fists. The pawn has a steel visor with long slots over a blue and
// a red scarf, the rook a copper one under a broken battlement, and the king a crown pulled down to his glowing eyes.

const gambitDome = (x, y, z, h) => egg(0.6 * square(x, y - 0.06) + 0.4 * hypot(x, y - 0.06), 0, z - 0.66, 0.96, 0.96, h);
/** Cut stone: how far a point on a wall is from the nearest joint. */
const gambitJoint = (x, y, z) => {
  const top = z > 1.2 || (z > 0.95 && max(abs(x), abs(y)) < 0.6), a = top ? x : abs(x) > abs(y) ? y : x, b = top ? y + 7 : z;
  const j = floor(b / 0.29), p = a / 0.36 + 0.5 * (j & 1) + 0.3 * sin(j * 2.3), i = floor(p), f = p - i, g = b / 0.29 - j;
  return min(f, 1 - f) * 0.36 < min(g, 1 - g) * 0.29 ? min(f, 1 - f) * 0.36 : min(g, 1 - g) * 0.29;
};
/** Slots cut through a visor: x, middle, half width, half length. */
const gambitSlots = (x, v, list) => { for (const [a, c, w, l] of list) if (abs(x - a) < w + 0.1) sink(line(x, v, a, c - l + w, a, c + l - w, w), 0.13, 2, 0.04); };
const GAMBIT_PAWN = [[-0.76, 0.1, 0.05, 0.16], [-0.56, 0.15, 0.07, 0.23], [-0.3, 0.18, 0.085, 0.29], [0, 0.19, 0.09, 0.33], [0.3, 0.18, 0.085, 0.29], [0.56, 0.15, 0.07, 0.23], [0.76, 0.1, 0.05, 0.16]];
const GAMBIT_ROOK = [[-0.76, 0.12, 0.04, 0.14], [-0.53, 0.17, 0.065, 0.2], [-0.23, 0.2, 0.085, 0.27], [0.11, 0.2, 0.085, 0.27], [0.42, 0.17, 0.07, 0.2], [0.68, 0.13, 0.05, 0.14]];

/** Turns a point to look along the way p out of the key, tipped up by t: a5U runs right, a5W up, a5H out. */
let a5U = 0, a5W = 0, a5H = 0;
const a5Turn = (x, y, z, p, t) => { const s = sin(p), c = cos(p), o = x * s - y * c; a5U = x * c + y * s; a5W = z * cos(t) - o * sin(t); a5H = o * cos(t) + z * sin(t); };
/** A skull k wide where a5Turn put it: bone m, eyes e, slanted and angry. */
const a5Skull = (k, m, e) => {
  const u = a5U / k, w = a5W / k, h = a5H / k, au = abs(u), far = hypot(u, w, h) - 0.9;
  if (far > 0.6) { add(far * k, m); return; }
  add(smin(egg(u, w - 0.14, h, 0.56, 0.52, 0.5), box(u, w + 0.4, h - 0.1, 0.3, 0.24, 0.34, 0.12), 0.14) * k, m);
  if (material() !== m || dist() > 0.05 || h < 0.1) return;
  const i = (au - 0.24) * 0.88 - (w - 0.02) * 0.47, j = (w - 0.02) * 0.88 + (au - 0.24) * 0.47;
  paint(disc(i, j, 0.21, 0.13), e);
  paint(max(au * 1.4 + w + 0.12, -0.32 - w), 12);
  if (w < -0.36) paint(max(abs(w + 0.44 - 0.5 * u * u) - 0.035, au - 0.26), 12);
};

// The evil pawn's visor comes to a ridge between two rows of three slots, and a small skull holds the scarf.
const a5GambitEvil = [[-0.74, 0.1, 0.055, 0.17], [-0.5, 0.16, 0.075, 0.25], [-0.23, 0.18, 0.08, 0.27], [0.23, 0.18, 0.08, 0.27], [0.5, 0.16, 0.075, 0.25], [0.74, 0.1, 0.055, 0.17]];
const a5PawnEvil = (x, y, z) => gambitPawn(x, y, z, true);
const gambitPawn = (x, y, z, evil = false) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.3, 0.94, 0.94, 0.3, 0.16), 7);
  add(gambitDome(x, y, z, 0.76), 0);
  // A crest runs over the crown of the helmet to a blunt peak.
  if (z > 1) melt(tube(x, y, z, [0, -0.2, 1.36, 0.03, 0, 0.3, 1.5, 0.08, 0, 0.76, 1.16, 0.07]), 0.2, 0);
  if (n > -0.35) {
    const lo = -0.34 + 0.32 * ax * ax, hi = 0.66 - 0.3 * ax;
    raise(max(hi - v, v - hi - 0.13), 0.045, 1, 0.04);
    if (evil) { const e = 0.24 * max(0, 1 - ax / 0.62); raise(max(lo - 0.3 * e - v, v - hi - 0.8 * e), 0.09 + 0.6 * e, 1, 0.05); if (dist() < 0.05 && material() === 1 && v > hi - 0.02 - 0.55 * ax) paint(-1, 9); }
    else raise(max(lo - v, v - hi), 0.09, 1, 0.05);
    if (dist() < 0.1) {
      raise(abs(v - hi + 0.045) - 0.035, 0.035, 1, 0.03);
      raise(abs(v - lo - 0.17) - 0.012, 0.02, 1, 0.03);
      gambitSlots(x, v, evil ? a5GambitEvil : GAMBIT_PAWN);
    }
    add(egg(ax - 0.93, v + 0.16, n - 0.18, 0.08, 0.13, 0.13), 1);
    // Scarves: a blue one tucked under the visor, a knitted red one slung below it.
    add(tube(ax, v, n, [0, -0.46, 0.7, 0.14, 0.42, -0.38, 0.65, 0.14, 0.84, -0.22, 0.34, 0.12]) + 0.012 * sin(x * 22 + v * 20), 3);
    const s = tube(ax, v, n, [0, -0.68, 0.72, 0.155, 0.44, -0.59, 0.67, 0.155, 0.88, -0.38, 0.32, 0.14]);
    add(s < 0.05 ? s + 0.018 * sin(x * 30 + 14 * v) * sin(x * 30 - 14 * v) : s, 4);
    if (evil) { a5Turn(x, y + 1.0, z - 0.6, 0, 0.45); a5Skull(0.32, 8, 12); }
    else add(tube(x, v, n, [-0.26, -0.42, 0.83, 0.035, -0.08, -0.5, 0.86, 0.045, 0.12, -0.46, 0.85, 0.035]), 1);
  }
  // Leather fists on the front corners, and a belt end between them.
  const f = egg(ax - 0.7, y + 0.8, z - 0.25, 0.27, 0.26, 0.25);
  add(f < 0.05 ? f + 0.03 * smooth(0.6, 1, cos((ax - 0.7) * 38)) * smooth(-0.72, -0.9, y) : f, 5);
  add(limb(x, y, z, 0.0, -0.93, 0.42, 0.08, -0.99, 0.1, 0.08, 0.09), 7);
  return smax(dist(), -z, 0.02);
};

// The evil rook has a taller ruin on top and a teal skull hung at one corner instead of the cloth and the brooch.
const a5RookEvil = (x, y, z) => gambitRook(x, y, z, true);
const gambitRook = (x, y, z, evil = false) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.3, 0.94, 0.94, 0.3, 0.16), 0);
  add(smin(gambitDome(x, y, z, 0.62), box(x, y - 0.32, z - 0.85, 0.86, 0.56, 0.46, 0.14), 0.1), 0);
  // What is left of the battlement stands along the back.
  if (evil) add(min(smax(box(x + 0.2, y - 0.46, z - 1.24, 0.62, 0.36, 0.44, 0.16), 0.2 - hypot(x + 0.34, (y - 0.3) * 0.5, z - 1.68), 0.06), box(x - 0.68, y - 0.42, z - 0.98, 0.26, 0.34, 0.28, 0.12)), 0);
  else add(min(box(x + 0.58, y - 0.52, z - 1.3, 0.21, 0.24, 0.27, 0.08), box(x - 0.02, y - 0.48, z - 1.36, 0.26, 0.28, 0.31, 0.08), box(x - 0.62, y - 0.46, z - 1.18, 0.23, 0.26, 0.24, 0.08)), 0);
  add(egg(ax - 0.72, y + 0.76, z - 0.27, 0.28, 0.27, 0.27), 0);
  if (material() === 0 && dist() < 0.05) { const j = gambitJoint(x, y, z); swell(0.035 * smooth(0, 0.05, j) - 0.025); if (evil && j < 0.022) paint(-1, 12); }
  // A red shield in a gold frame on the right.
  if (x > 0.7) {
    const d = poly(y - 0.46, z - 1.14, [-0.17, 0.2, 0.17, 0.2, 0.17, -0.04, 0, -0.22, -0.17, -0.04]);
    add(smax(d - 0.04, abs(x - 0.86) - 0.09, 0.03), evil ? 9 : 1);
    add(smax(d + 0.03, abs(x - 0.89) - 0.1, 0.03), 4);
  }
  if (n > -0.35) {
    const lo = -0.4 + 0.3 * ax * ax, hi = 0.54 - 0.16 * ax;
    raise(max(lo - v, v - hi), 0.1, 1, 0.05);
    if (dist() < 0.12) {
      raise(abs(v - hi + 0.05) - 0.045, 0.04, 1, 0.03);
      gambitSlots(x, v, GAMBIT_ROOK);
      // The jaw: a second, thicker plate, broken into three.
      if (evil) { raise(max(lo - 0.12 - v, v - lo - 0.17), 0.13, 0, 0.07); if (material() === 0 && dist() < 0.05 && v < lo + 0.2) swell(0.04 * smooth(0, 0.06, gambitJoint(x, y, z)) - 0.03); }
      else raise(max(lo - 0.05 - v, v - lo - 0.24 + 0.16 * ax), 0.06, 1, 0.03);
      if (!evil) raise(max(lo - 0.08 - v, v - lo - 0.17, ax - 0.34), 0.05, 1, 0.03);
    }
    add(egg(ax - 0.92, v + 0.14, n - 0.16, 0.09, 0.13, 0.13), 1);
  }
  if (evil && y < -0.3) {
    a5Turn(x - 0.54, y + 0.92, z - 0.54, 0.5, 0.3); a5Skull(0.44, 8, 12);
    const bar = box(every(x + 0.3, 3, 0.36), y + 0.94, z - 0.24, 0.12, 0.1, 0.2, 0.05);
    add(bar, 5); if (material() === 5 && dist() < 0.05) paint(box(every(x + 0.3, 3, 0.36), y + 1.04, z - 0.24, 0.07, 0.05, 0.12, 0), x < -0.45 ? 9 : 11);
  } else if (y < -0.5) {
    // Blue cloth with a brooch, and copper bars strapped over the stone fists.
    add(smax(poly(x, z, [-0.5, 0.66, 0.5, 0.66, 0.3, 0.3, 0.12, 0.06, -0.12, 0.06, -0.3, 0.3]), abs(y + 0.88) - 0.09, 0.06) + 0.015 * sin(x * 16 + z * 9), 3);
    add(smax(poly(x, z, [-0.21, 0.5, 0, 0.55, 0.21, 0.5, 0.14, 0.27, 0, 0.17, -0.14, 0.27]) - 0.02, abs(y + 0.95) - 0.09, 0.05), 1);
    add(egg(x, y + 1.02, z - 0.38, 0.11, 0.06, 0.08), 6);
    const bar = box(ax - 0.6, y + 0.98, z - 0.28, 0.17, 0.08, 0.23, 0.04);
    add(bar < 0.05 ? bar + 0.035 * smooth(0.5, 1, cos((z - 0.28) * 42)) * (abs(ax - 0.6) < 0.12 ? 1 : 0) : bar, 5);
  }
  return smax(dist(), -z, 0.02);
};

const gambitKing = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.32, 0.92, 0.92, 0.32, 0.18), 0);
  add(gambitDome(x, y, z, 0.7), 3);
  paint(v + 0.3, 0);
  // Red velvet puffs out behind the crown; its band is tipped down over the brow.
  if (v > 0.3) {
    paint(0.5 - v, 4);
    if (material() === 4 && dist() < 0.05) swell(0.03 + 0.012 * sin(x * 26 + 5 * sin(v * 9)));
    raise(abs(v - 0.46) - 0.1, 0.12, 1, 0.05);
    const w = 0.6 * abs(v - 0.8);
    raise(max(min(ax - 0.21 + 0.3 * w, abs(ax - 0.62) - 0.13 + 0.2 * w), 0.5 - v, v - 1.0), 0.14, 1, 0.05);
    if (material() === 1 && dist() < 0.05 && v < 0.58) swell(0.018 * cos(atan2(x, n + 0.6) * 34) * smooth(0.09, 0.03, abs(v - 0.46)));
    if (n > -0.2) {
      const b = dist();
      add(egg(x, v - 0.48, b - 0.02, 0.13, 0.13, 0.09), 6);
      add(egg(x, v - 0.86, b - 0.02, 0.1, 0.1, 0.08), 6);
      add(ball(ax - 0.62, v - 0.74, b - 0.01, 0.07), 1);
    }
  }
  if (n > 0) {
    const b = dist();
    // Mask: slanted eyes between a hard brow and round cheeks, painted with red scrolls.
    if (v < 0.4) {
      melt(egg(x, v - 0.1, b, 0.15, 0.2, 0.15), 0.05, 3);
      melt(egg(ax - 0.52, v - 0.03, b, 0.28, 0.1, 0.12), 0.05, 3);
      carve(limb(ax, v, b, 0.18, 0.14, 0.07, 0.6, 0.28, 0.07, 0.11, 0.06), 0.03, 2);
      add(limb(ax, v, b, 0.2, 0.15, 0.0, 0.58, 0.27, 0.0, 0.1, 0.055), 2);
      raise(min(line(x, v, 0, 0.12, 0, 0.36, 0.038), line(ax, v, 0, 0.16, 0.1, 0.06, 0.034)), 0.035, 4, 0.02);
      raise(min(line(ax, v, 0.68, 0.18, 0.8, 0.1, 0.03), line(ax, v, 0.74, 0.26, 0.86, 0.2, 0.03)), 0.04, 4, 0.02);
    }
    // Two great wings of moustache.
    const h = tube(ax, v, n, [0.08, -0.36, 0.76, 0.14, 0.38, -0.28, 0.72, 0.22, 0.72, -0.1, 0.5, 0.22, 0.95, 0.16, 0.2, 0.13]);
    add(h < 0.08 ? h + 0.045 * sin(21 * (v - 0.5 * ax) + 1.8 * sin(ax * 9)) + 0.07 * smooth(0.07, 0, ax) : h, 7);
  }
  if (y < -0.4) {
    add(egg(x, y + 0.95, z - 0.36, 0.11, 0.07, 0.12), 6);
    add(min(tube(ax, y, z, [0.1, -0.92, 0.5, 0.03, 0.3, -0.92, 0.6, 0.03]), limb(x, y, z, 0, -0.93, 0.28, 0, -0.93, 0.1, 0.03)), 1);
    // Fur cuffs, and steel gauntlets with knuckles like cannonballs.
    const c = egg(ax - 0.68, y + 0.72, z - 0.18, 0.3, 0.32, 0.22);
    add(c < 0.05 ? c + 0.025 * sin(x * 24) * sin(z * 24 + y * 9) : c, 7);
    add(egg(ax - 0.64, y + 0.76, z - 0.38, 0.27, 0.27, 0.22), 5);
    for (const [a, h, r] of [[0.44, 0.36, 0.115], [0.64, 0.28, 0.13], [0.84, 0.36, 0.115], [0.62, 0.53, 0.13]]) add(ball(ax - a, y + 0.97 - 0.3 * (h - 0.27), z - h, r), 5);
  }
  return smax(dist(), -z, 0.02);
};

// The bishops: a domed mitre with bands sewn across it, a jewel on the brow, and a strap under the chin. The good one looks
// through a slit over two cheek plates with air holes, buttoned with blue stones; the evil one has green eyes, and skulls for buttons.
const a5Bishop = (evil) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.28, 0.93, 0.93, 0.28, 0.16), evil ? 11 : 4);
  add(gambitDome(x, y, z, 0.82), 0);
  if (dist() > 0.75) return dist() - 0.45;
  if (dist() < 0.5) {
    // Bands: one from front to back in cloth between two seams, one across the front.
    const g = dist();
    if (z > 0.7 && v > 0.4) {
      if (n > -0.45) add(smax(abs(v - 0.92 + 0.12 * ax * ax) - 0.05, g - 0.05, 0.03), evil ? 9 : 1);
      add(smax(ax - 0.19, g - 0.07, 0.03), 9);
      add(smax(ax - 0.13, g - 0.1, 0.03), 4);
    }
    if (n > -0.4) {
      if (v < 0.42) paint(v < -0.5 ? 9 : -1, evil ? 0 : 10);
      if (evil) {
        // Eyes like slits, a copper line under each.
        const e = limb(ax, v, 0, 0.16, 0.16, 0, 0.66, 0.24, 0, 0.12, 0.06);
        if (n > 0) { sink(e, 0.05, 2, 0.02); raise(limb(ax, v, 0, 0.12, -0.06, 0, 0.3, 0.06, 0, 0.045), 0.05, 1); raise(limb(ax, v, 0, 0.3, 0.06, 0, 0.72, 0.1, 0, 0.045), 0.05, 1); }
        raise(max(abs(v + 0.36 - 0.36 * ax * ax) - 0.11, ax - 0.62), 0.12, 1, 0.05);
      } else {
        // Cheek plates with a rolled upper edge and three holes each.
        const p = max(poly(ax, v, [0.06, 0.08, 0.28, 0.14, 0.4, 0.2, 0.82, 0.24, 0.84, -0.06, 0.5, -0.32, 0.06, -0.4]), -n - 0.2);
        raise(p, 0.1, 0, 0.05);
        if (n > 0) raise(min(limb(ax, v, 0, 0.1, 0.06, 0, 0.3, 0.12, 0, 0.04), limb(ax, v, 0, 0.3, 0.12, 0, 0.44, 0.2, 0, 0.04), limb(ax, v, 0, 0.44, 0.2, 0, 0.8, 0.22, 0, 0.04)), 0.14, 0, 0.03);
        if (n > 0.1) { const h = min(disc(ax - 0.27, v + 0.05, 0.05), disc(ax - 0.47, v + 0.01, 0.05), disc(ax - 0.36, v + 0.2, 0.05)); if (h < 0.05) sink(h, 0.06, 12, 0.02); }
        raise(abs(v + 0.47 - 0.42 * ax * ax) - 0.085, 0.13, 1, 0.05);
      }
      // The brow band dips to the jewel in the middle.
      add(smax(abs(v - 0.4 - 0.12 * ax) - 0.075, g - 0.15, 0.05), 1);
      if (n > 0) {
        const r = hypot(x, v - 0.42);
        add(smax(r - (evil ? 0.26 : 0.23), g - 0.21, 0.05), 1);
        if (evil) { if (dist() < 0.05 && material() === 1 && r < 0.2 && min(abs(x - v + 0.42), abs(x + v - 0.42)) > 0.06) { paint(-1, 6); swell(-0.03); } }
        else if (r < 0.3) add(egg(x, v - 0.42, g - 0.2, 0.17, 0.17, 0.1), 6);
      }
    }
  }
  if (z < 1.1) {
    // A plait of silver and a fat scarf below the chin, the ends of the scarf thrown back over the shoulders.
    if (n > -0.3) {
      const t = tube(ax, v, n, [0, -0.62, 0.74, 0.12, 0.44, -0.54, 0.68, 0.12, 0.84, -0.3, 0.34, 0.1]);
      add(t < 0.05 ? t + 0.025 * sin(ax * 26 + v * 12) : t, 7);
      const s = tube(ax, v, n, [0, -0.86, 0.62, 0.16, 0.46, -0.76, 0.56, 0.16, 0.9, -0.5, 0.24, 0.14]);
      add(s < 0.05 ? s + 0.022 * sin(ax * 30 + v * 14) : s, evil ? 11 : 4);
      if (evil && material() === 11 && dist() < 0.05) paint(abs(every(x, 6, 0.26)) + abs(v + 0.8 - 0.36 * ax * ax) - 0.085, x > 0.1 && x < 0.3 ? 6 : 1);
    }
    const c = tube(ax, y, z, [0.9, -0.56, 0.62, 0.13, 0.98, -0.2, 0.62, 0.13, 0.94, 0.02, 0.92, 0.1]);
    add(c < 0.05 ? c + 0.02 * sin(y * 24 + z * 10) : c, 3);
    const d = tube(ax, y, z, [0.88, 0.1, 1.08, 0.08, 1.0, 0.26, 0.8, 0.13, 1.0, 0.36, 0.36, 0.17, 0.96, 0.42, 0.14, 0.14]);
    add(d < 0.05 ? d + 0.025 * sin(z * 22 + y * 10) : d, 4);
  }
  // Buttons, and fists at the front corners.
  if (y < 0) {
    a5Turn(ax - 0.88, y + 0.62, z - 0.62, 0.6, 0.45);
    if (evil) a5Skull(0.42, 8, 6);
    else { add(smax(hypot(a5U, a5W) - 0.21, abs(a5H) - 0.13, 0.06), 1); add(egg(a5U, a5W, a5H - 0.1, 0.14, 0.14, 0.1), 6); }
    const f = egg(ax - 0.68, y + 0.8, z - 0.24, 0.29, 0.27, 0.24);
    add(f < 0.05 ? f + 0.03 * smooth(0.5, 1, cos((ax - 0.68) * 36)) * smooth(-0.7, -0.9, y) : f, 5);
    if (evil) add(tube(ax, y, z, [0.94, -0.76, 0.44, 0.05, 1.02, -0.8, 0.22, 0.07, 0.96, -0.86, 0.04, 0.05]), 1);
  }
  return smax(dist(), -z, 0.02);
};

/** An eye socket drawn on the face: middle a, b on both sides, turned by t. Gives the distance. */
const a5Almond = (ax, v, a, b, t, l, w) => { const c = cos(t), s = sin(t), i = (ax - a) * c + (v - b) * s, j = (v - b) * c - (ax - a) * s; return (hypot(i, abs(j) + (l * l - w * w) / (2 * w)) - (l * l + w * w) / (2 * w)); };

// The queens: a gilt mask under a crown, plaited cuffs and a pair of gauntlets. The good one wears a crown of loops lined with red
// velvet, a blue stone in the middle, and lace along the mask; the evil one a spiked crown and waves of teal round green eyes.
const a5Queen = (evil) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.3, 0.92, 0.92, 0.3, 0.18), evil ? 11 : 3);
  add(gambitDome(x, y, z, 0.68), 1);
  if (dist() > 0.75) return dist() - 0.45;
  if (dist() < 0.25 && v > 0.45) {
    // Velvet puffed up inside the crown.
    paint(0.55 - v, 4);
    if (material() === 4 && dist() < 0.08) swell(evil ? 0.05 + 0.03 * abs(sin(x * 15 + v * 15)) * abs(sin(x * 15 - v * 15)) : 0.05 + 0.02 * sin(x * 16 + 5 * sin(v * 9)));
  }
  if (n > -0.35 && dist() < 0.3) {
    // Below the mask: mail, or the folds of a teal scarf.
    if (material() === 1 && v < 0.2 * ax * ax - 0.16) { paint(-1, evil ? 3 : 7); if (dist() < 0.08) swell(evil ? 0.03 * sin(v * 24 + 5 * ax) : 0.03 * sin(ax * 24) * sin(v * 24)); }
    if (evil) {
      const e = a5Almond(ax, v, 0.44, 0.12, 0.16, 0.3, 0.1);
      raise(max(e - 0.21, 0.02 - ax), 0.07, 3, 0.05);
      if (material() === 3 && dist() < 0.05) { const k = e * 17; swell(0.02 * cos(k)); }
      raise(e - 0.07, 0.08, 9, 0.03);
      raise(e, 0.1, 2, 0.04);
      raise(max(poly(ax, v, [0, 0.56, 0.3, 0.5, 0.14, 0.24, 0.09, -0.3, 0, -0.34]), -n), 0.12, 1, 0.05);
      if (n > 0) add(tube(ax, v, n, [0.12, 0.42, 0.66, 0.09, 0.5, 0.46, 0.5, 0.08, 0.84, 0.42, 0.28, 0.09]), 1);
    } else {
      const e = disc((ax - 0.42) * 0.97 - (v - 0.06) * 0.22, (v - 0.06) * 0.97 + (ax - 0.42) * 0.22, 0.26, 0.24);
      if (n > -0.1) { raise(max(abs(e) - 0.04, 0.02 - v), 0.13, 9, 0.03); raise(max(e + 0.02, 0.02 - v), 0.06, 2, 0.03); }
      if (n > 0) {
        add(limb(x, v, n, 0, 0.5, 0.68, 0, -0.12, 0.76, 0.1, 0.06), 1);
        raise(min(line(ax, v, 0.16, 0.5, 0.3, 0.38, 0.05), line(ax, v, 0.3, 0.38, 0.84, 0.32, 0.05)), 0.1, 1, 0.04);
      }
      // Gold lace along the lower edge of the mask.
      const l = tube(ax, v, n, [0, -0.2, 0.78, 0.09, 0.4, -0.04, 0.72, 0.09, 0.78, 0.04, 0.42, 0.09, 0.94, 0.2, 0.08, 0.09]);
      add(l < 0.05 ? l + 0.03 * sin(ax * 34) * sin(n * 30 + v * 12) : l, 8);
      const p = tube(ax, v, n, [0, -0.38, 0.78, 0.12, 0.42, -0.24, 0.72, 0.12, 0.84, -0.12, 0.36, 0.12]);
      add(p < 0.05 ? p + 0.03 * sin(ax * 26 + v * 9) : p, 7);
    }
  }
  // The crown.
  if (v > 0.3 && n > -0.3) {
    const s = (n - 0.42 + 0.34 * x * x) * 0.94;
    if (evil) {
      for (const [a, b, h, w, o] of [[0, 0.5, 0.52, 0.27, 0], [0.62, 0.46, 0.44, 0.23, 0.35]]) {
        const q = v - b, p = ax - a - o * q, e = max((abs(p) - w * (1 - q / h)) * 0.86, -q - 0.08);
        add(smax(e, abs(s) - 0.09, 0.05), 1);
        if (a === 0 && material() === 1 && dist() < 0.05) paint(max(e + 0.08, 0.02 - s), 6);
      }
      add(ball(ax - 0.3, v - 0.56, s, 0.08), 1);
    } else {
      for (const [a, b, r, m] of [[0, 0.8, 0.19, 6], [0.44, 0.82, 0.17, 4], [0.8, 0.56, 0.15, 4]]) {
        const p = ax - a, q = v - b, o = hypot(p * (1 + 0.5 * max(0, -q / r)), q);
        add(hypot(o - r, s) - 0.062, 1);
        if (m === 4) add(egg(p, q, s, r, r, 0.06), 4); else { add(egg(p, q + 0.02, s, r, r, 0.05), 1); add(egg(p, q + 0.03, s - 0.05, 0.11, 0.12, 0.08), 6); }
      }
      add(tube(ax, v, s, [0, 0.55, 0.04, 0.07, 0.4, 0.58, 0.02, 0.07, 0.86, 0.34, 0, 0.07]), 1);
    }
  }
  if (z < 0.95 && y < 0.2) {
    // Between the hands a red cloth with a stone, or a chain; round each hand a plaited cuff.
    if (evil) { add(tube(ax, y, z, [0, -0.96, 0.24, 0.05, 0.16, -0.95, 0.44, 0.045, 0.24, -0.9, 0.66, 0.045]), 1); add(ball(x, y + 0.98, z - 0.24, 0.1), 1); add(limb(ax, y, z, 0.3, -0.7, 0.74, 0.86, -0.4, 0.66, 0.15), 3); }
    else { add(smax(poly(ax, z, [0, 0.62, 0.22, 0.6, 0.26, 0.04, 0, 0]), abs(y + 0.9) - 0.09, 0.05), 11); add(egg(x, y + 0.99, z - 0.42, 0.14, 0.09, 0.15), 6); }
    const c = tube(ax, y, z, [0.32, -0.98, 0.06, 0.085, 0.34, -0.9, 0.5, 0.1, 0.62, -0.68, 0.7, 0.11, 0.96, -0.5, 0.58, 0.1, 1.02, -0.4, 0.1, 0.09]);
    add(c < 0.05 ? c + 0.03 * sin(z * 26 + ax * 26) : c, 7);
    add(egg(ax - 0.68, y + 0.74, z - 0.28, 0.27, 0.28, 0.26), 5);
    for (let i = 0; i < 4; i++) add(limb(ax, y, z, 0.5 + 0.12 * i, -0.86, 0.5 - 0.03 * i, 0.5 + 0.12 * i, -1.0, 0.24 - 0.02 * i, 0.085, 0.07), 5);
    add(evil ? ball(ax - 0.68, y + 0.86, z - 0.52, 0.1) : tube(ax, y, z, [0.46, -0.98, 0.16, 0.045, 0.7, -1.04, 0.1, 0.045, 0.92, -0.96, 0.18, 0.045]), evil ? 6 : 8);
  }
  return smax(dist(), -z, 0.02);
};

// The evil king: a horned mask with jewels for eyes under a crown of thorns, a scaled shawl wound over his mouth and pinned at
// the side with a skull.
const a5KingEvil = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.32, 0.92, 0.92, 0.32, 0.18), 0);
  add(gambitDome(x, y, z, 0.7), 1);
  if (dist() > 0.75) return dist() - 0.45;
  if (dist() < 0.25) {
    paint(0.5 - v, 4);
    if (material() === 4 && dist() < 0.08) swell(0.06 + 0.03 * abs(sin(x * 15 + v * 15)) * abs(sin(x * 15 - v * 15)));
    if (n > -0.35) {
      // The shawl, its folds running together at the pin.
      const a = atan2(v + 0.42, x - 0.6), k = max(v + 0.02 - 0.12 * x - 0.26 * x * x, 0.36 - z);
      if (z < 0.42) paint(-1, 0);
      raise(k, 0.1, 3, 0.07);
      if (material() === 3 && dist() < 0.08) swell(0.05 * sin(a * 11) * smooth(0.1, 0.5, hypot(x - 0.6, v + 0.42)) - 0.01 + 0.012 * sin(x * 30) * sin(v * 30));
      // Eyes in thick frames, a lozenge between the brows.
      const e = a5Almond(ax, v, 0.42, 0.2, 0.22, 0.27, 0.12);
      if (n > 0) {
        raise(e - 0.1, 0.12, 1, 0.05);
        raise(e, 0.15, 2, 0.05);
        const g = abs(x) * 0.8 + abs(v - 0.42) * 0.7;
        raise(g - 0.17, 0.12, 1, 0.04); raise(g - 0.105, 0.16, 6, 0.04);
      }
    }
  }
  if (v > 0.25 && n > -0.3) {
    const s = (n - 0.42 + 0.34 * x * x) * 0.94;
    for (const [a, b, h, w, o] of [[0, 0.56, 0.5, 0.21, 0], [0.62, 0.5, 0.48, 0.2, 0.4]]) {
      const q = v - b, p = ax - a - o * q;
      add(smax(max((abs(p) - w * (1 - q / h) - 0.02) * 0.88, -q - 0.08), abs(s) - 0.08, 0.05), 1);
    }
    add(tube(ax, v, s, [0, 0.62, 0.02, 0.075, 0.26, 0.5, 0.02, 0.06, 0.5, 0.56, 0, 0.07, 0.8, 0.36, -0.02, 0.08]), 1);
    // Horns sweep out of the temples.
    add(tube(ax, v, n, [0.6, 0.38, 0.56, 0.14, 0.86, 0.46, 0.42, 0.15, 1.04, 0.28, 0.3, 0.11, 1.1, 0.02, 0.24, 0.04]), 9);
  }
  if (y < 0.1) {
    a5Turn(x - 0.5, y + 0.9, z - 0.7, 0.35, 0.5); a5Skull(0.42, 8, 12);
    // Dark claws on the front corners, each with a tusk of gold beside it.
    const f = egg(ax - 0.62, y + 0.78, z - 0.26, 0.32, 0.29, 0.27);
    add(f < 0.05 ? f + 0.035 * smooth(0.4, 1, cos((ax - 0.62) * 30)) * smooth(-0.7, -0.9, y) : f, 5);
    add(tube(ax, y, z, [0.86, -0.9, 0.5, 0.05, 1.0, -0.86, 0.34, 0.08, 0.98, -0.9, 0.14, 0.09, 0.84, -1.0, 0.04, 0.06]), 1);
    add(tube(x, y, z, [-0.1, -0.94, 0.06, 0.04, -0.2, -1.0, 0.24, 0.05, -0.12, -0.96, 0.36, 0.04]), 1);
  }
  // Plates down the flanks, a buckle with two stones on the left.
  if (ax > 0.7 && z < 0.8) {
    const p = box(ax - 0.9, y - 0.1, z - 0.36, 0.12, 0.6, 0.36, 0.08);
    add(p < 0.05 ? p + 0.03 * sin(z * 24 + abs(y - 0.1) * 12) : p, 11);
    if (x < 0) { add(egg(x + 1.0, y + 0.4, z - 0.58, 0.1, 0.24, 0.2), 1); add(min(egg(x + 1.08, y + 0.5, z - 0.6, 0.06, 0.09, 0.12), egg(x + 1.08, y + 0.28, z - 0.58, 0.06, 0.09, 0.12)), 6); }
  }
  return smax(dist(), -z, 0.02);
};

// The knights: the head of a war horse in profile, its nose to the left, fire of clear resin pouring from under its jaw, and a wall
// or a net round the foot. The good one is in armor with a plaited mane; of the evil one only the gilt skull is left.
const a5Knight = (evil) => (x, y, z) => {
  const ax = abs(x), ay = abs(y), s = ax > ay ? y : x;
  begin();
  const b = box(x, y, z - 0.24, 0.96, 0.96, 0.24, 0.12);
  add(b, 3);
  if (b < 0.06) {
    if (evil) { const p = s * 2.6 + z * 1.6, q = s * 2.6 - z * 1.6; if (min(abs(p - round(p)), abs(q - round(q))) < 0.13) { paint(-1, 9); swell(0.025); } else if (x < 0.35) paint(-1, 12); }
    else { const j = floor(z / 0.24), p = s * 3.4 + 0.5 * j, e = min(0.5 - abs(p - round(p)), 0.5 - abs(z / 0.24 - j - 0.5)); swell(0.05 * smooth(0.02, 0.14, e) - 0.025); if (e < 0.05) paint(-1, 12); else if (abs(p - round(p)) < 0.09 && abs(z / 0.24 - j - 0.5) < 0.2) paint(-1, 9); }
  }
  if (z < 0.05) return smax(dist(), -z, 0.02);
  // Fire.
  const f = smin(egg(x + 0.52, y + 0.34, z - 0.86, 0.46, 0.44, 0.44), smin(egg(x + 0.02, y + 0.52, z - 0.56, 0.66, 0.42, 0.3), egg(x + 0.5, y - 0.4, z - 0.6, 0.46, 0.5, 0.4), 0.1), 0.1);
  add(f < 0.12 ? f + 0.05 * sin(atan2(z - 0.9, x + 0.6) * 3 + 15 * hypot(x + 0.6, z - 0.9, 0.6 * y + 0.3)) : f - 0.03, 10);
  // Neck, cheek and the long nose.
  const X = x - 0.42, hd = limb(x, y, z, 0.42, 0.24, 1.08, -0.62, 0.02, 1.34, 0.42, 0.2);
  add(smin(limb(x, y, z, 0.46, 0.34, 0.95, 0.5, 0.42, 0.3, 0.42, 0.5), hd, 0.15), 0);
  if (hd < 0.3) {
    if (evil) {
      // Bare bone: a hollow eye, the slots of the nose, a row of teeth.
      melt(limb(x, y, z, 0.5, -0.1, 1.3, -0.5, -0.12, 1.4, 0.1, 0.07), 0.08, 0);
      carve(egg(x - 0.4, y + 0.14, z - 1.42, 0.24, 0.26, 0.2), 0.03, 1);
      carve(egg(x - 0.46, y + 0.24, z - 0.98, 0.17, 0.16, 0.13), 0.03, 10);
      const h = min(disc(x + 0.04, z - 1.32, 0.12, 0.08), disc(x + 0.32, z - 1.36, 0.12, 0.06), disc(x + 0.06, z - 1.12, 0.12, 0.06));
      if (y < 0.1 && h < 0.1) sink(h, 0.07, 12, 0.02);
      if (y < 0) { add(limb(every(x - 0.14, 4, 0.16), y, z, 0, -0.16, 0.92, 0, -0.2, 0.72, 0.045, 0.03), 1); }
    } else {
      // Armor: a long plate down the nose, a cheek guard, the eye between them.
      add(smax(limb(x, y, z, 0.5, -0.12, 1.22, -0.72, -0.1, 1.42, 0.13, 0.1), abs(y + 0.14) - 0.12, 0.05), 0);
      add(egg((x - 0.48) * 0.8 + (z - 0.8) * 0.6, y + 0.2, (z - 0.8) * 0.8 - (x - 0.48) * 0.6, 0.32, 0.16, 0.19), 0);
      add(ball(x - 0.4, y + 0.2, z - 1.1, 0.13), 2);
      add(limb(x, y, z, 0.2, -0.24, 1.16, 0.62, -0.2, 0.98, 0.05), 12);
      add(limb(x, y, z, -0.1, -0.16, 1.14, -0.06, -0.2, 0.86, 0.09, 0.06), 4);
    }
  }
  // Mane.
  if (z > 0.8) {
    if (evil) { add(tube(x, y, z, [-0.3, 0.3, 1.52, 0.06, 0.1, 0.4, 1.6, 0.1, 0.6, 0.5, 1.46, 0.12, 0.86, 0.5, 1.1, 0.1]), 0); add(min(egg(x - 0.06, y - 0.34, z - 1.62, 0.2, 0.14, 0.08), egg(x - 0.5, y - 0.4, z - 1.56, 0.16, 0.14, 0.1)), 7); }
    else { const m = tube(x, y, z, [-0.5, 0.2, 1.5, 0.1, 0, 0.3, 1.56, 0.17, 0.5, 0.4, 1.46, 0.19, 0.8, 0.5, 1.1, 0.16]); add(m < 0.06 ? m + 0.04 * sin(x * 13 + y * 16) : m, 7); if (m < 0.05 && material() === 7 && sin(x * 13 + y * 16 + 1.4) > 0.55) paint(-1, 4); add(ball(x - 0.4, y - 0.56, z - 1.56, 0.11), 6); }
  }
  // Rib of armor down the right shoulder, with rivets.
  if (x > 0.5) {
    const p = box(x - 0.84, y - 0.16, z - 0.42, 0.18, 0.62, 0.42, 0.12), k = z * 1.0 + 0.36 * y;
    add(p < 0.06 ? p - 0.05 * abs(sin(k * 11)) + 0.03 : p, 11);
    if (material() === 11 && dist() < 0.05 && abs(sin(k * 11)) < 0.22) paint(-1, evil ? 9 : 0);
    if (y < 0.7) add(ball(x - 1.03, abs(y - 0.12) - 0.34, abs(z - 0.42) - 0.16 + 0.1 * y, 0.045), 9);
  }
  // The bit: a bar with a ring on it, slung under the jaw.
  if (y < 0.1) {
    add(tube(x, y, z, [-0.38, -0.62, 1.04, 0.07, 0.14, -0.62, 0.84, 0.09, 0.72, -0.6, 0.56, 0.08]), 9);
    add(evil ? ball(x - 0.12, y + 0.64, z - 0.84, 0.15) : hypot(hypot(x - 0.16, z - 0.84) - 0.12, y + 0.68) - 0.06, evil ? 8 : 9);
    if (evil) { const c = tube(x, y, z, [0.2, -0.7, 0.6, 0.09, 0.7, -0.62, 0.66, 0.11, 0.92, -0.3, 0.84, 0.1]); add(c < 0.05 ? c + 0.03 * sin(x * 24 - y * 24) : c, 9); }
    else {
      const r = hypot(x - 0.46, z - 0.42);
      add(smax(r - 0.25, abs(y + 0.92) - 0.13, 0.05), 5);
      if (material() === 5 && dist() < 0.05 && y < -0.98 && abs((x - 0.46) * 0.7 - (z - 0.42) * 0.7) < 0.03) { paint(-1, 12); swell(-0.03); }
    }
    add(evil ? ball(x - 0.42, y + 0.9, z - 0.46, 0.21) : egg(x + 0.2, y + 0.98, z - 0.44, 0.13, 0.12, 0.16), 6);
    add(ball(x + 0.86, y + 0.72, z - 0.6, 0.18), evil ? 6 : 9);
  }
  return smax(dist(), -z, 0.02);
};

model('e4875840', 'Jelly Key', 'Chess series – Crusader’s Gambit artisan keycaps (2025/9/12)', 'body visor glow cloth scarf glove gem hair bone trim flame panel dark', { visor: 'body', gem: 'cloth', hair: 'body', bone: 'hair', trim: 'visor', flame: 'glow', panel: 'cloth' }, gambitPawn, {
  name: 'Chess series: Crusader’s Gambit', step: 0.55, defaults: { glow: '#d81c1c', flame: '#d81c1c', dark: '#1c1a20' },
  shapes: {
    queen: { map: a5Queen(false), of: (name, at) => at === 1 },
    bishop: { map: a5Bishop(false), of: (name, at) => at === 3 },
    knight: { map: a5Knight(false), of: (name, at) => at === 5 },
    evilking: { map: a5KingEvil, step: 0.45, of: (name, at) => at === 6 },
    evilqueen: { map: a5Queen(true), step: 0.4, of: (name, at) => at === 7 },
    evilrook: { map: a5RookEvil, step: 0.35, of: (name, at) => at === 8 },
    evilbishop: { map: a5Bishop(true), of: (name, at) => at === 9 },
    evilpawn: { map: a5PawnEvil, of: (name, at) => at === 10 },
    evilknight: { map: a5Knight(true), of: (name, at) => at === 11 },
    rook: { map: gambitRook, of: (name) => name === 'Good Rook' }, king: { map: gambitKing, of: (name) => name === 'Good King' } },
});

// --- Jelly Key: The Patisserie Tales ----------------------------------------------------------------------------
// Pastries the size of a key: a flan running with caramel in a fluted tin, a layer cake with two strawberries on top, and a
// block of toast in baking paper with a fried egg on it.

const taleDrips = [[-2.2, 0.16, 0.62], [-1.62, 0.13, 0.34], [-0.92, 0.3, 0.72], [-0.35, 0.17, 0.6], [0.2, 0.2, 0.4], [1.2, 0.2, 0.4], [2.3, 0.2, 0.5], [3.1, 0.16, 0.4]];
/** Distance along the four walls of a block, for pleats and waves. */
const taleWall = (x, y) => (abs(x) > abs(y) ? y + (x > 0 ? 4 : 12) : x + (y > 0 ? 8 : 0));

const taleFlan = (x, y, z) => {
  begin();
  // The tin: a fluted wall round a pool of syrup.
  const s = taleWall(x, y), q = clamp(z / 0.45), tin = rect(x, y, 0.88 + 0.07 * q, 0.88 + 0.07 * q, 0.24) - 0.06 * abs(cos(s * 8));
  add(smax(smax(tin, -tin - 0.1, 0.03), z - 0.42, 0.04), 3);
  add(max(tin + 0.06, z - 0.33), 10);
  // The flan, a soft square dome with a flat top.
  const t = clamp((z - 0.3) / 1.0), w = 0.8 - 0.3 * t * t, r = 0.3 + 0.12 * t, d = smax(rect(x, y, w, w, r) * 0.93, z - 1.3, 0.2);
  add(d, 0);
  if (z > 0.3 && d < 0.2) {
    const a = atan2(y, x);
    let rim = 1.04 + 0.05 * sin(a * 7);
    for (const [c, k, l] of taleDrips) { let e = abs(a - c); if (e > PI) e = 2 * PI - e; rim -= l * smooth(k, k * 0.45, e); }
    add(smax(d - 0.06, (rim - z) * 0.6, 0.06), 1);
    if (z < 0.4 && d < 0.06) paint(z - 0.37, 10);
  }
  return smax(dist(), -z, 0.02);
};

const taleBerrySeed = [[-0.45, 0.35], [0.1, 0.5], [0.6, 0.3], [-0.75, -0.1], [-0.2, 0.05], [0.35, -0.05], [-0.45, -0.45], [0.1, -0.5], [0.7, -0.35]];
const taleBerry = (x, y, z, cx, cy, r) => {
  const p = (x - cx) / r, u = (y - cy) / r, h = (z - 1.36) / r, d = hypot(p, u, h * 0.95) - 1;
  add(d * r, 4);
  if (d < 0.12) for (const [a, b] of taleBerrySeed) add(egg(p - a, u * 0.6 + h * 0.75 - b, (h * 0.6 - u * 0.75) - sqrt(max(0, 1 - a * a - b * b)), 0.09, 0.13, 0.07) * r, 6);
  // Leaves, a few pointed tongues round the stalk at the back.
  const k = hypot(p, u - 0.62), g = atan2(u - 0.62, p);
  add(max(k - 0.32 - 0.3 * abs(cos(g * 2.5)), abs(h - 0.86 + 0.45 * k * k) - 0.09) * r * 0.7, 5);
};

const taleCake = (x, y, up) => {
  const z = up / 1.16;
  begin();
  const s = taleWall(x, y), w = 0.98 - 0.05 * z, side = rect(x, y, w, w, 0.1), wave = 0.02 * sin(s * 13) + 0.012 * sin(s * 29);
  // From the plate up: pastry, jam, custard, cream, a row of little puffs, cream, sliced berries, cream, red glaze.
  add(max(side + 0.05, z - 1.1), 0);
  add(smax(side, z - 0.09, 0.03), 3);
  add(smax(side + 0.05, abs(z - 0.12) - 0.05, 0.03), 10);
  add(smax(side + 0.02, abs(z - 0.215) - 0.05, 0.03), 9);
  add(smax(side + 0.02 - wave, abs(z - 0.3) - 0.04, 0.04), 0);
  add(smax(side + 0.0 - wave, abs(z - 0.61 - wave) - 0.06, 0.04), 0);
  if (z > 0.3 && z < 1.0 && side < 0.3) {
    const along = abs(x) > abs(y) ? y : x, off = side + 0.11;
    add(egg(every(along, 4, 0.46), off, z - 0.43, 0.21, 0.17, 0.13), 8);
    const b = every(along, 3, 0.58);
    add(egg(b, off, z - 0.77, 0.3, 0.14, 0.13), 4);
    if (material() === 4) paint(disc(b, z - 0.76, 0.04, 0.045), 6);
  }
  add(smax(side - 0.01 - 1.4 * wave, max(z - 1.13, 0.87 + 2.4 * wave - z), 0.08), 0);
  add(smax(side + 0.03, abs(z - 1.13) - 0.075, 0.06), 1);
  if (z > 1.0) { taleBerry(x, y, z, -0.33, 0.12, 0.33); taleBerry(x, y, z, 0.34, 0.26, 0.32); }
  // Pleated pastry stands against the right side, higher towards the back.
  if (x > 0.7) add(smax(abs(x - 0.99) - 0.035 - 0.055 * abs(sin(y * 9 - z * 4)), z - 0.5 - 0.22 * y, 0.04) + max(0, abs(y) - 1.0), 3);
  return smax(dist(), -z, 0.02);
};

const taleToast = (x, y, z) => {
  begin();
  const s = taleWall(x, y), a = atan2(y, x);
  // Baking paper, folded up in uneven waves.
  const p = rect(x, y, 0.84 + 0.14 * clamp(z / 0.5), 0.84 + 0.14 * clamp(z / 0.5), 0.3) - 0.025 * sin(s * 9 + 2 * sin(s * 2));
  add(smax(smax(p - 0.07, -p - 0.01, 0.02), z - 0.55 - 0.09 * sin(s * 4.2 + 1) - 0.04 * sin(s * 9), 0.03), 3);
  add(max(p + 0.05, z - 0.2), 3);
  // The bread: a loaf end with bulging corners, a browned crust standing up round the crumb.
  const b = rect(x, y, 0.84, 0.84, 0.3) + 0.035 * cos(a * 4);
  add(smax(b, z - 1.02 - 0.05 * y, 0.08), 0);
  if (dist() < 0.05) swell(0.03 * (noise(x * 4, y * 4, z * 5, 5) - 0.5));
  if (z > 0.7) {
    carve(max(b + 0.11, 0.93 + 0.05 * y - z), 0.04, 9);
    // Egg: a loose white and a yolk that has started to run over the front corner.
    const w = hypot(x - 0.02, y - 0.02) - 0.7 - 0.05 * sin(a * 3 + 1) - 0.03 * sin(a * 5);
    add(smax(w, abs(z - 1.02) - 0.1, 0.12), 2);
    melt(egg(x - 0.05, y - 0.2, z - 1.1, 0.42, 0.4, 0.1), 0.08, 2);
    if (material() === 2) paint(min(disc(x - 0.52, y + 0.2, 0.2, 0.26), line(x, y, 0.5, -0.2, 0.9, -0.44, 0.1)), 1);
    add(egg(x - 0.05, y - 0.2, z - 1.14, 0.35, 0.35, 0.24), 7);
  }
  add(tube(x, y, z, [0.62, -0.32, 1.02, 0.09, 0.82, -0.44, 0.97, 0.09, 0.86, -0.46, 0.82, 0.06, 0.87, -0.47, 0.68, 0.075]), 1);
  return smax(dist(), -z, 0.02);
};

// Eleven more pastries, put together from the same few things: a crimped case, a flan, cream, buns, berries and bread.

/** Once round a block, -3.6 to 3.6, without a break at the corners. */
const a4Round = (x, y) => (abs(x) > abs(y) ? (x > 0 ? 1.8 : -1.8) + 0.9 * y / x : y > 0 ? 3.6 - 0.9 * x / y : -0.9 * x / y || 0);
/** The case: n pleats round a square cup, w wide at the foot and `lean` wider at height h, filled up with something. */
const a4Case = (x, y, z, w, lean, h, n, deep, m, fill) => {
  const q = w + lean * clamp(z / h), s = rect(x, y, q, q, 0.28) - deep * abs(cos(a4Round(x, y) * n * PI / 7.2));
  add(smax(smax(s, -s - 0.11, 0.03), z - h, 0.04), m);
  add(max(s + 0.06, z - h + 0.08), fill);
  return s;
};
/** Points spread evenly over a ball, and how far a direction is from the border between the two nearest: 0 in a crack. */
const A4_KNOBS = Array.from({ length: 26 }, (_, i) => { const h = 1 - (2 * i + 1) / 26, r = sqrt(1 - h * h), a = i * 2.39996; return [r * cos(a), r * sin(a), h]; });
const a4Knob = (p, q, s) => {
  const l = hypot(p, q, s) || 1; let a = -9, b = -9;
  for (const [i, j, k] of A4_KNOBS) { const d = (p * i + q * j + s * k) / l; if (d > a) { b = a; a = d; } else if (d > b) b = d; }
  return a - b;
};
/** A bun of choux: brown knobs with paler cracks between them. */
const a4Bun = (x, y, z, a, b, c, m, crack, k = 0.06) => {
  const d = egg(x, y, z, a, b, c);
  if (d > 0.1) { add(d - 0.04, m); return; }
  const e = a4Knob(x / a, y / b, z / c);
  add(d - k * smooth(0, 0.16, e), e < 0.05 ? crack : m);
};
/** A berry made of beads, the beads lighter on top. */
const a4Bead = (x, y, z, r, k, m, tip) => {
  const d = ball(x, y, z, r);
  if (d > 0.08) { add(d, m); return; }
  const b = sin(x * k) * sin(y * k) * sin(z * k + 0.6);
  add(d - 0.035 * abs(b) ** 0.6, abs(b) > 0.62 ? tip : m);
};
/** Whipped cream: ropes that wind up to a peak. */
const a4Cream = (x, y, z, a, h, m, n = 6, k = 0.08) => { const r = hypot(x, y); add(egg(x, y, z, a, a, h) + (r < a * 1.3 ? k * (0.5 - sqrt(abs(cos(atan2(y, x) * n / 6 + r / a * 5)))) : 0), m); };

/** A flan in a tin, on a layer of chocolate crumbs: flat with a spoon of cream and a sprig on it, or tall with a biscuit in whipped cream. */
const a4Drips = [[[-2.75, 0.1, 0.3], [-2.0, 0.12, 0.2], [-1.35, 0.09, 0.42], [-0.62, 0.1, 0.36], [0.3, 0.1, 0.3], [1.2, 0.1, 0.4], [2.2, 0.1, 0.3]], [[-2.7, 0.24, 0.75], [-1.0, 0.3, 0.8], [0.3, 0.2, 0.4], [1.3, 0.24, 0.6], [2.4, 0.2, 0.5]]];
const a4Flan = (tall) => (x, y, z) => {
  begin();
  const tin = a4Case(x, y, z, 0.88, 0.07, 0.42, 36, 0.05, 3, 10);
  if (z < 0.2) return max(dist(), -z);
  add(smax(tin + 0.07, z - 0.54, 0.06) - 0.03 * noise(x * 13, y * 13, z * 13, 4), 10);
  const t = clamp((z - 0.5) / (tall ? 0.78 : 0.64)), w = tall ? 0.8 - 0.22 * t ** 3 : 0.79 - 0.09 * t * t, top = tall ? 1.24 : 1.12, d = smax(rect(x, y, w, w, 0.26 + 0.1 * t) * 0.94, z - top, tall ? 0.3 : 0.2);
  add(d, 0);
  if (d < 0.2) {
    const a = atan2(y, x);
    let rim = top - (tall ? 0.26 : 0.14) + 0.03 * sin(a * 7);
    for (const [c, k, l] of a4Drips[tall ? 1 : 0]) { let e = abs(a - c); if (e > PI) e = 2 * PI - e; rim -= l * smooth(k, k * 0.45, e); }
    add(smax(d - 0.045, (rim - z) * 0.6, 0.05), 1);
  }
  if (z < 0.9) return dist();
  if (tall) {
    a4Cream(x, y - 0.04, z - 1.28, 0.62, 0.3, 2);
    // The biscuit leans on the cream, cracked all over.
    const p = x, q = (y - 0.02) * 0.86 + (z - 1.52) * 0.5, n = (z - 1.52) * 0.86 - (y - 0.02) * 0.5, l = hypot(p, q);
    if (hypot(l, n) < 0.7) { const e = a4Knob(p, q, 0.5); add(smax(l - 0.47 - 0.02 * sin(atan2(q, p) * 9), abs(n) - 0.1, 0.1) - 0.05 * smooth(0, 0.12, e), e < 0.04 ? 1 : 8); }
  } else {
    add(egg(x + 0.03, y - 0.02, z - 1.16, 0.56, 0.5, 0.2), 2);
    if (abs(z - 1.38) < 0.4) for (const [a, b, c, s] of [[-0.24, 0.36, 1.36, 0.13], [-0.05, 0.42, 1.44, 0.14], [0.12, 0.36, 1.48, 0.13], [0.2, 0.44, 1.36, 0.12], [-0.4, 0.38, 1.32, 0.09]]) add(ball(x - a, y - b, z - c, s) - 0.03 * sin(x * 34) * sin(y * 34) * sin(z * 34), 5);
  }
  return dist();
};

/** Cakes in layers with a pleated paper up their right side: chocolate cake under caramel, or biscuits under nine puffs of cocoa. */
const a4Layers = (cocoa) => (x, y, z) => {
  begin();
  const s = a4Round(x, y), side = rect(x, y, 0.92, 0.92, 0.08), run = abs(x) > abs(y) ? y : x, wave = 0.02 * sin(s * 11) + 0.014 * sin(s * 23);
  add(smax(side - 0.03, z - 0.09, 0.03), 0);
  add(smax(side + (cocoa ? 0.05 : 0.02) - wave, z - 1.04, 0.05), 2);
  if (cocoa) {
    if (side < 0.4) {
      // Sponge fingers: a row at the foot, a thin wavy one, a thick one under the top.
      add(egg(every(run, 4, 0.45), side + 0.1, z - 0.19, 0.21, 0.15, 0.09), 8);
      add(smax(side + 0.01, abs(z - 0.47 - 0.03 * sin(s * 5)) - 0.05, 0.04), 8);
      if (material() === 8 && z > 0.3 && dist() < 0.05) paint(abs(z - 0.47 - 0.03 * sin(s * 5)) - 0.015, 1);
      add(egg(every(run, 3, 0.6), side + 0.1, z - 0.78, 0.32, 0.17, 0.1), 8);
    }
    if (z > 0.7) { const p = every(x, 3, 0.6), q = every(y, 3, 0.6), b = egg(p, q, z - 1.02, 0.345, 0.345, 0.27); add(b, z < 0.98 + 0.02 * sin(p * 20 + q * 17) ? 2 : 10); if (material() === 10 && dist() < 0.05) swell(0.02 * noise(x * 14, y * 14, z * 14, 6)); }
  } else {
    if (side < 0.3) for (const [c, h] of [[0.24, 0.12], [0.66, 0.1]]) add(smax(side - 0.02 - 0.03 * abs(sin(run * 5 + c * 9)), abs(z - c + 0.02 * sin(s * 7)) - h, 0.04) - 0.02 * noise(x * 11, y * 11, z * 11, 4), 10);
    // The top: cream with a ragged hem, caramel running over its edge.
    const hem = 0.05 * abs(sin(s * 9)) + 0.04 * sin(s * 4);
    add(smax(side - 0.03 - 0.03 * abs(sin(s * 18)), max(z - 1.1, 0.88 - hem - z), 0.06), 2);
    add(smax(side - 0.05, max(z - 1.15 - 0.02 * sin(x * 9 + y * 5) * sin(y * 8), 1.02 - hem - z), 0.05), 1);
  }
  if (x > 0.7) add(smax(smax(abs(x - 0.98) - 0.03 - 0.045 * abs(sin(y * 9 - z * 3)), z - 0.56 - 0.24 * y, 0.04), abs(y) - 0.94, 0.04), 3);
  return smax(dist(), -z, 0.02);
};

/** Choux in a pleated paper case: a bun on a ring of whipped cream; the same drowned in chocolate and nuts; a tower of small buns under a raspberry. */
const a4Choux = (kind) => (x, y, z) => {
  begin();
  const s = a4Case(x, y, z, 0.8, 0.14, 0.46, 44, 0.035, 3, 1);
  if (z < 0.2) return max(dist(), -z);
  add(smax(s + 0.07, z - 0.54 - 0.03 * sin(a4Round(x, y) * 4), 0.08) - 0.02 * noise(x * 11, y * 11, z * 11, 4), 1);
  if (z < 0.4) return dist();
  const r = hypot(x, y), a = atan2(y, x);
  if (kind === 0) {
    add(egg(x, y, z - 0.76, 0.8, 0.8, 0.4) + (r < 1.05 ? 0.08 * (0.4 - sqrt(abs(cos(a * 2.5 + z * 7)))) : 0), 2);
    a4Bun(x, y, z - 1.2, 0.68, 0.68, 0.5, 8, 7, 0.1);
    return dist();
  }
  // A ring of fluted dabs of cream.
  const n = kind === 1 ? 11 : 9, w = 2 * PI / n, b = a - w * round(a / w), p = r * sin(b), q = r * cos(b) - (kind === 1 ? 0.6 : 0.5), e = egg(p, q, z - 0.68, 0.19, 0.27, 0.34);
  add(e < 0.08 ? e - 0.03 * abs(cos(atan2(p, q) * 4)) : e, kind === 1 ? 10 : 2);
  if (kind === 1) {
    a4Bun(x, y, z - 1.14, 0.74, 0.74, 0.5, 8, 1, 0.05);
    if (z < 0.84) paint(-1, material() === 8 ? 1 : material());
    if (r < 0.9 && z > 0.8 && dist() < 0.12) {
      // Chocolate runs over it in ribbons, chopped nuts on top.
      const g = 0.42 - hypot(x, y - 0.05), f = sin((x * 0.62 + y * 0.3 - z * 0.5) * 12 + 1.2 * sin((x - y) * 3)) - 2 * smooth(0, 0.1, g);
      if (f > 0) raise(-0.2, 0.05 * smooth(0, 0.5, f), 4);
      if (g > 0) { const p = every(x, 4, 0.21), q = every(y - 0.05, 4, 0.21); add(box(p * 0.8 + q * 0.6, q * 0.8 - p * 0.6, z - 1.66 + 0.45 * r * r, 0.075, 0.055, 0.06, 0.02), 6); }
    }
    return dist();
  }
  add(egg(x, y, z - 0.98, 0.56, 0.56, 0.42), 9);
  if (r < 0.95 && z > 0.7 && z < 1.35) { const v = 2 * PI / 8, c = a + 0.2 - v * round((a + 0.2) / v); add(egg(r * sin(c), r * cos(c) - 0.54, z - 1.02, 0.2, 0.19, 0.2), 8); }
  if (z > 1.0) for (const [i, j, k, m] of [[0, 0.14, 1.5, 0.29], [-0.24, 0.06, 1.42, 0.25], [0.24, 0.02, 1.42, 0.25], [0, -0.24, 1.3, 0.28]]) a4Bead(x - i, y - j, z - k, m, 32, 4, 6);
  return dist();
};

/** Baked cases: an apple pie under a lattice, a tart with cream and blackberries, a caramel tart with a flower biscuit and a hazelnut. */
const a4Pie = (kind) => (x, y, z) => {
  begin();
  const h = kind === 0 ? 0.72 : kind === 1 ? 0.56 : 0.78, s = a4Case(x, y, z, 0.84, 0.1, h, kind === 1 ? 24 : 32, kind === 1 ? 0.05 : 0.065, 3, kind === 1 ? 2 : 1);
  if (dist() < 0.05 && material() === 3) paint(abs(cos(a4Round(x, y) * (kind === 1 ? 12 : 16) * PI / 3.6)) - 0.35 - 0.3 * noise(x * 5, y * 5, z * 5, 3), 8);
  if (z < h - 0.35) return max(dist(), -z);
  const r = hypot(x, y), a = atan2(y, x);
  if (kind === 0) {
    // The filling, and strips that go over and under one another.
    const dome = smax(egg(x, y, z - 0.62, 1.12, 1.12, 0.52), s + 0.02, 0.1);
    add(dome + 0.05, 10);
    if (dome < 0.2) {
      const u = (x + y) * 0.707, v = (x - y) * 0.707, i = round(u / 0.27), j = round(v / 0.27), p = abs(u - 0.27 * i) - 0.085, q = abs(v - 0.27 * j) - 0.085, o = 0.035 * cos(PI * u / 0.27) * cos(PI * v / 0.27);
      add(smax(p, abs(dome - 0.02 - o) - 0.045, 0.04), 0);
      add(smax(q, abs(dome - 0.02 + o) - 0.045, 0.04), 0);
      if (material() === 0 && dist() < 0.04) paint(0.62 - noise(x * 5, y * 5, z * 5, 8), 8);
      add(hypot(s + 0.06, z - h - 0.02) - 0.075, 0);
    }
    return dist();
  }
  if (kind === 1) {
    add(smax(rect(x, y, 0.8, 0.8, 0.3), z - 0.7, 0.12), 2);
    if (material() === 2 && dist() < 0.04) paint(hypot(x, y + 0.08) - 0.78 - 0.08 * sin(a * 5) + (z < 0.62 ? 0.3 : 0), 1);
    for (const [i, j, k, m] of [[-0.05, 0.42, 1.3, 0.26], [-0.42, 0.02, 1.0, 0.3], [0.44, 0.24, 1.08, 0.3], [0.02, 0.1, 1.08, 0.32], [-0.3, 0.44, 0.98, 0.28], [0.3, -0.12, 0.92, 0.24]]) if (hypot(x - i, y - j, z - k) < m + 0.3) a4Bead(x - i, y - j, z - k, m, 25, 4, 6);
    for (const [i, j, k] of [[-0.12, -0.42, 0.86], [0.18, -0.46, 0.84], [0.5, -0.26, 0.86], [-0.42, -0.36, 0.84]]) { add(ball(x - i, y - j, z - k, 0.17), 10); if (material() === 10) paint(hypot(x - i, y - j + 0.06, z - k - 0.16) - 0.07, 6); }
    for (const [i, j, k] of [[-0.18, 0.0, 1.38], [0.26, 0.12, 1.36], [-0.05, 0.12, 1.42]]) add(egg(x - i, y - j, z - k, 0.13, 0.12, 0.07) - 0.02 * sin(x * 40) * sin(y * 40), 5);
    return dist();
  }
  // Caramel, a crimped rim, the biscuit propped up at the back.
  add(smax(rect(x, y, 0.82, 0.82, 0.3), z - 0.76 - 0.03 * sin(x * 8) * sin(y * 9), 0.05), 1);
  add(egg(every(a4Round(x, y), 24, 0.3), s + 0.07, z - h, 0.14, 0.12, 0.1), 0);
  const p = x + 0.05, q = (y - 0.14) * 0.9 + (z - 1.08) * 0.43, n = (z - 1.08) * 0.9 - (y - 0.14) * 0.43, l = hypot(p, q), g = atan2(q, p);
  if (l < 0.95) add(smax(l - 0.6 - 0.09 * abs(cos(g * 5)), abs(n) - 0.11 + 0.02 * abs(sin(g * 5)), 0.07), 7);
  if (material() === 7 && dist() < 0.04) swell(0.03 * noise(x * 12, y * 12, z * 12, 4));
  add(ball(p, q, n - 0.17, 0.16) + 0.012 * sin(g * 12), 10);
  return dist();
};

/** Thick toast in smooth white paper: honey running over the front corner and a pat of butter, or a heap of mango and cream. */
const A4_MANGO = [[-0.5, -0.16, 1.0, 0.22], [0.12, -0.52, 0.98, 0.24], [0.56, -0.12, 1.02, 0.23], [-0.4, 0.42, 1.06, 0.25], [0.3, 0.52, 1.1, 0.25], [0.3, -0.24, 1.14, 0.2], [-0.2, -0.36, 1.1, 0.19], [0.5, 0.26, 1.14, 0.2], [-0.1, 0.52, 1.24, 0.2], [-0.42, 0.12, 1.18, 0.16]];
const a4Toast = (mango) => (x, y, z) => {
  begin();
  const s = a4Round(x, y), a = atan2(y, x), l = 0.86 + 0.08 * clamp(z / 0.4), p = rect(x, y, l, l, 0.34) - 0.012 * sin(s * 5);
  add(smax(smax(p, -p - 0.13, 0.04), z - 0.42 - 0.07 * sin(s * 3 + 1) - 0.03 * sin(s * 7), 0.04), 3);
  add(max(p + 0.05, z - 0.3), 3);
  if (z < 0.25) return max(dist(), -z);
  const b = rect(x, y, 0.85, 0.85, 0.34) + 0.045 * cos(a * 4) * clamp(z);
  add(smax(b, z - 0.9, 0.1), 0);
  if (dist() < 0.05 && material() === 0) { swell(0.035 * (noise(x * 6, y * 6, z * 3, 5) - 0.5)); paint(noise(x * 5, y * 5, z * 4, 9) - 0.42, 10); }
  // The glaze on top, and over the front corner.
  const over = 0.3 * smooth(0.55, 0.2, hypot(x - 0.75, y + 0.75)) + 0.1 * smooth(0.3, 0, abs(s + 0.3)) + 0.05 * sin(s * 5);
  if (z > 0.4) { carve(max(b + 0.09, 0.86 - z), 0.04, 1); add(smax(b - 0.035, max(z - 0.91, 0.8 - over - z), 0.05), z > 0.8 && b > -0.02 && over < 0.12 ? 10 : 1); }
  if (mango) {
    add(egg(x, y - 0.06, z - 0.9, 0.78, 0.74, 0.3), 7);
    for (const [i, j, k, m] of A4_MANGO) if (hypot(x - i, y - j, z - k) < 0.6) melt(box((x - i) * 0.8 + (y - j) * 0.6, (y - j) * 0.8 - (x - i) * 0.6, z - k, m, m * 0.7, m * 0.7, 0.1), 0.03, (i * 50 + j * 50) % 3 < 1 ? 4 : 7);
    // Cream in long licks between them.
    if (z > 1.0) { const u = (x + 0.02) * 0.85 - (y - 0.12) * 0.5, v = (y - 0.12) * 0.85 + (x + 0.02) * 0.5, c = every(u, 4, 0.19); add(egg(c, v - 0.1 * sin(u * 9), z - 1.36 + 0.5 * u * u + 0.3 * v * v, 0.07, 0.4, 0.12), 2); }
  } else {
    add(egg(x, y - 0.05, z - 0.92, 0.62, 0.62, 0.08), 1);
    const u = x * 0.95 + (y - 0.14) * 0.3, v = (y - 0.14) * 0.95 - x * 0.3;
    add(box(u, v, z - 1.08, 0.36, 0.34, 0.13, 0.07), 7);
  }
  return dist();
};

model('c866d631', 'Jelly Key', 'The Patisserie Tales artisan keycaps (2026/02/08)', 'body glaze cream case fruit leaf seed yolk puff custard dark', { cream: 'body', yolk: 'glaze', custard: 'body', puff: 'body', fruit: 'glaze' }, taleFlan, {
  name: 'The Patisserie Tales', step: 0.55, defaults: { case: '#d8d8da', leaf: '#1c6a34', seed: '#f4b04c', dark: '#5a2414' },
  shapes: {
    gato: { map: a4Flan(false), of: (name, at) => at === 0 }, tall: { map: a4Flan(true), of: (name, at) => at === 1 },
    caramel: { map: a4Layers(false), of: (name, at) => at === 3 }, cocoa: { map: a4Layers(true), of: (name, at) => at === 5 },
    choux: { map: a4Choux(0), of: (name, at) => at === 6 }, nutty: { map: a4Choux(1), of: (name, at) => at === 7 }, ruby: { map: a4Choux(2), of: (name, at) => at === 8 },
    pie: { map: a4Pie(0), of: (name, at) => at === 9 }, berries: { map: a4Pie(1), of: (name, at) => at === 10 }, flower: { map: a4Pie(2), of: (name, at) => at === 11 },
    butter: { map: a4Toast(false), of: (name, at) => at === 13 }, mango: { map: a4Toast(true), of: (name, at) => at === 14 },
    cake: { map: taleCake, of: (name) => name === 'Strawberry Cream' }, toast: { map: taleToast, of: (name) => name === 'Sunnyside-up' },
  },
});

// --- Kit Ann Caps: Monster Manual -----------------------------------------------------------------------------
// A shut book that is really a monster: grey boards and pages, two clasps on the front, and a cover of wet flesh with
// pits in it, a big glassy eye at the far right and a smaller blister near the front.

const MANUAL_PITS = [
  -0.47, 0.72, 0.26, 0.08, 0.3, -0.28, 0.38, 0.13, 0.09, 0.9, 0.7, 0.02, 0.13, 0.1, 0.2, 0.78, -0.33, 0.1, 0.16, 0.2, 0.2, -0.5, 0.15, 0.1, -0.5, -0.36, -0.74, 0.17, 0.09, 0.2, -0.76, -0.38, 0.11, 0.13, 0.3,
  -0.5, 0.08, 0.15, 0.08, 0.6, 0.1, 0.02, 0.12, 0.15, -0.4, 0.62, -0.7, 0.18, 0.08, 0.2, 0.44, -0.24, 0.09, 0.16, 0.5, -0.03, -0.3, 0.08, 0.13, 0.3, -0.72, 0.36, 0.1, 0.06, 0.5, 0.06, -0.8, 0.1, 0.06, 0,
];

model('cc15d458', 'Kit Ann Caps', 'Monster Manual', 'body cover pit eye page clasp gap', { cover: 'body', pit: 'cover', eye: 'pit', page: 'body', clasp: 'body', gap: 'clasp' }, (x, y, z) => {
  const ax = abs(x), r = hypot(x - 0.46, y - 0.46);
  begin();
  add(box(x, y, z - 0.07, 1, 1, 0.08, 0.03), 0);
  add(box(x, y, z - 0.45, 0.91, 0.91, 0.4, 0.03), 4);
  if (dist() < 0.05 && z > 0.16 && z < 0.8) swell(0.014 * sin(z * 62 + 1.5 * noise(x * 3, y * 3, z * 9, 2)));
  add(box(x, y, z - 0.84, 0.97, 0.97, 0.07, 0.03), 0);
  // The spine sticks out a little at the back.
  add(limb(ax, y, z, 0, 0.95, 0.86, 0.8, 0.95, 0.86, 0.07), 0);
  // Clasps: a strap over the pages with a crosspiece.
  if (y < -0.7) {
    const c = ax - 0.5;
    add(box(c, y + 0.95, z - 0.46, 0.09, 0.07, 0.4, 0.02), 5);
    add(box(c, y + 0.96, z - 0.46, 0.16, 0.07, 0.1, 0.02), 5);
    carve(max(rect(abs(c) - 0.075, abs(z - 0.46) - 0.15, 0.035, 0.05), y + 0.97), 0.01, 6);
    carve(max(rect(c, z - 0.46, 0.04, 0.05), y + 0.98), 0.01, 6);
  }
  if (z > 0.7) {
    // Flesh, stretched in ridges that run away from the eye.
    const a = atan2(y - 0.46, x - 0.46), h = 0.06 * noise(x * 3.4, y * 3.4, 1, 5) + 0.035 * sin(a * 9 + 5 * noise(x * 2, y * 2, 2, 7)) * smooth(0.3, 0.6, r);
    add(smax(rect(x, y, 0.94, 0.94, 0.08), z - 0.97 - h, 0.07) * 0.8, 1);
    const wob = noise(x * 7, y * 7, 3, 11), wub = noise(x * 7, y * 7, 8, 12);
    for (let i = 0; i < MANUAL_PITS.length; i += 5) {
      const p = x - MANUAL_PITS[i] + 0.12 * (wob - 0.5), q = y - MANUAL_PITS[i + 1] + 0.12 * (wub - 0.5);
      if (abs(p) + abs(q) < 0.5) { const t = MANUAL_PITS[i + 4], c = cos(t), s = sin(t); carve(egg(p * c + q * s, q * c - p * s, z - 1.05, 1.3 * MANUAL_PITS[i + 2], 1.3 * MANUAL_PITS[i + 3], 0.13), 0.04, 2); }
    }
    melt(hypot(r - 0.35, z - 0.99) - 0.065, 0.05, 1);
    add(egg(x - 0.46, y - 0.46, z - 0.94, 0.32, 0.32, 0.15), 3);
    melt(hypot(hypot(x + 0.27, y + 0.36) - 0.13, z - 0.99) - 0.035, 0.03, 1);
    add(egg(x + 0.27, y + 0.36, z - 0.96, 0.12, 0.12, 0.08), 2);
  }
  return dist();
}, { step: 0.7 });

// --- Level caps: Good Boy ----------------------------------------------------------------------------------------
// A square puppy sitting up: a flat head with ears folded down at the corners, big round eyes, a wavy mouth right at the
// edge, arms round the sides of the key and two feet in the middle.

model('7dc56d53', 'Level caps', 'Good Boy', 'body eye shine ear nose', { shine: 'body', ear: 'eye', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The body leans back under the head.
  add(smax(cap(x, y, z, 0.9, 0.1, 0, 1.02), (-y - 0.97 + 0.5 * z) * 0.89, 0.1), 0);
  // Arms down to the paws, feet between them.
  melt(tube(ax, y, z, [0.88, 0.1, 0.72, 0.12, 0.87, -0.5, 0.52, 0.13, 0.7, -0.86, 0.3, 0.12]), 0.04, 0);
  add(egg(ax - 0.62, y + 0.9, z - 0.3, 0.19, 0.17, 0.16), 0);
  add(limb(ax, y, z, 0.17, -0.66, 0.56, 0.17, -0.93, 0.28, 0.165, 0.175), 0);
  // The head, with a soft front that hangs over.
  add(box(x, y - 0.11, z - 0.93, 0.82, 0.74, 0.22, 0.13), 0);
  melt(limb(ax, y, z, 0, -0.53, 0.92, 0.62, -0.53, 0.92, 0.18), 0.08, 0);
  // Ears.
  melt(egg(ax - 0.84, y - 0.32, z - 0.92, 0.12, 0.42, 0.26), 0.04, 0);
  if (z > 0.8) {
    paint(max(disc(ax - 0.86, y - 0.34, 0.1, 0.3), 0.9 - z), 3);
    const w = y + 0.43 + 0.022 * sin(x * 15);
    sink(max(abs(w) - 0.022, ax - 0.68), 0.07, 0, 0.03);
    const p = ax - 0.4, q = y - 0.12;
    add(egg(p, q, z - 1.12, 0.23, 0.285, 0.14), 1);
    paint(disc(p - 0.02, q - 0.075, 0.13, 0.15) + 0.11 * (noise(x * 13, y * 13, 1, 4) - 0.45), 2);
    add(egg(x, y + 0.23, z - 1.14, 0.06, 0.045, 0.03), 4);
  }
  return dist();
}, { step: 0.75 });

// --- Level caps: Keymon ------------------------------------------------------------------------------------------
// Two faces, one on top of the other: goggling round eyes under rolled brows and a long flat nose above, and below its
// wide jaw a second, smaller face with thick lips. Folded lumps hold on to both sides.

const KEYMON_FOLDS = [[0.62, 0.12, 0.34, 0.08, 0.8, 0.24, 0.32, 0.12, 0.98, 0.3, 0.1, 0.1], [0.6, 0.0, 0.36, 0.08, 0.82, 0.05, 0.32, 0.12, 1.0, 0.06, 0.1, 0.1]];

// Two have their eyes shut, one of these big red lips.
const b7Keymon = (asleep, lips) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, g = v + 0.27 - 0.2 * x * x;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.14, 1.52, 0.34, 0.16), -g, 0.05), 0);
  add(smax(wedge(x, y, z, 0.89, 0.16, 1.4, 0.5 - 0.12 * x * x, 0.2), g + 0.03, 0.08) * 0.95, 8);
  if (n > -0.2) {
    // Brows roll round the eyes and run into the nose; ears at their ends, a peak between them.
    const e = hypot(ax - 0.44, v - 0.46);
    melt(egg(x, v - 0.9, n - 0.24, 0.24, 0.17, 0.2), 0.05, 1);
    melt(smax(hypot(e - 0.33, n - 0.4) - 0.125, 0.38 - v - 0.3 * (0.44 - ax), 0.08), 0.03, 1);
    add(egg((ax - 0.9) * 0.8 - (v - 0.84) * 0.6, (v - 0.84) * 0.8 + (ax - 0.9) * 0.6, n - 0.24, 0.1, 0.19, 0.13), 5);
    carve(egg(ax - 0.44, v - 0.4, n - 0.48, 0.25, 0.25, 0.16), 0.03, 0);
    if (asleep) {
      // Shut eyes: a round lid with a curled slit in it.
      add(egg(ax - 0.44, v - 0.4, n - 0.32, 0.23, 0.2, 0.2), 2);
      if (n > 0.3) paint(max(abs(hypot((x - 0.44 * sign(x)) * 0.8, v - 0.43) - 0.1) - 0.028, v - 0.42), 3);
    } else {
      add(egg(ax - 0.44, v - 0.4, n - 0.34, 0.215, 0.215, 0.18), 2);
      add(egg(ax - 0.4, v - 0.39, n - 0.47, 0.11, 0.12, 0.07), 3);
    }
    add(box(x, v - 0.27, n - 0.52 + 0.2 * (v - 0.2), 0.125 - 0.04 * (v - 0.2), 0.42, 0.13, 0.05) * 0.95, 4);
    for (const p of KEYMON_FOLDS) melt(tube(ax, v, n, p), 0.015, 6);
    add(egg(ax - 0.42, v - 0.04, n - 0.4, 0.12, 0.085, 0.09), 7);
    // The face below.
    add(ball(ax - 0.93, v + 0.3, n - 0.2, 0.16), 9);
    add(ball(ax - 0.99, v + 0.48, n - 0.14, 0.14), 9);
    add(ball(ax - 0.83, v + 0.45, n - 0.32, 0.12), 9);
    add(egg(ax - 0.22, v + 0.5, n - 0.5, 0.1, 0.135, 0.08), 10);
    melt(egg(x, v + 0.56, n - 0.52, 0.08, 0.08, 0.08), 0.03, 8);
    if (lips) {
      // Thick lips, parted.
      add(smax(hypot(max(ax - 0.24, 0), v + 0.76) - 0.2, abs(n - 0.44) - 0.18, 0.12), 11);
      carve(max(line(ax, v, 0, -0.75, 0.26, -0.76, 0.05), 0.45 - n), 0.03, 8);
    } else {
      add(egg(x, v + 0.77, n - 0.47, 0.37, 0.15, 0.15), 11);
      carve(max(line(ax, v, 0, -0.765, 0.22, -0.755, 0.026), 0.45 - n), 0.03, 11);
    }
  }
  return dist();
};

model('4316e783', 'Level caps', 'Keymon', 'body brow eye pupil nose ear cheek tear low lump spot lip', { brow: 'body', eye: 'body', pupil: 'eye', nose: 'body', ear: 'brow', cheek: 'body', tear: 'cheek', low: 'body', lump: 'low', spot: 'low', lip: 'low' }, b7Keymon(false, false), { step: 0.65, shapes: {
  asleep: { map: b7Keymon(true, false), of: (name, at) => at === 2 },
  lips: { map: b7Keymon(true, true), of: (name, at) => at === 6 },
} });

// --- Level caps: Sadge -------------------------------------------------------------------------------------------
// The hood of webbed cloth that Dollface wears, here round a long sad face: brows drawn up in the middle, small wet eyes
// with bags under them, a broad nose, a mouth that turns down at both ends.

const SADGE_HEM = [0, -0.71, 0.34, 0.06, 0.45, -0.66, 0.32, 0.06, 0.82, -0.7, 0.2, 0.07];
const SADGE_V = 0.19, SADGE_F = 1.2;

const sadgeBlock = (x, y, z, ax, v, n) => {
  begin();
  const e = wedge(x, y, z, 0.88, 0.12, 1.42, 0.22, 0.12);
  add(e, 0);
  if (e > 0.5) return;
  const d = disc(x, v - SADGE_V, 0.675, 0.815);
  if (e < 0.12 && d > 0.1 && v > -0.75) {
    const a = max(smooth(0.6, 0.72, ax + 0.12 * smooth(0.2, -0.4, v)), smooth(-0.3, -0.5, v)), u = hypot(ax, 1.1 * min(0, v - 0.05)) - 0.9 * min(0, n);
    const q = sin(u * 27 + 9 * noise(x * 2.3, v * 2.3, n * 1.4, 3)), slit = smooth(0.48, 0.66, noise(x * 6, v * 3.4, n * 4, 8));
    swell(a * smooth(1.12, 0.88, v) * smooth(0, 0.25, z) * (0.05 * q - 0.11 * slit * smooth(0.5, -0.3, q)));
    if (ax > 0.82 - 0.1 * q || (a > 0.5 && q < -0.5)) paint(-1, 4);
    if (slit > 0.6 && q < 0.2 && a > 0.6) paint(-1, 4);
  }
  if (v < -0.36) {
    let c = smax(wedge(x, y, z, 0.95, 0.14, 1.32, 0.4, 0.2), v + 0.62, 0.12);
    if (c < 0.12) { const w = every(x, 5, 0.42), r = hypot(w, v + 0.84); c += 0.07 * smooth(0.17, 0.0, r) + 0.03 * smooth(0.06, 0.0, abs(abs(w) - 0.21 + 0.05 * sin(v * 9 + 9 * x))); }
    add(c, 3);
    melt(tube(ax, v, n, SADGE_HEM), 0.08, 0);
  }
  if (n > -0.1) {
    melt(hypot(d - 0.085, n - 0.22) - 0.08, 0.08, 0);
    carve(max(d, 0.04 - n), 0.03, 0);
  }
};
const sadgeMelt = (d, k) => melt(d * SADGE_F, k * SADGE_F, 1), sadgeCut = (d, k) => carve(d * SADGE_F, k * SADGE_F, 1);

// Eden: the hollows between the folds on the chest are stained dark.
const b7Sadge = (stained) => (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, N = Z * C - y * S;
  sadgeBlock(x, y, z, abs(x), v, N);
  if (stained && material() === 3 && dist() < 0.05) paint(max(disc(every(x, 5, 0.42) - 0.02, v + 0.84, 0.1, 0.3), 0.04 * sin(v * 30 + x * 9)) + 0.05 * (noise(x * 9, v * 6, 1, 3) - 0.5), 6);
  if (dist() > 0.5) return dist() - 0.25;
  if (N > 0) {
    const X = x / SADGE_F, ax = abs(X), w = (v - SADGE_V) / SADGE_F, n = N / SADGE_F;
    add(smax(disc(X, w, 0.55, 0.67), egg(X, w, n + 0.5, 0.92, 1.08, 0.92), 0.12) * 0.95 * SADGE_F, 1);
    // Forehead, sagging cheeks, a long chin.
    sadgeMelt(egg(X, w - 0.46, n - 0.22, 0.36, 0.15, 0.16), 0.14);
    sadgeMelt(egg(ax - 0.37, w + 0.06, n - 0.25, 0.14, 0.26, 0.13), 0.14);
    sadgeMelt(egg(X, w + 0.46, n - 0.28, 0.2, 0.13, 0.16), 0.1);
    sadgeCut(egg(ax - 0.27, w - 0.23, n - 0.54, 0.19, 0.14, 0.2), 0.05);
    // Brows, high in the middle and falling away to the sides.
    sadgeMelt(tube(ax, w, n, [0.1, 0.44, 0.38, 0.05, 0.26, 0.4, 0.39, 0.055, 0.47, 0.24, 0.26, 0.04]), 0.05);
    // Nose, with wide wings.
    sadgeMelt(tube(X, w, n, [0, 0.4, 0.36, 0.05, 0, 0.2, 0.44, 0.065, 0, 0.1, 0.52, 0.095]), 0.04);
    sadgeMelt(ball(ax - 0.14, w - 0.06, n - 0.44, 0.075), 0.02);
    // Eyes under a drooping lid, a bag below.
    add(egg(ax - 0.27, w - 0.23, n - 0.35, 0.12, 0.09, 0.1) * SADGE_F, 2);
    sadgeMelt(smax(egg(ax - 0.27, w - 0.24, n - 0.35, 0.155, 0.12, 0.13), 0.255 - 0.25 * (ax - 0.27) - w, 0.02), 0.01);
    sadgeMelt(tube(ax, w, n, [0.14, 0.13, 0.4, 0.025, 0.28, 0.08, 0.42, 0.045, 0.42, 0.12, 0.3, 0.03]), 0.04);
    // A long upper lip, a mouth like a horseshoe, folds beside it and a lower lip.
    sadgeMelt(egg(X, w + 0.1, n - 0.34, 0.26, 0.11, 0.12), 0.04);
    sadgeMelt(egg(X, w + 0.29, n - 0.4, 0.15, 0.065, 0.09), 0.03);
    const m = min(line(ax, w, 0, -0.2, 0.14, -0.215, 0.022), line(ax, w, 0.14, -0.215, 0.26, -0.35, 0.034)) * SADGE_F;
    if (m < 0.1) sink(m, 0.07, 5, 0.02);
  }
  return dist();
};

model('a152e383', 'Level caps', 'Sadge', 'body face eye chest side mouth stain', { chest: 'body', side: 'body', eye: 'face', mouth: 'face', stain: 'chest' }, b7Sadge(false), { step: 0.5, shapes: {
  eden: { map: b7Sadge(true), step: 0.45, of: (name, at) => at === 4 },
} });

// --- Level caps: Victory -----------------------------------------------------------------------------------------
// A crisp clear key with a hand cast in it, two fingers up. The fingers show a second time through the walls.
// One has clockwork instead: a brass wheel, with a black and a red pointer for the fingers.

// Which way the eye looks on inside the resin, once past the top, the front, the right and the left wall.
const VICTORY_EYE = [0.1496, -0.4836, 0.8624];
const VICTORY_RAYS = [[0, 0, 1], [0, -0.96, 0.28], [0.96, 0, 0.28], [-0.96, 0, 0.28]].map((N) => {
  const c = N[0] * VICTORY_EYE[0] + N[1] * VICTORY_EYE[1] + N[2] * VICTORY_EYE[2], r = 1 / 1.45, k = r * c - sqrt(1 - r * r * (1 - c * c));
  return [0, 1, 2].map((i) => k * N[i] - r * VICTORY_EYE[i]);
});
const VICTORY_LIGHT = [-0.24, 0.2, 0.95];

const victoryHand = (x, y, z) => {
  let d = egg(x + 0.03, y + 0.3, z - 0.58, 0.4, 0.33, 0.18);
  d = smin(d, limb(x, y, z, -0.17, -0.06, 0.6, -0.36, 0.5, 0.62, 0.13, 0.12), 0.05);
  d = smin(d, limb(x, y, z, 0.03, -0.04, 0.6, 0.12, 0.6, 0.62, 0.13, 0.12), 0.04);
  // The other two fingers folded in, the thumb laid across.
  d = min(d, limb(x, y, z, 0.26, 0.02, 0.68, 0.22, -0.2, 0.72, 0.1, 0.1));
  d = min(d, limb(x, y, z, 0.44, -0.06, 0.64, 0.38, -0.24, 0.7, 0.09, 0.09));
  return min(d, limb(x, y, z, -0.3, -0.36, 0.68, 0.12, -0.3, 0.8, 0.13, 0.1));
};
const victoryClock = (x, y, z) => {
  const r = hypot(x, y + 0.22), a = (atan2(y + 0.22, x) / PI + 1) * 2.5, k = (a - floor(a) - 0.5) * 1.257 * r;
  return max(min(abs(r - 0.41) - 0.04 - 0.025 * sin(a * 25), max(r - 0.4, abs(k) - 0.03), r - 0.1), abs(z - 0.62) - 0.04);
};
const victoryLong = (x, y, z) => box((x + 0.2) * 0.951 + (y - 0.27) * 0.309, (y - 0.27) * 0.951 - (x + 0.2) * 0.309, z - 0.68, 0.05, 0.5, 0.03, 0.02);
const victoryShort = (x, y, z) => box((x - 0.11) * 0.934 - (y - 0.1) * 0.358, (y - 0.1) * 0.934 + (x - 0.11) * 0.358, z - 0.7, 0.06, 0.24, 0.03, 0.02);

const victoryKey = (x, y, z) => { begin(); add(cap(x, y, z, 0.74, 0.03, 0.03, 1.12), 0); return dist(); };
const victoryLook = (x, y, z, see) => {
  const a = abs(x), b = abs(y), i = z > 1.0 && max(a, b) < 0.8 ? 0 : b > a ? (y < 0 ? 1 : -1) : x > 0 ? 2 : 3;
  if (i >= 0) see(x, y, z, VICTORY_RAYS[i]);
};
const victoryGlass = (x, y, z) => {
  // The edges stay bright.
  const a = abs(x), b = abs(y), t = 1 - 0.232 * z;
  if (z < 0.05 || (a > t - 0.07 && b > t - 0.07) || (z > 1.0 && max(a, b) > 0.66)) paint(-1, 4);
};

model('1fd41576', 'Level caps', 'Victory', 'body hand light shade edge halo wheel long short', { light: 'hand', shade: 'hand', edge: 'body', halo: 'body', hand: 'body', wheel: 'hand', long: 'hand', short: 'hand' }, (x, y, z) => {
  if (victoryKey(x, y, z) > 0.006) return dist();
  victoryGlass(x, y, z);
  victoryLook(x, y, z, (X, Y, Q, r) => {
    let near = 9;
    for (let i = 0, t = 0.02; i < 30 && t < 1.7; i++) {
      const p = X + r[0] * t, q = Y + r[1] * t, w = Q + r[2] * t, d = victoryHand(p, q, w);
      if (w > 0.4) near = min(near, d);
      if (d < 0.01) {
        const l = (victoryHand(p + 0.03 * VICTORY_LIGHT[0], q + 0.03 * VICTORY_LIGHT[1], w + 0.03 * VICTORY_LIGHT[2]) - d) / 0.03;
        paint(-1, l > 0.86 ? 2 : l > 0.45 ? 1 : 3);
        return;
      }
      if (w < 0) break;
      t += max(d * 0.9, 0.02);
    }
    if (near < 0.06) paint(-1, 5);
  });
  return dist();
}, { step: 0.85, shapes: {
  clock: { of: (name) => name === 'Chronological', map: (x, y, z) => {
    if (victoryKey(x, y, z) > 0.006) return dist();
    victoryGlass(x, y, z);
    victoryLook(x, y, z, (X, Y, Q, r) => {
      const top = r === VICTORY_RAYS[0];
      for (let i = 0, t = 0.02; i < 40 && t < 1.7; i++) {
        const p = X + r[0] * t, q = Y + r[1] * t, w = Q + r[2] * t, a = victoryLong(p, q, w), b = victoryShort(p, q, w), c = victoryClock(p, q, w), d = min(a, b, c);
        if (d < 0.01) { paint(-1, a === d ? 7 : b === d ? 8 : 6); return; }
        if (w < 0.42) { if (top && hypot(p + 0.1, q) < 0.42 + 0.34 * noise(p * 3, q * 3, 1, 3)) paint(-1, 5); return; }
        t += max(d * 0.8, 0.015);
      }
    });
    return dist();
  } },
} });

// --- Zorbcaps: Mr. Frost ------------------------------------------------------------------------------------------
// A snowman's head as a steep soft key, in a bad mood: a fat felt hat pushed to the back, half-moon eyes under a knotted
// brow, a stub of a carrot and a grin full of splinters.

const FROST_EYE = [-0.15, -0.055, 0.16, 0.075, 0.14, -0.04, 0.06, -0.115, -0.06, -0.12];
const FROST_TEETH = [-0.44, 0.1, -0.33, 0.17, -0.21, 0.13, -0.1, 0.19, 0.02, 0.14, 0.13, 0.2, 0.24, 0.15, 0.35, 0.16, 0.45, 0.09];

model('63ab579f', 'Zorbcaps', 'Mr. Frost', 'body hat eye nose mouth tooth', { hat: 'eye', tooth: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.7, 0.26, 1.28, 0.36, 0.26), 0);
  // The hat leans back: h runs up through it.
  const p = y - 0.42, q = z - 1.16, h = p * 0.479 + q * 0.878, w = p * 0.878 - q * 0.479, r = hypot(x, w);
  add(smax(r - 0.8 - 0.015 * sin(atan2(w, x) * 3 + 1), abs(h + 0.02) - 0.17, 0.18), 1);
  add(smax(r - 0.63 + 0.06 * h, abs(h - 0.32) - 0.26, 0.2), 1);
  if (n > 0) {
    // Brow: two rolls that meet over the nose.
    melt(tube(ax, v, n, [0.08, 0.0, 0.36, 0.05, 0.1, 0.13, 0.35, 0.08, 0.3, 0.12, 0.32, 0.06, 0.54, 0.16, 0.25, 0.04]), 0.05, 0);
    const e = poly(ax - 0.33, v + 0.08, FROST_EYE) - 0.02;
    if (e < 0.12) { sink(e - 0.01, 0.04, 0, 0.02); add(smax(e, abs(n - 0.34) - 0.06, 0.05), 2); }
    // Mouth: flat above, round below, its corners pulled up.
    const t = v + 0.39 - 0.16 * x * x, m = smax(disc(x, t, 0.63, 0.4), t, 0.03);
    if (m < 0.1) {
      sink(m, 0.13, 4, 0.03);
      for (let i = 0; i < FROST_TEETH.length; i += 2) {
        const a = FROST_TEETH[i], b = FROST_TEETH[i + 1];
        add(limb(x, t, n, a, 0.0, 0.3, a + 0.02, -b, 0.31, 0.06, 0.02), 5);
        add(limb(x, t, n, a + 0.05, -0.4 * sqrt(max(0, 1 - (a / 0.62) ** 2)), 0.27, a + 0.05, -0.4 * sqrt(max(0, 1 - (a / 0.62) ** 2)) + 0.13, 0.3, 0.055, 0.02), 5);
      }
    }
    add(limb(x, v, n, 0, -0.2, 0.36, 0.02, -0.3, 0.64, 0.12, 0.05), 3);
  }
  return dist();
}, { step: 0.65 });

// --- Zorbcaps: SantaSkull -----------------------------------------------------------------------------------------
// An old brown skull without its lower jaw, hung on the front of a plain block, in a Santa hat with a broad white band.
// The end of the hat falls down on the right.

model('4b04675c', 'Zorbcaps', 'SantaSkull', 'body hat band skull hole tooth', { hat: 'body', hole: 'skull', tooth: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.06, 1.1, 0.06, 0.08), 0);
  if (dist() > 1) return dist() - 0.5;
  // Hat, band and the long end.
  add(egg(x + 0.02, v - 0.72, n - 0.06, 0.86, 0.56, 0.62), 1);
  melt(tube(x, v, n, [0.3, 1.0, 0.2, 0.2, 0.72, 0.82, 0.16, 0.2, 0.92, 0.45, 0.1, 0.16, 0.97, 0.06, 0.1, 0.12, 0.96, -0.08, 0.1, 0.09]), 0.05, 1);
  carve(tube(x, v, n, [-0.12, 1.02, 0.56, 0.02, 0.12, 1.08, 0.52, 0.035, 0.42, 0.98, 0.52, 0.03, 0.6, 0.78, 0.5, 0.015]), 0.04, 1);
  add(smax(egg(x, v - 0.4, n - 0.0, 0.98, 0.95, 0.76), abs(v - 0.46 + 0.05 * x * x) - 0.29, 0.16), 2);
  if (dist() < 0.04 && material() === 2) swell(0.018 * noise(x * 2.4, v * 13, n * 3, 4));
  if (n > -0.3) {
    // Skull: a heavy brow, wide slanting sockets, cheekbones out to the sides, a snout and the upper teeth.
    add(egg(x, v + 0.1, n - 0.1, 0.9, 0.5, 0.49), 3);
    melt(tube(ax, v, n, [0, 0.03, 0.58, 0.09, 0.38, 0.11, 0.54, 0.1, 0.78, 0.02, 0.36, 0.1]), 0.06, 3);
    melt(egg(ax - 0.66, v + 0.36, n - 0.28, 0.25, 0.17, 0.2), 0.1, 3);
    melt(box(x, v + 0.66, n - 0.28, 0.5, 0.2, 0.22, 0.12), 0.1, 3);
    carve(egg((ax - 0.46) * 0.97 - (v + 0.13) * 0.24, (v + 0.13) * 0.97 + (ax - 0.46) * 0.24, n - 0.62, 0.35, 0.175, 0.28), 0.03, 4);
    add(egg(ax - 0.47, v + 0.17, n - 0.38, 0.2, 0.075, 0.08), 3);
    // The snout, cut off from the cheeks by a dark line.
    carve(max(abs(poly(ax, v, [-0.3, -0.1, 0.07, -0.1, 0.26, -0.48, 0.2, -0.57, -0.3, -0.57]) - 0.02) - 0.035, 0.42 - n), 0.02, 4);
    add(smax(poly(ax, v, [-0.3, -0.08, 0.06, -0.08, 0.23, -0.48, 0.17, -0.55, -0.3, -0.55]), n - 0.63 + 0.5 * x * x, 0.1), 3);
    carve(egg(ax - 0.085, v + 0.43, n - 0.62, 0.045, 0.1, 0.12), 0.02, 4);
    carve(max(rect(x, v + 0.74, 0.4, 0.035, 0.02), 0.4 - n), 0.02, 4);
    if (v < -0.6) add(box(every(x, 7, 0.13), v + 0.82 + 0.03 * sin(x * 21), n - 0.4 + 0.3 * x * x, 0.052, 0.085, 0.07, 0.03), 5);
    if (dist() < 0.05 && material() === 3) swell(0.03 * (noise(x * 7, v * 7, n * 7, 6) - 0.5));
  }
  return dist();
}, { step: 0.6 });

// --- Zorbcaps: Gart ------------------------------------------------------------------------------------------------
// A dark dome with a bead for every eye, two large and four small, and a wide crease of a smile with two fangs standing up in it.

const GART_BEADS = [-0.04, 0.32, 0.67, 0.1, -0.78, 0.26, 0.42, 0.085, -0.15, 0.82, 0.15, 0.095, 0.64, 0.4, 0.42, 0.08];

model('31aceda4', 'Zorbcaps', 'Gart', 'body eye fang crease', { fang: 'eye', crease: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.12, 0, 1.5), egg(x, y - 0.04, z, 1.36, 1.38, 1.34), 0.12), 0);
  const dome = dist();
  if (dome > 0.4) return dome - 0.2;
  if (n > 0) {
    // The smile, with a soft lip below it.
    const f = v + 0.66 - 0.5 * x * x - 0.04 * x;
    if (abs(f) < 0.3) { melt(smax(hypot(f + 0.11, dome) - 0.085, ax - 0.9, 0.1), 0.06, 0); carve(smax(hypot(f, dome) - 0.07, ax - 0.93, 0.05), 0.03, 3); }
    for (const i of [-0.31, 0.26]) if (hypot(x - i, v + 0.55) < 0.3) { const u = v + 0.67; add(smax(smax(abs(x - i) - 0.095 + 0.42 * u, abs(dome - 0.03) - 0.08 + 0.2 * u, 0.04), -u, 0.03) * 0.85, 2); }
    // Every bead sits in a small dent.
    const e = hypot(ax - 0.46, v + 0.08);
    if (e < 0.4) { carve(hypot(e, dome - 0.06) - 0.23, 0.05, 0); add(hypot(e, dome - 0.06) - 0.205, 1); }
    for (let i = 0; i < GART_BEADS.length; i += 4) add(ball(x - GART_BEADS[i], v - GART_BEADS[i + 1], n - GART_BEADS[i + 2], GART_BEADS[i + 3]), 1);
  }
  return dist();
}, { step: 0.6 });

// --- Zorbcaps: Toaster -----------------------------------------------------------------------------------------------
// A dented toaster on a wooden foot: two slots in the top, a lever on one side, a knob on the other, a sheet of paper taped to the
// front. Two slices of toast with faces lean against its front corners, one pleased and one not.

const TOASTER_SHEET = [-0.5, 0.52, -0.3, 0.56, -0.12, 0.62, 0.02, 0.6, 0.08, 0.68, 0.36, 0.76, 0.38, 0.6, 0.5, 0.56, 0.42, 0.1, 0.1, 0.02, -0.32, -0.02, -0.38, 0.2, -0.48, 0.24];

const toasterSlice = (u, p, q, glad) => {
  const au = abs(u), a = (d, m) => add(d * 1.15, m), c = (d) => carve(d * 1.15, 0.01, 5);
  if (hypot(u, p - 0.4, q) > 0.9) return a(hypot(u, p - 0.4, q) - 0.7, 6);
  a(smax(smin(rect(u, p - 0.28, 0.31, 0.29, 0.12), disc(au - 0.165, p - 0.62, 0.155, 0.15), 0.05), abs(q) - 0.1, 0.08), 6);
  if (q < 0) return;
  // Round eyes under heavy lids.
  a(egg(au - 0.125, p - 0.33, q - 0.1, 0.1, 0.1, 0.08), 4);
  a(limb(au, p, q, 0.02, 0.4, 0.13, 0.26, 0.42, 0.1, 0.055, 0.045), 6);
  if (glad) {
    a(egg(u, p - 0.23, q - 0.13, 0.08, 0.055, 0.05), 6);
    c(ball(au - 0.035, p - 0.23, q - 0.18, 0.022));
    c(max(abs(p - 0.09 - 1.3 * u * u) - 0.026, au - 0.24, 0.05 - q));
  } else {
    a(limb(u, p, q, 0, 0.36, 0.12, 0, 0.22, 0.15, 0.03, 0.05), 6);
    c(max(abs(p - 0.14 + 1.3 * u * u) - 0.026, au - 0.2, 0.05 - q));
  }
};

model('3652334b', 'Zorbcaps', 'Toaster', 'body wood sign tape eye dark toast', { sign: 'body', tape: 'body', dark: 'body', toast: 'body' }, (x, y, z) => {
  const ax = abs(x), t = clamp((z - 0.3) / 1.4), wx = 0.95 - 0.2 * t, front = -0.8 + 0.42 * t, back = 0.92 - 0.24 * t, my = (front + back) / 2, wy = (back - front) / 2;
  begin();
  // The wooden foot.
  add(slab(rect(x, y - 0.05, 0.98, 0.9, 0.04), z, -0.2, 0.34, 0.03), 1);
  if (dist() < 0.05) swell(0.03 * (noise(x * 2 + 4 * (abs(y) > 0.8 ? 0 : 1), y * 2, z * 22, 3) - 0.6));
  add(smax(rect(x, y - my, wx, wy, 0.07) * 0.95, max(0.3 - z, z - 1.68), 0.05), 0);
  // The lid and the slots, each with a rim.
  if (z > 1.2) {
    add(box(x, y - 0.15, z - 1.7, 0.68, 0.49, 0.06, 0.03), 0);
    const s = rect(x, abs(y - 0.15) - 0.22, 0.5, 0.105, 0.03);
    add(smax(abs(s - 0.03) - 0.03, abs(z - 1.74) - 0.07, 0.03), 0);
    carve(max(s, 1.42 - z), 0.02, 5);
  }
  // Lever and knob.
  if (x < -0.6) { carve(box(x + 0.84, y - 0.1, z - 0.95, 0.1, 0.035, 0.3), 0.01, 5); add(box(x + 0.95, y - 0.1, z - 1.12, 0.14, 0.12, 0.07, 0.03), 0); }
  if (x > 0.5) { const q = y - front - 0.12; add(box(x - 0.86, q, z - 1.2, 0.1, 0.1, 0.11, 0.02), 0); carve(max(hypot(x - 0.88, z - 1.2) - 0.035, q), 0.01, 5); }
  if (y < 0.1) {
    // The sheet, with tape over two corners.
    const X = x / 1.12, W = (z - 0.78) / 0.98;
    const f = (front - y) * 0.96;
    if (abs(f) < 0.2 && z > 0.4) {
      add(smax(poly(X / 1.12, W, TOASTER_SHEET) * 0.95, abs(f) - 0.035, 0.015), 2);
      add(max(line(X, W, -0.7, 0.36, -0.52, 0.7, 0.06), abs(f) - 0.065), 3);
      add(max(line(X, W, 0.52, 0.2, 0.68, 0.56, 0.05), abs(f) - 0.065), 3);
    }
    // The slices lean back a little.
    if (z < 1.2) for (const i of [-1, 1]) {
      const Y = y + 1.0, K = z - 0.03, p = Y * 0.5 + K * 0.866, q = K * 0.5 - Y * 0.866;
      toasterSlice((x - 0.64 * i) / 1.18, p / 1.18, q / 1.18, i < 0);
    }
  }
  return dist();
}, { step: 0.7 });

// --- ARKEYS: 00.Signature Series ------------------------------------------------------------------------------------
// Four sculpts under one name. Two are troopers' helmets lying on a block of panels: the old one in bare iron, and one
// with a skull worked into its face plate, scrolls cut into its dome and smoky clear tubes. The other two are plain keys built
// up out of hull plates, a low one and a tall one.

const signaturePlates = (d, x, y, z, top, f = 5.2) => {
  if (d > 0.12) return d;
  const p = abs(x) > abs(y) && !top ? y : x, q = top ? y : z, j = floor(q * f + 0.3), k = p * f * 0.5 + 0.37 * j, i = floor(k);
  const e = max(abs(k - i - 0.5) * 2 - 0.84, (abs(q * f + 0.3 - j - 0.5) * 2 - 0.7) * 0.6);
  return d - 0.055 * (0.35 + noise(i * 5.7, j * 3.9, 1, 4)) * smooth(0.12, -0.08, e);
};
const SIGNATURE_LENS = [0.1, 0.42, 0.66, 0.46, 0.64, 0.22, 0.44, 0.08, 0.17, 0.24];

const signatureHelmet = (x, y, z, skull) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, tubes = skull ? 7 : 0;
  begin();
  add(signaturePlates(smax(cap(x, y, z, 0.93, 0.02, 0, 1.12), n - 0.02, 0.05), x, y, z, z > 1.05 || n > -0.04), 1);
  if (n < -0.5) return dist();
  // Dome, face, and the tubes that run down the cheeks.
  add(egg(x, v - 0.52, n - 0.04, 0.75, 0.6, 0.7), 0);
  if (skull && v > 0.6 && dist() < 0.05) {
    // Scrolls, the same on both sides.
    const s = sin(ax * 15 + 3 * sin(v * 9)) + sin(v * 17 + 4 * sin(ax * 7 + 1));
    if (abs(s) < 0.42) { swell(-0.02); paint(-1, 8); }
  }
  melt(egg(x, v + 0.02, n - 0.02, 0.76, 0.66, 0.6), 0.05, 0);
  melt(limb(ax, v, n, 0.74, 0.32, 0.0, 0.77, 0.02, 0.0, 0.09, 0.12), 0.04, tubes);
  melt(tube(ax, v, n, [0.72, 0.0, 0.12, 0.13, 0.8, -0.3, 0.2, 0.2, 0.76, -0.56, 0.28, 0.2, 0.56, -0.8, 0.42, 0.2]), 0.07, tubes);
  if (n > 0) {
    melt(limb(x, v, n, 0, 0.3, 0.44, 0, -0.1, 0.58, 0.14, 0.15), 0.14, 0);
    melt(egg(ax - 0.34, v + 0.06, n - 0.3, 0.32, 0.26, 0.28), 0.12, 0);
    melt(egg(ax - 0.3, v + 0.5, n - 0.3, 0.44, 0.38, 0.36), 0.14, 0);
    melt(limb(x, v, n, 0, -0.24, 0.52, 0, -0.44, 0.56, 0.15, 0.14), 0.12, 0);
    sink(poly(ax, v, SIGNATURE_LENS), 0.06, 2, 0.02);
    // Round filters.
    add(limb(ax, v, n, 0.46, -0.84, 0.5, 0.47, -0.88, 0.72, 0.225, 0.2), tubes);
    carve(max(hypot(ax - 0.47, v + 0.87) - 0.125, 0.78 - n), 0.03, 6);
    add(ball(ax - 0.47, v + 0.87, n - 0.78, 0.07), 6);
    if (skull) {
      // The nose hole, long rows of teeth down to the chin, hollows beside them.
      sink(poly(ax, v, [-0.1, 0.2, 0.06, 0.18, 0.18, -0.08, 0.1, -0.1, 0.02, -0.02, -0.1, -0.02]), 0.13, 2, 0.02);
      sink(poly(ax, v, [0.36, -0.06, 0.62, -0.1, 0.56, -0.34, 0.4, -0.42]), 0.07, 2, 0.03);
      if (ax < 0.4 && v < -0.12 && v > -1) {
        const w = 0.29 + 0.05 * (v + 0.5);
        sink(max(min(abs(every(x, 3, 0.15)) - 0.02, abs(v + 0.5) - 0.024), rect(x, v + 0.52, w, 0.33, 0.04)), 0.045, 8, 0.02);
        sink(max(abs(ax - w) - 0.02, abs(v + 0.52) - 0.3), 0.045, 8, 0.02);
      }
    } else {
      // The frown, with teeth in it, and the cone between the filters.
      const m = min(line(ax, v, 0, -0.15, 0.12, -0.17, 0.052), line(ax, v, 0.12, -0.17, 0.34, -0.34, 0.052), line(ax, v, 0.34, -0.34, 0.55, -0.44, 0.04));
      sink(max(m, 0.024 - abs(abs(ax - 0.19) - 0.09), 0.045 - ax), 0.08, 4, 0.02);
      const g = poly(ax, v, [0, -0.52, 0.09, -0.56, 0.25, -1.04, 0.25, -1.3, 0, -1.3]);
      if (g < 0.1) { carve(max(g, 0.3 - n), 0.05, 4); add(egg(x, v + 0.82, n - 0.24, 0.23, 0.26, 0.2 + 0.014 * sin(x * 52)), 4); }
    }
  }
  const h = v - 0.47 - 0.16 * x * x;
  add(smax(egg(x, v - 0.52, n - 0.04, 0.765, 0.615, 0.725), abs(h) - 0.05, 0.02), 3);
  add(smax(egg(x, v - 0.52, n - 0.04, 0.785, 0.635, 0.74), abs(h - 0.1) - 0.05, 0.05), 0);
  if (n > 0) {
    const g = max(abs(ax - 0.74) - 0.085, abs(every(v + 0.4 + 0.25 * (ax - 0.8), 5, 0.075)) - 0.02);
    if (g < 0.05 && dist() < 0.05) { sink(g, 0.03, 5, 0.02); }
  }
  return dist();
};

// Plates on the top of the two keys: left, front, right, back, height.
const SIGNATURE_LOW = [
  [-0.72, 0.38, -0.37, 0.73, 0.05], [-0.5, 0.3, -0.37, 0.6, 0.05], [-0.68, 0.09, -0.34, 0.42, 0.02], [-0.33, 0.06, -0.18, 0.73, 0.08], [-0.06, 0.29, 0.03, 0.76, 0.03], [0.03, 0.47, 0.18, 0.76, 0.065],
  [0.3, 0.35, 0.65, 0.76, 0.09], [0.02, 0.12, 0.3, 0.47, 0.04], [0.3, 0.1, 0.46, 0.35, 0.035], [0.46, 0.06, 0.74, 0.32, 0.055], [-0.71, -0.7, -0.43, 0.08, 0.09], [-0.43, -0.29, -0.12, 0.0, 0.035],
  [-0.42, -0.72, -0.04, -0.29, 0.07], [-0.12, -0.13, 0.14, 0.12, 0.06], [0.14, -0.38, 0.3, 0.09, 0.025], [0.3, -0.47, 0.74, -0.18, 0.06], [0.44, -0.72, 0.73, -0.45, 0.085], [-0.04, -0.72, 0.29, -0.13, 0.045],
];
const SIGNATURE_TALL = [
  [-0.74, -0.74, -0.31, -0.36, 0.08], [-0.53, -0.27, -0.35, -0.06, 0.06], [-0.74, -0.31, -0.53, 0.17, 0.05], [-0.7, 0.2, -0.31, 0.74, 0.07], [-0.7, 0.46, -0.44, 0.74, 0.11], [-0.15, -0.05, 0.08, 0.17, 0.05],
  [-0.12, -0.74, 0.0, -0.1, 0.07], [0.0, -0.74, 0.18, -0.21, 0.03], [0.04, 0.34, 0.4, 0.74, 0.06], [0.42, -0.02, 0.74, 0.74, 0.09], [0.18, -0.74, 0.74, -0.06, 0.075], [-0.3, -0.74, -0.12, -0.29, 0.02], [0.1, -0.06, 0.4, 0.32, 0.025],
];
const signatureKey = (x, y, z, plates, h, slope) => {
  begin();
  const e = cap(x, y, z, 0.8, 0.02, 0, h + 0.2), roof = z - h - slope * y;
  add(roof > -0.12 ? smax(e, roof, 0.05) : signaturePlates(smax(e, roof, 0.05), x, y, z, false, 3.6), 0);
  if (roof > -0.3 && dist() < 0.3) for (const [a, b, c, d, t] of plates) add(smax(rect(x - (a + c) / 2, y - 0.02 - (b + d) / 2, (c - a) / 2 + 0.004, (d - b) / 2 + 0.004, 0.01), max(roof - 0.75 * t, -roof - 0.2), 0.015) * 0.95, 0);
  return dist();
};

model('61b45023', 'ARKEYS', '00.Signature Series', 'body base eye band mouth vent filter tube scroll', { base: 'body', eye: 'body', band: 'body', mouth: 'body', vent: 'tube', filter: 'mouth', tube: 'body', scroll: 'body' }, (x, y, z) => signatureHelmet(x, y, z, false), { step: 0.6, shapes: {
  pioneer: { map: (x, y, z) => signatureHelmet(x, y, z, true), of: (name) => name === 'ST-04 Pioneer' },
  low: { map: (x, y, z) => signatureKey(x, y, z, SIGNATURE_LOW, 0.92, 0.08), of: (name) => name === 'R4-GAL Metal Cast' },
  tall: { map: (x, y, z) => signatureKey(x, y, z, SIGNATURE_TALL, 1.12, -0.06), of: (name) => name === 'R1-GAL Metal Cast' },
} });
