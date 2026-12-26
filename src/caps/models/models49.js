// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, thorns, strands, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models48.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

/** Is this point near a group of parts? d is the distance to a box around them; far away, that will do. */
const pcraftNear = (d) => { if (d < 0.1) return true; add(d, 0); return false; };
/** Go over to a scale k times as large, for parts drawn in coordinates divided by k; undo it with 1 / k. */
const pcraftZoom = (k) => swell(dist() * (1 - 1 / k));

// --- P.Craft Studio: Limited Raffle: The Tribe #2 -------------------------------------------------------
// A child warrior under an eagle's head: a dark beak with two hooked wings over the brow, a fringe below it, one
// round painted eye and one narrowed, spiral ear plates, beaded tassels and a crown of looped feathers.

const TRIBE2_WING = [-0.3, 0.98, 0, 0.7, 0.12, 0.54, 0.28, 0.44, 0.46, 0.5, 0.62, 0.6, 0.74, 0.53, 0.8, 0.3, 0.78, 0.0, 0.72, -0.22, 0.6, -0.24, 0.6, 0.0, 0.55, 0.17, 0.4, 0.26, 0.26, 0.26, 0.13, 0.18, 0.06, 0.06, 0, 0.02, -0.3, 0.02];

/** The bird's head and the child's face under it. */
const tribe2Head = (x, v, n) => {
  const ax = abs(x);
  // The bird's brow with its small pointed ears, scrolls between the eyes.
  if (pcraftNear(max(0.12 - v, ax - 0.72, v - 1.12))) {
    add(smax(rect(x, v - 0.54, 0.58, 0.29, 0.15), abs(n - 0.28) - 0.3, 0.16), 4);
    melt(limb(ax, v, n, 0.47, 0.7, 0.42, 0.6, 0.9, 0.44, 0.13, 0.025), 0.06, 4);
    add(tube(ax, v, n, [0.05, 0.58, 0.62, 0.07, 0.09, 0.7, 0.6, 0.075, 0.22, 0.78, 0.54, 0.07, 0.34, 0.72, 0.54, 0.05]), 5);
    add(ball(ax - 0.21, v - 0.67, n - 0.58, 0.055), 5);
    const a = (ax - 0.37) * 0.98 + (v - 0.57) * 0.18, b = (v - 0.57) * 0.98 - (ax - 0.37) * 0.18;
    add(egg(a, b, n - 0.57, 0.155, 0.1, 0.13), 6);
    if (dist() < 0.05 && material() === 6) swell(-0.03 * smooth(0.022, 0.004, abs(b + 0.02)));
  }
  // Beak: a hooked plate that spreads into two wings and comes down as cheek guards.
  if (pcraftNear(max(ax - 0.86, v - 0.74, -0.32 - v, 0.3 - n))) {
    const f = 0.8 - 0.42 * ax * ax - 0.12 * smooth(0.0, -0.3, v), w = poly(ax, v, TRIBE2_WING);
    add(smax(w - 0.03, (abs(n - f) - 0.1) * 0.75, 0.09), 7);
    melt(tube(x, v, n, [0, 0.66, 0.78, 0.05, 0, 0.42, 0.92, 0.12, 0, 0.24, 0.99, 0.1, 0, 0.0, 0.97, 0.03]), 0.07, 7);
    melt(tube(ax, v, n, [0.14, 0.38, 0.88, 0.09, 0.4, 0.38, 0.8, 0.09, 0.62, 0.5, 0.7, 0.09]), 0.06, 7);
    if (material() === 7 && ax > 0.05) paint(max(-w - 0.13, 0.36 - v - 0.12 * smooth(0.5, 0.8, ax)), 8);
  }
  // Fringe, cut in a bow, combed down.
  if (pcraftNear(max(ax - 0.6, v - 0.35, -0.34 - v, 0.1 - n))) {
    add(smax(egg(x, v + 0.02, n - 0.38, 0.6, 0.5, 0.52), -0.3 + 0.18 * x * x - v, 0.06), 9);
    if (dist() < 0.05 && material() === 9) swell(-0.03 * smooth(0.5, 1, abs(sin(x * 21 + 4 * x * (v + 0.3)))));
  }
  // The face.
  if (pcraftNear(max(ax - 0.5, v + 0.2, -1.1 - v, 0.1 - n))) {
    add(smin(egg(x, v + 0.46, n - 0.28, 0.44, 0.44, 0.38), egg(x, v + 0.8, n - 0.36, 0.2, 0.24, 0.27), 0.16), 10);
    if (n > 0.4) {
      melt(limb(x, v, n, 0, -0.36, 0.66, 0, -0.6, 0.77, 0.04, 0.06), 0.05, 10);
      melt(egg(ax - 0.05, v + 0.62, n - 0.7, 0.045, 0.035, 0.05), 0.03, 10);
      melt(egg(ax - 0.24, v + 0.6, n - 0.56, 0.12, 0.08, 0.1), 0.06, 10);
      melt(egg(x, v + 0.78, n - 0.64, 0.12, 0.06, 0.07), 0.04, 10);
      sink(min(line(ax, v, 0, -0.775, 0.06, -0.78, 0.014), line(ax, v, 0.06, -0.78, 0.13, -0.8, 0.014)), 0.04, 21, 0.01);
      // One round eye in a painted patch, one narrowed.
      if (x < 0) {
        paint(min(disc(x + 0.24, v + 0.42, 0.2, 0.2), disc(x + 0.13, v + 0.33, 0.12, 0.1), disc(x + 0.33, v + 0.56, 0.1, 0.12)), material() === 10 ? 11 : material());
        melt(hypot(hypot(x + 0.2, v + 0.42) - 0.115, n - 0.62) - 0.035, 0.03, 11);
        carve(ball(x + 0.2, v + 0.42, n - 0.7, 0.1), 0.02, 21);
        add(ball(x + 0.2, v + 0.42, n - 0.63, 0.085), 12);
      } else {
        const a = (x - 0.2) * 0.94 + (v + 0.44) * 0.34, b = (v + 0.44) * 0.94 - (x - 0.2) * 0.34;
        carve(egg(a, b, n - 0.7, 0.13, 0.055, 0.11), 0.02, 21);
        add(egg(a, b, n - 0.6, 0.115, 0.045, 0.07), 13);
        raise(disc((x - 0.14) * 0.9 + (v + 0.335) * 0.3, v + 0.335 - 0.2 * (x - 0.14), 0.085, 0.045), 0.03, 14);
      }
    }
  }
};

model('af16d78', 'P.Craft Studio', 'Limited Raffle - The Tribe #2', 'body petal quill band skull brow lid beak edge fringe skin patch iris eye mark spiral rim bead tassel claw collar slot', {
  petal: 'body', quill: 'petal', band: 'petal', brow: 'skull', edge: 'beak', fringe: 'skull', rim: 'spiral', claw: 'tassel', collar: 'petal', mark: 'eye',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.35) return n - 1.12;
  begin();
  add(wedge(x, y, z, 0.94, 0.16, 1.16, 0.04, 0.14), 0);
  if (dist() > 1.35) return dist() - 1.18;
  // Rows of feathers down the flanks and over the back.
  if (dist() < 0.07 && z > 0.3) { const f = scales(abs(x) > abs(y) ? y : x, z, 0.34, 0.26); swell(0.07 * f - 0.02); paint(z > 0.34 ? -1 : 1, 1); }
  // The crown: a fan of looped feathers with a band inside it.
  if (n > -0.3 && v > -0.35) {
    const t = atan2(ax, v - 0.1), k = min(5, max(0, round(t / 0.34))), T = k * 0.34, a = ax - 0.94 * sin(T), b = v - 0.12 - 0.86 * cos(T), p = a * cos(T) - b * sin(T), q = b * cos(T) + a * sin(T), d = disc(p, q, 0.17, 0.22);
    add(smax(d, abs(n - 0.24 + 0.25 * q) - 0.08, 0.05), 1);
    if (d < 0.02) { carve(max(d + 0.055, 0.285 - 0.25 * q - n), 0.02, 2); add(egg(p, q + 0.02, n - 0.25, 0.05, 0.15, 0.08), 1); }
    add(smax(disc(ax, v - 0.12, 0.8, 0.78), abs(n - 0.16) - 0.16, 0.04), 3);
  }
  if (n > -0.1) {
    pcraftZoom(1.1);
    tribe2Head(x / 1.13, (v + 0.02) / 1.13, n / 1.1);
    pcraftZoom(1 / 1.1);
    // Ear plates with a spiral, beads and tassels in front of them.
    if (pcraftNear(max(0.38 - ax, v - 0.05, -1.12 - v))) {
      const p = (ax - 0.88) / 0.19, q = (v + 0.3) / 0.28, r = hypot(p, q), h = n - 0.52 + 0.6 * (ax - 0.86);
      add(smax((r - 1) * 0.18, abs(h) - 0.12, 0.04), r > 0.8 ? 16 : 15);
      if (r < 0.95 && h > 0 && dist() < 0.06) { const f = r * 2.9 - atan2(q, p) / (2 * PI); swell(-0.035 * smooth(0.24, 0.06, abs(f - floor(f) - 0.5))); }
      add(egg(ax - 0.57, every(v + 0.38, 3, 0.09), n - 0.62, 0.105, 0.058, 0.1), 17);
      add(tube(ax, v, n, [0.57, -0.52, 0.58, 0.08, 0.6, -0.8, 0.52, 0.11, 0.56, -1.05, 0.42, 0.03]), 18);
      add(tube(ax, v, n, [0.86, -0.5, 0.12, 0.17, 0.93, -0.72, 0.2, 0.14, 0.98, -1.02, 0.2, 0.06]), 19);
      add(limb(ax, v, n, 0.82, -0.7, 0.24, 0.76, -1.0, 0.26, 0.11, 0.05), 19);
      if (dist() < 0.05 && material() === 19 && v > -0.85) swell(-0.03 * smooth(0.6, 1, sin((v + 0.5 * ax) * 40)));
    }
    if (pcraftNear(max(v + 0.72, ax - 0.75))) add(tube(ax, v, n, [0, -0.97, 0.3, 0.13, 0.35, -0.9, 0.26, 0.13, 0.66, -0.76, 0.2, 0.12]) - 0.02 * sin(ax * 34), 20);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: The Tribe #2', step: 0.75, defaults: { slot: '#1a181c' } });

// --- P.Craft Studio: Limited Raffle: Parasite -----------------------------------------------------------
// Flesh that has grown over the whole key: a shouting head with too many eyes and a horn at each cheek, a boil
// with a mouth of its own beside it, a ribbed sac below, and one more mouth torn open down the right side.

const PARASITE_EYES = [0.53, 0.23, 0.085, 0.6, 0.08, 0.075, 0.71, 0.27, 0.065, 0.62, 0.41, 0.06, 0.76, 0.13, 0.055];
const PARASITE_UPPER = [0.13, -0.06, 0.05, 0.24, -0.08, 0.045, 0.33, -0.085, 0.045, 0.42, -0.1, 0.05], PARASITE_LOWER = [0.18, -0.34, 0.045, 0.27, -0.355, 0.045, 0.36, -0.36, 0.045, 0.45, -0.34, 0.045];
const PARASITE_GASH = [0.6, -1.02, 0.8, -0.9, 0.96, -0.7, 1.03, -0.44];
const PARASITE_GRIN = [0.66, -0.96, 0.77, -0.89, 0.87, -0.8, 0.95, -0.69, 0.99, -0.57];

/** The shouting head, from its brow down to the point of its chin. */
const parasiteHead = (x, v, n) => {
  if (pcraftNear(max(-0.16 - x, x - 0.92, -0.78 - v, v - 0.62))) {
    melt(egg(x - 0.38, v - 0.14, n - 0.4, 0.45, 0.42, 0.44), 0.1, 0);
    melt(limb(x, v, n, 0.31, -0.3, 0.52, 0.28, -0.46, 0.66, 0.26, 0.17), 0.08, 0);
    melt(limb(x, v, n, 0.28, -0.46, 0.7, 0.26, -0.68, 0.7, 0.13, 0.03), 0.05, 0);
    if (n > 0.4) {
      // Brow drawn down over the eyes, a blunt snout, cheeks stretched round the mouth.
      melt(limb(x, v, n, 0.33, 0.14, 0.88, 0.06, 0.34, 0.72, 0.07, 0.05), 0.04, 0);
      melt(limb(x, v, n, 0.38, 0.14, 0.88, 0.62, 0.32, 0.72, 0.06, 0.05), 0.04, 0);
      melt(egg(x - 0.34, v - 0.05, n - 0.88, 0.17, 0.08, 0.1), 0.05, 0);
      melt(tube(x, v, n, [0.02, 0.0, 0.76, 0.1, 0.0, -0.2, 0.72, 0.075, 0.12, -0.42, 0.74, 0.07]), 0.05, 0);
      melt(tube(x, v, n, [0.64, -0.02, 0.76, 0.11, 0.64, -0.22, 0.72, 0.075, 0.48, -0.42, 0.74, 0.07]), 0.05, 0);
      if (dist() < 0.05) swell(0.03 * noise(x * 8, v * 8, n * 8, 7) - 0.01);
      carve(egg(x - 0.31, v + 0.22, n - 0.86, 0.25, 0.19, 0.3), 0.03, 13);
      for (let i = 0; i < 12; i += 3) {
        add(egg(x - PARASITE_UPPER[i], v - PARASITE_UPPER[i + 1] + 0.01, n - 0.86, 0.045, 0.062, 0.06), 6);
        add(egg(x - PARASITE_LOWER[i], v - PARASITE_LOWER[i + 1] + 0.02, n - 0.83, 0.045, 0.05, 0.06), 6);
      }
      add(limb(x, v, n, 0.04, 0.0, 0.86, 0.05, -0.13, 0.92, 0.055, 0.02), 6);
      add(limb(x, v, n, 0.56, -0.04, 0.86, 0.55, -0.2, 0.92, 0.06, 0.02), 6);
      // Eyes: one on the left, a cluster on the right.
      const a = (x - 0.17) * 0.87 - (v - 0.2) * -0.5, b = (v - 0.2) * 0.87 - (x - 0.17) * -0.5;
      carve(egg(a, b, n - 0.84, 0.115, 0.07, 0.12), 0.02, 13);
      add(egg(a, b, n - 0.76, 0.095, 0.058, 0.08), 5);
      for (let i = 0; i < 15; i += 3) { const e = disc(x - PARASITE_EYES[i], v - PARASITE_EYES[i + 1], PARASITE_EYES[i + 2], PARASITE_EYES[i + 2] * 0.8); raise(abs(e) - 0.02, 0.02, 0); raise(e, 0.03, 5); }
    }
  }
};

model('bcab92c', 'P.Craft Studio', 'Limited Raffle - Parasite', 'body boil lips fang spine eye tooth horn tip sac stripe gash lip slot', {
  boil: 'body', lips: 'boil', fang: 'tooth', tip: 'horn', stripe: 'sac', lip: 'gash',
}, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.4) return n - 1.15;
  begin();
  add(wedge(x, y, z, 0.95, 0.2, 1.12, 0.3, 0.16), 0);
  if (dist() > 1.05) return dist() - 0.87;
  // The neck of the head runs back over the key; the sac bulges out at the lower left.
  melt(limb(x, v, n, 0.38, 0.95, 0.06, 0.38, 0.3, 0.42, 0.36, 0.42), 0.08, 0);
  melt(egg(x - 0.72, v + 0.62, n - 0.22, 0.42, 0.42, 0.34), 0.08, 0);
  if (pcraftNear(max(x - 0.1, v + 0.0, -n))) {
    add(egg(x + 0.47, v + 0.5, n - 0.3, 0.52, 0.48, 0.42), 9);
    if (dist() < 0.07 && material() === 9) {
      const w = v * 34 + 2.2 * sin(x * 5 + 1) + 2.5 * noise(x * 3, v * 3, 1, 5);
      swell(0.035 * sin(w));
      if (sin(w) > 0 && noise(x * 4.5, v * 6, 2, 11) > 0.44) paint(-1, 10);
    }
  }
  // Boil with its round mouth.
  if (pcraftNear(max(x + 0.02, 0.02 - v))) {
    add(ball(x + 0.52, v - 0.52, n - 0.32, 0.43), 1);
    if (dist() < 0.06) swell(0.03 * noise(x * 7, v * 7, n * 7, 3));
    if (n > 0.4) {
      const p = x + 0.52, q = v - 0.5, r = hypot(p, q);
      melt(hypot(hypot(p, q) - 0.17, n - 0.72) - 0.05, 0.04, 2);
      carve(egg(p, q, n - 0.8, 0.14, 0.14, 0.2), 0.02, 13);
      if (r < 0.3) { const t = atan2(p, q), k = clamp(round(t / 0.42), -3, 3); add(limb(p, q, n, 0.15 * sin(k * 0.42), 0.15 * cos(k * 0.42), 0.76, 0.07 * sin(k * 0.42), 0.07 * cos(k * 0.42), 0.78, 0.045, 0.03), 3); }
      melt(limb(x, v, n, -0.66, 0.2, 0.6, -0.4, 0.26, 0.62, 0.05, 0.05), 0.04, 2);
    }
  }
  if (n > 0) {
    pcraftZoom(1.08);
    parasiteHead((x - 0.36) / 1.2 + 0.36, (v - 0.02) / 1.2, n / 1.08);
    pcraftZoom(1 / 1.08);
    // Beads down the back of the neck, the last one the largest.
    if (pcraftNear(max(abs(x - 0.37) - 0.14, 0.3 - v))) {
      const e = every(v - 0.8, 4, 0.13);
      raise(disc(x - 0.37, e, 0.075, 0.075), 0.06, 4);
      raise(min(disc(x - 0.37, v - 0.5, 0.115, 0.1), disc(x - 0.37, v - 0.58, 0.075, 0.1)), 0.08, 4);
    }
    // Horns.
    if (pcraftNear(max(abs(v + 0.08) - 0.4, 0.5 - n))) {
      add(tube(x, v, n, [-0.1, 0.0, 0.8, 0.11, -0.38, 0.03, 0.92, 0.1]), 7);
      add(limb(x, v, n, -0.38, 0.03, 0.92, -0.74, 0.04, 0.98, 0.1, 0.02), 8);
      add(tube(x, v, n, [0.8, -0.04, 0.66, 0.13, 1.0, -0.14, 0.74, 0.11]), 7);
      add(limb(x, v, n, 1.0, -0.14, 0.74, 1.16, -0.38, 0.86, 0.11, 0.02), 8);
    }
  }
  // The torn mouth on the right.
  if (pcraftNear(max(0.25 - x, v + 0.25))) {
    let d = 9; for (let i = 2; i < 8; i += 2) d = min(d, line(x, v, PARASITE_GASH[i - 2], PARASITE_GASH[i - 1], PARASITE_GASH[i], PARASITE_GASH[i + 1], 0));
    raise(d - 0.13, 0.03, 12, 0.06);
    sink(d - 0.075, 0.09, 11, 0.03);
    if (d < 0.2) for (let i = 0; i < 10; i += 2) raise(disc(x - PARASITE_GRIN[i], v - PARASITE_GRIN[i + 1], 0.04, 0.04), 0.05, 6);
  }
  if (dist() < 0.05 && material() === 0) swell(0.05 * noise(x * 6, y * 6, z * 6, 9) + 0.02 * noise(x * 14, y * 14, z * 14, 4) - 0.02);
  return max(dist(), -z);
}, { name: 'Limited Raffle: Parasite', step: 0.75, defaults: { slot: '#17141a' } });

// --- P.Craft Studio: A4_Limited Raffle: Lancelot --------------------------------------------------------
// A knight's helmet: a bucket of a visor with keyhole slots, a ridge down its middle and a rim that ends in two horns,
// a tuft on the crown, a band of mail showing below and machinery round the neck.

const LANCELOT_VISOR = [-0.3, 0.18, 0.35, 0.2, 0.72, 0.34, 1.02, 0.55, 1.0, 0.12, 0.88, -0.2, 0.5, -0.48, 0.12, -0.62, -0.3, -0.62];
const LANCELOT_RIM = [0.1, 0.2, 1.0, 0.06, 0.18, 0.32, 0.95, 0.06, 0.24, 0.21, 0.97, 0.075, 0.5, 0.25, 0.86, 0.085, 0.78, 0.39, 0.66, 0.09, 0.98, 0.54, 0.46, 0.09];
const LANCELOT_HORN = [0.98, 0.54, 0.46, 0.1, 1.06, 0.68, 0.46, 0.1, 1.05, 0.92, 0.52, 0.015];
const LANCELOT_TUFT = [-0.24, 0.06, 1.88, 0.2, 0.08, 1.92, -0.1, 0.02, 2.02, 0.08, 0.12, 2.06, 0.02, -0.2, 1.88, -0.2, -0.1, 1.76, 0.2, -0.08, 1.8];

model('42b57bd4', 'P.Craft Studio', 'A4_Limited Raffle - Lancelot', 'body visor slot trim horn ridge crown block neck tuft mail coil knob plug belt hoop', {
  slot: 'body', horn: 'trim', ridge: 'trim', crown: 'visor', block: 'trim', neck: 'body', plug: 'body', belt: 'body', hoop: 'trim', coil: 'visor', knob: 'horn',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.4) return n - 1.2;
  begin();
  add(wedge(x, y, z, 0.92, 0.18, 1.26, 0.46, 0.1), 0);
  if (dist() > 1.1) return dist() - 0.85;
  if (v > 0.1 && z > 0.9) {
    // Plates and blocks on the crown.
    paint(-1, 6);
    raise(poly(ax, v, [0.2, 0.36, 0.5, 0.4, 0.82, 0.62, 0.86, 0.9, 0.62, 1.04, 0.5, 0.8, 0.28, 0.66]), 0.06, 6, 0.04);
    sink(abs(poly(ax, v, [0.32, 0.46, 0.5, 0.5, 0.7, 0.68, 0.72, 0.86, 0.58, 0.86, 0.5, 0.68])) - 0.02, 0.05, 0, 0.02);
    raise(rect((ax - 0.42) * 0.9 - (v - 0.86) * 0.44, (v - 0.86) * 0.9 + (ax - 0.42) * 0.44, 0.14, 0.07, 0.03), 0.1, 7);
    raise(rect((ax - 0.5) * 0.5 + (v - 0.6) * 0.87, (v - 0.6) * 0.5 - (ax - 0.5) * 0.87, 0.05, 0.12, 0.03), 0.09, 7);
    // The tuft in its socket.
    if (pcraftNear(max(ax - 0.4, z - 2.12))) {
      const c = hypot(x, y - 0.08);
      add(smax(c - 0.15, abs(z - 1.42) - 0.24, 0.05), 8);
      add(smax(max(abs(ax - 0.18) - 0.07, abs(y - 0.04) - 0.13), abs(z - 1.4) - 0.18, 0.05), 8);
      add(egg(x, y - 0.04, z - 1.76, 0.26, 0.24, 0.19), 9);
      for (let i = 0; i < 21; i += 3) melt(limb(x, y, z, LANCELOT_TUFT[i] * 0.4, LANCELOT_TUFT[i + 1] * 0.4 + 0.04, 1.74, 1.25 * LANCELOT_TUFT[i], 1.25 * LANCELOT_TUFT[i + 1], LANCELOT_TUFT[i + 2] + 0.04, 0.13, 0.025), 0.03, 9);
    }
  }
  if (n > -0.35) {
    // Visor.
    const f = 0.97 + 0.33 * v - 0.56 * ax ** 1.5, d = poly(ax, v, LANCELOT_VISOR);
    if (d < 0.25) {
      add(smax(d + 0.02, max((n - f + 0.1) * 0.8, 0.1 - n), 0.03), 2);
      add(smax(d - 0.02, abs(n - f) * 0.8 - 0.055, 0.04), 1);
      if (n > f - 0.12) {
        let s = 9;
        for (let i = 0; i < 3; i++) { const a = 0.31 + 0.23 * i, t = 0.04 + 0.26 * a * a; s = min(s, line(ax, v, a, t - 0.04, a - 0.02, -0.42 + 0.42 * (a - 0.25), 0.042), hypot(ax - a, v - t) - 0.075); }
        carve(max(s, f - 0.075 - n), 0.02, 2);
      }
      add(smax(rect(x, v + 0.2, 0.12, 0.46, 0.03), abs(n - f - 0.05) * 0.85 - 0.09, 0.04), 5);
    } else add(d - 0.15, 1);
    add(smax(rect(x, v - 0.28, 0.11, 0.06, 0.03), abs(n - 0.98) - 0.14, 0.04), 5);
    if (pcraftNear(max(0.05 - v, 0.3 - n))) { add(tube(ax, v, n, LANCELOT_RIM), 3); add(tube(ax, v, n, LANCELOT_HORN), 4); }
    if (pcraftNear(max(v + 0.1, -n))) {
      // Mail, then the belt and the coils at the jaw.
      add(egg(x, v + 0.6, n - 0.22, 0.84, 0.36, 0.5), 10);
      if (dist() < 0.06 && material() === 10) { const w = (v - 0.32 * x * x) * 8, j = floor(w), u = x * 6.5 + 0.5 * (j & 1), p = u - floor(u) - 0.5, q = w - j - 0.5; swell(0.06 * max(0, 1 - 3.4 * (p * p + q * q)) - 0.02); }
      add(tube(ax, v, n, [0, -0.99, 0.42, 0.085, 0.36, -0.94, 0.4, 0.085, 0.52, -0.84, 0.44, 0.1]), 14);
      add(smax(poly(ax, v, [-0.3, -0.86, 0.17, -0.88, 0.1, -1.08, -0.3, -1.1]), abs(n - 0.46) - 0.09, 0.03), 11);
      add(limb(ax, v, n, 0.44, -0.86, 0.48, 0.5, -1.0, 0.44, 0.1, 0.06), 11);
      for (let i = 0; i < 3; i++) { const a = 0.6 + 0.125 * i, b = -0.76 + 0.115 * i; add(limb(ax, v, n, a - 0.05, b + 0.08, 0.54 - 0.11 * i, a + 0.04, b - 0.07, 0.52 - 0.11 * i, 0.075), 11); }
      add(tube(ax, v, n, [0.68, -0.9, 0.3, 0.07, 0.86, -0.7, 0.18, 0.07, 0.96, -0.5, 0.08, 0.06]), 14);
      // Ring and rod at the lower corners.
      const r = hypot((ax - 0.84) * 0.9, v + 0.96);
      add(hypot(r - 0.14, n - 0.26) - 0.04, 15);
      add(limb(ax, v, n, 0.82, -0.94, 0.24, 0.88, -1.06, 0.3, 0.075, 0.075), 0);
    }
  }
  // Pipes and round knobs on the cheeks.
  if (pcraftNear(0.8 - ax)) {
    add(tube(ax, y, z, [0.96, -0.1, 1.1, 0.07, 1.02, -0.3, 0.8, 0.07, 1.03, -0.22, 0.42, 0.07, 1.0, 0.3, 0.3, 0.07]), 15);
    add(tube(ax, y, z, [0.94, 0.5, 1.05, 0.08, 1.02, 0.35, 0.7, 0.08, 1.03, 0.55, 0.36, 0.08]), 6);
    const r = hypot(y + 0.42, z - 0.66);
    add(smax(r - 0.16, abs(ax - 1.0) - 0.11, 0.04), 12);
    add(smax(r - 0.095, abs(ax - 1.04) - 0.11, 0.03), 13);
  }
  return max(dist(), -z);
}, { name: 'A4_Limited Raffle: Lancelot', step: 0.8 });

// --- P.Craft Studio: Limited Raffle: Mew ----------------------------------------------------------------
// A cat in a padded suit: its face is a flat plate set in the hood, eyes shut tight, headphones over the ears; below sit
// two paws, a knotted cord and the soles of two feet.

const MEW_PLATE = [-0.3, 0.57, 0.31, 0.57, 0.53, 0.78, 0.7, 0.54, 0.66, 0.08, 0.55, -0.1, 0.28, -0.2, 0.05, -0.22, -0.3, -0.22];

/** The hood with its ears, and the plate of the face inside a raised frame. */
const mewHead = (x, v, n) => {
  const ax = abs(x);
  if (pcraftNear(max(-0.38 - v, ax - 0.86))) {
    add(smax(rect(x, v - 0.25, 0.78, 0.51, 0.24), n - 0.6 - 0.1 * (1 - x * x), 0.16), 1);
    melt(smax(poly(ax, v, [0.24, 0.66, 0.55, 1.0, 0.8, 0.62, 0.7, 0.4, 0.3, 0.5]) - 0.02, abs(n - 0.42) - 0.24, 0.1), 0.06, 1);
    raise(max(abs(x) * 0.8 + abs(v - 0.93) * 1.6 - 0.24, v - 1.1), 0.05, 21);
    const d = poly(ax, v, MEW_PLATE), f = 0.74 - 0.05 * x * x;
    if (n > 0.4) {
      add(smax(d - 0.01, abs(n - f + 0.1) - 0.1, 0.03), 2);
      add(smax(abs(d) - 0.03, abs(n - f + 0.06) - 0.1, 0.03), v > 0.56 && ax > 0.28 ? 4 : 3);
      if (d < 0) {
        // Shut eyes, nose, two round lips.
        const e = min(line(ax, v, 0.19, 0.17, 0.29, 0.27, 0), line(ax, v, 0.29, 0.27, 0.42, 0.3, 0));
        raise(e - 0.07, 0.03, 5, 0.05);
        sink(e - 0.02, 0.05, 5, 0.03);
        add(egg(ax - 0.085, v - 0.0, n - f, 0.1, 0.078, 0.09), 7);
        add(egg(x, v + 0.09, n - f, 0.055, 0.05, 0.06), 8);
        add(egg(x, v - 0.09, n - f - 0.05, 0.075, 0.06, 0.07), 6);
      }
    }
  }
};

model('cc9c47fe', 'P.Craft Studio', 'Limited Raffle - Mew', 'body hood face frame trim eye nose muzzle lip cup cap sleeve ball paw foot pad toe knot sash tuft chest gem knob', {
  hood: 'body', frame: 'face', trim: 'frame', lip: 'muzzle', cap: 'cup', ball: 'sleeve', toe: 'pad', sash: 'knot', tuft: 'body', chest: 'body', gem: 'chest', knob: 'foot', paw: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 0.95;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.12, 0.12, 0.14), 0);
  if (dist() > 1.1) return dist() - 0.95;
  // Pleats down the flanks, pointed corners behind the hood.
  if (dist() < 0.06 && z < 0.95) swell(0.03 * sin(z * 26));
  add(limb(ax, v, n, 0.76, 0.7, 0.02, 0.92, 0.95, -0.02, 0.24, 0.1), 0);
  if (pcraftNear(max(0.72 - ax, abs(v - 0.3) - 0.3))) {
    // Headphones.
    const r = hypot(v - 0.3, n - 0.2);
    add(smax(r - 0.27, abs(ax - 0.88) - 0.09, 0.05), 9);
    add(smax(r - 0.21, abs(ax - 1.0) - 0.1, 0.04), 10);
  }
  if (n > -0.1) {
    pcraftZoom(1.08);
    mewHead(x / 1.13, (v - 0.02) / 1.13 + 0.02, n / 1.08);
    pcraftZoom(1 / 1.08);
    if (pcraftNear(max(v + 0.0, ax - 1.2))) {
      // Sleeves, paws, chest.
      add(egg(x, v + 0.55, n - 0.12, 0.72, 0.5, 0.38), 0);
      add(tube(ax, v, n, [0.8, -0.02, 0.42, 0.075, 0.68, -0.18, 0.48, 0.08]), 11);
      add(tube(ax, v, n, [0.86, -0.12, 0.2, 0.09, 0.98, -0.26, 0.2, 0.08]), 11);
      add(egg(ax - 1.0, v + 0.35, n - 0.2, 0.12, 0.13, 0.13), 12);
      add(egg(ax - 0.98, v + 0.54, n - 0.16, 0.11, 0.09, 0.11), 22);
      add(egg(ax - 0.48, v + 0.4, n - 0.64, 0.25, 0.17, 0.19), 13);
      if (dist() < 0.05 && material() === 13) swell(-0.03 * smooth(0.025, 0.005, min(abs(ax - 0.41), abs(ax - 0.55))));
      add(smax(poly(ax, v, [-0.3, -0.3, 0.1, -0.3, 0.16, -0.4, 0.1, -0.5, -0.3, -0.5]), abs(n - 0.46) - 0.1, 0.04), 20);
      // Knot and cord.
      add(egg(ax - 0.065, every(v + 0.6, 3, 0.1) + 0.2 * (ax - 0.065), n - 0.6, 0.08, 0.062, 0.1), 17);
      add(tube(ax, v, n, [0.14, -0.58, 0.56, 0.055, 0.25, -0.64, 0.58, 0.075, 0.35, -0.75, 0.54, 0.055]), 18);
      add(egg(ax - 0.24, v + 0.5, n - 0.5, 0.13, 0.095, 0.1) - 0.02 * sin(ax * 50) * sin(v * 50), 19);
      add(egg(x, v + 0.88, n - 0.42, 0.17, 0.06, 0.1), 21);
      add(tube(ax, v, n, [0, -0.99, 0.36, 0.06, 0.4, -0.97, 0.3, 0.06]), 0);
      // Soles with one large pad and three toes.
      const p = ax - 0.6, q = v + 0.8;
      add(egg(p, q, n - 0.44, 0.28, 0.28, 0.18), 14);
      if (n > 0.4) {
        raise(disc(p + 0.08, q + 0.05, 0.135, 0.145), 0.035, 15);
        raise(min(disc(p + 0.02, q - 0.18, 0.075, 0.07), disc(p - 0.15, q - 0.07, 0.07, 0.075), disc(p - 0.15, q + 0.1, 0.07, 0.07)), 0.035, 16);
      }
      add(egg(ax - 0.92, v + 1.0, n - 0.16, 0.13, 0.07, 0.1), 22);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Mew', step: 0.8 });

// --- P.Craft Studio: Limited Raffle: Astro Sculli -------------------------------------------------------
// A dead astronaut: a skull with a swept-up crest and two horns looks out of a round helmet that is covered in rails, plates and
// round fittings; a row of square teeth with a fang at each end closes the opening below it.

const ASTRO_JAW = [0, -0.68, 0.8, 0.1, 0.24, -0.63, 0.77, 0.1, 0.44, -0.49, 0.67, 0.095, 0.53, -0.32, 0.58, 0.07];
const ASTRO_COLLAR = [0, -0.83, 0.72, 0.08, 0.3, -0.77, 0.68, 0.08, 0.55, -0.6, 0.56, 0.08, 0.68, -0.38, 0.44, 0.07];
const ASTRO_HORN = [0.45, 0.13, 0.72, 0.12, 0.54, 0.2, 0.88, 0.115, 0.62, 0.36, 0.98, 0.085, 0.61, 0.6, 1.02, 0.02];

/** The opening of the helmet, the skull that fills it, and the row of teeth in the collar. */
const astroSkull = (x, v, n) => {
  const ax = abs(x);
  if (pcraftNear(max(v - 0.5, -0.95 - v, ax - 0.86, 0.16 - n))) {
    const o = disc(x, v + 0.12, 0.57, 0.56);
    carve(smax(o, 0.36 - n, 0.06), 0.05, 0);
    add(smax(hypot(o - 0.03, n - 0.72 + 0.42 * x * x) - 0.07, -0.1 - v, 0.04), 10);
    add(egg(x, v + 0.18, n - 0.4, 0.51, 0.47, 0.46), 14);
    if (n > 0.35) {
      melt(limb(ax, v, n, 0.05, -0.02, 0.84, 0.42, 0.06, 0.7, 0.05, 0.07), 0.05, 14);
      melt(egg(ax - 0.36, v + 0.33, n - 0.68, 0.12, 0.08, 0.1), 0.05, 14);
      const a = (ax - 0.25) * 0.96 + (v + 0.15) * 0.28, b = (v + 0.15) * 0.96 - (ax - 0.25) * 0.28;
      carve(egg(a, b, n - 0.9, 0.165, 0.115, 0.18), 0.02, 15);
      add(egg(a, b, n - 0.76, 0.115, 0.075, 0.08), 16);
      carve(max(poly(ax, v, [-0.1, -0.25, 0.005, -0.25, 0.035, -0.3, 0.06, -0.37, 0.02, -0.39, -0.1, -0.38]) - 0.01, 0.72 - n), 0.015, 15);
      add(egg(every(x, 6, 0.1), v + 0.52 - 0.35 * x * x, n - 0.76 + 0.5 * x * x, 0.053, 0.075, 0.06), 17);
      // Crest: a shell of combed hair standing over the brow.
      add(egg(x, v - 0.17, n - 0.74, 0.29, 0.24, 0.22), 11);
      if (dist() < 0.05 && material() === 11) swell(-0.025 * smooth(0.6, 1, abs(sin(13 * x / (0.7 + 0.9 * (v + 0.05))))));
      add(tube(ax, v, n, [0.2, 0.03, 0.88, 0.06, 0.32, 0.05, 0.82, 0.075, 0.42, 0.09, 0.74, 0.07]), 13);
    }
    add(tube(ax, v, n, ASTRO_HORN), 12);
    // Square teeth in the collar, a fang at either end, plates below.
    add(tube(ax, v, n, ASTRO_COLLAR), 20);
    add(tube(ax, v, n, ASTRO_JAW), 18);
    if (dist() < 0.05 && material() === 18) swell(-0.035 * smooth(0.026, 0.006, abs(abs(every(x, 9, 0.108)) - 0.054)));
    add(limb(ax, v, n, 0.45, -0.46, 0.72, 0.43, -0.27, 0.82, 0.095, 0.015), 19);
    if (v < -0.6) raise(min(rect(x, v + 0.8, 0.2, 0.05, 0.02), rect(x, v + 0.9, 0.1, 0.09, 0.02)), 0.05, 21);
  }
};

model('d1f8757e', 'P.Craft Studio', 'Limited Raffle - Astro Sculli', 'body rail plate blob stud cap knob face gem band ring crest horn cuff skull socket eye teeth jaw fang collar tee strap joint', {
  rail: 'body', plate: 'rail', blob: 'plate', stud: 'plate', cap: 'stud', knob: 'rail', face: 'knob', band: 'gem', ring: 'rail', cuff: 'horn', teeth: 'skull', fang: 'horn', collar: 'jaw', tee: 'collar', strap: 'plate', joint: 'blob',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v - 0.05;
  const dome = hypot(x, w, n) - 0.98, out = max(ax - 1.1, abs(y) - 1.12, z - 1.98);
  if (out > 0.15) return out;
  begin();
  // Shoulders under the helmet, with the hoses that run over them.
  add(smax(box(x, y, z, 0.94, 0.94, 0.32, 0.26), hypot(x * 0.74, y * 0.74, z * 0.9) - 0.9, 0.1), 0);
  if (pcraftNear(max(v + 0.3, 0.3 - ax))) {
    add(tube(ax, v, n, [0.98, -0.2, -0.2, 0.085, 0.94, -0.52, -0.02, 0.095, 0.72, -0.78, 0.22, 0.095]), 22);
    add(ball(ax - 0.68, v + 0.86, n - 0.32, 0.15), 23);
    add(tube(ax, v, n, [0.3, -1.06, 0.4, 0.09, 0.5, -1.0, 0.36, 0.09]), 21);
  }
  if (!pcraftNear(dome - 0.5)) return max(dist(), -z);
  add(dome, 0);
  if (dist() < 0.12 && material() === 0) {
    // Rails run back over the dome; plates, blobs and round fittings sit between them.
    const a = atan2(ax, w + 0.95), r = hypot(ax, w + 0.95);
    if (v > -0.35) {
      raise((abs(a - 0.62) - 0.05) * r, 0.03, 1);
      raise(max((abs(a - 0.5) - 0.05) * r, abs(r - 1.2) - 0.1), 0.045, 2, 0.05);
      raise(max((abs(a - 0.76) - 0.045) * r, abs(r - 1.2) - 0.16), 0.045, 2, 0.05);
      if (n > 0) raise(disc(ax - 0.74, v - 0.36, 0.1, 0.07), 0.07, 3, 0.05);
    }
    if (n > 0 && v > 0.3) for (let i = 0; i < 3; i++) { const q = hypot(ax - 0.41 - 0.115 * i, v - 0.8 + 0.12 * i); raise(q - 0.078, 0.08, 4); if (q < 0.1) raise(q - 0.036, 0.035, 5); }
  }
  if (pcraftNear(max(0.6 - ax, abs(v - 0.04) - 0.3))) {
    const p = (ax - 0.84) * 0.82 + (n - 0.42) * 0.57, q = hypot((n - 0.42) * 0.82 - (ax - 0.84) * 0.57, v - 0.05);
    add(smax(q - 0.16, abs(p) - 0.1, 0.04), 6);
    add(smax(abs(q - 0.065) - 0.035, abs(p - 0.05) - 0.09, 0.02), 7);
  }
  // Plate with a set stone on top of the helmet, running down to the ring round the opening.
  if (pcraftNear(max(ax - 0.42, 0.4 - v))) {
    raise(poly(ax, v, [-0.3, 0.52, 0.16, 0.53, 0.27, 0.64, 0.34, 0.94, -0.3, 1.02]) - 0.01, 0.1, 9, 0.05);
    raise(rect(x, v - 0.83, 0.15, 0.16, 0.04), 0.07, 8, 0.05);
    raise(disc(x, v - 0.58, 0.07, 0.055), 0.05, 8);
  }
  pcraftZoom(1.1);
  astroSkull(x / 1.16, (v + 0.1) / 1.16 - 0.08, n / 1.1);
  pcraftZoom(1 / 1.1);
  return max(dist(), -z);
}, { name: 'Limited Raffle: Astro Sculli', step: 0.6, defaults: { socket: '#1b191d' } });

// --- P.Craft Studio: Unlimited Store: Lionel ------------------------------------------------------------
// A lion with a head of thick dreadlocks tied back over a ribbed band: heavy muzzle, a round filter in one cheek, rings in
// one ear, a wire hoop standing over the hair, and braids, little skulls and more mane below.

const LIONEL_LOCKS = [
  [0.05, 0.5, 0.6, 0.07, 0.1, 0.76, 0.64, 0.115, 0.13, 1.0, 0.44, 0.11],
  [0.12, 0.49, 0.62, 0.07, 0.34, 0.74, 0.62, 0.115, 0.45, 0.95, 0.4, 0.11],
  [0.18, 0.47, 0.66, 0.07, 0.52, 0.62, 0.62, 0.12, 0.72, 0.78, 0.38, 0.115],
  [0.24, 0.44, 0.7, 0.07, 0.56, 0.45, 0.66, 0.12, 0.82, 0.5, 0.4, 0.115],
];
const LIONEL_DROOP = [0.3, 0.38, 0.74, 0.08, 0.54, 0.29, 0.72, 0.11, 0.68, 0.08, 0.6, 0.105, 0.67, -0.14, 0.52, 0.085];
const LIONEL_TUCK = [0.3, 0.38, 0.74, 0.08, 0.52, 0.3, 0.7, 0.11, 0.72, 0.2, 0.48, 0.1];
const LIONEL_MANE = [0.7, -0.06, 0.44, 0.13, 0.7, -0.32, 0.5, 0.15, 0.5, -0.58, 0.54, 0.15, 0.22, -0.8, 0.5, 0.11];
const LIONEL_BRAID = [1.0, -0.26, 0.12, 0.12, 0.9, -0.48, 0.3, 0.14, 0.68, -0.6, 0.44, 0.13, 0.46, -0.7, 0.5, 0.1];

/** Like tube(), and remembers how far along the nearest point lies: 0 at the root, 1 at the tip. */
let lionelAlong = 0;
const lionelLock = (x, v, n, p) => {
  let d = 9; const m = p.length / 4 - 1;
  for (let i = 0; i < m; i++) {
    const j = 4 * i, dx = p[j + 4] - p[j], dy = p[j + 5] - p[j + 1], dz = p[j + 6] - p[j + 2], a = x - p[j], b = v - p[j + 1], c = n - p[j + 2];
    const t = clamp((a * dx + b * dy + c * dz) / (dx * dx + dy * dy + dz * dz)), e = hypot(a - dx * t, b - dy * t, c - dz * t) - lerp(p[j + 3], p[j + 7], t);
    if (e < d) { d = e; lionelAlong = (i + t) / m; }
  }
  return d;
};

/** Ears and face. */
const lionelFace = (x, v, n) => {
  const ax = abs(x), p = x + 0.07, ap = abs(p);
  if (pcraftNear(max(-0.8 - v, v - 0.36, 0.1 - n))) {
    // Ears, rings in one of them.
    const e = x > 0 ? 0.56 : 0.74, a = (ax - e) * 0.9 + (v - 0.06) * 0.44, b = (v - 0.06) * 0.9 - (ax - e) * 0.44;
    if (ax > 0.3) { add(egg(a, b, n - 0.54, 0.2, 0.125, 0.1), 16); carve(egg(a - 0.01, b, n - 0.66, 0.12, 0.065, 0.09), 0.03, 16); }
    if (x > 0.3) { add(limb(x, v, n, 0.46, -0.1, 0.62, 0.52, -0.21, 0.66, 0.04, 0.04), 17); add(limb(x, v, n, 0.6, -0.06, 0.6, 0.69, -0.17, 0.62, 0.05, 0.05), 17); }
    // The face: wide bridge, hooded eyes, a muzzle that hangs down at the corners.
    add(egg(p, v + 0.03, n - 0.3, 0.52, 0.4, 0.42), 8);
    if (n > 0.4) {
      melt(limb(p, v, n, 0, 0.16, 0.72, 0, -0.1, 0.92, 0.085, 0.115), 0.08, 8);
      melt(limb(ap, v, n, 0.1, 0.12, 0.76, 0.44, 0.2, 0.58, 0.07, 0.06), 0.06, 8);
      melt(egg(ap - 0.36, v + 0.14, n - 0.6, 0.14, 0.09, 0.12), 0.06, 8);
      const s = (ap - 0.275) * 0.97 + (v - 0.02) * 0.24, t = (v - 0.02) * 0.97 - (ap - 0.275) * 0.24;
      melt(egg(s, t, n - 0.66, 0.175, 0.115, 0.08), 0.03, 10);
      carve(egg(s, t, n - 0.78, 0.125, 0.07, 0.1), 0.02, 11);
      add(egg(s, t, n - 0.69, 0.11, 0.06, 0.05), 11);
      if (n > 0.6) paint(max(disc(s + 0.005, t, 0.07, 0.05), 0.71 - n), 12);
      add(egg(p, v + 0.55, n - 0.58, 0.215, 0.2, 0.2), 15);
      if (dist() < 0.05 && material() === 15) swell(-0.035 * smooth(0.03, 0.005, abs(p)));
      add(tube(ap, v, n, [0.09, -0.2, 0.8, 0.12, 0.2, -0.27, 0.74, 0.12, 0.25, -0.44, 0.66, 0.05]), 9);
      melt(egg(p, v + 0.26, n - 0.74, 0.18, 0.14, 0.17), 0.06, 9);
      sink(max(abs(p) - 0.012, v + 0.2), 0.04, 9);
      melt(egg(p, v + 0.14, n - 0.92, 0.12, 0.055, 0.07), 0.04, 8);
    }
    // Filter in the cheek.
    if (x < 0) { const a = (x + 0.42) * 0.93 + (n - 0.76) * 0.37, h = (n - 0.76) * 0.93 - (x + 0.42) * 0.37, r = hypot(a, v + 0.3); add(smax(r - 0.145, abs(h + 0.06) - 0.13, 0.04), 14); add(smax(r - 0.105, abs(h - 0.05) - 0.12, 0.04), 13); }
  }
};

model('ef995c8a', 'P.Craft Studio', 'Unlimited Store - Lionel', 'body fur lock cuff tip end band hoop face muzzle rim eye pupil knob plug beard ear ring braid mini shank base bit', {
  fur: 'body', lock: 'body', cuff: 'lock', tip: 'lock', end: 'tip', rim: 'body', muzzle: 'face', plug: 'body', ear: 'face', ring: 'band', braid: 'fur', mini: 'braid', shank: 'braid', base: 'fur', bit: 'face', beard: 'braid', eye: 'rim',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.3) return n - 1.08;
  begin();
  add(wedge(x, y, z, 0.94, 0.34, 1.18, 0.16, 0.24), 0);
  if (dist() > 1.2) return dist() - 1.02;
  // Woolly mane round the outside.
  if (dist() < 0.12 && (ax > 0.8 || v > 0.8 || v < -0.8)) { const u = (abs(x) > abs(y) ? y : x) * 4.6, r = z * 4.6, j = floor(r), q = u + 0.5 * (j & 1), a = q - floor(q) - 0.5, b = r - j - 0.5; swell(0.11 * max(0, 1 - 3 * (a * a + b * b)) - 0.01); paint(-1, 1); }
  if (n > -0.3) {
    add(egg(x, v - 0.4, n - 0.08, 0.84, 0.62, 0.42), 0);
    // The hoop.
    if (pcraftNear(max(0.26 - n, n - 0.42, 0.62 - max(ax, v * 0.8)))) add(tube(ax, v, n, [0.92, -0.32, 0.36, 0.055, 0.98, 0.1, 0.36, 0.055, 0.96, 0.56, 0.34, 0.055, 0.78, 0.92, 0.32, 0.055, 0.42, 1.09, 0.32, 0.055, 0, 1.13, 0.32, 0.055]), 7);
    // Locks combed back from the band, ribbed all along.
    if (pcraftNear(max(-0.3 - v, 0.1 - n))) {
      let d = 9, t = 0, k = 0;
      if (v > 0.3) for (let i = 0; i < 4; i++) { const e = lionelLock(ax, v, n, LIONEL_LOCKS[i]); if (e < d) { d = e; t = lionelAlong; k = i; } }
      if (ax > 0.1 && v < 0.75) { const e = lionelLock(ax, v, n, x < 0 ? LIONEL_DROOP : LIONEL_TUCK); if (e < d) { d = e; t = lionelAlong; k = 5; } }
      const odd = (k + (x > 0 ? 1 : 0)) & 1;
      add(d - 0.012 * smooth(0.3, 0.5, t) * sin(t * 42), t > 0.8 ? (odd ? 4 : 5) : t > 0.44 && t < 0.62 ? 3 : 2);
      // Band, with the hair pulled flat under it.
      add(egg(x, v - 0.32, n - 0.5, 0.42, 0.14, 0.24) + 0.012 * sin(x * 44), 2);
      add(tube(ax, v, n, [0, 0.42, 0.78, 0.062, 0.18, 0.4, 0.76, 0.062, 0.36, 0.34, 0.68, 0.05]) - 0.01 * sin(x * 58), 6);
    }
    // Mane at the cheeks, chunky braids across it, and what hangs below them.
    if (pcraftNear(max(v - 0.15, -0.1 - n))) {
      add(tube(ax, v, n, LIONEL_MANE) - 0.025 * sin((v - 0.8 * ax) * 21), 2);
      add(tube(ax, v, n, LIONEL_BRAID) - 0.022 * sin((v + 1.3 * ax) * 21), 18);
      if (v < -0.4) {
        add(egg(ax - 0.78, v + 0.8, n - 0.3, 0.15, 0.17, 0.17), 19);
        if (n > 0.36) carve(ball(abs(ax - 0.77) - 0.06, v + 0.79, n - 0.47, 0.042), 0.01, 0);
        add(limb(ax, v, n, 0.5, -0.76, 0.48, 0.52, -0.96, 0.4, 0.095, 0.085), 20);
        add(egg(ax - 0.68, v + 1.0, n - 0.24, 0.24, 0.12, 0.2), 21);
        add(egg(x + 0.04, v + 0.9, n - 0.4, 0.15, 0.06, 0.12), 22);
      }
    }
    pcraftZoom(1.12);
    lionelFace(x / 1.18, (v + 0.02) / 1.18, n / 1.12);
    pcraftZoom(1 / 1.12);
  }
  return max(dist(), -z);
}, { name: 'Unlimited Store: Lionel', step: 0.75 });

// --- P.Craft Studio: Unlimited Store: Astro Doge --------------------------------------------------------
// A plump dog's face in the open front of a space suit: a dark hood with a peak and a carrying bar, two hoops round it, fluffy
// ruffs on the cheeks and a round filter below each of them.

const ASTRODOGE_PEAK = [-0.3, 0.02, 0, 0.3, 0.12, 0.41, 0.26, 0.46, 0.34, 0.6, 0.46, 0.74, 0.5, 0.95, -0.3, 1.0];
const ASTRODOGE_EAR = [0.4, 0.5, 0.44, 0.6, 0.6, 0.68, 0.76, 0.7, 0.83, 0.58, 0.8, 0.24, 0.56, 0.34];

model('678eb55b', 'P.Craft Studio', 'Unlimited Store - Astro Doge', 'body hoop inner bar patch face ear flap eye nose muzzle chin ruff spot rim filter vent buckle corner plug', {
  inner: 'hoop', bar: 'hoop', patch: 'hoop', ear: 'face', muzzle: 'face', chin: 'ruff', nose: 'eye', rim: 'body', vent: 'body', buckle: 'body', corner: 'body', plug: 'patch', flap: 'ruff',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.3) return n - 1.1;
  begin();
  add(wedge(x, y, z, 0.95, 0.36, 1.16, 0.1, 0.24), 0);
  if (dist() > 1.1) return dist() - 0.93;
  if (n > -0.4) {
    // Two hoops, one inside the other, with a dark gap between them.
    add(egg(x, v - 0.2, n + 0.02, 0.92, 0.84, 0.4), 0);
    add(tube(ax, v, n, [0.96, -0.6, -0.06, 0.09, 1.03, 0.0, 0.0, 0.1, 0.99, 0.5, 0.02, 0.1, 0.78, 0.86, 0.04, 0.1, 0.42, 1.06, 0.06, 0.1, 0, 1.11, 0.06, 0.1]), 1);
    add(tube(ax, v, n, [0.9, -0.36, 0.2, 0.05, 0.93, 0.1, 0.24, 0.07, 0.87, 0.5, 0.24, 0.08, 0.68, 0.79, 0.24, 0.08, 0.4, 0.95, 0.24, 0.06]), 2);
    if (pcraftNear(max(0.75 - ax, abs(v) - 0.4))) { add(egg(ax - 0.93, v - 0.0, n - 0.28, 0.08, 0.13, 0.12), 19); add(egg(ax - 0.9, v + 0.26, n - 0.3, 0.09, 0.12, 0.12), 4); }
    // Head, ears.
    if (pcraftNear(max(-0.95 - v, v - 0.72, -n))) {
      add(egg(x, v - 0.04, n - 0.26, 0.8, 0.56, 0.5), 5);
      const e = poly(ax, v, ASTRODOGE_EAR), h = n - 0.46 + 0.3 * (ax - 0.6);
      melt(smax(e - 0.03, abs(h) - 0.15, 0.1), 0.05, e < 0.05 && n > 0.3 && v > 0.27 ? 6 : 5);
      carve(smax(e + 0.085, 0.02 - h, 0.04), 0.04, 7);
      if (n > 0.3) {
        // Round cheeks, a short muzzle, small eyes set wide apart.
        melt(egg(ax - 0.4, v + 0.22, n - 0.56, 0.3, 0.17, 0.2), 0.08, 5);
        melt(limb(ax, v, n, 0.14, 0.08, 0.76, 0.42, 0.18, 0.6, 0.06, 0.06), 0.08, 5);
        raise(disc((ax - 0.44) * 0.97 - (v - 0.0) * 0.24, (v - 0.0) * 0.97 + (ax - 0.44) * 0.24, 0.075, 0.105), 0.04, 8);
        // Fluffy ruffs from the cheeks down to the chin.
        add(tube(ax, v, n, [0.74, -0.18, 0.46, 0.13, 0.62, -0.38, 0.52, 0.19, 0.44, -0.62, 0.52, 0.17, 0.2, -0.76, 0.5, 0.13, 0, -0.79, 0.5, 0.12]), ax < 0.27 ? 11 : 12);
        if (dist() < 0.06 && material() >= 11) swell(0.05 * noise(x * 8, v * 8, n * 8, 4) - 0.02);
        raise(disc(ax - 0.66, v + 0.24, 0.095, 0.1), 0.012, 13);
        melt(egg(x, v + 0.44, n - 0.62, 0.32, 0.23, 0.31), 0.06, 10);
        sink(min(line(ax, v, 0, -0.5, 0, -0.57, 0.012), line(ax, v, 0, -0.57, 0.1, -0.61, 0.014), line(ax, v, 0.1, -0.61, 0.19, -0.56, 0.014)), 0.04, 10, 0.02);
        add(egg(x, v + 0.36, n - 0.92, 0.15, 0.1, 0.085), 9);
      }
    }
    // The hood: a dark peak between the ears, the bar and two flashes on it.
    if (pcraftNear(max(ax - 0.62, 0.2 - v))) {
      add(smax(poly(ax, v, ASTRODOGE_PEAK) - 0.02, abs(n - 0.42 + 0.35 * (v - 0.3)) - 0.24, 0.07), 0);
      raise(abs(poly(ax, v, ASTRODOGE_PEAK) + 0.05) - 0.03, 0.035, 0);
      raise(disc((ax - 0.24) * 0.88 - (v - 0.63) * 0.47, (v - 0.63) * 0.88 + (ax - 0.24) * 0.47, 0.12, 0.055), 0.04, 4);
      add(smax(rect(x, v - 0.87, 0.46, 0.085, 0.08), abs(n - 0.36) - 0.16, 0.05), 0);
      add(smax(rect(x, v - 0.87, 0.4, 0.05, 0.05), abs(n - 0.4) - 0.16, 0.03), 3);
    }
    // Filters, and the fittings of the suit below.
    if (pcraftNear(max(v + 0.2, -0.1 - n))) {
      const a = ax - 0.8, b = v + 0.6, c = n - 0.42, h = 0.56 * a - 0.1 * b + 0.82 * c, r = Math.sqrt(max(0, a * a + b * b + c * c - h * h));
      add(smax(r - 0.225, abs(h + 0.03) - 0.12, 0.05), 14);
      add(smax(r - 0.165, abs(h - 0.04) - 0.1, 0.04), 15);
      if (h > 0.05) sink(abs(r - 0.075) - 0.018, 0.035, 14, 0.02);
      add(tube(ax, v, n, [1.0, -0.62, -0.02, 0.09, 0.97, -0.88, 0.06, 0.09, 0.78, -1.06, 0.2, 0.09]), 18);
      if (v < -0.7) {
        add(tube(ax, v, n, [0, -0.98, 0.34, 0.12, 0.45, -0.94, 0.3, 0.13]), 0);
        add(box(x, every(v + 0.97, 2, 0.125), n - 0.44, 0.13, 0.042, 0.06, 0.03), 16);
        add(limb(ax, v, n, 0.3, -0.92, 0.42, 0.5, -0.98, 0.36, 0.07, 0.085), 17);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Unlimited Store: Astro Doge', step: 0.8 });

// --- P.Craft Studio: Limited Raffle: Meo ----------------------------------------------------------------
// A big cat grinning from ear to ear under a helmet, an animal mask pushed up on its brow; a fist closes round a grip at each
// side, and a long pipe hangs at the corner of its mouth.

const MEO_MASK = [-0.3, 0.56, 0.22, 0.55, 0.3, 0.66, 0.37, 0.86, 0.46, 0.74, 0.56, 0.58, 0.72, 0.57, 0.92, 0.55, 0.84, 0.36, 0.7, 0.2, 0.46, 0.1, 0.28, 0.05, 0.16, 0.12, -0.3, 0.14];
const MEO_BROW = [0.05, -0.27, 0.07, -0.16, 0.16, -0.09, 0.36, -0.02, 0.6, 0.05, 0.48, -0.07, 0.3, -0.18, 0.14, -0.27];
/** The teeth, two rows along the curve of the grin: x, v, radius. */
const MEO_TEETH = [0.075, 0.23, 0.38, 0.51, 0.61, 0.68, 0.73].flatMap((a, i) => { const s = 1.96 * a, l = hypot(1, s), h = 0.09 - 0.006 * i, w = -0.7 + 0.98 * a * a; return [a - (h * s) / l, w + h / l, 0.095 - 0.006 * i, a + (h * s) / l, w - h / l, 0.095 - 0.006 * i]; });

model('dff0dfa8', 'P.Craft Studio', 'Limited Raffle - Meo', 'body dome band mask spot tip snout brim fur brow eye nose muzzle tooth lip tuft fist claw pipe bowl pad strap slot', {
  dome: 'body', brim: 'dome', spot: 'tip', snout: 'band', nose: 'body', lip: 'fur', tuft: 'lip', claw: 'body', bowl: 'pipe', pad: 'band', strap: 'pad', muzzle: 'fur',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.35) return n - 1.15;
  begin();
  add(wedge(x, y, z, 0.95, 0.24, 1.16, 0.0, 0.18), 0);
  if (dist() > 1.25) return dist() - 1.08;
  // A cloak in folds over the back and sides.
  if (dist() < 0.07 && n < 0.3) swell(0.03 * sin((abs(x) > abs(y) ? y : x) * 11 + 1.5 * sin(z * 4)));
  if (n > -0.3) {
    if (pcraftNear(-0.05 - v)) {
      // Helmet with two broad bands.
      add(egg(x, v - 0.42, n - 0.18, 0.78, 0.64, 0.56), 1);
      raise(poly(ax, v, [0.2, 0.4, 0.46, 0.4, 0.66, 1.1, 0.34, 1.1]), 0.055, 2, 0.05);
      // The mask, tipped forward, with ears and hooked corners; spikes behind it.
      if (n > 0.1) {
        const w = v - 0.08, f = 0.93 - 0.36 * (w - 0.1) - 0.42 * ax * ax, d = poly(ax * 0.96, w, MEO_MASK);
        add(limb(ax, v, n, 0.7, 0.46, 0.5, 0.77, 0.72, 0.5, 0.09, 0.02), 5);
        add(limb(ax, v, n, 0.74, 0.3, 0.52, 0.8, 0.1, 0.5, 0.075, 0.02), 5);
        add(egg(x, v - 0.14, n - 0.46, 0.7, 0.14, 0.44), 7);
        if (d < 0.3) add(smax(d - 0.015, (abs(n - f) - 0.085) * 0.75, 0.05), 3); else add(d - 0.2, 3);
        if (n > 0.5) {
          raise(disc((ax - 0.35) * 0.97 + (w - 0.41) * 0.2, (w - 0.41) * 0.97 - (ax - 0.35) * 0.2, 0.13, 0.1), 0.025, 4);
          add(smax(poly(ax, w, [-0.3, 0.19, 0.11, 0.18, 0.18, 0.08, 0.1, 0.0, -0.3, 0.0]) - 0.01, abs(n - 0.95) - 0.09, 0.05), 6);
        }
      }
    }
    // Head.
    if (pcraftNear(max(v - 0.26, ax - 0.9, -1.15 - v, -n))) {
      add(egg(x, v + 0.42, n - 0.26, 0.8, 0.62, 0.48), 8);
      if (dist() < 0.05 && ax > 0.5) swell(0.03 * sin(v * 26 + ax * 8));
      if (n > 0.3) {
        melt(egg(x, v + 0.34, n - 0.64, 0.5, 0.24, 0.24), 0.08, 8);
        const a = (ax - 0.39) * 0.94 + (v + 0.2) * 0.34, b = (v + 0.2) * 0.94 - (ax - 0.39) * 0.34;
        carve(egg(a, b, n - 0.84, 0.21, 0.115, 0.13), 0.02, 22);
        add(egg(a, b, n - 0.74, 0.185, 0.1, 0.1), 10);
        add(smax(poly(ax, v, MEO_BROW) - 0.012, (abs(n - 0.84 + 0.4 * ax * ax) - 0.09) * 0.85, 0.05), 9);
        // Lips of the grin with the teeth between them.
        const g = v + 0.7 - 0.98 * ax * ax;
        carve(max((abs(g) - 0.2) * 0.62, ax - 0.76, 0.5 - 0.5 * ax * ax - n), 0.03, 22);
        if (abs(g) < 0.5) for (let i = 0; i < 42; i += 3) add(egg(ax - MEO_TEETH[i], v - MEO_TEETH[i + 1], n - 0.71 + 0.54 * MEO_TEETH[i] ** 2, MEO_TEETH[i + 2], MEO_TEETH[i + 2], 0.13), 13);
        add(egg(ax - 0.17, v + 0.49, n - 0.82, 0.22, 0.12, 0.17), 12);
        melt(tube(ax, v, n, [0.3, -0.42, 0.7, 0.09, 0.52, -0.28, 0.58, 0.08, 0.68, -0.08, 0.44, 0.06]), 0.05, 12);
        add(egg(ax - 0.08, v + 0.37, n - 1.0, 0.145, 0.09, 0.09), 11);
        melt(egg(x, v + 0.46, n - 1.0, 0.09, 0.09, 0.08), 0.04, 11);
      }
      add(tube(ax, v, n, [0, -0.98, 0.56, 0.095, 0.3, -0.89, 0.54, 0.095, 0.55, -0.66, 0.46, 0.09, 0.74, -0.32, 0.36, 0.08]), 14);
      add(egg(x, v + 1.07, n - 0.44, 0.24, 0.1, 0.14) - 0.015 * sin(x * 50), 15);
    }
    // Straps at the temples, fists round their grips, the pipe.
    if (pcraftNear(0.4 - ax)) {
      add(tube(ax, v, n, [0.84, 0.44, 0.24, 0.09, 0.94, 0.18, 0.3, 0.105, 0.88, -0.1, 0.36, 0.085]), 20);
      add(tube(ax, v, n, [1.0, 0.44, 0.0, 0.1, 1.05, 0.08, 0.06, 0.11, 0.98, -0.24, 0.16, 0.1]), 21);
      add(egg(ax - 0.84, v + 0.72, n - 0.32, 0.24, 0.29, 0.24), 16);
      for (let i = 0; i < 2; i++) add(egg(ax - 0.62, v + 0.66 + 0.15 * i, n - 0.46, 0.12, 0.085, 0.13), 16);
      add(box(ax - 0.82, v + 0.74, n - 0.54, 0.11, 0.185, 0.14, 0.05) + 0.012 * abs(sin(ax * 34)), 17);
      if (x > 0.3) {
        add(tube(x, v, n, [0.96, -0.08, 0.5, 0.055, 0.92, -0.3, 0.68, 0.06, 0.72, -0.58, 0.86, 0.065]), 18);
        add(limb(x, v, n, 0.68, -0.6, 0.86, 0.46, -0.68, 0.9, 0.1, 0.12), 19);
        if (dist() < 0.05 && material() === 19) swell(-0.02 * smooth(0.6, 1, sin((v - 0.2 * x) * 60)));
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Meo', step: 0.75, defaults: { slot: '#1c181c' } });

// The stitched horse that Goldenstar dresses up again and again: a round head with a barrel of a muzzle, seamed
// across and down the middle, and big eyes far out at the sides.
const bailinHead = (x, v, n, skin, muzzle, seam) => {
  const ax = abs(x), arc = v + 0.12 + 0.44 * x * x;
  add(egg(x, v - 0.02, n, 0.88, 0.8, 0.54), skin);
  melt(egg(x, v + 0.42, n - 0.18, 0.78, 0.39, 0.48), 0.07, muzzle);
  if (dist() > 0.08 || n < 0.1) return;
  const m = material();
  if (m !== skin && m !== muzzle) return;
  paint(-1, arc < 0 ? muzzle : skin);
  sink(min(max(abs(arc) - 0.017, ax - 0.7), max(abs(x) - 0.017, v - 0.4)), 0.02, seam, 0.01);
  sink(min(rect(x, v - 0.12, 0.075, 0.017), rect(x, v - 0.0, 0.075, 0.017), rect(x, v + 0.5, 0.085, 0.017)), 0.02, seam, 0.01);
  sink(disc(ax - 0.27, v + 0.34, 0.045, 0.036), 0.06, seam, 0.02);
};
const bailinEye = (x, v, n, white, iris, pupil) => {
  const ax = abs(x);
  if (hypot(ax - 0.63, v, n - 0.3) > 0.5) return;
  add(egg(ax - 0.63, v, n - 0.29, 0.18, 0.22, 0.15), white);
  if (n < 0.25) return;
  paint(disc(ax - 0.62, v, 0.145, 0.18), iris);
  paint(disc(ax - 0.6, v - 0.01, 0.06, 0.11), pupil);
  paint(disc(x - 0.6 * sign(x) + 0.055, v - 0.075, 0.042), white);
};

// --- P.Craft Studio: Limited Raffle: ShinoPi ------------------------------------------------------------------
// A warrior under the head of a beast: square spirals over its brows, a hooked nose and a row of teeth that hang
// out over his own scowl. Ribbons run down from its tusks; his lower teeth curl up at both ends.

const SHINOPI_SPIRAL = [-0.16, -0.15, 0.16, -0.15, 0.16, 0.16, -0.1, 0.16, -0.1, -0.03, 0.04, -0.03, 0.04, 0.05];
const SHINOPI_BROW = [0.12, 0.32, 0.82, 0.03, 0.34, 0.31, 0.75, 0.045, 0.52, 0.28, 0.6, 0.05, 0.66, 0.37, 0.48, 0.045, 0.72, 0.52, 0.38, 0.03];
const SHINOPI_LID = [0.2, 0.035, 0.8, 0.025, 0.34, 0.02, 0.76, 0.035, 0.54, 0.09, 0.6, 0.05, 0.76, 0.08, 0.42, 0.05];
const SHINOPI_TUSK = [0.52, 0.02, 0.62, 0.115, 0.68, -0.05, 0.64, 0.1, 0.9, -0.13, 0.6, 0.02];
const SHINOPI_RIBBON = [0.64, -0.08, 0.48, 0.07, 0.75, -0.28, 0.46, 0.075, 0.7, -0.46, 0.46, 0.09, 0.59, -0.62, 0.48, 0.085, 0.62, -0.78, 0.48, 0.065, 0.52, -0.98, 0.5, 0.03];
const SHINOPI_FRAME = [0.98, 0.1, -0.02, 0.05, 1.02, -0.32, 0.02, 0.05, 0.97, -0.6, 0.1, 0.05, 0.84, -0.6, 0.26, 0.05, 0.76, -0.86, 0.32, 0.04];

const SHINOPI_PATH1 = [0.05, -0.42, 0.76, 0.045, 0.16, -0.35, 0.72, 0.05, 0.46, -0.24, 0.58, 0.05];
const SHINOPI_PATH2 = [0.06, -0.53, 0.72, 0.06, 0.2, -0.61, 0.7, 0.055, 0.34, -0.57, 0.6, 0.025];
const SHINOPI_PATH3 = [0, -1.0, 0.5, 0.14, 0.26, -0.97, 0.48, 0.12, 0.48, -0.78, 0.4, 0.08];
const SHINOPI_PATH4 = [0.34, -0.82, 0.6, 0.085, 0.45, -0.69, 0.6, 0.03];
const SHINOPI_EDGE5 = [0.4, 0.66, 0.92, 0.58, 0.8, 0.3, 0.84, 0.08, 0.6, -0.04, 0.4, 0.0];

model('3f063b6b', 'P.Craft Studio', 'Limited Raffle - ShinoPi', 'body curl plate jewel eye dot fang tusk ribbon mane skin brow glare nose teeth chin frame ear robe', {
  jewel: 'curl', eye: 'ribbon', fang: 'plate', tusk: 'plate', mane: 'ribbon', brow: 'body', glare: 'plate', nose: 'brow', teeth: 'fang', chin: 'curl', frame: 'curl', ear: 'skin', robe: 'skin',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.3) return n - 1.1;
  begin();
  add(wedge(x, y, z, 0.95, 0.1, 1.12, 0.06, 0.12), 9);
  if (dist() > 1) return dist() - 0.8;
  paint(v + 0.32, 18);
  // Locks of mane over the back and shoulders; pads in a frame along each flank.
  if (dist() < 0.08) swell(v > -0.3 ? 0.018 * sin(13 * v + 9 * ax + 2.2 * sin(ax * 5 + v * 3)) : 0.02 * sin(ax * 9 + v * 14));
  if (ax > 0.55) add(tube(ax, v, n, SHINOPI_FRAME), 16);
  add(egg(ax - 0.93, v - 0.02 + 0.2 * clamp(round((0.02 - v) / 0.2), 0, 2), n - 0.06, 0.12, 0.11, 0.16), 3);
  if (n > 0) {
    add(egg(ax - 0.8, v + 0.16, n - 0.26, 0.13, 0.2, 0.15), 17);
    carve(egg(ax - 0.84, v + 0.15, n - 0.42, 0.06, 0.11, 0.08), 0.02, 17);
    // The man's face, with a mask over brow and nose. From further off its outline is enough.
    const far = box(x, v + 0.66, n - 0.4, 0.62, 0.52, 0.48), high = box(x, v - 0.36, n - 0.5, 1.02, 0.68, 0.6);
    if (far > 0.15) add(far, 10);
    else {
      add(egg(x, v + 0.48, n - 0.2, 0.62, 0.52, 0.46), 10);
      const p = (ax - 0.32) * 0.96 + (v + 0.43) * 0.28, q = (v + 0.43) * 0.96 - (ax - 0.32) * 0.28;
      add(smax(egg(p, q, n - 0.63, 0.17, 0.085, 0.08), q - 0.045, 0.02), 12);
      add(tube(ax, v, n, SHINOPI_PATH1), 11);
      add(egg(x, v + 0.56, n - 0.7, 0.13, 0.1, 0.13), 13);
      melt(tube(ax, v, n, SHINOPI_PATH2), 0.04, 13);
      // Lower jaw: a heavy lip, five teeth and a tusk at each end of the row.
      add(tube(ax, v, n, SHINOPI_PATH3), 15);
      add(egg(every(x, 5, 0.13), v + 0.83 - 0.3 * x * x, n - 0.66 + 0.3 * x * x, 0.072, 0.09, 0.08), 14);
      add(tube(ax, v, n, SHINOPI_PATH4), 14);
    }
    if (v < 0.15 && ax > 0.3) add(tube(ax, v, n, SHINOPI_RIBBON), 8);
    if (high > 0.15) add(high, 0);
    else {
      // The beast: domed head, flared cheeks, snout hanging out in front.
      add(egg(x, v - 0.44, n - 0.24, 0.72, 0.54, 0.5), 0);
      add(smax(poly(ax, v, SHINOPI_EDGE5) - 0.02, abs(n - 0.62 + 0.42 * ax) - 0.09, 0.05), 0);
      melt(smax(egg(x, v - 0.04, n - 0.54, 0.44, 0.3, 0.3), -0.14 - v, 0.05), 0.06, 0);
      add(box(every(x, 6, 0.115), v + 0.17 - 0.4 * x * x, n - 0.75 + 0.5 * x * x, 0.05, 0.08, 0.08, 0.035), 6);
      melt(limb(x, v, n, 0, 0.34, 0.76, 0, -0.02, 0.93, 0.07, 0.115), 0.05, 0);
      melt(egg(ax - 0.14, v + 0.03, n - 0.82, 0.11, 0.09, 0.12), 0.04, 0);
      melt(limb(x, v, n, 0, -0.02, 0.95, 0, -0.14, 0.95, 0.09, 0.04), 0.04, 0);
      add(egg((ax - 0.33) * 0.97 - (v - 0.17) * 0.24, (v - 0.17) * 0.97 + (ax - 0.33) * 0.24, n - 0.75, 0.18, 0.095, 0.09), 4);
      if (n > 0.6) paint(disc(ax - 0.31, v - 0.16, 0.05), 5);
      add(tube(ax, v, n, SHINOPI_LID), 1);
      add(tube(ax, v, n, SHINOPI_BROW), 1);
      if (v > 0.2) {
        let d = rect(ax - 0.24, v - 0.52, 0.2, 0.2);
        if (d < 0.08) d = 9; else d += 0.04;
        if (d === 9) for (let i = 2; i < SHINOPI_SPIRAL.length; i += 2) d = min(d, line(ax - 0.24, v - 0.52, SHINOPI_SPIRAL[i - 2], SHINOPI_SPIRAL[i - 1], SHINOPI_SPIRAL[i], SHINOPI_SPIRAL[i + 1], 0.04));
        raise(d, 0.07, 1, 0.02);
        raise((ax + abs(v - 0.84)) * 0.707 - 0.1, 0.1, 2);
        // Fanned crest plates, a stud and a spike at each side of the brow.
        const w = (ax - 0.48) * 0.96 - (v - 0.86) * 0.28, u = (v - 0.86) * 0.96 + (ax - 0.48) * 0.28;
        add(smax(rect(w, u, 0.24, 0.1, 0.03), abs(n - 0.44 + 0.35 * w) - 0.12 + 0.02 * sin(u * 62), 0.03), 2);
        add(box(ax - 0.62, v - 0.65, n - 0.42, 0.11, 0.095, 0.12, 0.05), 3);
        add(limb(ax, v, n, 0.82, 0.5, 0.26, 0.96, 0.62, 0.28, 0.11, 0.025), 2);
      }
      add(egg(ax - 0.45, v + 0.16, n - 0.6, 0.075, 0.11, 0.08), 8);
    }
    add(tube(ax, v, n, SHINOPI_TUSK), 7);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: ShinoPi', step: 0.7, defaults: { dot: '#f4f0ea' } });

// --- P.Craft Studio: Limited Raffle: Tau ------------------------------------------------------------------------
// A bull in a heavy cloak, its hair parted in the middle. Three skulls sit on its forehead with a ring hung below
// them, and a braid drops from each horn through a cuff to a tassel.

const tauSkull = (p, q, h, k, bone, hole) => {
  const d = hypot(p, q, h);
  if (d > k + 0.12) return add(d - k * 0.85, bone);
  const ap = abs(p);
  add(egg(p, q - 0.24 * k, h, 0.56 * k, 0.5 * k, 0.54 * k), bone);
  melt(box(p, q + 0.42 * k, h - 0.14 * k, 0.31 * k, 0.34 * k, 0.32 * k, 0.12 * k), 0.12 * k, bone);
  melt(limb(ap, q, h, 0.08 * k, 0.1 * k, 0.5 * k, 0.46 * k, 0.12 * k, 0.32 * k, 0.1 * k, 0.09 * k), 0.08 * k, bone);
  if (h < 0) return;
  carve(egg(ap - 0.24 * k, q + 0.08 * k, h - 0.52 * k, 0.16 * k, 0.135 * k, 0.22 * k), 0.04 * k, hole);
  carve(egg(p, q + 0.26 * k, h - 0.5 * k, 0.07 * k, 0.09 * k, 0.12 * k), 0.03 * k, hole);
  if (q < -0.45 * k) sink(max(abs(every(p, 4, 0.16 * k)) - 0.018, q + 0.5 * k), 0.03, bone, 0.012);
};
const TAU_BEARD = [0, 1, 2, 3].map((i) => [0.42 + 0.06 * i, -0.36, 0.44 - 0.05 * i, 0.075, 0.54 + 0.06 * i, -0.52 + 0.03 * i, 0.44 - 0.05 * i, 0.065, 0.54 + 0.09 * i, -0.72 + 0.09 * i, 0.44 - 0.05 * i, 0.025]);
const TAU_LIDS = [0.24, -0.23, 0.68, 0.035, 0.38, -0.09, 0.64, 0.04, 0.6, -0.08, 0.5, 0.035];

const TAU_PATH1 = [0.98, 0.3, 0.02, 0.14, 0.98, -0.2, 0.08, 0.16, 0.86, -0.62, 0.2, 0.17, 0.5, -0.9, 0.3, 0.16, 0, -0.98, 0.34, 0.14];
const TAU_PATH2 = [0, -0.62, 0.82, 0.1, 0.22, -0.63, 0.78, 0.12, 0.42, -0.72, 0.62, 0.12, 0.47, -0.86, 0.48, 0.07];
const TAU_PATH3 = [0.66, 0.18, 0.54, 0.105, 0.8, 0.3, 0.6, 0.095, 0.88, 0.48, 0.58, 0.02];
const TAU_PATH4 = [0.64, 0.02, 0.5, 0.075, 0.72, -0.16, 0.5, 0.07];

model('55097b29', 'P.Craft Studio', 'Limited Raffle - Tau', 'body muzzle nose skull socket ring hair cloak horn base ear eye lid brow braid cuff tassel beard sash', {
  muzzle: 'body', nose: 'skull', ring: 'hair', cloak: 'body', horn: 'skull', base: 'ring', ear: 'body', lid: 'skull', brow: 'body', braid: 'base', cuff: 'skull', tassel: 'ring', beard: 'muzzle', sash: 'cloak',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 1.0;
  begin();
  add(wedge(x, y, z, 0.96, 0.16, 1.12, 0.08, 0.16), 7);
  if (dist() > 1) return dist() - 0.8;
  if (dist() < 0.07) swell(0.016 * sin(ax * 15 - v * 7 + 2 * sin(v * 4 + ax)));
  add(limb(ax, y, z, 0.95, 0.02, 0.62, 0.99, -0.5, 0.18, 0.07, 0.13), 18);
  // Cloak gathered under the chin.
  add(tube(ax, v, n, TAU_PATH1) - 0.02 * sin(ax * 16 + v * 6), 7);
  // Hair: two heavy falls combed away from the parting.
  if (v > -0.15) {
    const h = egg(ax - 0.38, v - 0.54, n - 0.1, 0.54, 0.52, 0.5);
    if (h > 0.1) add(h - 0.05, 6);
    else add((h - 0.035 * sin(hypot(ax, v - 0.05) * 42 + 3 * sin(ax * 3))) * 0.85, 6);
    if (ax < 0.1 && v > 0.4) carve(limb(x, v, n, 0, 0.5, 0.62, 0, 1.0, 0.3, 0.05), 0.05, 6);
  }
  if (n > 0) {
    add(egg((ax - 0.86) * 0.9 + (v - 0.02) * 0.42, (v - 0.02) * 0.9 - (ax - 0.86) * 0.42, n - 0.24, 0.18, 0.1, 0.12), 10);
    carve(egg((ax - 0.88) * 0.9 + (v - 0.02) * 0.42, (v - 0.02) * 0.9 - (ax - 0.88) * 0.42, n - 0.36, 0.1, 0.045, 0.08), 0.02, 10);
    // Face: a creased brow, small blank eyes, wide nose over drooping lips.
    add(egg(x, v + 0.12, n - 0.16, 0.68, 0.58, 0.46), 0);
    melt(egg(x, v - 0.04, n - 0.44, 0.46, 0.16, 0.2), 0.08, 13);
    if (material() === 13 && dist() < 0.05) swell(0.016 * sin(v * 42 + 3 * ax));
    melt(limb(ax, v, n, 0.1, -0.06, 0.66, 0.54, 0.09, 0.48, 0.07, 0.06), 0.05, 13);
    carve(egg(ax - 0.41, v + 0.2, n - 0.64, 0.18, 0.1, 0.14), 0.03, 12);
    add(egg((ax - 0.42) * 0.95 + (v + 0.2) * 0.2, (v + 0.2) * 0.95 - (ax - 0.42) * 0.2, n - 0.57, 0.155, 0.1, 0.09), 11);
    add(tube(ax, v, n, TAU_LIDS), 12);
    if (v < -0.1) {
      // Shaggy cheeks.
      if (ax > 0.25) for (let i = 0; i < 4; i++) add(tube(ax, v, n, TAU_BEARD[i]), 17);
      add(egg(x, v + 0.58, n - 0.36, 0.55, 0.33, 0.48), 1);
      // Thick lips that droop at the corners, a fold above them.
      add(tube(ax, v, n, TAU_PATH2), 1);
      if (dist() < 0.05 && material() === 1) sink(max(abs(v + 0.5 + 0.35 * x * x) - 0.018, ax - 0.44), 0.04, 1, 0.02);
      if (dist() < 0.05 && material() === 1) sink(max(abs(v + 0.78 + 0.3 * x * x) - 0.022, ax - 0.34), 0.07, 4, 0.02);
      add(egg(x, v + 0.91, n - 0.48, 0.32, 0.12, 0.27), 1);
      add(egg(x, v + 0.32, n - 0.78, 0.29, 0.12, 0.15), 2);
      melt(egg(ax - 0.21, v + 0.3, n - 0.76, 0.14, 0.13, 0.13), 0.04, 2);
      carve(egg(ax - 0.17, v + 0.35, n - 0.93, 0.08, 0.055, 0.08), 0.02, 4);
    }
    // Ring and skulls.
    add(smax(hypot(hypot(x, v - 0.31) - 0.26, n - 0.66) - 0.06, v - 0.36, 0.03), 5);
    if (v > 0.05) {
      tauSkull(ax - 0.35, v - 0.46, n - 0.54, 0.33, 3, 4);
      tauSkull(x, v - 0.62, n - 0.62, 0.43, 3, 4);
    }
    // Horns, and the braids that hang from them.
    add(limb(ax, v, n, 0.6, 0.12, 0.44, 0.68, 0.17, 0.54, 0.14, 0.13), 9);
    add(tube(ax, v, n, TAU_PATH3), 8);
    if (ax > 0.4 && v < 0.2) {
      add(tube(ax, v, n, TAU_PATH4) - 0.012 * sin(v * 50), 14);
      add(smax(hypot(ax - 0.73, n - 0.5) - 0.095 - 0.03 * smooth(0.07, 0.11, abs(v + 0.28)), abs(v + 0.28) - 0.12, 0.02), 15);
      for (let i = -1; i < 2; i++) add(limb(ax, v, n, 0.73 + 0.03 * i, -0.38, 0.5, 0.74 + 0.085 * i, -0.6 + 0.02 * abs(i), 0.5, 0.05, 0.035), 16);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Tau', step: 0.7, defaults: { eye: '#f2f0ec', socket: '#1a181c' } });

// --- Goldenstar Keycap: Unicoatl -----------------------------------------------------------------------------------
// The stitched horse looks out of a feathered serpent's jaws. The snout is a hat with two square spirals and a waved
// rim of teeth, the lower jaw curls round both cheeks. Flowers at the temples, rope bracelets, a pleated collar.

const UNICOATL_RIM = [0, 0.74, 0.7, 0.065, 0.15, 0.65, 0.69, 0.065, 0.34, 0.61, 0.66, 0.065, 0.62, 0.62, 0.54, 0.065, 0.88, 0.5, 0.28, 0.065, 1.02, 0.3, 0.0, 0.055];
const UNICOATL_JAW = [1.0, 0.0, 0.0, 0.09, 1.0, -0.24, 0.16, 0.12, 0.92, -0.42, 0.36, 0.13, 0.7, -0.45, 0.54, 0.12];
const UNICOATL_FRET = [-0.3, -0.7, 0.62, 0.04, -0.27, -0.6, 0.66, 0.045, -0.12, -0.6, 0.7, 0.045, -0.04, -0.7, 0.68, 0.045, 0.1, -0.7, 0.68, 0.045, 0.16, -0.58, 0.7, 0.045, 0.29, -0.6, 0.66, 0.045, 0.31, -0.7, 0.6, 0.035];
const UNICOATL_SPIRAL = [-0.13, -0.13, 0.13, -0.13, 0.13, 0.12, -0.08, 0.12, -0.08, -0.02, 0.03, -0.02, 0.03, 0.04];

const UNICOATL_SET1 = [[0.0, 0.17, 0.34], [0.2, 0.12, 0.27], [0.6, 0.11, 0.25]];

model('a1d2da0a', 'Goldenstar Keycap', 'Unicoatl', 'body seam hat plate rim tooth bang eye socket pupil swirl rope petal button jaw bracelet ruff collar bead fret leaf curl shine', {
  plate: 'hat', swirl: 'hat', rope: 'rim', button: 'rim', jaw: 'bang', bracelet: 'rim', ruff: 'bang', bead: 'collar', fret: 'collar', leaf: 'collar', curl: 'rope',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 1.0;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.08, 0.04, 0.2), 20);
  if (dist() > 1) return dist() - 0.8;
  if (dist() < 0.12 && ax > 0.5) swell(0.07 * scales(y + 0.2 * z, 1.4 - z, 0.3, 0.24) - 0.05);
  // Hat.
  add(smax(egg(x, v - 0.76, n - 0.06, 0.96, 0.46, 0.66), 0.54 - v - 0.28 * ax * ax, 0.05), 2);
  if (n > -0.2 && v > 0.1) {
    if (ax < 0.5) {
      add(box(x, v - 0.93, n - 0.57 + 0.4 * (v - 0.8), 0.41, 0.22, 0.19, 0.08), 3);
      let d = 9;
      for (let i = 2; i < UNICOATL_SPIRAL.length; i += 2) d = min(d, line(ax - 0.2, v - 0.93, UNICOATL_SPIRAL[i - 2], UNICOATL_SPIRAL[i - 1], UNICOATL_SPIRAL[i], UNICOATL_SPIRAL[i + 1], 0.02));
      sink(min(d, ax - 0.014), 0.05, 3, 0.015);
    } else if (dist() < 0.05 && ax < 0.62) swell(0.016 * sin(ax * 60));
    // A swirl in a roped border over each temple.
    const p = (ax - 0.74) * 0.8 - (n - 0.38) * 0.6, q = v - 0.8, h = (ax - 0.74) * 0.6 + (n - 0.38) * 0.8, e = disc(p, q, 0.23, 0.24);
    add(smax(e, abs(h) - 0.12, 0.04), 10);
    if (e < 0.1) {
      add(hypot(e, h - 0.1) - 0.055 - 0.014 * sin(atan2(q, p) * 14), 11);
      add(coil(p, q, h - 0.12, 0.155, 1.3, 0.034, 0.2), 21);
    }
  }
  if (n > -0.1) {
    bailinHead(x, v, n, 0, 0, 1);
    if (n > 0.1) paint(max(disc(ax - 0.63, v, 0.21, 0.23), v - 0.4), 8);
    bailinEye(x, v, n, 7, 7, 9);
    if (n > 0.3) paint(disc(x - 0.6 * sign(x) + 0.05, v - 0.075, 0.05), 22);
    // Fringe, then the teeth that hang through it.
    if (v > 0) {
      for (const [a, w, l] of UNICOATL_SET1) add(smax(egg(ax - a, v - 0.57, n - 0.56 + 0.5 * a * a, w, l, 0.13), v - 0.68, 0.03) - 0.014 * sin((ax - a) * 60 + v * 8), 6);
      const t = v - 0.44, taper = 0.14 * t;
      add(box(ax - 0.38, t, n - 0.62, 0.125 + taper, 0.17, 0.1, 0.05), 5);
      add(box(ax - 0.76, v - 0.43, n - 0.42, 0.075 + taper, 0.12, 0.08, 0.04), 5);
    }
    add(tube(ax, v, n, UNICOATL_RIM), 4);
    add(tube(x, v, n, UNICOATL_FRET), 19);
    // Flower with a button in it.
    const p = (ax - 0.94) * 0.75 - (n - 0.2) * 0.66, q = v - 0.2, h = (ax - 0.94) * 0.66 + (n - 0.2) * 0.75, r = hypot(p, q);
    if (r < 0.4) {
      add(smax((r - 0.16 - 0.08 * abs(cos(atan2(q, p) * 2.5 + 0.4))) * 0.8, abs(h - 0.2 * r) - 0.045, 0.03) - 0.008 * sin(atan2(q, p) * 30), 12);
      add(ball(p, q, h - 0.06, 0.075), 13);
    }
    // Lower jaw, rough as bark, with two teeth on each side.
    if (ax > 0.4) {
      add(tube(ax, v, n, UNICOATL_JAW) - 0.012 * sin(v * 40 + ax * 14), 14);
      add(box(ax - 0.74, v + 0.29, n - 0.55, 0.07, 0.085, 0.07, 0.035), 5);
      add(box(ax - 0.91, v + 0.25, n - 0.42, 0.065, 0.085, 0.07, 0.035), 5);
    }
  }
  // Collar in pleated rows.
  if (v < -0.4) {
    const c = egg(x, v + 0.62, n - 0.12, 0.72, 0.44, 0.44), row = v + 0.86 - 0.35 * x * x;
    add(c < 0.08 ? c - 0.022 * abs(sin(x * 19)) - 0.02 * abs(sin(row * 24)) : c - 0.02, row > -0.02 ? 17 : 18);
    // Paws, crossed with a seam, in rope bracelets and pleated cuffs.
    const p = ax - 0.76, q = v + 0.74, r = hypot(p, q), a = atan2(q, p);
    add(smax(r - 0.29 - 0.02 * sin(a * 12), abs(n - 0.24 + 0.4 * r) - 0.09, 0.04) * 0.85, 16);
    add(hypot(r - 0.165, n - 0.34) - 0.06 - 0.014 * sin(a * 9 + n * 30), 15);
    add(egg(p, q, n - 0.44, 0.165, 0.165, 0.17), 0);
    if (n > 0.4) sink(min(abs(p + q) * 0.7, abs(p - q) * 0.7) - 0.014, 0.025, 1, 0.012);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { socket: '#1c191c', pupil: '#17151a', shine: '#f8f6f2' } });

// --- Goldenstar Keycap: Bailin --------------------------------------------------------------------------------------
// The stitched horse in a robe with wide sleeves: hair parted in the middle and swept down both sides, blossoms
// at one side of it, and a little white snake lying over each fist.

/** Which strand of hair a spot belongs to: they leave the parting sideways and curve down. */
const bailinSweep = (ax, v) => atan2(v - 0.66, ax + 0.06) + 0.9 * hypot(ax, v - 0.66);
const BAILIN_HAIR = [
  [0.02, 0.68, 0.52, 0.09, 0.22, 0.68, 0.58, 0.13, 0.44, 0.48, 0.56, 0.12, 0.44, 0.2, 0.54, 0.02],
  [0.1, 0.84, 0.38, 0.13, 0.42, 0.78, 0.46, 0.16, 0.68, 0.5, 0.42, 0.15, 0.7, 0.18, 0.42, 0.03],
  [0.2, 0.94, 0.16, 0.16, 0.62, 0.84, 0.22, 0.18, 0.87, 0.46, 0.16, 0.17, 0.92, 0.06, 0.14, 0.13, 0.9, -0.3, 0.14, 0.05],
];
const BAILIN_BLOOMS = [[-0.68, 0.84, 0.48, 0.16], [-0.9, 0.62, 0.34, 0.19], [-0.8, 0.36, 0.46, 0.15], [-1.0, 0.28, 0.2, 0.15], [-0.44, 0.96, 0.46, 0.13]];
const BAILIN_SNAKE = [1.06, -0.62, 0.0, 0.03, 1.08, -0.42, -0.02, 0.08, 1.04, -0.2, 0.08, 0.11, 0.98, -0.18, 0.28, 0.115, 0.9, -0.32, 0.44, 0.1, 0.8, -0.46, 0.54, 0.075];

model('cb4ffb41', 'Goldenstar Keycap', 'Bailin', 'body muzzle seam hair lock bloom heart snake bead eye iris pupil cuff sleeve robe lapel', {
  muzzle: 'body', lock: 'hair', heart: 'bloom', snake: 'body', cuff: 'body', robe: 'sleeve', lapel: 'cuff', iris: 'bead',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 1.0;
  begin();
  add(wedge(x, y, z, 0.9, 0.34, 1.1, 0.1, 0.26), 3);
  if (dist() > 1) return dist() - 0.8;
  if (dist() < 0.06) swell(0.022 * sin(bailinSweep(ax, v) * 19));
  // Robe under the chin.
  add(smax(egg(x, v + 0.62, n - 0.08, 0.86, 0.44, 0.44), -z, 0.03), 14);
  if (n > 0) raise(line(ax, v, 0.66, -0.74, 0.12, -1.02, 0.05), 0.05, 15);
  if (n > -0.1) {
    bailinHead(x, v, n, 0, 1, 2);
    if (n > 0.3) sink(max(abs(hypot(x + 0.44, v + 0.9) - 0.2) - 0.02, abs(x + 0.47) - 0.1, -0.86 - v), 0.03, 2, 0.012);
    bailinEye(x, v, n, 9, 10, 11);
    if (v > -0.5) {
      for (let i = 0; i < 3; i++) {
        const d = tube(ax, v, n, BAILIN_HAIR[i]);
        melt(d < 0.06 ? (d - 0.022 * sin(bailinSweep(ax, v) * (i ? 19 : 23))) * 0.85 : d, 0.03, i ? 3 : 4);
      }
      if (x < -0.2) for (const [a, b, c, r] of BAILIN_BLOOMS) {
        const p = (x - a) * 0.8 + (n - c) * 0.6, q = v - b, h = (n - c) * 0.8 - (x - a) * 0.6, g = hypot(p, q);
        if (g > 0.3) continue;
        add(smax((g - r * (0.74 + 0.26 * cos(atan2(q, p) * 5 + a * 9))) * 0.8, abs(h - 0.3 * g) - 0.045, 0.03), 5);
        add(ball(p, q, h - 0.03, r * 0.36), 6);
      }
      // One more snake peeps over the crown.
      add(egg(x - 0.06, v - 1.02, n - 0.32, 0.13, 0.11, 0.1), 7);
      add(ball(abs(x - 0.06) - 0.085, v - 1.0, n - 0.4, 0.034), 8);
    }
  }
  if (v < 0.1 && ax > 0.3) {
    // Fists in frilled cuffs and wide sleeves.
    add(limb(ax, v, n, 0.78, -0.94, 0.1, 0.76, -0.76, 0.32, 0.24, 0.2), 13);
    const p = ax - 0.76, q = v + 0.76, r = hypot(p, q);
    add(hypot(r - 0.18, n - 0.36) - 0.055 - 0.012 * sin(atan2(q, p) * 10), 12);
    add(egg(p, q, n - 0.44, 0.17, 0.16, 0.17), 0);
    if (n > 0.4 && q < 0.04) sink(abs(abs(p) - 0.055) - 0.013, 0.03, 2, 0.012);
    add(tube(ax, v, n, BAILIN_SNAKE), 7);
    const s = (ax - 0.7) * 0.62 + (v + 0.6) * 0.78, u = (v + 0.6) * 0.62 - (ax - 0.7) * 0.78;
    add(egg(s, u, n - 0.64, 0.2, 0.17 - 0.2 * max(0, -s), 0.12), 7);
    add(ball(s + 0.05, abs(u) - 0.105, n - 0.72, 0.05), 8);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#f6f4f0', pupil: '#17151a', bead: '#e0342c' } });

// --- Goldenstar Keycap: Unidemort -----------------------------------------------------------------------------------
// The stitched horse as a dark wizard, bald and noseless, in a black robe. A thick snake winds over the crown between
// skulls and gapes at the right; the left fist points a knotted wand across the muzzle.

const UNIDEMORT_SNAKE = [-0.94, -0.42, 0.24, 0.07, -1.0, -0.12, 0.06, 0.13, -1.0, 0.26, 0.06, 0.15, -0.86, 0.6, 0.22, 0.16, -0.58, 0.74, 0.44, 0.165, -0.3, 0.64, 0.58, 0.17, -0.02, 0.5, 0.62, 0.17, 0.22, 0.6, 0.58, 0.165, 0.34, 0.82, 0.48, 0.155, 0.46, 0.88, 0.48, 0.14, 0.58, 0.82, 0.52, 0.13];
const UNIDEMORT_TAIL = [0.8, 0.66, -0.2, 0.12, 1.0, 0.34, -0.1, 0.13, 1.02, 0.1, 0.02, 0.13, 0.97, -0.16, 0.16, 0.09, 0.86, -0.32, 0.36, 0.04];
const UNIDEMORT_WAND = [-0.94, -0.62, 0.54, 0.05, -0.68, -0.44, 0.7, 0.075, -0.54, -0.35, 0.76, 0.045, -0.4, -0.25, 0.78, 0.062, -0.24, -0.15, 0.8, 0.036, -0.04, 0.0, 0.8, 0.02];

model('bc4f8583', 'Goldenstar Keycap', 'Unidemort', 'body muzzle seam snake gaze maw fang skull socket eye iris pupil wand hand robe lapel', {
  muzzle: 'body', maw: 'snake', socket: 'seam', hand: 'body', lapel: 'robe', wand: 'skull',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.3) return n - 1.1;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.36, 1.06, 0.14, 0.28), hypot(x * 0.84, y * 0.84, z * 0.4) - 0.98, 0.2), 0);
  if (dist() > 1) return dist() - 0.8;
  paint(z - 0.5, 14);
  add(smax(egg(x, v + 0.62, n - 0.04, 0.92, 0.5, 0.5), -z, 0.03), 14);
  if (n > 0) raise(line(ax, v, 0.6, -0.78, 0.1, -1.04, 0.06), 0.05, 15);
  if (n > -0.1) {
    bailinHead(x, v, n, 0, 1, 2);
    if (n > 0.3) sink(max(abs(hypot(x + 0.4, v + 0.9) - 0.2) - 0.022, abs(x + 0.42) - 0.12, -0.86 - v), 0.03, 2, 0.012);
    if (n > 0.1) paint(max(disc(ax - 0.63, v, 0.22, 0.25), v - 0.5), 8);
    bailinEye(x, v, n, 9, 10, 11);
  }
  // Snake.
  if (v > -0.6) {
    add(x < 0.95 ? tube(x, v, n, UNIDEMORT_SNAKE) : 9, 3);
    add(tube(x, v, n, UNIDEMORT_TAIL), 3);
    // Its head in profile: p runs out of the open mouth, q across the jaws.
    const px = x - 0.6, pv = v - 0.77, p = px * 0.99 - pv * 0.1, q = pv * 0.99 + px * 0.1, s = n - 0.61;
    if (hypot(p, q, s) < 0.6) {
      add(egg(p + 0.03, q, s, 0.19, 0.18, 0.17), 3);
      add(limb(p, q, s, 0.0, 0.11, 0.02, 0.28, 0.25, 0.02, 0.13, 0.065), 3);
      add(limb(p, q, s, 0.0, -0.1, 0.02, 0.28, -0.25, 0.02, 0.115, 0.06), 3);
      add(egg(p - 0.17, q, s, 0.17, 0.19, 0.13), 5);
      add(limb(p, q, s, 0.28, 0.2, 0.09, 0.25, 0.02, 0.1, 0.05, 0.016), 6);
      add(limb(p, q, s, 0.26, -0.19, 0.09, 0.22, -0.07, 0.1, 0.04, 0.014), 6);
      add(ball(p - 0.02, q - 0.14, abs(s - 0.02) - 0.12, 0.065), 4);
    } else add(hypot(p, q, s) - 0.45, 3);
    // Skulls, one on the crown and one at each cheek.
    if (n > 0) {
      tauSkull(x + 0.12, v - 0.88, n - 0.5, 0.34, 7, 2);
      tauSkull(ax - 0.93, v - 0.0, n - 0.32, 0.26, 7, 2);
    }
  }
  if (v < 0.1 && ax > 0.3) {
    add(limb(ax, v, n, 0.8, -0.96, 0.1, 0.78, -0.78, 0.34, 0.24, 0.21), 14);
    if (x < 0) {
      // The fist, fingers wrapped round the wand.
      add(egg(x + 0.76, v + 0.58, n - 0.5, 0.19, 0.19, 0.17), 13);
      for (let i = 0; i < 3; i++) add(limb(x, v, n, -0.88 + 0.11 * i, -0.5, 0.6, -0.86 + 0.11 * i, -0.4, 0.66, 0.056, 0.05), 13);
    } else {
      // The other hand held open.
      add(egg(x - 0.78, v + 0.6, n - 0.46, 0.17, 0.16, 0.15), 13);
      for (let i = 0; i < 4; i++) add(limb(x, v, n, 0.66 + 0.085 * i, -0.52, 0.5, 0.62 + 0.115 * i, -0.36 - 0.03 * abs(i - 1.4), 0.6, 0.052, 0.044), 13);
    }
  }
  if (n > 0.3) { const d = tube(x, v, n, UNIDEMORT_WAND); add(d - 0.012 * sin(x * 34), 12); }
  return max(dist(), -z);
}, { step: 0.66, defaults: { eye: '#f4f0ea', pupil: '#17151a', fang: '#f6f2ea' } });

// --- Goldenstar Keycap: Voidreaver ----------------------------------------------------------------------------------
// Three mouths, one inside the next: a beast's jaws lined with fur, a stitched muzzle between them with its eyes
// pushed out to the sides, and in that one's throat a little eared creature, upside down, with a stitched eye.

const VOIDREAVER_LIP = [0, 0.92, 0.5, 0.12, 0.34, 0.9, 0.48, 0.12, 0.66, 0.76, 0.36, 0.12, 0.9, 0.5, 0.1, 0.12];
const VOIDREAVER_FUR = [0, 0.55, 0.46, 0.14, 0.36, 0.51, 0.46, 0.14, 0.7, 0.34, 0.36, 0.135, 0.92, 0.08, 0.2, 0.12, 0.98, -0.2, 0.08, 0.05];
const VOIDREAVER_JAW = [0.94, 0.0, 0.0, 0.14, 0.94, -0.3, 0.16, 0.17, 0.78, -0.58, 0.32, 0.18, 0.5, -0.78, 0.38, 0.16, 0.0, -0.88, 0.36, 0.13];

const VOIDREAVER_SET1 = [[0.93, -0.28, 0.32], [0.78, -0.53, 0.5], [0.54, -0.73, 0.55]];
const VOIDREAVER_PATH2 = [0, 0.72, 0.32, 0.12, 0.4, 0.68, 0.32, 0.12, 0.8, 0.48, 0.14, 0.12];

model('7ee448df', 'Goldenstar Keycap', 'Voidreaver', 'body tooth fur face fang seam eye throat imp hollow paw cross', {
  fur: 'body', face: 'body', fang: 'tooth', throat: 'eye', paw: 'body', cross: 'seam',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 1.0;
  begin();
  add(wedge(x, y, z, 0.94, 0.2, 1.1, 0.06, 0.16), 0);
  if (dist() > 1) return dist() - 0.8;
  if (dist() < 0.06) swell(0.02 * sin(ax * 9 + v * 13 + 2 * sin(v * 8)));
  if (n > -0.4) {
    // Upper jaw with two nostrils on a lumpy snout.
    if (v > 0.2) {
      melt(egg(x, v - 0.94, n - 0.12, 0.84, 0.24, 0.42), 0.06, 0);
      melt(egg(ax - 0.16, v - 1.02, n - 0.46, 0.13, 0.08, 0.1), 0.05, 0);
      melt(tube(ax, v, n, VOIDREAVER_LIP), 0.05, 0);
      add(tube(ax, v, n, VOIDREAVER_PATH2), 9);
      const k = clamp(round((x + 0.125) / 0.25), -2, 3), a = 0.25 * k - 0.125, b = a * a;
      add(limb(x, v, n, a, 0.83 - 0.24 * b, 0.6 - 0.36 * b, a, 0.75 - 0.3 * b, 0.64 - 0.36 * b, 0.105, 0.075), 1);
    }
    // Lower jaw, open so wide that its teeth stand round the outside.
    melt(tube(ax, v, n, VOIDREAVER_JAW), 0.06, 0);
    for (const [a, b, c] of VOIDREAVER_SET1) add(egg(ax - a, v - b, n - c, 0.1, 0.115, 0.1), 1);
    // Fur.
    if (v > -0.4) { const d = tube(ax, v, n, VOIDREAVER_FUR); add(d < 0.08 ? (d - 0.03 * sin(ax * 26 + v * 30 + 1.5 * sin(v * 9 + n * 6))) * 0.8 : d, 2); }
  }
  if (n > 0) {
    // The muzzle: one broad band, seamed in the middle, over a row of teeth.
    const arc = v + 0.5 * ax * ax;
    add(smax(egg(x, v - 0.06, n - 0.08, 0.86, 0.66, 0.55), abs(arc - 0.19) - 0.25, 0.06), 3);
    // Its eyes bulge from the band's upper corners, half under the fur.
    add(box(ax - 0.69, v - 0.09, n - 0.36 + 0.5 * (ax - 0.69), 0.18, 0.15, 0.17, 0.12), 6);
    if (dist() < 0.05 && material() === 3) sink(min(abs(x) - 0.016, rect(x, abs(v - 0.2) - 0.07, 0.085, 0.016)), 0.035, 5, 0.012);
    add(egg(every(x, 6, 0.21), v + 0.11 + 0.5 * ax * ax, n - 0.6 + 0.42 * ax * ax, 0.095, 0.105, 0.09), 4);
    // Throat: a fat rounded arch, and the creature in it.
    add(egg(x, v + 0.52, n - 0.28, 0.5, 0.42, 0.44), 7);
    add(egg(x, v + 0.6, n - 0.66, 0.25, 0.25, 0.22), 8);
    add(limb(ax, v, n, 0.19, -0.76, 0.68, 0.25, -0.92, 0.7, 0.09, 0.05), 8);
    melt(egg(x, v + 0.71, n - 0.78, 0.13, 0.09, 0.1), 0.05, 8);
    carve(egg(x, v + 0.7, n - 0.9, 0.055, 0.05, 0.07), 0.02, 9);
    if (n > 0.7) sink(line(x, v, 0.06, -0.46, 0.16, -0.56, 0.014), 0.03, 9, 0.012);
    if (n > 0.7) sink(line(x, v, 0.06, -0.56, 0.16, -0.46, 0.014), 0.03, 9, 0.012);
  }
  // Stitched paws.
  if (v < -0.4) {
    add(egg(ax - 0.76, v + 0.92, n - 0.14, 0.21, 0.19, 0.2), 10);
    if (n > 0.1 && material() === 10) sink(min(abs(ax - 0.76 + v + 0.92), abs(ax - 0.76 - v - 0.92)) * 0.7 - 0.015, 0.03, 11, 0.012);
  }
  return max(dist(), -z);
}, { step: 0.66, defaults: { seam: '#2a2426', hollow: '#1a171a' } });

// --- Goldenstar Keycap: Nyxie --------------------------------------------------------------------------------------
// A wide-eyed little face under a horned beast's hide. The beast's bony nose hangs between the eyes, and two
// long bones are held up in front of the mouth.

const nyxieEdge = (ax) => 0.4 - 0.5 * ax * ax;
const NYXIE_BONE = [0.1, -0.4, 0.72, 0.1, 0.28, -0.44, 0.7, 0.065, 0.56, -0.55, 0.6, 0.065, 0.8, -0.64, 0.46, 0.085];

model('185a5ea0', 'Goldenstar Keycap', 'Nyxie', 'body horn root spike nose marrow nostril fringe face eye iris shine bone knuckle teeth cheek', {
  horn: 'body', root: 'horn', spike: 'horn', marrow: 'nose', nostril: 'marrow', knuckle: 'bone', teeth: 'fringe', cheek: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 1.0;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.12, 0.3, 0.14), 0);
  if (dist() > 1) return dist() - 0.8;
  if (v < -0.05 && n > 0.12) paint(-1, 15);
  // Horns at the top corners.
  if (v > 0.5) {
    add(limb(ax, v, n, 0.68, 0.86, 0.2, 0.71, 1.0, 0.32, 0.22, 0.19), 2);
    add(limb(ax, v, n, 0.71, 1.0, 0.34, 0.75, 1.13, 0.48, 0.175, 0.12), 1);
  }
  if (n > 0) {
    // The hide, its hem drawn up in the middle.
    const e = nyxieEdge(ax);
    add(smax(box(x, v - 0.4, n - 0.16, 0.93, 0.6, 0.36, 0.2), e - v, 0.06), 0);
    // Face, eyes and fringe.
    if (v < 0.4) {
      add(egg(x, v + 0.14, n - 0.12, 0.9, 0.56, 0.44), 8);
      add(egg(ax - 0.42, v + 0.01, n - 0.46, 0.25, 0.21, 0.13), 9);
      if (n > 0.4) {
        paint(disc(ax - 0.42, v + 0.01, 0.21, 0.175), 10);
        const p = x - 0.42 * sign(x);
        paint(min(disc(p + 0.04, v - 0.06, 0.1, 0.085), disc(p - 0.1, v + 0.09, 0.055)), 11);
      }
      melt(egg(x, v + 0.14, n - 0.55, 0.06, 0.05, 0.05), 0.04, 8);
      const g = v - e + 0.04 + 0.025 * sin(ax * 30), d = smax(smax(abs(g) - 0.085 - 0.16 * smooth(0.6, 0.9, ax), abs(n - 0.52 + 0.3 * ax * ax) - 0.1, 0.05), ax - 0.92, 0.05);
      add((d - 0.02 * sin(ax * 44 + v * 14)) * 0.75, 7);
    }
    // The beast's nose: a forked bone with a knob to each side.
    if (ax < 0.5 && v > -0.1) {
      add(egg(ax - 0.19, v - 0.42, n - 0.56, 0.17, 0.12, 0.13), 5);
      add(egg(ax - 0.21, v - 0.29, n - 0.58, 0.11, 0.06, 0.09), 6);
      add(ball(ax - 0.29, v - 0.45, n - 0.64, 0.095), 4);
      add(limb(x, v, n, 0, 0.7, 0.62, 0, 0.26, 0.76, 0.085, 0.11), 4);
      melt(ball(ax - 0.075, v - 0.74, n - 0.62, 0.075), 0.03, 4);
      melt(egg(x, v - 0.23, n - 0.76, 0.14, 0.11, 0.1), 0.05, 4);
      add(limb(x, v, n, 0, 0.88, 0.4, 0, 0.92, 0.68, 0.12, 0.05), 1);
    }
    add(limb(ax, v, n, 0.74, 0.42, 0.42, 0.79, 0.43, 0.56, 0.13, 0.1), 1);
    add(limb(ax, v, n, 0.78, 0.43, 0.54, 0.84, 0.44, 0.72, 0.085, 0.03), 3);
    if (v < -0.2) {
      // Cheeks, two rows of teeth, and the bones.
      add(egg(ax - 0.78, v + 0.6, n - 0.18, 0.25, 0.32, 0.36), 15);
      add(box(every(x, 6, 0.18), v + 0.64, n - 0.5, 0.082, 0.1, 0.1, 0.045), 14);
      add(box(every(x, 6, 0.17), v + 0.85, n - 0.42, 0.078, 0.1, 0.1, 0.045), 14);
      add(limb(ax, v, n, 0.12, -0.5, 0.68, 0.13, -0.74, 0.58, 0.075, 0.09), 13);
      add(tube(ax, v, n, NYXIE_BONE), 12);
      add(ball(ax - 0.16, v + 0.35, n - 0.7, 0.085), 12);
    }
  }
  return max(dist(), -z);
}, { step: 0.68, defaults: { eye: '#1c1a20', iris: '#2c2a32', shine: '#f6f4f0' } });

// --- Goldenstar Keycap: Gator --------------------------------------------------------------------------
// A cube of gator hide: scowling brows at the top corners, the long snout hanging down over somebody who grins
// out from under its teeth with two fangs of their own. Round studs run down both sides.

const GATOR_JAW = [0, 0.6, 0.24, 0.56, 0.42, 0.34, 0.6, 0.1, 0.55, -0.06, 0.4, -0.22, 0.2, -0.3, 0, -0.32];
const GATOR_TEETH = [[0.09, -0.32, 0.52], [0.27, -0.28, 0.49], [0.43, -0.18, 0.43], [0.55, -0.02, 0.35]];
const GATOR_BALLS = [[0.8, 0.12, 0.34, 0.19, 6], [0.76, -0.27, 0.35, 0.165, 7], [0.66, -0.68, 0.33, 0.115, 8], [0.36, -0.95, 0.27, 0.085, 9]];

model('5c749884', 'Goldenstar Keycap', 'Gator', 'body snout face tooth fang eye ball orb stud knob mouth crease', { snout: 'body', crease: 'body', fang: 'tooth', eye: 'body', orb: 'ball', stud: 'ball', knob: 'orb' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.14, 0.2, 0.16), 0);
  if (dist() > 0.62) return dist() - 0.49;
  if (n > -0.3) {
    // The hide rolls round the face in thick lobes.
    melt(tube(ax, v, n, [0.84, 0.3, 0.1, 0.17, 0.82, -0.3, 0.12, 0.17, 0.7, -0.76, 0.14, 0.18, 0.34, -1.0, 0.08, 0.12]), 0.08, 0);
    // Brows, high outside and low inside.
    melt(tube(ax, v, n, [0.26, 0.4, 0.42, 0.1, 0.48, 0.66, 0.42, 0.15, 0.76, 0.88, 0.26, 0.15]), 0.05, 0);
  }
  if (dist() < 0.08) {
    const q = abs(noise(x * 4.6, y * 4.6, z * 4.6, 4) - 0.5);
    swell(0.055 * min(1, q * 8) - 0.03);
    if (q < 0.028) paint(-1, 11);
  }
  if (n < -0.1) return dist();
  carve(egg(ax - 0.62, v - 0.49, n - 0.38, 0.2, 0.12, 0.14), 0.04, 11);
  add(egg(ax - 0.61, v - 0.48, n - 0.27, 0.14, 0.1, 0.1), 5);
  // Scales standing up along the ridge.
  add(egg(ax - 0.07, v - 0.62, n - 0.3, 0.07, 0.12, 0.13), 0);
  add(egg(x, v - 0.46, n - 0.44, 0.075, 0.12, 0.12), 0);
  // The face under the jaw.
  carve(max(smin(disc(x, v + 0.36, 0.56, 0.36), disc(x, v + 0.7, 0.32, 0.27), 0.12), 0.05 - n), 0.05, 10);
  add(egg(x, v + 0.36, n - 0.08, 0.53, 0.38, 0.32), 2);
  melt(egg(x, v + 0.66, n - 0.12, 0.33, 0.25, 0.26), 0.12, 2);
  melt(egg(x, v + 0.8, n - 0.24, 0.14, 0.11, 0.14), 0.08, 2);
  melt(egg(ax - 0.27, v + 0.42, n - 0.26, 0.17, 0.13, 0.13), 0.07, 2);
  melt(egg(x, v + 0.44, n - 0.36, 0.13, 0.07, 0.11), 0.03, 2);
  carve(tube(ax, v, n, [0, -0.63, 0.41, 0.035, 0.18, -0.6, 0.4, 0.04, 0.34, -0.47, 0.35, 0.035]), 0.03, 10);
  add(limb(ax, v, n, 0.21, -0.66, 0.42, 0.2, -0.52, 0.47, 0.065, 0.025), 4);
  // Snout: broad jaw, a ridge down the middle, a square nose at the tip.
  const s = min(slab(poly(ax, v, GATOR_JAW) - 0.02, n, -0.1, 0.46 - 0.14 * ax, 0.14), tube(x, v, n, [0, 0.6, 0.22, 0.14, 0, 0.34, 0.36, 0.18, 0, 0.12, 0.42, 0.22]));
  melt(s < 0.1 ? smin(s, box(x, v + 0.05, n - 0.44, 0.31, 0.2, 0.18, 0.13), 0.12) - 0.09 * smooth(-0.05, 0.35, v) * (noise(x * 7, v * 7, n * 7, 9) - 0.5) : s, 0.05, 1);
  if (material() === 1 && v > 0.36 + 0.4 * noise(x * 4, v * 4, 1, 2) - 0.2) paint(-1, 0);
  carve(ball(ax - 0.13, v + 0.04, n - 0.63, 0.055), 0.03, 10);
  if (v < 0.3) for (const [a, c, h] of GATOR_TEETH) add(limb(ax, v, n, a, c + 0.03, h - 0.08, a * 1.02, c - 0.115, h - 0.02, 0.088, 0.02), 3);
  if (v < 0.6) for (const [a, c, h, r, m] of GATOR_BALLS) add(egg(ax - a, v - c, n - h, r, r, r * 1.15), m);
  return dist();
}, { step: 0.62, defaults: { mouth: '#2a1614' } });

// --- Goldenstar Keycap: Hippy --------------------------------------------------------------------------
// A hippo with its mouth wide open and a scowling, tusked face inside. The pitted muzzle hangs over it like the peak
// of a cap; two great tusks and two studs stand in the lower jaw.

const HIPPY_MOUTH = [0, 0.36, 0.48, 0.3, 0.48, 0.0, 0.56, -0.36, 0.62, -0.6, 0.48, -0.76, 0, -0.8];
const HIPPY_PITS = [[0.0, 0.56], [0.17, 0.66], [-0.2, 0.64], [0.32, 0.5], [-0.36, 0.52], [0.14, 0.45], [-0.13, 0.42], [0.5, 0.62], [-0.5, 0.63], [0.52, 0.42], [-0.54, 0.41], [0.34, 0.71], [-0.36, 0.74]];

model('46115870', 'Goldenstar Keycap', 'Hippy', 'body muzzle jaw gum face brow eye fang tooth tusk stud spike stone bead', { muzzle: 'jaw', jaw: 'body', gum: 'jaw', tusk: 'spike', stud: 'tusk', bead: 'eye', stone: 'spike' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.14, 1.12, 0.18, 0.16), 0);
  if (dist() > 0.62) return dist() - 0.49;
  if (n > -0.4) {
    melt(egg(ax - 0.84, v - 0.88, n - 0.08, 0.16, 0.13, 0.16), 0.06, 0);
    melt(egg(ax - 0.76, v - 0.6, n - 0.14, 0.17, 0.17, 0.15), 0.1, 0);
  }
  if (dist() < 0.08) swell(0.07 * (noise(x * 4.5, y * 4.5, z * 4.5, 7) - 0.5));
  // Pebbles set in the hide of the flank.
  add(egg(ax - 0.98, y + 0.42, z - 0.36, 0.07, 0.12, 0.1), 12);
  add(egg(ax - 1.0, y + 0.1, z - 0.3, 0.06, 0.09, 0.08), 12);
  if (n < -0.2) return dist();
  add(ball(ax - 0.75, v - 0.62, n - 0.27, 0.075), 13);
  carve(max(poly(ax, v, HIPPY_MOUTH), -0.1 - n), 0.05, 3);
  // The jaw: a thick lip down both sides and round the front.
  add(tube(ax, v, n, [0.54, 0.24, 0.18, 0.1, 0.57, -0.06, 0.2, 0.11, 0.71, -0.46, 0.22, 0.12, 0.73, -0.74, 0.26, 0.16, 0.36, -0.9, 0.3, 0.17, 0, -0.92, 0.3, 0.17]) - 0.012 * sin(x * 13 + v * 9), 2);
  // The face in the mouth.
  add(egg(x, v + 0.21, n - 0.04, 0.43, 0.49, 0.34), 4);
  melt(egg(x, v + 0.52, n - 0.22, 0.25, 0.11, 0.15), 0.08, 4);
  melt(egg(ax - 0.22, v + 0.17, n - 0.3, 0.12, 0.09, 0.09), 0.06, 4);
  carve(egg(ax - 0.19, v + 0.05, n - 0.44, 0.12, 0.07, 0.1), 0.03, 4);
  add(egg(ax - 0.19, v + 0.075, n - 0.33, 0.1, 0.055, 0.09), 6);
  melt(limb(x, v, n, 0, 0.04, 0.38, 0, -0.14, 0.45, 0.05, 0.08), 0.05, 4);
  melt(egg(ax - 0.09, v + 0.16, n - 0.4, 0.055, 0.05, 0.06), 0.03, 4);
  carve(tube(ax, v, n, [0, -0.35, 0.42, 0.028, 0.16, -0.39, 0.38, 0.03, 0.27, -0.46, 0.3, 0.02]), 0.02, 3);
  add(limb(ax, v, n, 0.09, -0.02, 0.47, 0.36, 0.13, 0.42, 0.055, 0.08), 5);
  add(limb(ax, v, n, 0.23, -0.43, 0.36, 0.22, -0.31, 0.42, 0.075, 0.055), 7);
  // Muzzle, swollen and full of pits.
  const m = tube(ax, v, n, [0, 0.58, 0.36, 0.27, 0.28, 0.55, 0.34, 0.27, 0.48, 0.46, 0.28, 0.21]);
  if (m < 0.1) {
    melt(m, 0.08, 1);
    for (const [a, c] of HIPPY_PITS) carve(ball(x - a, v - c, n - 0.62 + 0.4 * a * a + 1.2 * (c - 0.57) ** 2, 0.055), 0.025, 1);
  } else add(m, 1);
  add(limb(ax, v, n, 0.45, 0.28, 0.42, 0.48, 0.15, 0.48, 0.09, 0.012), 8);
  add(limb(ax, v, n, 0.22, 0.3, 0.5, 0.23, 0.15, 0.57, 0.1, 0.012), 8);
  // Tusks with a groove or two, studs, and a horn standing out of each cheek.
  const g = limb(ax, v, n, 0.6, -0.74, 0.4, 0.66, -0.4, 0.56, 0.135, 0.045);
  add(g < 0.06 ? g - 0.008 * sin((ax - 0.62) * 48) : g, 9);
  add(ball(ax - 0.23, v + 0.86, n - 0.46, 0.085), 10);
  add(limb(ax, v, n, 0.76, 0.1, 0.24, 0.93, 0.13, 0.36, 0.15, 0.03), 11);
  return dist();
}, { step: 0.62, defaults: { eye: '#a81c18', fang: '#f1ece0', tooth: '#f1ece0' } });

// --- Goldenstar Keycap: Hornless -----------------------------------------------------------------------
// A stitched toy foal in a dragon hood: beads for teeth all round the opening, a swept fringe in five locks, wide-set eyes,
// a broad sewn muzzle, two paws at the corners and a small wing on each side.

const HORNLESS_BEADS = [[0.0, 0.5, 0.49], [0.205, 0.475, 0.47], [0.4, 0.4, 0.42], [0.57, 0.28, 0.36], [0.7, 0.12, 0.3]];
const HORNLESS_LOCKS = [[-0.4, 0.28, -0.57, 0.06, 0.15, 8], [-0.22, 0.32, -0.42, 0.0, 0.17, 9], [-0.02, 0.34, -0.24, -0.04, 0.17, 10], [0.2, 0.33, 0.0, -0.12, 0.2, 11], [0.38, 0.27, 0.56, 0.04, 0.17, 12]];
const HORNLESS_WING = [-0.42, 0.2, -0.24, 0.8, 0.0, 0.72, 0.42, 0.84, 0.3, 0.58, 0.46, 0.44, 0.24, 0.36, 0.28, 0.16, 0.0, 0.24];

model('a66f5fad', 'Goldenstar Keycap', 'Hornless', 'body face muzzle bead orb eye shine seam lock1 lock2 lock3 lock4 lock5 paw pad toe wing pupil belly', { muzzle: 'face', orb: 'eye', lock2: 'lock1', lock3: 'lock2', lock4: 'lock3', lock5: 'lock4', paw: 'body', toe: 'paw', wing: 'body', pupil: 'eye', belly: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.4, 1.24, 0.26, 0.3), hypot(x * 0.8, y * 0.8, (z - 0.4) * 0.7) - 0.99, 0.2), 0);
  if (dist() > 0.62) return dist() - 0.49;
  // Wing folded on the flank, frills at the back corners.
  if (ax > 0.8) add(smax(poly(y, z, HORNLESS_WING) - 0.02, abs(ax - 0.96) - 0.06 - 0.02 * sin(y * 16 - z * 8), 0.04), 16);
  if (y > 0.2) for (let i = 0; i < 3; i++) add(egg(ax - 0.84, y - 0.36 - 0.2 * i, z - 1.0 + 0.12 * i, 0.15, 0.12, 0.13), 0);
  if (n < -0.4) return dist();
  // Hood: big round eyes on top, a rolled hem round the opening.
  melt(egg(ax - 0.56, v - 0.76, n - 0.12, 0.26, 0.24, 0.22), 0.08, 0);
  add(egg(ax - 0.57, v - 0.75, n - 0.22, 0.19, 0.18, 0.16), 4);
  // The head fills the opening.
  add(box(x, v + 0.24, n - 0.06, 0.8, 0.74, 0.44, 0.4), 1);
  melt(egg(x, v + 0.52, n - 0.22, 0.72, 0.42, 0.4), 0.1, 1);
  add(tube(ax, v, n, [0, 0.64, 0.42, 0.09, 0.42, 0.57, 0.36, 0.09, 0.74, 0.3, 0.26, 0.09, 0.86, -0.08, 0.18, 0.09, 0.87, -0.56, 0.14, 0.09, 0.7, -0.96, 0.12, 0.09]), 0);
  if (n > 0.1) {
    const edge = v + 0.24 + 0.32 * x * x;
    if (material() === 1) {
      paint(edge, 2);
      paint(max(min(abs(edge) - 0.018, max(ax - 0.018, v + 0.02), max(abs(abs(v + 0.68) - 0.045) - 0.014, ax - 0.09)), -1.2 - v), 7);
    }
    carve(ball(ax - 0.3, v + 0.44, n - 0.62, 0.06), 0.03, 2);
    // Eyes, tall and shiny, right out at the sides.
    add(egg(ax - 0.62, v + 0.1, n - 0.37, 0.15, 0.2, 0.13), 5);
    if (material() === 5) {
      const ex = x - (x < 0 ? -0.6 : 0.6);
      paint(disc(ex, v + 0.1, 0.08, 0.12), 17);
      paint(min(disc(ex + 0.03, v + 0.0, 0.058, 0.065), disc(ex - 0.045, v + 0.19, 0.04)), 6);
    }
    for (const [a, c, h] of HORNLESS_BEADS) add(egg(ax - a, v - c, n - h, 0.105, 0.115, 0.1), 3);
    for (const [a, c, p, q, r, m] of HORNLESS_LOCKS) {
      const d = min(limb(x, v, n, a, c, 0.46 - 0.3 * a * a, a * 0.45 + p * 0.55, c * 0.45 + q * 0.55, 0.52 - 0.3 * a * a, r, r * 0.72), limb(x, v, n, a * 0.45 + p * 0.55, c * 0.45 + q * 0.55, 0.52 - 0.3 * a * a, p, q, 0.58 - 0.3 * p * p, r * 0.72, 0.015));
      add(d < 0.05 ? d - 0.006 * sin((x * (c - q) - v * (a - p)) / hypot(a - p, c - q) * 55) : d, m);
    }
  }
  if (v < -0.4) {
    // Paws with a pad in the middle and four toes.
    const px = ax - 0.8, pv = v + 0.86, pn = n - 0.42;
    add(egg(px, pv, pn, 0.24, 0.23, 0.2), 13);
    add(egg(px, pv + 0.05, pn - 0.13, 0.12, 0.11, 0.1), 14);
    for (let i = 0; i < 4; i++) { const t = 0.35 + i * 0.81; add(ball(px - 0.21 * cos(t), pv - 0.2 * sin(t), pn - 0.1, 0.07), 15); }
    add(tube(ax, v, n, [0, -1.04, 0.16, 0.13, 0.44, -1.0, 0.12, 0.13]), 18);
  }
  return max(dist(), -z);
}, { step: 0.62, defaults: { bead: '#f1efec', eye: '#3a2a44', shine: '#ffffff', seam: '#4a4346', pad: '#2c2430', lock1: '#3a3440' } });

// --- Goldenstar Keycap: Nethervore ---------------------------------------------------------------------
// A rotting ape throwing its head back to howl. Flat wrinkled nose, staring eyes in swollen rims, a ragged ring of hair
// with resin bubbles stuck in it, and a mouth that takes up the whole lower half.

const NETHER_TEETH = [[0.105, -0.41, 0.52, 0.088, 0.13], [0.315, -0.41, 0.48, 0.088, 0.13], [0.5, -0.5, 0.42, 0.088, 0.125], [0.65, -0.65, 0.37, 0.095, 0.1], [0.66, -0.86, 0.35, 0.1, 0.095]];

model('6bd7c2ea', 'Goldenstar Keycap', 'Nethervore', 'body fur nose lip rim eye gum tooth maw bubble', { fur: 'body', nose: 'body', lip: 'body', rim: 'body', maw: 'bubble' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.16, 0.14, 0.26), 1);
  if (dist() > 0.7) return dist() - 0.56;
  // Hair in curling tufts, all over the back and round the face.
  if (n < 0.3 && dist() < 0.14) { const q = 2.6 * sin(z * 6 + y * 5); swell(0.055 * sin(x * 15 + q) * sin(y * 13 - z * 11 + q) + 0.03 * sin((x + y + z) * 26)); }
  add(egg(ax - 0.92, y - 0.12, z - 0.62, 0.16, 0.32, 0.3), 9);
  add(ball(ax - 0.62, y - 0.72, z - 1.12, 0.19), 9);
  if (n < -0.4) return dist();
  // Skull and the great overhanging upper lip.
  add(egg(x, v - 0.38, n - 0.08, 0.74, 0.5, 0.36), 0);
  melt(egg(x, v - 0.08, n - 0.24, 0.76, 0.3, 0.32), 0.14, 0);
  melt(limb(ax, v, n, 0.76, -0.1, 0.12, 0.78, -0.86, 0.16, 0.17, 0.17), 0.1, 0);
  if (n > -0.1) {
    // Folds from the brow down beside the nose.
    melt(tube(ax, v, n, [0.1, 0.78, 0.38, 0.06, 0.2, 0.56, 0.47, 0.065, 0.36, 0.28, 0.5, 0.065, 0.62, 0.08, 0.42, 0.06]), 0.04, 0);
    melt(tube(ax, v, n, [0.2, 0.84, 0.32, 0.07, 0.52, 0.8, 0.28, 0.08, 0.76, 0.56, 0.16, 0.08]), 0.05, 0);
    if (dist() < 0.05 && v > 0.1 && material() === 0) swell(0.012 * sin((ax * 1.6 + v) * 24));
    carve(egg(ax - 0.44, v - 0.5, n - 0.5, 0.21, 0.16, 0.18), 0.04, 4);
    add(hypot(disc((ax - 0.44) * 0.97 - (v - 0.5) * 0.24, (v - 0.5) * 0.97 + (ax - 0.44) * -0.24, 0.2, 0.145), n - 0.42) - 0.05, 4);
    add(egg(ax - 0.44, v - 0.5, n - 0.33, 0.19, 0.15, 0.12), 5);
    // Nose, flat and flared.
    melt(egg(x, v - 0.4, n - 0.46, 0.17, 0.2, 0.12), 0.08, 2);
    melt(tube(ax, v, n, [0, 0.33, 0.58, 0.085, 0.16, 0.3, 0.55, 0.09, 0.25, 0.22, 0.5, 0.065]), 0.05, 2);
    carve(egg(ax - 0.13, v - 0.2, n - 0.6, 0.075, 0.055, 0.1), 0.03, 6);
    // Mouth: a rolled lip, wet gum, teeth on three sides.
    carve(max(rect(x, v + 0.72, 0.58, 0.44, 0.24), -0.16 - n), 0.05, 6);
    add(egg(x, v + 0.84, n + 0.04, 0.5, 0.38, 0.26), 8);
    add(tube(ax, v, n, [0, -0.27, 0.44, 0.115, 0.4, -0.3, 0.38, 0.115, 0.7, -0.46, 0.27, 0.11, 0.73, -0.88, 0.23, 0.11]), 6);
    add(tube(ax, v, n, [0, -0.09, 0.55, 0.075, 0.42, -0.1, 0.47, 0.075, 0.78, -0.24, 0.29, 0.08, 0.88, -0.56, 0.2, 0.08, 0.86, -0.94, 0.18, 0.09]), 3);
    for (const [a, c, h, p, q] of NETHER_TEETH) add(egg(ax - a, v - c, n - h, p, q, 0.1), 7);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Goldenstar Keycap: Nethervore: Vessel -------------------------------------------------------------
// The doll that climbed out of the ape: a stuffed head sewn from scraps with one button for an eye, a small horn, a wild
// mane down one side and a skull stuck to the other. Two stubby legs, sitting in molten metal with three beads of resin.

const VESSEL_LOCKS = [
  [[-0.56, 0.8, 0.2, 0.03, -0.42, 0.92, 0.2, 0.1, -0.18, 0.9, 0.28, 0.13, 0.0, 0.76, 0.46, 0.04], 5], [[-0.24, 1.08, 0.3, 0.03, -0.08, 0.98, 0.26, 0.12, 0.14, 0.92, 0.26, 0.13], 6],
  [[0.24, 1.08, 0.34, 0.03, 0.36, 0.92, 0.3, 0.13, 0.56, 0.76, 0.34, 0.13, 0.6, 0.58, 0.48, 0.04], 5], [[0.5, 0.84, 0.18, 0.12, 0.76, 0.6, 0.24, 0.14, 0.86, 0.36, 0.26, 0.11, 0.78, 0.2, 0.44, 0.03], 6],
  [[0.72, 0.46, 0.38, 0.1, 0.9, 0.18, 0.24, 0.14, 0.92, -0.08, 0.26, 0.11, 0.8, -0.24, 0.4, 0.03], 5], [[0.92, 0.0, 0.1, 0.13, 0.98, -0.24, 0.12, 0.11, 0.92, -0.46, 0.18, 0.03], 6],
];
const VESSEL_TORN = [0.08, 0.6, 0.24, 0.76, 0.66, 0.6, 0.72, 0.24, 0.62, 0.3, 0.54, 0.36, 0.44, 0.37, 0.36, 0.34, 0.28, 0.44, 0.18, 0.42, 0.18, 0.54];
const VESSEL_SCRAP = [0.1, -0.3, 0.24, -0.24, 0.42, -0.27, 0.46, -0.42, 0.16, -0.46];

model('aa4c2946', 'Goldenstar Keycap', 'Nethervore - Vessel', 'body patch stitch button thread hair lock horn skull goo orb', { patch: 'body', lock: 'hair', horn: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.82, 0.3, 0, 0.5), 9);
  if (z < 0.9) { const i = round(atan2(y, x) * 1.75), a = i / 1.75, k = square(x, y) / (hypot(x, y) + 1e-6); melt(ball(x * k - 0.8 * cos(a), y * k - 0.8 * sin(a), z - 0.36 - 0.1 * sin(i * 2.3) + (abs(sin(a)) > 0.3 ? 0.2 : 0), 0.27), 0.05, 9); }
  if (dist() > 1.4) return dist() - 1;
  // Metal, poured round in fat lumps.
  if (z < 1.1) {
    const g = tube(ax, v, n, [0.3, -0.98, 0.12, 0.15, 0.6, -0.84, 0.18, 0.16, 0.82, -0.5, 0.12, 0.17, 0.86, -0.1, -0.1, 0.16]);
    melt(g < 0.15 ? g - 0.05 * sin(ax * 13 + 2) * sin(v * 15) : g, 0.08, 9);
  }
  if (n > -0.5) {
    // Legs.
    const l = box(ax - 0.21, v + 0.66, n - 0.34, 0.2, 0.25, 0.2, 0.15);
    add(l, 0);
    if (l < 0.03 && n > 0.4) paint(min(rect(ax - 0.21, every(v + 0.66, 3, 0.14), 0.055, 0.022), rect(ax - 0.38, v + 0.64, 0.022, 0.05)), 2);
  }
  // Head, a cushion a little wider than tall.
  const h = egg(x, v - 0.14, n - 0.26, 0.74, 0.6, 0.54);
  add(h, 0);
  if (n > 0.2 && h < 0.04) {
    const w = x + 0.05 - 0.12 * (v - 0.1), e = v + 0.16 - 0.14 * x * x;
    paint(min(poly(x, v, VESSEL_TORN), poly(x, v, VESSEL_SCRAP)), 1);
    if (min(abs(w), x > 0 ? abs(e) : 9) < 0.02) swell(-0.025);
    paint(min(rect(w, every(v - 0.14, 6, 0.175), 0.06, 0.023), max(rect(every(x - 0.38, 3, 0.2), e, 0.023, 0.055), -x), rect(every(x + 0.44, 3, 0.17), v - 0.5 - 0.25 * x, 0.023, 0.05)), 2);
  }
  if (n > 0.1) {
    // The button.
    const bu = x - 0.41, bv = v - 0.1, bn = n - 0.68 + 0.4 * bu, r = hypot(bu, bv);
    add(smax(r - 0.215, abs(bn) - 0.06, 0.04), 3);
    add(hypot(r - 0.18, bn - 0.05) - 0.04, 3);
    add(min(limb(abs(bu), bv, bn, 0, 0, 0.07, 0.07, 0, 0.05, 0.026), limb(bu, abs(bv), bn, 0, 0, 0.07, 0, 0.07, 0.05, 0.026)), 4);
  }
  // Mane, twisted into thick strands, and the horn in it.
  if (x > -0.85 && v > -0.75) for (const [p, m] of VESSEL_LOCKS) { const d = tube(x, v, n, p); add(d < 0.06 ? d - 0.022 * sin((x * 0.75 + v) * 40 + n * 16) : d, m); }
  const q = limb(x, v, n, 0.12, 0.84, 0.42, 0.16, 1.14, 0.6, 0.14, 0.025);
  add(q < 0.05 ? q - 0.012 * sin(v * 60 + x * 20) : q, 7);
  // Skull.
  add(ball(x + 0.52, v - 0.6, n - 0.42, 0.15), 8);
  add(egg(x + 0.4, v - 0.5, n - 0.52, 0.1, 0.08, 0.09), 8);
  add(egg(x + 0.95, v + 0.16, n - 0.2, 0.225, 0.225, 0.23) - 0.02 * sin(x * 14) * sin(v * 12 + 1), 10);
  add(egg(x - 0.95, v - 0.42, n + 0.06, 0.225, 0.225, 0.23) - 0.02 * sin(x * 14) * sin(v * 12 + 1), 10);
  add(egg(x - 0.72, v + 0.6, n - 0.46, 0.25, 0.24, 0.24) - 0.02 * sin(x * 14) * sin(v * 12 + 1), 10);
  return max(dist(), -z);
}, { name: 'Nethervore: Vessel', step: 0.62, defaults: { thread: '#d8d6d2' } });

// --- Goldenstar Keycap: Cobracorn ----------------------------------------------------------------------
// The stitched foal dressed as a snake charmer's snake: a cobra lies over its head with the tongue hanging down between
// its eyes, a thick fringe under it, scales down both cheeks, bandaged paws and a rose behind one ear.

const COBRA_HEAD = [0, 0.18, 0.18, 0.22, 0.36, 0.38, 0.6, 0.48, 0.82, 0.5, 0.8, 0.86, 0, 0.96];
const COBRA_TONGUE = [-0.05, 0.16, 0.66, 0.06, -0.06, -0.02, 0.62, 0.065, 0.08, -0.1, 0.63, 0.062, 0.24, -0.15, 0.62, 0.058, 0.27, -0.28, 0.63, 0.054, 0.1, -0.42, 0.67, 0.045, 0.0, -0.44, 0.68, 0.02];

model('908a2313', 'Goldenstar Keycap', 'Cobracorn', 'body muzzle hood fringe tongue eye lash pupil shine seam paw cuff robe rose leaf gem snake', { muzzle: 'body', paw: 'muzzle', robe: 'hood' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.32, 1.2, 0.18, 0.24), hypot(x * 0.8, y * 0.8, (z - 0.4) * 0.7) - 1.0, 0.16), 2);
  if (dist() > 0.74) return dist() - 0.6;
  if (dist() < 0.05 && n < 0.2) swell(0.045 * scales(ax > abs(y) ? y : x, z, 0.3, 0.24) - 0.03);
  if (n < -0.4) return dist();
  // Face: one soft block, bulging at the muzzle.
  add(box(x, v + 0.24, n - 0.06, 0.8, 0.76, 0.42, 0.32), 0);
  melt(egg(x, v + 0.52, n - 0.2, 0.74, 0.42, 0.4), 0.1, 0);
  const edge = v + 0.27 + 0.3 * x * x;
  if (n > 0.1 && material() === 0) {
    paint(edge, 1);
    const st = min(max(abs(abs(v + 0.7) - 0.05) - 0.016, ax - 0.09), max(abs(abs(ax - 0.62) - 0.05) - 0.016, abs(edge) - 0.08));
    if (dist() < 0.04) { paint(min(max(abs(edge) - 0.02, ax - 0.76), ax - 0.018, st) + (v > 0.2 ? 1 : 0), 9); if (material() === 9) swell(-0.02); }
    carve(ball(ax - 0.28, v + 0.46, n - 0.62, 0.065), 0.03, 1);
  }
  // Scaly edge of the hood.
  const t = tube(ax, v, n, [0.6, 0.6, 0.26, 0.12, 0.86, 0.36, 0.2, 0.12, 0.92, -0.1, 0.16, 0.115, 0.88, -0.62, 0.14, 0.1]);
  add(t < 0.06 ? t - 0.022 * sin(v * 34) * sin(ax * 26 + n * 22) : t, 2);
  if (n > 0) {
    // Fringe.
    const f = smax(rect(x, v - 0.34 + 0.1 * x * x, 0.83, 0.22 + 0.035 * sin(ax * 19 + 1), 0.06), n - 0.62 + 0.3 * x * x + 0.5 * max(0, 0.24 - v), 0.12);
    add(f < 0.06 ? f - 0.012 * sin(ax * 38 + 3 * sin(ax * 9) + v * 4) : f, 3);
    // Eyes in a painted lid with a wing to it.
    add(egg(ax - 0.57, v + 0.11, n - 0.38, 0.175, 0.165, 0.12), 5);
    if (material() === 5) {
      const ex = x - (x < 0 ? -0.55 : 0.55);
      paint(disc(ex, v + 0.11, 0.055, 0.07), 7);
      paint(min(disc(ex + 0.05, v + 0.05, 0.045), disc(ex - 0.06, v + 0.19, 0.03)), 8);
    }
    add(hypot(disc(ax - 0.57, v + 0.11, 0.18, 0.165), n - 0.42 + 0.3 * (ax - 0.57)) - 0.04, 6);
    add(tube(ax, v, n, [0.6, 0.06, 0.45, 0.05, 0.74, 0.03, 0.4, 0.055, 0.86, 0.11, 0.3, 0.02]), 6);
    add(limb(ax, v, n, 0.44, -0.2, 0.46, 0.34, -0.27, 0.48, 0.04, 0.015), 6);
    // Out of the corner of its mouth, a tongue of its own.
    carve(tube(x, v, n, [-0.5, -0.62, 0.52, 0.03, -0.38, -0.7, 0.56, 0.035, -0.28, -0.64, 0.6, 0.03]), 0.02, 9);
    add(min(limb(x, v, n, -0.34, -0.72, 0.56, -0.24, -0.58, 0.64, 0.04), limb(x, v, n, -0.24, -0.58, 0.64, -0.14, -0.55, 0.64, 0.03, 0.015)), 4);
    // The snake: a broad flat head whose blunt nose hangs over the fringe, eyes at the sides.
    const c = smin(slab(poly(ax, v, COBRA_HEAD) - 0.03, n, -0.1, 0.62 - 0.26 * ax, 0.16), egg(x, v - 0.42, n - 0.5, 0.34, 0.35, 0.26), 0.08);
    add(c < 0.06 ? c - 0.035 * smooth(0.3, 0.6, v) * (scales(x, v, 0.2, 0.17) - 0.5) : c, 2);
    if (n > 0.5) carve(ball(ax - 0.1, v - 0.2, n - 0.71, 0.04), 0.02, 9);
    melt(limb(ax, v, n, 0.2, 0.44, 0.7, 0.42, 0.64, 0.52, 0.05, 0.08), 0.05, 2);
    add(egg(ax - 0.33, v - 0.42, n - 0.59, 0.095, 0.08, 0.09), 16);
    add(tube(x, v, n, COBRA_TONGUE), 4);
    add(limb(x, v, n, 0.08, -0.43, 0.68, 0.05, -0.54, 0.68, 0.04, 0.018), 4);
  }
  if (v > 0.2 && x < 0.3) {
    // Rose, two leaves, two gems.
    const p = x + 0.5, q = v - 0.86, rr = hypot(p, q);
    add(egg(p, q, n - 0.36, 0.25, 0.23, 0.17) - (rr < 0.4 ? 0.03 * sin(rr * 42 + 1.4 * sin(atan2(q, p) * 3)) : 0), 13);
    add(egg((x + 0.76) * 0.8 + (v - 0.66) * 0.6, (v - 0.66) * 0.8 - (x + 0.76) * 0.6, n - 0.42, 0.1, 0.16, 0.07), 14);
    add(egg((x + 0.18) * 0.8 - (v - 0.88) * 0.6, (v - 0.88) * 0.8 + (x + 0.18) * 0.6, n - 0.48, 0.16, 0.1, 0.09), 14);
    add(ball(x + 0.22, v - 0.66, n - 0.62, 0.105), 15);
    add(ball(x + 0.06, v - 0.58, n - 0.7, 0.075), 15);
  }
  if (v < -0.4) {
    // Bandaged paws in wide cuffs.
    const px = ax - 0.8, pv = v + 0.84, pn = n - 0.42;
    add(egg(px, pv, pn, 0.19, 0.19, 0.2), 10);
    if (material() === 10 && pn > 0) paint(min(line(px, pv, -0.07, -0.07, 0.07, 0.07, 0.018), line(px, pv, -0.07, 0.07, 0.07, -0.07, 0.018)), 9);
    add(hypot(hypot(px, pv) - 0.18, pn + 0.06) - 0.06, 11);
    add(egg(px, pv + 0.02, pn + 0.2, 0.22, 0.22, 0.18), 12);
    add(tube(ax, v, n, [0, -1.02, 0.2, 0.13, 0.5, -0.99, 0.16, 0.13]) - 0.015 * sin(x * 30), 12);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { pupil: '#1c1a22', shine: '#ffffff', seam: '#2a2830' } });

// --- Goldenstar Keycap: Automaton Unikorn --------------------------------------------------------------
// The little unicorn taken apart: a cracked doll face under a big curl, and below it a smooth muzzle plate with three
// round windows that show the gears. Cat ears, a ringed horn, a plaited mane and a studded clip at each cheek.

const UNIKORN_HAIR = [
  [[0.3, 0.9, 0.14, 0.17, 0.62, 0.78, 0.18, 0.17, 0.84, 0.5, 0.12, 0.14, 0.92, 0.26, 0.04, 0.12], 3, 1],
  [[-0.08, 0.92, 0.3, 0.15, -0.34, 0.86, 0.38, 0.17, -0.44, 0.66, 0.44, 0.14, -0.34, 0.5, 0.46, 0.1, -0.18, 0.46, 0.44, 0.03], 2, 0],
  [[0.06, 0.92, 0.3, 0.16, 0.34, 0.84, 0.4, 0.18, 0.2, 0.62, 0.46, 0.13, 0.28, 0.48, 0.48, 0.1, 0.46, 0.5, 0.42, 0.04], 3, 0],
];
const UNIKORN_LASH = [[0.35, 0.95], [0.75, 0.7], [0.98, 0.3]];
const UNIKORN_HOLES = [[0, -0.1, 0.29, 0.26], [0.36, -0.53, 0.29, 0.25]];

model('69f8d326', 'Goldenstar Keycap', 'Automaton Unikorn', 'body mask hair curl horn ear inner eye pupil lash gear clip stud mane plait belly', { mask: 'body', curl: 'hair', ear: 'body', inner: 'hair', lash: 'pupil', mane: 'hair', plait: 'mane', stud: 'horn', belly: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.12, 0.22, 0.22), 0);
  if (dist() > 0.86) return dist() - 0.72;
  // Plaited mane down the sides and back.
  for (let i = 0; i < 5; i++) { const d = egg(ax - 0.95, y - 0.62 + 0.3 * i, z - 0.94 + 0.13 * i, 0.12, 0.2, 0.19); add(d < 0.05 ? d - 0.012 * sin(y * 40 + z * 30) : d, i % 2 ? 14 : 13); }
  if (y > 0.4) { const d = box(x, y - 0.74, z - 0.62, 0.8, 0.2, 0.46, 0.18); add(d < 0.05 ? d - 0.03 * sin(x * 22) : d, 13); }
  if (n < -0.4) return dist();
  // Ears.
  const eu = ax - 0.76, ev = v - 0.92, e = smax(abs(eu - 0.12 * ev) * 0.84 + 0.54 * ev - 0.12, -ev - 0.24, 0.05);
  add(smax(e, abs(n - 0.18) - 0.1, 0.05), 5);
  if (n > 0.2) paint(e + 0.07, 6);
  if (n > 0) {
    // Eyes, with lashes drawn round them.
    if (v > -0.35) {
      add(egg(ax - 0.58, v - 0.17, n - 0.22, 0.25, 0.235, 0.12), 9);
      add(egg(ax - 0.57, v - 0.16, n - 0.26, 0.185, 0.185, 0.12), 7);
      if (material() === 7) { const ex = x - (x < 0 ? -0.55 : 0.55); paint(disc(ex, v - 0.15, 0.07), 8); paint(min(disc(ex + 0.06, v - 0.24, 0.05), disc(ex - 0.06, v - 0.07, 0.03)), 12); }
      for (const [p, q] of UNIKORN_LASH) add(limb(ax, v, n, 0.58 + 0.2 * p, 0.17 + 0.19 * q, 0.3, 0.58 + 0.34 * p, 0.17 + 0.33 * q, 0.34, 0.035, 0.015), 9);
    }
    // Muzzle plate and its three windows.
    const plate = smax(egg(x, v + 0.52, n - 0.1, 0.84, 0.6, 0.42), v - 0.02 + 0.22 * x * x, 0.04);
    add(plate, 1);
    let hole = 9;
    for (const [a, c, p, q] of UNIKORN_HOLES) hole = min(hole, disc(ax - a, v - c, p, q));
    if (hole < 0.1) {
      carve(max(hole, 0.16 - n), 0.04, 10);
      if (hole < 0) {
        const mid = ax < 0.3 && v > -0.31, gx = mid ? x + 0.05 : ax - 0.42, gv = mid ? v + 0.17 : v + 0.58, r = hypot(gx, gv), a = atan2(gv, gx);
        add(max(r - 0.15 - 0.022 * sin(a * 9), hole + 0.01, abs(n - 0.2) - 0.1) * 0.8, 10);
        add(max(hypot(gx - 0.13, gv - 0.17) - 0.11 - 0.02 * sin(atan2(gv - 0.17, gx - 0.13) * 8), hole + 0.01, abs(n - 0.17) - 0.08) * 0.8, 10);
        if (r < 0.1) carve(max(abs(r - 0.065) - 0.022, 0.26 - n), 0.01, 10);
      }
    }
    if (v > 0.05) for (const [p, m, both] of UNIKORN_HAIR) { const d = tube(both ? ax : x, v, n, p); add(d < 0.05 ? d - 0.012 * sin((both ? ax : x) * 34 + v * 16) : d, m); }
  } else add(tube(ax, v, n, UNIKORN_HAIR[0][0]), 3);
  if (v > 0.4) { const h = limb(x, v, n, -0.04, 0.84, 0.42, -0.07, 1.16, 0.62, 0.135, 0.035); add(h < 0.05 ? h - 0.016 * sin((v * 0.8 + n * 0.55) * 52) : h, 4); }
  // Clips.
  const cu = (ax - 0.86) * 0.92 + (v + 0.5) * 0.4, cv = (v + 0.5) * 0.92 - (ax - 0.86) * 0.4;
  add(box(cu, cv, n - 0.3, 0.13, 0.25, 0.12, 0.09), 11);
  add(ball(cu, abs(cv) - 0.115, n - 0.41, 0.06), 12);
  if (v < -0.8) add(tube(ax, v, n, [0, -1.04, 0.16, 0.13, 0.55, -1.0, 0.12, 0.13]) - 0.025 * sin(x * 26), 15);
  return max(dist(), -z);
}, { step: 0.6, defaults: { pupil: '#1d1b20', gear: '#8a8a8c' } });

// --- Goldenstar Keycap: Automaton Nawa -----------------------------------------------------------------
// A boxy robot cat: a painted forehead plate that ends in a scalloped moustache, two flat button eyes, a horn, studs and tags
// round the top, and two great turbines where the cheeks should be with a ribbed hose between them.

model('9db1cccb', 'Goldenstar Keycap', 'Automaton Nawa', 'body plate horn eye pupil lash stud pin tag disc wheel hub gear hose', { tag: 'plate', pin: 'eye', stud: 'eye', lash: 'plate', wheel: 'pupil', hub: 'disc', gear: 'disc', hose: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.2, 1.12, 0.2, 0.18), 0);
  if (dist() > 0.9) return dist() - 0.76;
  // The plate wraps over the back.
  if (v > 0.1 && dist() < 0.1 && n < 0.1) { swell(0.03 * smooth(0.12, 0.16, v)); paint(0.14 - v, 1); }
  // Striped tags at the sides.
  add(box(ax - 1.0, y - 0.05, z - 0.66, 0.07, 0.15, 0.2, 0.04), 8);
  add(box(ax - 0.99, y + 0.42, z - 0.42, 0.06, 0.13, 0.16, 0.04), 8);
  if (n < -0.4) return dist();
  if (n > 0) {
    // Turbines.
    const p = ax - 0.45, q = v + 0.52, r = hypot(p, q), a = atan2(q, p);
    add(smax(r - 0.41, abs(n - 0.2) - 0.16, 0.05), 9);
    if (r < 0.5) {
      carve(max(r - 0.33, 0.3 - n), 0.02, 12);
      const t = round((a + 0.4) / (PI / 2)) * (PI / 2) - 0.4;
      add(smax(max(r - 0.31, 0.1 - hypot(p - 0.31 * cos(t), q - 0.31 * sin(t)), 0.05 - abs(p * sin(t) - q * cos(t)) - max(0, 0.22 - r) * 3), abs(n - 0.3) - 0.07, 0.03), 10);
      add(egg(p, q, n - 0.38, 0.1, 0.1, 0.07), 11);
      add(hypot(hypot(p * 0.8 - q * 0.6 - 0.2, q * 0.8 + p * 0.6) - 0.045, n - 0.37) - 0.022, 11);
      add(hypot(hypot(p * 0.8 - q * 0.6 + 0.2, q * 0.8 + p * 0.6) - 0.045, n - 0.37) - 0.022, 11);
    }
    add(ball(ax - 0.88, v + 0.05, n - 0.2, 0.05), 11);
    // Hose, and the wheels showing at the bottom.
    const h = limb(x, v, n, 0, -0.1, 0.32, 0, -0.68, 0.3, 0.085);
    add(h < 0.05 ? h - 0.02 * sin(v * 62) : h, 13);
    // Forehead plate.
    const f = min(max(rect(x, v - 0.55, 0.9, 0.52, 0.12), -9), disc(x, v + 0.12, 0.17, 0.17), disc(ax - 0.26, v + 0.02, 0.17, 0.15));
    add(smax(f, abs(n - 0.24) - 0.19, 0.06), 1);
    // Eyes.
    const ex = ax - 0.31, ev = v - 0.3, er = hypot(ex, ev);
    add(smax(poly(ax, v, [0.38, 0.5, 0.64, 0.56, 0.52, 0.26]) - 0.015, abs(n - 0.4) - 0.08, 0.03), 5);
    add(smax(er - 0.19, abs(n - 0.42) - 0.09, 0.03), 3);
    if (er < 0.15 && n > 0.4) sink(er - 0.13, 0.025, 4);
    // Studs along the top and sides.
    for (const [a1, c1, h1] of [[0.52, 0.86, 0.3], [0.87, 0.46, 0.26]]) {
      const s = hypot(ax - a1, v - c1);
      add(box((ax - a1) * 0.9 - (v - c1 - 0.1) * 0.43, (v - c1 - 0.1) * 0.9 + (ax - a1) * 0.43, n - h1 + 0.04, 0.12, 0.13, 0.08, 0.03), 8);
      add(smax(s - 0.125, abs(n - h1 - 0.05) - 0.11, 0.04), 6);
      add(hypot(s - 0.06, n - h1 - 0.16) - 0.032, 6);
      if (s < 0.045) paint(-1, 7);
    }
  }
  const h = limb(x, v, n, 0, 0.78, 0.36, 0, 1.14, 0.7, 0.19, 0.035);
  add(h < 0.05 ? h - 0.02 * sin((v * 0.75 + n * 0.65) * 46) : h, 2);
  if (v < -0.6) {
    const gr = hypot(ax - 0.46, v + 1.0);
    add(smax(gr - 0.2 - 0.02 * sin(atan2(v + 1.0, ax - 0.46) * 12), abs(n - 0.05) - 0.14, 0.03), 12);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Goldenstar Keycap: Monkey King -----------------------------------------------------------------
// The king roaring up out of a bare square tile: two great pairs of fangs, gems for eyes, a mane of curling
// locks, and a circlet with cheek guards whose forked crest stands high over the brow.

const roarLocks = Array.from({ length: 11 }, (_, i) => {
  const a = -2.62 + i * 0.32, s = a < -PI / 2 ? -1 : 1, r = 0.62, R = 0.93 + 0.06 * sin(i * 2.7), t = a + s * 0.2;
  return [r * cos(a), r * sin(a) - 0.05, R * cos(t), R * sin(t) - 0.02, 0.17 + 0.02 * sin(i * 3.9)];
});
const roarSpikes = Array.from({ length: 9 }, (_, i) => { const a = 0.25 + (i * (PI - 0.5)) / 8, R = 0.86 + 0.05 * sin(i * 4.1); return [0.6 * cos(a), 0.6 * sin(a), R * cos(a), R * sin(a)]; });
const roarCrest = [0, 0.47, 0.6, 0.1, 0.13, 0.66, 0.64, 0.1, 0.22, 0.84, 0.64, 0.08, 0.23, 1.0, 0.6, 0.075, 0.34, 1.12, 0.55, 0.085];
const roarGuard = [0.5, 0.42, 0.34, 0.05, 0.66, 0.16, 0.26, 0.06, 0.63, -0.1, 0.32, 0.06, 0.46, -0.28, 0.42, 0.035];

model('7982998d', 'Goldenstar Keycap', 'Monkey King', 'body tile crest muzzle fang eye mouth', { tile: 'body', crest: 'body', muzzle: 'body', fang: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04, Z = z - 0.84, v = Y * C + Z * S, n = Z * C - Y * S, h = hypot(x, v);
  begin();
  add(box(x, y, z - 0.17, 0.98, 0.98, 0.17, 0.04), 1);
  const near = egg(x, v - 0.1, n - 0.14, 1.12, 1.16, 0.86);
  if (near > 0.12) return min(dist(), near);
  add(egg(x, y - 0.12, z - 0.42, 0.78, 0.78, 0.5), 0);
  melt(egg(x, v - 0.04, n - 0.02, 0.66, 0.68, 0.58), 0.1, 0);
  let far = 9;
  // The mane: locks that curl off sideways, each with grooves along it, and short spikes over the crown.
  if (n > 0.48) far = n - 0.38;
  else if (h > 0.42) {
    const t = atan2(v, x), i = clamp(round(((t > 1.6 ? t - 2 * PI : t) + 2.62) / 0.32), 0, 10), j = clamp(round((t - 0.25) / 0.33), 0, 8);
    for (let k = max(0, i - 1); k < min(11, i + 2); k++) { const [a, b, c, d, r] = roarLocks[k], e = limb(x, v, n, a, b, 0.2, c, d, -0.02 - 0.2 * max(0, d + 0.4), r, 0.035); add(e < 0.12 ? e - 0.012 * sin((x * d - v * c) * 34) : e, 0); }
    if (v > 0) for (let k = max(0, j - 1); k < min(9, j + 2); k++) { const [a, b, c, d] = roarSpikes[k]; add(limb(x, v, n, a, b, 0.06, c, d, -0.02, 0.1, 0.02), 0); }
    if (material() === 0 && dist() < 0.05 && h > 0.5) swell(0.018 * sin(atan2(x, v) * 22 + 6 * sin(h * 8)));
  }
  const face = egg(x, v + 0.12, n - 0.4, 0.74, 0.82, 0.56);
  if (face > 0.1) far = min(far, face);
  else if (n > 0) {
    // A jaw dropped wide open.
    melt(egg(x, v + 0.44, n - 0.22, 0.4, 0.42, 0.34), 0.06, 0);
    melt(egg(ax - 0.34, v + 0.02, n - 0.4, 0.2, 0.2, 0.18), 0.06, 0);
    melt(egg(x, v - 0.04, n - 0.56, 0.31, 0.16, 0.27), 0.05, 3);
    carve(egg(x, v + 0.38, n - 0.62, 0.26, 0.3, 0.4), 0.03, 6);
    add(tube(ax, v, n, [0, -0.77, 0.46, 0.085, 0.2, -0.72, 0.48, 0.08, 0.32, -0.46, 0.48, 0.065, 0.34, -0.14, 0.5, 0.055]), 0);
    // Nose, brow and eyes.
    melt(limb(x, v, n, 0, 0.3, 0.56, 0, 0.12, 0.76, 0.09, 0.09), 0.05, 3);
    melt(egg(ax - 0.1, v - 0.08, n - 0.79, 0.09, 0.07, 0.08), 0.03, 3);
    carve(egg(ax - 0.09, v - 0.05, n - 0.87, 0.035, 0.03, 0.05), 0.01, 6);
    melt(tube(ax, v, n, [0.07, 0.25, 0.67, 0.065, 0.28, 0.34, 0.6, 0.08, 0.48, 0.3, 0.42, 0.05]), 0.03, 0);
    carve(egg(ax - 0.28, v - 0.17, n - 0.6, 0.13, 0.095, 0.09), 0.03, 6);
    add(ball(ax - 0.28, v - 0.17, n - 0.52, 0.095), 5);
    // Teeth.
    if (v > 0.2) far = min(far, v - 0.02);
    else {
      const e = every(x, 4, 0.085);
      add(egg(e, v + 0.13, n - 0.76, 0.04, 0.07, 0.045), 4);
      add(limb(ax, v, n, 0.215, -0.08, 0.72, 0.225, -0.37, 0.7, 0.065, 0.018), 4);
      add(egg(e, v + 0.63, n - 0.56, 0.04, 0.06, 0.045), 4);
      add(limb(ax, v, n, 0.22, -0.64, 0.55, 0.225, -0.4, 0.64, 0.06, 0.018), 4);
    }
    // Circlet and cheek guards.
    if (v < -0.5) far = min(far, -0.32 - v);
    else {
      add(tube(ax, v, n, [0, 0.45, 0.6, 0.045, 0.28, 0.45, 0.52, 0.045, 0.5, 0.42, 0.34, 0.045]), 0);
      add(tube(ax, v, n, roarGuard), 0);
    }
  }
  // Two flat, forked blades.
  if (v < 0.1) far = min(far, 0.36 - v);
  else add(max(tube(ax, v, n, roarCrest), abs(n - 0.62 + 0.14 * max(0, v - 0.7)) - 0.055), 2);
  return min(dist(), far);
}, { step: 0.85, defaults: { mouth: '#1a1412', eye: '#8c1c28' } });

// --- Goldenstar Keycap: Skull Marine ----------------------------------------------------------------
// A grim skull looking out of an armoured collar: a thick arch over its head, rivets along the brow, long
// ribbed teeth resting on a plain square plate, with vents and bolted armour on both sides.

const marineArch = [0, 0.96, 0.22, 0.11, 0.41, 0.87, 0.24, 0.11, 0.72, 0.62, 0.26, 0.11, 0.87, 0.24, 0.3, 0.11, 0.88, -0.2, 0.34, 0.11, 0.82, -0.5, 0.38, 0.11];
const marineSeam = marineArch.map((q, i) => (i % 4 === 2 ? q + 0.115 : i % 4 === 3 ? 0.022 : q));
const marineRivets = [[0.07, 0.4, 0.84], [0.2, 0.42, 0.82], [0.33, 0.46, 0.75], [0.44, 0.51, 0.66], [0.52, 0.6, 0.53], [0.49, 0.71, 0.52]];

model('57f9bcd4', 'Goldenstar Keycap', 'Skull Marine', 'body skull plate shade', { skull: 'body', plate: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.97, 0.16, 1.36, 0.14, 0.1), hypot(x, max(0, v - 0.12)) - 0.95, 0.12), 0);
  const near = egg(x, v - 0.08, n - 0.16, 1.1, 1.12, 0.86);
  if (min(dist(), near) > 0.3) return min(dist(), near) - 0.16;
  let far = 9;
  if (n > -0.2) {
    carve(egg(x, v - 0.16, n - 0.26, 0.78, 0.76, 0.36), 0.04, 3);
    add(tube(ax, v, n, marineArch), 0);
    if (dist() < 0.1) carve(tube(ax, v, n, marineSeam), 0.02, 3);
  }
  // Lumps on top of the collar and ribbed hoses down its sides.
  add(egg(ax - 0.46, v - 0.95, n - 0.02, 0.15, 0.13, 0.13), 0);
  if (ax > 0.7) { const d = tube(ax, y, z, [0.93, 0.35, 1.0, 0.07, 0.99, 0.1, 0.7, 0.075, 1.02, -0.1, 0.3, 0.075]); add(d < 0.1 ? d - 0.012 * sin(z * 42) : d, 0); }
  // Armour along the foot: bolted slabs, vents and the square plate.
  if (y > 0.1 || z > 1.1) far = min(max(0.14, y + 0.24), max(0.14, z - 0.8));
  else {
    add(box(ax - 0.62, y + 0.62, z - 0.32, 0.13, 0.34, 0.33, 0.04), 0);
    add(box(ax - 0.88, y + 0.5, z - 0.3, 0.1, 0.4, 0.3, 0.05), 0);
    add(max(hypot(ax - 0.63, z - 0.47) - 0.1, abs(y + 0.94) - 0.08), 0);
    carve(max(hypot(ax - 0.63, z - 0.47) - 0.05, y + 0.95), 0.01, 3);
    add(box(ax - 0.4, y + 0.62, every(z - 0.42, 3, 0.13), 0.09, 0.32, 0.036, 0.015), 0);
    add(box(x, y + 0.66, z - 0.35, 0.3, 0.35, 0.36, 0.03), 2);
  }
  // Curved plates between the cheeks and the collar.
  add(tube(ax, v, n, [0.72, 0.02, 0.3, 0.09, 0.68, -0.26, 0.42, 0.11, 0.5, -0.52, 0.5, 0.09]), 0);
  const skull = egg(x, v - 0.18, n - 0.4, 0.72, 0.92, 0.6);
  if (skull > 0.1) far = min(far, skull);
  else if (n > 0) {
    melt(egg(x, v - 0.56, n - 0.38, 0.52, 0.4, 0.44), 0.01, 1);
    melt(egg(x, v - 0.12, n - 0.44, 0.5, 0.3, 0.32), 0.05, 1);
    melt(egg(x, v + 0.3, n - 0.5, 0.33, 0.26, 0.24), 0.05, 1);
    melt(tube(ax, v, n, [0.04, 0.22, 0.86, 0.05, 0.24, 0.33, 0.84, 0.065, 0.53, 0.35, 0.6, 0.065]), 0.03, 1);
    melt(tube(ax, v, n, [0.15, -0.12, 0.76, 0.045, 0.36, -0.1, 0.72, 0.06, 0.57, -0.01, 0.54, 0.07]), 0.03, 1);
    carve(limb(ax, v, n, 0.18, 0.08, 0.8, 0.45, 0.15, 0.62, 0.1, 0.135), 0.01, 3);
    melt(limb(x, v, n, 0, 0.18, 0.84, 0, 0.04, 0.86, 0.05, 0.06), 0.03, 1);
    carve(egg(x, v + 0.05, n - 0.9, 0.08, 0.11, 0.2), 0.01, 3);
    carve(egg(ax - 0.47, v + 0.3, n - 0.58, 0.16, 0.2, 0.2), 0.03, 3);
    // Long teeth, a dark line, and the lower row.
    if (v < 0.1) {
      paint(max(ax - 0.36, abs(v + 0.36) - 0.3), 3);
      add(egg(every(x, 8, 0.082), v + 0.27, n - 0.74 + 0.7 * x * x, 0.044, 0.14, 0.07), 1);
      add(egg(every(x, 6, 0.086), v + 0.49, n - 0.7 + 0.7 * x * x, 0.044, 0.09, 0.065), 1);
    } else if (v > 0.25) for (const [a, b, c] of marineRivets) add(ball(ax - a, v - b, n - c, 0.052), 1);
  }
  return min(dist(), far);
}, { step: 0.8, defaults: { shade: '#1c1a16' } });

// --- Latrialum: Flakes: Prismatic -------------------------------------------------------------------
// The tall Flakes key with a spill of holographic foil that flashes blue, green and pink.

const prismaticKey = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + (corner - 0.08) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  const u = x / tx, roof = z - h - tip * w + dish * (1 - min(1, u * u));
  return smax(smax(side, roof * 0.97, edge), -z, 0.04);
};
const prismaticFlakes = (x, y, z) => {
  begin();
  add(prismaticKey(x, y, z, 0.7, 0.73, 1.18, 0.05, 0.05, 0.12, 0.14, 0.07, 0.05), 0);
  paint(max(rect(x, y - 0.05, 0.64, 0.68, 0.13), 1.05 - z), 1);
  return dist();
};
/** The lower key with a flat clear block set in its top, for pictures and poured patterns. */
const prismaticBlock = (x, y, z) => {
  begin();
  add(prismaticKey(x, y, z, 0.74, 0.76, 1.06, 0.06, 0.06, 0.05, 0.14, 0.05, 0.012), 0);
  paint(max(rect(x, y - 0.06, 0.69, 0.71, 0.12), 0.94 - z), 1);
  return dist();
};

model('ad9dee01', 'Latrialum', 'Flakes: Prismatic', 'body top', { top: 'body' }, prismaticFlakes, { step: 0.75 });

// --- Latrialum: Flakes: Seraphic --------------------------------------------------------------------
// The tall Flakes key in rich, folded resin with crumbs of foil that turn from black to pink.

model('18d095f9', 'Latrialum', 'Flakes: Seraphic', 'body top', { top: 'body' }, prismaticFlakes, { step: 0.75 });

// --- Latrialum: Retired: AquariCaps -----------------------------------------------------------------
// A soft pillow of clear water over a white foot, with a hand-painted betta spread out in it.

model('716def08', 'Latrialum', 'Retired: AquariCaps', 'body water', {}, (x, y, z) => {
  begin();
  add(prismaticKey(x, y, z, 0.78, 0.8, 1.02, 0.02, 0.02, 0.5, 0.36, 0.3, -0.04), 0);
  paint(0.32 + 0.04 * sin(x * 3 + 1) - z, 1);
  return dist();
}, { step: 0.7 });

// --- Latrialum: Flakes: Exalted ---------------------------------------------------------------------
// The tall Flakes key under big torn leaves of copper that run over its edges.

model('cac2d980', 'Latrialum', 'Flakes: Exalted', 'body top', { top: 'body' }, prismaticFlakes, { step: 0.75 });

// --- Latrialum: Flakes: Alchemic (Gold/Silver) ------------------------------------------------------
// The tall Flakes key with gold leaf and silver leaf side by side.

model('789bf572', 'Latrialum', 'Flakes: Alchemic (Gold/Silver)', 'body top', { top: 'body' }, prismaticFlakes, { step: 0.75 });

// --- Latrialum: Flakes: Kaleidoscopic (Wild Flakes) -------------------------------------------------
// The tall Flakes key with a loose stream of bright, clear-coloured flakes.

model('28cd5c0a', 'Latrialum', 'Flakes: Kaleidoscopic (Wild Flakes)', 'body top', { top: 'body' }, prismaticFlakes, { step: 0.75 });

// --- Latrialum: Encapsulated: Meetup ----------------------------------------------------------------
// The clear block with a local mascot sunk in it, a new one for every keyboard meetup.

model('6a21d69a', 'Latrialum', 'Encapsulated: Meetup', 'body glass', { glass: 'body' }, prismaticBlock, { step: 0.85 });

// --- Latrialum: Cursed ------------------------------------------------------------------------------
// The clear block with ink that has crept through it like mould.

model('7aa9060e', 'Latrialum', 'Cursed', 'body glass', { glass: 'body' }, prismaticBlock, { step: 0.85 });

// --- Latrialum: Textured: Stained Glass -------------------------------------------------------------
// The clear block with a head of hair drawn on it in leaded glass, running on over the sides.

model('d6655673', 'Latrialum', 'Textured: Stained Glass', 'body glass', { glass: 'body' }, prismaticBlock, { step: 0.85 });

// --- Latrialum: Flakes: Chimeric --------------------------------------------------------------------
// The tall Flakes key with silver and copper leaf mixed.

model('df2b5b40', 'Latrialum', 'Flakes: Chimeric', 'body top', { top: 'body' }, prismaticFlakes, { step: 0.75 });

// --- Latrialum: Melodic (Glitter) -------------------------------------------------------------------
// The clear block with confetti and little hexagons drifting in milky resin.

model('464bfce8', 'Latrialum', 'Melodic (Glitter)', 'body glass', { glass: 'body' }, prismaticBlock, { step: 0.85 });

// --- Latrialum: Encapsulated: Command Seal ----------------------------------------------------------
// A crest of blades floating in the clear block: a spearhead over a V, held between two curved horns.

const commandSealHorns = [0.88, 0.5, 0.62, 0.45, 0.43, 0.32, 0.345, 0.14, 0.33, -0.04, 0.25, -0.2, -0.05, -0.4, -0.05, -0.59, 0.32, -0.32, 0.52, -0.44, 0.43, -0.22, 0.43, 0, 0.51, 0.24, 0.67, 0.4];
const commandSealBlade = [0.54, 0.5, 0.2, 0.52, 0.14, 0.41, 0.17, 0.32, 0.06, 0.22, 0.075, 0.1, -0.05, 0.04, -0.05, -0.23, 0.18, 0.02, 0.15, 0.2, 0.22, 0.26, 0.17, 0.32, 0.29, 0.37, 0.25, 0.42, 0.42, 0.44];

model('7c9cc38e', 'Latrialum', 'Encapsulated: Command Seal', 'body glass seal', { glass: 'body' }, (x, y, z) => {
  prismaticBlock(x, y, z);
  if (z > 0.9) {
    const a = abs(x) / 0.69, w = (y - 0.06) / 0.71;
    if (a < 0.92 && abs(w - 0.15) < 0.75) paint(min(poly(a, w, commandSealHorns), poly(a, w, commandSealBlade), poly(a, w, [-0.05, 1.0, 0, 0.92, 0.095, 0.62, 0.02, 0.3, -0.05, 0.2])) - 0.008, 2);
  }
  return dist();
}, { step: 0.85 });

// --- Latrialum: Textured: Gawr ----------------------------------------------------------------------
// The clear block with a shark's grin across it, white teeth above and below.

const gawrSaw = [-0.74, 0.02, -0.6, 0.16, -0.47, 0.03, -0.31, 0.2, -0.14, 0.03, 0.03, 0.19, 0.17, 0.04, 0.32, 0.19, 0.46, 0.03, 0.58, 0.15, 0.74, 0.02];
const gawrTooth = (u) => { for (let i = 2; i < gawrSaw.length; i += 2) if (u < gawrSaw[i]) { const t = smooth(gawrSaw[i - 2], gawrSaw[i], u); return gawrSaw[i - 1] + (gawrSaw[i + 1] - gawrSaw[i - 1]) * t; } return 0; };

model('78c4fa', 'Latrialum', 'Textured: Gawr', 'body glass upper lower eye', { glass: 'body', lower: 'upper', eye: 'glass' }, (x, y, z) => {
  prismaticBlock(x, y, z);
  if (z > 0.9) {
    const u = x / 0.69, w = (y - 0.06) / 0.71;
    if (abs(u) < 0.74 && w < 0) {
      const t = -0.23 + 0.08 * (u / 0.74) ** 2, b = -0.23 - 0.54 * sqrt(max(0, 1 - (u / 0.74) ** 2)), s = gawrTooth(u), g = gawrTooth(clamp(u + 0.16, -0.74, 0.74));
      if (w < t && w > b) { if (w > t - 0.06 - s) paint(-1, 2); else if (w < b + 0.09 + 0.8 * g) paint(-1, 3); }
    }
    paint(rect(abs(u) - 0.62, w - 0.32, 0.11, 0.27, 0.1), 4);
  }
  return dist();
}, { step: 0.85 });

// --- Latrialum: Retired: Nightwalkers ---------------------------------------------------------------
// A crouching beast that fills the key: a smooth mask with two round eyes, a black gap under it, a chin that
// comes to a point, knuckled locks round the crown and heavy folds down both flanks.

const nightLocks = [[0, 0.86, 0.04, 0.2, 0.17], [0.23, 0.88, 0.1, 0.11, 0.15], [0.5, 0.82, 0.04, 0.27, 0.23], [0.78, 0.6, 0.06, 0.2, 0.22], [0.84, 0.32, 0.08, 0.17, 0.18]];
const nightFolds = [[0.7, 0.2, 0.17, 0.08, 0.76, -0.2, 0.18, 0.09, 0.68, -0.6, 0.18, 0.08, 0.4, -0.88, 0.17, 0.05], [0.86, 0.14, 0.05, 0.1, 0.9, -0.3, 0.05, 0.1, 0.86, -0.7, 0.06, 0.1, 0.6, -0.96, 0.1, 0.06]];

model('5820f134', 'Latrialum', 'Retired: Nightwalkers', 'body mask eye slit', { mask: 'body', eye: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.24, 1.2, 0.18, 0.2), hypot(max(0, ax - 0.7), max(0, abs(y) - 0.7)) - 0.29, 0.06), 0);
  if (dist() > 0.6) return dist() - 0.3;
  if (z < 1.0 && dist() < 0.06) swell(0.022 * sin(y * 12 + 5 * z) * smooth(0.8, 0.95, ax) * smooth(0.1, 0.4, z) * smooth(0.95, 0.75, abs(y)));
  if (n > -0.4) {
    for (const [a, b, c, p, q] of nightLocks) melt(egg(ax - a, v - b, n - c, p, q, 0.2), 0.06, 0);
    for (const f of nightFolds) melt(tube(ax, v, n, f), 0.03, 0);
  }
  if (n > 0) {
    // Haunches, and the chin between them.
    melt(egg(ax - 0.5, v + 0.5, n - 0.12, 0.22, 0.32, 0.17), 0.03, 0);
    raise(poly(ax, v, [-0.1, -0.12, 0.4, -0.1, 0.34, -0.36, 0.02, -0.76, -0.1, -0.8]) - 0.02, 0.09, 0, 0.06);
    raise(poly(ax, v, [-0.1, 0.8, 0.22, 0.78, 0.3, 0.58, 0.46, 0.4, 0.58, 0.16, 0.48, 0.0, 0.26, 0.04, 0.1, -0.06, -0.1, -0.08]) - 0.03, 0.12, 1, 0.1);
    carve(tube(ax, v, n, [0, -0.17, 0.33, 0.045, 0.24, -0.06, 0.3, 0.05, 0.5, -0.08, 0.24, 0.05, 0.68, 0.08, 0.2, 0.03]), 0.02, 3);
    add(ball(ax - 0.27, v - 0.22, n - 0.2, 0.135), 2);
  }
  return dist();
}, { step: 0.62, defaults: { slit: '#141014' } });

// --- Level caps: Retro Squatch ----------------------------------------------------------------------------------
// Bigfoot caught in mid stride, at the bottom of a deep window that takes up nearly the whole top of a tall key.

const RETROSQUATCH_ARM = [-0.14, 0.38, 0.22, 0.14, -0.34, 0.28, 0.24, 0.15, -0.47, 0.04, 0.22, 0.12, -0.53, -0.14, 0.18, 0.08];
const RETROSQUATCH_THIGH = [-0.16, -0.06, 0.16, 0.15, 0.08, -0.08, 0.26, 0.14, 0.32, -0.2, 0.26, 0.12, 0.35, -0.52, 0.18, 0.085];
const RETROSQUATCH_SHIN = [-0.2, -0.14, 0.1, 0.13, -0.42, -0.32, 0.12, 0.12, -0.34, -0.52, 0.1, 0.075];
const RETROSQUATCH_FORE = [0.24, 0.2, 0.14, 0.1, 0.43, 0.08, 0.14, 0.095, 0.53, -0.08, 0.14, 0.075];

model('65ccb940', 'Level caps', 'Retro Squatch', 'body rim hole figure hair face eye hand limb paw', { rim: 'body', hole: 'body', hair: 'figure', face: 'hair', hand: 'figure', limb: 'figure', paw: 'hand' }, (x, y, z) => {
  const g = y - 0.06, h = z - 1.16 - 0.16 * g;
  begin();
  const t = clamp(z / 1.2), r = 0.1 + 0.05 * t, a = abs(x) - 1 + 0.24 * t + r, b = abs(y - 0.05 * t) - 1 + 0.18 * t + r;
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.96, h, 0.08), -z, 0.04), 0);
  if (h < -0.42) return dist();
  const f = rect(x, g, 0.65, 0.72, 0.13);
  paint(max(f - 0.11, -0.07 - h), 1);
  carve(max(f, -0.34 - h), 0.03);
  paint(max(f - 0.015, h + 0.05), 2);
  if (f > 0.1) return dist();
  const q = h + 0.34;
  // The far arm and leg first, then the body with its big swinging arm and the leg that steps forward.
  add(tube(x, g, q, RETROSQUATCH_SHIN), 8);
  add(tube(x, g, q, RETROSQUATCH_FORE), 8);
  add(limb(x, g, q, 0.04, 0.24, 0.14, -0.14, -0.04, 0.12, 0.19, 0.15), 3);
  melt(tube(x, g, q, RETROSQUATCH_THIGH), 0.04, 3);
  add(tube(x, g, q, RETROSQUATCH_ARM), 3);
  if (dist() < 0.05 && (material() === 3 || material() === 8)) swell(0.014 * sin((g * 1.2 + x * 0.55) * 30 + 6 * noise(x * 4, g * 4, 1, 5)));
  add(limb(x, g, q, 0.35, -0.57, 0.16, 0.54, -0.62, 0.16, 0.085, 0.07), 7);
  add(limb(x, g, q, -0.53, -0.18, 0.18, -0.55, -0.3, 0.16, 0.08, 0.055), 7);
  add(limb(x, g, q, -0.32, -0.6, 0.12, -0.54, -0.57, 0.12, 0.085, 0.07), 9);
  add(limb(x, g, q, 0.54, -0.1, 0.16, 0.55, -0.26, 0.14, 0.085, 0.055), 9);
  // The head: a pointed crown, a heavy brow, a beard down to the chest.
  let k = limb(x, g, q, 0.17, 0.4, 0.26, 0.17, 0.62, 0.26, 0.185, 0.07);
  k = smin(k, egg(x - 0.18, g - 0.28, q - 0.31, 0.14, 0.15, 0.13), 0.05);
  if (k < 0.05) k -= 0.018 * sin((x - 0.17) * 50 + 5 * noise(x * 5, g * 5, 2, 7));
  add(k, 4);
  add(egg(x - 0.18, g - 0.4, q - 0.39, 0.13, 0.1, 0.09), 5);
  melt(limb(x, g, q, 0.07, 0.49, 0.45, 0.29, 0.49, 0.45, 0.035), 0.02, 4);
  add(ball(abs(x - 0.18) - 0.065, g - 0.425, q - 0.46, 0.04), 6);
  return dist();
}, { step: 0.7, defaults: { eye: '#1a1618' } });

// --- Level caps: RNGer ------------------------------------------------------------------------------------------
// A one-armed bandit that bites: a flat-nosed beast lies over the back of the key and hangs its two fangs across a row of
// three blank reels. Below the ledge, on the front, the tray where the winnings come out.

model('ef8d6aa7', 'Level caps', 'RNGer', 'body head nose eye fang reel tray ear', { head: 'body', nose: 'head', eye: 'nose', fang: 'nose', reel: 'body', tray: 'reel', ear: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 1.36, 0.34, 0.28), 0);
  if (n < -0.3) return dist();
  // Ears at the back corners.
  add(egg(ax - 0.74, v - 0.9, n + 0.06, 0.11, 0.17, 0.14), 7);
  // The reels, in one long window under a ledge.
  const w = every(x, 3, 0.5);
  carve(box(x, v - 0.06, n - 0.42, 0.78, 0.17, 0.26, 0.1), 0.05, 0);
  add(box(w, v - 0.06, n - 0.1, 0.225, 0.15, 0.17, 0.09), 5);
  melt(limb(ax, v, n, 0, -0.16, 0.27, 0.72, -0.14, 0.22, 0.06, 0.05), 0.06, 0);
  // The tray, with a heap of something in it.
  const u = v + 0.55, e = rect(x, u, 0.38, 0.27, 0.19);
  melt(smax(e - 0.09, abs(n - 0.24) - 0.09, 0.08), 0.04, 0);
  carve(smax(e, 0.12 - n, 0.04), 0.03, 0);
  if (e < 0.06) {
    let d = egg(x, u, n - 0.1, 0.35, 0.23, 0.17);
    if (d < 0.06) d += 0.04 * abs(sin(u * 17 + 3.4 * x * x + 2.4 * noise(x * 4, u * 4, 1, 3)));
    add(d * 0.85, 6);
  }
  // The beast: cheeks that sag over the reels, a wide soft muzzle, a brow in folds.
  if (v > -0.05) {
    let d = egg(x, v - 0.66, n - 0.12, 0.8, 0.46, 0.48);
    d = smin(d, egg(ax - 0.44, v - 0.4, n - 0.3, 0.34, 0.16, 0.18), 0.14);
    d = smin(d, egg(x, v - 0.46, n - 0.48, 0.34, 0.2, 0.18), 0.1);
    d = smin(d, limb(ax, v, n, 0.12, 0.84, 0.55, 0.56, 0.92, 0.38, 0.09, 0.1), 0.08);
    if (d < 0.07) d += 0.025 * abs(sin(v * 13 + 8 * ax)) * smooth(0.45, 0.6, ax);
    add(d * 0.9, 1);
    carve(limb(x, v, n, 0, 0.52, 0.7, 0, 0.3, 0.6, 0.025), 0.03, 1);
    const p = (ax - 0.42) * 0.9 + (v - 0.68) * 0.44, q = (v - 0.68) * 0.9 - (ax - 0.42) * 0.44;
    carve(egg(p, q, n - 0.52, 0.17, 0.09, 0.12), 0.03, 1);
    add(egg(p, q, n - 0.42, 0.14, 0.08, 0.09), 3);
    add(egg(x, v - 0.66, n - 0.62, 0.2, 0.1, 0.12), 2);
    add(limb(x, v, n, 0, 0.62, 0.65, 0, 0.5, 0.66, 0.09, 0.035), 2);
    add(limb(ax, v, n, 0.27, 0.36, 0.46, 0.25, -0.04, 0.4, 0.1, 0.025), 4);
  }
  return dist();
}, { step: 0.7 });

// --- Level caps: Seraph -----------------------------------------------------------------------------------------
// A human skull as big as the key, its wings folded back round the block behind it.

const LEVELSERAPH_C = cos(0.85), LEVELSERAPH_S = sin(0.85);
const LEVELSERAPH_BROW = [0, 0.4, 0.62, 0.05, 0.3, 0.5, 0.6, 0.075, 0.6, 0.4, 0.42, 0.07, 0.68, 0.16, 0.28, 0.06];
const LEVELSERAPH_LIP = [0.1, 0.02, 0.66, 0.05, 0.3, -0.03, 0.6, 0.06, 0.62, 0.05, 0.4, 0.08];

model('56b1b2bb', 'Level caps', 'Seraph', 'body skull socket tooth', { skull: 'body', tooth: 'skull' }, (x, y, z) => {
  const ax = abs(x), Y = y + 0.08, Z = z - 0.74, v = (Y * LEVELSERAPH_C + Z * LEVELSERAPH_S) * 0.92, n = (Z * LEVELSERAPH_C - Y * LEVELSERAPH_S) * 0.92, u = ax * 0.92;
  begin();
  if (n > 1.2) return n - 0.85;
  // The block and its feathers.
  add(box(x, y - 0.46, z - 0.6, 0.94, 0.6, 0.6, 0.1), 0);
  for (const i of [0, 1, 2]) add(limb(ax, y, z, 0.84, 0.3, 0.16 + 0.2 * i, 0.86 - 0.02 * i, -0.72 + 0.1 * i, 0.14 + 0.17 * i, 0.16, 0.09), 0);
  if (dist() < 0.08) {
    const side = ax > 0.86 || z < 1.1, a = y, b = side ? z : 1.2 + 0.94 - ax, low = side && b < 0.66;
    const f = low ? sin((b + 0.16 * a * a) * 30 + 2 * noise(a * 3, b * 3, 1, 2)) : sin(a * 19 + 5 * noise(a * 3, b * 3, sign(x), 4)) * sin(b * 23 + 5 * noise(a * 3, b * 3, sign(x), 8));
    swell(0.03 * f);
    if (side) carve(line(a, b, -0.5, 0.7, 0.6, 0.66, 0.045), 0.03);
  }
  if (n < -0.7) return dist();
  let d = egg(u, v - 0.34, n + 0.02, 0.76, 0.62, 0.66);
  d = smin(d, egg(u - 0.58, v + 0.02, n - 0.2, 0.17, 0.15, 0.26), 0.08);
  d = smin(d, box(u, v + 0.26, n - 0.26, 0.35, 0.26, 0.36, 0.14), 0.12);
  d = smin(d, tube(u, v, n, LEVELSERAPH_BROW), 0.06);
  d = smin(d, tube(u, v, n, LEVELSERAPH_LIP), 0.05);
  add(d, 1);
  // Lower jaw, hung from behind the cheekbones.
  add(smin(box(u, v + 0.75, n - 0.24, 0.39, 0.21, 0.34, 0.2), limb(u, v, n, 0.55, -0.16, -0.12, 0.36, -0.7, 0.08, 0.09, 0.14), 0.1), 1);
  if (n > 0) {
    carve(egg(u - 0.33, v - 0.2, n - 0.66, 0.235, 0.2, 0.36), 0.05, 2);
    carve(egg(u - 0.33, v - 0.2, n - 0.3, 0.2, 0.17, 0.2), 0.03, 2);
    carve(min(egg(u - 0.055, v + 0.07, n - 0.7, 0.08, 0.11, 0.22), egg(u, v - 0.02, n - 0.72, 0.07, 0.12, 0.22)), 0.03, 2);
    // Teeth, one row on the other.
    const w = every(x * 0.92, 6, 0.125), e = 0.45 * u * u;
    carve(box(u, v + 0.52, n - 0.6 + e, 0.38, 0.06, 0.14, 0.04), 0.03, 2);
    add(box(w, v + 0.41, n - 0.59 + e, 0.056, 0.105, 0.09, 0.035), 3);
    add(box(w, v + 0.63, n - 0.55 + e, 0.056, 0.085, 0.09, 0.035), 3);
  }
  return dist();
}, { step: 0.6, defaults: { socket: '#141214' } });

// --- Level caps: Alheckz x Level > Punk ---------------------------------------------------------------------------
// An ogre with stretched ear lobes sinks his teeth, all odd ones, into a second head: a lump with a thick curled mop of hair and two
// slits for eyes right down at the hem. A tongue lolls between the two.

const LEVELPUNK_TONGUE = [-0.5, 0.12, 0.34, 0.1, -0.42, -0.08, 0.48, 0.11, -0.16, -0.17, 0.56, 0.13, 0.14, -0.2, 0.52, 0.11, 0.5, -0.1, 0.36, 0.08];
const LEVELPUNK_EAR = [0.84, 0.5, 0.06, 0.07, 1.0, 0.48, 0.02, 0.08, 1.04, 0.2, 0.06, 0.07, 0.98, -0.02, 0.14, 0.065, 1.0, -0.3, 0.2, 0.055, 0.9, -0.38, 0.24, 0.055, 0.82, -0.26, 0.24, 0.05, 0.84, 0.0, 0.2, 0.06];

model('e61de1e5', 'Level caps', 'Alheckz x Level > Punk', 'body mask eye nub fang tongue maw hair slit plug', { nub: 'mask', maw: 'body', hair: 'body', plug: 'tongue' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  if (n > 1.2) return n - 0.85;
  add(wedge(x, y, z, 0.9, 0.08, 1.2, 0.12, 0.1), 0);
  // Knobs along the back edge.
  if (z > 1) add(ball(every(x, 8, 0.19), y - 0.62, z - 1.2, 0.1), 0);
  if (n < -0.3) return dist();
  if (v < 0.35) {
    // The lower head and its hair.
    let d = box(x, v + 0.68, n - 0.08, 0.86, 0.4, 0.3, 0.2);
    d = smin(d, egg(ax - 0.62, v + 0.62, n - 0.32, 0.22, 0.12, 0.1), 0.04);
    d = smin(d, egg(ax - 0.2, v + 0.74, n - 0.36, 0.17, 0.08, 0.08), 0.04);
    add(d, 0);
    carve(egg(ax - 0.07, v + 0.82, n - 0.44, 0.035, 0.03, 0.06), 0.02);
    const i = clamp(round((x + 0.16) / 0.27), -2, 2), c = -0.16 + i * 0.27;
    melt(limb(x, v, n, c * 1.04, -0.36 + 0.1 * c * c, 0.44, c * 0.84, -0.54 + 0.12 * c * c, 0.42, 0.165, 0.125), 0.03, 7);
    add(tube(x, v, n, [0.6, -0.38, 0.36, 0.13, 0.84, -0.44, 0.28, 0.13]), 7);
    add(egg(ax - 0.42, v + 0.83, n - 0.32, 0.15, 0.2, 0.09), 7);
    add(egg(ax - 0.42, v + 0.83, n - 0.38, 0.085, 0.14, 0.06), 8);
    // The mouth: dark, a tongue, four odd teeth standing up.
    add(egg(x, v + 0.12, n - 0.1, 0.8, 0.3, 0.2), 6);
    add(tube(x, v, n, LEVELPUNK_TONGUE), 5);
    add(limb(x, v, n, -0.68, -0.26, 0.4, -0.64, 0.02, 0.46, 0.11, 0.075), 4);
    add(egg(x + 0.52, v + 0.22, n - 0.5, 0.1, 0.08, 0.08), 4);
    add(egg(x - 0.38, v + 0.22, n - 0.52, 0.11, 0.09, 0.09), 4);
    add(limb(x, v, n, 0.6, -0.2, 0.44, 0.6, 0.0, 0.48, 0.115, 0.05), 4);
  }
  if (v > -0.55) {
    // The ogre's half: brow like a shelf, folds under the eyes, a flat nose with round nostrils.
    let d = box(x, v - 0.6, n - 0.1, 0.86, 0.4, 0.36, 0.2);
    d = smin(d, limb(ax, v, n, 0.12, 0.62, 0.5, 0.62, 0.78, 0.38, 0.13, 0.14), 0.05);
    d = smin(d, tube(ax, v, n, [0.16, 0.36, 0.54, 0.09, 0.44, 0.33, 0.48, 0.09, 0.76, 0.46, 0.32, 0.09]), 0.05);
    d = smin(d, tube(ax, v, n, [0, 0.14, 0.52, 0.1, 0.34, 0.17, 0.46, 0.09, 0.7, 0.08, 0.36, 0.1]), 0.05);
    d = smin(d, limb(x, v, n, 0, 0.62, 0.48, 0, 0.36, 0.62, 0.09, 0.15), 0.06);
    d = smin(d, egg(ax - 0.15, v - 0.29, n - 0.58, 0.12, 0.11, 0.12), 0.03);
    add(d, 1);
    const p = (ax - 0.44) * 0.94 + (v - 0.52) * 0.34, q = (v - 0.52) * 0.94 - (ax - 0.44) * 0.34;
    carve(egg(p, q, n - 0.58, 0.25, 0.105, 0.14), 0.03, 1);
    add(egg(p, q, n - 0.42, 0.23, 0.11, 0.1), 2);
    carve(egg(ax - 0.12, v - 0.24, n - 0.74, 0.045, 0.045, 0.08), 0.02, 1);
    for (const w of [-0.05, 0.05]) carve(limb(x, v, n, w, 0.6, 0.6, w * 1.4, 0.8, 0.52, 0.018), 0.02);
    add(egg(ax - 0.38, v - 0.96, n - 0.28, 0.17, 0.09, 0.14), 3);
    // Ears with a loop for a lobe and a plug in it.
    add(egg(ax - 0.96, v - 0.26, n - 0.02, 0.13, 0.26, 0.08), 1);
    add(tube(ax, v, n, LEVELPUNK_EAR), 1);
    add(ball(ax - 0.91, v + 0.26, n - 0.24, 0.065), 9);
    add(tube(ax, v, n, [0.72, 0.08, 0.4, 0.09, 0.77, -0.08, 0.46, 0.075, 0.82, -0.2, 0.44, 0.03]), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#241816' } });

// --- Level caps: Wendigo ------------------------------------------------------------------------------------------
// A wide key torn open in two mouths either side of a stringy throat. The upper jaw runs right across, with one slot of a nose
// in the middle of it; each lower jaw has its own wrinkled gum, and a tuft of hair hangs between them.

const WENDIGO_JAW = [0, 0.46, 0.42, 0.12, 0.34, 0.52, 0.36, 0.1, 0.66, 0.5, 0.34, 0.11, 1.04, 0.5, 0.26, 0.11];

model('a1046260', 'Level caps', 'Wendigo', 'body jaw rim slot tooth mouth throat gum fang hair drip', { rim: 'jaw', slot: 'rim', tooth: 'jaw', throat: 'gum', gum: 'jaw', fang: 'tooth', hair: 'gum', drip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const t = clamp(z / 1.1), r = 0.14, a = ax - 1.2 + 0.1 * t + r, b = abs(y - 0.03 * t) - 0.86 + 0.12 * t + r;
  let k = smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.96, z - 1.08, 0.12);
  k = smax(smax(k, n - 0.22, 0.12), -z, 0.04);
  if (k < 0.08 && v > 0.45) k -= 0.05 * noise(x * 4, y * 6, z * 4, 6);
  add(k, 0);
  if (n < -0.15) return dist();
  // The two mouths, filled with folded flesh.
  const m = rect(ax - 0.66, v - 0.08, 0.42, 0.34, 0.14);
  carve(smax(m, 0.02 - n, 0.05), 0.04, 5);
  if (m < 0.06) {
    let d = egg(ax - 0.62, v - 0.06, n - 0.11, 0.45, 0.36, 0.2);
    if (d < 0.08) d += 0.045 * abs(sin((ax * 0.8 + v * 0.5) * 11 + 4 * noise(x * 3, v * 3, 1, 4)));
    add(d * 0.85, 5);
  }
  // The throat: cords from the snout down to the tuft, a row of thorns along each edge.
  let c = box(x, v + 0.0, n - 0.16, 0.2, 0.36, 0.14, 0.08);
  if (c < 0.06) c += 0.03 * abs(sin(x * 22 * (1 + 0.6 * abs(v - 0.1))));
  add(c * 0.9, 6);
  const w = every(v - 0.05, 4, 0.12);
  add(limb(ax, w, n, 0.18, 0.0, 0.26, 0.29, 0.05, 0.3, 0.05, 0.02), 7);
  if (v < 0.1) {
    // Gums in waves, then the underside of the jaws.
    let d = smin(box(ax - 0.66, v + 0.49, n - 0.12, 0.5, 0.26, 0.2, 0.12), limb(ax, v, n, 0.24, -0.28, 0.26, 1.08, -0.32, 0.22, 0.08), 0.04);
    if (d < 0.08) d += 0.035 * sin((v + 0.035 * sin(ax * 13)) * 38) * smooth(-0.72, -0.5, v);
    add(d * 0.85, 7);
    add(limb(ax, v, n, 0.36, -0.24, 0.3, 0.4, -0.02, 0.36, 0.075, 0.025), 8);
    add(limb(ax, v, n, 0.62, -0.26, 0.3, 0.65, -0.04, 0.36, 0.075, 0.025), 8);
    add(limb(ax, v, n, 0.88, -0.32, 0.32, 0.9, -0.04, 0.38, 0.095, 0.03), 8);
    add(limb(ax, v, n, 1.08, -0.28, 0.24, 1.09, -0.06, 0.28, 0.075, 0.025), 8);
    // The tuft.
    if (ax < 0.45 && v > -0.85) {
      const e = atan2(x, -(v - 0.05)), q = hypot(x, v - 0.05), i = 0.24 * round(e / 0.24), o = 0.56 + 0.26 * cos(i * 2.2) + 0.08 * sin(i * 37);
      if (abs(i) < 1) add(limb(q * sin(e - i), q * cos(e - i), n, 0, 0.36, 0.3, 0, o + 0.06, 0.32, 0.07, 0.025) * 0.9, 9);
    }
    add(egg(ax - 0.9, v + 0.82 + 0.25 * (ax - 0.9), n - 0.18, 0.26, 0.08, 0.1), 10);
    add(egg(ax - 0.98, v + 0.72 + 0.4 * (ax - 0.98), n - 0.18, 0.2, 0.06, 0.12), 10);
    add(egg(ax - 0.46, v + 0.84, n - 0.18, 0.1, 0.07, 0.1), 10);
  }
  // The upper jaw, with teeth along it, and the nose.
  if (v > 0) {
    let d = tube(ax, v, n, WENDIGO_JAW);
    d = smin(d, egg(x, v - 0.56, n - 0.24, 0.42, 0.3, 0.3), 0.08);
    d = smin(d, egg(ax - 0.13, v - 0.32, n - 0.44, 0.13, 0.1, 0.1), 0.04);
    d = smin(d, egg(ax - 0.6, v - 0.72 + 0.1 * ax, n - 0.12, 0.6, 0.2, 0.2), 0.06);
    if (d < 0.08) d += 0.03 * sin(ax < 0.4 ? hypot(x * 0.8, v - 0.72) * 40 : (v + 0.04 * sin(ax * 11)) * 40 + 3 * noise(x * 3, v * 3, 1, 3));
    add(d * 0.85, 1);
    const p = every(ax - 0.66, 4, 0.125);
    add(limb(p, v, n, 0, 0.46, 0.42, 0, 0.36, 0.46, 0.068, 0.03), 4);
    add(limb(ax, v, n, 1.02, 0.48, 0.32, 1.03, 0.2, 0.4, 0.095, 0.03), 4);
    const s = rect(x, v - 0.68, 0.22, 0.075, 0.07);
    add(smax(s - 0.06, abs(n - 0.46) - 0.12, 0.05), 2);
    carve(smax(s, 0.52 - n, 0.02), 0.02, 3);
  }
  return dist();
}, { step: 0.6 });

// --- Level caps: Mastonon x Level: Fastquach -----------------------------------------------------------------------
// Bigfoot climbs out of a tall, hollow key: two big hands over the front edge, a third thing with four thick fingers up behind
// a head that lolls to one side, one red eye, mouth wide open.

const FASTQUACH_LEFT = [-0.42, 0.34, 1.0, 0.16, -0.58, 0.08, 1.2, 0.17, -0.58, -0.28, 1.22, 0.17, -0.48, -0.52, 1.16, 0.15];
const FASTQUACH_RIGHT = [0.5, 0.0, 1.0, 0.14, 0.6, -0.22, 1.16, 0.15, 0.48, -0.54, 1.14, 0.14];

model('88bdb1e4', 'Level caps', 'Mastonon x Level - Fastquach', 'body rim pit suit face hand paw eye mouth tongue', { rim: 'body', pit: 'suit', face: 'suit', paw: 'hand', tongue: 'hand' }, (x, y, z) => {
  begin();
  const h = 1.16, t = clamp(z / h), r = 0.1 + 0.08 * t, a = abs(x) - 1 + 0.27 * t + r, b = abs(y - 0.04 * t) - 1 + 0.25 * t + r;
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.96, z - h, 0.07), -z, 0.04), 0);
  if (z < 0.6) return dist();
  const f = rect(x, y - 0.04, 0.62, 0.64, 0.14);
  paint(max(f - 0.12, h - 0.06 - z), 1);
  carve(max(f, 0.84 - z), 0.03);
  paint(max(f - 0.012, z - h + 0.05), 2);
  // Sleeves.
  add(tube(x, y, z, FASTQUACH_LEFT), 3);
  add(tube(x, y, z, FASTQUACH_RIGHT), 3);
  add(egg(x, y - 0.1, z - 0.9, 0.5, 0.46, 0.2), 3);
  if (dist() < 0.05 && material() === 3) swell(0.02 * sin((x - y) * 14));
  // The head, tilted, with a ridge of a brow over the eye and the mouth.
  const u = (x - 0.02) * 0.94 + (y - 0.08) * 0.34, w = (y - 0.08) * 0.94 - (x - 0.02) * 0.34, q = z - 1.24 - 0.2 * w, m = q * 0.94 - w * 0.2;
  add(egg(u, w, q, 0.4, 0.44, 0.34), 4);
  melt(limb(u, w, q, -0.3, 0.2, 0.22, 0.16, 0.24, 0.32, 0.1), 0.05, 4);
  melt(egg(u, w + 0.16, q - 0.18, 0.28, 0.24, 0.2), 0.06, 4);
  if (m > 0) {
    carve(egg(u + 0.13, w - 0.05, q - 0.4, 0.14, 0.1, 0.12), 0.04, 4);
    add(ball(u + 0.13, w - 0.05, q - 0.3, 0.1), 7);
    carve(egg(u - 0.03, w + 0.19, q - 0.42, 0.155, 0.15, 0.18), 0.03, 8);
    add(egg(u - 0.03, w + 0.21, q - 0.3, 0.12, 0.07, 0.06), 9);
  }
  // Hands over the front edge.
  for (let i = 0; i < 2; i++) {
    const c = i ? 0.42 : -0.42;
    if (abs(x - c) > 0.45 || y > -0.2) continue;
    add(egg(x - c, y + 0.68, z - 1.16, 0.26, 0.17, 0.13), 5);
    const p = every(x - c, 4, 0.13), l = 0.82 + 0.4 * abs(x - p - c + 0.02);
    add(tube(p, y, z, [0, -0.72, 1.18, 0.075, 0, -0.93, 1.04, 0.075, 0, -1.0, l, 0.068]), 5);
  }
  // The one at the back.
  const p = (x - 0.3) * 0.96 + (y - 0.6) * 0.1, s = every(p, 4, 0.14);
  add(egg(p, y - 0.42, z - 1.4, 0.27, 0.14, 0.13), 6);
  add(tube(s, y, z, [0, 0.42, 1.42, 0.08, 0, 0.66, 1.48, 0.082, 0, 0.9, 1.4 - 0.4 * abs(p - s), 0.075]), 6);
  return dist();
}, { name: 'Mastonon x Level: Fastquach', step: 0.7, defaults: { eye: '#c41c38', mouth: '#1c181c' } });

// --- Level caps: Warlock ------------------------------------------------------------------------------------------
// A heavy, tired face, its skin coming away in folds with an eye in every tear. A small horned skull sits on top of it and
// lays two long thin arms round both sides.

const LEVELWARLOCK_ARM = [0.16, 0.8, 0.3, 0.1, 0.46, 0.86, 0.34, 0.105, 0.76, 0.72, 0.28, 0.12, 0.82, 0.4, 0.26, 0.085, 0.8, 0.16, 0.28, 0.08];

model('3dbd0fb5', 'Level caps', 'Warlock', 'body robe face eye wound arm hand skull lip', { robe: 'body', wound: 'eye', arm: 'body', hand: 'arm', skull: 'arm', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  if (n > 1.1) return n - 0.75;
  add(wedge(x, y, z, 0.88, 0.08, 1.14, 0.14, 0.1), 0);
  if (dist() < 0.06 && z > 0.08) swell(0.025 * sin(x * 26 + 5 * noise(x * 3, y * 3, z * 2, 3)));
  if (n < -0.3) return dist();
  // Cloth in heavy rolls under the chin.
  add(tube(ax, v, n, [0, -0.72, 0.24, 0.13, 0.4, -0.7, 0.2, 0.12, 0.78, -0.56, 0.12, 0.1]), 1);
  // The face.
  let d = egg(x, v - 0.18, n - 0.04, 0.72, 0.66, 0.38);
  d = smin(d, egg(x, v + 0.24, n - 0.08, 0.71, 0.46, 0.34), 0.12);
  d = smin(d, egg(ax - 0.34, v - 0.02, n - 0.3, 0.2, 0.15, 0.13), 0.1);
  d = smin(d, limb(ax, v, n, 0.08, 0.52, 0.4, 0.42, 0.55, 0.3, 0.07, 0.06), 0.07);
  d = smin(d, limb(x, v, n, 0, 0.46, 0.38, 0, 0.16, 0.52, 0.06, 0.12), 0.06);
  d = smin(d, egg(ax - 0.12, v - 0.13, n - 0.47, 0.085, 0.07, 0.08), 0.03);
  d = smin(d, egg(x, v + 0.42, n - 0.34, 0.2, 0.13, 0.14), 0.1);
  add(d * 0.9, 2);
  carve(egg(ax - 0.27, v - 0.36, n - 0.5, 0.18, 0.1, 0.13), 0.04, 2);
  add(egg(ax - 0.27, v - 0.36, n - 0.38, 0.14, 0.07, 0.08), 3);
  melt(limb(ax, v, n, 0.13, 0.455, 0.43, 0.42, 0.43, 0.36, 0.035), 0.03, 2);
  carve(limb(ax, v, n, 0.17, 0.06, 0.5, 0.33, -0.18, 0.44, 0.025), 0.03, 2);
  carve(limb(ax, v, n, 0, -0.15, 0.52, 0.22, -0.18, 0.46, 0.028), 0.02, 2);
  melt(limb(ax, v, n, 0, -0.1, 0.45, 0.18, -0.14, 0.42, 0.05, 0.025), 0.02, 8);
  melt(limb(ax, v, n, 0, -0.22, 0.45, 0.15, -0.21, 0.42, 0.06, 0.03), 0.02, 8);
  // Tears in the skin.
  add(ring(x - 0.63, (v + 0.06) * 0.7, n - 0.27, 0.11, 0.05), 2);
  add(egg(x - 0.63, v + 0.06, n - 0.27, 0.09, 0.14, 0.08), 4);
  add(egg(x - 0.46, v + 0.54, n - 0.34, 0.14, 0.08, 0.08), 4);
  add(egg(x + 0.64, v + 0.24, n - 0.27, 0.08, 0.18, 0.1), 4);
  add(egg(x + 0.02, v + 0.62, n - 0.32, 0.12, 0.05, 0.08), 4);
  // Arms, hands, and the skull they belong to.
  add(tube(ax, v, n, LEVELWARLOCK_ARM), 5);
  add(egg(ax - 0.78, v - 0.06, n - 0.28, 0.1, 0.12, 0.08), 6);
  for (const i of [-0.09, -0.02, 0.05, 0.12]) add(limb(ax, v, n, 0.78 + i * 0.8, 0.02, 0.3, 0.76 + i, -0.2 + 0.5 * abs(i), 0.3, 0.04, 0.03), 6);
  add(egg(x, v - 0.86, n - 0.34, 0.17, 0.15, 0.17), 7);
  melt(egg(x, v - 0.72, n - 0.44, 0.1, 0.12, 0.1), 0.05, 7);
  add(tube(ax, v, n, [0.1, 0.94, 0.36, 0.07, 0.26, 1.0, 0.36, 0.06, 0.4, 0.96, 0.38, 0.03]), 7);
  carve(ball(ax - 0.075, v - 0.83, n - 0.53, 0.05), 0.02, 0);
  return dist();
}, { step: 0.7, defaults: { eye: '#c02434' } });

// --- Level caps: Jesterbelle --------------------------------------------------------------------------------------
// A cold, lovely oval mask with two little horns and wings of paint at the eyes, looking out of a hood of roots.

model('554c50e', 'Level caps', 'Jesterbelle', 'body hood face eye horn brow lip', { hood: 'body', horn: 'face', brow: 'face', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = (v - 0.16) * 0.92, u = ax * 0.9;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 1.14, 0.14, 0.12), 0);
  paint(max(-0.62 - v, 0.22 - z), 1);
  if (dist() < 0.08) {
    // Roots run down both sides and round the face, thick and knotted.
    const o = hypot(x / 0.62, w / 0.76), s = z > 0.05 && v > -0.6;
    if (s) swell(0.05 * abs(sin(ax * 15 + 7 * noise(x * 2.4, y * 2, z * 2, 6) + 1.5 * sin(v * 5))) * smooth(0.95, 1.3, o) - 0.02);
    else swell(0.03 * abs(sin(x * 7 + 1)));
  }
  if (n < -0.3) return dist();
  // The rolled hem.
  add(tube(ax, v, n, [0, -0.8, 0.12, 0.17, 0.5, -0.78, 0.1, 0.16, 0.84, -0.72, 0.02, 0.13]), 0);
  // The rim of the hood.
  const e = 0.05 * noise(x * 5, v * 5, 1, 9);
  add(smax(abs(disc(x, v - 0.16, 0.66, 0.8)) - 0.03 - e, abs(n - 0.14 - e) - 0.1, 0.08), 1);
  let d = smax(egg(u, w - 0.02, n - 0.1, 0.55, 0.68, 0.34), egg(u, w - 0.16, n, 0.6, 0.86, 0.7), 0.1);
  d = smin(d, egg(u - 0.28, w + 0.02, n - 0.32, 0.15, 0.13, 0.12), 0.1);
  d = smin(d, limb(u, w, n, 0, 0.26, 0.4, 0, -0.02, 0.53, 0.035, 0.06), 0.06);
  d = smin(d, egg(u - 0.055, w + 0.02, n - 0.48, 0.05, 0.04, 0.05), 0.02);
  d = smin(d, egg(u, w + 0.5, n - 0.3, 0.12, 0.09, 0.1), 0.08);
  add(d, 2);
  carve(egg(u - 0.23, w - 0.2, n - 0.52, 0.18, 0.115, 0.14), 0.05, 2);
  add(egg(u - 0.23, w - 0.2, n - 0.38, 0.135, 0.075, 0.08), 3);
  // Brows that sweep up into a point outside the face, horns above them.
  add(tube(u, w, n, [0.08, 0.3, 0.42, 0.035, 0.24, 0.36, 0.42, 0.045, 0.4, 0.32, 0.38, 0.04, 0.54, 0.38, 0.32, 0.02]), 5);
  add(tube(u, w, n, [0.24, 0.5, 0.34, 0.14, 0.3, 0.6, 0.4, 0.09, 0.3, 0.73, 0.44, 0.02]), 4);
  // Full lips.
  melt(limb(u, w, n, 0.03, -0.2, 0.47, 0.15, -0.23, 0.41, 0.04, 0.02), 0.02, 6);
  melt(limb(u, w, n, 0, -0.28, 0.46, 0.11, -0.265, 0.41, 0.05, 0.025), 0.02, 6);
  return dist();
}, { step: 0.7, defaults: { eye: '#c02434' } });
