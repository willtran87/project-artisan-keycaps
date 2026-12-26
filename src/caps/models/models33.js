// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands, tri, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models32.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sign, PI } = Math;

// --- Suited Up Keycaps: Legion ----------------------------------------------------------------------
// A heap of skulls on a worn key, thrown down every which way: some look up at you, some show a bald crown.

// Where each one lies, its size, which way it looks (0 = at the typist), how far it leans back, its roll.
const legionPile = [
  [-0.4, 0.5, 1.04, 0.29, -0.4, 0.8, 0.2], [0.08, 0.6, 1.16, 0.31, 0.2, 2.6, 0], [0.54, 0.46, 1.0, 0.28, 0.5, 0.7, -0.3],
  [-0.14, 0.14, 1.16, 0.31, -0.1, 0.9, -0.2], [0.38, 0.08, 1.12, 0.3, 0.3, 0.75, 0.35], [-0.62, 0.06, 0.94, 0.29, -0.5, 2.3, 0],
  [0.12, -0.3, 0.98, 0.32, 0.1, 0.7, 0.1], [-0.4, -0.32, 0.88, 0.3, -0.25, 0.6, 0.3], [0.6, -0.28, 0.86, 0.3, 0.3, 2.4, 0],
  [-0.14, -0.62, 0.7, 0.26, -0.15, 2.2, 0], [0.3, -0.64, 0.68, 0.27, 0.2, 0.5, -0.3], [-0.64, -0.62, 0.68, 0.25, -0.4, 0.6, 0.2], [0.72, -0.64, 0.64, 0.25, 0.6, 0.6, 0],
  [0.82, -0.02, 0.76, 0.28, 1.0, 0.7, 0.2], [0.78, 0.5, 0.8, 0.27, 1.5, 0.5, -0.2], [-0.8, -0.2, 0.62, 0.24, -1.4, 0.4, 0], [-0.78, 0.42, 0.68, 0.24, -1.7, 0.3, 0],
  [-0.36, 0.84, 0.7, 0.23, 2.8, 0.4, 0], [0.06, 0.88, 0.76, 0.23, 3.1, 0.4, 0], [0.5, 0.82, 0.7, 0.23, 3.5, 0.4, 0],
].map(([x, y, z, r, a, t, o]) => {
  const ca = cos(a), sa = sin(a), ct = cos(t), st = sin(t), co = cos(o), so = sin(o), R = [ca, sa, 0], U = [-sa * st, ca * st, ct];
  return [x, y, z, r, ...R.map((q, i) => q * co + U[i] * so), ...U.map((q, i) => q * co - R[i] * so), sa * ct, -ca * ct, st];
});

model('74c99b46', 'Suited Up Keycaps', 'Legion', 'body skull eye', { skull: 'body', eye: 'skull' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.12, 0, 0.88), 0);
  if (z < 0.6 && dist() < 0.05) swell(0.02 * (noise((abs(x) > abs(y) ? y : x) * 9, z * 2.4, 1, 3) - 0.5) * smooth(0.02, 0.2, z));
  for (const s of legionPile) {
    const p = x - s[0], q = y - s[1], h = z - s[2], r = s[3];
    if (hypot(p, q, h) - 1.25 * r > dist() + 0.04) continue;
    const u = (p * s[4] + q * s[5] + h * s[6]) / r, w = (p * s[7] + q * s[8] + h * s[9]) / r, n = (p * s[10] + q * s[11] + h * s[12]) / r, au = abs(u);
    add(egg(u, w - 0.14, n + 0.1, 0.86, 0.8, 0.92) * r, 1);
    melt(box(u, w + 0.5, n - 0.28, 0.4, 0.34, 0.42, 0.24) * r, 0.05, 1);
    melt(egg(au - 0.46, w + 0.2, n - 0.42, 0.25, 0.17, 0.27) * r, 0.03, 1);
    if (n > 0.2) {
      carve(ball(au - 0.35, w - 0.0, n - 0.78, 0.31) * r, 0.025, 2);
      carve(ball(u, w + 0.36, n - 0.84, 0.12) * r, 0.01, 2);
    }
  }
  return dist();
}, { step: 0.72 });

// --- Suited Up Keycaps: Mechakeybuto ----------------------------------------------------------------
// The samurai as a robot: a V of horns behind a cog, lamps at the temples, ribbed armour down both sides,
// slit eyes over a beak of a nose, and a heavy jaw held between two brackets.

const mechaCheek = [0, 0.16, 0.2, 0.14, 0.5, 0.24, 0.44, 0.08, 0.52, -0.08, 0.3, -0.07, 0.16, -0.14, 0, -0.12];
const mechaJaw = [0, -0.19, 0.24, -0.2, 0.4, -0.28, 0.45, -0.5, 0.38, -0.76, 0, -0.82];
const mechaPlate = [0, -0.22, 0.2, -0.26, 0.2, -0.42, 0.11, -0.54, 0.11, -0.8, 0, -0.8];

model('ad9fb34f', 'Suited Up Keycaps', 'Mechakeybuto', 'body helm pod gem horn cog face eye jaw plate mouth', { helm: 'body', pod: 'helm', gem: 'pod', horn: 'helm', cog: 'horn', face: 'body', jaw: 'face', plate: 'jaw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.02, 0.18, 0.14), 0);
  // Lapped plates along the sides and the back.
  if (dist() < 0.08 && n < 0.16 && z < 0.9 && y > -0.86) { const f = (ax > abs(y) ? y : x) * 2.2 + 0.7 * z + 0.4, g = f - floor(f); swell(0.05 * g - 0.03); }
  if (n > 0) {
    add(egg(x, v - 0.6, n - 0.1, 0.74, 0.42, 0.42), 1);
    add(slab(rect(x, v + 0.26, 0.52, 0.56, 0.1), n, 0.1, 0.33), 10);
    // Ribbed strips down both sides, leaning out at the foot.
    const su = ax - 0.78 + 0.08 * v;
    add(box(su, v + 0.24, n - 0.32, 0.13, 0.6, 0.2, 0.04), 1);
    add(box(su + 0.05, v + 0.24, n - 0.5, 0.05, 0.54, 0.05, 0.02) - 0.018 * sin(v * 46), 1);
    // Brim, sweeping up to the lamps.
    add(tube(ax, v, n, [0, 0.29, 0.58, 0.08, 0.34, 0.39, 0.52, 0.09, 0.66, 0.5, 0.38, 0.08]), 1);
    // Face: a brow that slants down hard, slit eyes, a beak and spiked cheeks.
    add(slab(poly(ax, v, mechaCheek), n, 0.2, 0.6 - 0.4 * ax * ax, 0.05), 6);
    const p = (ax - 0.29) * 0.96 + (v - 0.14) * 0.28, q = (v - 0.14) * 0.96 - (ax - 0.29) * 0.28;
    carve(egg(p, q, n - 0.58, 0.18, 0.075, 0.12), 0.02, 10);
    add(egg(p, q, n - 0.49, 0.14, 0.065, 0.06), 7);
    melt(tube(ax, v, n, [0.04, 0.16, 0.66, 0.05, 0.28, 0.25, 0.58, 0.05, 0.5, 0.29, 0.44, 0.04]), 0.02, 6);
    melt(limb(x, v, n, 0, 0.18, 0.64, 0, -0.06, 0.75, 0.07, 0.11), 0.03, 6);
    // Jaw between its brackets.
    const f = 0.78 - 0.5 * ax * ax - 0.5 * (v + 0.4) * (v + 0.4);
    add(slab(poly(ax, v, mechaJaw), n, 0.2, f, 0.08), 8);
    add(slab(poly(ax, v, mechaPlate), n, 0.2, f + 0.04, 0.03), 9);
    if (material() === 8 && dist() < 0.05) sink(line(ax, v, 0.24, -0.54, 0.36, -0.62, 0.02), 0.04, 8, 0.02);
    add(tube(ax, v, n, [0.57, -0.08, 0.42, 0.065, 0.53, -0.28, 0.47, 0.085, 0.57, -0.56, 0.46, 0.085, 0.38, -0.76, 0.52, 0.08]), 8);
    // Lamps at the temples.
    const r = hypot(ax - 0.78, v - 0.44);
    add(slab(r - 0.2 - 0.014 * cos(8 * atan2(v - 0.44, ax - 0.78)), n, 0.15, 0.58, 0.05), 2);
    if (r < 0.3) { carve(max(r - 0.13, 0.52 - n), 0.02, 2); add(egg(ax - 0.78, v - 0.44, n - 0.53, 0.115, 0.115, 0.09), 3); }
    add(ball(ax - 0.5, v + 0.9, n - 0.2, 0.06), 3);
  }
  if (v > 0.1) {
    // Horns in a V, and the cog in front of them.
    const h = 0.6 - 0.1 * (v - 0.3);
    add(smax(poly(ax, v, [0, 0.2, 0.12, 0.25, 0.86, 0.98, 0.8, 1.16, 0.62, 1.1, 0.16, 0.62, 0, 0.5]), abs(n - h) - 0.08 + 0.05 * abs(v - 0.3 - ax), 0.03), 4);
    const r = hypot(x, v - 0.7);
    if (r < 0.5) {
      add(slab(r - 0.28 - 0.035 * clamp(2.5 * cos(8 * atan2(v - 0.7, x))), n, 0.3, 0.76, 0.05), 5);
      carve(max(r - 0.17, 0.68 - n), 0.02, 5);
      add(egg(x, v - 0.7, n - 0.69, 0.155, 0.155, 0.12), 3);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a20', mouth: '#1a181d' } });

// --- Suited Up Keycaps: Katana Keybuto --------------------------------------------------------------
// A samurai baring his teeth: long chin stuck out, helmet pulled down over the eyes, a crescent crest
// round a skull badge, riveted flaps at the temples and plaited cords, all on a block of black armour.

/** The armoured block, flaps, cords and rivets that this Keybuto and the Maw share. */
const keybutoArmour = (x, y, z, ax, v, n, drop, flap, rivet) => {
  add(wedge(x, y, z, 0.94, 0.12, 1.04, 0.16, 0.1), 0);
  if (z > 0.6) carve(egg(x, y - 0.62, z - 1.2, 0.62, 0.42, 0.3), 0.06, 0);
  if (z < 0.9 && z > 0.05 && y > -0.84 && n < 0.14 && dist() < 0.08) { const f = z / 0.24, g = f - floor(f), k = every(ax > abs(y) ? y : x, 5, 0.32); swell(0.045 * (1 - g) - 0.02 - 0.03 * clamp(1 - abs(abs(k) - 0.16) * 30)); }
  if (n > 0) {
    // Flaps with a rivet each; below them a stepped plait.
    const p = (ax - 0.82) * 0.98 + (v - drop) * 0.12, q = (v - drop) * 0.98 - (ax - 0.82) * 0.12;
    add(smax(box(p, q, n - 0.3, 0.17, 0.25, 0.19, 0.03), p * 0.5 - q - 0.24, 0.02), flap);
    add(ball(p - 0.01, q - 0.03, n - 0.49, 0.075), rivet);
    const f = (v - drop + 0.24) / 0.2, g = f - floor(f);
    add(box(ax - 0.78 - 0.05 * g, v - drop + 0.56, n - 0.27, 0.085 + 0.05 * g, 0.32, 0.12, 0.02), flap);
  }
};

model('4f2a8fcc', 'Suited Up Keycaps', 'Katana Keybuto', 'body helm brim crest badge skull face mouth tooth flap rivet collar', { crest: 'helm', brim: 'helm', badge: 'crest', flap: 'helm', rivet: 'skull', collar: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  keybutoArmour(x, y, z, ax, v, n, 0.16, 9, 10);
  if (n > 0) {
    // Collar in two folds round the chin.
    add(tube(ax, v, n, [0.66, -0.3, 0.2, 0.09, 0.5, -0.76, 0.22, 0.1, 0, -0.98, 0.2, 0.1]), 11);
    // Face: hooked nose, round cheeks, narrowing to the chin.
    add(egg(x, v + 0.24, n - 0.2, 0.54, 0.56, 0.4), 6);
    if (v < 0.25) {
      melt(tube(ax, v, n, [0.05, 0.06, 0.62, 0.07, 0.24, -0.0, 0.6, 0.07, 0.44, 0.06, 0.46, 0.07]), 0.04, 6);
      melt(limb(x, v, n, 0, 0.04, 0.64, 0, -0.1, 0.8, 0.07, 0.11), 0.04, 6);
      melt(egg(ax - 0.14, v + 0.12, n - 0.67, 0.1, 0.08, 0.09), 0.03, 6);
      melt(egg(ax - 0.38, v + 0.17, n - 0.48, 0.13, 0.13, 0.11), 0.05, 6);
      // One thick lip all round the snarl, pulled down at the corners, running into the chin.
      const w = v + 0.43 + 0.5 * x * x, m = disc(x, w, 0.34, 0.155);
      melt(egg(x, v + 0.5, n - 0.3, 0.46, 0.34, 0.3), 0.08, 6);
      melt(limb(x, v, n, 0, -0.68, 0.46, 0, -0.85, 0.56, 0.27, 0.17), 0.1, 6);
      carve(max(m, 0.42 - n), 0.03, 7);
      if (m < 0.2) {
        add(box(every(x, 6, 0.112), abs(w) - 0.068, n - 0.54 + 0.4 * x * x, 0.05, 0.06, 0.08, 0.02), 8);
        melt(hypot(m - 0.04, n - 0.62 + 0.6 * x * x) - 0.075, 0.03, 6);
      }
    }
    // Helmet: bowl, and a visor sagging in the middle with a thick lip along its edge.
    add(egg(x, v - 0.44, n - 0.04, 0.66, 0.36, 0.46), 1);
    melt(tube(ax, v, n, [0, 0.3, 0.68, 0.11, 0.34, 0.36, 0.6, 0.11, 0.68, 0.5, 0.38, 0.08]), 0.04, 1);
    add(tube(ax, v, n, [0, 0.17, 0.77, 0.075, 0.34, 0.24, 0.69, 0.075, 0.72, 0.42, 0.43, 0.055]), 2);
  }
  if (v > 0.2) {
    // Crescent with notched tips, and the badge in it.
    add(tube(ax, v, n, [0, 0.46, 0.68, 0.11, 0.32, 0.54, 0.64, 0.13, 0.56, 0.78, 0.58, 0.13, 0.58, 0.98, 0.52, 0.11]), 3);
    add(limb(ax, v, n, 0.58, 0.96, 0.52, 0.42, 1.1, 0.5, 0.1, 0.05), 3);
    add(limb(ax, v, n, 0.6, 0.94, 0.52, 0.7, 1.04, 0.5, 0.09, 0.04), 3);
    const r = hypot(x, v - 0.76);
    if (r < 0.45) {
      add(slab(r - 0.28, n, 0.3, 0.68, 0.05), 4);
      add(hypot(r - 0.235, n - 0.68) - 0.05, 4);
      const k = 0.19, u = x / k, a = (v - 0.76) / k, h = (n - 0.68) / k;
      add(egg(u, a - 0.2, h, 0.85, 0.7, 0.5) * k, 5);
      melt(box(u, a + 0.5, h, 0.45, 0.36, 0.4, 0.15) * k, 0.02, 5);
      carve(ball(abs(u) - 0.36, a - 0.05, h - 0.5, 0.28) * k, 0.01, 7);
    }
  }
  return dist();
}, { step: 0.66, defaults: { mouth: '#1a171c', tooth: '#f2eeea' } });

// --- Suited Up Keycaps: Maw Keybuto -----------------------------------------------------------------
// Only a mouth under the helmet: one eye in the crest, a row of fangs, a tongue lolling out to the side,
// and claws gripping the bottom edge of the key.

const mawCrest = [0, 0.34, 0.2, 0.46, 0.46, 0.4, 0.62, 0.58, 0.9, 0.62, 0.78, 0.8, 0.86, 1.1, 0.62, 0.98, 0.44, 0.74, 0.26, 0.58, 0, 0.52];

model('c36f39b', 'Suited Up Keycaps', 'Maw Keybuto', 'body helm socket eye gum mouth tooth tongue flap rivet claw', { socket: 'helm', gum: 'helm', flap: 'helm', rivet: 'eye', claw: 'helm' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  keybutoArmour(x, y, z, ax, v, n, 0.24, 8, 9);
  if (n > 0) {
    // The mouth: dark, with a rim hanging from the helmet on both sides.
    add(slab(rect(x, v + 0.22, 0.6, 0.6, 0.24), n, 0.1, 0.4), 4);
    carve(egg(x, v + 0.26, n - 0.52, 0.5, 0.52, 0.42), 0.04, 5);
    add(tube(ax, v, n, [0.57, 0.16, 0.42, 0.07, 0.55, -0.36, 0.42, 0.075, 0.36, -0.72, 0.42, 0.075, 0, -0.82, 0.42, 0.075]), 4);
    // Upper fangs, longest in the middle; a few blunt ones in the lower corners.
    add(tube(ax, v, n, [0, 0.28, 0.6, 0.12, 0.5, 0.24, 0.44, 0.1]), 4);
    const e = every(x, 8, 0.136), i = (x - e) / 0.136;
    add(limb(e, v, n + 0.5 * x * x, 0, 0.18, 0.7, 0.012 * i, -0.02 + 0.35 * x * x + 0.03 * sin(i * 5), 0.78, 0.082, 0.045), 6);
    add(limb(ax, v, n, 0.5, -0.4, 0.46, 0.45, -0.2, 0.58, 0.095, 0.06), 6);
    add(limb(ax, v, n, 0.4, -0.57, 0.46, 0.36, -0.42, 0.6, 0.09, 0.055), 6);
    // Tongue with a groove and warts.
    add(tube(x, v, n, [0, -0.1, 0.36, 0.2, -0.04, -0.34, 0.58, 0.25, 0.1, -0.6, 0.66, 0.2, 0.42, -0.74, 0.67, 0.13, 0.74, -0.62, 0.7, 0.06]), 7);
    if (material() === 7 && dist() < 0.05) swell(0.03 * noise(x * 9, v * 9, n * 9, 4) - 0.05 * smooth(0.05, 0, abs(x + 0.02)) * smooth(-0.55, -0.35, v));
    // Helmet and its eye.
    add(egg(x, v - 0.64, n - 0.12, 0.7, 0.4, 0.42), 1);
    const r = hypot(x, v - 0.78);
    if (r < 0.5) {
      melt(slab(r - 0.3, n, 0.2, 0.68, 0.1), 0.04, 2);
      add(slab(r - 0.205, n, 0.3, 0.76, 0.06), 3);
      carve(ball(x, v - 0.78, n - 0.82, 0.11), 0.02, 3);
    }
  }
  if (v > 0.2) add(smax(poly(ax, v, mawCrest), abs(n - 0.62 + 0.28 * ax * ax) - 0.12, 0.06), 1);
  // Talons over the bottom edge.
  if (y < -0.5 && z < 0.7) {
    const e = every(ax - 0.71, 3, 0.205);
    add(tube(e, y, z, [0, -0.86, 0.28, 0.08, 0, -0.99, 0.23, 0.09, 0, -1.09, 0.04, 0.03]), 10);
  }
  return dist();
}, { step: 0.66, defaults: { mouth: '#1a1519', tooth: '#f2efea' } });

// --- DRiiiP Keys: Lil'Zombie ------------------------------------------------------------------------
// A square block with a brain showing at the top, eyes under a knotted brow, two rows of gritted teeth,
// holes rotted into its side and three strips of rib over the chin.

/** Two rows of square teeth on a curved gum: n teeth of width w, high rows, bent up at the corners by k. */
const lilTeeth = (x, v, n, count, w, high, k, at, out, m) => {
  const q = v - at - k * x * x, u = every(x, count, w);
  add(box(u, abs(q) - high / 2, n - out + 0.35 * x * x, w * 0.47, high * 0.47, 0.1, 0.025), m);
};

model('893c7c6', 'DRiiiP Keys', 'Lil’Zombie', 'body eye pupil tooth gum brain patch hole', { brain: 'body', patch: 'brain', hole: 'brain', gum: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.12, 0.3, 0.2), 0);
  if (dist() > 0.7) return dist() - 0.4;
  // A torn flap standing up at the back.
  melt(limb(x, y, z, -0.76, 0.72, 0.96, -0.86, 0.8, 1.24, 0.17, 0.08), 0.1, 0);
  // Lumpy skin and three holes down the side.
  if (ax > 0.8 && dist() < 0.06) swell(0.05 * noise(y * 5, z * 5, x * 5, 7) - 0.025);
  if (x > 0.7) for (let i = 0; i < 3; i++) carve(egg(x - 1.0 + 0.1 * z, y + 0.22 + 0.1 * i, z - 0.86 + i * 0.29, 0.15, 0.13, 0.1), 0.03, 7);
  // Brain in the open top.
  if (z > 0.85 && y > -0.1) {
    carve(slab(rect(x, y - 0.5, 0.7, 0.34, 0.16), z, 1.0, 1.6, 0.05), 0.04, 0);
    if (dist() < 0.2) {
      const p = x + 0.05 * sin(y * 13), q = y + 0.07 * sin(x * 11 + 1);
      add(egg(x, y - 0.5, z - 0.9, 0.74, 0.37, 0.28) - 0.03 * abs(sin(q * 15 + 1.2 * sin(p * 7))) + 0.05 * smooth(0.05, 0, ax), 5);
    }
  }
  if (n > 0) {
    // Muzzle, and lips round a mouth that is nearly a rectangle.
    melt(egg(x, v + 0.12, n - 0.12, 0.88, 0.5, 0.36), 0.1, 0);
    const e = rect(x, v + 0.17 - 0.2 * x * x, 0.62, 0.23, 0.2);
    if (e < 0.2) {
      carve(max(e, 0.26 - n), 0.04, 4);
      lilTeeth(x, v, n, 6, 0.178, 0.178, 0.18, -0.17, 0.43, 3);
      melt(hypot(e - 0.06, n - 0.47 + 0.26 * x * x) - 0.075, 0.03, 0);
    }
    // Eyes, and brows like two fat fingers pointing down at the nose.
    if (v > 0) {
      add(egg(ax - 0.4, v - 0.33, n - 0.44, 0.22, 0.2, 0.2), 1);
      paint(max(disc(ax - 0.36, v - 0.29, 0.085, 0.1), 0.5 - n), 2);
      melt(tube(ax, v, n, [0.08, 0.3, 0.56, 0.09, 0.32, 0.52, 0.56, 0.1, 0.68, 0.58, 0.34, 0.09]), 0.03, 0);
    }
    // Three strips across the chin.
    const p = (x - 0.08) * 0.94 - (v + 0.76) * 0.34, q = (v + 0.76) * 0.94 + (x - 0.08) * 0.34;
    if (abs(p) < 0.45 && abs(q) < 0.4) raise(rect(p + 0.05 * round(q / 0.13), every(q, 3, 0.13), 0.27, 0.052, 0.04), 0.07, 6);
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#f4f2ee', pupil: '#17151a', tooth: '#f0ede6', gum: '#1c1a1e' } });

// --- DRiiiP Keys: Ronron ----------------------------------------------------------------------------
// A flat-faced cat pressed into a key, combed all over: small wide-set eyes, a button nose level with them,
// and jowls that fall away on either side of a sulky mouth.

const ronronEar = [0.42, 0.66, 0.96, 0.4, 1.0, 0.78, 0.94, 1.02, 0.8, 1.08, 0.6, 0.96];

model('2786ed37', 'DRiiiP Keys', 'Ronron', 'body eye nose ear', { nose: 'eye', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.02, 0.36, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.35;
  // Ears at the back corners: low, round, hollow in front.
  if (v > 0.3) {
    const e = smax(poly(ax, v, ronronEar) - 0.03, abs(n - 0.2) - 0.16, 0.14);
    melt(e, 0.06, 0);
    if (e < 0.02 && v > 0.62) { paint(max(0.68 - v, 0.1 - n), 3); carve(max(poly(ax, v, [0.6, 0.76, 0.88, 0.62, 0.92, 0.86, 0.84, 0.98, 0.7, 0.92]), 0.24 - n), 0.05, 3); }
  }
  if (n > 0) {
    // Forehead, cheeks and long jowls.
    melt(egg(x, v - 0.2, n - 0.24, 0.82, 0.56, 0.26), 0.1, 0);
    carve(egg(ax - 0.48, v - 0.34, n - 0.54, 0.19, 0.12, 0.12), 0.06, 0);
    melt(egg((ax - 0.27) * 0.8 - (v + 0.08) * 0.6, (v + 0.08) * 0.8 + (ax - 0.27) * 0.6, n - 0.3, 0.27, 0.42, 0.26), 0.12, 0);
    const lip = tube(ax, v, n, [0, 0.04, 0.62, 0.045, 0.14, -0.12, 0.62, 0.055, 0.34, -0.42, 0.5, 0.05]);
    carve(max(poly(ax, v, [0, -0.02, 0.26, -0.46, 0, -0.5]), 0.36 - n), 0.08, 0);
    carve(lip, 0.03, 0);
  }
  // Fur combed out from the nose, straight down over the edge.
  if (dist() < 0.04) {
    const a = n > 0.1 && v > -0.5 ? atan2(x, v - 0.24) * 24 + 9 * noise(x * 7, v * 7, 1, 5) : (abs(x) > abs(y) ? y : x) * 46 + 14 * noise(x * 5, y * 5, z * 6, 5);
    swell(0.005 * sin(a) * smooth(0.12, 0.4, hypot(x, v - 0.24)));
  }
  if (n > 0.2) {
    add(egg((ax - 0.48) * 0.98 + (v - 0.33) * 0.17, (v - 0.33) * 0.98 - (ax - 0.48) * 0.17, n - 0.47, 0.155, 0.105, 0.09), 1);
    add(smax(poly(ax, v, [0, 0.34, 0.11, 0.33, 0.1, 0.25, 0.03, 0.16, 0, 0.15]) - 0.01, abs(n - 0.52) - 0.1, 0.05), 2);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f0ede8' } });

// --- DRiiiP Keys: Olive -----------------------------------------------------------------------------
// A sad old spaniel: round eyes up in the corners, a great wet nose, jowls hung over the chin, and
// long ears that frame the whole key and crumple at the bottom.

const oliveEar = [0.56, 1.0, 0.76, 0.66, 0.76, 0.1, 0.62, -0.36, 0.42, -0.6, 0.38, -1.2, 1.3, -1.2, 1.3, 1.0];
const oliveChin = [0, 0.0, 0.16, -0.1, 0.32, -0.32, 0.38, -0.62, 0.36, -1.1, 0, -1.1];

model('80f52b7b', 'DRiiiP Keys', 'Olive', 'body ear eye pupil nose nostril tongue', { ear: 'body', nose: 'eye', nostril: 'nose', tongue: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 0.98, 0.3, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.38;
  if (n > 0) {
    // Cheeks and jowls either side of the chin.
    melt(egg(x, v - 0.24, n - 0.24, 0.68, 0.6, 0.26), 0.1, 0);
    melt(egg((ax - 0.32) * 0.84 - (v + 0.08) * 0.54, (v + 0.08) * 0.84 + (ax - 0.32) * 0.54, n - 0.3, 0.27, 0.46, 0.27), 0.12, 0);
    const chin = poly(ax, v, oliveChin);
    carve(max(chin - 0.02, 0.4 - n), 0.05, 0);
    if (dist() < 0.05) paint(chin, 6);
    carve(tube(ax, v, n, [0, 0.03, 0.6, 0.035, 0.16, -0.07, 0.58, 0.04, 0.33, -0.32, 0.5, 0.04, 0.4, -0.62, 0.4, 0.035]), 0.03, 0);
  }
  if (dist() < 0.16) {
    const fur = 9 * noise(x * 6, v * 6, n * 4, 8);
    if (dist() < 0.04) swell(0.007 * sin(material() === 6 ? x * 44 + fur : atan2(x, v - 0.3) * 22 + fur));
    // Ears lie over the sides; below they fold up in rolls.
    const lap = max(poly(ax, v, oliveEar), y - 0.8 + 0.2 * z), b = dist(), low = smooth(-0.2, -0.4, v);
    add(smax(lap, b - 0.085, 0.07) - (lap < 0.02 ? lerp(0.007 * sin((ax - 0.2 * v) * 44 + fur), 0.013 * sin(v * 40 + 6 * ax + fur * 0.5), low) : 0), 1);
  }
  if (n > 0.1 && v > 0) {
    add(ball(ax - 0.44, v - 0.52, n - 0.42, 0.185), 2);
    paint(max(disc(ax - 0.41, v - 0.5, 0.1), 0.5 - n), 3);
    // Nose: broad, with two deep nostrils open to the sides.
    add(egg(x, v - 0.32, n - 0.56, 0.27, 0.19, 0.19), 4);
    carve(egg(ax - 0.11, v - 0.28, n - 0.75, 0.06, 0.065, 0.08), 0.02, 5);
    carve(limb(ax, v, n, 0.13, 0.25, 0.74, 0.23, 0.21, 0.66, 0.025), 0.02, 5);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#f4f2ee', pupil: '#18161b' } });

// --- DRiiiP Keys: Lil'F*** --------------------------------------------------------------------------
// The same grin on a smooth block: big round eyes under one brow that dips to the nose, a mouth as wide as the face,
// two arms up the front and a finger raised at each corner of it.

model('e0b28bf2', 'DRiiiP Keys', 'Lil’F***', 'body top eye pupil tooth gum hand', { top: 'body', hand: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.2, 0.28, 0.18), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (n > 0) {
    // A long upper lip; the mouth drops open under it, its corners turned up.
    if (v < 0.4 && v > -0.6) {
      const e = rect(x, v + 0.1 - 0.12 * x * x, 0.72, 0.25, 0.18);
      carve(max(e, 0.1 - n), 0.05, 5);
      if (e < 0.1) lilTeeth(x, v, n, 7, 0.19, 0.22, 0.12, -0.1, 0.34, 4);
      melt(tube(ax, v, n, [0, 0.17, 0.4, 0.075, 0.5, 0.2, 0.35, 0.08, 0.82, 0.14, 0.18, 0.07]), 0.04, 0);
    }
    if (v > 0) {
      // Big eyes, and the brow in two lobes that lean on them.
      melt(egg((ax - 0.42) * 0.96 - (v - 0.74) * 0.26, (v - 0.74) * 0.96 + (ax - 0.42) * 0.26, n - 0.18, 0.46, 0.16, 0.24), 0.08, 0);
      add(ball(ax - 0.4, v - 0.46, n - 0.32, 0.24), 2);
      paint(max(disc(ax - 0.35, v - 0.43, 0.085), 0.4 - n), 3);
      melt(tube(ax, v, n, [0, 0.42, 0.4, 0.1, 0.16, 0.5, 0.46, 0.085, 0.42, 0.72, 0.42, 0.085, 0.74, 0.72, 0.24, 0.08]), 0.04, 0);
    }
  }
  if (material() === 0) paint(max(0.52 - v - 0.12 * ax, 0.7 - z), 1);
  if (n > -0.1 && v < 0.35 && dist() < 0.4) {
    // Arms from the bottom corners, big fists, fingers.
    add(limb(ax, v, n, 0.84, -0.98, 0.18, 0.54, -0.56, 0.36, 0.14, 0.13), 0);
    const q = v + 0.42, p = ax - 0.48;
    add(egg(p, q, n - 0.42, 0.25, 0.23, 0.17), 6);
    for (let i = 0; i < 4; i++) melt(egg(p - 0.16 + i * 0.105, q - 0.11 + 0.035 * abs(i - 1.5), n - 0.56, 0.06, 0.1, 0.07), 0.012, 6);
    add(tube(ax, v, n, [0.42, -0.34, 0.54, 0.08, 0.35, -0.16, 0.6, 0.075, 0.28, 0.03, 0.6, 0.06]), 6);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#f4f2ee', pupil: '#17151a', tooth: '#f2f0ea', gum: '#1a181c' } });

// --- DRiiiP Keys: Lil'Mutant ------------------------------------------------------------------------
// A face going wrong inside a hood of thick strands: a furrowed brow, two angry eyes, no nose to speak of,
// and a three-cornered mouth with a couple of stray fangs. The hood hangs in lapped rows down the sides.

const mutantMouth = [0.04, 0.04, 0.26, -0.42, 0.02, -0.54, -0.38, -0.38, -0.2, -0.12];

model('36b66abf', 'DRiiiP Keys', 'Lil’Mutant', 'body hood patch eye pupil mouth tongue tooth cheek', { hood: 'body', patch: 'hood', pupil: 'eye', tongue: 'body', cheek: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.22, 1.18, 0.3, 0.24), hypot(x * 0.92, max(v, 0) * 0.86) - 0.98, 0.2), 0);
  if (dist() > 0.7) return dist() - 0.42;
  // Rows of the hood on the sides and the back.
  if ((ax > 0.7 || y > 0.4) && dist() < 0.1) {
    const f = (z * 0.75 + (ax > abs(y) ? y : 0.6) * 0.5) / 0.17, g = f - floor(f), k = every(y - 0.05 * floor(f), 7, 0.3);
    swell(0.05 * sin(g * PI) - 0.01);
    if (ax > 0.78 || y > 0.1) paint(-1, floor(f) % 2 && abs(k) < 0.09 ? 2 : 1);
  }
  if (n > 0) {
    // The strand over the brow, its two ends hanging loose by the temples.
    add(tube(ax, v, n, [0, 1.0, 0.24, 0.085, 0.38, 0.93, 0.25, 0.085, 0.68, 0.68, 0.26, 0.09, 0.78, 0.36, 0.27, 0.09, 0.77, 0.08, 0.28, 0.085]), 1);
    // Brow, cheeks and chin.
    melt(egg(x, v - 0.2, n - 0.18, 0.7, 0.68, 0.3), 0.1, 0);
    const p = (ax - 0.37) * 0.95 + (v - 0.26) * 0.28, q = (v - 0.26) * 0.95 - (ax - 0.37) * 0.28;
    carve(egg(p, q, n - 0.54, 0.24, 0.15, 0.14), 0.05, 0);
    add(egg(p, q, n - 0.43, 0.2, 0.125, 0.11), 3);
    paint(max(disc(ax - 0.33, v - 0.25, 0.075, 0.085), 0.4 - n), 4);
    melt(tube(ax, v, n, [0.05, 0.2, 0.56, 0.07, 0.28, 0.41, 0.54, 0.075, 0.6, 0.47, 0.36, 0.06]), 0.04, 0);
    melt(tube(ax, v, n, [0.14, 0.08, 0.5, 0.035, 0.38, 0.08, 0.49, 0.035, 0.6, 0.2, 0.38, 0.03]), 0.03, 0);
    if (dist() < 0.04 && v > 0.36) sink(line(ax, v, 0.06, 0.4, 0.12, 0.62, 0.02), 0.04, 0, 0.03);
    // Patches under the eyes.
    paint(max(poly(ax, v, [0.28, 0.04, 0.58, 0.1, 0.56, -0.1, 0.42, -0.08]), 0.3 - n), 8);
    // The mouth: a point under the brow, dragged open to the left.
    melt(egg(x + 0.05, v + 0.26, n - 0.26, 0.44, 0.42, 0.27), 0.08, 0);
    const mouth = poly(x, v, mutantMouth);
    if (mouth < 0.3) {
      carve(max(mouth, 0.26 - n), 0.03, 5);
      add(egg(x + 0.17, v + 0.32, n - 0.34, 0.14, 0.13, 0.09), 6);
      add(limb(x, v, n, 0.07, -0.08, 0.48, 0.03, -0.32, 0.54, 0.075, 0.03), 7);
      add(limb(x, v, n, 0.16, -0.42, 0.48, 0.07, -0.26, 0.54, 0.075, 0.03), 7);
      add(limb(x, v, n, -0.04, -0.49, 0.48, -0.03, -0.37, 0.5, 0.06, 0.03), 7);
      melt(hypot(mouth - 0.055, n - 0.52) - 0.065, 0.03, 0);
    }
  }
  return dist();
}, { step: 0.58, defaults: { eye: '#f4f2ee', pupil: '#17151a', tooth: '#f4f1eb', mouth: '#1c191e' } });

// --- Black Mage Caps: Mana Toad V2: Retired ---------------------------------------------------------
// A fat toad gaping at the sky: tongue standing up out of the mouth, eyes on the sides of its thrown-back
// head, crystals growing down its back, and an oval of bare belly in front.

// Where each crystal sits, its size and how far it is turned.
const manaToadGems = [
  [0.02, 0.44, 1.5, 0.19, 0.4], [0.3, 0.46, 1.42, 0.17, 1.1], [-0.28, 0.46, 1.42, 0.18, 0.1], [0.48, 0.56, 1.2, 0.16, 0.7], [-0.48, 0.56, 1.18, 0.16, 1.3], [0.16, 0.7, 1.36, 0.19, 0.9], [-0.16, 0.7, 1.32, 0.18, 0.3],
  [0.36, 0.78, 1.1, 0.18, 0.2], [-0.34, 0.78, 1.08, 0.17, 0.8], [0.02, 0.9, 1.08, 0.19, 1.2], [0.24, 0.96, 0.86, 0.15, 0.5], [-0.2, 0.96, 0.84, 0.15, 1.0],
].map(([a, b, c, r, t]) => [a, b, c, r, cos(t), sin(t)]);

model('5d55ecf4', 'Black Mage Caps', 'Mana Toad V2 - Retired', 'body palate tongue belly gem eye pupil', { palate: 'body', belly: 'tongue', eye: 'belly' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Body, haunches and hind feet.
  add(egg(x, y - 0.08, z - 0.36, 0.78, 0.9, 0.56), 0);
  melt(egg(x, y + 0.44, z - 0.4, 0.68, 0.56, 0.54), 0.1, 0);
  paint(max(disc(x, z - 0.42, 0.4, 0.36), y + 0.5), 3);
  melt(egg(ax - 0.74, y - 0.46, z - 0.42, 0.3, 0.42, 0.4), 0.05, 0);
  melt(egg(ax - 0.96, y - 0.1, z - 0.09, 0.15, 0.24, 0.1), 0.04, 0);
  // Thick arms with fat fingers.
  melt(tube(ax, y, z, [0.56, -0.02, 0.62, 0.2, 0.8, -0.32, 0.42, 0.2, 0.72, -0.62, 0.17, 0.15]), 0.05, 0);
  for (let i = -1; i < 2; i++) melt(limb(ax, y, z, 0.72, -0.64, 0.13, 0.73 + i * 0.17, -0.9 + 0.06 * abs(i), 0.08, 0.09, 0.075), 0.02, 0);
  // Head thrown right back, blunt at the snout, with a hollow in the roof of the mouth.
  if (z > 0.4) {
    const q = y - 0.12 + 0.1 * (z - 1.05), k = clamp(z - 1);
    melt(smax(egg(x, q - 0.1, z - 1.0, 0.66 - 0.2 * k, 0.44, 0.74), -0.24 - q, 0.08), 0.06, 0);
    if (y < 0.1) carve(egg(x, q + 0.27, z - 1.12, 0.33, 0.15, 0.36), 0.05, 1);
    // Lower jaw: one long lip that runs up to the cheeks.
    melt(tube(ax, y, z, [0, -0.72, 0.8, 0.13, 0.3, -0.62, 0.84, 0.13, 0.56, -0.34, 0.86, 0.13, 0.68, 0.02, 0.8, 0.12]), 0.07, 0);
    carve(egg(x, y + 0.36, z - 0.98, 0.4, 0.26, 0.22), 0.04, 1);
    add(egg(x, y + 0.3, z - 0.84, 0.42, 0.3, 0.14), 2);
    melt(limb(x, y, z, 0, -0.18, 0.8, 0, -0.34, 0.98, 0.16, 0.18), 0.03, 2);
    melt(limb(x, y, z, 0, -0.34, 0.98, 0, -0.38, 1.22, 0.18, 0.23), 0.03, 2);
    // Eyes on turrets, ringed by lids.
    if (ax > 0.2) {
      melt(ball(ax - 0.54, y - 0.06, z - 1.14, 0.24), 0.05, 0);
      add(ball(ax - 0.62, y + 0.04, z - 1.23, 0.15), 5);
      paint(ball(ax - 0.67, y + 0.13, z - 1.34, 0.095), 6);
      add(ring((ax - 0.54) * 0.74 - (z - 1.14) * 0.67, y + 0.02, (ax - 0.54) * 0.5 + (z - 1.14) * 0.6 - y * 0.6 - 0.14, 0.17, 0.045), 0);
    }
    if (y > 0 && hypot(x, y - 0.68, z - 1.18) - 0.75 < dist()) for (const [a, b, c, r, i, j] of manaToadGems) {
      const e = x - a, f = y - b, p = abs(e * i + f * j), g = abs(f * i - e * j), h = abs(z - c);
      if (p + g + h < r * 2 + 1.3 * dist()) add((max(p + 0.45 * g, g + 0.45 * h, h + 0.45 * p) - r) * 0.8, 4);
    }
  }
  return max(dist(), -z);
}, { name: 'Mana Toad V2: Retired', step: 0.65, defaults: { eye: '#efe4c0', pupil: '#17151a' } });

// --- Black Mage Caps: Mage Blank --------------------------------------------------------------------
// The mage's key without the hat: straight sides, crisp edges, and whatever was dropped in the resin.

model('7bc2ab4', 'Black Mage Caps', 'Mage Blank', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.02, 0.015, 1.02), 0);
  return dist();
}, { step: 0.85 });

// --- Black Mage Caps: GOBLIN ---------------------------------------------------------------------
// A goblin with his chin in both fists: a grin from ear to ear, a hook of a nose, the tongue out to one
// side, and a floppy hood that ends in a curl.

const goblinTongue = [-0.06, -0.44, 0.42, 0.16, 0.12, -0.5, 0.74, 0.16, 0.34, -0.47, 0.86, 0.12, 0.54, -0.35, 0.88, 0.03];
const goblinBrow = [0.1, 0.3, 0.6, 0.06, 0.26, 0.46, 0.56, 0.08, 0.5, 0.49, 0.44, 0.075, 0.7, 0.34, 0.3, 0.05];

model('ad3a4962', 'Black Mage Caps', 'GOBLIN', 'body hat eye mouth tongue', { hat: 'body', tongue: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x / 0.86, y / 0.86, z / 0.86, 0.6, 0.2, 0, 0.6) * 0.86, 0);
  if (dist() > 1) return dist() - 0.8;
  melt(egg(x, v - 0.04, n - 0.04, 0.92, 0.9, 0.58), 0.1, 0);
  melt(egg(x, v + 0.4, n - 0.14, 0.66, 0.44, 0.48), 0.12, 0);
  // Ears stick out from under the hood.
  if (ax > 0.5) {
    melt(limb(ax, v, n, 0.82, -0.28, 0.24, 1.14, -0.1, 0.2, 0.18, 0.05), 0.05, 0);
    carve(limb(ax, v, n, 0.88, -0.26, 0.45, 1.06, -0.14, 0.32, 0.1, 0.05), 0.05, 0);
  }
  // Hood.
  const o = disc(x, v + 0.18, 0.88, 0.82);
  add(smax(egg(x, v - 0.1, n + 0.02, 1.08, 0.98, 0.72) - 0.022 * sin(16 * hypot(x + 0.9, v + 0.1)), max(-o, -0.02 - 0.06 * x - v), 0.07), 1);
  if (x < -0.4) add(coil(x + 0.86, v - 0.08, n - 0.38 - 0.3 * (x + 0.86), 0.25, 1.5, 0.09, 0.2), 1);
  if (n > 0) {
    // Brow and eyes.
    carve(egg(ax - 0.36, v - 0.22, n - 0.66, 0.3, 0.2, 0.22), 0.08, 0);
    melt(tube(ax, v, n, goblinBrow), 0.07, 0);
    const p = (ax - 0.36) * 0.96 + (v - 0.22) * 0.28, q = (v - 0.22) * 0.96 - (ax - 0.36) * 0.28;
    add(egg(p, q, n - 0.42, 0.235, 0.165, 0.18), 2);
    // Cheeks, and the mouth between them.
    melt(egg(ax - 0.58, v + 0.02, n - 0.34, 0.21, 0.15, 0.2), 0.1, 0);
    const open = smax(max(v + 0.3 - 0.5 * x * x, -0.66 + 1.32 * x * x - v) * 0.72, ax - 0.6, 0.03);
    raise(max(abs(open - 0.055) - 0.05, ax - 0.68), 0.06, 0, 0.05);
    carve(max(open, 0.3 - n), 0.03, 3);
    melt(egg(x, v + 0.84, n - 0.36, 0.3, 0.13, 0.16), 0.06, 0);
    // Nose.
    melt(limb(x, v, n, 0, 0.2, 0.56, 0.02, -0.16, 1.02, 0.17, 0.06), 0.05, 0);
    melt(egg(ax - 0.15, v + 0.05, n - 0.66, 0.11, 0.09, 0.13), 0.04, 0);
    add(tube(x, v, n, goblinTongue), 4);
  }
  // Fists under the jaw, four fingers each.
  if (v < -0.2) {
    add(egg(ax - 0.72, v + 0.98, n - 0.2, 0.38, 0.2, 0.26), 0);
    for (let i = 0; i < 4; i++) {
      const a = 0.44 + i * 0.175;
      add(tube(ax, v, n, [a, -1.0, 0.36, 0.1, a + 0.01, -0.78, 0.56 - i * 0.05, 0.105, a + 0.02, -0.56 + 0.03 * i, 0.5 - i * 0.07, 0.09]), 0);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Black Mage Caps: Mana Toad V3 -----------------------------------------------------------------
// A toad with its snout in the air and its mouth wide open, tongue curling over the lip, a pale bib under
// the jaw and a clump of crystals growing out of the back of its head.

const toadHead = [-0.8, 1.52, -0.68, 1.64, 0.2, 1.42, 0.62, 1.1, 0.55, 0.7, 0.04, 0.8, -0.04, 0.94];
const toadTongue = [-0.12, -0.3, 0.86, 0.14, -0.14, -0.74, 0.97, 0.15, -0.16, -0.98, 1.06, 0.14, -0.17, -1.03, 1.24, 0.12];
const toadGems = [[0, 0.42, 1.56, 0.17, 0.3, 0.1], [0.24, 0.5, 1.48, 0.15, 1.1, 0.5], [-0.26, 0.5, 1.48, 0.16, 0.7, -0.5], [0.06, 0.72, 1.44, 0.17, 0.2, 0.3], [0.32, 0.74, 1.3, 0.14, 0.9, 0.7], [-0.28, 0.76, 1.32, 0.15, 1.3, -0.7], [0.0, 0.92, 1.18, 0.15, 0.5, 0.2]]
  .map(([a, b, c, r, s, t]) => [a, b, c, r, cos(s), sin(s), cos(t), sin(t)]);
const toadGem = (x, y, z, [a, b, c, r, cs, ss, ct, st]) => {
  const X = x - a, Y = y - b, W = z - c, u = X * ct - W * st, t = X * st + W * ct, p = abs(u * cs - Y * ss), q = abs(u * ss + Y * cs);
  const h = max(q, p * 0.866 + q * 0.5);
  return max(h - r * 0.86, 0.68 * h + 0.74 * abs(t) - r * 1.1);
};

model('79eb0f34', 'Black Mage Caps', 'Mana Toad V3', 'body belly crystal tongue eye pupil mouth', { belly: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(egg(x, y - 0.24, z - 0.44, 0.84, 0.8, 0.6), 0);
  if (dist() > 0.95) return dist() - 0.8;
  melt(cap(x, y, z, 0.84, 0.2, 0, 0.4), 0.1, 0);
  // Lower jaw, an open bowl with a thick lip.
  melt(egg(x, y + 0.2, z - 0.5, 0.82, 0.8, 0.46), 0.08, 0);
  // Upper jaw.
  const w = 0.27 + 0.36 * smooth(-0.8, -0.05, y);
  melt(smax(poly(y, z, toadHead) - 0.04, ax - w, 0.24) * 0.85, 0.05, 0);
  if (y < 0.3) {
    carve(egg(x, y + 0.34, z - 0.97, 0.6, 0.55, 0.2), 0.04, 6);
    const lip = disc(x, y + 0.2, 0.74, 0.76);
    if (y < 0) melt(hypot(lip, z - 0.84 - 0.1 * smooth(-0.6, 0, y)) - 0.065, 0.05, 0);
    const bib = max(z - 0.75, 0.24 + 0.55 * x * x - z, y + 0.3);
    if (bib < 0 && dist() < 0.06) { swell(0.03 * smooth(0, 0.06, -bib)); if (material() === 0) paint(-1, 1); }
    add(tube(x, y, z, toadTongue), 3);
  }
  // Legs and feet.
  melt(tube(ax, y, z, [0.76, -0.1, 0.5, 0.14, 0.88, -0.4, 0.32, 0.14, 0.72, -0.76, 0.14, 0.12]), 0.04, 0);
  if (z < 0.5 && y < -0.4) for (let i = 0; i < 3; i++) add(limb(ax, y, z, 0.7, -0.78, 0.12, 0.5 + 0.2 * i, -1.08 + 0.07 * i, 0.07, 0.08, 0.075), 0);
  add(egg(ax - 0.84, y - 0.46, z - 0.34, 0.3, 0.42, 0.34), 0);
  add(limb(ax, y, z, 0.98, 0.62, 0.12, 1.06, 0.02, 0.1, 0.12, 0.1), 0);
  // Eyes under a fold of skin.
  if (z > 0.9) {
    melt(egg(ax - 0.56, y + 0.02, z - 1.16, 0.18, 0.24, 0.2), 0.08, 0);
    melt(tube(ax, y, z, [0.42, -0.2, 1.42, 0.05, 0.58, -0.02, 1.4, 0.07, 0.68, 0.14, 1.28, 0.06]), 0.05, 0);
    add(ball(ax - 0.59, y + 0.14, z - 1.26, 0.19), 4);
    if (material() === 4) paint(ball(ax - 0.65, y + 0.28, z - 1.4, 0.125), 5);
    const clump = hypot(x, y - 0.66, z - 1.4) - 0.52;
    if (clump > 0.2) add(clump, 2);
    else for (const g of toadGems) add(toadGem(x, y, z, g), 2);
  }
  return dist();
}, { step: 0.8, defaults: { pupil: '#17151a', eye: '#f0c838', tongue: '#e03038' } });

// --- Black Mage Caps: Gateway ------------------------------------------------------------------------
// A stone archway laid on the top of a tall plain key, looking into whatever lies behind it.

const gatewayTop = 1.16;
const gatewayShape = (x, y, a, b, c) => (y > 0.06 ? disc(x, y - 0.06, a, b) : max(abs(x) - a, -c - y));

model('9dd814a0', 'Black Mage Caps', 'Gateway - Apothecary Caps Collaboration', 'body stone pane', { pane: 'stone' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.05, 0, gatewayTop), 0);
  if (z > 0.9) {
    const o = gatewayShape(x, y, 0.66, 0.66, 0.62), i = gatewayShape(x, y, 0.45, 0.46, 0.46), t = z - gatewayTop;
    // Blocks, no two quite the same height, with a joint between each pair.
    const a = atan2(x, y - 0.06), k = y > 0.06 ? a / 0.63 : 4.5 + (0.06 - y) / 0.27, f = abs(k - floor(k) - 0.5), h = 0.13 + 0.03 * sin(floor(k) * 2.4 + (x > 0 ? 1 : 0));
    const joint = (0.5 - f) * (y > 0.06 ? 0.35 : 0.27);
    add(smax(max(o, -i), max(t - h, -0.1 - t), 0.07) + 0.04 * smooth(0.032, 0, joint), 1);
    carve(max(i - 0.01, -0.05 - t), 0.01, 2);
    // The threshold.
    const c = 0.02 * (noise(x * 7 + 9, y * 9 + 9, 1, 4) - 0.5);
    add(box(x, y + 0.56, t - 0.06, 0.7, 0.125, 0.12, 0.05) + c, 1);
    sink(min(line(x, y, -0.2, -0.46, -0.14, -0.56, 0.018), line(x, y, 0.3, -0.62, 0.36, -0.52, 0.018)), 0.03, 1);
  }
  return dist();
}, { name: 'Gateway: Apothecary Caps Collaboration', step: 0.75 });

// --- BrewCaps: Regular Hands ---------------------------------------------------------------------------
// The square-headed grinner with ears and with hands: they rest on the front edge, palms down, one at
// either side of his chin.

const handsBrow = [0.17, 0.64, 0.36, 0.07, 0.36, 0.71, 0.34, 0.09, 0.58, 0.68, 0.27, 0.085, 0.75, 0.53, 0.17, 0.05];

model('abf9b965', 'BrewCaps', 'Regular Hands', 'body brow eye pupil tooth gap', { brow: 'body', eye: 'body', tooth: 'body', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.2, 1.2, 0.2, 0.16), 0);
  melt(smax(egg(x, v - 0.04, n, 0.86, 0.98, 0.42), ax - 0.84, 0.1), 0.1, 0);
  if (dist() > 0.7) return dist() - 0.5;
  // Ears.
  if (ax > 0.6) {
    const e = disc(y + 0.02 + 0.2 * (z - 0.74), z - 0.74, 0.2, 0.28);
    add(smax(e, abs(ax - 0.98) - 0.1, 0.07), 0);
    carve(max(e + 0.08, 0.99 - ax), 0.03, 0);
  }
  if (n > 0) {
    melt(egg(x, v + 0.74, n - 0.18, 0.5, 0.22, 0.26), 0.12, 0);
    melt(egg(ax - 0.6, v + 0.04, n - 0.18, 0.22, 0.24, 0.22), 0.1, 0);
    // Eyes: thick almond lids round a drilled pupil.
    carve(egg(ax - 0.36, v - 0.33, n - 0.58, 0.27, 0.17, 0.22), 0.08, 0);
    const e = max(disc(ax - 0.37, v - 0.2, 0.26, 0.27), disc(ax - 0.37, v - 0.46, 0.26, 0.27));
    add(egg(ax - 0.37, v - 0.33, n - 0.29, 0.23, 0.17, 0.17), 2);
    paint(disc(ax - 0.35, v - 0.33, 0.08), 3);
    melt(max(hypot(e + 0.01, n - 0.38 + 0.18 * (ax - 0.37)) - 0.04, e - 0.05), 0.03, 0);
    add(tube(ax, v, n, handsBrow), 1);
    // Nose.
    melt(limb(x, v, n, 0, 0.44, 0.4, 0, 0.08, 0.58, 0.07, 0.15), 0.08, 0);
    melt(egg(ax - 0.16, v - 0.05, n - 0.5, 0.12, 0.1, 0.13), 0.05, 0);
    // The grin.
    const m = v + 0.38, open = smax(max(m - 0.24 - 0.12 * x * x, -0.25 + 0.75 * x * x - m), ax - 0.6, 0.06);
    raise(abs(open - 0.055) - 0.05, 0.075, 0, 0.05);
    carve(max(open, 0.3 - n), 0.03, 5);
    const up = max(abs(every(x, 4, 0.27)) - 0.114, abs(m - 0.17 - 0.1 * x * x) - 0.08), low = max(abs(every(x, 7, 0.14)) - 0.052, abs(m + 0.12 - 0.35 * x * x) - 0.075);
    add(smax(max(min(up, low), open + 0.015), n - 0.5 + 0.25 * x * x, 0.04), 4);
    carve(tube(ax, v, n, [0.2, 0.06, 0.52, 0.025, 0.5, -0.06, 0.48, 0.03, 0.76, -0.24, 0.32, 0.025]), 0.05, 0);
  }
  // Hands.
  if (z < 0.8 && y < -0.4) {
    melt(egg(ax - 0.66, y + 0.84, z - 0.28, 0.33, 0.2, 0.15), 0.05, 0);
    for (let i = 0; i < 4; i++) {
      const a = 0.41 + i * 0.17, l = i === 0 || i === 3 ? 0.03 : 0;
      add(tube(ax, y, z, [a, -0.86, 0.4, 0.085, a + 0.01, -1.0 + l, 0.4, 0.086, a + 0.01, -1.07 + l, 0.26, 0.08]), 0);
      sink(max(disc(ax - a - 0.01, z - 0.28, 0.045, 0.05), y + 0.96), 0.02, 0);
    }
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#17151a' } });

/// --- BrewCaps: Eternity ----------------------------------------------------------------------------------
// One big hooded skull on a heap that slopes down to the front. A bony hand in a wide sleeve lies at either cheek,
// the right one lower; puffs run round the hood, and a round lump of coral sits under the chin among balls and bones.

// x, y, height, radius, material
const eternityHeap = [
  [-0.56, 0.76, 0.84, 0.18, 1], [-0.27, 0.93, 0.82, 0.13, 0], [-0.82, 0.84, 0.74, 0.15, 0], [-0.9, 0.56, 0.72, 0.12, 0], [-0.9, 0.24, 0.72, 0.14, 0], [-0.88, -0.06, 0.7, 0.14, 0],
  [-0.9, -0.36, 0.68, 0.15, 0], [-0.66, -0.42, 0.78, 0.15, 0], [-0.9, -0.66, 0.66, 0.14, 0], [-0.7, -0.68, 0.74, 0.14, 0], [-0.38, -0.82, 0.8, 0.2, 1], [-0.84, -0.92, 0.62, 0.14, 0], [-0.12, -0.94, 0.68, 0.12, 0],
  [0.92, 0.86, 0.68, 0.12, 1], [0.98, 0.42, 0.68, 0.11, 0], [0.99, 0.12, 0.66, 0.12, 0], [0.98, -0.6, 0.68, 0.13, 1], [0.8, -0.93, 0.66, 0.14, 0], [0.97, -0.84, 0.6, 0.1, 0],
];
const eternityLobes = [[-0.03, 0.97, 0.11], [0.2, 0.98, 0.13], [0.45, 0.9, 0.15], [0.67, 0.73, 0.16], [0.79, 0.49, 0.15], [0.82, 0.25, 0.12]];
const eternityGrip = [0, 1, 2, 3].flatMap((i) => [[-0.74 + 0.02 * i, 0.27 - 0.13 * i, -0.4, 0.14 - 0.12 * i], [0.9 - 0.02 * i, 0.09 - 0.13 * i, 0.56, -0.01 - 0.12 * i]])
  .map(([a, b, c, d]) => [a, b, 0.93, 0.066, (a + c) / 2, (b + d) / 2 + 0.02, 1.08, 0.06, c, d, 0.96, 0.056]);

model('991eb485', 'BrewCaps', 'Eternity', 'body bone socket coral floor', { bone: 'body', coral: 'body', floor: 'body', socket: 'floor' }, (x, y, h) => {
  const z = h + 0.08 - 0.24 * y;
  begin();
  add(smax(cap(x, y, h, 0.86, 0.1, 0, 1.4), z - 0.68, 0.08), 4);
  if (dist() > 0.7) return dist() - 0.6;
  // The sides are lumpy too, less and less towards the foot.
  if (z < 0.7 && dist() < 0.14) { swell(0.11 * smooth(0.36, 0.64, noise(x * 5 + 7, y * 5, h * 5, 6)) * smooth(0, 0.3, h)); if (h > 0.12 && z < 0.62) paint(-1, 0); }
  for (const [a, b, c, r, m] of eternityHeap) if (abs(x - a) < 0.3 && abs(y - b) < 0.3) add(ball(x - a, y - b, z - c, r), m);
  if (z > 0.45) {
    // Hood: a smooth fold round the face, and a string of puffs outside it.
    melt(egg(x - 0.13, y - 0.3, z - 0.72, 0.5, 0.62, 0.24), 0.04, 0);
    if (y > 0) for (const [a, b, r] of eternityLobes) add(ball(x - a, y - b, z - 0.88, r), 0);
    if (y > -0.35) melt(tube(x, y, z, [-0.24, -0.12, 0.9, 0.06, -0.31, 0.24, 0.98, 0.075, -0.25, 0.6, 1.0, 0.08, 0.02, 0.84, 1.0, 0.085, 0.34, 0.8, 1.0, 0.085, 0.55, 0.52, 0.98, 0.08, 0.58, 0.16, 0.92, 0.07]), 0.05, 0);
    // Sleeves, open towards us.
    for (const s of [-1, 1]) {
      const a = s < 0 ? x + 0.54 : x - 0.7, b = s < 0 ? y - 0.04 : y + 0.13, p = a * 0.97 - s * 0.24 * b, q = b * 0.97 + s * 0.24 * a, d = disc(p, q, 0.26, 0.37);
      add(smax(d, z - 1.04, 0.1), 0);
      carve(max(d + 0.1, 0.86 - z), 0.03, 4);
    }
    if (y > -0.5 && y < 0.45) for (let i = x < 0.1 ? 0 : 1; i < 8; i += 2) add(tube(x, y, z, eternityGrip[i]), 1);
    // The skull, long in the jaw and tilted a little to one side.
    if (y > -0.4 && abs(x - 0.13) < 0.55) bones(((x - 0.13) * 0.99 - (y - 0.28) * 0.08) * 1.14, (y - 0.28) * 0.99 + (x - 0.13) * 0.08, z, 0.8, 0, 0, 1.02, 1, 2, 0, 0.022);
    // Coral.
    const g = ball(x + 0.06, y + 0.5, z - 0.8, 0.3);
    add(g < 0.08 ? g + 0.05 * (noise(x * 13 + 9, y * 13 + 9, z * 13, 3) - 0.35) : g, 3);
    // Below: a curled-up body, a fan of bones, a flower in the fold of the sleeve.
    if (y < -0.2) {
      add(tube(x, y, z, [-0.34, -1.0, 0.7, 0.07, -0.58, -0.9, 0.76, 0.08, -0.62, -0.7, 0.84, 0.07]), 1);
      for (let i = 0; i < 3; i++) add(limb(x, y, z, 0.08 + 0.14 * i, -0.78, 0.82, 0.14 + 0.19 * i, -1.02, 0.68, 0.055, 0.06), 1);
      add(tube(x, y, z, [0.9, -0.42, 0.84, 0.08, 0.82, -0.7, 0.82, 0.085, 0.58, -0.8, 0.82, 0.085, 0.36, -0.64, 0.82, 0.07]), 0);
      add(ball(abs(x - 0.6) - 0.07, abs(y + 0.57) - 0.055, z - 0.8, 0.085), 1);
    } else add(min(ring(x + 0.78, y - 0.42, z - 0.86, 0.09, 0.045), ring(x + 0.62, y - 0.5, z - 0.88, 0.08, 0.045)), 1);
  }
  return dist();
}, { step: 0.65 });

// --- BrewCaps: Party Gnomes v1 ------------------------------------------------------------------------
// Three gnomes in a square-cut tree stump, seen through its glass roof. A three-cornered window with a
// branch for a sill looks out at the front.

/** A gnome at the origin, k times life size and leaning back a little: body and beard in m, then the hat. */
const partyGnome = (x, y, z, k, m, hat) => {
  const X = x / k, Y = (y * 0.85 - z * 0.53) / k, W = (z * 0.85 + y * 0.53) / k;
  if (abs(X) > 0.6 || abs(Y) > 0.6) return;
  add(egg(X, Y, W - 0.16, 0.29, 0.25, 0.28) * k, m);
  add(egg(X, Y + 0.17, W - 0.3, 0.18, 0.13, 0.2) * k, m);
  add(ball(X, Y + 0.27, W - 0.5, 0.075) * k, m);
  add(smin(limb(X, Y, W, 0, 0, 0.6, 0.03, 0.02, 0.98, 0.19, 0.03), ring(X, Y + 0.01, W - 0.58, 0.2, 0.055), 0.04) * k, hat);
};

/** Bark: long wavering ridges down the sides. u runs round the stump. */
const partyBark = (u, z, k) => sin(u * k + 4 * noise(u * 2.2 + 7, z * 1.6, 1, 5) + 1.6 * sin(z * 3 + u * 2));

model('1fa6cc48', 'BrewCaps', 'Party Gnomes v1', 'body rim floor gnome second third gap groove', { rim: 'body', floor: 'body', second: 'gnome', third: 'gnome', gap: 'body', groove: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  const d = box(x, y, z - 0.64, 0.98, 0.98, 0.76, 0.16);
  add(d, 0);
  if (d > 0.3) return d - 0.1;
  if (d > -0.1 && z < 1.32) { const b = partyBark(ax > ay ? y + 3 : x, z, 19); swell(0.024 * b); if (b < -0.25) paint(-1, 7); }
  if (z > 1.3 && max(ax, ay) > 0.78) { swell(0.01 * sin((ax > ay ? y : x) * 21)); paint(1.35 - z, 1); }
  // The room under the glass, with a plank floor.
  carve(max(rect(x, y, 0.8, 0.8, 0.1), 0.82 - z), 0.02, 0);
  if (z < 0.86 && max(ax, ay) < 0.8) { paint(-1, 2); if (abs(y - 0.16 * round(y / 0.16)) < 0.016) swell(-0.03); }
  if (z > 0.75 && max(ax, ay) < 0.84) {
    partyGnome(x + 0.34, y - 0.08, z - 0.8, 0.98, 3, 3);
    partyGnome(x - 0.3, y - 0.3, z - 0.8, 0.98, 4, 4);
    partyGnome(x - 0.26, y + 0.36, z - 0.8, 0.86, 5, 5);
  }
  if (y < -0.8) {
    const w = tri(x - 0.08, z - 0.84, 0.4);
    add(smax(abs(w) - 0.055, abs(y + 0.98) - 0.13, 0.04), 1);
    carve(max(w + 0.055, y + 0.86), 0.01, 6);
    add(tube(x, y, z, [-0.42, -1.04, 0.52, 0.08, 0.1, -1.08, 0.56, 0.075, 0.54, -1.07, 0.58, 0.08, 0.84, -1.05, 0.76, 0.085]), 1);
  }
  return dist();
}, { step: 0.7 });

// --- BrewCaps: Party Gnomes v2 ------------------------------------------------------------------------
// The same party in a real stump with spreading roots: a crooked flight of steps runs from the front
// corner up to a three-cornered door, and a round window with spokes sits on the right.

const partyWide = (z) => 0.7 + 0.31 * max(0, 1 - z / 1.35) ** 1.8;

model('86af9df2', 'BrewCaps', 'Party Gnomes v2', 'body stair window floor gnome second third hat gap', { stair: 'body', window: 'stair', floor: 'body', second: 'gnome', third: 'gnome', hat: 'gnome', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), w = partyWide(z), r = rect(x, y, w, w, 0.22 + 0.16 * clamp(z / 1.3));
  begin();
  const d = smax(r, max(z - 1.38, -z), 0.08) * 0.8;
  add(d, 0);
  if (d > 0.35) return d - 0.12;
  const u = ax > ay ? (x > 0 ? y + 3 : 9 - y) : x;
  if (d > -0.1 && r > -0.09) swell(0.017 * partyBark(u, z, 17) * smooth(1.4, 1.2, z) + 0.016 * sin(u * 22) * smooth(1.15, 1.3, z) + 0.02 * smooth(0.5, 0, z) * sin(u * 7 + 1));
  carve(max(rect(x, y, 0.61, 0.61, 0.3), 0.84 - z), 0.02, 0);
  if (max(ax, ay) < 0.63 && z > 0.78) {
    if (z < 0.88) { paint(-1, 3); if (abs(x - 0.13 * round(x / 0.13)) < 0.014) swell(-0.03); }
    partyGnome(x + 0.2, y - 0.14, z - 0.84, 0.9, 4, 7);
    partyGnome(x - 0.3, y - 0.24, z - 0.84, 0.76, 5, 7);
    partyGnome(x - 0.24, y + 0.28, z - 0.84, 0.72, 6, 7);
  }
  if (y < -0.4) {
    // Door, then nine steps down to the corner.
    const f = -partyWide(z) - 0.02, t = tri(x + 0.44, z - 1.0, 0.27);
    carve(max(t, y - f - 0.12, f - 0.2 - y), 0.02, 8);
    for (let i = 0; i < 9; i++) {
      const k = i / 8, a = lerp(-0.46, 0.76, k), b = lerp(0.84, 0.08, k), c = -partyWide(b);
      if (abs(x - a) < 0.3) add(box((x - a) * 0.9 + (z - b) * 0.3, y - c, (z - b) * 0.9 - (x - a) * 0.3, 0.068, 0.15, 0.1, 0.02), 1);
    }
  }
  if (x > 0.4) {
    // Window on the right-hand side.
    const f = partyWide(z), p = y + 0.3, q = (z - 0.84) * 1.05, e = hypot(p, q);
    const g = min(abs(e - 0.27) - 0.045, max(min(abs(p), abs(q)) - 0.03, e - 0.26));
    carve(max(e - 0.26, f - 0.12 - x), 0.02, 8);
    add(smax(g, abs(x - f - 0.04) - 0.07, 0.02), 2);
  }
  return dist();
}, { step: 0.65 });

// --- BrewCaps: BrewOgres --------------------------------------------------------------------------------
// An ogre cast in clear resin, no paint at all: a dome of a skull, brows like two arches with nothing but
// hollows under them, a drop of a nose, cauliflower ears, and a jaw as square as the key.

const ogreBrow = [0.02, -0.7, 1.02, 0.1, 0.22, -0.64, 1.2, 0.12, 0.5, -0.6, 1.22, 0.12, 0.74, -0.58, 1.02, 0.11, 0.82, -0.7, 0.68, 0.1];

model('8a020385', 'BrewCaps', 'BrewOgres', 'body jaw nose ear hollow', { jaw: 'body', nose: 'body', ear: 'body', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), q = square(x, y);
  begin();
  const dome = lerp(q, hypot(x, y), smooth(0.7, 1.3, z));
  add(smax(smax(egg(dome, 0, z - 0.52, 0.96, 0.96, 0.94), 0.5 * z - 0.86 * y - 1.08, 0.1), 0.46 - z, 0.05), 0);
  // The jaw is the key itself; the mouth is the gap above it.
  melt(cap(x, y, z, 0.95, 0.1, 0, 0.52), 0.03, 1);
  if (y < 0) {
    carve(egg(ax - 0.42, y + 0.82, z - 0.92, 0.29, 0.26, 0.24), 0.05, 4);
    melt(tube(ax, y, z, ogreBrow), 0.06, 0);
    carve(tube(ax, y, z, [0, -1.0, 0.53, 0.055, 0.5, -0.97, 0.53, 0.055, 0.8, -0.86, 0.57, 0.045]), 0.03, 1);
    melt(limb(x, y, z, 0, -0.72, 1.06, 0, -0.96, 0.72, 0.1, 0.175), 0.04, 2);
  }
  // Ears, cupped forwards.
  if (ax > 0.5) {
    const p = (ax - 0.95) * 0.8 + (y + 0.02) * 0.6, t = (ax - 0.95) * 0.6 - (y + 0.02) * 0.8, e = disc(p, z - 0.92, 0.22, 0.34);
    add(smax(e, abs(t) - 0.1, 0.08), 3);
    carve(egg(p, z - 0.94, t - 0.13, 0.13, 0.23, 0.13), 0.04, 3);
  }
  return dist();
}, { step: 0.7 });

// --- Hot Keys Project: Berserker V2 ------------------------------------------------------------------
// A fighting robot's helmet: a ridged crest down to the bridge of the nose, slit eyes, a ribbed mouth
// plate between two cheek guards, a disc on either side, all on a cast base.

const berserkCrest = [0, 0.86, 0.16, 0.78, 0.22, 0.5, 0.17, 0.0, 0, -0.24], berserkEye = [0.14, -0.06, 0.24, 0.12, 0.58, 0.24, 0.49, 0.0], berserkMouth = [0, -0.24, 0.42, -0.12, 0.36, -0.42, 0.2, -0.82, 0, -0.82];
const berserkFace = [0, 0.1, 0.16, 0.2, 0.62, 0.3, 0.56, -0.08, 0.36, -0.12, 0.0, -0.32], berserkGuard = [0.44, -0.04, 0.66, 0.12, 0.84, 0.04, 0.8, -0.38, 0.46, -0.88, 0.2, -0.86, 0.42, -0.4];
const berserkHelm = [0, 0.96, 0.4, 0.86, 0.72, 0.6, 0.86, 0.24, 0.8, 0.02, 0.58, 0.24, 0.2, 0.26, 0, 0.3];

model('30fc304e', 'Hot Keys Project', 'Berserker V2', 'body crest eye face mouth base disc panel', { crest: 'body', face: 'body', mouth: 'body', base: 'body', disc: 'body', panel: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Base, its rim wavy with cast detail.
  const c = cap(x, y, z, 0.94, 0.1, 0, 0.4);
  add(c, 5);
  if (c < 0.08 && c > -0.08 && z < 0.4) swell(0.025 * sin((ax > abs(y) ? y : x) * 15 + 1) * smooth(0.02, 0.12, z));
  // Head.
  add(smax(wedge(x, y, z, 0.8, 0.26, 1.26, 0.26, 0.16), 0.26 - z, 0.05), 0);
  // Discs over the ears.
  if (ax > 0.6) {
    const e = hypot(y - 0.02, z - 0.68);
    add(smax(e - 0.24, abs(ax - 0.9) - 0.12, 0.04), 6);
    carve(max(abs(e - 0.13) - 0.03, 0.98 - ax), 0.02, 6);
  }
  if (n > 0) {
    // Helmet in overlapping plates.
    const h = poly(ax, v, berserkHelm);
    add(smax(h, abs(n - 0.24) - 0.17 + 0.16 * ax * ax, 0.07), 0);
    sink(min(line(ax, v, 0.24, 0.42, 0.52, 0.56, 0.018), line(ax, v, 0.52, 0.56, 0.5, 0.82, 0.018), line(ax, v, 0.4, 0.3, 0.8, 0.42, 0.018)), 0.05, 0);
    if (material() === 0) paint(poly(ax, v, [0.3, 0.5, 0.52, 0.6, 0.48, 0.78, 0.26, 0.82]), 7);
    // Face plate and slit eyes.
    add(smax(poly(ax, v, berserkFace), n - 0.35 + 0.1 * ax, 0.04), 3);
    const e = poly(ax, v, berserkEye);
    carve(max(e, 0.27 - n), 0.02, 2);
    // Mouth plate in steps, with ribs below.
    const m = poly(ax, v, berserkMouth);
    add(smax(m, n - 0.4 + 0.2 * ax, 0.04), 4);
    if (m < 0) sink(min(line(ax, v, 0, -0.44, 0.3, -0.38, 0.018), line(ax, v, 0, -0.54, 0.28, -0.48, 0.018), line(ax, v, 0, -0.64, 0.24, -0.58, 0.018)), 0.05, 4);
    // Cheek guards with two vents.
    const g = poly(ax, v, berserkGuard);
    add(smax(g, n - 0.55 + 0.24 * ax, 0.05), 0);
    if (g < 0) sink(min(line(ax, v, 0.38, -0.56, 0.52, -0.66, 0.022), line(ax, v, 0.44, -0.46, 0.6, -0.56, 0.022), line(ax, v, 0.6, 0.0, 0.62, -0.32, 0.018)), 0.06, 0);
    // The crest, folded along its middle, two chevrons across it.
    const k = poly(ax, v, berserkCrest);
    add(smax(k, n - 0.6 + 0.4 * ax - 0.06 * smooth(-0.2, 0.5, v), 0.03), 1);
    if (k < 0) sink(min(line(ax, v, 0, 0.5, 0.2, 0.62, 0.018), line(ax, v, 0, 0.26, 0.2, 0.38, 0.018)), 0.05, 1);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#58d06c' } });

// --- Hot Keys Project: Specter Crosseyes XX -----------------------------------------------------------
// The hooded gas mask again, with a cross over each pane, two small horns on the hood and a zip under
// the chin.

model('9f124a29', 'Hot Keys Project', 'Specter Crosseyes XX', 'body horn mask rim lens cross ring plug can', { horn: 'body', mask: 'body', rim: 'mask', ring: 'can', plug: 'ring', can: 'mask', cross: 'plug' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.12, 0.36, 0.14), 0);
  if (n < 0.24 && dist() < 0.05) swell(0.014 * sin((abs(y) > ax ? x : y) * 17 + 2 * z));
  if (n > 0) {
    const arch = max(disc(x, v + 0.06, 0.74, 0.88), -0.86 - v);
    raise(abs(arch - 0.05) - 0.05, 0.05, 0, 0.05);
    carve(max(arch, 0.1 - n), 0.05, 0);
    // Zip.
    if (v < -0.8 && dist() < 0.05) { const w = 0.05 - ax; if (w > 0) swell(0.03 * (sin(v * 60) > 0 ? 1 : 0)); }
    // Horns.
    const h = (ax - 0.66) * 0.6 + (v - 0.68) * 0.8, k = (ax - 0.66) * 0.8 - (v - 0.68) * 0.6;
    add(limb(h, k, n, -0.02, 0, 0.4, 0.18, 0.02, 0.5, 0.125, 0.03), 1);
    // Mask.
    add(egg(x, v + 0.04, n - 0.1, 0.68, 0.84, 0.32), 2);
    melt(limb(x, v, n, 0, -0.16, 0.34, 0, -0.42, 0.42, 0.18, 0.3), 0.08, 2);
    melt(limb(ax, v, n, 0.1, -0.44, 0.42, 0.44, -0.5, 0.44, 0.2, 0.17), 0.06, 2);
    const e = disc(ax - 0.33, v - 0.22, 0.26, 0.29), t = n - 0.42 + 0.18 * (ax - 0.33);
    add(smax(e - 0.045, abs(t) - 0.09, 0.03), 3);
    carve(max(e, 0.04 - t), 0.01, 4);
    const p = (ax - 0.33) * 0.76 + (v - 0.22) * 0.65, q = (v - 0.22) * 0.76 - (ax - 0.33) * 0.65;
    add(smax(min(rect(p, q, 0.215, 0.058), rect(p, q, 0.058, 0.215)), abs(t - 0.05) - 0.05, 0.015), 5);
    // Filter.
    const f = hypot(x, v + 0.46);
    add(smax(f - 0.33, abs(n - 0.66) - 0.14, 0.05), 6);
    carve(max(f - 0.21, 0.74 - n), 0.02, 6);
    add(smax(f - 0.185, abs(n - 0.7) - 0.09, 0.03), 7);
    if (material() === 7 && n > 0.74 && min(rect(ax - 0.06, v + 0.46, 0.018, 0.09), rect(x, v + 0.36, 0.1, 0.018)) < 0) swell(-0.03);
    // Cans pointing down and out, ribbed, with a cross on the lid.
    const a = (ax - 0.7) * 0.72 - (v + 0.6) * 0.52 + (n - 0.5) * 0.46, b = (ax - 0.7) * 0.585 + (v + 0.6) * 0.81, s = (n - 0.5) * 0.888 - ((ax - 0.7) * 0.72 - (v + 0.6) * 0.52) * 0.518, r = hypot(b, s);
    add(smax(r - 0.26 - 0.03 * smooth(-0.05, 0.08, a) + 0.03 * smooth(0.035, 0.02, abs(a + 0.05)), abs(a) - 0.2, 0.04), 8);
    if (material() === 8 && a > 0.17 && (min(abs(b), abs(s)) < 0.02 || abs(r - 0.21) < 0.018)) swell(-0.025);
  }
  return dist();
}, { step: 0.6, defaults: { lens: '#c8ccd4' } });

/// --- Hot Keys Project: Diesel ---------------------------------------------------------------------------
// A snarling gorilla pilot whose face fills the sloping front down to the edge: the armoured helmet runs out to the sides
// of the key, with a tuft of hair behind its crest, a block in each far corner and a shoulder pad low on each side.

const dieselC = cos(0.44), dieselS = sin(0.44);
const DIESEL_HELMET = [-0.2, 0.94, 0.34, 0.94, 0.56, 0.82, 0.62, 0.66, 1.3, 0.62, 1.3, -0.36, 0.74, -0.36, 0.67, -0.2, 0.72, 0.12, 0.66, 0.34, 0.5, 0.45, 0.3, 0.45, 0.14, 0.37, 0.0, 0.27, -0.2, 0.27];
const DIESEL_CREST = [-0.2, 0.86, 0.17, 0.86, 0.24, 0.72, 0.21, 0.56, 0.1, 0.46, 0.02, 0.29, -0.2, 0.29];

model('9193e010', 'Hot Keys Project', 'Diesel', 'body helmet crest hair face eye tooth beard gap', { helmet: 'body', crest: 'helmet', hair: 'face', beard: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * dieselC + Z * dieselS - 0.07, n = Z * dieselC - y * dieselS;
  if (n > 0.98) return n - 0.84;
  begin();
  const c = cap(x, y, z, 0.93, 0.1, 0, 1.7);
  add(smax(c, n - 0.2, 0.06), 0);
  if (n < -0.3) return dist();
  if (dist() > 0.7) return dist() - 0.55;
  // A block in each far corner, a shoulder pad on each side, and plates that meet under the chin.
  if (v > 0.2) add(box(ax - 0.78, v - 0.86, n - 0.28, 0.18, 0.15, 0.2, 0.05), 0);
  else add(box(ax - 0.88, v + 0.58, n - 0.26, 0.12, 0.23, 0.2, 0.05), 0);
  if (v < -0.5) add(smax(poly(ax, v, [1.0, -0.6, 1.0, -1.04, 0.16, -1.04, 0.32, -0.95, 0.6, -0.88, 0.78, -0.62]), abs(n - 0.16) - 0.18, 0.05), 0);
  if (n > 0.2 && ax > 0.6) {
    if (v > 0.6) sink(rect(ax - 0.78, abs(v - 0.86) - 0.055, 0.1, 0.028, 0.02), 0.06, 8);
    else if (v < -0.38 && v > -0.8) sink(rect(ax - 0.89, abs(v + 0.56) - 0.07, 0.07, 0.028, 0.02), 0.05, 8);
  }
  if (v > 0.6) add(egg(x, v - 0.93, n - 0.36, 0.44, 0.19, 0.36) - 0.035 * sin(x * 26 + 9 * noise(x * 4, v * 6, n * 3, 2)), 3);
  if (n > 0) {
    // Face: a heavy brow in two arches, a flat broad nose, a muzzle that fills the lower half.
    add(slab(rect(x, v + 0.27, 0.8, 0.79, 0.3), n, 0, 0.42 - 0.16 * ax * ax - 0.1 * max(0, -v - 0.5), 0.12), 4);
    melt(egg(x, v + 0.5, n - 0.34, 0.5, 0.36, 0.28), 0.1, 4);
    melt(tube(ax, v, n, [0, 0.16, 0.5, 0.08, 0.16, 0.26, 0.55, 0.095, 0.36, 0.32, 0.52, 0.095, 0.62, 0.16, 0.38, 0.07]), 0.06, 4);
    const ev = v - 0.06 - 0.28 * (ax - 0.35), e = max(disc(ax - 0.35, ev, 0.19, 0.12), ev - 0.08);
    carve(max(e - 0.04, 0.42 - n), 0.04, 8);
    add(max(e, n - 0.48, 0.2 - n), 5);
    melt(tube(ax, v, n, [0, 0.08, 0.52, 0.08, 0, -0.06, 0.58, 0.11, 0.1, -0.14, 0.6, 0.12]), 0.04, 4);
    carve(egg(ax - 0.09, v + 0.19, n - 0.7, 0.055, 0.045, 0.07), 0.02, 8);
    if (material() === 4 && dist() < 0.05) {
      // Creases beside the nose, hair on the cheeks, a scar over one eye.
      if (ax < 0.5 && v < 0.0) sink(line(ax, v, 0.24, -0.12, 0.44, -0.34, 0.022), 0.05, 4);
      if (ax > 0.46 && v < -0.25) swell(0.025 * sin((ax * 0.6 - v) * 30 + 5 * noise(x * 5, v * 5, 1, 4)) * smooth(0.46, 0.6, ax));
      sink(line(x, v, -0.46, 0.36, -0.3, 0.22, 0.02), 0.05, 4);
    }
    // The snarl, a little higher on one side, with a short fang at each end.
    const mv = v + 0.54 - 0.18 * x;
    melt(smax(rect(x - 0.02, mv, 0.35, 0.18, 0.12), n - 0.68, 0.08), 0.05, 4);
    carve(max(rect(x - 0.02, mv, 0.28, 0.105, 0.05), 0.48 - n), 0.02, 8);
    add(box(every(x - 0.02, 5, 0.1), mv - 0.03, n - 0.57, 0.046, 0.06, 0.08, 0.03), 6);
    add(limb(abs(x - 0.02), mv, n, 0.2, -0.1, 0.6, 0.21, 0.03, 0.66, 0.05, 0.025), 6);
    const b = egg(x - 0.02, v + 0.9, n - 0.36, 0.2, 0.2, 0.25);
    if (b < 0.1) add(b - 0.022 * sin((x - 0.02) * 44 * (1.1 + 0.4 * (v + 0.9))), 7);
    // Helmet: thick at the rim, sloping off to the sides, with a crest that comes to a point between the eyes.
    add(smax(smax(poly(ax, v, DIESEL_HELMET), c, 0.08), n - 0.62 + 0.22 * ax * ax + 0.14 * v * v, 0.1), 1);
    if (material() === 1 && dist() < 0.05) {
      sink(min(line(ax, v, 0.3, 0.8, 0.44, 0.6, 0.02), line(ax, v, 0.44, 0.6, 0.9, 0.52, 0.02), line(ax, v, 0.82, 0.4, 0.82, 0.02, 0.02), line(ax, v, 0.82, 0.02, 0.7, -0.1, 0.02), hypot(ax - 0.84, v + 0.2) - 0.04), 0.04, 1);
    }
    raise(poly(ax, v, DIESEL_CREST), 0.07, 2);
    if (material() === 2) sink(min(rect(x, v - 0.52, 0.07, 0.018), rect(x, v - 0.45, 0.05, 0.018), rect(ax - 0.14, v - 0.77, 0.025, 0.07)), 0.04, 2);
  }
  return dist();
}, { step: 0.8, defaults: { eye: '#f03020', tooth: '#f1ede4', gap: '#1c1a1e' } });

// --- Hot Keys Project: Hannya ---------------------------------------------------------------------------
// A demon mask in a draped hood: horns at the corners, a crescent on the forehead, tusks out of a wide grin.

const hannyaC = cos(0.36), hannyaS = sin(0.36);
const HANNYA_MASK = [-0.2, 0.84, 0.4, 0.8, 0.62, 0.62, 0.68, 0.34, 0.64, 0.12, 0.74, 0.0, 0.69, -0.2, 0.54, -0.33, 0.49, -0.5, 0.31, -0.66, 0.17, -0.88, 0.08, -0.95, -0.2, -0.95];
const HANNYA_EYE = [0.1, -0.03, 0.26, 0.07, 0.45, 0.2, 0.47, 0.06, 0.38, -0.06, 0.2, -0.09];

model('8d18fd68', 'Hot Keys Project', 'Hannya', 'body mask horn emblem eye pupil mark tusk mouth', { mask: 'body', emblem: 'horn', pupil: 'eye', mark: 'emblem', tusk: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * hannyaC + Z * hannyaS - 0.12, n = Z * hannyaC - y * hannyaS;
  if (n > 1.02) return n - 0.88;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.2, 0, 1.5), n - 0.42 + 0.06 * v * v, 0.2), 0);
  if (n < -0.4) return dist();
  if (dist() > 0.75) return dist() - 0.5;
  // The hood: an opening that comes to a point under the chin, cloth hanging in folds at the sides.
  const o = hypot(ax * (1 + 0.3 * smooth(-0.1, -0.95, v)) / 0.8, v / (v > 0 ? 0.92 : 1.0)) - 1;
  if (dist() < 0.08 && ax > 0.45 && o > 0) swell(0.04 * sin(ax * 34 + 2.5 * v + 2.5 * noise(x * 2, v * 1.5, 1, 5)) * smooth(0.04, 0.2, o) * smooth(-0.72, -0.35, v) * smooth(1.0, 0.9, ax));
  if (n > 0.1 && v < -0.55) sink(max(abs(hypot(ax - 0.72, v + 0.8) - 0.12) - 0.022, ax - 0.76 - 0.6 * (v + 0.8)), 0.05, 0);
  if (n > 0) {
    melt(hypot(o * 0.7 - 0.05, n - 0.43) - 0.06, 0.2, 0);
    carve(max(o * 0.7, 0.08 - n), 0.04, 0);
  }
  if (n > 0 && o < 0.3) {
    // The mask, narrow at the chin.
    add(slab(poly(ax, v, HANNYA_MASK), n, 0, 0.6 - 0.42 * ax * ax - 0.08 * v * v, 0.16), 1);
    melt(tube(ax, v, n, [0.03, 0.16, 0.58, 0.07, 0.16, 0.24, 0.6, 0.09, 0.36, 0.38, 0.52, 0.09, 0.54, 0.4, 0.38, 0.06]), 0.06, 1);
    melt(egg(ax - 0.46, v + 0.08, n - 0.42, 0.17, 0.1, 0.12), 0.06, 1);
    melt(egg(ax - 0.34, v + 0.28, n - 0.5, 0.15, 0.11, 0.1), 0.05, 1);
    const e = poly(ax, v - 0.1, HANNYA_EYE);
    carve(max(e, 0.42 - n), 0.03, 4);
    paint(max(hypot(ax - 0.27, v - 0.1) - 0.05, e), 5);
    // Long nose, broad at the nostrils.
    melt(limb(x, v, n, 0, 0.24, 0.56, 0, -0.14, 0.72, 0.07, 0.09), 0.06, 1);
    melt(egg(ax - 0.09, v + 0.18, n - 0.66, 0.08, 0.065, 0.08), 0.03, 1);
    // Grin: lip drawn up over a row of teeth, chin thrust forward.
    melt(tube(ax, v, n, [0, -0.32, 0.64, 0.06, 0.2, -0.34, 0.6, 0.06, 0.4, -0.3, 0.46, 0.06]), 0.05, 1);
    melt(egg(x, v + 0.82, n - 0.44, 0.13, 0.12, 0.1), 0.08, 1);
    melt(tube(ax, v, n, [0, -0.67, 0.54, 0.05, 0.16, -0.64, 0.52, 0.05, 0.3, -0.54, 0.46, 0.04]), 0.04, 1);
    const m = smax(abs(v + 0.5 - 0.6 * ax * ax) - 0.085, ax - 0.33, 0.06);
    carve(max(m, 0.38 - n), 0.03, 8);
    add(box(every(x, 5, 0.105), v + 0.425 - 0.6 * ax * ax, n - 0.52 + 0.4 * ax * ax, 0.047, 0.05, 0.07, 0.025), 1);
    add(tube(ax, v, n, [0.31, -0.38, 0.58, 0.085, 0.38, -0.48, 0.68, 0.08, 0.46, -0.62, 0.7, 0.05, 0.52, -0.72, 0.68, 0.018]), 7);
    // Crescent with a stone in its lap, and a stroke under each eye.
    const c = min(max(disc(x, v - 0.52, 0.2, 0.22), -disc(x, v - 0.64, 0.115, 0.24)), poly(ax, v, [0, 0.52, 0.08, 0.44, 0.09, 0.36, 0, 0.24]));
    raise(c, 0.07, 3);
    raise(disc((ax - 0.5) * 0.9 + (v + 0.04) * 0.4, (v + 0.04) * 0.9 - (ax - 0.5) * 0.4, 0.12, 0.045), 0.03, 6);
    if (v > 0.45) sink(max(abs(hypot(ax - 0.33, v - 0.6) - 0.08) - 0.018, 0.56 - v), 0.03, 1);
  }
  const t = tube(ax, v, n, [0.56, 0.56, 0.4, 0.18, 0.66, 0.69, 0.54, 0.18, 0.74, 0.85, 0.62, 0.13, 0.74, 1.03, 0.64, 0.03]);
  add(t - (t < 0.1 ? 0.014 * sin((v + 0.5 * ax + 0.5 * n) * 30) * smooth(0.86, 0.7, v) : 0), 2);
  return dist();
}, { step: 0.6, defaults: { eye: '#7c8896', mouth: '#161417' } });

// --- Hot Keys Project: Pharaoh --------------------------------------------------------------------------
// A machine-cut pharaoh: faceted face, ribbed headcloth in the corners, four blades down each side, a jewel on the brow.

const pharaohC = cos(0.3), pharaohS = sin(0.3);
const PHARAOH_JEWEL = [-0.2, 0.96, 0.08, 0.96, 0.12, 1.04, 0.24, 1.0, 0.37, 0.78, 0.23, 0.55, -0.2, 0.55];
const PHARAOH_FACE = [-0.2, 0.42, 0.44, 0.42, 0.5, 0.16, 0.45, -0.16, 0.26, -0.46, 0.1, -0.5, -0.2, -0.5];
const PHARAOH_BEARD = [-0.2, -0.45, 0.04, -0.45, 0.13, -0.38, 0.28, -0.36, 0.31, -0.54, 0.2, -0.76, 0.14, -1.0, -0.2, -1.0];

model('b598d4a1', 'Hot Keys Project', 'Pharaoh', 'body face eye wing beard band jewel gap', { face: 'body', wing: 'body', beard: 'wing', band: 'body', jewel: 'band', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * pharaohC + Z * pharaohS - 0.11, n = Z * pharaohC - y * pharaohS;
  if (n > 1.00) return n - 0.86;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.07, 0, 1.5), n - 0.34, 0.07), 0);
  if (dist() > 0.75) return dist() - 0.45;
  if (n < 0) {
    if (y < -0.8) sink(abs(rect(x, z - 0.36, 0.72, 0.13, 0.04)) - 0.018, 0.04, 7);
    return dist();
  }
  // Headcloth: a ribbed band round each top corner, a smooth brow between them.
  const r = hypot(ax - 0.3, v - 0.26), a = atan2(v - 0.26, ax - 0.3);
  if (ax > 0.3 && v > 0.2) {
    raise(smax(abs(r - 0.56) - 0.15, 0.24 - v, 0.04), 0.1, 0);
    if (abs(r - 0.56) < 0.12) for (const q of [0.25, 0.62, 0.99, 1.36]) sink(max(abs((a - q) * 0.56) - 0.035, abs(r - 0.56) - 0.1), 0.06, 0);
  }
  raise(rect(x, v - 0.66, 0.4, 0.24, 0.05), 0.07, 0);
  // Blades, each lower at its inner end, and the lappet they hang from.
  if (ax > 0.4 && v < 0.5) {
    for (const b of [0.28, 0.03, -0.22, -0.47]) raise(max(abs(v - b - 0.5 * (ax - 0.92)) - 0.045, abs(ax - 0.76) - 0.2), 0.1, 3, 0.02);
    raise(poly(ax, v, [0.52, 0.34, 0.61, 0.28, 0.61, -0.3, 0.64, -0.66, 0.48, -0.8, 0.44, -0.56, 0.51, -0.3]), 0.12, 3);
  }
  // Panel lines along the foot.
  if (v < -0.62 && ax > 0.2) sink(min(line(ax, v, 1.0, -0.72, 0.72, -0.72, 0.022), line(ax, v, 0.72, -0.72, 0.6, -0.86, 0.022), line(ax, v, 0.6, -0.86, 0.3, -0.86, 0.022)), 0.05, 7);
  // Face: two planes meeting on the nose, straight narrow eyes in raised rims.
  add(slab(poly(ax, v, PHARAOH_FACE), n, 0.1, 0.58 - 0.14 * ax - 0.1 * abs(v), 0.05), 1);
  if (ax < 0.52) {
    const ev = v - 0.14 - 0.16 * (ax - 0.26), e = max(abs(ev) - 0.09 + 1.5 * (ax - 0.26) * (ax - 0.26), abs(ax - 0.265) - 0.175);
    raise(e - 0.045, 0.05, 1);
    sink(e, 0.05, 2, 0.01);
    paint(e, 2);
    raise(rect(x, v - 0.34, 0.075, 0.06), 0.05, 1);
    raise(max(abs(x) - 0.05 - 0.22 * clamp(0.18 - v, 0, 0.3), abs(v - 0.06) - 0.17), 0.09, 1);
    if (dist() < 0.05) sink(min(line(ax, v, 0.24, -0.05, 0.26, -0.17, 0.022), line(ax, v, 0.35, -0.04, 0.34, -0.1, 0.022)), 0.04, 1);
    raise(rect(x, v + 0.23, 0.17, 0.04, 0.02), 0.1, 1);
    raise(rect(x, v + 0.33, 0.13, 0.035, 0.02), 0.07, 1);
  }
  add(slab(poly(ax, v, PHARAOH_BEARD), n, 0, 0.74 - 0.5 * ax + 0.12 * (v + 0.4), 0.04), 4);
  if (material() === 4 && dist() < 0.04) swell(ax < 0.05 ? 0.03 : ax > 0.09 ? -0.035 * smooth(0.1, 0.5, sin((v + 0.6 * ax) * 46)) : 0);
  raise(min(line(ax, v, 0, 0.48, 0.38, 0.48, 0.06), line(ax, v, 0.38, 0.48, 0.52, 0.26, 0.06)), 0.1, 5);
  add(slab(poly(ax, v, PHARAOH_JEWEL), n, 0.2, 0.66, 0.05), 6);
  if (material() === 6) sink(min(line(ax, v, 0, 0.84, 0.09, 0.76, 0.024), line(ax, v, 0.09, 0.76, 0.18, 0.86, 0.024), line(ax, v, 0, 0.66, 0.24, 0.66, 0.022), line(ax, v, 0.18, 0.86, 0.29, 0.78, 0.022)), 0.06, 6);
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a1e' } });

/// --- Lividity: Biine ------------------------------------------------------------------------------------
// A soft round cube. A web of stretched strands with holes between them runs down its middle from the back edge
// to the foot; fat soft-serve horns, and two fingers under each eye.

// Holes in the web: place along the curve, sideways, half width, half height, tilt, sag.
const BIINE_HOLE = [
  [-0.6, -0.21, 0.12, 0.07, 0.5, 0], [-0.62, 0.11, 0.18, 0.06, -0.1, -0.7], [-0.4, 0.02, 0.27, 0.065, 0.08, -0.8], [-0.14, 0.05, 0.31, 0.105, 0.22, 0.4], [0.15, -0.04, 0.32, 0.105, -0.12, 0.6],
  [0.38, -0.21, 0.14, 0.07, -0.35, 0], [0.4, 0.15, 0.17, 0.08, 0.25, 0], [0.64, 0.02, 0.32, 0.1, 0.12, 0.5], [0.85, -0.23, 0.11, 0.055, 0.35, 0], [0.87, 0.11, 0.2, 0.065, -0.2, 0.3],
  [1.08, -0.03, 0.32, 0.07, 0.12, 0.4], [1.26, -0.19, 0.13, 0.05, 0.25, 0.2], [1.27, 0.16, 0.16, 0.05, -0.2, 0.2], [1.43, 0, 0.3, 0.05, 0, 0.3],
];
const BIINE_HORN = [0.72, 0.52, 0.9, 0.235, 0.77, 0.56, 1.08, 0.205, 0.78, 0.63, 1.27, 0.15, 0.69, 0.72, 1.43, 0.095, 0.5, 0.78, 1.5, 0.03];

model('f4d65c7a', 'Lividity', 'Biine', 'body horn gap eye spot', { horn: 'body', gap: 'body', eye: 'body', spot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.45, 0, 1.16), n - 0.48 + 0.14 * v * v, 0.42), 0);
  if (dist() > 0.35) { add(tube(ax, y, z, BIINE_HORN), 1); return dist(); }
  // The web follows the curve of the cap. Each strand is round and sags a little; the holes go deep.
  if (ax < 0.55 && dist() < 0.1) {
    const s = -(atan2(z - 0.1, -y) - 1.75) * 0.95;
    let d = 9;
    for (const [b, a, w, h, t, c] of BIINE_HOLE) if (abs(s - b) < 0.35) d = min(d, disc(x - a, s - b - t * (x - a) + c * (x - a) * (x - a), w, h));
    swell(0.055 * smooth(0.15, 0.05, d) - 0.08 * smooth(0.05, -0.01, d));
    sink(d, 0.2, 2, 0.03);
  }
  if (n > 0) {
    // Two fingers lie on each cheek, a lid and a spot above them.
    melt(limb(ax, v, n, 0.58, -0.1, 0.44, 0.68, -0.4, 0.4, 0.09, 0.13), 0.03, 0);
    melt(limb(ax, v, n, 0.82, -0.02, 0.24, 0.87, -0.3, 0.2, 0.08, 0.1), 0.05, 0);
    raise(disc(ax - 0.58, v - 0.36, 0.085, 0.13), 0.06, 3, 0.05);
    raise(disc(ax - 0.68, v - 0.1, 0.075, 0.085), 0.05, 4, 0.05);
  }
  // Horns, piped on in rings that shrink towards a curled tip.
  const h = tube(ax, y, z, BIINE_HORN), k = (z + 0.3 * ax - 0.25 * y) * 5.2;
  add(h < 0.12 ? h + 0.1 * (k - floor(k)) - 0.05 : h - 0.02, 1);
  return dist();
}, { step: 0.65 });

// --- Lividity: Gouge ------------------------------------------------------------------------------------
// A rope laid across two empty sockets, a skull's nose, suckers beside it and two long gills down the chin.

const gouge1C = cos(0.36), gouge1S = sin(0.36);

model('dda36d8b', 'Lividity', 'Gouge', 'body rope rim sucker slit socket', { rope: 'body', rim: 'body', sucker: 'body', slit: 'body', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * gouge1C + Z * gouge1S - 0.12, n = Z * gouge1C - y * gouge1S;
  if (n > 0.84) return n - 0.70;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.12, 0, 1.6), n - 0.42 + 0.06 * (x * x + v * v), 0.14), 0);
  if (dist() > 0.3) return dist() - 0.18;
  if (dist() < 0.06) swell(0.04 * noise(x * 4, y * 4, z * 4, 3));
  if (n > 0) {
    // Brow and the ridge that runs down beside the nose.
    melt(tube(ax, v, n, [0.18, 0.5, 0.36, 0.1, 0.27, 0.1, 0.4, 0.11, 0.36, -0.12, 0.36, 0.08]), 0.1, 0);
    melt(egg(x, v + 0.56, n - 0.28, 0.36, 0.48, 0.2), 0.12, 0);
    // Warty skin on the chin, a few loose folds over the cheeks.
    if (dist() < 0.06) {
      const chin = smooth(0.42, 0.3, ax) * smooth(-0.14, -0.24, v), wart = noise(x * 11, v * 11, 1, 6) - 0.5 * noise(x * 5, v * 5, 1, 2);
      swell(chin * 0.07 * smooth(0.1, 0.5, wart) + 0.02 * smooth(0.45, 0.6, ax) * smooth(0.35, 0.1, v) * sin((ax + v * 0.7) * 26 + 4 * noise(x * 2.5, v * 2.5, 1, 8)));
    }
    // Tall sockets, rimmed, looking out above and below the rope.
    const e = disc(ax - 0.38, v - 0.57, 0.21, 0.31);
    add(hypot(e - 0.02, n - 0.41) - 0.05, 2);
    carve(max(e, 0.1 - n), 0.04, 5);
    // Nose: one hole with a bone between two nostrils.
    const o = poly(ax, v, [-0.2, 0.42, 0.1, 0.42, 0.18, 0.28, 0.15, 0.06, 0.1, -0.06, -0.2, -0.06]);
    carve(max(o, 0.16 - n), 0.05, 5);
    add(limb(x, v, n, 0, 0.46, 0.4, 0, 0.2, 0.32, 0.04, 0.03), 0);
    // Gills, notched along both edges.
    const u = ((ax - 0.4) * 0.27 - (v + 0.2) * 0.963), w = (ax - 0.4) * 0.963 + (v + 0.2) * 0.27;
    const g = hypot(max(abs(u - 0.31) - 0.26, 0), w) - 0.08;
    add(max(hypot(g - 0.01, n - 0.38) - 0.045, 0.06 - u), 2);
    carve(max(g, 0.18 - n), 0.03, 4);
    if (abs(w) < 0.1 && abs(u - 0.31) < 0.34) add(box(w, every(u - 0.31, 4, 0.15), n - 0.26, 0.1, 0.03, 0.12, 0.03), 0);
    // A drop-shaped hole in each cheek.
    const tx = (ax - 0.74) * 0.9 + (v - 0.0) * 0.42, tv = (v - 0.0) * 0.9 - (ax - 0.74) * 0.42;
    const t = hypot(tx * (1 + 1.6 * smooth(-0.05, 0.24, tv)), tv < 0 ? tv : tv * 0.55) - 0.13;
    add(hypot(t - 0.015, n - 0.37) - 0.045, 2);
    carve(max(t, 0.16 - n), 0.03, 5);
    // Two suckers each side.
    for (const [a, b, r] of [[0.25, 0.23, 0.115], [0.31, 0.0, 0.115]]) {
      const p = hypot(ax - a, v - b);
      add(hypot(p - r * 0.62, n - 0.5) - r * 0.44, 3);
      if (p < r * 0.34) paint(n - 0.52, 5);
    }
  }
  // Rope, pulled tight over the brow and tucked in at the ends.
  const rv = v - 0.6 + 0.12 * x * x, rn = n - 0.5 + 0.2 * x * x, rr = hypot(rv, rn);
  add(max(rr - 0.1 - 0.03 * sin(x * 34 + 2 * atan2(rv, rn)), ax - 0.93), 1);
  return dist();
}, { step: 0.8 });

// --- Lividity: Gramps -----------------------------------------------------------------------------------
// A wrinkled old head with big ears and tired eyes, a tentacle for an upper lip slung across the open mouth.

const GRAMPS_TENTACLE = [-0.52, -0.12, 0.5, 0.1, -0.3, -0.13, 0.66, 0.15, 0.08, -0.2, 0.78, 0.155, 0.46, -0.27, 0.78, 0.135, 0.96, -0.38, 0.62, 0.095];
const GRAMPS_CUPS = [[-0.12, -0.12, 0.87, 0.1], [0.2, -0.19, 0.95, 0.1], [0.52, -0.26, 0.9, 0.09], [0.85, -0.33, 0.77, 0.085]];

model('1c90c6f7', 'Lividity', 'Gramps', 'body eye pupil pit sucker tentacle jowl', { sucker: 'body', tentacle: 'body', jowl: 'body', pit: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.14) return n - 1.00;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.32, 0, 1.3), n - 0.3, 0.3), 0);
  if (dist() > 0.95) return dist() - 0.75;
  melt(egg(x, v - 0.42, n - 0.1, 0.84, 0.62, 0.52), 0.14, 0);
  // Ears low on the sides.
  melt(smax(disc(ax - 0.92, v - 0.0, 0.18, 0.32), abs(n - 0.02) - 0.13, 0.08), 0.04, 0);
  carve(egg(ax - 0.95, v - 0.03, n - 0.18, 0.09, 0.2, 0.11), 0.03, 0);
  if (n > 0) {
    // Hanging cheeks, a soft brow, wide tired eyes in loose skin.
    melt(egg(ax - 0.6, v + 0.3, n - 0.22, 0.27, 0.42, 0.26), 0.12, 0);
    melt(tube(ax, v, n, [0.1, 0.4, 0.56, 0.08, 0.36, 0.54, 0.54, 0.09, 0.66, 0.42, 0.38, 0.08]), 0.08, 0);
    carve(egg(ax - 0.41, v - 0.3, n - 0.64, 0.22, 0.18, 0.18), 0.05, 0);
    if (dist() < 0.08) {
      const r = hypot(ax - 0.41, (v - 0.3) * 1.15), w = smooth(0.56, 0.64, v) * smooth(0.72, 0.4, ax);
      swell(0.02 * sin(r * 36) * smooth(0.24, 0.28, r) * smooth(0.46, 0.36, r) * smooth(0.4, 0.2, v) + 0.03 * w * sin((v + 0.15 * x * x) * 34 + 2 * noise(x * 3, v * 3, 1, 4)));
      if (ax > 0.56 && v < 0) swell(0.014 * sin((v * 0.5 + ax) * 26 + 3 * noise(x * 3, v * 3, 2, 5)) * smooth(0, 0.2, z));
    }
    if (v > -0.05) {
      const ev = v - 0.3 + 0.12 * (ax - 0.41), e = max(disc(ax - 0.41, ev, 0.2, 0.15), ev - 0.1);
      add(max(ball(ax - 0.41, ev, n - 0.36, 0.23), e), 1);
      paint(max(hypot(x + 0.39, v - 0.31) - 0.065, 0.3 - n), 2);
      paint(max(hypot(x - 0.39, v - 0.31) - 0.065, 0.3 - n), 2);
      melt(tube(ax, v, n, [0.19, 0.34, 0.52, 0.045, 0.41, 0.47, 0.57, 0.05, 0.64, 0.36, 0.42, 0.045]), 0.02, 0);
    }
    // Nose, mostly one big dark hole; a second hole over the right jowl.
    melt(limb(x, v, n, 0, 0.4, 0.54, 0, 0.14, 0.7, 0.08, 0.17), 0.06, 0);
    carve(max(poly(x, v, [-0.1, 0.24, 0.09, 0.26, 0.11, 0.13, 0.0, 0.0, -0.08, 0.08]) - 0.01, 0.62 - n), 0.04, 3);
    melt(hypot(hypot(x - 0.44, v - 0.0) - 0.1, n - 0.52) - 0.055, 0.05, 0);
    carve(egg(x - 0.44, v - 0.0, n - 0.6, 0.085, 0.085, 0.16), 0.03, 3);
    // Mouth: a pitted hollow between two frilled jowls that curl up at the foot.
    if (v < 0.25) {
      const m = rect(x, v + 0.62, 0.42, 0.52, 0.16);
      carve(max(m, 0.2 - n), 0.06, 3);
      if (material() === 3 && v < -0.2 && dist() < 0.05) swell(0.06 * noise(x * 9, v * 9, 1, 6) - 0.03);
      const j = tube(ax, v, n, [0.48, -0.08, 0.5, 0.09, 0.5, -0.34, 0.5, 0.1, 0.48, -0.66, 0.42, 0.09, 0.4, -0.84, 0.38, 0.08, 0.28, -0.84, 0.36, 0.06]);
      add(j - 0.025 * sin(v * 40) * smooth(-0.76, -0.64, v), 6);
    }
    // The tentacle and its suckers, two more stuck on the forehead.
    add(tube(x, v, n, GRAMPS_TENTACLE), 5);
    const cup = (a, b, c, r) => { const p = hypot(x - a, v - b); add(hypot(p - r * 0.62, n - c) - r * 0.46, 4); if (p < r * 0.38) paint(n - c - 0.03, 3); };
    if (v > 0.3) { cup(-0.62, 0.68, 0.44, 0.12); cup(0.1, 0.62, 0.63, 0.115); } else if (n > 0.45) for (const [a, b, c, r] of GRAMPS_CUPS) cup(a, b, c, r);
  }
  return dist();
}, { step: 0.8, defaults: { eye: '#f1efec', pupil: '#17151a' } });

// --- Lividity: Mute -------------------------------------------------------------------------------------
// A bald brute with a stitched scar through one empty eye, strapped into a mask with three round holes.

const MUTE_MASK = [-0.3, 0.26, 0.06, 0.24, 0.2, 0.1, 0.36, -0.04, 0.54, -0.1, 0.74, -0.02, 0.9, 0.2, 1.4, 0.56, 1.4, 0.14, 1.0, -0.1, 0.9, -0.34, 0.88, -0.54, 0.98, -0.76, 1.4, -0.94, 1.4, -1.4, 0.76, -1.4, 0.66, -1.0, 0.54, -0.93, -0.3, -0.92];

model('2862a483', 'Lividity', 'Mute', 'body mask eye scar hole socket', { mask: 'body', eye: 'body', scar: 'body', hole: 'mask', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 0.94) return n - 0.80;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.24, 0.32, 0.3), 0);
  if (n > -0.6) {
    if (n > 0) {
      // Heavy brow, round muzzle under the mask.
      melt(egg(x, v - 0.6, n - 0.18, 0.78, 0.36, 0.24), 0.16, 0);
      melt(egg(x, v + 0.36, n - 0.22, 0.56, 0.52, 0.28), 0.16, 0);
      // One eye wide open under a drooping lid, the other gone.
      carve(egg(x + 0.52, v - 0.1, n - 0.48, 0.23, 0.15, 0.2), 0.04, 0);
      add(egg(x + 0.52, v - 0.08, n - 0.25, 0.21, 0.165, 0.21), 2);
      melt(tube(ax, v, n, [0.84, 0.26, 0.14, 0.1, 0.52, 0.35, 0.34, 0.1, 0.2, 0.28, 0.42, 0.1]), 0.12, 0);
      const s = disc(x - 0.54, v - 0.12, 0.22, 0.13) + 0.06 * noise(x * 14, v * 14, 1, 5) - 0.03;
      carve(max(s, 0.08 - n), 0.03, 5);
    }
    // The scar: a lumpy strip of thread from the crown to the empty socket.
    if (v > 0.2 && abs(x - 0.2) < 0.6) {
      const u = (x + 0.12) * 0.66 - (v - 0.98) * 0.75, w = (x + 0.12) * 0.75 + (v - 0.98) * 0.66, k = noise(x * 13, v * 13, n * 13, 3);
      raise(max(abs(w) - 0.115 - 0.03 * sin(u * 26) * sign(w), abs(u - 0.4) - 0.6), 0.03 + 0.07 * k, 3);
      if (material() === 3 && dist() < 0.04) swell(-0.03 * smooth(0.4, 0.9, sin(u * 26 + w * 12)));
    }
    if (n > 0 && v < 0.05) raise(disc(x - 0.6, v + 0.04, 0.12, 0.07), 0.05, 3);
    raise(poly(ax, v, MUTE_MASK) + 0.02, 0.09 - 0.05 * smooth(-0.8, -1.0, v), 1, 0.07);
    if (n > 0) for (const [a, b] of [[0, -0.36], [0.16, -0.57]]) sink(disc(ax - a, v - b, 0.085, 0.075), 0.12, 4, 0.02);
  }
  // The front of the skirt is cut back a little between the lower straps.
  if (y < -0.7) carve(max(ax - 0.6 - 0.4 * (0.3 - z), z - 0.26, y + 0.95 - 0.04 * z), 0.03, 0);
  return dist();
}, { step: 0.7 });

// --- Lividity: Parasyte ---------------------------------------------------------------------------------
// A keycap opened like a tin: the lid rolled up at the back, a small skull inside with two teeth and its tongue out.

model('61703ed8', 'Lividity', 'Parasyte', 'body skull cross tooth tongue pit', { skull: 'body', cross: 'body', tongue: 'body', pit: 'skull' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.04;
  begin();
  add(cap(x, y, z, 0.74, 0.1, 0, 1.14), 0);
  if (z > 0.6) {
    // The tray and the skull lying in it.
    carve(max(rect(x, w + 0.03, 0.62, 0.61, 0.1), 0.84 - z), 0.05, 1);
    if (ax < 0.7 && abs(w) < 0.7) {
      melt(egg(x, w, z - 0.8, 0.55, 0.6, 0.24), 0.05, 1);
      melt(egg(x, w - 0.12, z - 0.98, 0.1, 0.17, 0.09), 0.06, 1);
      carve(egg(ax - 0.28, w - 0.2, z - 1.02, 0.17, 0.16, 0.22), 0.02, 5);
      carve(egg(ax - 0.07, w - 0.03, z - 1.08, 0.045, 0.06, 0.07), 0.015, 5);
      carve(egg(ax - 0.42, w + 0.16, z - 0.96, 0.08, 0.12, 0.11), 0.03, 5);
      carve(egg(x, w + 0.38, z - 1.0, 0.36, 0.19, 0.24), 0.02, 5);
      // Two long front teeth leaning up, the tongue over the rim.
      add(smax(rect(ax - 0.13, w + 0.16 + 0.3 * (z - 1.05), 0.075 + 0.25 * clamp(-0.1 - w, -0.1, 0.16), 0.13, 0.07), abs(z - 1.06) - 0.1, 0.06), 3);
      const t = (x - 0.08) * 0.94 + (w + 0.55) * 0.34, u = (w + 0.55) * 0.94 - (x - 0.08) * 0.34;
      add(egg(t, u, z - 1.1, 0.21, 0.135, 0.13), 4);
      if (material() === 4) sink(line(t, u, -0.06, 0.02, 0.14, 0.03, 0.02), 0.05, 4);
    }
    // The lid, a roll as wide as the cap with the coil showing at its ends.
    const ry = y - 0.6, rz = z - 1.25, rr = hypot(ry, rz);
    add(smax(rr - 0.2, ax - 0.76, 0.03), 0);
    add(smax(rect(y - 0.7, z - 1.06, 0.1, 0.2, 0.05), ax - 0.7, 0.04), 0);
    if (ax > 0.7 && rr < 0.21) sink(abs(rr - 0.1 - 0.035 * atan2(rz, ry) / PI) - 0.022, 0.07, 5);
    // A crooked cross on the front of the roll.
    if (rr < 0.4 && x < 0.1) {
      const p = 0.21 * atan2(rz, -ry) - 0.2, q = x + 0.34;
      raise(min(line(q, p, -0.16, -0.13, 0.18, 0.15, 0.055), line(q, p, -0.13, 0.15, 0.13, -0.18, 0.055)), 0.07, 2, 0.04);
    }
  }
  return dist();
}, { step: 0.7, defaults: { tooth: '#f1efec' } });

// --- trmk: Osas -----------------------------------------------------------------------------------------
// A long-nosed mask of a face under bands of hair, in a beard of thick locks. The eyes run down like tears.

const OSAS_FACE = [-0.3, 0.8, 0.4, 0.79, 0.7, 0.68, 0.86, 0.44, 0.83, 0.12, 0.66, -0.16, 0.5, -0.38, 0.43, -0.64, 0.27, -0.82, -0.3, -0.86];
const OSAS_EYE = [-0.14, 0.07, 0.1, 0.08, 0.13, 0.02, 0.07, -0.02, 0.04, -0.13, -0.05, -0.13, -0.04, -0.03, -0.13, 0.0];

model('341acd91', 'trmk', 'Osas', 'body beard face eye lip tuft', { beard: 'body', face: 'body', eye: 'face', lip: 'face', tuft: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 0.90) return n - 0.76;
  begin();
  add(wedge(x, y, z, 0.95, 0.16, 1.34, 0.4, 0.2), v > 0.12 + 0.06 * sin(ax * 9) ? 0 : 1);
  const f = poly(ax, v, OSAS_FACE);
  if (dist() < 0.1 && (n < 0 || f > 0)) {
    if (material()) {
      // Locks: fat drops hanging in staggered rows.
      const side = ax > 0.86 && n < 0.2 ? y : x + 0.12 * v * sign(x), u = side / 0.19, i = round(u), q = v / 0.34 + 0.9 * noise(i * 3.7, 1, 1, 4), fw = q - round(q), fu = u - i + 0.12 * sin(q * 5);
      swell((0.09 * (1 - min(1, hypot(fu * 1.85, fw * 1.6))) - 0.03) * smooth(-0.05, 0.2, z));
    } else swell(0.028 * sin((n > 0.1 ? f : 0.3 + 0.8 * (1.4 - z)) * 42 + 1.5 * sin(x * 3)));
  }
  if (n > 0) {
    carve(max(f - 0.02, 0.24 - n), 0.04, 2);
    add(smax(f + 0.02, n - 0.5 + 0.22 * ax * ax + 0.06 * v * v, 0.14), 2);
    if (f < 0.1) {
      melt(tube(ax, v, n, [0.06, 0.3, 0.5, 0.07, 0.36, 0.34, 0.48, 0.07, 0.62, 0.24, 0.38, 0.06]), 0.09, 2);
      carve(egg(ax - 0.36, v - 0.12, n - 0.62, 0.22, 0.16, 0.16), 0.08, 2);
      sink(poly(ax - 0.37, v - 0.15, OSAS_EYE), 0.09, 3);
      // Nose from hairline to lip, muzzle, two flat lips, chin.
      melt(tube(x, v, n, [0, 0.66, 0.42, 0.05, 0, 0.3, 0.54, 0.065, 0, -0.1, 0.62, 0.1]), 0.06, 2);
      melt(egg(ax - 0.1, v + 0.12, n - 0.58, 0.08, 0.065, 0.08), 0.04, 2);
      melt(egg(x, v + 0.42, n - 0.4, 0.34, 0.24, 0.14), 0.1, 2);
      add(tube(ax, v, n, [0, -0.3, 0.54, 0.055, 0.12, -0.31, 0.53, 0.05, 0.26, -0.37, 0.44, 0.025]), 4);
      add(tube(ax, v, n, [0, -0.44, 0.54, 0.06, 0.12, -0.44, 0.52, 0.055, 0.22, -0.4, 0.45, 0.025]), 4);
      melt(egg(x, v + 0.65, n - 0.4, 0.22, 0.14, 0.12), 0.08, 2);
      add(tube(x, v, n, [0, -0.6, 0.52, 0.075, 0, -0.72, 0.56, 0.07, 0.01, -0.84, 0.54, 0.025]), 5);
    }
  }
  return dist();
}, { step: 0.65 });

// --- trmk: Kapybara -------------------------------------------------------------------------------------
// A capybara as square as a key, nose in the air, eyes far out on the corners, paws folded on its belly.

model('25e1cc07', 'trmk', 'Kapybara', 'body snout eye ear belly paw nostril', { snout: 'body', ear: 'body', belly: 'body', paw: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.16) return n - 1.02;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.26, 0, 1.3), n - 0.44 + 0.06 * v * v, 0.34), 0);
  if (dist() > 0.85) return dist() - 0.6;
  melt(egg(x, v - 0.16, n - 0.3, 0.66, 0.66, 0.36), 0.16, 0);
  if (dist() < 0.08) {
    // Fur combed outwards from the nose.
    const a = atan2(x, v - 0.2), r = hypot(x, v - 0.2);
    swell(0.034 * (noise(a * 26 + 90, r * 6 - n * 4, 1, 6) - 0.5) * smooth(0.4, 0.6, r) * smooth(0, 0.2, z));
  }
  if (n > 0) melt(egg(x, v + 0.54, n - 0.4, 0.4, 0.3, 0.2), 0.1, 0);
  paint(max(disc(x, v + 0.56, 0.38, 0.36), 0.05 - n), 4);
  // Ears at the back corners.
  add(smax(disc(ax - 0.9, v - 0.68, 0.17, 0.19), abs(n + 0.04) - 0.1, 0.08), 3);
  carve(egg(ax - 0.89, v - 0.67, n - 0.08, 0.1, 0.12, 0.09), 0.03, 3);
  if (n > -0.2) {
    melt(tube(ax, v, n, [0.6, 0.6, 0.18, 0.12, 0.84, 0.44, 0.06, 0.1]), 0.06, 0);
    add(ball(ax - 0.76, v - 0.42, n - 0.2, 0.17), 2);
    // Arms along the foot, paws nearly meeting.
    melt(tube(ax, v, n, [0.92, -0.36, 0.06, 0.17, 0.8, -0.68, 0.28, 0.18, 0.5, -0.76, 0.42, 0.15]), 0.04, 0);
    add(egg(ax - 0.35, v + 0.72, n - 0.48, 0.28, 0.15, 0.13), 5);
    if (material() === 5 && ax < 0.42) for (const b of [-0.78, -0.72, -0.66]) sink(line(ax, v, 0.1, b, 0.32, b, 0.016), 0.04, 5);
    // The muzzle: a tall blunt block, nostrils at the top, split below.
    if (n > 0.2) {
      const t = smooth(-0.3, 0.6, v);
      add(smax(rect(x, v - 0.24, 0.4 + 0.07 * t, 0.53, 0.24), n - 0.94 + 0.2 * x * x + 0.2 * (v - 0.3) * (v - 0.3), 0.2), 1);
      if (material() === 1) {
        carve(limb(x, v, n, 0, 0.24, 0.98, 0, -0.12, 0.92, 0.03, 0.045), 0.04, 1);
        carve(tube(ax, v, n, [0, -0.15, 0.86, 0.035, 0.18, -0.19, 0.83, 0.035, 0.36, -0.08, 0.7, 0.025]), 0.02, 6);
        carve(egg((ax - 0.25) * 0.9 + (v - 0.52) * 0.3, (v - 0.52) * 0.9 - (ax - 0.25) * 0.3, n - 0.92, 0.085, 0.055, 0.1), 0.02, 6);
      }
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a', nostril: '#2a2024' } });

// --- Gothcaps: Hellblank ----------------------------------------------------------------------------------------------------------------------------------
// A plain key with a lightly scooped top, cast in one, two or three layers.

model('e1a7e62f', 'Gothcaps', 'Hellblank', 'body top band', { top: 'body', band: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0.05, 1.12), 0);
  paint(0.72 - z, 1);
  paint(max(0.54 - z, z - 0.72), 2);
  return dist();
}, { step: 0.85 });

// --- Gothcaps: Hellbound Mason ----------------------------------------------------------------------------------------------------------------------------
// A pentacle drowned in the key, and over it the eye in its triangle standing up in clear resin.

const hellboundStar = [0, 1, 2, 3, 4].map((i) => { const a = PI / 2 + (i * 4 * PI) / 5; return [0.5 * cos(a), 0.5 * sin(a)]; });

model('4eee8315', 'Gothcaps', 'Hellbound Mason', 'body top seal glass', { top: 'body', glass: 'top' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0, 1.12), 0);
  if (z > 0.55) {
    const ax = abs(x), w = y - 0.02;
    paint(max(rect(x, w, 0.8, 0.8, 0.12), 0.72 - z), 1);
    // The thick clear walls bend the ring into a sliver on the right and one in front.
    if (x > 0.68) paint(max(abs(disc(y - 0.04, z - 0.86, 0.44, 0.13)) - 0.03, z - 1.0), 2);
    if (z > 0.98) {
      const p = w - 0.05;
      let d = abs(hypot(x, p) - 0.54) - 0.055;
      for (let i = 0; i < 5; i++) { const [a, b] = hellboundStar[i], [c, e] = hellboundStar[(i + 1) % 5]; d = min(d, line(x, p, a, b, c, e, 0.05)); }
      paint(d, 2);
      const tri = max(ax * 0.904 + (w - 0.66) * 0.427, -0.6 - w);
      const lens = max(hypot(x, w + 0.42) - 0.46, hypot(x, w - 0.12) - 0.46);
      const iris = max(abs(disc(x, w + 0.12, 0.14, 0.11)) - 0.035, lens);
      const lid = max(abs(hypot(x, w - 0.12) - 0.56) - 0.03, tri, w + 0.1);
      const seal = min(abs(tri + 0.055) - 0.055, max(abs(lens) - 0.045, tri), iris, lid);
      swell(0.06 * smooth(0.025, -0.025, seal));
      paint(seal, 3);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Gothcaps: Sunken Lucifer -----------------------------------------------------------------------------------------------------------------------------
// The sigil of Lucifer cast flat into the key, under a thick lid of clear resin.

const sunkenluciferSide = [-0.54, 0.6, 0, -0.18, 0.18, -0.41, 0.28, -0.47, 0.41, -0.44, 0.48, -0.32];

model('8ffcc585', 'Gothcaps', 'Sunken Lucifer', 'body top seal', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0.02, 1.12), 0);
  if (z > 0.55) {
    const w = y - 0.02, r = 0.042;
    paint(max(rect(x, w, 0.8, 0.8, 0.12), 0.74 - z), 1);
    // The tips show again through the walls of the lid.
    if (y < -0.7) paint(max(abs(x) * 1.2 + (0.84 - z) - 0.09, z - 0.92, 0.78 - z), 2);
    if (x > 0.7) paint(max(abs(y - 0.55) * 0.7 + abs(z - 0.88) - 0.07), 2);
    if (z > 1.0) {
      const u = x / 0.93, q = w / 0.93;
      let d = min(line(u, q, -0.54, 0.6, 0.54, 0.6, r), line(u, q, -0.54, 0.6, 0.36, 0.0, r), line(u, q, 0.54, 0.6, -0.36, 0.0, r));
      // The sides of the triangle cross, carry on down and curl up at the ends.
      for (let i = 0; i < 10; i += 2) d = min(d, line(u, q, sunkenluciferSide[i], sunkenluciferSide[i + 1], sunkenluciferSide[i + 2], sunkenluciferSide[i + 3], r), line(-u, q, sunkenluciferSide[i], sunkenluciferSide[i + 1], sunkenluciferSide[i + 2], sunkenluciferSide[i + 3], r));
      d = min(d, line(abs(u), q, 0.27, -0.23, 0, -0.63, r));
      raise(d, 0.015, 2, 0.01);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Sunken Ankh --------------------------------------------------------------------------------------------------------------------------------
// An ankh cast flat into the key under clear resin; its foot shows a second time through the front.

model('42e0a779', 'Gothcaps', 'Sunken Ankh', 'body top seal', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0.02, 1.12), 0);
  if (z > 0.55) {
    const ax = abs(x) / 0.94, w = (y + 0.02) / 0.94;
    paint(max(rect(x, y - 0.02, 0.8, 0.8, 0.12), 0.74 - z), 1);
    if (y < -0.7) paint(max(ax - 0.12, abs(z - 0.88) - 0.05), 2);
    if (z > 1.0) {
      const u = w - 0.14;
      // The loop comes to a point where it meets the arms.
      const loop = abs(u < 0.27 ? max(ax * 0.86 - max(u, 0) * 0.62 - 0.02, -u) : hypot(ax, u - 0.33) - 0.21) - 0.05;
      const arms = max(abs(w - 0.1) - 0.045 - 0.05 * ax, ax - 0.42), foot = max(ax - 0.045 - 0.07 * max(0, 0.1 - w), w - 0.12, -0.62 - w);
      raise(min(loop, arms, foot), 0.015, 2, 0.01);
    }
  }
  return dist();
}, { step: 0.75 });

// --- KeyKollectiv: Snackeys Fruit Reboot ------------------------------------------------------------------------------------------------------------------
// A slice of fruit: rind all round, a flat pane of pale flesh let into the scooped top and the seeds hanging in it.

model('c7550059', 'KeyKollectiv', 'Snackeys Fruit Reboot', 'body flesh', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.09, 0.07, 1.14), 0);
  if (z > 0.95) paint(rect(x, y - 0.04, 0.58, 0.58, 0.13), 1);
  return dist();
}, { step: 0.85 });

// --- WildKeyCaps: the Randals -----------------------------------------------------------------------------------------------------------------------------
// One man in four versions: a broad face looking out of the open jaws of a wolf pelt, with the wolf's teeth across the forehead and a
// thick lock of hair down each side, tied with two bands. Materials 0–5: pelt, wolf's nose, wolf's eyes, teeth, hair, bands.

const randalLock = [0.54, 0.44, 0.38, 0.15, 0.76, 0.2, 0.4, 0.19, 0.82, -0.12, 0.38, 0.17, 0.75, -0.5, 0.34, 0.16, 0.56, -0.9, 0.26, 0.13];

const randalPelt = (x, ax, y, z, v, n) => {
  begin();
  add(wedge(x, y, z, 0.92, 0.05, 1.32, 0.2, 0.08), 0);
  if (dist() > 1.15) { swell(0.95); return true; }
  if (n > -0.35) {
    melt(egg(x, v - 0.72, n - 0.22, 0.86, 0.42, 0.4), 0.14, 0);
    if (ax > 0.25) melt(tube(ax, v, n, [0.66, 0.66, 0.4, 0.17, 0.85, 0.3, 0.26, 0.14, 0.88, -0.3, 0.14, 0.11]), 0.12, 0);
    // The snout: a broad bridge and two hanging lips.
    if (v > 0.05) {
      melt(limb(x, v, n, 0, 1.0, 0.4, 0, 0.78, 0.8, 0.28, 0.21), 0.1, 0);
      melt(egg(ax - 0.24, v - 0.66, n - 0.78, 0.28, 0.15, 0.2), 0.05, 0);
      melt(limb(ax, v, n, 0.44, 0.62, 0.66, 0.66, 0.46, 0.46, 0.13, 0.12), 0.08, 0);
      melt(limb(ax, v, n, 0.3, 1.1, 0.5, 0.72, 1.0, 0.36, 0.1, 0.09), 0.07, 0);
    }
  }
  // Fur combed back from the face.
  if (dist() < 0.05) swell(0.014 * sin((n > 0.24 ? atan2(v - 0.3, x) * 18 : (ax > 0.83 ? v * 19 + n * 7 : x * 19)) + 5 * noise(x * 1.8, v * 1.8, n * 1.8, 5)));
  if (n > 0) {
    if (v > 0.25) {
      add(egg(ax - 0.52, v - 0.93, n - 0.55, 0.14, 0.095, 0.11), 2);
      carve(limb(x, v, n, 0, 0.8, 1.03, 0, 0.58, 1.0, 0.03), 0.04, 0);
      add(egg(x, v - 0.86, n - 0.97, 0.28, 0.145, 0.15), 1);
      carve(egg(ax - 0.14, v - 0.83, n - 1.11, 0.07, 0.06, 0.09), 0.03, 1);
    }
    // Hair, in ropes, and the two bands.
    if (ax > 0.15) {
      const lock = tube(ax, v, n, randalLock);
      add(lock - 0.018 * sin((ax * 0.9 + v * 0.35) * 42), 4);
      const b = v + 0.03 + 0.12 * (ax - 0.7);
      add(smax(lock - 0.05, abs(abs(b) - 0.085) - 0.05, 0.03), 5);
    }
  }
};

/** The man is a little larger than life in the jaws: these stretch him about his brow. */
const randalV = (v) => (v - 0.3) / 1.12 + 0.3, randalN = (n) => (n - 0.2) / 1.12 + 0.2;

/** The wolf's teeth, drawn last: four small ones between two fangs. */
const randalTeeth = (x, ax, v, n) => {
  if (v < -0.05) return;
  add(limb(every(x, 4, 0.12), v, n, 0, 0.54, 0.84, 0, 0.43, 0.86, 0.062, 0.05), 3);
  add(limb(ax, v, n, 0.3, 0.54, 0.84, 0.27, 0.27, 0.87, 0.08, 0.02), 3);
};

/** Forehead, cheeks, nose and eyes. scowl pulls the brows down in the middle. */
const randalFace = (x, ax, v, n, scowl) => {
  if (v < -0.65) return;
  add(egg(x, v - 0.06, n - 0.24, 0.56, 0.52, 0.4), 6);
  melt(limb(ax, v, n, 0.1, 0.3 - scowl, 0.66, 0.46, 0.32, 0.46, 0.08, 0.07), 0.07, 6);
  carve(egg(ax - 0.3, v - 0.1, n - 0.7, 0.17, 0.11, 0.13), 0.06, 6);
  add(egg(ax - 0.3, v - 0.1, n - 0.54, 0.13, 0.082, 0.08), 7);
  melt(egg(ax - 0.38, v + 0.06, n - 0.5, 0.16, 0.1, 0.12), 0.07, 6);
  melt(limb(x, v, n, 0, 0.24, 0.66, 0, -0.04, 0.82, 0.07, 0.1), 0.06, 6);
  melt(egg(ax - 0.1, v + 0.06, n - 0.76, 0.075, 0.06, 0.07), 0.03, 6);
};

/** The closed mouth and full beard of the first two versions: hanging moustache, curled chin. */
const randalBeard = (x, ax, v, n, curl) => {
  if (v > 0.3) return;
  let d = smin(egg(x, v + 0.46, n - 0.28, 0.62, 0.44, 0.38), limb(ax, v, n, 0.3, -0.5, 0.5, 0.42, -0.8, 0.36, 0.2, 0.12), 0.1);
  if (d < 0.06) d -= 0.024 * sin((ax + v * 0.42) * 30);
  add(d, 8);
  // The moustache sweeps down round the corners of the mouth.
  add(tube(ax, v, n, [0.06, -0.14, 0.74, 0.1, 0.24, -0.17, 0.7, 0.13, 0.42, -0.32, 0.58, 0.11, 0.48, -0.5, 0.48, 0.07]) - 0.014 * sin((ax * 0.5 + v) * 46), 8);
  // Lower lip and the lock rolled up under it.
  add(egg(x, v + 0.5, n - 0.6, 0.31, 0.23, 0.2), 8);
  if (dist() < 0.08 && material() === 8) {
    const r = hypot(x * 0.9, v + 0.52);
    carve(max(abs(r - 0.15) - 0.018, 0.55 - n), 0.05, 8);
    if (curl) carve(max(abs(r - 0.055) - 0.012, 0.62 - n), 0.03, 8);
    carve(tube(ax, v, n, [0, -0.29, 0.8, 0.028, 0.17, -0.32, 0.77, 0.026, 0.29, -0.43, 0.68, 0.02]), 0.03, 9);
  }
};

// --- WildKeyCaps: RANDAL V2 -------------------------------------------------------------------------------------------------------------------------------
// The grave one: heavy moustache, lips shut, the beard in broad smooth locks.

model('7a520212', 'WildKeyCaps', 'RANDAL V2', 'body nose beast fang hair band skin eye beard lip', { beard: 'hair', beast: 'eye', lip: 'beard' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (randalPelt(x, ax, y, z, v, n)) return dist();
  if (n > 0) { randalFace(x / 1.12, ax / 1.12, randalV(v), randalN(n), 0.1); randalBeard(x / 1.12, ax / 1.12, randalV(v), randalN(n), false); randalTeeth(x, ax, v, n); }
  return dist();
}, { step: 0.6, defaults: { fang: '#f4f0ea', eye: '#1c181c' } });

// --- WildKeyCaps: RANDAL RAGE -----------------------------------------------------------------------------------------------------------------------------
// The same man roaring through clenched teeth, his beard spread out like a fan.

model('b77854d1', 'WildKeyCaps', 'RANDAL RAGE', 'body nose beast fang hair band skin eye beard teeth lip', { beard: 'hair', beast: 'eye', lip: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (randalPelt(x, ax, y, z, v, n)) return dist();
  if (n > 0) {
    const X = x / 1.12, A = ax / 1.12, V = randalV(v), N = randalN(n);
    randalFace(X, A, V, N, 0.16);
    add(egg(X, V + 0.52, N - 0.26, 0.6, 0.42, 0.38), 8);
    if (dist() < 0.08 && material() === 8 && V < -0.5) swell(0.03 * abs(sin(atan2(X, V + 0.42) * 6)));
    // Moustache, lifted in the middle by the snarl and falling past the mouth.
    add(tube(A, V, N, [0.04, -0.12, 0.74, 0.09, 0.26, -0.16, 0.7, 0.12, 0.5, -0.34, 0.54, 0.12, 0.52, -0.6, 0.42, 0.1]) - 0.014 * sin((A * 0.6 + V) * 44), 8);
    carve(box(X, V + 0.36, N - 0.78, 0.38, 0.15, 0.14, 0.08), 0.04, 8);
    add(box(X, V + 0.33, N - 0.57, 0.35, 0.12, 0.13, 0.05), 9);
    if (material() === 9) carve(min(max(abs(V + 0.335) - 0.014, 0.6 - N), max(abs(abs(every(X, 6, 0.12)) - 0.06) - 0.011, 0.62 - N)), 0.02, 9);
    add(tube(A, V, N, [0, -0.5, 0.7, 0.065, 0.28, -0.5, 0.65, 0.065, 0.4, -0.43, 0.56, 0.045]), 10);
    randalTeeth(x, ax, v, n);
  }
  return dist();
}, { step: 0.6, defaults: { fang: '#f4f0ea', teeth: '#f0ece4', eye: '#1c181c' } });

// --- WildKeyCaps: RANADAL ---------------------------------------------------------------------------------------------------------------------------------
// What is left of him: a clean skull in the same pelt, with the hair and its bands still hanging beside it.

model('25247e7c', 'WildKeyCaps', 'RANADAL', 'body nose beast fang hair band skull socket', { fang: 'skull', beast: 'band' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (randalPelt(x, ax, y, z, v, n)) return dist();
  if (n > 0) {
    const X = x / 1.12, A = ax / 1.12, V = randalV(v), N = randalN(n);
    add(egg(X, V - 0.12, N - 0.28, 0.58, 0.52, 0.42), 6);
    melt(limb(A, V, N, 0.12, 0.24, 0.68, 0.46, 0.22, 0.5, 0.07, 0.07), 0.06, 6);
    melt(limb(A, V, N, 0.24, -0.14, 0.6, 0.5, -0.06, 0.42, 0.09, 0.09), 0.06, 6);
    melt(box(X, V + 0.36, N - 0.36, 0.33, 0.24, 0.3, 0.14), 0.1, 6);
    melt(limb(A, V, N, 0.24, -0.76, 0.42, 0.42, -0.38, 0.34, 0.14, 0.1), 0.08, 6);
    melt(egg(X, V + 0.74, N - 0.46, 0.27, 0.13, 0.2), 0.08, 6);
    // Sockets, nose and the hollows of the cheeks.
    carve(egg(A - 0.27, V - 0.06, N - 0.72, 0.175, 0.145, 0.24), 0.04, 7);
    carve(down(poly(A, V, [0, 0.04, 0.06, -0.02, 0.11, -0.18, 0.04, -0.2, 0, -0.15]), N, 0.54), 0.03, 7);
    carve(egg(A - 0.43, V + 0.34, N - 0.52, 0.07, 0.13, 0.14), 0.04, 7);
    // Clenched teeth, two rows.
    add(box(X, V + 0.42, N - 0.56, 0.27, 0.13, 0.12, 0.06), 6);
    if (dist() < 0.08) carve(min(max(abs(V + 0.42) - 0.014, A - 0.3, 0.54 - N), max(abs(abs(every(X, 6, 0.092)) - 0.046) - 0.009, abs(V + 0.42) - 0.12, 0.58 - N)), 0.02, 7);
    randalTeeth(x, ax, v, n);
  }
  return dist();
}, { step: 0.6, defaults: { socket: '#a8a4a4' } });

// --- WildKeyCaps: RANDAL V1 -------------------------------------------------------------------------------------------------------------------------------
// The first: a sad old man, his chin beard rolled into a tight curl.

model('e35b53a8', 'WildKeyCaps', 'RANDAL V1', 'body nose beast fang hair band skin eye beard lip', { beard: 'hair', beast: 'eye', lip: 'beard' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (randalPelt(x, ax, y, z, v, n)) return dist();
  if (n > 0) { randalFace(x / 1.12, ax / 1.12, randalV(v), randalN(n), -0.02); randalBeard(x / 1.12, ax / 1.12, randalV(v), randalN(n), true); randalTeeth(x, ax, v, n); }
  return dist();
}, { step: 0.6, defaults: { fang: '#f4f0ea', eye: '#1c181c' } });

// --- trmk: Rob & Max --------------------------------------------------------------------------------------------------------------------------------------
// Rob in swimming goggles, wearing Max as a hat: Max has a round nose like a pipe and an eye bulging out at each side.

model('7d583350', 'trmk', 'Rob & Max', 'body hat snout ball face goggle rim eye buckle pipe', { rim: 'goggle', snout: 'hat', pipe: 'buckle', ball: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Rob's block, soft at the edges, with his collar round the bottom.
  add(wedge(x, y, z, 0.92, 0.2, 1.3, 0.3, 0.16), 0);
  if (dist() > 0.8) return dist() - 0.5;
  // Max, pulled down to the goggles.
  add(smax(wedge(x, y, z, 0.95, 0.26, 1.42, 0.44, 0.24) - 0.03, 0.02 - v - 0.12 * x * x + (n < 0.2 ? 0.3 * (0.2 - n) : 0), 0.07), 1);
  add(ball(ax - 0.9, v - 0.62, n - 0.16, 0.21), 3);
  if (n > 0) {
    melt(limb(x, v, n, 0, 0.88, 0.36, 0, 0.88, 0.58, 0.19, 0.16), 0.08, 2);
    add(ring(x, v - 0.89, n - 0.63, 0.13, 0.065), 2);
    carve(limb(x, v, n, 0, 0.89, 0.5, 0, 0.89, 0.95, 0.09), 0.03, 2);
    // Face and chin.
    add(smax(egg(x, v + 0.4, n - 0.18, 0.82, 0.54, 0.34), v - 0.05, 0.05), 4);
    // Goggles: strap, two deep cups, the bridge.
    add(box(ax - 0.66, v + 0.2, n - 0.3, 0.26, 0.09, 0.13, 0.05), 5);
    const g = hypot(ax - 0.38, v + 0.22);
    add(smax(g - 0.365, abs(n - 0.5) - 0.12, 0.07), 5);
    add(smax(egg(x, v + 0.17, n - 0.55, 0.16, 0.08, 0.09), 0, 0.01), 5);
    carve(max(g - 0.215, 0.42 - n), 0.05, 6);
    add(egg(ax - 0.38, v + 0.22, n - 0.43, 0.13, 0.13, 0.08), 7);
    // The buckle on his right, the breathing pipe running down his left cheek to the chin.
    add(smax(abs(rect(x + 0.93, v + 0.2, 0.1, 0.16, 0.04)) - 0.045, abs(n - 0.28) - 0.13, 0.03), 8);
    add(tube(x, v, n, [0.86, 0.06, 0.34, 0.06, 0.86, -0.34, 0.36, 0.06, 0.72, -0.62, 0.42, 0.06, 0.4, -0.72, 0.48, 0.06, 0.08, -0.7, 0.5, 0.055]), 9);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ee', face: '#f0dcc8' } });

// --- trmk: Ofelia -----------------------------------------------------------------------------------------------------------------------------------------
// A square casket carved all over with curling waves. In its lid, in a window the shape of a cat's head, a sleeping face.

const ofeliaWindow = [-0.4, 0.46, 0, 0.46, 0.22, 0.5, 0.42, 0.6, 0.58, 0.74, 0.64, 0.4, 0.64, 0.0, 0.58, -0.28, 0.42, -0.5, 0.2, -0.62, 0, -0.65, -0.4, -0.65];
const ofeliaCurls = [[-0.6, 0.06, 0.34, 1, 0.1], [0.02, 0.0, 0.34, -1, 0.6], [0.62, 0.04, 0.34, 1, 0.35], [-0.3, -0.4, 0.22, 1, 0.5], [0.34, -0.4, 0.22, -1, 0.0]];

/** Distance to the nearest of the curls, drawn on a wall two units wide. */
const ofeliaWave = (p, q) => {
  let d = 9;
  for (const [a, b, r, way, f] of ofeliaCurls) if (hypot(p - a, q - b) < r + 0.16) d = min(d, coil((p - a) * way, q - b, 0, r, 1.25, 0.05, f));
  return min(d, abs(q + 0.02 - 0.16 * sin(p * 5.2 + 0.6)) - 0.036);
};

model('72c4c97b', 'trmk', 'Ofelia', 'body wave rim face lip lash', { wave: 'body', rim: 'body', lip: 'face', lash: 'face' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.06, 0, 1.12), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (dist() < 0.1) {
    const top = z > 1.05, d = top ? ofeliaWave(abs(y) > ax ? x : y, max(ax, abs(y)) - 0.84) : ofeliaWave(abs(y) > ax ? x : y, z - 0.62);
    if (d < 0.03) { swell(0.05 * smooth(0.03, -0.02, d)); paint(d - 0.005, 1); }
  }
  if (z > 0.6) {
    const w = poly(ax, y - 0.02, ofeliaWindow), v = y - 0.02, h = z - 0.98;
    add(smax(abs(w) - 0.045, abs(z - 1.08) - 0.08, 0.05), 2);
    carve(max(w + 0.03, 0.9 - z), 0.03, 2);
    if (w < 0.05) {
      add(max(egg(x, v - 0.05, h + 0.08, 0.8, 0.95, 0.26), w), 3);
      // Brow, long nose, closed lids, small full mouth, chin.
      melt(limb(ax, v, h, 0.14, 0.26, 0.13, 0.46, 0.25, 0.05, 0.09, 0.07), 0.12, 3);
      melt(limb(x, v, h, 0, 0.24, 0.16, 0, -0.1, 0.3, 0.05, 0.09), 0.06, 3);
      melt(egg(ax - 0.09, v + 0.12, h - 0.22, 0.06, 0.05, 0.06), 0.03, 3);
      carve(egg(ax - 0.31, v - 0.08, h - 0.26, 0.2, 0.12, 0.13), 0.08, 3);
      melt(egg(ax - 0.31, v - 0.06, h - 0.1, 0.16, 0.085, 0.09), 0.04, 3);
      if (dist() < 0.06) paint(max(abs(v - 1.5 * (ax - 0.31) ** 2) - 0.028, abs(ax - 0.31) - 0.17), 5);
      add(limb(ax, v, h, 0, -0.3, 0.21, 0.15, -0.325, 0.15, 0.05, 0.02), 4);
      add(limb(ax, v, h, 0, -0.395, 0.2, 0.1, -0.385, 0.16, 0.05, 0.028), 4);
      melt(egg(x, v + 0.53, h - 0.08, 0.18, 0.08, 0.12), 0.08, 3);
    }
  }
  return dist();
}, { step: 0.45 });

// --- KeyKollectiv: Kosmonavt ------------------------------------------------------------------------------------------------------------------------------
// A dead cosmonaut: a round helmet with a skull behind the glass, on a chest with a control box and a ribbed air hose looped round it.

const kosmonavtHose = [0.86, 0.34, 0.3, 0.09, 0.92, 0.02, 0.34, 0.09, 0.84, -0.3, 0.44, 0.095, 0.66, -0.58, 0.46, 0.095, 0.3, -0.72, 0.46, 0.095, -0.2, -0.74, 0.46, 0.095, -0.58, -0.62, 0.46, 0.095, -0.72, -0.42, 0.46, 0.1, -0.56, -0.32, 0.48, 0.1];

model('cc1f685b', 'KeyKollectiv', 'Kosmonavt', 'body visor hollow hose', { hose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.1, 0.84, 0.28, 0.14), 0);
  if (dist() > 1.1) return dist() - 0.95;
  if (n > -0.6) {
    const V = v - 0.42;
    // Helmet, its thick collar and the ear piece at each side.
    melt(egg(x, V, n - 0.24, 0.83, 0.72, 0.62), 0.08, 0);
    add(limb(ax, v, n, 0.7, 0.4, 0.2, 0.84, 0.4, 0.2, 0.17), 0);
    if (n > 0) {
      const e = disc(x, V, 0.7, 0.57);
      add(smax(abs(e) - 0.085, abs(n - 0.56) - 0.14, 0.09), 0);
      add(max(egg(x, V, n - 0.42, 0.71, 0.58, 0.56), 0.4 - n), 1);
      // Two tall sockets and the gaps of the teeth.
      if (dist() < 0.12) {
        carve(egg((ax - 0.35) * 0.98 + (V - 0.08) * 0.14, V - 0.08, n - 0.92, 0.12, 0.2, 0.18), 0.03, 2);
        carve(max(egg(ax - 0.05, V + 0.13, n - 0.97, 0.035, 0.05, 0.1), 0), 0.02, 2);
        carve(max(abs(abs(every(x, 4, 0.13)) - 0.065) - 0.016, abs(V + 0.38) - 0.1, 0.4 - n), 0.02, 2);
      }
      // The control box.
      add(box(x + 0.02, v + 0.46, n - 0.36, 0.6, 0.19, 0.16, 0.08), 0);
      add(smax(abs(hypot(x - 0.36, v + 0.45) - 0.08) - 0.025, abs(n - 0.52) - 0.05, 0.02), 0);
      carve(egg(every(x + 0.02, 3, 0.15), v + 0.42, n - 0.53, 0.035, 0.035, 0.04), 0.02, 2);
      add(ball(x + 0.36, v + 0.4, n - 0.5, 0.08), 0);
      const h = tube(x, v, n, kosmonavtHose);
      if (h < 0.1) add(h - 0.011 * sin(atan2(v + 0.1, x) * 22), 3); else add(h, 3);
    }
  }
  return dist();
}, { step: 0.7, defaults: { hollow: '#1c181c' } });

// --- KeyKollectiv: Kosmonavt Reissue ----------------------------------------------------------------
// A skull behind the round visor of a space helmet, looking up out of its suit. A chest pack and a
// ribbed air hose run along the front edge.

const KOSMO_HOSE = [0.56, -0.24, 1.02, 0.085, 0.8, -0.5, 0.93, 0.085, 0.86, -0.78, 0.76, 0.085, 0.68, -0.98, 0.6, 0.085, 0.2, -1.06, 0.55, 0.085, -0.36, -1.05, 0.55, 0.085, -0.68, -0.96, 0.62, 0.085, -0.74, -0.76, 0.78, 0.08];

model('cad857ed', 'KeyKollectiv', 'Kosmonavt Reissue', 'body skull socket hose', { hose: 'body', socket: 'skull' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.24, Z = z - 0.9, v = Y * 0.9 + Z * 0.436, n = Z * 0.9 - Y * 0.436;
  begin();
  add(cap(x, y, z, 0.82, 0.2, 0, 0.84), 0);
  if (z > 0.2) {
    // Helmet with its rolled rim and an ear cup on each side.
    melt(smax(hypot(x, Y, Z) - 0.8, n - 0.44, 0.05), 0.12, 0);
    melt(limb(ax, Y, Z, 0.7, -0.02, 0.06, 0.82, -0.04, 0.08, 0.18, 0.14), 0.04, 0);
    add(hypot(hypot(x, v) - 0.65, n - 0.42) - 0.11, 0);
    // The skull fills the visor from edge to edge: big sockets, a small nose, teeth along its lower edge.
    const dome = egg(x, v, n - 0.3, 0.61, 0.61, 0.47);
    if (dome < dist()) {
      add(dome, 1);
      if (n > 0.3) {
        const p = ax - 0.28, q = v - 0.08;
        const eye = disc(p * 0.96 + q * 0.28, q * 0.96 - p * 0.28, 0.15, 0.175);
        const jaw = max(v + 0.25, 0.27 - ax + 0.1 * (v + 0.25));
        const teeth = max(abs(every(x, 4, 0.13)) - 0.02, abs(v + 0.4) - 0.07);
        paint(min(eye, disc(ax - 0.035, v + 0.14, 0.032, 0.055), jaw, teeth, v + 0.47), 2);
        if (eye < 0) swell(-0.03 * smooth(0, 0.08, -eye));
      }
    }
    // Chest pack with two buttons, and the hose looping round it from the right of the helmet.
    if (y < 0) {
      const u = y + 0.74, w = z - 0.78, a = u * 0.8 + w * 0.6, b = w * 0.8 - u * 0.6;
      add(box(x + 0.02, a, b, 0.5, 0.15, 0.13, 0.1), 0);
      add(min(disc(x - 0.26, a, 0.07), disc(x + 0.02, a, 0.05)) < 0 ? abs(b - 0.13) - 0.03 : 9, 0);
      const h = tube(x, y, z, KOSMO_HOSE);
      if (h < dist()) add(h + 0.016 * max(0, cos(x * 34 + (abs(x) > 0.7 ? y * 34 : 0))), 3);
    }
  }
  return dist();
}, { step: 0.65 });

/// --- KeyKollectiv: Frankenfurt ----------------------------------------------------------------------
// The monster's face filling a square key, half a skull: one broad smooth brow that runs round two deep
// sockets, a blunt nose, a few big teeth, and a wide jaw that hangs lower on the left. Hair round the rim, a bolt on either side.

model('49e049a6', 'KeyKollectiv', 'Frankenfurt', 'body brow bag socket nose tooth jaw bolt', { brow: 'body', bag: 'brow', nose: 'body', tooth: 'brow', jaw: 'brow', bolt: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.88, 0.22, 0, 0.94), 0);
  if (z > 0.1 && dist() < 0.3) {
    // Bolts through the neck.
    add(smax(hypot(y + 0.24, z - 0.52) - 0.17, abs(ax - 1.0) - 0.12, 0.05), 7);
    add(smax(hypot(y + 0.24, z - 0.52) - 0.1, abs(ax - 1.08) - 0.1, 0.04), 7);
    // Hair: combed over the back edge and down both sides.
    const rim = max(ax - 0.82, y - 0.84);
    if (dist() < 0.06 && material() === 0) {
      if (rim > 0 && y > -0.2) swell(0.03 + 0.022 * sin((y > 0.84 ? x : y) * 26 + z * 5));
      else if (y < -0.72) swell(0.022 * sin(z * 24 + 2 * x));
    }
    if (z > 0.6) {
      // The face lies in a shallow tray inside the hair.
      carve(max(rect(x, y - 0.06, 0.8, 0.82, 0.2), 0.84 - z), 0.1, 0);
      paint(max(disc(x + 0.02, y + 0.3 - 0.2 * x, 0.7, 0.24), 0.8 - z), 3);
      // Brow, cheekbones and upper jaw are one piece that narrows towards the teeth.
      const s = smin(smin(rect(x, y - 0.6, 0.78, 0.27, 0.24), disc(ax - 0.39, y - 0.27, 0.39, 0.32), 0.12), rect(x, y - 0.02, 0.3, 0.2, 0.1), 0.14);
      add(smax(s, z - 1.12 + 0.14 * x * x + 0.1 * (y - 0.5) * (y - 0.5) + 0.05 * smooth(0.12, 0, ax) * smooth(0.4, 0.6, y), 0.2), y > 0.34 - 0.1 * ax ? 1 : 2);
      melt(tube(ax, y, z, [0, 0.4, 1.07, 0.07, 0.36, 0.54, 1.1, 0.09, 0.68, 0.46, 1.0, 0.08]), 0.1, 1);
      // Sockets, with a rim below each.
      melt(tube(ax, y, z, [0.17, 0.16, 1.05, 0.05, 0.38, 0.05, 1.07, 0.065, 0.62, 0.14, 1.0, 0.06]), 0.06, 2);
      carve(egg(ax - 0.4, y - 0.285, z - 1.08, 0.225, 0.17, 0.24), 0.04, 3);
      add(egg(x, y - 0.18, z - 1.06, 0.16, 0.23, 0.2), 4);
      // Upper teeth, big and uneven, then the jaw: low on the left, thrust up on the right.
      for (let i = 0; i < 4; i++) add(box(x + 0.27 - i * 0.19, y + 0.2 - 0.03 * i, z - 0.98, 0.08, 0.1 + 0.03 * (i % 2), 0.12, 0.05), 5);
      const top = y + 0.42 - 0.2 * x - 0.05 * sin(x * 3.4);
      add(smax(smax(box(x, y + 0.56, z - 0.74, 0.82, 0.32, 0.33, 0.26), top, 0.14), 0.6 - z, 0.06), 6);
      melt(tube(x, y, z, [-0.7, -0.59, 0.94, 0.06, -0.36, -0.51, 1.01, 0.065, 0.1, -0.4, 1.03, 0.07, 0.46, -0.28, 1.01, 0.07, 0.7, -0.26, 0.94, 0.06]), 0.09, 6);
      // The lower teeth show as a row of dents under the lip.
      if (material() === 6) carve(egg(every(x - 0.02, 4, 0.29), top + 0.23, z - 1.07, 0.1, 0.085, 0.09), 0.06, 6);
    }
  }
  return dist();
}, { step: 0.5, defaults: { socket: '#241a20' } });

// --- Maison of the West: Sad ------------------------------------------------------------------------
// One eye engraved in the top of a plain low key, with a sharp brow above it and a single tear.

/** The almond between two lids, w wide to either side of the middle, up and down from its corners. */
const sadAlmond = (x, y, w, up, low) => {
  const a = (w * w + up * up) / (2 * up), b = (w * w + low * low) / (2 * low);
  return max(hypot(x, y - up + a) - a, hypot(x, y + low - b) - b);
};
const SAD_BROW = [-0.62, 0.52, 0.02, 0.64, 0.5, 0.36, 0.49, 0.31, 0.03, 0.51, -0.6, 0.42];

model('f0951bde', 'Maison of the West', 'Sad', 'body brow white iris pupil tear lid', { brow: 'body', tear: 'white', lid: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.08, 0.03, 0.96), 0);
  if (z > 0.7 && dist() < 0.12) {
    const u = x + 0.06, w = y + 0.02, e = sadAlmond(u, w, 0.5, 0.24, 0.2);
    sink(poly(x, y, SAD_BROW) - 0.012, 0.045, 1);
    if (e < 0.07) {
      paint(max(e - 0.05, -w - 0.02), 6);
      sink(e, 0.05, 2);
      if (e < -0.01) { paint(hypot(u - 0.1, w - 0.08) - 0.178, 3); paint(hypot(u - 0.1, w - 0.12) - 0.085, 4); }
    }
    // The tear is a drop with its point upwards.
    const p = x - 0.52, q = y + 0.42;
    sink(min(hypot(p, q + 0.03) - 0.075, max(abs(p) - 0.07 * (0.14 - q) / 0.14, -q, q - 0.14)), 0.04, 5);
  }
  return dist();
}, { step: 0.7, defaults: { white: '#f2efe9', iris: '#8a8c86', pupil: '#1d1b1e' } });

// --- Maison of the West: This Guise -----------------------------------------------------------------
// A tall scooped key with a skull cut into its front: two six-sided eyes and a nose like a spade.

const GUISE_EYE = [0.24, 0.03, 0.09, 0.18, -0.16, 0.2, -0.24, 0.02, -0.12, -0.17, 0.13, -0.2];
const GUISE_NOSE = [0, 0.24, 0.09, 0.1, 0.17, -0.12, 0.14, -0.23, 0.05, -0.18, -0.01, -0.08, -0.06, -0.2, -0.14, -0.2, -0.16, -0.1, -0.08, 0.1];

model('57a90730', 'Maison of the West', 'This Guise', 'body top left right nose', { top: 'body', right: 'left', nose: 'body' }, (x, y, z) => {
  begin();
  const h = 1.16;
  add(cap(x, y, z, 0.64, 0.07, 0.09, h), 0);
  if (dist() < 0.15) {
    if (y < -0.4 && z < 1.05) {
      const e = poly(abs(x) - 0.36, z - 0.68, GUISE_EYE) - 0.012, n = poly(x, z - 0.35, GUISE_NOSE) - 0.01;
      sink(e - 0.02, 0.022, 0);
      sink(e, 0.018 + 0.24 * clamp(z - 0.5, 0, 0.36), x < 0 ? 2 : 3);
      sink(n, 0.03 + 0.16 * clamp(z - 0.12, 0, 0.46), 4);
    }
    paint(max(abs(x) - 0.62, abs(y - 0.04) - 0.62, 1.0 - z), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Maison of the West: Choker ---------------------------------------------------------------------
// A plain key wearing a collar: a flat band over the top and down both sides, a heart hanging from it.

const chokerHeart = (x, y) => { const ax = abs(x); return min(hypot(ax - 0.16, y - 0.08) - 0.185, max((ax + y * -0.86 - 0.29) * 0.758, y - 0.12)); };

model('6ac12151', 'Maison of the West', 'Choker', 'body back band heart link', { back: 'body', heart: 'band', link: 'band' }, (x, y, z) => {
  const c = cap(x, y, z, 0.7, 0.08, 0.03, 1.0);
  begin();
  add(c, 0);
  if (c < 0.2) {
    paint(0.36 - y, 1);
    add(smax(max(abs(y - 0.36) - 0.095, 0.08 - z), c - 0.075, 0.05), 2);
    if (z > 0.8) {
      add(smax(rect(x, y - 0.2, 0.045, 0.1, 0.02), c - 0.09, 0.03), 4);
      add(smax(chokerHeart(x * 0.88, (y + 0.07) * 1.06) * 0.92, c - 0.11, 0.06), 3);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Maison of the West: Gimme ----------------------------------------------------------------------
// A plain key asking for a hug: a stubby hand reaches up from either side, four fingers and a thumb.

const GIMME_FINGERS = [[0.24, 0.0, 0.03], [0.05, 0.03, 0.0], [-0.15, 0.03, 0.0], [-0.34, 0.0, -0.03]];

model('66896108', 'Maison of the West', 'Gimme', 'body top hand', { top: 'body', hand: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.03, 0.98), 0);
  if (dist() < 0.1) paint(max(rect(x, y - 0.04, 0.72, 0.72, 0.12), 0.88 - z), 1);
  if (ax > 0.55 && z > 0.2) {
    let d = smin(egg(ax - 0.93, y + 0.02, z - 0.72, 0.13, 0.38, 0.32), egg(ax - 0.9, y + 0.1, z - 0.48, 0.12, 0.24, 0.22), 0.1);
    for (const [a, o, up] of GIMME_FINGERS) d = min(d, smin(limb(ax, y, z, 0.92, a * 0.8, 0.74, 1.03 + o, a, 0.98 + up, 0.085, 0.09), ball(ax - 1.06 - o, y - a, z - 1.05 - up, 0.115), 0.04));
    d = min(d, tube(ax, y, z, [0.88, 0.18, 0.72, 0.09, 0.86, 0.38, 0.92, 0.085, 0.84, 0.44, 1.1, 0.08]));
    add(d, 2);
  }
  return dist();
}, { step: 0.65 });

// --- shirouu.kaps: the collaboration blank ----------------------------------------------------------
// A smooth key whose back edge rises into two ears; three sculpts are painted on it.

const collabBlank = (x, y, z) => {
  const ax = abs(x), t = clamp(z / 1.3), w = 1 - 0.2 * t - 0.02 * t * t, r = 0.22;
  const p = ax - w + r, q = abs(y - 0.02) - w + r, side = (hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.95;
  const b = (ax - 0.52) / 0.29, ear = 0.28 * Math.exp(-b * b) * smooth(0.02, 0.66, y);
  const roof = (z - 1.0 - 0.38 * y - ear) * 0.82;
  return smax(smax(side, roof, 0.15), -z, 0.04);
};
/** The bright triangle inside an ear, and the square patch some of them wear round it. */
const collabEar = (ax, y) => max((abs(ax - 0.52 + 0.1 * (y - 0.28)) - 0.21 * (0.4 - y) / 0.23) * 0.75, 0.17 - y) - 0.03;
const collabPatch = (ax, y) => rect(ax - 0.49, y - 0.46, 0.29, 0.34, 0.1);

// --- shirouu.kaps: Nekomata -------------------------------------------------------------------------
// A cat with an eyepatch slung across its face, one narrowed eye, a turned-down mouth and whiskers on one side.

const NEKO_PATCH = [-0.12, 0.07, 0.8, -0.05, 0.82, -0.2, 0.46, -0.66, 0.38, -0.64];

model('e162c3e7', 'shirouu.kaps', 'Collaborations : Nekomata', 'body capl capr earl earr patch eye brow nose mouth whisker', { capl: 'body', capr: 'capl', earr: 'earl', brow: 'eye', nose: 'brow', mouth: 'eye', whisker: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(collabBlank(x, y, z), 0);
  if (z > 0.55 && y > -0.85 && dist() < 0.14) {
    paint(collabPatch(ax, y), x < 0 ? 1 : 2);
    paint(collabEar(ax, y), x < 0 ? 3 : 4);
    paint(min(disc(x + 0.29, y + 0.44, 0.125, 0.16), line(x, y, -0.5, -0.29, -0.29, -0.34, 0.05)), 6);
    paint(min(disc(x + 0.33, y + 0.05, 0.12, 0.06), disc(x + 0.26, y + 0.1, 0.065, 0.065)), 7);
    paint(disc(x - 0.02, y + 0.33, 0.06, 0.05), 8);
    paint(line(abs(x - 0.07), y, 0, -0.48, 0.15, -0.63, 0.044), 9);
    paint(min(line(x, y, -0.68, -0.42, -0.56, -0.46, 0.04), line(x, y, -0.67, -0.66, -0.55, -0.6, 0.04)), 10);
    raise(min(line(x, y, -0.8, 0.17, 0.78, -0.04, 0.062), poly(x, y, NEKO_PATCH) - 0.02), 0.05, 5);
  }
  return dist();
}, { step: 0.7, defaults: { earl: '#f2eeea', eye: '#1b191c' } });

// --- shirouu.kaps: Tsuneko, collaborations ----------------------------------------------------------
// The same blank with a wide-eyed cat on it, two whiskers a side and a bow low on the front.

model('6ce59352', 'shirouu.kaps', 'Collaborations : Tsuneko', 'body cap ear ring eye nose whisker bow', { cap: 'body', whisker: 'ear', bow: 'whisker', nose: 'ear' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(collabBlank(x, y, z), 0);
  if (y < 0.85 && z > 0.2 && dist() < 0.05) {
    if (z > 0.6 && y > -0.86) {
      paint(collabPatch(ax, y), 1);
      paint(collabEar(ax, y), 2);
      const e = disc(ax - 0.43, y + 0.25, 0.27, 0.265);
      paint(e, 3);
      paint(e + 0.07, 4);
      paint(disc(x, y + 0.29, 0.07, 0.05), 5);
      paint(min(line(ax, y, 0.59, -0.55, 0.7, -0.52, 0.036), line(ax, y, 0.57, -0.69, 0.68, -0.72, 0.036)), 6);
    } else if (y < -0.7) {
      const w = z - 0.42;
      paint(min(abs(disc(ax - 0.14, w - 0.02, 0.1, 0.08)) - 0.034, disc(x, w, 0.05), line(ax, w, 0.03, -0.02, 0.13, -0.13, 0.034)), 7);
    }
  }
  return dist();
}, { step: 0.7, defaults: { ring: '#f4f1ea', eye: '#1b191c' } });

// --- shirouu.kaps: Kitsune Mask, collaborations -----------------------------------------------------
// The blank once more, as a festival mask: shut eyes, a wavering mouth, brush strokes on the cheeks.

const COLLAB_MOUTH = [0, -0.45, 0.15, -0.57, 0.31, -0.45];

model('7d3d923a', 'shirouu.kaps', 'Collaborations : Kitsune Mask', 'body ear flower dot mouth whisker', { flower: 'ear', dot: 'flower', whisker: 'flower' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(collabBlank(x, y, z), 0);
  if (y > -0.86 && z > 0.55 && dist() < 0.05) {
    paint(collabEar(ax, y), 1);
    const f = hypot(x, y + 0.02), a = atan2(x, y + 0.02), k = a - round(a / 1.2566) * 1.2566;
    paint(min(f - 0.075, hypot(f * cos(k) - 0.105, f * sin(k)) - 0.066), 2);
    paint(min(disc(ax - 0.27, y + 0.07, 0.05, 0.065), disc(ax - 0.41, y + 0.12, 0.045), disc(x, y + 0.31, 0.05)), 3);
    paint(min(line(ax, y, 0.41, -0.37, 0.58, -0.31, 0.043), line(ax, y, COLLAB_MOUTH[0], COLLAB_MOUTH[1], COLLAB_MOUTH[2], COLLAB_MOUTH[3], 0.043), line(ax, y, COLLAB_MOUTH[2], COLLAB_MOUTH[3], COLLAB_MOUTH[4], COLLAB_MOUTH[5], 0.043)), 4);
    const w = 1.8 * (ax - 0.6) * (ax - 0.6);
    for (const c of [-0.5, -0.69]) paint(max(abs(y - c - w) - 0.045, abs(ax - 0.62) - 0.13), 5);
  }
  return dist();
}, { step: 0.7 });

/// --- shirouu.kaps: Blobby Bear ----------------------------------------------------------------------
// A glossy bear's head, a squashed ball on a plain white key: a ball ear low on either side, and between
// them a bow of two pointed leaves standing up from the crown.

model('c703447a', 'shirouu.kaps', 'Blobby Bear', 'block body snout nose eye cheek earl earr bowl bowr knot', { snout: 'earl', earr: 'earl', bowr: 'bowl' }, (x, y, z) => {
  const ax = abs(x), Y = y + 0.06, Z = z - 1.08;
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0, 0.64), 0);
  if (z > 0.4) {
    add(egg(x, Y, Z, 0.96, 0.84, 0.6), 1);
    // The face looks a little upwards: v runs up it, n comes out of it.
    const v = Z * 0.8 + Y * 0.6, n = Z * 0.6 - Y * 0.8;
    if (n > 0) {
      add(egg(x, v + 0.06, n - 0.58, 0.44, 0.36, 0.22), 2);
      add(egg(x, v - 0.17, n - 0.74, 0.1, 0.065, 0.08), 3);
      add(egg(ax - 0.62, v + 0.05, n - 0.54, 0.09, 0.1, 0.07), 4);
      add(egg(ax - 0.75, v + 0.22, n - 0.38, 0.11, 0.1, 0.09), 5);
    }
    add(ball(ax - 0.89, y - 0.16, z - 1.36, 0.3), x < 0 ? 6 : 7);
    // Bow: each leaf runs up and outwards from the crown to a point, with a pale stroke near its root.
    const up = (z - 1.52) * 0.82 + (y - 0.14) * 0.57, out = (z - 1.52) * 0.57 - (y - 0.14) * 0.82, a = up * 0.86 + (ax - 0.14) * 0.51 - 0.27, b = (ax - 0.14) * 0.86 - up * 0.51;
    const l = hypot(max(smax(hypot(a, b + 0.1) - 0.37, hypot(a, b - 0.1) - 0.37, 0.04) + 0.12, 0), out) - 0.12;
    if (l < dist()) { add(l, x < 0 ? 8 : 9); if (out > 0) paint(line(ax, up, 0.09, 0.02, 0.24, 0.3, 0.04), 10); }
  }
  return dist();
}, { step: 0.75, defaults: { block: '#fafafc', knot: '#fafafc', nose: '#2a2b36', eye: '#24232c', cheek: '#ec7ca0' } });

// --- PhangKey: MeOw ---------------------------------------------------------------------------------
// A shorthair cat's head as the whole key: a soft furry cube, round glass eyes set wide, a small nose
// over two freckled cushions, and small ears on the far corners.

model('6831ce68', 'PhangKey', 'MeOw', 'body ear eye pupil rim nose muzzle freckle mouth glint', { muzzle: 'body', freckle: 'muzzle', nose: 'ear', mouth: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.34, 1.28, 0.5, 0.36), 0);
  if (dist() > 0.5) return dist() - 0.2;
  melt(egg(x, v + 0.12, n - 0.02, 0.98, 0.82, 0.6), 0.2, 0);
  const ev = (y - 0.4) * 0.6 + (z - 1.3) * 0.8, eo = (z - 1.3) * 0.6 - (y - 0.4) * 0.8, eu = ax - 0.57 - 0.12 * ev;
  const ear = smax((abs(eu) - 0.33 + 0.58 * max(0, ev)) * 0.85, max(-0.34 - ev, ev - 0.47), 0.16);
  melt(smax(ear, abs(eo) - 0.13, 0.14), 0.12, 0);
  if (eo > 0 && ev > -0.12) { carve(max(ear + 0.13, 0.1 - eo), 0.06, 1); paint(ear + 0.1, 1); }
  if (dist() < 0.05) swell(0.014 * (noise(x * 13, y * 13, z * 13, 5) - 0.5));
  if (n > 0) {
    // Cheeks and chin round off below the muzzle.
    melt(egg(ax - 0.42, v + 0.5, n - 0.4, 0.48, 0.36, 0.28), 0.16, 0);
    const e = hypot(ax - 0.42, v + 0.04);
    carve(ball(ax - 0.42, v + 0.04, n - 0.72, 0.22), 0.06, 4);
    add(ball(ax - 0.42, v + 0.04, n - 0.54, 0.21), 4);
    if (material() === 4) { paint(e - 0.19, 2); paint(e - 0.115, 3); paint(hypot(x - 0.42 * sign(x) + 0.05, v - 0.02) - 0.045, 9); }
    melt(egg(ax - 0.19, v + 0.4, n - 0.62, 0.24, 0.17, 0.15), 0.03, 6);
    if (material() === 6) paint(min(hypot(ax - 0.12, v + 0.38), hypot(ax - 0.23, v + 0.34), hypot(ax - 0.33, v + 0.4), hypot(ax - 0.22, v + 0.46)) - 0.027, 7);
    paint(max(abs(disc(ax - 0.19, v + 0.4, 0.25, 0.18)) - 0.032, v + 0.42), 8);
    add(egg(x, v + 0.22, n - 0.69, 0.11, 0.075, 0.07), 5);
  }
  return dist();
}, { step: 0.6, defaults: { ear: '#e8a898', eye: '#e8c41c', pupil: '#17151a', rim: '#17151a', glint: '#f8f8f4' } });

// --- PhangKey: Fukubo Original ----------------------------------------------------------------------
// A square owl: enormous ringed eyes, a small hooked beak, brows that sweep up into a tuft at each
// front corner, and feathers all over, combed back across the flat top.

model('e39b8d6f', 'PhangKey', 'Fukubo Original', 'body mask halo brow rim eye pupil glint beak chin', { mask: 'body', halo: 'mask', brow: 'body', chin: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 1.3, 0.56, 0.12), 0);
  if (dist() > 0.4) return dist() - 0.2;
  // Brows run from between the eyes out to the tufts.
  melt(tube(ax, v, n, [0.0, 0.32, 0.55, 0.06, 0.22, 0.54, 0.51, 0.05, 0.6, 0.72, 0.48, 0.055, 0.84, 0.87, 0.49, 0.12, 0.96, 1.08, 0.5, 0.03]), 0.1, 3);
  if (dist() < 0.07) {
    const top = z > 1.0 && n < 0.5;
    const wx = 0.16 * (noise(x * 5, y * 5, z * 5, 4) - 0.5), wv = 0.16 * (noise(x * 5, y * 5, z * 5, 8) - 0.5);
    if (top) swell(0.06 * (scales(x + 0.1 * noise(x * 4, y * 4, 1, 4), -y, 0.26, 0.3) - 0.6) * smooth(1.0, 1.15, z));
    else if (n > 0.3 && v > -0.42) swell(0.022 * sin(atan2(v + 0.14, ax - 0.1) * 13 + 3 * wx * 6) * smooth(0.3, 0.5, hypot(ax - 0.46, v - 0.02)));
    else swell(0.045 * (scales((ax > 0.86 ? y : x + 0.1) + wx, (n > 0.3 ? v : z) + wv, 0.2, 0.17) - 0.6));
  }
  if (n > 0) {
    const e = hypot(ax - 0.47, v - 0.02);
    if (material() === 0) {
      // The mask: everything under the brows, down to the cheeks and up to the tufts.
      paint(max(min(v - 0.3 - 0.75 * ax, 0.95 - v), -0.46 + 0.1 * sin(ax * 16) - v - 0.5 * max(0, 0.5 - ax), 0.12 - n), 1);
      paint(max(disc(x, v + 0.58, 0.36, 0.22), -v - 0.86), 9);
      if (material() === 1) paint(e - 0.44, 2);
    }
    add(egg(ax - 0.47, v - 0.02, n - 0.52, 0.335, 0.335, 0.2), 4);
    if (material() === 4) { paint(e - 0.26, 5); paint(hypot(ax - 0.46, v - 0.03) - 0.19, 6); paint(hypot(x - 0.47 * sign(x) + 0.05, v - 0.12) - 0.055, 7); }
    add(limb(x, v, n, 0, 0.03, 0.66, 0, -0.26, 0.72, 0.1, 0.05), 8);
  }
  return dist();
}, { step: 0.55, defaults: { rim: '#1a181b', eye: '#f0d01c', pupil: '#141216', glint: '#f8f8f4', beak: '#1f1c20' } });
