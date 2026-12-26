// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models38.js to models47.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, thorns } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models38.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Goldenstar Keycap: Automaton Wooloo ---------------------------------------------------------------
// The girl under the ram built again as a machine: a doll's round face in a riveted fringe, cone horns over
// plaited wool, a wheel on each flank and two ribbed hoses plugged in under her chin.

const autoWoolooWool = [0.28, 0.58, 0.32, 0.1, 0.44, 0.38, 0.36, 0.12, 0.7, 0.3, 0.3, 0.13, 0.9, 0.42, 0.14, 0.12, 0.92, 0.62, 0.0, 0.1];

model('c2f105e0', 'Goldenstar Keycap', 'Automaton Wooloo', 'body face plate wool horn tuft eye shine lip line collar hose pad wheel', { wool: 'plate', tuft: 'wool', collar: 'shine', hose: 'wool', pad: 'body', wheel: 'collar' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.22, 1.08, 0.06, 0.22), 0);
  if (dist() > 0.95) return dist() - 0.75;
  // Rope wound round the sides and back above the pads.
  if (dist() < 0.14 && z > 0.78) { swell(0.035 * sin((ax > abs(y) ? y : x) * 20 + z * 14)); paint(-1, 3); }
  // A padded drum on each flank with a wheel let into it.
  const fy = y + 0.12, fz = z - 0.44, fr = hypot(fy, fz);
  add(egg(ax - 0.86, fy, fz, 0.22, 0.44, 0.4), 12);
  if (ax > 0.95 && fr < 0.34) {
    carve(max(abs(fr - 0.27) - 0.03, 0.98 - ax), 0.02, 9);
    raise(max(fr - 0.23, 0.035 - abs(sin(atan2(fz, fy) * 4)) * fr), 0.03, 13, 0.02);
  }
  if (n < -0.55) return dist();
  // The face, round as a plate.
  add(egg(x, v + 0.24, n - 0.2, 0.62, 0.63, 0.42), 1);
  add(tube(ax, v, n, [0, -0.93, 0.3, 0.1, 0.3, -0.86, 0.28, 0.1, 0.62, -0.62, 0.18, 0.1]), 0);
  if (n > 0.1) {
    melt(egg(ax - 0.3, v + 0.42, n - 0.42, 0.2, 0.18, 0.16), 0.1, 1);
    melt(limb(x, v, n, 0, 0.02, 0.58, 0, -0.2, 0.68, 0.045, 0.075), 0.06, 1);
    melt(egg(ax - 0.07, v + 0.21, n - 0.64, 0.05, 0.045, 0.05), 0.03, 1);
    // Round eyes, each with two sparks in it.
    carve(egg(ax - 0.29, v + 0.05, n - 0.62, 0.215, 0.178, 0.14), 0.03, 9);
    add(egg(ax - 0.29, v + 0.05, n - 0.48, 0.18, 0.148, 0.1), 6);
    const ex = x - (x < 0 ? -0.29 : 0.29);
    paint(min(disc(ex + 0.06, v + 0.02, 0.052), disc(ex - 0.06, v + 0.06, 0.052)), 7);
    // Full lips with a fang at each corner.
    melt(egg(x, v + 0.64, n - 0.5, 0.17, 0.09, 0.12), 0.05, 1);
    add(egg(ax - 0.09, v + 0.43, n - 0.6, 0.14, 0.055, 0.09), 8);
    add(egg(x, v + 0.53, n - 0.6, 0.15, 0.06, 0.09), 8);
    paint(max(abs(v + 0.48 - 0.25 * ax * ax) - 0.018, ax - 0.2, 0.3 - n), 9);
    add(limb(ax, v, n, 0.24, -0.54, 0.53, 0.265, -0.37, 0.62, 0.058, 0.022), 7);
  }
  // Fringe: plates lapped over each other from the parting down to the cheek, a rivet in each.
  const hx = abs(x - 0.07);
  for (let i = 0; i < 5; i++) {
    const px = 0.13 + 0.18 * i, pv = 0.34 - 0.02 * i - 0.034 * i * i, t = 0.1 + 0.17 * i, c = cos(t), s = sin(t);
    const p = hx - px, q = v - pv, a = p * c + q * s, b = q * c - p * s, w = n - 0.55 + 0.44 * px * px - 0.05 * b;
    add(box(a, b, w + 0.22 * a, 0.08, 0.19, 0.09, 0.03), 2);
    if (n > 0) carve(ball(a, b + 0.08, w - 0.1, 0.036), 0.01, 9);
  }
  if (v > 0.1) {
    // Plaited wool under the horns, and a curly tuft between them.
    const r = tube(ax, v, n, autoWoolooWool);
    add(r - 0.03 * sin(ax * 26 - v * 22 + n * 8), 3);
    const e = egg(x, v - 0.72, n - 0.26, 0.44, 0.25, 0.3);
    add(e < 0.1 ? e - 0.045 * sin(x * 17 + 2.4 * sin(v * 11)) - 0.035 * sin(v * 21 + 2.5 * sin(x * 10)) : e, 5);
    add(tube(ax, v, n, [0.62, 0.52, 0.22, 0.23, 0.69, 0.7, 0.28, 0.19, 0.78, 0.9, 0.32, 0.105, 0.86, 1.07, 0.3, 0.025]), 4);
  }
  // White elbows, and the hoses hanging from them.
  add(limb(ax, v, n, 0.76, -0.3, 0.2, 0.62, -0.58, 0.32, 0.1, 0.12), 10);
  const g = limb(ax, v, n, 0.6, -0.62, 0.34, 0.42, -0.92, 0.4, 0.115, 0.1);
  add(g - 0.016 * sin((ax * 0.5 + v) * 62), 11);
  return max(dist(), -z);
}, { step: 0.62, defaults: { line: '#1c1a1f' } });

// --- Goldenstar Keycap: Automaton Bara -----------------------------------------------------------------
// The temple beast half rebuilt: old scowling flesh on the left, a steel mask with a great lens and a row of teeth on the
// right. Folded ears, a ring through the nose, furry arms in cuffs, and straps screwed down over the beard.

model('aa108736', 'Goldenstar Keycap', 'Automaton Bara', 'body face steel ear beard nose ring tusk eye pupil lens rim cuff strap screw gap', { steel: 'body', ear: 'body', beard: 'body', nose: 'face', lens: 'eye', rim: 'steel', cuff: 'tusk', strap: 'steel', screw: 'ring' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, left = x < 0;
  begin();
  add(wedge(x, y, z, 0.93, 0.18, 1.14, 0.12, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.77;
  if (dist() < 0.1) swell(0.035 * sin((ax > abs(y) ? y : x) * 15 + 2 * sin(z * 6)));
  // A vent on the right flank.
  if (x > 0.7) {
    const r = hypot(y - 0.12, z - 0.82);
    add(max(r - 0.24, abs(x - 0.86) - 0.13), 12);
    if (r < 0.17) carve(max(r - 0.16, 0.012 + 0.05 * sin(atan2(z - 0.82, y - 0.12) * 8) - 0.03, 0.93 - x), 0.01, 15);
  }
  if (n < -0.55) return dist();
  // Ears: thick, square, folded over at the top corners.
  if (v > 0.2) {
    const eu = (ax - 0.74) * 0.98 - (v - 0.72) * 0.17, ev = (v - 0.72) * 0.98 + (ax - 0.74) * 0.17;
    add(box(eu - 0.02, ev, n - 0.14, 0.2 + 0.05 * ev, 0.34, 0.27, 0.09) * 0.95 - 0.012 * sin(ev * 26), 3);
    carve(limb(eu, ev, n, -0.07, -0.26, 0.44, 0.02, 0.2, 0.44, 0.045), 0.03, 15);
  }
  // The mask: flesh to the left of the cut, steel to the right and a little behind.
  const mask = box(x, v - 0.32, n - 0.12, 0.56, 0.62, 0.36, 0.16);
  add(smax(mask, x, 0.02), 1);
  add(smax(mask + 0.03, -x, 0.02), 2);
  if (n > 0.1) {
    if (left) {
      // Forehead in heavy folds, a small deep eye, a cheek pulled up.
      melt(tube(ax, v, n, [0.02, 0.42, 0.5, 0.1, 0.28, 0.54, 0.48, 0.1, 0.54, 0.46, 0.36, 0.08]), 0.05, 1);
      melt(tube(ax, v, n, [0.06, 0.74, 0.46, 0.07, 0.3, 0.8, 0.44, 0.09]), 0.05, 1);
      carve(egg(ax - 0.37, v - 0.27, n - 0.58, 0.19, 0.125, 0.15), 0.03, 15);
      add(egg(ax - 0.37, v - 0.27, n - 0.45, 0.155, 0.115, 0.1), 8);
      paint(max(disc(ax - 0.37, v - 0.27, 0.062), 0.3 - n), 9);
      melt(tube(ax, v, n, [0.22, 0.12, 0.52, 0.06, 0.42, 0.1, 0.48, 0.08, 0.6, 0.2, 0.32, 0.07]), 0.04, 1);
      // Lip curled over the tusk.
      melt(egg(ax - 0.28, v + 0.16, n - 0.46, 0.32, 0.12, 0.18), 0.05, 1);
      add(tube(ax, v, n, [0.0, -0.5, 0.48, 0.1, 0.26, -0.46, 0.48, 0.1, 0.5, -0.42, 0.38, 0.08]), 1);
      paint(max(abs(v + 0.32 - 0.2 * ax) - 0.035, ax - 0.5), 15);
    } else {
      // Plate with three screws over a great round lens in a thick rim.
      add(smax(box(x - 0.25, v - 0.8, n - 0.42, 0.26, 0.15, 0.13, 0.04), -x, 0.02), 13);
      for (let i = 0; i < 3; i++) add(egg(x - 0.12 - 0.13 * i, v - (i === 1 ? 0.85 : 0.76), n - 0.56, 0.052, 0.052, 0.04), 14);
      const px = (x - 0.33) * 0.94 + (v - 0.24) * 0.2, pv = (v - 0.24) * 0.94 - (x - 0.33) * 0.2, d = disc(px, pv, 0.27, 0.23);
      add(hypot(d, n - 0.48) - 0.09, 11);
      carve(max(d + 0.03, 0.4 - n), 0.02, 15);
      add(egg(px, pv, n - 0.4, 0.2, 0.18, 0.14), 10);
      paint(max(disc(px, pv, 0.075), 0.3 - n), 9);
      // Bare teeth, and a jaw plate cut to a corner under them.
      carve(box(x - 0.24, v + 0.31, n - 0.5, 0.25, 0.18, 0.12, 0.02), 0.02, 15);
      add(box(every(x - 0.25, 4, 0.115), v + 0.23, n - 0.44, 0.048, 0.085, 0.07, 0.03), 7);
      add(box(every(x - 0.22, 4, 0.115), v + 0.4, n - 0.42, 0.048, 0.075, 0.07, 0.03), 7);
      add(smax(poly(x, v, [0.0, -0.48, 0.44, -0.44, 0.56, -0.56, 0.44, -0.72, 0.3, -0.6, 0.0, -0.6]) - 0.02, abs(n - 0.4) - 0.12, 0.03), 2);
    }
    // One tusk stands at each corner of the mouth.
    add(tube(ax, v, n, [0.46, -0.42, 0.5, 0.09, 0.55, -0.26, 0.56, 0.075, 0.6, -0.08, 0.56, 0.02]), 7);
    // Half a snout, and the ring through it.
    add(smax(egg(x + 0.09, v - 0.08, n - 0.53, 0.26, 0.18, 0.25), x - 0.03, 0.02), 5);
    const rv = v + 0.08;
    add(max(hypot(hypot(x + 0.03, rv) - 0.215, n - 0.74 + 0.2 * rv) - 0.072, rv - 0.09), 6);
  }
  if (v < 0.25) {
    // Beard in locks, arms with a cuff round each, and the straps.
    const e = egg(x, v + 0.77, n - 0.24, 0.6, 0.26, 0.3);
    add(e < 0.1 ? e - 0.045 * sin(atan2(x, 0.4 - v) * 26 + 2.2 * sin(v * 15)) : e, 4);
    const f = limb(ax, v, n, 0.74, 0.08, 0.14, 0.88, -0.44, 0.1, 0.13, 0.2);
    add(f < 0.1 ? f - 0.025 * sin(v * 30 + 3 * sin(ax * 14)) : f, 4);
    add(smax(limb(ax, v, n, 0.76, 0.0, 0.14, 0.86, -0.36, 0.12, 0.2, 0.23), abs((ax - 0.81) * 0.26 - (v + 0.16) * 0.966) - 0.075, 0.04), 12);
    const su = (ax - 0.73) * 0.86 + (v + 0.74) * 0.5, sv = (v + 0.74) * 0.86 - (ax - 0.73) * 0.5;
    add(box(su, sv, n - 0.24, 0.13, 0.32, 0.12, 0.05), 13);
    add(egg(su, abs(sv) - 0.13, n - 0.37, 0.065, 0.065, 0.045), 14);
  }
  return max(dist(), -z);
}, { step: 0.62, defaults: { tusk: '#efe8da', pupil: '#1c191e', gap: '#1b181d' } });

// --- Goldenstar Keycap: Automaton Sokratis -------------------------------------------------------------
// The owl of letters half rebuilt, square as the key: a live eye in a fan of lashes on the left, a wheel for an eye on the
// right, a thorny cord plaited round the brow, gears let into the skull and a wide ribbed grin.

const autoSokratisFan = Array.from({ length: 11 }, (_, i) => { const a = 2.5 + i * 0.29; return [cos(a), sin(a), 0.47 + 0.06 * sin(i * 0.6)]; });

model('225979a8', 'Goldenstar Keycap', 'Automaton Sokratis', 'body skull cord thorn lash eye iris wheel lens beak socket lip grin gear curl', { skull: 'body', thorn: 'cord', socket: 'body', wheel: 'eye', gear: 'wheel', curl: 'lash', grin: 'lash', lip: 'socket' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, left = x < 0;
  begin();
  add(wedge(x, y, z, 0.95, 0.18, 1.16, 0.24, 0.18), 0);
  if (dist() > 0.8) return dist() - 0.55;
  if (z > 0.6 && left) paint(max(x + 0.02, 0.44 - v), 1);
  if (z > 0.95) {
    // A gear flat in the crown, and a curled shoot at the back corner.
    const gx = x - 0.42, gy = y - 0.32, r = hypot(gx, gy), a = atan2(gy, gx);
    add(max(r - 0.32 - 0.03 * sin(a * 11), abs(z - 1.16) - 0.08) * 0.8, 13);
    if (r < 0.26) carve(max(abs(r - 0.18) - 0.045, 0.12 - abs(sin(a * 4)) , 1.18 - z), 0.02, 0);
    add(tube(x, y, z, [-0.32, 0.72, 1.2, 0.05, -0.5, 0.79, 1.24, 0.09, -0.68, 0.74, 1.25, 0.12, -0.82, 0.6, 1.18, 0.09]) - 0.02 * sin(x * 34), 14);
  }
  if (x > 0.7) {
    const r = hypot(y - 0.28, z - 0.74), a = atan2(z - 0.74, y - 0.28);
    add(max(r - 0.26 - 0.025 * sin(a * 11), abs(x - 0.86) - 0.13) * 0.8, 13);
    if (r < 0.2) carve(max(abs(r - 0.13) - 0.04, 0.95 - x), 0.02, 0);
  }
  if (n < -0.55) return dist();
  // Two cords twisted together from temple to temple, set with thorns.
  if (v > -0.2) {
    const s = x * 8.5, p = v - 0.46 + 0.36 * x * x, q = n - 0.4 + 0.2 * x ** 4;
    add(min(hypot(p - 0.07 * sin(s), q - 0.05 * cos(s)), hypot(p + 0.07 * sin(s), q + 0.05 * cos(s))) * 0.78 - 0.07 + max(0, ax - 1.0), 2);
    add(limb(x, v, n, -0.06, 0.5, 0.46, -0.08, 0.7, 0.55, 0.075, 0.02), 3);
    add(limb(ax, v, n, 0.58, 0.38, 0.4, 0.66, 0.56, 0.5, 0.07, 0.02), 3);
    add(limb(ax, v, n, 0.88, 0.2, 0.26, 1.04, 0.32, 0.34, 0.07, 0.02), 3);
    add(limb(ax, v, n, 0.3, 0.42, 0.46, 0.27, 0.3, 0.6, 0.065, 0.02), 3);
  }
  if (n > -0.1 && v < 0.42) {
    if (left) {
      // Lashes: a fan of soft feathers under and beside the eye.
      const u = x + 0.44, w = v + 0.06;
      add(egg(u, w, n - 0.22, 0.4, 0.36, 0.22), 4);
      for (const [c, s, r] of autoSokratisFan) add(limb(u, w, n, c * 0.2, s * 0.2, 0.4, c * r * 1.12, s * r * 0.94, 0.28, 0.05, 0.06), 4);
      add(smax(egg(u, w - 0.03, n - 0.4, 0.25, 0.195, 0.15), x + 0.02, 0.02), 5);
      paint(max(disc(u, w - 0.03, 0.085), 0.4 - n), 6);
    } else {
      // The other socket is a six-sided plate with a spoked wheel in it.
      const u = x - 0.4, w = v + 0.04;
      add(smax(poly(x, v, [0.05, 0.26, 0.66, 0.26, 0.86, 0.02, 0.8, -0.32, 0.46, -0.5, 0.16, -0.34]) - 0.02, abs(n - 0.28) - 0.17, 0.05), 10);
      const d = hypot(u, w), a = atan2(w, u);
      carve(max(d - 0.29, 0.36 - n), 0.03, 11);
      add(egg(u, w, n - 0.36, 0.24, 0.24, 0.14), 7);
      if (d > 0.1 && d < 0.215 && n > 0.4) carve(max(abs(sin(a * 5)) * d - 0.028, d - 0.2, 0.11 - d), 0.01, 11);
      add(hypot(d - 0.235, n - 0.42) - 0.035, 7);
      add(egg(u, w, n - 0.47, 0.1, 0.1, 0.05), 6);
    }
    // One small lens hung between them, and the beak.
    add(egg(x + 0.13, v + 0.08, n - 0.6, 0.14, 0.14, 0.08), 8);
    if (n > 0.2) {
      add(tube(x, v, n, [0, -0.24, 0.5, 0.1, 0, -0.38, 0.56, 0.15, 0, -0.56, 0.58, 0.05]), 9);
      melt(egg(ax - 0.12, v + 0.46, n - 0.48, 0.09, 0.1, 0.1), 0.05, 9);
    }
  }
  if (v < -0.4 && n > -0.3) {
    // The grin: a dark lip bent up at both ends, ribbed inside, and a bolted plate at each corner.
    const m = v + 0.78 - 0.42 * x * x, d = smax(abs(m) - 0.16 + 0.22 * x * x, ax - 0.64, 0.06);
    add(smax(d, abs(n - 0.16) - 0.24, 0.06), 11);
    if (n > 0.2) { carve(max(d + 0.065, 0.36 - n), 0.02, 12); if (material() === 12 && dist() < 0.05) swell(0.016 * sin(x * 48)); }
    add(smax(poly(ax, v, [0.66, -0.36, 1.0, -0.4, 1.02, -1.04, 0.86, -1.1]) - 0.02, abs(n - 0.06) - 0.24, 0.05), 0);
    add(egg(ax - 0.26, v + 1.0, n - 0.38, 0.07, 0.07, 0.05), 0);
    add(egg(ax - 0.84, v + 0.56, n - 0.32, 0.07, 0.07, 0.05), 0);
  }
  return max(dist(), -z);
}, { step: 0.62, defaults: { iris: '#201c22', lens: '#d8d4d4' } });

// --- Latrialum: Flakes: Imperial -----------------------------------------------------------------------
// The tall Flakes key with sheets of platinum leaf, torn and crumpled, lying in smoky resin.

const imperialKey = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + (corner - 0.08) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  const u = x / tx, roof = z - h - tip * w + dish * (1 - min(1, u * u));
  return smax(smax(side, roof * 0.97, edge), -z, 0.04);
};
const imperialFlakes = (x, y, z) => {
  begin();
  add(imperialKey(x, y, z, 0.7, 0.73, 1.18, 0.05, 0.05, 0.12, 0.14, 0.07, 0.05), 0);
  paint(max(rect(x, y - 0.05, 0.64, 0.68, 0.13), 1.05 - z), 1);
  return dist();
};
/** The lower key Latrialum pours its pictures into, with a flat clear block set in the top. */
const imperialBlock = (x, y, z) => {
  begin();
  add(imperialKey(x, y, z, 0.74, 0.76, 1.06, 0.06, 0.06, 0.05, 0.14, 0.05, 0.012), 0);
  paint(max(rect(x, y - 0.06, 0.69, 0.71, 0.12), 0.94 - z), 1);
};
/** Strokes on that block: lists of u, w (each -1 to 1 across it) with a half-width in front. */
const imperialStrokes = (x, y, list) => {
  let d = 9;
  for (const p of list) for (let i = p.length === 3 ? 1 : 3; i < p.length; i += 2) { const j = max(1, i - 2); d = min(d, line(x, y, p[j] * 0.69, p[j + 1] * 0.71 + 0.06, p[i] * 0.69 + 1e-4, p[i + 1] * 0.71 + 0.06, p[0])); }
  return d;
};

model('8da1c493', 'Latrialum', 'Flakes: Imperial', 'body top', { top: 'body' }, imperialFlakes, { step: 0.75 });

// --- Latrialum: ThermalCaps ----------------------------------------------------------------------------
// Four bars laid across the clear block from side to side, standing just proud of it.

model('17f15f29', 'Latrialum', 'ThermalCaps', 'body glass bar', { glass: 'body' }, (x, y, z) => {
  imperialBlock(x, y, z);
  if (z > 0.8) {
    const w = y - 0.1, q = every(w, 4, 0.235);
    add(box(x, q, z - 1.05 - 0.06 * y, 0.72, 0.054, 0.045, 0.02), 2);
  }
  return dist();
}, { step: 0.8 });

// --- Latrialum: Seiche ---------------------------------------------------------------------------------
// A moon cut off by the corner of the block, over two waves that curl at each other.

const seicheWaves = [
  [0.045, -0.91, -0.38, -0.67, -0.34, -0.44, -0.44, -0.36, -0.63], [0.034, -0.59, -0.57, -0.47, -0.64, -0.45, -0.74, -0.5, -0.84], [0.022, -0.91, -0.55, -0.72, -0.5],
  [0.034, -0.89, -0.69, -0.72, -0.66, -0.62, -0.77], [0.034, -0.89, -0.89, -0.72, -0.86, -0.58, -0.94],
  [0.036, -0.25, -0.52, -0.12, -0.68, 0.07, -0.74, 0.22, -0.65, 0.2, -0.53, 0.1, -0.56], [0.036, -0.29, -0.71, -0.12, -0.82, 0.02, -0.95], [0.028, -0.36, -0.86, -0.24, -0.95],
  [0.045, 0.37, -0.45, 0.35, -0.34, 0.49, -0.25, 0.65, -0.33, 0.69, -0.49, 0.61, -0.66, 0.42, -0.775, 0.19, -0.85], [0.032, 0.36, -0.93, 0.5, -0.86, 0.62, -0.94],
  [0.05, 0.2, -0.17, 0.26, -0.04, 0.455, 0.05, 0.68, -0.0, 0.9, -0.11], [0.045, 0.9, -0.36, 0.91, -0.52, 0.86, -0.68, 0.74, -0.86], [0.03, 0.92, -0.86, 0.84, -0.94],
];

model('4008ae22', 'Latrialum', 'Seiche', 'body glass moon rim wave', { glass: 'body', rim: 'moon' }, (x, y, z) => {
  imperialBlock(x, y, z);
  if (z > 0.9) {
    const r = max(disc(x + 0.29, y - 0.42, 0.39), -0.625 - x, y - 0.71);
    if (r < 0) { paint(r, 3); paint(r + 0.04, 2); }
    if (y < 0.25) raise(imperialStrokes(x, y, seicheWaves), 0.028, 4, 0.02);
  }
  return dist();
}, { step: 0.8 });

// --- Latrialum: Ouroboros ------------------------------------------------------------------------------
// The clear block with one ring stirred into it by hand. No two rings are alike, so each colorway has its own.

model('8792c99d', 'Latrialum', 'Ouroboros', 'body glass', { glass: 'body' }, (x, y, z) => { imperialBlock(x, y, z); return dist(); }, { step: 0.85 });

// --- Latrialum: Empyrean -------------------------------------------------------------------------------
// The same block with drifts of fine glitter hanging in it like a nebula.

model('b9ff91c1', 'Latrialum', 'Empyrean', 'body glass', { glass: 'body' }, (x, y, z) => { imperialBlock(x, y, z); return dist(); }, { step: 0.85 });

// --- Latrialum: Flakes: Serenic ------------------------------------------------------------------------
// The tall Flakes key with crumbs of foil that turn from black to teal and violet.

model('8ac3fe0', 'Latrialum', 'Flakes: Serenic', 'body top', { top: 'body' }, imperialFlakes, { step: 0.75 });

// --- Latrialum: Corrupted ------------------------------------------------------------------------------
// A milky key whose clear block is being eaten by folds of coloured resin.

model('949e1b8b', 'Latrialum', 'Corrupted', 'body glass', { glass: 'body' }, (x, y, z) => { imperialBlock(x, y, z); return dist(); }, { step: 0.85 });

// --- Latrialum: Encapsulated: Chaldea ------------------------------------------------------------------
// Two linked diamonds, the upper one broken open, standing in the window of a plain key.

const chaldeaMark = [[0.062, 0.15, 0.62, 0.05, 0.82, -0.49, 0.27, -0.03, -0.32, 0.44, 0.16, 0.31, 0.38], [0.062, 0, 0.29, -0.49, -0.25, -0.05, -0.85, 0.48, -0.29, 0, 0.29], [0.02, 0.31, 0.4, 0.33, 0.54], [0.03, 0.3, 0.38, 0.2, 0.26]];

model('5eda7baf', 'Latrialum', 'Encapsulated: Chaldea', 'body glass mark', { glass: 'body' }, (x, y, z) => {
  imperialBlock(x, y, z);
  if (z > 0.9) raise(imperialStrokes(x, y, chaldeaMark), 0.02, 2, 0.01);
  return dist();
}, { step: 0.8 });

// --- Latrialum: Textured: Moiety -----------------------------------------------------------------------
// Half and half: the left side of the block is covered in raised, broken squiggles, the right side left bare.

const moietyLines = [
  [0.029, -0.76, 0.6, -0.64, 0.8], [0.029, -0.53, 0.5, -0.52, 0.68, -0.4, 0.8], [0.04, -0.34, 0.6], [0.029, -0.02, 0.62, -0.17, 0.64, -0.2, 0.78, -0.07, 0.86],
  [0.029, -0.44, 0.41, -0.32, 0.42, -0.18, 0.5, -0.03, 0.44], [0.029, -0.73, 0.48, -0.64, 0.26, -0.76, 0.06], [0.029, -0.64, 0.26, -0.49, 0.26, -0.4, 0.13, -0.31, -0.05], [0.03, -0.68, 0.13, -0.55, 0.02],
  [0.029, -0.05, 0.24, -0.15, 0.31, -0.26, 0.26, -0.2, 0.1], [0.029, -0.66, -0.08, -0.54, -0.14, -0.4, -0.2], [0.027, -0.82, -0.1, -0.82, -0.17],
  [0.029, -0.82, -0.6, -0.8, -0.38, -0.69, -0.31, -0.5, -0.33], [0.04, -0.63, -0.48],
  [0.031, -0.64, -0.7, -0.37, -0.47, -0.2, -0.22, -0.05, 0.03], [0.031, -0.37, -0.47, -0.2, -0.57, -0.05, -0.84], [0.027, -0.1, -0.16, -0.04, -0.28, -0.12, -0.42], [0.029, -0.44, -0.86, -0.34, -0.7, -0.2, -0.86], [0.031, -0.78, -0.86], [0.03, -0.62, -0.84, -0.6, -0.88],
];

model('e60d602d', 'Latrialum', 'Textured: Moiety', 'body glass line', { glass: 'body' }, (x, y, z) => {
  imperialBlock(x, y, z);
  if (z > 0.9 && x < 0.08) raise(imperialStrokes(x, y, moietyLines), 0.03, 2, 0.02);
  return dist();
}, { step: 0.8 });

// --- Latrialum: Retired: SeaCaps -----------------------------------------------------------------------
// A soft, low pillow of a key: broken sea glass in clear resin over a white foot, with something sunk in it.

model('e24e82ae', 'Latrialum', 'Retired: SeaCaps', 'body sea', {}, (x, y, z) => {
  begin();
  add(imperialKey(x, y, z, 0.76, 0.78, 1.02, 0.02, 0.02, 0.55, 0.42, 0.34, -0.03), 0);
  paint(0.34 + 0.05 * sin(x * 3 + 1) - z, 1);
  return dist();
}, { step: 0.7 });

// --- Latrialum: Flakes: Cataclysmic --------------------------------------------------------------------
// The tall Flakes key with coal-black flakes spilled down it.

model('c6639cc2', 'Latrialum', 'Flakes: Cataclysmic', 'body top', { top: 'body' }, imperialFlakes, { step: 0.75 });

// --- Latrialum: Flakes: Cursed -------------------------------------------------------------------------
// The tall Flakes key with crumbs of red foil, nearly black until they catch the light.

model('28b052a5', 'Latrialum', 'Flakes: Cursed', 'body top', { top: 'body' }, imperialFlakes, { step: 0.75 });

// --- Latrialum: Flakes: Celestial ------------------------------------------------------------------
// The tall Flakes key in milky resin, with a trail of violet leaf that flashes pink where it turns.

const celestialKey = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + (corner - 0.08) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  const u = x / tx, roof = z - h - tip * w + dish * (1 - min(1, u * u));
  return smax(smax(side, roof * 0.97, edge), -z, 0.04);
};

model('3d964f52', 'Latrialum', 'Flakes: Celestial', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(celestialKey(x, y, z, 0.7, 0.73, 1.18, 0.05, 0.05, 0.12, 0.14, 0.07, 0.05), 0);
  paint(max(rect(x, y - 0.05, 0.64, 0.68, 0.13), 1.05 - z), 1);
  return dist();
}, { step: 0.75 });

// --- Latrialum: Encapsulated: Saitei ---------------------------------------------------------------
// A crescent lying on its back under clear resin, with a pearl held in it and three dots above.

const saiteiMoon = (x, q) => max(disc(x, q, 0.6), -disc(x, q - 0.14, 0.515));

model('c2021698', 'Latrialum', 'Encapsulated: Saitei', 'body glass moon dot pearl', { glass: 'body', dot: 'moon', pearl: 'dot' }, (x, y, z) => {
  begin();
  add(celestialKey(x, y, z, 0.74, 0.76, 1.08, 0.06, 0.06, 0.06, 0.14, 0.06, 0.03), 0);
  if (z > 0.9) {
    const w = rect(x, y - 0.06, 0.69, 0.71, 0.12), q = y - 0.01;
    paint(w, 1);
    if (abs(w) < 0.05) swell(-0.016 * clamp(1 - abs(w) / 0.03));
    paint(saiteiMoon(x, q), 2);
    paint(min(hypot(x, q - 0.53), hypot(x, q - 0.37), hypot(x, q - 0.21)) - 0.057, 3);
    paint(hypot(x, q + 0.05) - 0.115, 4);
  }
  return dist();
}, { step: 0.85 });

// --- Latrialum: Encapsulated: Saikou ---------------------------------------------------------------
// The same clear top with a large pearl near its far edge and three dots dripping from it.

model('3b964610', 'Latrialum', 'Encapsulated: Saikou', 'body glass dot pearl', { glass: 'body', pearl: 'dot' }, (x, y, z) => {
  begin();
  add(celestialKey(x, y, z, 0.74, 0.76, 1.08, 0.06, 0.06, 0.06, 0.14, 0.06, 0.03), 0);
  if (z > 0.9) {
    const w = rect(x, y - 0.06, 0.69, 0.71, 0.12), q = y - 0.05;
    paint(w, 1);
    if (abs(w) < 0.05) swell(-0.016 * clamp(1 - abs(w) / 0.03));
    paint(min(hypot(x, q), hypot(x, q + 0.2), hypot(x, q + 0.4)) - 0.07, 2);
    paint(hypot(x, q - 0.36) - 0.155, 3);
  }
  return dist();
}, { step: 0.85 });

// --- Latrialum: Doggo ------------------------------------------------------------------------------
// A samoyed's head coming out of a key of fur: small pricked ears, a wide cheek ruff, a short muzzle with
// a big nose, and the coat falling down to the edges.

model('9524e2f2', 'Latrialum', 'Doggo', 'body head ear inner nose eye pupil mouth', { head: 'body', ear: 'head', inner: 'ear', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.3, 1.16, 0.3, 0.34), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (dist() < 0.05) swell(0.012 * sin((abs(x) > 0.8 ? y : x) * 19 + 1.5 * sin(v * 6)) * smooth(0.1, -0.4, v) * smooth(0.1, 0.4, z));
  if (n > -0.3) {
    // Skull, cheeks and the ruff under them.
    melt(egg(x, v - 0.3, n - 0.22, 0.66, 0.56, 0.44), 0.1, 1);
    melt(egg(ax - 0.42, v - 0.0, n - 0.28, 0.4, 0.36, 0.3), 0.08, 1);
    melt(egg(x, v + 0.22, n - 0.36, 0.5, 0.26, 0.26), 0.08, 1);
    if (dist() < 0.05 && v < 0.2) swell(0.016 * sin(atan2(x, v - 0.3) * 26 + 6 * noise(x * 4, v * 4, 1, 3)) * smooth(0.35, 0.7, hypot(x, v - 0.3)) * smooth(1.1, 0.8, hypot(x, v - 0.3)));
    if (v > 0.45) {
      const p = ax - 0.49, q = v - 0.66, e = smax((abs(p - 0.12 * q) - 0.24 * (1 - q / 0.44)) * 0.86, -q - 0.12, 0.06);
      melt(smax(e, abs(n - 0.32 - 0.1 * q) - 0.11, 0.09), 0.07, 2);
      if (n > 0.32) paint(max(e + 0.09, -q), 3);
    }
    if (n > 0.3) {
      // Brows, bridge and muzzle.
      melt(egg(ax - 0.2, v - 0.42, n - 0.6, 0.15, 0.08, 0.08), 0.08, 1);
      melt(limb(x, v, n, 0, 0.3, 0.58, 0, 0.04, 0.78, 0.13, 0.15), 0.08, 1);
      melt(egg(x, v + 0.08, n - 0.7, 0.25, 0.2, 0.22), 0.06, 1);
      sink(min(limb(x, v, n, 0, -0.1, 0.92, 0, -0.18, 0.9, 0.02), tube(ax, v, n, [0, -0.18, 0.9, 0.022, 0.11, -0.2, 0.86, 0.022, 0.2, -0.15, 0.78, 0.018])), 0.04, 7, 0.01);
      add(egg(x, v - 0.02, n - 0.89, 0.16, 0.115, 0.1), 4);
      const g = egg(ax - 0.27, v - 0.27, n - 0.62, 0.088, 0.075, 0.08);
      add(g, 5);
      if (material() === 5) paint(hypot(ax - 0.265, v - 0.27) - 0.04, 6);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { nose: '#1b191d', eye: { c: '#1b191d', matte: true }, pupil: { c: '#1b191d', matte: true }, mouth: '#6c6468' } });

// --- P.Craft Studio: Limited Raffle: Toad ----------------------------------------------------------
// A toad pulled down over an ogre's head like a helmet: its knuckled back on top, round eyes at both ends
// of a band, and under its lip a scowling face with two rows of square teeth, hoses at the cheeks, big feet.

const TOAD_HOSE = [0.64, -0.04, 0.4, 0.075, 0.76, -0.2, 0.42, 0.08, 0.77, -0.38, 0.44, 0.08, 0.64, -0.54, 0.5, 0.08, 0.46, -0.6, 0.56, 0.075];
const TOAD_RIDGE = [0, 0.71, 0.4, 0.06, 0.42, 0.71, 0.38, 0.06, 0.58, 0.79, 0.36, 0.065, 0.78, 0.79, 0.28, 0.065, 0.94, 0.66, 0.16, 0.06];
const TOAD_FACE = [0, 0.32, 0.62, 0.32, 0.68, 0.1, 0.62, -0.1, 0.7, -0.38, 0.62, -0.5, 0.48, -0.28, 0.26, -0.13, 0, -0.09];

model('fe0a2184', 'P.Craft Studio', 'Limited Raffle - Toad', 'body back ridge band eye rim lip tongue face iris lid mark tooth gap jaw hose disc toe buckle strap', {
  back: 'body', ridge: 'body', lip: 'body', rim: 'ridge', iris: 'eye', mark: 'ridge', jaw: 'face', hose: 'body', disc: 'mark', toe: 'face', buckle: 'body', strap: 'tooth',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.2, 0.02, 0.18), 0);
  if (dist() > 0.85) return dist() - 0.55;
  if (n > -0.6) {
    // The back: five rows of knuckles running away over the top.
    if (v > 0.5) {
      const k = clamp(round(x / 0.36), -2, 2);
      add(egg(x - k * 0.36, v - 0.8, n + 0.02 + 0.03 * k * k, 0.215, 0.23, 0.28), 1);
      melt(egg(x - k * 0.35, v - 0.84, n + 0.3, 0.215, 0.2, 0.32), 0.05, 1);
    }
    add(tube(ax, v, n, TOAD_RIDGE), 2);
    // Head band, flaring round the eyes, and the lip below it.
    if (v > 0) {
      const w = 0.17 + 0.05 * smooth(0.45, 0.65, ax);
      add(smax(abs(v - 0.53) - w, smax(n - 0.52 + 0.24 * ax * ax * ax, ax - 0.98, 0.1), 0.06), 3);
      add(tube(ax, v, n, [0, 0.34, 0.58, 0.075, 0.4, 0.32, 0.54, 0.07, 0.72, 0.3, 0.4, 0.07, 0.95, 0.34, 0.16, 0.07]), 6);
      add(egg(x, v - 0.36, n - 0.62, 0.09, 0.06, 0.07), 6);
      const e = hypot(ax - 0.74, v - 0.55);
      add(smax(e - 0.19, abs(n - 0.42) - 0.15, 0.04), 5);
      add(smax(e - 0.135, abs(n - 0.48) - 0.15, 0.04), 4);
      carve(smax(e - 0.05, 0.56 - n, 0.01), 0.015, 5);
    }
    if (v < 0.4) {
      // Feet, then flaps hanging behind the cheeks.
      add(egg(ax - 0.76, v + 0.78, n - 0.2, 0.26, 0.26, 0.28), 0);
      add(egg(every(ax - 0.77, 3, 0.15), v + 0.99, n - 0.26, 0.075, 0.06, 0.09), 17);
      add(limb(ax, v, n, 0.8, 0.24, 0.26, 0.86, -0.1, 0.16, 0.1, 0.12), 11);
      add(limb(ax, v, n, 0.94, -0.12, 0.0, 0.94, -0.56, 0.0, 0.11, 0.13), 0);
      // The face, a mask that dips to a point at each side of the mouth.
      add(egg(x, v + 0.3, n - 0.12, 0.7, 0.66, 0.34), 13);
      const f = poly(ax, v, TOAD_FACE);
      if (n > 0.1) {
        add(smax(f - 0.03, abs(n - 0.42 + 0.3 * ax * ax) - 0.13, 0.07), 8);
        // Two rows of teeth bent round the front, and the jaw closing under them.
        const t = 0.54 - 0.3 * ax * ax, r = v + 0.32 + 0.36 * ax * ax, c = every(x, 6, 0.19), o = r < 0 ? r + 0.115 : r - 0.115;
        if (ax < 0.7) add(box(c, o, n - t + 0.1, 0.082, 0.102, 0.14, 0.03), 12);
        melt(tube(ax, v, n, [0, -0.64, 0.6, 0.075, 0.28, -0.63, 0.57, 0.08, 0.5, -0.54, 0.48, 0.07, 0.58, -0.44, 0.44, 0.03]), 0.02, 14);
        add(egg(x, v + 0.76, n - 0.36, 0.46, 0.24, 0.22), 18);
        add(box(x, v + 0.8, n - 0.56, 0.09, 0.14, 0.09, 0.03), 19);
        add(box(ax - 0.2, v + 0.74, n - 0.54, 0.07, 0.07, 0.07, 0.02), 11);
        // Eyes under a hard brow.
        const a = (ax - 0.4) * 0.91 + (v - 0.08) * 0.42, b = (v - 0.08) * 0.91 - (ax - 0.4) * 0.42;
        carve(max(disc(a, b, 0.24, 0.15), 0.48 - n), 0.015, 10);
        paint(max(disc(a, b, 0.25, 0.165), rect(ax, v - 0.2, 0.31, 0.12, 0.05)), 10);
        add(smax(egg(a, b + 0.02, n - 0.46, 0.185, 0.12, 0.14), b - 0.05, 0.02), 9);
        add(smax(poly(ax, v, [0, 0.05, 0.09, 0.03, 0.03, -0.09, 0, -0.1]), abs(n - 0.56) - 0.08, 0.03), 11);
        if (ax < 0.32 && v > 0.08) paint(rect(x, v - 0.21, 0.29, 0.115, 0.06), 10);
        add(box(ax - 0.11, v - 0.215, n - 0.62, 0.125, 0.07, 0.1, 0.06), 7);
        add(egg((ax - 0.5) * 0.8 + (v + 0.04) * 0.6, (v + 0.04) * 0.8 - (ax - 0.5) * 0.6, n - 0.46, 0.1, 0.05, 0.06), 11);
      }
      // Hoses from the ears into the jaw.
      add(tube(ax, v, n, TOAD_HOSE), 15);
      add(egg(ax - 0.68, v + 0.13, n - 0.4, 0.09, 0.15, 0.14), 16);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Toad', step: 0.6, defaults: { lid: '#1c1a1e', gap: '#1c1a1e' } });

// --- P.Craft Studio: Limited Raffle: Lady Serpent --------------------------------------------------
// A smiling woman looking out from under a serpent's head: horns and a lotus crown above it, feathers and
// folded cloth beside it, a horned skull hanging at each ear, thin arms bent at the elbows below.

const SERPENT_HORN = [0.14, 0.44, 0.78, 0.085, 0.32, 0.49, 0.76, 0.095, 0.47, 0.61, 0.7, 0.085, 0.55, 0.78, 0.66, 0.07, 0.55, 1.02, 0.62, 0.02];
const SERPENT_PLATE = [0, 0.2, 0.09, 0.3, 0.22, 0.4, 0.2, 0.5, 0.08, 0.54, 0, 0.51];
const SERPENT_LIP = [0, -0.12, 0.8, 0.055, 0.26, -0.11, 0.74, 0.065, 0.44, -0.12, 0.58, 0.075, 0.55, -0.32, 0.5, 0.02];
const SERPENT_HAIR = [0.36, -0.2, 0.56, 0.075, 0.46, -0.34, 0.58, 0.08, 0.48, -0.62, 0.54, 0.085, 0.42, -0.94, 0.44, 0.055];
const SERPENT_ARM = [0.64, -0.5, 0.34, 0.075, 0.97, -0.68, 0.2, 0.095, 0.78, -0.86, 0.3, 0.085, 0.52, -0.92, 0.36, 0.06];
const SERPENT_CLOTH = [0.5, 0.42, 0.72, 0.36, 0.7, 0.06, 0.6, -0.08, 0.5, -0.02];

const serpentLump = (u, w) => { const j = floor(w), p = u + 0.5 * (j & 1), q = p - floor(p) - 0.5, r = w - j - 0.5; return max(0, 1 - 4 * (q * q + r * r)); };

/** Is this point near a group of parts? d is the distance to a box around them; far away, that will do. */
const serpentNear = (d) => { if (d < 0.1) return true; add(d, 0); return false; };

/** A leaf-shaped feather from the middle (a, b), turned by t, with a rib and a few barbs. */
const serpentFeather = (p, v, n, a, b, t, h, w, m) => {
  const c = cos(t), s = sin(t), q = (p - a) * c + (v - b) * s, r = (v - b) * c - (p - a) * s, d = disc(q, r, h, w);
  add(smax(d, abs(n + 0.5 * abs(r) - 0.012 * sin((q - abs(r)) * 45)) - 0.07, 0.04), m);
};

model('d797933c', 'P.Craft Studio', 'Limited Raffle - Lady Serpent', 'body rim crest petal horn plate snake slit lip tooth face eye line chin hair wing cloth skull socket spike fang arm rope', {
  rim: 'body', petal: 'horn', plate: 'horn', lip: 'snake', tooth: 'snake', chin: 'face', cloth: 'wing', spike: 'horn', fang: 'spike', arm: 'hair', rope: 'rim',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, far = max(n - 0.96, ax - 1.1, abs(v) - 1.18);
  if (far > 0.15) return far;
  begin();
  add(wedge(x, y, z, 0.93, 0.16, 1.16, 0.04, 0.16), 0);
  if (dist() < 0.06 && (n < 0.02 || v < -0.4)) swell(0.045 * serpentLump((abs(x) > abs(y) ? y : x) * 3.6, z * 4));
  if (serpentNear(max(-n - 0.26, 0.74 - v))) add(tube(ax, v, n, [0, 1.0, -0.06, 0.1, 0.6, 0.98, -0.08, 0.1, 0.9, 0.86, -0.14, 0.09]), 1);
  // Feathers and the cloth folded beside the serpent's head.
  if (serpentNear(max(0.44 - ax, abs(v - 0.36) - 0.52, abs(n - 0.32) - 0.24))) {
    serpentFeather(ax, v, n - 0.46, 0.66, 0.68, 1.0, 0.26, 0.11, 15);
    serpentFeather(ax, v, n - 0.36, 0.78, 0.5, 0.42, 0.26, 0.12, 15);
    serpentFeather(ax, v, n - 0.28, 0.86, 0.34, -0.2, 0.23, 0.11, 15);
    add(smax(poly(ax, v, SERPENT_CLOTH) - 0.02, abs(n - 0.42 + 0.7 * abs(ax - 0.61) - 0.05 * sin(v * 16)) - 0.08, 0.03), 16);
  }
  // Skulls and arms.
  if (serpentNear(max(0.42 - ax, v - 0.32, -1.02 - v, n - 0.56, -n))) {
    const p = ax - 0.78;
    add(smin(egg(p, v + 0.1, n - 0.26, 0.2, 0.21, 0.22), egg(p + 0.02, v + 0.31, n - 0.26, 0.16, 0.16, 0.2), 0.08), 17);
    if (n > 0.28) {
      carve(egg(abs(p) - 0.09, v + 0.15, n - 0.48, 0.07, 0.08, 0.12), 0.02, 18);
      carve(egg(p, v + 0.29, n - 0.5, 0.03, 0.045, 0.1), 0.015, 18);
    }
    add(egg(every(p + 0.02, 4, 0.08), v + 0.47, n - 0.32, 0.042, 0.065, 0.08), 20);
    add(tube(ax, v, n, [0.88, 0.02, 0.3, 0.09, 1.0, 0.1, 0.32, 0.07, 1.04, 0.3, 0.34, 0.012]), 19);
    add(tube(ax, v, n, SERPENT_ARM), 21);
  }
  if (serpentNear(max(v + 0.88, ax - 0.55, 0.2 - n, n - 0.46))) add(tube(ax, v, n, [0.03, -1.0, 0.36, 0.045, 0.22, -1.02, 0.36, 0.075, 0.5, -0.95, 0.3, 0.025]), 22);
  // Lotus crown.
  if (serpentNear(max(0.2 - v, ax - 0.46, n - 0.6, 0.24 - n))) {
    const t = atan2(x, v - 0.4), d = disc(x, v - 0.57, 0.42, 0.35) - 0.022 * cos(t * 9);
    add(smax(d, abs(n - 0.4 - 0.12 * smooth(-0.12, 0, d)) - 0.08, 0.04), 2);
    add(egg(x, v - 0.72, n - 0.52, 0.065, 0.17, 0.07), 3);
    add(limb(ax, v, n, 0.08, 0.58, 0.52, 0.27, 0.77, 0.52, 0.03, 0.062), 3);
  }
  // The woman.
  if (serpentNear(max(v + 0.02, -1.0 - v, ax - 0.58, 0.1 - n, n - 0.86))) {
    add(egg(x, v + 0.48, n - 0.38, 0.39, 0.43, 0.4), 10);
    if (n > 0.4) {
      melt(limb(ax, v, n, 0.05, -0.28, 0.76, 0.3, -0.26, 0.64, 0.045, 0.03), 0.05, 10);
      melt(limb(x, v, n, 0, -0.3, 0.76, 0, -0.52, 0.81, 0.035, 0.055), 0.05, 10);
      melt(egg(ax - 0.21, v + 0.53, n - 0.66, 0.11, 0.08, 0.09), 0.06, 10);
      const a = (ax - 0.185) * 0.98 - (v + 0.385) * 0.18, b = (v + 0.385) * 0.98 - (ax - 0.185) * 0.18;
      add(egg(a, b, n - 0.71, 0.12, 0.055, 0.055), 11);
      sink(min(line(ax, v, 0, -0.655, 0.1, -0.65, 0.024), line(ax, v, 0.1, -0.65, 0.24, -0.57, 0.02)), 0.035, 12, 0.01);
      melt(limb(x, v, n, 0, -0.77, 0.66, 0, -0.95, 0.72, 0.13, 0.03), 0.02, 13);
    }
    add(tube(ax, v, n, SERPENT_HAIR), 14);
    add(tube(ax, v, n, [0.06, -0.98, 0.38, 0.06, 0.26, -0.86, 0.44, 0.07, 0.36, -0.7, 0.44, 0.05]), 14);
  }
  // The serpent's head, its lip and two blunt teeth over her brow, the horns set above it.
  if (serpentNear(max(-0.36 - v, ax - 0.68, 0.2 - n))) {
    add(egg(x, v - 0.12, n - 0.44, 0.46, 0.27, 0.32), 6);
    if (n > 0.4) {
      melt(limb(ax, v, n, 0.12, 0.2, 0.74, 0.4, 0.3, 0.6, 0.06, 0.065), 0.05, 6);
      melt(egg(x, v - 0.03, n - 0.7, 0.34, 0.12, 0.14), 0.05, 6);
      melt(egg(ax - 0.17, v - 0.05, n - 0.8, 0.11, 0.07, 0.08), 0.04, 6);
      if (n > 0.6) carve(egg(ax - 0.18, v - 0.035, n - 0.9, 0.06, 0.04, 0.07), 0.015, 18);
      add(egg(ax - 0.36, v - 0.18, n - 0.64, 0.08, 0.065, 0.08), 7);
    }
    add(tube(ax, v, n, SERPENT_LIP), 8);
    add(egg(ax - 0.13, v + 0.22, n - 0.75, 0.11, 0.07, 0.06), 9);
    if (n > 0.5) {
      const d = poly(ax, v, SERPENT_PLATE);
      add(smax(d, abs(n - 0.82) - 0.09, 0.05), 5);
      if (dist() < 0.04 && material() === 5) swell(-0.03 * smooth(0.02, 0, abs(hypot(ax - 0.1, v - 0.41) - 0.045)));
      add(tube(ax, v, n, SERPENT_HORN), 4);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Lady Serpent', step: 0.7, defaults: { slit: '#1c1a1f', eye: '#1c1a1f', line: '#4a4450', socket: '#1c1a1f' } });

// --- P.Craft Studio: Unlimited Store: Oni-Chan -----------------------------------------------------
// An oni with one eye too many: a horn and two buds on a warty brow, a third eye staring from the other
// side, a wrinkled lip over boar's tusks, a thick wig of hair, long ears and a cord down each side.

const ONI_HAIR = [-0.82, 0.02, 0.28, 0.1, -0.78, 0.44, 0.32, 0.14, -0.5, 0.78, 0.36, 0.17, -0.06, 0.88, 0.38, 0.17, 0.24, 0.74, 0.5, 0.11];
const ONI_WAVE = [0.1, 0.97, 0.28, 0.15, 0.5, 0.84, 0.32, 0.16, 0.74, 0.54, 0.3, 0.14, 0.8, 0.14, 0.24, 0.1];
const ONI_TUSK = [0.36, -0.55, 0.76, 0.1, 0.53, -0.52, 0.8, 0.11, 0.64, -0.36, 0.82, 0.085, 0.6, -0.12, 0.8, 0.02];
const ONI_CORD = [0.86, 0.5, 0.2, 0.055, 0.94, 0.0, 0.24, 0.06, 0.88, -0.5, 0.28, 0.065, 0.66, -0.96, 0.3, 0.075];

const oniWart = (u, w) => { const j = floor(w), p = u + 0.5 * (j & 1), q = p - floor(p) - 0.5, r = w - j - 0.5; return max(0, 1 - 4 * (q * q + r * r)); };

model('34f62616', 'P.Craft Studio', 'Unlimited Store - Oni-Chan', 'body fan fold hair wave lock skin brow eye socket ball horn bud lip tooth tusk jaw chin ear cord', {
  fan: 'body', fold: 'fan', wave: 'hair', lock: 'hair', brow: 'skin', bud: 'horn', ball: 'eye', tusk: 'horn', tooth: 'tusk', jaw: 'lip', chin: 'jaw', ear: 'lip', cord: 'lip',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, p = x - 0.1, ap = abs(p), far = max(n - 1.04, ax - 1.1, abs(v) - 1.18);
  if (far > 0.15) return far;
  begin();
  add(wedge(x, y, z, 0.92, 0.28, 1.18, 0.06, 0.24), 0);
  if (dist() < 0.07) swell(0.06 * oniWart((abs(x) > abs(y) ? y : x) * 3.6, z * 4) - 0.01);
  // Folded fans at the far corners.
  if (serpentNear(max(0.5 - ax, 0.38 - v, abs(n - 0.12) - 0.16))) {
    const e = disc((ax - 0.8) * 0.8 - (v - 0.74) * 0.6, (v - 0.74) * 0.8 + (ax - 0.8) * 0.6, 0.17, 0.3);
    add(smax(e, abs(n - 0.12) - 0.13, 0.06) - 0.025 * oniWart(ax * 6, v * 6), 1);
    if (n > 0.1) carve(max(e + 0.09, 0.16 - n), 0.04, 2);
  }
  // Hair over the crown and hanging behind the cheeks, ears, cords.
  if (serpentNear(max(-0.1 - v, -n, n - 0.64))) {
    add(egg(x - 0.02, v - 0.5, n - 0.06, 0.78, 0.5, 0.34), 3);
    melt(tube(x, v, n, ONI_WAVE), 0.02, 4);
    melt(tube(x, v, n, ONI_HAIR), 0.02, 3);
  }
  if (serpentNear(max(0.4 - ax, v - 0.6, n - 0.58, -n))) {
    add(tube(ap, v, n, [0.68, 0.0, 0.28, 0.1, 0.72, -0.3, 0.34, 0.13, 0.62, -0.68, 0.38, 0.12]), 5);
    add(tube(ax, v, n, ONI_CORD), 19);
    const g = p < 0, a = g ? (ap - 0.74) * 0.86 - (v - 0.04) * 0.5 : (ap - 0.72) * 0.9 - (v - 0.02) * 0.44, b = g ? (v - 0.04) * 0.86 + (ap - 0.74) * 0.5 : (v - 0.02) * 0.9 + (ap - 0.72) * 0.44;
    const e = max(abs(a) - 0.16 * (1 - (b / (g ? 0.44 : 0.3)) ** 2), abs(b) - 0.44) * 0.8;
    add(smax(e, abs(n - 0.46) - 0.08, 0.05), 18);
    if (n > 0.44) carve(max(e + 0.07, 0.5 - n), 0.03, 18);
  }
  if (serpentNear(max(v + 0.6, ax - 0.7, n - 0.58, 0.1 - n))) add(tube(ap, v, n, [0, -0.86, 0.36, 0.2, 0.4, -0.8, 0.3, 0.16]), 17);
  // Head: brow warty on one side, smooth and creased on the other.
  if (serpentNear(max(-0.62 - v, v - 0.72, ap - 0.7, -n))) {
    add(egg(p, v - 0.06, n - 0.28, 0.68, 0.66, 0.46), x < 0.16 + 0.1 * v ? 6 : 7);
    if (dist() < 0.05 && v > -0.05 && x < 0.2 && material() === 6) swell(0.03 * oniWart(x * 6, v * 6));
    if (n > 0.4) {
      if (v > -0.1) {
        melt(egg(x + 0.27, v - 0.15, n - 0.62, 0.21, 0.2, 0.16), 0.06, 6);
        add(tube(x, v, n, [-0.27, 0.14, 0.72, 0.15, -0.34, 0.32, 0.9, 0.115, -0.44, 0.58, 1.0, 0.02]), 11);
        add(egg((x + 0.13) * 0.94 + (v - 0.44) * 0.34, (v - 0.44) * 0.94 - (x + 0.13) * 0.34, n - 0.68, 0.075, 0.12, 0.13), 12);
        add(egg((x - 0.05) * 0.98 + (v - 0.2) * 0.2, (v - 0.2) * 0.98 - (x - 0.05) * 0.2, n - 0.72, 0.08, 0.12, 0.12), 12);
        // The third eye in its rolled lid.
        const g = hypot((x - 0.46) / 0.16, (v - 0.16) / 0.2);
        melt(hypot((g - 1) * 0.16, n - 0.6) - 0.05, 0.05, 7);
        carve(egg(x - 0.46, v - 0.16, n - 0.68, 0.13, 0.16, 0.1), 0.02, 9);
        add(egg(x - 0.46, v - 0.16, n - 0.58, 0.1, 0.135, 0.11), 10);
      }
      // Scowling eyes under heavy lids.
      const a = (ap - 0.32) * 0.95 + (v + 0.1) * 0.31, b = (v + 0.1) * 0.95 - (ap - 0.32) * 0.31;
      carve(egg(a, b, n - 0.78, 0.2, 0.125, 0.15), 0.02, 9);
      add(egg(a, b, n - 0.66, 0.15, 0.09, 0.1), 8);
      melt(limb(ap, v, n, 0.1, -0.04, 0.78, 0.5, 0.1, 0.62, 0.045, 0.04), 0.03, p < 0.05 ? 6 : 7);
    }
  }
  // Lip drawn up in folds, the nose on top of it; teeth, fangs, tusks; the lower lip and a crumpled chin.
  if (serpentNear(max(v + 0.0, ap - 0.72, 0.2 - n))) {
    add(tube(ap, v, n, [0, -0.39, 0.66, 0.17, 0.26, -0.37, 0.64, 0.14, 0.54, -0.25, 0.52, 0.09]), 13);
    if (dist() < 0.05 && ap > 0.14 && material() === 13) swell(-0.03 * smooth(0.35, 0.95, sin((v + 0.3 - 0.35 * ap) * 34)));
    melt(egg(p, v + 0.3, n - 0.86, 0.115, 0.15, 0.1), 0.05, 13);
    melt(egg(ap - 0.13, v + 0.36, n - 0.81, 0.08, 0.065, 0.08), 0.03, 13);
    if (n > 0.76) paint(hypot(ap - 0.09, v + 0.43) - 0.034, 9);
    add(egg(p, v + 0.62, n - 0.42, 0.46, 0.12, 0.26), 9);
    add(egg(every(p, 8, 0.098), v + 0.6 - 0.2 * p * p, n - 0.7 + 0.5 * p * p, 0.054, 0.065, 0.07), 14);
    add(limb(ap, v, n, 0.28, -0.56, 0.78, 0.34, -0.84, 0.88, 0.09, 0.015), 15);
    add(tube(ap, v, n, ONI_TUSK), 15);
    add(tube(ap, v, n, [0, -0.79, 0.66, 0.095, 0.24, -0.78, 0.6, 0.09, 0.42, -0.69, 0.48, 0.06]), 16);
    add(egg(every(p, 5, 0.15), v + 0.95, n - 0.5 + 0.4 * p * p, 0.085, 0.07, 0.1), 17);
  }
  return max(dist(), -z);
}, { name: 'Unlimited Store: Oni-Chan', step: 0.7, defaults: { socket: '#1c181c' } });

// --- P.Craft Studio: Limited Raffle: Darth Sculli --------------------------------------------------
// A skull shouting out of a domed war helmet: a ridge of set stones runs down to its brow between two
// horns, plates guard the cheeks, and a belted collar flares out to a skirt of folded cloth.

const DARTH_BAND = [0, 0.05, 0.15, 0.13, 0.25, 0.24, 0.29, 0.5, 0.27, 0.86, 0, 0.9];
const DARTH_STONE = [0, -0.1, 0.14, -0.01, 0.11, 0.07, 0, 0.07];
const DARTH_BELT = [0, -0.93, 0.56, 0.09, 0.36, -0.87, 0.54, 0.1, 0.72, -0.66, 0.38, 0.11, 0.95, -0.32, 0.1, 0.1];
const DARTH_COLLAR = [0, -0.77, 0.76, 0.06, 0.28, -0.71, 0.74, 0.065, 0.5, -0.52, 0.66, 0.07, 0.56, -0.34, 0.6, 0.05];
const DARTH_HORN = [0.47, 0.17, 0.74, 0.13, 0.58, 0.26, 0.88, 0.12, 0.68, 0.42, 0.96, 0.085, 0.68, 0.64, 0.98, 0.02];

model('cb007fb0', 'P.Craft Studio', 'Limited Raffle - Darth Sculli', 'body plate band stone setting block horn skull socket eye grille frame clamp pad guard collar belt button stud skirt tassel', {
  plate: 'body', stone: 'plate', setting: 'stone', block: 'horn', eye: 'horn', grille: 'eye', frame: 'skull', clamp: 'band', pad: 'plate', guard: 'body', collar: 'clamp', belt: 'body', button: 'stone', stud: 'button', skirt: 'body', tassel: 'stone',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v - 0.05;
  const dome = hypot(x, w, n) - 0.92, out = max(ax - 1.1, abs(y) - 1.1, z - 1.7);
  if (out > 0.15) return out;
  begin();
  // Skirt: a square foot with folds, drawn in towards the helmet.
  add(smax(box(x, y, z, 1.0, 1.0, 0.34, 0.2), hypot(x * 0.74, y * 0.74, z * 0.9) - 0.95, 0.1), 19);
  if (dist() < 0.06) swell(0.03 * sin((abs(x) > abs(y) ? y : x) * 17 + 2 * sin(z * 5)));
  if (!serpentNear(dome - 0.3)) return max(dist(), -z);
  add(dome, 0);
  if (dist() < 0.05 && material() === 0) {
    // Ribs over the back of the dome, plates let into its sides.
    const a = atan2(ax, w + 0.9);
    swell(-0.035 * smooth(0.028, 0.006, min(abs(a - 0.42), abs(a - 0.62), abs(a - 0.8))));
    if (a > 0.44 && a < 0.6 && w > 0.1) paint(-1, 1);
  }
  // Pairs of studs high on the dome.
  if (serpentNear(max(0.26 - ax, 0.28 - v, 0.38 - n, ax - 0.72))) for (let i = 0; i < 2; i++) {
    const r = hypot(ax - (i ? 0.52 : 0.38), v - (i ? 0.62 : 0.76)), h = i ? 0.52 : 0.52;
    add(smax(r - 0.1, abs(n - h) - 0.09, 0.03), 17);
    add(smax(r - 0.052, abs(n - h - 0.03) - 0.09, 0.02), 18);
  }
  // Belt with its buttons and hanging cloth.
  if (serpentNear(max(v + 0.16, n - 0.76, -n))) {
    add(tube(ax, v, n, DARTH_BELT), 16);
    const p = (ax - 0.58) * 0.88 + (v + 0.76) * 0.47, q = (v + 0.76) * 0.88 - (ax - 0.58) * 0.47;
    add(box(p - 0.06, q, n - 0.48, 0.2, 0.11, 0.1, 0.04), 13);
    add(smax(hypot(p + 0.13, q) - 0.105, abs(n - 0.55) - 0.12, 0.03), 17);
    add(smax(hypot(p + 0.13, q) - 0.055, abs(n - 0.58) - 0.12, 0.02), 18);
    add(limb(ax, v, n, 0.42, -0.96, 0.46, 0.5, -1.08, 0.4, 0.08, 0.12), 20);
  }
  // The mouth of the helmet, and the skull filling it.
  if (serpentNear(max(v - 0.2, -0.92 - v, ax - 0.98, 0.16 - n))) {
    const o = disc(x, v + 0.32, 0.56, 0.48);
    carve(smax(o, 0.4 - n, 0.06), 0.05, 0);
    add(egg(x, v + 0.26, n - 0.42, 0.53, 0.5, 0.46), 7);
    if (n > 0.4) {
      melt(limb(ax, v, n, 0.06, 0.02, 0.86, 0.46, 0.14, 0.7, 0.05, 0.07), 0.05, 7);
      const a = (ax - 0.265) * 0.95 + (v + 0.1) * 0.31, b = (v + 0.1) * 0.95 - (ax - 0.265) * 0.31;
      carve(egg(a, b, n - 0.9, 0.2, 0.125, 0.17), 0.02, 8);
      add(egg(a, b, n - 0.79, 0.15, 0.085, 0.09), 9);
      melt(egg(ax - 0.34, v + 0.31, n - 0.74, 0.15, 0.08, 0.1), 0.05, 7);
      // A shouting mouth, wider at the bottom, with a grille in it.
      const f = max(abs(v + 0.52) - 0.175, (ax - 0.185 + 0.42 * (v + 0.52)) * 0.92);
      melt(smax(f - 0.055, abs(n - 0.8) - 0.14, 0.04), 0.03, 11);
      carve(max(f, 0.79 - n), 0.015, 8);
      add(max(f, n - 0.82 - 0.03 * cos(x * 62)), 10);
      carve(max(poly(ax, v, [0, -0.19, 0.06, -0.3, 0, -0.28]), 0.76 - n), 0.015, 8);
      // Clamps at the corners of the jaw, the collar under them.
      add(limb(ax, v, n, 0.49, -0.34, 0.68, 0.38, -0.58, 0.74, 0.065, 0.08), 12);
      add(tube(ax, v, n, DARTH_COLLAR), 15);
    }
    // Cheek plates, and the comb of the hinge in front of them.
    const p = (ax - 0.76) * 0.94 + (v + 0.16) * 0.34, q = (v + 0.16) * 0.94 - (ax - 0.76) * 0.34;
    add(box(p, q, n - 0.44, 0.15, 0.22, 0.14, 0.04), 13);
    add(limb(ax, v, n, 0.58, 0.06, 0.62, 0.61, -0.3, 0.56, 0.065, 0.06) - 0.012 * sin(v * 52), 14);
  }
  // The ridge: three stones in their settings, then the block at the crown; horns at the temples.
  if (serpentNear(max(ax - 0.3, 0.04 - v, 0.2 - n))) {
    const h = sqrt(max(0, 0.8464 - x * x - w * w));
    add(smax(poly(ax, v, DARTH_BAND), abs(n - h - 0.02) - 0.07, 0.04), 2);
    for (let i = 0; i < 3; i++) {
      const s = 1.2 - 0.12 * i, d = poly(ax / s, (v - 0.23 - 0.22 * i) / s, DARTH_STONE) * s;
      add(smax(d - 0.03, abs(n - h - 0.05) - 0.06, 0.02), 4);
      paint(d, 3);
    }
    add(smax(rect(x, v - 0.86, 0.15, 0.13, 0.05), abs(n - 0.52 + 1.1 * (v - 0.86)) - 0.14, 0.06), 5);
  }
  if (serpentNear(max(0.3 - ax, ax - 0.8, -v, 0.6 - n))) add(tube(ax, v, n, DARTH_HORN), 6);
  return max(dist(), -z);
}, { name: 'Limited Raffle: Darth Sculli', step: 0.7, defaults: { socket: '#1b191d' } });

// --- P.Craft Studio: Limited Raffle: Hummingbird ---------------------------------------------------
// A hummingbird spirit: a carved mask for a crest, brows that branch like antlers, a long ornate bill
// over a ragged ruff, rings with hanging feathers at the ears, and a coat of leaves behind it all.

const HUMMING_MASK = [0, 1.0, 0.26, 0.97, 0.46, 0.84, 0.58, 0.64, 0.5, 0.54, 0.46, 0.4, 0.3, 0.27, 0, 0.25];
const HUMMING_BROW = [0, 0.06, 0.8, 0.1, 0.24, 0.13, 0.78, 0.095, 0.46, 0.25, 0.74, 0.095, 0.62, 0.42, 0.7, 0.07, 0.74, 0.64, 0.68, 0.015];
const HUMMING_FORK = [0.5, 0.26, 0.74, 0.09, 0.64, 0.16, 0.72, 0.07, 0.68, -0.02, 0.7, 0.015];
const HUMMING_WREATH = [0.98, 0.0, -0.06, 0.12, 1.0, -0.42, 0.02, 0.15, 0.94, -0.78, 0.12, 0.16, 0.66, -0.98, 0.24, 0.12];
const HUMMING_FACE = [[0.085, 0.53, 0.085, 0.77, 0.36, 0.74, 0.36, 0.6, 0.21, 0.61], [0, 0.45, 0.12, 0.445, 0.2, 0.49]];

const hummingLine = (u, w) => { let d = 9; for (const p of HUMMING_FACE) for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], 0.026)); return d; };

model('eaeaac78', 'P.Craft Studio', 'Limited Raffle - Hummingbird', 'body wreath mask ink brow horn beak eye ruff ring disc plume quill bead tassel neck loop link', {
  wreath: 'body', horn: 'brow', beak: 'brow', ring: 'plume', plume: 'brow', quill: 'body', bead: 'plume', tassel: 'ruff', neck: 'quill', loop: 'ring', link: 'ruff',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, far = max(n - 1.06, ax - 1.16, abs(v) - 1.18);
  if (far > 0.15) return far;
  begin();
  add(wedge(x, y, z, 0.93, 0.16, 1.16, 0.04, 0.16), 0);
  if (dist() < 0.08) {
    const u = abs(x) > abs(y) && z < 1 ? y : x;
    swell(0.07 * scales(u, z > 1 && n < 0.02 ? -y : z, 0.34, 0.24) - 0.03);
  }
  // Leaves that stand up behind the mask.
  if (serpentNear(max(0.3 - ax, 0.2 - v, abs(n - 0.24) - 0.24))) for (let i = 0; i < 2; i++) {
    const c = i ? 0.78 : 0.98, s = i ? 0.62 : 0.2, a = (ax - 0.68) * c + (v - 0.54 - 0.22 * i) * s, b = (v - 0.54 - 0.22 * i) * c - (ax - 0.68) * s;
    add(smax(disc(a, b, 0.3, 0.13), abs(n - 0.32 + 0.12 * i + 0.5 * abs(b)) - 0.06, 0.04), 0);
  }
  if (serpentNear(max(0.34 - ax, v - 0.14, n - 0.62))) {
    const h = tube(ax, v, n, HUMMING_WREATH);
    add(h < 0.08 ? h - 0.05 * (scales(ax + n * 0.7, v, 0.2, 0.2) - 0.4) : h - 0.03, 1);
    // Hanging feathers, tassels between them and the bill.
    add(limb(ax, v, n, 0.72, -0.06, 0.46, 0.77, -0.62, 0.42, 0.07, 0.095), 11);
    add(limb(ax, v, n, 0.88, -0.06, 0.34, 0.97, -0.5, 0.28, 0.07, 0.085) - 0.012 * sin(v * 44), 12);
    add(egg(ax - 0.5, v + 0.58, n - 0.48, 0.105, 0.1, 0.1), 13);
    add(limb(ax, v, n, 0.5, -0.68, 0.48, 0.5, -0.92, 0.46, 0.07, 0.1), 14);
  }
  // Neck, its loop, and a row of links along the front.
  if (serpentNear(max(v + 0.4, ax - 0.76, n - 0.56, -n))) {
    add(egg(x, v + 0.72, n - 0.2, 0.36, 0.2, 0.26), 15);
    add(hypot(hypot(x, v + 0.64) - 0.13, n - 0.48) - 0.045, 16);
    add(egg(every(x, 6, 0.24), v + 0.98 + 0.03 * sin(x * 13), n - 0.3, 0.135, 0.06, 0.09), 17);
  }
  // The ruff: one ragged fan, combed from the bill outwards; eyes in the dark above it.
  if (serpentNear(max(v - 0.14, -0.66 - v, ax - 0.76, n - 0.84, 0.1 - n))) {
    const t = atan2(x, 0.2 - v), r = hypot(x, (v - 0.2) * 0.96);
    add(smax(r - 0.72 - 0.05 * cos(t * 9), abs(n - 0.7 + 0.32 * r * r - 0.022 * cos(t * 18)) - 0.09, 0.03), 8);
    const a = (ax - 0.28) * 0.95 + (v + 0.03) * 0.3, b = (v + 0.03) * 0.95 - (ax - 0.28) * 0.3;
    carve(egg(a, b, n - 0.82, 0.18, 0.12, 0.14), 0.03, 15);
    add(egg(a, b, n - 0.73, 0.135, 0.09, 0.09), 7);
  }
  if (serpentNear(max(0.54 - ax, abs(v - 0.1) - 0.24, 0.42 - n, n - 0.62))) {
    const e = hypot(ax - 0.8, v - 0.1);
    add(hypot(e - 0.15, n - 0.54) - 0.06, 9);
    add(smax(e - 0.115, abs(n - 0.52) - 0.05, 0.03), 10);
  }
  // Mask, with a rim round the carved face.
  if (serpentNear(max(0.22 - v, ax - 0.56, 0.24 - n, n - 0.8))) {
    const d = poly(ax, v, HUMMING_MASK) + 0.018 * cos(v * 44) * smooth(0.36, 0.46, ax), f = 0.68 - 0.24 * (v - 0.3) - 0.3 * x * x;
    add(smax(d, abs(n - f + 0.06) - 0.12, 0.06), 2);
    if (n > 0.3 && d < 0.02) {
      carve(max(d + 0.1, f + 0.025 - n), 0.02, 2);
      raise(min(hummingLine(ax, v), hypot(every(x, 7, 0.095), v - 0.355 - 0.6 * x * x) - 0.036), 0.03, 3, 0.02);
    }
  }
  if (serpentNear(max(-0.12 - v, v - 0.7, ax - 0.8, 0.58 - n, n - 0.94))) {
    add(tube(ax, v, n, HUMMING_BROW), ax > 0.42 ? 5 : 4);
    add(tube(ax, v, n, HUMMING_FORK), 5);
  }
  // Bill: knuckled at the root, then a long thin point.
  if (serpentNear(max(v - 0.12, -0.9 - v, ax - 0.2, 0.62 - n))) {
    add(limb(x, v, n, 0, -0.04, 0.8, 0, -0.34, 0.92, 0.13, 0.115), 6);
    melt(limb(x, v, n, 0, -0.34, 0.92, 0, -0.86, 0.82, 0.11, 0.02), 0.03, 6);
    melt(limb(ax, v, n, 0.11, -0.08, 0.84, 0.1, -0.28, 0.9, 0.06, 0.045), 0.03, 6);
    melt(limb(x, v, n, 0, 0.0, 0.92, 0, -0.24, 1.0, 0.04, 0.05), 0.02, 6);
    if (n > 0.8) carve(egg(ax - 0.065, v + 0.24, n - 1.0, 0.028, 0.06, 0.05), 0.02, 6);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Hummingbird', step: 0.7, defaults: { eye: '#f0eef0' } });

// --- P.Craft Studio: Limited Raffle: Sam -----------------------------------------------------------
// A samurai in full armour: a ribbed helmet with a broad pair of blades, a scowling mask with a red lip,
// a wall of teeth and two tusks, shoulder plates, tassels, and a pointed beard over the belt.

const SAM_BLADE = [0, 0.16, 0.14, 0.18, 0.36, 0.25, 0.53, 0.38, 0.61, 0.58, 0.66, 0.84, 0.79, 1.05, 0.42, 1.03, 0.47, 0.84, 0.43, 0.62, 0.33, 0.46, 0.12, 0.37, 0, 0.37];
const SAM_SPADE = [0, 0.74, 0.09, 0.66, 0.11, 0.56, 0.06, 0.42, 0.13, 0.29, 0.1, 0.14, 0, 0.02];
const SAM_GUARD = [0.52, 0.02, 0.57, 0.34, 0.67, 0.55, 0.88, 0.5, 1.0, 0.26, 0.98, -0.06, 0.76, -0.14];
const SAM_LIP = [0, -0.26, 0.8, 0.055, 0.22, -0.24, 0.76, 0.06, 0.42, -0.32, 0.66, 0.075, 0.46, -0.56, 0.58, 0.065, 0.38, -0.82, 0.56, 0.015];
const SAM_TUSK = [0.36, -0.33, 0.76, 0.085, 0.47, -0.34, 0.82, 0.09, 0.59, -0.4, 0.86, 0.06, 0.68, -0.48, 0.86, 0.015];

model('432af5fa', 'P.Craft Studio', 'Limited Raffle - Sam', 'body roll strip braid crest blade mask eye nose lash lip tooth tusk jaw beard guard panel bead fringe skirt ring slot block', {
  roll: 'braid', strip: 'body', blade: 'crest', mask: 'body', nose: 'mask', lash: 'lip', lip: 'nose', tusk: 'tooth', jaw: 'mask', beard: 'crest', guard: 'body', panel: 'crest', bead: 'braid', fringe: 'bead', skirt: 'body', ring: 'roll', block: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, far = max(n - 0.98, ax - 1.1, abs(v) - 1.18);
  if (far > 0.15) return far;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.16, 0.02, 0.16), 0);
  if (serpentNear(max(0.5 - v, abs(n + 0.03) - 0.2))) {
    add(tube(ax, v, n, [0, 1.0, 0.04, 0.085, 0.36, 0.97, 0.02, 0.085, 0.56, 0.86, -0.02, 0.07]), 1);
    add(box(ax - 0.84, v - 0.74, n + 0.04, 0.19, 0.17, 0.2, 0.05), 22);
  }
  // Helmet: smooth strips and braids by turns, all running down to the brow.
  if (serpentNear(egg(x, v - 0.42, n - 0.16, 0.66, 0.62, 0.52))) {
    const u = x / (0.16 + 0.1 * (v - 0.1)), k = clamp(round(u), -3, 3), f = u - k, b = (k & 1) === 0;
    add(egg(x, v - 0.42, n - 0.16, 0.6, 0.56, 0.46) - 0.045 * (1 - 4 * f * f) - (b ? 0.022 * sin(v * 42 + 5 * abs(f)) : 0), b ? 3 : 2);
  }
  // Shoulder plates with a raised lip.
  if (serpentNear(max(0.48 - ax, v - 0.6, -0.2 - v, n - 0.6, 0.26 - n))) {
    const g = poly(ax, v, SAM_GUARD), f = 0.48 - 0.9 * (ax - 0.66) * (ax - 0.66);
    add(smax(g - 0.02, abs(n - f) - 0.09, 0.05), 15);
    add(smax(max(g + 0.08, v - 0.36), abs(n - f - 0.05) - 0.07, 0.03), 16);
  }
  // Beads, tassels, the flaps of the skirt and the rings on the belt.
  if (serpentNear(max(0.4 - ax, v + 0.1, n - 0.56))) {
    add(egg(ax - 0.64, v + 0.25, n - 0.46, 0.085, 0.08, 0.08), 17);
    add(egg(ax - 0.78, v + 0.29, n - 0.42, 0.1, 0.08, 0.09), 17);
    add(egg(ax - 0.92, v + 0.22, n - 0.28, 0.085, 0.08, 0.09), 17);
    const p = ax - 0.8, q = v + 0.48;
    add(smax(max(abs(p) - 0.1 + 0.35 * min(0, q - 0.08), abs(q) - 0.14), abs(n - 0.38) - 0.09, 0.05) - 0.012 * cos(p * 55), 18);
    add(limb(ax, v, n, 0.98, -0.34, 0.12, 1.0, -0.52, 0.1, 0.07, 0.11), 18);
    add(smax(poly(ax, v, [0.6, -0.52, 1.0, -0.54, 1.06, -0.84, 0.64, -0.78]), abs(n - 0.2) - 0.1, 0.04), 19);
    add(hypot(hypot(ax - 0.56, v + 0.92) - 0.11, n - 0.38) - 0.055, 20);
    add(smax(hypot(ax - 0.56, v + 0.92) - 0.09, abs(n - 0.3) - 0.07, 0.02), 21);
    add(limb(ax, v, n, 0.8, -0.92, 0.2, 0.88, -1.04, 0.2, 0.1, 0.09), 20);
  }
  // The mask.
  if (serpentNear(max(v - 0.42, -1.0 - v, ax - 0.52, -n, n - 0.92))) {
    add(egg(x, v + 0.1, n - 0.26, 0.5, 0.5, 0.42), 6);
    add(egg(x, v + 0.62, n - 0.3, 0.38, 0.28, 0.32), 13);
    if (n > 0.4) {
      const a = (ax - 0.26) * 0.95 + (v - 0.05) * 0.3, b = (v - 0.05) * 0.95 - (ax - 0.26) * 0.3;
      carve(egg(a, b, n - 0.8, 0.2, 0.12, 0.17), 0.02, 21);
      add(egg(a, b, n - 0.67, 0.15, 0.085, 0.09), 7);
      melt(limb(ax, v, n, 0.08, 0.1, 0.78, 0.46, 0.24, 0.62, 0.05, 0.06), 0.03, 6);
      add(limb(x, v, n, 0, 0.06, 0.78, 0, -0.13, 0.88, 0.08, 0.12), 8);
      melt(egg(ax - 0.12, v + 0.14, n - 0.84, 0.065, 0.055, 0.06), 0.03, 8);
      add(tube(ax, v, n, [0.18, -0.16, 0.76, 0.05, 0.36, -0.17, 0.7, 0.06, 0.5, -0.1, 0.6, 0.045]) - 0.014 * sin(ax * 34), 9);
      // Mouth: a slab of teeth, the lip hanging round them.
      add(egg(x, v + 0.5, n - 0.42, 0.42, 0.21, 0.26), 21);
      const g = smax(disc(x, v + 0.43, 0.37, 0.2), abs(n - 0.62 + 0.5 * x * x) - 0.12, 0.06);
      add(g < 0.05 ? g + 0.03 * smooth(0.024, 0.004, abs(abs(every(x, 7, 0.13)) - 0.065)) : g, 11);
      add(tube(ax, v, n, SAM_LIP), 10);
      add(limb(x, v, n, 0, -0.72, 0.62, 0, -0.96, 0.7, 0.13, 0.02), 14);
    }
  }
  if (serpentNear(max(abs(v + 0.36) - 0.2, ax - 0.7, 0.64 - n))) add(tube(ax, v, n, SAM_TUSK), 12);
  // Blades and the spade between them.
  if (serpentNear(max(-0.06 - v, v - 1.04, ax - 0.82, 0.48 - n))) {
    add(smax(poly(ax, v, SAM_BLADE), abs(n - 0.82 + 0.2 * smooth(0.2, 0.9, v) + 0.1 * ax) - 0.07, 0.05), v > 0.5 ? 5 : 4);
    add(smax(poly(ax, v, SAM_SPADE), abs(n - 0.86 + 0.12 * ax) - 0.09, 0.06), 4);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Sam', step: 0.7, defaults: { eye: '#1c1a1e', slot: '#1a181c' } });

// --- P.Craft Studio: Limited Raffle: Ranger Doge --------------------------------------------------------
// A dog in a bear hood: the bear's upper jaw and teeth hang over its face, the lower jaw curls up under its chin.
// Paw buttons at the cheeks, a strap round the back and a shell of blunt scutes behind it all.

const DOGE_JAW = [0, -0.7, 0.76, 0.085, 0.24, -0.66, 0.72, 0.085, 0.42, -0.52, 0.62, 0.1];
const DOGE_LIP = [0, -0.84, 0.62, 0.09, 0.3, -0.79, 0.6, 0.09, 0.52, -0.64, 0.5, 0.08];
const DOGE_FIN = [0.3, -1.0, 0.36, 0.07, 0.62, -0.92, 0.36, 0.1, 0.86, -0.72, 0.26, 0.1, 0.95, -0.45, 0.12, 0.07];
const DOGE_STRAP = [0, 1.02, 0.02, 0.09, 0.44, 0.96, 0.04, 0.09, 0.76, 0.66, 0.1, 0.09, 0.9, 0.26, 0.14, 0.08, 0.92, -0.16, 0.18, 0.07];

model('b8ba47b7', 'P.Craft Studio', 'Limited Raffle - Ranger Doge', 'body ear brow glare muzzle snout teeth doge cheek eye nose jaw lip ring pad fin strap shell', {
  ear: 'body', brow: 'body', snout: 'nose', jaw: 'teeth', cheek: 'doge', lip: 'body', ring: 'fin', shell: 'fin', strap: 'fin', pad: 'ring',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  if (n > 1.3) return n - 1.1;
  add(wedge(x, y, z, 0.88, 0.44, 1.2, 0.12, 0.3), 17);
  if (dist() > 1.1) return dist() - 0.92;
  if (dist() < 0.14) { const a = atan2(x, y) * 7; swell(0.1 * abs(sin(a)) * abs(sin(z * 8)) - 0.02); }
  add(tube(ax, v, n, DOGE_STRAP), 16);
  if (n > -0.3) {
    // The hood: a bear's head with a heavy brow, open below.
    const h = egg(x, v - 0.44, n - 0.24, 0.8, 0.5, 0.5);
    melt(h, 0.03, 0);
    melt(egg(ax - 0.66, v - 0.1, n - 0.24, 0.23, 0.4, 0.34), 0.08, 0);
    if (dist() < 0.05 && ax > 0.42) swell(0.022 * sin(ax * 22 + 5 * sin(v * 5)));
    if (v > 0.5) {
      const e = hypot(ax - 0.56, v - 0.92) - 0.21, w = abs(n - 0.24) - 0.11;
      add(smax(e, w, 0.08), 1);
      carve(egg(ax - 0.55, v - 0.9, n - 0.38, 0.12, 0.12, 0.1), 0.02, 0);
    }
  }
  if (n > 0) {
    // The face inside.
    add(egg(x, v + 0.2, n - 0.34, 0.7, 0.54, 0.38), 7);
    melt(egg(ax - 0.5, v + 0.34, n - 0.46, 0.17, 0.17, 0.18), 0.08, 8);
    melt(egg(ax - 0.12, v + 0.36, n - 0.7, 0.19, 0.13, 0.17), 0.05, 7);
    melt(egg(x, v + 0.51, n - 0.62, 0.16, 0.09, 0.14), 0.04, 7);
    add(egg(x, v + 0.21, n - 0.83, 0.13, 0.09, 0.09), 10);
    const p = (ax - 0.39) * 0.88 + (v + 0.04) * 0.47, q = (v + 0.04) * 0.88 - (ax - 0.39) * 0.47;
    if (v > -0.35 && v < 0.2) raise(disc(p, q, 0.22, 0.095), 0.05, 9);
    // Lower jaw: a row of blunt teeth with a fang at each end, on a rolled lip.
    add(tube(ax, v, n, DOGE_LIP), 12);
    add(tube(ax, v, n, DOGE_JAW) + 0.02 * abs(cos(x * 19)), 11);
    // Upper jaw.
    if (v > 0) {
      add(egg(ax - 0.21, v - 0.42, n - 0.7, 0.33, 0.17, 0.28), 4);
      melt(egg(x, v - 0.45, n - 0.76, 0.2, 0.14, 0.24), 0.04, 4);
      add(tube(ax, v, n, [0, 0.27, 0.86, 0.07, 0.28, 0.25, 0.8, 0.07, 0.44, 0.22, 0.7, 0.1]) + 0.015 * abs(cos(x * 17)), 6);
      melt(limb(x, v, n, 0, 0.76, 0.6, 0, 0.6, 0.82, 0.16, 0.12), 0.06, 0);
      add(egg(x, v - 0.6, n - 0.92, 0.15, 0.1, 0.1), 5);
      add(egg(ax - 0.33, v - 0.65, n - 0.7, 0.13, 0.08, 0.1), 3);
      add(limb(ax, v, n, 0.16, 0.71, 0.76, 0.52, 0.83, 0.56, 0.08, 0.07), 2);
    }
    // Harness: a buckle in the middle.
    add(box(x, v + 0.96, n - 0.42, 0.14, 0.08, 0.1, 0.03), 13);
  }
  add(tube(ax, v, n, DOGE_FIN), 15);
  // Paw buttons.
  const a = (ax - 0.7) * 0.4 + (n - 0.48) * 0.92, b = (ax - 0.7) * 0.92 - (n - 0.48) * 0.4, w = v + 0.5;
  if (abs(a) < 0.4) {
    add(smax(hypot(b, w) - 0.23, abs(a) - 0.13, 0.04), 13);
    add(smax(hypot(b, w) - 0.165, abs(a) - 0.16, 0.03), 14);
    if (a > 0.08) {
      const t = min(disc(b, w + 0.035, 0.06, 0.045), hypot(abs(b) - 0.035, w - 0.065) - 0.024, hypot(abs(b) - 0.09, w - 0.03) - 0.022);
      sink(t, 0.05, 13, 0.01);
    }
  }
  add(box(ax - 0.84, v + 0.14, n - 0.3, 0.09, 0.1, 0.14, 0.04), 13);
  return max(dist(), -z);
}, { name: 'Limited Raffle: Ranger Doge', step: 0.65, defaults: { nose: '#1c1b20', eye: '#1c1b20' } });

// --- P.Craft Studio: Limited Raffle: Dabruno ------------------------------------------------------------
// A scowling daruma: a round cap with the sign for good fortune on top, two horns on the brow band, swept brows,
// a down-turned mouth, thick ropes round the back and a knotted tassel at each side.

const dabrunoRope = (x, v, n, R, m, r) => { const q = hypot(x, v) - R, w = n - m; return (hypot(q, w) - r - 0.034 * cos(2 * atan2(w, q) + atan2(x, v) * 16)) * 0.8; };
const dabrunoSign = (u, w) => min(
  line(u, w, -0.62, 0.85, -0.45, 0.68, 0.1), line(u, w, -0.9, 0.45, -0.25, 0.45, 0.1), line(u, w, -0.25, 0.45, -0.95, -0.2, 0.1), line(u, w, -0.55, 0.1, -0.55, -0.9, 0.1), line(u, w, -0.42, 0.0, -0.2, -0.2, 0.1),
  line(u, w, 0.02, 0.85, 0.95, 0.85, 0.1), abs(rect(u - 0.48, w - 0.4, 0.32, 0.16)) - 0.09, abs(rect(u - 0.48, w + 0.46, 0.44, 0.44)) - 0.09, line(u, w, 0.48, 0, 0.48, -0.9, 0.08), line(u, w, 0.05, -0.46, 0.92, -0.46, 0.08));
const DABRUNO_BAND = [0, 0.5, 0.76, 0.09, 0.3, 0.52, 0.7, 0.09, 0.54, 0.42, 0.56, 0.085, 0.64, 0.1, 0.46, 0.07, 0.62, -0.3, 0.44, 0.065, 0.44, -0.62, 0.46, 0.07, 0, -0.76, 0.5, 0.075];
const DABRUNO_BROW = [0.1, 0.08, 0.86, 0.06, 0.24, 0.18, 0.84, 0.1, 0.42, 0.22, 0.74, 0.09, 0.56, 0.3, 0.62, 0.06];

model('6e78893b', 'P.Craft Studio', 'Limited Raffle - Dabruno', 'body rope cord plate rim sign band horn face brow eye lip beard goatee knot bind tassel tusk wheel', {
  cord: 'rope', rim: 'band', band: 'body', beard: 'brow', goatee: 'beard', knot: 'rope', tassel: 'knot', tusk: 'horn', wheel: 'knot', bind: 'knot',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  if (n > 1.2) return n - 1.0;
  add(wedge(x, y, z, 0.84, 0.5, 1.12, 0.1, 0.3), 0);
  if (dist() > 1.1) return dist() - 0.92;
  if (v > -0.6) {
    add(dabrunoRope(x, v, n, 0.98, -0.14, 0.13), 2);
    add(dabrunoRope(x, v, n, 0.9, 0.1, 0.13), 1);
    add(dabrunoRope(x, v, n, 0.8, 0.3, 0.11), 2);
  }
  // Head and its round cap.
  melt(egg(x, v - 0.1, n - 0.2, 0.68, 0.84, 0.44), 0.04, 0);
  melt(egg(x, y - 0.24, z - 0.9, 0.6, 0.56, 0.5), 0.06, 0);
  if (z > 1.0) {
    const Y = y - 0.3, H = z - 1.42 + 0.12 * Y, r = hypot(x, Y);
    add(smax(r - 0.5, abs(H) - 0.08, 0.03), 4);
    add(smax(r - 0.4, abs(H - 0.02) - 0.08, 0.02), 3);
    if (H > 0) add(smax(dabrunoSign(x / 0.29, Y / 0.29) * 0.29, H - 0.15, 0.015), 5);
  }
  if (n > 0) {
    add(egg(x, v + 0.12, n - 0.36, 0.58, 0.62, 0.38), 8);
    add(tube(ax, v, n, DABRUNO_BAND), 6);
    add(tube(ax, v, n, [0.5, 0.52, 0.62, 0.12, 0.55, 0.66, 0.7, 0.085, 0.53, 0.82, 0.76, 0.02]), 7);
    // Eyes under heavy brows, a short broad nose.
    const p = (ax - 0.28) * 0.96 + (v + 0.02) * 0.26, q = (v + 0.02) * 0.96 - (ax - 0.28) * 0.26;
    carve(egg(p, q, n - 0.86, 0.19, 0.1, 0.14), 0.03, 8);
    add(egg(p, q, n - 0.68, 0.165, 0.08, 0.1), 10);
    melt(limb(x, v, n, 0, 0.1, 0.72, 0, -0.14, 0.84, 0.07, 0.1), 0.05, 8);
    melt(egg(ax - 0.1, v + 0.17, n - 0.78, 0.08, 0.06, 0.08), 0.03, 8);
    add(tube(ax, v, n, DABRUNO_BROW), 9);
    add(ball(ax - 0.52, v - 0.24, n - 0.62, 0.1), 9);
    // Moustache, mouth and beard.
    melt(egg(ax - 0.3, v + 0.16, n - 0.62, 0.2, 0.08, 0.14), 0.05, 8);
    add(tube(ax, v, n, [0.08, -0.29, 0.8, 0.045, 0.26, -0.27, 0.74, 0.06, 0.38, -0.2, 0.66, 0.03]), 12);
    const c = egg(ax - 0.36, v + 0.46, n - 0.44, 0.22, 0.24, 0.24);
    add(c < 0.08 ? c - 0.03 * sin(atan2(v + 0.4, ax - 0.2) * 9) : c, 12);
    add(tube(ax, v, n, [0, -0.4, 0.82, 0.06, 0.24, -0.39, 0.76, 0.065, 0.4, -0.45, 0.66, 0.08]), 11);
    add(limb(x, v, n, 0, -0.5, 0.7, 0, -0.68, 0.76, 0.13, 0.03), 13);
    // The robe at the bottom, two tusks below the chin, a wheel at each corner.
    add(tube(ax, v, n, [0, -0.94, 0.3, 0.14, 0.5, -0.94, 0.28, 0.15, 0.82, -0.82, 0.18, 0.15]), 0);
    add(tube(ax, v, n, [0.72, -0.66, 0.42, 0.09, 0.56, -0.8, 0.5, 0.08, 0.4, -0.9, 0.52, 0.02]), 17);
  }
  // Tassels: a loop of rope, two rounds of binding and the loose ends.
  if (ax > 0.4) {
    const g = hypot((ax - 0.84) / 0.11, (v - 0.06) / 0.17);
    add((hypot((g - 1) * 0.13, n - 0.4) - 0.085 - 0.014 * cos(atan2(ax - 0.84, v - 0.06) * 8)) * 0.8, 14);
    add(egg(ax - 0.82, v + 0.2, n - 0.46, 0.13, 0.065, 0.12), 15);
    add(egg(ax - 0.8, v + 0.3, n - 0.47, 0.125, 0.06, 0.12), 15);
    add(limb(ax, v, n, 0.8, -0.36, 0.46, 0.82, -0.58, 0.48, 0.08, 0.14) + 0.014 * cos(ax * 60), 16);
    const a = (ax - 0.76) * 0.4 + (n - 0.36) * 0.92, b = (ax - 0.76) * 0.92 - (n - 0.36) * 0.4, r = hypot(b, v + 0.88);
    add(smax(r - 0.16, abs(a) - 0.07 + (r < 0.12 ? 0.05 * smooth(0.12, 0.08, r) : 0), 0.04), 18);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Dabruno', step: 0.65 });

// --- P.Craft Studio: Limited Raffle: Val ----------------------------------------------------------------
// A viking with a ribbed helmet, one curved horn and one broken stump, a winged brow piece, slit eyes,
// a moustache that curls up at the ends and a fan of clenched teeth. Fur, wheels and spiked shoulders behind.

const VAL_HORN = [-0.6, 0.18, 0.52, 0.18, -0.74, 0.27, 0.56, 0.17, -0.83, 0.46, 0.62, 0.14, -0.81, 0.7, 0.7, 0.1, -0.7, 0.94, 0.76, 0.03];
const VAL_BROW = [0, -0.2, 0.9, 0.045, 0.09, -0.06, 0.88, 0.045, 0.06, 0.02, 0.86, 0.04, 0.2, -0.05, 0.85, 0.045, 0.34, 0.06, 0.78, 0.05, 0.5, 0.12, 0.62, 0.045];
const VAL_LID = [0.12, -0.3, 0.84, 0.04, 0.28, -0.34, 0.8, 0.045, 0.44, -0.26, 0.7, 0.045, 0.52, -0.1, 0.6, 0.04];
const VAL_TASH = [0, -0.31, 0.9, 0.07, 0.15, -0.34, 0.88, 0.08, 0.34, -0.5, 0.82, 0.085, 0.47, -0.65, 0.76, 0.095, 0.59, -0.61, 0.7, 0.085, 0.65, -0.47, 0.68, 0.055, 0.62, -0.35, 0.66, 0.02];
const VAL_LOOP = [0.46, 0.06, 0.6, 0.06, 0.58, 0.3, 0.5, 0.06, 0.55, 0.56, 0.34, 0.06, 0.38, 0.82, 0.2, 0.06, 0, 0.95, 0.1, 0.06];

model('32e60787', 'P.Craft Studio', 'Limited Raffle - Val', 'body panel rib knob horn stump wing eye face tash teeth chin fur wheel hub claw spike', {
  rib: 'body', knob: 'panel', stump: 'horn', face: 'body', tash: 'body', chin: 'wing', wheel: 'body', hub: 'body', claw: 'body', spike: 'body', fur: 'horn', teeth: 'horn',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  if (n > 1.25) return n - 1.06;
  add(wedge(x, y, z, 0.92, 0.16, 1.0, 0.16, 0.12), 0);
  if (dist() > 1.1) return dist() - 0.92;
  // Shoulders: a pointed plate at each back corner, a second loop behind the helmet.
  add(limb(ax, v, n, 0.6, 0.62, 0.0, 0.98, 0.98, 0.04, 0.2, 0.03), 16);
  add(limb(ax, v, n, 0.74, 0.3, 0.16, 1.02, 0.5, 0.14, 0.13, 0.03), 16);
  add(tube(ax, v, n, [0.74, 0.1, 0.24, 0.07, 0.72, 0.62, 0.1, 0.07, 0.46, 0.98, -0.04, 0.07, 0, 1.08, -0.08, 0.07]), 0);
  // Fur in lumps at the sides.
  const f = egg(ax - 0.84, v + 0.6, n - 0.2, 0.26, 0.36, 0.3);
  add(f < 0.12 ? f - 0.1 * abs(sin(v * 12 + ax * 5)) * abs(sin(ax * 11 - v * 5 + n * 8)) + 0.05 : f, 12);
  add(limb(ax, v, n, 0.86, -0.94, 0.26, 1.0, -1.06, 0.2, 0.1, 0.06), 15);
  add(box(ax - 0.9, y - 0.05, z - 0.7, 0.12, 0.3, 0.14, 0.04), 16);
  add(limb(ax, y, z, 0.92, -0.18, 0.46, 0.92, 0.12, 0.46, 0.12, 0.12), 13);
  if (n > 0) {
    // Helmet: a dome with ribs that run down from the knob.
    const h = egg(x, v - 0.36, n - 0.3, 0.58, 0.56, 0.5);
    add(h, 1);
    if (dist() < 0.12 && material() === 1) {
      const a = abs(atan2(x, 0.86 - v)), r = hypot(x, v - 0.86);
      const t = min(abs(a) - 0.06, abs(a - 0.56) - 0.12, abs(a - 1.12) - 0.13) * (0.12 + r);
      if (v < 0.86) { swell(0.045 * smooth(0.03, -0.02, t)); paint(t, 2); } else paint(-1, 2);
    }
    add(ball(x, v - 0.82, n - 0.58, 0.13), 3);
    add(limb(x, v, n, 0, 0.82, 0.5, 0, 0.0, 0.8, 0.09, 0.08), 2);
    add(tube(ax, v, n, VAL_LOOP), 0);
    add(tube(ax, v, n, [0, 0.0, 0.8, 0.07, 0.24, 0.08, 0.76, 0.07, 0.46, 0.14, 0.6, 0.07]), 0);
    // Horns.
    if (x < 0) add(tube(x, v, n, VAL_HORN), 4);
    else {
      const a = (x - 0.64) * 0.6 + (n - 0.56) * 0.8, b = (x - 0.64) * 0.8 - (n - 0.56) * 0.6;
      add(smax(hypot(b, v - 0.24) - 0.17, abs(a) - 0.13, 0.05), 5);
    }
    // Face.
    add(egg(x, v + 0.38, n - 0.36, 0.52, 0.52, 0.42), 8);
    carve(egg(ax - 0.27, v + 0.17, n - 0.84, 0.2, 0.12, 0.16), 0.03, 8);
    const p = (ax - 0.27) * 0.94 + (v + 0.18) * 0.34, q = (v + 0.18) * 0.94 - (ax - 0.27) * 0.34;
    add(egg(p, q, n - 0.7, 0.17, 0.075, 0.09), 7);
    melt(limb(x, v, n, 0, -0.12, 0.8, 0, -0.32, 0.9, 0.08, 0.11), 0.05, 8);
    add(tube(ax, v, n, VAL_BROW), 6);
    add(tube(ax, v, n, VAL_LID) + 0.012 * cos(ax * 45 + v * 20), 6);
    // Teeth like a fan, the moustache over them, the chin below.
    if (v > -0.85) add(egg(x, v + 0.57, n - 0.71, 0.32, 0.22, 0.27) + 0.022 * abs(sin(atan2(x, v + 1.0) * 10)), 10);
    add(tube(ax, v, n, VAL_TASH) + 0.01 * sin(ax * 14 + v * 40), 9);
    add(tube(ax, v, n, [0.14, -1.0, 0.56, 0.09, 0.26, -0.86, 0.6, 0.07, 0.36, -0.74, 0.6, 0.05]), 0);
    add(smax(egg(x, v + 0.93, n - 0.62, 0.17, 0.15, 0.17), abs(x) - 0.14 + 0.2 * (-0.85 - v), 0.03), 11);
    // Wheels.
    for (const [a, b, c] of [[0.84, -0.28, 0.44], [0.56, -1.0, 0.44]]) {
      const r = hypot(ax - a, v - b);
      add(hypot(r - 0.11, n - c) - 0.065, 13);
      if (r < 0.09) add(n - c, 14);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Val', step: 0.6 });

// --- P.Craft Studio: Limited Raffle: Kaizilla -----------------------------------------------------------
// A scowling child in a monster suit: the lizard's snout and teeth hang over the face, the lower jaw is the collar,
// plates run back over the crown, and two scaly fists rest in front.

const KAIZ_PLATE = [];
for (const [a, k] of [[0, 0], [0.27, 0.05], [0.53, 0.14]]) for (let i = 0; i < 4; i++) { const t = 0.72 + 0.29 * i + k; KAIZ_PLATE.push([a * (1 + 0.08 * i), 0.24 + (0.77 - 0.24 * a) * sin(t), 0.02 + (0.66 - 0.36 * a) * cos(t), t]); }
const KAIZ_JAW = [0, -0.5, 0.84, 0.085, 0.24, -0.45, 0.8, 0.085, 0.42, -0.3, 0.72, 0.085, 0.5, -0.1, 0.62, 0.075];
const KAIZ_COLLAR = [0, -0.64, 0.7, 0.12, 0.3, -0.58, 0.66, 0.12, 0.54, -0.36, 0.54, 0.12, 0.62, -0.04, 0.42, 0.12];

model('e823e9ca', 'P.Craft Studio', 'Limited Raffle - Kaizilla', 'body plate brow glare tooth face hair eye mouth horn jaw arm fist claw disc bib', {
  plate: 'body', brow: 'body', jaw: 'tooth', horn: 'tooth', arm: 'body', fist: 'body', claw: 'face', disc: 'plate', bib: 'plate', hair: 'body', mouth: 'face',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 1.0;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.6, 0, 1.1), n - 0.3, 0.3), 0);
  if (dist() > 1.1) return dist() - 0.92;
  melt(egg(x, v - 0.3, n - 0.08, 0.8, 0.74, 0.6), 0.1, 0);
  if (dist() < 0.06 && ax > 0.4) swell(0.045 * scales(atan2(x, v - 0.2) * 0.9, n, 0.24, 0.2) - 0.02);
  // Low plates in rows from the brow back; a few more down each side.
  if (v > 0.5) for (const [a, b, c, t] of KAIZ_PLATE) { const s = sin(t), k = cos(t); add(egg(ax - a, (v - b) * k - (n - c) * s, (v - b) * s + (n - c) * k, 0.115, 0.115, 0.1), 1); }
  if (ax > 0.6 && v > 0) for (let i = 0; i < 3; i++) add(limb(ax, v, n, 0.74 + 0.03 * i, 0.56 - 0.2 * i, 0.28 + 0.03 * i, 0.86 + 0.02 * i, 0.6 - 0.2 * i, 0.22 + 0.03 * i, 0.1, 0.05), 1);
  if (n > 0) {
    // The snout.
    melt(egg(x, v - 0.38, n - 0.58, 0.54, 0.2, 0.34), 0.08, 0);
    melt(egg(ax - 0.1, v - 0.4, n - 0.9, 0.12, 0.1, 0.1), 0.05, 0);
    carve(ball(ax - 0.12, v - 0.37, n - 1.0, 0.045), 0.02, 0);
    melt(limb(ax, v, n, 0.14, 0.58, 0.72, 0.5, 0.7, 0.52, 0.07, 0.07), 0.05, 0);
    { const p = (ax - 0.38) * 0.95 + (v - 0.55) * 0.3, q = (v - 0.55) * 0.95 - (ax - 0.38) * 0.3;
      add(egg(p, q, n - 0.66, 0.2, 0.12, 0.12), 2);
      add(egg(p, q, n - 0.72, 0.13, 0.07, 0.1), 3); }
    // The child's face, set back between the jaws.
    add(egg(x, v + 0.13, n - 0.52, 0.44, 0.42, 0.34), 5);
    if (v < 0.3) {
      melt(egg(x, v + 0.2, n - 0.87, 0.06, 0.05, 0.05), 0.04, 5);
      const p = (ax - 0.18) * 0.95 + (v + 0.1) * 0.3, q = (v + 0.1) * 0.95 - (ax - 0.18) * 0.3;
      raise(max(disc(p, q, 0.11, 0.06), q - 0.03), 0.015, 7, 0.01);
      raise(line(ax, v, 0.06, -0.02, 0.32, 0.09, 0.03), 0.04, 6);
      raise(line(x, v, -0.07, -0.31, 0.07, -0.31, 0.035), 0.02, 8);
    }
    if (v > -0.05) add(limb(ax, v, n, 0, 0.17, 0.74, 0.32, 0.12, 0.64, 0.1, 0.09) + 0.02 * abs(sin(x * 24)), 6);
    // Teeth above and below.
    add(tube(ax, v, n, [0, 0.21, 0.87, 0.075, 0.26, 0.21, 0.81, 0.075, 0.48, 0.23, 0.64, 0.07]) + 0.016 * abs(cos(x * 21)), 4);
    add(tube(ax, v, n, KAIZ_COLLAR), 0);
    add(tube(ax, v, n, KAIZ_JAW) + 0.018 * abs(cos((ax - v) * 15)), 10);
    add(limb(ax, v, n, 0.56, 0.16, 0.6, 0.86, 0.16, 0.52, 0.08, 0.145), 9);
    add(max(poly(x, v, [-0.26, -0.72, 0.26, -0.72, 0, -1.02]) - 0.03, abs(n - 0.42) - 0.12), 15);
  }
  // Arms with a round plate at the shoulder, and the fists.
  add(limb(ax, v, n, 0.86, -0.3, 0.2, 0.8, -0.72, 0.28, 0.2, 0.2), 11);
  const r = hypot(ax - 0.78, v + 0.24, 0);
  add(smax(r - 0.17, abs(n - 0.36) - 0.12, 0.04) + (r < 0.1 ? 0.03 : 0), 14);
  const fist = egg(ax - 0.56, v + 0.82, n - 0.42, 0.32, 0.23, 0.26);
  add(fist < 0.06 ? fist - 0.02 * sin(ax * 26) * sin(v * 26) : fist, 12);
  if (n > 0.2) for (let i = 0; i < 3; i++) add(egg(ax - 0.36 - 0.02 * i, v + 0.72 + 0.12 * i, n - 0.6 + 0.04 * i, 0.12, 0.065, 0.1), 13);
  return max(dist(), -z);
}, { name: 'Limited Raffle: Kaizilla', step: 0.65, defaults: { glare: '#f1efec', eye: '#1c1b20' } });

// --- P.Craft Studio: Limited Raffle: Master Rua ---------------------------------------------------------
// The first turtle master: a grim round head with a rope tied round its knobbly crown, under a square shell of big scutes
// whose rolled edge frames it. Cords over the shoulders, a flute at one side and scrolls in a rack on the flank.

const RUA_SCUTE = [-0.62, 1.0, 1.1, -0.05, 1.0, 1.1, 0.56, 1.02, 1.1, -0.34, 0.55, 1.25, 0.3, 0.58, 1.25, 0.78, 0.5, 1.15, -0.78, 0.45, 1.1, -0.72, 0.05, 1.05, 0.74, 0.08, 1.05, 1.0, 0.72, 0.62, 1.0, 0.2, 0.55, 0.9, -0.2, 0.9, 1.0, -0.3, 0.45, 1.0, 0.9, 0.2, -1.0, 0.72, 0.6, -1.0, 0.2, 0.55, -0.9, -0.2, 0.9, 1.0, -0.72, 0.3];
const RUA_EDGE = [0, 0.73, 0.5, 0.085, 0.36, 0.67, 0.49, 0.085, 0.66, 0.4, 0.43, 0.085, 0.84, 0.04, 0.34, 0.085, 0.94, -0.4, 0.2, 0.06];
const ruaKnob = (u, w) => { const j = floor(w), p = u + 0.5 * (j & 1), q = p - floor(p) - 0.5, r = w - j - 0.5; return max(0, 1 - 3.6 * (q * q + r * r)); };

model('2e403094', 'P.Craft Studio', 'Limited Raffle - Master Rua', 'body seam edge hair rope face eye lid robe sleeve cord hem rack bead flute slot', {
  edge: 'seam', rope: 'edge', hair: 'face', lid: 'face', robe: 'face', sleeve: 'robe', cord: 'sleeve', hem: 'robe', rack: 'seam', bead: 'body', flute: 'cord',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.25) return n - 1.06;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.1, 0, 1.26), n - 0.22, 0.12), 0);
  if (dist() > 1.1) return dist() - 0.92;
  if (dist() < 0.05) {
    if (v < 0.12 && n > 0.02 && ax < 0.92) paint(-1, 8);
    else {
      let a = 9, b = 9;
      for (let i = 0; i < RUA_SCUTE.length; i += 3) { const d = hypot(x - RUA_SCUTE[i], y - RUA_SCUTE[i + 1], z - RUA_SCUTE[i + 2]); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
      swell(0.03 * smooth(0.02, 0.14, b - a)); paint(b - a - 0.085, 1);
    }
  }
  // The rack of scrolls on the flank.
  if (x > 0.4) {
    const a = (x - 0.9) * 0.6 + (n - 0.24) * 0.8, b = (x - 0.9) * 0.8 - (n - 0.24) * 0.6, w = v + 0.52 + 0.25 * b, r = rect(b, w, 0.17, 0.36, 0.04);
    add(max(r, abs(a) - 0.1), 15);
    add(max(abs(r + 0.03) - 0.035, abs(a) - 0.15), 12);
    add(limb(b, every(w, 4, 0.165), a, -0.1, 0, 0.09, 0.1, 0, 0.09, 0.062), 13);
  }
  if (n > 0) {
    add(tube(ax, v, n, RUA_EDGE), 2);
    // Clothes: sleeves beside the head, a cord over each, collar and hem.
    add(tube(ax, v, n, [0.62, 0.26, 0.3, 0.12, 0.72, -0.14, 0.34, 0.13, 0.66, -0.52, 0.4, 0.12]), 9);
    add(tube(ax, v, n, [0, -0.77, 0.44, 0.13, 0.34, -0.71, 0.42, 0.13, 0.56, -0.5, 0.36, 0.13]), 8);
    add(tube(ax, v, n, [0, -0.95, 0.4, 0.07, 0.36, -0.93, 0.38, 0.07, 0.66, -1.0, 0.34, 0.07, 0.94, -0.9, 0.18, 0.06]), 11);
    add(limb(ax, v, n, 0.8, -0.34, 0.42, 0.62, -0.74, 0.5, 0.085, 0.095) + 0.01 * sin(v * 50 - ax * 30), 10);
    if (x > 0) {
      const a = (x - 0.8) * 0.3 + (v + 0.82) * -0.5 + (n - 0.44) * 0.81, d = hypot(x - 0.8 - 0.3 * a, v + 0.82 + 0.5 * a, n - 0.44 - 0.81 * a);
      add(smax(d - 0.125, abs(a) - 0.2, 0.03), 14);
    }
    // Head.
    add(egg(x, v + 0.02, n - 0.42, 0.62, 0.66, 0.46), 5);
    melt(egg(x, v + 0.24, n - 0.7, 0.44, 0.26, 0.28), 0.1, 5);
    melt(limb(x, v, n, 0, 0.08, 0.84, 0, -0.1, 0.92, 0.09, 0.12), 0.1, 5);
    carve(ball(ax - 0.06, v + 0.03, n - 1.02, 0.03), 0.015, 15);
    // Glaring eyes under a slanting lid.
    const p = (ax - 0.33) * 0.93 + (v - 0.03) * 0.36, q = (v - 0.03) * 0.93 - (ax - 0.33) * 0.36;
    carve(egg(p, q, n - 0.9, 0.2, 0.115, 0.18), 0.03, 15);
    add(egg(p, q + 0.01, n - 0.74, 0.17, 0.09, 0.11), 6);
    if (n > 0.7) paint(hypot(p + 0.03, q + 0.01) - 0.045, 15);
    melt(limb(ax, v, n, 0.14, 0.04, 0.88, 0.5, 0.2, 0.72, 0.05, 0.05), 0.03, 7);
    // The mouth, turned down.
    carve(tube(ax, v, n, [0, -0.32, 1.0, 0.032, 0.22, -0.35, 0.92, 0.032, 0.44, -0.48, 0.7, 0.03]), 0.02, 15);
    melt(tube(ax, v, n, [0, -0.44, 0.86, 0.07, 0.22, -0.49, 0.8, 0.07]), 0.05, 5);
    if (v > 0.05) {
      // Crown in round knobs, tied with a rope.
      const h = egg(x, v - 0.35, n - 0.46, 0.5, 0.36, 0.42);
      add(h < 0.1 ? h - 0.08 * ruaKnob(x * 2.9, (v - 0.35) * 3.4) : h, 3);
      add(tube(ax, v, n, [0, 0.21, 0.92, 0.095, 0.3, 0.24, 0.82, 0.095, 0.55, 0.35, 0.58, 0.095, 0.61, 0.51, 0.34, 0.085]) - 0.03 * sin(x * 24 + v * 24), 4);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Master Rua', step: 0.65, defaults: { slot: '#1c1b20' } });

// --- P.Craft Studio: Limited Raffle: Ducky --------------------------------------------------------------
// A furious duck in a lion-dance hat: spirals for the lion's eyes, a tuft of hair under the brim, brows that curl,
// a wide beak with clenched teeth, and two webbed feet stuck out in front.

const DUCKY_BRIM = [0, 0.6, 0.7, 0.09, 0.36, 0.54, 0.64, 0.09, 0.68, 0.38, 0.5, 0.08, 0.78, 0.26, 0.42, 0.05];
const DUCKY_LIP = [0, -0.23, 0.94, 0.075, 0.18, -0.28, 0.9, 0.075, 0.34, -0.35, 0.82, 0.07, 0.5, -0.3, 0.7, 0.065, 0.63, -0.17, 0.54, 0.055];
const DUCKY_CHIN = [0, -0.57, 0.84, 0.075, 0.18, -0.54, 0.82, 0.07, 0.36, -0.46, 0.74, 0.065, 0.54, -0.34, 0.58, 0.05];
const DUCKY_BROW = [0.08, 0.14, 0.84, 0.045, 0.18, 0.23, 0.84, 0.05, 0.32, 0.36, 0.78, 0.055, 0.52, 0.4, 0.64, 0.045];
const DUCKY_HAIR = [0, 0.2, 0.9, -0.05, 0.44, 0.78, -0.2, 0.24, 0.84, -0.16, 0.46, 0.76, 0.16, 0.3, 0.86, 0.08, 0.46, 0.78];

model('caa883d5', 'P.Craft Studio', 'Limited Raffle - Ducky', 'body post hat spiral tile gem brim hair brow mask ring iris beak teeth foot sole ear bow suit slot', {
  post: 'body', brim: 'hat', tile: 'spiral', ring: 'brow', mask: 'body', ear: 'body', sole: 'body', bow: 'foot', suit: 'body', hair: 'body', gem: 'mask',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.3) return n - 1.08;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.08, 0.2, 0.12), 0);
  if (dist() > 1.1) return dist() - 0.92;
  // Square posts at the back corners; feathers down the flanks.
  add(box(ax - 0.88, v - 0.66, n - 0.06, 0.12, 0.3, 0.24, 0.04), 1);
  if (n > 0.2) sink(abs(rect(ax - 0.88, v - 0.66, 0.05, 0.2, 0.02)) - 0.015, 0.04, 0, 0.01);
  for (let i = 0; i < 3; i++) add(limb(ax, v, n, 0.66, -0.02 - 0.12 * i, 0.32, 0.98, -0.12 - 0.17 * i, 0.18, 0.1, 0.07), 0);
  if (dist() < 0.06 && ax > 0.78 && n < 0.16) { const f = (y * 0.6 - z) * 3.4, i = floor(f); swell(0.045 * abs(sin(f * PI)) - 0.02); if ((i + 30) % 3 === 0) paint(abs(f - i - 0.5) - 0.36, 4); }
  add(egg(ax - 0.78, v + 0.1, n - 0.38, 0.07, 0.13, 0.12), 4);
  if (n > 0) {
    // Hat.
    add(egg(x, v - 0.78, n - 0.22, 0.78, 0.36, 0.44), 2);
    add(tube(ax, v, n, DUCKY_BRIM), 6);
    const e = ball(ax - 0.46, v - 0.84, n - 0.46, 0.25);
    add(e, 2);
    if (e < 0.1) {
      const p = (ax - 0.46) * 0.9 - (n - 0.46) * 0.2;
      add(coil(p, v - 0.86, n - 0.68, 0.17, 1.4, 0.04, 0.3), 3);
    }
    const g = hypot(ax - 0.46, v - 0.84), t = atan2(ax - 0.46, 0.84 - v);
    if (abs(t) < 1.5) add(max(abs(g - 0.27) - 0.055, abs(t - 0.42 * round(t / 0.42)) * g - 0.045, abs(n - 0.52) - 0.12), 4);
    add(egg(x, v - 0.74, n - 0.72, 0.17, 0.09, 0.12), 5);
    add(egg((ax - 0.13) * 0.8 + (v - 0.92) * 0.6, (v - 0.92) * 0.8 - (ax - 0.13) * 0.6, n - 0.58, 0.12, 0.075, 0.1), 5);
    // Face, with the pointed tufts at its temples.
    add(egg(x, v + 0.02, n - 0.4, 0.7, 0.5, 0.42), 9);
    add(tube(ax, v, n, [0.6, 0.12, 0.46, 0.13, 0.8, 0.24, 0.42, 0.09, 0.96, 0.3, 0.38, 0.02]), 16);
    const E = hypot(ax - 0.35, v - 0.08);
    raise(E - 0.175, 0.03, 10);
    if (E < 0.3) { add(egg(ax - 0.35, v - 0.08, n - 0.74, 0.135, 0.135, 0.12), 11); if (n > 0.6) paint(hypot(ax - 0.32, v - 0.08) - 0.05, 19); }
    add(tube(ax, v, n, DUCKY_BROW), 8);
    for (let i = 0; i < 9; i += 6) add(limb(x, v, n, DUCKY_HAIR[i], DUCKY_HAIR[i + 1], DUCKY_HAIR[i + 2], DUCKY_HAIR[i + 3], DUCKY_HAIR[i + 4], DUCKY_HAIR[i + 5], 0.03, 0.12), 7);
    add(limb(x, v, n, 0.16, 0.3, 0.86, 0.08, 0.46, 0.78, 0.03, 0.12), 7);
    // Beak: a ridge that spreads into a wide lip, clenched teeth, the lower half.
    add(egg(x, v + 0.41, n - 0.64, 0.4, 0.17, 0.22) + 0.02 * abs(cos(x * 20)), 13);
    add(limb(x, v, n, 0, 0.1, 0.74, 0, -0.12, 0.8, 0.05, 0.12), 12);
    melt(egg(x, v + 0.23, n - 0.62, 0.5, 0.1, 0.27), 0.1, 12);
    melt(tube(ax, v, n, DUCKY_LIP), 0.05, 12);
    carve(ball(ax - 0.07, v + 0.07, n - 0.93, 0.03), 0.01, 19);
    add(tube(ax, v, n, DUCKY_CHIN), 12);
    // Chest and feet.
    add(egg(x, v + 0.84, n - 0.36, 0.34, 0.24, 0.24), 18);
    add(box(x, v + 0.86, n - 0.54, 0.09, 0.2, 0.1, 0.03), 8);
    add(egg(ax - 0.15, v + 0.68, n - 0.58, 0.14, 0.09, 0.1), 17);
    const p = (ax - 0.64) * 0.98 - (v + 0.76) * 0.2, q = (v + 0.76) * 0.98 + (ax - 0.64) * 0.2;
    const foot = min(disc(p, q + 0.02, 0.3, 0.24), hypot(p + 0.2, q - 0.18) - 0.11, hypot(p, q - 0.22) - 0.115, hypot(p - 0.2, q - 0.18) - 0.11);
    add(smax(foot, abs(n - 0.5) - 0.12, 0.05), 14);
    const sole = max(disc(p, q + 0.04, 0.23, 0.2), q - 0.12);
    if (n > 0.4) add(smax(sole, n - 0.65 + 0.025 * abs(sin(q * 28)), 0.02), 15);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Ducky', step: 0.6, defaults: { slot: '#1c1b20', teeth: '#f1efec' } });

// --- P.Craft Studio: Limited Raffle: Bones --------------------------------------------------------------
// A pirate king reduced to his skull: a heavy crown with diamond studs round a heap of pebbles, an eye patch that carries a
// smaller skull, one staring eye, a row of uneven teeth and a combed beard.

const bonesCell = (u, w) => { const j = floor(w), i = floor(u + 0.5 * (j & 1)); return [i, j, u + 0.5 * (j & 1) - i - 0.5, w - j - 0.5]; };
const BONES_TOOTH = [-0.56, 0.1, -0.36, 0.1, -0.16, 0.115, 0.06, 0.115, 0.27, 0.1, 0.46, 0.09];

model('cc2964d', 'P.Craft Studio', 'Limited Raffle - Bones', 'body crown rim stud gem brain patch badge socket ball iris teeth beard tuft guard coat pod', {
  rim: 'crown', stud: 'rim', gem: 'body', brain: 'body', badge: 'body', patch: 'rim', socket: 'patch', ball: 'gem', iris: 'socket', teeth: 'body', tuft: 'beard', coat: 'rim', guard: 'coat', pod: 'gem', beard: 'crown',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.15) return n - 0.95;
  begin();
  add(smax(cap(x, y, z, 0.94, 0.16, 0, 1.1), n - 0.3, 0.12), 15);
  if (dist() > 1.1) return dist() - 0.92;
  if (v > 0.2) {
    // The crown: a heavy band cut off at the corners, with a wall behind it that steps up in the middle and at the corners.
    const c = smax(rect(x, n - 0.08, 0.99, 0.58, 0.05), (ax + abs(n - 0.08) - 1.34) * 0.707, 0.03);
    const step = max(ax < 0.36 && n > 0 ? 0.13 : 0, ax > 0.7 && n > 0.2 ? 0.13 : 0, ax > 0.7 && n < -0.2 ? 0.1 : 0);
    add(smax(abs(c + 0.12) - 0.075, abs(v - 0.6) - 0.24 - step, 0.03), 2);
    add(smax(c, abs(v - 0.52) - 0.155, 0.04), 1);
    // Diamond studs: one in front, one on each cut corner.
    const w = abs(x) + abs(v - 0.54), k = abs((ax - n) * 0.707 - 0.14) + abs(v - 0.54), o = (ax + n) * 0.707;
    if (n > 0) { add(max(w * 0.707 - 0.15, abs(n - 0.62) - 0.1), 3); add(max(w * 0.707 - 0.095, abs(n - 0.64) - 0.12), 4); }
    add(max(k * 0.707 - 0.14, abs(o - 0.96) - 0.08), 3); add(max(k * 0.707 - 0.09, abs(o - 0.97) - 0.11), 4);
    // Pebbles heaped inside it.
    const h = egg(x, v - 0.72, n - 0.04, 0.8, 0.36, 0.5);
    if (h < 0.12) { const [i, j, p, q] = bonesCell(x * 3.8, atan2(v - 0.6, n) * 2.8), s = noise(i * 3.7, j * 5.3, 1, 3); add((h - 0.13 * max(0, 0.6 + 0.6 * s - 3 * (p * p + q * q)) + 0.03) * 0.75, 5); } else add(h - 0.07, 5);
  }
  // Round pods at the ears.
  { const r = hypot(v + 0.04, n - 0.12); add(smax(r - 0.24, abs(ax - 0.94) - 0.12, 0.04), 2); add(smax(abs(r - 0.11) - 0.055, abs(ax - 1.0) - 0.12, 0.03), 16); }
  if (n > 0.1) {
    // Skull.
    add(egg(x, v + 0.06, n - 0.26, 0.82, 0.72, 0.46), 0);
    melt(egg(ax - 0.42, v + 0.36, n - 0.56, 0.26, 0.17, 0.2), 0.06, 0);
    if (dist() < 0.05 && v < -0.2 && v > -0.5) swell(-0.03 * smooth(0.3, 1, abs(sin(ax * 13 - v * 5))) * smooth(-0.2, -0.34, v));
    // The staring eye.
    melt(hypot(disc(x - 0.4, v - 0.02, 0.25, 0.19), n - 0.68) - 0.06, 0.05, 0);
    carve(egg(x - 0.4, v - 0.02, n - 0.78, 0.23, 0.17, 0.2), 0.03, 8);
    add(ball(x - 0.4, v - 0.02, n - 0.6, 0.13), 9);
    { const r = hypot(x - 0.4, v - 0.02); if (n > 0.6) paint(r - 0.055, 10); }
    // Nose: a slot in a ridge that runs down to a point.
    melt(tube(ax, v, n, [0.03, 0.2, 0.72, 0.08, 0.15, -0.1, 0.74, 0.07, 0.17, -0.24, 0.74, 0.06, 0, -0.5, 0.76, 0.06]), 0.04, 0);
    carve(max(poly(ax, v, [0, 0.04, 0.09, -0.12, 0.05, -0.26, 0, -0.3]) - 0.015, 0.6 - n), 0.02, 8);
    // Eye patch with its little skull.
    { const p = x + 0.44, q = v - 0.0, r = rect(p, q, 0.31, 0.29, 0.23);
      add(smax(r, abs(n - 0.6) - 0.14, 0.05), 6);
      carve(max(r + 0.07, 0.68 - n), 0.02, 8);
      add(egg(p, q - 0.04, n - 0.7, 0.14, 0.13, 0.11), 7);
      add(box(p, q + 0.1, n - 0.7, 0.08, 0.07, 0.08, 0.03), 7);
      carve(ball(abs(p) - 0.06, q - 0.02, n - 0.82, 0.045), 0.01, 8); }
    // Teeth and beard.
    add(smax(egg(x, v + 0.86, n - 0.4, 0.84, 0.28, 0.3), v + 0.68, 0.04) + 0.02 * abs(sin(atan2(x, v + 0.2) * 14)), 12);
    paint(max(abs(x) - 0.12 - 0.2 * (-0.7 - v), n < 0.3 ? 1 : -1, v + 0.68), material() === 12 ? 13 : material());
    for (let i = 0; i < 12; i += 2) add(box(x - BONES_TOOTH[i], v + 0.6 + 0.02 * sin(i * 2.3), n - 0.68 + 0.15 * x * x, BONES_TOOTH[i + 1] - 0.008, 0.11, 0.12, 0.06), 11);
    add(box(ax - 0.8, v + 0.44, n - 0.42, 0.11, 0.17, 0.18, 0.05), 14);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Bones', step: 0.6 });

// Shared by the Atelier Rng heads below: distance to a path on the face, and loose curls of fur.
const monkeyPath = (x, v, p) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], 0)); return d; };
const monkeyFur = (a, b, seed) => sin(b * 17 + 5 * noise(a * 4, b * 3, 1, seed) + 2.5 * sin(a * 9 + 3 * noise(a * 2, b * 5, 2, seed)));

// --- Atelier Rng: Big Brain Monkey ----------------------------------------------------------------------------
// A square monkey head with the skull off: a wet brain on top, bulging eyes in rings that touch, a wide sulking mouth.

const MONKEY_MOUTH = [0, -0.53, 0.2, -0.55, 0.42, -0.66];

model('77cc5891', 'Atelier Rng', 'Big Brain Monkey', 'body face eye brain mouth', { face: 'body', eye: 'face', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.1, 1.24, 0.4, 0.14);
  if (b > 0.7) return b - 0.55;
  add(b, 0);
  if (dist() < 0.07) swell(0.024 * (abs(x) > abs(y) && n < 0.3 ? monkeyFur(z * 0.8, y * 1.7, 4) : monkeyFur(x * 0.8, v * 1.8, 5)));
  // Ears lie flat against the sides.
  if (ax > 0.6) {
    const p = n + 0.02, q = v - 0.08, e = hypot(p, q * 0.75);
    add(max(e - 0.2, abs(ax - 0.93) - 0.06), 1);
    add(hypot(e - 0.17, ax - 0.98) - 0.055, 1);
  }
  // The brain bulges out of the open top.
  if (z > 0.8) {
    const g = egg(x, y - 0.66, z - 1.16, 0.72, 0.44, 0.36);
    add(g < 0.12 ? (g - 0.035 * sin(x * 13 + 4 * noise(x * 3, y * 3, 0, 2)) * sin(y * 12 + 5 * noise(x * 3, y * 3, 0, 6))) * 0.8 : g, 3);
  }
  if (n > -0.1) {
    melt(egg(x, v + 0.06, n - 0.16, 0.8, 0.86, 0.38), 0.08, 1);
    // Eye rings, with the fur coming down between them to the nose.
    const e = hypot(ax - 0.47, v - 0.3);
    melt(egg(ax - 0.46, v - 0.33, n - 0.34, 0.43, 0.42, 0.26), 0.06, 1);
    melt(tube(ax, v, n, [0.13, 0.5, 0.52, 0.09, 0.26, 0.65, 0.52, 0.11, 0.48, 0.7, 0.46, 0.12, 0.74, 0.58, 0.32, 0.11, 0.84, 0.32, 0.26, 0.09]), 0.1, 1);
    carve(ball(ax - 0.47, v - 0.3, n - 0.68, 0.315), 0.04, 1);
    melt(hypot(e - 0.32, n - 0.51) - 0.035, 0.05, 1);
    add(ball(ax - 0.47, v - 0.3, n - 0.49, 0.285), 2);
    if (material() === 1) paint(max(0.5 + 1.2 * ax - v, 0.2 - n), 0);
    melt(egg(x, v + 0.02, n - 0.56, 0.16, 0.13, 0.18), 0.04, 1);
    melt(egg(ax - 0.1, v + 0.06, n - 0.62, 0.095, 0.085, 0.12), 0.03, 1);
    carve(egg(ax - 0.075, v + 0.11, n - 0.76, 0.04, 0.045, 0.08), 0.01, 4);
    // Muzzle: a wide, faintly creased upper lip over a heavy lower one.
    const lip = egg(x, v + 0.4, n - 0.38, 0.56, 0.26, 0.32);
    melt(lip - (lip < 0.08 ? 0.005 * sin(ax * 40 - 6 * v) * smooth(-0.3, -0.4, v) : 0), 0.08, 1);
    melt(egg(x, v + 0.7, n - 0.34, 0.56, 0.18, 0.27), 0.08, 1);
    carve(max(monkeyPath(ax, v, MONKEY_MOUTH) - 0.03, 0.46 - n), 0.02, 4);
  }
  return dist();
}, { step: 0.6 });

// --- Atelier Rng: Double Trunk ----------------------------------------------------------------------------------
// An elephant whose ringed trunk parts at the bottom, each half rolled up on a cheek like an ammonite. Tusks point out between them.

model('764fb219', 'Atelier Rng', 'Double Trunk', 'body eye tusk crease', { tusk: 'body', crease: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.2, 1.22, 0.34, 0.2);
  if (b > 0.7) return b - 0.55;
  add(b, 0);
  if (dist() < 0.06) { const w = sin((n > 0.2 ? v : z) * 44 + 5 * noise(x * 2.4, y * 2.4, z, 3)); swell(0.012 * w); if (w < -0.75) paint(-1, 3); }
  if (n > -0.45) {
    // Ears: a ribbed fold that starts at the top corner and hangs down the side.
    const ear = tube(ax, v, n, [0.62, 0.78, 0.26, 0.13, 0.86, 0.62, 0.12, 0.13, 0.98, 0.3, -0.04, 0.12, 0.98, 0.0, -0.1, 0.1]);
    if (ear < 0.08) { const w = sin((v + 0.6 * ax) * 40); add(ear - 0.018 * w, w < -0.6 ? 3 : 0); } else add(ear, 0);
    melt(egg(x, v - 0.2, n - 0.2, 0.74, 0.68, 0.36), 0.1, 0);
    // Trunk, ringed all the way down, and the halves it parts into.
    const trunk = tube(x, v, n, [0, 0.8, 0.12, 0.42, 0, 0.42, 0.34, 0.33, 0, -0.02, 0.5, 0.3, 0, -0.4, 0.5, 0.31]);
    const half = tube(ax, v, n, [0.14, -0.46, 0.44, 0.24, 0.34, -0.72, 0.38, 0.19, 0.66, -0.74, 0.3, 0.15]);
    const t = min(trunk, half);
    if (t < 0.08) { const w = sin((trunk < half ? v + 0.5 * x * x : -1.1 * ax + 0.4 * v) * 34); melt(t - 0.03 * w, 0.03, w < -0.6 ? 3 : 0); } else melt(t, 0.03, 0);
    const p = ax - 0.75, q = v + 0.24, r = hypot(p, q);
    if (r < 0.5) {
      const w = sin(atan2(q, p) * 11 + 9 * r), c = coil(-p, q, n - 0.44 + 0.2 * p, 0.37, 1.35, 0.115, 0.6);
      add(egg(p, q, n - 0.32, 0.34, 0.34, 0.18), 3);
      add((c < 0.06 ? c - 0.012 * w : c) * 0.85, w < -0.85 ? 3 : 0);
      add(ball(p, q, n - 0.52 + 0.2 * p, 0.085), 0);
    }
    // Eyes: slanting, in folds of skin.
    const f = (ax - 0.48) * 0.92 + (v - 0.24) * 0.39, g = (v - 0.24) * 0.92 - (ax - 0.48) * 0.39, e = disc(f, g, 0.23, 0.15);
    melt(hypot(e, n - 0.47) - 0.055, 0.04, 0);
    melt(hypot(max(e - 0.12, -0.6 * (g + 0.05)), n - 0.45) - 0.045, 0.04, 0);
    add(egg(f, g, n - 0.47, 0.21, 0.135, 0.14), 1);
    // Tusks.
    melt(ball(ax - 0.43, v + 0.44, n - 0.48, 0.17), 0.04, 0);
    add(limb(ax, v, n, 0.45, -0.44, 0.5, 0.6, -0.72, 0.92, 0.17, 0.075), 2);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1b1a1d' } });

// --- Atelier Rng: Curious Fox --------------------------------------------------------------------------------------
// A fox looking up: tall ears, round eyes, a short puffy muzzle, cheeks that sweep out in tufts and a white throat.

const FOX_DOTS = [[0.3, -0.27], [0.22, -0.36], [0.34, -0.38]];

model('726e1420', 'Atelier Rng', 'Curious Fox', 'body white tip inner eye pupil nose dot', { white: 'body', tip: 'body', inner: 'white', eye: 'body', pupil: 'eye', nose: 'white', dot: 'white' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.1, 1.14, 0.2, 0.14);
  if (b > 0.9) return b - 0.62;
  add(b, 0);
  // Fur runs down the sides and out from the face.
  if (dist() < 0.06) swell(0.022 * sin((ax > 0.75 && n < 0.15 ? y * 24 + 4 * z : atan2(x, v + 0.1) * 15) + 5 * noise(x * 3, y * 3, z * 3, 4)));
  if (v > 0.45) {
    const p = (ax - 0.62) * 0.98 - (v - 0.7) * 0.18, q = (v - 0.7) * 0.98 + (ax - 0.62) * 0.18, e = smax(abs(p) * 0.86 + abs(q + 0.1) * 0.46 - 0.34, -q - 0.3, 0.05);
    melt(smax(e, abs(n - 0.24) - 0.12, 0.1), 0.12, q > 0.3 ? 2 : 0);
    carve(smax(e + 0.11, 0.27 - n, 0.05), 0.03, 3);
  }
  if (n > -0.3) {
    paint(max(v + 0.34, ax - 0.88, 0.02 - n), 1);
    melt(egg(x, v - 0.24, n - 0.2, 0.74, 0.62, 0.42), 0.08, 0);
    // Cheeks, swept out into tufts.
    melt(egg(x, v + 0.3, n - 0.26, 0.84, 0.36, 0.38), 0.05, 1);
    const cheek = tube(ax, v, n, [0.2, -0.2, 0.46, 0.2, 0.52, -0.16, 0.42, 0.21, 0.76, -0.08, 0.3, 0.16, 0.97, 0.06, 0.16, 0.06]);
    melt(cheek - (cheek < 0.08 ? 0.014 * sin((v - 0.45 * ax) * 30) * smooth(0.36, 0.56, ax) : 0), 0.07, 1);
    melt(tube(ax, v, n, [0.4, -0.42, 0.42, 0.18, 0.7, -0.32, 0.3, 0.14, 0.98, -0.14, 0.12, 0.04]), 0.07, 1);
    // Eyes in soft lids.
    const e = disc(ax - 0.42, v - 0.25, 0.25, 0.2);
    melt(hypot(e, n - 0.5) - 0.05, 0.05, 0);
    add(egg(ax - 0.42, v - 0.25, n - 0.49, 0.235, 0.19, 0.15), 4);
    if (material() === 4) paint(disc(ax - 0.4, v - 0.25, 0.065, 0.13), 5);
    // Muzzle: a bridge down to the nose, two round pads, a small chin.
    melt(limb(x, v, n, 0, 0.2, 0.56, 0, -0.12, 0.74, 0.12, 0.12), 0.08, 0);
    melt(egg(ax - 0.16, v + 0.34, n - 0.68, 0.27, 0.21, 0.24), 0.04, 1);
    melt(egg(x, v + 0.52, n - 0.6, 0.22, 0.11, 0.2), 0.03, 1);
    carve(limb(x, v, n, 0, -0.24, 0.94, 0, -0.44, 0.9, 0.018), 0.03, 1);
    add(egg(x, v + 0.18, n - 0.84, 0.145, 0.11, 0.11), 6);
    if (material() === 1) for (const [a, c] of FOX_DOTS) paint(max(disc(ax - a, v - c, 0.032), 0.5 - n), 7);
  }
  return dist();
}, { step: 0.6 });

// --- Atelier Rng: The Laughing Dude ----------------------------------------------------------------------------------
// A smooth block laughing so hard that its eyes are shut: a round nose up high, then nothing but mouth.

model('f4be38ef', 'Atelier Rng', 'The Laughing Dude', 'body mouth throat tongue tooth', { throat: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.2, 1.24, 0.4, 0.2);
  if (b > 0.7) return b - 0.5;
  add(b, 0);
  if (n > -0.1) {
    // Cheeks pushed up over the lip.
    melt(egg(x, v - 0.4, n - 0.34, 0.74, 0.32, 0.26), 0.1, 0);
    const top = 0.07 + 0.34 * x * x, m = smax(v - top, disc(x, v - 0.1, 0.8, 0.76), 0.05);
    melt(hypot(smax(v - top - 0.05, disc(x, v - 0.1, 0.84, 0.8), 0.08), n - 0.4) - 0.09, 0.08, 0);
    carve(max(m, 0.06 - n), 0.04, 1);
    if (m < 0.1) {
      // Inside: folds down the cheeks, a dark throat, the tongue, then the teeth.
      if (material() === 1) { paint(max(disc(x, v - 0.02, 0.32, 0.34), n - 0.26), 2); if (ax > 0.3) swell(0.02 * sin(ax * 36 + 3 * v)); }
      melt(egg(ax - 0.12, v + 0.33, n - 0.2, 0.21, 0.19, 0.2), 0.05, 3);
            const w = v - 0.1, a = atan2(x, -w), i = clamp(floor(a / 0.31), -3, 2) + 0.5, r = hypot(x, w), k = a - i * 0.31;
      add(smax(egg(r * sin(k), r * cos(k) - 0.6, n - 0.35, 0.125, 0.15, 0.13), abs(r * sin(k)) - 0.09, 0.03), 4);
      add(box(every(x, 6, 0.15), v - top + 0.02, n - 0.36, 0.068, 0.1, 0.09, 0.05), 4);
    }
    // Nose, and the eyes squeezed into folds beside it.
    melt(egg(x, v - 0.46, n - 0.62, 0.19, 0.17, 0.24), 0.06, 0);
    melt(egg(ax - 0.17, v - 0.41, n - 0.6, 0.11, 0.1, 0.14), 0.04, 0);
    carve(egg(ax - 0.085, v - 0.34, n - 0.8, 0.055, 0.05, 0.1), 0.02, 0);
    melt(tube(ax, v, n, [0.18, 0.8, 0.48, 0.06, 0.36, 0.86, 0.46, 0.08, 0.66, 0.68, 0.4, 0.06]), 0.06, 0);
    carve(tube(ax, v, n, [0.2, 0.66, 0.6, 0.035, 0.37, 0.73, 0.58, 0.045, 0.68, 0.52, 0.5, 0.035]), 0.05, 0);
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#241c20', tooth: '#f3f0ea' } });

// --- Atelier Rng: Statua Leonis ------------------------------------------------------------------------------------------
// A stone lion with its chin up: a smooth face in a rolled rim of curls, round ears, and a mane that falls to the corners.

model('4b8c6322', 'Atelier Rng', 'Statua Leonis', 'body face ear eye pupil nose chin dot', { face: 'body', ear: 'body', eye: 'face', pupil: 'eye', nose: 'face', chin: 'face', dot: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.93, 0.1, 1.16, 0.16, 0.14);
  if (b > 0.9) return b - 0.65;
  add(b, 0);
  if (n > -0.3) melt(egg(x, v - 0.06, n - 0.06, 0.84, 0.86, 0.42), 0.14, 0);
  // Locks of the mane, running outwards.
  if (dist() < 0.08) {
    const r = hypot(x, v - 0.1), t = n < 0.05 && ax > 0.7 ? y * 15 + 5 * z : atan2(x, v - 0.1) * 11 + 1.6 * sin(r * 5);
    swell(0.045 * (abs(sin(t + 3 * noise(x * 3, y * 3, z * 3, 6))) - 0.6));
  }
  if (v > 0.4) {
    const e = hypot(ax - 0.7, v - 0.8);
    add(smax(e - 0.21, abs(n - 0.2) - 0.1, 0.06), 2);
    add(hypot(e - 0.19, n - 0.3) - 0.055, 2);
  }
  if (n > 0) {
    // The rim of curls, then the face inside it.
    const f = disc(x, v - 0.14, 0.62, 0.74);
    if (v > -0.05) { const rim = hypot(f - 0.06, n - 0.42) - 0.095; melt(rim < 0.08 ? rim - 0.02 * sin(atan2(x, v - 0.14) * 15 + 12 * f + 4 * noise(x * 3, v * 3, 1, 8)) : rim, 0.03, 0); }
    add(egg(x, v - 0.12, n - 0.32, 0.66, 0.76, 0.37), 1);
    // Brow, eyes, and the broad nose between them.
    melt(limb(ax, v, n, 0.14, 0.54, 0.62, 0.46, 0.66, 0.5, 0.09, 0.08), 0.1, 1);
    const p = (ax - 0.35) * 0.97 + (v - 0.41) * 0.24, q = (v - 0.41) * 0.97 - (ax - 0.35) * 0.24;
    melt(hypot(disc(p, q, 0.225, 0.145), n - 0.58) - 0.035, 0.04, 1);
    add(egg(p, q, n - 0.57, 0.215, 0.135, 0.13), 3);
    if (material() === 3) paint(disc(p, q, 0.15, 0.08), 4);
    melt(tube(x, v, n, [0, 0.5, 0.58, 0.13, 0, 0.3, 0.7, 0.15, 0, 0.1, 0.82, 0.18]), 0.08, 1);
    melt(egg(ax - 0.3, v - 0.02, n - 0.5, 0.26, 0.24, 0.2), 0.1, 1);
    // Muzzle: two pads, the mouth turned down round a big chin.
    add(egg(x, v + 0.48, n - 0.56, 0.36, 0.25, 0.26), 6);
    melt(egg(ax - 0.21, v + 0.2, n - 0.7, 0.29, 0.23, 0.26), 0.03, 1);
    carve(limb(x, v, n, 0, 0.0, 0.98, 0, -0.32, 0.94, 0.022), 0.03, 1);
    add(smax(egg(x, v - 0.05, n - 0.86, 0.29, 0.13, 0.17), 0.6 * ax - (v + 0.14), 0.05), 5);
    if (material() === 1 && v < -0.05) paint(max(min(disc(ax - 0.24, v + 0.14, 0.03), disc(ax - 0.33, v + 0.2, 0.03), disc(ax - 0.23, v + 0.25, 0.03)), 0.6 - n), 7);
  }
  return dist();
}, { step: 0.6 });

// --- Atelier Rng: GNDM -----------------------------------------------------------------------------------------------------
// A mobile suit's head laid on a plain key: V-fin, camera on top, a brim over slit eyes, vents down the sides and a colored chin.

const GNDM_EYE = [0.08, 0.0, 0.14, 0.2, 0.5, 0.2, 0.45, -0.02], GNDM_GEM = [0, 0.94, 0.12, 0.94, 0.17, 0.8, 0.13, 0.66, 0, 0.6, -0.13, 0.66, -0.17, 0.8, -0.12, 0.94];
const GNDM_SLOTS = [[-0.02, 0.05], [-0.16, 0.05], [-0.34, 0.07], [-0.57, 0.09]];

model('981acac3', 'Atelier Rng', 'GNDM', 'body base eye gem camera chin vent barrel', { gem: 'body', chin: 'base', eye: 'base', camera: 'base', vent: 'base', barrel: 'vent' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.12, 1.02, 0.06, 0.12);
  if (b > 0.95) return b - 0.85;
  add(b, 1);
  if (n > -0.3) {
    // Helmet: a faceted dome that rises towards the brim.
    const roof = max(n - 0.62 + 0.3 * (v - 0.25) + 0.1 * ax, n * 0.8 + ax * 0.6 - 0.86, n * 0.7 + v * 0.7 - 1.0);
    add(smax(rect(x, v - 0.46, 0.8, 0.5, 0.2), roof * 0.95, 0.03), 0);
    // Side blocks with their vents.
    add(smax(max(ax - 1.0, 0.62 - ax, v - 0.1 + 0.3 * (ax - 0.7), -0.8 - v), n - 0.36 + 0.25 * (ax - 0.8), 0.03), 0);
    for (const [a, h] of GNDM_SLOTS) carve(max(rect(ax - 0.86, v - a, 0.08, h, 0.01), 0.2 - n), 0.01, 6);
    // The hollow under the brim, eyes at the back of it.
    carve(max(ax - 0.62, abs(v - 0.09) - 0.13, 0.36 - n), 0.02, 0);
    add(smax(max(ax - 0.6, abs(v + 0.2) - 0.4), n - 0.4, 0.03), 0);
    add(max(poly(ax, v, GNDM_EYE), n - 0.54), 2);
    add(max(abs(v - 0.3 + 0.06 * ax) - 0.09, ax - 0.7, n - 0.76 + 0.28 * ax - 0.4 * (v - 0.3)), 0);
    // Mask: a ridge down the middle, narrowing to the chin, two notches cut across it.
    add(max(ax - 0.4 - 0.32 * v, v - 0.02, -0.76 - v, n - 0.8 + 0.5 * ax - 0.12 * v), 0);
    add(max(ax * 1.1 + v - 0.2, -v, n - 0.78 + 0.7 * ax), 0);
    for (const a of [-0.14, -0.29]) carve(max(abs(v - a + 0.4 * ax) - 0.04, ax - 0.2, 0.58 - n), 0.01, 0);
    add(max(ax - 0.12, abs(v + 0.6) - 0.2, n - 0.84 + 0.35 * ax + 0.3 * abs(v + 0.52)), 5);
    // Cheek guards stand furthest out.
    add(max(abs(ax - 0.5 - 0.06 * v) - 0.13, v + 0.08 + 0.25 * (ax - 0.4), -0.82 - v + 0.2 * (0.6 - ax), n - 0.72 + 0.9 * max(0, ax - 0.5) + 0.12 * (v + 0.4)), 0);
    // Guns at the temples.
    if (v > 0.2) {
      carve(egg(ax - 0.57, v - 0.56, n - 0.6, 0.13, 0.11, 0.18), 0.02, 0);
      add(ball(ax - 0.57, v - 0.56, n - 0.48, 0.095), 7);
      // Crest: camera housing, gem and the two horns of the fin.
      add(max(ax - 0.27 + 0.35 * (v - 0.85), abs(v - 0.98) - 0.24, n - 0.66 + 0.25 * (v - 0.98), -n), 0);
      add(max(ax - 0.14 + 0.2 * (v - 1.02), abs(v - 1.07) - 0.12, n - 0.68 + 0.25 * (v - 0.98), 0.3 - n), 4);
      add(max(poly(x, v, GNDM_GEM), n - 0.84 + 0.25 * ax), 3);
      add(limb(ax, v, n, 0.16, 0.62, 0.66, 0.8, 1.06, 0.66, 0.12, 0.035), 0);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1b1a1d' } });

// --- Atelier Rng: Ritual Skull ------------------------------------------------------------------------------------------------
// A carved wooden skull on a pitted block: petals fan out round ringed eyes, a mustache of bone rolls up at both ends.

const RITUAL_RIBS = [[0.52, -0.62], [0.6, -0.76], [0.68, -0.9]];

model('674217e6', 'Atelier Rng', 'Ritual Skull', 'body bone petal ring eye tooth jaw cheek bead groove', { bone: 'body', ring: 'petal', eye: 'ring', tooth: 'petal', jaw: 'tooth', cheek: 'bone', bead: 'tooth', groove: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.95, 0.1, 1.12, 0.06, 0.12);
  if (b > 0.95) return b - 0.85;
  add(b, 0);
  // Pits all over the block.
  if (b < 0.1 && ax > 0.6) { const i = (y + z) / 0.24, j = (y - z) / 0.24; carve(hypot((i - round(i)) * 0.17, (j - round(j)) * 0.17, ax - 0.98 + 0.06 * z) - 0.055, 0.02, 9); }
  if (n > -0.4) {
    // Neck, in folds.
    if (v < -0.4) for (const [a, c] of RITUAL_RIBS) add(tube(ax, v, n, [0, c - 0.02, 0.24, 0.08, a, c + 0.02, 0.2, 0.08, a + 0.26, c + 0.24, 0.02, 0.07]), 0);
    // Cranium, cut into petals.
    const s = egg(x, v - 0.36, n - 0.1, 0.92, 0.84, 0.66), e = hypot(ax - 0.4, v - 0.4);
    if (s < 0.1) {
      const a = atan2(v - 0.4, ax - 0.4) / 0.72 + 0.35, i = floor(a), g = min(a - i, i + 1 - a) * e * 0.5, mid = ax - 0.09 - 0.5 * max(0, v - 0.6), top = ax - 0.42 * (v - 0.86);
      const inner = mid < 0 && top > 0, d = min(g * (mid > 0 ? 1 : 9), abs(mid), v > 0.8 ? abs(top) * 0.9 : 9);
      add((s + 0.05 * smooth(0.05, 0.0, d)) * 0.8, d < 0.017 ? 9 : inner ? 1 : top < 0 || (i & 1) ? 2 : 1);
    } else add(s, 1);
    // Jaw behind the teeth.
    add(egg(x, v + 0.36, n - 0.18, 0.56, 0.4, 0.5), 9);
    if (n > 0) {
      add(ball(ax - 0.56, v + 0.42, n - 0.46, 0.2), 7);
      const q = tube(ax, v, n, [0.7, -0.52, 0.42, 0.13, 0.82, -0.36, 0.28, 0.13, 0.86, -0.2, 0.2, 0.1]);
      add(q < 0.08 ? q - 0.02 * sin((v - 0.7 * ax) * 40) : q, 8);
      // Teeth: a shell above, a row of slats below.
      const w = sin(atan2(x, 0.5 - v) * 22 + PI / 2);
      add(smax(egg(x, v + 0.1, n - 0.62, 0.36, 0.3, 0.32), -0.33 - v, 0.05) - 0.014 * w, w < -0.86 ? 9 : 5);
      const u = cos(x * 34);
      add(box(x, v + 0.54, n - 0.48 + 0.3 * x * x, 0.4, 0.17, 0.3, 0.13) - 0.014 * u, u < -0.86 ? 9 : 6);
      // Nose, and the mustache that runs from it out to two scrolls.
      melt(limb(x, v, n, 0, 0.62, 0.66, 0, 0.3, 0.8, 0.09, 0.13), 0.05, 1);
      carve(max(ax - 0.03 - 0.4 * max(0, 0.42 - v), abs(v - 0.29) - 0.13, 0.62 - n), 0.02, 9);
      add(tube(ax, v, n, [0, 0.12, 0.88, 0.05, 0.2, 0.03, 0.82, 0.065, 0.42, -0.1, 0.7, 0.085, 0.66, -0.1, 0.54, 0.095, 0.88, 0.02, 0.36, 0.09]), 1);
      add(coil(ax - 0.88, v + 0.14, n - 0.3 + 0.5 * (ax - 0.88), 0.2, 1.4, 0.065, 0.15), 1);
      // Eyes: a dish in a thick ring.
      add(hypot(e - 0.255, n - 0.7 + 0.3 * (ax - 0.4)) - 0.075, 3);
      carve(max(e - 0.2, 0.6 - n - 0.3 * (ax - 0.4)), 0.02, 4);
      add(max(e - 0.22, n - 0.66 + 0.3 * (ax - 0.4)), 4);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Atelier Rng: Drowned Hand -----------------------------------------------------------------------------------------------------
// A brick box filled with resin. A hand lies in it; four fingertips break the surface, the rest shows through from below.

const HAND_TIPS = [[-0.55, 0.2, 0.075], [-0.35, 0.5, 0.085], [-0.05, 0.57, 0.09], [0.4, 0.06, 0.095]];
const HAND_DEEP = [[-0.55, 0.2, -0.26, -0.14, 0.09], [-0.35, 0.5, -0.12, -0.02, 0.09], [-0.05, 0.57, 0.02, 0, 0.09], [0.28, 0.52, 0.14, -0.02, 0.085]];

model('b4e2a3a', 'Atelier Rng', 'Drowned Hand', 'body mortar resin hand near deep', { mortar: 'body', near: 'hand', deep: 'resin' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), t = 1 - 0.09 * z, side = max(ax, ay) - 0.98 * t;
  begin();
  if (max(side, z - 1.2) > 0.35) return max(side, z - 1.2) * 0.9;
  add(smax(side, max(z - 1.12, -z), 0.04), 0);
  // Square posts at the corners.
  add(smax(max(abs(ax - 0.86 * t), abs(ay - 0.86 * t)) - 0.15, max(z - 1.17, -z), 0.03), 0);
  if (z < 1.02 && max(ax, ay) > 0.8 && min(ax, ay) < 0.76) {
    // Walls: courses of brick; squares with a jar in front, round signs and a tangle of roots on the right.
    const front = ay > ax, u = front ? x * (y > 0 ? -1 : 1) : y * (x > 0 ? 1 : -1), h = z - 0.06, row = floor(h / 0.24), f = h / 0.24 - row, c = u / 0.36 + 0.5 * (row & 1), g = min(min(f, 1 - f) * 0.24, abs(c - round(c)) * 0.36);
    carve(max(0.03 - g, -0.05 - side), 0.015, 1);
    if (front) {
      const a = z > 0.52 ? abs(u) - 0.46 : u, w = z > 0.52 ? z - 0.77 : z - 0.26, p = rect(a, w, 0.24, 0.24, 0.03);
      add(max(p, side - 0.04), 0);
      carve(max(p + 0.075, -0.02 - side), 0.01, 1);
      add(max(disc(a, w + 0.02, 0.085, 0.11), side - 0.04), 0);
    } else {
      const a = every(u, 3, 0.48), p = rect(a, z - 0.3, 0.2, 0.24, 0.1);
      add(max(p, side - 0.05), 0);
      carve(max(abs(p + 0.1) - 0.035, -0.01 - side), 0.01, 1);
      if (z > 0.58) { const q = abs(noise(u * 3.4, z * 4, 1, 3) - 0.5); add(max(q * 0.25 - 0.022, side - 0.04, abs(u) - 0.68), 0); }
    }
  }
  // The pool, a little domed, with small steps cut into its corners.
  if (z > 0.8) {
    const p = max(max(ax, ay) - 0.8, ax + ay - 1.5);
    carve(max(p, 1.0 - z), 0.01, 0);
    add(max(p, z - 1.1), 2);
    if (material() === 2) {
      let d = disc(x + 0.02, y + 0.2, 0.32, 0.28);
      for (const [a, c, e, f, r] of HAND_DEEP) d = smin(d, line(x, y, a, c, e, f, r), 0.06);
      paint(d, 5);
      const k = 0.05 * noise(x * 9, y * 9, 0, 4);
      paint(min(line(x, y, 0.4, 0.06, 0.38, -0.1, 0.075), disc((x - 0.24) * 0.74 + (y + 0.26) * 0.67, (y + 0.26) * 0.74 - (x - 0.24) * 0.67, 0.25, 0.14), line(x, y, -0.35, -0.12, -0.2, -0.4, 0.075)) + k, 4);
    }
    for (const [a, c, r] of HAND_TIPS) add(egg(x - a, y - c, z - 1.1, r, r * 1.25, 0.13), 3);
  }
  return dist();
}, { step: 0.7 });

// --- Atelier Rng: Drowned Face ------------------------------------------------------------------------------------
// A small stone chapel with straight walls: a barred door in front, three windows on either side. The roof is a pool of resin
// in a thin frame, and a face with closed eyes lies in it, sunk up to the cheeks.

const DROWNED_TOP = 1.16, DROWNED_POOL = 1.0;

/** The casket both drowned caps share. front and side carve the walls: they get the place along the wall and the height. */
const drownedBox = (x, y, z, front, side) => {
  const ax = abs(x), ay = abs(y), w = 0.955 + 0.01 * sin(z * 19);
  add(smax(rect(x, y, w, w, 0.05), max(z - DROWNED_TOP, -z), 0.04), 0);
  if (dist() < 0.05 && z < DROWNED_TOP - 0.09 && min(ax, ay) < 0.84) { if (ay > ax) front(x, z); else side(y, z); }
  add(box(ax - 0.9, ay - 0.9, z - 0.585, 0.08, 0.08, 0.585, 0.03), 0);
  add(box(ax - 0.875, ay - 0.875, z - DROWNED_TOP, 0.115, 0.115, 0.035, 0.03), 0);
  const win = max(rect(x, y, 0.86, 0.86, 0.03), min(ax, ay) - 0.76);
  carve(max(win, DROWNED_POOL - z), 0.02);
  if (win < 0.02 && z < DROWNED_TOP - 0.05 && z > DROWNED_POOL - 0.1) paint(-1, 1);
};

/** What lies deep in the resin takes on its color. */
const drownedFade = (x, y, h) => {
  if (material() !== 2) return;
  const q = h + 0.07 * (noise(x * 11, y * 11, 1, 4) - 0.5);
  if (q < 0.05) paint(-1, 1); else if (q < 0.15) paint(-1, 3);
};

const drownedDoor = (u, z) => {
  const au = abs(u), arch = z > 0.4 ? hypot(au + 0.22, z - 0.4) - 0.58 : au - 0.36;
  if (arch < 0) { swell(-0.06); const p = u / 0.13; if (abs(p - round(p)) > 0.4 && z < 0.8) paint(-1, 4); }
  else if (arch < 0.1) swell(0.055);
  else { const r = z / 0.29, f = u / 0.44 + (floor(r) & 1) * 0.5; if (abs(r - round(r)) < 0.08 || abs(f - round(f)) < 0.05) swell(-0.035); }
};

const drownedPanes = (u, z) => {
  const k = every(u, 3, 0.58), ak = abs(k);
  if (ak > 0.245) { swell(0.035); return; }
  const d = min(rect(ak - 0.105, z - 0.24, 0.08, 0.14, 0.02), rect(ak - 0.105, z - 0.57, 0.08, 0.14, 0.02), hypot(ak - 0.11, z - 0.83) - 0.06, hypot(k, z - 0.93) - 0.05);
  if (d < 0) swell(-0.035);
  if (d < 0.012) paint(-1, 4);
};

model('293813d2', 'Atelier Rng', 'Drowned Face', 'body pool face deep window', { deep: 'pool' }, (x, y, z) => {
  const ax = abs(x), h = z - DROWNED_POOL;
  begin();
  drownedBox(x, y, z, drownedDoor, drownedPanes);
  if (h > -0.1 && ax < 0.8) {
    // Long and narrow: a high bald forehead, a broad nose, full lips, a small chin.
    const jaw = 1 - 0.32 * smooth(0, -0.75, y);
    melt(egg(x / jaw, y - 0.04, h + 0.12, 0.52, 0.8, 0.34) * 0.8, 0.02, 2);
    melt(egg(x, y - 0.45, h - 0.02, 0.4, 0.34, 0.24), 0.08, 2);
    melt(egg(ax - 0.27, y + 0.1, h - 0.06, 0.15, 0.2, 0.15), 0.08, 2);
    melt(limb(ax, y, h, 0.07, 0.26, 0.27, 0.36, 0.3, 0.15, 0.05, 0.04), 0.07, 2);
    carve(egg(ax - 0.22, y - 0.15, h - 0.3, 0.17, 0.1, 0.21), 0.05, 2);
    if (disc(ax - 0.22, y - 0.15, 0.15, 0.075) < 0) paint(-1, 3);
    melt(egg(ax - 0.21, y - 0.125, h - 0.08, 0.12, 0.045, 0.06), 0.02, 2);
    melt(limb(x, y, h, 0, 0.26, 0.24, 0, -0.1, 0.37, 0.05, 0.085), 0.06, 2);
    melt(egg(ax - 0.09, y + 0.13, h - 0.27, 0.07, 0.06, 0.07), 0.02, 2);
    melt(egg(x, y + 0.42, h - 0.12, 0.26, 0.16, 0.14), 0.06, 2);
    melt(limb(ax, y, h, 0, -0.35, 0.27, 0.17, -0.4, 0.2, 0.05, 0.03), 0.02, 2);
    melt(limb(ax, y, h, 0, -0.49, 0.26, 0.13, -0.47, 0.2, 0.06, 0.03), 0.02, 2);
    carve(limb(ax, y, h, 0, -0.42, 0.31, 0.2, -0.44, 0.23, 0.026, 0.02), 0.01, 3);
    melt(egg(x, y + 0.66, h - 0.1, 0.17, 0.12, 0.16), 0.05, 2);
    if (material() === 2) {
      const q = disc(x / jaw, y - 0.02, 0.5, 0.8) + 0.08 * (noise(x * 9, y * 9, 1, 4) - 0.5);
      if (q > -0.02) paint(-1, 1); else if (q > -0.095 || (y < -0.5 && y > -0.56 && ax < 0.2)) paint(-1, 3);
    }
  }
  return dist();
}, { step: 0.65, defaults: { window: '#2a2018' } });

// --- Atelier Rng: Drowned Skull -----------------------------------------------------------------------------------
// The second chapel: panels of carved scrolls in front, two tall church windows on either side, and a skull without a jaw in the pool.

const drownedScroll = (u, z) => {
  const k = every(u, 3, 0.56);
  if (abs(k) > 0.215) { swell(0.035); return; }
  const w = z < 0.55 ? z - 0.32 : z - 0.78, q = hypot(k, w), a = atan2(w, k);
  if (q > 0.19 || (q > 0.05 && q < 0.13 + 0.04 * cos(a * 4))) swell(-0.05);
};

const drownedLancet = (u, z) => {
  const k = every(u, 2, 0.84), ak = abs(k);
  if (ak > 0.36) { if (abs(ak - 0.4) > 0.02) swell(0.04); return; }
  const arch = z > 0.56 ? hypot(ak + 0.12, z - 0.56) - 0.42 : ak - 0.3;
  if (arch > 0) { if (arch < 0.06) swell(0.03); return; }
  const d = min(rect(ak - 0.14, z - 0.34, 0.1, 0.24, 0.05), hypot(ak - 0.07, z - 0.68) - 0.06, hypot(k, z - 0.78) - 0.06);
  if (d < 0) swell(-0.035);
  if (d < 0.012) paint(-1, 4);
};

const DROWNED_NOSE = [0, -0.1, 0.055, -0.16, 0.1, -0.29, 0.05, -0.31, 0, -0.27];

model('f026d508', 'Atelier Rng', 'Drowned Skull', 'body pool face deep window', { deep: 'pool' }, (x, y, z) => {
  const ax = abs(x), h = z - DROWNED_POOL;
  begin();
  drownedBox(x, y, z, drownedScroll, drownedLancet);
  if (h > -0.1 && ax < 0.8) {
    melt(egg(x, y - 0.34, h + 0.06, 0.53, 0.46, 0.36), 0.02, 2);
    melt(tube(ax, y, h, [0.5, 0.12, 0.06, 0.06, 0.52, -0.06, 0.06, 0.055, 0.44, -0.2, 0.1, 0.06, 0.22, -0.26, 0.2, 0.07]), 0.05, 2);
    melt(box(x, y + 0.32, h - 0.09, 0.2, 0.28, 0.19, 0.1), 0.07, 2);
    carve(egg(ax - 0.26, y - 0.02, h - 0.27, 0.165, 0.135, 0.25), 0.03, 1);
    melt(tube(ax, y, h, [0, 0.13, 0.31, 0.055, 0.26, 0.2, 0.28, 0.065, 0.5, 0.12, 0.12, 0.055]), 0.05, 2);
    melt(limb(x, y, h, 0, 0.14, 0.3, 0, -0.02, 0.33, 0.06, 0.05), 0.04, 2);
    carve(max(poly(ax, y, DROWNED_NOSE), 0.08 - h), 0.02, 1);
    // A short row of teeth.
    add(box(every(x, 6, 0.075), y + 0.57 - 0.6 * x * x, h - 0.2 + 1.2 * x * x, 0.031, 0.075, 0.07, 0.025), 2);
    drownedFade(x, y, h);
  }
  return dist();
}, { step: 0.65, defaults: { window: '#2a1c14' } });

// --- Atelier Rng: Spirowl -----------------------------------------------------------------------------------------
// An owl's head as a block: a heavy brow that dips to a hooked beak, fans of feathers under half-closed eyes, curls along the bottom.
// Two lumps of cut crystal grow out of its crown, with a small crest between them.

/** A crystal: a ball with its sides cut flat. */
const spirowlGem = (a, b, c, r) => { const p = abs(a), q = abs(b), s = abs(c); return max(max(p, q, s) - r * 0.94, (p + q + s) * 0.577 - r * 0.98, (p + q) * 0.707 - r, (q + s) * 0.707 - r * 0.98); };

/** Rolled-up feathers, drawn as a spiral ridge. */
const spirowlCurl = (u, w, r) => { const q = hypot(u, w); return q < r ? sin(q * 40 - atan2(w, u)) * smooth(r, r * 0.75, q) : 0; };

const SPIROWL_BROW = [0, 0.06, 0.62, 0.075, 0.18, 0.2, 0.66, 0.08, 0.42, 0.4, 0.64, 0.085, 0.7, 0.46, 0.54, 0.09, 0.95, 0.28, 0.38, 0.08];
const SPIROWL_HOOD = [0.95, 0.0, 1.05, 0.08, 0.96, 0.34, 1.18, 0.09, 0.86, 0.8, 1.22, 0.09, 0.4, 0.94, 1.2, 0.08];
const SPIROWL_BEAK = [0, 0.1, 0.6, 0.09, 0, -0.1, 0.74, 0.12, 0, -0.32, 0.74, 0.08, 0, -0.45, 0.64, 0.035];

model('fbd6a430', 'Atelier Rng', 'Spirowl', 'body gem eye pupil disc beak crest scale wash', { eye: 'body', pupil: 'eye', disc: 'body', beak: 'body', crest: 'body', scale: 'body', wash: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.06, 1.2, 0.4, 0.08), 0);
  if (dist() > 0.9) return dist() - 0.75;
  if (dist() < 0.06) {
    if (n < 0.33) {
      // Scales on the upper half of the sides, curls on the lower.
      const u = ax > abs(y) ? y : x;
      if (z > 0.46) { const f = scales(u, z, 0.27, 0.2); swell(0.07 * (f - 0.5)); paint(-1, f < 0.35 ? 8 : 7); }
      else swell(0.028 * (spirowlCurl(every(u, 4, 0.44), z - 0.24, 0.23)));
    } else if (v < -0.3) {
      // Below the beak: feathers parting to both sides, a big curl in either corner.
      const c = spirowlCurl(ax - 0.7, v + 0.7, 0.27), f = c || sin((v + 0.6 * ax) * 27);
      swell(c ? 0.03 * c : 0.022 * f);
      if (f < -0.45) paint(-1, 8);
    }
  }
  if (n > 0.1 && v < 0.6) {
    // Fans of stiff feathers round the lower half of the eyes.
    const p = ax - 0.46, q = v - 0.09, r = hypot(p, q), a = atan2(q, p), t = a * 2.4;
    const fan = smax(egg(ax - 0.49, v + 0.08, n - 0.38, 0.47, 0.47, 0.19), ax - 0.97, 0.05);
    if (fan < 0.2) { const rib = fan < 0.07 && r > 0.2 && abs(t - round(t)) < 0.14; melt(fan + (rib ? 0.03 : 0), 0.02, 4); if (material() === 4 && (rib || disc(p, q, 0.33, 0.25) < 0)) paint(-1, 8); }
    // Eyes, with a lid all round and the brow on top.
    melt(hypot(disc(p, q, 0.27, 0.19), n - 0.55) - 0.04, 0.03, 0);
    add(egg(p, q, n - 0.54, 0.25, 0.175, 0.11), 2);
    if (material() === 2 && hypot(p + 0.05, q - 0.02) < 0.1) { paint(-1, 3); swell(0.012); }
    melt(limb(ax, v, n, 0.18, 0.14, 0.66, 0.68, 0.34, 0.6, 0.05, 0.05), 0.02, 0);
    add(tube(x, v, n, SPIROWL_BEAK), 5);
    carve(egg(ax - 0.07, v + 0.1, n - 0.85, 0.03, 0.06, 0.05), 0.01, 5);
  }
  melt(min(tube(ax, v, n, SPIROWL_BROW), tube(ax, y, z, SPIROWL_HOOD)), 0.03, 0);
  if (z > 0.9) {
    // Crystals, joined in a V behind the brow. The left one is a little smaller.
    const k = x < 0 ? 0.35 : 0.39, a = ax - 0.52, b = y - 0.46, c = z - 1.36;
    add(spirowlGem(a * 0.82 + b * 0.57, (b * 0.82 - a * 0.57) * 0.88 + c * 0.47, c * 0.88 - (b * 0.82 - a * 0.57) * 0.47, k), 1);
    melt(limb(ax, y, z, 0.44, 0.24, 1.26, 0, -0.02, 1.08, 0.2, 0.22), 0.06, 1);
    // Crest: a ribbed half round over a drop.
    const w = v - 0.86, m = n - 0.38;
    add(smax(max(hypot(x, w) - 0.27, -w - 0.03), abs(m) - 0.11, 0.05) - 0.014 * sin(atan2(w, x) * 13), 6);
    add(max(egg(x, w + 0.03, m - 0.06, 0.2, 0.2, 0.13), w - 0.0), 6);
  }
  return dist();
}, { step: 0.6 });

// --- Bro Caps: Grumpkin -------------------------------------------------------------------------------------------
// A pumpkin that has seen better days: lumps for a brow, one baggy eye and one pinched one, a hollow nose
// and a grin from side to side, full of long crooked teeth. Folds run down the sides to a square foot.

const GRUMPKIN_LEAN = 0.62, GRUMPKIN_C = cos(GRUMPKIN_LEAN), GRUMPKIN_S = sin(GRUMPKIN_LEAN);
const GRUMPKIN_NOSE = [0.06, 0.17, 0.15, 0.13, 0.3, -0.08, 0.2, -0.14, 0.07, -0.05], GRUMPKIN_SLIT = [-0.02, 0.15, -0.03, -0.04, -0.13, -0.17, -0.18, -0.12, -0.1, 0.04];
const grumpkinTop = (x) => -0.36 + 0.4 * x * x - 0.04 * x, grumpkinLow = (x) => -0.76 + 0.92 * x * x - 0.06 * x;

model('b3b98558', 'Bro Caps', 'Grumpkin', 'body stem bag ball tooth gum lip nose', { stem: 'body', bag: 'body', ball: 'bag', tooth: 'body', gum: 'tooth', lip: 'body', nose: 'body' }, (x, y, z) => {
  const Z = z - 0.7, v = y * GRUMPKIN_C + Z * GRUMPKIN_S, n = Z * GRUMPKIN_C - y * GRUMPKIN_S, ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.8, 0.3, 0, 1.36), n - 0.46, 0.4), 0);
  if (dist() > 0.9) return dist() - 0.75;
  if (n > -0.3) melt(egg(x, v - 0.02, n - 0.02, 0.88, 0.92, 0.52), 0.2, 0);
  if (dist() < 0.06 && n < 0.34) {
    // Folds, running down and a little outwards.
    const u = ax > abs(y) ? y : x + 4;
    swell(0.026 * sin(u * 11 + 4 * noise(u * 2, z * 1.6, 3, 2) + z * 2.2) * smooth(0.34, 0.1, n) * smooth(0, 0.35, z));
  }
  // Stem: ribbed, flared at the root, bent to the left.
  if (z > 1.0 && y > -0.1) {
    const d = tube(x, y, z, [-0.14, 0.5, 1.2, 0.33, -0.18, 0.62, 1.36, 0.22, -0.23, 0.74, 1.5, 0.18, -0.29, 0.82, 1.6, 0.175]);
    melt(d + (d < 0.08 ? 0.03 * sin(atan2(y - 0.64, x + 0.18) * 7) * smooth(1.6, 1.4, z) : 0), 0.05, 1);
  }
  if (n > 0.1) {
    // Brow: a heavy lump over the nose, a long one over the left eye, small ones to the right.
    melt(egg(x + 0.08, v - 0.5, n - 0.5, 0.25, 0.18, 0.13), 0.04, 0);
    melt(limb(x, v, n, -0.18, 0.42, 0.56, -0.62, 0.4, 0.42, 0.11, 0.09), 0.04, 0);
    melt(egg(x - 0.26, v - 0.55, n - 0.48, 0.14, 0.17, 0.11), 0.03, 0);
    melt(egg(ax - 0.45, v + 0.02, n - 0.4, 0.24, 0.18, 0.16), 0.08, 0);
    melt(limb(x, v, n, 0.02, 0.36, 0.56, 0.04, 0.06, 0.62, 0.08, 0.1), 0.08, 0);
    // Left eye: a wide pouch in folds. Right eye: narrow, pinched up at the corner.
    const p = x + 0.44, q = v - 0.2, e = disc(p, q + 0.12 * p, 0.35, 0.21), f = x - 0.47, g = v - 0.27 + 0.25 * f, i = disc(f, g, 0.22, 0.17);
    carve(max(min(e, i), 0.34 - n), 0.04, 2);
    if (min(e, i) < 0.02) {
      add(egg(p, q + 0.03, n - 0.36, 0.35, 0.21, 0.14) - 0.022 * sin(hypot(p - 0.1, (q - 0.03) * 1.4) * 40), 2);
      add(egg(f, g + 0.02, n - 0.36, 0.22, 0.17, 0.12) - 0.02 * sin(hypot(f + 0.05, g - 0.02) * 42), 2);
      add(ball(p - 0.1, q - 0.0, n - 0.42, 0.115), 3);
      add(ball(f + 0.05, g + 0.0, n - 0.45, 0.095), 3);
    }
    melt(limb(x, v, n, -0.2, 0.33, 0.57, -0.72, 0.3, 0.36, 0.06, 0.06), 0.03, 0);
    melt(limb(x, v, n, 0.18, 0.37, 0.58, 0.66, 0.37, 0.38, 0.085, 0.06), 0.03, 0);
    // Nose: two torn holes either side of a ridge.
    carve(max(min(poly(x, v, GRUMPKIN_NOSE), poly(x, v, GRUMPKIN_SLIT)), 0.42 - n), 0.03, 7);
  }
  if (n > -0.1 && v < 0.35) {
    // Mouth.
    const t = grumpkinTop(x), l = grumpkinLow(x), s = max(t - v > 0 ? 0 : v - t, l - v, ax - 0.84), m = max(v - t, l - v) * 0.8;
    const face = 0.44 - 0.42 * x * x - 0.1 * (v + 0.4) * (v + 0.4);
    if (s < 0.25) {
      melt(hypot(max(ax - 0.76, 0), v - l + 0.05, n - face + 0.02) * 0.8 - 0.105, 0.05, 6);
      melt(hypot(max(ax - 0.76, 0), v - t - 0.05, n - face) * 0.85 - 0.06, 0.05, 0);
      carve(max(m, ax - 0.86, face - 0.2 - n), 0.03, 5);
      const k = round(x / 0.235);
      for (let j = k - 1; j <= k + 1; j++) {
        if (abs(j) > 3) continue;
        const a = j * 0.235, h = noise(j * 3.7, 1.3, 2, 6), w = noise(j * 5.1, 4.1, 7, 3), lean = 0.2 * (h - 0.5) - 0.03 * j, up = grumpkinTop(a), dn = grumpkinLow(a), gap = up - dn, fz = 0.42 - 0.42 * a * a;
        add(limb(x, v, n, a, up + 0.02, fz - 0.03, a + lean, dn + gap * (0.1 + 0.34 * w), fz + 0.03, 0.118, 0.05) * 0.9, 4);
        const b = a + 0.118, bu = grumpkinTop(b), bd = grumpkinLow(b);
        if (abs(b) < 0.78) add(limb(x, v, n, b, bd - 0.01, fz - 0.04, b - lean, bd + (bu - bd) * (0.45 + 0.3 * h), fz, 0.105, 0.04) * 0.9, 4);
      }
    }
    // The grin ends in a fold on either cheek.
    melt(limb(ax, v, n, 0.78, -0.14, 0.24, 0.8, 0.06, 0.2, 0.07, 0.05), 0.05, 0);
  }
  return dist();
}, { step: 0.5 });

// --- Bro Caps: Cryptbot -------------------------------------------------------------------------------------------
// A robot wrapped up like a mummy: strips of cloth over its head and mouth, a flat face with slanted eyes between them,
// one square eyebrow and one pointed one, loose plates at the corners and round ear pads.

const CRYPT_HOOD = [-1.1, 0.5, -0.86, 0.44, -0.5, 0.52, -0.05, 0.62, 0.34, 0.6, 0.72, 0.56, 1.1, 0.5, 1.1, 1.4, -1.1, 1.4];
const CRYPT_MASK = [-1.1, -0.3, -0.72, -0.34, -0.4, -0.26, -0.1, -0.3, 0.2, -0.24, 0.5, -0.3, 0.8, -0.22, 1.1, -0.26, 1.1, -1.5, -1.1, -1.5];
const CRYPT_BLOCK = [-0.88, 0.47, -0.13, 0.36, -0.14, 0.11, -0.86, 0.17], CRYPT_BLADE = [0.05, 0.32, 0.7, 0.66, 0.79, 0.5, 0.2, 0.06];
const CRYPT_EYE_L = [-0.76, 0.18, -0.19, 0.1, -0.22, -0.13, -0.66, -0.11], CRYPT_EYE_R = [0.17, 0.04, 0.68, 0.36, 0.66, 0.02, 0.24, -0.13];
const CRYPT_NOSE = [-0.07, -0.08, 0.07, -0.08, 0.1, -0.27, -0.09, -0.27], CRYPT_CORNER = [0.5, -0.32, 0.8, -0.2, 0.96, -0.34, 0.92, -0.72, 0.62, -0.76, 0.48, -0.58];
const CRYPT_CHIP = [-0.76, -0.12, -0.52, -0.14, -0.5, -0.34, -0.78, -0.34];

/** Strips of cloth: broad steps that run across at a slant, with pits and creases. */
const cryptWrap = (u, w, tilt, seed) => { const k = w * 3.4 + tilt * u + 1.1 * noise(u * 1.6, w * 1.6, 3, seed), f = k - floor(k); return 0.06 * f - 0.05 * smooth(0.8, 1, f) - 0.035 * smooth(0.7, 0.85, noise(u * 8, w * 8, 5, seed)); };

model('f3caeace', 'Bro Caps', 'Cryptbot', 'body face brow eye nose ear corner chip', { nose: 'eye', corner: 'brow', chip: 'corner' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.06, 1.24, 0.36, 0.08), 0);
  if (dist() > 0.7) return dist() - 0.55;
  if (n > 0.0) {
    // Cloth first, thick over the crown and over the mouth, a thin strip down either side of the face.
    const hood = poly(x, v, CRYPT_HOOD), mask = poly(x, v, CRYPT_MASK), edge = max(ax - 0.9 + 0.1 * v, abs(v) - 0.95);
    melt(smax(max(hood, edge), n - 0.56 + 0.1 * x * x, 0.1), 0.02, 0);
    melt(smax(max(mask, edge), n - 0.54 + 0.12 * x * x + 0.3 * max(0, -v - 0.7), 0.1), 0.02, 0);
    melt(smax(max(0.78 - ax, edge), n - 0.45, 0.06), 0.02, 0);
  }
  if (dist() < 0.06) {
    if (n > 0.38) swell(cryptWrap(x, v, v > 0 ? 1.3 : -1.6 * sign(x + 0.2), v > 0 ? 3 : 8));
    else { const u = ax > abs(y) ? y : x; swell(cryptWrap(u, z, ax > abs(y) ? 0.8 : 1.7 * sign(x + 0.2), 5)); }
  }
  if (n > 0.1 && ax < 1) {
    // The face: a flat plate, stepped in below the eyes.
    const plate = max(ax - 0.8, abs(v - 0.1) - 0.5);
    if (plate < 0.1) {
      add(smax(plate, n - 0.41, 0.03), 1);
      melt(smax(max(abs(x) - 0.2 - 0.25 * max(0, 0.1 - v), abs(v - 0.02) - 0.4), n - 0.46, 0.05), 0.04, 1);
      const e = min(poly(x, v, CRYPT_EYE_L), poly(x, v, CRYPT_EYE_R));
      if (e < 0.05) { carve(max(e, 0.36 - n), 0.02, 1); if (e < -0.02) add(max(e + 0.02, abs(n - 0.37) - 0.05), 3); }
      const o = poly(x, v, CRYPT_NOSE);
      if (o < 0) { carve(max(o, 0.4 - n), 0.01, 4); }
    }
    add(smax(poly(x, v, CRYPT_BLOCK), abs(n - 0.42) - 0.17, 0.05), 2);
    add(smax(poly(x, v, CRYPT_BLADE), abs(n - 0.42) - 0.17 + 0.06 * abs(v - 0.3), 0.05), 2);
    add(smax(poly(x, v, CRYPT_CORNER), abs(n - 0.4) - 0.2 + 0.3 * max(0, x - 0.72), 0.05), 6);
    add(smax(poly(x, v, CRYPT_CHIP), abs(n - 0.42) - 0.1, 0.03), 7);
    add(smax(max(abs(x - 0.72) - 0.1, abs(v + 0.1) - 0.13), abs(n - 0.42) - 0.09, 0.03), 0);
  }
  // Plate at the back left corner; ear pads with a strap that runs up and back.
  add(box((x + 0.74) * 0.9 + (y - 0.4) * 0.43, (y - 0.4) * 0.9 - (x + 0.74) * 0.43, z - 1.12, 0.14, 0.2, 0.16, 0.05), 6);
  if (ax > 0.7) {
    const w = ax - 1.02 + 0.12 * z, r = hypot(y + 0.2, z - 0.52);
    add(smax(r - 0.36, abs(w - 0.02) - 0.1, 0.05), 5);
    if (r < 0.2 && material() === 5) swell(-0.02);
    add(smax(max(abs((z - 0.62) * 0.8 - (y - 0.2) * 0.35) - 0.14, abs(y - 0.24) - 0.44), abs(w) - 0.06, 0.03), 5);
  }
  return dist();
}, { step: 0.6 });

// --- Bro Caps: Reaper V3 ------------------------------------------------------------------------------------------
// The cowl from above: a square foot twisting up into a thick round rim. In it lies a skull with painted sockets and
// flaring cheekbones, its jaw knocked loose and hanging a little to one side.

const REAPER3_NOSE = [0, -0.02, 0.05, -0.06, 0.1, -0.18, 0.05, -0.2, 0, -0.16];
const REAPER3_CHEEK = [0.56, 0.24, -0.04, 0.09, 0.65, 0.06, 0.02, 0.09, 0.58, -0.11, 0.05, 0.08, 0.34, -0.16, 0.12, 0.07];
const REAPER3_JAW = [-0.52, -0.32, -0.04, 0.045, -0.47, -0.54, 0.0, 0.1, -0.24, -0.74, 0.06, 0.13, 0.14, -0.74, 0.06, 0.13, 0.42, -0.52, 0.0, 0.12, 0.5, -0.18, -0.06, 0.065];

model('59e4721f', 'Bro Caps', 'Reaper V3', 'body rim hollow skull eye nose jaw', { rim: 'body', hollow: 'body', skull: 'body', eye: 'hollow', nose: 'skull', jaw: 'skull' }, (x, y, z) => {
  const Z = z - 0.9, v = y * 0.966 + Z * 0.259, n = Z * 0.966 - y * 0.259;
  begin();
  // Foot: a square pulled in to a circle, its corners folding up into the rim.
  const w = 1.0 - 0.03 * z, q0 = hypot(x, y), a0 = atan2(y, x) + PI / 4 - 0.45 * z, k0 = a0 - (PI / 2) * round(a0 / (PI / 2));
  add(smax(smax(rect(x, y, w, w, 0.12), (q0 - 1.4 + 0.3 * z - 0.08 * smooth(0.3, 0, abs(k0)) * smooth(0, 0.3, z)) * 0.85, 0.08), max(n - 0.02, -z), 0.1), 0);
  if (dist() > 0.5) return dist() - 0.4;
  if (n > -0.5) {
    const o = hypot(x, v) - 0.83;
    melt(smax(abs(o - 0.06) - 0.11, abs(n + 0.05) - 0.17, 0.13), 0.08, 1);
    carve(max(o, -0.26 - n), 0.05, 2);
    if (o < 0.05) {
      const p = x + 0.05, q = v - 0.02, ap = abs(p);
      add(egg(p, q - 0.29, n + 0.24, 0.6, 0.5, 0.42), 3);
      melt(tube(ap, q, n, REAPER3_CHEEK), 0.06, 3);
      melt(box(p, q + 0.2, n - 0.06, 0.21, 0.2, 0.2, 0.09), 0.05, 3);
      // Brow: two thick lids that meet low over the nose.
      melt(tube(ap, q, n, [0.02, 0.14, 0.2, 0.07, 0.3, 0.28, 0.18, 0.08, 0.58, 0.28, 0.02, 0.08]), 0.08, 3);
      const a = ap - 0.33, b = q - 0.06 - 0.26 * a, e = disc(a, b, 0.2, 0.135);
      carve(max(e, 0.0 - n), 0.04, 4);
      melt(limb(p, q, n, 0, 0.12, 0.23, 0, -0.02, 0.25, 0.06, 0.05), 0.04, 3);
      carve(max(poly(ap, q, REAPER3_NOSE), 0.13 - n), 0.02, 5);
      // Upper teeth, big and uneven.
      const s = every(p, 5, 0.105);
      add(box(s, q + 0.37 + 0.02 * sin(p * 30) - 0.4 * p * p, n - 0.2 + 1.1 * p * p, 0.045, 0.08, 0.06, 0.03), 3);
      // The jaw, a wide angular bow, with a low row of teeth.
      const g = p - 0.03 + 0.06 * q, i = q + 0.02;
      add(tube(g, i, n, REAPER3_JAW), 6);
      melt(box(g + 0.05, i + 0.76, n - 0.05, 0.25, 0.12, 0.12, 0.06), 0.06, 6);
      add(box(every(g + 0.04, 5, 0.1), i + 0.6, n - 0.13 + 0.8 * g * g, 0.043, 0.065, 0.06, 0.03), 6);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Bro Caps: Bro Caps x KWK: ScrapBot ---------------------------------------------------------------------------
// A battered robot's head cut into a tall key: a heavy brow with a plate on it, a slit for one eye, and the other shot away,
// so that the lens and a spring lie bare. Round ear pads on a strap that runs behind the head.

const SCRAP_BROW = [-0.76, 0.12, -0.12, 0.27, -0.02, 0.27, 0.06, 0.2, 0.2, 0.42, 0.34, 0.4, 0.5, 0.52, 0.62, 0.42, 0.78, 0.56, 0.78, 1.2, -0.86, 1.2];
const SCRAP_JAW = [-1.2, -0.62, -0.62, -0.62, -0.52, -0.3, 0.86, -0.2, 1.2, -0.22, 1.2, -2, -1.2, -2];
const SCRAP_HOLE = [0.1, 0.2, 0.2, 0.44, 0.34, 0.4, 0.5, 0.54, 0.62, 0.42, 0.8, 0.56, 0.84, 0.08, 0.66, 0.02, 0.56, -0.08, 0.42, 0.02, 0.28, -0.04];

model('282c8484', 'Bro Caps', 'Bro Caps x KWK - ScrapBot', 'body face plate chin slot lens hole steel ear band', { face: 'body', plate: 'body', chin: 'plate', ear: 'plate', band: 'ear' }, (x, y, z) => {
  const Z = z - 0.95, v = y * 0.94 + Z * 0.342, n = Z * 0.94 - y * 0.342, ax = abs(x);
  begin();
  const key = cap(x, y, z, 0.76, 0.02, 0, 1.6);
  if (key > 0.5) return key - 0.3;
  add(smax(key, n - 0.12, 0.02), 0);
  if (n > 0.02 && v > -0.4) paint(max(ax - 0.76, abs(v) - 0.38), 1);
  if (n > -0.3) {
    // Jaw and brow stand clear of the face between them; the brow is bevelled.
    const brow = poly(x, v, SCRAP_BROW), jaw = poly(x, v, SCRAP_JAW);
    add(smax(max(key, jaw), n - 0.27, 0.03), 0);
    add(smax(max(key - 0.02, brow), max(n - 0.4, (n - 0.4) * 0.8 + (0.36 - v + 0.15 * x) * 0.6), 0.03), 0);
    if (brow < 0.02) carve(max(abs(x - 0.02) - 0.022, 0.34 - n, v - 0.66), 0.01, 0);
    // Blown-out eye: a ragged hole with the lens in it, a spring beside it.
    const hole = poly(x, v, SCRAP_HOLE);
    if (hole < 0.2 && x > 0) {
      carve(max(hole, -0.04 - n), 0.02, 6);
      add(egg(x - 0.4, v - 0.2, n - 0.12, 0.2, 0.2, 0.18), 5);
      add(limb(x, v, n, 0.68, 0.02, 0.16, 0.66, 0.46, 0.2, 0.075) - 0.02 * sin(v * 75), 7);
      add(limb(x, v, n, 0.58, 0.44, 0.16, 0.8, 0.46, 0.14, 0.07), 7);
    }
    // Slit eye, the stub of a nose.
    const slit = rect(x + 0.36, v - 0.05 + 0.03 * x, 0.25, 0.07, 0.03);
    carve(max(slit, 0.0 - n), 0.02, 6);
    add(smax(slit + 0.015, abs(n - 0.03) - 0.05, 0.03), 4);
    add(smax(max(abs(x - 0.09 + 0.25 * v) - 0.08, abs(v - 0.1) - 0.17), n - 0.26 - 0.3 * v, 0.03), 1);
    // Plate on the brow, another over the edge of the chin, rivets and a bolt in its hole.
    add(smax(max(abs(x + 0.02) - 0.22, abs(v - 0.8) - 0.22), n - 0.47, 0.05), 2);
    add(box(x - 0.2, v + 0.74, n - 0.16, 0.17, 0.2, 0.15, 0.04), 3);
    add(min(egg(x - 0.4, v - 0.82, n - 0.41, 0.08, 0.08, 0.05), egg(x - 0.6, v - 0.8, n - 0.41, 0.075, 0.075, 0.05), egg(x + 0.32, v - 0.38, n - 0.38, 0.075, 0.07, 0.06), egg(x - 0.27, v + 0.7, n - 0.31, 0.06, 0.05, 0.04)), 7);
    const bolt = hypot(x - 0.6, v + 0.42);
    carve(max(bolt - 0.115, 0.14 - n), 0.02, 0);
    add(max(bolt - 0.07, abs(n - 0.17) - 0.03), 7);
    if (abs(rect(x + 0.3, v + 0.5, 0.2, 0.06)) < 0.014 && n > 0.2) swell(-0.02);
  }
  // Ear pads and their strap.
  const s = ax - 1.0 + 0.155 * z;
  if (s > -0.3) {
    const r = hypot(y + 0.05, z - 0.56);
    add(smax(r - 0.38, abs(s) - 0.1, 0.05), 8);
    add(smax(max(abs((y - 0.38) * 0.75 - (z - 0.98) * 0.66) - 0.15, abs((y - 0.38) * 0.66 + (z - 0.98) * 0.75) - 0.5), max(s - 0.05, -s - 0.1), 0.04), 9);
  }
  if (y > 0.4) add(smax(smax(key - 0.05, abs(z - 1.18) - 0.17, 0.04), 0.7 - y, 0.03), 9);
  return dist();
}, { name: 'Bro Caps x KWK: ScrapBot', step: 0.6, defaults: { slot: '#1e1c22', hole: '#1c1a1e', steel: { c: '#a8a8ae', metal: true } } });

// --- Bro Caps: Bro Caps x GSK: Exocorn ----------------------------------------------------------------------------------
// A unicorn in an exosuit: a chamfered box with a clasp on its chin and a dial on each side, the visor
// flipped up to show a big-eyed face under a windswept fringe, two paws reaching out at the corners.

const GSKCORN_FRINGE = [
  [0.02, 0.46, 0.48, 0.15, 0.28, 0.5, 0.56, 0.17, 0.54, 0.38, 0.5, 0.14, 0.74, 0.16, 0.36, 0.04],
  [0.02, 0.38, 0.54, 0.13, 0.22, 0.34, 0.6, 0.12, 0.42, 0.22, 0.58, 0.04],
  [-0.03, 0.4, 0.54, 0.13, 0.0, 0.2, 0.62, 0.13, 0.1, 0.0, 0.6, 0.09, 0.06, -0.16, 0.56, 0.03],
  [-0.04, 0.46, 0.5, 0.15, -0.28, 0.46, 0.56, 0.16, -0.54, 0.34, 0.48, 0.13, -0.72, 0.12, 0.34, 0.04],
  [-0.04, 0.38, 0.55, 0.12, -0.2, 0.28, 0.6, 0.11, -0.3, 0.14, 0.58, 0.04],
];

model('58b7cad2', 'Bro Caps', 'Bro Caps x GSK - Exocorn', 'body clasp visor lens face hair horn eye pupil paw pad disc back', {
  clasp: 'visor', lens: 'visor', horn: 'hair', paw: 'hair', pad: 'eye', disc: 'clasp', back: 'body', visor: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The suit: upright front, a long chamfer up to the opening.
  add(wedge(x, y, z, 0.9, 0.05, 1.16, 0.5, 0.05), 0);
  paint(0.42 - y, 12);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.1) {
    const open = rect(x, v - 0.28, 0.74, 0.58, 0.14);
    carve(smax(open, 0.14 - n, 0.04), 0.03, 0);
    // The face fills the opening to the rim.
    add(smax(egg(x, v - 0.16, n - 0.02, 0.84, 0.76, 0.55), open - 0.01, 0.03), 4);
    if (n > 0.2) {
      add(egg(ax - 0.42, v + 0.03, n - 0.45, 0.25, 0.23, 0.13), 4);
      add(egg(ax - 0.42, v + 0.03, n - 0.5, 0.185, 0.18, 0.12), 7);
      paint(max(disc(ax - 0.41, v + 0.03, 0.095, 0.115), 0.4 - n), 8);
      paint(max(disc(x - 0.41 * sign(x) + 0.055, v - 0.035, 0.045), 0.4 - n), 4);
      let hair = box(x, v - 0.25, n - 0.52, 0.8, 0.44, 0.26);
      if (hair < 0.1) { hair = 9; for (const l of GSKCORN_FRINGE) hair = min(hair, tube(x, v, n, l)); }
      if (hair < 0.06) hair += 0.018 * sin((v + 0.5 * ax) * 40);
      add(hair, 5);
      // Horn, wound like a shell.
      const h = limb(x, v, n, 0, 0.4, 0.62, 0, 0.62, 1.04, 0.165, 0.025);
      add(h - 0.02 * sin((v * 0.5 + n * 0.87 + 0.12 * x) * 36), 6);
    }
  }
  // Ears stick out sideways from under the visor.
  add(limb(ax, y, z, 0.7, 0.06, 1.12, 1.04, 0.02, 1.3, 0.13, 0.02), 5);
  // Clasp over the edge of the chin.
  if (y < 0) add(smax(box(x, v + 0.66, n - 0.46, 0.19, 0.26, 0.14, 0.04), -y - 1.1, 0.03), 1);
  // Dials.
  add(smax(disc(y - 0.02, z - 0.56, 0.38, 0.38), abs(ax - 0.93) - 0.1, 0.03), 11);
  // Paws, held up with the palms out.
  if (y < 0.1 && z < 1 && ax > 0.4) {
    const p = ax - 0.94, q = v + 0.84, r = n - 0.5;
    melt(egg(p, q, r, 0.19, 0.19, 0.17), 0.03, 9);
    for (const [a, b] of [[-0.14, 0.13], [0.0, 0.2], [0.14, 0.13]]) melt(ball(p - a, q - b, r - 0.03, 0.082), 0.03, 9);
    add(egg(p, q + 0.02, r - 0.13, 0.115, 0.115, 0.07), 10);
    paint(max(hypot(p, q + 0.02) - 0.05, 0.1 - r), 8);
  }
  // Hinge at the back, then the visor, tipped towards the typist.
  add(box(x, y - 0.62, z - 1.16, 0.84, 0.26, 0.2, 0.1), 12);
  if (z < 1) return min(dist(), 1.18 - z);
  const p = (y - 0.36) * 0.94 + (z - 1.48) * 0.34, q = (z - 1.48) * 0.94 - (y - 0.36) * 0.34;
  const plate = poly(ax, p, [0, -0.36, 0.14, -0.4, 0.36, -0.32, 0.5, -0.26, 0.87, -0.22, 0.87, 0.14, 0.12, 0.14, 0.12, 0.24, 0, 0.24]);
  add(slab(plate, q, -0.16, 0.08, 0.04), 2);
  add(box(ax - 0.52, p - 0.08, q - 0.05, 0.4, 0.18, 0.19, 0.05), 3);
  add(box(x, p + 0.24, q - 0.1, 0.075, 0.09, 0.08, 0.03), 4);
  return dist();
}, { name: 'Bro Caps x GSK: Exocorn', step: 0.7, defaults: { pupil: '#17151a', eye: '#58c0c8' } });
