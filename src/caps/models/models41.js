// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models38.js to models47.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, thorns, strands, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models40.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, PI } = Math;

// --- KeyKollectiv: Meowcaps V3 -----------------------------------------------------------------------
// A cat's paw turned up on a square key: four toes bulge over the back edge, one big three-lobed pad in front of them.

const MEOW3_TOES = [[0.28, 0.6, 0.32], [0.68, 0.22, 0.3]];
const meowPad = (x, y) => smin(smin(disc(abs(x) - 0.27, y + 0.08, 0.28, 0.3), disc(x, y + 0.2, 0.42, 0.25), 0.1), disc(x, y - 0.17, 0.215, 0.25), 0.015);
const meowPillow = (d, h, r) => hypot(max(d + r, 0), max(h, 0)) - r;

model('67cbfe10', 'KeyKollectiv', 'Meowcaps V3', 'body bean toe', { toe: 'bean' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.2, 0, 0.92), 0);
  if (z > 0.1) {
    // Each toe is a lump of its own, all the way down the back and the sides.
    for (const [a, b, r] of MEOW3_TOES) melt(limb(ax, y, z, a, b, 0.78, a * 1.12, b * 1.12, 0.1, r, r * 0.8), 0.05, 0);
    if (z > 0.7) {
      carve(max(abs(meowPad(x * 0.9, (y + 0.21) * 0.9) - 0.03) - 0.02, 0.9 - z), 0.05, 0);
      add(meowPillow(meowPad(x * 0.9, (y + 0.21) * 0.9), z - 0.88, 0.15), 1);
      for (const [a, b] of MEOW3_TOES) add(egg(ax - a, y - b + 0.03, z - 1.02, 0.225, 0.215, 0.115), 2);
    }
  }
  return dist();
}, { step: 0.7 });

// --- KeyKollectiv: Meowcaps V2 -----------------------------------------------------------------------
// The taller paw: a whole foreleg, drawn in at the ankle above a square skirt, with fat round toes.

const MEOW2_TOES = [[0.29, 0.56, 0.33], [0.66, 0.16, 0.31]];

model('10ccce86', 'KeyKollectiv', 'Meowcaps V2', 'body bean toe', { toe: 'bean' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.64, 0.2, 0, 0.46), 0);
  const col = hypot(max(ax - 0.36, 0), max(abs(y) - 0.38, 0));
  melt(smax(col - 0.42 - 0.07 * smooth(0.5, 1.1, z), z - 1.3, 0.24), 0.26, 0);
  if (z > 0.5) {
    for (const [a, b, r] of MEOW2_TOES) melt(limb(ax, y, z, a, b, 1.12, a * 0.95, b * 0.95, 0.72, r, r * 0.85), 0.07, 0);
    if (z > 1) {
      const p = meowPad(x * 0.86, (y + 0.28) * 0.86);
      carve(max(abs(p - 0.03) - 0.02, 1.26 - z), 0.05, 0);
      add(meowPillow(p, z - 1.25, 0.17), 1);
      for (const [a, b] of MEOW2_TOES) add(egg(ax - a, y - b + 0.04, z - 1.37, 0.235, 0.22, 0.13), 2);
    }
  }
  return dist();
}, { step: 0.7 });

// --- KeyKollectiv: Snackeys Series 2: Bento ----------------------------------------------------------
// A plain key packed like a lunch box: sushi rolls with a recessed white filling, or see-through resin with something in it.

model('519faef8', 'KeyKollectiv', 'Snackeys Series 2 - Bento', 'body filling', { filling: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0.07, 1.14), 0);
  if (z > 0.95) paint(rect(x, y - 0.04, 0.58, 0.58, 0.14), 1);
  return dist();
}, { name: 'Snackeys Series 2: Bento', step: 0.85 });

// --- KeyKollectiv: Furt Reborn -----------------------------------------------------------------------
// A slumped lump of a head as wide as its key: two tall pill-shaped eyes low on the front, and one long crease sagging under them.

model('98186e84', 'KeyKollectiv', 'Furt Reborn', 'body eye skirt', { eye: 'body', skirt: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.2, 0, 0.34), 2);
  melt(smax(smax(egg(x, y - 0.03, z - 0.04, 1.2, 1.18, 1.03), square(x, y) - 1.0 + 0.05 * z, 0.24), n - 0.4, 0.3), 0.06, 0);
  if (z > 0.1) {
    // Folds down the flanks, curled like an ear.
    if (ax > 0.6 && dist() < 0.1) { const p = y - 0.1, q = z - 0.42, r = hypot(p, q); swell(-0.045 * smooth(0.06, 0.0, abs(r - 0.24 - 0.05 * atan2(q, p)))); }
    if (n > 0) {
      const p = ax - 0.37, q = v + 0.06, e = rect(p, q, 0.25, 0.44, 0.25);
      melt(hypot(max(abs(e - 0.07) - 0.01, 0), n - 0.37) - 0.055, 0.06, 0);
      melt(tube(ax, v, n, [0, -0.62, 0.4, 0.08, 0.36, -0.66, 0.38, 0.08, 0.74, -0.46, 0.28, 0.08, 0.88, -0.1, 0.2, 0.06]), 0.08, 0);
      carve(tube(ax, v, n, [0, -0.77, 0.42, 0.035, 0.4, -0.81, 0.38, 0.035, 0.84, -0.56, 0.24, 0.035, 1.0, -0.14, 0.12, 0.03]), 0.05, 0);
      add(smax(e, egg(p, q, n - 0.32, 0.31, 0.52, 0.25), 0.06), 1);
    }
  }
  return dist();
}, { step: 0.6 });

// --- KeyKollectiv: Furt Beta -------------------------------------------------------------------------
// The first Furt: a smooth pebble of a skull, two round eyes popping out of the middle, and a wide open grin squeezed between fat cheeks.

model('3a200ba3', 'KeyKollectiv', 'Furt Beta', 'body eye face mouth', { eye: 'body', face: 'body', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.9, 0.34, 0, 0.62), 0);
  melt(smax(egg(x, y - 0.06, z - 0.42, 1.08, 1.04, 0.84), n - 0.54, 0.34), 0.16, 0);
  if (n > -0.2) {
    paint(max(disc(x, v + 0.22, 0.86, 0.6), 0.1 - n), 2);
    // Sockets with a low frown between them, bags swept back under the eyes.
    melt(tube(ax, v, n, [0, 0.18, 0.5, 0.05, 0.16, 0.36, 0.47, 0.05, 0.4, 0.43, 0.41, 0.05, 0.66, 0.32, 0.34, 0.05]), 0.18, 0);
    melt(tube(ax, v, n, [0.04, -0.12, 0.56, 0.07, 0.36, -0.24, 0.52, 0.08, 0.7, -0.08, 0.34, 0.08, 0.86, 0.2, 0.1, 0.06]), 0.08, 2);
    // Cheeks, chin, and the grin between them.
    melt(egg(ax - 0.68, v + 0.5, n - 0.24, 0.27, 0.27, 0.24), 0.07, 2);
    melt(tube(ax, v, n, [0, -0.72, 0.44, 0.11, 0.3, -0.68, 0.42, 0.1, 0.52, -0.5, 0.36, 0.08]), 0.08, 2);
    carve(egg(x, v + 0.45 - 0.35 * x * x, n - 0.56, 0.5, 0.12, 0.2), 0.04, 3);
    add(egg(x, v + 0.5, n - 0.42, 0.24, 0.07, 0.1), 2);
    const e = ball(ax - 0.38, v - 0.08, n - 0.44, 0.265);
    carve(e - 0.035, 0.03, 0);
    add(e, 1);
  }
  return dist();
}, { step: 0.6 });

// --- KeyKollectiv: Purrkeys --------------------------------------------------------------------------
// A cat's head carved out of a tall block: ears off the back corners, a broad nose, two pitted whisker pads and a smile above the chin.

const PURR_PITS = [[0.2, -0.16], [0.34, -0.12], [0.25, -0.27], [0.4, -0.24]];

model('a6a0978d', 'KeyKollectiv', 'Purrkeys', 'body mask muzzle chin nose eye pit ear inner', { mask: 'body', muzzle: 'mask', chin: 'muzzle', nose: 'mask', pit: 'muzzle', ear: 'body', inner: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.3, 0.24, 0.3), 0);
  // Ears: thick cups that lean out past the corners.
  const p = (ax - 0.75) * 0.95 - (v - 0.84) * 0.3, q = (v - 0.84) * 0.95 + (ax - 0.75) * 0.3;
  add(smax(poly(p, q, [-0.32, -0.3, 0.26, -0.3, 0.1, 0.26, 0.0, 0.28]) - 0.06, abs(n - 0.08) - 0.17, 0.1), 7);
  carve(max(poly(p, q, [-0.23, -0.34, 0.18, -0.34, 0.07, 0.18, 0.02, 0.19]), 0.12 - n), 0.05, 8);
  if (n > -0.1) {
    melt(egg(x, v - 0.1, n - 0.06, 0.92, 0.94, 0.46), 0.14, 0);
    paint(max(disc(x, v - 0.06, 0.62, 0.62), 0.1 - n), 1);
    // Brow and the broad bridge down to the nose.
    melt(egg(ax - 0.34, v - 0.46, n - 0.34, 0.34, 0.16, 0.16), 0.14, 1);
    melt(limb(x * 0.8, v, n, 0, 0.5, 0.34, 0, 0.12, 0.54, 0.16, 0.16), 0.14, 1);
    carve(egg(ax - 0.38, v - 0.28, n - 0.58, 0.2, 0.14, 0.13), 0.06, 1);
    add(egg(ax - 0.39, v - 0.27, n - 0.44, 0.185, 0.13, 0.13), 5);
    // Cheeks, chin and whisker pads; the mouth is the dark line they leave.
    melt(egg(ax - 0.68, v + 0.22, n - 0.18, 0.28, 0.36, 0.26), 0.1, 0);
    add(egg(x, v + 0.54, n - 0.34, 0.4, 0.17, 0.25), 3);
    carve(tube(ax, v, n, [0.3, -0.46, 0.5, 0.05, 0.62, -0.38, 0.42, 0.05, 0.76, -0.2, 0.38, 0.03]), 0.12, 0);
    melt(tube(ax, v, n, [0, -0.78, 0.2, 0.1, 0.4, -0.72, 0.2, 0.12, 0.8, -0.44, 0.08, 0.1]), 0.1, 0);
    add(egg(ax - 0.3, v + 0.2, n - 0.42, 0.37, 0.265, 0.27), 2);
    if (material() === 2) {
      carve(tube(ax, v, n, [0, -0.02, 0.62, 0.02, 0, -0.38, 0.62, 0.025]), 0.05, 2);
      for (const [a, b] of PURR_PITS) paint(disc(ax - a, v - b, 0.035), 6);
    }
    add(smax(egg(x, v - 0.1, n - 0.64, 0.16, 0.1, 0.11), ax * 0.6 - v - 0.02, 0.04), 4);
  }
  return dist();
}, { step: 0.6 });

// --- KeyKollectiv: Akkanbe ---------------------------------------------------------------------------
// A cheeky owl-cat pulling a face: wide-set eyes, tongue out, one paw dragging an eyelid down, spines along its flanks and a scaly belly.

model('99086b80', 'KeyKollectiv', 'Akkanbe', 'body eye pupil tongue hand fin scale', { hand: 'body', fin: 'body', scale: 'fin', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.1, 0.3, 0.26), 0);
  // Horns at the corners, then spines that shrink down the flanks.
  if (ax > 0.5) {
    add(limb(ax, v, n, 0.74, 0.72, 0.12, 1.0, 0.98, 0.16, 0.24, 0.04), 5);
    for (let i = 0; i < 4; i++) add(limb(ax, v, n, 0.86, 0.5 - 0.2 * i, 0.1, 1.08 - 0.02 * i, 0.52 - 0.2 * i, 0.16, 0.13, 0.04), 5);
  }
  if (n > -0.1) {
    // The scales come first, so that the chin and the paws lie over them.
    if (v < -0.2) {
      melt(egg(x, v + 0.7, n - 0.2, 0.42, 0.42, 0.24), 0.05, 0);
      if (dist() < 0.1) for (let j = -1; j < 3; j++) { const w = every(x, j & 1 ? 2 : 3, 0.22), c = v + 0.78 - j * 0.15; add(max(egg(w, c, n - 0.4 - 0.02 * j, 0.135, 0.135, 0.07), ax - 0.4), 6); }
    }
    melt(smax(smax(egg(x, v - 0.32, n - 0.04, 1.2, 0.72, 0.56), ax - 0.93, 0.14), n - 0.42, 0.14), 0.04, 0);
    // Muzzle, tongue.
    melt(egg(ax - 0.1, v - 0.27, n - 0.48, 0.15, 0.08, 0.09), 0.06, 0);
    add(egg(x, v - 0.13, n - 0.5, 0.15, 0.19, 0.1), 3);
    if (material() === 3) carve(limb(x, v, n, 0, 0.24, 0.6, 0, 0.06, 0.6, 0.015), 0.03, 3);
    const e = disc(ax - 0.6, v - 0.38, 0.2, 0.25);
    melt(hypot(max(abs(e - 0.04) - 0.01, 0), n - 0.39) - 0.06, 0.05, 0);
    add(smax(e, egg(ax - 0.6, v - 0.38, n - 0.32, 0.27, 0.33, 0.18), 0.03), 1);
    if (material() === 1) paint(disc(ax - 0.57, v - 0.36, 0.1, 0.13), 2);
    // Paws: fingers up on the left, a fist hooked under the eye on the right.
    add(limb(ax, v, n, 0.84, -0.84, 0.1, 0.62, -0.46, 0.34, 0.24, 0.25), 4);
    if (x < 0) {
      add(tube(x, v, n, [-0.58, -0.4, 0.46, 0.13, -0.68, -0.12, 0.52, 0.1, -0.7, 0.06, 0.5, 0.08]), 4);
      add(limb(x, v, n, -0.42, -0.38, 0.48, -0.4, -0.12, 0.54, 0.11, 0.08), 4);
      add(limb(x, v, n, -0.46, -0.58, 0.44, -0.28, -0.4, 0.48, 0.1, 0.08), 4);
    } else {
      for (let i = 0; i < 3; i++) add(limb(x, v, n, 0.66, -0.24 - 0.17 * i, 0.42, 0.38 + 0.03 * i, -0.26 - 0.15 * i, 0.52, 0.12, 0.09), 4);
      add(limb(x, v, n, 0.66, -0.3, 0.42, 0.58, -0.02, 0.54, 0.12, 0.08), 4);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Girlycaps Studios: Doggo ------------------------------------------------------------------------
// A shiba pilot: round face in a leather hood, goggles pushed up on top, headphones at the sides and a studded collar with a buckle.

const DOGGO_COLLAR = [0, -0.88, 0.28, 0.15, 0.44, -0.82, 0.26, 0.15, 0.8, -0.58, 0.14, 0.14, 0.95, -0.2, 0.08, 0.08];

model('a8218939', 'Girlycaps Studios', 'Doggo', 'body face mask eye brow nose tongue lens frame cup pad collar stud', { frame: 'body', brow: 'mask', cup: 'frame', pad: 'stud', collar: 'body', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.82, 0.1, 0, 0.44), 0);
  melt(wedge(x, y - 0.06, z, 0.68, 0.24, 1.34, 0.26, 0.2), 0.08, 0);
  if (z > 0.2) {
    // Headphones, each on a strap that runs up to the goggles.
    if (ax > 0.5) {
      const e = hypot(y - 0.02, z - 0.6), k = ax - 0.92 + 0.22 * (z - 0.6);
      add(smax(rect(y - 0.1, z - 1.0, 0.09, 0.3, 0.03), abs(k + 0.08) - 0.1, 0.03), 12);
      add(smax(e - 0.33, abs(k) - 0.12, 0.05), 9);
      add(smax(e - 0.22, abs(k) - 0.17, 0.05), 10);
    }
    // Goggles lying on the crown.
    if (v > 0.3) {
      add(tube(ax, v, n, [0, 0.88, 0.3, 0.07, 0.4, 0.84, 0.24, 0.09, 0.76, 0.66, 0.1, 0.1]), 8);
      const p = (ax - 0.35) * 0.95 - (v - 0.86) * 0.3, q = (v - 0.86) * 0.95 + (ax - 0.35) * 0.3;
      add(smax(disc(p, q, 0.37, 0.23), abs(n - 0.26) - 0.14, 0.07), 8);
      carve(max(abs(disc(p, q, 0.3, 0.165)) - 0.012, 0.34 - n), 0.02, 8);
      add(smax(disc(p, q, 0.29, 0.155), egg(p, q, n - 0.28, 0.5, 0.36, 0.16), 0.05), 7);
    }
  }
  if (n > -0.3) {
    add(tube(ax, v, n, DOGGO_COLLAR), 11);
    if (n > 0) {
      const f = hypot(x, v + 0.02);
      melt(hypot(f - 0.77, n - 0.3) - 0.095, 0.06, 0);
      add(egg(x, v + 0.02, n - 0.18, 0.74, 0.74, 0.37), 1);
      // The white of the cheeks comes to a peak under the nose.
      const m = v + 0.12 - 0.2 * smooth(0.22, 0.04, ax) - 0.16 * smooth(0.3, 0.64, ax);
      if (material() === 1) { paint(m, 2); if (m < 0) swell(0.03 * smooth(0, 0.06, -m)); }
      melt(egg(ax - 0.13, v + 0.14, n - 0.54, 0.18, 0.13, 0.1), 0.06, 2);
      add(egg(x, v + 0.03, n - 0.65, 0.1, 0.075, 0.07), 5);
      add(smax(egg(x, v + 0.33, n - 0.55, 0.16, 0.17, 0.08), v + 0.22 - 0.3 * ax, 0.03), 6);
      add(ball(ax - 0.29, v - 0.15, n - 0.51, 0.09), 3);
      add(limb(ax, v, n, 0.26, 0.38, 0.47, 0.38, 0.34, 0.44, 0.045, 0.045), 4);
      // Studs on the collar and its buckle.
      if (v < -0.4) {
        for (const [a, b] of [[-0.52, -0.76], [-0.16, -0.86], [0.04, -0.86], [0.22, -0.85]]) add(ball(x - a, v - b, n - 0.42, 0.06), 12);
        const u = x - 0.52, w = v + 0.75 - 0.4 * u, b = rect(u, w, 0.17, 0.14, 0.03);
        add(smax(b, abs(n - 0.38) - 0.12, 0.03), 12);
        carve(max(rect(u, w, 0.08, 0.06, 0.01), 0.44 - n), 0.02, 11);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Girlycaps Studios: Terramon ---------------------------------------------------------------------
// A warrior in a helmet that rises to a point: eye slits either side of a nose guard, a leaf and tendrils on the brow,
// a fan of feathers on each cheek, wings along the flanks and a curling beard.

const TERRA_HELM = [0, 1.16, 0.09, 1.0, 0.34, 0.86, 0.66, 0.66, 0.86, 0.38, 0.92, 0.0, 0.86, -0.42, 0.64, -0.8, 0.46, -0.88, 0.32, -0.82, 0, -0.82];
const TERRA_ROOF = [0, 1.12, 0.3, 0.86, 0.64, 0.66, 0.84, 0.38, 0.94, -0.1, 1.05, -1.4, 0, -1.4];
const TERRA_MASK = [0, 0.36, 0.1, 0.33, 0.34, 0.35, 0.6, 0.28, 0.84, 0.12, 0.46, 0.0, 0.43, -0.24, 0.52, -0.84, 0.3, -0.84, 0, -0.84];
const TERRA_SLIT = [0.1, 0.0, 0.1, 0.18, 0.32, 0.225, 0.62, 0.12, 0.31, 0.02, 0.29, -0.95, 0, -0.95, 0, 0.0];
const TERRA_VINE = [0.22, 0.84, 0.31, 0.7, 0.31, 0.56, 0.24, 0.46, 0.31, 0.6, 0.46, 0.52, 0.57, 0.5, 0.62, 0.58, 0.54, 0.62, 0.46, 0.52, 0.62, 0.4, 0.68, 0.28, 0.76, 0.26, 0.79, 0.36];
const TERRA_RUNS = [0, 2, 4, 8, 10, 12, 14, 18, 20, 22, 24];
// Feathers of the fan: where each ends, how thick it gets, and which of the three colors it has.
const TERRA_FAN = [[0.84, 0.0, 0.075, 4], [0.85, -0.16, 0.08, 4], [0.8, -0.33, 0.085, 5], [0.71, -0.5, 0.09, 5], [0.58, -0.64, 0.085, 6]];
// Beard curls: hooks that taper to a point, some swinging left and some right.
const TERRA_FRONT = [[-0.06, -0.56, 0.1, -0.74, -0.06, -1.0], [0.24, -0.56, 0.36, -0.74, 0.2, -0.97], [-0.24, -0.56, -0.2, -0.76, -0.38, -0.94]];
const TERRA_BACK = [[0.4, -0.68, 0.5, -0.86, 0.36, -1.06], [-0.36, -0.7, -0.48, -0.86, -0.34, -1.07], [0.06, -0.8, 0.16, -0.96, 0.02, -1.12]];

model('b9bcc531', 'Girlycaps Studios', 'Terramon', 'body leaf tip vine fan fanmid fanlow skin beard curl wing slit', { tip: 'leaf', vine: 'leaf', fan: 'leaf', fanmid: 'fan', fanlow: 'fanmid', curl: 'beard', wing: 'beard' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.2, 1.4, 0.08, 0.2), poly(ax, v, TERRA_ROOF) + 0.05, 0.16), 0);
  // Wings: four long feathers one over the other along each flank.
  if (ax > 0.6 && dist() < 0.3) for (let i = 0; i < 4; i++) {
    const c = 0.14 + 0.18 * i + 0.12 * (y + 0.5), w = 0.96 - 0.12 * c;
    add(smax(smax(abs(z - c) - 0.08, abs(y - 0.03) - 0.57, 0.1), abs(ax - w + 0.4 * (z - c)) - 0.09, 0.05), 10);
  }
  if (n > -0.2) {
    // The face, set back inside the helmet.
    add(egg(x, v + 0.3, n - 0.08, 0.46, 0.66, 0.32), 7);
    paint(max(abs(v - 0.1) - 0.14, 0.09 - ax, ax - 0.66, 0.1 - n), 11);
    add(limb(x, v, n, 0, 0.0, 0.36, 0, -0.22, 0.46, 0.08, 0.11), 7);
    melt(min(limb(ax, v, n, 0, -0.4, 0.42, 0.2, -0.44, 0.34, 0.055, 0.035), limb(ax, v, n, 0, -0.52, 0.41, 0.17, -0.5, 0.34, 0.055, 0.03)), 0.02, 7);
    // Helmet plate, its rolled rim and the raised mask round the eyes.
    const h = poly(ax, v, TERRA_HELM), bow = 0.42 - 0.22 * ax * ax;
    if (h < 0.4) {
      const o = poly(ax, v, TERRA_SLIT);
      let plate = smax(h, abs(n - bow + 0.14) - 0.14, 0.05);
      plate = min(plate, smax(max(h, -h - 0.075), abs(n - bow + 0.1) - 0.17, 0.05));
      plate = min(plate, smax(poly(ax, v, TERRA_MASK), abs(n - bow) - 0.1, 0.05));
      add(smax(plate, -o, 0.03), 0);
      add(box(x, v - 0.04, n - 0.46, 0.12, 0.27, 0.09, 0.03), 0);
      carve(max(rect(x, v - 0.0, 0.045, 0.17, 0.02), 0.5 - n), 0.02, 0);
      if (h < 0.1 && n > 0.1) {
        // Leaf over the nose: ribs that fold down to a point.
        const l = disc(x, v - 0.7, 0.2, 0.36);
        if (l < 0.1) add(smax(l, n - bow - 0.12 - 0.04 * sin((v - 0.9 * ax) * 34) + 0.2 * ax, 0.03) * 0.65, v - 0.9 * ax < 0.5 ? 2 : 1);
        if (v > 0.2) { let d = 9; for (const i of TERRA_RUNS) d = min(d, line(ax, v, TERRA_VINE[i], TERRA_VINE[i + 1], TERRA_VINE[i + 2], TERRA_VINE[i + 3], 0.034)); add(smax(d, abs(n - bow) - 0.06, 0.02), 3); }
        if (ax > 0.35 && v < 0.2) for (const [a, b, r, c] of TERRA_FAN) add(limb(ax, v, n, 0.52, -0.02 + 0.1 * b, bow - 0.02, a, b, bow + 0.03, 0.025, r), c);
      }
    }
    if (v < -0.3) {
      for (const [a, b, c, d, e, f] of TERRA_BACK) add(tube(x, v, n, [a, b, 0.3, 0.12, c, d, 0.3, 0.13, e, f, 0.22, 0.035]), 9);
      for (const [a, b, c, d, e, f] of TERRA_FRONT) add(tube(x, v, n, [a, b, 0.38, 0.09, c, d, 0.45, 0.14, e, f, 0.4, 0.025]), 8);
    }
  }
  carve(z, 0.01);
  return dist();
}, { step: 0.55, defaults: { slit: '#17141a' } });

// --- Girlycaps Studios: Torado -----------------------------------------------------------------------
// A girl under an owl hood: goggles with a beak between them, the owl's own eyes peering over the top, striped fringe,
// jewels at the four corners of her face, and a clasp under the chin.

const TORADO_GOGGLE = [0.12, 0.42, 0.72, 0.5, 0.8, 0.78, 0.18, 0.72];
const TORADO_GEMS = [[0.66, 0.16, 0.12, 0.17], [0.52, -0.66, 0.14, 0.18]];

model('d3ca3a8a', 'Girlycaps Studios', 'Torado', 'body face eye shine brow fringe lock gem clasp goggle lens owl beak ear side', { brow: 'fringe', lock: 'fringe', clasp: 'body', goggle: 'body', beak: 'gem', ear: 'fringe', side: 'body', owl: 'gem' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.12, 1.24, 0.14, 0.12), 0);
  // Flanks: a pale plate with a frame let into it.
  if (ax > 0.6) {
    const k = ax - 1.0 + 0.12 * z, a = y - 0.12, b = z - 0.62;
    add(max(poly(a, b, [-0.5, -0.2, 0.5, -0.3, 0.46, 0.44, -0.14, 0.5]), abs(k + 0.06) - 0.12), 14);
    const f = rect(a - 0.04, b - 0.06, 0.24, 0.24, 0.08);
    add(max(abs(f) - 0.06, abs(k) - 0.13), 9);
    add(ball(a - 0.04, b - 0.06, k + 0.02, 0.13), 7);
  }
  // Tufted ears at the back corners.
  add(limb(ax, v, n, 0.7, 0.74, 0.12, 0.8, 0.98, 0.18, 0.24, 0.13), 0);
  add(limb(ax, v, n, 0.73, 0.88, 0.22, 0.83, 1.08, 0.24, 0.17, 0.1), 13);
  if (n > -0.2) {
    // Collar and shoulders.
    add(limb(ax, v, n, 0, -0.78, 0.36, 0.9, -1.0, 0.06, 0.1, 0.1), 0);
    add(box(ax - 0.84, v + 0.82, n - 0.06, 0.16, 0.16, 0.12, 0.04), 14);
    add(tube(ax, v, n, [0.86, -0.1, 0.14, 0.12, 0.8, -0.5, 0.2, 0.12, 0.42, -0.86, 0.28, 0.12, 0, -0.84, 0.28, 0.12]), 0);
    // The face, and the hair that frames it.
    add(smax(egg(x, v + 0.22, n + 0.1, 0.76, 0.62, 0.66), n - 0.46, 0.16), 1);
    for (let i = 0; i < 3; i++) add(tube(ax, v, n, [0.62 + 0.07 * i, 0.12, 0.3 - 0.07 * i, 0.07, 0.75 + 0.07 * i, -0.16, 0.34 - 0.08 * i, 0.115, 0.68 + 0.08 * i, -0.48, 0.32 - 0.08 * i, 0.05]), 6);
    if (v > -0.05) for (let i = -3; i < 4; i++) add(tube(x, v, n, [i * 0.11, 0.5, 0.42, 0.07, i * 0.17, 0.32, 0.52 - 0.012 * i * i, 0.095, i * 0.19, 0.17 - 0.006 * i * i, 0.48 - 0.016 * i * i, 0.05]), 5);
    add(limb(ax, v, n, 0.16, 0.1, 0.48, 0.5, 0.1, 0.42, 0.045, 0.035), 4);
    add(egg(ax - 0.32, v + 0.15, n - 0.43, 0.17, 0.185, 0.09), 2);
    add(ball(ax - 0.3, v + 0.09, n - 0.51, 0.055), 3);
    if (material() === 1) carve(limb(ax, v, n, 0, -0.44, 0.47, 0.08, -0.44, 0.47, 0.03), 0.02, 1);
    for (const [a, b, r, s] of TORADO_GEMS) add(max((abs(ax - a) / r + abs(v - b) / s - 1 + max(0, n - 0.36 + 0.16 * smooth(0, -0.6, v)) * 2.2) * 0.1, (0.1 - n) * 0.8), 7);
    add(ball(ax - 0.86, v + 0.64, n - 0.24, 0.085), 7);
    add(box(x, v + 0.77, n - 0.4, 0.18 - 0.1 * (v + 0.77), 0.13, 0.08, 0.04), 8);
    if (material() === 8) carve(limb(x, v, n, 0, -0.67, 0.49, 0, -0.92, 0.49, 0.02), 0.03, 8);
    // Goggles, tipped up towards the ears; the owl looks out over them.
    if (v > 0.1) {
      add(ball(ax - 0.36, v - 0.88, n - 0.2, 0.18), 11);
      add(limb(ax, v, n, 0, 0.98, 0.18, 0.06, 0.78, 0.34, 0.1, 0.08), 13);
      const g = poly(ax, v, TORADO_GOGGLE) - 0.05;
      add(smax(g, abs(n - 0.4) - 0.14, 0.05), 9);
      carve(max(g + 0.1, 0.46 - n), 0.03, 10);
      if (material() === 10) carve(limb(ax, v, n, 0.2, 0.57, 0.46, 0.74, 0.64, 0.46, 0.02), 0.03, 10);
      add(smax(max(poly(ax, v, [0, 0.46, 0.17, 0.72, 0.1, 0.84, 0, 0.86])), n - 0.66 + 0.9 * ax, 0.03), 12);
    }
  }
  carve(z, 0.01);
  return dist();
}, { step: 0.55, defaults: { shine: '#fbfbfd' } });

// --- Girlycaps Studios: Prince ------------------------------------------------------------------------
// The little prince: a wave of hair that flips out on one side, ball cheeks, a crown on the back of his head,
// a star at each ear, and a striped coat crossed over a shirt with a four-pointed star.

/** Outline of a star with n points, R to the tips, k the depth of the notches. */
const princePoints = (u, w, R, k, n) => {
  const s = PI / n, a0 = atan2(u, w), a = abs(a0 - 2 * s * round(a0 / (2 * s))), r = hypot(u, w);
  const ex = k * R * cos(s) - R, ey = k * R * sin(s);
  return ((r * cos(a) - R) * ey - r * sin(a) * ex) / hypot(ex, ey);
};

/** The star with a ridged face: h comes out of it, t is how thick it is at the rim. */
const princeStar = (u, w, h, R, k, n, t) => { const d = princePoints(u, w, R, k, n); return max(d, (h + 0.9 * d - t) * 0.74, -h - 0.1); };

/** The same star, turned to face outwards from (cx, cv, cn) by the angle g and rolled by e. */
const princePin = (x, v, n, cx, cv, cn, g, e, R, k, p, t) => {
  const a = x - cx, b = v - cv, c = n - cn, u = a * cos(g) - c * sin(g), h = c * cos(g) + a * sin(g);
  return princeStar(u * cos(e) + b * sin(e), b * cos(e) - u * sin(e), h, R, k, p, t);
};

model('f3fbc3d5', 'Girlycaps Studios', 'Prince', 'body coat trim hair streak face cheek eye brow crown star badge', { trim: 'coat', streak: 'hair', brow: 'eye', star: 'crown', badge: 'crown' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 0.92, 0.46, 0.2), 0);
  // The coat: a broad striped lapel over each shoulder, meeting low in front.
  if (dist() < 0.3 && z > 0.02) {
    const t = clamp((v + 1.12) / 1.2), l = abs((ax - 0.1) * 0.81 - (v + 1.12) * 0.59) - 0.15 - 0.17 * t;
    if (n > -0.4 && y < 0.5) {
      raise(max(l, -v - 1.2), 0.1 + 0.04 * t, 1, 0.09);
      const e = l + 0.15 + 0.17 * t;
      if (material() === 1) { paint(abs(e - 0.1) - 0.055 - 0.03 * t, 2); swell(-0.03 * smooth(0.05, 0.015, abs(abs(e - 0.1) - 0.07 - 0.03 * t))); }
    }
    // Down each flank a curved fold and a bead.
    if (ax > 0.75) {
      const p = y + 0.16, q = z - 0.74, r = hypot(p, q);
      raise(max(abs(r - 0.46) - 0.09, q + 0.1), 0.07, 1, 0.06);
      if (material() === 1 && r < 0.54 && q < 0) paint(abs(r - 0.46) - 0.035, 2);
      add(ball(ax - 0.95, p, z - 0.56, 0.08), 11);
    }
  }
  // The head, broadest at the cheeks.
  let h = egg(x, v - 0.24, n - 0.22, 0.84, 0.78, 0.6);
  if (h < 0.6) {
    h = smin(h, egg(x, v + 0.0, n - 0.32, 0.84, 0.42, 0.42), 0.14);
    if (n > 0.1) melt(hypot(disc(x, v + 0.03, 0.64, 0.44), n - 0.44) - 0.09, 0.08, 0);
    add(h, 5);
    // Hair down to the ears, parted over a heart-shaped forehead and combed away in long locks.
    const f = min(hypot((ax - 0.29) / 0.45, (v - 0.12) / 0.52), hypot((ax - 0.32) / 0.6, (v + 0.2) / 0.5)) * 0.5 - 0.5, o = n < 0 ? 0.3 : f;
    if (h < 0.4 && v > -0.35) {
      const c = f * 5.2 + 0.25, g = abs(c - round(c)) * 2;
      let w = smax(h - 0.1 - 0.035 * (1 - g * g) - 0.06 * smooth(0.3, 0.7, v) * smooth(0.0, 0.25, ax), -o, 0.07);
      w = smax(w, -v - 0.02 - 0.4 * smooth(0.2, -0.4, n), 0.06);
      // The flip.
      w = smin(w, tube(x, v, n, [-0.56, 0.64, 0.36, 0.2, -0.86, 0.38, 0.32, 0.14, -1.14, 0.24, 0.3, 0.02]), 0.08);
      add(w * 0.8, 3);
      if (material() === 3 && n > -0.2) paint(abs(f - 0.2) - 0.05, 4);
    }
    if (n > 0.2) {
      add(egg(ax - 0.24, v - 0.2, n - 0.8, 0.07, 0.105, 0.07), 7);
      add(limb(ax, v, n, 0.24, 0.41, 0.76, 0.34, 0.38, 0.74, 0.045), 8);
      add(ball(x, v - 0.06, n - 0.86, 0.085), 6);
      add(ball(ax - 0.47, v + 0.07, n - 0.7, 0.145), 6);
      if (material() === 5) paint(max(abs(hypot(x - 0.03, v - 0.02) - 0.2) - 0.026, v + 0.12), 7);
      add(princeStar(x, v + 0.64, n - 0.54, 0.26, 0.34, 4, 0.03), 11);
      if (ax > 0.5) add(princePin(ax, v, n, 0.86, -0.03, 0.5, 0.7, -0.15, 0.27, 0.5, 5, 0.06), 10);
    }
  }
  const p = y - 0.32, q = z - 1.6;
  if (q > -0.3 && hypot(x, p) < 0.6) {
    // The crown opens like a flower.
    const c = p * 0.98 + q * 0.17, d = q * 0.98 - p * 0.17, w = 0.14 + 0.15 * smooth(-0.14, 0.2, d), e = princePoints(x - 0.05, -c, w * 1.15, 0.62, 6) * 0.8;
    add(smax(e, abs(d - 0.02) - 0.18 - 0.4 * max(0, hypot(x - 0.05, c) - 0.2), 0.02), 9);
    carve(max(e + 0.055, 0.05 - d), 0.02, 10);
  }
  return max(dist(), -z);
}, { step: 0.48 });

// --- Girlycaps Studios: Rose Princess -----------------------------------------------------------------
// The rose: eyes closed, two fringe curls, locks that flick in under her cheeks, thorns in her hair,
// wrapped in petal after petal, each with a bright rim.

const ROSE_CURL = [0.1, 1.02, 0.05, 0.12, 0.0, 0.82, 0.05, 0.15, 0.08, 0.6, 0.07, 0.15, 0.34, 0.45, 0.07, 0.14, 0.64, 0.5, 0.06, 0.125, 0.75, 0.72, 0.06, 0.1, 0.58, 0.89, 0.07, 0.08, 0.38, 0.8, 0.07, 0.07, 0.43, 0.66, 0.09, 0.07];
const ROSE_CURL_LEFT = [0.06, 0.96, 0.04, 0.12, 0.12, 0.74, 0.04, 0.14, 0.24, 0.54, 0.06, 0.14, 0.48, 0.45, 0.06, 0.13, 0.72, 0.54, 0.05, 0.11, 0.74, 0.74, 0.05, 0.085, 0.56, 0.8, 0.06, 0.07, 0.46, 0.67, 0.09, 0.07];

model('ec231690', 'Girlycaps Studios', 'Rose Princess', 'body rim base face hair fringe thorn cheek eye brow mouth bead', { rim: 'body', base: 'body', fringe: 'hair', brow: 'eye', mouth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.3, 1.0, 0.48, 0.2), 0);
  // Petals in three tiers, lowest in the middle of the front and rising towards the back.
  if (dist() < 0.2) {
    const a = abs(atan2(x, -y)), up = 0.34 * min(a, 1.5) - 0.02, t0 = (z - up) / 0.32, t = t0 + 0.14 * sin(a * 5 + 2.4 * t0), g = t - floor(t);
    swell(0.17 * g * smooth(1, 0.68, g) - 0.02);
    if (t < 0.9) paint(-1, 2);
    if (g > 0.66 && g < 0.82) paint(-1, 1);
  }
  const b = dist();
  if (n > 0 && v < -0.3 && b < 0.3) {
    add(hypot(ax - 0.42, v + 0.66, b - 0.02) - 0.065, 11);
    add(hypot(ax - 0.78, v + 0.44, b - 0.02) - 0.065, 11);
    add(princeStar(x + 0.04, v + 0.96, b, 0.2, 0.32, 4, 0.05), 11);
  }
  let h = egg(x, v - 0.24, n - 0.22, 0.82, 0.76, 0.6);
  if (h < 0.6) {
    h = smin(h, egg(x, v + 0.0, n - 0.32, 0.8, 0.42, 0.42), 0.14);
    add(h, 3);
    if (h < 0.4 && v > -0.5) {
      // Hair in locks that fall from the crown.
      const f = rect(x, v + 0.03, 0.68, 0.52, 0.42), o = n < 0 ? 0.3 : f, a = atan2(x, v + 0.5), s = a * 3.4 + 0.7 * sin(v * 3.4) + 0.25, g = abs(s - round(s)) * 2;
      let w = smax(h - 0.09 - 0.055 * (1 - g * g), -o, 0.07);
      w = smax(w, -v - 0.3 - 0.25 * smooth(0.2, -0.4, n), 0.06);
      add(w * 0.8, 4);
      if (n > 0) {
        // Side locks that flick in under the cheeks, and a ringlet beside each.
        add(tube(ax, v, n, [0.82, 0.3, 0.44, 0.14, 0.86, 0.0, 0.5, 0.15, 0.8, -0.26, 0.6, 0.13, 0.62, -0.4, 0.7, 0.09, 0.4, -0.42, 0.76, 0.015]), 4);
        // The fringe: two locks that part in the middle, each rolled up into a curl.
        add(tube(x, v, h, ROSE_CURL), 5);
        add(tube(-x, v, h, ROSE_CURL_LEFT), 5);
      }
      if (ax > 0.7) add(coil(y + 0.3, z - 0.78, ax - 0.9, 0.2, 1.4, 0.065, 0.3), 4);
    }
    if (n > 0.3) {
      add(tube(ax, v, n, [0.12, 0.03, 0.84, 0.035, 0.22, 0.1, 0.8, 0.05, 0.34, 0.03, 0.74, 0.035]), 8);
      add(limb(ax, v, n, 0.2, 0.25, 0.8, 0.32, 0.22, 0.73, 0.045, 0.035), 9);
      add(egg(ax - 0.4, v + 0.12, n - 0.74, 0.12, 0.075, 0.07), 7);
      if (material() === 3) paint(max(abs(hypot(ax - 0.08, v + 0.12) - 0.08) - 0.024, v + 0.12), 10);
    }
  }
  // Thorns.
  add(limb(x, y, z, 0.04, 0.36, 1.5, 0.02, 0.44, 1.86, 0.21, 0.05), 6);
  add(limb(ax, v, n, 0.76, 0.46, 0.28, 1.08, 0.6, 0.4, 0.19, 0.055), 6);
  return max(dist(), -z);
}, { step: 0.45 });

// --- Girlycaps Studios: Planet ------------------------------------------------------------------------
// A round little planet with a crater on top and one on each side, laughing over a big starfish,
// waves lapping round it in layers.

const PLANET_BEADS = [[0.52, 0.56, 0.055], [0.62, 0.38, 0.05], [0.6, 0.02, 0.06]];

model('d57545ad', 'Girlycaps Studios', 'Planet', 'body crater eye cheek mouth wave crest base star bead pin', { crest: 'wave', base: 'wave', pin: 'star', bead: 'star' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.78, 0.32, 1.0, 0.44, 0.2), 5);
  // Waves in three layers, each with a crest, higher towards the back.
  if (dist() < 0.2) {
    const a = abs(atan2(x, -y)), t0 = (z - 0.26 * min(a, 1.5)) / 0.34, t = t0 + 0.2 * sin(3.6 * a + 2.1 * t0) * smooth(0, 0.3, a), g = t - floor(t);
    swell(0.19 * g * smooth(1, 0.66, g) - 0.02);
    if (t < 0.85) paint(-1, 7);
    if (g > 0.67 && g < 0.82) paint(-1, 6);
  }
  const b = dist();
  if (n > 0 && v < -0.2 && b < 0.3) {
    add(hypot(x - 0.62, v + 0.4, b - 0.02) - 0.075, 9);
    add(hypot(x - 0.4, v + 0.86, b - 0.02) - 0.065, 9);
    add(hypot(x + 0.5, v + 0.82, b - 0.02) - 0.065, 9);
    add(princeStar(x + 0.68, v + 0.42, b, 0.2, 0.3, 4, 0.05), 10);
    add(princeStar(x - 0.74, v + 0.72, b, 0.2, 0.3, 4, 0.05), 10);
  }
  // The planet.
  let h = ball(x, y - 0.03, z - 0.74, 0.9);
  if (h < 0.5) {
    const p = y - 0.36, q = z - 1.56, c = p * 0.9 + q * 0.43, d = q * 0.9 - p * 0.43, r = hypot(x - 0.06, c);
    h = smin(h, smax(r - 0.27 + 0.1 * d, abs(d) - 0.1, 0.06), 0.14);
    // Side craters, puckered round the rim.
    const e = (ax - 0.82) * 0.88 - (y + 0.3) * 0.47, s = (y + 0.3) * 0.88 + (ax - 0.82) * 0.47, u = z - 1.02, w = hypot(s, u);
    h = smin(h, smax(w - 0.25, abs(e) - 0.08, 0.06), 0.12);
    if (h < 0.05 && w > 0.24 && w < 0.38) h += 0.007 * sin(atan2(s, u) * 12) * smooth(0.38, 0.3, w);
    add(h, 0);
    carve(smax(r - 0.18, -d - 0.05, 0.04), 0.04, 1);
    carve(smax(w - 0.16, -e - 0.12, 0.04), 0.04, 1);
    if (n > 0.3) {
      add(egg(ax - 0.17, v - 0.43, n - 0.86, 0.08, 0.135, 0.07), 2);
      add(ball(ax - 0.42, v - 0.2, n - 0.78, 0.135), 3);
      carve(max(disc(x, v - 0.24, 0.13, 0.15), v - 0.25, 0.76 - n), 0.03, 4);
      for (const m of PLANET_BEADS) add(hypot(ax - m[0], v - m[1], h) - m[2], 9);
    }
  }
  if (n > 0) add(princeStar(x + 0.02 + 0.12 * (v + 0.38), v + 0.36 - 0.12 * x, n - 0.84 - 0.12 * (v + 0.36), 0.47, 0.47, 5, 0.09), 8);
  return max(dist(), -z);
}, { step: 0.42 });

// --- Girlycaps Studios: Fox ---------------------------------------------------------------------------
// The fox: a sharp little snout over a jaw as broad as the key, ears laid out like leaves, a star on each temple,
// and a striped scarf whose end hangs down one side.

const FOX_EAR = [0.42, 0.7, 0.58, 0.84, 0.84, 0.86, 1.14, 0.76, 1.02, 0.58, 0.8, 0.47, 0.6, 0.5];

model('d4bd003c', 'Girlycaps Studios', 'Fox', 'body mask muzzle eye nose line ear star scarf trim base badge tail', { mask: 'body', muzzle: 'mask', line: 'eye', trim: 'scarf', badge: 'star', tail: 'scarf' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 0.6, 0.42, 0.14), 10);
  // The scarf: a thin double roll round the neck.
  const w0 = z - 0.5 - 0.14 * smooth(-0.6, 0.8, y) + 0.05 * cos(x * 2.4), c = square(x, y - 0.03) - 0.84;
  if (c < 0.5) {
    const g = abs(w0) - 0.095;
    add(smax(c - 0.15 + 2.2 * g * g, abs(w0) - 0.175, 0.08) * 0.75, 8);
    if (material() === 8 && dist() < 0.1) paint(abs(w0 - 0.02 - 0.06 * sin(x * 4 + y * 3)) - 0.05, 9);
  }
  let h = egg(x, v - 0.28, n - 0.2, 0.9, 0.84, 0.6);
  if (h < 0.6) {
    // Jaw first, wide and low, then the skull above it.
    const j = egg(x, v + 0.09, n - 0.32, 0.98, 0.48, 0.54);
    h = smin(h, j, 0.1);
    // The snout runs down from between the eyes.
    if (n > 0.2) h = smin(h, limb(x, v, n, 0, 0.46, 0.64, 0, 0.14, 0.98, 0.13, 0.14), 0.18);
    add(h, 0);
    const f = min(hypot((ax - 0.27) / 0.36, (v - 0.28) / 0.46), hypot(ax / 1.1, (v + 0.3) / 0.46)) * 0.4 - 0.4;
    if (n > 0 && h < 0.1) {
      if (v < 0.75) { paint(f, 1); paint(max(f, v - 0.04 - 0.05 * smooth(0.2, 0, ax) + 0.1 * smooth(0.4, 0.9, ax)), 2); }
      swell(-0.045 * smooth(0.05, 0.0, abs(f)) * smooth(-0.1, 0.1, v));
      paint(max(abs(f) - 0.022, 0.02 - v), 5);
    }
    if (n > 0.2) {
      carve(egg(ax - 0.26, v - 0.24, n - 0.94, 0.12, 0.1, 0.16), 0.08);
      add(egg(ax - 0.3, v - 0.32, n - 0.7, 0.085, 0.115, 0.09), 3);
      add(limb(ax, v, n, 0.24, 0.5, 0.72, 0.36, 0.47, 0.68, 0.045, 0.04), 5);
      add(egg(x, v - 0.14, n - 1.1, 0.12, 0.1, 0.09), 4);
      if (material() === 2 || material() === 1) paint(max(abs(hypot(ax - 0.09, v - 0.02) - 0.09) - 0.02, v - 0.02), 5);
    }
    // Stars on the temples.
    if (ax > 0.4 && n > -0.2) {
      add(princePin(ax, v, n, 0.83, 0.22, 0.52, 0.75, 0.1, 0.27, 0.5, 5, 0.06), 7);
    }
  }
  // Ears like leaves, hollow side up, and a tuft between them.
  if (v > 0.3) {
    const q = poly(ax, v, FOX_EAR) - 0.03, w = n - 0.36 - 0.1 * (ax - 0.6);
    add(smax(q, abs(w) - 0.1, 0.08), 0);
    carve(max(q + 0.09, 0.04 - w - 0.3 * (q + 0.09)), 0.03, 6);
    add(tube(x, v, n, [0.0, 0.84, 0.5, 0.14, 0.06, 1.02, 0.5, 0.1, 0.16, 1.1, 0.56, 0.02]), 0);
  }
  // The end of the scarf on the left, veined like a leaf.
  if (x < -0.4) {
    const p = v + 0.38 - 0.25 * (x + 0.86), q = x + 0.94;
    add(smax(rect(q, p, 0.2, 0.4, 0.06), abs(n - 0.42 + 0.3 * q) - 0.12 + 0.05 * smooth(0.05, 0.02, abs(q)), 0.05), 12);
  }
  if (n > 0 && v < -0.3) add(princeStar(x, v + 0.83, n - 0.57, 0.27, 0.32, 4, 0.05), 11);
  return max(dist(), -z);
}, { step: 0.5 });

// --- KrakenKap: Daed Owl ------------------------------------------------------------------------------
// The owl after an octopus got hold of it: one sleepy eye under a bunch of long feathers, a strap over the skull
// tied to the beak, and a fat arm with cups lying over the other half of the face.

const DAED_ARM = [0.56, 1.0, 0.06, 0.15, 0.84, 0.74, 0.24, 0.21, 0.66, 0.42, 0.46, 0.25, 0.6, 0.1, 0.52, 0.27, 0.84, -0.2, 0.44, 0.23, 0.78, -0.52, 0.48, 0.21, 0.48, -0.68, 0.56, 0.17, 0.2, -0.6, 0.64, 0.08];
const DAED_CUPS = [[0.96, 0.52, 0.42], [0.88, 0.04, 0.66], [1.0, -0.4, 0.5], [0.54, -0.66, 0.7]];
const DAED_PLUMES = [[-0.16, 0.4, -0.46, 0.76, -0.84, 0.84, 0.36, 0.085], [-0.15, 0.31, -0.52, 0.62, -1.02, 0.7, 0.34, 0.095], [-0.16, 0.22, -0.56, 0.48, -1.12, 0.52, 0.34, 0.09], [-0.22, 0.17, -0.6, 0.36, -1.02, 0.36, 0.4, 0.075]];

/** Loose feathers in narrow columns, each column at its own height. */
const daedPlume = (u, w) => {
  const p = u / 0.13 + 1.7 * noise(u * 2.2, w * 2.8, 4, 9), i = floor(p), f = p - i - 0.5, h = w / 0.42 + 0.7 * noise(i * 3.3, 1, 2, 4) + 0.43 * (i & 1), g = h - floor(h);
  return (1 - 3.2 * f * f) * (1 - 0.7 * g);
};

model('790e839f', 'KrakenKap', 'Daed Owl', 'body brow eye pupil lid beak band strap arm sucker claw', { brow: 'body', lid: 'body', band: 'beak', strap: 'body', sucker: 'arm', claw: 'arm' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.3, 1.22, 0.4, 0.2), hypot(x * 0.8, y * 0.8, z * 0.3) - 1.07, 0.18), 0);
  if (dist() < 0.1) {
    // Feathers all the way down.
    const side = n < 0.24 && abs(x) > 0.78, back = n < 0.2 && y > 0.4;
    swell(0.065 * daedPlume(side ? y : x + 0.1 * x * (0.2 - v), side ? z : back ? z - y : v) - 0.02);
  }
  if (n > -0.2) {
    // Strap: up from the beak, then along both edges of the crown.
    const b = max(dist(), 0.38 - n);
    if (v > 0.1 && b < 0.4) add(smax(min(abs(x) - 0.12, line(abs(x), v, 0, 0.92, 0.9, 0.66, 0.1)), b - 0.14, 0.05), 7);
    // The eye with a heavy lid over it and a bag below.
    const e = hypot(x + 0.48, v - 0.06, n - 0.4) - 0.5;
    if (e > 0.12) add(e, 4);
    else {
      carve(egg(x + 0.46, v - 0.06, n - 0.58, 0.34, 0.26, 0.2), 0.06, 0);
      add(egg(x + 0.46, v - 0.03, n - 0.4, 0.28, 0.21, 0.18), 2);
      if (material() === 2) paint(disc(x + 0.42, v - 0.02, 0.11, 0.13), 3);
      add(tube(x, v, n, [-0.84, 0.06, 0.34, 0.06, -0.66, 0.22, 0.46, 0.09, -0.42, 0.22, 0.54, 0.105, -0.16, 0.06, 0.56, 0.06]), 4);
      add(tube(x, v, n, [-0.8, 0.04, 0.36, 0.05, -0.64, -0.14, 0.46, 0.055, -0.4, -0.19, 0.5, 0.055, -0.2, -0.06, 0.52, 0.04]), 4);
    }
    // Feathers for a brow, bunched at the beak and spilling over the corner.
    let d = hypot(x + 0.62, v - 0.54, n - 0.5) - 0.72;
    if (d < 0.12) { d = 9; for (const [a, b, p, q, s, t, e, r] of DAED_PLUMES) d = min(d, tube(x, v, n, [a, b, 0.66, 0.055, p, q, 0.61, r, s, t, e, r])); }
    add(d, 1);
    add(limb(x, v, n, 0.08, 0.2, 0.64, 0.36, 0.46, 0.66, 0.1, 0.09), 1);
    // Beak, bound at the root.
    add(tube(x, v, n, [0, 0.04, 0.62, 0.17, 0, -0.2, 0.74, 0.165, 0, -0.48, 0.7, 0.04]), 5);
    const c = v - 0.08 + 0.3 * (n - 0.6);
    add(smax(egg(x, v - 0.08, n - 0.58, 0.24, 0.28, 0.26), abs(c) - 0.1, 0.05) - 0.016 * sin(atan2(x, n - 0.5) * 14), 6);
  }
  // Two toes of another arm reach round from the left.
  if (x < -0.2) add(min(limb(x, v, n, -1.02, -0.12, 0.2, -0.76, -0.34, 0.46, 0.14, 0.12), limb(x, v, n, -0.86, -0.56, 0.32, -0.5, -0.62, 0.52, 0.15, 0.13)), 10);
  if (x > 0) {
    add(tube(x, v, n, DAED_ARM), 8);
    if (material() === 8 && dist() < 0.08) swell(0.035 * noise(x * 8, v * 8, n * 8, 3) - 0.015);
    for (const [a, c, e] of DAED_CUPS) {
      const p = (x - a) * 0.86 - (n - e) * 0.5, m = (n - e) * 0.86 + (x - a) * 0.5, q = v - c, r = hypot(p, q);
      if (r < 0.3) { add(smax(r - 0.15, abs(m - 0.02) - 0.13, 0.06), 9); carve(max(r - 0.065, 0.04 - m), 0.03, 9); }
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f2f0ec', pupil: '#1c1b1f', beak: '#3a3a40' } });

// --- KrakenKap: Corrupted Owl -------------------------------------------------------------------------
// A smooth, stout, very cross owl: one heavy brow over both eyes, a long egg of a beak, a plaster on its cheek,
// wings folded at its sides and its toes over the edge.

const CORRUPTED_BROW = [0, 0.24, 0.16, 0.36, 0.5, 0.46, 0.84, 0.54, 0.96, 0.68, 0.94, 0.88, 0.66, 0.86, 0.3, 0.88, 0, 0.86];

model('46373cac', 'KrakenKap', 'Corrupted Owl', 'body brow eye pupil beak plaster patch foot', { brow: 'body', patch: 'plaster', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(box(x, y - 0.02, z - 0.6, 0.95, 0.95, 0.72, 0.42), n - 0.36, 0.4), hypot(x * 0.84, y * 0.84, (z - 0.4) * 0.5) - 0.97, 0.3), 0);
  if (n > -0.5) {
    // Round belly, folded wings.
    melt(egg(x, v + 0.24, n - 0.06, 0.94, 0.78, 0.56), 0.3, 0);
    melt(tube(ax, v, n, [0.92, 0.16, 0.04, 0.14, 1.0, -0.16, 0.08, 0.18, 0.9, -0.58, 0.16, 0.11]), 0.07, 0);
    if (n > 0) {
      // Eyes in the shadow of the brow, a crease under each.
      carve(egg(ax - 0.44, v - 0.24, n - 0.66, 0.34, 0.17, 0.2), 0.08, 0);
      add(egg(ax - 0.42, v - 0.22, n - 0.44, 0.22, 0.17, 0.17), 2);
      if (material() === 2) paint(disc(ax - 0.36, v - 0.22, 0.075, 0.09), 3);
      melt(tube(ax, v, n, [0.2, 0.02, 0.58, 0.05, 0.46, -0.01, 0.54, 0.06, 0.74, 0.1, 0.38, 0.04]), 0.14, 0);
    }
    const s = poly(ax, v, CORRUPTED_BROW) - 0.05, l = 0.6 - 0.24 * smooth(0.4, 1.0, ax) - 0.3 * smooth(0.5, 1.0, v);
    add(smax(s, abs(n - l + 0.16) - 0.22, 0.3) - 0.055, 1);
    if (n > 0.2 && ax < 0.2) carve(limb(x, v, n, 0, 0.3, 0.72, 0, 0.9, 0.5, 0.03), 0.12);
    if (n > 0) {
      add(egg(x, v - 0.02, n - 0.62, 0.165, 0.36, 0.18), 4);
      // The plaster, tilted across one cheek.
      const p = (x - 0.6) * 0.84 + (v + 0.18) * 0.54, q = (v + 0.18) * 0.84 - (x - 0.6) * 0.54;
      add(smax(rect(p, q, 0.27, 0.13, 0.125), abs(n - 0.54 + 0.5 * p) - 0.09, 0.07) * 0.9, 5);
      if (material() === 5) paint(max(rect(p - 0.03, q, 0.1, 0.085, 0.02), 0.5 - n - 0.5 * p), 6);
    }
  }
  // Four toes to a foot.
  if (y < -0.4) {
    const t = ax - 0.42, k = every(t, 4, 0.155), o = t - k;
    add(egg(k, y + 0.98 - 0.9 * o * o, z - 0.1 - 0.1 * abs(o), 0.1, 0.17, 0.11), 7);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#f2f0ec' } });

// --- KrakenKap: SharkBoy ------------------------------------------------------------------------------
// A boy with a square head and shark's teeth: short twisted locks all over, crooked thick brows, a knob of a nose,
// and a grin over a jutting chin, with pads and studs along the jaw.

const SHARKBOY_LOCKS = [[-0.92, 0.66, 0.26], [-0.62, 0.62, 0.46], [-0.3, 0.64, 0.54], [0.02, 0.68, 0.57], [0.34, 0.68, 0.54], [0.66, 0.6, 0.46], [0.94, 0.62, 0.26], [-0.46, 0.94, 0.42], [-0.06, 0.98, 0.46], [0.38, 0.98, 0.42], [0.82, 0.92, 0.2], [-0.84, 0.94, 0.14]];
const SHARKBOY_TEETH = [[-0.44, 0.075, 0.12], [-0.28, 0.09, 0.19], [-0.09, 0.095, 0.17], [0.1, 0.1, 0.21], [0.29, 0.085, 0.17], [0.44, 0.07, 0.12]];

/** A lock from the crown to (a, b, c), twisted like rope and blunt at the end. */
const sharkboyLock = (x, v, n, a, b, c) => {
  const ax = a * 0.45, av = 1.0 + 0.1 * (b - 0.6), an = 0.26, dx = a - ax, dv = b - av, dn = c - an, l = hypot(dx, dv, dn);
  const t = clamp(((x - ax) * dx + (v - av) * dv + (n - an) * dn) / (l * l)), d = hypot(x - ax - dx * t, v - av - dv * t, n - an - dn * t) - 0.175;
  if (d > 0.07) return d;
  const s = t * l * 5 + 1.6 * (x - ax - dx * t) + a * 3, f = s - floor(s);
  return d + 0.05 * smooth(0.28, 0, min(f, 1 - f));
};

model('45d2ee97', 'KrakenKap', 'SharkBoy', 'body hair brow eye pupil tooth mouth pad stud', { eye: 'body', tooth: 'body', stud: 'pad' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.2, 0.36, 0.2), 0);
  // Pads round the corners of the jaw, studs outside them.
  if (z < 0.85) {
    const q = line(ax, v, 0.92, -0.2, 0.66, -1.1, 0.2);
    if (n > -0.6 && dist() < 0.3) raise(max(q, v + 0.12), 0.07, 7, 0.06);
    add(min(ball(ax - 1.02, y + 0.5, z - 0.62, 0.11), ball(ax - 1.04, y + 0.62, z - 0.24, 0.11), ball(ax - 0.34, y + 1.05, z - 0.08, 0.09)), 8);
  }
  add(smax(egg(ax - 0.96, v - 0.2, n - 0.12, 0.17, 0.26, 0.2), -egg(ax - 0.99, v - 0.2, n - 0.32, 0.08, 0.15, 0.14), 0.05), 0);
  if (n > 0) {
    // Forehead and cheeks, then the chin thrust out below the mouth.
    melt(egg(x, v - 0.24, n - 0.12, 0.84, 0.5, 0.36), 0.12, 0);
    melt(egg(ax - 0.44, v + 0.14, n - 0.36, 0.34, 0.2, 0.2), 0.12, 0);
    melt(tube(ax, v, n, [0, -0.8, 0.46, 0.16, 0.36, -0.78, 0.42, 0.16, 0.64, -0.62, 0.32, 0.12]), 0.14, 0);
    const m = v + 0.48 - 0.2 * x * x - 0.08 * x;
    carve(smax(disc(x, m, 0.62, 0.125), 0.3 - n, 0.04), 0.04, 6);
    if (abs(m) < 0.3) for (const [a, w, h] of SHARKBOY_TEETH) add(max((abs(x - a) - w * (m + h - 0.08) / h) * 0.9, m - 0.12, -0.08 - m - h + 0.16, abs(n - 0.54 + 0.3 * x * x) - 0.05), 5);
    melt(tube(ax, v, n, [0, -0.31, 0.58, 0.08, 0.36, -0.28, 0.52, 0.075, 0.7, -0.2, 0.38, 0.05]), 0.05, 0);
    carve(tube(ax, v, n, [0.2, -0.08, 0.64, 0.02, 0.5, -0.17, 0.6, 0.025, 0.78, -0.4, 0.42, 0.02]), 0.05, 0);
    // Narrow eyes under brows that hook down in the middle.
    carve(egg(ax - 0.36, v - 0.09, n - 0.68, 0.2, 0.1, 0.16), 0.06, 0);
    add(egg(ax - 0.36, v - 0.08, n - 0.46, 0.17, 0.1, 0.11), 3);
    if (material() === 3) paint(disc(ax - 0.33, v - 0.08, 0.075), 4);
    add(tube(ax, v, n, [0.12, 0.18, 0.62, 0.05, 0.17, 0.32, 0.58, 0.085, 0.38, 0.32, 0.54, 0.09, 0.64, 0.2, 0.42, 0.06]), 2);
    add(ball(x, v + 0.1, n - 0.64, 0.155), 0);
  }
  if (v > 0.2) {
    add(egg(x, v - 0.94, n - 0.12, 0.84, 0.24, 0.36), 1);
    let d = 9;
    for (const [a, b, c] of SHARKBOY_LOCKS) if (abs(x - a) < 0.8) d = min(d, sharkboyLock(x, v, n, a, b, c));
    add(d * 0.85, 1);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { brow: '#1c1b1f', pupil: '#1c1b1f', mouth: '#1e1a1c' } });

// --- KrakenKap: Gummies -------------------------------------------------------------------------------
// A girl with her cheeks full, taped shut with a cross: one huge shining eye, a fringe over the other,
// and a flying cap with goggles pushed up on top and a cog at each ear.

const GUMMIES_LOCKS = [[0.08, 0.52, 0.0, 0.34, 0.1, 0.16], [0.22, 0.54, 0.2, 0.28, 0.32, 0.02], [0.36, 0.52, 0.42, 0.22, 0.5, -0.08], [0.5, 0.48, 0.62, 0.2, 0.6, -0.1]];

model('2ecbab66', 'KrakenKap', 'Gummies', 'body strap goggle gear skin cheek brow hair eye shine cross', { goggle: 'strap', gear: 'goggle', cheek: 'skin', brow: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.3, 1.22, 0.38, 0.2), hypot(x * 0.8, y * 0.8, z * 0.3) - 1.07, 0.18), 0);
  if (n > -0.4) {
    // The opening of the cap: a rolled rim with a groove outside it.
    const f = rect(x, v + 0.22, 0.76, 0.8, 0.44);
    if (n > 0) {
      melt(max(hypot(f - 0.04, n - 0.38) - 0.09, -0.9 - v), 0.06, 0);
      carve(max(abs(f - 0.17) - 0.02, 0.3 - n), 0.05, 0);
      carve(max(f, 0.2 - n), 0.04, 0);
      add(smax(egg(x, v + 0.18, n - 0.08, 0.88, 0.94, 0.38), f - 0.03, 0.04), 4);
    }
    // Strap over the crown, plate and lenses on it.
    const g = v - 0.9 + 0.34 * x * x + 0.4 * ax ** 6, b = dist();
    if (v > -0.1) { add(smax(abs(g) - 0.12, b - 0.09, 0.05) * 0.8, 1); if (material() === 1) swell(-0.02 * smooth(0.03, 0.015, abs(abs(g) - 0.07))); }
    if (v > 0.5) {
      add(smax(rect(x, g, 0.46, 0.115, 0.06), b - 0.17, 0.05) * 0.8, 2);
      const l = hypot(ax - 0.21, g + 0.02);
      add(smax(l - 0.175, b - 0.3, 0.04) * 0.8, 2);
      if (material() === 2 && l < 0.115) swell(-0.03);
      add(smax(disc(ax - 0.6, g, 0.08), b - 0.19, 0.05) * 0.8, 2);
    }
    // A buckle on one side.
    if (x > 0.5) add(tube(x, v, n, [0.98, 0.58, 0.2, 0.1, 1.06, 0.4, 0.3, 0.08, 0.96, 0.3, 0.38, 0.1]), 2);
  }
  // Cogs over the ears.
  if (ax > 0.7) {
    const p = y + 0.34, q = z - 0.52, r = hypot(p, q);
    if (r < 0.5) { add(smax(r - 0.24 - 0.018 * cos(atan2(q, p) * 12), abs(ax - 0.98) - 0.12, 0.04), 3); carve(max(abs(r - 0.13) - 0.025, 1.04 - ax), 0.03, 3); }
  }
  if (n > 0) {
    // Cheeks like two balls, a small chin between them.
    melt(egg(x, v + 0.78, n - 0.34, 0.24, 0.17, 0.2), 0.08, 4);
    melt(egg(ax - 0.46, v + 0.5, n - 0.4, 0.44, 0.4, 0.36), 0.06, 5);
    add(ball(x + 0.02, v + 0.12, n - 0.52, 0.11), 4);
    // The one eye.
    add(egg(x + 0.38, v - 0.08, n - 0.4, 0.21, 0.22, 0.1), 8);
    add(min(ball(x + 0.41, v - 0.16, n - 0.5, 0.085), ball(x + 0.32, v - 0.02, n - 0.5, 0.06)), 9);
    add(tube(x, v, n, [-0.66, 0.08, 0.36, 0.05, -0.63, 0.28, 0.42, 0.075, -0.44, 0.4, 0.46, 0.085, -0.2, 0.38, 0.48, 0.05]), 6);
    // The fringe hangs in thick locks.
    let d = 9;
    for (const [a, b, c, e, g, h] of GUMMIES_LOCKS) d = min(d, tube(x, v, n, [a, b, 0.4, 0.11, c, e, 0.54, 0.125, g, h, 0.52, 0.04]));
    add(d, 7);
    // Two strips of tape across the mouth.
    const p = (x + 0.03 + v + 0.56) * 0.707, q = (v + 0.56 - x - 0.03) * 0.707;
    add(min(box(p, q, n - 0.62, 0.235, 0.062, 0.06, 0.03), box(p, q, n - 0.62, 0.062, 0.235, 0.06, 0.03)), 10);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#1c1b1f', shine: '#f4f2ee' } });

// --- KrakenKap: Takeover Cacodemon --------------------------------------------------------------------
// The cacodemon squared off into a rough block with something living in its mouth: thick arms with cups
// curl out under a crooked row of fangs.

const TAKEOVER_TEETH = [[-0.56, 0.08, 0.2], [-0.37, 0.1, 0.26], [-0.16, 0.115, 0.33], [0.06, 0.105, 0.28], [0.26, 0.11, 0.34], [0.45, 0.08, 0.22], [0.6, 0.065, 0.2]];
const TAKEOVER_LEFT = [-0.16, -0.5, 0.36, 0.16, -0.4, -0.78, 0.42, 0.19, -0.72, -0.76, 0.4, 0.19, -0.93, -0.48, 0.32, 0.15, -0.95, -0.2, 0.32, 0.1, -0.86, -0.04, 0.38, 0.035];
const TAKEOVER_MIDDLE = [0.02, -0.5, 0.38, 0.17, 0.06, -0.78, 0.44, 0.17, 0.14, -1.06, 0.36, 0.11];
const TAKEOVER_RIGHT = [0.3, -0.46, 0.38, 0.18, 0.5, -0.62, 0.44, 0.17, 0.52, -0.84, 0.4, 0.14, 0.38, -0.94, 0.4, 0.07];
const TAKEOVER_LAST = [0.6, -0.4, 0.34, 0.14, 0.82, -0.46, 0.34, 0.13, 0.94, -0.66, 0.26, 0.09];
const TAKEOVER_CUPS = [[-0.78, -0.55, 0.6, 0.11], [-0.55, -0.6, 0.62, 0.11], [0.34, -0.76, 0.6, 0.09], [0.42, -0.94, 0.52, 0.085]];

model('43e58b5f', 'KrakenKap', 'Takeover Cacodemon', 'body horn eye iris pupil tooth arm sucker spike mouth', { iris: 'eye', arm: 'body', sucker: 'tooth', spike: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.1, 1.22, 0.4, 0.1), 0);
  if (n > 0) {
    // The mouth is open all along the bottom.
    carve(max(rect(x, v + 0.66, 0.72, 0.36, 0.14), 0.18 - n), 0.05, 9);
    melt(tube(x, v, n, [-0.86, -0.22, 0.3, 0.08, -0.4, -0.28, 0.42, 0.1, 0.1, -0.3, 0.44, 0.1, 0.6, -0.22, 0.4, 0.1, 0.9, -0.2, 0.28, 0.07]), 0.1, 0);
    // One eye, pinched between thick lids.
    melt(egg(x, v - 0.06, n - 0.36, 0.52, 0.33, 0.16), 0.12, 0);
    carve(egg(x, v - 0.06, n - 0.6, 0.38, 0.2, 0.2), 0.04, 0);
    add(egg(x, v - 0.06, n - 0.42, 0.33, 0.18, 0.15), 2);
    if (material() === 2) { paint(disc(x, v - 0.06, 0.16, 0.15), 3); paint(disc(x, v - 0.06, 0.07, 0.1), 4); }
    melt(tube(ax, v, n, [0, 0.29, 0.5, 0.08, 0.28, 0.23, 0.48, 0.07, 0.48, 0.07, 0.4, 0.04]), 0.06, 0);
  }
  if (dist() < 0.08 && material() === 0) swell(0.035 * noise(x * 8, y * 8, z * 8, 3) + 0.02 * noise(x * 4, v * 14, n * 4, 6) - 0.028);
  // Four horns on the crown, two spikes at the bottom corners.
  add(min(limb(ax, v, n, 0.44, 0.52, 0.34, 0.6, 0.84, 0.76, 0.16, 0.035), limb(ax, v, n, 0.8, 0.74, 0.14, 1.04, 0.98, 0.5, 0.15, 0.035)), 1);
  add(limb(ax, y, z, 0.84, -0.7, 0.2, 1.07, -0.96, 0.2, 0.14, 0.03), 8);
  if (n > 0) {
    add(min(tube(x, v, n, TAKEOVER_LEFT), tube(x, v, n, TAKEOVER_MIDDLE), tube(x, v, n, TAKEOVER_RIGHT), tube(x, v, n, TAKEOVER_LAST)), 6);
    for (const [a, b, c, r] of TAKEOVER_CUPS) { const e = hypot(x - a, v - b); if (e < 0.3) { add(smax(e - r, abs(n - c + 0.04) - 0.08, 0.04), 7); carve(max(e - r * 0.42, c - 0.03 - n), 0.02, 7); } }
    const m = v + 0.3 - 0.08 * x * x;
    if (abs(m) < 0.4) for (const [a, w, h] of TAKEOVER_TEETH) add(max((abs(x - a) - w * (1 + (m - 0.02) / h)) * 0.9, m - 0.04, abs(n - 0.54 + 0.2 * x * x) - 0.06), 5);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { tooth: '#f2efe8', mouth: '#1c181c', pupil: '#1c1b1f' } });

// --- Archetype: the Kolkrabba arms --------------------------------------------------------------------
// Drawn unrolled: s runs round the block (0 the middle of the front, 1.8 the middle of the right side), h up it.

const kolkroyalSpot = (s, h, o) => {
  const t = (s * PI) / 3.6, c = cos(t), k = sin(t), w = (1.08 - 0.45 * h + o) / (c ** 4 + k ** 4) ** 0.25;
  return [w * k, 0.03 - w * c, h];
};
const KOLKROYALARMS = [
  // The big spiral on the left front corner.
  [-0.34, 0.07, 0.12, -0.36, 0.3, 0.145, -0.36, 0.58, 0.15, -0.52, 0.85, 0.155, -0.82, 0.95, 0.155, -1.12, 0.84, 0.15, -1.24, 0.56, 0.145, -1.08, 0.3, 0.135, -0.82, 0.28, 0.115, -0.7, 0.46, 0.09, -0.8, 0.6, 0.065],
  // Two that hump over on the left side and end in a ring near the foot, and a stump behind them.
  [-0.7, 1.12, 0.15, -1.2, 1.14, 0.155, -1.58, 1.0, 0.155, -1.68, 0.74, 0.145, -1.52, 0.5, 0.135, -1.46, 0.28, 0.12, -1.6, 0.12, 0.11, -1.82, 0.18, 0.1, -1.82, 0.37, 0.08, -1.68, 0.38, 0.06],
  [-1.3, 1.22, 0.15, -1.8, 1.14, 0.155, -2.12, 0.94, 0.15, -2.1, 0.66, 0.14, -1.98, 0.44, 0.13, -2.08, 0.22, 0.12, -2.32, 0.22, 0.11, -2.4, 0.44, 0.1, -2.24, 0.54, 0.07],
  [-2.0, 1.2, 0.15, -2.5, 1.08, 0.155, -2.74, 0.82, 0.15, -2.74, 0.5, 0.14, -2.6, 0.34, 0.12],
  // In front: a curl beside the trunk that runs on into a wide loop.
  [0.1, 0.4, 0.06, 0.0, 0.52, 0.085, 0.04, 0.7, 0.105, 0.22, 0.74, 0.12, 0.33, 0.58, 0.13, 0.34, 0.36, 0.13, 0.48, 0.17, 0.13, 0.7, 0.18, 0.13, 0.84, 0.36, 0.13, 0.8, 0.58, 0.13],
  // The right front corner: over from the back, a sharp turn under the eye, back again and down into a ring.
  [1.75, 1.18, 0.15, 1.3, 1.06, 0.155, 0.86, 1.02, 0.155, 0.64, 0.86, 0.15, 0.76, 0.7, 0.145, 1.06, 0.7, 0.145, 1.34, 0.72, 0.145, 1.54, 0.54, 0.14, 1.5, 0.28, 0.125, 1.28, 0.16, 0.11, 1.1, 0.28, 0.095, 1.16, 0.44, 0.07],
  [1.5, 1.24, 0.15, 2.0, 1.12, 0.155, 2.26, 0.88, 0.15, 2.18, 0.62, 0.14, 1.98, 0.44, 0.13, 1.96, 0.22, 0.12, 2.2, 0.13, 0.11, 2.42, 0.3, 0.095, 2.3, 0.46, 0.065],
  [2.2, 1.2, 0.15, 2.7, 1.04, 0.155, 2.86, 0.74, 0.145, 2.72, 0.42, 0.13, 2.86, 0.2, 0.11],
  [3.2, 1.1, 0.15, 3.42, 0.8, 0.15, 3.3, 0.45, 0.13, 3.45, 0.2, 0.11], [3.7, 1.1, 0.15, 4.0, 0.8, 0.15, 3.9, 0.45, 0.13, 4.05, 0.2, 0.11],
];
/** Rounds the arms off and cuts them into short runs, each with the ball it fits in. */
const kolkroyalRig = (arms, lift, fat, spot = kolkroyalSpot) => arms.flatMap((a) => {
  const p = [], out = [], at = (i, j) => a[clamp(i, 0, a.length / 3 - 1) * 3 + j];
  for (let i = 0; i < a.length / 3 - 1; i++) for (let j = 0; j < 3; j++) {
    const t = j / 3, q = [0, 1, 2].map((k) => { const b = at(i - 1, k), c = at(i, k), d = at(i + 1, k), e = at(i + 2, k); return 0.5 * (2 * c + (d - b) * t + (2 * b - 5 * c + 4 * d - e) * t * t + (3 * c - b - 3 * d + e) * t * t * t); });
    p.push([...spot(q[0], q[1], lift), q[2] * fat]);
  }
  p.push([...spot(at(1e9, 0), at(1e9, 1), lift), at(1e9, 2) * fat]);
  for (let i = 0; i < p.length - 1; i += 3) {
    const r = p.slice(i, i + 4), c = [0, 1, 2].map((k) => r.reduce((s, e) => s + e[k], 0) / r.length);
    out.push({ c, r: max(...r.map((e) => hypot(e[0] - c[0], e[1] - c[1], e[2] - c[2]) + e[3])), v: r.slice(1).flatMap((e, j) => { const q = r[j], d = [0, 1, 2, 3].map((k) => e[k] - q[k]); return [...q, ...d, 1 / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)]; }) });
  }
  return out;
});
/** The nearest arm, if one is nearer than d. */
const kolkroyalNear = (x, y, z, rig, d) => {
  for (const { c, r, v } of rig) {
    const a = x - c[0], b = y - c[1], e = z - c[2], q = d + r;
    if (q <= 0 || a * a + b * b + e * e >= q * q) continue;
    for (let i = 0; i < v.length; i += 9) {
      const X = x - v[i], Y = y - v[i + 1], Z = z - v[i + 2], t = clamp((X * v[i + 4] + Y * v[i + 5] + Z * v[i + 6]) * v[i + 8]), f = X - v[i + 4] * t, g = Y - v[i + 5] * t, h = Z - v[i + 6] * t;
      d = min(d, sqrt(f * f + g * g + h * h) - v[i + 3] - v[i + 7] * t);
    }
  }
  return d;
};
let kolkroyalU = 0, kolkroyalW = 0, kolkroyalN = 0;
/** Moves to an eye: U runs outwards along it, W up, N out of the head. */
const kolkroyalEye = (ax, y, z, cx, cy, cz) => {
  const a = ax - cx, b = y - cy, c = z - cz;
  kolkroyalU = 0.844 * a + 0.537 * b; kolkroyalW = -0.332 * a + 0.522 * b + 0.786 * c; kolkroyalN = 0.42 * a - 0.66 * b + 0.62 * c;
};
/** Head and trunk of the family, with a bump of brow over each eye. */
const kolkroyalHead = (x, y, z, ax, m) => {
  melt(egg(x, y - 0.18, z - 1.04, 0.68, 0.68, 0.6), 0.03, m);
  melt(limb(x, y, z, 0, -0.26, 1.28, 0, -0.86, 0.74, 0.33, 0.21), 0.14, m);
  melt(egg(ax - 0.42, y + 0.22, z - 1.4, 0.24, 0.24, 0.17), 0.16, m);
};
const KOLKROYALRIG = kolkroyalRig(KOLKROYALARMS, 0, 1);

// --- KrakenKap: Tentacle Threadward -------------------------------------------------------------------
// The sewn-up lump of a head again, one eye round and one screwed up, but below the chin it is all arms:
// one laid across from the left, a pair hanging in the middle, one curled up on the right, dotted with cups.

const TENTACLETHREADARMS = [
  [-0.95, -0.02, 0.14, -0.84, -0.18, 0.165, -0.62, -0.36, 0.175, -0.4, -0.5, 0.165, -0.28, -0.6, 0.11],
  [-0.4, -0.6, 0.13, -0.66, -0.62, 0.16, -0.86, -0.7, 0.16, -0.88, -0.88, 0.16, -0.72, -0.98, 0.15, -0.6, -0.9, 0.12],
  [-0.02, -0.52, 0.15, -0.18, -0.64, 0.18, -0.3, -0.82, 0.175, -0.26, -0.98, 0.15, -0.1, -1.06, 0.12, 0.04, -1.04, 0.07],
  [0.04, -0.54, 0.11, 0.13, -0.7, 0.115, 0.17, -0.86, 0.105, 0.2, -0.96, 0.07],
  [0.12, -0.52, 0.12, 0.36, -0.42, 0.16, 0.62, -0.3, 0.18, 0.86, -0.36, 0.175, 0.96, -0.58, 0.16, 0.92, -0.82, 0.145, 0.74, -0.99, 0.13, 0.5, -1.03, 0.1, 0.36, -0.96, 0.06],
];
// Cups: x, how far up the face, half length, half width, tilt.
const TENTACLETHREADCUPS = [[-0.9, -0.36, 0.1, 0.055, 1.1], [-0.72, -0.54, 0.12, 0.065, 0.9], [-0.06, -0.92, 0.13, 0.05, -0.9], [0.0, -0.72, 0.07, 0.04, -1.2], [0.46, -0.6, 0.12, 0.055, -0.15], [0.68, -0.54, 0.08, 0.065, 0], [0.84, -0.54, 0.08, 0.08, 0], [0.76, -0.78, 0.055, 0.12, 0.3], [0.58, -0.9, 0.1, 0.05, 0.5]];
const tentaclethreadBlock = (x, y, z) => smax(wedge(x, y, z, 0.92, 0.32, 1.26, 0.42, 0.26), hypot(x * 0.8, y * 0.8, z * 0.3) - 1.08, 0.2);
/** From a place on the face (x, and v up it) to the skin of the block, lifted off it by o. */
const tentaclethreadSpot = (x, v, o) => {
  let n = 1.3;
  while (n > -0.4 && tentaclethreadBlock(x, v * C - n * S, 0.6 + v * S + n * C) > 0) n -= 0.01;
  n += o;
  return [x, v * C - n * S, 0.6 + v * S + n * C];
};
const TENTACLETHREADRIG = kolkroyalRig(TENTACLETHREADARMS, 0.04, 1, tentaclethreadSpot);
const TENTACLETHREADDOTS = TENTACLETHREADCUPS.map(([x, v, a, b, t]) => [...tentaclethreadSpot(x, v, 0), a, b, cos(t), sin(t)]);

model('e7240ed6', 'KrakenKap', 'Tentacle Threadward', 'body arm cup staple eye socket', { arm: 'body', staple: 'cup', socket: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(tentaclethreadBlock(x, y, z), 0);
  if (dist() > 0.45) return dist() - 0.33;
  if (n > -0.1 && v > -0.6) {
    // A snout with two holes in it, creases running up to the crown, cheeks and a chin that hang over the arms.
    melt(egg(x + 0.08, v + 0.02, n - 0.44, 0.27, 0.2, 0.25), 0.12, 0);
    melt(limb(x, v, n, -0.08, 0.02, 0.44, -0.04, 0.62, 0.36, 0.13, 0.1), 0.12, 0);
    melt(egg(x, v + 0.22, n - 0.3, 0.8, 0.32, 0.28), 0.08, 0);
    carve(egg(abs(x + 0.09) - 0.115, v + 0.0, n - 0.66, 0.055, 0.055, 0.1), 0.02, 5);
    // The open eye, and the other under a brow pulled down towards the nose.
    carve(egg(x + 0.62, v - 0.3, n - 0.5, 0.22, 0.25, 0.2), 0.05, 5);
    add(ball(x + 0.62, v - 0.26, n - 0.34, 0.17), 4);
    carve(egg(x - 0.54, v - 0.2 - 0.3 * (x - 0.54), n - 0.52, 0.22, 0.13, 0.16), 0.04, 5);
    add(egg(x - 0.55, v - 0.18 - 0.3 * (x - 0.54), n - 0.42, 0.185, 0.13, 0.14), 4);
    melt(egg(x - 0.5, v - 0.4 - 0.36 * (x - 0.5), n - 0.34, 0.36, 0.11, 0.2), 0.08, 0);
    if (v > 0.12) carve(max(min(abs(x + 0.24 - 0.12 * v), abs(x - 0.04 - 0.06 * v)) - 0.012, 0.3 - n, v - 0.8), 0.03, 0);
  }
  if (dist() < 0.04 && material() === 0) swell(0.012 * noise(x * 6, y * 6, z * 6, 3) + 0.01 * sin(x * 22 + 5 * noise(x * 2, v * 2, 1, 4)) * noise(x * 4, v * 3, z * 3, 3));
  if (v < 0.4) {
    add(kolkroyalNear(x, y, z, TENTACLETHREADRIG, dist() + 0.02), 1);
    if (dist() < 0.12) for (const [a, b, c, l, w, p, q] of TENTACLETHREADDOTS) {
      const X = x - a, Y = y - b, H = z - c;
      if (X * X + Y * Y + H * H > 0.1) continue;
      const e = Y * C + H * S;
      add(smax(disc(X * p + e * q, e * p - X * q, l, w), abs(dist()) - 0.035, 0.03), 2);
    }
  }
  if (v > 0.4) add(min(limb(x, v, n, 0.31, 0.84, 0.22, 0.33, 0.96, 0.1, 0.085), limb(x, v, n, 0.6, 0.74, 0.2, 0.66, 0.86, 0.1, 0.085), limb(x, v, n, 0.86, 0.5, 0.12, 0.96, 0.58, 0.02, 0.085)), 3);
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#f1efec' } });

// --- KrakenKap: Keyraline -----------------------------------------------------------------------------
// A tall plain key with a scooped top of cracked ground, and lying across it an old door key whose bow is a
// button with four holes.

const KEYRALINEHOLES = [[-0.085, 0.085], [0.085, 0.085], [-0.085, -0.085], [0.085, -0.085]];

model('528bb1ca', 'KrakenKap', 'Keyraline', 'body top key hole', { top: 'body', hole: 'key' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.035, 0.06, 1.2), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (z > 1.0) {
    paint(rect(x, y - 0.04, 0.66, 0.66, 0.08), 1);
    // p runs up the key from its tip, q across it.
    const X = x + 0.4, Y = y + 0.5, p = 0.63 * X + 0.777 * Y, q = 0.777 * X - 0.63 * Y, h = z - 1.15, r = hypot(p - 1.12, q);
    if (h < 0.4) {
      const shaft = max(abs(q) - 0.085, -p + 0.03 + 0.5 * max(0, 0.05 - abs(q)), p - 0.92), bit = poly(p, q, [0.0, 0.04, 0.0, 0.1, 0.12, 0.2, 0.42, 0.24, 0.34, 0.16, 0.3, 0.04]);
      add(smax(min(shaft, bit), abs(h) - 0.115, 0.05), 2);
      melt(limb(p, q, h, 0.12, 0, 0.06, 0.86, 0, 0.06, 0.085, 0.09), 0.03, 2);
      add(smax(r - 0.285, abs(h) - 0.12, 0.05), 2);
      add(hypot(r - 0.245, h - 0.11) - 0.05, 2);
      melt(min(limb(p, q, h, 0.8, -0.1, 0.06, 0.8, 0.1, 0.06, 0.055), limb(p, q, h, 0.9, -0.11, 0.06, 0.9, 0.11, 0.06, 0.055)), 0.02, 2);
      if (r < 0.2) for (const [a, b] of KEYRALINEHOLES) carve(max(hypot(p - 1.12 - a, q - b) - 0.05, 0.02 - h), 0.02, 3);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Archetype: Kolkrabba (Cipher) --------------------------------------------------------------------
// The octopus as a masked agent: a smooth hood down to the brow and, under its rim, a face cut like a gem
// with a narrow slanted eye on either side.

const KOLKCIPHERRIG = kolkroyalRig(KOLKROYALARMS, 0.01, 1, (s, h, o) => kolkroyalSpot(s, h * 0.86, o));

model('c047a4', 'Archetype', 'Kolkrabba (Cipher)', 'body hood rim mask eye base', { hood: 'body', rim: 'hood', eye: 'hood', base: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.66, 0.1, 0, 1.0), 5);
  if (dist() > 0.9) return dist() - 0.75;
  add(kolkroyalNear(x, y, z, KOLKCIPHERRIG, dist() + 0.02), 0);
  if (z > 0.3) {
    const h = egg(x, y - 0.16, z - 1.08, 0.75, 0.74, 0.66), cut = 0.19 - 0.935 * y - 0.353 * z;
    if (y < 0.2) {
      // Flat facets that meet in a point between the eyes.
      const Y = y + 0.86, Z = z - 1.2;
      const d = max(0.8 * Z - 0.6 * Y, 0.44 * ax - 0.9 * Y, 0.887 * (ax - 0.56) - 0.388 * (y + 0.42) - 0.25 * Z, 0.68 * (ax - 0.16) - 0.45 * Y + 0.57 * Z, 0.4 - z, -cut - 0.05);
      add(d - 0.01, 3);
      const p = ax - 0.3, w = z - 1.11 - 0.3 * p;
      if (material() === 3) paint(max(hypot(p, w - 0.09) - 0.185, hypot(p, w + 0.09) - 0.185), 4);
    }
    const s = abs(ax - 0.25);
    add(smax(h + (s < 0.03 ? 0.022 : 0), cut, 0.03), 1);
    add(hypot(h + 0.005, cut) - 0.055, 2);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { mask: '#1c1b20' } });

// --- Archetype: Kolkrabba (Geode) ---------------------------------------------------------------------
// The octopus with the top of its head broken open: a bowl full of crystals behind the trunk, and an eye
// of the same stone under a heavy fold.

const KOLKGEODES = [
  [0.0, 0.26, 0.0, 0.05, 0.64, 0.17], [-0.24, 0.2, -0.4, -0.12, 0.56, 0.15], [0.26, 0.2, 0.42, -0.1, 0.58, 0.155], [0.02, 0.02, 0.05, -0.42, 0.46, 0.145], [-0.17, 0.44, -0.3, 0.34, 0.56, 0.15],
  [0.2, 0.46, 0.32, 0.36, 0.56, 0.15], [-0.4, 0.06, -0.72, -0.4, 0.38, 0.13], [0.42, 0.04, 0.74, -0.42, 0.38, 0.13], [-0.42, 0.36, -0.8, 0.2, 0.44, 0.14], [0.45, 0.34, 0.8, 0.2, 0.44, 0.14],
  [-0.2, -0.04, -0.35, -0.6, 0.34, 0.115], [0.24, -0.05, 0.4, -0.6, 0.34, 0.115], [0.0, 0.62, 0.0, 0.75, 0.44, 0.14], [-0.36, 0.56, -0.6, 0.65, 0.4, 0.13], [0.38, 0.56, 0.62, 0.65, 0.4, 0.13],
].map(([a, b, p, q, l, r]) => { const k = hypot(p, q, 1), c = p / k, d = q / k, e = 1 / k, f = hypot(e, c); return [a, b, 1.06, c, d, e, e / f, 0, -c / f, (d * c) / -f, f, (d * e) / -f, l, r]; });
/** Six-sided crystals with a point on top: the nearest, if one is nearer than o. */
const kolkgeodeStones = (x, y, z, o) => {
  for (const g of KOLKGEODES) {
    const a = x - g[0], b = y - g[1], c = z - g[2], h = a * g[3] + b * g[4] + c * g[5];
    if (h > g[12] + o || a * a + b * b + c * c > (g[12] + 0.05 + o) ** 2) continue;
    const p = abs(a * g[6] + c * g[8]), q = a * g[9] + b * g[10] + c * g[11], s = max(p, 0.5 * p + 0.866 * abs(q)) - g[13];
    o = min(o, max(s, 0.82 * (s + g[13]) + 0.57 * (h - g[12]), -h - 0.1));
  }
  return o;
};

model('1a129d75', 'Archetype', 'Kolkrabba (Geode)', 'body crystal eye rim base', { rim: 'body', base: 'body', eye: 'crystal' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.66, 0.1, 0, 1.0), 4);
  if (dist() > 0.9) return dist() - 0.75;
  add(kolkroyalNear(x, y, z, KOLKROYALRIG, dist() + 0.02), 0);
  if (z > 0.3) {
    melt(egg(x, y - 0.2, z - 0.94, 0.74, 0.72, 0.42), 0.04, 0);
    melt(limb(x, y, z, 0, -0.24, 1.3, 0, -0.88, 0.76, 0.3, 0.23), 0.12, 0);
    // The bowl, open a little lower at the sides.
    const a = atan2(y - 0.24, x), lip = disc(x, y - 0.24, 0.57 + 0.03 * sin(a * 5 + 1), 0.52 + 0.03 * sin(a * 4));
    if (z > 0.9) {
      melt(hypot(lip - 0.05, z - 1.22 - 0.05 * sin(a * 3 + 0.6)) - 0.09, 0.08, 3);
      carve(max(lip, 1.08 - z), 0.04, 3);
      add(kolkgeodeStones(x, y, z, dist()), 1);
    }
    if (dist() < 0.5 && y < 0.2) {
      kolkroyalEye(ax, y, z, 0.44, -0.42, 1.12);
      const u = kolkroyalU, w = kolkroyalW - 0.2 * u, n = kolkroyalN;
      carve(egg(u, w, n - 0.16, 0.24, 0.16, 0.16), 0.04, 0);
      add(egg(u, w, n - 0.06, 0.205, 0.135, 0.12), 2);
      melt(tube(u, w, n, [-0.24, 0.02, 0.1, 0.07, -0.06, 0.16, 0.1, 0.085, 0.14, 0.17, 0.06, 0.08, 0.26, 0.06, 0.0, 0.06]), 0.06, 0);
      melt(limb(u, w, n, -0.18, -0.13, 0.06, 0.18, -0.14, 0.02, 0.04, 0.04), 0.03, 0);
    }
  }
  // Skin like old clay: dented, with a few cracks down the trunk.
  if (dist() < 0.04 && material() === 0) {
    const f = noise(x * 7, y * 7, z * 7, 4);
    swell(0.025 * (f - 0.5) - (ax < 0.4 && y < -0.2 && z > 0.7 && abs(noise(x * 4, y * 3, z * 3, 8) - 0.5) < 0.022 ? 0.03 : 0));
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Archetype: HexaKolk ------------------------------------------------------------------------------
// The octopus cast in clear resin, its skin a net of six-sided cells: the arms lie close to the block, the
// eyes are polished metal under a thick lid.

const HEXAKOLKRIG = kolkroyalRig(KOLKROYALARMS, 0.02, 0.98);

model('f7355da2', 'Archetype', 'HexaKolk', 'body lid eye', { lid: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.66, 0.1, 0, 1.0), 0);
  if (dist() > 0.9) return dist() - 0.75;
  const d = kolkroyalNear(x, y, z, HEXAKOLKRIG, dist() + 0.05);
  melt(d, 0.03, 0);
  if (z > 0.3) {
    kolkroyalHead(x, y, z, ax, 0);
    if (dist() < 0.5 && y < 0.2) {
      kolkroyalEye(ax, y, z, 0.42, -0.43, 1.23);
      const u = kolkroyalU, w = kolkroyalW, n = kolkroyalN;
      carve(ball(u, w, n - 0.1, 0.18), 0.04, 0);
      add(ball(u, w, n - 0.04, 0.17), 2);
      add(tube(u, w, n, [-0.21, 0.02, 0.1, 0.045, -0.12, 0.13, 0.15, 0.055, 0.04, 0.165, 0.15, 0.06, 0.19, 0.1, 0.08, 0.05]), 1);
      melt(tube(u, w, n, [-0.18, -0.06, 0.02, 0.035, 0, -0.17, 0.04, 0.035, 0.18, -0.05, 0, 0.035]), 0.03, 0);
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: { c: '#d9a648', metal: true } } });

// --- Archetype: Kolkrabba (Pharaoh) -------------------------------------------------------------------
// The octopus on top of its own pyramid: fat smooth arms over courses of stone, and the eye of Horus.

model('62d222e8', 'Archetype', 'Kolkrabba (Pharaoh)', 'body eye rim base', { rim: 'base' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.66, 0.06, 0, 1.0);
  if (b > 0.9) return b - 0.75;
  if (b < 0.06 && z < 0.8) {
    const c = floor(z / 0.17), v = min(z - c * 0.17, 0.17 - z + c * 0.17), a = abs(x) > abs(y) ? y : x, f = abs(every(a + (c & 1 ? 0.17 : 0), 9, 0.34)), j = 0.17 - f;
    add(b + 0.028 * smooth(0.03, 0.005, min(v, j)) + 0.02 * noise(x * 9, y * 9, z * 9, 5) - 0.01, 3);
  } else add(b, 3);
  add(kolkroyalNear(x, y, z, KOLKROYALRIG, dist() + 0.02), 0);
  if (z > 0.3) {
    kolkroyalHead(x, y, z, ax, 0);
    if (dist() < 0.5 && y < 0.25) {
      kolkroyalEye(ax, y, z, 0.45, -0.45, 1.21);
      const u = kolkroyalU, w = kolkroyalW - 0.2 * u, n = kolkroyalN, leaf = max(hypot(u, w - 0.16) - 0.28, hypot(u, w + 0.16) - 0.28);
      carve(max(leaf - 0.07, 0.05 - n), 0.05, 0);
      add(smax(leaf - 0.05, abs(n + 0.04) - 0.15, 0.03), 2);
      add(smax(leaf, abs(n + 0.04) - 0.18, 0.05), 1);
      // The line under the eye, curled up at the temple and hooked by the trunk.
      add(tube(u, w, n, [-0.24, -0.02, 0.1, 0.03, -0.22, -0.16, 0.08, 0.032, -0.14, -0.2, 0.08, 0.03, -0.17, -0.12, 0.1, 0.0, -0.2, -0.16, 0.08, 0.032, 0.02, -0.24, 0.07, 0.036, 0.22, -0.16, 0.05, 0.036, 0.3, 0.0, 0.03, 0.034, 0.22, 0.06, 0.06, 0.028]), 2);
    }
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- Archetype: Tentacore -----------------------------------------------------------------------------
// A plain key of clear resin with a knot of octopus arms cast inside, lined with cups: a hook and a small
// spiral on top, waves along the front, arms climbing up the sides. Only the edges of the clear part are drawn.

/** Places on the core: t on its top, f on its front, r and l on its sides, h being the height and o how far out. */
const tentacoreOn = { t: (a, b, o) => [a, b + 0.04, 0.94 + o], f: (a, h, o) => [a, -0.86 + 0.25 * h - o, h], r: (a, h, o) => [0.86 - 0.23 * h + o, a + 0.04 * h, h], l: (a, h, o) => [-0.86 + 0.23 * h - o, a + 0.04 * h, h] };
const TENTACORERIG = Object.entries({
  t: [
    [0.6, 0.42, 0.1, 0.3, 0.56, 0.13, -0.08, 0.56, 0.15, -0.42, 0.34, 0.155, -0.56, 0.0, 0.15, -0.56, -0.34, 0.14, -0.42, -0.6, 0.12],
    [-0.2, 0.06, 0.05, -0.22, 0.2, 0.075, -0.08, 0.31, 0.095, 0.1, 0.24, 0.115, 0.14, 0.02, 0.125, 0.0, -0.2, 0.125, -0.2, -0.36, 0.115, -0.24, -0.54, 0.105, -0.06, -0.62, 0.095, 0.06, -0.5, 0.08, -0.02, -0.42, 0.06],
    [0.16, -0.62, 0.1, 0.32, -0.36, 0.12, 0.44, -0.1, 0.12, 0.42, 0.14, 0.1, 0.52, 0.26, 0.075, 0.6, 0.16, 0.05],
  ],
  f: [
    [-0.74, 0.92, 0.1, -0.5, 0.76, 0.115, -0.1, 0.68, 0.12, 0.3, 0.72, 0.11, 0.62, 0.84, 0.09],
    [-0.82, 0.62, 0.1, -0.5, 0.48, 0.115, -0.1, 0.44, 0.12, 0.3, 0.5, 0.12, 0.56, 0.46, 0.1, 0.74, 0.3, 0.09],
    [-0.86, 0.32, 0.1, -0.4, 0.2, 0.12, 0.1, 0.2, 0.12, 0.5, 0.18, 0.1, 0.84, 0.14, 0.08],
  ],
  r: [
    [-0.7, 0.16, 0.12, -0.56, 0.45, 0.12, -0.52, 0.72, 0.11, -0.36, 0.9, 0.09, -0.24, 0.78, 0.06],
    [-0.36, 0.14, 0.12, -0.2, 0.4, 0.125, -0.06, 0.66, 0.115, 0.1, 0.86, 0.095, 0.24, 0.74, 0.06],
    [0.1, 0.14, 0.12, 0.22, 0.42, 0.12, 0.42, 0.7, 0.11, 0.56, 0.86, 0.09], [0.6, 0.14, 0.12, 0.66, 0.5, 0.11, 0.64, 0.84, 0.09],
  ],
  l: [[-0.6, 0.14, 0.12, -0.5, 0.5, 0.12, -0.56, 0.86, 0.1], [0.0, 0.14, 0.12, 0.05, 0.5, 0.12, -0.1, 0.86, 0.1], [0.56, 0.14, 0.12, 0.5, 0.5, 0.12, 0.6, 0.86, 0.1]],
}).flatMap(([k, a]) => kolkroyalRig(a, 0, 1, tentacoreOn[k]));
/** Cups strung along a line, gap apart; each entry is a place on the core. */
const tentacoreRow = (k, p, gap) => {
  const o = [];
  for (let i = 0; i < p.length - 2; i += 2) {
    const l = hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1]), m = max(1, round(l / gap));
    for (let j = 0; j < m; j++) o.push(tentacoreOn[k](lerp(p[i], p[i + 2], j / m), lerp(p[i + 1], p[i + 3], j / m), 0.08));
  }
  return o;
};
const TENTACORECUPS = [
  [tentacoreRow('t', [-0.24, 0.04, -0.16, 0.2, -0.02, 0.22, 0.06, 0.12, 0.05, -0.04, -0.08, -0.2, -0.26, -0.32, -0.34, -0.52], 0.13), 0.058],
  [tentacoreRow('t', [-0.24, -0.6, -0.08, -0.7, 0.1, -0.62, 0.12, -0.48], 0.12), 0.052],
  [tentacoreRow('t', [0.56, 0.5, 0.2, 0.68, -0.18, 0.66, -0.52, 0.42, -0.66, 0.08, -0.66, -0.3], 0.14), 0.056],
  [tentacoreRow('t', [0.22, -0.56, 0.36, -0.34, 0.5, -0.12, 0.5, 0.1], 0.14), 0.06],
  [tentacoreRow('f', [-0.7, 0.84, -0.4, 0.66, 0.0, 0.58, 0.4, 0.64, 0.62, 0.74], 0.14), 0.056],
  [tentacoreRow('f', [-0.78, 0.52, -0.4, 0.36, 0.0, 0.33, 0.4, 0.4], 0.14), 0.056],
  [tentacoreRow('f', [-0.7, 0.18, -0.3, 0.1, 0.1, 0.09, 0.4, 0.08], 0.16), 0.05],
  [tentacoreRow('f', [0.5, 0.5, 0.66, 0.36, 0.78, 0.18], 0.13), 0.068], [tentacoreRow('f', [0.6, 0.24, 0.66, 0.1], 0.13), 0.062],
  [tentacoreRow('r', [-0.78, 0.4, -0.66, 0.2, -0.6, 0.1], 0.13), 0.066],
  [tentacoreRow('r', [-0.56, 0.2, -0.4, 0.5, -0.38, 0.72], 0.14), 0.056],
  [tentacoreRow('r', [-0.08, 0.16, 0.06, 0.44, 0.22, 0.66], 0.14), 0.056],
  [tentacoreRow('r', [0.38, 0.16, 0.5, 0.46, 0.6, 0.72], 0.14), 0.056],
].map(([a, r]) => [a, r, max(...a.map((e) => hypot(e[0] - a[0][0], e[1] - a[0][1], e[2] - a[0][2]))) + r]);

model('167dc91c', 'Archetype', 'Tentacore', 'body cup shell', { cup: 'body' }, (x, y, z) => {
  begin();
  const t = clamp(z / 1.08), w = 1 - 0.25 * t, a = abs(x) - w, b = abs(y - 0.04 * t) - w, roof = z - 1.08;
  const g = 0.13, side = (hypot(max(a + g, 0), max(b + g, 0)) + min(max(a + g, b + g), 0) - g) * 0.97, all = smax(smax(side, roof, 0.06), -z, 0.04);
  if (all > 0.4) return all - 0.2;
  add(smax(all + 0.095, 0.06 - z, 0.03), 0);
  if (dist() < 0.02) swell(0.02 * (noise(x * 12, y * 12, z * 12, 2) - 0.5));
  const arm = kolkroyalNear(x, y, z, TENTACORERIG, dist() + 0.02);
  add(arm, 0);
  if (dist() < 0.14) {
    let c = 9;
    for (const [o, r, far] of TENTACORECUPS) {
      const e = o[0]; if (hypot(x - e[0], y - e[1], z - e[2]) > far + 0.2) continue;
      for (const q of o) c = min(c, hypot(x - q[0], y - q[1], z - q[2]) - r);
    }
    add(max(c, abs(dist()) - 0.028), 1);
  }
  // Nothing sticks out of the clear block; its own edges and foot are what shows of it.
  if (all + 0.02 > dist()) { const m = material(); begin(); add(max(all + 0.02, arm), m); }
  const s = max(min(a, b), min(max(a, b), roof));
  add(max(all, min(-0.05 - s, z - 0.09)), 2);
  return dist();
}, { step: 0.7, defaults: { shell: { c: '#b9c2c8', clear: 0.6 } } });

// --- Archetype: Xiro (Flower) -------------------------------------------------------------------------
// The round bird in a garden: a smooth face with a fringe of down and a tuft on the brow, wings like leaves
// at its temples, small leaves on its flanks and a drift of flowers over the crown.

const XIROFLOWERC = cos(0.92), XIROFLOWERS = sin(0.92);
// Flowers: where they sit, how big, and how far they are turned.
const XIROFLOWERBED = [
  [-0.66, 0.42, 1.12, 0.15, 0.1], [-0.42, 0.58, 1.24, 0.16, 0.5], [-0.14, 0.66, 1.28, 0.17, 0.2], [0.16, 0.66, 1.28, 0.16, 0.7], [0.44, 0.58, 1.23, 0.17, 0.3], [0.68, 0.42, 1.1, 0.15, 0.9],
  [-0.3, 0.86, 1.08, 0.15, 0.4], [0.02, 0.92, 1.06, 0.16, 0.0], [0.34, 0.86, 1.08, 0.15, 0.6], [0.8, 0.62, 0.92, 0.14, 0.2], [-0.8, 0.62, 0.92, 0.14, 0.2], [0.62, 0.76, 1.02, 0.14, 0.8], [-0.6, 0.78, 1.02, 0.14, 0.8],
];
const XIROFLOWERTUFT = [[0, 0.44, 0, 0.1], [-0.13, 0.53, 0.55, 0.11], [0.13, 0.53, -0.55, 0.11], [-0.07, 0.68, 0.2, 0.11], [0.07, 0.68, -0.2, 0.11]];

model('7cda0039', 'Archetype', 'Xiro (Flower)', 'body face eye pupil beak beard ear leaf flower patch claw', { face: 'body', beard: 'body', ear: 'face', leaf: 'body', flower: 'ear', patch: 'ear', claw: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * XIROFLOWERC + Z * XIROFLOWERS, n = Z * XIROFLOWERC - y * XIROFLOWERS;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.36, 0, 1.2), n - 0.42, 0.16), 0);
  add(cap(x, y, z, 0.97, 0.05, 0, 0.1), 0);
  // Face: a smooth egg, with a fringe of down standing off its rim.
  const w = v - 0.06, face = egg(x, w, n - 0.12, 0.84, 0.76, 0.52), near = min(dist(), face);
  if (near > 0.48) return near - 0.38;
  if (y > -0.2 && dist() < 0.12) {
    // Little leaves laid over each other on the flanks.
    if (ax > 0.6 && z > 0.36 && z < 1.12 && y > -0.1) { const f = noise(y * 11, z * 11, ax * 3, 5); paint(-1, 7); swell(0.08 * f - 0.03); }
    // The flower low on the flank.
    if (ax > 0.7) { const p = y - 0.02, q = z - 0.34, t = abs(sin(atan2(q, p) * 3.5)); add(max(hypot(p, q * 0.8) - 0.2 - 0.06 * t, abs(dist()) - 0.05 - 0.02 * t), 9); }
  }
  const r = hypot(x, w * 1.12), a = atan2(x, w * 1.12);
  if (r < 1.2 && n > -0.5) {
    add(face, 1);
    if (r > 0.55 && w > -0.5 && dist() < 0.24) {
      const i = min(6, max(-6, round(a / 0.3))), t = r * sin(a - i * 0.3), g = r * cos(a - i * 0.3) - 0.79, h = n - 0.2;
      melt(egg(t, g * 0.86 + h * 0.5, h * 0.86 - g * 0.5, 0.115, 0.17, 0.07), 0.03, 1);
    }
    // Three long feathers at each temple.
    if (ax > 0.5 && v > 0.1 && v < 1) for (const [b, c] of [[0.5, 0.3], [0.86, 0.34], [1.22, 0.3]]) {
      const X = ax - 0.74, W = v - 0.36, p = X * cos(b) + W * sin(b), q = W * cos(b) - X * sin(b);
      add(egg(p - 0.12, q, n - 0.2 + 0.4 * p, c * 0.75, 0.075, 0.075), 6);
    }
  }
  if (n > 0) {
    if (v > 0.25 && dist() < 0.32) for (const [p, q, t, l] of XIROFLOWERTUFT) { const X = x - p, W = v - q, e = X * cos(t) + W * sin(t), f = W * cos(t) - X * sin(t); melt(egg(e, f, n - 0.59 + 0.25 * p * p + 0.3 * (q - 0.44), 0.062, l, 0.06), 0.01, 1); }
    // Eyes like marbles, one looking up and the other across.
    melt(egg(ax - 0.35, v - 0.1, n - 0.42, 0.34, 0.33, 0.24), 0.06, 1);
    add(ball(ax - 0.36, v - 0.12, n - 0.5, 0.3), 2);
    const e = x > 0 ? hypot(x - 0.36 + 0.02, v - 0.27) : hypot(x + 0.36 - 0.13, v - 0.25);
    paint(max(e - 0.1, 0.5 - n), 3);
    // Cheeks that run together into a smile, a short hooked beak over it.
    melt(egg(ax - 0.33, v + 0.28 - 0.18 * ax, n - 0.42, 0.42, 0.2, 0.28), 0.05, 1);
    add(limb(x, v, n, 0, 0.03, 0.66, 0, -0.17, 0.86, 0.15, 0.045), 4);
    // The beard under the smile.
    if (v < -0.1) {
      const c = atan2(x, v + 1.5), f = smax(egg(x, v + 0.5, n - 0.36, 0.68, 0.46, 0.34), (ax - 0.52 - 0.8 * (v + 0.5)) * 0.78, 0.1);
      add(f + 0.05 * abs(sin(c * 13)) ** 1.5 - 0.02, 5);
    }
  }
  // Arms with rings of down, resting on the feet at the front corners.
  if (ax > 0.4 && y < 0.3 && z < 0.95) {
    const arm = tube(ax, y, z, [0.86, -0.02, 0.8, 0.1, 0.95, -0.36, 0.56, 0.13, 0.9, -0.66, 0.36, 0.125, 0.78, -0.82, 0.24, 0.11]);
    melt(arm + 0.012 * sin((y - z * 0.8) * 34), 0.03, 0);
    for (const [c, b] of [[0.56, 0.02], [0.72, 0], [0.88, 0.06]]) {
      melt(limb(ax, y, z, c, -0.76 + b, 0.2, c * 1.02, -0.95 + b, 0.12, 0.1, 0.085), 0.02, 0);
      add(egg(ax - c * 1.03, y + 1.03 - b, z - 0.08, 0.045, 0.06, 0.05), 10);
    }
  }
  // Flowers over the crown, five petals each.
  if (y > 0.1 && z > 0.6) for (const [p, q, h, s, t] of XIROFLOWERBED) {
    const X = x - p, Y = y - q, H = z - h, far = sqrt(X * X + Y * Y + H * H) - s * 1.4;
    if (far > dist()) continue;
    if (far > 0.15) { add(far + s * 0.1, 8); continue; }
    const k = clamp((q - 0.4) * 1.1, 0, 0.7), g = p * 0.7, N = hypot(1, k, g), o = (H + k * Y + g * X) / N, R = hypot(X, Y, H * 0.9), c = atan2(Y, X) + t, u = c - 1.2566 * round(c / 1.2566);
    add(egg(R * cos(u) - s * 0.55, R * sin(u), o, s * 0.55, s * 0.42, 0.055), 8);
    add(ball(X, Y, o - 0.04, 0.035), 8);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#f1f1f0', pupil: '#17161a' } });

// --- Archetype: Runekolk ---------------------------------------------------------------------------
// The octopus cut from rune stones: a tall smooth head divided into blocks with a rune in each,
// round eyes low on its sides, and fat arms rolled up on the walls below.

/** Runes as strokes: ax, ay, bx, by, … in a box of ±1. */
const RUNEKOLK_SIGNS = {
  r: [-0.8, -1, -0.8, 1, -0.8, 1, 0.7, 0.55, 0.7, 0.55, -0.8, 0.1, -0.5, 0.15, 0.8, -1],
  m: [-0.9, -1, -0.9, 1, 0.9, 1, 0.9, -1, -0.9, 1, 0, 0.1, 0, 0.1, 0.9, 1],
  s: [0.8, 1, -0.7, 0.55, -0.7, 0.55, 0.6, 0, 0.6, 0, -0.7, -0.5, -0.7, -0.5, 0.8, -1],
  t: [0, -1, 0, 1, -0.9, 1, 0.9, 1],
  f: [-0.6, -1, -0.6, 1, -0.6, 0.2, 0.8, 0.8, -0.6, -0.4, 0.8, 0.2],
  o: [0, 1, 0.8, 0.1, 0.8, 0.1, 0, -0.7, 0, -0.7, -0.8, 0.1, -0.8, 0.1, 0, 1],
  x: [-0.8, -1, 0.8, 1, -0.8, 1, 0.8, -1],
};
/** Sign, middle across and up the head, half width and half height. */
const RUNEKOLK_ROWS = [['o', -0.22, 1.12, 0.12, 0.11], ['x', 0.22, 1.12, 0.12, 0.11], ['r', -0.43, 0.76, 0.11, 0.14], ['m', 0, 0.77, 0.13, 0.14], ['s', 0.43, 0.76, 0.12, 0.14], ['t', 0, 0.34, 0.15, 0.15], ['f', 0, -0.1, 0.13, 0.16]];
const runekolkSigns = (u, w, rows) => {
  let d = 9;
  for (const [s, a, b, i, k] of rows) {
    if (abs(u - a) > i + 0.1 || abs(w - b) > k + 0.1) continue;
    const q = RUNEKOLK_SIGNS[s];
    for (let j = 0; j < q.length; j += 4) d = min(d, line(u, w, a + q[j] * i, b + q[j + 1] * k, a + q[j + 2] * i, b + q[j + 3] * k, 0.03));
  }
  return d;
};
const RUNEKOLK_SIDE = [['o', -0.12, 1.42, 0.1, 0.11], ['t', 0.22, 1.42, 0.1, 0.1], ['x', 0.1, 1.08, 0.1, 0.1]];
/** Rolled arms: along the wall, height, radius, thickness, turns, phase, way round. */
const RUNEKOLK_FRONT = [[-0.62, 0.44, 0.36, 0.135, 1.2, 0.1, 1], [0.66, 0.42, 0.31, 0.125, 1.2, 0.45, -1], [0.08, 0.2, 0.17, 0.09, 1.0, 0.2, 1]];
const RUNEKOLK_WALL = [[-0.52, 0.5, 0.31, 0.125, 1.2, 0.1, 1], [0.1, 0.36, 0.28, 0.12, 1.2, 0.6, -1], [0.64, 0.54, 0.28, 0.12, 1.2, 0.3, 1]];
const runekolkRoll = (along, z, out, list) => {
  let d = 9;
  for (const [a, b, R, t, turns, f, s] of list) {
    const h = z - b, o = out - 1.01 + 0.3 * b, p = (along - a) * s, q = h * 0.95 - o * 0.3, m = o * 0.95 + h * 0.3;
    d = min(d, coil(p, q, m - 0.02, R, turns, t, f));
  }
  return d;
};

model('3a897f79', 'Archetype', 'Runekolk', 'body rune eye arm base', { arm: 'body', base: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.68, 0.1, 0, 0.95), 4);
  if (z > 0.3) {
    // The head, and the trunk of it that runs down the front between the eyes.
    melt(egg(x, y - 0.08, z - 1.16, 0.74, 0.77, 0.75), 0.06, 0);
    melt(limb(x, y, z, 0, -0.34, 1.38, 0, -0.84, 0.62, 0.34, 0.24), 0.14, 0);
  }
  if (dist() > 0.6) return dist() - 0.38;
  // Arms swing off the head and roll up on the walls.
  if (z < 1.25) {
    const g = min(y < 0 ? runekolkRoll(x, z, -y, RUNEKOLK_FRONT) : runekolkRoll(x, z, y, RUNEKOLK_WALL), runekolkRoll(y, z, ax, RUNEKOLK_WALL));
    melt(g, 0.04, 3);
    melt(tube(ax, y, z, [0.52, -0.5, 1.0, 0.13, 0.8, -0.62, 0.86, 0.14, 0.94, -0.44, 0.72, 0.12]), 0.05, 3);
    melt(tube(ax, y, z, [0.6, 0.0, 1.05, 0.14, 0.84, 0.12, 0.88, 0.14, 0.92, 0.4, 0.7, 0.12]), 0.05, 3);
  }
  if (z > 0.6 && dist() < 0.12) {
    // Joints between the stones, then the runes.
    if (material() === 0 && n > 0) {
      const w = v > 0.95 ? min(abs(x), v - 0.95) : v > 0.56 ? min(abs(ax - 0.225), 0.95 - v, v - 0.56) : v > -0.32 ? min(abs(ax - 0.24), abs(v - 0.12), 0.56 - v) : 9;
      if (w < 0.05) carve(max(w - 0.004, -dist() - 0.022), 0.02, 0);
      paint(runekolkSigns(x, v, RUNEKOLK_ROWS), 1);
    }
    if (material() === 0 && ax > 0.5) paint(runekolkSigns(y * (x > 0 ? 1 : -1), z, RUNEKOLK_SIDE), 1);
    // Eyes under a rolled lid, with a crease running down from each.
    if (y < 0) {
      melt(tube(ax, y, z, [0.3, -0.68, 1.36, 0.04, 0.46, -0.5, 1.46, 0.05, 0.62, -0.32, 1.34, 0.04]), 0.06, 0);
      add(egg(ax - 0.5, y + 0.57, z - 1.27, 0.17, 0.17, 0.18), 2);
      carve(tube(ax, y, z, [0.27, -0.84, 1.14, 0.03, 0.28, -0.98, 0.84, 0.035]), 0.03, 0);
    }
  }
  return dist();
}, { step: 0.65 });

// --- B.o.B Handcraft: Duckie -------------------------------------------------------------------------
// A bath duck on a square cushion of a body: a big round head with a curl on the crown, upright oval
// eyes and a wide bill that turns up at the tip.

model('78af3dfb', 'B.o.B Handcraft', 'Duckie', 'body beak eye', {}, (x, y, z) => {
  const ax = abs(x), Y = y - 0.05, H = z - 1.17;
  begin();
  add(cap(x, y, z, 0.7, 0.36, 0, 0.86), 0);
  // Wings lie along the sides, the tail turns up behind.
  melt(egg(ax - 0.8, y - 0.16, z - 0.5, 0.17, 0.44, 0.2), 0.14, 0);
  melt(limb(ax, y, z, 0.8, 0.3, 0.5, 0.8, 0.7, 0.52, 0.13, 0.08), 0.06, 0);
  melt(limb(x, y, z, 0, 0.66, 0.6, 0, 0.98, 0.9, 0.24, 0.07), 0.12, 0);
  // Down on the breast.
  if (y < -0.4) melt(min(limb(x, y, z, 0, -0.74, 0.76, 0, -0.98, 0.52, 0.08, 0.03), limb(ax, y, z, 0.12, -0.74, 0.76, 0.2, -0.94, 0.58, 0.08, 0.03)), 0.04, 0);
  if (z > 0.4) {
    melt(egg(x, Y, H, 0.75, 0.71, 0.63), 0.05, 0);
    melt(tube(x, y, z, [0, 0.28, 1.6, 0.22, 0, 0.48, 1.78, 0.14, 0, 0.6, 1.94, 0.04]), 0.12, 0);
    if (y < 0) {
      add(egg(ax - 0.4, Y + 0.49, H - 0.26, 0.135, 0.14, 0.2), 2);
      // The bill: a broad upper half with a ridge, its edges sweeping up, and a smaller half under it.
      const t = H + 0.05 - 0.1 * smooth(-0.9, -1.16, y) + 0.5 * x * x;
      add(smax(disc(x, y + 0.68, 0.48, 0.45), abs(t) - 0.07, 0.07), 1);
      melt(limb(x, y, H, 0, -0.6, 0.06, 0, -0.94, -0.05, 0.08, 0.04), 0.24, 1);
      melt(smax(disc(x, y + 0.7, 0.36, 0.37), abs(t + 0.15) - 0.04, 0.06), 0.01, 1);
    }
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#1c1b1e' } });

// --- B.o.B Handcraft: Koffing ------------------------------------------------------------------------
// The gas ball, twice. Both are covered in short vents with a hole in each; the skull under the
// grin is a ring over two crossed bones.

/** A vent standing at a, b, c and pointing away from the middle of the ball. */
const koffingVent = (mid, r, len) => ([a, b, c, k = 1]) => { const p = a - mid[0], q = b - mid[1], s = c - mid[2], l = hypot(p, q, s); return [a, b, c, p / l, q / l, s / l, r * k, len * k]; };
const koffingVents = (x, y, z, list) => {
  for (const [a, b, c, i, j, k, r, len] of list) {
    const p = x - a, q = y - b, s = z - c, f = hypot(p, q, s);
    if (f - 0.36 > dist()) continue;
    const t = p * i + q * j + s * k, w = sqrt(max(f * f - t * t, 0));
    melt(smax(w - r - 0.12 * max(0, t - len * 0.5), abs(t - len * 0.3) - len * 0.7, 0.05), 0.07, 0);
    if (t > 0) carve(max(w - r * 0.42, len * 0.62 - t), 0.015, 4);
  }
};

const KOFFINGKP_VENTS = [[-0.6, 0.6, 1.24, 1.1], [0.08, 0.66, 1.4, 1.1], [0.1, 0.92, 1.0], [0.62, 0.86, 0.9], [0.8, 0.45, 1.08, 1.05], [-0.88, 0.15, 0.92, 1.1], [-0.88, -0.44, 0.76], [-1.03, -0.6, 0.28, 0.75], [1.0, 0.4, 0.38, 0.95], [0.84, -0.5, 0.7, 1.1], [1.0, -0.66, 0.26, 0.95]].map(koffingVent([0, 0.06, 0.4], 0.14, 0.14));

model('500d7d13', 'B.o.B Handcraft', 'Koffing (Version KPRepublic)', 'body eye pupil skull hole mouth', { hole: 'body', mouth: 'hole' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A ball sitting in a wide skirt.
  add(cap(x, y, z, 0.74, 0.06, 0, 0.74), 0);
  melt(egg(x, y - 0.05, z - 0.68, 0.96, 0.93, 0.82), 0.2, 0);
  if (dist() > 0.75) return dist() - 0.45;
  if (n > 0 && dist() < 0.2) {
    // Eyes: a round socket, the white hanging under a heavy lid, the pupil up in the corner.
    const p = (ax - 0.35) * 0.95 - (v - 0.62) * 0.3, q = (v - 0.62) * 0.95 + (ax - 0.35) * 0.3;
    raise(abs(disc(p, q, 0.24, 0.18)) - 0.025, 0.03, 0);
    raise(smax(disc(p, q + 0.01, 0.2, 0.14), q - 0.02, 0.03), 0.045, 1);
    if (material() === 1) paint(disc((x > 0 ? p : -p) - 0.07, q + 0.025, 0.05, 0.055), 2);
    // The grin: a flat lip across the top, a deep curve under it.
    const g = v - 0.22, k = smax(g - 0.09 - 0.12 * x * x, disc(x, g - 0.12, 0.64, 0.36), 0.04);
    raise(abs(k) - 0.045, 0.045, 0);
    sink(smax(k + 0.05, 0.0 - g, 0.03), 0.1, 5);
    // The ring, and the bones on the skirt.
    raise(abs(disc(x + 0.04, v + 0.32, 0.17, 0.165)) - 0.042, 0.045, 3);
    raise(min(line(x, v, -0.5, -0.56, 0.46, -1.0, 0.045), line(x, v, -0.58, -0.86, 0.56, -0.7, 0.045)), 0.045, 3);
  }
  koffingVents(x, y, z, KOFFINGKP_VENTS);
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f3f0', pupil: '#17151a', skull: '#eeedea' } });

const KOFFING_VENTS = [[-0.74, 0.76, 1.08], [0.08, 0.84, 1.2], [0.72, 0.74, 1.12], [0.92, 0.38, 1.0], [-0.6, 0.46, 1.3], [0.16, 0.46, 1.34, 1.1], [-0.96, 0.1, 0.9], [0.98, -0.12, 0.72], [-0.74, -0.6, 0.86, 1.1], [-0.96, -0.76, 0.42, 0.9], [0.8, -0.56, 0.7, 1.05], [0.94, -0.84, 0.28, 0.9]].map(koffingVent([0, 0, 0.45], 0.13, 0.16));

model('a6b840ad', 'B.o.B Handcraft', 'Koffing', 'body eye pupil skull hole mouth line', { hole: 'body', mouth: 'hole' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // This one is nearly a cube, swollen round the edges.
  add(smax(smax(cap(x, y, z, 0.86, 0.26, 0, 1.36), n - 0.66, 0.4), hypot(x * 0.84, (y - 0.02) * 0.84, (z - 0.4) * 0.72) - 1.0, 0.2), 0);
  if (dist() > 0.75) return dist() - 0.45;
  if (n > 0 && dist() < 0.25) {
    // Half-moon eyes with a dark rim, standing on a flat edge.
    const p = ax - 0.36, q = v - 0.32 + 0.1 * p, e = smax(disc(p, q, 0.28, 0.32), -q, 0.05);
    raise(e, 0.03, 6);
    raise(e + 0.045, 0.05, 1);
    if (material() === 1) paint(disc(x > 0 ? p - 0.02 : -p + 0.0, q - 0.17, 0.045, 0.05), 2);
    // An open mouth: the lip a straight shelf, the jaw a deep scoop with a rolled edge.
    const g = v - 0.02, k = smax(g - 0.03 - 0.1 * x * x, disc(x, g - 0.06, 0.62, 0.32), 0.05);
    carve(max(k, 0.44 - n), 0.03, 5);
    add(max(hypot(k - 0.02, dist() * 0.4) - 0.055, g - 0.02), 0);
    melt(limb(x, v, n, -0.58, 0.13, 0.53, 0.58, 0.13, 0.53, 0.1), 0.06, 0);
    add(limb(ax, v, n, 0.44, 0.06, 0.58, 0.43, -0.05, 0.6, 0.05, 0.03), 1);
    // The ring low on the front, the bones spread under it.
    raise(abs(disc(x, v + 0.62, 0.21, 0.15)) - 0.055, 0.05, 3);
    raise(min(line(x, v, -0.56, -0.74, 0.46, -1.02, 0.055), line(x, v, 0.56, -0.74, -0.46, -1.02, 0.055)), 0.05, 3);
  }
  koffingVents(x, y, z, KOFFING_VENTS);
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f3f0', pupil: '#17151a', line: '#17151a' } });

// --- B.o.B Handcraft: Asura --------------------------------------------------------------------------
// A demon lying back on the key: brows like horns, a flat nose, a jutting lip that rolls into two
// spirals round its tusks, a pierced disc on the forehead, snail curls behind and long ears with drops.

const asuraC = cos(0.36), asuraS = sin(0.36);
const ASURA_BROW = [0.15, 0.17, 0.2, 0.1, 0.38, 0.29, 0.27, 0.17, 0.62, 0.4, 0.23, 0.15, 0.94, 0.52, 0.12, 0.025];
const ASURA_CURLS = [[0.44, 0.92, 1.26], [0.68, 0.84, 1.2], [0.86, 0.62, 1.04], [0.2, 1.0, 1.18], [0.88, 0.86, 0.96], [0.6, 1.02, 0.94], [0.98, 0.7, 0.72], [0.3, 1.04, 0.86], [1.0, 0.9, 0.56]];
const ASURA_EARS = [[0.86, 0.42, 1.0, 0.09, 1.0, 0.1, 0.84, 0.09, 0.93, -0.3, 0.68, 0.08, 1.02, -0.72, 0.46, 0.07], [0.94, 0.5, 0.74, 0.08, 1.04, 0.1, 0.58, 0.08, 1.0, -0.3, 0.42, 0.07, 1.06, -0.66, 0.22, 0.06], [0.98, 0.5, 0.46, 0.06, 1.03, 0.0, 0.32, 0.06, 1.03, -0.4, 0.16, 0.05]];

model('c765074f', 'B.o.B Handcraft', 'Asura', 'body eye tusk button', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.95, v = y * asuraC + Z * asuraS, n = Z * asuraC - y * asuraS;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.1, 0, 1.3), n - 0.12, 0.18), 0);
  if (dist() > 0.72) return dist() - 0.45;
  if (y > 0.3 && z > 0.3) for (const [a, b, c] of ASURA_CURLS) {
    const p = ax - a, q = y - b, s = z - c, r = hypot(p, q, s);
    if (r - 0.15 < dist()) melt(r - 0.13 - 0.02 * sin(atan2(q + p, s) + r * 40), 0.02, 0);
  }
  if (ax > 0.7) for (const e of ASURA_EARS) melt(tube(ax, y, z, e), 0.03, 0);
  // Drops hanging at the front corners.
  if (y < -0.5) {
    melt(egg(ax - 0.93, y + 0.93, z - 0.44, 0.2, 0.2, 0.26), 0.02, 0);
    melt(ball(ax - 0.92, y + 0.84, z - 0.75, 0.11), 0.02, 0);
  }
  if (n > -0.3) {
    // Full cheeks, and a furrow from the nose out round the mouth.
    melt(egg(ax - 0.62, v + 0.3, n - 0.0, 0.28, 0.34, 0.2), 0.1, 0);
    // Eyes set aslant in deep sockets.
    const p = (ax - 0.42) * 0.93 + (v - 0.06) * 0.36, q = (v - 0.06) * 0.93 - (ax - 0.42) * 0.36;
    carve(egg(p, q, n - 0.2, 0.25, 0.17, 0.13), 0.05, 0);
    add(egg(p, q, n - 0.15, 0.2, 0.14, 0.13), 1);
    melt(tube(ax, v, n, ASURA_BROW), 0.03, 0);
    // The nose: a ridge between the eyes, wide wings, two holes.
    melt(limb(x, v, n, 0, 0.22, 0.2, 0, -0.18, 0.3, 0.09, 0.15), 0.05, 0);
    melt(egg(ax - 0.18, v + 0.22, n - 0.22, 0.14, 0.12, 0.14), 0.03, 0);
    carve(egg(ax - 0.09, v + 0.32, n - 0.34, 0.055, 0.055, 0.09), 0.02, 0);
    carve(tube(ax, v, n, [0.27, -0.02, 0.2, 0.03, 0.42, -0.24, 0.24, 0.035, 0.56, -0.56, 0.24, 0.03]), 0.05, 0);
    if (v < -0.2) {
      // The lip rolls outwards; a spiral at each end.
      melt(egg(x, v + 0.74, n - 0.16, 0.56, 0.28, 0.3), 0.05, 0);
      melt(coil(ax - 0.27, v + 0.72, n - 0.4, 0.27, 1.25, 0.095, 0.05), 0.03, 0);
      carve(limb(x, v, n, 0, -0.5, 0.5, 0, -0.7, 0.52, 0.035), 0.04, 0);
      add(tube(ax, v, n, [0.45, -0.62, 0.36, 0.12, 0.48, -0.54, 0.52, 0.115, 0.47, -0.42, 0.74, 0.03]), 2);
    }
    if (v > 0.2) {
      // A collar of flames, and the disc with its five holes.
      const r = hypot(x, v - 0.68), a = atan2(x, v - 0.68);
      if (r < 0.75) melt(smax(r - 0.4 - 0.09 * cos(a * 8 + 1.2 * sin(a * 3)), abs(n - 0.16) - 0.09, 0.05), 0.03, 0);
      add(smax(r - 0.31, abs(n - 0.28) - 0.08, 0.04), 3);
      if (material() === 3 && dist() < 0.08) { const s = round((a / (2 * PI)) * 4) * (PI / 2); carve(max(min(hypot(x - 0.15 * sin(s), v - 0.68 - 0.15 * cos(s)), r) - 0.042, 0.28 - n), 0.02, 3); }
    }
  }
  return dist();
}, { step: 0.62, defaults: { tusk: '#f3f1ec' } });

// --- B.o.B Handcraft: Bear Man -----------------------------------------------------------------------
// A man looking out of a bear: his nose and sneer fill the open jaws, under the bear's four teeth,
// black nose and small eyes, with shaggy fur all round and down the sides.

const bearManC = cos(0.3), bearManS = sin(0.3);
const BEARMAN_JAWS = [-0.76, -0.12, -0.52, 0.16, 0, 0.3, 0.52, 0.16, 0.76, -0.12, 0.7, -0.52, 0.38, -0.7, -0.38, -0.7, -0.7, -0.52];
const BEARMAN_NOSE = [-0.29, 0.62, 0.29, 0.62, 0.24, 0.5, 0.07, 0.35, -0.07, 0.35, -0.24, 0.5];
const BEARMAN_TEETH = [[-0.45, 0.04, 0.105], [-0.21, 0.12, 0.095], [0.23, 0.12, 0.095], [0.45, 0.05, 0.105]];
/** Locks of fur: they stream away from the middle of the face, and straight down the walls. */
const bearManFur = (x, y, z, v) => { const a = atan2(v + 0.12, x), t = (z < 0.72 && y < -0.7 ? x * 26 : a * 22) + 1.4 * sin(hypot(x, v) * 6 + a * 3) + 2 * noise(x * 2.4, y * 2.4, z * 2.4, 6); return sin(t) + (z < 0.72 ? 0.5 : 0.3) * sin(z * 17 + t * 0.5); };

model('69dec9d0', 'B.o.B Handcraft', 'Bear Man', 'body face nose tooth eye pupil brow mouth', { brow: 'body', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.95, v = y * bearManC + Z * bearManS, n = Z * bearManC - y * bearManS;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.16, 0, 1.3), n - 0.1, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (dist() < 0.12) swell((0.01 + 0.027 * smooth(0.04, 0.32, z)) * bearManFur(x, y, z, v));
  if (n > -0.35) {
    if (v < 0.4) {
      const d = poly(x, v, BEARMAN_JAWS);
      carve(max(d, 0.04 - n), 0.05, 1);
      if (d < 0.1) {
        // His face: a broad nose, folds from it to the jaw, a sneer that shows teeth on one side, a heavy lip.
        melt(smax(poly(ax, v, [0, 0.3, 0.13, 0.26, 0.17, 0.06, 0.29, -0.06, 0.24, -0.15, 0, -0.17]) - 0.02, n - 0.36 + 0.5 * max(0, v + 0.05) + 0.45 * ax, 0.08), 0.03, 1);
        melt(egg(ax - 0.52, v + 0.02, n - 0.05, 0.19, 0.18, 0.13), 0.06, 1);
        melt(tube(ax, v, n, [0.34, -0.04, 0.07, 0.07, 0.52, -0.24, 0.1, 0.085, 0.57, -0.48, 0.05, 0.08]), 0.03, 1);
        melt(limb(ax, v, n, 0.1, -0.26, 0.11, 0.34, -0.29, 0.07, 0.08, 0.07), 0.04, 1);
        const lip = v + 0.39 - 0.1 * x;
        carve(max(abs(lip) - 0.02 - 0.05 * smooth(-0.05, 0.15, x), ax - 0.34, 0.03 - n), 0.02, 7);
        if (x > 0) add(box(every(x - 0.18, 2, 0.13), lip, n - 0.09, 0.06, 0.07, 0.06, 0.02), 3);
        melt(tube(x, v, n, [-0.4, -0.52, 0.08, 0.08, 0, -0.53, 0.17, 0.1, 0.4, -0.47, 0.09, 0.08]), 0.03, 1);
      }
    }
    // The bear's lip hangs over him in tufts, his chin is lost in its beard.
    if (v > -0.35 && v < 0.6) {
      const l = tube(ax, v, n, [0, 0.38, 0.14, 0.14, 0.4, 0.3, 0.13, 0.13, 0.78, 0.0, 0.03, 0.12]);
      melt(l < 0.1 ? l - 0.018 * sin(x * 36 + 6 * v) : l, 0.04, 0);
      for (const [a, b, r] of BEARMAN_TEETH) add(limb(x, v, n, a, b + 0.08, 0.2, a, b - 0.1, 0.27, r, 0.045), 3);
    }
    if (v < -0.4) { const l = limb(ax, v, n, 0, -0.77, 0.05, 0.64, -0.67, -0.01, 0.1); melt(l < 0.1 ? l - 0.022 * sin(x * 28) : l, 0.05, 0); }
    if (v > 0.25) {
      add(smax(poly(x, v, BEARMAN_NOSE) - 0.02, abs(n - 0.2) - 0.14 + 0.25 * max(0, 0.5 - v), 0.05), 2);
      // Eyes beside the nose under thick brows, ears curled round the corners.
      add(egg(ax - 0.46, v - 0.51, n - 0.1, 0.17, 0.1, 0.12), 4);
      paint(max(disc(ax - 0.42, v - 0.52, 0.055, 0.07), 0.12 - n), 5);
      const b = egg(ax - 0.47, v - 0.72, n - 0.2, 0.27, 0.13, 0.15);
      melt(b < 0.1 ? b - 0.015 * sin(ax * 34 + v * 12) : b, 0.02, 6);
      const p = ax - 0.82, q = v - 0.74, h = hypot(p, q);
      melt(max(hypot(h - 0.17, n - 0.14) - 0.075, -0.1 - p - 0.6 * q), 0.03, 6);
    }
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#201f24', tooth: '#f0eddc', eye: '#ecebe4', pupil: '#17151a' } });

// --- B.o.B Handcraft: Gaga Duck ----------------------------------------------------------------------
// A plump square duckling looking straight up: ringed eyes, a wide pouting bill, round blushes,
// both feet stuck out in front, stubby wings and three locks on the crown.

model('751e6f91', 'B.o.B Handcraft', 'Gaga Duck', 'body ring eye beak blush foot', { ring: 'body', foot: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(box(x, y, z - 0.58, 1.02, 1.02, 0.7, 0.56), hypot(x * 0.86, y * 0.86, (z - 0.4) * 0.84) - 1.0, 0.24), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // Wings: long flat leaves on the sides.
  if (ax > 0.6) melt(smax(disc(y * 0.9 + (z - 0.55) * 0.4, (z - 0.55) * 0.9 - y * 0.4, 0.46, 0.2), ax - 1.06, 0.07), 0.03, 0);
  if (y > 0.3) melt(min(tube(x, y, z, [0, 0.58, 1.2, 0.09, -0.04, 0.84, 1.24, 0.1, -0.04, 1.04, 1.1, 0.05]), tube(ax, y, z, [0.08, 0.58, 1.18, 0.08, 0.2, 0.8, 1.16, 0.09, 0.24, 0.98, 1.02, 0.05])), 0.04, 0);
  if (n > 0 && dist() < 0.3) {
    raise(disc(ax - 0.43, v - 0.55, 0.2, 0.2), 0.035, 1, 0.04);
    raise(disc(ax - 0.43, v - 0.55, 0.125, 0.125), 0.075, 2, 0.04);
    raise(disc(ax - 0.74, v - 0.26, 0.115, 0.13), 0.04, 4);
    // The bill: thick, with a crease from corner to corner and a dent in the upper half.
    const V = v - 0.2, d = smin(smin(disc(x, V + 0.02, 0.36, 0.25), disc(ax - 0.12, V - 0.12, 0.15, 0.14), 0.1), line(ax, V, 0, 0.0, 0.52, 0.0, 0.05), 0.16);
    if (d < 0.2) {
      raise(d - 0.02, 0.1 + 0.07 * smooth(0, -0.16, d), 3, 0.08);
      if (material() === 3) sink(min(line(ax, V, 0, 0.02, 0.2, -0.04, 0.012), line(ax, V, 0.2, -0.04, 0.46, 0.0, 0.012)), 0.045, 3, 0.04);
    }
    // Feet: a pad and three toes.
    if (v < -0.35) {
      melt(egg(ax - 0.52, v + 0.82, n - 0.58, 0.22, 0.17, 0.18), 0.02, 5);
      for (let i = -1; i < 2; i++) melt(limb(ax, v, n, 0.52 + 0.07 * i, -0.78, 0.64, 0.52 + 0.19 * i, -0.53 - 0.05 * abs(i), 0.8, 0.1, 0.085), 0.025, 5);
    }
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#3a3b40' } });

// --- B.o.B Handcraft: Orc ----------------------------------------------------------------------------
// An orc's head as big as the key: a bald scarred brow over sunken eyes, a ring through the nose,
// two pairs of tusks and an under-jaw that sticks out in a scowl.

model('9042f9be', 'B.o.B Handcraft', 'Orc', 'body muzzle eye tusk hollow ring', { muzzle: 'body', ring: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.26, 1.36, 0.44, 0.3), hypot(x * 0.8, y * 0.8, z * 0.46) - 1.0, 0.16), 0);
  if (dist() > 0.7) return dist() - 0.45;
  // Small pointed ears.
  melt(limb(ax, y, z, 0.88, -0.1, 0.62, 1.12, 0.12, 0.86, 0.16, 0.05), 0.05, 0);
  carve(limb(ax, y, z, 1.02, -0.14, 0.7, 1.1, 0.06, 0.82, 0.05, 0.02), 0.03, 0);
  if (n > 0) {
    // The skull swells over a brow that comes down in a V.
    melt(egg(x, v - 0.72, n - 0.12, 0.74, 0.4, 0.44), 0.16, 0);
    melt(tube(ax, v, n, [0.08, 0.27, 0.6, 0.13, 0.4, 0.4, 0.56, 0.16, 0.78, 0.38, 0.32, 0.14]), 0.07, 0);
    // Cheekbones and a wrinkled muzzle.
    melt(egg(ax - 0.6, v + 0.02, n - 0.34, 0.24, 0.17, 0.22), 0.06, 1);
    melt(egg(x, v + 0.2, n - 0.36, 0.44, 0.32, 0.26), 0.08, 1);
    carve(egg(ax - 0.38, v - 0.19, n - 0.62, 0.25, 0.12, 0.22), 0.04, 4);
    add(egg((ax - 0.37) * 0.97 + (v - 0.17) * 0.22, (v - 0.17) * 0.97 - (ax - 0.37) * 0.22, n - 0.46, 0.155, 0.095, 0.1), 2);
    if (dist() < 0.08) {
      sink(min(line(ax, v, 0.24, 0.0, 0.42, -0.22, 0.012), line(ax, v, 0.34, 0.06, 0.62, -0.16, 0.012)), 0.05, 1, 0.05);
      sink(min(line(x, v, -0.16, 0.92, -0.3, 0.66, 0.012), line(x, v, -0.3, 0.66, -0.34, 0.42, 0.012)), 0.06, 4, 0.03);
      sink(line(ax, v, 0.05, 0.34, 0.09, 0.56, 0.012), 0.05, 0, 0.04);
    }
    // Under-jaw, the dark of the mouth, and the lip bent down at both corners.
    melt(egg(x, v + 0.86, n - 0.24, 0.72, 0.32, 0.36), 0.1, 0);
    carve(max(abs(v + 0.38 + 0.42 * x * x) - 0.04, ax - 0.68, 0.36 - n), 0.04, 4);
    melt(tube(ax, v, n, [0, -0.5, 0.64, 0.115, 0.36, -0.58, 0.59, 0.125, 0.74, -0.8, 0.34, 0.11]), 0.03, 0);
    carve(egg(x, v + 0.74, n - 0.7, 0.24, 0.08, 0.12), 0.06, 0);
    // Tusks: a long one outside, a shorter one beside it.
    add(tube(ax, v, n, [0.62, -0.62, 0.5, 0.13, 0.64, -0.36, 0.6, 0.115, 0.6, -0.02, 0.62, 0.03]), 3);
    add(tube(ax, v, n, [0.4, -0.56, 0.6, 0.115, 0.41, -0.36, 0.69, 0.095, 0.38, -0.12, 0.7, 0.025]), 3);
    // The nose, broad and hooked, with the ring hanging from it.
    melt(limb(x, v, n, 0, 0.26, 0.58, 0, -0.02, 0.74, 0.09, 0.16), 0.05, 0);
    melt(egg(ax - 0.15, v + 0.05, n - 0.65, 0.11, 0.1, 0.13), 0.03, 0);
    add(hypot(hypot(x, v + 0.22) - 0.13, n - 0.8) - 0.04, 5);
  }
  return dist();
}, { step: 0.65, defaults: { tusk: '#ece2c0', hollow: '#1a1618' } });

// --- Crystal Pieces: Nixiela ---------------------------------------------------------------------------
// A little mermaid winking over a crystal ball, a starfish in her hair, and behind her a wave
// thrown up in clear resin with drops flying off it.

const NIXIELA_HAIR = [
  // Parted over the starfish: swept across the brow, then down both sides.
  [-0.42, 0.84, 0.3, 0.12, 0.0, 0.76, 0.5, 0.14, 0.42, 0.64, 0.5, 0.14, 0.76, 0.38, 0.4, 0.12, 0.88, -0.04, 0.3, 0.11, 0.84, -0.5, 0.28, 0.05],
  [-0.42, 0.78, 0.34, 0.1, -0.1, 0.62, 0.57, 0.11, 0.28, 0.56, 0.58, 0.1, 0.66, 0.38, 0.47, 0.06],
  [-0.46, 0.8, 0.3, 0.12, -0.68, 0.48, 0.44, 0.12, -0.84, 0.12, 0.36, 0.11, -0.92, -0.26, 0.28, 0.12, -0.84, -0.6, 0.28, 0.05],
  [0.1, 0.9, 0.2, 0.14, 0.6, 0.78, 0.2, 0.16, 0.92, 0.42, 0.12, 0.16, 1.0, -0.04, 0.06, 0.14, 1.0, -0.44, 0.06, 0.12, 0.92, -0.74, 0.12, 0.04],
  [-0.5, 0.82, 0.14, 0.15, -0.88, 0.46, 0.1, 0.15, -0.98, 0.04, 0.04, 0.14, -1.02, -0.38, 0.06, 0.12, -0.9, -0.7, 0.12, 0.04],
];
const NIXIELA_WAVE = [-0.98, -0.4, -0.3, 0.12, -1.0, 0.1, -0.28, 0.13, -0.97, 0.6, -0.3, 0.14, -0.7, 0.96, -0.22, 0.16, -0.2, 1.04, -0.18, 0.15, 0.3, 1.02, -0.18, 0.16, 0.76, 0.92, -0.2, 0.17, 0.97, 0.5, -0.28, 0.15, 1.0, 0.02, -0.3, 0.13, 0.98, -0.42, -0.3, 0.12];
const NIXIELA_DROPS = [[-0.5, 1.0, -0.38, 1.27, 0.12, 0.08], [0.5, 0.98, 0.46, 1.24, 0.135, 0.09], [-0.9, 0.76, -0.96, 1.0, 0.12, 0.08]];

model('194ee268', 'Crystal Pieces', 'Nixiela', 'body wave hair star face eye iris brow mouth blush orb shawl band', { wave: 'body', band: 'shawl', star: 'body', iris: 'orb' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Her tail lies round the foot of the cap like a cushion.
  add(box(x, y, z - 0.2, 0.96, 0.96, 0.24, 0.2), 0);
  melt(tube(x, v, n, [-0.8, -0.98, 0.1, 0.13, -0.2, -1.04, 0.34, 0.12, 0.4, -1.02, 0.36, 0.13, 0.86, -0.94, 0.12, 0.14]), 0.08, 0);
  if (dist() < 0.08) swell(0.03 * sin(x * 13 + 3 * sin(z * 6)) * sin(y * 9 + z * 8));
  // The wave: a rolling rim behind the head, lumpy with foam.
  if (n < 0.1) {
    let w = smax(rect(x, v - 0.3, 0.98, 0.72, 0.3), abs(n + 0.36) - 0.12, 0.08);
    if (w < 0.5) w = smin(w, tube(x, v, n, NIXIELA_WAVE), 0.1);
    else w -= 0.22;
    if (w < 0.12) w -= 0.045 * (sin(x * 11 + 2 * v) * sin(v * 11 - x * 2) + 0.3);
    add(w, 1);
  }
  for (const [a, b, c, d, r, s] of NIXIELA_DROPS) melt(min(limb(x, v, n, a, b, -0.24, c, d, -0.02, s, s * 0.7), ball(x - c, v - d, n, r)), 0.03, 1);
  if (n > -0.5) {
    // Shoulders in a shawl, arms folded in to the ball.
    add(egg(x, v + 0.62, n - 0.06, 0.84, 0.36, 0.46), 11);
    if (material() === 11 && dist() < 0.06) swell(0.02 * sin(ax * 22 + v * 14));
    if (n > 0 && v < -0.3) {
      add(limb(ax, v, n, 0.66, -0.66, 0.36, 0.3, -0.74, 0.6, 0.13, 0.12), 4);
      add(max(limb(ax, v, n, 0.66, -0.66, 0.36, 0.3, -0.74, 0.6, 0.16, 0.15), abs(ax - 0.48) - 0.075), 12);
      melt(egg(ax - 0.25, v + 0.72, n - 0.66, 0.12, 0.12, 0.12), 0.03, 4);
      add(ball(x, v + 0.76, n - 0.7, 0.215), 10);
    }
    // The head.
    if (v > -0.7) {
      add(smax(box(x, v + 0.02, n - 0.16, 0.78, 0.5, 0.46, 0.36), egg(x, v + 0.06, n - 0.1, 0.86, 0.66, 0.6), 0.1), 4);
      if (n > 0.3 && dist() < 0.1) {
        // One eye wide open, one shut in a wink; brows like brush strokes.
        raise(disc(x + 0.34, v - 0.06, 0.175, 0.185), 0.03, 5);
        if (material() === 5) paint(disc(x + 0.35, v - 0.05, 0.115, 0.13), 6);
        if (material() === 6) paint(disc(x + 0.4, v - 0.11, 0.035, 0.04), 5);
        raise(line(x, v + 1.6 * (x - 0.34) * (x - 0.34), 0.2, 0.09, 0.48, 0.09, 0.036), 0.03, 7);
        raise(line(x, v, -0.42, 0.33, -0.22, 0.38, 0.055), 0.04, 7);
        raise(line(x, v, 0.18, 0.36, 0.44, 0.32, 0.065), 0.04, 7);
        sink(smax(disc(x, v + 0.18, 0.15, 0.16), v + 0.18, 0.02), 0.04, 8);
        raise(disc(ax - 0.48, v + 0.22, 0.125, 0.075), 0.015, 9);
      }
    }
    // Hair over the crown and in long locks, combed into strands.
    if (v > -0.85) {
      let h = smax(egg(x, v - 0.32, n - 0.0, 0.92, 0.62, 0.52), 0.42 - v - 2 * max(0, 0.1 - n), 0.06);
      const far = box(x, v - 0.1, n - 0.25, 1.14, 0.95, 0.45);
      if (far > 0.25) h = min(h, far);
      else {
        h = min(h, tube(x, v, n, NIXIELA_HAIR[0]), tube(x, v, n, NIXIELA_HAIR[1]));
        if (x < 0) h = min(h, tube(x, v, n, NIXIELA_HAIR[2]), tube(x, v, n, NIXIELA_HAIR[4]));
        if (x > -0.2) h = min(h, tube(x, v, n, NIXIELA_HAIR[3]));
      }
      if (h < 0.08) h -= 0.02 * sin(hypot(x + 0.42, v - 0.8) * 3 + atan2(v - 0.8, x + 0.42) * 16 * smooth(0.1, 0.5, hypot(x + 0.42, v - 0.8)));
      add(h, 2);
    }
    // The starfish.
    if (x < -0.2 && v > 0.2) {
      const p = x + 0.62, q = v - 0.68, a = atan2(p + 0.1 * q, q) / (2 * PI) * 5, s = abs(a - round(a)) * 2, r = hypot(p, q);
      add(smax(r - 0.27 + 0.15 * s, abs(n - 0.46 - 0.12 * (0.2 - r)) - 0.075, 0.05) * 0.8, 3);
    }
  }
  return dist();
}, { step: 0.68, defaults: { face: '#f4d8c0', eye: '#fbfaf8', mouth: '#d83c30' } });

// --- Crystal Pieces: Coral Bay (1u DOM) --------------------------------------------------------------
// A clear dome on a black base with a reef inside: one painted fish among tubes, cups and branches of coral.

model('81c394d1', 'Crystal Pieces', 'Coral Bay (1u DOM)', 'body glass', { glass: 'body' }, (x, y, z) => {
  begin();
  add(smax(max(rect(x, y, 1, 1, 0.42) + 0.05 * z, -z), egg(x, y, z - 0.44, 1.16, 1.16, 1.26), 0.12), 0);
  paint(0.5 - z, 1);
  return dist();
}, { step: 0.8 });

// --- Crystal Pieces: Coral Bay (1u SA) ---------------------------------------------------------------
// The same reef in a tall key whose clear sides swell out on their way up to a small top.

model('bfdd51e1', 'Crystal Pieces', 'Coral Bay (1u SA)', 'body glass', { glass: 'body' }, (x, y, z) => {
  begin();
  const q = clamp(z / 1.42), t = q - 0.72 * q * (1 - q), a = abs(x) - 1 + 0.5 * t + 0.15, b = abs(y - 0.05 * t) - 1 + 0.5 * t + 0.15;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - 0.15) * 0.88;
  add(smax(smax(side, z - 1.4 + 0.1 * (1 - min(1, (x * x) / 0.25)), 0.22), -z, 0.04), 0);
  paint(0.36 - z, 1);
  return dist();
}, { step: 0.75 });

// --- Crystal Pieces: Cytrinoid -----------------------------------------------------------------------
// A bear cub in racing armour: wide goggles that sweep up into wings, a dark furry face under them, and a
// clasp of two shells across the chest.

const CYTRI_FRAME = [0, 0.36, 0.2, 0.28, 0.46, 0.31, 0.62, 0.42, 0.86, 0.8, 0.62, 0.79, 0.34, 0.9, 0, 0.93];
const CYTRI_LENS = [0, 0.4, 0.2, 0.36, 0.42, 0.41, 0.51, 0.52, 0.58, 0.69, 0.3, 0.63, 0, 0.61];
const CYTRI_WING = [0, -0.74, 0.12, -0.7, 0.22, -0.52, 0.46, -0.52, 0.74, -0.38, 0.8, -0.08, 0.5, -0.12, 0.34, -0.26, 0.16, -0.36, 0, -0.36];

const cytriNear = (d) => d < dist() + 0.06;

/** Four feet in a row, three toes each: two in front, one at each corner. */
const cytriFeet = (ax, v, n, m) => {
  if (v > -0.6 || !cytriNear(box(ax - 0.6, v + 0.92, n - 0.26, 0.55, 0.24, 0.42))) return;
  for (const [a, w, d] of [[0.33, -0.86, 0.46], [0.86, -0.82, 0.12]]) {
    add(egg(ax - a, v - w - 0.06, n - d + 0.08, 0.25, 0.17, 0.25), m);
    add(egg(every(ax - a, 3, 0.155), v - w, n - d, 0.095, 0.13, 0.19), m);
  }
};

model('1a3b5a35', 'Crystal Pieces', 'Cytrinoid', 'body ear visor gem face muzzle nose shoulder bow clasp armor paw panel', { bow: 'body', panel: 'body', shoulder: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The armoured body, its flanks crossed by slanting plates.
  add(box(x, y, z - 0.36, 0.94, 0.94, 0.42, 0.28), 0);
  melt(egg(x, v + 0.4, n + 0.02, 0.9, 0.5, 0.45), 0.1, 0);
  if (dist() < 0.06 && v < 0.1) {
    const s = v * 0.8 + ax * 0.5 - 0.2 * n;
    const c = max(abs(s + 0.19) - 0.26, 0.055 - abs(s + 0.2 + 0.3 * (ax - 0.6)), 0.13 - ax);
    paint(c, 10);
    if (abs(c) < 0.022) swell(-0.03);
  }
  if (v > -0.45) {
    add(egg(x, v - 0.24, n - 0.06, 0.74, 0.7, 0.54), 4);
    // Helmet: dark on one side, ridged plates on the other.
    const h = smax(box(x, v - 0.46, n + 0.1, 0.88, 0.6, 0.58, 0.34), 0.3 - v - 0.25 * smooth(0.2, -0.4, n), 0.08);
    add(h, x < -0.3 ? 1 : 0);
    if (dist() < 0.06 && x > 0.2 && material() === 0) swell(0.035 * sin((x * 0.8 + v * 0.5 - n * 0.5) * 17));
    // One plain ear, one with a plate on it, and the coloured fin behind.
    if (v > 0.42) {
      melt(smax(limb(x, v, n, -0.58, 0.8, 0.1, -0.67, 1.13, 0.08, 0.26, 0.07), abs(n - 0.1) - 0.16, 0.06), 0.04, 1);
      carve(egg(x + 0.63, v - 0.97, n - 0.32, 0.09, 0.13, 0.11), 0.03, 1);
      melt(limb(x, v, n, 0.56, 0.84, 0.1, 0.64, 1.12, 0.06, 0.2, 0.08), 0.04, 0);
      add(limb(x, v, n, 0.44, 0.9, 0.2, 0.74, 1.0, 0.12, 0.09, 0.06), 0);
    }
    if (x > 0.5 && v > 0.2) add(egg(x - 0.9, v - 0.7, n + 0.1, 0.17, 0.3, 0.3) - 0.02 * sin(v * 26), 12);
    // Tufts of the collar at the jaw.
    if (cytriNear(egg(ax - 0.76, v + 0.02, n - 0.18, 0.24, 0.36, 0.3))) {
      add(limb(ax, v, n, 0.72, -0.14, 0.26, 0.86, 0.28, 0.12, 0.19, 0.07), 7);
      add(limb(ax, v, n, 0.66, -0.22, 0.34, 0.6, 0.02, 0.4, 0.12, 0.05), 7);
    }
    if (n > 0.1) {
      // Goggles: a thick rim with a lens let into it, and a stone on the brow.
      const t = n - 0.56 + 0.3 * x * x, f = cytriNear(box(x, v - 0.6, n - 0.48, 0.92, 0.38, 0.32)) ? poly(ax, v, CYTRI_FRAME) - 0.02 : 9;
      if (f < 0.3) {
        add(smax(f, abs(t) - 0.12, 0.07), 0);
        const l = poly(ax, v, CYTRI_LENS);
        carve(max(l - 0.02, 0.03 - t), 0.03, 0);
        add(smax(l, abs(t + 0.02) - 0.1, 0.03), 2);
        add(egg(x, v - 0.785 - 0.12 * ax, n - 0.63, 0.23, 0.115, 0.12), 3);
      }
      // Muzzle: two cheeks and a chin under a round nose.
      if (cytriNear(egg(x, v - 0.1, n - 0.62, 0.36, 0.36, 0.3))) {
        add(egg(ax - 0.125, v - 0.1, n - 0.66, 0.185, 0.175, 0.18), 5);
        melt(egg(x, v + 0.08, n - 0.63, 0.145, 0.13, 0.16), 0.02, 5);
        add(egg(x, v - 0.265, n - 0.76, 0.17, 0.105, 0.11), 6);
      }
      // The clasp.
      if (v < 0.1) {
        const w = n - 0.62 + 0.46 * x * x, b = cytriNear(box(x, v + 0.41, n - 0.55, 0.86, 0.4, 0.42)) ? poly(ax, v, CYTRI_WING) - 0.02 : 9;
        if (b < 0.3) {
          add(smax(b, abs(w) - 0.13, 0.08), 8);
          const p = (ax - 0.5) * 0.9 + (v + 0.26) * 0.43, q = (v + 0.26) * 0.9 - (ax - 0.5) * 0.43;
          if (material() === 8 && dist() < 0.06) { sink(max(disc(p, q, 0.21, 0.105), -disc(p, q, 0.13, 0.04)), 0.07, 8, 0.02); }
          add(smax(poly(ax, v, [0, -0.74, 0.1, -0.72, 0.16, -0.36, 0, -0.34]) - 0.02, abs(w - 0.16) - 0.12, 0.06), 9);
        }
      }
    }
  }
  cytriFeet(ax, v, n, 11);
  return dist();
}, { step: 0.6, defaults: { nose: '#19181c' } });

// --- Crystal Pieces: Viridios ------------------------------------------------------------------------
// A husky pup in a hero's suit: a cap with ears, a wide visor with a beak on it, its tongue out, a shell on
// each side of the chest and an hourglass buckle between them.

model('764fe97b', 'Crystal Pieces', 'Viridios', 'body hat face visor beak nose tongue shell buckle fin cuff paw', { paw: 'face', cuff: 'fin', buckle: 'shell' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.36, 0.95, 0.95, 0.42, 0.3), 0);
  melt(egg(x, v + 0.44, n + 0.02, 0.92, 0.5, 0.52), 0.1, 0);
  if (v > -0.5) {
    // Cap: a thick shell open round a square white face.
    add(smax(box(x, v - 0.38, n + 0.1, 0.92, 0.6, 0.6, 0.38), 0.12 - v + 0.2 * n, 0.08), 1);
    add(box(x, v - 0.2, n - 0.1, 0.68, 0.62, 0.5, 0.2), 2);
    // Ears.
    if (v > 0.42) {
      melt(limb(ax, v, n, 0.58, 0.82, 0.24, 0.65, 1.05, 0.24, 0.22, 0.1), 0.05, 1);
      carve(egg(ax - 0.62, v - 0.93, n - 0.46, 0.085, 0.14, 0.11), 0.03, 1);
    }
    // Feathers at the jaw: a long one and a short one below it.
    if (cytriNear(box(ax - 0.86, v - 0.04, n - 0.16, 0.22, 0.5, 0.26))) {
      add(egg((ax - 0.84) * 0.92 - (v - 0.08) * 0.39, (v - 0.08) * 0.92 + (ax - 0.84) * 0.39, n - 0.26 + 0.4 * (ax - 0.84), 0.13, 0.36, 0.17), 9);
      add(limb(ax, v, n, 0.9, -0.3, 0.24, 1.0, -0.06, 0.14, 0.13, 0.05), 10);
    }
    if (n > 0.2) {
      const t = n - 0.62 + 0.16 * x * x;
      const l = max(rect(x, v - 0.44 - 0.05 * x * x, 0.6, 0.21, 0.05), 0.14 - hypot(x, v - 0.18));
      if (l < 0.3) add(smax(l, abs(t) - 0.09, 0.04), 3);
      add(smax(poly(ax, v, [0, 0.55, 0.05, 0.56, 0.17, 0.73, 0.12, 0.78, 0, 0.78]) - 0.01, abs(n - 0.68) - 0.09, 0.05), 4);
      // Muzzle, nose and tongue.
      if (cytriNear(egg(x, v - 0.08, n - 0.64, 0.38, 0.36, 0.32))) {
        add(egg(ax - 0.125, v - 0.09, n - 0.64, 0.185, 0.165, 0.18), 2);
        add(egg(x, v - 0.25, n - 0.78, 0.17, 0.11, 0.11), 5);
        add(egg(x + 0.02, v + 0.14, n - 0.66, 0.13, 0.14, 0.13), 6);
      }
    }
  }
  if (n > 0.1 && v < 0) {
    // Shells: domes scored by an arc and two spokes.
    if (cytriNear(egg(ax - 0.45, v + 0.44, n - 0.5, 0.34, 0.34, 0.26))) {
      add(egg(ax - 0.45, v + 0.44, n - 0.5, 0.3, 0.27, 0.21), 7);
      if (material() === 7 && dist() < 0.05) {
        const p = ax - 0.45, q = v + 0.44;
        const l = q - 0.07 - 0.35 * p + 0.9 * p * p, g = min(abs(l), l < 0 ? min(abs(p * 0.9 + q * 0.44 + 0.06), abs(p * 0.98 - q * 0.2 - 0.09)) : 9);
        swell(-0.06 * clamp(1 - g / 0.036));
      }
    }
    add(smax(poly(ax, v, [0, -0.38, 0.14, -0.38, 0.065, -0.54, 0.15, -0.72, 0, -0.72]) - 0.012, abs(n - 0.54) - 0.11, 0.03), 8);
  }
  cytriFeet(ax, v, n, 11);
  return dist();
}, { step: 0.65, defaults: { nose: '#19181c', tongue: '#e0584c', beak: '#f4cc18' } });

// --- Crystal Pieces: Tigo (Website version) ----------------------------------------------------------
// The tiger cub without its visor, flat on its back like a cushion, all four paws in the air.

const TIGO2_PATCH = [[0, 0.86, 0.1], [-0.13, 0.84, 0.085], [0.13, 0.86, 0.085], [-0.08, 0.98, 0.08], [0.08, 0.98, 0.08], [0.02, 0.74, 0.08]];

model('2de4d376', 'Crystal Pieces', 'Tigo (Website version)', 'body patch eye muzzle nose belly hand pad', { nose: 'eye', pad: 'belly' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.4, 1.1, 0.22, 0.4), 0);
  melt(egg(x, v - 0.02, n - 0.02, 0.9, 0.98, 0.46), 0.16, 0);
  if (dist() > 0.7) return dist() - 0.45;
  // Stripes down the flanks and one under the belly.
  if (dist() < 0.05 && ((ax > 0.7 && n < 0.14 && abs(every(y - 0.12, 3, 0.46)) < 0.1 - 0.12 * abs(z - 0.52) && z > 0.24) || (n < 0.12 && v < -0.8 && abs(ax - 0.36) < 0.13 && z > 0.12))) { paint(-1, 1); swell(0.02); }
  if (v > 0.55) {
    // Ears at the corners, the hollow in the color of the stripes.
    const p = (ax - 0.72) * 0.86 - (v - 0.86) * 0.5, q = (v - 0.86) * 0.86 + (ax - 0.72) * 0.5, e = smax(hypot(p, q) - 0.25, abs(p) * 0.8 + q * 0.55 - 0.2, 0.08);
    melt(smax(e, abs(n - 0.14) - 0.12, 0.09), 0.06, 0);
    paint(max(e + 0.07, 0.15 - n), 1);
  }
  if (n > -0.1) {
    if (v > 0.5) { let d = 9; for (const [a, b, r] of TIGO2_PATCH) d = min(d, hypot(x - a, v - b) - r); raise(d, 0.045, 1, 0.04); }
    add(limb(ax, v, n, 0.74, 0.36, 0.33, 0.88, 0.28, 0.16, 0.09, 0.06), 1);
    add(egg(ax - 0.41, v - 0.46, n - 0.46, 0.14, 0.14, 0.09), 2);
    add(egg(x - 0.02, v - 0.13 - 0.1 * x, n - 0.5, 0.27, 0.17, 0.14), 3);
    add(egg(x + 0.03, v - 0.2, n - 0.62, 0.09, 0.08, 0.05), 4);
    add(egg(x, v + 0.5, n - 0.36, 0.39, 0.39, 0.2), 5);
    if (!cytriNear(box(ax - 0.74, v + 0.34, n - 0.24, 0.34, 0.66, 0.4))) return dist();
    // Fists up by the cheeks.
    add(egg(ax - 0.75, v - 0.06, n - 0.32, 0.2, 0.185, 0.19), 6);
    if (material() === 6 && dist() < 0.04 && v > 0.02) swell(-0.035 * clamp(1 - abs(abs(ax - 0.74) - 0.06) / 0.03));
    // Feet turned up: four round toes and the pad.
    melt(egg(ax - 0.74, v + 0.58, n - 0.2, 0.24, 0.31, 0.24), 0.03, 0);
    for (const [a, b, r] of [[0.52, -0.38, 0.09], [0.66, -0.27, 0.1], [0.82, -0.28, 0.1], [0.94, -0.42, 0.09]]) add(ball(ax - a, v - b, n - 0.36 + 0.2 * max(0, ax - 0.7), r), 6);
    add(egg(ax - 0.75, v + 0.62, n - 0.4, 0.15, 0.16, 0.08), 7);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a', nose: '#17151a', muzzle: '#f4f3f0', belly: '#f4f3f0', pad: '#f4f3f0', hand: '#f4f3f0' } });

// --- Crystal Pieces: Chiko Chiko ---------------------------------------------------------------------
// A round chick sitting back on its tail with both big feet up in front.

model('2792b1d8', 'Crystal Pieces', 'Chiko Chiko', 'body eye beak foot comb wing dot', { wing: 'comb', dot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The skirt spreads to the corners of the key; the bird is round.
  add(cap(x, y, z, 0.6, 0.2, 0, 0.5), 0);
  melt(egg(x, y - 0.02, z - 0.52, 0.9, 0.92, 0.78), 0.5, 0);
  if (v > 0.6) for (const [a, b, r] of [[-0.15, 1.0, 0.07], [0, 1.08, 0.075], [0.15, 1.0, 0.07]]) add(limb(x, v, n, 0, 0.84, 0.1, a, b, 0.08, 0.09, r), 4);
  // Stubs of wings held low at the sides.
  if (ax > 0.5) {
    const w = limb(ax, y, z, 0.86, -0.02, 0.56, 0.97, -0.26, 0.42, 0.16, 0.14);
    melt(w, 0.08, 0);
    if (w < 0.03) paint(hypot(ax - 1.02, y + 0.3, z - 0.4) - 0.2, 5);
  }
  if (n > 0) {
    if (dist() < 0.1) carve(ball(ax - 0.62, v + 0.02, n - 0.5, 0.065), 0.03, 6);
    const e = egg(ax - 0.43, v - 0.3, n - 0.53, 0.145, 0.145, 0.12);
    carve(e - 0.025, 0.02, 0);
    add(e, 1);
    // Beak, a little open.
    add(egg(x, v - 0.17, n - 0.76, 0.18, 0.115, 0.21), 2);
    add(egg(x, v - 0.0, n - 0.7, 0.135, 0.09, 0.17), 2);
    // Feet: a narrow heel, three toes on top.
    if (v < 0) {
      add(limb(ax, v, n, 0.42, -0.94, 0.42, 0.42, -0.58, 0.6, 0.13, 0.22), 3);
      for (const a of [-0.15, 0, 0.15]) add(limb(ax, v, n, 0.42 + a * 0.6, -0.58, 0.64, 0.42 + a * 1.15, a ? -0.36 : -0.27, 0.66, 0.12, 0.085), 3);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a', beak: '#f8821a', foot: '#f8821a' } });

// --- Smyleey x Godmade: Junkii -----------------------------------------------------------------------
// A square little monster in 3D glasses, laughing with its whole jaw, the tongue up one cheek and two
// rings through one ear.

const JUNKII_TONGUE = [-0.26, -0.5, 0.5, 0.12, -0.44, -0.36, 0.66, 0.15, -0.6, -0.1, 0.62, 0.18, -0.64, 0.1, 0.54, 0.17];
const JUNKII_TEETH = [[-0.24, -0.64, 0.16, 0.085], [0.03, -0.68, 0.2, 0.11], [0.32, -0.6, 0.2, 0.105], [-0.1, -0.33, -0.09, 0.075], [0.18, -0.32, -0.1, 0.08], [0.46, -0.2, -0.12, 0.07]];

const junkiiNear = (d) => d < dist() + 0.06;

model('71bdc01a', 'Smyleey x Godmade', 'Junkii', 'body stripe hair frame lens eye nose tongue mouth tooth inner ring', { inner: 'lens', hair: 'stripe', ring: 'frame' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A key like a sandwich: hide that hangs in folds, and a bright layer showing under it.
  add(smax(wedge(x, y, z, 0.88, 0.14, 1.1, 0.34, 0.2), -0.92 - v, 0.14), 0);
  if (dist() < 0.08 && n < 0.2) {
    const u = ax > abs(y) ? y : x, h = z - 0.52 - 0.035 * sin(u * 11) - 0.02 * sin(u * 23);
    if (abs(h) < 0.1) { paint(-1, 1); swell(-0.02); } else swell(0.02 * sin(u * 15 + z * 3) * smooth(0.9, 0.6, z));
  }
  melt(egg(x, v - 0.3, n - 0.02, 0.84, 0.66, 0.44), 0.12, 0);
  // The jaw, wider than the key, and the muzzle over it.
  melt(egg(x, v + 0.58, n - 0.28, 1.0, 0.38, 0.5), 0.06, 0);
  melt(egg(ax - 0.66, v + 0.22, n - 0.26, 0.34, 0.36, 0.38), 0.1, 0);
  if (n > 0) {
    melt(egg(x, v + 0.07, n - 0.44, 0.46, 0.27, 0.3), 0.05, 0);
    const c = -0.48 + 0.6 * x * x + 0.05 * x, k = 0.17 * sqrt(max(0, 1 - (x * x) / 0.62));
    const m = max((abs(v - c) - k) * 0.7, ax - 0.76);
    if (m < 0.2) carve(max(m, 0.22 - n), 0.05, 8);
    if (v < 0.1 && junkiiNear(max(ax - 0.6, abs(v + 0.4) - 0.36))) for (const [a, b, h, r] of JUNKII_TEETH) add(limb(x, v, n, a, b, 0.5, a, b + h, 0.56, r, 0.025), 9);
  }
  if (v > 0.45) {
    // Ears: a round one, and one with two rings.
    const e = hypot(ax - 0.7, v - 0.86) - 0.25;
    melt(smax(e, abs(n - 0.12) - 0.16, 0.1), 0.05, 0);
    if (n > 0) {
      carve(egg(ax - 0.7, v - 0.88, n - 0.32, 0.14, 0.15, 0.14), 0.03, 10);
      if (x > 0) for (const b of [0.8, 0.98]) add(tube(x, v, n, [0.5, b, 0.24, 0.05, 0.6, b, 0.38, 0.055, 0.8, b, 0.38, 0.055, 0.92, b, 0.22, 0.05]), 11);
      // A forelock combed across.
      const h = egg(x + 0.06 + 0.4 * (v - 0.84), v - 0.86, n - 0.3, 0.36, 0.2, 0.19);
      if (h < 0.1) melt(h - 0.05 * abs(sin((x + 0.9 * v) * 14)), 0.03, 2);
    }
  }
  // Glasses: two square lenses in one straight bar, with arms along the sides of the head.
  if (v > 0 && v < 0.8) {
    const w = v - 0.37, t = n - 0.62 + 0.1 * x * x, f = rect(ax, w, 0.76, 0.235, 0.05), l = rect(ax - 0.38, w, 0.29, 0.145, 0.03);
    if (n > 0.2 && f < 0.2) {
      const bar = max(f, -0.03 - (w + 0.1) - smooth(0.05, 0.12, ax));
      add(smax(bar, abs(t) - 0.09, 0.03), 3);
      carve(max(l, 0.0 - t), 0.015, 4);
      if (l < 0) { add(max(l, abs(t + 0.04) - 0.06), 4); add(egg(ax - 0.36, w + 0.01, t - 0.0, 0.13, 0.085, 0.07), 5); }
    }
    add(limb(ax, v, n, 0.78, 0.42, 0.52, 1.0, 0.44, -0.3, 0.062, 0.055), 3);
  }
  if (n > 0.3) {
    // A nose that runs, and the tongue.
    if (junkiiNear(egg(x, v - 0.16, n - 0.7, 0.2, 0.2, 0.2))) {
      add(egg(x, v - 0.19, n - 0.72, 0.13, 0.1, 0.13), 6);
      for (const a of [-0.09, 0, 0.09]) add(limb(x, v, n, a, 0.15, 0.78, a * 1.3, a ? 0.05 : 0.02, 0.74, 0.05, 0.03), 6);
    }
    const g = tube(x, v, n, JUNKII_TONGUE);
    if (junkiiNear(g)) { add(g, 7); if (material() === 7 && dist() < 0.05) swell(-0.05 * clamp(1 - abs(line(x, v, -0.36, -0.44, -0.65, 0.08, 0)) / 0.035)); }
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#f1eee8', eye: '#f1eee8' } });

// --- Smyleey x Godmade: Kaeebi -----------------------------------------------------------------------
// A one-horned imp with a sour look sideways: combed eyebrows, a crooked row of teeth and a tusk at each
// corner of the mouth.

const KAEEBI_BROW = [0.13, 0.33, 0.17, 0.47, 0.42, 0.71, 0.7, 0.79, 0.84, 0.6, 0.76, 0.46, 0.52, 0.45, 0.32, 0.37];

model('11ea513d', 'Smyleey x Godmade', 'Kaeebi', 'body brow eye pupil nose horn rim tooth tusk ear inner mark bib foot stripe mouth', { stripe: 'horn', rim: 'body', mark: 'body', tusk: 'horn', nose: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.12, 0.3, 0.3), 0);
  if (dist() < 0.06) paint(z - 0.2 - 0.04 * sin(x * 7), 12);
  melt(egg(x, v - 0.2, n - 0.0, 0.9, 0.84, 0.48), 0.14, 0);
  // Muzzle and chin bulge forward together.
  melt(egg(x, v + 0.36, n - 0.18, 0.84, 0.42, 0.46), 0.12, 0);
  // Ears: a curl on each side of the head.
  if (ax > 0.6 && v > -0.2) {
    add(egg(ax - 0.9, v - 0.36, n - 0.08, 0.13, 0.24, 0.16), 10);
    add(tube(ax, v, n, [0.86, 0.6, 0.2, 0.075, 1.0, 0.54, 0.08, 0.1, 1.03, 0.32, 0.02, 0.1, 0.94, 0.12, 0.12, 0.11]), 9);
  }
  if (v < -0.7) {
    add(limb(ax, v, n, 0.62, -0.84, 0.1, 0.86, -1.02, 0.18, 0.12, 0.15), 13);
    if (material() === 13 && sin((ax + v * 0.4) * 34) > 0) paint(-1, 14);
  }
  if (n > 0) {
    // Horn in its ring.
    if (v > 0.4) {
      melt(hypot(hypot(x, v - 0.78) - 0.2, n - 0.4) - 0.06, 0.03, 6);
      add(limb(x, v, n, 0, 0.78, 0.42, 0, 1.13, 0.7, 0.175, 0.025), 5);
    }
    // Eyes, one round, one drawn out, both looking to the same side.
    if (junkiiNear(egg(ax - 0.43, v - 0.27, n - 0.44, 0.34, 0.28, 0.28))) {
      add(x < 0 ? egg(x + 0.42, v - 0.28, n - 0.42, 0.23, 0.215, 0.21) : egg(x - 0.43, v - 0.25 + 0.12 * (x - 0.43), n - 0.42, 0.28, 0.205, 0.21), 2);
      paint(max(x < 0 ? disc(x + 0.36, v - 0.27, 0.075) : disc(x - 0.52, v - 0.24, 0.08), 0.4 - n), 3);
    }
    const b = poly(ax, v, KAEEBI_BROW);
    if (b < 0.2) add(smax(b, abs(n - 0.54 + 0.25 * ax * ax) - 0.13, 0.08) - 0.018 * sin((ax * 0.75 + v) * 44), 1);
    add(limb(x, v, n, 0, -0.02, 0.56, 0, 0.06, 0.84, 0.165, 0.085), 4);
    // Paint under the eyes.
    paint(x > 0 ? line(x, v, 0.24, 0.0, 0.72, -0.1, 0.045) : line(x, v, -0.66, 0.0, -0.5, -0.06, 0.055), 11);
    // Mouth.
    if (v < 0 && junkiiNear(max(ax - 0.8, abs(v + 0.46) - 0.32))) {
      const c = -0.46 + 0.14 * x * x - 0.05 * x, m = max(abs(v - c) - 0.16 * (1 - (x * x) / 0.55), ax - 0.62);
      carve(max(m, 0.26 - n), 0.04, 15);
      const u = x + 0.1, i = every(u, 5, 0.19), k = round((u - i) / 0.19), h = 0.02 * sin(k * 2.6 + 1);
      add(box(i, v + 0.38 + h - 0.05 * x, n - 0.54 + 0.2 * x * x, 0.086, 0.115 - h, 0.08, 0.04), 7);
      melt(tube(x, v, n, [-0.6, -0.36, 0.44, 0.05, -0.28, -0.26, 0.62, 0.075, 0.28, -0.23, 0.62, 0.075, 0.6, -0.32, 0.44, 0.05]), 0.06, 0);
      melt(tube(x, v, n, [-0.62, -0.48, 0.42, 0.06, -0.3, -0.64, 0.58, 0.085, 0.3, -0.66, 0.58, 0.085, 0.62, -0.52, 0.42, 0.06]), 0.05, 0);
      add(limb(ax, v, n, 0.58, -0.56, 0.52, 0.56, -0.32, 0.6, 0.125, 0.035), 8);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f2ee', tooth: '#f1eee8', mouth: '#2a2228', foot: '#f1eee8' } });
