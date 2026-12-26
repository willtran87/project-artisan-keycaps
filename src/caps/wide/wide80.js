// Caps in mixed bags that are wider than one key, modelled from archive photos. Their colors and parts are those of the sculpt they belong to.
import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, lerp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { raise, sink } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { along, bar, count, long, nth, which, wide } from './wide.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;


/** A key with a fingertip hollow that runs its whole length: high at both ends, lowest in the middle. */
const w4Dished = (x, y, z, h, top, soft, dish, high) => {
  const u = min(1, abs(x) / (h - 1 + top));
  return smax(long(x, y, z, h, top, soft, 0, high), z - high + dish * (1 - u * u), soft * 1.6 + 0.02);
};
/** Fold x into the nearest of n places, w apart. */
const w4Every = (x, n, w) => { const o = (n - 1) / 2; return x - w * (clamp(round(x / w + o), 0, n - 1) - o); };
/** A number from 0 to 1 that is always the same for the same place. */
const w4Dice = (a, b, c) => { const v = sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return v - floor(v); };

// --- Dwarf Factory: The Mecha --------------------------------------------------------------------------------
// A machine lies on glowing honeycomb inside a long block of clear resin; the block is clamped into an armoured tray:
// a light plate over a grille at the left, a colored panel and a latch at the right, colored straps over the corners.
// Parts: 0 body, 1 plate, 2 corner, 3 side, 4 band, 5 latch, 6 wall, 7 floor, 8 comb, 9 glass, 10 rail, 11 gear, 12 bot, 13 trim, 14 joint, 15 eye, 16 arm, 17 mark, 18 vent, 19 end.

/** How deep a point lies in a cell of a honeycomb: 0 on the lines, 0.5 in the middle. */
const w4Comb = (u, v) => {
  const q = 1.732, a = u - round(u), b = v - q * round(v / q), c = u - 0.5 - round(u - 0.5), e = v - q / 2 - q * round((v - q / 2) / q), f = a * a + b * b < c * c + e * e;
  const p = abs(f ? a : c), r = abs(f ? b : e);
  return 0.5 - max(p, p * 0.5 + r * 0.866);
};

/** The tray and the block. `lit` is where the honeycomb glows through the floor: patches of x, y, half their width, half their depth. */
const w4Tray = (x, y, z, h, lit) => {
  const X = along(x, h), ax = abs(X), ay = abs(y), e = x - h + 1, l = x + h - 1, plan = max(rect(X, y, 1.03, 1.03, 0.06), (ax + ay - 1.84) * 0.7071);
  add(smax(plan + 0.07, z - 0.5, 0.03), 0);
  if (plan < 0.15 && z < 0.7) {
    const P = smax(plan, abs(z - 0.27) - 0.27, 0.05), R = smax(plan + 0.02, abs(z - 0.27) - 0.24, 0.03);
    // The light plate, round the left end and along the top of the front; under it a grille in a colored frame.
    add(smax(P, max(x - 0.12, (x < 1.4 - h ? 0.1 : 0.31) - z), 0.02), 1);
    paint(max(abs(z - 0.42) - 0.045, min(abs(x + 1.92) - 0.11, abs(x + 1.62) - 0.06), y + 0.9), 17);
    const g = max(-1.72 - x + 0.6 * z, x - 0.42 + 0.7 * z, z - 0.25);
    add(max(P + 0.012, g - 0.045, z - 0.3), 2);
    add(smax(P + 0.004, g, 0.02) + 0.024 * smooth(-0.2, 0.5, sin((x + z * 0.6) * 30)), 18);
    // The colored panel, deeper towards the latch, and the near corner.
    add(smax(P, max(0.14 - x, x - 1.22, 0.3 - z - 0.6 * max(0, x - 0.42), 0.04 - z, y + 0.3), 0.02), 2);
    add(max(P, 0.82 - e, y + 0.5 - 0.3 * max(0, z - 0.3)), 2);
    add(max(P, 0.4 - e, y + 0.8, z - 0.2), 2);
    // Right end: dark, with a light plate at the back.
    add(max(P, 0.6 - e, abs(y + 0.22) - 0.34), 3);
    add(max(P, 0.6 - e, 0.12 - y - 0.4 * (z - 0.3), y - 0.75), 1);
    // The back has the same light plate, over a long dark grille.
    if (y > 0.5) { add(smax(P, max(0.3 - z, 0.5 - y), 0.02), x < 0.4 ? 1 : 2); add(smax(R, max(abs(x) - h + 0.75, z - 0.24, 0.5 - y), 0.02) + 0.02 * smooth(-0.2, 0.5, sin((x + z * 0.6) * 30)), 18); }
    // Latches: stacked boxes in the front and on the right.
    for (let i = 0; i < 2; i++) {
      const a = i ? y + 0.3 : x - 1.5, o = i ? e - 0.98 : -y - 0.98;
      if (abs(a) > 0.5 || o < -0.3) continue;
      add(box(a, o, z - 0.25, i ? 0.17 : 0.27, 0.07, 0.21, 0.03), 5);
      add(box(a + 0.1, o - 0.06, z - 0.33, 0.09, 0.05, 0.06, 0.02), 11); add(box(a - 0.1, o - 0.06, z - 0.2, 0.05, 0.05, 0.11, 0.015), 11); add(box(a + 0.1, o - 0.06, z - 0.14, 0.06, 0.05, 0.05, 0.015), 17);
    }
  }
  // Straps: one over the left end, a short one at the far right corner.
  if (l < -0.7) add(box(l + 0.93, y - 0.42, z - 0.74 - 0.1 * (l + 0.93), 0.085, 0.42, 0.24, 0.07), 19);
  if (e > 0.6) add(box(e - 0.94, y - 0.66, z - 0.72, 0.095, 0.2, 0.22, 0.07), 19);
  if (z < 0.4) return;
  // The band round the near corner, just under the glass.
  const w = 0.95 - 0.21 * clamp((z - 0.45) / 0.9), g = rect(X, y, w, w, 0.07);
  add(max(hypot(rect(X, y, 0.93, 0.93, 0.1), z - 0.56) - 0.075, 0.82 - x, y + 0.2), 4);
  if (g > 0.3) return;
  // The block, open at the top; its near side is lower, so that one sees in.
  const top = 1.27 + 0.07 * y;
  add(smax(g, z - top, 0.02) * 0.96, 6);
  carve(max(g + 0.06, 0.96 - z), 0.01, 7);
  if (dist() > 0.05) return;
  const m = material(), n = noise(x * 2.4, y * 2.4, z * 2.4, 4) - 0.5;
  if (m !== 6 && m !== 7) return;
  if (m === 7 && z < 1.0) {
    let k = 9;
    for (let i = 0; i < lit.length; i += 4) k = min(k, hypot((x - lit[i]) / lit[i + 2], (y - lit[i + 1]) / lit[i + 3]));
    if (k + 0.5 * n < 1) { if (w4Comb(x * 5.2, y * 5.2) < 0.13) paint(-1, 8); return; }
    // Everywhere else: plates, wires and lamps in the dark.
    paint(-1, 6);
    const c = floor(x * 4.4), r = floor(y * 5), d = w4Dice(c, r, 1);
    if (d > 0.88) { paint(-1, 11); swell(0.03); } else if (d > 0.78) paint(-1, 10); else if (d < 0.06) { paint(-1, 13); swell(0.02); }
    return;
  }
  const side = ay < ax && ax > w - 0.08, u = side ? y + 7 : x, out = g > -0.03;
  if (z > top - 0.045) paint(-1, y > 0.55 ? 10 : 9); // copper along the back, clear edges nearest to us
  else if (out && x + 0.35 * y > 0.55 + 1.6 * n) paint(-1, w4Comb(u * 5.2, z * 5.2) < 0.13 ? 8 : 7);
  else {
    paint(-1, 6);
    const d = w4Dice(floor(u * 5.5), floor(z * 6), side ? 1 : 2);
    if (abs(z - 1.1) < 0.03) paint(-1, 10);
    else if (d > 0.86) { paint(-1, 11); swell(0.015); } else if (d > 0.76) paint(-1, 10); else if (d < 0.05) paint(-1, 13);
  }
};
/** Copper pipes along the far wall, bolts in the far corner. */
const w4Pipes = (x, y, z, h) => {
  if (y < 0.4) return;
  add(limb(x, y, z, -h + 0.7, 0.66, 1.12, h - 0.45, 0.66, 1.12, 0.045), 10); add(limb(x, y, z, -h + 1.0, 0.56, 1.02, h - 0.9, 0.56, 1.02, 0.035), 10);
  add(box(w4Every(x - 0.3, 5, 0.62), y - 0.64, z - 1.12, 0.06, 0.09, 0.08, 0.02), 11);
};
/** A round bolt or lens lying flat, with a dark ring in it. */
const w4Bolt = (x, y, z, a, b, c, r, m, pupil) => { const e = hypot(x - a, y - b); add(smax(e - r, abs(z - c) - 0.07, 0.03), m); if (z > c && e < r) paint(abs(e - r * 0.5) - r * 0.17, pupil); };

// McCthulhu, a robot squid: a long pointed hull at the left between two light fins, two round eyes, and arms that curl away to the right.
const W4_ARMS = [
  [0.62, 0.36, 1.2, 0.1, 0.92, 0.5, 1.26, 0.1, 1.28, 0.54, 1.26, 0.09, 1.6, 0.4, 1.22, 0.085, 1.68, 0.12, 1.18, 0.075, 1.36, -0.08, 1.14, 0.05],
  [0.6, 0.26, 1.22, 0.1, 0.86, 0.32, 1.32, 0.09, 1.14, 0.34, 1.3, 0.08, 1.3, 0.24, 1.22, 0.05],
  [0.64, 0.16, 1.2, 0.1, 0.92, -0.06, 1.24, 0.095, 0.88, -0.36, 1.22, 0.09, 1.08, -0.52, 1.2, 0.08, 1.46, -0.44, 1.18, 0.07, 1.84, -0.24, 1.14, 0.045],
  [0.9, -0.38, 1.18, 0.085, 1.1, -0.62, 1.16, 0.075, 1.46, -0.64, 1.14, 0.065, 1.86, -0.62, 1.12, 0.045],
  [0.0, -0.1, 1.1, 0.06, -0.18, -0.26, 1.24, 0.075, -0.42, -0.3, 1.24, 0.075, -0.5, -0.5, 1.16, 0.065, -0.62, -0.64, 1.1, 0.045],
];
wide('k3bcc0c17~squid', (h) => (x, y, z) => {
  begin(); w4Tray(x, y, z, h, [0.42, -0.36, 0.62, 0.44, -0.9, -0.4, 0.72, 0.3, -0.9, 0.42, 0.5, 0.2]);
  const far = box(x, y, z - 1.22, h - 0.22, 0.8, 0.4);
  if (far > 0.15) add(far, 6);
  else {
    w4Pipes(x, y, z, h);
    w4Bolt(x, y, z, -1.78, 0.5, 1.04, 0.13, 14, 13); add(limb(x, y, z, -1.42, 0.5, 1.14, -1.16, 0.3, 1.1, 0.045), 13);
    if (x > -0.8) for (const a of W4_ARMS) { const t = tube(x, y, z, a); add(t, 16); }
    // The hull lies with its nose a little lower and nearer to us.
    const u = x + 1.9, c = clamp(u / 1.66), cy = -0.1 + 0.2 * c, q = y - cy;
    const b = hypot(q, z - 1.22) - 0.26 * sin(min(1, c * 1.15 + 0.04) * 1.62);
    add(smax(b * 0.86, abs(u - 0.83) - 0.83, 0.05), 12);
    if (material() === 12 && dist() < 0.03) { if (u > 1.0 && abs(((u * 4.2) % 1) - 0.5) < 0.1) { paint(-1, 17); swell(-0.015); } }
    const aq = abs(q);
    add(tube(x, aq, z, [-2.0, 0.0, 1.24, 0.05, -1.62, 0.2, 1.22, 0.055, -1.1, 0.31, 1.18, 0.05, -0.3, 0.3, 1.16, 0.045]), 13);
    // Behind the eyes the neck, where the arms begin.
    add(egg(x + 0.16, y - 0.14, z - 1.22, 0.2, 0.24, 0.2), 14); add(egg(x - 0.5, y - 0.24, z - 1.24, 0.22, 0.2, 0.18), 14); add(limb(x, y, z, 0.0, 0.16, 1.22, 0.45, 0.24, 1.22, 0.15, 0.13), 14);
    add(ball(x - 0.14, y + 0.05, z - 1.28, 0.22), 13); add(ball(x + 0.02, y - 0.42, z - 1.26, 0.2), 13);
    const p1 = hypot(x - 0.17, y + 0.1), p2 = hypot(x - 0.02, y - 0.42);
    if (z > 1.3 && material() === 13 && min(p1, p2) < 0.13) { paint(-1, 15); if (min(p1, p2) < 0.05) paint(-1, 17); }
  }
  return max(dist(), z - 1.56, -z);
}, { step: 0.6 });

// McMjolnir, a robot hammer: a loop of strap at the left, a jointed handle between two lamps with claws, the head across it at the right.
wide('k3bcc0c17~hammer', (h) => (x, y, z) => {
  begin(); w4Tray(x, y, z, h, [-0.86, -0.04, 0.6, 0.5, 1.36, -0.42, 0.72, 0.4, 0.1, 0.5, 0.4, 0.2]);
  const far = box(x, y, z - 1.22, h - 0.22, 0.8, 0.4);
  if (far > 0.15) add(far, 6);
  else {
    w4Pipes(x, y, z, h);
    w4Bolt(x, y, z, -1.78, 0.5, 1.04, 0.13, 14, 13);
    // The strap: jointed, thicker towards the handle.
    const s = tube(x, y, z, [-1.5, -0.5, 1.06, 0.05, -1.54, -0.14, 1.12, 0.07, -1.42, 0.2, 1.18, 0.085, -1.18, 0.4, 1.22, 0.095, -0.88, 0.42, 1.22, 0.1, -0.62, 0.3, 1.2, 0.09]);
    add(s, 12); if (s < 0.04 && material() === 12 && abs(((x * 3.4 - y * 1.6 + 20) % 1) - 0.5) < 0.12) { paint(-1, 14); swell(-0.012); }
    // The handle: a dark bar between two light rails, with red lamps along it.
    const dx = x + 0.68, dy = y - 0.34, a = dx * 0.925 - dy * 0.38, b = dx * 0.38 + dy * 0.925;
    add(box(a - 0.52, b, z - 1.2, 0.56, 0.1, 0.09, 0.03), 14); add(box(a - 0.42, abs(b) - 0.135, z - 1.23, 0.46, 0.04, 0.08, 0.025), 13);
    add(box(w4Every(a - 0.62, 3, 0.17), b, z - 1.29, 0.05, 0.05, 0.03, 0.015), 15);
    // Lamps on either side, each half inside a claw.
    w4Bolt(x, y, z, 0.13, 0.36, 1.2, 0.17, 15, 14); add(max(ring(x - 0.15, y - 0.36, z - 1.18, 0.24, 0.05), 0.12 - x), 13); add(limb(x, y, z, 0.13, 0.36, 1.12, 0.0, 0.14, 1.14, 0.07), 14);
    w4Bolt(x, y, z, -0.3, -0.3, 1.2, 0.17, 15, 14); add(tube(x, y, z, [-0.06, -0.04, 1.16, 0.06, -0.04, -0.34, 1.18, 0.07, -0.16, -0.56, 1.16, 0.06, -0.38, -0.62, 1.12, 0.04]), 13); add(limb(x, y, z, -0.3, -0.3, 1.12, -0.14, 0.02, 1.14, 0.07), 14);
    // The head: a broad neck and a bowed bar across it.
    add(box(x - 0.6, y + 0.05 + 0.08 * (x - 0.6), z - 1.22, 0.34, 0.16, 0.13, 0.06), 12); w4Bolt(x, y, z, 0.4, -0.03, 1.31, 0.07, 15, 14);
    add(tube(x, y, z, [1.16, 0.44, 1.2, 0.15, 1.04, 0.16, 1.24, 0.17, 0.98, -0.1, 1.25, 0.18, 0.9, -0.32, 1.24, 0.17, 0.74, -0.56, 1.2, 0.15]), 12);
    if (material() === 12 && x > 0.6 && z > 1.25 && dist() < 0.03) paint(min(hypot(x - 1.0, y + 0.08) - 0.05, hypot(x - 1.07, y - 0.24) - 0.04, hypot(x - 0.86, y + 0.4) - 0.04), 17);
    add(ball(x - 1.18, y - 0.52, z - 1.2, 0.11), 13); add(ball(x - 0.7, y + 0.62, z - 1.18, 0.11), 13);
  }
  return max(dist(), z - 1.52, -z);
}, { step: 0.6 });

// --- CozCaps: Miscellaneous ----------------------------------------------------------------------------------
// White clay on sky blue: a big wheel, a smaller one tucked behind it, a long scroll that rolls over the front edge and winds
// away to the left foot, and a strip along the far edge that runs down the corner.

const w4Wheel = (u, v, r, n) => {
  const d = hypot(u, v), s = (2 * PI) / n; let a = atan2(v, u) + 0.2; a -= s * round(a / s);
  return max(d - r, -line(d * cos(a), d * sin(a), r * 0.44, 0, r * 0.74, 0, r * 0.09));
};
const W4_SCROLL = [
  0.98, 0.16, 0.95, 0.12, 1.3, 0.16, 0.96, 0.13, 1.56, 0.02, 0.96, 0.14, 1.7, -0.26, 0.95, 0.14, 1.68, -0.54, 0.92, 0.135, 1.58, -0.76, 0.76, 0.125, 1.38, -0.87, 0.5, 0.115, 1.08, -0.93, 0.29, 0.105,
  0.62, -0.95, 0.24, 0.1, 0.15, -0.91, 0.36, 0.09, -0.24, -0.84, 0.58, 0.085, -0.64, -0.8, 0.74, 0.085, -1.04, -0.81, 0.7, 0.08, -1.38, -0.89, 0.44, 0.08, -1.68, -0.97, 0.2, 0.08, -1.94, -0.95, 0.15, 0.08, -2.0, -0.78, 0.3, 0.07,
];
const W4_STRIP = [0.46, 0.62, 0.95, 0.09, 0.76, 0.76, 0.94, 0.09, 1.15, 0.78, 0.94, 0.09, 1.6, 0.74, 0.92, 0.085, 1.8, 0.72, 0.74, 0.07, 1.9, 0.8, 0.45, 0.06, 1.98, 0.86, 0.2, 0.06];
wide('k705b426e', (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.76, 0.08, 0, 0.94), 0);
  if (dist() < 0.35) {
    const near = hypot(x + 1.02, y - 0.06);
    if (z > 0.75) {
      const next = hypot(x - 0.12, y + 0.08);
      raise(min(w4Wheel(x + 1.02, y - 0.06, 0.7, 10), max(w4Wheel(x - 0.12, y + 0.08, 0.54, 8), 0.74 - near)), 0.09, 1, 0.06);
      if (min(near, next) < 0.4) add(min(egg(near, 0, z - 1.02, 0.21, 1, 0.09), egg(next, 0, z - 1.02, 0.16, 1, 0.08)), 1);   // the hubs
    }
    add(tube(x, y, z, W4_SCROLL) - 0.015, 1);
    add(tube(x, y, z, W4_STRIP), 1);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- Hello Caps: Misc. Unreleased -------------------------------------------------------------
// Kraken: one octopus sprawled over a low grey key. The bag of its head slumps to the left at the back, both eyes look out over
// the front, one arm stands in a big hoop at the right, and the others roll up along the front edge with their suckers out.
const W4_KRAKEN = [
  // the hoop at the right, and the arm that lies in front of it to the right end
  [0.55, 0.0, 0.9, 0.28, 0.8, 0.34, 0.94, 0.25, 1.1, 0.56, 0.92, 0.25, 1.46, 0.54, 0.9, 0.24, 1.74, 0.22, 0.88, 0.23, 1.76, -0.2, 0.86, 0.21, 1.82, -0.56, 0.8, 0.18, 2.08, -0.72, 0.74, 0.12],
  [0.55, -0.42, 0.84, 0.23, 0.86, -0.68, 0.8, 0.21, 1.28, -0.72, 0.78, 0.2, 1.7, -0.76, 0.76, 0.17, 2.08, -0.62, 0.78, 0.15, 2.32, -0.34, 0.8, 0.12, 2.12, -0.22, 0.84, 0.1],
  // the hoop at the left end and the tips folded under it
  [-0.6, 0.2, 0.9, 0.28, -1.0, 0.36, 0.9, 0.27, -1.42, 0.28, 0.88, 0.26, -1.7, 0.0, 0.86, 0.24, -1.72, -0.36, 0.82, 0.22, -1.5, -0.68, 0.76, 0.2, -1.2, -0.86, 0.66, 0.17],
  [-1.6, -0.4, 0.8, 0.18, -1.96, -0.46, 0.78, 0.16, -2.18, -0.66, 0.68, 0.12, -1.94, -0.84, 0.66, 0.12, -1.6, -0.94, 0.6, 0.1],
  // two rolls in front of the head, and the arm that hangs along the edge
  [-0.3, -0.1, 0.92, 0.25, -0.76, -0.12, 0.92, 0.25, -1.02, -0.44, 0.86, 0.23, -0.94, -0.8, 0.74, 0.2, -0.62, -0.92, 0.68, 0.17, -0.4, -0.72, 0.78, 0.14, -0.54, -0.54, 0.84, 0.1],
  [-0.1, -0.36, 0.92, 0.22, 0.22, -0.44, 0.9, 0.21, 0.42, -0.7, 0.8, 0.2, 0.78, -0.94, 0.62, 0.16, 1.3, -0.97, 0.6, 0.14, 1.82, -0.95, 0.58, 0.12],
  [-0.18, -0.42, 0.88, 0.2, -0.3, -0.7, 0.8, 0.19, -0.12, -0.92, 0.64, 0.17, 0.24, -0.96, 0.62, 0.15, 0.5, -0.94, 0.6, 0.12],
];
/** Suckers along one side of an arm, every `gap` from `from` to the tip: [x, y, z, …]. `side` 1 is left of where it goes. */
const w4Cups = (v, side, from, gap = 0.19) => {
  const out = [];
  let next = from, gone = 0;
  for (let i = 0; i < v.length - 4; i += 4) {
    const dx = v[i + 4] - v[i], dy = v[i + 5] - v[i + 1], dz = v[i + 6] - v[i + 2], w = hypot(dx, dy, dz), flat = hypot(dx, dy);
    for (; next < gone + w; next += gap) {
      const t = (next - gone) / w, r = lerp(v[i + 3], v[i + 7], t) * 0.98;
      out.push(v[i] + dx * t - (dy / flat) * r * 0.72 * side, v[i + 1] + dy * t + (dx / flat) * r * 0.72 * side, v[i + 2] + dz * t + r * 0.69);
    }
    gone += w;
  }
  return out;
};
const W4_CUPS = [[0, -1, 0.7], [1, -1, 0.4], [2, 1, 0.5], [3, 1, 0.6], [4, 1, 0.6], [5, -1, 0.7], [6, -1, 0.5]].flatMap(([i, side, from]) => w4Cups(W4_KRAKEN[i], side, from));
wide('kc50abbb~h22Kraken', (h) => (x, y, z) => {
  begin();
  const b = long(x, y, z, h, 0.84, 0.1, 0.03, 0.66);
  add(b, 0);
  const far = box(x, y + 0.1, z - 0.94, h + 0.16, 1.12, 0.54, 0.2);
  if (far > 0.12) return min(b, far);
  let d = 9;
  for (const t of W4_KRAKEN) d = min(d, tube(x, y, z, t));
  add(d, 1);
  // The arms grow together towards the middle.
  melt(egg(x + 0.1, y + 0.14, z - 0.7, 1.3, 0.74, 0.2), 0.08, 1);
  if (abs(x) < 1.3) {
    // The bag of the head, the brow over it, a long snout down to the front.
    melt(limb(x, y, z, -0.5, 0.52, 0.94, 0.06, 0.26, 1.0, 0.42, 0.4), 0.1, 1);
    melt(limb(x, y, z, 0.16, 0.06, 1.08, 0.66, -0.5, 0.86, 0.36, 0.2), 0.1, 1);
    for (const [a, c, t] of [[0.04, -0.2, 1.26], [0.52, 0.18, 1.26]]) {
      const q = ball(x - a, y - c, z - t, 0.18);
      if (q > 0.25) continue;
      melt(q, 0.06, 1);
      melt(limb(x, y, z, a - 0.17, c + 0.04, t + 0.09, a + 0.12, c + 0.13, t + 0.12, 0.07), 0.04, 1);   // the lid
      const o = ball(x - a - 0.03, y - c + 0.07, z - t - 0.05, 0.15);
      add(o, 2);
      if (o < 0.03) paint(ball(x - a - 0.06, y - c + 0.17, z - t - 0.15, 0.09), 3);
    }
  }
  if (d < 0.12) { let c = 9; for (let i = 0; i < W4_CUPS.length; i += 3) if (abs(x - W4_CUPS[i]) < 0.2) c = min(c, ball(x - W4_CUPS[i], y - W4_CUPS[i + 1], z - W4_CUPS[i + 2], 0.062)); add(c, 4); }
  return max(dist(), -z);
}, { step: 0.7 });

// --- TinyMakesThings: Clay Keycaps ------------------------------------------------------------------------
// A long filled roll, opened towards us: bread with slanting cuts, ham in a ruffle, slices of beet, chopped lettuce, two corners
// of cheese over the lower half.
const W4_CHEESE = [[-1.36, -0.32, -0.28, -0.32, -0.84, -0.99], [0.34, -0.32, 1.46, -0.32, 1.12, -0.97]];
wide('k68e39519~h10Sub', (h) => (x, Y, z) => {
  const y = Y / 0.84, e = max(0, abs(x) - h + 0.3);
  begin();
  add(long(x, y, z, h, 0.92, 0.12, 0, 0.56), 0);
  add(hypot(e, max(0, abs(y - 0.62) - 0.06), max(0, abs(z - 0.86) - 0.1)) - 0.32, 0);
  const low = hypot(e, max(0, abs(y + 0.68) - 0.06), max(0, abs(z - 0.56) - 0.12)) - 0.27;
  melt(low, 0.06, 0);
  if (z > 0.4) {
    if (y > 0.3 && dist() < 0.1) sink(max(abs(w4Every(x + (y - 0.62) * 2.2 + 0.1, 4, 0.92)) * 0.42 - 0.016, abs(y - 0.68) - 0.2), 0.045, 0, 0.07);
    // One long strip of ham, pushed together into upright folds, some wider than others: walls w apart, joined in turn at the far and the near side.
    add(box(x, y - 0.22, z - 0.74, h - 0.08, 0.2, 0.2, 0.08), 1);
    const w = 0.27, q = x + 0.05 * sin(x * 2.3 + 1) + 0.03 * sin(x * 5.1) + 0.3 * (y - 0.17) * sin(x * 1.9), o = round(q / w), g = q - o * w, v = (o & 1 ? 1 : -1) * (y - 0.17 - 0.03 * sin(o * 2.1)) - 0.07;
    add(smax(abs((v > 0 ? hypot(g, v) : abs(g)) - w / 2) - 0.07, max(v - w, -v - 0.14 - w / 2, abs(z - 1.02 - 0.03 * sin(o * 1.7)) - 0.18, abs(x) - h + 0.02), 0.04) * 0.75, 1);
    // Beet.
    const s = w4Every(x + 0.04, 6, 0.68);
    add(egg(s, y + 0.09, z - 0.94 + 0.12 * s, 0.36, 0.13, 0.15), 2);
    // Lettuce in small upright strips, every one turned another way.
    const i = w4Every(x, 19, 0.215), n = round((x - i) / 0.215), t = 0.45 * sin(n * 2.7);
    add(box(i * cos(t) + (y + 0.31) * sin(t), (y + 0.31) * cos(t) - i * sin(t) - 0.03 * sin(n * 4), z - 0.85, 0.075 + 0.02 * sin(n * 5.1), 0.14, 0.13 + 0.03 * sin(n * 1.9), 0.03), 3);
    // Two corners of cheese folded down over the bread.
    const c = min(poly(x, y, W4_CHEESE[0]), poly(x, y, W4_CHEESE[1]));
    add(smax(c, abs(low - 0.02) - 0.045, 0.03), 4);
  }
  return dist() * 0.84;
}, { step: 0.6 });

// --- KeyKollectiv: Miscellaneous ----------------------------------------------------
// Ghetto Blaster: one boombox pressed into the top. Two speakers with the tape deck between them, a row of buttons along the
// far edge and two knobs at its left end.
wide('k237d7096~blaster', (h) => (x, y, z) => {
  begin();
  add(w4Dished(x, y, z, h, 0.8, 0.09, 0.06, 1.08), 0);
  if (z > 0.85 && dist() < 0.2) {
    const v = y - 0.04, w = v + 0.17, r = hypot(abs(x) - 1.12, w);
    // Cones first, then the lines.
    if (r < 0.42) sink(r - 0.4, 0.05 * (1 - r / 0.42) + 0.012, 0, 0.03);
    sink(min(abs(r - 0.48) - 0.024, abs(r - 0.405) - 0.014, abs(rect(x, w, 1.68, 0.5, 0.04)) - 0.02, max(abs(abs(x) - 0.56) - 0.016, abs(w) - 0.5), abs(rect(x, w, 0.34, 0.3, 0.02)) - 0.024), 0.035, 4, 0.02);
    raise(r - 0.1, 0.045, 0, 0.03);
    sink(min(rect(w4Every(x - 0.3, 11, 0.22), v - 0.53, 0.045, 0.1, 0.01), hypot(x + 1.5, v - 0.6) - 0.095, hypot(x + 1.24, v - 0.48) - 0.09), 0.045, 4, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- Amano Studio: Topre Sets & Misc. ------------------------------------------------------------------
// Blank keys for Topre boards: a long one cut from solid metal, hollowed from end to end, and a space bar of marbled resin.
const w4Topre = (x, y, z, h) => {
  const t = clamp(z / 1.08), r = 0.07 + 0.02 * t, a = abs(along(x, h)) - 1 + 0.37 * t + r, b = abs(y - 0.08 * t) - 1 + 0.27 * t + r, u = x / (h - 0.37);
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  return smax(smax(side, z - 1.08 - 0.04 * y + 0.13 * (1 - min(1, u * u)), 0.04), -z, 0.04);
};
wide('kb94c1f72', (h) => (x, y, z) => {
  begin();
  add(h > 4 ? bar(x, y, z, h, 0.76, 0.06, 0.07, 1.0) : w4Topre(x, y, z, h), 0);
  paint(0.93 - z, 1);
  return dist();
}, { step: 0.85 });
