// Sculpts modelled by eye from archive photos, like those in models14.js. The 200
// of this set are in models20.js to models23.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models22.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Bad and Booj Keys: Daffy v3 -----------------------------------------------------------------
// An angry duck from the brows down: tall eyes under a forehead that curls round them, and a heavy
// bill as wide as the cap that arches in the middle, sags on both sides and flicks up at the corners.

const daffyTop = (a) => -0.06 - 0.17 * smooth(0.12, 0.6, a) + 0.16 * smooth(0.72, 1.08, a);
const daffyLow = (a) => -0.52 - 0.44 * smooth(0.04, 0.52, a) + 0.5 * smooth(0.68, 1.14, a);
const daffyBrow = [0.07, -0.1, 0.3, 0.1, 0.13, 0.24, 0.36, 0.13, 0.32, 0.57, 0.32, 0.14, 0.6, 0.62, 0.27, 0.13, 0.86, 0.34, 0.2, 0.08];

model('35b3b98d', 'Bad and Booj Keys', 'Daffy v3', 'body mask white iris pupil bill lip', { mask: 'body', lip: 'bill' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.14, 0.34, 0.2), 0);
  if (n > -0.3) {
    const a = ax - 0.43, b = v - 0.13, p = a * 0.96 - b * 0.26, q = b * 0.96 + a * 0.26;
    if (n > 0) {
      const e = disc(p, q, 0.27, 0.44);
      melt(tube(ax, v, n, daffyBrow), 0.22, 0);
      paint(max(ax - 0.95, v - 0.62 + 0.7 * max(0, 0.3 - ax) + 0.7 * max(0, ax - 0.62), -v - 0.4), 1);
      carve(max(e, 0.24 - n), 0.05, 1);
      add(egg(p, q, n - 0.22, 0.26, 0.43, 0.15), 2);
      if (material() === 2) { const i = disc(p + 0.03, q + 0.1, 0.16, 0.2); paint(i, 3); paint(disc(p + 0.05, q + 0.15, 0.09, 0.115), 4); }
    }
    // Lower lip, then the bill on top of it.
    const T = daffyTop(ax), U = daffyLow(ax);
    add(smax(egg(x, v + 0.56, n - 0.08, 1.04, 0.62, 0.5), max(v + 0.4, min(U - 0.13, -0.84) - v) * 0.75, 0.08), 6);
    add(smax(egg(x, v + 0.42, n - 0.06, 1.19, 0.76, 0.64), max(v - T, U - v) * 0.66, 0.14) - 0.02, 5);
  }
  // Ruffled feathers along the bottom.
  if (y < -0.5 && z < 0.5) melt(ball(every(x, 7, 0.27), y + 0.84, z - 0.12, 0.15), 0.1, 0);
  return dist();
}, { step: 0.6, defaults: { white: '#f3f1ee', iris: '#17151a', pupil: '#17151a' } });

// --- Bad Habit Caps: The Graduate ----------------------------------------------------------------
// A tired round bear: a tall smooth head, big heavy eyes that nearly reach the crown, a button nose
// and a muzzle like a pear.

model('2eef150', 'Bad Habit Caps', 'The Graduate', 'body ear white irisL irisR lidL lidR pupilL pupilR nose muzzle ray', { ear: 'body', white: 'body', irisL: 'white', irisR: 'irisL', lidL: 'irisL', lidR: 'lidL', pupilL: 'lidL', pupilR: 'pupilL', nose: 'body', muzzle: 'body', ray: 'irisL' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A head that is broadest at the cheeks.
  const w = 1.04 - 0.16 * smooth(-0.3, 0.9, v), px = ax / w, py = (y - 0.02) / 1.02, pz = max(z - 0.42, 0) / 1.08;
  const q = (px ** 2.5 + abs(py) ** 2.5 + pz ** 2.3) ** 0.41;
  add(smax(smax((q - 1) * 0.8, n - 0.7 + 0.16 * v * v, 0.5), -z, 0.06), 0);
  // Ears on the shoulders of the head.
  melt(egg(ax - 0.8, v - 0.72, n + 0.06, 0.24, 0.24, 0.17), 0.06, 0);
  add(egg(ax - 0.81, v - 0.72, n - 0.07, 0.15, 0.15, 0.07), 1);
  if (n > 0) {
    // Whites, leaning towards each other, sagging under the iris.
    const a = ax - 0.44, b = v - 0.24, p = a * 0.985 + b * 0.17, r = b * 0.985 - a * 0.17;
    const e = egg(p * (1 + 0.2 * r), r, n - 0.5, 0.335, 0.48, 0.25);
    add(e, 2);
    if (e < 0.2) {
      const L = x < 0, i = disc(p, r - 0.13, 0.22, 0.25);
      raise(i, 0.03, L ? 3 : 4, 0.03);
      if (dist() < 0.05 && i < 0) {
        const k = atan2(r - 0.02, p) * 5;
        if (r > 0.05 && sin(k + 1.6) > 0.35 && i < -0.03) { paint(-1, 11); swell(0.012); }
      }
      add(egg(p, r - 0.38, n - 0.63, 0.19, 0.085, 0.14), L ? 5 : 6);
      add(egg(p, r - 0.02, n - 0.76, 0.115, 0.115, 0.09), L ? 7 : 8);
    }
    // Muzzle and nose.
    const m = v + 0.44;
    add(egg(x / (1 - 0.42 * m), m, n - 0.6, 0.52, 0.42, 0.42) * 0.85, 10);
    add(egg(x, v + 0.03, n - 0.85, 0.22, 0.14, 0.14), 9);
  }
  return dist();
}, { step: 0.7 });

// --- IISUDAS STUDIO: CYCLOPS MONSTER -------------------------------------------------------------
// One eye as big as the face, a wide torn grin of interlocking fangs under it, and hair combed
// straight back.

model('16a03fb2', 'IISUDAS STUDIO', 'CYCLOPS MONSTER', 'body hair ball iris gum tooth ear gap', { ear: 'body', ball: 'body', iris: 'gum', gap: 'gum' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.44, 1.12, 0.4, 0.4), 0);
  // Hair from temple to temple, in thick wet strands.
  const front = min(v - 0.4 + 0.9 * max(0, ax - 0.62), 0.14 - n + 0.25 * max(0, 0.4 - z));
  const h = smax(box(x, y - 0.06, z - 0.62, 1.06 - 0.1 * z, 1.04 - 0.1 * z, 0.74, 0.5), max(-front, 0.34 - z), 0.06);
  if (h < 0.12) {
    const a = atan2(x, v - 0.1) * 15 + 6 * n;
    add(h - 0.034 * sin(a) - 0.012 * sin(a * 2.1 + 1), 1);
  } else add(h - 0.05, 1);
  // Ears.
  const f = v + 0.2;
  melt(egg(ax - 1.0, f, n - 0.06, 0.17, 0.29, 0.22), 0.04, 6);
  if (ax > 0.9 && n > 0) carve(abs(disc(ax - 1.03, f - 0.02, 0.085, 0.15)) - 0.02 + max(0, 0.1 - n), 0.02, 6);
  if (n > -0.1) {
    const U = -0.35 + 0.42 * x * x, L = -0.93 + 0.62 * x * x;
    // The eyeball, cut off by the gums.
    add(smax(egg(x, v - 0.13, n - 0.12, 0.93, 0.86, 0.6), U - 0.02 - v, 0.05), 2);
    carve(hypot(disc(x, v - 0.17, 0.43), (n - 0.72) * 0.8) - 0.055, 0.05, 2);
    add(egg(x, v - 0.17, n - 0.55, 0.35, 0.35, 0.28), 3);
    // Jaw: a dark mouth between two ragged strips of gum.
    if (v < 0.25 && n > 0) {
      melt(smax(egg(x, v + 0.42, n - 0.1, 0.97, 0.64, 0.54), max(v - U, L - v) * 0.8, 0.05), 0.03, 7);
      const s = dist();
      if (s < 0.3) {
        const j = 0.035 * noise(x * 9, v * 9, 1, 5), t = clamp((v - L) / (U - L));
        const up = abs(every(x, 7, 0.27)) - 0.118 * clamp(t * 1.5 - 0.08), lo = abs(every(x, 6, 0.27)) - 0.105 * clamp(0.95 - t * 1.4);
        const lim = max(v - U, L - v, ax - 0.95);
        add(smax(max(lo * 0.8, lim), s - 0.06, 0.03), 5);
        add(smax(max(up * 0.8, lim), s - 0.1, 0.04), 5);
        add(smax((abs(v - U - 0.01) - 0.055 - j) * 0.8, max(s - 0.13 - j, ax - 0.97), 0.05), 4);
        add(smax((abs(v - L + 0.01) - 0.045 - j) * 0.8, max(s - 0.1 - j, ax - 0.95), 0.05), 4);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- B.o.B Handcraft: Skeleton Gengar ------------------------------------------------------------
// Half of the grinning ghost is torn away, and the skull under it grins just the same: a smooth head
// on a low tray, two stout horns, a short crest and one wide band of big teeth.

const gengarTufts = [[-0.3, 0.8, -0.37, 1.02, 0.1], [-0.12, 0.86, -0.15, 1.1, 0.11], [0.08, 0.86, 0.1, 1.08, 0.1], [0.25, 0.82, 0.31, 1.0, 0.09]];
const gengarHoles = [[0.86, 0.2, 0.05], [0.84, -0.06, 0.04]];

model('40b4847e', 'B.o.B Handcraft', 'Skeleton Gengar', 'body bone horn tooth eye socket pupil', { bone: 'body', horn: 'bone', tooth: 'bone', eye: 'tooth' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The tray it sits in, with a lip in front of the teeth.
  add(cap(x, y, z, 0.94, 0.3, 0, 0.42), 0);
  // Skull first, hide over the left of it.
  const split = x - 0.02 - 0.26 * smooth(-0.3, 0.75, v) + 0.07 * sin(v * 3.4);
  const head = smax(egg(x, y - 0.06, z - 0.34, 0.97, 0.95, 1.0), n - 0.64, 0.3);
  melt(head + 0.05, 0.05, split > 0 && z > 0.36 ? 1 : 0);
  add(smax(head - 0.02, split, 0.06), 0);
  // The torn edge round the back of the skull.
  add(smax(head - 0.01, max(0.76 - x - 0.2 * v + 0.03 * sin(v * 14), v - 0.5), 0.05), 0);
  // Ears: hide on the left, bone on the right.
  melt(tube(x, v, n, [-0.58, 0.5, -0.02, 0.36, -0.7, 0.8, 0.02, 0.22, -0.8, 1.16, 0.06, 0.03]), 0.16, 0);
  add(tube(x, v, n, [0.6, 0.52, 0.02, 0.32, 0.74, 0.82, 0.1, 0.2, 0.88, 1.14, 0.18, 0.035]), 2);
  // A short crest along the crown.
  for (const [a, b, p, q, r] of gengarTufts) melt(limb(x, v, n, a, b, -0.04, p, q, 0.0, r, 0.03), 0.09, 0);
  if (n > 0) {
    // The living eye: a slanted leaf under a hard brow.
    const p = (x + 0.44) * 0.9 - (v - 0.12) * 0.43, q = (v - 0.12) * 0.9 + (x + 0.44) * 0.43;
    melt(limb(p, q, n, -0.3, 0.1, 0.36, 0.3, 0.09, 0.56, 0.1, 0.12), 0.2, 0);
    const lens = smax(disc(p, q - 0.08, 0.37, 0.3), q - 0.01, 0.03);
    carve(max(lens - 0.02, 0.2 - n), 0.03, 0);
    add(smax(egg(x, v + 0.1, n - 0.1, 0.9, 0.8, 0.53), lens, 0.03), 4);
    if (material() === 4) paint(disc(p - 0.08, q + 0.08, 0.06, 0.08), 6);
    // The empty one, mirrored and larger.
    const s = (x - 0.44) * 0.87 + (v - 0.12) * 0.49, t = (v - 0.12) * 0.87 - (x - 0.44) * 0.49;
    const hole = smax(disc(s, t - 0.08, 0.38, 0.33), t - 0.04, 0.03);
    melt(limb(s, t, n, -0.3, 0.13, 0.52, 0.32, 0.13, 0.36, 0.1, 0.1), 0.16, 1);
    carve(max(hole, 0.2 - n), 0.05, 5);
    // Nerve holes on the cheekbone.
    for (const [a, b, r] of gengarHoles) carve(max(disc(x - a, v - b, r), 0.0 - n), 0.02, 5);
    // Grin: one band of big square teeth, up at both ends.
    const g = v + 0.55 - 0.5 * x * x, band = max(abs(g) - 0.24 * (1 - 0.3 * x * x), abs(x) - 0.9);
    carve(max(band - 0.035, 0.3 - n), 0.05, 0);
    const j = every(x - 0.02, 8, 0.23 - 0.02 * abs(x));
    add(smax(smax(egg(x, v + 0.35, n - 0.18, 0.98, 0.68, 0.53), band, 0.07), 0.008 - (0.115 - abs(j)), 0.05), 3);
  }
  return dist();
}, { step: 0.6, defaults: { socket: '#17151a', pupil: '#17151a' } });

// --- Gooey Keys: Hecky ---------------------------------------------------------------------------
// An ape with two sawn-off horns like goggles, a long smooth muzzle that smirks at one corner, on a
// key covered in knotted wool.

model('68afe443', 'Gooey Keys', 'Hecky', 'body face horn socket eye nose tooth mouth rope', { horn: 'face', socket: 'face', nose: 'face', rope: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.12, 0.24, 0.16), 0);
  // Wool: plaits side by side, down the flanks and over the top.
  if (dist() < 0.09) {
    const side = ax > abs(y) && z < 1.0, u = side ? y : x, w = side || z < 0.95 ? z : y, c = floor(u / 0.36), t = u / 0.36 - c - 0.5;
    swell(0.1 * (1 - 3.6 * t * t) * (0.66 + 0.34 * sin(w * 21 + (c & 1) * 3.1 + 5 * abs(t))) * smooth(0, 0.35, z) - 0.02);
  } else swell(0.05);
  if (n > -0.3) {
    // Whiskers: a fistful of cords on either cheek.
    const wy = v + 0.42 + 0.35 * (ax - 0.75);
    add(smax(egg(ax - 0.8, v + 0.4, n - 0.2, 0.28, 0.46, 0.3), abs(every(wy, 5, 0.17)) - 0.08, 0.06), abs(every(wy, 5, 0.17) - wy) > 0.1 && abs(every(wy, 5, 0.17) - wy) < 0.2 ? 8 : 0);
    // The mask of the face, wide at the eyes and narrow at the jaw.
    const w = 0.55 + 0.27 * smooth(-0.42, -0.02, v), f = smax(egg(x, v - 0.02, n - 0.1, 0.96, 1.0, 0.46), ax - w, 0.14);
    melt(smax(f, v - 0.8, 0.1), 0.02, 1);
    // The muzzle, one smooth swelling from the eyes to the chin.
    melt(limb(x, v * 0.96, n, 0, -0.16, 0.42, 0.03, -0.5, 0.48, 0.32, 0.5), 0.16, 1);
    if (n > 0) {
      // Eyes at the bottom of deep sockets.
      carve(egg(ax - 0.4, v - 0.15, n - 0.62, 0.25, 0.2, 0.32), 0.06, 3);
      add(egg(ax - 0.4, v - 0.13, n - 0.34, 0.13, 0.13, 0.11), 4);
      // Two nostrils in a low soft nose.
      melt(egg(x, v - 0.03, n - 0.66, 0.24, 0.17, 0.14), 0.12, 5);
      carve(egg(ax - 0.09, v + 0.03, n - 0.84, 0.04, 0.06, 0.08), 0.03, 7);
      // A smirk low on the muzzle, higher on one side, with two teeth in it.
      const p = (x - 0.13) * 0.94 + (v + 0.6) * 0.34, q = (v + 0.6) * 0.94 - (x - 0.13) * 0.34, m = smax(disc(p, q - 0.04, 0.34, 0.2), q - 0.01 - 1.1 * p * p, 0.04);
      carve(max(m, 0.68 - n), 0.05, 7);
      add(smax(box(p - 0.01 - 0.115 * (p > 0.01 ? 1 : -1), q + 0.02, n - 0.78, 0.112, 0.085, 0.14, 0.05), dist() - 0.13, 0.04), 6);
    }
    // Horn stumps.
    add(smax(limb(ax, v, n, 0.41, 0.6, 0.1, 0.42, 0.7, 0.58, 0.36, 0.38), n + 0.12 * (v - 0.7) - 0.74, 0.07), 2);
    // A plait falling between them.
    add(tube(x, v, n, [0, 1.02, 0.16, 0.11, 0, 0.78, 0.42, 0.11, 0, 0.62, 0.5, 0.08]) - 0.025 * sin(v * 34 + 3 * sign(x)), 0);
    add(egg(x, v - 0.44, n - 0.6, 0.1, 0.11, 0.09), 0);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#17151a', tooth: '#f2ecdc', mouth: '#2a1618' } });

// --- Bro Caps: Bowsette --------------------------------------------------------------------------
// A shouting princess: huge round eyes, an open mouth with fangs, horns at the corners, a small crown,
// and hair in thick locks that part over the nose and curl in under the jaw.

const bowsetteHorn = [0.8, 1.0, -0.12, 0.03, 0.92, 0.88, 0, 0.1, 1.0, 0.62, 0.1, 0.15, 0.98, 0.36, 0.14, 0.15, 0.9, 0.2, 0.1, 0.1];
const bowsetteLash = [0.12, 0.13, 0.62, 0.035, 0.24, 0.27, 0.6, 0.055, 0.44, 0.33, 0.55, 0.06, 0.64, 0.25, 0.47, 0.055, 0.77, 0.06, 0.4, 0.045];
const bowsetteSide = [0.9, 0.3, 0.22, 0.13, 0.99, -0.14, 0.2, 0.15, 0.97, -0.52, 0.24, 0.15, 0.86, -0.82, 0.29, 0.09, 0.7, -0.98, 0.34, 0.02];
const bowsetteTip = [0.92, -0.4, 0.2, 0.15, 1.02, -0.74, 0.18, 0.12, 1.1, -1.0, 0.16, 0.03];
const bowsetteFringe = [0.04, 0.94, 0.14, 0.24, 0.42, 0.78, 0.22, 0.26, 0.76, 0.52, 0.28, 0.18, 0.96, 0.24, 0.32, 0.03];
const bowsetteFringe2 = [0.06, 0.82, 0.28, 0.2, 0.32, 0.62, 0.38, 0.18, 0.6, 0.44, 0.44, 0.11, 0.8, 0.28, 0.42, 0.02];
const bowsetteMiddle = [0, 0.92, 0.22, 0.22, -0.02, 0.62, 0.4, 0.2, 0.02, 0.36, 0.5, 0.13, 0.05, 0.14, 0.58, 0.02];

model('774b08ae', 'Bro Caps', 'Bowsette', 'body skin white iris pupil lash horn crown jewel mouth fang drop stud', { skin: 'body', horn: 'body', crown: 'body', jewel: 'crown', drop: 'horn', stud: 'crown', iris: 'white' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.3, 1.12, 0.26, 0.24), 0);
  // Ears, earrings, and a studded collar along the bottom.
  add(egg(ax - 1.08, v + 0.2, n - 0.18, 0.12, 0.18, 0.13), 1);
  add(ball(ax - 1.08, v + 0.47, n - 0.2, 0.125), 11);
  if (y < -0.6 && z < 0.5) add(limb(every(x, 5, 0.3), y, z, 0, -0.96, 0.12, 0, -1.06, 0.08, 0.09, 0.03), 12);
  if (n > -0.3) {
    // The face, and the back hair either side of it.
    add(smax(egg(x, v + 0.22, n - 0.12, 0.98, 0.94, 0.48), 0.12 - z, 0.05), 1);
    // Horns hugging the corners.
    add(tube(ax, v, n, bowsetteHorn), 6);
    if (n > 0) {
      // Eyes, wide open under thick lashes.
      const a = ax - 0.43, b = v - 0.0;
      carve(egg(a, b, n - 0.62, 0.32, 0.32, 0.15), 0.04, 1);
      add(egg(a, b, n - 0.4, 0.305, 0.305, 0.19), 2);
      const i = disc(a + 0.02, b, 0.185, 0.215);
      if (material() === 2 && dist() < 0.05) { paint(i, 3); paint(i + 0.085, 4); paint(disc(a + 0.085, b - 0.095, 0.045, 0.055), 2); }
      add(tube(ax, v, n, bowsetteLash), 5);
      melt(egg(x, v + 0.32, n - 0.58, 0.05, 0.045, 0.06), 0.06, 1);
      // Mouth.
      const m = smax(disc(x, v + 0.58, 0.35, 0.34), v + 0.46 - 0.12 * x * x, 0.06);
      carve(max(m, 0.42 - n), 0.05, 9);
      add(limb(ax, v, n, 0.24, -0.44, 0.58, 0.2, -0.64, 0.62, 0.075, 0.015), 10);
    }
    // Side locks.
    melt(tube(ax, v, n, bowsetteSide), 0.03, 0);
    add(tube(ax, v, n, bowsetteTip), 0);
    // The fringe: heavy locks from the crown to the temples, one between the eyes.
    const f = min(tube(ax, v, n, bowsetteFringe), tube(ax, v, n, bowsetteFringe2), tube(x, v, n, bowsetteMiddle));
    if (f < 0.1) add(f - 0.012 * sin((ax * 0.8 + v) * 22), 0); else add(f, 0);
  }
  // Crown.
  const cy = y - 0.5, cz = z - 1.45 + 0.25 * cy, ring2 = hypot(x, cy);
  add(smax(abs(ring2 - 0.28 - 0.12 * cz) - 0.06, max(-cz - 0.25, cz - 0.14 - 0.12 * cos(atan2(x, -cy) * 5)), 0.03) * 0.8, 7);
  add(egg(x, cy, cz - 0.03, 0.2, 0.2, 0.2), 8);
  return dist();
}, { step: 0.65, defaults: { pupil: '#17151a', lash: '#1b191e', white: '#f1efec', fang: '#f4f2ee', mouth: '#c8323c' } });

// --- SM caps: SM x Bro Caps- Bang Bowsette -------------------------------------------------------
// The princess again with curls, half of her face down to the bone and a skull pinned in her hair.

const bangFringe = [0.0, 0.92, 0.28, 0.16, -0.26, 0.8, 0.38, 0.23, -0.54, 0.62, 0.4, 0.22, -0.78, 0.46, 0.36, 0.12, -0.72, 0.36, 0.44, 0.06];
const bangMiddle = [0.14, 0.96, 0.28, 0.17, 0.18, 0.72, 0.42, 0.21, 0.08, 0.46, 0.52, 0.17, -0.06, 0.34, 0.56, 0.1, -0.08, 0.46, 0.62, 0.05];
const bangRight = [0.36, 0.8, 0.36, 0.12, 0.6, 0.48, 0.4, 0.12, 0.84, 0.36, 0.34, 0.1, 0.9, 0.46, 0.34, 0.05];
const bangLeftCurl = [-0.8, 0.34, 0.3, 0.09, -0.9, 0.0, 0.32, 0.1, -0.84, -0.32, 0.36, 0.1, -0.64, -0.48, 0.44, 0.09, -0.54, -0.34, 0.5, 0.06, -0.66, -0.28, 0.5, 0.04];
const bangRightCurl = [0.88, 0.34, 0.28, 0.08, 0.92, -0.06, 0.32, 0.09, 0.9, -0.4, 0.36, 0.1, 0.74, -0.62, 0.42, 0.1, 0.58, -0.52, 0.5, 0.07, 0.68, -0.42, 0.5, 0.05];

model('4fdde307', 'SM caps', 'SM x Bro Caps- Bang Bowsette', 'body skin skull white iris pupil lash horn mouth fang drop stud medal relic socket', { skull: 'skin', iris: 'white', horn: 'body', drop: 'horn', stud: 'drop', medal: 'horn', relic: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.12, 0.26, 0.14), 0);
  add(egg(ax - 1.04, v + 0.16, n - 0.18, 0.12, 0.18, 0.13), 1);
  add(ball(ax - 1.05, v + 0.46, n - 0.2, 0.115), 10);
  if (y < -0.6 && z < 0.5) add(limb(every(x, 5, 0.3), y, z, 0, -0.96, 0.14, 0, -1.06, 0.1, 0.09, 0.03), 11);
  if (n > -0.3) {
    const bone = x > 0.04;
    add(smax(egg(x, v + 0.24, n - 0.12, 0.92, 0.88, 0.46), 0.16 - z, 0.05) + (bone ? 0.03 : 0), bone ? 2 : 1);
    add(tube(ax, v, n, bowsetteHorn), 7);
    if (n > 0) {
      if (!bone) {
        // The living eye.
        const a = x + 0.38, b = v + 0.06;
        carve(egg(a, b, n - 0.62, 0.27, 0.26, 0.14), 0.05, 1);
        add(egg(a, b, n - 0.4, 0.255, 0.245, 0.17), 3);
        const i = disc(a - 0.02, b, 0.15, 0.18);
        if (material() === 3 && dist() < 0.05) { paint(i, 4); paint(disc(a - 0.02, b, 0.05, 0.12), 5); paint(disc(a + 0.06, b - 0.08, 0.035, 0.045), 3); }
        add(tube(-x, v, n, bowsetteLash), 6);
        melt(egg(x + 0.02, v + 0.3, n - 0.58, 0.07, 0.06, 0.07), 0.05, 1);
      } else {
        // The bare one, a dent with a hole in it, and half a nose.
        carve(egg(x - 0.4, v + 0.06, n - 0.62, 0.27, 0.25, 0.2), 0.1, 2);
        carve(max(disc(x - 0.4, v + 0.05, 0.13, 0.135), 0.2 - n), 0.03, 14);
        carve(max(poly(x - 0.04, v + 0.28, [0, 0.08, 0.1, -0.06, 0, -0.08]), 0.4 - n), 0.02, 14);
        carve(egg(x - 0.6, v + 0.42, n - 0.56, 0.14, 0.12, 0.14), 0.08, 2);
      }
      const m = smax(disc(x - 0.03, v + 0.55, 0.31, 0.3), v + 0.46 - 0.1 * x * x, 0.06);
      carve(max(m, 0.42 - n), 0.05, 8);
      add(limb(abs(x - 0.03), v, n, 0.22, -0.44, 0.57, 0.18, -0.6, 0.61, 0.065, 0.012), 9);
    }
    // Curls down the sides and three heavy waves over the brow.
    add(min(tube(x, v, n, bangLeftCurl), tube(x, v, n, bangRightCurl)), 0);
    add(tube(ax, v, n, bowsetteTip), 0);
    const f = min(tube(x, v, n, bangFringe), tube(x, v, n, bangMiddle), tube(x, v, n, bangRight));
    if (f < 0.1) add(f - 0.014 * sin((x * 0.6 + v * 0.9) * 30), 0); else add(f, 0);
    // The brooch.
    const a = x - 0.68, b = v - 0.82, t = n - 0.26;
    add(smax(disc(a, b, 0.33, 0.33), abs(t) - 0.08, 0.05), 12);
    if (hypot(a, b) < 0.45) {
      add(min(egg(a, b - 0.05, t - 0.1, 0.2, 0.19, 0.15), box(a, b + 0.16, t - 0.1, 0.115, 0.09, 0.1, 0.05)), 13);
      carve(ball(abs(a) - 0.085, b - 0.0, t - 0.25, 0.062), 0.02, 14);
      if (abs(b + 0.17) < 0.06) carve(max(abs(every(a, 3, 0.07)) - 0.01, 0.1 - t), 0.01, 14);
    }
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#17151a', lash: '#1b191e', white: '#f1efec', fang: '#f4f2ee', mouth: '#d2606c', socket: '#17151a' } });

// --- Animech: Mecko ------------------------------------------------------------------------------
// A small pilot standing upright in a hood built from car parts, gritting his teeth.

// His face is steeper than most: v runs up it, n comes out of it.
const meckoC = cos(0.96), meckoS = sin(0.96);

model('5779c10b', 'Animech', 'Mecko', 'body wheel hub shield horn snout plate brow face eye nose tooth bolt cuff chest foot strap lip', { hub: 'wheel', shield: 'wheel', horn: 'shield', snout: 'body', plate: 'shield', brow: 'plate', nose: 'plate', bolt: 'plate', cuff: 'bolt', chest: 'bolt', foot: 'wheel', strap: 'brow', eye: 'wheel' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.9, v = y * meckoC + Z * meckoS, n = Z * meckoC - y * meckoS;
  begin();
  // The hood: as wide as the key, straight up the sides, round over the top.
  const hull = smax(box(x, y, z - 0.86, 0.98, 0.98, 1.02, 0.2), hypot(ax * 0.86, max(z - 0.78, 0)) - 0.95, 0.16);
  add(smax(smax(hull, n - 0.4, 0.18), y * 0.55 + z * 0.835 - 1.5, 0.3), 0);
  // One large gear in either flank.
  if (ax > 0.7) {
    const p = y - 0.12, q = z - 0.78, g = hypot(p, q);
    add(smax(abs(g - 0.42) - 0.11, abs(ax - 0.98) - 0.09, 0.05), 1);
    add(smax(g - 0.18, abs(ax - 0.98) - 0.13, 0.05), 2);
  }
  // Shield over the crown.
  const w = v - 0.92;
  if (n > -0.6 && w > -0.5) {
    add(smax(poly(ax, w, [0, 0.2, 0.2, 0.22, 0.4, 0.04, 0.3, -0.06, 0.2, -0.06, 0.1, -0.26, 0, -0.26]), abs(n - 0.12 + 0.75 * w) - 0.15, 0.05), 3);
    carve(max(poly(ax, w, [0, 0.12, 0.07, 0.12, 0, 0]), 0.16 - n - 0.75 * w), 0.02, 3);
  }
  if (n > 0) {
    // Two wheels at the top corners.
    const a = (ax - 0.62) * 0.95 - (n - 0.42) * 0.31, t = (n - 0.42) * 0.95 + (ax - 0.62) * 0.31, b = v - 0.62, d = hypot(a, b);
    add(smax(d - 0.395, abs(t) - 0.21, 0.12), 1);
    carve(smax(d - 0.27, 0.14 - t, 0.02), 0.02, 1);
    add(smax(d - 0.265, abs(t - 0.06) - 0.1, 0.03), 2);
    if (d < 0.27) { const k = (2 * PI) / 5, th = atan2(b, a) + 0.3, f = th - k * round(th / k); carve(max(disc(d * cos(f) - 0.14, d * sin(f), 0.07, 0.045), 0.06 - t), 0.015, 1); }
    // A snout between them, with its horn.
    melt(egg(x, v - 0.44, n - 0.42, 0.26, 0.19, 0.22), 0.03, 5);
    carve(egg(ax - 0.1, v - 0.41, n - 0.63, 0.03, 0.04, 0.06), 0.01, 5);
    add(limb(x, v, n, 0, 0.6, 0.56, 0, 0.92, 0.6, 0.11, 0.04), 4);
    // The face: a wide band under the wheels, broadest at the cheeks.
    const open = smax(ax - 0.7 + 0.5 * max(0, -0.46 - v) - 0.06 * smooth(0, -0.3, v), abs(v + 0.27) - 0.45, 0.08);
    carve(smax(open - 0.05, 0.22 - n, 0.04), 0.03, 0);
    add(smax(egg(x, v + 0.26, n + 0.12, 1.05, 1.0, 0.6), open, 0.07), 8);
    // Eyes: slashes that drop towards the nose.
    const p = (ax - 0.42) * 0.94 + (v + 0.12) * 0.34, q = (v + 0.12) * 0.94 - (ax - 0.42) * 0.34, s = dist();
    add(smax(poly(p, q, [-0.28, -0.02, -0.24, 0.13, 0.24, 0.13, 0.29, -0.02, 0.06, -0.13]), s - 0.03, 0.02), 9);
    // Heavy brow in three pieces.
    add(box((ax - 0.42) * 0.96 + (v - 0.13) * 0.28, (v - 0.13) * 0.96 - (ax - 0.42) * 0.28, n - 0.42, 0.22, 0.075, 0.13, 0.045), 7);
    add(box(x, v - 0.13, n - 0.44, 0.19, 0.1, 0.13, 0.05), 6);
    // Nose plate.
    add(smax(poly(ax, v + 0.2, [0, 0.08, 0.09, 0.07, 0.17, -0.05, 0.13, -0.08, 0, -0.02]), s - 0.06, 0.03), 10);
    // A broad gritted grin.
    const j = v + 0.54 - 0.6 * x * x, m = smax(ax - 0.52, abs(j) - 0.155, 0.08);
    melt(smax(m - 0.03, s - 0.04, 0.03), 0.03, 8);
    if (dist() < 0.05 && m < 0) paint(-1, m > -0.032 || abs(j - 0.03 * (abs(every(x, 4, 0.26)) * 15 - 1)) < 0.02 ? 17 : 11);
    // A bolt for a scarf over the vented chest.
    add(limb(x, v, n, -0.36, -0.84, 0.46, 0.36, -0.84, 0.46, 0.1, 0.1), 12);
    add(smax(hypot(v + 0.84, n - 0.46) - 0.155, abs(ax - 0.43) - 0.075, 0.04), 13);
    add(smax(poly(ax, v, [0, -0.85, 0.32, -0.85, 0.36, -1.4, 0, -1.4]), n - 0.47 + 0.2 * ax, 0.05), 14);
  }
  // Knees at the bottom corners.
  if (z < 0.8 && y < 0) {
    add(box((ax - 0.74) * 0.94 + (z - 0.4) * 0.34, y + 0.88, (z - 0.4) * 0.94 - (ax - 0.74) * 0.34, 0.09, 0.16, 0.32, 0.05), 16);
    add(egg(ax - 0.9, y + 0.88, z - 0.26, 0.2, 0.23, 0.28), 15);
  }
  return dist();
}, { step: 0.6, defaults: { face: '#f0cfa4', tooth: '#fffaf0', lip: '#a86c4a' } });

// --- Sinpra Caps: Tengu V2 -----------------------------------------------------------------------
// A mountain spirit in a foul mood: tufted brows, a long blunt nose, a frown and a curled beard.

const tenguFrown = [0, -0.22, 0.58, 0.115, 0.3, -0.26, 0.56, 0.115, 0.54, -0.38, 0.48, 0.11, 0.72, -0.56, 0.4, 0.095];

model('467e8c1d', 'Sinpra Caps', 'Tengu V2', 'body brow tuft eye nose mouth curl', { tuft: 'brow', nose: 'body', curl: 'body', mouth: 'brow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.3, 1.26, 0.3, 0.24), 0);
  if (n > -0.3) {
    // Brow bone in two halves, folds at the temples, cheeks.
    melt(egg(ax - 0.44, v - 0.86, n - 0.04, 0.5, 0.26, 0.34), 0.08, 0);
    melt(tube(ax, v, n, [0.84, 0.84, 0.12, 0.07, 0.94, 0.5, 0.14, 0.07, 0.86, 0.2, 0.22, 0.06]), 0.06, 0);
    melt(egg(ax - 0.5, v + 0.12, n - 0.2, 0.42, 0.26, 0.26), 0.12, 0);
    if (n > 0) {
      add(ball(ax - 0.44, v - 0.5, n - 0.3, 0.215), 3);
      // Nose: long, blunt, and nearly square.
      melt(egg(ax - 0.2, v + 0.02, n - 0.42, 0.2, 0.13, 0.17), 0.06, 0);
      add(box(x, v - 0.32 + 0.12 * (n - 0.6), n - 0.68, 0.2 + 0.05 * smooth(0.6, 1.1, n), 0.31, 0.58, 0.14) * 0.9, 4);
      // The frown.
      add(tube(ax, v, n, tenguFrown), 5);
      // A beard rolled into two curls.
      const a = ax - 0.36, b = v + 0.84;
      melt(egg(a, b, n - 0.24, 0.4, 0.33, 0.27), 0.05, 0);
      const s = dist();
      if (s < 0.12) { const g = coil(b, a, 0, 0.27, 1.45, 0.045, 0.1); add(smax(g, s - 0.05, 0.04), 6); }
    }
    // Tufts of hair, combed outwards.
    const e = egg((ax - 0.46) * 0.97 - (v - 0.84) * 0.22, (v - 0.84) * 0.97 + (ax - 0.46) * 0.22, n - 0.34, 0.34, 0.2, 0.18);
    add(e < 0.08 ? e - 0.018 * sin((v - 0.2 * ax) * 52 + 5 * noise(x * 7, v * 7, 1, 2)) : e, 1);
    const g = egg((ax - 0.83) * 0.9 - (v + 0.06) * 0.43, (v + 0.06) * 0.9 + (ax - 0.83) * 0.43, n - 0.24, 0.3, 0.2, 0.22);
    add(g < 0.08 ? g - 0.018 * sin((v + 0.5 * ax) * 50 + 5 * noise(x * 7, v * 7, 1, 2)) : g, 2);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f2efe8' } });

// --- Bad and Booj Keys: CKC x BAD Tamagotchu -----------------------------------------------------
// A tall key hatched like an egg: a screen fills the jagged window in its top, and three round
// buttons sit in a row just under it.

const tamagotchuHole = [-0.4, 0.42, -0.26, 0.4, -0.16, 0.5, -0.02, 0.43, 0.14, 0.52, 0.24, 0.42, 0.4, 0.44, 0.37, 0.18, 0.44, 0.06, 0.36, -0.08, 0.42, -0.36, 0.22, -0.38, 0.12, -0.5, -0.02, -0.4, -0.14, -0.48, -0.24, -0.38, -0.42, -0.36, -0.36, -0.1, -0.44, 0.04, -0.36, 0.16];

model('9a98b58f', 'Bad and Booj Keys', 'CKC x BAD Tamagotchu', 'body lining screen left middle right', { lining: 'body', middle: 'left', right: 'middle' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.68, 0.12, 0.01, 1.3), 0);
  const w = y - 0.03;
  // The crack that runs round the shell.
  if (z < 1.24 && ax > 0.4 && dist() > -0.1) carve(max(abs(y - 0.06 - (z > 0.62 ? 0.07 : 0)) - 0.028, -dist() - 0.08), 0.015, 0);
  if (z > 0.9) {
    const h = poly(x / 1.25, w / 1.17, tamagotchuHole) * 1.15;
    carve(max(h, 1.12 - z), 0.02, 1);
    if (z < 1.3 && h < 0.02) add(smax(rect(x, w, 0.395, 0.455, 0.09), z - 1.25 + 0.12 * (x * x + w * w), 0.05), 2);
  }
  // Buttons.
  if (y < -0.4) {
    const u = z - 0.92, b = min(hypot(x + 0.29, u), hypot(x, u), hypot(x - 0.29, u)), f = -y - 0.77;
    add(smax(b - 0.115, abs(f) - 0.12, 0.06), x < -0.145 ? 3 : x < 0.145 ? 4 : 5);
  }
  return dist();
}, { step: 0.6, defaults: { screen: '#8c9a94' } });

// --- Bogan Caps: Curmudgeon ---------------------------------------------------------------------------
// A sour old face that fills the cap, turned to one side: heavy brows over mismatched eyes, a hooked
// nose, deep folds, and a wide snarl of big teeth over a bare jaw.

const CURMUDGEON_BROW = [-0.04, 0.54, 0.46, 0.08, 0.16, 0.7, 0.46, 0.14, 0.46, 0.7, 0.42, 0.14, 0.76, 0.5, 0.34, 0.08];
const CURMUDGEON_BROW2 = [-0.34, 0.54, 0.44, 0.08, -0.54, 0.68, 0.42, 0.13, -0.8, 0.54, 0.34, 0.08];
const CURMUDGEON_LIP = [-0.72, -0.78, 0.36, 0.06, -0.62, -0.42, 0.42, 0.08, -0.36, -0.2, 0.47, 0.09, -0.04, -0.15, 0.49, 0.09, 0.3, -0.24, 0.47, 0.09, 0.56, -0.46, 0.42, 0.07];
const CURMUDGEON_FOLD = [-0.38, 0.14, 0.44, 0.07, -0.7, -0.08, 0.4, 0.1, -0.84, -0.5, 0.32, 0.07];
const CURMUDGEON_FOLD2 = [0.02, 0.14, 0.46, 0.07, 0.34, 0.0, 0.44, 0.1, 0.62, -0.18, 0.4, 0.1, 0.8, -0.38, 0.34, 0.05];

model('3c61115b', 'Bogan Caps', 'Curmudgeon', 'body brow nose eye eye2 tooth gap stud', { brow: 'body', nose: 'body', eye: 'body', eye2: 'eye', tooth: 'body', gap: 'tooth', stud: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const jaw = (v + 0.33 - 0.4 * (x - 0.9)) * 0.93;
  begin();
  add(wedge(x, y, z, 0.8, 0.2, 1.34, 0.36, 0.18), 0);
  if (dist() > 0.5) return dist() - 0.36;
  if (n > 0.1) {
    // Sockets and eyes: one round and staring, one half shut under a heavy brow.
    carve(egg(x + 0.54, v - 0.34, n - 0.5, 0.27, 0.25, 0.28), 0.08, 0);
    carve(egg(x - 0.28, v - 0.38, n - 0.5, 0.36, 0.22, 0.27), 0.08, 0);
    melt(hypot(disc(x + 0.54, v - 0.33, 0.2, 0.18), n - 0.28) - 0.05, 0.04, 0);
    add(egg(x + 0.54, v - 0.34, n - 0.24, 0.175, 0.155, 0.17), 4);
    add(egg(x - 0.26, v - 0.36, n - 0.25, 0.23, 0.15, 0.17), 3);
    melt(tube(x, v, n, [0.02, 0.24, 0.38, 0.04, 0.26, 0.16, 0.41, 0.06, 0.54, 0.28, 0.34, 0.04]), 0.06, 0);
    melt(tube(x, v, n, CURMUDGEON_BROW), 0.06, 1);
    melt(tube(x, v, n, CURMUDGEON_BROW2), 0.06, 1);
    // Mouth, open under the arch of the lip.
    carve(max(disc(x + 0.06, v + 0.76, 0.64, 0.56), 0.18 - n), 0.05, 0);
    melt(min(tube(x, v, n, CURMUDGEON_FOLD), tube(x, v, n, CURMUDGEON_FOLD2)), 0.12, 0);
    melt(tube(x, v, n, CURMUDGEON_LIP), 0.05, 0);
    const u = x + 0.05, i = round(clamp(u / 0.2, -2, 2));
    add(box(u - i * 0.2, v + 0.43 + 0.5 * u * u + 0.02 * (i & 1), n - 0.34, 0.094, 0.2, 0.15, 0.065), i === 2 ? 6 : 5);
    // Nose, hooked, with wide wings.
    melt(tube(x, v, n, [-0.2, 0.62, 0.44, 0.09, -0.17, 0.36, 0.56, 0.12, -0.2, 0.08, 0.66, 0.19]), 0.07, 0);
    if (material() === 0 && dist() < 0.05) paint(max(hypot(x + 0.2, v - 0.08) - 0.22, 0.46 - n), 2);
    melt(egg(abs(x + 0.19) - 0.22, v - 0.05, n - 0.51, 0.13, 0.11, 0.13), 0.04, 0);
    // The jaw: one smooth slab.
    add(smax(smax(cap(x, y, z, 0.8, 0.2, 0, 1.34), n - 0.52, 0.1), jaw, 0.07), 0);
  }
  // Ears on the flanks, one with a stud.
  const e = egg(ax - 0.9, v - 0.12, n - 0.02, 0.1, 0.25, 0.17);
  if (e < 0.2) {
    melt(e, 0.04, 0);
    carve(egg(ax - 1.0, v - 0.14, n - 0.06, 0.06, 0.15, 0.09), 0.03, 0);
  }
  add(ball(x - 0.84, v - 0.1, n - 0.28, 0.09), 7);
  return dist();
}, { step: 0.66 });

// --- Anomaly Caps: Faceplant -------------------------------------------------------------------------
// A face screwed up tight across the sloping front of a sharp-edged cap, full cheeks, chins and all.

const FACEPLANT_LINES = [0.06, 0.48, 0.09, 0.66, 0.18, 0.52, 0.32, 0.68, 0.62, 0.42, 0.78, 0.5, 0.62, 0.32, 0.78, 0.3, 0.6, 0.24, 0.74, 0.14];

model('8732de37', 'Anomaly Caps', 'Faceplant', 'body face lid lash lip', { face: 'body', lid: 'face', lash: 'lid', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.7, 0.05, 1.3, 0.4, 0.05), 0);
  if (dist() > 0.4) return dist() - 0.28;
  if (n > 0.1) {
    paint(max(ax - 0.78 + 0.12 * v, 0.34 - n), 1);
    // Rolls of chin below the jaw, from cheek to cheek.
    if (v < 0.1) {
      const q = disc(x, v + 0.12, 0.52, 0.42);
      for (let i = 0; i < 3; i++) melt(smax(hypot(q - 0.02 - i * 0.145, (n - 0.4) * 0.8) - 0.085, v + 0.16 + i * 0.06, 0.16), 0.05, 1);
    }
    melt(egg(ax - 0.46, v + 0.02, n - 0.34, 0.27, 0.36, 0.25), 0.12, 1);
    melt(egg(x, v + 0.24, n - 0.34, 0.42, 0.34, 0.24), 0.07, 1);
    // Brows driven down over shut eyes.
    melt(limb(ax, v, n, 0.12, 0.45, 0.48, 0.64, 0.6, 0.38, 0.11, 0.08), 0.08, 1);
    melt(egg(ax - 0.38, v - 0.34, n - 0.44, 0.28, 0.14, 0.14), 0.03, 2);
    if (dist() < 0.06) {
      let d = 9;
      for (let i = 0; i < 20; i += 4) d = min(d, line(ax, v, FACEPLANT_LINES[i], FACEPLANT_LINES[i + 1], FACEPLANT_LINES[i + 2], FACEPLANT_LINES[i + 3], 0.016));
      if (material() !== 2) swell(-0.03 * smooth(0.03, 0, d));
      const slit = abs(v - 0.335 + 0.5 * (ax - 0.38) ** 2) - 0.034;
      if (ax > 0.16 && ax < 0.6 && slit < 0) { swell(-0.05); paint(-1, 3); }
    }
    melt(limb(x, v, n, 0, 0.42, 0.46, 0, 0.1, 0.62, 0.08, 0.13), 0.07, 1);
    melt(egg(ax - 0.15, v - 0.08, n - 0.52, 0.1, 0.09, 0.12), 0.04, 1);
    // Mouth pulled down at the corners.
    add(tube(ax, v, n, [0, -0.13, 0.57, 0.09, 0.16, -0.18, 0.55, 0.09, 0.31, -0.34, 0.47, 0.04]), 4);
    add(limb(ax, v, n, 0, -0.32, 0.57, 0.21, -0.37, 0.5, 0.08, 0.05), 4);
  }
  return dist();
}, { step: 0.6 });

// --- Bro Caps: UMAD -----------------------------------------------------------------------------------
// A block-headed brute grinding two rows of teeth.

model('2936ddff', 'Bro Caps', 'UMAD', 'body eye teeth', { eye: 'body', teeth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.2, 0.42, 0.24), 0);
  if (dist() > 0.45) return dist() - 0.3;
  add(egg(ax - 0.96, v - 0.1, n + 0.02, 0.1, 0.26, 0.2), 0);
  if (n > 0.05) {
    // Swollen brow over small eyes.
    melt(egg(ax - 0.28, v - 0.62, n - 0.32, 0.26, 0.2, 0.14), 0.16, 0);
    melt(egg(ax - 0.62, v - 0.62, n - 0.24, 0.2, 0.16, 0.18), 0.12, 0);
    carve(limb(ax, v, n, 0.06, 0.48, 0.52, 0.1, 0.74, 0.48, 0.03), 0.06, 0);
    carve(egg(ax - 0.52, v - 0.38, n - 0.56, 0.26, 0.1, 0.24), 0.05, 0);
    add(egg(ax - 0.52, v - 0.38, n - 0.32, 0.15, 0.08, 0.08), 1);
    melt(tube(ax, v, n, [0.08, 0.36, 0.5, 0.06, 0.34, 0.45, 0.5, 0.075, 0.6, 0.53, 0.42, 0.06, 0.8, 0.46, 0.34, 0.04]), 0.04, 0);
    melt(tube(ax, v, n, [0.3, 0.26, 0.42, 0.04, 0.54, 0.26, 0.42, 0.045, 0.78, 0.34, 0.34, 0.03]), 0.04, 0);
    // Broad flat nose.
    melt(egg(x, v - 0.2, n - 0.5, 0.18, 0.15, 0.17), 0.05, 0);
    melt(egg(ax - 0.2, v - 0.13, n - 0.44, 0.12, 0.09, 0.13), 0.03, 0);
    // Snarl: a thick lip round a square mouth, two rows of six teeth.
    const w = v + 0.3 + 0.2 * x * x, q = rect(x, w, 0.6 - 0.12 * w, 0.18, 0.1);
    carve(max(q, 0.3 - n), 0.03, 0);
    melt(hypot(q - 0.07, n - 0.46) - 0.09, 0.04, 0);
    if (q < 0.1) {
      const t = every(x, 6, 0.185);
      add(box(t, abs(w) - 0.085, n - 0.36, 0.088, 0.08, 0.12, 0.035), 2);
    }
    // Heavy chin.
    melt(egg(x, v + 0.76, n - 0.36, 0.5, 0.17, 0.2), 0.08, 0);
  }
  return dist();
}, { step: 0.62 });

// --- Rath: Sapling v2 ---------------------------------------------------------------------------------
// A young tree with a tall face of fine-grained bark, round wide-open eyes, an open mouth and a crown
// of broad splinters.

const SAPLING_TUFT = [0.92, 1.14, 1.28, 1.32, 1.2, 1.08, 0.9];

model('268f7896', 'Rath', 'Sapling v2', 'body crown brow eye eye2 mouth', { crown: 'body', brow: 'body', eye2: 'eye', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const t = x / 0.26 + 0.2 * sin(v * 3) + 3.5, i = clamp(floor(t), 0, 6), e = t - i - 0.5;
  begin();
  // Each splinter ends at its own height.
  const top = SAPLING_TUFT[i] - 0.24 * e * e + 0.06 * e;
  add(smax(wedge(x, y, z, 0.84, 0.3, 1.9, 0.4, 0.28), (v - top) * 0.8, 0.14), 0);
  if (dist() < 0.06) {
    const high = smooth(0.62, 0.9, v + 0.12 * noise(x * 5, 1, 1, 5));
    paint(0.8 - v - 0.1 * noise(x * 9, 2, 1, 6), 1);
    swell(-0.06 * high * smooth(0.34, 0.5, abs(e)) + 0.032 * noise(n < 0.1 && ax > abs(y) ? y * 15 : x * 15, (n < 0.1 ? z : v) * 1.6, 1, 3) - 0.016);
  }
  if (n > 0.1) {
    carve(egg(ax - 0.45, v - 0.1, n - 0.56, 0.29, 0.27, 0.25), 0.07, 0);
    melt(hypot(hypot(ax - 0.45, v - 0.1) - 0.25, n - 0.38) - 0.035, 0.05, 0);
    add(ball(ax - 0.45, v - 0.1, n - 0.31, 0.21), x < 0 ? 3 : 4);
    melt(tube(ax, v, n, [0.18, 0.4, 0.39, 0.045, 0.42, 0.5, 0.4, 0.06, 0.7, 0.4, 0.34, 0.04]), 0.06, 2);
    // A flat wedge of a nose.
    melt(limb(x, v, n, 0, 0.3, 0.36, 0, -0.2, 0.45, 0.06, 0.1), 0.1, 0);
    // A lopsided mouth, open like a D on its side.
    const w = v + 0.42 - 0.2 * x * x - 0.1 * x, m = smax(disc(x, w, 0.25, 0.22), w - 0.05, 0.06);
    melt(hypot(m, n - 0.4) - 0.045, 0.05, 0);
    carve(max(m, 0.28 - n), 0.03, 5);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#17151a' } });

// --- KBK-KWK: Conspire --------------------------------------------------------------------------------
// A woman's face looking out of a loose hood, high above a plain sharp key. The cloth is narrow over the brow, falls in
// thick strands past the cheeks, widest at the jaw, and gathers under the chin into a point on the front of the key.

const CONSPIRE_LID = [0.12, 0.34, 0.49, 0.022, 0.2, 0.43, 0.52, 0.032, 0.34, 0.445, 0.48, 0.034, 0.46, 0.36, 0.38, 0.02];
const CONSPIRE_BROW = [0.07, 0.42, 0.54, 0.035, 0.14, 0.54, 0.51, 0.045, 0.32, 0.6, 0.44, 0.045, 0.49, 0.5, 0.33, 0.03];
const CONSPIRE_BANG = [0.42, 0.72, 0.42, 0.07, 0.2, 0.84, 0.52, 0.11, -0.06, 0.84, 0.56, 0.12, -0.3, 0.68, 0.52, 0.1, -0.5, 0.42, 0.44, 0.05];

/** A slim,smooth face. The eye line is w = 0, the skin there lies at h = 0; k is the size. */
const conspireFace = (x, v, n, k, skin, eye, lip, low = 0.9) => {
  const u = x / k, au = abs(u), w = v / k, h = n / k;
  carve(egg(au - 0.26, w, h - 0.17, 0.21, 0.14, 0.21) * k, 0.12 * k, skin);
  melt(limb(au, w, h, 0.08, 0.17, -0.04, 0.42, 0.2, -0.16, 0.045, 0.035) * k, 0.12 * k, skin);
  add(egg(au - 0.26, w + 0.01, h + 0.05, 0.165, 0.1, 0.1) * k, eye);
  melt(tube(au, w, h, [0.09, 0.02, 0.0, 0.016, 0.25, 0.115, 0.02, 0.026, 0.44, 0.03, -0.1, 0.018]) * k, 0.02 * k, skin);
  melt(limb(u, w, h, 0, 0.16, -0.04, 0, -0.29, 0.11, 0.03, 0.055) * k, 0.08 * k, skin);
  melt(egg(au - 0.05, w + 0.32, h - 0.03, 0.05, 0.04, 0.055) * k, 0.05 * k, skin);
  melt(limb(au, w, h, 0, -0.54, 0.07, 0.17, -0.58, -0.02, 0.05, 0.024) * k, 0.015 * k, lip);
  melt(limb(au, w, h, 0.03, -0.655, 0.07, 0.13, -0.625, 0.01, 0.06, 0.03) * k, 0.015 * k, lip);
  melt(egg(u, w + low, h + 0.13, 0.2, 0.14, 0.14) * k, 0.2 * k, skin);
};

model('5fa82a34', 'KBK-KWK', 'Conspire', 'body scarf face eye lip', { scarf: 'body', face: 'scarf', eye: 'face', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.74, 0.03, 0, 0.7), 0);
  const out = min(dist(), egg(x, v - 0.1, n - 0.1, 1.1, 1.36, 0.8));
  if (out > 0.3) return out - 0.12;
  // The point under the chin, cut from the key itself.
  melt(limb(ax, y, z, 0.4, -0.78, 0.62, 0, -0.93, 0.28, 0.09, 0.05), 0.06, 0);
  // The hood, and its folds hanging down the sides and the back to the shoulders of the key.
  const q = disc(x, v - 0.08, 0.88 - 0.32 * smooth(-0.5, 0.9, v), 1.06);
  const cloth = smin(smax(q, n - 0.42 - 0.4 * max(0, -q - 0.1) + 0.12 * x * x, 0.3), egg(x - 0.05, y - 0.08, z - 0.66, 0.9, 0.86, 0.5), 0.14);
  let c = max(smax(cloth, y - 0.9, 0.12), 0.36 + 0.24 * smooth(-0.4, -0.8, y) - z);
  if (c < 0.1) {
    const k = n > 0 || v < 0.2 ? q * 6.5 + 0.5 * v : atan2(x, y) * 3 + 0.6 * z, w = k + 0.5 * noise(x * 2.2, v * 1.6, n * 1.6, 3), f = abs(w - floor(w) - 0.5) * 2;
    c -= 0.055 * sqrt(max(0, 1 - f * f)) - 0.03;
  }
  add(c, 1);
  if (n > 0) {
    // The opening: an oval, narrower at the chin, with a rolled edge.
    const a = 0.55 + 0.08 * (v - 0.1), o = disc(x, v - 0.12, a, 0.74);
    carve(max(o, 0.05 - n), 0.05, 1);
    melt(hypot(o - 0.06, n - 0.44 + 0.3 * x * x) - 0.085, 0.04, 1);
    add(egg(x, v - 0.1, n - 0.06, a + 0.02, 0.76, 0.42), 2);
    if (o < 0.05) {
      carve(egg(ax - 0.29, v - 0.36, n - 0.6, 0.2, 0.13, 0.18), 0.08, 2);
      add(egg(ax - 0.29, v - 0.355, n - 0.38, 0.155, 0.085, 0.085), 3);
      melt(tube(ax, v, n, CONSPIRE_LID), 0.02, 2);
      melt(tube(ax, v, n, CONSPIRE_BROW), 0.06, 2);
      melt(limb(x, v, n, 0, 0.44, 0.48, 0, 0.07, 0.62, 0.04, 0.07), 0.06, 2);
      melt(ball(ax - 0.07, v - 0.05, n - 0.55, 0.05), 0.03, 2);
      melt(egg(ax - 0.3, v - 0.06, n - 0.3, 0.22, 0.19, 0.15), 0.16, 2);
      melt(egg(x, v + 0.48, n - 0.38, 0.15, 0.12, 0.13), 0.1, 2);
      // Full lips, a little apart.
      melt(tube(ax, v, n, [0, -0.17, 0.53, 0.035, 0.06, -0.155, 0.53, 0.04, 0.18, -0.21, 0.45, 0.018]), 0.012, 4);
      melt(limb(ax, v, n, 0, -0.275, 0.51, 0.12, -0.255, 0.47, 0.052, 0.028), 0.012, 4);
    }
    // One fold swept across the forehead.
    melt(tube(x, v, n, CONSPIRE_BANG), 0.05, 1);
  }
  return dist();
}, { step: 0.62 });

// --- PrimeCaps: Pandora -------------------------------------------------------------------------------
// A pilot in a jewelled helmet: a large smooth face, a painted mask, big headphones on both sides and
// braids ending in beads.

model('5a36249d', 'PrimeCaps', 'Pandora', 'body panel vee strap gem face mask eye white brow lip ring hub braid tip', {
  panel: 'body', vee: 'body', strap: 'body', gem: 'strap', mask: 'face', eye: 'face', white: 'eye', brow: 'face', lip: 'face', ring: 'body', hub: 'ring', braid: 'body', tip: 'braid',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.34, 1.4, 0.24, 0.26), 0);
  if (dist() > 0.55) return dist() - 0.42;
  melt(egg(x, v - 0.2, n + 0.06, 0.98, 1.0, 0.52), 0.1, 0);
  if (n > -0.6) {
    // Headphones on the temples, turned to the sides.
    const p = (ax - 0.92) * 0.9 + (n - 0.02) * 0.436, r = disc(v + 0.02, (n - 0.02) * 0.9 - (ax - 0.92) * 0.436, 0.46, 0.42);
    add(smax(r, abs(p) - 0.13, 0.06), 11);
    carve(smax(r + 0.12, 0.06 - p, 0.02), 0.02, 11);
    add(smax(r + 0.2, abs(p) - 0.15, 0.05), 12);
    // Braids below them.
    add(tube(ax, v, n, [0.82, -0.44, 0.16, 0.14, 0.88, -0.66, 0.22, 0.16, 0.84, -0.84, 0.28, 0.14]) - 0.02 * sin(v * 42), 13);
    add(ball(ax - 0.82, v + 0.94, n - 0.32, 0.16), 14);
  }
  if (n > 0) {
    const face = disc(x, v + 0.08, 0.69, 0.8);
    carve(max(face, 0.1 - n), 0.05, 0);
    add(egg(x, v + 0.08, n - 0.12, 0.69, 0.82, 0.45), 5);
    conspireFace(x, v - 0.13, n - 0.56 + 0.36 * (v + 0.08) ** 2, 1.18, 5, 7, 10, 0.78);
    if (dist() < 0.05) {
      const c = material();
      if (c === 5) {
        // Paint from the lashes to a sweeping lower edge, and drawn-on eyebrows.
        if (v < 0.23 && v > -0.05 + 0.05 * smooth(0.2, 0, ax) - 0.45 * max(0, ax - 0.28)) { paint(-1, 6); swell(0.012); }
        if (abs(v - 0.31 - 0.09 * sin(ax * 4.6)) < 0.034 && ax > 0.13 && ax < 0.58) paint(-1, 9);
      }
      if (c === 7) paint(hypot(ax - 0.31, v - 0.13) - 0.08, 8);
    }
    // Headband: a pointed panel, straps crossing at the jewel, side panels.
    add(smax(egg(x, v - 0.32, n - 0.02, 0.97, 0.82, 0.6), 0.42 + 0.3 * ax ** 2 - v, 0.05), 1);
    add(smax(smax(egg(x, v - 0.32, n - 0.04, 0.93, 0.82, 0.62), ax * 0.86 - (v - 0.2) * 0.5, 0.03), 0.18 - v, 0.05), 2);
    add(tube(ax, v, n, [0.03, 0.3, 0.6, 0.04, 0.2, 0.58, 0.6, 0.07, 0.42, 0.94, 0.4, 0.095]), 3);
    add(tube(ax, v, n, [0.08, 0.58, 0.64, 0.05, 0.24, 0.9, 0.48, 0.06]), 3);
    add(tube(ax, v, n, [0.16, 0.46, 0.58, 0.05, 0.46, 0.5, 0.5, 0.055, 0.7, 0.34, 0.34, 0.055, 0.78, 0.12, 0.22, 0.05]), 3);
    add(box((x + v - 0.56) * 0.707, (x - v + 0.56) * 0.707, n - 0.63, 0.11, 0.11, 0.1, 0.03), 4);
    // Chin strap.
    add(smax(hypot(face - 0.05, n - 0.34) - 0.08, v + 0.3, 0.05), 11);
  }
  return dist();
}, { step: 0.6 });

// --- B.o.B Handcraft: Spades --------------------------------------------------------------------------
// A smooth masked elf looking out of a hooded cloth, a short pointed ear poking through on either side.

model('57a8f543', 'B.o.B Handcraft', 'Spades', 'body face eye ear', { face: 'body', eye: 'face', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.9, 0.16, 0, 0.78), 0);
  const out = min(dist(), ball(x, y - 0.1, z - 0.8, 1.15));
  if (out > 0.2) return out;
  melt(egg(x, y - 0.28, z - 0.72, 0.82, 0.74, 0.92), 0.14, 0);
  melt(limb(x, y, z, 0, 0.1, 1.22, 0, 0.3, 1.52, 0.36, 0.14), 0.18, 0);
  // Edges of the hood running down to the front corners, and the front rim.
  melt(tube(ax, y, z, [0.02, 0.0, 1.58, 0.11, 0.44, -0.06, 1.34, 0.12, 0.68, -0.24, 0.98, 0.11, 0.82, -0.72, 0.74, 0.12]), 0.16, 0);
  if (dist() < 0.06) swell(0.016 * sin(9 * ax + 12 * z + 5 * noise(x * 2, y * 2, z * 2, 4)) * (y < 0.4 ? 1 : 0.5));
  if (n > -0.1) {
    carve(egg(x, v - 0.08, n - 0.64, 0.68, 0.86, 0.5), 0.08, 0);
    carve(egg(x, y + 0.42, z - 0.98, 0.7, 0.32, 0.28), 0.1, 0);
    melt(tube(ax, y, z, [0, -0.84, 0.72, 0.11, 0.5, -0.83, 0.74, 0.11, 0.82, -0.78, 0.76, 0.1]), 0.05, 0);
    // The mask: a long polished oval with a narrow chin and shallow features.
    const w = v - 0.18, a = 0.6 - 0.17 * smooth(0.1, -0.75, w);
    add(egg(x * (0.6 / a), w, n - 0.22, 0.6, 0.8, 0.46) * 0.92, 1);
    carve(egg(ax - 0.25, w - 0.03, n - 0.72, 0.2, 0.1, 0.18), 0.12, 1);
    melt(limb(ax, w, n, 0.08, 0.13, 0.6, 0.44, 0.22, 0.44, 0.04, 0.025), 0.08, 1);
    melt(limb(x, w, n, 0, 0.14, 0.61, 0, -0.18, 0.72, 0.035, 0.055), 0.08, 1);
    carve(egg(ax - 0.25, w - 0.01 - 0.2 * (ax - 0.25), n - 0.6, 0.15, 0.048, 0.16), 0.015, 2);
    melt(egg(ax - 0.05, w + 0.2, n - 0.65, 0.045, 0.036, 0.05), 0.04, 1);
    melt(limb(ax, w, n, 0, -0.36, 0.65, 0.1, -0.39, 0.6, 0.032, 0.018), 0.03, 1);
    melt(limb(ax, w, n, 0, -0.45, 0.62, 0.07, -0.44, 0.59, 0.036, 0.018), 0.03, 1);
    // A crescent on the forehead.
    if (dist() < 0.06 && w > 0.2) {
      const p = x - 0.04, q = w - 0.42, d = abs(hypot(p, q) - 0.14) - 0.035;
      if (d < 0 && !(p < -0.02 && abs(q) < 0.09)) swell(0.025);
    }
  }
  // Ears: short cupped leaves rooted beside the cheeks, swept back along the flanks and a little out,
  // well below the top of the hood.
  const s = smax(tube(ax, y, z, [0.76, -0.18, 0.8, 0.08, 0.8, 0.01, 0.85, 0.29, 1.0, 0.76, 0.8, 0.02]), abs((ax - 0.76) * 0.944 - (y + 0.18) * 0.241 + (z - 0.8) * 0.227) - 0.07, 0.05);
  if (s < 0.2) {
    add(s, 3);
    carve(tube(ax, y, z, [0.88, -0.13, 0.84, 0.11, 0.9, -0.02, 0.87, 0.15, 1.0, 0.44, 0.84, 0.03]), 0.04, 3);
  }
  return dist();
}, { step: 0.6 });

// --- DELLA KEY: 6. Ephetos (Dellium) ------------------------------------------------------------------
// A pale smooth face half hidden under a big jackal's head that covers the cap like a hood, hung with
// ropes, beads and gilded charms.

const EPHETOS_ROPE = [0, 0.98, 0.54, 0.075, 0.4, 0.92, 0.46, 0.075, 0.76, 0.64, 0.34, 0.075, 0.92, 0.14, 0.28, 0.075, 0.9, -0.32, 0.32, 0.075, 0.7, -0.74, 0.42, 0.075];
const EPHETOS_BEADS = [0.64, 0.12, 0.48, 0.07, 0.58, -0.2, 0.54, 0.08, 0.47, -0.62, 0.56, 0.08];
const EPHETOS_BEADS2 = [0.8, 0.1, 0.38, 0.07, 0.75, -0.2, 0.44, 0.08, 0.64, -0.6, 0.5, 0.08];

model('1d77c57f', 'DELLA KEY', '6. Ephetos (Dellium)', 'body face lip rope bead gold eye', { rope: 'gold', bead: 'body', lip: 'face', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.5, 1.26, 0.28, 0.36), 0);
  const out = min(dist() - 0.14, egg(x, v - 0.04, n - 0.3, 1.08, 1.2, 0.8), limb(ax, y, z, 0.6, 0.3, 1.25, 0.74, 0.36, 2.0, 0.34, 0.1));
  if (out > 0.1) return out;
  // Rope round the hem.
  const hem = rect(x, y, 0.94, 0.94, 0.24);
  add(hypot(hem, z - 0.12) - 0.075 - 0.02 * sin((x + y + z) * 26), 3);
  if (n > 0) {
    carve(max(disc(x, v + 0.24, 0.55, 0.55), 0.16 - n), 0.05, 0);
    add(egg(x, v + 0.24, n - 0.24, 0.51, 0.58, 0.39), 1);
    melt(limb(x, v, n, 0, 0.02, 0.57, 0, -0.17, 0.68, 0.04, 0.055), 0.08, 1);
    melt(limb(ax, v, n, 0, -0.34, 0.61, 0.17, -0.39, 0.54, 0.055, 0.025), 0.02, 2);
    melt(limb(ax, v, n, 0, -0.45, 0.6, 0.13, -0.43, 0.55, 0.06, 0.028), 0.02, 2);
    melt(egg(x, v + 0.62, n - 0.42, 0.14, 0.1, 0.11), 0.12, 1);
  }
  // The jackal: domed skull, long blunt muzzle.
  melt(egg(x, v - 0.52, n - 0.12, 0.86, 0.58, 0.57), 0.1, 0);
  melt(limb(x, v, n, 0, 0.5, 0.44, 0, 0.32, 0.64, 0.42, 0.32), 0.16, 0);
  melt(egg(x, v - 0.24, n - 0.62, 0.43, 0.2, 0.33), 0.14, 0);
  melt(egg(x, v - 0.23, n - 0.92, 0.16, 0.1, 0.09), 0.03, 0);
  if (n > 0.2) {
    carve(ball(ax - 0.08, v - 0.2, n - 1.02, 0.04), 0.02, 0);
    // Painted eyes with a tail below, and a charm on the brow.
    const u = ax - 0.44, w = v - 0.56 - 0.35 * u;
    const lid = min(disc(u, w, 0.18, 0.11), line(u, w, -0.02, -0.08, 0.02, -0.2, 0.03), line(u, w, 0.1, 0.02, 0.26, 0.02, 0.03));
    if (lid < 0.06) { raise(lid, 0.045, 5); raise(disc(u, w, 0.1, 0.06), 0.06, 6); }
    add(tube(ax, v, n, [0, 0.76, 0.68, 0.05, 0.12, 0.82, 0.64, 0.05, 0.22, 0.8, 0.6, 0.035]), 5);
    add(ball(x, v - 0.86, n - 0.62, 0.085), 4);
  }
  // Ears.
  const s = ax - 0.6, f = z - 1.4, g = y - 0.3 - 0.1 * f;
  add(smax((abs(s - 0.2 * f) - 0.26 * (1 - f / 0.62)) * 0.9, max(abs(g) - 0.13, -f - 0.3), 0.1), 0);
  if (g < 0 && f > -0.1) paint(max((abs(s - 0.2 * f) - 0.14 * (1 - f / 0.55)), 0.05 + g), 5);
  if (n > -0.1) {
    // Twisted rope over the head and down both sides, striped cords inside it.
    add(tube(ax, v, n, EPHETOS_ROPE) - 0.018 * sin((ax * 0.8 - v) * 40 + n * 20), 3);
    const c = min(tube(ax, v, n, EPHETOS_BEADS), tube(ax, v, n, EPHETOS_BEADS2)) - 0.01 * sin(v * 31.4);
    add(c, ((v * 2.5) % 1 + 1) % 1 < 0.42 ? 4 : 3);
  }
  if (n > 0.1 && v < -0.4) {
    // Collar: a winged charm and rows of beads.
    add(tube(ax, v, n, [0, -0.84, 0.57, 0.075, 0.14, -0.78, 0.55, 0.05, 0.3, -0.85, 0.5, 0.045]), 5);
    const k = every(x, 9, 0.17);
    add(ball(k, v + 0.99 - 0.12 * x * x, n - 0.43 + 0.1 * x * x, 0.07), 4);
  }
  // Belts and a tassel on the flanks.
  if (ax > 0.6) {
    if (dist() < 0.12) {
      raise(max(rect(y + 0.02, z - 0.42, 0.44, 0.06, 0.03), 0.6 - ax), 0.05, 5);
      raise(max(rect(y + 0.02, z - 0.62, 0.34, 0.05, 0.03), 0.6 - ax), 0.05, 4);
      raise(max(rect(y - 0.3, z - 0.98, 0.2, 0.16, 0.04) + (sin(y * 60) > 0.2 && z < 0.98 ? 0.03 : 0), 0.6 - ax), 0.06, 3);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Level caps: Joyzebel -----------------------------------------------------------------------------
// A devil's mask that fills the whole soft cap: large eyes, broad cheeks, full lips and two short horns
// at the top edge.

model('ef2a5269', 'Level caps', 'Joyzebel', 'body plate face horn eye lip', { plate: 'body', face: 'plate', horn: 'face', eye: 'face', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.3, 1.06, 0.28, 0.24), 0);
  const p = rect(x, v + 0.02, 0.86, 0.99, 0.5);
  melt(smax(p, abs(n - 0.18) - 0.18, 0.18), 0.12, 0);
  paint(max(p - 0.02, -n), 1);
  if (n > 0) {
    melt(smax(egg(x, v + 0.02, n - 0.02, 1.02, 1.16, 0.56), rect(x, v + 0.03, 0.77 - 0.07 * smooth(-0.2, -0.9, v), 0.9, 0.5), 0.22), 0.08, 2);
    carve(egg(ax - 0.33, v - 0.27, n - 0.74, 0.29, 0.2, 0.26), 0.14, 2);
    melt(tube(ax, v, n, [0.06, 0.4, 0.54, 0.05, 0.33, 0.52, 0.5, 0.055, 0.62, 0.42, 0.38, 0.04]), 0.14, 2);
    add(egg((ax - 0.33) * 0.98 + (v - 0.26) * 0.18, (v - 0.26) * 0.98 - (ax - 0.33) * 0.18, n - 0.44, 0.225, 0.13, 0.12), 4);
    // Straight nose with full wings.
    melt(limb(x, v, n, 0, 0.36, 0.54, 0, -0.04, 0.7, 0.06, 0.095), 0.08, 2);
    melt(egg(ax - 0.09, v + 0.06, n - 0.61, 0.07, 0.06, 0.08), 0.04, 2);
    melt(egg(ax - 0.44, v + 0.12, n - 0.38, 0.24, 0.24, 0.18), 0.18, 2);
    // Pout.
    add(limb(ax, v, n, 0.06, -0.33, 0.62, 0.3, -0.44, 0.52, 0.09, 0.035), 5);
    add(limb(ax, v, n, 0, -0.53, 0.62, 0.21, -0.49, 0.55, 0.105, 0.055), 5);
    melt(egg(x, v + 0.78, n - 0.36, 0.24, 0.13, 0.14), 0.2, 2);
  }
  add(tube(ax, v, n, [0.38, 0.76, 0.3, 0.14, 0.4, 0.9, 0.38, 0.1, 0.39, 1.02, 0.46, 0.035]), 3);
  return dist();
}, { step: 0.62 });

// --- LAZERCAPS: Wizard --------------------------------------------------------------------------------
// A stout wizard stretched over a cap: floppy hat, beard to his boots, a staff with a crystal.

model('3592b509', 'LAZERCAPS', 'Wizard', 'body hat robe skin brow eye beard hand staff crystal belt boot', {
  hat: 'body', robe: 'body', skin: 'body', brow: 'beard', eye: 'skin', beard: 'body', hand: 'skin', staff: 'body', crystal: 'staff', belt: 'body', boot: 'body',
}, (x, y, z) => {
  const X = x - 0.06, ax = abs(X), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.12, 1.08, 0.3, 0.12), 0);
  const out = min(dist(), egg(X, v, n - 0.3, 1.0, 1.12, 0.6));
  if (out > 0.25) return out - 0.05;
  // Belt round the lower half.
  if (dist() < 0.12) raise(abs(z - 0.42 - 0.04 * x) - 0.075, 0.06, 10);
  if (n > 0) {
    // Shoulders and sleeves.
    melt(egg(X, v - 0.1, n - 0.22, 0.6, 0.46, 0.26), 0.06, 2);
    add(tube(ax, v, n, [0.5, 0.2, 0.34, 0.17, 0.72, 0.02, 0.36, 0.17, 0.72, -0.1, 0.4, 0.13]), 2);
    add(ball(X - 0.7, v + 0.26, n - 0.48, 0.13), 7);
    // Face between hat and moustache.
    add(egg(X, v - 0.42, n - 0.28, 0.46, 0.3, 0.34), 3);
    add(ball(ax - 0.18, v - 0.42, n - 0.58, 0.1), 5);
    melt(limb(ax, v, n, 0.07, 0.54, 0.62, 0.32, 0.56, 0.54, 0.05, 0.04), 0.02, 4);
    // Beard, combed to a point.
    const a = atan2(X, 0.5 - v), f = 0.43 * smooth(-0.95, 0.15, v) + 0.03;
    add(smax((ax - f) * 0.88, smax(abs(n - 0.4) - 0.2 - 0.04 * smooth(0.3, 0, ax), max(v - 0.34, -0.72 - v), 0.12), 0.14) - 0.014 * sin(a * 32 + 6 * noise(X * 3, v * 2, 1, 3)), 6);
    add(tube(ax, v, n, [0, 0.26, 0.7, 0.085, 0.18, 0.24, 0.67, 0.095, 0.4, 0.19, 0.52, 0.045]), 6);
    // Boots.
    add(egg(ax - 0.25, v + 0.8, n - 0.48, 0.22, 0.14, 0.22), 11);
    // Staff held in the left hand.
    add(tube(x, v, n, [-0.66, 0.52, 0.44, 0.09, -0.62, 0.1, 0.5, 0.075, -0.54, -0.3, 0.52, 0.07, -0.48, -0.72, 0.5, 0.075]) - 0.014 * sin(v * 24 + 4 * x + 6 * noise(x * 5, v * 3, n * 3, 5)), 8);
    add(smax(tube(x, v, n, [-0.65, 0.5, 0.44, 0.09, -0.68, 0.76, 0.42, 0.19]), v - 0.88, 0.04), 9);
    add(ball(x + 0.66, v + 0.16, n - 0.54, 0.14), 7);
  }
  // Hat: a slumped cone, its tip hanging to the right.
  melt(egg(X - 0.02, v - 0.82, n - 0.26, 0.52, 0.27, 0.36), 0.04, 1);
  add(tube(X, v, n, [0.12, 0.92, 0.36, 0.2, 0.44, 0.88, 0.38, 0.17, 0.66, 0.68, 0.38, 0.12, 0.68, 0.5, 0.4, 0.07]), 1);
  melt(tube(X, v, n, [-0.52, 0.56, 0.42, 0.085, -0.26, 0.67, 0.56, 0.09, 0.04, 0.7, 0.62, 0.09, 0.32, 0.65, 0.56, 0.09, 0.56, 0.54, 0.42, 0.08]), 0.03, 1);
  return dist();
}, { step: 0.58 });

// --- Bro Caps: Gaming Precision - Loose Keys ---------------------------------------------
// A plain key whose top is scored six by six into little tiles, none of them quite level.

model('f3fb1025', 'Bro Caps', 'Gaming Precision - Loose Keys', 'body', {}, (x, y, z) => {
  const w = 0.236, Y = y - 0.04;
  begin();
  add(cap(x, y, z, 0.7, 0.03, 0.03, 1.1), 0);
  if (z > 0.9) {
    const i = clamp(round(x / w + 2.5), 0, 5), j = clamp(round(Y / w + 2.5), 0, 5);
    swell(0.05 * (noise(i * 5.3, j * 7.1, 1, 5) - 0.45));
    carve(max(min(abs(every(x, 5, w)), abs(every(Y, 5, w))) - 0.024, 0.985 - z), 0.02);
  }
  return dist();
}, { name: 'Gaming Precision: Loose Keys', step: 0.7 });

// --- CozCaps: No Escape v2, 2.5 ----------------------------------------------------------------
// A brick cell with a barred lid. Somebody inside has hold of two of the bars.

model('2c37878b', 'CozCaps', 'No Escape v2, 2.5', 'body lid pit hand lock hole joint', { lid: 'body', pit: 'lid', joint: 'pit', hand: 'lid', lock: 'body', hole: 'lock' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04;
  begin();
  add(cap(x, y, z, 0.76, 0.14, 0, 1.04), 0);
  // Four courses of brick.
  if (z < 0.92 && dist() < 0.06) {
    const h = 0.24, r = floor(z / h), s = ((ax > abs(Y) ? y : x) + (r & 1) * 0.3 + 0.06) / 0.6;
    const g = min(abs(z - round(z / h) * h), abs(s - round(s)) * 0.6) - 0.024;
    swell(-0.012 * smooth(0.02, 0, g));
    paint(g, 6);
  }
  add(slab(rect(x, Y, 0.8, 0.8, 0.24), z, 0.9, 1.1, 0.07), 1);
  if (z > 0.7) {
    carve(max(rect(min(abs(ax - 0.12), abs(ax - 0.49)), Y - 0.01, 0.09, 0.6, 0.03), 0.8 - z), 0.02, 2);
    // Bars stand a little proud, a fist round each: four fingers and the knuckles.
    add(limb(ax, Y, z, 0.3, -0.6, 1.07, 0.3, 0.6, 1.07, 0.075), 1);
    const f = clamp(round((Y - 0.1) / 0.125 + 1.5), 0, 3), o = Y - 0.1 - (f - 1.5) * 0.125, l = f === 0 || f === 3 ? 0.12 : 0.15;
    add(limb(ax, o, z, 0.3 - l, 0, 1.13, 0.3 + l, 0, 1.13, 0.074), 3);
  }
  if (y < -0.5 && ax < 0.4) {
    const f = y + 0.84 - 0.21 * (z - 0.72);
    add(smax(min(rect(x, z - 0.8, 0.14, 0.1, 0.02), disc(x, z - 0.68, 0.14, 0.15)), abs(f) - 0.09, 0.04), 4);
    if (material() === 4) carve(max(min(disc(x, z - 0.74, 0.055), rect(x, z - 0.66, 0.032, 0.08, 0)), f + 0.02), 0.01, 5);
  }
  return dist();
}, { step: 0.6 });

// --- Win Keys: Clutch ------------------------------------------------------------------------------
// A bear with a flat brow, a long square muzzle and a temper. His cheeks run down into hanging jowls.

const clutchPits = [0.2, -0.46, 0.34, -0.42, 0.29, -0.58, 0.41, -0.55];

model('c958dc2c', 'Win Keys', 'Clutch', 'body muzzle nose eye chin', { muzzle: 'body', chin: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The head narrows at the eyes, swells again at the jowls and tucks in under them.
  const k = (0.81 + 0.1 * smooth(0.25, 0.85, v) + 0.1 * smooth(0.15, -0.4, v)) * (1 - 0.1 * smooth(0.5, 0.1, z));
  add(wedge(x / k, y / (1 - 0.08 * smooth(0.5, 0.1, z)), z, 0.9, 0.26, 1.3, 0.24, 0.24) * 0.84, 0);
  // Round ears on the corners.
  const e = hypot(ax - 0.7, v - 0.9) - 0.2;
  melt(smax(e, abs(n - 0.02) - 0.18, 0.14), 0.09, 0);
  carve(egg(ax - 0.71, v - 0.91, n - 0.25, 0.11, 0.11, 0.12), 0.05, 0);
  melt(limb(ax, v, n, 0.6, -0.2, 0.06, 0.7, -0.56, 0.1, 0.18, 0.28), 0.24, 0);
  if (n > 0) {
    carve(egg(ax - 0.44, v - 0.2, n - 0.46, 0.24, 0.21, 0.2), 0.08, 0);
    // Brows drawn down to the bridge of the nose.
    melt(limb(ax, v, n, 0.12, 0.34, 0.33, 0.66, 0.54, 0.19, 0.13, 0.1), 0.16, 0);
    melt(limb(x, v, n, 0, 0.34, 0.26, 0, 0.0, 0.48, 0.16, 0.22), 0.16, 0);
    add(ball(ax - 0.43, v - 0.19, n - 0.23, 0.205), 3);
    // Long square muzzle with the nose sat on top of it.
    melt(smax(box(x, v + 0.38, n - 0.46, 0.5, 0.42, 0.36, 0.24), ball(x, v + 0.34, n - 0.22, 0.72), 0.12), 0.08, 1);
    add(egg(x, v + 0.9, n - 0.32, 0.36, 0.19, 0.36), 4);
    carve(egg(x, v + 0.76 + 0.4 * x * x, n - 0.76, 0.44, 0.06, 0.36), 0.03, 4);
    add(egg(x, v + 0.03 + 0.12 * ax, n - 0.72, 0.31, 0.23, 0.25), 2);
    if (material() === 1 && dist() < 0.04) for (let i = 0; i < 8; i += 2) swell(-0.05 * smooth(0.045, 0.01, hypot(ax - clutchPits[i], v - clutchPits[i + 1])));
  }
  if (material() === 0) paint(v + 0.28 + 0.05 * sin(ax * 9), 1);
  // Fur combed back over the brow.
  if (material() === 0 && dist() < 0.04 && v > 0.36 && ax < 0.6) swell(0.005 * (noise(x * 17, v * 4 + 9 * ax, 1, 3) - 0.5));
  return dist();
}, { step: 0.76, defaults: { eye: '#1b1a1e', nose: '#1b1a1e' } });

// --- Bro Caps: Broshido --------------------------------------------------------------------------
// A samurai's skull lying in its armour: a broad ribbed helmet with its crest laid flat on it, rolled guards that
// open towards the bottom, a wing of lacquered plates under each, and a jaw guard round a long bony chin.

const broshidoHorn = [0.17, 0.62, 0.3, 0.76, 0.36, 1.0, 0.52, 0.84, 0.74, 0.86, 0.98, 0.7, 0.8, 0.56, 0.56, 0.6, 0.4, 0.52, 0.22, 0.5];
const broshidoWing = [0.56, -0.16, 1.02, -0.16, 1.04, -0.7, 0.96, -1.02, 0.8, -1.0, 0.62, -0.62];

model('d24466e7', 'Bro Caps', 'Broshido', 'body horn crest visor mon drum stud plate skull eye nose jaw chin', {
  horn: 'body', crest: 'body', visor: 'crest', mon: 'body', drum: 'body', stud: 'mon', plate: 'body', skull: 'body', eye: 'mon', nose: 'eye', jaw: 'skull', chin: 'mon',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.08, 1.08, 0.1, 0.06), 0);
  if (n > -0.4) {
    // Bowl of the helmet, ribbed from front to back.
    melt(smax(egg(x, v - 0.52, n + 0.02, 0.92, 0.54, 0.54), 0.26 - v, 0.05), 0.04, 0);
    if (material() === 0 && dist() < 0.04 && v > 0.42 && ax < 0.5 && n > 0.2) swell(-0.035 * smooth(0.035, 0.01, abs(every(x / (0.5 + 0.7 * v), 5, 0.15))));
    if (v > 0.4) raise(max(poly(ax, v, broshidoHorn), -0.02 - n), 0.065, 1, 0.05);
    // Rolled guards, wider and further out towards the bottom, where they are open.
    const lean = 0.77 - 0.13 * (v - 0.16), g = hypot((ax - lean) * 1.05, n - 0.16) - 0.215 + 0.08 * (v - 0.2);
    add(smax(g, abs(v - 0.17) - 0.39, 0.03) * 0.95, 5);
    if (n > 0) carve(max(g + 0.09, v + 0.12), 0.02, 5);
    if (material() === 5 && dist() < 0.04) swell(-0.025 * smooth(0.035, 0.012, min(abs(v - 0.42), abs(v + 0.1))));
    add(min(ball(ax - 0.95, v - 0.42, n - 0.24, 0.075), ball(ax - 1.0, v + 0.04, n - 0.27, 0.08)), 6);
    // Plates below them, each over the next.
    const b = (-0.16 - v + 0.3 * (ax - 0.8)) / 0.22, i = b - floor(b);
    add(smax(poly(ax, v, broshidoWing), max(n - 0.22 - 0.06 * i + 0.16 * abs(ax - 0.82), -0.2 - n), 0.04) * 0.8, 7);
    if (n > 0) {
      // Skull: brow, cheekbones, upper teeth and a long lower jaw.
      add(smax(egg(x, v - 0.02, n - 0.08, 0.5, 0.5, 0.46), -0.42 - v, 0.06), 8);
      melt(egg(ax - 0.38, v + 0.13, n - 0.32, 0.17, 0.12, 0.16), 0.06, 8);
      melt(box(x, v + 0.44, n - 0.32, 0.25, 0.3, 0.18, 0.1), 0.08, 8);
      carve(box(x, v + 0.5, n - 0.54, 0.17, 0.03, 0.08, 0.02), 0.03, 8);
      if (material() === 8 && v < -0.34 && v > -0.62 && dist() < 0.03) swell(-0.03 * smooth(0.028, 0.008, abs(every(x, 3, 0.12))));
      carve(egg(ax - 0.25, v - 0.1, n - 0.56, 0.19, 0.15, 0.18), 0.04, 8);
      add(egg(ax - 0.25, v - 0.1, n - 0.41, 0.165, 0.125, 0.1), 9);
      add(egg(x, v + 0.16, n - 0.52, 0.075, 0.1, 0.06), 10);
      // Peak of the helmet, and the crest curling over it.
      add(smax(smax(egg(x, v - 0.32, n - 0.3, 0.6, 0.26, 0.32), 0.22 + 0.2 * ax * ax - v, 0.03), v - 0.52, 0.03), 3);
      add(smax(min(line(ax, v, 0, 0.32, 0.24, 0.36, 0.075), line(ax, v, 0.24, 0.36, 0.48, 0.44, 0.1)), abs(n - 0.52 + 0.3 * ax * ax) - 0.13, 0.05), 2);
      if (n > 0.4) carve(ball(ax - 0.47, v - 0.44, n - 0.6, 0.06), 0.02, 2);
      // The disc in the middle, a five-petalled flower.
      const r = hypot(x, v - 0.52), t = atan2(x, v - 0.52) / (PI * 0.4), s = abs(abs(t - round(t)) - 0.5) * r * 1.25;
      add(smax(r - 0.19, abs(n - 0.62) - 0.12, 0.05), 4);
      if (material() === 4 && r < 0.17 && n > 0.68) swell(-0.04 * smooth(0.03, 0.01, s));
      // Jaw guard, a strut either side of the mouth, and the stud on its chin.
      add(smax(min(line(ax, v, 0.42, -0.34, 0.4, -0.58, 0.075), line(ax, v, 0.38, -0.6, 0.1, -0.86, 0.095)), abs(n - 0.36 + 0.14 * ax) - 0.18, 0.05), 11);
      add(max(abs(v + 0.88) - 0.125, ax * 0.866 + abs(v + 0.88) * 0.5 - 0.135, abs(n - 0.42) - 0.19), 12);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Girlycaps Studios: StrongBrew --------------------------------------------------------------------
// A dwarf in a tall blocky helmet: hard folds for cheeks under a straight brow, then all moustache and braid.

/** One twisted strand from a to b. */
const strongBrewRope = (x, v, n, ax, av, an, bx, bv, bn, r1, r2, turns) => {
  const px = x - ax, py = v - av, pz = n - an, dx = bx - ax, dy = bv - av, dz = bn - an, L = dx * dx + dy * dy + dz * dz;
  const t = clamp((px * dx + py * dy + pz * dz) / L), qx = px - dx * t, qy = py - dy * t, qz = pz - dz * t;
  const l = sqrt(L), side = (qx * dy - qy * dx) / l, r = lerp(r1, r2, t), s = t * turns + 0.55 * side * turns / l, f = (s - round(s)) / 0.6;
  return (hypot(qx, qy, qz) - r * (0.36 + 0.7 * sqrt(max(1 - f * f, 0)))) * 0.75;
};

model('198dd675', 'Girlycaps Studios', 'StrongBrew', 'body gem panel nose cheek jowl beard braid', { gem: 'body', panel: 'body', nose: 'body', cheek: 'body', jowl: 'cheek', beard: 'body', braid: 'beard' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.05, 1.32, 0.28, 0.05), 0);
  // Five slanted louvres down each flank.
  if (ax > 0.7 && dist() < 0.2) {
    const e = 1.02 - 0.076 * z, u = v - 0.02 + 0.5 * (n + 0.2);
    carve(max(abs(u) - 0.6, abs(n + 0.2) - 0.28, e - 0.17 - ax), 0.02, 2);
    const o = every(u, 5, 0.24);
    add(max(abs(n + 0.2) - 0.27, abs(o) - 0.075, ax - e + 0.13 - 0.9 * (o + 0.075), 0.6 - ax) * 0.7, 0);
  }
  if (n > -0.1) {
    // The crest: a block with two panels and a stone between them.
    add(max(box(x, v - 0.86, n - 0.26, 0.72, 0.19, 0.2, 0.03), ax + 0.55 * (v - 0.96) - 0.66), 0);
    carve(max(poly(ax, v, [0.23, 0.99, 0.5, 0.97, 0.6, 0.76, 0.23, 0.76]), 0.36 - n), 0.02, 2);
    add(box(x, v - 0.86, n - 0.33, 0.17, 0.2, 0.2, 0.03), 0);
    carve(max(rect(x, v - 0.87, 0.105, 0.13, 0.02), 0.46 - n), 0.01, 0);
    add(box(x, v - 0.87, n - 0.46, 0.08, 0.1, 0.05, 0.02), 1);
    // The opening for the face, and the cheeks that fill it.
    const o = poly(ax, v, [0, 0.62, 0.6, 0.62, 0.7, 0.3, 0.72, -0.4, 0, -0.5]);
    carve(max(o, 0.04 - n), 0.02, 0);
    add(smax(egg(ax - 0.34, v - 0.02, n - 0.02, 0.42, 0.62, 0.28), o, 0.03), 5);
    // Two hard folds under each eye, rising outwards.
    for (const [a, b, l] of [[0.4, 0.3, 0.2], [0.4, 0.07, 0.22]]) add(max(abs(v - b - 0.4 * (ax - a)) - 0.08, abs(ax - a) - l, abs(n - 0.27 + 0.5 * (v - b - 0.4 * (ax - a))) - 0.12) * 0.75, 4);
    // Brows, and the nose guard hanging from them.
    add(max(poly(ax, v, [0, 0.7, 0.66, 0.7, 0.72, 0.52, 0.4, 0.55, 0.14, 0.42, 0, 0.38]), abs(n - 0.34 + 0.16 * ax) - 0.14), 0);
    add(max(poly(ax, v, [0, 0.62, 0.13, 0.54, 0.2, 0.24, 0, -0.1]), n - 0.62 + 0.9 * ax, 0.1 - n), 3);
    // Moustache out to the corners, beard between.
    add(egg(x, v + 0.7, n + 0.02, 0.8, 0.36, 0.26), 6);
    add(strongBrewRope(x, v, n, 0, -0.28, 0.36, 0, -0.96, 0.3, 0.17, 0.15, 3), 6);
    add(strongBrewRope(ax, v, n, 0.2, -0.44, 0.34, 0.32, -0.98, 0.22, 0.17, 0.15, 3), 6);
    add(egg((ax - 0.15) * 0.92 + (v + 0.16) * 0.38, (v + 0.16) * 0.92 - (ax - 0.15) * 0.38, n - 0.36, 0.14, 0.2, 0.15), 6);
    add(strongBrewRope(ax, v, n, 0.46, -0.72, 0.2, 0.62, -1.0, 0.02, 0.16, 0.15, 2), 6);
    add(strongBrewRope(ax, v, n, 0.26, -0.28, 0.36, 0.8, -0.93, 0.14, 0.25, 0.21, 4), 6);
    if (material() === 0) paint(max(v + 0.7, -0.2 - n), 6);
    if (material() === 6 && ax > 0.5) paint(abs(ax - v * 0.95 - 1.5) - 0.12, 7);
  }
  return dist();
}, { step: 0.6 });

// --- Dwarf Factory: MechaMarine ------------------------------------------------------------------------
// An octopus in a diving mask: tall ribbed dome, two goggles that stand out past the sides, hoses and arms curled round the edge.

const octomechaCuffs = [-0.27, 0, 0.27];

model('8af882cc', 'Dwarf Factory', 'MechaMarine', 'body dome visor cross goggle rim lens slot nose cuff arm band', { visor: 'body', cross: 'lens', rim: 'body', nose: 'goggle', cuff: 'body', slot: 'body', arm: 'body', band: 'dome' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(box(x, y, z - 0.45, 0.82, 0.82, 0.45, 0.2), 0);
  // The dome opens like a fan from the mask to the back.
  const t = smooth(-0.7, 0.6, y), W = 0.44 + 0.28 * t, H = 0.54 + 0.32 * t, p = x / W, q = max(z - 0.9, 0) / H, r = hypot(p, q);
  if (z > 0.7) {
    add(smax((hypot(x / 0.76, max(z - 0.9, 0) / 0.84) - 1) * 0.75, abs(y - 0.78) - 0.09, 0.04), 0);
    add(smax((r - 0.94 - 0.13 * sqrt(abs(cos(atan2(p, q) * 8)))) * W * 0.8, abs(y - 0.04) - 0.68 - 0.05 * abs(cos(atan2(p, q) * 8)), 0.08), 1);
    // Mask between the goggles, with its cross.
    const v = (y + 0.66) * C + (z - 1.16) * S, n = (z - 1.16) * C - (y + 0.66) * S;
    add(smax(max(disc(x, v, 0.4, 0.34), -0.06 - v), abs(n - 0.06) - 0.13, 0.05), 2);
    add(max(min(rect(x, v - 0.13, 0.125, 0.04), rect(x, v - 0.13, 0.04, 0.125)), abs(n - 0.17) - 0.07), 3);
    add(box(x, v + 0.17, n - 0.05, 0.17, 0.1, 0.16, 0.03), 8);
  }
  // Goggles look forward, up and out.
  const a = ax - 0.63, b = y + 0.7, c = z - 1.04, h = 0.5 * a - 0.75 * b + 0.43 * c, u = 0.83 * a + 0.55 * b, g = sqrt(max(a * a + b * b + c * c - h * h, 0));
  if (g < 0.6) {
    add(smax(g - 0.385, abs(h) - 0.17, 0.09), 4);
    carve(max(g - 0.31, 0.06 - h), 0.03, 5);
    add(hypot(g - 0.26, h - 0.09) - 0.05, 5);
    add(smax(g - 0.225, abs(h - 0.02) - 0.1, 0.05), 6);
    const w = sqrt(max(g * g - u * u, 0));
    add(max(rect(u, w, 0.125, 0.036, 0.02), abs(h - 0.08) - 0.07), 7);
  }
  if (z < 1.1) {
    // Hoses out of the mouth, and the arms they run into.
    for (const i of octomechaCuffs) {
      add(limb(x, y, z, i * 1.5, -0.88, 0.36, i * 1.6, -0.88, 0.17, 0.19, 0.18), 10);
      add(limb(x, y, z, i, -0.72, 0.82, i * 1.25, -0.86, 0.5, 0.1, 0.13), 9);
    }
    // A curl on each corner and two along each side.
    const k = (ax - 0.74) * 0.707, l = (y + 0.74) * 0.707;
    add(coil(k + l, z - 0.38, k - l - 0.1, 0.34, 1.35, 0.14, 0.1), 10);
    if (material() === 10 && ax > 0.5 && y < -0.5 && sin(atan2(z - 0.38, k + l) * 2 + hypot(k + l, z - 0.38) * 9) > 0.3) paint(-1, 11);
    add(coil(y - 0.66, z - 0.42, ax - 0.94, 0.34, 1.35, 0.14, 0.4), 10);
    if (material() === 10 && y > 0.3 && sin(atan2(z - 0.42, y - 0.66) * 2 + hypot(y - 0.66, z - 0.42) * 9) > 0.3) paint(-1, 11);
    add(tube(ax, y, z, [0.94, -0.26, 0.17, 0.17, 0.95, -0.2, 0.62, 0.14, 0.92, 0.06, 0.82, 0.13, 0.9, 0.28, 0.6, 0.12]), 10);
    add(limb(ax, y, z, 0.9, 0.12, 0.3, 0.9, 0.14, 0.14, 0.16, 0.16), 10);
    if (material() === 10 && y > -0.4 && y < 0.3 && abs(z - 0.62) < 0.1) paint(-1, 11);
    // A cog in the crook of the arm.
    const e = hypot(y - 0.04, z - 0.52);
    add(max(e - 0.12 - 0.02 * sign(sin(atan2(z - 0.52, y - 0.04) * 10)), abs(ax - 0.94) - 0.1), 9);
    add(ball(ax - 0.84, y - 0.42, z - 0.92, 0.08), 11);
  }
  return dist();
}, { step: 0.6 });

// --- Panduuh Caps: Merc ----------------------------------------------------------------------------------
// A masked head that has been shot at: two wide lenses in one long slot, a puckered hole in one cheek, a stitched cut in the other.

model('dd9478f3', 'Panduuh Caps', 'Merc', 'body eye right stitch slit', { eye: 'body', right: 'eye', stitch: 'eye', slit: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.16, 0.26, 0.2), 0);
  if (n > 0) {
    // Creases in the cloth round the hole.
    const a = x + 0.55, b = v + 0.42, r = hypot(a, b);
    if (dist() < 0.06) {
      swell(-0.1 * smooth(0.18, 0.0, r) - 0.04 * smooth(0.36, 0.1, r) * smooth(0.6, 1, abs(sin(atan2(b, a) * 2.5 + 0.7))));
      swell(0.01 * (noise(x * 7, v * 7, 1, 4) - 0.5));
    }
    sink(rect(x, v - 0.4, 0.74, 0.19, 0.08), 0.16, 4, 0.04);
    add(box(x + 0.43, v - 0.4, n - 0.19, 0.28, 0.165, 0.06, 0.05), 1);
    add(box(x - 0.43, v - 0.4, n - 0.19, 0.28, 0.165, 0.06, 0.05), 2);
    sink(min(line(x, v, 0.02, 0.56, 0.18, 0.72, 0.026), line(x, v, -0.06, 0.24, -0.22, 0.02, 0.026)), 0.06, 0, 0.03);
    // The cut, and the cross-stitch either side of it.
    const c = min(line(x, v, 0.35, -0.28, 0.52, -0.42, 0.062), line(x, v, 0.38, -0.6, 0.52, -0.42, 0.062), line(x, v, 0.6, -0.38, 0.74, -0.18, 0.062), line(x, v, 0.6, -0.38, 0.7, -0.6, 0.062));
    raise(c, 0.05, 3, 0.03);
    sink(line(x, v, 0.61, -0.04, 0.52, -0.7, 0.02), 0.09, 0, 0.03);
  }
  return dist();
}, { step: 0.7 });

// --- Hello Caps: Autopsy -----------------------------------------------------------------------------------
// A window in the top of the key, and behind it ribs, breastbone and bowels.

const autopsyGut = [-0.53, -0.42, -0.52, -0.58, -0.4, -0.58, -0.38, -0.36, -0.25, -0.34, -0.24, -0.58, -0.1, -0.58, -0.09, -0.4, 0.05, -0.4, 0.06, -0.54, 0.17, -0.5, 0.19, -0.38, 0.32, -0.44];
const autopsyColon = [0.28, -0.26, 0.44, -0.3, 0.51, -0.42, 0.45, -0.56, 0.2, -0.59];

/** Distance to a path drawn in the plane, and how far along it one is. */
let autopsyAlong = 0;
const autopsyPath = (x, w, p) => {
  let d = 9, s = 0;
  for (let i = 2; i < p.length; i += 2) {
    const ex = p[i] - p[i - 2], ew = p[i + 1] - p[i - 1], L = hypot(ex, ew), t = clamp(((x - p[i - 2]) * ex + (w - p[i - 1]) * ew) / (L * L)), e = hypot(x - p[i - 2] - ex * t, w - p[i - 1] - ew * t);
    if (e < d) { d = e; autopsyAlong = s + t * L; }
    s += L;
  }
  return d;
};

model('19652aea', 'Hello Caps', 'Autopsy', 'body frame rib sternum arc liver gut colon pit', { frame: 'body', sternum: 'rib', arc: 'gut', liver: 'arc', colon: 'gut', pit: 'gut' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.05, H = 1.2;
  begin();
  add(cap(x, y, z, 0.77, 0.06, 0, H), 0);
  if (z > 0.8) {
    const o = rect(x, w, 0.6, 0.65, 0.12);
    raise(max(abs(o - 0.05) - 0.05, H - 0.12 - z), 0.012, 1);
    carve(max(o, H - 0.16 - z), 0.02, 8);
    if (o < 0.06) {
      const f = z - (H - 0.14);
      // Five pairs of ribs, the lower ones sloping away.
      const e = 0.3 - w - 0.3 * ax * smooth(0.5, -0.3, w) * 1.4, q = every(e, 5, 0.17);
      const floorLine = -0.17 - 0.42 * ax - w;
      add(max(smax(abs(q) - 0.074, f - 0.045 - 0.05 * (1 - (ax / 0.6) ** 2), 0.05), floorLine, o + 0.005), 2);
      add(max(smax(rect(x, w - 0.3, 0.09, 0.46, 0.07), f - 0.12, 0.05), o + 0.005), 3);
      const r = hypot(x, w + 0.1);
      add(max(hypot(r - 0.15, f - 0.02) - 0.055, w + 0.1), 4);
      add(max(hypot(r - 0.24, f - 0.01) - 0.05, w + 0.13 + 0.42 * ax), 5);
      if (w < 0) {
        add(max(hypot(autopsyPath(x, w, autopsyGut), f) - 0.058, o), 6);
        const c = autopsyPath(x, w, autopsyColon), s = autopsyAlong / 0.135;
        add(max(hypot(c, f) - 0.05 - 0.028 * sqrt(abs(sin(PI * s))), o), 7);
      }
    }
  }
  return dist();
}, { step: 0.7 });

// --- Stupid Fruit: Melvin Rodney ------------------------------------------------------------------------------
// Two bulging eyes in one fat brow, and under it nothing but mouth: thick rubber lips from side to side and four
// big teeth hung badly from the gum. Pinched at the waist where brow and lips meet.

const melvinTeeth = [[-0.42, -0.27, 0.145, 0.15], [-0.13, -0.31, 0.145, 0.18], [0.18, -0.29, 0.135, 0.16], [0.45, -0.28, 0.13, 0.15]];

model('70e0053a', 'Stupid Fruit', 'Melvin Rodney: The Failed Super Fighting Hero Fish That Enjoys Eating Rice', 'body brow eye pupil lip gum tooth mouth', { brow: 'body', eye: 'body', pupil: 'eye', lip: 'body', gum: 'lip', tooth: 'body', mouth: 'gum' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const k = 1 - 0.07 * smooth(0.32, 0, abs(v - 0.2));
  const b = 1 - 0.08 * smooth(0.5, 0, z);
  add(wedge(x / k / b, y / b, z, 0.92, 0.34, 1.1, 0.12, 0.24), 0);
  // One small ear, on his left.
  melt(egg(x - 0.95, v + 0.14, n + 0.02, 0.13, 0.2, 0.2), 0.05, 0);
  // The brow, one roll with both eyes in it, pinched at the nose.
  add(smax(box(x, v - 0.6, n - 0.02, 0.97, 0.42, 0.4, 0.34), 0.24 + 0.2 * smooth(0.34, 0, abs(x - 0.02)) - v, 0.18), 1);
  if (n > 0) {
    if (v > 0.2 && dist() < 0.1) swell(-0.07 * smooth(0.12, 0, abs(x - 0.02)) * smooth(0.8, 0.5, v));
    const L = x + 0.44, R = x - 0.47;
    melt(egg(L, v - 0.66, n - 0.34, 0.41, 0.36, 0.16), 0.06, 1);
    melt(egg(R, v - 0.68, n - 0.34, 0.41, 0.36, 0.16), 0.06, 1);
    add(egg(L, v - 0.67, n - 0.38, 0.33, 0.3, 0.24), 2);
    add(egg(R, v - 0.69, n - 0.38, 0.33, 0.3, 0.24), 2);
    if (material() === 2 && n > 0.44) paint(min(hypot(L - 0.03, v - 0.7) - 0.1, hypot(R + 0.05, v - 0.66) - 0.125), 3);
    // Lips in a fat ring, higher in the middle.
    const q = rect(x, v + 0.36 - 0.08 * smooth(0.45, 0, abs(x)) * smooth(-0.6, 0, v), 0.72, 0.43, 0.3);
    carve(max(q + 0.12, 0.08 - n), 0.05, 7);
    add(hypot(q, (n - 0.22) * 0.72) - 0.155, 4);
    add(smax(max(q + 0.13, -0.18 - v - 0.02 * sin(x * 16)), abs(n - 0.24) - 0.13, 0.05), 5);
    for (const [a, c, e, f] of melvinTeeth) {
      add(box(x - a, v - c, n - 0.27, e, f, 0.15, 0.1), 6);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Stupid Fruit: Stupid Tree v2 ---------------------------------------------------------------------------------
// A stump with its mouth open. Bark runs down it in ropes and hangs under the mouth like a beard.

model('78995051', 'Stupid Fruit', 'Stupid Tree v2', 'body brow socket eye mouth tooth', { brow: 'body', socket: 'brow', eye: 'body', mouth: 'body', tooth: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 1.12, 0.18, 0.16), 0);
  // Bark: ropes on the flanks, lobes under the mouth.
  if (dist() < 0.12) {
    const u = n > 0.1 ? x : x + sign(x) * (0.2 - n), w = u * 24 + 6 * noise(u * 1.7, v * 1.5, 1, 6) - 3;
    swell((0.068 * sqrt(abs(sin(w * 0.5))) - 0.042) * smooth(0, 0.22, z) * max(smooth(-0.42, -0.62, v), smooth(0.66, 0.8, ax), smooth(0.1, -0.05, n)));
  }
  if (n > 0) {
    const X = ax - 0.36;
    melt(egg(x, v - 0.2, n - 0.12, 0.74, 0.62, 0.24), 0.12, 1);
    // Round sockets with raised rims and a ball in each.
    melt(hypot(hypot(X, v - 0.56) - 0.31, n - 0.34) - 0.085, 0.05, 1);
    carve(egg(X, v - 0.56, n - 0.46, 0.27, 0.27, 0.24), 0.05, 2);
    if (material() === 1) paint(hypot(X, v - 0.56) - 0.34, 2);
    add(ball(X, v - 0.55, n - 0.26, 0.195), 3);
    // Folds between the eyes and down to the lip.
    melt(limb(ax, v, n, 0.04, 0.3, 0.34, 0.1, 0.06, 0.4, 0.05, 0.07), 0.05, 1);
    melt(limb(ax, v, n, 0.16, 0.12, 0.34, 0.6, -0.1, 0.24, 0.045, 0.04), 0.04, 1);
    // A wide open mouth, flat above and round below.
    const m = max(disc(x - 0.03, v + 0.06, 0.52, 0.37), v + 0.06 - 0.3 * x * x);
    melt(hypot(m - 0.03, n - 0.32) - 0.065, 0.05, 0);
    if (material() === 0) paint(-0.1 - v, 1);
    carve(max(m, 0.12 - n), 0.05, 4);
    if (m < 0.1 && v < -0.16) {
      const a = atan2(x - 0.03, 0.02 - v), k = clamp(round(a / 0.36), -2, 2) * 0.36;
      add(ball(x - 0.03 - 0.44 * sin(k), v + 0.02 + 0.35 * cos(k), n - 0.21, 0.06), 5);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Level caps: Ork Lord --------------------------------------------------------------------
// An old ork king in low relief: a studded band of a crown, a broad flat face with small deep eyes, ears laid
// back into the hair, a jaw with a tusk at each end, beard down to the desk.

const orkLip = [-0.8, -0.14, 0.4, 0.045, -0.62, -0.26, 0.5, 0.06, -0.34, -0.26, 0.54, 0.065, 0, -0.12, 0.56, 0.07, 0.34, -0.26, 0.54, 0.065, 0.62, -0.26, 0.5, 0.06, 0.8, -0.14, 0.4, 0.045];
const orkFold = [0.36, 0.14, 0.44, 0.045, 0.52, 0.0, 0.43, 0.04, 0.58, -0.16, 0.42, 0.03];
const orkCheek = [0.66, 0.3, 0.38, 0.06, 0.72, 0.08, 0.38, 0.05, 0.74, -0.14, 0.38, 0.05];
const orkBrow = [0.06, 0.3, 0.52, 0.06, 0.28, 0.41, 0.49, 0.075, 0.6, 0.52, 0.42, 0.05];

model('43c4aaba', 'Level caps', 'Ork Lord', 'body jaw tusk fang eye crown merlon hair beard nostril', { jaw: 'body', eye: 'body', fang: 'tusk', merlon: 'crown', beard: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const hull = wedge(x, y, z, 0.88, 0.1, 1.42, 0.31, 0.12);
  add(hull, 8);
  if (hull > 0.7) return hull - 0.5;
  if (hull < 0.1) {
    // Beard: locks that run down from under the jaw, hair in long curls above it.
    if (v < -0.52 + 0.3 * ax) {
      const p = (x * (1 + 0.3 * v) + (ax > 0.84 ? (y + 1) * 0.6 * sign(x) : 0)) * 6 + 1.2 * noise(x * 2.2, v * 2.6, 3, 8), q = abs(p - floor(p) - 0.5) * 2, t = v * 3 + 9 + 0.5 * (floor(p) & 1);
      swell(0.06 * (1 - q * q) * (0.6 + 0.4 * (1 - t + floor(t))) - 0.025);
    } else {
      const c = sin(hypot(ax - 0.5, v - 0.3) * 24 + 3 * noise(x * 3, v * 3, n * 3, 2));
      if (v < 0.68) swell(0.035 * c + 0.01);
      paint(-1, 7);
    }
  }
  if (n > -0.2 && v < 0.9) {
    // The face hangs off the crown, broad and flat.
    melt(smax(rect(x, v - 0.1, 0.78 + 0.06 * smooth(0, 0.5, v), 0.7, 0.2), n - 0.45 + 0.1 * ax * ax, 0.1), 0.02, 0);
    // Ears, cupped, their tips up under the crown.
    const p = (ax - 0.8) * 0.9 + (v - 0.42) * 0.44, s = (v - 0.42) * 0.9 - (ax - 0.8) * 0.44;
    melt(egg(p, s, n - 0.36, 0.2, 0.15, 0.13), 0.04, 0);
    carve(egg(p, s, n - 0.5, 0.12, 0.08, 0.12), 0.02, 0);
  }
  if (n > 0 && v < 0.9) {
    carve(egg(ax - 0.29, v - 0.25, n - 0.5, 0.18, 0.1, 0.13), 0.04, 0);
    add(egg(ax - 0.27, v - 0.24, n - 0.38, 0.09, 0.055, 0.06), 4);
    melt(tube(ax, v, n, orkBrow), 0.06, 0);
    melt(tube(ax, v, n, orkCheek), 0.06, 0);
    melt(tube(ax, v, n, orkFold), 0.06, 0);
    // The nose: a wrinkled bridge, a blunt tip and two wide wings, each with its nostril.
    melt(limb(x, v, n, 0, 0.46, 0.42, 0, 0.1, 0.54, 0.08, 0.12), 0.06, 0);
    if (dist() < 0.05 && v > 0.26 && ax < 0.2) swell(0.025 * sin(v * 40 + ax * 7));
    melt(egg(ax - 0.17, v - 0.04, n - 0.48, 0.14, 0.09, 0.12), 0.06, 0);
    paint(hypot((ax - 0.15) * 0.65, v + 0.02) - 0.04, 9);
    // The jaw stands out a little, with its lip rolled over.
    melt(smax(egg(x, v + 0.38, n - 0.18, 0.92, 0.4, 0.38), max(-0.6 - v + 0.1 * ax, v + 0.16 + 0.15 * ax * ax), 0.08), 0.03, 1);
    melt(tube(x, v, n, orkLip), 0.05, 1);
    carve(min(line(x, v, -0.1, -0.3, 0.08, -0.48, 0.022), line(x, v, -0.1, -0.48, 0.09, -0.31, 0.022)) + max(0, 0.45 - n), 0.02, 1);
    // Tusks, the left one half sunk behind the lip.
    add(tube(x, v, n, [0.56, -0.26, 0.46, 0.085, 0.59, -0.08, 0.54, 0.07, 0.53, 0.1, 0.56, 0.015]), 2);
    add(tube(x, v, n, [-0.6, -0.28, 0.44, 0.08, -0.63, -0.1, 0.5, 0.065, -0.58, 0.06, 0.52, 0.015]), 3);
  }
  // The crown: a flat band with three posts, and a row of low rounded teeth behind it.
  if (v > 0.5) {
    if (material() > 6) paint(0.76 - v, 6);
    const w = v + 0.05 * ax * ax;
    add(smax(max(hull - 0.09, 0.8 - w, w - 1.1, -0.3 - n), abs(every(x, 6, 0.3)) - 0.12, 0.07), 6);
    add(smax(hull - 0.1, abs(w - 0.7) - 0.115, 0.05), 5);
    if (material() === 5 && dist() < 0.05) swell(0.03 * (noise(x * 8, v * 8, n * 8, 4) - 0.4));
    add(smax(max(hull - 0.14, abs(w - 0.76) - 0.2), abs(every(x, 3, 0.78)) - 0.065, 0.05), 5);
  }
  return dist();
}, { step: 0.65, defaults: { nostril: '#3a3036' } });

// --- Lo-Ki Caps: Gello -------------------------------------------------------------------------
// A cube of slime with a stalk on its head, drooling out of one side of the mouth.

const gelloDrool = [-0.6, -0.16, 0.42, 0.06, -0.76, -0.3, 0.38, 0.1, -0.74, -0.52, 0.4, 0.14, -0.5, -0.66, 0.46, 0.14, -0.24, -0.62, 0.48, 0.12, -0.04, -0.52, 0.48, 0.1, 0.14, -0.54, 0.46, 0.06];
const gelloShoulder = (x, v, n) => min(ball(x - 0.5, v - 0.9, n - 0.08, 0.11), ball(x - 0.68, v - 0.82, n - 0.12, 0.13), ball(x - 0.84, v - 0.68, n - 0.14, 0.12), ball(x - 0.92, v - 0.5, n - 0.12, 0.13), ball(x - 0.93, v - 0.3, n - 0.12, 0.1), ball(x - 0.95, v - 0.16, n - 0.06, 0.07), ball(x - 0.74, v - 0.66, n - 0.24, 0.08));

model('27389a18', 'Lo-Ki Caps', 'Gello', 'body stalk eye shard tear gum tooth drool goo spot', { stalk: 'body', shard: 'eye', tear: 'body', gum: 'tooth', drool: 'body', goo: 'drool', spot: 'goo' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 1.14, 0.28, 0.24), 0);
  if (dist() < 0.07) swell(0.07 * (noise(x * 2.6, y * 2.6, z * 2.6, 6) - 0.4));
  // The stalk, bent and blunt.
  add(tube(x, v, n, [0.02, 0.72, 0.2, 0.12, -0.01, 0.9, 0.28, 0.1, 0.05, 1.08, 0.36, 0.13]), 1);
  // Goo clinging to one shoulder, beads of it elsewhere.
  if (x > 0.3) melt(gelloShoulder(x, v, n), 0.04, 8);
  else if (x < -0.6) add(min(ball(x + 0.86, v - 0.52, n - 0.06, 0.1), ball(x + 0.94, v - 0.3, n - 0.06, 0.07), ball(x + 0.95, v - 0.02, n - 0.06, 0.09), ball(x + 0.96, v + 0.2, n - 0.02, 0.06)), 9);
  if (z < 0.5) add(min(egg(x - 0.2, y + 1.0, z - 0.2, 0.1, 0.05, 0.07), egg(x - 1.0, y + 0.3, z - 0.3, 0.06, 0.14, 0.1), egg(x + 0.5, y + 1.0, z - 0.14, 0.07, 0.05, 0.05)), 9);
  if (n > 0) {
    // Bulging eyes in thick rims, each with a splintered pupil; the right one is smaller.
    const l = x < 0.02, r = l ? 0.325 : 0.285, ex = l ? x + 0.37 : x - 0.4, ev = v - (l ? 0.42 : 0.47), e = hypot(ex, ev);
    melt(hypot(e - r, n - 0.36) - 0.075, 0.08, 0);
    add(egg(ex, ev, n - 0.32, r, r, 0.2), 2);
    if (e < r) {
      const q = ex * 0.75 - ev * 0.66, p = ex * 0.66 + ev * 0.75;
      paint(min(poly(p, q, [-0.02, 0.02, 0.22, 0.12, 0.1, 0.2, -0.08, 0.17]), poly(p, q, [-0.05, -0.01, -0.22, 0.09, -0.24, -0.06]), poly(p, q, [0.0, -0.03, 0.14, -0.2, -0.06, -0.2])), 3);
    }
    // Three drops under the right eye.
    const t = every(x - 0.46, 3, 0.145);
    add(egg(t, v - 0.13 + 0.2 * (x - 0.46), n - 0.36, 0.055, 0.11, 0.1), 4);
    // A mouth full of square teeth, clenched.
    const m = v + 0.29 + 0.04 * x + 0.1 * (x - 0.06) ** 2, w = rect(x - 0.06, m, 0.62, 0.2, 0.14);
    melt(hypot(w - 0.03, n - 0.31) - 0.08, 0.08, 0);
    carve(max(w, 0.22 - n), 0.03, 5);
    if (w < 0.1) {
      const g = (x - 0.06) / 0.142, b = abs(m + 0.02) - 0.095;
      add(smax(box(x - 0.06 - (clamp(round(g + 0.5), -3, 4) - 0.5) * 0.142, b, n - 0.28, 0.066, 0.085, 0.09, 0.035), w - 0.01, 0.03), 6);
    }
    if (v < 0) melt(tube(x, v, n, gelloDrool) - 0.07 * noise(x * 8, v * 8, n * 8, 5), 0.015, 7);
  }
  return dist();
}, { step: 0.65 });

// --- Mastonon.kaps: Shitface -------------------------------------------------------------------
// A plain cap with an awful face cut into the top of it.

const shitfaceMouth = [0, 0.02, 0.12, 0.01, 0.27, 0.07, 0.36, 0.0, 0.33, -0.14, 0.27, -0.25, 0.3, -0.35, 0.42, -0.44, 0.4, -0.58, 0.24, -0.62, 0.1, -0.57, 0, -0.57];
const shitfaceTeeth = [0.05, -0.07, 0.15, -0.085, 0.245, -0.055, 0.31, -0.03, 0.055, -0.48, 0.16, -0.5, 0.265, -0.525, 0.355, -0.51];

model('ed94de2', 'Mastonon.kaps', 'Shitface', 'body face line eye pupil mouth tooth', { face: 'body', line: 'face', eye: 'face', pupil: 'eye', mouth: 'line', tooth: 'face' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.05, 1.16), 0);
  const w = y - 0.06;
  if (z > 0.95 && dist() < 0.12) {
    paint(max(rect(x, w, 0.67, 0.67, 0.12), 1.0 - z), 1);
    // Heavy lids above the eyes, bags below them.
    const p = (ax - 0.32) * 0.98 + (w - 0.36) * 0.18, q = (w - 0.36) * 0.98 - (ax - 0.32) * 0.18, e = disc(p, q + 0.8 * p * p, 0.24, 0.115);
    sink(abs(e - 0.015) - 0.014, 0.035, 2, 0.015);
    sink(max(abs(e - 0.09) - 0.015, abs(p) - 0.26), 0.028, 2, 0.015);
    if (q < 0) sink(max(abs(e - 0.15) - 0.014, abs(p) - 0.17), 0.024, 2, 0.015);
    paint(e, 3);
    paint(disc(p + 0.03 * sign(x), q, 0.08, 0.095), 4);
    // Two slits for a nose.
    sink(line(ax, w, 0.03, 0.17, 0.06, 0.09, 0.02), 0.05, 2, 0.02);
    // A gaping mouth pinched in the middle, teeth along both ends.
    const m = poly(ax, w, shitfaceMouth);
    sink(m - 0.02, 0.06, 5, 0.03);
    if (m < 0.06) for (let i = 0; i < 16; i += 2) add(smax(rect(ax - shitfaceTeeth[i], w - shitfaceTeeth[i + 1], 0.047, 0.066, 0.03), z - 1.16, 0.04), 6);
  }
  return dist();
}, { step: 0.75 });

// --- Mastonon.kaps: Self Medicate --------------------------------------------------------------
// A square slab of a head lying back, its flat top one narrow eye in heavy lids and wrinkles that wave away from under it.
// The front left corner is one wide open mouth: a rolled lip round a dark throat, a row of teeth, two curled knobs, and a
// long broad tongue lolling out down to the desk with a smiling tab on it. A pipe stands on the right, a leaf beside it.

// Right half of the opening; the first and last point lie past the middle so that no edge runs down it.
const SELFMED_MOUTH = [-0.5, 0.27, 0, 0.27, 0.1, 0.32, 0.2, 0.28, 0.36, 0.13, 0.48, -0.02, 0.48, -0.07, 0.37, -0.29, 0.22, -0.44, 0, -0.49, -0.5, -0.49];
const SELFMED_KNOB = [0.03, 0.12, -0.24, 0.05, 0.13, 0.13, -0.12, 0.055, 0.27, 0.06, -0.08, 0.055, 0.34, -0.06, -0.05, 0.06, 0.29, -0.16, -0.03, 0.08];
const SELFMED_RUN = [0.02, -0.4, 1.12, 0.055, 0.12, -0.62, 1.0, 0.06, 0.14, -0.76, 0.72, 0.06, 0.2, -0.84, 0.52, 0.06];

model('4c212e2', 'Mastonon.kaps', 'Self Medicate', 'body base lip maw tongue pipe leaf', { base: 'body', lip: 'body', maw: 'body', tongue: 'lip', pipe: 'body', leaf: 'base' }, (x, y, z) => {
  begin();
  // Ground: a key-shaped mound hung with folds that run straight down to the desk.
  const far = cap(x, y, z, 0.95, 0.1, 0, 1.2);
  if (far > 0.6) return far - 0.35;
  add(cap(x, y, z, 0.7, 0.3, 0, 0.84), 1);
  if (x < -0.4 && y > 0) {
    // A hump against the left side, and a leaf's tip that points away from the back corner.
    melt(egg(x + 0.8, y - 0.36, z - 0.5, 0.2, 0.4, 0.36), 0.12, 1);
    melt(limb(x, y, z, -0.72, 0.74, 0.3, -1.1, 1.04, 0.14, 0.2, 0.03), 0.1, 1);
  }
  if (z < 0.95 && y < 0.85 && dist() < 0.08) {
    const ax = abs(x), ay = abs(y), u = ax > ay ? y : x;
    swell(-0.06 * smooth(0.75, 0.1, abs(sin(u * 9 + 0.6 * sin(z * 4 + u * 3) + 0.4))) * smooth(0.04, 0.24, abs(ax - ay)) * smooth(0.95, 0.8, z) * smooth(-0.04, 0.26, z) * smooth(0.85, 0.6, y));
  }
  // The slab, sloping down towards the mouth, one long edge rolled over at the left.
  const h = 1.2 + 0.1 * (y - 0.1) + 0.07 * x, o = -(x + y) * 0.707 - 0.85, w = (z - 0.78) * 0.83 - o * 0.55, m = o * 0.83 + (z - 0.78) * 0.55;
  add(smax(smax(rect(x + 0.14, y - 0.14, 0.72, 0.74, 0.14), max(z - h, 0.4 - z), 0.12), m, 0.1), 0);
  add(limb(x, y, z, -0.84, 0.78, 1.12, -0.82, -0.12, 1.02, 0.1, 0.1), 0);
  if (z > 0.6 && z < 1.5) {
    // The eye, long and narrow under a heavy lid.
    const p = (x + 0.08) * 0.84 - (y - 0.4) * 0.54, q = (y - 0.4) * 0.84 + (x + 0.08) * 0.54, m = z - h, e = disc(p, q + 0.3 * p * p, 0.42, 0.145);
    melt(hypot(e - 0.05, m) - 0.05, 0.03, 0);
    carve(max(e, -0.1 - m), 0.02, 0);
    add(egg(p, q + 0.03, m + 0.05, 0.4, 0.14, 0.1), 0);
    carve(max(abs(hypot(p, q + 0.03) - 0.075) - 0.018, -0.02 - m), 0.01, 0);
    add(max(hypot(q - 0.1 + 0.35 * p * p, m - 0.03) - 0.06 * smooth(0.5, 0.3, abs(p)), abs(p) - 0.46), 0);
    // Three wrinkles under it that turn down towards the leaf.
    const t = max(0, p - 0.12), g = q + 0.33 + 1.5 * t * t + 0.045 * sin(p * 9), k = every(g, 3, 0.12);
    melt(max(hypot(k, m) - 0.05 * smooth(-0.56, -0.36, p), -0.56 - p, p - 0.62) * 0.65, 0.02, 0);
  }
  if (x > -0.2 && x < 0.6 && y < 0) add(min(tube(x, y, z, SELFMED_RUN), tube(x - 0.13, y, z, SELFMED_RUN)), 0);
  // The mouth, seen from the corner: s runs across it, w up it and m out of it.
  const s = (x - y) * 0.707, as = abs(s);
  if (o > -0.9 && as < 0.9) {
    const d = poly(as, w, SELFMED_MOUTH) - 0.03, up = smooth(-0.1, 0.25, w);
    melt(smax(d - 0.09, max(m, -0.6 - m), 0.1), 0.08, 0);
    carve(smax(d + 0.02 - 0.25 * min(0, m), -0.5 - m, 0.15), 0.02, 3);
    // The lip, one roll all the way round, thicker above.
    melt(hypot(d - 0.03, m - 0.02 - 0.03 * up) - 0.075 - 0.035 * up, 0.05 + 0.08 * up, 2);
    if (d < 0.1) {
      const c = every(s, 5, 0.135), i = abs(round((s - c) / 0.135));
      add(box(c, w - 0.21 + 0.03 * i * i, m, 0.058, 0.12 - 0.015 * i, 0.06, 0.03), 2);
      add(tube(as, w, m, SELFMED_KNOB), 2);
    }
    // The tongue, a flat strip bent over the lower lip: t runs along it, n out of its face.
    const a = o + 0.122, b = z + 0.252, n = hypot(a, b) - 0.75, t = 0.75 * atan2(a, b), f = clamp((t + 0.1) / 0.6);
    const out = hypot(s, t - clamp(t, -0.1, 0.58)) - 0.18 - 0.09 * f;
    add(hypot(max(0, out + 0.09), n) - 0.09 + (n > 0 ? 0.014 * smooth(0.05, 0, as) * smooth(0.46, 0.34, t) : 0), 4);
    if (t > 0.4 && n > 0) {
      const c = 0.62 - t;
      raise(rect(s, c, 0.12, 0.12, 0.02), 0.04, 4, 0.01);
      sink(min(disc(as - 0.05, c - 0.04, 0.026), abs(hypot(s, c) - 0.065) - 0.016 + max(0, c + 0.01)), 0.035, 4, 0.01);
    }
  }
  if (x > 0) {
    // The pipe: a round foot in the corner, a neck up the side, and a wide bowl.
    add(egg(x - 0.74, y + 0.7, z - 0.24, 0.36, 0.36, 0.28), 5);
    melt(limb(x, y, z, 0.76, -0.46, 0.4, 0.72, -0.16, 0.95, 0.21, 0.19), 0.1, 5);
    const u = (z - 1.2) * 0.94 - (y + 0.12) * 0.3 + (x - 0.7) * 0.16, r = Math.sqrt(max(0, (x - 0.7) ** 2 + (y + 0.12) ** 2 + (z - 1.2) ** 2 - u * u));
    add(smax(r - 0.28 - 0.3 * u, abs(u) - 0.15, 0.06), 5);
    carve(max(r - 0.2 - 0.3 * u, -0.03 - u), 0.03, 5);
    carve(max(r - 0.1, -0.12 - u), 0.02, 3);
    // A stem and its mouthpiece lying across the back corner.
    melt(tube(x, y, z, [0.64, 0.12, 1.16, 0.085, 0.54, 0.46, 1.25, 0.075, 0.52, 0.72, 1.22, 0.09, 0.54, 0.86, 1.14, 0.12]), 0.06, 5);
    melt(limb(x, y, z, 0.34, 0.56, 1.33, 0.7, 0.5, 1.28, 0.08, 0.07), 0.03, 5);
    melt(min(ball(x - 0.78, y - 0.48, z - 0.76, 0.18), ball(x - 0.84, y - 0.18, z - 0.62, 0.16), ball(x - 0.7, y - 0.76, z - 0.7, 0.17)), 0.12, 1);
    // The leaf, seven fingers fanned out from a knuckle.
    const lx = x - 0.16, lv = (y + 0.84) * 0.6 + (z - 0.5) * 0.8, ln = (z - 0.5) * 0.6 - (y + 0.84) * 0.8, lr = hypot(lx, lv), la = atan2(lv, lx) / 0.42 - 0.2, li = clamp(round(la), -3, 3), lt = (la - li) * 0.42, lp = lr * cos(lt), lq = abs(lr * sin(lt)), L = 0.6 - 0.07 * abs(li);
    add(max(lq - 0.06 * sin(PI * clamp(lp / L)), lp - L, abs(ln - 0.12 + 0.25 * lq - 0.05 * lp) - 0.05) * 0.75, 6);
    add(ball(lx, lv, ln - 0.1, 0.07), 6);
  }
  return dist();
}, { step: 0.65 });

// --- Bro Caps: Stump I -------------------------------------------------------------------------
// A squat tree stump, bark all round: a broad shallow dish on top inside a fat uneven rim that is notched in front. On the
// front, folds make a sleepy face: two heavy lids with a slit under each, the right pair slanting up, and below a mouth line
// from side to side a thick lower lip pushed out along the desk. q stands out of the sloping front.

model('bdbeeb76', 'Bro Caps', 'Stump I', 'body eye hollow', { eye: 'body', hollow: 'body' }, (x, y, z) => {
  const r = hypot(x, y - 0.2), a = atan2(y - 0.1, x), t = smooth(0.1, 1, z), q = -(y + 0.8 - 0.4 * (z - 0.36)) * 0.928;
  begin();
  // The trunk, and the lower lip in front of it.
  const top = 1.1 + 0.035 * sin(a * 3 + 0.6) + 0.025 * sin(a * 7 + 2);
  add(smax(smax(rect(x, y - 0.04, 0.97 - 0.09 * t, 0.94 - 0.07 * t, 0.36), q, 0.3), max(z - top, -z), 0.26), 0);
  if (dist() > 0.4) return dist() - 0.25;
  const lip = 0.35 + 0.05 * x * x + 0.015 * sin(x * 7);
  add(smax(rect(x, y + 0.5, 0.99, 0.5, 0.24), max(z - lip, -z), 0.2), 0);
  if (z > 0.8) {
    // The dish and the notch.
    carve(smax(disc(x, y - 0.2, 0.6, 0.56), 0.95 + 0.07 * r * r - z, 0.1), 0.1, 2);
    carve(limb(x, y, z, 0.02, -0.3, 1.16, 0.06, -0.8, 1.02, 0.07, 0.1), 0.12, 0);
  }
  let face = 0;
  if (q > -0.3 && z > 0.3) {
    face = smooth(-0.2, -0.05, q) * smooth(1.05, 0.9, z);
    const e = x < 0 ? 0 : 1, u = abs(x - 0.02) - 0.4, h = z - (e ? 0.7 + 0.2 * u : 0.68);
    // Upper lip, swollen over the mouth.
    melt(limb(abs(x), z, q, 0, 0.49, -0.06, 0.72, 0.5, -0.09, 0.13), 0.1, 0);
    carve(limb(u, h, q, -0.24, 0.31, 0.04, 0.26, 0.29, 0.03, 0.045), 0.08, 0);
    melt(limb(u, h, q, -0.22, 0.17, 0, 0.24, 0.17, -0.02, 0.11, 0.09), 0.09, 0);
    melt(limb(u, h, q, -0.17, -0.1, 0.03, 0.19, -0.09, 0.0, 0.075, 0.06), 0.06, 0);
    carve(max(line(u, h, -0.25, 0.02, 0.27, 0.04, 0.042), -q - 0.16), 0.03, 1);
    // The line of the mouth.
    carve(max(abs(z - lip - 0.09) - 0.045, -q - 0.16, abs(x) - 0.9), 0.07, 0);
  }
  if (dist() < 0.07) {
    if (material() === 2) swell(0.007 * sin(r * 22 + 5 * noise(x * 2.5, y * 2.5, 2, 3)));
    else if (material() === 0) {
      // Bark: long cracks down the sides, shorter ones over the rim and down the lip.
      const low = y < -0.66 && z < 0.5, c = abs(sin((low ? x * 12 : a * 13) + 2.4 * noise(x * 2.5, y * 2.5, z * 1.4, 4))), k = noise(x * 3.5, y * 3.5, z * 0.9, 7);
      swell((low ? -0.022 : -0.05) * (1 - smooth(0, 0.42, c)) * smooth(0.22, 0.5, k) * smooth(0.64, 0.8, r) * (1 - 0.92 * face));
    }
  }
  return dist();
}, { step: 0.65 });

// --- KUG: Greaseboy v3 -------------------------------------------------------------------------
// A thin hide pulled smooth over a key, torn off along the front, with two big round lenses sewn in side by side.

const greaseCrease = (a, b, k, s) => { const f = noise(a * k, b * k, 3, s); return 1 - min(1, abs(f - 0.5) * 7); };

/** Skirt, hide, corners and lens holes shared by both Greaseboys: materials 0 hide, 1 skirt, 2 and 3 the lenses. */
const greaseHide = (x, y, z, top, ex, ey, er, tear, seed) => {
  const ax = abs(x);
  add(max(cap(x, y, z, top - 0.05, 0.05, 0, 0.98) + 0.045, -z), 1);
  // Hem in small rounded scallops, higher in the middle than at the sides.
  const f = (x * 7 + 20 + 2 * noise(x * 3, 1, 1, seed)) % 1, hem = 0.07 * abs(f - 0.5) + 0.1 * noise(x * 6, 2, 3, seed + 2);
  const g = (z * 7 + 20 + 2 * noise(z * 3, 1, 1, seed)) % 1, side = 0.07 * abs(g - 0.5) + 0.06 * noise(z * 6, x > 0 ? 2 : 8, 3, seed + 2);
  const gap = max(y + 0.45, ax - 0.7 - 0.2 * (1 - z) + side, z - tear + hem + 0.14 * ax * ax);
  const hide = cap(x, y, z, top, 0.07, 0.05, 1.08) - 0.005;
  add(smax(hide, -gap, 0.05), 0);
  // The torn edge curls outwards.
  if (y < -0.4 && dist() < 0.15) melt(hypot(gap, hide) - 0.045, 0.05, 0);
  if (z > 0.8) {
    const e = hypot(ax - ex, y - ey);
    melt(hypot(e - er - 0.02, z - 1.05) - 0.05, 0.05, 0);
    carve(max(e - er, 0.93 - z), 0.02, 0);
    add(max(e - er - 0.01, abs(z - 0.93) - 0.03), x < 0 ? 2 : 3);
  }
};

model('2685f8e3', 'KUG', 'Greaseboy v3', 'body skirt eye eyeR slit slitR', { skirt: 'body', eyeR: 'eye', slit: 'eye', slitR: 'eyeR' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  greaseHide(x, y, z, 0.73, 0.29, 0.24, 0.255, 0.86, 4);
  // Corners pulled out into soft points.
  melt(limb(ax, y, z, 0.58, 0.6, 0.98, 0.7, 0.75, 1.08, 0.12, 0.04), 0.12, 0);
  melt(limb(ax, y, z, 0.6, -0.5, 0.97, 0.72, -0.64, 0.98, 0.09, 0.04), 0.1, 0);
  if (material() > 1) paint(abs(y - 0.24) - 0.04, x < 0 ? 4 : 5);
  if (dist() < 0.06 && material() === 0) {
    // A few long creases slanting down from the lenses and round the sides.
    const u = z > 0.95 ? x * 0.8 + y * 0.6 : ax > abs(y) ? y : x, w = z > 0.95 ? (y - x * 0.3) * 0.5 : z * 0.6 + x, e = smooth(0.26, 0.5, hypot(ax - 0.29, y - 0.24));
    swell((0.045 * greaseCrease(u, w, 1.6, 3) - 0.018) * (z > 0.9 ? e : 1));
  }
  return dist();
}, { step: 0.6 });

// --- KUG: Greaseboy v2.ii ----------------------------------------------------------------------
// The earlier hide: tight and smooth, with big ringed lenses close together and sharper corners.

model('1f6cae4a', 'KUG', 'Greaseboy v2.ii', 'body skirt eye eyeR rim pupil', { skirt: 'body', eyeR: 'eye', rim: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  greaseHide(x, y, z, 0.76, 0.29, 0.26, 0.255, 0.8, 11);
  melt(limb(ax, y, z, 0.6, 0.62, 0.98, 0.8, 0.84, 1.02, 0.12, 0.02), 0.1, 0);
  melt(limb(ax, y, z, 0.62, -0.5, 0.98, 0.8, -0.7, 0.95, 0.09, 0.02), 0.1, 0);
  if (z > 0.85) {
    const e = hypot(ax - 0.29, y - 0.26);
    paint(max(e - 0.25, 0.975 - z), 4);
    add(max(abs(e - 0.235) - 0.025, abs(z - 0.98) - 0.03), 4);
    if (material() === 2 || material() === 3) paint(hypot(ax - 0.29, y - 0.25) - 0.1, 5);
  }
  if (dist() < 0.06 && material() === 0) {
    const u = z > 0.95 ? x * 0.7 - y * 0.7 : ax > abs(y) ? y : x, w = z > 0.95 ? (y + x) * 0.45 : z * 0.5 - x, e = smooth(0.27, 0.5, hypot(ax - 0.29, y - 0.26));
    swell((0.03 * greaseCrease(u, w, 1.8, 5) - 0.013) * (z > 0.9 ? e : 1));
  }
  return dist();
}, { step: 0.6 });

// --- Lividity: Shriiek -------------------------------------------------------------------------
// A long melted face filling the key from edge to edge, and two big hands clapped to the sides of it.

const shriiekFingers = [
  [0.57, -0.14, 0.34, 0.12, 0.55, 0.4, 0.42, 0.1, 0.57, 0.8, 0.36, 0.085],
  [0.67, -0.14, 0.34, 0.12, 0.69, 0.42, 0.38, 0.1, 0.7, 0.88, 0.3, 0.085],
  [0.79, -0.16, 0.28, 0.12, 0.82, 0.36, 0.3, 0.1, 0.83, 0.8, 0.22, 0.085],
  [0.9, -0.2, 0.2, 0.12, 0.94, 0.24, 0.2, 0.1, 0.94, 0.6, 0.12, 0.08],
];

model('bd366e29', 'Lividity', 'Shriiek', 'body base face socket eye mark', { base: 'body', face: 'body', socket: 'face', eye: 'socket', mark: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v + (x < 0 ? -0.03 : 0.03);
  begin();
  add(wedge(x, y, z, 0.92, 0.06, 1.06, 0.12, 0.08), 1);
  if (dist() < 0.05) swell(0.04 * (noise(x * 9, y * 9, z * 9, 3) - 0.3));
  if (n > -0.5) {
    // The face: broad across the brow, straight-sided, open at the bottom between the wrists.
    const f = poly(ax, v, [0, 0.94, 0.3, 0.92, 0.5, 0.8, 0.52, 0.5, 0.42, 0.0, 0.36, -0.5, 0.34, -0.86, 0, -0.9]) - 0.06;
    melt(smax(f, max(n - 0.43 + 0.35 * x * x + 0.14 * v * v, -0.14 - n), 0.2), 0.03, 2);
    if (n > 0.1 && ax < 0.6) {
      // Eye sockets that have run down the cheeks, wide at the top.
      const e = min(limb(ax, v, 0, 0.25, 0.62, 0, 0.21, 0.32, 0, 0.17, 0.09), limb(ax, v, 0, 0.21, 0.34, 0, 0.16, 0.1, 0, 0.085, 0.08));
      raise(abs(e - 0.04) - 0.02, 0.025, 2, 0.05);
      sink(e, 0.09, 3, 0.08);
      paint(max(limb(ax, v, 0, 0.23, 0.6, 0, 0.17, 0.14, 0, 0.055, 0.05), 0.1 - n), 4);
      // A stub of a nose, and a dent where the chin pulls away under the mouth.
      melt(limb(x, v, n, 0, 0.14, 0.38, 0, -0.06, 0.42, 0.05, 0.085), 0.08, 2);
      sink(poly(ax, v, [0, -0.02, 0.06, -0.12, 0.05, -0.16, 0, -0.15]) - 0.01, 0.07, 3, 0.02);
      melt(egg(x, v + 0.66, n - 0.34, 0.22, 0.16, 0.12), 0.1, 2);
    }
    // Hands: four fingers each lying together, a short wrist rolled over at the front corner.
    if (ax > 0.2) {
      for (let i = 0; i < 4; i++) (i ? melt : add)(tube(ax, w, n, shriiekFingers[i]), i ? 0.03 : 0, 0);
      melt(egg(ax - 0.72, w + 0.3, n - 0.18, 0.27, 0.34, 0.26), 0.1, 0);
      melt(limb(ax, w, n, 0.72, -0.36, 0.22, 0.68, -0.76, 0.22, 0.23, 0.21), 0.08, 0);
      melt(limb(ax, w, n, 0.44, -0.87, 0.32, 0.86, -0.85, 0.2, 0.115, 0.12), 0.06, 0);
      // Stitches at the wrist.
      if (n > 0.2) { const c = min(line(ax, v, 0.61, -0.4, 0.81, -0.62, 0.02), line(ax, v, 0.62, -0.62, 0.8, -0.42, 0.02)); sink(c, 0.03, 5, 0.02); paint(c - 0.02, 5); }
    }
  }
  return dist();
}, { step: 0.65 });

// --- Stupid Fruit: Yaatana ---------------------------------------------------------------------
// A pop-eyed thing sunk in a clear key, peering out over the rim. Loops of scale hang down the skirt.

model('535d40d5', 'Stupid Fruit', 'Yaatana', 'body deep head eye iris pupil maw tongue strand lip', { deep: 'body', head: 'body', maw: 'head', tongue: 'head', strand: 'body', lip: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v0 = y * C + Z * S, n = Z * C - y * S, v = v0 - 0.13;
  begin();
  add(wedge(x, y, z, 0.78, 0.16, 1.1, 0.18, 0.14), 0);
  // Walls of resin left and right of the head, with a rounded crest.
  melt(tube(ax, v, n, [0.72, -0.3, 0.12, 0.1, 0.76, 0.05, 0.12, 0.12, 0.7, 0.42, 0.14, 0.12, 0.54, 0.64, 0.04, 0.1]), 0.1, 0);
  if (dist() < 0.08 && (v0 < -0.38 || ax > 0.8)) {
    // Drooping loops of scale, no two alike.
    const u = ax > abs(y) ? y : x, s = scales(u + 4 + 0.12 * noise(u * 3, z * 3, 1, 5), z + 4 + 0.08 * noise(u * 4, z * 2, 7, 5), 0.21, 0.2);
    swell(0.08 * (s - 0.45));
    if (ax < 0.7 && v0 < -0.36 && z > 0.06 && s < 0.8) paint(-1, 1);
  }
  if (v > -0.7 && ax < 1) {
    // The head: a cone with a round nose, slouching a little to one side.
    const u = x - 0.03 * v, au = abs(u);
    melt(smax(poly(au, v, [0, 0.96, 0.16, 0.92, 0.34, 0.6, 0.56, 0.0, 0.58, -0.34, 0, -0.36]) - 0.03, abs(n - 0.08) - 0.26, 0.12), 0.02, 2);
    add(ball(u, v - 0.8, n - 0.34, 0.17), 2);
    if (n > 0) {
      carve(max(poly(au, v, [0, 0.62, 0.07, 0.6, 0.34, 0.02, 0.3, -0.1, 0, -0.12]), 0.12 - n), 0.05, 6);
      add(egg(u + 0.03, v + 0.02, n - 0.18, 0.12, 0.11, 0.1), 7);
      // Two flaps of slime hanging from the nose to the corners of the lip.
      melt(tube(au, v, n, [0.03, 0.74, 0.42, 0.06, 0.14, 0.4, 0.4, 0.05, 0.29, 0.06, 0.36, 0.07, 0.33, -0.1, 0.34, 0.06]), 0.02, 8);
      // Fat lower lip with a lumpy, dripping edge.
      melt(tube(au, v, n, [0, -0.26, 0.36, 0.12, 0.34, -0.24, 0.34, 0.12, 0.52, -0.14, 0.26, 0.1]) - 0.025 * noise(x * 7, v * 7, n * 7, 3), 0.05, 9);
      const k = round(x / 0.17), h = 0.05 * sin(k * 7.3);
      if (abs(k) < 4) melt(egg(x - k * 0.17, v + 0.4 + h, n - 0.32, 0.065, 0.12, 0.08), 0.05, 9);
      melt(tube(ax, v, n, [0.5, -0.32, 0.3, 0.05, 0.74, -0.2, 0.24, 0.05, 0.8, 0.02, 0.18, 0.04]), 0.05, 0);
    }
  }
  // Eyes on stalks, pointing nowhere in particular.
  const l = x < 0, ex = ax - 0.37, ev = v - (l ? 0.84 : 0.76), en = n - 0.36;
  add(ball(ex, ev, en, 0.235), 3);
  if (n > 0.3) { const d = l ? disc(x + 0.34, v - 0.8, 0.1) : disc(x - 0.4, v - 0.7, 0.1); paint(d - 0.06, 4); paint(d, 5); }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f4f0', iris: '#f4f4f0', pupil: '#17151a' } });

// --- Sandun: Baphomet --------------------------------------------------------------------------
// A scowling goat with a star on its brow, under two long ringed horns bent like a lyre.

const baphometHorn = [0.27, -0.2, 0.48, 0.2, 0.44, -0.07, 0.75, 0.185, 0.63, 0.08, 0.98, 0.16, 0.8, 0.24, 1.16, 0.13, 0.87, 0.4, 1.32, 0.1, 0.83, 0.54, 1.46, 0.07, 0.76, 0.63, 1.58, 0.042, 0.8, 0.68, 1.72, 0.01];
// How far up the horn a point lies, for the rings.
const baphometReach = (x, y, z) => {
  let best = 9, at = 0, far = 0;
  for (let i = 0; i < 28; i += 4) {
    const h = baphometHorn, a = h[i + 4] - h[i], b = h[i + 5] - h[i + 1], c = h[i + 6] - h[i + 2], l = hypot(a, b, c);
    const t = clamp(((x - h[i]) * a + (y - h[i + 1]) * b + (z - h[i + 2]) * c) / (l * l), 0, 1), d = hypot(x - h[i] - a * t, y - h[i + 1] - b * t, z - h[i + 2] - c * t);
    if (d < best) { best = d; at = far + l * t; }
    far += l;
  }
  return at;
};
const baphometStar = [0, 1, 0.951, 0.309, 0.588, -0.809, -0.588, -0.809, -0.951, 0.309];
const baphometFlap = [0.14, 0.0, 0.54, 0.09, 0.4, 0.17, 0.52, 0.12, 0.72, 0.3, 0.42, 0.12, 0.9, 0.14, 0.3, 0.09, 0.88, -0.24, 0.26, 0.1];

model('3df0eb81', 'Sandun', 'Baphomet', 'body horn star eye pupil chin', { horn: 'body', star: 'body', pupil: 'eye', chin: 'body' }, (X, Y, Q) => {
  const k = 0.61, y = (Y + 0.43) / k, z = Q / k, Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, x = X / k / (0.88 + 0.12 * smooth(-0.7, 0.2, v)), ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.8, 0.16, 1.1, 0.24, 0.16), 0);
  if (dist() < 0.06) swell(0.03 * noise(x * 7, y * 7, z * 7, 2));
  if (Q > 0.3) {
    // Horns: out from the top corners, then up again, ringed until just short of the tips.
    const h = tube(abs(X), Y, Q, baphometHorn);
    if (h < 0.15) { const r = baphometReach(abs(X), Y, Q) * 8 + 0.3 * noise(X * 4, Y * 4, Q * 4, 4), f = r - floor(r); melt((h + 0.065 * f * smooth(1.6, 1.3, Q)) / k, 0.03, 1); } else add(h / k, 1);
  }
  // Hide over the skull and down the sides; it ends in an arch above the bare chin.
  const arch = 0.52 + 0.85 * x * x + 0.03 * sin(x * 14);
  melt(max(smax(rect(x, v - 0.1, 0.84, 0.72, 0.24), n - 0.4 + 0.16 * ax * ax, 0.14), -arch - v + 0.0, -0.8 - n), 0.02, 0);
  if (y < -0.5) paint(max(ax - 0.9, v + arch - 0.02), 5);
  if (n > 0) {
    // Hollow sockets at the corners, hooded by the brow, a round eye in each.
    carve(egg(ax - 0.66, v + 0.02, n - 0.46, 0.22, 0.24, 0.3), 0.04, 0);
    add(ball(ax - 0.67, v - 0.0, n - 0.2, 0.17), 3);
    paint(disc(ax - 0.65, v + 0.02, 0.06), 4);
    melt(tube(ax, v, n, baphometFlap), 0.05, 0);
    // Muzzle: folds piled up either side of the nose, lip hanging over the chin.
    melt(egg(x, v + 0.18, n - 0.34, 0.42, 0.4, 0.26), 0.08, 0);
    melt(tube(ax, v, n, [0.16, -0.04, 0.58, 0.09, 0.38, -0.2, 0.52, 0.1, 0.5, -0.4, 0.44, 0.11, 0.72, -0.56, 0.34, 0.1]), 0.05, 0);
    melt(egg(ax - 0.13, v + 0.26, n - 0.6, 0.12, 0.09, 0.09), 0.04, 0);
    carve(egg(ax - 0.17, v + 0.3, n - 0.68, 0.05, 0.03, 0.05), 0.02, 0);
    melt(tube(ax, v, n, [0, -0.42, 0.58, 0.09, 0.3, -0.46, 0.54, 0.09, 0.62, -0.68, 0.36, 0.08]), 0.04, 0);
    if (dist() < 0.05 && material() === 0) swell(0.035 * sin(v * 26 + 8 * noise(x * 3, v * 3, 1, 6) + ax * 6) * noise(x * 4, v * 4, 2, 9));
    // The star, laid on like piping.
    const sv = v - 0.42;
    if (hypot(x, sv) < 0.6) {
      let d = 9;
      for (let i = 0; i < 10; i += 2) d = min(d, max(abs(x * baphometStar[i] + sv * baphometStar[i + 1] - 0.155) - 0.033, abs(x * baphometStar[i + 1] - sv * baphometStar[i]) - 0.48));
      raise(d, 0.06, 2);
    }
  }
  return dist() * k;
}, { step: 0.55, defaults: { eye: '#e8e0c0' } });

// --- C.Y.O Keycaps: amBEARssador v3 -----------------------------------------------------------------------------
// A scowling bear pressed out of a soft pillow of a key: cupped ears near the middle, puffed cheeks, a pig's nose, a tuft
// on the chin and a tag through each side.

model('aeec1f8a', 'C.Y.O Keycaps', 'amBEARssador v3', 'body ear hollow brow cheek eye nose tuft tag', { ear: 'body', hollow: 'ear', brow: 'body', cheek: 'body', nose: 'body', tuft: 'body', tag: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.26, 1.08, 0.2, 0.26), 0);
  // Fur combed back from the face over every side.
  if (dist() < 0.05) swell(0.025 * (noise(atan2(v - 0.1, x) * 15, hypot(x, v) * 2.5, n * 2, 6) - 0.5) * smooth(0.5, 0.9, hypot(x, v - 0.1)));
  add(box(ax - 0.95, y - 0.06, z - 0.52, 0.07, 0.17, 0.13, 0.03), 8);
  carve(hypot(abs(y - 0.06) - 0.06, z - 0.56) - 0.028 + max(0, 0.98 - ax), 0.01, 0);
  if (n > -0.3) {
    // Jowls and forehead.
    melt(egg(ax - 0.42, v + 0.3, n - 0.12, 0.44, 0.42, 0.28), 0.18, 0);
    melt(egg(x, v - 0.4, n - 0.1, 0.62, 0.4, 0.26), 0.18, 0);
    // Cups of ears on the forehead, leaning out a little.
    melt(smax(hypot(ax - 0.5, v - 0.82) - 0.235, abs(n - 0.24) - 0.2, 0.16), 0.08, 1);
    carve(egg(ax - 0.49, v - 0.8, n - 0.47, 0.17, 0.17, 0.24), 0.07, 2);
    if (n > 0) {
      // Cheeks puffed out beside the eyes, over the jowls.
      melt(egg(ax - 0.6, v - 0.0, n - 0.2, 0.31, 0.23, 0.2), 0.12, 4);
      melt(limb(ax, v, n, 0.42, 0.06, 0.36, 0.56, -0.06, 0.4, 0.07, 0.08), 0.1, 4);
      carve(egg(ax - 0.33, v - 0.16, n - 0.52, 0.19, 0.12, 0.17), 0.06, 0);
      add(egg(ax - 0.32, v - 0.14, n - 0.38, 0.15, 0.105, 0.11), 5);
      // Brows, thick and soft, leaning in on the nose.
      const p = (ax - 0.38) * 0.97 + (v - 0.32) * 0.24, q = (v - 0.32) * 0.97 - (ax - 0.38) * 0.24;
      melt(egg(p, q, n - 0.38, 0.28, 0.105, 0.16), 0.05, 3);
      // Muzzle, folds running down to the mouth.
      melt(limb(x, v, n, 0, 0.2, 0.38, 0, -0.06, 0.48, 0.12, 0.19), 0.1, 0);
      melt(tube(ax, v, n, [0.16, -0.12, 0.48, 0.11, 0.27, -0.34, 0.42, 0.11, 0.24, -0.58, 0.3, 0.08]), 0.09, 0);
      add(egg(x, v + 0.01, n - 0.6, 0.25, 0.165, 0.15), 6);
      carve(egg(ax - 0.11, v + 0.05, n - 0.76, 0.055, 0.06, 0.08), 0.03, 6);
      add(egg(x, v + 0.48, n - 0.42, 0.18, 0.21, 0.18) - 0.008 * sin(x * 50 + 4 * v), 7);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Rath: Scout -------------------------------------------------------------------------------------------------
// A snarling wolf with a scouter over one eye, a crest between the ears, a tooth in each corner of its lip.

model('2e897999', 'Rath', 'Scout', 'body crest inner lens mount clip nose eye tooth gum', { crest: 'body', inner: 'body', mount: 'lens', clip: 'mount', nose: 'body', gum: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.16, 1.02, 0.14, 0.2), 0);
  if (dist() < 0.05) swell(0.05 * (noise(atan2(v - 0.1, x) * 19, hypot(x, v) * 2, n * 2, 9) - 0.5) * smooth(0.5, 0.85, hypot(x, v)));
  if (n > -0.5) {
    // Ears grown out of the back corners, hollow towards the front.
    const eu = ax - 0.6 - 0.1 * (v - 0.7), eh = 0.27 * sqrt(max(0, 1 - max(0, v - 0.55) / 0.5));
    melt(smax(smax((abs(eu) - eh) * 0.85, 0.2 - v, 0.05), max(abs(n - 0.12) - 0.2, v - 1.0), 0.12), 0.08, 0);
    carve(egg(eu + 0.02, v - 0.66, n - 0.4, 0.15, 0.27, 0.22), 0.05, 2);
    // Crest standing up between them.
    const cr = 0.33 + 0.16 * smooth(0.3, 0.7, v) - 0.3 * smooth(0.85, 1.15, v);
    add(smax((ax - 0.19 * smooth(0.2, 0.5, v) * smooth(1.2, 0.8, v)) * 0.9, max(n - cr - 0.12 + 0.6 * ax, 0.24 - v, v - 1.0), 0.05) - 0.012 * sin(v * 40 - ax * 60), 1);
    if (n > 0) {
      // Brow, muzzle, cheeks.
      melt(tube(ax, v, n, [0.12, 0.13, 0.4, 0.09, 0.4, 0.27, 0.34, 0.08, 0.72, 0.36, 0.2, 0.07]), 0.06, 0);
      melt(limb(x, v, n, 0, 0.22, 0.26, 0, -0.1, 0.42, 0.16, 0.19), 0.1, 0);
      melt(egg(ax - 0.2, v + 0.27, n - 0.4, 0.2, 0.13, 0.15), 0.06, 0);
      melt(egg(x, v + 0.52, n - 0.28, 0.2, 0.11, 0.14), 0.08, 0);
      melt(egg(ax - 0.7, v + 0.1, n - 0.14, 0.2, 0.2, 0.18), 0.1, 0);
      // The good eye, deep in its socket.
      carve(egg(x - 0.46, v - 0.08, n - 0.42, 0.24, 0.16, 0.2), 0.05, 0);
      add(ball(x - 0.43, v - 0.07, n - 0.31, 0.165), 7);
      // Lip curled off a tooth at each side.
      carve(egg((ax - 0.5) * 0.94 - (v + 0.3) * 0.34, (v + 0.3) * 0.94 + (ax - 0.5) * 0.34, n - 0.38, 0.23, 0.15, 0.2), 0.05, 9);
      add(egg((ax - 0.5) * 0.9 + (v + 0.3) * 0.3, v + 0.3, n - 0.28, 0.14, 0.1, 0.1), 8);
      carve(tube(ax, v, n, [0, -0.36, 0.56, 0.02, 0.14, -0.44, 0.54, 0.022, 0.34, -0.4, 0.44, 0.025]), 0.03, 9);
      add(egg(x, v - 0.02, n - 0.59, 0.145, 0.12, 0.12), 6);
    }
    // Scouter: a tapering lens on a mount at the wolf's right ear, a clip at the other.
    const t = (x + 0.95) / 0.7;
    add(box(x + 0.6, v - 0.02 - 0.09 * t, n - 0.36, 0.33, 0.17 - 0.05 * t, 0.13, 0.03) * 0.9, 3);
    add(box(x + 0.95, v - 0.06, n - 0.18, 0.09, 0.25, 0.25, 0.04), 4);
    add(box(x - 0.95, v - 0.06, n - 0.14, 0.08, 0.26, 0.17, 0.04), 5);
    if (n > 0) carve(ball(x - 0.96, abs(v - 0.06) - 0.11, n - 0.33, 0.065), 0.02, 5);
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#f1efec', eye: '#17151a' } });

// --- Azi Keycaps: Barkey ----------------------------------------------------------------------------------------------
// A broad skull, nearly as wide as the key, looking out of a hood of bark: a narrow ragged brow with clips on it, slanted
// sockets, a long row of teeth, a collar with two peaks and a rune on the front.

const barkeyRune = (x, v) => Math.min(
  Math.max(Math.abs(Math.abs(x) * 0.8 + Math.abs(v) - 0.2) * 0.78 - 0.03, -Math.hypot(x + 0.1, v - 0.13) + 0.05),
  line(x, v, 0, -0.18, 0.09, -0.02, 0.03), line(x, v, 0.09, -0.02, 0.0, 0.06, 0.03));

model('753dc6ae', 'Azi Keycaps', 'Barkey', 'body brow clip skull lining socket eye rune', { brow: 'body', clip: 'body', skull: 'body', lining: 'skull', eye: 'socket', rune: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.1, 1.12, 0.22, 0.16), 0);
  const bark = noise(x * 10, v * 2.6, n * 10, 5) - 0.5;
  if (dist() < 0.06) swell(0.05 * bark);
  if (n > -0.2) {
    // The hood falls open in a tent shape, lined with the color of the skull.
    const o = smax((ax - 0.8 - 0.2 * (0.6 - v)) * 0.96, max(v - 0.9, -0.34 - v), 0.12);
    if (n > 0) carve(max(o, 0.08 - n), 0.05, 4);
    // Skull: a wide smooth brow, round cheekbones, nose holes, a grin cut in slots.
    add(egg(x, v - 0.42, n - 0.08, 0.78, 0.5, 0.46), 3);
    melt(egg(ax - 0.52, v - 0.12, n - 0.16, 0.28, 0.24, 0.28), 0.12, 3);
    melt(egg(x, v - 0.04, n - 0.16, 0.6, 0.34, 0.36), 0.1, 3);
    if (n > 0.16) {
      melt(limb(ax, v, n, 0.08, 0.44, 0.48, 0.58, 0.64, 0.32, 0.06, 0.05), 0.08, 3);
      carve(egg((ax - 0.33) * 0.94 + (v - 0.38) * 0.34, (v - 0.38) * 0.94 - (ax - 0.33) * 0.34, n - 0.58, 0.27, 0.17, 0.2), 0.03, 5);
      add(ball(ax - 0.32, v - 0.37, n - 0.36, 0.125), 6);
      carve(egg((ax - 0.055) + 0.2 * (v - 0.18), v - 0.18, n - 0.52, 0.04, 0.08, 0.12), 0.02, 5);
      const m = v + 0.06 - 0.3 * x * x;
      if (ax < 0.64) carve(max(rect(every(x, 7, 0.17), m, 0.026, 0.13, 0.025), 0.32 - n - 0.4 * x * x), 0.02, 5);
    }
    if (n > 0) {
      // Brow of the hood, frayed along its lower edge, with two clips over it.
      const hem = 0.82 - 0.26 * x * x + 0.08 * noise(x * 8, 2, 1, 3);
      add(smax(max(hem - v, v - 1.04, ax - 0.78), n - 0.38 + 0.26 * x * x + 0.2 * max(0, v - 0.84) - 0.09 * bark, 0.06) * 0.85, 1);
      add(box(ax - 0.42, v - 0.93, n - 0.35, 0.09, 0.12, 0.1, 0.03), 2);
      // Collar over the chin, standing up in a peak at each cheek.
      const edge = v + 0.3 - 0.36 * smooth(0.4, 0.72, ax) * smooth(0.96, 0.74, ax) + 0.5 * max(0, ax - 0.76) - 0.09 * noise(x * 10, 1, 1, 7);
      add(smax(max(edge, ax - 0.95, -0.95 - v), n - 0.44 + 0.14 * x * x - 0.26 * min(0, v + 0.34) - 0.09 * bark, 0.07) * 0.8, 0);
      sink(barkeyRune((x - 0.02) * 1.1, (v + 0.68) * 1.1), 0.07, 7);
    }
  }
  return dist();
}, { step: 0.65, defaults: { socket: '#2a2426' } });

// --- PrimeCaps: Lettuce Rancher ---------------------------------------------------------------------------------------
// A horned old devil in big round glasses, laughing with every fold of his face: a long nose over a mouth that gapes from
// cheek to cheek and runs to a point at the chin. A curl of smoke in his hand.

const rancherFolds = [0, 1, 2].map((i) => [0.64 + i * 0.1, 0.62 - i * 0.04, 0.24 - i * 0.05, 0.06, 0.72 + i * 0.1, 0.36, 0.28 - i * 0.06, 0.065, 0.6 + i * 0.13, 0.12, 0.3 - i * 0.07, 0.06]);
const rancherMouth = [0, -0.14, 0.2, -0.1, 0.38, 0.0, 0.42, -0.14, 0.3, -0.42, 0.15, -0.66, 0, -0.7];
const rancherFingers = [0, 1, 2, 3].map((i) => [0.3 + i * 0.13, -0.5 - i * 0.03, 0.46 - i * 0.02, 0.06, 0.4 + i * 0.13, -0.72 - i * 0.02, 0.44 - i * 0.03, 0.07, 0.58 + i * 0.09, -0.9, 0.3 - i * 0.02, 0.07]);

model('683721a5', 'PrimeCaps', 'Lettuce Rancher', 'body face jaw brow horn frame lens mouth tongue fang curl cup hand medal', {
  jaw: 'face', brow: 'face', horn: 'brow', mouth: 'jaw', tongue: 'mouth', curl: 'body', cup: 'curl', hand: 'face', medal: 'cup',
}, (X, y, z) => {
  const x = X / 1.07, ax = abs(x), Z = z - 0.6, v = (y * C + Z * S) / 1.07, n = Z * C - y * S;
  begin();
  add(wedge(X, y, z, 0.9, 0.12, 1.06, 0.1, 0.16), 0);
  if (dist() < 0.05) swell(0.03 * noise(x * 11, v * 11, n * 11, 8));
  if (n > -0.35) {
    // Long face, wide at the temples.
    melt(egg(x, v - 0.46, n - 0.0, 0.86, 0.62, 0.36), 0.05, 1);
    melt(egg(x, v + 0.26, n - 0.08, 0.5, 0.56, 0.34), 0.08, 2);
    // Horns.
    add(tube(ax, v, n, [0.36, 0.88, 0.14, 0.15, 0.4, 1.02, 0.26, 0.11, 0.45, 1.12, 0.4, 0.025]), 4);
    if (n > 0) {
      // Temples in long folds.
      if (ax > 0.42 && v > -0.1) for (let i = 0; i < 3; i++) melt(tube(ax, v, n, rancherFolds[i]), 0.03, 1);
      // Brows like feathers.
      add(tube(ax, v, n, [0.1, 0.72, 0.4, 0.06, 0.36, 0.87, 0.36, 0.09, 0.66, 0.76, 0.24, 0.05]), 3);
      if (material() === 3 && dist() < 0.05) swell(0.02 * sin(ax * 48 + v * 30));
      // Smile folds from the nose to the cheeks.
      melt(tube(ax, v, n, [0.1, 0.06, 0.46, 0.08, 0.36, 0.1, 0.44, 0.09, 0.62, 0.2, 0.28, 0.07]), 0.03, 1);
      melt(tube(ax, v, n, [0.12, -0.02, 0.46, 0.06, 0.38, 0.02, 0.42, 0.07, 0.6, 0.1, 0.28, 0.05]), 0.03, 1);
      // Mouth, laughing: corners pulled up to the cheeks, sides running in to the chin.
      const o = poly(ax, v, rancherMouth) - 0.05;
      melt(hypot(max(o, 0), n - 0.4 + 0.3 * x * x) - 0.085, 0.04, 2);
      carve(max(o, 0.14 - n), 0.03, 7);
      add(egg(x, v + 0.5, n - 0.22, 0.17, 0.17, 0.13), 8);
      add(limb(ax, v, n, 0.23, -0.1, 0.4, 0.2, -0.32, 0.44, 0.07, 0.012), 9);
      melt(ball(x, v + 0.78, n - 0.4, 0.1), 0.05, 2);
      // Nose.
      melt(limb(x, v, n, 0, 0.44, 0.38, 0, 0.02, 0.62, 0.07, 0.125), 0.04, 1);
      melt(egg(ax - 0.11, v - 0.05, n - 0.5, 0.08, 0.07, 0.08), 0.03, 1);
      // Glasses, with light striping the lenses.
      const r = hypot(ax - 0.37, v - 0.45);
      add(smax(r - 0.23, abs(n - 0.4) - 0.07, 0.03), 6);
      add(hypot(r - 0.235, n - 0.45) - 0.055, 5);
      add(limb(ax, v, n, 0, 0.47, 0.5, 0.16, 0.46, 0.46, 0.05), 5);
      add(limb(ax, v, n, 0.6, 0.48, 0.42, 0.74, 0.54, 0.22, 0.045), 5);
      if (material() === 6 && abs(every((ax - 0.37) + (v - 0.45) * 0.25, 3, 0.11)) < 0.014) swell(-0.03);
      // Smoke curling at his left side, a cup of it at his right.
      if (x < -0.35) add(min(coil(x + 0.76, v + 0.2, n - 0.3, 0.2, 1.4, 0.06, 0.2), coil(x + 0.74, v + 0.56, n - 0.28, 0.2, 1.4, 0.06, 0.6)), 10);
      if (x > 0.05 && v < 0.2) {
      add(egg(x - 0.7, v + 0.36, n - 0.26, 0.24, 0.24, 0.16), 11);
      add(coil(x - 0.68, v + 0.34, n - 0.42, 0.19, 1.3, 0.055, 0.1), 10);
      add(tube(x, v, n, [0.86, -0.12, 0.3, 0.06, 0.96, -0.3, 0.26, 0.07, 0.94, -0.52, 0.24, 0.06]), 10);
      // Four fingers and a thumb round the cup.
      for (let i = 0; i < 4; i++) add(tube(x, v, n, rancherFingers[i]), 12);
      add(limb(x, v, n, 0.78, -0.86, 0.28, 0.98, -0.66, 0.3, 0.08, 0.06), 12);
      }
      add(egg(x + 0.08, v + 0.92, n - 0.26, 0.17, 0.12, 0.1), 13);
      carve(ball(x + 0.08, v + 0.92, n - 0.4, 0.09), 0.03, 13);
    }
  }
  return dist();
}, { step: 0.66, defaults: { fang: '#f1efec' } });

// --- Zorbcaps: Sparkey ----------------------------------------------------------------------------------------
// A squat toad of a dragon, one smooth dome down to a square foot: two round eyes low on the front, a strap of a
// crest looped over the head, small paws at the corners, wings far too small to fly with.

const sparkeyWing = [[0.3, 0.12, 0.4, 0.58], [0.3, 0.12, 0.64, 0.52], [0.3, 0.12, 0.8, 0.24], [0.3, 0.12, 0.72, -0.1]];

model('3961e72b', 'Zorbcaps', 'Sparkey', 'body crest wing web eye bigeye claw', { crest: 'body', wing: 'crest', web: 'wing', eye: 'body', bigeye: 'eye', claw: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.62, 0.5, 0, 1.2), 0);
  melt(egg(x, y - 0.02, z - 0.4, 0.78, 0.8, 0.76), 0.2, 0);
  // Crest: a flat strap bent over the back, cut off square at the front.
  const r = hypot(y - 0.1, z - 0.4);
  add(smax(smax(abs(x) - 0.095, abs(r - 0.82) - 0.09, 0.03), -0.42 - y, 0.03), 1);
  // Wings folded down over the shoulders.
  if (z > 0.5) {
    let f = 9;
    const wy = y - 0.02;
    for (const [a, b, c, d] of sparkeyWing) f = min(f, line(ax, wy, a, b, c, d, 0.032));
    const sail = max(poly(ax, wy, [0.28, 0.12, 0.4, 0.58, 0.5, 0.46, 0.64, 0.52, 0.66, 0.36, 0.8, 0.24, 0.66, 0.1, 0.72, -0.1]), 0);
    raise(sail - 0.005, 0.035, 3, 0.02);
    raise(f, 0.08, 2, 0.04);
  }
  // Paws at the front corners, three toes each.
  const px = ax - 0.84, py = y + 0.84;
  melt(egg(px, py, z - 0.14, 0.17, 0.17, 0.18), 0.08, 0);
  if (py < 0.14 && z < 0.3 && material() === 0 && dist() < 0.06) {
    swell(0.03 * abs(cos(atan2(px + 0.1, -py + 0.1) * 4.2)) - 0.02);
    paint(max(z - 0.13, 0.08 - hypot(px, py), abs(px) - 0.24, abs(py) - 0.24), 6);
  }
  // Eyes on the front under heavy, wrinkled lids.
  if (y < -0.2) {
    const big = x > 0, ex = ax - 0.36, ey = y + 0.79, ez = z - 0.64, R = big ? 0.205 : 0.185;
    melt(egg(ex, ey - 0.17, ez, R + 0.08, R + 0.05, R + 0.07), 0.1, 0);
    melt(limb(ax, y, z, 0.08, -0.6, 0.78, 0.5, -0.48, 0.92, 0.06, 0.04), 0.1, 0);
    if (dist() < 0.05) swell(0.01 * sin(hypot(ex, ez) * 55) * smooth(0.46, 0.25, hypot(ex, ez)));
    add(ball(ex, ey, ez, R), big ? 5 : 4);
    // Nostrils, and a mouth that turns down.
    melt(egg(x, y + 0.76, z - 0.48, 0.1, 0.1, 0.1), 0.08, 0);
    carve(ball(ax - 0.04, y + 0.86, z - 0.48, 0.025), 0.02, 0);
    carve(tube(ax, y, z, [0, -0.9, 0.34, 0.025, 0.24, -0.93, 0.3, 0.024, 0.48, -0.95, 0.2, 0.014]), 0.04, 0);
  }
  // Warts all the way round the hem.
  if (z < 0.24 && material() === 0 && dist() < 0.06) {
    const s = abs(x) > abs(y) ? y : x, w = s / 0.19, h = w - round(w);
    if (abs(s) < 0.64) swell(0.045 * max(0, 1 - hypot(h * 0.19, z - 0.12) / 0.085));
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Stone Keys: City Rat -----------------------------------------------------------------------------------------
// A rat's head as wide as the key on a low plain base, two bead eyes on top, grinning all round from ear to ear with far
// too many teeth.

model('cd7efe96', 'Stone Keys', 'City Rat', 'body head upper lip tooth eye pupil ear nose', { head: 'body', upper: 'lip', lip: 'head', ear: 'head', nose: 'head', eye: 'tooth', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The base, and a jaw that runs round it on a slant: low in front, up to the ears at the back.
  const t = z - 0.2 * (y + 0.2), q = rect(x, y - 0.02, 0.93, 0.94, 0.46);
  add(cap(x, y, z, 0.95, 0.08, 0, 0.28), 0);
  add(smax(q + 0.03, t - 0.34, 0.08), 0);
  add(smax(abs(q + 0.08) - 0.075, abs(t - 0.34) - 0.075, 0.08), 3);
  // Teeth packed side by side along the whole gap, leaning in towards the upper lip.
  const along = abs(x) > abs(y) ? y : x, k = along / 0.16, h = abs(k - round(k));
  add(smax(0.7 * (q + 0.13) + 0.71 * (t - 0.47) + 0.045 * smooth(0.38, 0.5, h), max(q + 0.04, 0.2 - t, t - 0.68, y - 0.66), 0.04), 4);
  add(smax(abs(q + 0.27) - 0.085, abs(t - 0.64) - 0.07, 0.09), 2);
  // Head: high behind, running down into a broad snout that overhangs the lip.
  const g = rect(x, y - 0.05, 0.74, 0.75, 0.38), top = 1.2 - 0.45 * x * x - 0.36 * max(0, 0.1 - y) ** 1.4 - 0.4 * max(0, y - 0.3);
  add(smax(smax(g, z - top, 0.34) * 0.85, 0.62 - t, 0.05), 1);
  melt(limb(x, y, z, 0, 0.1, 0.96, 0, -0.54, 0.8, 0.3, 0.19), 0.2, 1);
  // Nose, nostrils.
  add(egg(x, y + 0.72, z - 0.82, 0.14, 0.1, 0.09), 8);
  melt(egg(ax - 0.11, y + 0.68, z - 0.77, 0.08, 0.08, 0.07), 0.04, 8);
  // Bead eyes set wide on the brow, one of them bigger.
  const L = x < 0, R = L ? 0.185 : 0.165, ex = ax - 0.45, ey = y + 0.22, ez = z - 1.04;
  melt(egg(ex, ey - 0.02, ez + 0.12, R + 0.06, R + 0.06, 0.12), 0.08, 1);
  add(ball(ex, ey, ez, R), 5);
  if (material() === 5) paint(ball(ex - (L ? 0.02 : -0.02), ey + R * 0.8, ez - R * 0.42, R * 0.46), 6);
  // Little cupped ears on the back corners.
  const eu = ax - 0.58, ew = (y - 0.5) * 0.6 + (z - 1.06) * 0.8, en = (z - 1.06) * 0.6 - (y - 0.5) * 0.8;
  melt(smax(disc(eu, ew, 0.15, 0.17), abs(en) - 0.09, 0.08), 0.05, 7);
  carve(egg(eu, ew + 0.01, en - 0.1, 0.09, 0.11, 0.1), 0.04, 7);
  if (material() === 1 && dist() < 0.05) swell(0.02 * noise(x * 4, y * 4, z * 4, 4));
  return dist();
}, { step: 0.6, defaults: { tooth: '#ece4d0' } });

// --- Bad and Booj Keys: Panickey --------------------------------------------------------------------------------
// Screaming into both hands. One eye looks out between the fingers.

const panickeyTeeth = (x, v, at, w) => { const p = every(x, 6, w); return rect(p, v - at - 0.02 * Math.sin(x * 23), w * 0.45, 0.085 - 0.02 * abs(x), 0.045); };

model('17ccaf26', 'Bad and Booj Keys', 'Panickey', 'body face hand nail eye iris pupil nose gum tooth mouth jaw', {
  face: 'body', hand: 'body', nail: 'hand', nose: 'face', jaw: 'face', gum: 'body', iris: 'pupil',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.68, 0.14, 1.34, 0.36, 0.16), 0);
  if (n > 0) {
    paint(rect(x, v - 0.02, 0.62, 0.82, 0.2), 1);
    paint(rect(x, v + 0.36, 0.66, 0.4, 0.2), 11);
    // Bridge and end of the nose.
    melt(limb(x, v, n, 0, 0.56, 0.28, 0, 0.24, 0.4, 0.07, 0.12), 0.1, 7);
    melt(egg(ax - 0.14, v - 0.17, n - 0.4, 0.11, 0.09, 0.1), 0.05, 7);
    carve(egg(ax - 0.12, v - 0.12, n - 0.5, 0.04, 0.035, 0.06), 0.02, 7);
    // The eye behind the right hand.
    add(ball(x - 0.32, v - 0.52, n - 0.3, 0.16), 4);
    const e = hypot(x - 0.32, v - 0.53);
    if (material() === 4) { paint(e - 0.095, 5); paint(e - 0.058, 6); }
    // Four fingers a side, laid across the eyes.
    for (let i = 0; i < 4; i++) {
      const a = 0.8 - i * 0.165, open = x > 0 && i > 0 ? (i === 1 ? 0.05 : -0.05) : 0;
      const t = 0.2 + 0.03 * i, b = a - 0.05 + open;
      melt(limb(ax, v, n, 0.74, a + open, 0.2, t, b, 0.4, 0.085, 0.075), 0.015, 2);
      if (material() === 2) paint(egg(ax - t - 0.03, v - b, n - 0.47, 0.13, 0.075, 0.12), 3);
    }
    // Mouth torn wide open, corners down.
    const m = v + 0.38 - 0.18 * x * x, w = 0.54 + 0.1 * smooth(0.2, -0.25, m);
    const d = rect(x, m, w, 0.3, 0.12);
    melt(hypot(d - 0.02, n - 0.36) - 0.06, 0.06, 11);
    carve(max(d, 0.2 - n), 0.03, 10);
    add(smax(max(d + 0.01, 0.16 - abs(m - 0.01)), abs(n - 0.27) - 0.12, 0.05), 8);
    add(smax(min(panickeyTeeth(x, m, 0.12, 0.17), panickeyTeeth(x, m, -0.14, 0.15)), abs(n - 0.34) - 0.08, 0.05), 9);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1efec', pupil: '#17151a', tooth: '#f1efec', mouth: '#1a1418' } });

// --- Bogwitch Brie: Oculinctus --------------------------------------------------------------------------------
// A pair of pouting lips with an eyeball where the tongue should be.

model('d57ec838', 'Bogwitch Brie', 'Oculinctus', 'body lip lower eye iris pupil glint', { lip: 'body', lower: 'lip', eye: 'body', iris: 'eye', pupil: 'iris', glint: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.76, 0.12, 1.12, 0.2, 0.2), 0);
  if (n > -0.3) {
    // Skin pushed up round the mouth, and a crease running off one corner.
    const u = x + 0.04, w = v - 0.02;
    melt(egg(u, w, n - 0.02, 0.86, 0.94, 0.36), 0.16, 0);
    carve(limb(x, v, n, 0.7, -0.1, 0.36, 0.98, 0.02, 0.1, 0.05, 0.03), 0.08, 0);
    // Upper lip with its two peaks, fat lower lip, pinched where they meet.
    const au = abs(u + 0.02), peak = 0.68 + 0.17 * smooth(0, 0.15, au) - 0.1 * smooth(0.15, 0.32, au);
    const rim = min(max(disc(u, w - 0.1, 0.66, 0.72), w - peak), disc(u, w + 0.24, 0.7, 0.64)), a = atan2(w, u);
    const p = u * 0.98 + w * 0.2, q = w * 0.98 - u * 0.2, hole = smax(disc(p, q + 0.13, 0.54, 0.52), disc(p, q - 0.22, 0.54, 0.52), 0.05);
    const across = (rim + hole) * 0.5, width = max(0.06, (hole - rim) * 0.5);
    if (n > 0) {
      const t = clamp(across / width, -1, 1);
      const roll = max(max(rim, -hole), n - 0.34 - 0.24 * sqrt(max(0, 1 - t * t)));
      melt(roll * 0.7, 0.03, w > -0.04 + 0.1 * u ? 1 : 2);
      if ((material() === 1 || material() === 2) && dist() < 0.05) swell(0.014 * sin(a * 30 + 9 * noise(u * 5, w * 5, 1, 5)) * (1 - t * t) * smooth(0, 0.09, -rim));
      carve(max(hole, 0.3 - n), 0.04, 3);
      // The eye: ball, two steps of iris, and a bead of light standing on it.
      add(egg(p, q - 0.05, n - 0.2, 0.5, 0.46, 0.34), 3);
      const e = u - 0.05, f = w - 0.09, r = hypot(e, f);
      add(smax(r - 0.215, abs(n - 0.5) - 0.09, 0.03), 4);
      if (material() === 4) paint(r - 0.12, 5);
      carve(max(r - 0.12, 0.555 - n), 0.02, 5);
      add(ball(e - 0.11, f - 0.13, n - 0.62, 0.105), 6);
    }
  }
  return dist();
}, { step: 0.6 });

// --- DCcaps: Astroboy -----------------------------------------------------------------------------------------
// A small astronaut, two thirds of him helmet: a wide smooth window in a round ring, two tall eyes, and under it a stub of
// a suit with a row of slits and a badge on the hip.

model('f21ce2ee', 'DCcaps', 'Astroboy', 'body helmet knob face eye arm slit badge button patch', {
  knob: 'helmet', arm: 'body', slit: 'body', button: 'badge', patch: 'badge',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.24, 1.08, 0.24, 0.24), 0);
  if (n > -0.3) {
    // Belly, and two stub legs with a gap between them.
    melt(egg(x, v + 0.5, n - 0.1, 0.8, 0.4, 0.24), 0.14, 0);
    melt(egg(ax - 0.5, v + 0.88, n - 0.1, 0.36, 0.2, 0.24), 0.12, 0);
    carve(limb(x, v, n, 0, -1.12, 0.5, 0, -1.0, 0.1, 0.2, 0.1), 0.12, 0);
    add(limb(ax, v, n, 0.9, -0.18, 0.12, 0.94, -0.56, 0.15, 0.115, 0.14), 5);
    // Helmet: a thick ring round the face, a round knob on either side.
    const q = rect(x, v - 0.36, 0.73, 0.55, 0.48);
    add(egg(ax - 0.88, v - 0.28, n - 0.2, 0.13, 0.17, 0.18), 2);
    add(smax(q, max(n - 0.44 + 0.22 * (x * x + (v - 0.36) ** 2), -0.04 - n), 0.1), q > -0.08 ? 1 : 3);
    add(hypot(q + 0.01, (n - 0.33) * 0.8) - 0.12, 1);
    if (n > 0) {
      add(egg(ax - 0.27, v - 0.35, n - 0.42, 0.175, 0.255, 0.08), 4);
      for (let i = -2; i <= 2; i++) sink(disc(x - i * 0.16, v + 0.52 - 0.015 * i * i, 0.045, 0.085), 0.07, 6);
      add(box(x - 0.42, v + 0.78, n - 0.32, 0.18, 0.115, 0.08, 0.02), 7);
      if (material() === 7) paint(x - 0.35, 9);
      add(ball(x - 0.48, v + 0.79, n - 0.38, 0.085), 8);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- CozCaps: Paw Gaming Kit ------------------------------------------------------------------------------------------
// A plain low key with a paw print pressed into the top.

model('8a3ac577', 'CozCaps', 'Paw Gaming Kit', 'body top paw', { top: 'body', paw: 'top' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.68, 0.07, 0.05, 0.98), 0);
  paint(0.72 - z, 1);
  if (z > 0.7) {
    const w = y + 0.02;
    const pad = smin(disc(x, w + 0.1, 0.19, 0.13), disc(ax - 0.11, w + 0.17, 0.1, 0.1), 0.06);
    const toes = min(disc((ax - 0.1) * 0.98 - (w - 0.19) * 0.1, w - 0.19, 0.075, 0.115), disc((ax - 0.27) * 0.92 + (w - 0.06) * 0.3, (w - 0.06) * 0.92 - (ax - 0.27) * 0.3, 0.065, 0.1));
    sink(min(pad, toes), 0.09, 2, 0.04);
  }
  return dist();
}, { step: 0.8 });
