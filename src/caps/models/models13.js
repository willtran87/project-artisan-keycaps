// The second half of the 40 begun in models12.js.

import './models11.js';
import { cord, rope } from './models6.js';
import {
  begin, add, melt, carve, paint, swell, dist, material, smax, smin, smooth, clamp,
  ball, egg, box, limb, disc, rect, line, poly, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, visage, bones, pointEar, roundEar } from '../parts.js';
import { noise } from '../../render/noise.js';
import { MORE, C, S, wedge } from './models2.js';
import { model } from './models12.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, sign, PI } = Math;

// --- Kaphaus: Blanks -----------------------------------------------------------------------
// A plain key with crisp corners, steep sides and a shallow scoop from side to side.

model('5a22b2ff', 'Kaphaus', 'Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.06, 0.06, 1.12), 0);
  paint(max(rect(x, y - 0.03, 0.68, 0.68, 0.12), 0.98 - z), 1);
  return dist();
});

// --- YoungsterHarris: Nightmare ----------------------------------------------------------------
// Nobody you want to meet: a scowl behind a knitted balaclava, pulled tight over a soft square key.

model('24c0717a', 'YoungsterHarris', 'Nightmare', 'body skin eye lip', { lip: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.24, 0.24, 0.16), 0);
  if (n > -0.1) {
    melt(egg(x, v - 0.02, n - 0.1, 0.88, 0.96, 0.22), 0.2, 0);
    // The nose makes a broad tent of the wool.
    melt(limb(x, v, n, 0, 0.36, 0.24, 0, 0.06, 0.34, 0.07, 0.15), 0.2, 0);
  }
  // Fine ribs.
  if (n > 0.1 && dist() < 0.04) swell(0.003 * sin(x * 50));
  if (n > 0) {
    // Eye slot, low over the nose, with a scowl in it.
    const slot = smax(rect(x, v - 0.43 - 0.12 * ax, 0.56, 0.18, 0.12), 0.29 - v + 0.55 * max(0, 0.26 - ax), 0.05);
    carve(max(slot, 0.14 - n), 0.03, 1);
    add(tube(ax, v, n, [0.02, 0.46, 0.2, 0.07, 0.26, 0.57, 0.2, 0.08, 0.52, 0.57, 0.12, 0.06]), 1);
    add(egg(ax - 0.29, v - 0.4, n - 0.16, 0.14, 0.075, 0.1), 2);
    // Mouth hole, lips pressed shut.
    carve(max(rect(x, v + 0.3, 0.29, 0.16, 0.08), 0.18 - n), 0.03, 1);
    add(egg(x, v + 0.24, n - 0.24, 0.25, 0.075, 0.12), 3);
    add(egg(x, v + 0.37, n - 0.24, 0.23, 0.08, 0.12), 3);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#e8e4e0' } });

// --- Zorbcaps: Flora ---------------------------------------------------------------------------------
// A bud with a face low on its front leaf, wrapped to the corners in more of them.

/** A pointed leaf seen flat: w wide at its foot, growing from v0 to a tip at (tu, tv). */
const leaf = (u, v, tu, v0, tv, w) => { const k = clamp((v - v0) / (tv - v0)); return smax((abs(u - tu * k * k) - w * (1 - k ** 3.2)) * 0.75, max(v - tv, v0 - v), 0.04); };

model('b4931397', 'Zorbcaps', 'Flora', 'body petal eye rim hand mouth', { petal: 'body', rim: 'body', hand: 'body', mouth: 'petal' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.2, 1.3, 0.1, 0.14), 0);
  // Outer leaves stand like a collar along both sides.
  add(smax(smax(egg(ax - 0.78, y - 0.0, z - 0.5, 0.2, 0.94, 0.76), n - 0.2, 0.06), -z, 0.04), 0);
  if (n > -0.5) {
    // Two leaves behind, then one in front that runs down into the face.
    add(smax(leaf(ax - 0.4, v, 0.14, -0.9, 1.06, 0.5), abs(n + 0.05 + 0.2 * (ax - 0.3) ** 2) - 0.28, 0.05), 1);
    add(smax(leaf(x, v, 0.08, -0.9, 1.04, 0.66), abs(n - 0.1 + 0.2 * x * x + 0.1 * v) - 0.28, 0.07), 0);
    melt(egg(x, v + 0.4, n - 0.08, 0.84, 0.52, 0.38), 0.1, 0);
    carve(tube(x, v, n, [0, -0.1, 0.46, 0.012, 0.02, 0.3, 0.37, 0.016, 0.07, 0.9, 0.3, 0.014]), 0.04, 0);
    paint(max(0.62 - v + 0.3 * noise(x * 6, v * 6, 1, 3), -0.3 - n), 1);
    // Round eyes in raised lids, and a small round mouth.
    melt(hypot(hypot(ax - 0.39, v + 0.36) - 0.19, n - 0.4) - 0.05, 0.05, 3);
    add(egg(ax - 0.39, v + 0.36, n - 0.36, 0.18, 0.185, 0.14), 2);
    melt(ball(x, v + 0.44, n - 0.45, 0.075), 0.05, 3);
    carve(ball(x, v + 0.44, n - 0.52, 0.045), 0.02, 5);
    // Hands and feet like fat leaves.
    add(egg((ax - 0.85) * 0.95 + (v + 0.52) * 0.3, (v + 0.52) * 0.95 - (ax - 0.85) * 0.3, n - 0.2, 0.13, 0.19, 0.14), 4);
    add(egg(ax - 0.34, v + 0.95, n - 0.26, 0.13, 0.12, 0.13), 4);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4b41c' } });

// --- Anomaly Caps: Skippy --------------------------------------------------------------------------------
// A furry rodent the shape of a dice: round eyes as big as its nose is small, two little puffs over the front teeth, and
// cheeks so full that they are the widest part of the key. Long flat ears hang from the top corners down the sides, and
// two small paws are held together under the chin.

model('3e8db8b0', 'Anomaly Caps', 'Skippy', 'body cheek eye pupil nose tooth paw ear', { cheek: 'body', pupil: 'eye', nose: 'body', tooth: 'body', paw: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const key = smax(cap(x, y, z, 0.92, 0.2, 0, 1.16), n - 0.12, 0.24);
  if (key > 1) return key - 0.7;
  add(key, 0);
  // Ears: flat straps, bent over the corner.
  if (y < 0.8) add(tube(ax, (y - 0.3) * 0.42, z, [0.48, 0.03, 1.15, 0.09, 0.82, 0.0, 1.12, 0.115, 0.96, -0.03, 0.78, 0.12, 0.99, -0.05, 0.24, 0.1]), abs(y - 0.24) < 0.15 ? 7 : 0);
  if (n > -0.7) {
    // The face stands out from the block, all one pillow, and the cheeks fill the lower half of it.
    melt(box(x, v - 0.13, n - 0.1, 0.87, 0.78, 0.34, 0.27), 0.05, 0);
    const c = smin(egg(ax - 0.5, v + 0.27, n - 0.16, 0.47, 0.35, 0.44), egg(x, v + 0.36, n - 0.18, 0.5, 0.26, 0.4), 0.12);
    melt(c, 0.12, 0);
    paint(max(c - 0.02, 0.2 - ax, v + 0.02), 1);
  }
  // Short, even fur.
  if (dist() < 0.05) swell(0.016 * noise(x * 24, v * 13, n * 20, 4) - 0.008);
  if (n > 0) {
    melt(egg(ax - 0.13, v + 0.13, n - 0.52, 0.18, 0.14, 0.16), 0.03, 0);
    carve(egg(ax - 0.41, v - 0.25, n - 0.56, 0.29, 0.29, 0.2), 0.05, 0);
    add(egg(ax - 0.41, v - 0.25, n - 0.37, 0.265, 0.27, 0.2), 2);
    paint(max(hypot(ax - 0.4, v - 0.24) - 0.15, 0.4 - n), 3);
    add(egg(x, v, n - 0.64, 0.1, 0.06, 0.06), 4);
    // Two front teeth, and paws with their fingers side by side.
    add(box(ax - 0.05, v + 0.32, n - 0.58, 0.046, 0.11, 0.06, 0.02), 5);
    for (const u of [0.09, 0.18, 0.27]) add(limb(ax, v, n, u, -0.62, 0.4, u, -0.82, 0.36, 0.06, 0.05), 6);
    melt(limb(ax, v, n, 0.2, -0.64, 0.28, 0.7, -0.74, 0.0, 0.13, 0.16), 0.03, 0);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#f1efec', pupil: '#17151a' } });

// --- BrewCaps: Gobblers --------------------------------------------------------------------------------------
// A round toad that has bitten off a good deal more than it can chew: the mouthful is most of the key.

const EYE = [-0.17, -0.06, 0.1, 0.2, 0.17, -0.13];
const WARTS = [[0.02, -0.88, 0.14, 0.13], [0.36, -0.86, 0.17, 0.15], [0.72, -0.72, 0.24, 0.17], [0.88, -0.34, 0.24, 0.16], [0.88, 0.06, 0.2, 0.15], [0.86, 0.46, 0.24, 0.17], [0.8, 0.2, 0.6, 0.15], [0.78, 0.6, 0.62, 0.12], [0.42, 0.84, 0.44, 0.17]];

model('d69ba381', 'BrewCaps', 'Gobblers', 'body eye ball wing spot wart', { wing: 'ball', spot: 'ball', wart: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.42, 1.14, 0.1, 0.3), 0);
  add(cap(x, y, z, 0.8, 0.5, 0, 0.46), 0);
  if (n > -0.4) {
    // Skull: two pointed eyes in raised sockets, and nostrils.
    melt(egg(x, v - 0.6, n - 0.1, 0.8, 0.42, 0.36), 0.1, 0);
    const p = ax - 0.5, q = v - 0.66;
    const t = poly(p, q, EYE); melt(slab(t - 0.07, n, 0.2, 0.5, 0.1), 0.04, 0);
    add(slab(t, n, 0.3, 0.52, 0.05), 1);
    carve(ball(ax - 0.1, v - 0.58, n - 0.48, 0.04), 0.02, 0);
    // Lips stretched right round the mouthful, thickest on top.
    add(hypot(hypot(x, v + 0.22) - 0.78, n - 0.14) - 0.09 - 0.05 * smooth(-0.1, 0.5, v), 0);
    const g = egg(x, v + 0.22, n - 0.18, 0.78, 0.77, 0.56);
    add(g, 2);
    if (g < 0.05) {
      // A fly, most of it: wings and two red eyes.
      const s = (x + 0.02) * 0.9 - (v + 0.22) * 0.42, w = (v + 0.22) * 0.9 + (x + 0.02) * 0.42;
      const d = disc(s + 0.18, abs(w) - 0.24, 0.42, 0.21);
      paint(max(d, abs(sin((abs(w) - 0.2) * 24 + 4 * s + 2 * noise(s * 6, w * 6, 1, 5))) - 0.8), 3);
      paint(max(hypot(s - 0.4, abs(w) - 0.18) - 0.13, 0.1 - n), 4);
    }
  }
  // Fat warts round the foot and up the flanks.
  if (dist() < 0.3) for (const [a, b, c, r] of WARTS) add(ball(ax - a, y - b, (z - c) * 1.1, r), 5);
  return dist();
}, { step: 0.75, defaults: { eye: '#f0efec' } });

// --- Crystal Pieces: Tigo ----------------------------------------------------------------------------------------
// A tiger cub from the future, visor down, showing you its big round belly.

model('9ea1f7eb', 'Crystal Pieces', 'Tigo', 'body visor ear crest muzzle nose paw foot belly gem stripe', { ear: 'crest', nose: 'crest', paw: 'muzzle', foot: 'paw', belly: 'muzzle', gem: 'belly', stripe: 'crest' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.36, 1.12, 0.22, 0.34), 0);
  melt(egg(x, v, n - 0.0, 0.94, 0.98, 0.42), 0.14, 0);
  // Stripes wrap round the sides.
  if (ax > 0.62 && dist() < 0.05 && n < 0.16 && abs(every(y - 0.16, 3, 0.42) + 0.12 * (z - 0.6)) < 0.09 && z > 0.24) { paint(-1, 10); swell(0.018); }
  if (n > -0.6) {
    roundEar(ax, y, z, 0.74, 0.54, 1.1, 0.24, 2, 0);
    // A flat three-lobed tuft on the crown.
    add(slab(min(disc(x, v - 0.86, 0.12, 0.13), disc(ax - 0.18, v - 0.92, 0.13, 0.09)), n, 0.0, 0.3, 0.05), 3);
    // Visor: one long lens in a frame.
    add(smax(rect(x, v - 0.5 - 0.05 * x * x, 0.63, 0.26, 0.09), abs(n - 0.36 + 0.26 * x * x) - 0.17, 0.05), 1);
    // Muzzle.
    add(egg(ax - 0.12, v - 0.14, n - 0.5, 0.2, 0.15, 0.15), 4);
    add(egg(x, v - 0.24, n - 0.61, 0.11, 0.065, 0.08), 5);
    // Arms: a round cheek of fluff, then three toes, then the pad.
    add(egg(ax - 0.7, v - 0.06, n - 0.3, 0.19, 0.18, 0.18), 6);
    for (const [a, b] of [[0.54, -0.3], [0.7, -0.22], [0.85, -0.3]]) add(ball(ax - a, v - b, n - 0.34, 0.115), 6);
    melt(egg(ax - 0.74, v + 0.5, n - 0.18, 0.21, 0.28, 0.22), 0.04, 0);
    add(egg(ax - 0.75, v + 0.6, n - 0.32, 0.14, 0.19, 0.11), 7);
    // Belly, with something set into it.
    add(egg(x, v + 0.5, n - 0.26, 0.44, 0.4, 0.28), 8);
    add(egg(x, v + 0.5, n - 0.42, 0.22, 0.22, 0.16), 9);
    add(slab(rect(x, v + 0.98, 0.15, 0.05, 0.03), n, 0.1, 0.36, 0.03), 3);
  }
  return dist();
}, { step: 0.7, defaults: { crest: '#e8641c', muzzle: '#f0ebe0' } });

// --- Dreadkeys: Dread v2 ---------------------------------------------------------------------------------------------
// The same bad night, but now there is a nose between the eyes.

model('ee8ed58e', 'Dreadkeys', 'Dread v2', 'body eye drip socket', { eye: 'drip', socket: 'eye' }, (x, y, z) => {
  const ax = abs(x), sx = x < 0 ? -1 : 1, Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.18, 1.2, 0.28, 0.14), 0);
  if (n > 0) {
    // A long soft nose, with the cheeks scooped out beside it and the chin sloping away.
    carve(egg(ax - 0.5, v + 0.14, n - 0.62, 0.44, 0.58, 0.38), 0.18, 0);
    melt(limb(x, v, n, 0, 0.42, 0.2, 0, -0.06, 0.33, 0.1, 0.17), 0.22, 0);
    const p = ax - 0.48, q = v - 0.44;
    melt(hypot(disc(p, q, 0.31, 0.36), n - 0.2) - 0.05, 0.1, 0);
    carve(egg(p, q, n - 0.36, 0.33, 0.385, 0.32), 0.04, 3);
    add(coil(p, q * 0.86, n - 0.12, 0.27, 2.2, 0.05, x > 0 ? 0.2 : 0.6), 1);
    // One long run and a short one from under each eye, both falling to the same side.
    add(max(hypot(disc(p, q, 0.28, 0.33), n - 0.21) - 0.07, q + 0.2), 2);
    const u = p * sx;
    add(tube(u, q, n, [-0.13, -0.24, 0.22, 0.05, -0.14, -0.4, 0.26, 0.04, -0.14, -0.5, 0.28, 0.06]), 2);
    add(tube(u, q, n, [0.05, -0.28, 0.22, 0.06, 0.06, -0.56, 0.26, 0.04, 0.06, -0.74, 0.3, 0.07]), 2);
  }
  return dist();
}, { step: 0.75, defaults: { drip: '#f2efe8' } });

// --- Dwarf Factory: Grumpy Pet Shop --------------------------------------------------------------------------------------
// Not for sale, not impressed: two enormous half-shut eyes on a pair of cheeks that reach the desk.

model('626f4e7c', 'Dwarf Factory', 'Grumpy Pet Shop', 'body lid eye pupil cheek muzzle nose ear collar', { lid: 'body', cheek: 'eye', muzzle: 'cheek', ear: 'lid', collar: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A plump round-backed body, with no neck to speak of.
  add(cap(x, y, z, 0.86, 0.42, 0, 0.8), 0);
  melt(egg(x, y - 0.24, z - 0.62, 0.9, 0.74, 0.66), 0.12, 0);
  add(limb(ax, y, z, 0.54, 0.3, 1.12, 0.68, 0.32, 1.42, 0.19, 0.09), 7);
  paint(ball(ax - 0.66, y - 0.12, z - 1.36, 0.17), 0);
  if (n > -0.6) {
    // Cheeks first, then the eyes sitting on them, lids most of the way down.
    add(max(hypot(hypot(x, y - 0.1) - 0.9, z - 0.5) - 0.1, -0.1 - y), 8);
    paint(max(z - 0.5, y + 0.2), 4);
    add(smax(box(ax - 0.48, y + 0.46, z - 0.36, 0.5, 0.52, 0.44, 0.38), -z, 0.06), 4);
    const e = egg(ax - 0.31, v - 0.16, n - 0.36, 0.36, 0.52, 0.42);
    add(e, 2);
    add(max(e - 0.03, 0.06 - v - 0.06 * (ax - 0.3)), 1);
    paint(max(disc(ax - 0.23, v - 0.0, 0.09, 0.1), 0.4 - n), 3);
    // Muzzle and nose.
    add(egg(ax - 0.12, v + 0.54, n - 0.58, 0.18, 0.18, 0.16), 5);
    add(egg(x, v + 0.37, n - 0.74, 0.12, 0.09, 0.09), 6);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f1efec', cheek: '#f1efec', muzzle: '#f1efec', pupil: '#17151a', nose: '#e89088' } });

// --- Craftkey: Ysa ----------------------------------------------------------------------------------------------------------
// A hunter looking out from under the tiger she won, wrapped to the chin in its pelt and her own braids.

model('89f85d38', 'Craftkey', 'Ysa', 'body stripe face brow lip hair ear nose fang braid gem', { stripe: 'hair', brow: 'hair', ear: 'stripe', nose: 'stripe', braid: 'body', gem: 'fang' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.46, 1.12, 0.0, 0.3), 9);
  add(cap(x, y, z, 0.8, 0.5, 0, 0.36), 9);
  if (n > -0.6) {
    // The pelt comes down both sides in two thick ropes that cross under her chin.
    const twist = 0.022 * abs(sin((ax * 0.8 + v) * 13 + n * 5));
    add(tube(ax, v, n, [0.84, 0.5, -0.1, 0.18, 0.86, 0.06, 0.02, 0.2, 0.8, -0.44, 0.1, 0.2, 0.5, -0.8, 0.16, 0.17, 0.0, -0.92, 0.16, 0.13]) - twist, 9);
    if (material() === 9 && dist() < 0.02 && sin((ax * 0.8 + v) * 13 + n * 5) > 0.62) paint(-1, 1);
    // Hair, then the face inside it.
    add(tube(ax, v, n, [0.1, 0.36, 0.26, 0.2, 0.46, 0.14, 0.24, 0.18, 0.55, -0.3, 0.22, 0.15, 0.36, -0.66, 0.2, 0.13, 0.1, -0.76, 0.22, 0.12]) - 0.014 * sin((ax + 0.3 * v) * 46), 5);
    visage(x, v, n, 0.9, -0.17, 0.36, 2, 3, 4);
    paint(max(line(ax, v, 0.12, 0.1, 0.36, 0.12, 0.03), 0.36 - n), 3);
    // The tiger: brow, nose and top lip, biting down on her fringe.
    add(smax(egg(x, v - 0.56, n - 0.06, 0.86, 0.52, 0.46), 0.3 - 0.3 * x * x - v, 0.08), 0);
    melt(egg(x, v - 0.54, n - 0.44, 0.34, 0.2, 0.2), 0.08, 0);
    add(egg(x, v - 0.6, n - 0.62, 0.12, 0.07, 0.07), 7);
    add(limb(ax, v, n, 0.27, 0.4, 0.52, 0.28, 0.2, 0.56, 0.06, 0.012), 8);
    add(limb(ax, v, n, 0.46, 0.36, 0.46, 0.48, 0.22, 0.48, 0.045, 0.012), 8);
    carve(egg((ax - 0.36) * 0.9 + (v - 0.68) * 0.4, (v - 0.68) * 0.9 - (ax - 0.36) * 0.4, n - 0.48, 0.14, 0.055, 0.1), 0.03, 1);
    for (const [a, b, c, d] of [[0.1, 0.76, 0.16, 0.96], [0.34, 0.84, 0.5, 0.96], [0.56, 0.62, 0.74, 0.7]]) paint(max(line(ax, v, a, b, c, d, 0.035), -0.1 - n), 1);
    pointEar(ax, y, z, 0.66, 0.5, 1.12, 0.24, 0.36, 0.24, 6, 6);
    add(ball(ax - 0.84, v - 0.12, n - 0.18, 0.13), 10);
  }
  return dist();
}, { step: 0.65, defaults: { face: '#e8b8a0', lip: '#c84c50', fang: '#f0ece0', hair: '#1c181c', brow: '#1c181c' } });

// --- Fraktal Kaps: Cherry Esc+Fn -----------------------------------------------------------------------------------------------
// Low corner keys, sold in pairs, with a narrow top set well back. This is one of the two.

model('8050f639', 'Fraktal Kaps', 'Cherry Esc+Fn', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  const h = 0.94 - 0.08 * y, t = clamp(z / 0.94), side = rect(x, y - 0.09 * t, 1 - 0.32 * t, 1 - 0.24 * t, 0.13) * 0.93, s = min(1, abs(x) / 0.68);
  add(smax(smax(side, z - h + 0.06 * (1 - s * s), 0.08), -z, 0.04), 0);
  paint(max(rect(x, y - 0.09, 0.66, 0.74, 0.12), h - 0.13 - z), 1);
  return dist();
});

// --- Jelly Key: Retro TV series: Arcade Cabinets -----------------------------------------------------------------------------------
// A whole arcade machine: a bright frame curling into a hood over a big curved screen, a control deck, a low chassis.

model('4a9aac3', 'Jelly Key', 'Retro TV series – Arcade Cabinets (2020/04/25)', 'body hood screen side vent stick button second label', { hood: 'body', side: 'body', vent: 'button', stick: 'body', second: 'stick', label: 'hood' }, (x, y, z) => {
  // The screen stands steeper than the usual face: w runs up it and m out of it.
  const ax = abs(x), Y = y + 0.66, Z = z - 0.6, w = Y * 0.66 + Z * 0.751, m = Z * 0.66 - Y * 0.751;
  begin();
  // Chassis: a 20 and a coin door along the front, plates down the sides.
  add(cap(x, y, z, 0.92, 0.22, 0, 0.54), 0);
  if (z < 0.42) {
    if (y < -0.8) paint(min(line(x, z, -0.64, 0.35, -0.4, 0.35, 0.03), line(x, z, -0.4, 0.35, -0.4, 0.24, 0.03), line(x, z, -0.4, 0.24, -0.64, 0.24, 0.03), line(x, z, -0.64, 0.24, -0.64, 0.13, 0.03), line(x, z, -0.64, 0.13, -0.4, 0.13, 0.03), abs(rect(x + 0.12, z - 0.24, 0.13, 0.11, 0.02)) - 0.028), 8);
    if (y < -0.8) { paint(rect(x - 0.62, z - 0.24, 0.12, 0.09, 0.02), 6); if (abs(x - 0.32) < 0.02) swell(-0.02); }
    if (ax > 0.86) { paint(rect(y + 0.3, z - 0.24, 0.24, 0.13, 0.05), 4); if (abs(y - 0.12) < 0.02) swell(-0.02); }
  }
  // The shell behind the frame, with a round speaker on both sides.
  add(smax(cap(x, y, z, 0.84, 0.3, 0, 1.68), max(0.4 - z, m + 0.1), 0.12), z > 1.16 || m > -0.36 ? 1 : 3);
  add(max(hypot(y - 0.2, z - 0.8) - 0.33, abs(ax - 0.88) - 0.1), 4);
  carve(max(abs(hypot(y - 0.2, z - 0.8) - 0.2) - 0.02, 0.92 - ax), 0.02, 4);
  if (m > -0.7) {
    const hole = rect(x, w - 0.64, 0.7, 0.56, 0.16);
    add(smax(max(rect(x, w - 0.64, 0.87, 0.74, 0.22), -hole), abs(m + 0.1) - 0.24, 0.08), 1);
    add(smax(egg(x, w - 0.62, m + 0.1, 0.96, 0.84, 0.22), hole - 0.02, 0.02), 2);
    add(smax(rect(x, w - 1.3, 0.87, 0.14, 0.13), abs(m + 0.04) - 0.32, 0.14), 1);
    add(smax(rect(ax - 0.8, w - 0.98, 0.07, 0.36, 0.06), max(m - 0.16 - 0.4 * (w - 1.1), -0.1 - m), 0.06), 1);
  }
  // Control deck.
  if (y < -0.2) {
    add(smax(rect(x, y + 0.74, 0.93, 0.28, 0.16), abs(z - 0.55 - 0.2 * Y) - 0.12, 0.08), 1);
    add(limb(x, y, z, -0.54, -0.74, 0.64, -0.54, -0.76, 0.84, 0.055, 0.05), 5);
    add(ball(x + 0.54, y + 0.77, z - 0.88, 0.13), 5);
    add(max(hypot(x - 0.12, y + 0.72) - 0.12, abs(z - 0.68) - 0.08), 6);
    add(max(hypot(x - 0.5, y + 0.68) - 0.12, abs(z - 0.68) - 0.08), 7);
    paint(max(abs(z - 0.55) - 0.04, abs(x - 0.24) - 0.5, abs(((x + 9) / 0.1) % 1 - 0.5) - 0.34, y + 0.95), 8);
  }
  return dist();
}, { name: 'Retro TV series: Arcade Cabinets', step: 0.7, defaults: { screen: '#17181e', side: '#e8e6e2', button: '#c42c30', label: '#1c1a20' } });

// --- Jelly Key: Mysterious Enchantimal ----------------------------------------------------------------------------------------------------
// A sulky little spirit, round as a pebble, with a patched-up cat for a hat and a braid under its chin.

model('bb680ff', 'Jelly Key', 'Mysterious Enchantimal keycaps (2023/08/08)', 'body face eye pupil mark hat snout nose patch cross hand mouth', { face: 'body', mark: 'face', snout: 'face', patch: 'eye', cross: 'pupil', hand: 'nose', mouth: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.5, 0, 0.7), 0);
  melt(egg(x, y - 0.2, z - 0.58, 0.92, 0.76, 0.62), 0.14, 0);
  if (n > -0.6) {
    // A wide face, held in by a fat braid.
    const a = atan2(v + 0.24, ax), r = hypot(x * 0.92, (v + 0.24) * 1.1);
    add(hypot(r - 0.8, n - 0.18) - 0.13 - 0.03 * abs(sin(a * 9 + n * 6)), 0);
    add(egg(x, v + 0.2, n - 0.2, 0.82, 0.64, 0.43), 1);
    // Cross eyes in dark patches.
    const p = ax - 0.36, q = v + 0.06, s = p * 0.93 + q * 0.36, w = q * 0.93 - p * 0.36;
    if (n > 0.2) paint(disc(s, w + 0.02, 0.28, 0.2 + 0.03 * sin(atan2(w, s) * 7)), 4);
    add(smax(egg(s, w, n - 0.47, 0.2, 0.16, 0.13), w - 0.07, 0.02), 2);
    paint(max(hypot(ax - 0.33, v + 0.07) - 0.065, 0.4 - n), 3);
    paint(max(disc(x, v + 0.3, 0.06, 0.035), 0.4 - n), 11);
    // The hat: a cat's head pulled down on one side.
    const h = x * 0.98 - (v - 0.5) * 0.18, b = (v - 0.5) * 0.98 + x * 0.18, aa = abs(h);
    add(smax(egg(h, b - 0.04, n - 0.0, 0.9, 0.54, 0.58), -b - 0.16 - 0.16 * h * h, 0.05), 5);
    melt(egg(aa - 0.68, b - 0.3, n - 0.0, 0.2, 0.2, 0.2), 0.08, 5);
    add(egg(aa - 0.44, b - 0.12, n - 0.41, 0.22, 0.23, 0.13), 8);
    paint(max(min(abs(aa - 0.44 + b - 0.12), abs(aa - 0.44 - b + 0.12)) - 0.035, hypot(aa - 0.44, b - 0.12) - 0.13, 0.4 - n), 9);
    add(egg(h, b - 0.1, n - 0.48, 0.17, 0.24, 0.15), 6);
    add(tube(aa, b, n, [0.02, -0.06, 0.58, 0.1, 0.2, -0.14, 0.54, 0.1, 0.38, -0.24, 0.44, 0.075]), 6);
    add(egg(h, b - 0.0, n - 0.65, 0.1, 0.07, 0.06), 7);
    // Little fists.
    add(egg(ax - 0.82, v + 0.44, n - 0.24, 0.17, 0.17, 0.17), 10);
    add(egg(ax - 0.48, v + 0.82, n - 0.28, 0.16, 0.13, 0.14), 10);
  }
  return dist();
}, { name: 'Mysterious Enchantimal keycaps', step: 0.7, defaults: { pupil: '#17131c' } });

// --- LAZERCAPS: Lich --------------------------------------------------------------------------------------------------------------------------
// A smooth skull without a jaw, set into a hood whose wide folds run round it like the rings of an onion and
// hook in under the cheekbones. One socket is empty, a big round stone looks out of the other.

const LICH_RIM = [0, 0.84, 0.27, 0.07, 0.32, 0.78, 0.28, 0.07, 0.6, 0.57, 0.29, 0.07, 0.78, 0.27, 0.3, 0.07, 0.84, -0.06, 0.3, 0.07, 0.84, -0.44, 0.28, 0.07, 0.74, -0.64, 0.25, 0.065, 0.5, -0.68, 0.16, 0.05];

model('1f95454e', 'LAZERCAPS', 'Lich', 'body skull socket gem', { skull: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // q grows outwards from the arch of the hood; the folds follow it over the edge and down the sides.
  const q = hypot(x, max(v + 0.06, 0)), low = smooth(-0.35, -0.62, v);
  add(smax(wedge(x, y, z, 0.88, 0.2, 1.3, 0.3, 0.22), q - 1.04, 0.2), 0);
  if (dist() < 0.12) swell((0.026 * cos((q - 0.75 * n) * 25 + 0.6) * (1 - low) + 0.013 * low * sin((v - 0.2 * x * x - n * 0.4) * 26)) * smooth(0, 0.45, z));
  if (n > -0.3) {
    carve(smax(max(q - 0.77, 0.2 - n), -0.66 - v, 0.1), 0.1, 0);
    melt(tube(ax, v, n, LICH_RIM), 0.06, 0);
    // High forehead, wide flat cheekbones, a short upper jaw with four teeth.
    add(egg(x, v - 0.13, n - 0.08, 0.74, 0.62, 0.42), 1);
    melt(box(x, v + 0.23, n - 0.16, 0.73, 0.26, 0.25, 0.15), 0.12, 1);
    melt(box(x, v + 0.4, n - 0.2, 0.27, 0.18, 0.26, 0.1), 0.08, 1);
    for (let i = 0; i < 2; i++) add(box(ax - 0.066 - 0.13 * i, v + 0.585 - 0.03 * i, n - 0.38 + 0.03 * i, 0.053, 0.1, 0.08, 0.03), 1);
    // Brows that press down towards the nose, the socket and the stone under them.
    melt(egg((ax - 0.36) * 0.98 + (v - 0.15) * 0.18, (v - 0.15) * 0.98 - (ax - 0.36) * 0.18, n - 0.38, 0.26, 0.1, 0.12), 0.14, 1);
    carve(smax(rect((ax - 0.35) * 0.98 + (v + 0.1) * 0.15, (v + 0.1) * 0.98 - (ax - 0.35) * 0.15, 0.25, 0.2, 0.15), 0.2 - n, 0.08), 0.06, 2);
    carve(max(ax - 0.02 - 0.32 * clamp(-0.22 - v, 0, 0.2), abs(v + 0.31) - 0.08, 0.3 - n), 0.02, 2);
    add(ball(x - 0.35, v + 0.1, n - 0.32, 0.235), 3);
  }
  return dist();
}, { step: 0.75, defaults: { socket: '#161418', gem: '#a84c84' } });

// --- LAZERCAPS: Ugro ------------------------------------------------------------------------------------------------------------------------------
// An orc with half its head bandaged and a jaw like a drawer left open, two fat tusks standing in it.

model('f5a7c6e2', 'LAZERCAPS', 'Ugro', 'body wrap eye tusk nose stitch', { wrap: 'tusk', nose: 'body', stitch: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, shell = wedge(x, y, z, 0.88, 0.22, 1.24, 0.18, 0.2);
  begin();
  add(shell, 0);
  if (n > -0.2) {
    // One heavy brow, the eye under it, and a cheekbone.
    melt(tube(x, v, n, [0.12, 0.46, 0.26, 0.1, 0.4, 0.7, 0.24, 0.13, 0.72, 0.6, 0.12, 0.12]), 0.08, 0);
    melt(tube(x, v, n, [0.2, 0.24, 0.22, 0.07, 0.5, 0.18, 0.22, 0.11, 0.78, 0.34, 0.08, 0.1]), 0.08, 0);
    carve(egg(x - 0.46, v - 0.44, n - 0.4, 0.27, 0.15, 0.2), 0.05, 0);
    add(egg((x - 0.47) * 0.97 + (v - 0.44) * 0.24, (v - 0.44) * 0.97 - (x - 0.47) * 0.24, n - 0.22, 0.23, 0.125, 0.12), 2);
    // Nose, mostly bone, wrinkling down to the lip.
    melt(tube(ax, v, n, [0, 0.42, 0.26, 0.06, 0, 0.24, 0.38, 0.07, 0.14, 0.04, 0.34, 0.06, 0.22, -0.2, 0.26, 0.05]), 0.03, 4);
    carve(egg(ax - 0.06, v - 0.1, n - 0.4, 0.045, 0.1, 0.12), 0.02, 5);
    // The jaw, thrust out in front, with a rolled lip.
    add(smax(rect(x, v + 0.64, 0.92, 0.44, 0.2), abs(n - 0.14) - 0.36, 0.16), 0);
    melt(tube(ax, v, n, [0, -0.24, 0.44, 0.08, 0.5, -0.22, 0.4, 0.085, 0.86, -0.16, 0.24, 0.08]), 0.05, 0);
    paint(max(abs(v + 0.13) - 0.03, ax - 0.4, 0.2 - n), 5);
    // Tusks, the one beside the bandage bigger.
    const t = x < 0 ? 1 : 0.84;
    add(tube(ax, v, n, [0.5, -0.22, 0.38, 0.15 * t, 0.49, -0.06, 0.4, 0.12 * t, 0.46, x < 0 ? 0.24 : 0.12, 0.36, 0.02]), 3);
  }
  // Wrappings over one side of the head, down to the tusk.
  const b = max(v * 0.86 - x * 0.5 - 1.2, 0.3 + 0.5 * x - v + 0.05 * sin(x * 9), x - 0.12 - 0.45 * (v - 0.4));
  if (z > 0.3) add(max(shell - 0.1 + 0.035 * abs(sin((v - 0.5 * x) * 9 + 0.3 * sin(x * 7))) - 0.01, b, abs(x) - 1.02), 1);
  if (dist() < 0.05) swell((material() === 1 ? 0.016 : 0.03) * (noise(x * 5, y * 5, z * 5, 3) - 0.5));
  return dist();
}, { step: 0.65, defaults: { eye: '#e8e4dc', tusk: '#ece4d0' } });

// --- Alpha Keycaps: Darth Looga ------------------------------------------------------------------------------------------------------------------------
// Something small under a big round hood, all teeth, holding its hands up in two wide cuffs.

model('8915df18', 'Alpha Keycaps', 'Darth Looga', 'body face eye tooth hand mouth', { hand: 'face', tooth: 'face', mouth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.3, 1.3, 0.16, 0.26), hypot(x * 0.96, max(v, 0)) - 0.95, 0.2), 0);
  if (n > -0.5) {
    // Hood, open in a wide arch.
    add(tube(ax, v, n, [0, 0.84, 0.22, 0.11, 0.3, 0.81, 0.23, 0.11, 0.56, 0.66, 0.24, 0.11, 0.74, 0.4, 0.24, 0.11, 0.8, 0.0, 0.24, 0.12, 0.76, -0.4, 0.22, 0.12]), 0);
    carve(max(hypot(x, max(v - 0.06, 0)) - 0.69, -0.52 - v, 0.08 - n), 0.05, 5);
    // Face: broad and flat, with the mouth standing out like a grille.
    add(egg(x, v - 0.22, n - 0.08, 0.68, 0.54, 0.37), 1);
    melt(box(x, v + 0.2, n - 0.26, 0.44, 0.25, 0.24, 0.14), 0.08, 1);
    const m = v + 0.19 + 0.1 * x * x, c = 0.3 * x * x;
    paint(max(rect(x, m, 0.38, 0.19, 0.06), 0.3 - n), 5);
    for (const b of [-0.09, 0.09]) add(box(every(x, 4, 0.17), m - b, n - 0.49 + c, 0.074, 0.078, 0.06, 0.03), 3);
    add(egg((ax - 0.47) * 0.9 + (v - 0.23) * 0.4, (v - 0.23) * 0.9 - (ax - 0.47) * 0.4, n - 0.33, 0.15, 0.1, 0.09), 2);
    // A neck, and the robe closed under it.
    add(egg(x, v + 0.6, n - 0.18, 0.13, 0.22, 0.12), 1);
    melt(tube(ax, v, n, [0.3, -0.5, 0.2, 0.07, 0.08, -0.9, 0.26, 0.08]), 0.08, 0);
    // Cuffs with an open palm in each.
    add(tube(ax, v, n, [0.84, -0.86, 0.04, 0.14, 0.64, -0.58, 0.24, 0.26]), 0);
    add(hypot(hypot(ax - 0.6, v + 0.52) - 0.26, n - 0.4) - 0.06, 0);
    carve(egg(ax - 0.6, v + 0.52, n - 0.5, 0.23, 0.23, 0.16), 0.03, 5);
    add(egg(ax - 0.61, v + 0.6, n - 0.4, 0.13, 0.12, 0.09), 4);
    for (const [a, b] of [[0.47, -0.45], [0.56, -0.35], [0.66, -0.35], [0.76, -0.46]]) add(limb(ax, v, n, 0.61 + (a - 0.61) * 0.5, -0.56, 0.42, a, b, 0.44, 0.052, 0.042), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#151317', mouth: '#151317' } });

// --- Artkey: Felix ------------------------------------------------------------------------------------------------------------------------------------------------
// A cat who lives on the net: a visor as wide as the key, fat cheeks bulging out below it.

model('7d6770ea', 'Artkey', 'Felix', 'body visor muzzle nose ear gear eye pupil paw mic cheek', { visor: 'body', ear: 'body', gear: 'body', nose: 'gear', paw: 'muzzle', mic: 'gear', eye: 'visor', pupil: 'eye', cheek: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.16, 0.12, 0.2), 0);
  // Straps down the sides, and an earpiece at each end of the visor.
  add(box(ax - 0.88, y - 0.42, z - 0.6, 0.1, 0.16, 0.34, 0.05), 5);
  add(smax(hypot(v - 0.08, n - 0.06) - 0.32, abs(ax - 0.9) - 0.11, 0.05), 5);
  if (n > -0.6) {
    melt(egg(x, v - 0.36, n + 0.0, 0.84, 0.62, 0.42), 0.08, 0);
    pointEar(ax, y, z, 0.62, 0.48, 1.16, 0.32, 0.42, 0.12, 0, 4);
    // Headset on the crown: a half-round plate, two screws and three keys.
    add(slab(max(disc(x, v - 0.46, 0.36, 0.36), 0.4 - v), n, 0.1, 0.46 - 0.3 * max(0, v - 0.46), 0.04), 5);
    add(box(every(x, 3, 0.24), v - 0.86, n - 0.2, 0.075, 0.1, 0.18, 0.03), 5);
    add(max(hypot(ax - 0.47, v - 0.56) - 0.085, abs(n - 0.34) - 0.1), 9);
    // Visor: a slab of resin bent round the face.
    add(smax(rect(x, v - 0.14, 0.94, 0.33, 0.07), abs(n - 0.32 + 0.26 * x * x) - 0.24, 0.05), 1);
    paint(max(disc(ax - 0.38, v - 0.13, 0.27, 0.2), 0.3 - n), 6);
    paint(max(hypot(ax - 0.34, v - 0.14) - 0.09, 0.4 - n), 7);
    // One wide jowly face under it, with a small nose and a pair of soft lips.
    add(box(x, v + 0.52, n - 0.1, 0.92, 0.42, 0.44, 0.38), 2);
    add(egg(ax - 0.2, v + 0.42, n - 0.46, 0.25, 0.18, 0.2), 10);
    melt(egg(x, v + 0.6, n - 0.48, 0.13, 0.09, 0.12), 0.03, 10);
    add(egg(x, v + 0.27, n - 0.62, 0.125, 0.085, 0.09), 3);
    // Microphone on a stalk to one side, a chain on the other.
    add(tube(x, v, n, [-0.9, -0.28, 0.16, 0.07, -0.72, -0.46, 0.44, 0.09, -0.48, -0.62, 0.52, 0.095]), 9);
    if (x > 0) add(tube(x, v, n, [0.1, -0.86, 0.38, 0.05, 0.52, -0.78, 0.4, 0.05, 0.86, -0.54, 0.28, 0.05]) - 0.02 * sin(ax * 50), 9);
    add(egg(ax - 0.56, v + 0.92, n - 0.08, 0.32, 0.13, 0.2), 8);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#1b181c' } });

// --- CozCaps: No Escape v4 -------------------------------------------------------------------------------------------------------------------------------------------------
// A cell window in the lid of a brick key. Whoever is in there has hold of the bars.

model('9436ba1c', 'CozCaps', 'No Escape v4', 'body bar hand lock cell', { bar: 'body', lock: 'hand', cell: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0, 1.0), 0);
  if (dist() < 0.04) {
    // Courses of brick below, then the overhang of the lid.
    const r = round((z - 0.1) / 0.2), u = (abs(x) > abs(y) ? y : x) / 0.42 + 0.5 * (Math.floor((z - 0.1) / 0.2) & 1);
    if (z < 0.74) swell(-0.02 * smooth(0.04, 0.0, min(abs(z - 0.1 - 0.2 * r), abs(u - round(u)) * 0.42)));
    else swell(0.025 * smooth(0.74, 0.78, z));
  }
  if (z > 0.4) {
    carve(max(rect(x, y - 0.04, 0.65, 0.63, 0.09), 0.6 - z), 0.04, 4);
    const u = every(x, 3, 0.4);
    add(max(hypot(u, z - 0.9) - 0.06, abs(y - 0.04) - 0.66), 1);
    add(max(hypot(u, z - 0.9) - 0.1, abs(abs(y - 0.04) - 0.56) - 0.05), 1);
    // Fists, knuckles up.
    for (const [a, b] of [[-0.4, -0.02], [0.4, 0.08]]) {
      const p = x - a, q = y - b, i = round(clamp((q + 0.135) / 0.09, 0, 3));
      add(box(p, q, z - 0.9, 0.15, 0.18, 0.14, 0.06), 2);
      add(limb(p, q, z, -0.11, -0.135 + 0.09 * i, 1.03, 0.11, -0.135 + 0.09 * i, 1.03, 0.05), 2);
    }
  }
  // Padlock on the front edge.
  add(box(x, y + 0.85, z - 0.74, 0.14, 0.12, 0.15, 0.05), 3);
  add(hypot(hypot(x, z - 0.9) - 0.08, y + 0.86) - 0.034, 3);
  return dist();
}, { step: 0.75, defaults: { hand: '#e8c4a8' } });

// --- Goldenstar Keycap: Unibun -------------------------------------------------------------------------------------------------------------------------------------------------------
// A stuffed rabbit with a unicorn's mane and horn. Its round head is the key; the muzzle is half of the head.

model('bb252ee4', 'Goldenstar Keycap', 'Unibun', 'body hair horn ear eye iris glint muzzle nose paw belly brow', { ear: 'body', iris: 'eye', muzzle: 'body', nose: 'ear', paw: 'muzzle', belly: 'body', brow: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, sx = sign(x) || 1;
  begin();
  const head = smax(box(x, y - 0.12, z - 0.56, 0.9, 0.82, 0.68, 0.5), -z, 0.05);
  add(head, 0);
  if (n > -0.8) {
    // Mane: heavy scallops over the crown, down both sides and all the way down the back.
    const lump = 0.04 * abs(sin(atan2(v, ax) * 6 + n * 5));
    add(smax(max(head - 0.06 - lump, 0.24 - z), min(0.4 + 0.2 * x * x - v + 0.07 * sin(ax * 14), 0.82 - ax + 0.03 * sin(v * 16)), 0.06), 1);
    add(limb(x, y, z, 0, 0.3, 1.26, 0, 0.36, 1.72, 0.15, 0.03) + 0.022 * sin(z * 40), 2);
    // Ears folded over into fat pads.
    add(limb(ax, y, z, 0.48, 0.34, 1.1, 0.6, 0.32, 1.38, 0.12, 0.13), 3);
    melt(limb(ax, y, z, 0.56, 0.26, 1.44, 0.8, 0.3, 1.5, 0.14, 0.17), 0.04, 3);
    // Face, with a seam up the middle.
    add(egg(x, v + 0.08, n - 0.06, 0.84, 0.76, 0.47), 0);
    carve(max(min(max(abs(x) - 0.014, abs(v - 0.14) - 0.28), rect(x, every(v - 0.2, 2, 0.14), 0.08, 0.014)), 0.36 - n), 0.02, 0);
    add(egg(ax - 0.48, v + 0.02, n - 0.46, 0.25, 0.32, 0.17), 4);
    paint(max(disc(ax - 0.48, v + 0.05, 0.15, 0.2), 0.3 - n), 5);
    paint(max(disc(ax - 0.48, v + 0.04, 0.085, 0.12), 0.3 - n), 4);
    paint(max(min(hypot(x - 0.5 * sx + 0.05, v - 0.03) - 0.055, hypot(x - 0.5 * sx - 0.04, v + 0.16) - 0.035), 0.3 - n), 6);
    add(limb(ax, v, n, 0.38, 0.26, 0.48, 0.58, 0.24, 0.42, 0.05, 0.045), 11);
    add(egg(x, v + 0.5, n - 0.2, 0.78, 0.47, 0.5), 7);
    carve(max(abs(x) - 0.014, abs(v + 0.52) - 0.16, 0.5 - n), 0.02, 7);
    add(egg(x, v + 0.24, n - 0.68, 0.16, 0.11, 0.1), 8);
    // Mitts and a tummy.
    add(egg(ax - 0.76, v + 0.72, n - 0.24, 0.21, 0.21, 0.2), 9);
    carve(max(abs(ax - 0.76 + 0.4 * (v + 0.72)) - 0.012, abs(v + 0.68) - 0.12, 0.34 - n), 0.02, 9);
    add(smax(egg(x, v + 0.92, n - 0.14, 0.5, 0.2, 0.26), -z, 0.04), 10);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1c1a2c', glint: '#fbf8f4' } });

// --- Archetype: Akkrabba -----------------------------------------------------------------------------------------------------------------------------------------------------------------
// The octopus as a temple demon. A small scowling head in smooth facets, two short horns on it, looks to the
// front from the top of a pyramid that is nothing but rolled-up arms: the biggest curl on every corner, smaller
// ones between them along the foot, the arms running up to the neck over them.

const AKK_ARMS = [
  // down the flanks, round the back, off the front corners
  [0.34, -0.3, 0.98, 0.13, 0.62, -0.26, 0.98, 0.14, 0.86, -0.18, 0.76, 0.14, 0.96, -0.16, 0.46, 0.12, 0.98, -0.02, 0.2, 0.1],
  [0.36, 0.1, 1.06, 0.13, 0.64, 0.14, 1.0, 0.14, 0.86, 0.2, 0.78, 0.14, 0.95, 0.24, 0.5, 0.12],
  [0.0, -0.66, 0.66, 0.12, 0.2, -0.64, 0.8, 0.13, 0.46, -0.5, 0.9, 0.13, 0.7, -0.42, 0.86, 0.12],
  [0.4, 0.4, 1.04, 0.13, 0.56, 0.64, 0.96, 0.14, 0.52, 0.84, 0.7, 0.13, 0.3, 0.94, 0.56, 0.12],
  [0.12, 0.44, 1.12, 0.13, 0.17, 0.7, 1.0, 0.14, 0.18, 0.86, 0.74, 0.13, 0.05, 0.95, 0.5, 0.11],
].map((p) => cord(p, 2));
const AKK_FRONT = [
  // from the little curl in the middle over to the right, and the loops along the foot
  [-0.06, -0.9, 0.7, 0.09, 0.16, -0.92, 0.6, 0.09, 0.24, -0.96, 0.4, 0.09, 0.36, -0.98, 0.24, 0.09, 0.56, -1.0, 0.16, 0.08],
  [-0.62, -1.0, 0.12, 0.08, -0.36, -1.0, 0.14, 0.09, -0.2, -0.98, 0.28, 0.08],
].map((p) => cord(p, 2));
const AKK_HORN = cord([0.44, 0.18, 1.3, 0.165, 0.54, 0.19, 1.45, 0.135, 0.61, 0.17, 1.58, 0.08, 0.63, 0.12, 1.7, 0.01], 4);
const AKK_BROW = [0.05, 0.19, 0.32, 0.13, 0.68, 0.44, 0.48, 0.54, 0.12, 0.46];

model('2dee7503', 'Archetype', 'Akkrabba', 'body mane eye tooth horn under', { mane: 'body', horn: 'body', eye: 'horn', under: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * C + (z - 0.6) * S, n = (z - 0.6) * C - y * S;
  begin();
  add(cap(x, y, z, 0.62, 0.05, 0, 1.0), 5);
  if (dist() > 0.9) return dist() - 0.75;
  add(cap(x, y, z, 0.96, 0.02, 0, 0.12), 1);
  // The four great curls face out over the corners.
  const cx = ax - 0.68, cy = abs(y) - 0.68, cz = z - 0.54, out = (cx + cy) * 0.707;
  add(coil((cx - cy) * 0.707, cz * 0.8 - out * 0.6, out * 0.8 + cz * 0.6, 0.46, 1.5, 0.145, 0.3), 1);
  add(coil(y - 0.08, z - 0.24, ax - 0.98 + (z - 0.24) * 0.35, 0.2, 1.2, 0.09, 0.05), 1);
  if (y < 0) add(coil(-x - 0.1, z - 0.46, -0.93 - y + (z - 0.46) * 0.35, 0.24, 1.3, 0.095, 0.05), 1);
  else add(coil(ax - 0.26, z - 0.34, y - 0.96 + (z - 0.34) * 0.35, 0.24, 1.3, 0.095, 0.1), 1);
  for (const p of AKK_ARMS) add(rope(ax, y, z, p), 1);
  if (y < 0) for (const p of AKK_FRONT) add(rope(x, y, z, p), 1);
  if (z > 0.4 && hypot(x, v - 0.3, n - 0.2) < 1.1) {
    // The head: a skull cut into planes, the muzzle under it.
    const b = v - 0.42, c = n - 0.12;
    add(smax(smax(max(0.26 * b + 0.97 * c - 0.42, 0.53 * ax + 0.26 * b + 0.81 * c - 0.45), max(0.72 * b + 0.69 * c - 0.44, 0.96 * b + 0.28 * c - 0.42), 0.05), max(0.56 * ax + 0.66 * b + 0.5 * c - 0.46, 0.68 * ax + 0.72 * b + 0.14 * c - 0.47, 0.95 * ax + 0.1 * b + 0.3 * c - 0.5, 0.5 * ax - 0.42 * b + 0.76 * c - 0.48, -0.9 * b - 0.4 * c - 0.42, -c - 0.3), 0.05), 0);
    melt(egg(x, v - 0.02, n - 0.42, 0.4, 0.3, 0.26), 0.08, 0);
    // Cheeks that sweep up and out from the nose, the eyes above them, and brows like shutters.
    melt(tube(ax, v, n, [0.08, -0.04, 0.64, 0.08, 0.32, -0.08, 0.56, 0.09, 0.56, 0.08, 0.4, 0.07]), 0.04, 0);
    carve(egg(ax - 0.32, v - 0.1, n - 0.66, 0.2, 0.11, 0.14), 0.03, 0);
    add(egg((ax - 0.32) * 0.95 + (v - 0.08) * 0.3, (v - 0.08) * 0.95 - (ax - 0.32) * 0.3, n - 0.54, 0.17, 0.1, 0.1), 2);
    add(slab(poly(ax, v, AKK_BROW), n + 0.28 * ax, 0.4, 0.75, 0.08), 0);
    melt(egg(ax - 0.36, v - 0.6, n - 0.42, 0.2, 0.2, 0.16), 0.04, 0);
    add(slab(poly(ax, v, [0, 0.32, 0.1, 0.36, 0.14, 0.56, 0, 0.74]), n, 0.3, 0.63, 0.06), 0);
    // Nose, a snarl under it, two fangs at each corner of the mouth, the chin.
    melt(egg(x, v - 0.02, n - 0.7, 0.16, 0.12, 0.12), 0.04, 0);
    carve(ball(ax - 0.07, v + 0.02, n - 0.82, 0.04), 0.02, 0);
    carve(max(abs(v + 0.17 + 0.12 * ax) - 0.05, ax - 0.36, 0.4 - n), 0.03, 5);
    add(limb(ax, v, n, 0.27, -0.23, 0.54, 0.31, -0.08, 0.6, 0.06, 0.03), 3);
    add(limb(ax, v, n, 0.17, -0.25, 0.58, 0.18, -0.15, 0.64, 0.05, 0.03), 3);
    add(egg(x, v + 0.33, n - 0.4, 0.34, 0.11, 0.2), 0);
    // Horns.
    melt(limb(ax, y, z, 0.34, 0.16, 1.14, 0.47, 0.18, 1.34, 0.2, 0.17), 0.08, 0);
    add(rope(ax, y, z, AKK_HORN), 4);
  }
  return dist();
}, { step: 0.65, defaults: { tooth: '#ece6d8' } });

// --- Crystal Pieces: Suptonia -----------------------------------------------------------------------------------------------------------------------------------------------------------------
// A very good dog, on patrol: a fat knitted suit fills the lower half of the key, all four paws over the edge.

model('3cc4a4d7', 'Crystal Pieces', 'Suptonia', 'body face visor nose tongue suit emblem mark paw cape ear lens', { visor: 'nose', ear: 'body', mark: 'visor', paw: 'face', cape: 'emblem', suit: 'cape', lens: 'visor' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Dark fur over the back, the suit below it.
  add(wedge(x, y, z, 0.88, 0.36, 1.14, 0.06, 0.26), z > 0.62 ? 0 : 5);
  if (n > -0.6) {
    add(smax(egg(x, v + 0.56, n - 0.0, 0.98, 0.6, 0.5), -z, 0.05), 5);
    // Woven like sportswear.
    if (dist() < 0.05 && v < 0) swell(0.01 * sin(x * 44) * sin(v * 44));
    pointEar(ax, y, z, 0.56, 0.46, 1.16, 0.26, 0.38, 0.14, 0, 10);
    add(egg(x, v - 0.36, n - 0.06, 0.8, 0.6, 0.46), 0);
    // A white face below the visor, jowls down to the collar.
    add(egg(x, v - 0.16, n - 0.16, 0.66, 0.46, 0.42), 1);
    add(smax(rect(x, v - 0.42 - 0.04 * x * x, 0.66, 0.22, 0.07), abs(n - 0.44 + 0.34 * x * x) - 0.17, 0.05), 2);
    paint(max(hypot(x, v - 0.42) - 0.17, 0.09 - hypot(x, v - 0.42), 0.4 - n), 11);
    add(egg(ax - 0.12, v - 0.08, n - 0.58, 0.16, 0.125, 0.12), 1);
    add(egg(x, v - 0.19, n - 0.68, 0.14, 0.09, 0.09), 3);
    add(egg(x, v + 0.1, n - 0.58, 0.1, 0.1, 0.06), 4);
    // The badge.
    const u = v + 0.5, d = max(abs(x) - 0.29 + 0.8 * max(0, 0.04 - u), u - 0.14, -0.24 - u);
    add(slab(d, n, 0.2, 0.55, 0.02), 6);
    paint(max(min(line(x, u, -0.17, 0.03, 0.17, 0.09, 0.03), line(x, u, -0.12, -0.05, 0.12, 0.0, 0.03)), 0.48 - n), 7);
    // Paws over the edge, the outer pair lower.
    for (const [a, b, c] of [[0.24, -0.84, 0.36], [0.72, -0.94, 0.16]]) for (const p of [-0.09, 0, 0.09]) add(egg(ax - a - p, v - b, n - c, 0.07, 0.13, 0.15), 8);
    // The cape bunches up on each shoulder.
    add(tube(ax, v, n, [0.74, 0.2, 0.06, 0.12, 0.86, 0.0, 0.08, 0.17, 0.94, -0.2, 0.0, 0.1]) - 0.02 * sin(v * 26), 9);
  }
  return dist();
}, { step: 0.75, defaults: { nose: '#17151a', tongue: '#e04c38' } });
