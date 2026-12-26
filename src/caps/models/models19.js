// The second half of the 40 begun in models18.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, smax, smooth, ball, egg, box,
  limb, disc, rect, line, slab, cap, tube,
} from '../../render/sdf.js';
import { every } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models18.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, PI } = Math;

// --- Gothcaps: Mason --------------------------------------------------------------------------
// The all-seeing eye in its triangle, standing up from a plain key.

model('971c6091', 'Gothcaps', 'Mason', 'body top seal', { top: 'body', seal: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.08, 0.02, 1.08), 0);
  if (z > 0.8) {
    const w = y - 0.02;
    paint(max(rect(x, w, 0.69, 0.69, 0.12), 1.0 - z), 1);
    const tri = max(abs(x) * 0.904 + (w - 0.6) * 0.427, -0.52 - w);
    const lens = max(hypot(x, w + 0.38) - 0.43, hypot(x, w - 0.06) - 0.43);
    const iris = max(abs(disc(x, w + 0.08, 0.15, 0.12)) - 0.038, lens);
    add(slab(min(abs(tri + 0.06) - 0.058, max(abs(lens) - 0.046, tri), iris), z, 0.94, 1.17, 0.02), 2);
  }
  return dist();
}, { step: 0.7 });

// --- trmk: Nugget -------------------------------------------------------------------------------
// A plain key with a rough skin. All of the work is in the finish.

model('f9ec7b01', 'trmk', 'Nugget', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.1, 0.03, 1.1), 0);
  paint(max(rect(x, y - 0.04, 0.56, 0.56, 0.14), 1.0 - z), 1);
  if (dist() < 0.04) swell(0.012 * (noise(x * 7, y * 7, z * 7, 3) - 0.5));
  return dist();
}, { step: 0.8 });

// --- Zorbcaps: Shepherd --------------------------------------------------------------------------
// A small figure in a hooded cloak, holding a crook.

model('70796791', 'Zorbcaps', 'Shepherd', 'body face eye hand staff club lining', { face: 'body', hand: 'body', staff: 'body', club: 'staff', lining: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.12, 0.34, 0.14), 0);
  if (n > 0) {
    // The cloak falls open below the chin.
    const slit = max(ax - 0.19 - 0.12 * smooth(-0.6, -0.98, v), v + 0.3);
    const arch = max(ax * 0.72 + (v - 0.87) * 0.69, disc(x, v - 0.12, 0.65, 0.76), -0.34 - v);
    const open = min(slit, arch);
    raise(abs(open + 0.02) - 0.13, 0.1, 0, 0.1);
    carve(max(arch, 0.08 - n), 0.05, 0);
    carve(max(slit, 0.2 - n), 0.05, 6);
    // Face deep in the hood, with two pinpricks for eyes.
    add(smax(egg(x, v - 0.08, n - 0.1, 0.67, 0.72, 0.3), arch - 0.02, 0.05), 1);
    carve(ball(ax - 0.29, v + 0.06, n - 0.38, 0.065), 0.02, 2);
    // Hands, and the staff through the right one.
    add(ball(x + 0.76, v + 0.42, n - 0.36, 0.125), 3);
    add(tube(x, v, n, [0.7, -0.92, 0.38, 0.05, 0.71, -0.3, 0.42, 0.055, 0.72, 0.3, 0.44, 0.06]), 4);
    add(limb(x, v, n, 0.72, 0.36, 0.44, 0.735, 0.68, 0.42, 0.075, 0.115), 5);
    add(ball(x - 0.71, v + 0.42, n - 0.46, 0.125), 3);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- Artkey: Raiji --------------------------------------------------------------------------------
// The thunder beast again, scowling over its own drum: a flat upper lip from side to side, fangs hanging
// from it, and the drum filling everything below.

model('20336725', 'Artkey', 'Raiji', 'body horn brow nose tooth mouth cheek strap belly lip eye', { horn: 'body', brow: 'body', nose: 'brow', tooth: 'body', mouth: 'cheek', cheek: 'body', strap: 'brow', belly: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.98, 0.5, 1.14, 0.16, 0.36), hypot(x, y, (z - 0.38) * 0.84) - 1.1, 0.24), 0);
  add(limb(ax, v, n, 0.44, 0.72, 0.1, 0.52, 0.95, 0.18, 0.125, 0.035) - 0.012 * sin(v * 60), 1);
  if (n > -0.35) {
    melt(egg(x, v - 0.28, n - 0.02, 0.94, 0.54, 0.46), 0.16, 0);
    // Furrow between the brows, running down into a broad snout.
    melt(limb(ax, v, n, 0.05, 0.62, 0.42, 0.04, 0.42, 0.48, 0.035, 0.05), 0.04, 0);
    melt(egg(x, v - 0.08, n - 0.36, 0.62, 0.2, 0.2), 0.08, 0);
    if (ax < 1 && v > 0 && v < 0.85 && dist() < 0.3) {
      // Each brow is one rope of hair laid on the forehead: up from the bridge of the nose to the
      // temple, round, and back under the eye, which is left as a slit inside the fold.
      const up = min(line(ax, v, 0.14, 0.4, 0.36, 0.56, 0.075 + 0.05 * smooth(0.12, 0.36, ax)), line(ax, v, 0.36, 0.56, 0.6, 0.6, 0.125), line(ax, v, 0.6, 0.6, 0.79, 0.44, 0.115));
      const low = min(line(ax, v, 0.79, 0.44, 0.76, 0.32, 0.11), line(ax, v, 0.76, 0.32, 0.56, 0.21, 0.11), line(ax, v, 0.56, 0.21, 0.4, 0.22, 0.05 + 0.06 * smooth(0.36, 0.56, ax)));
      paint(max(line(ax, v, 0.2, 0.345, 0.64, 0.42, 0.07), dist() - 0.02), 10);
      const twist = up < low ? ax * 46 - v * 34 : ax * 40 + v * 46;
      raise(min(up, low) + 0.005, 0.12 + 0.02 * sin(twist), 2, 0.09);
    }
    // Nose: narrow at the bridge, flared over the lip.
    add(limb(x, v, n, 0, 0.32, 0.52, 0, 0.18, 0.62, 0.09, 0.19), 3);
    melt(egg(ax - 0.2, v - 0.12, n - 0.6, 0.18, 0.14, 0.17), 0.1, 3);
    carve(egg(ax - 0.15, v - 0.03, n - 0.77, 0.075, 0.05, 0.1), 0.02, 10);
    // Mouth, upper lip and the fangs hanging from it.
    carve(egg(x, v + 0.2, n - 0.5, 0.78, 0.17, 0.32), 0.05, 5);
    add(egg(x, v + 0.24, n - 0.2, 0.62, 0.16, 0.16) - 0.016 * sin((x + v) * 44), 5);
    add(tube(ax, v, n, [0, -0.03, 0.6, 0.055, 0.36, -0.04, 0.53, 0.06, 0.72, -0.03, 0.34, 0.06, 0.95, 0.04, 0.02, 0.05]), 9);
    add(limb(ax, v, n, 0.34, -0.09, 0.53, 0.33, -0.37, 0.58, 0.11, 0.025), 4);
    add(limb(ax, v, n, 0.55, -0.09, 0.42, 0.55, -0.33, 0.48, 0.1, 0.025), 4);
    // Cheek tufts tucked against the sides, and the cords that hold the drum.
    add(egg(ax - 0.81, v + 0.3, n - 0.08, 0.24, 0.29, 0.28) - 0.014 * sin((v - ax * 0.6) * 50), 6);
    add(limb(ax, v, n, 0.75, -0.06, 0.38, 0.77, -0.46, 0.42, 0.05, 0.05), 7);
    for (const [p, q, r] of [[0.79, -0.5, 0.4], [0.79, -0.66, 0.38], [0.74, -0.82, 0.35], [0.64, -0.96, 0.31]]) add(box(ax - p, v - q, n - r, 0.095, 0.065, 0.1, 0.03), 7);
    // The drum: a round shield nearly as wide as the key, with a pleated edge.
    const d = disc(x, v + 0.69, 0.72, 0.42);
    add(smax(d - 0.02 * sin(atan2(v + 0.69, x * 0.6) * 34), abs(n - 0.3 + 0.1 * x * x) - 0.14, 0.06), 8);
  }
  return dist();
}, { step: 0.62, defaults: { mouth: '#1c1418', eye: '#1c1418' } });

// --- Artkey: King ---------------------------------------------------------------------------------
// The first of a chess set. Each head is a block standing on the slope of the key, v its height.

model('417a45ed', 'Artkey', 'King', 'body face hair crown trim band gem velvet eye lip fur', { hair: 'body', trim: 'crown', band: 'crown', gem: 'crown', velvet: 'fur', eye: 'face', lip: 'face', fur: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.24, 0.9, 0.06, 0.24), 0);
  if (v < -0.1 && n > -0.6) add(tube(ax, v, n, [0.2, -1.04, 0.2, 0.1, 0.66, -0.88, 0.16, 0.17, 0.92, -0.52, -0.06, 0.18, 0.98, -0.14, -0.3, 0.1]) - 0.035 * noise(x * 15, v * 15, n * 15, 2), 10);
  if (v > 0.16) paint(-1, 2);
  const q = rect(x, n + 0.06, 0.88, 0.5, 0.34);
  // Head: hair, then the face let into the front of it.
  add(smax(q + 0.07, max(v - 0.46, -0.86 - v), 0.2), 2);
  if (material() === 2 && dist() < 0.05) swell(0.008 * sin(atan2(x, v - 1.2) * 60 + 3 * noise(x * 4, v * 4, n * 4, 2)));
  if (v < 0.4) {
    add(egg(ax - 0.9, v - 0.0, n + 0.02, 0.1, 0.17, 0.12), 1);
    if (n > 0) {
      melt(egg(x, v - 0.02, n - 0.3, 0.68, 0.34, 0.24), 0.03, 1);
      // Scowl.
      melt(tube(ax, v, n, [0.05, 0.06, 0.56, 0.06, 0.24, 0.12, 0.54, 0.07, 0.56, 0.18, 0.4, 0.06]), 0.05, 1);
      melt(egg(ax - 0.36, v + 0.1, n - 0.44, 0.22, 0.09, 0.1), 0.04, 1);
      add(egg((ax - 0.34) * 0.97 - (v - 0.02) * 0.2, (v - 0.015) * 0.97 + (ax - 0.34) * -0.24, n - 0.5, 0.16, 0.055, 0.05), 8);
      melt(limb(x, v, n, 0, 0.14, 0.54, 0, -0.12, 0.68, 0.07, 0.11), 0.05, 1);
      melt(egg(ax - 0.1, v + 0.13, n - 0.62, 0.085, 0.07, 0.09), 0.03, 1);
      // Beard, moustache, and a mouth pulled down between them.
      const comb = (k) => 0.006 * sin(k * 56 + 3 * noise(x * 5, v * 5, 1, 4));
      add(egg(x, v + 0.56, n - 0.18, 0.82, 0.4, 0.42) - comb(ax + 0.35 * v), 2);
      melt(tube(ax, v, n, [0.64, -0.5, 0.34, 0.14, 0.76, -0.2, 0.26, 0.1, 0.8, 0.14, 0.18, 0.08]) - comb(ax), 0.08, 2);
      add(tube(ax, v, n, [0.08, -0.25, 0.63, 0.1, 0.3, -0.29, 0.59, 0.16, 0.45, -0.46, 0.52, 0.15, 0.46, -0.66, 0.46, 0.07]) - comb(v + 0.6 * ax), 2);
      carve(egg(x, v + 0.48 + 0.5 * x * x, n - 0.66, 0.24, 0.07, 0.14), 0.02, 2);
      add(tube(ax, v, n, [0, -0.45, 0.61, 0.06, 0.12, -0.47, 0.6, 0.06, 0.23, -0.54, 0.56, 0.035]), 9);
    }
  }
  // The crown runs round the block: s is the distance along it from the middle of the front.
  const s = n > 0.1 ? ax : 0.9 + (0.1 - n), h = max(0.94 - 1.02 * s, 0.44, s < 1.0 ? 0.78 - 2.2 * abs(s - 0.8) : 0.8 - 1.8 * abs(s - 1.38));
  add(smax(abs(q) - 0.05, max(v - h, 0.2 - v) * 0.5, 0.03), 3);
  add(smax(abs(q) - 0.075, (abs(v - h + 0.035) - 0.04) * 0.5, 0.03), 4);
  if (n > 0.2) {
    raise(max(ax * 0.84 + (v - 0.68) * 0.54, 0.28 - v), 0.025, 7, 0.02);
    add((ax * 1.15 + abs(v - 0.42) * 0.8 + abs(n - 0.47) * 0.9 - 0.17) * 0.56, 6);
    raise(ball(ax - 0.62, v - 0.36, n - 0.4, 0.05), 0.03, 4);
  }
  add(smax(abs(q - 0.01) - 0.085, abs(v - 0.215) - 0.05, 0.04), 5);
  return dist();
}, { step: 0.6 });

// --- Artkey: Queen --------------------------------------------------------------------------------
// One great puff of hair with a tiara on the front of it, a round face, and a high winged collar.

model('a80ead35', 'Artkey', 'Queen', 'body face hair crown gem eye pupil glint lash lip fur trim gown edge', { crown: 'trim', gem: 'crown', eye: 'face', pupil: 'eye', glint: 'eye', lash: 'hair', lip: 'face', fur: 'body', trim: 'body', gown: 'body', edge: 'crown' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.24, 0.86, 0.1, 0.24), 0);
  // The hair: a cushion wider than the face, hanging down past both sides of it.
  add(egg(x, v - 0.32, n + 0.08, 1.12, 0.6, 0.78), 2);
  melt(egg(ax - 0.72, v + 0.08, n - 0.02, 0.32, 0.4, 0.42), 0.2, 2);
  if (n > 0 && v < 0.55) {
    carve(egg(ax - 0.33, v + 0.02, n - 0.68, 0.3, 0.2, 0.2), 0.05, 2);
    add(egg(x, v + 0.24, n - 0.24, 0.72 - 0.12 * smooth(-0.3, -0.7, v), 0.5, 0.38), 1);
    // The hairline dips in the middle and rolls away to each side.
    melt(tube(ax, v, n, [0, 0.18, 0.58, 0.1, 0.32, 0.33, 0.54, 0.13, 0.62, 0.18, 0.42, 0.14, 0.78, -0.16, 0.26, 0.13]), 0.06, 2);
  }
  if (dist() < 0.05 && material() === 2) swell(0.004 * sin(atan2(x, 1.5 - v * 0.8) * 64 + (n > 0 ? 0 : n * 40) + 9 * noise(x * 2.5, v * 1.6, n * 2.5, 2)));
  // The tiara stands on the front of the puff, which fills it from behind.
  if (n > -0.3 && v > 0.4) {
    const s = atan2(ax, n + 0.3), foot = 0.62 - 0.05 * s, h = foot + 0.13 + 0.11 * max(1 - s / 0.26, 0) + 0.09 * abs(cos(s * 6.2)), lean = 1.04 - 0.4 * (v - foot);
    add(max(smax(abs(disc(x, n + 0.08, 0.9 * lean, 0.66 * lean)) - 0.05, max(v - h, foot - v) * 0.7, 0.03), -0.25 - n), 3);
    if (material() === 3) paint(max(h - 0.06 - v, dist() - 0.02), 13);
    add((ax + abs(v - 0.75) * 0.8 + abs(n - 0.57) * 0.9 - 0.15) * 0.6, 4);
  }
  if (n > 0 && v < 0.3) {
    carve(egg(ax - 0.32, v + 0.21, n - 0.72, 0.27, 0.21, 0.22), 0.04, 1);
    add(egg(ax - 0.32, v + 0.21, n - 0.43, 0.24, 0.18, 0.16), 5);
    if (material() === 5) {
      paint(hypot(ax - 0.31, v + 0.21) - 0.14, 6);
      paint(hypot(x - (x > 0 ? 0.35 : -0.27), v + 0.15) - 0.045, 7);
    }
    add(tube(ax, v, n, [0.11, -0.1, 0.58, 0.018, 0.29, -0.015, 0.585, 0.032, 0.46, -0.05, 0.54, 0.036, 0.6, -0.04, 0.46, 0.02]), 8);
    melt(limb(x, v, n, 0, -0.24, 0.55, 0, -0.38, 0.61, 0.05, 0.07), 0.09, 1);
    add(egg(ax - 0.05, v + 0.51, n - 0.54, 0.09, 0.036, 0.05), 9);
    add(egg(x, v + 0.555, n - 0.53, 0.085, 0.036, 0.05), 9);
  }
  if (v < 0.35 && n > -0.5) {
    // Collar: a wing each side, from a V under the chin up to the ear, fur under it, then the gown.
    melt(egg(ax - 0.66, v + 0.62, n - 0.06, 0.36, 0.34, 0.32), 0.08, 0);
    const top = -0.8 + 0.5 * ax + 0.3 * ax * ax, low = -0.96 + 0.46 * ax + 0.16 * ax * ax, out = 0.59 - 0.26 * ax * ax;
    add(smax(max(v - top, low - v) * 0.75, max(n - out, out - 0.2 - n, ax - 1.08 - 0.2 * v), 0.1), 11);
    add(tube(ax, v, n, [0, -0.98, 0.5, 0.06, 0.45, -0.76, 0.48, 0.08, 0.98, -0.42, 0.27, 0.08]) - 0.016 * noise(x * 15, v * 15, 1, 2), 10);
    add(egg(ax - 0.34, v + 0.92, n - 0.18, 0.42, 0.24, 0.28), 12);
    add(tube(ax, v, n, [0.06, -1.0, 0.36, 0.045, 0.36, -1.0, 0.46, 0.05, 0.76, -0.84, 0.32, 0.05]), 11);
  }
  return dist();
}, { step: 0.62 });

// --- Artkey: Knight -------------------------------------------------------------------------------
// A helmet with a heavy nose guard, and mail buckled up to the lip.

model('7904db18', 'Artkey', 'Knight', 'body helm band rivet edge guard face hair eye lip mail strap wing', { helm: 'body', band: 'helm', rivet: 'band', edge: 'band', guard: 'band', hair: 'body', eye: 'body', lip: 'face', mail: 'body', strap: 'guard', wing: 'strap' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 0.9, 0.04, 0.24), 0);
  const q = rect(x, n + 0.08, 0.84, 0.5, 0.26);
  add(smax(q + 0.06, max(v - 0.3, -0.7 - v), 0.12), 7);
  // Helmet with bevelled corners, a riveted band round the rim.
  add(smax(smax(q + 0.04 * smooth(0.4, 0.9, v), (ax + n + 0.08) * 0.707 - 0.82, 0.06), max(v - 0.8, 0.16 - v), 0.09), 1);
  add(smax(q - 0.045, abs(v - 0.27) - 0.105, 0.03), 2);
  add(smax(q - 0.06, abs(abs(v - 0.27) - 0.1) - 0.024, 0.02), 4);
  if (n > 0.2) add(ball(every(ax - 0.52, 2, 0.32), v - 0.27, n - 0.44, 0.052), 3);
  else add(ball(ax - 0.89, v - 0.27, every(n + 0.14, 2, 0.36), 0.052), 3);
  // Nose guard: a ridge over the crown that ends in an arrowhead.
  const r = 0.115;
  add(smax((ax * 0.7 + max(n - 0.52, v - 0.84) * 0.7) - 0.12, max(ax - r, 0.0 - v, -0.5 - n), 0.03), 5);
  if (n > 0) {
    add(smax(max(ax * 0.7 + (-v - 0.3) * 0.714, (v + 0.02) * 0.8 - ax * 0.45), max(ax - 0.27, abs(n - 0.62 + 0.4 * ax) - 0.12), 0.03), 5);
    // Eyes back in the dark, cheeks below them.
    melt(smax(rect(ax - 0.47, v + 0.08, 0.22, 0.26, 0.15), abs(n - 0.43 + 0.3 * (ax - 0.4)) - 0.09, 0.05), 0.04, 6);
    carve(egg(ax - 0.38, v - 0.1, n - 0.5, 0.24, 0.08, 0.14), 0.03, 6);
    add(egg(ax - 0.36, v - 0.09, n - 0.38, 0.16, 0.06, 0.08), 8);
    // Beard and moustache, mouth turned down.
    const comb = 0.007 * sin((v + 0.5 * ax) * 60 + 3 * noise(x * 5, v * 5, 1, 4));
    add(tube(ax, v, n, [0, -0.29, 0.56, 0.11, 0.3, -0.4, 0.52, 0.13, 0.62, -0.44, 0.36, 0.14, 0.8, -0.14, 0.2, 0.1]) - comb, 7);
    add(egg(x, v + 0.52, n - 0.26, 0.66, 0.16, 0.26) - comb, 7);
    carve(egg(x, v + 0.42 + 0.6 * x * x, n - 0.66, 0.24, 0.075, 0.14), 0.02, 7);
    add(tube(ax, v, n, [0, -0.4, 0.66, 0.06, 0.13, -0.43, 0.64, 0.06, 0.26, -0.52, 0.58, 0.035]), 9);
    // Mail over the chin, with a strap and buckle.
    const m = egg(x, v + 0.82, n - 0.16, 0.76, 0.26, 0.32);
    add(m - 0.014 * abs(sin((x + v) * 24) * sin((x - v) * 24)), 10);
    add(tube(ax, v, n, [0, -0.88, 0.5, 0.055, 0.4, -0.86, 0.42, 0.055, 0.6, -0.72, 0.34, 0.075]), 11);
    add(box(x, v + 0.74, n - 0.5, 0.075, 0.16, 0.06, 0.03), 11);
  }
  // Wings of the collar, curling forward at the sides.
  if (v < 0.2) add(smax(max(disc(ax - 0.78, v + 0.62, 0.3, 0.42), -disc(ax - 0.66, v + 0.5, 0.25, 0.36)), abs(n - 0.04 - 0.4 * (0.9 - ax)) - 0.2, 0.05), 12);
  return dist();
}, { step: 0.55 });

// --- Artkey: Bishop -------------------------------------------------------------------------------
// A mitre, a tired pair of eyes, and beard from there down.

model('90fff4d8', 'Artkey', 'Bishop', 'body hat panel stole cross band jewel face eye hair pendant', { panel: 'hat', stole: 'hat', cross: 'band', jewel: 'cross', eye: 'face', hair: 'body', pendant: 'body', band: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.24, 0.9, 0.04, 0.24), 0);
  const q = rect(x, n + 0.08, 0.84, 0.5, 0.3);
  add(smax(q + 0.05, max(v - 0.3, -0.7 - v), 0.14), 9);
  // Mitre: wider towards the top, ribs of worked gold between plain panels.
  const top = 0.95 - 0.3 * x * x;
  add(smax(q + 0.05 - 0.16 * (v - 0.3), max(v - top, 0.2 - v) * 0.9, 0.06), 1);
  if (material() === 1 && dist() < 0.04) {
    const u = n > 0.2 ? ax / (0.9 + 0.2 * (v - 0.3)) : 1.24 + 0.1 - n, p = v > 0.36 && v < top - 0.07;
    if (u < 0.24) paint(-1, 3);
    else if (p && ((u > 0.42 && u < 0.76) || (u > 1.06 && u < 1.6))) { paint(-1, 2); swell(-0.03); }
    else swell(0.014 * noise(x * 18, v * 18, n * 18, 3));
  }
  if (n > 0) {
    const t = n - 0.46 - 0.12 * (v - 0.3);
    add(min(box(x, v - 0.62, t, 0.06, 0.2, 0.06, 0.02), box(x, v - 0.66, t, 0.15, 0.06, 0.06, 0.02)), 4);
  }
  add(smax(q - 0.045, abs(v - 0.24) - 0.085, 0.03), 5);
  add(smax(q - 0.06, abs(v - 0.16) - 0.02, 0.02), 5);
  add(box(x, v - 0.24, n - 0.5, 0.155, 0.1, 0.07, 0.04), 6);
  if (n > 0) {
    melt(egg(x, v - 0.02, n - 0.28, 0.7, 0.26, 0.22), 0.03, 7);
    melt(tube(ax, v, n, [0.08, 0.05, 0.52, 0.05, 0.3, 0.13, 0.5, 0.05, 0.62, 0.1, 0.34, 0.05]), 0.04, 7);
    add(egg((ax - 0.36) * 0.98 + v * 0.1, (v - 0.03) * 0.98 - (ax - 0.36) * 0.1, n - 0.45, 0.17, 0.06, 0.06), 8);
    melt(tube(ax, v, n, [0.18, -0.04, 0.5, 0.04, 0.36, -0.07, 0.48, 0.045, 0.56, -0.02, 0.4, 0.04]), 0.04, 7);
    melt(limb(x, v, n, 0, 0.1, 0.5, 0, -0.1, 0.64, 0.06, 0.1), 0.05, 7);
    melt(egg(ax - 0.1, v + 0.11, n - 0.58, 0.08, 0.07, 0.09), 0.03, 7);
    // The beard, combed out from under the nose.
    const a = atan2(x, 0.1 - v);
    add(smax(-smax(-egg(ax - 0.38, v + 0.44, n - 0.14, 0.6, 0.44, 0.46), -egg(x, v + 0.4, n - 0.14, 0.6, 0.38, 0.46), 0.1), v + 0.06 + 0.1 * smooth(0.3, 0, ax), 0.08) - 0.008 * sin(a * 30 + 9 * noise(x * 3.4, v * 3.4, 1, 4)) - 0.004 * sin(a * 58 + 6 * noise(x * 5, v * 5, 1, 7)), 9);
    // A cross hanging below it.
    add(min(box(x, v + 0.89, n - 0.46, 0.055, 0.2, 0.07, 0.02), box(x, v + 0.88, n - 0.46, 0.2, 0.055, 0.07, 0.02)), 10);
  }
  // Corners of the cape.
  if (v < 0) melt(limb(ax, v, n, 0.74, -0.92, 0.06, 0.94, -0.6, -0.08, 0.15, 0.09), 0.05, 0);
  return dist();
}, { step: 0.55 });

// --- Lo-Ki Caps: KiBuu ------------------------------------------------------------------------
// A square-jawed bully with a thick horn that nods over at the tip, brows in a V, slanted eyes and a mouth
// that takes up half his face.

model('fcaff329', 'Lo-Ki Caps', 'KiBuu', 'body brow horn eye pupil mouth tooth tongue hole ear', { brow: 'body', horn: 'body', ear: 'body', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.34, 1.12, 0.3, 0.26), 0);
  // Stubby ears low on the sides.
  add(egg(ax - 0.95, y + 0.02, z - 0.6, 0.12, 0.17, 0.2), 9);
  if (n > -0.5) {
    // Two steam holes on each side of the crown.
    if (dist() < 0.1) for (const [a, b] of [[0.46, 0.78], [0.7, 0.76]]) carve(limb(ax, v, n, a, b, 0.05, a, b, 0.6, 0.045, 0.045), 0.02, 8);
    melt(tube(x, v, n, [0, 0.4, 0.24, 0.3, 0, 0.66, 0.4, 0.27, 0, 0.96, 0.54, 0.2, 0.01, 1.2, 0.6, 0.165, 0.03, 1.29, 0.5, 0.14]), 0.04, 2);
  }
  if (n > 0) {
    melt(egg(x, v + 0.04, n - 0.14, 0.78, 0.7, 0.24), 0.12, 0);
    // The scowl runs up from the root of the horn.
    melt(tube(ax, v, n, [0.05, 0.28, 0.42, 0.11, 0.34, 0.5, 0.31, 0.15, 0.68, 0.66, 0.1, 0.12]), 0.12, 1);
    // Slanted eyes under it.
    const p = (ax - 0.43) * 0.91 + (v - 0.2) * 0.41, q = (v - 0.21) * 0.91 - (ax - 0.43) * 0.41;
    const e = smax(disc(p, q + 0.02, 0.33, 0.19), q - 0.11, 0.03);
    carve(max(e, 0.28 - n), 0.04, 0);
    add(smax(e + 0.015, abs(n - 0.24) - 0.1, 0.04), 3);
    paint(max(hypot(ax - 0.38, v - 0.14) - 0.095, 0.2 - n, e + 0.03), 4);
    melt(egg(x, v - 0.06, n - 0.4, 0.13, 0.09, 0.1), 0.06, 0);
    // A roaring mouth: a strip of teeth above with a fang at each end, one below.
    const w = v + 0.44, m = rect(x, w, 0.52 + 0.16 * w, 0.32, 0.13);
    melt(hypot(max(m, 0), n - 0.32) - 0.09, 0.08, 0);
    carve(max(m, 0.12 - n), 0.03, 5);
    add(egg(x, w + 0.02, n - 0.14, 0.31, 0.14, 0.13), 7);
    add(smax(rect(x, w - 0.21, 0.5, 0.09, 0.04), abs(n - 0.33) - 0.07, 0.03), 6);
    add(limb(ax, w, n, 0.43, 0.16, 0.34, 0.4, -0.02, 0.36, 0.09, 0.02), 6);
    add(smax(rect(x, w + 0.24, 0.34, 0.08, 0.06), abs(n - 0.34) - 0.08, 0.03), 6);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1b191c', pupil: '#a01c1c', mouth: '#241418', tooth: '#efe9e2', tongue: '#c42018' } });

// --- Sludgekidd: Combutiskull --------------------------------------------------------------------
// A round skull sunk to its jaw in a soft clear block, grinning up at you through four round teeth, with
// two tall licks of flame and a small one off its left brow.

model('466c4e2d', 'Sludgekidd', 'Combutiskull', 'body skull socket spike', { spike: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 0.96, 0.44, 0.24), 0);
  melt(egg(x, v - 0.02, n - 0.04, 0.86, 0.84, 0.78), 0.04, 1);
  if (dist() > 0.9) return dist() - 0.5; // the flames stand well clear of the skull
  if (n > 0 && dist() < 0.5) {
    // Four fat teeth in a row under the nose, big round sockets, and a nose like a heart upside down.
    for (const [a, r] of [[0.17, 0.2], [0.48, 0.155]]) melt(egg(ax - a, v + 0.53 - 0.12 * a, n - 0.53 + 0.4 * a * a, r, r * 1.15, 0.17), 0.05, 1);
    carve(egg(ax - 0.39, v - 0.08, n - 0.82, 0.26, 0.265, 0.25), 0.08, 2);
    carve(egg(ax - 0.07, v + 0.19 + ax * 0.5, n - 0.86, 0.09, 0.14, 0.2), 0.04, 2);
  }
  // The flames.
  if (x < 0.3 && v > 0.1) {
    melt(tube(x, v, n, [-0.2, 0.52, 0.46, 0.25, -0.26, 0.86, 0.44, 0.16, -0.36, 1.2, 0.36, 0.02]), 0.1, 3);
    melt(tube(x, v, n, [-0.58, 0.42, 0.38, 0.23, -0.74, 0.74, 0.34, 0.15, -0.92, 1.06, 0.26, 0.02]), 0.1, 3);
    melt(tube(x, v, n, [-0.6, 0.3, 0.6, 0.12, -0.72, 0.42, 0.72, 0.08, -0.82, 0.54, 0.8, 0.015]), 0.06, 3);
  }
  return dist();
}, { step: 0.8, defaults: { socket: '#1a1216' } });

// --- Archetype: Xiro ----------------------------------------------------------------------------------
// A round bird, nearly all head: eyes like marbles, fat cheeks in a wide smile, a ruff of soft petals round
// the crown and a fan of beard feathers spilling out from under the smile.

const XIRO_ROWS = [[0, 0.68, 0.48, 0.92, 0.39], [0.5, 0.86, 0.3, 0.7, 0.71], [0, 0.95, 0.06, 0.3, 0.95]];

model('f59c67', 'Archetype', 'Xiro', 'body head crest eye pupil shine beak beard wing foot claw cheek', { head: 'body', crest: 'head', beard: 'body', wing: 'body', foot: 'body', claw: 'body', cheek: 'head', beak: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.34, 1.0, 0.14, 0.26), 0);
  // Folded wings: long feathers along each flank.
  {
    const p = y - 0.1 + 0.3 * (z - 0.6), q = z - 0.56, r = egg(ax - 0.9 + 0.1 * z, p, q, 0.2, 0.64, 0.42);
    add(r + 0.02 * abs(sin((q + 0.36 * p) * 11)), 8);
  }
  // The head, big enough to hide most of the bird.
  const w = v - 0.14, r = hypot(x, w * 1.12);
  add(egg(x, w, n - 0.08, 0.94, 0.82, 0.56), 1);
  if (r > 0.86 && w > -0.3) paint(-1, 2);
  if (dist() < 0.14 && r > 0.45 && w > -0.45) {
    // Three rows of petals round the crown, each lifting at its outer end over the row behind.
    const a = atan2(x, w * 1.12);
    for (const [q, R, N, c, s] of XIRO_ROWS) {
      const i = min(8, max(-8, round(a / 0.36 + q) )) - q, t = r * sin(a - i * 0.36), g = r * cos(a - i * 0.36) - R, h = n - N;
      melt(egg(t, g * c - h * s, g * s + h * c, 0.125, 0.19, 0.07), 0.02, 2);
    }
  }
  if (n > 0) {
    // A tuft between the eyes.
    for (const [a, b] of [[-0.11, 0.55], [0.11, 0.55], [0, 0.45]]) melt(egg(x - a, v - b, n - 0.55, 0.1, 0.1, 0.07), 0.03, 2);
    // Eyes like marbles, rolled up and to the side, in soft lids.
    melt(egg(ax - 0.37, v - 0.1, n - 0.4, 0.35, 0.33, 0.24), 0.06, 1);
    carve(egg(ax - 0.38, v - 0.12, n - 0.62, 0.29, 0.28, 0.2), 0.03, 1);
    add(ball(ax - 0.38, v - 0.12, n - 0.49, 0.28), 3);
    const e = (x > 0 ? x - 0.38 : x + 0.38);
    paint(max(hypot(e - 0.05, v - 0.24) - 0.11, 0.5 - n), 4);
    paint(max(hypot(e - 0.02, v - 0.285) - 0.04, 0.5 - n), 5);
    // Cheeks that meet under a short hooked beak.
    melt(egg(ax - 0.34, v + 0.27 - 0.18 * ax, n - 0.4, 0.4, 0.19, 0.28), 0.04, 11);
    add(limb(x, v, n, 0, 0.0, 0.62, 0, -0.15, 0.78, 0.12, 0.05), 6);
    // The beard: long pointed feathers side by side, as wide as the smile.
    if (v < -0.1) {
      const a = atan2(x, v + 1.7), f = smax(egg(x, v + 0.46, n - 0.18, 0.74, 0.48, 0.34), (ax - 0.56 - 0.8 * (v + 0.55)) * 0.78, 0.1);
      add(f + 0.05 * abs(sin(a * 13)) ** 1.5 - 0.02, 7);
    }
    // Feet at the front corners, three toes each.
    for (const [a, b] of [[0.6, 0], [0.74, 0.02], [0.87, 0.08]]) {
      melt(limb(ax, y, z, a, -0.7 + b, 0.25, a * 1.02, -0.84 + b, 0.18, 0.09, 0.085), 0.02, 9);
      add(egg(ax - a * 1.03, y + 0.91 - b, z - 0.11, 0.045, 0.06, 0.05), 10);
    }
    // Forearm resting on them.
    melt(tube(ax, y, z, [0.88, -0.2, 0.56, 0.08, 0.88, -0.5, 0.38, 0.11, 0.78, -0.7, 0.24, 0.1]), 0.06, 9);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#ecebe8', pupil: '#17161a', shine: '#f4f4f4' } });

// --- Booper-Omniclectic: Colonel V2 ----------------------------------------------------------------------
// A gopher buttoned into his collar: two puffy cheeks with a pair of buck teeth between them, a broad flat
// nose, a monocle over one eye and the other screwed shut.

model('7b0f079f', 'Booper-Omniclectic', 'Colonel V2', 'body rim lens nose stache tooth', { nose: 'body', stache: 'body', rim: 'body', lens: 'rim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.3, 1.1, 0.1, 0.22), 0);
  if (n > -0.4) {
    // Ears folded into the top corners, and the collar running down both sides to two points under the chin.
    melt(egg(ax - 0.66, v - 0.68, n + 0.02, 0.28, 0.24, 0.22), 0.2, 0);
    melt(tube(ax, v, n, [0.9, 0.5, -0.04, 0.09, 0.95, -0.2, -0.06, 0.09, 0.9, -0.82, 0.08, 0.1, 0.4, -0.98, 0.22, 0.09, 0.08, -1.04, 0.24, 0.05]), 0.04, 0);
  }
  if (n > 0) {
    melt(egg(x, v - 0.36, n - 0.06, 0.62, 0.54, 0.26), 0.2, 0);
    if (x < 0) {
      // The monocle.
      const r = hypot(x + 0.6, v - 0.3);
      add(smax(r - 0.27, abs(n - 0.2) - 0.12, 0.03), 2);
      add(hypot(r - 0.275, n - 0.3) - 0.06, 1);
    } else {
      // The other eye: a plump lid with one deep crease and a fold on each side of it.
      const e = x - 0.6, g = v - 0.32 + 1.3 * (e - 0.06) ** 2;
      melt(egg(e, v - 0.3, n - 0.14, 0.3, 0.26, 0.2), 0.08, 0);
      if (abs(e) < 0.32) {
        sink(max(abs(g) - 0.04, abs(e) - 0.27), 0.1, 0, 0.03);
        sink(max(abs(g - 0.18) - 0.03, abs(e) - 0.24), 0.04, 0, 0.04);
      }
    }
    // Cheeks as wide as the key, meeting in a chin, with the grin tucked up under them.
    const w = v + 0.4, comb = 0.009 * sin((w + 0.55 * ax * ax) * 30);
    add(egg(ax - 0.44, w - 0.04, n - 0.22, 0.52, 0.36, 0.4) - comb, 4);
    melt(egg(x, w + 0.24, n - 0.2, 0.62, 0.32, 0.36), 0.08, 4);
    carve(tube(ax, w, n, [0, -0.02, 0.68, 0.04, 0.3, -0.12, 0.66, 0.045, 0.6, -0.04, 0.6, 0.03]), 0.04, 4);
    // Nose, and the teeth.
    melt(limb(x, v, n, 0, 0.42, 0.18, 0, 0.08, 0.4, 0.2, 0.17), 0.14, 0);
    add(egg(x, v - 0.0, n - 0.46, 0.27, 0.17, 0.26), 3);
    melt(egg(ax - 0.24, v - 0.02, n - 0.44, 0.16, 0.11, 0.18), 0.06, 3);
    add(smax(rect(ax - 0.075, w + 0.2, 0.068, 0.16, 0.03), abs(n - 0.56) - 0.12, 0.03), 5);
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#ecebe8' } });

// --- Craftkey: Mr.Soma ----------------------------------------------------------------------------------------
// A little fellow under a mushroom cap that is wider than he is and covers his whole upper half.
// Every one is dressed as somebody else.

model('ca052e15', 'Craftkey', 'Mr.Soma', 'body hat gill eye pupil shine nose', { gill: 'body', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The stalk is a soft square block with a face on the front of it.
  add(smax(smax(wedge(x / 0.93, y / 0.93, z, 0.98, 0.4, 1.1, 0.2, 0.3) * 0.93, hypot(x, y, (z - 0.42) * 0.8) - 1.08, 0.2), 0.02 - z, 0.12), 0);
  // Gills under the brim, then the cap with its edge turned out.
  const t = v - 0.13 - 0.1 * x * x, h = n - 0.02;
  if (n > -0.9) {
    add(smax(egg(x, v - 0.24, h, 0.93, 0.6, 0.72), -0.13 - t, 0.06), 2);
    if (material() === 2 && dist() < 0.08) swell(0.05 * abs(cos(x * 10)) - 0.03);
    add(smax(egg(x, v - 0.42, h - 0.04, 1.08, 0.78, 0.9), 0.06 - t, 0.08), 1);
    melt(tube(ax, v, n, [0, 0.19, 0.86, 0.085, 0.42, 0.2, 0.78, 0.085, 0.8, 0.26, 0.52, 0.085, 1.04, 0.38, 0.1, 0.08, 1.0, 0.54, -0.34, 0.06]), 0.06, 1);
  }
  if (n > 0) {
    melt(egg(x, v + 0.44, n - 0.12, 0.84, 0.52, 0.24), 0.12, 0);
    raise(disc(ax - 0.36, v + 0.36, 0.215, 0.215), 0.04, 3, 0.03);
    paint(max(disc(ax - 0.34, v + 0.36, 0.125, 0.135), 0.2 - n), 4);
    paint(max(hypot(x > 0 ? x - 0.29 : x + 0.39, v + 0.3) - 0.048, 0.2 - n), 5);
    raise(disc(x, v + 0.49, 0.07, 0.05), 0.05, 6, 0.03);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#ecebe8', pupil: '#17151a', shine: '#f4f4f4' } });

// --- Frumpzkeys: Runeclack v1 -------------------------------------------------------------------------------------
// A square helm with a lid, two horns and one great open slot for a face.

model('223d9730', 'Frumpzkeys', 'Runeclack v1', 'body slot horn', { slot: 'body', horn: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.04, 0.24, 0.16), 0);
  if (n > -0.5) {
    // The lid laps over the front like a hat with no brim.
    melt(smax(rect(x, v - 0.64, 0.84, 0.13, 0.08), n - 0.32, 0.08), 0.03, 0);
    add(tube(ax, v, n, [0.6, 0.72, 0.1, 0.13, 0.7, 0.92, 0.22, 0.09, 0.78, 1.16, 0.3, 0.012]), 2);
  }
  if (n > 0) {
    melt(egg(x, v + 0.04, n - 0.08, 0.76, 0.62, 0.22), 0.1, 0);
    // Eyes and mouth are one hole, parted at the top by the bar over the nose.
    const w = v > 0.12 ? 0.48 - 0.95 * (v - 0.12) : v > -0.24 ? 0.24 + 0.24 * smooth(-0.24, 0.12, v) : 0.24 + 0.14 * max(0, -0.5 - v);
    const d = smax(smax((ax - w) * 0.72, v - 0.42, 0.06), -0.86 - v, 0.05);
    const bar = line(x, v, 0, 0.5, 0, -0.04, 0.075 + 0.05 * max(0, v));
    if (d < 0.1) melt(hypot(max(d, 0), n - 0.26) - 0.03, 0.05, 0);
    sink(max(d, -bar), 0.17, 1, 0.04);
  }
  return dist();
}, { step: 0.6 });

// --- Hunger Work Studio: Moose --------------------------------------------------------------------------------------
// A moose's head laid over the top of a tall key: thick round antlers, folded in two zigzags that fill the whole top
// face and end in four prongs over the back edge, and a big square muzzle on the front edge.

/** One antler: out from the brow, round the corner and back in; then the two prongs. */
const MOOSE_BEAM = [0.05, 0.1, 0.07, 0.105, 0.34, -0.1, 0.07, 0.105, 0.47, -0.1, 0.07, 0.105, 0.64, 0.1, 0.06, 0.105, 0.63, 0.23, 0.06, 0.105, 0.17, 0.3, 0.08, 0.11, 0.17, 0.44, 0.08, 0.11, 0.28, 0.62, 0.07, 0.105, 0.28, 0.8, 0.03, 0.095];
const MOOSE_PRONG = [0.2, 0.44, 0.08, 0.105, 0.56, 0.49, 0.07, 0.105, 0.62, 0.62, 0.06, 0.105, 0.62, 0.8, 0.02, 0.095];

model('bbecd824', 'Hunger Work Studio', 'Moose', 'body moose nostril', { moose: 'body', nostril: 'moose' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.02, 1.08), 0);
  if (z > 0.6) {
    const t = z - 1.06;
    melt(tube(ax, y, t, MOOSE_BEAM), 0.03, 1);
    melt(tube(ax, y, t, MOOSE_PRONG), 0.03, 1);
    // The brow and the long face, a low ridge that widens towards the muzzle.
    melt(limb(x, y, t, 0, 0.16, 0.1, 0, -0.02, 0.12, 0.07, 0.12), 0.05, 1);
    melt(smax(limb(x, y, t, 0, 0.0, 0.0, 0, -0.44, 0.02, 0.14, 0.26), t - 0.2, 0.08), 0.04, 1);
    // The muzzle, tipped down over the front edge: a heavy block with a big nostril in each front corner.
    const a = (y + 0.55) * 0.9 - (t - 0.02) * 0.44, b = (t - 0.02) * 0.9 + (y + 0.55) * 0.44;
    melt(box(x, a, b, 0.48, 0.29, 0.28, 0.2), 0.03, 1);
    if (material() === 1 && a < 0.24 && b > -0.1 && dist() < 0.05 && y < -0.24) swell(0.016 * cos(x * 32) * smooth(0.2, 0.12, ax) - 0.014 * smooth(0.04, 0, abs(a - 0.13 - 0.3 * x * x)));
    const p = ax - 0.33, q = a + 0.18, h = b - 0.19;
    melt(egg(p, q, h, 0.17, 0.17, 0.1), 0.05, 1);
    carve(limb(p, q, h, -0.05, 0.08, -0.06, 0.03, -0.07, 0.12, 0.09, 0.11), 0.03, 2);
  }
  return dist();
}, { step: 0.65 });

// --- Jelly Key: Analog Archive ---------------------------------------------------------------------------------------
// A pocket record player, low and square: the arm down from a short post, speakers and a grille in front.

model('75355301', 'Jelly Key', 'Analog Archive artisan keycaps (2025/12/20)', 'body platter record groove hub post arm head button speaker ring grille foot knob', { ring: 'body', button: 'post', knob: 'button', foot: 'body', hub: 'post', head: 'post', speaker: 'ring', platter: 'body' }, (x, y, z) => {
  begin();
  const ax = abs(x), Z = z + 0.03;
  add(smax(rect(x, y, 0.96 - 0.12 * z * z, 0.96 - 0.12 * z * z, 0.26), abs(z - 0.43) - 0.37, 0.18), 0);
  // Corners of the feet show underneath.
  add(smax(hypot(ax - 0.7, abs(y) - 0.7) - 0.23, abs(z - 0.08) - 0.08, 0.06), 12);
  if (z > 0.6) {
    // Platter, record and spindle.
    z += 0.05;
    const p = x + 0.08, q = y - 0.02, r = hypot(p, q);
    add(smax(r - 0.72, abs(z - 0.9) - 0.09, 0.04), 1);
    add(smax(r - 0.63, abs(z - 0.94) - 0.08, 0.02), 2);
    if (r > 0.27 && r < 0.62 && z > 0.98) { const g = (r - 0.27) / 0.088; if (abs(g - round(g)) < 0.24) paint(-1, 3); }
    add(smax(r - 0.2 + 0.5 * (z - 1.02), z - 1.13, 0.03), 4);
    add(smax(r - 0.085, z - 1.24, 0.04), 13);
    // The arm swings from its post at the back over to the grooves.
    add(smax(hypot(x - 0.74, y - 0.66) - 0.15, z - 1.22, 0.05), 5);
    add(tube(x, y, z, [0.74, 0.66, 1.2, 0.07, 0.78, 0.2, 1.2, 0.06, 0.66, -0.16, 1.16, 0.06, 0.5, -0.32, 1.12, 0.06]), 6);
    { const a = (x - 0.44) * 0.75 + (y + 0.38) * 0.66, b = (y + 0.38) * 0.75 - (x - 0.44) * 0.66; add(box(a, b, z - 1.12, 0.15, 0.1, 0.06, 0.03), 7); add(hypot(abs(a) - 0.07, b, z - 1.2) - 0.05, 13); }
    // One button on the near corner.
    add(smax(hypot(x + 0.7, y + 0.7) - 0.12, z - 0.97, 0.04), 8);
  }
  if (y < -0.4) {
    z = Z;
    // Speakers and a slatted grille across the front.
    const r = hypot(ax - 0.65, z - 0.46);
    add(smax(r - 0.21, abs(y + 0.9) - 0.09, 0.03), 10);
    add(smax(r - 0.14, abs(y + 0.94) - 0.08, 0.02), 9);
    const g = rect(x, z - 0.46, 0.38, 0.17, 0.03);
    add(smax(g, abs(y + 0.88) - 0.09 - 0.02 * sin(z * 74), 0.02), 11);
  }
  return dist();
}, { name: 'Analog Archive', step: 0.6 });

// --- Jelly Key: The Dream Walkers, Magician Klown ----------------------------------------------
// A jester in goggles: a crest of puffed curls, a quilted cap, a squiggle of ruffle, and
// ribbed fingers hooked over the front of the key.

model('6fe381ee', 'Jelly Key', 'The Dream Walkers – Magician Klown (2022/12/10)', 'body suit curl puff quilt check pearl frame lens star iris face nose mouth tongue tooth ruffle finger cuff pom button', { suit: 'body', puff: 'curl', check: 'quilt', ruffle: 'pearl', lens: 'frame', star: 'pearl', iris: 'star', cuff: 'finger', pom: 'pearl', button: 'pearl', nose: 'tongue' }, (() => {
  const CURLS = [0, 1, 2, 3, 4, 5].flatMap((i) => { const a = 1.25 + i * 0.4, c = cos(a), s = sin(a); return [-0.26 + 0.3 * c, 0.3 + 0.24 * s, -0.26 + 0.6 * c, 0.3 + 0.58 * s, 0.06 - 0.03 * i]; });
  const ICING = [-0.72, -0.26, 0.42, 0.068, -0.68, -0.44, 0.44, 0.068, -0.6, -0.5, 0.46, 0.068, -0.53, -0.44, 0.48, 0.068, -0.5, -0.34, 0.49, 0.068, -0.43, -0.28, 0.5, 0.068, -0.36, -0.34, 0.5, 0.068, -0.33, -0.5, 0.5, 0.068, -0.25, -0.57, 0.5, 0.068, -0.17, -0.5, 0.51, 0.068, -0.14, -0.36, 0.52, 0.068, -0.07, -0.3, 0.52, 0.068, 0.0, -0.36, 0.52, 0.068, 0.03, -0.5, 0.51, 0.068, 0.12, -0.54, 0.5, 0.068];
  const FINGERS = [-0.74, -0.62, -0.08, -0.4, -0.68, -0.05, -0.1, -0.68, -0.03, 0.2, -0.68, 0.0, 0.5, -0.64, 0.02, 0.78, -0.56, 0.06];
  // Anything whose nearest possible point is further off than what is already there is skipped.
  return (x, y, z) => {
    const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    add(wedge(x, y, z, 0.84, 0.24, 1.02, 0.1, 0.2), x < 0 ? 0 : 1);
    if (dist() > 0.65) return dist() - 0.35;
    if (n > -1) {
      // The quilted side of the cap, a pearl at every corner.
      add(egg(x - 0.44, v - 0.42, n + 0.08, 0.56, 0.6, 0.48), 4);
      if (dist() < 0.08 && material() === 4) {
        const p = (x - 0.4) * 0.85 + (v - 0.4) * 0.53, q = (v - 0.4) * 0.85 - (x - 0.4) * 0.53, a = sin(p * 13), b = sin(q * 13);
        paint(-a * b, 5);
        swell(0.05 * sqrt(abs(a * b)) - 0.02);
        const u = every(p, 5, PI / 13), w = every(q, 5, PI / 13);
        raise(hypot(u, w) - 0.035, 0.05, 6, 0.01);
      }
      // Six fat curls fanned out from the goggles.
      if (max(0.06 - v, x - 0.11) < dist()) for (let i = 0; i < 6; i++) { const k = i * 5; add(limb(x, v, n, CURLS[k], CURLS[k + 1], 0.14, CURLS[k + 2], CURLS[k + 3], CURLS[k + 4], 0.12, 0.165), 2 + (i & 1)); }
    }
    if (n > -0.2) {
      // Face, nose, a grin with the tongue out.
      add(egg(x, v + 0.04, n - 0.08, 0.7, 0.44, 0.36), 11);
      if (max(abs(x) - 0.32, abs(v + 0.16) - 0.21, 0.28 - n) < dist()) {
        carve(egg(x - 0.02, v + 0.17, n - 0.44, 0.27, 0.1, 0.12), 0.02, 13);
        add(smax(box(every(x, 4, 0.14), v + 0.1, n - 0.41, 0.05, 0.05, 0.05, 0.02), abs(x) - 0.26, 0.01), 15);
        add(egg(x - 0.06, v + 0.24, n - 0.44, 0.085, 0.12, 0.07), 14);
        add(ball(x, v - 0.05, n - 0.47, 0.085), 12);
      }
      // Goggles: a strap, two barrels, a star in one and an eye in the other.
      if (max(abs(v - 0.33) - 0.31, abs(x) - 0.83, abs(n - 0.44) - 0.22) < dist()) {
        add(smax(rect(x, v - 0.32, 0.82, 0.21, 0.2), abs(n - 0.36) - 0.12, 0.06), 7);
        const s = x < 0 ? -1 : 1, p = x - s * 0.4, q = v - 0.33, r = hypot(p, q);
        add(smax(r - 0.3, abs(n - 0.5) - 0.15, 0.05), 7);
        carve(max(r - 0.2, 0.55 - n), 0.02, 8);
        if (n > 0.4 && n < 0.62 && r < 0.21) {
          if (s < 0) { const a = atan2(q, p); add(max(r - 0.12 - 0.075 * cos(a * 6), abs(n - 0.55) - 0.03) * 0.6, 9); add(ball(p, q, n - 0.56, 0.06), 8); }
          else add(max(abs(r - 0.12) - 0.055, abs(n - 0.55) - 0.03), 10);
        }
      }
      // The ruffle, squeezed out like icing, then running into beads.
      if (max(abs(v + 0.43) - 0.22, abs(n - 0.47) - 0.13, abs(x) - 0.8) < dist()) {
        if (x - 0.2 < dist()) add(tube(x, v, n, ICING), 16);
        if (0.2 - x < dist()) { add(egg(x - 0.3, v + 0.36, n - 0.4, 0.1, 0.06, 0.07), 16); add(egg(x - 0.48, v + 0.32, n - 0.4, 0.1, 0.06, 0.07), 16); add(egg(x - 0.66, v + 0.24, n - 0.4, 0.1, 0.06, 0.07), 16); }
      }
      // Pompoms.
      const pom = x < 0 ? ball(x + 0.84, v + 0.3, n - 0.2, 0.18) : ball(x - 0.88, v + 0.26, n - 0.12, 0.17);
      if (pom - 0.03 < dist()) add((pom < 0.12 ? pom - 0.025 * sin(x * 30) * sin(v * 30) * sin(n * 30) : pom - 0.025) * 0.8, 19);
      // The suit, stuffed tight, with six ribbed fingers over it.
      if (v + 0.35 < dist()) {
        melt(egg(x + 0.42, v + 0.72, n - 0.14, 0.46, 0.3, 0.32), 0.05, 0);
        melt(egg(x - 0.42, v + 0.72, n - 0.14, 0.46, 0.3, 0.32), 0.05, 1);
        for (let i = 0; i < 18; i += 3) {
          const a = FINGERS[i], b = FINGERS[i + 1], w = FINGERS[i + 2];
          if (max(abs(x - a) - 0.18, 0.26 - n) > dist()) continue;
          const f = limb(x, v, n, a, b + 0.06, 0.42, a + w, b - 0.24, 0.36, 0.075, 0.068);
          add(f, 17); if (f === dist() && f < 0.08) swell(0.016 * sin(v * 74));
          add(ball(x - a, v - b - 0.07, n - 0.42, 0.08), 18); add(ball(x - a - w, v - b + 0.25, n - 0.36, 0.07), 18);
        }
        if (v + 0.8 < dist()) { add(ball(x + (x < -0.42 ? 0.62 : 0.22), v + (x < -0.42 ? 0.95 : 1.0), n - 0.3, 0.075), 20); add(ball(x - (x < 0.48 ? 0.3 : 0.66), v + (x < 0.48 ? 0.98 : 0.9), n - 0.3, 0.075), 20); }
      }
    }
    return dist();
  };
})(), { name: 'The Dream Walkers: Magician Klown', step: 0.6, defaults: { mouth: '#1d1b20', tooth: '#f1efec' } });

// --- SodieCaps: Freakjams --------------------------------------------------------------------------
// Half a bear in fleece pajamas, half whatever was wearing it. The two half faces meet down the middle
// and together fill the hood, which reaches almost to the edges of the key.

model('7b28626', 'SodieCaps', 'Freakjams', 'body inner mask eye nose claw skull orb tooth torn flesh wrap', { inner: 'eye', orb: 'mask', tooth: 'mask', torn: 'skull', wrap: 'mask' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.06, 0.16, 0.18), 0);
  if (dist() < 0.05) swell(0.02 * (noise(x * 12, y * 12, z * 12, 3) - 0.5));
  if (n > -0.5 && x < 0.3) {
    // The bear: one round ear, a hood with a rolled seam, half a face.
    add(egg(x + 0.68, v - 0.8, n - 0.02, 0.25, 0.25, 0.15), 0);
    carve(egg(x + 0.68, v - 0.81, n - 0.16, 0.16, 0.16, 0.09), 0.03, 1);
    if (n > 0) {
      const h = disc(x, v + 0.1, 0.82, 0.74), cut = x - 0.01;
      add(smax(hypot(h, n - 0.22) - 0.09, cut, 0.02), 0);
      add(smax(egg(x, v + 0.1, n - 0.06, 0.8, 0.72, 0.42), cut, 0.02), 2);
      melt(smax(egg(x + 0.06, v + 0.26, n - 0.34, 0.36, 0.26, 0.22), cut, 0.02), 0.06, 2);
      add(egg(x + 0.38, v - 0.12, n - 0.41, 0.145, 0.125, 0.08), 3);
      add(smax(egg(x + 0.02, v + 0.08, n - 0.55, 0.16, 0.11, 0.09), cut, 0.02), 4);
      add(egg(x + 0.3, v - 0.76, n - 0.18, 0.09, 0.06, 0.06), 5);
      add(egg(x + 0.08, v - 0.8, n - 0.18, 0.08, 0.06, 0.06), 5);
      for (const a of [-0.56, -0.36]) add(limb(x, v, n, a, -0.72, 0.24, a, -0.92, 0.2, 0.06, 0.03), 5);
    }
  }
  if (n > -0.3 && x > -0.3) {
    const cut = 0.01 - x;
    // What the hood tore open on: folds, a skull with its own ideas, bandages.
    add(smax(egg(x - 0.4, v - 0.62, n - 0.04, 0.6, 0.34, 0.3), cut, 0.02), 9);
    if (material() === 9 && dist() < 0.05) swell(0.045 * sin((v + 0.35 * x) * 26 + 3 * noise(x * 3, v * 3, 1, 5)));
    add(smax(egg(x - 0.3, v + 0.28, n - 0.06, 0.66, 0.48, 0.39), cut, 0.02), 10);
    if (material() === 10 && dist() < 0.05) swell(0.05 * (noise(x * 7, v * 7, n * 7, 8) - 0.5));
    if (n > 0) {
      let k = smax(egg(x - 0.4, v - 0.14, n - 0.12, 0.54, 0.34, 0.4), cut, 0.02);
      add(k, 6);
      melt(smax(limb(x, v, n, 0.3, 0.1, 0.36, 0.04, -0.08, 0.44, 0.22, 0.18), cut, 0.02), 0.06, 6);
      melt(limb(x, v, n, 0.16, 0.36, 0.46, 0.68, 0.32, 0.36, 0.08, 0.08), 0.05, 6);
      carve(ball(x - 0.42, v - 0.13, n - 0.55, 0.19), 0.03, 6);
      add(ball(x - 0.42, v - 0.13, n - 0.44, 0.115), 7);
      carve(egg(x - 0.08, v + 0.04, n - 0.62, 0.07, 0.06, 0.09), 0.02, 4);
      carve(egg(x - 0.74, v - 0.06, n - 0.38, 0.08, 0.1, 0.1), 0.03, 6);
      for (const [a, b] of [[0.08, 0.22], [0.23, 0.15], [0.37, 0.2], [0.52, 0.13]]) add(limb(x, v, n, a, -0.18 + 0.2 * a, 0.52 - 0.2 * a, a, -0.2 + 0.2 * a - b, 0.5 - 0.2 * a, 0.065, 0.012), 8);
      for (let i = 0; i < 3; i++) add(smax(tube(x, v, n, [0, -0.62 - 0.12 * i, 0.4 - 0.05 * i, 0.075, 0.4, -0.66 - 0.12 * i, 0.38 - 0.05 * i, 0.08, 0.86, -0.46 - 0.15 * i, 0.16, 0.07]), cut, 0.02), 11);
    }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#17151a', nose: '#17151a', claw: '#1f1e22' } });

// --- Bad Habit Caps: The Shade -----------------------------------------------------------------------
// Two mismatched eyes deep in slanted almonds of wrinkled skin, over one curved row of pegs for teeth
// that runs from corner to corner. Below that the key is plain.

model('3f2a08f9', 'Bad Habit Caps', 'The Shade', 'body face eye tooth lip', { face: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 1.12, 0.26, 0.26), 0);
  if (dist() > 0.5) return dist() - 0.2;
  // w is the height above the roots of the teeth, which climb towards the corners.
  const w = v + 0.1 - 0.46 * x * x;
  paint(max(-w, 0.5 - z), 1);
  if (n < -0.4) return dist();
  const b = x < 0 ? 0.38 : 0.33, a = x < 0 ? 0.44 : 0.4, c = x < 0 ? 0.28 : 0.25, r = x < 0 ? 0.24 : 0.21;
  const p = (ax - 0.46) * 0.89 + (v - b) * 0.46, q = (v - b) * 0.89 - (ax - 0.46) * 0.46, e = disc(p, q, a, c);
  melt(smax(egg(x, v - 0.2, n - 0.06, 0.98, 0.84, 0.36), -w, 0.06), 0.05, 1);
  if (n > -0.1 && material() === 1) {
    if (n > 0) carve(egg(p, q, n - 0.5, a, c, 0.28), 0.06, 1);
    // Creases that flow round the sockets and meet over the nose.
    if (dist() < 0.07) swell(0.05 * sin(e * 34 + 0.9 * noise(x * 2.2, v * 2.2, 1, 4)) * smooth(-0.02, 0.05, e) * smooth(0.5, 0.25, e) * smooth(0, 0.1, w));
  }
  if (n > 0) {
    // The upper lid cuts straight across each eye, down to the nose.
    add(smax(ball(p + 0.02, q + 0.03, n - 0.23, r), q - 0.12, 0.04), 2);
    melt(limb(p, q, n, -a * 0.95, 0.0, 0.36, a * 0.6, 0.19, 0.36, 0.05, 0.05), 0.04, 1);
  }
  // The mouth: a trough with a lip along its lower edge, packed with ten blunt teeth.
  if (w < 0.16 && w > -0.5) {
    const k = 0.3 - 0.26 * x * x * x * x;
    carve(max(w - 0.02, -0.32 - w, k - 0.1 - n), 0.04, 4);
    melt(max(hypot(w + 0.36, n - k + 0.04) - 0.065, ax - 0.98), 0.03, 4);
    const u = every(x, 10, 0.19), i = x - u, t = -0.1 + 0.46 * i * i, o = 0.025 * sin(i * 23);
    add(limb(u, v, n, 0, t, 0.27 - 0.26 * i ** 4, 0, t - 0.23 - o, 0.34 - 0.26 * i ** 4, 0.096, 0.072), 3);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#e9eaec', tooth: '#e9eaec' } });

// --- Bogan Caps: Blindbag ---------------------------------------------------------------------------------
// A paper bag standing up out of a square key, torn open from cheek to cheek and full of loose teeth.

model('9552cb5', 'Bogan Caps', 'Blindbag', 'body bag eye pupil gum mouth tooth gold tongue', { bag: 'body', gold: 'tooth', pupil: 'gum' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const rip = 0.035 * abs(((x + 9) % 0.16) / 0.08 - 1);
  begin();
  // The key: square shoulders, the front sloped back for the lower jaw.
  add(wedge(x, y, z, 0.88, 0.1, 0.92, 0.12, 0.14), 0);
  if (dist() < 0.06) swell(0.035 * (noise(x * 3, y * 3, z * 3, 5) - 0.5));
  // The bag: flat, open at the top, its two upper corners pulled out a little.
  const g = 0.66 + 0.1 * smooth(0.55, 1.05, v) + 0.12 * smooth(0.1, -0.5, v);
  add(smax(max((ax - g) * 0.9, abs(n - 0.04 + 0.12 * (v - 0.4)) - 0.32 + 0.1 * smooth(0.5, 1.0, v)), max(v - 1.0 - 0.04 * sin(x * 5 + 1), 0.02 - v), 0.06), 1);
  if (material() === 1 && dist() < 0.06) swell(0.04 * (noise(x * 4, v * 3, n * 3, 9) - 0.5));
  if (n > -0.3) {
    carve(max(abs(n + 0.08) - 0.12, ax - g + 0.1, 0.88 - v), 0.03, 5);
    // Round eyes pushed deep into the paper.
    carve(egg(ax - 0.31, v - 0.46, n - 0.4, 0.23, 0.22, 0.17), 0.04);
    add(egg(ax - 0.31, v - 0.46, n - 0.22, 0.2, 0.19, 0.1), 2);
    paint(max(hypot(ax - 0.31, v - 0.46) - 0.075, 0.2 - n), 3);
    // The tear: an arch above, wider below, its edges in teeth of their own.
    const top = 0.2 - 0.3 * x * x - rip * 1.8, low = -0.92 + 0.12 * x * x + rip * 1.6, half = 0.68 - 0.18 * v - rip;
    const m = max(ax - half, v - top, low - v);
    if (n > 0 && m < 0.08) paint(m - 0.02, 4);
    carve(max(m + 0.05, 0.06 - n), 0.04, 4);
    carve(egg(x, v + 0.36, n - 0.2, 0.56, 0.34, 0.42), 0.04, 5);
    // Big square teeth above, smaller loose ones along the lower jaw.
    for (let k = 0; k < 2; k++) {
      const N = k ? 7 : 5, s = k ? 0.2 : 0.21, u = every(x, N, s), i = x - u;
      const q = k ? v + 0.7 - 0.2 * i * i - 0.03 * sin(i * 17) : v + 0.1 + 0.16 * i * i + 0.025 * sin(i * 11);
      add(box(u, q, n - (k ? 0.2 : 0.32) + 0.16 * i * i, k ? 0.078 : 0.094, k ? 0.12 : 0.16, 0.09, k ? 0.07 : 0.05), k && (abs(abs(i) - 0.2) < 0.05) ? 7 : 6);
    }
    add(egg(x - 0.02, v + 0.42, n - 0.06, 0.24, 0.14, 0.18), 8);
  }
  return dist();
}, { step: 0.55, defaults: { gum: '#1d1b20', mouth: '#17151a', tooth: '#eceae2', pupil: '#17151a' } });

// --- haoN: Slayer ---------------------------------------------------------------------------------------------
// A helm that fills the top of the key: two heavy brows with slits under them, and a beard of pointed
// flaps spread from the nose. Below it a fat lip between tusks, and ram's horns round the sides.

model('6f1c377', 'haoN', 'Slayer', 'body helm stud eye horn tip tusk jaw tongue spike', { helm: 'body', stud: 'helm', tip: 'horn', tusk: 'horn', jaw: 'body', tongue: 'jaw', spike: 'tusk' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.2, 1.0, 0.08, 0.2), 0);
  if (dist() < 0.06) swell(0.03 * sin(z * 17 + 5 * noise(x * 2.4, y * 2.4, z, 5) + 4 * x) * smooth(-0.1, 0.1, 0.9 - z));
  if (n > -0.8) {
    // Horns: out of the back of the helm, down round the cheeks, tips forward.
    const h = tube(ax, v, n, [0.52, 0.8, -0.1, 0.12, 0.8, 0.68, 0.0, 0.15, 0.94, 0.36, 0.08, 0.15, 0.92, 0.0, 0.16, 0.135]);
    add(h, 4); if (h === dist() && h < 0.05) swell(0.022 * sin(atan2(v - 0.24, ax - 0.5) * 17));
    add(tube(ax, v, n, [0.92, 0.0, 0.16, 0.14, 0.88, -0.22, 0.28, 0.125, 0.76, -0.24, 0.46, 0.035]), 5);
  }
  if (n > -0.3) {
    // Jaw as wide as the face, a fat lip along it, two tusks at each side.
    add(egg(x, v + 0.5, n - 0.04, 0.8, 0.42, 0.34), 7);
    add(tube(ax, v, n, [0, -0.64, 0.38, 0.16, 0.3, -0.65, 0.34, 0.15, 0.56, -0.72, 0.22, 0.12]), 8);
    add(tube(ax, v, n, [0.5, -0.8, 0.28, 0.1, 0.63, -0.58, 0.38, 0.14, 0.55, -0.24, 0.5, 0.03]), 6);
    add(limb(ax, v, n, 0.84, -0.62, 0.1, 0.82, -0.3, 0.3, 0.1, 0.025), 6);
    // The helm: one broad skull, two brows swelling out of it, a ridge between them.
    let d = egg(x, v - 0.38, n - 0.02, 0.84, 0.5, 0.42);
    const p = (ax - 0.42) * 0.94 + (v - 0.38) * 0.34, q = (v - 0.38) * 0.94 - (ax - 0.42) * 0.34;
    add(d, 1);
    melt(egg(p, q, n - 0.13, 0.46, 0.27, 0.32), 0.14, 1);
    // Eyes: slots cut in under the brows, sloping to the nose, a cheek below each.
    melt(egg(ax - 0.44, v + 0.03, n - 0.2, 0.34, 0.15, 0.24), 0.06, 1);
    carve(max(abs(v - 0.11 - 0.36 * (ax - 0.42)) - 0.065, abs(ax - 0.44) - 0.26, 0.24 - n), 0.03, 3);
    if (n > 0) {
      // The flaps: five of them, folded along the middle, each ending in a point.
      const w = v - 0.14, R = hypot(x, w), g = atan2(ax, -w), k = abs(((g + 0.24) % 0.48) - 0.24) / 0.24;
      d = smax(max((R - 0.74 + 0.05 * g + 0.24 * k) * 0.66, (g - 1.2) * R * 0.8), abs(n - 0.53 + 0.12 * R * R + 0.12 * g * g * R + 0.045 * k) - 0.09, 0.03);
      add(d, 1);
      melt(limb(x, v, n, 0, 0.62, 0.34, 0, 0.06, 0.55, 0.12, 0.14), 0.05, 1);
      for (const [a, r] of [[0.56, 0.05], [0.37, 0.055], [0.17, 0.065]]) add(ball(x, v - a, n - 0.67 + 0.37 * (a - 0.06), r), 2);
    }
    add(limb(x, v, n, 0, 0.78, 0.2, 0, 1.02, 0.3, 0.1, 0.012), 9);
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#1d1318' } });

// --- LandCaps: Barong v2 --------------------------------------------------------------------------------------------
// The lion king of Bali, squared off: a stepped crown, wide wings for ears, eyes like targets, and a
// round jaw that reaches from one wing to the other.

model('9445d5fe', 'LandCaps', 'Barong v2', 'body band gem curl flap wing face ring iris pupil lip mouth tooth fang beard edge', { band: 'body', gem: 'body', curl: 'band', flap: 'band', wing: 'face', face: 'body', lip: 'face', fang: 'tooth', beard: 'body', iris: 'ring', edge: 'band' }, (() => {
  const SCROLL = [0.6, 0.2, 0.26, 0.06, 0.64, 0.46, 0.28, 0.08, 0.78, 0.74, 0.26, 0.095, 0.97, 0.76, 0.2, 0.085, 1.02, 0.6, 0.22, 0.07, 0.91, 0.54, 0.26, 0.055];
  return (x, y, z) => {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    const w = v + 0.22 * ax * ax;
    add(smax(wedge(x, y, z, 0.9, 0.12, 1.42, 0.12, 0.12), w - 0.98, 0.08), 0);
    if (dist() > 0.65) return dist() - 0.35;
    if (n < -0.35) return dist();
    // Crown: three tiers stepping back, each a fat ridge that lifts to the middle.
    if (max(0.2 - v, ax - 0.86) < dist()) {
      const side = ax - 0.68;
      add(smax(max(abs(w - 0.46) - 0.18, side), abs(n - 0.12) - 0.16, 0.04), 0);
      add(smax(max(abs(w - 0.33) - 0.055, side), abs(n - 0.2) - 0.2, 0.05), 1);
      add(smax(max(abs(w - 0.57) - 0.05, side - 0.03), abs(n - 0.16) - 0.2, 0.05), 1);
      add(smax(max(abs(w - 0.97 - 0.04 * abs(cos(x * 11.6))) - 0.055, side - 0.16), abs(n - 0.06) - 0.16, 0.05), 1);
      // The top tier: pointed leaves, the tallest in the middle.
      const u = every(x, 5, 0.27), i = abs(x - u), leaf = max(abs(u) - 0.125, abs(u) * 0.8 + (w - 0.94 + 0.08 * i) * 0.62, 0.6 - w);
      add(smax(leaf, abs(n - 0.12) - 0.16, 0.03), 0);
      if (n > 0.1 && dist() < 0.06) {
        raise(abs(leaf + 0.028) - 0.028, 0.05, 1, 0.02);
        raise(disc(u, w - 0.71, 0.045, 0.065), 0.05, 2, 0.02);
        raise(hypot(every(x, 6, 0.21), w - 0.45) - 0.05, 0.06, 2, 0.02);
      }
    }
    // Scrolls that frame it, ears like wings, carved panels at the bottom corners.
    if (0.5 - ax < dist()) {
      if (max(0.1 - v, abs(n - 0.24) - 0.12) < dist()) { add(tube(ax, v, n, SCROLL), 3); add(egg(ax - 0.82, v - 0.34, n - 0.14, 0.085, 0.085, 0.1), 2); }
      const p = ax - 0.42, q = v + 0.2, wing = max(0.04 - p, 0.865 * v - 0.5 * p, 0.963 * (ax - 1.13) - 0.27 * (v - 0.4), -v - 0.36 - 0.2 * p);
      add(smax(wing, abs(n - 0.26 - 0.1 * p) - 0.12, 0.04), 5);
      if (material() === 5 && dist() < 0.06 && n > 0.2) {
        swell(0.025 * cos(atan2(q, p) * 14) * smooth(-0.04, -0.1, wing));
        raise(max(abs(wing + 0.034) - 0.034, 0.12 - p), 0.05, 15, 0.02);
      }
      const k = egg(ax - 0.78, v + 0.66, n - 0.08, 0.2, 0.34, 0.24);
      add(k, 4);
      if (n > 0.1 && k === dist() && k < 0.05) { swell(0.02 * cos(hypot(ax - 0.76, v + 0.55) * 44)); raise(min(hypot(ax - 0.78, v + 0.55), hypot(ax - 0.8, v + 0.79)) - 0.045, 0.04, 2, 0.02); }
    }
    if (n > 0) {
      // The mask, a snub nose with open nostrils.
      melt(egg(x, v + 0.3, n - 0.12, 0.66, 0.58, 0.32), 0.02, 6);
      if (max(ax - 0.24, abs(v + 0.16) - 0.16, 0.3 - n) < dist()) {
        melt(limb(x, v, n, 0, 0.0, 0.42, 0, -0.17, 0.54, 0.05, 0.075), 0.04, 6);
        melt(egg(ax - 0.115, v + 0.2, n - 0.47, 0.115, 0.095, 0.12), 0.03, 6);
        carve(ball(ax - 0.11, v + 0.21, n - 0.6, 0.06), 0.02, 11);
      }
      // Eyes like targets.
      const r = hypot(ax - 0.34, v - 0.04);
      if (r - 0.28 < dist()) {
        add(smax(r - 0.275, abs(n - 0.4) - 0.13, 0.05), 7);
        if (r < 0.28 && n > 0.4) { paint(r - 0.2, 8); paint(r - 0.115, 9); swell(0.022 * cos(r * 66)); }
      }
      // A mouth from cheek to cheek: heavy lip, two rows of teeth, four fangs.
      const m = v + 0.56;
      if (max(ax - 0.74, abs(m) - 0.36, 0.22 - n) < dist()) {
        const jaw = smax(disc(x, m - 0.12, 0.72, 0.46), m - 0.25, 0.08);
        add(smax(jaw, abs(n - 0.38 + 0.12 * x * x) - 0.14, 0.06), 6);
        if (n > 0.2) paint(max(jaw + 0.075, m - 0.17), 10);
        carve(max(rect(x, m, 0.36, 0.135, 0.04), 0.4 - n), 0.02, 11);
        const u = every(x, 4, 0.155);
        add(box(u, m - 0.09, n - 0.47, 0.069, 0.06, 0.05, 0.025), 12);
        add(box(u, m + 0.1, n - 0.47, 0.069, 0.055, 0.05, 0.025), 12);
        add(limb(ax, v, n, 0.41, -0.38, 0.5, 0.42, -0.82, 0.54, 0.085, 0.015), 13);
        add(limb(ax, v, n, 0.6, -0.66, 0.42, 0.62, -0.18, 0.46, 0.085, 0.015), 13);
      }
      const k = egg(x, v + 0.84, n - 0.12, 0.64, 0.24, 0.24);
      add(k, 14);
      if (k === dist() && k < 0.05) swell(0.024 * sin(x * 34));
    }
    return dist();
  };
})(), { step: 0.6, defaults: { mouth: '#1d1418', pupil: '#17151a', tooth: '#f1ece0' } });

// --- Mastonon.kaps: ShittierFace -----------------------------------------------------------------------------------------
// A plain tall key having the worst day of its life: eyes popping out at the very top, and all the
// rest of the front a ragged open mouth.

model('1fb8c096', 'Mastonon.kaps', 'ShittierFace', 'body lid eye iris pupil lip mouth tooth tongue', { lid: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.78, 0.14, 1.16, 0.26, 0.14), 0);
  if (n > 0) {
    // Eyes bulging out of loose lids.
    const p = ax - 0.375, q = v - 0.6, far = x < 0 ? 0.015 : -0.03;
    melt(egg(p, q, n - 0.22, 0.34, 0.3, 0.17), 0.06, 1);
    if (dist() < 0.04) { const r = hypot(p, q); if (r < 0.4 && q < 0.02) swell(0.014 * sin(r * 52)); }
    add(ball(p, q, n - 0.21, 0.25), 2);
    const e = x - (x < 0 ? -0.375 : 0.375);
    paint(max(hypot(e + 0.02, q + far) - 0.14, 0.3 - n), 3);
    paint(max(hypot(e + 0.02, q + far) - 0.062, 0.3 - n), 4);
    // Pinched nose, creases down to the mouth.
    melt(limb(x, v, n, 0, 0.56, 0.26, 0, 0.36, 0.32, 0.05, 0.085), 0.08, 0);
    melt(egg(ax - 0.08, v - 0.32, n - 0.3, 0.06, 0.05, 0.06), 0.04, 0);
    // The mouth, wider at the bottom, everything on show.
    const w = v + 0.14, half = 0.49 - 0.24 * w + 0.03 * cos(w * 14), m = smax(ax - half, abs(w) - 0.38, 0.12);
    melt(hypot(max(m + 0.015, -9), n - 0.27) - 0.06, 0.05, 5);
    carve(max(m + 0.01, 0.0 - n), 0.03, 6);
    const u = every(x, 5, 0.16), i = x - u;
    add(box(u, w - 0.27 + 0.3 * i * i + 0.025 * sin(i * 23), n - 0.31, 0.072, 0.1, 0.06, 0.035), 7);
    const g = every(x, 7, 0.146), j = x - g;
    add(box(g, w + 0.28 - 0.16 * j * j - 0.02 * sin(j * 19), n - 0.32, 0.065, 0.095, 0.06, 0.035), 7);
    add(egg(x, w + 0.06, n - 0.16, 0.29, 0.16, 0.14), 8);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1eee4', pupil: '#17151a', mouth: '#3c1418', tooth: '#ece4d0', tongue: '#b84c50' } });

// --- MUBAI: Fluid Mask ---------------------------------------------------------------------------------------------------------
// A smooth white mask running at the bottom in five fat drips, big round crossed-out eyes, a cap pulled
// low and headphones on.

model('294fd343', 'MUBAI', 'Fluid Mask', 'body mask eye cross nose cap brim skull can disc drip', { cap: 'body', brim: 'cap', can: 'body', disc: 'can', drip: 'cap' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.34, 1.08, 0.26, 0.3), 0);
  // Headphones, a flat disc in each.
  const r = hypot(y + 0.06, z - 0.52);
  add(smax(r - 0.47, abs(ax - 0.94) - 0.12, 0.06), 8);
  paint(max(r - 0.37, 0.95 - ax), 9);
  if (n > -0.8) {
    if (n > 0) {
      // The mask, running at the bottom.
      const i = x + 0.02, u = every(i, 5, 0.31), c = i - u;
      melt(egg(x, v + 0.16, n - 0.04, 0.84, 0.8, 0.43), 0.1, 0);
      if (dist() < 0.35) {
        raise(max(min(line(u, v, 0, 0, 0, -0.8 - 0.07 * sin(c * 9 + 1) + 0.36 * c * c, 0.1), -0.7 - v), v - 0.4, ax - 0.76 + 0.3 * max(v, 0) + 0.45 * max(-v - 0.3, 0)), 0.08, 1, 0.06);
        const p = (ax - 0.37) * 0.96 + (v + 0.1) * 0.26, q = (v + 0.1) * 0.96 - (ax - 0.37) * 0.26;
        const o = disc(p, q, 0.22, 0.26);
        sink(o, 0.05, 2, 0.03);
        if (o < 0.02) raise(min(line(p, q, -0.08, -0.095, 0.08, 0.095, 0.042), line(p, q, -0.08, 0.095, 0.08, -0.095, 0.042)), 0.03, 3, 0.015);
        raise(disc(x, v + 0.33, 0.15, 0.1), 0.06, 4, 0.04);
        // Paint running from under the cap.
        if (v > -0.1) raise(max(v - 0.27, min(line(x, v, -0.62, 0.4, -0.62, 0.1, 0.065), line(x, v, -0.1, 0.4, -0.1, 0.18, 0.06), line(x, v, 0.04, 0.4, 0.04, 0.08, 0.07), line(x, v, 0.18, 0.4, 0.18, 0.2, 0.06), line(x, v, 0.62, 0.4, 0.62, 0.12, 0.065))), 0.045, 10, 0.04);
      }
    }
    // The cap, its brim flipped up flat.
    add(smax(wedge(x, y, z, 0.92, 0.34, 1.2, 0.42, 0.28), 0.34 - v, 0.06), 5);
    add(smax(rect(x, v - 0.4, 0.8 - 0.1 * n, 0.14, 0.12), abs(n - 0.36 + 0.24 * x * x) - 0.2, 0.05), 6);
    if (n > 0) { const w = v - 0.72; raise(min(disc(x, w - 0.02, 0.12, 0.085), rect(x, w + 0.07, 0.06, 0.05, 0.02)), 0.025, 7, 0.02); sink(disc(ax - 0.05, w - 0.01, 0.035, 0.035), 0.03, 5, 0.01); }
  }
  return dist();
}, { step: 0.55, defaults: { mask: '#ecebe8', cross: '#ecebe8', skull: '#ecebe8', eye: '#1d1c20', nose: '#1d1c20' } });
