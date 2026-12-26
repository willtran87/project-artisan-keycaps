// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, visage, hood, paw, thorns } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models49.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Level caps: the shroud -----------------------------------------------------------------------------------------
// oculus, Dollface and Dogface wear the same block: a hood of webbed cloth around an oval mask, and a puckered
// chest under the chin. Materials: 0 hood, 1 mask, 2 eye, 3 chest, 4 the webbing on the sides.

const SHROUD_HEM = [0, -0.63, 0.34, 0.06, 0.45, -0.58, 0.32, 0.06, 0.8, -0.63, 0.2, 0.07];
const SHROUD_V = 0.21, SHROUD_F = 1.11; // where the middle of the mask lies, and its scale

const shroudBlock = (x, y, z, ax, v, n) => {
  begin();
  const e = wedge(x, y, z, 0.88, 0.12, 1.42, 0.22, 0.12);
  add(e, 0);
  if (e > 0.5) return;
  const d = disc(x, v - SHROUD_V, 0.625, 0.755);
  if (e < 0.12 && d > 0.1 && v > -0.75) {
    // Strands that hang down the sides and swing in under the chin, with slits between them.
    const a = max(smooth(0.6, 0.72, ax + 0.12 * smooth(0.2, -0.4, v)), smooth(-0.3, -0.5, v)), u = hypot(ax, 1.1 * min(0, v - 0.05)) - 0.9 * min(0, n);
    const q = sin(u * 27 + 9 * noise(x * 2.3, v * 2.3, n * 1.4, 3)), slit = smooth(0.48, 0.66, noise(x * 6, v * 3.4, n * 4, 8));
    swell(a * smooth(1.12, 0.88, v) * smooth(0, 0.25, z) * (0.05 * q - 0.11 * slit * smooth(0.5, -0.3, q)));
    if (ax > 0.82 - 0.1 * q || (a > 0.5 && q < -0.5)) paint(-1, 4);
    if (slit > 0.6 && q < 0.2 && a > 0.6) paint(-1, 4);
  }
  if (v < -0.36) {
    // The chest: a row of soft cushions, each drawn in at a stitch.
    let c = smax(wedge(x, y, z, 0.95, 0.14, 1.32, 0.4, 0.2), v + 0.53, 0.12);
    if (c < 0.12) { const w = every(x, 5, 0.42), r = hypot(w, v + 0.84); c += 0.07 * smooth(0.17, 0.0, r) + 0.03 * smooth(0.06, 0.0, abs(abs(w) - 0.21 + 0.05 * sin(v * 9 + 9 * x))); }
    add(c, 3);
    melt(tube(ax, v, n, SHROUD_HEM), 0.08, 0);
  }
  if (n > -0.1) {
    // A rolled edge, and the hollow the mask lies in.
    melt(hypot(d - 0.085, n - 0.22) - 0.08, 0.08, 0);
    carve(max(d, 0.04 - n), 0.03, 0);
  }
};
/** The mask itself: an oval, only a little domed. */
const shroudMask = (X, w, n) => add(smax(disc(X, w, 0.55, 0.67), egg(X, w, n + 0.5, 0.92, 1.08, 0.92), 0.12) * 0.95 * SHROUD_F, 1);
const shroudMelt = (d, k) => melt(d * SHROUD_F, k * SHROUD_F, 1), shroudAdd = (d, m) => add(d * SHROUD_F, m), shroudCut = (d, k) => carve(d * SHROUD_F, k * SHROUD_F, 1);

// --- Level caps: Dollface -------------------------------------------------------------------------------------------
// A porcelain mask in a webbed hood: large eyes under lids drawn out into wings, a small nose, full lips.

const DOLLFACE_LID = [0.08, 0.13, 0.43, 0.024, 0.15, 0.225, 0.46, 0.03, 0.26, 0.255, 0.44, 0.032, 0.36, 0.2, 0.38, 0.032, 0.46, 0.23, 0.3, 0.028, 0.54, 0.3, 0.2, 0.018];
const DOLLFACE_LOWER = [0.09, 0.12, 0.42, 0.02, 0.2, 0.065, 0.43, 0.026, 0.32, 0.1, 0.39, 0.024, 0.37, 0.18, 0.36, 0.02];
const DOLLFACE_LIP = [0, -0.3, 0.49, 0.03, 0.05, -0.285, 0.49, 0.034, 0.12, -0.31, 0.47, 0.03, 0.2, -0.355, 0.41, 0.016];

model('796ebfc4', 'Level caps', 'Dollface', 'body face eye chest side', { chest: 'body', side: 'body', eye: 'face' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, N = Z * C - y * S;
  shroudBlock(x, y, z, abs(x), v, N);
  if (dist() > 0.5) return dist() - 0.25;
  if (N > 0) {
    const X = x / SHROUD_F, ax = abs(X), w = (v - SHROUD_V) / SHROUD_F, n = N / SHROUD_F;
    shroudMask(X, w, n);
    shroudMelt(egg(ax - 0.31, w + 0.08, n - 0.28, 0.17, 0.15, 0.13), 0.14);
    shroudMelt(egg(X, w - 0.42, n - 0.26, 0.34, 0.16, 0.16), 0.14);
    shroudCut(egg(ax - 0.23, w - 0.15, n - 0.5, 0.18, 0.12, 0.14), 0.08);
    // Brow, nose and chin.
    shroudMelt(limb(ax, w, n, 0.07, 0.27, 0.4, 0.33, 0.36, 0.33, 0.04, 0.03), 0.08);
    shroudMelt(tube(X, w, n, [0, 0.3, 0.38, 0.04, 0, 0.1, 0.43, 0.04, 0, -0.1, 0.52, 0.055]), 0.06);
    shroudMelt(ball(ax - 0.065, w + 0.13, n - 0.46, 0.042), 0.04);
    shroudMelt(egg(X, w + 0.53, n - 0.28, 0.15, 0.1, 0.12), 0.1);
    // Eyes between two lids; the upper one runs on past the eye.
    shroudAdd(egg(ax - 0.225, w - 0.155, n - 0.35, 0.13, 0.085, 0.09), 2);
    shroudMelt(tube(ax, w, n, DOLLFACE_LID), 0.025);
    shroudMelt(tube(ax, w, n, DOLLFACE_LOWER), 0.025);
    // Lips.
    shroudMelt(egg(X, w + 0.36, n - 0.36, 0.2, 0.12, 0.1), 0.08);
    shroudCut(tube(ax, w, n, [0, -0.345, 0.52, 0.02, 0.17, -0.36, 0.46, 0.014]), 0.02);
    shroudMelt(tube(ax, w, n, DOLLFACE_LIP), 0.025);
    shroudMelt(egg(X, w + 0.4, n - 0.45, 0.125, 0.042, 0.055), 0.025);
  }
  return dist();
}, { step: 0.5 });

// --- Level caps: oculus ---------------------------------------------------------------------------------------------
// The same hood around a mask that is nothing but three eyes, set in a triangle, with soft ridges running between them.

/** One lidded eye at (a, b): f 1 or -1 says to which side its lid trails off, t tilts it. */
const oculusEye = (x, w, n, a, b, h, f, t) => {
  const X = (x - a) * f, W = w - b, p = X * cos(t) + W * sin(t), q = W * cos(t) - X * sin(t), k = n - h;
  if (hypot(p, q) > 0.45) return;
  shroudCut(egg(p, q, k - 0.1, 0.17, 0.12, 0.12), 0.06);
  shroudAdd(egg(p, q, k + 0.03, 0.12, 0.075, 0.08), 2);
  shroudMelt(tube(p, q, k, OCULUS_LID), 0.025);
  shroudMelt(tube(p, q, k, OCULUS_UNDER), 0.025);
  shroudMelt(tube(p, q, k, OCULUS_FOLD), 0.04);
};
const OCULUS_LID = [-0.15, -0.02, 0.03, 0.022, -0.08, 0.075, 0.06, 0.032, 0.03, 0.09, 0.065, 0.034, 0.12, 0.045, 0.045, 0.03, 0.2, -0.03, 0.0, 0.018];
const OCULUS_UNDER = [-0.15, -0.02, 0.03, 0.02, -0.06, -0.08, 0.045, 0.026, 0.06, -0.08, 0.045, 0.024, 0.15, -0.01, 0.02, 0.018];
const OCULUS_FOLD = [-0.2, 0.04, 0.0, 0.02, -0.12, 0.15, 0.03, 0.028, 0.03, 0.185, 0.03, 0.03, 0.17, 0.12, 0.01, 0.026, 0.25, 0.01, -0.04, 0.016];

model('c854168e', 'Level caps', 'oculus', 'body face eye chest side', { chest: 'body', side: 'body', eye: 'face' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, N = Z * C - y * S;
  shroudBlock(x, y, z, abs(x), v, N);
  if (dist() > 0.5) return dist() - 0.25;
  if (N > 0) {
    const X = x / SHROUD_F, ax = abs(X), w = (v - SHROUD_V) / SHROUD_F, n = N / SHROUD_F;
    shroudMask(X, w, n);
    // Ridges between the eyes, like three noses that meet in the middle.
    shroudMelt(smin(smin(limb(X, w, n, -0.03, 0.15, 0.27, -0.1, 0.44, 0.29, 0.08, 0.12), limb(X, w, n, 0.12, 0.05, 0.27, 0.4, 0.05, 0.28, 0.08, 0.09), 0.08), limb(X, w, n, -0.03, -0.06, 0.27, -0.12, -0.38, 0.29, 0.08, 0.12), 0.08), 0.12);
    oculusEye(X, w, n, 0.23, 0.32, 0.36, 1, -0.1);
    oculusEye(X, w, n, -0.29, 0.09, 0.37, -1, 0.1);
    oculusEye(X, w, n, 0.23, -0.24, 0.38, 1, 0.12);
  }
  return dist();
}, { step: 0.5 });

// --- Level caps: Dogface --------------------------------------------------------------------------------------------
// The hood again, around a small pug of a face: eyes that bulge, one of them half shut from below, a button nose,
// hanging jowls full of folds, and a tongue out of the corner of the mouth.

model('7b1a100d', 'Level caps', 'Dogface', 'body face eye chest side tongue tooth', { chest: 'body', side: 'body', eye: 'face', tongue: 'face', tooth: 'face' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, N = Z * C - y * S;
  shroudBlock(x, y, z, abs(x), v, N);
  if (dist() > 0.5) return dist() - 0.25;
  if (N > 0) {
    const X = x / SHROUD_F, ax = abs(X), w = (v - SHROUD_V) / SHROUD_F, n = N / SHROUD_F, u = X - 0.02, au = abs(u);
    shroudMask(X, w, n);
    // Creases across the lower half.
    if (dist() < 0.06 && w < 0.06 && material() === 1) swell(0.024 * sin(w * 38 + 5 * au + 4 * noise(x * 4, w * 4, 1, 6)) * smooth(0.06, -0.1, w) * smooth(-0.6, -0.4, w));
    // Eyes and the lids around them.
    shroudAdd(ball(au - 0.33, w - 0.2, n - 0.28, 0.18), 2);
    shroudMelt(tube(au, w, n, [0.13, 0.16, 0.38, 0.022, 0.18, 0.33, 0.4, 0.034, 0.33, 0.41, 0.35, 0.038, 0.48, 0.35, 0.23, 0.032]), 0.03);
    shroudMelt(tube(au, w, n, [0.12, 0.12, 0.4, 0.025, 0.22, 0.03, 0.41, 0.032, 0.38, 0.02, 0.35, 0.034, 0.52, 0.09, 0.2, 0.03]), 0.03);
    // The bag that has come up over the right one.
    shroudMelt(smax(ball(u - 0.34, w - 0.17, n - 0.29, 0.205), w - 0.2 + 0.36 * (u - 0.16), 0.03), 0.02);
    // Nose, and a muzzle that hangs over the mouth.
    shroudMelt(egg(au - 0.11, w + 0.06, n - 0.38, 0.13, 0.13, 0.13), 0.05);
    shroudMelt(egg(au - 0.3, w + 0.17, n - 0.32, 0.13, 0.16, 0.12), 0.05);
    shroudMelt(limb(u, w, n, 0, 0.3, 0.38, 0, 0.12, 0.45, 0.05, 0.05), 0.08);
    shroudAdd(egg(u, w - 0.09, n - 0.5, 0.07, 0.055, 0.06), 1);
    // The mouth turns down at both ends.
    shroudCut(tube(u, w, n, [-0.27, -0.33, 0.42, 0.03, -0.14, -0.2, 0.5, 0.034, 0, -0.16, 0.52, 0.034, 0.14, -0.2, 0.5, 0.034, 0.29, -0.28, 0.4, 0.028]), 0.03);
    shroudMelt(tube(u, w, n, [-0.2, -0.36, 0.38, 0.04, 0, -0.26, 0.43, 0.055, 0.2, -0.33, 0.38, 0.045]), 0.04);
    shroudAdd(tube(u, w, n, [-0.2, -0.22, 0.42, 0.06, -0.24, -0.36, 0.42, 0.075, -0.23, -0.44, 0.36, 0.07]), 5);
    shroudAdd(min(limb(u, w, n, 0.12, -0.28, 0.45, 0.12, -0.2, 0.47, 0.035, 0.03), limb(u, w, n, 0.21, -0.3, 0.42, 0.23, -0.16, 0.44, 0.032, 0.028)), 6);
  }
  return dist();
}, { step: 0.5 });

// --- Level caps: Profane --------------------------------------------------------------------------------------------
// A veil in fine pleats held by a crown of thorns. It opens in a pointed arch over the lower half of a face;
// under the chin lies a broad yoke, its ends curled under, with two hollows and a knot between them.

const PROFANE_ARCH = [0, 0.3, 0.14, 0.22, 0.34, 0.04, 0.54, -0.18, 0.66, -0.48, 0.76, -0.78, 0.86, -1.3, -0.1, -1.3, -0.1, 0.3];
const PROFANE_HEM = [0, 0.35, 0.3, 0.045, 0.16, 0.26, 0.29, 0.05, 0.38, 0.06, 0.3, 0.055, 0.59, -0.17, 0.3, 0.06, 0.71, -0.48, 0.31, 0.065, 0.82, -0.78, 0.33, 0.065, 0.88, -1.02, 0.34, 0.06];
const PROFANE_THORN = [[-0.84, -0.04, 0.2], [-0.72, 0.1, -0.24], [-0.46, -0.03, -0.26], [-0.24, 0.12, 0.22], [0.06, 0.1, 0.24], [0.14, -0.1, -0.24], [0.5, 0.14, 0.2], [0.5, 0.06, -0.24], [0.82, 0.05, 0.2], [0.84, 0.02, -0.24]];
const PROFANE_YOKE = [-0.1, -0.66, 0.3, -0.64, 0.6, -0.68, 0.72, -0.82, 0.68, -0.98, 0.52, -1.06, -0.1, -1.12];
const PROFANE_WELL = [0.07, -0.79, 0.42, -0.78, 0.38, -0.94, 0.26, -1.03, 0.11, -1.0];

model('d21d8c19', 'Level caps', 'Profane', 'body face chest hem thorn yoke knot spike', { chest: 'body', hem: 'body', thorn: 'body', spike: 'thorn', yoke: 'chest', knot: 'yoke' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const e = wedge(x, y, z, 0.92, 0.08, 1.36, 0.26, 0.08);
  add(e, 0);
  if (e > 0.5) return dist() - 0.28;
  if (e < 0.1) {
    // Pleats below the crown, close together at the sides; lumpy cloth above it.
    const u = ax - 0.9 * min(0, n - 0.1);
    if (v < 0.72) swell(0.03 * sin(u * 29 + 3 * noise(x * 2, v * 1.2, n * 2, 5)) * smooth(0.18, 0.55, ax));
    else swell(0.06 * noise(x * 5, y * 5, z * 5, 9) - 0.02);
  }
  if (n > -0.4) {
    const arch = poly(ax, v, PROFANE_ARCH);
    carve(max(arch, -0.02 - n), 0.02, 2);
    if (arch < 0.12) {
      // The chest is the block again, a step further in.
      add(smax(wedge(x, y, z, 0.86, 0.06, 1.32, 0.18, 0.06), v + 0.5, 0.05), 2);
      // Mouth, nose tip and a broad chin.
      const w = v + 0.22;
      add(smax(egg(x, w, n - 0.02, 0.56, 0.44, 0.32), arch + 0.01, 0.03), 1);
      melt(egg(x, w - 0.0, n - 0.22, 0.27, 0.16, 0.12), 0.1, 1);
      melt(tube(x, w, n, [0, 0.5, 0.26, 0.05, 0, 0.32, 0.39, 0.08]), 0.05, 1);
      melt(ball(ax - 0.1, w - 0.29, n - 0.31, 0.06), 0.04, 1);
      carve(ball(ax - 0.055, w - 0.245, n - 0.4, 0.035), 0.02, 1);
      carve(tube(ax, w, n, [0, 0.0, 0.41, 0.03, 0.27, -0.02, 0.32, 0.02]), 0.02, 1);
      melt(tube(ax, w, n, [0, 0.06, 0.37, 0.045, 0.07, 0.075, 0.37, 0.05, 0.18, 0.04, 0.34, 0.038, 0.26, -0.005, 0.3, 0.02]), 0.025, 1);
      melt(egg(x, w + 0.085, n - 0.335, 0.17, 0.058, 0.075), 0.025, 1);
      melt(egg(x, w + 0.28, n - 0.2, 0.17, 0.11, 0.12), 0.08, 1);
      if (v < -0.5) {
        const k = 0.18 + 0.06 * cos(x * 3);
        add(smax(poly(ax, v, PROFANE_YOKE), n - k - 0.12, 0.06), 5);
        carve(max(poly(ax, v, PROFANE_WELL), 0.14 - n), 0.02, 2);
        carve(max(line(ax, v, 0.5, -0.8, 0.62, -0.99, 0.024), k + 0.07 - n), 0.02);
        add(smax(max(ax - 0.04 - 0.5 * abs(v + 0.89), abs(v + 0.89) - 0.13), n - k - 0.18, 0.04), 6);
      }
    }
    // The rolled edge, in small waves.
    add((tube(ax, v, n, PROFANE_HEM) - 0.022 * sin(v * 24 + 2 * sign(x))) * 0.85, 3);
  }
  // The crown: two twigs wound round each other, and their thorns.
  if (abs(v - 0.7) < 0.42) {
    const a = (ax < 0.93 ? x : sign(x) * (1.21 - n)) * 8, R = smax(ax - 0.93, n - 0.27, 0.12), V = v - 0.7 - 0.03 * sin(x * 4), back = max(-0.55 - n, y - 0.8);
    add(max(hypot(V - 0.045 * sin(a), R - 0.03 - 0.03 * cos(a)) - 0.048, back), 4);
    add(max(hypot(V + 0.045 * sin(a), R - 0.03 + 0.03 * cos(a)) - 0.044, back), 4);
    if (n > -0.1) for (const [a0, dx, dv] of PROFANE_THORN) add(tube(x, v, n, [a0, 0.7, 0.32, 0.05, a0 + dx * 0.3, 0.7 + dv * 0.6, 0.36, 0.042, a0 + dx, 0.7 + dv * 1.1, 0.36, 0.018]), dv > 0 ? 7 : 4);
  }
  return dist();
}, { step: 0.6 });

// --- Level caps: Woodsman -------------------------------------------------------------------------------------------
// Hair and beard over the whole block, and a window in them for the eyes: a heavy brow, a broad nose, hollow cheeks.

const WOODSMAN_LOCKS = [
  [0.04, 0.14, 0.5, 0.07, 0.2, 0.07, 0.5, 0.1, 0.38, -0.1, 0.44, 0.1, 0.45, -0.34, 0.4, 0.09, 0.38, -0.58, 0.42, 0.07, 0.42, -0.8, 0.46, 0.03],
  [0.24, -0.1, 0.44, 0.06, 0.29, -0.3, 0.46, 0.08, 0.22, -0.56, 0.45, 0.08, 0.16, -0.78, 0.48, 0.07, 0.24, -1.0, 0.52, 0.03],
  [0.62, 0.1, 0.3, 0.07, 0.55, -0.16, 0.36, 0.09, 0.64, -0.42, 0.36, 0.1, 0.56, -0.7, 0.42, 0.09, 0.66, -1.0, 0.44, 0.03],
];
const WOODSMAN_HAIR = [
  [0.74, 0.74, 0.22, 0.08, 0.83, 0.42, 0.24, 0.09, 0.76, 0.05, 0.28, 0.09, 0.86, -0.36, 0.3, 0.1, 0.78, -0.85, 0.38, 0.06],
  [0.9, 0.6, 0.02, 0.09, 0.97, 0.2, 0.02, 0.09, 0.92, -0.2, 0.08, 0.09, 1.0, -0.6, 0.12, 0.07],
];
const WOODSMAN_FRINGE = [[-0.9, 0.7, 0.2, 0.05, -0.5, 0.84, 0.32, 0.1, 0, 0.86, 0.36, 0.11, 0.45, 0.8, 0.32, 0.11, 0.78, 0.6, 0.24, 0.06], [-0.46, 1.2, 0.14, 0.03, -0.34, 1.02, 0.26, 0.08, 0.1, 1.0, 0.28, 0.11, 0.5, 0.94, 0.22, 0.11, 0.82, 0.72, 0.16, 0.05]];

model('f68755a0', 'Level caps', 'Woodsman', 'body face eye hair lip bead', { hair: 'body', lip: 'body', bead: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const e = wedge(x, y, z, 0.9, 0.14, 1.36, 0.26, 0.14);
  add(e, 0);
  if (e > 0.5) return dist() - 0.28;
  if (n > -0.3) {
    if (ax > 0.4) for (const p of WOODSMAN_HAIR) melt(tube(ax, v, n, p), 0.04, 0);
    // The face.
    const w = v - 0.42;
    if (v > -0.12) {
      carve(max(rect(x, w - 0.02, 0.66, 0.36, 0.1), 0.12 - n), 0.04, 1);
      add(smax(egg(x, w + 0.02, n - 0.02, 0.76, 0.6, 0.34), rect(x, w, 0.66, 0.4, 0.1), 0.03), 1);
      melt(tube(ax, w, n, [0, 0.21, 0.36, 0.1, 0.3, 0.24, 0.35, 0.11, 0.58, 0.18, 0.24, 0.1]), 0.05, 1);
      carve(egg(ax - 0.31, w - 0.05, n - 0.44, 0.21, 0.12, 0.17), 0.05, 1);
      add(egg(ax - 0.31, w - 0.05, n - 0.29, 0.13, 0.08, 0.09), 2);
      melt(egg(ax - 0.43, w + 0.2, n - 0.27, 0.2, 0.12, 0.13), 0.06, 1);
      melt(tube(x, w, n, [0, 0.18, 0.42, 0.06, 0, 0.0, 0.46, 0.07, 0, -0.17, 0.55, 0.1]), 0.05, 1);
      melt(ball(ax - 0.12, w + 0.2, n - 0.45, 0.07), 0.05, 1);
      // Fringe, combed over from the left.
      if (v > 0.35) for (const p of WOODSMAN_FRINGE) melt(tube(x, v, n, p), 0.05, 3);
    }
    if (v < 0.5) {
      // Beard: a moustache that sweeps down both sides of the mouth, lock over lock; a tuft under the lip.
      add(egg(x, v + 0.42, n - 0.1, 0.66, 0.6, 0.3), 0);
      const s = x + 0.05 * sin(v * 8 + 1); // the two halves don't match
      if (v < 0.36 && n > 0) for (const p of WOODSMAN_LOCKS) melt(tube(abs(s), v, n, p), 0.02, 0);
      carve(egg(x, v + 0.24, n - 0.5, 0.2, 0.2, 0.16), 0.04, 0);
      add(egg(x, v + 0.33, n - 0.4, 0.19, 0.22, 0.13), 4);
      add(egg(x - 0.04, v + 0.92, n - 0.46, 0.12, 0.085, 0.09), 5);
    }
  }
  if (dist() < 0.06 && material() !== 1 && material() !== 2 && material() !== 5) {
    // Every strand waves; the fringe runs across, the rest down.
    const m = material(), k = noise(x * 2.2, v * 1.8, n * 2.2, 4), t = m === 3 ? v + 0.25 * x * x - 0.9 * n : ax * (1 - 0.18 * v) - 0.9 * n + 0.07 * sin(v * 6 + 3 * sign(x) + 4 * k);
    swell((m === 4 ? 0.016 : 0.034) * smooth(-0.15, 0.3, z) * sin(t * 27 + 9 * k));
  }
  return dist();
}, { step: 0.55 });

// --- Bro Caps: BroBot: Defender Class -------------------------------------------------------------------------------
// The robot after the battle. One half of the face is whole: a slanted brow plate over a narrow eye, a nose like a wedge.
// The other half is shot open, with a lens, a spring and torn metal in the hole, and there is a bullet hole in the jaw.

const DEFENDER_FACE = [-0.68, -0.34, 0.74, -0.34, 0.74, 0.86, -0.68, 0.86], DEFENDER_EYE = [-0.16, -0.12, -0.17, 0.12, -0.56, 0.2, -0.58, 0.0, -0.5, -0.1];
const DEFENDER_BROW = [-0.11, 0.08, -0.12, 0.42, -0.6, 0.58, -0.8, 0.5, -0.8, 0.18], DEFENDER_BROW2 = [0.11, 0.1, 0.12, 0.42, 0.62, 0.58, 0.76, 0.5, 0.74, 0.34, 0.6, 0.38, 0.52, 0.3, 0.4, 0.35, 0.33, 0.2, 0.22, 0.2];
const DEFENDER_HOLE = [0.16, 0.12, 0.14, -0.08, 0.24, -0.12, 0.3, -0.24, 0.48, -0.2, 0.6, -0.3, 0.84, -0.26, 0.95, -0.06, 0.92, 0.22, 0.72, 0.24, 0.62, 0.33, 0.48, 0.26, 0.42, 0.33, 0.28, 0.24];
const DEFENDER_NOOK = [-0.8, 0.1, -0.66, 0.1, -0.64, -0.14, -0.5, -0.2, -0.48, -0.34, -0.8, -0.34];

model('6ca9bdeb', 'Bro Caps', 'BroBot: Defender Class', 'body eye scrap hole lens', { scrap: 'body', hole: 'scrap', lens: 'hole' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04;
  begin();
  const c = cap(x, y, z, 0.76, 0.04, 0, 1.2);
  add(c, 0);
  if (c > 0.35) return dist() - 0.12;
  if (z > 0.8) {
    // Everything above the jaw lies a step lower.
    carve(max(poly(x, Y, DEFENDER_FACE), 1.13 - z), 0.015, 0);
    carve(max(poly(x, Y, DEFENDER_NOOK), 1.02 - z), 0.015, 0);
    carve(max(poly(x, Y, DEFENDER_EYE), 1.02 - z), 0.01, 1);
    // Plates over the eyes, higher towards the back.
    const h = 1.18 + 0.1 * smooth(0.1, 0.5, Y);
    add(max(poly(x, Y, DEFENDER_BROW), z - h, 0.95 - z, c - 0.03), 0);
    add(max(poly(x, Y, DEFENDER_BROW2), z - h, 0.95 - z, c - 0.03), 0);
    // The nose: narrow at the top, broad and high at the tip.
    add(max(ax - 0.05 - 0.06 * smooth(0.25, -0.1, Y), abs(Y - 0.14) - 0.33, z - 1.19 - 0.09 * smooth(0.25, -0.1, Y), 1.0 - z), 0);
    // The wound.
    const r = poly(x, Y, DEFENDER_HOLE) + 0.04 * noise(x * 9, y * 9, 1, 3) - 0.02;
    carve(max(r, 0.86 - z), 0.015, 3);
    if (r < 0.1) {
      add(ball(x - 0.35, Y - 0.03, z - 0.95, 0.17), 4);
      const s = (x - 0.62) * 0.42 + (Y + 0.04) * 0.9, t = (x - 0.62) * 0.9 - (Y + 0.04) * 0.42;
      add(smax(hypot(t, z - 1.12) - 0.075 - 0.022 * sin(s * 62), abs(s) - 0.2, 0.02) * 0.75, 2);
      if (x > 0.62) { const b = ball(x - 0.82, Y + 0.02, z - 1.0, 0.18); add(b + 0.1 * noise(x * 8, y * 8, z * 8, 6) - 0.03, 2); }
    }
    // Bullet hole: a ring of bent metal round a pit.
    const q = hypot(x - 0.44, Y + 0.52);
    melt(smax(hypot(q - 0.11, z - 1.19) - 0.03, 0, 0.001), 0.03, 0);
    carve(max(q - 0.085, 1.0 - z), 0.02, 3);
  }
  // Crest over the back edge and mouth plate over the front one.
  add(max(c - 0.1, ax - 0.17, 0.46 - Y, 0.72 - z), 0);
  add(max(c - 0.055, ax - 0.2 - 0.05 * (1.2 - z), Y + 0.52, 0.72 - z), 0);
  if (ax > 0.6) {
    // Cheek guards at the back corners, and the round ears.
    add(max(c - 0.06, 0.2 - Y, 0.55 - z, z - 1.16), 0);
    const w = hypot(Y - 0.0, z - 0.62);
    if (x < 0) add(max(c - 0.1, w - 0.36), 0);
    else {
      add(max(c - 0.09, w - 0.36 + 0.1 * smooth(0.6, 0.95, z) * noise(y * 7, z * 7, 1, 4)), 0);
      // The same shot tore the side open below the wound.
      const g = hypot(Y + 0.02, (z - 0.92) * 0.8) - 0.22 + 0.1 * noise(y * 8, z * 8, 2, 7);
      carve(max(g, -c - 0.05), 0.02, 3);
      add(max(g - 0.03, c + 0.03 - 0.12 * noise(y * 9, z * 9, 3, 5)), 2);
      const k = hypot((Y + 0.72) * 1.5, z - 0.72 + 0.5 * (Y + 0.72)) - 0.15 + 0.06 * noise(y * 9, z * 9, 5, 2);
      carve(max(k, -c - 0.05), 0.02, 3);
      add(max(k + 0.04, c + 0.02), 2);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8301c' } });

// --- Bro Caps: Tongue Pilot -----------------------------------------------------------------------------------------
// A machine that is all mouth: a mask lying on its back edge, a bow of blunt teeth, a ribbed palate, and a fat
// tongue lolling over the lower lip. A round hatch sits on the left side, pipes and bolts on the rest.

const PILOT_MOUTH = [-0.66, 0.14, -0.54, 0.32, -0.28, 0.4, 0.1, 0.42, 0.44, 0.34, 0.66, 0.16, 0.68, -0.4, 0.56, -0.8, -0.52, -0.8, -0.66, -0.4];
const PILOT_UPPER = [[-0.68, 0.12], [-0.55, 0.3], [-0.34, 0.42], [-0.1, 0.46], [0.14, 0.46], [0.37, 0.4], [0.57, 0.28], [0.7, 0.1]];
const PILOT_LOWER = [[-0.55, -0.48], [-0.34, -0.57], [-0.1, -0.61], [0.72, -0.4]];
const PILOT_PIPE = [0.96, -0.5, 0.35, 0.07, 0.98, -0.1, 0.62, 0.075, 0.9, 0.4, 0.86, 0.075, 0.82, 0.8, 0.82, 0.07];
const PILOT_BOLT = [[0.32, 0.78], [0.62, 0.64], [-0.7, 0.62]];
const PILOT_HC = cos(0.65), PILOT_HS = sin(0.65);

model('679ff046', 'Bro Caps', 'Tongue Pilot', 'body gum tooth tongue maw mask badge', { maw: 'gum', mask: 'tooth', badge: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const e = wedge(x, y, z, 0.88, 0.12, 1.2, 0.32, 0.12);
  add(e, 0);
  if (e > 0.6) return dist() - 0.35;
  if (e < 0.07) swell(0.02 * noise(x * 4, y * 4, z * 4, 2) - 0.03 * smooth(0.035, 0.0, abs(z - 0.42 - 0.1 * sin(3 * (x + y)))));
  if (x > 0.5) {
    // Pipes and bolts along the right side and the back.
    melt(tube(x, y, z, PILOT_PIPE), 0.03, 0);
    add(min(ball(x - 0.98, y + 0.55, z - 0.3, 0.12), ball(x - 0.86, y - 0.8, z - 0.74, 0.13)), 0);
  }
  if (n > -0.45 && v < 0.8) {
    const m = poly(x, v, PILOT_MOUTH) - 0.15;
    // Lips all round, then the cavity, deepest at the back.
    melt(smax(abs(m + 0.05) - 0.12, abs(n - 0.28) - 0.12, 0.1), 0.05, 1);
    const inner = max(m + 0.16, -0.46 - v);
    if (inner < 0.2) {
      carve(smax(inner, -0.34 - n - 0.5 * v, 0.08), 0.05, 4);
      if (material() === 4 && v > 0.05) swell(0.02 * sin(v * 34 + 8 * x * x));
    }
    // Teeth, a blunt one at a time.
    for (const [a, b] of PILOT_UPPER) { const p = x - a, q = v - b; if (abs(p) < 0.4 && abs(q) < 0.4) { const s = a * 0.75, c = cos(s), r = sin(s); add(egg(p * c - q * r, q * c + p * r, n - 0.4 + 0.12 * a * a, 0.125, 0.15, 0.14), 2); } }
    for (const [a, b] of PILOT_LOWER) add(egg(x - a, v - b, n - 0.4, 0.115, 0.11, 0.14), 2);
    // The tongue: out of the throat, up over the lip and down on the right, a shallow groove along it.
    const t = smin(smin(limb(x, v, n, -0.24, 0.0, 0.0, -0.08, -0.12, 0.3, 0.2, 0.26), limb(x, v, n, -0.08, -0.12, 0.3, 0.14, -0.28, 0.46, 0.26, 0.31), 0.3), limb(x, v, n, 0.14, -0.28, 0.46, 0.5, -0.5, 0.4, 0.31, 0.28), 0.3) + 0.03, g = (x + 0.24) * 0.6 + v * 0.8;
    add(t < 0.1 ? t + 0.03 * smooth(0.09, 0.0, abs(g)) * smooth(0.4, 0.7, n) : t, 3);
  }
  // The mask, flat on the slope behind the teeth, narrower at the chin.
  if (v > 0.3) { const p = x + 0.2, q = v - 0.84; add(smax(disc(p, q, 0.38 - 0.09 * smooth(0.1, -0.3, q), 0.32), abs(n - 0.24 + 0.28 * (v - 0.84) + 0.3 * p * p) - 0.07, 0.05), 5); }
  // Two bolts beside it.
  if (v > 0.4) for (const [a, b] of PILOT_BOLT) { const r = hypot(x - a, v - b); add(smax(r - 0.12, abs(n - 0.26 + 0.6 * max(0, v - 0.82)) - 0.09, 0.03), 0); add(smax(r - 0.055, abs(n - 0.3 + 0.6 * max(0, v - 0.82)) - 0.09, 0.03), 0); }
  // The hatch, tipped up a little.
  if (x < -0.3) {
    const a = y + 0.26, b = (z - 0.68) * PILOT_HC + (x + 0.94) * PILOT_HS, o = (z - 0.68) * PILOT_HS - (x + 0.94) * PILOT_HC, r = hypot(a, b);
    add(smax(r - 0.38, abs(o + 0.08) - 0.16, 0.04), 0);
    add(hypot(r - 0.33, o - 0.08) - 0.045, 0);
    add(smax(poly(abs(a), b, [0, 0.1, 0.09, 0.17, 0.18, 0.15, 0.19, 0.03, 0, -0.19]), abs(o - 0.07) - 0.05, 0.03), 6);
  }
  return dist();
}, { step: 0.6 });

// --- Bro Caps: Tongue Pilot 2 ---------------------------------------------------------------------------------------
// A box of worn machinery whose whole top is an open mouth, looking straight up: gums all round, flat teeth lying on
// them, a hole for a throat, and a big pointed tongue standing up out of it. One eye pops out of the back.

const PILOT2_TOOTH = [[-0.48, -0.6, 0.12, 0.085, 0.7], [-0.18, -0.7, 0.14, 0.075, 0.1], [0.16, -0.73, 0.12, 0.07, -0.05], [0.46, -0.66, 0.13, 0.07, -0.3], [0.68, -0.5, 0.13, 0.075, -0.75], [0.76, 0.02, 0.09, 0.075, 1.5], [0.7, 0.34, 0.12, 0.08, 1.2], [0.46, 0.66, 0.13, 0.09, 0.6], [0.14, 0.8, 0.15, 0.1, 0.1], [-0.2, 0.76, 0.14, 0.1, -0.2], [-0.52, 0.52, 0.13, 0.09, -0.8], [-0.7, 0.18, 0.12, 0.08, -1.4]];
const PILOT2_TONGUE = [0.1, -0.36, 0.4, 0.2, 0.12, -0.3, 0.95, 0.24, 0.15, -0.14, 1.4, 0.18, 0.26, 0.02, 1.86, 0.06];
const PILOT2_DISC = [[-0.62, 0.66, 0.2], [-0.05, 0.44, 0.27], [0.56, 0.64, 0.22]];

model('7141add', 'Bro Caps', 'Tongue Pilot 2', 'body gum tooth tongue maw uvula eye iris pupil', { uvula: 'gum', eye: 'tooth', iris: 'eye', pupil: 'iris' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  // The box: straight sides, an uneven rim that stands higher at the corners.
  const rim = 0.72 + 0.12 * smooth(0.9, 1.5, ax + ay) + 0.1 * noise(x * 3, y * 3, 1, 4) + 0.1 * smooth(0.3, 0.9, y);
  const e = smax(cap(x, y, z, 0.88, 0.06, 0, 1.3), (z - rim) * 0.85, 0.06);
  add(e, 0);
  const s = square(x, y);
  if (z > 0.06 && s < 1.15) {
    // Gums: a swollen ring, sloping up to the back, with the throat in the middle.
    const top = 0.84 + 0.1 * smooth(-0.6, 0.8, y), r = hypot(x - 0.04, (y - 0.02) * 0.94);
    add(smax(square(x, y - 0.01) - 0.83 + 0.03 * sin(atan2(y, x) * 5), z - top - 0.05, 0.22), 1);
    carve(smax(r - 0.58 - 0.09 * smooth(0.5, 0.95, z), 0.24 - z, 0.1), 0.12, 1);
    carve(max(hypot(x + 0.1, y - 0.04) - 0.46, 0.1 - z), 0.05, 4);
    paint(max(hypot(x + 0.14, y - 0.08) - 0.5, z - 0.44), 4);
    melt(tube(x, y, z, [-0.06, 0.62, 0.62, 0.12, -0.1, 0.36, 0.56, 0.1, -0.12, 0.26, 0.44, 0.13]), 0.06, 5);
    if (r > 0.45 && z > 0.6) for (const [a, b, l, w, t] of PILOT2_TOOTH) {
      const p = x - a, q = y - b; if (abs(p) > 0.3 || abs(q) > 0.3) continue;
      add(smax(egg(p * cos(t) - q * sin(t), q * cos(t) + p * sin(t), z - 0.92 - 0.1 * smooth(-0.6, 0.8, y), l * 1.15, w * 1.25, 0.11), 0, 0.001), 2);
    }
  }
  // The tongue: broad and flat like a leaf, leaning towards the back.
  if (s < 0.95 && z > 0.2) {
    const h = z - 0.35, m = 0.14 + 0.1 * h, my = -0.36 + 0.36 * h, p = x - m;
    const t = smax((abs(p) - 0.46 * sqrt(max(0, 1 - ((h - 0.4) / 1.16) ** 2)) - 0.01) * 0.8, max(abs(y - my) - 0.23 + 0.1 * smooth(0.6, 1.5, h) + 0.4 * p * p, h - 1.48), 0.2);
    add((t < 0.08 ? t - 0.02 * noise(x * 6, y * 6, z * 5, 3) : t) * 0.8, 3);
  }
  // Machinery on the outside: a hatch on the left that laps over the gum, rings and bolts, folded plates.
  if (s > 0.7) {
    if (x < 0) {
      add(smax(hypot(y - 0.1, z - 0.62) - 0.36, abs(x + 0.9 + 0.12 * (z - 0.6)) - 0.13, 0.05), 0);
      add(hypot(hypot(y - 0.1, z - 0.62) - 0.24, x + 1.03) - 0.035, 0);
    }
    const g = PILOT2_DISC;
    if (y < 0) for (const [a, b, r] of g) { const d = hypot(x - a, z - b); add(smax(d - r, abs(y + 0.92) - 0.12, 0.03), 0); carve(hypot(d - r * 0.62, y + 1.05) - 0.035, 0.02, 0); }
    if (x > 0) { const d = hypot(y + 0.45, z - 0.62); add(smax(d - 0.2, abs(x - 0.94) - 0.1, 0.03), 0); add(hypot(d - 0.12, x - 1.04) - 0.03, 0); add(smax(hypot(y - 0.3, z - 0.5) - 0.32, abs(x - 0.92) - 0.09, 0.04), 0); }
    if (y > 0.5) {
      melt(ball(x + 0.1, y - 0.9, z - 0.78, 0.24), 0.06, 0);
      add(ball(x + 0.1, y - 0.97, z - 0.84, 0.2), 6);
      if (material() === 6) { const d = hypot(x + 0.1, (z - 0.88) * 0.9 - (y - 0.97) * 0.35); if (y > 0.97) { paint(d - 0.11, 7); paint(d - 0.05, 8); } }
    }
  }
  return dist();
}, { step: 0.6, defaults: { maw: '#1c1718', pupil: '#17151a' } });

// --- Bro Caps: Undead Pilot ----------------------------------------------------------------------
// A dead girl looking out of a flying helmet with jaws of its own: seven fat teeth above her fringe, seven more under
// her chin, a phone over each ear and a lamp in a collar on the brow.

/** The helmet, up to the gums and teeth. The Egg Pilot wears the same one. */
const undeadHelmet = (x, y, z, ax, v, n, hole, gum, tooth, lens, pad) => {
  // Ear phones: a disc with a groove round it and a hub.
  const r = hypot(v + 0.02, n + 0.04);
  add(smax(r - 0.54, abs(ax - 0.93) - 0.14, 0.1), 0);
  carve(hypot(r - 0.34, ax - 1.08) - 0.045, 0.03, 0);
  add(smax(r - 0.2, abs(ax - 1.0) - 0.1, 0.05), pad);
  if (n < -0.15) return;
  carve(max(rect(x, v + 0.1, 0.76, 0.8, 0.26), 0.02 - n), 0.04, hole);
  // The brow, scratched with a letter on either side, and the lamp in its collar.
  add(box(x, v - 0.78, n - 0.26, 0.86, 0.15, 0.24, 0.07), 0);
  if (v > 0.5) {
    raise(min(line(x, v, -0.54, 0.7, -0.52, 0.86, 0.022), line(x, v, -0.53, 0.77, -0.4, 0.86, 0.022), line(x, v, -0.53, 0.79, -0.4, 0.7, 0.022)), 0.03, 0);
    raise(abs(disc(x - 0.5, v - 0.78, 0.11, 0.08)) - 0.02, 0.03, 0);
    raise(line(x, v, 0.42, 0.78, 0.58, 0.78, 0.018), 0.03, 0);
    melt(smax(disc(x, v - 0.86, 0.27, 0.23), abs(n - 0.3) - 0.24, 0.06), 0.05, 0);
    add(ball(x, v - 0.88, n - 0.44, 0.165), lens);
  }
  // Gums and teeth, one row arching up and one down.
  const up = v - 0.63 + 0.2 * x * x, lo = v + 0.97 - 0.22 * x * x, k = n + 0.16 * x * x, e = max(ax - 0.76, 0), g = every(x, 7, 0.212);
  add(hypot(up, k - 0.34, e) - 0.12, gum);
  add(hypot(lo, k - 0.32, e) - 0.15, gum);
  add(egg(g, up + 0.12, k - 0.42, 0.116, 0.12, 0.15), tooth);
  add(egg(g, lo - 0.14, k - 0.4, 0.116, 0.115, 0.15), tooth);
  add(hypot(hypot(ax - 0.86, v + 0.86) - 0.05, n - 0.36) - 0.03, 0);
};

model('5ae6efc3', 'Bro Caps', 'Undead Pilot', 'body gum tooth hair skin rim eye ink stitch mouth lens fang', {
  gum: 'body', fang: 'tooth', stitch: 'ink', rim: 'tooth',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.12, 1.36, 0.42, 0.1), z * 0.86 + y * 0.51 - 1.3, 0.2), 0);
  if (dist() > 0.65) return dist() - 0.4;
  undeadHelmet(x, y, z, ax, v, n, 3, 1, 2, 10, 0);
  if (n > 0) {
    // Hair down both sides, the head, and a fringe combed over from the right.
    add(tube(ax, v, n, [0.5, 0.4, 0.4, 0.14, 0.7, 0.1, 0.38, 0.12, 0.7, -0.46, 0.3, 0.1]) + 0.01 * sin(ax * 60), 3);
    add(egg(x, v + 0.13, n - 0.26, 0.7, 0.66, 0.38), 4);
    const edge = 0.3 - 0.46 * abs(x - 0.2) ** 1.1, h = egg(x, v + 0.11, n - 0.27, 0.75, 0.7, 0.43);
    add(smax(h + 0.014 * sin((x - 0.2) * 26 + v * 22 * sign(x - 0.2)), edge - v, 0.04), 3);
    if (n > 0.25) {
      add(egg(ax - 0.31, v + 0.08, n - 0.58, 0.175, 0.18, 0.085), 5);
      paint(disc(ax - 0.3, v + 0.085, 0.13, 0.14), 6);
      paint(disc(ax - 0.295, v + 0.075, 0.042, 0.095), 7);
      if (x > 0) raise(min(line(x, v, 0.15, 0.05, 0.28, 0.12, 0.03), line(x, v, 0.28, 0.12, 0.46, 0.06, 0.036), line(x, v, 0.45, 0.06, 0.56, 0.13, 0.028)), 0.03, 7);
      sink(disc(ax - 0.05, v + 0.22, 0.03, 0.055), 0.03, 7);
      // Mouth full of odd teeth, stitches running on from its corners.
      sink(poly(x, v, [-0.26, -0.37, 0.0, -0.34, 0.26, -0.37, 0.17, -0.58, -0.15, -0.59]), 0.08, 9);
      add(min(egg(every(x, 4, 0.115), v + 0.375, n - 0.6, 0.046, 0.06, 0.07), egg(every(x + 0.01, 3, 0.11), v + 0.56, n - 0.55, 0.046, 0.055, 0.07)), 11);
      raise(max(abs(every(ax - 0.45, 3, 0.095)) - 0.026, abs(v + 0.4 - 0.35 * (ax - 0.36)) - 0.055), 0.025, 8);
    }
  }
  return dist();
}, { step: 0.7, defaults: { ink: '#1a181c' } });

// --- Bro Caps: Egg Pilot -------------------------------------------------------------------------
// The Undead Pilot's helmet on a smooth egg of a face, with calm eyes and a broad nose.

model('cd5bad52', 'Bro Caps', 'Egg Pilot', 'body gum tooth face eye lens pad lip', {
  gum: 'body', tooth: 'body', pad: 'body', eye: 'face', lip: 'face', lens: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.12, 1.36, 0.42, 0.1), z * 0.86 + y * 0.51 - 1.3, 0.2), 0);
  if (dist() > 0.65) return dist() - 0.4;
  undeadHelmet(x, y, z, ax, v, n, 0, 1, 2, 5, 6);
  if (n > 0) {
    visage(x * 0.75, v, n, 0.98, -0.14, 0.33, 3, 4, 7);
    add(egg(ax - 0.33, v + 0.02, n - 0.42, 0.14, 0.07, 0.07), 4);
  }
  return dist();
}, { step: 0.7 });

// --- Bro Caps: War Pilot -------------------------------------------------------------------------
// A girl shouting from the cockpit of a war machine: a riveted frame round the jaws, a wheel over each ear, a skull on
// the brow and a pair of wings across the front.

const WAR_RIVETS = [[0.79, 0.34], [0.8, 0.04], [0.79, -0.28], [0.64, 0.66], [0.36, 0.8], [0.62, -0.7], [0.3, -0.76]];

model('bce47d4b', 'Bro Caps', 'War Pilot', 'body frame gum tooth hair face eye ink red wheel wing skull block', {
  wing: 'wheel', block: 'wheel', skull: 'ink',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.1, 1.42, 0.46, 0.08), z * 0.86 + y * 0.51 - 1.36, 0.14), 0);
  if (dist() > 0.65) return dist() - 0.4;
  // Wheels: four blades and a hub on a plate with a riveted band round it.
  const p = y + 0.04, q = z - 0.56, r = hypot(p, q);
  if (ax > 0.7) {
    add(smax(r - 0.5, abs(ax - 0.9) - 0.12, 0.04), 0);
    add(hypot(r - 0.49, ax - 1.0) - 0.055, 1);
    add(smax(max(r - 0.38, abs(abs(p) - abs(q)) * 0.7 - 0.085), abs(ax - 0.98) - 0.09, 0.03), 9);
    add(egg(ax - 1.05, p, q, 0.07, 0.13, 0.13), 9);
  }
  if (n > -0.1) {
    const hole = rect(x, v - 0.02, 0.72, 0.74, 0.32);
    carve(max(hole, 0.04 - n), 0.03, 4);
    add(smax(abs(hole - 0.045) - 0.065, abs(n - 0.42) - 0.1, 0.05), 1);
    for (const [a, b] of WAR_RIVETS) add(ball(ax - a, v - b, n - 0.51, 0.042), 1);
    // Skull on its block above the frame.
    add(box(x, v - 0.94, n - 0.22, 0.25, 0.17, 0.3, 0.04), 12);
    add(min(egg(x, v - 0.96, n - 0.52, 0.14, 0.12, 0.1), egg(x, v - 0.85, n - 0.54, 0.085, 0.07, 0.07)), 11);
    paint(max(disc(ax - 0.055, v - 0.95, 0.035, 0.035), 0.5 - n), 7);
    // Jaws.
    const up = v - 0.71 + 0.36 * x * x, lo = v + 0.71 - 0.32 * x * x, k = n + 0.2 * x * x, e = max(ax - 0.66, 0);
    add(hypot(up * 0.8 + 0.06, k - 0.4, e) - 0.125, 2);
    add(hypot(lo - 0.06, k - 0.4, e) - 0.12, 2);
    const g = every(x, 8, 0.168);
    add(limb(g, up, k, 0, -0.17, 0.47, 0, -0.25, 0.51, 0.088, 0.05), 3);
    add(limb(g, lo, k, 0, 0.15, 0.47, 0, 0.22, 0.5, 0.086, 0.045), 3);
    // Hair like a hood, the face inside it.
    add(egg(x, v - 0.0, n - 0.18, 0.74, 0.68, 0.42) + 0.014 * sin(hypot(x, v) * 40), 4);
    add(egg(x, v + 0.03, n - 0.34, 0.6, 0.56, 0.34), 5);
    if (n > 0.25) {
      add(smax(egg(x, v - 0.02, n - 0.34, 0.65, 0.61, 0.37) + 0.01 * sin(x * 34), 0.31 - 0.6 * abs(x - 0.06) - v, 0.03), 4);
      // Large eyes with a black rim along the top, brows drawn down.
      raise(disc(ax - 0.27, v + 0.0, 0.18, 0.195), 0.015, 7);
      raise(disc(ax - 0.255, v + 0.035, 0.145, 0.16), 0.03, 6);
      paint(max(disc(ax - 0.25, v + 0.01, 0.055, 0.07), 0.3 - n), 7);
      paint(max(disc(x - 0.25 * sign(x) + 0.06, v - 0.055, 0.05, 0.05), 0.3 - n), 3);
      paint(max(disc(ax - 0.25, v + 0.155, 0.1, 0.035), 0.3 - n), 3);
      raise(line(ax, v, 0.08, 0.21, 0.4, 0.32, 0.03), 0.03, 7);
      // Mouth wide open, a fang at each corner of it.
      sink(poly(x, v, [-0.14, -0.22, 0.0, -0.19, 0.2, -0.2, 0.17, -0.37, 0.02, -0.42, -0.12, -0.37]), 0.05, 8);
      add(min(limb(x, v, n, -0.08, -0.22, 0.66, -0.07, -0.28, 0.65, 0.038, 0.016), limb(x, v, n, 0.13, -0.21, 0.65, 0.13, -0.27, 0.64, 0.038, 0.016)), 3);
    }
  }
  // Wings and a badge on the front, buttons at the corners.
  if (y < -0.6 && z < 0.6) {
    for (let i = 0; i < 3; i++) add(limb(ax, y, z, 0.18, -0.98, 0.15 + 0.03 * i, 0.74 - 0.08 * i, -1.0 + 0.05 * i, 0.12 + 0.14 * i, 0.05, 0.075), 10);
    add(egg(x, y + 1.0, z - 0.2, 0.13, 0.1, 0.11), 11);
  }
  add(min(ball(ax - 0.9, y + 0.86, z - 0.3, 0.09), ball(ax - 0.88, y - 0.4, z - 0.98, 0.09)), 8);
  return dist();
}, { step: 0.7, defaults: { ink: '#1a181c', tooth: '#f2f0ea' } });

// --- Bro Caps: Bro Caps x TRMK: Pinbot -----------------------------------------------------------
// A robot's head cut into a tall key: two slabs of brow over slanted eyes, a T of a nose, a jaw like a drawer with a
// clasp on it, and steel pins sticking out of the plate on all sides. A rougher shell wraps round the back.

const PINBOT_PLATE = [0, -0.44, 0.62, -0.38, 0.7, -0.12, 0.84, 0.02, 0.86, 0.3, 0.8, 1.2, 0, 1.2];
const PINBOT_SLAB = [0.1, 0.17, 0.74, 0.3, 0.9, 0.33, 0.88, 0.62, 0.72, 0.6, 0.12, 0.47];
const PINBOT_EYE = [0.16, 0.0, 0.16, 0.19, 0.72, 0.33, 0.72, 0.06, 0.64, 0.0];

model('24aa44ba', 'Bro Caps', 'Bro Caps x TRMK - Pinbot', 'body face jaw eye pin tab shell', {
  face: 'body', jaw: 'body', tab: 'shell', shell: 'body',
}, (x, y, z) => {
  const Z = z - 0.95, v = y * 0.94 + Z * 0.342, n = Z * 0.94 - y * 0.342, ax = abs(x);
  begin();
  const key = cap(x, y, z, 0.8, 0.03, 0, 1.7);
  if (key > 0.5) return key - 0.3;
  add(smax(key, n - 0.02, 0.03), 0);
  // Shell round the back and over the ears.
  add(smax(smax(key - 0.07, n - 0.12, 0.06), 0.52 - y - 0.0 * z, 0.05), 6);
  add(smax(disc(y - 0.12, z - 0.68, 0.42, 0.34), abs(ax - 0.9) - 0.1, 0.05), 6);
  if (n > -0.25) {
    add(smax(smax(key - 0.01, poly(ax, v, PINBOT_PLATE), 0.02), max(n - 0.17, v - 0.98), 0.05), 1);
    add(smax(poly(ax, v, PINBOT_SLAB), max(n - 0.27, 0.0 - n), 0.03), 1);
    add(smax(rect(x, v - 0.82, 0.23, 0.17, 0.02), max(n - 0.27, -n), 0.03), 1);
    // Eyes, then the T of the nose between them.
    const eye = poly(ax, v, PINBOT_EYE);
    carve(max(eye, 0.03 - n), 0.02, 3);
    add(smax(max(ax - 0.085, abs(v - 0.06) - 0.28), max(n - 0.25 - 0.1 * v, -n), 0.03), 1);
    // The jaw, square across, its front falling away to the clasp.
    add(smax(smax(key - 0.03, v + 0.37, 0.03), max(n - 0.24, -0.45 - n), 0.05), 2);
    add(box(x, v + 0.97, n - 0.02, 0.2, 0.2, 0.2, 0.04), 5);
    // Pins: over the brow, on the forehead, beside and under the eyes.
    for (const a of [-0.56, 0.02, 0.58]) {
      add(limb(x, v, n, a, 0.9, 0.1, a, 1.08, 0.1, 0.06), 4);
      add(limb(x, v, n, a, 0.8, 0.12, a, 0.8, 0.33, 0.06), 4);
      add(smax(hypot(x - a, v - 0.8) - 0.1, abs(n - 0.24) - 0.05, 0.02), 4);
    }
    add(limb(ax, v, n, 0.8, 0.14, 0.09, 1.02, 0.14, 0.09, 0.062), 4);
    add(limb(ax, v, n, 0.62, -0.16, 0.1, 0.62, -0.16, 0.3, 0.062), 4);
    add(smax(hypot(ax - 0.62, v + 0.16) - 0.1, abs(n - 0.17) - 0.05, 0.02), 4);
  }
  return dist();
}, { name: 'Bro Caps x TRMK: Pinbot', step: 0.7, defaults: { eye: '#1c1a20' } });

// --- Bro Caps: Bro Caps x KWK: KultBot -----------------------------------------------------------
// A robot's head in clear resin with a second face cast inside it: a pale brow that dips to the nose, thin struts round
// slanted eyes, and a pale jaw as wide as the key. Clasps at the top and the bottom, a round pad on each ear.

const KULTBOT_BROW = [0, 0.3, 0.1, 0.27, 0.84, 0.46, 0.86, 0.84, 0.1, 0.68, 0, 0.7];
const KULTBOT_LID = [0.13, 0.1, 0.13, 0.25, 0.66, 0.42, 0.68, 0.25];
const KULTBOT_EYE = [0.16, 0.08, 0.64, 0.22, 0.6, 0.02, 0.38, -0.13];
const KULTBOT_STRUT = [0.76, 0.4, 0.74, 0.04, 0.46, -0.2, 0.16, -0.12, 0.08, 0.1];

model('955f75f6', 'Bro Caps', 'Bro Caps x KWK - KultBot', 'body mask lid eye ear nose', { mask: 'body', lid: 'mask', ear: 'body', nose: 'body' }, (x, y, z) => {
  const Z = z - 0.95, v = y * 0.94 + Z * 0.342, n = Z * 0.94 - y * 0.342, ax = abs(x);
  begin();
  const key = cap(x, y, z, 0.78, 0.04, 0, 1.7);
  if (key > 0.5) return key - 0.3;
  add(smax(key, n - 0.06, 0.04), 0);
  if (n > -0.4) {
    // Forehead behind the brow, then the brow itself, bevelled along the top.
    add(smax(smax(key, 0.7 - v, 0.03), n - 0.16, 0.04), 0);
    add(smax(max(key - 0.01, poly(ax, v, KULTBOT_BROW)), max(n - 0.28, (n - 0.28) * 0.8 + (v - 0.66) * 0.6), 0.03), 1);
    carve(max(poly(ax, v, KULTBOT_EYE), 0.0 - n), 0.02, 3);
    add(smax(poly(ax, v, KULTBOT_LID), max(n - 0.15, -n), 0.03), 2);
    let d = 9;
    for (let i = 2; i < 10; i += 2) d = min(d, line(ax, v, KULTBOT_STRUT[i - 2], KULTBOT_STRUT[i - 1], KULTBOT_STRUT[i], KULTBOT_STRUT[i + 1], 0.045));
    d = min(d, line(ax, v, 0.44, -0.2, 0.3, -0.36, 0.04));
    add(smax(d, max(n - 0.13, -n), 0.03), 1);
    add(box(x, v - 0.1, n - 0.18, 0.075, 0.13, 0.13, 0.03), 5);
    // Jaw, a bar right across; the front below it is clear again.
    add(smax(smax(key - 0.02, v + 0.32, 0.03), n - 0.24, 0.05), 0);
    paint(max(v + 0.32, -0.94 - v, ax - 0.8), 1);
    add(box(x, v + 0.93, n - 0.05, 0.22, 0.2, 0.22, 0.04), 0);
    add(box(x, v - 0.94, n - 0.06, 0.24, 0.17, 0.24, 0.04), 0);
    add(smax(hypot(ax - 0.56, v + 0.98) - 0.055, n - 0.12, 0.02), 1);
  }
  const s = ax - 1.0 + 0.13 * z;
  if (s > -0.3) {
    add(smax(hypot(y + 0.02, z - 0.6) - 0.4, abs(s) - 0.09, 0.04), 0);
    add(smax(hypot(y + 0.02, z - 0.6) - 0.31, abs(s) - 0.12, 0.03), 4);
  }
  return dist();
}, { name: 'Bro Caps x KWK: KultBot', step: 0.7, defaults: { eye: '#b02424' } });

// --- Bro Caps: CreepBot --------------------------------------------------------------------------
// A robot with something living in it: two heavy brows over slits, a muzzle plate, and out from under it a fat ribbed
// tentacle that loops round the chin and puts its tip up to the nose.

const CREEPBOT_FACE = [0, -0.3, 0.16, -0.36, 0.34, -0.3, 0.5, -0.42, 0.6, -0.16, 0.76, 0.0, 0.86, 0.24, 0.8, 1.2, 0, 1.2];
const CREEPBOT_BROW = [0.1, 0.38, 0.8, 0.46, 0.86, 0.66, 0.78, 0.92, 0.1, 0.86];
const CREEPBOT_SLIT = [0.14, 0.17, 0.13, 0.32, 0.72, 0.4, 0.68, 0.2];
const CREEPBOT_ARM = [-0.82, -0.32, -0.12, 0.2, -0.56, -0.5, 0.02, 0.19, -0.24, -0.68, 0.1, 0.215, 0.14, -0.78, 0.16, 0.23, 0.48, -0.72, 0.2, 0.225, 0.74, -0.5, 0.26, 0.2, 0.77, -0.24, 0.32, 0.175, 0.6, -0.06, 0.36, 0.15, 0.36, -0.03, 0.38, 0.12, 0.15, -0.11, 0.39, 0.09, 0.02, -0.07, 0.41, 0.065];
const CREEPBOT_GOO = [[-0.96, -0.3, 0.75, -0.98, -0.62, 0.5, 0.17, 0.12], [-0.8, -0.6, 0.86, -0.9, -0.92, 0.6, 0.16, 0.12], [-0.36, -0.72, 0.92, -0.42, -0.96, 0.66, 0.1, 0.05], [0.34, -0.8, 0.96, 0.4, -1.02, 0.58, 0.11, 0.055]];

model('98f1e16b', 'Bro Caps', 'CreepBot', 'body face slit goo tab shell', { face: 'body', shell: 'tab' }, (x, y, z) => {
  const Z = z - 0.95, v = y * 0.94 + Z * 0.342, n = Z * 0.94 - y * 0.342, ax = abs(x);
  begin();
  const key = cap(x, y, z, 0.8, 0.04, 0, 1.7);
  if (key > 0.65) return key - 0.4;
  add(smax(key, n - 0.02, 0.04), 0);
  add(smax(smax(key - 0.04, n - 0.12, 0.06), 0.62 - y, 0.05), 5);
  add(smax(hypot(y + 0.06, z - 0.62) - 0.38, abs(ax - 0.94) - 0.09, 0.04), 5);
  if (n > -0.5) {
    // Face plate and brows, the slits cut between them, a stub of a nose.
    add(smax(smax(key - 0.01, poly(ax, v, CREEPBOT_FACE), 0.03), n - 0.2, 0.06), 1);
    carve(max(poly(ax, v, CREEPBOT_SLIT), 0.02 - n), 0.02, 2);
    add(smax(poly(ax, v, CREEPBOT_BROW), max(n - 0.34, -n, (n - 0.34) * 0.8 + (0.44 - v) * 0.6), 0.03), 1);
    add(box(x, v - 0.24, n - 0.24, 0.085, 0.19, 0.12, 0.03), 1);
    // Chin, chamfered, with one clasp below and one on the brow.
    add(smax(smax(key - 0.02, v + 0.5, 0.03), n - 0.12, 0.08), 0);
    add(box(x + 0.06, y + 0.97, z - 0.3, 0.22, 0.14, 0.16, 0.04), 4);
    add(box(x, v - 0.86, n - 0.24, 0.23, 0.2, 0.2, 0.05), 4);
    // The tentacle, ribbed across its length, the slime it grows out of, and what drips off it.
    add(egg(x - 0.2, v + 0.4, n - 0.06, 0.52, 0.27, 0.13) + 0.03 * noise(x * 9, v * 9, 1, 2), 3);
    let a = tube(x, v, n, CREEPBOT_ARM);
    if (a < 0.1) a -= 0.007 * sin(atan2(v + 0.42, x - 0.26) * 30 + 4 * noise(x * 4, v * 4, n * 4, 3));
    melt(a, 0.05, 3);
  }
  if (y < 0) {
    let g = 9;
    for (const [a, b, c, d, e, f, r, s] of CREEPBOT_GOO) g = smin(g, limb(x, y, z, a, b, c, d, e, f, r, s), 0.12);
    melt(g + 0.03 * noise(x * 7, y * 7, z * 7, 5) - 0.015, 0.08, 3);
  }
  return dist();
}, { step: 0.6, defaults: { slit: '#17151a' } });

// --- Bro Caps: Duckbro ---------------------------------------------------------------------------
// A duck the shape of a rounded pyramid: a wide open beak on the front, a round eye out at either corner, and a leaf
// for a hat, with the stem still on it.

model('5b726a58', 'Bro Caps', 'Duckbro', 'body mask leaf eye pupil beak mouth', { mask: 'body', leaf: 'body', pupil: 'eye', beak: 'mask', mouth: 'beak' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const e = smax(max((((x ** 4 + y ** 4) ** 0.4 + (max(z, 0) / 1.62) ** 1.3) ** 0.7 - 1) * 0.7, -z), z - 1.36, 0.16);
  add(e, 0);
  if (e > 0.6) return e - 0.45;
  // Face: a patch over the front and round the corners, its upper edge running up under the leaf.
  if (y < 0.2) {
    const top = z - 1.4 + 0.3 * ax * ax + 0.04 * sin(ax * 9);
    const patch = smax(smax(top, 0.2 - z + 0.1 * ax, 0.1), y + 0.3 - 0.06 * ax, 0.1);
    add(smax(e - 0.03, patch, 0.05), 1);
  }
  // Wing, only a line.
  carve(max(hypot(y - 0.12 - 0.35 * (z - 0.5) ** 2, abs(ax - 0.86 + 0.12 * (z - 0.4)) * 0.3) - 0.03, abs(z - 0.44) - 0.22), 0.02, 0);
  if (y < 0) {
    add(ball(ax - 0.5, y + 0.54, z - 0.9, 0.18), 3);
    paint(ball(ax - 0.53, y + 0.68, z - 1.0, 0.09), 4);
    // Beak: a ridged upper half like a tent, a lower lip that reaches out further, the mouth between them.
    const p = y + 0.72, b = z - 0.74;
    add(smax(egg(x, p + 0.1, b + 0.1, 0.44, 0.42, 0.11), -egg(x, p + 0.14, b - 0.02, 0.33, 0.31, 0.12), 0.03), 5);
    add(egg(x, p + 0.12, b + 0.05, 0.35, 0.35, 0.1), 6);
    const roof = b - 0.29 + 0.55 * ax - 0.5 * min(0, p + 0.02);
    add(smax(smax(roof * 0.85, disc(x, p, 0.47, 0.28), 0.05), 0.07 - b - 0.3 * ax, 0.03), 5);
    carve(ball(ax - 0.1, p + 0.06, b - 0.21, 0.035), 0.02, 6);
  }
  // Leaf: a round pad hanging over the top, notched at one side, and its stem.
  if (z > 0.9) {
    const a = atan2(y - 0.06, x), r = hypot(x, y - 0.06), rim = 0.52 + 0.04 * sin(a * 4 + 1) - 0.17 * smooth(0.25, 0.0, abs(a + 0.35));
    add(smax(abs(e - 0.04 - 0.16 * r) - 0.045, r - rim, 0.05), 2);
    melt(limb(x, y, z, 0.02, 0.0, 1.36, -0.05, 0.12, 1.92, 0.12, 0.065), 0.2, 2);
  }
  return dist();
}, { step: 0.7, defaults: { pupil: '#1a181c' } });

// --- Bro Caps: GPK -------------------------------------------------------------------------------
// A fat boy off a trading card being sick: jowls out to both edges, close-set eyes, a crest of hair from ear to ear,
// slime pouring from his mouth over the front of the key, a bow tie pushed off to one side.

const GPK_LUMPS = [[-0.75, -0.92, 0.3, 0.27], [-0.4, -0.98, 0.22, 0.26], [-0.02, -0.96, 0.3, 0.28], [0.36, -0.95, 0.38, 0.28], [0.74, -0.9, 0.44, 0.27], [-0.12, -0.92, 0.62, 0.24], [0.26, -0.9, 0.7, 0.25], [0.62, -0.84, 0.7, 0.22], [0.42, -0.76, 0.84, 0.2], [0.9, -0.66, 0.66, 0.2]];

model('e065e507', 'Bro Caps', 'GPK', 'body skin slime eye pupil ball bow knot tooth mouth', { knot: 'skin', tooth: 'skin', mouth: 'slime' }, (x, y, z) => {
  const Z = z - 0.9, v = y * 0.92 + Z * 0.392, n = Z * 0.92 - y * 0.392, ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.16, 0, 0.78), 0);
  if (dist() > 1.05) return dist() - 0.75;
  // Hair: a thick crest round the back of the head, combed outwards.
  if (y > -0.25) {
    const h = smax(smax(box(x, y - 0.1, z - 0.46, 1.08, 0.96, 0.66, 0.42), 0.02 - y, 0.08), hypot(x, y - 0.1, z - 0.5) - 1.24, 0.1);
    add(h < 0.1 ? h - 0.02 * sin(atan2(v + 0.1, x) * 40 + 2.4 * sin(hypot(x, v + 0.1) * 9)) - 0.01 : h, 0);
  } else add(0.02 - y, 0);
  if (z > 0.2) {
    // The head, jowls hanging on either side of the mouth, a second chin on the left.
    add(egg(x, v - 0.06, n - 0.04, 0.88, 0.64, 0.46), 1);
    melt(egg(ax - 0.5, v + 0.24, n - 0.02, 0.44, 0.4, 0.38), 0.14, 1);
    melt(egg(x + 0.46, v + 0.52, n + 0.08, 0.36, 0.2, 0.3), 0.05, 1);
    // Ears.
    melt(egg(ax - 0.96, v - 0.04, n + 0.06, 0.18, 0.18, 0.14), 0.04, 1);
    carve(egg(ax - 0.99, v - 0.03, n - 0.08, 0.09, 0.09, 0.09), 0.03, 1);
    if (n > 0.1) {
      // Eyes too close together, each looking its own way.
      melt(egg(ax - 0.21, v - 0.3, n - 0.42, 0.19, 0.16, 0.08), 0.05, 1);
      add(egg(ax - 0.21, v - 0.3, n - 0.47, 0.135, 0.12, 0.07), 3);
      paint(max(disc(x + 0.2, v - 0.28, 0.066, 0.066), 0.3 - n), 4);
      paint(max(disc(x - 0.18, v - 0.28, 0.066, 0.066), 0.3 - n), 4);
      // Nose, a round blob with two nostrils.
      melt(limb(x, v, n, 0, 0.24, 0.46, 0, 0.04, 0.55, 0.05, 0.12), 0.06, 1);
      melt(ball(ax - 0.12, v - 0.03, n - 0.51, 0.08), 0.04, 1);
      carve(ball(ax - 0.07, v + 0.07, n - 0.58, 0.035), 0.02, 9);
      // Mouth and the row of small teeth along the top of it.
      carve(egg(x, v + 0.36, n - 0.5, 0.34, 0.2, 0.26), 0.05, 9);
      add(box(every(x, 6, 0.09), v + 0.18 + 0.7 * x * x, n - 0.48, 0.041, 0.055, 0.06, 0.02), 8);
    }
    carve(tube(x, v, n, [-0.34, -0.05, 0.5, 0.02, -0.46, -0.25, 0.46, 0.03, -0.42, -0.5, 0.36, 0.02]), 0.06, 1);
  }
  // Slime from the mouth to the base, all lumps and drips.
  const near = box(x, y + 0.72, z - 0.58, 1.2, 0.56, 0.72);
  if (near > 0.3) add(near, 2);
  else {
    let d = egg(x - 0.02, v + 0.5, n - 0.3, 0.27, 0.28, 0.2);
    for (const [p, q, w, s] of GPK_LUMPS) d = smin(d, ball(x - p, y - q, z - w, s), 0.1);
    d = smin(d, limb(x, y, z, 0.86, -0.7, 0.72, 0.98, -0.32, 0.92, 0.17, 0.13), 0.08);
    if (d < 0.1) d -= 0.03 * noise(x * 7, y * 7, z * 7, 6);
    add(smax(d, -z, 0.03), 2);
    add(ball(x - 0.16, v + 0.62, n - 0.44, 0.17), 5);
    // Bow tie at the corner of the chin.
    const p = (x + 0.66) * 0.94 + (y + 0.86) * -0.34, q = (y + 0.94) * 0.94 + (x + 0.66) * 0.34, w = z - 0.76;
    if (x < 0.2) {
      add(limb(abs(p), q, w, 0.12, 0, 0.02, 0.27, 0.0, -0.05, 0.075, 0.15), 6);
      add(egg(p, q + 0.05, w + 0.03, 0.11, 0.11, 0.11), 7);
    }
  }
  add(egg(x - 1.0, y + 0.52, z - 0.86, 0.13, 0.13, 0.15), 7);
  return dist();
}, { step: 0.8, defaults: { eye: '#e8e8e4', pupil: '#1c1a20' } });

// --- Bro Caps: Drone -----------------------------------------------------------------------------
// Half machine, half insect: ribbed horns running down to a lens on the brow, an eye at the end of a jointed arm on each
// side, a beaked mask of black plates, and two pairs of nozzles at the lower corners.

const DRONE_HORN = [0.56, 0.9, 0.26, 0.15, 0.44, 0.62, 0.42, 0.15, 0.27, 0.36, 0.5, 0.125, 0.12, 0.2, 0.52, 0.09];
const DRONE_ARM = [0.84, 0.42, 0.2, 0.17, 0.7, 0.2, 0.36, 0.18, 0.52, 0.0, 0.42, 0.16];
const DRONE_BEAK = [0, -0.2, 0.2, -0.4, 0.23, -0.62, 0.12, -0.94, 0, -1.04];
const DRONE_CHEEK = [0.27, -0.34, 0.36, -0.24, 0.6, -0.22, 0.56, -0.5, 0.4, -0.64, 0.3, -0.58];

model('6a81520d', 'Bro Caps', 'Drone', 'body dome plate eye hollow', { dome: 'body', plate: 'body', eye: 'body', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.2, 1.1, 0.3, 0.2), z - 1.0, 0.2), v < 0.35 && y < 0.1 ? 4 : 1);
  if (dist() > 0.75) return dist() - 0.6;
  // Smooth dome behind, in two lobes, and a scalloped shell over either flank.
  add(egg(ax - 0.26, y - 0.34, z - 0.72, 0.56, 0.66, 0.62), 1);
  melt(egg(ax - 0.74, y - 0.2, z - 0.42, 0.34, 0.66, 0.5), 0.04, 1);
  if (dist() < 0.05) swell(0.03 * smooth(0.72, 0.9, noise(x * 9, y * 9, z * 9, 4)));
  if (n > -0.3) {
    // Horns and arms, ribbed across.
    const h = tube(ax, v, n, DRONE_HORN);
    add(h < 0.08 ? h - 0.018 * sin((v + 0.6 * ax) * 52) : h, 0);
    const a = tube(ax, v, n, DRONE_ARM);
    add(a < 0.08 ? a - 0.03 * smooth(0.2, 0.7, sin((v + ax) * 15)) : a, 0);
    // Eyes: deep rings with a light at the bottom.
    add(limb(ax, v, n, 0.5, -0.02, 0.4, 0.4, -0.1, 0.52, 0.16, 0.15), 0);
    carve(egg(ax - 0.375, v + 0.12, n - 0.68, 0.115, 0.105, 0.14), 0.02, 4);
    add(ball(ax - 0.38, v + 0.12, n - 0.59, 0.07), 3);
    // Mask: brow to beak, split into a black shield and a black plate on each cheek.
    add(egg(x, v + 0.3, n - 0.2, 0.68, 0.5, 0.2), 4);
    add(egg(x, v + 0.1, n - 0.3, 0.3, 0.3, 0.28), 0);
    melt(tube(ax, v, n, [0.0, 0.06, 0.56, 0.09, 0.05, -0.12, 0.58, 0.075, 0.27, -0.34, 0.46, 0.06]), 0.04, 0);
    add(smax(poly(ax, v, DRONE_BEAK), egg(x, v + 0.6, n - 0.18, 0.44, 0.64, 0.42), 0.04), 2);
    add(smax(poly(ax, v, DRONE_CHEEK), egg(ax - 0.44, v + 0.42, n - 0.18, 0.32, 0.42, 0.36), 0.04), 2);
    // The lens between the horns, two small lights beside it.
    add(limb(x, v, n, 0, 0.2, 0.4, 0, 0.13, 0.66, 0.21, 0.2), 0);
    carve(egg(x, v - 0.12, n - 0.88, 0.155, 0.155, 0.18), 0.02, 4);
    add(ball(x, v - 0.12, n - 0.75, 0.1), 3);
    add(ball(ax - 0.23, v - 0.36, n - 0.63, 0.06), 3);
    // Nozzles, one above the other.
    add(limb(ax, v, n, 0.88, -0.08, 0.2, 0.78, -0.42, 0.46, 0.125, 0.15), 0);
    carve(ball(ax - 0.755, v + 0.5, n - 0.6, 0.115), 0.02, 4);
    add(limb(ax, v, n, 0.92, -0.5, 0.1, 0.78, -0.82, 0.4, 0.15, 0.175), 0);
    carve(ball(ax - 0.745, v + 0.9, n - 0.55, 0.135), 0.02, 4);
    // Hoses and a gear ring under the mask.
    const t = tube(ax, v, n, [0.6, -0.5, 0.32, 0.07, 0.36, -0.74, 0.34, 0.07, 0.26, -1.0, 0.26, 0.07]);
    add(t < 0.06 ? t - 0.02 * sin(v * 50) : t, 0);
    add(ring(ax - 0.56, v + 0.76, n - 0.34, 0.1, 0.05), 0);
  }
  if (y > 0.2) {
    // Behind: two swollen plates with rivets along the hem, ribs of a spine running down between them.
    const p = egg(ax - 0.5, y - 0.68, z - 0.42, 0.42, 0.36, 0.42);
    add(p, 1);
    if (p < 0.03 && z < 0.3) swell(0.03 * smooth(0.06, 0.02, abs(z - 0.16)));
    if (p < 0.1) add(ball(ax - 0.5 - 0.22 * (x > 0 ? 1 : 1) * sign(ax - 0.5), y - 0.94, z - 0.24, 0.05), 0);
    const s = limb(x, y, z, 0, 0.98, 0.14, 0, 0.8, 0.86, 0.12, 0.09);
    add(s < 0.06 ? s - 0.03 * sin(z * 30) : s, 0);
  }
  // Plinth.
  add(box(x, y, z - 0.08, 1.0, 1.0, 0.08, 0.04), 0);
  return dist();
}, { step: 0.7 });

// --- Bro Caps: Zombro: Jawless -------------------------------------------------------------------
// The dead brute once more with his lower jaw torn off: a scowl over staring eyes, a hole for a nose, one long row of
// upper teeth, and below them an empty cave with the stump of his tongue in it.

model('cc00b9ea', 'Bro Caps', 'Zombro - Jawless', 'body eye tooth stump cave', { eye: 'body', tooth: 'body', stump: 'body', cave: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.2, 1.36, 0.46, 0.18), z * 0.86 + y * 0.51 - 1.34, 0.2), 0);
  if (dist() > 0.5) return dist() - 0.25;
  // An ear pressed flat on the side.
  melt(egg(ax - 0.92, y - 0.1, z - 0.66, 0.09, 0.2, 0.26), 0.05, 0);
  carve(egg(ax - 1.01, y - 0.08, z - 0.68, 0.05, 0.1, 0.15), 0.03, 0);
  if (n > -0.35) {
    // Brows running down to the nose, cheekbones out to the edge, hollows between.
    melt(egg(ax - 0.5, v - 0.68, n - 0.34, 0.42, 0.16, 0.24), 0.12, 0);
    melt(limb(ax, v, n, 0.18, 0.47, 0.54, 0.74, 0.74, 0.42, 0.075, 0.08), 0.07, 0);
    melt(egg(ax - 0.6, v - 0.14, n - 0.38, 0.32, 0.13, 0.2), 0.08, 0);
    carve(egg(ax - 0.44, v - 0.4, n - 0.62, 0.24, 0.16, 0.18), 0.05, 0);
    add(egg(ax - 0.45, v - 0.4, n - 0.52, 0.175, 0.16, 0.145), 1);
    melt(tube(ax, v, n, [0.22, 0.44, 0.5, 0.03, 0.4, 0.59, 0.57, 0.045, 0.64, 0.58, 0.46, 0.035]), 0.03, 0);
    melt(tube(ax, v, n, [0.24, 0.32, 0.5, 0.03, 0.44, 0.21, 0.55, 0.04, 0.66, 0.32, 0.45, 0.03]), 0.03, 0);
    // What is left of the nose.
    melt(tube(x, v, n, [0, 0.52, 0.5, 0.08, 0, 0.32, 0.6, 0.09]), 0.08, 0);
    melt(tube(ax, v, n, [0.04, 0.34, 0.6, 0.06, 0.15, 0.1, 0.56, 0.065]), 0.05, 0);
    carve(max(poly(ax, v, [0, 0.31, 0.12, 0.06, 0.05, 0.09, 0, 0.13]), 0.36 - n), 0.03, 4);
    // Gum, drawn up in folds over the teeth.
    const arch = v + 0.18 + 0.3 * x * x, k = n + 0.42 * x * x;
    melt(smax(hypot(arch - 0.1, k - 0.48) - 0.12 - 0.02 * sin(x * 38), ax - 0.84, 0.05), 0.06, 0);
    carve(max(arch + 0.04, -1.5 - v, ax - 0.76 - 0.06 * v, 0.05 - n), 0.05, 4);
    // The stump: a slanting, pitted lump from the back of the cave down to the base.
    let d = egg(x, v + 0.86, n - 0.1, 0.46, 0.44, 0.34);
    if (d < 0.1) d = smax(d - 0.035 * noise(x * 8, v * 8, n * 8, 3), -min(ball(x + 0.16, v + 0.92, n - 0.42, 0.06), ball(x - 0.2, v + 0.84, n - 0.4, 0.055), ball(x - 0.02, v + 1.06, n - 0.38, 0.05)), 0.03);
    add(smax(d, -z, 0.03), 3);
    // Ten teeth, long in the middle.
    const g = every(x, 9, 0.182);
    add(box(g, arch + 0.12, k - 0.53, 0.08, 0.185, 0.09, 0.045), 2);
    paint(max(0.082 - abs(g), abs(arch + 0.1) - 0.14, 0.3 - k), 4);
    // Torn edges where the jaw hung.
    melt(limb(ax, v, n, 0.86, -0.34, 0.3, 0.88, -1.02, 0.1, 0.09, 0.08), 0.06, 0);
  }
  if (dist() < 0.05 && material() === 0) swell(0.03 * (noise(x * 5, y * 5, z * 5, 8) - 0.5) );
  return dist();
}, { name: 'Zombro: Jawless', step: 0.7 });

/** A flat-topped plate drawn on the face; its top runs along the plane n = a + b * u + c * v. */
const armourPlate = (u, v, n, p, a, b = 0, c = 0, k = 0.03) => smax(poly(u, v, p), (n - a - b * u - c * v) / sqrt(1 + b * b + c * c), k);

// --- ProjectKey: Evil Bros: Green Oni ---------------------------------------------------------------
// An oni under two broad leaf-shaped horns that meet in a V on the brow, a curl of clear resin between
// them, and a boiling resin beard from ear to ear above a rope and studded leather.

const GREENONI_HORN = [0.03, 0.12, 0.66, 0.08, 0.26, 0.24, 0.74, 0.15, 0.54, 0.44, 0.78, 0.19, 0.78, 0.7, 0.76, 0.155, 0.9, 0.92, 0.72, 0.09, 0.92, 1.08, 0.7, 0.015];
const GREENONI_BEARD = [[0.3, -0.52, 0.62, 0.13], [0.56, -0.46, 0.54, 0.15], [0.84, -0.33, 0.4, 0.15], [1.02, -0.2, 0.28, 0.11], [0.2, -0.78, 0.54, 0.12], [0.46, -0.72, 0.5, 0.15], [0.76, -0.6, 0.38, 0.16], [0.98, -0.44, 0.24, 0.13]];
const GREENONI_CURLS = [[0.56, -0.56, 0.66, 0.22, 1], [0.92, -0.34, 0.42, 0.15, -1]];

model('cf4bc8e', 'ProjectKey', 'Evil Bros - Green Oni', 'body hair horn crest gem eye beard rope cloth stud tooth nose mouth', { hair: 'body', horn: 'body', crest: 'beard', gem: 'crest', beard: 'body', rope: 'body', cloth: 'body', stud: 'rope', tooth: 'body', nose: 'body', mouth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Hair in fat overlapping locks behind, leather in front.
  const low = v < -0.62;
  add(wedge(x, y, z, 0.88, 0.18, 1.0, 0.1, 0.16), low ? 8 : 1);
  melt(egg(x, v - 0.42, n + 0.04, 0.9, 0.7, 0.54), 0.1, low ? 8 : 1);
  if (dist() > 0.8) return dist() - 0.6;
  if (dist() < 0.1 && material() === 1) swell(0.13 * scales(x * 1.1 + 0.3 * z, (y - z) * 0.8, 0.42, 0.3) - 0.09);
  if (n > -0.1) {
    // Face with two spurs behind each temple; the upper one is a little horn.
    add(egg(x, v - 0.06, n - 0.04, 0.84, 0.66, 0.54), 0);
    add(limb(ax, v, n, 0.7, 0.2, 0.38, 1.04, 0.4, 0.4, 0.085, 0.015), 2);
    add(limb(ax, v, n, 0.74, -0.04, 0.36, 1.1, 0.18, 0.32, 0.09, 0.015), 0);
    // Large slanted eyes in fat lids.
    const p = (ax - 0.41) * 0.93 + (v + 0.1) * 0.36, q = (v + 0.1) * 0.93 - (ax - 0.41) * 0.36, e = disc(p, q, 0.28, 0.135);
    if (n > 0.2) {
      melt(hypot(e - 0.05, n - 0.55 + 0.25 * ax * ax) - 0.07, 0.05, 0);
      carve(max(e, 0.42 - n), 0.03, 5);
      melt(egg(ax - 0.5, v + 0.31, n - 0.46, 0.24, 0.08, 0.12), 0.06, 0);
      // Knobbly nose.
      melt(limb(x, v, n, 0, 0.0, 0.6, 0, -0.28, 0.7, 0.07, 0.11), 0.05, 0);
      melt(egg(ax - 0.11, v + 0.31, n - 0.66, 0.09, 0.07, 0.08), 0.03, 0);
      if (n > 0.6) paint(disc(x, v + 0.27, 0.13, 0.11), 11);
    }
    // Beard: a thick moustache and a second roll below it, with a toothy gap between them.
    if (v < 0.1 && box(ax, v + 0.5, n - 0.42, 1.16, 0.42, 0.48) < dist()) {
      add(egg(x, v + 0.56, n - 0.36, 0.8, 0.18, 0.26), 12);
      let b = 9;
      for (const [a, c, d, r] of GREENONI_BEARD) b = smin(b, ball(ax - a, v - c, n - d, r), 0.09);
      if (b < 0.08) b += 0.03 * sin(v * 19 + 5 * noise(x * 2.4, v * 2.4, n * 2.4, 5) + x * 4);
      add(b * 0.85, 6);
      if (n > 0.3) for (const [a, c, d, r, f] of GREENONI_CURLS) add(coil((ax - a) * f, v - c, n - d + 0.3 * (ax - a), r, 1.4, 0.05, 0.2), 6);
      add(min(limb(ax, v, n, 0.19, -0.44, 0.7, 0.2, -0.68, 0.76, 0.065, 0.012), egg(every(x, 3, 0.115), v + 0.49, n - 0.69, 0.05, 0.065, 0.05)), 10);
    }
    // Rope and studs.
    if (v < -0.6) {
      const t = tube(ax, v, n, [0, -0.95, 0.44, 0.1, 0.42, -0.92, 0.38, 0.1, 0.8, -0.8, 0.22, 0.09]);
      add(t < 0.08 ? t + 0.03 * sin((ax + 0.7 * v) * 34) : t, 7);
      add(egg(ax - 0.74, v + 0.98, n - 0.22, 0.09, 0.09, 0.08), 9);
    }
  }
  if (v > -0.1) {
    // Resin curl between the horns.
    if (n > 0) {
      const w = egg(x, v - 0.72, n - 0.4, 0.34, 0.4, 0.28);
      add(w < 0.1 ? w + 0.035 * sin(v * 15 + 4 * x) + 0.02 * sin(x * 19 - v * 6) : w, 3);
      add(egg(x, v - 0.48, n - 0.66, 0.2, 0.2, 0.1), 4);
      add(coil(x, v - 0.48, n - 0.74, 0.24, 1.4, 0.055, 0.35), 3);
    }
    // The horns: flat, broad in the middle, grooved along their length.
    const h = tube(ax, v, (n - 0.74) * 1.5 + 0.74, GREENONI_HORN) * 0.68;
    add(h, 2);
  }
  return max(dist(), -z);
}, { name: 'Evil Bros: Green Oni', step: 0.6, defaults: { eye: '#6c6864' } });

// --- ProjectKey: HugeBeast ----------------------------------------------------------------------------
// A plated beast folded along a sharp ridge from the peak at the back to the beak in front, with gill
// slashes on both cheeks and two hinged claws reaching round to the front.

const HUGEBEAST_BROW = [-0.4, 1.0, 0.0, 1.0, 0.7, 0.84, 0.8, 0.34, 0.0, -0.12, -0.4, -0.35];
const HUGEBEAST_SNOUT = [-0.4, 0.3, 0.66, 0.3, 0.62, -0.2, 0.32, -0.6, -0.4, -0.66];
const HUGEBEAST_CLAW = [0.7, -0.04, 0.9, -0.04, 0.94, -0.62, 0.72, -0.98, 0.4, -1.04, 0.5, -0.86, 0.28, -0.84, 0.4, -0.64, 0.68, -0.52];

model('137ba133', 'ProjectKey', 'HugeBeast', 'body groove edge', { groove: 'body', edge: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.02, 0.92, -0.12, 0.02), 0);
  if (dist() < 0.05 && ax > 0.7 && y > 0 && z > 0.3) swell(0.03 * sin(z * 24));
  if (n > -0.4) {
    // Snout below, brow plate above.
    const s = poly(ax, v, HUGEBEAST_SNOUT), b = poly(ax, v, HUGEBEAST_BROW);
    add(smax(s, (n - 0.54 + 0.62 * ax) * 0.85, 0.02), 0);
    if (n > 0.1) paint(abs(s + 0.02) - 0.025, 2);
    const d = smax(b, (n - 0.8 + 0.78 * ax - 0.1 * v) * 0.78, 0.02);
    if (d < dist()) {
      add(d, 0);
      if (dist() < 0.12 && n > 0) {
        paint(min(ax - 0.035, abs(b + 0.02) - 0.028), 2);
        for (const [h, l] of [[0.1, 0.62], [0.32, 0.56], [0.54, 0.46]]) {
          const w = 0.012 + 0.055 * (1 - ax / l);
          sink(max(abs(v - h - 0.44 * ax) - w, ax - l, 0.07 - ax), 0.1, 1, 0.02);
        }
        sink(min(disc(ax - 0.68, v - 0.66, 0.045), disc(ax - 0.6, v - 0.76, 0.045)), 0.05, 1, 0.01);
      }
    }
    // Beak at the end of the ridge.
    add(limb(ax * 1.2, v, n, 0, -0.1, 0.66, 0, -0.64, 0.7, 0.1, 0.09) * 0.83, 0);
    add(limb(ax * 1.2, v, n, 0, -0.64, 0.7, 0, -1.02, 0.54, 0.09, 0.03) * 0.83, 2);
    // Claws, folded along their length, and the hinges they hang from.
    const c = poly(ax, v, HUGEBEAST_CLAW);
    add(smax(c, (n - 0.44 + 0.5 * abs(ax - 0.72 - 0.4 * (v + 0.6))) * 0.88, 0.02), 0);
    if (n > 0.1) paint(max(abs(c + 0.02) - 0.03, v + 0.5), 2);
    add(box(ax - 0.8, v + 0.02, n - 0.32, 0.17, 0.12, 0.16, 0.02), 0);
    add(box(ax - 0.8, v + 0.02, n - 0.46, 0.2, 0.05, 0.05, 0.02), 2);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- ProjectKey: Powcore --------------------------------------------------------------------------------
// A dark glass lens held by four clamps with hexagon studs, a painted frame around it, all on a black
// block of pipes, bolts and vents.

model('6ab4e3b4', 'ProjectKey', 'Powcore', 'body base lens bolt', { base: 'body', lens: 'base' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  add(cap(x, y, z, 0.88, 0.06, 0, 0.66), 1);
  if (z > 0.1) {
    // Pipes and hollow bolts round the foot.
    add(tube(ax, y, z, [0.98, -0.62, 0.3, 0.075, 1.02, -0.84, 0.42, 0.075, 0.9, -1.0, 0.36, 0.075, 0.86, -1.02, 0.14, 0.075]), 1);
    add(tube(ax, y, z, [1.0, 0.5, 0.3, 0.075, 1.04, 0.72, 0.5, 0.075, 0.9, 0.92, 0.4, 0.075]), 1);
    add(tube(ax, y, z, [0.98, -0.3, 0.34, 0.06, 1.04, 0.0, 0.42, 0.06, 0.98, 0.3, 0.34, 0.06]), 1);
    const b = y + 0.98, c = z - 0.46, r = hypot(ax - 0.52, c - 0.3 * b);
    add(smax(r - 0.135, abs(b) - 0.12, 0.03), 3);
    if (y < -1.0) carve(r - 0.06, 0.02, 1);
    add(box(x, y + 0.98, z - 0.3, 0.3, 0.06, 0.05, 0.02), 1);
    // Vents: a slotted box behind the lens and a dark cradle under it.
    add(box(x, y - 0.68, z - 0.8, 0.28, 0.09, 0.16, 0.02) + (z > 0.9 ? 0.03 * abs(sin(x * 24)) : 0), 1);
    add(smax(hypot(x, y) - 0.72, z - 0.8, 0.06), 1);
    add(limb(ax, y, z, 0.2, -0.7, 0.74, 0.34, -0.8, 0.7, 0.06), 1);
  }
  if (z > 0.4) {
    // Lens and its eight-sided rim.
    add(egg(x, y, z - 0.76, 0.52, 0.52, 0.4), 2);
    const o = max(ax, ay, (ax + ay) * 0.7071);
    add(smax(abs(o - 0.59) - 0.065, abs(z - 0.88) - 0.1, 0.03), 0);
    // Four clamps on the diagonals, wider and lower towards the corners.
    const p = (ax + ay) * 0.7071, q = abs(ax - ay) * 0.7071, w = 0.13 + 0.12 * p;
    add(smax(smax(q - w, abs(p - 0.86) - 0.3, 0.03), max(z - 1.36 + 0.3 * p, 0.62 - z), 0.03), 0);
    if (y < 0 && dist() < 0.05 && p > 0.7) {
      const a = p - 0.88, h = min(hypot(a, q - 0.095), hypot(abs(a) - 0.14, q)) - 0.075;
      raise(h, 0.05, 0, 0.02);
    }
    // Frame: a bevelled bar in front, plates and fins at the sides, a thin bar with two lugs behind.
    add(smax(poly(x, y, [-0.34, -0.74, 0.34, -0.74, 0.46, -0.98, -0.46, -0.98]), abs(z - 0.7 - 0.3 * (y + 0.86)) - 0.11, 0.03), 0);
    add(box(ax - 0.86, y + 0.2, z - 0.84, 0.1, 0.2, 0.11, 0.03), 0);
    add(box(ax - 0.84, y - 0.1, z - 0.78, 0.05, 0.4, 0.07, 0.02), 0);
    add(box(ax - 0.86, every(y - 0.2, 2, 0.17), z - 0.84, 0.13, 0.05, 0.14, 0.02), 0);
    add(box(x, y - 0.88, z - 0.8, 0.5, 0.06, 0.08, 0.02), 0);
    add(box(ax - 0.32, y - 0.88, z - 0.84, 0.08, 0.1, 0.13, 0.02), 0);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { bolt: '#8a866a' } });

// --- ProjectKey: Warrior ----------------------------------------------------------------------------------
// A machine warrior in a helmet with a smooth peaked visor: fins fan out over the crown, blades hang at
// the temples and the eyes are dark cuts above a masked nose.

const WARRIOR_CROWN = [-0.4, 0.92, 0.3, 0.92, 0.6, 1.02, 0.84, 0.94, 1.0, 0.56, 1.0, 0.06, -0.4, 0.06];
const WARRIOR_VISOR = [-0.4, 0.92, 0.2, 0.92, 0.42, 0.52, 0.94, 0.34, 0.98, 0.18, 0.66, 0.22, 0.34, 0.19, 0.0, 0.1, -0.4, -0.02];
const WARRIOR_FINS = [[0.16, 0.8, 0.26, 1.13, 0.4, 1.16, 0.44, 0.42], [0.36, 0.5, 0.46, 1.12, 0.62, 1.1, 0.6, 0.36], [0.56, 0.42, 0.72, 1.0, 0.92, 0.8, 0.84, 0.34]];
const WARRIOR_BLADE = [0.54, 0.2, 0.92, 0.14, 1.08, -0.3, 0.88, -0.38, 0.66, -0.04];
const WARRIOR_FACE = [-0.3, 0.2, 0.52, 0.2, 0.48, -0.5, 0.36, -1.04, 0.0, -1.14, -0.3, -1.2];
const WARRIOR_MASK = [-0.3, -0.2, 0.0, -0.22, 0.44, -0.12, 0.46, -0.32, 0.3, -0.35, 0.24, -0.5, 0.2, -0.62, 0.1, -0.62, 0.1, -0.52, -0.3, -0.52];
const WARRIOR_BEAM = [0.5, 0.0, 0.7, 0.0, 0.58, -1.06, 0.4, -1.12];

model('cd6e96a9', 'ProjectKey', 'Warrior', 'body eye recess', { recess: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.04, 1.06, 0.12, 0.04), 0);
  if (n > -0.4) {
    // Ribbed sides, and a flat face with the cheeks cut in.
    if (v < -0.3 && ax > 0.62 && dist() < 0.05) swell(0.03 * sin(ax * 36));
    add(armourPlate(ax, v, n, WARRIOR_FACE, 0.46, -0.2, 0.0), 0);
    if (n > 0.1 && ax < 0.7 && v < 0.2) {
      sink(poly(ax, v, [-0.1, 0.2, 0.5, 0.2, 0.5, -0.3, -0.1, -0.3]), 0.07, 2);
      if (v < -0.4) sink(min(line(ax, v, 0.38, -0.5, 0.33, -0.76, 0.02), line(ax, v, 0.33, -0.76, 0.16, -0.76, 0.02), line(ax, v, 0.16, -0.76, 0.08, -0.88, 0.02), line(ax, v, 0.08, -0.88, 0, -0.88, 0.02)), 0.06, 2, 0.01);
      // Eyes, and the mask with its blunt nose.
      const p = (ax - 0.27) * 0.95 + (v + 0.04) * 0.3, q = (v + 0.04) * 0.95 - (ax - 0.27) * 0.3;
      add(smax(poly(p, q, [-0.19, -0.08, -0.1, 0.03, 0.2, 0.1, 0.17, -0.05, 0.0, -0.12]), n - 0.47, 0.01), 1);
      add(armourPlate(ax, v, n, WARRIOR_MASK, 0.6, -0.3, 0.0, 0.02), 0);
      add(armourPlate(ax, v, n, [-0.2, -0.2, 0.06, -0.2, 0.12, -0.5, -0.2, -0.5], 0.66, -0.36, -0.1, 0.02), 0);
    }
    // Slanting beams beside the mouth and round struts outside them.
    add(armourPlate(ax, v, n, WARRIOR_BEAM, 0.62, -0.14, 0.1), 0);
    add(limb(ax, v, n, 0.76, -0.24, 0.42, 0.94, -0.72, 0.34, 0.105), 0);
    // Crown with its slits, then the visor and the blades.
    if (v > -0.1) {
      add(armourPlate(ax, v, n, WARRIOR_CROWN, 0.82, -0.34, -0.36), 0);
      add(armourPlate(ax, v, n, WARRIOR_VISOR, 0.98, -0.42, -0.38, 0.02), 0);
      if (v > 0.25) for (let i = 0; i < 3; i++) {
        const d = armourPlate(ax, v, n, WARRIOR_FINS[i], 1.04 - 0.02 * i, -0.4 - 0.12 * i, -0.34, 0.02);
        add(d, 0);
        if (d < 0.02 && dist() < 0.05) paint(poly(ax, v, WARRIOR_FINS[i]) * -1 - 0.035, 2);
      }
    }
    add(armourPlate(ax, v, n, WARRIOR_BLADE, 1.0, -0.46, 0.25, 0.02), 0);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#141318' } });

// --- ProjectKey: Bone Bear -----------------------------------------------------------------------------------
// A pillowy block of frosted resin with a bear's bare skull on top: oval sockets, a big dented nose,
// jagged teeth over an open mouth and round ears on the back corners.

const BONEBEAR_TEETH = [[0.13, 0.4, 0.17, 0.12], [0.37, 0.37, 0.15, 0.115], [0.6, 0.3, 0.13, 0.1]];

model('b63f8d0d', 'ProjectKey', 'Bone Bear', 'body hollow', { hollow: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Head behind, and the wider muzzle and jaw in front of it.
  add(cap(x * 1.03, y - 0.06, z, 0.8, 0.34, 0, 1.12), 0);
  melt(egg(x, y - 0.14, z - 0.92, 0.76, 0.72, 0.42), 0.1, 0);
  add(smax(smax(box(x, y + 0.42, z - 0.5, 1.0 - 0.13 * z, 0.59 - 0.08 * z, 0.9, 0.26), z - 1.1 + 0.08 * ax, 0.34), -z, 0.04), 0);
  if (z > 0.7) {
    // Ears.
    const u = (y - 0.68) * 0.5 + (z - 1.2) * 0.866, d = (z - 1.2) * 0.5 - (y - 0.68) * 0.866, r = hypot(ax - 0.76, u);
    melt(smax(r - 0.25, abs(d) - 0.13, 0.1), 0.05, 0);
    carve(smax(r - 0.13, 0.02 - d, 0.04), 0.05, 1);
  }
  if (z > 0.6) {
    // Sockets with a raised edge.
    const p = (ax - 0.4) * 0.94 + (y - 0.34) * 0.34, q = (y - 0.34) * 0.94 - (ax - 0.4) * 0.34, e = disc(p, q, 0.16, 0.24);
    melt(hypot(e - 0.05, z - 1.24 + 0.2 * ax) - 0.06, 0.06, 0);
    carve(max(e, 1.12 - z), 0.05, 1);
    // Muzzle and nose.
    melt(limb(x, y, z, 0, 0.34, 1.16, 0, -0.18, 1.14, 0.16, 0.26), 0.1, 0);
    melt(egg(ax - 0.36, y + 0.24, z - 1.02, 0.38, 0.2, 0.2), 0.08, 0);
    melt(egg(x, y + 0.02, z - 1.36, 0.31, 0.22, 0.17), 0.03, 0);
    carve(egg(x, y + 0.02, z - 1.56, 0.19, 0.115, 0.1), 0.03, 1);
    // Mouth: a wide trough, teeth of uneven length hanging into it, stubs on the lower lip.
    const w = y + 0.55 - 0.3 * ax * ax;
    carve(egg(x, w, z - 1.12, 0.78, 0.17, 0.3), 0.05, 1);
    for (const [a, b, h, r] of BONEBEAR_TEETH) add(limb(ax, y, z, a, -b, 1.06, a, -b - h - (x < 0 && a > 0.3 ? 0.04 : 0), 1.02, r, 0.03), 0);
    melt(min(egg(x + 0.26, y + 0.75, z - 1.04, 0.12, 0.09, 0.1), egg(x - 0.24, y + 0.75, z - 1.04, 0.13, 0.09, 0.09)), 0.05, 0);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- ProjectKey: Evil Beast ------------------------------------------------------------------------------------
// A horned machine beast roaring out of a pointed cowl: slit eyes, wedge-shaped fangs, a shovel of a
// lower jaw jutting forward between two high collar plates.

const EVILBEAST_COWL = [-0.4, 1.3, 0.0, 0.9, 0.36, 0.62, 0.74, 0.14, 1.04, -0.42, 0.88, -0.52, 0.6, -0.06, 0.28, 0.32, 0.0, 0.58, -0.4, 0.95];
const EVILBEAST_JAW = [-0.3, -0.4, 0.0, -0.48, 0.09, -0.36, 0.18, -0.47, 0.29, -0.31, 0.5, -0.24, 0.4, -0.52, 0.17, -0.76, 0.0, -0.91, -0.3, -1.13];
const EVILBEAST_COLLAR = [-0.3, 0.0, -0.3, 0.3, 0.42, 0.34, 0.5, 0.94, 0.64, 0.98, 0.98, 0.6, 1.02, 0.0];
const EVILBEAST_MANE = [[[0.14, 0.76, 0.3, 1.1, 0.5, 1.02, 0.72, 0.98, 0.6, 0.3], 0.72], [[0.48, 0.5, 0.92, 0.84, 1.02, 0.5, 0.8, 0.08], 0.7], [[0.7, 0.24, 1.08, 0.36, 1.1, -0.2, 0.94, -0.3], 0.68]];

model('9f948b40', 'ProjectKey', 'Evil Beast', 'body eye mouth', { mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.05, 1.05, 0.04, 0.05), 0);
  add(box(x, y + 0.72, z - 0.3, 0.6, 0.27, 0.3, 0.03), 0);
  add(tube(x, y, z, [0, 0.14, 1.26, 0.25, 0, 0.36, 1.54, 0.155, 0, 0.58, 1.76, 0.1, 0, 0.85, 1.98, 0.035]), 0);
  if (n > -0.4) {
    // Face in the cowl, sharp down the middle of the brow.
    add(armourPlate(ax, v, n, [-0.3, 0.8, 0.5, 0.5, 0.9, -0.5, -0.3, -0.6], 0.42, -0.2, 0.06), 0);
    if (n > 0.1 && ax < 0.9) {
      add(armourPlate(ax, v, n, [-0.3, 0.7, 0.05, 0.66, 0.44, 0.3, 0.36, 0.24, 0.12, 0.13, 0.12, -0.1, -0.3, -0.1], 0.62, -0.4, -0.1), 0);
      const p = (ax - 0.29) * 0.9 + (v - 0.12) * 0.43, q = (v - 0.12) * 0.9 - (ax - 0.29) * 0.43;
      add(smax(poly(p, q, [-0.2, -0.05, -0.04, 0.06, 0.26, 0.08, 0.14, -0.08, -0.06, -0.1]), n - 0.51, 0.01), 1);
      if (ax > 0.44 && v < 0.1 && dist() < 0.05) swell(0.025 * sin((v - ax * 0.4) * 34));
      // Upper jaw with its fangs over a dark mouth.
      add(armourPlate(ax, v, n, [-0.3, 0.06, 0.13, 0.05, 0.33, -0.14, 0.32, -0.22, -0.3, -0.22], 0.76, -0.4, -0.2, 0.02), 0);
      add(box(x, v + 0.32, n - 0.46, 0.38, 0.16, 0.14, 0.03), 2);
      add(min(armourPlate(abs(ax - 0.115), v, n, [-0.2, -0.1, 0.1, -0.1, 0.02, -0.46, -0.2, -0.46], 0.84, -0.9, 0, 0.01), armourPlate(abs(ax - 0.29), v, n, [-0.2, -0.1, 0.06, -0.1, 0.012, -0.36, -0.2, -0.36], 0.74, -0.9, 0, 0.01)), 0);
    }
    // The jaw rises towards its tip.
    add(armourPlate(ax, v, n, EVILBEAST_JAW, 0.48, -0.34, -0.4), 0);
    // Flame-shaped slabs behind the cowl, then its blade.
    if (v > -0.4) {
      for (const [p, h] of EVILBEAST_MANE) add(armourPlate(ax, v, n, p, h, -0.42, -0.16), 0);
      if (dist() < 0.1) sink(min(line(ax, v, 0.44, 0.62, 0.72, 0.98, 0.018), line(ax, v, 0.8, 0.3, 1.02, 0.5, 0.018)), 0.05, 0, 0.01);
      add(armourPlate(ax, v, n, EVILBEAST_COWL, 1.0, -0.6, -0.16, 0.02), 0);
    }
  }
  // Collar: a wall across the front with a high corner on either side of the jaw.
  if (y < -0.4) {
    const w = smax(poly(ax, z, EVILBEAST_COLLAR), max(-y - 1.04 + 0.08 * z, y + 0.62 - 0.3 * (ax - 0.5)), 0.02);
    if (w < dist()) {
      add(w, 0);
      if (w < 0.1) sink(min(line(ax, z, 0.36, 0.42, 1.0, 0.3, 0.02), line(ax, z, 0.48, 0.0, 0.48, 0.9, 0.018)), 0.05, 0, 0.01);
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#121116' } });

const FREKI_EAR = [-0.13, -0.16, 0.13, -0.16, 0.22, 0.02, 0.15, 0.18, 0.0, 0.34, -0.15, 0.18, -0.22, 0.02];

/** The cup-shaped ear both machine animals wear; the rim is painted in the trim color. */
const frekiEar = (ax, v, n, m, trim, dark) => {
  const u = (ax - 0.72) * 0.84 - (v - 0.74) * 0.54, w = (v - 0.74) * 0.84 + (ax - 0.72) * 0.54;
  const t = poly(u, w, FREKI_EAR) - 0.08;
  add(smax(t + 0.25 * (0.5 - n), abs(n - 0.3) - 0.26, 0.05), m);
  carve(max(t + 0.085, 0.3 - n), 0.02, dark);
  if (n > 0.46) paint(max(t - 0.02, -t - 0.09), trim);
};

// --- ProjectKey: Freki Boar -------------------------------------------------------------------------------------
// Odin's boar as a machine: a blunt faceted snout with two hooked nostrils, tusks curling up beside it,
// cup-shaped ears and a wheel on each flank.

const FREKI_TUSK = [0.64, -0.62, 0.4, 0.13, 0.82, -0.48, 0.58, 0.15, 0.92, -0.2, 0.74, 0.13, 0.9, 0.1, 0.84, 0.085, 0.76, 0.34, 0.86, 0.015];

model('d60e5a6c', 'ProjectKey', 'Freki Boar', 'body trim eye dark', { trim: 'body', dark: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.05, 1.0, 0.04, 0.05), 0);
  // Wheel with a slot on each flank, cooling ribs behind it.
  if (ax > 0.7 && z < 0.9) {
    const r = hypot(y + 0.42, z - 0.32);
    add(smax(r - 0.29, abs(ax - 0.92) - 0.1, 0.03), 0);
    add(hypot(r - 0.25, ax - 1.0) - 0.055, 1);
    add(box(ax - 1.0, y + 0.42, z - 0.32, 0.05, 0.05, 0.14, 0.03), 0);
    if (y > 0 && z < 0.4 && dist() < 0.05) swell(0.04 * sin(y * 30));
  }
  if (n > -0.3) {
    frekiEar(ax, v, n, 0, 1, 3);
    if (n > 0) {
      // Forehead panel framed in the trim color, a segmented bridge down the middle.
      const f = poly(ax, v, [-0.3, 0.98, 0.42, 0.96, 0.5, 0.6, 0.3, 0.36, 0.14, 0.42, -0.3, 0.42]);
      add(smax(f, n - 0.52 + 0.15 * ax, 0.04), 0);
      if (n > 0.3) paint(max(f - 0.02, -f - 0.1), 1);
      add(egg(x, v - 0.5, n - 0.52, 0.15, 0.14, 0.15), 0);
      add(egg(ax - 0.1, v - 0.32, n - 0.54, 0.12, 0.12, 0.14), 0);
      // Cheeks, dark eyes, and a chip of trim under each.
      add(armourPlate(ax, v, n, [0.1, 0.4, 0.5, 0.44, 0.76, 0.2, 0.7, -0.3, 0.1, -0.3], 0.46, -0.2), 0);
      add(box((ax - 0.38) * 0.94 + (v - 0.25) * 0.34, (v - 0.25) * 0.94 - (ax - 0.38) * 0.34, n - 0.46, 0.16, 0.085, 0.06, 0.03), 2);
      add(limb(ax, v, n, 0.18, 0.36, 0.52, 0.58, 0.44, 0.4, 0.05), 0);
      add(limb(ax, v, n, 0.4, 0.12, 0.46, 0.62, 0.16, 0.36, 0.05), 1);
      // Snout: s runs along it, t up its front.
      const s = (n - 0.5) * 0.88 - (v + 0.16) * 0.475, t = (v + 0.16) * 0.88 + (n - 0.5) * 0.475, w = 0.53 + 0.1 * s;
      const o = max(rect(x, t, w, 0.4, 0.03), (ax * 0.7 + abs(t) * 0.72) - 0.57);
      add(smax(o, s - 0.42, 0.04), 0);
      if (s > 0.2) {
        // Nostrils: hooks that open downwards and inwards.
        const a = ax - 0.27, r = hypot(a, t);
        carve(max(r - 0.18, 0.32 - s), 0.03, 3);
        if (a > -0.02 || t > -0.02) add(hypot(r - 0.18, s - 0.42) - 0.075, 1);
        add(limb(a, t, s, -0.17, 0.02, 0.42, -0.04, -0.05, 0.42, 0.07, 0.05), 1);
      }
      // Lips, tusks and the bars below.
      add(tube(ax, v, n, [0, -0.72, 0.6, 0.09, 0.34, -0.66, 0.56, 0.1, 0.56, -0.46, 0.46, 0.09, 0.74, -0.3, 0.32, 0.08]), 0);
      if (v < -0.78 && ax < 0.5) sink(rect(every(ax, 2, 0.32) - 0.2, v + 1.0, 0.1, 0.16, 0.02), 0.04, 1);
      add(tube(ax, v, n, FREKI_TUSK), 1);
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#3a3a44' } });

// --- ProjectKey: Geri Wolf ---------------------------------------------------------------------------------------
// The wolf of the same pair: heavy brow plates over deep-set eyes, a wrinkled snarling muzzle, a ruff of
// curved plates down the cheeks and a canister on each front corner.

const GERI_BROW = [0.02, 0.2, 0.14, 0.2, 0.36, 0.3, 0.62, 0.34, 0.84, 0.22, 0.86, 0.38, 0.68, 0.6, 0.36, 0.6, 0.12, 0.46, 0.02, 0.4];

model('7ff06a00', 'ProjectKey', 'Geri Wolf', 'body trim eye dark', { trim: 'body', dark: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.08, 1.0, 0.04, 0.08), 0);
  if (ax > 0.6 && z < 0.95) {
    // A piston on each flank, a canister on each front corner.
    add(limb(ax, y, z, 0.98, 0.3, 0.28, 0.92, 0.3, 0.74, 0.12), 0);
    add(box(ax - 0.95, y - 0.3, z - 0.24, 0.12, 0.2, 0.06, 0.02), 0);
    add(limb(ax, y, z, 0.84, -0.84, 0.12, 0.76, -0.76, 0.5, 0.11), 0);
    add(limb(ax, y, z, 0.76, -0.76, 0.5, 0.75, -0.75, 0.6, 0.15), 0);
  }
  if (n > -0.3) {
    frekiEar(ax, v, n, 0, 1, 3);
    if (n > 0) {
      add(egg(x, v - 0.22, n - 0.06, 0.74, 0.72, 0.48), 0);
      if (n > 0.3) paint(max(min(line(ax, v, -0.1, 0.62, 0.3, 0.68, 0.05), line(ax, v, 0.3, 0.68, 0.56, 0.78, 0.06)), -0.1), 1);
      // Ruff: curved plates, one over the other, from the temples to the chin.
      const o = disc(ax - 0.3, v + 0.14, 0.68, 0.72), i = disc(ax - 0.27, v + 0.12, 0.52, 0.58), l = disc(ax - 0.22, v + 0.12, 0.38, 0.46), h = v - 0.36 + 0.3 * ax;
      add(smax(max(o, h), n - 0.44 + 0.2 * ax, 0.03), 0);
      add(smax(max(i, h + 0.08), n - 0.56 + 0.3 * ax, 0.03), 0);
      if (dist() < 0.06 && ax > 0.4) {
        sink(min(abs(o + 0.1), abs(i + 0.075), abs(l)) - 0.014, 0.05, 3, 0.02);
        if (v < 0.02 && v > -0.46) paint(max(i + 0.01, -l - 0.02), 1);
      }
      // Eyes under broad brow plates.
      const p = (ax - 0.38) * 0.92 + (v - 0.14) * 0.39, q = (v - 0.14) * 0.92 - (ax - 0.38) * 0.39;
      carve(egg(p, q, n - 0.56, 0.27, 0.15, 0.18), 0.04, 3);
      add(egg(p, q, n - 0.42, 0.19, 0.095, 0.07), 2);
      add(smax(poly(ax, v, GERI_BROW) - 0.02, (n - 0.78 + 0.42 * ax) * 0.92, 0.04), 0);
      // Mouth, muzzle with its wrinkles, flews and fangs.
      add(egg(x, v + 0.66, n - 0.46, 0.36, 0.22, 0.18), 3);
      melt(limb(x, v, n, 0, 0.3, 0.52, 0, -0.26, 0.82, 0.15, 0.2), 0.05, 0);
      if (n > 0.6 && dist() < 0.05 && v > -0.14 && v < 0.16) swell(0.02 * sin((v - 0.5 * ax) * 44));
      melt(egg(ax - 0.19, v + 0.42, n - 0.76, 0.21, 0.15, 0.17), 0.04, 0);
      add(tube(ax, v, n, [0.3, -0.42, 0.7, 0.13, 0.42, -0.58, 0.58, 0.09, 0.4, -0.78, 0.5, 0.04]), 0);
      add(egg(x, v + 0.3, n - 0.98, 0.19, 0.12, 0.1), 0);
      if (n > 0.9) paint(disc(x, v + 0.26, 0.11, 0.08), 1);
      add(limb(ax, v, n, 0.2, -0.5, 0.74, 0.2, -0.78, 0.72, 0.075, 0.012), 0);
      add(tube(ax, v, n, [0, -0.92, 0.56, 0.12, 0.26, -0.88, 0.5, 0.09]), 0);
      if (v < -0.8) add(armourPlate(ax, v, n, [-0.2, -1.0, 0.5, -0.92, 0.54, -1.04, -0.2, -1.12], 0.36, -0.1), 1);
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#34343e' } });

// --- ProjectKey: Star Skull ------------------------------------------------------------------------------------------
// A small grinning skull with a great glass dome for a forehead, glass eyes under heavy brows, round
// earpieces at its sides and a ribbed collar.

const STARSKULL_COLLAR = [-0.3, -0.72, 0.1, -0.74, 0.5, -0.64, 0.98, -0.34, 1.02, -0.7, 0.62, -1.0, -0.3, -1.0];

model('790fa2a', 'ProjectKey', 'Star Skull', 'body dome eye seam', { eye: 'dome', seam: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.12, 1.06, 0.2, 0.12), 0);
  if (dist() < 0.06) {
    // Ribs over the back corners, cooling slots under the chin.
    if (v > 0.4 && ax > 0.6) swell(0.03 * sin((v + ax * 0.4) * 34));
    if (v < -0.82 && ax < 0.42) sink(abs(every(v + 0.98, 4, 0.085)) - 0.02, 0.06, 3, 0.02);
  }
  if (n > -0.3) {
    // Earpieces.
    const p = (ax - 0.95) * 0.85 + (n - 0.2) * 0.53, r = hypot(v + 0.06, (n - 0.2) * 0.85 - (ax - 0.95) * 0.53);
    add(smax(r - 0.27, abs(p) - 0.15, 0.05), 0);
    if (p > 0) sink(abs(r - 0.17) - 0.022, 0.05, 3, 0.02);
    if (n > 0) {
      // Collar, jaw and cheeks.
      add(armourPlate(ax, v, n, STARSKULL_COLLAR, 0.46, -0.14, 0.0, 0.05), 0);
      if (v < -0.4 && dist() < 0.06) sink(min(line(ax, v, 0.44, -0.6, 0.6, -1.0, 0.018), line(ax, v, 0.74, -0.46, 1.0, -0.8, 0.018)), 0.04, 3, 0.02);
      add(egg(x, v + 0.02, n - 0.08, 0.72, 0.66, 0.46), 0);
      melt(box(x, v + 0.5, n - 0.36, 0.3, 0.26, 0.26, 0.1), 0.1, 0);
      melt(egg(ax - 0.42, v + 0.24, n - 0.44, 0.24, 0.13, 0.15), 0.07, 0);
      // Dome in its ring, pointed towards the nose.
      const d = smin(disc(x, v - 0.64, 0.65, 0.52), poly(ax, v, [-0.4, 0.13, 0.0, 0.13, 0.54, 0.46, 0.54, 0.7, -0.4, 0.7]), 0.1);
      melt(hypot(d - 0.05, n - 0.38) - 0.085, 0.05, 0);
      add(max(egg(x, v - 0.58, n - 0.14, 0.74, 0.7, 0.68), d), 1);
      // Eyes and the brow over them.
      const a = (ax - 0.37) * 0.96 + (v - 0.04) * 0.28, b = (v - 0.04) * 0.96 - (ax - 0.37) * 0.28, e = disc(a, b, 0.29, 0.14);
      carve(max(e, 0.34 - n), 0.04, 3);
      add(egg(a, b, n - 0.4, 0.27, 0.13, 0.13), 2);
      melt(tube(ax, v, n, [0.05, 0.08, 0.66, 0.08, 0.3, 0.22, 0.68, 0.085, 0.6, 0.28, 0.52, 0.08, 0.76, 0.14, 0.38, 0.05]), 0.04, 0);
      // Nose and teeth.
      melt(limb(x, v, n, 0, 0.06, 0.62, 0, -0.1, 0.68, 0.07, 0.08), 0.05, 0);
      carve(max(poly(ax, v, [-0.05, -0.1, 0.02, -0.1, 0.1, -0.28, 0.03, -0.3, 0, -0.24, -0.05, -0.24]), 0.5 - n), 0.02, 3);
      if (n > 0.4 && v < -0.3) {
        carve(max(abs(v + 0.5) - 0.02, ax - 0.27, 0.54 - n), 0.02, 3);
        carve(max(abs(abs(every(x, 5, 0.1)) - 0.05) - 0.014, abs(v + 0.5) - 0.11, ax - 0.26, 0.56 - n), 0.01, 3);
        carve(egg(ax - 0.36, v + 0.46, n - 0.6, 0.07, 0.13, 0.14), 0.04, 3);
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { dome: '#17161b' } });

// --- ProjectKey: Ghost Servant ----------------------------------------------------------------------------------------
// An oni mask laid over the top of a square key: two horns out of thick collars, a heavy cut brow over dark slits, a
// bolt through each corner of a toothy grin, and one long carved loop down either side.

const ghostServantHorn = [0.5, 0.28, 1.05, 0.17, 0.59, 0.42, 1.2, 0.15, 0.72, 0.55, 1.32, 0.12, 0.79, 0.66, 1.46, 0.08, 0.78, 0.74, 1.64, 0.02];
const ghostServantBrow = [0.05, 0.06, 0.18, 0.02, 0.5, 0.15, 0.58, 0.3, 0.42, 0.42, 0.13, 0.3];
const ghostServantSlit = [0.12, 0.04, 0.17, -0.12, 0.42, -0.12, 0.7, 0.08, 0.62, 0.24, 0.3, 0.1];

model('84930ffd', 'ProjectKey', 'Ghost Servant', 'body horn eye mouth tooth bolt seam', { horn: 'body', mouth: 'eye', tooth: 'horn', bolt: 'horn', seam: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.07, 1.04, 0.2, 0.1), 0);
  const b = dist(), h = tube(ax, y, z, ghostServantHorn);
  const far = min(b - 0.08, h - 0.12, egg(x, v + 0.1, n - 0.3, 0.95, 0.95, 0.62));
  if (far > 0.08) return far;
  // The hood down each side: one long loop with a smaller one inside it.
  if (n < 0.24 && b < 0.12 && z > 0.05) {
    const p = ax > abs(y) ? (y + 0.1) * 0.8 + (z - 0.5) * 0.6 : 9, q = (z - 0.5) * 0.8 - (y + 0.1) * 0.6, r = disc(p, q, 0.52, 0.27);
    swell(abs(r) < 0.05 ? 0.045 : abs(r + 0.14) < 0.035 ? 0.03 : r < -0.05 ? -0.03 : 0);
    if (abs(r + 0.07) < 0.025) paint(-1, 6);
  }
  if (n > -0.2) {
    // Forehead and the round of the mask.
    melt(egg(x, v - 0.36, n - 0.12, 0.7, 0.56, 0.42), 0.1, 0);
    melt(egg(x, v + 0.36, n - 0.14, 0.72, 0.52, 0.38), 0.08, 0);
    // Collars and horns.
    melt(limb(ax, y, z, 0.48, 0.2, 0.96, 0.53, 0.38, 1.16, 0.26, 0.2), 0.05, 0);
    const p = (y - 0.4) * 0.72 + (z - 1.19) * 0.69;
    add(hypot(hypot(ax - 0.54, (z - 1.19) * 0.72 - (y - 0.4) * 0.69) - 0.15, p) - 0.055, 6);
  }
  add(h, 1);
  if (n > 0.1) {
    // Slits, with the cut plates of the brow over them.
    carve(max(poly(ax, v, ghostServantSlit), 0.36 - n), 0.03, 2);
    add(smax(poly(ax, v, ghostServantBrow) - 0.02, abs(n - 0.6 + 0.34 * ax + 0.25 * abs(v - 0.2)) - 0.14, 0.05), 0);
    sink(min(line(ax, v, 0.0, 0.34, 0.0, 0.62, 0.014), line(ax, v, 0.0, 0.4, 0.22, 0.52, 0.014), line(ax, v, 0.22, 0.52, 0.27, 0.7, 0.012)), 0.03, 6, 0.01);
    // Cheeks with a spur running up to the temple.
    melt(egg(ax - 0.5, v + 0.2, n - 0.42, 0.24, 0.15, 0.22), 0.05, 0);
    melt(limb(ax, v, n, 0.6, -0.04, 0.4, 0.8, 0.14, 0.28, 0.1, 0.03), 0.04, 0);
    // Nose: a keel with wide wings.
    melt(limb(x, v, n, 0, 0.18, 0.56, 0, -0.1, 0.74, 0.07, 0.11), 0.05, 0);
    melt(egg(ax - 0.13, v + 0.12, n - 0.64, 0.1, 0.08, 0.1), 0.03, 0);
    carve(egg(ax - 0.12, v + 0.17, n - 0.74, 0.045, 0.04, 0.06), 0.01, 2);
    // The grin.
    const up = v + 0.28 - 0.42 * ax * ax, lo = v + 0.52 - 0.95 * ax * ax;
    melt(tube(ax, v, n, [0, -0.25, 0.6, 0.055, 0.24, -0.23, 0.58, 0.06, 0.44, -0.18, 0.48, 0.06]), 0.04, 0);
    melt(egg(x, v + 0.64, n - 0.42, 0.42, 0.17, 0.2), 0.05, 0);
    melt(limb(ax, v, n, 0.4, -0.62, 0.36, 0.7, -0.3, 0.24, 0.13, 0.1), 0.05, 0);
    carve(max(up, -lo, ax - 0.5, 0.4 - 0.2 * x * x - n), 0.02, 3);
    add(egg(every(x, 7, 0.125), up + 0.05, n - 0.54 + 0.3 * x * x, 0.05, 0.075, 0.07), 4);
    add(egg(every(x, 6, 0.125), lo - 0.03, n - 0.52 + 0.3 * x * x, 0.05, 0.06, 0.07), 4);
    melt(tube(ax, v, n, [0, -0.57, 0.6, 0.06, 0.24, -0.52, 0.56, 0.055, 0.42, -0.4, 0.5, 0.04]), 0.03, 0);
    // Fangs, up and out from the corners, and the bolts beside them.
    add(limb(ax, v, n, 0.36, -0.56, 0.5, 0.43, -0.32, 0.72, 0.085, 0.02), 1);
    const r = hypot(ax - 0.57, v + 0.31);
    add(smax(r - 0.105, abs(n - 0.42) - 0.12, 0.03), 0);
    add(hypot(r - 0.075, n - 0.54) - 0.032, 5);
    paint(max(r - 0.05, 0.4 - n), 3);
    add(ball(ax - 0.57, v + 0.31, n - 0.52, 0.035), 5);
    // Overlapping folds below the chin.
    if (v < -0.76 && ax < 0.6) swell(0.03 * cos(hypot(x, v + 1.3) * 28));
  }
  return max(dist(), -z);
}, { step: 0.68, defaults: { eye: '#120f12' } });

// --- Grimey as Fuck: Grimace Remastered -------------------------------------------------------------------------------
// The knotted head modelled over: two tall loops with a wall-eyed ball low in each, a skull's nose melting down between
// them, a hooked lip slung round the teeth on either side, and a moustache of folds over a bare patch of fur.

const grimaceRFur = (x, y, z, s) => sin((abs(y) > abs(x) ? x : y) * 26 + 6 * noise(x * 4, y * 4, z * 4, s)) * sin(z * 19 + 7 * noise(x * 5, y * 5, z * 5, s + 2));
const grimaceRHook = [0.68, -0.02, 0.2, 0.05, 0.71, -0.2, 0.22, 0.075, 0.62, -0.4, 0.24, 0.085, 0.44, -0.47, 0.26, 0.09, 0.28, -0.36, 0.27, 0.075, 0.21, -0.16, 0.26, 0.05, 0.18, 0.04, 0.22, 0.02];
const grimaceRNose = [0.06, 0.94, 0.14, 0.1, 0.17, 0.86, 0.17, 0.09, 0.2, 0.68, 0.18, 0.085, 0.13, 0.54, 0.2, 0.09, 0.2, 0.42, 0.17, 0.08, 0.21, 0.28, 0.15, 0.06];

model('506d9a4f', 'Grimey as Fuck', 'Grimace Remastered', 'body nose hook fold fold2 fur coil eye gum mouth ear cord tooth', { tooth: 'eye', nose: 'body', hook: 'body', fold: 'body', fold2: 'fold', fur: 'body', coil: 'nose', gum: 'mouth', ear: 'fur', cord: 'hook' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.9, 0.12, 1.08, 0.3, 0.16);
  if (b > 0.55) return b - 0.36;
  add(b, 5);
  if (b < 0.06) swell(0.028 * grimaceRFur(x, y, z, 6));
  // Fat rolls laid along the top edges, one color and then the other.
  add(tube(ax, y, z, [0.72, 0.1, 1.06, 0.16, 0.8, 0.42, 1.04, 0.16, 0.8, 0.84, 0.96, 0.14]) - 0.018 * cos(y * 30), cos(y * 15 + 0.4) > 0 ? 0 : 1);
  if (z > 0.8) add(tube(ax, y, z, [0.3, 0.72, 1.04, 0.12, 0.56, 0.6, 1.06, 0.12, 0.62, 0.84, 1.0, 0.12]), 1);
  // Ear: a coil on each side with a tuft in it.
  const e = disc(y + 0.04, z - 0.6, 0.27, 0.27);
  add(hypot(e, ax - 0.95) - 0.08, 10);
  add(hypot(e + 0.13, ax - 0.99) - 0.06, 10);
  paint(max(e + 0.17, 0.8 - ax), 1);
  if (n > -0.3) {
    if (v < 0.05 && b < 0.2) {
      // The moustache: slack folds from the middle out to both corners, parted over the fur.
      const s = v + 0.2 + 0.95 * ax - 0.7 * ax * ax + 0.012 * sin(ax * 14), k = cos(s * 30);
      add(smax(smax(max(-s - 0.58 + 0.3 * ax, ax - 0.86), b - 0.08 - 0.045 * k, 0.03), v + 0.12, 0.05), s < -0.31 ? 4 : s < -0.1 ? 3 : 4);
      // A knotted cord down each corner.
      const c = v + 0.98 - 0.13 * round((v + 0.98) / 0.13);
      if (v < -0.42 && v > -1.1) add(egg(ax - 0.86 - 0.04 * (v + 1), c, b - 0.02, 0.075, 0.08, 0.075), 11);
    }
    // Throat.
    carve(max(disc(x, v - 0.06, 0.27, 0.34), -0.045 - b), 0.03, 9);
    add(tube(ax, v, b, [0, -0.06, 0.08, 0.055, 0.08, 0.0, 0.08, 0.052, 0.09, 0.1, 0.06, 0.045]), 8);
    // Loops and the balls in them, a ribbed lid above each.
    const u = ax - 0.56 + 0.1 * (v - 0.4), w = v - 0.4, r = rect(u, w, 0.21 + 0.03 * clamp(-4 * w, -1, 1), 0.38, 0.2);
    add(smax(r, b - 0.02 - 0.045 * cos(hypot(u, w + 0.2) * 52), 0.03), 6);
    add(hypot(r + 0.02, b - 0.13) - 0.105, 0);
    add(ball(u, w + 0.16, b - 0.11, 0.165), 7);
    // Lip hooks round the teeth.
    add(egg(ax - 0.45, v + 0.24, b - 0.08, 0.22, 0.17, 0.12), 8);
    add(tube(ax, v, b, grimaceRHook), 2);
    add(tube(ax, v, b, [0.84, -0.1, 0.12, 0.05, 0.84, -0.36, 0.12, 0.065, 0.66, -0.56, 0.14, 0.07, 0.42, -0.6, 0.15, 0.06]), 2);
    add(egg(ax - 0.5, v + 0.12, b - 0.2, 0.09, 0.11, 0.1), 12);
    add(egg(ax - 0.35, v + 0.16, b - 0.2, 0.08, 0.1, 0.1), 12);
    // Nose, dripping down on both sides of the throat.
    add(smax(poly(ax, v, [-0.1, 0.96, 0.14, 0.92, 0.25, 0.7, 0.24, 0.42, -0.1, 0.44]) - 0.02, abs(b - 0.08) - 0.13, 0.07), 1);
    add(tube(ax, v, b, grimaceRNose), 1);
    add(limb(x, v, b, 0, 0.88, 0.2, 0, 0.62, 0.23, 0.045, 0.06), 1);
    carve(egg(ax - 0.09, v - 0.72, b - 0.24, 0.035, 0.11, 0.09), 0.02, 9);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#efebe2', mouth: '#1a171c' } });

// --- Grimey as Fuck: Garbo Remastered ---------------------------------------------------------------------------------
// The stray cat modelled over: small ears on the back corners, a third eye in the brow and a cross scratched into each,
// a whiskered lip that folds round a fang at both ends, and fat drips with rings in them pouring out between.

const garboRDrips = [[-0.47, -0.74, 0.11], [-0.32, -0.68, 0.11], [-0.17, -0.9, 0.12], [0.0, -1.02, 0.115], [0.16, -0.96, 0.11], [0.31, -0.76, 0.115], [0.47, -0.86, 0.11]];
const garboRRings = [[-0.42, -0.47], [0.1, -0.42], [0.45, -0.5], [0.12, -0.82]];
const garboRHair = (x, y, z, p, q, s) => sin(atan2(q, p) * 36 + 6 * noise(x * 4, y * 4, z * 4, s)) * smooth(0.2, 0.6, hypot(p, q)) * (1.5 * noise(x * 7, y * 7, z * 7, s + 3) - 0.2);

model('c2205d8', 'Grimey as Fuck', 'Garbo Remastered', 'body mask muzzle nose eye third star goo ring ear inner mouth', { mask: 'body', muzzle: 'body', third: 'eye', ring: 'goo', ear: 'body', inner: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.9, 0.2, 1.12, 0.3, 0.22);
  if (b > 0.7) return b - 0.52;
  add(b, 0);
  const u = ax - 0.73, w = v - 0.78;
  add(smax(egg(u, w, n - 0.1, 0.22, 0.25, 0.2), abs(n - 0.1) - 0.13, 0.08), 9);
  carve(egg(u + 0.02, w + 0.03, n - 0.27, 0.12, 0.14, 0.14), 0.03, 10);
  if (n > -0.2) {
    // Forehead, then a shaggy ring round each eye.
    melt(egg(x, v - 0.5, b, 0.56, 0.42, 0.14), 0.12, 0);
    const p = (ax - 0.57) * 0.96 + (v - 0.27) * 0.26, q = (v - 0.27) * 0.96 - (ax - 0.57) * 0.26, a = atan2(q, p);
    const e = disc(p, q, 0.26, 0.2), fray = 0.025 * sin(a * 17) + 0.02 * sin(a * 7 + 1);
    add(smax(e - 0.13 - fray, b - 0.09, 0.08), 1);
    // Lower half: lip, cheeks and the fur under the mouth.
    paint(max(v + 0.12, -0.5 - n), 2);
    if (dist() < 0.06) swell(0.012 * garboRHair(x, y, z, x, v + 0.1, 5));
    melt(hypot(e, b - 0.09) - 0.06, 0.05, 1);
    add(egg(p, q, b - 0.08, 0.26, 0.195, 0.17), 4);
    melt(hypot(disc(x, v - 0.64, 0.24, 0.16), b - 0.11) - 0.045, 0.05, 0);
    add(egg(x, v - 0.64, b - 0.12, 0.235, 0.16, 0.11), 5);
    paint(max(min(line(abs(p), abs(q), 0, 0, 0.08, 0.08, 0.03), line(ax, abs(v - 0.64), 0, 0, 0.085, 0.065, 0.028)), 0.12 - b), 6);
    // The mouth: a dark gap from end to end, open widest at the corners.
    carve(max(min(rect(x, v + 0.42, 0.6, 0.14, 0.1), disc(ax - 0.71, v + 0.42, 0.19, 0.17)), -b - 0.12), 0.04, 11);
    // What pours out of it.
    add(smax(max(ax - 0.5, v + 0.28, -0.66 - v), b - 0.12, 0.06), 7);
    if (v < -0.15 && ax < 0.7) {
      for (const [c, d, r] of garboRDrips) melt(limb(x, v, b, c, -0.3, 0.12, c + 0.015, d, 0.07, r, r), 0.03, 7);
      for (const [c, d] of garboRRings) { const r = hypot(x - c, v - d); add(smax(r - 0.085, abs(b - 0.24) - 0.04, 0.03), 8); carve(max(r - 0.032, 0.24 - b), 0.01, 7); }
    }
    // Lip: two fat halves under the nose, folding down round each corner.
    add(tube(ax, v, b, [0.14, -0.12, 0.17, 0.2, 0.36, -0.15, 0.16, 0.185, 0.62, -0.17, 0.12, 0.125, 0.84, -0.23, 0.06, 0.095, 0.93, -0.42, 0.02, 0.095, 0.86, -0.61, 0.05, 0.11, 0.66, -0.66, 0.07, 0.115]), 2);
    melt(egg(x, v - 0.04, b - 0.12, 0.3, 0.17, 0.16), 0.08, 2);
    carve(min(ball(ax - 0.24, v + 0.18, b - 0.36, 0.03), ball(ax - 0.36, v + 0.1, b - 0.34, 0.03), ball(ax - 0.39, v + 0.24, b - 0.33, 0.03)), 0.01, 2);
    carve(limb(x, v, b, 0, -0.08, 0.38, 0, -0.32, 0.34, 0.02), 0.03, 2);
    add(limb(ax, v, b, 0.64, -0.32, 0.06, 0.67, -0.48, 0.12, 0.1, 0.07), 4);
    // Nose.
    add(smax(egg(x, v - 0.1, b - 0.32, 0.28, 0.19, 0.15), abs(x) * 0.75 - (v + 0.13), 0.06), 3);
    carve(egg(ax - 0.12, v - 0.06, b - 0.46, 0.05, 0.04, 0.05), 0.02, 3);
  }
  return dist();
}, { step: 0.55, defaults: { nose: '#1b181c', eye: '#efece6', star: '#17151a', mouth: '#1a1518' } });

// --- Grimey as Fuck: Flipped Flipper (Topre) --------------------------------------------------------------------------
// A plain keycap with a leaping dolphin let into its top, turned to face the other way, in a thick raised outline.

const flippedFlipper = [-0.14, 0.55, 0.03, 0.39, 0.22, 0.37, 0.38, 0.24, 0.42, 0.13, 0.55, 0.02, 0.565, -0.05, 0.5, -0.08, 0.33, 0.0, 0.23, -0.02, 0.14, -0.07, 0.04, -0.21, -0.01, -0.11, -0.04, 0.0, -0.14, 0.01, -0.21, -0.1, -0.19, -0.23, -0.14, -0.29, 0.03, -0.35, -0.03, -0.42, -0.16, -0.43, -0.22, -0.46, -0.28, -0.57, -0.32, -0.54, -0.33, -0.44, -0.29, -0.32, -0.4, -0.13, -0.435, 0.04, -0.41, 0.19, -0.34, 0.31, -0.24, 0.38, -0.21, 0.45];

model('33c5f072', 'Grimey as Fuck', 'Flipped Flipper (Topre)', 'body top line fish head eye', { top: 'body', head: 'fish' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.09, 0.03, 1.02), 0);
  if (z > 0.8) {
    paint(max(rect(x, y - 0.04, 0.76, 0.76, 0.12), 0.94 - z), 1);
    const d = poly((x + 0.05) / 1.08, (y - 0.05) / 1.08, flippedFlipper);
    if (d < 0.2) {
      raise(d - 0.07, 0.035, 2, 0.03);
      raise(d, 0.03, x > 0.1 - 0.5 * (y - 0.1) ? 4 : 3, 0.05);
      const u = x - 0.27, w = y - 0.18;
      paint(max(min(line(u, w, -0.06, 0.045, 0.06, -0.045, 0.024), line(u, w, -0.04, -0.06, 0.04, 0.06, 0.024)), 0.9 - z), 5);
    }
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#1b191d' } });

// --- Grimey as Fuck: Garblank -----------------------------------------------------------------------------------------
// The cat pressed into the front of a tall, plain keycap: ears folded into the top corners, three eyes, a lip with a
// fang at either end, a mouthful running down to the foot between two mitts, and a tail curled up on the side.

const garblankC = cos(0.88), garblankS = sin(0.88);
const garblankGoo = [
  [-0.46, -0.26, 0.05, 0.13, -0.5, -0.42, 0.06, 0.11],
  [-0.24, -0.26, 0.06, 0.13, -0.3, -0.46, 0.07, 0.12, -0.2, -0.62, 0.05, 0.1],
  [0.0, -0.28, 0.06, 0.13, -0.06, -0.52, 0.08, 0.13, 0.03, -0.74, 0.06, 0.12, -0.02, -0.94, 0.04, 0.11],
  [0.24, -0.26, 0.06, 0.13, 0.17, -0.48, 0.07, 0.12, 0.25, -0.68, 0.05, 0.1],
  [0.46, -0.26, 0.05, 0.13, 0.42, -0.42, 0.06, 0.12, 0.5, -0.5, 0.04, 0.09],
];
const garblankRings = [[-0.38, -0.28], [0.06, -0.34], [0.36, -0.36], [-0.12, -0.62], [0.12, -0.8]];

model('3273f63', 'Grimey as Fuck', 'Garblank', 'body mask muzzle eye third star goo ring paw tail tooth inner', { mask: 'body', muzzle: 'mask', third: 'eye', ring: 'goo', paw: 'body', tail: 'paw', tooth: 'eye', inner: 'eye' }, (x, y, z) => {
  const ax = abs(x), v = y * garblankC + (z - 0.6) * garblankS, n = (z - 0.6) * garblankC - y * garblankS, w = (v + 0.27) / 0.8;
  begin();
  const face = n - 0.36;
  add(smax(cap(x, y, z, 0.8, 0.08, 0, 1.12), face, 0.1), 0);
  const b = dist();
  if (b > 0.45) return b - 0.28;
  // Fur in ragged steps: one line behind the face, one along the back edge.
  if (b < 0.08 && face < -0.02) {
    const s = z > 1.0 ? x : z, t = z > 1.0 ? y : y - 0.1, k = 0.05 * abs(sin(s * 11 + 1)) + 0.03 * sin(s * 23);
    swell(0.05 * smooth(0.02, -0.02, t + (z > 1.0 ? 0.1 : 0.42) - k));
  }
  // Tail, rolled up low on each side.
  if (ax > 0.7) { const r = disc(y - 0.62, z - 0.24, 0.26, 0.19); add(smax(r, abs(ax - 0.95) - 0.07, 0.06), 9); carve(max(abs(r + 0.09) - 0.015, y - 0.62 - 0.1, 0.99 - ax), 0.01, 9); }
  if (face > -0.3) {
    // Ears, small and pressed flat.
    const eu = ax - 0.68, ew = w - 0.86, e = smax(abs(eu) + 0.4 * ew - 0.14, -ew - 0.24, 0.12);
    add(smax(e, abs(face - 0.02) - 0.08, 0.06), 0);
    carve(max(e + 0.09, 0.04 - face), 0.03, 11);
    // Brow and the mask round the eyes.
    melt(egg(x, w - 0.66, face, 0.56, 0.4, 0.12), 0.1, 0);
    add(smax(rect(ax - 0.36, w - 0.18, 0.44, 0.24, 0.2) + 0.02 * sin(atan2(w - 0.2, ax) * 20), face - 0.07, 0.05), 1);
    // Upper lip, curling down round the ends of the mouth.
    add(tube(ax, w, face, [0, -0.08, 0.12, 0.09, 0.2, -0.13, 0.13, 0.1, 0.45, -0.09, 0.1, 0.09, 0.7, -0.15, 0.05, 0.085, 0.76, -0.36, 0.03, 0.08, 0.64, -0.5, 0.04, 0.07]), 2);
    melt(egg(x, w - 0.08, face - 0.12, 0.09, 0.08, 0.09), 0.05, 1);
    // Eyes, set in thick lids.
    const p = (ax - 0.42) * 0.96 + (w - 0.23) * 0.28, q = (w - 0.23) * 0.96 - (ax - 0.42) * 0.28, r = disc(p, q, 0.28, 0.24);
    add(hypot(r - 0.02, face - 0.08) - 0.05, 1);
    add(egg(p, q, face - 0.06, 0.28, 0.24, 0.14), 3);
    const t = disc(x, w - 0.68, 0.25, 0.165);
    add(hypot(t - 0.02, face - 0.12) - 0.045, 1);
    add(egg(x, w - 0.68, face - 0.09, 0.25, 0.165, 0.13), 4);
    for (const c of [-0.14, -0.02, 0.1]) melt(limb(x, w, face, c, 0.92, 0.07, c * 1.4, 1.12, 0.03, 0.05, 0.02), 0.04, 0);
    paint(max(min(line(abs(p), abs(q), 0, 0, 0.075, 0.085, 0.03), line(ax, abs(w - 0.68), 0, 0, 0.08, 0.065, 0.028)), 0.1 - face), 5);
    // What runs out of the mouth.
    if (w < 0.1) {
      add(smax(max(ax - 0.58, w + 0.12, -0.36 - w), face - 0.07, 0.05), 6);
      for (const g of garblankGoo) melt(tube(x, w, face, g), 0.03, 6);
      for (const [c, d] of garblankRings) paint(max(hypot(x - c, w - d) - 0.05, -face), 7);
      add(limb(ax, w, face, 0.52, -0.13, 0.15, 0.5, -0.3, 0.19, 0.09, 0.025), 10);
      // Mitts at the foot of the key.
      add(egg(ax - 0.62, w + 0.74, face, 0.23, 0.18, 0.12), 8);
      for (const c of [0.47, 0.62, 0.77]) melt(egg(ax - c, w + 0.88, face - 0.04, 0.09, 0.12, 0.1), 0.03, 8);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#efece6', star: '#8a8489' } });

// --- Grimey as Fuck: Trash Panda Remastered (Topre) -------------------------------------------------------------------
// The raccoon modelled over: tall ears that run straight into the back of the key, four bright eyes in two soft
// figure-eight patches, a stub of a muzzle pushed up and out with its tongue showing, and a big pale chin below.

const trashPandaRDrool = [0.42, -0.31, 0.42, 0.045, 0.52, -0.36, 0.39, 0.065, 0.56, -0.48, 0.37, 0.06, 0.55, -0.64, 0.36, 0.08];
const trashPandaRDrop = [0.42, -0.31, 0.42, 0.045, 0.53, -0.35, 0.39, 0.065, 0.56, -0.45, 0.37, 0.075];

model('758e6463', 'Grimey as Fuck', 'Trash Panda Remastered (Topre)', 'body mask blaze chin inner eye pupil nose tongue goo mouth muzzle', { mask: 'body', blaze: 'chin', chin: 'body', inner: 'blaze', pupil: 'eye', tongue: 'nose', goo: 'tongue', muzzle: 'chin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.2, 1.08, 0.24, 0.24);
  // Ears: broad at the root, folded forward along the outer edge.
  const w = v - 0.86, u = ax - 0.6 - 0.1 * w, e = smax(smax(abs(u) * 0.86 + 0.5 * w - 0.22, -w - 0.34, 0.1), abs(n - 0.04) - 0.15, 0.09);
  const far = min(b - 0.15, e, egg(x, v + 0.1, n - 0.4, 0.88, 0.95, 0.78));
  if (far > 0.1) return far;
  add(b, 0);
  melt(e, 0.06, 0);
  carve(smax(smax(abs(u + 0.02) * 0.86 + 0.5 * w - 0.12, -w - 0.26, 0.08), 0.06 - n, 0.04), 0.04, 4);
  if (n > -0.25) {
    melt(egg(x, v + 0.12, n - 0.02, 0.86, 0.86, 0.4), 0.14, 0);
    melt(egg(x, v + 0.66, n - 0.12, 0.74, 0.42, 0.32), 0.14, 0);
    const a = atan2(v + 0.1, x), fray = 0.03 * sin(a * 31) + 0.02 * sin(a * 12 + 1);
    paint(max(disc(x, v + 0.68, 0.98, 0.62) + fray, -n), 3);
    paint(max(ax - 0.1 - 0.12 * max(0, v - 0.2), -0.1 - v), 2);
    if (dist() < 0.06) swell(0.016 * garboRHair(x, y, z, x, v, 4));
    // Eye patches: two soft rounds run together, each with a ball sunk in it.
    const g = smin(disc(ax - 0.38, v - 0.44, 0.27, 0.23), disc(ax - 0.5, v - 0.05, 0.35, 0.29), 0.14);
    melt(smax(g + 0.02 * sin(atan2(v - 0.2, ax - 0.42) * 22), n - 0.52 + 0.2 * ax, 0.12), 0.05, 1);
    for (const [c, d, h, R] of [[0.36, 0.43, 0.42, 0.11], [0.47, 0.05, 0.4, 0.15]]) {
      carve(egg(ax - c, v - d, n - h - 0.08, R + 0.04, R + 0.03, 0.12), 0.03, 1);
      add(ball(ax - c, v - d, n - h, R), 5);
      paint(max(hypot(ax - c, v - d - 0.01) - R * 0.45, h - n), 6);
      melt(hypot(disc(ax - c, v - d + 0.01, R + 0.05, R + 0.02), n - h - 0.02) - 0.025, 0.06, 1);
    }
    // A tuft where the blaze meets the top of the head.
    for (const c of [-0.1, 0.02, 0.13]) melt(limb(x, v, n, c * 0.8, 0.62, 0.26, c * 1.5, 0.92, 0.24, 0.085, 0.045), 0.04, 2);
    // Muzzle, up and out, with the mouth under it.
    carve(egg(x, v + 0.42, n - 0.56, 0.3, 0.13, 0.26), 0.04, 10);
    melt(tube(x, v, n, [0, 0.14, 0.4, 0.18, 0, -0.03, 0.6, 0.31, 0, -0.06, 0.76, 0.27]), 0.08, 11);
    melt(egg(ax - 0.21, v + 0.19, n - 0.64, 0.28, 0.21, 0.26), 0.05, 11);
    melt(tube(ax, v, n, [0.28, -0.24, 0.5, 0.12, 0.5, -0.24, 0.36, 0.09, 0.66, -0.14, 0.28, 0.05]), 0.05, 11);
    melt(egg(x, v + 0.62, n - 0.42, 0.3, 0.12, 0.2), 0.06, 11);
    add(smax(egg(x, v - 0.08, n - 1.03, 0.19, 0.16, 0.12), abs(x) * 0.6 - (v + 0.08), 0.05), 7);
    carve(egg(ax - 0.08, v - 0.04, n - 1.14, 0.035, 0.03, 0.05), 0.01, 7);
    add(egg(x, v + 0.5, n - 0.68, 0.17, 0.18, 0.1) + 0.02 * clamp(1 - ax / 0.04), 8);
    add(limb(ax, v, n, 0.24, -0.34, 0.62, 0.24, -0.45, 0.62, 0.05, 0.02), 3);
    // Drool, a long string and a short one.
    add(tube(ax, v, n, x > 0 ? trashPandaRDrool : trashPandaRDrop), 9);
  } else if (b < 0.06) swell(0.02 * garboRHair(x, y, z, ax > abs(y) ? y : x, z - 1.4, 4));
  return max(dist(), -z);
}, { step: 0.68, defaults: { eye: '#17151a', nose: '#17151a', mouth: '#2c1c20' } });

// --- Grimey as Fuck: Typebeast Remastered (Topre) ---------------------------------------------------------------------
// The dog-beast modelled over: a wet nose on a great hanging muzzle, one eye above and one bulging at either side, a
// slab of a tongue in the open mouth, and teeth all the way round to the sides over a lip that rolls like a wave.

const typebeastRFur = (x, y, z, s) => sin((abs(y) > abs(x) * 0.9 ? x : y) * 24 + 6 * noise(x * 4, y * 4, z * 4, s)) * (noise(x * 7, y * 7, z * 7, s + 2) - 0.15);
const typebeastRLip = [0, -0.86, 0.46, 0.12, 0.28, -0.91, 0.43, 0.12, 0.48, -1.03, 0.34, 0.1, 0.68, -1.05, 0.27, 0.095, 0.83, -0.9, 0.2, 0.09, 0.87, -0.68, 0.14, 0.09, 0.98, -0.54, 0.0, 0.09];

model('c11c640d', 'Grimey as Fuck', 'Typebeast Remastered (Topre)', 'body face rim socket eye iris pupil nose tongue tooth bead lip mouth', { face: 'body', rim: 'body', socket: 'mouth', iris: 'eye', bead: 'tooth', lip: 'rim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.14, 1.08, 0.14, 0.18);
  const far = min(b - 0.3, egg(x, v, n - 0.3, 0.95, 1.12, 0.98));
  if (far > 0.12) return far;
  add(b, 0);
  if (b < 0.07) swell(0.045 * typebeastRFur(x, y, z, 6));
  // Teeth at the sides, in a dark gap.
  if (ax > 0.6) {
    paint(max(rect(y + 0.2, z - 0.55, 0.46, 0.16, 0.12), 0.75 - ax), 12);
    add(egg(ax - 0.92, y + 0.3, z - 0.6, 0.11, 0.13, 0.17), 9);
    add(egg(ax - 0.95, y - 0.02, z - 0.62, 0.1, 0.12, 0.16), 9);
    add(tube(ax, y, z, [0.9, -0.62, 0.34, 0.1, 1.0, -0.2, 0.36, 0.09, 1.0, 0.24, 0.5, 0.09]), 11);
  }
  if (n > -0.25) {
    // The open mouth, then the wave of the lower lip along the foot of it.
    carve(egg(x, v + 0.62, n - 0.2, 0.86, 0.32, 0.3), 0.05, 12);
    melt(egg(x, v + 1.02, n - 0.18, 0.92, 0.2, 0.2), 0.06, 0);
    add(tube(ax, v, n, typebeastRLip), 11);
    // Brow, cheeks, muzzle.
    melt(egg(ax - 0.5, v - 0.44, n - 0.08, 0.46, 0.4, 0.32), 0.08, 0);
    melt(tube(ax, v, n, [0.2, -0.12, 0.5, 0.26, 0.56, -0.12, 0.36, 0.19, 0.86, -0.2, 0.1, 0.14, 0.96, -0.28, -0.05, 0.1]), 0.08, 1);
    if (v > 0 && n > 0) {
      // Eyes, bulging out of looped lids.
      for (const [c, d, h, R] of [[0, 0.68, 0.38, 0.18], [0.57, 0.36, 0.36, 0.2]]) {
        const p = ax - c, q = v - d, r = disc(p, q - 0.1, R + 0.05, R + 0.12);
        add(smax(r, n - h + 0.03, 0.05), 3);
        add(hypot(r, n - h) - 0.07, 2);
        add(ball(p, q + 0.02, n - h - 0.08, R), 4);
        const i = hypot(p + 0.02, q + 0.03 - 0.25 * (n - h - 0.26));
        if (n > h + 0.1) { paint(i - R * 0.72, 5); paint(i - R * 0.42, 6); }
      }
    }
    // Teeth: small ones behind the tongue, two fangs, and two more pairs out to the corners.
    if (v < -0.1) {
      add(egg(every(x, 4, 0.13), v + 0.44, n - 0.54, 0.065, 0.09, 0.08), 9);
      add(limb(ax, v, n, 0.44, -0.36, 0.52, 0.45, -0.6, 0.6, 0.13, 0.065), 9);
      add(limb(ax, v, n, 0.67, -0.42, 0.34, 0.66, -0.64, 0.42, 0.12, 0.085), 9);
      add(egg(ax - 0.65, v + 0.87, n - 0.36, 0.115, 0.13, 0.12), 10);
      // Tongue: broad, bent down at both ends.
      add(smax(rect(x, v + 0.59 + 0.7 * x * x, 0.45, 0.18, 0.14), abs(n - 0.62 + 0.35 * x * x - 0.2 * (v + 0.6)) - 0.1, 0.1), 8);
    }
    if (ax < 0.8) {
      melt(limb(x, v, n, 0, 0.4, 0.42, 0, 0.04, 0.7, 0.17, 0.27), 0.08, 1);
      melt(egg(ax - 0.21, v + 0.16, n - 0.66, 0.29, 0.25, 0.3), 0.05, 1);
      carve(limb(x, v, n, 0, -0.08, 1.0, 0, -0.42, 0.9, 0.022), 0.04, 1);
      if (dist() < 0.04 && material() === 1 && v < -0.05) swell(-0.035 * smooth(0.035, 0.015, min(hypot(ax - 0.24, v + 0.14), hypot(ax - 0.34, v + 0.2), hypot(ax - 0.21, v + 0.24))));
      const o = v - 0.08, m = n - 0.98;
      add(smax(egg(x, o, m, 0.33, 0.23, 0.18), ax * 0.5 - o - 0.24, 0.06), 7);
      carve(egg(ax - 0.13, o + 0.05, m - 0.15, 0.065, 0.05, 0.07), 0.02, 7);
    }
  }
  return max(dist(), -z);
}, { step: 0.62, defaults: { nose: '#1b191d', mouth: '#1c1418', eye: '#f1efec', tooth: '#f1eee6', pupil: '#1b191d' } });

// --- Grimey as Fuck: Grimblank (Topre) --------------------------------------------------------------------------------
// The knotted head pressed into an ordinary keycap: two square frames with a ball in the corner of each, a small
// slotted nose, and below them a pair of pouches full of teeth hung over the front edge, with the skin in slack folds
// down to an arch of fur.

// A loop hung over the front edge: half width, length and thickness.
const grimblankTLoop = (a, len, r, lift) => {
  const p = [];
  for (let i = 0; i <= 10; i++) {
    const t = -0.45 + (i / 10) * (PI + 0.9), d = 0.2 + len * sin(t), k = max(0, d - 0.42);
    p.push(0.51 + a * cos(t), -0.12 - min(d, 0.42) - 0.42 * k - 0.1 * min(1, k * 4), 1.0 + lift - 0.05 * min(1, max(0, d / 0.42)) - 0.9 * k, r * (0.7 + 0.3 * sin(t)));
  }
  return p;
};
const grimblankTPouch = grimblankTLoop(0.34, 0.56, 0.14, 0), grimblankTInner = grimblankTLoop(0.2, 0.4, 0.07, 0.03);

model('70ec13d0', 'Grimey as Fuck', 'Grimblank (Topre)', 'body coil eye nose crest pouch gum tooth mouth fold band fur ear', { coil: 'body', nose: 'body', crest: 'nose', pouch: 'body', gum: 'coil', tooth: 'eye', fold: 'body', band: 'fold', fur: 'body', ear: 'fur' }, (x, y, z) => {
  const ax = abs(x), t = z - 1.0 - 0.1 * y;
  begin();
  const b = smax(smax(cap(x, y, z, 0.8, 0.07, 0, 1.3), t, 0.1), (-1 - y + 0.44 * z) * 0.92, 0.08);
  if (b > 0.6) return b - 0.42;
  add(b, y < -0.3 && z > 0.5 && ax < 0.8 ? 9 : z > 0.72 - 0.1 * y ? 0 : 11);
  if (material() === 11 && b < 0.06) swell(0.026 * grimaceRFur(x, y, z, 4));
  // Side coil under the frame.
  if (ax > 0.6) {
    const e = disc(y + 0.12, z - 0.56, 0.3, 0.2), g = ax - 1.0 + 0.2 * z;
    add(hypot(e, g) - 0.07, 12);
    paint(max(e, 0.6 - ax), 9);
  }
  if (y < -0.4 && b < 0.2 && z < 1.0) {
    // Folds down the front, over an arch of fur.
    const s = z + 0.62 * ax - 0.3 * ax * ax, k = cos(s * 44 + 1), e = 0.52 - 0.12 * ax;
    if (s > e) add(smax(smax(max(ax - 0.96 + 0.16 * z, e - s), b - 0.05 - 0.028 * k, 0.03), z - 0.94, 0.03), s < e + 0.17 ? 10 : 9);
  }
  if (z > 0.5) {
    if (t > -0.4) {
      // Frames, with ribs inside and the ball at the near inner corner.
      const r = rect(ax - 0.47, y - 0.29, 0.27, 0.42, 0.12), q = rect(ax - 0.43, y - 0.27, 0.165, 0.32, 0.09);
      add(smax(r, abs(t - 0.02) - 0.1, 0.06), 0);
      carve(max(q, 0.0 - t), 0.02, 1);
      add(smax(q, t - 0.02 - 0.035 * cos(hypot((ax - 0.36) * 0.9, y - 0.04) * 52), 0.02), 1);
      add(ball(ax - 0.37, y - 0.09, t - 0.08, 0.135), 2);
      // Nose: a slotted plate, with a knob behind it and a blunt tip in front.
      add(smax(rect(x, y - 0.4, 0.165, 0.28, 0.07), abs(t - 0.04) - 0.1, 0.05), 3);
      add(egg(ax - 0.08, y - 0.76, t - 0.04, 0.1, 0.08, 0.09), 4);
      add(smax(rect(x, y - 0.1, 0.1, 0.1, 0.05), abs(t - 0.08) - 0.08, 0.04), 3);
      add(tube(ax, y, t, [0.15, 0.2, 0.08, 0.06, 0.18, 0.02, 0.06, 0.05, 0.13, -0.08, 0.04, 0.03]), 3);
      sink(egg(ax - 0.062, y - 0.42, 0, 0.026, 0.11, 1), 0.07, 8, 0.01);
      // Throat with a curl of tongue.
      carve(max(disc(x, y + 0.2, 0.21, 0.2), -0.08 - t), 0.03, 8);
      add(tube(ax, y, t, [0, -0.28, 0.0, 0.05, 0.07, -0.24, 0.0, 0.045, 0.09, -0.14, 0.0, 0.03]), 6);
    }
    if (y < 0) {
      // Pouches over the front edge.
      carve(egg(ax - 0.5, y + 0.44, z - 1.0, 0.24, 0.26, 0.16), 0.03, 8);
      add(egg(ax - 0.5, y + 0.54, z - 0.84, 0.24, 0.2, 0.12), 6);
      add(tube(ax, y, z, grimblankTPouch), 5);
      add(tube(ax, y, z, grimblankTInner), 5);
      add(egg(ax - 0.42, y + 0.32, z - 1.05, 0.09, 0.13, 0.1), 7);
      add(egg(ax - 0.57, y + 0.36, z - 1.03, 0.085, 0.13, 0.1), 7);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#efebe2', mouth: '#1a171c' } });

// --- Grimey as Fuck: Gafkanbe -----------------------------------------------------------------------------------------
// A fat little owl that fills the key: big round eyes set wide apart, a small hooked beak between them, scaly breast
// and loops of gut below, one fist held up with a finger raised and the other clenched beside it.

const gafkanbeArm = [0.82, -0.84, 0.16, 0.13, 0.82, -0.56, 0.27, 0.15, 0.68, -0.32, 0.4, 0.15];
const gafkanbeGuts = [
  [0.08, -0.62, 0.3, 0.055, 0.04, -0.74, 0.32, 0.055, 0.12, -0.84, 0.31, 0.055, 0.05, -0.95, 0.29, 0.055, 0.1, -1.06, 0.25, 0.05],
  [0.24, -0.6, 0.29, 0.055, 0.3, -0.72, 0.29, 0.055, 0.22, -0.82, 0.3, 0.055, 0.31, -0.93, 0.27, 0.055, 0.24, -1.05, 0.24, 0.05],
  [0.42, -0.62, 0.26, 0.055, 0.5, -0.7, 0.25, 0.055, 0.41, -0.8, 0.27, 0.055, 0.5, -0.9, 0.24, 0.055, 0.44, -1.02, 0.22, 0.05],
];

model('244be074', 'Grimey as Fuck', 'Gafkanbe', 'body socket eye beak hand chest gut feather', { socket: 'body', eye: 'socket', beak: 'body', hand: 'body', chest: 'body', gut: 'chest', feather: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.14, 1.1, 0.16, 0.18);
  if (b > 0.7) return b - 0.55;
  add(b, 0);
  // Feathers in layers down the sides, ending in a point at each back corner.
  if (b < 0.1 && ax > 0.7 && z > 0.08) { const f = (z * 0.8 - y * 0.35) * 4.6, k = f - floor(f); swell(0.06 * (1 - k) - 0.02 + 0.02 * sin(y * 17 + 3 * floor(f))); paint(-1, 7); }
  add(limb(ax, y, z, 0.7, 0.6, 0.86, 0.98, 0.82, 0.98, 0.2, 0.03), 7);
  if (n > -0.2) {
    // The breast behind the hands.
    melt(egg(x, v + 0.62, n - 0.04, 0.66, 0.6, 0.26), 0.08, 0);
    if (v < 0 && ax < 0.6) {
      for (const [c, d, r, h] of [[0.2, -0.4, 0.15, 0.27], [0, -0.5, 0.16, 0.31], [0.32, -0.52, 0.13, 0.26], [0, -0.33, 0.14, 0.3]]) add(smax(disc(ax - c, v - d, r, r * 1.05), abs(n - h + 0.12 * (v - d)) - 0.05, 0.04), 5);
      for (const g of gafkanbeGuts) add(tube(ax, v, n, g), 6);
    }
    // Head: one smooth round overhanging everything below it.
    melt(smax(egg(x, v - 0.42, n - 0.08, 0.94, 0.66, 0.46), -0.28 - v + 0.35 * x * x, 0.1), 0.04, 0);
    // Eyes: a deep round cup with a flat disc at the bottom.
    const r = hypot(ax - 0.52, v - 0.4), h = 0.46 - 0.34 * (ax - 0.4);
    add(hypot(r - 0.285, n - h + 0.02) - 0.05, 0);
    carve(max(r - 0.25, h - 0.16 - n), 0.02, 1);
    add(smax(r - 0.165, abs(n - h + 0.1) - 0.05, 0.03), 2);
    // Beak.
    add(smax(egg(x, v - 0.37, n - 0.58, 0.15, 0.19, 0.14), ax * 0.8 - (v - 0.17), 0.05), 3);
    carve(limb(x, v, n, 0, 0.5, 0.7, 0, 0.3, 0.72, 0.012), 0.02, 3);
    // Hands.
    add(tube(ax, v, n, gafkanbeArm), 4);
    if (x < 0) {
      add(egg(ax - 0.56, v + 0.2, n - 0.46, 0.2, 0.17, 0.16), 4);
      add(limb(ax, v, n, 0.66, -0.12, 0.5, 0.68, 0.22, 0.6, 0.095, 0.075), 4);
      for (const [c, d] of [[0.52, -0.09], [0.39, -0.14], [0.36, -0.26]]) add(ball(ax - c, v - d, n - 0.54, 0.09), 4);
      add(limb(ax, v, n, 0.7, -0.26, 0.54, 0.46, -0.28, 0.6, 0.075, 0.06), 4);
    } else {
      add(egg(ax - 0.56, v + 0.22, n - 0.44, 0.2, 0.18, 0.16), 4);
      for (const [c, d] of [[0.68, -0.05], [0.54, -0.04], [0.41, -0.1], [0.34, -0.22]]) add(limb(ax, v, n, c, d, 0.5, c - 0.02, d - 0.14, 0.58, 0.08, 0.075), 4);
      add(limb(ax, v, n, 0.7, -0.24, 0.52, 0.48, -0.32, 0.6, 0.075, 0.06), 4);
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Grimey as Fuck: GAF x Nightcaps: Smegface ------------------------------------------------------------------------
// A bald, crying face swelling out of the top of a soft key: heavy lids over slits of eyes, a flat nose, a mouth pulled
// wide open and down at both ends, and a run of drool from one corner of it.

const smegfaceC = cos(0.5), smegfaceS = sin(0.5);
const smegfaceMouth = [0, -0.3, 0.12, -0.26, 0.27, -0.28, 0.37, -0.4, 0.38, -0.54, 0.31, -0.56, 0.16, -0.48, 0, -0.47];

model('c5faf731', 'Grimey as Fuck', 'GAF x Nightcaps - Smegface', 'body shell socket eye mouth lip drool', { shell: 'body', socket: 'body', lip: 'body', mouth: 'body', drool: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.55, v = y * smegfaceC + Z * smegfaceS, n = Z * smegfaceC - y * smegfaceS;
  begin();
  add(cap(x, y, z, 0.74, 0.22, 0, 1.0), 1);
  if (dist() > 0.75) return dist() - 0.62;
  // The face: a smooth dome, higher at the brow.
  const q = (x / 0.86) ** 4 + (abs(v - 0.02) / 0.9) ** 4;
  if (n > -0.3) melt(smax((q ** 0.25 - 1) * 0.8, n - 0.62 + 0.24 * (x * x + v * v), 0.24), 0.06, 0);
  // Its color runs down over the shoulders and stops in a soft curve, lowest in the middle of each side.
  if (dist() < 0.1) paint(-1, z > 0.42 + 0.24 * smooth(-0.75, -0.3, y) + 0.2 * min(x * x, y * y) ? 0 : 1);
  if (n > 0.2) {
    // Sockets under two round lids that meet the bridge of the nose.
    const u = ax - 0.39, w = v - 0.28, r = disc(u, w, 0.27, 0.24);
    carve(egg(u, w + 0.02, n - 0.82, 0.24, 0.2, 0.14), 0.06, 2);
    melt(egg(u, w - 0.02, n - 0.62, 0.2, 0.16, 0.12), 0.04, 0);
    melt(max(hypot(r, n - 0.71 + 0.18 * ax) - 0.045, -w - 0.06), 0.04, 0);
    melt(tube(ax, v, n, [0.16, 0.12, 0.7, 0.03, 0.36, 0.08, 0.72, 0.045, 0.62, 0.16, 0.56, 0.03]), 0.03, 0);
    sink(line(ax, v, 0.2, 0.17, 0.56, 0.19, 0.02), 0.04, 2, 0.01);
    paint(max(disc(u + 0.02, v - 0.18, 0.075, 0.07), 0.5 - n), 3);
    // Nose.
    melt(limb(x, v, n, 0, 0.32, 0.7, 0, 0.0, 0.84, 0.07, 0.1), 0.07, 0);
    melt(egg(ax - 0.11, v + 0.04, n - 0.78, 0.09, 0.07, 0.09), 0.03, 0);
    // Cheeks and the open mouth in its thick lip.
    melt(tube(ax, v, n, [0.2, -0.04, 0.74, 0.04, 0.42, -0.2, 0.68, 0.05, 0.52, -0.46, 0.54, 0.04]), 0.06, 0);
    const m = poly(ax, v, smegfaceMouth) - 0.02;
    melt(hypot(m - 0.03, n - 0.72 + 0.35 * ax * ax + 0.25 * max(0, -v - 0.3)) - 0.062, 0.05, 5);
    carve(max(m, 0.5 - n), 0.02, 4);
    add(smax(m + 0.03, n - 0.55 + 0.35 * ax * ax, 0.03), 4);
    // Drool, and one drip down the temple on the other side.
    add(tube(x, v, n, [-0.38, -0.54, 0.62, 0.055, -0.39, -0.7, 0.53, 0.05, -0.32, -0.86, 0.45, 0.06]), 6);
    add(tube(x, v, n, [0.62, 0.62, 0.44, 0.03, 0.74, 0.48, 0.46, 0.05, 0.8, 0.22, 0.46, 0.055, 0.79, 0.0, 0.46, 0.065]), 6);
    sink(line(x, v, -0.16, 0.6, -0.12, 0.86, 0.012), 0.03, 0, 0.01);
  }
  return dist();
}, { name: 'GAF x Nightcaps: Smegface', step: 0.65, defaults: { eye: '#17151a' } });

// --- Bogan Caps: Bangeroo -----------------------------------------------------------------------
// An old bulldog, scarred over one shut eye: hanging jowls, a muzzle that pushes out at you,
// and a plain key behind it with its top corners pulled up like ears.

model('4c557e15', 'Bogan Caps', 'Bangeroo', 'body eye nose scar socket', { nose: 'body', scar: 'body', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, V = y * C + Z * S, v = V - 0.14, n = Z * C - y * S;
  begin();
  // The key, hollowed between its corners.
  const ear = 0.2 * smooth(0.4, 0.95, ax) * smooth(0.2, 0.85, y);
  add(wedge(x, y, z - ear, 0.92, 0.05, 1.06, 0.22, 0.08), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.2) {
    // Forehead, then a heavy fold right round the open eye and two across the shut one.
    melt(egg(x, v - 0.36, n - 0.14, 0.84, 0.27, 0.26), 0.1, 0);
    if (x < 0.05) {
      melt(tube(x, v, n, [-0.16, 0.34, 0.38, 0.1, -0.36, 0.48, 0.38, 0.12, -0.64, 0.46, 0.34, 0.12, -0.9, 0.28, 0.22, 0.08, -0.9, 0.02, 0.2, 0.08, -0.64, -0.06, 0.34, 0.09, -0.3, 0.06, 0.38, 0.05]), 0.05, 0);
      carve(egg(x + 0.54, v - 0.2 + 0.2 * (x + 0.54), n - 0.44, 0.27, 0.13, 0.12), 0.05, 4);
      add(ball(x + 0.55, v - 0.22, n - 0.36, 0.145), 1);
    } else {
      melt(limb(x, v, n, 0.24, 0.36, 0.38, 0.78, 0.3, 0.28, 0.17, 0.18), 0.06, 0);
      melt(limb(x, v, n, 0.36, 0, 0.36, 0.84, 0.0, 0.26, 0.11, 0.12), 0.05, 0);
      carve(line(x, v, 0.28, 0.15, 0.96, 0.12, 0.02) + max(0, 0.24 - n), 0.05, 4);
    }
    // Wrinkles fan out between the brows.
    if (ax < 0.34 && v > 0.2 && v < 0.72) carve(max(abs(abs(ax - 0.13 * (0.6 + v)) - 0.07) - 0.008, 0.26 - v, v - 0.62, 0.32 - n), 0.05, 0);
    // Jowls hang to the edge of the key, folds of neck below them.
    melt(egg(ax - 0.34, v + 1.02, n - 0.18, 0.34, 0.17, 0.2), 0.08, 0);
    melt(egg(ax - 0.62, v + 0.36, n - 0.08, 0.44, 0.52, 0.34), 0.03, 0);
    carve(tube(ax, v, n, [0.36, -0.88, 0.36, 0.02, 0.68, -0.92, 0.27, 0.025, 1.0, -0.74, 0.16, 0.02]), 0.09, 0);
    // Muzzle: bridge, two flews and a lip under them.
    melt(limb(x, v, n, 0, 0.16, 0.36, 0, -0.1, 0.68, 0.15, 0.16), 0.08, 0);
    melt(egg(x, v + 0.76, n - 0.36, 0.34, 0.14, 0.24), 0.03, 0);
    melt(egg(x, v + 0.34, n - 0.46, 0.45, 0.37, 0.32), 0.03, 0);
    melt(egg(ax - 0.2, v + 0.42, n - 0.68, 0.22, 0.27, 0.25), 0.02, 0);
    add(egg(x, v + 0.1, n - 0.84, 0.2, 0.14, 0.13), 2);
    // The scar, cut across brow and cheek.
    if (x > 0.1) { sink(line(x, v, 0.22, 0.58, 0.43, 0.3, 0.035), 0.03, 3, 0.02); sink(line(x, v, 0.55, 0.02, 0.78, -0.3, 0.038), 0.03, 3, 0.02); }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#dff0e4' } });

// --- Bogan Caps: Reflux -------------------------------------------------------------------------
// Something furry has swallowed a switch: a tiny scowling face stretched over a mouth as wide as the
// key, the switch stuck in its throat and a lumpy tongue hanging over the lip.

const refluxMouth = [-0.1, 0.4, 0.44, 0.4, 0.58, 0.1, 0.78, -0.3, 0.84, -0.74, -0.1, -0.74];
const refluxFace = [-0.1, 0.9, 0.5, 0.88, 0.74, 1.0, 0.8, 0.7, 0.86, 0.2, 1.0, -0.6, 1.02, -1, -0.1, -1];
const refluxTeeth = [-0.47, 0.34, 0.08, 0.1, -0.6, 0.06, 0.08, 0.11, -0.72, -0.27, 0.11, 0.14, -0.66, -0.6, 0.13, 0.12, -0.42, -0.66, 0.09, 0.11, -0.24, -0.7, 0.07, 0.09,
  0.47, 0.42, 0.08, 0.08, 0.53, 0.28, 0.07, 0.09, 0.63, 0.04, 0.09, 0.09, 0.72, -0.12, 0.08, 0.11, 0.72, -0.42, 0.09, 0.09, 0.62, -0.58, 0.08, 0.09];
model('9dec653e', 'Bogan Caps', 'Reflux', 'body fur eye nose gum tooth housing stem tongue spot', { fur: 'body', nose: 'body', stem: 'housing', spot: 'tongue' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.06, 1.2, 0.3, 0.06), 1);
  if (dist() > 0.6) return dist() - 0.45;
  if (dist() < 0.08) swell(0.1 * (noise(x * 7, y * 7, z * 4, 3) - 0.45));
  if (n > -0.1) {
    // The skin, in folds that run from the brow down round the mouth.
    const face = poly(ax, v, refluxFace), m = poly(ax, v, refluxMouth);
    add(slab(face, n, -0.1, 0.42 + 0.05 * sin(m * 34) * smooth(0.02, 0.1, m), 0.1), 0);
    melt(max(hypot(m - 0.05, n - 0.44) - 0.055, -0.85 - v), 0.05, 0);
    if (m < 0.2) {
      carve(max(m, 0.02 - n), 0.04, 4);
      // Swollen gums in the lower corners.
      add(max(hypot((m + 0.13) * 0.7, n - 0.34) - 0.1, v + 0.1), 4);
      // The switch: housing, plate and the cross of its stem.
      add(box(x, v - 0.02, n - 0.2, 0.47 - 0.1 * v, 0.4, 0.2, 0.04), 6);
      if (v < 0.42) {
        carve(box(x, v - 0.14, n - 0.42, 0.38, 0.24, 0.05, 0.02), 0.02, 6);
        add(box(x, v - 0.14, n - 0.42, 0.32, 0.19, 0.08, 0.03), 7);
        add(min(box(x, v - 0.21, n - 0.5, 0.15, 0.05, 0.07, 0.02), box(x, v - 0.12, n - 0.5, 0.055, 0.12, 0.07, 0.02)), 7);
      }
    }
    // Lumps of a face squeezed in above it.
    if (v > 0.3) {
      melt(limb(ax, v, n, 0.12, 0.72, 0.44, 0.56, 0.84, 0.36, 0.07, 0.09), 0.06, 0);
      melt(egg(ax - 0.22, v - 0.55, n - 0.44, 0.17, 0.07, 0.1), 0.05, 0);
      melt(egg(x, v - 0.6, n - 0.47, 0.14, 0.12, 0.13), 0.04, 3);
      add(egg(ax - 0.3, v - 0.68 - 0.15 * (ax - 0.3), n - 0.44, 0.12, 0.05, 0.08), 2);
    }
    // Knobbly teeth, no two alike.
    for (let i = 0; i < 48; i += 4) add(egg(x - refluxTeeth[i], v - refluxTeeth[i + 1], n - 0.44, refluxTeeth[i + 2], refluxTeeth[i + 3], 0.13), 5);
    // Tongue: four lobes, the lower two over the lip.
    if (v < 0) {
      const tx = abs(x - 0.13);
      melt(egg(tx - 0.17, v + 0.42, n - 0.42, 0.19, 0.16, 0.16), 0.02, 8);
      melt(egg(tx - 0.13, v + 0.74, n - 0.52, 0.18, 0.2, 0.14), 0.06, 8);
      melt(egg(x - 0.13, v + 0.58, n - 0.46, 0.2, 0.22, 0.14), 0.06, 8);
      if (material() === 8) paint(min(disc(tx - 0.22, v + 0.4, 0.045, 0.045), disc(tx - 0.15, v + 0.76, 0.045, 0.045)), 9);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8e4d0', gum: '#dc98a8', tooth: '#ece8c8', housing: '#1c1c20', tongue: '#dc7888' } });

// --- Bogan Caps: Moonblank ----------------------------------------------------------------------
// A blank with its front corner torn open: the top stays on as a lid, and under it teeth run round
// two sides, inside a lip that has gone slack.

const moonblankUpper = [-1.42, 0.14, 0.22, -1.14, 0.12, 0.13, -0.87, 0.14, 0.19, -0.6, 0.13, 0.2, -0.36, 0.11, 0.14, 0.2, 0.11, 0.13, 0.78, 0.13, 0.14, 1.1, 0.15, 0.19];
const moonblankLower = [-1.5, 0.14, 0.2, -1.16, 0.15, 0.17, -0.87, 0.09, 0.1, -0.6, 0.12, 0.19, 0.3, 0.14, 0.15, 0.6, 0.14, 0.12, 0.94, 0.16, 0.2, 1.24, 0.1, 0.14];
const moonblankLip = [0.64, 0.68, 0.98, 0.06, 0.84, 0.72, 0.62, 0.08, 1.02, 0.66, 0.36, 0.09, 1.12, 0.24, 0.44, 0.085, 1.08, -0.2, 0.2, 0.09, 1.12, -0.62, 0.3, 0.085, 1.1, -0.96, 0.14, 0.09,
  0.88, -1.12, 0.1, 0.09, 0.5, -1.1, 0.16, 0.09, 0.14, -1.12, 0.36, 0.085, -0.28, -1.1, 0.16, 0.09, -0.64, -1.12, 0.3, 0.085, -1.0, -1.06, 0.46, 0.09, -0.96, -0.86, 0.72, 0.075, -0.68, -0.68, 0.98, 0.06];
/** One tooth on whichever of the two sides t falls: t runs along the front to the corner, then back along the right. */
const moonblankTooth = (x, y, z, t, h, w, a, b) => (t < 0 ? egg(x - w - t, y + w - 0.02, z - h, a, 0.12, b) : egg(x - w + 0.02, y + w - t, z - h, 0.12, a, b));
model('3fdb81a0', 'Bogan Caps', 'Moonblank', 'body tooth flesh gum under corner', { gum: 'flesh', corner: 'tooth', under: 'body' }, (x, y, z) => {
  begin();
  const w = 1 - 0.4 * clamp(z / 1.12);
  add(cap(x, y, z, 0.6, 0.03, 0.02, 1.12), 0);
  if (dist() > 0.45) return dist() - 0.35;
  // Everything between the lid and the lip is gone, down to a core of stringy flesh.
  const q = max(x, -y) - w;
  if (z < 0.2 && q > 0 && y < 0.6 && x > -0.9 && dist() < 0.08) { paint(z - 0.2, 4); if (material() === 4) swell(0.05 * sin((x + y) * 26 + 3 * noise(x * 4, y * 4, z * 6, 2))); }
  carve(max(-0.34 + 0.26 * smooth(0.75, 0.2, z) - q, -0.86 * w - x, y - 0.84 * w, z - 0.98, 0.16 - z), 0.04, 2);
  if (material() === 2) {
    if (z < 0.24 && q > -0.1) paint(-1, 3);
    else if (dist() < 0.06) swell(0.035 * sin((x + y) * 24 + 5 * noise(x * 3, y * 3, z * 3, 5)));
  }
  // The lid droops a little over the teeth.
  melt(max(rect(x, y, 0.65, 0.65, 0.12), abs(z - 1.05 + 0.09 * smooth(0.35, 0.8, max(x, -y) * 0.6 + (x - y) * 0.25)) - 0.06), 0.05, 0);
  if (q > -0.45) {
    for (let i = 0; i < 24; i += 3) if (moonblankUpper[i] < 0 ? y < -0.3 : x > 0.3) add(moonblankTooth(x, y, z, moonblankUpper[i], 0.9 - moonblankUpper[i + 2] * 0.7, 0.74, moonblankUpper[i + 1], moonblankUpper[i + 2]), 1);
    for (let i = 0; i < 24; i += 3) if (moonblankLower[i] < 0 ? y < -0.3 : x > 0.3) add(moonblankTooth(x, y, z, moonblankLower[i], 0.2 + moonblankLower[i + 2] * 0.5, 0.99, moonblankLower[i + 1], moonblankLower[i + 2]), 1);
    add(egg(x + 0.9, y + 0.92, z - 0.44, 0.13, 0.15, 0.26), 3);
    // The long tooth at the corner, a hooked one next to it, and a stump standing below.
    add(tube(x, y, z, [0.58, -0.7, 0.88, 0.13, 0.72, -0.86, 0.68, 0.13, 0.82, -0.96, 0.36, 0.045]), 1);
    add(tube(x, y, z, [0.72, -0.3, 0.78, 0.12, 0.9, -0.32, 0.62, 0.08, 0.95, -0.44, 0.52, 0.04]), 1);
    add(egg(x - 0.62, y + 1.0, z - 0.3, 0.16, 0.13, 0.17), 5);
    if (q > -0.2) melt(tube(x, y, z, moonblankLip), 0.05, 0);
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#ecdfd2', flesh: '#b83a44' } });

// --- Bogan Caps: Big Boy ------------------------------------------------------------------------
// A very large fellow on hands and knees, seen from above: a back as broad as the key, sleeves at
// the front corners, a bony face between them, and a roll of belly out between shirt and trousers.

model('e23e32d8', 'Bogan Caps', 'Big Boy', 'body skin head trousers foot socket', { skin: 'body', head: 'body', trousers: 'body', foot: 'skin', socket: 'head' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Trousers and the shoes tucked under behind.
  add(box(x, y - 0.38, z - 0.34, 0.9, 0.58, 0.36, 0.12), 3);
  if (dist() > 1.25) return dist() - 1;
  if (y > 0.8) { carve(egg(ax - 0.42, y - 1.0, z - 0.26, 0.27, 0.1, 0.3), 0.03, 3); add(egg(ax - 0.42, y - 0.9, z - 0.24, 0.17, 0.1, 0.22), 4); }
  // The roll: right across the back, then forward and down along the sides.
  add(tube(ax, y, z, [0, 0.88, 0.86, 0.17, 0.5, 0.9, 0.9, 0.2, 0.84, 0.72, 0.88, 0.18, 0.92, 0.36, 0.68, 0.15, 0.95, 0.04, 0.44, 0.08]), 1);
  // The shirt, stretched over it.
  const back = z - 0.6 - 0.2 * y;
  add(box(x, y - 0.02, back, 0.77 - 0.05 * y, 0.76, 0.44, 0.24), 0);
  melt(egg(x, y + 0.1, back - 0.2, 0.68, 0.62, 0.34), 0.14, 0);
  melt(egg(ax - 0.5, y - 0.52, z - 1.02, 0.26, 0.24, 0.22), 0.1, 0);
  // Creases pull from the armpits up over the back.
  if (y < 0.2 && z > 0.6 && dist() < 0.1) carve(line(ax, y, 0.62, -0.42, 0.46, 0.02, 0.0) + abs(dist()) * 0.5, 0.05, 0);
  // Arms: sleeve, forearm, and a fist closed round the shoe.
  add(limb(ax, y, z, 0.86, -0.5, 0.24, 1.02, 0.5, 0.2, 0.2, 0.13), 1);
  add(egg(ax - 1.02, y - 0.68, z - 0.24, 0.15, 0.2, 0.18), 1);
  if (material() === 1 && y > 0.6 && z < 0.42) swell(-0.02 * smooth(0.4, 1, abs(sin(y * 19))));
  add(egg(ax - 0.64, y + 0.62, z - 0.36, 0.42, 0.44, 0.46), 0);
  if (y < -0.2) {
    // The face hangs forward from the collar.
    const Z = z - 0.56, t = Z * 0.62 + (y + 0.84) * 0.78, u = (y + 0.84) * 0.62 - Z * 0.78;
    if (ax < 0.7) {
      melt(egg(x, y + 0.68, z - 0.78, 0.32, 0.24, 0.13), 0.08, 2);
      add(box(x, u - 0.04, t - 0.02, 0.38 + 0.08 * t, 0.2, 0.32, 0.06), 2);
      const jag = 0.05 * abs(((x * 5.5 + 20) % 1) - 0.5);
      carve(max(disc(ax - 0.13, t - 0.0, 0.075, 0.12), u + 0.04), 0.02, 5);
      carve(max(abs(x) - 0.3, t + 0.2 - 2 * jag, u + 0.02), 0.02, 5);
      // Jaw and beard trail to the edge of the key.
      add(egg(x, y + 1.0, z - 0.2, 0.27, 0.14 + 0.02 * sin(x * 42), 0.26), 2);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Bogan Caps: BrainRot -----------------------------------------------------------------------
// A rodent worn down to a keycap: two long slots for eyes, nostrils and a split lip over a ribbed
// moustache, a curled mouthful of triangles on each side, and the brain showing at the back.

const brainrotMouth = [0.72, 0.46, 0.58, 0.68, 0.36, 0.72, 0.14, 0.58, -0.1, 0.38, -0.5, 0.24, -0.9, 0.16, -0.92, 0.05, 0.3, 0.08, 0.62, 0.2];
model('312cfcff', 'Bogan Caps', 'BrainRot', 'body slot nostril lip tooth rib brain gap', { lip: 'body', tooth: 'lip', nostril: 'slot', gap: 'tooth' }, (x, y, z) => {
  const ax = abs(x), w = 0.56 + 0.44 * (1 - clamp(z / 1.06)) ** 1.35;
  begin();
  add(smax(max(rect(x, y, w, w, 0.07) * 0.86, z - 1.06), -z, 0.03), 0);
  if (dist() > 0.5) return dist() * 0.9 - 0.2;
  // Brain, two halves of it, bulging from a window in the back.
  if (y > 0.3) {
    add(max(box(ax - 0.27, y - 0.52 - 0.46 * (1 - z), z - 0.52, 0.25, 0.16, 0.44, 0.12), -z), 6);
    if (material() === 6 && dist() < 0.08) swell(0.06 * sin(z * 14 + ax * 16 + 6 * noise(x * 3, y * 3, z * 3, 8)));
  }
  // Slots from the back of the head to the end of the nose.
  if (z > 0.3 && y < 0.6) {
    sink(max(abs(ax - 0.37 - 0.07 * (1 - z)) - 0.085, y - 0.36, 0.5 - z, ax - 0.55 - 0.3 * (1.06 - z)), 0.09, 1, 0.04);
    if (z > 0.85) { sink(disc(ax - 0.095 + 0.22 * (y + 0.24), y + 0.24, 0.05, 0.095), 0.05, 2, 0.02); }
    if (y < -0.3) sink(max(ax - 0.012 - 0.09 * smooth(0.6, 0.36, z), 0.3 - z), 0.07, 0, 0.03);
  }
  // Moustache under an arched lip.
  if (y < -0.4 && z < 0.6) {
    const arch = z - 0.4 + 0.42 * ax * ax;
    if (dist() < 0.15) {
      carve(max(arch, ax - 0.86, -0.12 - dist()), 0.03, 5);
      if (material() === 5 && z > 0.05) swell(0.02 + 0.045 * sin(x * 30 + 6 * x * x * (x > 0 ? 1 : -1)));
    }
    raise(max(abs(arch - 0.03) - 0.05, ax - 0.95), 0.07, 0, 0.05);
  }
  // The mouths on the sides: a rolled lip that starts as a loop at the back and thins to the front.
  if (ax > 0.5 && dist() < 0.2) {
    const m = poly(y, z, brainrotMouth);
    if (m < 0.2) {
      raise(max(abs(m - 0.03) - 0.055, y - 0.9), 0.07, 3, 0.05);
      const s = dist(), f = y * 4.2 + 20, zig = abs((f % 1) - 0.5) * 2, mid = lerp(0.11, 0.38, smooth(-0.8, 0.5, y));
      carve(max(m + 0.02, -s - 0.05), 0.02, 4);
      if (material() === 4) carve(max(abs((z - mid) / (0.1 + 0.26 * smooth(-0.9, 0.4, y)) - zig + 0.5) * 0.12 - 0.026, -s - 0.12), 0.02, 7);
    }
  }
  return dist();
}, { step: 0.6, defaults: { slot: '#141418', rib: '#2a2a34', brain: '#d88a8c' } });

// --- Bogan Caps: Brian --------------------------------------------------------------------------
// Half a face, peeled off and slapped on a blank: ragged at the edges, eyes half shut, the lip torn
// away over a mouth that fills the front.

const brianFace = [-0.8, 1.14, -0.5, 1.0, -0.1, 0.96, 0.26, 1.08, 0.32, 0.92, 0.5, 0.88, 0.6, 0.72, 0.56, 0.4, 0.66, 0.1, 0.76, -0.2, 0.86, -0.56, 1.02, -0.92,
  0.9, -0.86, 0.78, -0.5, 0.64, -0.2, 0.4, -0.08, 0.2, 0, 0, 0.07, -0.2, 0.14, -0.4, 0.22, -0.58, 0.2, -0.72, 0.1, -0.78, -0.2, -0.84, -0.5, -0.9, -0.95, -1.02, -0.95, -0.92, -0.2, -0.86, 0.5];
const brianMouth = [-0.72, 0.16, -0.4, 0.26, 0, 0.12, 0.4, -0.04, 0.66, -0.16, 0.82, -0.52, 0.94, -0.92, -0.92, -0.92, -0.84, -0.4];
const brianUpper = [-0.68, -0.32, 0.075, 0.13, 0.12, -0.52, -0.2, 0.085, 0.16, 0.06, -0.34, -0.12, 0.09, 0.16, 0, -0.13, -0.15, 0.11, 0.2, 0, 0.08, -0.17, 0.095, 0.16, 0, 0.27, -0.22, 0.09, 0.15, -0.04, 0.45, -0.31, 0.085, 0.14, -0.1, 0.61, -0.44, 0.075, 0.13, -0.16];
const brianLower = [-0.72, -0.76, 0.09, 0.1, -0.5, -0.78, 0.1, 0.09, 0.44, -0.79, 0.08, 0.09, 0.6, -0.79, 0.09, 0.09, 0.77, -0.8, 0.09, 0.09];
model('a8c1e9e3', 'Bogan Caps', 'Brian', 'body mouth gum tooth tongue lid white bag drip stump', { bag: 'body', gum: 'mouth', stump: 'tooth' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, tear = 0.11 * abs(((x * 5 + v * 4.4 + 40) % 1) - 0.5) + 0.03 * noise(x * 8, v * 8, 1, 4);
  begin();
  add(wedge(x, y, z, 0.84, 0.04, 1.28, 0.2, 0.05), 0);
  paint(max(abs(x + 0.04) - 0.9, v + 0.86, 0 - n), 1);
  if (dist() > 0.6) return dist() - 0.45;
  if (n > -0.3) {
    const m = poly(x, v, brianMouth);
    // What runs out from under the peeled edges.
    if (x > 0.4) { add(tube(x, v, n, [0.4, 0.78, 0.18, 0.08, 0.7, 0.7, 0.2, 0.09, 0.77, 0.34, 0.2, 0.09, 0.74, 0.02, 0.22, 0.08]), 8); add(limb(x, v, n, 0.86, 0.5, 0.17, 0.86, 0.16, 0.18, 0.05, 0.055), 8); }
    if (x < -0.7) add(tube(x, y, z, [-0.86, 0.3, 0.86, 0.09, -0.93, 0.2, 0.6, 0.08, -0.98, 0.16, 0.36, 0.06]), 8);
    carve(max(m, 0.02 - n), 0.03, 1);
    // The face, curling up at its torn edge.
    const e = poly(x, v, brianFace), f = e + tear;
    add(slab(f, n, 0.12, 0.42 + 0.08 * smooth(-0.12, 0, e), 0.05), 0);
    if (v > 0.05 && x < 0.6) {
      // Eyes, each in its own hollow: lid, a sliver of white, and a bag below.
      const r = x > -0.09, ex = r ? 0.17 : -0.36, ev = r ? 0.42 : 0.56, a = r ? 0.21 : 0.18, b = r ? 0.27 : 0.22, p = (x - ex) / a, q = (v - ev) / b;
      raise(abs(disc(x - ex, v - ev, a + 0.03, b + 0.03)) - 0.03, 0.03, 0, 0.03);
      carve(max(disc(x - ex, v - ev, a, b), 0.26 - n), 0.03, 0);
      const up = q - (r ? 0.12 : 0.02) + 0.12 * p, low = q + (r ? 0.18 : 0.62) - 0.2 * p * p;
      add(egg(x - ex, v - ev, n - 0.28, a * 0.93, b * 0.93, up > 0 ? 0.17 : low < 0 ? 0.16 : 0.13), up > 0 ? 5 : low < 0 ? 7 : 6);
    }
    if (m < 0.1) {
      // Gums under the torn lip, teeth hung from them, palate and uvula behind.
      add(max(egg(x, v + 0.1 + 0.28 * x + 0.4 * x * x, n - 0.2, 0.74, 0.22, 0.17), m), 2);
      melt(tube(x, v, n, [-0.36, -0.34, 0.14, 0.08, -0.02, -0.38, 0.18, 0.08, 0.34, -0.42, 0.14, 0.08]), 0.04, 1);
      add(limb(x, v, n, -0.02, -0.4, 0.2, -0.02, -0.54, 0.24, 0.06, 0.07), 1);
      for (let i = 0; i < 40; i += 5) add(box(x - brianUpper[i] + brianUpper[i + 4] * (v - brianUpper[i + 1]), v - brianUpper[i + 1], n - 0.38, brianUpper[i + 2], brianUpper[i + 3], 0.11, 0.065), 3);
      add(egg(abs(x + 0.02) - 0.19, v + 0.72, n - 0.34, 0.24, 0.17, 0.2), 4);
      for (let i = 0; i < 20; i += 4) add(egg(x - brianLower[i], v - brianLower[i + 1], n - 0.34, brianLower[i + 2], brianLower[i + 3] + 0.03, 0.12), i === 0 ? 9 : 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#6a1c28', tooth: '#ece2d0', tongue: '#c0606c', lid: '#786c68', white: '#f2eeea', drip: '#a81c30' } });

// --- Bogan Caps: Goonbag V2 ---------------------------------------------------------------------
// The bag again, in thin plastic this time: peg eyes in baggy sockets, a crooked grin of real teeth,
// and the two carry handles hanging as loops at the corners of its mouth.

const goonbag2Mouth = [-0.56, 0.06, -0.2, 0.04, 0.2, -0.08, 0.58, -0.24, 0.5, -0.5, 0.5, -0.8, 0.66, -1.1, -0.62, -1.1, -0.5, -0.8, -0.4, -0.5, -0.5, -0.24];
const goonbag2Upper = [-0.42, -0.24, 0.08, 0.12, -0.25, -0.27, 0.09, 0.15, -0.06, -0.31, 0.1, 0.18, 0.13, -0.35, 0.095, 0.17, 0.3, -0.38, 0.085, 0.14, 0.45, -0.41, 0.075, 0.12];
model('160925b4', 'Bogan Caps', 'Goonbag V2', 'body eye gum tooth throat tongue nose hole', { nose: 'body', hole: 'throat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const flare = 0.08 * smooth(0.75, 1.25, z) * smooth(0.3, 0.8, ax) * smooth(-0.1, 0.7, y);
  add(wedge(x * (1 - flare), y * (1 - flare), z - flare * 0.9, 0.8, 0.1, 1.22, 0.4, 0.1), 0);
  if (dist() > 0.45) return dist() - 0.25;
  if (dist() < 0.06) swell(0.07 * (noise(x * 3.4, y * 3.4, z * 3, 6) - 0.5));
  if (n > -0.1) {
    const m = poly(x, v, goonbag2Mouth);
    carve(max(m, 0.02 - n), 0.05, 4);
    if (z < 0.4) add(box(x, y + 0.4, z - 0.06, 0.6, 0.56, 0.06), 4);
    // Lip: one long fold, high on the left, that runs down into the handles.
    melt(tube(x, v, n, [-0.62, 0.06, 0.42, 0.09, -0.2, 0.11, 0.48, 0.08, 0.24, -0.01, 0.48, 0.08, 0.68, -0.22, 0.4, 0.08]), 0.05, 0);
    if (v < 0.2) {
      if (x < 0) {
        melt(tube(x, v, n, [-0.62, 0.04, 0.42, 0.09, -0.46, -0.32, 0.46, 0.09, -0.46, -0.62, 0.44, 0.1, -0.72, -0.84, 0.36, 0.1, -0.94, -0.78, 0.28, 0.08]), 0.04, 0);
        carve(max(disc(x + 0.74, v + 0.46, 0.15, 0.22), 0.16 - n), 0.04, 7);
      } else {
        melt(tube(x, v, n, [0.68, -0.22, 0.4, 0.08, 0.56, -0.46, 0.44, 0.085, 0.56, -0.74, 0.42, 0.09, 0.78, -0.94, 0.34, 0.1, 1.0, -0.82, 0.24, 0.08]), 0.04, 0);
        carve(max(disc(x - 0.82, v + 0.6, 0.14, 0.17), 0.12 - n), 0.04, 7);
      }
    }
    if (m < 0.12) {
      // Gum and upper teeth, set on the slant.
      add(max(egg(x, v + 0.1 + 0.32 * x, n - 0.3, 0.56, 0.2 - 0.08 * x, 0.15), m), 2);
      for (let i = 0; i < 24; i += 4) add(box(x - goonbag2Upper[i], v - goonbag2Upper[i + 1], n - 0.42, goonbag2Upper[i + 2], goonbag2Upper[i + 3], 0.1, 0.07), 3);
      // Uvula, tongue in two lobes, a few lower teeth beside it.
      add(limb(x, v, n, 0, -0.4, 0.14, 0, -0.6, 0.22, 0.05, 0.075), 4);
      melt(egg(abs(x - 0.02) - 0.19, v + 0.86, n - 0.26, 0.23, 0.18, 0.2), 0.02, 5);
      add(egg(ax - 0.54, v + 0.98, n - 0.24, 0.08, 0.12, 0.11), 3);
    }
    if (v > 0) {
      // Sockets with slack rims, then the eyes on their pegs.
      const e = hypot(ax - 0.27, (v - 0.46) * 0.9);
      raise(max(abs(e - 0.25) - 0.045, v - 0.5), 0.07, 0, 0.05);
      carve(max(e - 0.2, 0.24 - n), 0.05, 0);
      add(limb(ax, v, n, 0.27, 0.46, 0.2, 0.26, 0.45, 0.58, 0.14, 0.175), 1);
      carve(egg(ax - 0.07, v - 0.2, n - 0.46, 0.052, 0.09, 0.08), 0.02, 6);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#c8c698', gum: '#e08070', tooth: '#f0dcc8', throat: '#6e2e38', tongue: '#5c3040' } });

// --- Bogan Caps: Giant --------------------------------------------------------------------------
// A tall see-through key with something set in the top of it, and a full, healthy mouth across the front.

const GIANT_C = cos(1), GIANT_S = sin(1);
const giantUpper = [-0.72, -0.46, 0.07, 0.13, -0.63, -0.24, 0.085, 0.16, -0.465, -0.1, 0.09, 0.16, -0.285, -0.05, 0.1, 0.17, -0.095, -0.04, 0.105, 0.19];
model('93d00200', 'Bogan Caps', 'Giant', 'body tooth gum mouth palate', { palate: 'gum', mouth: 'gum' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * GIANT_C + Z * GIANT_S, n = Z * GIANT_C - y * GIANT_S;
  begin();
  add(smax(cap(x, y, z, 0.72, 0.03, 0.02, 1.2), n - 0.5, 0.04), 0);
  // A thin rim round the top.
  if (z > 1.05 && n < 0.4) sink(rect(x, y - 0.16, 0.58, 0.46, 0.08), 0.03, 0, 0.03);
  if (dist() > 0.4) return dist() - 0.22;
  if (n > -0.2) {
    const q = v + 1.05, r = (ax ** 2.8 + max(0, q * 0.8) ** 2.8) ** (1 / 2.8), arch = (q > 0 ? r : ax) - 0.85;
    carve(max(arch, 0.02 - n), 0.04, 3);
    if (z < 0.5) add(box(x, y + 0.46, z - 0.08, 0.8, 0.5, 0.08), 3);
    add(max(hypot((arch + 0.03) * 0.8, n - 0.44) - 0.11, arch - 0.03, 0.3 - q), 2);
    // Palate with the uvula, pillars at the back of the throat.
    if (arch < 0) {
      melt(limb(ax, v, n, 0, -0.26, 0.2, 0.36, -0.3, 0.16, 0.12, 0.09), 0.04, 4);
      add(limb(x, v, n, 0, -0.3, 0.24, 0, -0.5, 0.28, 0.08, 0.095), 4);
      melt(limb(ax, v, n, 0.28, -0.4, 0.04, 0.34, -0.9, 0.06, 0.07, 0.07), 0.05, 3);
    }
    for (let i = 0; i < 20; i += 4) add(box(ax + giantUpper[i], v - giantUpper[i + 1], n - 0.47, giantUpper[i + 2], giantUpper[i + 3], 0.1, 0.065), 1);
    // The lower row stands along the bottom edge.
    add(box(every(x, 9, 0.185), v + 0.95, n - 0.46, 0.09, 0.17, 0.12, 0.08), 1);
  }
  return dist();
}, { step: 0.65, defaults: { tooth: '#f4ece4', gum: '#e88aa4' } });
