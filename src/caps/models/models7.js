// The second half of the 40 begun in models6.js.

import './models5.js';
import { cord } from './models6.js';
import {
    begin, add, melt, carve, paint, swell, dist, material, smax, smin, clamp, smooth,
  ball, egg, box, limb, disc, rect, line, poly, slab, cap, tube, unrollY, scales,
} from '../../render/sdf.js';
import { every, square, roundEar, bones, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model, MORE, C, S, wedge } from './models2.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

// --- Keycat: Balo -------------------------------------------------------------------------
// A shiba in a space helmet, napping its way to orbit. The glass dome is nearly as wide as
// the key; stubby ears show behind its rim and a name plate sits under it.

model('432ab855', 'Keycat', 'Balo', 'body ring face muzzle nose eye ear badge pad', { ring: 'body', muzzle: 'face', ear: 'body', badge: 'body', pad: 'badge' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.16, 1.24, 0.2, 0.2), rect(x, v + 1.1, 1.01, 2.0, 0.8), 0.12), 0);
  add(egg(ax - 0.96, every(y + 0.05, 3, 0.3), z - 0.5, 0.07, 0.11, 0.1), 8);
  add(limb(ax, v, n, 0.6, 0.6, 0.06, 0.8, 0.88, 0.08, 0.26, 0.13), 6);
  const w = v - 0.02, q = rect(x, w, 0.83, 0.81, 0.64);
  add(slab(q - 0.07, n, -0.6, 0.26, 0.08), 0);
  if (n > -0.2) {
    add(hypot(q, n - 0.27) - 0.068, 1);
    // The dome: dark above, pale from the cheeks down.
    add(egg(x, w, n - 0.14, 0.81, 0.79, 0.44), 2);
    paint(max(q + 0.07, w + 0.2 - 0.5 * max(0, ax - 0.36)), 3);
    add(egg(ax - 0.5, w + 0.22, n - 0.42, 0.14, 0.09, 0.07), 3);
    melt(egg(x, w + 0.4, n - 0.47, 0.27, 0.22, 0.18), 0.06, 3);
    add(egg(x, w + 0.31, n - 0.62, 0.125, 0.085, 0.06), 4);
    add(egg(x, w + 0.54, n - 0.56, 0.07, 0.06, 0.05), 4);
    // Eyes squeezed shut, spots for eyebrows.
    add(tube(ax, w, n, [0.24, -0.06, 0.55, 0.022, 0.35, 0.02, 0.53, 0.036, 0.48, 0.05, 0.48, 0.022]), 5);
    add(egg(ax - 0.2, w - 0.3, n - 0.52, 0.065, 0.05, 0.03), 3);
    add(slab(rect(x, v + 0.93, 0.21, 0.095, 0.04), n, 0.1, 0.4, 0.03), 7);
  }
  return dist();
}, { defaults: { eye: '#26242a', muzzle: '#f0ece8' } });

// --- Navacaps: Taka ---------------------------------------------------------------------------
// An eagle's face as a rounded square, looking straight up at you: in the middle a big smooth beak with two nostrils
// and a hooked tip, at both sides of its root an angry eye deep under a brow. Fine feathers are combed outwards from the
// beak on all sides and down to the desk; three thick tufts lie from the forehead over the back edge.

const TAKA_BEAK = [-0.5, 0.14, 0.08, 0.13, 0.22, 0.02, 0.35, -0.2, 0.3, -0.38, 0.16, -0.62, 0.05, -0.8, -0.5, -0.84];
/** Strands combed along r, n round the cap, each with a ragged end where the next begins. 0..1. */
const takaDown = (a, r, n) => {
  const u = ((a + 0.014 * sin(r * 8 + a * 9)) / (2 * PI)) * n, i = round(u), f = u - i, h = sin(((i + n) % n) * 12.9898) * 437.58, w = r * 1.7 + h - floor(h), g = w - floor(w);
  return (1 - 3.4 * f * f) * (0.4 + 0.6 * g);
};
/** A tuft on the skin at distance b: s runs along it towards the back, t across. */
const takaTuft = (s, t, b) => smax(max(abs(s) - 0.34 - 0.05 * sin(t * 50), abs(t) - 0.15 - 0.1 * s), b - 0.2 + 0.045 * abs(sin(t * 28)) + 0.6 * s * s, 0.05);

model('43bc8ff5', 'Navacaps', 'Taka', 'body beak eye crest', { crest: 'beak', eye: 'beak' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.92, 0.2, 0, 0.94), 0);
  melt(egg(x, y + 0.04, z - 0.8, 0.82, 0.82, 0.36), 0.14, 0);
  const b = dist();
  if (b > 0.6) return b - 0.45;
  if (z > 0.7) {
    // Brows from the root of the beak up to the corners, a softer fold under each eye.
    melt(tube(ax, y, z, [0.1, 0.0, 1.24, 0.09, 0.4, 0.24, 1.22, 0.12, 0.76, 0.46, 1.02, 0.09]), 0.06, 0);
    melt(tube(ax, y, z, [0.34, -0.2, 1.08, 0.06, 0.62, -0.14, 1.06, 0.09, 0.84, 0.1, 0.98, 0.07]), 0.05, 0);
  }
  if (dist() < 0.1) {
    const r = hypot(x, y + 0.14), a = atan2(x, -0.14 - y);
    swell(0.045 * takaDown(a, r + 1.2 * max(0, 0.95 - z), 44) * smooth(0.25, 0.6, r));
  }
  if (z > 0.7) {
    const p = (ax - 0.5) * 0.84 + (y - 0.05) * 0.54, q = (y - 0.05) * 0.84 - (ax - 0.5) * 0.54;
    carve(egg(p, q, z - 1.2, 0.21, 0.13, 0.14), 0.04, 0);
    add(egg(p + 0.02, q, z - 1.1, 0.155, 0.115, 0.1), 2);
    // The tufts, combed lengthwise.
    add(min(takaTuft((y - 0.66) * 0.99 + (ax - 0.4) * 0.14, (ax - 0.4) * 0.99 - (y - 0.66) * 0.14, b), takaTuft(y - 0.44, x, b)), 3);
    // Beak: a shield seen from above, arched from root to tip.
    const roof = z - 1.51 + 1.5 * (y + 0.24) ** 2 + 0.3 * hypot(ax, 0.1) + 1.2 * ax * ax;
    add(smax(poly(ax, y, TAKA_BEAK), roof * 0.62, 0.12), 1);
    carve(ball(ax - 0.1, y + 0.02, z - 1.41, 0.05), 0.02, 1);
  }
  return dist();
}, { step: 0.7, defaults: { beak: '#3a3630', eye: '#e8b830' } });

// --- DeagCaps: Miru -------------------------------------------------------------------------------
// Something round in a hood: a glossy dome of a face, broad at the chin, bulges out of an opening shaped like a
// gumdrop, under a rim that stands out over the brow. Two stubby horns at the back corners. The hems come round as
// sleeves and are tied under the chin by two hooked fingers; a cord follows the edge of the cloth, which lifts off
// the key towards the front. Dots for eyes and a mouth like a little roof.

const MIRU = [-0.44, -0.2, 0.44, -0.2, 0.17, 0.48, -0.17, 0.48];

model('d01fc5c8', 'DeagCaps', 'Miru', 'body face ear hand trim dot base', { ear: 'body', hand: 'body', trim: 'body', face: 'body', dot: 'ink', base: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const key = cap(x, y, z, 0.86, 0.12, 0, 0.9), hem = z + 0.21 * (y - 0.12);
  if (key > 1.1) return key - 0.7;
  add(smax(key, hem - 0.1, 0.05), 6);
  // The cloth hangs a little proud of the key; its edge rises towards the front.
  const cloth = smax(wedge(x, y, z, 0.9, 0.3, 1.16, 0.26, 0.24), hypot(x * 0.74, y * 0.74, z * 0.6) - 0.98, 0.16) - 0.035;
  add(smax(cloth, 0.02 - hem, 0.04), 0);
  add(hypot(cloth - 0.02, hem - 0.035) - 0.06, 4);
  melt(limb(ax, y, z, 0.58, 0.58, 0.98, 0.84, 0.74, 1.38, 0.29, 0.1), 0.12, 0);
  paint(ball(ax - 0.85, y - 0.75, z - 1.42, 0.27), 2);
  if (n > -1) {
    const q = poly(x, v, MIRU) - 0.36;
    if (q < 0.5) {
      melt(smax(q - 0.1, abs(n - 0.02) - 0.3, 0.2), 0.1, 0);
      carve(max(q + 0.02, 0.1 - n), 0.05, 0);
      melt(hypot(q - 0.05, n - 0.31 - 0.14 * clamp(v + 0.3)) - 0.09, 0.08, 0);
      const f = smax(egg(x, v + 0.12, n - 0.02, 0.94, 1.02, 0.64), q + 0.025, 0.2);
      add(f, 1);
      // Eyes and mouth lie on the dome.
      if (f < 0.1) paint(min(hypot(ax - 0.4, v - 0.08) - 0.115, line(ax, v, 0, 0.0, 0.14, -0.11, 0.04)), 5);
    }
    if (n < 0 || v > 0) return dist();
    // Sleeves, folded once along their length, meeting in a cleft under the chin.
    melt(tube(ax, v, n, [0.9, -0.24, 0.2, 0.1, 0.8, -0.58, 0.34, 0.13, 0.44, -0.69, 0.46, 0.13, 0.13, -0.68, 0.5, 0.1]), 0.03, 0);
    melt(tube(ax, v, n, [0.92, -0.5, 0.14, 0.06, 0.5, -0.76, 0.42, 0.075, 0.14, -0.755, 0.48, 0.065]), 0.02, 0);
    add(min(tube(x, v, n, [-0.26, -0.74, 0.58, 0.05, -0.1, -0.83, 0.64, 0.055, 0.14, -0.81, 0.64, 0.05, 0.24, -0.73, 0.58, 0.045]), tube(x, v, n, [0.28, -0.82, 0.52, 0.05, 0.12, -0.94, 0.56, 0.055, -0.1, -0.94, 0.56, 0.05, -0.24, -0.86, 0.52, 0.045])), 3);
  }
  return dist();
}, { step: 0.75, defaults: { dot: '#1f1c20' } });

// --- Hunger Work Studio: Slo-Fi -----------------------------------------------------------------------
// Half sloth, half roadie, entirely relaxed: one round head on a plain key, a broad snout over a smile
// that runs from cheek to cheek, hair combed from a parting over eyes set far apart, and a beard that
// hangs over the skirt in points. A padded headphone band goes over the crown, cups on both ears.

model('7c235398', 'Hunger Work Studio', 'Slo-Fi', 'body fur face eye nose phones', { fur: 'body', face: 'fur', eye: 'face', nose: 'face', phones: 'fur' }, (x, y, z) => {
  const ax = abs(x), v = y * 0.54 + (z - 0.6) * 0.84, n = (z - 0.6) * 0.54 - y * 0.84;
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0, 0.8), 0);
  if (dist() > 1.2) return dist() - 1;
  // Beard and back hair hang straight and thin out in points on the skirt.
  const turn = atan2(y, x), hang = 0.03 * sin(turn * 20 + 1.6 * sin(z * 6)) * (1 - 0.7 * clamp(-y * 2) * clamp(1.4 - 2.4 * ax) * clamp((z - 0.6) * 4));
  const hem = z - 0.36 + 0.12 * clamp(-y - 0.5) - 0.2 * abs(sin(turn * 9 + 0.5));
  if (hem > 0 && dist() < 0.2) { swell(0.07 * clamp(hem * 7) + hang); paint(-1, 1); }
  melt(egg(x, y + 0.34, z - 0.62, 0.82, 0.45, 0.4) - hang, 0.08, 1);
    // The head. Its hair lies in arcs round the face, and falls straight behind the band.
  const nape = clamp(y * 4 - 0.6), arc = 0.026 * (sin(hypot(x + 0.08, v - 0.24) * 26 + 1.3 * sin(x * 5)) * (1 - nape) + sin(turn * 20 + 1.6 * sin(z * 6)) * nape);
  melt(egg(x, y - 0.18, z - 0.98, 0.88, 0.78, 0.7) - arc, 0.05, 1);
  if (dist() > 0.5) return dist() - 0.38;
  if (n > 0) {
    // Lower lip and chin sit back under the snout, which ends along the smile.
    const grin = 0.6 * ax * ax + 0.04;
    add(egg(x, v - 0.1, n - 0.36, 0.7, 0.36, 0.44), 2);
    melt(tube(ax, v, n, [0, -0.08, 0.8, 0.085, 0.3, -0.01, 0.74, 0.08, 0.56, 0.14, 0.58, 0.065, 0.72, 0.3, 0.42, 0.06]), 0.06, 2);
    add(smax(egg(x, v - 0.32, n - 0.4, 0.8, 0.46, 0.56), grin - v, 0.04), 2);
    melt(smax(limb(x, v, n, 0, 0.72, 0.72, 0, 0.27, 0.84, 0.16, 0.19), grin + 0.02 - v, 0.05), 0.14, 2);
    add(egg(x, v - 0.24, n - 1.0, 0.22, 0.13, 0.1), 4);
    carve(egg(ax - 0.095, v - 0.2, n - 1.08, 0.045, 0.07, 0.07), 0.015, 4);
    // Eyes in deep lids beside the bridge of the nose.
    carve(ball(ax - 0.47, v - 0.56, n - 0.86, 0.18), 0.05, 2);
    add(ball(ax - 0.47, v - 0.54, n - 0.73, 0.14), 3);
    // Locks from the parting over the brows and down past the cheeks.
    melt(tube(ax, v, n, [0.06, 0.85, 0.69, 0.11, 0.42, 0.79, 0.67, 0.13, 0.72, 0.62, 0.46, 0.15, 0.82, 0.3, 0.26, 0.16, 0.8, -0.08, 0.26, 0.12]) - arc, 0.1, 1);
    melt(limb(x, v, n, -0.2, 0.98, 0.48, -0.26, 0.78, 0.76, 0.1, 0.07), 0.05, 1);
  }
  // Headphones: cups under the hair, a grooved arm on each side, a fat pad across the crown.
  const p = (y - 0.1) * 0.36 + (z - 0.95) * 0.93, q = (y - 0.1) * 0.93 - (z - 0.95) * 0.36, hoop = disc(x, p, 0.96, 0.74);
  add(egg(ax - 0.9, p, q, 0.15, 0.27, 0.27) + 0.02 * sin(hypot(p, q) * 36), 5);
  if (p > 0) add(hypot(hoop, abs(q) - 0.055) - 0.05, 5);
  add(smax(box(hoop, q, 0, 0.12, 0.2, 1, 0.1), ax - 0.5, 0.12), 5);
  return dist();
}, { step: 0.6 });

// --- Hunger Work Studio: Switch Doctor --------------------------------------------------------------------
// A face like a quarry, set in one: painted eyes and closed lips crowd the brow, the rest is chin.
// Loops for ears, a knob on the crown, rubble all round.

model('de3850ae', 'Hunger Work Studio', 'Switch Doctor', 'body face mask lip eye', { face: 'body', mask: 'body', lip: 'mask', eye: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const rock = noise(round(x * 5) * 0.7, round(y * 5) * 0.7, round(z * 5) * 0.7, 4);
  add(wedge(x, y, z, 0.94, 0.08, 0.84, 0.08, 0.08) - 0.05 * noise(x * 5, y * 5, z * 5, 6) - 0.03 * rock, 0);
  add(hypot(hypot(ax - 0.84, (v - 0.1) * 0.8) - 0.12, n - 0.08) - 0.055, 1);
  add(box(x, v - 0.86, n - 0.1, 0.15, 0.14, 0.16, 0.08), 1);
  add(box(x * (1 + 0.06 * v), v + 0.07, n - 0.02, 0.78, 0.87, 0.4, 0.3), 1);
  melt(egg(x, v + 0.6, n - 0.2, 0.7, 0.36, 0.36), 0.14, 1);
  if (n > 0.1) {
    melt(egg(x, v - 0.64, n - 0.28, 0.56, 0.16, 0.16), 0.08, 1);
    // Raised paint round the eyes, meeting over the nose.
    carve(egg(ax - 0.29, v - 0.36, n - 0.52, 0.22, 0.15, 0.14), 0.05, 1);
    add(egg(ax - 0.29, v - 0.35, n - 0.41, 0.13, 0.085, 0.07), 4);
    add(hypot(disc(ax - 0.3, v - 0.36, 0.24, 0.17), n - 0.44) - 0.07, 2);
    add(tube(ax, v, n, [0.02, 0.5, 0.52, 0.09, 0.28, 0.58, 0.46, 0.085, 0.56, 0.44, 0.4, 0.085, 0.58, 0.18, 0.4, 0.07, 0.48, 0.02, 0.42, 0.045]), 2);
    // A short nose and folds beside the mouth.
    add(limb(x, v, n, 0, 0.4, 0.46, 0, 0.2, 0.55, 0.06, 0.11), 1);
    melt(ball(ax - 0.12, v - 0.17, n - 0.48, 0.08), 0.04, 1);
    melt(tube(ax, v, n, [0.22, 0.16, 0.44, 0.05, 0.5, -0.06, 0.4, 0.06, 0.54, -0.28, 0.4, 0.05]), 0.05, 1);
    // Lips like two bolsters.
    add(egg(x, v + 0.04, n - 0.45, 0.4, 0.085, 0.14), 3);
    add(egg(x, v + 0.19, n - 0.46, 0.36, 0.085, 0.14), 3);
  }
  return dist();
}, { step: 0.75 });

// --- Nightcaps with Black Mage Caps: Four Fiends ----------------------------------------------------------------
// A soft cube with a domed top, and the same calm face with blank eyes on the top and on all four sides. Some
// are sewn together along the edges in thick black and white paint, the first dozen of them clowns with pupils and
// round noses; most are not. The photos say which is which.

const FIEND_LID = [0.1, 0.1, 0.05, 0.02, 0.18, 0.19, 0.07, 0.03, 0.32, 0.19, 0.055, 0.03, 0.42, 0.1, 0.0, 0.02];
const FIEND_BROW = [0.05, 0.1, 0.1, 0.03, 0.09, 0.23, 0.09, 0.035, 0.17, 0.31, 0.08, 0.04, 0.29, 0.34, 0.06, 0.042, 0.41, 0.29, 0.01, 0.038, 0.49, 0.19, -0.05, 0.03];
const FIEND_LIP = [0, -0.245, 0.1, 0.032, 0.07, -0.228, 0.1, 0.036, 0.25, -0.205, 0.02, 0.018];
const fiends = (sewn, clown) => (x, y, z) => {
  const e = smax(cap(x, y, z, 0.66, 0.16, 0, 1.24), egg(x, y, z + 1.0, 1.72, 1.72, 2.22), 0.12), ax = abs(x), ay = abs(y);
  if (e > 0.45) return e - 0.26;
  begin();
  add(e, 0);
  // u across and w up the side this is; e is how far out of it.
  const edge = (ax ** 8 + ay ** 8) ** 0.125 - 0.02 - 0.62 * z, top = edge < 0, u = top ? x : ay > ax ? (y < 0 ? x : -x) : x > 0 ? y : -y, w = top ? y - 0.02 : (z - 0.54) * 1.1, au = abs(u);
  melt(egg(u, w, e + 0.2, 0.46, 0.5, 0.28), 0.12, 0);
  if (au < 0.7 && w > -0.2) {
    carve(egg(au - 0.26, w - 0.12, e - 0.15, 0.21, 0.15, 0.18), 0.05, 1);
    add(egg(au - 0.26, w - 0.11, e + 0.01, 0.17, 0.095, 0.06), 2);
    if (clown) paint(hypot(au - 0.25, w - 0.11) - 0.045, 3);
    melt(tube(au, w, e, FIEND_LID), 0.02, 0);
    melt(tube(au, w, e, FIEND_BROW), 0.07, 0);
  }
  // Nose, a small mouth that smiles a little, and a chin.
  if (au < 0.45) {
    melt(limb(u, w, e, 0, 0.24, 0.07, 0, -0.06, 0.17, 0.045, 0.085), 0.05, 0);
    if (w < 0.15) {
      melt(ball(au - 0.085, w + 0.075, e - 0.09, 0.055), 0.03, 0);
      paint(egg(u, w + 0.05, e - 0.17, 0.15, 0.11, 0.13), clown ? 4 : 3);
      melt(tube(au, w, e, FIEND_LIP), 0.02, clown ? 5 : 4);
      melt(limb(au, w, e, 0, -0.315, 0.09, 0.17, -0.27, 0.045, 0.046, 0.028), 0.02, clown ? 5 : 4);
      melt(egg(u, w + 0.47, e - 0.02, 0.16, 0.09, 0.08), 0.08, 0);
    }
  }
  // Seams along the edges and the stitches across them.
  if (sewn && abs(dist()) < 0.05) {
    const rim = abs(edge) * 0.85, corner = edge > 0 ? abs(ax - ay) * 0.7 : 9, side = corner < rim;
    const g = side ? corner : rim, r = side ? z / 0.17 : (ax > ay ? y : x) / 0.17 + 0.5;
    if (g < 0.028) paint(-1, clown ? 7 : 6);
    if (g < 0.1 && abs(r - floor(r) - 0.5) < 0.17) { paint(-1, clown ? 6 : 5); swell(0.02); }
  }
  return dist();
};

const CLOWNS = /^(Primary|(Green|Sage|Blue) Zombie|Black Metal|Mono|Mystic Jewel|Ghostmallow|Neon Carousel|Glam Rock|Clown Car 25)$/;
const SEWN = /^(Bloodied Skulls|Fetid Palette \d|(Festive|Goblin) Stitcher|Rotten|Stitched Squash|Metallic Possession|Composite Chaos|Clouded Thoughts|\d+: Oddfellows|Sun Sneeze|Swirled Aether|Foursquare Stitched|Raise The Banner|Infinite Jest|Laced Harlequin)$/;
const isSewn = (name, at) => SEWN.test(name) || (name === 'Drowsy Flower' && at === 14);

model('864fd497', 'Nightcaps', 'ETF x Black Mage Caps - Four Fiends', 'body socket eye pupil nose lip stitch seam', { lip: 'body', socket: 'body', nose: 'body', seam: 'socket' }, fiends(true, true), {
  name: 'ETF x Black Mage Caps: Four Fiends', step: 0.7, defaults: { eye: '#ece8dc', pupil: '#1a181c', stitch: '#e8e4dc', seam: '#1a181c' },
  shapes: {
    sewn: { map: fiends(true), mats: ['body', 'socket', 'eye', 'nose', 'lip', 'stitch', 'seam'], of: isSewn },
    plain: { map: fiends(false), mats: ['body', 'socket', 'eye', 'nose', 'lip'], of: (name, at) => !CLOWNS.test(name) && !isSewn(name, at) },
  },
});

// --- Ritual Master: Bird Watcher ---------------------------------------------------------------------------------------
// The Watcher again, this time with a beak: an owl's heart-shaped mask lies over the whole front,
// two deep ringed bowls with a ridge between them that runs down into the beak.

model('c36c6bbc', 'Ritual Master', 'Bird Watcher', 'body bowl eye beak hem', { bowl: 'body', beak: 'body', hem: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.95, 0.16, 1.06, 0.34, 0.24), hypot(x * 0.67, y * 0.67, z * 0.6) - 1.0, 0.2), 0);
  // Below the edge of the mask.
  const edge = v + 0.36 + 0.08 * ax + 0.5 * clamp(1 - ax / 0.36) ** 1.4;
  if (dist() < 0.2) { swell(0.07 * smooth(-0.05, 0.03, edge)); if (edge < 0) paint(-1, 4); }
  if (n > -0.2) {
    melt(tube(x, v, n, [0, 0.7, 0.24, 0.1, 0, 0.34, 0.38, 0.12, 0, -0.16, 0.46, 0.17, 0, -0.86, 0.42, 0.04]), 0.12, 0);
    paint(max(ax - 0.1 - 0.12 * clamp(0.3 - v * 3), v - 0.4, -edge), 3);
    // Bowls, longer than they are wide, and a second ring close round each eye.
    const u = (ax - 0.48) * 0.97 + (v - 0.24) * 0.22, w = (v - 0.24) * 0.97 - (ax - 0.48) * 0.22;
    carve(egg(u, w, n - 0.52, 0.36, 0.5, 0.32), 0.05, 1);
    melt(hypot(disc(u, w, 0.38, 0.53), n - 0.37 + 0.35 * max(0, w)) - 0.05, 0.05, 0);
    melt(hypot(hypot(ax - 0.44, v - 0.33) - 0.23, n - 0.22) - 0.04, 0.04, 1);
    add(ball(ax - 0.44, v - 0.33, n - 0.23, 0.18), 2);
  }
  return dist();
}, { defaults: { eye: '#8c9ca0' } });

// --- Booper-Omniclectic: Keywok V2 -----------------------------------------------------------------------------------------
// A small furry person from a forest moon: the face fills the hood, round ears take the top corners.

model('d6b89d87', 'Booper-Omniclectic', 'Keywok V2', 'body face inner eye nose lip strap bead', { inner: 'nose', lip: 'nose', strap: 'nose', bead: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  roundEar(ax, y, z, 0.76, 0.52, 1.2, 0.37, 1, 2);
  if (dist() < 0.08) swell(0.018 * sin(atan2(z - 1.16, ax - 0.74) * 22));
  add(wedge(x, y, z, 0.94, 0.26, 1.18, 0.24, 0.2), 0);
  // The hood, with a drawn-up edge.
  const w = v + 0.1;
  melt(hypot(disc(x, w, 0.86, 0.84), n - 0.2) - 0.07, 0.06, 0);
  const t = 0.006 * strands(x, w, 0.1, 30) + 0.05 * noise(x * 11, w * 11, n * 11, 4);
  add(egg(x, w, n - 0.11, 0.83, 0.81, 0.38) - t, 1);
  // Fringe: tufts of uneven length combed to one side.
  const f = x + 0.45 * (v - 0.5);
  add(egg(every(f, 7, 0.18), v - 0.5 - 0.06 * sin(round(f / 0.18) * 2.4), n - 0.34 + 0.18 * x * x, 0.11, 0.21, 0.08) - t * 0.6, 1);
  add(egg(ax - 0.33, w - 0.2, n - 0.46, 0.19, 0.19, 0.08), 3);
  melt(egg(x, w + 0.2, n - 0.44, 0.36, 0.28, 0.14), 0.06, 1);
  add(min(egg(x, w - 0.0, n - 0.6, 0.18, 0.1, 0.09), egg(ax - 0.12, w + 0.04, n - 0.57, 0.12, 0.08, 0.08)), 4);
  add(min(limb(ax, v, n, 0, -0.42, 0.61, 0.17, -0.45, 0.55, 0.045, 0.02), limb(ax, v, n, 0, -0.51, 0.58, 0.15, -0.49, 0.53, 0.05, 0.02)), 5);
  // A thong and two beads over the brow.
  add(tube(x, v, n, [-0.06, 0.96, 0.04, 0.035, 0.18, 0.8, 0.22, 0.035, 0.52, 0.62, 0.3, 0.035, 0.7, 0.36, 0.34, 0.03]), 6);
  add(box(x - 0.14, v - 0.84, n - 0.24, 0.085, 0.085, 0.085, 0.04), 7);
  add(box(x - 0.54, v - 0.6, n - 0.35, 0.085, 0.085, 0.085, 0.04), 7);
  return dist();
}, { step: 0.75 });

// --- Craftkey: Renko ------------------------------------------------------------------------------------------------------------
// A doll curled into a ball round an egg-shaped face it will not let go of, under a cowl of flat
// overlapping scales. The pictures are in art4.js.

model('1166ba7f', 'Craftkey', 'Renko', 'body gem trim frill arm hand knob', { arm: 'body', hand: 'knob', knob: 'frill', trim: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(box(x, y, z - 0.6, 0.95, 0.94, 0.86, 0.6), -z, 0.05), 0);
  const e0 = dist();
  if (e0 > 0.45) return e0 - 0.25;
  const w = v - 0.04, a = atan2(w, x), r = hypot(x, w);
  // Three rows of scales lie back from the cowl, beads take over towards the hem.
  if (w > -0.36) for (const [N, R, h, t, p] of [[11, 0.8, 0.78, 0.5, 0], [13, 0.97, 0.5, 0.75, 0.24], [15, 1.05, 0.18, 1.05, 0]]) {
    const s = (2 * PI) / N, k = a + p - s * round((a + p) / s), c = cos(t), e = sin(t), f = r * cos(k) - R, g = n - h, l = f * c - g * e;
    add(max(egg(l, r * sin(k) * (1 + 2.4 * max(0, l)), f * e + g * c, 0.25, 0.22, 0.065), -0.3 - w), 3);
  }
  if (e0 < 0.2 && z < 0.62 && (y > -0.4 || ax > 0.46)) {
    const i = round((z - 0.14) / 0.2), g = atan2(y, x) / 0.22 + (i & 1) * 0.5;
    if (i < 3) add(hypot((g - round(g)) * 0.21, z - 0.14 - i * 0.2, e0 - 0.01) - 0.09, 6);
  }
  // The face, narrower at the chin, and the studded band of the cowl round it.
  const u = x * (1 - 0.2 * w), q = disc(u, w, 0.52, 0.61);
  if (n > 0) {
    add(smax(smax(abs(q - 0.09) - 0.09, e0 - 0.1, 0.05), -0.46 - w, 0.05), 2);
    const s = (2 * PI) / 16, k = a - PI / 2 - s * round((a - PI / 2) / s);
    if (w > -0.36) add(hypot(q - 0.09, k * r, e0 - 0.1) - 0.05, 6);
    add(egg(x, w - 0.78, e0 - 0.08, 0.11, 0.15, 0.08), 2);
    add(egg(u, w, n - 0.88, 0.52, 0.61, 0.32), 1);
  }
  // Arms in cuffs, hands meeting below the chin.
  add(tube(ax, v, n, [0.9, -0.14, 0.42, 0.16, 0.78, -0.5, 0.58, 0.17, 0.44, -0.68, 0.74, 0.15]), 4);
  add(limb(ax, v, n, 0.46, -0.67, 0.73, 0.38, -0.69, 0.78, 0.18, 0.17), 2);
  add(ball(ax - 0.22, v + 0.7, n - 0.84, 0.135), 5);
  return dist();
}, { step: 0.75, defaults: { gem: '#2a282c' } });

// --- LazyCaps: Little Oso ------------------------------------------------------------------------------------------------------------------
// Sat down hard, plaster on the belly: a small round head on a pear of a body, two big flat soles
// at the front corners.

model('2dddcad7', 'LazyCaps', 'Little Oso', 'body front head eye patch claw brow', { front: 'body', head: 'body', eye: 'head', patch: 'front', claw: 'front', brow: 'head' }, (x, y, z) => {
  const ax = abs(x), hv = (y - 0.14) * C + (z - 1.34) * S, hn = (z - 1.34) * C - (y - 0.14) * S;
  begin();
  // Back and arms, then belly and legs.
  add(egg(x, y - 0.3, z - 0.3, 0.96, 0.68, 0.84), 0);
  melt(limb(ax, y, z, 0.52, 0.2, 0.78, 0.8, 0.02, 0.24, 0.26, 0.2), 0.08, 0);
  add(egg(x, y - 0.06, z - 0.52, 0.6, 0.6, 0.6), 1);
  melt(limb(ax, y, z, 0.42, 0.0, 0.42, 0.48, -0.5, 0.38, 0.36, 0.38), 0.08, 1);
  if (dist() < 0.1 && z > 0.5) {
    const w = y * C + (z - 0.6) * S + 0.18, p = x * 0.8 + w * 0.6, q = w * 0.8 - x * 0.6;
    add(smax(min(rect(p, q, 0.24, 0.085, 0.03), rect(p, q, 0.085, 0.24, 0.03)), dist() - 0.035, 0.02), 4);
  }
  // Soles to the camera, claws on top.
  add(box(ax - 0.48, y + 0.74, z - 0.36, 0.44, 0.26, 0.4, 0.2), 1);
  add(egg(every(ax - 0.48, 3, 0.25), y + 0.88, z - 0.72, 0.105, 0.12, 0.09), 5);
  // Head, worried brows, popping eyes.
  add(egg(x, y - 0.14, z - 1.34, 0.54, 0.49, 0.45), 2);
  add(limb(ax, hv, hn, 0.08, 0.36, 0.38, 0.38, 0.26, 0.34, 0.085, 0.07), 6);
  add(ball(ax - 0.18, hv - 0.12, hn - 0.42, 0.14), 3);
  melt(egg(x, hv + 0.1, hn - 0.42, 0.22, 0.1, 0.1), 0.05, 2);
  return max(dist(), -z);
}, { step: 0.85 });

// --- Navacaps: Drooga G2 -----------------------------------------------------------------------------------------------------------------------
// A dragon's head seen from above, laid on a plain key: a flat forehead between two brow ridges that run from the snout
// to the back corners, eyes set wide outside them, a broad snout over the front edge with the tip of the lower jaw
// showing under it. Horns stand along the back edge, a scalloped frill down each side, pointed teeth all along the jaw.

const DROOGA_BROW = [-0.6, 0.78, 0.6, 0.74, 0.96, 0.78, 0.78, 0.36, 0.5, 0.0, 0.2, -0.4, 0.1, -0.5, -0.6, -0.5];
const DROOGA_TEETH = [[0.35, -0.74, 0.94, 0.3, -0.97, 0.74, 0.095], [0.65, -0.46, 0.98, 0.61, -0.7, 0.82, 0.115], [0.93, -0.32, 0.92, 0.95, -0.54, 0.7, 0.115]];

model('934751ac', 'Navacaps', 'Drooga G2', 'body eye tooth crest brow chin frill', { eye: 'tooth', crest: 'tooth', tooth: 'body', brow: 'body', chin: 'body', frill: 'crest' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.92, 0.1, 0, 0.86), 0);
  if (z < 0.45) return dist();
  // Cheeks, swollen where the teeth sit, and the lower jaw.
  melt(egg(x, y + 0.02, z - 0.74, 0.92, 0.88, 0.28), 0.1, 0);
  melt(egg(ax - 0.78, y + 0.2, z - 0.86, 0.22, 0.28, 0.17), 0.05, 0);
  melt(egg(x, y + 0.7, z - 0.74, 0.44, 0.3, 0.16), 0.08, 0);
  melt(limb(x, y, z, 0, -0.84, 0.8, 0, -1.0, 0.64, 0.11, 0.05), 0.03, 5);
  // The snout is broad and flat, a lump over each nostril; the forehead comes down onto it in a V.
  melt(smax(egg(x, y + 0.42, z - 0.95, 0.62, 0.46, 0.22), -y - 0.86, 0.08), 0.06, 0);
  const roof = 1.12 + 0.14 * y;
  melt(smax(poly(ax, y, DROOGA_BROW), z - roof, 0.1), 0.08, 0);
  melt(ball(ax - 0.2, y + 0.62, z - 1.08, 0.13), 0.07, 0);
  carve(ball(ax - 0.22, y + 0.75, z - 1.14, 0.075), 0.03, 0);
  melt(tube(ax, y, z, [0.18, -0.36, 1.04, 0.07, 0.48, 0.03, 1.1, 0.11, 0.74, 0.36, 1.16, 0.12, 0.94, 0.74, 1.22, 0.07]), 0.09, 4);
  // Eyes under the ridges.
  const p = (ax - 0.71) * 0.62 + (y + 0.03) * 0.78, q = (y + 0.03) * 0.62 - (ax - 0.71) * 0.78;
  carve(egg(p, q, z - 1.08, 0.21, 0.15, 0.14), 0.05, 0);
  add(egg(p, q, z - 0.98, 0.16, 0.12, 0.09), 1);
  for (const [px, py, pz, qx, qy, qz, r] of DROOGA_TEETH) add(limb(ax, y, z, px, py, pz, qx, qy, qz, r, 0.03), 2);
  if (y > 0) {
    melt(limb(ax, y, z, 0.36, 0.62, 1.1, 0.39, 0.88, 1.25, 0.15, 0.09), 0.05, 0);
    melt(limb(ax, y, z, 0.65, 0.7, 1.12, 0.67, 0.86, 1.19, 0.12, 0.08), 0.05, 0);
    add(min(limb(ax, y, z, 0.12, 0.7, 1.16, 0.13, 0.86, 1.18, 0.08, 0.07), limb(x, y, z, 0, 0.42, 1.16, 0, 0.64, 1.26, 0.07, 0.06), limb(x, y, z, 0, 0.7, 1.2, 0, 0.88, 1.24, 0.08, 0.07)), 3);
  }
  add(tube(ax, y, z, [0.95, 0.68, 1.04, 0.06, 0.96, 0.52, 1.0, 0.115, 0.95, 0.4, 0.97, 0.07, 0.96, 0.28, 0.93, 0.105, 0.95, 0.16, 0.9, 0.06, 0.96, 0.05, 0.86, 0.09]), 6);
  return dist();
}, { step: 0.75 });

// --- Ritual Master: The Night Mutant ----------------------------------------------------------------------------------------------------------------
// Skin a size too large, and a mood to match: soft folds sag from the crown round wide-set eyes and
// down past a long frown.

model('2ecf7fc4', 'Ritual Master', 'The Night Mutant', 'body eye tooth mouth', { tooth: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.28, 1.24, 0.36, 0.26), hypot(x * 0.72, y * 0.72, z * 0.6) - 1.0, 0.16) - 0.07 * noise(x * 4, y * 4, z * 4, 5) + 0.03, 0);
  melt(egg(x, v + 0.74, n - 0.24, 0.62, 0.28, 0.26), 0.12, 0);
  if (n > -0.4) {
    // Folds climb from the nose over the eyes and hang down past the mouth.
    carve(egg(ax - 0.5, v - 0.12, n - 0.5, 0.26, 0.21, 0.2), 0.06, 0);
    add(ball(ax - 0.5, v - 0.12, n - 0.33, 0.2), 1);
    melt(tube(ax, v, n, [0.08, 0.0, 0.48, 0.09, 0.1, 0.28, 0.44, 0.1, 0.27, 0.5, 0.36, 0.11, 0.24, 0.78, 0.14, 0.12]), 0.1, 0);
    melt(tube(ax, v, n, [0.16, 0.18, 0.46, 0.08, 0.46, 0.39, 0.44, 0.1, 0.78, 0.28, 0.26, 0.09, 0.88, 0.0, 0.16, 0.08]), 0.06, 0);
    melt(tube(ax, v, n, [0.54, 0.76, 0.12, 0.08, 0.66, 0.56, 0.24, 0.08, 0.9, 0.42, 0.04, 0.08]), 0.06, 0);
    melt(tube(ax, v, n, [0.12, 0.04, 0.5, 0.06, 0.46, -0.12, 0.46, 0.07, 0.8, -0.06, 0.26, 0.07]), 0.04, 0);
    melt(tube(ax, v, n, [0.09, -0.08, 0.52, 0.07, 0.36, -0.24, 0.48, 0.08, 0.7, -0.4, 0.32, 0.09, 0.8, -0.74, 0.2, 0.1]), 0.05, 0);
    melt(limb(x, v, n, 0, 0.34, 0.4, 0, 0.0, 0.52, 0.07, 0.1), 0.06, 0);
    carve(egg(ax - 0.06, v + 0.09, n - 0.6, 0.032, 0.07, 0.09), 0.02, 3);
    // A long frown with small bad teeth in it.
    const m = v + 0.44 + 0.42 * x * x;
    carve(max(abs(m) - 0.085, ax - 0.58, 0.3 - n), 0.04, 3);
    add(limb(every(x, 8, 0.13), m, n, 0, 0.1, 0.44, 0, -0.01, 0.46, 0.055, 0.03), 2);
    melt(tube(ax, v, n, [0, -0.29, 0.5, 0.07, 0.32, -0.34, 0.47, 0.07, 0.62, -0.52, 0.34, 0.06]), 0.03, 0);
    melt(tube(ax, v, n, [0, -0.6, 0.48, 0.1, 0.3, -0.64, 0.45, 0.09, 0.62, -0.76, 0.3, 0.07]), 0.04, 0);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#c0c0c4' } });

// --- Ritual Master: Wormskull ----------------------------------------------------------------------------------------------------------------------------
// A skull nearly as wide as the key lies on a lump of dirt, its face turned a little to the left. One long
// ribbed worm comes up out of the left socket, goes over the temple and winds round the skull and under the jaw.

/** A curve in pieces, see cord(), that also know how far along it they start. */
const worm = (p) => {
  let run = 0;
  return cord(p).map((c) => {
    const at = run;
    for (let i = 0; i < c.s.length - 4; i += 4) run += hypot(c.s[i + 4] - c.s[i], c.s[i + 5] - c.s[i + 1], c.s[i + 6] - c.s[i + 2]);
    return { ...c, at };
  });
};
/** The distance to it, with a ring round it every w. */
const ringed = (x, y, z, pieces, w) => {
  let d = dist() + 0.01, s = 0;
  for (const c of pieces) {
    if (hypot(x - c.a, y - c.b, z - c.c) - c.r > d) continue;
    const v = c.s;
    for (let i = 0, run = c.at; i < v.length - 4; i += 4) {
      const px = x - v[i], py = y - v[i + 1], pz = z - v[i + 2], ex = v[i + 4] - v[i], ey = v[i + 5] - v[i + 1], ez = v[i + 6] - v[i + 2];
      const l = hypot(ex, ey, ez), t = clamp((px * ex + py * ey + pz * ez) / (l * l));
      const e = hypot(px - ex * t, py - ey * t, pz - ez * t) - v[i + 3] - (v[i + 7] - v[i + 3]) * t;
      if (e < d) { d = e; s = run + t * l; }
      run += l;
    }
  }
  return d > 0.1 ? d : d + 0.03 - 0.04 * abs(sin((s * PI) / w));
};
const WORM_OUT = worm([-0.36, -0.04, 0.2, 0.1, -0.42, 0.12, 0.56, 0.105, -0.62, 0.34, 0.6, 0.105, -0.66, 0.62, 0.36, 0.1, -0.4, 0.86, 0.14, 0.1, 0.05, 0.96, 0.04, 0.1]);
const WORM_RIGHT = worm([0.05, 0.96, 0.04, 0.1, 0.5, 0.86, 0.14, 0.1, 0.8, 0.56, 0.24, 0.105, 0.92, 0.12, 0.28, 0.105, 0.86, -0.34, 0.3, 0.105, 0.6, -0.68, 0.34, 0.105, 0.2, -0.82, 0.36, 0.1, -0.12, -0.74, 0.34, 0.09]);
const WORM_LEFT = worm([-0.5, 0.78, 0.08, 0.09, -0.84, 0.46, 0.12, 0.1, -0.94, 0.0, 0.14, 0.1, -0.88, -0.42, 0.2, 0.1, -0.62, -0.74, 0.28, 0.1, -0.28, -0.84, 0.34, 0.1, -0.1, -0.68, 0.36, 0.09]);
const WORM_LOW = worm([0.0, -0.96, 0.3, 0.09, 0.42, -0.94, 0.32, 0.1, 0.78, -0.74, 0.28, 0.1, 0.98, -0.46, 0.12, 0.08]);
const WORM_ENDS = [[0.0, -0.84, 0.38, 0.085, 0.02, -0.98, 0.36, 0.085, 0.04, -1.14, 0.26, 0.07], [-0.78, -0.52, 0.26, 0.09, -0.9, -0.74, 0.28, 0.09, -0.97, -0.98, 0.16, 0.075]].map(worm);

model('15f2fb6', 'Ritual Master', 'Wormskull', 'body skull worm socket tooth', { skull: 'body', worm: 'body', socket: 'skull', tooth: 'skull' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const lump = smin(cap(x, y, z, 0.96, 0.1, 0, 0.27), smax(cap(x, y, z, 0.9, 0.1, 0, 0.62), n - 0.06, 0.1), 0.1);
  add(lump > 0.15 ? lump - 0.07 : lump - 0.07 * noise(x * 7, y * 7, z * 7, 9), 0);
  // The skull's own frame: b up the face, a across it, f out of it.
  const a0 = x * 0.95 + n * 0.31, f = n * 0.95 - x * 0.31 - 0.02, a = a0 * 0.99 - v * 0.12, b = v * 0.99 + a0 * 0.12, aa = abs(a);
  const far = hypot(a, b, f) - 1;
  if (far > 0.2) add(far, 1);
  else {
    add(egg(a, b - 0.27, f + 0.02, 0.8, 0.58, 0.58), 1);
    melt(egg(a, b + 0.3, f - 0.1, 0.46, 0.42, 0.38), 0.12, 1);
    if (f > -0.1) {
      // A raised rim round each socket makes the brow; cheekbones, and the hollows under them.
      melt(hypot(hypot(aa - 0.4, b - 0.08) - 0.31, f - 0.58 + 0.45 * aa) - 0.07, 0.16, 1);
      melt(egg((aa - 0.5) * 0.95 - (b + 0.24) * 0.3, (b + 0.24) * 0.95 + (aa - 0.5) * 0.3, f - 0.3, 0.32, 0.13, 0.2), 0.1, 1);
      carve(egg(aa - 0.42, b + 0.52, f - 0.5, 0.12, 0.12, 0.16), 0.08, 1);
      carve(egg(aa - 0.4, b - 0.07, f - 0.54, 0.285, 0.255, 0.4), 0.05, 3);
      // The nose: a raised rim round a long hole with a thin wall in the middle.
      melt(tube(aa, b, f, [0.04, 0.2, 0.56, 0.06, 0.13, -0.02, 0.62, 0.055, 0.17, -0.27, 0.58, 0.055, 0.03, -0.33, 0.6, 0.055]), 0.05, 1);
      carve(egg(a, b + 0.1, f - 0.68, 0.115 - 0.12 * clamp(b, -0.4, 0.3), 0.19, 0.22), 0.03, 3);
      add(limb(a, b, f, 0, 0.06, 0.52, 0, -0.28, 0.6, 0.026), 1);
      // Big upper teeth on a bow, a bump of gum over each.
      const g = every(a, 7, 0.14), h = f - 0.52 + 0.6 * a * a;
      melt(egg(g, b + 0.5, h, 0.06, 0.1, 0.07), 0.04, 1);
      add(egg(g, b + 0.66, h - 0.02, 0.073, 0.11, 0.1), 4);
    }
  }
  add(ringed(x, v, n, WORM_OUT, 0.11), 2);
  add(ringed(x, v, n, WORM_RIGHT, 0.11), 2);
  add(ringed(x, v, n, WORM_LEFT, 0.11), 2);
  add(ringed(x, v, n, WORM_LOW, 0.11), 2);
  for (const e of WORM_ENDS) add(ringed(x, v, n, e, 0.11), 2);
  return dist();
}, { step: 0.7, defaults: { socket: '#1c1816' } });

// --- Tech. Stoned. Amish.: Tool of the Trade ------------------------------------------------------------------------------------------------------------------
// A water pipe in relief, still smoking.

model('ae440950', 'Tech. Stoned. Amish.', 'Tool of the Trade', 'body top mark smoke', { top: 'body', mark: 'top', smoke: 'mark' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.05, 0, 1.0), 0);
  if (z > 0.8) {
    carve(max(rect(x, y - 0.02, 0.6, 0.64, 0.1), 0.93 - z), 0.02, 1);
    x /= 1.18; y = (y - 0.06) / 1.18;
    add(egg(x - 0.06, y + 0.24, z - 0.94, 0.29, 0.28, 0.17), 2);
    melt(limb(x, y, z, -0.02, -0.06, 0.95, -0.34, 0.4, 0.95, 0.11, 0.1), 0.06, 2);
    add(egg((x + 0.36) * 0.8 + (y - 0.45) * 0.6, (y - 0.45) * 0.8 - (x + 0.36) * 0.6, z - 0.95, 0.14, 0.06, 0.12), 2);
    melt(limb(x, y, z, 0.18, -0.06, 0.95, 0.24, 0.08, 0.96, 0.05), 0.03, 2);
    add(egg(x - 0.25, y - 0.1, z - 0.96, 0.1, 0.05, 0.09), 2);
    add(tube(x, y, z, [0.16, 0.16, 0.95, 0.04, 0.3, 0.18, 0.95, 0.055, 0.36, 0.26, 0.95, 0.055, 0.26, 0.34, 0.95, 0.055, 0.2, 0.42, 0.95, 0.05, 0.3, 0.48, 0.95, 0.045, 0.42, 0.46, 0.95, 0.02]), 3);
  }
  return dist();
});

// --- Azi Keycaps: Pato Puto ------------------------------------------------------------------------------------------------------------------------------------------
// A cap that is also a duck: beady eyes far apart on the top face, a bill half its width, wings
// flat against the sides with coloured tips, webbed feet on the front.

const WEB = [0, -0.2, 0.2, -0.06, 0.24, 0.2, 0.12, 0.06, 0, 0.22];

model('1a55d502', 'Azi Keycaps', 'Pato Puto', 'body beak eye foot wing', { eye: 'body', foot: 'beak', wing: 'body', beak: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.68, 0.09, 0, 1.0), 0);
  const h = dist();
  if (z > 0.8) {
    add(ball(ax - 0.45, y - 0.3, z - 0.99, 0.085), 2);
    add(egg(x, y + 0.02, z - 0.99, 0.42, 0.15, 0.13), 1);
    add(box(every(x, 2, 0.18), y - 0.7, z - 0.97, 0.07, 0.07, 0.08, 0.04), 0);
  }
  if (h < 0.3 && z < 0.9) {
    const q = unrollY(y, z) + 1.17;
    if (y < 0) add(smax(poly(abs(ax - 0.31), q, WEB) - 0.02, abs(h) - 0.09, 0.04), 3);
    if (ax > abs(y) - 0.1) {
      const p = (y + 0.1) * 0.9 + (z - 0.5) * 0.44, w = (z - 0.5) * 0.9 - (y + 0.1) * 0.44;
      const wing = smax(rect(p, w, 0.46, 0.2, 0.16), abs(h - 0.03) - 0.08, 0.05);
      add(wing, 0);
      paint(max(wing - 0.02, p + 0.16 + 0.3 * w), 4);
    }
  }
  return dist();
}, { step: 0.8 });

// --- Glyco Caps: Glob ------------------------------------------------------------------------------------------------------------------------------------------------------------
// A round mouth with a crossed-out eye on either side and one above, all of it sliding off the key.

model('bc247f26', 'Glyco Caps', 'GAF x Glyco: Glob', 'body eye tooth mouth', { tooth: 'eye', mouth: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.16, 0, 0.98), 0);
  const v = y + 0.02, r = hypot(x, v), a = atan2(v, x);
  if (dist() < 0.15) {
    if (z > 0.86) swell(0.03 * sin(r * 21 + 1.4 * sin(a * 3 + 0.5) + 0.4) * clamp((r - 0.3) * 6));
    else swell(0.05 * sin(z * 15 + 1.3 * sin(atan2(y, x) * 6)) + 0.02);
  }
  if (z > 0.7) {
    // The lower lip dips in the middle.
    const q = disc(x, v + 0.1 * max(0, 1 - abs(x) / 0.16) * (v < 0 ? -1 : 0), 0.34, 0.29);
    carve(egg(x, v, z - 1.08, 0.31, 0.27, 0.2), 0.04, 3);
    add(hypot(q, z - 1.0) - 0.065, 0);
    for (const [px, py] of [[-0.13, 0.04], [0.04, 0.1], [0.15, -0.04], [-0.03, -0.08]]) add(egg(x - px, v - py, z - 0.96, 0.055, 0.09, 0.08), 2);
    for (const [px, py, pz] of [[-0.02, 0.58, 0.98], [0.64, 0.08, 0.94], [-0.64, 0.02, 0.94]]) {
      const u = x - px, w = v - py;
      add(hypot(disc(u, w, 0.23, 0.18), z - pz) - 0.05, 0);
      add(egg(u, w, z - pz, 0.22, 0.17, 0.12), 1);
      carve(max(min(line(u, w, -0.06, -0.05, 0.06, 0.05, 0.012), line(u, w, -0.06, 0.05, 0.06, -0.05, 0.012)), pz + 0.05 - z), 0.015, 1);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Suited Up Keycaps: Keybuto II ---------------------------------------------------------------------------------------------------------------------------------------------------------
// A samurai who has just read the invoice: the mask fills the middle of the key, framed by armour
// plates, a crossed collar and a helmet of which little more than the brim and badge shows.

model('57693847', 'Suited Up Keycaps', 'Keybuto II', 'body helmet flap face disc skull stitch', { helmet: 'body', flap: 'helmet', disc: 'helmet', skull: 'face', stitch: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, n = Z * C - y * S;
  let v = y * C + Z * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.2, 1.06, 0.26, 0.16), 0);
  if (dist() < 0.14) {
    // Collar folds run down to the middle; everything behind the cheeks is laced plates.
    const front = n > 0.05 && ax < 0.64 && v < -0.4, q = front ? (v - 0.55 * ax + 2) / 0.17 : (z + 0.02) / 0.27, f = q - floor(q);
    swell(front ? 0.05 * f : 0.06 * (1 - f));
    if (!front && f > 0.8 && abs(every(ax > abs(y) ? y : x, 9, 0.2)) < 0.035) { paint(-1, 6); swell(0.02); }
  }
  // Shoulder plates on both sides of the mask.
  const s = (v + 1.2) / 0.34, step = s - floor(s);
  add(box(ax - 0.84, v + 0.24, n - 0.12, 0.14, 0.62, 0.3, 0.05) - 0.03 * (1 - step), 0);
  v -= 0.13;
  carve(egg(x, v + 0.32, n - 0.6, 0.64, 0.72, 0.42), 0.06, 0);
  // Bowl, and a brim that juts out in the middle and sweeps up to the flaps.
  add(egg(x, v - 0.6, n + 0.06, 0.8, 0.4, 0.48), 1);
  add(tube(ax, v, n, [0, 0.3, 0.6, 0.1, 0.38, 0.36, 0.5, 0.1, 0.74, 0.52, 0.28, 0.09]), 1);
  add(tube(ax, v, n, [0, 0.46, 0.5, 0.06, 0.38, 0.51, 0.42, 0.06, 0.7, 0.64, 0.2, 0.05]), 1);
  const fu = (ax - 0.82) * 0.95 - (v - 0.42) * 0.3, fv = (v - 0.42) * 0.95 + (ax - 0.82) * 0.3;
  add(box(fu, fv, n - 0.32, 0.14, 0.26, 0.07, 0.03), 2);
  add(ball(fu, fv - 0.12, n - 0.4, 0.035), 2);
  // Badge with a skull on it.
  add(slab(disc(x, v - 0.66, 0.27), n, 0.1, 0.52, 0.05), 4);
  add(hypot(disc(x, v - 0.66, 0.24), n - 0.52) - 0.045, 4);
  if (n > 0.3) bones(x, v, n, 0.34, 0, 0.67, 0.52, 5, 4);
  // The mask: temples like horns, knotted brow, hooked nose, a mouth pulled right down.
  add(egg(x, v + 0.32, n - 0.12, 0.55, 0.72, 0.38), 3);
  if (n > 0.1) {
    melt(limb(ax, v, n, 0.3, 0.0, 0.38, 0.52, 0.2, 0.34, 0.14, 0.05), 0.05, 3);
    melt(limb(ax, v, n, 0.06, -0.06, 0.54, 0.38, 0.06, 0.42, 0.09, 0.07), 0.04, 3);
    carve(egg(ax - 0.21, v + 0.13, n - 0.54, 0.14, 0.055, 0.1), 0.03, 3);
    melt(limb(x, v, n, 0, -0.06, 0.5, 0, -0.26, 0.62, 0.07, 0.11), 0.05, 3);
    melt(ball(ax - 0.11, v + 0.28, n - 0.53, 0.07), 0.03, 3);
    melt(tube(ax, v, n, [0.13, -0.27, 0.52, 0.06, 0.34, -0.36, 0.45, 0.07, 0.42, -0.64, 0.34, 0.06]), 0.04, 3);
    // The jaw closes round the mouth and runs to a blunt chin.
    melt(egg(x, v + 0.62, n - 0.14, 0.5, 0.42, 0.38), 0.08, 3);
    melt(egg(x, v + 0.88, n - 0.34, 0.22, 0.13, 0.14), 0.12, 3);
    const m = v + 0.52 + 0.8 * x * x;
    carve(max(abs(m) - 0.09, ax - 0.32, 0.32 - n), 0.04, 6);
  }
  return dist();
}, { step: 0.75 });

// --- Goldenstar Keycap: Sokratis ---------------------------------------------------------------------------------------------------------------------------------------------------------------------
// An owl of letters: a domed head as big as the key, curled horns, a braided band, huge eyes with
// pince-nez between them, and feathers spread like a moustache.

model('59d4b041', 'Goldenstar Keycap', 'Sokratis', 'body horn braid face eye pupil beak belly wing glass leaf', { braid: 'horn', wing: 'body', leaf: 'beak', glass: 'eye', belly: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S - 0.2;
  begin();
  add(smax(wedge(x, y, z, 0.95, 0.3, 1.5, 0.54, 0.3), hypot(x * 0.7, y * 0.7, z * 0.6) - 1.0, 0.16), 0);
  // Horns: a fat ribbed coil at each corner that ends in a curl.
  add(tube(ax, y, z, [0.3, 0.16, 1.62, 0.07, 0.4, 0.26, 1.5, 0.1, 0.6, 0.32, 1.48, 0.16, 0.82, 0.3, 1.42, 0.21, 0.92, 0.5, 1.28, 0.17]) - 0.018 * sin((ax * 1.3 + y - z) * 26), 1);
  if (n > -0.3) {
    // Feathers fan out from the beak to both sides.
    const w = v + 0.08, t = 0.03 * strands(x, w, -0.1, 19);
    add(egg(x, w, n - 0.2, 0.96, 0.5, 0.34) - t, 3);
    add(egg((ax - 0.52) * 0.96 - (w + 0.32) * 0.28, (w + 0.32) * 0.96 + (ax - 0.52) * 0.28, n - 0.4, 0.46, 0.17, 0.16) - t, 3);
    // Bib: rows of feathers fanned out like a shell.
    if (v < -0.2) add(egg(x, v + 0.68, n - 0.18, 0.7, 0.5, 0.36) - 0.07 * scales(atan2(x, -0.1 - v) * 0.62, -hypot(x, v + 0.1), 0.17, 0.19), 7);
    add(egg(ax - 0.93, v + 0.6, n - 0.06, 0.13, 0.4, 0.34), 8);
    // Great oval eyes, little lenses between them.
    add(egg(ax - 0.47, w - 0.1, n - 0.44, 0.31, 0.25, 0.16), 4);
    paint(max(disc(ax - 0.49, w - 0.1, 0.12), 0.42 - n), 5);
    add(egg(ax - 0.165, w - 0.07, n - 0.62, 0.16, 0.16, 0.08), 9);
    add(tube(x, v, n, [0, -0.16, 0.6, 0.08, 0, -0.32, 0.7, 0.13, 0, -0.56, 0.58, 0.03]), 6);
    // Two-ply braid across the forehead and down the temples.
    const s = atan2(v + 0.3, ax);
    add(min(...[0, 1].map((i) => tube(ax, v, n, [0, 0.62, 0.42, 0.085, 0.46, 0.54, 0.38, 0.085, 0.86, 0.22, 0.22, 0.085, 0.99, -0.2, 0.06, 0.07]) + 0.035 * sin(s * 24 + i * PI))) - 0.02 * sin(s * 24 + v * 28), 2);
    add(egg((x - 0.74) * 0.8 + (v - 0.6) * 0.6, (v - 0.6) * 0.8 - (x - 0.74) * 0.6, n - 0.32, 0.1, 0.2, 0.06), 10);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f0ece4', pupil: '#201e24', beak: '#e8a030' } });

// --- Coconut Keycaps: Melvi ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A cat made of icing, not quite set: a soft cube, iced nearly to the bottom in long tongues, with
// small round feet poking out below.

model('e6196cb5', 'Coconut Keycaps', 'Melvi', 'body ear eye base foot shine', { ear: 'body', base: 'body', foot: 'base' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const cube = smax(wedge(x, y, z, 0.96, 0.24, 1.22, 0.4, 0.3), hypot(x * 0.7, y * 0.7, z * 0.55) - 1.0, 0.14);
  add(cube + 0.05, 3);
  add(egg(ax - 0.62, v + 0.93, n - 0.3, 0.22, 0.19, 0.2), 4);
  add(limb(ax, v, n, 0.62, 0.6, 0.1, 0.8, 1.04, 0.12, 0.27, 0.07), 1);
  // The icing's edge: tongues either side of a deep notch left of the middle.
  const edge = -0.34 - 0.44 * abs(cos((PI * (x + 0.52)) / 0.72)) ** 0.45;
  melt(smax(cube - 0.03, (edge - v) * 0.75, 0.16), 0.03, 0);
  if (n > -0.2) {
    melt(limb(ax, v, n, 0.92, 0.02, 0.06, 0.96, -0.3, 0.08, 0.15, 0.13), 0.06, 0);
    add(ball(ax - 0.38, v - 0.2, n - 0.42, 0.14), 2);
    paint(ball(ax - 0.34, v - 0.26, n - 0.56, 0.05), 5);
    // The cat's mouth, very wide.
    melt(tube(ax, v, n, [0, 0.05, 0.42, 0.05, 0.22, 0.03, 0.42, 0.05, 0.38, -0.1, 0.42, 0.05, 0.54, -0.06, 0.4, 0.045]), 0.06, 0);
    carve(tube(ax, v, n, [0, -0.02, 0.49, 0.024, 0.2, -0.04, 0.49, 0.024, 0.35, -0.18, 0.48, 0.026, 0.53, -0.15, 0.45, 0.024, 0.6, -0.05, 0.43, 0.02]), 0.03, 0);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#1c1a1e', shine: '#f4f2f0' } });

// --- Lividity: Mute 2.0 ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Bound, gagged and wide awake: a lumpy block with small round eyes, its lower half wound in cloth.

model('c8a435ea', 'Lividity', 'Mute 2.0', 'body wrap eye', { wrap: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.22, 1.14, 0.36, 0.2) - 0.07 * noise(x * 4, y * 4, z * 4, 3) + 0.03, 0);
  melt(ball(ax - 0.7, v - 0.7, n - 0.08, 0.22), 0.14, 0);
  if (n > -0.3) {
    // Forehead creased towards the nose.
    if (dist() < 0.1 && v > 0.2) swell(0.026 * sin(atan2(x, v - 0.02) * 15) * clamp(1.6 - ax * 2.4));
    melt(limb(x, v, n, 0, 0.5, 0.34, 0, 0.12, 0.46, 0.09, 0.14), 0.08, 0);
    melt(ball(ax - 0.11, v - 0.06, n - 0.46, 0.09), 0.05, 0);
    carve(egg(ax - 0.09, v - 0.03, n - 0.57, 0.045, 0.055, 0.1), 0.02, 0);
    melt(hypot(disc(ax - 0.4, v - 0.2, 0.19), n - 0.37) - 0.05, 0.06, 0);
    add(ball(ax - 0.4, v - 0.2, n - 0.38, 0.165), 2);
    // Pockmarks on one cheek.
    const u = x - 0.76, w = v - 0.1;
    if (disc(u, w, 0.17, 0.2) < 0) carve(ball(every(u + (round(w / 0.1) & 1 ? 0.04 : 0), 4, 0.09), every(w, 4, 0.1), n - 0.38, 0.036), 0.015, 0);
  }
  // Cloth wound round and round the mouth, in thick twisted folds.
  const f = v + 0.5 + 0.08 * x;
  add(smax(wedge(x, y, z, 0.96, 0.24, 1.1, 0.44, 0.2), abs(f) - 0.42, 0.1) - 0.045 * sin((v * 1.1 + x * 0.5) * 15 + 2.4 * noise(x * 3, y * 3, z * 3, 7)) - 0.03 * noise(x * 6 + v * 5, v * 16 - x * 6, n * 6, 2), 1);
  return dist();
}, { step: 0.7 });
