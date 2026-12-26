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
import { MORE } from './models44.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sign, PI } = Math;

// --- MFC: Dokkaebi ------------------------------------------------------------------------------------
// A little ape in a hood: big glass eyes, a wide muzzle with a faint smile, ears sticking out through
// the cloth, and a cord tied under the chin.

model('1f0c7a20', 'MFC', 'Dokkaebi', 'body face muzzle ear eye pupil bow', { muzzle: 'face', ear: 'face', bow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y - 0.03, z, 0.72, 0.06, 0, 1.6), n - 0.24, 0.12), 0);
  if (n > -0.35) {
    // Hood with its opening
    const h = disc(x, v - 0.02, 0.98, 1.0);
    melt(egg(x, v - 0.01, n - 0.12, 1.05, 1.07, 0.42), 0.1, 0);
    melt(hypot(h + 0.02, n - 0.42) - 0.1, 0.09, 0);
    carve(max(disc(x, v, 0.88, 0.92), 0.2 - n), 0.05, 0);
    // Head
    add(egg(x, v - 0.06, n - 0.34, 0.85, 0.86, 0.46), 1);
    melt(egg(ax - 0.42, v + 0.28, n - 0.4, 0.36, 0.4, 0.3), 0.12, 1);
    melt(limb(ax, v, n, 0.1, 0.6, 0.64, 0.5, 0.58, 0.56, 0.1, 0.08), 0.2, 1);
    // Eyes
    carve(egg(ax - 0.44, v - 0.24, n - 0.82, 0.31, 0.3, 0.2), 0.06, 1);
    add(ball(ax - 0.44, v - 0.24, n - 0.56, 0.285), 4);
    paint(max(disc(ax - 0.43, v - 0.23, 0.15), 0.6 - n), 5);
    // Muzzle
    carve(hypot(disc(x, v + 0.42, 0.64, 0.5), n - 0.76) - 0.05, 0.05, 1);
    melt(egg(x, v + 0.45, n - 0.6, 0.63, 0.46, 0.46), 0.02, 2);
    melt(egg(x, v + 0.08, n - 0.82, 0.21, 0.17, 0.15), 0.08, 2);
    carve(egg(ax - 0.1, v + 0.11, n - 0.98, 0.06, 0.045, 0.08), 0.02, 2);
    if (n > 0.7) carve(line(ax, v, 0, -0.6, 0.38, -0.53, 0.02), 0.035, 2);
    // Ears
    add(egg(ax - 1.0, v - 0.04, n - 0.46, 0.19, 0.42, 0.2), 3);
    carve(egg(ax - 1.03, v - 0.05, n - 0.72, 0.09, 0.3, 0.12), 0.08, 3);
    // Cord
    add(hypot(disc(ax - 0.22, v + 1.1 + 0.12 * ax, 0.19, 0.07), n - 0.36) - 0.05, 6);
    add(limb(ax, v, n, 0, -1.1, 0.4, 0.46, -1.2, 0.3, 0.06, 0.045), 6);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1d1c20', pupil: '#121116' } });

// --- MFC: Naraka ---------------------------------------------------------------------------------------
// A haggard man's face, eyes popping and upper teeth bared, set in a square mass of rolling locks.

const NARAKA_C = cos(0.42), NARAKA_S = sin(0.42);
const NARAKA_LOCKS = [
  [0.0, 0.93, 0.02, 0.12, 0.36, 0.95, 0.06, 0.13, 0.7, 0.84, 0.04, 0.12, 0.92, 0.56, -0.08, 0.09],
  [0.5, 0.78, 0.12, 0.1, 0.74, 0.58, 0.16, 0.14, 0.86, 0.26, 0.08, 0.13, 0.98, 0.02, -0.12, 0.08],
  [0.62, 0.52, 0.14, 0.09, 0.7, 0.24, 0.2, 0.13, 0.82, -0.08, 0.14, 0.15, 0.96, -0.4, -0.12, 0.09],
];
const NARAKA_ROLL = [0.72, 0.1, 0.12, 0.08, 0.76, -0.2, 0.2, 0.17, 0.72, -0.58, 0.18, 0.25, 0.42, -0.93, 0.0, 0.16];

model('89a11cfa', 'MFC', 'Naraka', 'body face eye pupil teeth mouth brow lip', { brow: 'face', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.8, q = y * NARAKA_C + Z * NARAKA_S, n = Z * NARAKA_C - y * NARAKA_S;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.2, 0, 1.6), n - 0.06, 0.16), 0);
  if (n > -0.45) {
    for (const p of NARAKA_LOCKS) add(tube(ax, q + 0.03 * sin(5 * x), n, p), 0);
    add(tube(ax, q, n, NARAKA_ROLL), 0);
  }
  // Curls on the front corners and the sides
  if (y < -0.7 && z < 0.8) add(coil(ax - 0.6, z - 0.3, y + 0.95, 0.27, 1.4, 0.085, 0.4), 0);
  if (ax > 0.7) {
    add(coil(y + 0.5, z - 0.42, ax - 0.95, 0.3, 1.5, 0.085, 0.2), 0);
    add(coil(y - 0.2, z - 0.55, ax - 0.93, 0.32, 1.5, 0.085, 0.6), 0);
  }
  if (n > -0.1 && ax < 0.9) {
    // Skull, cheeks, brow
    const u = x / 1.18, a = ax / 1.18, p = (q + 0.02) / 1.08;
    add(box(u, p - 0.42, n - 0.1, 0.56, 0.44, 0.32, 0.3), 1);
    melt(egg(u, p + 0.1, n - 0.12, 0.54, 0.62, 0.31), 0.12, 1);
    melt(egg(a - 0.38, p + 0.12, n - 0.3, 0.14, 0.17, 0.13), 0.1, 1);
    melt(limb(a, p, n, 0.1, 0.26, 0.46, 0.46, 0.34, 0.34, 0.07, 0.06), 0.07, 1);
    paint(max(line(a, p, 0.12, 0.27, 0.46, 0.37, 0.055), 0.3 - n), 6);
    carve(egg(a - 0.27, p - 0.11, n - 0.52, 0.17, 0.12, 0.14), 0.05, 1);
    add(ball(a - 0.27, p - 0.11, n - 0.35, 0.125), 2);
    paint(max(disc(a - 0.26, p - 0.11, 0.055), 0.38 - n), 3);
    // Nose, then the folds that run down round the mouth
    melt(limb(u, p, n, 0, 0.2, 0.46, 0, -0.2, 0.6, 0.075, 0.115), 0.08, 1);
    melt(egg(a - 0.12, p + 0.22, n - 0.5, 0.08, 0.08, 0.09), 0.04, 1);
    melt(egg(u, p + 0.4, n - 0.3, 0.38, 0.18, 0.2), 0.08, 1);
    melt(limb(a, p, n, 0.16, -0.3, 0.42, 0.38, -0.64, 0.28, 0.08, 0.1), 0.1, 1);
    // Mouth
    carve(egg(u, p + 0.66, n - 0.38, 0.3, 0.15, 0.3), 0.04, 5);
    add(box(u, p + 0.55, n - 0.32, 0.24, 0.07, 0.07, 0.04), 4);
    if (n > 0.3) carve(max(abs(every(u, 4, 0.12)) - 0.012, abs(p + 0.55) - 0.08, 0.36 - n), 0.01, 4);
    melt(limb(a, p, n, 0, -0.84, 0.18, 0.28, -0.78, 0.16, 0.1, 0.08), 0.03, 7);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f2ee', pupil: '#17151a', teeth: '#f4f2ee', mouth: '#2a1518' } });

// --- MFC: R1 Blanks ------------------------------------------------------------------------------------
// A tall sharp-edged top-row key, its picture cast just under the surface of the top.

const mfcRow = (x, y, z, h, tx, ty, tip, edge) => {
  const t = clamp(z / h), r = 0.07 + 0.05 * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(y - 0.07 * t) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94, u = x / tx;
  return smax(smax(side, (z - h - tip * (y - 0.07) + 0.035 * (1 - min(1, u * u))) * 0.98, edge), -z, 0.03);
};

model('957884cb', 'MFC', 'R1 Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(mfcRow(x, y, z, 1.14, 0.7, 0.73, 0.1, 0.045), 0);
  paint(max(rect(x, y - 0.07, 0.64, 0.67, 0.1), 0.95 - z), 1);
  return dist();
}, { step: 0.85 });

// --- Psycho Keycaps: Terrie ----------------------------------------------------------------------------
// A furry square beast squashing its own cheeks: two great brows sweep out from the nose,
// a split lip hangs under it, ears stand on the back corners and a tuft lies between them.

const TERRIE_C = cos(0.52), TERRIE_S = sin(0.52);
const TERRIE_BROW = [0.04, -0.06, 0.26, 0.1, 0.26, 0.17, 0.24, 0.2, 0.55, 0.32, 0.18, 0.27, 0.82, 0.18, 0.08, 0.22, 0.97, -0.08, -0.04, 0.1];
const TERRIE_LIP = [0.02, -0.24, 0.32, 0.13, 0.2, -0.4, 0.26, 0.17, 0.42, -0.57, 0.16, 0.12, 0.62, -0.7, 0.06, 0.04];

model('69e3c67b', 'Psycho Keycaps', 'Terrie', 'body mask ear inner paw tuft nose eye pupil mark teeth', { mask: 'body', ear: 'mask', inner: 'ear', paw: 'mask', tuft: 'mask', mark: 'body', teeth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.74, q = y * TERRIE_C + Z * TERRIE_S, n = Z * TERRIE_C - y * TERRIE_S;
  begin();
  add(smax(cap(x, y, z, 0.85, 0.06, 0, 1.5), n, 0.12), 0);
  // Fur
  if (dist() < 0.05) swell(n > -0.12 ? 0.004 * sin(40 * x + 5 * sin(5 * q)) : 0.003 * sin(56 * (abs(y) > ax ? x : y) + 4 * sin(6 * z)));
  if (n > -0.5 || z > 0.6) {
    // Ears
    const ey = y - 0.62, ez = z - 1.26, eu = ez * 0.94 + ey * 0.34, ew = ey * 0.94 - ez * 0.34;
    add(egg(ax - 0.7 - 0.12 * eu, ew, eu, 0.25, 0.16, 0.42), 2);
    carve(egg(ax - 0.7 - 0.12 * eu, ew + 0.18, eu - 0.02, 0.14, 0.1, 0.27), 0.04, 3);
  }
  if (n > -0.3) {
    carve(egg(ax - 0.55, q + 0.14, n - 0.1, 0.42, 0.24, 0.18), 0.05, 0);
    add(tube(ax, q, n, TERRIE_BROW), 1);
    // Eyes and the dashes beside them
    add(ball(ax - 0.42, q + 0.12, n - 0.06, 0.18), 7);
    paint(max(disc(ax - 0.39, q + 0.14, 0.095), 0.1 - n), 8);
    if (n > -0.15) paint(min(line(ax, q, 0.66, -0.12, 0.82, -0.17, 0.035), line(ax, q, 0.66, -0.23, 0.78, -0.28, 0.035)), 9);
    // Lip with the teeth under it, nose
    carve(egg(x, q + 0.8, n - 0.1, 0.5, 0.15, 0.17), 0.05, 0);
    if (ax < 0.45) add(box(x, q + 0.67, n - 0.05, 0.31, 0.15, 0.11, 0.07), 10);
    add(tube(ax, q, n, TERRIE_LIP), 1);
    melt(limb(x, q, n, 0, 0.1, 0.24, 0, -0.18, 0.36, 0.11, 0.12), 0.06, 1);
    add(ball(x, q + 0.14, n - 0.47, 0.135), 6);
    // Fists
    add(egg(ax - 0.8, q + 0.5, n - 0.16, 0.24, 0.26, 0.24), 4);
    melt(limb(ax, q, n, 0.82, -0.62, 0.06, 0.84, -0.92, -0.12, 0.2, 0.14), 0.06, 4);
    // Tuft
    const t = min(line(x, q, 0, 0.8, 0.0, 0.48, 0.1), line(ax, q, 0.06, 0.8, 0.27, 0.58, 0.095), disc(x, q - 0.8, 0.27, 0.11));
    if (t < 0.2) add(smax(t, abs(n) - 0.1, 0.08), 5);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a', pupil: '#17151a', nose: '#1d1b20' } });

// --- Psycho Keycaps: Stinkhand -------------------------------------------------------------------------
// A squat three-eyed brute: a square grin with a fang at each end, corded rings round the eyes,
// stubby horns, a row of studs over the head, and two heavy fists at its feet.

const stinkhandPath = (u, w, p) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], 0)); return d; };
const STINKHAND_LIP = [0, 0.13, 0.3, 0.15, 0.5, 0.29, 0.62, 0.22, 0.64, -0.24, 0.56, -0.33, 0, -0.34];
const STINKHAND_MOUTH = [-0.62, 0.22, -0.5, 0.27, -0.3, 0.14, 0.3, 0.14, 0.5, 0.27, 0.62, 0.22, 0.62, -0.24, 0.56, -0.32, -0.56, -0.32, -0.62, -0.24];
const STINKHAND_PETAL = [0.02, 0.26, 0.19, 0.48, 0.2, 0.7, 0.12, 0.81, 0, 0.84];
const STINKHAND_SIDE = [0.12, 0.27, 0.28, 0.5, 0.46, 0.64, 0.62, 0.58, 0.66, 0.42, 0.56, 0.32];
const STINKHAND_Z = [-0.27, -0.58, 0.22, -0.58, -0.22, -0.86, 0.27, -0.88];

model('b6e502aa', 'Psycho Keycaps', 'Stinkhand', 'body lip loop eye tooth mouth horn stud arm stitch scar', { loop: 'lip', horn: 'lip', stud: 'lip', arm: 'body', stitch: 'tooth', scar: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.5, 0, 1.45), n - 0.44, 0.36), 0);
  if (n > -0.6) {
    melt(egg(x, v + 0.55, n - 0.22, 0.66, 0.42, 0.3), 0.1, 0);
    // Arms and fists
    add(limb(ax, v, n, 0.92, 0.02, 0.0, 0.92, -0.45, 0.14, 0.15, 0.2), 8);
    melt(limb(ax, v, n, 0.92, -0.45, 0.14, 0.62, -0.84, 0.24, 0.2, 0.25), 0.05, 8);
    // Horns and studs
    add(limb(ax, v, n, 0.72, 0.7, 0.22, 0.86, 0.84, 0.36, 0.17, 0.16), 6);
    const u = every(x, 3, 0.36);
    add(egg(u, v - 1.0 + 0.12 * x * x, n - 0.2, 0.15, 0.1, 0.12), 7);
  }
  if (n > 0.1) {
    if (ax > 0.6) paint(min(line(ax, v, 0.78, -0.04, 0.88, 0.1, 0.035), line(ax, v, 0.78, -0.24, 0.9, -0.3, 0.035)), 10);
    // Grin
    const u = x / 1.12, a = ax / 1.12, p = (v + 0.06) / 1.08;
    carve(max(poly(u, p, STINKHAND_MOUTH), 0.36 - n), 0.02, 5);
    if (ax < 0.7) {
      add(limb(a, p, n, 0.46, -0.24, 0.42, 0.42, 0.14, 0.52, 0.125, 0.05), 4);
      add(limb(every(u, 4, 0.17), p, n, 0, -0.28, 0.4, 0, -0.1, 0.44, 0.08, 0.065), 4);
    }
    add(hypot(stinkhandPath(a, p, STINKHAND_LIP), n - 0.46) - 0.08, 1);
    // Eyes in their rings
    raise(min(stinkhandPath(a, p, STINKHAND_PETAL), stinkhandPath(a, p, STINKHAND_SIDE)) - 0.045, 0.06, 2);
    add(ball(x, v - 0.6, n - 0.46, 0.16), 3);
    add(ball(ax - 0.47, v - 0.4, n - 0.46, 0.16), 3);
    // Stitches on the belly
    raise(stinkhandPath(x, v, STINKHAND_Z) - 0.05, 0.07, 9);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f2f0ea', tooth: '#f4f2ec', mouth: '#1c1518' } });

// --- Psycho Keycaps: Bone Ryder (BRD) ------------------------------------------------------------------
// A skull looking out of a boxy helmet: one eye half shut, the other wide open, a jagged upper jaw,
// beads under it, letters and studs on the brow and a spoked wheel on either side.

const BRD_B = [0, -0.14, 0, 0.14, 0.1, 0.13, 0.12, 0.06, 0, 0.01, 0.14, -0.05, 0.12, -0.13, 0, -0.14], BRD_R = [0, -0.14, 0, 0.14, 0.13, 0.11, 0.12, 0.03, 0, 0, 0.15, -0.14], BRD_D = [0, -0.14, 0, 0.14, 0.12, 0.1, 0.15, -0.02, 0.1, -0.12, 0, -0.14];
const BRD_NOSE = [0, 0.07, 0.07, -0.05, -0.07, -0.05];
const brdHex = (u, w, r) => max(abs(u) * 0.866 + abs(w) * 0.5, abs(w)) - r;
const brdLetters = (x, v) => {
  const u = ((x + 0.75) * 0.825 + (v - 0.54) * 0.565) / 0.95, w = ((v - 0.54) * 0.825 - (x + 0.75) * 0.565) / 0.95;
  return 0.95 * min(stinkhandPath(u, w, BRD_B), stinkhandPath(u - 0.24, w, BRD_R), stinkhandPath(u - 0.48, w, BRD_D));
};

model('582ebbef', 'Psycho Keycaps', 'Bone Ryder (BRD)', 'body shell hub skull eye slit nose jaw letter stud bead', { shell: 'body', hub: 'body', slit: 'skull', nose: 'eye', jaw: 'body', stud: 'letter', bead: 'letter' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y - 0.03, z, 0.94, 0.2, 0, 1.3), n - 0.42, 0.2), 1);
  // Helmet front
  add(smax(cap(x * 1.07, y + 0.05, z, 0.95, 0.3, 0, 1.5) * 0.92, max(n - 0.56, 0.05 - n), 0.22), 0);
  // Wheels
  if (ax > 0.8) {
    const p = y - 0.08, w = z - 0.72, r = hypot(p, w), a = atan2(w, p);
    add(smax(r - 0.54, ax - 1.09, 0.05), 1);
    if (r < 0.42) {
      const f = abs(a - (PI / 3) * round(a / (PI / 3))) * r;
      carve(max(r - 0.4, 0.13 - r, 0.035 - f, 1.04 - ax), 0.015, 2);
    } else if (r < 0.6 && ax > 1.0) swell(0.015 * sin(a * 26));
  }
  if (n > 0.3) {
    const w = rect(x, v + 0.09, 0.83, 0.65, 0.5);
    carve(max(w, 0.42 - n), 0.05, 7);
    // Skull with a jagged lower edge
    const jag = 0.62 - 0.1 * abs(ax / 0.14 - 2 * round(ax / 0.28)) - 0.12 * x * x;
    add(smax(max(w + 0.03, -v - jag), n - 0.54 + 0.1 * x * x, 0.05), 3);
    if (material() === 3) {
      sink(max(disc(x + 0.38, v + 0.02, 0.24, 0.18), v - 0.0 + 0.18 * (x + 0.38)), 0.05, 4);
      sink(disc(x - 0.35 + 0.12 * (v + 0.02), v + 0.02, 0.17, 0.29), 0.05, 4);
      paint(disc(x + 0.35, v + 0.08, 0.09, 0.05), 5);
      paint(rect(x - 0.36 + 0.12 * (v + 0.0), v + 0.0, 0.033, 0.15, 0.03), 5);
      sink(poly(x + 0.02, v + 0.28, BRD_NOSE), 0.03, 6);
    }
    // Letters and studs
    raise(brdLetters(x, v) - 0.026, 0.05, 8);
    raise(min(brdHex(x - 0.56, v - 0.7, 0.1), brdHex(x - 0.72, v - 0.55, 0.1)), 0.05, 9);
  }
  // Beads
  if (v < -0.5 && n > 0.1) {
    const t = clamp(round(x / 0.13), -5, 5) * 0.13;
    raise(hypot(x - t, v + 0.88 - 0.35 * t * t) - 0.06, 0.06, 10);
    raise(disc(x, v + 1.0, 0.1, 0.08), 0.06, 10);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a1e' } });

// --- Resin Party: Ta-Da --------------------------------------------------------------------------------
// A plain sculpted key with a party popper going off on its top.

const TADA_BITS = [
  [-0.18, 0.27, -0.07, 0.33, -0.15, 0.44, -0.03, 0.5, -0.1, 0.61],
  [0.06, 0.22, 0.2, 0.37, 0.44, 0.47],
  [0.12, 0.02, 0.21, 0.11, 0.3, 0.01, 0.4, 0.11, 0.51, 0.04],
];
const tadaIcon = (x, w) => {
  // p runs up the cone from its tip, r across it
  const p = (x + 0.6) * 0.72 + (w + 0.44) * 0.69, r = (w + 0.44) * 0.72 - (x + 0.6) * 0.69;
  let d = max(abs(r) - 0.02 - 0.55 * p, -p, p - 0.52, 0.03 - abs(p - 0.17 - 0.5 * r * r), 0.03 - abs(p - 0.34 - 0.5 * r * r));
  d = min(d, abs(disc(p - 0.6, r, 0.1, 0.34)) - 0.035);
  for (const b of TADA_BITS) d = min(d, stinkhandPath(x, w, b) - 0.036);
  return min(d, disc(x + 0.37, w - 0.44, 0.05), disc(x - 0.2, w - 0.58, 0.05), disc(x - 0.3, w + 0.17, 0.05));
};

model('6f78b29a', 'Resin Party', 'Ta-Da', 'body top icon', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.05, 1.12), 0);
  paint(max(rect(x, y - 0.04, 0.64, 0.66, 0.14), 0.95 - z), 1);
  if (z > 0.95 && dist() < 0.05 && tadaIcon(x, y - 0.03) < 0) { swell(-0.012); paint(-1, 2); }
  return dist();
}, { step: 0.8, defaults: { icon: '#f4f3f0' } });

// --- Resin Party: Slicksters ---------------------------------------------------------------------------
// A low blank with wide steep skirts and a small scooped top, every edge rounded off smooth.

model('879b8b9d', 'Resin Party', 'Slicksters', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.6, 0.06, 0.1, 0.92), 0);
  paint(max(rect(x, y - 0.04, 0.5, 0.52, 0.12), 0.7 - z), 1);
  return dist();
}, { step: 0.8 });

// --- Resin Party: Electrostatic Jack -------------------------------------------------------------------
// A pumpkin lantern shut inside a clear key, seen through a frosted top; its sides show again through the slopes.

const JACK_RIBS = [0, 0.48, 0, 0.12], JACK_RIB = [0.13, 0.46, 0.2, 0.2], JACK_MOUTH = [0, -0.33, 0.1, -0.25, 0.2, -0.34, 0.31, -0.22, 0.37, -0.26], JACK_EYE = [-0.13, -0.04, 0.13, -0.04, 0.04, 0.12, -0.03, 0.12];

model('a1e42895', 'Resin Party', 'Electrostatic Jack', 'body glass jack line', { glass: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.12, 0.03, 0.98), 0);
  if (dist() < 0.05) {
    const t = rect(x, y - 0.05, 0.62, 0.64, 0.16), r = hypot(x, y);
    if (z > 0.88) {
      paint(t, 1);
      if (abs(t) < 0.05) swell(-0.02 * clamp(1 - abs(t) / 0.04));
      paint(r - 0.55, 2);
      if (r < 0.55) {
        paint(min(stinkhandPath(x, y, JACK_RIBS), stinkhandPath(ax, y, JACK_RIB)) - 0.02, 3);
        paint(stinkhandPath(ax, y, JACK_MOUTH) - 0.03, 3);
        paint(min(poly(ax - 0.26, y - 0.02, JACK_EYE), line(ax, y, 0.25, -0.02, 0.24, -0.1, 0.035), disc(x, y + 0.08, 0.045, 0.05)), 3);
      }
    }
    if (t > 0.04 && abs(ax - abs(y)) > 0.18) paint(abs(r - 0.75) - 0.06, 2);
  }
  return dist();
}, { step: 0.8 });

// --- Slime Scholar: G3RBL3 (gerble) --------------------------------------------------------------------
// A fat pillow of a key with its mouth poured shut. A small eye and a big one sit on the back edge.

const gerbleBlock = (x, y, z, top, soft, h, t, k) => smax(cap(x, y, z, top, soft, 0, h + 0.5), (z - h) * cos(t) - y * sin(t), k);
const GERBLE_PITS = [-0.52, 0.8, 0.08, -0.3, 0.88, 0.065, -0.05, 0.74, 0.09, 0.2, 0.9, 0.07, 0.42, 0.72, 0.09, -0.4, 0.56, 0.07, -0.14, 0.5, 0.085, 0.16, 0.6, 0.06, 0.5, 0.46, 0.07, -0.6, 0.34, 0.06, 0.3, 0.36, 0.065, 0.02, 0.3, 0.06];
const gerbleHoles = (x, y, z, deep, size, m) => { for (let i = 0; i < 36; i += 3) carve(ball(abs(x) - deep + 0.2 * GERBLE_PITS[i + 1], x > 0 ? y - GERBLE_PITS[i] : y + GERBLE_PITS[i] * 0.9, z - GERBLE_PITS[i + 1], GERBLE_PITS[i + 2] * size), 0.02, m); };

model('2ed78420', 'Slime Scholar', 'G3RBL3 (gerble)', 'body eye eyeb pit top', { eyeb: 'eye', pit: 'body', top: 'body' }, (x, y, z) => {
  const c = 0.913, s = 0.408, q = y * c + (z - 1.0) * s, n = (z - 1.0) * c - y * s;
  begin();
  add(gerbleBlock(x, y, z, 0.9, 0.3, 1.0, 0.42, 0.22), 0);
  if (dist() > 0.6) return dist() - 0.1;
  if (abs(x) > 0.6 && dist() < 0.15) gerbleHoles(x, y, z, 1.04, 1.05, 3);
  if (n > -0.3) {
    if (dist() < 0.05) paint(min(disc(abs(x) - 0.34, q - 0.06, 0.34, 0.3), rect(x, q - 0.16, 0.36, 0.14, 0)), 4);
    add(ball(x + 0.48, q - 0.72, n - 0.1, 0.225), 1);
    add(ball(x - 0.24, q - 0.74, n - 0.14, 0.285), 2);
  }
  return dist();
}, { step: 0.7 });

// --- Slime Scholar: 7 Crowned Princes (Garb/gle v1) ----------------------------------------------------
// Two eyes swelling up under a double brow, and below them a big slanting mouth filled to the lip.

model('7593f5b5', 'Slime Scholar', '7 Crowned Princes (Garb/gle v1)', 'body eye brow lip mouth pit', { eye: 'body', brow: 'body', lip: 'body', mouth: 'body', pit: 'body' }, (x, y, z) => {
  const c = 0.921, s = 0.389, q = y * c + (z - 0.98) * s, n = (z - 0.98) * c - y * s, b = q + 0.14 - 0.08 * x;
  begin();
  add(gerbleBlock(x, y, z, 0.88, 0.2, 0.98, 0.4, 0.18), 0);
  if (dist() > 0.6) return dist() - 0.1;
  if (abs(x) > 0.6 && dist() < 0.15) gerbleHoles(x, y, z, 1.03, 0.95, 5);
  if (n > -0.5) {
    melt(egg(x, q - 0.54, n + 0.02, 0.7, 0.32, 0.18), 0.12, 2);
    melt(hypot(disc(x - 0.04, b, 0.64, 0.5), n - 0.02) - 0.12, 0.1, 3);
    carve(egg(x - 0.04, b, n - 0.25, 0.62, 0.48, 0.33), 0.05, 4);
    // A lid arched over each eye
    const e = min(max(hypot(hypot(x + 0.34, q - 0.52) - 0.27, n - 0.1) - 0.085, 0.42 - q), max(hypot(hypot(x - 0.3, q - 0.58) - 0.26, n - 0.1) - 0.085, 0.48 - q));
    melt(e, 0.06, 2);
    add(ball(x + 0.34, q - 0.52, n - 0.11, 0.235), 1);
    add(ball(x - 0.3, q - 0.58, n - 0.12, 0.225), 1);
  }
  return dist();
}, { step: 0.8 });

// --- Slime Scholar: GARBLE V2.0 ------------------------------------------------------------------------
// A tall pitted key, its top one wide round bowl of a mouth, with a ball eye on each back corner.

model('5c8ed9ad', 'Slime Scholar', 'GARBLE V2.0', 'body eye mouth lip pit', { mouth: 'body', lip: 'body', pit: 'body' }, (x, y, z) => {
  const c = 0.955, s = 0.296, q = y * c + (z - 1.0) * s, n = (z - 1.0) * c - y * s, b = q + 0.02, r = hypot(x, b);
  begin();
  add(gerbleBlock(x, y, z, 0.78, 0.1, 1.0, 0.3, 0.12), 0);
  if (dist() > 0.6) return dist() - 0.1;
  if (abs(x) > 0.6 && dist() < 0.15) gerbleHoles(x, y, z, 1.02, 1.2, 4);
  if (n > -0.45) {
    melt(hypot(r - 0.63, n + 0.01) - 0.06, 0.06, 3);
    carve(egg(x, b, n - 0.08, 0.58, 0.58, 0.36), 0.04, 2);
    add(ball(x + 0.48, q - 0.76, n - 0.12, 0.24), 1);
    add(ball(x - 0.44, q - 0.78, n - 0.12, 0.24), 1);
  }
  return dist();
}, { step: 0.75 });

const furHash = (i, j) => { const h = sin(i * 127.1 + j * 311.7) * 43758.5; return h - floor(h); };

/** One layer of tufts, w wide and l long, lying along b: 0 between them, 1 on the crest of each. */
const furTufts = (a, b, w, l, s) => { const t = a / w, i = floor(t), f = (t - i - 0.5) * 2, u = b / l + furHash(i, s), g = u - floor(u); return (1 - f * f) * min(1, 5 * g) * (1.15 - 0.75 * g); };

/** Fur combed along b, in two layers that overlap; the hair wanders a little. */
const furCoat = (a, b, w, l, x, y, z) => {
  const k = 2.2 / w * 0.1, p = a + 0.9 * w * (noise(x * k, y * k, z * k, 11) - 0.5) * 2, q = b;
  return max(furTufts(p, q, w, l, 1), furTufts(p + w * 0.5, q + l * 0.4, w, l, 2) * 0.9);
};

// --- trmk: Pelt -------------------------------------------------------------------------------------------------------------------------------------------------
// A plain key grown over with short fur, combed outwards from the middle of the top and down all four sides.
// The crosses, hearts and wounds are painted in art20.js.

model('f01be74', 'trmk', 'Pelt', 'body', {}, (x, y, z) => {
  begin();
  const s = cap(x, y, z, 0.76, 0.13, 0.02, 0.98);
  add(s, 0);
  if (s < 0.08) {
    const w = 0.1, top = z > 0.88;
    // On the top the hair lies slantwise and turns about; on the sides it hangs straight down.
    const t = 0.5 + 0.7 * sin(x * 2.2 + 0.5) * cos(y * 1.8), c = cos(t), n = sin(t);
    const h = top ? furCoat(x * c + y * n, y * c - x * n, w, 0.34, x, y, z) : furCoat(abs(x) > abs(y) ? y : x, z, w, 0.36, x, y, z);
    swell(0.062 * h - 0.04);
  }
  return dist();
}, { step: 0.5 });

// --- trmk: Ominous Bighead ----------------------------------------------------------------------------------------------------------------------------------------
// A tin mask with its lid off: the brain swells out over the forehead and a long spike is driven down between two
// round lenses. An arched grille for a mouth, held in a jaw plate that climbs up both cheeks.

const BIGHEAD_JAW = [0, -0.62, 0.52, -0.62, 0.58, -0.82, 0.68, -0.95, 0.78, -0.86, 0.86, -0.48, 0.92, -0.18, 1.3, -0.08, 1.3, -1.06, 0, -1.06];

model('1175d0e9', 'trmk', 'Ominous Bighead', 'body brain spike eye mouth jaw slot', { spike: 'body', jaw: 'body', mouth: 'jaw', slot: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const block = wedge(x, y, z, 0.92, 0.18, 1.34, 0.36, 0.14);
  add(block, 0);
  if (n > -0.3) {
    // The forehead is flat, the cheeks run down to a point beside the mouth.
    melt(egg(x, v - 0.1, n - 0.2, 0.86, 0.72, 0.24), 0.12, 0);
    if (n > 0.1) {
      sink(disc(ax - 0.39, v - 0.1, 0.2), 0.055, 3, 0.012);
      raise(max(disc(x, v + 0.74, 0.55, 0.52), -0.92 - v), 0.045, 4, 0.03);
      const u = every(x, 5, 0.2), i = min(2, round(ax / 0.2));
      const gap = rect(u, v + 0.62 - 0.05 * (2 - i), 0.044, 0.2 - 0.045 * i, 0.044);
      raise(max(poly(ax, v, BIGHEAD_JAW), 0.012 - gap), 0.075, 5, 0.03);
      sink(gap, 0.09, 6, 0.012);
    } else raise(poly(ax, v, BIGHEAD_JAW), 0.085, 5, 0.03);
  }
  // Two halves of brain, folded over and over.
  if (z > 0.7) {
    let b = smin(egg(ax - 0.45, v - 0.82, n - 0.16, 0.53, 0.42, 0.42), smax(block - 0.03, 0.56 - 0.06 * cos(x * 1.6) - v, 0.1), 0.12);
    if (b < 0.12) {
      const g = noise(ax * 3.6 + 0.5 * sin(v * 7), v * 4, n * 3.6, 21) - 0.5, h = noise(ax * 3.4, v * 4.4, n * 3.4 + 3, 8) - 0.5;
      b += 0.11 * smooth(0.12, 0.0, min(abs(g), abs(h))) - 0.05;
    }
    add(b, 1);
    if (v > 0.6) carve(max(ax - 0.03, 0.2 - n), 0.07, 1);
  }
  add(tube(x, v, n, [0, 1.06, 0.38, 0.06, 0, 0.8, 0.57, 0.1, 0, 0.45, 0.51, 0.08, 0, -0.08, 0.42, 0.024]), 2);
  return dist();
}, { step: 0.6, defaults: { eye: '#c82434' } });

// --- trmk: Oak V2 ----------------------------------------------------------------------------------------------------------------------------------------------------
// The old block of wood again, its bark now a mask of long wavy planks with uneven ends, laid over a smooth
// round-cornered key. Deep round sockets with a glint at the bottom, and a small worn cross of a mouth.

model('f3073c8e', 'trmk', 'Oak V2', 'body base pupil socket mouth seam', { base: 'body', socket: 'body', mouth: 'seam', seam: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.36, 1.12, 0.28, 0.3), 1);
  if (n > -0.25) {
    const E = hypot(ax - 0.37, v - 0.12), bend = 0.7 * noise(x * 1.5 + 4, v * 1.7, 1, 9) + 0.09 * sin(v * 6 + x * 3) + 0.05 * sin(v * 13 + x * 9);
    const t = x * 4.1 + bend, i = floor(t), f = t - i - 0.5, h = noise(i * 3.7, 2, 1, 4), g = noise(i * 5.3, 7, 2, 6);
    const ends = max(ax - 0.94 + 0.05 * v * v, v - 0.8 - 0.1 * (h - 0.5) + 0.16 * f * f, -0.76 + 0.1 * (g - 0.5) + 0.18 * f * f - v);
    raise(ends, 0.11, 0, 0.06);
    if (n > 0.1) {
      if (material() === 0 && dist() < 0.05) {
        swell(-0.07 * smooth(0.38, 0.5, abs(f)));
        if (abs(f) > 0.445) paint(-1, 5);
      }
      // A raised lip round each socket.
      melt(hypot((E - 0.235) * 0.9, n - 0.4) - 0.05, 0.08, 0);
      carve(egg(ax - 0.37, v - 0.12, n - 0.48, 0.21, 0.21, 0.24), 0.03, 3);
      add(egg(ax - 0.36, v - 0.12, n - 0.26, 0.115, 0.13, 0.07), 2);
      if (dist() < 0.1) {
        sink(min(rect(x, v + 0.48, 0.17, 0.05, 0.04), line(x, v, 0.02, -0.38, 0.0, -0.58, 0.026)), 0.1, 4, 0.01);
      }
    }
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#e88428' } });

// --- Avocaps: Gluttony ---------------------------------------------------------------------------------------------------------------------------------------------------
// A drop of jelly that has eaten too much, sitting on a rough little rock with moss round its foot. Two cross
// eyes, slanting down towards each other. Something to eat lies beside it.

const GLUTTONY_TONGUES = [[0, 0.08, 2.24, 0.24], [-0.3, 0.0, 2.02, 0.2], [0.3, 0.02, 2.06, 0.2], [-0.16, 0.34, 2.1, 0.2], [0.2, 0.34, 2.06, 0.2], [-0.5, 0.1, 1.86, 0.17], [0.5, 0.12, 1.88, 0.17], [0.08, -0.24, 1.94, 0.16]];
const gluttonyRock = (guest) => (x, y, z) => {
  const ax = abs(x), b = z - 1.34;
  begin();
  // The rock, chipped all over.
  const r = smax(cap(x, y, z, 0.8, 0.08, 0, 0.9), max(x * 0.6 - y * 0.55 + z * 0.58 - 1.22, -x * 0.62 - y * 0.42 + z * 0.66 - 1.16, x * 0.5 + y * 0.3 + z * 0.8 - 1.26), 0.05);
  add(r, 1);
  if (r < 0.12) {
    const k = noise(x * 2 + z, y * 2, z * 3, 3), l = noise(x * 1.5 + 3, y * 1.5 + z, z * 4, 8);
    swell(0.17 * (k - 0.6) - 0.05 * smooth(0.06, 0.0, abs(l - 0.5)));
  }
  // Moss in tufts round the foot of the blob, and a patch further down the front.
  if (r < 0.3) {
    const a = atan2(y - 0.02, x), w = 0.075 * noise(x * 11, y * 11, z * 11, 6);
    add(hypot(hypot(x, y - 0.02) - 0.6 - 0.07 * sin(a * 5 + 1), z - 0.9 - 0.05 * sin(a * 7)) - 0.1 - 0.05 * sin(a * 4 + 2) - w, 2);
    add(egg(x + 0.5, y + 0.86, z - 0.5, 0.22, 0.1, 0.15) - w, 2);
    add(egg(ax - 0.56, y + 0.36, z - 1.02, 0.15, 0.14, 0.16) - w * 0.7, 2);
  }
  if (guest === 'flame') {
    // Two fried eggs at its foot; the flame leans back, its tongues licking up all round.
    for (const [a, b] of [[-0.6, -0.56], [-0.32, -0.7]]) { add(egg(x - a, y - b, z - 0.96, 0.18, 0.15, 0.13), 5); add(ball(x - a, y - b + 0.07, z - 1.02, 0.09), 4); }
    add(egg(x, y - 0.02, z - 1.28, 0.64, 0.62, 0.52), 0);
    for (const [a, b, h, r] of GLUTTONY_TONGUES) melt(tube(x, y, z, [a * 0.8, b * 0.8, 1.36, r, a * 1.02, b * 1.02, 1.36 + 0.55 * (h - 1.36), r * 0.72, a * 0.92, b * 0.92, h, 0.02]), 0.05, 0);
    add(limb(ax, y, z, 0.14, -0.58, 1.32, 0.44, -0.44, 1.46, 0.065, 0.06), 3);
    return dist();
  }
  if (guest === 'soot') {
    add(egg(x, y - 0.02, b, 0.6, 0.58, 0.5), 0);
    if (material() === 0 && dist() < 0.25) { const e = atan2(y - 0.02, x), u = atan2(b, hypot(x, y - 0.02)); swell(0.1 * (abs(sin(e * 7 + round(u * 5))) * abs(cos(u * 8)) - 0.3)); }
    add(ball(ax - 0.21, y + 0.54, b - 0.14, 0.18), 5);
    if (material() === 5) paint(ball(ax - 0.19, y + 0.68, b - 0.24, 0.1), 3);
    add(egg(x - 0.2, y + 0.2, b - 0.5, 0.09, 0.09, 0.07), 4);
    return dist();
  }
  add(ball(x - 0.38, y + 0.7, z - 0.94, 0.14), 4);
  add(ball(x - 0.63, y + 0.6, z - 0.95, 0.14), 5);
  add(egg(x, y - 0.02, b, 0.7, 0.68, 0.58), 0);
  add(limb(ax, y - 0.02, b, 0.15, -0.51, 0.36, 0.44, -0.37, 0.35, 0.042, 0.052), 3);
  return dist();
};

model('4fec85ab', 'Avocaps', 'Gluttony', 'body rock moss eye treat sweet', { treat: 'moss', sweet: 'treat', moss: 'rock' }, gluttonyRock(), { step: 0.6, defaults: { eye: '#17151a' }, shapes: {
  flame: { map: gluttonyRock('flame'), of: (name) => name.endsWith('Calcifer') },
  soot: { map: gluttonyRock('soot'), of: (name) => name === 'Soot sprites' },
} });

/** The jelly bell that Huxley and Lilith share: wide and square at the hem, round at the head, which leans back. */
const avoBell = (x, y, z, top, soft) => smax(cap(x, y - 0.2 * z, z, top, soft, 0, 1.88), (y + 0.5 * z - 1.12) * 0.89, 0.3);

/** A heart w wide, point down. */
const avoHeart = (x, v, w) => { const a = abs(x) / w, b = v / w; return (min(hypot(a - 0.42, b - 0.28) - 0.46, max(a * 0.76 + (0.18 - b) * 0.64 - 0.78, b - 0.3, -b - 1.1, a * 0.72 - b * 0.69 - 0.68))) * w; };

// --- Avocaps: Huxley ---------------------------------------------------------------------------------------------------------------------------------------------------------
// A bear poured out of jelly: small round ears on a head that slides straight into a wide square lap, a sleepy
// snout, and both arms folded round a heart.

model('caf3a61e', 'Avocaps', 'Huxley', 'body ear eye nose heart', { ear: 'body', nose: 'eye', heart: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(avoBell(x, y, z, 0.58, 0.4), 0);
  if (z > 1.2) melt(egg(ax - 0.5, v - 0.84, n - 0.78, 0.16, 0.17, 0.12), 0.06, 1);
  if (n > 0) {
    // Cheeks, then the snout on top of them.
    melt(egg(x, v - 0.36, n - 0.62, 0.58, 0.3, 0.2), 0.14, 0);
    melt(egg(x, v - 0.2, n - 0.8, 0.31, 0.2, 0.17), 0.05, 0);
    melt(tube(ax, v, n, [0.8, 0.06, 0.34, 0.15, 0.78, -0.28, 0.46, 0.15, 0.46, -0.5, 0.62, 0.12]), 0.08, 0);
    raise(disc(ax - 0.27, v - 0.5, 0.085, 0.09), 0.035, 2, 0.05);
    add(egg(x, v - 0.28, n - 0.95, 0.095, 0.07, 0.06), 3);
    if (n > 0.7) carve(tube(ax, v, n, [0, 0.22, 0.98, 0.02, 0.02, 0.13, 0.96, 0.02, 0.13, 0.1, 0.92, 0.016]), 0.02);
    add(smax(avoHeart(x - 0.02, v + 0.32, 0.31), abs(n - 0.65) - 0.11, 0.1), 4);
  }
  return dist();
}, { step: 0.7 });

// --- Avocaps: Lilith -----------------------------------------------------------------------------------------------------------------------------------------------------------
// A little imp under a sheet of jelly: two small horns, a wide pale skull with a knob for each ear and a scalloped
// row of teeth, a bow tie, and round hands held out at either side.

model('14ab9f4a', 'Avocaps', 'Lilith', 'body horn skull eye bow hand', { horn: 'body', hand: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(avoBell(x, y, z, 0.52, 0.5), 0);
  if (z > 1.2) melt(limb(ax, v, n, 0.42, 0.8, 0.68, 0.52, 1.0, 0.71, 0.165, 0.045), 0.04, 1);
  if (n > 0) {
    melt(egg(x, v - 0.3, n - 0.5, 0.6, 0.5, 0.28), 0.14, 0);
    // The mask, bent round the face: wide at the brow, with four blunt teeth below.
    const q = n - 0.78 + 0.28 * x * x, brow = disc(x, v - 0.36, 0.63, 0.36);
    const jaw = max(ax - 0.33, -(v + 0.05) + 0.045 * cos(ax * 29 - 3.1), v - 0.4);
    add(smax(smin(brow, jaw, 0.12), abs(q) - 0.12, 0.12), 2);
    add(egg(ax - 0.67, v - 0.27, n - 0.6, 0.13, 0.11, 0.11), 2);
    if (n > 0.55) {
      carve(egg(ax - 0.26, v - 0.34, q - 0.17, 0.165, 0.145, 0.13), 0.03, 3);
      carve(min(limb(ax, v, q, 0, 0.06, 0.14, 0, -0.1, 0.12, 0.024), limb(ax, v, q, 0.17, 0.04, 0.14, 0.17, -0.1, 0.12, 0.022)), 0.02, 2);
    }
    // Bow and hands.
    add(smax(max(ax - 0.4, abs(v + 0.3) - 0.08 - 0.3 * ax), abs(n - 0.7) - 0.09, 0.08), 4);
    add(egg(x, v + 0.3, n - 0.78, 0.1, 0.1, 0.08), 4);
    melt(ball(ax - 0.7, v + 0.22, n - 0.52, 0.19), 0.04, 5);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a20', skull: '#f4eee2' } });

/** A finger, or a whole hand of them: a flat list of tips, all from one palm. */
const beastFingers = (x, y, z, px, py, pz, tips, r) => { let d = 9; for (let i = 0; i < tips.length; i += 3) d = min(d, limb(x, y, z, px, py, pz, tips[i], tips[i + 1], tips[i + 2], r, r * 0.86)); return d; };

// --- Blank Beast Caps: Insider -------------------------------------------------------------------------------------------------------------------------------------------------------
// A key cut open and badly bandaged up again: the back of the top is a lid held down by a strap, strips of
// bandage and a coil of guts run across the gap and down both flanks, and two hands hold on to the front lip.

const INSIDER_LOW = [-0.36, -0.82, 1.08, -0.66, -1.0, 0.72, -0.86, -0.98, 0.68], INSIDER_HIGH = [0.45, -0.04, 1.3, 0.65, 0.0, 1.36, 0.83, -0.08, 1.34];

model('47b6d4d', 'Blank Beast Caps', 'Insider', 'body lid strap wrap brain gore lip hand rim', { lid: 'body', strap: 'lid', wrap: 'strap', brain: 'wrap', gore: 'brain', lip: 'lid', hand: 'strap', rim: 'body' }, (x, y, z) => {
  const ax = abs(x), s = cap(x, y, z, 0.67, 0.07, 0.02, 1.06), u = y + 0.65 + 0.34 * (1.06 - z), a = x + sign(x) * max(0, 1.0 - z);
  begin();
  // The key itself, open from the lip to the lid down to a third of its height.
  add(smax(s, smin(u - 0.16, z - 0.3 + 0.3 * u, 0.04), 0.04), 0);
  add(smax(s, 0.97 - u, 0.03), 0);
  add(s + 0.1, 5);
  // The lid, with its own thin rim below.
  add(smax(s - 0.045, max(0.9 - u, 0.8 - z), 0.05), 1);
  add(smax(s - 0.02, max(0.9 - u, 0.7 - z), 0.03), 8);
  if (s < 0.25 && u < 1.1 && u > 0.05) {
    // Three bandages, the middle one crooked.
    add(smax(s - 0.015, max(abs(u - 0.83) - 0.05, 0.3 - z), 0.035), 3);
    add(smax(s - 0.05, max(abs(u - 0.705 - 0.06 * x) - 0.052, 0.26 - z), 0.035), 3);
    add(smax(s - 0.02, max(abs(u - 0.575 + 0.02 * x) - 0.052, 0.22 - z), 0.035), 3);
    // The guts, one long loop back and forth, never twice the same.
    const t = a + 0.06 * sin(u * 9) + 0.04 * sin(a * 5), i = floor(t / 0.2), p = t - (i + 0.5) * 0.2, q = (u - 0.345 - 0.03 * sin(a * 6)) * (i & 1 ? 1 : -1);
    add(max(hypot(q > 0.04 ? hypot(p, q - 0.04) - 0.1 : hypot(0.1 - abs(p), min(0, q + 0.04)), s - 0.03) - 0.076, 0.16 - z), 4);
  }
  if (z > 0.8) {
    add(smax(s - 0.1, max(abs(x) - 0.09, 0.5 - u), 0.03), 2);
    add(smax(s - 0.065, max(rect(x, u + 0.1, 0.68, 0.29, 0.12), 0.84 - z), 0.05), 6);
  }
  if (x < -0.2) add(min(limb(x, y, z, -0.9, -0.62, 0.8, -0.7, -0.7, 1.04, 0.1, 0.12), beastFingers(x, y, z, -0.68, -0.72, 1.06, INSIDER_LOW, 0.085)), 7);
  if (x > 0.2) add(min(limb(x, y, z, 0.4, -0.4, 1.14, 0.66, -0.33, 1.16, 0.09, 0.12), beastFingers(x, y, z, 0.62, -0.33, 1.18, INSIDER_HIGH, 0.082)), 7);
  return dist();
}, { step: 0.6 });

// --- Blank Beast Caps: SnoOper V.2 -------------------------------------------------------------------------------------------------------------------------------------------------------
// The thing in the key again, now under a tall glass lid: two round eyes over the front lip, the right one larger,
// square teeth, a tongue hanging out, one hand up with its fingers spread and the other hooked over the corner.

const SNOOPER_UP = [-1.02, -0.62, 1.12, -0.9, -0.6, 1.32, -0.72, -0.62, 1.38, -0.55, -0.66, 1.32], SNOOPER_OVER = [0.98, -0.94, 0.62, 1.1, -0.76, 0.66, 0.84, -1.04, 0.56, 0.5, -0.92, 0.82];

model('6265381d', 'Blank Beast Caps', 'SnoOper V.2', 'body lid eye pupil hand tooth dark tongue lip', { lid: 'body', hand: 'body', tooth: 'eye', lip: 'body' }, (x, y, z) => {
  begin();
  const s = cap(x, y, z, 0.74, 0.14, 0.02, 1.14), u = y + 0.74 + 0.24 * (1.14 - z);
  // The front of the key has come away as a jaw; everything behind it is the glass.
  add(smax(s, max(u - 0.3, z - 0.74), 0.06), 0);
  add(smax(s - 0.025, max(u - 0.3, abs(z - 0.65) - 0.13), 0.05), 8);
  add(s + 0.08, 6);
  add(smax(s - 0.01, max(0.34 - u, 0.5 - z - 0.5 * u), 0.08), 1);
  add(smax(s - 0.01, 0.4 - u, 0.05), 1);
  if (y < 0.1) {
    add(min(ball(x + 0.22, y + 0.68, z - 0.96, 0.235), ball(x - 0.25, y + 0.68, z - 1.0, 0.3)), 2);
    paint(min(ball(x + 0.25, y + 0.85, z - 1.12, 0.13), ball(x - 0.22, y + 0.88, z - 1.2, 0.165)), 3);
    add(min(box(x + 0.4, y + 0.88, z - 0.8, 0.09, 0.07, 0.11, 0.02), box(x + 0.19, y + 0.93, z - 0.77, 0.08, 0.06, 0.08, 0.02), box(x + 0.01, y + 0.93, z - 0.8, 0.09, 0.06, 0.11, 0.02)), 5);
    const t = tube(x, y, z, [-0.56, -0.76, 0.82, 0.13, -0.58, -0.93, 0.76, 0.15, -0.6, -1.0, 0.55, 0.16]);
    add(t, 7);
    if (t < 0.05) carve(tube(x, y, z, [-0.56, -0.86, 0.98, 0.022, -0.58, -1.08, 0.84, 0.026, -0.6, -1.17, 0.58, 0.02]), 0.04, 7);
    if (x < -0.3) add(min(limb(x, y, z, -0.92, -0.7, 0.78, -0.78, -0.7, 1.0, 0.09, 0.14), beastFingers(x, y, z, -0.78, -0.7, 1.0, SNOOPER_UP, 0.072)), 4);
    else if (x > 0.2) add(min(limb(x, y, z, 0.62, -0.8, 0.88, 0.86, -0.76, 0.84, 0.09, 0.12), beastFingers(x, y, z, 0.84, -0.78, 0.84, SNOOPER_OVER, 0.07)), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ee', pupil: '#17151a', dark: '#2a2328', tongue: '#e85c70' } });

// --- Blank Beast Caps: Insider V.2 -------------------------------------------------------------------------------------------------------------------------------------------------------
// Split down the middle this time. The left half is glass, bandaged, with a row of teeth showing under the last
// strip; the right half is a solid slab that two hands are pushing up and out of the key.

model('c840c63b', 'Blank Beast Caps', 'Insider V.2', 'body slab base wrap tooth gum hand tongue lip', { slab: 'body', base: 'body', lip: 'base', tongue: 'gum' }, (x, y, z) => {
  const s = cap(x, y, z, 0.76, 0.1, 0.02, 1.08), u = y + 0.76 + 0.24 * (1.08 - z);
  begin();
  add(smax(s, z - 0.52, 0.04), 2);
  add(smax(s, max(x + 0.02, 0.44 - u), 0.04), 0);
  add(smax(s, max(x + 0.02, u - 0.2), 0.05), 8);
  add(smax(s + 0.07, x + 0.02, 0.04), 5);
  if (x < 0.1 && s < 0.3) {
    for (let i = 0; i < 3; i++) add(smax(s - 0.03 - 0.02 * (i & 1), max(abs(u - 0.56 - 0.16 * i - (i === 1 ? 0.12 : 0.02) * (x + 0.4)) - 0.062, x + 0.03, 0.2 - z), 0.04), 3);
    const c = every(x + 0.38, 4, 0.165);
    if (z > 0.7) add(egg(c, u - 0.36, s, 0.082, 0.1, 0.07), 4);
    else if (x < -0.6) add(egg(every(z - 0.55, 3, 0.165), u - 0.36, s, 0.09, 0.1, 0.07), 4);
  }
  // The slab, standing proud of the key at the top and at the front.
  add(box(x - 0.43, (y + 0.1) * 0.995 + (z - 1.04) * 0.1, (z - 1.04) * 0.995 - (y + 0.1) * 0.1, 0.39 - 0.06 * (z - 0.9), 0.85, 0.2, 0.06), 1);
  add(limb(x, y, z, 0.0, -0.42, 1.08, 0.0, 0.16, 1.12, 0.065, 0.065), 7);
  // One hand comes out of the seam and lies across the slab, the other holds its front edge from below.
  if (z > 0.95) {
    add(egg(x + 0.08, y - 0.4, z - 1.16, 0.16, 0.24, 0.12), 6);
    for (let i = 0; i < 3; i++) add(tube(x, y, z, [-0.02, 0.24 + 0.17 * i, 1.24, 0.075, 0.18, 0.24 + 0.18 * i, 1.35, 0.078, 0.42 + 0.03 * (i & 1), 0.22 + 0.19 * i, 1.33, 0.07]), 6);
  }
  if (y < -0.6 && x > 0) for (let i = 0; i < 4; i++) { const f = 0.2 + 0.18 * i; add(tube(x, y, z, [f, -0.98, 0.62, 0.075, f + 0.01, -1.06, 0.88, 0.078, f + 0.02, -0.9 + 0.03 * abs(i - 1.5), 1.08, 0.068]), 6); }
  return dist();
}, { step: 0.6, defaults: { hand: '#eceae6', tooth: '#f4ece4', gum: '#c83c50' } });

// --- DELLA KEY: 7. Nexx (Obeedose) -----------------------------------------------------------------------------------------------------------------------------------------------------------
// A cat out of an old cartoon, grown out of a shaggy key: pie-cut eyes in thick goggles, one torn ear and a round
// button where the other was, and a grin with far too many teeth. A bow lies loose on its chest.

const NEXX_EAR = [-0.92, 0.5, -0.82, 1.16, -0.26, 0.8], NEXX_INNER = [-0.79, 0.64, -0.76, 1.0, -0.44, 0.79], NEXX_MOUTH = [-0.3, -0.1, 0, -0.1, 0.28, -0.14, 0.52, -0.07, 0.7, 0.07, 0.67, -0.12, 0.58, -0.3, 0.44, -0.43, 0.24, -0.53, 0, -0.56, -0.3, -0.56];

model('f7c44868', 'DELLA KEY', '7. Nexx (Obeedose)', 'body rim eye pupil lip tooth cheek ear button knob bow whisker mouth', { ear: 'rim', button: 'rim', knob: 'button', bow: 'rim', whisker: 'rim', lip: 'rim', mouth: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const s = wedge(x, y, z, 0.86, 0.14, 1.06, 0.3, 0.16);
  add(s, 0);
  if (n > -0.35) {
    melt(egg(x + 0.08, v - 0.2, n - 0.18, 0.76, 0.76, 0.36), 0.12, 0);
    melt(smax(poly(x, v, NEXX_EAR) - 0.03, abs(n - 0.24) - 0.12, 0.1), 0.08, 0);
  }
  // Shaggy all over, except where the face is.
  if (dist() < 0.09) {
    const side = abs(x) - 0.06 > abs(y) && n < 0.2;
    swell(0.1 * furCoat(side ? y : x + 0.25 * v * x, side ? z : v, 0.17, 0.42, x, y, z) - 0.06);
  }
  if (n > 0) {
    raise(poly(x, v, NEXX_INNER), 0.03, 7, 0.03);
    // The face is turned a little: p and q are its own axes.
    const p = (x + 0.1) * 0.988 - v * 0.156, q = v * 0.988 + (x + 0.1) * 0.156, ap = abs(p);
    const e = abs(p + 0.03) - 0.22, d = disc(e, q - 0.36, 0.165, 0.26);
    add(egg(e, q - 0.36, n - 0.53, 0.165, 0.26, 0.1), 2);
    if (material() === 2) { const side = p < -0.03 ? p + 0.25 : p - 0.19; paint(max(disc(side - 0.02, q - 0.32, 0.105, 0.17), -poly(side, q, [-0.16, 0.5, 0.03, 0.38, -0.16, 0.3])), 3); }
    add(hypot(d, n - 0.57) - 0.045, 1);
    // Mouth, teeth in two rows, lips.
    const m = poly(ap, q, NEXX_MOUTH);
    if (m < 0.2) {
      raise(m, 0.03, 12, 0.02);
      const c = every(p, 8, 0.15), i = round(p / 0.15 + 0.5);
      add(smax(egg(c, q + 0.22 - 0.24 * p * p, n - 0.55, 0.074, 0.165 - 0.03 * (i & 1), 0.09), m + 0.01, 0.02), 5);
      const c2 = every(p + 0.02, 7, 0.14);
      add(smax(egg(c2, q + 0.5 - 0.75 * p * p, n - 0.53, 0.066, 0.105, 0.08), m + 0.01, 0.02), 5);
      add(hypot(m, n - 0.57) - 0.05, 4);
    }
    add(egg(ap - 0.28, q + 0.02, n - 0.54, 0.24, 0.105, 0.13), 6);
    add(egg(p, q + 0.07, n - 0.6, 0.085, 0.06, 0.07), 4);
    for (let i = 0; i < 3; i++) add(limb(ap, q, n, 0.6 + 0.02 * i, 0.12 - 0.09 * i, 0.48, 0.88, 0.24 - 0.14 * i, 0.44, 0.036, 0.03), 11);
    // The button.
    const bx = x - 0.62, bv = v - 0.6, R = hypot(bx, bv);
    add(egg(bx, bv, n - 0.36, 0.34, 0.34, 0.22) - 0.012 * sin(atan2(bv, bx) * 5 + 1), 8);
    add(hypot(R - 0.15, n - 0.54) - 0.05, 8);
    add(egg(bx, bv, n - 0.56, 0.12, 0.12, 0.1), 9);
    // The bow.
    const wx = (x - 0.42) * 0.99 - (v + 0.8) * 0.12, wv = (v + 0.8) * 0.99 + (x - 0.42) * 0.12;
    raise(min(disc(abs(wx) - 0.2, abs(wv) - 0.065, 0.11, 0.09), max(abs(wx) - 0.22, abs(wv) - 0.05 - 0.2 * abs(wx))), 0.1, 10, 0.05);
  }
  return dist();
}, { step: 0.6, defaults: { rim: '#c4c2c4', pupil: '#17151a', tooth: '#f4f1ec', cheek: '#f4f1ec', eye: '#f4f1ec' } });

// --- DELLA KEY: 9. Global warming [END] ------------------------------------------------------------
// A glass cube with a drowned city in it: the name of the place on a dark plinth, the water's surface on top.
// The buildings are painted in art20.js.

const drownedBlock = (towers) => (x, y, z) => {
  begin();
  // The front leans back a little, or the scene behind it would hardly be seen from above.
  const f = -(y + 0.88 - 0.3 * z) * 0.958;
  // Long ripples, standing up a little at the rim.
  const q = y * 0.88 - x * 0.46, wave = z > 1.22 ? 0.04 * sin(q * 11 + 6 * noise(x * 1.8, y * 1.8, 2, 4)) + 0.05 * sin(x * 4 + y * 2) : 0;
  add(smax(max(rect(x, y, 0.88, 0.88, 0.03), f), max(z - 1.5 - wave, -z), 0.02), 0);
  if (z > 0.6) paint(-1, 1);
  if (z > 1.32 && max(abs(x), abs(y)) < 0.86 && f < -0.02) paint(-1, 2);
  if (towers && z > 1.3) {
    // Two roofs still stand clear of the water, one with a spire.
    add(max(box(x - 0.2, y - 0.6, z - 1.6, 0.1, 0.1, 0.16, 0.02), -9), 3);
    add(smin(box(x - 0.2, y - 0.6, z - 1.76, 0.06, 0.06, 0.06, 0.01), limb(x, y, z, 0.2, 0.6, 1.78, 0.2, 0.6, 1.92, 0.03, 0.012), 0.02), 3);
    add(box(x + 0.12, y - 0.7, z - 1.55, 0.09, 0.09, 0.14, 0.02), 3);
  }
  return dist();
};

model('2a3f79d0', 'DELLA KEY', '9. Global warming [END]', 'body glass water tower', { glass: 'body', water: 'body' }, drownedBlock(false), { step: 0.7, shapes: {
  newyork: { map: drownedBlock(true), of: (name) => name === '1. New York' },
} });

// --- DELLA KEY: 4. Mooly ---------------------------------------------------------------------------
// A calf as square as a loaf, with a woolly fringe down to its eyes, a ring in its nose and a bell on a bow.

model('3f88255c', 'DELLA KEY', '4. Mooly', 'body face ear eye nose ring cheek bow bell hand horn spot', { ear: 'spot', hand: 'body', spot: 'body', cheek: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 1.0, 0.36, 1.26, 0.4, 0.34), square(x, y) * 0.96 - 0.92 - 0.12 * smooth(0, 0.5, z), 0.16), 0);
  melt(egg(x, v - 0.3, n - 0.02, 0.98, 0.72, 0.5), 0.2, 0);
  melt(egg(x, v + 0.5, n - 0.06, 0.92, 0.52, 0.44), 0.2, 0);
  if (dist() > 0.6) return dist() - 0.3;
  // Wool in soft lumps over the crown.
  if (v > 0.35 && dist() < 0.15) swell(0.13 * (noise(x * 4.5, v * 4.5, n * 3, 3) - 0.4) * smooth(0.35, 0.55, v));
  if (n > -0.2) {
    const pane = smax(disc(x, v + 0.0, 0.86, 0.41), v - 0.36, 0.08);
    carve(max(pane, 0.1 - n), 0.06, 0);
    add(max(egg(x, v + 0.02, n - 0.02, 1.06, 0.86, 0.48), pane - 0.01), 1);
    // The fringe hangs over the top of the face in five curls.
    melt(egg(every(x, 5, 0.31), v - 0.46 + 0.16 * x * x, n - 0.36 + 0.16 * x * x, 0.19, 0.19, 0.18), 0.1, 0);
    melt(egg(every(x, 4, 0.36), v - 0.7 + 0.12 * x * x, n - 0.28 + 0.12 * x * x, 0.24, 0.19, 0.16), 0.12, 0);
    add(egg(ax - 0.38, v - 0.1, n - 0.45, 0.09, 0.125, 0.07), 3);
    add(egg(x, v + 0.09, n - 0.53, 0.225, 0.15, 0.12), 4);
    add(tube(ax, v, n, [0.11, -0.07, 0.63, 0.045, 0.1, -0.18, 0.66, 0.047, 0, -0.23, 0.67, 0.047]), 5);
    add(egg(ax - 0.64, v + 0.08, n - 0.36, 0.125, 0.17, 0.09), 6);
    // Bow and bell.
    add(egg(ax - 0.12, v + 0.4, n - 0.53, 0.11, 0.085 + 0.02 * smooth(0, 0.12, ax - 0.06), 0.07), 7);
    add(ball(x, v + 0.4, n - 0.58, 0.055), 7);
    const b = v + 0.65;
    add(smax(hypot(x, n - 0.5) - 0.085 - 0.1 * smooth(0.12, -0.16, b), abs(b) - 0.16, 0.05), 8);
    add(ball(x, v + 0.83, n - 0.52, 0.055), 8);
    // Trotters.
    add(egg(ax - 0.62, v + 0.52, n - 0.42, 0.15, 0.115, 0.12), 9);
    paint(max(disc(x - 0.08, v + 1.02, 0.3, 0.1), 0.02 - n), 11);
  }
  { add(limb(ax, v, n, 0.72, 0.62, 0.24, 0.82, 0.92, 0.46, 0.13, 0.035), 10); }
  // Spots, raised a little, on both flanks.
  if (ax > 0.8) {
    const s = min(disc(y - 0.16, z - 0.86, 0.22, 0.33), disc(y + 0.3, z - 0.3, 0.14, 0.2), disc(y - 0.62, z - 0.4, 0.15, 0.2));
    raise(s, 0.035, 11, 0.04);
  }
  // Ears, level with the cheeks.
  add(egg((ax - 0.93) * 0.97 - (v - 0.05) * 0.24, (v - 0.05) * 0.97 + (ax - 0.93) * 0.24, n - 0.26, 0.09, 0.18, 0.13), 2);
  return dist();
}, { step: 0.7, defaults: { eye: '#1c191c', nose: '#f7b09a', ring: '#f4bc34', horn: '#f6cf94' } });

// --- Ritual Master: Protoplasmoid v3 (Un-encapsulated) ---------------------------------------------
// The skull without its block of resin: it rides on a heap of slime that runs out at the four corners,
// one side of it further gone than the other, and the tongue hangs down the front.

// How much larger than its own drawing the skull is.
const PROTO_V3_SKULL = 1.12;
const protoRunnels = [[0.46, -0.84, 0.62, 0.48, -0.98, 0.08], [0.88, -0.42, 0.6, 0.98, -0.46, 0.08], [0.86, 0.28, 0.66, 0.98, 0.32, 0.08]];

model('3b6c5737', 'Ritual Master', 'Protoplasmoid v3 (Un-encapsulated)', 'body skull eye eyeb socket nose tooth tongue', { skull: 'body', eyeb: 'eye', socket: 'body', nose: 'socket', tooth: 'skull', tongue: 'body' }, (x, y, z) => {
  const Z = z - 0.6;
  let ax = abs(x), v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.0, 0.14, 0.3), 0);
  add(cap(x, y, z, 0.88, 0.18, 0, 0.72), 0);
  // Corners drawn out like wax, and runnels between them.
  melt(limb(ax, abs(y), z, 0.66, 0.66, 0.6, 0.93, 0.93, 0.14, 0.26, 0.2), 0.16, 0);
  for (const [a, b, c, d, e, f] of protoRunnels) melt(limb(ax, y, z, a, b, c, d, e, f, 0.15, 0.13), 0.1, 0);
  if (dist() < 0.1) swell(0.08 * (noise(x * 5, y * 5, z * 3.2, 6) - 0.5));
  if (n > -0.5) {
    v = (v + 0.06) / PROTO_V3_SKULL;
    n = (n - 0.1) / PROTO_V3_SKULL + 0.1;
    x /= PROTO_V3_SKULL;
    ax /= PROTO_V3_SKULL;
    // Cranium, brow, cheekbones, upper jaw.
    melt(egg(x, v - 0.52, n - 0.1, 0.74, 0.52, 0.52), 0.05, 1);
    melt(egg(x, v - 0.05, n - 0.14, 0.62, 0.42, 0.36), 0.08, 1);
    if (n > -0.05) {
      melt(tube(ax, v, n, [0.1, 0.5, 0.56, 0.08, 0.42, 0.6, 0.5, 0.09, 0.72, 0.44, 0.3, 0.09, 0.78, 0.16, 0.2, 0.09]), 0.07, 1);
      melt(tube(ax, v, n, [0.2, 0.0, 0.52, 0.08, 0.46, -0.06, 0.44, 0.08, 0.76, 0.06, 0.24, 0.1]), 0.05, 1);
      melt(egg(x, v + 0.17, n - 0.3, 0.42, 0.19, 0.24), 0.06, 1);
      carve(egg(ax - 0.44, v - 0.26, n - 0.52, 0.24, 0.24, 0.28), 0.04, 4);
      add(ball(ax - 0.43, v - 0.26, n - 0.34, 0.165), x < 0 ? 2 : 3);
      // The nose has rotted into a tall gap with struts in it.
      carve(max((ax + 0.3 * (v - 0.2) - 0.15) * 0.94, abs(v - 0.2) - 0.24, 0.4 - n), 0.03, 5);
      add(limb(x, v, n, 0, 0.42, 0.52, 0, -0.02, 0.52, 0.03), 1);
      add(max(limb(ax, v, n, 0, 0.12, 0.5, 0.16, 0.02, 0.48, 0.025), ax - 0.2), 1);
      if (v < 0.42 && dist() < 0.05 && material() === 1) swell(0.05 * (noise(x * 8, v * 8, n * 8, 4) - 0.5));
      // Hollows under the cheekbones.
      carve(egg(ax - 0.56, v + 0.2, n - 0.34, 0.15, 0.1, 0.16), 0.05, 4);
      carve(max(rect(x, v + 0.46, 0.4, 0.13, 0.08), 0.12 - n), 0.05, 4);
      const t = 0.3 * x * x, u = every(x, 7, 0.125), i = round((x - u) / 0.125);
      add(limb(u, v, n, 0, -0.24 + t, 0.5 - t, 0.02 * sin(i * 5), -0.37 + t - 0.03 * sin(i * 2.6), 0.53 - t, 0.07, 0.03), 6);
    }
  }
  if (y < -0.3 && z < 0.9) {
    const d = min(limb(x, y, z, 0, -0.66, 0.6, 0, -0.95, 0.44, 0.17), limb(x, y, z, 0, -0.95, 0.44, 0, -1.03, 0.14, 0.17, 0.12));
    add(d + 0.045 * smooth(0.05, 0, ax) - 0.01 * sin(ax * 30), 7);
  }
  return dist();
}, { step: 0.62, defaults: { nose: '#1c161c' } });

// --- Ritual Master: Bird Watcher (Un-encapsulated) -------------------------------------------------
// An owl's mask pressed into a square key: two deep scaly bowls, a ridge that runs down into the beak,
// and folds of cloth hanging away on both sides. The upper corners stand up like ear tufts.

model('e2c1b72c', 'Ritual Master', 'Bird Watcher (Un-encapsulated)', 'body mask bowl eye beak fold', { mask: 'body', bowl: 'body', beak: 'mask', fold: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.1, 1.12, 0.3, 0.2), 0);
  melt(limb(ax, v, n, 0.6, 0.72, 0.06, 0.98, 0.92, 0.0, 0.2, 0.06), 0.12, 0);
  carve(max(egg(x, v - 1.04, n - 0.3, 0.16, 0.2, 0.3), -0.1), 0.12, 0);
  if (n > -0.15) {
    // Lower edge of the mask: high at the sides, running down into the beak.
    const edge = v + 0.34 - 0.34 * ax + 0.5 * clamp(1 - ax / 0.5) ** 1.5;
    const s = dist();
    if (s < 0.25) {
      add(smax(s - 0.1, -edge, 0.09), 1);
      if (edge < 0.05) {
        // Folds, one behind the other.
        const f = v + 0.62 - 0.9 * (ax - 0.46) ** 2, g = v + 0.92 - 0.7 * (ax - 0.46) ** 2;
        melt(max(s - 0.075 * smooth(-0.13, -0.02, f) * smooth(0.22, 0.0, f) - 0.075 * smooth(-0.14, -0.02, g) * smooth(0.22, 0.02, g), edge - 0.02), 0.02, 5);
      }
    }
    // Bowls with a floor of small scales.
    const u = (ax - 0.49) * 0.97 + (v - 0.33) * 0.2, w = (v - 0.33) * 0.97 - (ax - 0.49) * 0.2;
    const e = disc(u, w, 0.39 + 0.08 * w, 0.47);
    carve(smax(e, 0.24 - n, 0.08), 0.05, 2);
    if (material() === 2 && dist() < 0.05) { const a = atan2(v - 0.37, ax - 0.48), r = hypot(ax - 0.48, v - 0.37); swell(0.034 * cos(a * 11 + (r > 0.27 ? 1.6 : 0)) * smooth(0.16, 0.2, r) * smooth(0, 0.03, abs(r - 0.27))); }
    melt(hypot(e - 0.02, n - 0.38) - 0.06, 0.05, 1);
    add(ball(ax - 0.48, v - 0.37, n - 0.28, 0.16), 3);
    // Brow, ridge and beak.
    melt(tube(x, v, n, [0, 0.8, 0.26, 0.07, 0, 0.46, 0.38, 0.11, 0, 0.0, 0.48, 0.16, 0, -0.44, 0.54, 0.155, 0, -0.84, 0.44, 0.05]), 0.1, 1);
    if (material() === 1) paint(max(v + 0.56, ax - 0.2), 4);
  }
  return dist();
}, { step: 0.7 });

// --- Ritual Master: Husk ---------------------------------------------------------------------------
// A dried-out head that is the whole key: a brow like a pair of wings, sunken eyes, plates of bone for cheeks,
// and a wide mouth of long teeth over a jaw as thick as a tire.

model('f18421b3', 'Ritual Master', 'Husk', 'body rim socket eye nose cheek gum tooth jaw', { rim: 'body', socket: 'body', nose: 'socket', cheek: 'body', gum: 'socket', jaw: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 1.0, 0.34, 1.4, 0.3, 0.3), hypot(x * 0.84, y * 0.8, z * 0.4) - 0.96, 0.24), 0);
  melt(egg(x, v - 0.02, n + 0.04, 1.02, 1.02, 0.5), 0.14, 0);
  if (dist() > 0.5) return dist() - 0.25;
  if (n > -0.3) {
    // Mouth first: a band that curls up at the ends.
    const m = v + 0.36 - 0.2 * x * x;
    carve(max(abs(m) - 0.17 * smooth(1.06, 0.7, ax), 0.28 - 0.4 * x * x - n), 0.05, 6);
    // Jaw.
    melt(tube(ax, v, n, [0, -0.75, 0.34, 0.2, 0.5, -0.73, 0.26, 0.2, 0.88, -0.58, 0.06, 0.2, 1.0, -0.34, -0.12, 0.16]), 0.05, 8);
    if (material() === 8) paint(abs(m + 0.23) - 0.045, 1);
    // Cheeks: a plate with a raised rim, notched along the bottom.
    melt(egg(ax - 0.42, v - 0.1, n - 0.28, 0.36, 0.3, 0.2), 0.05, 5);
    carve(egg(ax - 0.4, v - 0.13, n - 0.52, 0.2, 0.17, 0.12), 0.04, 5);
    melt(tube(ax, v, n, [0.14, 0.36, 0.52, 0.045, 0.5, 0.36, 0.46, 0.05, 0.8, 0.42, 0.26, 0.055, 1.0, 0.36, 0.02, 0.05]), 0.04, 1);
    melt(tube(ax, v, n, [0.7, 0.36, 0.32, 0.05, 0.66, 0.08, 0.38, 0.05, 0.52, -0.1, 0.44, 0.05, 0.3, -0.12, 0.5, 0.05, 0.16, -0.22, 0.54, 0.05, 0, -0.1, 0.54, 0.05]), 0.04, 1);
    // Eyes far back under the wings of the brow.
    carve(egg((ax - 0.46) * 0.98 - (v - 0.54) * 0.16, (v - 0.54) * 0.98 + (ax - 0.46) * 0.04, n - 0.5, 0.36, 0.16, 0.3), 0.04, 2);
    add(ball(ax - 0.37, v - 0.53, n - 0.33, 0.13), 3);
    melt(tube(ax, v, n, [0.06, 0.7, 0.55, 0.08, 0.34, 0.75, 0.5, 0.07, 0.68, 0.76, 0.34, 0.07, 1.0, 0.54, 0.04, 0.045]), 0.05, 1);
    // A keel over the crown runs down to the nose, which is two tall holes.
    melt(tube(x, v, n, [0, 1.0, 0.0, 0.07, 0, 0.8, 0.4, 0.08, 0, 0.5, 0.54, 0.09, 0, 0.3, 0.54, 0.09]), 0.08, 0);
    carve(egg((ax - 0.09) * 0.97 + (v - 0.15) * 0.16, v - 0.15, n - 0.62, 0.075, 0.23, 0.22), 0.02, 4);
    // Teeth.
    const u = every(x, 10, 0.122), i = round((x - u) / 0.122 + 0.5);
    if (ax < 0.7) add(limb(u, m, n, 0, 0.14, 0.42 - 0.34 * x * x, 0, -0.08 - 0.045 * sin(i * 3.7), 0.44 - 0.34 * x * x, 0.055, 0.04), 7);
  }
  // Skin dried into cords.
  if (dist() < 0.05) { const m = material(); if (m === 0 || m === 5 || m === 8) swell(0.035 * (noise(x * 7, v * 4, n * 7, 8) - 0.5) + (ax > 0.7 || m === 8 ? 0.012 * sin((m === 8 ? x : n) * 30 + 5 * noise(x * 3, v * 3, 1, 2)) : 0)); }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c191c', tooth: '#d8cba4' } });

// --- Suited Up Keycaps: Firefang -------------------------------------------------------------------
// A dragon in profile, laid over a plain rounded block: long snout to the left, heavy brow, a neck of ragged
// plates that hangs over the front edge, and a mane of spines down the right side.

const firefangNeck = [0.0, 0.0, -0.14, -0.2, -0.4, -0.34, -0.52, -0.62, -0.74, -1.1, 0.72, -1.1, 0.88, -0.6, 0.94, 0.0, 0.9, 0.5, 0.5, 0.7, 0.2, 0.4];
const firefangSpines = [[0.62, 0.86, 1.0, 0.7], [0.72, 0.66, 1.08, 0.42], [0.76, 0.44, 1.1, 0.16], [0.78, 0.2, 1.1, -0.1], [0.78, -0.04, 1.08, -0.34], [0.74, -0.28, 1.06, -0.58], [0.68, -0.52, 1.0, -0.82]];

model('1e507689', 'Suited Up Keycaps', 'Firefang', 'body dragon eye mouth nostril', { dragon: 'body', mouth: 'dragon', nostril: 'eye' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.9, 0.12, 0, 0.92), 0);
  if (z < 0.1) return dist();
  // Neck, laid on the block like a cloth: plates in rows, each with a ragged lower edge.
  const d2 = poly(x, y, firefangNeck), under = dist();
  if (d2 < 0.2 && under < 0.4) {
    const w = (z > 0.8 ? y : y - 0.8 + z) + 0.25 * (x - 0.1) ** 2 - 0.14 * x, r = w / 0.32, jag = 0.8 * abs(((x * 2.4 + 0.45 * floor(r) + 20) % 1) - 0.5), f = r + jag - floor(r + jag);
    add(smax(d2 - 0.05 * sin(w * 19.6), under - 0.04 - 0.17 * (1 - f), 0.04) * 0.9, 1);
  }
  if (z > 0.5) {
    // Lower jaw, then the long upper jaw and the skull.
    add(limb(x, y, z, -0.74, -0.02, 0.95, 0.24, 0.02, 0.98, 0.12, 0.2), 1);
    const m = dist();
    add(limb(x, y, z, -0.72, 0.24, 1.0, 0.02, 0.3, 1.04, 0.2, 0.26), 1);
    melt(egg(x + 0.78, y - 0.2, z - 1.0, 0.2, 0.2, 0.2), 0.08, 1);
    melt(egg(x - 0.26, y - 0.36, z - 0.98, 0.42, 0.36, 0.34), 0.12, 1);
    if (m > dist() && abs(y - 0.08 - 0.06 * sin(x * 6)) < 0.04 && x < 0.3 && x > -0.86) { paint(-1, 3); swell(-0.05); }
    // Brow, crest and two horns swept back over the crown.
    melt(tube(x, y, z, [-0.5, 0.34, 1.18, 0.05, -0.18, 0.54, 1.2, 0.08, 0.16, 0.66, 1.2, 0.1, 0.5, 0.86, 1.12, 0.07]), 0.05, 1);
    melt(tube(x, y, z, [0.12, 0.5, 1.26, 0.08, 0.48, 0.66, 1.2, 0.1, 0.84, 0.66, 1.04, 0.05]), 0.04, 1);
    melt(tube(x, y, z, [0.14, 0.28, 1.26, 0.07, 0.48, 0.38, 1.16, 0.09, 0.86, 0.26, 1.02, 0.04]), 0.04, 1);
    melt(tube(x, y, z, [0.02, 0.1, 1.2, 0.07, 0.4, 0.12, 1.14, 0.09, 0.76, -0.04, 1.02, 0.04]), 0.04, 1);
    carve(egg(x + 0.08, y - 0.43, z - 1.34, 0.17, 0.1, 0.14), 0.03, 3);
    add(egg(x + 0.08, y - 0.44, z - 1.24, 0.11, 0.09, 0.08), 2);
    add(ball(x + 0.84, y - 0.3, z - 1.13, 0.06), 4);
    // Fangs over the lower jaw.
    const t = every(x + 0.36, 5, 0.17);
    add(limb(t, y, z, 0, 0.1, 1.12, -0.01, -0.02, 1.13, 0.05, 0.02), 1);
  }
  if (x > 0.4) for (const [a, b, c, d] of firefangSpines) melt(limb(x, y, z, a, b, 1.0, c, d, 0.72, 0.13, 0.03), 0.02, 1);
  if (material() === 1 && dist() < 0.05) swell(0.02 * (noise(x * 6, y * 6, z * 6, 5) - 0.5));
  return dist();
}, { step: 0.5, defaults: { eye: '#e8ecf0' } });

// --- Suited Up Keycaps: Spartan --------------------------------------------------------------------
// A crested helmet standing on the key: a broad nose guard between two cheek plates, a star swept over the ear,
// and a stiff brush of horsehair from the brow down the back.

// The brush from the side: y, z. Tallest in front, down to the back edge and out over it.
const spartanCrest = [0.2, 0.96, 0.08, 1.36, -0.04, 1.86, 0.2, 1.95, 0.5, 1.88, 0.8, 1.68, 1.04, 1.36, 1.16, 1.0, 1.1, 0.8, 0.8, 0.8, 0.4, 0.96];
const spartanStar = [-0.86, 0.6, -0.42, 0.74, -0.24, 1.14, -0.06, 0.84, 0.44, 0.98, 0.16, 0.66, 0.4, 0.3, 0.06, 0.36, -0.04, 0.56, -0.22, 0.56, -0.32, 0.36, -0.52, 0.3, -0.42, 0.54];
const spartanSlit = [0.13, 0.2, 0.68, 0.36, 0.67, 0.12, 0.34, -0.06, 0.13, -0.02];
const spartanGap = [-1, 0.0, 0.2, 0.06, 0.32, -0.06, 0.26, -0.5, 0.36, -0.84, -1, -0.84];
const spartanGuard = [-1, 0.6, 0.09, 0.6, 0.1, 0.2, 0.17, -0.3, 0.08, -0.44, -1, -0.48];

model('bafd8483', 'Suited Up Keycaps', 'Spartan', 'body crest hollow', { crest: 'body', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.74, 0.14, 1.26, 0.34, 0.16), hypot(x * 0.9, y * (y > 0 ? 0.9 : 0.76), max(0, z - 0.34) * 0.86) - 0.9 - 0.3 * smooth(0.5, 0.1, z), 0.12), 0);
  const shell = dist();
  if (shell > 1) return shell - 0.85;
  if (n > 0) {
    const w = v + 0.08;
    // Eye slits and the gap between the cheek plates, the shadowed face inside.
    carve(max(poly(ax, w, spartanSlit), 0.16 - n), 0.03, 2);
    carve(max(poly(ax, w, spartanGap), 0.2 - n), 0.03, 2);
    // Nose guard with a ridge that runs up to the crest.
    add(smax(poly(ax, w, spartanGuard), abs(n - 0.38 + 0.4 * ax) - 0.16, 0.04), 0);
    melt(limb(x, w, n, 0, 0.72, 0.36, 0, -0.4, 0.53, 0.04, 0.04), 0.03, 0);
    // Two sweeps of the brow, and the raised border of the plates.
    melt(tube(ax, w, n, [0.1, 0.28, 0.46, 0.055, 0.4, 0.42, 0.36, 0.055, 0.78, 0.44, 0.2, 0.05]), 0.03, 0);
    melt(tube(ax, w, n, [0.12, 0.46, 0.4, 0.04, 0.4, 0.6, 0.32, 0.045, 0.68, 0.64, 0.14, 0.04]), 0.03, 0);
    melt(tube(ax, w, n, [0.7, 0.08, 0.3, 0.04, 0.37, -0.1, 0.36, 0.045, 0.31, -0.5, 0.36, 0.05, 0.4, -0.84, 0.34, 0.05]), 0.03, 0);
  }
  if (ax > 0.5) {
    raise(poly(y, z, spartanStar), 0.05, 0, 0.04);
    if (y > -0.4 && y < 0.4) carve(max(disc(y + 0.1, z - 0.32, 0.16, 0.17), 0.7 - ax), 0.03, 2);
  }
  if (v > 0.2) {
    // A raised band from the brow to the back, and the brush standing on it: bristles up the sides, tips on top.
    melt(smax(ax - 0.43, max(shell - 0.09, 0.42 - v), 0.03), 0.02, 0);
    const p = poly(y, z, spartanCrest);
    let b = smax(ax - 0.28, p, 0.07);
    if (b < 0.08) b += p > -0.09 && y > 0.06 ? 0.05 * (noise(x * 11, y * 11, z * 11, 3) - 0.6) : 0.03 * sin(ax > 0.22 ? atan2(z - 0.5, y - 0.4) * 30 : x * 40);
    add(b, 1);
    if (shell < 0.17) paint(b - 0.01, 2);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Suited Up Keycaps: Agent 88 -------------------------------------------------------------------
// A woman's face behind a wide armoured visor with a notch for the nose: hair swept across the forehead,
// full lips, a collar turned up on both sides.

const agentVisor = [-1, 0.6, 0.5, 0.62, 0.8, 0.54, 0.86, 0.3, 0.76, 0.02, 0.36, 0.0, 0.2, 0.2, -1, 0.24];

model('b1d4c9ab', 'Suited Up Keycaps', 'Agent 88', 'body hair visor face lip lamp tab collar', { hair: 'body', visor: 'body', face: 'body', lip: 'face', lamp: 'visor', tab: 'visor', collar: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.16, 0.16, 0.26), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (n > -0.4) {
    // Face: cheeks, a narrow chin, the neck behind it.
    add(egg(x, v - 0.1, n - 0.04, 0.72, 0.78, 0.47), 3);
    melt(egg(x, v + 0.48, n - 0.3, 0.28, 0.17, 0.18), 0.16, 3);
    melt(limb(x, v, n, 0, 0.26, 0.42, 0, -0.02, 0.56, 0.07, 0.1), 0.06, 3);
    melt(ball(ax - 0.1, v + 0.04, n - 0.49, 0.07), 0.04, 3);
    carve(egg(ax - 0.06, v + 0.12, n - 0.6, 0.04, 0.03, 0.05), 0.02, 3);
    melt(tube(ax, v, n, [0, -0.19, 0.52, 0.06, 0.09, -0.17, 0.52, 0.06, 0.29, -0.25, 0.41, 0.035]), 0.02, 4);
    melt(tube(ax, v, n, [0, -0.34, 0.52, 0.085, 0.12, -0.32, 0.49, 0.07, 0.28, -0.26, 0.41, 0.03]), 0.02, 4);
    if (abs(v + 0.255 - 0.02 * cos(x * 9)) < 0.016 && ax < 0.24) swell(-0.05);
    // Hair: a thick sweep from the right over the brow, locks down both sides.
    melt(egg(x, v - 0.66, n - 0.04, 0.84, 0.42, 0.5), 0.05, 1);
    melt(tube(x, v, n, [0.5, 0.94, 0.24, 0.16, 0.1, 0.84, 0.44, 0.19, -0.42, 0.68, 0.38, 0.17, -0.78, 0.4, 0.16, 0.13]), 0.06, 1);
    melt(tube(x, v, n, [0.34, 0.86, 0.34, 0.14, 0.64, 0.74, 0.28, 0.15, 0.84, 0.46, 0.08, 0.12]), 0.06, 1);
    melt(tube(ax, v, n, [0.86, 0.36, 0.08, 0.14, 0.86, -0.02, 0.1, 0.16, 0.72, -0.34, 0.2, 0.15]), 0.06, 1);
    if (material() === 1 && dist() < 0.06) swell(0.032 * sin((v * 0.9 + x * (v > 0.5 ? 0.42 : 1.6)) * 26 + 2 * sin(x * 4)));
    // Collar.
    melt(smax(egg((ax - 0.7) * 0.86 + (v + 0.6) * 0.5, (v + 0.6) * 0.86 - (ax - 0.7) * 0.5, n - 0.02, 0.26, 0.5, 0.32), ax - 0.98, 0.1) - 0.022 * sin(v * 15 + ax * 9), 0.1, 7);
    melt(limb(ax, v, n, 0.6, -0.84, 0.0, 0.1, -1.06, 0.06, 0.15, 0.08), 0.12, 7);
    // Visor, bent round the face.
    const bend = 0.5 - 0.26 * x * x, d2 = poly(ax, v, agentVisor);
    if (d2 < 0.3) {
      add(smax(d2, abs(n - bend) - 0.14, 0.05), 2);
      if (material() === 2 && dist() < 0.08) {
        const g = min(abs(d2 + 0.07) - 0.014, line(x, v, 0.2, 0.52, 0.5, 0.1, 0.016), line(x, v, 0.36, 0.54, 0.62, 0.14, 0.016), rect(x + 0.42, v - 0.3, 0.03, 0.1), rect(x + 0.54, v - 0.33, 0.03, 0.1));
        swell(-0.045 * smooth(0.025, -0.012, g));
      }
      add(ball(x + 0.64, v - 0.42, n - bend - 0.13, 0.065), 5);
      add(ball(x - 0.7, v - 0.42, n - bend - 0.13, 0.065), 5);
      add(box(x, v - 0.56, n - bend - 0.12, 0.17, 0.06, 0.06, 0.03), 6);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Doohickeys: Kamenzu ---------------------------------------------------------------------------
// A mask split from a plank, broken off along both edges, lying on a heap of leaves.

// One leaf: folded along the middle, pointed at the tip; p across, q up from the tip, h off the ground, s its length.
const kamenzuLeaf = (p, q, h, s) => {
  const a = abs(p) / s, b = q / s;
  if (a > 1.6 || abs(b) > 1.7 || abs(h) > 1.2 * s) return max(a, abs(b), abs(h) / s) * s * 0.7 - 0.6 * s;
  const w = 0.95 * smooth(-1.05, -0.1, b) + 0.05;
  return (egg(a / w, b, h / s - 0.34 * a + 0.1 * b * b, 1, 1, 0.24) * 0.5 + 0.05 * smooth(0.13, 0, a) + 0.02 * sin((b + a * 0.8) * 10)) * s * 0.62;
};
// x, v, n, turn (0 = tip down), length, second kind.
const kamenzuFront = [
  [-0.36, 0.9, 0.0, 2.8, 0.36, 0], [0.24, 0.94, 0.0, 3.3, 0.36, 1], [0.74, 0.78, 0.0, -2.4, 0.36, 0], [-0.84, 0.62, 0.0, 2.0, 0.36, 0],
  [-0.88, 0.14, 0.12, 1.1, 0.37, 1], [0.88, 0.16, 0.12, -1.2, 0.37, 0], [-0.74, -0.34, 0.24, 0.55, 0.38, 0], [0.76, -0.36, 0.24, -0.5, 0.38, 0],
  [-0.3, -0.52, 0.38, 0.15, 0.38, 0], [0.26, -0.52, 0.38, -0.12, 0.38, 0],
  [-0.62, -0.76, 0.22, 0.15, 0.37, 1], [0, -0.84, 0.28, 0.0, 0.37, 0], [0.62, -0.76, 0.22, -0.15, 0.37, 1]];
// y, z, second kind: the leaves on the flanks.
const kamenzuSide = [[-0.5, 0.38, 0], [0.06, 0.36, 1], [0.62, 0.38, 0], [-0.22, 0.74, 0], [0.36, 0.76, 1]];
const kamenzuMask = [-0.84, 0.62, -0.62, 0.74, -0.46, 0.72, -0.42, 0.8, -0.04, 0.84, 0.02, 0.78, 0.42, 0.8, 0.47, 0.72, 0.64, 0.72, 0.84, 0.6, 0.72, 0.16, 0.56, -0.34, 0.4, -0.33, 0.36, -0.42, 0.24, -0.38, 0.18, -0.46, 0.04, -0.42, -0.04, -0.47, -0.16, -0.42, -0.24, -0.46, -0.32, -0.37, -0.42, -0.41, -0.54, -0.32, -0.68, 0.16];

model('4ebdc63d', 'Doohickeys', 'Kamenzu', 'body mask eye rim leafb vein', { mask: 'body', rim: 'mask', leafb: 'body', vein: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.16, 0.92, 0.14, 0.2), 0);
  const far = dist();
  if (far > 0.75) return far - 0.45;
  // The rib down the middle of whichever leaf lies on top.
  let rib = 1;
  if (n > -0.45) for (const [a, b, c, t, s, k] of kamenzuFront) {
    const dx = x - a, dv = v - b;
    if (abs(dx) > 0.6 || abs(dv) > 0.6) continue;
    const co = cos(t), si = sin(t), q = dv * co - dx * si;
    const p = dx * co + dv * si, d = kamenzuLeaf(p, q, n - c + 0.36 * q, s);
    if (d < dist()) rib = abs(p) / s + (q > 0.6 * s ? 1 : 0);
    add(d, k ? 4 : 0);
  }
  if (ax > 0.6) for (const [a, b, k] of kamenzuSide) {
    const d = kamenzuLeaf(y - a, z - b, ax - 0.98 + 0.12 * (z - 0.3) + 0.36 * (z - b), 0.37);
    if (d < dist()) rib = abs(y - a) / 0.37;
    add(d, k ? 4 : 0);
  }
  if (rib < 0.075) paint(-1, 5);
  if (n > 0) {
    // The mask bows out in the middle; the grain follows its sides.
    const bow = 0.5 - 0.12 * x * x - 0.06 * (v - 0.2) ** 2, m = poly(x / 1.1, (v - 0.04) / 1.06, kamenzuMask);
    if (m < 0.3) {
      add(smax(m, abs(n - bow + 0.06) - 0.12, 0.04), 1);
      if (material() === 1 && dist() < 0.06) {
        const u = x / (0.62 + 0.24 * v), g = abs(sin(u * 8.5 + 0.7 * sin(v * 4 + x * 2)));
        swell(-0.028 * smooth(0.22, 0, g) * smooth(0.0, -0.05, m) * (hypot(ax - 0.32, v - 0.06) < 0.24 ? 0 : 1));
      }
      carve(egg(ax - 0.32, v - 0.06, n - bow - 0.12, 0.18, 0.18, 0.2), 0.03, 3);
      add(egg(ax - 0.32, v - 0.06, n - bow + 0.03, 0.13, 0.13, 0.08), 2);
      carve(ball(ax - 0.06, v + 0.13, n - bow - 0.07, 0.04), 0.01, 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1b191d' } });

// --- Doohickeys: Piyo ------------------------------------------------------------------------------
// A rubber duck pushed into a key: a round bald head under a hood of body that ends in a ruffled crest,
// wide-set staring eyes and a flat bill.

const piyoHood = (bomb) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.1, 0.78, 0.3, 0.12), 0);
  // The hood: a round dome set on the block, open in front.
  melt(egg(x, v - 0.2, n - 0.0, 0.98, 0.86, 0.68), 0.1, 0);
  if (dist() > 0.5) return max(dist() - 0.1, -z);
  if (n > -0.2) {
    // Ruffles along the crest, wings folded down the sides.
    if (v > 0.6) swell(0.07 * smooth(0.6, 0.85, v) * abs(cos(x * 7.5)) * smooth(0.6, 0.3, ax));
    melt(tube(ax, v, n, [0.5, 0.74, 0.4, 0.07, 0.78, 0.34, 0.36, 0.09, 0.86, -0.06, 0.24, 0.1, 0.74, -0.42, 0.24, 0.05]), 0.08, 0);
    carve(tube(ax, v, n, [0.84, 0.5, 0.24, 0.03, 0.97, 0.2, 0.12, 0.05, 0.98, -0.1, 0.02, 0.05]), 0.06, 0);
    carve(egg(x, v - 0.08, n - 0.54, 0.74, 0.71, 0.32), 0.06, 0);
    add(egg(x, v - 0.05, n - 0.24, 0.69, 0.67, 0.58), 1);
    // Eyes far out on the curve of the head.
    carve(egg(ax - 0.42, v + 0.02, n - 0.72, 0.165, 0.205, 0.16), 0.04, 1);
    add(egg(ax - 0.42, v + 0.02, n - 0.67, 0.14, 0.18, 0.11), 2);
    // Bill: wide, lifted at the corners, a dent on both sides of the ridge.
    add(egg(x, v + 0.45 - 0.3 * x * x, n - 0.7, 0.46, 0.14, 0.24), 3);
    melt(egg(x, v + 0.36, n - 0.76, 0.16, 0.12, 0.2), 0.08, 3);
    if (material() === 3 && abs(v + 0.49 - 0.2 * x * x) < 0.018) swell(-0.03);
  }
  if (bomb) {
    // A skull on the chest; a cap and a twisted fuse on top.
    if (n > 0 && v < -0.5) {
      const w = v + 0.82;
      add(smax(smin(disc(x, w - 0.03, 0.28, 0.2), rect(x, w + 0.16, 0.15, 0.08, 0.03), 0.05), abs(n - 0.44) - 0.12, 0.04), 4);
      carve(egg(ax - 0.12, w - 0.0, n - 0.58, 0.07, 0.07, 0.08), 0.02, 8);
      if (material() === 4) sink(max(abs(every(x, 3, 0.08)) - 0.01, v + 0.94), 0.03, 4, 0.01);
    }
    if (z > 0.9) {
      add(smax(hypot(x, y - 0.4) - 0.22, abs(z - 1.46) - 0.12, 0.04), 5);
      const a = atan2(y - 0.42, x);
      add(smax((hypot(x, y - 0.42) - 0.1 - 0.025 * cos(a * 2 - z * 14)) * 0.8, abs(z - 1.7) - 0.2, 0.03), 6);
      if (material() === 6) paint(1.78 - z, 7);
    }
  }
  return max(dist(), -z);
};

model('7f58d58a', 'Doohickeys', 'Piyo', 'body head eye beak charm cap fuse spark hole', { head: 'body' }, piyoHood(false), { step: 0.65, defaults: { eye: '#f6f4f0' }, shapes: {
  bomb: { map: piyoHood(true), of: (name) => name.startsWith('Bob-omb') || name === 'Ignition' },
} });

// --- Doohickeys: MX Blanks -------------------------------------------------------------------------
// The everyday shape: four steep sides and a small top hollowed from left to right. Color does the rest.

model('2d753e17', 'Doohickeys', 'MX Blanks', 'body top skirt', { top: 'body', skirt: 'body' }, (x, y, z) => {
  const t = clamp(z / 1.02), r = 0.06 + 0.1 * t, a = abs(x) - 1 + 0.32 * t + r, w = y - 0.06 * t, b = abs(w) - 1 + 0.3 * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.95, u = min(1, abs(x) / 0.68);
  begin();
  add(smax(smax(side, (z - 1.02 - 0.08 * w + 0.05 * (1 - u * u)) * 0.96, 0.05), -z, 0.04), 0);
  if (z < 0.34) paint(-1, 2);
  else if (z > 0.88) paint(rect(x, w, 0.665, 0.675, 0.14), 1);
  return dist();
}, { step: 0.8 });

// --- Rath: Lil Sap ----------------------------------------------------------------------------------------
// The little sister of Sapling: a soft block of wood with a few splits running down from the top edge, two
// shining eyes in round sockets and a small open smile.

// Splits in the wood: from the top edge down the forehead.
const LILSAP_SPLITS = [[-0.52, 1.02, -0.36, 0.4, 0.045], [-0.78, 0.94, -0.7, 0.5, 0.035], [0.44, 1.02, 0.27, 0.46, 0.045], [0.74, 0.9, 0.66, 0.56, 0.03]];

model('521cf503', 'Rath', 'Lil Sap', 'body hair eye glint mouth', { hair: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.3, 1.24 - 0.12 * x * x + 0.025 * sin(x * 9 + 1), 0.36, 0.2), hypot(x * 0.8, y * 0.74, (z - 0.3) * 0.72) - 0.98, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.3;
  if (n > -0.3 && v > 0.2) for (const [a, b, c, d, r] of LILSAP_SPLITS) sink(line(x, v, a, b, c, d, r * (0.5 + 0.8 * v)), 0.05, 0, 0.05);
  if (dist() < 0.05 && y > 0.43 + 0.04 * sin(x * 11) && z > 1.0) paint(-1, 1);
  if (n > 0) {
    carve(egg(ax - 0.51, v + 0.1, n - 0.44, 0.31, 0.32, 0.19), 0.08, 0);
    add(egg(ax - 0.51, v + 0.1, n - 0.3, 0.235, 0.245, 0.17), 2);
    paint(max(min(disc(ax - 0.47, v - 0.0, 0.085), disc(ax - 0.61, v + 0.22, 0.06)), 0.3 - n), 3);
    // The smile: flat on top, round below.
    sink(max(disc(x, v + 0.52, 0.27, 0.25), v + 0.52), 0.08, 4, 0.05);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#17161b', glint: '#e8eefa' } });

// --- Rath: Keesacap ----------------------------------------------------------------------------------------
// A cat's head that fills the key: a round, furry dome with the ears folded forward, big round eyes low down
// on a short muzzle, and whiskers cut into the cheeks.

// Whisker grooves on one cheek: x and v at both ends.
const KEESA_WHISKERS = [[0.42, -0.72, 1.02, -0.6], [0.4, -0.82, 1.02, -0.76], [0.4, -0.92, 1.0, -0.92]];

model('84fa9314', 'Rath', 'Keesacap', 'body ear eye pupil nose muzzle', { ear: 'body', eye: 'body', pupil: 'eye', nose: 'body', muzzle: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const q = 0.62 - 0.5 * clamp(z / 1.1), h = q * square(x / 1.2, (y - 0.06) / 1.22) + (1 - q) * hypot(x / 1.2, (y - 0.06) / 1.22);
  add(max(smax((hypot(h, (z - 0.02) / 1.36) - 1) * 0.95, max(ax - 1.0, abs(y) - 1.03), 0.2), -z), 0);
  if (dist() > 0.4) return dist() - 0.2;
  // Fur combed back from the nose.
  if (dist() < 0.04 && v > -0.3) swell(0.007 * sin(x * (32 - 8 * v) + 2.5 * sin(v * 5 + x * 3)) * (0.6 + 0.4 * sin(v * 9 + x * 11)));
  if (n > 0.1) {
    // Ears: thick flaps folded forward, with a shadow under the fold.
    const eu = (ax - 0.71) * 0.95 - (v - 0.26) * 0.3, ew = (v - 0.26) * 0.95 + (ax - 0.71) * 0.3;
    if (v > -0.3 && ax > 0.3) {
      carve(egg(eu - 0.02, ew + 0.33, n - 0.74, 0.28, 0.12, 0.2), 0.05, 0);
      melt(smax(smax(egg(eu, ew - 0.06, n - 0.42, 0.34, 0.42, 0.4), -ew - 0.27, 0.1), n - 0.74, 0.08), 0.05, 0);
      const f = egg(eu, ew + 0.02, n - 0.8, 0.23, 0.24, 0.13);
      carve(f, 0.04, 0);
      paint(f - 0.06, 1);
    }
    if (v < 0.1) {
      // The forehead ends in a soft ledge over the eyes, which sit in hollows beside the nose.
      carve(egg(ax - 0.52, v + 0.46, n - 0.98, 0.27, 0.25, 0.24), 0.1, 0);
      melt(limb(x, v, n, 0, -0.12, 0.8, 0, -0.62, 0.92, 0.16, 0.09), 0.14, 0);
      add(ball(ax - 0.52, v + 0.46, n - 0.74, 0.225), 2);
      paint(max(disc(ax - 0.5, v + 0.46, 0.1), 0.7 - n), 3);
      melt(egg(x, v + 0.86, n - 0.74, 0.32, 0.2, 0.2), 0.14, 5);
      add(smax(egg(x, v + 0.68, n - 0.95, 0.18, 0.12, 0.09), ax * 0.8 - (v + 0.79), 0.05), 4);
      if (v < -0.76) sink(max(ax - 0.014, abs(v + 0.84) - 0.07), 0.04, 5, 0.03);
      if (ax > 0.36) for (const [a, b, c, d] of KEESA_WHISKERS) sink(line(ax, v, a, b, c, d, 0.02), 0.05, 0, 0.04);
    }
  }
  return dist();
}, { step: 0.8 });

// --- Rath: Logo -------------------------------------------------------------------------------------------
// A plain, steep key with the maker's mark on top: three round steps, each pushed into the far right corner
// of the one below it.

model('6c5a5f0', 'Rath', 'Logo', 'body base mark', { mark: 'body', base: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.03, 0.02, 0.96), 0);
  paint(z - 0.45, 1);
  if (z > 0.7) {
    const a = hypot(x, y - 0.04) - 0.47, b = hypot(x - 0.08, y - 0.12) - 0.345, c = hypot(x - 0.18, y - 0.22) - 0.185;
    add(slab(a, z, 0.8, 1.03, 0.03), 2);
    carve(max(abs(b) - 0.026, 0.97 - z), 0.015, 2);
    add(slab(b + 0.03, z, 0.8, 1.08, 0.03), 2);
    carve(max(abs(c) - 0.026, 1.0 - z), 0.015, 2);
    add(slab(c + 0.03, z, 0.8, 1.14, 0.03), 2);
  }
  return dist();
}, { step: 0.75 });

// --- DustyCaps: Brain --------------------------------------------------------------------------------------
// A laboratory mouse with plans: a huge bald forehead that ends in a scowling ledge, half-shut eyes with the
// round nose between them, heavy jowls around a small round chin, and cupped ears at the sides.

model('1cd73c74', 'DustyCaps', 'Brain', 'body eye pupil nose ear', { nose: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.26, 1.24, 0.38, 0.3), 0);
  if (dist() > 0.5) return dist() - 0.36;
  if (ax > 0.7 && v < 0.7) {
    add(egg(ax - 0.98, v - 0.08, n + 0.02, 0.23, 0.44, 0.3), 0);
    carve(egg(ax - 1.02, v - 0.06, n - 0.25, 0.13, 0.29, 0.2), 0.05, 4);
  }
  if (n > 0) {
    // The forehead swells out over the brow.
    if (v > -0.1) melt(egg(x, v - 0.7, n + 0.02, 1.0, 0.56, 0.5), 0.2, 0);
    if (v < 0.4) {
      carve(egg(ax - 0.42, v, n - 0.62, 0.42, 0.2, 0.3), 0.08, 0);
      // Jowls, with the chin hanging out between them.
      melt(egg(ax - 0.54, v + 0.5, n - 0.26, 0.4, 0.4, 0.4), 0.12, 0);
      melt(limb(ax, v, n, 0.14, -0.04, 0.46, 0.36, -0.44, 0.52, 0.1, 0.18), 0.08, 0);
      melt(egg(x, v + 0.8, n - 0.16, 0.72, 0.4, 0.4), 0.16, 0);
      carve(egg(x, v + 0.28, n - 0.78, 0.26, 0.24, 0.24), 0.08, 0);
      melt(limb(x, v, n, 0, -0.1, 0.5, 0, -0.36, 0.58, 0.08, 0.13), 0.05, 0);
      melt(ball(x, v + 0.45, n - 0.6, 0.225), 0.04, 0);
    }
    if (v > -0.3) {
      // Eyes, cut off by the brow.
      const u = ax - 0.45, w = v + 0.03 + 0.06 * u;
      add(egg(u, w, n - 0.38, 0.31, 0.2, 0.18), 1);
      paint(max(disc(ax - 0.44, v - 0.06, 0.115, 0.1), 0.3 - n), 2);
      melt(tube(ax, v, n, [0, 0.17, 0.52, 0.1, 0.3, 0.22, 0.54, 0.105, 0.6, 0.28, 0.42, 0.1, 0.82, 0.2, 0.2, 0.06]), 0.12, 0);
      add(ball(x, v, n - 0.64, 0.175), 3);
    }
  }
  return dist();
}, { step: 0.75, defaults: { pupil: '#1c191d', eye: '#f1efec' } });

// --- DustyCaps: Rocco --------------------------------------------------------------------------------------
// A nervous wallaby: his head sits on a block of a shirt with triangles on it, two tall eyes looking down a
// long, flat snout with a wide dark nose, tufts for cheeks, and round ears.

model('502828c6', 'DustyCaps', 'Rocco', 'body eye pupil nose shirt patch', { nose: 'body', shirt: 'body', patch: 'shirt' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(rect(x, y, 1 - 0.14 * z, 1 - 0.14 * z, 0.24), z - 0.62 + 0.12 * y, 0.2), -z, 0.04), 4);
  const near = egg(x, v - 0.25, n - 0.3, 1.14, 1.06, 0.8);
  if (near > 0.15 && dist() > 0.05) return min(dist(), near - 0.05);
  // Sleeves bulging at both sides of the block.
  melt(egg(ax - 0.86, y - 0.16, z - 0.36, 0.22, 0.4, 0.3), 0.1, 4);
  if (z < 0.6 && dist() < 0.05) {
    if (y < -0.7) paint(min(tri(x + 0.5, z - 0.24, 0.2), tri(x - 0.42, z - 0.36, 0.2)), 5);
    if (x > 0.7) paint(tri(y + 0.62, z - 0.24, 0.17), 5);
  }
  if (near < 0.2) {
    // Head, with a tuft of cheek on each side.
    add(egg(x, v - 0.38, n - 0.14, 0.62, 0.6, 0.54), 0);
    melt(limb(ax, v, n, 0.4, 0.2, 0.14, 0.84, 0.02, 0.08, 0.32, 0.23), 0.12, 0);
    // The snout leaves between the eyes and gets wider down to its blunt end.
    melt(limb(ax, v, n, 0, 0.04, 0.48, 0.1, -0.16, 0.64, 0.26, 0.3), 0.12, 0);
    melt(box(x, v + 0.32, n - 0.62, 0.62 - 0.34 * max(0, v + 0.3), 0.3, 0.2, 0.19), 0.12, 0);
    if (v > 0.5) {
      melt(egg(ax - 0.54, v - 0.98, n - 0.06, 0.25, 0.25, 0.17), 0.03, 0);
      carve(egg(ax - 0.54, v - 0.98, n - 0.27, 0.14, 0.14, 0.1), 0.04, 0);
    }
    if (n > 0.2) {
      if (v > -0.1) {
        add(egg(ax - 0.235, v - 0.36, n - 0.6, 0.225, 0.32, 0.18), 1);
        paint(max(disc(ax - 0.16, v - 0.21, 0.085, 0.09), 0.4 - n), 2);
        melt(tube(ax, v, n, [0.06, 0.68, 0.6, 0.05, 0.24, 0.76, 0.6, 0.065, 0.46, 0.64, 0.5, 0.05]), 0.04, 0);
      }
      // The nose: a wide arch with its ends turned down.
      if (v < 0.1 && ax < 0.6) { const b = dist(); add(smax(hypot((v + 0.15 + 0.62 * x * x) * 0.85, b * 1.3) - 0.115 + 0.12 * ax, ax - 0.4, 0.06), 3); }
    }
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#f1efec', pupil: '#1c191d' } });

// --- DustyCaps: Raptor --------------------------------------------------------------------------------------
// A cartoon tyrannosaur with a grin that runs all the way round to the back of the jaw: small teeth above and
// below, a hard stare, two knobs of nostrils, bumps along the crown and a neck of fine scales.

const RAPTOR_BUMPS = [[1.03, 0.34, 0.2], [0.82, 0.58, 0.17], [0.58, 0.76, 0.12]];

model('faab43d5', 'DustyCaps', 'Raptor', 'body crest eye pupil mouth tooth', { crest: 'body', mouth: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(rect(x, y, 1 - 0.16 * z, 1 - 0.16 * z, 0.2), z - 0.6, 0.1), -z, 0.04), 0);
  const near = egg(x, v - 0.12, n - 0.3, 1.06, 1.12, 0.86);
  if (near > 0.15 && dist() > 0.05) return min(dist(), near - 0.05);
  if (z < 0.6 && dist() < 0.04) swell(0.022 * scales(x + y, z, 0.14, 0.1));
  if (near < 0.2) {
    // Skull and the heavy lower jaw, one round mass from cheek to cheek.
    add(egg(x, v - 0.24, n - 0.08, 0.92, 0.74, 0.62), 0);
    melt(egg(x, v + 0.42, n - 0.14, 0.94, 0.42, 0.56), 0.1, 0);
    // The snout is high and blunt.
    melt(egg(x, v - 0.12, n - 0.52, 0.6, 0.34, 0.44), 0.16, 0);
    if (n > 0) {
      // The grin: narrow under the snout, wide and round at the cheeks.
      const m = v + 0.36 - 0.38 * ax * ax, r = 0.19 + 0.09 * ax, slot = smax(abs(m) - r, ax - 0.84, 0.14), b = dist();
      carve(max(slot, -b - 0.24), 0.05, 4);
      melt(egg(x, v + 0.4, n - 0.46, 0.46, 0.13, 0.22), 0.05, 0);
      if (slot < 0.12 && b < 0.1) {
        // Teeth, a row on each lip.
        const t = every(x, 9, 0.18);
        add(max(tri(t, r - 0.07 - m, 0.11), abs(b + 0.05) - 0.045), 5);
        add(max(tri(t, m + r - 0.07, 0.11), abs(b + 0.05) - 0.045), 5);
      }
      // A rolled lower lip.
      if (v < 0) melt(tube(ax, v, n, [0, -0.56, 0.72, 0.06, 0.4, -0.5, 0.62, 0.065, 0.74, -0.32, 0.36, 0.06, 0.88, -0.02, 0.1, 0.06]), 0.05, 0);
      if (v > 0) {
        // Eyes in deep sockets under a brow that points at the snout.
        carve(egg(ax - 0.6, v - 0.38, n - 0.64, 0.24, 0.18, 0.2), 0.06, 0);
        add(egg(ax - 0.6, v - 0.38, n - 0.46, 0.22, 0.18, 0.18), 2);
        paint(max(disc(ax - 0.51, v - 0.35, 0.11, 0.125), 0.4 - n), 3);
        melt(tube(ax, v, n, [0.34, 0.4, 0.68, 0.09, 0.62, 0.61, 0.48, 0.09, 0.84, 0.58, 0.24, 0.07]), 0.07, 0);
      }
      melt(ball(ax - 0.27, v - 0.24, n - 0.86, 0.15), 0.06, 0);
      carve(ball(ax - 0.28, v - 0.21, n - 1.02, 0.07), 0.03, 4);
    }
    // Bumps in threes along the crown.
    if (v > 0.2) for (const [b, c, r] of RAPTOR_BUMPS) add(min(ball(x, v - b, n - c, r * 0.72), ball(ax - r * 0.7, v - b + r * 0.35, n - c, r * 0.6)), 1);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#c01c30', pupil: '#1c1518' } });

// --- KeyForge: Osiris --------------------------------------------------------------------------------------
// A pharaoh in a gas mask, lying on a flat square block: a ribbed headcloth with a cobra on the brow, goggles,
// a grille where the mouth should be and the point of a beard below it.

const OSIRIS_CLOTH = [-1, 0.9, 0.4, 0.9, 0.58, 0.7, 0.66, 0.46, 0.74, 0.24, 0.86, -0.06, 0.9, -0.36, 0.8, -0.5, 0.74, -0.9, -1, -0.9];
const OSIRIS_CROWN = [-1, 0.97, 0.3, 0.95, 0.54, 0.84, 0.46, 0.36, 0.3, 0.44, -1, 0.47];
const OSIRIS_FACE = [-1, 0.47, 0.28, 0.46, 0.43, 0.35, 0.43, 0.1, 0.39, -0.12, 0.24, -0.52, 0.1, -0.62, -1, -0.62];
const OSIRIS_MUZZLE = [-1, -0.04, 0.12, -0.06, 0.24, -0.18, 0.2, -0.38, 0.12, -0.5, -1, -0.52];

model('3a7aa090', 'KeyForge', 'Osiris', 'body cloth crown cobra mask eye groove', { cloth: 'body', crown: 'cloth', cobra: 'crown', mask: 'cloth', eye: 'mask', groove: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(smax(rect(x, y, 1 - 0.06 * z, 1 - 0.06 * z, 0.16) * 0.98, z - 0.82, 0.08), -z, 0.04), 0);
  if (dist() > 0.75) return dist() - 0.6;
  if (z < 0.6) return dist();
  const side = smooth(0.3, 0.9, ax);
  // Rays cut into the corners of the block.
  if (dist() < 0.1 && ax > 0.5 && abs(y) > 0.4) { const a = atan2(abs(y), ax) * 12; carve(max(abs(a - round(a)) * 0.08 - 0.02, 0.76 - z), 0.02, 6); }
  // The headcloth falls in ribs beside the face.
  const out = poly(ax, y, OSIRIS_CLOTH);
  add(smax(out, z - 1.06 + 0.12 * side, 0.08), 1);
  if (y < 0.4 && ax > 0.36 && out < -0.06) carve(max(abs(every(y + 0.26, 9, 0.145)) - 0.024, 0.96 - 0.12 * side - z), 0.03, 6);
  // Neck, wound in bands, between two dark gaps.
  if (y < -0.3) {
    carve(max(ax - 0.37, 0.88 - z, -0.94 - y, y + 0.3), 0.03, 6);
    add(smax(max(ax - 0.29, -0.92 - y), z - 1.02 + 0.8 * x * x, 0.05), 1);
    if (ax < 0.3) carve(max(abs(every(y + 0.72 + 0.4 * ax, 3, 0.13)) - 0.022, 0.92 - z), 0.03, 6);
  }
  // It stands up in folds over the forehead.
  if (y > 0.2) {
    const c = poly(ax, y, OSIRIS_CROWN), up = 1.26 - 0.5 * x * x - 0.5 * max(0, y - 0.6);
    add(smax(c, z - up, 0.08), 2);
    if (c < 0.02) { const a = atan2(x, y + 0.3) * 6.5; carve(max(abs(abs(a) - round(abs(a))) * 0.15 - 0.03, 0.54 - y, up - 0.08 - z), 0.03, 6); }
  }
  // The mask, its edge standing clear of the cloth.
  const f = poly(ax, y, OSIRIS_FACE), top = 1.36 - 0.6 * x * x - 0.12 * abs(y);
  if (f < 0.06) carve(max(f - 0.035, top - 0.2 - z), 0.03, 6);
  add(smax(f, z - top, 0.12), 4);
  if (f < 0.1) {
    const s = top - 0.06 - z;
    carve(max(min(line(ax, y, 0, 0.0, 0.14, 0.0, 0.02), line(ax, y, 0.14, 0.0, 0.4, 0.12, 0.02)), s), 0.02, 6);
    // Goggles: dark rims round the glass, and a stud between them.
    paint(max(rect(ax - 0.21, y - 0.21, 0.165, 0.125, 0.08), s), 6);
    add(max(rect(ax - 0.21, y - 0.21, 0.115, 0.075, 0.06), z - top - 0.03), 5);
    add(ball(x, y - 0.38, z - top, 0.05), 4);
    // The muzzle with its four slots.
    const mz = poly(ax, y, OSIRIS_MUZZLE);
    add(smax(mz, z - top - 0.09, 0.08), 4);
    carve(max(rect(every(x, 4, 0.1), y + 0.23 + 0.5 * ax, 0.024, 0.13, 0.02), top - 0.02 - z), 0.02, 6);
  }
  // Discs over the ears, the beard, and the cobra rearing up from the brow.
  add(smax(disc(ax - 0.5, y - 0.2, 0.08, 0.15), z - 1.2, 0.05), 4);
  add(limb(x, y, z, 0, -0.52, 1.2, 0, -0.76, 1.16, 0.11, 0.045), 4);
  if (y > 0.3) {
    add(limb(x, y, z, 0.03, 0.5, 1.3, 0.05, 0.82, 1.24, 0.07, 0.11), 3);
    add(limb(x, y, z, -0.11, 0.5, 1.32, -0.11, 0.7, 1.28, 0.07, 0.07), 3);
  }
  return dist();
}, { step: 0.7, defaults: { groove: '#17151a' } });

// --- KeyForge: Blanks -------------------------------------------------------------------------------------
// A plain key with a shallow scoop; what is poured into it is the whole point.

model('86eaa364', 'KeyForge', 'Blanks', 'body side rim', { side: 'body', rim: 'side' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.05, 1.04), 0);
  const t = rect(x, y - 0.04, 0.63, 0.63, 0.14);
  if (z < 0.94 || t > 0) paint(-1, t < 0.075 && z > 0.9 ? 2 : 1);
  return dist();
}, { step: 0.8 });

// --- Lo-Ki Caps: Topeng ------------------------------------------------------------------------------------
// A temple mask as wide as the key: one bulging eye under a string of beads, a nose like an upturned heart, a
// heavy lip that sags in the middle, a pair of tusks on either side of the open mouth, and long ears.

const TOPENG_BEADS = [[0, 0.84], [0.17, 0.8], [0.32, 0.69], [0.41, 0.53], [0.42, 0.35]];

model('d16831c7', 'Lo-Ki Caps', 'Topeng', 'body bead eye pupil nose fang mouth ear', { bead: 'body', eye: 'body', pupil: 'eye', nose: 'eye', fang: 'body', mouth: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.86, 0.18, 0, 0.94), -z, 0.04), 0);
  if (dist() > 0.6) return dist() - 0.42;
  // Ears laid along the sides.
  add(smax(egg(ax - 0.93, y + 0.06, z - 0.6, 0.12, 0.42, 0.34), 0.0 - z, 0.05), 7);
  carve(egg(ax - 1.06, y + 0.06, z - 0.66, 0.07, 0.24, 0.2), 0.04, 7);
  if (z > 0.6) {
    // Brows: thick folds that fan out from the nose to the corners.
    melt(limb(ax, y, z, 0.3, 0.28, 1.0, 0.7, 0.72, 0.92, 0.17, 0.2), 0.12, 0);
    melt(limb(ax, y, z, 0.26, 0.1, 1.0, 0.82, 0.24, 0.86, 0.13, 0.12), 0.08, 0);
    carve(egg(ax - 0.7, y - 0.68, z - 1.16, 0.1, 0.18, 0.09), 0.05, 0);
    // The mouth, and the lip hanging over it.
    carve(egg(x, y + 0.78, z - 0.88, 0.62, 0.2, 0.22), 0.06, 6);
    melt(tube(ax, y, z, [0, -0.36, 1.02, 0.2, 0.3, -0.26, 1.02, 0.19, 0.62, -0.2, 0.9, 0.14, 0.78, -0.4, 0.8, 0.1]), 0.08, 0);
    carve(limb(ax, y, z, 0.16, -0.06, 1.2, 0.6, 0.0, 1.06, 0.035, 0.03), 0.06, 0);
    // Tusks in pairs, the inner one curling over.
    add(tube(ax, y, z, [0.65, -0.44, 0.92, 0.16, 0.67, -0.68, 0.94, 0.16, 0.6, -0.94, 0.76, 0.05]), 5);
    add(tube(ax, y, z, [0.42, -0.48, 0.98, 0.16, 0.42, -0.72, 1.0, 0.16, 0.32, -0.96, 0.8, 0.05]), 5);
    // Little teeth in the gap.
    add(max(tri(every(x, 4, 0.11), -(y + 0.64), 0.1), z - 0.94), 5);
    // Nose: two flaring wings under the eye.
    add(limb(x, y, z, 0, 0.36, 1.12, 0, 0.08, 1.18, 0.16, 0.11), 4);
    add(egg(ax - 0.11, y + 0.02, z - 1.18, 0.14, 0.13, 0.12), 4);
    carve(egg(x, y - 0.03, z - 1.33, 0.13, 0.08, 0.05), 0.03, 4);
    // The eye in its thick lid, beads over the top.
    add(egg(x, y - 0.42, z - 1.06, 0.28, 0.27, 0.2), 4);
    add(ball(x, y - 0.44, z - 1.16, 0.215), 2);
    paint(max(hypot(x, y - 0.44) - 0.12, 1.2 - z), 3);
    for (const [a, b] of TOPENG_BEADS) add(ball(ax - a, y - b, z - 1.06 + 0.12 * a, 0.1), 1);
  }
  return dist();
}, { step: 0.75 });

// --- Lo-Ki Caps: SMOrca ------------------------------------------------------------------------------------
// An orc who sat too near the screen: a lumpy block with a crooked grin full of teeth, a big nose with a ring
// through it, a scarred star of an eye on one side, a small round one on the other, and studs in the cheeks.

const SMORCA_TOP = [[-0.58, -0.45, 0.12, 0.3], [-0.32, -0.46, 0.13, 0.24], [-0.06, -0.45, 0.12, 0.17], [0.16, -0.44, 0.1, 0.14], [0.38, -0.42, 0.12, 0.2], [0.63, -0.37, 0.12, 0.29]];
const SMORCA_LOW = [[-0.44, -0.8, 0.11, 0.2], [-0.18, -0.79, 0.1, 0.13], [0.06, -0.77, 0.1, 0.12], [0.27, -0.76, 0.1, 0.12], [0.5, -0.74, 0.11, 0.18]];
// A tooth: a blunt triangle, point down.
const smorcaTooth = (p, q, n, w, h) => smax(max(abs(p) * 0.9 - w * (1 + q / h) * 0.9, q - 0.03) * 0.85, abs(n) - 0.07, 0.05);

model('9a80fb61', 'Lo-Ki Caps', 'SMOrca', 'body scar eye ring stud tooth mouth', { scar: 'body', eye: 'scar', ring: 'scar', stud: 'scar', tooth: 'scar', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.16, 1.14, 0.36, 0.2), 0);
  if (dist() > 0.5) return dist() - 0.36;
  if (dist() < 0.05) swell(0.012 * sin(x * 7 + 3 * v) * sin(v * 8 - 2 * x + y * 4));
  if (n > 0) {
    // The brow hangs over in one long wave; under it the nose, broad and blunt.
    melt(tube(x, v, n, [-0.8, 0.28, 0.24, 0.07, -0.52, 0.2, 0.36, 0.08, -0.26, 0.44, 0.42, 0.09, 0.06, 0.62, 0.42, 0.1, 0.34, 0.42, 0.42, 0.08, 0.56, 0.22, 0.36, 0.07, 0.8, 0.3, 0.22, 0.06]), 0.05, 0);
    melt(limb(x, v, n, 0.03, 0.4, 0.34, 0.02, 0.06, 0.46, 0.2, 0.16), 0.12, 0);
    carve(egg(abs(x - 0.02) - 0.15, v - 0.14, n - 0.56, 0.07, 0.13, 0.09), 0.04, 0);
    // The grin: a slot that climbs a little to the right, ragged teeth from above and below.
    const l = 0.06 * x, mouth = smax(abs(v + 0.6 - l) - 0.2 - 0.03 * sin(x * 4 + 1), ax - 0.8, 0.14), b = dist();
    carve(max(mouth, -b - 0.2), 0.05, 6);
    if (mouth < 0.1) {
      for (const [a, c, w, h] of SMORCA_TOP) add(smorcaTooth(x - a, v - c, n - 0.27, w, h), 5);
      for (const [a, c, w, h] of SMORCA_LOW) add(smorcaTooth(x - a, c - v, n - 0.25, w, h), 5);
    }
    melt(tube(x, v, n, [-0.84, -0.42, 0.22, 0.06, -0.3, -0.36, 0.38, 0.07, 0.3, -0.33, 0.38, 0.07, 0.84, -0.3, 0.22, 0.06]), 0.06, 0);
    // The ring through the nose.
    const q = hypot(x - 0.02, v - 0.03), w = atan2(x - 0.02, v - 0.03);
    add(abs(w) > 0.55 ? hypot(q - 0.29, n - 0.5) - 0.05 : 9, 3);
    // Eyes, both sunk in a hollow.
    const p = (x + 0.56) * 0.8 + (v - 0.5) * 0.6, r = (v - 0.5) * 0.8 - (x + 0.56) * 0.6;
    carve(egg(p, r, n - 0.4, 0.34, 0.2, 0.12), 0.05, 0);
    add(max(min(disc(p, r, 0.34, 0.12), disc(p + 0.02 + 0.3 * r, r, 0.065, 0.23)), abs(n - 0.32) - 0.08), 1);
    carve(egg(x - 0.56, v - 0.62, n - 0.42, 0.2, 0.17, 0.12), 0.05, 0);
    add(egg(x - 0.56, v - 0.62, n - 0.33, 0.14, 0.11, 0.09), 2);
    add(egg(ax - 0.58, v + 0.04, n - 0.35, 0.095, 0.095, 0.1), 4);
  }
  return dist();
}, { step: 0.7, defaults: { mouth: '#17151a' } });

// --- Nubbinator: Jonah -------------------------------------------------------------------------------------
// A man screaming out of the mouth of a whale. He has pushed his face through the round lips and holds on to
// them with both hands; the whale is a block of wrinkled hide with two eyes like boulders at the back.
const JONAH_FINGERS = [[0.35, 0.8], [0.155, 0.83], [-0.04, 0.83], [-0.235, 0.8]];

model('357d8a64', 'Nubbinator', 'Jonah', 'body face hand mouth', { face: 'body', hand: 'face', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(smax(rect(x, y, 1 - 0.12 * z, 1 - 0.12 * z, 0.12), z - 0.84, 0.12), -z, 0.04), 0);
  if (z < 0.85 && dist() < 0.06) swell(0.05 * (noise(x * 4 + 0.4 * z, y * 4, z * 9, 12) - 0.45));
  if (z > 0.3) {
    // The whale's eyes, then its lips: a thick ring, lower and wider at the front.
    melt(egg(ax - 0.68, y - 0.66, z - 0.92, 0.32, 0.34, 0.32), 0.08, 0);
    const t = y - 0.02, R = hypot(x / 0.8, t / 0.96), lip = 1.1 + 0.05 * smooth(-0.2, 0.8, y) - 0.05 * smooth(-0.4, -0.9, y);
    add(smax((R - 1) * 0.78, z - 1.02, 0.2), 0);
    melt(hypot((R - 0.9) * 0.8, z - lip) - 0.14, 0.08, 0);
    carve(smax((R - 0.8) * 0.8, 0.96 - z, 0.06), 0.05, 0);
  }
  if (z > 0.7) {
    // The face, long and pushed upwards, tilted a little towards the front.
    const w = z - 0.16 * y;
    add(egg(x, y - 0.06, w - 0.98, 0.62, 0.8, 0.32), 1);
    melt(egg(x, y + 0.5, w - 1.08, 0.4, 0.22, 0.2), 0.1, 1);
    melt(limb(ax, y, w, 0.42, 0.06, 1.12, 0.36, -0.46, 1.12, 0.09, 0.08), 0.1, 1);
    // The scream, with the tongue at the bottom of it.
    carve(egg(x, y + 0.18, w - 1.26, 0.34, 0.36, 0.28), 0.05, 3);
    add(egg(x, y + 0.28, w - 1.0, 0.12, 0.14, 0.09), 1);
    for (const a of [0.06, 0.18, 0.29]) {
      add(box(ax - a, y - 0.1 + 0.9 * a * a, w - 1.21 + 0.5 * a * a, 0.045, 0.095, 0.05, 0.035), 1);
      add(box(ax - a * 0.86, y + 0.46 - 0.9 * a * a, w - 1.2 + 0.5 * a * a, 0.042, 0.095, 0.05, 0.035), 1);
    }
    // Nose, round eyes in rings, and the brows raised.
    add(egg(x, y - 0.3, w - 1.33, 0.14, 0.18, 0.14), 1);
    melt(egg(ax - 0.11, y - 0.22, w - 1.27, 0.08, 0.08, 0.08), 0.03, 1);
    carve(ball(ax - 0.06, y - 0.16, w - 1.41, 0.045), 0.02, 3);
    carve(egg(ax - 0.33, y - 0.38, w - 1.29, 0.17, 0.14, 0.09), 0.04, 1);
    add(hypot(disc(ax - 0.33, y - 0.38, 0.13, 0.11), w - 1.21) - 0.035, 1);
    paint(max(disc(ax - 0.33, y - 0.38, 0.1, 0.08), 1.1 - w), 3);
    add(ball(ax - 0.33, y - 0.38, w - 1.18, 0.065), 1);
    melt(limb(ax, y, w, 0.18, 0.57, 1.24, 0.48, 0.52, 1.14, 0.055, 0.045), 0.04, 1);
    // Four thick fingers over the lip on each side, thumbs below.
    for (const [a, b] of JONAH_FINGERS) add(tube(ax, y, z, [b - 0.16, a, 1.14, 0.08, b - 0.02, a, 1.22, 0.092, b + 0.1, a, 1.08, 0.085]), 2);
    add(tube(ax, y, z, [0.72, -0.5, 1.08, 0.09, 0.62, -0.44, 1.18, 0.085, 0.54, -0.3, 1.14, 0.065]), 2);
  }
  return dist();
}, { step: 0.75 });

// --- Nubbinator: Textured FN -----------------------------------------------------------------------
// A sharp-edged low key with rows of small nubs running down the top like drips, each row its own length.

const FN_DROP = [0.7, 0.92, 0.64, 0.45, 0.52, 0.9, 0.66, 0.42, 0.6, 0.94, 0.78];

model('c8586b0f', 'Nubbinator', 'Textured FN', 'body dot', { dot: 'body' }, (x, y, z) => {
  begin();
  const t = clamp(z / 1.02), s = min(1, abs(x) / 0.66), roof = 0.99 + 0.05 * y - 0.1 * (1 - s * s);
  const side = rect(x, y - 0.09 * t, 1 - 0.34 * t, 1 - 0.34 * t, 0.07) * 0.94;
  add(smax(smax(side, z - roof, 0.035), -z, 0.04), 0);
  if (z > 0.8) {
    const i = clamp(round(x / 0.114), -5, 5), q = 0.66 - y, j = clamp(round(q / 0.114), 0, floor(FN_DROP[i + 5] / 0.114));
    add(egg(x - i * 0.114, q - j * 0.114, z - roof, 0.05, 0.05, 0.055), 1);
  }
  return dist();
}, { step: 0.8 });

// --- Q Qaps: Quty ----------------------------------------------------------------------------------
// A soft, round-shouldered block with a wistful face: eyes made of two balls each, sausage brows on the
// top edge, a dimple of a nose, an open mouth low down and two flaps hanging off its cheeks.

/** Distance to a tapered line through x, v, r, x, v, r, … */
const qutyPath = (u, w, p) => {
  let d = 9;
  for (let i = 3; i < p.length; i += 3) {
    const ax = p[i - 3], ay = p[i - 2], dx = p[i] - ax, dy = p[i + 1] - ay, t = clamp(((u - ax) * dx + (w - ay) * dy) / (dx * dx + dy * dy));
    d = min(d, hypot(u - ax - dx * t, w - ay - dy * t) - lerp(p[i - 1], p[i + 2], t));
  }
  return d;
};
const QUTY_FLAP = [1.3, 0.16, 0.94, 0.0, 0.84, -0.26, 0.66, -0.56, 0.42, -0.8, 0.62, -0.92, 0.86, -0.86, 1.3, -0.6];

model('ff0cb62f', 'Q Qaps', 'Quty', 'body eye brow nose mouth flap', { brow: 'eye', nose: 'body', mouth: 'body', flap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.22, 1.32, 0.46, 0.3), egg(x, v + 0.04, n + 0.8, 1.7, 1.8, 1.27), 0.12), 0);
  if (dist() > 0.5) return dist() - 0.3;
  raise(poly(ax, v, QUTY_FLAP) - 0.04, 0.1, 5, 0.05);
  if (n > -0.3) {
    raise(qutyPath(ax, v, [0.1, 0.94, 0.05, 0.36, 0.95, 0.07, 0.64, 0.87, 0.07, 0.82, 0.74, 0.045]), 0.1, 2, 0.09);
    if (n > 0) {
      sink(disc(ax - 0.4, v - 0.47, 0.19, 0.28), 0.06, 0, 0.06);
      add(ball(ax - 0.4, v - 0.57, n - 0.35, 0.16), 1);
      add(ball(ax - 0.4, v - 0.36, n - 0.39, 0.125), 1);
      raise(abs(hypot(x, v + 0.0) - 0.085) - 0.025, 0.03, 0, 0.03);
      sink(hypot(x, v) - 0.075, 0.09, 3, 0.03);
      // Mouth: a low, wide opening with a rolled rim.
      raise(abs(disc(x, v + 0.76, 0.35, 0.19)) - 0.05, 0.06, 0, 0.06);
      carve(egg(x, v + 0.76, n - 0.46, 0.33, 0.175, 0.2), 0.03, 4);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Q Qaps: Morning Star --------------------------------------------------------------------------
// A horned, maned beast in a furry block: a pale mask with a heavy brow and long fangs, one paw over the
// front edge, the other round a trident.

const STAR_MASK = [0, 0.5, 0.38, 0.54, 0.66, 0.5, 0.71, 0.26, 0.58, -0.08, 0.5, -0.32, 0.32, -0.48, 0, -0.52];

const STAR_HORN = [0.44, 0.62, 0.34, 0.15, 0.5, 0.84, 0.38, 0.11, 0.56, 1.1, 0.46, 0.015];
const STAR_BROW = [0, 0.3, 0.58, 0.09, 0.3, 0.38, 0.54, 0.085, 0.56, 0.44, 0.4, 0.06];
const STAR_FORK = [0, 0.0, 0.1, 0.07, 0.16, 0.03, 0.1, 0.075, 0.19, 0.16, 0.12, 0.07, 0.16, 0.36, 0.14, 0.02];

model('b33307cb', 'Q Qaps', 'Morning Star', 'body mask hair horn ear eye nose fang paw fork belly', { mask: 'body', hair: 'body', ear: 'horn', paw: 'body', fork: 'horn', belly: 'body', nose: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.18, 0.16, 0.16), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (n > -0.5) melt(egg(x, v - 0.2, n - 0.12, 0.84, 0.74, 0.44), 0.12, 0);
  if (dist() < 0.07) {
    // Fur in locks: over the crown it is combed away from the parting, elsewhere it hangs.
    const u = n < 0.02 && v < 0.7 ? y : x, w = n < 0.02 && v < 0.7 ? z : v;
    if (v > 0.52 && ax < 0.42) swell(0.045 * sin(ax * 16 - v * 15) + 0.05 * (min(ax, 0.1) - 0.1) * 6);
    else swell((0.055 * scales(u + 0.22 * noise(u * 3, w * 3, 1, 5), w + 0.12 * noise(u * 4, w * 2, 2, 8), 0.2, 0.24) - 0.035) * smooth(0, 0.35, z));
    if (v > 0.5 && ax < 0.4) paint(sin(ax * 16 - v * 15) * -0.1, 2);
    if (n > 0) paint(disc(x - 0.05, v + 0.86, 0.5, 0.2), 10);
  }
  // Round ears and short, thick horns.
  if (v > 0.2) {
    const e = hypot(ax - 0.82, (v - 0.62) * 0.9);
    melt(smax(e - 0.25, abs(n - 0.14) - 0.11, 0.09), 0.04, 4);
    carve(egg(ax - 0.84, v - 0.6, n - 0.3, 0.15, 0.17, 0.17), 0.03, 4);
    add(tube(ax, v, n, STAR_HORN), 3);
  }
  if (n > 0) {
    add(smax(egg(x, v - 0.04, n - 0.3, 0.8, 0.64, 0.31), poly(ax, v, STAR_MASK) - 0.02, 0.07), 1);
    if (dist() < 0.4) {
      // Brow in one bar, dipping over the nose; narrow eyes right under it.
      melt(tube(ax, v, n, STAR_BROW), 0.05, 1);
      carve(egg((ax - 0.34) * 0.96 + (v - 0.2) * 0.26, (v - 0.2) * 0.96 - (ax - 0.34) * 0.26, n - 0.6, 0.17, 0.085, 0.12), 0.03, 1);
      add(egg((ax - 0.34) * 0.96 + (v - 0.2) * 0.26, (v - 0.2) * 0.96 - (ax - 0.34) * 0.26, n - 0.52, 0.155, 0.08, 0.08), 5);
      melt(limb(x, v, n, 0, 0.26, 0.56, 0, 0.06, 0.62, 0.1, 0.13), 0.06, 1);
      melt(egg(ax - 0.21, v + 0.13, n - 0.57, 0.27, 0.21, 0.23), 0.05, 1);
      melt(egg(x, v + 0.37, n - 0.46, 0.3, 0.12, 0.2), 0.03, 1);
      add(egg(x, v - 0.1 + 0.25 * ax * ax, n - 0.74, 0.17 - 0.1 * clamp(0.1 - v, 0, 0.3), 0.115, 0.1), 6);
      add(limb(ax, v, n, 0.32, -0.2, 0.64, 0.34, -0.56, 0.74, 0.1, 0.015), 7);
    }
    // The paw on the left.
    melt(egg(x + 0.78, v + 0.56, n - 0.32, 0.27, 0.2, 0.26), 0.03, 8);
    if (material() === 8) carve(limb(abs(x + 0.78) - 0.085, v, n, 0, -0.5, 0.62, 0, -0.76, 0.5, 0.02), 0.05, 8);
  }
  // The fist on the right with the trident in it.
  if (x > 0.4) {
    const p = x - 0.92, h = n - 0.3;
    add(limb(p, v, h, 0.0, -0.86, 0, -0.02, 0.0, 0.06, 0.065), 9);
    add(tube(abs(p + 0.02), v, h, STAR_FORK), 9);
    add(limb(p, v, h, -0.02, 0.0, 0.1, -0.02, 0.44, 0.14, 0.075, 0.02), 9);
    add(egg(p, v + 0.42, h - 0.04, 0.22, 0.24, 0.23), 8);
    if (material() === 8) carve(limb(p, abs(v + 0.42) - 0.065, h, -0.2, 0, 0.23, 0.2, 0, 0.23, 0.02), 0.05, 8);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#f4f2ee' } });

// --- Rubrehose: Awooga -----------------------------------------------------------------------------
// A wolf that has seen something: both eyes out on stalks from their sockets, the snout thrown up and the
// lips dragged down to a fang at each corner, all on a shaggy mat of fur.

const AWOOGA_LIP = [0, -0.4, 1.16, 0.19, 0.3, -0.46, 0.94, 0.19, 0.6, -0.44, 0.64, 0.19, 0.84, -0.5, 0.34, 0.15];
/** A stalk with the eyeball on it, p measured from its foot. */
const awoogaEye = (p, y, z) => {
  add(limb(p, y, z, 0, 0.14, 0.9, 0.03, 0.3, 1.72, 0.095), 7);
  add(egg(p - 0.03, y - 0.32, z - 1.84, 0.24, 0.16, 0.16), 8);
  melt(egg(p - 0.03, y - 0.24, z - 1.9, 0.15, 0.15, 0.15), 0.04, 8);
  paint(egg(p - 0.01, y - 0.13, z - 2.0, 0.1, 0.1, 0.1), 9);
};
const AWOOGA_JAW = [0, -0.74, 0.72, 0.17, 0.34, -0.74, 0.6, 0.18, 0.7, -0.76, 0.36, 0.16];

const AWOOGA_CHIN = [0, -0.84, 0.36, 0.22, 0.6, -0.84, 0.2, 0.18];
const AWOOGA_GAP = [0, -0.62, 0.98, 0.07, 0.32, -0.64, 0.8, 0.07, 0.6, -0.68, 0.56, 0.1, 0.76, -0.74, 0.44, 0.12];
const AWOOGA_FANG = [0.68, -0.66, 0.66, 0.085, 0.72, -0.88, 0.6, 0.085, 0.71, -1.0, 0.44, 0.025];

model('1bf658c5', 'Rubrehose', 'Awooga', 'body fur lip jaw ear inner socket stalk eye pupil nose mouth tooth', { fur: 'body', lip: 'body', jaw: 'body', ear: 'body', inner: 'ear', socket: 'body', stalk: 'socket' }, (x, y, z) => {
  const ax = abs(x), p = ax - 0.27;
  begin();
  if (z > 1.75) { awoogaEye(p, y, z); return min(dist(), z - 1.5); } // nothing else reaches this high
  add(cap(x, y, z, 0.62, 0.12, 0, 0.72), 0);
    melt(egg(x, y - 0.12, z - 0.56, 0.84, 0.76, 0.42), 0.12, 0);
  // Jaw, then the snout and the lips over it, with a dark gap left between.
  melt(tube(ax, y, z, AWOOGA_JAW), 0.12, 3);
  melt(tube(ax, y, z, AWOOGA_CHIN), 0.12, 3);
  carve(tube(ax, y, z, AWOOGA_GAP), 0.03, 11);
  melt(limb(x, y, z, 0, 0.12, 0.96, 0, -0.42, 1.28, 0.26, 0.17), 0.06, 2);
  melt(tube(ax, y, z, AWOOGA_LIP), 0.08, 2);
  if (dist() < 0.06) {
    const q = max(ax, abs(y)) - 0.8;
    if (z < 0.42) swell(0.06 * abs(sin((ax > abs(y) ? y : x) * 13 + 2 * noise(x * 4, y * 4, z * 4, 3))) * smooth(0.42, 0.2, z) - 0.03 * smooth(0.42, 0.2, z));
    else if (material() !== 3) swell(0.022 * sin(atan2(x, y + 0.5) * 20 + 4 * noise(x * 3, y * 3, z * 2, 6)));
    if (material() !== 11) paint(max(z - 0.26 - 0.1 * noise(x * 7, y * 7, 1, 4), -q - 0.1), 1);
  }
  // Fangs hooked over the lower lip.
  add(tube(ax, y, z, AWOOGA_FANG), 12);
  // Ears standing at the back corners.
  if (y > 0.1) {
    const e = ax - 0.72 - 0.16 * (z - 0.9), f = y - 0.58 - 0.1 * (z - 0.9);
    melt(egg(e, f, z - 0.86, 0.22, 0.17, 0.46), 0.05, 4);
    carve(egg(e + 0.03, f + 0.15, z - 0.96, 0.13, 0.13, 0.32), 0.03, 5);
  }
  // Nose: a fat button with two deep nostrils.
  add(egg(x, y + 0.52, z - 1.36, 0.2, 0.15, 0.14), 10);
  carve(egg(ax - 0.085, y + 0.6, z - 1.46, 0.05, 0.06, 0.06), 0.03, 10);
  // Sockets like rolled collars, stalks, and the eyeballs with a dome for the pupil.
  add(ring(p, (y - 0.14) * 0.9 - (z - 1.0) * 0.43, (z - 1.0) * 0.9 + (y - 0.14) * 0.43, 0.18, 0.1), 6);
  awoogaEye(p, y, z);
  return dist();
}, { step: 0.6, defaults: { eye: '#ecebe4', pupil: '#17161a', nose: '#1b1a1e', mouth: '#1c1719', tooth: '#efebdc' } });

// --- Rubrehose: Bad Trip: Collab with Bogan Caps ---------------------------------------------------
// A key that screams: two tall, thick-rimmed eyes with a zigzag for a pupil, a big and a small ball under
// them, and a mouth that takes up the whole front, uneven teeth above and below.

const BADTRIP_ZIG = [0.07, 0.27, -0.08, 0.13, 0.08, 0.0, -0.08, -0.13, 0.07, -0.27];
const BADTRIP_MAW = [-0.46, -0.13, 0.46, -0.13, 0.68, -0.24, 0.84, -0.7, 0.9, -1.24, -0.9, -1.24, -0.84, -0.7, -0.68, -0.24];
const BADTRIP_UPPER = [[-0.72, -0.62, 0.075, 0.12], [-0.6, -0.48, 0.085, 0.13], [-0.45, -0.37, 0.09, 0.14], [-0.28, -0.31, 0.095, 0.16], [-0.09, -0.29, 0.105, 0.19], [0.12, -0.29, 0.105, 0.19], [0.31, -0.31, 0.095, 0.16], [0.47, -0.36, 0.09, 0.14], [0.61, -0.44, 0.085, 0.13], [0.73, -0.56, 0.075, 0.12]];
const BADTRIP_LOWER = [[-0.76, 0.14], [-0.59, 0.11], [-0.43, 0.1], [-0.27, 0.1], [-0.11, 0.1], [0.05, 0.1], [0.21, 0.11], [0.62, 0.12], [0.78, 0.15]];

model('8f6365', 'Rubrehose', 'Bad Trip - Collab with Bogan Caps', 'body rim ball socket zig tooth maw tongue', { rim: 'body', ball: 'rim', tongue: 'maw' }, (x, y, z) => {
  // q runs down the front from the edge of the top, m sticks out of it.
  const q = (y + 0.2) * 0.58 + (z - 1.14) * 0.815, m = (z - 1.14) * 0.58 - (y + 0.2) * 0.815, t = clamp(z / 1.25), roof = 1.14 + 0.16 * (y + 0.2);
  begin();
  add(smax(smax(rect(x, y - 0.02 * t, 1 - 0.27 * t, 1 - 0.2 * t, 0.12) * 0.95, max(z - roof, m), 0.07), -z, 0.04), 0);
  if (dist() > 0.5) return dist() - 0.35;
  if (m > -0.5 && q < 0.1) {
    carve(max(poly(x, q, BADTRIP_MAW), -0.36 - m), 0.04, 6);
    if (dist() < 0.4) {
      // Something hangs at the back of the throat.
      add(limb(x, q, m, 0.02, -0.6, -0.26, 0.02, -0.74, -0.24, 0.07, 0.09), 7);
      for (const [a, b, r, h] of BADTRIP_UPPER) if (abs(x - a) < 0.3) add(smax(egg(x - a, q - b, m + 0.03, r * 1.12, h * 1.15, 0.12), -(q - b) - h * 0.86, 0.04), 5);
      for (const [a, h] of BADTRIP_LOWER) if (abs(x - a) < 0.3) add(egg(x - a, q + 1.12, m + 0.02, 0.088, h * 1.2, 0.11), 5);
    }
  }
  if (z > 0.8) {
    // The eyes lie on the top, side by side, and share one thick rim.
    const w = y - 0.24, s = x < 0 ? -1 : 1, p = x * s - 0.25 - 0.03 * w, h = z - roof, e = rect(p, w, 0.165, 0.34, 0.165);
    add(hypot(max(abs(e - 0.03) - 0.02, 0), h - 0.0) - 0.085, 1);
    if (e < 0.03) { paint(e, 3); add(max(e, h - 0.02), 3); }
    let d = 9; for (let i = 2; i < BADTRIP_ZIG.length; i += 2) d = min(d, line(p * s, w, BADTRIP_ZIG[i - 2], BADTRIP_ZIG[i - 1], BADTRIP_ZIG[i], BADTRIP_ZIG[i + 1], 0.022));
    if (e < 0.0) add(max(d, abs(h - 0.02) - 0.03), 4);
    // Bag under the eyes, running out into the two balls.
    melt(tube(x, y, z, [-0.44, -0.2, 1.16, 0.09, -0.16, -0.16, 1.18, 0.07, 0.16, -0.16, 1.18, 0.07, 0.46, -0.2, 1.16, 0.09]), 0.04, 1);
    add(ball(x + 0.52, y + 0.2, z - 1.21, 0.15), 2);
    add(ball(x - 0.53, y + 0.2, z - 1.25, 0.23), 2);
  }
  return dist();
}, { name: 'Bad Trip: Collab with Bogan Caps', step: 0.7, defaults: { socket: '#1a191d', zig: '#f0ede4', tooth: '#efe9d8', maw: '#1c191c' } });

// --- TripleNight.Kaps: YAMA ------------------------------------------------------------------------
// The judge of the underworld as an ogre: one eye bulging, the other squinting, tusks up over the lip, the tongue
// hanging over a square chin, horns on the corners and long ears with a drop in each.

const YAMA_EAR = [1.08, 0.5, 1.1, 0.0, 1.02, -0.46, 0.86, -0.46, 0.82, 0.1];
const YAMA_DROP = [0.98, -0.44, 0.2, 0.08, 1.02, -0.66, 0.22, 0.115];
const YAMA_HORN = [0.68, 0.66, 0.16, 0.21, 0.76, 0.9, 0.2, 0.175, 0.76, 1.1, 0.26, 0.115, 0.65, 1.3, 0.3, 0.015];
const YAMA_BROW = [0.12, 0.28, 0.4, 0.08, 0.44, 0.38, 0.38, 0.09, 0.8, 0.3, 0.22, 0.08];
const YAMA_BUMPS = [[-0.62, 0.56, 0.05], [-0.4, 0.62, 0.075], [0.26, 0.56, 0.065], [0.46, 0.48, 0.055], [0.62, 0.58, 0.07]];
const YAMA_LIP = [0, -0.13, 0.38, 0.07, 0.4, -0.12, 0.34, 0.08, 0.74, -0.24, 0.22, 0.08];
const YAMA_JAW = [0, -0.56, 0.24, 0.1, 0.36, -0.54, 0.24, 0.12, 0.72, -0.42, 0.2, 0.13];
const YAMA_TEETH = [-0.21, -0.07, 0.08, 0.22];
const YAMA_TUSK_LEFT = [-0.5, -0.44, 0.36, 0.14, -0.55, -0.26, 0.44, 0.12, -0.63, -0.04, 0.5, 0.02];
const YAMA_TUSK_RIGHT = [0.5, -0.44, 0.36, 0.14, 0.55, -0.26, 0.44, 0.12, 0.64, -0.03, 0.5, 0.02];
const YAMA_TONGUE = [0.0, -0.34, 0.3, 0.14, 0.02, -0.62, 0.4, 0.15, 0.06, -0.84, 0.38, 0.1, 0.15, -0.99, 0.36, 0.035];

model('ec5c16e2', 'TripleNight.Kaps', 'YAMA', 'body eye squint horn bump tusk tooth tongue ear drop nose maw', { squint: 'eye', bump: 'horn', tusk: 'horn', tooth: 'horn', tongue: 'eye', ear: 'body', drop: 'horn', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.16, 1.2, 0.2, 0.16), 0);
  if (dist() > 0.75) return dist() - 0.55;
  if (n > -0.6) {
    // Ears down the sides, a drop on the end of each.
    add(smax(poly(ax, v, YAMA_EAR) - 0.03, abs(n - 0.06 - 0.12 * (0.4 - v)) - 0.09, 0.07), 8);
    add(tube(ax, v, n, YAMA_DROP), 9);
    if (v > 0.3) {
      add(tube(ax, v, n, YAMA_HORN), 3);
      add(limb(ax, v, n, 0.9, 0.5, 0.0, 1.14, 0.66, 0.08, 0.1, 0.03), 3);
    }
  }
  if (n > 0) {
    // Two bulging halves of a forehead, a deep cleft between them.
    if (v > 0) {
      melt(egg(ax - 0.4, v - 0.56, n - 0.2, 0.42, 0.25, 0.26), 0.08, 0);
      melt(tube(ax, v, n, YAMA_BROW), 0.06, 0);
      if (dist() < 0.05 && v > 0.36) swell(0.05 * (noise(x * 5, v * 7, n * 5, 3) - 0.5));
      for (const [a, b, r] of YAMA_BUMPS) add(ball(x - a, v - b, n - 0.42, r), 4);
    }
    // Eyes.
    if (x < 0) { carve(egg(x + 0.48, v - 0.08, n - 0.44, 0.32, 0.3, 0.2), 0.05, 0); add(egg(x + 0.48, v - 0.08, n - 0.3, 0.285, 0.265, 0.22), 1); }
    else {
      carve(max(rect(x - 0.45, v - 0.12 + 0.05 * (x - 0.45), 0.29, 0.13, 0.06), 0.16 - n), 0.05, 0);
      add(smax(rect(x - 0.45, v - 0.12 + 0.05 * (x - 0.45), 0.26, 0.105, 0.05), abs(n - 0.24) - 0.08, 0.06), 2);
      for (const b of [0, 0.09]) melt(tube(x, v, n, [0.2, -0.06 - b, 0.36, 0.03, 0.46, -0.07 - b, 0.36, 0.045, 0.74, -0.0 - b, 0.26, 0.03]), 0.04, 0);
    }
    // Nose, short and broad.
    melt(limb(x, v, n, 0, 0.26, 0.34, 0, 0.02, 0.5, 0.07, 0.12), 0.06, 10);
    melt(egg(ax - 0.12, v + 0.03, n - 0.42, 0.1, 0.08, 0.1), 0.05, 10);
    // Upper lip, the mouth under it, the jaw as a flat shelf in front.
    if (v < 0.2) {
      melt(tube(ax, v, n, YAMA_LIP), 0.05, 0);
      carve(max(rect(x, v + 0.33, 0.56, 0.13, 0.08), 0.1 - n), 0.04, 11);
      melt(tube(ax, v, n, YAMA_JAW), 0.05, 0);
      for (const a of YAMA_TEETH) add(limb(x, v, n, a, -0.2, 0.36, a, -0.32, 0.38, 0.055, 0.028), 6);
      add(tube(x, v, n, YAMA_TUSK_LEFT), 5);
      add(tube(x, v, n, YAMA_TUSK_RIGHT), 5);
      // The tongue, with a groove down it and a curl at the tip.
      const c = x - 0.05 * sin(v * 6);
      add(tube(c, v, n, YAMA_TONGUE), 7);
      if (material() === 7) carve(limb(c, v, n, 0.0, -0.38, 0.47, 0.04, -0.74, 0.55, 0.02), 0.05, 7);
    }
  }
  return dist();
}, { step: 0.62, defaults: { maw: '#19161a' } });

// --- TripleNight.Kaps: CrasCras --------------------------------------------------------------------
// A raven settled on a plain key, looking over its shoulder with the beak wide open.

const CRASCRAS_UP = [0.24, 0.46, 1.58, 0.17, 0.5, 0.58, 1.66, 0.12, 0.75, 0.65, 1.68, 0.08, 0.95, 0.59, 1.61, 0.02];
const CRASCRAS_LOW = [0.24, 0.32, 1.44, 0.13, 0.54, 0.33, 1.4, 0.085, 0.96, 0.3, 1.36, 0.02];
/** Long feathers running down from the head. */
const crascrasLocks = (x, y, z) => { const r = hypot(x - 0.05, y - 0.62, z - 1.6); return sin(atan2(x - 0.05, 0.62 - y) * (r < 0.75 ? 16 : 28) + 3 * noise(x * 2, y * 2, z * 2, 4) + 1.6 * floor(r * 4)); };

model('4e6ab86c', 'TripleNight.Kaps', 'CrasCras', 'body collar bib head wing tip beak lower eye cap', { collar: 'body', bib: 'head', head: 'body', wing: 'body', tip: 'wing', lower: 'beak', beak: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.08, 0.05, 0.92), 9);
  if (z > 0.75 && dist() > 0.4 && y > 0.9) return min(dist(), y - 0.86);
  add(smax(egg(x + 0.05, y + 0.54, z - 0.44, 0.9, 0.62, 0.78), -z, 0.05), 0);
  melt(limb(x, y, z, -0.04, -0.3, 0.86, 0.02, 0.3, 1.34, 0.56, 0.33), 0.16, 0);
  melt(egg(x - 0.06, y - 0.4, z - 1.54, 0.38, 0.34, 0.31), 0.05, 0);
  if (dist() < 0.09 && material() !== 9) {
    const s = 0.82 * y + 0.51 * z, k = 0.05 * crascrasLocks(x, y, z);
    if (s > 0.56) { paint(-1, 3); swell(0.5 * k * smooth(1.05, 0.7, s)); }
    else { paint(-1, s > 0.2 + k ? 2 : s > -0.06 + 1.4 * k ? 1 : 0); swell(0.6 * k); }
  }
  // Wings folded along both sides, laid in rows of feathers.
  const l = egg(x + 0.84, y + 0.42, z - 0.56, 0.26, 0.62, 0.52), r = egg((x - 0.72) * 0.98 - (y + 0.5) * 0.17, (y + 0.5) * 0.98 + (x - 0.72) * 0.17, z - 0.6, 0.3, 0.56, 0.52);
  if (min(l, r) < 0.12) {
    const u = x < 0 ? y * 0.8 + z * 0.4 + 0.3 * x : x + 0.2 * y, w = x < 0 ? x * 0.9 + z * 0.6 + 0.4 * y : y + 0.3 * z, f = scales(u, w, 0.17, 0.36);
    add(max(min(l, r) - 0.08 * f + 0.05, -z) * 0.85, x < 0 ? 4 : w < -0.42 ? 5 : 4);
  } else add(min(l, r) - 0.05, 4);
  // Beak, and an eye like a bead.
  add(tube(x, y, z, CRASCRAS_UP), 6);
  add(tube(x, y, z, CRASCRAS_LOW), 7);
  add(ball(x - 0.19, y - 0.24, z - 1.79, 0.08), 8);
  return dist();
}, { step: 0.62, defaults: { eye: '#17151a' } });

// --- Varsity Keys: Iki Ryō -------------------------------------------------------------------------
// Half lapdog, half ogre: a round-eyed face in a hood with one tall ear, and over the other half a horned demon mask in
// profile with a character on its brow. A paw waves at the front left, a fist rests at the front right.

const IKI_FACE = [-0.36, 0.56, -0.66, 0.32, -0.8, -0.06, -0.7, -0.4, -0.42, -0.62, -0.1, -0.8, 0.22, -0.62, 0.3, -0.4, 0.06, -0.1, -0.08, 0.24];
const IKI_MASK = [-0.3, 0.8, -0.32, 0.56, -0.1, 0.24, 0.04, -0.1, 0.2, -0.34, 0.5, -0.46, 0.92, -0.42, 0.9, -0.2, 0.98, 0.02, 0.9, 0.24, 0.94, 0.42, 0.8, 0.7, 0.5, 0.86, 0.1, 0.9];
const IKI_EAR = [-0.95, 1.0, -0.24, 0.77, -0.77, 0.2];
// The character for "alone", as strokes in a unit square, and the small one beside it.
const IKI_SIGN = [
  [-0.75, 0.9, -0.46, 0.35, -0.5, -0.55, -0.72, -0.95, -0.98, -0.7], [-0.25, 0.95, -0.98, 0.3], [-0.45, 0.1, -1.0, -0.38], [-0.02, 0.55, 0.92, 0.55, 0.92, -0.05, -0.02, -0.05, -0.02, 0.55], [0.44, 1.0, 0.44, -0.72], [-0.14, -0.82, 0.95, -0.66], [0.74, -0.35, 1.02, -0.95],
];
const IKI_RU = [[-0.45, 0.8, -0.42, 0.05, -0.95, -0.8], [0.12, 0.95, 0.12, -0.7, 0.95, 0.05]];
const ikiStrokes = (u, w, l) => { let d = 9; for (const p of l) for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], 0)); return d; };

const IKI_BROW = [0.0, 0.14, 0.44, 0.04, 0.3, 0.1, 0.52, 0.055, 0.6, 0.2, 0.46, 0.06, 0.84, 0.36, 0.36, 0.05];
const IKI_NOSE = [0.7, 0.2, 0.4, 0.09, 0.86, 0.06, 0.44, 0.13];
const IKI_CORD = [-0.28, 0.6, 0.42, 0.04, -0.06, 0.78, 0.42, 0.045, 0.3, 0.9, 0.36, 0.045, 0.66, 0.84, 0.3, 0.045, 0.9, 0.66, 0.24, 0.04];
const IKI_HORN_LEFT = [0.02, 0.76, 0.4, 0.14, -0.02, 0.94, 0.46, 0.09, -0.06, 1.12, 0.52, 0.015];
const IKI_HORN_RIGHT = [0.62, 0.84, 0.28, 0.12, 0.66, 0.98, 0.34, 0.08, 0.68, 1.14, 0.4, 0.015];
const IKI_TUSK = [0.02, -0.28, 0.22, -0.3, 0.42, -0.14, 0.42, 0.0];

model('8666d996', 'Varsity Keys', 'Iki Ryō', 'body face mask ear horn sign cord tusk tooth eye glint nose mouth bean', { face: 'body', mask: 'body', ear: 'face', horn: 'ear', sign: 'horn', cord: 'mask', tusk: 'horn', tooth: 'tusk', nose: 'eye', mouth: 'eye', bean: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.16, 0.24, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (n > -0.2 && x < 0 && v > 0) {
    // The ear: a tall triangle, hollow in front, standing clear of the hood.
    const e = poly(x, v, IKI_EAR), t = n - 0.34 - 0.06 * v;
    add(smax(e - 0.03, abs(t) - 0.14, 0.06), 0);
    carve(smax(e + 0.06, -0.02 - t, 0.04), 0.03, 3);
  }
  if (n > 0) {
    melt(egg(x, v - 0.06, n - 0.14, 0.94, 0.86, 0.28), 0.1, 0);
    // The dog's half, sunk a little into the hood.
    const f = poly(x, v, IKI_FACE);
    if (f < 0.25) {
      carve(max(f - 0.02, 0.26 - n), 0.05, 0);
      add(smax(f, egg(x + 0.26, v + 0.12, n - 0.16, 0.72, 0.84, 0.29), 0.05), 1);
      melt(egg(x + 0.08, v + 0.5, n - 0.38, 0.27, 0.2, 0.18), 0.08, 1);
      add(egg(x + 0.5, v + 0.09, n - 0.37, 0.19, 0.2, 0.13), 9);
      paint(max(disc(x + 0.45, v + 0.04, 0.065), 0.3 - n), 10);
      add(egg(x + 0.09, v + 0.36, n - 0.54, 0.105, 0.075, 0.07), 11);
      carve(egg(x + 0.06, v + 0.63, n - 0.52, 0.11, 0.045, 0.08), 0.02, 12);
    }
    // The ogre's half: brow, socket, a nose that breaks the outline, a grin.
    const k = poly(x, v, IKI_MASK);
    if (k < 0.25) {
      add(smax(k, n - 0.5 + 0.22 * ((x - 0.35) ** 2 + (v - 0.2) ** 2), 0.08), 2);
      melt(egg(x - 0.28, v - 0.34, n - 0.44, 0.36, 0.32, 0.12), 0.08, 2);
      carve(egg(x - 0.5, v - 0.02, n - 0.56, 0.24, 0.12, 0.14), 0.06, 2);
      melt(tube(x, v, n, IKI_BROW), 0.05, 2);
      melt(tube(x, v, n, IKI_NOSE), 0.06, 2);
      raise(ikiStrokes((x - 0.24) / 0.23, (v - 0.4) / 0.26, IKI_SIGN) * 0.23 - 0.032, 0.05, 5, 0.02);
      raise(ikiStrokes((x - 0.72) / 0.16, (v - 0.52) / 0.18, IKI_RU) * 0.16 - 0.032, 0.05, 5, 0.02);
    }
    // Cord round the brow, two horns through it, the tusk and the teeth.
    add(tube(x, v, n, IKI_CORD), 6);
    add(tube(x, v, n, IKI_HORN_LEFT), 4);
    add(tube(x, v, n, IKI_HORN_RIGHT), 4);
    add(smax(poly(x, v, IKI_TUSK) - 0.02, abs(n - 0.5) - 0.07, 0.05), 7);
    if (x > 0.4) {
      const g = every(x - 0.75, 4, 0.105);
      carve(max(rect(x - 0.74, v + 0.21, 0.25, 0.13, 0.05), 0.34 - n), 0.03, 2);
      add(smax(rect(g, v + 0.15, 0.047, 0.06, 0.02), abs(n - 0.42) - 0.06, 0.03), 8);
      add(smax(rect(g, v + 0.28, 0.047, 0.05, 0.02), abs(n - 0.4) - 0.06, 0.03), 8);
      for (const a of [0.52, 0.98]) add(limb(x, v, n, a, -0.17, 0.42, a + (a > 0.7 ? 0.02 : -0.02), -0.02, 0.46, 0.055, 0.015), 8);
    }
  }
  if (v < 0) {
    // Fist.
    add(box(x - 0.68, v + 0.66, n - 0.24, 0.33, 0.27, 0.24, 0.16), 0);
    melt(limb(x, v, n, 0.88, -0.9, 0.14, 0.72, -0.74, 0.24, 0.2, 0.24), 0.08, 0);
    // Paw, tilted, with a long pad and three toes.
    const p = (x + 0.72) * 0.9 + (v + 0.72) * 0.42, q = (v + 0.72) * 0.9 - (x + 0.72) * 0.42, h = n - 0.3;
    add(egg(p, q, h, 0.33, 0.37, 0.24), 0);
    add(egg(p - 0.03, q + 0.13, h - 0.19, 0.14, 0.18, 0.09), 13);
    add(egg(p + 0.18, q - 0.0, h - 0.18, 0.075, 0.1, 0.08), 13);
    add(egg(p + 0.07, q - 0.2, h - 0.18, 0.08, 0.1, 0.08), 13);
    add(egg(p - 0.13, q - 0.17, h - 0.17, 0.075, 0.1, 0.08), 13);
  }
  return dist();
}, { step: 0.66, defaults: { eye: '#1d1b1f', glint: '#f4f2ee' } });

// --- Varsity Keys: Gracia --------------------------------------------------------------------------
// A calm face behind a lace mask, long feathered hair parted in the middle, a spiky flower on one side of the hood
// and a ribbed horn with a wing on the other. A carved border runs round the foot of the key.

const GRACIA_HAIR = [0, 0.74, 0.38, 0.1, 0.26, 0.68, 0.42, 0.12, 0.52, 0.42, 0.38, 0.13, 0.62, 0.04, 0.32, 0.14, 0.64, -0.34, 0.3, 0.16, 0.6, -0.68, 0.3, 0.17, 0.5, -0.96, 0.3, 0.12];
const GRACIA_HORN = [0.86, 0.14, 0.3, 0.17, 0.85, 0.42, 0.4, 0.17, 0.66, 0.64, 0.46, 0.15, 0.4, 0.74, 0.5, 0.11, 0.1, 0.76, 0.52, 0.03];
const GRACIA_WING = [1.0, 0.5, 0.04, 0.1, 0.96, 0.82, 0.08, 0.16, 0.7, 1.04, 0.1, 0.16, 0.34, 1.1, 0.14, 0.05];
const GRACIA_STAR = [0, 0.2, 0.06, 0.09, 0.22, 0.09, 0.1, -0.02, 0.17, -0.13, 0, -0.07];
const GRACIA_LACE = [[0, 0.38, 0.055, 0.045], [0.07, 0.29, 0.03, 0.06], [0.17, 0.37, 0.05, 0.035], [0.27, 0.33, 0.045, 0.045], [0.19, 0.26, 0.05, 0.035], [0.31, 0.22, 0.04, 0.055], [0.25, 0.15, 0.04, 0.035], [0.35, 0.08, 0.035, 0.055], [0.28, 0.02, 0.055, 0.035], [0.31, -0.08, 0.05, 0.035]];
/** How far along the horn a point lies, for its ribs. */
const graciaAlong = (x, v) => atan2(v - 0.2, x - 0.28);

model('7122f68c', 'Varsity Keys', 'Gracia', 'body hair face mask star lace flower horn wing border neck lip', { hair: 'body', lace: 'star', flower: 'star', horn: 'flower', wing: 'horn', border: 'flower', neck: 'body', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.14, 1.12, 0.14, 0.14), 0);
  if (z < 0.4) {
    // The border: a carved band of knobs.
    const s = abs(x) > abs(y) ? y : x, k = every(s, 9, 0.23);
    add(smax(rect(x, y, 1.0, 1.0, 0.1) - 0.035 * cos(k * 13) * (0.8 + 0.4 * sin(s * 11)), abs(z - 0.15) - 0.13, 0.07), 9);
  }
  if (dist() > 0.75) return dist() - 0.55;
  if (n > -0.3) {
    melt(egg(x, v - 0.06, n - 0.06, 0.88, 0.92, 0.42), 0.12, 0);
    if (n > 0) {
      const o = disc(x, v + 0.14, 0.68, 0.88);
      carve(max(o, 0.24 - n), 0.06, 0);
      // Neck, then the face.
      add(limb(x, v, n, 0, -0.96, 0.16, 0, -0.7, 0.2, 0.26, 0.24), 10);
      const f = egg(x, v + 0.17, n - 0.3, 0.5 - 0.12 * clamp(-v - 0.35, 0, 0.6), 0.74, 0.32);
      add(f, 2);
      if (f < 0.12) {
        if (v < 0.1) {
          melt(limb(x, v, n, 0, 0.0, 0.58, 0, -0.24, 0.65, 0.05, 0.09), 0.06, 2);
          melt(egg(ax - 0.09, v + 0.25, n - 0.6, 0.065, 0.055, 0.065), 0.04, 2);
          melt(egg(ax - 0.065, v + 0.47, n - 0.57, 0.12, 0.055, 0.07), 0.03, 11);
          melt(egg(x, v + 0.55, n - 0.55, 0.13, 0.05, 0.07), 0.02, 11);
          carve(limb(ax, v, n, 0, -0.51, 0.67, 0.16, -0.505, 0.61, 0.015), 0.025, 11);
          melt(egg(x, v + 0.76, n - 0.46, 0.15, 0.1, 0.12), 0.06, 2);
        }
        // The mask from the hairline to the nose, lace standing on it.
        const m = v + 0.1 - 0.05 * cos(x * 9);
        if (m > 0) {
          swell(0.02); paint(-m, 3);
          let l = 9; for (const [a, b, c, d] of GRACIA_LACE) l = min(l, disc(ax - a, v - b, c, d));
          raise(max(l, -m), 0.035, 5, 0.02);
          raise(poly(ax, v, GRACIA_STAR), 0.06, 4, 0.03);
        }
      }
      // Hair in overlapping locks.
      const h = tube(ax, v, n, GRACIA_HAIR);
      add(h < 0.1 ? (h - 0.06 * scales((ax - 0.58) * 0.9 + 0.16 * v, v + 0.5 * abs(ax - 0.58), 0.17, 0.25) + 0.03) * 0.85 : h, 1);
    }
  }
  if (n > -0.3 && v > 0) {
    // Flower: two rings of pointed petals.
    if (x < 0) {
      const p = x + 0.74, q = v - 0.62, r = hypot(p, q), a = atan2(q, p) + 0.2, s = (2 * PI) / 8;
      if (r < 0.8) {
        const k = a - s * round(a / s), j = a + s / 2 - s * round((a + s / 2) / s);
        add(max(egg(r * cos(k) - 0.24, r * sin(k), n - 0.32 - 0.16 * r, 0.27, 0.13, 0.07), abs(r * sin(k)) * 0.86 + r * cos(k) * 0.5 - 0.25), 6);
        add(max(egg(r * cos(j) - 0.16, r * sin(j), n - 0.43 - 0.22 * r, 0.2, 0.1, 0.06), abs(r * sin(j)) * 0.86 + r * cos(j) * 0.5 - 0.17), 6);
        add(ball(p, q, n - 0.46, 0.08), 6);
      } else add(r - 0.55, 6);
    } else {
      const g = tube(x, v, n, GRACIA_WING), h = tube(x, v, n, GRACIA_HORN);
      add(g < 0.1 ? (g - 0.045 * scales(atan2(v - 0.4, x - 0.3) * 0.8, -hypot(x - 0.3, v - 0.4), 0.2, 0.3) + 0.02) * 0.85 : g, 8);
      add(h < 0.1 ? (h + 0.011 * sin(graciaAlong(x, v) * 36)) * 0.85 : h, 7);
    }
  }
  return dist();
}, { step: 0.64 });

// --- Win Keys: Hambone -----------------------------------------------------------------------------
// A block of a pig with a wild look: eyes popping under a heavy, heart-shaped brow, fat cheeks, a snout to match and two
// buck teeth over the chin, with a lick of hair on top.

const HAMBONE_EAR = [0.5, 0.78, 0.64, 0.93, 0.97, 1.02, 0.96, 0.52, 0.84, 0.6];
const HAMBONE_BROW = [0, 0.46, 0.34, 0.09, 0.2, 0.69, 0.32, 0.11, 0.48, 0.76, 0.28, 0.11, 0.8, 0.58, 0.18, 0.09];
const HAMBONE_HAIRLINE = [0.28, 0.7, 0.02, 0.48, 0.75, 0.035, 0.7, 0.66, 0.02];
const HAMBONE_LICK = [0.02, 0.58, 0.46, 0.03, 0.03, 0.76, 0.42, 0.09, 0.03, 0.96, 0.3, 0.13];
const HAMBONE_WEDGE = [0.04, 0.03, -0.3, 0.13, -0.3, -0.16];

model('19f083a3', 'Win Keys', 'Hambone', 'body eye pupil tooth tuft brow mouth', { tuft: 'tooth', brow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.16, 1.18, 0.2, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.5;
  // Small ears folded forward on the corners.
  if (v > 0.4) {
    const e = poly(ax, v, HAMBONE_EAR);
    melt(smax(e - 0.02, abs(n - 0.2) - 0.14, 0.06), 0.04, 0);
    carve(egg(ax - 0.84, v - 0.86, n - 0.38, 0.17, 0.17, 0.12), 0.05, 0);
  }
  if (n > 0) {
    // Cheeks to the edge of the key and past it.
    melt(egg(ax - 0.68, v + 0.34, n - 0.2, 0.42, 0.46, 0.36), 0.1, 0);
    melt(egg(x, v + 0.1, n - 0.2, 0.5, 0.5, 0.26), 0.1, 0);
    // Brow: two arches that dip to a point in the middle.
    melt(tube(ax, v, n, HAMBONE_BROW), 0.06, 0);
    raise(max(qutyPath(ax, v, HAMBONE_HAIRLINE), 0.14 - n), 0.02, 5, 0.02);
    carve(egg(ax - 0.47, v - 0.3, n - 0.44, 0.27, 0.27, 0.16), 0.05, 0);
    add(egg(ax - 0.47, v - 0.3, n - 0.34, 0.235, 0.235, 0.22), 1);
    // Both eyes look the same way: a wedge cut out of each on the left.
    if (material() === 1 && n > 0.3) { const p = x - (x < 0 ? -0.47 : 0.47); paint(max(poly(p, v - 0.3, HAMBONE_WEDGE), 0.38 - n), 2); }
    // Mouth, teeth, snout over them.
    carve(smax(rect(x, v + 0.48, 0.44, 0.12, 0.1), 0.24 - n, 0.03), 0.05, 6);
    const u = ax - 0.165 + 0.04 * (v + 0.4);
    add(smax(rect(u, v + 0.7, 0.155, 0.3, 0.06), abs(n - 0.42) - 0.1, 0.05), 3);
    add(egg(x, v + 0.16, n - 0.46, 0.35, 0.27, 0.2), 0);
    melt(smax(disc(x, v + 0.17, 0.31, 0.23), abs(n - 0.6) - 0.07, 0.05), 0.04, 0);
    carve(egg(ax - 0.13, v + 0.17, n - 0.69, 0.075, 0.1, 0.08), 0.03, 0);
    // A lick of hair, wide at the back and pointed over the brow.
    add(tube(x, v, n, HAMBONE_LICK), 4);
  }
  return dist();
}, { step: 0.68, defaults: { eye: '#17161a', pupil: '#f0eeea', mouth: '#1c181a' } });

// --- Win Keys: Goon --------------------------------------------------------------------------------
// A red panda up to no good: masked, white-cheeked, tongue showing, with a thick blob of something poured over one ear
// and running down round its eye.

const GOON_EAR = [0.4, 0.72, 0.44, 0.98, 0.6, 1.06, 0.85, 1.05, 0.98, 0.92, 1.0, 0.56];
const GOON_HOLLOW = [0.46, 0.56, 0.53, 0.91, 0.63, 0.97, 0.82, 0.96, 0.89, 0.86, 0.92, 0.4];
const GOON_MUZZLE = [0, 0.16, 0.1, 0.04, 0.27, -0.16, 0.52, -0.25, 0.64, -0.46, 0.64, -0.68, 0.44, -0.86, 0, -0.92];
const GOON_NOSE = [-0.21, -0.39, -0.13, -0.29, 0.12, -0.29, 0.21, -0.39, 0.12, -0.54, 0.0, -0.61, -0.12, -0.54];

const GOON_MOUTH = [0, -0.75, 0.54, 0.065, 0.28, -0.75, 0.48, 0.065, 0.54, -0.66, 0.36, 0.03];
const GOON_PITS = [[0.3, -0.36], [0.4, -0.46], [0.29, -0.5]];
const GOON_RUN_SHORT = [-0.12, 0.92, 0.14, -0.13, 0.72, 0.11];
const GOON_RUN_MIDDLE = [0.12, 0.9, 0.18, 0.3, 0.66, 0.16, 0.2, 0.42, 0.1, 0.17, 0.28, 0.105];
const GOON_RUN_LONG = [0.2, 0.84, 0.18, 0.46, 0.62, 0.17, 0.72, 0.36, 0.14, 0.83, 0.06, 0.11, 0.82, -0.12, 0.12];

model('87757a55', 'Win Keys', 'Goon', 'body rim inner spot eye pupil slime muzzle track cheek nose tongue mouth', { rim: 'muzzle', inner: 'track', spot: 'rim', track: 'body', cheek: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.2, 1.18, 0.24, 0.16), 0);
  if (dist() > 0.7) return dist() - 0.5;
  // Coat: dark bands from the eyes down, pale cheeks outside them, all in short locks.
  if (dist() < 0.06) {
    if (n > -0.35 && v < 0.12) paint(max(0.74 + 0.05 * sin(v * 22) - ax, v + 0.12 * ax, -0.86 - v), 9);
    if (n > 0) paint(max(abs(ax - 0.5 + 0.3 * (v + 0.1)) - 0.2 - 0.03 * sin(v * 24), v - 0.12, -0.9 - v), 8);
    const u = n > 0 ? x : y, w = n > 0 ? v : z;
    swell(0.042 * (noise(u * 3.5 + 0.8 * sin(w * 5), w * 12 + 3 * abs(u), 1, 6) - 0.5) * smooth(0, 0.3, z));
  }
  if (n > 0) {
    // Eyes in dark rings.
    melt(egg(ax - 0.4, v - 0.08, n - 0.26, 0.26, 0.25, 0.12), 0.06, 8);
    add(egg(ax - 0.4, v - 0.08, n - 0.34, 0.185, 0.185, 0.16), 4);
    paint(max(disc(ax - 0.4, v - 0.08, 0.095), 0.4 - n), 5);
    // Muzzle, the mouth under it and its lower lip.
    const m = poly(ax, v, GOON_MUZZLE);
    if (m < 0.3) {
      raise(m - 0.02 * sin(v * 30 + ax * 9), 0.08, 7, 0.06);
      melt(smax(egg(x, v + 0.48, n - 0.3, 0.54, 0.42, 0.24), m, 0.05), 0.06, 7);
      carve(tube(ax, v, n, GOON_MOUTH), 0.03, 12);
      add(egg(x - 0.02, v + 0.79, n - 0.47, 0.18, 0.08, 0.1), 11);
      if (material() === 7) for (const [a, b] of GOON_PITS) carve(ball(ax - a, v - b, n - 0.5 + 0.28 * a, 0.035), 0.03, 7);
      add(smax(poly(x, v, GOON_NOSE) - 0.01, abs(n - 0.54) - 0.1, 0.07), 10);
    }
    add(egg((x + 0.3) * 0.88 - (v - 0.44) * 0.47, (v - 0.44) * 0.88 + (x + 0.3) * 0.47, n - 0.28, 0.1, 0.15, 0.08), 3);
  }
  // The blob: over the top and the back, then down in runs of different length.
  if (x > -0.5 && v > -0.4) {
    const pool = max(0.9 - v, -0.16 - x), run = min(
      qutyPath(x, v, GOON_RUN_SHORT), qutyPath(x, v, GOON_RUN_MIDDLE),
      qutyPath(x, v, GOON_RUN_LONG));
    raise(smin(pool, run, 0.1), 0.12, 6, 0.13);
  }
  if (v > 0.35) {
    const e = poly(ax, v, GOON_EAR), t = n - 0.2;
    add(smax(e - 0.02, abs(t) - 0.17, 0.06), 1);
    carve(smax(poly(ax, v, GOON_HOLLOW), -0.02 - t, 0.03), 0.03, 2);
  }
  return dist();
}, { step: 0.64, defaults: { pupil: '#17151a', eye: '#17151a', nose: '#1b1a1e', tongue: '#e83c98', mouth: '#1f191c' } });
