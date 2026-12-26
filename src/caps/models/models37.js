// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
} from '../../render/sdf.js';
import { every, square, hood, paw } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models36.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- MFC: Coqui v1.5 ---------------------------------------------------------------------------------
// A tree frog squatting on the small bare top of a steep, sharp-edged key: one smooth humped back,
// legs folded along its sides, blunt snout hanging over the front edge.

model('c0eb47e1', 'MFC', 'Coqui v1.5', 'body frog eye pupil', { frog: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.62, 0.03, 0, 0.94), 0);
  if (z > 0.7) {
    // Back highest behind the eyes, falling away to the rump and the snout.
    add(egg(x, y - 0.12, z - 1.14, 0.47, 0.62, 0.4), 1);
    melt(egg(x, y + 0.4, z - 1.17, 0.47, 0.46, 0.27), 0.16, 1);
    melt(limb(ax, y, z, 0.08, -0.5, 1.2, 0.14, -0.68, 1.16, 0.2, 0.15), 0.1, 1);
    // Jaw line from the snout back under the eye.
    if (y < 0) carve(hypot(disc(x, y + 0.36, 0.46, 0.5) + 0.01, z - 1.06) - 0.022, 0.03, 1);
    // Hind legs folded against the flanks, front legs tucked under the chin.
    melt(limb(ax, y, z, 0.38, 0.5, 1.06, 0.53, 0.06, 1.12, 0.13, 0.11), 0.02, 1);
    add(limb(ax, y, z, 0.55, 0.08, 1.0, 0.5, 0.46, 0.98, 0.08, 0.06), 1);
    add(limb(ax, y, z, 0.44, -0.02, 1.1, 0.55, -0.34, 1.0, 0.09, 0.075), 1);
    add(limb(ax, y, z, 0.55, -0.34, 0.99, 0.4, -0.54, 0.98, 0.07, 0.06), 1);
    // Eyes set into the sides of the head.
    melt(ball(ax - 0.355, y + 0.46, z - 1.26, 0.15), 0.06, 1);
    add(ball(ax - 0.39, y + 0.48, z - 1.28, 0.13), 2);
    paint(ball(ax - 0.47, y + 0.56, z - 1.34, 0.06), 3);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1d1c20' } });

// --- NibbNubb Keycaps: Ben Mazard ----------------------------------------------------------------------
// A glaring skull as wide as the key, round eyeballs under an angry brow and two rows of teeth, on a base fringed like a rug.

const MAZARD_CRACKS = [
  [-0.46, 0.9, -0.3, 0.74, -0.34, 0.66, -0.14, 0.62], [0.02, 0.8, 0.12, 0.7, 0.1, 0.6], [0.0, 0.7, 0.24, 0.7],
  [-0.8, 0.3, -0.68, 0.18, -0.74, 0.08, -0.6, 0.02], [0.5, 0.86, 0.6, 0.74], [-0.2, -0.78, -0.24, -0.92], [0.3, -0.82, 0.34, -0.94],
];

const mazardLine = (x, v, p) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], 0.018)); return d; };

model('6df81fa', 'NibbNubb Keycaps', 'Ben Mazard', 'body fringe eye pupil tooth gap crack', { fringe: 'body', pupil: 'eye', tooth: 'body', crack: 'gap' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.08, 0.98, 0.06, 0.08), 1);
  if (dist() < 0.06) swell(0.032 * sin((ax > abs(v + 0.1) ? v : x) * 46 + 1.5 * noise(x * 3, v * 3, n * 3, 4)));
  // The skull is drawn a little narrower than it is, then stretched to the width of the key.
  const p = x / 1.13, ap = ax / 1.13, w = (v - 0.01) / 1.06;
  if (n > -0.3) {
    add(smax(egg(p, w - 0.32, n - 0.16, 0.88, 0.7, 0.62), rect(p, w - 0.32, 0.84, 0.64, 0.46), 0.1), 0);
    melt(limb(ap, w, n, 0.44, -0.06, 0.52, 0.66, 0.06, 0.3, 0.16, 0.18), 0.1, 0);
    melt(egg(p, w + 0.12, n - 0.44, 0.66, 0.16, 0.36), 0.08, 0);
    add(smax(egg(p, w + 0.5, n - 0.24, 0.74, 0.56, 0.6), rect(p, w + 0.54, 0.7, 0.4, 0.28), 0.1), 0);
  }
  if (n > 0.2) {
    // Mouth: a wide grin, corners up, two rows of seven.
    const g = w + 0.47 - 0.16 * p * p, m = n - 0.82 + 0.34 * p * p;
    carve(max(rect(p, g, 0.6, 0.26, 0.1), -m - 0.16), 0.02, 5);
    add(box(every(p, 7, 0.158), abs(g) - 0.12, m + 0.08, 0.068, 0.108, 0.1, 0.035), 4);
    // Eyeballs in deep sockets under a heavy brow that dives to the middle.
    carve(egg(ap - 0.37, w - 0.18, n - 0.86, 0.27, 0.26, 0.26), 0.05, 0);
    add(ball(ap - 0.37, w - 0.17, n - 0.6, 0.24), 2);
    paint(max(disc(ap - 0.37, w - 0.18, 0.06, 0.2), 0.6 - n), 3);
    melt(limb(ap, w, n, 0.08, 0.27, 0.78, 0.58, 0.56, 0.54, 0.1, 0.1), 0.12, 0);
    carve(limb(ap, w, n, 0, 0.36, 0.94, 0.02, 0.5, 0.86, 0.04, 0.03), 0.06, 0);
    // Short pinched nose.
    melt(egg(p, w - 0.1, n - 0.76, 0.15, 0.2, 0.13), 0.06, 0);
    carve(max(poly(ap, w, [0, 0.14, 0.06, 0.1, 0.16, -0.07, 0.07, -0.11, 0, -0.05]), 0.7 - n), 0.02, 5);
    if (dist() < 0.05 && material() === 0) {
      let d = 9; for (const c of MAZARD_CRACKS) d = min(d, mazardLine(p, w, c));
      sink(d, 0.03, 6, 0.01);
      swell(0.012 * noise(x * 7, v * 7, n * 7, 2));
    }
  }
  return dist();
}, { step: 0.6, defaults: { gap: '#1a171a', eye: '#1a171a' } });

// --- Alee Keycaps: Olee -----------------------------------------------------------------------------------
// A girl with little horns, eyes shut and content: a round head in front of a square block of long hair, fringe in separate locks.

const OLEE_LOCKS = [[-0.52, -0.84, -0.02, 0.2], [-0.36, -0.5, 0.14, 0.19], [-0.17, -0.22, 0.2, 0.17], [0.0, 0.04, 0.05, 0.16], [0.17, 0.26, 0.1, 0.16], [0.36, 0.52, 0.2, 0.19], [0.52, 0.84, -0.02, 0.2]];

model('ab33fee5', 'Alee Keycaps', 'Olee', 'body face horn lash cheek mouth ear collar tie', { ear: 'face', mouth: 'face', tie: 'lash' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 1.14, 0.22, 0.16), 0);
  if (n > -0.35) {
    // Long hair either side, flaring to the corners.
    melt(tube(ax, v, n, [0.6, 0.5, 0.1, 0.24, 0.76, 0.0, 0.1, 0.24, 0.74, -0.5, 0.12, 0.26, 0.76, -0.86, 0.12, 0.26]), 0.2, 0);
    add(smax(egg(x, v - 0.14, n - 0.04, 0.86, 0.92, 0.46), -0.1 - n, 0.1), 0);
    if (n > 0) {
      const h = egg(x, v - 0.16, n - 0.14, 0.9, 0.9, 0.61);
      if (h < 0.15) {
        let d = 0.5 - v, lift = 0;
        for (const [a, b, c, r] of OLEE_LOCKS) {
          const s = clamp((0.86 - v) / (0.86 - c)), e = abs(x - a - (b - a) * s * s) - r * min(1, 2 * (1 - s) + 0.05), k = max(e, c - v);
          if (k < d) { d = k; lift = clamp(-e / r); }
        }
        add(smax(h - 0.05 * lift * smooth(0.85, 0.35, v), d, 0.03), 0);
      }
      // Face: wide at the eyes, small pointed chin.
      add(egg(x, v + 0.16, n - 0.3, 0.76, 0.64, 0.42), 1);
      melt(egg(x, v + 0.68, n - 0.4, 0.28, 0.2, 0.2), 0.26, 1);
      melt(ball(x, v + 0.32, n - 0.7, 0.05), 0.08, 1);
      add(egg(ax - 0.88, v + 0.08, n - 0.36, 0.1, 0.18, 0.14), 6);
      if (v < 0.1) {
        // Closed eyes with a lash at the outer end, cheek marks that point inwards.
        raise(min(line(ax, v, 0.17, -0.24, 0.27, -0.185, 0.03), line(ax, v, 0.27, -0.185, 0.42, -0.19, 0.042), line(ax, v, 0.42, -0.19, 0.59, -0.29, 0.042)), 0.03, 3, 0.02);
        raise(poly(ax, v, [0.36, -0.45, 0.56, -0.38, 0.55, -0.54]) - 0.015, 0.025, 4, 0.02);
        sink(min(line(ax, v, 0, -0.53, 0.07, -0.56, 0.018), line(ax, v, 0.07, -0.56, 0.17, -0.52, 0.018)), 0.03, 5, 0.01);
      }
      // Collar and tie under the chin.
      add(box(x, v + 0.96, n - 0.3, 0.3, 0.12, 0.12, 0.05), 7);
      add(box(x, v + 0.96, n - 0.36, 0.09, 0.13, 0.12, 0.03), 8);
    }
    add(limb(ax, v, n, 0.42, 0.94, 0.26, 0.45, 1.34, 0.26, 0.105, 0.03), 2);
  }
  return dist();
}, { step: 0.6, defaults: { collar: '#ece8e8' } });

// --- Amano Studio: Oath ----------------------------------------------------------------------------------------
// A robe thrown over a tall key: the cloth sinks to a point at the front, and two cupped hands reach out from under its hem.

model('2db5511', 'Amano Studio', 'Oath', 'body hand sleeve hem', { hand: 'body', sleeve: 'body', hem: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The roof drops from the back corners to the middle of the front edge, creased towards that point.
  const a = atan2(x, y + 0.95), q = hypot(x, y + 0.95);
  const roof = 0.93 + 0.4 * smooth(-0.6, 0.7, y) + 0.22 * smooth(0.06, 0.55, ax) * smooth(0.7, -0.5, y);
  const fold = z > 0.7 ? 0.045 * sin(a * 17 + 2 * noise(x * 2, y * 2, 1, 6)) * smooth(0.25, 0.8, q) : 0.03 * sin((abs(x) > abs(y) ? y : x) * 15 + 3 * noise(x * 2, y * 2, z, 3)) * smooth(0.05, 0.4, z);
  add(smax(cap(x, y, z, 0.86, 0.12, 0, 1.44), (z - roof - fold) * 0.8, 0.14) - (z > 0.7 ? 0 : fold * 0.6), 0);
  melt(ball(ax - 0.66, y - 0.66, z - 1.2, 0.17), 0.12, 0);
  if (y < 0) {
    // The opening, and the hem that hangs round it.
    carve(box(x, y + 1.0, z - 0.42, 0.74, 0.5, 0.48, 0.16), 0.04, 2);
    melt(tube(ax, y, z, [0, -0.66, 0.94, 0.09, 0.2, -0.73, 1.02, 0.12, 0.5, -0.76, 1.06, 0.14, 0.8, -0.78, 0.9, 0.14, 0.88, -0.88, 0.5, 0.12, 0.92, -0.95, 0.1, 0.1]), 0.08, 3);
    // Hands: w runs up them, o comes out of them.
    const w = (z - 0.5) * 0.7 + (y + 0.91) * 0.714, o = (z - 0.5) * 0.714 - (y + 0.91) * 0.7, d = hypot(x, w, o) - 0.8;
    if (d < 0.2) {
      add(egg(ax - 0.32, w - 0.08, o + 0.02, 0.29, 0.28, 0.18), 1);
      // The heel of the hand and the hollow of the palm, then four short fingers side by side.
      melt(egg(ax - 0.44, w - 0.08, o - 0.11, 0.14, 0.2, 0.12), 0.05, 1);
      carve(egg(ax - 0.23, w - 0.03, o - 0.23, 0.14, 0.12, 0.13), 0.06, 1);
      const f = clamp(round((ax - 0.09 - 0.25 * (w + 0.3)) / 0.125), 0, 3), g = ax - 0.09 - f * 0.125 - 0.25 * (w + 0.3);
      add(tube(g, w, o, [0, -0.13, 0.08, 0.07, 0, -0.23, 0.1, 0.068, 0, -0.33 + 0.045 * abs(f - 1), 0.04, 0.06]), 1);
      add(tube(ax, w, o, [0.52, 0.1, 0.06, 0.09, 0.62, -0.08, 0.1, 0.08, 0.6, -0.24, 0.1, 0.06]), 1);
    } else add(d, 1);
  }
  return dist();
}, { step: 0.6 });

// --- Bailong: Hamster ------------------------------------------------------------------------------------------------
// A hamster in a hooded suit with everything squeezed shut: two heavy furry brows, enormous cheeks, a tiny nose and mouth between them.

model('f2c8fad', 'Bailong', 'Hamster', 'body rim ear inner face lid brow nose mouth dot', { rim: 'body', ear: 'body', inner: 'ear', lid: 'face', nose: 'brow', dot: 'brow' }, (x, y, z) => {
  const Z = z - 0.6, n = Z * C - y * S;
  let ax = abs(x), v = y * C + Z * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.4, 1.2, 0.34, 0.3), 0);
  melt(egg(x, v - 0.2, n - 0.02, 0.84, 0.88, 0.62), 0.1, 0);
  if (n > -0.5) {
    // Cupped ears on the corners of the hood.
    add(smax(egg(ax - 0.62, v - 0.98, n - 0.12, 0.19, 0.19, 0.13), 0.04 - n, 0.03), 2);
    carve(egg(ax - 0.62, v - 0.99, n - 0.27, 0.12, 0.12, 0.09), 0.02, 3);
  }
  if (n > 0) {
    // The face is stretched to the edges of the key.
    x /= 1.14; ax /= 1.14; v = (v + 0.05) / 1.08;
    // Opening of the hood: narrow at the brow, wide at the cheeks.
    const f = smin(disc(x, v - 0.36, 0.68, 0.5), disc(ax - 0.36, v + 0.28, 0.56, 0.48), 0.12);
    melt(hypot(f - 0.03, n - 0.3) - 0.075, 0.05, 1);
    if (f < 0.12) {
      const b = smin(egg(ax - 0.27, v - 0.48, n - 0.42, 0.42, 0.35, 0.34), egg(ax - 0.5, v + 0.3, n - 0.4, 0.43, 0.42, 0.42), 0.02), k = egg(x, v - 0.5, n - 0.44, 0.4, 0.3, 0.33);
      const s = b < 0.06 ? 0.036 * (noise(atan2(v - 0.05, x) * 17, hypot(x, v) * 3.5, 1, 5) - 0.3) * smooth(0.2, 0.36, hypot(x, v)) : 0;
      add(smin(b, k, 0.08) - s, 4);
      // The fold where the eyes are.
      if (ax > 0.14 && abs(v - 0.14 + 0.1 * (ax - 0.4)) < 0.045) paint(0.4 - n, 5);
      // Muzzle, nose and the small mouth with a bead either side.
      melt(egg(x, v + 0.02, n - 0.56, 0.24, 0.24, 0.26), 0.06, 4);
      melt(egg(ax - 0.14, v + 0.12, n - 0.74, 0.17, 0.16, 0.14), 0.03, 4);
      add(egg(x, v - 0.05, n - 0.84, 0.105 + 0.25 * clamp(v - 0.05, -0.1, 0.1), 0.085, 0.08), 7);
      melt(egg(x, v + 0.5, n - 0.54, 0.26, 0.16, 0.2), 0.05, 4);
      add(egg(x, v + 0.38, n - 0.74, 0.11, 0.1, 0.1), 8);
      add(egg(ax - 0.21, v + 0.46, n - 0.7, 0.08, 0.075, 0.07), 9);
      add(egg(ax - 0.15, v - 0.58, n - 0.74, 0.06, 0.07, 0.045), 6);
    }
  }
  return dist() > 0.3 ? dist() - 0.12 : dist();
}, { step: 0.55 });

// --- Mariotheguy: Doug ------------------------------------------------------------------------------------------------------
// A plump rounded key with a face of loose clay pieces: a huge egg of a nose in the middle, round eyes beside it under two
// sausage brows, a tongue hanging out over the front edge, and one long grin stuck on round the left front corner.

const DOUG_BROW = [0.24, 0.42, 1.06, 0.12, 0.42, 0.47, 1.04, 0.15, 0.63, 0.41, 0.97, 0.145, 0.8, 0.27, 0.84, 0.1];
const DOUG_TONGUE = [0.05, -0.42, 0.99, 0.14, 0.06, -0.66, 0.97, 0.19, 0.08, -0.88, 0.72, 0.18];
const DOUG_GRIN = [-0.94, -0.12, 0.6, 0.12, -0.9, -0.5, 0.6, 0.17, -0.68, -0.82, 0.54, 0.185, -0.24, -0.97, 0.44, 0.145];

model('d5b54f69', 'Mariotheguy', 'Doug', 'body brow eye nose tongue grin hole', { nose: 'brow', grin: 'nose', tongue: 'nose', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), s = (ax ** 3.4 + abs(y) ** 3.4) ** (1 / 3.4), h = max(z, 0) / 1.1;
  begin();
  // A pillow on a square foot.
  add(smax(((s ** 3 + h ** 3) ** (1 / 3) - 1) * 0.8, -z, 0.04), 0);
  if (dist() < 0.5 && z > 0.1) {
    carve(ball(ax - 0.53, y - 0.12, z - 1.08, 0.19), 0.05, 0);
    add(ball(ax - 0.53, y - 0.12, z - 1.0, 0.16), 2);
    add(tube(ax, y, z, DOUG_BROW), 1);
    add(egg(x, y + 0.1, z - 1.17, 0.4, 0.26, 0.27), 3);
    if (y < 0) {
      carve(egg(x - 0.05, y + 0.42, z - 1.08, 0.23, 0.13, 0.16), 0.03, 6);
      add(tube(x, y, z, DOUG_TONGUE), 4);
      // Two shallow notches across the grin.
      add(tube(x, y, z, DOUG_GRIN) + 0.02 * smooth(0.05, 0, abs(abs(x - y + 0.02) - 0.16)), 5);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Zuno Studio: Oink Oink ----------------------------------------------------------------------------------------------------
// A pig leaning on its folded arms: jowls wider than the top of its head, folded ears on the corners, a broad flat snout.

model('9410f32', 'Zuno Studio', 'Oink Oink', 'body snout eye ear cheek hoof hole', { ear: 'body', cheek: 'body', hoof: 'body', hole: 'snout' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.36, 1.2, 0.2, 0.3), 0);
  if (n > -0.5) {
    melt(egg(x, v - 0.36, n - 0.06, 0.76, 0.58, 0.6), 0.1, 0);
    melt(egg(x, v + 0.26, n - 0.08, 1.08, 0.6, 0.62), 0.16, 0);
    // Ears fold forward over the top corners.
    const e = poly(ax, v, [0.86, 0.88, 0.52, 0.88, 0.8, 0.54]) - 0.1;
    add(smax(e, abs(n - 0.36 + 0.5 * hypot(ax - 0.7, v - 0.78) ** 2) - 0.1, 0.1), 3);
  }
  if (n > 0) {
    paint(disc(ax - 0.62, v + 0.32, 0.15), 4);
    // Arms laid along the bottom, hooves nearly meeting.
    add(limb(ax, v, n, 0.8, -0.72, 0.3, 0.27, -0.66, 0.66, 0.2, 0.15), 0);
    paint(ball(ax - 0.2, v + 0.66, n - 0.74, 0.21), 5);
    if (material() === 5 && ax > 0.45) paint(1, 5);
    add(egg(ax - 0.42, v - 0.24, n - 0.56, 0.095, 0.12, 0.09), 2);
    // Snout, notched below.
    melt(egg(x, v + 0.05, n - 0.6, 0.36, 0.28, 0.16), 0.08, 0);
    add(smax(max(rect(x, v + 0.03, 0.36, 0.25, 0.2), 0.12 - hypot(x, v + 0.36)), abs(n - 0.72) - 0.13, 0.09), 1);
    carve(egg(ax - 0.11, v + 0.01, n - 0.88, 0.05, 0.075, 0.08), 0.02, 6);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1d1a1e' } });

// --- Bad Magic Trick: Monstare -----------------------------------------------------------------------------------------------------
// A flat square monster, ragged fur all round the edge: horns on the corners, eyes rolled upwards, a droopy mouth pulled open.

const MONSTARE_LIP = [0, -0.35, 0.22, -0.37, 0.36, -0.44, 0.5, -0.6, 0.66, -0.7, 0.56, -0.79, 0.3, -0.77, 0, -0.78];

model('f6f71809', 'Bad Magic Trick', 'Monstare', 'body horn tip eye iris pupil nose lip mouth gap tooth', { tip: 'horn', lip: 'horn', tooth: 'lip', iris: 'eye', nose: 'body', gap: 'pupil', mouth: 'gap' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = smax(wedge(x, y, z, 0.96, 0.1, 1.2, 0.2, 0.12), v - 0.79, 0.12);
  // Fur stands out in points along the sides and the top.
  const side = smooth(0.7, 0.86, max(ax, v + 0.14, -v - 0.2)), t = ax > max(v + 0.14, -v - 0.2) ? v * 24 + 5 * noise(n * 3, 1, sign(x), 5) : x * 26 + 7 * noise(n * 4, x, 1, 6);
  add(b - (b < 0.15 ? 0.075 * side * ((1 - abs(sin(t * 0.5))) ** 1.3 * 1.5 - 0.35) * smooth(0.3, 0.05, n) * (v < -0.7 ? 0.55 : 1) : 0), 0);
  if (n > -0.3) add(tube(ax, v, n, [0.72, 0.68, 0.14, 0.17, 0.82, 0.86, 0.22, 0.135, 0.86, 1.02, 0.29, 0.085, 0.79, 1.17, 0.34, 0.025]), 1);
  if (material() === 1) paint(1.03 - v, 2);
  if (n > 0) {
    // Eyes in three flat layers, each a little higher than the last.
    add(egg(ax - 0.5, v - 0.2, n - 0.22, 0.25, 0.3, 0.14), 3);
    add(egg(ax - 0.48, v - 0.27, n - 0.33, 0.155, 0.17, 0.09), 4);
    add(egg(ax - 0.47, v - 0.33, n - 0.41, 0.09, 0.095, 0.06), 5);
    add(egg(x, v - 0.1, n - 0.24, 0.13, 0.055, 0.07), 6);
    add(limb(x, v, n, 0, 0.1, 0.25, 0, -0.02, 0.24, 0.045), 6);
    if (v < -0.2) {
      melt(egg(x, v + 0.56, n - 0.16, 0.74, 0.34, 0.14), 0.08, 0);
      const l = poly(ax, v, MONSTARE_LIP);
      add(smax(l, abs(n - 0.24) - 0.14, 0.05), 7);
      carve(max(rect(x, v + 0.56, 0.35 - 0.2 * (v + 0.56), 0.145, 0.08), 0.28 - n), 0.02, 8);
      carve(max(poly(ax, v, [0.42, -0.56, 0.45, -0.69, 0.57, -0.69]), 0.22 - n), 0.02, 9);
      add(limb(every(x, 5, 0.12), v, n, 0, -0.7, 0.31, 0, -0.58, 0.31, 0.05, 0.015), 10);
    }
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#1a171c' } });

// --- Binirias: Mume -----------------------------------------------------------------------------------------------------------------
// A small dragon scaled like a pine cone: big domed eyes, two ropes of scales coming down between them to the nose, pointed ears at the back.

model('16168f51', 'Binirias', 'Mume', 'body crest ridge eye ear nose', { ridge: 'body', crest: 'body', ear: 'crest', nose: 'crest' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.16, 0.22, 0.26), 0);
  if (dist() < 0.14) {
    // Small scales on top, big loose ones down the front and the sides.
    if (v < -0.38 || n < -0.05) swell(0.13 * (scales(abs(x) > abs(y) ? y : x, z, 0.36, 0.24) - 0.5));
    else swell(0.07 * (scales(x, v, 0.24, 0.17) - 0.5));
  }
  if (n > -0.4) {
    // Leaves standing along the back edge, and the two pointed ears.
    const e = every(x, 4, 0.34);
    melt(smax(egg(e, v - 0.72, n - 0.12, 0.17, 0.3, 0.12), abs(e) + 0.5 * (v - 0.72) - 0.17, 0.03), 0.03, 1);
    add(egg(ax - 0.78, v - 0.74, n - 0.14, 0.2, 0.3, 0.16), 4);
    melt(limb(ax, v, n, 0.78, 0.82, 0.18, 0.9, 1.12, 0.26, 0.16, 0.02), 0.08, 4);
  }
  if (n > 0) {
    // Eyes like polished domes, with a lid of scales round each.
    const p = ax - 0.56, q = v - 0.02, u = p * 0.94 + q * 0.34, w = q * 0.94 - p * 0.34;
    melt(hypot(disc(u, w, 0.35, 0.3), n - 0.28) - 0.07 - 0.03 * abs(sin(atan2(w, u) * 6)), 0.03, 0);
    add(egg(u, w, n - 0.28, 0.33, 0.28, 0.25), 3);
    // Middle plate of leaves, folded down the centre.
    if (ax < 0.4) add(smax(egg(x, v - 0.24, n - 0.24, 0.26, 0.66, 0.24), -0.4 - v, 0.05) - 0.09 * (scales(x, v, 0.52, 0.2) - 0.5), 1);
    // The two ropes, ring after ring.
    const r = 0.6 + 0.45 * abs(sin(v * 15 + 4 * ax));
    add(tube(ax, v, n, [0.5, 0.66, 0.3, 0.13 * r, 0.36, 0.46, 0.4, 0.15 * r, 0.24, 0.18, 0.46, 0.145 * r, 0.16, -0.1, 0.48, 0.125 * r, 0.1, -0.34, 0.47, 0.1 * r]), 2);
    // Nose.
    add(egg(ax - 0.11, v + 0.44, n - 0.46, 0.13, 0.1, 0.11), 5);
    add(egg(x, v + 0.34, n - 0.52, 0.1, 0.1, 0.09), 5);
    add(egg(x, v + 0.57, n - 0.38, 0.14, 0.08, 0.1), 5);
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#1d1a20' } });

// --- Bungkee: Dink --------------------------------------------------------------------------------------------------------------------
// A baby triceratops tucked into a blanket, frill puffed up behind its head and paws over the edge, done up with a big safety pin.

model('98dda2d0', 'Bungkee', 'Dink', 'body frill face horn eye mouth paw pin', { paw: 'face', mouth: 'face', pin: 'frill' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.06, 0.24, 0.2), 0);
  if (n > -0.3) {
    // The left side of the blanket lies over the right one.
    const fold = x - 0.12 - 0.14 * sin((v + 0.2) * 4) + 0.3 * smooth(-0.5, -0.15, v);
    raise(max(fold, v + 0.24), 0.05, 0, 0.05);
    melt(hypot(disc(x, v - 0.18, 0.8, 0.54), n - 0.22) - 0.1, 0.08, 0);
    // Frill: one arch round the head, its edge in seven soft scallops.
    const a = atan2(x, v - 0.36), r = hypot(x / 0.9, (v - 0.36) / 0.8) - 0.98 - 0.085 * abs(cos(clamp(a, -1.8, 1.8) * 4)) ** 0.7;
    const f = smax(r * 0.8, 0.16 - v, 0.1);
    add(smax(f, abs(n - 0.16) - 0.2 - 0.035 * abs(cos(clamp(a, -1.8, 1.8) * 4)) ** 0.7, 0.2), 1);
    // Head: broad and round, with a wide sulky upper lip.
    add(egg(x, v - 0.28, n - 0.24, 0.74, 0.56, 0.32), 2);
    melt(egg(x, v - 0.04, n - 0.34, 0.58, 0.22, 0.2), 0.14, 2);
    if (n > 0.3) {
      sink(min(line(ax, v, 0, 0.0, 0.15, 0.04, 0.022), line(ax, v, 0.15, 0.04, 0.33, 0.0, 0.022), line(ax, v, 0.33, 0.0, 0.45, -0.09, 0.02)), 0.03, 5, 0.01);
      add(limb(x, v, n, 0, 0.34, 0.54, 0, 0.46, 0.72, 0.15, 0.08), 3);
      const p = ax - 0.42, q = v - 0.32;
      add(egg(p * 0.8 + q * 0.6, q * 0.8 - p * 0.6, n - 0.52, 0.1, 0.14, 0.07), 4);
    }
    add(limb(ax, v, n, 0.4, 0.66, 0.44, 0.43, 0.78, 0.6, 0.13, 0.08), 3);
    // Paws reach outwards, three toes each.
    const p = ax - 0.68, s = v + 0.12, e = p * 0.86 + s * 0.5, t = s * 0.86 - p * 0.5;
    add(egg(e, t, n - 0.42, 0.25, 0.17, 0.15), 6);
    if (material() === 6 && dist() < 0.05) swell(-0.035 * smooth(0.06, 0.16, e) * smooth(0.5, 1, cos(t * 40)));
    // The pin: spring, two wires and the cap.
    const m = n - 0.38, w = v + 0.08;
    add(ring(x + 0.54, w + 0.74, m, 0.12, 0.06), 7);
    add(tube(x, w, m, [-0.5, -0.86, 0, 0.06, -0.08, -0.77, 0.02, 0.06, 0.42, -0.52, 0.04, 0.08]), 7);
    add(limb(x, w, m, -0.48, -0.62, 0, -0.2, -0.5, -0.05, 0.065, 0.05), 7);
    add(tube(x, w, m, [0.2, -0.42, 0.03, 0.115, 0.56, -0.28, 0.03, 0.13, 0.62, -0.4, 0.03, 0.12, 0.42, -0.5, 0.03, 0.1]), 7);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1a171c' } });

// --- Luna Keycaps: Cat Bento -------------------------------------------------------------------------
// A cat with a lunch on its lid: two soft ears along the back edge, a small happy face, and four helpings below it.

model('eabcfffa', 'Luna Keycaps', 'Cat Bento', 'body ear eye shine smile first second third fourth', { ear: 'body', smile: 'eye', second: 'first', fourth: 'third' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The sides run straight on up into the ears; between them the lid drops to a flat deck.
  const t = abs(ax - 0.36) / 0.36, rise = 0.62 * smooth(0.12, 0.56, y) * max(0.06, 1 - t);
  add(smax(cap(x, y, z, 0.62, 0.14, 0, 1.7), (z - 1.0 - rise) * 0.55, 0.06), 0);
  if (z > 0.8) {
    carve(egg(ax - 0.35, y - 0.3, z - 1.3, 0.17, 0.16, 0.14), 0.1, 1);
    // Eyes and a small round smile.
    paint(hypot(ax - 0.2, y - 0.2) - 0.1, 2);
    paint(hypot(x - 0.2 * sign(x) + 0.035, y - 0.235) - 0.04, 3);
    paint(max(abs(hypot(x, y - 0.19) - 0.055) - 0.024, y - 0.19), 4);
    // Lunch.
    melt(egg(x + 0.33, y + 0.13, z - 0.98, 0.3, 0.19, 0.16), 0.015, 5);
    melt(egg(x + 0.33, y + 0.47, z - 0.97, 0.3, 0.2, 0.17), 0.015, 6);
    melt(egg(x - 0.32, y + 0.13, z - 0.98, 0.3, 0.19, 0.16), 0.015, 7);
    melt(egg(x - 0.32, y + 0.47, z - 0.97, 0.3, 0.2, 0.17), 0.015, 8);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#1c1a1e', shine: '#ffffff' } });

// --- MUBAI: Fluid Corrosion Mask -----------------------------------------------------------------------
// The mask runs off one half of the face and leaves bare teeth and a raw eye behind. A cap with "Fluid" across its
// turned-up brim, big headphones.

const CORROSION_DRIPS = [-0.62, -0.56, 0.1, -0.38, -0.78, 0.11, -0.13, -0.66, 0.09, 0.1, -0.86, 0.11, 0.36, -0.72, 0.09, 0.6, -0.68, 0.1];
const CORROSION_RUNS = [-0.7, 0.16, 0.06, 0.06, 0.3, 0.05, 0.19, 0.19, 0.06, 0.56, 0.24, 0.055, 0.68, 0.02, 0.07];
// "Fluid", one stroke of the brush after another; letters are two units high.
const CORROSION_WORD = [[0, -1, 0, 1, 1.1, 1], [0, 0.1, 0.8, 0.1], [1.8, 1, 1.8, -1], [2.6, 0.2, 2.6, -0.7, 2.9, -1, 3.6, -1], [3.6, 0.2, 3.6, -1], [4.4, 0.1, 4.4, -1], [4.4, 0.85, 4.4, 0.8], [6.2, 1, 6.2, -1, 5.4, -1, 5.1, -0.7, 5.1, -0.1, 5.4, 0.15, 6.2, 0.15]];
const corrosionRun = (x, v, top, p) => { let d = 9; for (let i = 0; i < p.length; i += 3) d = min(d, line(x, v, p[i], top, p[i], p[i + 1], p[i + 2])); return d; };

model('38c83f7b', 'MUBAI', 'Fluid Corrosion Mask', 'body mask flesh eye cross nose teeth cap drip logo can disc brim word', { can: 'body', disc: 'can', drip: 'cap', logo: 'teeth', flesh: 'nose', brim: 'cap' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 1.08, 0.26, 0.3), 0);
  // Headphones and the band that joins them behind the crown.
  const dx = ax - 0.88, dy = y + 0.02, dz = z - 0.54, a = 0.86 * dx - 0.3 * dy + 0.41 * dz, r = hypot(0.33 * dx + 0.94 * dy, 0.135 * dy + 0.907 * dz - 0.385 * dx);
  add(smax(egg(ax - 0.84, y - 0.32, z - 0.62, 0.16, 0.5, 0.46), 0.02 - z, 0.03), 10);
  add(smax(smax(r - 0.5, abs(a) - 0.13, 0.05), 0.02 - z, 0.02), 10);
  paint(max(r - 0.41, 0.09 - a), 11);
  if (n > -0.8) {
    if (n > 0) {
      melt(egg(x, v + 0.12, n - 0.04, 0.84, 0.76, 0.43), 0.1, 0);
      if (dist() < 0.35) {
        const body = max(ax - 0.74 + 0.16 * max(v, 0), -0.54 - v), edge = max(smin(body, corrosionRun(x, v, 0, CORROSION_DRIPS), 0.14), v - 0.5);
        raise(edge, 0.08, 1, 0.05);
        // What the mask left bare: a ragged patch round one eye and half the mouth.
        const w = 0.03 * sin(x * 17) + 0.03 * sin(v * 19);
        sink(smin(disc(x - 0.37, v - 0.12, 0.27, 0.32), disc(x - 0.27, v + 0.3, 0.37, 0.17), 0.08) + w, 0.05, 2, 0.03);
        for (const [i, j, g, e] of [[-0.39, 0.1, 0.22, 0.24], [0.39, 0.11, 0.22, 0.26]]) {
          const p = x - i, q = v - j, o = disc(p, q, g, e);
          sink(o, 0.06, 3, 0.03);
          if (o < 0.02) raise(min(line(p, q, -0.08, -0.11, 0.08, 0.11, 0.036), line(p, q, -0.08, 0.11, 0.08, -0.11, 0.036)), 0.05, 4, 0.015);
        }
        raise(disc(x + 0.05, v + 0.06, 0.17, 0.11), 0.1, 5, 0.06);
        // Two rows of teeth.
        const c = v + 0.32 - 0.3 * (x - 0.2) * (x - 0.2) - 0.05 * (x - 0.2), t = every(x - 0.24, 6, 0.12), w2 = max(abs(x - 0.24) - 0.36, abs(c) - 0.12);
        raise(w2, 0.06, 6, 0.03);
        if (material() === 6 && (abs(c) < 0.017 || abs(t) > 0.044)) paint(w2, 2);
        // Paint running from under the brim.
        if (v > -0.1) raise(max(corrosionRun(x, v, 0.6, CORROSION_RUNS), v - 0.6), 0.05, 8, 0.04);
      }
    }
    // Crown, and the brim turned up flat against it.
    add(smax(wedge(x, y, z, 0.9, 0.32, 1.26, 0.48, 0.28), 0.4 - v, 0.05), 7);
    if (v > 0.8) { const q = v - 1.03; paint(min(disc(x, q, 0.13, 0.1), rect(x, q + 0.09, 0.075, 0.05, 0.02)), 9); paint(hypot(ax - 0.05, q) - 0.035, 7); }
    add(smax(rect(x, v - 0.66 + 0.08 * x * x, 0.76 - 0.12 * n, 0.21, 0.1), abs(n - 0.4 + 0.2 * x * x) - 0.24, 0.05), 12);
    if (n > 0.4 && abs(v - 0.66) < 0.2 && dist() < 0.03) { const p = x / 0.155 + 3.1, q = (v - 0.66) / 0.14; let d = 9; for (const l of CORROSION_WORD) for (let i = 2; i < l.length; i += 2) d = min(d, line(p, q, l[i - 2], l[i - 1], l[i], l[i + 1], 0.23)); paint(d, 13); }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1d1c20', teeth: '#f1efec', word: '#d8d8dc' } });

// --- Psycho Keycaps: Kathuloo ------------------------------------------------------------------------
// Tentacles poured over a square cap. A heavy brow splits into two long feelers, and a clear brain full of glitter sits behind it.

const KATHULOO_BROW = [-0.9, 0.62, 0, 0.09, -0.62, 0.26, 0.03, 0.13, -0.3, 0.05, 0.05, 0.14, 0, -0.06, 0.07, 0.15, 0.3, 0.05, 0.05, 0.14, 0.62, 0.26, 0.03, 0.13, 0.9, 0.62, 0, 0.09];
const KATHULOO_NOSE = [
  [-0.05, -0.12, 0.07, 0.11, -0.12, -0.42, 0.05, 0.1, -0.2, -0.7, 0.03, 0.09, -0.36, -1.0, 0.02, 0.06],
  [0.05, -0.12, 0.07, 0.11, 0.13, -0.42, 0.05, 0.1, 0.28, -0.72, 0.03, 0.09, 0.52, -0.98, 0.02, 0.06],
];
const KATHULOO_ARMS = [
  [-0.58, -0.04, 0, 0.07, -0.7, 0.08, 0.01, 0.085, -0.88, 0.08, 0.01, 0.08, -1.04, -0.1, 0, 0.07],
  [-0.44, -0.34, 0, 0.08, -0.66, -0.18, 0.01, 0.085, -0.88, -0.2, 0.01, 0.085, -1.04, -0.42, 0, 0.07],
  [-0.28, -0.36, 0, 0.075, -0.6, -0.4, 0.01, 0.08, -0.88, -0.56, 0.01, 0.085, -0.98, -0.82, 0, 0.075],
  [-0.24, -0.44, 0, 0.07, -0.5, -0.58, 0.01, 0.075, -0.68, -0.8, 0.01, 0.08, -0.72, -1.02, 0, 0.07],
  [-0.02, -0.5, 0, 0.06, 0, -0.76, 0.01, 0.075, 0.08, -1.0, 0, 0.06],
  [0.58, -0.06, 0, 0.07, 0.72, 0.04, 0.01, 0.085, 0.9, 0.02, 0.01, 0.08, 1.04, -0.18, 0, 0.07],
  [0.44, -0.36, 0, 0.08, 0.64, -0.2, 0.01, 0.085, 0.88, -0.32, 0.01, 0.085, 1.04, -0.56, 0, 0.07],
  [0.32, -0.38, 0, 0.075, 0.56, -0.46, 0.01, 0.08, 0.84, -0.66, 0.01, 0.08, 1.0, -0.88, 0, 0.07],
  [0.3, -0.5, 0, 0.07, 0.52, -0.7, 0.01, 0.075, 0.78, -0.96, 0.01, 0.07],
];

model('78be0f07', 'Psycho Keycaps', 'Kathuloo', 'body brow brain eye arm', { brow: 'body', arm: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 1.06, 0.36, 0.24), 0);
  const b = dist();
  if (b < 0.4) {
    if (n > -0.5) {
      for (const p of KATHULOO_ARMS) melt(tube(x, v, b, p), 0.025, 4);
      add(egg((ax - 0.34) * 0.94 + (v + 0.17) * 0.34, (v + 0.17) * 0.94 - (ax - 0.34) * 0.34, b - 0.02, 0.18, 0.105, 0.11), 3);
    }
  }
  // The brain: one dome and four bubbles.
  if (v > -0.1) {
    add(smax(egg(x, v - 0.62, n - 0.26, 0.72, 0.5, 0.36), 0.08 - v + 0.42 * ax, 0.04), 2);
    melt(ball(ax - 0.36, v - 0.96, n - 0.38, 0.23), 0.04, 2);
    melt(ball(ax - 0.74, v - 0.72, n - 0.32, 0.17), 0.04, 2);
  }
  if (n > 0 && b < 0.4) { add(tube(x, v, b, KATHULOO_BROW), 1); for (const p of KATHULOO_NOSE) melt(tube(x, v, b, p), 0.03, 1); }
  return dist();
}, { step: 0.6, defaults: { eye: '#17161a' } });

// --- Hot Keys Project: Skull Face ----------------------------------------------------------------------
// A skull in a deep hood, glaring over a gas mask with a filter on each side.

model('3d1ca2f6', 'Hot Keys Project', 'Skull Face', 'body skull eye mask dial filter nose lace', { filter: 'skull', dial: 'mask', nose: 'mask', lace: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.22, 1.2, 0.36, 0.26), 0);
  // The hood comes to a soft point over the forehead; cloth hangs in folds from it.
  melt(tube(ax, v, n, [0, 0.98, 0.42, 0.16, 0.36, 0.84, 0.42, 0.17, 0.68, 0.42, 0.36, 0.18, 0.8, -0.1, 0.24, 0.18, 0.72, -0.6, 0.12, 0.16]), 0.14, 0);
  if (dist() < 0.05) swell(0.02 * sin(19 * ax + 12 * z + 3 * noise(x * 2, y * 2, z * 2, 5)) * smooth(0.95, 0.7, z) * smooth(0.12, 0.35, z) * smooth(0.4, 0.8, ax));
  if (n > 0) {
    carve(smax(min(disc(ax, v - 0.18, 0.62, 0.72), max(ax - 0.6, abs(v + 0.3) - 0.5)), 0.12 - n, 0.05), 0.06, 0);
    // Skull: forehead, cheekbones, sockets under a hard brow.
    melt(egg(x, v - 0.3, n - 0.16, 0.6, 0.54, 0.34), 0.02, 1);
    melt(egg(ax - 0.42, v + 0.06, n - 0.3, 0.19, 0.18, 0.18), 0.06, 1);
    melt(tube(ax, v, n, [0.08, 0.2, 0.48, 0.07, 0.3, 0.36, 0.44, 0.09, 0.52, 0.5, 0.28, 0.07]), 0.16, 1);
    const p = ax - 0.34, q = v - 0.19, lid = q - 0.1 - 0.5 * p;
    carve(max(egg(p, q, n - 0.54, 0.25, 0.22, 0.22), lid), 0.02, 1);
    add(max(egg(p, q, n - 0.4, 0.24, 0.21, 0.12), lid + 0.015), 2);
    // Mask: a snout with a dial, broad at the jaw.
    melt(limb(x, v, n, 0, -0.02, 0.4, 0, -0.44, 0.4, 0.12, 0.34), 0.03, 3);
    melt(egg(ax - 0.28, v + 0.52, n - 0.26, 0.3, 0.24, 0.24), 0.05, 3);
    add(limb(x, v, n, 0, 0.12, 0.54, 0, -0.1, 0.62, 0.065, 0.08), 6);
    const d = hypot(x, v + 0.42);
    add(smax(d - 0.27, abs(n - 0.7) - 0.09, 0.03), 4);
    if (n > 0.7) { carve(max(abs(d - 0.18) - 0.022, 0.75 - n), 0.015, 4); carve(max(d - 0.18, abs(d - 0.09) < 0.02 ? -1 : 9, 0.75 - n), 0.015, 4); }
    // Filters: a drum and a wider lid, turned outwards.
    const X = ax - 0.6, V = v + 0.46, N = n - 0.36, a = X * 0.66 + N * 0.75, c = hypot(X * 0.75 - N * 0.66, V);
    add(smax(c - 0.2, abs(a - 0.02) - 0.2, 0.03), 5);
    add(smax(c - 0.27, abs(a - 0.2) - 0.07, 0.05), 5);
    carve(smax(abs(c - 0.17) - 0.015, 0.25 - a, 0.01), 0.02, 5);
  }
  // Laces on the front edge.
  if (y < -0.5) for (const h of [0.16, 0.27, 0.38]) add(limb(x, y, z, -0.12, 0.2 * h - 1.0, h, 0.12, 0.2 * h - 0.99, h + 0.06, 0.04), 7);
  return dist();
}, { step: 0.6 });

// --- Bludgeoned Kaps: Polyphemus ----------------------------------------------------------------------
// One eye, set off centre in a heavy fold of skin, above an arch of blunt teeth and a tongue hanging out.

const POLYPHEMUS_FOLDS = [
  [-1.0, 0.2, 0, 0.06, -0.62, 0.1, 0.02, 0.08, -0.3, -0.03, 0.03, 0.08, 0.0, -0.16, 0.03, 0.08, 0.26, -0.17, 0.03, 0.08, 0.6, -0.04, 0.02, 0.08, 1.0, 0.16, 0, 0.06],
  [-0.7, 0.34, 0.0, 0.02, -0.46, 0.24, 0.03, 0.05, -0.22, 0.06, 0.04, 0.06, 0.04, -0.02, 0.04, 0.05],
];

model('8b2f11f4', 'Bludgeoned Kaps', 'Polyphemus', 'body skin eye iris gum teeth tongue mouth lid', { gum: 'skin', iris: 'eye', mouth: 'body', lid: 'skin' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 1.08, 0.34, 0.26), 0);
  // Skin over the top half, hanging lowest under the eye.
  const u = x - 0.18, hem = -0.24 + 0.32 * (sqrt(u * u + 0.05) - 0.22) + 0.04 * sin(x * 7);
  if (dist() < 0.3) raise((hem - v) * 0.85, 0.045, 1, 0.07);
  const b = dist();
  if (n > -0.3 && b < 0.4) {
    for (const p of POLYPHEMUS_FOLDS) melt(tube(x, v, b, p), 0.09, 1);
    if (n > 0) {
      // The eye, its lids, and the bump of the iris.
      const q = v - 0.24, o = smax(hypot(u, q + 0.19) - 0.43, hypot(u, q - 0.19) - 0.43, 0.06);
      melt(hypot(o, b - 0.05) - 0.055, 0.04, 8);
      melt(tube(u, q, b, [-0.54, -0.02, 0.0, 0.03, -0.26, 0.28, 0.03, 0.045, 0.02, 0.37, 0.04, 0.05, 0.32, 0.28, 0.03, 0.045, 0.56, 0.02, 0, 0.03]), 0.05, 1);
      carve(max(o + 0.03, abs(b - 0.05) - 0.12), 0.02, 7);
      add(max(egg(u, q, b + 0.02, 0.25, 0.2, 0.19), o + 0.01), 2);
      add(egg(u, q, b - 0.13, 0.1, 0.1, 0.1), 3);
      // Mouth: an arch of blunt teeth in a scalloped gum.
      const g = -0.4 - 0.3 * x * x;
      sink(smax(max(v - g + 0.02, abs(x) - 0.82), 0.15 - z, 0.06), 0.12, 7, 0.05);
      const t = every(x, 11, 0.16), c = x - t, k = 0.6 * c, h = 1 / sqrt(1 + k * k), gc = -0.4 - 0.3 * c * c, w = v - gc;
      const p = (t - k * w * 0.6) * h, s = (w + k * t) * h;
      melt(hypot(max(0, abs(s - 0.02) - 0.03), b - 0.02, max(0, abs(p) - 0.05)) - 0.07, 0.04, 4);
      add(box(p, s + 0.13, b - 0.04, 0.079, 0.13, 0.1, 0.03), 5);
      // Tongue, one side curled up.
      add(egg(x - 0.16, v + 0.8, b + 0.02, 0.42, 0.22, 0.13), 6);
      melt(egg(x + 0.34, v + 0.82, b, 0.2, 0.16, 0.15), 0.02, 6);
    }
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#241a1e' } });

// --- Emotikeys: Frowny --------------------------------------------------------------------------------
// A long sad face behind the window of a plain cap, holding on to the sill with both hands.

model('3d920504', 'Emotikeys', 'Frowny', 'body rim stitch face eye teeth mouth lip finger', { rim: 'body', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.04;
  begin();
  add(cap(x, y, z, 0.86, 0.04, 0, 1.0), 0);
  if (z > 0.6) {
    const o = rect(x, w, 0.7, 0.76, 0.16);
    add(smax(max(o - 0.09, -o), abs(z - 1.0) - 0.06, 0.03), 1);
    carve(max(o, 0.84 - z), 0.02, 3);
    // Stitches round the inside of the frame.
    const e = o + 0.065, s = abs(x) / 0.7 > abs(w) / 0.76 ? w : x;
    add(max(abs(e) - 0.026, abs(every(s, 7, 0.19)) - 0.06, abs(z - 0.89) - 0.03), 2);
    if (o < 0) {
      const h = z - 0.84;
      melt(egg(x, w - 0.16, h + 0.02, 0.56, 0.54, 0.09), 0.04, 3);
      // Eyes that hang down at the outside.
      const p = (ax - 0.3) * 0.88 - (w - 0.24) * 0.47, q = (w - 0.24) * 0.88 + (ax - 0.3) * 0.47;
      add(egg(p, q, h - 0.06, 0.25, 0.17, 0.12), 4);
      // The mouth pulled down at both ends, with short round teeth above and below.
      const m = w + 0.1 + 0.6 * x * x;
      carve(max(m, ax - 0.6, 0.02 - h), 0.02, 6);
      melt(egg(x, w + 0.7, h, 0.44, 0.22, 0.13), 0.02, 7);
      add(egg(every(x, 7, 0.14), m, h - 0.05, 0.072, 0.07, 0.07), 5);
      const l = every(x, 4, 0.15), c = x - l;
      add(egg(l, w + 0.47 + 0.7 * c * c, h - 0.08, 0.07, 0.06, 0.07), 5);
    }
    // Fingertips on each side.
    const f = every(ax - 0.42, 3, 0.155);
    if (y < -0.3) add(limb(f, y, z, 0, -0.66, 1.05, 0, -0.77, 1.02, 0.072, 0.084), 8);
  }
  return dist();
}, { step: 0.75, defaults: { mouth: '#1a191c', teeth: '#ece9e2', finger: '#ece9e2', eye: '#1a191c' } });

// --- Kapsule Lab: Kurt -----------------------------------------------------------------------------------
// A baby dragon's head as a tall soft cube: nostrils in two low mounds on a broad snout, small glossy eyes high up at
// the sides, and a lip that comes down in two shallow points.

const KURT_LIP = [-1.05, -0.26, -0.8, -0.28, -0.68, -0.4, -0.56, -0.33, -0.3, -0.56, 0, -0.37, 0.3, -0.56, 0.56, -0.33, 0.68, -0.4, 0.8, -0.28, 1.05, -0.26, 1.05, 1.6, -1.05, 1.6];

model('a6421a5b', 'Kapsule Lab', 'Kurt', 'body eye shine nose', { nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.34, 1.36, 0.5, 0.44), 0);
  if (n > -0.2) {
    // Snout and chin in one full curve.
    melt(egg(x, v + 0.26, n - 0.2, 0.84, 0.62, 0.42), 0.26, 0);
    melt(egg(ax - 0.23, v - 0.1, n - 0.54, 0.18, 0.16, 0.13), 0.12, 0);
    melt(egg(ax - 0.6, v - 0.57, n - 0.24, 0.23, 0.21, 0.2), 0.18, 0);
    // Below the zigzag the jaw sits a little further back.
    if (n > 0.1) sink(-poly(x, v, KURT_LIP), 0.045 * smooth(0.02, 0.4, z) * smooth(0.1, 0.35, n), 0, 0.03);
    carve(egg(ax - 0.23, v - 0.1, n - 0.7, 0.07, 0.075, 0.09), 0.05, 0);
    paint(max(disc(ax - 0.23, v - 0.1, 0.17, 0.16), 0.3 - n), 3);
    // Eyes in soft lids.
    carve(egg(ax - 0.6, v - 0.57, n - 0.48, 0.17, 0.14, 0.13), 0.06, 0);
    add(egg(ax - 0.6, v - 0.57, n - 0.34, 0.135, 0.12, 0.14), 1);
    if (n > 0.2) paint(hypot(x - 0.6 * sign(x) + 0.045, v - 0.62) - 0.042, 2);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17161a', shine: '#ffffff' } });

// --- RADcaps: Reticent Evil --------------------------------------------------------------------------------
// The upper half of a round skull: tired eyes deep in their sockets under a heavy brow, two stubs of horn,
// a broken edge where the nose was, and a narrower block of rough stone below it.

const RETICENT_NOSE = [-0.17, -0.5, -0.15, -0.3, -0.1, -0.24, -0.08, -0.13, -0.02, -0.17, 0.03, -0.24, 0.06, -0.12, 0.11, -0.2, 0.13, -0.32, 0.18, -0.5];

model('6450f10d', 'RADcaps', 'Reticent Evil', 'body hide horn eye socket', { hide: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Rough stone, set back under the face.
  add(wedge(x * 1.14, y, z, 0.86, 0.24, 1.1, 0.14, 0.26) * 0.88, 1);
  if (dist() < 0.1 && v < 0) {
    const g = noise(x * 6 + 3, y * 6, z * 9, 7), e = noise(x * 13, y * 13, z * 17, 4);
    swell((0.14 * (g - 0.5) + 0.07 * (e - 0.5)) * smooth(0.04, 0.2, z));
    if (n > 0 && g < 0.33) paint(-1, 4);
  }
  const lip = -0.37 + 0.16 * ax * ax + 0.018 * sin(x * 21);
  add(smax(smax(wedge(x, y, z, 0.94, 0.4, 1.32, 0.46, 0.4), rect(x, v - 0.28, 1, 0.68, 0.6), 0.1), (lip - v) * 0.9, 0.07), 0);
  if (n > 0) {
    // Cheekbones run round under the eyes to the edge of the face.
    melt(tube(ax, v, n, [0.2, -0.27, 0.42, 0.07, 0.46, -0.29, 0.44, 0.09, 0.74, -0.18, 0.3, 0.09, 0.9, 0.02, 0.08, 0.07]), 0.08, 0);
    // Brow.
    melt(tube(ax, v, n, [0.16, 0.2, 0.46, 0.07, 0.42, 0.25, 0.48, 0.1, 0.7, 0.2, 0.34, 0.1, 0.86, 0.08, 0.16, 0.07]), 0.12, 0);
    // Eyes, flat on top where the brow covers them.
    carve(max(egg(ax - 0.43, v + 0.01, n - 0.52, 0.29, 0.235, 0.24), v - 0.15), 0.02, 4);
    add(max(egg(ax - 0.43, v + 0.015, n - 0.38, 0.215, 0.195, 0.2), v - 0.13), 3);
    sink(min(line(ax, v, 0.3, 0.42, 0.62, 0.41, 0.02), line(ax, v, 0.44, 0.5, 0.66, 0.47, 0.016)), 0.035, 0, 0.02);
    if (v < 0) carve(max(poly(x, v, RETICENT_NOSE), 0.3 - n), 0.015, 4);
  }
  // Horns: blunt stubs leaning outwards, ridged from root to end.
  if (ax > 0.3 && v > 0.4 && n > -0.1) {
    const h = tube(ax, v, n, [0.58, 0.68, 0.34, 0.2, 0.65, 0.75, 0.45, 0.2, 0.74, 0.8, 0.51, 0.135]);
    if (h < 0.1) add((h - 0.02 * sin((ax * 0.8 - v * 0.57) * 44 + 5 * noise(ax * 4, v * 4, n * 4, 3))) * 0.8, 2); else add(h - 0.03, 2);
  }
  return dist();
}, { step: 0.55 });

// --- Raw Studio: Chompy -----------------------------------------------------------------------------------
// A round one-eyed monster with a huge grin, striped horns, and its hands folded on its belly.

model('6e201b6', 'Raw Studio', 'Chompy', 'body eye iris pupil mouth tongue tooth horn stripe hand foot', { stripe: 'horn', hand: 'horn', foot: 'hand' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(egg(x, y, z - 0.56, 1.02, 1.0, 0.94), -z, 0.05), 0);
  if (z < 0.7) melt(cap(x, y, z, 0.9, 0.4, 0, 0.62), 0.24, 0);
  if (n > -0.3) {
    // Horns on the corners of the head.
    const t = clamp((v - 0.66) / 0.5);
    melt(limb(ax, v, n, 0.52, 0.7, 0.42, 0.64, 1.1, 0.48, 0.18, 0.03), 0.02, 7);
    if (t > 0.1 && sin((v + ax * 0.3) * 34) > 0.1 && ax > 0.3 && dist() < 0.05) paint(limb(ax, v, n, 0.52, 0.7, 0.42, 0.64, 1.1, 0.48, 0.19, 0.05), 8);
    // Arms down the sides, hands turned in; feet under the belly.
    melt(tube(ax, v, n, [0.92, 0.1, 0.16, 0.14, 0.97, -0.14, 0.32, 0.15, 0.86, -0.34, 0.5, 0.15]), 0.03, 9);
    melt(egg(ax - 0.74, abs(v + 0.36) - 0.085, n - 0.58, 0.16, 0.095, 0.12), 0.02, 9);
    melt(egg(every(ax - 0.36, 3, 0.145), v + 0.88, n - 0.42, 0.09, 0.15, 0.15), 0.02, 10);
  }
  if (n > 0.2) {
    // The eye.
    melt(egg(x, v - 0.5, n - 0.68, 0.27, 0.26, 0.2), 0.06, 0);
    add(egg(x, v - 0.5, n - 0.76, 0.21, 0.2, 0.15), 1);
    if (n > 0.7) { const e = hypot(x, v - 0.49); paint(e - 0.13, 2); paint(e - 0.075, 3); paint(hypot(x + 0.04, v - 0.54) - 0.03, 1); }
    // The grin: straight above, round below.
    const o = smax(disc(x, v - 0.2, 0.54, 0.56), v - 0.12 - 0.35 * x * x, 0.08);
    melt(hypot(o - 0.02, dist()) - 0.06, 0.06, 0);
    carve(max(o, 0.5 - n), 0.03, 4);
    add(max(egg(x, v + 0.24, n - 0.52, 0.44, 0.27, 0.2), o + 0.01), 5);
    add(limb(ax, v, n, 0.34, 0.14, 0.76, 0.32, -0.02, 0.84, 0.06, 0.02), 6);
    add(limb(ax, v, n, 0.22, -0.34, 0.8, 0.21, -0.18, 0.86, 0.055, 0.02), 6);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f2ee', iris: '#17161a', pupil: '#17161a', mouth: '#2a1218', tongue: '#e88c98', tooth: '#f6f2e8' } });

// --- alheckz: Gobblin ---------------------------------------------------------------------------------------
// A goblin's face stretched over a whole cap: scowl, snub nose, four fangs in the cheeks, and a fat tongue on the way out.

const GOBBLIN_CREASES = [
  [0.0, 0.16, 0.02, 0.05, 0.24, 0.2, 0.03, 0.05, 0.5, 0.34, 0.03, 0.045, 0.74, 0.3, 0.01, 0.04, 0.86, 0.12, 0, 0.03],
  [0.24, 0.12, 0.02, 0.05, 0.3, -0.1, 0.04, 0.055, 0.32, -0.34, 0.04, 0.06, 0.36, -0.6, 0.02, 0.05, 0.62, -0.72, 0.01, 0.045, 0.9, -0.76, 0, 0.03],
  [0.3, 0.18, 0.01, 0.045, 0.56, 0.24, 0.03, 0.05, 0.74, 0.06, 0.03, 0.05, 0.76, -0.24, 0.03, 0.05, 0.62, -0.5, 0.02, 0.045, 0.42, -0.5, 0.02, 0.04],
  [0.84, 0.2, 0, 0.035, 0.9, -0.1, 0.01, 0.045, 0.88, -0.44, 0.01, 0.045, 0.98, -0.7, 0, 0.03],
  [0.0, -0.76, 0.01, 0.045, 0.3, -0.84, 0.02, 0.045, 0.6, -0.9, 0.01, 0.04, 0.96, -0.92, 0, 0.03],
];
const GOBBLIN_BROW = [0.06, 0.62, 0.03, 0.05, 0.22, 0.72, 0.05, 0.075, 0.46, 0.8, 0.05, 0.075, 0.7, 0.72, 0.02, 0.06, 0.8, 0.5, 0, 0.04];

model('dcdbe399', 'alheckz', 'Gobblin', 'body eye socket nose mouth tooth tongue ear', { socket: 'body', nose: 'body', mouth: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.76, 0.1, 1.12, 0.3, 0.2), 0);
  // Pointed ears lying back along the sides.
  melt(tube(ax, y, z, [0.84, -0.26, 0.62, 0.09, 0.86, 0.06, 0.68, 0.11, 0.84, 0.5, 0.86, 0.03]), 0.05, 7);
  const b = dist();
  if (n > -0.2 && b < 0.22) {
    for (const p of GOBBLIN_CREASES) melt(tube(ax, v, b, p), 0.05, 0);
    melt(tube(ax, v, b, GOBBLIN_BROW), 0.05, 0);
    // Eyes.
    carve(egg(ax - 0.4, v - 0.54, b - 0.07, 0.19, 0.16, 0.12), 0.04, 2);
    add(egg(ax - 0.4, v - 0.54, b - 0.0, 0.14, 0.12, 0.12), 1);
    // Nose: a short bridge and two round nostrils.
    melt(limb(x, v, b, 0, 0.72, 0.0, 0, 0.5, 0.05, 0.07, 0.11), 0.05, 3);
    melt(egg(ax - 0.075, v - 0.41, b - 0.05, 0.13, 0.13, 0.12), 0.03, 3);
    carve(egg(ax - 0.085, v - 0.4, b - 0.18, 0.045, 0.05, 0.05), 0.01, 4);
    // Fangs in their folds, two to a side.
    carve(egg(ax - 0.5, v + 0.1, b - 0.04, 0.17, 0.29, 0.07), 0.05, 0);
    add(limb(ax, v, b, 0.5, 0.1, 0.05, 0.49, -0.05, 0.13, 0.125, 0.03), 5);
    add(limb(ax, v, b, 0.53, -0.32, 0.05, 0.53, -0.18, 0.13, 0.12, 0.03), 5);
    // The mouth round the tongue, and the tongue itself.
    carve(egg(x, v + 0.22, b, 0.35, 0.43, 0.14), 0.05, 4);
    const w = v + 0.24;
    add(smax(smax(rect(x, w, 0.26 - 0.16 * w, 0.37, 0.2), b - 0.16 + 0.5 * x * x, 0.1), -0.1 - b, 0.05), 6);
    if (dist() < 0.04 && material() === 6) swell(0.022 * (noise(x * 14, y * 14, z * 14, 3) - 0.5) - 0.03 * smooth(0.05, 0.0, ax));
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#eceef2', tooth: '#efe9cf' } });

// --- CYSM: Noic --------------------------------------------------------------------------------
// A soft pyramid of a key with its tongue out: half a mouth near the front of the top, and three spots in a row above it.

// A plain block. tx, ty: half-widths of the top. h: height of the middle. tip: how much the back edge stands higher.
// lean: how far back the top sits. bow: how much the walls bulge, below 0 for hollow walls. corner, edge: rounding,
// a negative edge for an evenly lit curve. dish: the scoop.
const noicBlock = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + (corner - 0.08) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  const u = x / tx, v = w / ty, roof = z - h - tip * w + dish * (1 - min(1, u * u + v * v));
  if (edge > 0) return smax(smax(side, roof * 0.97, edge), -z, 0.04);
  return smax(hypot(max(side - edge, 0), max(roof - edge, 0)) + min(max(side, roof) - edge, 0) + edge, -z, 0.04);
};

model('dc920fe', 'CYSM', 'Noic', 'body tongue mouth tooth dot spot', { tongue: 'body', mouth: 'body', tooth: 'tongue', dot: 'body', spot: 'dot' }, (x, y, z) => {
  begin();
  add(noicBlock(x, y, z, 0.54, 0.62, 1.02, 0.02, 0.05, 0.06, 0.24, -0.2, 0.0), 0);
  if (z > 0.4) {
    const d = dist(), m = y + 0.54;
    if (material() === 0) {
      paint(disc(x, y - 0.01, 0.08, 0.08), 4);
      paint(disc(x, y - 0.25, 0.15, 0.1), 5);
      paint(disc(x, y - 0.47, 0.11, 0.07), 4);
    }
    // The mouth, a half moon with a tooth on each side under the lip; the tongue hangs out over the front edge.
    carve(max(disc(x, m, 0.48, 0.38), -m, -d - 0.17), 0.03, 2);
    add(egg(abs(x) - 0.22, y + 0.25, d + 0.03, 0.07, 0.05, 0.05), 3);
    add(smax(rect(x, y + 0.6, 0.2, 0.32, 0.18), abs(d) - 0.07, 0.09), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Gooey Keys: Imperial ----------------------------------------------------------------------
// A block like the wall of a battle station: a smooth lid with three bars and a dot let into it, a smooth front, and small plates all over both sides.

const imperialPlates = (u, w, side) => {
  let h = 0;
  for (const [a, b, s, k] of [[0.2, 0.15, 3, 0.05], [0.33, 0.24, 8, 0.035]]) {
    const i = floor(u / a), q = w + 0.05 * (i & 1), j = floor(q / b), e = min(u - i * a, a - u + i * a, q - j * b, b - q + j * b);
    h += k * (noise(i + 40, j + 9, 1, s) > 0.45 ? 1 : 0.35) * smooth(0.0, 0.03, e);
    if (side && e < 0.022 && noise(i + 40, j + 9, 2, s) > 0.3) paint(-1, 9);
  }
  return h;
};

model('9c34e2e4', 'Gooey Keys', 'Imperial', 'body left dot short right vent block bar strip gap', { gap: 'body', left: 'body', dot: 'left', short: 'left', right: 'left', vent: 'body', block: 'body', bar: 'block', strip: 'block' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(noicBlock(x, y, z, 0.72, 0.74, 1.02, 0.03, 0.02, -0.04, 0.1, 0.05, 0.0), 0);
  // The lid stands out a little over the walls.
  swell(-0.04 * smooth(0.79, 0.75, z));
  if (z < 0.78 && dist() < 0.12 && ax > abs(y)) {
    swell(imperialPlates(y, z, ax > abs(y) + 0.06 && z < 0.74 && z > 0.06) * smooth(0.95, 0.85, abs(y) + 0.24 * z - 0.04) * smooth(0.78, 0.74, z) * smooth(0, 0.08, ax - abs(y)));
    if (x > 0) {
      raise(rect(y + 0.38, z - 0.33, 0.055, 0.09, 0.01), 0.04, 6);
      raise(rect(y + 0.18, z - 0.36, 0.03, 0.1, 0.01), 0.04, 7);
      raise(rect(y + 0.04, z - 0.4, 0.045, 0.09, 0.01), 0.04, 8);
      raise(min(rect(y - 0.17, z - 0.36, 0.03, 0.08), rect(y - 0.17, z - 0.36, 0.08, 0.03)), 0.04, 6);
      raise(rect(y - 0.47, z - 0.38, 0.14, 0.035, 0.01), 0.04, 7);
      raise(disc(y - 0.46, z - 0.57, 0.05), 0.04, 8);
      const g = 0.012 * smooth(0.6, 0.9, abs(sin(z * 28)));
      raise(min(rect(y - 0.62, z - 0.56, 0.14, 0.13), rect(y - 0.28, z - 0.2, 0.1, 0.09)) + g, 0.035, 5);
    }
  }
  if (z > 0.8) {
    for (let i = 1; i < 5; i++) {
      const d = i === 1 ? line(x, y, -0.45, -0.38, -0.45, 0.42, 0) : i === 4 ? line(x, y, 0.45, -0.38, 0.45, 0.42, 0) : i === 3 ? line(x, y, 0, -0.38, 0, -0.04, 0) : line(x, y, 0, 0.38, 0, 0.42, 0);
      carve(max(d - 0.18, 0.93 - z), 0.02, 0);
      add(smax(d - 0.14, abs(z - 0.9 - 0.03 * y) - 0.12, 0.03), i);
    }
  }
  return dist();
}, { step: 0.6 });

// --- KiyoKaps: Pengy ---------------------------------------------------------------------------
// A sleepy little penguin that is the whole key: tall narrow eyes, flippers folded over a white belly, two big feet, and a crown far too large for it.

const PENGY_BELLY = [-0.2, 0.2, 0.25, 0.2, 0.28, 0.06, 0.36, -0.04, 0.5, -0.1, 0.52, -0.44, -0.2, -0.44];

model('bef482a0', 'KiyoKaps', 'Pengy', 'body belly eye beak foot crown gem hollow', { belly: 'body', eye: 'belly', foot: 'beak', crown: 'beak', gem: 'crown', hollow: 'crown' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(noicBlock(x, y, z, 0.8, 0.82, 1.2, 0, 0.04, 0.1, 0.36, 0.24, 0), n - 0.42, 0.22), 0);
  if (n > 0 && dist() < 0.15) {
    paint(poly(ax, v, PENGY_BELLY) - 0.03, 1);
    // Flippers: two soft folds that come to a point on the belly.
    raise(poly(ax, v, [0.32, -0.02, 0.6, 0.1, 0.8, 0.12, 0.8, 0.02, 0.6, -0.08]) - 0.02, 0.05, 0, 0.09);
    raise(line(ax, v, 0.36, 0.31, 0.36, 0.46, 0.075), 0.05, 2);
  }
  if (n > 0) {
    add(box(x, v - 0.33, n - 0.46, 0.11, 0.09, 0.1, 0.05), 3);
    // Feet: a pad with three toes.
    melt(egg(ax - 0.53, v + 0.54, n - 0.44, 0.22, 0.17, 0.17), 0.03, 4);
    for (let i = -1; i < 2; i++) melt(egg(ax - 0.53 - 0.15 * i, v + 0.39 + 0.03 * abs(i), n - 0.5, 0.08, 0.14, 0.11), 0.03, 4);
  }
  if (z > 1.0) {
    // The crown leans back; its inside is darker.
    const p = x - 0.38, Y = y - 0.52, H = z - 1.19, q = Y * 0.93 - H * 0.37, h = H * 0.93 + Y * 0.37, r = hypot(p, q);
    const a = atan2(p, -q) / (2 * PI) * 5 + 0.5, R = 0.23 + 0.12 * h, t = abs(a - floor(a) - 0.5) * 2;
    const wall = smax(abs(r - R) - 0.055, h - 0.58 + 0.29 * t, 0.04) * 0.8;
    add(slab(r - R, h, -0.14, 0.12, 0.05), 5);
    add(wall, 5);
    if (r < R - 0.02 && h > 0.05) paint(min(wall, r - R) - 0.02, 7);
    add(ball(p, q + 0.28, h - 0.12, 0.095), 6);
  }
  return dist();
}, { step: 0.65 });

// --- Phage Caps: Cycle (Encap) -----------------------------------------------------------------
// The tall Phage blank with a shallow pan in its top and the scythe lying in it: the blade along the back, the handle bent down the middle.

const encapBlade = [-0.54, 0.4, 1.13, 0.03, -0.38, 0.53, 1.14, 0.07, -0.14, 0.62, 1.15, 0.105, 0.14, 0.64, 1.16, 0.12, 0.38, 0.55, 1.16, 0.11];
const encapHandle = [0.36, 0.5, 1.15, 0.12, 0.22, 0.29, 1.12, 0.1, 0.11, 0.05, 1.1, 0.095, 0.07, -0.2, 1.08, 0.1, 0.11, -0.42, 1.07, 0.115];

model('4a498797', 'Phage Caps', 'Cycle (Encap)', 'body pan front blade joint handle', { pan: 'body', front: 'body', blade: 'body', joint: 'blade', handle: 'blade' }, (x, y, z) => {
  begin();
  add(noicBlock(x, y, z, 0.68, 0.7, 1.1, 0.1, 0.07, 0.06, 0.16, 0.08, 0.0), 0);
  if (z > 0.75) {
    sink(rect(x + 0.02, y - 0.1, 0.53, 0.55, 0.1), 0.08, 1, 0.06);
    add(tube(x, y, z, encapHandle), 5);
    add(tube(x, y, z, encapBlade), 3);
    // The joint: knuckles, and a fin that sticks out behind.
    melt(ball(x - 0.42, y - 0.52, z - 1.18, 0.12), 0.04, 4);
    melt(limb(x, y, z, 0.52, 0.56, 1.16, 0.6, 0.3, 1.1, 0.07, 0.04), 0.03, 4);
  }
  if (material() === 0) paint(max(abs(x) + y + 0.02, z - 1.0), 2);
  return dist();
}, { step: 0.7 });

// --- Vice Caps: Laundry ------------------------------------------------------------------------
// Three shirts fresh from the laundry, folded and stacked: the top one with its collar up and three buttons down the front.

model('72c000d4', 'Vice Caps', 'Laundry', 'body second third collar placket button lining tag', { second: 'body', third: 'second', collar: 'body', placket: 'body', lining: 'body', tag: 'button' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const lump = 0.05 * (noise(x * 2.3 + 4, y * 2.3, z * 3, 4) - 0.5);
  add(box(x, y, z - 0.16, 1.0, 0.98, 0.16, 0.09) - lump, 2);
  add(box(x, y, z - 0.44, 0.95, 0.95, 0.15, 0.09) - lump, 1);
  // Every shirt is folded over: a crease along its edge, and the end of its button strip in front.
  if (dist() < 0.08) {
    swell(-0.035 * smooth(0.035, 0.0, min(abs(z - 0.17), abs(z - 0.45))));
    if (y < -0.8) swell(-0.03 * smooth(0.03, 0.0, abs(ax - 0.09)));
  }
  if (z > 0.45) {
    // The top shirt: soft, sloping at the shoulders, a little wrinkled.
    const plan = smax(rect(x, y, 0.92, 0.92, 0.16), ax * 0.34 + y - 1.04, 0.1);
    add(smax(plan, max(0.58 - z, z - 1.0 - 0.07 * (1 - x * x) - 0.04 * y), 0.26) - 1.2 * lump, 0);
    if (dist() < 0.1) {
      swell(0.022 * sin((x * 0.5 + y) * 9 + 4 * noise(x * 2, y * 2, 1, 7)) * smooth(0.25, 0.8, ax));
      if (y < 0.1) raise(rect(x, y + 0.45, 0.085, 0.62, 0.02), 0.03, 4);
      for (let i = 0; i < 3; i++) raise(disc(x, y + 0.23 + 0.28 * i, 0.066), 0.065, 5);
    }
  }
  if (z > 0.9) {
    // The collar: a cone round the neck, open in front, with two long points folded down.
    const q = y - 0.42, r = hypot(x * 0.9, q), R = 0.33 + 0.42 * (1.44 - z);
    add(smax(r - R, z - 1.42 - 0.34 * q, 0.04) * 0.85, 3);
    add(smax(poly(ax, y, [0.03, 0.16, 0.34, -0.18, 0.54, 0.28, 0.32, 0.5]) - 0.02, abs(z - 1.13 - 0.4 * (y + 0.1) + 0.12 * ax) - 0.055, 0.04), 3);
    carve(max(egg(x, q - 0.02, z - 1.42, 0.29, 0.27, 0.42), 1.06 - z), 0.03, 6);
    carve(max(poly(ax, y, [-0.1, 0.24, 0.02, 0.24, 0.12, 0.02, -0.1, 0.02]), 1.08 - z), 0.02, 0);
    add(box(x, y - 0.6, z - 1.2, 0.12, 0.05, 0.08, 0.01), 7);
  }
  return dist();
}, { step: 0.6, defaults: { button: '#f1efec' } });

// --- BasilKeys: Astrogertie --------------------------------------------------------------------
// The little hen in a space suit: a round window with her face behind it, a comb on top, a lamp at each corner, and buttons and a panel on the front.

const astroC = cos(0.42), astroS = sin(0.42);

model('921cc0a6', 'BasilKeys', 'Astrogertie', 'body ring arc face eye beak comb stud pad knob low panel wing', { arc: 'ring', pad: 'stud', low: 'knob', wing: 'comb', panel: 'comb' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * astroC + Z * astroS, n = Z * astroC - y * astroS, V = v - 0.27;
  begin();
  add(smax(noicBlock(x, y, z, 0.76, 0.76, 1.24, 0, 0.02, 0.05, 0.32, 0.3, 0), n - 0.42, 0.2), 0);
  if (n > 0) {
    melt(hypot(hypot(x, V) - 0.56, n - 0.42) - 0.09, 0.03, 1);
    if (material() === 1) paint(max(ax - 0.46, V + 0.26), 2);
    add(egg(x, V, n - 0.36, 0.53, 0.53, 0.15), 3);
    add(egg(ax - 0.29, V - 0.04, n - 0.47, 0.07, 0.075, 0.05), 4);
    add(egg(x, V + 0.05, n - 0.5, 0.125, 0.1, 0.075), 5);
    raise(disc(ax - 0.54, V - 0.56, 0.115), 0.045, 8);
    add(ball(ax - 0.54, V - 0.56, n - 0.42, 0.095), 7);
  }
  if (z > 0.8) {
    melt(egg(x, y - 0.72, z - 1.3, 0.16, 0.22, 0.22), 0.03, 6);
    if (material() === 6 && dist() < 0.04) swell(-0.022 * (1 - smooth(0, 0.035, abs(ax - 0.05))));
  }
  if (y < -0.4 && z < 0.8) {
    add(egg(x + 0.36, y + 0.9, z - 0.64, 0.12, 0.09, 0.11), 9);
    add(egg(x + 0.36, y + 0.97, z - 0.34, 0.12, 0.09, 0.11), 10);
    raise(rect(x - 0.26, z - 0.46, 0.33, 0.18, 0.02), 0.05, 11);
    sink(max(abs(x - 0.26) - 0.016, abs(z - 0.46) - 0.18), 0.03, 11);
  }
  if (ax > 0.5) raise(disc(y - 0.04, z - 0.56, 0.19, 0.17), 0.06, 12, 0.05);
  return dist();
}, { step: 0.75, defaults: { eye: '#17151a' } });

// --- DELLA KEY: Old Hammy ----------------------------------------------------------------------
// The first Hammy: a cross little pig in a plain hooded suit, thick brows, a forelock, a big snout and a knotted scarf.

const OLDHAMMY_EAR = [0.42, 0.84, 0.74, 0.42, 0.98, 0.6, 0.97, 1.0, 0.82, 1.04];

model('9970607', 'DELLA KEY', '2. Old Hammy [END]', 'body face ear brow eye nose nostril cheek scarf hand', { ear: 'cheek', scarf: 'cheek', nose: 'body', hand: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.46, 1.18, 0.38, 0.3), 0);
  melt(egg(x, v + 0.5, n - 0.04, 1.0, 0.56, 0.48), 0.14, 0);
  melt(egg(x, v - 0.42, n - 0.04, 0.88, 0.6, 0.52), 0.12, 0);
  if (n > -0.3 && ax > 0.3 && v > 0.25 && dist() < 0.4) {
    const e = poly(ax, v, OLDHAMMY_EAR) - 0.05;
    melt(smax(e, abs(n - 0.1) - 0.24, 0.12), 0.06, 0);
    if (n > 0) sink(poly(ax, v, [0.54, 0.8, 0.76, 0.52, 0.9, 0.64, 0.89, 0.94]) - 0.04, 0.035, 2);
  }
  if (n > 0) {
    // Forelock combed down from the crown.
    if (v > 0.25 && dist() < 0.12 && ax < 0.6) swell(0.03 * cos(atan2(x, 1.25 - v) * 9) * smooth(0.3, 0.45, v) * smooth(0.6, 0.45, ax));
    const pane = smax(disc(x, v + 0.18, 0.8, 0.38), v - 0.12 + 0.04 * cos(x * 8), 0.08);
    carve(max(pane, 0.1 - n), 0.05, 0);
    add(max(egg(x, v + 0.18, n - 0.02, 1.06, 0.84, 0.53), pane - 0.01), 1);
    raise(line(ax, v, 0.27, 0.27, 0.46, 0.36, 0.095), 0.07, 3, 0.05);
    add(ball(ax - 0.37, v - 0.0, n - 0.46, 0.095), 4);
    add(smax(rect(x, v + 0.25, 0.28, 0.19, 0.17), abs(n - 0.5) - 0.13, 0.08), 5);
    add(egg(ax - 0.125, v + 0.25, n - 0.62, 0.08, 0.09, 0.04), 6);
    add(egg(ax - 0.65, v + 0.16, n - 0.37, 0.11, 0.18, 0.12), 7);
    // Scarf: a knot, two loops, two short tails that spread.
    add(egg(x, v + 0.61, n - 0.52, 0.08, 0.08, 0.08), 8);
    add(limb(ax, v, n, 0.06, -0.6, 0.5, 0.18, -0.56, 0.48, 0.05, 0.065), 8);
    add(max(limb(ax, v, n, 0.04, -0.62, 0.47, 0.19, -0.82, 0.42, 0.05, 0.12), -0.92 - v), 8);
    add(egg((ax - 0.6) * 0.87 + (v + 0.66) * 0.5, (v + 0.66) * 0.87 - (ax - 0.6) * 0.5, n - 0.42, 0.17, 0.12, 0.14), 9);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1f1a20', brow: '#26222a', nostril: '#1f1a20', face: '#f8efe8' } });

// --- NOT Caps: Float ---------------------------------------------------------------------------
// A bear twisted out of party balloons, lying on a square of more balloon: curled ears, two hoops for eyes, a fat moustache of a muzzle.

const floatC = cos(0.2), floatS = sin(0.2);
const floatEar = [0.93, 0.36, 0.1, 0.17, 0.92, 0.66, 0.14, 0.22, 0.72, 0.84, 0.17, 0.22, 0.52, 0.74, 0.18, 0.16, 0.5, 0.6, 0.16, 0.11];
const floatEye = [0.13, -0.36, 0.18, 0.13, 0.125, 0.12, 0.24, 0.14, 0.17, 0.27, 0.26, 0.145, 0.28, 0.33, 0.27, 0.15, 0.39, 0.27, 0.26, 0.145, 0.44, 0.12, 0.24, 0.14, 0.43, -0.36, 0.18, 0.13];
const floatMuzzle = [0, -0.5, 0.3, 0.24, 0.3, -0.56, 0.27, 0.25, 0.54, -0.68, 0.2, 0.22];
const floatBrow = [0, 0.66, 0.18, 0.17, 0.18, 0.62, 0.17, 0.16, 0.3, 0.52, 0.12, 0.12];

model('42b4938a', 'NOT Caps', 'Float', 'body earl earr balll ballr brow eyel eyer stripl stripr sidel sider muzzle nose chin', { earl: 'body', earr: 'earl', balll: 'body', ballr: 'balll', brow: 'body', eyel: 'body', eyer: 'eyel', stripl: 'body', stripr: 'stripl', sidel: 'body', sider: 'sidel', muzzle: 'body', nose: 'body', chin: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.7, v = y * floatC + Z * floatS, n = Z * floatC - y * floatS, r = x > 0 ? 1 : 0;
  begin();
  add(smax(noicBlock(x, y, z, 0.92, 0.92, 1.0, 0, 0, 0.1, 0.2, 0.1, 0), n + 0.04, 0.1), 0);
  // The edge of the square is a balloon too.
  melt(hypot(rect(x, y, 0.88, 0.88, 0.2), z - 0.52 - 0.2 * y) - 0.11, 0.03, 0);
  if (n > -0.4) {
    add(ball(ax - 0.76, v + 0.78, n - 0.02, 0.17), 8 + r);
    add(egg(x, v + 0.94, n - 0.0, 0.42, 0.2, 0.24), 14);
    add(egg(ax - 0.9, v - 0.06, n - 0.06, 0.16, 0.21, 0.19), 10 + r);
    add(egg(ax - 0.87, v + 0.33, n - 0.06, 0.15, 0.2, 0.18), 10 + r);
    add(limb(ax, v, n, 0.68, 0.28, 0.14, 0.66, -0.34, 0.14, 0.1, 0.11), 8 + r);
    add(v > 0.2 ? tube(ax, v, n, floatBrow) : 0.38 - v, 5);
    add(v > 0 ? tube(ax, v, n, floatEar) : 0.18 - v, 1 + r);
    add(ball(ax - 0.57, v - 0.42, n - 0.24, 0.135), 3 + r);
    add(abs(v) < 0.7 ? tube(ax, v, n, floatEye) : abs(v) - 0.5, 6 + r);
    add(v < 0 ? tube(ax, v, n, floatMuzzle) : v + 0.24, 12);
    add(ball(x, v + 0.36, n - 0.52, 0.15), 13);
    add(limb(x, v, n, 0, -0.32, 0.62, 0, -0.26, 0.72, 0.06, 0.08), 13);
  }
  return dist();
}, { step: 0.7 });

// --- Omega Keycaps: HeartBroken King -----------------------------------------------------------
// The weeping king again: a long face with shut eyes, wet cheeks and a full beard, looking out of a stitched elephant suit with a crown over one ear.

model('d8b4adb3', 'Omega Keycaps', 'HeartBroken King', 'body inner face lash nose beard mouth tear crown stitch eye spot', { inner: 'body', tear: 'stitch', spot: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.2, 0.4, 0.24), 0);
  // Ears folded down the sides, padded inside.
  const e = smax(disc(y - 0.18, z - 0.84, 0.46, 0.46), -y - 0.2, 0.1);
  add(smax(e, abs(ax - 1.0 + 0.14 * (z - 0.8)) - 0.09, 0.08), 0);
  add(smax(e + 0.09, abs(ax - 1.06 + 0.14 * (z - 0.8)) - 0.08, 0.08), 1);
  if (dist() < 0.12 && z < 0.3) {
    const s = ax > abs(y) ? y : x;
    add(egg(every(s, 6, 0.32), z - 0.13, (ax > abs(y) ? ax : abs(y)) - 0.99, 0.1, 0.045, 0.05), 9);
  }
  if (n > 0) {
    const V = v + 0.24, w = smin(disc(x, V, 0.82, 0.58), rect(x, V + 0.22, 0.76, 0.36, 0.24), 0.1);
    // Stitches round the hood, then its thick rim.
    const i = V > -0.1 && dist() < 0.15 ? round(atan2(V, ax * 0.72) / 0.27) : 0;
    if (i > 0 && i < 6) { const c = i * 0.27, px = 1.02 * cos(c), pv = 0.76 * sin(c); raise(rect((ax - px) * sin(c) - (V - pv) * cos(c), (ax - px) * cos(c) + (V - pv) * sin(c), 0.1, 0.035, 0.03), 0.05, 9); }
    melt(hypot(w, n - 0.37) - 0.09, 0.03, 0);
    carve(max(w + 0.05, 0.26 - n), 0.04, 0);
    const q = max(egg(x, V, n - 0.12, 0.98, 0.74, 0.37), w);
    add(q, 2);
    const top = V + 0.03 + 0.5 * ax * ax - 0.1 * smooth(0.22, 0.0, ax);
    add(smax(q - 0.05, top, 0.05), 5);
    if (material() === 5 && dist() < 0.05) swell(0.035 * (noise(x * 13, v * 13, n * 13, 6) - 0.4));
    if (n > 0.2) {
      // Shut eyes that slope down outwards, a button of a nose, big tears, and a mouth turned right down.
      if (dist() < 0.15) raise(min(line(ax, V, 0.2, 0.36, 0.3, 0.24, 0.028), line(ax, V, 0.3, 0.24, 0.44, 0.17, 0.045), line(ax, V, 0.44, 0.17, 0.62, 0.15, 0.03)), 0.03, 3);
      add(ball(x, V - 0.13, n - 0.45, 0.07), 4);
      add(egg((ax - 0.57) * 0.95 - (V + 0.03) * 0.3, (V + 0.03) * 0.95 + (ax - 0.57) * 0.3, n - 0.42, 0.2, 0.14, 0.11), 7);
      const m = hypot(x * 0.82, (V + 0.46) * 0.95);
      add(min(max(hypot(m - 0.16, (n - 0.49) * 1.1) - 0.1, -0.47 - V), limb(ax, V, n, 0.17, -0.47, 0.49, 0.24, -0.49, 0.48, 0.085, 0.08)), 6);
      if (material() === 6) swell(-0.02 * smooth(0.03, 0.0, abs(m - 0.17)));
    }
    // On the brow: a stub of a trunk between two small tusks, button eyes, a spot on each cheek.
    if (v > 0.1) {
      add(limb(x, v, n, 0, 0.46, 0.4, 0, 0.76, 0.66, 0.13, 0.1), 0);
      add(ball(ax - 0.24, v - 0.52, n - 0.42, 0.075), 9);
      add(ball(ax - 0.27, v - 0.8, n - 0.24, 0.085), 10);
      if (material() === 0) paint(disc(ax - 0.5, v - 0.64, 0.12), 11);
    } else add(0.32 - v, 0);
  }
  if (z > 0.95 && x < -0.1) add(0.15 - x, 8);
  else if (z > 0.95) {
    // The crown, tipped over to one side.
    const p = x - 0.56, Y = y - 0.56, H = (z - 1.16) * 0.97 - p * 0.24, q = Y * 0.93 - H * 0.37, h = H * 0.93 + Y * 0.37, r = hypot(p, q), k = atan2(p, -q) / (2 * PI) * 5 + 0.5, R = 0.17 + 0.18 * h, t = abs(k - floor(k) - 0.5) * 2;
    add(smax(abs(r - R) - 0.04, h - 0.46 + 0.3 * t, 0.03) * 0.8, 8);
    add(slab(r - R, h, -0.1, 0.08, 0.04), 8);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a1f', stitch: '#f4f1ea' } });

// --- Panduuh Caps: Blanks ----------------------------------------------------------------------
// The plain key of the line: steep walls, a square top with a crisp edge and a shallow dish.

model('d9a1ad77', 'Panduuh Caps', 'Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(noicBlock(x, y, z, 0.66, 0.68, 1.1, 0.05, 0.06, 0.03, 0.14, 0.06, 0.07), 0);
  if (z > 0.9) paint(rect(x, y - 0.06, 0.6, 0.62, 0.1), 1);
  return dist();
}, { step: 0.7 });

// --- BasilKeys: Boots --------------------------------------------------------------------------
// A cat boiled down to a soft, plump cube: thick ears on the back corners, a face spread over the whole top with a small round
// muzzle, a collar that curves along the front edge with a bell on it, and a pale belly under that.

model('69d67734', 'BasilKeys', 'Boots', 'body earl earr muzzle nose eye browl browr whiskl whiskr collar bell belly', { earl: 'muzzle', earr: 'earl', browl: 'muzzle', browr: 'browl', whiskl: 'muzzle', whiskr: 'whiskl', collar: 'muzzle', belly: 'body' }, (x, y, z) => {
  const ax = abs(x), r = x > 0 ? 1 : 0;
  begin();
  add(noicBlock(x, y, z, 0.9, 0.9, 1.1, 0.03, 0, 0.5, 0.5, 0.42, 0), 0);
  if (y < -0.5) paint(disc(x, z - 0.08, 0.5, 0.46), 12);
  if (z > 0.7) {
    // Ears lean out over the back corners.
    const p = ax - 0.6, v = (y - 0.56) * 0.5 + (z - 1.02) * 0.866, d = (z - 1.02) * 0.5 - (y - 0.56) * 0.866;
    melt(limb(p, v, d * 1.4, 0, 0, 0, 0.14, 0.42, 0, 0.34, 0.12) * 0.74, 0.1, 0);
    if (v > 0.06 && d > 0.06) paint(line(p, v, 0, 0.06, 0.12, 0.4, 0) - 0.2 + 0.42 * (v - 0.06), 1 + r);
  }
  if (z > 0.4) {
    add(egg(x, y + 0.1, z - 1.08, 0.21, 0.19, 0.11), 3);
    add(egg(ax - 0.09, y + 0.2, z - 1.1, 0.12, 0.11, 0.1), 3);
    add(egg(x, y + 0.05, z - 1.19, 0.09, 0.07, 0.05), 4);
    raise(disc(ax - 0.42, y + 0.06, 0.078), 0.05, 5);
    raise(disc(ax - 0.22, y - 0.21, 0.075), 0.035, 6 + r);
    const w = min(line(ax, y, 0.58, -0.25, 0.84, -0.2, 0.045), line(ax, y, 0.57, -0.44, 0.83, -0.46, 0.045));
    raise(w, 0.035, 8 + r);
    const c = hypot(x, y - 0.02);
    raise(max(abs(c - 0.8) - 0.08, abs(x) - 0.52, y), 0.05, 10);
    add(egg(x, y + 0.96, z - 0.7, 0.14, 0.09, 0.1), 11);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a', bell: '#e8b42c' } });

// --- Sinpra Caps: Torii ---------------------------------------------------------------------------
// A shrine gate standing in the top of a glassy blank, under a thin clear skin.

const toriiGate = (x, w) => {
  const ax = abs(x);
  return min(
    max(abs(w - 0.33 - 0.32 * x * x) - 0.045 - 0.05 * ax, ax - 0.48),
    rect(x, w - 0.17, 0.4, 0.034, 0.01), rect(x, w - 0.25, 0.034, 0.08),
  );
};
const toriiPost = (ax, w) => min(line(ax, w, 0.25, 0.3, 0.31, -0.33, 0.038), rect(ax - 0.315, w + 0.37, 0.066, 0.045, 0.01));

model('133c02bd', 'Sinpra Caps', 'Torii', 'body rim gate post', { rim: 'body', gate: 'body', post: 'gate' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0.01, 1.02), 0);
  if (z > 0.8) {
    const w = y - 0.05, r = rect(x, w, 0.65, 0.66, 0.14);
    paint(max(-r, 0.95 - z), 1);
    sink(r, 0.02, 0, 0.03);
    raise(toriiPost(abs(x), w - 0.02), 0.03, 3, 0.02);
    raise(toriiGate(x, w - 0.02), 0.035, 2, 0.02);
  }
  return dist();
}, { step: 0.75 });

// --- Sway Caps: Miz -------------------------------------------------------------------------------
// A small round face under one great sweep of hair that curls down past the cheek and into the mouth, on a shaggy block.

const mizCurl = [-0.5, 0.42, 0.36, 0.25, -0.72, 0.2, 0.36, 0.19, -0.78, -0.08, 0.4, 0.15, -0.68, -0.34, 0.44, 0.14, -0.44, -0.46, 0.5, 0.135, -0.18, -0.42, 0.56, 0.12, 0.0, -0.3, 0.58, 0.095];

model('e3672472', 'Sway Caps', 'Miz', 'body face hat eye ear crease', { face: 'body', hat: 'body', ear: 'face', crease: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.12, 1.16, 0.3, 0.12), 0);
  if (dist() > 0.5) return dist() - 0.34;
  if (dist() < 0.07) {
    // Short locks pressed flat, lying this way and that.
    const u = ax > abs(y) ? y : x, w = n > 0.2 ? v : z, a = u + w, b = u - w, f = noise(u * 3, w * 3, z, 2) > 0.5;
    swell(0.09 * (noise((f ? a : b) * 11, (f ? b : a) * 3.4, 1, f ? 3 : 8) - 0.5));
  }
  add(egg(ax - 0.9, y - 0.12, z - 0.76, 0.08, 0.17, 0.19), 4);
  if (n > 0) {
    add(egg(x - 0.03, v + 0.26, n - 0.24, 0.82, 0.66, 0.24), 1);
    melt(egg(x - 0.08, v + 0.32, n - 0.44, 0.26, 0.25, 0.15), 0.16, 1);
    carve(ball(x + 0.23, v - 0.02, n - 0.5, 0.065), 0.015, 3);
    carve(ball(x + 0.02, v - 0.05, n - 0.5, 0.065), 0.015, 3);
    const bar = smax(rect(x - 0.17, v - 0.54 - 0.06 * x, 0.66, 0.34, 0.2), abs(n - 0.32) - 0.25, 0.22);
    add(smin(bar, tube(x, v, n, mizCurl), 0.1), 2);
    if (dist() < 0.06 && v > 0.4) sink(min(line(x, v, 0.12, 0.58, 0.48, 0.66, 0.02), line(x, v, 0.22, 0.5, 0.46, 0.54, 0.016)), 0.03, 5, 0.02);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#2a2024' } });

// --- Tech. Stoned. Amish.: Digman v2 --------------------------------------------------------------
// A smooth round dome on a low square foot, with two tall eyes and a broad pair of lips.

model('39e4df9', 'Tech. Stoned. Amish.', 'Digman v2', 'body eye lip', { eye: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.9, 0.04, 0, 0.44), 0);
  add(limb(x, y, z, 0, 0.1, 0.3, 0, 0.1, 0.84, 0.79, 0.78), 0);
  if (y < 0) {
    // The face looks up a little, so that it can be seen from above.
    const Q = z - 1.26, P = y + 0.58, u = P * 0.8 - Q * 0.6, w = Q * 0.8 + P * 0.6;
    add(egg(ax - 0.3, u - 0.02, w, 0.135, 0.1, 0.27), 1);
    const m = z - 0.86, b = y + 0.76 - 0.3 * x * x;
    add(egg(x, b, m, 0.5, 0.2, 0.15), 2);
  }
  return dist();
}, { step: 0.85 });

// --- Wildstory Caps: Wise Kissing Ape -------------------------------------------------------------
// An ape's head as square as the key: arched brows, small round eyes, a flat nose and heavy lips pushed out for a kiss.

const apeBrow = [0.04, 0.26, 0.42, 0.07, 0.17, 0.46, 0.44, 0.1, 0.4, 0.54, 0.4, 0.1, 0.62, 0.38, 0.34, 0.08, 0.66, 0.12, 0.32, 0.05];
const apeUpper = [0, -0.58, 0.8, 0.09, 0.26, -0.6, 0.74, 0.09, 0.54, -0.76, 0.52, 0.05];
const apeLower = [0, -0.88, 0.72, 0.1, 0.26, -0.87, 0.68, 0.09, 0.54, -0.78, 0.5, 0.05];

model('2ac12ab5', 'Wildstory Caps', 'Wise Kissing Ape', 'body muzzle bridge brow socket eye nose mouth ear', { muzzle: 'body', bridge: 'muzzle', brow: 'body', socket: 'body', nose: 'muzzle', mouth: 'muzzle', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.1, 1.2, 0.34, 0.12), 0);
  if (dist() > 0.72) return dist() - 0.52;
  if (z > 0.85 && y > 0.1) melt(limb(ax, y, z, 0.68, 0.42, 1.08, 0.86, 0.5, 1.3, 0.15, 0.05), 0.08, 0); // tufts at the back corners
  if (dist() < 0.05) {
    // Hair combed down and away from the face.
    const t = n > 0.1 ? atan2(ax, v + 0.9) * 30 : (ax > abs(y) ? y : x) * 30;
    swell(0.02 * sin(t + 9 * noise(x * 2.4, v * 2.4, n * 2.4, 3)) * smooth(0.02, 0.1, 0.12 - dist()));
  }
  if (ax > 0.7) {
    melt(egg(ax - 0.92, y + 0.1, z - 0.62, 0.1, 0.18, 0.2), 0.04, 8);
    carve(egg(ax - 1.02, y + 0.12, z - 0.62, 0.08, 0.09, 0.12), 0.02, 8);
  }
  if (n > 0) {
    if (v > -0.3) {
      melt(egg(ax - 0.36, v - 0.12, n - 0.28, 0.32, 0.3, 0.14), 0.08, 4);
      melt(limb(x, v, n, 0, 0.34, 0.36, 0, -0.16, 0.54, 0.1, 0.15), 0.08, 2);
      melt(tube(ax, v, n, apeBrow), 0.05, 3);
      carve(egg(ax - 0.34, v - 0.17, n - 0.54, 0.18, 0.14, 0.16), 0.05, 4);
      add(ball(ax - 0.33, v - 0.17, n - 0.39, 0.12), 5);
    }
    melt(egg(x, v + 0.64, n - 0.32, 0.7, 0.48, 0.45), 0.08, 1);
    melt(egg(x, v + 0.22, n - 0.6, 0.24, 0.16, 0.18), 0.05, 6);
    carve(egg(ax - 0.095, v + 0.33, n - 0.75, 0.06, 0.075, 0.1), 0.02, 6);
    melt(tube(ax, v, n, apeUpper), 0.05, 1);
    melt(tube(ax, v, n, apeLower), 0.05, 1);
    carve(egg(x, v + 0.735, n - 0.82, 0.36, 0.06, 0.22), 0.02, 7);
  }
  return dist();
}, { step: 0.7 });

// --- Win Keys: Voodoo -----------------------------------------------------------------------------
// A furious gopher: brows down over goggling eyes, one broad tooth, and a mouth so full that it runs out at the bottom.

const voodooTufts = [-0.4, 0.8, 0.14, -0.22, 0.98, 0.28, 0.13, 0.0, 0.82, 0.16, 0.14, 0.94, 0.34, 0.12, 0.38, 0.82, 0.12, 0.46, 1.0, 0.24, 0.12];

model('ccb0fbf0', 'Win Keys', 'Voodoo', 'body hair brow eye pupil nose tooth tongue mouth lip', { hair: 'body', brow: 'hair', pupil: 'eye', nose: 'hair', mouth: 'tongue', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.4, 1.24, 0.3, 0.36), 0);
  if (dist() > 0.66) return dist() - 0.46;
  if (n > -0.5) {
    melt(egg(ax - 0.56, v + 0.38, n - 0.1, 0.5, 0.56, 0.42), 0.14, 0);
    if (v > -0.3) {
      melt(egg(x, v - 0.58, n - 0.0, 0.88, 0.42, 0.44), 0.12, 0);
      // Everything over the brows is hair, and a strip of it runs down to the nose.
      paint(0.12 - 0.3 * smooth(0.28, 0.12, ax) - v, 1);
      if (v > 0.5) {
        for (let i = 0; i < 21; i += 7) melt(limb(x, v, n, voodooTufts[i], voodooTufts[i + 1], voodooTufts[i + 2], voodooTufts[i + 3], voodooTufts[i + 4], voodooTufts[i + 5], voodooTufts[i + 6], 0.07), 0.04, 1);
        melt(limb(ax, v, n, 0.7, 0.78, 0.04, 0.92, 0.93, 0.18, 0.16, 0.09), 0.06, 1);
      }
    }
  }
  if (n > 0) {
    if (v > -0.35) {
      carve(egg(ax - 0.45, v + 0.04, n - 0.6, 0.31, 0.27, 0.22), 0.05, 0);
      add(egg(ax - 0.45, v + 0.04, n - 0.38, 0.255, 0.24, 0.2), 3);
      if (material() === 3 && hypot(ax - 0.43, v + 0.05) < 0.1) paint(-1, 4);
      melt(tube(ax, v, n, [0.18, 0.16, 0.48, 0.085, 0.42, 0.25, 0.52, 0.11, 0.72, 0.26, 0.34, 0.09]), 0.03, 2);
      melt(limb(x, v, n, 0, 0.1, 0.4, 0, -0.18, 0.5, 0.11, 0.1), 0.08, 1);
      add(smax(poly(x, v, [-0.17, -0.06, 0.17, -0.06, 0.03, -0.29, -0.03, -0.29]) - 0.03, abs(n - 0.52) - 0.13, 0.06), 5);
    }
    if (v < -0.2) {
      // Mouth: an arch that opens towards the bottom, its edge a little raised.
      const m = v > -0.8 ? disc(x, v + 0.8, 0.52, 0.42) : ax - 0.52;
      melt(max(hypot(m, n - 0.42) - 0.09, -1.0 - v), 0.08, 9);
      carve(max(m, 0.1 - n), 0.04, 8);
      add(smax(rect(x, v + 0.94, 0.42 + 0.08 * smooth(-0.8, -1.0, v), 0.36, 0.14), abs(n - 0.2 + 0.4 * max(0, -0.8 - v)) - 0.2, 0.12), 7);
      add(box(x, v + 0.46, n - 0.52, 0.2, 0.125, 0.1, 0.07), 6);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b191c' } });

// --- Azi Keycaps: Lumber Blank --------------------------------------------------------------------
// A tree stump: rough bark down the sides, growth rings on the cut.

model('17810358', 'Azi Keycaps', 'Lumber Blank', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.03, 0, 1.0), 0);
  if (dist() > 0.1) return dist();
  const side = max(abs(x), abs(y - 0.04 * z)) > 0.95 - 0.32 * z;
  if (side && z < 0.97) {
    const u = abs(x) > abs(y) ? y + 7 * sign(x) : x + 3 * sign(y), k = u * 6.4 + 2.2 * noise(u * 3, z * 2.4, 1, 4);
    swell(-0.07 * smooth(0.3, 0.5, abs(k - floor(k) - 0.5)) - 0.04 * noise(u * 9, z * 2, 1, 6));
  } else if (z > 0.9) {
    paint(-1, 1);
    // The rings start round and take on the shape of the key.
    const w = y - 0.02, h = hypot(x + 0.03, w), r = lerp(h, square(x, w), 0.8 * smooth(0.1, 0.6, h)) + 0.13 * (noise(x * 2.6, w * 2.6, 1, 9) - 0.5);
    swell(-0.04 * smooth(-0.1, 1, cos((r * 2 * PI) / 0.125)));
  }
  return dist();
}, { step: 0.6 });

// --- Blanksy: Proto -------------------------------------------------------------------------------
// A square blank poured in ribbons, its broad top like a window framed by paler walls.

model('b352df30', 'Blanksy', 'Proto', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.07, 0, 1.06), 0);
  if (z > 0.8) {
    const r = rect(x, y - 0.05, 0.71, 0.72, 0.15);
    sink(r, 0.03, 1, 0.03);
    paint(max(r, 0.9 - z), 1);
  }
  return dist();
}, { step: 0.8 });

// --- Coconut Keycaps: Nugget ----------------------------------------------------------------------
// A fat little dinosaur sitting down, cross about something: a great smooth dome of a head with a bulging snout under it, one
// round eye on each side, stubby arms and feet at the front corners, spikes from the crown down the back.

const nuggetSpots = [0.72, 0.3, 1.04, 0.15, 0.86, 0.36, 0.68, 0.17, 0.98, 0.24, 0.36, 0.13, 0.44, 0.56, 1.2, 0.13];

model('bea3e0a1', 'Coconut Keycaps', 'Nugget', 'body spike eye spot belly foot arm sole', { spike: 'body', spot: 'body', belly: 'body', foot: 'body', arm: 'body', sole: 'foot' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.54, 0.34, 0, 1.52), egg(x, y - 0.08, z - 0.02, 1.34, 1.34, 1.5), 0.3), 0);
  if (dist() > 0.95) return dist() - 0.72;
  melt(egg(x, y - 0.12, z - 0.98, 0.78, 0.72, 0.58), 0.2, 0);
  for (let i = 0; i < 16; i += 4) paint(ball(ax - nuggetSpots[i], y - nuggetSpots[i + 1], z - nuggetSpots[i + 2], nuggetSpots[i + 3]), 3);
  // Spikes from the crown down the back, each smaller than the last.
  if (y > -0.2) {
    melt(limb(x, y, z, 0, 0.22, 1.48, 0, 0.32, 1.72, 0.27, 0.12), 0.03, 1);
    melt(limb(x, y, z, 0, 0.62, 1.2, 0, 0.78, 1.4, 0.2, 0.1), 0.03, 1);
    melt(limb(x, y, z, 0, 0.8, 0.86, 0, 0.97, 1.0, 0.15, 0.07), 0.03, 1);
  }
  if (y < 0.3) {
    if (z > 0.4) {
      melt(egg(x, y + 0.6, z - 0.88, 0.62, 0.5, 0.35), 0.13, 0);
      carve(limb(ax, y, z, 0.12, -1.0, 1.1, 0.2, -1.09, 0.93, 0.038), 0.02, 0);
      // Eyes on the sides of the head, their tops cut off by a fold that slants down to the snout.
      const p = (ax - 0.6) * 0.72 - (y + 0.38) * 0.5 + (z - 1.1) * 0.48, q = (ax - 0.6) * 0.57 + (y + 0.38) * 0.82, w = (z - 1.1) * 0.88 - (ax - 0.6) * 0.39 + (y + 0.38) * 0.27;
      carve(egg(p - 0.16, q, w, 0.12, 0.23, 0.21), 0.12, 0);
      add(smax(egg(p, q, w, 0.1, 0.18, 0.2), w - 0.12 - 0.35 * q, 0.03), 2);
      // Arms tucked under the eyes.
      add(limb(ax, y, z, 0.76, -0.24, 0.64, 0.68, -0.74, 0.54, 0.19, 0.16), 6);
    }
    if (z < 0.8) {
      melt(egg(x, y + 0.76, z - 0.28, 0.42, 0.28, 0.36), 0.06, 4);
      add(egg(ax - 0.68, y + 0.84, z - 0.25, 0.22, 0.24, 0.27), 5);
      paint(egg(ax - 0.68, y + 1.1, z - 0.25, 0.13, 0.12, 0.17), 7);
    }
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#1b191c' } });

// --- Zero Keycaps: Juggy --------------------------------------------------------------------------
// A mask cut from a square block of grooved wood: two big round inlaid eyes in rings, a line that climbs between them and turns into a
// squared hook on the brow, a low shoulder along the back half of each side.

const juggyLine = [0, -0.8, 0, 0.12, -0.32, 0.3, -0.36, 0.66, 0.42, 0.68, 0.43, 0.42, 0.2, 0.24, -0.04, 0.36, 0, 0.48];
const juggyGlyph = (x, w) => { let d = 9; for (let i = 0; i < 16; i += 2) d = min(d, line(x, w, juggyLine[i], juggyLine[i + 1], juggyLine[i + 2], juggyLine[i + 3], 0.042)); return d; };

model('314032c3', 'Zero Keycaps', 'Juggy', 'body line ring eye arm', { line: 'body', ring: 'line', eye: 'body', arm: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.08, 0, 1.06), 0);
  if (dist() > 0.45) return dist() - 0.25;
  // Shoulders, with a nick where they end beside the eyes.
  melt(tube(ax, y, z, [0.8, 0.66, 0.8, 0.16, 0.86, 0.1, 0.72, 0.16]), 0.08, 0);
  paint(egg(ax - 0.8, y - 0.42, z - 1.0, 0.1, 0.32, 0.1), 4);
  carve(egg(ax - 1.06, y + 0.24, z - 0.78, 0.13, 0.12, 0.34), 0.06, 0);
  if (dist() < 0.06) swell(-0.024 * smooth(0.42, 0.7, noise(x * 15, y * 1.7, z * 1.7, 5)));
  // The cheek drops away under each eye.
  carve(tube(ax, y, z, [0.56, -0.7, 1.1, 0.04, 0.84, -0.74, 0.94, 0.06, 1.08, -0.7, 0.7, 0.08]), 0.05, 0);
  if (y < -0.3 && z > 0.8 && dist() < 0.05) sink(line(ax, y, 0.58, -0.48, 0.78, -0.64, 0.034), 0.03, 2, 0.015);
  if (z > 0.9) {
    const d = hypot(ax - 0.46, y + 0.2);
    if (d < 0.5) {
      carve(max(abs(d - 0.31) - 0.042, 1.0 - z), 0.02, 2);
      add(max(d - 0.26, z - 1.1 + 0.4 * d * d), 3);
    }
    carve(max(juggyGlyph(x, y), 1.0 - z), 0.02, 1);
  } else if (y < -0.5) sink(max(ax - 0.042, z - 0.98), 0.05, 1, 0.02);
  return dist();
}, { step: 0.7 });

// --- Anomaly Caps: Arlo ---------------------------------------------------------------------------
// A sulking child with puffed cheeks, bundled up in a hood with round ears, looking out of the front of a plain block.

const arloFringe = [-0.42, 0.3, -0.26, 0.21, -0.2, 0.12, -0.1, 0.22, -0.04, 0.1, 0.05, 0.22, 0.12, 0.11, 0.2, 0.22, 0.42, 0.3, 0.26, 0.44, 0, 0.48, -0.26, 0.44];
const arloBrow = [0.1, -0.02, 0.53, 0.055, 0.2, 0.03, 0.53, 0.075, 0.33, 0.12, 0.48, 0.075, 0.42, 0.25, 0.41, 0.055];

model('d01b10cc', 'Anomaly Caps', 'Arlo', 'body ear rim face hair brow eye pupil mouth', { ear: 'body', rim: 'body', face: 'body', hair: 'body', brow: 'hair', pupil: 'eye', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.08, 1.2, 0.24, 0.1), 0);
  if (dist() > 0.65) return dist() - 0.45;
  if (n > 0) {
    // The hood, ears on top, its edge standing out round the face.
    melt(egg(x, v + 0.2, n - 0.12, 0.92, 0.86, 0.34), 0.06, 0);
    if (v > 0) {
      const e = hypot(ax - 0.66, v - 0.5);
      melt(smax(e - 0.27, abs(n - 0.26) - 0.18, 0.1), 0.04, 0);
      carve(egg(ax - 0.65, v - 0.48, n - 0.48, 0.16, 0.17, 0.12), 0.03, 1);
    }
    const f = disc(x, v + 0.2, 0.79, 0.76);
    add(smax(abs(f + 0.01) - 0.07, abs(n - 0.26) - 0.18, 0.08), 2);
    add(egg(x, v + 0.24, n - 0.16, 0.76, 0.74, 0.35), 3);
    melt(egg(ax - 0.46, v + 0.66, n - 0.3, 0.38, 0.32, 0.27), 0.14, 3);
    melt(egg(x, v + 0.93, n - 0.31, 0.31, 0.21, 0.24), 0.14, 3);
    melt(egg(x, v + 0.36, n - 0.5, 0.1, 0.1, 0.09), 0.06, 3);
    raise(poly(x, v, arloFringe) - 0.015, 0.045, 4, 0.04);
    // Eyes cut off flat by the frown.
    const p = ax - 0.37, eye = smax(disc(p, v + 0.15, 0.29, 0.29), v + 0.14 - 0.24 * p, 0.03);
    raise(eye, 0.04, 6, 0.03);
    if (material() === 6 && hypot(x - (x < 0 ? -0.2 : 0.54), v + 0.23) < 0.08) paint(-1, 7);
    add(tube(ax, v, n, arloBrow), 5);
    melt(tube(x, v, n, [-0.13, -0.66, 0.47, 0.06, 0, -0.63, 0.5, 0.075, 0.13, -0.66, 0.47, 0.06]), 0.05, 3);
    carve(rect(x, v + 0.7, 0.085, 0.05, 0.02) + max(0, 0.42 - n), 0.02, 8);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f2ee' } });

// --- Death Dealer: Godric -------------------------------------------------------------------------
// A brute that is mostly forehead: two small eyes close together, a lip drawn up off a row of blunt teeth, and gums that run.

const godricTeeth = [[-0.9, -0.12, 0.26, 0.085], [-0.66, -0.29, 0.4, 0.11], [-0.38, -0.36, 0.49, 0.115], [-0.07, -0.39, 0.52, 0.12], [0.25, -0.38, 0.52, 0.12], [0.53, -0.33, 0.45, 0.105], [0.81, -0.18, 0.31, 0.1]];
const godricLip = [0, -0.24, 0.46, 0.12, 0.34, -0.22, 0.44, 0.12, 0.68, -0.11, 0.32, 0.11, 0.92, 0.06, 0.16, 0.07];

model('89bbb22a', 'Death Dealer', 'Godric', 'body lip socket eye tooth gum', { lip: 'body', socket: 'body', eye: 'socket', tooth: 'body', gum: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.12, 0.22, 0.16), 0);
  if (dist() > 0.66) return dist() - 0.46;
  melt(egg(x, v - 0.44, n - 0.04, 0.96, 0.6, 0.5), 0.1, 0);
  // Folds and pits down the sides of the head.
  if (dist() < 0.08 && ax > 0.7) swell(0.05 * (noise(x * 4, y * 5, z * 5, 6) - 0.5) - 0.04 * smooth(0.72, 0.85, noise(x * 7, y * 7, z * 7, 2)));
  if (n > 0) {
    if (v > -0.35) {
      carve(egg(x, v - 0.05, n - 0.74, 0.6, 0.19, 0.24), 0.14, 0);
      melt(hypot(hypot(ax - 0.21, v - 0.02) - 0.18, n - 0.44) - 0.045, 0.06, 0);
    }
    // Gums below, sagging into a drip at either end.
    if (v < -0.1) {
      melt(smax(rect(x, v + 0.55, 0.68, 0.17, 0.12), abs(n - 0.3) - 0.16, 0.12), 0.04, 5);
      melt(egg(every(x - 0.03, 3, 0.36), v + 0.6, n - 0.42, 0.2, 0.15, 0.12), 0.08, 5);
      melt(limb(x, v, n, -0.52, -0.58, 0.38, -0.5, -0.9, 0.34, 0.15, 0.1), 0.09, 5);
      melt(limb(x, v, n, 0.56, -0.58, 0.38, 0.58, -0.98, 0.32, 0.15, 0.1), 0.09, 5);
    }
    melt(egg(ax - 0.56, v - 0.0, n - 0.22, 0.4, 0.2, 0.2), 0.08, 0);
    melt(tube(ax, v, n, godricLip), 0.04, 1);
    if (v > -0.3) {
      carve(egg(ax - 0.21, v - 0.03, n - 0.62, 0.17, 0.165, 0.36), 0.02, 2);
      add(ball(ax - 0.21, v - 0.03, n - 0.28, 0.115), 3);
    }
    if (v < 0.1) for (const [a, b, c, r] of godricTeeth) add(box(x - a, v - b, n - c, r * 1.15, r * 1.1, r, r * 0.75), 4);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1b191c' } });

// --- Level caps: Jolly Drake --------------------------------------------------------------------------
// A dragon with a grin from ear to ear: a wide snout that runs out into cheek frills, two fangs, one crooked
// tooth in the bottom jaw, a knobbly brow and a scaled belly under the chin.

model('ebbf1da9', 'Level caps', 'Jolly Drake', 'body brow horn ear eye nose snout fang tooth belly spike mouth', { brow: 'body', horn: 'body', ear: 'horn', nose: 'body', snout: 'body', tooth: 'fang', belly: 'body', spike: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.12, 1.2, 0.28, 0.14), 0);
  // Stubs on the top corners and knobs down the sides.
  add(limb(ax, v, n, 0.82, 0.76, 0.12, 0.89, 0.89, 0.2, 0.14, 0.12), 2);
  add(min(ball(ax - 0.93, y + 0.5, z - 0.42, 0.12), ball(ax - 0.97, y + 0.12, z - 0.3, 0.12), ball(ax - 0.95, y - 0.3, z - 0.5, 0.12), ball(ax - 0.72, v + 0.86, n - 0.24, 0.1)), 10);
  if (n > -0.3) {
    // Brow of rolled ridges.
    const b = egg(ax - 0.38, v - 0.7 + 0.12 * ax * ax, n - 0.26, 0.44, 0.2, 0.26);
    melt(b - (b < 0.1 ? 0.02 * abs(cos(ax * 11 + 0.8)) - 0.01 : 0), 0.04, 1);
    // The mouth first, then everything that hangs over it.
    carve(egg(x, v + 0.2, n - 0.5, 0.7, 0.4, 0.34), 0.04, 11);
    carve(egg(ax - 0.36, v - 0.36, n - 0.42, 0.24, 0.12, 0.2), 0.04, 11);
    add(ball(ax - 0.36, v - 0.36, n - 0.33, 0.125), 4);
    melt(tube(ax, v, n, [0, -0.62, 0.42, 0.11, 0.4, -0.52, 0.38, 0.11, 0.78, -0.2, 0.26, 0.08]), 0.05, 0);
    add(tube(ax, v, n, [0, 0.36, 0.42, 0.17, 0, 0.1, 0.62, 0.19]), 6);
    melt(tube(ax, v, n, [0.12, 0.08, 0.58, 0.17, 0.4, 0.16, 0.46, 0.13, 0.76, 0.06, 0.3, 0.12]), 0.05, 6);
    melt(egg(x, v + 0.08, n - 0.6, 0.17, 0.13, 0.17), 0.05, 6);
    carve(egg(ax - 0.17, v - 0.07, n - 0.78, 0.05, 0.08, 0.1), 0.02, 11);
    add(egg(x, v - 0.41, n - 0.56, 0.22, 0.13, 0.17), 5);
    // Fangs, and the tooth that stands between two gaps.
    add(limb(ax, v, n, 0.46, 0.04, 0.42, 0.45, -0.24, 0.44, 0.085, 0.015), 7);
    add(min(limb(x, v, n, 0, -0.34, 0.34, 0, -0.52, 0.42, 0.06, 0.09), limb(ax, v, n, 0, -0.32, 0.36, 0.09, -0.29, 0.36, 0.05)), 8);
    // Cheek frills, ribbed like a shell.
    const f = min(limb(ax, v, n, 0.88, -0.2, 0.2, 0.96, 0.08, 0.16, 0.2, 0.06), egg(ax - 0.84, v + 0.24, n - 0.3, 0.15, 0.13, 0.13));
    add(f - (f < 0.08 ? 0.014 * cos((v + ax * 0.6) * 44) : 0), 3);
    const e = egg(x, v + 0.9, n - 0.18, 0.56, 0.16, 0.22);
    add(e - (e < 0.08 ? 0.016 * cos(v * 66) : 0), 9);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#e8dc50' } });

// --- Level caps: BaBaC (Rubrehose x Level Collab) -----------------------------------------------------
// A cartoon hound's face pulled like a hood over a second beast: long crossed-out eyes side by side, folds running down from them to a
// fat snout that sticks out over the front, its tongue hanging from the right corner of the skirt. Underneath, a sulking, shaggy mouth
// with a tusk at each end; a round cupped ear on both back corners, a ribbed frill behind the right one, curly wool down the sides.

model('5a04e77', 'Level caps', 'BaBaC (Rubrehose x Level Collab)', 'body chin mask eye cross nose ear frill drip fang fangr mouth', { chin: 'body', nose: 'mask', frill: 'ear', drip: 'ear', fang: 'drip', fangr: 'fang', mouth: 'chin' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, u = x + 0.06, au = abs(u), ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.12, 0.26, 0.16), 0);
  if (dist() < 0.06) swell(0.07 * noise(x * 9, y * 9, z * 9, 5) - 0.02);
  if (n > -0.45) {
    // The lower beast: a heavy lip, a sulking mouth, and hair along the bottom.
    const c = smax(box(x, v + 0.6, n - 0.1, 0.8, 0.5, 0.29, 0.22), -1.04 - y, 0.1);
    add(c - (c < 0.08 && v < -0.7 ? 0.05 * noise(x * 15 + 3 * v, v * 3.4, 1, 6) * smooth(-0.68, -0.8, v) : 0), 1);
    melt(tube(ax, v, n, [0, -0.36, 0.4, 0.14, 0.36, -0.38, 0.38, 0.13, 0.66, -0.5, 0.3, 0.09]), 0.04, 1);
    carve(tube(ax, v, n, [0, -0.54, 0.42, 0.06, 0.34, -0.57, 0.41, 0.055, 0.64, -0.68, 0.38, 0.04]), 0.03, 11);
    add(limb(x, v, n, -0.66, -0.4, 0.4, -0.66, -0.72, 0.46, 0.11, 0.03), 9);
    add(limb(x, v, n, 0.66, -0.5, 0.4, 0.66, -0.78, 0.46, 0.11, 0.03), 10);
    // Ears that stand up from the back corners, hollow towards the front; the frill fans out behind the right one.
    const a = atan2(v - 0.4, x - 0.76), k = 1 + (abs(a) < 2 ? 0.05 * cos(a * 17) : 0);
    add(egg((x - 0.78) / k, (v - 0.38) / k, n + 0.12, 0.38, 0.42, 0.15), 7);
    const w = v - 0.72 + 0.1 * sign(x), e = ax - 0.72;
    add(egg(e, w, n - 0.02, 0.29, 0.36, 0.16), 6);
    carve(egg(e, w + 0.02, n - 0.18, 0.19, 0.25, 0.15), 0.03, 6);
  }
  if (n > -0.2) {
    // The mask, folded in rings round the root of the snout, longer at the sides.
    const d = smin(egg(u, v - 0.34, n - 0.14, 0.76, 0.6, 0.4), limb(x, v, n, 0.5, 0.1, 0.3, 0.64, -0.16, 0.34, 0.2, 0.13), 0.12), r = hypot(u, (v - 0.02) * 1.2);
    add(d - (d < 0.08 && v < 0.5 && r > 0.36 ? 0.026 * sin(r * 34) : 0), 2);
    // The snout.
    melt(limb(u, v, n, 0, 0.26, 0.42, 0, -0.14, 0.68, 0.22, 0.27), 0.06, 2);
    melt(egg(au - 0.2, v + 0.24, n - 0.66, 0.26, 0.21, 0.25), 0.05, 2);
    melt(egg(u, v - 0.0, n - 0.9, 0.23, 0.14, 0.12), 0.02, 5);
    carve(limb(u, v, n, 0, -0.12, 0.98, 0, -0.44, 0.84, 0.035), 0.02, 2);
    // Crossed-out eyes.
    const p = (au - 0.23) * 0.98 - (v - 0.62) * 0.2, q = (v - 0.62) * 0.98 + (au - 0.23) * 0.2, e = disc(p, q, 0.17, 0.3);
    raise(e - 0.05, 0.04, 2);
    raise(e, 0.07, 3);
    if (e < 0) raise(min(line(p, q, -0.08, 0.17, 0.06, -0.17, 0.03), line(p, q, 0.07, 0.17, -0.07, -0.16, 0.03)), 0.03, 4);
    // The tongue.
    add(egg(x - 0.54, v + 0.34, n - 0.42, 0.15, 0.22, 0.12), 8);
  }
  return dist();
}, { step: 0.6 });

// --- Lo-Ki Caps: TeleBlank ----------------------------------------------------------------------------
// A plain keycap that is also a television: a bulging tube set in the top, one dial, and a tape drawer in the front.

model('64104746', 'Lo-Ki Caps', 'TeleBlank', 'body top screen dial frame drawer', { top: 'body', dial: 'body', frame: 'body', drawer: 'frame' }, (x, y, z) => {
  begin();
  const h = 1.08 + 0.1 * y;
  add(smax(cap(x, y, z, 0.7, 0.1, 0, 1.2), z - h, 0.07), 0);
  if (z > h - 0.06) paint(rect(x, y - 0.03, 0.67, 0.67, 0.14), 1);
  if (z > 0.8) {
    const u = x + 0.06, w = y - 0.2, t = z - h;
    add(slab(rect(u, w, 0.44, 0.37, 0.1), t, -0.1, 0.02, 0.03), 1);
    add(smax(rect(u, w, 0.4, 0.33, 0.1), t + 0.35 * (u * u + w * w) - 0.13, 0.05), 2);
    const a = atan2(y + 0.42, x - 0.36), r = hypot(x - 0.36, y + 0.42);
    add(smax(r - 0.155, t - 0.09 + 0.02 * max(0, cos(a * 8)) * smooth(0.02, 0.12, r), 0.03), 3);
  }
  if (y < -0.4) {
    // The front leans back; q runs out of it.
    const q = (-y - 1.0 + 0.25 * z) * 0.97;
    add(smax(rect(x, z - 0.5, 0.56, 0.3, 0.14), q - 0.1, 0.05), 4);
    carve(max(rect(x, z - 0.42, 0.45, 0.26, 0.08), 0.02 - q), 0.02, 4);
    add(smax(rect(x, z - 0.42, 0.42, 0.24, 0.07), q - 0.17, 0.05), 5);
    carve(max(rect(x, z - 0.5, 0.29, 0.09, 0.03), 0.11 - q), 0.02, 5);
    add(slab(rect(x, z - 0.44, 0.24, 0.035, 0.02), q, 0.05, 0.17, 0.02), 5);
  }
  return dist();
}, { step: 0.8, defaults: { screen: '#20242c' } });

// --- Lo-Ki Caps: Telepunk -----------------------------------------------------------------------------
// A television with a rude streak: a fat picture tube, dials down the side, and two speakers with badges, one with
// a pointing hand, the other with a finger up. The screens are painted in art15.js.

model('caa2b6c1', 'Lo-Ki Caps', 'Telepunk', 'body screen knob blob badge hand', { knob: 'body', blob: 'body', badge: 'knob', hand: 'knob' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.12, 1.12, 0.28, 0.1), 0);
  add(limb(ax, v, n, 0.78, 0.74, 0.08, 0.95, 0.92, 0.12, 0.12, 0.03), 0);
  if (n > 0) {
    const u = x + 0.19, w = v - 0.33;
    add(slab(rect(u, w, 0.73, 0.57, 0.18), n, 0.1, 0.36, 0.05), 0);
    add(slab(rect(u, w, 0.65, 0.5, 0.2), n + 0.24 * (u * u + w * w), 0.2, 0.6, 0.1), 1);
    // The column of controls, in its own frame.
    carve(max(rect(x - 0.74, v - 0.34, 0.13, 0.5, 0.05), 0.25 - n), 0.02, 0);
    add(min(egg(x - 0.74, v - 0.68, n - 0.28, 0.115, 0.115, 0.1), egg(x - 0.74, v - 0.42, n - 0.28, 0.115, 0.115, 0.1)), 2);
    add(slab(poly(x - 0.74, v - 0.08, [-0.1, 0.18, 0.1, 0.18, 0.1, -0.12, -0.04, -0.2, -0.1, -0.12]) - 0.01, n, 0.1, 0.38, 0.03), 2);
    // Speakers, each with a rolled edge.
    add(egg(ax - 0.5, v + 0.62, n - 0.14, 0.5, 0.36, 0.3), 3);
    melt(tube(ax, v, n, [0.05, -0.98, 0.3, 0.05, 0.08, -0.62, 0.38, 0.05, 0.26, -0.34, 0.42, 0.05, 0.86, -0.28, 0.32, 0.05]), 0.03, 0);
    const p = x + 0.44, q = v + 0.5;
    add(slab(disc(p, q, 0.17), n, 0.3, 0.5, 0.03), 4);
    carve(max(min(line(abs(p), q, 0, 0.12, 0.09, -0.12, 0.014), line(p, q + 0.03, -0.12, 0, 0.12, 0, 0.014)), 0.47 - n), 0.01, 3);
    add(slab(disc(x - 0.4, v + 0.48, 0.13), n, 0.3, 0.5, 0.03), 4);
    if (n > 0.4) paint(min(disc(abs(x - 0.4) - 0.045, v + 0.45, 0.02, 0.025), max(abs(hypot(x - 0.4, v + 0.48) - 0.07) - 0.014, v + 0.5)), 3);
    // Hands. Fists with one finger out.
    const g = v + 0.76;
    if (x < 0) {
      add(egg(x + 0.72, g, n - 0.36, 0.24, 0.17, 0.18), 5);
      melt(limb(x, v, n, -0.94, -0.5, 0.16, -0.84, -0.74, 0.28, 0.13, 0.14), 0.05, 5);
      add(limb(x, v, n, -0.6, -0.7, 0.46, -0.24, -0.68, 0.44, 0.065, 0.055), 5);
      for (const k of [0, 1, 2]) add(limb(x, v, n, -0.62 + k * 0.02, -0.8 - k * 0.075, 0.45 - k * 0.04, -0.46, -0.8 - k * 0.07, 0.44 - k * 0.04, 0.05), 5);
    } else {
      add(egg(x - 0.66, g + 0.02, n - 0.36, 0.23, 0.17, 0.18), 5);
      melt(limb(x, v, n, 0.96, -0.6, 0.12, 0.82, -0.8, 0.26, 0.13, 0.14), 0.05, 5);
      add(limb(x, v, n, 0.63, -0.72, 0.48, 0.6, -0.36, 0.46, 0.065, 0.055), 5);
      add(egg(every(x - 0.64, 4, 0.105), g - 0.08, n - 0.5, 0.052, 0.09, 0.07), 5);
      add(limb(x, v, n, 0.8, -0.8, 0.44, 0.9, -0.62, 0.4, 0.055, 0.045), 5);
    }
  }
  return dist();
}, { step: 0.8, defaults: { screen: '#7c98a0' } });

// --- Lo-Ki Caps: Telegaze -----------------------------------------------------------------------------
// The Telepunk grown over with hair and roots: eyes open all down its sides and one under the screen, and two hands
// hold up a great eyeball in front. The screens are painted in art15.js.

model('d5552819', 'Lo-Ki Caps', 'Telegaze', 'body screen orb spot hand iris pupil lid', { orb: 'body', spot: 'orb', hand: 'body', iris: 'hand', lid: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.16, 1.16, 0.28, 0.16), 0);
  const w = v - 0.38;
  if (n > 0) melt(hypot(rect(x, w, 0.73, 0.55, 0.2), n - 0.27) - 0.09, 0.08, 0);
  // Locks of hair run outwards from the screen and down the sides.
  if (dist() < 0.1) {
    const a = atan2(w, x);
    swell(n > 0.05 && v > -0.4 ? 0.024 * sin(a * 30 + 9 * noise(x * 3, v * 3, 1, 4)) : 0.05 * noise(x * 2 + n * 1.5, v * 11 + 2 * n, n * 2.2, 7) - 0.02);
  }
  // Eyes in the sides.
  const s = min(ball(ax - 0.9, y + 0.26, z - 0.76, 0.12), ball(ax - 0.94, y - 0.06, z - 0.36, 0.13), ball(ax - 0.9, y - 0.46, z - 0.7, 0.12));
  melt(s - 0.02, 0.06, 0);
  add(min(ball(ax - 0.97, y + 0.26, z - 0.77, 0.105), ball(ax - 1.01, y - 0.06, z - 0.36, 0.115), ball(ax - 0.96, y - 0.46, z - 0.71, 0.105)), 3);
  if (n > 0) {
    carve(max(rect(x, w, 0.66, 0.49, 0.18), 0.2 - n), 0.03, 0);
    add(slab(rect(x, w, 0.63, 0.46, 0.18), n + 0.24 * (x * x + w * w), 0.1, 0.52, 0.09), 1);
    // One eye under the screen, between heavy lids.
    melt(egg(x, v + 0.22, n - 0.3, 0.3, 0.13, 0.17), 0.05, 7);
    add(ball(x, v + 0.21, n - 0.42, 0.115), 2);
    // The great eye.
    add(egg(x, v + 0.66, n - 0.28, 0.29, 0.29, 0.2), 5);
    if (n > 0.3) paint(disc(x, v + 0.66, 0.12), 6);
    // Hands: a broad back, four fingers folded in towards the eye, a thumb up.
    const m = ax - 0.56;
    add(egg(m, v + 0.68, n - 0.26, 0.24, 0.23, 0.2), 4);
    for (let k = 0; k < 4; k++) add(limb(ax, v, n, 0.62, -0.54 - k * 0.1, 0.4, 0.36 + 0.03 * abs(k - 1.5), -0.56 - k * 0.095, 0.42, 0.056, 0.05), 4);
    add(limb(ax, v, n, 0.6, -0.56, 0.38, 0.4, -0.38, 0.44, 0.075, 0.055), 4);
  }
  return dist();
}, { step: 0.7, defaults: { screen: '#c8c4bc', pupil: '#17151a' } });

// --- Level caps: Crème --------------------------------------------------------------------------------
// A round, cheerful skull like a cherry on cream: a bone for a stalk, wide eyes, two rows of teeth, and a block of
// thick curls to sit in.

model('3dca6f23', 'Level caps', 'Crème', 'body skull eye pupil teeth nose stem', { skull: 'body', teeth: 'skull', stem: 'skull', eye: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.94, 0.16, 0, 0.92), 0);
  melt(tube(ax, y, z, [0, -0.9, 0.52, 0.2, 0.6, -0.84, 0.55, 0.2, 0.84, -0.4, 0.72, 0.18, 0.84, 0.5, 0.8, 0.16]), 0.1, 0);
  if (dist() < 0.14) {
    // Curls: lobes that hang down all round.
    const a = abs(x) > abs(y) ? y : x + 7;
    swell(0.08 * abs(sin(a * 10.5 + 5 * noise(x * 2.4, y * 2.4, z * 3.4, 3))) * (0.35 + 0.8 * noise(x * 5, y * 5, z * 6, 8)) - 0.05);
  }
  const V = v - 0.27, N = n - 0.32;
  if (V > -1.1 && N > -0.9) {
    melt(egg(x, V - 0.04, N, 0.9, 0.7, 0.56), 0.02, 1);
    // A dent at the temples, cheekbones, a jaw with a drip at each corner.
    melt(egg(x, V + 0.4, N - 0.12, 0.72, 0.34, 0.4), 0.1, 1);
    melt(egg(ax - 0.56, V + 0.2, N - 0.36, 0.2, 0.09, 0.13), 0.06, 1);
    melt(limb(ax, V, N, 0.66, -0.4, 0.2, 0.68, -0.58, 0.24, 0.07, 0.05), 0.04, 1);
    if (N > 0.1) {
      melt(tube(ax, V, N, [0.1, 0.22, 0.52, 0.04, 0.34, 0.24, 0.47, 0.06, 0.58, 0.12, 0.38, 0.05]), 0.09, 1);
      carve(egg(ax - 0.37, V + 0.02, N - 0.56, 0.19, 0.17, 0.12), 0.04, 1);
      // Eyes: a rolled rim, black inside, a bright bump looking up from below.
      const p = ax - 0.37, q = V + 0.02;
      add(egg(p, q, N - 0.42, 0.16, 0.15, 0.09), 3);
      add(hypot(disc(p, q, 0.145, 0.135), N - 0.49) - 0.04, 2);
      add(egg(p, q + 0.075, N - 0.5, 0.06, 0.065, 0.05), 2);
      carve(egg(x, V + 0.1, N - 0.58, 0.06, 0.13, 0.14), 0.03, 5);
      melt(tube(ax, V, N, [0.05, 0.05, 0.54, 0.03, 0.1, -0.2, 0.54, 0.03]), 0.03, 1);
      // Teeth on a slight smile.
      const g = V + 0.44 - 0.4 * x * x, f = N - 0.47 + 0.4 * x * x;
      carve(smax(rect(x, g, 0.4, 0.155, 0.12), 0.3 - N, 0.04), 0.03, 5);
      const t = every(x, 6, 0.122);
      add(min(box(t, g - 0.066, f, 0.056, 0.068, 0.09, 0.035), box(t, g + 0.07, f, 0.052, 0.062, 0.08, 0.035)), 4);
    }
  }
  // The stalk: a small bone, forked at the end.
  if (v > 0.4) add(min(tube(x, v, n, [-0.66, 0.9, 0.5, 0.1, -0.52, 0.94, 0.6, 0.075, -0.2, 0.84, 0.8, 0.085, -0.1, 0.72, 0.86, 0.1]), limb(x, v, n, -0.2, 0.86, 0.8, -0.02, 0.9, 0.74, 0.08, 0.08), ball(x + 0.64, v - 0.78, n - 0.56, 0.09)), 6);
  return dist();
}, { step: 0.65, defaults: { pupil: '#141216', nose: '#1c1618' } });

// --- Rath: Rathboy ------------------------------------------------------------------------------------
// A knitted sack of a cap with button eyes set wide, a square laughing mouth and the tongue hanging out of it.

model('456826e1', 'Rath', 'Rathboy', 'body eye mouth tongue', { mouth: 'body', tongue: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.26, 1.06, 0.36, 0.26), hypot(x * 0.68, y * 0.68, z * 0.56) - 1.0, 0.2), 0);
  const u = ax - 0.5, w = v - 0.4;
  const lips = smax(rect(x, v + 0.42, 0.68, 0.34, 0.12), hypot(x * 0.78, v + 0.1) - 0.64, 0.1);
  // Rows of stitches.
  if (dist() < 0.05 && hypot(u, w) > 0.24 && (lips > 0.04 || n < 0)) swell(0.04 * scales(abs(x) > 0.9 ? y : x, abs(x) > 0.9 ? z * 1.2 : v, 0.17, 0.12) - 0.03);
  if (n > 0) {
    carve(egg(u, w, n - 0.44, 0.235, 0.235, 0.12), 0.03, 0);
    add(egg(u, w, n - 0.32, 0.185, 0.185, 0.16), 1);
    carve(max(lips, 0.2 - n), 0.05, 2);
    // The tongue comes over the lip.
    add(box(x, v + 0.62, n - 0.3 + 0.3 * (v + 0.62) + 0.5 * max(0, -0.7 - v) + 0.3 * x * x, 0.34, 0.27, 0.2, 0.15), 3);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a', tongue: '#d42434' } });

// --- Rath: SnoWok -------------------------------------------------------------------------------------
// A small furry forest dweller dressed for the slopes: the round head is the whole cap. A tight hood with round ears on its corners,
// big goggles on a strap across the brow, and under them a furry muzzle as wide as the key with its mouth open.

model('ebf06861', 'Rath', 'SnoWok', 'body fur goggle strap ear inner nose tongue mouth', { ear: 'fur', inner: 'ear', strap: 'body', tongue: 'nose', mouth: 'fur' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.3, 1.16, 0.34, 0.24), hypot(x * 0.74, y * 0.74, (z - 0.5) * 0.7) - 0.96, 0.3), 0);
  // The strap runs round to the back.
  if (dist() < 0.12 && abs(v - 0.36) < 0.17 && n < 0.45) { swell(0.05 * smooth(0.17, 0.14, abs(v - 0.36))); if (ax > 0.5) paint(-1, 3); }
  // Ears with a furry edge.
  const er = hypot(ax - 0.72, v - 0.86), ea = atan2(v - 0.86, ax - 0.72);
  if (er < 0.5) {
    add(hypot(er - 0.2, n - 0.05) - 0.095 - 0.007 * cos(ea * 22), 4);
    add(egg(ax - 0.72, v - 0.86, n + 0.01, 0.2, 0.2, 0.06), 5);
  }
  if (n > 0) {
    // The hood's edge, and the face that fills it.
    const o = disc(x, v + 0.36, 0.88, 0.6);
    melt(hypot(o, n - 0.3) - 0.07, 0.06, 0);
    const f = smin(egg(x, v + 0.36, n - 0.22, 0.87, 0.58, 0.3), egg(x, v + 0.3, n - 0.34, 0.6, 0.4, 0.32), 0.08);
    add(f - (f < 0.06 ? 0.011 * sin(atan2(v - 0.06, x) * 26 + 9 * noise(x * 3, v * 3, 1, 3)) : 0), 1);
    // A small mouth open under the nose, the tongue in the middle.
    carve(egg(x, v + 0.4, n - 0.68, 0.24, 0.13, 0.14), 0.05, 8);
    add(egg(x - 0.02, v + 0.45, n - 0.6, 0.17, 0.11, 0.11), 7);
    // Goggles, cut away over the nose.
    const d = smax(rect(x, v - 0.47, 0.8, 0.38, 0.22), -disc(x, v + 0.26, 0.52, 0.5), 0.08);
    add(slab(d, n + 0.3 * x * x + 0.14 * (v - 0.4) * (v - 0.4), 0.1, 0.64, 0.12), 2);
    add(egg(x, v + 0.12, n - 0.68, 0.14, 0.1, 0.09), 6);
  }
  return dist();
}, { step: 0.7, defaults: { nose: '#151317' } });

// --- Ritual Master: Watcher v1.5 ----------------------------------------------------------------------
// The Watcher with a sharper edge: a smooth, steep pillow and two long bowls with a polished rim, a small round eye
// high up in each.

model('f6a189e9', 'Ritual Master', 'Watcher v1.5', 'body bowl eye rim', { bowl: 'body', eye: 'body', rim: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.24, 1.14, 0.38, 0.26), hypot(x * 0.68, y * 0.68, z * 0.58) - 1.0, 0.2), 0);
  if (n > 0) {
    const p = ax - 0.46, q = v - 0.18, d = disc(p, q, 0.34, 0.48);
    if (d < 0.05) paint(d - 0.035, 3);
    carve(egg(p, q, n - 0.44, 0.34, 0.48, 0.31), 0.03, 1);
    melt(hypot(hypot(p, v - 0.3) - 0.19, n - 0.2) - 0.03, 0.03, 1);
    add(ball(p, v - 0.3, n - 0.26, 0.15), 2);
  }
  return dist();
}, { step: 0.8 });

// --- Ritual Master: Geo Watcher -----------------------------------------------------------------------
// The Watcher drawn with a compass: one round, smooth face with a step all the way round it that reads as a wide smile below, two long
// shallow dishes in it with a ball for an eye high up in each, and a smooth bridge of a nose left between them.

model('50b621fe', 'Ritual Master', 'Geo Watcher', 'body bowl eye line', { bowl: 'body', line: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.22, 1.1, 0.34, 0.3), hypot(x * 0.66, y * 0.66, z * 0.6) - 1.0, 0.24), 0);
  if (n > 0) {
    const a = disc(x, v - 0.12, 0.88, 0.8);
    melt(egg(x, v - 0.12, n + 0.02, 0.88, 0.8, 0.52), 0.03, 0);
    if (dist() < 0.2) swell(0.05 * (1 - smooth(-0.06, 0.02, a)));
    if (abs(a) < 0.045 && n > 0.14 && (v < -0.1 || (v > 0.5 && ax > 0.3))) paint(-1, 3);
    const p = ax - 0.44, q = v - 0.13;
    carve(egg(p, q, n - 0.64, 0.37, 0.54, 0.38), 0.06, 1);
    melt(hypot(hypot(p, v - 0.27) - 0.22, n - 0.31) - 0.035, 0.05, 1);
    add(ball(p, v - 0.27, n - 0.35, 0.18), 2);
  }
  return dist();
}, { step: 0.65 });

// --- Ritual Master: Skele-Watcher ---------------------------------------------------------------------
// The Watcher as a skull under a coat of resin: round eyes in two joined sockets, a long nose, and a grin of tall
// teeth that runs down over the front.

model('860a0f2b', 'Ritual Master', 'Skele-Watcher', 'body face eye gap', { face: 'body', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.96, 0.34, 1.1, 0.38, 0.28), hypot(x * 0.68, y * 0.68, z * 0.58) - 1.0, 0.2), 0);
  if (n > 0) {
    const jaw = v + 0.42 - 0.3 * x * x, t = every(x, 9, 0.17);
    if (dist() < 0.1) paint(max(ax - 0.84, abs(v - 0.02) - 0.56), 1);
    // Tall teeth, each one rounded.
    if (dist() < 0.15 && ax < 0.78) swell(0.06 * smooth(0, -0.08, jaw) * smooth(-0.56, -0.4, jaw) * (1 - (t / 0.085) ** 2));
    // Sockets run together over the nose under one curved brow.
    carve(egg(ax - 0.43, v - 0.24, n - 0.56, 0.37, 0.45, 0.3), 0.08, 1);
    melt(tube(ax, v, n, [0, 0.62, 0.36, 0.045, 0.2, 0.68, 0.35, 0.04, 0.46, 0.73, 0.32, 0.04, 0.72, 0.58, 0.28, 0.04, 0.85, 0.28, 0.22, 0.04]), 0.12, 1);
    add(ball(ax - 0.42, v - 0.28, n - 0.32, 0.17), 2);
    melt(limb(x, v, n, 0, 0.36, 0.34, 0, -0.12, 0.44, 0.09, 0.12), 0.1, 1);
    melt(egg(ax - 0.1, v + 0.17, n - 0.42, 0.09, 0.08, 0.09), 0.06, 1);
    melt(egg(ax - 0.54, v + 0.2, n - 0.32, 0.24, 0.12, 0.14), 0.1, 1);
    // The lip over the teeth, and the dark between them.
    melt(tube(ax, v, n, [0, -0.38, 0.42, 0.055, 0.36, -0.34, 0.4, 0.055, 0.7, -0.18, 0.28, 0.045]), 0.05, 1);
    if (abs(jaw + 0.3) < 0.24 && ax < 0.8 && abs(t) > 0.062) paint(-1, 3);
  }
  return dist();
}, { step: 0.8 });
