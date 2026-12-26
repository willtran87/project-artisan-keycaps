// Sculpts modelled by eye from archive photos, like those in models14.js. The 200
// of this set are in models24.js to models27.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models25.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign } = Math;

// --- Lividity: Gouge v2 ------------------------------------------------------------------------
// Two cut-off fingers for eyebrows over tall empty sockets, suckers along the lip and an arched mouth in the front.

const gougeC = cos(0.36), gougeS = sin(0.36);
const gougeRings = [[-0.76, -0.68, 0.14], [-0.53, -0.53, 0.13], [-0.2, -0.47, 0.13], [0.13, -0.47, 0.13], [0.46, -0.53, 0.13], [0.72, -0.68, 0.14]];

model('4520306', 'Lividity', 'Gouge v2', 'body finger nail ring mouth socket cut', { finger: 'body', nail: 'finger', ring: 'body', mouth: 'body', socket: 'body', cut: 'finger' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * gougeC + Z * gougeS - 0.12, n = Z * gougeC - y * gougeS, s = x < 0 ? -1 : 1;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.12, 0, 1.6), n - 0.47 + 0.1 * (x * x + v * v), 0.14), 0);
  if (dist() > 0.4) return dist() - 0.2;
  // The mouth is an arch cut into the front, ribbed like the roof of a mouth.
  if (y < -0.3) {
    const m = hypot(x * 1.0, z * 0.84) - 0.64;
    carve(max(m, (y + 1.06 - 0.46 * z) * 0.9), 0.04, 4);
    if (m < 0 && dist() < 0.06) swell(0.035 * sin(atan2(z + 0.25, x) * 20) * smooth(0.02, 0.16, z));
  }
  if (n > 0.05) {
    // Folds of loose skin round the cheeks and between nose and lip.
    if (dist() < 0.08 && v < 0.3) {
      const r = hypot(ax - 0.3, v - 0.2);
      swell(0.028 * sin(r * 24) * smooth(0.3, 0.5, r) * smooth(0.3, 0.05, v) * smooth(-0.45, -0.3, v) * smooth(0.3, 0.45, ax));
    }
    melt(tube(ax, v, n, [0, -0.44, 0.43, 0.08, 0.4, -0.48, 0.4, 0.09, 0.78, -0.68, 0.3, 0.09]), 0.1, 0);
    // Sockets, taller than they are wide.
    const e = disc(ax - 0.35, v - 0.53, 0.24, 0.37);
    carve(max(e, 0.16 - n), 0.08, 5);
    // Nose: two slots leaning apart, three dimples in each.
    melt(egg(x, v - 0.02, n - 0.38, 0.38, 0.36, 0.1), 0.12, 0);
    const mid = 0.13 + 0.14 * (0.2 - v), nose = smax(abs(v + 0.02) - 0.27, abs(ax - mid) - 0.07 - 0.05 * (0.2 - v), 0.05);
    carve(max(nose, 0.4 - n), 0.04, 5);
    if (nose < 0.05) carve(ball(ax - mid, v + 0.02 - round(clamp((v + 0.02) / 0.17, -1, 1)) * 0.17, n - 0.4, 0.075), 0.03, 5);
    // Fingers laid across the eyes, nail to nail, torn at the outer end.
    const fv = v - 0.5 - (s < 0 ? 0.03 : 0.05) + 0.07 * (ax - 0.12), fn = n - 0.5, fr = hypot(fv, fn);
    add(limb(ax, fv, fn, 0.19, 0, 0, 0.9, 0, -0.05, 0.11, 0.125) - 0.016 * cos(ax * 30) * smooth(0.42, 0.5, ax) * smooth(0.72, 0.6, ax), 1);
    paint(max(0.86 - ax + 0.03 * sin(atan2(fv, fn) * 7), fr - 0.22), 6);
    add(egg(ax - 0.18, fv, fn - 0.085, 0.11, 0.08, 0.05), 2);
    // Suckers.
    if (v < 0.35) {
      const ring1 = (a, b, r) => { const p = hypot(x - a, v - b), h = n - 0.47 + 0.1 * (a * a + b * b); add(hypot(p - r * 0.62, (h - 0.02) * 0.8) - r * 0.44, 3); if (p < r * 0.4) paint(h - 0.05, 4); };
      ring1(-0.74, 0.14, 0.14); ring1(0.7, 0.14, 0.14);
      if (v < -0.2) for (const [a, b, r] of gougeRings) ring1(a, b, r);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Nubbinator: Rageinald ------------------------------------------------------------------------
// A block with a furious face on top: brows like fists, eyes in whorls and a mouth as wide as the cap.

const rageinaldC = cos(0.34), rageinaldS = sin(0.34);
const rageinaldTeeth = [-0.55, 0.26, 0.11, -0.27, 0.4, 0.15, 0.06, 0.34, 0.14, 0.33, 0.4, 0.13, 0.58, 0.26, 0.1];
const rageinaldLower = [-0.42, 0.24, 0.13, -0.1, 0.24, 0.14, 0.2, 0.28, 0.13, 0.48, 0.24, 0.12, -0.62, 0.15, 0.09];

model('95009e65', 'Nubbinator', 'Rageinald', 'body mouth tooth eye', { mouth: 'body', tooth: 'mouth', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.5, v = y * rageinaldC + Z * rageinaldS - 0.12, n = Z * rageinaldC - y * rageinaldS;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.1, 0, 1.6), n - 0.42 + 0.08 * x * x, 0.12), 0);
  if (dist() > 0.45) return dist() - 0.25;
  if (n > 0) {
    // Small ears, high on the sides.
    melt(egg(ax - 0.93, v - 0.3, n - 0.2, 0.1, 0.17, 0.14), 0.06, 0);
    // Brows: two heavy rolls that meet low over the nose.
    melt(tube(ax, v, n, [0.12, 0.44, 0.5, 0.11, 0.36, 0.7, 0.48, 0.17, 0.68, 0.74, 0.34, 0.17]), 0.08, 0);
    melt(egg(ax - 0.4, v - 0.8, n - 0.4, 0.4, 0.24, 0.2), 0.1, 0);
    if (dist() < 0.05 && v > 0.5) swell(-0.016 * smooth(0.5, 1, sin((v - 0.45 * ax) * 32)));
    carve(limb(x, v, n, 0, 0.56, 0.66, 0, 1.0, 0.56, 0.05, 0.04), 0.06, 0);
    // Eyes: a pit with a ringed ball in it.
    const ex = ax - 0.45, ev = v - 0.4 - 0.1 * ex, er = hypot(ex * 0.85, ev * 1.1);
    melt(tube(ax, v, n, [0.2, 0.26, 0.44, 0.07, 0.45, 0.17, 0.46, 0.06, 0.74, 0.3, 0.36, 0.06]), 0.06, 0);
    carve(egg(ex, ev, n - 0.5, 0.29, 0.21, 0.26), 0.05, 3);
    add(ball(ex, ev, n - 0.29, 0.18) + 0.028 * cos(er * 52), 3);
    // Pug nose.
    melt(limb(x, v, n, 0, 0.44, 0.5, 0, 0.32, 0.54, 0.08, 0.11), 0.05, 0);
    carve(ball(ax - 0.065, v - 0.27, n - 0.62, 0.05), 0.02, 3);
    // Mouth: a thick lip all the way round, turned down at both ends.
    const d = v + 0.3 + 0.32 * x * x, mouth = rect(x, d, 0.72, 0.31, 0.24) + 0.03 * sin(x * 9 + 1);
    melt(hypot(mouth - 0.07, (n - 0.44 + 0.1 * x * x) * 0.9) - 0.13, 0.05, 0);
    carve(max(mouth, 0.12 - n), 0.04, 1);
    if (mouth < 0.05) {
      let t = 9;
      for (let i = 0; i < 15; i += 3) t = min(t, limb(x, d, n, rageinaldTeeth[i], 0.32, 0.32, rageinaldTeeth[i] + 0.03, 0.32 - rageinaldTeeth[i + 1], 0.4, rageinaldTeeth[i + 2] * 1.15, 0.02));
      for (let i = 0; i < 15; i += 3) t = min(t, limb(x, d, n, rageinaldLower[i], -0.33, 0.34, rageinaldLower[i], -0.33 + rageinaldLower[i + 1], 0.4, rageinaldLower[i + 2] * 1.15, 0.02));
      add(t, 2);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Destroyer Caps: The Vorrh ------------------------------------------------------------------------
// A soft square dead head with three big holes for eyes, a crust of short lumpy hair on the crown and a sorry mouth.

// The three Destroyer faces lie flatter than LEAN, on a pillow of a key; Puddy and Chuck look almost straight up.
const vorrhC = cos(0.5), vorrhS = sin(0.5), destroyC = cos(0.36), destroyS = sin(0.36);
const destroyHead = (x, y, z, n, top, soft, cut) => smax(cap(x, y, z, top, soft, 0, 1.36), n - cut + 0.09 * x * x, 0.3);

model('eb48d452', 'Destroyer Caps', 'The Vorrh', 'body hair eye lip', { hair: 'body', eye: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * vorrhC + Z * vorrhS, n = Z * vorrhC - y * vorrhS;
  begin();
  add(destroyHead(x, y, z, n, 0.88, 0.42, 0.44), 0);
  if (dist() > 0.4) return dist() - 0.2;
  // Hair: a crust of short lumps along the top edge, falling a little way down the back and sides.
  if (v > 0.45 && z > 0.45 && dist() < 0.2) {
    const i = round(x / 0.14 + 0.12 * sin(v * 9)), f = x - (i - 0.12 * sin(v * 9)) * 0.14, end = 0.62 + 0.24 * noise(i * 3.7, 1, 1, 4) - 0.08 * x * x;
    raise(hypot(f, max(0, end + 0.05 - v)) - 0.066, 0.025 + 0.07 * noise(i * 5.1, (v - n) * 4, 1, 7), 1, 0.05);
    raise(0.8 - 0.08 * x * x - v, 0.01, 1, 0.04);
  }
  if (n > 0) {
    // Brow and cheeks, soft and swollen.
    melt(egg(ax - 0.5, v + 0.24, n - 0.32, 0.4, 0.3, 0.2), 0.16, 0);
    melt(egg(x, v - 0.02, n - 0.4, 0.26, 0.34, 0.18), 0.14, 0);
    // Three holes.
    for (const [a, b, p, q] of [[0.58, 0.18, 0.235, 0.235], [0, 0.27, 0.165, 0.215]]) {
      const e = disc(ax - a, v - b, p, q);
      melt(smax(abs(e) - 0.055, max(n - 0.54 + 0.2 * a + 0.5 * max(0, ax - 0.6), -n), 0.05), 0.08, 0);
      carve(max(e, 0.16 - n), 0.05, 2);
    }
    carve(egg(ax - 0.095, v + 0.1, n - 0.6, 0.05, 0.085, 0.12), 0.03, 2);
    // The mouth: a peak in the middle, corners dragged down, the lower lip pushed out under it.
    melt(tube(ax, v, n, [0, -0.25, 0.5, 0.08, 0.32, -0.43, 0.43, 0.09, 0.72, -0.8, 0.2, 0.09]), 0.08, 0);
    carve(tube(ax, v, n, [0, -0.36, 0.6, 0.055, 0.32, -0.54, 0.51, 0.055, 0.7, -0.88, 0.28, 0.04]), 0.05, 2);
    melt(egg(x, v + 0.7 + 0.3 * x * x, n - 0.33, 0.56, 0.27, 0.16), 0.06, 3);
  }
  return dist();
}, { step: 0.65 });

// --- Destroyer Caps: Puddy -----------------------------------------------------------------------------
// Bulging eyes up in the corners, and folds of lip hung like a curtain over two crumbling teeth and a pitted chin.

const puddyHoles = [-0.44, -0.62, -0.25, -0.56, -0.05, -0.62, 0.16, -0.6, 0.36, -0.66, -0.34, -0.78, -0.14, -0.76, 0.07, -0.78, 0.27, -0.82, -0.24, -0.93, -0.02, -0.93, 0.18, -0.96, 0.44, -0.84];

model('b5ff3d0a', 'Destroyer Caps', 'Puddy', 'body eye tooth tongue lip nose', { eye: 'body', tooth: 'body', tongue: 'body', lip: 'body', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * destroyC + Z * destroyS, n = Z * destroyC - y * destroyS;
  begin();
  add(destroyHead(x, y, z, n, 0.89, 0.34, 0.4), 0);
  if (dist() > 0.4) return dist() - 0.2;
  const block = dist();
  if (n > -0.1) {
    // The arch: narrow at the top, as wide as the chin at the foot.
    const u = x - 0.03, arch = hypot(u * (0.94 + 0.35 * smooth(-0.7, 0.2, v)), max(0, v + 0.5)), m = arch - 0.64;
    carve(max(m, 0.2 - n, -v - 1.3), 0.05, 0);
    if (m < 0.1) {
      // The chin fills the lower half, split in two and pitted.
      melt(smax(rect(x, v + 1.0, 0.62, 0.62, 0.28), max(block - 0.015, 0.12 - z), 0.1), 0.05, 3);
      carve(max(line(x, v, 0.02, -0.5, 0.04, -1.2, 0.012), 0.2 - n), 0.06, 3);
      if (dist() < 0.05 && v < -0.45) for (let i = 0; i < 26; i += 2) carve(max(hypot(x - puddyHoles[i], v - puddyHoles[i + 1]) - 0.042, -block - 0.12), 0.015, 3);
      for (const [a, b, t] of [[-0.29, -0.23, 0.3], [0.31, -0.26, -0.34]]) {
        const p = (x - a) * cos(t) + (v - b) * sin(t), q = (v - b) * cos(t) - (x - a) * sin(t);
        const k = box(p, q, n - 0.33, 0.29 + 0.08 * q, 0.27, 0.2, 0.12);
        if (k < 0.1) add(k - 0.024 * sin(p * 40 + 6 * noise(p * 4, q * 5, 1, 2)), 2); else add(k, 2);
      }
    }
    // Lips: three folds, one over the other, down to the front corners.
    for (const [R, h, r] of [[0.7, 0.43, 0.09], [0.83, 0.42, 0.085], [0.96, 0.37, 0.08]]) {
      const w = arch - R + 0.022 * sin(x * 7 + R * 9);
      melt(max(hypot(w, n - h + 0.12 * x * x) - r, -1.0 - v, block - 0.06), 0.05, 4);
    }
    melt(max(ball(ax - 0.72, v + 0.88, n - 0.24, 0.15), block - 0.06), 0.06, 4);
    // Eyes in folded lids.
    const ex = ax - 0.47, ev = v - 0.72 - 0.03 * sign(x);
    melt(egg(ex, ev - 0.03, n - 0.24, 0.42, 0.33, 0.27), 0.1, 0);
    melt(tube(ax, v, n, [0.14, 0.54, 0.42, 0.05, 0.47, 0.45, 0.42, 0.06, 0.84, 0.58, 0.26, 0.05]), 0.05, 0);
    carve(egg(ex, ev, n - 0.48, 0.33, 0.25, 0.22), 0.04, 0);
    add(egg(ex, ev, n - 0.34, 0.285, 0.21, 0.2), 1);
    // A drip of a nose between them.
    melt(limb(x, v, n, 0.02, 0.98, 0.32, 0.02, 0.84, 0.42, 0.06, 0.07), 0.05, 5);
    melt(egg(x - 0.02, v - 0.74, n - 0.46, 0.115, 0.14, 0.11), 0.04, 5);
  }
  return dist();
}, { step: 0.65 });

// --- Destroyer Caps: Chuck -------------------------------------------------------------------------------
// Ball eyes in the top corners, folds of cheek, a flat nose and a wavy lip lifted off a row of slab teeth.

const chuckTeeth = [-0.48, 0.17, 0.25, -0.15, 0.155, 0.27, 0.17, 0.155, 0.27, 0.49, 0.165, 0.25];

model('91d071d2', 'Destroyer Caps', 'Chuck', 'body eye tooth nose lip', { eye: 'body', tooth: 'body', nose: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * destroyC + Z * destroyS, n = Z * destroyC - y * destroyS;
  begin();
  add(destroyHead(x, y, z, n, 0.9, 0.32, 0.42), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (n > -0.1) {
    // Eyes, each in a soft socket.
    const ex = ax - 0.45, ev = v - 0.74;
    melt(egg(ex, ev, n - 0.2, 0.42, 0.38, 0.28), 0.1, 0);
    carve(egg(ex, ev, n - 0.5, 0.31, 0.3, 0.2), 0.04, 0);
    add(ball(ex, ev, n - 0.33, 0.265), 1);
    // Folds that run up from the cheeks and meet between the eyes.
    melt(tube(ax, v, n, [0, 0.58, 0.42, 0.055, 0.2, 0.44, 0.45, 0.065, 0.52, 0.36, 0.43, 0.07, 0.88, 0.44, 0.26, 0.055]), 0.06, 0);
    melt(egg(x, v - 0.07, n - 0.36, 0.62, 0.22, 0.15), 0.08, 3);
    if (dist() < 0.05 && abs(v - 0.12) < 0.2) swell(0.008 * sin(v * 24 + 5 * noise(x * 2, v * 3, 1, 5)) * smooth(0.2, 0.4, ax));
    melt(hypot(hypot(ax - 0.21, (v - 0.07) * 1.2) - 0.13, n - 0.48) - 0.055, 0.04, 3);
    carve(egg(ax - 0.21, v - 0.07, n - 0.54, 0.105, 0.085, 0.22), 0.02, 3);
    // Mouth: soft all round, the upper lip rolled over the top of it in a wave.
    carve(max(rect(x - 0.02, v + 0.56, 0.72, 0.33, 0.16), 0.2 - n), 0.08, 0);
    melt(tube(x, v, n, [-0.86, -0.52, 0.2, 0.07, -0.78, -0.2, 0.32, 0.09, -0.45, -0.13, 0.46, 0.09, 0.05, -0.24, 0.52, 0.1, 0.5, -0.2, 0.47, 0.095, 0.82, -0.32, 0.32, 0.09, 0.88, -0.6, 0.2, 0.07]), 0.05, 4);
    melt(tube(x, v, n, [-0.8, -0.72, 0.2, 0.09, -0.4, -0.92, 0.26, 0.09, 0.44, -0.92, 0.26, 0.09, 0.8, -0.72, 0.2, 0.09]), 0.1, 0);
    for (let i = 0; i < 12; i += 3) add(box(x - chuckTeeth[i], v + 0.56, n - 0.3 + 0.1 * x * x, chuckTeeth[i + 1], chuckTeeth[i + 2], 0.21, 0.12), 2);
  }
  return dist();
}, { step: 0.7 });

// --- Anomaly Caps: Novuz ------------------------------------------------------------------------
// A small space traveller who is all helmet: a wide visor, round headphones, and two hands holding on below it.

model('716f26ca', 'Anomaly Caps', 'Novuz', 'body frame glass ear hub arm hand mark', { frame: 'body', glass: 'body', ear: 'body', hub: 'ear', arm: 'hand', hand: 'body', mark: 'frame' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.34, 0.46, 0.2), 0);
  if (dist() > 0.4) return dist() - 0.22;
  if (n > 0) {
    // Visor: a soft rectangle whose top edge dips in the middle.
    const w = v + 0.16 + 0.05 * smooth(0.45, 0, ax) * smooth(-0.2, 0.4, v), r = rect(x, w, 0.84, 0.7, 0.32);
    add(smax(r, max(n - 0.58, 0.1 - n), 0.08), 1);
    carve(max(r + 0.13, 0.46 - n), 0.03, 2);
    add(smax(r + 0.12, n - 0.6 + 0.16 * (x * x + w * w), 0.06), 2);
    // Hands on the lower corners, fingers turned in.
    const hx = ax - 0.76, hv = v + 0.86;
    melt(egg(hx, hv, n - 0.38, 0.17, 0.17, 0.17), 0.03, 6);
    for (let i = 0; i < 3; i++) melt(limb(ax, v, n, 0.7, -0.75 - i * 0.115, 0.47, 0.4 + 0.05 * i, -0.86 - i * 0.1, 0.47 - 0.03 * i, 0.068, 0.056), 0.008, 6);
  }
  // Arms come down the sides from under the headphones.
  add(tube(ax, y, z, [0.94, -0.34, 0.46, 0.12, 1.02, -0.56, 0.34, 0.14, 0.94, -0.84, 0.36, 0.14]), 5);
  // Headphones.
  const p = hypot(v - 0.08, n - 0.1);
  add(slab(p - 0.29, ax, 0.6, 1.04, 0.07), 3);
  add(hypot(p - 0.13, (ax - 1.05) * 0.8) - 0.065, 4);
  // Two long loops lying side by side over the crown.
  if (z > 0.9) {
    const u = ax - 0.14, loop = abs(rect(u, y - 0.36, 0.085, 0.26, 0.085)) - 0.038;
    raise(max(loop, y - 0.55), 0.07, 7, 0.03);
  }
  return dist();
}, { step: 0.7 });

// --- Zorbcaps: Entling v2 ------------------------------------------------------------------------
// A split log that has woken up: smooth old bark with fine grain, bead eyes high on it and a small square mouth,
// rings on the sawn end, twigs here and there.

const entlingC = cos(0.32), entlingS = sin(0.32);
const entlingCracks = [-0.7, 0.05, -0.66, -0.7, -0.1, 0.95, -0.07, 0.3, 0.07, 0.95, 0.1, 0.35, 0.74, 0.15, 0.7, -0.75, 0.4, 0.98, 0.38, 0.72, -0.4, 0.02, -0.42, -0.6, 0.45, -0.12, 0.47, -0.7];

model('aefa8df9', 'Zorbcaps', 'Entling v2', 'body end lid eye twig mouth', { end: 'body', lid: 'body', eye: 'body', twig: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * entlingC + Z * entlingS - 0.1, n = Z * entlingC - y * entlingS;
  begin();
  // The log: arched across, with a ragged far end.
  const i = floor(x * 4.4 + 20.3), far = 0.88 + 0.1 * noise(i * 4.7, 2, 3, 5) - 0.05 * x * x;
  add(smax(smax(cap(x, y, z, 0.9, 0.08, 0, 1.7), n - 0.48 + 0.46 * x * x, 0.26), v - far, 0.04), 0);
  if (dist() > 0.4) return dist() - 0.22;
  // Sawn end, a little way in under the bark.
  if (y < -0.4) {
    const r = hypot(x * 0.92, z - 0.02);
    carve(max(r - 0.71 - 0.02 * sin(x * 21), y + 1.0 - 0.17 * z), 0.03, 1);
    if (r < 0.7 && dist() < 0.05) swell(0.022 * sin(r * 26 + 2 * noise(x * 3, z * 3, 1, 4)) * smooth(0.02, 0.15, z));
    for (const [a, b, l] of [[-0.24, 0.36, 0.12], [0.28, 0.3, 0.13]]) add(limb(x, y, z, a, -0.86, b, a + 0.03, -0.94 - l, b + 0.05, 0.1, 0.025), 4);
  }
  // Bark: fine grain, and a few planks that have sprung apart.
  if (dist() < 0.07 && material() === 0) {
    const g = noise(x * 13 + y * 0.8, y * 1.2, z * 9 * smooth(0.7, 0.9, ax), 3);
    let c = 9;
    if (n > 0.1) for (let k = 0; k < 28; k += 4) c = min(c, line(x, v, entlingCracks[k], entlingCracks[k + 1], entlingCracks[k + 2], entlingCracks[k + 3], 0.004));
    swell(0.024 * (g - 0.5) * smooth(0.02, 0.2, z) - 0.04 * smooth(0.035, 0, c));
  }
  if (n > 0) {
    // Loose plates of bark over one eye.
    if (x < 0 && v > 0.5) for (const [a, b, r] of [[-0.62, 0.74, 0.16], [-0.32, 0.82, 0.15], [-0.7, 0.46, 0.1]]) raise(max(hypot(x - a, v - b), abs(x - a) * 0.87 + abs(v - b) * 0.5) - r, 0.028, 0, 0.02);
    // Bead eyes, in lids drawn out to a point at both sides.
    const ex = ax - 0.42, ev = v - 0.4, lid = hypot(ex, abs(ev) + 0.1) - 0.3;
    if (lid < 0.2) { raise(lid, 0.045, 2, 0.03); carve(max(lid + 0.06, 0.32 - n), 0.02, 2); }
    add(ball(ex, ev, n - 0.41, 0.165), 3);
    // Mouth: a small square cut in the bark, curved along the top, two teeth wide; the plank under it hangs over the edge.
    const top = v + 0.03 - 0.7 * x * x;
    if (v > -0.6 && ax < 0.42) {
      raise(max(ax - 0.24, top + 0.05), 0.02, 0, 0.02);
      sink(max(abs(top) - 0.05, ax - 0.32), 0.07, 5, 0.02);
      sink(max(abs(ax - 0.25) - 0.03, top, -0.42 - v), 0.06, 5, 0.02);
      sink(max(abs(x) - 0.022, top, -0.3 - v), 0.05, 5, 0.02);
    }
    if (v < -0.4) for (const a of [-0.4, -0.02, 0.36]) carve(limb(x, v, n, a, -0.62, 0.62, a + 0.02, -0.95, 0.38, 0.02, 0.09), 0.04, 0);
  }
  // Twigs on the flanks.
  add(tube(ax, v, n, [0.84, 0.02, 0.0, 0.1, 0.96, 0.04, 0.03, 0.07, 1.04, 0.09, 0.06, 0.025]), 4);
  return dist();
}, { step: 0.6 });

// --- Nubbinator: Cycap ------------------------------------------------------------------------
// A dome-headed cyclops with a stub of a horn, jug ears and a crooked grin.

const cycapC = cos(0.46), cycapS = sin(0.46);
const cycapUpper = [-0.56, 0.24, 0.5, -0.27, 0.32, 0.45, 0.03, 0.33, 0.3, 0.31, 0.33, 0.1, 0.56, 0.28, 0];
const cycapLower = [-0.6, 0.22, 0, -0.35, 0.27, 0.1, -0.07, 0.24, 0.2, 0.2, 0.22, 0.1, 0.46, 0.2, 0];

model('56abeb53', 'Nubbinator', 'Cycap', 'body eye tooth mouth ear', { eye: 'body', tooth: 'body', mouth: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.54, v = y * cycapC + Z * cycapS - 0.12, n = Z * cycapC - y * cycapS;
  begin();
  add(smax(smax(cap(x, y, z, 0.86, 0.24, 0, 1.6), n - 0.5 + 0.12 * (x * x + v * v), 0.26), hypot(max(0, ax - 0.44), max(0, v - 0.32)) - 0.52, 0.12), 0);
  if (dist() > 0.4) return dist() - 0.22;
  // Horn on the crown.
  melt(limb(x, v, n, 0, 0.76, 0.32, 0, 1.0, 0.54, 0.18, 0.035), 0.1, 0);
  // Ears, cupped towards the front.
  melt(egg(ax - 1.0, v - 0.02, n - 0.06, 0.16, 0.25, 0.19), 0.04, 4);
  carve(egg(ax - 1.06, v - 0.03, n - 0.24, 0.075, 0.14, 0.12), 0.03, 4);
  if (n > 0) {
    // The eye: a hole pinched by the brow, with a ball at the back of it.
    const e = smax(disc(x, v - 0.42, 0.44, 0.23), v - 0.5 - 0.5 * x * x, 0.06);
    melt(hypot(e - 0.03, n - 0.46) - 0.07, 0.07, 0);
    carve(max(e, 0.24 - n), 0.04, 1);
    add(egg(x, v - 0.4, n - 0.26, 0.24, 0.17, 0.12), 1);
    carve(ball(x - 0.02, v - 0.38, n - 0.4, 0.07), 0.02, 1);
    // One fold of cheek under it, dipping in the middle.
    melt(tube(x, v, n, [-0.78, 0.06, 0.3, 0.05, -0.4, 0.08, 0.44, 0.08, 0.02, -0.04, 0.5, 0.09, 0.42, 0.06, 0.44, 0.08, 0.76, 0.14, 0.3, 0.05]), 0.08, 0);
    // Grin, dragged up at one side.
    const t = 0.1, p = x * cos(t) + (v + 0.4) * sin(t), q = (v + 0.4) * cos(t) - x * sin(t) - 0.14 * p * p, m = rect(p, q, 0.71, 0.28, 0.24);
    melt(hypot(m - 0.05, n - 0.4 + 0.1 * x * x) - 0.11, 0.06, 0);
    carve(max(m, 0.12 - n), 0.04, 3);
    if (m < 0.06) {
      let d = 9;
      for (let i = 0; i < 15; i += 3) {
        const a = p - cycapUpper[i], h = cycapUpper[i + 1], u = a + cycapUpper[i + 2] * (q - 0.28), b = p - cycapLower[i], g = cycapLower[i + 1], k = b - cycapLower[i + 2] * (q + 0.28);
        d = min(d, box(u, q - 0.28, n - 0.3, 0.145 - 0.06 * clamp((0.28 - q) / 0.35), h, 0.13, 0.05), box(k, q + 0.28, n - 0.32, 0.14 - 0.06 * clamp((q + 0.28) / 0.28), g, 0.14, 0.05));
      }
      add(max(d, m), 2);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Lilith Project: Kill4 ------------------------------------------------------------------------
// A demon girl whose smooth face is the whole top of the key: almond eyes on the rim of a round plate let into her
// brow, full cheeks with seams across them, and a short horn on each corner.

const kill4C = cos(0.52), kill4S = sin(0.52);

model('119a018f', 'Lilith Project', 'Kill4', 'body plate eye lip nose horn base', { plate: 'body', lip: 'body', nose: 'plate', horn: 'body', base: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.55, v = y * kill4C + Z * kill4S, n = Z * kill4C - y * kill4S;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.2, 0, 1.36), n - 0.36 + 0.1 * x * x, 0.24), z < 0.34 ? 6 : 0);
  if (dist() > 0.5) return dist() - 0.3;
  // Horns on the back corners, leaning in at the tip.
  melt(tube(ax, y, z, [0.62, 0.6, 1.04, 0.2, 0.7, 0.66, 1.24, 0.125, 0.76, 0.66, 1.42, 0.07, 0.76, 0.62, 1.58, 0.015]), 0.08, 5);
  if (n > -0.1) {
    // The head: domed, broad in the cheeks, a small chin.
    melt(smax(egg(x, v - 0.02, n - 0.06, 0.86, 1.04, 0.42), 0.3 - z, 0.08), 0.12, 0);
    melt(egg(ax - 0.44, v + 0.3, n - 0.24, 0.34, 0.36, 0.22), 0.14, 0);
    melt(egg(x, v + 0.76, n - 0.24, 0.3, 0.18, 0.18), 0.12, 0);
    // A round plate let in over brow, eyes and nose.
    const c = hypot(x, v - 0.2) - 0.62;
    if (dist() < 0.08) { swell(-0.035 * smooth(0.035, 0, abs(c))); if (c < 0 && material() === 0) paint(-1, 1); }
    const skin = c < 0 ? 1 : 0;
    // Eyes: bulging almonds, set a little aslant under a soft brow.
    const ex = ax - 0.46, ev = v - 0.17, p = ex * 0.97 + ev * 0.24, q = ev * 0.97 - ex * 0.24, lid = hypot(p, abs(q) + 0.11) - 0.26;
    melt(tube(ax, v, n, [0.1, 0.32, 0.47, 0.06, 0.36, 0.42, 0.48, 0.07, 0.72, 0.46, 0.32, 0.05]), 0.14, skin);
    carve(egg(p, q, n - 0.54, 0.3, 0.19, 0.16), 0.08, skin);
    add(max(lid, egg(p, q, n - 0.32, 0.28, 0.22, 0.18)), 2);
    // A straight nose, small at the tip.
    melt(limb(x, v, n, 0, 0.32, 0.46, 0, -0.05, 0.56, 0.065, 0.075), 0.12, skin);
    melt(ball(x, v + 0.1, n - 0.58, 0.095), 0.05, 4);
    melt(ball(ax - 0.09, v + 0.12, n - 0.53, 0.06), 0.03, 4);
    // Full lips, lifted a little at the corners.
    melt(tube(ax, v, n, [0, -0.42, 0.54, 0.06, 0.13, -0.41, 0.52, 0.055, 0.34, -0.43, 0.43, 0.025]), 0.03, 3);
    melt(tube(ax, v, n, [0, -0.565, 0.52, 0.07, 0.16, -0.545, 0.49, 0.055, 0.31, -0.465, 0.43, 0.025]), 0.03, 3);
    carve(limb(ax, v, n, 0, -0.49, 0.62, 0.34, -0.45, 0.5, 0.025), 0.02, 3);
    // Seams across the cheeks, each ending in a rivet.
    if (dist() < 0.06 && v < 0.1) swell(-0.03 * smooth(0.025, 0, min(line(ax, v, 0.44, -0.08, 0.8, -0.3, 0.002), line(ax, v, 0.74, -0.27, 0.62, -0.76, 0.002))));
    add(ball(ax - 0.62, v + 0.78, n - 0.26, 0.05), 6);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- Bogan Caps: Goonbag ------------------------------------------------------------------------
// A crumpled paper bag that bites: peg eyes on top, torn lips and a full set of teeth round a ribbed throat.

const goonbagUpper = [-0.64, 0.12, 0.16, -0.39, 0.13, 0.19, -0.13, 0.135, 0.21, 0.14, 0.135, 0.21, 0.4, 0.13, 0.19, 0.65, 0.12, 0.16];
const goonbagLower = [-0.76, -0.56, 0.12, -0.56, -0.72, 0.115, -0.33, -0.79, 0.11, -0.1, -0.82, 0.11, 0.13, -0.82, 0.11, 0.36, -0.79, 0.11, 0.58, -0.72, 0.115, 0.78, -0.56, 0.12];

model('7125cca0', 'Bogan Caps', 'Goonbag', 'body eye eyeb tooth gum throat tongue lower', { eyeb: 'eye', gum: 'body', throat: 'gum', tongue: 'gum', lower: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, zig = abs(((x * 5.2 + 40) % 1) - 0.5);
  begin();
  // Two folds of bag, one sitting on the other, corners pulled out at the top.
  const flare = 0.1 * smooth(0.75, 1.3, z) * smooth(0.3, 0.8, ax) * smooth(-0.1, 0.7, y);
  add(wedge(x * (1 - flare), y * (1 - flare), z - flare * 0.9, 0.78, 0.06, 1.26, 0.46, 0.06), 0);
  if (dist() > 0.45) return dist() - 0.25;
  if (n < 0.3) carve(max(abs(z - 0.62 + 0.12 * y) - 0.03, 0.82 - max(ax, y)), 0.1, 0);
  if (dist() < 0.06) swell(0.05 * (noise(x * 4, y * 4, z * 4, 6) - 0.5));
  if (n > 0) {
    // Mouth: torn lips round a ribbed throat.
    const m = rect(x, v + 0.22, 0.86 - 0.1 * smooth(-0.6, 0.4, v), 0.66, 0.26), r = hypot(x * 0.86, v + 0.2);
    raise(max(m + 0.03 - 0.14 * zig, -m - 0.12), 0.05, 0, 0.02);
    carve(max(m + 0.05, 0.5 - 0.42 * sqrt(max(0, 1 - (r / 0.8) ** 2)) - n), 0.03, 5);
    if (material() === 5 && dist() < 0.06) { swell(0.035 * sin(r * 30)); paint(-m - 0.17 - 0.08 * zig, 4); }
    // Ragged gums above and below.
    if (ax < 0.84) { raise(max(abs(v - 0.4 - 0.1 * zig) - 0.05, ax - 0.72), 0.04, 4, 0.02); raise(max(abs(v + 0.97 - 0.28 * x * x + 0.1 * zig) - 0.05, ax - 0.8), 0.04, 4, 0.02); }
    // Tongue.
    melt(egg(x, v + 0.34, n - 0.2, 0.32, 0.19, 0.16), 0.02, 6);
    // Teeth, plump and crowded.
    for (let i = 0; i < 18; i += 3) add(box(x - goonbagUpper[i], v - 0.2, n - 0.46, goonbagUpper[i + 1], goonbagUpper[i + 2], 0.15, 0.1), 3);
    for (let i = 0; i < 24; i += 3) add(egg(x - goonbagLower[i], v - goonbagLower[i + 1], n - 0.44, goonbagLower[i + 2] + 0.015, 0.175, 0.15), 7);
  }
  // Eyes on short pegs.
  if (z > 0.9) add(limb(ax, y, z, 0.23, 0.38, 1.1, 0.25, 0.36, 1.46, 0.13, 0.165), x < 0 ? 1 : 2);
  return dist();
}, { step: 0.6 });

// --- Grimey as Fuck: Fvccboi ------------------------------------------------------------------------------------------
// A square-headed lad in a cap with its brim flipped up into a thick crescent. Glasses as wide as the key, a bulb of a
// nose, a mouth from ear to ear with four big teeth in the middle, and a chin that hangs in folds.

const fvccC = cos(0.56), fvccS = sin(0.56);
const fvccboiGlass = (ax, v) => rect(ax - 0.475, v - 0.14, 0.4 + 0.14 * (v - 0.1), 0.34, 0.14);

model('c9566a28', 'Grimey as Fuck', 'Fvccboi', 'body hat brim frame lens iris tooth mouth gum', { hat: 'body', brim: 'hat', iris: 'lens', gum: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * fvccC + Z * fvccS, n = Z * fvccC - y * fvccS;
  begin();
  const head = smax(cap(x, y, z, 0.9, 0.18, 0, 1.24), n - 0.24, 0.2);
  add(head, 0);
  // The chin folds run right round the key.
  if (z < 0.52 && head < 0.09) swell(0.04 * cos((z + 0.025 * sin(x * 5 + y * 3)) * 38) * smooth(0.52, 0.42, z));
  add(egg(ax - 0.97, y - 0.14, z - 0.62, 0.15, 0.24, 0.32), 0);
  carve(egg(ax - 1.13, y - 0.11, z - 0.65, 0.08, 0.14, 0.2), 0.03, 0);
  add(smax(head - 0.045, 0.6 - v, 0.04), 1);
  if (n > 0) {
    const g = fvccboiGlass(ax, v), m = rect(x, v + 0.5, 0.79, 0.23 + 0.03 * smooth(0.5, 0.7, ax), 0.2);
    // The flipped brim: a cupped crescent that stands well away from the forehead.
    const c = smax(disc(x, v - 0.38, 0.88, 0.66), 0.64 - 0.34 * x * x - v, 0.05);
    add(smax(c, n - 0.5 + 0.12 * (v - 0.6), 0.07), 2);
    carve(egg(x, v - 0.72, n - 0.62, 0.6, 0.2, 0.17), 0.04, 2);
    // Muzzle and mouth.
    melt(egg(x, v + 0.5, n - 0.14, 0.98, 0.48, 0.34), 0.1, 0);
    melt(hypot(m - 0.03, n - 0.42 + 0.1 * x * x) - 0.08, 0.05, 0);
    carve(max(m, 0.14 - n), 0.04, 7);
    add(limb(x, v, n, -0.5, -0.29, 0.33, 0.5, -0.29, 0.33, 0.09), 8);
    add(box(every(x, 4, 0.275), v + 0.47, n - 0.4, 0.13, 0.19, 0.1, 0.1), 6);
    // Stubble of hair under the brim.
    if (v > 0.44 && v < 0.68 && dist() < 0.04 && material() === 0) swell(0.014 * sin(x * 44));
    // Glasses: a fat frame, a bulging eye behind each lens.
    add(smax(g, abs(n - 0.28) - 0.14, 0.03), 4);
    melt(egg(ax - 0.475, v - 0.14, n - 0.36, 0.35, 0.29, 0.14), 0.04, 4);
    const r = hypot(ax - 0.475, v - 0.13);
    paint(max(r < 0.08 ? r - 0.04 : abs(r - 0.13) - 0.033, 0.3 - n), 5);
    add(smax(abs(g) - 0.065, abs(n - 0.4) - 0.14, 0.05), 3);
    add(limb(x, v, n, -0.14, 0.36, 0.49, 0.14, 0.36, 0.49, 0.07), 3);
    melt(tube(x, v, n, [0, 0.24, 0.4, 0.09, 0, 0.05, 0.5, 0.13, 0, -0.1, 0.53, 0.21]), 0.05, 0);
  }
  add(limb(ax, v, n, 0.9, 0.32, 0.36, 0.99, 0.3, -0.05, 0.06, 0.055), 3);
  return dist();
}, { step: 0.6, defaults: { mouth: '#1b181b', tooth: '#efece4' } });

// --- Grimey as Fuck: Fvccboi v3 ---------------------------------------------------------------------------------------
// The third Fvccboi: the brim is a thick hoop now, with bushy eyebrows under it. Rounder glasses, eyes that don't
// agree, a turned-up nose, and an overbite that droops at both corners above one big smooth chin.

model('2afd40e9', 'Grimey as Fuck', 'Fvccboi v3', 'body hat brim frame lens pupil tooth mouth gum brow drip', { hat: 'body', brim: 'hat', frame: 'brim', gum: 'mouth', brow: 'hat', drip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const head = wedge(x, y, z, 0.88, 0.18, 1.14, 0.18, 0.2);
  add(head, 0);
  add(egg(ax - 0.98, y - 0.1, z - 0.54, 0.13, 0.17, 0.22), 0);
  carve(egg(ax - 1.11, y - 0.07, z - 0.56, 0.07, 0.09, 0.13), 0.03, 0);
  add(smax(head - 0.05, 0.5 - v, 0.04), 1);
  if (n > 0) {
    // One heavy chin with a soft fold under it.
    melt(egg(x, v + 0.62, n - 0.12, 0.9, 0.42, 0.4), 0.12, 0);
    melt(egg(x, v + 0.36, n - 0.3, 0.6, 0.2, 0.26), 0.08, 0);
    if (v < -0.76 && dist() < 0.06) swell(0.014 * cos((v - 0.1 * x * x) * 34));
    // The hoop of the brim.
    const h = disc(x, v - 0.34, 0.8, 0.6);
    paint(h + 0.06, 0);
    add(smax(smax(abs(h) - 0.085, 0.4 - v, 0.05), abs(n - 0.32) - 0.16, 0.08), 2);
    const p = (ax - 0.38) * 0.96 + (v - 0.6) * 0.28, q = (v - 0.6) * 0.96 - (ax - 0.38) * 0.28;
    add(egg(p, q, n - 0.27, 0.21, 0.11, 0.14) + 0.012 * sin(p * 50 + q * 30), 9);
    // The mouth: an arch, dark at its corners.
    const w = v + 0.46 + 0.42 * x * x, m = rect(x, w, 0.62, 0.13, 0.12);
    melt(hypot(m - 0.02, n - 0.48) - 0.06, 0.05, 0);
    carve(max(m, 0.26 - n), 0.04, 7);
    add(limb(x, w, n, -0.32, 0.06, 0.42, 0.32, 0.06, 0.42, 0.075), 8);
    for (const [a, r, l] of [[-0.35, 0.1, 0.12], [-0.12, 0.125, 0.15], [0.13, 0.12, 0.17], [0.36, 0.095, 0.11]]) add(egg(x - a, w + 0.06, n - 0.52, r, l, 0.1), 6);
    if (dist() < 0.09) raise(min(line(x, v, -0.52, -0.66, -0.5, -0.96, 0.07), disc(x + 0.56, v + 0.68, 0.13, 0.09), line(x, v, 0.6, -0.66, 0.6, -0.84, 0.075)), 0.035, 10, 0.04);
    // Glasses, sagging a little to the outside.
    const g = rect((ax - 0.47) * 0.99 + (v - 0.13) * -0.1, (v - 0.13) * 0.99 + (ax - 0.47) * 0.1, 0.37, 0.28, 0.17);
    add(smax(g, abs(n - 0.32) - 0.14, 0.03), 4);
    melt(egg(ax - 0.47, v - 0.13, n - 0.4, 0.32, 0.23, 0.12), 0.04, 4);
    paint(max(hypot(x + 0.41, v - 0.09) - 0.085, 0.3 - n), 5);
    paint(max(hypot(x - 0.42, v - 0.05) - 0.085, 0.3 - n), 5);
    add(smax(abs(g) - 0.082, abs(n - 0.46) - 0.12, 0.07), 3);
    add(limb(x, v, n, -0.12, 0.26, 0.52, 0.12, 0.26, 0.52, 0.075), 3);
    // Pug nose with its nostrils showing.
    melt(tube(x, v, n, [0, 0.16, 0.46, 0.08, 0, -0.08, 0.64, 0.115]), 0.03, 0);
    melt(ball(ax - 0.12, v + 0.14, n - 0.58, 0.1), 0.03, 0);
    carve(ball(ax - 0.08, v + 0.2, n - 0.69, 0.045), 0.02, 0);
  }
  add(limb(ax, v, n, 0.86, 0.24, 0.42, 0.99, 0.26, -0.04, 0.08, 0.06), 3);
  return dist();
}, { step: 0.6, defaults: { mouth: '#1b181b', tooth: '#f3f1ec', lens: '#ecebe4' } });

// --- Grimey as Fuck: Grimace v2 ---------------------------------------------------------------------------------------
// A square head knotted together from fat cords: bead eyes in long folded lids that droop towards the nose, a ribbed
// bone plate between them, a hollow with a snout in it, plump teeth on each side, a chin piece between two curling
// lips, cheeks that hang in rings, and big round ears on the sides.

const grimC = cos(0.48), grimS = sin(0.48);

model('27990dcf', 'Grimey as Fuck', 'Grimace v2', 'body bone eye tooth throat ear web tuft gum', { throat: 'body', ear: 'bone', web: 'throat', tuft: 'bone', gum: 'throat', tooth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * grimC + Z * grimS, n = Z * grimC - y * grimS;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.24, 0, 1.2), n - 0.2, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.45;
  // Ears set into the sides, a roll of flesh running over and behind each.
  const e = hypot((y + 0.08) * 0.95, z - 0.56), w = 0.12 * (z - 0.5);
  add(smax(e - 0.32, abs(ax - 0.87 + w) - 0.1, 0.05) + 0.03 * sin(atan2(z - 0.56, y + 0.08) * 7), 6);
  add(hypot(e - 0.31, ax - 0.95 + w) - 0.085, 5);
  add(tube(ax, y, z, [0.56, 0.6, 1.06, 0.19, 0.88, 0.5, 0.96, 0.18, 0.98, 0.6, 0.6, 0.15, 0.99, 0.66, 0.14, 0.12]) - 0.014 * sin(z * 34 + y * 20), 0);
  if (n > -0.2) {
    // Lids: long drops from the outer corners down to the nose, folded in rings round the eyes.
    const r = hypot(ax - 0.5, v - 0.42), a = (ax - 0.5) * 0.6 + (v - 0.4) * 0.8, b = (v - 0.4) * 0.6 - (ax - 0.5) * 0.8;
    add(egg(a - 0.03, b * (1 - 0.35 * a), n - 0.12, 0.6, 0.32, 0.27) - 0.018 * cos(r * 40), 0);
    add(hypot(r - 0.19, n - 0.33) - 0.055, 0);
    add(ball(ax - 0.5, v - 0.42, n - 0.38, 0.155), 2);
    // The hollow that runs across the face, and the snout in it.
    paint(max(rect(ax, v + 0.1, 0.72, 0.26, 0.2), 0.05 - n), 4);
    melt(hypot(hypot(x, v + 0.08) - 0.17, n - 0.24) - 0.05, 0.03, 4);
    add(egg(x, v + 0.1, n - 0.22, 0.15, 0.14, 0.12), 4);
    carve(egg(ax - 0.06, v + 0.06, n - 0.34, 0.035, 0.05, 0.06), 0.02, 4);
    // A second, smaller pair of eyes in the corners.
    add(hypot(hypot(ax - 0.7, v + 0.1) - 0.12, n - 0.2) - 0.05, 0);
    add(ball(ax - 0.7, v + 0.1, n - 0.23, 0.085), 2);
    // Cheeks: a pocket of teeth, folds hanging in rings round it down to the foot of the key.
    const q = hypot((ax - 0.5) * 1.15, v + 0.42);
    if (v < -0.2) add(smax(egg(ax - 0.5, v + 0.62, n + 0.12, 0.54, 0.72, 0.42), 0.2 - q, 0.06) - 0.026 * cos(q * 44), 0);
    paint(max(disc(ax - 0.5, v + 0.42, 0.3, 0.2), 0.05 - n), 8);
    for (const [p, s, t] of [[0.33, -0.44, 0.03], [0.53, -0.47, 0.0], [0.72, -0.43, -0.03]]) add(limb(ax, v, n, p + t, s + 0.1, 0.3, p, s - 0.07, 0.33, 0.07, 0.1), 3);
    // Bone plate, ribbed, with two slots, ending in two prongs above the snout.
    let c = rect(x, v - 0.62, 0.25 + 0.05 * (v - 0.4), 0.42, 0.12);
    c = smax(c, 0.13 - hypot(x, (v - 0.2) * 0.7), 0.03);
    add(smax(c, abs(n - 0.16) - 0.19, 0.1) - 0.012 * cos(v * 38), 1);
    carve(max(disc(ax - 0.085, v - 0.5, 0.045, 0.15), 0.24 - n), 0.03, 8);
    // Chin piece, spreading into a tuft; a lip curls up on either side of it.
    add(smax(poly(x, v, [-0.22, -0.3, 0, -0.38, 0.22, -0.3, 0.08, -0.7, -0.08, -0.7]) - 0.04, abs(n - 0.28) - 0.14, 0.06), 1);
    add(smax(abs(x) - 0.08 - 0.4 * max(0, -0.72 - v), max(v + 0.66, -1.12 - v), 0.05) * 0.85 + max(0, abs(n - 0.18) - 0.14) + 0.02 * sin(x * 60), 7);
    add(tube(ax, v, n, [0.34, -0.08, 0.32, 0.05, 0.29, -0.2, 0.38, 0.075, 0.24, -0.44, 0.38, 0.085, 0.26, -0.68, 0.32, 0.085, 0.46, -0.76, 0.28, 0.075, 0.74, -0.7, 0.22, 0.065]), 0);
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#ecebe4' } });

// --- Grimey as Fuck: Trash Panda v2 -----------------------------------------------------------------------------------
// The raccoon gone shaggy. Combed fur down to the foot of the key, tall cupped ears on the corners, four bead eyes sunk
// in two big soft figure-eight patches, a broad snout with a small nose, drool in both corners and a tongue hanging out.

const trashPanda2C = cos(0.56), trashPanda2S = sin(0.56);
const trashPanda2Rim = (ax, v) => smin(hypot(ax - 0.35, v - 0.33) - 0.17, disc(ax - 0.45, v + 0.05, 0.25, 0.21), 0.1);

model('848c6294', 'Grimey as Fuck', 'Trash Panda v2', 'body mask blaze muzzle nose eye ear inner tongue mouth goo tooth', { mask: 'body', blaze: 'body', muzzle: 'blaze', ear: 'muzzle', inner: 'ear', goo: 'muzzle', nose: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * trashPanda2C + Z * trashPanda2S - 0.08, n = Z * trashPanda2C - y * trashPanda2S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.24, 0, 1.14), n - 0.22, 0.22), 0);
  if (dist() < 0.08) {
    // Strands combed away from the nose.
    const a = atan2(v + 0.1, x), r = hypot(x, v + 0.1);
    swell(0.013 * sin(a * 44 + 8 * noise(x * 4, v * 4, z * 4, 4) + 2 * r) * smooth(0.5, 0.8, r));
  }
  // Ears: rounded triangles with a thick rim, cupped to the front.
  const w = v - 0.72, u = (ax - 0.72 - 0.12 * w) * (1 + 0.6 * max(0, w));
  add(smax(egg(u, w, n - 0.06, 0.28, 0.33, 0.24), abs(n - 0.06) - 0.15, 0.06), 6);
  carve(egg(u + 0.02, w + 0.03, n - 0.27, 0.16, 0.22, 0.18), 0.03, 7);
  if (n > 0) {
    melt(egg(x, v + 0.02, n - 0.02, 0.86, 0.8, 0.34), 0.12, 0);
    paint(max(ax - 0.13 - 0.14 * max(0, v), 0.05 - v), 2);
    // Eye patches: soft mounds, the beads sunk a little way in.
    const g = trashPanda2Rim(ax, v);
    if (g < 0.4) melt(smax(g - 0.11, n - 0.44 + 0.16 * ax, 0.14), 0.06, 1);
    carve(max(g + 0.01, 0.27 - n), 0.05, 1);
    melt(hypot(g - 0.02, n - 0.41 + 0.14 * ax) - 0.06, 0.06, 1);
    add(ball(ax - 0.35, v - 0.33, n - 0.29, 0.125), 5);
    add(ball(ax - 0.45, v + 0.05, n - 0.3, 0.155), 5);
    // Mouth first, then the snout and lip over it.
    carve(egg(x, v + 0.7, n - 0.4, 0.42, 0.18, 0.26), 0.05, 9);
    melt(tube(x, v, n, [0, 0.4, 0.3, 0.1, 0, 0.08, 0.42, 0.14, 0, -0.3, 0.5, 0.2]), 0.07, 3);
    melt(tube(ax, v, n, [0, -0.42, 0.48, 0.16, 0.26, -0.45, 0.44, 0.14, 0.54, -0.41, 0.32, 0.1]), 0.06, 3);
    add(egg(x, v + 0.26, n - 0.69, 0.17, 0.12, 0.1), 4);
    carve(ball(ax - 0.07, v + 0.29, n - 0.78, 0.04), 0.02, 4);
    add(limb(ax, v, n, 0.29, -0.54, 0.44, 0.3, -0.72, 0.42, 0.075, 0.025), 11);
    add(box(x, v + 0.79, n - 0.4, 0.15, 0.2, 0.09, 0.085) + 0.03 * clamp(1 - ax / 0.05), 8);
    // Drool in strings.
    add(min(tube(ax, v, n, [0.42, -0.5, 0.38, 0.06, 0.58, -0.52, 0.31, 0.09, 0.64, -0.64, 0.27, 0.07, 0.62, -0.88, 0.22, 0.05]), limb(ax, v, n, 0.46, -0.54, 0.38, 0.44, -0.74, 0.31, 0.065, 0.045)), 10);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#8d8c92', tongue: '#d8506c', mouth: '#1c1216', tooth: '#efe9dc' } });

// --- Grimey as Fuck: Trash Panda v4 -----------------------------------------------------------------------------------
// The tidy one: a soft square block of short fur, small cupped ears at the top of the face, four shiny eyes with the
// whites showing in two dark patches, a button nose on a short muzzle, and a thin, wide smile over a big pale chin,
// with something still dripping from it.

// Drool from both corners of the mouth: a lumpy edge under the lip, then drips of different lengths with round ends.
// Each drip: x, where it starts, where it ends, width.
const TRASHPANDA4_LEFT = [0.4, -0.46, -0.6, 0.04, 0.56, -0.4, -0.84, 0.055, 0.72, -0.34, -0.56, 0.04];
const TRASHPANDA4_RIGHT = [0.4, -0.48, -0.84, 0.055, 0.57, -0.4, -0.58, 0.05, 0.74, -0.36, -0.7, 0.04];
const trashPanda4Drool = (ax, v, drips) => {
  let d = 9;
  for (let i = 0; i < drips.length; i += 4) {
    const a = drips[i], b = drips[i + 1], c = drips[i + 2], r = drips[i + 3];
    d = min(d, smin(smin(disc(ax - a, v - b, 0.125, 2 * r), line(ax, v, a, b, a + 0.01, c, r), 0.05), hypot(ax - a - 0.01, v - c) - r - 0.015, 0.03));
  }
  return d;
};

model('6defc7a1', 'Grimey as Fuck', 'Trash Panda v4', 'body mask blaze muzzle chin ear inner white eye nose tongue goo mouth', { mask: 'body', blaze: 'body', muzzle: 'blaze', chin: 'body', ear: 'body', inner: 'ear', goo: 'chin', white: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.14, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.14, 0.2, 0.3), 0);
  // Small ears with thick rims, rounded triangles standing up off the top of the face.
  const w = v - 0.7, u = (ax - 0.62 - 0.15 * w) * (1 + 0.9 * max(0, w));
  add(smax(egg(u, w, n - 0.12, 0.22, 0.31, 0.2), abs(n - 0.1) - 0.13, 0.08), 5);
  carve(egg(u + 0.01, w + 0.02, n - 0.27, 0.125, 0.19, 0.14), 0.03, 6);
  if (n > 0) {
    // One smooth, domed face with a deep chin.
    melt(egg(x, v + 0.22, n - 0.02, 0.92, 0.94, 0.38), 0.16, 0);
    melt(egg(x, v + 0.76, n - 0.1, 0.76, 0.4, 0.3), 0.14, 0);
    const fray = 0.022 * sin(atan2(v, x) * 34);
    paint(max(disc(x, v + 0.76, 0.92 + fray, 0.74 + fray), v + 0.12), 4);
    const p = (ax - 0.46) * 0.92 + (v - 0.16) * 0.38, q = (v - 0.16) * 0.92 - (ax - 0.46) * 0.38;
    paint(disc(p - 0.03, q, 0.38 + fray, 0.52 + fray), 1);
    paint(max(ax - 0.1 - 0.16 * max(0, v - 0.2) - fray * 0.6, 0.0 - v), 2);
    // Eyes: the upper pair smaller and closer together, whites showing on the outside.
    for (const [a, b, r] of [[0.33, 0.37, 0.125], [0.4, 0.04, 0.165]]) {
      const d = disc(ax - a - 0.045, v - b + 0.01, r * 1.22, r * 1.16);
      melt(hypot(d - 0.02, n - 0.33) - 0.045, 0.08, 1);
      carve(max(d, 0.28 - n), 0.02, 7);
      add(egg(ax - a - 0.045, v - b + 0.01, n - 0.3, r * 1.21, r * 1.14, 0.11), 7);
      add(egg(ax - a + 0.015, v - b - 0.01, n - 0.33, r * 0.95, r * 0.98, r * 0.85), 8);
    }
    // The smile: a thin crease that lifts at both ends, open under the nose.
    melt(tube(ax, v, n, [0.1, -0.29, 0.46, 0.13, 0.3, -0.27, 0.4, 0.1, 0.52, -0.16, 0.32, 0.07]), 0.08, 3);
    carve(tube(ax, v, n, [0, -0.44, 0.54, 0.06, 0.22, -0.44, 0.5, 0.045, 0.46, -0.35, 0.44, 0.045, 0.66, -0.16, 0.36, 0.035]), 0.03, 12);
    carve(egg(x, v + 0.49, n - 0.5, 0.2, 0.11, 0.14), 0.03, 12);
    // A short muzzle with two puffs under a button nose.
    melt(tube(x, v, n, [0, 0.2, 0.36, 0.08, 0, 0.02, 0.44, 0.13]), 0.06, 3);
    melt(egg(ax - 0.1, v + 0.24, n - 0.48, 0.17, 0.16, 0.15), 0.06, 3);
    add(egg(x, v + 0.1, n - 0.6, 0.165, 0.125, 0.11), 9);
    carve(ball(ax - 0.07, v + 0.15, n - 0.69, 0.035), 0.02, 9);
    add(egg(x, v + 0.52, n - 0.45, 0.13, 0.17, 0.1) + 0.02 * clamp(1 - ax / 0.04), 10);
    add(limb(ax, v, n, 0.25, -0.4, 0.46, 0.25, -0.54, 0.45, 0.065, 0.025), 7);
    if (ax > 0.24 && v < -0.2 && material() !== 12 && material() !== 3 && dist() < 0.05) paint(trashPanda4Drool(ax, v, x < 0 ? TRASHPANDA4_LEFT : TRASHPANDA4_RIGHT), 11);
  }
  const m = material();
  if (dist() < 0.05 && (m < 3 || m === 4 || m === 11)) swell(0.008 * sin(x * 30 + 14 * noise(x * 4, y * 4, z * 4, 3)) * sin((v + n) * 24 + 12 * noise(x * 5, y * 5, z * 5, 8)));
  return dist();
}, { step: 0.55, defaults: { white: '#f3f1ec', eye: '#17151a', nose: '#17151a', tongue: '#e88ab0', mouth: '#2c1c20' } });

// --- Bad and Booj Keys: Qoala -----------------------------------------------------------------------------------------
// A cross koala, smooth as a pillow: broad flaps of ear make the top corners of a square head, small bead eyes under a
// creased frown, a tall bare nose low in the middle with a thin smile right under it, and a gum leaf laid over one ear.

const qoalaC = cos(0.52), qoalaS = sin(0.52);

model('5de08222', 'Bad and Booj Keys', 'Qoala', 'body ear leaf eye nose fur mouth', { ear: 'body', nose: 'eye', fur: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * qoalaC + Z * qoalaS, n = Z * qoalaC - y * qoalaS;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.24, 0, 1.12), n - 0.18, 0.22), 5);
  if (dist() < 0.05) swell(0.012 * sin(atan2(v - 0.2, x) * 24 + 5 * noise(x * 3, v * 3, z * 3, 6)));
  // Ears: broad square flaps, hollowed a little, with a nick in the outline under each.
  add(smax(rect(ax - 0.75, v - 0.62, 0.29, 0.36, 0.17), abs(n - 0.1) - 0.17, 0.12), 1);
  carve(egg(ax - 0.8, v - 0.6, n - 0.37, 0.19, 0.27, 0.17), 0.06, 1);
  carve(ball(ax - 1.08, v - 0.16, n - 0.08, 0.15), 0.08, 5);
  if (n > 0) {
    // One smooth face up to the crown, a wide muzzle at the foot of it.
    melt(egg(x, v + 0.02, n - 0.02, 0.8, 0.98, 0.4), 0.12, 0);
    melt(egg(x, v + 0.5, n - 0.12, 0.74, 0.42, 0.34), 0.14, 0);
    // Cheeks hang in tufts at the lower corners.
    melt(egg((ax - 0.78) * 0.95 - (v + 0.62) * 0.3, (v + 0.62) * 0.95 + (ax - 0.78) * 0.3, n - 0.06, 0.19, 0.4, 0.24) + 0.01 * sin(ax * 40 + v * 12), 0.08, 5);
    // A long, thin smile, low under the nose.
    const m = v + 0.92 - 0.36 * x * x;
    sink(max(abs(m) - 0.045, ax - 0.6), 0.08, 6, 0.03);
    // Frown: two soft brows pulled down to the bridge, creases fanning up from it.
    melt(limb(ax, v, n, 0.1, 0.16, 0.38, 0.56, 0.36, 0.32, 0.11, 0.08), 0.1, 0);
    if (ax < 0.4 && v > 0.1 && v < 0.75 && dist() < 0.05) swell(0.009 * sin(atan2(ax, v + 0.25) * 26) * smooth(0.75, 0.5, v));
    carve(egg(ax - 0.4, v - 0.07, n - 0.48, 0.17, 0.13, 0.14), 0.05, 0);
    add(egg(ax - 0.4, v - 0.07, n - 0.37, 0.125, 0.12, 0.12), 3);
    // The nose.
    add(egg(x, v + 0.47, n - 0.42, 0.25, 0.36, 0.24), 4);
    carve(egg(ax - 0.08, v + 0.73, n - 0.56, 0.04, 0.06, 0.06), 0.03, 4);
    // The leaf, a plump crescent with faint creases across it.
    const p = (x + 0.34) * 0.86 + (v - 0.68) * 0.51, q = (v - 0.68) * 0.86 - (x + 0.34) * 0.51 + 0.35 * p * p;
    if (x < 0.3 && v > 0.1) add(egg(p, q, n - 0.33, 0.5, 0.19, 0.15) + 0.012 * abs(sin(p * 13)), 2);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#17151a', mouth: '#2a2024' } });

// --- Sludgekidd: Bub v2 -----------------------------------------------------------------------------------------------
// Bub again, fatter and rounder: one bead eye, one tall crossed eye, and four long fangs that lean in to meet at the
// foot of the key. Barnacles sit round the edge, the biggest on top.

const BUB2_WARTS = [[0.04, 0.84, 0.03, 0.17], [-0.7, 0.6, 0.14, 0.13], [-0.9, -0.02, 0.08, 0.125], [0.72, 0.7, 0.08, 0.13], [0.91, -0.3, 0.08, 0.13]];
const BUB2_FANGS = [[-0.66, -0.46, -0.36, -0.94, 0.16, 0.3], [-0.24, -0.36, -0.07, -1.02, 0.195, 0.4], [0.24, -0.36, 0.08, -1.08, 0.195, 0.4], [0.64, -0.5, 0.36, -0.98, 0.15, 0.3]];

model('e3eb81c7', 'Sludgekidd', 'Bub v2', 'body face eye tooth gum wart horn socket', { face: 'body', eye: 'tooth', gum: 'body', wart: 'tooth', horn: 'wart', socket: 'face' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.4, 1.08, 0.2, 0.3), 0);
  if (n > -0.3) {
    melt(egg(x, v - 0.04, n - 0.0, 0.92, 0.9, 0.4), 0.12, 0);
    if (dist() < 0.05) swell(0.02 * sin(v * 17 + 6 * noise(x * 2, v * 2, n, 5)));
    for (const [a, b, c, r] of BUB2_WARTS) {
      const u = x - a, w = v - b, h = n - c, e = hypot(u, w, h);
      if (e > 0.5) continue;
      melt(egg(u, w, h + 0.06, r * 1.5, r * 1.35, r * 1.1), 0.1, 0);
      add(egg(u, w, h - 0.03, r, r, r * 0.95) - 0.01 * cos(6 * atan2(w, u)), 5);
      carve(ball(u, w, h - 0.05 - r, r * 0.5), 0.03, 7);
    }
    add(tube(x, v, n, [-0.78, 0.66, 0.2, 0.09, -0.9, 0.72, 0.22, 0.085, -0.98, 0.76, 0.16, 0.04]), 6);
  }
  if (n > 0) {
    // Mouth with a swollen edge.
    const m = disc(x, v + 0.69, 0.82, 0.36);
    melt(hypot(m, n - 0.32) - 0.06, 0.06, 1);
    carve(max(m + 0.03, 0.18 - n), 0.05, 4);
    for (const [a, b, c, d, r, h] of BUB2_FANGS) add(tube(x, v, n, [a, b, h, r, (a * 0.62 + c * 0.38), (b + d) / 2, h + 0.12, r * 0.86, c, d, h + 0.04, 0.035]) + 0.007 * cos((x - a) * 50), 3);
    // Bead on the left, crossed almond on the right, both ringed.
    const l = hypot(x + 0.34, v - 0.07), p = (x - 0.42) * 0.97 - (v - 0.16) * 0.24, q = (v - 0.16) * 0.97 + (x - 0.42) * 0.24, r = disc(p, q, 0.215, 0.33);
    melt(hypot(l - 0.24, n - 0.4) - 0.075, 0.07, 1);
    melt(hypot(r - 0.03, n - 0.4) - 0.075, 0.07, 1);
    carve(max(min(l - 0.21, r), 0.26 - n), 0.04, 7);
    add(ball(x + 0.34, v - 0.07, n - 0.32, 0.175), 2);
    add(egg(p, q, n - 0.33, 0.185, 0.3, 0.16), 2);
    if (material() === 2) paint(max(min(line(p, q, -0.04, 0.3, 0.04, -0.3, 0.021), line(p, q, -0.2, -0.05, 0.2, 0.05, 0.021)), 0.36 - n), 7);
  }
  return dist();
}, { step: 0.55, defaults: { tooth: '#f3f1ec' } });

// --- Sludgekidd: Skidd ------------------------------------------------------------------------------------------------
// A vampire bat flat on its belly, looking up: ribbed ears taller than the key, a nose leaf as big as its face, two
// pairs of fangs with the tongue hanging out between them, and clawed hands gripping the front corners.

const skiddEar = (u, w) => poly(u, w, [0.05, 0.5, 0.2, 0.12, 0.2, -0.14, 0.09, -0.32, -0.09, -0.32, -0.2, -0.14, -0.17, 0.12]) - 0.05;

model('15f2faa', 'Sludgekidd', 'Skidd', 'body limb inner tooth claw tongue eye mouth', { limb: 'body', inner: 'body', claw: 'tooth', mouth: 'inner' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.2, 1.02, 0.12, 0.22), 0);
  // Wrinkled hide, long arms coming forward down both sides.
  if (dist() < 0.06) swell(0.022 * sin(x * 26 + 5 * noise(x * 3, y * 3, z * 3, 2)) * smooth(0.1, 0.4, v) + 0.02 * sin(z * 24 + y * 9) * smooth(0.6, 0.8, ax));
  melt(tube(ax, y, z, [0.88, 0.62, 0.66, 0.15, 0.98, 0.1, 0.52, 0.15, 0.94, -0.42, 0.5, 0.15, 0.74, -0.7, 0.5, 0.15]), 0.05, 1);
  if (n > -0.3) {
    const u = (ax - 0.7) * 0.98 - (v - 0.62) * 0.18, w = (v - 0.62) * 0.98 + (ax - 0.7) * 0.18, far = hypot(u, w) - 0.62, e = far > 0.25 ? far : skiddEar(u, w), h = n - 0.2 + 0.12 * w;
    add(smax(e, abs(h) - 0.14, 0.07), 1);
    if (e < 0.2) carve(max(e + 0.075, -0.02 - h), 0.03, 2);
    if (e < -0.05) add(smax(e + 0.06, abs(hypot(every(w - 0.02, 6, 0.125), h + 0.02) - 0.0) - 0.04, 0.02), 1);
  }
  if (n > 0) {
    // Cheeks and brow of a small, crumpled face.
    melt(egg(x, v + 0.12, n - 0.06, 0.62, 0.56, 0.36), 0.1, 0);
    melt(tube(ax, v, n, [0.4, 0.14, 0.34, 0.08, 0.56, -0.1, 0.32, 0.09, 0.5, -0.36, 0.34, 0.09]), 0.05, 0);
    carve(egg(ax - 0.4, v - 0.0, n - 0.46, 0.1, 0.085, 0.1), 0.03, 6);
    add(ball(ax - 0.39, v, n - 0.34, 0.075), 6);
    carve(egg(x, v + 0.42, n - 0.42, 0.36, 0.22, 0.26), 0.05, 7);
    add(tube(x, v, n, [0, -0.32, 0.3, 0.13, 0, -0.5, 0.46, 0.145, 0, -0.68, 0.46, 0.13]) + 0.02 * clamp(1 - ax / 0.04), 5);
    add(limb(ax, v, n, 0.39, -0.2, 0.46, 0.43, -0.48, 0.5, 0.12, 0.03), 3);
    add(limb(ax, v, n, 0.22, -0.2, 0.46, 0.22, -0.38, 0.48, 0.07, 0.025), 3);
    // Nose leaf: a spade with a rim, two deep slits and a ridge between them.
    const l = smin(disc(ax - 0.1, v - 0.2, 0.29, 0.27), disc(x, v - 0.46, 0.2, 0.36), 0.24), h = n - 0.42 - 0.08 * (v - 0.3);
    add(smax(l, abs(h) - 0.16, 0.07), 1);
    carve(max(smin(l + 0.1, disc(ax - 0.12, v - 0.2, 0.1, 0.2), 0.02), 0.04 - h), 0.03, 2);
    add(limb(x, v, n, 0, -0.02, 0.5, 0, 0.5, 0.52, 0.09, 0.05), 1);
    // Hands: four fat knuckles each, short claws hooked over the edge.
    const k = every(ax - 0.68, 4, 0.17);
    melt(egg(ax - 0.7, v + 0.62, n - 0.18, 0.36, 0.18, 0.23), 0.04, 1);
    melt(tube(k, v, n, [0, -0.62, 0.4, 0.085, 0, -0.76, 0.41, 0.1, 0, -0.84, 0.33, 0.085]), 0.02, 1);
    add(tube(k, v, n, [0, -0.87, 0.36, 0.075, 0, -0.96, 0.36, 0.055, 0, -1.04, 0.3, 0.02]), 4);
  }
  return dist();
}, { step: 0.55, defaults: { tooth: '#f1ece2', eye: '#17131a', mouth: '#1c1216' } });

// --- Lividity: Viscera v2 ---------------------------------------------------------------------------------------------
// The rib cage with a proper anatomy lesson: collarbones, a jointed breastbone, ribs that sweep down and out, and
// below them the guts, coiled up under a garland of round beads.

const viscera2Arch = (x) => -0.24 - 0.4 * x * x;
const VISCERA2_COILS = [[-0.84, -0.8, -0.56, -0.62, -0.1, -0.48, 0.34, -0.52, 0.62, -0.66, 0.6, -0.8, 0.36, -0.7, 0, -0.65, -0.34, -0.72, -0.62, -0.92], [-0.42, -1.02, -0.2, -0.86, 0.14, -0.82, 0.36, -0.9, 0.2, -1.02, -0.06, -1.02], [0.86, -0.76, 0.78, -0.96, 0.58, -0.98]];
const viscera2Worm = (x, v) => { let d = 9; for (const w of VISCERA2_COILS) for (let i = 2; i < w.length; i += 2) d = min(d, line(x, v, w[i - 2], w[i - 1], w[i], w[i + 1], 0)); return d; };

model('26d1553a', 'Lividity', 'Viscera v2', 'body rib sternum gut bead', { rib: 'body', sternum: 'rib', gut: 'body', bead: 'gut' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const base = wedge(x, y, z, 0.84, 0.16, 1.02, 0.24, 0.24);
  const a = viscera2Arch(clamp(x, -1, 1));
  add(base + 0.05, 0);
  paint(max(v - a, y + 0.3), 3);
  if (base < 0.35 && v > a - 0.1) {
    // Each rib leaves the breastbone level, drops, then runs out over the edge.
    const low = smooth(0.8, -0.1, v), q = v + (0.05 + 0.34 * low) * smooth(0.1, 0.8, ax), k = every(q - 0.3, 5, 0.26);
    add(smax(hypot(k * 0.95, base - 0.03) - 0.086 - 0.018 * smooth(0.5, 0.95, ax), max(0.26 - z, 0.1 - ax, a - v), 0.05), 1);
    // Breastbone in three parts.
    const s = min(rect(x, v - 0.8, 0.19, 0.13, 0.06), rect(x, v - 0.38, 0.11 + 0.06 * smooth(0.3, 0.65, v), 0.3, 0.07), disc(x, v - 0.02, 0.085, 0.15));
    add(smax(s, abs(base - 0.08) - 0.13 + 0.05 * max(smooth(0.05, 0, abs(v - 0.64)), smooth(0.05, 0, abs(v - 0.13))), 0.06), 2);
  }
  if (y < 0.1) {
    const g = v - a, f = n - 0.24 + 0.16 * smooth(0.65, 1.05, ax);
    if (g < 0.25) {
      // A mound of guts under the arch, coiled round and round.
      add(smax(smax(g + 0.05, ax - 0.96, 0.1), max(f - 0.05, -0.35 - f, -1.12 - v), 0.08), 3);
      add(hypot(viscera2Worm(x, v), f - 0.05) - 0.092, 3);
      const i = clamp(round(x / 0.25), -4, 4), c = i * 0.25, b = viscera2Arch(c) + (abs(i) > 3 ? -0.03 : 0);
      add(ball(x - c, v - b, n - 0.32 + 0.16 * smooth(0.65, 1.05, abs(c)), 0.148), 4);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Artkey: Esc-Ape --------------------------------------------------------------------------------------------------
// An ape screaming its head off. The mouth is a ring as wide as the key; everything else is squeezed in above it:
// flat nose, screwed-up eyes, puffed cheeks, knobbly ears and a tuft on the crown.

model('fe51945c', 'Artkey', 'Esc-Ape', 'body lip lid eye tooth tongue mouth ear crest', { lip: 'body', lid: 'body', crest: 'ear', mouth: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.34, 1.16, 0.14, 0.3), 0);
  if (dist() < 0.05) swell(0.014 * sin(x * 40 + 6 * noise(x * 3, y * 3, z * 3, 7)) * smooth(0.35, 0.6, v - n * 0.5));
  // Ears like little fists.
  const ex = ax - 0.96, ev = v - 0.7, en = n - 0.0, ea = round(atan2(ev, ex) / 1.05) * 1.05;
  if (hypot(ex, ev, en) < 0.5) add(min(ball(ex, ev, en, 0.13), ball(ex - 0.11 * cos(ea), ev - 0.11 * sin(ea), en - 0.03, 0.075)), 7);
  add(egg(x + 0.06, v - 0.98, n + 0.04, 0.2, 0.12, 0.11), 8);
  if (n > -0.1) {
    // Forehead creased up over the nose.
    melt(egg(x, v - 0.5, n - 0.06, 0.8, 0.44, 0.34), 0.1, 0);
    melt(limb(ax, v, n, 0.12, 0.56, 0.42, 0.66, 0.78, 0.24, 0.1, 0.09), 0.05, 2);
    if (ax < 0.4 && v > 0.42 && dist() < 0.05) swell(0.02 * cos((v + 0.4 * ax) * 50));
    melt(egg(ax - 0.62, v - 0.36, n - 0.28, 0.27, 0.17, 0.2), 0.03, 2);
    const p = (ax - 0.48) * 0.92 + (v - 0.56) * 0.4, q = (v - 0.56) * 0.92 - (ax - 0.48) * 0.4;
    add(egg(p, q, n - 0.36, 0.19, 0.085, 0.13), 3);
    melt(egg(ax - 0.13, v - 0.4, n - 0.46, 0.15, 0.1, 0.13), 0.04, 0);
    carve(egg(ax - 0.13, v - 0.39, n - 0.6, 0.06, 0.04, 0.06), 0.03, 0);
    // The ring of the mouth, tipped a little to one side.
    const s = x * 0.99 + (v + 0.34) * 0.12, t = (v + 0.34) * 0.99 - x * 0.12, d = rect(s, t, 0.84, 0.54, 0.46);
    melt(smax(d - 0.08, abs(n - 0.16) - 0.26, 0.1), 0.05, 1);
    add(hypot(d, n - 0.42) - 0.125, 1);
    carve(max(d + 0.08, 0.1 - n), 0.06, 6);
    if (d < 0.1) {
      // Upper teeth in an uneven row, two or three lower ones, the tongue rolled out over the other side.
      const w = t + 0.18 * s * s, i = clamp(round(s / 0.165), -3, 3), l = [0.03, 0.12, 0.05, 0.03, 0.05, 0.05, 0.12][i + 3];
      add(limb(s - i * 0.165, w, n, 0, 0.24, 0.36, 0, 0.18 - l, 0.38, 0.085, abs(i) === 2 || i === 3 ? 0.035 : 0.06), 4);
      const j = every(s - 0.42, 3, 0.15);
      add(limb(j, t, n, 0, -0.36, 0.34, 0, -0.24, 0.38, 0.08, 0.055), 4);
      add(tube(s, t, n, [0.24, -0.16, 0.16, 0.12, 0.02, -0.24, 0.32, 0.15, -0.26, -0.2, 0.44, 0.19, -0.5, -0.18, 0.5, 0.17]), 5);
    }
  }
  return dist();
}, { step: 0.55, defaults: { tooth: '#e8e4da', eye: '#f1efec', ear: '#1d1a1c' } });

// --- Bad Habit Caps: The Nar ----------------------------------------------------------------------
// A pale skull face in a hood, goggles pushed up on the brow, a respirator with two round filters over the mouth.

const NAR_SOCKET = [0.19, 0.16, 0.32, 0.32, 0.58, 0.5, 0.67, 0.42, 0.68, 0.18, 0.6, 0.1, 0.32, 0.09];

model('95a1cef9', 'Bad Habit Caps', 'The Nar', 'body face socket goggle lens mask filter grille knob', { socket: 'body', lens: 'goggle', filter: 'mask', grille: 'mask', knob: 'filter' }, (X, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, x = X / (0.93 + 0.09 * smooth(-0.35, 0.35, v)), ax = abs(x);
  begin();
  add(smax(wedge(x, y, z, 0.98, 0.16, 1.6, 0.28, 0.12), hypot(x, max(v + 0.25, 0)) - 1.27, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (n > -0.3) {
    // The hood stands up as a rim around the face, rounder over the top, with folds below the chin.
    const rim = smax(rect(x, v + 0.04, 0.88, 0.94, 0.16), hypot(x, max(v + 0.25, 0)) - 1.16, 0.08);
    melt(hypot(rim, n - 0.3) - 0.105, 0.05, 0);
    melt(tube(x, v, n, [-0.8, -0.82, 0.26, 0.08, -0.1, -0.98, 0.32, 0.07, 0.8, -0.86, 0.26, 0.08]), 0.05, 0);
    // Skull: a flat brow over two angry sockets, cheekbones below them.
    if (rim < 0.02) {
      add(smax(smax(rim + 0.06, n - 0.56 + 0.16 * x * x, 0.05), -0.2 - v, 0.08), 1);
      carve(smax(poly(ax, v, NAR_SOCKET), 0.26 - n, 0.03), 0.03, 2);
      melt(limb(ax, v, n, 0.05, 0.08, 0.6, 0.4, 0.62, 0.54, 0.05, 0.07), 0.03, 1);
    }
    // Goggles bent over the brow, with a gathered strap at each end.
    const p = (ax - 0.46) * 0.93 - (v - 0.72) * 0.37, q = (v - 0.72) * 0.93 + (ax - 0.46) * 0.37, g = n - 0.68 + 0.3 * ax;
    add(tube(ax, v, n, [0, 0.84, 0.6, 0.08, 0.46, 0.74, 0.52, 0.09, 0.84, 0.52, 0.42, 0.08]), 3);
    add(smax(rect(p, q, 0.3, 0.155, 0.08), abs(g - 0.05) - 0.12, 0.05), 3);
    if (g > 0.08) { sink(rect(p, q, 0.21, 0.085, 0.05), 0.03, 4, 0.02); }
    add(ball(ax - 0.84, v - 0.53, n - 0.45, 0.1), 3);
    add(ball(ax - 0.92, v - 0.42, n - 0.4, 0.075), 3);
    // Respirator: a muzzle with breathing holes, two studs, a valve, and the filters turned outwards.
    if (v < 0.3) {
      add(smin(egg(x, v + 0.46, n - 0.3, 0.68, 0.42, 0.34), limb(x, v, n, 0, 0.02, 0.52, 0, -0.4, 0.6, 0.15, 0.2), 0.1), 5);
      if (n > 0.6) sink(hypot(every(x, 3, 0.1), every(v + 0.2, 3, 0.115)) - 0.03, 0.05, 7, 0.01);
      add(ball(ax - 0.14, v - 0.04, n - 0.66, 0.085), 8);
      const a = (ax - 0.47) * 0.88 - (n - 0.56) * 0.47, t = (n - 0.56) * 0.88 + (ax - 0.47) * 0.47, b = v + 0.28;
      add(smax(disc(a, b, 0.29, 0.34), abs(t) - 0.17, 0.09), 6);
      carve(smax(disc(a, b, 0.185, 0.235), 0.06 - t, 0.02), 0.02, 7);
      if (disc(a, b, 0.2, 0.25) < 0) add(max(disc(a, b, 0.195, 0.245), hypot(every(b, 4, 0.115), t - 0.07) - 0.038), 7);
      add(smax(hypot(x, v + 0.5) - 0.13, abs(n - 0.74) - 0.09, 0.05), 5);
      add(ball(x, v + 0.5, n - 0.82, 0.085), 8);
      add(limb(ax, v, n, 0.7, -0.62, 0.4, 0.82, -0.62, 0.48, 0.1, 0.075), 8);
    }
  }
  return dist();
}, { step: 0.7 });

// --- P.Craft Studio: Limited Raffle: LeOni --------------------------------------------------------
// A guardian lion rolled up into a ball of ropes: dreadlocks fanned out behind a small horned
// mask that glares over a fanged grin, with a peg sticking out at each corner of the mouth.

const LEONI_HORN = [0.36, 0.2, 0.58, 0.12, 0.5, 0.36, 0.72, 0.135, 0.55, 0.62, 0.78, 0.1, 0.52, 0.84, 0.76, 0.055, 0.57, 0.97, 0.76, 0.015];

model('fb56c42e', 'P.Craft Studio', 'Limited Raffle - LeOni', 'body braid lock cuff horn crest brow face eye lip roll tuft', { braid: 'body', cuff: 'horn', crest: 'face', brow: 'crest', lip: 'horn', roll: 'horn', tuft: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The ball of the body, wound with two rows of rope around the mane.
  add(smax(smax(box(x, y - 0.02, z - 0.66, 1.02, 0.98, 0.9, 0.5), n - 0.5, 0.4), hypot(x, v - 0.02) - 1.12, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.38;
  const w = v - 0.12, r = hypot(x, w), th = atan2(x, w);
  if (dist() < 0.1) {
    const k = r - 0.98 + 0.42 * smooth(0.2, -0.7, n), a = abs(((k / 0.23 + 20.5) % 1) - 0.5);
    swell(0.05 * (0.5 - a) * 2 + 0.018 * sin(th * 30 + k * 14) - 0.02);
    if (k < 0.04 && k > -0.24) paint(-1, 1);
  }
  if (n > -0.45) {
    // Dreadlocks: nine cords over the crown, banded here and there.
    if (w > -0.35) {
      const i = clamp(round(th / 0.44), -4, 4), d = th - i * 0.44, h = 0.62 - 0.5 * r * r + 0.05 * (i & 1), len = 0.96 - 0.08 * (i & 1);
      add(egg(x, v - 0.14, n + 0.1, 0.84, 0.82, 0.56), 2);
      const lock = hypot(r * sin(d), n - h, max(0, r - len), max(0, 0.24 - r)) * 0.75 - 0.055 - 0.075 * r;
      const at = 0.58 + 0.13 * ((i * 7 + 28) % 3);
      add(lock, abs(r - at) < 0.06 ? 3 : 2);
    }
    // Side cuffs and the paws under the chin.
    add(limb(ax, v, n, 0.74, 0.0, 0.42, 0.88, -0.04, 0.26, 0.09, 0.09), 3);
    add(limb(ax, v, n, 0.74, -0.18, 0.42, 0.88, -0.22, 0.26, 0.09, 0.09), 1);
    add(egg(ax - 0.68, v + 0.88, n - 0.14, 0.24, 0.18, 0.24), 0);
    if (n > 0.1 && v < 0.5) {
      // The mask.
      add(egg(x, v + 0.18, n - 0.4, 0.58, 0.46, 0.3), 7);
      add(smax(poly(ax, v, [0, 0.44, 0.17, 0.42, 0.26, 0.28, 0.52, 0.2, 0.46, 0.04, 0.2, 0.06, 0.0, 0.0]) - 0.02, abs(n - 0.68 + 0.4 * ax * ax) - 0.13, 0.05), 5);
      carve(egg((ax - 0.29) * 0.94 + (v + 0.13) * 0.34, (v + 0.13) * 0.94 - (ax - 0.29) * 0.34, n - 0.72, 0.24, 0.125, 0.18), 0.02, 2);
      add(egg((ax - 0.29) * 0.94 + (v + 0.13) * 0.34, (v + 0.13) * 0.94 - (ax - 0.29) * 0.34, n - 0.62, 0.18, 0.09, 0.1), 8);
      add(tube(ax, v, n, [0.07, -0.04, 0.78, 0.05, 0.2, 0.07, 0.78, 0.065, 0.36, 0.04, 0.72, 0.06, 0.7, 0.2, 0.52, 0.045]), 6);
      melt(limb(x, v, n, 0, 0.04, 0.7, 0, -0.2, 0.8, 0.065, 0.1), 0.04, 7);
      melt(egg(ax - 0.12, v + 0.23, n - 0.72, 0.11, 0.07, 0.1), 0.03, 7);
      melt(egg(ax - 0.36, v + 0.27, n - 0.6, 0.18, 0.1, 0.12), 0.04, 7);
      // Grin, with a fang curling up at each corner.
      add(tube(ax, v, n, [0, -0.4, 0.74, 0.075, 0.24, -0.41, 0.7, 0.08, 0.44, -0.38, 0.6, 0.085, 0.53, -0.2, 0.62, 0.02]), 9);
      if (n > 0.72 && abs(v + 0.4) < 0.1) carve(max(abs(every(ax, 4, 0.11)) - 0.012, 0.76 - n), 0.01, 9);
      add(egg(x, v + 0.54, n - 0.52, 0.42, 0.13, 0.2), 7);
      // Beard in points.
      for (let i = 0; i < 3; i++) add(limb(ax, v, n, 0.2 * i, -0.6 + 0.05 * i, 0.62 - 0.07 * i, 0.22 * i, -0.8 + 0.09 * i, 0.6 - 0.08 * i, 0.12, 0.035), 11);
      // Pegs.
      const p = (ax - 0.6) * 0.78 + (n - 0.5) * 0.62, q = (n - 0.5) * 0.78 - (ax - 0.6) * 0.62;
      add(smax(hypot(q, v + 0.44) - 0.15, abs(p - 0.02) - 0.1, 0.04), 2);
      add(smax(hypot(q, v + 0.44) - 0.125, abs(p - 0.16) - 0.2, 0.05), 10);
    }
    add(tube(ax, v, n, LEONI_HORN), 4);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: LeOni', step: 0.6 });

// --- MelonKeys: SS DMG ----------------------------------------------------------------------------
// The magician girl's head again: a wide face right down to the desk with big glossy eyes, a hat brim that slopes
// down to one side, the hat's ribbed tip folded flat on top and tucked into a ring, a book and a rolled sweet at her chin.

const SSDMG_BRIM = [-1.05, -0.08, -0.9, 0.56, 0.74, 0.7, 0.94, 0.5, 0.46, 0.12, 0.52, 0.34, 0.14, 0.26];

model('698be0c2', 'MelonKeys', 'SS DMG', 'body top rib ring mane face lash eye cheek book candy collar glint pupil lip', { top: 'body', rib: 'top', ring: 'rib', cheek: 'lash', candy: 'book', collar: 'body', lip: 'cheek' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.34, 1.4, 0.22, 0.24), v - 1.0, 0.2), 4);
  if (dist() > 0.75) return dist() - 0.45;
  if (dist() < 0.06 && v < 0.3 && z > 0.12) swell(0.016 * sin((ax + 0.1 * v) * 34));
  paint(0.32 + 0.1 * x - v, 1);
  if (n > -0.5) {
    if (n > 0 && v < 0.5) {
      // Face, with eyes that lean out a little: lash, iris, dark pupil and two glints.
      add(smax(egg(x, v + 0.45, n + 0.2, 1.04, 1.02, 0.84), rect(x, v + 0.42, 0.74, 0.62, 0.32), 0.08), 5);
      for (const s of [-1, 1]) {
        const p = x - s * 0.37, q = v + 0.22;
        if (p * s < -0.37) continue;
        add(egg(p - s * 0.05, q - 0.04, n - 0.54, 0.255, 0.265, 0.09), 6);
        paint(max(p * s * 0.8 - q * 0.6 - 0.08, 0.4 - n), 5);
        add(egg(p, q, n - 0.58, 0.2, 0.225, 0.09), 7);
        paint(max(disc(p, q - 0.06, 0.115, 0.115), 0.6 - n), 13);
        add(egg(p + 0.06, q - 0.085, n - 0.65, 0.08, 0.085, 0.05), 12);
        add(egg(p - 0.07, q + 0.09, n - 0.64, 0.045, 0.045, 0.04), 12);
      }
      add(egg(x - 0.02, v + 0.74, n - 0.585, 0.12, 0.06, 0.05), 14);
      add(ball(ax - 0.55, v + 0.57, n - 0.46, 0.1), 8);
      // Fringe: a long point between the eyes, shorter locks around it.
      add(limb(x, v, n, -0.14, 0.26, 0.56, 0.12, -0.22, 0.74, 0.19, 0.03), 4);
      add(limb(x, v, n, 0.2, 0.22, 0.56, 0.14, -0.16, 0.74, 0.12, 0.03), 4);
      add(limb(x, v, n, 0.46, 0.26, 0.5, 0.84, -0.06, 0.42, 0.15, 0.09), 4);
      add(limb(x, v, n, -0.42, 0.12, 0.5, -0.8, -0.1, 0.42, 0.1, 0.08), 4);
    }
    // Locks beside the face.
    const wave = 0.014 * sin((ax + v * 0.14) * 44) * smooth(0.05, 0.25, z);
    add(limb(ax, v, n, 0.86, 0.2, 0.26, 0.88, -1.0, 0.2, 0.2, 0.17) - wave, 4);
    // Collar, open book, sweet.
    if (v < -0.45) {
      add(tube(ax, v, n, [0, -1.0, 0.42, 0.11, 0.62, -0.95, 0.32, 0.11]), 11);
      const p = (x + 0.36) * 0.96 - (v + 0.93) * 0.28, q = (v + 0.93) * 0.96 + (x + 0.36) * 0.28, g = n - 0.5 - 0.25 * abs(p + 0.08);
      add(smax(rect(p, q, 0.33, 0.17, 0.03), abs(g) - 0.1, 0.03), 9);
      add(smax(rect(p + 0.08, q, 0.04, 0.185, 0.02), abs(g) - 0.12, 0.02), 9);
      add(coil(p - 0.13, q, g - 0.1, 0.1, 1.4, 0.026), 9);
      const a = x - 0.6, b = v + 0.88;
      add(smax(hypot(a, b) - 0.225, abs(n - 0.48) - 0.1, 0.07), 10);
      add(coil(a, b, n - 0.59, 0.17, 1.6, 0.048), 10);
    }
    // The brim: one broad band, low on the left, with a hook cut into its short end.
    if (v > -0.25) {
      const out = 0.69 - 0.34 * x * x;
      add(smax(poly(x, v, SSDMG_BRIM) - 0.02, abs(n - out) - 0.1, 0.05), 0);
      // The tip, folded over to the right: a smooth pouch, then ribs, then the ring.
      const crown = min(limb(x, v, n, -0.5, 0.74, 0.34, 0.5, 0.74, 0.42, 0.33, 0.24), egg(x + 0.32, v - 0.78, n - 0.42, 0.52, 0.3, 0.34));
      const t = x - 0.3 * (n - 0.4) + 0.1, f = abs(t - 0.2 * round(t / 0.2));
      const ribs = t > -0.06 && f < 0.055;
      melt(crown - (t > -0.1 ? 0.035 * smooth(0.09, 0.0, f) : 0), 0.02, ribs ? 2 : 1);
      const a = (x - 0.92) * 0.94 + (n - 0.36) * 0.34, b = (n - 0.36) * 0.94 - (x - 0.92) * 0.34;
      add(smax(hypot(v - 0.62, b) - 0.29, abs(a) - 0.1, 0.06), 3);
      carve(smax(hypot(v - 0.62, b) - 0.19, 0.05 - a, 0.02), 0.02, 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { face: '#f4d8cc', glint: '#fbf8f6', pupil: '#2c2028' } });

// --- T-Art Universe: Drake ------------------------------------------------------------------------
// A stubby dragon: a wide low jaw with tusks standing on it, a gem between two hollow pits under
// heavy brows, and above them a glass visor in a machined frame with two horns and a badge on top.

const DRAKE_GLASS = [0, 0.5, 0.3, 0.5, 0.42, 0.56, 0.84, 0.56, 0.86, 0.4, 0.62, 0.22, 0.86, 0.06, 0.82, -0.12, 0.42, -0.14, 0.16, 0.02, 0, 0.02];
const DRAKE_JAW = [0, -0.86, 0.6, 0.135, 0.38, -0.76, 0.56, 0.13, 0.76, -0.54, 0.32, 0.13];
const DRAKE_MOUTH = [0, -0.7, 0.62, 0.1, 0.38, -0.6, 0.56, 0.09, 0.76, -0.4, 0.33, 0.08];
const DRAKE_LIP = [0, -0.56, 0.62, 0.11, 0.38, -0.51, 0.58, 0.1, 0.78, -0.29, 0.34, 0.12];

model('20c4ae42', 'T-Art Universe', 'Drake', 'body frame visor horn badge fang gem spike mouth pit', { frame: 'body', horn: 'body', badge: 'horn', fang: 'badge', gem: 'badge', spike: 'gem', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(cap(x, y, z, 0.9, 0.1, 0, 1.4), n - 0.26, 0.1), v - 0.8, 0.1), v > -0.14 ? 1 : 0);
  if (dist() > 0.75) return dist() - 0.45;
  if (n > -0.6) {
    // Frame with a bolted plate on each side.
    add(box(x, v - 0.24, n - 0.18, 0.94, 0.42, 0.24, 0.06), 1);
    add(box(ax - 0.96, v - 0.22, n - 0.16, 0.08, 0.26, 0.2, 0.03), 1);
    add(box(ax - 1.02, v - 0.22, n - 0.16, 0.06, 0.15, 0.13, 0.03), 4);
    if (n > 0) {
      const g = poly(ax, v, DRAKE_GLASS);
      carve(smax(g - 0.03, 0.34 - n, 0.03), 0.02, 1);
      add(smax(g, egg(x, v - 0.2, n - 0.0, 1.3, 0.9, 0.52), 0.04), 2);
      // Points that bite into the glass from either side, and the badge.
      add(smax(poly(ax, v, [0.96, 0.4, 0.58, 0.22, 0.96, 0.05]), abs(n - 0.4) - 0.14 + 0.2 * abs(v - 0.22), 0.03), 5);
      add(smax(poly(ax, v, [0, 0.74, 0.3, 0.74, 0.36, 0.62, 0.2, 0.52, 0, 0.42]), abs(n - 0.44) - 0.12, 0.05), 4);
      if (n > 0.5) raise(hypot(ax - 0.2, v - 0.64) - 0.03, 0.03, 4, 0.01);
    }
    // Horns.
    add(tube(ax, v, n, [0.54, 0.7, 0.24, 0.2, 0.55, 0.86, 0.34, 0.15, 0.51, 1.06, 0.4, 0.045]) - 0.008 * sin(v * 40), 3);
  }
  if (v < 0.2) {
    // Shoulders and feet, set back from the face.
    melt(egg(x, v + 0.52, n - 0.08, 1.0, 0.42, 0.38), 0.05, 0);
    add(egg(ax - 0.76, v + 0.98, n - 0.22, 0.25, 0.17, 0.27), 0);
    // The jaw: right across the front, sagging to a point in the middle.
    add(tube(ax, v, n, DRAKE_JAW), 0);
    if (n > 0.1) add(tube(ax, v, n, DRAKE_MOUTH), 8);
    // The snout above it: lip, narrow nose, and a brow on either side of the gem.
    add(tube(ax, v, n, DRAKE_LIP), 0);
    melt(tube(x, v, n, [0, -0.16, 0.58, 0.2, 0, -0.38, 0.72, 0.15, 0, -0.55, 0.78, 0.115]), 0.06, 0);
    melt(tube(ax, v, n, [0.16, -0.1, 0.68, 0.1, 0.36, -0.12, 0.7, 0.12, 0.54, -0.27, 0.56, 0.1]), 0.04, 0);
    melt(egg(ax - 0.31, v + 0.32, n - 0.5, 0.28, 0.22, 0.2), 0.04, 0);
    if (dist() < 0.05 && material() === 0) swell(0.03 * (noise(x * 8, v * 8, n * 8, 3) - 0.5));
    // Each pit is a dark hollow inside a raised rim.
    if (n > 0.3) {
      const hole = disc(ax - 0.31, v + 0.31, 0.135, 0.115);
      melt(hypot(hole - 0.03, n - 0.68) - 0.05, 0.03, 0);
      carve(max(hole, 0.6 - n), 0.02, 9);
    }
    // Gem, and two tusks a side.
    const d = (ax / 0.17 + abs(v + 0.1) / 0.21 + max(0, n - 0.8) / 0.2 - 1) * 0.1;
    add(max(d, 0.5 - n), 6);
    add(limb(ax, v, n, 0.68, -0.46, 0.5, 0.68, -0.22, 0.62, 0.105, 0.03), 7);
    add(limb(ax, v, n, 0.47, -0.54, 0.64, 0.47, -0.37, 0.76, 0.075, 0.025), 7);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { visor: '#40a0a0', pit: '#1c1a20' } });

// --- Crystal Pieces: Shenrong ---------------------------------------------------------------------
// A fat little dragon, more toad than snake: a grin right round the head, red eyes under a
// scowl, fins for ears, a crest between two short antlers, and the wishing ball held against a pale belly.

const SHENRONG_ARM = [0.94, -0.24, 0.06, 0.17, 0.92, -0.46, 0.34, 0.15, 0.56, -0.44, 0.68, 0.1];

model('46159355', 'Crystal Pieces', 'Shenrong', 'body lip belly eye pupil crest antler ear tooth claw collar orb', { lip: 'belly', antler: 'crest', ear: 'crest', claw: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y - 0.02, z - 0.42, 0.98, 0.94, 0.54, 0.46), 0);
  if (min(dist(), egg(x, v - 0.4, n + 0.02, 1.02, 0.66, 0.72)) > 0.5) return min(dist(), egg(x, v - 0.4, n + 0.02, 1.02, 0.66, 0.72)) - 0.42;
  // Belly in soft folds, legs, toes.
  if (v < 0.4) add(egg(x, v + 0.6, n - 0.28, 0.74, 0.5, 0.5) - 0.012 * sin((v + 0.12 * x * x) * 40), 2);
  if (v < 0.2) add(egg(ax - 0.78, v + 0.8, n - 0.12, 0.26, 0.28, 0.34), 0);
  if (v < -0.6) add(egg(every(ax - 0.7, 3, 0.16), v + 1.0, n - 0.42, 0.085, 0.09, 0.13), 9);
  // The head is as wide as the key.
  add(egg(x, v - 0.4, n + 0.02, 1.02, 0.6, 0.72), 0);
  melt(egg(x, v - 0.86, n + 0.12, 0.7, 0.24, 0.5), 0.1, 0);
  if (n > -0.35) {
    // Lower lip, then the upper jaw resting on it; the corners of the mouth turn up.
    add(tube(ax, v, n, [0, -0.06, 0.6, 0.18, 0.5, -0.06, 0.52, 0.2, 0.86, 0.18, 0.2, 0.19]), 1);
    add(tube(ax, v, n, [0, 0.2, 0.62, 0.18, 0.46, 0.18, 0.54, 0.16, 0.9, 0.4, 0.16, 0.15]), 0);
    if (n > 0) {
      melt(egg(x, v - 0.3, n - 0.68, 0.36, 0.18, 0.2), 0.08, 0);
      carve(egg(ax - 0.17, v - 0.31, n - 0.88, 0.05, 0.035, 0.05), 0.02, 0);
      add(limb(ax, v, n, 0.42, 0.08, 0.72, 0.42, -0.06, 0.77, 0.06, 0.03), 8);
      add(limb(ax, v, n, 0.57, 0.1, 0.66, 0.58, -0.03, 0.71, 0.055, 0.025), 8);
      // Eyes, tilted, under a thick brow.
      const p = (ax - 0.52) * 0.95 + (v - 0.52) * 0.31, q = (v - 0.52) * 0.95 - (ax - 0.52) * 0.31;
      add(egg(p, q, n - 0.5, 0.27, 0.225, 0.21), 3);
      paint(egg(p + 0.05, q, n - 0.7, 0.1, 0.115, 0.14), 4);
      melt(tube(ax, v, n, [0.14, 0.42, 0.72, 0.09, 0.4, 0.64, 0.64, 0.085, 0.72, 0.76, 0.42, 0.09]), 0.05, 0);
      // The crest: a fan of points between the brows.
      if (v > 0.4) {
        add(limb(ax, v, n, 0, 0.66, 0.62, 0, 1.1, 0.58, 0.16, 0.03), 5);
        add(limb(ax, v, n, 0.05, 0.66, 0.61, 0.2, 1.0, 0.56, 0.14, 0.03), 5);
        add(limb(ax, v, n, 0.08, 0.64, 0.6, 0.3, 0.84, 0.56, 0.12, 0.03), 5);
      }
    }
    // Arms around the ball, over a winged collar.
    add(tube(ax, v, n, SHENRONG_ARM), 0);
    if (n > 0) {
      add(egg(every(v + 0.45, 3, 0.09), ax - 0.42, n - 0.74, 0.04, 0.07, 0.05), 9);
      add(smax(poly(ax, v, [0, -0.2, 0.34, -0.22, 0.78, -0.12, 0.62, -0.42, 0.3, -0.5, 0, -0.5]) - 0.02, abs(n - 0.76 + 0.26 * ax) - 0.08, 0.05), 10);
      add(ball(x, v + 0.52, n - 0.78, 0.27), 11);
    }
  }
  // Antlers and fins.
  if (v > 0.5) add(tube(ax, v, n, [0.42, 0.86, 0.26, 0.12, 0.5, 1.02, 0.3, 0.1, 0.46, 1.14, 0.34, 0.06]), 6);
  if (v > 0.5) add(limb(ax, v, n, 0.5, 1.0, 0.3, 0.66, 1.06, 0.3, 0.09, 0.05), 6);
  if (ax > 0.5 && v > 0.2) {
    add(limb(ax, v, n, 0.84, 0.62, 0.02, 1.0, 1.04, -0.02, 0.14, 0.03), 7);
    add(limb(ax, v, n, 0.84, 0.62, 0.02, 1.13, 0.86, -0.02, 0.14, 0.03), 7);
    add(limb(ax, v, n, 0.84, 0.62, 0.02, 1.13, 0.66, -0.02, 0.13, 0.03), 7);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#e02c30', pupil: '#241418', tooth: '#f4f0e6', orb: '#f08c1c' } });

// --- Zy.cap: Herold -------------------------------------------------------------------------------
// A calf with a fat smooth muzzle as wide as the key, in a torn mask with buttons sewn on for eyes; three stubby horns,
// a combed forelock and a mane round the back. It rests its chin on a low base wrapped in crossed straps.

model('91a9fee5', 'Zy.cap', 'Herold', 'body strap face mask button horn hair mane eye ear bead stitch', { hair: 'mask', mane: 'hair', ear: 'face', bead: 'mask', strap: 'body', button: 'eye', horn: 'strap' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The base, and the straps on it: one right round under the chin, two crossing on each side.
  add(cap(x, y, z, 0.9, 0.14, 0, 0.56), 0);
  // Head: a cushion, bare in front, covered by the mask from the brow back.
  const head = smax(egg(x, v + 0.13, n - 0.18, 1.06, 1.02, 0.68), box(x, y + 0.03, z - 0.86, 0.98, 1.04, 0.56, 0.42), 0.12), far = min(dist(), head);
  if (far > 0.7) return far - 0.5;
  if (dist() < 0.12 && z > 0.04 && z < 0.6) raise(min(line(ax > abs(y) ? abs(y) : ax, z, 0, 0.3, 0.6, 0.54, 0.085), line(ax > abs(y) ? abs(y) : ax, z, 0, 0.3, 0.5, 0.0, 0.085)), 0.045, 1);
  add(box(x, y, z - 0.5, 0.95, 0.95, 0.08, 0.075), 1);
  // Mane: loose curls round the back and halfway down the sides.
  if (y > -0.3) add(box(x, y - 0.42, z - 0.7, 1.0, 0.56, 0.36, 0.26) - 0.05 * sin(z * 17 + 3 * sin((ax + y) * 6)), 7);
  add(head, 2);
  add(limb(ax, v, n, 0.8, 0.18, 0.3, 1.13, 0.08, 0.2, 0.15, 0.11), 9);
  if (head < 0.5 && v > -0.6) {
    // The torn edge comes to a point between the eyes.
    const tear = -0.2 + 0.36 * smooth(0.02, 0.34, ax) - 0.12 * smooth(0.6, 0.95, ax) + 0.03 * sin(ax * 30);
    add(smax(head - 0.05, tear - v, 0.03), 3);
    // Buttons with their stitches, a row of beads under each.
    const p = ax - 0.62, q = v - 0.42, h = n - 0.62;
    melt(egg(p, q, h, 0.32, 0.3, 0.16), 0.1, 3);
    add(smax(hypot(p, q) - 0.21, abs(h - 0.13) - 0.06, 0.04), 4);
    if (h > 0.08 && hypot(p, q) < 0.15) paint(min(abs(p), abs(q)) - 0.034, 11);
    add(min(ball(ax - 0.48, v - 0.13, n - 0.77, 0.065), ball(ax - 0.62, v - 0.1, n - 0.71, 0.065), ball(ax - 0.75, v - 0.13, n - 0.6, 0.065)), 10);
    // Eyes.
    add(egg(ax - 0.57, v + 0.17, n - 0.74, 0.14, 0.155, 0.08), 8);
    // Forelock in leaves, combed forward between the buttons.
    if (v > 0.2) {
      add(limb(x, v, n, -0.14, 0.82, 0.56, -0.32, 0.54, 0.76, 0.2, 0.05), 6);
      add(limb(x, v, n, 0.18, 0.84, 0.56, 0.32, 0.6, 0.76, 0.2, 0.05), 6);
      add(limb(x, v, n, -0.04, 0.8, 0.64, -0.12, 0.36, 0.86, 0.2, 0.05), 6);
      add(limb(x, v, n, 0.12, 0.78, 0.68, 0.14, 0.44, 0.88, 0.17, 0.05), 6);
    }
  }
  if (v < -0.3) carve(ball(ax - 0.13, v + 0.6, n - 0.77, 0.045), 0.02, 2);
  // Two short horns behind the buttons, a twisted one in the middle.
  add(tube(ax, v, n, [0.62, 0.68, 0.42, 0.19, 0.67, 0.84, 0.5, 0.15, 0.68, 1.0, 0.56, 0.06]), 5);
  const t = clamp((v - 0.86) / 0.42), a = n - 0.42 - 0.1 * t;
  if (v > 0.5) add(max(hypot(x, a) - 0.21 + 0.17 * t + 0.02 * sin(v * 55 + 2 * atan2(x, a)), v - 1.26, 0.76 - v) * 0.8, 5);
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#1d1c20', stitch: '#eef0ee' } });

// --- Animech: Ricko -------------------------------------------------------------------------------
// A cross boy looking out of an armoured animal suit: its eared head with a blunt snout is his
// hood, the lower jaw his chin guard, with plates hung on both sides. His round face fills the lower half.

model('ff1f7ee0', 'Animech', 'Ricko', 'body ear tip lamp snout nose face brow eye guard pad chest white pupil', { ear: 'body', tip: 'ear', nose: 'tip', brow: 'body', guard: 'snout', pad: 'ear', chest: 'pad' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.22, 1.4, 0.34, 0.18), (ax + 0.55 * v) * 0.876 - 1.05, 0.14), 0);
  if (dist() > 0.8) return dist() - 0.45;
  if (n > -0.5) {
    // Plates on the shoulders of the hood and long pads at the cheeks.
    const p = (ax - 0.88) * 0.97 - (v + 0.42) * 0.24, q = (v + 0.42) * 0.97 + (ax - 0.88) * 0.24;
    add(box(p, q, n - 0.2, 0.13, 0.4, 0.28, 0.05), 10);
    add(box(p + 0.02, q, n - 0.42, 0.07, 0.27, 0.12, 0.03), 2);
    const a = (ax - 0.8) * 0.86 + (v - 0.3) * 0.5, b = (v - 0.3) * 0.86 - (ax - 0.8) * 0.5;
    add(box(a, b, n - 0.22, 0.11, 0.21, 0.2, 0.04), 1);
    add(box(a, b - 0.12, n - 0.25, 0.1, 0.08, 0.2, 0.03), 2);
    if (n > -0.1) {
      // The animal: brow ridge, slanted lamps for eyes, a blunt snout with its nose on top.
      melt(egg(x, v - 0.48, n - 0.28, 0.76, 0.5, 0.4), 0.08, 0);
      melt(tube(ax, v, n, [0.14, 0.64, 0.66, 0.09, 0.4, 0.76, 0.58, 0.09, 0.64, 0.62, 0.42, 0.08]), 0.05, 0);
      const e = (ax - 0.42) * 0.96 + (v - 0.52) * 0.28, f = (v - 0.52) * 0.96 - (ax - 0.42) * 0.28;
      add(egg(e, f, n - 0.58, 0.18, 0.1, 0.13), 3);
      add(smax(poly(ax, v, [0, 0.62, 0.14, 0.58, 0.29, 0.3, 0.28, 0.12, 0.13, -0.02, 0, -0.03]) - 0.02, n - 0.98 + 0.45 * ax + 0.25 * abs(v - 0.2), 0.08), 4);
      add(egg(x, v - 0.5, n - 0.84, 0.16, 0.15, 0.14), 5);
      // His face, set back inside the hood, with half-closed eyes under slabs of brows.
      const w = disc(x, v + 0.36, 0.66, 0.54);
      if (v < 0.25) {
        melt(hypot(w - 0.04, n - 0.44) - 0.1, 0.06, 0);
        carve(max(w, 0.36 - n), 0.03, 0);
        add(smax(egg(x, v + 0.36, n - 0.22, 0.76, 0.66, 0.4), w + 0.01, 0.04), 6);
        const s = ax - 0.29, t = v + 0.36;
        add(egg(s, t, n - 0.56, 0.215, 0.19, 0.075), 12);
        if (n > 0.56) { paint(hypot(s + 0.02, t - 0.01) - 0.148, 8); paint(hypot(s + 0.02, t - 0.01) - 0.06, 13); paint(hypot(x < 0 ? s : s + 0.09, t - 0.06) - 0.04, 12); }
        add(box((ax - 0.31) * 0.94 + (v + 0.17) * 0.34, (v + 0.17) * 0.94 - (ax - 0.31) * 0.34, n - 0.63, 0.25, 0.085, 0.09, 0.03), 7);
        melt(egg(x, v + 0.46, n - 0.62, 0.06, 0.05, 0.07), 0.04, 6);
        sink(line(ax, v, 0, -0.6, 0.18, -0.66, 0.03), 0.05, 0, 0.01);
      }
      // Chin guard, bowed like a moustache, and the collar under it.
      add(tube(ax, v, n, [0, -0.77, 0.7, 0.085, 0.18, -0.73, 0.7, 0.085, 0.4, -0.84, 0.6, 0.09, 0.68, -0.52, 0.46, 0.08]), 9);
      if (v < -0.66) {
        add(smax(poly(ax, v, [0, -0.78, 0.22, -0.82, 0.28, -1.22, 0, -1.22]), n - 0.54 - 0.02 * sin(v * 46), 0.04), 11);
        add(smax(poly(ax, v, [0.34, -0.88, 0.56, -0.82, 0.74, -1.22, 0.46, -1.22]), n - 0.46, 0.04), 2);
      }
    }
  }
  // A plate let into each flank.
  if (ax > 0.6) {
    add(box(ax - 0.93, y - 0.2, z - 0.86, 0.08, 0.36, 0.24, 0.04), 10);
    add(box(ax - 0.95, y - 0.24, z - 0.42, 0.08, 0.42, 0.11, 0.04), 1);
  }
  // Short broad ears turned outwards and the small spike between them.
  const u = v - 0.84, g = ax - 0.56 - 0.5 * u;
  add(smax(smax((abs(g) - 0.29 * (1 - u / 0.42)) * 0.8, -u - 0.2, 0.04), abs(n - 0.22 - 0.2 * u) - 0.12, 0.07), u > 0.16 ? 2 : 1);
  add(limb(x, v, n, 0, 0.8, 0.46, 0, 1.06, 0.5, 0.12, 0.03), 2);
  return max(dist(), -z);
}, { step: 0.6, defaults: { face: '#f4dcc8', lamp: '#f1efec', white: '#f6f2ea', pupil: '#1f1c22' } });

// --- LandCaps: Capruda ----------------------------------------------------------------------------
// Garuda from Balinese carving: a huge smooth beak, open below its blunt hook, stands out of a square mask with
// feathered brows, a beaded band and a fan of leaves for a crown, and scrollwork all down the sides.

const CAPRUDA_RIDGE = [0, 0.12, 0.44, 0.14, 0, -0.06, 0.66, 0.24, 0, -0.24, 0.78, 0.25, 0, -0.42, 0.88, 0.13];

model('7b2cd5ef', 'LandCaps', 'Capruda', 'body crown band brow eye pupil cheek beak lower tongue scroll', { crown: 'body', band: 'crown', brow: 'crown', cheek: 'body', lower: 'beak', scroll: 'crown' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.97, 0.08, 1.5, 0.3, 0.1), v - 0.92, 0.1), 0);
  if (dist() > 0.8) return dist() - 0.45;
  // Scrolls carved into the sides.
  if (n < 0.26 && dist() < 0.12 && z > 0.05 && v < 0.84) {
    const s = ax > abs(y) ? y : x, p = ((s + 2.25) % 0.5) - 0.25, q = ((z + 0.14) % 0.46) - 0.23, r = hypot(p, q), h = sin(r * 27 + atan2(q, p));
    swell(0.04 * h);
    if (h > 0.1) paint(-1, 10);
  }
  if (n > -0.1) {
    melt(smax(egg(x, v + 0.2, n - 0.08, 1.04, 1.04, 0.44), rect(x, v + 0.16, 0.9, 0.74, 0.3), 0.06), 0.05, 6);
    // Crown: a leaf in the middle, a curl on either side and at the corners.
    if (v > 0.45) {
      add(smax(poly(ax, v, [0.1, 0.66, 0.34, 0.86, 0.36, 1.06, 0.16, 0.98]) - 0.03, abs(n - 0.42) - 0.08, 0.05), 1);
      add(smax(poly(ax, v, [0, 1.24, 0.15, 1.08, 0.22, 0.88, 0.14, 0.72, 0, 0.64]) - 0.03, abs(n - 0.47) - 0.13 + 0.3 * ax, 0.05), 1);
      sink(min(abs(x) - 0.025, line(ax, v, 0, 0.72, 0.15, 0.9, 0.025)), 0.05, 1, 0.02);
      add(coil(ax - 0.46, v - 0.88, n - 0.38, 0.13, 1.2, 0.06, 0.3), 1);
      add(coil(ax - 0.7, v - 0.88, n - 0.32, 0.12, 1.1, 0.055, 0.1), 1);
      add(coil(ax - 0.92, v - 0.86, n - 0.22, 0.12, 1.1, 0.055, 0.6), 1);
    }
    // The band sags between the corners, with a row of beads on it.
    const s = v - 0.62 - 0.08 * ax * ax, o = 0.5 - 0.2 * ax * ax;
    if (v > 0.3) {
      add(smax(max(abs(s) - 0.075, abs(n - o) - 0.09), ax - 0.98, 0.04), 2);
      add(hypot(every(x, 15, 0.13), s, n - o - 0.08) - 0.05, 2);
    }
    if (n > 0.1) {
      // Brows of swept feathers over narrowed eyes.
      const t = clamp((ax - 0.06) / 0.86), a = v - 0.3 - 0.22 * sin(2.8 * t) + 0.34 * t * t;
      if (v > -0.3) {
        add(smax(max(abs(a) - 0.1 - 0.07 * t, abs(n - 0.56 + 0.24 * t) - 0.1), abs(ax - 0.5) - 0.45, 0.05) - 0.028 * sin((ax * 0.7 + v) * 30), 3);
        const p = (ax - 0.4) * 0.97 + (v - 0.19) * 0.24, q = (v - 0.19) * 0.97 - (ax - 0.4) * 0.24;
        add(egg(p, q, n - 0.55, 0.2, 0.12, 0.12), 4);
        paint(disc(p + 0.02, q, 0.085, 0.1), 5);
      }
      // Folds curling round the beak to the chin.
      melt(tube(ax, v, n, [0.7, -0.08, 0.42, 0.06, 0.8, -0.32, 0.38, 0.07, 0.76, -0.6, 0.38, 0.07, 0.56, -0.8, 0.42, 0.05]), 0.05, 6);
      // The beak: one broad dome from between the eyes that hooks down a little in front, its edge arched
      // over the open mouth; a full lower beak meets it at the corners, with the tongue between.
      add(tube(ax, v, n, [0, -0.76, 0.66, 0.15, 0.3, -0.7, 0.56, 0.14, 0.6, -0.5, 0.36, 0.1]), 8);
      add(egg(x, v + 0.56, n - 0.44, 0.46, 0.16, 0.26), 9);
      const edge = -0.4 - 0.13 * max(0, 1 - ax / 0.2) - 0.12 * smooth(0.25, 0.62, ax);
      const beak = smin(egg(x, v + 0.36, n - 0.36, 0.7, 0.5, 0.36), tube(x, v, n, CAPRUDA_RIDGE), 0.4);
      add(smax(beak, (edge - v) * 0.7, 0.05), 7);
    }
    // Lower band with beads.
    const c = v + 0.96 - 0.1 * ax * ax, d = 0.38 - 0.12 * ax * ax;
    if (v < -0.6) {
      add(smax(max(abs(c) - 0.07, abs(n - d) - 0.09), ax - 0.97, 0.04), 2);
      add(hypot(every(x, 15, 0.13), c, n - d - 0.07) - 0.045, 2);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#f1efec', tongue: '#d83c34' } });

// --- KBK-KWK: Vandal: Chopped and Screwed ---------------------------------------------------------
// A wooden mask on a square key, sawn into three planks that no longer line up: four eyes, and a
// mouth that turns up again in halves on either side.

const VANDAL_L = -0.4, VANDAL_R = 0.34;

model('85f18eaa', 'KBK-KWK', 'Vandal - Chopped and Screwed', 'body mid eye slit pit mouth tooth', { mid: 'body', slit: 'eye', mouth: 'pit' }, (x, y, Q) => {
  // The top leans a little towards the typist.
  const side = x < VANDAL_L ? -1 : x > VANDAL_R ? 1 : 0, z = Q - 0.12 * y;
  begin();
  add(cap(x, y, z, 0.88, 0.05, 0, 0.98), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (dist() < 0.06) {
    const top = z > 0.88 || abs(y) > abs(x), u = top ? x : y;
    swell(0.008 * sin(u * 66 + 11 * noise(u * 2.5, (top ? y : z) * 1.6, 1, 4)) * noise(u * 9, (top ? y : z) * 2, 3, 6) * 1.6);
  }
  if (z > 0.55) {
    // The middle plank lies lower than the two outside.
    carve(max(abs(x - (VANDAL_L + VANDAL_R) / 2) - (VANDAL_R - VANDAL_L) / 2, 0.88 - z, -0.84 - y), 0.015, 1);
    if (!side && y > 0.42 && dist() < 0.05) swell(0.014 * sin(x * 60 + 8 * noise(x * 3, y * 1.6, 1, 5)));
    if (side) {
      const cx = side < 0 ? -0.68 : 0.63, r = hypot(x - cx, y - 0.2);
      melt(hypot(r - 0.215, z - 0.97) - 0.045, 0.04, 0);
      carve(max(r - 0.195, 0.76 - z), 0.02, 4);
      add(egg(x - cx, y - 0.2, z - 0.84, 0.19, 0.19, 0.11), 2);
      // The outer halves of the mouth.
      const mx = side < 0 ? -0.33 : 0.4, e = disc(x - mx, y + 0.46, 0.27, 0.27), cut = side < 0 ? x - VANDAL_L : VANDAL_R - x;
      melt(max(hypot(e, z - 0.98) - 0.06, cut), 0.03, 0);
      carve(max(e + 0.03, 0.82 - z, cut), 0.03, 0);
    } else {
      const u = x + 0.03, cx = u < 0 ? -0.35 : 0.3, r = hypot(x - cx, y - 0.2);
      melt(hypot(r - 0.215, z - 0.88) - 0.04, 0.04, 1);
      carve(max(r - 0.195, 0.68 - z), 0.02, 4);
      add(max(egg(x - cx, y - 0.2, z - 0.77, 0.19, 0.19, 0.11), abs(u) - 0.37), 3);
      // A short nose, then the mouth, wide open.
      melt(limb(u, y, z, 0, 0.3, 0.88, 0, -0.03, 0.96, 0.045, 0.085), 0.05, 1);
      melt(egg(abs(u) - 0.075, y + 0.06, z - 0.93, 0.06, 0.05, 0.08), 0.03, 1);
      const e = disc(u - 0.02, y + 0.46, 0.29, 0.29);
      melt(hypot(e, z - 0.95) - 0.065, 0.04, 1);
      carve(max(e + 0.035, 0.74 - z), 0.03, 4);
      add(egg(u - 0.02, y + 0.46, z - 0.72, 0.25, 0.25, 0.09), 5);
      const t = every(u - 0.02, 4, 0.11);
      add(egg(t, y + 0.33, z - 0.87, 0.05, 0.07, 0.08), 6);
      add(egg(t, y + 0.6, z - 0.86, 0.05, 0.055, 0.08), 6);
    }
  }
  return max(dist(), -Q);
}, { name: 'Vandal: Chopped and Screwed', step: 0.6, defaults: { pit: '#1a1518' } });

// --- Matae Keycaps: Goerita ------------------------------------------------------------------------
// An old octopus of a man in a hood: small hollow eyes, a wrinkled brow, and arms for a beard.

const goeritaRim = [-0.78, -0.12, 0.4, 0.1, -0.96, 0.12, 0.3, 0.12, -0.92, 0.52, 0.24, 0.12, -0.66, 0.86, 0.26, 0.13, -0.24, 0.98, 0.34, 0.12, -0.08, 0.86, 0.36, 0.09];
const goeritaRim2 = [-0.08, 0.86, 0.36, 0.09, 0.16, 1.02, 0.32, 0.12, 0.62, 0.92, 0.26, 0.12, 0.92, 0.52, 0.26, 0.11, 0.92, 0.14, 0.3, 0.1];
// Rounds the corners of a tube: the points in between are taken from a smooth curve through them.
const goeritaBend = (p) => {
  const o = [], q = (i, k) => p[clamp(i, 0, p.length / 4 - 1) * 4 + k];
  for (let i = 0; i < p.length / 4 - 1; i++) for (const t of [0, 0.5]) for (let k = 0; k < 4; k++) o.push(q(i, k) + 0.5 * t * (q(i + 1, k) - q(i - 1, k) + t * (2 * q(i - 1, k) - 5 * q(i, k) + 4 * q(i + 1, k) - q(i + 2, k) + t * (3 * q(i, k) - q(i - 1, k) - 3 * q(i + 1, k) + q(i + 2, k)))));
  return [...o, ...p.slice(-4)];
};
const goeritaArms = [
  [0.1, -0.14, 0.52, 0.08, 0.25, -0.32, 0.54, 0.12, 0.22, -0.62, 0.46, 0.115, 0.32, -1.0, 0.3, 0.09],
  [0.46, -0.16, 0.4, 0.08, 0.6, -0.36, 0.46, 0.13, 0.52, -0.66, 0.42, 0.125, 0.63, -1.0, 0.26, 0.1],
  [0.78, -0.08, 0.34, 0.1, 0.96, -0.36, 0.3, 0.14, 0.82, -0.68, 0.28, 0.12, 0.93, -0.98, 0.14, 0.09],
].map(goeritaBend);

model('3284148d', 'Matae Keycaps', 'Goerita', 'body hood eye pupil beard mouth', { hood: 'body', pupil: 'eye', beard: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.08, 1.34, 0.26, 0.1), 1);
  if (dist() > 0.55) return dist() - 0.45;
  if (n > -0.2) {
    // Inside the hood, a face like a soft bag, creased across the brow.
    carve(max(rect(x, v - 0.38, 0.8, 0.54, 0.42), 0.12 - n), 0.08, 1);
    add(egg(x, v - 0.16, n - 0.1, 0.84, 0.6, 0.38), 0);
    if (dist() < 0.06 && v > 0.3) swell(0.02 * sin((v + 0.3 * x * x) * 44) * smooth(0.34, 0.44, v) * smooth(0.8, 0.7, v));
    if (v > -0.35) {
      melt(min(tube(x, v, n, goeritaRim), tube(x, v, n, goeritaRim2)), 0.05, 1);
      // Eyes under a soft fold.
      melt(tube(ax, v, n, [0.1, 0.26, 0.48, 0.07, 0.36, 0.37, 0.46, 0.075, 0.62, 0.26, 0.38, 0.06]), 0.07, 0);
      melt(egg(x, v + 0.0, n - 0.44, 0.24, 0.28, 0.17), 0.1, 0);
      carve(egg(ax - 0.36, v - 0.15, n - 0.58, 0.175, 0.15, 0.2), 0.03, 2);
      add(ball(ax - 0.36, v - 0.15, n - 0.33, 0.15), 2);
      add(ball(ax - 0.36, v - 0.15, n - 0.43, 0.075), 3);
    }
    // Arms swing out from the nose and cheeks and down to the bottom edge.
    if (v < 0.25) {
      melt(min(tube(ax, v, n, goeritaArms[0]), tube(ax, v, n, goeritaArms[1]), tube(ax, v, n, goeritaArms[2])), 0.05, 0);
      carve(egg(x, v + 0.36, n - 0.58, 0.15, 0.13, 0.26), 0.02, 5);
      add(limb(ax, v, n, 0.03, -0.52, 0.42, 0.11, -1.0, 0.3, 0.065, 0.085), 4);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Ato Works: Kobutsu -----------------------------------------------------------------------------
// A stern stone idol that fills the whole key: a third eye open on the forehead, the other two shut,
// plugs in its long ears.

model('be9987c5', 'Ato Works', 'Kobutsu', 'body eye iris plug lid mouth', { eye: 'body', iris: 'eye', plug: 'body', lid: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.42, 0.26, 0.28), 0);
  if (dist() > 0.7) return dist() - 0.6;
  // Tight curls round the back of the head, long ears below them.
  if (v > 0.3 && n < 0.3 && n > -0.6) melt(ball(ax - 0.88 + 0.2 * smooth(0.6, 1, v), every(v - 0.62, 4, 0.19), every(n + 0.12, 4, 0.2), 0.11), 0.05, 0);
  if (ax > 0.7) {
    melt(tube(ax, v, n, [0.88, 0.3, 0.1, 0.1, 1.0, 0.1, 0.12, 0.1, 0.95, -0.36, 0.12, 0.09, 0.95, -0.62, 0.14, 0.18]), 0.05, 0);
    add(egg(ax - 1.0, v + 0.62, n - 0.22, 0.13, 0.14, 0.15), 3);
  }
  if (n > 0) {
    melt(egg(x, v + 0.04, n - 0.16, 0.88, 0.94, 0.38), 0.12, 0);
    if (v > 0.35) {
      // The third eye in its folds.
      melt(egg(x, v - 0.74, n - 0.34, 0.46, 0.27, 0.16), 0.08, 0);
      carve(egg(x, v - 0.73, n - 0.58, 0.27, 0.135, 0.18), 0.02, 0);
      add(egg(x, v - 0.73, n - 0.39, 0.23, 0.15, 0.15), 1);
      add(ball(x, v - 0.73, n - 0.47, 0.095), 2);
      melt(tube(ax, v, n, [0, 0.91, 0.48, 0.045, 0.18, 0.86, 0.48, 0.045, 0.37, 0.7, 0.42, 0.035]), 0.02, 4);
      melt(tube(ax, v, n, [0, 0.57, 0.5, 0.04, 0.2, 0.61, 0.49, 0.04, 0.37, 0.7, 0.42, 0.03]), 0.02, 4);
    }
    if (v > -0.25 && v < 0.75) {
      // A knotted brow over eyes pressed shut.
      carve(egg(ax - 0.43, v - 0.18, n - 0.66, 0.28, 0.19, 0.2), 0.08, 0);
      melt(tube(ax, v, n, [0.08, 0.32, 0.6, 0.085, 0.32, 0.42, 0.58, 0.1, 0.6, 0.47, 0.48, 0.085, 0.8, 0.34, 0.36, 0.06]), 0.05, 0);
      melt(egg(ax - 0.43, v - 0.18, n - 0.46, 0.21, 0.135, 0.12), 0.02, 4);
      carve(tube(ax, v, n, [0.22, 0.13, 0.6, 0.026, 0.43, 0.08, 0.61, 0.03, 0.66, 0.15, 0.54, 0.024]), 0.03, 4);
    }
    if (v > -0.4 && v < 0.5) {
      // A broad nose, heavy cheeks.
      melt(limb(x, v, n, 0, 0.34, 0.56, 0, 0.04, 0.72, 0.085, 0.14), 0.06, 0);
      melt(egg(ax - 0.17, v - 0.0, n - 0.6, 0.12, 0.11, 0.12), 0.04, 0);
      carve(egg(ax - 0.1, v + 0.09, n - 0.72, 0.05, 0.04, 0.08), 0.02, 0);
      melt(egg(ax - 0.6, v + 0.12, n - 0.42, 0.2, 0.18, 0.14), 0.1, 0);
    }
    if (v < 0.15) {
      // Mouth turned down hard, a scar over the chin.
      melt(box(x, v + 0.26, n - 0.5, 0.26 - 0.3 * (v + 0.26), 0.1, 0.14, 0.05), 0.06, 0);
      carve(tube(ax, v, n, [0.27, 0.0, 0.64, 0.022, 0.42, -0.16, 0.62, 0.034, 0.54, -0.4, 0.54, 0.024]), 0.06, 0);
      melt(tube(ax, v, n, [0, -0.31, 0.6, 0.06, 0.22, -0.34, 0.57, 0.055, 0.42, -0.45, 0.48, 0.035]), 0.03, 5);
      melt(tube(ax, v, n, [0, -0.49, 0.58, 0.085, 0.22, -0.5, 0.55, 0.065, 0.36, -0.53, 0.5, 0.03]), 0.04, 5);
      carve(tube(ax, v, n, [0, -0.39, 0.68, 0.032, 0.22, -0.42, 0.63, 0.032, 0.47, -0.56, 0.54, 0.028]), 0.03, 5);
      melt(egg(x, v + 0.78, n - 0.36, 0.42, 0.18, 0.2), 0.1, 0);
      carve(tube(x, v, n, [0.34, -0.6, 0.55, 0.018, 0.54, -0.66, 0.5, 0.028, 0.6, -0.86, 0.42, 0.02]), 0.03, 0);
      carve(tube(x, v, n, [-0.8, -0.46, 0.42, 0.018, -0.64, -0.52, 0.48, 0.028, -0.52, -0.54, 0.52, 0.018]), 0.03, 0);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Bludgeoned Kaps: jAnus v1.5 ---------------------------------------------------------------------
// Two soft, fleshy faces sharing one eye, torn apart along a crack that runs from the crown into the left mouth.
// Big noses, the right one sulks low down over a heavy chin, the left one shows its teeth; the top of the skull is open.

const janusCrack = [0.42, 1.1, 0.46, 0.64, 0.3, 0.3, 0.18, 0.02, -0.02, -0.28, -0.3, -0.5];
const janusRift = (x, v) => { let d = 9; for (let i = 2; i < 12; i += 2) d = min(d, line(x, v, janusCrack[i - 2], janusCrack[i - 1], janusCrack[i], janusCrack[i + 1], 0.03)); return d; };
const janusEye = [[-0.05, 0.37, 1.35], [0.85, 0.2, 1.15], [-0.86, 0.18, 1.05]], janusNose = [[-0.56, -0.62, -0.2], [0.54, 0.57, -0.16]];
const janusTeeth = [-0.8, -0.73, -0.63, -0.68, -0.46, -0.63, -0.3, -0.56];

model('34a51984', 'Bludgeoned Kaps', 'jAnus v1.5', 'body eye pupil tooth brain crack', { eye: 'body', pupil: 'eye', tooth: 'body', brain: 'body', crack: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.26, 1.38, 0.3, 0.24), 0);
  if (dist() > 0.55) return dist() - 0.45;
  // The open skull: lumps behind a broken rim.
  if (v > 0.5) {
    carve(egg(x + 0.02, v - 1.13, n + 0.22, 0.78, 0.24, 0.5), 0.05, 0);
    const e = every(x + 0.02, 7, 0.23), i = round((x + 0.02 - e) / 0.23 + 3);
    add(ball(e, v - 1.03 - 0.05 * sin(i * 2.7), n + 0.04 - 0.05 * cos(i * 3.1), 0.14) - 0.03 * noise(x * 9, v * 9, n * 9, 2), 4);
    add(ball(every(x + 0.02, 5, 0.27), v - 0.94, n + 0.24, 0.19), 4);
  }
  if (n > -0.1) {
    melt(egg(x + 0.42, v - 0.5, n - 0.16, 0.56, 0.4, 0.24), 0.14, 0);
    melt(egg(x - 0.72, v - 0.5, n - 0.14, 0.32, 0.38, 0.22), 0.1, 0);
    if (v > -0.3) {
      // Sockets and brows: one eye in the middle, one turned outwards on either edge.
      for (const [cx, h, k] of janusEye) {
        const s = abs(cx) < 0.5 ? 0 : cx > 0 ? 0.62 : -0.62, c = s ? 0.78 : 1, p = ((x - cx) * c - (n - h) * s) / k, q = (v - 0.14) / k, m = ((n - h) * c + (x - cx) * s) / k;
        if (p * p + q * q > 0.24) continue;
        carve(egg(p, q, m - 0.2, 0.25, 0.16, 0.19) * k, 0.12, 0);
        if (abs(cx) < 0.5) melt(tube(p, q, m, [-0.26, 0.15, 0.03, 0.05, -0.02, 0.235, 0.06, 0.07, 0.24, 0.15, 0.03, 0.05]) * k, 0.12, 0);
        add(egg(p, q, m + 0.01, 0.17, 0.12, 0.12) * k, 1);
        add(ball(p, q + 0.005, m - 0.07, 0.068) * k, 2);
        melt(tube(p, q, m, [-0.21, 0.0, 0.05, 0.03, 0, 0.115, 0.1, 0.035, 0.21, 0.0, 0.05, 0.03]) * k, 0.02, 0);
        melt(tube(p, q, m, [-0.2, -0.01, 0.05, 0.028, 0, -0.1, 0.1, 0.03, 0.2, -0.01, 0.05, 0.028]) * k, 0.02, 0);
      }
    }
    // A short, round nose each, set wide.
    if (v < 0.4) for (const [a, b, c] of janusNose) {
      if (abs(x - b) > 0.42) continue;
      melt(limb(x, v, n, a, 0.18, 0.32, b, c, 0.52, 0.07, 0.165), 0.16, 0);
      melt(egg(abs(x - b) - 0.17, v - c + 0.01, n - 0.46, 0.1, 0.1, 0.11), 0.05, 0);
      carve(ball(abs(x - b) - 0.09, v - c + 0.14, n - 0.58, 0.05), 0.02, 0);
    }
    if (v < 0) {
      // The right cheek hangs over a sulking mouth.
      if (x > -0.3) {
        melt(egg(x - 0.22, v + 0.42, n - 0.3, 0.36, 0.24, 0.18), 0.14, 0);
        melt(tube(x, v, n, [-0.1, -0.7, 0.42, 0.06, 0.24, -0.62, 0.48, 0.1, 0.54, -0.56, 0.52, 0.12, 0.78, -0.6, 0.42, 0.1, 0.98, -0.74, 0.26, 0.06]), 0.08, 0);
        melt(tube(x, v, n, [0.2, -0.87, 0.44, 0.09, 0.56, -0.83, 0.52, 0.12, 0.84, -0.88, 0.34, 0.08]), 0.08, 0);
        carve(tube(x, v, n, [-0.06, -0.8, 0.48, 0.04, 0.26, -0.735, 0.55, 0.055, 0.55, -0.69, 0.6, 0.06, 0.8, -0.735, 0.49, 0.055, 0.99, -0.86, 0.3, 0.05]), 0.02, 5);
        melt(egg(x - 0.52, v + 1.0, n - 0.24, 0.44, 0.16, 0.2), 0.12, 0);
      }
      // The left mouth hangs open on a few teeth.
      if (x < 0.1) {
        melt(tube(x, v, n, [-0.94, -0.68, 0.32, 0.06, -0.62, -0.53, 0.44, 0.08, -0.34, -0.46, 0.44, 0.05]), 0.06, 0);
        carve(tube(x, v, n, [-0.94, -0.8, 0.36, 0.07, -0.64, -0.69, 0.5, 0.1, -0.3, -0.56, 0.5, 0.07]), 0.02, 5);
        for (let i = 0; i < 8; i += 2) add(egg(x - janusTeeth[i], v - janusTeeth[i + 1], n - 0.41, 0.085, 0.085, 0.09), 3);
        melt(egg(x + 0.44, v + 0.95, n - 0.28, 0.46, 0.16, 0.2), 0.1, 0);
      }
    }
    carve(max(janusRift(x, v), 0.12 - n), 0.04, 5);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Booper-Omniclectic: Lilith v2 --------------------------------------------------------------------
// A long smooth face as wide as the key at the brow and narrow at the chin, with very large eyes. Horns curl round the
// back corners, little spikes follow the hairline, drooping ears hang down the sides and folds gather under her chin.

const lilithSpike = [[0.22, 0.95, 0.32, 0.03], [0.66, 0.82, 0.28, 0.09]];

model('794d185c', 'Booper-Omniclectic', 'Lilith v2', 'body hood horn spike eye pupil lip ring', { hood: 'body', horn: 'hood', spike: 'horn', pupil: 'eye', lip: 'body', ring: 'spike' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.32, 0.2, 0.2), 1);
  if (dist() > 0.75) return dist() - 0.65;
  if (dist() < 0.08) swell(0.022 * sin(hypot(x * 0.8, v - 0.4) * 30 + 2.5 * noise(x * 2, v * 2, n * 2, 3)) * smooth(-0.1, -0.5, v) * smooth(1.25, 1.0, hypot(x, v)));
  if (v > 0.2) add(tube(ax, v, n, [0.58, 0.92, -0.06, 0.13, 0.82, 0.9, -0.02, 0.18, 0.97, 0.7, -0.08, 0.16, 0.95, 0.5, -0.16, 0.08]), 2);
  if (n > -0.2) {
    // Drooping ears, a ring in the left one.
    if (ax > 0.6) {
      melt(tube(ax, v, n, [0.82, 0.34, 0.2, 0.08, 0.98, 0.06, 0.2, 0.13, 0.94, -0.42, 0.18, 0.09]), 0.03, 0);
      carve(tube(ax, v, n, [0.88, 0.22, 0.36, 0.025, 0.97, 0.02, 0.38, 0.05, 0.94, -0.26, 0.32, 0.025]), 0.03, 0);
      add(hypot(hypot(x + 0.99, v + 0.56) - 0.12, n - 0.26) - 0.048, 7);
    }
    // The face: a wide brow narrowing to a small chin.
    add(egg(x, v - 0.38, n - 0.14, 0.86, 0.68, 0.38), 0);
    melt(egg(x, v + 0.2, n - 0.2, 0.56, 0.68, 0.36), 0.3, 0);
    if (dist() < 0.4 && n > 0.1) {
      melt(egg(ax - 0.5, v - 0.05, n - 0.36, 0.2, 0.16, 0.11), 0.2, 0);
      melt(ball(x, v + 0.7, n - 0.42, 0.13), 0.14, 0);
      if (v > 0.6) for (const [a, b, h, c] of lilithSpike) add(limb(ax, v, n, a, b, h, a + c, b + 0.12, h + 0.18, 0.09, 0.025), 3);
      if (v > 0) {
        // Eyes tilted up at the corners.
        const p = (ax - 0.43) * 0.98 + (v - 0.41) * 0.17, q = (v - 0.41) * 0.98 - (ax - 0.43) * 0.17;
        carve(egg(p, q, n - 0.64, 0.31, 0.21, 0.2), 0.08, 0);
        add(egg(p, q, n - 0.45, 0.27, 0.17, 0.15), 4);
        add(egg(p + 0.02, q, n - 0.54, 0.085, 0.085, 0.07), 5);
        melt(tube(p, q, n, [-0.28, -0.05, 0.48, 0.03, -0.1, 0.155, 0.55, 0.035, 0.1, 0.175, 0.53, 0.038, 0.31, 0.02, 0.44, 0.03]), 0.03, 0);
        melt(tube(ax, v, n, [0.09, 0.44, 0.58, 0.06, 0.27, 0.66, 0.56, 0.07, 0.54, 0.73, 0.46, 0.06, 0.76, 0.58, 0.34, 0.03]), 0.1, 0);
      }
      // Long nose, full lips.
      if (v > -0.35 && v < 0.6) {
        melt(limb(x, v, n, 0, 0.5, 0.52, 0, 0.08, 0.7, 0.085, 0.15), 0.1, 0);
        melt(egg(ax - 0.15, v - 0.05, n - 0.58, 0.09, 0.08, 0.1), 0.04, 0);
        carve(ball(ax - 0.08, v + 0.055, n - 0.7, 0.045), 0.02, 0);
      }
      if (v < -0.2) {
        melt(tube(ax, v, n, [0, -0.31, 0.62, 0.06, 0.09, -0.28, 0.62, 0.075, 0.3, -0.39, 0.5, 0.03]), 0.015, 6);
        melt(tube(ax, v, n, [0, -0.49, 0.6, 0.095, 0.13, -0.48, 0.58, 0.08, 0.29, -0.4, 0.5, 0.03]), 0.015, 6);
        carve(tube(ax, v, n, [0, -0.39, 0.71, 0.02, 0.14, -0.38, 0.67, 0.02, 0.3, -0.4, 0.54, 0.016]), 0.02, 6);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Dalifu Caps: Frank ---------------------------------------------------------------------------------
// The monster, tired to the bone: a long, square-jawed face that runs from a short ragged fringe right down to the foot
// of the key, long hair on both sides, three clamps holding the scalp on, eyes nearly shut, deep folds in brow and
// cheeks, a thin sour mouth and a bolt on either side of the jaw.

const FRANK_CLAMPS = [-0.4, 0, 0.4];
const frankC = cos(0.42), frankS = sin(0.42);

model('4b52b1d4', 'Dalifu Caps', 'Frank', 'body hair clamp bolt eye lip', { hair: 'body', clamp: 'body', bolt: 'clamp', eye: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * frankC + Z * frankS - 0.36, n = Z * frankC - y * frankS;
  begin();
  // The back of the head; in front of the ears it drops away to a low plinth.
  add(smax(cap(x, y, z, 0.88, 0.2, 0, 1.38), n - 0.24 + 0.42 * smooth(-0.35, -1.0, v), 0.2), 0);
  if (dist() > 0.75) return dist() - 0.65;
  // Hair: a thick mat over the crown, a ragged fringe, and long sides that frame the face down to the ears.
  const lock = 0.03 * sin(x * 19 + 2) + 0.02 * sin(x * 37), hair = max(min(0.55 + lock - v, max(0.66 + 0.1 * smooth(0.3, 0, v) - ax, -0.14 - v), max(0.8 - y, 0.26 + 2 * lock - z)), n - 0.7);
  // The face: cheeks and jaw nearly as wide as each other, a square chin just above the foot.
  const jaw = 0.75 - 0.15 * smooth(-0.6, -1.4, v), front = n - 0.52 + 0.24 * x * x + 0.2 * smooth(-0.95, -1.5, v);
  melt(smax(smax(smax(ax - jaw, -1.47 - v, 0.34), v - 0.6, 0.2), max(front, -0.5 - n), 0.2), 0.05, 0);
  // Ears and bolts.
  if (ax > 0.55) {
    melt(egg(ax - 0.96, v + 0.36, n - 0.06, 0.13, 0.25, 0.17), 0.05, 0);
    carve(egg(ax - 1.01, v + 0.34, n - 0.22, 0.055, 0.14, 0.08), 0.03, 0);
    add(smax(hypot(v + 0.86, n - 0.03) - 0.115, ax - 1.02, 0.04), 3);
    add(smax(hypot(v + 0.86, n - 0.03) - 0.145, abs(ax - 0.97) - 0.05, 0.03), 3);
  }
  if (n > 0 && dist() < 0.4) {
    // Everything on the face is spread down over its whole length: w is v drawn out below the brow.
    const w = v > 0.45 ? v : 0.45 + (v - 0.45) / 1.15;
    // The scalp seam, and one long fold across the forehead under it.
    if (v > 0.2) {
      melt(tube(ax, v, n, [0, 0.47, 0.52, 0.04, 0.36, 0.48, 0.47, 0.04, 0.64, 0.43, 0.37, 0.03]), 0.04, 0);
      carve(tube(ax, v, n, [0, 0.35, 0.57, 0.04, 0.3, 0.385, 0.55, 0.045, 0.58, 0.31, 0.47, 0.035]), 0.04, 0);
    }
    if (w > -0.45 && w < 0.5) {
      // Brow pulled down to a deep frown over eyes nearly shut.
      carve(egg(ax - 0.32, w - 0.1, n - 0.7, 0.25, 0.19, 0.24), 0.06, 0);
      melt(tube(ax, w, n, [0.1, 0.17, 0.6, 0.07, 0.32, 0.27, 0.58, 0.075, 0.6, 0.18, 0.44, 0.07]), 0.05, 0);
      carve(limb(ax, w, n, 0.055, 0.15, 0.66, 0.1, 0.38, 0.58, 0.035, 0.025), 0.03, 0);
      melt(egg(ax - 0.32, w - 0.1, n - 0.44, 0.2, 0.12, 0.13), 0.02, 0);
      carve(tube(ax, w, n, [0.14, 0.06, 0.57, 0.028, 0.32, 0.04, 0.59, 0.036, 0.52, -0.03, 0.51, 0.028]), 0.02, 4);
      carve(tube(ax, w, n, [0.18, -0.11, 0.56, 0.03, 0.34, -0.17, 0.56, 0.038, 0.54, -0.14, 0.48, 0.03]), 0.04, 0);
      // Long nose, broad at the tip.
      melt(limb(x, w, n, 0, 0.26, 0.56, 0, -0.18, 0.74, 0.07, 0.12), 0.06, 0);
      melt(egg(ax - 0.13, w + 0.21, n - 0.62, 0.09, 0.09, 0.1), 0.03, 0);
      carve(ball(ax - 0.07, w + 0.3, n - 0.72, 0.04), 0.02, 0);
    }
    if (w < 0.05) {
      // Deep folds: from the nose round the mouth, and two down each hollow cheek.
      carve(tube(ax, w, n, [0.23, -0.18, 0.6, 0.05, 0.42, -0.42, 0.55, 0.075, 0.48, -0.8, 0.46, 0.06]), 0.05, 0);
      carve(tube(ax, w, n, [0.6, -0.12, 0.46, 0.04, 0.635, -0.44, 0.43, 0.065, 0.61, -0.86, 0.36, 0.05]), 0.05, 0);
      // The mouth: thin lips, corners right down, a crease between them and the chin.
      melt(tube(ax, w, n, [0, -0.45, 0.58, 0.05, 0.18, -0.48, 0.56, 0.045, 0.34, -0.61, 0.49, 0.03]), 0.03, 5);
      melt(tube(ax, w, n, [0, -0.61, 0.57, 0.05, 0.17, -0.635, 0.55, 0.045, 0.29, -0.7, 0.49, 0.03]), 0.03, 5);
      carve(tube(ax, w, n, [0, -0.53, 0.65, 0.036, 0.19, -0.56, 0.61, 0.036, 0.38, -0.71, 0.52, 0.035]), 0.03, 5);
      carve(tube(ax, w, n, [0, -0.77, 0.57, 0.045, 0.2, -0.8, 0.54, 0.04, 0.36, -0.9, 0.46, 0.025]), 0.05, 0);
      melt(egg(x, w + 0.97, n - 0.36, 0.34, 0.15, 0.14), 0.07, 0);
    }
  }
  if (dist() < 0.1 && hair < 0.1 && v > -0.35) {
    const a = n < 0.1 ? y * 44 + x * 6 : atan2(x, v + 0.8) * 62;
    swell(clamp(-hair / 0.05) * (0.045 + 0.014 * sin(a + 3 * noise(x * 3, v * 3, n * 3, 2))));
    paint(hair, 1);
  }
  if (n > 0.2 && v > 0.4) for (const c of FRANK_CLAMPS) add(box(x - c, v - 0.5, n - 0.54 + 0.24 * c * c, 0.065, 0.135, 0.09, 0.03), 2);
  return dist();
}, { step: 0.6 });

// --- Backward Caps: RMF (Resting Meh Face) ----------------------------------------------------------------
// A tall soft pillow of a key that could not care less: big round eyes high up, cut off level by heavy lids that
// stick out past the sides, looking away to one side; hardly a mouth, and nothing at all below it.

model('b16f74ae', 'Backward Caps', 'RMF (Resting Meh Face)', 'body brow eye pupil mouth', { brow: 'body', pupil: 'eye', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.36, 1.5, 0.34, 0.5), 0);
  if (dist() > 0.55) return dist() - 0.45;
  melt(egg(x, v - 0.06, n, 0.95, 1.0, 0.54), 0.2, 0);
  if (n > 0) {
    // Eyes sit in shallow bowls; the lid takes off their top third in a straight line.
    const lid = v - 0.37 + 0.12 * (ax - 0.42);
    carve(max(smax(disc(ax - 0.42, v - 0.18, 0.35, 0.33), lid - 0.02, 0.08), 0.34 - n), 0.1, 0);
    add(smax(egg(ax - 0.42, v - 0.18, n - 0.3, 0.32, 0.3, 0.24), lid, 0.03), 2);
    add(smax(ball(x + (x < 0 ? 0.55 : -0.3), v - 0.19, n - (x < 0 ? 0.38 : 0.41), 0.155), lid, 0.02), 3);
    // The lids: one soft, level fold each, drooping a little at the outer end and lifting between the eyes.
    melt(tube(ax, v, n, [0.14, 0.5, 0.48, 0.07, 0.42, 0.5, 0.49, 0.12, 0.7, 0.44, 0.41, 0.11, 0.92, 0.37, 0.29, 0.06]), 0.16, 1);
    melt(tube(ax, v, n, [0.14, 0.48, 0.5, 0.055, 0.08, 0.57, 0.48, 0.045, 0.05, 0.7, 0.43, 0.03]), 0.12, 0);
    melt(egg(x, v + 0.21, n - 0.51, 0.15, 0.085, 0.07), 0.05, 4);
    carve(egg(x, v + 0.21, n - 0.6, 0.12, 0.036, 0.09), 0.025, 4);
  }
  return dist();
}, { step: 0.7 });

// --- PrimeCaps: TRDL2 ----------------------------------------------------------------------------------------
// A snapping turtle straight on: round eyes in heavy wrinkled lids, a beak as wide as the key and a long
// smile under it, the neck falling away to the bottom edge.

const trdlBeak = [0, 0.4, 0.1, 0.36, 0.24, 0.18, 0.5, 0.02, 0.84, -0.1, 0.62, -0.28, 0.36, -0.46, 0.14, -0.55, 0, -0.56];

model('f73ba92a', 'PrimeCaps', 'TRDL2', 'body lid beak eye pupil lip neck base', { lid: 'body', beak: 'body', pupil: 'eye', lip: 'lid', neck: 'body', base: 'neck' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.08, 1.42, 0.2, 0.1), 6);
  if (dist() > 0.7) return dist() - 0.6;
  if (v > 0.45 && n > -0.6) paint(-1, 0);
  else if (dist() < 0.08) swell(0.06 * noise(x * 5, v * 10, n * 9, 4) + 0.007 * sin(v * 30 + 14 * noise(x * 3, v * 4, n * 3, 7)) - 0.03);
  add(slab(rect(x, y, 0.99, 0.99, 0.1), z, 0, 0.16, 0.05), 7);
  if (n > -0.3) {
    // Head: a brow bulging over each eye, dipping between them.
    melt(egg(ax - 0.52, v - 0.52, n - 0.06, 0.47, 0.46, 0.36), 0.08, 0);
    melt(egg(x, v - 0.1, n - 0.06, 0.92, 0.56, 0.36), 0.12, 0);
    if (dist() < 0.06 && ax > 0.2) { const r = hypot(ax - 0.52, v - 0.48); swell(0.02 * sin(r * 40 + 2 * noise(x * 3, v * 3, 1, 2)) * smooth(0.28, 0.36, r)); }
  }
  if (n > 0) {
    // Lids: a thick upper one from the beak right round, bags underneath.
    carve(ball(ax - 0.52, v - 0.48, n - 0.5, 0.27), 0.03, 1);
    add(ball(ax - 0.52, v - 0.48, n - 0.38, 0.225), 3);
    add(ball(ax - 0.5, v - 0.47, n - 0.525, 0.105), 4);
    melt(tube(ax, v, n, [0.12, 0.38, 0.46, 0.06, 0.26, 0.6, 0.5, 0.07, 0.5, 0.75, 0.46, 0.075, 0.78, 0.68, 0.34, 0.065, 0.88, 0.5, 0.24, 0.05]), 0.03, 1);
    melt(tube(ax, v, n, [0.22, 0.36, 0.48, 0.04, 0.42, 0.24, 0.48, 0.055, 0.66, 0.26, 0.4, 0.055, 0.86, 0.42, 0.26, 0.045]), 0.03, 1);
    melt(tube(ax, v, n, [0.3, 0.2, 0.44, 0.03, 0.56, 0.12, 0.42, 0.05, 0.88, 0.22, 0.26, 0.04]), 0.03, 0);
    // The beak, folded along the middle.
    const b = poly(ax, v, trdlBeak);
    const roof = (n - 0.68 + 0.5 * (sqrt(ax * ax + 0.03) - 0.17) + 0.24 * smooth(0, 0.42, v) - 0.08 * smooth(-0.2, -0.55, v)) * 0.88;
    add(smax(b, max(roof, 0.1 - n), 0.05), 2);
    carve(egg(ax - 0.07, v - 0.22, n - 0.59, 0.04, 0.055, 0.12), 0.015, 5);
    // The long smile.
    melt(tube(ax, v, n, [0, -0.72, 0.48, 0.075, 0.34, -0.6, 0.42, 0.075, 0.66, -0.36, 0.34, 0.07, 0.92, -0.08, 0.22, 0.07, 0.94, 0.06, 0.16, 0.05]), 0.03, 5);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Artkey: Jack Bald ----------------------------------------------------------------------------------------
// Half of him is beard: a round key with a bald crown, bristling brows over narrowed eyes, and thick
// strands pouring out from under the nose to the bottom edge.

model('e27dfebc', 'Artkey', 'Jack Bald', 'body beard brow eye nose', { brow: 'beard', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.3, 1.3, 0.1, 0.36), 0);
  if (dist() > 1.0) return dist() - 0.9;
  paint(v - 0.12, 1);
  melt(egg(x, v - 0.32, n - 0.06, 0.88, 0.7, 0.48), 0.12, 0);
  melt(egg(ax - 0.93, v - 0.26, n - 0.06, 0.12, 0.2, 0.16), 0.05, 0);
  carve(egg(ax - 0.98, v - 0.27, n - 0.21, 0.05, 0.12, 0.07), 0.03, 0);
  // The beard: strands fan out from the nose, all the way round to the bottom edge.
  const b = max(smax(egg(x, v + 0.36, n + 0.02, 1.1, 0.86, 0.78), v - 0.08 - 0.12 * ax, 0.14), -z);
  if (b < 0.1) {
    const a = atan2(x, 0.5 - v), r = hypot(x, v - 0.3);
    add(b + 0.03 - (0.04 * sin(a * 30 + 1.8 * sin(r * 5 + a * 3)) + 0.02 * sin(a * 17 + 2)) * smooth(0.1, 0.45, r), 1);
  } else add(b, 1);
  if (n > 0.1 && v > -0.3) {
    // A scowl: brows low in the middle, slits of eyes right below.
    carve(egg(ax - 0.41, v - 0.24, n - 0.66, 0.26, 0.13, 0.2), 0.05, 0);
    add(egg(ax - 0.41, v - 0.24, n - 0.45, 0.19, 0.115, 0.12), 3);
    melt(tube(ax, v, n, [0.2, 0.13, 0.56, 0.04, 0.42, 0.115, 0.54, 0.045, 0.66, 0.2, 0.4, 0.035]), 0.03, 0);
    const p = tube(ax, v, n, [0.16, 0.34, 0.64, 0.075, 0.38, 0.45, 0.62, 0.115, 0.62, 0.52, 0.48, 0.1, 0.8, 0.44, 0.36, 0.04]);
    add(p - 0.02 * sin((ax * 0.8 + v) * 42), 2);
    // Broken nose with wide wings, lying over the beard.
    melt(limb(x, v, n, 0, 0.38, 0.58, 0.01, 0.06, 0.86, 0.075, 0.145), 0.05, 4);
    melt(egg(ax - 0.15, v - 0.1, n - 0.72, 0.1, 0.09, 0.11), 0.04, 4);
    // Creases over the brows.
    carve(limb(ax, v, n, 0.05, 0.44, 0.64, 0.08, 0.64, 0.56, 0.03, 0.015), 0.04, 0);
    carve(tube(ax, v, n, [0.18, 0.62, 0.55, 0.014, 0.38, 0.7, 0.5, 0.022, 0.6, 0.68, 0.42, 0.012]), 0.04, 0);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a1e' } });

// --- BladeMX: Strider -------------------------------------------------------------------------------------------
// A ninja in flat planes: hood, forehead band, two slots for the eyes, and a mask folded down the middle.

model('a464faf5', 'BladeMX', 'Strider', 'body hood band slot eye mask rim', { hood: 'body', slot: 'body', rim: 'band' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.03, 1.42, 0.2, 0.03), 0);
  if (dist() > 0.6) return dist() - 0.5;
  if (n > 0) {
    paint(max(ax - 0.95, v - 0.5, -0.5 - v), 3);
    // Each layer stands a step above the one behind it, and all of them run round to the sides.
    const wide = max(ax - 0.93, -y - 1.1), slot = 0.38 - 0.1 * ax, edge = 0.2 - 0.38 * ax;
    add(smax(max(wide, 0.72 - v), max(n - 0.34, y - 0.62), 0.04), 1);
    const eye = smax(max(v - slot, edge - v), 0.24 - ax, 0.12);
    add(smax(max(wide, v - 0.76, edge - v, -eye), max(n - 0.48 + 0.06 * ax * ax, -n), 0.04), 2);
    // The mask: two broad planes meeting in a ridge, a strip of the band showing round its edge.
    const top = 0.12 - 0.38 * ax, fold = (n - 0.6 + 0.29 * ax) * 0.97;
    add(smax(max(wide, v - top - 0.1), max(n - 0.44 + 0.17 * ax, -n), 0.03), 6);
    add(smax(max(ax - 0.85 - 0.05 * smooth(-0.2, -0.5, v), v - top, -y - 1.16), max(fold, -n), 0.025), 5);
    add(egg(ax - 0.62, v - 0.16 + 0.16 * (ax - 0.6), n - 0.24, 0.2, 0.1, 0.09), 4);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- Goldenstar Keycap: El Tiga ------------------------------------------------------------------------------------
// A grinning warrior looking out from under the pelt of a tiger: the whole head is his cap, broad nose and muzzle at
// its front edge, fangs over his brow. The photos show no ears.

const tigaNose = [0, 0.27, 0.07, 0.31, 0.15, 0.4, 0.24, 0.46, 0.22, 0.55, 0, 0.56], tigaTuft = [[0.37, 0.97], [0.52, 0.94], [0.62, 0.85]];

model('2120fcd1', 'Goldenstar Keycap', 'El Tiga', 'body pelt tuft tigereye nose fang face eye lip beard plate lobe ear', { pelt: 'body', nose: 'tuft', fang: 'tuft', beard: 'tuft', plate: 'fang', lobe: 'body', lip: 'body', ear: 'plate' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.12, 1.3, 0.04, 0.14), 0);
  if (dist() > 1.0) return dist() - 0.84;
  if (v > -0.1) {
    // The tiger's head: a flat skull between wide cheeks, fur combed back from the nose in thick locks.
    let d = smin(egg(x, v - 0.64, n - 0.06, 0.86, 0.42, 0.42), egg(ax - 0.62, v - 0.4, n - 0.1, 0.36, 0.27, 0.32), 0.12);
    if (d < 0.12) { const p = v - 0.46, r = hypot(x, p); if (r > 0.46) d -= 0.032 * sin(atan2(p, ax) * 15 + 1.5 * sin(r * 9)) * smooth(0.46, 0.66, r); }
    add(d, 1);
  }
  if (ax > 0.7) add(egg(ax - 0.99, v - 0.3, n - 0.0, 0.14, 0.2, 0.2), 12);
  if (n > -0.3 && v < 0.35) {
    // Straps and plates down the sides, a round lobe in front of them.
    if (ax > 0.6) add(box(ax - 0.96, every(v + 0.52, 3, 0.25), n - 0.02, 0.13, 0.11, 0.2, 0.05), 10);
    if (v < 0) add(egg(ax - 0.64, v + 0.66, n - 0.18, 0.22, 0.28, 0.26), 11);
    // Face: broad cheekbones, long chin.
    add(egg(x, v + 0.2, n - 0.2, 0.62, 0.38, 0.38), 6);
    if (v < 0.1) melt(box(x, v + 0.58, n - 0.28, 0.38, 0.38, 0.28, 0.16), 0.12, 6);
    if (ax > 0.5) add(tube(ax, v, n, [0.76, -0.04, 0.34, 0.09, 0.82, -0.22, 0.36, 0.155, 0.8, -0.44, 0.3, 0.07]), 5);
  }
  if (n < 0) return dist();
  if (dist() > 0.58) return dist() - 0.42;
  if (v < 0.24) {
    if (v > -0.45 && ax < 0.75) {
      melt(egg(ax - 0.46, v + 0.29, n - 0.46, 0.14, 0.1, 0.1), 0.06, 6);
      carve(egg(ax - 0.32, v + 0.14, n - 0.72, 0.22, 0.12, 0.2), 0.02, 8);
      add(egg(ax - 0.32, v + 0.14, n - 0.55, 0.13, 0.085, 0.1), 7);
      melt(tube(ax, v, n, [0.07, -0.12, 0.7, 0.05, 0.3, 0.0, 0.67, 0.055, 0.56, 0.04, 0.54, 0.05]), 0.03, 6);
      melt(limb(x, v, n, 0, -0.09, 0.64, 0, -0.29, 0.78, 0.055, 0.1), 0.04, 6);
      melt(egg(ax - 0.1, v + 0.31, n - 0.68, 0.085, 0.06, 0.08), 0.02, 6);
    }
    // A dark, crooked grin with one fang.
    if (v < -0.1 && ax < 0.7) {
      add(tube(x, v, n, [-0.4, -0.38, 0.54, 0.05, -0.2, -0.49, 0.64, 0.08, 0.08, -0.52, 0.67, 0.085, 0.3, -0.45, 0.6, 0.07, 0.46, -0.31, 0.5, 0.04]), 8);
      add(limb(x, v, n, -0.16, -0.54, 0.68, -0.17, -0.67, 0.7, 0.055, 0.02), 5);
      if (v < -0.4) {
        carve(tube(ax, v, n, [0, -0.69, 0.62, 0.03, 0.16, -0.67, 0.6, 0.03, 0.27, -0.59, 0.54, 0.02]), 0.04, 6);
        add(egg(x, v + 0.91, n - 0.46, 0.24, 0.13, 0.16) - 0.02 * sin(x * 36), 9);
      }
    }
  }
  if (v > -0.15) {
    if (v > 0.25) {
      // Brow ridges over deep-set eyes, tufts for eyebrows.
      melt(limb(ax, v, n, 0.17, 0.72, 0.5, 0.66, 0.8, 0.34, 0.09, 0.1), 0.05, 1);
      carve(egg(ax - 0.45, v - 0.62, n - 0.58, 0.18, 0.13, 0.17), 0.03, 0);
      add(ball(ax - 0.45, v - 0.62, n - 0.44, 0.115), 3);
      add(ball(ax - 0.54, v - 0.42, n - 0.46, 0.06), 3);
      if (v > 0.6) for (const [a, b] of tigaTuft) add(limb(ax, v, n, 0.27, 0.77, 0.56, a, b, 0.44, 0.08, 0.055), 2);
    }
    if (ax < 0.7) {
      // The bridge of the nose, two fat halves of a muzzle, and the nose itself.
      if (v > 0.1) melt(limb(x, v, n, 0, 0.78, 0.44, 0, 0.46, 0.62, 0.1, 0.17), 0.08, 1);
      melt(egg(ax - 0.22, v - 0.27, n - 0.54, 0.29, 0.17, 0.27), 0.03, 1);
      carve(limb(x, v, n, 0, 0.3, 0.84, 0, 0.1, 0.8, 0.035), 0.04, 0);
      if (v > 0.1) {
        add(slab(poly(ax, v, tigaNose), n + 0.3 * ax, 0.5, 0.92, 0.08), 4);
        carve(egg(ax - 0.17, v - 0.42, n - 0.88, 0.04, 0.03, 0.05), 0.02, 0);
      }
    }
    // Fangs hang from the lip.
    if (v < 0.4) {
      add(limb(ax, v, n, 0.52, 0.17, 0.56, 0.8, 0.12, 0.46, 0.105, 0.03), 5);
      add(limb(ax, v, n, 0.19, 0.14, 0.72, 0.18, 0.0, 0.76, 0.065, 0.025), 5);
    }
  }
  return dist();
}, { step: 0.62 });

// --- Unknown Keycaps: Agent “the OG” ---------------------------------------------------------------------
// An old man in a flat cap: glasses wider than his head, a walrus moustache over a great heavy chin,
// and one finger up on each hand.

const agentSleeve = [0.79, -0.44, 0.5, 0.16, 0.9, -0.7, 0.4, 0.2, 0.8, -0.98, 0.16, 0.2];
const agentStache = [0, -0.21, 0.68, 0.11, 0.24, -0.25, 0.64, 0.12, 0.46, -0.38, 0.54, 0.1, 0.52, -0.46, 0.48, 0.06];

model('fafa5a2e', 'Unknown Keycaps', 'Agent “the OG”', 'body hat brim glass lens eye pupil nose stache lip chin hair beard hand sleeve', { brim: 'hat', lens: 'body', nose: 'body', lip: 'chin', chin: 'body', hair: 'stache', beard: 'hair', hand: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Hair and beard all round the back and under the chin, the smooth face set into it.
  add(smax(box(x, y - 0.02, z - 0.56, 0.88, 0.86, 0.56, 0.24), n - 0.3, 0.14), 11);
  add(tube(ax, v, n, [0, -0.96, 0.36, 0.12, 0.4, -0.93, 0.32, 0.12, 0.7, -0.8, 0.12, 0.12]), 12);
  if (dist() < 0.06) swell(0.05 * (noise(x * 9, y * 9, z * 9, 2) - 0.35));
  add(box(x, v + 0.04, n - 0.08, 0.76, 0.86, 0.44, 0.26), 0);
  if (n > 0) {
    const p = ax - 0.41, q = v - 0.33;
    add(smax(rect(p, q, 0.36, 0.29, 0.17), n - 0.57 + 0.1 * ax * ax, 0.03), 4);
    add(ball(p + 0.02, q, n - 0.52, 0.225), 5);
    paint(max(hypot(p + 0.03, q - 0.01) - 0.088, 0.5 - n), 6);
    add(smax(abs(rect(p, q, 0.37, 0.3, 0.18)) - 0.06, abs(n - 0.6 + 0.12 * ax * ax) - 0.075, 0.05), 3);
    add(limb(x, v, n, -0.06, 0.36, 0.62, 0.06, 0.36, 0.62, 0.06), 3);
    add(ball(ax - 0.86, v - 0.42, n - 0.5, 0.075), 3);
    // Nose, moustache, lip and the chin under them.
    add(egg(x, v - 0.0, n - 0.62, 0.095, 0.15, 0.15), 7);
    melt(ball(ax - 0.1, v + 0.06, n - 0.6, 0.07), 0.04, 7);
    add(egg(x, v + 0.64, n - 0.44, 0.55, 0.29, 0.28), 10);
    add(tube(ax, v, n, [0, -0.36, 0.64, 0.07, 0.3, -0.41, 0.58, 0.07, 0.48, -0.52, 0.48, 0.05]), 9);
    const s = tube(ax, v, n, agentStache);
    add(s, 8);
    if (s < 0.05 && material() === 8) swell(0.03 * (noise(x * 13, v * 13, n * 9, 4) - 0.3));
  }
  add(limb(ax, v, n, 0.86, 0.4, 0.46, 0.94, 0.3, -0.3, 0.055, 0.05), 3);
  // The cap: a knitted dome slumped backwards, a stiff peak in front.
  if (z > 0.7) {
    const t = v - 0.06 * x, dome = smax(egg(x, v - 0.76, n + 0.14, 0.98, 0.34, 0.62), 0.72 - t, 0.08);
    add(dome, 1);
    if (dome < 0.05 && material() === 1) swell(0.014 * sin(x * 30 + 2 * sin(y * 9)) * sin((y - z) * 26));
    add(smax(disc(x, n - 0.3, 0.92, 0.62), abs(t - 0.79 + 0.14 * (n - 0.4) + 0.06 * x * x) - 0.055, 0.05), 2);
  }
  // Fists out of fat sleeves.
  if (ax > 0.5) {
    add(tube(ax, v, n, agentSleeve), 14);
    add(egg(ax - 0.78, v + 0.24, n - 0.62, 0.135, 0.11, 0.11), 13);
    add(limb(ax, v, n, 0.77, -0.22, 0.7, 0.77, 0.04, 0.76, 0.062, 0.056), 13);
    add(ball(abs(ax - 0.77) - 0.1, v + 0.16, n - 0.68, 0.052), 13);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f4f1ec', pupil: '#1c1a20' } });

// --- Doohickeys: Catsby --------------------------------------------------------------------------------
// A square-headed cat in a trench coat, the brim of his fedora pulled down onto his eyes.

const catsbyShirt = [0, -0.4, 0.66, -0.4, 0.6, -0.52, 0.12, -0.86, 0, -0.86];
const catsbyLapel = [0.1, -0.92, 0.5, -0.62, 0.7, -0.4, 0.74, -0.06, 0.92, -0.12, 1.06, -0.36, 0.86, -0.42, 0.92, -0.62, 0.5, -0.86, 0.2, -1.04];
const catsbyEar = [0.5, 0.3, 1.02, 0.3, 1.0, 0.86, 0.9, 0.88];
const catsbyTie = [0, -0.6, 0.09, -0.62, 0.085, -0.72, 0.17, -1.1, 0, -1.1];

model('5a7a42bd', 'Doohickeys', 'Catsby', 'body fur hat band eye pupil muzzle nose shirt tie ear cheek', { hat: 'body', ear: 'fur', cheek: 'fur', muzzle: 'fur' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.08, 0.92, 0.2, 0.1), 0);
  add(box(x, v + 0.08, n - 0.04, 0.78, 0.48, 0.42, 0.12), 1);
  if (n > 0) {
    // Shirt front, tie, and the lapels standing out round them.
    add(smax(poly(ax, v, catsbyShirt), n - 0.4, 0.05), 8);
    add(smax(poly(ax, v, catsbyLapel), n - 0.46 + 0.1 * (0.9 - ax), 0.06), 0);
    add(smax(poly(ax, v, catsbyTie), n - 0.47 - 0.05 * smooth(-0.76, -0.68, v), 0.05), 9);
    // Eyes like windows, muzzle of two beads.
    add(smax(rect(ax - 0.3, v - 0.06, 0.15, 0.17, 0.02), n - 0.53, 0.03), 4);
    add(smax(rect(ax - 0.3, v - 0.1, 0.066, 0.13, 0.03), n - 0.58, 0.03), 5);
    add(egg(ax - 0.11, v + 0.23, n - 0.48, 0.15, 0.12, 0.13), 6);
    add(egg(x, v + 0.12, n - 0.53, 0.08, 0.065, 0.08), 7);
    if (material() === 1) paint(disc(ax - 0.5, v + 0.2, 0.12), 11);
  }
  // The hat, on its own axis: h up through the crown, w towards the front.
  const h = (v - 0.36) * 0.985 + n * 0.17, w = n * 0.985 - (v - 0.36) * 0.17;
  if (v > 0) {
    add(smax(poly(ax, v, catsbyEar), abs(n + 0.26) - 0.11, 0.08), 10);
    const e = disc(x, w - 0.02, 1.03, 0.76), rise = 0.12 * smooth(-0.24, 0.02, e) * smooth(0.5, -0.1, w) + 0.1 * x * x;
    add(smax(e, abs(h - rise) - 0.05, 0.06), 2);
    const top = 0.62 - 0.12 * smooth(0.3, 0, ax) - 0.05 * w, c = disc(x, w + 0.06, 0.72 - 0.16 * h - 0.1 * smooth(0.1, 0.6, w) * h, 0.56 - 0.1 * h);
    add(smax(c * 0.95, max(h - top, -h), 0.12), 2);
    add(smax(c - 0.035, abs(h - 0.17) - 0.1, 0.03), 3);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { pupil: '#1c1a1e', shirt: '#f3f0ea', nose: '#e88c98', eye: '#f0c428' } });

// --- Just Another Keymaker: Cuddles ------------------------------------------------------------------
// A cuttlefish curled up as a round pebble: soft arms combed down the front and curled at the tips, wide folds rolled
// round a big eye at each corner, a fat scallop of a fin on each shoulder.

const cuddlesArms = [[-0.43, -0.02], [-0.22, 0.03], [0, -0.03], [0.22, 0.02], [0.43, 0.03]].map(([a, k]) => [a * 0.92, -0.02 + k * 3, 1.06, 0.07, a * 0.96, -0.32 + k, 1.08, 0.13, a, -0.6, 0.92, 0.135, a * 1.08 + k, -0.82, 0.6, 0.13, a * 1.18 + k, -0.96, 0.24, 0.125]);
const cuddlesCurlR = [0.16, -1.02, 0.12, 0.1, 0.18, -1.03, 0.34, 0.11, 0.3, -0.98, 0.5, 0.115, 0.46, -0.98, 0.48, 0.11, 0.56, -1.0, 0.3, 0.1, 0.62, -1.0, 0.14, 0.09];
const cuddlesCurlL = [-0.2, -1.02, 0.12, 0.1, -0.24, -1.03, 0.32, 0.11, -0.38, -0.99, 0.46, 0.115, -0.56, -0.98, 0.44, 0.1, -0.68, -0.98, 0.56, 0.08];

model('133b7259', 'Just Another Keymaker', 'Cuddles', 'body fin fin2 eye', { fin2: 'fin' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(egg(x, y - 0.12, z - 0.36, 1.02, 0.97, 0.8), 0);
  melt(box(x, y - 0.02, z - 0.3, 0.95, 0.93, 0.34, 0.26), 0.2, 0);
  // Folds round the eye: rolls about an axis that points out of the front corner.
  const ex = ax - 0.68, ey = y + 0.4, ez = z - 0.76, q = ex * 0.62 - ey * 0.66 + ez * 0.42, r = sqrt(max(0, ex * ex + ey * ey + ez * ez - q * q));
  melt(hypot(r - 0.25, q - 0.1) - 0.08, 0.06, 0);
  melt(hypot(r - 0.41, q - 0.02) - 0.095, 0.06, 0);
  if (z < 0.8) melt(hypot(r - 0.58, q + 0.1) - 0.1, 0.06, 0);
  add(ball(ex - 0.03, ey + 0.03, ez - 0.02, 0.21), 3);
  if (y < 0.1) {
    for (const p of cuddlesArms) melt(tube(x, y, z, p), 0.06, 0);
    melt(tube(x, y, z, cuddlesCurlR), 0.03, 0);
    melt(tube(x, y, z, cuddlesCurlL), 0.03, 0);
  }
  // Fins of three lobes fanned out from the shoulder.
  if (y > -0.2 && z > 0.3) {
    add(limb(ax, y, z, 0.58, 0.24, 1.0, 0.95, 0.2, 0.76, 0.12, 0.2), 1);
    melt(limb(ax, y, z, 0.58, 0.3, 1.02, 0.88, 0.5, 0.82, 0.12, 0.23), 0.04, 2);
    melt(limb(ax, y, z, 0.56, 0.36, 1.02, 0.66, 0.74, 0.86, 0.12, 0.2), 0.04, 1);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#17151b' } });

// --- Bogwitch Brie: Anopthia -----------------------------------------------------------------------------
// A soft square of smooth skin where the eyes should be, a neat nose high up, a full mouth in the middle and a thin horn
// at each top corner.

model('af018c95', 'Bogwitch Brie', 'Anopthia', 'body nose lip lower horn gap', { nose: 'body', lip: 'body', lower: 'lip', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.4, 1.22, 0.38, 0.4), egg(x, y, z - 0.5, 1.2, 1.2, 1.02), 0.24), 0);
  if (n > -0.2) {
    melt(egg(x, v + 0.04, n - 0.1, 0.9, 0.96, 0.42), 0.24, 0);
    // Shallow hollows, a brow above them, cheeks below.
    carve(egg(ax - 0.34, v - 0.4, n - 0.64, 0.24, 0.19, 0.18), 0.16, 0);
    melt(egg(ax - 0.4, v - 0.02, n - 0.34, 0.3, 0.26, 0.12), 0.3, 0);
    melt(limb(x, v, n, 0, 0.56, 0.42, 0, 0.3, 0.52, 0.06, 0.12), 0.14, 0);
    add(limb(x, v, n, 0, 0.38, 0.52, 0, 0.23, 0.6, 0.09, 0.15), 1);
    melt(egg(ax - 0.17, v - 0.14, n - 0.53, 0.105, 0.11, 0.12), 0.06, 1);
    carve(ball(ax - 0.085, v - 0.06, n - 0.67, 0.06), 0.03, 1);
    carve(limb(x, v, n, 0, 0.03, 0.62, 0, -0.08, 0.6, 0.045), 0.06, 0);
    // The mouth: two peaks above, one fat lip below, corners pressed into the cheeks.
    carve(egg(x, v + 0.33, n - 0.6, 0.44, 0.09, 0.2), 0.05, 5);
    add(tube(ax, v, n, [0, -0.22, 0.56, 0.08, 0.12, -0.19, 0.56, 0.095, 0.37, -0.33, 0.43, 0.045]), 2);
    add(egg(x, v + 0.47, n - 0.5, 0.26, 0.115, 0.17), 3);
    melt(egg(x, v + 0.78, n - 0.36, 0.3, 0.15, 0.12), 0.2, 0);
  }
  add(limb(ax, v, n, 0.66, 0.78, 0.14, 0.79, 1.18, 0.3, 0.13, 0.015), 4);
  return max(dist(), -z);
}, { step: 0.7 });

// --- Fraktal Kaps: Halvar -----------------------------------------------------------------------------
// A weathered old man under a great folded helmet that parts round a ball; his long face grows out of the middle of it
// and hangs down over the front of the key.

const halvarWing = [0.0, -0.06, 0.92, 0.0, 1.05, 0.18, 1.05, 0.66, 0.84, 0.96, 0.46, 1.16, 0.34, 1.14, 0.28, 0.6, 0, 0.3];

model('5351be69', 'Fraktal Kaps', 'Halvar', 'body helm ball face brow eye stache mouth pupil', { helm: 'body', ball: 'helm', face: 'helm', brow: 'face', eye: 'face', stache: 'face', mouth: 'face', pupil: 'ball' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.9, 0.22, 0, 0.82), 0);
  if (z < 0.1) return dist();
  // Two broad wings, thickest at the outer edge, pleated where they face each other.
  const w = smax(poly(ax, v, halvarWing), abs(n - 0.06) - 0.42 - 0.1 * smooth(1.0, 0.2, v), 0.3);
  add(w, 1);
  if (w < 0.06) swell(-0.03 * smooth(0.3, 0.8, sin((v * 0.8 + ax * 1.2) * 20)) * smooth(0.62, 0.42, ax) * smooth(0.5, 0.75, v));
  melt(egg(ax - 0.72, v - 0.26, n - 0.38, 0.34, 0.44, 0.22), 0.14, 1);
  melt(egg(x, v - 0.1, n - 0.4, 0.5, 0.26, 0.24), 0.14, 1);
  carve(ball(x, v - 0.56, n - 0.5, 0.38), 0.06, 1);
  add(ball(x, v - 0.54, n - 0.42, 0.33), 2);
  paint(disc(x, v - 0.6, 0.15), 8);
  if (n > 0) {
    // The head: brow, hollow cheeks, long nose, a moustache like a brush.
    melt(smax(egg(x, v + 0.42, n - 0.4, 0.52, 0.7, 0.42), v + 0.02, 0.1), 0.1, 3);
    carve(egg(ax - 0.21, v + 0.28, n - 0.92, 0.16, 0.1, 0.16), 0.05, 5);
    melt(tube(ax, v, n, [0.05, -0.14, 0.84, 0.07, 0.22, -0.12, 0.82, 0.075, 0.44, -0.24, 0.64, 0.055]), 0.03, 4);
    carve(egg(ax - 0.43, v + 0.52, n - 0.7, 0.12, 0.18, 0.14), 0.08, 3);
    melt(limb(x, v, n, 0, -0.14, 0.82, 0, -0.5, 0.97, 0.065, 0.1), 0.03, 3);
    melt(ball(ax - 0.08, v + 0.5, n - 0.88, 0.07), 0.03, 3);
    add(egg(x, v + 0.94, n - 0.62, 0.27, 0.2, 0.22), 7);
    carve(egg(x, v + 0.86, n - 0.86, 0.11, 0.06, 0.08), 0.03, 7);
    const s = tube(ax, v, n, [0, -0.64, 0.88, 0.095, 0.22, -0.66, 0.82, 0.12, 0.42, -0.84, 0.62, 0.08]);
    add(s, 6);
    if (s < 0.05 && material() === 6) swell(0.016 * sin(x * 46));
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Gaia’s Creature: Pepper -------------------------------------------------------------------------
// A stack of things: an open book, a shy witch peeping over it with her hands on the pages, her floppy
// hat with beads and a toadstool on the brim, and a round little friend sitting on the hat.

const pepperFringe = [-0.92, -0.38, 0.2, 0.14, -0.74, -0.08, 0.46, 0.18, -0.34, -0.0, 0.64, 0.17, 0.08, 0.02, 0.68, 0.17, 0.46, -0.06, 0.62, 0.18, 0.7, -0.34, 0.48, 0.15];
const PEPPER_BEADS = [[-0.2, 7], [0.02, 8], [0.24, 9]];

model('76f058b1', 'Gaia’s Creature', 'Pepper', 'body spine face eye blush hair hat bead bead2 bead3 sash leaf shroom pet top petblush cape', { spine: 'hat', bead2: 'bead', bead3: 'bead', sash: 'hat', top: 'leaf', petblush: 'blush', cape: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The book: pages rise from the fold and droop to the edges, leaf upon leaf.
  const lift = 0.27 + 0.2 * smooth(0, 0.34, ax) - 0.07 * smooth(0.5, 1, ax);
  add(smax(rect(x, y, 1.02, 1.0, 0.05), max(z - lift, -z), 0.04) * 0.9, 0);
  if (z < 0.6 && dist() < 0.05) swell(-0.045 * smooth(0.1, 0.9, sin((z / lift) * 17 + 0.5 * sin(x * 5))));
  add(egg(x, y + 1.0, z - 0.14, 0.14, 0.09, 0.16), 1);
  if (z < 0.2) return dist();
  const u = v - 0.29 + 0.1 * x, h = u * 0.97 + n * 0.24, w = n * 0.97 - u * 0.24;
  add(smax(egg(x, y - 0.1, z - 0.62, 0.98, 0.88, 0.5) - 0.025 * sin(atan2(y, x) * 18 + 6 * z), h, 0.04), 5);
  if (n > -0.4) {
    add(egg(x + 0.04, v + 0.38, n - 0.24, 0.74, 0.36, 0.42), 2);
    if (v < 0) {
      add(egg(abs(x + 0.06) - 0.27, v + 0.34, n - 0.64, 0.075, 0.09, 0.05), 3);
      if (material() === 2) paint(disc(abs(x + 0.06) - 0.4, v + 0.49, 0.11, 0.055), 4);
      add(egg(x + 0.66, v + 0.56, n - 0.46, 0.14, 0.13, 0.13), 2);
      add(egg(x - 0.42, v + 0.64, n - 0.56, 0.13, 0.12, 0.12), 2);
      // Ear, with a curl hanging in front of it.
      add(egg(x - 0.92, v + 0.32, n - 0.22, 0.15, 0.18, 0.13), 2);
      carve(egg(x - 0.95, v + 0.32, n - 0.36, 0.07, 0.09, 0.05), 0.03, 2);
      add(coil(x - 0.66, v + 0.48, n - 0.46, 0.17, 1.5, 0.055, 0.2), 5);
    }
    add(tube(x, v + 0.01 + 0.045 * sin(x * 9), n + 0.04, pepperFringe) - 0.014 * smooth(-0.2, 0.0, v) * sin(v * 28 + 4 * sin(x * 5)), 5);
    // Hat: a brim dipping to the right with its left tip turned up, the cone fallen over her back.
    add(smax(disc(x, w, 1.08, 0.86), abs(h - 0.22 * smooth(0.5, 1.1, -x)) - 0.095, 0.07), 6);
    add(smax(disc(x, w + 0.04, 0.7, 0.56), abs(h - 0.18) - 0.12, 0.1), 10);
    for (const [a, m] of PEPPER_BEADS) add(ball(x - a, h - 0.05, w - 0.86 + 0.4 * a * a, 0.1), m);
    // Leaves and a toadstool at her right temple.
    add(egg((x - 0.7) * 0.8 + (v - 0.44) * 0.6, (v - 0.44) * 0.8 - (x - 0.7) * 0.6, n - 0.42, 0.11, 0.24, 0.1), 11);
    add(egg((x - 0.78) * 0.9 - (v - 0.2) * 0.4, (v - 0.2) * 0.9 + (x - 0.78) * 0.4, n - 0.52, 0.2, 0.1, 0.1), 11);
    add(egg(x - 0.96, v - 0.32, n - 0.42, 0.17, 0.15, 0.16), 12);
  }
  add(limb(x, v, n, 0.24, 0.62, -0.1, 0.66, 0.5, -0.36, 0.42, 0.3), 16);
  if (v < 0.2) return dist();
  // The friend: a ball with a face, and whatever grows on its head.
  const px = x + 0.08, pv = v - 0.76, pn = n - 0.26;
  add(egg(px, pv, pn, 0.47, 0.41, 0.42), 13);
  add(smax(egg(px, pv, pn, 0.51, 0.45, 0.46), 0.24 - pv + 0.06 * cos(atan2(pn, px) * 5), 0.03), 14);
  add(limb(px, pv, pn, 0, 0.4, 0, 0.05, 0.5, 0.02, 0.08, 0.055), 14);
  if (pn > 0.1) {
    add(egg(abs(px) - 0.2, pv - 0.0, pn - 0.375, 0.075, 0.088, 0.05), 3);
    if (material() === 13) paint(disc(abs(px) - 0.31, pv + 0.13, 0.085, 0.05), 15);
    if (material() === 13 && pv < -0.06) paint(abs(hypot(px, pv + 0.05) - 0.09) - 0.026, 3);
  }
  return dist();
}, { step: 0.62, defaults: { face: '#f7eee2', eye: '#1c191c', blush: '#ec6c58', shroom: '#dc3c30', leaf: '#5c8c3c' } });

// --- Gaia’s Creature: Glossa ----------------------------------------------------------------------------
// A troll as tall as he is wide: a heavy jaw, a flaring lip full of fangs, then a steep head that narrows past two rows of
// goggle eyes and a bone for a nose to a see-through brain. Bat ears high up, a strap of skin hanging in front of each.

const glossaC = cos(1.05), glossaS = sin(1.05);
const GLOSSA_EYES = [[-0.31, 0.53, 0.64], [0.31, 0.55, 0.64], [-0.3, 0.1, 0.69], [0.3, 0.1, 0.69]];
const GLOSSA_BEADS = [[0.58, 0.14, 0.56], [0.5, -0.09, 0.7], [-0.6, 0.14, 0.54]];
const GLOSSA_FANGS = [[0.24, -0.98, 0.2], [0.52, -0.91, 0.56], [0.76, -0.75, 0.8], [0.92, -0.48, 0.96]];
const glossaEar = [0.45, 1.5, 0.86, 1.44, 1.24, 1.3, 1.15, 1.02, 1.05, 0.78, 0.68, 0.84];

model('f729057a', 'Gaia’s Creature', 'Glossa', 'body brain rim eye tooth jaw tongue lid ear web', { rim: 'body', tongue: 'jaw', lid: 'body', ear: 'lid', web: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * glossaC + Z * glossaS, n = Z * glossaC - y * glossaS;
  begin();
  // Jaw first; then the lip flaring over it and the head tapering up.
  add(smax(box(x, y, z - 0.22, 0.97, 0.97, 0.4, 0.36), hypot(x, y) - 1.18, 0.2), 5);
  add(egg(x, y + 0.02, z - 0.68, 1.0, 1.0, 0.3), 0);
  melt(limb(x, y, z, 0, 0.12, 0.66, 0, 0.2, 1.28, 0.84, 0.54), 0.24, 0);
  if (dist() < 0.05 && material() === 0) swell(0.03 * (noise(x * 6, v * 6, n * 6, 3) - 0.4) - 0.03 * smooth(0.05, 0.015, n > 0 ? min(abs(x + 0.03 * sin(v * 9)), abs(v - 0.32 - 0.02 * sin(x * 8))) : 1));
  if (z > 0.6) {
    // Ears like bat wings, a heavy strap hanging in front of each.
    const e = poly(ax, z, glossaEar), g = y - 0.14 - 0.25 * (ax - 0.6);
    add(smax(e, abs(g) - 0.08, 0.05), 8);
    if (material() === 8) paint(max(e + 0.08, g), 9);
    melt(limb(ax, y, z, 0.48, -0.1, 1.46, 0.78, -0.3, 0.98, 0.09, 0.13), 0.07, 7);
  }
  if (n > 0) {
    for (const [a, b, c] of GLOSSA_EYES) {
      const p = x - a, q = v - b, t = n - c;
      if (hypot(p, q, t) > 0.45) continue;
      add(egg(p, q, t, 0.215, 0.21, 0.14), 2);
      add(ball(p, q, t - 0.075, 0.13), 3);
    }
    for (const [a, b, c] of GLOSSA_BEADS) add(ball(x - a, v - b, n - c, 0.085), 3);
    // The bone, set on its corner.
    const p = (x + 0.03) * 0.75 + (v + 0.3) * 0.66, q = (v + 0.3) * 0.75 - (x + 0.03) * 0.66;
    add(box(p, q, n - 0.84, 0.17, 0.17, 0.15, 0.06), 4);
    for (const [a, b, c] of GLOSSA_FANGS) add(limb(ax, y, z, a, b, 0.58, c, b * 1.04, 0.2, 0.115, 0.03), 4);
    add(egg(x + 0.04, y + 0.94, z - 0.28, 0.3, 0.16, 0.16), 6);
  }
  add(egg(x + 0.05, y - 0.2 - 0.3 * (z - 1.6), z - 1.6, 0.56, 0.54, 0.31), 1);
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#18161a', tooth: '#f6f1e6' } });

// --- Gaia’s Creature: Paddle ------------------------------------------------------------------------
// A beaver hauled up onto its log, head thrown back: a muzzle more than half as wide as the key, two great teeth, both
// paws on the wood.

model('15350b9b', 'Gaia’s Creature', 'Paddle', 'body fur muzzle nose tooth eye rim ear paw tuft back ring', { muzzle: 'fur', ear: 'fur', paw: 'fur', back: 'body', ring: 'body', rim: 'muzzle', tuft: 'fur' }, (x, y, z) => {
  const X = x + 0.04, ax = abs(X), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The log, cast into a block: grain along the front, year rings on the end.
  const top = 0.44 + 0.04 * sin(x * 4 + 1) * smooth(-0.4, -1, y) + 0.16 * smooth(0.3, 1, y);
  add(smax(rect(x, y, 1.0, 1.0, 0.06), max(z - top, -z), 0.05), 0);
  if (dist() < 0.05) {
    if (x > 0.94) { paint(z - 9, 10); if (hypot(y + 0.5, z - 0.22) < 0.4) { paint(-1, 11); swell(-0.03 * smooth(0.3, 0.9, sin(hypot(y + 0.5, z - 0.22) * 42))); } }
    else if (y > 0.2) paint(-1, 10);
    else swell(-0.022 * smooth(0.2, 0.95, sin((y < -0.94 ? z : y) * 30 + 2.5 * sin(x * 3.4))));
  }
  if (z < 0.25) return dist();
  // Back and shoulders, fur combed away from the face.
  add(egg(x - 0.04, y - 0.36, z - 0.62, 0.86, 0.62, 0.66), 1);
  melt(egg(X, v - 0.06, n - 0.08, 0.78, 0.68, 0.54), 0.12, 1);
  if (dist() < 0.06) swell(0.022 * sin(atan2(v, x) * 24 + 3 * noise(x * 3, y * 3, z * 3, 2)));
  // Muzzle, split down the middle; the fur starts in a ragged line across its cheeks.
  const m = egg(X, v - 0.1, n - 0.34, 0.79, 0.7, 0.62);
  add(m, 2);
  if (m < 0.05 && material() === 2) { swell(-0.05 * smooth(0.05, 0.0, ax) * smooth(0.5, 0.3, v)); paint(0.7 * v - 0.7 * ax + 0.5 + 0.06 * sin((v + ax) * 32), 1); }
  add(egg(X, v - 0.62, n - 0.7, 0.28, 0.18, 0.18), 3);
  melt(egg(X, v - 0.47, n - 0.8, 0.16, 0.14, 0.13), 0.06, 3);
  carve(egg(ax - 0.14, v - 0.6, n - 0.88, 0.085, 0.06, 0.09), 0.04, 3);
  // Teeth hanging over the wood.
  add(box(ax - 0.165 + 0.05 * (v + 0.6), v + 0.62, n - 0.64 - 0.12 * v, 0.155, 0.24, 0.09, 0.04), 4);
  // Eyes far round the sides, ears behind them, a tuft swept back over the head.
  add(egg(ax - 0.72, v - 0.38, n - 0.32, 0.13, 0.14, 0.13), 6);
  add(egg(ax - 0.75, v - 0.39, n - 0.39, 0.09, 0.1, 0.095), 5);
  add(egg(ax - 0.9, v - 0.54, n + 0.02, 0.19, 0.2, 0.12), 7);
  carve(egg(ax - 0.92, v - 0.54, n - 0.1, 0.1, 0.11, 0.07), 0.03, 7);
  add(tube(X, v, n, [0.0, 0.74, 0.48, 0.14, 0.05, 0.92, 0.28, 0.19, 0.1, 1.06, 0.0, 0.15]) - 0.022 * sin((v - 0.6 * n) * 30), 9);
  // Arms and paws.
  melt(limb(ax, v, n, 0.8, -0.08, -0.12, 0.72, -0.42, 0.24, 0.26, 0.18), 0.1, 1);
  if (material() === 1 && dist() < 0.04 && v < 0) swell(0.012 * sin((ax - 0.4 * v) * 34));
  add(egg(ax - 0.7, v + 0.55, n - 0.42, 0.2, 0.18, 0.15), 8);
  add(limb(every(ax - 0.69, 4, 0.1), v, n, 0, -0.59, 0.48, 0, -0.75, 0.47, 0.06, 0.045), 8);
  return dist();
}, { step: 0.6, defaults: { nose: '#7c4430', tooth: '#f8f6f0', eye: '#1a171a' } });

// --- haoN: Carapace -------------------------------------------------------------------------------------
// A blunt square skull in armour: a heavy plate over the top ends in long points between the eyes, with a broad horn
// at its peak; below it a keeled snout, a big hooded eye on each corner with three leaf-shaped fangs under it, and folds behind.

const carapacePlate = [0, 1.3, 1.3, 1.3, 1.3, 0.4, 0.98, 0.34, 0.76, 0.38, 0.54, 0.24, 0.44, -0.3, 0.25, 0.1, 0, -0.38];
const CARAPACE_FANGS = [[0.5, -0.2, 0.5, -0.64, 0.12], [0.76, -0.22, 0.75, -0.68, 0.12], [0.99, -0.16, 0.95, -0.58, 0.1]];

model('e1db839f', 'haoN', 'Carapace', 'body plate horn tooth eye lid gullet', { plate: 'body', horn: 'tooth', lid: 'plate', gullet: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const key = wedge(x, y, z, 0.88, 0.2, 1.1, 0.3, 0.2);
  add(key, 0);
  if (n > -0.5) {
    melt(egg(x, v + 0.48, n - 0.12, 0.76, 0.46, 0.36), 0.14, 0);
    melt(limb(x, v, n, 0, 0, 0.44, 0, -0.96, 0.3, 0.13, 0.2), 0.24, 0);
    // Plate over the brow, ridged along the middle.
    const p = poly(ax, v, carapacePlate), skin = smin(key, egg(x, v - 0.1, n - 0.14, 0.66, 0.78, 0.38), 0.14);
    add(smax(p, skin - 0.12 - 0.06 * smooth(0.3, 0, ax), 0.06), 1);
    // Eye sockets, and folds running back from them.
    carve(ball(ax - 0.76, v - 0.05, n - 0.46, 0.29), 0.05, 5);
    add(hypot(hypot(ax - 0.76, v - 0.05) - 0.24, n - 0.26) - 0.085, 5);
    add(ball(ax - 0.76, v - 0.05, n - 0.24, 0.19), 4);
    if (material() < 2 && dist() < 0.05 && y > -0.35 && ax > 0.6) swell(-0.045 * smooth(0.55, 0.95, sin((y - 0.4 * z) * 22)));
    if (n > 0) for (const [a, b, c, d, r] of CARAPACE_FANGS) { const h = 0.42 - 0.22 * a * a; add(limb(ax, v, n, a, b, h, (a + c) / 2, (b + d) / 2, h + 0.06, r * 0.8, r) * 0.9, 3); add(limb(ax, v, n, (a + c) / 2, (b + d) / 2, h + 0.06, c, d, h - 0.02, r, 0.015), 3); }
    carve(egg(x, v + 1.0, n - 0.3, 0.36, 0.13, 0.2), 0.05, 6);
  }
  add(limb(x * 0.9, v, n, 0, 0.54, 0.4, 0, 1.0, 0.64, 0.33, 0.04), 2);
  return max(dist(), -z);
}, { step: 0.6, defaults: { tooth: '#f0ead0', eye: '#d42828' } });

// --- Jusherhoe: Sleeping Beastie ----------------------------------------------------------------------
// A crocodile of a beast asleep on its own belly: a square, plated head that covers three quarters of the key, big shut
// eyes slanting up at its corners, two short fangs over the lip, and its paws with four claws each tucked in under the chin.

const beastieHide = (u, w) => { const r = w / 0.13 + 0.25 * sin(u * 5), i = floor(r), c = u / (0.145 + 0.03 * sin(i * 2.7)) + 0.37 * i, f = abs(r - i - 0.5), g = abs(c - floor(c) - 0.5); return smooth(0.32, 0.5, max(f, g * 0.94)); };

model('ce3499fc', 'Jusherhoe', 'Sleeping Beastie', 'body eye tooth claw belly spot', { claw: 'tooth', belly: 'body', spot: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Body and belly under the head, the belly in folds.
  add(wedge(x, y, z, 0.86, 0.2, 0.9, 0.02, 0.16), 0);
  add(egg(x, v + 0.72, n - 0.14, 0.52, 0.46, 0.36) - 0.03 * sin(v * 26), 4);
  // Forelegs and claws.
  if (v < 0) {
    add(limb(ax, v, n, 0.78, -0.5, 0.08, 0.77, -0.84, 0.24, 0.26, 0.21), 0);
    const t = every(ax - 0.77, 4, 0.135);
    add(limb(t, v, n, 0, -0.84, 0.36, 0, -0.96, 0.36, 0.085, 0.08), 0);
    add(limb(t, v, n, 0, -0.98, 0.4, 0, -1.12, 0.36, 0.075, 0.035), 3);
  }
  if (dist() < 0.05 && material() === 0) swell(-0.024 * beastieHide(ax > 0.94 ? y : x, z));
  if (v > -1) {
    // The head: a square slab, brows raised over the sunken lids.
    add(box(x, v - 0.22, n - 0.06, 1.0, 0.77, 0.46, 0.16), 0);
    if (n > 0.1) {
      melt(egg(x, v + 0.18, n - 0.44, 0.44, 0.34, 0.17), 0.14, 0);
      const u = (ax - 0.64) * 0.87 + (v - 0.42) * 0.49, w = (v - 0.42) * 0.87 - (ax - 0.64) * 0.49;
      carve(egg(u, w, n - 0.58, 0.36, 0.22, 0.2), 0.05, 0);
      if (dist() < 0.05 && material() === 0) swell(-0.02 * beastieHide(x, v) - 0.035 * smooth(0.04, 0, ax));
      add(egg(u, w - 0.03, n - 0.45, 0.33, 0.175, 0.19), 0);
      paint(max(disc(u, w - 0.03, 0.29, 0.135), 0.5 - n), 1);
      melt(tube(u, w, n, [-0.36, 0.02, 0.54, 0.05, -0.14, 0.2, 0.56, 0.07, 0.16, 0.22, 0.52, 0.07, 0.36, 0.08, 0.44, 0.045]), 0.04, 0);
      add(tube(u, w, n, [-0.33, -0.05, 0.53, 0.035, 0, -0.17, 0.59, 0.05, 0.33, -0.05, 0.52, 0.035]), 1);
      // Nostrils.
      melt(limb(ax, v, n, 0.13, 0.04, 0.62, 0.32, -0.12, 0.56, 0.085, 0.06), 0.04, 0);
      carve(limb(ax, v, n, 0.12, -0.08, 0.7, 0.26, -0.2, 0.66, 0.05), 0.03, 0);
    } else if (dist() < 0.05 && material() === 0) swell(-0.024 * beastieHide(ax > 0.9 ? n : x, v));
    add(egg(ax - 0.62, v - 0.96, n - 0.36, 0.17, 0.08, 0.13), 5);
    add(limb(ax, v, n, 0.5, -0.5, 0.42, 0.47, -0.8, 0.5, 0.13, 0.035), 2);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { tooth: '#f4eee0' } });
