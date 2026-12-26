// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models38.js to models47.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, pointEar, paw, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models46.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Luna Keycaps: Bunny Bento ------------------------------------------------------------------------
// A soft lunch box with two stubby ears at the back, a tiny happy face, and lunch laid out on the lid.

const bentoBox = (lunch) => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.82, 0.24, 0, 1.0), 0);
  // Two rounded ears standing close together on the back edge.
  if (y > 0.2) melt(limb(ax, y, z, 0.19, 0.74, 0.9, 0.2, 0.78, 1.2, 0.175, 0.165), 0.06, 1);
  if (lunch === 'brain' && z < 0.8 && dist() < 0.05) {
    // Ribs, painted on the flanks and across the front.
    const u = abs(x) > abs(y) ? y : x, k = z - 0.42 + 0.22 * abs(u); if (abs(u) < 0.7 && abs(u) > 0.05) paint(max(abs(((k * 6 + 9) % 1) - 0.5) - 0.16, abs(k - 0.02) - 0.26), 9);
    paint(max(abs(u) - 0.05, abs(z - 0.42) - 0.28, 0.12 - abs(((z * 6) % 1) - 0.5)), 9);
  }
  if (z > 0.75) {
    if (lunch !== 'brain') paint(disc(ax - 0.24, y - 0.4, 0.1, 0.115), 2);
    if (lunch !== 'brain') {
      paint(hypot(ax - 0.265, y - 0.445) - 0.042, 3);
      paint(max(abs(hypot(x, y - 0.42) - 0.075) - 0.03, y - 0.42), 4);
    }
    if (lunch === 'candy' || lunch === 'eyes') {
      // A heap of little sweets, and what lies on top of it.
      { const j = clamp(round((y + 0.56) / 0.2), 0, 4), k = clamp(round((x + 0.62 - 0.1 * (j & 1)) / 0.225), 0, 5), a = -0.62 + 0.1 * (j & 1) + 0.225 * k, b = -0.56 + 0.2 * j + 0.04 * sin(k * 5 + j); if (b < 0.26 - 0.2 * abs(a)) add(ball(x - a, y - b, z - 1.0, 0.09) * 0.85, [5, 6, 7, 8][(k * 3 + j * 7) % 4]); }
      if (lunch === 'candy') {
        add(smax(hypot(x - 0.36, y + 0.18) - 0.36, abs(z - 1.08) - 0.08, 0.05), 9);
        { const r = hypot(x - 0.36, y + 0.18), a = atan2(y + 0.18, x - 0.36) / 6.2832; if (material() === 9 && r < 0.34 && z > 1.1) sink(abs(((r / 0.09 - a + 9) % 1) - 0.5) - 0.12, 0.03, 9, 0.05); }
        add(limb(x, y, z, 0.05, -0.36, 1.06, -0.66, -0.58, 1.04, 0.045, 0.045), 10);
      } else {
        for (const [a, b] of [[-0.36, 0.14], [0.06, -0.34]]) { add(ball(x - a, y - b, z - 1.06, 0.17), 10); if (material() === 10) { paint(hypot(x - a - 0.02, y - b + 0.03) - 0.085, 11); paint(hypot(x - a - 0.02, y - b + 0.03) - 0.04, 2); } }
        add(egg(x - 0.5, y + 0.3, z - 1.04, 0.24, 0.2, 0.15) - 0.02 * abs(sin((x - 0.5) * 16)), 9);
        add(egg(x - 0.42, y - 0.16, z - 1.03, 0.15, 0.17, 0.12), 2);
        add(limb(x, y, z, -0.52, -0.2, 1.04, -0.2, -0.5, 1.04, 0.09, 0.06), 2);
      }
      return dist();
    }
    if (lunch === 'brain') {
      paint(rect(x, y - 0.02, 0.44, 0.48, 0.3), 9); paint(disc(ax - 0.2, y - 0.34, 0.075, 0.075), 2); paint(disc(x, y - 0.36, 0.035, 0.05), 2);
      paint(min(rect(ax - 0.07, y + 0.52, 0.045, 0.1, 0.04)), 9);
      add(egg(x, y + 0.08, z - 1.0, 0.33, 0.33, 0.16), 5);
      if (material() === 5) swell(0.03 * sin(7 * sin(x * 7 + 2 * y) + 9 * y));
      if (y > 0.5) paint(ball(ax - 0.2, y - 0.62, z - 1.2, 0.1), 9);
      return dist();
    }
    if (lunch === 'cake') {
      paint(min(line(ax, y, 0.42, 0.38, 0.56, 0.42, 0.02), line(ax, y, 0.42, 0.32, 0.56, 0.3, 0.02)), 4);
      add(smax(rect(x, y + 0.16, 0.5, 0.38, 0.06), abs(z - 1.0) - 0.08, 0.03), 9);
      if (material() === 9) { const k = noise(x * 13, y * 13, 2, 6); swell(0.03 * k); if (k > 0.62) paint(-1, 10); }
      return dist();
    }
    // Lunch: two rolls on the left, a round bite and a pea at the back, two long pieces in front.
    add(egg(x + 0.46, y - 0.03, z - 1.02, 0.26, 0.22, 0.17), 5);
    add(egg(x + 0.47, y + 0.42, z - 1.02, 0.26, 0.23, 0.18), 6);
    add(egg(x + 0.0, y - 0.08, z - 1.0, 0.2, 0.15, 0.15), 7);
    add(egg(x - 0.45, y - 0.09, z - 1.01, 0.18, 0.17, 0.16), 8);
    add(egg(x - 0.0, y + 0.36, z - 1.01, 0.2, 0.31, 0.19), 9);
    add(egg(x - 0.44, y + 0.36, z - 1.0, 0.21, 0.31, 0.18), 10);
  }
  return dist();
};

model('e643ca1f', 'Luna Keycaps', 'Bunny Bento', 'body ear eye shine smile maki wrap olive pea tuna salmon iris', { ear: 'body', wrap: 'maki', salmon: 'tuna' }, bentoBox(), { step: 0.75, defaults: { eye: '#1c1a1e', smile: '#1c1a1e', shine: '#ffffff' }, shapes: {
  candy: { map: bentoBox('candy'), of: (name, at) => at === 5 },
  eyes: { map: bentoBox('eyes'), of: (name, at) => at === 6 },
  brain: { map: bentoBox('brain'), of: (name) => name.startsWith('BONE APP') },
  cake: { map: bentoBox('cake'), of: (name) => name.startsWith('TIRAMISU') },
} });

// --- Mariotheguy: Star Wand ---------------------------------------------------------------------------
// A smooth, round-shouldered blank with a clay star on a flat stick lying across the top.

const starWandStar = [];
for (let i = 0; i < 10; i++) { const a = (i * PI) / 5 + 1.72, r = i % 2 ? 0.17 : 0.42; starWandStar.push(-0.17 + r * cos(a), 0.28 + r * sin(a)); }
const starWandStick = [-0.14, 0.18, 0.0, 0.24, 0.36, -0.46, 0.17, -0.56];

model('e8f8d4bb', 'Mariotheguy', 'Star Wand', 'body star stick', { stick: 'star' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.16, 0.02, 1.0), 0);
  if (z > 0.8) {
    add(slab(poly(x, y, starWandStick), z, 0.9, 1.07, 0.04), 2);
    // The star is a pillow: thickest in the middle, thin at the points.
    const e = poly(x, y, starWandStar) - 0.045;
    add(smax(e * 0.9, abs(z - 1.02) - 0.13 + 0.12 * hypot(x + 0.17, y - 0.28), 0.09), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Phage Caps: Blanks -------------------------------------------------------------------------------
// The tall blank with a scooped top. What was poured into it is the whole story.

model('4d8fde7c', 'Phage Caps', 'Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.09, 1.12), 0);
  paint(max(rect(x, y - 0.04, 0.66, 0.66, 0.12), 0.98 - z), 1);
  return dist();
}, { step: 0.8 });

// --- Tokkipee: Tokkibeehole ---------------------------------------------------------------------------
// A tall two-tone key whose top is puckered into a small hole, with three soft paint dabs around it.

model('b27c263e', 'Tokkipee', 'GAF x Tokkipee: Tokkibeehole', 'body top dab hole', { hole: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.08, 0.03, 1.14), 0);
  if (z > 0.7) {
    const q = y - 0.05, r = hypot(x, q), a = atan2(q, x);
    paint(0.8 - z, 1);
    if (dist() < 0.2 && r < 0.75) {
      // Folds run into the hole and fade out towards the edge.
      swell(-0.12 * smooth(0.3, 0.02, r) - 0.028 * smooth(0.6, 0.2, r) * smooth(0.02, 0.1, r) * (0.5 + 0.5 * sin(a * 15 + 3 * sin(a * 2 + 1))));
      if (z > 1.0) {
        for (const [t, d, w, h] of [[2.35, 0.42, 0.19, 0.145], [0.5, 0.42, 0.17, 0.12], [4.9, 0.42, 0.18, 0.13]]) paint(disc(x * cos(t) + q * sin(t) - d, q * cos(t) - x * sin(t), w, h), 2);
        paint(r - 0.075, 3);
      }
      carve(egg(x, q, z - 1.08, 0.06, 0.06, 0.22), 0.05, 3);
    }
  }
  return dist();
}, { step: 0.6 });

// --- WildKeyCaps: GORDAL ------------------------------------------------------------------------------
// One enormous glassy eye under a heavy brow, and a grin of blunt teeth on a jutting chin.

const gordalTeeth = [[0.145, 0.13, 0.22], [0.41, 0.11, 0.17], [0.615, 0.085, 0.13], [0.775, 0.06, 0.09]];

model('b72f23a5', 'WildKeyCaps', 'GORDAL', 'body eye tooth fold nose', { fold: 'tooth', nose: 'fold' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.14, 1.26, 0.38, 0.14), 0);
  if (dist() > 0.9) return dist() - 0.7;
  if (n > -0.3) {
    // Brow hood, cheeks and chin in thick skin.
    melt(tube(ax, v, n, [0, 1.0, 0.36, 0.16, 0.36, 0.92, 0.36, 0.16, 0.64, 0.62, 0.34, 0.15, 0.72, 0.28, 0.32, 0.13]), 0.1, 0);
    melt(egg(x, v + 0.66, n - 0.34, 0.62, 0.26, 0.28), 0.16, 0);
    melt(tube(ax, v, n, [0.9, 0.7, 0.12, 0.07, 0.86, 0.2, 0.26, 0.08, 0.92, -0.2, 0.24, 0.09, 0.78, -0.6, 0.26, 0.09]), 0.08, 0);
    if (dist() < 0.06) swell(0.05 * (noise(x * 3.4, v * 3.4, n * 3.4, 4) - 0.5));
  }
  if (n > 0) {
    carve(egg(x, v - 0.45, n - 0.64, 0.6, 0.53, 0.34), 0.05, 0);
    add(egg(x, v - 0.45, n - 0.4, 0.59, 0.52, 0.42), 1);
    // The upper lip bows up at the ends; fat folds lie on it either side of the nose.
    const w = v - 0.38 * ax * ax;
    if (abs(w) < 0.8) {
      carve(max(abs(w + 0.42) - 0.17, ax - 0.88, 0.38 - n), 0.08, 0);
      for (const [a, b, h] of gordalTeeth) { const u = (ax - a) - 0.25 * a * (w + 0.4); add(limb(u, w, n, 0, -0.36 + h * 0.3, 0.54 - 0.28 * a * a, 0, -0.36 - h * 0.8, 0.6 - 0.28 * a * a, b * 0.72, b), 2); }
      add(tube(ax, w, n, [0.24, -0.15, 0.66, 0.05, 0.42, -0.14, 0.62, 0.085, 0.62, -0.13, 0.52, 0.045]), 3);
      add(tube(x, w, n, [0.72, 0.1, 0.44, 0.055, 0.84, 0.06, 0.4, 0.08]), 3);
      add(tube(x, w, n, [-0.76, 0.0, 0.42, 0.06, -0.82, 0.14, 0.4, 0.08]), 3);
      add(tube(x, w, n, [0.88, 0.36, 0.34, 0.05, 0.86, 0.56, 0.32, 0.06]), 3);
      add(tube(ax, w, n, [0, -0.2, 0.72, 0.065, 0.02, -0.14, 0.72, 0.065, 0.1, -0.07, 0.7, 0.05]), 4);
    }
  }
  return dist();
}, { step: 0.6 });

// --- 404Artisans: RUE ---------------------------------------------------------------------------------
// A scowling guardian dog: braided hair, a feathered fringe down to the nose, eyes out at the corners, a full ruff.

const rueEar = [-0.2, -0.12, -0.28, 0.14, -0.2, 0.46, -0.02, 0.4, 0.2, 0.54, 0.36, 0.2, 0.2, -0.12];

model('807cb2cc', '404Artisans', 'RUE', 'body hair fringe ear skin nose muzzle eye pupil shine', { hair: 'body', fringe: 'muzzle', ear: 'hair', muzzle: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.24, 1.16, 0.26, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.75;
  // Ruff: a thick collar of locks around the sides and below the chin.
  if (n > -0.5 && v < 0.6) {
    melt(tube(ax, v, n, [0.92, 0.4, 0.0, 0.14, 0.93, -0.1, 0.1, 0.17, 0.78, -0.56, 0.2, 0.2, 0.4, -0.76, 0.28, 0.21, 0, -0.82, 0.3, 0.21]), 0.1, 0);
    if (dist() < 0.07) swell(0.045 * sin(atan2(x, -v - 0.1) * 13 + 2 * sin(n * 5)));
  }
  // Ears out at the back corners, cupped forwards.
  if (z > 0.8) {
    // Each is a crumpled leaf with two tips, folded down the middle.
    const p = ((y - 0.38) * 0.5 + (z - 1.1) * 0.866) * 1.12, o = (z - 1.1) * 0.5 - (y - 0.38) * 0.866, a = (ax - 0.68 - 0.2 * p) * 1.14;
    const e = poly(a, p, rueEar) - 0.03;
    if (e < 0.4) { melt(smax(e * 0.9, abs(o + 0.05 - 0.9 * a * a) - 0.085, 0.06), 0.05, 3); carve(egg(a - 0.04, p - 0.2, o - 0.1, 0.17, 0.26, 0.12), 0.06, 3); }
  }
  if (n > -0.35) {
    // Braids over the crown.
    if (v > 0.3) {
      const h = egg(x, v - 0.72, n - 0.16, 0.56, 0.4, 0.44);
      add(h - (h < 0.08 ? 0.035 * abs(cos(x * 14)) * (0.6 + 0.4 * abs(sin(v * 17 + abs(every(x, 5, 0.224)) * 9))) : 0), 1);
    }
    if (n > 0) {
      add(smax(box(x, v - 0.02, n - 0.3, 0.8, 0.5, 0.26, 0.2), hypot(x * 0.8, n * 0.9) - 0.76, 0.1), 4);
      // Brows weigh down towards the nose; bags hang under the eyes.
      melt(tube(ax, v, n, [0.2, 0.12, 0.6, 0.08, 0.46, 0.24, 0.57, 0.1, 0.78, 0.31, 0.36, 0.09]), 0.09, 4);
      carve(egg(ax - 0.55, v - 0.05, n - 0.62, 0.29, 0.18, 0.17), 0.05, 4);
      const p = (ax - 0.53) * 0.95 + (v - 0.06) * 0.3, q = (v - 0.06) * 0.95 - (ax - 0.53) * 0.3;
      add(egg(p, q, n - 0.43, 0.27, 0.165, 0.14), 7);
      if (material() === 7) { paint(disc(ax - 0.5, v - 0.06, 0.095, 0.12), 8); paint(hypot(ax - 0.47, v - 0.11) - 0.036, 9); }
      melt(tube(ax, v, n, [0.28, -0.1, 0.56, 0.05, 0.52, -0.2, 0.52, 0.07, 0.78, -0.04, 0.36, 0.06]), 0.04, 4);
      // Muzzle in two pads, a nose resting on top, a short lip.
      add(egg(ax - 0.19, v + 0.26, n - 0.6, 0.27, 0.2, 0.22), 6);
      melt(egg(x, v + 0.47, n - 0.5, 0.22, 0.1, 0.16), 0.02, 6);
      add(egg(x, v - 0.0, n - 0.74, 0.16, 0.19, 0.15), 5);
      // Feathered fringe, longest in the middle.
      const f = v - 0.14 - 0.72 * ax;
      if (abs(f) < 0.6) add(smax(egg(x, v - 0.5, n - 0.5, 0.6, 0.38, 0.24), -f - 0.07 * abs(sin(x * 13)), 0.05) + 0.03 * abs(cos(x * 13)), 2);
    }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#f0ece4', pupil: '#17151a', shine: '#ffffff' } });

// --- BG Caps: Sad Zombie v2 ---------------------------------------------------------------------------
// A rotting face squared off into a key: one bare socket, one drooping eye, and a long crooked frown.

const sadZombieMouth = [-0.62, -0.68, -0.5, -0.42, -0.24, -0.2, 0.1, -0.13, 0.5, -0.16, 1.1, -0.2, 1.1, -0.52, 0.72, -0.52, 0.4, -0.42, 0.06, -0.38, -0.26, -0.46];

model('4da07fb2', 'BG Caps', 'Sad Zombie v2', 'body socket ball eye hole tooth tongue', { socket: 'body', ball: 'hole', eye: 'tooth', tongue: 'hole' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.07, 1.26, 0.42, 0.12), 0);
  if (dist() > 0.9) return dist() - 0.7;
  if (n > -0.2) {
    // Cheekbones, upper lip and the rolled lower lip.
    melt(tube(x, v, n, [-0.9, 0.1, 0.32, 0.12, -0.56, 0.06, 0.42, 0.12, -0.2, 0.02, 0.44, 0.12]), 0.12, 0);
    melt(tube(x, v, n, [0.2, 0.2, 0.42, 0.12, 0.56, 0.24, 0.42, 0.13, 0.9, 0.12, 0.3, 0.12]), 0.12, 0);
    melt(tube(x, v, n, [-0.72, -0.74, 0.36, 0.1, -0.3, -0.56, 0.5, 0.12, 0.08, -0.5, 0.54, 0.13, 0.46, -0.58, 0.5, 0.12, 0.86, -0.7, 0.34, 0.1]), 0.1, 0);
    // Withered skin.
    if (dist() < 0.06) swell(0.05 * (noise(x * 9, v * 3.4, n * 5, 3) - 0.5) + 0.03 * (noise(x * 3, v * 13, n * 6, 8) - 0.5));
  }
  if (n > 0.05) {
    // The bare socket, its ball sunk deep.
    melt(smax(abs(hypot(x + 0.44, (v - 0.5) * 0.95) - 0.35) - 0.085, abs(n - 0.42) - 0.07, 0.06), 0.06, 1);
    carve(egg(x + 0.44, v - 0.5, n - 0.54, 0.31, 0.32, 0.26), 0.04, 1);
    add(ball(x + 0.42, v - 0.48, n - 0.3, 0.2), 2);
    // The other eye under a torn lid.
    carve(egg(x - 0.45, v - 0.58, n - 0.5, 0.25, 0.17, 0.18), 0.04, 4);
    add(ball(x - 0.47, v - 0.57, n - 0.34, 0.17), 3);
    melt(tube(x, v, n, [0.16, 0.66, 0.44, 0.07, 0.42, 0.78, 0.46, 0.08, 0.74, 0.6, 0.38, 0.07]), 0.04, 0);
    // Nose: a bony wedge gone in the middle.
    melt(limb(x, v, n, 0.02, 0.56, 0.42, 0.0, 0.3, 0.48, 0.07, 0.13), 0.08, 0);
    carve(max(poly(x, v, [0.0, 0.42, 0.15, 0.13, 0.04, 0.19, -0.02, 0.2, -0.13, 0.12]), 0.34 - n), 0.03, 4);
  }
  // The mouth runs out over the right cheek.
  if (n > -0.4) {
    carve(max(poly(x, v, sadZombieMouth), 0.24 - n - 0.4 * max(0, x - 0.4)), 0.05, 4);
    add(box(x + 0.3, v + 0.36, n - 0.38, 0.085, 0.14, 0.09, 0.04), 5);
    add(box(x - 0.52, v + 0.36, n - 0.34, 0.095, 0.17, 0.1, 0.04), 5);
    add(box(x - 0.87, v + 0.34, n - 0.08, 0.06, 0.15, 0.1, 0.04), 5);
    add(limb(x, v, n, 0.7, -0.36, 0.12, 0.8, -0.44, 0.22, 0.1, 0.08), 6);
  }
  return dist();
}, { step: 0.6, defaults: { hole: '#1d1a24', tooth: '#eeeade' } });

// --- BoomSnap Caps: BOSS Car --------------------------------------------------------------------------
// A squashed muscle car, nose to the typist: four round lamps, an open scoop on the bonnet, a wing on the tail.

const bossCarCabin = [-0.2, 0.55, 0.14, 1.02, 0.62, 1.06, 1.0, 0.72, 1.0, 0.4, -0.2, 0.4];

model('634cdbf2', 'BoomSnap Caps', 'BOSS Car', 'body wing scoop glass lamp tyre', { scoop: 'wing', glass: 'body', lamp: 'body', tyre: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Lower body with a bonnet that falls a little towards the nose.
  add(smax(smax(box(x, y, z - 0.4, 0.92 - 0.05 * smooth(-0.6, -1, y), 1.02, 0.36, 0.1), z - 0.74 - 0.12 * y, 0.06), (-y - 0.98 + 0.34 * (z - 0.3)) * 0.94, 0.05), 0);
  if (dist() > 0.8) return dist() - 0.45;
  // Cabin, narrower at the roof.
  melt(smax(poly(y, z, bossCarCabin) - 0.02, ax - 0.86 + 0.34 * (z - 0.55), 0.08), 0.05, 0);
  // Windscreen and side glass, pressed in.
  sink(max(poly(y, z, [-0.4, 0.62, 0.02, 0.98, 0.1, 0.94, -0.06, 0.58]) - 0.03, ax - 0.6 + 0.3 * (z - 0.55)), 0.04, 3);
  if (ax > 0.6) sink(poly(y, z, [-0.02, 0.7, 0.18, 0.93, 0.56, 0.95, 0.72, 0.72]) + 0.02, 0.05, 3);
  // Twin grooves from nose to tail.
  if (z > 0.5 && dist() < 0.05) swell(-0.03 * smooth(0.03, 0.012, abs(abs(ax - 0.42) - 0.045)));
  // Wheels in round arches.
  if (ax > 0.6) {
    const w = hypot(abs(y + 0.02) - 0.58, z - 0.26);
    melt(max(abs(w - 0.31) - 0.05, 0.75 - ax, ax - 0.97), 0.05, 0);
    carve(max(w - 0.28, 0.82 - ax), 0.03, 5);
    add(smax(w - 0.24, abs(ax - 0.84) - 0.1, 0.04), 5);
    carve(max(abs(w - 0.14) - 0.02, 0.88 - ax), 0.02, 5);
  }
  if (y < -0.55) {
    // The face leans back a little: bumper lip, a grille holding two lamps, two more outside it.
    const f = y + 0.98 - 0.34 * (z - 0.3), u = z - 0.42;
    melt(box(x, y + 1.0, z - 0.14, 0.82, 0.1, 0.08, 0.05), 0.04, 0);
    carve(max(rect(x, u, 0.44, 0.155, 0.1), f - 0.1), 0.03, 4);
    if (ax < 0.12) carve(max(abs(every(x, 3, 0.07)) - 0.014, abs(u) - 0.12, f - 0.16), 0.01, 4);
    carve(max(hypot(ax - 0.67, u) - 0.175, f - 0.08), 0.03, 4);
    add(smax(hypot(ax - 0.67, u) - 0.125, abs(f) - 0.05, 0.03), 4);
    add(smax(hypot(ax - 0.24, u) - 0.135, abs(f) - 0.05, 0.03), 4);
  }
  // Scoop: an arch open to the front.
  const s = hypot(x * 1.05, z - 0.42 - 0.12 * y), t = abs(y + 0.5) - 0.23;
  if (z > 0.4) { add(smax(s - 0.44, t, 0.05), 2); carve(max(hypot(x * 1.05, z - 0.42 - 0.12 * y) - 0.38, abs(y + 0.74) - 0.14, 0.75 + 0.12 * y - z), 0.02, 0); }
  // Wing.
  add(box(x, y - 0.88 + 0.1 * x * x, z - 1.04 + 0.08 * x * x, 0.74, 0.13, 0.075, 0.06), 1);
  if (y > 0.6) melt(max(abs(ax - 0.5) - 0.06, abs(y - 0.9) - 0.08, abs(z - 0.85) - 0.16), 0.03, 0);
  return dist();
}, { step: 0.6 });

// --- Clackeys: Apollo ---------------------------------------------------------------------------------
// An astronaut's helmet with a moon behind the open visor, an air hose at the cheek and two round valves on the chest.

const apolloCraters = [-0.24, 0.22, 0.1, 0.1, 0.28, 0.07, 0.26, -0.02, 0.09, -0.1, -0.1, 0.08, -0.34, -0.12, 0.06, 0.08, -0.3, 0.08, 0.3, 0.2, 0.06];
const apolloHose = [-0.86, 0.12, 0.3, 0.095, -0.92, -0.12, 0.42, 0.095, -0.8, -0.32, 0.5, 0.095, -0.56, -0.36, 0.56, 0.095, -0.32, -0.28, 0.58, 0.09];

model('b9416058', 'Clackeys', 'Apollo', 'body chest ring moon hose left right port rim', { chest: 'body', ring: 'body', port: 'hose', rim: 'body', right: 'left' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Shoulders and chest below, the round shell of the helmet above.
  add(smax(cap(x, y, z, 0.8, 0.12, 0, 0.86), n - 0.46, 0.08), 1);
  if (dist() > 0.95) return dist() - 0.7;
  add(egg(x, v - 0.32, n - 0.02, 0.9, 0.8, 0.66), 0);
  if (n > -0.3) {
    const u = v - 0.34, e = disc(x, u, 0.6, 0.53);
    // A heavy frame round the opening, with a clasp above and one below.
    add(smax(abs(e - 0.075) - 0.085, abs(n - 0.52) - 0.13, 0.04), 2);
    if (e < 0.2) melt(max(abs(e - 0.09) - 0.09, abs(abs(atan2(u, ax) - 0.1) - 0.62) - 0.1, abs(n - 0.56) - 0.13), 0.02, 2);
    melt(box(x, v - 0.98, n - 0.5, 0.2, 0.09, 0.15, 0.04), 0.03, 2);
    if (n > 0) carve(max(e + 0.03, 0.2 - n), 0.03, 8);
    add(egg(x, u, n - 0.32, 0.56, 0.5, 0.44), 3);
    if (material() === 3 && dist() < 0.05) {
      swell(-0.05 * smooth(0.56, 0.72, noise(x * 8, v * 8, n * 8, 11)));
      for (let i = 0; i < apolloCraters.length; i += 3) { const c = hypot(x - apolloCraters[i], u - apolloCraters[i + 1]) / apolloCraters[i + 2]; if (c < 1.4) swell(c < 1 ? -0.05 * (1 - c * c) : 0.012); }
    }
    // Blocks beside the frame, each with two ports.
    add(box(ax - 0.84, v - 0.62, n - 0.4, 0.17, 0.25, 0.2, 0.07), 0);
    const o = min(hypot(ax - 0.84, v - 0.73) - 0.1, hypot(ax - 0.87, v - 0.51) - 0.085);
    add(smax(abs(o) - 0.028, abs(n - 0.62) - 0.05, 0.02), 7);
    if (n > 0) carve(max(o + 0.03, 0.55 - n), 0.02, 7);
    if (v < 0.3) {
      // Ribbed hose.
      const h = tube(x, v, n, apolloHose);
      add(h + (h < 0.08 ? 0.022 * sin(atan2(v - 0.1, x + 0.45) * 17) : 0), 4);
      // Valves with their little tabs.
      for (const s of [-1, 1]) {
        const p = x - s * 0.44, q = v + 0.66;
        if (hypot(p, q) > 0.45) continue;
        add(smax(min(hypot(p, q) - 0.2, rect(p, q - 0.21, 0.06, 0.06, 0.02)), abs(n - 0.5) - 0.13, 0.03), s < 0 ? 5 : 6);
        carve(max(abs(hypot(p, q) - 0.14) - 0.014, 0.58 - n), 0.02, s < 0 ? 5 : 6);
      }
      if (n > 0.3 && material() === 1) carve(max(abs(ax - 0.12) - 0.014, v + 0.3), 0.02, 1);
    }
  }
  return dist();
}, { step: 0.6, defaults: { hose: '#26242a' } });

// --- Craftkey: Kabi -----------------------------------------------------------------------------------
// A capybara, all muzzle, peering out from under a hood and a knobbly headdress.

const kabiCrest = [[0, 1.02, 0.18], [0.42, 1.0, 0.16], [0.8, 0.82, 0.16]];

const kabiHead = (gear) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.2, 0.28, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.45) {
    // The hood wraps the cheeks in folds.
    melt(tube(ax, v, n, [0.84, 0.5, 0.2, 0.17, 0.92, 0.0, 0.16, 0.15, 0.86, -0.5, 0.16, 0.16]), 0.1, 0);
    if (dist() < 0.06) swell(0.03 * sin(v * 15 + ax * 5 + 3 * noise(x * 2, v * 2, n * 2, 6)));
    add(tube(ax, v, n, [0, -0.88, 0.44, 0.1, 0.42, -0.84, 0.4, 0.1, 0.82, -0.68, 0.24, 0.1]), 8);
  }
  if (n > 0) {
    // Broad head, deep square muzzle.
    add(egg(x, v - 0.02, n - 0.24, 0.78, 0.72, 0.42), 1);
    melt(box(x, v + 0.3, n - 0.46, 0.72, 0.5, 0.36, 0.3), 0.14, 1);
    melt(egg(ax - 0.29, v + 0.42, n - 0.66, 0.36, 0.3, 0.2), 0.07, 1);
    if (material() === 1 && dist() < 0.05) swell(0.009 * sin(ax * 24 - v * 30) * smooth(0.35, 0.6, ax));
    melt(egg(x, v - 0.02, n - 0.8, 0.31, 0.22, 0.16), 0.05, 2);
    melt(egg(ax - 0.2, v + 0.02, n - 0.82, 0.16, 0.13, 0.13), 0.05, 2);
    carve(egg(ax - 0.21, v + 0.04, n - 0.97, 0.075, 0.06, 0.09), 0.03, 9);
    // Cleft, and a mouth turned down at the corners.
    if (ax < 0.45 && v < -0.1) {
      const g = min(max(ax - 0.022, abs(v + 0.38) - 0.22), line(ax, v, 0, -0.58, 0.2, -0.66, 0.028));
      carve(max(g, -dist() - 0.07), 0.02, 9);
    }
    add(ball(ax - 0.56, v - 0.22, n - 0.56, 0.115), 3);
    if (material() === 3) paint(hypot(ax - 0.54, v - 0.27) - 0.045, 4);
    // Headdress: a brow plate dipping between the eyes, knobs along the crown, one jewel.
    if (!gear) add(smax(egg(x, v - 0.62, n - 0.3, 0.86, 0.44, 0.38), 0.34 + 0.12 * cos(ax * 5.6) - v, 0.05) + 0.02 * sin(ax * 18 + v * 9), 5);
  }
  if (gear) {
    // Without it: small round ears, and flying goggles, a bucket hat or a bare painted skull.
    if (gear !== 'hat') { add(egg(ax - 0.76, v - 0.84, n - 0.08, 0.19, 0.2, 0.12), 1); carve(egg(ax - 0.76, v - 0.84, n - 0.2, 0.1, 0.11, 0.08), 0.03, 2); }
    if (gear === 'hat') {
      add(smax(rect(x, v - 0.72, 0.74 - 0.2 * (v - 0.72), 0.3, 0.12), abs(n - 0.08) - 0.56, 0.12), 5);
      add(smax(rect(x, v - 0.42 + 0.12 * n, 0.98, 0.09, 0.08), egg(x, 0, n - 0.1, 1.02, 1, 0.98), 0.04), 6);
    } else {
      add(smax(egg(x, v - 0.36, n - 0.1, 0.86, 0.7, 0.62), 0.24 + 0.2 * smooth(0.5, 0, ax) - v, 0.05), 5);
      if (dist() < 0.06 && material() === 5) sink(min(abs(ax - 0.3) - 0.014, abs(v - 0.74) - 0.014), 0.025, 5, 0.02);
    }
    if (gear === 'goggles' && n > 0) {
      const g = rect(x, v - 0.36 - 0.05 * cos(x * 4), 0.7, 0.24, 0.22);
      add(smax(g - 0.04, abs(n - 0.64 + 0.36 * x * x) - 0.14, 0.05), 6);
      add(smax(g + 0.05, abs(n - 0.7 + 0.36 * x * x) - 0.14, 0.07), 7);
      add(smax(abs(v - 0.34) - 0.09, egg(x, v - 0.2, n - 0.06, 0.96, 0.9, 0.7), 0.03), 6);
    }
    return dist();
  }
  if (v > 0.3) {
    for (const [a, b, r] of kabiCrest) melt(limb(ax, v, n, a, b - 0.2, 0.46, a * 1.12, b + (a > 0.5 ? 0.14 : 0.06), 0.42, r, r * 0.5), 0.03, a > 0.5 ? 6 : 10);
    add(egg(x, v - 0.66, n - 0.68, 0.15, 0.15, 0.1), 7);
  }
  return dist();
};

model('78cd7b', 'Craftkey', 'Kabi', 'body face nose eye shine helm crest gem collar mouth spire', { helm: 'body', crest: 'helm', spire: 'crest', gem: 'crest', collar: 'body' }, kabiHead(), { step: 0.6, defaults: { eye: '#17151a', shine: '#ffffff', mouth: '#2a1c1e' }, shapes: {
  goggles: { map: kabiHead('goggles'), of: (name) => name === 'Nova' },
  hat: { map: kabiHead('hat'), of: (name) => name === '420:HIGH' },
  bare: { map: kabiHead('bare'), of: (name) => name === 'Symbra' },
} });

// --- DCcaps: Ariete -----------------------------------------------------------------------------------
// A lamb rolled into a woolly block: a smooth round face, eyes set wide, two curled horns and small hanging ears.

const arieteHorn = [0.6, 0.94, 0.36, 0.15, 0.74, 0.98, 0.42, 0.17, 0.88, 0.88, 0.42, 0.16, 0.9, 0.72, 0.42, 0.135, 0.82, 0.62, 0.46, 0.09];

model('8717b833', 'DCcaps', 'Ariete', 'body face eye shine horn mouth', { horn: 'face', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.4, 1.18, 0.4, 0.3), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.4) {
    // Ears, pressed against the wool.
    melt(limb(ax, v, n, 0.84, 0.16, 0.24, 0.95, -0.2, 0.2, 0.09, 0.12), 0.05, 0);
  }
  if (dist() < 0.06) swell(0.045 * (noise(x * 14, y * 14, z * 14, 2) - 0.5) + 0.03 * (noise(x * 4, y * 4, z * 4, 9) - 0.5));
  if (n > 0) {
    carve(egg(x, v - 0.06, n - 0.6, 0.6, 0.61, 0.32), 0.05, 0);
    add(egg(x, v - 0.06, n - 0.28, 0.58, 0.6, 0.24), 1);
    add(ball(ax - 0.45, v - 0.1, n - 0.47, 0.155), 2);
    if (material() === 2) paint(hypot(ax - 0.42, v - 0.16) - 0.045, 3);
    // A tiny Y for nose and mouth.
    if (material() === 1) paint(min(line(ax, v, 0, -0.1, 0.1, -0.04, 0.02), line(x, v, 0, -0.1, 0, -0.2, 0.02)), 5);
  }
  if (v > 0.3) {
    // Horns: a fat crescent that curls outwards and down, with a few rings.
    const h = tube(ax, v, n, arieteHorn);
    add(h + (h < 0.06 ? 0.02 * smooth(0.6, 1, sin(atan2(v - 0.74, ax - 0.72) * 6 + 1)) : 0), 4);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', shine: '#ffffff' } });

// --- Destroyer Caps: Jethro -------------------------------------------------------------------------------------------------
// A lumpy block with one eye bigger than the other, two huge front teeth under a raised lip and a crooked row below.

const JETHRO_LOW = [[-0.38, -0.53, 0.12, 0.11], [-0.11, -0.57, 0.125, 0.11], [0.18, -0.57, 0.13, 0.11], [0.48, -0.49, 0.18, 0.12]];

model('97354428', 'Destroyer Caps', 'Jethro', 'body rim eye eyer socket tooth low mouth lip gum', { rim: 'body', eyer: 'eye', low: 'tooth', lip: 'body', gum: 'body', mouth: 'socket' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.24, 1.14, 0.4, 0.16), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (dist() < 0.1) swell(0.05 * (noise(x * 3.2, y * 3.2, z * 3.2, 5) - 0.5));
  if (n > 0) {
    // Eyes: a big one and a small one, each a ball in a loose ring of clay.
    for (const [a, b, r, k, m] of [[-0.44, 0.5, 0.235, 0.33, 2], [0.5, 0.56, 0.165, 0.24, 3]]) {
      const p = x - a, q = v - b, e = disc(p, q, k, k * 0.9);
      if (e > 0.3) continue;
      melt(hypot(e, n - 0.4) - 0.075, 0.07, 1);
      carve(egg(p, q, n - 0.44, k - 0.02, k * 0.9 - 0.02, 0.24), 0.03, 4);
      add(ball(p, q, n - 0.32, r), m);
    }
    // The raised upper lip and the hole under it.
    const top = 0.12 - 0.62 * (x - 0.12) * (x - 0.12) - 0.3 * max(0, abs(x - 0.12) - 0.4);
    melt(limb(x, v - top - 0.06, n, -0.5, 0, 0.36, 0.72, 0, 0.36, 0.1, 0.1), 0.09, 9);
    const hole = smax(smax(v - top, -0.6 - v, 0.05), abs(x - 0.1) - 0.64, 0.12);
    carve(max(hole, 0.12 - n), 0.05, 7);
    // Two front teeth, grooved and worn.
    for (const [a, b, w, h, s] of [[-0.1, -0.08, 0.185, 0.17, 0.12], [0.3, -0.06, 0.195, 0.19, -0.1]]) {
      const p = x - a - s * (v - b), q = v - b - s * p;
      const t = box(p, q, n - 0.38, w, h, 0.15, 0.09);
      if (t < 0.1) add(t + 0.012 * max(0, sin(p * 24 + 1.5)), 5);
    }
    // Lower lip in three soft lumps, the row of small teeth standing on it.
    melt(tube(x, v, n, [-0.74, -0.66, 0.3, 0.14, -0.38, -0.8, 0.42, 0.19, -0.04, -0.74, 0.42, 0.13, 0.3, -0.82, 0.42, 0.19, 0.74, -0.6, 0.3, 0.14]), 0.06, 8);
    for (const [a, b, w, h] of JETHRO_LOW) add(box(x - a, v - b, n - 0.42, w, h, 0.13, 0.09), 6);
  }
  return dist();
}, { step: 0.65, defaults: { socket: '#1f1a1c' } });

// --- EzKeys: EzBee ----------------------------------------------------------------------------------------------------------
// An angry bee: a mask drawn down to a point between two big slanted eyes, teeth clenched either side of it, a thick beard.

const EZBEE_MASK = [-0.5, 0.76, 0.3, 0.76, 0.64, 0.68, 0.88, 0.4, 0.88, 0.1, 0.62, -0.03, 0.34, -0.22, 0.1, -0.48, -0.5, -0.52];
const EZBEE_GAP = [0.18, -0.47, 0.44, -0.33, 0.76, -0.17, 0.79, -0.3, 0.6, -0.5, 0.36, -0.54];

const ezbeeHead = (screen) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.16, 0.36, 0.2), 1);
  if (dist() > 0.6) return dist() - 0.35;
  if (n > -0.6) {
    // The beard hangs in three tufts.
    if (v < 0.2) {
      melt(egg(x, v + 0.8, n - 0.24, 0.42, 0.26, 0.26), 0.02, 1);
      melt(egg(ax - 0.72, v + 0.7, n - 0.18, 0.36, 0.38, 0.26), 0.02, 1);
      melt(egg(ax - 0.9, v + 0.22, n - 0.1, 0.17, 0.3, 0.3), 0.05, 1);
      if (dist() < 0.05) swell(0.009 * sin(20 * x + 7 * v * sign(x) + 2 * noise(x * 3, v * 3, 1, 3)));
    }
    // White at the temples, dark tufts running over them to the feelers.
    if (v > -0.25) {
      melt(egg(ax - 0.84, v - 0.34, n - 0.04, 0.21, 0.5, 0.34), 0.04, 7);
      add(tube(ax, v, n, [0.3, 0.9, 0.3, 0.13, 0.62, 0.84, 0.3, 0.15, 0.88, 0.5, 0.2, 0.09, 0.93, 0.16, 0.16, 0.05]), 6);
    }
  }
  if (n > 0) {
    // Mouth: a slanted gap on either side with a lip all round it.
    if (v < 0.1) {
      const g = poly(ax, v, EZBEE_GAP) - 0.03;
      melt(hypot(g - 0.03, n - 0.42) - 0.085, 0.04, 3);
      carve(max(g, 0.3 - n), 0.02, 10);
      const t = v + 0.57 - 0.45 * ax;
      add(smax(g + 0.02, max(n - 0.42, 0.03 - abs(t - 0.02)), 0.05), 4);
    }
    // The mask, thickest down the middle, where it ends in a point above the mouth.
    const m = poly(ax, v, EZBEE_MASK) - 0.05;
    if (m < 0.4) {
      const lift = 0.45 + 0.17 * smooth(0.62, 0, ax) * smooth(0.7, -0.4, v);
      melt(smax(m, max(n - lift, 0.1 - n), 0.14), 0.02, 0);
      const c = 0.95, s = 0.31, p = (ax - 0.48) * c - (v - 0.3) * s, q = (v - 0.3) * c + (ax - 0.48) * s, e = disc(p, q, 0.2, 0.33);
      melt(hypot(e - 0.03, n - 0.44) - 0.055, 0.05, 0);
      carve(max(e, 0.36 - n), 0.03, 10);
      add(egg(p, q, n - 0.38, 0.18, 0.31, 0.17), 2);
      if (material() === 2) paint(hypot(x * 1 - 0.48 * sign(x) + 0.03, v - 0.38) - 0.075, 11);
    }
    if (screen) {
      const g = rect(x, v - 0.46 + 0.1 * x * x, 0.72, 0.31, 0.24);
      add(smax(g - 0.06, abs(n - 0.48 + 0.2 * x * x) - 0.2, 0.06), 13);
      add(smax(g + 0.05, abs(n - 0.54 + 0.2 * x * x) - 0.15, 0.03), 12);
      // The bee's own eyes, squinting underneath.
      if (v < 0.2) {
        raise(poly(ax, v, [0.16, -0.12, 0.42, 0.04, 0.8, 0.1, 0.72, -0.18, 0.4, -0.28]) - 0.03, 0.05, 0, 0.05);
        raise(poly(ax, v, [0.3, -0.12, 0.46, -0.02, 0.7, 0.0, 0.6, -0.14, 0.42, -0.18]), 0.07, 2, 0.02);
        sink(line(ax, v, 0.3, -0.14, 0.68, -0.05, 0.016), 0.04, 10);
      }
    }
    // Crown and the two arrows pointing down from it.
    if (screen && v > 0.3) {
      add(limb(ax, v, n, 0.58, 0.84, 0.22, 0.6, 0.96, 0.36, 0.13, 0.15), 5);
      add(egg(x, v - 0.93, n - 0.2, 0.3, 0.14, 0.2), 9);
    } else if (v > 0.3) {
      add(egg(x, v - 0.93, n - 0.26, 0.29, 0.22, 0.22), 9);
      raise(min(line(ax, v, 0.32, 0.9, 0.14, 0.66, 0.05), poly(ax, v, [0.04, 0.46, 0.03, 0.74, 0.14, 0.7, 0.27, 0.62, 0.18, 0.56])), 0.04, 8);
      // Feelers: short stalks with a flat round end.
      add(limb(ax, v, n, 0.58, 0.74, 0.3, 0.62, 0.86, 0.6, 0.12, 0.14), 5);
      add(ball(ax - 0.62, v - 0.87, n - 0.62, 0.185), 5);
    }
  }
  return dist();
};

model('a846a6fb', 'EzKeys', 'EzBee', 'body beard eye lip tooth feeler hood band mark crown gum glint glass rim', { lip: 'body', feeler: 'beard', band: 'beard', mark: 'beard', crown: 'body', hood: 'body', glint: 'eye' }, ezbeeHead(false), { step: 0.6, defaults: { gum: '#1c1a1e', tooth: '#f1efec' }, shapes: {
  screen: { map: ezbeeHead(true), of: (name) => name === 'Flappy' || name === 'Pazer' },
} });

// --- Monstera Keycaps: Monsuta ----------------------------------------------------------------------------------------------
// A round-headed creature with a crest of thorny plates, slanted eyes and a mouth that sticks out like a trumpet.

// Plates of the crest: x, v, half width, half length, tilt.
const MONSUTA_CREST = [[0, 0.62, 0.23, 0.38, 0], [0.42, 0.67, 0.18, 0.25, 0.35], [0.69, 0.57, 0.11, 0.16, 0.55], [0.82, 0.38, 0.11, 0.12, 0.9], [0.95, 0.0, 0.1, 0.21, 0.05]];

model('fdfd2b86', 'Monstera Keycaps', 'Monsuta', 'body crest eye mouth', { crest: 'body', eye: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.36, 1.26, 0.36, 0.3), hypot(x * 0.84, max(v - 0.05, 0)) - 0.9, 0.22), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (dist() < 0.06 && v < 0.2 && z > 0.2) swell(0.03 * smooth(0.2, 0.4, z) * (noise(x * 4, v * 12 + 9 * x * x, n * 3, 4) - 0.5));
  if (n > -0.5) {
    if (n > 0) {
      // Brow ridge and cheeks round the eyes.
      melt(limb(ax, v, n, 0.12, 0.34, 0.36, 0.72, 0.26, 0.24, 0.1, 0.1), 0.1, 0);
      const p = (ax - 0.45) * 0.93 - (v - 0.12) * 0.36, q = (v - 0.12) * 0.93 + (ax - 0.45) * 0.36;
      carve(egg(p, q, n - 0.5, 0.36, 0.25, 0.18), 0.05, 0);
      add(egg(p, q, n - 0.3, 0.32, 0.22, 0.17), 2);
      // The trumpet.
      const r = hypot(x, v + 0.46), g = smooth(0.4, 0.82, n);
      melt(smax(r - 0.29 - 0.12 * g * g, n - 0.82, 0.1), 0.16, 3);
      carve(egg(x, v + 0.46, n - 0.9, 0.33, 0.33, 0.3), 0.03, 3);
      carve(egg(x, v + 0.46, n - 0.62, 0.16, 0.15, 0.2), 0.08, 3);
    }
    // The crest lies close on the head; each plate has a ridge down its middle.
    if (v > -0.4) {
      const s = dist();
      if (s < 0.3) for (const [a, b, w, h, t] of MONSUTA_CREST) {
        const p = (ax - a) * cos(t) - (v - b) * sin(t), q = (v - b) * cos(t) + (ax - a) * sin(t);
        if (p * p + q * q > 0.4) continue;
        const u = abs(a ? p : x), e = poly(u, q, [-0.5, -h, 0, -h, w * 0.7, -h * 0.35, w, h * 0.15, w * 0.7, h * 0.7, 0, h, -0.5, h]);
        add(smax(e, s - 0.13 + 0.42 * u + 0.1 * abs(q), 0.03), 1);
      }
    }
  }
  return dist();
}, { step: 0.65 });

// --- shirouu.kaps: Nekomata -------------------------------------------------------------------------------------------------
// The cat with the eyepatch: a glossy key with two folded ears, a cord across the brow and one unimpressed eye.

const NEKOMATA_PATCH = [0.0, 0.12, 0.8, 0.02, 0.84, -0.12, 0.5, -0.6, 0.42, -0.58];
const nekomataEar = (ax, y) => disc(ax - 0.46, y - 0.54, 0.29, 0.31);

model('5d5f23e8', 'shirouu.kaps', 'Nekomata', 'body earl earr innerl innerr patch eye brow nose mouth whisker', { earr: 'earl', innerr: 'innerl', innerl: 'eye', brow: 'earl', nose: 'innerl', mouth: 'eye', whisker: 'brow', patch: 'eye' }, (x, y, z) => {
  const ax = abs(x), t = clamp(z / 1.3), w = 1 - 0.2 * t - 0.02 * t * t, r = 0.22;
  begin();
  const p = ax - w + r, q = abs(y - 0.02) - w + r, side = (hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.95;
  // Ears: soft peaks near the back edge, steep towards the face.
  const e = clamp(1 - hypot((ax - 0.46) / 0.31, (y - 0.56) / (y < 0.56 ? 0.34 : 0.3))), ear = 0.5 * e * (1.25 - 0.45 * e);
  add(smax(smax(side, (z - 0.98 - 0.3 * y - ear) * 0.62, 0.15), -z, 0.04), 0);
  if (z > 0.55 && dist() < 0.14) {
    paint(nekomataEar(ax, y), x < 0 ? 1 : 2);
    paint(poly(ax - 0.46, y, [-0.12, 0.28, 0.12, 0.28, 0, 0.43]) - 0.025, x < 0 ? 3 : 4);
    paint(min(disc(x + 0.29, y + 0.33, 0.115, 0.14), line(x, y, -0.5, -0.19, -0.29, -0.24, 0.05)), 6);
    paint(min(disc(x + 0.34, y - 0.0, 0.12, 0.06), disc(x + 0.28, y + 0.05, 0.07, 0.07)), 7);
    paint(disc(x - 0.02, y + 0.26, 0.065, 0.05), 8);
    paint(line(abs(x - 0.04), y, 0, -0.39, 0.15, -0.53, 0.044), 9);
    paint(min(line(x, y, -0.7, -0.3, -0.57, -0.35, 0.042), line(x, y, -0.68, -0.54, -0.56, -0.49, 0.042)), 10);
    raise(min(line(x, y, -0.8, 0.22, 0.8, 0.02, 0.06), poly(x, y, NEKOMATA_PATCH) - 0.02), 0.05, 5);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b191c' } });

// --- HDKey: Ikarus ----------------------------------------------------------------------------------------------------------
// An owl with a crown of leaves between the eyes, half-shut eyes in a fan of feathers and a long cord of a moustache.

// Leaves: angle from upright, length, half width, height of the tip, part.
const IKARUS_LEAVES = [[0, 1.0, 0.2, 0.14, 1], [0.62, 0.82, 0.16, 0.0, 2], [1.17, 0.88, 0.18, -0.06, 1]];
const IKARUS_BACK = [[0.32, 0.86, 0.15, -0.2, 3], [0.92, 0.88, 0.16, -0.22, 3], [1.42, 0.86, 0.13, -0.16, 3]];
const IKARUS_CORD = [0.04, -0.12, 0.54, 0.06, 0.2, -0.3, 0.54, 0.064, 0.46, -0.4, 0.5, 0.064, 0.72, -0.26, 0.42, 0.064, 0.9, -0.04, 0.3, 0.064, 1.01, -0.1, 0.18, 0.064, 1.01, -0.34, 0.2, 0.064, 0.94, -0.46, 0.26, 0.075];

const ikarusLeaf = (ax, v, n, [a, L, w, rise, m]) => {
  const p = ax * cos(a) - (v - 0.26) * sin(a), q = (v - 0.26) * cos(a) + ax * sin(a), t = q / L;
  if (t < -0.2 || t > 1.25 || abs(p) > 0.4) return;
  const half = w * sqrt(max(0, 4 * t * (1 - t))) ** 1.5, h = n - 0.5 - rise * t - 0.22 * t * (1 - t);
  add(smax(max((abs(p) - half) * 0.75, -q, q - L), abs(h) - 0.05 + 0.18 * abs(p), 0.03), m);
};

model('cfee1bc2', 'HDKey', 'Ikarus', 'body leaf leafb back eye seg segb beak cord foot wing', { leafb: 'leaf', back: 'body', seg: 'leaf', segb: 'body', beak: 'body', foot: 'cord', wing: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.32, 1.22, 0.34, 0.24), hypot(x * 0.82, max(v, 0) * 0.86) - 0.94, 0.2), 0);
  if (dist() > 0.7) return dist() - 0.4;
  if (n > -0.4) {
    if (v < 0.1) {
      // Downy belly, folded wings at the corners, two square feet under it.
      melt(egg(x, v + 0.52, n - 0.22, 0.66, 0.42, 0.28), 0.06, 0);
      melt(box((ax - 0.78) * 0.95 - (v + 0.7) * 0.3, (v + 0.7) * 0.95 + (ax - 0.78) * 0.3, n - 0.24, 0.17, 0.36, 0.2, 0.08), 0.03, 10);
      if (dist() < 0.05) swell(material() === 10 ? 0.014 * sin(ax * 40 + 6 * v) : 0.016 * sin(x * 26 + 4 * noise(x * 5, v * 5, 1, 2)) * sin(v * 17 + 5 * noise(x * 6, v * 3, 2, 9)));
      add(box(ax - 0.36, v + 0.98, n - 0.3, 0.11, 0.17, 0.19, 0.04), 9);
    }
    if (n > 0 && v > -0.6) {
      // Feathers in a fan round the lower half of each eye.
      const p = ax - 0.42, q = v - 0.16, r = hypot(p, q);
      if (r < 0.6 && q < 0.15) {
        const a = atan2(p, -q) + 0.05, i = clamp(round(a / 0.5), -3, 2), f = a - i * 0.5;
        add(smax(max(abs(r - 0.3) - 0.17, (abs(f) - 0.225) * r), n - 0.5 + 0.12 * r + 0.1 * abs(p), 0.03), i & 1 ? 6 : 5);
      }
      add(egg(p, q, n - 0.42, 0.24, 0.17, 0.13), 4);
      add(egg(x, v - 0.1, n - 0.56, 0.09, 0.27, 0.13), 7);
      add(tube(ax, v, n, IKARUS_CORD), 8);
    }
    if (v > 0) {
      for (const l of IKARUS_BACK) ikarusLeaf(ax, v, n, l);
      for (const l of IKARUS_LEAVES) ikarusLeaf(ax, v, n, l);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f0ea' } });

// --- MUBAI: BB-Bear ---------------------------------------------------------------------------------------------------------
// A bear lying back with its eyes shut, a little jar on its chest and both soles towards you.

model('abaa6329', 'MUBAI', 'BB-Bear', 'body head ear inner lash nose muzzle jar cross claw pad belly seam', { head: 'body', ear: 'body', inner: 'muzzle', claw: 'muzzle', pad: 'muzzle', belly: 'body', lash: 'body', seam: 'muzzle', cross: 'jar' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.36, 1.14, 0.3, 0.26), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (n > -0.5) {
    // Head: as wide as the key, ears on its corners.
    if (v > -0.4) {
      melt(egg(x, v - 0.42, n - 0.04, 0.98, 0.6, 0.48), 0.05, 1);
      const e = hypot(ax - 0.78, v - 0.79), g = n - 0.1;
      melt(smax(e - 0.2, abs(g) - 0.13, 0.12), 0.05, 2);
      carve(egg(ax - 0.78, v - 0.79, g - 0.17, 0.125, 0.125, 0.12), 0.03, 3);
    }
    if (n > 0) {
      // Eyes squeezed shut: a fold over a crease.
      if (v > 0.3) {
        melt(tube(ax, v, n, [0.24, 0.72, 0.42, 0.05, 0.46, 0.8, 0.38, 0.07, 0.7, 0.68, 0.26, 0.05]), 0.06, 1);
        const p = (ax - 0.47) * 0.96 - (v - 0.64) * 0.27, q = (v - 0.64) * 0.96 + (ax - 0.47) * 0.27;
        sink(disc(p, q + 0.5 * p * p, 0.25, 0.07), 0.04, 4);
      }
      // A broad muzzle in two halves with the nose on top.
      if (v > -0.35) {
        melt(egg(x, v - 0.23, n - 0.42, 0.6, 0.42, 0.26), 0.02, 6);
        if (material() === 6) carve(max(ax - 0.012, v - 0.5, n - 0.8, 0.5 - n), 0.05, 12);
        add(egg(x, v - 0.62, n - 0.56, 0.2, 0.12, 0.13), 5);
      }
      // Belly, arms folded over it, the jar between the paws.
      if (v < 0.15) {
        melt(egg(x, v + 0.66, n - 0.26, 0.34, 0.34, 0.2), 0.03, 11);
        melt(tube(ax, v, n, [0.98, -0.1, 0.1, 0.17, 0.72, -0.24, 0.32, 0.18, 0.3, -0.34, 0.42, 0.14]), 0.05, 0);
        add(box(x, v + 0.4, n - 0.5, 0.18, 0.19, 0.17, 0.06), 7);
        add(box(x, v + 0.17, n - 0.5, 0.12, 0.07, 0.14, 0.04), 7);
        if (material() === 7) paint(min(line(ax, v + 0.4, 0, 0, 0.07, 0.08, 0.026), line(ax, v + 0.4, 0, 0, 0.07, -0.08, 0.026)), 8);
        const k = v + 0.38 - 0.1 * clamp(round((v + 0.38) / 0.1), -1, 1);
        add(limb(ax, k, n, 0.2, 0, 0.6, 0.29, 0, 0.54, 0.047, 0.047), 9);
        // Soles.
        const a = ax - 0.58, b = v + 0.62;
        melt(egg(a, b, n - 0.3, 0.33, 0.31, 0.26), 0.03, 0);
        add(egg(a, b + 0.07, n - 0.55, 0.145, 0.125, 0.07), 10);
        const t = atan2(a, b + 0.1), j = clamp(round(t / 0.56 + 0.5), -1, 2) - 0.5;
        add(egg(a - 0.24 * sin(j * 0.56), b + 0.1 - 0.25 * cos(j * 0.56), n - 0.53, 0.058, 0.07, 0.06), 10);
      }
    }
    if (dist() < 0.04 && material() < 2) swell(0.032 * (noise(x * 8, v * 17 + 5 * ax, n * 6, 3) - 0.5));
  }
  return dist();
}, { step: 0.65, defaults: { nose: '#2a2628' } });

// --- CozCaps: XP v2 ---------------------------------------------------------------------------------------------------------
// A head wound in rags: one eye left open, the brain showing beside it, the tongue hanging out under a few teeth.

// Rags lying over the rest: x, v, n and thickness at either end.
const XPV2_RAGS = [
  [-0.95, -0.1, 0.2, 0.13, -0.5, 0.95, 0.2, 0.12], [-0.9, -0.45, 0.26, 0.14, -0.18, 0.75, 0.38, 0.12], [-0.7, -0.86, 0.26, 0.14, 0.2, 0.86, 0.38, 0.13],
  [0.1, 0.72, 0.42, 0.12, 0.92, 0.42, 0.22, 0.13], [0.55, 0.9, 0.2, 0.13, 0.98, 0.1, 0.16, 0.13],
];
const XPV2_LIP = [-0.42, -0.42, 0.4, 0.1, -0.06, -0.14, 0.5, 0.12, 0.36, -0.08, 0.5, 0.13, 0.94, -0.3, 0.26, 0.11];
const XPV2_BRAIN = [-0.42, 0.26, 0.46, 0.08, -0.28, 0.42, 0.52, 0.09, -0.4, 0.5, 0.48, 0.08, -0.2, 0.52, 0.54, 0.09, -0.22, 0.7, 0.48, 0.08, -0.08, 0.6, 0.54, 0.08, 0.0, 0.8, 0.46, 0.08];

model('f79e64db', 'CozCaps', 'XP v2', 'body rag brain eye socket tooth mouth tongue slug dot', { rag: 'body', brain: 'body', socket: 'body', mouth: 'socket', dot: 'slug', tooth: 'rag' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.28, 1.16, 0.34, 0.2), 0);
  if (dist() > 0.5) return dist() - 0.3;
  // Wound round and round, so the sides are ridged too.
  if (dist() < 0.08) { const s = n > 0 ? (x < 0.2 + 0.4 * v ? 0.86 * x - 0.5 * v : 0.4 * x + 0.9 * v) : z * 0.95 + 0.2 * (x - y); swell(0.026 * abs(sin(s * 12 + 5 * noise(x * 2.2, y * 2.2, z * 2.2, 6)))); }
  if (n > 0) {
    for (const r of XPV2_RAGS) { const d = tube(x, v, n, r); if (d < 0.2) melt(max(d, n - 0.46), 0.04, 1); }
    // The one eye.
    const p = x - 0.42, q = v - 0.2, e = disc(p, q + 0.1 * p, 0.27, 0.2);
    carve(max(e, 0.18 - n), 0.05, 4);
    add(egg(p, q, n - 0.22, 0.205, 0.17, 0.17), 3);
    // Mouth: a gap under the arch of the lip, crowded on the left by teeth.
    melt(tube(x, v, n, XPV2_LIP), 0.05, 1);
    carve(egg(x - 0.22, v + 0.42, n - 0.5, 0.46, 0.2, 0.28), 0.04, 6);
    for (let i = 0; i < 3; i++) add(box(x + 0.16 - i * 0.15, v + 0.35 - i * 0.05, n - 0.42, 0.068, 0.09, 0.1, 0.035), 5);
    const t = smooth(-0.35, -0.6, v);
    add(smax(rect(x - 0.28 + 0.16 * (v + 0.66), v + 0.67, 0.265, 0.36, 0.24), abs(n - 0.34 - 0.2 * t + 0.24 * smooth(-0.7, -1.05, v)) - 0.1, 0.1), 7);
    if (material() === 7) carve(max(line(x, v, 0.25, -0.5, 0.3, -0.74, 0.008), 0.5 - n), 0.03, 7);
    add(limb(x, v, n, 0.6, -0.4, 0.5, 0.88, -0.48, 0.36, 0.075, 0.055), 8);
    add(ball(x - 0.72, v + 0.68, n - 0.4, 0.07), 9);
    add(ball(x - 0.4, v + 0.85, n - 0.51, 0.085), 9);
    // Brain in a tight run of folds.
    const b = tube(x, v, n, XPV2_BRAIN);
    if (b < 0.2) add(b - 0.012 * sin(x * 30) * sin(v * 30), 2);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#f2efe8', socket: '#2a2024', slug: '#1c1b1f' } });

// --- DarkDarkPark: Puppet ---------------------------------------------------------------------------------------------------
// A face put together from folded sheets of clay: two staring eyes that do not match, a long nose, a pouting mouth.

const PUPPET_NOSE = [0.5, 0.78, 0.36, 0.09, 0.26, 0.66, 0.46, 0.11, 0.13, 0.3, 0.54, 0.12, 0.08, -0.1, 0.6, 0.15, 0.03, -0.3, 0.56, 0.19];

model('816be7d9', 'DarkDarkPark', 'Puppet', 'body padl ringl hole nose brow padr rimr ringr ball lip lipin tongue cheekr', { padl: 'body', nose: 'body', brow: 'nose', padr: 'body', rimr: 'padr', ringr: 'rimr', ringl: 'body', lip: 'body', lipin: 'lip', tongue: 'ball', cheekr: 'body', hole: 'ringl', ball: 'nose' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.16, 0.34, 0.18), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (dist() < 0.1) swell(0.05 * (noise(x * 3, y * 3, z * 3, 9) - 0.5));
  if (n > -0.1) {
    // Forehead folded down into the nose.
    melt(tube(x, v, n, [-0.02, 0.98, 0.26, 0.15, -0.02, 0.6, 0.38, 0.13, -0.1, 0.2, 0.36, 0.09]), 0.05, 5);
    // Left eye: a tall sheet that curls up to the brow, a rolled ring, a pit.
    const a = x + 0.55, b = v - 0.2, l = hypot(a, b);
    add(smax(min(disc(a, b - 0.08, 0.4, 0.52), disc(a - 0.14, b - 0.5, 0.26, 0.28)), n - 0.44 + 0.14 * l, 0.07), 1);
    add(hypot(l - 0.24, n - 0.46) - 0.075, 2);
    carve(max(l - 0.18, 0.28 - n), 0.02, 3);
    add(ball(a, b, n - 0.2, 0.14), 3);
    // Right eye: wider, set in two nested sheets, the ball standing out.
    const c = x - 0.56, d = v - 0.15, r = hypot(c, d);
    add(smax(rect(c, d - 0.02, 0.43, 0.52, 0.34), n - 0.42 + 0.16 * r, 0.06), 6);
    add(hypot(r - 0.33, n - 0.36) - 0.055, 7);
    carve(max(r - 0.29, 0.3 - n), 0.02, 8);
    add(hypot(r - 0.235, n - 0.34) - 0.05, 8);
    add(ball(c, d, n - 0.34, 0.17), 9);
    // Cheeks: two sheets hanging from the nose to the corners.
    melt(limb(x, v, n, -0.1, -0.36, 0.42, -0.86, -0.56, 0.24, 0.12, 0.13), 0.05, 0);
    melt(limb(x, v, n, 0.12, -0.4, 0.42, 0.88, -0.62, 0.24, 0.12, 0.16), 0.05, 13);
    add(tube(x, v, n, PUPPET_NOSE), 4);
    // Mouth: thick lips round a tongue.
    const u = x + 0.06, w = v + 0.78 - 0.1 * smooth(0.5, 0, abs(u)), m = disc(u, w, 0.5, 0.21);
    melt(hypot(m, n - 0.36) - 0.13, 0.03, 10);
    melt(tube(u, v, n, [-0.5, -0.72, 0.36, 0.1, -0.1, -0.5, 0.46, 0.12, 0.12, -0.5, 0.46, 0.12, 0.5, -0.74, 0.34, 0.1]), 0.03, 10);
    carve(egg(u, w, n - 0.5, 0.42, 0.135, 0.2), 0.02, 11);
    add(egg(u - 0.02, w + 0.02, n - 0.36, 0.28, 0.095, 0.1), 12);
  }
  return dist();
}, { step: 0.65, defaults: { hole: '#28262a' } });

// --- Alpha Keycaps: Pintut --------------------------------------------------------------------------------------------------
// A window in a tall key, and in it a face wound in bandages: two big oval eyes and nails in the forehead.

const PINTUT_NAILS = [[-0.36, 0.7, -0.03], [0.08, 0.74, 0], [0.46, 0.62, 0.04]];

model('81729267', 'Alpha Keycaps', 'Pintut', 'body face band chin eye iris nail', { band: 'face', chin: 'face', iris: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.14, 1.34, 0.48, 0.1), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (n > 0) {
    const w = rect(x, v - 0.17, 0.68, 0.68, 0.2);
    carve(max(w, 0.22 - n), 0.05, 0);
    if (w < 0.12) {
      // Strips of bandage, each lying over the edge of the next.
      const c = v - 0.17, low = v + 0.3 + 0.3 * x, h = 0.42 - 0.12 * x * x - 0.1 * c * c, m = w - 0.02;
      add(smax(m, n - h, 0.08), 1);
      if (v > -0.1) add(smax(max(m, 0.14 + 0.05 * x - v), n - h - 0.03, 0.02), 1);
      add(smax(max(m, 0.55 - 0.05 * x - v), n - h - 0.06, 0.03), 2);
      add(smax(max(m, low), n - h - 0.05, 0.03), 3);
      add(smax(max(m, v + 0.4 + 0.62 * x), n - h - 0.09, 0.03), 3);
      // Eyes, each with an upright bar in it.
      const p = ax - 0.29, q = v - 0.22;
      add(egg(p, q, n - 0.44, 0.19, 0.28, 0.16), 4);
      if (material() === 4) paint(rect(p, q, 0.055, 0.135, 0.05), 5);
      for (const [a, b, t] of PINTUT_NAILS) add(limb(x, v, n, a, b, 0.4, a + t, b + 0.1, 0.68, 0.045, 0.06), 6);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a1e', nail: '#b9bcc2' } });

// --- Animech: Mecko v2 ------------------------------------------------------------------------------------------------------
// The pilot in his hood of car parts again, but the right half of his face is a machine with a lamp for an eye.

const mecko2C = cos(0.96), mecko2S = sin(0.96);

model('81d3d023', 'Animech', 'Mecko v2', 'body wheel hub gear core shield horn snout hair skin eye tooth mech visor lens bulb bolt cuff chest strap foot', { hub: 'wheel', gear: 'wheel', core: 'hub', shield: 'wheel', horn: 'shield', snout: 'body', hair: 'shield', visor: 'mech', lens: 'mech', bulb: 'lens', bolt: 'chest', cuff: 'bolt', chest: 'body', strap: 'wheel', foot: 'wheel' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.9, v = y * mecko2C + Z * mecko2S, n = Z * mecko2C - y * mecko2S;
  begin();
  const hull = smax(box(x, y, z - 0.86, 0.98, 0.98, 1.02, 0.2), hypot(ax * 0.86, max(z - 0.78, 0)) - 0.95, 0.16);
  add(smax(smax(hull, n - 0.4, 0.18), y * 0.55 + z * 0.835 - 1.5, 0.3), 0);
  // Doors on either flank, a gauge set into each.
  if (ax > 0.7) {
    const p = y - 0.1, q = z - 0.8, g = hypot(p, q);
    add(smax(abs(g - 0.42) - 0.12, abs(ax - 0.98) - 0.08, 0.05), 3);
    add(smax(abs(g - 0.24) - 0.05, abs(ax - 0.98) - 0.11, 0.04), 2);
    add(egg(ax - 1.02, p, q, 0.13, 0.13, 0.13), 4);
  }
  // Shield over the crown.
  const w = v - 0.92;
  if (n > -0.6 && w > -0.5) {
    add(smax(poly(ax, w, [-0.5, 0.19, 0.2, 0.16, 0.36, 0.0, 0.27, -0.08, 0.17, -0.06, 0.1, -0.18, -0.5, -0.18]), abs(n - 0.1 + 0.75 * w) - 0.15, 0.05), 5);
  }
  if (n > 0) {
    // Headlamps like wheels at the top corners.
    if (v > 0.1) {
      const a = (ax - 0.6) * 0.95 - (n - 0.42) * 0.31, t = (n - 0.42) * 0.95 + (ax - 0.6) * 0.31, b = v - 0.62, d = hypot(a, b);
      add(smax(d - 0.32, abs(t) - 0.23, 0.1), 1);
      carve(smax(d - 0.225, 0.15 - t, 0.02), 0.02, 1);
      add(smax(d - 0.22, abs(t - 0.08) - 0.1, 0.03), 2);
      if (d < 0.23) { const k = (2 * PI) / 5, th = atan2(b, a) + 0.3, f = th - k * round(th / k); carve(max(disc(d * cos(f) - 0.125, d * sin(f), 0.062, 0.042), 0.07 - t), 0.015, 1); }
      // Snout with two rows of holes, and the horn on it.
      melt(egg(x, v - 0.44, n - 0.46, 0.27, 0.19, 0.26), 0.03, 7);
      if (material() === 7) for (const [p, q] of [[0.08, 0.42], [0.18, 0.44], [0.0, 0.33], [0.14, 0.33]]) carve(ball(ax - p, v - q, n - 0.68 + 0.5 * p, 0.038), 0.01, 7);
      add(limb(x, v, n, 0, 0.58, 0.6, 0, 0.84, 0.66, 0.1, 0.03), 6);
    }
    // The opening of the hood.
    if (v < 0.4) {
      const open = smax(ax - 0.62 + 0.4 * max(0, -0.34 - v), abs(v + 0.13) - 0.43, 0.1);
      carve(smax(open - 0.05, 0.2 - n, 0.04), 0.03, 0);
      const skin = egg(x, v + 0.17, n + 0.1, 0.9, 0.9, 0.58);
      if (x < 0.02) {
        // Left: himself, a lock of hair over a narrowed eye, grinning with clenched teeth.
        add(smax(smax(skin, open, 0.07), x, 0.02), 9);
        const s = dist();
        if (s < 0.2) {
          add(smax(poly(x, v, [-0.68, -0.2, -0.68, 0.34, 0.02, 0.34, 0.02, 0.17, -0.18, 0.13, -0.3, 0.19, -0.48, 0.12, -0.56, -0.2]), n - 0.52, 0.04), 8);
          paint(max(poly(x, v, [-0.42, 0.02, -0.4, 0.09, -0.12, 0.03, -0.13, -0.08, -0.24, -0.1]), n - 0.51), 10);
          paint(max(poly(x, v, [-0.46, -0.2, -0.02, -0.28, 0, -0.46, -0.2, -0.45, -0.38, -0.36]), n - 0.52), 11);
          if (material() === 11 && (abs(v + 0.345 + 0.1 * (x + 0.2)) < 0.016)) paint(-1, 10);
        }
      } else {
        // Right: plates and cables round a big round lamp.
        add(smax(smax(skin, open, 0.07), 0.02 - x, 0.02), 12);
        const p = x - 0.31, q = v + 0.02, r = hypot(p, q);
        melt(tube(x, v, n, [0.06, 0.24, 0.5, 0.08, 0.32, 0.3, 0.5, 0.085, 0.6, 0.14, 0.4, 0.08]), 0.02, 13);
        add(tube(x, v, n, [0.05, -0.16, 0.52, 0.05, 0.16, -0.32, 0.5, 0.05, 0.42, -0.34, 0.46, 0.055, 0.6, -0.12, 0.38, 0.05]), 13);
        add(tube(x, v, n, [0.04, -0.46, 0.46, 0.05, 0.3, -0.48, 0.44, 0.05, 0.54, -0.34, 0.38, 0.05]), 12);
        add(smax(hypot(max(r - 0.13, 0), n - 0.5) - 0.095, -n, 0.02), 14);
        carve(max(r - 0.11, 0.5 - n), 0.03, 15);
        add(ball(p, q, n - 0.47, 0.105), 15);
      }
    }
    // A bolt for a scarf over the vented chest.
    if (v < -0.4) {
      add(limb(x, v, n, -0.34, -0.65, 0.5, 0.34, -0.65, 0.5, 0.085, 0.085), 16);
      add(smax(hypot(v + 0.65, n - 0.5) - 0.125, abs(ax - 0.37) - 0.055, 0.04), 17);
      add(smax(poly(ax, v, [0, -0.7, 0.34, -0.7, 0.38, -1.4, 0, -1.4]), n - 0.46 + 0.2 * ax, 0.05), 18);
      if (material() === 18 && dist() < 0.05) carve(max(abs(every(v + 1.02 - 0.3 * ax, 3, 0.12)) - 0.022, ax - 0.2, 0.36 - n), 0.02, 18);
    }
  }
  // Fenders at the bottom corners, the feet below them.
  if (z < 0.9 && y < 0) {
    add(box((ax - 0.7) * 0.94 + (z - 0.4) * 0.34, y + 0.88, (z - 0.4) * 0.94 - (ax - 0.7) * 0.34, 0.11, 0.17, 0.33, 0.06), 19);
    add(egg(ax - 0.83, y + 0.86, z - 0.23, 0.2, 0.22, 0.25), 20);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#2a2024', tooth: '#fffaf0' } });

// --- Bailong: Hunter ---------------------------------------------------------------------------------------
// The whole key is a gruff man's head: a flat beret down to the brows, ears at the edges, and a beard as wide as
// the face with a lit cigarette in it.

const hunterBeard = [-0.5, -0.26, 0.05, -0.29, 0.18, -0.26, 0.44, -0.36, 0.7, -0.5, 0.8, -0.66, 0.68, -0.9, 0.36, -1.03, -0.5, -1.03];

model('718cc7e3', 'Bailong', 'Hunter', 'body hat brow eye pupil beard lip cig ember suit', { brow: 'beard', lip: 'body', suit: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y - 0.1, z, 0.74, 0.3, 0, 0.7), 9);
  add(smax(box(x, v + 0.1, n - 0.04, 0.84, 0.88, 0.52, 0.4), -z, 0.04), 0);
  // The beret: a thick soft disc with a few folds, wider than the head.
  const h = slab(rect(x, n - 0.05, 0.93, 0.58, 0.44), v + 0.05 * n, 0.44, 1.02, 0.22);
  add(h < 0.06 ? h - 0.014 * sin(x * 6 + 10 * v) * smooth(0.45, 0.75, v) : h, 1);
  if (v < 0.5) {
    melt(egg(ax - 0.95, v + 0.02, n - 0.1, 0.16, 0.25, 0.15), 0.04, 0);
    carve(egg(ax - 0.99, v, n - 0.27, 0.075, 0.14, 0.08), 0.03, 0);
  }
  if (n > 0 && v < 0.45) {
    // Brow bone, cheeks, a broad nose.
    melt(limb(ax, v, n, 0.1, 0.19, 0.48, 0.52, 0.3, 0.42, 0.1, 0.1), 0.08, 0);
    melt(egg(ax - 0.44, v + 0.2, n - 0.38, 0.27, 0.17, 0.2), 0.08, 0);
    carve(egg(ax - 0.34, v, n - 0.64, 0.2, 0.12, 0.16), 0.05, 0);
    add(egg(ax - 0.35, v - 0.01, n - 0.47, 0.19, 0.125, 0.13), 3);
    if (material() === 3) paint(disc(x > 0 ? x - 0.38 : x + 0.33, v - 0.01, 0.068, 0.085), 4);
    melt(limb(x, v, n, 0, 0.12, 0.52, 0, -0.14, 0.68, 0.075, 0.115), 0.06, 0);
    melt(egg(ax - 0.12, v + 0.17, n - 0.6, 0.09, 0.08, 0.09), 0.04, 0);
    // Heavy brows, low at the nose.
    add(limb(ax, v, n, 0.15, 0.19, 0.62, 0.62, 0.31, 0.5, 0.07, 0.05) - 0.012 * sin(ax * 50 + v * 20), 2);
    // Beard and moustache, combed outwards.
    if (v < -0.1) {
      const b = poly(ax, v, hunterBeard), a = atan2(v + 0.05, ax), s = 0.015 * sin(a * 32 + 2.4 * sin(hypot(x, v) * 13));
      add(smax(smax(egg(x, v + 0.58, n - 0.16, 0.98, 0.62, 0.52), b - 0.02, 0.12), 0.02 - n, 0.03) * 0.9 - s * smooth(0.02, -0.1, b), 5);
      melt(tube(ax, v, n, [0.09, -0.32, 0.64, 0.09, 0.36, -0.42, 0.58, 0.11, 0.7, -0.62, 0.36, 0.07]) - s, 0.03, 5);
      carve(egg(x - 0.02, v + 0.47, n - 0.74, 0.25, 0.075, 0.1), 0.03, 5);
      melt(limb(x, v, n, -0.12, -0.47, 0.62, 0.17, -0.46, 0.62, 0.05, 0.05), 0.02, 6);
      add(limb(x, v, n, 0.1, -0.47, 0.64, 0.2, -0.39, 0.86, 0.065, 0.07), 7);
      add(egg(x - 0.215, v + 0.375, n - 0.92, 0.062, 0.062, 0.05), 8);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f0ea', pupil: '#17151a', cig: '#e8b468', ember: '#d8202c' } });

// --- Cantoclicks: Eggtart ------------------------------------------------------------------------------------
// Three square steamer trays with a clasp in the middle of each side, and an egg tart standing in the top one.

const eggtartTray = (x, y, z, a, z0, z1) => {
  const s = min(abs(x), abs(y)), q = z - (z0 + z1) / 2, h = (z1 - z0) / 2;
  return min(box(x, y, q, a, a, h, 0.05), max(box(x, y, q, a + 0.04, a + 0.04, h, 0.03), s - 0.19));
};

model('4674e52c', 'Cantoclicks', 'Eggtart', 'body trim tart fill floor', { trim: 'body', floor: 'body' }, (x, y, z) => {
  begin();
  add(eggtartTray(x, y, z, 0.98, 0.0, 0.36), 0);
  add(eggtartTray(x, y, z, 0.88, 0.38, 0.76), 0);
  add(eggtartTray(x, y, z, 0.78, 0.78, 1.16), 0);
  add(box(x, y, z - 1.16, 0.73, 0.73, 0.07, 0.03), 0);
  // The pale edges of the trays.
  add(eggtartTray(x, y, z, 0.99, 0.345, 0.4), 1);
  add(eggtartTray(x, y, z, 0.89, 0.745, 0.8), 1);
  if (z > 0.7) {
    carve(box(x, y, z - 1.25, 0.63, 0.63, 0.38, 0.04), 0.02, 0);
    if (z < 0.93 && max(abs(x), abs(y)) < 0.64) { paint(-1, 4); swell(0.02 * cos(x * 26)); }
    // The tart: a fluted cup that stands well clear of the tray.
    const w = y - 0.14, h = z - 1.48, r = hypot(x, w), a = atan2(w, x);
    if (r < 0.75) {
      const g = cos(a * 26), t = clamp((h + 0.44) / 0.5);
      add(smax((r - 0.42 - 0.08 * t) * 0.95 - 0.02 * g, abs(h + 0.21) - 0.27, 0.04), 2);
      add(hypot(r - 0.48, h - 0.06) - 0.078 - 0.005 * g, 2);
      add(smax(r - 0.44, abs(h) - 0.1, 0.03), 3);
    }
  }
  return dist();
}, { step: 0.7, defaults: { tart: '#e8a040', fill: '#f4d034' } });

// --- EchoppCaps: Gudes ---------------------------------------------------------------------------------------
// A smooth key whose front is rolled like a barrel, with two deep oval eye sockets. The mouths are painted on.

model('7bad6eb5', 'EchoppCaps', 'Gudes', 'body socket', { socket: 'body' }, (x, y, z) => {
  const ax = abs(x), K = z - 0.98, v = y * 0.878 + K * 0.479, n = K * 0.878 - y * 0.479;
  begin();
  add(smax(cap(x, y, z, 0.82, 0.1, 0, 1.9), (n - 0.06 + 0.36 * x * x) * 0.88, 0.07), 0);
  if (n > -0.4) {
    carve(egg(ax - 0.34, v - 0.34, n - 0.08, 0.205, 0.3, 0.2), 0.035, 0);
    if (dist() < 0.03) paint(max(disc(ax - 0.34, v - 0.34, 0.2, 0.295), n), 1);
  }
  return dist();
}, { step: 0.75 });

// --- IISUDAS STUDIO: SUGER CUBE SUIT ----------------------------------------------------------------------------
// A cube of sugar with an empty dress suit on top: tailcoat, bow tie, puffed trousers, one glove waving, the other
// lifting a top hat, an umbrella on one side and a cane on the other.

const SUGERCUBE_COAT = [-0.3, 0.72, 0.12, 0.74, 0.3, 0.8, 0.52, 0.58, 0.64, 0.2, 0.72, -0.2, 0.7, -0.5, 0.6, -0.74, 0.46, -0.5, 0.34, -0.42, 0.24, -0.48, 0.13, -0.62, 0.02, -0.5, -0.3, -0.5];
const SUGERCUBE_SHIRT = [-0.2, 0.05, 0, 0.05, 0.19, 0.4, 0.27, 0.84, 0.1, 0.74, -0.2, 0.72];
const SUGERCUBE_TRIM = [0.27, 0.8, 0.12, 0.045, 0.42, 0.42, 0.2, 0.045, 0.3, 0.33, 0.26, 0.045, 0, 0.05, 0.33, 0.05];
const SUGERCUBE_GLOVE = [[-0.74, 0.92, -0.76], [-0.63, 0.95, -0.7], [-0.53, 0.9, -0.64], [-0.46, 0.8, -0.6]];

model('cbb9aaab', 'IISUDAS STUDIO', 'SUGER CUBE SUIT', 'body coat trim shirt tie button pocket glove hat grip trouser shoe cuff brolly slit jabot',
  { jabot: 'tie', trim: 'coat', button: 'trim', pocket: 'trim', glove: 'shirt', hat: 'glove', grip: 'glove', trouser: 'coat', shoe: 'body', cuff: 'coat', brolly: 'coat' }, (x, y, z) => {
  const ax = abs(x), K = z - 0.98, w = y * 0.921 + K * 0.389, h = K * 0.921 - y * 0.389;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.04, 0, 2.2), h, 0.05), 0);
  // Grains of sugar, on the sides and along the back edge.
  if (dist() < 0.05) swell((0.03 * noise(x * 13, y * 13, z * 13, 4) - 0.015) * max(smooth(-0.02, -0.1, h), smooth(0.68, 0.8, w)));
  if (h > -0.12) {
    // Puffed trouser legs and shoes.
    const l = x > 0.02 ? x - 0.25 : x + 0.22;
    add(egg(l, w + 0.58, h - 0.06, 0.22, 0.26, 0.19) - 0.012 * cos(l * 40), 10);
    add(egg(l, w + 0.84, h - 0.06, 0.2, 0.12, 0.17), 11);
    // Sleeves with their cuffs, held out to the sides.
    add(limb(ax, w, h, 0.42, 0.46, 0.1, 0.72, 0.16, 0.12, 0.17, 0.17), 1);
    const p = (ax - 0.8) * 0.75 - (w - 0.04) * 0.66, q = (w - 0.04) * 0.75 + (ax - 0.8) * 0.66;
    add(box(p, q, h - 0.1, 0.1, 0.19, 0.17, 0.06), 12);
    // The coat, domed, with pointed tails.
    const top = 0.3 - 0.07 * x * x - 0.08 * w * w;
    add(smax(poly(ax, w, SUGERCUBE_COAT), (h - top) * 0.9, 0.08), 1);
    if (h > 0.05) {
      if (material() === 1 && ax < 0.5) { carve(max(abs(x - 0.02) - 0.012, w - 0.05, -0.55 - w, top - 0.03 - h), 0.02, 1); paint(max(poly(ax, w, SUGERCUBE_SHIRT), 0.1 - h), 3); }
      add(tube(ax, w, h, SUGERCUBE_TRIM), 2);
      add(egg(ax - 0.12, w - 0.57, h - 0.31, 0.11, 0.085 + 0.25 * clamp(ax - 0.12, -0.08, 0.1), 0.08), 4);
      add(ball(x, w - 0.57, h - 0.34, 0.06), 4);
      add(limb(x, w, h, 0, 0.5, 0.27, 0, 0.2, 0.29, 0.04, 0.08), 15);
      // Buttons, buttonholes, pockets.
      add(min(egg(x + 0.13, w + 0.06, h - 0.33, 0.058, 0.058, 0.045), egg(x + 0.13, w + 0.3, h - 0.31, 0.058, 0.058, 0.045)), 5);
      add(min(egg(ax - 0.6, w - 0.28, h - 0.27, 0.05, 0.05, 0.05), egg(ax - 0.8, w - 0.04, h - 0.27, 0.05, 0.05, 0.05)), 5);
      if (material() === 1) paint(max(abs(x - 0.18) - 0.065, min(abs(w + 0.06), abs(w + 0.3)) - 0.026), 14);
      const a = ax - 0.43, b = w + 0.13 + 0.3 * a;
      add(box(a, b, h - 0.26, 0.13, 0.052, 0.05, 0.025), 6);
    }
    if (x < -0.3) {
      // A glove waving, and a furled umbrella with a crook.
      add(egg(x + 0.66, w - 0.66, h - 0.1, 0.12, 0.14, 0.09), 7);
      for (const [a, b, c] of SUGERCUBE_GLOVE) add(limb(x, w, h, c + 0.02, 0.68, 0.1, a, b, 0.12, 0.042, 0.036), 7);
      add(limb(x, w, h, -0.6, 0.62, 0.12, -0.5, 0.56, 0.14, 0.045, 0.035), 7);
      add(limb(x, w, h, -0.76, -0.12, 0.1, -0.8, -0.62, 0.08, 0.05, 0.13) - 0.01 * cos(x * 60), 13);
      add(tube(x, w, h, [-0.82, -0.68, 0.08, 0.035, -0.8, -0.82, 0.09, 0.035, -0.72, -0.86, 0.09, 0.035, -0.66, -0.78, 0.09, 0.035]), 7);
    } else if (x > 0.4) {
      // A top hat in the other glove, and a cane.
      add(limb(x, w, h, 0.56, 0.53, 0.21, 0.97, 0.44, 0.19, 0.045, 0.045), 8);
      add(slab(rect((x - 0.75) * 0.98 + (w - 0.68) * 0.18, (w - 0.68) * 0.98 - (x - 0.75) * 0.18, 0.105 + 0.14 * (w - 0.66), 0.2, 0.03), h, -0.05, 0.2, 0.05), 8);
      add(min(limb(x, w, h, 0.64, 0.56, 0.22, 0.57, 0.74, 0.18, 0.045, 0.035), limb(x, w, h, 0.86, 0.52, 0.22, 0.94, 0.68, 0.18, 0.045, 0.035)), 9);
      add(limb(x, w, h, 0.86, -0.2, 0.08, 0.83, -0.86, 0.06, 0.036, 0.034), 13);
      add(min(ball(x - 0.86, w + 0.2, h - 0.1, 0.075), ball(x - 0.83, w + 0.86, h - 0.07, 0.05)), 7);
    }
  }
  return dist();
}, { step: 0.65, defaults: { slit: '#17151a' } });

// --- Mastonon.kaps: Fastsquatch Fry Guy ----------------------------------------------------------------------------
// A tall key with a window sunk in its top, and a cross little fry man climbing out of it: fries for hair and hands,
// wide sleeves, one round eye and a crooked open mouth.

const FASTSQUATCH_HEAD = [-0.36, 0.44, -0.25, 0.76, -0.04, 0.68, 0.2, 0.47, 0.45, 0.46, 0.7, 0.56, 0.62, 0.18, 0.54, -0.08, 0.3, -0.36, 0.12, -0.39, -0.33, -0.17];
const FASTSQUATCH_LEFT = [-0.24, 0.7, -0.46, 0.5, -0.6, 0.16, -0.8, -0.52, -0.28, -0.56, -0.3, -0.2];
const FASTSQUATCH_RIGHT = [0.5, 0.2, 0.66, 0.06, 0.8, -0.58, 0.36, -0.6, 0.4, -0.2];
const FASTSQUATCH_HAIR = [[0.02, 0.5, -0.06, 0.9, 0.12], [0.2, 0.42, 0.16, 1.0, 0.26], [0.38, 0.4, 0.38, 0.95, 0.2], [0.54, 0.4, 0.6, 0.88, 0.12]];

model('75d2b4ec', 'Mastonon.kaps', 'Fastsquatch Fry Guy', 'body suit fry chest eye pupil mouth tooth', { suit: 'body', chest: 'fry' }, (x, y, z) => {
  const K = z - 1.05, v = y * 0.921 + K * 0.389, n = K * 0.921 - y * 0.389;
  begin();
  add(smax(cap(x, y, z, 0.74, 0.12, 0, 1.75), n, 0.1), 0);
  if (n > -0.4) {
    // The window, and the chest at the bottom of it.
    const o = rect(x, v - 0.08, 0.6, 0.72, 0.16);
    carve(max(o, -0.24 - n), 0.04, 0);
    paint(max(o, n + 0.2), 3);
    melt(egg(x - 0.06, v + 0.36, n + 0.14, 0.44, 0.34, 0.24), 0.05, 3);
    if (material() === 3 && dist() < 0.04) swell(0.022 * noise(x * 16, v * 16, 1, 6));
    // Hair: four fat fries.
    for (const [a, b, c, d, e] of FASTSQUATCH_HAIR) { const t = clamp((v - b) / (d - b)); add(box(x - lerp(a, c, t), v - (b + d) / 2, n - 0.1 - e * t, 0.082, (d - b) / 2 + 0.08, 0.13, 0.035) * 0.9, 2); }
    // Sleeves, folded open like the flaps of a carton.
    const l = poly(x, v, FASTSQUATCH_LEFT), r = poly(x, v, FASTSQUATCH_RIGHT);
    add(smax(l, abs(n - 0.05 - 0.12 * smooth(-0.8, -0.3, x)) - 0.12, 0.06), 1);
    add(smax(r, abs(n - 0.04 - 0.1 * smooth(0.85, 0.4, x)) - 0.12, 0.06), 1);
    // The head: a slab with a peak at each corner, brows drawn down over the nose.
    const d = poly(x, v, FASTSQUATCH_HEAD);
    add(smax(d, (n - 0.44 + 0.2 * (x - 0.15) ** 2 + 0.12 * v * v) * 0.92, 0.1), 1);
    melt(tube(x, v, n, [-0.2, 0.62, 0.4, 0.06, 0.2, 0.38, 0.42, 0.11, 0.64, 0.5, 0.33, 0.07]), 0.09, 1);
    if (d < 0.05 && n > 0.15) {
      carve(egg(x - 0.0, v - 0.24, n - 0.52, 0.18, 0.15, 0.12), 0.04, 1);
      add(ball(x - 0.0, v - 0.23, n - 0.38, 0.145), 4);
      if (material() === 4) paint(disc(x - 0.01, v - 0.23, 0.062), 5);
      carve(limb(x, v, n, 0.38, 0.24, 0.47, 0.54, 0.3, 0.44, 0.03, 0.03), 0.03, 5);
      melt(limb(x, v, n, 0.23, 0.26, 0.42, 0.29, 0.12, 0.47, 0.05, 0.075), 0.05, 1);
      // Mouth, tipped to one side.
      const p = (x - 0.2) * 0.9 + (v + 0.05) * 0.44, q = (v + 0.05) * 0.9 - (x - 0.2) * 0.44;
      melt(hypot(disc(p, q, 0.165, 0.145), n - 0.43) - 0.045, 0.04, 1);
      carve(egg(p, q, n - 0.47, 0.145, 0.125, 0.16), 0.02, 6);
      add(max(box(p, abs(q) - 0.1, n - 0.42, 0.1, 0.045, 0.05, 0.02), 0.01 - abs(abs(p) - 0.05)), 7);
    }
  }
  // Hands hanging over the front edge, four fries each.
  if (y < -0.3) {
    const s = x < 0.05 ? x + 0.36 : x - 0.42, f = every(s, 4, 0.162), i = round((s - f) / 0.162 + 1.5);
    add(box(s, v + 0.58, n - 0.06, 0.3, 0.12, 0.12, 0.07), 2);
    add(box(f, v + 0.78 - 0.04 * (i & 1), n - 0.04 - 0.4 * (v + 0.8), 0.064, 0.2, 0.13, 0.03) * 0.85, 2);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f0ea', pupil: '#17151a', mouth: '#3c1418', tooth: '#f4f0ea' } });

// --- Navacaps: Pokcap ------------------------------------------------------------------------------------------------
// A boar's head on a square block: a round snout with two long nostrils, bead eyes, small folded ears and two fat tusks.

model('5ed3d9c9', 'Navacaps', 'Pokcap', 'body eye tusk nostril mouth', { mouth: 'nostril' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.14, 1.2, 0.22, 0.24), 0);
  if (n > -0.3) {
    melt(egg(x, v - 0.16, n - 0.02, 0.82, 0.8, 0.5), 0.12, 0);
    // Ears folded forward at the top corners, joined to the brow.
    melt(egg(ax - 0.7, v - 0.78, n - 0.2, 0.2, 0.23, 0.2), 0.06, 0);
    carve(egg(ax - 0.72, v - 0.74, n - 0.44, 0.095, 0.135, 0.15), 0.03, 3);
    melt(tube(ax, v, n, [0.12, 0.3, 0.44, 0.1, 0.42, 0.42, 0.42, 0.12, 0.62, 0.6, 0.32, 0.11]), 0.2, 0);
    // Cheeks and eyes.
    melt(egg(ax - 0.5, v + 0.2, n - 0.26, 0.36, 0.38, 0.22), 0.12, 0);
    carve(egg(ax - 0.45, v - 0.18, n - 0.6, 0.2, 0.17, 0.14), 0.05, 0);
    add(ball(ax - 0.45, v - 0.18, n - 0.47, 0.165), 1);
    // The snout stands well out and ends in a flat disc.
    melt(smax(limb(x, v, n, 0, 0.18, 0.36, 0, -0.14, 0.72, 0.25, 0.31), n - 0.92, 0.12), 0.1, 0);
    melt(hypot(disc(x, v + 0.14, 0.26, 0.24), n - 0.86) - 0.085, 0.06, 0);
    carve(egg((ax - 0.12) * 0.97 + (v + 0.14) * 0.25, (v + 0.14) * 0.97 - (ax - 0.12) * 0.25, n - 0.95, 0.07, 0.17, 0.12), 0.02, 3);
    // Open mouth and the lower jaw.
    carve(tube(ax, v, n, [0, -0.54, 0.5, 0.12, 0.46, -0.48, 0.42, 0.08]), 0.04, 4);
    melt(tube(ax, v, n, [0, -0.78, 0.36, 0.14, 0.5, -0.76, 0.32, 0.18]), 0.08, 0);
    add(tube(ax, v, n, [0.53, -0.74, 0.46, 0.17, 0.6, -0.5, 0.6, 0.175, 0.61, -0.27, 0.66, 0.125, 0.56, -0.02, 0.66, 0.045]), 2);
  }
  return dist();
}, { step: 0.65, defaults: { tusk: '#f0ece2' } });

// --- Object.Garage: DisCat ---------------------------------------------------------------------------------------------
// A floppy disk that is a cat: the front swoops down like a key with shutter, hub and label groove, the cat's face
// lies on the top edge, both paws are up and the tail curls over the bottom.

model('74eb6da0', 'Object.Garage', 'DisCat', 'body shutter slot eye muzzle nose ear paw pad tail stripe', { slot: 'body', nose: 'pad', ear: 'pad', paw: 'body', tail: 'body', stripe: 'tail' }, (x, y, z) => {
  const ax = abs(x), w = (y - 0.64) * 0.94 + (z - 1.41) * 0.34, h = (z - 1.41) * 0.94 - (y - 0.64) * 0.34;
  begin();
  // The swoop: s runs up it, e stands off it.
  const e = 1.6 - hypot(y + 1.168, z - 2.005), s = (y + 0.95) * 0.769 + (z - 0.42) * 0.639;
  add(smax(smax(smax(box(x, y + 0.04, z - 0.9, 0.86 - 0.09 * z, 0.94, 1.4, 0.07), h, 0.05), e, 0.05), -z, 0.03), 0);
  if (e > -0.12) {
    // Shutter with its window, hub with its two holes, label groove and corner holes.
    add(smax(rect(x, s - 1.36, 0.37, 0.27, 0.04), abs(e) - 0.05, 0.02), 1);
    carve(max(rect(x + 0.16, s - 1.36, 0.085, 0.16, 0.02), 0.01 - e), 0.01, 2);
    add(smax(disc(x, s - 0.8, 0.2), abs(e) - 0.045, 0.03), 1);
    carve(max(min(disc(x, s - 0.8, 0.07), rect(x - 0.125, s - 0.76, 0.026, 0.05, 0.01)), -e), 0.01, 0);
    carve(max(abs(rect(x, s - 0.24, 0.62, 0.09, 0.03)) - 0.016, -0.05 - e), 0.015, 0);
    carve(max(rect(ax - 0.68, s - 0.46, 0.04, 0.04, 0.01), -0.08 - e), 0.01, 0);
  }
  if (h > -0.2) {
    // The face on the top edge.
    pointEar(ax, y, z, 0.53, 0.74, 1.41, 0.2, 0.3, 0.2, 0, 6);
    add(egg(ax - 0.42, w - 0.0, h, 0.12, 0.1, 0.08), 3);
    add(egg(ax - 0.085, w + 0.09, h - 0.02, 0.14, 0.11, 0.1), 4);
    add(egg(x, w + 0.02, h - 0.1, 0.07, 0.05, 0.05), 5);
  }
  if (ax > 0.6) {
    // Paws held up, pads to the front, two dents between the toes.
    melt(limb(ax, y, z, 0.72, 0.3, 0.92, 0.94, 0.08, 1.16, 0.12, 0.13), 0.05, 7);
    const u = (y - 0.06) * 0.5 + (z - 1.3) * 0.866, m = (z - 1.3) * 0.5 - (y - 0.06) * 0.866, p = ax - 0.95 - 0.2 * u;
    melt(egg(p, u, m, 0.22, 0.26, 0.13), 0.03, 7);
    if (u > 0) carve(limb(abs(p), u, m, 0.07, 0.15, 0.13, 0.1, 0.3, 0.1, 0.026), 0.03, 7);
    add(egg(p, u + 0.03, m - 0.11, 0.11, 0.12, 0.05), 8);
  }
  if (y < -0.7 && z < 0.6) {
    // The tail, hooped, lying along the front.
    add(tube(x, y, z, [0.76, -0.96, 0.34, 0.08, 0.6, -1.04, 0.2, 0.1, 0.32, -1.06, 0.17, 0.1, 0.1, -1.04, 0.24, 0.09]), 9);
    if (material() === 9 && (x * 7 + 0.4 * z + 20) % 2 < 1) paint(-1, 10);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a', pad: '#f4b0b4' } });

// --- Ochre + Moss: Goob ----------------------------------------------------------------------------------------------------
// A baby dragon, all face: a broad snout with two nostrils over a long smile, shiny eyes at the sides, the top corners
// drawn out to points, a soft horn on the crown with another behind it, and round hands at the bottom corners.

model('6ef94a3d', 'Ochre + Moss', 'Goob', 'body horn eye rim cheek belly nostril glint', { rim: 'body', cheek: 'body', belly: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.14, 1.26, 0.22, 0.14), 0);
  swell(0.12 * smooth(0.5, 0.95, ax) * smooth(0.5, 0.95, v) * smooth(-0.7, 0.05, n));
  if (n > -0.1) {
    // Forehead ridge running down into the snout, hollows beside it.
    melt(limb(x, v, n, 0, 0.7, 0.08, 0, 0.12, 0.26, 0.2, 0.3), 0.24, 0);
    melt(egg(x, v + 0.02, n - 0.14, 0.86, 0.36, 0.38), 0.14, 0);
    // Smile: the upper lip hangs over a long groove, with a soft lower lip under it.
    melt(egg(x, v + 0.42, n - 0.14, 0.62, 0.17, 0.2), 0.04, 0);
    carve(tube(ax, v, n, [0, -0.33, 0.44, 0.045, 0.34, -0.28, 0.42, 0.045, 0.66, -0.12, 0.3, 0.035]), 0.03, 6);
    if (n > 0.3 && v < 0.1) paint(ball(ax - 0.14, v + 0.05, n - 0.5, 0.062), 6);
    // Eyes in thin pale rims.
    add(hypot(disc(ax - 0.52, v - 0.12, 0.175), n - 0.36) - 0.032, 3);
    add(ball(ax - 0.52, v - 0.12, n - 0.34, 0.19), 2);
    if (material() === 2) paint(min(disc(x - (x > 0 ? 0.47 : -0.57), v - 0.19, 0.055), disc(x - (x > 0 ? 0.57 : -0.47), v - 0.05, 0.028)), 7);
    else if (material() === 0) paint(disc(ax - 0.75, v + 0.06, 0.085, 0.07), 4);
    // Hands, and the belly between them.
    melt(egg(ax - 0.7, v + 0.68, n - 0.26, 0.24, 0.23, 0.24), 0.04, 0);
    if (material() === 0) paint(max(disc(x, v + 0.96, 0.46, 0.22), ax - 0.5), 5);
  }
  add(limb(x, y, z, 0, 0.5, 1.22, 0, 0.56, 1.62, 0.25, 0.08), 1);
  add(limb(x, y, z, 0, 0.9, 1.0, 0, 1.0, 1.5, 0.17, 0.06), 1);
  return dist();
}, { step: 0.65, defaults: { eye: '#1b1a1f', nostril: '#4c3034', glint: '#f8f6f4' } });

// --- okeydokey studio: Bok ---------------------------------------------------------------------------------------------------
// A hen shaped like a steep key, highest near the front and sloping away behind: pale above, colored below, one straight
// brow over bead eyes and a round beak, a lumpy comb on top and an oval wing on each side.

const bokFront = (z) => -0.3 - (0.7 - 0.29 * z) * sqrt(1 - (max(0, z - 0.6) / 1.3) ** 2);

model('89245346', 'okeydokey studio', 'Bok', 'body head comb brow eye beak cheek wing', { brow: 'comb', cheek: 'head', wing: 'head' }, (x, y, z) => {
  const ax = abs(x), w = 1 - 0.24 * z, t = max(0, z - 0.6) / 1.3, p = 9 - 6.6 * smooth(0.3, 1.3, z), f = y < -0.3 ? (y + 0.3) / (0.7 - 0.29 * z) : (y + 0.3) / 1.4;
  begin();
  const dome = (hypot((abs(x / w) ** p + abs(f) ** p) ** (1 / p), t) - 1) * 0.5;
  add(smax(smax(dome, box(x, y, z, w, w, 3, 0.06) * 0.97, 0.06), smax((y + 0.3) * 0.66 + (z - 1.98 + 0.55 * x * x) * 0.75, -z, 0.04), 0.4), 0);
  if (material() === 0) paint(0.86 - z, 1);
  if (z > 0.7 && y < -0.1) {
    if (z < 1.7 && y < -0.42) raise(line(ax, z, 0, 1.47, 0.42, 1.47, 0.042), 0.05, 3, 0.02);
    paint(disc(ax - 0.52, z - 1.04, 0.1, 0.075), 6);
    add(ball(ax - 0.34, y - bokFront(1.2), z - 1.2, 0.11), 4);
    add(egg(x, y - bokFront(1.21) + 0.02, z - 1.21, 0.17, 0.14, 0.13), 5);
  }
  // Comb: soft lobes, the front one lowest.
  if (z > 1.3) add(smin(smin(egg(x, y + 0.34, z - 1.83, 0.2, 0.13, 0.15), egg(x, y + 0.13, z - 1.92, 0.21, 0.17, 0.18), 0.05), ball(x, y - 0.1, z - 1.78, 0.16), 0.05), 2);
  add(egg(ax - 0.9, y - 0.33, z - 0.44, 0.1, 0.23, 0.33), 7);
  return dist();
}, { step: 0.8, defaults: { eye: '#3c3c44', beak: '#f4c030' } });

// --- Omega Keycaps: Bear Princess ---------------------------------------------------------------------------------------------
// A girl laughing out of a bear hood: eyes shut, a wide row of teeth in beaded braces, the bear's muzzle over her
// forehead, round ears, a bow beside one of them and big stitches down the seams.

const BEARPRINCESS_LASH = [0.2, -0.13, 0.595, 0.035, 0.34, -0.02, 0.595, 0.05, 0.52, -0.05, 0.565, 0.045, 0.72, -0.18, 0.485, 0.02];
const BEARPRINCESS_CURL = [0.02, 0.22, 0.61, 0.09, -0.08, 0.1, 0.61, 0.08, -0.04, -0.03, 0.6, 0.055, 0.09, -0.04, 0.6, 0.03];

model('9192f54e', 'Omega Keycaps', 'Bear Princess', 'body rim muzzle nose dot ear inner bow knot skin lash curl tooth brace mouth', { muzzle: 'rim', dot: 'nose', ear: 'body', inner: 'muzzle', knot: 'bow', curl: 'lash', tooth: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.24, 0.3, 0.2), 0);
  // Stitches along the bottom edge and up the seams.
  if (z < 0.4) add(min(egg(every(x, 6, 0.3), abs(y) - 0.98, z - 0.14, 0.09, 0.06, 0.055), egg(ax - 0.98, every(y, 6, 0.3), z - 0.14, 0.06, 0.09, 0.055)), 1);
  if (ax > 0.6) add(egg(ax - 0.9 + 0.06 * v, every(v, 4, 0.3), n - 0.22 + 0.1 * v * v, 0.055, 0.1, 0.055), 1);
  if (n > -0.3) {
    add(egg(ax - 0.94, v - 0.7, n - 0.02, 0.26, 0.28, 0.14), 5);
    if (n > 0) { carve(egg(ax - 0.95, v - 0.69, n - 0.2, 0.18, 0.2, 0.14), 0.03, 5); add(egg(ax - 0.95, v - 0.69, n - 0.04, 0.17, 0.19, 0.08), 6); }
  }
  if (n > 0) {
    // Crown of the hood and the bear's face.
    melt(egg(x, v - 0.56, n - 0.16, 0.8, 0.5, 0.36), 0.12, 0);
    const o = rect(x, v + 0.35, 0.86, 0.6, 0.44);
    if (o < 0.05) add(max(egg(x, v + 0.35, n - 0.12, 1.1, 0.86, 0.48), o), 9);
    add(hypot(max(abs(o) - 0.02, 0), n - 0.4) - 0.085, 1);
    add(egg(x, v - 0.46, n - 0.5, 0.39, 0.28, 0.26), 2);
    add(egg(x, v - 0.6, n - 0.73, 0.125 + 0.3 * clamp(v - 0.6, -0.08, 0.08), 0.085, 0.08), 3);
    add(ball(ax - 0.31, v - 0.86, n - 0.44, 0.085), 4);
    // The bow.
    const p = (x - 0.64) * 0.95 + (v - 0.78) * 0.3, q = (v - 0.78) * 0.95 - (x - 0.64) * 0.3;
    add(egg(p, abs(q) - 0.2, n - 0.42, 0.13 + 0.28 * clamp(abs(q) - 0.1, 0, 0.18), 0.18, 0.13), 7);
    add(box(p, q, n - 0.49, 0.11, 0.08, 0.11, 0.04), 8);
    if (o < 0) {
      add(tube(ax, v, n, BEARPRINCESS_LASH), 10);
      add(tube(x, v, n, BEARPRINCESS_CURL), 11);
      add(ball(x, v + 0.21, n - 0.59, 0.055), 11);
      // Mouth, teeth, and four beads on a wire.
      const g = v + 0.56 - 0.4 * x * x, m = 0.52 - 0.12 * x * x;
      carve(max(rect(x, g + 0.07, 0.64 - 0.6 * max(0, -g - 0.02), 0.125, 0.06), 0.4 - n), 0.02, 14);
      add(box(every(x, 8, 0.155), g - 0.02, n - m + 0.01, 0.076, 0.11, 0.08, 0.035), 12);
      if (abs(x) < 0.6) add(hypot(g + 0.01, n - m - 0.07) - 0.026, 13);
      add(ball(every(x, 4, 0.34), g + 0.01, n - m - 0.07, 0.072), 13);
    }
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#7c2c34' } });

// --- rtg_caps_: SA Blank --------------------------------------------------------------------------------
// A tall, plain SA key with bowed sides and a round scoop, poured in clear and glittering resin.

model('fcf1bcdb', 'rtg_caps_', 'SA Blank', 'body', {}, (x, y, z) => {
  begin();
  const h = 1.32, q = clamp(z / h), t = q - 0.42 * q * (1 - q), r = 0.08 + 0.1 * q, u = y - 0.09 * t;
  const a = abs(x) - 1 + 0.38 * t + r, b = abs(u) - 1 + 0.36 * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.92;
  const roof = z - h - 0.1 * u + 0.075 * (1 - min(1, (x * x + u * u) / 0.42));
  add(smax(smax(side, roof * 0.95, 0.09), -z, 0.04), 0);
  return dist();
}, { step: 0.75 });

// --- Soom Caps: Catbutt (x tinymakesthings) -------------------------------------------------------------
// A square cat flat on its back, paws in the air, with an X where a cat has one and a tail curling below it.

const catbuttC = cos(0.42), catbuttS = sin(0.42);
const catbuttTail = [-0.16, -0.46, -0.02, 0.1, -0.16, -0.68, 0.06, 0.125, 0.0, -0.84, 0.07, 0.135, 0.34, -0.9, 0.04, 0.13, 0.64, -0.92, 0.0, 0.11];

model('8d271a31', 'Soom Caps', 'Catbutt (x tinymakesthings)', 'body head ear inner muzzle eye pad paw arm leg tail rump mark', { head: 'body', ear: 'head', inner: 'pad', muzzle: 'body', paw: 'body', arm: 'paw', leg: 'paw', tail: 'body', rump: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * catbuttC + (z - 1.0) * catbuttS, n = (z - 1.0) * catbuttC - y * catbuttS;
  begin();
  add(smax(cap(x, y, z, 0.93, 0.4, 0, 1.5), n, 0.34), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (n > -0.5) {
    // Head: a low swelling across the top, with ears at the corners.
    melt(egg(x - 0.02, v - 0.5, n + 0.08, 0.76, 0.36, 0.18), 0.08, 0);
    paint(max(-n - 0.35, 0.34 - 0.1 * cos(x * 4) + 0.5 * max(0, 0.16 - abs(x - 0.04)) - v), 1);
    const e = poly(ax, v, [0.44, 0.72, 0.8, 0.5, 0.8, 0.86]) - 0.07;
    melt(smax(e, abs(n + 0.02) - 0.13, 0.1), 0.05, 2);
    const i = poly(ax, v, [0.58, 0.71, 0.75, 0.61, 0.75, 0.79]);
    if (n > 0 && i < 0.03) carve(max(i, 0.05 - n), 0.02, 3);
    melt(egg(abs(x - 0.04) - 0.11, v - 0.29, n - 0.05, 0.14, 0.09, 0.08), 0.02, 4);
    melt(egg(x - 0.04, v - 0.36, n - 0.03, 0.15, 0.1, 0.08), 0.05, 4);
    add(ball(abs(x - 0.04) - 0.37, v - 0.42, n - 0.09, 0.09), 5);
    // The near paw shows its pads, the other one is tucked in.
    melt(egg(x + 0.55, v - 0.06, n - 0.08, 0.24, 0.23, 0.17), 0.03, 7);
    add(egg(x + 0.55, v + 0.02, n - 0.23, 0.11, 0.1, 0.06), 6);
    add(min(ball(x + 0.71, v - 0.13, n - 0.18, 0.058), ball(x + 0.56, v - 0.19, n - 0.2, 0.062), ball(x + 0.41, v - 0.14, n - 0.19, 0.058)), 6);
    melt(egg(x - 0.45, v + 0.12, n - 0.06, 0.25, 0.24, 0.17), 0.03, 8);
    // Hind feet at the edges.
    melt(limb(ax, v, n, 0.82, -0.44, -0.16, 0.95, 0.14, -0.02, 0.12, 0.15), 0.04, 9);
    add(egg(ax - 1.02, v - 0.08, n - 0.09, 0.08, 0.1, 0.07), 6);
    add(min(ball(ax - 0.9, v - 0.27, n - 0.05, 0.052), ball(ax - 1.0, v - 0.3, n - 0.02, 0.052), ball(ax - 1.09, v - 0.22, n - 0.02, 0.05)), 6);
    if (v < 0) {
      paint(max(disc(x + 0.06, v + 0.8, 0.64, 0.3), -0.4 - n), 11);
      if (n > -0.3) melt(tube(x, v, n, catbuttTail), 0.02, 10);
      if (n > -0.1) sink(min(line(x, v, -0.18, -0.16, 0.02, -0.38, 0.035), line(x, v, 0.02, -0.17, -0.18, -0.36, 0.035)), 0.02, 12, 0.01);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1a191d', mark: '#1a191d' } });

// --- Sway Caps: Boneana ---------------------------------------------------------------------------------
// Half a bone, half a banana: the peel hangs open around it on the top of a plain key.

const boneanaPeel = [-0.43, -0.02, -0.02, 0.02, 0.06, -0.14, 0.02, -0.34, -0.28, -0.32, -0.42, -0.2];

model('fdde04e2', 'Sway Caps', 'Boneana', 'body top bone peel', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0.03, 0.98), 0);
  if (z > 0.7) {
    const n = z - 0.96;
    paint(max(rect(x, y - 0.04, 0.7, 0.7, 0.12), -0.04 - n), 1);
    if (dist() < 0.4) {
      x /= 1.08; const w = (y + 0.01) / 1.08;
      // Bone, bent a little, with two knuckles at the far end.
      add(tube(x, w, n, [-0.25, -0.04, 0.04, 0.1, -0.21, 0.2, 0.05, 0.085, -0.14, 0.44, 0.05, 0.1]), 2);
      melt(min(ball(x + 0.24, w - 0.55, n - 0.05, 0.12), ball(x + 0.03, w - 0.52, n - 0.05, 0.12)), 0.03, 2);
      // Peel: a collar and three strips, the middle one fat.
      add(smax(poly(x, w, boneanaPeel), abs(n - 0.05) - 0.1, 0.06), 3);
      melt(tube(x, w, n, [-0.34, -0.1, 0.04, 0.1, -0.36, -0.28, 0.04, 0.09, -0.24, -0.52, 0.02, 0.025]), 0.05, 3);
      melt(tube(x, w, n, [-0.18, -0.12, 0.05, 0.14, -0.04, -0.36, 0.07, 0.155, 0.22, -0.57, 0.04, 0.085]), 0.04, 3);
      melt(tube(x, w, n, [-0.06, -0.09, 0.04, 0.1, 0.14, -0.18, 0.04, 0.085, 0.36, -0.33, 0.02, 0.045]), 0.03, 3);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Unbranded.caps: Smokey -----------------------------------------------------------------------------
// A bear as square as its key: a mask of two steps across the face, soft ears at the corners and a pointed tail tucked round in front.

const smokeyBrow = (a) => (a < 0.2 ? lerp(0.52, 0.66, smooth(0, 0.2, a)) : 0.68 - 0.32 * (a - 0.3) ** 2 - 0.12 * max(0, a - 0.6));
const smokeyTail = [0.16, -0.78, 0.36, -0.62, 0.56, -0.3, 0.68, -0.28, 0.78, -0.58, 1.02, -0.66, 1.05, -0.98, 0.3, -1.0];

model('f2859582', 'Unbranded.caps', 'Smokey', 'body ear eye nose tail groove', { ear: 'body', nose: 'eye', tail: 'body', groove: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.14, 1.26, 0.33, 0.2), 0);
  if (dist() > 0.4) return dist() - 0.2;
  // Forehead and muzzle stand clear of the mask between them; the steps run on round the sides.
  if (dist() < 0.2) {
    const b = smokeyBrow(ax) - v, m = v - 0.2 + 0.26 * ax * ax;
    raise(b, 0.04, 0, 0.03);
    raise(m, 0.055, 0, 0.04);
    if (n > 0) { paint(max(b - 0.012, -b - 0.022), 5); paint(max(m - 0.012, -m - 0.022), 5); }
  }
  if (n > 0) {
    const e = poly(ax, v, [0.5, 0.97, 0.77, 0.79, 0.79, 1.08]) - 0.17;
    add(smax(e, abs(n - 0.36) - 0.2, 0.2), 1);
    if (e < -0.04) carve(egg(ax - 0.7, v - 0.95, n - 0.6, 0.13, 0.15, 0.08), 0.08, 1);
    add(egg(ax - 0.29, v - 0.37, n - 0.36, 0.115, 0.115, 0.075), 2);
    const p = poly(ax, v, [0, 0.15, 0.16, 0.13, 0.17, 0.05, 0.09, -0.06, 0, -0.12]) - 0.04;
    add(smax(p, abs(n - 0.4) - 0.09, 0.07), 3);
    if (v < 0) {
      sink(min(line(ax, v, 0, -0.12, 0, -0.32, 0.02), line(ax, v, 0, -0.32, 0.1, -0.38, 0.02), line(ax, v, 0.1, -0.38, 0.23, -0.31, 0.02)), 0.03, 5, 0.01);
      // The hind leg on one side, the tail on the other.
      const l = v + 1.02 - 1.2 * max(0, -x - 0.26) ** 2; raise(max(l, x + 0.1), 0.05, 0, 0.03); paint(max(abs(l - 0.01) - 0.018, x + 0.2), 5);
      const t = poly(x, v, smokeyTail) - 0.05;
      raise(t, 0.15, 4, 0.14);
      if (t < 0) sink(line(x, v, 0.5, -0.74, 1.0, -0.66, 0.018), 0.03, 4, 0.02);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f2f0ec' } });

// --- Aero Keys: Aerophant V1.3 --------------------------------------------------------------------------
// The scowling elephant again, slimmer: ears flat on the flanks, stub tusks beside a heavy trunk that swings out and ends in a ring.

const aerophantTrunk = [0, 0.0, 0.2, 0.33, 0, -0.24, 0.18, 0.36, 0.08, -0.5, 0.14, 0.33, 0.32, -0.74, 0.14, 0.26, 0.6, -0.78, 0.2, 0.2, 0.88, -0.64, 0.28, 0.15];

model('d0b7a86d', 'Aero Keys', 'Aerophant V1.3', 'body eye tusk hole', { eye: 'tusk', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.12, 1.26, 0.24, 0.14), 0);
  // Ears: long flaps pressed to the flanks, their front edge standing up beside the face.
  const f = poly(v, n, [0.86, 0.3, 0.2, 0.34, -0.4, 0.3, -0.56, 0.1, -0.2, -0.3, 0.7, -0.45]);
  add(smax(f, abs(ax - 0.93 + 0.14 * (z - 0.4)) - 0.07, 0.05), 0);
  if (n > 0) {
    // Forehead: one smooth slab whose lower edge makes the scowl.
    melt(smax(rect(x, v - 0.78, 0.66, 0.36, 0.16), abs(n - 0.2) - 0.16, 0.1), 0.05, 0);
    carve(egg(ax - 0.43, v - 0.36, n - 0.44, 0.24, 0.19, 0.2), 0.05, 0);
    add(egg(ax - 0.43, v - 0.36, n - 0.3, 0.13, 0.12, 0.1), 1);
    melt(tube(ax, v, n, [0.08, 0.42, 0.36, 0.075, 0.3, 0.54, 0.38, 0.075, 0.52, 0.6, 0.34, 0.075, 0.7, 0.46, 0.26, 0.06, 0.7, 0.3, 0.24, 0.045]), 0.03, 0);
    melt(tube(ax, v, n, [0.26, 0.26, 0.3, 0.03, 0.44, 0.2, 0.34, 0.04, 0.64, 0.28, 0.28, 0.03]), 0.03, 0);
    // Trunk: the bridge of the nose, then a fold, then one thick swinging tube with soft rings.
    melt(limb(x, v, n, 0, 0.42, 0.18, 0, 0.14, 0.22, 0.17, 0.27), 0.06, 0);
    if (n < 0.8 && v < 0.35) {
      const t = tube(x, v, n, aerophantTrunk);
      if (t < 0.1) add(t - 0.009 * sin((v - 0.7 * max(0, x)) * 17), 0); else add(t, 0);
    }
    const p = x - 0.96, q = v + 0.57, s = n - 0.36, a = p * 0.5 + q * 0.3 + s * 0.81;
    add(hypot(sqrt(max(0, p * p + q * q + s * s - a * a)) - 0.105, a) - 0.065, 0);
    carve(max(hypot(p, q, s) - 0.075, -a - 0.02), 0.01, 3);
    // Tusks: a blunt tip in a fold of cheek.
    melt(limb(ax, v, n, 0.58, -0.38, 0.22, 0.58, -0.22, 0.3, 0.13, 0.15), 0.06, 0);
    add(egg(ax - 0.58, v + 0.12, n - 0.4, 0.13, 0.17, 0.13), 2);
  }
  return dist();
}, { step: 0.7, defaults: { tusk: '#f0ebe0' } });

// --- Apothecary Caps: Phantom Gateway -------------------------------------------------------------------
// The stone doorway sunk whole into a block of clear resin, with something else waiting behind it on every cap.

model('c614b47c', 'Apothecary Caps', 'Phantom Gateway', 'body stone pool sill', { sill: 'stone' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.0, 1.0), 0);
  if (z > 0.7) {
    const t = z - 1.0; x /= 1.07; const w = (y - 0.05) / 1.07, b = w - 0.1;
    const bow = b > 0 ? hypot(x, b) : abs(x);
    const inner = max(bow - 0.4, -0.46 - w);
    carve(max(inner, -0.05 - t), 0.02, 2);
    // Seven stones round the arch, two down each side, a long sill across the front.
    const s = b > 0 ? atan2(abs(x), b) / 0.449 + 0.5 : b / 0.28, gap = abs(s - round(s)) * 0.22;
    const rough = 0.03 * noise(x * 9, w * 9, 1, 3);
    add(smax(max(abs(bow - 0.5) - 0.12, -0.5 - w), abs(t - 0.0) - 0.09, 0.06) + rough + 0.06 * smooth(0.045, 0, gap), 1);
    add(box(x, w + 0.56, t, 0.63, 0.105, 0.1, 0.05) + rough, 3);
  }
  return dist();
}, { step: 0.7 });

// --- Ato Works: Kaps ------------------------------------------------------------------------------------
// An acorn with a grumpy face, bursting out of the front of its key in a splash.

const kapsTips = [[-1.1, 0.26], [-0.98, 0.68], [-0.72, 0.96], [-0.24, 1.1], [0.24, 1.0], [0.56, 1.04], [0.96, 0.72], [1.08, 0.36], [1.0, -0.02], [0.72, -0.36], [0.26, -0.62], [-0.16, -0.54], [-0.42, -0.58], [-0.78, -0.34], [-1.02, -0.06]];

model('4318ebcb', 'Ato Works', 'Kaps', 'body splash face cap eye nose mark tip', { splash: 'body', face: 'body', cap: 'splash', nose: 'eye', mark: 'eye', tip: 'splash' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.12, 1.16, 0.18, 0.12), 0);
  if (dist() > 0.9) return dist() - 0.7;
  // Folds run down the front from under the splash.
  if (dist() < 0.1 && v < 0.2) swell(0.05 * (sin(x * 17 + 5 * noise(x * 2, v * 2, 1, 4)) - 1) * smooth(0, -0.4, v) * smooth(0.05, 0.35, z));
  if (n > -0.1) {
    add(egg(x, v - 0.22, n - 0.2, 0.96, 0.76, 0.24), 1);
    let near = 9;
    for (const [a, b] of kapsTips) {
      if (a * x + (b - 0.22) * (v - 0.22) < 0.3 || n > 0.9) continue; // only the drops on this side
      melt(limb(x, v, n, a * 0.62, 0.22 + (b - 0.22) * 0.62, 0.22, a, b, 0.38, 0.2, 0.1), 0.18, 1);
      near = min(near, hypot(x - a, v - b));
    }
    if (material() === 1) paint(near - 0.13, 7);
    if (n > 0.2) {
      const f = egg(x, v - 0.16, n - 0.4, 0.79, 0.6, 0.45);
      add(f, 2);
      // The acorn's cup, pulled down like a hat, its rim in scallops.
      const rim = 0.5 + 0.1 * abs(sin(x * 9.4 + 1.57)) + 0.02 * x * x;
      add(smax(egg(x, v - 0.54, n - 0.38, 0.9, 0.35, 0.56), rim - v, 0.03), 3);
      if (v < 0.5) {
        add(egg(ax - 0.38, v - 0.24, n - 0.78, 0.13, 0.1, 0.07), 4);
        add(egg(x - 0.01, v - 0.06, n - 0.85, 0.14, 0.1, 0.07), 5);
        if (f < 0.03) paint(min(line(ax, v, 0.13, 0.38, 0.25, 0.43, 0.022), line(ax, v, 0.44, 0.07, 0.47, -0.07, 0.02), line(ax, v, 0.52, 0.08, 0.54, -0.06, 0.02), line(ax, v, 0.6, 0.09, 0.61, -0.04, 0.02)), 6);
      }
    }
  }
  return dist();
}, { step: 0.62 });

// --- Bad Habit Caps: Mori -------------------------------------------------------------------------------
// A crystal ball in the grip of two skeleton hands, on a square plinth with a rope carved round it.

const moriFinger = (a, top, lean, r = 0.75) => {
  // Four points up the ball: root in the ground, knuckle, joint, tip.
  const p = [];
  for (const [i, e, k] of [[0, -0.95, 0.13], [0.34, -0.3, 0.115], [0.7, 0.2, 0.1], [1, top, 0.075]]) { const c = r * cos(e * (i ? 1 : 0.8)) + 0.1, t = a + lean * i; p.push(c * cos(t), c * sin(t), 1.27 + (r + 0.09) * sin(e), k); }
  return p;
};
const moriHand = [moriFinger(2.3, 0.7, 0.05), moriFinger(2.85, 0.85, 0.04), moriFinger(3.4, 0.8, 0), moriFinger(3.95, 0.62, -0.04), moriFinger(4.4, 0.42, 0.42)];

model('92ee8150', 'Bad Habit Caps', 'Mori', 'body rope ball finger ground', { rope: 'body', ball: 'body', finger: 'body', ground: 'body' }, (x, y, z) => {
  begin();
  const b = box(x, y, z - 0.29, 1.0, 1.0, 0.29, 0.05);
  add(b, 0);
  if (b < 0.1) {
    const side = abs(x) > abs(y), u = side ? y * sign(x) : -x * sign(y);
    carve(max(abs(z - 0.28) - 0.18, 0.9 - max(abs(x), abs(y))), 0.02, 0);
    const p = (u + (z - 0.28) * 0.8) * 3, f = p - round(p);
    add(max(abs(z - 0.28) - 0.17, max(abs(x), abs(y)) - 0.92) - 0.08 * (1 - 5 * f * f) * (1 - ((z - 0.28) / 0.2) ** 2), 1);
    if (z > 0.5) { carve(max(max(abs(x), abs(y)) - 0.86, 0.55 - z), 0.02, 4); if (material() === 4) swell(0.03 * noise(x * 9, y * 9, 1, 5)); }
  }
  const o = ball(x, y, z - 1.27, 0.75);
  add(o, 2);
  if (o < 0.3) {
    // Both hands are the same hand, turned half round.
    const k = x * 0.98 + y * -0.2 > 0 ? -1 : 1, p = x * k, q = y * k;
    for (const f of moriHand) for (let i = 0; i < 12; i += 4) {
      const ex = f[i + 4] - f[i], ey = f[i + 5] - f[i + 1], ez = f[i + 6] - f[i + 2], t = clamp(((p - f[i]) * ex + (q - f[i + 1]) * ey + (z - f[i + 2]) * ez) / (ex * ex + ey * ey + ez * ez));
      // Thin in the middle of each bone, thick at the joints.
      const g = hypot(p - f[i] - ex * t, q - f[i + 1] - ey * t, z - f[i + 2] - ez * t) - lerp(f[i + 3], f[i + 7], t) * (0.68 + 0.44 * (2 * t - 1) ** 2);
      if (g < dist()) add(g, 3);
    }
  } else if (o < dist()) return o - 0.18;
  return dist();
}, { step: 0.6 });

// --- Coconut Keycaps: Melca -----------------------------------------------------------------------------
// A fluffy cat the shape of a loaf, its long coat hanging in lobes over its belly, cheering with both paws.

const melcaLobe = (x, v, c, r, low) => hypot(x - c, min(0, v - low - r)) - r;

model('df770293', 'Coconut Keycaps', 'Melca', 'body low ear inner eye nose muzzle mouth hand foot', { low: 'body', ear: 'body', inner: 'ear', nose: 'eye', muzzle: 'body', hand: 'body', foot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.24, 1.26, 0.3, 0.26), 1);
  if (dist() > 0.5) return dist() - 0.3;
  if (dist() < 0.2) {
    const d = smin(smin(melcaLobe(x, v, -0.5, 0.33, -0.5), melcaLobe(x, v, 0.16, 0.34, -0.7), 0.04), min(melcaLobe(x, v, 0.76, 0.24, -0.46), melcaLobe(x, v, -1.0, 0.16, -0.5)), 0.04);
    raise(smin(d, 0.12 - v, 0.1), 0.075, 0, 0.07);
    if (material() === 0 && dist() < 0.04) swell(0.012 * (noise(x * 24, v * 5, 1, 6) - 0.5));
  }
  if (n > -0.1) {
    const e = poly(ax, v, [0.5, 0.8, 0.86, 0.54, 0.92, 0.98]) - 0.08;
    melt(smax(e, abs(n - 0.26) - 0.16, 0.1), 0.05, 2);
    if (n > 0.2) carve(max(poly(ax, v, [0.63, 0.78, 0.82, 0.66, 0.85, 0.87]), 0.32 - n), 0.05, 3);
    add(egg(ax - 0.92, v - 0.12, n - 0.26, 0.17, 0.2, 0.18), 8);
    if (n > 0.2) {
      add(egg(ax - 0.32, v - 0.31, n - 0.4, 0.1, 0.105, 0.08), 4);
      melt(egg(ax - 0.12, v - 0.04, n - 0.37, 0.17, 0.11, 0.1), 0.03, 6);
      add(egg(x, v + 0.09, n - 0.37, 0.11, 0.1, 0.08), 7);
      add(smax(poly(ax, v, [0, 0.18, 0.06, 0.17, 0.0, 0.08]) - 0.03, abs(n - 0.42) - 0.08, 0.04), 5);
    }
    add(egg((ax - 0.54) * 0.97 - (v + 0.9) * 0.2, v + 0.9, n - 0.24, 0.28, 0.18, 0.2), 9);
  }
  return dist();
}, { step: 0.66, defaults: { eye: '#1c1b20', mouth: '#f08a84' } });

// --- Dreadkeys: Six Feet Under --------------------------------------------------------------------------
// A mummy, dug up too late: spirals for eyes, one of them running, slack wrappings and two fat grubs.

const sixfeetWrap = (x, v) => (v + 0.06 * sin(x * 5) - 0.16 * x - 0.34 * x * x * (x > 0 ? 1.3 : 0.8) + 0.22 * noise(x * 1.9, v * 2.4, 1, 9)) / 0.27;
const sixfeetDrip = [[0.22, 0.46, 0.06, 0.34, 0.36, 0.07], [0.34, 0.36, 0.07, 0.62, 0.36, 0.075], [0.62, 0.36, 0.07, 0.78, 0.48, 0.05], [0.34, 0.36, 0.06, 0.31, 0.1, 0.06], [0.48, 0.34, 0.06, 0.43, -0.2, 0.07], [0.63, 0.34, 0.06, 0.61, 0.08, 0.06]];
const sixfeetGrub = (x, v, n, a, b, c, dx, dv) => { let d = 9; for (let i = 0; i < 5; i++) d = min(d, egg((x - a - dx * i) * 0.92 + (v - b - dv * i) * 0.4 * sign(dx), (v - b - dv * i) * 0.92 - (x - a - dx * i) * 0.4 * sign(dx), n - c, 0.062, 0.115, 0.125) + 0.012 * abs(i - 2)); return d; };

model('60ec77f5', 'Dreadkeys', 'Six Feet Under', 'body under eye drip grub', { drip: 'eye', grub: 'eye', under: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.06, 1.24, 0.34, 0.1), 0);
  if (dist() > 0.26) return dist() - 0.18;
  // Wrappings: each turn laps over the one below.
  if (dist() < 0.1) { const t = sixfeetWrap(x, v), low = v < 0.12 + 0.6 * max(0, x) || x > 0.86 || x < -0.88, f = t - floor(t); swell(low ? 0.045 * f - 0.02 - 0.04 * smooth(0.12, 0, f) + 0.02 * noise(x * 10, v * 16, z * 6, 3) : 0.02 * noise(x * 7, v * 12, 1, 3)); }
  if (n > 0) {
    // The rotten skin that shows between them.
    const gap = min(poly(x, v, [-0.88, 0.92, -0.2, 0.86, -0.2, 0.3, -0.46, 0.12, -0.88, 0.2]), poly(x, v, [0.1, 0.66, 0.4, 0.98, 0.84, 0.84, 0.9, 0.36, 0.72, -0.1, 0.46, -0.4, 0.2, -0.1])) + 0.05 * noise(x * 8, v * 8, 2, 7);
    sink(gap, 0.045, 1, 0.03);
    carve(egg(x + 0.52, v - 0.5, n - 0.38, 0.25, 0.24, 0.24), 0.03, 1);
    carve(egg(x - 0.48, v - 0.56, n - 0.38, 0.28, 0.27, 0.26), 0.03, 1);
    add(max(coil(x + 0.52, v - 0.5, n - 0.24, 0.2, 1.7, 0.05, 0.2), hypot(x + 0.52, v - 0.5) - 0.21), 2);
    add(max(coil(x - 0.48, v - 0.56, n - 0.22, 0.22, 1.7, 0.055, 0.45), hypot(x - 0.48, v - 0.56) - 0.23), 2);
    // Nose: a bare hole beside the strip that crosses the bridge.
    carve(max(poly(x, v, [0.02, 0.36, 0.16, 0.12, 0.06, 0.14, 0.0, 0.1, -0.1, 0.12]), 0.2 - n), 0.02, 1);
    add(smax(line(x, v, 0.14, 0.92, -0.18, 0.3, 0.115), abs(n - 0.37) - 0.05, 0.04) + 0.014 * noise(x * 16, v * 16, 1, 2), 0);
    add(smax(line(x, v, -0.04, 0.98, -0.3, 0.26, 0.05), abs(n - 0.38) - 0.05, 0.04), 0);
    for (const [a, b, r, c, d, s] of sixfeetDrip) melt(limb(x, v, n, a, b, 0.38, c, d, 0.36, r, s), 0.02, 3);
    add(sixfeetGrub(x, v, n, -0.66, 0.86, 0.35, 0.09, 0.04), 4);
    add(sixfeetGrub(x, v, n, 0.62, -0.68, 0.37, 0.075, 0.075), 4);
  }
  return dist();
}, { step: 0.6 });

// --- Emotikeys: Frowny V1.5 -----------------------------------------------------------------------------
// The sad face behind the window, second shape: a smooth pane, a mouth bent down between two rows of teeth and four fingers over each corner of the sill.

model('c7b9b81d', 'Emotikeys', 'Frowny V1.5', 'body rim stitch face teeth mouth lip finger', { rim: 'body', lip: 'face', teeth: 'finger' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.04;
  begin();
  add(cap(x, y, z, 0.76, 0.04, 0, 1.0), 0);
  if (z > 0.6) {
    const o = rect(x, w, 0.62, 0.68, 0.14);
    add(smax(max(o - 0.085, -o), abs(z - 1.0) - 0.05, 0.03), 1);
    carve(max(o, 0.86 - z), 0.02, 3);
    const e = o + 0.055, s = abs(x) / 0.62 > abs(w) / 0.68 ? w : x;
    if (o < 0) {
      const h = z - 0.86;
      melt(egg(x, w - 0.2, h + 0.02, 0.54, 0.5, 0.07), 0.04, 3);
      // Mouth: both lips bow upwards in the middle.
      const m = w + 0.06 + 0.6 * x * x;
      carve(max(abs(m + 0.15) - 0.15, ax - 0.58, 0.0 - h), 0.02, 5);
      melt(egg(x, w + 0.52, h, 0.36, 0.13, 0.09), 0.02, 6);
      const u = every(x, 7, 0.15), c = x - u, k = 0.1 - 0.08 * abs(c);
      add(egg(u, w + 0.08 + 0.6 * c * c, h - 0.04, 0.074, k, 0.07), 4);
      add(egg(u, w + 0.35 + 0.6 * c * c, h - 0.04, 0.074, k, 0.07), 4);
    }
    add(max(abs(e) - 0.03, abs(every(s, 7, 0.17)) - 0.055, abs(z - 0.9) - 0.035), 2);
    if (y < -0.3) add(limb(every(ax - 0.4, 4, 0.125), y, z, 0, -0.58, 1.03, 0, -0.7, 0.99, 0.062, 0.076), 7);
  }
  return dist();
}, { step: 0.72, defaults: { mouth: '#1a191c', teeth: '#f0eee8' } });

// --- LazyCaps: Blind Bob -----------------------------------------------------------------------------------
// A pudgy fellow whose eyes are bandaged shut: strips of cloth wound across the upper half with a row of spiky
// locks hanging over them, a button nose, two fat cheeks and a small round mouth like a whistle.

const BOB_LOCKS = [[-0.8, 0.9, -0.84, 0.76, 0.14], [-0.6, 0.94, -0.56, 0.68, 0.17], [-0.34, 0.97, -0.33, 0.58, 0.18], [-0.08, 0.99, -0.02, 0.63, 0.18], [0.18, 0.98, 0.29, 0.72, 0.17], [0.42, 0.96, 0.6, 0.82, 0.15]];

model('dcf4db63', 'LazyCaps', 'Blind Bob', 'body wrap hair nose cheek mouth hole', { wrap: 'body', hair: 'wrap', nose: 'body', cheek: 'body', mouth: 'body', hole: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.26, 1.16, 0.3, 0.26), 0);
  const skin = dist();
  if (skin > 0.9) return skin - 0.6;
  // Cloth: one strip runs flat to the right, a second one lies over it from the lower left to the top.
  if (v > -0.4 && skin < 0.4) {
    const A = x < -0.05 ? 0.2 + 0.36 * (x + 0.05) : 0.2 + 0.8 * (x + 0.05);
    const p = v - A, q = atan2(v - 0.16, x + 0.5), w = noise(x * 2.5, v * 2.5, n * 2, 3);
    add(smax(skin - 0.075 - 0.022 * sin(q * 30 + 5 * w), max(0.14 + 0.04 * x - v, 0.03 - z), 0.06), 1);
    add(smax(skin - 0.115 - 0.026 * sin(p * 34 + 5 * w), max(-p, 0.03 - z), 0.07), 1);
  }
  if (n > -0.3) {
    if (v > 0.4) for (const [a, b, c, d, e] of BOB_LOCKS) melt(limb(x, v, n, a, b, 0.12, c, d, 0.46, e, 0.035), 0.02, 2);
    melt(egg(ax - 0.51, v + 0.45, n - 0.25, 0.36, 0.36, 0.35), 0.05, 4);
    melt(egg(x, v + 0.76, n - 0.22, 0.27, 0.18, 0.23), 0.1, 0);
    // A short pipe of a mouth, and the nose above it.
    const r = hypot(x, v + 0.41);
    melt(hypot(r - 0.12, n - 0.4) - 0.075, 0.04, 5);
    carve(max(r - 0.09, 0.16 - n), 0.02, 6);
    add(ball(x, v - 0.02, n - 0.46, 0.19), 3);
  }
  return dist();
}, { step: 0.65 });

// --- DCcaps: Tusky -----------------------------------------------------------------------------------------
// An elephant sitting on its own block: a big square head with the ears folded down its sides, two stubby tusks
// and a trunk that swings to the right and shows both nostrils. Four toenails on each foot.

const TUSKY_TRUNK = [0, 0.4, 0.26, 0.42, 0, 0.02, 0.5, 0.36, 0.04, -0.36, 0.62, 0.28, 0.2, -0.64, 0.64, 0.23, 0.42, -0.7, 0.72, 0.18, 0.6, -0.6, 0.82, 0.165];

model('d425c60c', 'DCcaps', 'Tusky', 'body tusk nail eye', { nail: 'tusk', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.72, 0.16, 0, 0.72), 0);
  if (dist() > 0.95) return dist() - 0.75;
  // Head and ears.
  add(box(x, v - 0.44, n + 0.06, 0.76, 0.54, 0.5, 0.26), 0);
  melt(box(ax - 0.97 + 0.25 * v, v - 0.36, n + 0.08 - 0.1 * v, 0.12, 0.6, 0.46, 0.115) * 0.95, 0.03, 0);
  // Forelegs, with a foot at either front corner.
  melt(limb(ax, y, z, 0.62, -0.5, 0.6, 0.68, -0.82, 0.22, 0.24, 0.26), 0.06, 0);
  if (n > -0.2) {
    const b = ax - 0.69;
    add(egg(every(b, 4, 0.125), y + 1.06 - 1.1 * b * b, z - 0.31, 0.074, 0.11, 0.095), 2);
    // Tusks growing out of a cuff.
    melt(egg(ax - 0.66, v - 0.02, n - 0.36, 0.23, 0.17, 0.2), 0.05, 0);
    add(limb(ax, v, n, 0.7, -0.08, 0.46, 0.77, -0.24, 0.6, 0.195, 0.135), 1);
    melt(tube(x, v, n, TUSKY_TRUNK), 0.14, 0);
    // The end of the trunk is cut off flat.
    const p = x - 0.61, q = v + 0.58;
    carve(max(hypot(p, q) - 0.12, 0.93 - n), 0.02, 0);
    carve(max(hypot(abs(p) - 0.055, q) - 0.04, 0.84 - n), 0.01, 3);
    carve(ball(ax - 0.56, v - 0.44, n - 0.47, 0.075), 0.02, 3);
  }
  return dist();
}, { step: 0.7 });

// --- Rubrehose: Acid ‘Yote ---------------------------------------------------------------------------------
// A cartoon coyote on a shaggy block: two tall arched eyes with a squiggle for a pupil, a big nose on a pale
// moustache of a muzzle, a fang hanging from either end of it, and ears standing at the back corners.

model('3cfb5015', 'Rubrehose', 'Acid ‘Yote', 'body ear inner mask eye ink muzzle nose nostril fang', {
  ear: 'body', inner: 'ear', mask: 'body', eye: 'body', ink: 'mask', muzzle: 'mask', nose: 'body', nostril: 'nose', fang: 'muzzle',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.08, 0.2, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.65;
  // Coarse fur: ridges running outwards, ragged at the hem.
  if (dist() < 0.12) swell(0.035 * strands(x, v, 0.0, 34) - 0.01);
  const i = clamp(round(x / 0.14), -6, 6), j = clamp(round(y / 0.14), -6, 6), o = sin(i * 4.1), k = sin(j * 3.7 + 1);
  melt(limb(x - i * 0.14, y, z, 0.02 * k, -0.88, 0.24 + 0.08 * o, 0.04 * o, -1.05, 0.08 + 0.04 * o, 0.09, 0.035), 0.05, 0);
  melt(limb(ax, y - j * 0.14, z, 0.88, 0.02, 0.24 + 0.08 * k, 1.06, 0.04 * k, 0.08 + 0.04 * k, 0.09, 0.035), 0.05, 0);
  if (n > -0.45) {
    for (const [a, b] of [[0.62, 0.5], [0.44, 0.26], [0.26, 0.0]]) add(limb(ax, v, n, 0.72, a, 0.06, 1.02, b, 0.02, 0.17, 0.04), 0);
    // Ears.
    if (v > 0.3) {
      const p = (ax - 0.7) * 0.97 - (v - 0.84) * 0.2, q = (v - 0.84) * 0.97 + (ax - 0.7) * 0.2;
      const e = smax(hypot(p - 0.13, q) - 0.42, hypot(p + 0.13, q) - 0.42, 0.12);
      melt(smax(e, abs(n - 0.02) - 0.13, 0.08), 0.03, 1);
      carve(max(e + 0.09, 0.03 - n), 0.05, 2);
    }
    // Lower jaw.
    melt(egg(x, v + 0.6, n - 0.2, 0.62, 0.24, 0.34), 0.06, 0);
    // Eyes: a slot in an arch.
    add(smax(egg(ax - 0.26, v - 0.36, n - 0.16, 0.275, 0.5, 0.42), n - 0.52, 0.06), 3);
    const s = rect(ax - 0.27, v - 0.38, 0.135, 0.31, 0.13);
    carve(max(s, 0.36 - n), 0.025, 4);
    const w = abs(ax - 0.27 - 0.055 * sin((v - 0.38) * 27 + (x > 0 ? 0 : PI))) - 0.036;
    add(max(w * 0.7, abs(v - 0.38) - 0.27, abs(n - 0.38) - 0.05), 5);
    // Muzzle, frayed at both ends, and the nose on top.
    add(tube(ax, v, n, [0, -0.12, 0.42, 0.24, 0.34, -0.19, 0.4, 0.21, 0.68, -0.18, 0.26, 0.19, 0.86, -0.12, 0.14, 0.15]), 6);
    for (const [a, b] of [[1.08, 0.04], [1.12, -0.16], [1.06, -0.38]]) melt(limb(ax, v, n, 0.8, -0.16, 0.18, a, b, 0.08, 0.13, 0.03), 0.02, 6);
    if (n > 0.2) {
      add(egg(x, v + 0.07, n - 0.65, 0.26, 0.18, 0.17), 7);
      carve(ball(ax - 0.1, v + 0.12, n - 0.82, 0.062), 0.02, 8);
      add(limb(ax, v, n, 0.62, -0.3, 0.42, 0.65, -0.64, 0.44, 0.095, 0.03), 9);
    }
  }
  return dist();
}, { step: 0.6 });

// --- CozCaps: BucketHead -----------------------------------------------------------------------------------
// A tall key wearing a battered bucket: two rounded plates over the top with a barred slit between them, dents
// like rivet holes, and under the front plate a gaping mouth with the lower jaw stuck out.

model('429e2db2', 'CozCaps', 'BucketHead', 'body lid gap jaw tooth dent', { lid: 'body', gap: 'body', jaw: 'body', tooth: 'jaw', dent: 'lid' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.72, 0.1, 0, 1.0), 0);
  if (z > 0.45) {
    // The back plate is a dome, the front one a thick pad that slopes down and juts out over the mouth.
    add(box(x, y - 0.42 + 0.06 * x * x, z - 0.94 + 0.2 * x * x, 0.74, 0.31, 0.46, 0.3), 1);
    const p = (y + 0.38) * 0.95 - (z - 0.92) * 0.31, q = (z - 0.92) * 0.95 + (y + 0.38) * 0.31;
    add(box(x, p, q + 0.08 * x * x, 0.8, 0.49, 0.25, 0.17), 1);
    // The slit, with stubby bars across it.
    carve(max(rect(x, y - 0.13, 0.66, 0.07, 0.03), 0.92 - z), 0.03, 2);
    add(box(every(x, 6, 0.21), y - 0.13, z - 1.0, 0.05, 0.1, 0.13, 0.02), 3);
    if (z > 0.8) {
      const a = hypot(x + 0.44, y + 0.16), b = hypot(x - 0.56, y + 0.36), c = hypot(x + 0.3, y - 0.42), d = hypot(x + 0.12, y - 0.48);
      sink(min(a - 0.105, b - 0.07, abs(c - 0.08) - 0.028, abs(d - 0.08) - 0.028), 0.055, 5, 0.02);
    }
  }
  if (y < -0.4 && z < 0.85) {
    // Mouth and jaw.
    const w = z - 0.5 + 0.12 * x * x;
    carve(box(x, y + 0.92, w, 0.54, 0.3, 0.2, 0.14), 0.05, 2);
    add(smax(egg(x, y + 0.72, z - 0.46, 0.46, 0.42, 0.27), z - 0.5, 0.05), 3);
    const t = y + 0.98 - 0.95 * x * x;
    add(box(every(x, 7, 0.115), t, z - 0.54, 0.046, 0.05, 0.07, 0.02), 4);
  }
  return dist();
}, { step: 0.7 });

// --- Nubbinator: Harder Knock Waz --------------------------------------------------------------------------
// The battered cyclops again, wide awake: an almond eye under a brow that comes to a point, crow's feet on both
// cheeks and a lopsided shout full of blunt teeth with the tongue in the middle.

const HARDER_MOUTH = [-0.52, -0.22, -0.1, -0.12, 0.48, -0.13, 0.62, -0.34, 0.38, -0.7, -0.04, -0.8, -0.4, -0.66];
const HARDER_FEET = [[0.5, 0.1, 0.84, 0.26], [0.5, 0.03, 0.88, 0.09], [0.54, -0.05, 0.86, -0.08]];

model('7b460375', 'Nubbinator', 'Harder Knock Waz', 'body eye iris pupil tooth tongue gap', { eye: 'body', iris: 'eye', pupil: 'iris', tooth: 'body', tongue: 'body', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.08, 0.3, 0.22), 0);
  if (dist() > 0.8) return dist() - 0.55;
  melt(egg(ax - 0.98, v - 0.08, n + 0.02, 0.12, 0.25, 0.16), 0.04, 0);
  if (n > -0.2) {
    // Lumps at the corners and the peak between them.
    melt(egg(ax - 0.66, v - 0.66, n - 0.12, 0.28, 0.22, 0.28), 0.1, 0);
    melt(limb(x, v, n, 0, 0.7, 0.24, 0, 1.08, 0.2, 0.32, 0.075), 0.14, 0);
    // The eye in its lids.
    const w = v - 0.44, a = max(hypot(x, w + 0.25) - 0.47, hypot(x, w - 0.25) - 0.47), r = hypot(x - 0.02, w);
    melt(hypot(max(a - 0.06, -0.02), n - 0.34) - 0.085, 0.09, 0);
    melt(hypot(a - 0.24 - 0.1 * w, n - 0.3) - 0.05 - 0.05 * clamp(w + 0.3), 0.09, 0);
    carve(max(a, 0.12 - n), 0.03, 6);
    add(smax(egg(x, w, n - 0.1, 0.5, 0.34, 0.32), a + 0.035, 0.03), 1);
    if (n > 0.25 && r < 0.3) {
      add(smax(r - 0.165, abs(n - 0.36) - 0.1, 0.03), 2);
      carve(max(abs(r - 0.095) - 0.022, 0.42 - n), 0.015, 6);
      paint(max(r - 0.065, 0.3 - n), 3);
    }
    // Crow's feet.
    if (v < 0.4 && v > -0.2 && ax < 0.9) for (const [p, q, s, t] of HARDER_FEET) sink(line(ax, v, p, q, s, t, 0.03), 0.045, 0, 0.07);
    // The mouth: thick lips, a fold beside them, two rows of teeth and the tongue.
    const d = poly(x, v, HARDER_MOUTH);
    melt(hypot(max(d - 0.07, -0.02), n - 0.32) - 0.085, 0.09, 0);
    if (v < 0) melt(hypot(d - 0.26, n - 0.24) - 0.05, 0.1, 0);
    carve(max(d, 0.1 - n), 0.04, 6);
    if (n > 0 && d < 0.1) {
      const u = x - 0.03;
      add(smax(box(every(u, 6, 0.17), v + 0.215 - 0.05 * u, n - 0.24, 0.077, 0.085, 0.13, 0.045), d - 0.01, 0.02), 4);
      add(smax(box(every(x + 0.04, 4, 0.18), v + 0.64 - 0.12 * x * x, n - 0.22, 0.082, 0.115, 0.13, 0.045), d - 0.01, 0.02), 4);
      add(egg(x - 0.16, v + 0.42, n - 0.3, 0.23, 0.095, 0.15), 5);
    }
  }
  return dist();
}, { step: 0.6 });

// --- IISUDAS STUDIO: RASCAL --------------------------------------------------------------------------------
// A round-cheeked child with a cat-eared beanie pulled low: a turned-up brim, a badge and a button on the crown,
// thick tufts of hair poking out all round, headphones and a bow under the chin. The face is painted on.

const RASCAL_FRINGE = [[-0.62, 0.16, 0.46, -0.72, -0.1, 0.46], [-0.36, 0.18, 0.56, -0.42, -0.1, 0.62], [-0.08, 0.18, 0.6, -0.17, -0.03, 0.67], [0.18, 0.18, 0.6, 0.28, -0.03, 0.66], [0.46, 0.18, 0.54, 0.56, -0.09, 0.58], [-0.5, 0.1, 0.56, -0.62, 0.32, 0.66], [0.1, 0.12, 0.62, 0.24, 0.36, 0.74]];
const RASCAL_LOCKS = [[0.76, 0.1, 0.24, 1.0, -0.06, 0.3], [0.78, -0.1, 0.18, 1.06, -0.32, 0.28], [0.76, -0.32, 0.12, 0.98, -0.6, 0.24]];
const RASCAL_EAR = [0.42, 0.78, 1.0, 0.6, 0.97, 1.12, 0.9, 1.16];

const rascalHead = (mood) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The coat, cut away in front so that the face hangs over it.
  add(smax(cap(x, y, z, 0.92, 0.14, 0, 0.7), n - 0.22, 0.1), 0);
  const hat = box(x, v - 0.46, n + 0.08, 0.9, 0.5, 0.6, 0.42);
  if (min(dist(), hat) > 0.75) return min(dist(), hat) - 0.5;
  add(hat, 2);
  if (dist() < 0.05 && material() === 2 && v > 0.4) sink(abs(every(x, 5, 0.36)) - 0.012, 0.03, 2, 0.04);
  // Cat ears at the back corners.
  if (v > 0.4) {
    const e = poly(ax, v, RASCAL_EAR);
    add(smax(e - 0.03, abs(n + 0.02) - 0.13, 0.07), 4);
    if (n > 0.04) paint(e + 0.07, 5);
  }
  add(egg(x, v + 0.26, n - 0.12, 0.8, 0.68, 0.56), 1);
  const w = v - 0.29 + 0.1 * x * x;
  add(smax(box(x, v - 0.46, n + 0.04, 0.96, 0.9, 0.7, 0.42), abs(w) - 0.13, 0.07), 3);
  // Headphones.
  add(smax(hypot(y - 0.06, z - 0.42) - 0.25, abs(ax - 0.98) - 0.13, 0.04), 9);
  if (n > -0.2) {
    for (const [a, b, c, d, e, f] of RASCAL_FRINGE) add(limb(x, v, n, a, b, c, d, e, f, 0.145, 0.03), 6);
    for (const [a, b, c, d, e, f] of RASCAL_LOCKS) add(limb(ax, v, n, a, b, c, d, e, f, 0.165, 0.035), 6);
    if (n > 0.1 && v > 0.4) {
      raise(disc(x - 0.46, v - 0.73, 0.21), 0.06, 7);
      raise(disc(x - 0.1, v - 0.62, 0.075), 0.06, 8);
    }
    if (v < -0.6) {
      add(egg(ax - 0.17, v + 0.99, n - 0.33, 0.17, 0.09 + 0.06 * clamp(ax * 3), 0.1), 10);
      add(ball(x, v + 0.98, n - 0.4, 0.08), 10);
    }
  }
  // Faces drawn for the five without a name: eyes, mouth, and whatever ran down the cheeks.
  if (mood && n > 0.2 && material() === 1 && dist() < 0.05) {
    const e = disc(ax - 0.44, v + 0.27, 0.2, 0.14), r = hypot(ax - 0.44, v + 0.27);
    if (mood === 2) {
      paint(max(e, v + 0.25), 13); paint(max(disc(ax - 0.44, v + 0.27, 0.12, 0.13), v + 0.25), 12); paint(max(abs(v + 0.24) - 0.022, ax - 0.64, 0.24 - ax), 13);
      paint(line(ax, v, 0, -0.54, 0.13, -0.59, 0.024), 13); paint(disc(ax - 0.5, v + 0.46, 0.13, 0.05), 14);
    } else {
      paint(e, mood === 1 ? 13 : 11); paint(r - 0.115, 12); paint(r - 0.055, 13);
      paint(max(disc(ax - 0.44, v + 0.25, 0.23, 0.17), -disc(ax - 0.44, v + 0.28, 0.2, 0.15), -0.24 - v), 13);
      if (mood === 1) paint(max(disc(x, v + 0.62, 0.34, 0.11), abs(abs(every(x, 6, 0.1)) - 0.02) - 0.024), 11);
      if (mood === 3) {
        paint(max(abs(x + 0.5 + 0.03 * sin(v * 20)) - 0.05, v + 0.2), 14); paint(max(disc(x - 0.5, v + 0.3, 0.26, 0.26), -disc(x - 0.44, v + 0.27, 0.09, 0.09)), 13); paint(max(abs(x - 0.56 - 0.02 * sin(v * 25)) - 0.04, v + 0.4), 13);
        paint(poly(x, v, [-0.04, -0.62, 0.12, -0.5, 0.28, -0.52, 0.16, -0.6]) - 0.015, 13);
      }
      if (mood === 4) { paint(max(abs(v + 0.56) - 0.02, ax - 0.2), 13); paint(max(abs(every(x, 5, 0.08)) - 0.014, abs(v + 0.56) - 0.07), 13); paint(disc(ax - 0.56, v + 0.5, 0.09, 0.1), 14); }
      if (mood === 5) paint(max(0.62 - noise(x * 7 + 5, v * 9 + 5, 2, 7) + 0.5 * max(0, hypot(x * 0.8, v + 0.6) - 0.3), v + 0.4), 14);
    }
  }
  return dist();
};

model('934369b9', 'IISUDAS STUDIO', 'RASCAL', 'body face hat brim ear inner hair badge button cup bow white iris ink stain', {
  hat: 'body', brim: 'hat', ear: 'hat', inner: 'brim', badge: 'brim', button: 'badge', cup: 'badge', bow: 'brim',
}, rascalHead(0), { step: 0.65, shapes: {
  maroon: { map: rascalHead(1), of: (name, at) => at === 4 && name.startsWith('Unnamed') },
  drowsy: { map: rascalHead(2), of: (name, at) => at === 5 && name.startsWith('Unnamed') },
  smeared: { map: rascalHead(3), of: (name, at) => at === 6 && name.startsWith('Unnamed') },
  stitched: { map: rascalHead(4), of: (name, at) => at === 7 && name.startsWith('Unnamed') },
  bitten: { map: rascalHead(5), of: (name, at) => at === 8 && name.startsWith('Unnamed') },
} });

// --- LazyCaps: Wicked Wanda --------------------------------------------------------------------------------
// An old witch in a headscarf: a fringe of hair, one long scowling eyebrow, bulging eyes, a nose like a potato,
// a wart on the chin, and one hand holding up her crystal ball.

const WANDA_FINGERS = [[0.4, -0.62, 0.54, 0.36, -0.4, 0.74], [0.55, -0.76, 0.6, 0.56, -0.6, 0.84], [0.84, -0.74, 0.54, 0.84, -0.57, 0.8], [1.0, -0.46, 0.44, 1.0, -0.18, 0.66]];

model('16cedf05', 'LazyCaps', 'Wicked Wanda', 'body rim skin hair brow eye pupil ball tag', { rim: 'body', skin: 'body', hair: 'body', brow: 'hair', eye: 'skin', pupil: 'eye', ball: 'skin', tag: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, u = x + 0.06;
  begin();
  add(wedge(x, y, z, 0.93, 0.28, 1.12, 0.18, 0.22), 0);
  if (dist() > 0.95) return dist() - 0.7;
  add(box(x - 0.93, v - 0.5, n + 0.02, 0.1, 0.17, 0.16, 0.05), 8);
  if (n > -0.2) {
    const f = disc(u, v - 0.02, 0.78, 0.86);
    melt(hypot(f - 0.05, n - 0.26) - 0.115, 0.08, 1);
    carve(max(f, 0.05 - n), 0.04, 0);
    add(egg(u, v - 0.0, n, 0.78, 0.86, 0.38), 2);
    // Hair, combed forward from under the scarf.
    if (v > 0.2) {
      const h = disc(u, v - 0.02, 0.66, 0.76);
      add(smax(hypot(h, n - 0.3) - 0.115 - 0.03 * noise(atan2(v + 0.2, u) * 9, h * 2, n * 2, 4), 0.36 - v, 0.05), 3);
    }
    melt(egg(x + 0.6, v + 0.22, n - 0.26, 0.2, 0.2, 0.2), 0.08, 2);
    melt(egg(x + 0.1, v + 0.66, n - 0.26, 0.42, 0.3, 0.3), 0.06, 2);
    melt(ball(x - 0.16, v + 0.76, n - 0.5, 0.1), 0.03, 2);
    // Eyes, and one brow over both of them.
    add(ball(abs(x + 0.03) - 0.32, v - 0.12, n - 0.37, 0.195), 5);
    paint(hypot(abs(x + 0.03) - 0.3, v - 0.11, n - 0.57) - 0.085, 6);
    const e = 0.03 * noise(x * 11 + v * 7, v * 3, n * 3, 6) - 0.01;
    add(tube(x, v, n, [-0.64, 0.24, 0.36, 0.05, -0.44, 0.4, 0.46, 0.085, -0.04, 0.31, 0.55, 0.09, 0.3, 0.44, 0.48, 0.09, 0.54, 0.28, 0.38, 0.05]) - e, 4);
    melt(limb(x, v, n, -0.02, 0.24, 0.46, 0, -0.08, 0.52, 0.1, 0.17), 0.04, 2);
    melt(egg(x, v + 0.17, n - 0.54, 0.32, 0.23, 0.24), 0.05, 2);
    // The hand and what it holds.
    if (x > 0 && v < 0.3) {
      add(egg(x - 0.7, v + 0.5, n - 0.32, 0.4, 0.36, 0.32), 2);
      add(ball(x - 0.67, v + 0.2, n - 0.66, 0.31), 7);
      for (const [a, b, c, d, g, h] of WANDA_FINGERS) add(limb(x, v, n, a, b, c, d, g, h, 0.16, 0.125), 2);
    }
  }
  return dist();
}, { step: 0.65 });

// --- KBK-KWK: Death Lives v1 -------------------------------------------------------------------------------
// The first one: a tall plain key boarded up with planks. A skull peers out of the gap between two of them, and
// a strap runs from the front plank down over the edge between two riveted posts.

model('ba20138c', 'KBK-KWK', 'Death Lives v1', 'body face socket', { face: 'body', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), T = 1.14;
  begin();
  add(cap(x, y, z, 0.69, 0.06, 0, T), 0);
  const w = y - 0.04, t = z - T;
  // The strap down the front.
  if (y < -0.2) {
    const front = dist();
    add(smax(max(ax - 0.33, w + 0.36), front - 0.055, 0.05), 0);
    carve(max(abs(ax - 0.355) - 0.02, w + 0.36, -front - 0.05), 0.02, 0);
  }
  if (z > 0.7) {
    const grain = 0.045 * (noise(x * 2, w * 14, 1, 4) - 0.5);
    // Everything between the planks is cut down a step.
    carve(max(rect(x, w - 0.13, 0.63, 0.34, 0.03), -0.1 - t), 0.02, 1);
    carve(max(abs(w + 0.325) - 0.035, ax - 0.7, -0.1 - t), 0.02, 0);
    // Sockets that sag towards the sides, cheekbones, and a nose with two nostrils.
    const r = 0.03 * noise(x * 5, w * 5, 1, 2);
    carve(max(disc(ax - 0.38, w - 0.155 - 0.22 * (ax - 0.38), 0.21, 0.125) - r, -0.28 - t), 0.02, 2);
    melt(egg(x, w - 0.09, t + 0.07, 0.2, 0.14, 0.13), 0.03, 1);
    carve(max(disc((ax - 0.065) + 0.3 * (w - 0.1), w - 0.1, 0.042, 0.07), -0.2 - t), 0.01, 2);
    const plank = (cy, a, h, top) => add(smax(rect(x, w - cy, a, h, 0.04), max(t - top, -0.2 - t), 0.05) - grain, 1);
    plank(0.475, 0.69, 0.105, 0.04);
    plank(-0.17, 0.69, 0.115, 0.06);
    // Rivets in the four corners.
    carve(max(abs(ax - 0.36) - 0.02, 0.58 - w, -0.07 - t), 0.015, 0);
    carve(max(min(hypot(ax - 0.52, w + 0.5), hypot(ax - 0.52, w - 0.635)) - 0.05, -0.12 - t), 0.015, 2);
  }
  return dist();
}, { step: 0.7 });
