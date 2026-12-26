// The wide caps of Dwarf Factory's Celestial Archive, modelled from archive photos. Their colors and parts are those of the sculpt they belong to.
import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, lerp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { raise, sink } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { along, bar, count, long, nth, which, wide } from './wide.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// Parts by number, as in models86.js: 0 body, 1 gold, 2 panel, 3 feather, 4 quill, 5 orb, 7 white, 8 iris, 9 pupil, 10 star, 11 lion, 12 blade, 13 gem, 14 ink, 15 cuff.

// Fans of flat feathers in a plane (p, q), o out of it, given as [ax, ay, bx, by, w, bend, lift, …]: from (ax, ay) to a pointed
// tip (bx, by), w at the widest, bent sideways, `lift` out of the plane. A feather too far off to matter is skipped.
const fan = (list) => {
  const F = []; for (let i = 0; i < list.length; i += 7) { const [ax, ay, bx, by, w, bend, lift] = list.slice(i, i + 7), l = hypot(bx - ax, by - ay); F.push([ax, ay, (bx - ax) / l, (by - ay) / l, l, w, bend, lift]); }
  return (p, q, o, m, thick = 0.05) => {
    for (let i = 0; i < F.length; i++) {
      const f = F[i], X = p - f[0], Y = q - f[1], l = f[4], w = f[5], run = X * f[2] + Y * f[3], off = X * f[3] - Y * f[2], near = dist() + 0.04;
      if (abs(off) - w - abs(f[6]) > near || run - l > near || -run > near) continue;
      const t = clamp(run / l), e = abs(off - f[6] * 4 * t * (1 - t)), W = w * (0.55 + 0.45 * smooth(0, 0.3, t)) * max(1 - t ** 3.5, 0.12);
      add(smax(hypot(max(e - W, 0), max(-run, run - l, 0)) + min(e - W, 0), abs(o - f[7]) - thick * (1 - 0.55 * min(e / W, 1)), 0.03) * 0.85, m);
    }
  };
};
/** An almond: two circles crossing. */
const almond = (x, v, r, o) => hypot(x, abs(v) + o) - r;

// The block with its arcade, `gap` from arch to arch, and the glass tube lying on it with a double gold hoop and a round plate at
// either end. R is the tube's radius, its middle at z = 0.5; e is how far out x is, as on a 1u key.
const casing = (x, y, z, h, R, gap) => {
  const e = abs(x) - h + 1, H = hypot(y, z - 0.5);
  add(long(x, y, z, h, 0.88, 0.02, 0, 0.6), 0);
  if (dist() < 0.06) {
    const end = e > abs(y), g = end ? 0.27 : gap, k = g / 0.27, u = end ? y : x, n = floor(((end ? 1 : h) - 0.3) / g), c = u - g * clamp(round(u / g), -n, n), d = z < 0.32 - 0.1 * k ? abs(c) - 0.1 * k : hypot(c, z - 0.32 + 0.1 * k) - 0.1 * k;
    if (z > 0.07) { paint(max(d, 0.1 - z), 2); paint(max(abs(d - 0.02) - 0.028 * k, 0.07 - z), 1); }
    if (z > 0.45) paint(-1, 1); if (z > 0.57) paint(abs(max(e, abs(y)) - 0.8) - 0.035, 2);
  }
  add(max(H - R, 0.5 - z, e - 0.9), 5);
  if (e < 0.3) return;
  add(max(smax(H - R - 0.075, abs(e - 0.76) - 0.15, 0.03), 0.46 - z), 1);
  if (dist() < 0.04) { if (H > R + 0.03) paint(abs(e - 0.76) - 0.055 - 0.02 * cos(atan2(y, z - 0.5) * 22), 2); else if (e > 0.88) paint(abs(abs(H - R * 0.62) - 0.1) - 0.05, 2); }
};
const endFan = fan([0, 0.06, 0.7, 0.05, 0.05, 0.03, 0, 0, 0.12, 0.78, 0.13, 0.055, 0.04, 0.01, 0, 0.18, 0.8, 0.22, 0.055, 0.05, 0.015, 0, 0.24, 0.74, 0.31, 0.055, 0.06, 0.02, 0, 0.3, 0.64, 0.4, 0.055, 0.07, 0.02, 0, 0.36, 0.5, 0.49, 0.055, 0.07, 0.015]);
const endCovert = fan([0, 0.1, 0.3, 0.08, 0.06, 0.02, 0.04, 0, 0.18, 0.36, 0.19, 0.06, 0.03, 0.05, 0, 0.27, 0.34, 0.3, 0.06, 0.04, 0.05, 0, 0.36, 0.26, 0.41, 0.06, 0.04, 0.04]);
const wingEnd = fan([0, 0.28, 0.06, 0.86, 0.045, 0.02, 0, 0.02, 0.32, 0.13, 1.02, 0.05, 0.03, 0.01, 0.05, 0.34, 0.23, 1.14, 0.05, 0.05, 0.015, 0.08, 0.36, 0.34, 1.2, 0.05, 0.06, 0.02, 0.11, 0.36, 0.46, 1.14, 0.05, 0.07, 0.025, 0.13, 0.35, 0.55, 1.0, 0.05, 0.07, 0.03, 0.14, 0.33, 0.6, 0.82, 0.05, 0.07, 0.03]);
// Wings folded about the foot at every corner, `far` along the front and back, a tuft standing up behind the hoop.
const corners = (x, y, z, h, front, back) => {
  const e = abs(x) - h + 1, ay = abs(y);
  if (e < -2.4 || max(e, ay) < 0.6) return;
  const o = ay - 0.96 + 0.14 * z, s = e - 1.02 + 0.08 * z;
  front(1 - e, z, o, 3); back(1 - e, z, o, 4);
  if (e < 0.4) return;
  add(smax(egg(e - 0.9, ay - 0.88, z - 0.26, 0.13, 0.13, 0.28), -z, 0.03) - 0.02 * scales(e - ay, z, 0.1, 0.09), 4);
  endFan(1 - ay, z + 0.02, s, 3); endCovert(1 - ay, z + 0.02, s, 4);
  if (y > 0) wingEnd(0.95 - y, z, s, 3);
};
// A lion's head in relief, r its size, turned a little to the side `to` (-1 left, 1 right): a mane of thick locks round a long
// face with a heavy brow, a broad nose and the mouth shut or, for `roar`, wide open.
const lion = (P, Q, o, r, to, roar = 0) => {
  const p = P * to / r, q = Q / r, n = o / r, R = hypot(p, q * 0.95);
  if (R > 1.8 || abs(n) > 1.2) return;
  const a = atan2(q, p), lock = cos(a * 11 + R * 4.5), u = p - 0.18, face = disc(u, q + 0.02, 0.5, 0.68);
  add(smax(R - 1.12 - 0.1 * lock, abs(n) - 0.3 - 0.04 * lock * smooth(0.5, 0.8, R) + 0.16 * smooth(0.7, 1.3, R), 0.1) * r * 0.7, 11);
  if (dist() < 0.03 && face > 0.02 && R < 1.24) { paint(lock + 0.72, 2); paint(face - 0.07, 2); }
  melt(egg(u, q + 0.02, n - 0.24, 0.5, 0.68, 0.36) * r, 0.01, 11);
  melt(limb(u, q, n, 0, 0.3, 0.48, 0.04, -0.14, 0.56, 0.15, 0.17) * r, 0.03, 11);
  melt(egg(abs(u - 0.04) - 0.13, q + 0.26, n - 0.46, 0.2, 0.17, 0.2) * r, 0.02, 11);
  add(limb(abs(u), q, n, 0.1, 0.25, 0.52, 0.38, 0.34, 0.36, 0.09, 0.07) * r, 11);
  add(egg(abs(u) - 0.5, q - 0.62, n - 0.36, 0.17, 0.17, 0.16) * r, 11);
  if (n > 0.2) {
    paint(disc(abs(u) - 0.25, q - 0.1, 0.13, 0.1), 14); paint(max(abs(u - 0.05) * 0.9 - (q + 0.2) * 0.9 - 0.06, q + 0.06), 2);
    if (roar) paint(disc(u - 0.04, q + 0.5, 0.25, 0.2), 2); else paint(line(abs(u - 0.04), q, 0, -0.42, 0.26, -0.44, 0.06), 2);
  }
};

const cherubFront = fan([0, 0.06, 0.94, 0.04, 0.055, 0.03, 0, 0, 0.13, 1.08, 0.14, 0.06, 0.05, 0.01, 0, 0.2, 1.1, 0.24, 0.06, 0.06, 0.02, 0, 0.27, 1.0, 0.34, 0.06, 0.07, 0.025, 0, 0.34, 0.84, 0.44, 0.06, 0.08, 0.025, 0, 0.4, 0.64, 0.53, 0.06, 0.08, 0.02]);
const cherubBack = fan([0, 0.12, 0.44, 0.12, 0.07, 0.03, 0.05, 0, 0.22, 0.52, 0.26, 0.07, 0.04, 0.06, 0, 0.34, 0.42, 0.42, 0.07, 0.05, 0.05]);
const drape = fan([-0.1, 0.1, -0.34, -0.52, 0.075, -0.05, 0, -0.08, 0.05, -0.28, -0.74, 0.08, -0.05, 0.01, -0.05, 0.02, -0.18, -0.92, 0.085, -0.04, 0.02, 0, 0.0, -0.04, -1.06, 0.09, -0.02, 0.03, 0.05, 0.02, 0.12, -1.08, 0.09, 0.02, 0.035, 0.08, 0.04, 0.25, -0.96, 0.085, 0.04, 0.03, 0.1, 0.08, 0.33, -0.76, 0.08, 0.05, 0.02, 0.12, 0.1, 0.35, -0.52, 0.075, 0.05, 0.01]);
const covert = fan([-0.08, 0.3, -0.3, -0.16, 0.07, -0.04, 0.035, -0.06, 0.26, -0.24, -0.26, 0.075, -0.04, 0.05, -0.03, 0.24, -0.13, -0.36, 0.08, -0.02, 0.06, 0.02, 0.24, 0.0, -0.42, 0.085, 0, 0.07, 0.05, 0.24, 0.13, -0.38, 0.08, 0.02, 0.065, 0.08, 0.26, 0.24, -0.28, 0.075, 0.04, 0.055, 0.1, 0.3, 0.3, -0.18, 0.07, 0.04, 0.04]);

// Cherubim, 2.25u: three lions' heads in the glass, two wings laid over it between them, and an eye below the middle lion.
wide('k124afed6~cherubim', (h) => (x, y, z) => {
  begin();
  const R = 0.7, far = max(abs(x) - h - 0.15, abs(y) - 1.12, z - 1.5); if (far > 0.12) { add(far, 0); return far; }
  casing(x, y, z, h, R, 0.29); corners(x, y, z, h, cherubFront, cherubBack);
  const H = hypot(y, z - 0.5), q = atan2(y, z - 0.5) * R, o = H - R;
  if (z > 0.4 && abs(o) < 0.42 && abs(x) < h - 0.35) {
    if (dist() < 0.05 && H < R + 0.02) { paint(abs(cos(x * 11 + sin(q * 7) * 1.6)) - 0.26, 2); for (const c of [-1.22, 1.42]) paint(abs(hypot(x - c, q + 1.12) - 0.3) - 0.035, 11); }
    // A medallion round each of the outer heads; the middle one roars above the eye.
    if (abs(o) < 0.12) add(min(hypot(hypot(x + 1.15, q + 0.1) - 0.68, o), hypot(hypot(x - 1.42, q + 0.1) - 0.63, o)) - 0.04, 10);
    lion(x + 1.15, q + 0.1, o, 0.54, -1); lion(x - 0.28, q - 0.3, o, 0.5, 1, 1); lion(x - 1.42, q + 0.1, o, 0.5, 1);
    // Each wing hangs down in front from a narrow shoulder on the ridge, and a little less far down behind.
    for (const c of [-0.45, 0.88]) {
      const p = x - c; if (abs(p) > 0.62) continue;
      const Q = 0.42 - abs(q - 0.42);
      drape(p, Q, o - 0.09, 3, 0.06); covert(p, Q, o - 0.1, 4, 0.06);
      add(egg(p, Q - 0.3, o - 0.08, 0.17, 0.34, 0.13) - 0.03 * scales(p, Q, 0.13, 0.12), 4);
    }
    const E = q + 0.5, X = x - 0.17, e = almond(X, E, 0.4, 0.2);
    if (o < 0.3) {
      add(smax(e - 0.045, abs(o) - 0.1, 0.03), 10); carve(max(e, 0.07 - o), 0.01, 14);
      add(max(e + 0.025, egg(X, E, o, 0.42, 0.34, 0.16)), 7);
      if (e < -0.02 && o > 0.04) { const r = hypot(X, E); paint(r - 0.155, 8); paint(r - 0.065, 9); }
    }
  }
  return dist();
}, { step: 0.7 });

const swordFront = fan([0, 0.1, 2.5, 0.07, 0.08, 0.04, 0, 0, 0.2, 2.9, 0.2, 0.085, 0.05, 0.015, 0, 0.3, 2.6, 0.33, 0.085, 0.06, 0.025, 0, 0.4, 1.9, 0.46, 0.085, 0.06, 0.02]);
const swordBack = fan([0, 0.14, 1.4, 0.14, 0.09, 0.03, 0.05, 0, 0.26, 1.6, 0.26, 0.09, 0.04, 0.06, 0, 0.38, 1.2, 0.42, 0.09, 0.05, 0.05]);
const guard = fan([2.7, 0.2, 0.1, 0.22, 0.09, -0.04, 0.02, 2.75, 0.28, 0.4, 0.38, 0.095, -0.06, 0.03, 2.8, 0.34, 0.85, 0.53, 0.095, -0.08, 0.03, 2.85, 0.38, 1.4, 0.66, 0.09, -0.08, 0.02, 2.9, 0.4, 1.95, 0.74, 0.085, -0.07, 0.01]);
const hilt = fan([3.0, 0.16, 1.45, 0.24, 0.09, -0.04, 0.06, 3.0, 0.24, 1.7, 0.39, 0.095, -0.05, 0.07, 3.02, 0.32, 2.05, 0.53, 0.095, -0.06, 0.065, 3.05, 0.36, 2.45, 0.63, 0.09, -0.05, 0.05]);

// Sword of Spirit, 6.25u: one long sword the whole length of the tube, its point on the left under a gold band, a pair of wings
// folded back along the blade for a guard, a gem, a cross-wrapped grip, and a cartouche of scrollwork at the far right.
wide('k124afed6~sword', (h) => (x, y, z) => {
  begin();
  const R = 0.68, far = max(abs(x) - h - 0.15, abs(y) - 1.12, z - 1.5); if (far > 0.12) { add(far, 0); return far; }
  casing(x, y, z, h, R, 0.44); corners(x, y, z, h, swordFront, swordBack);
  // The sword lies a little in front of the ridge, where it is seen from the desk.
  const H = hypot(y, z - 0.5), q = atan2(y, z - 0.5) * R + 0.16, o = H - R, aq = abs(q);
  if (z > 0.4 && abs(o) < 0.36 && abs(x) < h - 0.35) {
    if (o < 0.14) {
      // Leafwork close together under the point and beside the grip, clear glass along the middle of the blade.
      if (dist() < 0.03 && H < R + 0.02 && (x < -2.6 || (x > 3.1 && x < 4.4))) { const f = cos(x * 6.5 + 1.8 * sin(q * 5)) * cos(aq * 8 - 0.6); paint(0.12 - abs(f), 2); paint(0.4 - abs(f), 11); }
      // Gold rails down both edges of the glass, scrolls inside them.
      add(max(abs(aq - 0.78) - 0.045, abs(o) - 0.06), 1);
      if (x < 4.1 && aq > 0.3 && aq < 0.8) {
        const k = round(x / 0.56), u = x - 0.56 * k, w = aq - 0.56 - 0.06 * (k & 1 ? 1 : -1);
        if (x < -0.6 || x > 2.9 || aq > 0.62) add(max(min(abs(hypot(u, w) - 0.13) - 0.045, abs(w + 0.12 * cos(x * 5.61)) - 0.035), abs(o) - 0.055), 11);
      }
    }
    // Blade: two bevels, a groove down the middle that stops short of the point.
    const wide = 0.21 * smooth(-5.5, -4.1, x) + 0.03 * smooth(0, 2.4, x);
    add(max(aq - wide, abs(o) - 0.2 + aq * 0.65, x - 2.95, -x - 5.45) * 0.8, 12);
    if (dist() < 0.02 && x > -3.9) paint(max(aq - 0.035, 0.05 - o), 11);
    // The band round tube and blade.
    add(smax(abs(x + 2.6) - 0.2, abs(o) - 0.17, 0.03), 1); if (dist() < 0.03) paint(max(abs(abs(x + 2.6) - 0.02) - 0.05 - 0.03 * cos(q * 16), 0.15 - o), 2);
    if (x > -0.2) {
      guard(x, aq, o - 0.05, 3, 0.07); hilt(x, aq, o - 0.05, 4, 0.07);
      add(tube(x, aq, o, [2.5, 0.52, 0.08, 0.08, 2.95, 0.38, 0.12, 0.12, 3.15, 0.14, 0.14, 0.13]), 4);
      // Grip, two crossed straps over it, round pommel.
      add(limb(x, q, o, 3.1, 0, 0.13, 4.25, 0, 0.13, 0.12, 0.1), 15);
      add(min(limb(x, aq, o, 3.3, 0.5, 0.05, 3.66, 0, 0.27, 0.065), limb(x, aq, o, 3.66, 0, 0.27, 4.02, 0.5, 0.05, 0.065)), 1);
      add(ball(x - 4.34, q, o - 0.14, 0.17), 1);
      add(ball(x - 3.12, q, o - 0.2, 0.2), 13); add(hypot(hypot(x - 3.12, q) - 0.2, o - 0.2) - 0.045, 1);
      // Cartouche.
      if (x > 4.4 && o < 0.16) {
        const c = min(abs(rect(x - 4.7, q, 0.86, 0.6, 0.42)) - 0.05, abs(hypot(x - 5.26, q) - 0.15) - 0.05, abs(hypot(x - 4.9, aq - 0.24) - 0.15) - 0.05);
        add(max(c, abs(o) - 0.09, 4.5 - x), 11);
      }
    }
  }
  return dist();
}, { step: 0.7 });
