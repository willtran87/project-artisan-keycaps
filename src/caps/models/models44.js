// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models38.js to models47.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, tri } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models43.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Black Mage Caps: Mage Hat V2: Retired ----------------------------------------------------------
// A tall, crisp key cast clear, with the mage's hat lying flat in its top: a hooked cone, a dark gap, a wide brim.

const mageTwoCone = [-0.33, -0.13, -0.23, 0.08, -0.16, 0.3, -0.1, 0.44, 0, 0.51, 0.1, 0.48, 0.17, 0.38, 0.25, 0.33, 0.33, 0.4, 0.33, 0.28, 0.25, 0.22, 0.16, 0.24, 0.2, 0.06, 0.32, -0.15, 0.16, -0.2, 0, -0.22, -0.18, -0.19];
const mageTwoHat = (x, y, g = 0.032) => {
  const gap = min(line(x, y, -0.32, -0.19, -0.04, -0.27, g), line(x, y, -0.04, -0.27, 0.32, -0.22, g));
  return max(min(poly(x, y, mageTwoCone), disc(x - 0.01, y + 0.24 - 0.1 * x * x, 0.57, 0.18)), -gap);
};

model('49c2cd77', 'Black Mage Caps', 'Mage Hat V2 - Retired', 'body hat edge', { edge: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.02, 0.01, 1.22), 0);
  // Clear resin flashes along its edges.
  const w = 1 - 0.32 * clamp(z / 1.22), a = w - abs(x), b = w - abs(y - 0.04 * z / 1.22), c = 1.22 - z;
  if (a + b + c - max(a, b, c) < 0.07) paint(-1, 2);
  if (z > 1.1) {
    const d = mageTwoHat(x * 0.94, (y - 0.03) * 0.94);
    if (d < 0) { swell(0.012); paint(-1, 1); }
  }
  return dist();
}, { name: 'Mage Hat V2: Retired', step: 0.8 });

// --- Black Mage Caps: Corrupted Mage Cap -------------------------------------------------------------
// The mage's hat sinking into a key that has turned to folds and gristle, like the outside of a brain.

model('88bd0ff2', 'Black Mage Caps', 'Corrupted Mage Cap', 'body hat crease', { crease: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.82, 0.16, 0, 1.1), 0);
  if (dist() < 0.2) {
    // Folds follow the level lines of a smooth noise, squeezed so that they run down the sides.
    const w = noise(x * 2.5 + 7, y * 2.5 + 3, z * 1.5, 4) * 5.8 + noise(x * 5, y * 5 + 5, z * 3.2, 9) * 1.4, f = abs(sin(w * PI));
    swell(0.17 * sqrt(f) * smooth(-0.05, 0.12, z) - 0.09);
    if (f < 0.4) paint(-1, 2);
  }
  if (z > 0.8) add(slab(mageTwoHat(x * 0.92, (y - 0.06) * 0.92, 0.045), z, 0.9, 1.27, 0.03), 1);
  return max(dist(), -z);
}, { step: 0.38 });

// --- Amano Studio: Glitch ---------------------------------------------------------------------------
// A crisp clear key with columns of digits and katakana hanging inside every wall.

model('a734d4cb', 'Amano Studio', 'Glitch', 'body rim', { rim: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.05, 0, 1.12), 0);
  // The outer skin is clear, so the edges stay lighter than the block inside.
  const w = 1 - 0.34 * clamp(z / 1.12), a = w - abs(x), b = w - abs(y - 0.036 * z / 1.12), c = 1.12 - z;
  if (a + b + c - max(a, b, c) < 0.13) paint(-1, 1);
  return dist();
}, { step: 0.85 });

// --- KB Keycraft: Shmootie ---------------------------------------------------------------------------
// Hootie shaved smooth: a pillow of a key behind heavy spectacles, sleepy lids, a dot of a pupil and a small beak.

model('6f6329de', 'KB Keycraft', 'Shmootie', 'body frame lid eye pupil beak arm', { frame: 'body', lid: 'eye', beak: 'frame', arm: 'frame' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.24, 1.2, 0.3, 0.26), 0);
  melt(egg(x, v + 0.5, n - 0.12, 0.8, 0.5, 0.24), 0.2, 0);
  if (n > -0.5 && v > -0.3) {
    const d = rect(ax - 0.47, v - 0.36, 0.46, 0.41, 0.24);
    // Hinges and temples, hugging the sides.
    add(box(ax - 0.93, v - 0.4, n + 0.1, 0.1, 0.13, 0.3, 0.05), 6);
    add(slab(d, n, -0.1, 0.44, 0.1), 1);
    // The bridge, with two ridges.
    add(box(x, v - 0.4, n - 0.33, 0.16, 0.12, 0.09, 0.05) - 0.012 * sin(v * 60), 1);
    const o = disc(ax - 0.47, v - 0.35, 0.3, 0.3);
    carve(max(o, 0.32 - n), 0.04, 1);
    add(egg(ax - 0.47, v - 0.35, n - 0.31, 0.34, 0.34, 0.08), 3);
    if (o < 0.02 && n > 0.2) {
      // Lids cover the upper third.
      add(max(egg(ax - 0.47, v - 0.35, n - 0.31, 0.34, 0.34, 0.12), 0.44 - v + 0.7 * (ax - 0.47) ** 2), 2);
      add(max(disc(ax - 0.46, v - 0.37, 0.12, 0.12), abs(n - 0.38) - 0.05), 4);
    }
    // The beak: a small diamond with a ridge.
    const p = v - 0.1;
    add(smax(ax * 0.8 + abs(p) * 0.75 - 0.13, n - 0.52 + 0.35 * ax + 0.3 * abs(p), 0.05), 5);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#e8e8ec', pupil: '#1c1a1e' } });

// --- KB Keycraft: Unseen -----------------------------------------------------------------------------
// A square block of loose hide with eyes opening all over it, each under its own fold and a fan of wrinkles.

// Across, up, size of the eye; then which way its wrinkles trail off.
const unseenEyes = [[-0.43, 0.54, 0.175, -2.3], [0.47, 0.37, 0.225, -0.8], [-0.37, -0.05, 0.15, -1.7], [0.1, -0.53, 0.23, -0.3]].map(([a, b, r, t]) => [a, b, r, cos(t), sin(t)]);
// The folds that hood them, and the thin lids underneath.
const unseenFolds = [
  [0.2, 0.18, 0.36, 0.08, 0.23, 0.45, 0.44, 0.14, 0.42, 0.63, 0.45, 0.13, 0.68, 0.58, 0.4, 0.09, 0.86, 0.42, 0.32, 0.05], [0.28, 0.22, 0.4, 0.045, 0.46, 0.15, 0.42, 0.05, 0.7, 0.26, 0.38, 0.045],
  [-0.24, -0.5, 0.34, 0.05, -0.1, -0.3, 0.44, 0.08, 0.14, -0.26, 0.47, 0.1, 0.4, -0.37, 0.42, 0.08, 0.72, -0.42, 0.32, 0.04], [-0.14, -0.62, 0.38, 0.045, 0.08, -0.75, 0.4, 0.05, 0.32, -0.64, 0.38, 0.045],
  [-0.58, 0.02, 0.36, 0.035, -0.42, 0.12, 0.42, 0.055, -0.22, 0.09, 0.42, 0.05, 0.02, 0.19, 0.36, 0.03], [-0.52, -0.13, 0.38, 0.035, -0.36, -0.19, 0.4, 0.04, -0.2, -0.11, 0.38, 0.035],
  [-0.64, 0.58, 0.34, 0.04, -0.52, 0.72, 0.4, 0.055, -0.33, 0.72, 0.4, 0.055, -0.22, 0.6, 0.36, 0.04], [-0.64, 0.46, 0.36, 0.045, -0.46, 0.34, 0.4, 0.055, -0.26, 0.42, 0.38, 0.045],
];

model('eed8856', 'KB Keycraft', 'Unseen', 'body eye gold pupil slit', { gold: 'eye', pupil: 'eye', slit: 'gold' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.08, 1.16, 0.34, 0.12), 0);
  if (dist() < 0.4) {
    if (n > 0) {
      let h = 0;
      for (const [a, b, R, c, s] of unseenEyes) {
        const p = x - a, q = v - b, r = hypot(p, q), w = p * c + q * s;
        if (r > R * 3.6) continue;
        // Wrinkles: long ovals that crowd together behind the eye and open out along its trail.
        h += 0.036 * sin((r - 0.5 * w) * 50 + 3 * noise(x * 4, v * 4, 1, 2)) * smooth(0.1, 0.7, w / r) * smooth(R * 1.2, R * 1.6, r) * smooth(R * 2.9, R * 1.9, r);
        melt(egg(p, q, n - 0.28, R * 2, R * 1.8, 0.15), 0.12, 0);
      }
      if (dist() < 0.12) swell(h);
      for (const f of unseenFolds) melt(tube(x, v, n, f), 0.06, 0);
      for (let i = 0; i < 4; i++) {
        const [a, b, R] = unseenEyes[i];
        add(ball(x - a, v - b, n - 0.37, R), i === 1 ? 2 : 1);
        paint(max(disc(x - a, v - b, R * 0.25, R * 0.72), 0.4 - n), i === 1 ? 4 : 3);
      }
    }
    // One more on each flank, slit upright.
    const s = x > 0 ? 1 : -1, p = y + (x > 0 ? 0.36 : -0.42), q = z - (x > 0 ? 0.62 : 0.72), o = x * s - (x > 0 ? 0.84 : 0.82);
    if (o > -0.3 && hypot(p, q) < 0.6) {
      melt(egg(p, q, o, 0.3, 0.36, 0.15), 0.1, 0);
      melt(hypot(disc(p, q, 0.16, 0.24), o - 0.12) - 0.05, 0.04, 0);
      add(ball(p, q, o - 0.05, 0.17), 1);
      paint(max(disc(p, q, 0.045, 0.13), 0.05 - o), 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- BKM Caps: Slice of Life: Collab w/ Maison of the West --------------------------------------------
// Bait's warty face with a slice taken out of it from crown to chin, and the skull showing in the gap.

const sliceGap = [0.42, 1.3, 0.1, 0.55, -0.05, 0.2, 0.03, -0.05, 0.02, -0.38, 0.06, -0.62, 0.2, -1.3, 0.56, -1.3, 0.5, -0.62, 0.46, -0.1, 0.52, 0.2, 0.66, 0.56, 1.0, 1.3];
const sliceWarts = [-0.6, 0.86, 0.1, -0.29, 0.8, 0.13, -0.1, 0.62, 0.09, -0.84, -0.14, 0.14, 0.84, 0.74, 0.14, 0.74, -0.34, 0.16];

model('b5c5672b', 'BKM Caps', 'Slice of Life - Collab w/ Maison of the West', 'body bone edge eye blank iris pupil tooth wart ring gap', { edge: 'bone', wart: 'body', ring: 'body', blank: 'eye', iris: 'eye', pupil: 'iris', tooth: 'bone' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.16, 0.26, 0.16), 0);
  if (dist() < 0.3) {
    // Swollen cheek, the brow and the nose with one nostril left.
    if (n > 0) {
      melt(tube(x, v, n, [-0.3, 0.42, 0.26, 0.08, -0.12, 0.5, 0.3, 0.08, 0.02, 0.34, 0.36, 0.08, -0.02, 0.2, 0.4, 0.085]), 0.1, 0);
      melt(egg(x + 0.62, v + 0.08, n - 0.18, 0.24, 0.16, 0.16), 0.12, 0);
      melt(tube(x, v, n, [-0.7, -0.36, 0.22, 0.05, -0.56, -0.1, 0.32, 0.06, -0.3, 0.05, 0.37, 0.07, 0.02, 0.05, 0.36, 0.06]), 0.06, 0);
      melt(tube(x, v, n, [-0.64, -0.36, 0.24, 0.06, -0.34, -0.46, 0.3, 0.07, 0.0, -0.46, 0.32, 0.07]), 0.08, 0);
    }
    const s = poly(x, v, sliceGap);
    sink(s, 0.05 + 0.04 * smooth(-0.85, -0.6, v), 1, 0.01);
    if (material() === 1) { if (s > -0.045) paint(-1, 2); swell(0.035 * noise(x * 9, v * 9, 3, 5)); }
    if (n > 0) {
      // On the skull: half a nose hole, a cheekbone and the socket the other eye looks out of.
      melt(egg(x - 0.22, v - 0.02, n - 0.22, 0.2, 0.09, 0.08), 0.08, 1);
      carve(egg(x - 0.07, v - 0.24, n - 0.3, 0.07, 0.11, 0.12), 0.02, 10);
      carve(egg(x - 0.4, v - 0.32, n - 0.3, 0.15, 0.17, 0.14), 0.03, 10);
      carve(ball(x + 0.1, v - 0.2, n - 0.46, 0.055), 0.02, 10);
      // Clenched teeth, running on into the bone.
      const m = v + 0.2 + 0.1 * x + 0.25 * (x + 0.1) ** 2;
      carve(max(rect(x + 0.08, m, 0.46, 0.17, 0.14), 0.24 - n), 0.02, 10);
      const t = every(x + 0.09, 7, 0.125), e = x > 0.04 ? 1 : 7, d = x > 0.04 ? 0.27 : 0.3;
      add(box(t, m - 0.085, n - d, 0.052, 0.068, 0.07, 0.035), e);
      add(box(t, m + 0.085, n - d, 0.052, 0.062, 0.07, 0.035), e);
      // The wide-awake eye in its ring.
      melt(ball(x + 0.55, v - 0.42, n - 0.18, 0.3), 0.08, 9);
      carve(egg(x + 0.55, v - 0.43, n - 0.44, 0.2, 0.18, 0.12), 0.03, 9);
      melt(hypot(disc(x + 0.55, v - 0.4, 0.26, 0.24), n - 0.37) - 0.07, 0.03, 9);
      add(ball(x + 0.55, v - 0.44, n - 0.3, 0.19), 3);
      paint(max(disc(x + 0.5, v - 0.44, 0.1), 0.4 - n), 5);
      paint(max(disc(x + 0.5, v - 0.44, 0.06), 0.4 - n), 6);
      // The other, white, squeezed between the cut and its bag.
      if (x > 0.42) {
        add(ball(x - 0.6, v - 0.32, n - 0.2, 0.19), 4);
        add(max(hypot(disc(x - 0.64, v - 0.29, 0.24, 0.24), n - 0.34) - 0.085, 0.51 - x), 9);
      }
    }
    for (let i = 0; i < sliceWarts.length; i += 3) raise(disc(x - sliceWarts[i], v - sliceWarts[i + 1], sliceWarts[i + 2]), 0.055, 8, 0.05);
  }
  return max(dist(), -z);
}, { name: 'Slice of Life: Collab w/ Maison of the West', step: 0.5, defaults: { gap: '#2c2226' } });

// --- Black Mage Caps: Mana Toad V1: Retired -----------------------------------------------------------
// The first of the toads: a squat one, its fat tongue bulging up out of a wide mouth, crystals growing down its nape.

const toadOneHead = [-0.46, 1.06, -0.48, 1.2, -0.14, 1.56, 0.16, 1.66, 0.5, 1.46, 0.76, 0.8, 0.1, 0.8, 0, 1.0];
const toadOneGems = [
  [0, 0.4, 1.66, 0.17, 0.3], [0.24, 0.44, 1.6, 0.16, 1.0], [-0.25, 0.44, 1.6, 0.16, 0.6], [0.12, 0.6, 1.6, 0.17, 0.1], [-0.13, 0.62, 1.58, 0.16, 1.2], [0.4, 0.6, 1.4, 0.15, 0.4], [-0.4, 0.6, 1.4, 0.15, 0.9],
  [0.26, 0.76, 1.38, 0.17, 0.8], [0, 0.82, 1.38, 0.17, 0.2], [-0.26, 0.78, 1.36, 0.16, 1.4], [0.14, 0.96, 1.12, 0.16, 0.5], [-0.14, 0.96, 1.12, 0.16, 1.1],
].map(([a, b, c, r, t]) => [a, b, c, r, cos(t), sin(t)]);

model('c4b78af5', 'Black Mage Caps', 'Mana Toad V1 - Retired', 'body belly tongue eye pupil gem mouth', { belly: 'body', eye: 'tongue', pupil: 'eye', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // A key gone soft, with a smooth panel of belly in front.
  add(cap(x, y, z, 0.8, 0.16, 0, 0.84), 0);
  if (y < -0.4) { const b = rect(x, z - 0.34, 0.5, 0.23, 0.12); if (b < 0) { swell(-0.02); paint(-1, 1); } }
  // Haunches, and forelegs down the front corners.
  melt(egg(ax - 0.88, y - 0.4, z - 0.42, 0.3, 0.44, 0.4), 0.04, 0);
  melt(limb(ax, y, z, 0.98, 0.3, 0.12, 1.02, -0.06, 0.1, 0.14, 0.11), 0.03, 0);
  melt(limb(ax, y, z, 0.72, -0.3, 0.74, 0.76, -0.74, 0.3, 0.17, 0.16), 0.04, 0);
  melt(limb(ax, y, z, 0.76, -0.78, 0.22, 0.74, -0.98, 0.1, 0.15, 0.1), 0.04, 0);
  if (z > 0.5) {
    // The jaw, filled out to the cheeks.
    melt(egg(x, y - 0.02, z - 0.66, 0.94, 0.84, 0.34), 0.12, 0);
    // Upper jaw and brow in one sloping block, blunt at the snout.
    const w = 0.55 + 0.1 * smooth(1.5, 1.0, z);
    melt(smax(poly(y, z, toadOneHead) - 0.04, ax - w, 0.2), 0.04, 0);
    if (y < 0.3) carve(egg(x, y + 0.42, z - 0.97, 0.68, 0.44, 0.12), 0.02, 6);
    // The lower lip, a thick roll from cheek to cheek.
    melt(tube(ax, y, z, [0, -0.78, 0.8, 0.115, 0.42, -0.72, 0.82, 0.12, 0.74, -0.44, 0.86, 0.12, 0.8, -0.05, 0.92, 0.1]), 0.03, 0);
    // Eyes high on the sides, in a ring of lid with a bag below.
    if (ax > 0.2 && z > 0.9) {
      const p = ax - 0.56, q = y + 0.12, r = z - 1.32, o = p * 0.66 - q * 0.52 + r * 0.54;
      melt(ball(p, q, r, 0.22), 0.06, 0);
      melt(tube(ax, y, z, [0.44, -0.46, 1.16, 0.05, 0.62, -0.28, 1.1, 0.06, 0.7, 0.0, 1.12, 0.06]), 0.04, 0);
      melt(hypot(hypot(p, q, r) - 0.23, o - 0.11) - 0.05, 0.02, 0);
      add(ball(p - 0.066, q + 0.052, r - 0.054, 0.165), 3);
      paint(ball(p - 0.17, q + 0.14, r - 0.15, 0.08), 4);
    }
    // The tongue: a drop standing on its tail.
    add(tube(x, y, z, [0.16, -0.4, 0.9, 0.1, 0.06, -0.6, 1.0, 0.16, -0.02, -0.72, 1.14, 0.245]), 2);
    if (y > 0 && hypot(x, y - 0.66, z - 1.38) - 0.68 < dist()) for (const [a, b, c, r, i, j] of toadOneGems) {
      const e = x - a, f = y - b, p = abs(e * i + f * j), g = abs(f * i - e * j), h = abs(z - c);
      if (p + g + h < r * 2 + 1.3 * dist()) add((max(p + 0.45 * g, g + 0.45 * h, h + 0.45 * p) - r) * 0.8, 5);
    }
  }
  return max(dist(), -z);
}, { name: 'Mana Toad V1: Retired', step: 0.65 });

// --- Black Mage Caps: Ahriman --------------------------------------------------------------------------
// One great eye under a sausage of a brow, a mouthful of fangs dribbling down the front, stubby horns, curled-up feet and folded wings.

const ahrimanFangs = [[-0.6, -0.13, 0.08, 0.27], [-0.35, -0.15, 0.07, 0.2], [-0.08, -0.16, 0.06, 0.17], [0.15, -0.16, 0.06, 0.17], [0.38, -0.15, 0.08, 0.27], [0.62, -0.13, 0.08, 0.22], [-0.46, -0.52, 0.06, -0.15], [-0.2, -0.54, 0.065, -0.18], [0.06, -0.54, 0.06, -0.16], [0.28, -0.54, 0.065, -0.17], [0.52, -0.52, 0.055, -0.13]];
const ahrimanDrool = [[-0.7, -0.44, -0.6, 0.1], [-0.46, -0.55, -0.72, 0.085], [-0.24, -0.6, -0.68, 0.08], [0.02, -0.6, -0.92, 0.09], [0.26, -0.6, -0.74, 0.08], [0.5, -0.55, -0.82, 0.09], [0.72, -0.44, -0.64, 0.1]];

model('b9f5a880', 'Black Mage Caps', 'Ahriman', 'body eye iris pupil tooth mouth goo foot wing', { goo: 'body', foot: 'body', wing: 'body', iris: 'eye', pupil: 'iris' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.14, 0.16, 0.18), 0);
  if (dist() < 0.45) {
    // Wings folded flat along the sides, ribs running back from the knuckle.
    if (ax > 0.6 && n < 0.3) {
      const e = y - 0.3, f = z - 1.0, a = atan2(-f, -e + 0.5), r = hypot(e, f);
      add(egg(ax - 0.9, y - 0.12, z - 0.5, 0.17, 0.78, 0.52) - 0.025 * sin(a * 9) * smooth(0.15, 0.5, r), 8);
      melt(ball(ax - 0.92, y - 0.42, z - 0.98, 0.14), 0.05, 0);
    }
    if (n > -0.2) {
      // Horns, cheeks and the folds between.
      melt(ball(ax - 0.76, v - 0.86, n - 0.14, 0.21), 0.04, 0);
      melt(tube(ax, v, n, [0.62, 0.66, 0.16, 0.1, 0.66, 0.36, 0.2, 0.13, 0.56, 0.12, 0.24, 0.1]), 0.05, 0);
      for (let i = 0; i < 3; i++) melt(limb(ax, v, n, 0.5 + 0.08 * i, 0.02 - 0.03 * i, 0.27 - 0.03 * i, 0.72 + 0.07 * i, 0.16 - 0.15 * i, 0.12, 0.05, 0.045), 0.025, 0);
    }
    if (n > 0) {
      carve(egg(x, v - 0.31, n - 0.3, 0.44, 0.38, 0.16), 0.04, 0);
      add(egg(x, v - 0.3, n - 0.18, 0.39, 0.35, 0.28), 1);
      if (material() === 1) { paint(disc(x, v - 0.29, 0.21, 0.2), 2); paint(disc(x, v - 0.29, 0.09), 3); }
      melt(tube(ax, v, n, [0, 0.02, 0.3, 0.045, 0.24, 0.05, 0.28, 0.045, 0.44, 0.18, 0.22, 0.045]), 0.04, 0);
      add(tube(ax, v, n, [0, 0.72, 0.32, 0.15, 0.28, 0.69, 0.32, 0.15, 0.49, 0.54, 0.26, 0.11]), 0);
      // The mouth, wider than the eye, and the lip that sags under it.
      melt(tube(ax, v, n, [0, -0.09, 0.28, 0.07, 0.4, -0.06, 0.28, 0.07, 0.74, -0.08, 0.18, 0.07]), 0.04, 0);
      carve(max(rect(x, v + 0.32, 0.7, 0.19, 0.16), 0.08 - n), 0.03, 5);
      melt(tube(ax, v, n, [0, -0.6, 0.24, 0.09, 0.45, -0.56, 0.22, 0.09, 0.76, -0.4, 0.14, 0.08]), 0.04, 0);
      for (const [a, b, r, l] of ahrimanFangs) add(limb(x, v, n, a, b, 0.25, a, b - l, 0.32, r, 0.018), 4);
      for (const [a, b, c, r] of ahrimanDrool) add(tube(x, v, n, [a, b, 0.27, r, a + 0.02, (b + c) / 2, 0.29, r * 0.62, a + 0.02, c, 0.27, r * 0.85]), 6);
      // Feet curled up under the chin.
      const p = ax - 0.56, q = v + 0.9;
      add(egg(p, q, n - 0.06, 0.34, 0.19, 0.2) - 0.022 * sin(hypot(p - 0.1, q * 1.7) * 26), 7);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { tooth: '#f4f0e6', mouth: '#2a1624' } });

// --- KB Keycraft: Xelena -------------------------------------------------------------------------------
// A girl with huge round eyes and a pointed chin, a peaked tiara over her brow and long hair down both sides of the key.

const xelenaFace = [-0.5, 0.86, 0.5, 0.8, 0.68, 0.45, 0.68, 0.05, 0.55, -0.22, 0.3, -0.48, 0.1, -0.64, 0, -0.67, -0.5, -0.67];

model('be92290a', 'KB Keycraft', 'Xelena', 'body skin hair tiara jewel eye iris pupil brow lip collar gem', { tiara: 'body', collar: 'body', gem: 'jewel', brow: 'hair', lip: 'skin', iris: 'eye', pupil: 'iris' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.12, 0.12, 0.2), 0);
  // Blunt corners at the back.
  add(box(ax - 0.74, y - 0.68, z - 0.92, 0.18, 0.18, 0.3, 0.09), 0);
  if (dist() > 0.75) return dist() - 0.45;
  // Hair, combed from the crown down past the cheeks in long locks.
  const lock = 0.03 * sin((ax + 0.1 * v * v) * 34 + sin(v * 3));
  melt(tube(ax, v, n, [0.3, 0.82, 0.12, 0.22, 0.68, 0.62, 0.1, 0.2, 0.84, 0.15, 0.1, 0.18, 0.83, -0.3, 0.1, 0.17, 0.7, -0.62, 0.14, 0.12]) - lock, 0.05, 2);
  if (v < -0.3 && n > -0.2) {
    // Shoulders, a stiff collar and the stone that closes it.
    add(box(ax - 0.7, v + 0.86, n - 0.06, 0.25, 0.12, 0.17, 0.07), 0);
    add(smax(max(ax * 0.62 - v - 1.14, ax - 0.55), abs(n - 0.12) - 0.13, 0.05), 10);
    add(tube(ax, v, n, [0.58, -0.58, 0.18, 0.06, 0.32, -0.74, 0.26, 0.065, 0.08, -0.92, 0.28, 0.06]), 10);
    add(ball(x, v + 0.93, n - 0.26, 0.13), 11);
  }
  if (n > -0.1) {
    // The face, pointed at the chin.
    add(smax(poly(ax, v, xelenaFace) - 0.03, n - 0.5 + 0.3 * x * x + 0.1 * v * v, 0.16), 1);
    if (n > 0.2) {
      melt(limb(x, v, n, 0, 0.2, 0.44, 0, -0.01, 0.5, 0.03, 0.055), 0.08, 1);
      carve(egg(ax - 0.36, v - 0.2, n - 0.53, 0.23, 0.22, 0.09), 0.04, 1);
      add(egg(ax - 0.36, v - 0.2, n - 0.38, 0.2, 0.2, 0.11), 5);
      if (material() === 5) { paint(disc(ax - 0.35, v - 0.2, 0.125), 6); paint(disc(ax - 0.35, v - 0.2, 0.055), 7); }
      add(tube(ax, v, n, [0.16, 0.45, 0.48, 0.032, 0.36, 0.52, 0.45, 0.045, 0.58, 0.42, 0.36, 0.03]), 8);
      // A small smile, higher on one side.
      add(tube(x, v, n, [-0.17, -0.18, 0.47, 0.022, -0.02, -0.25, 0.49, 0.034, 0.12, -0.23, 0.48, 0.032, 0.22, -0.15, 0.46, 0.022]), 9);
    }
    // Tiara: a band over the brow, broken by a peak with a diamond hanging in it.
    if (v > 0.2) {
      add(tube(ax, v, n, [0.12, 0.74, 0.48, 0.075, 0.36, 0.74, 0.42, 0.08, 0.6, 0.6, 0.3, 0.08, 0.72, 0.42, 0.22, 0.06]), 3);
      add(tube(ax, v, n, [0, 1.06, 0.34, 0.08, 0.15, 0.8, 0.48, 0.075, 0.11, 0.7, 0.52, 0.06, 0, 0.6, 0.53, 0.065]), 3);
      add(egg(x, v - 0.83, n - 0.46, 0.08, 0.11, 0.08), 4);
      add(egg(ax - 0.3, v - 0.88, n - 0.36, 0.13, 0.08, 0.08), 4);
    }
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- KB Keycraft: Mutato -------------------------------------------------------------------------------
// A potato gone wrong: a lopsided skull of a face with odd eyes and a stalk on top, grinning out of a knot of roots.

// Its teeth: how far across, how far below the lip, half their width.
const mutatoTeeth = [[-0.24, 0.04, 0.062], [-0.02, 0.05, 0.068], [0.2, 0.04, 0.06], [0.4, 0.02, 0.055]];
const mutatoFace = [-0.4, 0.78, 0, 0.7, 0.16, 0.82, 0.42, 0.82, 0.62, 0.6, 0.68, 0.25, 0.58, -0.15, 0.38, -0.52, 0.15, -0.78, 0, -0.82, -0.4, -0.82];

model('48582dd0', 'KB Keycraft', 'Mutato', 'body face stem eye pupil nose tooth hand knot', { stem: 'body', hand: 'body', knot: 'body', nose: 'face', pupil: 'eye', tooth: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, p = x * 0.921 + v * 0.389, q = v * 0.921 - x * 0.389;
  begin();
  // Roots wound round the head like a hood.
  add(wedge(x, y, z, 0.88, 0.26, 1.06, 0.06, 0.24), 0);
  if (dist() > 0.95) return dist() - 0.65;
  const f = poly(abs(p), q, mutatoFace);
  if (dist() < 0.15) swell(0.05 * sin(f * 26 + 3 * atan2(q, p) + 4 * noise(x * 2, y * 2, z * 2, 3)) * smooth(-0.1, 0.2, z));
  melt(hypot(max(0, f - 0.08), n - 0.16) - 0.15 - 0.02 * sin(atan2(q, p) * 9 + f * 20), 0.08, 0);
  // The knot at one corner, and two gnarled hands.
  const g = x - 0.72, h = v - 0.7;
  melt(egg(g, h, n - 0.16, 0.27, 0.27, 0.27) - 0.028 * sin(hypot(g, h) * 30 - atan2(h, g)), 0.04, 8);
  if (v < 0) {
    melt(egg(x + 0.78, v + 0.46, n - 0.12, 0.22, 0.28, 0.2), 0.05, 7);
    for (let i = 0; i < 3; i++) melt(limb(x, v, n, -0.86 + 0.15 * i, -0.52, 0.2, -0.9 + 0.2 * i, -0.76 - 0.05 * i, 0.16, 0.12, 0.11), 0.03, 7);
    melt(egg(x - 0.76, v + 0.7, n - 0.1, 0.22, 0.2, 0.18), 0.05, 7);
    for (let i = 0; i < 2; i++) melt(limb(x, v, n, 0.68 + 0.16 * i, -0.7, 0.18, 0.66 + 0.22 * i, -0.86, 0.1, 0.11, 0.1), 0.03, 7);
  }
  if (n > -0.1) {
    add(smax(f - 0.03, n - 0.54 + 0.32 * p * p + 0.14 * q * q, 0.18), 1);
    if (n > 0.15) {
      // Dent where the stalk grows, sunken sockets, a brow over each eye.
      carve(egg(p, q - 0.8, n - 0.46, 0.1, 0.18, 0.16), 0.1, 1);
      melt(tube(p, q, n, [-0.56, 0.16, 0.38, 0.045, -0.46, 0.27, 0.42, 0.05, -0.3, 0.31, 0.46, 0.05, -0.12, 0.27, 0.49, 0.04]), 0.09, 1);
      melt(tube(p, q, n, [0.14, 0.34, 0.49, 0.04, 0.3, 0.42, 0.46, 0.055, 0.48, 0.4, 0.41, 0.055, 0.62, 0.26, 0.36, 0.045]), 0.09, 1);
      carve(egg(p + 0.31, q - 0.09, n - 0.56, 0.19, 0.17, 0.14), 0.05, 1);
      carve(egg(p - 0.38, q - 0.14, n - 0.54, 0.23, 0.23, 0.16), 0.05, 1);
      add(egg(p + 0.31, q - 0.09, n - 0.41, 0.16, 0.145, 0.11), 3);
      add(egg(p - 0.38, q - 0.14, n - 0.37, 0.22, 0.22, 0.14), 3);
      if (material() === 3) paint(min(disc(p + 0.3, q - 0.09, 0.07), disc(p - 0.37, q - 0.14, 0.09)), 4);
      // What is left of a nose.
      melt(egg(p - 0.02, q + 0.08, n - 0.52, 0.14, 0.14, 0.07), 0.05, 5);
      carve(egg(abs(p - 0.02) - 0.055, q + 0.1, n - 0.6, 0.035, 0.08, 0.08), 0.02, 5);
      // The grin, climbing to one side, with four loose teeth.
      const e = p - 0.05, m = q + 0.45 - 0.85 * e * e;
      melt(hypot(m - 0.07, n - 0.48 + 0.45 * e * e, max(0, abs(e) - 0.46)) - 0.055, 0.05, 1);
      melt(hypot(m + 0.1, n - 0.45 + 0.45 * e * e, max(0, abs(e) - 0.3)) - 0.05, 0.08, 1);
      carve(max(abs(m - 0.01) - 0.022, abs(e) - 0.5, 0.42 - n), 0.02, 1);
      for (const [a, b, c] of mutatoTeeth) add(box(p - a, m + b, n - 0.48 + 0.5 * e * e, c, 0.062, 0.075, 0.02), 6);
    }
  }
  // The stalk leans back over the forehead and is cut off flat.
  add(smax(tube(p, q, n, [0.02, 0.62, 0.44, 0.06, 0, 0.8, 0.58, 0.09, -0.05, 1.0, 0.7, 0.11, -0.16, 1.24, 0.78, 0.17]), 0.84 * q + 0.54 * n - 1.36, 0.03), 2);
  return max(dist(), -z);
}, { step: 0.6 });

// --- Amano Studio: Husk --------------------------------------------------------------------------------
// A scowling skull wrapped in old cloth: slanted sockets, a split brow, two rows of teeth and pairs of fangs that point up
// from the lower jaw.

model('526ba179', 'Amano Studio', 'Husk', 'body skull socket tooth fang eye', { skull: 'body', tooth: 'skull', fang: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.22, 0.2, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // Folds of cloth hang down the sides and gather over the forehead.
  if (dist() < 0.1) swell(0.035 * sin(atan2(ax - 0.1, n + 0.5) * 17 + 1.6 * sin(v * 2.4) + 2 * noise(x * 2, v * 2, n * 2, 5)) * smooth(0.4, 0.75, max(ax, v * 0.8)));
  if (n > -0.25) {
    melt(egg(x, v - 0.36, n - 0.1, 0.84, 0.58, 0.36), 0.08, 1);
    melt(egg(x, v + 0.4, n - 0.06, 0.62, 0.52, 0.42), 0.14, 1);
    // Heavy brows split by a crease, cheekbones, a short nose bridge.
    melt(tube(ax, v, n, [0.07, 0.34, 0.54, 0.07, 0.3, 0.56, 0.5, 0.09, 0.62, 0.66, 0.34, 0.09, 0.82, 0.46, 0.2, 0.06]), 0.1, 1);
    carve(tube(x, v, n, [0, 0.42, 0.66, 0.03, 0.06, 0.92, 0.42, 0.05]), 0.09, 1);
    melt(tube(ax, v, n, [0.18, 0.1, 0.46, 0.07, 0.46, 0.04, 0.42, 0.1, 0.78, 0.2, 0.24, 0.09]), 0.1, 1);
    const p = (ax - 0.42) * 0.95 + (v - 0.33) * 0.3, q = (v - 0.33) * 0.95 - (ax - 0.42) * 0.3;
    carve(egg(p, q, n - 0.48, 0.28, 0.165, 0.26), 0.04, 5);
    melt(limb(x, v, n, 0, 0.32, 0.48, 0, 0.1, 0.54, 0.05, 0.08), 0.06, 1);
    carve(max(poly(ax, v, [0, 0.16, 0.05, 0.1, 0.13, -0.14, 0.05, -0.16, 0, -0.06]), 0.4 - n), 0.03, 2);
    // Hollow cheeks behind the teeth.
    carve(egg(ax - 0.56, v + 0.18, n - 0.5, 0.15, 0.14, 0.16), 0.1, 1);
    // Teeth: small ones above, long uneven ones below, with only dark gaps between them.
    if (v < -0.1) {
      const i = round(x / 0.12), j = round(x / 0.14 - 0.5) + 0.5, f = n + 0.5 * x * x;
      carve(max(rect(x, v + 0.44, 0.37, 0.22, 0.12), 0.4 - f), 0.03, 2);
      if (abs(i) < 4) add(box(x - i * 0.12, v + 0.27 + 0.03 * sin(i * 5), f - 0.42, 0.052, 0.1, 0.1, 0.04), 3);
      if (abs(j) < 3) add(box(x - j * 0.14, v + 0.56 + 0.045 * sin(j * 7), f - 0.42, 0.058, 0.145, 0.12, 0.05), 3);
    }
    add(tube(ax, v, n, [0.45, -0.74, 0.32, 0.08, 0.46, -0.54, 0.46, 0.085, 0.42, -0.26, 0.52, 0.025]), 4);
    add(tube(ax, v, n, [0.66, -0.76, 0.24, 0.1, 0.7, -0.5, 0.4, 0.12, 0.66, -0.04, 0.46, 0.025]), 4);
  }
  return dist();
}, { step: 0.6, defaults: { socket: '#1d1715', eye: '#1d1715' } });

// --- Amano Studio: Toppy -------------------------------------------------------------------------------
// A clear key over a colored one, with a picture between them: a child in a fur hood waving with both arms and one boot
// kicked out.

const toppyInk = (d, m) => { paint(d - 0.042, 2); paint(d, m); };

model('e3943c97', 'Amano Studio', 'Toppy', 'body top line fur skin coat trim boot glass', { top: 'body', trim: 'fur', boot: 'coat', glass: 'top' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.05, 1.1), 0);
  if (dist() > 0.1) return dist();
  paint(0.68 - z, 1);
  if (z < 0.9) return dist();
  paint(0.03 - rect(x, y - 0.05, 0.72, 0.72, 0.12), 8);
  const p = x * 0.94, q = (y - 0.02) * 0.94;
  // One boot planted, one kicked out to the side.
  toppyInk(min(rect(p - 0.02, q + 0.53, 0.075, 0.12, 0.02), rect(p + 0.02, q + 0.62, 0.12, 0.035, 0.02)), 7);
  toppyInk(min(line(p, q, 0.2, -0.46, 0.27, -0.55, 0.06), line(p, q, 0.27, -0.55, 0.38, -0.5, 0.045)), 7);
  // Coat, with its front strip, and the fur hem.
  toppyInk(line(p, q, -0.2, -0.16, -0.42, 0.02, 0.07), 5);
  toppyInk(line(p, q, 0.24, -0.16, 0.43, 0.08, 0.07), 5);
  toppyInk(poly(p, q, [-0.22, -0.08, 0.26, -0.08, 0.27, -0.4, -0.14, -0.4]), 5);
  paint(rect(p - 0.06, q + 0.22, 0.028, 0.1), 6);
  toppyInk(line(p, q, -0.13, -0.43, 0.29, -0.38, 0.05), 6);
  toppyInk(disc(p + 0.5, q - 0.09, 0.075), 4);
  toppyInk(disc(p - 0.49, q - 0.17, 0.075), 4);
  // Hood, a scalloped ring of fur, and the face in it.
  const a = atan2(q - 0.24, p + 0.02), h = disc(p + 0.02, q - 0.24, 0.44, 0.36) - 0.055 * abs(sin(a * 5 + 0.4));
  toppyInk(h, 3);
  const f = min(disc(p - 0.0, q - 0.25, 0.27, 0.2), disc(abs(p) - 0.12, q - 0.14, 0.13, 0.12));
  paint(f - 0.035, 2);
  paint(f, 4);
  paint(line(abs(p - 0.0), q, 0.09, 0.3, 0.16, 0.29, 0.02), 2);
  paint(max(abs(hypot(p, q - 0.28) - 0.13) - 0.02, q - 0.2), 2);
  return dist();
}, { step: 0.8, defaults: { line: '#1b1a1e' } });

// --- Amano Studio: Puppeteer ---------------------------------------------------------------------------
// A tall smooth key with two broken hands in relief on top, and strings running down its sides.

const puppeteerSign = [
  // The left hand: a leaf at the edge, the arm to the back, two fingers, and the broad bar in front.
  [-0.7, 0.12, -0.6, 0.0, -0.47, 0.14, -0.54, 0.29, -0.66, 0.26],
  [-0.72, -0.33, -0.12, 0.03, -0.12, -0.22, -0.44, -0.46],
  // The right hand: the bar slanting out to the edge, and a leaf behind it.
  [0.05, -0.12, 0.14, 0.03, 0.68, -0.06, 0.64, -0.27, 0.26, -0.24],
  [0.42, 0.24, 0.5, 0.24, 0.69, 0.4, 0.44, 0.46, 0.36, 0.44],
];
const puppeteerLines = [
  [-0.56, 0.2, -0.2, 0.44, 0.045], [-0.2, 0.44, -0.2, 0.72, 0.045], [-0.58, 0.06, -0.52, -0.12, 0.035],
  [-0.52, 0.02, -0.42, 0.13, 0.028], [-0.5, -0.06, -0.26, 0.09, 0.032],
  [-0.17, -0.22, -0.08, -0.38, 0.035], [-0.08, -0.38, 0.1, -0.42, 0.035], [0.1, -0.42, 0.22, -0.28, 0.03], [0.1, -0.42, 0.4, -0.34, 0.035],
  [0.5, -0.06, 0.48, 0.28, 0.04], [0.42, 0.42, 0.28, 0.55, 0.045], [0.28, 0.55, 0.3, 0.76, 0.045],
];

model('19cb51b7', 'Amano Studio', 'Puppeteer', 'body sign string', { string: 'sign' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.67, 0.06, 0.0, 1.2), 0);
  if (dist() > 0.14) return dist() - 0.08;
  const w = y - 0.04, a = x * 1.07, b = w * 1.07;
  if (z > 1.0) {
    let d = 9;
    for (const p of puppeteerSign) d = min(d, poly(a, b, p));
    for (const [p, q, c, e, r] of puppeteerLines) d = min(d, line(a, b, p, q, c, e, r));
    add(slab(d, z, 1.1, 1.285, 0.025), 1);
  }
  // Three strings start on top and run down the front, two run down the right side, one down the left.
  if (y < -0.3 && z > 0.14) paint(max(abs(abs(x) < 0.2 ? x : abs(x) - 0.4) - 0.038, y + 0.47), 2);
  if (abs(x) > abs(w) && z > 0.14 && z < 1.08) paint(x > 0 ? abs(abs(w - 0.03) - 0.3) - 0.035 : abs(w) - 0.035, 2);
  return dist();
}, { step: 0.7 });

// --- ARKEYS: ST-03, DV-03, GT-03 and ST-02 -------------------------------------------------------------
// Helmets that lie on their backs on a block of panels and pipes, looking up at the typist.

const arkeysBlock = (x, y, z, m) => {
  add(smax(cap(x, y, z, 0.93, 0.02, 0, 1.12), (z - 0.6) * C - y * S - 0.02, 0.05), m);
  if (dist() > 0.12) return;
  // Raised plates of uneven length, in rows.
  const top = z > 1.05 || (z - 0.6) * C - y * S > -0.04, p = abs(x) > abs(y) && !top ? y : x, q = top ? y : z, j = floor(q * 5.2 + 0.3), k = p * 2.6 + 0.37 * j, i = floor(k);
  const e = max(abs(k - i - 0.5) * 2 - 0.84, (abs(q * 5.2 + 0.3 - j - 0.5) * 2 - 0.7) * 0.6);
  swell(0.055 * (0.35 + noise(i * 5.7, j * 3.9, 1, 4)) * smooth(0.12, -0.08, e));
};

const trooperLens = [0.1, 0.42, 0.66, 0.46, 0.64, 0.22, 0.44, 0.08, 0.17, 0.24];

/** The white helmet: brim is how far the edge over the eyes stands out, jaw how wide the cheek tubes sit. */
const trooperHelmet = (x, y, z, brim, jaw) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysBlock(x, y, z, 1);
  if (n < -0.5) return dist();
  // Dome, face, and the tubes that run down the cheeks.
  add(egg(x, v - 0.52, n - 0.04, 0.75, 0.6, 0.7), 0);
  melt(egg(x, v + 0.02, n - 0.02, 0.76, 0.66, 0.6), 0.05, 0);
  melt(limb(ax, v, n, 0.74, 0.32, 0.0, 0.77, 0.02, 0.0, 0.09, 0.12), 0.04, 0);
  melt(tube(ax, v, n, [jaw - 0.08, 0.0, 0.12, 0.13, jaw, -0.3, 0.2, 0.2, jaw - 0.04, -0.56, 0.28, 0.2, 0.56, -0.8, 0.42, 0.2]), 0.07, 0);
  if (n > 0) {
    // One broad plate from the brow to the round filters, folded along the middle.
    melt(limb(x, v, n, 0, 0.3, 0.44, 0, -0.1, 0.58, 0.14, 0.15), 0.14, 0);
    melt(egg(ax - 0.34, v + 0.06, n - 0.3, 0.32, 0.26, 0.28), 0.12, 0);
    melt(egg(ax - 0.3, v + 0.5, n - 0.3, 0.44, 0.38, 0.36), 0.14, 0);
    melt(limb(x, v, n, 0, -0.24, 0.52, 0, -0.44, 0.56, 0.15, 0.14), 0.12, 0);
    sink(poly(ax, v, trooperLens), 0.05, 2, 0.02);
    // The frown, with teeth in it.
    const m = min(line(ax, v, 0, -0.15, 0.12, -0.17, 0.052), line(ax, v, 0.12, -0.17, 0.34, -0.34, 0.052), line(ax, v, 0.34, -0.34, 0.55, -0.44, 0.04));
    sink(max(m, 0.024 - abs(abs(ax - 0.19) - 0.09), 0.045 - ax), 0.07, 4, 0.02);
    // Filters and the dark cone between them.
    add(limb(ax, v, n, 0.46, -0.84, 0.5, 0.47, -0.88, 0.72, 0.225, 0.2), 0);
    carve(max(hypot(ax - 0.47, v + 0.87) - 0.125, 0.78 - n), 0.03, 6);
    add(ball(ax - 0.47, v + 0.87, n - 0.78, 0.07), 6);
    const g = poly(ax, v, [0, -0.52, 0.09, -0.56, 0.25, -1.04, 0.25, -1.3, 0, -1.3]);
    if (g < 0.1) {
      carve(max(g, 0.3 - n), 0.05, 4);
      add(egg(x, v + 0.82, n - 0.24, 0.23, 0.26, 0.2 + 0.014 * sin(x * 52)), 4);
    }
  }
  // The dark band under the brim, dipping in the middle.
  const h = v - 0.47 - 0.16 * x * x;
  add(smax(egg(x, v - 0.52, n - 0.04, 0.765, 0.615, 0.725), abs(h) - 0.05, 0.02), 3);
  add(smax(egg(x, v - 0.52, n - 0.04, 0.755 + brim, 0.605 + brim, 0.71 + brim), abs(h - 0.1) - 0.05, 0.05), 0);
  // Vents on the tubes and the dark patches at the temples.
  if (n > 0) {
    paint(max(abs(ax - jaw + 0.06) - 0.085, abs(every(v + 0.4 + 0.25 * (ax - jaw), 5, 0.075)) - 0.02), 5);
    paint(poly(ax, v, [0.62, 0.06, 0.74, 0.1, 0.74, -0.16, 0.66, -0.2]), 5);
  }
  return dist();
};

model('8a27419d', 'ARKEYS', 'ST-03', 'body base eye band mouth vent filter', { base: 'body', band: 'body', mouth: 'body', vent: 'body', filter: 'mouth' }, (x, y, z) => trooperHelmet(x, y, z, 0.045, 0.85), { step: 0.6 });

const vaderBell = (v) => (v > 0.3 ? 0.86 : 0.86 + 0.25 * smooth(0.3, -1.0, v) + 0.03 * sin((0.3 - v) * 2.4));
const vaderOpening = [0, 0.22, 0.3, 0.29, 0.58, 0.2, 0.72, -0.08, 0.92, -1.2, 0, -1.2];

model('f2eec284', 'ARKEYS', 'DV-03', 'body base face eye grille hollow', { base: 'body', face: 'body', grille: 'face', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysBlock(x, y, z, 1);
  if (n < -0.55) return dist();
  // The bell: a dome that runs down into a flaring skirt, open at the front.
  let h = egg(x, v - 0.3, n - 0.0, 0.85, 0.8, 0.8);
  h = smin(h, smax(smax(ax - vaderBell(v), smax(v - 0.4, -1.02 - v, 0.05), 0.06), abs(n - 0.02) - 0.42, 0.24), 0.14);
  const o = poly(ax, v, vaderOpening);
  h = smax(h, -max(o, 0.05 - n), 0.04);
  add(h, 0);
  if (n > 0 && o < 0.03 && n < 0.1) paint(-1, 5);
  if (n > 0) {
    if (v > 0.2) { raise(max(ax - 0.11, 0.26 - v), 0.07, 0, 0.02); carve(max(abs(ax - 0.135) - 0.02, 0.3 - v, 0.2 - n), 0.02, 0); };
    // Mask: bulging lenses, a nose, and the edges of the grille running out to the cheeks.
    add(egg(x, v + 0.32, n - 0.02, 0.68, 0.68, 0.42), 2);
    melt(egg(ax - 0.4, v + 0.24, n - 0.3, 0.24, 0.24, 0.18), 0.08, 2);
    melt(tube(x, v, n, [0, 0.26, 0.42, 0.08, 0, 0.0, 0.54, 0.09, 0, -0.18, 0.66, 0.11]), 0.06, 2);
    carve(egg(ax - 0.36, v + 0.0, n - 0.48, 0.24, 0.21, 0.14), 0.04, 5);
    add(egg(ax - 0.36, v + 0.01, n - 0.36, 0.21, 0.175, 0.11), 3);
    melt(limb(ax, v, n, 0.03, -0.2, 0.66, 0.5, -0.76, 0.48, 0.08, 0.06), 0.04, 2);
    const g = poly(ax, v, [0, -0.27, 0.05, -0.27, 0.42, -0.75, 0, -0.75]);
    if (g < 0.1) {
      carve(max(g, 0.36 - n), 0.02, 5);
      add(max(g, abs(every(x, 7, 0.112)) - 0.027, abs(n - 0.46 - 0.12 * (v + 0.75)) - 0.08), 4);
    }
    add(limb(x, v, n, -0.46, -0.79, 0.44, 0.46, -0.79, 0.44, 0.05), 2);
    // Chin with its mesh, and the two tusks that end in balls.
    add(egg(x, v + 0.93, n - 0.26, 0.44, 0.14, 0.2), 2);
    if (dist() < 0.04 && v < -0.84 && ax < 0.4) swell(0.02 * sin(x * 38) * sin(v * 38));
    add(limb(ax, v, n, 0.72, -0.28, 0.32, 0.59, -0.74, 0.46, 0.05, 0.05), 2);
    add(ball(ax - 0.57, v + 0.8, n - 0.46, 0.09), 2);
  }
  return dist();
}, { step: 0.6, defaults: { hollow: '#141317' } });

model('1f4770df', 'ARKEYS', 'GT-03', 'body base skull socket hole stud cord strap tooth', { base: 'body', skull: 'body', socket: 'hole', tooth: 'skull', cord: 'base', strap: 'cord', stud: 'base' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysBlock(x, y, z, 1);
  if (n < -0.55) return dist();
  // What is left of a trooper's helmet: the dome broken away, the tubes and filters still there.
  add(egg(x, v - 0.2, n - 0.0, 0.8, 0.9, 0.6), 0);
  melt(tube(ax, v, n, [0.74, 0.06, 0.04, 0.12, 0.8, -0.26, 0.14, 0.19, 0.76, -0.52, 0.28, 0.2, 0.44, -0.84, 0.46, 0.2]), 0.08, 0);
  melt(ball(ax - 0.78, v - 0.08, n - 0.06, 0.13), 0.03, 0);
  if (n > -0.1) {
    const o = smin(disc(x, v - 0.36, 0.56, 0.6), disc(x, v + 0.24, 0.42, 0.42), 0.1), a = atan2(v - 0.2, x), r = noise(cos(a) * 4 + 5, sin(a) * 4 + 5, 1, 9);
    carve(max(o, 0.04 - n), 0.04, 4);
    // The broken edge, crumpled in lumps.
    if (abs(o) < 0.3) melt(hypot(o - 0.05, n - 0.42 + 0.12 * smooth(0.5, 1, v)) - 0.05 - 0.09 * r - 0.012 * sin(a * 17 + 9 * r), 0.05, 0);
    if (o < 0.12) {
      // Skull: high forehead, round sockets, a nose hole and a full set of teeth.
      add(egg(x, v - 0.42, n - 0.16, 0.5, 0.52, 0.42), 2);
      melt(egg(ax - 0.33, v - 0.04, n - 0.3, 0.17, 0.14, 0.2), 0.06, 2);
      melt(box(x, v + 0.24, n - 0.3, 0.26, 0.3, 0.2, 0.12), 0.08, 2);
      melt(limb(ax, v, n, 0.08, 0.42, 0.54, 0.4, 0.42, 0.42, 0.05, 0.05), 0.06, 2);
      carve(egg(ax - 0.245, v - 0.24, n - 0.56, 0.18, 0.165, 0.26), 0.03, 3);
      carve(max(poly(ax, v, [0, 0.12, 0.09, -0.08, 0.03, -0.1, 0, -0.05]), 0.42 - n), 0.02, 3);
      const t = every(x, 6, 0.082), b = -0.31;
      if (v < -0.1 && v > -0.55) { carve(max(rect(x, v - b, 0.26, 0.17, 0.05), 0.46 - n), 0.02, 3); add(box(t, abs(v - b) - 0.075, n - 0.46, 0.034, 0.068, 0.06, 0.02), 8); }
    }
    // Filters with a stud in them, and the bundle of cords between.
    add(limb(ax, v, n, 0.4, -0.84, 0.42, 0.41, -0.88, 0.68, 0.2, 0.18), 0);
    carve(max(hypot(ax - 0.41, v + 0.87) - 0.125, 0.7 - n), 0.03, 4);
    add(ball(ax - 0.41, v + 0.87, n - 0.7, 0.07), 5);
    add(egg(x, v + 0.82, n - 0.42, 0.19, 0.32, 0.26), 6);
    if (dist() < 0.05 && material() === 6) swell(0.022 * sin(x * 42 + 2 * v));
    melt(ball(ax - 0.12, v + 0.52, n - 0.62, 0.09), 0.05, 0);
    paint(max(abs(ax - 0.72) - 0.12, abs(v - 0.38) - 0.05), 7);
    if (n > 0) paint(max(abs(ax - 0.76) - 0.07, abs(every(v + 0.42, 5, 0.07)) - 0.018), 4);
  }
  return dist();
}, { step: 0.55, defaults: { hole: '#1c1614' } });

model('fd20710b', 'ARKEYS', 'ST-02', 'body base eye band mouth vent filter', { base: 'body', band: 'body', mouth: 'body', vent: 'body', filter: 'mouth' }, (x, y, z) => trooperHelmet(x, y, z, 0.012, 0.8), { step: 0.6 });

// --- Bludgeoned Kaps: Kevin ----------------------------------------------------------------------------
// A wrinkled little beast: two enormous eyes in rolled rims, a tiny muzzle squeezed in below them, and blunt ears that
// poke out of sleeves of skin.

model('728d2381', 'Bludgeoned Kaps', 'Kevin', 'body rim eye ear muzzle nose crown', { rim: 'body', nose: 'muzzle', crown: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.16, 0.3, 0.24), 0);
  if (dist() > 0.8) return dist() - 0.4;
  const e = hypot(ax - 0.45, v + 0.1), u = hypot(ax - 0.54, v - 0.74);
  if (dist() < 0.1) {
    // Loose skin: rings of wrinkles under the eyes and round the ears.
    swell(0.022 * sin(min(e * 34, 40) + 2 * noise(x * 3, v * 3, n * 3, 2)) * smooth(0.36, 0.46, e) * smooth(0.95, 0.6, e));
    swell(0.02 * sin(u * 30 + 2 * noise(x * 3, y * 3, z * 3, 6)) * smooth(0.6, 0.3, u));
    paint(max(0.2 - v + 0.12 * sin(x * 9), -n - 0.2), 6);
  }
  // Sleeves and ears.
  melt(limb(ax, v, n, 0.52, 0.62, 0.12, 0.55, 0.78, 0.34, 0.27, 0.21), 0.12, 6);
  add(tube(ax, v, n, [0.55, 0.78, 0.34, 0.18, 0.58, 0.98, 0.5, 0.155, 0.61, 1.13, 0.6, 0.085]), 3);
  melt(hypot(hypot(ax - 0.55, (v - 0.8) * 0.8 - (n - 0.36) * 0.6) - 0.19, (v - 0.8) * 0.6 + (n - 0.36) * 0.8) - 0.055, 0.03, 6);
  if (n > 0) {
    // Folds that fall between the ears towards the nose.
    melt(tube(ax, v, n, [0.0, 0.56, 0.34, 0.05, 0.12, 0.42, 0.4, 0.05, 0.3, 0.38, 0.38, 0.04]), 0.06, 6);
    // Eyes.
    melt(egg(ax - 0.45, v + 0.1, n - 0.28, 0.48, 0.45, 0.2), 0.08, 1);
    melt(ring(ax - 0.45, v + 0.1, n - 0.44, 0.365, 0.055), 0.03, 1);
    carve(egg(ax - 0.45, v + 0.1, n - 0.54, 0.33, 0.32, 0.14), 0.02, 1);
    add(egg(ax - 0.45, v + 0.1, n - 0.38, 0.31, 0.3, 0.15), 2);
    // Muzzle: two round lips and a nose.
    melt(egg(x, v + 0.52, n - 0.32, 0.28, 0.22, 0.18), 0.06, 0);
    add(egg(ax - 0.1, v + 0.57, n - 0.52, 0.13, 0.125, 0.12), 4);
    add(egg(x, v + 0.42, n - 0.56, 0.115, 0.08, 0.1), 5);
  }
  return dist();
}, { step: 0.6 });

// --- Bludgeoned Kaps: Blanks ---------------------------------------------------------------------------
// The maker's bare key: crisp edges and an uneven thumb dent on top.

model('1e2a4fc1', 'Bludgeoned Kaps', 'Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.04, 0.03, 1.08), 0);
  carve(smax(rect(x - 0.02, y - 0.06, 0.52, 0.5, 0.24), 0.99 + 0.07 * noise(x * 3, y * 3, 1, 3) - z, 0.12), 0.1, 0);
  return dist();
}, { step: 0.8 });

// --- Bludgeoned Kaps: Dante v2 -------------------------------------------------------------------------
// Dante again, older and sorrier: a smooth block with the face pushed out of the middle, worried brows over tired eyes,
// a fat nose, full lips turned down, and two horns in cuffs of skin.

model('36728b40', 'Bludgeoned Kaps', 'Dante v2', 'body eye horn mouth', { eye: 'body', horn: 'body', mouth: 'body' }, (X, y, z) => {
  const Z = z - 0.6, V = y * C + Z * S, n = Z * C - y * S, x = (X + 0.05) / 1.16, ax = abs(x), v = V, bx = abs(X);
  begin();
  add(wedge(X, y, z, 0.93, 0.24, 1.34, 0.32, 0.36), 0);
  if (dist() > 0.7) return dist() - 0.4;
  // Horns, short and bent inwards at the tip, out of rolled cuffs.
  melt(limb(bx, V, n, 0.66, 0.66, 0.14, 0.69, 0.8, 0.3, 0.26, 0.21), 0.12, 0);
  add(tube(bx, V, n, [0.68, 0.78, 0.3, 0.175, 0.76, 0.96, 0.44, 0.135, 0.77, 1.13, 0.56, 0.09, 0.67, 1.28, 0.64, 0.03]), 2);
  if (n > 0) {
    melt(egg(x, v - 0.02, n - 0.14, 0.7, 0.66, 0.36), 0.16, 0);
    // Deep sockets under brows that climb towards the middle.
    carve(egg(ax - 0.33, v - 0.12, n - 0.58, 0.25, 0.17, 0.2), 0.09, 0);
    melt(tube(ax, v, n, [0.1, 0.44, 0.5, 0.06, 0.3, 0.37, 0.5, 0.07, 0.58, 0.2, 0.34, 0.06]), 0.06, 0);
    melt(tube(ax, v, n, [0.06, 0.6, 0.44, 0.04, 0.28, 0.54, 0.44, 0.045, 0.6, 0.36, 0.32, 0.035]), 0.04, 0);
    carve(limb(x, v, n, 0, 0.38, 0.6, 0.02, 0.62, 0.54, 0.02, 0.025), 0.05, 0);
    add(egg(ax - 0.32, v - 0.11, n - 0.39, 0.16, 0.115, 0.1), 1);
    melt(tube(ax, v, n, [0.17, 0.17, 0.42, 0.03, 0.32, 0.22, 0.46, 0.04, 0.52, 0.08, 0.36, 0.035]), 0.03, 0);
    melt(tube(ax, v, n, [0.17, 0.08, 0.42, 0.03, 0.32, 0.01, 0.44, 0.035, 0.5, 0.06, 0.36, 0.03]), 0.03, 0);
    melt(tube(ax, v, n, [0.2, -0.02, 0.44, 0.03, 0.36, -0.1, 0.44, 0.045, 0.56, 0.0, 0.34, 0.03]), 0.05, 0);
    // Nose, cheeks, and the folds beside the mouth.
    melt(tube(x, v, n, [0, 0.36, 0.38, 0.08, 0, 0.08, 0.5, 0.095, 0, -0.14, 0.6, 0.15]), 0.1, 0);
    melt(ball(ax - 0.15, v + 0.17, n - 0.52, 0.095), 0.05, 0);
    carve(egg(ax - 0.08, v + 0.27, n - 0.62, 0.04, 0.035, 0.07), 0.02, 3);
    melt(egg(ax - 0.44, v + 0.2, n - 0.36, 0.19, 0.16, 0.14), 0.1, 0);
    carve(tube(ax, v, n, [0.24, -0.18, 0.56, 0.02, 0.4, -0.38, 0.5, 0.025, 0.42, -0.56, 0.44, 0.02]), 0.05, 0);
    // Lips, sorry at the corners, over a round chin.
    melt(egg(x, v + 0.52, n - 0.36, 0.34, 0.2, 0.18), 0.08, 0);
    const m = v + 0.47 + 0.6 * x * x;
    melt(tube(ax, v, n, [0.05, -0.41, 0.55, 0.05, 0.2, -0.44, 0.5, 0.045, 0.31, -0.53, 0.42, 0.03]), 0.03, 0);
    melt(tube(ax, v, n, [0, -0.56, 0.56, 0.06, 0.18, -0.57, 0.5, 0.05, 0.29, -0.57, 0.42, 0.03]), 0.03, 0);
    carve(max(egg(x, m, n - 0.56, 0.29, 0.026, 0.14), -n), 0.02, 3);
    melt(egg(x, v + 0.8, n - 0.32, 0.36, 0.19, 0.22), 0.1, 0);
  }
  return dist();
}, { step: 0.65 });

// --- Bludgeoned Kaps: Attila ----------------------------------------------------------------------------
// A square block of hammered hide with a face breaking through it: two shut eyes in one torn, goggle-shaped
// patch, a blunt nose, and a pair of buck teeth over a wide open mouth.

const ATTILA_TORN = [0, 0.6, 0.12, 0.56, 0.24, 0.72, 0.46, 0.8, 0.64, 0.74, 0.8, 0.78, 0.88, 0.58, 0.85, 0.36, 0.9, 0.16, 0.76, 0.02, 0.58, -0.1, 0.4, -0.06, 0.26, 0.04, 0.17, 0.0, 0.1, 0.22, 0, 0.38];

model('165eb78b', 'Bludgeoned Kaps', 'Attila', 'body mask fold nose tooth mouth lip', { nose: 'body', lip: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.22, 1.12, 0.24, 0.16), 0);
  // Hammered bumps everywhere but the face.
  const torn = poly(ax, v, ATTILA_TORN);
  if (dist() < 0.06 && (torn > 0.09 || n < -0.2)) {
    const side = n < 0.12 && ax > 0.86, p = (side ? y : x) * 7.2, q = (side ? z : n < 0.12 ? z * 1.1 : v) * 8.2, r = floor(q), f = q - r - 0.5, g = p + (r & 1) * 0.5, h = g - floor(g) - 0.5 + 0.3 * (noise(floor(g) * 3.1, r * 2.7, 1, 5) - 0.5);
    swell(0.018 - 0.085 * (h * h + f * f));
  }
  if (n > 0) {
    const b = dist();
    // The patch lies in a dent with a torn, curling edge.
    sink(torn, 0.045, 1, 0.03);
    const p = ax - 0.5, q = v - 0.35;
    if (torn < 0.05) {
      carve(egg(p, q, b - 0.05, 0.31, 0.27, 0.13), 0.05, 1);
      melt(egg(p, q + 0.01, b + 0.1, 0.19, 0.13, 0.1), 0.03, 1);
      carve(max(abs(q + 0.03 - 0.9 * p * p + 0.08 * p) - 0.024, abs(p) - 0.2, -0.16 - b), 0.02, 2);
    }
    melt(hypot(torn - 0.045 - 0.02 * sin(ax * 17 + v * 11), b - 0.01) - 0.036, 0.03, 6);
    // Nose, with folds running from it round the mouth.
    melt(limb(x, v, n, 0, 0.3, 0.26, 0, 0.08, 0.42, 0.05, 0.14), 0.05, 3);
    melt(ball(ax - 0.13, v - 0.0, n - 0.33, 0.095), 0.05, 3);
    carve(ball(ax - 0.08, v + 0.06, n - 0.43, 0.04), 0.02, 5);
    melt(tube(ax, v, n, [0.06, -0.12, 0.32, 0.07, 0.26, -0.18, 0.31, 0.075, 0.48, -0.32, 0.28, 0.06, 0.72, -0.42, 0.24, 0.04]), 0.06, 6);
    // Open mouth, teeth at the top of it, a ragged lower lip.
    const m = v + 0.46 - 0.05 * sin(x * 5 + 1);
    carve(max(disc(x, m, 0.66, 0.1), 0.12 - n), 0.03, 5);
    melt(tube(x, v, n, [-0.7, -0.45, 0.24, 0.035, -0.44, -0.6, 0.3, 0.055, -0.12, -0.6, 0.31, 0.06, 0.14, -0.64, 0.31, 0.055, 0.42, -0.58, 0.3, 0.05, 0.7, -0.46, 0.24, 0.03]), 0.04, 6);
    add(box(ax - 0.106, v + 0.3, n - 0.35, 0.1, 0.125, 0.09, 0.05), 4);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { mouth: '#141116', fold: '#2a1c20' } });

// --- haoN: Herald ---------------------------------------------------------------------------------------
// Nearly all mouth: a fat round muzzle with six fangs, a pleated visor pulled down over whatever eyes it has,
// and a riveted rim with spikes round the top. Chain mail hangs down the sides.

const heraldFace = (a, b) => 0.1 + 0.54 * sqrt(max(0, 1 - (a / 0.94) ** 2 - ((b + 0.4) / 0.66) ** 2));
const heraldFang = (a, b, c, d, r) => { const p = []; for (const [t, k, h] of [[0, 0.8, 0], [0.3, 1.05, 0.05], [0.62, 0.8, 0.07], [1, 0.06, 0.04]]) { const i = lerp(a, c, t) + 0.03 * sin(PI * t), j = lerp(b, d, t); p.push(i, j, heraldFace(i, j) + h, r * k); } return p; };
const HERALD_FANGS = [heraldFang(0.17, -0.13, 0.12, -0.74, 0.135), heraldFang(0.49, -0.17, 0.4, -0.79, 0.13), heraldFang(0.77, -0.3, 0.63, -0.89, 0.12)];
const HERALD_SPIKES = [[0, 1], [0.62, 0.79], [0.98, 0.22]];

model('177f57ff', 'haoN', 'Herald', 'body rim visor glow gum tooth spike mail', { rim: 'body', visor: 'body', glow: 'visor', spike: 'tooth', mail: 'rim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.0, 0.12, 0.16), 0);
  if (ax > 0.8 && y > -0.72 && y < 0.86 && z < 0.94 && dist() < 0.06) {
    paint(-1, 7);
    swell(0.025 * sin(y * 34) * sin(z * 34));
  }
  if (n > -0.75) {
    // The shell of the helmet, its rim and the pleats inside it.
    const d = disc(x, v - 0.1, 0.95, 0.92);
    melt(smax(egg(x, v - 0.1, n + 0.12, 0.99, 0.93, 0.5), -0.3 - v, 0.1), 0.08, 0);
    if (v > 0) {
      const lid = v - 0.27 + 0.3 * x * x + 0.02 * sin(x * 40), g = x * (1.1 - 0.35 * v);
      add(smax(egg(x, v - 0.12, n + 0.02, 0.91, 0.88, 0.66) - 0.016 * sin(g * 46), -lid, 0.04), 2);
      paint(max(hypot(x - 0.02, v - 0.52) - 0.12, 0.2 - n), 3);
      add(hypot(d + 0.01, max(abs(n - 0.02) - 0.05, 0)) - 0.045, 1);
    }
    for (const [a, b] of HERALD_SPIKES) add(limb(ax, v - 0.1, n, a * 0.92, b * 0.86, -0.08, a * 1.08, b * 1.05, 0.16, 0.125, 0.02), 6);
  }
  if (n > -0.3) {
    add(smax(egg(x, v + 0.4, n - 0.1, 0.95, 0.72, 0.56), v - 0.3 + 0.3 * x * x, 0.1), 4);
    for (const p of HERALD_FANGS) melt(egg(ax - p[0], v - p[1] - 0.05, n - p[2] + 0.05, 0.13, 0.2, 0.12), 0.09, 4);
    for (const p of HERALD_FANGS) add(tube(ax, v, n, p), 5);
  }
  // A rolled hem along the bottom of the front.
  if (y < -0.5) add(limb(ax, y, z, 0, -1.0, 0.06, 0.88, -0.94, 0.06, 0.07), 1);
  return max(dist(), -z);
}, { step: 0.6, defaults: { tooth: '#ece6c8' } });

// --- haoN: Herald V2 ------------------------------------------------------------------------------------
// The same mouth on a different animal: a smooth dome with one slit across it, teeth in a frill of gum, a jaw
// with a jagged edge, and a cracked stone collar at the back.

const heraldTwoFace = (a, b) => 0.14 + 0.54 * sqrt(max(0, 1 - (a / 0.92) ** 2 - ((b + 0.3) / 0.66) ** 2));
const heraldTwoFang = (a, b, c, d, r) => { const p = []; for (const [t, k, h] of [[0, 0.5, 0], [0.3, 1.05, 0.05], [0.62, 0.95, 0.07], [1, 0.1, 0.03]]) { const i = lerp(a, c, t) + 0.02 * sin(PI * t), j = lerp(b, d, t); p.push(i, j, heraldTwoFace(i, j) + h, r * k); } return p; };
const HERALD_TWO_FANGS = [heraldTwoFang(0.18, 0.12, 0.13, -0.58, 0.145), heraldTwoFang(0.49, -0.02, 0.4, -0.64, 0.13), heraldTwoFang(0.75, -0.24, 0.64, -0.74, 0.11)];
const HERALD_TWO_JAW = [0, -0.94, 0.26, 0.1, 0.42, -0.88, 0.24, 0.11, 0.76, -0.66, 0.16, 0.11, 0.93, -0.34, 0.0, 0.1];

// Parts: 0 body, 1 gum, 2 throat, 3 tooth, 4 collar, 5 plate.
const heraldTwo = (x, y, z, ax, v, n) => {
  add(smax(cap(x, y, z, 0.96, 0.2, 0, 0.74), n - 0.12, 0.1), 4);
  if (y < -0.35) paint(-1, 0);
  // Cracks in the collar, and triangular plates on the two front corners.
  if (material() === 4 && dist() < 0.04) { const c = every(ax > abs(y) ? y : x, 5, 0.42); if (abs(c + 0.06 * sin(z * 14)) < 0.03) swell(-0.03); }
  if (y < -0.3) {
    add(cap(x, y, z, 0.98, 0.04, 0, 0.26), 0);
    if (ax - y > 1.5) { add(smax(1.6 - ax + y, cap(x, y, z, 0.93, 0.04, 0, 0.32) - 0.0, 0.03), 5); }
  }
  const arch = v - 0.3 + 0.62 * x * x;
  add(smax(egg(x, v - 0.24, n + 0.02, 0.88, 0.82, 0.68), -arch, 0.1), 0);
  if (n < -0.25) return;
  add(smax(egg(x, v + 0.3, n - 0.14, 0.92, 0.66, 0.54), arch + 0.02, 0.05), 2);
  // The frill: a pointed fold of gum round the root of every tooth.
  for (const p of HERALD_TWO_FANGS) {
    const a = abs(ax - p[0]), b = v - p[1] + 0.06, f = max(a * 0.8 + b * 0.6, a * 0.9 - b * 0.15 - 0.03) - 0.15;
    add(smax(max(f, -b - 0.34), abs(n - p[2] + 0.03 - 0.12 * b) - 0.07, 0.05), 1);
  }
  for (const p of HERALD_TWO_FANGS) add(tube(ax, v, n, p), 3);
  melt(tube(ax, v, n, HERALD_TWO_JAW), 0.05, 0);
  add(min(limb(ax, v, n, 0.14, -0.92, 0.36, 0.13, -0.72, 0.6, 0.1, 0.02), limb(ax, v, n, 0.38, -0.88, 0.33, 0.35, -0.7, 0.55, 0.1, 0.02), limb(ax, v, n, 0.6, -0.78, 0.28, 0.56, -0.62, 0.48, 0.09, 0.02)), 0);
  add(limb(x, v, n, 0, -1.08, 0.2, 0, -0.96, 0.36, 0.07, 0.03), 5);
};

model('68e2a764', 'haoN', 'Herald V2', 'body gum throat tooth collar plate slit eye', { throat: 'gum', plate: 'collar', collar: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  heraldTwo(x, y, z, ax, v, n);
  if (n > 0) {
    // One long eye slit under a heavy lid; the lower lid is a roll of its own.
    const w = v - 0.56 + 0.34 * x * x, b = egg(x, v - 0.24, n + 0.02, 0.88, 0.82, 0.68);
    melt(smax(hypot(w + 0.17, b - 0.02) - 0.075, ax - 0.86, 0.05), 0.04, 0);
    melt(smax(hypot(w - 0.12, b - 0.02) - 0.08, ax - 0.8, 0.05), 0.08, 0);
    carve(max(abs(w) - 0.055 * (1 - (x / 0.72) ** 4), ax - 0.72, abs(b) - 0.14), 0.02, 6);
    add(max(limb(x, w, b, -0.13, 0, -0.06, 0.13, 0, -0.06, 0.05), abs(w) - 0.045), 7);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { slit: '#121014', eye: '#e0202c', tooth: '#e8e2da' } });

// --- haoN: Herald V2: Elite -----------------------------------------------------------------------------
// The V2 with a bare, polished dome and three cut gems set in it.

model('c19f63f9', 'haoN', 'Herald V2 - Elite', 'body gum throat tooth collar plate gem facet hole', { throat: 'gum', plate: 'collar', collar: 'body', facet: 'gem' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  heraldTwo(x, y, z, ax, v, n);
  if (n > 0) {
    const b = egg(x, v - 0.24, n + 0.02, 0.88, 0.82, 0.68), side = ax > 0.24;
    const p = side ? ax - 0.45 : x, q = side ? v - 0.52 : v - 0.66, r = side ? 0.135 : 0.17, e = hypot(p, q);
    melt(hypot(e - r - 0.02, b) - 0.035, 0.03, 0);
    carve(max(e - r, abs(b) - 0.08), 0.02, 0);
    // Cut stones: flat on top with eight sloping sides.
    const a = atan2(q, p), k = e * cos(a - (PI / 4) * round(a / (PI / 4)));
    add(max(k - r, k * 0.6 + b - r * 0.6 - 0.02, b - 0.06), 6);
    if (material() === 6 && k < r * 0.6 && p + q * 0.4 < 0.0 && q > -r * 0.3) paint(-1, 7);
    carve(ball(ax - 0.72, v - 0.12, n - 0.34, 0.06), 0.02, 8);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { hole: '#121014', tooth: '#e8e2da' } });

// --- haoN: Apawstle -------------------------------------------------------------------------------------
// The first Apawstle: a cat-eared helmet with an arched brow over a ghost's face that ends in fangs, two big
// mitts held up at the front, and rolls of robe parting under them.

const APAW_FACE = [0, 0.5, 0.42, 0.44, 0.56, 0.1, 0.5, -0.24, 0.42, -0.08, 0.32, -0.46, 0.22, -0.16, 0.11, -0.54, 0, -0.24, -0.2, -0.3, -0.2, 0.5];
const APAW_ROLLS = [[0.16, -0.66, 0.14, 0.95, -0.4, 0.0, 0.1], [0.12, -0.82, 0.1, 0.96, -0.62, -0.06, 0.1], [0.12, -0.98, 0.04, 0.97, -0.84, -0.1, 0.1]];

model('8775d335', 'haoN', 'Apawstle', 'body ear gem stud face eye paw pad belly robe bead', { gem: 'eye', stud: 'ear', belly: 'paw', robe: 'body', bead: 'gem' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 0.98, 0.1, 0.16), 0);
  // Helmet, with one blunt point at the top of it.
  const arch = v - 0.38 + 0.7 * x * x;
  add(smax(smax(wedge(x, y, z, 0.94, 0.34, 1.1, 0.4, 0.28), hypot(x * 0.84, (y + 0.06) * 0.96, (z - 0.3) * 1.02) - 0.94, 0.12), -arch, 0.08), 0);
  if (n > -0.7) {
    melt(limb(x, v, n, 0, 0.78, 0.24, 0, 0.93, 0.32, 0.12, 0.03), 0.06, 0);
    // Ears: tall cones standing on the back corners, with a few grooves.
    if (ax > 0.2 && v > 0.1) {
      const t = clamp((v - 0.3) / 0.8), p = ax - 0.66 - 0.16 * t, q = n - 0.04 - 0.1 * t;
      add(smax((hypot(p, q) - 0.37 * (1 - t) ** 0.9 - 0.015 + 0.012 * cos(atan2(q, p) * 9) * (1 - t)) * 0.8, max(0.26 - v, v - 1.06), 0.06), 1);
      add(limb(ax, v, n, 0.76, 0.8, 0.1, 0.82, 1.06, 0.14, 0.1, 0.025), 1);
    }
  }
  if (n > 0) {
    // Rim of the brow, a gem in the middle, three studs to either side.
    melt(smax(hypot(arch * 0.8, n - 0.47 + 0.3 * x * x) - 0.07, ax - 0.74, 0.05), 0.05, 0);
    melt(hypot(disc(x, v - 0.56, 0.17, 0.15), n - 0.43) - 0.05, 0.04, 0);
    add(egg(x, v - 0.56, n - 0.42, 0.15, 0.13, 0.1), 2);
    add(min(egg(ax - 0.34, v - 0.46, n - 0.46, 0.075, 0.075, 0.08), egg(ax - 0.6, v - 0.24, n - 0.44, 0.08, 0.08, 0.09), egg(ax - 0.76, v - 0.02, n - 0.36, 0.08, 0.08, 0.09)), 3);
    // Belly, then the face over it like a cloth with a fanged hem.
    add(egg(x, v + 0.36, n - 0.12, 0.5, 0.34, 0.36), 8);
    const f = poly(ax, v, APAW_FACE);
    add(smax(egg(x, v, n - 0.06, 0.74, 0.8, 0.46), max(f, 0.1 - n, arch - 0.02), 0.05), 4);
    if (material() === 4) {
      const p = (ax - 0.28) * 0.97 + (v - 0.05) * 0.24, q = (v - 0.05) * 0.97 - (ax - 0.28) * 0.24;
      carve(max(disc(p, q, 0.165, 0.11), 0.3 - n), 0.02, 4);
      add(egg(p, q, n - 0.41, 0.145, 0.092, 0.09), 5);
      sink(abs(hypot(ax * 1.7, v + 0.04) - 0.13) - 0.018 + 9 * max(0, abs(v + 0.04) - 0.1), 0.05, 4, 0.02);
    }
    // Mitts: egg-shaped, standing up, pads on the lower half.
    const p = ax - 0.66, q = v + 0.44;
    add(egg(p, q, n - 0.4, 0.3, 0.37, 0.38), 6);
    add(egg(p, q + 0.2, n - 0.68, 0.115, 0.085, 0.08), 7);
    add(min(ball(ax - 0.49, v + 0.56, n - 0.68, 0.055), ball(ax - 0.59, v + 0.45, n - 0.76, 0.06), ball(ax - 0.735, v + 0.45, n - 0.76, 0.06), ball(ax - 0.835, v + 0.56, n - 0.68, 0.055)), 7);
  }
  // Rolls of the robe, open down the middle where the beads hang.
  if (v < -0.2) {
    for (const [a, b, c, d, e, f, r] of APAW_ROLLS) add(tube(ax, v, n, [a, b, c, r * 0.8, (a + d) / 2, b - 0.02, c + 0.1, r, d, e, f, r]), 9);
    add(min(egg(x, v + 0.72, n - 0.16, 0.08, 0.1, 0.09), egg(x, v + 0.92, n - 0.1, 0.06, 0.08, 0.07)), 10);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Nightcaps: Skeletal Dreaming Egg -------------------------------------------------------------------
// The sleeping Eggface on its tall key, with a clear pane left in the paint so that the skull shows through.

model('ca0416dd', 'Nightcaps', 'Skeletal Dreaming Egg', 'body face lid lip', { face: 'body', lid: 'face', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.88 + Z * 0.475, n = Z * 0.88 - y * 0.475;
  begin();
  add(smax(cap(x, y, z, 0.76, 0.14, 0, 1.22), n - 0.42, 0.16), 0);
  if (n > 0) {
    const p = v - 0.1, lash = p - 0.09 - 0.9 * (ax - 0.3) ** 2;
    melt(egg(x, p, n - 0.36, 0.68 - 0.12 * smooth(0, -0.6, p), 0.74, 0.2), 0.05, 1);
    carve(egg(ax - 0.3, p - 0.2, n - 0.64, 0.27, 0.16, 0.13), 0.08, 1);
    add(smax(egg(ax - 0.3, p - 0.16, n - 0.45, 0.22, 0.14, 0.11), -lash, 0.03), 2);
    melt(limb(ax, p, n, 0.08, 0.34, 0.52, 0.48, 0.36, 0.44, 0.04, 0.03), 0.08, 1);
    melt(limb(x, p, n, 0, 0.28, 0.52, 0, -0.04, 0.6, 0.04, 0.075), 0.09, 1);
    melt(egg(ax - 0.08, p + 0.06, n - 0.55, 0.06, 0.05, 0.05), 0.04, 1);
    add(egg(x, p + 0.27, n - 0.53, 0.23, 0.05, 0.065), 3);
    add(egg(x, p + 0.36, n - 0.51, 0.19, 0.06, 0.075), 3);
  }
  return dist();
}, { step: 0.8 });

// --- Nightcaps: Skeletal Gelatinous ---------------------------------------------------------------------
// A cube of clear jelly, one deep hollow in the top and thumb dents all round, with a skull sunk in it. The
// skull lies face up under the hollow and shows again, bent by the jelly, through the front.

model('a4c15589', 'Nightcaps', 'Skeletal Gelatinous', 'body dish skull socket lens base front hollow', { dish: 'body', socket: 'dish', lens: 'socket', base: 'body', front: 'skull', hollow: 'socket' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const h = 1.3 + 0.07 * sin(x * 2.6 + 0.6) + 0.06 * sin(y * 3 - 0.9);
  const w = 1 + 0.05 * sin(clamp(z / 1.1) * PI) ** 2;
  add(cap(x * w, y * w, z, 0.88, 0.2, 0, h), 0);
  if (z > 0.6) {
    carve(smax(square(x, y - 0.02) - 0.56 - 0.5 * (z - 0.96), 0.86 - z, 0.24), 0.12, 1);
    // The face, as far as it shows at the bottom of the hollow.
    if (square(x, y - 0.02) < 0.76 && z < 1.24) {
      const u = x, q = y; x = u / 1.16; y = q / 1.16; const v = y + 0.02, ax = abs(x);
      melt(egg(x, v - 0.2, z - 0.78, 0.52, 0.42, 0.3), 0.05, 2);
      melt(egg(ax - 0.28, v + 0.1, z - 0.8, 0.19, 0.15, 0.2), 0.06, 2);
      melt(box(x, v + 0.36, z - 0.8, 0.27, 0.18, 0.17, 0.09), 0.06, 2);
      carve(egg(ax - 0.25, v - 0.07, z - 1.06, 0.19, 0.17, 0.22), 0.03, 3);
      add(egg(ax - 0.26, v - 0.06, z - 0.86, 0.1, 0.085, 0.05), 4);
      carve(max(poly(ax, v, [0, -0.06, 0.09, -0.21, 0.03, -0.24, 0, -0.2]), 0.8 - z), 0.02, 3);
      carve(max(min(abs(v + 0.38), max(abs(abs(every(x, 4, 0.12)) - 0.06), abs(v + 0.38) - 0.1)) - 0.014, ax - 0.22, 0.88 - z), 0.02, 3);
      x = u; y = q;
    }
  }
  if (z < 1.1) {
    if (y < -0.4) {
      carve(egg(x + 0.42, y + 1.12, z - 0.62, 0.34, 0.34, 0.36), 0.12, 0);
      carve(egg(x - 0.44, y + 1.1, z - 0.66, 0.34, 0.34, 0.34), 0.12, 0);
      if (z > 0.36 && z < 0.98 && material() === 0) { const p = ax - 0.42, q = z - 0.66; if (hypot(p, q) < 0.3) paint(-1, hypot(p, q * 1.1) < 0.18 ? 7 : 6); }
    }
    if (x > 0.4) {
      carve(egg(x - 1.1, y + 0.36, z - 0.72, 0.32, 0.32, 0.32), 0.12, 0);
      carve(egg(x - 1.12, y - 0.4, z - 0.5, 0.34, 0.34, 0.34), 0.12, 0);
    }
    if (x < -0.4) carve(egg(x + 1.1, y - 0.0, z - 0.56, 0.33, 0.4, 0.36), 0.12, 0);
    if (y > 0.4) carve(egg(x - 0.1, y - 1.14, z - 0.6, 0.42, 0.3, 0.33), 0.12, 0);
  }
  if (z < 0.38 + 0.06 * sin(x * 4 + 1) + 0.05 * sin(y * 5)) paint(-1, 5);
  return dist();
}, { step: 0.7 });

// --- Nightcaps: Moonblanks (Beveled) --------------------------------------------------------------------
// A plain key with its front left corner sliced off, and a clear pane in the cut with something behind it.

model('de6e6539', 'Nightcaps', 'Moonblanks (Beveled)', 'body window frame', { frame: 'body', window: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.05, 0.05, 1.0), 0);
  // The cut runs from the top down to the middle of the corner; q measures up it, p along it.
  const s = (z - 0.54 * (x + y) - 1.31) / 1.258, p = (x - y) * 0.7071, q = (z - 0.78) * 1.64;
  carve(-s, 0.02, 2);
  if (material() === 2 && smax(q - 0.27, abs(p) * 0.88 - q * 0.5 - 0.24, 0.1) < 0) paint(-1, 1);
  return dist();
}, { step: 0.8 });

// --- Nightcaps: Haunted Castle --------------------------------------------------------------------------
// A squat keep of rough bricks with its corners cut off and battlements all round. The courtyard is a pool of
// clear resin with a skull at the bottom.

const hauntedCastleTooth = (i, j) => 1.4 + 0.07 * sin(i * 5.3 + j * 3.1);

model('235ed4da', 'Nightcaps', 'Haunted Castle', 'body top pool skull socket lens nose mortar', { top: 'body', lens: 'socket', nose: 'socket', mortar: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  const lean = 0.07 * clamp(z / 1.05), out = smax(max(ax, ay) - 1.0 + lean, (ax + ay) * 0.7071 - 1.24 + lean, 0.04);
  const pool = rect(x, y, 0.66, 0.66, 0.16);
  add(smax(out, z - 1.08, 0.05), 0);
  if (z < 0.74 && dist() < 0.06) {
    // Rows of uneven bricks, every other row shifted by half.
    const r = floor(z / 0.185), f = z / 0.185 - r, a = (ax > ay ? y * (x > 0 ? 1 : -1) : -x * (y > 0 ? 1 : -1)) + 4, u = a / 0.46 + (r & 1) * 0.5 + 0.1 * sin(r * 3), g = u - floor(u);
    swell(0.03 * smooth(0.02, 0.24, min(f, 1.1 - f)) * smooth(0, 0.1, min(g, 1.05 - g)) + 0.008 * sin(floor(u) * 7 + r * 5) - 0.012);
    if (min(f, 1.1 - f) < 0.17 || min(g, 1.05 - g) < 0.07) paint(-1, 7);
  }
  // Battlements: a big one wrapped round each corner and two between.
  if (z > 0.7) {
    const horiz = ax < ay, t = horiz ? x : y, i = clamp(round(t / 0.5 + 1.5), 0, 3), e = t - (i - 1.5) * 0.5;
    const corner = min(ax, ay) > 0.5, side = horiz ? (y > 0 ? 1 : 2) : x > 0 ? 3 : 4, k = corner ? (x > 0 ? 7 : 5) + (y > 0 ? 2 : 0) : i + side * 4;
    const gap = corner ? 0.56 - min(ax, ay) : abs(e) - 0.15, top = hauntedCastleTooth(k, side * (corner ? 0 : 1)) + (corner ? 0.05 : 0);
    add(smax(max(smax(out - 0.03, gap + 0.12 * max(0, z - 1.2), 0.04), -pool), z - top, 0.05) * 0.9, z > 1.12 ? 1 : 0);
  }
  carve(smax(pool, 0.9 - z, 0.12), 0.02, 2);
  if (z < 1.1 && z > 0.6 && pool < 0.06) {
    // The skull, wide and a little blurred.
    const v = y - 0.06;
    melt(smax(egg(x, v - 0.16, z - 0.72, 0.6, 0.48, 0.26), pool + 0.05, 0.04), 0.02, 3);
    melt(egg(ax - 0.34, v + 0.12, z - 0.76, 0.2, 0.15, 0.17), 0.05, 3);
    melt(box(x, v + 0.36, z - 0.76, 0.32, 0.2, 0.16, 0.09), 0.06, 3);
    carve(egg(ax - 0.29, v - 0.06, z - 1.0, 0.2, 0.155, 0.17), 0.04, 4);
    add(egg(ax - 0.29, v - 0.05, z - 0.83, 0.1, 0.08, 0.05), 5);
    carve(max(poly(ax, v, [0, 0.0, 0.1, -0.17, 0.03, -0.2, 0, -0.17]), 0.8 - z), 0.02, 6);
    carve(max(min(abs(v + 0.34), max(abs(abs(every(x, 5, 0.12)) - 0.06), abs(v + 0.34) - 0.1)) - 0.015, ax - 0.26, 0.85 - z), 0.02, 4);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- 2Tcraft: TheSink -----------------------------------------------------------------------------------
// A wash basin: a round bowl in a glossy key, a waterfall tap over the back of it, a drain with a ring of
// holes, and one round button beside the tap.

model('a9cd30ff', '2Tcraft', 'TheSink', 'body basin drain hole knob tap', { basin: 'body', tap: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.83, 0.17, 0, 1.12), 0);
  if (z > 0.6) {
    const r = hypot(x * 0.98, y + 0.08);
    carve(smax(r - 0.63 - 0.28 * (z - 0.95), 0.8 - z, 0.16), 0.07, 1);
    // An overflow slot in the wall behind the tap.
    carve(egg(x - 0.12, y - 0.52, z - 0.92, 0.22, 0.12, 0.055), 0.02, 1);
    // Drain: a flat disc with a raised hub and a ring of holes.
    const q = y + 0.14, e = hypot(x, q), a = atan2(q, x), i = round(a / (PI / 3)) * (PI / 3);
    add(slab(e - 0.26, z, 0.7, 0.85, 0.03), 2);
    if (e < 0.24 && z < 0.9) paint(max(min(hypot(x - 0.15 * cos(i), q - 0.15 * sin(i)) - 0.042, abs(e - 0.045) - 0.02), 0.7 - z), 3);
    // Tap: a stub at the back and a broad tongue that droops over the bowl.
    add(limb(x, y, z, 0, 0.68, 1.0, 0, 0.66, 1.22, 0.17, 0.16), 5);
    const t = (y - 0.42) * 0.96 + (z - 1.27) * 0.28, u = (z - 1.27) * 0.96 - (y - 0.42) * 0.28;
    melt(smax(rect(x, t, 0.21, 0.34, 0.19), abs(u) - 0.095, 0.1), 0.08, 5);
    add(ball(x - 0.52, y - 0.56, z - 1.12, 0.145), 4);
  }
  return dist();
}, { step: 0.8, defaults: { hole: '#5c6470' } });

// --- 2Tcraft: Record player -----------------------------------------------------------------------------
// A turntable: a record nearly as wide as the key, a bent arm resting on it, a knob, a button and a slider in
// the corners, and a speaker grille in the front.

const RECORD_ARM = [-0.63, 0.6, 1.2, 0.055, -0.56, 0.28, 1.19, 0.05, -0.47, -0.06, 1.18, 0.05, -0.36, -0.27, 1.17, 0.05, -0.22, -0.36, 1.16, 0.05, -0.06, -0.38, 1.15, 0.05];

model('d21bae3a', '2Tcraft', 'Record player', 'body disc groove label pin arm base knob slot', { groove: 'disc', arm: 'knob', base: 'knob', pin: 'knob', slot: 'body', label: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.86, 0.05, 0, 1.0), 0);
  if (y < -0.6) {
    // Grille: five slots in the right of the front.
    const f = every(z - 0.44, 5, 0.115);
    carve(max(abs(f) - 0.028, abs(x - 0.2) - 0.56, -dist() - 0.07), 0.02, 8);
  }
  if (z > 0.8) {
    const r = hypot(x - 0.02, y - 0.02);
    // The slot the slider runs in.
    carve(max(rect(x - 0.72, y + 0.5, 0.03, 0.27, 0.02), 0.93 - z), 0.02, 8);
    add(slab(r - 0.73, z, 0.9, 1.08, 0.03), 1);
    if (r < 0.74 && r > 0.3 && z > 1.05 && dist() < 0.04) { const g = r / 0.095, f = g - floor(g); if (f < 0.4) { paint(-1, 2); swell(-0.012); } }
    add(slab(r - 0.27, z, 0.9, 1.12, 0.03), 3);
    add(slab(r - 0.085, z, 1.0, 1.22, 0.04), 4);
    // Arm.
    add(slab(hypot(x + 0.64, y - 0.62) - 0.18, z, 0.9, 1.16, 0.04), 6);
    add(smax(egg(x + 0.64, y - 0.62, z - 1.18, 0.14, 0.14, 0.15), z - 1.3, 0.04), 6);
    add(tube(x, y, z, RECORD_ARM), 5);
    add(slab(poly(x, y, [-0.12, -0.32, 0.12, -0.27, 0.14, -0.49, -0.12, -0.44]), z, 1.08, 1.2, 0.04), 5);
    // Controls.
    add(slab(hypot(x - 0.66, y - 0.66) - 0.12, z, 0.9, 1.14, 0.04), 7);
    add(slab(hypot(x + 0.65, y + 0.64) - 0.15, z, 0.9, 1.11, 0.04), 7);
    carve(egg(x + 0.65, y + 0.64, z - 1.14, 0.09, 0.09, 0.07), 0.02, 7);
    add(box(x - 0.71, y + 0.6, z - 1.04, 0.09, 0.1, 0.09, 0.03), 7);
  }
  return dist();
}, { step: 0.7 });

// --- 2Tcraft: Doca ----------------------------------------------------------------------------------------
// Two dogs in one: a shaggy bulldog on the left, a smooth hound on the right, and a skull worn as a hat.

const docaJowl = [-0.07, 0.1, 0.3, 0.13, -0.3, -0.06, 0.36, 0.15, -0.5, -0.36, 0.28, 0.15, -0.56, -0.62, 0.18, 0.13];
const docaFold = [-0.13, -0.28, 0.44, 0.1, -0.22, -0.5, 0.42, 0.13, -0.2, -0.78, 0.34, 0.14];
const docaCollar = [-0.86, -0.46, 0.02, 0.09, -0.62, -0.78, 0.1, 0.1, -0.3, -0.98, 0.16, 0.1, 0.05, -1.04, 0.18, 0.1, 0.42, -0.95, 0.16, 0.1, 0.74, -0.68, 0.08, 0.1, 0.9, -0.36, 0.0, 0.08];
const docaPlates = [[-0.6, 0.3], [0.05, 0.62], [0.66, 0.3], [-0.25, 0.12], [0.36, 0.14], [0.72, 0.72], [-0.7, 0.75]];

model('d178c337', '2Tcraft', 'Doca', 'body patch fur skin flap ear skull hole eye dark button nose tooth collar stud', { patch: 'body', fur: 'body', flap: 'fur', ear: 'flap', button: 'hole', eye: 'hole', collar: 'patch', stud: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = x + 0.05;
  begin();
  add(wedge(x, y, z, 0.9, 0.12, 1.06, 0.1, 0.12), 0);
  const far = min(dist() - 0.32, egg(x, v - 0.1, n - 0.1, 1.05, 1.2, 0.9));
  if (far > 0.12) return far;
  // Flat plates all over the sides, like a giraffe's coat.
  if (dist() < 0.1 && z < 0.9) {
    const u = ax > abs(y) ? y : x + 0.2;
    let d = 9;
    for (const [a, b] of docaPlates) d = min(d, rect((u - a) + 0.3 * (z - b), z - b, 0.19, 0.17, 0.07));
    if (d < 0) { swell(0.035 * smooth(0, -0.04, d)); paint(-1, 1); }
  }
  // Ears: a shaggy flap on the left, a sharp leaf on the right.
  add(tube(x, y, z, [-0.56, 0.66, 1.1, 0.16, -0.84, 0.6, 1.08, 0.19, -0.94, 0.26, 0.9, 0.17]), 4);
  if (dist() < 0.05 && material() === 4) swell(0.04 * (noise(x * 11, y * 11, z * 11, 8) - 0.3));
  const p = x - 0.76 - 0.2 * (v - 0.7), q = v - 0.66;
  add(smax(smax(abs(p) * 0.92 + 0.42 * q - 0.21, -q - 0.24, 0.05), abs(n - 0.16) - 0.13, 0.05), 5);
  carve(max(abs(p + 0.02) * 0.92 + 0.42 * q - 0.13, -q - 0.16, 0.2 - n), 0.03, 5);
  add(egg(x - 0.95, v - 0.56, n - 0.2, 0.1, 0.05, 0.1), 14);
  add(egg(x - 0.97, v - 0.42, n - 0.18, 0.1, 0.05, 0.1), 14);
  // The skull.
  if (v > 0 && n > 0) {
    const a = x + 0.03, b = abs(a), m = n - 0.42;
    add(egg(a, v - 0.72, m, 0.52, 0.42, 0.4), 6);
    melt(egg(b - 0.33, v - 0.5, m - 0.1, 0.15, 0.13, 0.2), 0.06, 6);
    melt(box(a, v - 0.4, m - 0.16, 0.24, 0.15, 0.2, 0.09), 0.06, 6);
    carve(egg(b - 0.24, v - 0.66, m - 0.42, 0.155, 0.135, 0.17), 0.03, 6);
    add(egg(b - 0.24, v - 0.66, m - 0.24, 0.145, 0.125, 0.12), 7);
    carve(egg(b - 0.04, v - 0.52, m - 0.42, 0.045, 0.07, 0.1), 0.02, 7);
    if (abs(v - 0.33) < 0.14) carve(max(abs(every(a, 4, 0.1)) - 0.012, abs(v - 0.31) - 0.06, 0.2 - m) - 0.004, 0.02, 7);
    melt(tube(b, v, m, [0.06, 0.8, 0.37, 0.05, 0.26, 0.84, 0.32, 0.05, 0.42, 0.74, 0.2, 0.05]), 0.04, 6);
  }
  // The head: fur to the left of the seam, bare hide to the right.
  const h = egg(x, v + 0.02, n - 0.02, 0.86, 0.96, 0.46);
  if (h > 0.5) return min(dist(), h - 0.36);
  if (n > -0.35) {
    melt(h, 0.08, x < -0.05 ? 2 : 3);
    // Bulldog: heavy cheek, a jowl that hangs past the chin.
    if (x < 0.1) {
      melt(tube(x, v, n, docaJowl), 0.08, 2);
      melt(limb(x, v, n, -0.72, 0.42, 0.2, -0.2, 0.2, 0.46, 0.09, 0.08), 0.06, 2);
      add(max(tube(x, v, n, docaFold), w), 2);
    }
    // Hound: a long muzzle, a cheek with folds that sweep down from the eye.
    if (x > -0.2) {
      melt(max(limb(x, v, n, 0.05, 0.18, 0.36, 0.06, -0.42, 0.52, 0.13, 0.2), -w), 0.06, 3);
      melt(max(egg(x - 0.14, v + 0.56, n - 0.42, 0.26, 0.17, 0.2), -w), 0.05, 3);
      melt(tube(x, v, n, [0.16, 0.36, 0.4, 0.06, 0.45, 0.44, 0.36, 0.07, 0.74, 0.28, 0.2, 0.06]), 0.05, 3);
      melt(tube(x, v, n, [0.78, 0.2, 0.18, 0.045, 0.72, -0.08, 0.26, 0.05, 0.5, -0.24, 0.35, 0.05, 0.38, -0.44, 0.37, 0.05]), 0.1, 3);
      melt(tube(x, v, n, [0.86, 0.12, 0.06, 0.045, 0.8, -0.24, 0.16, 0.05, 0.6, -0.44, 0.26, 0.05]), 0.1, 3);
    }
    if (dist() < 0.05 && material() === 2) swell(0.02 * sin(atan2(v + 0.1, x + 0.05) * 34 + 9 * noise(x * 6, v * 6, 1, 4)) * smooth(0.35, 0.7, noise(x * 8, v * 8, 2, 5)));
    // Eyes: one narrow under the brow, one wide and black.
    carve(egg(x + 0.45, v - 0.14, n - 0.56, 0.22, 0.15, 0.16), 0.04, 2);
    add(egg(x + 0.45, v - 0.13, n - 0.42, 0.18, 0.13, 0.13), 8);
    carve(egg(x - 0.45, v - 0.17, n - 0.52, 0.24, 0.17, 0.16), 0.04, 3);
    add(egg(x - 0.45, v - 0.17, n - 0.38, 0.21, 0.145, 0.13), 9);
    if (x < 0) melt(limb(x, v, n, -0.74, 0.36, 0.3, -0.2, 0.2, 0.54, 0.07, 0.065), 0.03, 2);
    // Two noses, one above the other.
    add(max(egg(x + 0.03, v + 0.06, n - 0.58, 0.16, 0.14, 0.14), w), 10);
    carve(ball(x + 0.12, v + 0.07, n - 0.71, 0.045), 0.02, 9);
    add(max(egg(x + 0.02, v + 0.27, n - 0.7, 0.2, 0.15, 0.13), -w), 11);
    // Fangs that stick up out of the lip.
    if (x < 0.05) {
      add(limb(x, v, n, -0.32, -0.36, 0.5, -0.36, -0.16, 0.56, 0.065, 0.025), 12);
      add(limb(x, v, n, -0.2, -0.33, 0.56, -0.23, -0.17, 0.62, 0.055, 0.02), 12);
      add(limb(x, v, n, -0.1, -0.31, 0.6, -0.11, -0.19, 0.65, 0.05, 0.02), 12);
    }
    // Collar and studs.
    if (v < -0.1) {
      add(tube(x, v, n, docaCollar), 13);
      add(limb(x, v, n, 0.08, -0.98, 0.28, 0.1, -1.06, 0.46, 0.09, 0.02), 14);
      add(limb(x, v, n, 0.4, -0.9, 0.26, 0.45, -0.98, 0.43, 0.09, 0.02), 14);
      add(limb(x, v, n, 0.7, -0.68, 0.18, 0.79, -0.76, 0.33, 0.085, 0.02), 14);
    }
  }
  return dist();
}, { step: 0.68, defaults: { dark: '#1a181c', nose: '#1a181c', tooth: '#f3efe6' } });

// --- 2Tcraft: Mechaduck ------------------------------------------------------------------------------------
// A rubber duck in armour: plated chest, bolted wings, a helmet split by one seam and a tail like a turret.

const mechaPlates = [[0.0, 0.26, 0.42, 0.06], [0.42, 0.06, 0.74, 0.2], [0.74, 0.2, 0.86, 0.12], [0.0, 0.12, 0.3, -0.02]];

const mechaBreast = [-0.1, 0.36, 0.2, 0.4, 0.42, 0.62, 0.3, 0.7, -0.1, 0.62], mechaFlank = [0.34, 0.3, 0.74, 0.4, 0.8, 0.2, 0.5, 0.16];

model('bfeaf028', '2Tcraft', 'Mechaduck', 'body beak eye', { beak: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.6, 0.2, 0, 0.82), 0);
  melt(egg(x, y + 0.36, z - 0.56, 0.62, 0.52, 0.34), 0.14, 0);
  // Tail: a blunt cone of three plates.
  const t = limb(x * 0.92, y, z, 0, 0.56, 0.66, 0, 0.84, 1.16, 0.44, 0.24), s = (y - 0.56) * 0.49 + (z - 0.66) * 0.87;
  melt(t, 0.1, 0);
  if (t < 0.06 && s > 0.0 && dist() < 0.05) {
    const c = s + 0.34 * abs(ax - 0.16);
    swell(-0.045 * smooth(0.04, 0.0, min(abs(s - 0.04), abs(s - 0.16), abs(c - 0.42), abs(c - 0.58))));
  }
  // Collar ring under the head.
  add(ring(x, y + 0.24, z - 0.84, 0.5, 0.07), 0);
  // Wings, each a leaf laid on the slope with a ridge and a bolt.
  if (ax > 0.3) {
    const q = (z - 0.46) * 0.9 - (ax - 0.84) * 0.42, h = (ax - 0.84) * 0.9 + (z - 0.46) * 0.42, p = y - 0.06;
    const w = smax(disc(p - 0.08, q, 0.58, 0.27), -p - 0.5 + 0.5 * abs(q), 0.08);
    add(smax(w, abs(h) - 0.13, 0.07), 0);
    if (dist() < 0.05 && h > 0.05) swell(-0.045 * smooth(0.04, 0.0, min(abs(hypot(p + 0.2, q) - 0.095), max(abs(q - 0.1 + 0.16 * p * p), -p - 0.12))));
  }
  // Plates on the chest and along the skirt.
  if (dist() < 0.05 && z < 0.66 && (y < -ax || z < 0.24)) {
    let d = 9;
    if (y < -ax) swell(0.05 * smooth(0.015, -0.015, poly(ax, z, mechaBreast)) + 0.04 * smooth(0.015, -0.015, poly(ax, z, mechaFlank)));
    if (y < -ax) for (const [a, b, c, e] of mechaPlates) d = min(d, line(ax, z - 0.22, a, b, c, e, 0));
    d = min(d, abs(z - 0.14 - 0.04 * sin(4 * (ax > -y ? y : x))));
    swell(-0.06 * smooth(0.055, 0.0, d));
  }
  // Head, tipped back a little so that the face looks up.
  const Y = y + 0.24, H = z - 1.22, u = Y * 0.94 - H * 0.34, k = H * 0.94 + Y * 0.34;
  const h = egg(x, Y, H, 0.63, 0.63, 0.57);
  add(h, 0);
  if (h < 0.05 && dist() === h) {
    // Helmet seam: across the brow, back along both sides; two marks on each cheek.
    const c = max(ax - 0.33 - 0.12 * u, -0.27 - u - 0.3 * max(0, ax - 0.12));
    if (H > 0) swell(-0.06 * smooth(0.045, 0.0, abs(c)));
    if (ax > 0.3) swell(-0.045 * smooth(0.035, 0.0, max(min(abs(k + 0.1), abs(k + 0.21)), abs(u + 0.14) - 0.09)));
  }
  // Eyes and the turned-up bill.
  add(egg(ax - 0.37, u + 0.45, k - 0.06, 0.135, 0.1, 0.155), 2);
  const m = k + 0.21 - 0.4 * max(0, -u - 0.7) - 0.1 * ax * ax;
  add(smax(disc(x, u + 0.58, 0.37, 0.42), abs(m) - 0.07, 0.08), 1);
  return dist();
}, { step: 0.6, defaults: { eye: '#1b191d' } });

// --- alheckz: Punk (Alheckz x Level Caps) --------------------------------------------------------------------
// An ogre's scowl set on top of a lower jaw like a clenched fist: tusks up and down, a tongue between them,
// a fan of knuckles for a lip, and two rings and a cross on the chin.

const punkBrow = [0.1, 0.62, 0.36, 0.085, 0.24, 0.8, 0.36, 0.09, 0.46, 0.92, 0.32, 0.09, 0.7, 0.88, 0.26, 0.085, 0.8, 0.7, 0.2, 0.06];
const punkBag = [0.18, 0.5, 0.36, 0.05, 0.34, 0.5, 0.36, 0.06, 0.6, 0.58, 0.32, 0.055, 0.8, 0.68, 0.22, 0.045];
const punkCheek = [0.16, 0.42, 0.4, 0.07, 0.3, 0.32, 0.4, 0.08, 0.56, 0.36, 0.34, 0.085, 0.84, 0.44, 0.2, 0.08, 0.94, 0.26, 0.08, 0.06];
const punkUpper = [0, 0.3, 0.4, 0.06, 0.26, 0.26, 0.38, 0.06, 0.52, 0.26, 0.32, 0.06, 0.78, 0.24, 0.2, 0.06];

model('d228003d', 'alheckz', 'Punk (Alheckz x Level Caps)', 'body jaw eye tooth tongue mouth gum ring stone cross', { jaw: 'body', mouth: 'tongue', gum: 'mouth', ring: 'jaw', stone: 'tooth', cross: 'jaw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.12, 1.14, 0.26, 0.14);
  add(b, v > 0.1 - 0.12 * max(0, y) ? 0 : 1);
  if (b > 0.55) return b - 0.36;
  // Knotted hide down the sides of the jaw.
  if (b < 0.06 && v < 0.0) swell(0.05 * (noise(x * 4.5, y * 4.5, z * 4.5, 3) - 0.35));
  if (n > -0.15) {
    // Face mask.
    melt(smax(egg(x, v - 0.56, n - 0.08, 0.98, 0.62, 0.34), 0.24 - v, 0.08), 0.05, 0);
    // The mouth.
    carve(egg(x, v - 0.04, n - 0.46, 0.68, 0.25, 0.36), 0.04, 5);
    // Brows roll over the eyes; bags hang below them.
    carve(egg(ax - 0.44, v - 0.68 - 0.24 * (ax - 0.44), n - 0.44, 0.31, 0.18, 0.18), 0.03, 9);
    add(egg(ax - 0.45, v - 0.67 - 0.24 * (ax - 0.44), n - 0.27, 0.27, 0.15, 0.13), 2);
    melt(tube(ax, v, n, punkBrow), 0.04, 0);
    melt(tube(ax, v, n, punkBag), 0.03, 0);
    melt(tube(ax, v, n, punkCheek), 0.05, 0);
    melt(tube(ax, v, n, punkUpper), 0.05, 0);
    // Folds between the brows.
    melt(limb(ax, v, n, 0.07, 0.72, 0.38, 0.06, 1.0, 0.3, 0.05, 0.06), 0.02, 0);
    // Nose, narrow above and round below.
    melt(limb(x, v, n, 0, 0.72, 0.38, 0, 0.5, 0.52, 0.07, 0.12), 0.04, 0);
    melt(egg(x, v - 0.46, n - 0.54, 0.12, 0.13, 0.12), 0.03, 0);
    melt(egg(ax - 0.13, v - 0.47, n - 0.46, 0.09, 0.09, 0.09), 0.03, 0);
    // Tongue, humped in the middle and spilling to both sides.
    add(smax(tube(ax, v, n, [0, 0.1, 0.38, 0.16, 0.2, 0.02, 0.38, 0.14, 0.42, 0.1, 0.32, 0.11]), -0.4 - v, 0.03), 4);
    carve(limb(x, v, n, 0, 0.24, 0.54, 0, -0.1, 0.55, 0.025), 0.04, 4);
    // Gum and the tusks of the lower jaw.
    add(egg(ax - 0.55, v + 0.13, n - 0.32, 0.18, 0.11, 0.14), 6);
    add(limb(ax, v, n, 0.66, -0.1, 0.32, 0.7, 0.2, 0.42, 0.12, 0.045), 3);
    add(limb(ax, v, n, 0.5, -0.12, 0.42, 0.55, 0.04, 0.5, 0.095, 0.05), 3);
    // Upper tusks at the corners, pointing down and out.
    add(limb(ax, v, n, 0.8, 0.46, 0.24, 0.94, 0.16, 0.24, 0.085, 0.03), 3);
    // Lower lip: a fan of seven knuckles.
    const f = v + 0.86, a = atan2(x, f), k = 0.36, i = clamp(round(a / k), -3, 3), r = hypot(x, f), t = a - i * k;
    add(limb(r * sin(t), r * cos(t), n, 0, 0.3, 0.32, 0, 0.6 + 0.02 * abs(i), 0.42 - 0.024 * i * i, 0.07, 0.16), 1);
    // Chin: a square boss with a cross, a ring on each side.
    add(box(x, v + 0.7, n - 0.32, 0.2, 0.2, 0.14, 0.07), 1);
    if (n > 0.3) carve(max(min(line(ax, v + 0.68, 0, 0, 0.12, 0.11, 0.03), line(ax, v + 0.68, 0, 0, 0.12, -0.11, 0.03)), 0.38 - n), 0.02, 9);
    add(egg(ax - 0.22, v + 0.66, n - 0.24, 0.12, 0.24, 0.13), 1);
    const o = disc(ax - 0.45, v + 0.76, 0.1, 0.16);
    add(hypot(o, n - 0.27) - 0.07, 7);
    paint(max(o, 0.1 - n), 7);
    add(egg(ax - 0.45, v + 0.77, n - 0.27, 0.055, 0.12, 0.09), 8);
    // Bulges at the corners of the jaw.
    melt(egg(ax - 0.76, v + 0.42, n - 0.14, 0.2, 0.2, 0.2), 0.04, 1);
    melt(egg(ax - 0.78, v + 0.76, n - 0.1, 0.18, 0.2, 0.18), 0.04, 1);
  }
  // A long lobed ear on each side.
  add(tube(ax, y, z, [0.9, 0.1, 1.0, 0.07, 0.98, -0.12, 0.8, 0.08, 0.99, -0.2, 0.56, 0.07, 0.95, -0.02, 0.5, 0.05]), 0);
  return dist();
}, { step: 0.6, defaults: { cross: '#2a2226' } });

// --- alheckz: Hafu ------------------------------------------------------------------------------------------
// A guardian lion squeezed into a cube: bulging eyes, a heart of a nose, round lips, and a rolled lower jaw
// with a curled tusk at each end. Spirals run all over the sides.

const hafuBrow = [0.1, 0.72, 0.5, 0.07, 0.26, 0.88, 0.48, 0.085, 0.52, 0.93, 0.4, 0.08, 0.8, 0.86, 0.26, 0.075, 0.92, 0.74, 0.12, 0.06];
const hafuCheek = [0.42, 0.14, 0.44, 0.15, 0.66, 0.24, 0.34, 0.13, 0.86, 0.44, 0.18, 0.1, 0.98, 0.62, 0.04, 0.05];
const hafuUnder = [0.2, 0.4, 0.48, 0.05, 0.44, 0.36, 0.42, 0.06, 0.7, 0.46, 0.3, 0.055, 0.88, 0.64, 0.14, 0.045];
const hafuJaw = [0, -0.72, 0.42, 0.1, 0.36, -0.75, 0.38, 0.1, 0.62, -0.78, 0.32, 0.1, 0.8, -0.6, 0.24, 0.1, 0.78, -0.36, 0.22, 0.09, 0.64, -0.26, 0.26, 0.07];

model('668809a', 'alheckz', 'Hafu', 'body mane eye nose lip tooth tusk mouth fang', { mane: 'body', lip: 'body', mouth: 'mane', tusk: 'tooth', fang: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.12, 1.12, 0.26, 0.14);
  add(b, 1);
  if (b > 0.7) return b - 0.5;
  // Curls in rows round the block.
  if (b < 0.12 && z < 1.0) {
    const side = ax > abs(y), u = side ? y : x, d = coil(every(u, 4, 0.44), every(z - 0.44, 2, 0.42), 0, 0.2, 1.6, 0, 0.2);
    swell(0.05 * smooth(0.055, 0.0, d));
  }
  if (n > -0.15) {
    // Skull and cheeks, everything above the mouth.
    melt(smax(egg(x, v - 0.42, n - 0.06, 0.98, 0.74, 0.42), 0.02 - v, 0.08), 0.05, 0);
    // The open corners of the mouth run round to the sides.
    carve(limb(ax, v, n, 0, -0.32, 0.5, 1.0, -0.1, 0.2, 0.15, 0.17), 0.04, 7);
    melt(tube(ax, v, n, hafuCheek), 0.05, 0);
    melt(tube(ax, v, n, hafuUnder), 0.03, 0);
    // Lower jaw, a thick roll.
    add(tube(ax, v, n, hafuJaw), 0);
    add(box(x, v + 0.62, n - 0.2, 0.62, 0.2, 0.2, 0.1), 0);
    // Eyes on stalks of lid.
    carve(egg(ax - 0.44, v - 0.62, n - 0.52, 0.24, 0.2, 0.16), 0.04, 0);
    add(ball(ax - 0.44, v - 0.62, n - 0.46, 0.18), 2);
    add(limb(ax, v, n, 0.5, 0.68, 0.46, 0.72, 0.76, 0.38, 0.08, 0.02), 2);
    melt(tube(ax, v, n, hafuBrow), 0.03, 0);
    // Two lobes of the crown, three pleats above the nose.
    melt(egg(ax - 0.09, v - 0.9, n - 0.46, 0.11, 0.17, 0.13), 0.02, 0);
    add(limb(every(x, 3, 0.105), v, n, 0, 0.68, 0.5, 0, 0.46, 0.58, 0.055, 0.05), 0);
    // Lips: two balls in front, two flatter ones beside them, a lining below.
    add(smax(tube(ax, v, n, [0, -0.2, 0.5, 0.11, 0.3, -0.2, 0.46, 0.1, 0.5, -0.04, 0.36, 0.08, 0.86, 0.08, 0.16, 0.08]), v + 0.02, 0.04), 4);
    melt(egg(ax - 0.4, v - 0.04, n - 0.5, 0.18, 0.17, 0.18), 0.03, 0);
    add(egg(ax - 0.18, v + 0.08, n - 0.62, 0.2, 0.19, 0.2), 0);
    // Nose, a heart with two deep nostrils.
    const p = ax - 0.15, q = v - 0.29;
    add(smax(min(disc(p, q - 0.03, 0.18, 0.13), poly(ax, q, [-0.1, 0.1, 0.24, 0.12, 0.31, -0.02, 0, -0.26])), abs(n - 0.7 - 0.2 * q) - 0.14, 0.05), 3);
    carve(egg(p + 0.01, q - 0.01, n - 0.86, 0.08, 0.055, 0.09), 0.02, 3);
    carve(limb(x, v, n, 0, 0.4, 0.86, 0, 0.06, 0.8, 0.02), 0.03, 3);
    // Teeth between the tusks, tusks like commas, fangs at the sides.
    add(egg(every(x, 5, 0.125), v + 0.5, n - 0.42, 0.068, 0.1, 0.09), 5);
    add(egg(ax - 0.55, v + 0.56, n - 0.4, 0.15, 0.17, 0.14), 6);
    add(tube(ax, v, n, [0.55, -0.52, 0.42, 0.13, 0.47, -0.36, 0.46, 0.075, 0.44, -0.26, 0.48, 0.03]), 6);
    add(limb(ax, v, n, 0.74, 0.0, 0.3, 0.7, -0.24, 0.36, 0.08, 0.02), 8);
    add(limb(ax, v, n, 0.88, 0.04, 0.18, 0.88, -0.2, 0.22, 0.085, 0.02), 8);
  }
  // Small ears rolled up at the top corners.
  add(coil(y - 0.42, z - 0.92, ax - 0.9, 0.2, 1.3, 0.06, 0.1), 0);
  return dist();
}, { step: 0.6, defaults: { eye: '#efeae0', nose: '#2a2428' } });

// --- alheckz: Gobblin v2 --------------------------------------------------------------------------------------
// The goblin again, calmer: a square key with goggle eyes, a cross of frown lines, four stubby fangs and a fat tongue.

model('e02e38d2', 'alheckz', 'Gobblin v2', 'body ridge eye pupil tooth tongue mouth ear', { ridge: 'body', pupil: 'eye', mouth: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.84, 0.08, 1.16, 0.3, 0.1);
  add(b, 0);
  if (b > 0.5) return b - 0.3;
  // Long ears folded flat against the sides.
  const e = tube(ax, y, z, [0.86, 0.72, 0.98, 0.05, 0.9, 0.34, 0.86, 0.1, 0.96, -0.06, 0.66, 0.1, 0.98, -0.2, 0.44, 0.06]);
  add(e, 7);
  carve(tube(ax, y, z, [0.96, 0.5, 0.92, 0.03, 1.03, 0.16, 0.77, 0.055, 1.08, -0.06, 0.62, 0.05]), 0.03, 7);
  if (n > -0.1) {
    // Mouth, a wide hollow under the lip.
    carve(egg(x, v + 0.14, b, 0.72, 0.36, 0.16), 0.05, 6);
    // Frown lines from the corners of the forehead to the bridge of the nose.
    const m = min(line(ax, v, 0.62, 0.98, 0.0, 0.66, 0.03), line(ax, v, 0.0, 0.7, 0.2, 0.56, 0.03), line(ax, v, 0.0, 0.96, 0.24, 0.86, 0.025));
    melt(hypot(max(m, 0), b - 0.02) - 0.05, 0.02, 1);
    // Goggles.
    const r = hypot(ax - 0.4, (v - 0.56) * 1.08);
    carve(max(r - 0.2, -b - 0.1), 0.04, 0);
    melt(hypot(r - 0.24, b - 0.01) - 0.055, 0.03, 1);
    melt(hypot(r - 0.35, b) - 0.03, 0.03, 0);
    add(ball(ax - 0.4, v - 0.56, b - 0.0, 0.15), 2);
    paint(hypot(ax - 0.4, v - 0.56) - 0.07, 3);
    // Snub nose.
    melt(limb(x, v, b, 0, 0.6, 0.02, 0, 0.4, 0.08, 0.06, 0.1), 0.04, 1);
    melt(egg(ax - 0.1, v - 0.37, b - 0.05, 0.085, 0.075, 0.08), 0.03, 1);
    carve(ball(ax - 0.075, v - 0.34, b - 0.15, 0.035), 0.01, 6);
    // Upper lip, dipping under the nose, and folds outside the mouth.
    melt(tube(ax, v, b, [0, 0.18, 0.05, 0.07, 0.2, 0.2, 0.05, 0.065, 0.42, 0.3, 0.04, 0.06, 0.66, 0.24, 0.03, 0.055, 0.76, 0.02, 0.02, 0.05, 0.74, -0.3, 0.0, 0.05]), 0.04, 1);
    // Fangs: two hang, two stand.
    add(limb(ax, v, b, 0.47, 0.17, 0.06, 0.42, -0.02, 0.16, 0.15, 0.035), 4);
    add(limb(ax, v, b, 0.62, -0.38, 0.05, 0.6, -0.2, 0.14, 0.155, 0.045), 4);
    // Tongue: straps from the corners, a broad blade over the chin.
    add(limb(ax, v, b, 0.2, -0.02, 0.05, 0.64, -0.04, 0.02, 0.16, 0.075), 5);
    const w = v + 0.3;
    add(smax(smax(rect(x, w, 0.31 + 0.2 * w, 0.43, 0.2), b - 0.17 + 0.7 * x * x, 0.1), -0.1 - b, 0.05), 5);
    if (dist() < 0.04 && material() === 5) swell(0.022 * (noise(x * 14, y * 14, z * 14, 3) - 0.5) - 0.035 * smooth(0.05, 0.0, ax) * smooth(-0.6, -0.4, v));
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#eceef2', tooth: '#efe9cf' } });

// --- alheckz: Loose-ass ------------------------------------------------------------------------------------------
// A plain tall key with a small mask laid on its top: shut eyes, round cheeks, and a tongue out of a frilly mouth.

const looseMask = [-0.1, 0.5, 0.1, 0.52, 0.24, 0.6, 0.38, 0.72, 0.4, 0.56, 0.53, 0.36, 0.55, 0.2, 0.46, 0.06, 0.38, -0.2, -0.1, -0.3];

model('2c758203', 'alheckz', 'Loose-ass', 'body mask eye nostril mouth tongue', {}, (x, y, z) => {
  begin();
  const k = cap(x, y, z, 0.68, 0.09, 0.03, 1.12);
  add(k, 0);
  if (z > 0.7 && k < 0.5) {
    const K = 1.1, X = x / K, ax = abs(X), w = y / K, t = (z - 1.1) / K;
    add(K * smax(poly(ax, w, looseMask) - 0.01, t - 0.13 + 0.12 * ax * ax, 0.06), 1);
    // Brow ridges run up to the two horns.
    melt(K * tube(ax, w, t, [0.05, 0.3, 0.13, 0.05, 0.12, 0.48, 0.13, 0.05, 0.36, 0.68, 0.1, 0.035]), 0.04, 1);
    melt(K * tube(ax, w, t, [0.36, 0.68, 0.1, 0.035, 0.5, 0.4, 0.1, 0.05, 0.54, 0.18, 0.08, 0.05]), 0.04, 1);
    carve(K * egg(ax - 0.27, w - 0.42, t - 0.2, 0.13, 0.12, 0.09), 0.05, 1);
    // Closed eyes, sagging in the middle.
    const e = tube(ax, w, t, [0.48, 0.33, 0.13, 0.05, 0.38, 0.17, 0.14, 0.075, 0.24, 0.16, 0.14, 0.07, 0.13, 0.22, 0.14, 0.05]);
    carve(K * (e - 0.045), 0.03, 1);
    add(K * (tube(ax, w, t, [0.49, 0.36, 0.11, 0.05, 0.39, 0.19, 0.12, 0.07, 0.24, 0.17, 0.12, 0.07, 0.12, 0.27, 0.11, 0.045]) - 0.008), 2);
    // Cheeks.
    add(K * ball(ax - 0.45, w + 0.13, t - 0.06, 0.2), 1);
    // Nose.
    melt(K * limb(X, w, t, 0, 0.2, 0.14, 0, 0.0, 0.21, 0.06, 0.11), 0.03, 1);
    melt(K * egg(ax - 0.1, w + 0.04, t - 0.17, 0.08, 0.07, 0.08), 0.03, 1);
    carve(K * egg(ax - 0.1, w + 0.1, t - 0.21, 0.036, 0.03, 0.06), 0.01, 3);
    // Mouth with a frilled rim.
    const a = atan2(w + 0.45, X), m = disc(X, w + 0.45, 0.32, 0.26);
    add(K * smax(m, t - 0.05, 0.03), 4);
    add(K * (hypot(m + 0.01 * sin(a * 11), t - 0.09 - 0.02 * sin(a * 11 + 1)) - 0.052), 1);
    add(K * egg(ax - 0.18, w + 0.4, t - 0.06, 0.11, 0.13, 0.08), 4);
    // Tongue with a groove down it.
    add(K * tube(X, w, t, [0, -0.36, 0.1, 0.085, 0.01, -0.58, 0.18, 0.1, 0.02, -0.78, 0.13, 0.085]), 5);
    carve(K * limb(X, w, t, 0.0, -0.4, 0.21, 0.02, -0.76, 0.25, 0.02), 0.03, 5);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a1e', nostril: '#2a262a', mouth: '#8d8a90' } });

// --- Azi Keycaps: Blanks --------------------------------------------------------------------------------------------
// A plain key with sharp edges and steep sides, cast clear so that the smoke inside shows.

model('b79cfc15', 'Azi Keycaps', 'Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.02, 0.03, 1.0), 0);
  return dist();
}, { step: 0.8 });

// --- Azi Keycaps: Topre Blank -----------------------------------------------------------------------------------------
// A plain Topre key: narrow top with a deep scoop, softened corners, a straight foot.

model('2129e5be', 'Azi Keycaps', 'Topre Blank', 'body upper', { upper: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.62, 0.06, 0.07, 1.0), 0);
  paint(0.4 - z, 1);
  return dist();
}, { step: 0.8 });

// --- Azi Keycaps: Devil Box -------------------------------------------------------------------------------------------
// A box with its lid ajar: the lid drips to a point at every corner, the foot rises to meet it, and two crosses are cut in the top.

model('d308922d', 'Azi Keycaps', 'Devil Box', 'body core base cross', { core: 'body', base: 'body', cross: 'base' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), c = min(ax, ay);
  begin();
  // Inside.
  add(max(cap(x, y, z, 0.72, 0.04, 0, 1.2) + 0.04, z - 0.88, 0.2 - z), 1);
  if (dist() > 0.5) return dist() - 0.35;
  // Foot, its rim peaked at the corners.
  const rim = 0.32 + 0.22 * smooth(0.62, 0.92, c);
  add(smax(rect(x, y, 1.0 - 0.1 * z, 1.0 - 0.1 * z, 0.1), max(z - rim, -z), 0.05), 2);
  // Lid, a pillow with peaked corners hanging down.
  const w = 0.84 - 0.2 * smooth(0.76, 1.14, z), low = 0.84 - 0.26 * smooth(0.42, 0.78, c);
  const l = smax(smax(rect(x, y - 0.02, w, w, 0.14), z - 1.1 + 0.05 * (x * x + y * y), 0.1), low - z, 0.05);
  add(l, 0);
  // Two crosses with leaf-shaped arms.
  if (z > 0.9) {
    const p = abs(x) - 0.27, q = y - 0.02;
    const d = min(line(p, q, 0, 0.5, 0, -0.5, 0.035), line(p, q, -0.17, 0.2, 0.17, 0.2, 0.035), disc(p, q - 0.48, 0.05, 0.08), disc(abs(p) - 0.14, q - 0.2, 0.07, 0.045), disc(p, q + 0.48, 0.045, 0.06));
    sink(d, 0.05, 3, 0.02);
    paint(d - 0.012, 3);
  }
  return dist();
}, { step: 0.6, defaults: { cross: '#1a181b' } });

// --- Azi Keycaps: Lumber v2 -------------------------------------------------------------------------------------------
// The stump again, hollowed out: bark all the way down, a chipped rim, and rings that wind inwards in a square.

model('313b8269', 'Azi Keycaps', 'Lumber v2', 'body top gap', { top: 'body', gap: 'top' }, (x, y, z) => {
  begin();
  const h = 1.08 + 0.2 * (noise(x * 3.2 + 4, y * 3.2, 1, 5) - 0.5);
  add(cap(x, y, z, 0.66, 0.03, 0, h), 0);
  if (dist() > 0.12) return dist();
  const w = y - 0.03, r = rect(x, w, 0.56, 0.56, 0.1) + 0.05 * (noise(x * 5, y * 5, 2, 7) - 0.5);
  if (z > 0.8) {
    carve(max(r, 0.88 - z), 0.03, 0);
    if (r < 0.03) {
      // One rope laid in a square spiral.
      const e = (x ** 6 + w ** 6) ** (1 / 6), a = atan2(w, x) / (2 * PI) + 0.62, f = a - floor(a), pitch = 0.19, k = e / pitch - f, d = abs(k - round(k)) * pitch;
      add(max(hypot(d, z - 0.85) - 0.095, r), d > 0.07 ? 2 : 1);
      if (d > 0.062) paint(z - 0.92, 2);
    }
  }
  if (r > 0.0 && z < 1.08) {
    const side = abs(x) > abs(y), u = side ? y + 7 * sign(x) : x + 3 * sign(y), t = u * (4.8 - 0.8 * z) + 0.3 * sin(z * 4.4 + u * 2.6) + 0.7 * noise(u * 3, z * 0.7, 1, 4);
    swell(-0.08 * smooth(0.22, 0.5, abs(t - floor(t) - 0.5)) - 0.03 * noise(u * 8, z * 1.4, 1, 6));
  }
  return dist();
}, { step: 0.55 });

// --- Grimey as Fuck: Typebeast v2 -------------------------------------------------------------------------------------
// A shaggy cube with a dog's heavy muzzle thrust out of it: three eyes loose in one long brow, teeth showing through
// ragged holes at the sides, and a tongue poking out under the chops.

const beast2Fur = (x, y, z, s) => sin((abs(y) > abs(x) * 0.9 ? x : y) * 30 + 5 * noise(x * 4, y * 4, z * 4, s)) * (0.4 + noise(x * 7, y * 7, z * 7, s + 2));
const beast2Cheek = [0.3, -0.34, 0.66, 0.24, 0.52, -0.24, 0.48, 0.18, 0.74, -0.06, 0.28, 0.15, 0.92, 0.2, 0.08, 0.12];

model('46aac799', 'Grimey as Fuck', 'Typebeast v2', 'body face snout eye iris pupil nose lip tooth tongue ear crest mouth', { face: 'body', snout: 'face', iris: 'eye', pupil: 'iris', ear: 'body', crest: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.9, 0.12, 1.08, 0.2, 0.16);
  add(b, y > 0.1 && z > 0.86 ? 11 : 0);
  const far = min(b - 0.28, egg(x, v, n - 0.3, 0.9, 1.05, 0.98));
  if (far > 0.12) return far;
  if (b < 0.07) swell(0.022 * smooth(-0.02, 0.14, z) * beast2Fur(x, y, z, 6));
  // Ears, tufted leaves off the back corners.
  const p = ax - 0.8, q = y - 0.54, f = p * 0.62 + q * 0.78, g = p * 0.78 - q * 0.62;
  add(smax(disc(g, f, 0.22, 0.38), abs(z - 1.0 + 0.24 * f) - 0.12, 0.08) + 0.02 * sin(g * 40), 10);
  // Holes in the cheeks, ringed by a black lip, each with teeth in it.
  if (ax > 0.4) {
    const r = disc(y + 0.02, z - 0.52, 0.34, 0.22);
    add(hypot(r, ax - 0.97) - 0.075, 7);
    paint(max(r, 0.8 - ax), 12);
    add(limb(ax, y, z, 0.96, -0.16, 0.66, 1.03, -0.14, 0.42, 0.11, 0.05), 8);
    add(limb(ax, y, z, 0.96, 0.1, 0.68, 1.03, 0.12, 0.46, 0.1, 0.05), 8);
  }
  if (n > -0.25) {
    // The mask: brow, cheeks and the long bridge.
    melt(smax(egg(x, v - 0.24, n - 0.1, 0.94, 0.7, 0.4), -0.16 - v - 0.3 * ax, 0.06), 0.06, 1);
    melt(tube(ax, v, n, beast2Cheek), 0.08, 1);
    if (v < 0) {
      // The front corners of the mouth.
      const m = disc(ax - 0.66, v + 0.62, 0.22, 0.19);
      add(hypot(m, n - 0.16) - 0.085, 7);
      paint(max(m, -n), 12);
      add(egg(ax - 0.64, v + 0.58, n - 0.24, 0.17, 0.17, 0.16), 8);
    }
    if (v > 0) {
      // Sockets under one rolling brow; the eyes sit low in them.
      for (const [a, c, h] of [[0, 0.62, 0.5], [0.47, 0.46, 0.4]]) {
        carve(egg(ax - a, v - c - 0.05, n - h - 0.1, 0.22, 0.23, 0.2), 0.05, 1);
        paint(max(hypot(ax - a, v - c - 0.12) - 0.17, 0.12 - v + c, n - h - 0.02), 12);
        melt(tube(ax - a, v - c, n - h, [-0.24, 0.02, 0.02, 0.06, -0.17, 0.22, 0.04, 0.07, 0, 0.29, 0.05, 0.075, 0.17, 0.22, 0.02, 0.07, 0.24, 0.02, -0.04, 0.06]), 0.04, 1);
        add(ball(ax - a, v - c + 0.03, n - h - 0.09, 0.195), 3);
        const i = hypot(ax - a, v - c + 0.06);
        if (n > h + 0.1) { paint(i - 0.125, 4); paint(i - 0.07, 5); }
      }
      melt(tube(ax, v, n, [0.3, 0.22, 0.5, 0.05, 0.54, 0.16, 0.46, 0.06, 0.8, 0.26, 0.24, 0.05]), 0.05, 1);
    }
    if (ax < 0.85) {
      // Muzzle: bridge, two hanging lips, chin.
      melt(limb(x, v, n, 0, 0.24, 0.46, 0, -0.14, 0.72, 0.24, 0.36), 0.08, 2);
      melt(egg(ax - 0.24, v + 0.36, n - 0.68, 0.36, 0.35, 0.36), 0.05, 2);
      add(egg(x, v + 0.72, n - 0.44, 0.42, 0.2, 0.28), 2);
      if (dist() < 0.04 && material() === 2 && v < -0.28) swell(-0.03 * smooth(0.035, 0.015, min(hypot(ax - 0.34, v + 0.32), hypot(ax - 0.44, v + 0.42), hypot(ax - 0.28, v + 0.47))));
      // Tongue.
      add(tube(x, v, n, [0.02, -0.66, 0.6, 0.13, 0.06, -0.78, 0.86, 0.15, 0.1, -0.9, 0.96, 0.09]), 9);
      // Nose, wide on top and folded in at the sides.
      const o = v + 0.06, m2 = n - 1.02;
      add(smax(egg(x, o, m2, 0.32, 0.23, 0.19), ax * 0.6 - o - 0.26, 0.06), 6);
      carve(egg(ax - 0.15, o + 0.06, m2 - 0.16, 0.07, 0.065, 0.08), 0.02, 6);
      carve(limb(x, v, n, 0, -0.26, 1.1, 0, -0.62, 1.0, 0.026), 0.04, 2);
    }
  }
  return dist();
}, { step: 0.68, defaults: { nose: '#1b191d', lip: '#1f1d21', tooth: '#f1eee6', mouth: '#19161a', eye: '#f1efec' } });

// --- Grimey as Fuck: Grimace v3 ---------------------------------------------------------------------------------------
// The knotted head with its jaw wide open: a skull's nose riding on two big front teeth, a hole of a throat, two bone
// posts standing up from the chin, and loops of lip slung round a pocket of teeth on either side.

// Wrinkles in the hide, combed across each side.
const grimace3Hide = (x, y, z, s) => sin((abs(y) > abs(x) ? x : y) * 30 + 6 * noise(x * 4, y * 4, z * 4, s)) * sin(z * 20 + 8 * noise(x * 5, y * 5, z * 5, s + 2));
const grimace3Cheeks = [
  [0.4, 0.2, 0.42, 0.055, 0.58, 0.14, 0.36, 0.065, 0.8, 0.18, 0.22, 0.065, 1.0, 0.3, 0.0, 0.05],
  [0.4, 0.06, 0.38, 0.055, 0.62, 0.02, 0.32, 0.065, 0.82, 0.04, 0.2, 0.065, 1.0, 0.06, 0.0, 0.05],
  [0.44, -0.06, 0.32, 0.05, 0.66, -0.1, 0.28, 0.06, 0.84, -0.12, 0.16, 0.06, 1.0, -0.14, -0.02, 0.05],
];
const grimace3Brow = [0.3, 0.8, 0.44, 0.08, 0.48, 0.86, 0.4, 0.08, 0.76, 0.78, 0.28, 0.08, 0.94, 0.56, 0.1, 0.07, 0.96, 0.3, 0.04, 0.05];
const grimace3Nose = [0.07, 1.04, 0.46, 0.08, 0.21, 0.96, 0.5, 0.085, 0.24, 0.78, 0.53, 0.075, 0.13, 0.66, 0.55, 0.07];
const grimace3Post = [0.28, 0.14, 0.44, 0.04, 0.31, -0.08, 0.47, 0.075, 0.32, -0.42, 0.44, 0.075, 0.34, -0.7, 0.36, 0.075, 0.52, -0.86, 0.28, 0.08, 0.72, -0.82, 0.22, 0.08, 0.86, -0.6, 0.12, 0.08, 0.9, -0.3, 0.06, 0.07];
const grimace3Loop = [0.42, -0.62, 0.32, 0.05, 0.54, -0.73, 0.3, 0.055, 0.7, -0.68, 0.24, 0.055, 0.77, -0.5, 0.2, 0.05, 0.78, -0.3, 0.16, 0.04];
const grimace3Lip = [0.04, 0.6, 0.54, 0.075, 0.2, 0.62, 0.54, 0.085, 0.33, 0.5, 0.5, 0.085, 0.35, 0.34, 0.5, 0.075, 0.3, 0.2, 0.52, 0.04];

model('509e3d59', 'Grimey as Fuck', 'Grimace v3', 'body nose post chin jaw tooth eye mouth gum ear hide bead cheek', { nose: 'body', post: 'body', chin: 'post', jaw: 'post', ear: 'body', hide: 'body', bead: 'eye', cheek: 'body', gum: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.12, 1.1, 0.24, 0.16);
  if (b > 0.55) return b - 0.38;
  add(b, z > 0.5 + 0.2 * y ? 0 : 10);
  if (b < 0.07) swell(material() === 10 ? 0.03 * smooth(0.0, 0.14, z) * grimace3Hide(x, y, z, 6) : 0.03 * sin(y * 26 + 6 * noise(x * 3, y * 3, z * 3, 2)));
  // Folds at the foot, parted in the middle over a tuft of hair.
  if (v < -0.78 && b < 0.08 && ax > 0.16 - 0.3 * (v + 0.8)) { paint(-1, 0); swell(0.03 * cos((v + 0.2 * ax) * 40) * smooth(0.0, 0.16, z)); }
  // An ear like a snail on each side.
  if (ax > 0.7) {
    const e = disc(y - 0.02, z - 0.6, 0.2, 0.27);
    add(hypot(e, ax - 0.97) - 0.075, 9);
    add(max(e, ax - 0.99), 9);
    add(hypot(e + 0.12, ax - 0.99) - 0.035, 9);
  }
  if (n > -0.3) {
    melt(egg(ax - 0.5, v - 0.42, n - 0.12, 0.5, 0.5, 0.3), 0.08, 0);
    // Throat, one dark hole with something rolled up at the back of it.
    carve(smin(egg(x, v - 0.1, n - 0.4, 0.4, 0.36, 0.42), egg(ax - 0.56, v + 0.12, n - 0.34, 0.24, 0.18, 0.3), 0.08), 0.04, 7);
    add(ring(x, v - 0.1, n - 0.1, 0.13, 0.055), 8);
    if (v > 0.05) {
      // Eyes in rolled lids.
      const u = ax - 0.64, w = v - 0.5, r = disc(u, w, 0.2, 0.19);
      carve(max(r - 0.02, 0.24 - n), 0.04, 0);
      add(ball(u, w, n - 0.28, 0.19), 6);
      add(hypot(r - 0.04, n - 0.34 + 0.24 * u + 0.1 * w) - 0.065, 0);
      add(tube(ax, v, n, grimace3Brow), 0);
    }
    // Cheeks pulled into strings, a bead caught in them.
    if (abs(v - 0.05) < 0.5) for (const c of grimace3Cheeks) add(tube(ax, v, n, c), 12);
    add(ball(ax - 0.84, v - 0.02, n - 0.24, 0.085), 11);
    add(ball(ax - 0.36, v - 0.92, n - 0.3, 0.09), 11);
    if (v < 0.35) {
      // Pockets with their own teeth.
      add(egg(ax - 0.61, v + 0.5, n - 0.16, 0.22, 0.24, 0.2), 8);
      if (dist() < 0.05 && material() === 8) swell(0.03 * cos((v + 0.6 * (ax - 0.6) ** 2 * 3) * 44));
      add(egg(ax - 0.5, v + 0.24, n - 0.36, 0.1, 0.13, 0.1), 5);
      add(egg(ax - 0.69, v + 0.22, n - 0.28, 0.1, 0.12, 0.1), 5);
      // Chin plate, slotted, with three teeth on top of it.
      add(smax(rect(x, v + 0.52, 0.27, 0.32, 0.08), abs(n - 0.24) - 0.17, 0.05), 3);
      carve(egg(ax - 0.07, v + 0.54, n - 0.42, 0.035, 0.13, 0.06), 0.03, 3);
      melt(egg(x, v + 0.76, n - 0.4, 0.13, 0.07, 0.08), 0.04, 3);
      add(egg(every(x, 3, 0.165), v + 0.2, n - 0.38, 0.092, 0.14, 0.1), 5);
      // Posts, slung round into the outer loops.
      add(tube(ax, v, n, grimace3Post), 2);
      add(tube(ax, v, n, grimace3Loop), 4);
    }
    if (v > 0) {
      // Upper jaw: two big teeth under a lip of cords.
      add(egg(ax - 0.125, v - 0.38, n - 0.5, 0.135, 0.2, 0.14), 5);
      add(tube(ax, v, n, grimace3Lip), 1);
      // Nose of a skull over the edge of the key, corded all round.
      add(egg(x, v - 0.86, n - 0.36, 0.26, 0.24, 0.16), 1);
      carve(egg(ax - 0.105, v - 0.85, n - 0.52, 0.07, 0.14, 0.12), 0.02, 7);
      add(tube(ax, v, n, grimace3Nose), 1);
      add(limb(x, v, n, 0, 1.0, 0.48, 0, 0.7, 0.57, 0.04, 0.05), 1);
    }
  }
  return dist();
}, { step: 0.68, defaults: { tooth: '#efe9dc', mouth: '#1a171c', eye: '#2a2a30' } });

// --- Grimey as Fuck: Logo Blank ------------------------------------------------------------------
// A tall plain key with the maker's mark on top: three little domed blobs with a notch in the foot and a cross
// cut into each, and short lines round them as if they were shaking.

const LOGO_BLOBS = [[0.0, 0.31, 0.0, 1.02], [-0.32, -0.21, 0.12, 0.96], [0.32, -0.23, -0.2, 0.96]];

model('a4ba560c', 'Grimey as Fuck', 'Logo Blank', 'body top low topmark mark', { top: 'body', low: 'top', topmark: 'mark', mark: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.1, 0.05, 1.26), 0);
  if (z > 1.0) {
    for (let i = 0; i < 3; i++) {
      const [a, b, t, k] = LOGO_BLOBS[i], c = cos(t), s = sin(t);
      const p = ((x - a) * c + (y - b) * s) / k, q = ((y - b) * c - (x - a) * s) / k;
      if (abs(p) > 0.45 || abs(q) > 0.45) continue;
      const d = smin(disc(p, q - 0.05, 0.25, 0.17), disc(abs(p) - 0.13, q + 0.07 + (p > 0 ? 0.03 : 0), 0.12, 0.12), 0.07);
      sink(d - 0.045, 0.05, 0);
      add(slab(d, z, 1.1, 1.255, 0.09), i ? 2 : 1);
      sink(min(line(p, q - 0.03, -0.085, -0.085, 0.085, 0.085, 0.026), line(p, q - 0.03, -0.085, 0.085, 0.085, -0.085, 0.026)), 0.045, i ? 4 : 3, 0.01);
      // The shaking lines: over the left shoulder and beside the right foot.
      const r = hypot(p, q), e = atan2(q, p);
      sink(max(abs(r - 0.35) - 0.018, abs(e - 1.9) - 0.42), 0.04, 0, 0.01);
      sink(max(abs(r - 0.35) - 0.018, abs(e + 0.25) - 0.45), 0.04, 0, 0.01);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Keyzen: Yongsu V1 ---------------------------------------------------------------------------
// A square puppy head with both ears up at the corners, bulging eyes, a wide thin smile and its tongue out.

const YONGSU_SMILE = [0, -0.6, 0.2, -0.6, 0.42, -0.53, 0.58, -0.42, 0.63, -0.34];

model('5b662e42', 'Keyzen', 'Yongsu V1', 'body ear eye glint nose tongue cheek chin mouth', { ear: 'body', glint: 'eye', tongue: 'nose', cheek: 'body', chin: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.93, 0.28, 0, 1.14), n - 0.36, 0.22), 0);
  // Ears: broad soft peaks that grow out of the top corners, hollow in front, the head dipping between them.
  carve(egg(x, v - 1.12, n - 0.1, 0.52, 0.3, 0.6), 0.2, 0);
  melt(limb(ax, v, n, 0.58, 0.56, 0.0, 0.8, 0.98, 0.08, 0.38, 0.17), 0.12, 0);
  carve(egg((ax - 0.72) * 0.94 - (v - 0.78) * 0.34, (v - 0.78) * 0.94 + (ax - 0.72) * 0.34, n - 0.52, 0.17, 0.22, 0.14), 0.1, 0);
  if (n > -0.05) paint(disc((ax - 0.76) * 0.94 - (v - 0.88) * 0.34, (v - 0.88) * 0.94 + (ax - 0.76) * 0.34, 0.19, 0.24), 1);
  if (n > 0) {
    // Muzzle, then the smile cut into it.
    melt(egg(x, v + 0.32, n - 0.28, 0.56, 0.3, 0.2), 0.16, 0);
    paint(-0.62 + 0.28 * ax * ax - v > 0 ? -1 : 1, 7);
    let m = 9;
    for (let i = 2; i < YONGSU_SMILE.length; i += 2) m = min(m, line(ax, v, YONGSU_SMILE[i - 2], YONGSU_SMILE[i - 1], YONGSU_SMILE[i], YONGSU_SMILE[i + 1], 0.02));
    sink(m, 0.06, 8);
    add(smax(egg(x, v + 0.68, n - 0.42, 0.19, 0.28, 0.1), v + 0.6, 0.03), 5);
    add(egg(x, v + 0.24, n - 0.47, 0.18, 0.135, 0.1), 4);
    // Eyes in thick lids.
    melt(egg(ax - 0.45, v - 0.12, n - 0.34, 0.25, 0.235, 0.12), 0.05, 0);
    add(egg(ax - 0.45, v - 0.13, n - 0.38, 0.19, 0.19, 0.15), 2);
    if (material() === 2) paint(min(disc(ax - 0.4, v - 0.18, 0.085, 0.09), disc(ax - 0.53, v - 0.03, 0.045, 0.045)), 3);
    if (dist() < 0.06) paint(disc(ax - 0.72, v + 0.22, 0.1, 0.095), 6);
  }
  return dist();
}, { step: 0.7 });

// --- Keyzen: Chibi -------------------------------------------------------------------------------
// A little winged monster that is mostly head: ears like horns, a plaster cross on the forehead, huge eyes and a
// muzzle like a mask that runs out into points, over a small belly with a badge.

const CHIBI_MASK = [0, 0.2, 0.1, 0.15, 0.24, 0.02, 0.44, -0.04, 0.66, 0.0, 0.94, 0.15, 0.87, -0.12, 0.72, -0.24, 0.7, -0.48, 0.42, -0.48, 0, -0.56];
const CHIBI_BADGE = [-0.1, -0.98, 0, -0.95, 0.13, -0.85, 0.16, -0.64, 0.08, -0.71, 0, -0.62, -0.1, -0.62];
const CHIBI_WING = [0.8, -0.26, 1.17, -0.16, 1.15, -0.36, 1.06, -0.37, 1.04, -0.5, 0.95, -0.48, 0.9, -0.6, 0.8, -0.56];

model('49a45a7e', 'Keyzen', 'Chibi', 'body mask eye glint cross belly badge wing fang mouth', { mask: 'body', belly: 'mask', badge: 'cross', wing: 'cross', fang: 'mask', mouth: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.3, 0, 1.18), n - 0.26, 0.16), 0);
  melt(tube(ax, v, n, [0.56, 0.54, 0.02, 0.34, 0.83, 0.79, 0.06, 0.24, 1.0, 0.92, 0.08, 0.1]), 0.08, 0);
  add(smax(poly(ax, v, CHIBI_WING), abs(n - 0.08) - 0.06, 0.03), 7);
  if (n > 0) {
    // Head above, body below, with a dent between them.
    melt(smax(egg(x, v - 0.2, n - 0.2, 0.86, 0.76, 0.26), -0.42 - v, 0.05), 0.06, 0);
    // Belly, arms and feet.
    melt(egg(x, v + 0.78, n - 0.3, 0.34, 0.34, 0.16), 0.04, 5);
    if (dist() < 0.08) raise(poly(ax, v, CHIBI_BADGE), 0.04, 6, 0.01);
    melt(limb(ax, v, n, 0.74, -0.5, 0.24, 0.46, -0.76, 0.4, 0.17, 0.13), 0.03, 0);
    melt(egg(ax - 0.74, v + 0.92, n - 0.36, 0.25, 0.19, 0.22), 0.03, 0);
    // The mask.
    melt(smax(poly(ax, v, CHIBI_MASK) - 0.02, n - 0.5 + 0.12 * ax, 0.1), 0.03, 1);
    melt(egg(x, v + 0.22, n - 0.38, 0.46, 0.24, 0.2), 0.1, 1);
    const u = x * 9, f = abs(u - floor(u) - 0.5) * 2;
    if (dist() < 0.08) sink(max(abs(v + 0.24 - 0.34 * x * x - 0.06 * f) - 0.02, ax - 0.4), 0.05, 9, 0.01);
    add(egg(ax - 0.31, v + 0.2, n - 0.53, 0.05, 0.085, 0.06), 8);
    // Eyes and the cross.
    const p = (ax - 0.42) * 0.98 + (v - 0.27) * 0.17, q = (v - 0.27) * 0.98 - (ax - 0.42) * 0.17;
    add(smax(disc(p, q, 0.205, 0.265), n - 0.5, 0.05), 2);
    add(smax(disc(ax - 0.36, v - 0.33, 0.1, 0.125), n - 0.53, 0.04), 3);
    add(smax(disc(ax - 0.54, v - 0.11, 0.065, 0.055), n - 0.53, 0.04), 3);
    const g = (x + v - 0.68) * 0.707, h = (x - v + 0.68) * 0.707;
    if (dist() < 0.2) raise(min(rect(g, h, 0.235, 0.075, 0.02), rect(g, h, 0.075, 0.235, 0.02)), 0.08, 4, 0.015);
  }
  return dist();
}, { step: 0.65, defaults: { glint: '#f6f3ee' } });

// --- Keyzen: Francis -----------------------------------------------------------------------------
// A duck shaped like a marshmallow, with a beret on top, blushing cheeks and a thin scarf knotted to one side.

const FRANCIS_TAILS = [[-0.18, -0.32, -0.37, -0.62], [-0.18, -0.32, -0.02, -0.66]];

model('81ac3854', 'Keyzen', 'Francis', 'body beret eye beak cheek scarf wing foot', { beret: 'body', eye: 'beret', beak: 'body', cheek: 'scarf', scarf: 'beret', wing: 'body', foot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(box(x, y, z - 0.66, 0.97 - 0.05 * z, 0.97 - 0.05 * z, 0.62, 0.42), n - 0.46, 0.3), 0.03 - z, 0.04), 0);
  // Wings against the flanks, and two flat feet that stick out below.
  melt(limb(ax, y, z, 0.9, -0.3, 0.74, 1.05, -0.4, 0.4, 0.13, 0.06), 0.03, 6);
  add(smax(egg(ax - 0.5, y + 0.75, z - 0.06, 0.24, 0.24, 0.12), 0.01 - z, 0.03), 7);
  if (z > 0.9) {
    add(egg((x - 0.06) * 0.99 + (y - 0.34) * 0.1, (y - 0.34) * 0.99 - (x - 0.06) * 0.1, z - 1.25, 0.36, 0.215, 0.13), 1);
    melt(ball(x - 0.1, y - 0.32, z - 1.38, 0.04), 0.03, 1);
  }
  if (n > 0 && ball(x, v + 0.1, n - 0.3, 0.9) < 0.3) {
    const d = dist(), top = (h) => d - h;
    add(smax(disc(ax - 0.43, v - 0.22, 0.125, 0.115), top(0.05), 0.05), 2);
    add(egg(x, v - 0.07, n - 0.5, 0.29, 0.1, 0.12), 3);
    add(smax(disc(ax - 0.58, v - 0.03, 0.13, 0.065), top(0.04), 0.04), 4);
    // The scarf: a cord that is longer on one side, a knot and two leaves.
    add(smax(min(line(x, v, -0.72, -0.17, -0.18, -0.32, 0.055), line(x, v, -0.18, -0.32, 0.5, -0.25, 0.055)), top(0.05), 0.04), 5);
    for (const [a, b, c, e] of FRANCIS_TAILS) {
      const l = hypot(c - a, e - b), t = clamp(((x - a) * (c - a) + (v - b) * (e - b)) / (l * l)), w = 0.03 + 0.17 * t * (1.12 - t);
      add(smax(hypot(x - a - (c - a) * t, v - b - (e - b) * t) - w, top(0.05), 0.04), 5);
    }
    add(egg(x + 0.18, v + 0.32, n - 0.47, 0.085, 0.075, 0.08), 5);
  }
  return dist();
}, { step: 0.7 });

// --- Namong: Balrog ------------------------------------------------------------------------------
// A demon's skull of cast metal, jaws wide open between two ribbed ram horns, laid over a block of flowing resin
// with a mane of flames behind it.

const BALROG_HORN = [0.22, 0.42, 0.46, 0.13, 0.5, 0.58, 0.4, 0.175, 0.82, 0.48, 0.32, 0.19, 1.0, 0.18, 0.34, 0.175, 0.98, -0.16, 0.44, 0.145, 0.83, -0.44, 0.52, 0.11, 0.76, -0.76, 0.56, 0.03];
const BALROG_JAW = [0.4, -0.04, 0.4, 0.12, 0.34, -0.4, 0.44, 0.09, 0.2, -0.7, 0.5, 0.09, 0, -0.8, 0.54, 0.11];
const BALROG_BROW = [0.04, 0.2, 0.74, 0.06, 0.24, 0.38, 0.7, 0.08, 0.46, 0.5, 0.52, 0.08];

const balrogReach = (x, y, z, h) => {
  let best = 9, at = 0, far = 0;
  for (let i = 0; i < h.length - 4; i += 4) {
    const a = h[i + 4] - h[i], b = h[i + 5] - h[i + 1], c = h[i + 6] - h[i + 2], l = hypot(a, b, c);
    const t = clamp(((x - h[i]) * a + (y - h[i + 1]) * b + (z - h[i + 2]) * c) / (l * l));
    const d = hypot(x - h[i] - a * t, y - h[i + 1] - b * t, z - h[i + 2] - c * t) - lerp(h[i + 3], h[i + 7], t);
    if (d < best) { best = d; at = far + l * t; }
    far += l;
  }
  return at;
};

const balrogSpike = (x, y, z, v) => { let d = 9; for (let i = 0; i < v.length; i += 7) d = min(d, limb(x, y, z, v[i], v[i + 1], v[i + 2], v[i + 3], v[i + 4], v[i + 5], v[i + 6], 0.015)); return d; };

model('51555678', 'Namong', 'Balrog', 'body flame head horn eye maw tooth', { flame: 'body', horn: 'head', tooth: 'head', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The block, its front sloping back, all slow waves.
  add(smax(cap(x, y, z, 0.8, 0.1, 0, 0.95), n - 0.32, 0.12), 0);
  if (dist() < 0.09) swell(0.022 * sin(8 * z + 5 * noise(x * 1.7, y * 1.7, z * 1.7, 4) + 4 * abs(x) - 3 * y));
  // Flames.
  const fl = egg(x, y - 0.5, z - 1.04, 0.68, 0.46, 0.56);
  if (fl < 0.3) {
    const k = every(x + 0.05 * sin(z * 9), 6, 0.22);
    melt(fl, 0.08, 1);
    add(limb(k, y, z, 0, 0.5, 1.24 - 0.3 * x * x, 0, 0.78, 1.72 - 0.8 * x * x, 0.15, 0.03), 1);
    add(limb(k - 0.11, y, z, 0, 0.3, 1.24 - 0.3 * x * x, 0, 0.44, 1.7 - 0.8 * x * x, 0.13, 0.03), 1);
    if (dist() < 0.1 && material() === 1) swell(0.07 * noise(x * 7, y * 7, z * 5, 8) - 0.03);
  }
  if (dist() > 0.8) return dist() - 0.65;
  if (n > -0.1) {
    // Skull: narrow at the snout, brows like blades, a crest of plates climbing from between the eyes.
    melt(egg(x, v - 0.26, n - 0.3, 0.6, 0.4, 0.34), 0.03, 2);
    melt(limb(x, v, n, 0, 0.36, 0.52, 0, 0.0, 0.68, 0.2, 0.17), 0.08, 2);
    melt(limb(ax, v, n, 0.5, 0.14, 0.44, 0.34, -0.14, 0.52, 0.13, 0.1), 0.05, 2);
    carve(egg((ax - 0.29) * 0.93 - (v - 0.25) * 0.36, (v - 0.25) * 0.93 + (ax - 0.29) * 0.36, n - 0.68, 0.18, 0.11, 0.16), 0.03, 5);
    add(egg((ax - 0.29) * 0.93 - (v - 0.25) * 0.36, (v - 0.25) * 0.93 + (ax - 0.29) * 0.36, n - 0.6, 0.15, 0.09, 0.1), 4);
    add(tube(ax, v, n, BALROG_BROW), 2);
    add(balrogSpike(ax, v, n, [0.03, 0.4, 0.68, 0.1, 0.78, 0.6, 0.08, 0.14, 0.46, 0.64, 0.3, 0.8, 0.5, 0.09]), 2);
    carve(limb(ax, v, n, 0.05, 0.16, 0.86, 0.09, 0.03, 0.86, 0.035, 0.03), 0.02, 4);
    // Jaws.
    add(egg(x, v + 0.42, n - 0.4, 0.34, 0.4, 0.17), 5);
    add(tube(ax, v, n, BALROG_JAW), 2);
    melt(egg(ax - 0.3, v + 0.6, n - 0.46, 0.1, 0.15, 0.12), 0.03, 2);
    add(balrogSpike(ax, v, n, [0.26, -0.06, 0.62, 0.27, -0.46, 0.66, 0.085, 0.13, -0.1, 0.72, 0.14, -0.28, 0.76, 0.055, 0.045, -0.12, 0.76, 0.045, -0.24, 0.78, 0.045, 0.15, -0.74, 0.56, 0.2, -0.5, 0.66, 0.06]), 6);
    // Horns.
    const h = tube(ax, v, n, BALROG_HORN);
    if (h < 0.1) { const q = balrogReach(ax, v, n, BALROG_HORN) * 8, f = q - floor(q); add((h + 0.045 * f * f) * 0.9, 3); } else add(h, 3);
  }
  return dist();
}, { step: 0.6, defaults: { maw: '#171316' } });

// --- Namong: Dokkaebi ----------------------------------------------------------------------------
// A Korean goblin mask that covers the whole key: spiral eyes, a broad nose, tusks beside a row of teeth, small
// branching horns on the corners and curls everywhere else.

const DOKK_BROW = [0.1, 0.42, 0.52, 0.08, 0.3, 0.56, 0.48, 0.1, 0.56, 0.58, 0.36, 0.09, 0.84, 0.44, 0.24, 0.05];
const DOKK_LIP = [0, -0.17, 0.52, 0.06, 0.24, -0.15, 0.5, 0.07, 0.5, -0.06, 0.4, 0.075, 0.74, -0.2, 0.3, 0.065, 0.78, -0.46, 0.28, 0.05];
const DOKK_CHIN = [0, -0.78, 0.42, 0.075, 0.3, -0.76, 0.4, 0.07, 0.52, -0.92, 0.32, 0.05];
const DOKK_TUSK = [0.43, -0.25, 0.42, 0.1, 0.5, -0.46, 0.5, 0.105, 0.58, -0.66, 0.5, 0.07, 0.7, -0.84, 0.44, 0.015];
const DOKK_HORN = [0.56, 0.7, 0.16, 0.08, 0.8, 0.82, 0.18, 0.095, 0.98, 0.84, 0.18, 0.05];

model('426c8080', 'Namong', 'Dokkaebi', 'body eye horn bead tusk tooth mouth', { eye: 'tusk', horn: 'tusk', bead: 'horn', tusk: 'body', tooth: 'tusk' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.1, 1.2, 0.26, 0.12), 0);
  // Only the nose stands far out: away from it, step right up to the relief.
  const nose = ball(x, v - 0.16, n - 0.64, 0.42);
  if (dist() > 0.5 && nose > 0.05) return min(dist() - 0.4, nose);
  // Curling clouds in relief on the flanks and round the edge of the face.
  if (dist() < 0.08 && (n < 0.2 || ax > 0.62 || v > 0.66)) {
    const p = abs(y) < ax ? y : ax, a = p * 2 + 0.25, b = z * 2.1 + 0.5 * floor(a), q = a - floor(a) - 0.5, r = b - floor(b) - 0.5;
    swell(0.035 * sin(hypot(q, r) * 19 + atan2(r, q)));
  }
  if (n > 0) {
    // Forehead lumps, brows and cheeks.
    melt(egg(x, v - 0.3, n - 0.2, 0.6, 0.4, 0.2), 0.08, 0);
    melt(ball(every(x, 3, 0.2), v - 0.74 + 0.4 * x * x, n - 0.24, 0.1), 0.03, 0);
    add(tube(ax, v, n, DOKK_BROW), 0);
    add(limb(ax, v, n, 0.12, 0.6, 0.4, 0.5, 0.76, 0.26, 0.05, 0.05), 0);
    melt(egg(ax - 0.62, v + 0.0, n - 0.26, 0.2, 0.14, 0.12), 0.05, 0);
    // Eyes with rings in them.
    const e = hypot(ax - 0.48, v - 0.26);
    carve(egg(ax - 0.48, v - 0.26, n - 0.46, 0.26, 0.25, 0.12), 0.03, 0);
    add(egg(ax - 0.48, v - 0.26, n - 0.35, 0.225, 0.22, 0.14) + (n > 0.3 && e < 0.22 ? 0.022 * cos(e * 66) + 0.012 : 0.01), 1);
    // Nose.
    melt(limb(x, v, n, 0, 0.48, 0.46, 0, 0.13, 0.7, 0.12, 0.22), 0.04, 0);
    melt(egg(ax - 0.23, v - 0.05, n - 0.56, 0.15, 0.13, 0.15), 0.03, 0);
    melt(egg(x, v - 0.13, n - 0.76, 0.19, 0.16, 0.18), 0.04, 0);
    if (n > 0.55 && dist() < 0.05) paint(disc(ax - 0.17, v - 0.0, 0.062, 0.052), 6);
    // Mouth: a dark pit, two rows of teeth, tusks at the corners.
    carve(max(poly(ax, v, [0, -0.24, 0.5, -0.14, 0.66, -0.3, 0.5, -0.7, 0, -0.74]), 0.2 - n), 0.03, 6);
    add(tube(ax, v, n, DOKK_LIP), 0);
    add(tube(ax, v, n, DOKK_CHIN), 0);
    const t = max(abs(abs(ax - 0.135) - 0.066) - 0.036, 0), o = max(abs(n - 0.4) - 0.08, 0);
    const k = min(hypot(t, max(abs(v + 0.36) - 0.05, 0), o), hypot(t, max(abs(v + 0.61) - 0.05, 0), o)) - 0.022;
    add(k, 5);
    add(limb(ax, v, n, 0.33, -0.62, 0.38, 0.35, -0.42, 0.44, 0.055, 0.02), 5);
    add(tube(ax, v, n, DOKK_TUSK), 4);
    // Curls in the lower corners and beard below the lip.
    if (dist() < 0.3) add(coil(ax - 0.84, v + 0.74, n - 0.24, 0.16, 1.4, 0.035), 0);
    if (dist() < 0.05 && v < -0.86 && ax < 0.5) swell(0.025 * sin(x * 38));
  }
  // Horns and the bead between them.
  add(min(tube(ax, v, n, DOKK_HORN), limb(ax, v, n, 0.76, 0.82, 0.18, 0.72, 1.04, 0.22, 0.075, 0.05), limb(ax, v, n, 0.88, 0.84, 0.18, 0.95, 1.02, 0.22, 0.07, 0.045)), 2);
  add(ball(x, v - 0.92, n - 0.12, 0.105), 3);
  return dist();
}, { step: 0.5, defaults: { mouth: '#141116' } });

// --- Namong: Jujak -------------------------------------------------------------------------------
// The red bird of the south, square as its key: a scowl of long feathers, a great beak, quills on its throat and a
// crest standing up behind.

const JUJAK_PLUMES = [
  [0.16, 0.43, 0.62, 0.075, 0.38, 0.6, 0.54, 0.09, 0.68, 0.76, 0.36, 0.1, 0.98, 0.72, 0.14, 0.03],
  [0.08, 0.66, 0.44, 0.08, 0.26, 0.9, 0.28, 0.1, 0.52, 1.0, 0.12, 0.08, 0.76, 0.96, 0.0, 0.03],
  [0.34, 0.12, 0.44, 0.08, 0.6, 0.06, 0.36, 0.08, 0.98, 0.18, 0.2, 0.03],
  [0.3, 0.0, 0.44, 0.08, 0.56, -0.18, 0.36, 0.08, 0.99, -0.16, 0.22, 0.03],
  [0.28, -0.1, 0.42, 0.07, 0.56, -0.4, 0.36, 0.075, 0.98, -0.46, 0.26, 0.03],
  [0.4, -0.34, 0.38, 0.06, 0.6, -0.64, 0.34, 0.07, 0.9, -0.78, 0.3, 0.03],
];

model('9384040', 'Namong', 'Jujak', 'body beak eye ring lash quill crest dot', { eye: 'beak', ring: 'body', lash: 'body', quill: 'body', crest: 'quill', dot: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.12, 1.16, 0.28, 0.14), 0);
  if (dist() > 0.9) return dist() - 0.75;
  if (dist() < 0.09) swell(0.045 * scales(abs(y) < ax && n < 0.24 ? y : x, (n < 0.24 ? z : v) + 0.03 * sin(x * 20), 0.26, 0.2) - 0.034);
  // Crest: a fan of feathers.
  add(smax(hypot(x * 0.9, (n - 0.1) * 1.4, max(0, abs(v - 0.94) - 0.16)) - 0.17 + 0.012 * sin(x * 60), v - 1.2, 0.03), 6);
  if (n > -0.05) {
    // Hollows for the eyes under the brow.
    carve(egg(ax - 0.48, v - 0.44, n - 0.46, 0.27, 0.18, 0.16), 0.05, 4);
    paint(max(disc(ax - 0.5, v - 0.36, 0.3, 0.2), 0.1 - n), 4);
    if (material() === 4 && dist() < 0.06) swell(0.02 * sin(atan2(v - 0.48, ax - 0.48) * 22));
    const p = (ax - 0.48) * 0.92 + (v - 0.4) * 0.39, q = (v - 0.4) * 0.92 - (ax - 0.48) * 0.39;
    add(egg(p, q, n - 0.36, 0.26, 0.18, 0.1), 3);
    add(egg(p, q - 0.01, n - 0.42, 0.2, 0.125, 0.09), 2);
    // Feathers sweep out from the beak on all sides.
    for (const t of JUJAK_PLUMES) { const d = tube(ax, v, n, t); add(d < 0.05 ? d + 0.012 * sin((v * 0.7 + ax) * 34) : d, 0); }
    // Throat quills, fanned.
    for (let i = -3; i < 4; i++) { const a = 0.085 * i, b = 0.125 * i; if (abs(x - b) < 0.3) add(limb(x, v, n, a, -0.14, 0.44, b, -0.66 + 0.022 * i * i, 0.46, 0.035, 0.062), 5); }
    // Beak: a broad ridge that hooks down over the lower half.
    add(egg(x, v + 0.12, n - 0.48, 0.19, 0.12, 0.14), 1);
    const b = smin(limb(x * 0.8, v, n, 0, 0.56, 0.44, 0, 0.18, 0.62, 0.15, 0.27), limb(x * 0.8, v, n, 0, 0.14, 0.68, 0, -0.14, 0.72, 0.23, 0.09), 0.08);
    add(b, 1);
    if (b < 0.03) sink(line(ax, v, 0.05, -0.14, 0.34, 0.06, 0.02), 0.04, 1, 0.01);
  }
  add(ball(ax - 0.74, v + 0.86, n - 0.28, 0.09), 7);
  return dist();
}, { step: 0.6 });

// --- Artkey: Noface ------------------------------------------------------------------------------
// A tall oval mask looking out of a hood as wide as the key, with two sleeves folded in front of it.

const NOFACE_TEAR = [0.27, 0.09, 0.35, 0.15, 0.45, 0.12, 0.48, -0.04, 0.43, -0.25, 0.33, -0.42, 0.31, -0.22];
const NOFACE_SLEEVE = [1.0, -0.42, 0.12, 0.08, 0.9, -0.76, 0.27, 0.12, 0.6, -0.97, 0.36, 0.115, 0.26, -1.02, 0.35, 0.05];

model('c103f6c6', 'Artkey', 'Noface', 'body hood mask tri eye tear lip hand', { hood: 'body', mask: 'body', tri: 'mask', eye: 'mask', tear: 'tri', lip: 'eye', hand: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.92, 0.3, 0, 0.72), 0);
  melt(smax(egg(x, y - 0.06, z - 0.62, 1.0, 0.98, 0.8), n - 0.46, 0.16), 0.06, 1);
  if (n > 0) {
    melt(tube(ax, v, n, NOFACE_SLEEVE), 0.03, 7);
    // The mask, domed, set into a rim.
    const d = disc(x, v - 0.03, 0.7, 0.9);
    carve(max(d - 0.05, 0.36 - n), 0.04, 1);
    add(smax(egg(x, v - 0.03, n - 0.18, 0.7, 0.9, 0.42), d, 0.04), 2);
    melt(limb(x, v, n, 0, 0.24, 0.51, 0, -0.26, 0.54, 0.05, 0.08), 0.14, 2);
    if (dist() < 0.06) {
      sink(poly(ax, v, [0.2, 0.74, 0.43, 0.45, 0.19, 0.48]) - 0.015, 0.03, 3, 0.02);
      sink(poly(ax, v, NOFACE_TEAR) - 0.012, 0.04, 5, 0.02);
      melt(egg(ax - 0.31, v - 0.36, n - 0.53, 0.19, 0.06, 0.04), 0.03, 2);
      sink(disc(ax - 0.31, v - 0.28, 0.16, 0.065), 0.04, 4, 0.02);
      melt(egg(x, v + 0.68, n - 0.47, 0.22, 0.07, 0.05), 0.05, 2);
      sink(disc(x, v + 0.6, 0.21, 0.055), 0.05, 6, 0.02);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Artkey: Moxie -------------------------------------------------------------------------------
// A small bear in a pilot's headset: a mirrored visor over half its face, a white muzzle poking out below, fur
// standing up round the cheeks and straps crossed over its chest.

const MOXIE_BAND = [1.0, 0.1, 0.02, 0.1, 0.9, 0.52, 0.04, 0.1, 0.62, 0.84, 0.08, 0.1, 0.3, 0.98, 0.1, 0.1, 0, 1.02, 0.12, 0.1];
const MOXIE_STRAP = [1.0, -0.34, 0.12, 0.075, 0.66, -0.68, 0.4, 0.075, 0.3, -0.92, 0.44, 0.075, 0, -1.02, 0.42, 0.075];
const MOXIE_TUFTS = [0.56, 0.08, 0.4, 0.93, 0.1, 0.36, 0.13, 0.55, -0.08, 0.4, 0.98, -0.17, 0.36, 0.14, 0.48, -0.21, 0.4, 0.87, -0.4, 0.36, 0.14, 0.39, -0.31, 0.4, 0.73, -0.62, 0.36, 0.14, 0.26, -0.38, 0.4, 0.51, -0.77, 0.36, 0.13];

const moxieTuft = (x, y, z) => { let d = 9; for (let i = 0; i < MOXIE_TUFTS.length; i += 7) d = min(d, limb(x, y, z, MOXIE_TUFTS[i], MOXIE_TUFTS[i + 1], MOXIE_TUFTS[i + 2], MOXIE_TUFTS[i + 3], MOXIE_TUFTS[i + 4], MOXIE_TUFTS[i + 5], MOXIE_TUFTS[i + 6], 0.02)); return d; };

/** The other Moxies are pugs: a flat dark face between plates of armour, under ears, a hood or a crown. */
const moxiePug = (top) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.12, 0, 0.8), n - 0.3, 0.1), 0);
  add(egg(x, v - 0.12, n - 0.0, 0.92, 0.84, 0.62), 10);
  if (dist() > 0.75) return dist() - 0.35;
  if (top === 'ears') {
    const e = poly(ax, v, [0.3, 0.66, 0.84, 0.5, 0.86, 0.86, 0.72, 1.28, 0.5, 1.0]);
    add(smax(e - 0.02, abs(n - 0.06) - 0.15, 0.08), 4);
    carve(max(e + 0.1, 0.12 - n), 0.05, 5);
  } else if (top === 'spikes') {
    for (const [a, b, c, d, q] of [[-0.62, 0.62, -0.82, 1.08, 0.2], [0.02, 0.86, 0.06, 1.42, 0.2], [0.62, 0.62, 0.84, 1.1, 0.2]]) add(limb(x, v, n, a, b, 0.2, c, d, 0.2, q, 0.02), 4);
  } else if (top === 'crown') {
    // A crown of five points, the middle one highest.
    for (const [a, b, r] of [[0, 1.3, 0.17], [0.36, 1.12, 0.15], [0.68, 0.92, 0.14]]) add(limb(ax, v, n, a * 0.8, 0.56, 0.42, a, b, 0.24, r, 0.03), 4);
  }
  // Round cups at the sides.
  { const cu = v - 0.04, cw = (n - 0.14) * 0.94 - (ax - 0.98) * 0.34, ck = (ax - 0.98) * 0.94 + (n - 0.14) * 0.34, cr = hypot(cu, cw);
    add(smax(cr - 0.3, abs(ck) - 0.12, 0.05), 6);
    if (ck > 0.02) carve(smax(abs(cr - 0.17) - 0.04, 0.07 - ck, 0.02), 0.02, 1); }
  if (n > 0) {
    add(egg(x, v - 0.02, n - 0.26, 0.72, 0.66, 0.42), 7);
    if (dist() < 0.06 && material() === 7) swell(0.03 * noise(x * 9, v * 9, n * 6, 3) - 0.01);
    // Plates over the brow and the cheeks, a ridge down the middle.
    const w = top === 'crown' ? 0.1 : 0;
    raise(poly(ax, v, [0.06, 0.34 + w, 0.1, 0.72, 0.5, 0.74, 0.8, 0.46, 0.66, 0.36, 0.34, 0.3 + w]) - 0.02, 0.13, 10, 0.05);
    raise(poly(ax, v, [0.68, 0.18, 0.94, 0.24, 0.96, -0.3, 0.7, -0.62, 0.48, -0.6, 0.62, -0.16]) - 0.02, 0.1, 10, 0.05);
    add(limb(x, v, n, 0, 0.26, 0.68, 0, 0.84, 0.56, 0.07, 0.09), 8);
    // Eyes, the right one behind a ring.
    add(ball(ax - 0.34, v - 0.14, n - 0.6, 0.12), 9);
    if (x > 0 && top !== 'crown') add(hypot(hypot(x - 0.35, v - 0.14) - 0.17, n - 0.68) - 0.045, 8);
    else add(tube(ax, v, n, [0.16, 0.2, 0.7, 0.04, 0.36, 0.28, 0.68, 0.05, 0.56, 0.18, 0.58, 0.04]), 8);
    // Jowls, a broad nose, a chin tucked under.
    melt(egg(ax - 0.21, v + 0.25, n - 0.64, 0.27, 0.25, 0.22), 0.05, 2);
    melt(egg(x, v + 0.52, n - 0.52, 0.28, 0.13, 0.2), 0.05, 2);
    if (dist() < 0.06) sink(min(line(x, v, 0, -0.1, 0, -0.38, 0.02), line(ax, v, 0, -0.38, 0.34, -0.48, 0.022)), 0.04, 3, 0.01);
    add(egg(x, v + 0.04, n - 0.86, 0.17, 0.11, 0.1), 3);
    if (top === 'crown') add(tube(ax, v, n, [0.24, -0.12, 0.84, 0.05, 0.56, -0.2, 0.72, 0.07, 0.86, -0.12, 0.5, 0.06, 0.98, 0.08, 0.42, 0.02]), 8);
    // Collar in segments.
    add(tube(ax, v, n, [0.98, -0.42, 0.14, 0.1, 0.62, -0.76, 0.42, 0.13, 0, -0.9, 0.5, 0.14]), 10);
    if (material() === 10 && v < -0.5) sink(abs(every(x, 4, 0.24)) - 0.014, 0.04, 10, 0.02);
  }
  if (top === 'hood') {
    add(smax(egg(x, v - 0.2, n - 0.06, 0.98, 0.94, 0.68), -egg(x, v - 0.02, n - 0.5, 0.74, 0.78, 0.6), 0.05), 4);
    add(egg(ax - 0.74, v - 0.86, n - 0.0, 0.25, 0.25, 0.16), 6);
    carve(egg(ax - 0.74, v - 0.86, n - 0.18, 0.13, 0.13, 0.1), 0.03, 5);
    add(tube(x, v, n, [0.62, 0.62, 0.5, 0.11, 0.72, 0.86, 0.5, 0.12, 0.6, 1.06, 0.44, 0.09, 0.72, 1.26, 0.4, 0.03]), 5);
  }
  if (top === 'spikes' && n > 0) {
    add(smax(egg(ax - 0.34, v - 0.2, n - 0.62, 0.38, 0.32, 0.32), 0.6 - n, 0.05), 8);
    add(egg(ax - 0.34, v - 0.2, n - 0.68, 0.29, 0.24, 0.32), 1);
  }
  return dist();
};

model('1d23c6ea', 'Artkey', 'Moxie', 'body visor muzzle nose ear inner cup fur strap eye plate', { ear: 'body', inner: 'ear', cup: 'body', strap: 'cup', nose: 'inner' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.12, 0, 0.8), n - 0.3, 0.1), 0);
  // Ears behind the band.
  const ep = (ax - 0.56) * 0.94 - (v - 0.98) * 0.34, eq = (v - 0.98) * 0.94 + (ax - 0.56) * 0.34;
  add(smax(egg(ep, eq, n - 0.02, 0.31 - 0.12 * max(0, eq), 0.36, 0.16), -egg(ep, eq - 0.02, n - 0.2, 0.17, 0.23, 0.13), 0.04), 4);
  if (n > 0.03 && material() === 4) paint(disc(ep, eq - 0.02, 0.18, 0.24), 5);
  // Head.
  melt(egg(x, v - 0.16, n - 0.04, 0.88, 0.84, 0.66), 0.03, 7);
  if (dist() < 0.08 && material() === 7) swell(0.05 * noise(x * 11, v * 6, n * 6, 3) - 0.025);
  // Headset.
  add(tube(ax, v, n, MOXIE_BAND), 0);
  const cu = v - 0.08, cw = (n - 0.16) * 0.94 - (ax - 1.0) * 0.34, ck = (ax - 1.0) * 0.94 + (n - 0.16) * 0.34, cr = hypot(cu * 0.85, cw);
  add(smax(cr - 0.34, abs(ck) - 0.13, 0.05), 0);
  carve(smax(abs(cr - 0.19) - 0.05, 0.08 - ck, 0.02), 0.02, 6);
  if (ck > 0.08 && material() === 0) paint(rect(cu, cw, 0.1, 0.03, 0.02), 6);
  if (n > 0) {
    // Chest: fur parted down the middle, straps over it.
    melt(egg(x, v + 0.66, n - 0.24, 0.8, 0.36, 0.26), 0.04, 7);
    melt(egg(x, v + 0.5, n - 0.36, 0.42, 0.34, 0.24), 0.05, 2);
    if (dist() < 0.08 && (material() === 7 || material() === 2)) swell(0.05 * noise(x * 12, v * 5, n * 5, 7) - 0.02);
    melt(moxieTuft(ax, v, n), 0.02, 7);
    if (dist() < 0.06 && material() === 7) swell(0.04 * noise(x * 6, v * 14, n * 6, 5) - 0.02);
    add(tube(ax, v, n, MOXIE_STRAP), 8);
    // Visor, arched over the muzzle.
    const g = smax(rect(x, v - 0.42, 0.88, 0.46, 0.4), 0.33 - hypot(x, (v + 0.14) * 0.9), 0.08);
    add(smax(g, egg(x, v - 0.16, n - 0.04, 0.98, 0.94, 0.76), 0.06), 1);
    // Muzzle, nose and mouth.
    melt(egg(x, v + 0.11, n - 0.66, 0.32, 0.27, 0.32), 0.06, 2);
    melt(egg(ax - 0.11, v + 0.2, n - 0.78, 0.16, 0.13, 0.15), 0.04, 2);
    if (dist() < 0.06) sink(min(line(x, v, 0, -0.1, 0, -0.25, 0.02), line(ax, v, 0, -0.25, 0.19, -0.32, 0.02)), 0.04, 3, 0.01);
    add(egg(x, v - 0.02, n - 0.91, 0.17, 0.115, 0.11), 3);
  }
  return dist();
}, { step: 0.62, shapes: {
  pug: { map: moxiePug('ears'), of: (name) => name === 'Neo Bushido' || name === 'Neural Divide' },
  hooded: { map: moxiePug('hood'), of: (name) => name === 'Neon Rising' },
  goggles: { map: moxiePug('spikes'), of: (name) => name === 'GL4SS' },
  samurai: { map: moxiePug('crown'), of: (name) => name === 'Gravjack' },
} });

// --- Artkey: Saua --------------------------------------------------------------------------------
// A fat caterpillar that fills the key: its back lies in folds, and two small cross eyes look out over a big
// smooth lip.

model('9a91058a', 'Artkey', 'Saua', 'body eye snout glint', { snout: 'body', glint: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(egg(x, y - 0.1, z - 0.02, 1.16, 1.2, 1.24), box(x, y, z - 0.5, 1.0, 1.02, 1.0, 0.42), 0.16), -z, 0.04), 0);
  // Folds across the back, down both flanks; they die away towards the face.
  if (dist() < 0.12) {
    const t = (y + 0.34 * z + 0.1 * x * x + 0.05 * sin(x * 4 + y * 5)) * 5.4, f = t - floor(t), w = smooth(-0.5, 0.0, v + 0.25 * ax);
    swell(w * (0.085 * sqrt(max(0, 1 - f)) * smooth(0, 0.12, f) - 0.05));
  }
  if (n > 0) {
    // Lids, eyes, then the lip rolled out under them.
    melt(limb(ax, v, n, 0.24, -0.3, 0.56, 0.72, -0.1, 0.36, 0.09, 0.08), 0.08, 0);
    const p = (ax - 0.48) * 0.9 + (v + 0.3) * 0.44, q = (v + 0.3) * 0.9 - (ax - 0.48) * 0.44;
    carve(egg(p, q, n - 0.64, 0.22, 0.12, 0.12), 0.03, 0);
    add(smax(egg(p, q + 0.05, n - 0.47, 0.21, 0.15, 0.115), q - 0.03, 0.015), 1);
    paint(max(disc(ax - 0.51, v + 0.27, 0.065, 0.05), 0.5 - n), material() === 1 ? 3 : material());
    melt(egg(ax - 0.26, v + 0.62, n - 0.46, 0.44, 0.22, 0.3), 0.05, 2);
    melt(egg(x, v + 0.9, n - 0.24, 0.72, 0.16, 0.22), 0.04, 2);
  }
  return dist();
}, { step: 0.62 });
