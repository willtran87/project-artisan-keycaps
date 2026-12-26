// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, bowTie, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models66.js';
import { onKey as a2Key, across as a2U, along as a2V } from '../art/faces.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Emotikeys: Damon --------------------------------------------------------------------------------------
// A skull with round white eyes and five upper teeth on a raised plate, a wet brain slipping down over its forehead
// with a snout poking out from under it, and two furry arms that hug the key from behind.

model('fc09441c', 'Emotikeys', 'Damon', 'body plate skull eye tooth brain band arm fur hand hole', { plate: 'body', skull: 'body', brain: 'skull', band: 'skull', arm: 'plate', fur: 'skull', hand: 'fur', hole: 'plate' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.08, 1.24, 0.36, 0.08), 0);
  const near = min(dist() - 0.36, ball(x, v - 0.45, n - 0.3, 0.92));
  if (near > 0.1) return near;
  // Arms down both sides, a tuft of fur at each shoulder, fists on the front corners.
  melt(tube(ax, v, n, [0.9, 0.3, 0.1, 0.17, 0.96, -0.2, 0.16, 0.16, 0.84, -0.56, 0.32, 0.14]), 0.05, 7);
  let f = egg(ax - 0.95, v - 0.3, n - 0.34, 0.2, 0.46, 0.27);
  if (f < 0.06) f += 0.02 * sin(v * 30 - ax * 30 + 5 * noise(x * 4, v * 4, n * 4, 3));
  add(f, 8);
  if (v < -0.3) {
    add(egg(ax - 0.84, v + 0.68, n - 0.4, 0.17, 0.2, 0.17), 9);
    const w = every(v + 0.68 - 0.4 * (ax - 0.7), 4, 0.105);
    add(limb(ax, w, n, 0.82, 0, 0.54, 0.6, 0, 0.47, 0.048), 9);
  }
  if (n > 0) {
    // The plate, with strings of flesh hanging below the skull.
    add(slab(rect(x, v - 0.12, 0.73, 0.71, 0.16), n, 0, 0.47, 0.08), 1);
    if (material() === 1 && dist() < 0.06 && v < -0.12 && v > -0.5) swell((0.035 * sin(x * 44 + 5 * noise(x * 3, v * 5, 1, 4)) + 0.02) * smooth(0.68, 0.5, ax));
    // Skull: two great rings of bone, cheek to cheek, over a hollow nose.
    add(smax(egg(x, v - 0.13, n - 0.42, 0.68, 0.42, 0.26), n - 0.62, 0.1), 2);
    melt(egg(x, v + 0.12, n - 0.48, 0.32, 0.2, 0.2), 0.06, 2);
    const u = ax - 0.33, w = v - 0.11, r = hypot(u, w);
    melt(hypot(r - 0.25, n - 0.58) - 0.055, 0.05, 2);
    carve(egg(u, w, n - 0.7, 0.215, 0.215, 0.17), 0.03, 2);
    carve(max(abs(r - 0.17) - 0.012, 0.5 - n), 0.02, 10);
    add(ball(u, w, n - 0.55, 0.15), 3);
    carve(egg(ax - 0.05, v + 0.04, n - 0.68, 0.048, 0.12, 0.12), 0.025, 10);
    // Teeth.
    add(egg(x, v + 0.26, n - 0.5, 0.27, 0.09, 0.12), 10);
    add(box(every(x, 5, 0.108), v + 0.34 - 0.3 * x * x, n - 0.6, 0.038, 0.115, 0.06, 0.02), 4);
  }
  if (v > 0.2) {
    // Brow of raw flesh, then the brain that hangs lowest at the temples, and the snout.
    add(tube(ax, v, n, [0, 0.56, 0.62, 0.075, 0.3, 0.6, 0.62, 0.065, 0.62, 0.42, 0.5, 0.055]), 6);
    let b = egg(x, v - 0.86, n - 0.34, 0.8, 0.32, 0.32);
    b = smin(b, limb(ax, v, n, 0.5, 0.78, 0.46, 0.7, 0.54, 0.42, 0.2, 0.13), 0.14);
    if (b < 0.08) b -= 0.05 * (abs(sin(x * 7 + 3 * noise(x * 3, v * 3, n * 3, 5)) * sin(v * 8 + 3 * noise(x * 3, v * 3, n * 3, 9))) - 0.4);
    add(b, 5);
    add(egg(x, v - 0.72, n - 0.74, 0.29, 0.1, 0.12), 2);
    melt(ball(x, v - 0.72, n - 0.8, 0.105), 0.05, 2);
    carve(egg(ax - 0.1, v - 0.7, n - 0.88, 0.05, 0.035, 0.07), 0.02, 10);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f2ee', tooth: '#f4f2ee' } });

// --- Grimey as Fuck: HWS x GAF: Garbage Keyng -------------------------------------------------------------------
// A heap of rubbish over a shaggy key: two melting faces, a crossed-out eye, a bandaged lump, a bowling ball, a shell
// and a long knobbly cane down the right side.

const keyngC = cos(0.34), keyngS = sin(0.34);
const KEYNG_SKIN = [-0.66, 0.1, -0.5, 0.2, -0.3, 0.18, -0.18, 0.06, -0.24, -0.12, -0.32, -0.2, -0.31, -0.46, -0.37, -0.52, -0.42, -0.36, -0.47, -0.36, -0.51, -0.6, -0.58, -0.58, -0.6, -0.38, -0.7, -0.44, -0.72, -0.16];
const KEYNG_LEAF = [-0.98, -0.16, -0.8, -0.22, -0.7, 0.1, -0.68, 0.36, -0.8, 0.52, -0.92, 0.54, -0.86, 0.42, -1.04, 0.36, -0.94, 0.24, -1.08, 0.12, -0.95, 0.06];

model('a2e2a0b6', 'Grimey as Fuck', 'HWS x GAF - Garbage Keyng', 'body fur mask eye hole patch shell cane', { fur: 'body', mask: 'body', eye: 'mask', hole: 'body', patch: 'mask', shell: 'mask', cane: 'mask' }, (x, y, z) => {
  const Z = z - 0.8, v = y * keyngC + Z * keyngS, n = Z * keyngC - y * keyngS;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.1, 0, 1.2), n - 0.12, 0.1), 0);
  if (dist() > 0.8) return dist() - 0.55;
  const near = dist() < 0.12;
  if (near) {
    // Fur in locks over the front and the left, woven knots down the right.
    if (x > 0.72 && x > -y) swell(0.045 * abs(sin(y * 15) * sin(z * 12 + 1.5 * round(y * 4.8))) - 0.02);
    else { const w = noise(x * 2.4, z * 2.4, y * 2.4, 6), q = sin((x + 0.35 * v) * 15 + 8 * w), t = noise(x * 6 + w * 5, z * 2.4, y * 6, 2); swell((0.07 * q * t + 0.05 * (t - 0.4)) * smooth(0, 0.35, z)); paint(-1, 1); }
  }
  if (n < -0.3) return dist();
  // Locks hanging over the front edge.
  if (v < -0.4) { const u = x + 0.16 * sin(v * 6), k = every(u + 0.02, 9, 0.2); add(limb(k, v + 0.1 * sin(u * 9), n, 0, -0.55, 0.1, 0.05, -0.95, -0.12, 0.11, 0.03), 1); }
  // The curl on the front left corner and the crumpled leaf behind it.
  add(ring(x + 0.76, v + 0.82, n - 0.04, 0.12, 0.075), 2);
  { const d = poly(x, v, KEYNG_LEAF); add(slab(d, n - 0.12 * sin(v * 9 + x * 5), -0.1, 0.12, 0.05), 5); }
  // Lower face: a smooth mask with a melting mouth on the left and a bulging eye, two slits for a nose.
  melt(egg(x + 0.42, v + 0.22, n - 0.02, 0.38, 0.5, 0.3), 0.04, 2);
  add(tube(x, v, n, [-0.55, -0.52, 0.1, 0.17, -0.1, -0.52, 0.16, 0.2, 0.14, -0.38, 0.16, 0.16, 0.2, 0.0, 0.16, 0.16]), 2);
  melt(egg(x + 0.42, v + 0.22, n - 0.04, 0.36, 0.46, 0.3), 0.08, 2);
  if (n > 0.05) {
    // Its skin runs down over the other in three drips.
    const e = poly(x, v, KEYNG_SKIN);
    if (e < 0.2) { carve(max(abs(e - 0.02) - 0.022, 0.12 - n), 0.03, v < 0 ? 4 : 2); if (material() === 2) swell(0.05 * smooth(0.02, -0.06, e)); }
    carve(tube(x, v, n, [-0.6, 0.02, 0.28, 0.012, -0.52, 0.08, 0.34, 0.014, -0.46, 0.05, 0.36, 0.012]), 0.03, 4);
    carve(egg(x + 0.38, v - 0.03, n - 0.4, 0.05, 0.07, 0.1), 0.03, 4);
    carve(egg(x + 0.13, v + 0.27, n - 0.34, 0.17, 0.17, 0.14), 0.04, 4);
    add(ball(x + 0.14, v + 0.28, n - 0.24, 0.14), 3);
    carve(egg(abs(x + 0.02) - 0.065, v + 0.53, n - 0.38, 0.036, 0.075, 0.09), 0.02, 4);
  }
  if (v > 0) {
    // Upper face, its open mouth and its one round eye; a crossed-out eye between the two.
    add(egg(x + 0.38, v - 0.68, n + 0.02, 0.38, 0.4, 0.3), 2);
    carve(egg(x + 0.4, v - 0.58, n - 0.29, 0.06, 0.09, 0.1), 0.03, 4);
    carve(egg(x + 0.17, v - 0.76, n - 0.27, 0.15, 0.15, 0.12), 0.03, 4);
    add(ball(x + 0.18, v - 0.75, n - 0.16, 0.13), 3);
    const p = x + 0.38, q = v - 0.27;
    add(ball(p, q, n - 0.18, 0.14), 3);
    if (material() === 3) carve(max(min(abs(p + q), abs(p - q)) * 0.7 - 0.018, hypot(p, q) - 0.11), 0.02, 4);
    // The bandaged lump.
    add(egg(x - 0.2, v - 0.46, n - 0.08, 0.34, 0.46, 0.38), 2);
    melt(egg(x - 0.42, v - 0.24, n - 0.08, 0.2, 0.2, 0.26), 0.1, 2);
    if (n > 0.2) {
      const d = min(rect(x - 0.12, v - 0.5, 0.15, 0.17, 0.05), poly(x, v, [0.05, 0.56, 0.42, 0.34, 0.4, 0.5, 0.2, 0.64]));
      if (abs(d) < 0.3) { raise(d, 0.045, 5); carve(max(abs(d + 0.02) - 0.012, 0.2 - n), 0.02, 4); }
    }
  }
  // Bowling ball, shell, cane.
  add(ball(x - 0.4, v - 0.1, n - 0.2, 0.2), 2);
  if (material() === 2 && n > 0.3) carve(min(ball(x - 0.32, v - 0.1, n - 0.38, 0.034), ball(x - 0.43, v - 0.15, n - 0.4, 0.034), ball(x - 0.41, v - 0.03, n - 0.38, 0.034)), 0.02, 4);
  const sx = x - 0.47, sv = v + 0.6, t = atan2(sx, sv), sr = hypot(sx, sv);
  if (sr < 0.7) { const d = smax(sr - 0.42, (abs(t) - 0.78) * 0.4, 0.06); add(smax(d, abs(n - 0.2) - 0.13 - 0.03 * abs(sin(t * 9)) + 0.25 * sr * sr, 0.05) * 0.8, 6); }
  add(tube(x, v, n, [0.64, 0.92, 0.12, 0.09, 0.76, 0.84, 0.16, 0.08, 0.77, -0.38, 0.16, 0.085, 0.66, -0.56, 0.16, 0.1, 0.5, -0.6, 0.14, 0.09]), 7);
  { let k = ball(x - 0.7, v - 0.3, n - 0.2, 0.15); if (k < 0.05) k += 0.02 * sin(x * 40) * sin(v * 40); add(k, 7); }
  add(min(ball(x - 0.5, v - 0.86, n - 0.18, 0.1), ball(x - 0.42, v - 0.76, n - 0.24, 0.09)), 7);
  return dist();
}, { name: 'HWS x GAF: Garbage Keyng', step: 0.6, defaults: { hole: '#2b2c30' } });

// --- Hellbent Caps: blanks -----------------------------------------------------------------------------------
// A tall plain key with a coat of glossy resin poured over the top face.

model('9fecfd84', 'Hellbent Caps', 'blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.02, 1.2), 0);
  if (z > 1) add(slab(rect(x, y - 0.04, 0.7 + 0.012 * sin(y * 16 + x), 0.7, 0.17), z, 1.13, 1.25, 0.09), 1);
  return dist();
}, { step: 0.8 });

// --- Jibii: Ma nia' ------------------------------------------------------------------------------------------
// A flat, sulky cat: the whole top is the face, with two heavy cheeks hanging over the front, tiny folded ears, a coat
// with a red lining and a bow tie.

const maniaC = cos(0.42), maniaS = sin(0.42);

model('e802dffd', 'Jibii', 'Ma nia\'', 'body face eye nose blush ear trim bow knot', { face: 'body', nose: 'ear', ear: 'face', trim: 'body', bow: 'trim', knot: 'blush' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.7, v = y * maniaC + Z * maniaS, n = Z * maniaC - y * maniaS;
  begin();
  // The coat: a low cushion, fullest at the front corners.
  add(cap(x, y, z, 0.9, 0.16, 0, 0.62), 0);
  if (dist() > 1.05) return dist() - 0.85;
  melt(egg(ax - 0.76, y + 0.76, z - 0.3, 0.28, 0.27, 0.26), 0.1, 0);
  melt(egg(ax - 0.78, y - 0.72, z - 0.4, 0.26, 0.26, 0.24), 0.1, 0);
  // Lining, seen round the back and the sides of the head.
  add(slab(rect(x, v - 0.14, 0.92, 0.82, 0.24), n, -0.35, 0.02, 0.08), 6);
  if (material() === 6) carve(abs(n + 0.1) - 0.016, 0.03, 6);
  // The head.
  let h = smax(rect(x, v - 0.16, 0.86, 0.76, 0.24), abs(n) - 0.2 + 0.1 * (x * x + v * v), 0.26);
  h = smin(h, egg(ax - 0.42, v + 0.4, n - 0.04, 0.46, 0.42, 0.33), 0.09);
  add(h, 1);
  melt(egg(x, v + 0.62, n - 0.04, 0.2, 0.2, 0.2), 0.04, 1);
  if (n > 0) {
    melt(egg(x, v + 0.05, n - 0.2, 0.22, 0.2, 0.12), 0.12, 1);
    // The cleft of the muzzle, a frown and fine creases fanning out over the forehead.
    carve(tube(x, v, n, [0, -0.12, 0.36, 0.012, 0, -0.42, 0.34, 0.03, 0, -0.62, 0.26, 0.04]), 0.07, 1);
    if (material() === 1 && dist() < 0.05 && v > 0.12) { const a = atan2(x, v + 0.25); swell(0.005 * sin(a * 30 + 5 * noise(x * 4, v * 4, 1, 3)) * smooth(0.14, 0.4, v) * smooth(0.85, 0.6, v)); }
    melt(limb(ax, v, n, 0.1, 0.22, 0.21, 0.17, 0.4, 0.19, 0.05, 0.03), 0.05, 1);
    carve(egg(ax - 0.19, v - 0.33, n - 0.26, 0.05, 0.07, 0.07), 0.05, 1);
    paint(max(hypot(ax - 0.46, v + 0.2) - 0.145, -n), 4);
    add(egg(ax - 0.34, v - 0.09, n - 0.24, 0.1, 0.105, 0.1), 2);
    add(smax(poly(x, v, [-0.15, 0.02, 0.15, 0.02, 0.03, -0.17, -0.03, -0.17]) - 0.02, abs(n - 0.32) - 0.08, 0.05), 3);
  }
  // Ears, folded forward, with a hollow in front of each.
  if (v > 0.4) {
    carve(egg(ax - 0.58, v - 0.66, n - 0.24, 0.13, 0.12, 0.12), 0.05, 1);
    add(smax(egg(ax - 0.67, v - 0.76, n - 0.2, 0.21, 0.18, 0.18), -egg(ax - 0.58, v - 0.66, n - 0.28, 0.14, 0.13, 0.16), 0.03), 5);
  }
  // Bow tie at the front edge.
  if (y < -0.4) {
    const q = z - 0.44 + 0.08 * ax, g = y + 0.98 - 0.06 * ax;
    add(smax(max(abs(q) - 0.03 - 0.36 * ax + 0.16 * ax * ax, ax - 0.52), abs(g) - 0.11, 0.05) * 0.85, 7);
    if (material() === 7) carve(hypot(q - 0.02, g + 0.13) - 0.03, 0.05, 7);
    add(egg(x, y + 1.06, z - 0.45, 0.11, 0.1, 0.115), 8);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#26262a', blush: '#f29aa0' } });

// --- Jusherhoe: Tohunga --------------------------------------------------------------------------------------
// An old, deeply lined face as big as the key: empty eye holes, a huge nose with a dent below it, a heavy crooked lip and
// the fingers of one hand laid along the jaw.

model('4715bf92', 'Jusherhoe', 'Tohunga', 'body hole nail', { hole: 'body', nail: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.05, 1.2, 0.2, 0.1), 0);
  const near = min(dist() - 0.44, ball(x, v - 0.15, n - 0.45, 0.62));
  if (near > 0.1) return near;
  if (n > -0.2) {
    // Brow over the eyes, cheekbones, jaw.
    if (v > 0.2) melt(tube(ax, v, n, [0, 0.76, 0.3, 0.12, 0.3, 0.87, 0.34, 0.1, 0.62, 0.86, 0.26, 0.1, 0.88, 0.66, 0.12, 0.1]), 0.1, 0);
    melt(egg(ax - 0.76, v - 0.24, n - 0.18, 0.26, 0.26, 0.28), 0.1, 0);
    if (v < 0.45) melt(tube(ax, v, n, [0.88, 0.0, 0.16, 0.12, 0.84, -0.35, 0.2, 0.13, 0.66, -0.7, 0.18, 0.17]), 0.1, 0);
    melt(egg(x, v + 0.82, n - 0.12, 0.72, 0.24, 0.24), 0.12, 0);
    // Upper lip, a broad mound under the nose.
    melt(egg(x, v + 0.2, n - 0.22, 0.56, 0.26, 0.28), 0.08, 0);
    // The fold that runs from the nose round the corner of the mouth, with a hollow each side of it.
    carve(tube(ax, v, n, [0.7, 0.3, 0.42, 0.02, 0.84, 0.04, 0.36, 0.06, 0.82, -0.22, 0.34, 0.06]), 0.08, 0);
    melt(tube(ax, v, n, [0.44, 0.34, 0.38, 0.07, 0.64, 0.14, 0.36, 0.09, 0.72, -0.12, 0.34, 0.085, 0.66, -0.38, 0.32, 0.07]), 0.05, 0);
    carve(tube(ax, v, n, [0.52, 0.0, 0.44, 0.03, 0.55, -0.16, 0.44, 0.045, 0.54, -0.3, 0.42, 0.03]), 0.06, 0);
    // Bags under the eyes.
    if (v > 0.1) melt(tube(ax, v, n, [0.22, 0.54, 0.34, 0.05, 0.5, 0.5, 0.36, 0.06, 0.8, 0.56, 0.24, 0.05]), 0.04, 0);
    // Nose: a thin bridge, a great round tip, wide wings.
    melt(limb(x, v, n, 0, 0.7, 0.34, 0, 0.3, 0.58, 0.13, 0.2), 0.08, 0);
    melt(egg(x, v - 0.13, n - 0.62, 0.3, 0.26, 0.27), 0.08, 0);
    melt(egg(ax - 0.42, v - 0.1, n - 0.5, 0.17, 0.21, 0.22), 0.03, 0);
    carve(egg((ax - 0.32) * 0.94 + (v - 0.02) * 0.34, (v - 0.02) * 0.94 - (ax - 0.32) * 0.34, n - 0.66, 0.13, 0.085, 0.3), 0.02, 1);
    // Creases: round the eyes, fanning out from the bridge, down the lip.
    const d = dist();
    if (d < 0.06 && n > 0.1) {
      const w = noise(x * 5, v * 5, n * 5, 4), tip = smooth(0.3, 0.46, hypot(x * 0.8, v - 0.12));
      if (v > 0.3) swell(0.014 * sin((v + 0.3 * (ax - 0.45) ** 2) * 34 + 5 * w) * tip);
      else if (v < -0.08 && ax < 0.5) swell(0.02 * sin(x * 27 * (1 - 0.3 * v) + 4 * w) * smooth(-0.44, -0.3, v));
      else swell(0.012 * sin((ax - 0.6 * v) * 22 + 4 * w) * tip);
    }
    // Eye holes, longer than high, drooping outwards.
    const u = ax - 0.49, s = v - 0.68 + 0.18 * u;
    carve(egg(u, s, n - 0.44, 0.27, 0.125, 0.3), 0.04, 1);
    carve(ball(x, v + 0.23, n - 0.54, 0.08), 0.04, 1);
    paint(min(max(disc(u, s, 0.23, 0.095), n - 0.4), max(disc((ax - 0.32) * 0.94 + (v - 0.01) * 0.34, (v - 0.01) * 0.94 - (ax - 0.32) * 0.34, 0.125, 0.08), 0.25 - n)), 1);
    // Mouth, a wavy line that climbs to the right, and the lower lip slung from it.
    if (v > 0) return max(dist(), -z);
    const m = v + 0.46 - 0.05 * sin(x * 5 + 0.6);
    melt(tube(x, v, n, [-0.62, -0.42, 0.32, 0.05, -0.25, -0.38, 0.46, 0.07, 0.1, -0.42, 0.48, 0.07, 0.4, -0.38, 0.38, 0.05]), 0.04, 0);
    add(egg(x + 0.1, v + 0.62, n - 0.4, 0.44, 0.15, 0.24), 0);
    carve(max(hypot(m, max(0, d) * 0.5) - 0.034, abs(x + 0.12) - 0.58), 0.03, 1);
    if (x > -0.2) {
      // The hand: two fingers along the lip, one below, the back of it in the corner.
      add(tube(x, v, n, [0.98, -0.66, 0.14, 0.17, 0.78, -0.8, 0.2, 0.16, 0.5, -0.98, 0.16, 0.14]), 0);
      const f = min(tube(x, v, n, [1.06, -0.3, 0.26, 0.09, 0.8, -0.4, 0.44, 0.09, 0.42, -0.53, 0.54, 0.075]), tube(x, v, n, [1.06, -0.49, 0.28, 0.09, 0.82, -0.58, 0.44, 0.09, 0.42, -0.71, 0.5, 0.075]), tube(x, v, n, [0.96, -0.76, 0.3, 0.09, 0.7, -0.82, 0.4, 0.09, 0.26, -0.92, 0.38, 0.075]));
      if (f < 0.16) carve(f - 0.035, 0.03, 1);
      add(f, 0);
      if (dist() < 0.02) paint(min(egg(x - 1.0, v + 0.31, n - 0.38, 0.09, 0.06, 0.12), egg(x - 0.9, v + 0.53, n - 0.48, 0.09, 0.06, 0.1), egg(x - 0.82, v + 0.78, n - 0.44, 0.1, 0.06, 0.12)), 2);
    }
  }
  return max(dist(), -z);
}, { step: 0.62, defaults: { nail: '#e9c0ae' } });

// --- KBK-KWK: Grease Caps ------------------------------------------------------------------------------------
// A stock key with a face scribbled on its top in marker, or on a scrap of paper glued over it.

const greaseKey = (paper, covered) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.05, 0.98), 0);
  if (!covered) paint(0.92 - z, 1);
  if (paper && z > 0.7) add(paper(x, y, z), 2);
  return dist();
};
/** A sheet that lies in the dish of the key and stands up a little at its edges. */
const greaseSheet = (d, x, z) => slab(d, z - 0.06 * x * x, 0.88, 0.985, 0.02);
const GREASE_CUT = [-0.3, 0.77, 0.13, 0.66, 0.68, 0.76, 0.78, 0.29, 0.64, -0.5, 0.48, -0.82, -0.36, -0.82, -0.52, -0.6, -0.76, -0.62, -0.76, 0.24];

// Two more drawn straight on the key: stripes that open round a face with ringed eyes and a round shouting mouth.
const b7GreaseRed = [
  3, [-0.6, 0.63, -0.6, 0.33, -0.6, -0.07, -0.64, -0.38, -0.65, -0.61, -0.56, -0.62, -0.56, -0.4, -0.5, -0.08, -0.5, 0.32, -0.49, 0.62],
  3, [-0.32, 0.62, -0.36, 0.31, -0.26, 0.29, -0.22, 0.6],
  3, [-0.08, 0.62, -0.11, 0.33, -0.02, 0.32, 0.02, 0.61],
  3, [0.12, 0.61, 0.12, 0.32, 0.21, 0.32, 0.22, 0.61],
  3, [0.34, 0.61, 0.32, 0.35, 0.42, 0.34, 0.43, 0.61],
  3, [0.56, 0.59, 0.52, 0.26, 0.46, -0.13, 0.35, -0.44, 0.32, -0.67, 0.42, -0.68, 0.46, -0.46, 0.59, -0.16, 0.64, 0.25, 0.67, 0.59],
  3, [-0.45, -0.18, -0.45, -0.42, -0.48, -0.62, -0.39, -0.64, -0.36, -0.43, -0.36, -0.19],
  3, [-0.29, -0.17, -0.3, -0.42, -0.31, -0.66, -0.23, -0.66, -0.21, -0.43, -0.2, -0.18],
  3, [-0.12, -0.58, -0.1, -0.72, -0.02, -0.71, -0.03, -0.57],
  3, [0.13, -0.55, 0.13, -0.7, 0.2, -0.7, 0.2, -0.55],
  3, [0.09, 0.14, 0.04, 0.05, -0.06, 0, -0.18, 0, -0.26, 0.07, -0.29, 0.16, -0.24, 0.26, -0.14, 0.31, -0.02, 0.3, 0.06, 0.24],
  3, [-0.56, 0.05, -0.23, -0.14, -0.18, -0.08, -0.51, 0.12],
  3, [-0.32, 0.2, -0.5, -0.14, -0.43, -0.18, -0.24, 0.16],
  3, [-0.55, -0.1, -0.14, -0.04, -0.16, 0.04, -0.57, -0.02],
  3, [0.46, 0.15, 0.4, 0.03, 0.28, -0.04, 0.15, -0.02, 0.05, 0.06, 0.02, 0.19, 0.07, 0.31, 0.19, 0.38, 0.33, 0.36, 0.43, 0.27],
  1, [0.36, 0.19, 0.34, 0.14, 0.29, 0.12, 0.24, 0.12, 0.2, 0.16, 0.19, 0.21, 0.21, 0.27, 0.26, 0.29, 0.31, 0.29, 0.35, 0.25],
  3, [0.18, -0.13, 0.11, -0.19, -0.03, -0.23, -0.17, -0.24, -0.27, -0.22, -0.28, -0.17, -0.21, -0.11, -0.07, -0.06, 0.07, -0.05, 0.17, -0.08],
  1, [-0.12, -0.17, -0.13, -0.2, -0.16, -0.21, -0.19, -0.2, -0.2, -0.16, -0.19, -0.13, -0.16, -0.12, -0.13, -0.14],
  1, [0.08, -0.12, 0.06, -0.15, 0.03, -0.16, 0, -0.14, -0.01, -0.11, 0.01, -0.07, 0.04, -0.06, 0.07, -0.08],
  3, [0.25, -0.39, 0.19, -0.49, 0.07, -0.55, -0.07, -0.54, -0.17, -0.47, -0.2, -0.36, -0.14, -0.26, -0.02, -0.2, 0.12, -0.21, 0.23, -0.28],
  1, [0.16, -0.38, 0.12, -0.42, 0.05, -0.45, -0.04, -0.45, -0.09, -0.43, -0.11, -0.39, -0.07, -0.34, 0.01, -0.31, 0.09, -0.31, 0.15, -0.34],
];
const b7GreaseBlack = [
  3, [-0.49, 0.62, -0.5, 0.36, -0.4, 0.36, -0.39, 0.63],
  3, [-0.24, 0.62, -0.26, 0.4, -0.17, 0.41, -0.14, 0.63],
  3, [0, 0.62, 0, 0.31, -0.05, -0.07, 0.04, -0.07, 0.1, 0.32, 0.1, 0.63],
  3, [0.36, 0.62, 0.25, 0.34, 0.24, 0.17, 0.34, 0.18, 0.35, 0.34, 0.45, 0.6],
  3, [0.45, 0.36, 0.42, -0.11, 0.46, -0.6, 0.64, -0.57, 0.61, -0.09, 0.64, 0.37],
  3, [-0.15, 0.04, -0.28, -0.03, -0.43, -0.02, -0.53, 0.06, -0.55, 0.18, -0.49, 0.3, -0.35, 0.37, -0.2, 0.37, -0.1, 0.28, -0.08, 0.16],
  1, [-0.22, 0.1, -0.3, 0.06, -0.38, 0.06, -0.43, 0.11, -0.45, 0.18, -0.41, 0.24, -0.34, 0.28, -0.25, 0.28, -0.2, 0.23, -0.18, 0.16],
  3, [0.36, -0.01, 0.24, -0.07, 0.11, -0.06, 0.01, 0.01, -0.01, 0.12, 0.06, 0.23, 0.18, 0.29, 0.32, 0.29, 0.41, 0.21, 0.43, 0.1],
  1, [0.28, 0.06, 0.21, 0.03, 0.15, 0.03, 0.1, 0.06, 0.09, 0.12, 0.12, 0.17, 0.19, 0.21, 0.25, 0.2, 0.3, 0.17, 0.31, 0.11],
  3, [0.28, -0.44, 0.13, -0.49, -0.03, -0.47, -0.16, -0.38, -0.2, -0.27, -0.14, -0.16, 0, -0.11, 0.17, -0.13, 0.3, -0.22, 0.34, -0.33],
  1, [0.2, -0.37, 0.12, -0.38, 0.03, -0.37, -0.05, -0.32, -0.08, -0.27, -0.06, -0.23, 0.01, -0.22, 0.11, -0.23, 0.19, -0.28, 0.22, -0.33],
  3, [-0.52, -0.03, -0.51, -0.62, -0.42, -0.61, -0.42, -0.02],
  3, [-0.3, -0.1, -0.31, -0.62, -0.21, -0.61, -0.21, -0.09],
  3, [-0.05, -0.44, -0.06, -0.64, 0.04, -0.64, 0.04, -0.43],
  3, [0.16, -0.47, 0.17, -0.66, 0.26, -0.65, 0.26, -0.46],
];
const b7Bare = greaseKey();
const b7Grease = (list, drips) => (x, y, z) => {
  b7Bare(x, y, z);
  if (dist() > 0.05) return dist();
  if (z > 0.88) for (let i = 0; i < list.length; i += 2) paint(poly(x * 0.89, (y - 0.04) * 0.89, list[i + 1]) - 0.004, list[i]);
  else if (drips && y < -0.6) paint(min(line(x, z, -0.36, 1, -0.3, 0.72, 0.045), line(x, z, -0.1, 1, -0.08, 0.8, 0.045), line(x, z, 0.4, 1, 0.42, 0.74, 0.045)), 3);
  return dist();
};

model('9b81ec6a', 'KBK-KWK', 'Grease Caps', 'body top paper ink', { top: 'body', paper: 'top', ink: 'paper' }, greaseKey((x, y, z) => greaseSheet(rect(x - 0.02 * y, y + 0.03, 0.69, 0.78, 0.02), x, z)), { step: 0.75, shapes: {
  scrawl: { map: b7Grease(b7GreaseBlack, true), of: (name, at) => at === 3 },
  shout: { map: b7Grease(b7GreaseRed, false), of: (name, at) => at === 5 },
  torn: { map: greaseKey((x, y, z) => greaseSheet(rect(x + 0.02 * y, y, 0.75, 0.77, 0.1) - 0.07 * (noise(x * 4, y * 4, 1, 3) - 0.5) - 0.04 * (noise(x * 11, y * 11, 1, 6) - 0.5), x, z), true), of: (name) => name === 'Unnamed 1' },
  cut: { map: greaseKey((x, y, z) => greaseSheet(poly(x, y, GREASE_CUT), x, z)), of: (name) => name === 'Unnamed 3' },
  bare: { map: greaseKey(), of: (name) => name === 'Unnamed 5' },
  note: { map: greaseKey((x, y, z) => greaseSheet(rect(x + 0.09, y + 0.07, 0.64, 0.73, 0.03) + 0.012 * sin(x * 5 + y * 3), x, z)), of: (name) => name === 'Terminal' },
} });

// --- KeyForge: Shishi v2 -------------------------------------------------------------------------------------
// A guardian lion's head: brows that sweep up into the ears, a knob nose, bared teeth with a flower held in them, round
// curls along the jaw and goo running from the eyes.

const SHISHI_CURLS = [[-0.8, -0.48, 0.32, 0.21], [-0.9, -0.12, 0.2, 0.11], [-0.46, -0.88, 0.28, 0.15], [0.4, -0.9, 0.28, 0.13], [0.76, -0.7, 0.26, 0.15], [0.92, -0.34, 0.16, 0.22], [0.92, 0.16, 0.14, 0.12], [-0.8, -0.86, 0.14, 0.13]];

model('37c75df5', 'KeyForge', 'Shishi v2', 'body brow curl eye gem tooth mouth goo flower seed socket', { brow: 'body', curl: 'brow', gem: 'eye', goo: 'eye', tooth: 'eye', mouth: 'body', seed: 'flower' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.24, 0.22, 0.24), 0);
  if (dist() > 0.9) return dist() - 0.72;
  // Forehead, and the curls of the mane down both sides.
  melt(egg(x, v - 0.6, n - 0.14, 0.62, 0.4, 0.36), 0.14, 0);
  if (n > -0.45 && ax > 0.2) for (const [a, b, c, r] of SHISHI_CURLS) if (a * x > 0) add(ball(x - a, v - b, n - c, r), 2);
  if (n > -0.1) {
    // Mouth, wide open, the lower lip rolled below it.
    melt(tube(ax, v, n, [0, -0.86, 0.3, 0.09, 0.42, -0.76, 0.3, 0.09, 0.68, -0.42, 0.28, 0.09, 0.7, -0.12, 0.3, 0.08]), 0.08, 0);
    carve(egg(x, v + 0.41, n - 0.52, 0.54, 0.36, 0.38), 0.04, 6);
    // Upper jaw: two pads under the nose, then the teeth.
    melt(egg(x, v - 0.06, n - 0.4, 0.5, 0.22, 0.28), 0.08, 0);
    melt(egg(ax - 0.27, v + 0.01, n - 0.58, 0.3, 0.12, 0.2), 0.03, 1);
    add(box(every(x, 8, 0.1), v + 0.17 - 0.2 * x * x, n - 0.64 + 0.5 * x * x, 0.042, 0.085, 0.06, 0.02), 5);
    add(limb(ax, v, n, 0.43, -0.1, 0.62, 0.42, -0.4, 0.68, 0.085, 0.015), 5);
    // Eyes slant down to the nose.
    const u = (ax - 0.44) * 0.95 + (v - 0.33) * 0.31, w = (v - 0.33) * 0.95 - (ax - 0.44) * 0.31;
    carve(egg(u, w, n - 0.52, 0.31, 0.2, 0.22), 0.04, 10);
    add(egg(u, w, n - 0.46, 0.25, 0.155, 0.18), 3);
    // Nose: a broad knob with a point up to the brows.
    add(egg(x, v - 0.17, n - 0.74, 0.14, 0.13, 0.13), 1);
    melt(egg(ax - 0.12, v - 0.2, n - 0.68, 0.1, 0.075, 0.12), 0.05, 1);
    melt(limb(x, v, n, 0, 0.36, 0.56, 0, 0.2, 0.7, 0.07, 0.13), 0.06, 1);
    // Flower between the jaws.
    const p = x - 0.04, q = v + 0.6, r = hypot(p, q), s = 2 * PI / 5, a0 = atan2(p, q) - s / 2, a = a0 - s * round(a0 / s), fu = r * sin(a), fv = r * cos(a);
    if (r < 0.7) {
      add(egg(fu, fv - 0.2, n - 0.66 + 0.24 * r * r, 0.155, 0.19, 0.075), 8);
      add(ball(p, q, n - 0.68, 0.11), 9);
      if (material() === 9) carve(min(ball(abs(p) - 0.045, q - 0.01, n - 0.79, 0.034), ball(p, q + 0.055, n - 0.78, 0.018)), 0.01, 6);
    }
    // Goo out of the outer corner of each eye.
    add(tube(ax, v, n, [0.52, 0.12, 0.58, 0.045, 0.66, 0.13, 0.5, 0.06, 0.69, -0.1, 0.48, 0.05, 0.66, -0.34, 0.46, 0.065]), 7);
    add(limb(ax, v, n, 0.66, -0.14, 0.48, 0.76, -0.3, 0.4, 0.04, 0.045), 7);
  }
  if (v > 0.1) {
    // Brows, thick in the middle, thrown up and out to the corners.
    add(tube(ax, v, n, [0.13, 0.4, 0.66, 0.05, 0.24, 0.55, 0.62, 0.12, 0.42, 0.68, 0.55, 0.165, 0.64, 0.76, 0.42, 0.14, 0.86, 0.85, 0.28, 0.09, 1.02, 0.96, 0.18, 0.03]), 1);
    add(egg(x, v - 0.8, n - 0.48, 0.18, 0.11, 0.12), 4);
    // The ear behind each brow, goo down its outside.
    add(limb(ax, v, n, 0.86, 0.56, 0.1, 1.0, 0.92, 0.06, 0.16, 0.05), 0);
    add(tube(ax, v, n, [0.88, 0.66, 0.28, 0.06, 0.92, 0.46, 0.26, 0.075, 0.97, 0.24, 0.16, 0.08]), 7);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { socket: '#14141c' } });

// --- KeyKollectiv: Meowcaps V1 -------------------------------------------------------------------------------
// The first paw: a foreleg drawn in at the ankle, standing on a square skirt with a step between them, that opens into a
// broad paw tipped towards you, the outer toes low and wide apart.

const meowC = cos(0.5), meowS = sin(0.5);
const MEOW1_TOES = [[0.31, 0.79, 0.31], [0.83, 0.4, 0.3]];
const meowOnePad = (u, v) => smin(smin(disc(abs(u) - 0.34, v + 0.08, 0.32, 0.29), disc(u, v + 0.24, 0.5, 0.31), 0.12), disc(u, v - 0.17, 0.34, 0.3), 0.05);

model('89c59f3c', 'KeyKollectiv', 'Meowcaps V1', 'body bean toe skirt', { bean: 'body', toe: 'bean', skirt: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.02, v = y * meowC + Z * meowS, n = Z * meowC - y * meowS;
  const far = box(x, y, z - 0.95, 1.2, 1.2, 1); if (far > 0.3) return far;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.1, 0, 0.9), z - 0.44, 0.08), 3);
  // The leg, narrowest a little above the skirt.
  const w = 0.75 + 0.1 * smooth(0.62, 0.36, z) + 0.2 * smooth(0.6, 1.2, z);
  melt(smax(smax(smax(rect(x, y + 0.04, w, 0.8, 0.32), n - 0.12, 0.26), v - 0.62, 0.2), 0.36 - z, 0.1) * 0.85, 0.05, 0);
  if (z > 0.4) {
    for (const [a, b, r] of MEOW1_TOES) melt(limb(ax, v, n, a, b, 0.06, a * 0.86, b * 0.86, -0.4, r, r * 0.8), 0.1, 0);
    if (n > -0.1) {
      const d = meowOnePad(x, v + 0.12);
      carve(max(abs(d - 0.03) - 0.018, 0.02 - n), 0.05, 0);
      add(hypot(max(d + 0.16, 0), max(n - 0.06, 0)) - 0.16, 1);
      for (const [a, b] of MEOW1_TOES) { carve(max(abs(disc(ax - a, v - b, 0.245, 0.265)) - 0.012, 0.05 - n), 0.04, 0); add(egg(ax - a, v - b, n - 0.22, 0.23, 0.25, 0.17), 2); }
    }
  }
  return dist();
}, { step: 0.65 });

// --- KeyLabs Keycaps: Bastet ---------------------------------------------------------------------------------
// A stern cat's head on a furry block: two short horns, a crescent moon on the brow, glass eyes under heavy ridges, long
// upper fangs and a small tongue.

model('eb2ba0ff', 'KeyLabs Keycaps', 'Bastet', 'body eye rim nose moon horn fang tongue inner hole', { rim: 'body', horn: 'body', fang: 'horn', inner: 'body', tongue: 'nose', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.16, 1.26, 0.14, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.76;
  // Skull, wide cheeks, chin.
  melt(egg(x, v - 0.22, n - 0.08, 0.86, 0.7, 0.46), 0.14, 0);
  melt(egg(ax - 0.6, v + 0.14, n - 0.08, 0.44, 0.48, 0.36), 0.14, 0);
  if (n > -0.2) {
    melt(egg(x, v + 0.74, n - 0.3, 0.4, 0.26, 0.3), 0.12, 0);
    // Brow ridges, low at the nose and high at the temples.
    melt(tube(ax, v, n, [0.1, 0.24, 0.56, 0.09, 0.34, 0.4, 0.52, 0.11, 0.62, 0.52, 0.36, 0.09, 0.84, 0.5, 0.18, 0.05]), 0.08, 0);
    melt(limb(x, v, n, 0, 0.36, 0.42, 0, 0.0, 0.62, 0.17, 0.17), 0.1, 0);
  }
  const fur = dist();
  if (fur < 0.06) {
    // Fine fur, combed away from the nose.
    const a = n > 0 ? atan2(v - 0.05, ax) * 15 : z * 3, w = noise(x * 4, y * 4, z * 4, 5);
    swell(0.013 * sin(a * 2 + 7 * w + 5 * hypot(x, v)) * smooth(0.2, 0.42, hypot(x, v)) * smooth(0, 0.3, z));
  }
  if (n > 0) {
    // Muzzle: two pads, a lip line, whisker holes.
    melt(egg(ax - 0.27, v + 0.38, n - 0.56, 0.32, 0.215, 0.27), 0.03, 0);
    if (dist() < 0.05 && v < -0.2) swell(0.007 * sin(atan2(v + 0.22, ax) * 24));
    carve(egg(x, v + 0.66, n - 0.64, 0.36, 0.12, 0.22), 0.03, 9);
    add(egg(x, v + 0.66, n - 0.56, 0.16, 0.085, 0.12), 7);
    carve(limb(x, v, n, 0, -0.18, 0.78, 0, -0.5, 0.76, 0.03), 0.05, 0);
    for (const [a, b] of [[0.38, -0.36], [0.44, -0.45], [0.3, -0.46]]) carve(ball(ax - a, v - b, n - 0.74, 0.03), 0.02, 9);
    add(tube(ax, v, n, [0.27, -0.54, 0.62, 0.085, 0.27, -0.72, 0.66, 0.06, 0.24, -0.9, 0.62, 0.015]), 6);
    // Eyes: glass balls in a pale rim, cut across by the brow.
    const u = ax - 0.49, w = v - 0.17;
    carve(egg(u, w, n - 0.54, 0.25, 0.22, 0.2), 0.04, 9);
    add(egg(u, w, n - 0.42, 0.225, 0.195, 0.13), 2);
    add(ball(u + 0.02, w, n - 0.42, 0.17), 1);
    melt(tube(ax, v, n, [0.18, 0.2, 0.62, 0.07, 0.42, 0.4, 0.6, 0.09, 0.74, 0.5, 0.42, 0.06]), 0.04, 0);
    // Nose leather, broad at the top, two nostrils.
    add(smax(poly(ax, v, [0, 0.13, 0.19, 0.11, 0.18, -0.08, 0.09, -0.19, 0, -0.21]) - 0.025, abs(n - 0.7 + 0.2 * v) - 0.13, 0.08), 3);
    carve(egg(ax - 0.08, v + 0.12, n - 0.86, 0.05, 0.035, 0.08), 0.02, 9);
    // Moon lying on its back.
    if (v > 0.4) add(smax(smax(hypot(x, v - 0.68) - 0.2, 0.15 - hypot(x, v - 0.77), 0.03), abs(n - 0.52) - 0.09, 0.05), 4);
  }
  if (v > 0.5) {
    add(tube(ax, v, n, [0.28, 0.9, 0.34, 0.125, 0.33, 1.08, 0.4, 0.09, 0.28, 1.28, 0.48, 0.015]), 5);
    const p = ax - 0.76, q = v - 0.84;
    melt(smax(smax(disc(p - 0.05 * q, q, 0.22, 0.28), abs(n - 0.02) - 0.13, 0.08), -0.3 - q, 0.05), 0.08, 0);
    carve(egg(p - 0.01, q - 0.01, n - 0.2, 0.12, 0.17, 0.13), 0.03, 8);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { hole: '#4a4a52' } });

// --- KUG: Acid Witch -----------------------------------------------------------------------------------------
// The blank with a square of blotting paper cast under its clear top, and a crumpled witch's hat on the back corner,
// its tip flopped over to the right.

model('f3571069', 'KUG', 'Acid Witch', 'body hat brim', { hat: 'body', brim: 'hat' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.05, 1.0), 0);
  const X = (x - 0.42) / 0.82, Y = (y - 0.4) / 0.82, Q = (z - 1.03) / 0.82, a = X * 0.9 - Q * 0.38, c = Q * 0.9 + X * 0.38, b = Y * 0.94 - c * 0.24, h = c * 0.94 + Y * 0.24;
  if (hypot(a, b, h - 0.3) < 1.1) {
    const t = atan2(b, a), r = hypot(a, b), wave = 0.05 * sin(t * 3 + 2.1) + 0.03 * sin(t * 7), rim = 0.58 + 0.05 * sin(t * 4 + 0.4) + 0.025 * sin(t * 11);
    add(smax(r - rim, abs(h - 0.02 - wave + 0.18 * r * r) - 0.06, 0.05) * 0.75, 2);
    // A squat crown, creased all over, that narrows into a hooked tip.
    const k = tube(a, b, h, [0, 0, 0.04, 0.37, 0.02, 0, 0.3, 0.3, 0.1, 0, 0.54, 0.22, 0.27, -0.03, 0.67, 0.15, 0.45, -0.08, 0.68, 0.1, 0.58, -0.1, 0.72, 0.04]);
    melt((k < 0.1 ? k - 0.05 * (abs(noise(a * 4, b * 4, h * 6, 3) - 0.5) * 2) - 0.018 * sin(h * 24 + 5 * a + 3 * noise(a * 3, b * 3, h * 3, 8)) : k) * 0.85, 0.05, 1);
  }
  return dist();
}, { step: 0.55 });

// --- LandCaps: Pigklet ---------------------------------------------------------------------------------------
// A glossy pig flat on its belly: a round loaf of a body, front legs spread over the corners, bead eyes, a button snout
// and a slot in its back.

model('59a9cf03', 'LandCaps', 'Pigklet', 'body ear eye snout hole', { snout: 'ear', ear: 'body', hole: 'snout' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The loaf, its front leaning back a little.
  const q = ((ax / 0.94) ** 3.4 + (abs(y - 0.04) / 0.94) ** 3.4 + (max(z - 0.2, 0) / 1.16) ** 3) ** 0.3;
  add(smax(smax((q - 1) * 0.8, n - 0.5, 0.36), -z, 0.05), 0);
  if (dist() > 0.8) return dist() - 0.55;
  // Legs over the four corners.
  melt(tube(ax, y, z, [0.66, -0.5, 0.36, 0.22, 0.85, -0.86, 0.2, 0.2]), 0.14, 0);
  melt(tube(ax, y, z, [0.7, 0.5, 0.36, 0.22, 0.85, 0.82, 0.2, 0.2]), 0.14, 0);
  if (n > 0) {
    // Snout, mouth, eyes.
    add(smax(hypot(x / 1.1, v + 0.14) - 0.23, abs(n - 0.56) - 0.13, 0.09), 3);
    carve(egg(ax - 0.08, v + 0.14, n - 0.7, 0.036, 0.1, 0.06), 0.025, 4);
    carve(egg(x, v + 0.54, n - 0.44, 0.06, 0.085, 0.09), 0.05, 4);
    add(ball(ax - 0.3, v - 0.22, n - 0.46, 0.14), 2);
  }
  if (v > 0.2) {
    // Ears: rounded leaves held up and out, hollow in front.
    const p = (ax - 0.66) * 0.75 + (v - 0.6) * 0.66, w = (v - 0.6) * 0.75 - (ax - 0.66) * 0.66, m = n - 0.42 + 0.3 * p;
    add(smax(smax(disc(p + 0.04, w, 0.3, 0.27), -0.2 - p, 0.08), abs(m) - 0.08, 0.08) * 0.9, 1);
    if (material() === 1) carve(egg(p + 0.02, w, m - 0.12, 0.19, 0.16, 0.12), 0.04, 1);
  }
  // Slot in the back, tail.
  if (z > 1) carve(box(x, y - 0.34, z - 1.34, 0.14, 0.045, 0.12, 0.01), 0.03, 4);
  if (y > 0.6) add(ring(x + 0.2, z - 0.98, y - 0.9, 0.13, 0.06), 1);
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Matae Keycaps: Celo -----------------------------------------------------------------------------
// A low key with a glittering panel set into its top and two small flowers pressed into it.

const celoFlower = (x, w, turn) => { const s = (2 * PI) / 5, r = hypot(x, w); let a = atan2(w, x) + turn; a -= s * round(a / s); return disc(r * cos(a) - 0.155, r * sin(a), 0.13, 0.108); };
const celoAt = [[0.3, 0.42, 0.3], [-0.44, -0.3, 0.9]];

model('91a5fb6', 'Matae Keycaps', 'Celo', 'body panel flower heart', { panel: 'body', heart: 'panel' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.07, 0.01, 0.98), 0);
  if (z > 0.8 && dist() < 0.3) {
    const w = y - 0.04;
    sink(abs(rect(x, w, 0.63, 0.65, 0.15)) - 0.012, 0.025, 0, 0.02);
    paint(rect(x, w, 0.63, 0.65, 0.15), 1);
    for (const [a, b, t] of celoAt) {
      raise(celoFlower(x - a, w - b, t), 0.03, 2, 0.03);
      paint(disc(x - a, w - b, 0.062), 3);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Miniworld: Octalevia ------------------------------------------------------------------------------
// A small round-eyed face looking out of an octopus: the head pulled down over the brow like a hood, an arm
// with suckers along each cheek and a heap of curled arms underneath.

const octaleviaBrim = [0, 0.4, 0.62, 0.1, 0.42, 0.44, 0.58, 0.11, 0.76, 0.36, 0.42, 0.12, 0.92, 0.1, 0.24, 0.12];
const octaleviaArm = [0.98, -0.02, 0.2, 0.12, 0.92, -0.36, 0.32, 0.15, 0.72, -0.66, 0.36, 0.15, 0.42, -0.82, 0.32, 0.08];
const octaleviaLeg = [0.2, -0.7, 0.44, 0.16, 0.3, -0.9, 0.28, 0.14, 0.26, -1.0, 0.13, 0.12];
const octaleviaSide = [0.84, -0.34, 0.5, 0.17, 0.98, -0.1, 0.3, 0.16, 1.0, 0.16, 0.16, 0.15], octaleviaBack = [0.86, 0.2, 0.42, 0.17, 0.97, 0.46, 0.25, 0.17, 0.94, 0.7, 0.16, 0.15];
const octaleviaCup = [[0.95, -0.2, 0.38], [0.88, -0.42, 0.46], [0.74, -0.61, 0.5], [0.58, -0.73, 0.47]];
const octaleviaInk = [0.52, -0.02, 0.51, -0.18, 0.42, -0.34, 0.26, -0.38, 0.14, -0.32];

model('895e6907', 'Miniworld', 'Octalevia', 'body face eye iris glint lash ink arm skirt pom', { iris: 'ink', glint: 'face', lash: 'face', arm: 'body', skirt: 'face', pom: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.3, 0, 1.2), n - 0.2, 0.3), 0);
  if (dist() > 0.75) return dist() - 0.55;
  // The hood, with a knob on each back corner that carries a painted curl.
  add(smax(egg(x, v - 0.42, n - 0.02, 1.02, 0.78, 0.66), -0.12 - v, 0.1), 0);
  melt(egg(x, y - 0.4, z - 0.4, 0.98, 0.62, 0.5), 0.15, 0);
  melt(ball(ax - 0.7, v - 0.92, n - 0.22, 0.26), 0.12, 0);
  if (n > 0) add(egg(x, v + 0.15, n - 0.24, 0.86, 0.68, 0.44), 1);
  if (dist() > 0.6) return dist() - 0.4;
  if (dist() < 0.05 && n > 0.2 && v > 0.7) paint(min(coil(ax - 0.7, v - 0.88, 0, 0.17, 1.4, 0.035, 0.2), abs(hypot(ax - 0.7, v - 0.88) - 0.17) - 0.03), 6);
  if (n > 0) {
    melt(tube(ax, v, n, octaleviaBrim), 0.05, 0);
    if (material() === 0) paint(max(line(ax, v, 0.5, 0.42, 0.6, 0.86, 0.045), 0.3 - n), 6);
    // Lashes fan out from the outer corners.
    for (const t of [-0.5, 0.2, 0.9]) add(limb(ax, v, n, 0.6, 0.12, 0.52, 0.6 + 0.24 * cos(t), 0.12 + 0.24 * sin(t), 0.52, 0.07, 0.045), 5);
    add(ball(ax - 0.47, v - 0.1, n - 0.56, 0.205), 2);
    if (material() === 2) { paint(disc(ax - 0.45, v - 0.09, 0.105, 0.12), 3); paint(min(disc(ax - 0.47, v - 0.16, 0.045), disc(ax - 0.45, v - 0.02, 0.035)), 4); }
    if (material() === 1) {
      paint(disc(x, v + 0.06, 0.12, 0.085), 6);
      let d = abs(disc(x, v + 0.38, 0.15, 0.09)) - 0.036;
      for (let i = 0; i < 8; i += 2) d = min(d, line(ax, v, octaleviaInk[i], octaleviaInk[i + 1], octaleviaInk[i + 2], octaleviaInk[i + 3], 0.036));
      paint(d, 6);
    }
  }
  // Arms along the cheeks, with their suckers.
  if (v < 0.3) {
    add(tube(ax, v, n, octaleviaArm), 7);
    if (dist() < 0.2) for (const [a, b, c] of octaleviaCup) add(ring(ax - a, v - b, n - c, 0.05, 0.028), 7);
    // A curl at each front corner, a white coil and yellow balls between them.
    const cx = ax - 0.76, cy = y + 0.78, cz = z - 0.3, out = cx * 0.6 - cy * 0.8;
    add(coil(cx * 0.8 + cy * 0.6, cz * 0.9 - out * 0.44, out * 0.9 + cz * 0.44, 0.3, 1.4, 0.11, 0.3), 7);
    if (y < 0) {
      add(tube(ax, y, z, octaleviaLeg), 8);
      add(ball(x, y + 0.92, z - 0.17, 0.16), 9);
      add(ball(ax - 0.42, y + 1.0, z - 0.12, 0.11), 9);
    }
  }
  // Two more arms on each flank.
  if (ax > 0.4) { add(tube(ax, y, z, octaleviaSide), 7); add(tube(ax, y, z, octaleviaBack), 8); }
  return max(dist(), -z);
}, { step: 0.8 });

// --- Omega Keycaps: Gift Box -----------------------------------------------------------------------------
// A wrapped present: spotted paper, a band each way round it with two gold stripes, and a bow of ribbon and glitter on the lid.

const giftSpots = [[-0.66, 0.66, 0.16], [-0.4, 0.84, 0.06], [-0.86, 0.86, 0.05], [0.86, 0.46, 0.09], [-0.86, -0.14, 0.05], [0.5, -0.84, 0.08], [-0.42, 0.44, 0.07], [0.7, 0.68, 0.15], [0.42, 0.72, 0.06], [-0.74, 0.36, 0.05], [0.66, 0.36, 0.06], [-0.7, -0.42, 0.14], [-0.42, -0.74, 0.12], [-0.78, -0.76, 0.05], [0.7, -0.74, 0.13], [0.76, -0.42, 0.06], [0.42, -0.5, 0.05]];
const giftSide = [[-0.7, 0.92, 0.1], [-0.46, 0.55, 0.07], [-0.74, 0.3, 0.13], [0.46, 0.9, 0.06], [0.7, 0.52, 0.13], [0.48, 0.2, 0.08], [0.8, 0.98, 0.05], [-0.42, 0.14, 0.05]];
const giftTailA = [-0.1, 0.06, 0.04, -0.06, -0.08, -0.72, -0.76, -0.9], giftTailB = [0.1, 0.08, -0.02, -0.06, 0.17, -0.8, 0.68, -0.62];

model('2714f41e', 'Omega Keycaps', 'Gift Box', 'body spot band stripe bow tail', { band: 'bow', tail: 'stripe', spot: 'body' }, (x, y, z) => {
  begin();
  add(box(x, y, z - 0.4, 0.9, 0.9, 0.46, 0.04), 0);
  add(box(x, y, z - 0.9, 0.95, 0.95, 0.22, 0.05), 0);
  const top = z > 1.08, side = abs(x) > abs(y), u = top ? x : side ? y : x;
  if (dist() < 0.05) {
    let d = 9;
    if (top) for (const [a, b, r] of giftSpots) d = min(d, disc(x - a, y - b, r)); else for (const [a, b, r] of giftSide) d = min(d, disc(u - a, z - b, r));
    paint(d, 1);
  }
  if (dist() < 0.2) {
    const b = top ? min(abs(x), abs(y)) : abs(u);
    raise(b - 0.29, 0.025, 2, 0.02);
    raise(abs(b - 0.2) - 0.04, 0.05, 3, 0.03);
  }
  if (z > 0.95) {
    const h = z - 1.12;
    // Glitter loops at the back, tails falling to the front, plain loops across them and the knot.
    add(egg((x + 0.44) * 0.92 + (y - 0.24) * 0.38, (y - 0.24) * 0.92 - (x + 0.44) * 0.38, h - 0.1, 0.4, 0.17, 0.15), 5);
    add(egg((x - 0.34) * 0.66 + (y - 0.36) * 0.75, (y - 0.36) * 0.66 - (x - 0.34) * 0.75, h - 0.1, 0.4, 0.18, 0.15), 5);
    const t = min(poly(x, y, giftTailA), poly(x, y, giftTailB)) - 0.015;
    add(smax(t, abs(h - 0.13 - 0.05 * y - 0.03 * sin(x * 9 + 1)) - 0.045, 0.03) * 0.9, 5);
    // Each loop is pinched at the knot, opens towards its end and is folded along the middle.
    const m = abs(x), k = y + 0.02 + 0.08 * x, w = 0.08 + 0.24 * smooth(0.08, 0.7, m), lift = 0.12 + 0.12 * smooth(0.1, 0.5, m) - 0.1 * smooth(0.65, 0.95, m);
    add(smax(rect(m - 0.5, k, 0.4, w, 0.1), abs(h - lift + 0.14 * k * k / (w * w)) - 0.09, 0.09) * 0.8, 4);
    if (material() === 4 && dist() < 0.06) carve(min(limb(m, k, h, 0.14, 0, lift + 0.08, 0.6, 0.05, lift + 0.11, 0.04, 0.012), limb(m, k, h, 0.14, 0, lift + 0.08, 0.72, -0.12, lift + 0.08, 0.035, 0.012)), 0.03, 4);
    add(egg(x, y - 0.0, h - 0.22, 0.15, 0.14, 0.12), 5);
  }
  return dist();
}, { step: 0.7 });

// --- Psycho Keycaps: Oinkey --------------------------------------------------------------------------------
// A square pig: flat ears folded over the back corners, bead eyes, a broad snout and a cloven trotter at each front corner.

model('748ebab9', 'Psycho Keycaps', 'Oinkey', 'body ear eye glint snout nostril trotter', { ear: 'body', snout: 'body', nostril: 'body', trotter: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.3, 1.16, 0.34, 0.26), 0);
  if (dist() > 0.8) return dist() - 0.45;
  if (n > -0.3) {
    // Ears lean outwards and hang over the brow.
    const p = (ax - 0.79) * 0.8 - (v - 0.66) * 0.6, q = (v - 0.66) * 0.8 + (ax - 0.79) * 0.6;
    add(egg(p, q, n - 0.36 + 0.25 * p, 0.39, 0.29, 0.13), 1);
    // The snout, blunt in front, over a soft fold for the mouth.
    melt(egg(x, v + 0.1, n - 0.3, 0.6, 0.4, 0.2), 0.15, 0);
    add(smax(egg(x, v + 0.3, n - 0.42, 0.54, 0.38, 0.4), n - 0.66, 0.08), 4);
    carve(egg(ax - 0.22, v + 0.3, n - 0.7, 0.13, 0.14, 0.12), 0.04, 5);
    carve(egg(ax - 0.43, v - 0.17, n - 0.42, 0.19, 0.19, 0.1), 0.04, 0);
    add(ball(ax - 0.43, v - 0.17, n - 0.4, 0.165), 2);
    if (material() === 2) paint(min(disc(ax - 0.4, v - 0.23, 0.055), disc(ax - 0.47, v - 0.1, 0.035)), 3);
    // Trotters, split at the top.
    const a = ax - 0.82, b = v + 0.64;
    add(max(egg(a, b, n - 0.28, 0.27, 0.36, 0.26), -smax(abs(a + 0.08 + 0.25 * (b - 0.2)) - 0.015 - 0.5 * max(0, b - 0.02), 0.02 - b, 0.03) * 0.85), 6);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#3c3e46', glint: '#ffffff' } });

// --- Q Qaps: Smiles ------------------------------------------------------------------------------------------
// A huge glossy dome pulled down to the mouth, a wide grin full of teeth right under it and a few bare toes.

const smilesLeafAt = [[-0.16, 0.52, 0.2], [0.34, 0.27, -0.3], [0.62, 0.72, 0.5], [0.2, 0.94, -0.1]];
const smilesLeaf = (x, w, t) => { const r = hypot(x, w), a = atan2(x, w) + t; return r - 0.13 - 0.17 * (0.5 + 0.5 * cos(a * 7)) ** 2 * (0.75 + 0.25 * cos(a)); };
const smilesLip = [0, -0.24, 0.58, 0.05, 0.5, -0.23, 0.54, 0.055, 0.76, -0.27, 0.46, 0.06, 0.74, -0.48, 0.42, 0.06, 0.5, -0.71, 0.4, 0.06, 0, -0.8, 0.42, 0.065];
const smilesMouth = [-0.1, -0.22, 0.5, -0.22, 0.76, -0.27, 0.74, -0.48, 0.5, -0.71, 0, -0.8, -0.1, -0.8];

model('587efd2', 'Q Qaps', 'Smiles', 'body dome leaf lip mouth tooth toe', { dome: 'body', leaf: 'dome', lip: 'body', mouth: 'body', tooth: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.94, 0.3, 0, 1.3), n - 0.46, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.55;
  if (n > 0 && v < 0) {
    carve(max(poly(ax, v, smilesMouth), 0.24 - n), 0.04, 4);
    // Two rows of blunt teeth that follow the curve of the grin.
    const a = every(x, 7, 0.19), i = round((x - a) / 0.19), b = every(x, 6, 0.2), j = (x - b) / 0.2;
    if (ax < 0.68) {
      add(box(a, v + 0.35 - 0.004 * i * i, n - 0.34, 0.082, 0.1, 0.1, 0.05), 5);
      add(box(b, v + 0.64 - 0.028 * j * j, n - 0.32, 0.085, 0.085, 0.1, 0.05), 5);
    }
    add(tube(ax, v, n, smilesLip), 3);
  }
  add(box(x, v - 0.44, n + 0.02, 0.99, 0.62, 0.72, 0.46), 1);
  if (material() === 1 && n > 0) for (const [a, b, t] of smilesLeafAt) paint(smilesLeaf(x - a, v - b, t), 2);
  if (z < 0.4 && y < 0) {
    add(egg(x + 0.6, y + 0.98, z - 0.14, 0.15, 0.2, 0.16), 6);
    add(egg(x + 0.33, y + 1.0, z - 0.11, 0.13, 0.18, 0.13), 6);
    add(egg(x - 0.34, y + 1.0, z - 0.11, 0.13, 0.18, 0.13), 6);
    add(egg(x - 0.58, y + 0.98, z - 0.13, 0.12, 0.18, 0.14), 6);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- rtg_caps_: Typeset ------------------------------------------------------------------------------------------
// A tall sparkling key with a line drawing let into its top: a block in three columns with its shadow edge drawn beside it.

const typesetInk = (x, w) => min(abs(rect(x + 0.11, w - 0.12, 0.46, 0.43)), line(abs(x + 0.11), w, 0.155, -0.31, 0.155, 0.55, 0), line(x, w, -0.57, -0.52, 0.57, -0.52, 0), line(x, w, 0.57, -0.52, 0.57, 0.5, 0), line(x, w, 0.35, -0.31, 0.57, -0.52, 0)) - 0.042;

model('e152ec27', 'rtg_caps_', 'Typeset', 'body ink', { ink: 'body' }, (x, y, z) => {
  begin();
  const h = 1.26, q = clamp(z / h), t = q - 0.3 * q * (1 - q), r = 0.08 + 0.08 * q, u = y - 0.09 * t;
  const a = abs(x) - 1 + 0.32 * t + r, b = abs(u) - 1 + 0.3 * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.92;
  add(smax(smax(side, (z - h - 0.08 * u + 0.05 * (1 - min(1, (x * x + u * u) / 0.42))) * 0.95, 0.07), -z, 0.04), 0);
  if (z > 1 && dist() < 0.2) raise(typesetInk(x, y - 0.08), 0.02, 1, 0.02);
  return dist();
}, { step: 0.75 });

// --- Sludgekidd: Bheezlebarf ---------------------------------------------------------------------------------------
// A one-eyed monster being sick: horns on the back corners, a hollow ear on each side, four big teeth above
// and two tusks below, and lumps running down over a fat split tongue.

const bheezleHorn = [0.74, 0.7, 0.1, 0.19, 0.85, 0.92, 0.14, 0.155, 0.87, 1.06, 0.2, 0.115, 0.81, 1.19, 0.28, 0.07, 0.72, 1.28, 0.36, 0.025];
const bheezleGoo = [[-0.48, -0.36, 0.13], [-0.32, -0.2, 0.17], [-0.06, -0.26, 0.19], [0.2, -0.1, 0.16], [0.42, -0.24, 0.18]];

model('e4e9cb6', 'Sludgekidd', 'Bheezlebarf', 'body horn eye pupil tooth goo tongue hole', { pupil: 'horn', tooth: 'eye', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.12, 0.32, 0.2), 0);
  if (v > 0.4) { const d = tube(ax, v, n, bheezleHorn); add(d - (d < 0.06 ? 0.018 * sin(v * 38) : 0), 1); }
  if (dist() > 0.8) return dist() - 0.45;
  if (n > -0.4) {
    // Brow and lids round the single eye.
    melt(egg(x, v - 0.8, n - 0.26, 0.5, 0.36, 0.34), 0.16, 0);
    melt(egg(ax - 0.8, v + 0.12, n - 0.22, 0.27, 0.25, 0.26), 0.08, 0);
    melt(egg(ax - 0.8, v - 0.36, n - 0.18, 0.24, 0.34, 0.22), 0.1, 0);
  }
  if (n > 0) {
    carve(egg(ax - 0.82, v - 0.36, n - 0.42, 0.115, 0.2, 0.22), 0.04, 7);
    carve(egg(x, v - 0.8, n - 0.62, 0.27, 0.2, 0.14), 0.05, 0);
    add(ball(x, v - 0.8, n - 0.46, 0.205), 2);
    if (material() === 2) { paint(disc(x + 0.01, v - 0.8, 0.105, 0.115), 3); paint(disc(x + 0.05, v - 0.85, 0.032), 2); }
    // Gums: a row of small lumps over the teeth.
    for (let i = -2; i <= 2; i++) melt(ball(x - i * 0.21, v - 0.4 + 0.012 * i * i, n - 0.36, 0.105), 0.05, 0);
    // The mouth and everything in it.
    carve(max(rect(x, v + 0.36, 0.58, 0.5, 0.22), 0.14 - n), 0.06, 7);
    const t = every(x, 4, 0.255);
    add(box(t, v - 0.16 + 0.12 * x * x, n - 0.4, 0.117, 0.155, 0.12, 0.05), 4);
    add(box(ax - 0.12, v + 0.82, n - 0.32, 0.1, 0.09, 0.09, 0.04), 4);
    add(egg(ax - 0.17, v + 0.54, n - 0.4, 0.23, 0.3, 0.25), 6);
    melt(egg(x, v + 0.36, n - 0.34, 0.38, 0.26, 0.22), 0.05, 6);
    let d = 9;
    for (const [a, b, r] of bheezleGoo) d = smin(d, egg(x - a, v - b, n - 0.5 + 0.2 * ax, r * 1.1, r * 0.78, r * 0.9), 0.08);
    add(d, 5);
    add(limb(ax, v, n, 0.64, -0.72, 0.36, 0.6, -0.14, 0.42, 0.15, 0.05), 4);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { horn: '#1d1c22', eye: '#f2f0ee' } });

// --- SodieCaps: Krescent --------------------------------------------------------------------------------------------
// A tall cloudy key with a crescent moon sunk into its top, the inner edge left as broken as rock.

model('7c1645bf', 'SodieCaps', 'Krescent', 'body top moon', { top: 'body', moon: 'top' }, (x, y, z) => {
  begin();
  const h = 1.18, q = clamp(z / h), r = 0.07 + 0.08 * q, u = y - 0.07 * q;
  const a = abs(x) - 1 + 0.29 * q + r, b = abs(u) - 1 + 0.27 * q + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94;
  add(smax(smax(side, z - h - 0.06 * u, 0.05), -z, 0.04), 0);
  if (z > 0.95 && dist() < 0.2) {
    const w = y - 0.07;
    sink(rect(x, w, 0.61, 0.62, 0.13), 0.035, 1, 0.03);
    const jag = 0.07 * (noise(x * 9, w * 9, 1, 3) - 0.5) + 0.05 * (noise(x * 22, w * 22, 1, 5) - 0.5);
    sink(max(hypot(x, w) - 0.48, 0.36 + jag - hypot(x - 0.36, w - 0.04)), 0.11, 2, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- theboxkeycap: Manga Character ----------------------------------------------------------------------------------
// Clear resin with a little winged baseball cap cast in it: the band with its name in front, a bright brim below.

model('3d89f85e', 'theboxkeycap', 'Manga Character', 'body crown button band brim trim wing', { crown: 'body', button: 'crown', trim: 'wing' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.62, 0.3, 0, 1.34), n - 0.52, 0.2), 0);
  if (dist() < 0.05 && z > 0.2) {
    paint(max(egg(x, y - 0.04, z - 0.4, 1.04, 1.04, 1.1), 0.52 - z), 1);
    if (z > 0.9) paint(disc(x, y - 0.2, 0.42, 0.34), 2);
    // Wings on both sides.
    if (ax > 0.5) paint(poly(y, z, [-0.18, 0.62, 0.1, 0.56, 0.3, 0.74, 0.27, 0.84, 0.4, 0.94, 0.32, 1.0, 0.42, 1.14, 0.14, 1.04, -0.12, 0.86]) - 0.02, 6);
    if (n > 0 && v < 0.4 && y < 0) {
      const w = v + 0.26 * x * x;
      paint(rect(x, w + 0.4, 0.72, 0.12, 0.08), 5);
      paint(rect(x, w + 0.4, 0.66, 0.06, 0.04), 4);
      paint(rect(x, w + 0.08, 0.72, 0.24, 0.16), 5);
      paint(rect(x, w + 0.08, 0.67, 0.19, 0.13), 3);
    }
  }
  return dist();
}, { step: 0.75, defaults: { band: '#1b181a', brim: '#d81e26', wing: '#f2f0ee' } });

// --- Tokkipee: Other ----------------------------------------------------------------------------------------------------
// A plain see-through key with one big puffy star under its top.

const otherStar = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i) => { const a = PI / 2 + (i * PI) / 5, r = i & 1 ? 0.25 : 0.55; return [r * cos(a), r * sin(a)]; });

model('15f73173', 'Tokkipee', 'Other', 'body top star echo', { top: 'body', echo: 'star' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.03, 1.04), 0);
  if (z > 0.9) {
    const w = y - 0.03;
    paint(rect(x, w, 0.69, 0.7, 0.06), 1);
    raise(poly(x, w, otherStar) - 0.05, 0.03, 2, 0.05);
  }
  // The star shines back out of the walls just below the edge.
  if (dist() < 0.05 && z < 0.96) paint(min(max(y, rect(x + 0.04, z - 0.83, 0.44, 0.07, 0.06)), max(-x, rect(y - 0.05, z - 0.8, 0.42, 0.08, 0.06))), 3);
  return dist();
}, { step: 0.7 });

// --- ZellKey: KINA -------------------------------------------------------------------------------------------------------
// A mask over a woman's face: shut eyes and a broad nose above, then a fringe of black lashes, a dark veil,
// her own nose and a wide painted mouth. Ribbed horns curl round both cheeks and the block is rough as coral.

const kinaHorn = [0.78, 0.16, 0.26, 0.09, 0.92, -0.06, 0.32, 0.14, 0.93, -0.34, 0.34, 0.145, 0.8, -0.58, 0.36, 0.12, 0.58, -0.7, 0.4, 0.05];
const kinaBrow = [0.12, 0.72, 0.44, 0.1, 0.42, 0.8, 0.4, 0.11, 0.74, 0.62, 0.34, 0.11, 0.8, 0.34, 0.34, 0.1];
const kinaMouth = [-0.1, -0.44, 0.0, -0.44, 0.14, -0.39, 0.44, -0.46, 0.34, -0.68, 0.16, -0.82, -0.1, -0.84];
const kinaLip = [0, -0.43, 0.5, 0.055, 0.14, -0.38, 0.5, 0.06, 0.45, -0.46, 0.42, 0.045, 0.34, -0.66, 0.46, 0.055, 0.16, -0.79, 0.5, 0.06, 0, -0.81, 0.5, 0.06];

model('19eca88d', 'ZellKey', 'KINA', 'body brow bridge veil lash nose lip mouth tooth horn', { brow: 'body', bridge: 'body', nose: 'bridge', horn: 'body', veil: 'lash', mouth: 'lash', tooth: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.1, 1.14, 0.32, 0.12), 0);
  if (dist() > 0.7) return dist() - 0.4;
  if (dist() < 0.08 && (n < 0.2 || ax > 0.7)) swell(0.07 * noise(x * 8, y * 8, z * 8, 3) - 0.03);
  if (n > 0) {
    // The mask: a brow over each shut eye, and the nose spreading between them.
    carve(egg(ax - 0.46, v - 0.42, n - 0.42, 0.27, 0.2, 0.16), 0.08, 0);
    melt(egg(ax - 0.46, v - 0.4, n - 0.28, 0.18, 0.12, 0.1), 0.03, 0);
    melt(tube(ax, v, n, kinaBrow), 0.07, 1);
    melt(limb(x, v, n, 0, 0.78, 0.38, 0, 0.26, 0.48, 0.1, 0.24), 0.08, 2);
    melt(limb(ax, v, n, 0.08, 0.3, 0.48, 0.4, 0.17, 0.4, 0.19, 0.12), 0.08, 2);
    // The veil lies in the hollow below, finely lined.
    const veil = max(ax - 0.8, abs(v + 0.2) - 0.25 + 0.1 * ax);
    carve(max(veil, 0.24 - n), 0.05, 3);
    if (material() === 3 && dist() < 0.04) swell(0.012 * sin((v * 0.9 - ax * 0.45) * 44));
    melt(egg(x, v + 0.22, n - 0.42, 0.15, 0.17, 0.18), 0.05, 5);
    // Mouth: full lips edged in black, open on two rows of small teeth.
    add(smax(poly(ax, v, kinaMouth) - 0.12, abs(n - 0.3) - 0.17, 0.05), 7);
    add(tube(ax, v, n, kinaLip), 6);
    const t = every(x, 6, 0.115);
    if (ax < 0.34) { add(egg(t, v + 0.545, n - 0.46, 0.045, 0.055, 0.05), 8); add(egg(t, v + 0.675, n - 0.46, 0.045, 0.045, 0.05), 8); }
    // Lashes: thick curved bristles, longest in the middle.
    for (let i = 0; i < 5; i++) add(limb(ax, v, n, i * 0.115, 0.16 - 0.014 * i * i, 0.68 - 0.035 * i, i * 0.145, -0.02 - 0.012 * i * i, 0.64 - 0.035 * i, 0.05, 0.022), 4);
    const d = tube(ax, v, n, kinaHorn);
    add(d - (d < 0.06 ? 0.022 * sin(atan2(v + 0.28, ax - 0.5) * 22) : 0), 9);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { lash: '#1b191c' } });

// --- Craftkey: National Flags & Emblems ------------------------------------------------------------------------------------
// Keys for a national day, each cast its own way: a glossy key with a picture under its top, a gold one with a bronze drum
// cut into it, a rough frame round a red field, big square letters on a puzzle, and a framed relief of a flag over a lotus pond.

const flagsPoints = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i) => { const a = PI / 2 + (i * PI) / 5, r = i & 1 ? 0.42 : 1; return [r * cos(a), r * sin(a)]; });
/** A five-pointed star of radius r whose faces rise from the edge to a ridge. */
const flagsStar = (x, w, r, h, up, k, m) => { const d = poly(x / r, w / r, flagsPoints) * r; if (d < 0.15) add(max(d, h - up + k * d) * 0.8, m); };
const flagsKey = (x, y, z) => cap(x, y, z, 0.72, 0.1, 0.02, 1.05);

const flagsPicture = (x, y, z) => {
  begin();
  add(flagsKey(x, y, z), 0);
  if (z > 0.9) paint(rect(x, y - 0.04, 0.66, 0.67, 0.14), 1);
  return dist();
};

const flagsDrum = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.14, 0.02, 1.05), 0);
  if (dist() < 0.06) paint(z - 0.26, 2);
  if (z > 0.9 && dist() < 0.2) {
    const w = y - 0.04, r = hypot(x, w), a = atan2(w, x), h = z - 1.03;
    if (r < 0.64) {
      sink(min(abs(r - 0.6), abs(r - 0.42)) - 0.015, 0.03, 5, 0.01);
      // Birds in the outer ring, small curls in the inner one.
      const s = PI / 7, b = a - s * round(a / s), t = PI / 9, c = a - t * round(a / t);
      sink(min(line(r - 0.51, r * b, -0.035, -0.06, 0.03, 0.05, 0.016), line(r - 0.33, r * c, -0.02, -0.01, 0.025, 0.01, 0.014)), 0.02, 5, 0.01);
      sink(r - 0.235, 0.05, 2, 0.02);
      flagsStar(x, w, 0.22, h, 0.01, 0.5, 3);
    }
  }
  return dist();
};

const flagsFrame = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.08, 0, 0.95), 0);
  if (dist() < 0.12) swell(0.05 * noise(x * 7, y * 7, z * 7, 6) - 0.02);
  if (z > 0.75 && dist() < 0.4) {
    const w = y - 0.04, e = rect(x, w, 0.66, 0.67, 0.06);
    // The rim is torn and uneven, the field inside it smooth.
    add(smax(abs(e - 0.045) - 0.05 - 0.05 * (noise(x * 9, w * 9, 1, 4) - 0.5), z - 1.08 - 0.06 * noise(x * 6, w * 6, 2, 8), 0.04) * 0.8, 4);
    add(max(e, z - 1.02), 2);
    flagsStar(x, w - 0.07, 0.5, z - 1.02, 0.03, 0.7, 3);
  }
  return dist();
};

const flagsGlyph = [
  [-0.3, 0.29, [-1, -1, -1, 1, -0.45, 1, 0, 0.45, 0.45, 1, 1, 1, 1, -1, 0.42, -1, 0.42, 0.1, 0, -0.4, -0.42, 0.1, -0.42, -1]],
  [0.3, 0.29, [-1, -1, -1, 1, -0.35, 1, -0.35, 0.4, 0.3, 1, 1, 1, 1, 0.65, 0.4, 0, 1, -0.65, 1, -1, 0.3, -1, -0.35, -0.4, -0.35, -1]],
  [-0.3, -0.29, [-1, 1, -0.4, 1, 0.05, -0.1, 0.4, 1, 1, 1, 1, -1, -0.2, -1, -1, 0.35]],
  [0.3, -0.29, [-1, -1, -1, 1, -0.35, 1, 0.4, -0.05, 0.4, 1, 1, 1, 1, -1, 0.35, -1, -0.4, 0.05, -0.4, -1]],
];
const flagsLetters = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.73, 0.13, 0, 1.12), 0);
  if (z > 0.95 && dist() < 0.2) {
    const w = y - 0.05, h = z - 1.12;
    paint(rect(x, w, 0.66, 0.66, 0.14), 1);
    let d = 9;
    for (const [a, b, p] of flagsGlyph) d = min(d, poly((x - a) / 0.27, (w - b) / 0.26, p) * 0.265);
    raise(d, 0.02, 2, 0.02);
    paint(poly(x / 0.35, (w - 0.01) / 0.35, flagsPoints), 5);
    flagsStar(x, w - 0.01, 0.29, h, 0.05, 0.3, 3);
  }
  return dist();
};

const flagsPetal = (x, w, a, len, wide) => { const s = sin(a), c = cos(a); return disc(x * c - w * s, x * s + w * c - len / 2, wide, len / 2); };
const flagsClouds = [[0.44, 0.5, 0.12], [0.3, 0.55, 0.08], [0.56, 0.44, 0.08], [-0.56, -0.02, 0.13], [-0.4, -0.06, 0.1], [-0.52, 0.12, 0.08], [0.52, -0.04, 0.12], [0.36, -0.02, 0.09], [0.58, 0.14, 0.07]];
const flagsLeaves = [[-0.32, -0.42, 0.2, 0.15], [0.42, -0.34, 0.17, 0.12], [0.2, -0.5, 0.12, 0.08]];
const flagsLotus = [[1.3, 0.34, 0.035], [-1.3, 0.34, 0.035], [0.85, 0.37, 0.055], [-0.85, 0.37, 0.055], [0.4, 0.38, 0.075], [-0.4, 0.38, 0.075], [0, 0.3, 0.095]];
/** `big` spreads the flag over the frame and down on to the flowers. */
const flagsPondOf = (big) => (x, y, z) => {
  begin();
  add(flagsKey(x, y, z), 0);
  if (z > 0.8 && dist() < 0.3) {
    const w = y - 0.04, e = rect(x, w, 0.62, 0.64, 0.12);
    raise(abs(e - 0.02) - 0.05, 0.03, 4, 0.03);
    if (e < 0.0) {
      sink(e + 0.03, 0.05, 1, 0.01);
      // Water with small waves, clouds above it, then the plants, each layer over the last.
      if (w < -0.22 && material() === 1) { paint(-1, 10); swell(0.016 * sin((w + 0.03 * abs(sin(x * 13))) * 62)); }
      const s = dist(), lay = (d, h, m, k = 0.03) => add(smax(max(d, e + 0.03), s - h, k), m);
      let d = 9;
      for (const [a, b, r] of flagsClouds) d = min(d, disc(x - a, w - b, r, r * 0.7));
      lay(d, 0.025, 9);
      for (const [a, b, p, q] of flagsLeaves) { const t = atan2(w - b, x - a); lay(disc(x - a, w - b, p + 0.012 * sin(t * 9), q + 0.012 * sin(t * 9)), 0.045, 8, 0.05); }
      lay(disc(x + 0.5, w + 0.2, 0.07, 0.09), 0.04, 6);
      for (const [t, len, h] of flagsLotus) lay(flagsPetal(x - 0.06, w + 0.36, t, len, 0.09), h, 6);
      lay(flagsPetal(x - 0.06, w + 0.17, 0, 0.17, 0.08), 0.11, 7);
      // The flag flies across the top, its cloth in folds that run down from the pole.
      const f = max(-0.5 - 0.05 * big - 0.12 * (w - 0.55) - x, x - 0.5 - 0.12 * big, w - 0.56 - 0.02 * sin(x * 7) + 0.1 * big * (x + 0.4), 0.1 - big * (0.1 + 0.12 * x) + 0.04 * sin(x * 9 + 0.6) - 0.05 * x - w);
      lay(f * 0.9, 0.06 + 0.014 * sin((x + 0.35 * w) * 15), 2);
      flagsStar(x + 0.03, w - 0.33 + 0.06 * big, 0.21 + 0.03 * big, s, 0.07, 0.25, 3);
    }
  }
  return dist();
};
const flagsPond = flagsPondOf(0);

/** Pictures traced on a photo for the faces of a key: face, material, half-width of the brush (0 a filled outline, -1 an oval), points … */
const a2Drawn = (list) => {
  const faces = [[], [], [], [], []];
  for (let i = 0; i < list.length; i += 4) {
    const [f, m, r, p] = list.slice(i, i + 4), X = r < 0 ? [p[0] - p[2], p[0] + p[2]] : p.filter((_, k) => !(k & 1)), Y = r < 0 ? [p[1] - p[3], p[1] + p[3]] : p.filter((_, k) => k & 1), e = max(r, 0);
    faces[f].push([m, r, p, min(...X) - e, max(...X) + e, min(...Y) - e, max(...Y) + e]);
  }
  return (f, u, v) => {
    for (const [m, r, p, a, b, c, d] of faces[f]) if (u > a && u < b && v > c && v < d) {
      if (r === 0) paint(poly(u, v, p), m); else if (r < 0) paint(hypot((u - p[0]) / p[2], (v - p[1]) / p[3]) - 1, m);
      else for (let i = 2; i < p.length; i += 2) if (line(u, v, p[i - 2], p[i - 1], p[i], p[i + 1], r) < 0) { paint(-1, m); break; }
    }
  };
};

// Vietnam Keycap – White: two children in cone hats, she with braids and he with a flag on a spear
const a2Kids = a2Drawn([
  0, 14, 0.04, [-0.55, 0.03, -0.6, -0.07, -0.63, -0.12], 0, 14, 0.033, [-0.12, 0.03, -0.1, -0.06, -0.11, -0.13], 0, 14, 0.044, [-0.49, -0.32, -0.49, -0.36], 0, 12, 0.026, [-0.49, -0.32, -0.49, -0.36],
  0, 14, 0.043, [-0.35, -0.31, -0.34, -0.34], 0, 12, 0.026, [-0.35, -0.31, -0.34, -0.34], 0, 14, 0.043, [-0.56, -0.21, -0.59, -0.23], 0, 12, 0.026, [-0.56, -0.21, -0.59, -0.23], 0, 14, 0.042, [-0.21, -0.14, -0.18, -0.19],
  0, 12, 0.026, [-0.21, -0.14, -0.18, -0.19], 0, 14, 0.026, [-0.52, -0.1, -0.45, -0.07, -0.29, -0.05, -0.18, -0.13, -0.24, -0.28, -0.4, -0.3, -0.57, -0.28, -0.55, -0.17, -0.52, -0.1],
  0, 2, 0, [-0.52, -0.1, -0.45, -0.07, -0.29, -0.05, -0.18, -0.13, -0.24, -0.28, -0.4, -0.3, -0.57, -0.28, -0.55, -0.17],
  0, 3, 0, [-0.39, -0.14, -0.38, -0.17, -0.33, -0.17, -0.37, -0.19, -0.37, -0.23, -0.4, -0.21, -0.44, -0.23, -0.43, -0.19, -0.46, -0.17, -0.41, -0.17],
  0, 14, 0, [-0.09, 0.09, -0.14, 0, -0.27, -0.06, -0.42, -0.07, -0.55, -0.03, -0.58, 0.06, -0.53, 0.15, -0.4, 0.21, -0.25, 0.22, -0.13, 0.17],
  0, 12, 0, [-0.12, 0.09, -0.16, 0.01, -0.28, -0.05, -0.41, -0.06, -0.52, -0.02, -0.56, 0.05, -0.51, 0.13, -0.39, 0.19, -0.26, 0.2, -0.15, 0.16],
  0, 14, 0, [-0.63, 0.14, -0.47, 0.22, -0.28, 0.25, -0.12, 0.24, -0.1, 0.19, -0.18, 0.19, -0.24, 0.21, -0.3, 0.18, -0.39, 0.19, -0.44, 0.14, -0.53, 0.12, -0.58, 0.05], 0, 14, 0.026, [-0.49, 0.05, -0.45, 0.09, -0.41, 0.08],
  0, 14, 0.026, [-0.28, 0.06, -0.23, 0.1, -0.19, 0.07], 0, 14, 0.026, [-0.4, 0.01, -0.34, 0, -0.3, 0.02],
  0, 14, 0.026, [-0.67, 0.17, -0.47, 0.32, -0.29, 0.44, -0.24, 0.44, -0.14, 0.38, -0.04, 0.3, -0.12, 0.25, -0.28, 0.25, -0.47, 0.23, -0.59, 0.18, -0.67, 0.17],
  0, 11, 0, [-0.67, 0.17, -0.47, 0.32, -0.29, 0.44, -0.24, 0.44, -0.14, 0.38, -0.04, 0.3, -0.12, 0.25, -0.28, 0.25, -0.47, 0.23, -0.59, 0.18], 0, 14, 0.047, [-0.06, -0.2, -0.06, -0.24], 0, 12, 0.028, [-0.06, -0.2, -0.06, -0.24],
  0, 14, 0.029, [0.3, -0.09, 0.29, -0.17, 0.27, -0.24], 0, 14, 0, [-0.03, -0.22, 0.12, -0.22, 0.27, -0.2, 0.25, -0.32, 0.19, -0.38, 0.11, -0.32, 0.05, -0.36, -0.03, -0.34],
  0, 14, 0.026, [-0.04, -0.11, 0.03, -0.07, 0.16, -0.06, 0.28, -0.07, 0.25, -0.22, 0.12, -0.24, 0, -0.23, 0.02, -0.15, -0.04, -0.11],
  0, 2, 0, [-0.04, -0.11, 0.03, -0.07, 0.16, -0.06, 0.28, -0.07, 0.25, -0.22, 0.12, -0.24, 0, -0.23, 0.02, -0.15],
  0, 3, 0, [0.13, -0.1, 0.14, -0.13, 0.18, -0.14, 0.15, -0.16, 0.15, -0.19, 0.12, -0.17, 0.08, -0.19, 0.09, -0.16, 0.06, -0.14, 0.11, -0.14],
  0, 14, 0, [0.43, 0.12, 0.38, 0.02, 0.26, -0.04, 0.1, -0.05, -0.02, -0.01, -0.07, 0.08, -0.01, 0.17, 0.11, 0.23, 0.26, 0.24, 0.38, 0.2],
  0, 12, 0, [0.41, 0.11, 0.36, 0.03, 0.25, -0.03, 0.11, -0.04, 0, 0, -0.04, 0.08, 0.01, 0.16, 0.12, 0.21, 0.26, 0.22, 0.37, 0.18],
  0, 14, 0, [-0.12, 0.22, 0.13, 0.27, 0.33, 0.24, 0.46, 0.15, 0.43, 0.09, 0.36, 0.14, 0.29, 0.2, 0.2, 0.19, 0.09, 0.2, -0.02, 0.19, -0.08, 0.1], 0, 14, 0.048, [0.39, 0.07, 0.4, 0.08], 0, 12, 0.032, [0.39, 0.07, 0.4, 0.08],
  0, 14, 0.026, [0, 0.07, 0.03, 0.11, 0.08, 0.09], 0, 14, 0.026, [0.19, 0.07, 0.23, 0.1, 0.28, 0.08], 0, 14, 0.026, [0.06, 0.03, 0.14, 0.01, 0.19, 0.04],
  0, 14, 0.026, [-0.11, 0.25, 0.06, 0.34, 0.21, 0.42, 0.27, 0.45, 0.38, 0.37, 0.5, 0.25, 0.53, 0.15, 0.46, 0.16, 0.33, 0.23, 0.13, 0.26, -0.11, 0.25],
  0, 11, 0, [-0.11, 0.25, 0.06, 0.34, 0.21, 0.42, 0.27, 0.45, 0.38, 0.37, 0.5, 0.25, 0.53, 0.15, 0.46, 0.16, 0.33, 0.23, 0.13, 0.26], 0, 14, 0.026, [0.55, -0.25, 0.58, -0.07, 0.59, 0.08, 0.6, 0.26],
  0, 14, 0.026, [0.36, 0.04, 0.54, 0.04, 0.57, -0.13, 0.46, -0.12, 0.35, -0.12, 0.36, 0.04], 0, 14, 0.026, [0.59, 0.03, 0.74, 0.02, 0.69, -0.16, 0.56, -0.13, 0.59, 0.03], 0, 2, 0, [0.36, 0.04, 0.54, 0.04, 0.55, -0.05, 0.35, -0.05],
  0, 13, 0, [0.35, -0.05, 0.55, -0.05, 0.57, -0.13, 0.46, -0.12, 0.35, -0.12], 0, 2, 0, [0.59, 0.03, 0.74, 0.02, 0.72, -0.06, 0.57, -0.05], 0, 13, 0, [0.57, -0.05, 0.72, -0.06, 0.69, -0.16, 0.56, -0.13],
  0, 3, -1, [0.46, -0.03, 0.03, 0.02], 0, 3, -1, [0.65, -0.04, 0.03, 0.02], 0, 14, 0.029, [0.59, 0.21, 0.59, 0.1], 0, 14, 0.026, [0.6, 0.36, 0.66, 0.25, 0.66, 0.13, 0.59, 0.21, 0.6, 0.36],
  0, 11, 0, [0.6, 0.36, 0.66, 0.25, 0.66, 0.13, 0.59, 0.21],
]);

const a2KidsKey = (x, y, z) => {
  begin();
  add(flagsKey(x, y, z), 0);
  if (z > 0.9) { paint(rect(x, y - 0.04, 0.66, 0.67, 0.14), 1); if (dist() < 0.05 && a2Key(x, y, z, 0.72, 1.05) === 0) a2Kids(0, a2U(), (a2V() + 0.02) / 1.2); }
  return dist();
};

const a2Temple = flagsPondOf(1);

model('2ce49793', 'Craftkey', 'National Flags & Emblems', 'body top flag star rim groove lotus heart leaf cloud sea straw skin sky ink', { top: 'body', rim: 'body', groove: 'body', lotus: 'rim', heart: 'lotus', leaf: 'rim', cloud: 'rim', straw: 'star', skin: 'top', sky: 'top', ink: 'sea' }, flagsPicture, { step: 0.7, defaults: { flag: '#d81c22', star: '#f2bf3e', sea: '#1c2440' }, shapes: {
  kids: { map: a2KidsKey, of: (name, at) => at === 1 },
  temple: { map: a2Temple, of: (name, at) => at === 7 },
  drum: { map: flagsDrum, of: (name) => name === 'Hồn Việt' },
  frame: { map: flagsFrame, of: (name) => name === 'Lạc Hồng' },
  letters: { map: flagsLetters, of: (name) => name === 'Craftkey x MKVN Meetup 2025' },
  pond: { map: flagsPond, of: (name) => name === 'Sắc Việt' },
} });

// --- Zero Keycaps: Porri ------------------------------------------------------------------------------
// A ball of white fur that is the whole key: wide-set black eyes, a fat red tongue under a puffy lip, stubby dark horns
// at the back and two dark feet in front.

const porriFur = (u, v) => {
  const row = floor(v), f = v - row, a = u + (row & 1) * 0.5, t = abs(a - floor(a) - 0.5) * 2;
  const lip = f - 0.7 * t;
  return lip < 0 ? 0.3 + 0.3 * smooth(-0.25, -0.05, -0.3 - lip) : 0.5 + 0.5 * smooth(0.75, 0, lip);
};

model('145b9df0', 'Zero Keycaps', 'Porri', 'body horn eye tongue foot', { foot: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(egg(x, y - 0.02, z - 0.68, 1.02, 0.94, 0.84), 0);
  melt(egg(x, y, z - 0.3, 0.96, 0.92, 0.5), 0.2, 0);
  if (dist() > 0.5) return max(dist() - 0.2, -z);
  if (dist() < 0.2) {
    // Tufts in rings around the face, pointing away from it; the brow and the cheeks stay smooth.
    const r = hypot(x, v - 0.1), t = atan2(r, n), a = atan2(x, 0.1 - v) + 0.4 * (noise(x * 1.8, v * 1.8, n * 1.8, 6) - 0.5);
    const g = smooth(0.6, 0.95, t + (v < 0 ? 0.1 : 0));
    swell(0.2 * g * (porriFur(a * 14 / (2 * PI), 0.4 - t * 2.1) - 0.65));
  }
  add(tube(ax, y, z, [0.7, 0.36, 1.0, 0.17, 0.96, 0.4, 1.08, 0.15, 1.1, 0.34, 1.2, 0.08]), 1);
  add(egg(ax - 0.52, y + 0.84, z - 0.12, 0.27, 0.26, 0.17), 4);
  if (n > 0) {
    // Cheeks and the puffy lip over the tongue.
    melt(egg(ax - 0.21, v - 0.02, n - 0.83, 0.25, 0.15, 0.14), 0.08, 0);
    melt(limb(ax, v, n, 0.4, -0.06, 0.84, 0.53, 0.08, 0.78, 0.06, 0.035), 0.05, 0);
    carve(tube(ax, v, n, [0.1, -0.13, 0.98, 0.03, 0.34, -0.13, 0.9, 0.03, 0.46, 0.0, 0.84, 0.02]), 0.04, 0);
    // Eyes in soft lids.
    const e = disc(ax - 0.5, v - 0.25, 0.145, 0.165);
    raise(abs(e - 0.03) - 0.03, 0.035, 0, 0.05);
    raise(e, 0.03, 2, 0.05);
    add(egg(ax - 0.11, v + 0.28, n - 0.92, 0.22, 0.27, 0.16), 3);
    if (material() === 3) sink(line(x, v, 0, -0.08, 0, -0.33, 0.014), 0.03, 3, 0.03);
  }
  return max(dist(), -z);
}, { step: 0.55 });

// --- 2MCaps: Lucky Toad -------------------------------------------------------------------------------
// A toad dressed for a lion dance: a pale face with a big red nose and golden lips, blue curls at its temples, a green
// cord around the neck, a red robe with flames on the sleeves, a striped belly and a heap of gold at its feet.

const LUCKY_CURLS = [[0.6, 0.12, 1.42, 0.22], [0.8, 0.0, 1.14, 0.17], [0.8, -0.26, 0.95, 0.18]];
const LUCKY_ROPE = [0, 0.72, 1.3, 0.07, 0.46, 0.64, 1.28, 0.07, 0.82, 0.36, 1.06, 0.07, 0.92, -0.06, 0.82, 0.07, 0.84, -0.46, 0.7, 0.07, 0.6, -0.76, 0.62, 0.07, 0.42, -0.84, 0.6, 0.06];
const LUCKY_FLAME = [0.55, 0.2, 1.05, 0.2, 1.06, 0.46, 0.94, 0.38, 0.86, 0.6, 0.78, 0.42, 0.66, 0.5, 0.55, 0.4];
const LUCKY_SPARK = [0.66, 0.24, 0.96, 0.24, 0.94, 0.32, 0.86, 0.48, 0.78, 0.32, 0.68, 0.36];

model('583faae4', '2MCaps', 'Lucky Toad', 'body face eye pupil nose muzzle lip curl rope back gold belly', { gold: 'lip', muzzle: 'back' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.3, 0, 0.8), 0);
  if (dist() > 0.9) return dist() - 0.5;
  // The dark back, and the pale head in front of it.
  melt(egg(x, y - 0.26, z - 0.72, 0.84, 0.68, 0.66), 0.08, 9);
  if (z < 0.62 + 0.12 * y) paint(-1, 0);
  add(egg(x, y + 0.1, z - 1.04, 0.68, 0.6, 0.48), 1);
  // Golden curls across the crown.
  if (z > 0.9) { const i = every(x, 5, 0.25); melt(egg(i, y - 0.3, z - 1.5 + 0.42 * x * x, 0.14, 0.15, 0.13), 0.02, 10); if (material() === 10) sink(abs(hypot(i, y - 0.24) - 0.07) - 0.014, 0.04, 10); }
  // Blue curls at the temples.
  if (ax > 0.35) for (const [cx, cy, cz, R] of LUCKY_CURLS) {
    const a = ax - cx, b = y - cy, c = z - cz, m = 0.5 * a - 0.5 * b + 0.707 * c, p = 0.707 * (a + b), q = 0.5 * (b - a) + 0.707 * c;
    add(slab(hypot(p, q) - R, m, -0.14, 0.05, 0.04), 7);
    if (m > 0 && material() === 7) carve(coil(p, q, m - 0.055, R * 0.8, 1.5, 0.018), 0.02, 7);
  }
  // The cord, twisted.
  { const d = tube(ax, y, z, LUCKY_ROPE); add(d < 0.1 ? d - 0.014 * sin((y * 1.2 - z + ax * 0.6) * 34) : d, 8); }
  if (y < 0) {
    // Eyes under heavy lids, looking up.
    melt(egg(ax - 0.37, y + 0.32, z - 1.33, 0.24, 0.2, 0.2), 0.05, 1);
    add(ball(ax - 0.38, y + 0.42, z - 1.34, 0.18), 2);
    add(ball(ax - 0.37, y + 0.545, z - 1.41, 0.08), 3);
    // Brown muzzle with its two buds, and the nose on top.
    add(egg(ax - 0.34, y + 0.52, z - 1.03, 0.36, 0.24, 0.15), 5);
    add(ball(ax - 0.3, y + 0.72, z - 1.12, 0.1), 5);
    add(ball(x, y + 0.6, z - 1.25, 0.22), 4);
    add(ball(x, y + 0.08, z - 1.5, 0.075), 4);
    // Two golden lips.
    melt(tube(ax, y, z, [0, -0.82, 0.94, 0.08, 0.34, -0.77, 0.96, 0.08, 0.6, -0.58, 1.02, 0.07, 0.68, -0.4, 1.1, 0.05]), 0.02, 6);
    add(tube(ax, y, z, [0, -0.86, 0.74, 0.065, 0.36, -0.82, 0.76, 0.065, 0.62, -0.64, 0.84, 0.05]), 6);
    // Belly, sleeves, hands and the gold.
    add(egg(x, y + 0.64, z - 0.38, 0.52, 0.42, 0.4), 11);
    if (material() === 11 && sin((z + 0.3 * x * x) * 24 + 0.8) > 0.1) paint(-1, 1);
    melt(limb(ax, y, z, 0.88, -0.2, 0.56, 0.8, -0.74, 0.36, 0.24, 0.24), 0.06, 0);
    if (material() === 0 && y < -0.6) { paint(poly(ax, z, LUCKY_FLAME), 10); paint(poly(ax, z, LUCKY_SPARK), 7); }
    add(ball(ax - 0.78, y + 0.98, z - 0.1, 0.1), 1);
  }
  if (z < 0.4) {
    const g = every(x, 4, 0.31), k = round(x / 0.31 + 1.5);
    add(egg(g, y + 0.98, z - 0.11 - 0.04 * (k & 1), 0.18, 0.15, 0.14), 10);
    if (material() === 10) sink(abs(hypot(g, z - 0.13 - 0.04 * (k & 1)) - 0.09) - 0.012, 0.03, 10);
    if (y > -0.7) add(egg(ax - 0.98, every(y - 0.2, 5, 0.26), z - 0.07, 0.1, 0.14, 0.09), 10);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { pupil: '#17151a' } });

// --- Black Mage Caps: Mage Blank: Spell Show ----------------------------------------------------------
// The mage's plain key again, straight sides and crisp edges; the show is in the resin.

model('e5fb016a', 'Black Mage Caps', 'Mage Blank - Spell Show', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.02, 0.015, 1.02), 0);
  return dist();
}, { name: 'Mage Blank: Spell Show', step: 0.85 });

// --- DELLA KEY: 8. Bone Dragon [END] ------------------------------------------------------------------
// A clear key over a cave of rust-coloured rock. The skeleton of a dragon lies in it, its long skull in the near left corner,
// ribs and claws fanned out behind; more of it shows through the front, with a small skull hung on a chain.

const DELLA_BONES = [
  [-0.36, 0.02, 0.05, -0.48, 0.22, 0.055, -0.44, 0.46, 0.045, -0.26, 0.58, 0.018],
  [-0.2, 0.06, 0.05, -0.22, 0.28, 0.055, -0.08, 0.48, 0.045, 0.12, 0.56, 0.018],
  [-0.1, 0.02, 0.05, 0.06, 0.2, 0.055, 0.24, 0.32, 0.045, 0.46, 0.32, 0.018],
  [-0.04, -0.1, 0.05, 0.18, 0.0, 0.055, 0.42, 0.04, 0.045, 0.57, 0.18, 0.018],
  [-0.06, -0.24, 0.045, 0.18, -0.2, 0.055, 0.42, -0.2, 0.045, 0.59, -0.08, 0.018],
  [-0.12, -0.42, 0.04, 0.14, -0.42, 0.055, 0.4, -0.42, 0.045, 0.57, -0.32, 0.018],
];
const DELLA_WING = [
  [0.62, 0.74, 0.025, 0.5, 0.68, 0.05, 0.24, 0.74, 0.055, -0.02, 0.84, 0.05],
  [0.24, 0.74, 0.05, 0.4, 0.56, 0.045, 0.56, 0.5, 0.025],
  [-0.02, 0.84, 0.045, -0.12, 0.74, 0.04, -0.2, 0.6, 0.04],
];
const dellaRibs = (p, q, h, set) => {
  let d = 9;
  for (const b of set) for (let i = 0; i < b.length - 3; i += 3) d = min(d, limb(p, q, h, b[i], b[i + 1], 0, b[i + 3], b[i + 4], 0, b[i + 2], b[i + 5]));
  return d;
};

model('631396de', 'DELLA KEY', '8. Bone Dragon [END]', 'body void bone glass socket', { void: 'body', socket: 'void' }, (x, y, z) => {
  begin();
  const key = cap(x, y, z, 0.7, 0.03, 0, 1.14);
  if (key > 0.3) return key - 0.1;
  add(key, 0);
  const w = 1 - 0.3 * clamp(z / 1.14), edge = min(w - abs(x), w - abs(y - 0.04 * z / 1.14));
  const hole = rect(x, y - 0.04, 0.665, 0.665, 0.04);
  if (z > 0.86 && hole < 0.04) {
    carve(max(hole, 0.92 - z), 0.02, 1);
    if (hole < 0) {
      // Rock along the left wall and across the near edge, black behind the bones.
      const k = noise(x * 6, y * 6, 2, 3), r = min(x + 0.55 - 0.12 * k, y + 0.55 - 0.1 * k + 0.12 * x);
      add(max(z - 1.12 + 0.2 * noise(x * 9, y * 9, 1, 8), r), 0);
      const d = dellaRibs(x, y, z - 1.05, DELLA_BONES);
      add(d < 0.08 ? d - 0.06 * (noise(x * 12, y * 12, z * 12, 5) - 0.45) : d, 2);
      // The skull, long and narrow, seen from above, its snout in the near left corner.
      const p = (x + 0.3) * 0.88 - (y + 0.22) * 0.47, q = (x + 0.3) * 0.47 + (y + 0.22) * 0.88, m = abs(p), top = poly(m, q, [-0.1, 0.18, 0.1, 0.17, 0.15, 0.05, 0.08, -0.08, 0.08, -0.27, 0.03, -0.33, -0.1, -0.33]) - 0.02;
      if (z > 0.94) carve(max(top - 0.05, 0.98 - z), 0.02, 1);
      add(slab(top, z, 0.92, 1.18 + 0.1 * q, 0.06), 2);
      carve(egg(m - 0.095, q - 0.035, z - 1.18, 0.036, 0.065, 0.08), 0.01, 4);
    }
  } else if (y < -0.6 && edge < 0.12) {
    // Through the front: dark above, broken rock below, and the rest of the bones between.
    const f = -(y + w), up = z, R = noise(x * 5, z * 5, 4, 7);
    if (z > 0.44 + 0.28 * R - 0.12 * x) paint(-1, 1);
    else if (key < 0.06) swell(0.05 * noise(x * 8, y * 8, z * 8, 9) - 0.03);
    if (z > 0.3 && abs(x) < w - 0.04) {
      const d = dellaRibs(x, up, f + 0.02, DELLA_WING);
      add(d < 0.08 ? d - 0.05 * (noise(x * 12, y * 12, z * 12, 5) - 0.45) : d, 2);
      // Chain and little skull, and a spike of rock beside them.
      add(min(egg(x + 0.36, up - 0.46, f + 0.02, 0.15, 0.14, 0.1), box(x + 0.36, up - 0.34, f + 0.02, 0.085, 0.08, 0.08, 0.02)), 2);
      sink(min(disc(abs(x + 0.36) - 0.064, up - 0.47, 0.045, 0.05), rect(x + 0.36, up - 0.33, 0.07, 0.016)), 0.05, 4, 0.01);
      add(limb(x, up, f, -0.02, 0.26, -0.02, 0.12, 0.62, 0.0, 0.08, 0.015), 0);
    }
  } else if (key < 0.06) swell(0.05 * noise(x * 8, y * 8, z * 8, 9) - 0.03);
  // Clear resin shows only along the right edge and the back.
  if (material() !== 2 && ((x > 0 && w - x < 0.09 && z > 0.12 + 0.3 * noise(y * 4, z * 4, 1, 6) && (z > 0.98 || y < 0.18 - w)) || (z > 1.05 && y < 0 && hole > 0))) paint(-1, 3);
  return dist();
}, { step: 0.55 });

// --- Glyco Caps: Drip v2 ------------------------------------------------------------------------------
// The second pour: a thin coat along the back edge and four clean runs, short ones at the sides, the longest right of the middle.

const DRIPTWO_RUNS = [[-0.57, 0.22, 0.095], [-0.24, -0.12, 0.115], [0.15, -0.42, 0.155], [0.55, 0.26, 0.095]];

// `glass` is the see-through cast: the hollow under the shell shows as a dark core inside pale edges.
const b5Drip = (glass) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.03, 1.05), 0);
  if (glass && dist() < 0.05) {
    const w = 0.96 - 0.28 * z;
    if (z < 0.95) paint(max(min(abs(x), abs(y - 0.03)) - w + 0.2, abs(z - 0.5) - 0.34), 3);
  }
  if (z > 0.8 && dist() < 0.3) {
    paint(max(rect(x, y - 0.04, 0.655, 0.655, 0.1), 0.98 - z), 2);
    if (glass) paint(max(disc(x - 0.02, y + 0.16, 0.46, 0.34) + 0.08 * sin(x * 9) * cos(y * 8), 0.98 - z), 4);
    let run = rect(x, y - 0.68, 0.68, 0.17, 0.05);
    for (const [cx, end, r] of DRIPTWO_RUNS) run = smin(run, smin(line(x, y, cx, 0.6, cx, end + 0.1, r * 0.86), disc(x - cx, y - end - 0.1, r * 1.05, r * 1.25), 0.05), 0.09);
    // A groove around the runs keeps them apart at this size.
    if (y < 0.5) sink(run - 0.05, 0.022, 2, 0.04);
    melt(smax(run, abs(z - 1.0) - 0.13, 0.15), 0.01, 1);
  }
  return dist();
};

model('e9d3c886', 'Glyco Caps', 'Drip v2', 'body trim top core glow', { trim: 'body', top: 'body', core: 'body', glow: 'top' }, b5Drip(), { step: 0.65, shapes: {
  glass: { map: b5Drip(true), of: (name, at) => at === 4 || at === 10 },
} });

// --- Hot Keys Project: Overlord -----------------------------------------------------------------------
// Half man, half machine, lying on a low square block of folded cloth: a slanted eye, a round faceted lens in a plate that covers
// the brow, bared teeth, a plate at the corner of the mouth, one ear and a tuft of hair.

const OVER_C = cos(0.6), OVER_S = sin(0.6);
const OVER_FACE = [0, -0.84, 0.26, -0.82, 0.52, -0.6, 0.68, -0.18, 0.72, 0.3, 0.64, 0.68, 0.42, 0.92, 0, 1.0, -0.42, 0.92, -0.64, 0.68, -0.72, 0.3, -0.68, -0.18, -0.52, -0.6, -0.26, -0.82];
const OVER_PLATE = [-0.44, 1.1, -0.5, 0.74, -0.3, 0.52, -0.02, 0.5, 0.04, 0.12, 0.2, -0.1, 0.4, -0.1, 0.44, -0.18, 0.5, -0.08, 0.6, -0.02, 0.64, -0.16, 0.9, -0.1, 0.9, 1.1];
const OVER_EYE = [-0.62, 0.32, -0.36, 0.25, -0.12, 0.13, -0.18, 0.06, -0.34, 0.03, -0.52, 0.13];
const OVER_TEETH = [0.0, -0.4, 0.06, -0.2, 0.24, -0.21, 0.4, -0.1, 0.58, -0.08, 0.53, -0.3, 0.44, -0.42, 0.26, -0.44, 0.08, -0.52];
const OVER_JAW = [-0.54, -0.34, -0.34, -0.37, -0.28, -0.45, -0.13, -0.43, -0.13, -0.5, -0.26, -0.52, -0.27, -0.64, -0.44, -0.62];
const OVER_HAIR = [[-0.6, 1.0, -1.0, 0.86, 0.13], [-0.68, 0.84, -1.02, 0.62, 0.13], [-0.7, 0.68, -0.96, 0.4, 0.12], [-0.72, 0.56, -0.84, 0.22, 0.1]];

model('7215e562b', 'Hot Keys Project', 'Overlord', 'body face plate lens eye teeth hair', { eye: 'lens' }, (x, y, z) => {
  const Z = z - 0.68, v = y * OVER_C + Z * OVER_S, n = Z * OVER_C - y * OVER_S;
  begin();
  add(slab(rect(x, y, 0.98, 0.98, 0.07), z, 0, 0.5, 0.07), 0);
  if (dist() > 1.4) return dist() - 0.95;
  // Pleats down the front and right side, nicks in the left, and the rolled collar the head rests in.
  if (dist() < 0.1) {
    if (y < -0.85) sink(abs(every(x - 0.3, 6, 0.2)) - 0.016, 0.05, 0);
    else if (x > 0.85) sink(abs(every(y, 5, 0.32)) - 0.016, 0.05, 0);
    else if (x < -0.85) sink(max(abs(abs(y - 0.1) - 0.36) - 0.016, 0.3 - z), 0.05, 0);
  }
  if (z > 0.3) {
    const c = rect(x, y - 0.02, 0.84, 0.86, 0.42);
    melt(slab(c, z, 0.3, 0.6 + 0.05 * y, 0.1), 0.04, 0);
    if (dist() < 0.1) sink(abs(c + 0.14) - 0.02, 0.05, 0, 0.05);
    melt(tube(x, y, z, [-0.78, -0.4, 0.6, 0.09, -0.34, -0.86, 0.54, 0.08, 0.4, -0.86, 0.54, 0.08, 0.84, -0.3, 0.62, 0.09]), 0.05, 0);
  }
  if (n > -0.5) {
    const f = poly(x, v, OVER_FACE), dome = n - 0.52 + 0.34 * x * x + 0.2 * (v - 0.1) * (v - 0.1);
    add(smax(smax(f, dome, 0.26), -n - 0.35, 0.1), 1);
    if (material() === 1 && f > -0.2 && n < 0.4) paint(poly(x, v, OVER_PLATE), 2);
    // Ear, and hair swept back over it.
    melt(slab(poly(x, v, [-0.62, 0.3, -0.86, 0.26, -0.84, 0.06, -0.66, -0.18, -0.58, -0.06]) - 0.02, n, -0.05, 0.2, 0.06), 0.04, 1);
    if (n > 0) sink(line(x, v, -0.76, 0.18, -0.68, -0.02, 0.03), 0.06, 1);
    if (x < -0.3 && v > 0) for (const [ax0, v0, ax1, v1, r] of OVER_HAIR) add(limb(x, v, n, ax0, v0, 0.18, ax1, v1, 0.06, r, 0.03), 6);
    // Something green sits behind the plate.
    add(ball(x - 0.34, v - 0.98, n - 0.0, 0.17), 3);
    if (n > 0) {
      // Brow over the eye, cheekbone, nose.
      carve(egg(x + 0.36, v - 0.1, n - 0.6, 0.32, 0.15, 0.13), 0.08, 1);
      melt(limb(x, v, n, -0.64, 0.4, 0.34, -0.08, 0.2, 0.52, 0.08, 0.07), 0.06, 1);
      melt(limb(x, v, n, -0.6, -0.06, 0.32, -0.26, -0.22, 0.46, 0.08, 0.06), 0.1, 1);
      raise(poly(x, v, OVER_EYE) - 0.01, 0.03, 4);
      const pl = poly(x, v, OVER_PLATE);
      raise(max(pl, f - 0.02), 0.03, 2);
      if (material() === 2) sink(min(line(x, v, -0.2, 0.98, -0.12, 0.7, 0.012), line(x, v, -0.46, 0.72, -0.12, 0.7, 0.012), line(x, v, -0.12, 0.7, 0.12, 0.56, 0.012), line(x, v, 0.3, 0.96, 0.32, 0.6, 0.012)), 0.03, 2, 0.01);
      const L = hypot(x - 0.36, v - 0.28);
      add(egg(x - 0.36, v - 0.28, n - 0.46, 0.27, 0.27, 0.22), 3);
      if (material() === 3 && n > 0.3) {
        const a = atan2(v - 0.28, x - 0.36) / (2 * PI) * 6, h = abs(a - floor(a) - 0.5);
        sink(min(abs(L - 0.13) - 0.012, max(h * L * 1.05 - 0.012, 0.13 - L)), 0.02, 3, 0.01);
      }
      melt(limb(x, v, n, 0.0, 0.16, 0.56, 0.04, -0.1, 0.68, 0.06, 0.1), 0.07, 1);
      melt(ball(x + 0.06, v + 0.1, n - 0.58, 0.07), 0.05, 1);
      // Lips pulled off the teeth.
      const t = poly(x, v, OVER_TEETH), j = poly(x, v, OVER_JAW);
      raise(t - 0.05, 0.03, 1, 0.05);
      raise(t, 0.045, 5, 0.02);
      if (material() === 5) sink(max(abs(every(x - 0.29 - 0.15 * v, 4, 0.115)) - 0.008, 0), 0.012, 5, 0.01);
      raise(j - 0.01, 0.03, 2);
      if (material() === 2 && v < 0) sink(abs(every(x + 0.3, 2, 0.1)) - 0.012, 0.02, 2, 0.01);
      sink(line(x, v, -0.04, -0.66, 0.24, -0.62, 0.02), 0.03, 1, 0.05);
    }
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- TinyMakesThings: Collabs -------------------------------------------------------------------------
// Four caps made with other people: a dark key with a heart on it, a shy little blob with a bow tie, a peach, and a pig with
// one mechanical eye.

const TINY_HEART = [-0.3, 0.2, 0, 0.2, 0.1, 0.34, 0.26, 0.4, 0.42, 0.34, 0.5, 0.2, 0.47, 0.02, 0.32, -0.2, 0, -0.5, -0.3, -0.3];
const tinyHeart = (x, w) => poly(abs(x), w, TINY_HEART) - 0.02;

const tinyHeartKey = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.06, 0.02, 1.2), 0);
  if (z > 1.0) add(smax(tinyHeart(x, y - 0.02), abs(z - 1.18) - 0.13, 0.1), 1);
  return dist();
};

const tinyBlob = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(wedge(x, y, z, 0.8, 0.3, 1.36, 0.46, 0.4), hypot(x * 0.82, (y - 0.02) * 0.82, max(0, z - 0.3) * 0.86) - 0.9, 0.2), -z, 0.04), 0);
  if (n > 0) {
    carve(ball(ax - 0.32, v - 0.3, n - 0.47, 0.11), 0.03, 2);
    if (dist() < 0.1) sink(max(abs(hypot(x - 0.02, v - 0.22) - 0.115) - 0.03, v - 0.19), 0.06, 2, 0.02);
    melt(egg(ax - 0.79, v - 0.1, n - 0.3, 0.15, 0.12, 0.14), 0.03, 0);
    raise(bowTie(x - 0.07, v + 0.1, 0.19) - 0.02, 0.1, 3, 0.05);
  }
  return dist();
};

const tinyPeach = (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.8, 0.46, 0, 1.06), hypot(x * 0.74, y * 0.74, z * 0.62) - 0.98, 0.2), 0);
  // Two halves, the left one higher; a bent crease between them that runs out at the front.
  const c = 0.1 - 0.16 * y * y - 0.06 * y;
  melt(egg(x + 0.34, y - 0.16, z - 0.74, 0.52, 0.66, 0.54), 0.18, 0);
  melt(egg(x - 0.42, y - 0.08, z - 0.66, 0.44, 0.7, 0.48), 0.14, 0);
  if (dist() < 0.3) carve(tube(x, y, z, [0.02, 0.72, 1.12, 0.05, 0.1, 0.4, 1.28, 0.05, 0.1, 0.0, 1.26, 0.045, 0.0, -0.44, 1.14, 0.045, -0.12, -0.78, 0.98, 0.03]), 0.12, 2);
  if (dist() < 0.04 && z > 0.8) { const q = abs(x - c) - 0.045 * smooth(-0.95, -0.2, y); if (material() === 0 && q < 0) paint(-1, 2); }
  if (y > 0) {
    add(tube(x, y, z, [0.06, 0.74, 1.08, 0.08, 0.08, 0.76, 1.22, 0.085]), 4);
    // The leaf hangs over the back edge to the right.
    const p = (x - 0.5) * 0.98 + (y - 0.72) * -0.18, q = (y - 0.72) * 0.98 + (x - 0.5) * 0.18, u = abs(q) - 0.17 * sqrt(max(0, 1 - (p / 0.42) ** 2));
    add(smax(u * 0.7, abs(z - 1.08 + 0.3 * p * p + 0.3 * abs(q)) - 0.07, 0.05), 5);
    if (material() === 5) sink(min(abs(q), abs(every(p + abs(q) * 0.7, 6, 0.13))) - 0.01, 0.03, 5, 0.01);
  }
  return dist();
};

const tinyPig = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(egg(x, y, z - 0.62, 1.02, 0.96, 0.94), 0);
  melt(egg(x, y, z - 0.22, 0.96, 0.92, 0.42), 0.2, 0);
  if (n > 0) {
    // Snout with two upright slots.
    melt(egg(x, v + 0.12, n - 0.86, 0.42, 0.32, 0.25), 0.03, 6);
    if (material() === 6) carve(egg(ax - 0.15, v + 0.12, n - 1.13, 0.065, 0.15, 0.13), 0.03, 2);
    // Left eye a closed dimple, right eye a machine.
    carve(egg(x + 0.52, v - 0.26, n - 0.86, 0.09, 0.1, 0.1), 0.05, 2);
    const e = hypot(x - 0.52, v - 0.22);
    raise(e - 0.235, 0.04, 7, 0.03);
    if (e < 0.2) { sink(e - 0.115, 0.05, 7, 0.02); raise(e - 0.075, 0.045, 8, 0.03); }
  }
  // A ribbon tied on top, its two loops standing up like ears.
  melt(limb(x, y, z, -0.12, 0.12, 1.56, -0.26, 0.28, 1.8, 0.15, 0.21), 0.03, 3);
  melt(limb(x, y, z, 0.14, 0.1, 1.56, 0.36, 0.2, 1.69, 0.15, 0.22), 0.03, 3);
  melt(egg(x, y, z - 1.58, 0.14, 0.14, 0.13), 0.02, 3);
  if (material() === 3) sink(min(line(x, z, -0.16, 1.68, -0.24, 1.86, 0.025), line(x, z, 0.18, 1.62, 0.34, 1.7, 0.025)), 0.05, 3, 0.05);
  return max(dist(), -z);
};

model('ce432368', 'TinyMakesThings', 'Collabs', 'body heart dent bow stem leaf snout lens iris', { heart: 'body', dent: 'body', bow: 'body', leaf: 'stem', stem: 'body', snout: 'bow', lens: 'dent', iris: 'lens' }, tinyHeartKey, { step: 0.6, shapes: {
  blob: { map: tinyBlob, of: (name) => name === 'Unnamed 2' },
  peach: { map: tinyPeach, of: (name) => name === 'Unnamed 3' },
  pig: { map: tinyPig, of: (name) => name === 'Unnamed 4' },
} });

// --- Zorbcaps: Misc. ----------------------------------------------------------------------------------
// The King: a face pressed onto the top of a plain tall key, with bead eyes, a curled moustache, a thin smile, big flat ears on
// both sides and a crown leaning back over it, the last piece of which wraps round to the right.

const ZORB_TACHE = [-0.64, -0.02, 1.17, 0.05, -0.68, -0.2, 1.17, 0.055, -0.58, -0.32, 1.17, 0.06, -0.43, -0.16, 1.19, 0.06, -0.27, -0.05, 1.19, 0.065, -0.11, -0.14, 1.19, 0.05, 0.07, -0.02, 1.19, 0.065, 0.28, -0.1, 1.19, 0.065, 0.44, -0.32, 1.17, 0.06, 0.62, -0.22, 1.17, 0.055, 0.64, 0.01, 1.17, 0.055, 0.46, 0.05, 1.17, 0.05, 0.46, -0.08, 1.17, 0.04];
const ZORB_CROWN = [-0.74, -0.04, -0.76, 0.5, -0.57, 0.62, -0.42, 0.24, -0.21, 0.66, 0.07, 0.3, 0.4, 0.78, 0.6, 0.46, 0.62, -0.04];
const ZORB_SIDE = [0.12, 0.8, 0.1, 1.2, 0.36, 1.56, 0.5, 1.28, 0.68, 1.3, 0.72, 0.8];

// A bald head modelled in clay, lying back on a low key: heavy lids, a broad nose, full lips drawn to one side.
const b7Head = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.05, 0, 0.72), 0);
  if (dist() > 1.2) return dist() - 0.9;
  // The face looks up and to the front: b runs up it, m out of it.
  const Y = y + 0.02, W = z - 0.98, b = Y * 0.86 + W * 0.51, m = W * 0.86 - Y * 0.51, a = x, aa = abs(a);
  add(smin(egg(a, b - 0.2, m - 0.02, 0.8, 0.72, 0.68), egg(a, b + 0.28, m - 0.12, 0.62, 0.58, 0.52), 0.24), 6);
  if (m > 0.1) {
    melt(limb(aa, b, m, 0.1, 0.24, 0.66, 0.5, 0.24, 0.5, 0.08, 0.08), 0.12, 6);
    carve(egg(aa - 0.3, b - 0.07, m - 0.74, 0.19, 0.11, 0.12), 0.1, 6);
    add(egg(aa - 0.3, b - 0.055, m - 0.55, 0.15, 0.07, 0.1), 7);
    if (material() === 7) paint(hypot(aa - 0.3 + 0.03 * sign(a), b - 0.06) - 0.062, 2);
    melt(tube(aa, b, m, [0.16, 0.08, 0.6, 0.03, 0.3, 0.135, 0.62, 0.035, 0.46, 0.06, 0.52, 0.03]), 0.03, 3);
    melt(egg(aa - 0.32, b + 0.06, m - 0.54, 0.17, 0.055, 0.08), 0.05, 6);
    // Nose, cheeks, chin.
    melt(tube(a, b, m, [0, 0.16, 0.66, 0.05, 0, -0.04, 0.74, 0.075, 0, -0.12, 0.8, 0.095]), 0.08, 6);
    melt(ball(aa - 0.12, b + 0.14, m - 0.72, 0.075), 0.04, 6);
    carve(ball(aa - 0.07, b + 0.21, m - 0.8, 0.035), 0.02, 3);
    melt(egg(aa - 0.42, b + 0.2, m - 0.46, 0.2, 0.18, 0.16), 0.12, 6);
    melt(egg(a, b + 0.62, m - 0.44, 0.24, 0.14, 0.16), 0.12, 6);
    // Lips.
    const c = b + 0.39 - 0.12 * a;
    melt(egg(a + 0.02, c - 0.045, m - 0.62, 0.27, 0.05, 0.1), 0.03, 5);
    melt(egg(a + 0.02, c + 0.055, m - 0.6, 0.23, 0.06, 0.11), 0.03, 5);
    carve(max(abs(c) - 0.016, abs(a + 0.02) - 0.27, 0.5 - m), 0.02, 3);
  }
  return max(dist(), -z);
};

model('541bf7b1', 'Zorbcaps', 'Misc.', 'body crown eye tache ear mouth skin white', { crown: 'body', eye: 'crown', tache: 'crown', ear: 'body', mouth: 'body', skin: 'ear', white: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.02, 1.15), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Flat ears with a crease, and a lock hanging down behind the right front edge.
  if (ax > 0.6) {
    melt(egg(ax - 0.99, y + 0.1, z - 0.8, 0.16, 0.36, 0.36), 0.03, 4);
    if (material() === 4) sink(line(y, z, -0.26, 0.62, 0.0, 1.02, 0.026), 0.06, 4);
    if (x > 0) {
      melt(tube(x, y, z, [0.94, -0.4, 0.62, 0.09, 0.96, -0.62, 0.42, 0.09, 0.86, -0.78, 0.3, 0.07]), 0.03, 0);
      add(slab(poly(y, z, ZORB_SIDE) - 0.02, x - 0.84 - 0.32 * (z - 1), -0.13, 0.12, 0.08), 1);
    }
  }
  if (z > 0.95) {
    const s = ((y - 0.38) * 0.6 + (z - 1.12) * 0.8) * 1.12, m = (z - 1.12) * 0.6 - (y - 0.38) * 0.8;
    add(slab(poly(x, s, ZORB_CROWN) - 0.02, m, -0.14, 0.09, 0.07), 1);
    if (material() === 1 && m > 0) sink(min(line(x, s, -0.6, 0.3, -0.58, 0.5, 0.014), line(x, s, -0.2, 0.3, -0.2, 0.5, 0.014), line(x, s, 0.34, 0.24, 0.4, 0.6, 0.014)), 0.03, 1);
    add(ball(x + 0.29, y - 0.12, z - 1.19, 0.115), 2);
    add(ball(x - 0.14, y - 0.13, z - 1.19, 0.115), 2);
    add(tube(x, y, z, ZORB_TACHE), 3);
    // The smile: a slit between two pressed lips.
    const c = y + 0.46 - 0.35 * x * x, l = max(abs(c) - 0.085, abs(x) - 0.34);
    raise(l, 0.02, 0, 0.05);
    carve(max(abs(c) - 0.03, abs(x) - 0.27, 1.05 - z), 0.02, 5);
  }
  return dist();
}, { step: 0.6, shapes: {
  head: { map: b7Head, of: (name, at) => at === 0 },
} });

// --- Hot Keys Project: Overlord (the robot) -----------------------------------------------------------
// The head of a war machine filling a square key: a broad helmet with a window and two lamps, a V of heavy brows over
// angular eyes, a wedge of a nose, a bitter mouth, a guard under the chin and a block with two lights beside each cheek.

const ROBO_HELM = [-0.2, 0.17, 0, 0.17, 0.5, 0.25, 0.8, 0.29, 0.8, 1.4, -0.2, 1.4];
const ROBO_OPEN = [-0.2, 0.34, 0.8, 0.34, 0.76, 0, 0.66, -0.26, 0.5, -0.42, 0.5, -0.64, 0.42, -0.8, 0.48, -1.12, -0.2, -1.12];
const ROBO_FACE = [-0.2, 0.28, 0.66, 0.28, 0.67, 0.04, 0.55, -0.23, 0.43, -0.4, 0.42, -0.6, 0.27, -0.78, 0.12, -0.84, -0.2, -0.84];
const ROBO_BROW = [-0.2, 0.17, 0, 0.17, 0.62, 0.32, 0.72, 0.2, 0.16, 0, 0.07, -0.1, -0.2, -0.1];
const ROBO_EYE = [0.13, -0.05, 0.53, 0.1, 0.59, -0.06, 0.43, -0.21, 0.16, -0.18];
const ROBO_NOSE = [-0.2, 0, 0.08, 0, 0.085, -0.26, 0.14, -0.33, 0.07, -0.41, -0.2, -0.41];
const ROBO_CHIN = [-0.2, -0.8, 0.13, -0.8, 0.29, -0.95, 0.29, -1.02, -0.2, -1.02];
const ROBO_WING = [0.16, -0.85, 0.4, -0.76, 0.48, -0.88, 0.46, -1.0, 0.24, -1.0];
const ROBO_BLOCK = [0.52, -0.5, 0.58, -0.4, 0.76, -0.4, 0.84, -0.52, 0.84, -1.2, 0.52, -1.2];
const ROBO_LAMP = [0.44, 0.43, 0.66, 0.45, 0.73, 0.57, 0.46, 0.55];
const ROBO_WINDOW = [-0.2, 1.3, 0.29, 1.3, 0.29, 0.8, 0.02, 0.64, -0.2, 0.64];

model('7215e562', 'Hot Keys Project', 'Overlord', 'body face eye lamp window slot chin rim', { face: 'body', lamp: 'body', window: 'eye', slot: 'rim', chin: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const key = wedge(x, y, z, 0.93, 0.04, 1.2, 0.26, 0.05);
  if (key > 0.6) return key - 0.34;
  add(key, 0);
  // Ribs down the back half of each side, a channel in front of them.
  if (ax > 0.86 && dist() < 0.1) sink(y > 0.25 ? max(abs(every(z - 0.62, 6, 0.15)) - 0.022, 0.42 - y) : line(y, z, -0.62, 0.2, -0.3, 0.62, 0.024), 0.05, 0);
  if (n > -0.25) {
    // The opening, with the face standing in it and a rim around that.
    carve(max(poly(ax, v, ROBO_OPEN), 0.04 - n, 0.13 - z), 0.02, 7);
    const f = poly(ax, v, ROBO_FACE);
    if (f < 0.4) {
      add(slab(f - 0.065, n, -0.1, 0.16, 0.02), 7);
      add(slab(f, n, -0.1, 0.27 - 0.22 * ax * ax, 0.05), 1);
    }
    if (n > 0) {
      const e = poly(ax, v, ROBO_EYE);
      melt(limb(ax, v, n, 0.52, -0.24, 0.17, 0.24, -0.5, 0.25, 0.05, 0.05), 0.08, 1);
      melt(egg(x, v + 0.65, n - 0.24, 0.27, 0.2, 0.11), 0.08, 1);
      sink(max(abs(hypot(x, v + 0.8) - 0.22) - 0.024, -0.72 - v), 0.05, 7, 0.02);
      sink(e - 0.035, 0.05, 7, 0.02);
      raise(e, 0.035, 2, 0.02);
      add(slab(poly(ax, v, ROBO_BROW), n, 0, 0.5 - 0.22 * ax, 0.04), 1);
      if (material() === 1 && v > -0.02) sink(line(ax, v, 0.12, 0.09, 0.62, 0.25, 0.014), 0.03, 1, 0.03);
      add(slab(poly(ax, v, ROBO_NOSE), n, 0, 0.4 - 0.22 * (v + 0.34) - 0.3 * ax, 0.03), 1);
      add(slab(poly(ax, v, ROBO_WING), n, 0, 0.24, 0.03), 7);
      add(slab(poly(ax, v, ROBO_CHIN), n, 0, 0.38 - 0.12 * ax, 0.02), 6);
      // Blocks beside the cheeks, a long light and a short one in each.
      if (ax > 0.4 && v < 0) {
        add(max(slab(poly(ax, v, ROBO_BLOCK), n, 0, 0.36, 0.04), -z), 0);
        const l = min(rect(ax - 0.68, v + 0.65, 0.085, 0.19, 0.05), rect(ax - 0.68, v + 0.96, 0.08, 0.05, 0.02));
        sink(l - 0.028, 0.035, 0, 0.015);
        raise(l, 0.06, 5, 0.03);
      }
      add(slab(rect(ax - 0.8, v - 0.16, 0.09, 0.17, 0.02), n, 0, 0.34, 0.03), 0);
    }
    // The helmet, folded along its middle, with a stepped brim.
    if (v > 0) {
      add(smax(max(slab(poly(ax, v, ROBO_HELM), n, -0.2, 0.47 - 0.13 * ax, 0.03), y - 0.8), z - 1.28 + 0.06 * ax, 0.05), 0);
      if (n > 0 && material() === 0) {
        sink(min(line(ax, v, -0.1, 0.29, 0.42, 0.35, 0.013), line(ax, v, 0.42, 0.35, 0.47, 0.4, 0.013), line(ax, v, 0.47, 0.4, 0.82, 0.41, 0.013), line(ax, v, 0.6, 0.6, 0.6, 1.0, 0.013)), 0.035, 0, 0.03);
        raise(poly(ax, v, ROBO_LAMP) - 0.01, 0.035, 3);
      }
      if (z > 1.05) raise(poly(ax, v, ROBO_WINDOW), 0.02, 4, 0.02);
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Bad and Booj Keys: Daffy v1 -----------------------------------------------------------------
// The first angry duck: eyes rolled into spirals under two brows that dive to the middle, and a bill
// that arches up between them and hangs down to the corners. A stub of feathers sits on the crown.

const daffyoneTop = (a) => -0.13 - 0.12 * smooth(0, 0.4, a) - 0.56 * smooth(0.25, 1.1, a);
const daffyoneLow = (a) => -0.7 - 0.34 * smooth(0.1, 0.85, a) + 0.04 * smooth(0.9, 1.15, a);
const daffyoneBrow = [0.04, 0.2, 0.36, 0.07, 0.26, 0.4, 0.4, 0.1, 0.52, 0.62, 0.34, 0.08];

// `kind` 1: hearts lie in the eye sockets instead of the spirals; 2: thin swirls run over the head.
const b3Heart = (p, q) => min(hypot(abs(p) - 0.1, q - 0.07) - 0.13, max(abs(p) * 0.74 - (q + 0.22) * 0.67, q - 0.08));
const b3DaffySwirl = (x, v) => min(line(x, v, -0.16, 0.8, 0.28, 0.72, 0.042), line(x, v, 0.28, 0.72, 0.52, 0.56, 0.042), line(x, v, 0.4, 0.95, 0.76, 0.74, 0.042), line(x, v, 0.76, 0.74, 0.8, 0.3, 0.045), line(x, v, -0.72, 0.62, -0.5, 0.74, 0.042));
const b3Daffy = (kind) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.22, 1.12, 0.34, 0.18), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (z > 0.9) melt(min(egg(x + 0.15, y - 0.56, z - 1.12, 0.13, 0.08, 0.08), egg(x - 0.02, y - 0.5, z - 1.13, 0.09, 0.1, 0.09)), 0.04, 5);
  if (n > -0.3) {
    const p = x - 0.385 * sign(x), q = v - 0.01, r = hypot(p, q);
    if (n > 0) {
      melt(tube(ax, v, n, daffyoneBrow), 0.08, 0);
      melt(limb(ax, v, n, 0.52, 0.62, 0.34, 0.72, 0.3, 0.28, 0.055, 0.03), 0.08, 0);
      melt(hypot(r - 0.35, n - 0.34) - 0.05, 0.05, 0);
      carve(max(r - 0.305, 0.3 - n), 0.03, 0);
      add(max(r - 0.29, n - 0.34), kind === 1 ? 0 : 3);
      if (kind === 1) add(max(b3Heart(p, q - 0.06), abs(n - 0.34) - 0.07), q > 0.1 && b3Heart(p, q + 0.01) > 0 ? 3 : 2);
      else add(max(coil(p, q, n - 0.35, 0.275, 2.3, 0.052, 0.1), r - 0.305), 2);
      // Some have the brows and the sockets in their own color, or a dot between the brows.
      if (material() === 0) { paint(min(r - 0.45, tube(ax, v, n, daffyoneBrow) - 0.03), 6); paint(kind === 2 ? b3DaffySwirl(x, v) : hypot(x, v - 0.42) - 0.08, 8); }
    }
    // The cheeks take the color of the bill out at the edges.
    melt(egg(ax - 0.95, v + 0.3, n + 0.04, 0.09, 0.36, 0.26), 0.08, 0);
    paint(v + 0.6, 1);
    paint(max(0.84 - ax + 0.35 * min(v, 0), v - 0.24), v > -0.36 ? 7 : 1);
    const T = daffyoneTop(ax), U = daffyoneLow(ax);
    add(smax(egg(x, v + 0.66, n - 0.08, 1.04, 0.6, 0.5), max(v + 0.5, -v - 1.12) * 0.75, 0.08), 4);
    add(smax(egg(x, v + 0.5, n - 0.06, 1.17, 0.76, 0.6), max(v - T, U - v) * 0.66, 0.14) - 0.02, 1);
  }
  return dist();
};
model('dbbdd8a1', 'Bad and Booj Keys', 'Daffy v1', 'body bill eye groove lip tuft mask cheek spot', { groove: 'eye', lip: 'bill', tuft: 'body', mask: 'body', cheek: 'bill', spot: 'body' }, b3Daffy(), { step: 0.6, shapes: {
  heart: { map: b3Daffy(1), of: (name, at) => at === 11 },
  swirl: { map: b3Daffy(2), of: (name, at) => at === 25 },
} });

// --- BKM Caps: Misc Sculpts ----------------------------------------------------------------------
// Three one-off sculpts. A fat bee climbing over a block of honeycomb, a fish breaking out of the mud
// with its lips pursed, and a thick closed book.

const miscbeeCell = (u, w) => {
  const a = 0.58, b = 0.502;
  const i = round(w / b), j = u / a - (i & 1) * 0.5, p = abs((j - round(j)) * a), q = abs(w - i * b);
  return max(p, p * 0.5 + q * 0.866) - 0.215;
};
const miscbeeLeg = [0.62, 0.32, 0.6, 0.1, 0.62, 0.2, 0.84, 0.12, 0.4, 0.16, 1.0, 0.14], miscbeeBand = [0.52, 0.12, 1.44, 0.05, 0.7, -0.2, 1.26, 0.075, 0.68, -0.6, 1.12, 0.075, 0.46, -0.94, 1.04, 0.05];
const miscbee = (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  const block = cap(x, y, z, 0.86, 0.04, 0, 0.66);
  add(block, 0);
  if (block < 0.2 && z < 0.7) {
    // Open cells in the walls, with honey running down over them.
    const u = ax > ay ? y : x;
    carve(max(miscbeeCell(u, z - 0.27), -block - 0.16), 0.02, 2);
    const run = 0.57 - 0.36 * abs(sin(u * 2.6 + (ax > ay ? 0.9 : 0.5))) ** 7;
    melt(smax(block - 0.06, (run - z) * 0.7, 0.09), 0.05, 0);
  }
  melt(egg(x, y - 0.24, z - 0.6, 0.66, 0.6, 0.24), 0.1, 0);
  // Belly to the front, held up by stubby legs; the head is turned away.
  const h = z + 0.08;
  add(egg(x, y + 0.3, h - 1.1, 0.7, 0.82, 0.54), 0);
  if (h > 0.5) {
    melt(tube(ax, y, h, miscbeeLeg), 0.06, 0);
    // A raised band along each flank.
    melt(tube(ax, y, h, miscbeeBand), 0.01, 0);
    melt(limb(ax, y, h, 0.26, -0.9, 1.24, 0.35, -1.04, 1.28, 0.09, 0.135), 0.03, 0);
    const p = (ax - 0.38) * 0.94 + (y - 0.1) * 0.34, q = (y - 0.1) * 0.94 - (ax - 0.38) * 0.34;
    add(egg(p, q, h - 1.57 - 0.2 * q + 0.3 * p, 0.15, 0.27, 0.08), 0);
  }
  if (h > 0.8) {
    melt(egg(x, y - 0.62, h - 1.44, 0.54, 0.44, 0.42), 0.05, 0);
    melt(egg(ax - 0.36, y - 0.64, h - 1.52, 0.2, 0.22, 0.2), 0.08, 0);
    add(ball(ax - 0.5, y - 0.5, h - 1.6, 0.17), 1);
    add(limb(ax, y, h, 0.15, 0.78, 1.76, 0.22, 0.84, 2.04, 0.05, 0.045), 0);
  }
  return dist();
};

const miscfish = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.76, 0.2, 1.12, 0.42, 0.24), 0);
  if (dist() > 0.7) return dist() - 0.4;
  if (dist() < 0.14) {
    // Torn, overlapping mud, calmer up around the face.
    const top = n > 0.2 && abs(y) > ax * 0.8, a = top || abs(y) > ax ? x : y, w = top ? v : z;
    const s = scales(a + 0.16 * noise(a * 5, w * 5, 1, 7), w + 0.2 * noise(a * 4, w * 4, 2, 9), 0.36, 0.23);
    swell((0.15 * s - 0.07) * (0.25 + 0.75 * smooth(0.3, -0.2, v)));
  }
  // Gill covers, smooth discs low on both sides.
  add(egg(ax - 0.9, y + 0.3, z - 0.56, 0.18, 0.36, 0.36), 0);
  if (z > 0.5) {
    // Pursed lips with ribs inside.
    const m = disc(x, v + 0.0, 0.33, 0.12);
    melt(hypot(max(m, -0.06), n - 0.46) - 0.075, 0.05, 0);
    carve(max(m + 0.01, 0.42 - n), 0.03, 2);
    if (material() === 2) swell(0.02 * cos(x * 42));
    melt(ball(ax - 0.48, y - 0.08, z - 1.02, 0.19), 0.08, 0);
    add(ball(ax - 0.5, y - 0.03, z - 1.12, 0.135), 1);
    // The fin on its back, ribbed like a fan.
    const f = y - 0.42, h = z - 1.0, a = atan2(h, f);
    add(smax(hypot(f, h * 0.9) - 0.54, ax - 0.075 - 0.028 * cos(a * 17), 0.05), 0);
  }
  return dist();
};

const miscbook = (x, y, z) => {
  const k = 1 - 0.06 * z, ax = abs(y) / k, w = x / k;
  begin();
  // Pages, set back between two boards; the spine, on the left, is a round back with raised bands.
  add(box(ax, w - 0.02, z - 0.56, 0.76, 0.84, 0.44), 3);
  if (dist() < 0.04) swell(0.022 * cos(z * 48));
  add(box(ax, w, z - 0.1, 0.99, 0.99, 0.1, 0.03), 0);
  add(box(ax, w, z - 1.06, 0.99, 0.99, 0.1, 0.05), 0);
  add(box(ax, w + 0.84, z - 0.58, 0.985, 0.15, 0.56, 0.05), 0);
  const e = hypot((w + 0.72) / 0.36, (z - 0.58) / 0.76) - 1, b = abs(abs(ax - 0.42) - 0.24);
  add(smax(smax(e * 0.34 + 0.05 * smooth(0.06, 0.12, b), ax - 0.98, 0.04), abs(z - 0.58) - 0.57, 0.05), 0);
  if (z > 1) carve(hypot(w + 0.6, (z - 1.18) * 1.4) - 0.06, 0.05, 0);
  return max(dist(), -z);
};

model('82b99160', 'BKM Caps', 'Misc Sculpts', 'body eye gap page', { gap: 'body', page: 'body' }, miscbee, { step: 0.62, defaults: { eye: '#2c2c32' }, shapes: {
  mud: { map: miscfish, of: (name) => name === 'Mud Scale' },
  book: { map: miscbook, of: (name) => name === 'The Book' },
} });

// --- Bogan Caps: Collabs (Cast by Arium) ---------------------------------------------------------
// Other makers' sculpts in shared colors: the shaggy three-eyed nerd in taped glasses, the screaming
// owl, a rotting head with a scarf and its mouth wide open, a very fat face, and a key with a picture in a frame.

const arium = { brow: [0.1, 0.42, 0.52, 0.05, 0.32, 0.52, 0.5, 0.06, 0.6, 0.38, 0.36, 0.06], nose: [0, 0.3, 0.08, 0.2, 0.22, -0.12, 0.13, -0.2, 0, -0.13, -0.2, -0.1, -0.2, 0.3], roll: [0.98, -0.02, -0.1, 0.13, 0.94, -0.34, 0.1, 0.15, 0.62, -0.5, 0.3, 0.16, 0.36, -0.72, 0.3, 0.13], neck: [1.0, -0.42, -0.1, 0.12, 0.82, -0.72, 0.16, 0.16, 0.4, -0.98, 0.24, 0.16, 0, -1.04, 0.22, 0.14], fang: [[0.55, -0.86], [0.43, -1.0]],
  hood: [-0.66, 0.16, 0.24, 0.1, -0.56, 0.6, 0.26, 0.1, -0.24, 0.92, 0.32, 0.11, 0.06, 1.16, 0.38, 0.07, 0.36, 0.92, 0.32, 0.11, 0.7, 0.6, 0.26, 0.1, 0.8, 0.16, 0.24, 0.1],
  grin: [[-0.13, 0.01, 0.07], [-0.01, -0.02, 0.09], [0.12, -0.02, 0.09], [0.25, 0.01, 0.07]],
  top: [[0.11, -0.19, 0.115], [0.33, -0.2, 0.115], [0.54, -0.26, 0.105]], low: [[0.1, -0.88, 0.105], [0.31, -0.87, 0.11], [0.52, -0.83, 0.1]],
  drip: [[-0.45, 0.1, -0.06, 0.05], [-0.6, 0.12, -0.12, 0.065], [-0.76, -0.04, -0.4, 0.06], [-0.93, -0.16, -0.62, 0.065], [-0.76, -0.66, -0.94, 0.08], [-0.96, -0.86, -1.0, 0.07], [0.44, 0.04, -0.1, 0.045], [0.58, 0.14, -0.14, 0.065], [0.75, 0.02, -0.36, 0.065], [0.9, -0.2, -0.56, 0.06], [0.76, -0.62, -0.92, 0.08], [0.95, -0.8, -0.98, 0.065]] };

const ariumNerd = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, u = x - 0.07, au = abs(u);
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.3, 0.14, 0.14), 0);
  if (dist() > 0.66) return dist() - 0.55;
  // Shaggy coat, combed down.
  if (dist() < 0.1) { const a = n > 0.04 || abs(y) > ax ? x : y, w = n > 0.04 ? v : z; swell(0.085 * (scales(a + 0.1 * noise(a * 4, w * 4, 1, 3), w + 0.12 * noise(a * 5, w * 3, 2, 3), 0.2, 0.26) - 0.35)); }
  if (v > 0.3 && n < 0.24) paint(0.3 - v, 2);
  paint(max(z - 0.3, y + 0.4), 12);
  if (n > -0.1) {
    melt(egg(u, v - 0.46, n - 0.12, 0.66, 0.58, 0.3), 0.04, 1);
    melt(egg(u, v + 0.58, n - 0.06, 0.68, 0.42, 0.36), 0.04, 11);
    melt(egg(u, v - 0.02, n - 0.32, 0.44, 0.27, 0.24), 0.08, 1);
    melt(tube(x, v, n, arium.hood), 0.04, 2);
  }
  if (n > 0) {
    if (v > -0.3) {
      carve(egg(au - 0.41, v - 0.42, n - 0.6, 0.27, 0.24, 0.16), 0.06, 1);
      add(egg(au - 0.42, v - 0.42, n - 0.36, 0.27, 0.22, 0.13), 1);
      add(egg(au - 0.38, v - 0.42, n - 0.45, 0.13, 0.115, 0.08), 5);
      add(egg(u, v - 0.8, n - 0.39, 0.09, 0.09, 0.08), 6);
      // Thick square glasses, wider at the top, with arms that run back into the hair.
      const w = v - 0.44, f = rect(au - 0.43 + 0.08 * min(0, w), w, 0.345, 0.295, 0.17);
      add(smax(abs(f) - 0.07, abs(n - 0.54 + 0.12 * au) - 0.08, 0.05), 3);
      add(limb(ax, v, n, 0.88, 0.56, 0.42, 1.0, 0.5, -0.1, 0.075, 0.06), 3);
      add(box(u, v - 0.58, n - 0.55, 0.1, 0.1, 0.1, 0.04), 4);
      melt(egg(u, v - 0.29, n - 0.5, 0.13, 0.11, 0.11), 0.04, 1);
      carve(ball(au - 0.05, v - 0.27, n - 0.61, 0.03), 0.02, 10);
      const grin = v + 0.03 - 0.5 * u * u;
      carve(max(disc(u, grin, 0.32, 0.13), 0.4 - n), 0.03, 10);
      if (v < 0.16 && au < 0.5) for (const [a, b, h] of arium.grin) add(box(x - a - 0.01, v - b, n - 0.52, 0.054, h, 0.05, 0.02), 7);
      melt(tube(u, v, n, [-0.3, -0.08, 0.44, 0.03, 0, -0.18, 0.54, 0.045, 0.3, -0.08, 0.44, 0.03]), 0.04, 1);
      melt(egg(au - 0.36, v - 0.06, n - 0.38, 0.1, 0.11, 0.1), 0.06, 1);
    }
    if (v < 0.1) {
      const q = v + 0.58;
      raise(min(disc(au - 0.125, q - 0.075, 0.145), poly(au, q, [0, 0.12, 0.24, 0.0, 0, -0.26, -0.1, 0])), 0.09, 8, 0.07);
      // Palms, a thumb and three finger lines on each.
      const h = ax - 0.8;
      if (h > -0.4) {
        add(egg(h * 0.96 - (v + 0.4) * 0.2, v + 0.42, n - 0.26, 0.19, 0.29, 0.17), 9);
        if (material() === 9 && v > -0.42) swell(-0.035 * smooth(0.6, 1, cos((h + 0.02) * 46)));
        if (material() === 9) swell(-0.07 * smooth(0.13, 0, hypot(h, v + 0.46)));
        melt(limb(ax, v, n, 0.66, -0.5, 0.34, 0.62, -0.24, 0.4, 0.065, 0.045), 0.03, 9);
      }
    }
  }
  return dist();
};

const ariumOwl = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.08, 1.24, 0.3, 0.1), 0);
  if (dist() > 0.58) return dist() - 0.45;
  if (dist() < 0.1 && n < 0.24) swell(0.05 * scales(x + y, z * 1.0 + 3, 0.22, 0.17) - 0.03);
  if (n > 0) {
    if (dist() < 0.08) {
      const r = hypot(ax - 0.4, v - 0.3);
      if (v > 0.4 + 0.55 * ax) { const p = x / 0.21 - round(x / 0.21); swell(0.022 * sin((v - abs(p) * 0.2) * 34) + 0.03 * cos(p * PI * 2)); }
      else if (v > -0.15) swell(0.022 * sin(atan2(v - 0.3, ax - 0.4) * 17) + 0.1 * (r - 0.3) * smooth(0.6, 0.3, r));
    }
    // Eyes: almonds that slant down to the nose, in a white rim.
    const p = (ax - 0.4) * 0.9 + (v - 0.25) * 0.436, q = (v - 0.25) * 0.9 - (ax - 0.4) * 0.436;
    melt(tube(p, q, n, [-0.26, -0.12, 0.42, 0.06, 0.0, -0.21, 0.38, 0.09, 0.26, -0.12, 0.28, 0.08]), 0.08, 0);
    carve(egg(p, q, n - 0.52, 0.34, 0.225, 0.21), 0.04, 13);
    if (n > 0.1) paint(disc(p, q + 0.01, 0.33, 0.21), 13);
    add(egg(p, q, n - 0.36, 0.25, 0.145, 0.11), 5);
    const t = ax * 0.8 + v * 0.6;
    add(tube(ax, v, n, [0, 0.27, 0.52, 0.1, 0.16, 0.35, 0.52, 0.105, 0.44, 0.54, 0.44, 0.1, 0.7, 0.8, 0.28, 0.095]) - 0.008 * sin(t * 46), 0);
    add(tube(ax, v, n, [0.7, 0.8, 0.28, 0.1, 0.78, 0.98, 0.3, 0.09, 0.8, 1.12, 0.42, 0.045]) - 0.012 * sin(v * 46), 0);
    melt(limb(x, v, n, 0, 0.28, 0.5, 0, 0.12, 0.55, 0.09, 0.13), 0.04, 14);
    melt(egg(ax - 0.09, v - 0.07, n - 0.56, 0.1, 0.09, 0.1), 0.03, 14);
    carve(ball(ax - 0.085, v - 0.05, n - 0.67, 0.05), 0.02, 14);
    // The mouth, rimmed all round.
    const m = poly(ax, v, [-0.6, -0.05, 0, -0.05, 0.12, -0.02, 0.46, -0.06, 0.67, -0.2, 0.71, -0.6, 0.78, -2, -0.6, -2]);
    if (m < 0.3) {
      melt(max(hypot(m - 0.05, n - 0.33) - 0.105, -1.05 - y, -z), 0.03, 15);
      carve(max(m, 0.06 - n, -0.98 - v), 0.03, 10);
      if (v < -0.95) paint(m, 16);
      if (m < 0.08) {
        add(tube(ax, v, n, [0, -0.09, 0.2, 0.08, 0.5, -0.15, 0.18, 0.08]), 16);
        add(tube(ax, v, n, [0, -1.0, 0.24, 0.1, 0.62, -0.95, 0.22, 0.1]), 16);
        add(ball(x, v + 0.52, n - 0.26, 0.12), 17);
        for (const [a, b, r] of arium.top) add(limb(ax, v, n, a, b, 0.3, a * 0.97, b - 0.17, 0.33, r, r * 0.66), 7);
        for (const [a, b, r] of arium.low) add(limb(ax, v, n, a, b, 0.28, a, b + 0.15, 0.3, r, r * 0.7), 19);
      }
    }
  }
  return dist();
};

const ariumKeeper = (kind) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.3, 1.3, 0.3, 0.26), 0);
  if (dist() > 0.52) return dist() - 0.4;
  // A scarf tied over the crown.
  const edge = (kind ? 0.9 : 0.78) - 0.62 * ax * ax;
  melt(smax(dist() - 0.07, (edge - v) * 0.7, 0.06), 0.02, 2);
  if (n > -0.3) {
    melt(egg(x, v - 0.24, n - 0.1, 0.74, 0.62, 0.42), 0.12, 0);
    paint(max(edge + 0.02 - v, 0.0), 2);
    if (v > edge) paint(-1, 2);
    // A dotted scarf (6); the beach bum's brow has liver spots (16).
    if (kind && dist() < 0.06) {
      if (material() === 2 && ax > 0.24) { const q = (x + y) / 0.42, w = (n - v) / 0.42; paint(hypot(q - round(q), w - round(w)) - (kind === 2 ? 0.27 : 0.2), 6); }
      if (kind === 2 && n > 0 && material() === 0) for (const [a, b, c] of b6Spots) paint(disc(x - a, v - b, c * 1.2, c), 16);
    }
    if (n > 0) {
      if (v > 0.5) {
        add(egg(x, v - 0.86, n - 0.42, 0.1, 0.09, 0.1), 2);
        const p = (ax - 0.2) * 0.96 - (v - 0.88) * 0.28, q = (v - 0.88) * 0.96 + (ax - 0.2) * 0.28;
        add(egg(p, q, n - 0.38, 0.17, 0.075, 0.09), 2);
      }
      // One eye bulges out of its socket, the other is half shut.
      if (v > -0.35) {
        carve(egg(ax - 0.35, v - 0.32, n - 0.62, 0.24, 0.18, 0.2), 0.12, 0);
        melt(tube(ax, v, n, arium.brow), 0.09, 0);
        add(ball(x + 0.35, v - 0.31, n - 0.47, 0.17), 5);
        melt(egg(x - 0.35, v - 0.31, n - 0.4, 0.2, 0.15, 0.13), 0.04, 0);
        add(egg(x - 0.35, v - 0.31, n - 0.46, 0.14, 0.085, 0.11), 5);
        // The nose has rotted down to a pointed hole.
        const h = poly(ax, v - 0.05, arium.nose);
        melt(max(abs(h - 0.02) - 0.05, abs(n - 0.5) - 0.1), 0.08, 0);
        melt(limb(x, v, n, 0, 0.42, 0.5, 0, 0.26, 0.6, 0.07, 0.07), 0.07, 0);
        carve(max(h + 0.01, 0.38 - n), 0.04, 14);
        add(limb(x, v, n, 0, 0.28, 0.5, 0, -0.1, 0.46, 0.04, 0.03), 0);
        melt(egg(ax - 0.62, v + 0.02, n - 0.3, 0.2, 0.18, 0.16), 0.1, 0);
      }
      // The mouth takes up the lower half, open down to the foot of the key.
      const g = disc(x, v + 0.8, 0.64, 0.52);
      melt(max(hypot(g - 0.05, n - 0.3) - 0.09, v + 0.5, -0.94 - v), 0.1, 0);
      carve(max(g, 0.08 - n), 0.03, 10);
      if (g < 0.14 && n < 0.8) {
        for (let i = -3; i <= 3; i++) { const a = i * 0.155, b = -0.33 - 0.5 * a * a; add(box((x - a) * 0.97 - (v - b) * a * 0.3, v - b + 0.08, n - 0.42 + 0.3 * a * a, 0.078, 0.14 - abs(i) * 0.012, 0.09, 0.045), 7); }
        for (const [a, b] of arium.fang) add(egg(ax - a, v - b, n - 0.36, 0.085, 0.11, 0.09), 19);
        add(egg(ax - 0.14, v + 0.98, n - 0.36, 0.22, 0.2, 0.18), 17);
        add(egg(x, v + 0.66, n - 0.2, 0.09, 0.12, 0.09), 18);
        // His tongue is speckled, and the slime on both of them is a raw patch from cheek to jaw.
        if (kind === 2 && material() === 17 && dist() < 0.05) { const q = x / 0.17, w = (v + n) / 0.17 + 0.5 * round(q); paint(hypot(q - round(q), w - round(w)) - 0.24, 4); }
      }
    }
    // Skin and slime run down both cheeks in drops.
    melt(limb(ax, v, n, 0.9, 0.14, 0.0, 0.94, -0.9, 0.14, 0.1, 0.16), 0.1, 0);
    if (dist() < 0.1 && ax > 0.3 && v < 0.3) {
      let d = 9;
      if (kind && material() === 0) { const w = 0.2 * (noise(x * 5, v * 5, 1, 7) - 0.5); raise(min(disc(ax - 0.62, v + 0.08, 0.26, 0.2), rect(ax - 0.92, v + 0.5, 0.16, 0.56, 0.1)) + w, 0.03, 18, 0.05); }
      for (const [a, b, c, r] of arium.drip) d = min(d, line(x, v, a, b, a, c, r * 0.5), hypot(x - a, (v - c) * 0.75) - r * 1.35, hypot(x - a - 0.02, (v - b) * 0.8) - r);
      raise(d, 0.07, 18, 0.09);
    }
  }
  return max(dist(), -z);
};

const ariumFat = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.06, 1.18, 0.26, 0.08), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (n > -0.4) {
    // The forehead is cut in flat planes and hangs over the eyes.
    add(max(ax * 0.9 + (v - 0.6) * 0.44 - 0.74, v * 0.84 + n * 0.54 - 0.9, n - 0.5 + 0.34 * (v - 0.4), ax * 0.5 + n * 0.86 - 0.68, 0.44 + 0.14 * ax - v, -n - 0.3, y - 0.8), 0);
    if (n > 0) {
      add(ball(ax - 0.27, v - 0.27, n - 0.4, 0.105), 5);
      // The nose, in two blocks, one on the other.
      melt(limb(x, v, n, 0, 0.4, 0.46, 0, 0.12, 0.56, 0.07, 0.12), 0.04, 0);
      melt(box(x, v + 0.09, n - 0.52 - 0.1 * v, 0.18, 0.18, 0.17, 0.07), 0.04, 0);
      // Cheeks like sacks.
      const p = (ax - 0.58) * 0.97 + (v - 0.0) * 0.24, q = v * 0.97 - (ax - 0.58) * 0.24;
      add(box(p, q + 0.05, n - 0.28 + 0.3 * (ax - 0.58), 0.29, 0.26, 0.2, 0.15), 0);
      // Small wet lips and a round chin.
      melt(egg(x, v + 0.36, n - 0.46, 0.25, 0.075, 0.13), 0.02, 0);
      melt(egg(x, v + 0.48, n - 0.46, 0.21, 0.07, 0.13), 0.02, 0);
      carve(max(abs(v + 0.42) - 0.018, ax - 0.2, 0.4 - n), 0.02, 10);
      add(egg(x, v + 0.74, n - 0.32, 0.3, 0.2, 0.24), 0);
    }
    // Rolls of neck sweep round from the ears to under the chin.
    add(tube(ax, v, n, arium.roll), 0);
    add(tube(ax, v, n, arium.neck), 0);
  }
  return max(dist(), -z);
};

const b6Spots = [[-0.42, 0.56, 0.07], [-0.24, 0.66, 0.05], [0.3, 0.68, 0.06], [0.5, 0.52, 0.07], [0.06, 0.6, 0.04]];

// Money Trees: green leaves between brown twigs all round, and in the gold frame a hunched gray fellow with violet eyes,
// one arm down and the knees drawn up; a pink shell sits on one corner, a dark red knob on another.
const b6Money = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.06, 0, 0.98), 0);
  if (dist() > 0.5) return dist() - 0.2;
  if (dist() < 0.05) paint(abs(noise(x * 2.7 + 3, y * 2.7, z * 2.7, 4) - 0.5) - 0.075, 2);
  if (z > 0.55) {
    const w = y - 0.06, d = rect(x, w, 0.7, 0.72, 0.12);
    add(slab(d, z, 0.8, 1.2, 0.06), 3);
    carve(max(d + 0.15, 0.92 - z), 0.03, 19);
    if (d < 0) {
      const h = z - 0.95;
      add(tube(x, w, h, [-0.42, -0.5, 0.06, 0.13, -0.44, 0.1, 0.06, 0.15, -0.3, 0.38, 0.08, 0.17, 0, 0.38, 0.08, 0.15]), 1);
      add(limb(x, w, h, -0.2, 0.3, 0.12, -0.26, -0.5, 0.12, 0.08, 0.1), 1);
      add(egg(x - 0.24, w - 0.24, h - 0.12, 0.2, 0.22, 0.17), 1);
      melt(tube(x, w, h, [0.2, 0.1, 0.16, 0.11, 0.04, -0.02, 0.14, 0.08, -0.04, -0.08, 0.12, 0.06]), 0.04, 1);
      if (material() === 1 && x > -0.12 && w < 0.12) swell(-0.02 * cos((w + 0.4 * x) * 60));
      add(tube(x, w, h, [-0.12, -0.46, 0.06, 0.13, 0.32, -0.16, 0.12, 0.13, 0.5, -0.5, 0.06, 0.12]), 1);
      if (dist() < 0.05) paint(disc(abs(x - 0.27) - 0.09, w - 0.26, 0.05, 0.055), 5);
    }
    if (x > 0.2) {
      const a = x - 0.62, b = w - 0.6, t = atan2(b + 0.2, a + 0.2);
      add(egg(a, b, z - 1.18, 0.25, 0.25, 0.15) - 0.018 * cos(t * 17), 8);
      add(egg(x - 0.68, w + 0.68, z - 1.1, 0.19, 0.15, 0.13), 15);
    }
  }
  return dist();
};

const ariumFrame = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.62, 0.06, 0, 0.86), 0);
  if (z > 0.55) {
    const d = rect(x, y - 0.06, 0.7, 0.72, 0.12);
    add(slab(d, z, 0.74, 1.12, 0.06), 3);
    carve(max(d + 0.1, 1.06 - z), 0.02, 19);
  }
  return dist();
};

const ariumHas = (...words) => ({ of: (name) => words.some((w) => name.startsWith(w)) });

model('f7383a28', 'Bogan Caps', 'Collabs (Cast by Arium)', 'body skin hood frame tape eye third tooth heart hand mouth shirt foot ring nose lip gum ball slime glass',
  { skin: 'body', hood: 'body', frame: 'body', tape: 'frame', third: 'eye', heart: 'body', hand: 'skin', mouth: 'skin', shirt: 'skin', foot: 'body', ring: 'body', nose: 'body', lip: 'body', gum: 'lip', ball: 'mouth', slime: 'body', glass: 'tooth', eye: 'body', tooth: 'body' },
  ariumNerd, { step: 0.55, shapes: {
    bum: { map: ariumKeeper(2), of: (name, at) => at === 11 },
    inverse: { map: ariumKeeper(1), of: (name, at) => at === 9 },
    money: { map: b6Money, of: (name, at) => at === 13 },
    owl: { map: ariumOwl, ...ariumHas('Alpha Caps') },
    keeper: { map: ariumKeeper(0), of: (name, at) => name.startsWith('Bodega') && at !== 9 && at !== 11 },
    fat: { map: ariumFat, ...ariumHas('Fat Cunt') },
    frame: { map: ariumFrame, ...ariumHas('Viewfinder') },
  } });

// --- BoomSnap Caps: Misc. ------------------------------------------------------------------------
// One-offs. A mole rat whose lips part round two long teeth, a black key with a cut gem laid into it,
// a stubby tank with a cannon as thick as its hull, and the skull of a bird.

const boommiscGap = [-0.2, -0.36, 0, -0.36, 0.1, -0.46, 0.34, -1.1, 0.36, -1.6, -0.2, -1.6];
const boommiscRat = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.36, 1.2, 0.3, 0.34), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (n > -0.3) {
    // A broad snout; from the nose down it falls away in two heavy lips.
    melt(egg(x, v - 0.06, n - 0.2, 0.52, 0.4, 0.34), 0.2, 0);
    melt(tube(ax, v, n, [0.1, 0.02, 0.42, 0.2, 0.36, -0.36, 0.34, 0.27, 0.62, -0.8, 0.16, 0.26]), 0.16, 0);
    carve(max(poly(ax, v, boommiscGap), 0.24 - n), 0.08, 4);
    if (n > 0) {
      carve(egg(ax - 0.09, v - 0.12, n - 0.58, 0.035, 0.1, 0.08), 0.03, 4);
      for (const s of [-1, 1]) add(box(x - s * 0.155, v + 0.8, n - 0.36 + 0.06 * (v + 0.8), 0.135, 0.38, 0.1, 0.04), 1);
    }
  }
  melt(ball(ax - 0.72, v - 0.5, n - 0.14, 0.2), 0.14, 0);
  add(ball(ax - 0.75, v - 0.5, n - 0.22, 0.135), 2);
  return max(dist(), -z);
};

const boommiscGem = [-0.27, 0.44, 0.27, 0.44, 0.52, 0.16, 0.3, -0.26, 0.04, -0.58, -0.04, -0.58, -0.3, -0.26, -0.52, 0.16];
const boommiscJolly = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.78, 0.26, 0.05, 1.02), 0);
  if (z > 0.8) {
    // An outline and spokes, laid level with the top.
    const w = y + 0.02, d = poly(x, w, boommiscGem);
    const s = min(ax - 0.05, line(ax, w, 0, 0, 0.5, 0.2, 0.055), line(ax, w, 0, -0.02, 0.32, -0.26, 0.055));
    raise(max(d, min(-d - 0.085, s)), 0.03, 3, 0.02);
  }
  return dist();
};

const boommiscTank = (x, y, z) => {
  const ax = abs(x), a = ax - 0.78;
  begin();
  // Tracks: long, sloped at the ends, with a row of links on top.
  const t = smax(smax(abs(a) - 0.25, max(z - 0.72, abs(y) + 0.62 * z - 1.34) * 0.86, 0.06), abs(y) - 1.06, 0.06);
  add(t, 5);
  if (t < 0.1) {
    const k = y / 0.24, f = abs(k - round(k)) * 0.24;
    if (y > -0.75) raise(max(abs(a + 0.02) - 0.13, f - 0.075), 0.055, 5, 0.03);
    else raise(max(abs(a) - 0.2, abs((z - 0.3) / 0.2 - round((z - 0.3) / 0.2)) * 0.2 - 0.06), 0.05, 5, 0.03);
    if (ax > 0.95 && z < 0.5) carve(hypot(f - 0.0, z - 0.32) - 0.07, 0.03, 4);
  }
  add(box(x, y - 0.24, z - 0.34, 0.56, 0.8, 0.3, 0.06), 0);
  // Turret, hatch, and the fat gun with a ring on the muzzle.
  add(smax(box(x, y - 0.52, z - 0.86, 0.44, 0.44, 0.38, 0.1), (z - 1.24) + 0.24 * (y - 0.5), 0.08), 0);
  add(egg(x, y - 0.42, z - 1.24, 0.17, 0.17, 0.13), 0);
  add(max(hypot(x, y - 0.42, (z - 1.27) * 2) - 0.21, z - 1.3), 0);
  add(limb(x, y, z, 0.2, 0.86, 1.2, 0.2, 0.9, 1.42, 0.05, 0.04), 0);
  const g = 0.1 - y, h = z - 0.8, r = hypot(x, h);
  add(max(r - 0.36, abs(g - 0.4) - 0.6), 0);
  add(smax(r - 0.43, abs(g - 1.0) - 0.15, 0.05), 0);
  carve(max(r - 0.21, 0.8 - g), 0.03, 4);
  carve(max(abs(g - 0.82) - 0.025, 0.33 - r, r - 0.42), 0.02, 4);
  return max(dist(), -z);
};

const boommiscBirb = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.7, 0.3, 1.0, 0.16, 0.3), ax * 0.72 + abs(v + 0.05) * 0.6 - 0.9, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.5;
  // Eye sockets like cups, out at both sides.
  const p = ax - 0.66, q = v - 0.1, r = hypot(p, q * 0.92);
  melt(egg(p, q, n - 0.1, 0.44, 0.44, 0.26), 0.14, 0);
  melt(hypot(r - 0.33, n - 0.22 + 0.34 * p) - 0.09, 0.14, 0);
  carve(egg(p + 0.02, q, n - 0.42, 0.27, 0.28, 0.34), 0.1, 4);
  // A ridge down the brow that splits round the two halves of the nose.
  melt(tube(x, v, n, [0, 0.7, 0.24, 0.26, 0, 0.3, 0.38, 0.2, 0, -0.1, 0.48, 0.09, 0, -0.5, 0.44, 0.05]), 0.12, 0);
  melt(tube(ax, v, n, [0.06, 0.2, 0.42, 0.12, 0.34, -0.2, 0.4, 0.09, 0.4, -0.56, 0.32, 0.09, 0.24, -0.84, 0.26, 0.08]), 0.08, 0);
  carve(egg(ax - 0.18, v + 0.46, n - 0.42, 0.14, 0.28, 0.24), 0.05, 4);
  melt(egg(x, v + 0.98, n - 0.06, 0.4, 0.14, 0.22), 0.08, 0);
  // The back of the head rises to a hooked, hollow crest.
  melt(limb(x, v, n, 0, 0.62, 0.14, 0.05, 0.98, 0.24, 0.34, 0.2), 0.16, 0);
  carve(egg(x - 0.05, v - 0.92, n - 0.46, 0.15, 0.19, 0.12), 0.06, 4);
  return max(dist(), -z);
};

model('8f61ec8', 'BoomSnap Caps', 'Misc.', 'body tooth eye inlay hollow track', { tooth: 'body', eye: 'body', inlay: 'body', hollow: 'body', track: 'body' }, boommiscRat, { step: 0.6, shapes: {
  jolly: { map: boommiscJolly, of: (name) => name.startsWith('Jolly Roger') },
  tank: { map: boommiscTank, of: (name) => name === 'Tankey' },
  birb: { map: boommiscBirb, of: (name) => name === 'Ded Birb' },
} });

// --- Coconut Keycaps: Commissions ----------------------------------------------------------------
// Melvi made to order: the iced cat again, with other markings, and once with horns in place of ears.

const melvicomm = (horned) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const cube = smax(wedge(x, y, z, 0.96, 0.24, 1.22, 0.4, 0.3), hypot(x * 0.7, y * 0.7, z * 0.55) - 1.0, 0.14);
  add(cube + 0.05, 3);
  add(egg(ax - 0.62, v + 0.93, n - 0.3, 0.22, 0.19, 0.2), 4);
  if (horned) {
    // Cones on a white ring.
    add(limb(ax, v, n, 0.64, 0.6, 0.3, 0.75, 1.02, 0.42, 0.26, 0.08), 1);
    add(egg(ax - 0.64, v - 0.56, n - 0.2, 0.34, 0.32, 0.22), 6);
  } else add(limb(ax, v, n, 0.62, 0.6, 0.1, 0.8, 1.04, 0.12, 0.27, 0.07), 1);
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
};

model('50943894', 'Coconut Keycaps', 'Commissions', 'body ear eye base foot shine ring', { ear: 'body', base: 'body', foot: 'base', ring: 'body' }, melvicomm(false), { step: 0.72, defaults: { eye: '#1c1a1e', shine: '#f4f2f0' }, shapes: {
  horned: { map: melvicomm(true), of: (name) => name === 'Zero Two' },
} });

// --- CYSM: Others --------------------------------------------------------------------------------
// What did not fit elsewhere. A stuffed pillow with a round mouth, once with headphones on and once
// plain with drops under its eyes, and three keys: a play button, a seal and a small smiling face.

const cysmothersPillow = (phones) => (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  const px = x * (1.03 - 0.03 * min(1, y * y)), py = y * (1.03 - 0.03 * min(1, x * x));
  if (phones) {
    // Slimmer, and pinched out only at the foot.
    add(cap(px, py, z, 0.66, 0.3, 0, 0.96), 0);
    melt(egg(x, y, z - 0.6, 0.74, 0.76, 0.46), 0.18, 0);
    melt(limb(ax, ay, z, 0.7, 0.7, 0.24, 1.0, 1.0, 0.1, 0.16, 0.05), 0.14, 0);
    // Band over the head, cups on the sides.
    const q = z - 0.6, p = y - 0.3 - 0.46 * q, r = rect(x, q, 0.86, 0.62, 0.5);
    add(max(hypot(r, p) - 0.065, -q), 1);
    add(egg(ax - 0.9, y - 0.2, z - 0.6, 0.13, 0.3, 0.32), 2);
    melt(egg(ax - 0.78, y - 0.2, z - 0.6, 0.12, 0.24, 0.26), 0.03, 2);
  } else {
    add(cap(px, py, z, 0.88, 0.26, 0, 0.92), 0);
    melt(egg(x, y, z - 0.62, 0.86, 0.86, 0.46), 0.14, 0);
    melt(limb(ax, ay, z, 0.6, 0.6, 0.72, 0.87, 0.87, 0.74, 0.18, 0.035), 0.16, 0);
    melt(limb(ax, ay, z, 0.8, 0.8, 0.16, 0.97, 0.97, 0.04, 0.12, 0.03), 0.12, 0);
    melt(limb(ax, y, z, 0.78, 0.06, 0.88, 0.86, 0.14, 1.08, 0.13, 0.085), 0.04, 0);
  }
  if (z > 0.8) {
    const ex = ax - 0.27, ey = y - (phones ? 0.2 : 0.36);
    carve(down(disc(ex * 0.96 + ey * 0.26, ey * 0.96 - ex * 0.26, 0.115, 0.16), z, 0.96), 0.04, 3);
    if (phones) {
      melt(hypot(hypot(x, y + 0.24) - 0.13, z - 1.04) - 0.06, 0.04, 0);
      carve(down(disc(x, y + 0.24, 0.09), z, 0.92), 0.03, 4);
      paint(disc(ax - 0.34, y + 0.2, 0.09), 6);
    } else {
      paint(min(disc(ax - 0.28, y - 0.06, 0.08, 0.09), poly(ax - 0.28, y - 0.06, [-0.07, 0, 0.07, 0, 0, -0.17])), 3);
      carve(down(rect(x, y + 0.02, 0.105, 0.19, 0.1), z, 1.0), 0.04, 4);
    }
  }
  return dist();
};

const cysmothersKey = (kind) => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.02, 0.9), 0);
  if (z > 0.5) {
    const d = rect(x, y - 0.06, 0.62, 0.66, 0.12);
    if (kind === 'play') {
      // A clear slab over a dark arrow.
      melt(slab(rect(x, y - 0.05, 0.7, 0.72, 0.14), z, 0.6, 0.98, 0.08), 0.02, 7);
      if (z > 0.9) { paint(abs(rect(x, y - 0.06, 0.55, 0.57, 0.08)) - 0.02, 5); paint(poly(x, y - 0.06, [-0.24, 0.34, 0.36, 0, -0.24, -0.34]), 8); }
    } else if (kind === 'keyby') {
      carve(max(abs(d) - 0.02, 0.84 - z), 0.02, 5);
      if (z > 0.8) {
        paint(d, 7);
        paint(max(disc(ax - 0.19, y + 0.1, 0.1, 0.155), 0.84 - z), 3);
        paint(rect(ax - 0.44, y + 0.32, 0.105, 0.05, 0.05), 6);
        paint(max(abs(hypot(x, y + 0.24) - 0.12) - 0.028, y + 0.29), 4);
      }
    }
  }
  return dist();
};

model('e08d9eea', 'CYSM', 'Others', 'body band cup eye mouth rim cheek top mark', { band: 'body', cup: 'band', eye: 'body', mouth: 'eye', rim: 'body', cheek: 'body', top: 'body', mark: 'eye' }, cysmothersPillow(true), { step: 0.65, shapes: {
  drops: { map: cysmothersPillow(false), of: (name) => name.startsWith('CYSM Hot Wheels') },
  play: { map: cysmothersKey('play'), of: (name) => name.startsWith('Play Button') },
  seal: { map: cysmothersKey('seal'), of: (name) => name === 'MONOKEI x CYSM CYSM Keycap' },
  keyby: { map: cysmothersKey('keyby'), of: (name) => name === 'MONOKEI x CYSM Keyby Keycap' },
} });

// --- Kapsule Lab: Kurt Commissions ---------------------------------------------------------------
// The baby dragon painted to order: a tall soft cube with two nostrils on a broad snout, glossy eyes
// high up at the sides, and a lip that comes down in points.

const kurtcommLip = [-1.05, -0.26, -0.8, -0.28, -0.68, -0.4, -0.56, -0.33, -0.3, -0.56, 0, -0.37, 0.3, -0.56, 0.56, -0.33, 0.68, -0.4, 0.8, -0.28, 1.05, -0.26, 1.05, 1.6, -1.05, 1.6];

// Some are painted: a moon on the brow and scraps of opal, three green dashes on each cheek, or a blush.
const b7Kurt = (marks) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.34, 1.36, 0.5, 0.44), 0);
  if (n > -0.2) {
    // Snout and chin in one full curve.
    melt(egg(x, v + 0.26, n - 0.22, 0.84, 0.64, 0.44), 0.24, 0);
    melt(egg(ax - 0.24, v - 0.1, n - 0.58, 0.19, 0.17, 0.15), 0.1, 0);
    melt(egg(ax - 0.6, v - 0.57, n - 0.24, 0.23, 0.21, 0.2), 0.18, 0);
    // Below the zigzag the jaw sits further back.
    if (n > 0.1) sink(-poly(x, v, kurtcommLip), 0.09 * smooth(0.02, 0.4, z) * smooth(0.1, 0.35, n), 0, 0.03);
    carve(egg(ax - 0.24, v - 0.1, n - 0.75, 0.08, 0.085, 0.1), 0.04, 0);
    paint(max(disc(ax - 0.23, v - 0.1, 0.17, 0.16), 0.3 - n), 3);
    // Eyes in soft lids.
    carve(egg(ax - 0.6, v - 0.57, n - 0.48, 0.2, 0.165, 0.13), 0.06, 0);
    add(egg(ax - 0.6, v - 0.57, n - 0.34, 0.165, 0.145, 0.14), 1);
    if (n > 0.2) paint(hypot(x - 0.6 * sign(x) + 0.045, v - 0.62) - 0.042, 2);
    if (marks && n > 0 && material() === 0) {
      if (marks === 'moon') {
        paint(max(hypot(x, v - 0.66) - 0.16, 0.13 - hypot(x + 0.02, v - 0.73)), 4);
        if (v < 0.4) paint(0.68 - noise(x * 4.5, v * 4.5, n * 4.5, 5), 5);
      } else if (marks === 'dashes') for (let i = 0; i < 3; i++) paint(line(ax, v, 0.52 + 0.13 * i, 0.12 + 0.03 * i, 0.55 + 0.13 * i, 0.26 + 0.03 * i, 0.034), 4);
      else paint(min(disc(ax - 0.56, v - 0.18, 0.2, 0.068), disc(ax - 0.66, v - 0.06, 0.16, 0.06)), 4);
    }
  }
  return dist();
};

model('fc1c1ed6', 'Kapsule Lab', 'Kurt Commissions', 'body eye shine nose mark opal', { nose: 'body', mark: 'body', opal: 'body' }, b7Kurt(), { step: 0.7, defaults: { eye: '#17161a', shine: '#ffffff' }, shapes: {
  moon: { map: b7Kurt('moon'), of: (name, at) => at === 1 },
  dashes: { map: b7Kurt('dashes'), of: (name, at) => at === 3 },
  blush: { map: b7Kurt('blush'), of: (name, at) => at === 6 },
} });

// --- Save Caps: Blanks ------------------------------------------------------------------------------
// A plain tall key cast in two pours: a solid skirt, and a clear or glittering top with ribbons of resin caught in it.

// Pink Delights: white ovals that shrink towards the front edge, and a white corner
const a2Pink = a2Drawn([
  0, 2, -1, [0.25, 0.09, 0.14, 0.14], 0, 2, -1, [0.05, -0.21, 0.11, 0.11], 0, 2, -1, [-0.09, -0.43, 0.09, 0.09], 0, 2, 0, [0.65, 0.02, 0.52, -0.11, 0.44, -0.27, 0.35, -0.46, 0.25, -0.67, 0.66, -0.68, 0.69, -0.24],
  1, 2, -1, [-0.13, 0.09, 0.08, 0.07], 1, 2, 0, [0.3, -0.12, 0.31, 0.2, 0.36, 0.27, 0.7, 0.27, 0.7, -0.12], 4, 2, 0, [-0.7, -0.12, -0.7, 0.27, -0.4, 0.22, -0.05, 0.05, 0.02, -0.12],
]);
// Blue Delights: a white band along the front edge, a long oval and spots
const a2Blue = a2Drawn([
  0, 2, 0, [-0.71, -0.39, -0.37, -0.51, -0.06, -0.56, 0.26, -0.54, 0.48, -0.44, 0.63, -0.16, 0.8, -0.27, 0.77, -0.8, -0.72, -0.76],
  0, 2, 0, [-0.7, -0.23, -0.69, -0.03, -0.66, 0.18, -0.61, 0.16, -0.56, 0.01, -0.6, -0.16, -0.61, -0.28], 0, 2, 0, [-0.71, 0.38, -0.66, 0.53, -0.55, 0.6, -0.44, 0.64, -0.64, 0.79, -0.78, 0.6],
  0, 2, 0, [-0.2, 0.4, -0.12, 0.29, -0.1, 0.1, -0.13, -0.09, -0.21, -0.21, -0.3, -0.21, -0.37, -0.11, -0.4, 0.07, -0.37, 0.26, -0.29, 0.39], 0, 2, -1, [0.15, -0.23, 0.07, 0.08], 0, 2, -1, [0.16, 0.21, 0.07, 0.08],
  1, 2, 0, [-0.7, -0.12, -0.7, 0.17, 0.7, 0.17, 0.7, -0.12], 4, 2, 0, [-0.7, -0.12, -0.7, 0.17, -0.35, 0.15, -0.2, 0.05, -0.2, -0.12], 2, 2, 0, [0.7, -0.12, 0.7, 0.17, 0.45, 0.14, 0.4, -0.12], 2, 2, -1, [-0.1, 0.02, 0.17, 0.09],
  3, 2, -1, [0.4, 0.02, 0.2, 0.08],
]);
// Mono Mix: white smoke that folds round itself under a clear dark top
const a2Smoke = a2Drawn([
  0, 4, 0.026, [-0.52, 0.27, -0.48, -0.09, -0.4, -0.41], 0, 4, 0.026, [-0.5, -0.43, -0.28, -0.57, 0, -0.59, 0.29, -0.56], 0, 4, 0.026, [-0.01, 0.1, -0.07, -0.12, -0.02, -0.31], 0, 4, 0.026, [0.12, -0.07, 0.05, -0.19, 0.09, -0.33],
  0, 4, 0.026, [0.36, 0.11, 0.34, -0.05, 0.19, -0.17], 0, 4, 0.026, [0.61, 0.14, 0.54, -0.14, 0.44, -0.34], 0, 2, 0.031, [-0.41, 0.31, -0.38, 0.16, -0.43, -0.04, -0.38, -0.26, -0.24, -0.41, -0.02, -0.47, 0.19, -0.46],
  0, 2, 0.036, [-0.49, 0.37, -0.24, 0.36, -0.04, 0.29, 0.08, 0.22], 0, 2, 0.026, [-0.24, 0.25, -0.26, -0.02, -0.21, -0.23, -0.08, -0.36, 0.13, -0.38, 0.35, -0.35], 0, 2, 0.044, [0.47, 0.38, 0.53, 0.23, 0.49, 0.01, 0.36, -0.23],
  0, 2, 0.027, [0.1, 0.21, 0.28, 0.27, 0.42, 0.19, 0.45, 0.03, 0.42, -0.11], 0, 2, 0.037, [-0.5, 0.5, -0.47, 0.3], 0, 2, 0.041, [-0.29, 0.47, -0.44, 0.34], 0, 2, 0.026, [0.18, 0.29, 0.28, 0.41],
  0, 2, 0.026, [0.35, -0.35, 0.52, -0.47, 0.44, -0.52, 0.59, -0.61], 0, 2, 0.032, [0.07, 0.2, 0.17, 0.09, 0.3, 0.07], 0, 2, 0.029, [-0.03, 0.06, 0.06, -0.01, 0.2, -0.06, 0.3, 0],
  1, 4, 0.03, [-0.5, 0.12, -0.1, 0.2, 0.3, 0.1, 0.62, 0.16], 4, 4, 0.03, [-0.6, 0.1, -0.2, 0.22, 0.2, 0.12, 0.6, 0.2], 2, 4, 0.03, [-0.6, 0.15, -0.2, 0.1, 0.2, 0.24, 0.6, 0.14],
]);
// Lava’s Flow: red strands curled over a glittering black top
const a2Lava = a2Drawn([
  0, 2, 0.041, [-0.01, 0.21, -0.08, 0.06, -0.06, -0.13, 0.14, -0.21, 0.37, -0.14, 0.38, -0.02, 0.19, 0.13, 0.03, 0.24], 0, 2, 0.046, [-0.03, -0.16, 0.16, -0.21, 0.36, -0.14],
  0, 2, 0.033, [-0.24, 0.27, -0.18, 0.14, -0.24, -0.05, -0.29, -0.24], 0, 2, 0.033, [-0.41, -0.14, -0.43, -0.33, -0.34, -0.46, -0.19, -0.51, -0.08, -0.42, -0.08, -0.21], 0, 2, 0.048, [-0.36, 0.25, -0.38, 0.11],
  0, 2, 0.039, [0.08, -0.22, 0.02, -0.42, 0.03, -0.58], 0, 2, 0, [0.02, -0.31, 0.25, -0.31, 0.34, -0.48, 0.25, -0.6, 0.02, -0.6, -0.03, -0.48], 0, 1, -1, [0.12, -0.45, 0.07, 0.07],
  0, 2, 0.034, [0.61, 0.32, 0.57, -0.02, 0.52, -0.33, 0.38, -0.52], 0, 2, 0.026, [0.24, 0.22, 0.34, 0.37, 0.46, 0.3, 0.5, -0.02, 0.44, -0.25, 0.31, -0.36], 0, 2, 0.032, [-0.24, -0.58, 0, -0.64, 0.31, -0.58],
  0, 2, 0.053, [0.16, 0.57, 0.27, 0.62, 0.42, 0.54], 1, 2, 0.05, [0.1, 0, 0.14, 0.12, 0.12, 0.2], 1, 2, 0.04, [-0.25, 0, -0.2, 0.1],
]);
// Spooky Special Bunch: the white skull in the middle of the heap, with a stitched grin
const a2Skull = a2Drawn([
  0, 3, 0.044, [-0.67, 0.44, -0.47, 0.47], 0, 3, 0.044, [0.25, 0.42, 0.43, 0.38], 0, 3, -1, [-0.44, 0.19, 0.2, 0.15], 0, 3, -1, [0.2, 0.13, 0.2, 0.13], 0, 3, 0.037, [-0.24, 0, -0.25, -0.09], 0, 3, 0.034, [0.07, -0.02, 0.11, -0.09],
  0, 3, 0.048, [-0.57, -0.06, -0.52, -0.24, -0.37, -0.43, -0.08, -0.47, 0.23, -0.43, 0.38, -0.25], 0, 3, 0.032, [-0.64, -0.24, -0.44, -0.17], 0, 3, 0.032, [-0.54, -0.36, -0.34, -0.27], 0, 3, 0.033, [-0.41, -0.5, -0.25, -0.36],
  0, 3, 0.033, [-0.18, -0.53, -0.06, -0.37], 0, 3, 0.034, [0.1, -0.52, 0.07, -0.39], 0, 3, 0.035, [0.43, -0.39, 0.19, -0.32],
]);
// Commission Special: the red one of the seven, white hearts for eyes over a smile
const a2Heart = a2Drawn([
  0, 2, 0, [-0.23, -0.19, -0.49, -0.02, -0.58, 0.15, -0.47, 0.22, -0.3, 0.13, -0.21, 0.25, -0.05, 0.21, -0.08, 0.01], 0, 2, 0, [0.3, -0.14, 0.12, 0.05, 0.07, 0.21, 0.18, 0.27, 0.3, 0.19, 0.4, 0.27, 0.52, 0.21, 0.45, 0.02],
  0, 2, 0.064, [-0.56, -0.19, -0.44, -0.33, -0.13, -0.39, 0.2, -0.37, 0.45, -0.25, 0.52, -0.06],
]);
// Eat Ass: two words in black brush strokes, the last letter run down to the edge
const a2Eat = a2Drawn([
  0, 3, 0.049, [-0.42, 0.37, -0.43, 0], 0, 3, 0.039, [-0.41, 0.38, -0.18, 0.39], 0, 3, 0.039, [-0.41, 0.2, -0.23, 0.19], 0, 3, 0.038, [-0.43, 0.01, -0.17, 0.04], 0, 3, 0.036, [0.02, 0.33, -0.08, 0.02],
  0, 3, 0.04, [0.04, 0.33, 0.19, 0.03], 0, 3, 0.039, [-0.03, 0.15, 0.13, 0.15], 0, 3, 0.032, [0.24, 0.25, 0.54, 0.27], 0, 3, 0.04, [0.43, 0.25, 0.43, 0.01], 0, 3, 0.034, [-0.45, -0.14, -0.52, -0.45],
  0, 3, 0.038, [-0.44, -0.14, -0.3, -0.47], 0, 3, 0.037, [-0.49, -0.33, -0.36, -0.34], 0, 3, 0.038, [-0.01, -0.22, -0.11, -0.2, -0.17, -0.26, -0.11, -0.34, -0.02, -0.41, -0.06, -0.5, -0.19, -0.49],
  0, 3, 0.038, [0.39, -0.27, 0.3, -0.22, 0.21, -0.28, 0.24, -0.38, 0.35, -0.45, 0.31, -0.55, 0.18, -0.53, 0.1, -0.44], 0, 3, 0, [0.1, -0.53, 0.31, -0.55, 0.3, -0.69, 0.12, -0.68],
  1, 3, 0, [0.22, -0.12, 0.22, 0.06, 0.38, 0.06, 0.4, -0.12],
]);
// East Ass: white brush strokes, underlined, and a crooked smile on the front
const a2East = a2Drawn([
  0, 2, 0.04, [-0.47, 0.46, -0.49, 0.1], 0, 2, 0.037, [-0.47, 0.46, -0.27, 0.45], 0, 2, 0.036, [-0.49, 0.28, -0.32, 0.28], 0, 2, 0.035, [-0.49, 0.1, -0.32, 0.11], 0, 2, 0.038, [-0.12, 0.39, -0.26, 0.14],
  0, 2, 0.038, [-0.12, 0.39, -0.06, 0.16], 0, 2, 0.032, [-0.2, 0.22, -0.1, 0.22], 0, 2, 0.037, [0.18, 0.4, 0.06, 0.4, 0.02, 0.3, 0.1, 0.23, 0.06, 0.13, -0.04, 0.13], 0, 2, 0.039, [0.23, 0.45, 0.51, 0.46],
  0, 2, 0.039, [0.38, 0.44, 0.32, 0.11], 0, 2, 0.043, [-0.48, -0.01, -0.54, -0.35], 0, 2, 0.04, [-0.48, -0.01, -0.31, -0.04, -0.28, -0.29], 0, 2, 0.036, [-0.49, -0.18, -0.31, -0.18],
  0, 2, 0.039, [0.02, -0.05, -0.11, -0.06, -0.14, -0.17, -0.05, -0.23, -0.07, -0.33, -0.2, -0.35], 0, 2, 0.039, [0.32, -0.03, 0.2, -0.04, 0.17, -0.15, 0.27, -0.22, 0.25, -0.32, 0.11, -0.34],
  0, 2, 0.029, [-0.5, -0.53, -0.13, -0.5, 0.38, -0.45], 1, 2, -1, [-0.26, 0.52, 0.04, 0.1], 1, 2, -1, [0.03, 0.47, 0.05, 0.12], 1, 2, 0.032, [-0.35, 0.78, -0.25, 0.92, -0.11, 0.94, 0.03, 0.89, 0.13, 0.8],
  1, 2, 0.033, [-0.34, 0.63, -0.37, 0.78, -0.46, 0.87], 1, 2, 0.036, [0.01, 0.72, 0.28, 0.89],
]);
// Polymerization: red and blue rings round a black eye, the sides in bands of amber, green and brown
const a2Rings = a2Drawn([
  0, 5, 0.026, [-0.18, 0.32, 0.13, 0.31, 0.41, 0.16, 0.52, -0.1, 0.44, -0.33, 0.18, -0.52], 0, 4, 0.033, [-0.05, 0.44, -0.35, 0.35, -0.52, 0.11, -0.52, -0.17, -0.35, -0.39, -0.08, -0.5, 0.21, -0.46, 0.42, -0.29],
  0, 4, 0.028, [0.17, 0.38, 0.44, 0.25, 0.56, 0.03, 0.64, -0.29], 0, 4, 0.031, [-0.53, -0.5, -0.21, -0.6, 0.18, -0.55], 0, 4, 0.027, [-0.65, -0.49, -0.54, -0.61, 0.02, -0.65],
  0, 2, 0.03, [0.41, -0.11, 0.33, -0.28, 0.15, -0.4, -0.07, -0.43, -0.28, -0.37, -0.43, -0.23, -0.47, -0.04, -0.4, 0.14, -0.22, 0.26, 0.01, 0.29, 0.23, 0.22, 0.37, 0.08, 0.41, -0.11],
  0, 2, 0.068, [0.39, -0.18, 0.27, -0.36, 0.02, -0.45, -0.26, -0.41], 2, 8, 0, [-0.8, -0.12, -0.8, 1.25, 0.8, 1.25, 0.8, -0.12], 2, 7, 0, [-0.25, -0.12, -0.25, 1.25, 0.8, 1.25, 0.8, -0.12],
  2, 6, 0, [0.12, -0.12, 0.2, 1.25, 0.8, 1.25, 0.8, -0.12], 4, 8, 0, [-0.8, -0.12, -0.8, 1.25, 0.8, 1.25, 0.8, -0.12], 4, 7, 0, [0.25, -0.12, 0.25, 1.25, -0.8, 1.25, -0.8, -0.12],
  4, 6, 0, [-0.12, -0.12, -0.2, 1.25, -0.8, 1.25, -0.8, -0.12],
]);
// Gamer: a cross, a bar and four round buttons
const a2Pad = a2Drawn([
  0, 4, 0.054, [-0.42, 0.13, -0.4, -0.19], 0, 4, 0.048, [-0.58, -0.02, -0.23, -0.08], 0, 4, 0.056, [-0.15, -0.33, 0.06, -0.33], 0, 5, -1, [0.33, 0.11, 0.09, 0.09], 0, 6, -1, [0.43, -0.04, 0.08, 0.08],
  0, 7, -1, [0.24, -0.06, 0.08, 0.08], 0, 8, -1, [0.33, -0.21, 0.08, 0.07],
]);
// Sunny Skies: a sun with a face among clouds, daisies along the sides
const a2Sun = a2Drawn([
  0, 2, 0, [-0.8, 0.53, -0.62, 0.54, -0.55, 0.48, -0.44, 0.4, -0.26, 0.39, -0.12, 0.36, -0.16, 0.31, -0.4, 0.29, -0.56, 0.29, -0.8, 0.32],
  0, 2, 0, [0.13, 0.36, 0.21, 0.4, 0.3, 0.37, 0.35, 0.44, 0.43, 0.37, 0.55, 0.31, 0.52, 0.26, 0.37, 0.26, 0.26, 0.29],
  0, 2, 0, [-0.75, -0.51, -0.52, -0.49, -0.43, -0.4, -0.33, -0.46, -0.23, -0.55, -0.04, -0.6, -0.05, -0.62, -0.23, -0.62, -0.43, -0.56, -0.75, -0.57],
  0, 2, 0, [0.26, -0.57, 0.31, -0.52, 0.41, -0.53, 0.52, -0.45, 0.62, -0.46, 0.8, -0.5, 0.8, -0.61, 0.48, -0.6], 0, 4, -1, [0, -0.08, 0.43, 0.37], 0, 5, -1, [-0.01, -0.08, 0.36, 0.31], 0, 6, -1, [-0.02, -0.09, 0.28, 0.25],
  0, 3, -1, [-0.22, -0.08, 0.09, 0.13], 0, 3, -1, [0.13, -0.08, 0.1, 0.14], 1, 8, 0, [-0.8, 1.25, -0.8, 0.92, -0.5, 0.88, -0.3, 0.93, 0, 0.89, 0.3, 0.93, 0.55, 0.88, 0.8, 0.93, 0.8, 1.25], 1, 8, 0.028, [-0.3, 0.36, -0.28, 1],
  1, 8, 0.028, [-0.28, 0.56, -0.2, 0.48], 1, 2, -1, [-0.3, 0.36, 0.13, 0.09], 1, 2, -1, [-0.3, 0.36, 0.07, 0.12], 1, 6, -1, [-0.3, 0.36, 0.05, 0.04], 1, 8, 0.028, [0.26, 0.4, 0.28, 1], 1, 8, 0.028, [0.28, 0.6, 0.36, 0.52],
  1, 2, -1, [0.26, 0.4, 0.13, 0.09], 1, 2, -1, [0.26, 0.4, 0.07, 0.12], 1, 6, -1, [0.26, 0.4, 0.05, 0.04], 2, 8, 0, [-0.8, 1.25, -0.8, 0.92, -0.5, 0.88, -0.3, 0.93, 0, 0.89, 0.3, 0.93, 0.55, 0.88, 0.8, 0.93, 0.8, 1.25],
  2, 8, 0.028, [-0.42, 0.42, -0.4, 1], 2, 8, 0.028, [-0.4, 0.62, -0.32, 0.54], 2, 2, -1, [-0.42, 0.42, 0.13, 0.09], 2, 2, -1, [-0.42, 0.42, 0.07, 0.12], 2, 6, -1, [-0.42, 0.42, 0.05, 0.04], 2, 8, 0.028, [0, 0.3, 0.02, 1],
  2, 8, 0.028, [0.02, 0.5, 0.1, 0.42], 2, 2, -1, [0, 0.3, 0.13, 0.09], 2, 2, -1, [0, 0.3, 0.07, 0.12], 2, 6, -1, [0, 0.3, 0.05, 0.04], 2, 8, 0.028, [0.4, 0.46, 0.42, 1], 2, 8, 0.028, [0.42, 0.66, 0.5, 0.58],
  2, 2, -1, [0.4, 0.46, 0.13, 0.09], 2, 2, -1, [0.4, 0.46, 0.07, 0.12], 2, 6, -1, [0.4, 0.46, 0.05, 0.04], 3, 8, 0, [-0.8, 1.25, -0.8, 0.92, -0.5, 0.88, -0.3, 0.93, 0, 0.89, 0.3, 0.93, 0.55, 0.88, 0.8, 0.93, 0.8, 1.25],
  3, 8, 0.028, [-0.3, 0.4, -0.28, 1], 3, 8, 0.028, [-0.28, 0.6, -0.2, 0.52], 3, 2, -1, [-0.3, 0.4, 0.13, 0.09], 3, 2, -1, [-0.3, 0.4, 0.07, 0.12], 3, 6, -1, [-0.3, 0.4, 0.05, 0.04], 3, 8, 0.028, [0.25, 0.32, 0.27, 1],
  3, 8, 0.028, [0.27, 0.52, 0.35, 0.44], 3, 2, -1, [0.25, 0.32, 0.13, 0.09], 3, 2, -1, [0.25, 0.32, 0.07, 0.12], 3, 6, -1, [0.25, 0.32, 0.05, 0.04],
  4, 8, 0, [-0.8, 1.25, -0.8, 0.92, -0.5, 0.88, -0.3, 0.93, 0, 0.89, 0.3, 0.93, 0.55, 0.88, 0.8, 0.93, 0.8, 1.25], 4, 8, 0.028, [-0.4, 0.34, -0.38, 1], 4, 8, 0.028, [-0.38, 0.54, -0.3, 0.46], 4, 2, -1, [-0.4, 0.34, 0.13, 0.09],
  4, 2, -1, [-0.4, 0.34, 0.07, 0.12], 4, 6, -1, [-0.4, 0.34, 0.05, 0.04], 4, 8, 0.028, [0.02, 0.46, 0.04, 1], 4, 8, 0.028, [0.04, 0.66, 0.12, 0.58], 4, 2, -1, [0.02, 0.46, 0.13, 0.09], 4, 2, -1, [0.02, 0.46, 0.07, 0.12],
  4, 6, -1, [0.02, 0.46, 0.05, 0.04], 4, 8, 0.028, [0.42, 0.36, 0.44, 1], 4, 8, 0.028, [0.44, 0.56, 0.52, 0.48], 4, 2, -1, [0.42, 0.36, 0.13, 0.09], 4, 2, -1, [0.42, 0.36, 0.07, 0.12], 4, 6, -1, [0.42, 0.36, 0.05, 0.04],
  2, 2, 0, [0.44, -0.12, 0.44, 0.05, 0.52, 0.1, 0.6, 0.03, 0.6, -0.12], 4, 2, 0, [-0.8, -0.12, -0.8, 0.06, -0.55, 0.12, -0.42, 0.02, -0.4, -0.12],
]);
// Cloudy: small white clouds, some of them over the edge
const a2Cloud = a2Drawn([
  0, 2, 0, [-0.8, 0.33, -0.69, 0.33, -0.58, 0.28, -0.38, 0.26, -0.31, 0.21, -0.36, 0.17, -0.53, 0.16, -0.73, 0.16, -0.8, 0.17],
  0, 2, 0, [0.27, 0.22, 0.31, 0.25, 0.54, 0.26, 0.59, 0.33, 0.65, 0.38, 0.8, 0.37, 0.8, 0.16, 0.44, 0.19, 0.3, 0.19],
  0, 2, 0, [-0.52, -0.26, -0.4, -0.23, -0.21, -0.24, -0.12, -0.18, -0.02, -0.16, 0.04, -0.11, 0.1, -0.17, 0.21, -0.21, 0.48, -0.22, 0.53, -0.27, 0.47, -0.31, 0.25, -0.3, 0.11, -0.33, -0.23, -0.32, -0.47, -0.31],
  0, 2, 0, [0.34, -0.54, 0.43, -0.52, 0.56, -0.51, 0.65, -0.45, 0.8, -0.45, 0.8, -0.61, 0.49, -0.61], 2, 2, 0, [0.25, -0.12, 0.4, -0.12, 0.42, 0.08, 0.3, 0.2, 0.22, 0.42, 0.12, 0.38, 0.14, 0.12],
  2, 2, 0, [-0.5, 0.72, -0.2, 0.72, -0.2, 0.62, -0.3, 0.5, -0.42, 0.55], 4, 2, 0, [0.45, -0.12, 0.42, 0.18, 0.3, 0.12, 0.14, 0.1, 0.16, -0.12], 4, 2, 0, [-0.5, -0.12, -0.4, 0.1, -0.54, 0.16, -0.64, -0.12],
  4, 2, 0, [-0.25, 0.6, 0.3, 0.6, 0.22, 0.5, 0.06, 0.48, 0, 0.4, -0.12, 0.5], 3, 2, 0, [-0.4, 0.4, 0.3, 0.4, 0.2, 0.3, 0, 0.28, -0.08, 0.2, -0.2, 0.3],
]);
// DoodleBob: a face in marker, lashes and all, with a waistband and trousers on the front
const a2Doodle = a2Drawn([
  0, 3, 0.037, [-0.4, 0.16, -0.4, 0.42], 0, 3, 0.037, [-0.25, 0.21, -0.25, 0.39], 0, 3, 0.036, [-0.08, 0.11, -0.07, 0.36], 0, 3, 0.037, [0.17, 0.16, 0.15, 0.38], 0, 3, 0.037, [0.34, 0.21, 0.39, 0.39],
  0, 3, 0.036, [0.52, 0.09, 0.54, 0.34], 0, 3, -1, [-0.27, 0.02, 0.2, 0.23], 0, 0, -1, [-0.28, 0.02, 0.12, 0.16], 0, 3, -1, [-0.26, -0.02, 0.08, 0.07], 0, 3, -1, [0.35, 0.01, 0.2, 0.25], 0, 0, -1, [0.37, 0, 0.11, 0.17],
  0, 3, -1, [0.37, 0.01, 0.07, 0.07], 0, 3, -1, [0, -0.21, 0.12, 0.09], 0, 0, -1, [0, -0.21, 0.04, 0.04],
  0, 3, 0, [-0.31, -0.54, -0.31, -0.44, -0.22, -0.34, -0.11, -0.31, 0.04, -0.35, 0.15, -0.46, 0.2, -0.58, 0.07, -0.58, -0.15, -0.55], 0, 0, -1, [-0.14, -0.43, 0.06, 0.05], 0, 0, -1, [0, -0.43, 0.05, 0.04],
  0, 3, -1, [-0.06, 0.51, 0.04, 0.04], 0, 3, -1, [-0.42, -0.27, 0.04, 0.03], 0, 3, -1, [-0.44, -0.39, 0.04, 0.03], 0, 3, -1, [0.33, -0.34, 0.04, 0.03], 0, 3, -1, [0.43, -0.43, 0.04, 0.03],
  1, 3, 0.055, [-0.7, 0.06, -0.3, 0.13, 0.1, 0.13, 0.35, 0.18, 0.52, 0.18, 0.7, 0.04], 1, 3, 0, [-0.29, 0.25, -0.19, 0.56, -0.22, 0.69, -0.13, 0.92, -0.03, 1.1, 0.1, 1.09, 0.19, 0.89, 0.26, 0.73, 0.22, 0.59, 0.28, 0.22],
  1, 0, 0, [-0.14, 0.38, 0.13, 0.36, 0.11, 0.44, -0.1, 0.46], 1, 0, 0, [-0.13, 0.58, 0.16, 0.56, 0.17, 0.66, 0.09, 0.87, 0.01, 0.96, -0.07, 0.88], 4, 3, 0.055, [-0.7, 0.05, -0.55, 0.2, -0.4, 0.12, -0.2, 0.06, 0, 0.1],
  4, 3, 0.05, [0.2, 0.05, 0.5, 0.12], 4, 3, 0.035, [0.38, 0.1, 0.36, 0.72], 4, 3, 0.04, [-0.05, 0.12, -0.12, 0.5, 0.06, 0.86], 2, 3, 0.055, [0.7, 0.05, 0.55, 0.2, 0.4, 0.12, 0.2, 0.06, 0, 0.1], 2, 3, 0.05, [-0.2, 0.05, -0.5, 0.12],
  2, 3, 0.035, [-0.38, 0.1, -0.36, 0.72], 2, 3, 0.04, [0.05, 0.12, 0.12, 0.5, -0.06, 0.86], 3, 3, 0.055, [-0.7, 0.08, -0.2, 0.14, 0.3, 0.1, 0.7, 0.08], 3, 3, -1, [-0.2, 0.5, 0.04, 0.05], 3, 3, -1, [0.25, 0.7, 0.04, 0.05],
]);
// Vivid Horizons: six clouds in the colors of the rainbow, run over the edges
const a2Horizon = a2Drawn([
  0, 4, 0, [-0.77, 0.17, -0.67, 0.24, -0.59, 0.29, -0.49, 0.31, -0.39, 0.33, -0.3, 0.28, -0.13, 0.24, -0.08, 0.2, -0.16, 0.17, -0.32, 0.17, -0.45, 0.16, -0.62, 0.14, -0.8, 0.14],
  0, 5, 0, [0.07, 0.22, 0.18, 0.28, 0.25, 0.31, 0.32, 0.38, 0.42, 0.42, 0.58, 0.43, 0.69, 0.38, 0.8, 0.33, 0.8, 0.16, 0.59, 0.23, 0.46, 0.24, 0.26, 0.19, 0.09, 0.19],
  0, 6, 0, [-0.75, -0.14, -0.64, -0.06, -0.51, -0.01, -0.44, 0.05, -0.33, 0.02, -0.24, 0.03, -0.16, 0.03, -0.12, -0.05, 0.02, -0.06, 0.04, -0.11, -0.06, -0.13, -0.23, -0.13, -0.48, -0.13, -0.74, -0.16],
  0, 7, 0, [0.23, -0.1, 0.33, -0.06, 0.42, -0.06, 0.49, -0.01, 0.59, 0, 0.71, 0.03, 0.8, -0.05, 0.8, -0.18, 0.63, -0.14, 0.5, -0.12, 0.34, -0.14, 0.25, -0.12],
  0, 8, 0, [-0.57, -0.52, -0.48, -0.5, -0.43, -0.43, -0.36, -0.39, -0.27, -0.42, -0.21, -0.45, -0.09, -0.45, 0.02, -0.48, 0.07, -0.54, 0.01, -0.56, -0.11, -0.59, -0.2, -0.56, -0.33, -0.57, -0.48, -0.56, -0.57, -0.55],
  0, 9, 0, [0.18, -0.54, 0.26, -0.47, 0.28, -0.39, 0.37, -0.35, 0.47, -0.36, 0.54, -0.34, 0.63, -0.39, 0.8, -0.48, 0.8, -0.58, 0.6, -0.55, 0.46, -0.52, 0.36, -0.55, 0.25, -0.58],
  2, 4, 0, [-0.46, 0.3, -0.4, 0.16, -0.32, 0.08, -0.26, -0.12, -0.06, -0.12, 0.02, 0.06, 0.1, 0.2, 0.02, 0.3, -0.2, 0.26], 2, 6, 0, [-0.12, 0.62, -0.02, 0.5, 0.1, 0.38, 0.16, 0.44, 0.3, 0.4, 0.44, 0.58, 0.3, 0.66, 0.1, 0.62],
  2, 8, 0, [0.3, 0.24, 0.34, 0.08, 0.4, -0.12, 0.62, -0.12, 0.64, 0.1, 0.68, 0.3, 0.5, 0.34], 4, 5, 0, [0.42, -0.12, 0.2, -0.12, 0.2, 0.1, 0.28, 0.2, 0.36, 0.1],
  4, 7, 0, [0.02, -0.12, -0.18, -0.12, -0.16, 0.16, -0.08, 0.3, 0.02, 0.14], 4, 9, 0, [-0.35, -0.12, -0.6, -0.12, -0.6, 0.12, -0.5, 0.32, -0.38, 0.2], 3, 5, 0, [-0.5, 0.42, -0.05, 0.42, -0.1, 0.32, -0.24, 0.24, -0.36, 0.32],
  3, 4, 0, [0.12, 0.6, 0.55, 0.6, 0.46, 0.5, 0.32, 0.44, 0.2, 0.5],
]);
// Ms Dot Eater: a yellow eater in a red bow between maze corners, ghosts and cherries on the sides
const a2Miss = a2Drawn([
  0, 5, 0.044, [-0.8, 0.4, -0.34, 0.42, -0.29, 0.71], 0, 5, 0.046, [-0.77, 0.54, -0.46, 0.54, -0.42, 0.72], 0, 5, 0.044, [0.29, 0.74, 0.33, 0.41, 0.8, 0.34], 0, 5, 0.046, [0.49, 0.75, 0.52, 0.51, 0.8, 0.46],
  0, 5, 0.047, [-0.8, -0.42, -0.4, -0.42, -0.35, -0.8], 0, 5, 0.047, [-0.8, -0.57, -0.49, -0.55, -0.49, -0.8], 0, 5, 0.048, [0.35, -0.79, 0.38, -0.47, 0.8, -0.47], 0, 5, 0.044, [0.49, -0.79, 0.51, -0.58, 0.8, -0.58],
  0, 8, 0, [-0.26, -0.14, -0.24, 0, -0.15, 0.08, -0.03, 0.16, 0.11, 0.2, 0.23, 0.16, 0.3, 0.1, 0.14, -0.04, 0.18, -0.09, 0.33, -0.17, 0.29, -0.25, 0.17, -0.33, 0, -0.35, -0.15, -0.31, -0.23, -0.23],
  0, 4, 0, [-0.33, 0.09, -0.25, 0.11, -0.17, 0.09, -0.12, 0.12, -0.13, 0.2, -0.09, 0.24, -0.04, 0.21, 0.03, 0.08, -0.05, 0.05, -0.14, 0.03, -0.21, -0.05, -0.26, -0.07, -0.29, 0], 0, 6, -1, [0.06, 0.47, 0.06, 0.06],
  0, 6, -1, [-0.46, -0.04, 0.06, 0.06], 0, 6, -1, [0.46, -0.03, 0.07, 0.08], 0, 6, -1, [-0.03, -0.56, 0.08, 0.08], 1, 5, 0.04, [-0.7, 0.15, -0.36, 0.14, -0.32, -0.12], 1, 5, 0.036, [-0.7, 0.02, -0.5, 0.02],
  1, 5, 0.045, [-0.6, 0.42, -0.56, 0.94, -0.28, 0.96], 1, 6, -1, [-0.44, 0.58, 0.07, 0.06], 1, 5, 0.04, [0.7, 0.15, 0.36, 0.14, 0.32, -0.12], 1, 5, 0.036, [0.7, 0.02, 0.5, 0.02], 1, 5, 0.045, [0.6, 0.42, 0.56, 0.94, 0.28, 0.96],
  1, 6, -1, [0.44, 0.58, 0.07, 0.06], 2, 5, 0.04, [-0.7, 0.15, -0.36, 0.14, -0.32, -0.12], 2, 5, 0.036, [-0.7, 0.02, -0.5, 0.02], 2, 5, 0.045, [-0.6, 0.42, -0.56, 0.94, -0.28, 0.96], 2, 6, -1, [-0.44, 0.58, 0.07, 0.06],
  2, 5, 0.04, [0.7, 0.15, 0.36, 0.14, 0.32, -0.12], 2, 5, 0.036, [0.7, 0.02, 0.5, 0.02], 2, 5, 0.045, [0.6, 0.42, 0.56, 0.94, 0.28, 0.96], 2, 6, -1, [0.44, 0.58, 0.07, 0.06], 3, 5, 0.04, [-0.7, 0.15, -0.36, 0.14, -0.32, -0.12],
  3, 5, 0.036, [-0.7, 0.02, -0.5, 0.02], 3, 5, 0.045, [-0.6, 0.42, -0.56, 0.94, -0.28, 0.96], 3, 6, -1, [-0.44, 0.58, 0.07, 0.06], 3, 5, 0.04, [0.7, 0.15, 0.36, 0.14, 0.32, -0.12], 3, 5, 0.036, [0.7, 0.02, 0.5, 0.02],
  3, 5, 0.045, [0.6, 0.42, 0.56, 0.94, 0.28, 0.96], 3, 6, -1, [0.44, 0.58, 0.07, 0.06], 4, 5, 0.04, [-0.7, 0.15, -0.36, 0.14, -0.32, -0.12], 4, 5, 0.036, [-0.7, 0.02, -0.5, 0.02], 4, 5, 0.045, [-0.6, 0.42, -0.56, 0.94, -0.28, 0.96],
  4, 6, -1, [-0.44, 0.58, 0.07, 0.06], 4, 5, 0.04, [0.7, 0.15, 0.36, 0.14, 0.32, -0.12], 4, 5, 0.036, [0.7, 0.02, 0.5, 0.02], 4, 5, 0.045, [0.6, 0.42, 0.56, 0.94, 0.28, 0.96], 4, 6, -1, [0.44, 0.58, 0.07, 0.06],
  1, 9, 0, [-0.3, 0.85, -0.31, 0.48, -0.24, 0.32, -0.1, 0.24, 0.1, 0.24, 0.24, 0.32, 0.31, 0.48, 0.3, 0.85, 0.2, 0.74, 0.1, 0.85, 0, 0.74, -0.1, 0.85, -0.2, 0.74], 1, 6, -1, [-0.12, 0.47, 0.07, 0.07],
  1, 3, -1, [-0.12, 0.47, 0.04, 0.04], 1, 6, -1, [0.12, 0.47, 0.07, 0.07], 1, 3, -1, [0.12, 0.47, 0.04, 0.04],
  2, 11, 0, [-0.3, 0.85, -0.31, 0.48, -0.24, 0.32, -0.1, 0.24, 0.1, 0.24, 0.24, 0.32, 0.31, 0.48, 0.3, 0.85, 0.2, 0.74, 0.1, 0.85, 0, 0.74, -0.1, 0.85, -0.2, 0.74], 2, 6, -1, [-0.12, 0.47, 0.07, 0.07],
  2, 3, -1, [-0.12, 0.47, 0.04, 0.04], 2, 6, -1, [0.12, 0.47, 0.07, 0.07], 2, 3, -1, [0.12, 0.47, 0.04, 0.04],
  3, 12, 0, [-0.42, 0.92, -0.42, 0.5, -0.32, 0.3, -0.14, 0.2, 0.14, 0.2, 0.32, 0.3, 0.42, 0.5, 0.42, 0.92, 0.28, 0.82, 0.14, 0.92, 0, 0.82, -0.14, 0.92, -0.28, 0.82], 3, 6, -1, [-0.16, 0.42, 0.1, 0.07],
  3, 6, -1, [0.16, 0.42, 0.1, 0.07], 3, 6, 0.035, [-0.26, 0.7, -0.13, 0.62, 0, 0.68, 0.13, 0.6, 0.26, 0.68], 4, 10, 0.04, [-0.14, 0.24, 0.14, 0.6], 4, 10, 0.04, [0, 0.42, -0.14, 0.58], 4, 4, -1, [-0.16, 0.7, 0.11, 0.1],
  4, 4, -1, [0.16, 0.72, 0.11, 0.1],
]);
// Mr. Dot Eater: the same maze round a yellow eater with his mouth to the left
const a2Mister = a2Drawn([
  0, 5, 0.047, [-0.8, 0.34, -0.33, 0.36, -0.23, 0.74], 0, 5, 0.044, [-0.8, 0.51, -0.45, 0.51, -0.38, 0.74], 0, 5, 0.046, [0.3, 0.75, 0.36, 0.37, 0.8, 0.34], 0, 5, 0.044, [0.45, 0.75, 0.49, 0.48, 0.8, 0.44],
  0, 5, 0.047, [-0.8, -0.3, -0.36, -0.31, -0.29, -0.78], 0, 5, 0.047, [-0.8, -0.46, -0.48, -0.45, -0.45, -0.79], 0, 5, 0.044, [0.24, -0.77, 0.28, -0.42, 0.8, -0.38], 0, 5, 0.042, [0.38, -0.77, 0.42, -0.53, 0.8, -0.51],
  0, 8, 0, [-0.32, 0.13, -0.26, 0.2, -0.14, 0.27, -0.01, 0.29, 0.13, 0.25, 0.24, 0.16, 0.29, 0.03, 0.26, -0.11, 0.18, -0.22, 0.05, -0.28, -0.09, -0.27, -0.22, -0.22, -0.29, -0.18, -0.23, -0.12, -0.12, -0.02, -0.17, 0.03, -0.25, 0.09],
  0, 6, -1, [0.04, 0.42, 0.06, 0.08], 0, 6, -1, [-0.46, -0.02, 0.06, 0.07], 0, 6, -1, [0.42, 0, 0.07, 0.07], 0, 6, -1, [0.03, -0.49, 0.07, 0.06], 1, 5, 0.04, [-0.7, 0.15, -0.36, 0.14, -0.32, -0.12],
  1, 5, 0.036, [-0.7, 0.02, -0.5, 0.02], 1, 5, 0.045, [-0.6, 0.42, -0.56, 0.94, -0.28, 0.96], 1, 6, -1, [-0.44, 0.58, 0.07, 0.06], 1, 5, 0.04, [0.7, 0.15, 0.36, 0.14, 0.32, -0.12], 1, 5, 0.036, [0.7, 0.02, 0.5, 0.02],
  1, 5, 0.045, [0.6, 0.42, 0.56, 0.94, 0.28, 0.96], 1, 6, -1, [0.44, 0.58, 0.07, 0.06], 2, 5, 0.04, [-0.7, 0.15, -0.36, 0.14, -0.32, -0.12], 2, 5, 0.036, [-0.7, 0.02, -0.5, 0.02], 2, 5, 0.045, [-0.6, 0.42, -0.56, 0.94, -0.28, 0.96],
  2, 6, -1, [-0.44, 0.58, 0.07, 0.06], 2, 5, 0.04, [0.7, 0.15, 0.36, 0.14, 0.32, -0.12], 2, 5, 0.036, [0.7, 0.02, 0.5, 0.02], 2, 5, 0.045, [0.6, 0.42, 0.56, 0.94, 0.28, 0.96], 2, 6, -1, [0.44, 0.58, 0.07, 0.06],
  3, 5, 0.04, [-0.7, 0.15, -0.36, 0.14, -0.32, -0.12], 3, 5, 0.036, [-0.7, 0.02, -0.5, 0.02], 3, 5, 0.045, [-0.6, 0.42, -0.56, 0.94, -0.28, 0.96], 3, 6, -1, [-0.44, 0.58, 0.07, 0.06],
  3, 5, 0.04, [0.7, 0.15, 0.36, 0.14, 0.32, -0.12], 3, 5, 0.036, [0.7, 0.02, 0.5, 0.02], 3, 5, 0.045, [0.6, 0.42, 0.56, 0.94, 0.28, 0.96], 3, 6, -1, [0.44, 0.58, 0.07, 0.06], 4, 5, 0.04, [-0.7, 0.15, -0.36, 0.14, -0.32, -0.12],
  4, 5, 0.036, [-0.7, 0.02, -0.5, 0.02], 4, 5, 0.045, [-0.6, 0.42, -0.56, 0.94, -0.28, 0.96], 4, 6, -1, [-0.44, 0.58, 0.07, 0.06], 4, 5, 0.04, [0.7, 0.15, 0.36, 0.14, 0.32, -0.12], 4, 5, 0.036, [0.7, 0.02, 0.5, 0.02],
  4, 5, 0.045, [0.6, 0.42, 0.56, 0.94, 0.28, 0.96], 4, 6, -1, [0.44, 0.58, 0.07, 0.06], 1, 10, 0.04, [-0.14, 0.24, 0.14, 0.6], 1, 10, 0.04, [0, 0.42, -0.14, 0.58], 1, 4, -1, [-0.16, 0.7, 0.11, 0.1],
  1, 4, -1, [0.16, 0.72, 0.11, 0.1], 2, 9, 0, [-0.3, 0.85, -0.31, 0.48, -0.24, 0.32, -0.1, 0.24, 0.1, 0.24, 0.24, 0.32, 0.31, 0.48, 0.3, 0.85, 0.2, 0.74, 0.1, 0.85, 0, 0.74, -0.1, 0.85, -0.2, 0.74],
  2, 6, -1, [-0.12, 0.47, 0.07, 0.07], 2, 3, -1, [-0.12, 0.47, 0.04, 0.04], 2, 6, -1, [0.12, 0.47, 0.07, 0.07], 2, 3, -1, [0.12, 0.47, 0.04, 0.04],
  3, 12, 0, [-0.42, 0.92, -0.42, 0.5, -0.32, 0.3, -0.14, 0.2, 0.14, 0.2, 0.32, 0.3, 0.42, 0.5, 0.42, 0.92, 0.28, 0.82, 0.14, 0.92, 0, 0.82, -0.14, 0.92, -0.28, 0.82], 3, 6, -1, [-0.16, 0.42, 0.1, 0.07],
  3, 6, -1, [0.16, 0.42, 0.1, 0.07], 3, 6, 0.035, [-0.26, 0.7, -0.13, 0.62, 0, 0.68, 0.13, 0.6, 0.26, 0.68],
  4, 11, 0, [-0.3, 0.85, -0.31, 0.48, -0.24, 0.32, -0.1, 0.24, 0.1, 0.24, 0.24, 0.32, 0.31, 0.48, 0.3, 0.85, 0.2, 0.74, 0.1, 0.85, 0, 0.74, -0.1, 0.85, -0.2, 0.74], 4, 6, -1, [-0.12, 0.47, 0.07, 0.07],
  4, 3, -1, [-0.12, 0.47, 0.04, 0.04], 4, 6, -1, [0.12, 0.47, 0.07, 0.07], 4, 3, -1, [0.12, 0.47, 0.04, 0.04],
]);
// Cherry Bonus: a pair of cherries, a frightened ghost on the front and an eater on either side
const a2Cherry = a2Drawn([
  0, 10, 0.067, [-0.2, 0.39, 0.12, -0.09], 0, 10, 0.059, [-0.09, 0.14, -0.26, -0.07], 0, 4, -1, [-0.27, -0.3, 0.15, 0.12], 0, 4, -1, [0.2, -0.31, 0.15, 0.12],
  1, 12, 0, [-0.42, 0.92, -0.42, 0.5, -0.32, 0.3, -0.14, 0.2, 0.14, 0.2, 0.32, 0.3, 0.42, 0.5, 0.42, 0.92, 0.28, 0.82, 0.14, 0.92, 0, 0.82, -0.14, 0.92, -0.28, 0.82], 1, 6, -1, [-0.16, 0.42, 0.1, 0.07],
  1, 6, -1, [0.16, 0.42, 0.1, 0.07], 1, 6, 0.035, [-0.26, 0.7, -0.13, 0.62, 0, 0.68, 0.13, 0.6, 0.26, 0.68],
  2, 8, 0, [0.24, 0.26, 0.32, 0.36, 0.05, 0.55, 0.34, 0.72, 0.24, 0.84, 0, 0.88, -0.22, 0.82, -0.33, 0.66, -0.34, 0.44, -0.22, 0.28, 0, 0.2], 2, 4, 0, [-0.44, 0.3, -0.24, 0.28, -0.12, 0.14, -0.02, 0.34, -0.22, 0.38, -0.34, 0.5],
  3, 9, 0, [-0.3, 0.85, -0.31, 0.48, -0.24, 0.32, -0.1, 0.24, 0.1, 0.24, 0.24, 0.32, 0.31, 0.48, 0.3, 0.85, 0.2, 0.74, 0.1, 0.85, 0, 0.74, -0.1, 0.85, -0.2, 0.74], 3, 6, -1, [-0.12, 0.47, 0.07, 0.07],
  3, 3, -1, [-0.12, 0.47, 0.04, 0.04], 3, 6, -1, [0.12, 0.47, 0.07, 0.07], 3, 3, -1, [0.12, 0.47, 0.04, 0.04],
  4, 8, 0, [0.24, 0.26, 0.32, 0.36, 0.05, 0.55, 0.34, 0.72, 0.24, 0.84, 0, 0.88, -0.22, 0.82, -0.33, 0.66, -0.34, 0.44, -0.22, 0.28, 0, 0.2],
]);
// Vivid Bouquet: six balloons against clouds, their strings gathered on the front
const a2Balloons = a2Drawn([
  1, 10, 0, [-0.53, 0.64, -0.38, 0.57, -0.31, 0.45, -0.26, 0.32, -0.15, 0.36, -0.06, 0.46, -0.02, 0.54, 0.22, 0.54, 0.39, 0.52, 0.34, 0.61, 0.13, 0.62, -0.04, 0.65, -0.2, 0.7, -0.4, 0.69],
  1, 10, 0, [-0.42, 0.94, -0.32, 0.86, -0.25, 0.8, -0.18, 0.87, -0.08, 0.92, -0.09, 0.96, -0.29, 0.96], 1, 10, 0, [-0.03, 0.93, 0.12, 0.86, 0.21, 0.78, 0.26, 0.85, 0.38, 0.9, 0.31, 0.95, 0.12, 0.96],
  0, 2, 0, [-0.49, 0.34, -0.43, 0.39, -0.3, 0.37, -0.17, 0.39, -0.11, 0.32, -0.07, 0.22, -0.29, 0.22, -0.4, 0.18, -0.8, 0.17, -0.8, 0.25, -0.51, 0.24],
  0, 2, 0, [0.2, 0.25, 0.37, 0.27, 0.48, 0.31, 0.55, 0.45, 0.64, 0.56, 0.8, 0.56, 0.8, 0.22, 0.48, 0.19, 0.2, 0.19], 0, 2, 0, [-0.8, 0.06, -0.5, 0.08, -0.42, 0.02, -0.37, -0.02, -0.15, -0.04, -0.15, -0.1, -0.38, -0.12, -0.8, -0.11],
  0, 2, 0, [0.4, -0.12, 0.53, -0.08, 0.8, -0.01, 0.79, -0.13, 0.49, -0.15], 0, 2, 0, [-0.8, -0.27, -0.57, -0.25, -0.5, -0.3, -0.42, -0.39, -0.44, -0.44, -0.55, -0.42, -0.78, -0.43],
  0, 2, 0, [0.21, -0.35, 0.36, -0.28, 0.52, -0.33, 0.79, -0.32, 0.78, -0.51, 0.47, -0.48, 0.16, -0.52], 0, 3, 0.027, [-0.16, -0.44, -0.13, -0.67], 0, 3, 0.027, [0, -0.27, 0.01, -0.67], 0, 3, 0.026, [0.17, -0.48, 0.1, -0.67],
  0, 4, -1, [0.06, 0.24, 0.16, 0.16], 0, 2, 0.032, [-0.02, 0.23, 0.01, 0.31], 0, 5, -1, [-0.14, 0.09, 0.15, 0.16], 0, 2, 0.031, [-0.22, 0.07, -0.18, 0.16],
  0, 6, 0, [0.11, 0.05, 0.18, 0.11, 0.33, 0.11, 0.39, 0.05, 0.24, -0.1, 0.21, -0.11], 0, 6, -1, [0.25, 0.11, 0.15, 0.15], 0, 2, 0.03, [0.18, 0.1, 0.21, 0.17], 0, 7, -1, [0.07, -0.1, 0.15, 0.15],
  0, 2, 0.03, [-0.01, -0.12, 0.02, -0.04], 0, 8, 0, [-0.31, -0.31, -0.24, -0.25, -0.09, -0.24, -0.02, -0.3, -0.13, -0.46, -0.16, -0.46], 0, 8, -1, [-0.16, -0.24, 0.16, 0.15], 0, 2, 0.031, [-0.24, -0.26, -0.21, -0.18],
  0, 9, 0, [0.03, -0.3, 0.09, -0.24, 0.25, -0.24, 0.32, -0.3, 0.18, -0.49, 0.15, -0.49], 0, 9, -1, [0.17, -0.24, 0.16, 0.16], 0, 2, 0.032, [0.09, -0.25, 0.13, -0.17], 1, 3, 0.041, [-0.14, -0.09, -0.08, 0.18, 0.02, 0.37],
  1, 3, 0.041, [0.01, -0.09, 0.02, 0.37], 1, 3, 0.041, [0.11, -0.1, 0.06, 0.22, 0.02, 0.37], 1, 3, 0.04, [0.02, 0.37, 0.03, 0.69], 2, 10, 0, [-0.6, 0.36, -0.1, 0.36, -0.2, 0.26, -0.32, 0.16, -0.44, 0.26],
  2, 10, 0, [0, 0.62, 0.52, 0.62, 0.42, 0.52, 0.28, 0.44, 0.14, 0.54], 2, 10, 0, [-0.5, 0.88, -0.08, 0.88, -0.18, 0.8, -0.3, 0.74, -0.4, 0.8], 2, 2, 0, [0.1, 0.22, 0.5, 0.22, 0.4, 0.14, 0.3, 0.08, 0.2, 0.14],
  4, 10, 0, [-0.6, 0.36, -0.1, 0.36, -0.2, 0.26, -0.32, 0.16, -0.44, 0.26], 4, 10, 0, [0, 0.62, 0.52, 0.62, 0.42, 0.52, 0.28, 0.44, 0.14, 0.54], 4, 10, 0, [-0.5, 0.88, -0.08, 0.88, -0.18, 0.8, -0.3, 0.74, -0.4, 0.8],
  4, 2, 0, [0.1, 0.22, 0.5, 0.22, 0.4, 0.14, 0.3, 0.08, 0.2, 0.14], 3, 10, 0, [-0.55, 0.5, 0.2, 0.5, 0.05, 0.4, -0.1, 0.3, -0.28, 0.36], 3, 10, 0, [-0.1, 0.82, 0.5, 0.82, 0.36, 0.72, 0.2, 0.68],
]);
// Mono Bouquet: black and grey balloons with a red one in their midst
const a2Mono = a2Drawn([
  0, 2, 0, [-0.35, 0.31, -0.24, 0.37, -0.17, 0.44, -0.03, 0.48, 0.09, 0.44, 0.21, 0.39, 0.28, 0.33, 0.49, 0.31, 0.44, 0.25, 0.09, 0.23, -0.2, 0.24],
  0, 2, 0, [-0.8, -0.02, -0.66, 0.02, -0.52, -0.02, -0.41, -0.11, -0.19, -0.15, -0.41, -0.2, -0.8, -0.25],
  0, 2, 0, [-0.45, -0.51, -0.26, -0.46, -0.04, -0.41, 0.19, -0.48, 0.36, -0.48, 0.51, -0.51, 0.45, -0.58, 0.11, -0.57, -0.17, -0.55, -0.4, -0.57], 0, 3, 0.029, [0.05, -0.28, 0.05, -0.43, 0.03, -0.58, 0.06, -0.8],
  0, 3, 0.026, [-0.19, -0.45, -0.19, -0.56, -0.13, -0.72], 0, 3, 0.026, [-0.08, -0.42, 0.03, -0.55], 0, 3, 0.026, [0.24, -0.44, 0.13, -0.55, 0.06, -0.62], 0, 3, 0.026, [0.32, -0.44, 0.28, -0.57, 0.28, -0.75],
  0, 3, 0.029, [0.3, -0.06, 0.27, -0.17], 0, 6, -1, [0.1, 0.22, 0.18, 0.16], 0, 2, 0.032, [0.03, 0.19, 0.05, 0.31], 0, 3, 0, [-0.32, 0.01, -0.25, 0.08, -0.08, 0.1, 0, 0.05, -0.18, -0.11, -0.2, -0.12],
  0, 3, -1, [-0.17, 0.09, 0.17, 0.15], 0, 4, -1, [-0.17, 0.09, 0.14, 0.12], 0, 2, 0.028, [-0.25, 0.07, -0.23, 0.15], 0, 3, 0, [0.19, 0.02, 0.26, 0.08, 0.43, 0.1, 0.51, 0.05, 0.31, -0.07, 0.29, -0.08],
  0, 3, -1, [0.34, 0.09, 0.17, 0.15], 0, 4, -1, [0.34, 0.09, 0.14, 0.12], 0, 2, 0.028, [0.26, 0.07, 0.28, 0.15], 0, 3, 0, [-0.34, -0.4, -0.28, -0.33, -0.11, -0.31, -0.03, -0.36, -0.17, -0.47, -0.19, -0.47],
  0, 3, -1, [-0.19, -0.32, 0.16, 0.14], 0, 4, -1, [-0.19, -0.32, 0.14, 0.11], 0, 2, 0.027, [-0.28, -0.34, -0.26, -0.27], 0, 3, 0, [0.13, -0.39, 0.2, -0.32, 0.36, -0.31, 0.44, -0.35, 0.31, -0.46, 0.28, -0.46],
  0, 3, -1, [0.28, -0.32, 0.16, 0.14], 0, 4, -1, [0.28, -0.32, 0.14, 0.11], 0, 2, 0.027, [0.2, -0.33, 0.22, -0.26], 0, 5, 0, [-0.1, -0.18, -0.04, -0.12, 0.11, -0.1, 0.19, -0.15, 0.06, -0.29, 0.03, -0.3],
  0, 5, -1, [0.03, -0.11, 0.15, 0.13], 0, 2, 0.026, [-0.01, -0.12, 0.02, -0.05], 1, 3, 0.045, [0.03, -0.12, 0.02, 0.3, 0.05, 0.5], 1, 3, 0.032, [-0.15, -0.12, -0.08, 0.04, 0.04, 0.09, 0.18, 0.05, 0.24, -0.12],
  2, 10, 0, [-0.5, 0.3, -0.1, 0.3, -0.08, 0.2, -0.22, 0.1, -0.34, 0.04, -0.44, 0.16], 2, 10, 0, [-0.12, 0.62, 0.34, 0.62, 0.26, 0.5, 0.12, 0.4, 0.02, 0.46], 2, 10, 0, [0.2, 0.28, 0.58, 0.28, 0.52, 0.18, 0.36, 0.1],
  2, 10, 0, [-0.6, 0.82, -0.26, 0.82, -0.34, 0.7, -0.46, 0.64], 4, 10, 0, [-0.5, 0.3, -0.1, 0.3, -0.08, 0.2, -0.22, 0.1, -0.34, 0.04, -0.44, 0.16], 4, 10, 0, [-0.12, 0.62, 0.34, 0.62, 0.26, 0.5, 0.12, 0.4, 0.02, 0.46],
  4, 10, 0, [0.2, 0.28, 0.58, 0.28, 0.52, 0.18, 0.36, 0.1], 4, 10, 0, [-0.6, 0.82, -0.26, 0.82, -0.34, 0.7, -0.46, 0.64], 3, 10, 0, [-0.4, 0.44, 0.2, 0.44, 0.06, 0.32, -0.1, 0.24, -0.26, 0.34],
  1, 10, 0, [-0.5, 0.62, -0.24, 0.56, -0.1, 0.6, 0.35, 0.68, 0.1, 0.72, -0.3, 0.72],
]);
// 🙁: a clown in tears, his mouth turned down
const a2Frown = a2Drawn([
  0, 3, 0.026, [-0.55, 0.42, -0.41, 0.43, -0.25, 0.48], 0, 3, 0.032, [0.13, 0.48, 0.19, 0.44, 0.32, 0.43, 0.49, 0.43], 0, 3, -1, [-0.24, 0.16, 0.08, 0.09], 0, 3, 0.028, [-0.24, 0.16, -0.22, 0.39],
  0, 3, 0.028, [-0.24, 0.16, -0.08, 0.26], 0, 3, 0.028, [-0.24, 0.16, -0.07, 0.06], 0, 3, 0.028, [-0.24, 0.16, -0.25, -0.01], 0, 3, 0.028, [-0.24, 0.16, -0.4, 0.08], 0, 3, 0.028, [-0.24, 0.16, -0.39, 0.26],
  0, 3, -1, [0.19, 0.17, 0.09, 0.09], 0, 3, 0.029, [0.19, 0.17, 0.15, 0.37], 0, 3, 0.029, [0.19, 0.17, 0.31, 0.29], 0, 3, 0.029, [0.19, 0.17, 0.34, 0.07], 0, 3, 0.029, [0.19, 0.17, 0.19, -0.02],
  0, 3, 0.029, [0.19, 0.17, 0.07, 0.06], 0, 3, 0.029, [0.19, 0.17, 0.05, 0.28], 0, 10, 0, [-0.36, -0.03, -0.41, -0.13, -0.4, -0.2, -0.34, -0.22, -0.28, -0.19, -0.31, -0.1],
  0, 10, 0, [0.36, 0.02, 0.41, -0.06, 0.49, -0.18, 0.43, -0.24, 0.36, -0.25, 0.33, -0.19, 0.33, -0.07], 0, 4, -1, [0.03, -0.14, 0.14, 0.11], 0, 2, 0.026, [-0.06, -0.09, -0.07, -0.14],
  0, 4, 0, [-0.36, -0.49, -0.33, -0.41, -0.21, -0.36, -0.03, -0.33, 0.19, -0.32, 0.34, -0.36, 0.48, -0.41, 0.49, -0.49, 0.4, -0.52, 0.21, -0.48, 0, -0.47, -0.16, -0.48, -0.27, -0.52, -0.34, -0.51],
  0, 3, 0.031, [-0.23, -0.44, -0.04, -0.41, 0.17, -0.4, 0.34, -0.44],
]);
// 🙂: the same clown laughing
const a2Smile = a2Drawn([
  0, 3, 0.03, [-0.45, 0.47, -0.29, 0.5, -0.11, 0.46], 0, 3, 0.029, [0.23, 0.45, 0.38, 0.45, 0.52, 0.39], 0, 3, -1, [-0.16, 0.19, 0.06, 0.06], 0, 3, 0.028, [-0.16, 0.19, -0.15, 0.4], 0, 3, 0.028, [-0.16, 0.19, -0.03, 0.26],
  0, 3, 0.028, [-0.16, 0.19, -0.02, 0.11], 0, 3, 0.028, [-0.16, 0.19, -0.16, 0], 0, 3, 0.028, [-0.16, 0.19, -0.27, 0.13], 0, 3, 0.028, [-0.16, 0.19, -0.29, 0.28], 0, 3, -1, [0.25, 0.21, 0.06, 0.06],
  0, 3, 0.028, [0.25, 0.21, 0.23, 0.36], 0, 3, 0.028, [0.25, 0.21, 0.35, 0.27], 0, 3, 0.028, [0.25, 0.21, 0.34, 0.13], 0, 3, 0.028, [0.25, 0.21, 0.21, 0.02], 0, 3, 0.028, [0.25, 0.21, 0.13, 0.13],
  0, 3, 0.028, [0.25, 0.21, 0.13, 0.29], 0, 4, -1, [0.03, -0.12, 0.14, 0.11], 0, 2, 0.026, [-0.01, -0.12, 0.02, -0.06], 0, 4, -1, [-0.38, -0.28, 0.09, 0.08], 0, 4, -1, [0.34, -0.25, 0.08, 0.08],
  0, 4, 0, [-0.36, -0.32, -0.25, -0.33, 0.08, -0.31, 0.34, -0.24, 0.34, -0.34, 0.26, -0.4, 0.18, -0.47, 0.05, -0.5, -0.1, -0.48, -0.26, -0.4],
  0, 3, 0, [-0.24, -0.38, -0.02, -0.36, 0.23, -0.33, 0.18, -0.42, 0.04, -0.47, -0.1, -0.45],
]);

// The pictures are painted on a key whose top may be a slab of its own: `lid` is where that starts (0 for none) and `lip` how far it stands out; `fleck` is the color of glitter in it.
const a2Blank = (draw, lid = 0, lip = 0, fleck = 0) => (x, y, z) => {
  begin();
  const d = cap(x, y, z, 0.7, 0.09, 0.04, 1.14);
  add(d, 0);
  if (lip) add(smax(d - lip, lid - z, 0.05), 1);
  if (dist() < 0.05) { const f = a2Key(x, y, z, 0.7, 1.14); if (f === 0 || (lid && !lip && z > lid)) { paint(-1, 1); if (fleck) paint(0.76 - noise(x * 26, y * 26, z * 26, 3), fleck); } draw(f, a2U(), a2V()); }
  return dist();
};
// Clown keys: rows of dots round the foot in the order of the rainbow, turning over at every other corner.
const a2Clown = (draw) => a2Blank((f, u, v) => {
  if (f === 0) return draw(f, u, v);
  const s = f & 1 ? u : -u, i = round((s + 0.1 * v + 0.05) / 0.215 + 2.5), j = round((v - 0.44) / 0.225);
  if (i >= 0 && i < 6 && j >= 0 && j < 3) paint(hypot(s + 0.1 * v + 0.05 - (i - 2.5) * 0.215, v - 0.44 - j * 0.225) - 0.075, [4, 5, 6, 7, 8, 9][i]);
}, 0.86, 0.04);
// Monoscape: a night sky that pales in torn bands towards the front.
const a2Bands = a2Blank((f, u, v) => {
  if (f !== 0) return;
  const w = v + 0.1 * (noise(u * 5, v * 5, 1, 4) - 0.5) + 0.04 * (noise(u * 14, v * 14, 2, 6) - 0.5);
  paint(-1, w > 0.4 ? 3 : w > 0.22 ? 4 : w > 0.02 ? 5 : w > -0.2 ? 6 : 2);
  paint(hypot(u - 0.5, v + 0.58) - 0.05, 3);
});
const a2At = (n) => (name, at) => at === n;

model('72b22b59', 'Save Caps', 'Blanks', 'body top swirl ink p1 p2 p3 p4 p5 p6 p7 p8 p9', { top: 'body', swirl: 'top', ink: 'body', p1: 'swirl', p2: 'swirl', p3: 'swirl', p4: 'swirl', p5: 'swirl', p6: 'swirl', p7: 'swirl', p8: 'swirl', p9: 'swirl' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.09, 0.04, 1.14), 0);
  if (dist() < 0.06 && z > 0.72) {
    const f = rect(x, y - 0.03, 0.75, 0.75, 0.16);
    if (z > 0.98) paint(f, 1);
    if (z > 0.98 && f < -0.09) {
      const a = noise(x * 1.7 + 3, y * 1.7, 1, 5), b = noise(x * 2.1, y * 2.1 + 5, 2, 8), t = sin((x * 1.1 - y * 0.5 + 0.7 * a) * 6.5 + 2 * b);
      if (abs(t) < 0.5 * b + 0.1) paint(-1, 2);
    }
  }
  return dist();
}, { step: 0.75, shapes: {
  pink: { map: a2Blank(a2Pink, 0.86), of: a2At(1) },
  blue: { map: a2Blank(a2Blue, 0.86), of: a2At(2) },
  smoke: { map: a2Blank(a2Smoke, 0, 0, 5), of: a2At(5) },
  lava: { map: a2Blank(a2Lava, 0, 0, 5), of: a2At(6) },
  skull: { map: a2Blank(a2Skull), of: a2At(8) },
  eat: { map: a2Blank(a2Eat, 0.93, 0.02), of: a2At(10) },
  bands: { map: a2Bands, of: a2At(11) },
  heart: { map: a2Blank(a2Heart), of: a2At(12) },
  east: { map: a2Blank(a2East, 0.88, 0.04), of: a2At(13) },
  rings: { map: a2Blank(a2Rings, 0, 0, 9), of: a2At(14) },
  pad: { map: a2Blank(a2Pad, 0.84), of: a2At(15) },
  sun: { map: a2Blank(a2Sun), of: a2At(16) },
  cloud: { map: a2Blank(a2Cloud), of: a2At(17) },
  doodle: { map: a2Blank(a2Doodle), of: a2At(18) },
  horizon: { map: a2Blank(a2Horizon), of: a2At(19) },
  miss: { map: a2Blank(a2Miss), of: a2At(20) },
  mister: { map: a2Blank(a2Mister), of: a2At(21) },
  cherry: { map: a2Blank(a2Cherry), of: a2At(22) },
  balloons: { map: a2Blank(a2Balloons), of: a2At(23) },
  mono: { map: a2Blank(a2Mono), of: a2At(24) },
  frown: { map: a2Clown(a2Frown), of: a2At(25) },
  smile: { map: a2Clown(a2Smile), of: a2At(26) },
} });

// --- Text Styles: misc ------------------------------------------------------------------------------
// A low square frame with a pad of cloth set in it, stitched all over with the old wave pattern of nested arcs.

// Three have a picture sewn on instead of the fans: a flower of six looped petals, sprigs of lavender knots, and a cherry tree in a pot.
const b7Knots = (x, y, list, r, m) => { for (let i = 0; i < list.length; i += 3) { const d = hypot(x - list[i], y - list[i + 1]) - r; if (d < 0.05) raise(d, 0.05, m + list[i + 2], 0.05); } };
const b7Thread = (x, y, list, w, m) => { let d = 9; for (let i = 0; i < list.length - 2; i += 2) d = min(d, line(x, y, list[i], list[i + 1], list[i + 2], list[i + 3], w)); if (d < 0.05) raise(d, 0.035, m, 0.04); };
const b7Petals = [105, 38, 150, -34, -132, -78].map((a) => [cos(a * PI / 180), sin(a * PI / 180)]);
const b7Lavender = [-0.4, 0.6, -0.48, 0.18, -0.06, 0.5, -0.17, 0.13, -0.17, -0.24, 0.24, -0.17];
const b7Bloom = [-0.43, 0.42, 1, -0.33, 0.35, 2, -0.23, 0.46, 1, -0.11, 0.53, 2, -0.08, 0.38, 1, 0.04, 0.42, 2, -0.31, 0.22, 2, -0.46, 0.14, 1, 0.21, 0.38, 1, 0.32, 0.48, 2, 0.4, 0.37, 1, 0.33, 0.14, 1, 0.45, 0.17, 2, 0.52, 0.04, 1, 0.41, 0.04, 2, 0.3, -0.05, 1, 0.6, -0.05, 1];
const b7Sewn = {
  flower: (x, y) => {
    for (const [c, k] of b7Petals) {
      const p = x * c + (y - 0.06) * k, q = (y - 0.06) * c - x * k, d = disc(p - 0.27, q, 0.23, 0.085);
      if (d < 0.05) { raise(d, 0.035, 3, 0.04); if (material() === 3) paint(disc(p - 0.3, q, 0.14, 0.032), 4); }
    }
    b7Knots(x, y, [0, 0.06, 0], 0.085, 5);
  },
  lavender: (x, y) => {
    b7Thread(x, y, [0.05, 0.12, 0.3, 0.2, 0.48, 0.12, 0.46, -0.05, 0.32, -0.04], 0.035, 5);
    b7Thread(x, y, [0.1, 0.42, 0.36, 0.46, 0.54, 0.32], 0.035, 5);
    for (let i = 0; i < 12; i += 2) {
      const a = b7Lavender[i], b = b7Lavender[i + 1];
      if (abs(x - a) + abs(y - b) < 0.4) b7Knots(x, y, [a - 0.09, b + 0.09, 0, a + 0.03, b + 0.07, 1, a - 0.05, b - 0.04, 1, a + 0.09, b - 0.06, 0], 0.075, 3);
    }
  },
  cherry: (x, y) => {
    b7Thread(x, y, [-0.18, -0.26, -0.25, -0.05, -0.15, 0.08, -0.01, 0.09, 0.17, 0.03, 0.34, 0.09], 0.06, 3);
    b7Thread(x, y, [-0.43, 0.14, -0.28, 0.14, -0.15, 0.07, -0.03, 0.28], 0.045, 3);
    b7Thread(x, y, [0.02, 0.09, 0.12, 0.18, 0.27, 0.32], 0.045, 3);
    raise(max(disc(x + 0.08, y + 0.3, 0.29, 0.2), y + 0.32), 0.05, 6, 0.04);
    raise(rect(x + 0.08, y + 0.29, 0.25, 0.045, 0.04), 0.05, 7, 0.04);
    b7Knots(x, y, b7Bloom, 0.075, 3);
  },
};
const b7Cloth = (picture) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.07, 0, 0.72), 0);
  if (z > 0.5) {
    add(smax(rect(x, y, 0.71, 0.71, 0.1), abs(z - 0.7) - 0.1 - 0.03 * clamp(1 - hypot(x, y)), 0.05), 1);
    if (material() === 1 && dist() < 0.05) swell(0.006 * sin(x * 50) * sin(y * 50));
    if (dist() < 0.12) b7Sewn[picture](x, y);
  }
  return dist();
};

model('cc1038c4', 'Text Styles', 'misc', 'body cloth stitch threada threadb threadc threadd threade', { cloth: 'body', stitch: 'cloth', threada: 'stitch', threadb: 'stitch', threadc: 'stitch', threadd: 'stitch', threade: 'stitch' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.07, 0, 0.72), 0);
  if (z > 0.5) {
    const f = rect(x, y, 0.71, 0.71, 0.1);
    add(smax(f, abs(z - 0.7) - 0.1 - 0.03 * clamp(1 - hypot(x, y)), 0.05), 1);
    if (material() === 1 && dist() < 0.05) {
      if (f < -0.05) {
        // Rows of separate fans, each row half a step along: two arcs over a short stitch.
        const w = 0.5, h = 0.29, j = floor((y + 0.72) / h), o = (j & 1) * w / 2;
        const u = x - o - round((x - o) / w) * w, q = y + 0.72 - j * h, r = hypot(u, q * 0.95);
        if (q > 0.02 && (abs(r - 0.215) < 0.03 || abs(r - 0.115) < 0.026) && abs(u) < 0.19) { paint(-1, 2); swell(0.014); }
      }
      swell(0.006 * sin(x * 50) * sin(y * 50));
    }
  }
  return dist();
}, { step: 0.7, shapes: {
  flower: { map: b7Cloth('flower'), of: (name, at) => at === 0 },
  lavender: { map: b7Cloth('lavender'), step: 0.75, of: (name, at) => at === 1 },
  cherry: { map: b7Cloth('cherry'), of: (name, at) => at === 2 },
} });
