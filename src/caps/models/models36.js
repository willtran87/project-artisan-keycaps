// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models35.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- KUG: Space Whale -----------------------------------------------------------------------------
// A whale the shape of a key: warty fingers down the front, a ribbed strap over the back and down
// both flanks, small lidded eyes low on the sides and a ragged star round the blowhole.

const spaceWhaleFingers = [[-0.6, -0.93, 0.03], [-0.37, -0.58, -0.02], [-0.13, -0.21, 0.02], [0.13, 0.19, -0.03], [0.37, 0.57, 0.01], [0.6, 0.92, -0.01]];
const spaceWhaleStar = [-0.58, 0.5, -0.26, 0.56, -0.13, 0.42, 0.02, 0.1, 0.14, 0.42, 0.28, 0.56, 0.58, 0.48, 0.46, 0.74, 0.56, 1.1, 0.16, 0.92, 0, 1.2, -0.16, 0.92, -0.56, 1.1, -0.46, 0.74];

model('337b805b', 'KUG', 'Space Whale', 'body lip finger band star eye', { lip: 'body', finger: 'lip', band: 'body', star: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), hide = cap(x, y, z, 0.76, 0.08, 0, 1.07);
  begin();
  add(hide + 0.12, 2);
  // The hide stops short at the front, in a wavy lip; the strap lies in a groove behind it.
  add(smax(smax(hide, -(y + 0.63 + 0.02 * sin(x * 19)), 0.05), -max(abs(y + 0.31) - 0.125, 0.12 - z), 0.03), 0);
  paint(y + 0.38, 1);
  const p = ax + 1.07 - z;
  add(max(hide + 0.04 - 0.028 * cos(p * 46), abs(y + 0.31) - 0.13, 0.12 - z), 3);
  if (y < -0.4) {
    let f = 9, w = 0;
    for (const [a, b, c] of spaceWhaleFingers) {
      const d = limb(x, y, z, a * 0.98, -0.6, 0.82 + c, b * 0.96, -0.96, 0.16, 0.14, 0.17);
      if (d < f) { f = d; w = c; }
    }
    // Clusters of warts, low on some fingers and halfway up others.
    if (f < 0.06) { const h = 0.24 + (w > 0 ? 0 : 0.26); f -= 0.07 * max(0, cos(x * 38)) * max(0, cos(z * 34)) * smooth(0.28, 0.14, abs(z - h)); }
    add(max(f, -z), 2);
  }
  // Star over the back edge, its middle point hanging down the forehead.
  if (z > 0.6 && y > 0) {
    raise(poly(x, y, spaceWhaleStar), 0.06, 4);
    carve(ball(x, y - 0.74, z - 1.06, 0.15), 0.04, 4);
  }
  if (ax > 0.6 && z < 0.7) {
    add(egg(ax - 0.9, y - 0.16, z - 0.44, 0.13, 0.13, 0.12), 5);
    add(egg(ax - 0.94, y - 0.16, z - 0.21, 0.11, 0.11, 0.1), 5);
    carve(max(min(abs(z - 0.41 + 0.4 * (y - 0.16)), abs(z - 0.18 + 0.4 * (y - 0.16))) - 0.016, 0.93 - ax, abs(y - 0.16) - 0.15), 0.02, 5);
  }
  // A stitched scar near the right edge.
  if (x > 0.3 && z > 0.8 && y > -0.1) sink(min(line(x, y, 0.42, 0.28, 0.66, 0.1, 0.014), line(x, y, 0.44, 0.14, 0.54, 0.28, 0.014), line(x, y, 0.54, 0.07, 0.64, 0.21, 0.014)), 0.04, 0, 0.02);
  return dist();
}, { step: 0.6 });

// --- KUG: The Zaza --------------------------------------------------------------------------------
// A slice with everything: melted cheese hanging over a plain key in one looped drip, crust along the
// back, five slices of sausage and three of mushroom.

const zazaSausage = [[-0.36, -0.4], [-0.46, 0.42], [-0.12, 0.17], [0.24, -0.16], [0.47, 0.22]];
const zazaMushroom = [[-0.52, 0.02, 0.7], [0.12, -0.52, -0.25], [0.17, 0.47, 0.4]];
const zazaCap = (p, q) => max(disc(p, q, 0.2, 0.19), 0.045 - hypot(abs(p) - 0.09, (q + 0.11) * 0.6), -0.13 - q);

model('ce181dea', 'KUG', 'The Zaza', 'body cheese crust sausage mushroom', { cheese: 'body', crust: 'body', sausage: 'cheese', mushroom: 'sausage' }, (x, y, z) => {
  const ax = abs(x), hide = cap(x, y, z, 0.74, 0.07, 0.03, 1.0), front = y < 0 && -y > ax, u = front ? x : y;
  begin();
  add(hide, 0);
  if (z > 0.15 && hide < 0.3) {
    // Hem of the cheese: folds everywhere, one great drip looped round a hole in front.
    const drip = front ? 0.3 * smooth(-0.62, -0.3, x) * smooth(0.72, 0.44, x) + 0.04 * sin(x * 13) : 0.2 * smooth(0.34, 0.08, abs(y - 0.02)) + 0.05 * sin(y * 13);
    const hem = 0.68 - drip, fold = 0.02 * sin(z * 24 + 3 * sin(u * 5)) * smooth(0.98, 0.86, z);
    melt(max(hide - 0.05 - fold - (z > 0.95 ? 0.02 * noise(x * 3, y * 9, 1, 4) : 0), hem - z, y - 0.68), 0.03, 1);
    if (z < 1) melt(max(hypot(max(0, abs(hem + 0.06 - z) - 0.03), max(0, hide + 0.02)) - 0.095, y - 0.68), 0.05, 1);
    if (front) {
      const h = poly(x, z, [-0.26, 0.62, 0.12, 0.66, 0.36, 0.54, 0.24, 0.42, 0.04, 0.35, -0.14, 0.44]);
      if (h < 0.1) { carve(max(h, -0.01 - hide), 0.04, 0); melt(hypot(h - 0.03, hide - 0.05) - 0.045, 0.05, 1); }
    }
    melt(max(hide - 0.05, 0.6 - z, abs(y - 0.86) - 0.13), 0.02, 2);
    if (z > 0.9) {
      for (const [a, b] of zazaSausage) {
        const d = hypot(x - a, y - b);
        if (d < 0.3) { add(smax(d - 0.15, abs(z - 1.05) - 0.055, 0.04), 3); carve(ball(x - a, y - b, z - 1.27, 0.2), 0.03, 3); }
      }
      for (const [a, b, t] of zazaMushroom) {
        const p = (x - a) * cos(t) + (y - b) * sin(t), q = (y - b) * cos(t) - (x - a) * sin(t);
        if (hypot(p, q) < 0.35) add(smax(zazaCap(p, q), abs(z - 1.05) - 0.06, 0.03), 4);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Sludgekidd: Baaaphomet -----------------------------------------------------------------------
// A ram with a third eye: heavy ringed horns curling round the cheeks, two little ones on top, a
// pentagram on the bridge of the nose, a wet split muzzle and a tuft of fleece at each corner.

const baaaHorn = [0.72, 0.62, 0.06, 0.12, 0.92, 0.44, 0.14, 0.17, 1.0, 0.12, 0.22, 0.19, 0.95, -0.18, 0.3, 0.175, 0.8, -0.42, 0.38, 0.14, 0.58, -0.62, 0.42, 0.055];
const baaaStar = (x, v, r, w) => { let d = 9; for (let i = 0; i < 5; i++) { const a = PI / 2 + i * PI * 0.8, b = a + PI * 0.8; d = min(d, line(x, v, r * cos(a), r * sin(a), r * cos(b), r * sin(b), w)); } return d; };
const baaaFill = [0, 1, 0.951, 0.309, 0.588, -0.809, -0.588, -0.809, -0.951, 0.309];
// Inside the star: within the inner five sides, or in one of the points.
const baaaStarFill = (x, v, r) => { let a = -9, b = -9; for (let i = 0; i < 10; i += 2) { const d = x * baaaFill[i] + v * baaaFill[i + 1] - 0.309 * r; if (d > a) { b = a; a = d; } else if (d > b) b = d; } return b; };

model('fb2d2a34', 'Sludgekidd', 'Baaaphomet', 'body head muzzle horn nub fleece third eye slit star rune lid', { lid: 'head', head: 'body', muzzle: 'head', horn: 'head', nub: 'horn', fleece: 'body', eye: 'head', third: 'eye', slit: 'eye', star: 'head', rune: 'star' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.22, 1.02, 0.14, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.75;
  // Fleece in the bottom corners.
  const f = egg(ax - 0.76, v + 0.72, n - 0.1, 0.3, 0.32, 0.24);
  if (f < 0.1) melt(f + 0.02 * sin(ax * 44 + v * 12), 0.06, 5); else add(f, 5);
  if (n > -0.3) {
    // Forehead running down into a long, broad snout.
    melt(egg(x, v - 0.46, n - 0.08, 0.8, 0.56, 0.38), 0.12, 1);
    melt(smax(limb(x, v, n, 0, 0.2, 0.14, 0, -0.46, 0.34, 0.52, 0.36), n - 0.56 + 0.2 * v, 0.14), 0.14, 1);
    // Muzzle, as wide as the snout, nostrils like a V over the split lip.
    melt(egg(x, v + 0.58, n - 0.4, 0.5, 0.31, 0.36), 0.04, 2);
    carve(max(ax - 0.018, abs(v + 0.76) - 0.15, 0.4 - n), 0.05, 2);
    carve(tube(ax, v, n, [0.04, -0.64, 0.78, 0.055, 0.17, -0.54, 0.76, 0.085, 0.29, -0.42, 0.66, 0.05]), 0.03, 8);
    // Side eyes: sleepy almonds between folds of skin that run down towards the nose.
    const p = (ax - 0.5) * 0.95 + (v - 0.26) * 0.3, q = (v - 0.26) * 0.95 - (ax - 0.5) * 0.3, e = disc(p, q, 0.24, 0.17);
    melt(hypot(e, n - 0.42) - 0.065, 0.06, 1);
    melt(tube(ax, v, n, [0.7, 0.02, 0.32, 0.05, 0.46, -0.02, 0.44, 0.06, 0.28, 0.1, 0.5, 0.05]), 0.05, 1);
    melt(tube(ax, v, n, [0.72, -0.14, 0.28, 0.04, 0.5, -0.14, 0.42, 0.055, 0.34, -0.06, 0.5, 0.04]), 0.05, 1);
    carve(egg(p, q, n - 0.54, 0.22, 0.155, 0.2), 0.03, 1);
    add(ball(ax - 0.5, v - 0.26, n - 0.34, 0.15), 7);
    if (n > 0.36) paint(rect(p, q, 0.09, 0.028, 0.02), 8);
    if (n > 0.3 && material() === 1 && dist() < 0.05) paint(max(e - 0.13, abs(p) - 0.2), 11);
    // The third one, a ball in a deep socket at the top, wrinkles sagging below it.
    const t = hypot(x, (v - 0.72) * 1.08);
    melt(hypot(t - 0.25, n - 0.34) - 0.07, 0.08, 1);
    carve(egg(x, v - 0.72, n - 0.48, 0.21, 0.2, 0.24), 0.03, 8);
    add(ball(x, v - 0.72, n - 0.34, 0.17), 6);
    for (const [a, b, c] of [[0.44, 0.44, 0.045], [0.34, 0.33, 0.035]]) melt(tube(ax, v, n, [0, a, 0.46, c, 0.2, a + 0.06, 0.44, c, 0.34, a + 0.18, 0.36, c * 0.6]), 0.04, 1);
    // Pentagram on the bridge of the nose, point down.
    if (hypot(x, v + 0.01) < 0.4 && dist() < 0.05 && (material() === 1 || material() === 11)) {
      paint(baaaStarFill(x, -v - 0.01, 0.35), 9);
      paint(baaaStar(x, -v - 0.01, 0.35, 0.016), 10);
    }
  }
  // Horns: swelling at the rings.
  const h = tube(ax, v, n, baaaHorn);
  if (h < 0.1) { const a = atan2(v - 0.05, ax - 0.4) * 3.1 + 9, s = a - floor(a); add(h + 0.035 * s, 3); } else add(h, 3);
  const k = limb(ax, v, n, 0.4, 0.88, 0.12, 0.54, 1.1, 0.6, 0.15, 0.045);
  add(k < 0.06 ? k - 0.022 * sin(n * 34 + v * 14) : k, 4);
  return dist();
}, { step: 0.55, defaults: { slit: '#17151a' } });

// --- Sludgekidd: Snotskull ------------------------------------------------------------------------
// Half a skull melting off a heap of slime: smooth fat drops between lumps as full of holes as a sponge.

// Everything below the skull, x v n r to x v n r: first the smooth drops, then the sponges.
const snotDrops = [[-0.7, 0.1, 0.06, 0.16, -0.8, -0.56, 0.06, 0.27], [-0.08, -0.36, 0.28, 0.14, -0.1, -0.72, 0.24, 0.25], [0.32, -0.16, 0.3, 0.13, 0.38, -0.66, 0.22, 0.21], [0.84, 0.1, 0.0, 0.16, 0.9, -0.62, -0.04, 0.24], [-0.4, -0.84, 0.04, 0.22, 0.6, -0.88, 0.04, 0.22], [-0.86, -0.8, -0.02, 0.2, 0.86, -0.82, -0.06, 0.2]];
const snotSponges = [[0.03, -0.08, 0.42, 0.18, 0.02, -0.32, 0.42, 0.17], [-0.43, -0.08, 0.24, 0.2, -0.46, -0.72, 0.14, 0.23], [0.63, -0.08, 0.22, 0.18, 0.66, -0.7, 0.1, 0.2]];

model('b3d0f79b', 'Sludgekidd', 'Snotskull', 'body skull socket drop sponge hole base', { skull: 'body', socket: 'body', drop: 'body', sponge: 'drop', hole: 'sponge', base: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.36, 1.04, 0.1, 0.34), 0);
  if (dist() > 0.7) return dist() - 0.55;
  if (dist() < 0.06) swell(0.06 * (noise(x * 4, y * 4, z * 4, 7) - 0.4));
  if (n > -0.5) {
    for (const [a, b, c, r, p, q, s, t] of snotDrops) melt(limb(x, v, n, a, b, c, p, q, s, r, t), 0.04, 3);
    for (const [a, b, c, r, p, q, s, t] of snotSponges) {
      const d = limb(x, v, n, a, b, c, p, q, s, r, t);
      melt(d, 0.04, 4);
      if (d < 0.05 && d > -0.09 && n > c) {
        const row = round(v / 0.13), h = hypot(x - a - ((row & 1) * 0.5 + round((x - a) / 0.15 - (row & 1) * 0.5)) * 0.15, v - row * 0.13);
        carve(max(h - 0.048, -0.07 - d), 0.03, 5);
      }
    }
    // The skull: a dome sitting a little to the right, long sockets, no jaw.
    const u = x - 0.1, edge = 0.0 + 0.09 * sin(u * 7.4 + 1.9) + 0.05 * sin(u * 15);
    const dome = egg(u, v - 0.28, n - 0.04, 0.84, 0.78, 0.5);
    if (dome < 0.3) {
      add(smax(dome, edge - v, 0.1), 1);
      // The bone between the holes runs down in drips.
      melt(limb(x, v, n, -0.05, 0.2, 0.44, -0.12, -0.12, 0.42, 0.075, 0.055), 0.07, 1);
      melt(limb(x, v, n, 0.36, 0.2, 0.42, 0.4, -0.2, 0.38, 0.075, 0.05), 0.07, 1);
      melt(limb(x, v, n, -0.6, 0.1, 0.2, -0.64, -0.14, 0.2, 0.08, 0.05), 0.07, 1);
      const p = x + 0.32 + 0.2 * (v - 0.36), q = x - 0.6 - 0.1 * (v - 0.36), r = x - 0.16;
      for (const d of [disc(p, v - 0.36, 0.18 - 0.05 * (v - 0.36), 0.31), disc(q, v - 0.34, 0.15, 0.28), disc(r, v - 0.26, 0.1 - 0.12 * (v - 0.26), 0.18)]) carve(max(d, 0.12 - n), 0.05, 2);
      // Spikes standing in the sockets.
      melt(limb(x, v, n, -0.3, 0.04, 0.3, -0.26, 0.24, 0.3, 0.055, 0.015), 0.04, 1);
      melt(limb(x, v, n, 0.58, 0.06, 0.26, 0.62, 0.24, 0.24, 0.05, 0.015), 0.04, 1);
    }
  }
  if (z < 0.3 && material() !== 1) paint(z - 0.22 - 0.07 * sin(x * 5 + y * 4), 6);
  return dist();
}, { step: 0.5 });

/// --- Kaphaus: Keyogorath --------------------------------------------------------------------------
// One bulging eye peering out from under a thick smooth cowl that hangs down at both sides, fine gills fanned out
// below it like a moustache in two tiers, and a plain smooth chin along the front.

model('1ec39782', 'Kaphaus', 'Keyogorath', 'body cowl eye fan gill chin', { cowl: 'body', eye: 'body', fan: 'body', gill: 'fan', chin: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, p = x - 0.13;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.0, 0.22, 0.24), 0);
  // Chin, its top edge standing out like a shelf.
  melt(smax(egg(x, v + 1.02, n - 0.1, 1.1, 0.4, 0.24), abs(x) - 0.94, 0.14), 0.12, 5);
  paint(max(v + 0.58, y + 0.6), 5);
  if (n > 0) {
    const q = v - 0.2, a = atan2(p, -q), r = hypot(p, q), aa = abs(a);
    // Outer gills swept to both sides, then the fan straight under the eye.
    if (r < 1.3 && dist() < 0.3) {
      const c = a + 0.15 * sin(r * 4) * sign(a) + 0.12 * noise(x * 5, v * 5, 1, 3), o = smax(r - 0.76 - 0.26 * smooth(0.3, 1.0, aa), (aa - 1.6) * r, 0.1);
      raise(o, 0.1 + 0.02 * cos(c * 38) * smooth(0.35, 0.6, r), 4, 0.17);
      raise(r - 0.55 + 0.17 * smooth(0.7, 1.5, aa), 0.045 + 0.018 * cos(c * 32) * smooth(0.3, 0.42, r), 3, 0.12);
    }
    // The eye, wider than it is tall, with a fold along its lower lid.
    melt(egg(p, q - 0.02, n - 0.26, 0.42, 0.32, 0.27), 0.05, 2);
    sink(max(abs(q + 0.08 - 0.6 * p * p) - 0.018, abs(p) - 0.31), 0.04, 2, 0.02);
  }
  // The cowl: thick, highest over the eye, hanging down at both sides.
  const hem = 0.43 - 0.72 * p * p + 0.16 * smooth(0.55, 1, abs(p)) + 0.03 * sin(p * 7), roof = wedge(x, y, z, 0.9, 0.34, 1.2, 0.5, 0.4);
  if (roof < 0.4) {
    add(smax(roof - 0.02, hem - v, 0.16), 1);
    // A second fold that follows the hem.
    if (dist() < 0.06 && material() === 1) sink(abs(v - hem - 0.2 - 0.06 * abs(p)) - 0.03, 0.045, 1, 0.05);
  }
  return dist();
}, { step: 0.6 });

// --- Kaphaus: Karkinos ----------------------------------------------------------------------------
// A crab with its brain out: ball eyes under a flat brow, two fat claws folded in front of the mouth,
// a row of small legs along each side.

model('51364de7', 'Kaphaus', 'Karkinos', 'body head brain eye eyeR socket claw leg mouth', { head: 'body', brain: 'body', eyeR: 'eye', socket: 'head', claw: 'head', leg: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.08, 0, 0.9), z - 0.5, 0.06), 0);
  // Legs: short ribs, each ending in a knuckle.
  if (ax > 0.65 && y > -0.62) {
    const q = every(y - 0.2, 7, 0.2);
    melt(limb(ax, q, z, 0.93, 0, 0.06, 0.86, 0, 0.4, 0.085, 0.07), 0.03, 7);
  }
  // Head: a wedge with a flat brow and cheeks drawn out into points at the back.
  const head = smax(smax(box(x, y - 0.08, z - 0.66, 0.84 - 0.24 * (z - 0.45), 0.84, 0.4, 0.08), n - 0.42, 0.07), 0.44 - z - 0.16 * (y + 0.7), 0.05);
  add(smax(head, (ax * 0.8 - y * 0.42) - 0.86, 0.06), 1);
  melt(limb(ax, y, z, 0.7, 0.5, 0.56, 0.93, 0.74, 0.56, 0.13, 0.06), 0.06, 1);
  if (y < 0) {
    // Mouth in the shadow under the brow.
    carve(egg(x, y + 0.98, z - 0.3, 0.34, 0.34, 0.24), 0.05, 8);
    // Claws: a fat hand and a hooked finger with a gap between, tips meeting in the middle.
    melt(egg(ax - 0.74, y + 0.72, z - 0.28, 0.3, 0.34, 0.3), 0.05, 6);
    add(tube(ax, y, z, [0.86, -0.72, 0.46, 0.17, 0.62, -0.92, 0.46, 0.14, 0.36, -0.98, 0.4, 0.1, 0.18, -0.95, 0.3, 0.04]), 6);
    add(max(tube(ax, y, z, [0.92, -0.88, 0.18, 0.2, 0.6, -1.03, 0.14, 0.16, 0.22, -1.04, 0.12, 0.07]), -z), 6);
    carve(tube(ax, y, z, [0.98, -1.0, 0.38, 0.02, 0.66, -1.12, 0.32, 0.045, 0.26, -1.09, 0.25, 0.06]), 0.02, 8);
  }
  if (n > 0.1) {
    // Eyes low on the brow, each in a sunken corner.
    carve(max(poly(ax, v, [0.08, -0.4, 0.16, -0.14, 0.42, -0.1, 0.66, -0.4]), 0.3 - n), 0.04, 5);
    add(ball(ax - 0.33, v + 0.28, n - 0.42, 0.15), x < 0 ? 3 : 4);
  }
  // Brain: two halves of fat folds.
  if (z > 0.7) {
    const b = egg(ax + 0.02, y - 0.44, z - 0.98, 0.72, 0.56, 0.46);
    if (b < 0.1) {
      const q = atan2(z - 0.9, y - 0.44) * 0.55;
      add(b + 0.035 - 0.045 * cos(q * 33 + 1.9 * sin(ax * 14 + 2 * sin(q * 9)) + 3 * noise(x * 3, q * 3, 2, 5)) + 0.08 * smooth(0.07, 0, ax), 2);
    } else add(b - 0.03, 2);
  }
  return dist();
}, { step: 0.5 });

// --- TXD: Scaredcrow ------------------------------------------------------------------------------
// Two huge staring eyes and hardly anything else: a thin ridge of a beak falling between hollow
// cheeks and over the edge of the key, scales of feathers on every side.

model('f4ea4e4f', 'TXD', 'Scaredcrow', 'body face eye beak mouth jaw', { face: 'body', eye: 'body', beak: 'body', mouth: 'face', jaw: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.18, 1.1, 0.2, 0.12), 0);
  if (dist() < 0.14 && n < 0.16) swell(0.09 * scales((ax > abs(y) ? y : x) + 5, z + 5, 0.24, 0.2) - 0.05);
  if (n > -0.1) {
    // Rims standing up round the eyes, a notch between the brows.
    const e = disc((ax - 0.47) * 0.99 - (v - 0.4) * 0.12, (v - 0.4) * 0.99 + (ax - 0.47) * 0.12, 0.4, 0.47);
    melt(hypot(e, n - 0.22) - 0.075, 0.08, 0);
    // Cheeks scooped out down to the mouth.
    carve(egg(ax - 0.46, v + 0.3, n - 0.46, 0.5, 0.56, 0.38), 0.1, 1);
    carve(max(e + 0.03, 0.06 - n), 0.05, 2);
    // Eyeballs, faintly ringed.
    add(smax(egg(ax - 0.47, v - 0.4, n - 0.07, 0.42, 0.48, 0.21), e + 0.035, 0.04) - 0.006 * cos(hypot(ax - 0.46, v - 0.42) * 40), 2);
    // Mouth: a slit rising towards the beak, over a thin lower lip.
    melt(limb(ax, v, n, 0.1, -0.88, 0.34, 0.84, -0.98, 0.2, 0.08, 0.07), 0.04, 5);
    carve(limb(ax, v, n, 0.08, -0.74, 0.24, 0.76, -0.84, 0.2, 0.075, 0.045), 0.02, 4);
    // Beak.
    melt(tube(ax * 1.15, v, n, [0, 0.46, 0.24, 0.06, 0, 0.0, 0.36, 0.075, 0, -0.5, 0.52, 0.09, 0, -0.86, 0.56, 0.1, 0, -1.14, 0.4, 0.035]), 0.06, 3);
    melt(limb(ax, v, n, 0, -0.4, 0.36, 0.09, -0.86, 0.38, 0.09, 0.1), 0.06, 3);
  }
  return dist();
}, { step: 0.55 });

// --- TXD: Care Bare v2 ----------------------------------------------------------------------------
// The bear's skull again, thinner this time: tall empty sockets, a snub nose, the upper lip in a wide
// arch over a hanging tongue and strips of hide stretched down the cheeks.

// Half of the upper lip, from under the nose out to the corner of the mouth.
const bareLip = [-1, 0.14, 0.21, 0.12, 0.38, -0.22, 0.6, -0.7, 0.46, -0.76, 0.24, -0.5, 0, -0.46, -1, -0.46];

model('c034aea3', 'TXD', 'Care Bare v2', 'body bear ear eye strip nose tongue lip mouth', { bear: 'body', ear: 'body', eye: 'body', strip: 'bear', nose: 'bear', tongue: 'nose', lip: 'bear', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.06, 0.2, 0.16), 0);
  // Small round ears on the top corners.
  melt(smax(hypot(ax - 0.66, v - 0.92) - 0.21, abs(n - 0.04) - 0.15, 0.12), 0.05, 2);
  carve(egg(ax - 0.65, v - 0.9, n - 0.24, 0.12, 0.12, 0.13), 0.04, 2);
  if (n > -0.1) {
    melt(smax(egg(x, v - 0.3, n - 0.06, 0.92, 0.72, 0.32), -v - 0.1, 0.1), 0.06, 1);
    // Strips running down over the cheeks to a rolled edge along the bottom.
    if (ax > 0.4 && v < 0.2) for (const [a, b, c, r] of [[0.84, 0.88, -0.44, 0.085], [0.65, 0.72, -0.5, 0.075]]) melt(limb(ax, v, n, a, 0.1, 0.2, b, c, 0.24, r, r * 0.8), 0.05, 4);
    melt(tube(ax, v, n, [0.96, -0.44, 0.1, 0.12, 0.78, -0.62, 0.22, 0.13, 0.5, -0.84, 0.26, 0.12, 0, -0.9, 0.28, 0.11]), 0.06, 0);
    // Bridge, and a muzzle spreading into the upper lip.
    melt(limb(x, v, n, 0, 0.56, 0.28, 0, 0.12, 0.42, 0.17, 0.2), 0.1, 1);
    // Tall sockets, wider at the top.
    const s = disc((ax - 0.46) * 0.99 - (v - 0.32) * 0.1, (v - 0.32) * 0.99 + (ax - 0.46) * 0.1, 0.27 + 0.1 * (v - 0.3), 0.36);
    carve(max(s, 0.08 - n), 0.06, 3);
    melt(smax(poly(ax, v, bareLip), n - 0.62 + 0.5 * ax, 0.1), 0.06, 1);
    // Mouth, with the tongue hanging out.
    carve(egg(x, v + 0.62, n - 0.48, 0.34, 0.17, 0.3), 0.04, 8);
    add(egg(x, v + 0.62, n - 0.46, 0.17, 0.115, 0.2), 6);
    melt(tube(ax, v, n, [0, -0.79, 0.42, 0.07, 0.24, -0.8, 0.38, 0.065, 0.44, -0.86, 0.3, 0.04]), 0.03, 7);
    // Nose.
    add(egg(x, v - 0.02, n - 0.62, 0.25, 0.21, 0.21), 5);
    carve(egg(ax - 0.09, v + 0.04, n - 0.82, 0.055, 0.065, 0.1), 0.02, 8);
  }
  return dist();
}, { step: 0.6 });

// --- C.Y.O Keycaps: Blanks ------------------------------------------------------------------------
// A plain key with a scooped top; the casting is the whole point.

model('b3b91e40', 'C.Y.O Keycaps', 'Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.06, 0.06, 0.96), 0);
  return dist();
}, { step: 0.8 });

// --- C.Y.O Keycaps: Packet Pilot v2 ---------------------------------------------------------------
// A pilot with the tongue out: one round head in a helmet of padded tiles that comes down over the ears, a camera
// on the brow, a riveted visor with a notch for the nose, wide thick lips and a pointed tongue.

const pilotVisor = [-1, 0.32, 0.7, 0.34, 0.74, -0.18, 0.48, -0.22, 0.28, -0.13, 0.14, -0.02, -1, 0.0];

model('ab5d5a8c', 'C.Y.O Keycaps', 'Packet Pilot v2', 'body face visor tongue camera lens trim disc hole mouth', { face: 'body', visor: 'body', tongue: 'face', camera: 'body', lens: 'camera', trim: 'body', disc: 'body', hole: 'body', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const h = smax(wedge(x, y, z, 0.97, 0.36, 1.56, 0.4, 0.36), hypot(x * 0.86, y * 0.86, z * 0.6) - 1.04, 0.24);
  begin();
  if (h > 0.6) return h - 0.35;
  // Helmet: g is the distance to the nearest seam between the tiles, over the crown and down the sides.
  let g = 1, m = 0;
  if (h < 0.12) {
    if (v > 0.56) g = min(v - 0.56, abs(ax - 0.34), abs(ax - 0.72), abs(y - 0.18), abs(y - 0.62));
    else if (v > 0.35 && ax < 0.78 && n > 0) { g = min(0.56 - v, v - 0.35, abs(ax - 0.28), abs(ax - 0.54), 0.78 - ax); if (ax < 0.54) m = 6; }
    else g = min(0.56 - v, abs(v - 0.28), abs(v - 0.0), abs(v + 0.28), n > 0 ? abs(ax - 0.73) : abs(y - 0.3));
  }
  add(h - 0.08 * smooth(0.0, 0.08, g) + 0.03, m);
  if (n > 0) {
    // The opening for the face, cheeks and chin filling it.
    carve(max(rect(x, v + 0.82, 0.72, 1.16, 0.12), -h - 0.02), 0.07, 1);
    melt(egg(x, v + 0.6, n - 0.26, 0.52, 0.34, 0.26), 0.16, 1);
    // Visor bent round the face, rivets at the ends.
    add(smax(poly(ax, v, pilotVisor), abs(h) - 0.08, 0.04), 2);
    carve(max(min(hypot(ax - 0.62, v - 0.23), hypot(ax - 0.62, v + 0.05)) - 0.035, -h), 0.02, 8);
    // Nose.
    melt(egg(x, v + 0.21, n - 0.52, 0.17, 0.16, 0.18), 0.05, 1);
    melt(egg(ax - 0.15, v + 0.28, n - 0.46, 0.11, 0.08, 0.11), 0.04, 1);
    // Upper lip in two humps, the mouth open under it, and a tongue over the lower lip.
    carve(egg(x, v + 0.66, n - 0.6, 0.34, 0.13, 0.22), 0.03, 9);
    melt(tube(ax, v, n, [0, -0.51, 0.55, 0.075, 0.15, -0.48, 0.57, 0.095, 0.42, -0.62, 0.44, 0.07]), 0.03, 1);
    melt(tube(ax, v, n, [0.42, -0.65, 0.42, 0.065, 0.28, -0.82, 0.46, 0.085, 0, -0.87, 0.46, 0.085]), 0.03, 1);
    add(tube(x * 0.58, v, n, [0, -0.78, 0.46, 0.13, 0, -0.86, 0.56, 0.14, 0, -1.06, 0.55, 0.05]), 3);
    carve(max(abs(x) - 0.012, abs(v + 0.84) - 0.13, 0.64 - n), 0.03, 3);
  }
  // A screw in each of the upper side tiles, an ear cup behind them.
  if (ax > 0.7 && h < 0.2) {
    if (n > -0.2) carve(max(min(hypot(ax - 0.85, v - 0.42), hypot(ax - 0.86, v - 0.14), hypot(ax - 0.86, v + 0.14)) - 0.045, -h - 0.06), 0.02, 8);
    add(smax(hypot(y - 0.1, z - 0.5) - 0.2, abs(h) - 0.09, 0.05), 7);
    carve(max(hypot(y - 0.1, z - 0.5) - 0.08, -h - 0.02), 0.03, 8);
  }
  // Camera box with its lens.
  add(box(x, v - 0.6, n - 0.27, 0.21, 0.21, 0.24, 0.05), 4);
  carve(max(rect(x, v - 0.62, 0.14, 0.135, 0.02), 0.44 - n), 0.02, 5);
  add(box(x, v - 0.62, n - 0.44, 0.1, 0.095, 0.06, 0.02), 5);
  carve(hypot(x, v - 0.62) - 0.04 + max(0, 0.4 - n), 0.02, 8);
  return dist();
}, { step: 0.55 });

// --- Clack Factory: Ogres -------------------------------------------------------------------------
// Nearly all mouth: crooked tusks top and bottom inside one round, stretched lip, a button of a nose
// and eyes squeezed shut above it, small ears far back.

// Teeth: x, v and radius at the gum, x and v of the tip.
const ogreTeeth = [
  [-0.53, -0.02, 0.075, -0.5, -0.2], [-0.3, 0.12, 0.13, -0.24, -0.32], [-0.06, 0.12, 0.095, -0.06, -0.12], [0.12, 0.12, 0.095, 0.12, -0.13], [0.33, 0.1, 0.12, 0.3, -0.26], [0.54, -0.02, 0.08, 0.53, -0.2],
  [-0.5, -0.48, 0.13, -0.43, -0.04], [-0.26, -0.55, 0.09, -0.23, -0.35], [-0.08, -0.57, 0.09, -0.08, -0.29], [0.1, -0.57, 0.085, 0.1, -0.34], [0.27, -0.55, 0.09, 0.24, -0.27], [0.5, -0.48, 0.13, 0.44, -0.07], [-0.67, -0.4, 0.07, -0.64, -0.16], [0.67, -0.4, 0.07, 0.64, -0.18],
];

model('b7c7cf73', 'Clack Factory', 'Ogres', 'body tooth mouth eye', { tooth: 'body', mouth: 'body', eye: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.32, 1.12, 0.26, 0.28), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // Ears.
  melt(egg(ax - 0.94, v - 0.36, n + 0.12, 0.14, 0.24, 0.13), 0.04, 0);
  carve(egg(ax - 1.0, v - 0.37, n - 0.0, 0.06, 0.14, 0.07), 0.03, 0);
  if (n > 0) {
    // Cheeks and chin.
    melt(egg(ax - 0.5, v - 0.24, n - 0.16, 0.38, 0.3, 0.24), 0.16, 0);
    melt(egg(x, v + 0.84, n - 0.18, 0.6, 0.22, 0.22), 0.14, 0);
    // The mouth: arched above, widest low down, its lips rolled out.
    const m = rect(x, v + 0.22, 0.74 - 0.22 * smooth(-0.3, 0.2, v), 0.42, 0.3) + 0.02 * sin(x * 8);
    melt(hypot(m - 0.04, n - 0.36 + 0.16 * x * x) - (v < -0.3 ? 0.11 : 0.075), 0.07, 0);
    carve(max(m, 0.06 - n), 0.05, 0);
    if (n < 0.24) paint(disc(x, v + 0.2, 0.62, 0.3), 2);
    if (m < 0.1) {
      let t = 9;
      for (const [a, b, r, p, q] of ogreTeeth) t = min(t, limb(x, v, n, a, b, 0.33 - 0.14 * a * a, p, q, 0.42 - 0.14 * p * p, r, r * 0.25));
      add(t, 1);
    }
    // A button of a nose, and folds from it out over the cheeks.
    melt(limb(x, v, n, 0, 0.68, 0.26, 0, 0.48, 0.44, 0.08, 0.15), 0.06, 0);
    melt(egg(ax - 0.15, v - 0.44, n - 0.38, 0.11, 0.09, 0.11), 0.04, 0);
    if (v > 0.2 && v < 0.62 && ax > 0.16 && dist() < 0.05) swell(0.024 * sin((v - 0.55 * ax) * 40) * smooth(0.16, 0.34, ax) * smooth(0.85, 0.5, ax));
    // Eyes squeezed to a line, brow bulging over them.
    melt(tube(ax, v, n, [0, 0.84, 0.2, 0.06, 0.34, 0.8, 0.22, 0.06, 0.7, 0.68, 0.12, 0.05]), 0.08, 0);
    add(limb(ax, v, n, 0.21, 0.63, 0.29, 0.5, 0.6, 0.245, 0.045, 0.035), 3);
  }
  return dist();
}, { step: 0.55 });

// --- Clack Factory: Tri-Color Skulls ----------------------------------------------------------------
// The square-jawed, scowling skull that fills the top of the key, cast in three colors:
// key, skull and eyes. Some keys change color again halfway down.

const triSkullEye = [0.13, 0.06, 0.57, 0.23, 0.57, -0.08, 0.19, -0.17];

const triSkullNose = [0, 0.03, 0.1, -0.16, 0, -0.32, -0.1, -0.16];

model('47271b6f', 'Clack Factory', 'Tri-Color Skulls', 'body skirt skull eye nose', { skirt: 'body', nose: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.75, 0.08, 0.02, 1.04), 0);
  paint(z - 0.52, 1);
  if (z > 0.7) {
    const w = y - 0.04;
    // Forehead, cheekbones and jaw: three blocks, one on top of the other.
    const d = min(rect(x, w - 0.42, 0.47, 0.42, 0.03), rect(x, w + 0.07, 0.72, 0.31, 0.04), rect(x, w + 0.46, 0.4, 0.22, 0.04));
    add(smax(smax(d, cap(x, y, z, 0.77, 0.08, 0, 1.15), 0.05), 0.8 - z, 0.03), 2);
    carve(ball(x, w - 0.58, z - 1.92, 0.88), 0.03, 2);
    // Brows run down to the nose.
    melt(limb(ax, w, z, 0.08, 0.12, 1.12, 0.66, 0.32, 1.11, 0.06, 0.06), 0.06, 2);
    if (z > 0.9) { sink(poly(ax, w, triSkullEye), 0.1, 3, 0.02); sink(poly(x, w, triSkullNose), 0.13, 4, 0.02); }
    // Four teeth hooked over the front edge, the gum scalloped above them.
    if (w < -0.3) {
      const p = ax < 0.19 ? ax - 0.095 : ax - 0.285;
      carve(max(abs(x) - 0.41, w + 0.57 - 5 * p * p, 0.96 - z), 0.02, 4);
      add(tube(p, w, z, [0, -0.62, 1.05, 0.082, 0, -0.72, 1.03, 0.088, 0, -0.76, 0.99, 0.078]), 2);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Just Another Keymaker: MX Blanks ----------------------------------------------------------------
// A plain low key with crisp edges, poured in two colors that meet halfway up.

model('8b32d903', 'Just Another Keymaker', 'MX Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  const t = clamp(z / 0.92), w = y - 0.05 * t, a = abs(x) - 1 + 0.33 * t + 0.1, b = abs(w) - 1 + 0.3 * t + 0.1;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - 0.1) * 0.94, u = min(1, abs(x) / 0.66);
  add(smax(smax(side, z - 0.94 - 0.06 * w + 0.05 * (1 - u * u), 0.09), -z, 0.04), 0);
  paint(0.44 - z, 1);
  return dist();
}, { step: 0.75 });

// --- Just Another Keymaker: Magic Fungkeys -------------------------------------------------------------
// The whole key is a toadstool: a glossy dome wider than the key, with spots cast into it.

const fungkeySpots = [
  [0.08, -0.16, 0.21], [-0.44, 0.14, 0.19], [0.4, 0.34, 0.2], [-0.14, 0.64, 0.17], [-0.4, -0.5, 0.17], [0.62, -0.26, 0.19], [0.24, -0.74, 0.19],
  [-0.92, -0.1, 0.17], [0.72, 0.8, 0.17], [-0.74, 0.68, 0.18], [-0.3, -0.98, 0.15], [0.86, -0.66, 0.15],
];

model('60ec49da', 'Just Another Keymaker', 'Magic Fungkeys', 'body spot', { spot: 'body' }, (x, y, z) => {
  begin();
  add(smax(egg(x, y, z - 0.46, 1.14, 1.14, 1.04), 0.2 - z, 0.22), 0);
  add(limb(x, y, z, 0, 0, 0.12, 0, 0, 0.4, 0.34, 0.34), 0);
  if (dist() < 0.05 && z > 0.3) {
    let d = 9;
    const h = (z - 0.46) * 0.35, k = 1 - h * 0.3;
    for (const s of fungkeySpots) d = min(d, hypot(x * k - s[0], y * k - s[1]) - s[2]);
    paint(d + 0.07 * (noise(x * 4, y * 4, z * 4, 6) - 0.5), 1);
  }
  return dist();
}, { step: 0.8 });

// --- Monstera Keycaps: Mortimer -----------------------------------------------------------------------
// A square little monster sat back on its bottom: horns at the top corners, a lick of hair between them,
// a bald round belly with stub arms either side, and two big feet.

model('c34f8f8f', 'Monstera Keycaps', 'Mortimer', 'body horn fringe eye pupil socket mouth belly hand foot', { horn: 'body', fringe: 'body', pupil: 'eye', socket: 'body', mouth: 'fringe', belly: 'body', hand: 'body', foot: 'fringe' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.12, 1.3, 0.25, 0.14), 0);
  // Horns grow out of the corners; only their tips are colored.
  melt(tube(ax, v, n, [0.66, 0.72, 0.02, 0.2, 0.67, 0.98, 0.1, 0.15, 0.67, 1.33, 0.22, 0.035]), 0.1, 0);
  if (v > 0.9 && ax > 0.4) paint(0.94 - v, 1);
  if (n > 0) {
    // Hair: half a moon hanging over the edge.
    const h = smax(disc(x, v - 0.98, 0.47, 0.42), v - 0.98, 0.05);
    if (h < 0.2) add(smax(h, n - 0.36, 0.08), 2);
    // Paunch, and the cheeks above it.
    melt(egg(x, v + 0.42, n - 0.16, 0.68, 0.5, 0.36), 0.12, 0);
    if (dist() < 0.06) paint(disc(x, v + 0.38, 0.5, 0.37), 7);
    if (dist() < 0.06) paint(disc(ax - 0.38, v - 0.36, 0.28, 0.27), 5);
    add(egg(ax - 0.37, v - 0.36, n - 0.24, 0.185, 0.19, 0.13), 3);
    if (material() === 3) paint(disc(ax - 0.33, v - 0.42, 0.062), 4);
    add(limb(ax, v, n, 0, 0.09, 0.33, 0.17, 0.065, 0.3, 0.05, 0.04), 6);
    melt(limb(ax, v, n, 0.6, 0.04, 0.24, 0.76, -0.13, 0.25, 0.09, 0.1), 0.05, 0);
    if (ax > 0.62) paint(max(hypot(ax - 0.78, v + 0.14) - 0.19, 0.2 - n), 8);
    add(limb(ax, v, n, 0.74, -0.62, 0.25, 0.62, -0.8, 0.28, 0.14, 0.175), 9);
  }
  return dist();
}, { step: 0.65 });

// --- Monstera Keycaps: Oakin ------------------------------------------------------------------------------
// A toad that is part oak: a domed, warty head as big as the key, staring eyes in rings of ruffled bark, a
// leaf between them, a wide sour mouth and two fists gripping the front corners.

const oakinLeaf = [
  [0, 0.16, 0.02, 0.6, 0.06], [0.02, 0.6, 0.12, 0.9, 0.085], [0, 0.26, -0.13, 0.4, 0.05], [0, 0.26, 0.14, 0.38, 0.05],
  [0.01, 0.42, -0.21, 0.62, 0.06], [0.01, 0.42, 0.22, 0.58, 0.055], [0.02, 0.6, -0.17, 0.86, 0.075], [-0.17, 0.86, -0.27, 0.82, 0.05], [0.12, 0.9, 0.24, 0.84, 0.055],
];

model('ae6769d2', 'Monstera Keycaps', 'Oakin', 'body brow leaf tail eye mark hand jaw wart nose', { brow: 'body', leaf: 'brow', tail: 'brow', mark: 'body', hand: 'body', jaw: 'body', wart: 'mark', nose: 'wart' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const dome = v > 0.1 ? disc(x, v - 0.1, 1.03, 1.0) : ax - 1.03;
  add(smax(wedge(x, y, z, 0.96, 0.3, 1.3, 0.3, 0.3), dome, 0.16), 0);
  if (dist() > 0.5) return dist() - 0.22;
  if (dist() < 0.1 && v > 0.5) swell(0.05 * noise(x * 7, v * 7, n * 7, 3) - 0.02);
  if (n > -0.35) {
    // Under the jaw the block steps back, dark between the fists.
    carve(max(v + 0.6 + 0.1 * ax, 0.02 - n), 0.05, 0);
    melt(egg(x, v + 0.42, n - 0.04, 0.95, 0.36, 0.54), 0.06, 7);
    melt(egg(x, v + 0.06, n - 0.3, 0.42, 0.24, 0.2), 0.14, 0);
    // Ruffles round each eye: over the top as a brow, under it as a tail.
    const p = ax - 0.5, q = v - 0.2, r = hypot(p, q * 1.08), a = atan2(q, p);
    const fold = 0.5 + 0.5 * cos(a * 12 + r * 5), up = smooth(-0.35, 0.05, a) * smooth(2.8, 2.4, a);
    const base = 0.32 - 0.42 * max(0, ax - 0.62);
    if (up > 0) melt(hypot(max(0, abs(r - 0.43) - 0.06), n - base) - 0.1 * up - 0.04 * fold, 0.03, 1);
    carve(egg(p, q, n - 0.44, 0.31, 0.29, 0.26), 0.04, 0);
    const tail = tube(ax, v, n, [0.98, -0.02, 0.08, 0.1, 0.84, -0.18, 0.24, 0.125, 0.56, -0.2, 0.38, 0.105, 0.26, -0.09, 0.45, 0.06]);
    add(tail, 3);
    add(egg(p, q, n - 0.24, 0.235, 0.22, 0.2), 4);
    // The leaf: a stem with curled lobes on both sides.
    if (ax < 0.42 && v > 0) { let d = 9; for (const l of oakinLeaf) { const e = line(x, v, l[0], l[1], l[2], l[3], l[4]); d = min(d, e); } add(smax(d, abs(n - 0.4 + 0.12 * max(0, v - 0.5)) - 0.09 - 0.5 * max(0, min(0.08, -d)), 0.05), 2); }
    // Mouth, its corners turned down; one wart below the lip.
    if (n > 0.1) {
      sink(min(line(ax, v, 0.08, -0.17, 0.44, -0.31, 0.022), line(ax, v, 0.44, -0.31, 0.8, -0.34, 0.022)), 0.045, 0, 0.05);
      carve(egg(x, v + 0.14, n - 0.54, 0.1, 0.055, 0.1), 0.03, 0);
      add(egg(x, v + 0.14, n - 0.47, 0.075, 0.06, 0.07), 9);
      add(egg(x - 0.32, v + 0.4, n - 0.53, 0.08, 0.09, 0.07), 8);
      add(limb(ax, v, n, 0.8, -0.2, 0.36, 0.92, -0.08, 0.24, 0.08, 0.085), 5);
    }
    // Fists with three grooves between the fingers.
    const f = box(ax - 0.83, v + 0.69, n - 0.14, 0.22, 0.29, 0.26, 0.16);
    if (f < 0.12) add(f + 0.05 * smooth(0.5, 0.05, abs(sin((ax - 0.61) * 21.4))) * smooth(-0.8, -0.6, v), 6);
    else add(f, 6);
  }
  return dist();
}, { step: 0.6 });

// --- Hellbent Caps: golden boy v3 -----------------------------------------------------------------------------
// The golden boy flattened into a square key: tall oval eyes, a button nose, a grin stretched between two
// round cheeks, and the quiff combed over to its point.

model('a069e2f0', 'Hellbent Caps', 'golden boy v3', 'body hair eye pupil nose cheek crease', { hair: 'body', eye: 'body', pupil: 'eye', nose: 'body', cheek: 'body', crease: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.2, 1.24, 0.27, 0.22), 0);
  if (n > 0) {
    melt(egg(x, v + 0.3, n - 0.06, 0.88, 0.62, 0.34), 0.16, 0);
    melt(egg(x, v + 0.72, n - 0.2, 0.44, 0.13, 0.18), 0.08, 0);
    // Cheeks like marbles and the mouth strung between them.
    melt(egg(ax - 0.59, v + 0.43, n - 0.27, 0.27, 0.26, 0.25), 0.04, 5);
    sink(min(line(ax, v, 0, -0.54, 0.24, -0.51, 0.026), line(ax, v, 0.24, -0.51, 0.42, -0.42, 0.026)), 0.07, 6, 0.03);
    melt(egg(x, v + 0.23, n - 0.45, 0.16, 0.13, 0.14), 0.03, 4);
    // Eyes stand tall, leaning a little towards each other.
    const e = rect(ax - 0.37 - 0.08 * (v - 0.17), v - 0.17, 0.165, 0.27, 0.15);
    raise(e, 0.05, 2, 0.05);
    if (material() === 2) paint(hypot(ax - 0.33, v - 0.12) - 0.09, 3);
  }
  // Hair: a cap over the top, down past the temples, and the wave that ends in a point.
  if (v > 0.1) {
    const f = 0.7 - 0.36 * x * x;
    const top = smax(wedge(x, y, z, 0.98, 0.2, 1.29, 0.34, 0.2), f - v, 0.08);
    const wave = tube(x, v, n, [0.92, 0.52, 0.08, 0.13, 0.62, 0.78, 0.22, 0.15, 0.16, 0.84, 0.3, 0.18, -0.22, 0.88, 0.32, 0.24, -0.4, 1.12, 0.3, 0.18, -0.46, 1.36, 0.28, 0.05]);
    add(smin(top, wave, 0.1), 1);
  }
  return dist();
}, { step: 0.65 });

// --- Hellbent Caps: dancin’ daisy --------------------------------------------------------------------------------
// A daisy with a rubber-hose face, leaning out of a plain key. Eight fat petals; the arms come round the sides
// and end in a pair of gloves under its chin.

model('88efa7ef', 'Hellbent Caps', 'dancin’ daisy', 'body petal face eye pupil mouth hand', { petal: 'eye', mouth: 'eye', hand: 'petal' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.08, 1.16, 0.14, 0.1), 0);
  if (n > -0.2) {
    // Sleeves.
    melt(tube(ax, v, n, [0.74, 0.1, 0.16, 0.1, 0.86, -0.3, 0.16, 0.11, 0.84, -0.66, 0.16, 0.11, 0.62, -0.84, 0.18, 0.1]), 0.05, 0);
    // Gloves: a palm and three fingers that meet in the middle.
    add(egg(ax - 0.56, v + 0.86, n - 0.28, 0.2, 0.17, 0.17), 6);
    const k = clamp(round((v + 0.86) / 0.13), -1, 1) * 0.13;
    add(limb(ax, v + 0.86 - k, n, 0.44, 0, 0.32, 0.17 + abs(k) * 0.6, 0.02, 0.32, 0.07, 0.065), 6);
    add(limb(ax, v, n, 0.62, -0.76, 0.38, 0.56, -0.58, 0.4, 0.075, 0.065), 6);
  }
  if (n > 0) {
    const w = v - 0.28, r = hypot(x, w), s = PI / 4;
    let a = atan2(w, x) - s / 2;
    a -= s * round(a / s);
    const p = r * cos(a), q = r * sin(a);
    const leaf = egg(p - 0.75, q, n - 0.4, 0.34, 0.255, 0.14);
    add(smin(leaf, ball(p - 0.88, q, n - 0.38, 0.17), 0.1), 1);
    // Three pleats where each petal goes in under the face.
    if (leaf < 0.05 && p < 0.86) carve(limb(abs(q), p, n, 0.05, 0.5, 0.56, 0.095, 0.82, 0.55, 0.045, 0.02), 0.015, 1);
    add(smax(egg(x, w, n - 0.5, 0.57, 0.57, 0.28), 0.4 - n, 0.06), 2);
    if (dist() < 0.05 && n > 0.5) {
      const u = ax - 0.16 - 0.03 * (w - 0.1);
      sink(disc(u, w - 0.13, 0.14, 0.2), 0.04, 3, 0.03);
      if (material() === 3) paint(disc(ax - 0.12, w - 0.12, 0.07, 0.085), 4);
      sink(rect(x, w + 0.23 - 0.8 * x * x, 0.27, 0.075, 0.06), 0.045, 5, 0.03);
    }
  }
  return dist();
}, { step: 0.65 });

// --- LazyCaps: Lazy Blanks (SA Blank) ---------------------------------------------------------------------------------
// A tall SA key with the maker's sign on its front: a figure lounging against a square crate.

const lazyBlankBody = [-0.92, 0.39, -0.92, 0.29, -0.58, 0.27, -0.32, 0.31, -0.1, 0.44, 0.02, 0.66, 0.0, 0.86, -0.22, 0.74, -0.17, 0.6, -0.36, 0.47, -0.51, 0.63, -0.68, 0.45, -0.72, 0.4];

const lazyBlankMark = [[0.42, 0.86, 0.22, 0.67], [0.22, 0.67, 0.42, 0.48], [0.4, 0.67, 0.58, 0.67], [0.58, 0.67, 0.58, 0.82]];

model('6474cbb4', 'LazyCaps', 'Lazy Blanks (SA Blank)', 'body top figure crate', { top: 'body', figure: 'body', crate: 'figure' }, (x, y, z) => {
  begin();
  // The sides of an SA key bow outwards on their way up.
  const t = clamp(z / 1.34), q = t - 0.32 * t * (1 - t), w = y - 0.04 * t;
  const a = abs(x) - 1 + 0.36 * q + 0.14, b = abs(w) - 1 + 0.36 * q + 0.14;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - 0.14) * 0.94;
  add(smax(smax(side, z - 1.34 + 0.1 * (1 - min(1, hypot(x, w) / 0.7) ** 2), 0.12), -z, 0.04), 0);
  paint(1.2 - z, 1);
  if (y < -0.4 && z < 1.2 && dist() < 0.2) {
    const h = z * 1.04;
    const f = min(poly(x, h, lazyBlankBody), disc(x + 0.15, h - 0.86, 0.15), line(x, h, -0.18, 0.62, -0.57, 0.78, 0.05), disc(x + 0.58, h - 0.78, 0.075));
    const c = rect(x - 0.4, h - 0.67, 0.35, 0.33, 0.03);
    raise(f, 0.075, 2, 0.04);
    raise(c, 0.085, 3, 0.05);
    if (c < -0.05) {
      let m = 9; for (const l of lazyBlankMark) m = min(m, line(x, h, l[0], l[1], l[2], l[3], 0.045));
      sink(max(c + 0.06, -m), 0.05, 3, 0.03);
    }
  }
  return dist();
}, { step: 0.7 });

// --- LazyCaps: Lazy Daze -----------------------------------------------------------------------------------------------
// Flat on its back on a small hill with a flower at three corners: round belly up, feet towards you, head hanging
// off the far side.

const lazyDazeFlowers = [[-0.68, -0.62], [0.68, -0.5], [-0.62, 0.72]];

model('4d3bb483', 'LazyCaps', 'Lazy Daze', 'body figure belly foot eye pupil flower core', { belly: 'figure', foot: 'figure', pupil: 'eye', core: 'flower' }, (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.66, 0.34, 0, 0.92), egg(x, y, z, 1.5, 1.5, 0.92), 0.12), 0);
  // Grass, brushed downhill.
  if (dist() < 0.05) swell(0.02 * smooth(0.6, 1, hypot(x, y)) * (noise(atan2(y, x) * 9, hypot(x, y) * 2, z * 2, 2) - 0.5));
  if (z > 0.4) {
    for (const [a, b] of lazyDazeFlowers) {
      const p = x - a, q = y - b, r = hypot(p, q);
      if (r > 0.45) continue;
      const g = 0.62 - 0.12 * (abs(x) + abs(y) - 1.2) - 0.5 * (p * sign(a) + q * sign(b)) * 0.5;
      let t = atan2(q, p);
      t -= (2 * PI / 7) * round(t / (2 * PI / 7));
      add(egg(r * cos(t) - 0.16, r * sin(t), z - g, 0.13, 0.098, 0.1), 6);
      add(egg(p, q, z - g - 0.07, 0.09, 0.09, 0.075), 7);
    }
    // The sleeper lies slantwise: q runs from its feet to its head.
    const X = x + 0.06, Y = y - 0.1, q = X * 0.46 + Y * 0.888, p = X * 0.888 - Y * 0.46, ap = abs(p);
    add(egg(p, q + 0.02, z - 1.03, 0.38, 0.38, 0.33), 1);
    if (material() === 1) paint(disc(p, q + 0.02, 0.31, 0.33), 2);
    melt(limb(ap, q, z, 0.18, -0.26, 0.95, 0.25, -0.52, 0.9, 0.18, 0.225), 0.03, 1);
    if (material() === 1 && q < -0.56) paint(-1, 3);
    melt(limb(ap, q, z, 0.28, 0.32, 0.98, 0.54, 0.18, 0.88, 0.15, 0.185), 0.04, 1);
    add(egg(p, q - 0.68, z - 1.03, 0.42, 0.36, 0.34), 1);
    add(ball(ap - 0.27, q - 0.84, z - 1.2, 0.12), 4);
    if (material() === 4) paint(ball(ap - 0.31, q - 0.84, z - 1.32, 0.075), 5);
    // Navel, drawn as a curl.
    const c = hypot(p, q + 0.03);
    if (c < 0.14 && z > 1.2) sink(abs(c - 0.075) - 0.016, 0.03, 2, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- Sonder Caps: The Alchemist ---------------------------------------------------------------------------------------------
// An old man in a hood, all eyes and nose. The moustache parts under the nose, sweeps down to both corners and covers
// everything below in combed beard.

model('3e3d3c09', 'Sonder Caps', 'The Alchemist', 'body lining face eye pupil beard', { lining: 'body', pupil: 'eye', beard: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const arch = v > 0 ? disc(x, v, 0.98, 1.0) : ax - 0.98 - 0.04 * v;
  add(smax(wedge(x, y, z, 0.9, 0.22, 1.36, 0.36, 0.18), arch, 0.14), 0);
  if (n > 0) {
    // The mouth of the hood, then the face set back inside it.
    const m = v > 0.05 ? disc(x, v - 0.05, 0.7, 0.72) : ax - 0.7 - 0.12 * (0.05 - v);
    carve(max(m, 0.12 - n), 0.05, 1);
    add(egg(x, v - 0.06, n + 0.02, 0.68, 0.8, 0.46), 2);
    if (v > -0.3) {
      carve(egg(ax - 0.27, v - 0.27, n - 0.54, 0.2, 0.19, 0.16), 0.08, 2);
      melt(egg(ax - 0.48, v + 0.06, n - 0.3, 0.16, 0.16, 0.14), 0.08, 2);
      melt(limb(x, v, n, 0, 0.34, 0.42, 0, 0.04, 0.63, 0.06, 0.145), 0.08, 2);
      melt(egg(ax - 0.12, v - 0.01, n - 0.54, 0.09, 0.075, 0.09), 0.03, 2);
      add(ball(ax - 0.265, v - 0.28, n - 0.41, 0.16), 3);
      if (material() === 3) paint(hypot(ax - 0.25, v - 0.27) - 0.062, 4);
    }
    // Beard first, falling straight; then the two halves of the moustache over it.
    if (v < 0.1) {
      const a = atan2(x, 0.35 - v), g = sin(a * 40 + 5 * noise(x * 3, v * 3, 1, 4));
      add(smax(smin(egg(x, v + 0.62, n - 0.14, 0.92, 0.5, 0.42), box(x, v + 0.74, n - 0.1, 0.9, 0.3, 0.26, 0.16), 0.1), v + 0.27 + 0.5 * x * x, 0.05) + (dist() < 0.4 ? 0.022 * g : 0), 5);
      const b = tube(ax, v, n, [0.05, -0.18, 0.58, 0.1, 0.24, -0.2, 0.58, 0.16, 0.5, -0.31, 0.52, 0.18, 0.74, -0.5, 0.42, 0.16, 0.9, -0.7, 0.32, 0.12, 0.98, -0.9, 0.22, 0.06]);
      add(b + (b < 0.08 ? 0.024 * sin((v + 0.12 * ax + 0.72 * ax * ax) * 40 + 3 * noise(x * 3, v * 3, n * 3, 5)) : 0), 5);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Sonder Caps: Bird Brainz ------------------------------------------------------------------------------------------------
// A crow's head on a square block of feathers. The beak starts between the eyes, spreads to both front corners and juts
// out over the front edge; the eyes bulge on either side of it, in bare skin.

model('c7337e21', 'Sonder Caps', 'Bird Brainz', 'body skin stripe eye pupil beak gape', { skin: 'body', stripe: 'body', pupil: 'eye', gape: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.08, 1.16, 0.2, 0.12), 0);
  // Feathers in rows, laid back from the face.
  if (dist() < 0.09) {
    const f = z > 0.96 || n > 0.1 ? scales(x + 3, 3 - y, 0.24, 0.2) : scales(z + 3, 3 - y, 0.24, 0.2);
    swell(0.07 * f - 0.04);
    if (n < 0.2 && ax > 0.6) paint(abs(z - 0.62 - 0.1 * y) - 0.2, 2);
  }
  if (n > -0.4) {
    // Bare skin: a pillow round each eye, joined over the bridge.
    melt(egg(ax - 0.56, v - 0.44, n - 0.12, 0.4, 0.38, 0.28), 0.08, 1);
    melt(limb(x, v, n, -0.4, 0.52, 0.22, 0.4, 0.52, 0.22, 0.2, 0.2), 0.1, 1);
    add(ball(ax - 0.57, v - 0.46, n - 0.26, 0.255), 3);
    if (material() === 3) paint(hypot(ax - 0.55, v - 0.45) - 0.105, 4);
    // Beak: width and ridge both grow towards the tip, and the lip curves back from it to the corners.
    const t = clamp((0.38 - v) / 1.5), w = min(0.2 + 1.15 * t, 0.97), g = 0.4 + 2 * t - 1.82 * t * t, k = min(1.5, ax / w);
    const side = max((n - 0.08 - (g - 0.08) * (1 - k ** 1.7)) * 0.62, (ax - w - 0.02) * 0.7);
    const top = smax(smax(side, v - 0.38, 0.06), (-y - max(1.21 - 0.75 * ax, 0.98)) * 0.8, 0.05);
    // Below the lip the mouth is set back under the tip.
    add(max(side + 0.05, v + 0.1, -y - 0.97 + 0.1 * ax * ax), 6);
    add(smax(top, (0.3 + ax - 1.4 * ax * ax - z) * 0.7, 0.04), 5);
    carve(egg(ax - 0.09, v - 0.14, n - 0.62, 0.035, 0.06, 0.06), 0.02, 5);
  }
  return max(dist(), -z);
}, { step: 0.55 });

// --- TinyMakesThings: Tux ------------------------------------------------------------------------
// A little penguin sitting on a soft square key: beads for eyes, a bow tie, a round belly and two big feet.

const tuxBow = [0, 0.05, 0.28, 0.14, 0.31, 0.11, 0.28, 0, 0.31, -0.11, 0.28, -0.14, 0, -0.05];

model('8683551d', 'TinyMakesThings', 'Tux', 'body belly beak foot bow eye wing', { belly: 'body', foot: 'beak', wing: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.89, 0.18, -0.04, 1.0), box(x, y, z - 0.2, 1, 1, 0.9, 0.24), 0.05), 0);
  if (z > 0.6 && dist() < 0.4) {
    const t = z - 1.02;
    // Flippers pressed against the sides: pointed at the shoulder, round at the tip.
    melt(tube(ax, y, z, [0.68, 0.34, 0.99, 0.03, 0.76, 0.12, 0.96, 0.13, 0.79, -0.06, 0.93, 0.145, 0.75, -0.2, 0.96, 0.05]), 0.02, 6);
    // The belly, a dome cut straight at the seat.
    add(smax(egg(x, y + 0.34, t - 0.02, 0.54, 0.5, 0.12), -0.76 - y, 0.05), 1);
    add(egg(ax - 0.41, y - 0.55, t, 0.1, 0.1, 0.085), 5);
    add(egg(x, y - 0.4, t - 0.02, 0.24, 0.135, 0.14), 2);
    add(smax(poly(ax, y - 0.1, tuxBow), abs(t - 0.05) - 0.1, 0.05), 4);
    add(egg(x, y - 0.1, t - 0.08, 0.09, 0.095, 0.09), 4);
    // Feet like pebbles, toes turned out and up.
    const u = ax - 0.55, w = y + 0.56, p = u * 0.88 - w * 0.47, q = w * 0.88 + u * 0.47;
    add(egg(p, q, t - 0.06, 0.24 + 0.05 * q, 0.29, 0.18), 3);
  }
  return dist();
}, { step: 0.7 });

// --- TinyMakesThings: Korby ----------------------------------------------------------------------
// A square puffball drawing breath: most of the key is a round open mouth, with stub arms at the
// shoulders and two feet on the front corners.

model('b25afd8', 'TinyMakesThings', 'Korby', 'body mouth eye foot arm', { mouth: 'body', arm: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.88, 0.26, -0.05, 1.06), box(x, y, z - 0.3, 1.0, 1.0, 0.9, 0.3), 0.05), 0);
  // Feet leaning against the front corners.
  const u = ax - 0.7, w = y + 0.74, p = (u + w) * 0.707, q = (u - w) * 0.707, h = z - 0.9;
  add(egg(p, q * 0.6 + h * 0.8, h * 0.6 - q * 0.8, 0.43, 0.27 + 0.14 * p, 0.17), 3);
  if (z > 0.4 && dist() < 0.4) {
    const t = z - 1.1;
    melt(egg(ax - 0.9, y - 0.42, z - 0.92, 0.17, 0.16, 0.16), 0.06, 4);
    // The mouth: a deep bowl with a soft lip.
    const m = disc(x, y + 0.35, 0.6, 0.48);
    melt(max(hypot(m, t + 0.03) - 0.07, 0), 0.12, 0);
    carve(egg(x, y + 0.35, t - 0.12, 0.64, 0.52, 0.6), 0.1, 1);
    add(egg(ax - 0.26, y - 0.49, t, 0.1, 0.18, 0.07), 2);
  }
  return dist();
}, { step: 0.6 });

// --- Zorbcaps: Blanks ----------------------------------------------------------------------------
// A plain key with crisp edges and a shallow scoop across the top. All the work is in the casting.

model('e14cdd44', 'Zorbcaps', 'Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.045, 0.09, 1.04 + 0.05 * y), 0);
  return dist();
}, { step: 0.8 });

// --- Zorbcaps: Metaljaw --------------------------------------------------------------------------
// An orc with a jaw of plate: it covers the front half of the key, its torn upper edge standing in
// spikes before a small scowling face, and wraps both front corners down to the desk.

const metaljawTeeth = [-1.3, -0.1, -0.97, 0.06, -0.84, 0.42, -0.7, 0.1, -0.52, -0.1, -0.4, 0.0, -0.27, 0.15, -0.16, -0.03, -0.04, -0.14, 0.12, 0.02, 0.27, 0.14, 0.42, -0.02, 0.54, -0.06, 0.7, 0.12, 0.88, 0.36, 0.97, 0.04, 1.3, -0.1, 1.3, -1.5, -1.3, -1.5];
const metaljawCuts = [-0.68, -0.18, -0.46, -0.3, -0.16, -0.24, -0.3, -0.52, 0.2, -0.12, 0.08, -0.38, 0.62, -0.28, 0.44, -0.56, -0.02, -0.94, 0.06, -0.72, -0.74, -0.7, -0.6, -0.62];

model('8cfa9a62', 'Zorbcaps', 'Metaljaw', 'body jaw eye hole ear', { jaw: 'body', ear: 'body', eye: 'body', hole: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.1, 0, 0.94), 0);
  if (dist() > 0.4) return dist() - 0.25;
  // Ears, small and round, set flat on the sides.
  if (ax > 0.7) {
    const p = y - 0.36, q = z - 0.62, r = hypot(p, q), s = ax - 0.93 + 0.17 * (z - 0.5);
    melt(max(r - 0.2, abs(s) - 0.12), 0.05, 4);
    carve(hypot(p + 0.02, q, s - 0.13) - 0.12, 0.03, 3);
  }
  if (z > 0.6 && y > -0.4) {
    // The forehead: a heavy roll across the back, knotted in the middle.
    melt(tube(ax, y, z, [0, 0.62, 0.98, 0.18, 0.3, 0.68, 1.02, 0.2, 0.66, 0.62, 0.92, 0.19]), 0.1, 0);
    if (dist() < 0.06) carve(min(line(ax, y, 0.03, 0.46, 0.07, 0.74, 0.016), line(ax, y, 0.12, 0.54, 0.34, 0.76, 0.016), line(ax, y, 0.22, 0.53, 0.62, 0.6, 0.016)), 0.035, 0);
    // Eyes in deep holes, a nose worn down to two slits, creased cheeks.
    carve(egg(ax - 0.31, y - 0.38, z - 1.1, 0.2, 0.14, 0.2), 0.05, 3);
    add(egg(ax - 0.31, y - 0.37, z - 0.99, 0.125, 0.08, 0.09), 2);
    melt(limb(ax, y, z, 0.02, 0.44, 1.06, 0.05, 0.2, 1.04, 0.07, 0.1), 0.05, 0);
    carve(egg(ax - 0.06, y - 0.2, z - 1.14, 0.036, 0.09, 0.09), 0.02, 3);
    melt(tube(ax, y, z, [0.16, 0.3, 1.0, 0.045, 0.34, 0.24, 1.0, 0.05, 0.56, 0.36, 0.94, 0.045]), 0.04, 0);
  }
  // The jaw. Its front hangs over a flat, sunken panel.
  const zig = z > 0.75 ? poly(x, y, metaljawTeeth) : y + 0.12 + 0.42 * (0.9 - z);
  const shell = cap(x, y, z, 0.88, 0.14, -0.03, 1.12 + 0.03 * sin(x * 7 + y * 4));
  let j = smax(shell, zig, 0.05);
  j = smax(j, -max(rect(x, z - 0.2, 0.64, 0.56, 0.1), y + 0.7), 0.05);
  add(j, 1);
  if (dist() < 0.08 && y < 0.4) {
    let d = 9;
    if (z > 0.85) for (let i = 0; i < metaljawCuts.length; i += 4) d = min(d, line(x, y, metaljawCuts[i], metaljawCuts[i + 1], metaljawCuts[i + 2], metaljawCuts[i + 3], 0.02));
    else if (ax > 0.7) d = min(line(y, z, -0.95, 0.5, -0.62, 0.42, 0.02), line(y, z, -0.5, 0.86, -0.42, 0.6, 0.02));
    carve(d, 0.05, 1);
  }
  return dist();
}, { step: 0.6 });

// --- Jusherhoe: Hoodie Bully ---------------------------------------------------------------------
// A bulldog looking out of a shaggy monster hood, two goggling eyes on the hood's brow. Folds run from
// the nose down over both jowls.

const BULLYC = cos(0.45), BULLYS = sin(0.45);

model('5b85cdc7', 'Jusherhoe', 'Hoodie Bully', 'body hood muzzle nose eye white pupil lip ear', { muzzle: 'body', lip: 'muzzle', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * BULLYC + Z * BULLYS, n = Z * BULLYC - y * BULLYS;
  begin();
  // The hood, a square block of fur open to the front.
  add(smax(cap(x, y, z, 0.96, 0.2, 0, 1.3), n - 0.44, 0.16), 1);
  if (dist() > 0.45) return dist() - 0.3;
  if (dist() < 0.08) swell(0.09 * (noise(x * 7, y * 7, z * 4.5, 3) - 0.5));
  if (n > -0.1) {
    const f = rect(x, v + 0.1, 0.83, 0.79, 0.24);
    carve(max(f, 0.2 - n), 0.06, 1);
    // Skull and cheeks.
    add(smax(f + 0.01, n - 0.5 + 0.2 * x * x + 0.1 * v * v, 0.16), 0);
    melt(tube(ax, v, n, [0.66, 0.2, 0.4, 0.09, 0.7, -0.2, 0.38, 0.12, 0.66, -0.6, 0.36, 0.12]), 0.08, 0);
    // Small ears folded over on the corners.
    add(tube(ax, v, n, [0.66, 0.62, 0.46, 0.07, 0.84, 0.54, 0.46, 0.11, 0.87, 0.36, 0.42, 0.06]), 8);
    // Muzzle: a high bridge that falls away into two long, heavy jowls.
    melt(tube(ax, v, n, [0, 0.24, 0.54, 0.25, 0.28, 0.04, 0.55, 0.23, 0.5, -0.32, 0.5, 0.24, 0.52, -0.66, 0.42, 0.23]), 0.08, 2);
    melt(egg(x, v + 0.5, n - 0.44, 0.34, 0.46, 0.24), 0.04, 7);
    if (dist() < 0.06 && n > 0.3 && v < 0.2) {
      // Loose folds that hang from the nose, no two alike.
      const r = hypot(x * 1.1, max(v + 0.46, 0)) + 0.16 * noise(x * 3, v * 2.2, 1, 6), g = r * 5.4 - floor(r * 5.4);
      swell((ax < 0.24 ? 0.012 : 0.03) * (smooth(0, 0.3, g) * smooth(1, 0.8, g) - 0.7));
    }
    // The mouth, an arch under the nose.
    carve(tube(ax, v, n, [0, -0.04, 0.8, 0.03, 0.17, -0.12, 0.78, 0.035, 0.29, -0.42, 0.72, 0.045, 0.3, -0.86, 0.6, 0.045]), 0.07, 7);
    // Eyes wide apart, level with the nose.
    carve(egg(ax - 0.54, v - 0.36, n - 0.54, 0.16, 0.14, 0.12), 0.05, 0);
    add(ball(ax - 0.54, v - 0.36, n - 0.43, 0.115), 4);
    melt(tube(ax, v, n, [0.3, 0.46, 0.5, 0.05, 0.5, 0.52, 0.47, 0.05]), 0.05, 0);
    // The nose.
    add(egg(x, v - 0.27, n - 0.74, 0.23, 0.15, 0.13), 3);
    carve(egg(ax - 0.1, v - 0.23, n - 0.87, 0.055, 0.045, 0.06), 0.02, 3);
  }
  // The hood's own eyes, and its toes under the chin.
  add(ball(ax - 0.18, v - 0.92, n - 0.42, 0.185), 5);
  add(ball(ax - 0.16, v - 0.88, n - 0.57, 0.08), 6);
  if (v < -0.6) melt(egg(every(x, 3, 0.26), v + 0.93, n - 0.34, 0.13, 0.1, 0.14), 0.03, 1);
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1b191c', white: '#f4f2ee', pupil: '#1b191c' } });

// --- Jusherhoe: Sir Ferret Glutton ---------------------------------------------------------------
// A ferret caught at the larder: a broad furry head as wide as the key, round eyes, and both paws
// closed round something to eat.

const ferretFur = (x, y, z) => noise(x * 15, y * 7, z * 9, 5) - 0.5;

model('a9a29959', 'Jusherhoe', 'Sir Ferret Glutton', 'body ear inner eye glint nose paw snack muzzle chest mouth', { ear: 'body', inner: 'ear', paw: 'body', muzzle: 'body', chest: 'body', nose: 'inner', mouth: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Chest and shoulders below the head.
  add(wedge(x, y, z, 0.9, 0.2, 0.86, 0.12, 0.16), 9);
  add(smax(limb(ax, v, n, 0.82, -0.36, 0.1, 0.8, -0.78, 0.2, 0.26, 0.24), ax - 1.06, 0.05), 0);
  // The head: a wide soft box.
  add(box(x, v - 0.33, n - 0.06, 0.98, 0.62, 0.46, 0.3), 0);
  if (dist() > 0.6) return dist() - 0.45;
  if (v > 0.3) {
    melt(smax(hypot(ax - 0.78, v - 0.84) - 0.24, abs(n - 0.2) - 0.1, 0.08), 0.05, 1);
    paint(max(hypot(ax - 0.78, v - 0.84) - 0.14, 0.26 - n), 2);
  }
  if (n > 0) {
    // Snout and two full cheeks over a small chin.
    melt(egg(x, v - 0.1, n - 0.46, 0.34, 0.3, 0.32), 0.16, 8);
    melt(egg(ax - 0.29, v + 0.12, n - 0.5, 0.39, 0.26, 0.28), 0.07, 8);
    add(egg(x, v + 0.36, n - 0.44, 0.26, 0.13, 0.22), 8);
    if (dist() < 0.05) swell((material() === 8 ? 0.015 : 0.04) * ferretFur(x, v, n));
    carve(tube(ax, v, n, [0, -0.17, 0.76, 0.03, 0.18, -0.29, 0.74, 0.035, 0.42, -0.34, 0.62, 0.025]), 0.03, 10);
    carve(max(line(x, v, 0, 0, 0, -0.17, 0.018), 0.6 - n), 0.03, 10);
    // Eyes.
    carve(egg(ax - 0.6, v - 0.4, n - 0.56, 0.2, 0.2, 0.12), 0.05, 0);
    add(ball(ax - 0.6, v - 0.4, n - 0.42, 0.17), 3);
    add(ball(x + 0.6 - (x > 0 ? 1.2 : 0) + 0.05, v - 0.46, n - 0.56, 0.05), 4);
    // The nose, broad above, with a slit below.
    melt(egg(x, v - 0.1, n - 0.76, 0.21, 0.12, 0.11), 0.02, 5);
    melt(egg(x, v - 0.01, n - 0.77, 0.11, 0.11, 0.1), 0.03, 5);
    carve(egg(ax - 0.1, v - 0.05, n - 0.86, 0.04, 0.035, 0.05), 0.02, 5);
    // Something to eat, and the paws that hold it.
    add(egg(x - 0.08, v + 0.78, n - 0.44, 0.42, 0.19, 0.16), 7);
    if (v < -0.3) {
      add(egg(x + 0.62, v + 0.72, n - 0.44, 0.24, 0.18, 0.14), 6);
      const t = every(v + 0.76, 4, 0.1);
      melt(limb(x, t, n, -0.5, 0, 0.5, -0.24, 0, 0.52, 0.06, 0.045), 0.02, 6);
      add(egg(x - 0.7, v + 0.62, n - 0.5, 0.2, 0.24, 0.18), 6);
      const s = every(v + 0.6, 4, 0.11);
      melt(limb(x, s, n, 0.58, 0, 0.64, 0.8, 0, 0.62, 0.06, 0.06), 0.02, 6);
    }
  } else if (dist() < 0.05) swell(0.04 * ferretFur(ax > 0.9 ? y : x, z, n));
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1b191c', glint: '#f4f4f4' } });

// --- LandCaps: Streampaw -------------------------------------------------------------------------
// A cat of the steam age: a top hat with a buckle and gears on the band, brass goggles over the eyes,
// a wing collar and a bow tie.

const streampawBrim = [-1, 0.45, 0, 0.45, 0.35, 0.48, 0.7, 0.6, 0.96, 0.8, 1.06, 0.96, 0.94, 1.0, 0.66, 0.82, 0.4, 0.7, 0, 0.66, -1, 0.66];
const streampawFace = [-1, 0.6, 0.86, 0.6, 0.9, 0.1, 0.8, -0.18, 0.42, -0.5, 0, -0.68, -1, -0.68], streampawCollar = [-1, -0.2, 0.9, -0.1, 0.92, -0.72, 0.3, -0.74, 0.1, -0.68, -1, -0.68];

model('385af769', 'LandCaps', 'Streampaw', 'body hat band gear goggle lens pupil muzzle nose collar bow suit ear strap trim', { strap: 'band', trim: 'suit', muzzle: 'body', ear: 'body', pupil: 'lens', gear: 'goggle', suit: 'hat', nose: 'ear', band: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.12, 1.02, 0.26, 0.08), 11);
  if (dist() > 0.6) return dist() - 0.45;
  if (n > -0.15) {
    // Lapels, wing collar, then the face as a shield on top.
    if (v < -0.4) { add(smax(rect(x, v + 0.86, 0.95, 0.36, 0.08), max(n - 0.36, 0.12 - n), 0.06), 14); carve(max(rect(x, v + 0.8, 0.8, 0.24, 0.06), 0.24 - n), 0.07, 11); }
    add(smax(poly(ax, v, streampawCollar), n - 0.38, 0.04), 9);
    add(smax(poly(ax, v, streampawFace), n - 0.46 + 0.14 * ax * ax, 0.1), 0);
    // Ears between hat and goggles.
    const e = poly(ax, v, [0.6, 0.3, 0.98, 0.28, 0.98, 0.76, 0.86, 0.7]);
    add(smax(e - 0.03, abs(n - 0.26) - 0.14, 0.05), 0);
    paint(max(e + 0.07, 0.3 - n), 12);
    // Cheeks, nose, mouth.
    melt(egg(ax - 0.21, v + 0.35, n - 0.47, 0.26, 0.21, 0.21), 0.03, 7);
    melt(egg(x, v + 0.52, n - 0.42, 0.14, 0.1, 0.12), 0.04, 7);
    melt(egg(x, v + 0.1, n - 0.46, 0.13, 0.2, 0.16), 0.08, 0);
    add(smax(poly(ax, v + 0.18, [0, 0.08, 0.1, 0.07, 0.08, 0, 0, -0.08, -1, -0.08, -1, 0.08]) - 0.01, n - 0.7, 0.04), 8);
    // Strap and goggles.
    add(smax(max(abs(v - 0.1) - 0.11 - 0.02 * sin(ax * 44) * (ax > 0.7 ? 1 : 0), ax - 1.02), n - 0.5 + 0.16 * ax * ax, 0.04), 13);
    const g = hypot(ax - 0.37, v - 0.1), a = atan2(v - 0.1, ax - 0.37);
    add(smax(g - 0.315 - (x < 0 && cos(a * 1) > -0.2 ? 0.035 * smooth(-0.2, 0.3, cos(a * 11)) : 0), abs(n - 0.5) - 0.13, 0.04), 4);
    if (x > 0 && dist() < 0.06) { const s = every(a, 11, PI / 5.5); add(hypot(g - 0.28, s * 0.28, n - 0.64) - 0.032, 4); }
    carve(max(g - 0.245, 0.52 - n), 0.02, 4);
    add(egg(ax - 0.37, v - 0.1, n - 0.5, 0.25, 0.25, 0.12), 5);
    paint(max(disc(ax - 0.37, v - 0.1, 0.085, 0.085), 0.5 - n), 6);
    // Bow tie.
    add(smax(poly(ax, v + 0.88, [-1, 0.05, 0.08, 0.06, 0.46, 0.18, 0.5, 0.14, 0.5, -0.14, 0.46, -0.18, 0.08, -0.06, -1, -0.05]), n - 0.52, 0.05), 10);
    add(box(x, v + 0.88, n - 0.48, 0.1, 0.1, 0.1, 0.04), 10);
  }
  // The hat: crown, band with its hardware, and a brim that sags in the middle.
  if (v > 0.2) {
    add(smax(max(ax - 0.66 - 0.06 * (v - 0.5), 0.5 - v), max(v - 1.12 + 0.08 * ax, n - 0.52 + 0.3 * x * x, -0.6 - n), 0.12), 1);
    paint(max(abs(v - 0.8 - 0.12 * x * x) - 0.12, 0.1 - n), 2);
    // The brim is widest in front and curls up at the ends.
    add(smax(poly(ax, v, streampawBrim), abs(n - 0.42 + 0.3 * x * x + 0.8 * max(v - 0.5 - 0.3 * x * x, 0)) - 0.3, 0.08) * 0.75, 1);
    if (n > 0.4 && ax < 0.6) {
      const p = v - 0.8, m = n - 0.55;
      const g1 = hypot(x + 0.08, p), a1 = atan2(p, x + 0.08), g2 = hypot(x - 0.27, p - 0.02), a2 = atan2(p - 0.02, x - 0.27);
      add(max(rect(x + 0.42, p, 0.13, 0.14, 0.02), -rect(x + 0.42, p, 0.065, 0.075, 0.01), abs(m) - 0.08), 3);
      add(max(g1 - 0.14 - 0.03 * smooth(-0.4, 0.4, cos(a1 * 7)), min(0.095 - g1, abs(x + 0.08 + p) * 0.7 - 0.022), abs(m) - 0.08), 3);
      add(max(g2 - 0.155 - 0.03 * smooth(-0.4, 0.4, cos(a2 * 7)), 0.085 - g2, abs(m) - 0.1), 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.45, defaults: { lens: '#1a191d' } });

// --- LandCaps: Wukong ----------------------------------------------------------------------------
// The Monkey King, scowling: a square furry head, the golden band curling into two spirals over his brow,
// a heavy muzzle turned down at the corners.

const wukongBand = [0.2, 0.54, 0.46, 0.09, 0.44, 0.54, 0.43, 0.105, 0.7, 0.63, 0.34, 0.1, 0.93, 0.71, 0.16, 0.09, 1.02, 0.72, -0.02, 0.07];

model('3c6a3adf', 'LandCaps', 'Wukong', 'body band socket eye muzzle ear mouth', { socket: 'body', muzzle: 'body', ear: 'muzzle', mouth: 'muzzle', band: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.18, 1.2, 0.34, 0.16), 0);
  if (dist() > 0.5) return dist() - 0.35;
  const smoothFace = n > 0.2 ? smooth(0.62, 0.85, max(ax, abs(v + 0.1))) : 1;
  if (dist() < 0.08) swell(0.075 * smoothFace * (noise(ax > 0.9 ? y * 16 : x * 16, ax > 0.9 ? z * 5 : v * 5, n * 5, 4) - 0.5));
  // Ears flat on the sides.
  if (ax > 0.7) {
    const p = y - 0.12, q = z - 0.66, e = disc(p, q, 0.19, 0.27);
    add(smax(e, abs(ax - 0.98) - 0.1, 0.04), 5);
    carve(max(disc(p - 0.02, q, 0.1, 0.17), 1.04 - ax), 0.02, 5);
  }
  if (n > 0) {
    // Eyes aslant in deep sockets under a brow drawn down to the nose.
    const eu = ax - 0.38, ew = v - 0.24, p = eu * 0.95 + ew * 0.31, q = ew * 0.95 - eu * 0.31;
    carve(egg(p, q, n - 0.44, 0.26, 0.15, 0.15), 0.07, 2);
    add(egg(p - 0.01, q, n - 0.33, 0.16, 0.1, 0.105), 3);
    melt(tube(ax, v, n, [0.06, 0.2, 0.44, 0.07, 0.3, 0.37, 0.46, 0.085, 0.66, 0.5, 0.34, 0.06]), 0.05, 0);
    melt(tube(ax, v, n, [0.24, 0.08, 0.36, 0.04, 0.46, 0.12, 0.36, 0.045, 0.66, 0.28, 0.32, 0.03]), 0.05, 2);
    // Muzzle, a pear with the nose at its narrow end.
    melt(egg(x, v + 0.46, n - 0.34, 0.55, 0.46, 0.34), 0.05, 4);
    melt(egg(x, v + 0.02, n - 0.4, 0.22, 0.24, 0.24), 0.1, 4);
    melt(egg(ax - 0.1, v + 0.06, n - 0.56, 0.1, 0.09, 0.09), 0.05, 4);
    carve(egg(ax - 0.085, v + 0.08, n - 0.66, 0.05, 0.04, 0.07), 0.02, 6);
    // The mouth, a hard bow turned down.
    melt(tube(ax, v, n, [0, -0.34, 0.66, 0.06, 0.24, -0.38, 0.6, 0.06, 0.44, -0.54, 0.46, 0.04]), 0.06, 4);
    carve(tube(ax, v, n, [0, -0.43, 0.72, 0.03, 0.24, -0.47, 0.65, 0.03, 0.44, -0.62, 0.48, 0.025]), 0.03, 6);
    melt(tube(ax, v, n, [0, -0.52, 0.65, 0.05, 0.22, -0.55, 0.58, 0.045]), 0.06, 4);
  }
  // The band and its two spirals.
  add(tube(ax, v, n, wukongBand), 1);
  if (ax < 0.6 && v > 0.3) add(coil(ax - 0.21, v - 0.76, n - 0.44, 0.215, 1.4, 0.082, 0.65), 1);
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f4f0e8' } });

// --- Lilith Project: MECHA -----------------------------------------------------------------------
// The first of the war machines: a tall key with a visor that comes to a prow, grab handles on its deck,
// narrow eyes over a jagged mask, and a split jaw with a tab on the chin.

const MECHAC = cos(0.85), MECHAS = sin(0.85);
const mechaOneMask = [-1, 0.78, 0, 0.7, 0.62, 0.76, 0.7, 0.62, 0.86, 0.66, 0.9, 0.48, 0.6, 0.24, 0.3, 0.0, 0.34, -0.06, 0.62, 0.02, 0.92, 0.16, 0.98, 0.0, 0.84, -0.06, 0.8, -0.28, 0.62, -0.2, 0.36, -0.32, 0.14, -0.5, 0, -0.5, -1, -0.5];
const mechaOneEye = [0.3, -0.02, 0.62, 0.24, 0.94, 0.5, 0.94, 0.2, 0.66, 0.04, 0.36, -0.06];
const mechaOneJaw = [1.3, 0.1, 1.0, 0.0, 0.92, -0.3, 0.8, -0.34, 0.78, -0.56, 0.68, -0.6, 0.62, -0.46, 0.48, -0.54, 0.46, -0.78, 0.34, -0.8, 0.28, -0.68, 0.12, -0.74, -1, -0.74, -1, -1.6, 1.3, -1.6];

model('96a88161', 'Lilith Project', 'MECHA', 'body mask eye under tab handle deck', { mask: 'body', under: 'body', eye: 'under', tab: 'mask', handle: 'body', deck: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * MECHAC + Z * MECHAS, n = Z * MECHAC - y * MECHAS, f = n - 0.46 + 0.16 * ax;
  begin();
  const w = 1 - 0.07 * z, side = rect(x, y - 0.03 * z, w, w, 0.1), roof = z - 1.38 - 0.08 * y + 0.12 * ax;
  add(smax(smax(side, roof, 0.05), max(f + 0.09, -z), 0.04), 3);
  if (dist() > 0.4) return dist() - 0.28;
  // The deck: a lid that juts out over the brow, a raised spine, handles on both sides.
  if (z > 1.0) {
    add(max(side - 0.02, roof - 0.03, f - 0.1, 0.65 - 0.08 * ax - v), 6);
    add(smax(max(ax - 0.04 - 0.16 * smooth(0, 0.9, y), side), max(roof - 0.09, f - 0.12, 1.15 - z), 0.12), 6);
    const h = rect(ax - 0.6, y - 0.52, 0.23, 0.15, 0.06);
    add(smax(h, max(roof - 0.15, 1.1 - z), 0.05), 5);
    carve(max(h + 0.085, 0.06 - roof), 0.02, 5);
    if (roof > -0.06) carve(line(ax, y, 0.28, 0.2, 0.5, 0.26, 0.025), 0.03, 6);
  }
  // Plates round the sides and back.
  if (f < 0.0 && z < 1.4) add(max(side - 0.04, z - 1.3, f + 0.1, min(0.62 - z - 0.3 * sin(y * 5), abs(y - 0.45) - 0.24)), 0);
  if (f > -0.25) {
    const plate = (p, h, m) => add(max(poly(ax, v, p), f - h, -0.25 - f, side - 0.03, -z), m);
    plate(mechaOneEye, 0.03, 2);
    plate(mechaOneJaw, 0.05, 0);
    const k = poly(ax, v, mechaOneMask);
    add(smax(max(k, side - 0.03, -0.25 - f), f - 0.1 - 0.12 * smooth(-0.1, -0.4, v) * smooth(0.6, 0, ax), 0.05), 1);
    if (f > -0.02 && v > 0.2) carve(max(min(line(ax, v, 0.28, 0.45, 0.46, 0.53, 0.03), line(ax, v, 0.3, 0.3, 0.44, 0.36, 0.028)), 0.04 - f), 0.03, 1);
    if (f > -0.05) carve(max(line(ax, v, 0.56, -1.0, 0.72, -0.76, 0.028), -f), 0.02, 0);
    add(max(rect(x, v + 0.78, 0.1, 0.17, 0.03), f - 0.15, -0.2 - f), 4);
  }
  return dist();
}, { step: 0.6 });

// --- Lilith Project: M4illee ---------------------------------------------------------------------
// A girl in a hood with two stub ears: heavy fringe, one eye shut on long lashes, a patch with a heart
// over the other.

const m4illeeWindow = [-0.5, -1.1, -0.58, -0.45, -0.62, -0.1, -0.6, 0.24, -0.54, 0.32, -0.46, 0.3, -0.36, 0.45, -0.26, 0.38, -0.14, 0.5, -0.02, 0.38, 0.08, 0.48, 0.2, 0.42, 0.34, 0.5, 0.46, 0.38, 0.6, 0.24, 0.62, -0.1, 0.58, -0.45, 0.5, -1.1];
const m4illeeHeart = (u, w) => { const a = abs(u); return min(hypot(a - 0.055, w - 0.035) - 0.075, max((a + w * -0.9) * 0.74 - 0.075 - 0.0, w - 0.06, -w - 0.16)); };

model('d6186329', 'Lilith Project', 'M4illee', 'body hair skin lash patch heart ear', { ear: 'body', heart: 'body', patch: 'lash' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, V = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.28, 1.12, 0.22, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.45;
  // Ears: stub paddles, hollowed in front.
  if (V > 0.6) {
    add(limb(ax, V, n, 0.6, 0.8, -0.02, 0.68, 1.07, 0.04, 0.16, 0.14), 6);
    carve(limb(ax, V, n, 0.62, 0.92, 0.2, 0.68, 1.07, 0.23, 0.085), 0.04, 6);
  }
  // Collar: a seam down the front with a button.
  if (y < -0.7) {
    if (dist() < 0.06) swell(-0.03 * smooth(0.03, 0, line(x, z, 0.02, 0.1, 0.06, 0.6, 0)));
    add(hypot(x - 0.02, y + 0.97 - 0.15 * z, z - 0.36) - 0.075, 0);
  }
  const v = V + 0.06;
  if (n > -0.2) {
    // The rim of the hood, then the hair as a dome with the face let into it.
    melt(hypot(disc(x, v - 0.12, 0.88, 0.85), n - 0.16) - 0.09, 0.08, 0);
    const o = egg(x, v - 0.12, n - 0.12, 0.87, 0.85, 0.46), win = poly(x, v, m4illeeWindow);
    let h = smax(o, -win, 0.06);
    if (h < 0.08) h -= 0.022 * sin(v > 0.2 ? 30 * x / (1.35 - v) : 34 * ax + 5 * v);
    add(h, 1);
    add(egg(x, v - 0.1, n - 0.1, 0.76, 0.76, 0.42), 2);
    // A closed eye with lashes, and its brow.
    const F = 0.42 * sqrt(max(0.05, 1 - (x / 0.76) ** 2 - ((v - 0.1) / 0.76) ** 2)) + 0.1, t = n - F;
    if (abs(t) < 0.3 && ax < 0.62) {
      if (x < 0) {
        add(max(disc(x + 0.35, v - 0.21, 0.14, 0.062), abs(t) - 0.055), 3);
        add(max(min(line(x, v, -0.55, 0.03, -0.4, -0.04, 0.034), line(x, v, -0.4, -0.04, -0.15, 0.05, 0.04), line(x, v, -0.46, -0.03, -0.54, -0.13, 0.026), line(x, v, -0.35, -0.04, -0.38, -0.15, 0.026)), abs(t) - 0.045), 3);
      } else {
        const g = hypot(x - 0.32, v - 0.17);
        add(max(min(g - 0.25, line(x, v, 0.2, 0.26, -0.02, 0.46, 0.05)), abs(t) - 0.06), 4);
        add(max(m4illeeHeart(x - 0.32, v - 0.18), abs(t) - 0.1), 5);
      }
      // A button of a nose and pressed lips.
      melt(ball(x, v + 0.1, t - 0.0, 0.055), 0.04, 2);
      melt(egg(x, v + 0.23, t, 0.075, 0.028, 0.045), 0.02, 2);
      melt(egg(x, v + 0.3, t, 0.055, 0.025, 0.04), 0.02, 2);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Varsity Keys: Merlin -------------------------------------------------------------------------
// A wide-eyed creature deep in a pointed hood: ears through the cloth, a brow plate with a crescent on it and
// two paws hooked over the front corners with all their pads showing.

const MERLIN_RIM = [0, 0.86, 0.3, 0.075, 0.32, 0.68, 0.31, 0.075, 0.66, 0.36, 0.28, 0.08, 0.86, -0.04, 0.22, 0.085, 0.82, -0.42, 0.2, 0.1];
const MERLIN_OPEN = [0, 0.8, 0.28, 0.64, 0.6, 0.34, 0.8, -0.04, 0.74, -0.42, 0.46, -0.74, 0.18, -0.9, 0, -0.92];
const MERLIN_PLATE = [0, 0.78, 0.29, 0.62, 0.61, 0.33, 0.7, 0.16, 0.4, 0.2, 0.17, 0.11, 0, -0.02];
const MERLIN_EAR = [0.32, 0.66, 0.9, 1.08, 0.86, 0.24];

model('db363ca5', 'Varsity Keys', 'Merlin', 'body ear face plate moon eye pupil nose mouth paw bean dot', { ear: 'body', plate: 'body', moon: 'ear', paw: 'body', bean: 'ear', dot: 'moon', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.22, 1.2, 0.08, 0.2), 0);
  if (dist() > 0.65) return dist() - 0.5; // the ears and paws stay within reach of the hood
  if (v > 0.1) {
    // Ears: thin, hollow triangles that flare away from the hood.
    const e = poly(ax, v, MERLIN_EAR), t = n - 0.16 - 0.1 * (v - 0.6);
    melt(smax(e - 0.02, abs(t) - 0.09, 0.07), 0.05, 1);
    carve(smax(e + 0.085, 0.02 - t, 0.04), 0.03, 1);
  }
  if (n > -0.3) {
    melt(egg(x, v - 0.02, n + 0.02, 0.95, 0.92, 0.33), 0.12, 0);
    const o = poly(ax, v, MERLIN_OPEN);
    carve(max(o, 0.12 - n), 0.04, 2);
    melt(tube(ax, v, n, MERLIN_RIM), 0.05, 0);
    if (n > 0) {
      // Face: a broad mask that comes forward to a short muzzle.
      add(smax(egg(x, v + 0.2, n - 0.08, 0.84, 0.76, 0.26), o - 0.01, 0.04), 2);
      melt(egg(x, v + 0.42, n - 0.3, 0.28, 0.24, 0.16), 0.14, 2);
      melt(egg(x, v + 0.78, n - 0.2, 0.26, 0.13, 0.14), 0.08, 2);
      add(smax(poly(ax, v, MERLIN_PLATE), abs(n - 0.3 + 0.16 * ax * ax) - 0.09, 0.05), 3);
      raise(max(disc(x, v - 0.4, 0.19), -disc(x - 0.09, v - 0.43, 0.145)), 0.035, 4, 0.02);
      for (const [a, b] of [[0, 0.09], [0.26, 0.23], [0.52, 0.26]]) add(ball(ax - a, v - b, n - 0.39 + 0.16 * a * a, 0.036), 11);
      carve(egg(ax - 0.44, v + 0.1, n - 0.42, 0.19, 0.19, 0.12), 0.04, 2);
      add(egg(ax - 0.44, v + 0.1, n - 0.3, 0.17, 0.175, 0.09), 5);
      paint(max(disc(x + 0.38, v + 0.06, 0.066), 0.3 - n), 6);
      paint(max(disc(x - 0.48, v + 0.06, 0.066), 0.3 - n), 6);
      add(egg(x, v + 0.3, n - 0.46, 0.09, 0.065, 0.05), 7);
      carve(egg(x, v + 0.62, n - 0.46, 0.13, 0.075, 0.1), 0.02, 8);
    }
  }
  // Paws, turned out a little, with one long pad and three toes.
  if (v < 0) {
    const p = (ax - 0.66) * 0.93 + (v + 0.68) * 0.36, q = (v + 0.68) * 0.93 - (ax - 0.66) * 0.36, h = n - 0.18;
    melt(egg(p, q + 0.02, h, 0.3, 0.33, 0.24), 0.06, 9);
    add(egg(p - 0.02, q + 0.12, h - 0.18, 0.13, 0.17, 0.1), 10);
    add(egg(p + 0.12, q - 0.17, h - 0.18, 0.08, 0.095, 0.08), 10);
    add(egg(p - 0.08, q - 0.16, h - 0.18, 0.08, 0.095, 0.08), 10);
    add(egg(p - 0.24, q - 0.02, h - 0.12, 0.075, 0.095, 0.08), 10);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a', pupil: '#f4f2ee', mouth: '#2a2024' } });

// --- Varsity Keys: Helios --------------------------------------------------------------------------
// A stern bird: brows like flames that run up past the corners, a broad hooked beak with a ragged beard under it,
// and a ring of feather tips round the crown.

const HELIOS_BROW = [
  [0.2, -0.02, 0.34, 0.07, 0.34, 0.18, 0.34, 0.13, 0.42, 0.48, 0.33, 0.12, 0.46, 0.74, 0.31, 0.08, 0.64, 0.98, 0.31, 0.025],
  [0.3, 0.16, 0.33, 0.1, 0.58, 0.34, 0.31, 0.14, 0.72, 0.56, 0.28, 0.1, 0.74, 0.74, 0.28, 0.06, 0.9, 0.92, 0.28, 0.02],
  [0.34, 0.13, 0.32, 0.07, 0.68, 0.27, 0.27, 0.11, 0.88, 0.38, 0.22, 0.08, 0.93, 0.54, 0.22, 0.05, 1.09, 0.7, 0.22, 0.02],
];
const HELIOS_BEAK = [0, -0.02, 0.13, -0.06, 0.26, -0.2, 0.42, -0.31, 0.62, -0.42, 0.6, -0.5, 0.42, -0.49, 0.28, -0.54, 0.16, -0.68, 0.07, -0.82, 0, -0.86];
const HELIOS_BEARD = [0, -0.5, 0.4, -0.52, 0.7, -0.52, 0.58, -0.64, 0.6, -0.7, 0.42, -0.78, 0.44, -0.88, 0.3, -0.92, 0.26, -1.02, 0, -1.03];
const HELIOS_TIPS = [[0, 0.5, 0.0, 0.2, 1.42], [0.34, 0.62, 0.1, 0.2, 1.56], [0.7, 0.6, 0.5, 0.2, 1.52], [0.78, 0.18, 0.8, 0.17, 1.3]];

model('8aa840e', 'Varsity Keys', 'Helios', 'body brow eye beak beard crest lid', { brow: 'body', beak: 'brow', beard: 'beak', crest: 'body', lid: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.16, 1.16, 0.12, 0.14), 0);
  if (dist() > 0.65) return dist() - 0.5; // no feather reaches further
  if (z > 0.7) {
    // Feather tips that stand up round the crown, and a tall one on the forehead.
    for (const [a, b, l, r, t] of HELIOS_TIPS) melt(limb(ax, y, z, a, b - 0.08, 0.95, a + 0.2 * l, b + 0.12, t, r, 0.03), 0.05, 0);
    melt(egg(x, v - 0.56, n - 0.14, 0.34, 0.42, 0.22), 0.1, 0);
  }
  if (n > 0) {
    raise(max(abs(x) * 1.1 + (v - 0.6) * 0.7 - 0.12, 0.47 - v), 0.05, 5, 0.04);
    melt(limb(x, v, n, 0, 0.36, 0.26, 0, -0.1, 0.32, 0.16, 0.13), 0.1, 0);
    // Eyes deep under the brows, with a thick lower lid.
    carve(egg(ax - 0.48, v + 0.1, n - 0.28, 0.27, 0.21, 0.2), 0.05, 6);
    add(egg(ax - 0.48, v + 0.1, n - 0.1, 0.215, 0.165, 0.12), 2);
    raise(max(abs(disc(ax - 0.48, v + 0.1, 0.24, 0.19)) - 0.035, v + 0.03), 0.06, 6);
    const p = (ax - 0.5) * 0.66 + (v - 0.34) * 0.75, q = (v - 0.34) * 0.66 - (ax - 0.5) * 0.75;
    add(egg(p, q + 0.25 * p * p, n - 0.2, 0.44, 0.2, 0.13), 1);
    for (const t of HELIOS_BROW) melt(tube(ax, v, n, t), 0.07, 1);
    if (material() === 1 && dist() < 0.05) swell(0.018 * sin(atan2(v + 0.3, ax + 0.2) * 32 - hypot(ax, v) * 6));
    // Beard: a scalloped bib, laid in rows.
    const b = poly(ax, v, HELIOS_BEARD);
    raise(b, 0.07, 4, 0.05);
    if (material() === 4 && dist() < 0.05) swell(0.02 * scales(x, v, 0.2, 0.13));
    // Beak: a ridge down the middle, corners swept out, the tip hanging over the beard.
    const k = poly(ax, v, HELIOS_BEAK), top = 0.27 + (0.12 + 0.24 * smooth(0, -0.36, v)) * Math.exp(-(((ax / (0.2 - 0.08 * v)) ** 2)));
    add(smax(k, n - top, 0.09) * 0.8, 3);
  }
  if (material() === 0 && dist() < 0.05 && v < 0.35) swell(0.024 * (n > 0.05 ? scales(x + 0.3 * noise(x * 3, v * 3, 1, 4), v, 0.27, 0.2) : scales(y + 0.3 * noise(y * 3, z * 3, 1, 4), z, 0.3, 0.2)) - 0.012);
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Bad and Booj Keys: Dope King ---------------------------------------------------------------------
// A laughing bear with a bobbled crown pushed back on its head: a big nose, a mouth from ear to ear with one tooth in
// either corner and a shaggy chest.

const DOPE_LIP = [0.84, -0.06, 0.2, 0.045, 0.9, -0.16, 0.18, 0.05, 0.82, -0.29, 0.24, 0.055, 0.66, -0.36, 0.33, 0.06, 0.48, -0.6, 0.38, 0.065, 0.24, -0.75, 0.4, 0.07, 0, -0.78, 0.41, 0.07];
const DOPE_LIP2 = [0.84, -0.06, 0.2, 0.045, 0.7, -0.1, 0.3, 0.06, 0.46, -0.2, 0.36, 0.07, 0.2, -0.24, 0.4, 0.07];
const DOPE_MOUTH = [0, -0.18, 0.4, -0.18, 0.84, -0.04, 0.88, -0.2, 0.66, -0.34, 0.48, -0.56, 0.22, -0.7, 0, -0.73];

model('c4b384d6', 'Bad and Booj Keys', 'Dope King', 'body crown eye pupil nose mouth tooth tongue fur', { mouth: 'body', tongue: 'mouth', fur: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.22, 1.16, 0.14, 0.2), 8);
  if (dist() > 0.65) return dist() - 0.5; // nor does the nose or the crown
  if (v < 0 && dist() < 0.06) swell(0.022 * sin(x * 24 + 9 * noise(x * 2.6, v * 2.6, 1, 4)) * noise(x * 4, v * 7, z * 3, 7) * smooth(0.02, 0.3, z));
  // Crown: a thick, knobbly band round the back of the head and down both sides.
  if (n < 0.5) {
    const cr = rect(x, y - 0.1, 0.88, 0.86, 0.42), w = atan2(y - 0.2, x);
    add(smax(smax(cr - 0.07 - 0.05 * smooth(0.75, 1.0, z) * sin(w * 15 + 1) - 0.02 * sin(w * 15 + 1), z - 1.17, 0.12), max(0.55 - z, 0.8 + 0.06 * cos(x * 3) - v - 1.9 * max(0, ax - 0.62)), 0.06), 1);
    if (material() === 1 && dist() < 0.05) swell(0.02 * noise(x * 6, y * 6, z * 6, 2));
  }
  if (n > -0.2) {
    // Forehead and cheeks run into one long, soft muzzle.
    melt(smax(egg(x, v - 0.08, n - 0.02, 0.84, 0.8, 0.3), v - 0.8, 0.1), 0.08, 0);
    melt(egg(ax - 0.5, v + 0.22, n - 0.08, 0.42, 0.24, 0.26), 0.08, 0);
    melt(egg(x, v + 0.42, n - 0.12, 0.6, 0.36, 0.32), 0.08, 0);
  }
  if (n > 0) {
    carve(max(poly(ax, v, DOPE_MOUTH), 0.08 - n), 0.05, 5);
    add(egg(x, v + 0.5, n - 0.1, 0.26, 0.16, 0.12), 7);
    melt(tube(ax, v, n, DOPE_LIP), 0.03, 0);
    melt(tube(ax, v, n, DOPE_LIP2), 0.05, 0);
    add(limb(ax, v, n, 0.73, -0.12, 0.27, 0.71, -0.26, 0.3, 0.065, 0.03), 6);
    // Eyes stand up out of the brow, both looking down at the nose.
    add(egg(ax - 0.28, v - 0.23, n - 0.3, 0.145, 0.205, 0.12), 2);
    paint(max(disc(ax - 0.25, v - 0.13, 0.085, 0.1), 0.3 - n), 3);
    melt(limb(x, v, n, 0, 0.2, 0.28, 0, -0.06, 0.38, 0.14, 0.16), 0.08, 0);
    add(egg(x, v + 0.12, n - 0.5, 0.3, 0.2, 0.18) + 0.012 * noise(x * 9, v * 9, n * 9, 3), 4);
    carve(egg(ax - 0.13, v + 0.2, n - 0.68, 0.06, 0.05, 0.07), 0.02, 4);
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#f4f2ee', pupil: '#201c20', nose: '#1c1a1e', tooth: '#f0eee6' } });

// --- Bad and Booj Keys: Blanks -------------------------------------------------------------------------
// A Cherry blank cast in two halves, with BAD across the whole top in jagged brush letters.

// Outlines of the three letters, and the holes in them.
const badLetters = [
  [-0.63, 0.5, -0.33, 0.43, -0.22, 0.22, -0.36, 0.05, -0.2, -0.13, -0.26, -0.36, -0.54, -0.54, -0.53, -0.05],
  [-0.09, 0.52, 0.04, 0.48, 0.27, -0.42, 0.13, -0.48, 0.06, -0.2, -0.03, -0.2, -0.07, -0.5, -0.2, -0.45, -0.12, 0.05],
  [0.2, 0.5, 0.45, 0.43, 0.61, 0.16, 0.6, -0.18, 0.43, -0.53, 0.34, -0.1],
];
const badHoles = [[-0.46, 0.31, -0.34, 0.24, -0.44, 0.12], [-0.42, -0.06, -0.31, -0.16, -0.41, -0.32], [0.0, 0.2, 0.07, -0.05, -0.04, -0.05], [0.4, 0.25, 0.48, 0.12, 0.46, -0.16]];

model('f5ba586c', 'Bad and Booj Keys', 'Blanks', 'body skirt letter', { skirt: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.07, 0.05, 1.0), 0);
  paint(z - 0.44, 1);
  if (z > 0.85 && dist() < 0.05) {
    const w = y - 0.03;
    paint(max(min(poly(x, w, badLetters[0]), poly(x, w, badLetters[1]), poly(x, w, badLetters[2])), 0.02 - min(poly(x, w, badHoles[0]), poly(x, w, badHoles[1]), poly(x, w, badHoles[2]), poly(x, w, badHoles[3]))), 2);
  }
  return dist();
}, { step: 0.85, defaults: { letter: '#f2f0ec' } });

// --- DustyCaps: Cherry Solar ------------------------------------------------------------------------------
// A planet cast in a clear Cherry key, nearly as big as the key itself. It is drawn where it is seen through the
// faces, from the usual side.

const solarSeen = (x, y, z, h, r) => {
  const c = z - h, b = 0.1496 * x - 0.4836 * y + 0.8624 * c;
  return hypot(x - 0.1496 * b, y + 0.4836 * b, c - 0.8624 * b) - r;
};

model('edf5955e', 'DustyCaps', 'Cherry Solar', 'body planet', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.05, 0.05, 1.02), 0);
  paint(max(solarSeen(x, y + 0.05, z, 0.45, 0.9), 0.1 - z), 1);
  return dist();
}, { step: 0.85 });

// --- DustyCaps: SA Solar ----------------------------------------------------------------------------------
// The same planets low down in a tall clear key with bowed sides.

model('fa6ecf49', 'DustyCaps', 'SA Solar', 'body planet edge', { edge: 'body' }, (x, y, z) => {
  const t = clamp(z / 1.42), w = 1 - 0.4 * t ** 1.7, r = 0.1 + 0.05 * t;
  begin();
  add(smax(smax(rect(x, y - 0.03 * t, w, w, r) * 0.86, z - 1.42 + 0.05 * (1 - (x * x + y * y) / 0.5), 0.07), -z, 0.04), 0);
  paint(max(solarSeen(x, y + 0.02, z, 0.5, 0.78), 0.12 - z), 1);
  // The light catches the front edge of the top.
  if (y < 0.3) paint(max(abs(rect(x, y - 0.03, 0.58, 0.58, 0.08)) - 0.018, 1.25 - z), 2);
  return dist();
}, { step: 0.75 });

// --- Hello Caps: Apawstle v2 -----------------------------------------------------------------------------
// A cat dressed up as a monster: a studded hood with a round window and two big horns, the front of a skull for a mask,
// ribs across the chest and both paws held up.

const APAW_SKULL = [0, 0.5, 0.5, 0.44, 0.64, 0.16, 0.56, -0.06, 0.46, -0.32, 0.35, -0.2, 0.23, -0.4, 0.11, -0.23, 0, -0.42];
const APAW_BRIM = [0, 0.45, 0.37, 0.05, 0.32, 0.39, 0.35, 0.05, 0.6, 0.18, 0.27, 0.055, 0.75, -0.08, 0.16, 0.07];
const APAW_STUDS = [[0.38, 0.55, 0.28, 0.095], [0.66, 0.28, 0.2, 0.1], [0, 0.94, 0.15, 0.08]];

model('5db3e60a', 'Hello Caps', 'Apawstle v2', 'body horn stud window face eye paw bean rib gem chin', { stud: 'horn', window: 'eye', face: 'horn', paw: 'body', bean: 'horn', rib: 'horn', gem: 'eye', chin: 'paw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.08, -0.02, 0.2), 0);
  if (dist() > 0.85) return dist() - 0.65; // horns and paws stay within reach of the block
  if (v < -0.1) {
    // Ribs: three thick, sagging bands either side that carry on round the corners.
    const k = (v + 0.8 + 0.2 * ax * ax - 0.14 * ax) / 0.2, t = k - round(k), d = max(box(x, y, z - 0.4, 1.0, 1.0, 0.4, 0.12), n - 0.05, k - 1.5);
    if (d < 0.12) add(d - 0.035 * (1 + cos(t * 2 * PI)) * smooth(0, 0.25, ax), 8);
    add(smax(abs(x) * 0.75 + abs(v + 0.72) * 0.6 - 0.09, abs(n - 0.1) - 0.09, 0.04), 9);
  }
  if (n > -0.5) {
    melt(egg(x, v - 0.32, n - 0.0, 0.84, 0.72, 0.36), 0.1, 0);
    // Horns on the back corners, broad and furrowed.
    const hx = ax - 0.68, hv = v - 0.56, a = atan2(n - 0.02, hx * 0.8 - hv * 0.5);
    add(limb(ax, v, n, 0.62, 0.52, 0.04, 0.92, 1.12, 0.2, 0.36, 0.03) - 0.014 * sin(a * 11), 1);
  }
  if (n > 0) {
    add(egg(x, v + 0.3, n - 0.06, 0.5, 0.3, 0.22), 10);
    // The mask, with sockets half hidden by the brim and a row of torn teeth.
    const f = poly(ax, v, APAW_SKULL);
    carve(max(disc(x, v - 0.06, 0.67, 0.44), 0.16 - n), 0.05, 0);
    add(smax(f, n - 0.36 + 0.5 * x * x - 0.06 * v, 0.06), 4);
    carve(egg(ax - 0.33, v - 0.17, n - 0.38, 0.21, 0.16, 0.16), 0.03, 5);
    carve(limb(ax, v, n, 0.055, 0.12, 0.4, 0.045, 0.0, 0.42, 0.03, 0.022), 0.02, 4);
    melt(tube(ax, v, n, APAW_BRIM), 0.04, 0);
    // The round window in the hood.
    melt(ring(x, v - 0.65, n - 0.31, 0.18, 0.05), 0.04, 0);
    carve(egg(x, v - 0.65, n - 0.42, 0.155, 0.155, 0.16), 0.02, 3);
    for (const [p, q, h, r] of APAW_STUDS) add(egg(ax - p, v - q, n - h - 0.03, r, r * 1.15, r * 1.3), 2);
  }
  // Paws.
  if (v < 0.1) {
    const p = ax - 0.72, q = v + 0.42, h = n - 0.26;
    add(egg(p, q, h, 0.31, 0.35, 0.28), 6);
    melt(limb(ax, v, n, 0.74, -0.36, 0.1, 0.78, -0.2, -0.2, 0.26, 0.24), 0.08, 6);
    add(egg(p, q + 0.17, h - 0.19, 0.145, 0.1, 0.1), 7);
    for (const [a, b] of [[-0.17, 0.04], [0, -0.04], [0.17, 0.04]]) add(ball(p - a, q + b, h - 0.23 + 0.9 * a * a, 0.078), 7);
  }
  return dist();
}, { step: 0.45, defaults: { eye: '#2a2428' } });

// --- Hello Caps: Bongo Splat v2 ---------------------------------------------------------------------------
// The drumming cat, cut into a plain Cherry key in fine lines: ears on the back corners, big eyes, one paw over the
// front corner and the other over the side.

const BONGO_EAR = [-1.08, 1.05, -0.36, 1.05, -0.36, 0.7, -0.5, 0.58, -0.68, 0.22, -0.9, 0.1, -1.08, 0.2];
const BONGO_PAWL = [-1.7, -0.1, -0.66, -0.06, -0.46, -0.14, -0.26, -0.44, -0.16, -0.76, -0.22, -1.7, -1.7, -1.7];
const BONGO_PAWR = [1.12, 0.02, 0.96, 0.12, 0.72, 0.1, 0.52, -0.04, 0.42, -0.3, 0.44, -0.6, 0.56, -0.78, 0.74, -0.8, 1.0, -0.66, 1.14, -0.3];
const BONGO_CHIN = [-0.42, -0.4, -0.3, -0.48, -0.14, -0.5, 0, -0.42, 0.14, -0.5, 0.3, -0.47, 0.42, -0.36];
const BONGO_PADS = [[-0.62, -0.36, 0.1, 0.1], [-0.4, -0.66, 0.11, 0.09], [-0.66, -0.86, 0.2, 0.16], [0.52, -0.3, 0.06, 0.1], [0.64, 0.0, 0.055, 0.08], [0.62, -0.62, 0.05, 0.1], [0.82, -0.3, 0.14, 0.2]];

/** Runs over the edge of the top and down whichever side is nearest. */
const bongoSheet = (x, y, z) => { const o = max(0, 0.98 - z); return abs(x) > abs(y - 0.03) ? [x + sign(x) * o * 0.8, y - 0.03] : [x, y - 0.03 + sign(y) * o * 0.8]; };

model('de51009e', 'Hello Caps', 'Bongo Splat v2', 'body ear eye paw pad muzzle', { ear: 'body', paw: 'body', pad: 'ear', muzzle: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.03, 1.0), 0);
  if (dist() < 0.06) {
    const [u, w] = bongoSheet(x, y, z), au = abs(u);
    const ear = poly(-au, w, BONGO_EAR), pl = poly(u, w, BONGO_PAWL), pr = poly(u, w, BONGO_PAWR), paws = min(pl, pr);
    // The chin line, the outline of the paws.
    let chin = 9;
    for (let i = 2; i < BONGO_CHIN.length; i += 2) chin = min(chin, line(u, w, BONGO_CHIN[i - 2], BONGO_CHIN[i - 1], BONGO_CHIN[i], BONGO_CHIN[i + 1], 0.028));
    if (ear < 0) { carve(max(-dist() - 0.03, ear), 0.02, 1); }
    paint(max(disc(u, w + 0.36, 0.44, 0.28), paws), 5);
    if (w < -0.36 && abs(u) < 0.7 && paws > 0) paint(-1, 5);
    paint(paws, 3);
    let g = min(chin, abs(paws) - 0.028, max(abs(ear) - 0.018, w - 0.72));
    if (au < 1.0 && w > -1.45) carve(max(g, -dist() - 0.05), 0.015, material());
    let p = 9;
    for (const [a, b, r, s] of BONGO_PADS) p = min(p, disc(u - a, w - b, r, s));
    carve(max(p, -dist() - 0.025), 0.02, 4);
    // Eyes, nibbled away below where the cheeks push up.
    const e = max(disc(au - 0.29, w - 0.02, 0.2, 0.21), -disc(au - 0.42, w + 0.2, 0.13));
    carve(max(e, -dist() - 0.05), 0.02, 2);
  }
  return dist();
}, { step: 0.4, defaults: { eye: '#1c1a22' } });

// --- Sublyme Keys: Introvert ------------------------------------------------------------------------------
// Somebody shy in a smooth oval mask: two tall eye holes, a tiny round mouth, a strap round a hood that comes to a
// point at one corner, and folds of cloth under the chin.

const introvert = (x, y, z, second) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const a = second ? 0.74 : 0.74, b = second ? 0.79 : 0.87, cv = second ? 0.08 : 0.04;
  begin();
  add(wedge(x, y, z, 0.84, 0.2, 1.06, 0.1, 0.22), 0);
  // The hood is pulled up to a point over the left back corner and falls away to the right.
  melt(limb(x, y, z, -0.3, 0.4, 0.86, -0.74, 0.76, 1.2, 0.34, 0.12), 0.3, 0);
  if (n > -0.4) {
    // Folds that hang round the chin.
    const r = hypot(x / (a + 0.02), (v - cv) / (b - 0.02));
    if (v < 0) {
      melt(max(hypot((r - 1.12) * 0.72, n - 0.12) - 0.07, v + 0.1 - 0.3 * ax), 0.06, 0);
      melt(max(hypot((r - 1.28 - 0.05 * x) * 0.72, n - 0.06) - 0.06, v + 0.5), 0.06, 0);
      if (dist() < 0.05) swell(0.01 * sin(r * 30 + 3 * x) * smooth(1.05, 1.2, r) * smooth(1.6, 1.35, r) * smooth(0, -0.5, v));
    }
  }
  // The strap, standing clear of the hood on both sides.
  const sv = v - (second ? 0.08 : 0.06), w = second ? 0.25 : 0.13, o = second ? 0.98 : 0.95;
  add(smax(smax(abs(sv) - w, abs(rect(x, y, o, 3, 0.05)) - 0.07, 0.05), max(-z + 0.12, n - 0.3), 0.05), 4);
  add(smax(smax(abs(sv) - w, abs(n - 0.1 + 0.2 * smooth(0.6, 1, ax)) - 0.1, 0.05), abs(ax - 0.75) - 0.27, 0.05), 4);
  if (n > -0.1) {
    const t = x * (1 + 0.1 * smooth(0, -0.8, v));
    add(egg(t, v - cv, n - 0.1, a, b, 0.44), 1);
    const ex = second ? 0.31 : 0.27, ev = second ? 0.28 : 0.29, p = second ? 0.2 : 0.18, q = second ? 0.29 : 0.31, e = disc(abs(t) - ex, v - ev, p, q);
    if (n > 0.2) {
      // Eye holes with a soft rim and a flat floor.
      carve(max(e, 0.36 - 0.2 * ax * ax - n), 0.06, 1);
      add(smax(e, n - 0.395 + 0.2 * ax * ax, 0.02), t < 0 ? 2 : 5);
      carve(limb(x, v, n, 0, -0.42, 0.3, 0, -0.44, 0.7, 0.065), 0.02, 3);
    }
  }
  return dist();
};

const INTROVERT = ['body mask eye mouth strap wink', { mouth: 'eye', strap: 'body', wink: 'eye' }];

model('636fd77d', 'Sublyme Keys', 'Introvert', ...INTROVERT, (x, y, z) => introvert(x, y, z, false), { step: 0.65 });

// --- Sublyme Keys: Introvert v2 ---------------------------------------------------------------------------
// The same mask, a little shorter, held on by a broad band.

model('39e3c473', 'Sublyme Keys', 'Introvert v2', ...INTROVERT, (x, y, z) => introvert(x, y, z, true), { step: 0.65 });

// --- Stone Keys: Stump0 -----------------------------------------------------------------------------------
// A tree stump, sawn flat, with a howling face in the bark: a few crooked teeth over an open mouth and two beady
// eyes in swirling knots.

const STUMP_TEETH = [[-0.25, 0.98, 0.09, 0.13, 0.2], [-0.08, 1.05, 0.085, 0.1, -0.15], [0.09, 1.02, 0.09, 0.105, 0.1], [0.25, 0.95, 0.08, 0.14, -0.2]];

model('7ad0a3', 'Stone Keys', 'Stump0', 'body cut tooth eye mouth', { mouth: 'body' }, (x, y, z) => {
  // f runs up the sloping front, n comes out of it.
  const ax = abs(x), f = (y + 1) * 0.42 + z * 0.9075, n = z * 0.42 - (y + 1) * 0.9075;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.3, 0, 1.36), n - 0.02, 0.2), 0);
  const top = disc(x, y - 0.2, 0.6, 0.41), ex = ax - 0.57, ev = f - 0.99, er = hypot(ex, ev);
  if (dist() < 0.06) {
    // Bark: long ridges, bent into rings round the eyes.
    const a = abs(x) > abs(y - 0.1) ? y * 1.2 + 4 : x * 1.1, knot = n > -0.2 ? smooth(0.42, 0.2, er) : 0;
    const w = (a * 17 + 5 * noise(x * 2.2, y * 2.2, z * 1.4, 5)) * (1 - knot) + knot * er * 44;
    swell(0.018 * sin(w) * smooth(-0.02, 0.12, top) * smooth(0.02, 0.3, z));
  }
  if (z > 1.2) carve(max(top, 1.31 - z), 0.03, 1);
  if (n > -0.5) {
    melt(ring(ex, ev, n - 0.02, 0.21, 0.05), 0.08, 0);
    carve(egg(ex, ev, n - 0.08, 0.15, 0.14, 0.16), 0.06, 0);
    add(ball(ex + 0.01, ev, n + 0.0, 0.095), 3);
    // The upper lip juts out over the teeth; below it the mouth, and a lower lip like a bowl.
    melt(egg(x, f - 1.15, n - 0.05, 0.42, 0.15, 0.2), 0.1, 0);
    melt(ring(x, (f - 0.6) * 0.92, n - 0.04, 0.32, 0.095), 0.1, 0);
    carve(egg(x, f - 0.67, n - 0.06, 0.285, 0.34, 0.36), 0.05, 4);
    for (const [p, q, r, h, t] of STUMP_TEETH) add(box((x - p) + t * (f - q), f - q, n - 0.14, r, h, 0.09, 0.045), 2);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a1e' } });

// --- Text Styles: acrylic frame v1 --------------------------------------------------------------------------
// A low, clear acrylic frame with a cushion of linen set into it; the embroidery belongs to the paint.

model('7d6e5dfb', 'Text Styles', 'acrylic frame v1', 'body cloth lining', { lining: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.06, 0, 0.74), 0);
  // The cloth folded over the plate shows faintly through the walls.
  paint(max(abs(z - 0.42) - 0.16, -dist() - 0.02), 2);
  const q = rect(x, y - 0.03, 0.75, 0.75, 0.12);
  carve(max(q - 0.02, 0.66 - z), 0.02, 0);
  add(smax(q, z - 0.86, 0.12), 1);
  if (material() === 1 && dist() < 0.04 && z > 0.7) swell(0.012 * sin(x * 52) * sin(y * 52));
  return dist();
}, { step: 0.75 });

// --- DCcaps: NightOwl ----------------------------------------------------------------------------------
// An owl's head on a rounded key: pointed ears, two deep hollows with button eyes, a long beak and rows of
// scalloped feathers below.

model('1fcbb54b', 'DCcaps', 'NightOwl', 'body socket eye beak', { socket: 'body', eye: 'body', beak: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.42, 1.16, 0.36, 0.22), 0);
  melt(egg(x, v + 0.4, n - 0.0, 0.96, 0.62, 0.5), 0.2, 0);
  melt(limb(ax, v, n, 0.6, 0.62, 0.02, 0.88, 1.12, 0.02, 0.25, 0.03), 0.16, 0);
  if (n > 0) {
    // Rows of feathers, each lapping over the next.
    if (v < -0.2 && dist() < 0.08) {
      let h = 0;
      for (let i = 0; i < 4; i++) {
        const t = v + 0.4 + 0.165 * i - 0.17 * x * x + 0.05 * abs(cos((PI * x) / 0.3 + (i * PI) / 2));
        if (t >= 0 && t < 0.2) h = max(h, 0.065 * (1 - t / 0.2));
      }
      swell(h - 0.02);
    }
    carve(max(disc(ax - 0.41, v - 0.27, 0.35, 0.5), 0.13 + 0.3 * abs(v - 0.27) - n), 0.07, 1);
    // Buttons with a dished middle.
    const r = hypot(ax - 0.41, v - 0.24);
    add(smax(r - 0.235, abs(n - 0.22) - 0.13, 0.07), 2);
    carve(egg(ax - 0.41, v - 0.24, n - 0.39, 0.16, 0.16, 0.1), 0.03, 2);
    add(egg(x, v + 0.2, n - 0.4, 0.15, 0.31, 0.22), 3);
  }
  return dist();
}, { step: 0.6 });

// --- Doohickeys: T-Bone --------------------------------------------------------------------------------
// The bones of a tyrannosaur wrapped round a key full of guts: three ribs that meet at the breastbone, two tiny
// arms, and the skull lying over the back edge.

model('a1622bfc', 'Doohickeys', 'T-Bone', 'body bone skull socket nostril', { skull: 'bone', socket: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.12, 0, 0.8), 0);
  if (dist() < 0.12 && z < 0.72) swell(0.03 * abs(sin((abs(x) > abs(y) ? y : x) * 9)));
  if (z > 0.55) {
    // Loops of gut inside the top rib.
    const q = every(x + 0.02, 4, 0.31), w = 0.03 * sin(y * 7 + 3 * round(x / 0.31));
    add(limb(q + w, y, z, 0, -0.52 + 0.1 * abs(x), 0.84, 0, 0.5, 0.86, 0.165), 0);
  }
  // Ribs, pulled in and up where they meet in front.
  const f = y < 0 ? smooth(0.42, 0.04, ax) : 0;
  for (let i = 0; i < 3; i++) {
    const e = rect(x, y, 0.84 + 0.08 * i, 0.84 + 0.08 * i, 0.26) + 0.1 * f;
    add(hypot(e, (z - 0.93 + 0.29 * i - 0.1 * f + 0.02 * sin(x * 5 + i)) * 0.95) - (i ? 0.076 : 0.09) - 0.008 * sin(x * 7 + y * 5 + i * 2), 1);
  }
  melt(limb(x, y, z, 0, -0.76, 1.0, 0, -0.9, 0.42, 0.085, 0.06), 0.06, 1);
  if (z > 0.7) {
    // Arms: two thin bones with a gap between them, and a hand with two claws.
    add(hypot(disc(ax - 0.82, y - 0.06 - 0.3 * (ax - 0.82), 0.17, 0.095), z - 1.06) - 0.055, 1);
    add(max(smin(line(ax, y, 0.64, 0.0, 0.52, 0.08, 0.06), line(ax, y, 0.64, 0.0, 0.53, -0.22, 0.05), 0.14), abs(z - 1.08) - 0.08), 1);
    // Skull.
    add(limb(x, y, z, 0, 0.4, 1.14, 0, -0.1, 1.18, 0.19, 0.2), 2);
    melt(egg(x, y + 0.22, z - 1.16, 0.27, 0.28, 0.24), 0.1, 2);
    melt(egg(x, y - 0.52, z - 1.12, 0.42, 0.3, 0.25), 0.1, 2);
    melt(egg(ax - 0.32, y - 0.8, z - 1.2, 0.16, 0.15, 0.15), 0.08, 2);
    melt(egg(ax - 0.38, y - 0.32, z - 1.1, 0.15, 0.16, 0.14), 0.08, 2);
    carve(egg(ax - 0.205, y - 0.47, z - 1.38, 0.13, 0.17, 0.24), 0.03, 3);
    carve(egg(ax - 0.1, y + 0.3, z - 1.37, 0.05, 0.06, 0.09), 0.015, 4);
  }
  return dist();
}, { step: 0.55, defaults: { nostril: '#3c3038' } });

// --- Jibii: Kapone' ------------------------------------------------------------------------------------
// A chubby fox in a hood, wiping its mouth with one mitten, its thick tail curled round in front.

model('6a5e91e8', 'Jibii', 'Kapone\'', 'body back ear face eye brow cheek paw cuff belly tail', { back: 'body', ear: 'body', brow: 'body', cheek: 'face', cuff: 'belly', belly: 'face', paw: 'body', tail: 'paw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.12, 1.06, -0.02, 0.1), 1);
  // Hood.
  const arch = hypot(ax, max(v - 0.06, 0) * 1.02) - 0.93;
  add(smax(smax(arch, max(-1.02 - v, -0.34 - n), 0.12), n + 0.16 * x * x - 0.46, 0.34), 0);
  // Ears with a hollow in front.
  const p = (ax - 0.62) * 0.86 - (v - 0.84) * 0.5, q = (v - 0.84) * 0.86 + (ax - 0.62) * 0.5;
  add(smax(poly(p, q, [-0.2, -0.2, 0.2, -0.2, 0.08, 0.13, -0.08, 0.13]) - 0.085, abs(n - 0.24) - 0.13, 0.08), 2);
  carve(max(poly(p, q, [-0.13, -0.2, 0.13, -0.2, 0.05, 0.09, -0.05, 0.09]), 0.27 - n), 0.03, 2);
  if (n > 0) {
    // Face: a forehead over two hanging cheeks.
    const f = smin(disc(x, v - 0.22, 0.68, 0.53), disc(ax - 0.42, v + 0.06, 0.37, 0.29), 0.12);
    carve(max(f - 0.035, 0.2 - n), 0.07, 0);
    add(smax(egg(x, v - 0.08, n - 0.06, 0.96, 0.86, 0.56), f, 0.13), 3);
    if (material() === 3) paint(disc(ax - 0.45, v + 0.07, 0.14, 0.11), 6);
    add(egg(ax - 0.37, v - 0.12, n - 0.55, 0.1, 0.115, 0.08), 4);
    add(egg((ax - 0.22) * 0.9 + (v - 0.36) * 0.44, (v - 0.36) * 0.9 - (ax - 0.22) * 0.44, n - 0.57, 0.115, 0.08, 0.065), 5);
    // Belly, tail with a ragged white end, cuff and mitten.
    add(box(x + 0.05, v + 0.7, n - 0.14, 0.86, 0.36, 0.38, 0.26), 9);
    add(smin(tube(x, v, n, [0.2, -0.8, 0.42, 0.2, 0.6, -0.66, 0.5, 0.27, 0.8, -0.42, 0.46, 0.2]), limb(x, v, n, 0.8, -0.42, 0.46, 0.86, -0.12, 0.34, 0.2, 0.05), 0.05), 10);
    if (material() === 10) paint(x - 0.3 + 0.42 * (v + 0.5) + 0.26 * abs(((v * 5.6 + 9) % 1) - 0.5) * 2 - 0.13, 9);
    add(ball(x + 0.85, v + 0.4, n - 0.36, 0.15), 8);
    add(egg((x + 0.46) * 0.97 - (v + 0.42) * 0.22, (v + 0.42) * 0.97 + (x + 0.46) * 0.22, n - 0.6, 0.36, 0.245, 0.21), 7);
    melt(limb(x, v, n, -0.2, -0.42, 0.66, 0.03, -0.19, 0.64, 0.14, 0.06), 0.05, 7);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1c1a20' } });

// --- AX Studio: Richard --------------------------------------------------------------------------------
// A little mushroom fellow sitting on the key: a smooth pointed cap pulled down over the face, two bead eyes
// and a pair of round feet.

model('346aa0a2', 'AX Studio', 'Richard', 'body head eye foot', { head: 'body', foot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.62, 0.2, 1.05, 0.12, 0.16), 0);
  melt(egg(x, v + 0.55, n - 0.02, 0.6, 0.42, 0.24), 0.12, 0);
  add(egg(ax - 0.56, v + 0.84, n - 0.24, 0.2, 0.25, 0.22), 3);
  // Head, its rim dipping at both sides and lifting in the middle.
  let h = smin(egg(x, v - 0.2, n - 0.12, 0.88, 0.42, 0.62), egg(x, v - 0.42, n - 0.06, 0.72, 0.68, 0.56), 0.22);
  h = smax(h, -(v + 0.12 - 0.16 * smooth(0.45, 0, ax) - 0.1 * smooth(0.6, 0.9, ax)), 0.12);
  add(h, 1);
  if (n > 0.3) add(ball(ax - 0.29, v - 0.33, n - 0.68, 0.105), 2);
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- KeyCapCustoms: Alpacaps ---------------------------------------------------------------------------
// An alpaca's head as a cube of curly wool, with a small bare face let into the front and two upright ears.

/** Curls: round lumps packed over the surface. 0 in the seams, 1 on top. */
const alpacapsWool = (x, y, z) => {
  const X = x / 0.28, Y = y / 0.28, Z = z / 0.28, i = round(X), j = round(Y), k = round(Z);
  let a = 9;
  for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++) for (let r = k - 1; r <= k + 1; r++) {
    const e = sin(p * 12.9 + q * 78.2 + r * 37.7) * 43.7, f = e - floor(e), g = (f * 17.3) % 1, h = (f * 53.7) % 1;
    a = min(a, (X - p - 0.5 * (f - 0.5)) ** 2 + (Y - q - 0.5 * (g - 0.5)) ** 2 + (Z - r - 0.5 * (h - 0.5)) ** 2);
  }
  return max(0, 1 - a);
};

model('48d7583a', 'KeyCapCustoms', 'Alpacaps', 'body face ear eye glint nose', { ear: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.98, 0.22, 1.3, 0.42, 0.18), 0);
  if (dist() < 0.14) swell(0.15 * alpacapsWool(x, y, z) - 0.09);
  add(egg(ax - 0.76 - 0.12 * (v - 0.95), v - 0.92, n - 0.04, 0.18, 0.31, 0.15), 2);
  carve(egg(ax - 0.76 - 0.12 * (v - 0.95), v - 0.91, n - 0.19, 0.1, 0.22, 0.08), 0.03, 2);
  if (n > 0.1) {
    const f = rect(x, v + 0.04, 0.68, 0.42, 0.34);
    carve(max(f, 0.34 - n), 0.06, 0);
    add(max(f - 0.03, n - 0.4, 0.2 - n), 1);
    // Muzzle in two halves under a broad dark nose.
    melt(egg(ax - 0.13, v + 0.2, n - 0.42, 0.21, 0.2, 0.2), 0.05, 1);
    melt(egg(x, v - 0.08, n - 0.4, 0.2, 0.24, 0.14), 0.08, 1);
    if (n > 0.4) carve(line(x, v, 0, -0.36, 0, -0.06, 0.028), 0.02, 5);
    add(smax(poly(ax, v, [0, 0.2, 0.17, 0.17, 0.22, 0.09, 0.08, -0.06, 0, -0.09]) - 0.025, abs(n - 0.56) - 0.09, 0.07), 5);
    add(egg(ax - 0.46, v - 0.08, n - 0.42, 0.115, 0.12, 0.09), 3);
    if (material() === 3) paint(disc(ax - 0.44, v - 0.12, 0.042), 4);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1b181b', nose: '#221c1e', glint: '#f4f0ea' } });

// --- Namong: Lila --------------------------------------------------------------------------------------
// A pixie in a hooded suit with a lion's head for a hat: ski goggles, spiral horns and round ears above, big
// eyes under the fringe, pointed ears, two round paws and an oval belly.

const lilaHat = [0, 1.02, 0.5, 0.98, 0.78, 0.74, 0.9, 0.42, 0.97, 0.02, 0.7, 0.2, 0.52, -0.02, 0.34, 0.19, 0.16, 0.06, 0, 0.15];

model('e76bb90f', 'Namong', 'Lila', 'body face hat frame lens horn hornr pupil eye lid shine nose inner paw belly mouth', { hat: 'body', lens: 'hat', hornr: 'horn', horn: 'frame', pupil: 'lens', nose: 'frame', inner: 'face', lid: 'face', paw: 'face', belly: 'hat', mouth: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.14, 1.04, 0.08, 0.12), 0);
  melt(egg(x, v + 0.02, n - 0.02, 0.82, 0.72, 0.58), 0.1, 0);
  melt(box(x, v + 0.76, n - 0.1, 0.84, 0.32, 0.34, 0.22), 0.1, 0);
  // Ears of the pixie, horns and round ears of the hat.
  const p = (ax - 0.93) * 0.95 - (v - 0.08) * 0.3, q = (v - 0.08) * 0.95 + (ax - 0.93) * 0.3;
  add(egg(p, q, n - 0.16, 0.12, 0.27, 0.1), 1);
  carve(egg(p, q, n - 0.27, 0.06, 0.18, 0.07), 0.02, 1);
  const hu = (ax - 0.86) * 0.92 - (v - 0.68) * 0.39, hv = (v - 0.68) * 0.92 + (ax - 0.86) * 0.39, bend = hu + 0.5 * max(hv, 0) ** 2;
  add(smax(hypot(bend, n - 0.3) - 0.185 + 0.42 * max(hv + 0.02, 0) ** 1.6 - 0.022 * sin(hv * 30 + hu * 9), abs(hv - 0.04) - 0.3, 0.09) * 0.8, x < 0 ? 5 : 6);
  add(egg(ax - 0.44, v - 0.98, n - 0.12, 0.17, 0.16, 0.12), 2);
  if (material() === 2) paint(max(disc(ax - 0.44, v - 0.99, 0.095, 0.085), 0.12 - n), 12);
  if (n > 0) {
    // Face let into the hood.
    const f = rect(x, v + 0.17, 0.58, 0.41, 0.33);
    carve(max(f - 0.035, 0.24 - n), 0.06, 0);
    add(smax(egg(x, v + 0.18, n - 0.1, 0.86, 0.7, 0.5), f, 0.08), 1);
    if (material() === 1 && ax < 0.6) {
      const e = disc(ax - 0.29, v + 0.15, 0.135, 0.185);
      paint(max(disc(ax - 0.31, v + 0.13, 0.2, 0.25), -(v + 0.03) + 0.3 * (0.3 - ax)), 9);
      paint(e, 8);
      paint(disc(x - (x < 0 ? -0.285 : 0.285) - 0.04, v + 0.06, 0.042, 0.05), 10);
      paint(max(disc(x, v + 0.36, 0.1, 0.12), v + 0.36), 15);
    }
    // Hat, fringed below, with a muzzle of its own.
    add(smax(max(poly(ax, v, lilaHat) * 0.9, -0.1 - n), n + 0.34 * x * x + 0.5 * max(v - 0.45, 0) ** 2 - 0.6, 0.1), 2);
    melt(egg(ax - 0.13, v - 0.17, n - 0.6, 0.15, 0.13, 0.12), 0.05, 2);
    // Goggles.
    const g = smax(rect(x, v - 0.6, 0.58, 0.28, 0.15), -disc(x, v - 0.3, 0.17, 0.17), 0.08), w = n + 0.34 * x * x;
    add(max(g + 0.06, abs(w - 0.62) - 0.08), 4);
    if (material() === 4) paint(disc(ax - 0.27, v - 0.61, 0.095, 0.075), 7);
    add(smax(abs(g + 0.05) - 0.058, abs(w - 0.68) - 0.11, 0.04), 3);
    add(egg(x, v - 0.32, n - 0.74, 0.11, 0.085, 0.08), 11);
    // Arms, paws, belly.
    melt(limb(ax, v, n, 0.84, -0.46, 0.14, 0.68, -0.66, 0.36, 0.2, 0.2), 0.08, 0);
    add(ball(ax - 0.67, v + 0.7, n - 0.52, 0.185), 13);
    add(egg(x, v + 0.86, n - 0.4, 0.39, 0.16, 0.12), 14);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#26242a', shine: '#f6f4f2' } });

// --- Aero Keys: Lumin ----------------------------------------------------------------------------------
// A plump star creature that covers a block of small lumps from edge to edge: stubby points for arms on the top
// corners, a round head between them with a tip that curls over, and two tall eyes. Those called Oogi have slits for
// eyes and a wide open grin.

const luminSlit = [0.1, 0.2, 0.2, 0.33, 0.52, 0.48, 0.5, 0.3, 0.34, 0.2];
const lumin = (oogi) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.1, 0.98, 0.04, 0.1), 1);
  if (dist() < 0.1) swell(0.07 * abs(sin((abs(x) > abs(y) ? y : x) * 7 + 1) * sin(z * 8 + 0.6)) - 0.02);
  // Body, head, arms and feet run into each other.
  let d = smin(box(x, v + 0.21, n - 0.04, 0.93, 0.77, 0.42, 0.28), egg(x, v + 0.24, n - 0.06, 0.92, 0.78, 0.54), 0.1);
  d = smin(d, egg(x, v - 0.36, n - 0.12, 0.54, 0.64, 0.42), 0.12);
  d = smin(d, limb(ax, v, n, 0.62, 0.3, 0.1, 0.92, 0.62, 0.18, 0.32, 0.12), 0.1);
  d = smin(d, limb(ax, v, n, 0.6, -0.6, 0.06, 0.82, -0.84, 0.06, 0.32, 0.2), 0.14);
  d = smin(d, limb(x, v, n, 0.02, 0.86, 0.2, 0.26, 0.98, 0.26, 0.17, 0.05), 0.06);
  add(d, 0);
  if (oogi && n > 0.2) {
    if (ax < 0.7 && abs(v) < 0.6) {
      const k = clamp(1 - (x / 0.56) ** 2, 0, 1), hi = 0.12 - 0.14 * k, lo = 0.12 - 0.52 * sqrt(k);
      carve(max(min(poly(ax, v, luminSlit), max(v - hi, lo - v, ax - 0.55) * 0.7), 0.42 - n), 0.03, 2);
    }
  } else if (n > 0.2) add(egg(ax - 0.27, v - 0.3, n - 0.5, 0.105, 0.19, 0.09), 2);
  return dist();
};

model('67a0be60', 'Aero Keys', 'Lumin', 'body block eye', {}, lumin(false), { step: 0.7, shapes: { oogi: { map: lumin(true), of: (name) => name.includes('Oogi') } } });

// --- BG Caps: Trapped ----------------------------------------------------------------------------------
// A plain key with a face pushing up through the skin of the top: brows, a long nose and pursed lips.

model('f1ae33c4', 'BG Caps', 'Trapped', 'body', {}, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.72, 0.07, 0.0, 1.1), 0);
  if (z > 0.9 && ax < 0.6) {
    // Drawn in the plane of the top: X across, u up the face, t out of it.
    const X = ax * 0.88, u = (y - 0.04) * 0.88, t = z - 1.1;
    melt(egg(X, u, t + 0.03, 0.4, 0.46, 0.09), 0.14, 0);
    carve(egg(X - 0.17, u - 0.2, t - 0.13, 0.13, 0.1, 0.12), 0.07, 0);
    melt(tube(X, u, t, [0, 0.33, 0.07, 0.05, 0.17, 0.37, 0.09, 0.06, 0.36, 0.26, 0.0, 0.05]), 0.05, 0);
    melt(limb(X, u, t, 0, 0.33, 0.07, 0, -0.02, 0.19, 0.05, 0.075), 0.05, 0);
    melt(ball(X - 0.075, u + 0.03, t - 0.1, 0.05), 0.03, 0);
    // Lips, and the chin below them.
    add(egg(X - 0.05, u + 0.205, t - 0.07, 0.12, 0.05, 0.085), 0);
    add(egg(X, u + 0.315, t - 0.07, 0.13, 0.05, 0.08), 0);
    melt(egg(X, u + 0.46, t - 0.0, 0.16, 0.08, 0.09), 0.08, 0);
  }
  return dist();
}, { step: 0.7 });

// --- Girlycaps Studios: Cattie -------------------------------------------------------------------------
// A cat wrapped in a shawl that is tied under the chin: bead eyes, a whiskered muzzle, toes peeping out below.

model('18d41fdc', 'Girlycaps Studios', 'Cattie', 'body face eye nose muzzle ear inner whisker', { muzzle: 'face', ear: 'body', inner: 'muzzle', whisker: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.34, 1.2, 0.26, 0.28), 0);
  melt(egg(x, v - 0.1, n - 0.0, 0.92, 0.94, 0.5), 0.16, 0);
  const f = lerp(disc(x, v - 0.15, 0.73, 0.73), rect(x, v - 0.15, 0.72, 0.72, 0.6), 0.6);
  // Pleats that sweep round from the knot.
  if (dist() < 0.08 && v < 0.35 && f > 0.1) swell(0.035 * sin(f * 26 + 1.2 * v) * smooth(0.35, 0.0, v) * smooth(0.1, 0.18, f));
  const p = (ax - 0.68) * 0.88 - (v - 0.86) * 0.47, q = (v - 0.86) * 0.88 + (ax - 0.68) * 0.47;
  add(smax(poly(p, q, [-0.2, -0.24, 0.2, -0.24, 0.07, 0.17, -0.06, 0.17]) - 0.08, abs(n - 0.16) - 0.14, 0.1), 5);
  carve(max(poly(p, q, [-0.13, -0.26, 0.13, -0.26, 0.03, 0.14, -0.02, 0.14]), 0.21 - n), 0.03, 6);
  if (n > -0.1) {
    melt(hypot(f - 0.05, n - 0.34) - 0.09, 0.1, 0);
    carve(max(f, 0.1 - n), 0.03, 0);
    add(smax(egg(x, v - 0.16, n - 0.04, 0.86, 0.86, 0.52), f - 0.04, 0.05), 1);
    add(ball(ax - 0.34, v - 0.42, n - 0.5, 0.1), 2);
    add(egg(ax - 0.185, v - 0.04, n - 0.56, 0.215, 0.2, 0.13), 4);
    if (material() === 4 && ax > 0.1) carve(max(min(line(ax, v, 0.14, 0.04, 0.4, 0.09, 0.012), line(ax, v, 0.14, 0.0, 0.4, -0.02, 0.012), line(ax, v, 0.13, -0.04, 0.36, -0.13, 0.012)), 0.5 - n), 0.02, 7);
    add(egg(x, v - 0.22, n - 0.63, 0.085, 0.07, 0.08), 3);
    // The knot and its two ends.
    add(limb(ax, v, n, 0.1, -0.7, 0.46, 0.62, -0.42, 0.34, 0.07, 0.09), 0);
    add(min(limb(ax, v, n, 0.03, -0.74, 0.48, 0.26, -0.94, 0.4, 0.05, 0.085), limb(ax, v, n, 0.02, -0.76, 0.48, 0.09, -1.0, 0.4, 0.05, 0.08)), 0);
    add(ball(x, v + 0.7, n - 0.53, 0.11), 0);
    add(ball(every(ax - 0.78, 3, 0.15), v + 0.99, n - 0.36, 0.09), 0);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1b191e', nose: '#1b191e' } });

// --- KeyCravings: Uruk-Key / Art Series ----------------------------------------------------------------
// The orc of the Multishot Series, painted by hand: a thin square plate, a scowling face with a gash through one
// eye and a stitched cross over the other, tusks standing up out of a thrust jaw, two pairs of horns.

const urukArtC = cos(0.22), urukArtS = sin(0.22);

model('dff9b7c', 'KeyCravings', 'Uruk-Key / Art Series', 'body plate shade horn eye nose tusk scar gash', { plate: 'body', shade: 'plate', nose: 'body', tusk: 'horn', scar: 'tusk' }, (x, y, z) => {
  const ax = abs(x), v = y * urukArtC + (z - 0.5) * urukArtS, n = (z - 0.5) * urukArtC - y * urukArtS;
  begin();
  add(cap(x, y, z, 0.98, 0.05, 0, 0.26), 1);
  if (z > 0.05) {
    // Skull, cheeks and jaw as one smooth mask, with folds over a high forehead.
    melt(egg(x, v - 0.22, n + 0.02, 0.77, 0.74, 0.5), 0.06, 0);
    melt(box(x, v + 0.5, n + 0.06, 0.78, 0.46, 0.44, 0.34), 0.14, 0);
    if (dist() < 0.06 && v > 0.12) swell(0.022 * sin(v * 22 - 5 * ax * ax + 1.2) * smooth(0.12, 0.25, v));
    if (n > 0.2) raise(tube(x, v, 0, [0.0, 0.02, 0, 0.022, 0.04, 0.34, 0, 0.028, -0.06, 0.72, 0, 0.014]), 0.03, 7, 0.02);
    // Short thick horns, one pair on the temples and one on the crown.
    add(tube(ax, v, n, [0.76, 0.2, 0.12, 0.17, 0.92, 0.32, 0.4, 0.15, 0.96, 0.48, 0.66, 0.03]), 3);
    add(tube(ax, v, n, [0.46, 0.64, 0.1, 0.16, 0.56, 0.76, 0.38, 0.13, 0.58, 0.9, 0.64, 0.03]), 3);
    if (dist() > 0.55) return dist() - 0.4;
    // Cheeks folding out into ragged ears, hollow below the eye.
    melt(limb(ax, v, n, 0.52, -0.46, 0.12, 0.98, -0.1, 0.16, 0.22, 0.06), 0.12, 0);
    carve(limb(ax, v, n, 0.66, -0.44, 0.48, 0.92, -0.2, 0.34, 0.12, 0.05), 0.06, 2);
    if (n > 0) {
      // Eyes slanting to the nose under a hard brow.
      const p = (ax - 0.36) * 0.94 + (v + 0.23) * 0.34, q = (v + 0.23) * 0.94 - (ax - 0.36) * 0.34;
      carve(egg(p, q - 0.01, n - 0.52, 0.35, 0.2, 0.22), 0.03, 2);
      add(egg(p, q + 0.01, n - 0.34, 0.32, 0.165, 0.18), 4);
      melt(tube(ax, v, n, [0.0, -0.1, 0.48, 0.08, 0.34, 0.07, 0.47, 0.075, 0.68, 0.2, 0.3, 0.06]), 0.06, 0);
      // The gash, above and below the eye on one side.
      if (material() === 0) paint(max(min(poly(x, v, [-0.36, 0.04, -0.2, 0.0, -0.12, 0.24, -0.16, 0.5, -0.22, 0.28, -0.28, 0.2]), poly(x, v, [-0.42, -0.34, -0.24, -0.36, -0.29, -0.54])), 0.25 - n), 8);
      // Snub nose with two round nostrils.
      add(tube(x, v, n, [0, -0.14, 0.48, 0.08, 0, -0.27, 0.58, 0.13, 0, -0.4, 0.5, 0.06]), 5);
      carve(egg(ax - 0.06, v + 0.29, n - 0.71, 0.035, 0.06, 0.06), 0.015, 8);
      // Broad jaw thrust out below a slack mouth.
      carve(tube(ax, v, n, [0, -0.6, 0.52, 0.06, 0.5, -0.61, 0.42, 0.05]), 0.04, 2);
      melt(tube(ax, v, n, [0, -0.83, 0.38, 0.18, 0.46, -0.81, 0.34, 0.19, 0.72, -0.72, 0.12, 0.16]), 0.04, 0);
      add(tube(ax, v, n, [0.36, -0.72, 0.44, 0.16, 0.42, -0.56, 0.54, 0.13, 0.39, -0.32, 0.62, 0.03]), 6);
      // The stitch.
      raise(min(line(x, v, 0.28, 0.3, 0.46, 0.5, 0.03), line(x, v, 0.27, 0.47, 0.48, 0.34, 0.03)), 0.03, 7, 0.015);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', gash: '#1a1418' } });
