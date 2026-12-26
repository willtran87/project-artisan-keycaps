// Sculpts modelled by eye from archive photos, like those in models14.js. The 200
// of this set are in models24.js to models27.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, roundEar, paw, tri, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models24.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Archetype: the octopus family ------------------------------------------------------------------
// Arms rolled up in tapering spirals, each in a plane of its own.

/** Where a rolled-up arm sits: its centre, the way it faces, its size, and which way it turns. */
const kolkarm = (cx, cy, cz, yaw, pitch, R, turns, thick, phase = 0, flip = 1) => [cx, cy, cz, cos(yaw) * flip, sin(yaw) * flip, -sin(yaw) * sin(pitch), cos(yaw) * sin(pitch), cos(pitch), sin(yaw) * cos(pitch), -cos(yaw) * cos(pitch), sin(pitch), R, turns, thick, phase];

// The spot being looked at, in the plane of the last arm asked for: sideways, up, out, how far along (0 to 1), off the middle line.
let kolkP = 0, kolkQ = 0, kolkN = 0, kolkT = 0, kolkO = 0;

/** Moves to an arm's plane. Returns a distance that is never too long. */
const kolknear = (x, y, z, f) => {
  const a = x - f[0], b = y - f[1], c = z - f[2];
  kolkP = a * f[3] + b * f[4];
  kolkQ = a * f[5] + b * f[6] + c * f[7];
  kolkN = a * f[8] + b * f[9] + c * f[10];
  return hypot(max(0, hypot(kolkP, kolkQ) - f[11]), kolkN) - f[13] * 1.3;
};

/** The arm itself, thin at the tip. */
const kolkroll = (f) => {
  const turns = f[12], pitch = f[11] / turns, r = hypot(kolkP, kolkQ);
  let a = atan2(kolkQ, kolkP) / (2 * PI) + f[14];
  a -= floor(a);
  let k = floor(r / pitch - a + 0.5);
  if (k + a > turns) k = floor(turns - a);
  if (k < 0) k = 0;
  kolkT = (k + a) / turns;
  kolkO = r - (k + a) * pitch;
  return hypot(kolkO, kolkN) - f[13] * (0.55 + 0.45 * kolkT);
};

/** Cups or beads along the arm just measured: n to a turn, size r, side = how far off the middle (below 0: one row on the inside, else a row on both), out = how far up its flank. */
const kolkcups = (f, n, r, side, out) => {
  const s = (2 * PI) / n, turns = f[12], pitch = f[11] / turns, a = atan2(kolkQ, kolkP), i = round(a / s), h = hypot(kolkP, kolkQ);
  let u = (i * s) / (2 * PI) + f[14];
  u -= floor(u);
  let k = floor(h / pitch - u + 0.5);
  if (k + u > turns) k = floor(turns - u);
  if (k < 0) k = 0;
  const t = (k + u) / turns, w = 0.55 + 0.45 * t, o = h - (k + u) * pitch;
  return t < 0.2 ? 9 : hypot((side < 0 ? o : abs(o)) - side * w * f[13], h * (a - i * s), kolkN - out * w * f[13]) - r * w;
};

/** Spots spaced evenly along a run of points [x, y, z, x, y, z, …], for beads and cups. */
const kolkspots = (p, gap) => {
  const o = [];
  for (let i = 0; i < p.length - 3; i += 3) {
    const l = hypot(p[i + 3] - p[i], p[i + 4] - p[i + 1], p[i + 5] - p[i + 2]), n = max(1, round(l / gap));
    for (let j = 0; j < n; j++) o.push(lerp(p[i], p[i + 3], j / n), lerp(p[i + 1], p[i + 4], j / n), lerp(p[i + 2], p[i + 5], j / n));
  }
  return o;
};
const kolkballs = (x, y, z, o, r) => { let d = 9; for (let i = 0; i < o.length; i += 3) { const e = hypot(x - o[i], y - o[i + 1], z - o[i + 2]); if (e < d) d = e; } return d - r; };

// The arms as they lie on the block, seen from the front: a spiral on the left corner, a small ring in the middle
// whose arm runs over to the right corner, two spirals on each side and two behind.
const KOLKROLLS = [
  kolkarm(-0.6, -0.8, 0.64, -0.35, 0.7, 0.42, 1.5, 0.125, 0, -1),
  kolkarm(0.12, -0.95, 0.42, 0.05, 0.6, 0.27, 1.25, 0.115, 0, -1),
  kolkarm(0.84, -0.42, 0.52, 1.1, 0.6, 0.36, 1.45, 0.125, 0.1, 1),
  kolkarm(0.86, 0.44, 0.56, 1.5, 0.55, 0.38, 1.5, 0.125, 0, -1),
  kolkarm(-0.9, -0.1, 0.48, -1.5, 0.5, 0.33, 1.4, 0.125, 0, -1),
  kolkarm(-0.86, 0.56, 0.54, -1.55, 0.5, 0.34, 1.5, 0.125, 0, 1),
  kolkarm(0.4, 0.92, 0.5, PI, 0.4, 0.3, 1.5, 0.12),
  kolkarm(-0.36, 0.92, 0.5, PI, 0.4, 0.3, 1.5, 0.12, 0, -1),
];
const KOLKFLOW = [-0.2, -0.92, 0.6, 0.125, -0.18, -1.02, 0.38, 0.125, -0.36, -1.06, 0.13, 0.1];
const KOLKOVER = [0.12, -0.82, 0.65, 0.115, 0.38, -0.88, 0.62, 0.125, 0.62, -0.96, 0.46, 0.13, 0.78, -0.98, 0.28, 0.12, 0.62, -1.06, 0.12, 0.09];
const KOLKDROP = [0.5, -0.1, 1.12, 0.16, 0.8, -0.34, 1.0, 0.15, 0.84, -0.6, 0.86, 0.135, 0.62, -0.74, 0.8, 0.115, 0.48, -0.7, 0.92, 0.075];
const KOLKBACK = [0.45, 0.3, 1.12, 0.16, 0.78, 0.26, 1.0, 0.15, 0.94, 0.04, 0.74, 0.14];
const KOLKLEFT = [-0.5, -0.1, 1.12, 0.16, -0.82, -0.28, 1.0, 0.15, -0.94, -0.6, 0.86, 0.14, -0.78, -0.8, 0.95, 0.12];

/** The heads of the family: a bald dome that runs down the front in one broad trunk, a brow bump over each eye. */
const kolkhead = (x, y, z, ax, m) => {
  melt(egg(x, y - 0.18, z - 1.02, 0.66, 0.68, 0.58), 0.05, m);
  melt(limb(x, y, z, 0, -0.26, 1.24, 0, -0.84, 0.72, 0.33, 0.21), 0.14, m);
  melt(limb(ax, y, z, 0.13, -0.46, 1.38, 0.52, -0.16, 1.3, 0.1, 0.1), 0.1, m);
};

// --- Archetype: Kolkrabba V2 ------------------------------------------------------------------------
// The octopus again, resculpted: wrinkled skin, narrow slanted eyes under the brow, and cups all along the arms.

const KOLKV2CUPS = kolkspots([0.62, -0.5, 1.02, 0.76, -0.68, 0.96, 0.74, -0.84, 0.88, 0.6, -0.96, 0.82], 0.1).concat(
  kolkspots([0.78, -0.46, 1.1, 0.96, -0.66, 0.96, 0.9, -0.86, 0.82, 0.74, -0.98, 0.72], 0.105), kolkspots([-0.6, -0.4, 1.1, -0.86, -0.54, 1.0, -0.94, -0.72, 0.92], 0.11), kolkspots([0.34, -1.05, 0.54, 0.56, -1.09, 0.42, 0.68, -1.1, 0.28], 0.11));

model('ee109e81', 'Archetype', 'Kolkrabba V2', 'body head eye slit cup base', { head: 'body', cup: 'body', base: 'body', slit: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.62, 0.14, 0, 0.95), 5);
  if (dist() > 0.85) return dist() - 0.75;
  for (const f of KOLKROLLS) if (kolknear(x, y, z, f) < dist()) {
    melt(kolkroll(f), 0.03, 0);
    if (dist() < 0.12) add(kolkcups(f, 10, 0.066, -0.6, 0.72), 4);
  }
  melt(min(tube(x, y, z, KOLKFLOW), tube(x, y, z, KOLKOVER), tube(x, y, z, KOLKLEFT), tube(x, y, z, KOLKDROP), tube(ax, y, z, KOLKBACK)), 0.04, 0);
  if (dist() < 0.1) add(kolkballs(x, y, z, KOLKV2CUPS, 0.06), 4);
  if (z > 0.35) {
    kolkhead(x, y, z, ax, 1);
    if (dist() < 0.4 && y < 0.2) {
      // The eye sits in a fold of its own, pointed towards the trunk, with the brow drawn down over it.
      const u = (ax - 0.43) * 0.72 + (y + 0.4) * 0.69, w = (z - 1.13) * 0.8 + (y + 0.4) * 0.42 - (ax - 0.43) * 0.42;
      carve(egg(ax - 0.47, y + 0.46, z - 1.17, 0.19, 0.18, 0.12), 0.05, 1);
      add(egg(ax - 0.43, y + 0.39, z - 1.15, 0.165, 0.16, 0.115), 2);
      paint(max(abs(w + 0.25 * u - 0.03) - 0.024, abs(u) - 0.1, ball(ax - 0.46, y + 0.45, z - 1.16, 0.17)), 3);
      melt(tube(ax, y, z, [0.2, -0.64, 1.18, 0.06, 0.36, -0.44, 1.33, 0.07, 0.58, -0.18, 1.32, 0.075]), 0.05, 1);
      melt(limb(ax, y, z, 0.34, -0.62, 0.98, 0.6, -0.26, 1.02, 0.045), 0.05, 1);
    }
  }
  if (dist() < 0.06 && material() < 2) swell(0.03 * (noise(x * 8, y * 8, z * 8, 4) - 0.5));
  return dist();
}, { step: 0.65, defaults: { eye: '#1c1a1e' } });

// --- Archetype: Kolkrabba varients (Spider-Kolk) ----------------------------------------------------
// The octopus in costume: a web over head and shoulders, big blank eyes with thick rims, bands round the arms, on brick.

model('1b90b868', 'Archetype', 'Kolkrabba varients', 'body head web eye rim band tip base', { head: 'body', web: 'body', rim: 'web', band: 'web', tip: 'head', base: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const brick = z < 0.6 ? 0.018 * smooth(0.03, 0.0, min(abs(z / 0.2 - round(z / 0.2)) * 0.2, abs(every(x + y + 0.17 * (round(z / 0.2) & 1), 12, 0.36)) - 0.0)) : 0;
  add(cap(x, y, z, 0.62, 0.12, 0, 0.95) + brick, 7);
  if (dist() > 0.85) return dist() - 0.75;
  for (const f of KOLKROLLS) if (kolknear(x, y, z, f) < dist()) {
    const d = kolkroll(f), t = kolkT, b = abs(t * f[12] - round(t * f[12] - 0.35) - 0.35) * 2 * PI * f[11] * t;
    add(d - (b < 0.04 && t > 0.4 ? 0.02 : 0), t < 0.36 ? 6 : b < 0.04 && t > 0.4 ? 5 : 0);
  }
  add(min(tube(x, y, z, KOLKFLOW), tube(x, y, z, KOLKOVER)), 0);
  add(min(tube(x, y, z, KOLKLEFT), tube(x, y, z, KOLKDROP), tube(ax, y, z, KOLKBACK)), 1);
  if (z > 0.35) kolkhead(x, y, z, ax, 1);
  if (material() === 1 && dist() < 0.06) {
    // Threads run up from the foot of the trunk; between them the cross threads sag.
    const v = y * C + (z - 0.6) * S + 0.95, a = atan2(x, v) / 0.22, r = hypot(x, v), i = a - round(a), h = r / 0.25 + 1.1 * i * i, j = h - round(h);
    if (min(abs(i) * 0.22 * r, abs(j) * 0.25) < 0.019) { swell(0.018); add(dist() - 0.001, 2); }
  }
  if (z > 0.7 && y < 0.3) {
    // A leaf, point down towards the trunk, the other end up and out.
    const X = ax - 0.43, Y = y + 0.39, Z = z - 1.2, u = X * 0.77 + Y * 0.64, w = -X * 0.4 + Y * 0.48 + Z * 0.78, n = X * 0.5 - Y * 0.6 + Z * 0.62;
    const p = u * 0.72 + w * 0.69, q = w * 0.72 - u * 0.69, leaf = max(hypot(p, q - 0.15) - 0.335, hypot(p, q + 0.17) - 0.335);
    add(smax(leaf - 0.05, abs(n + 0.02) - 0.12, 0.04), 4);
    add(smax(leaf + 0.015, abs(n) - 0.12, 0.05), 3);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f4f6' } });

// --- Archetype: NeuroKolk ---------------------------------------------------------------------------
// The octopus cast in clear resin with its nerves inside: a brain fills the dome, a cord runs through every arm.

const NEUROARMS = [KOLKFLOW, KOLKOVER, KOLKLEFT, KOLKDROP, KOLKBACK];

model('dbc98444', 'Archetype', 'NeuroKolk', 'body core brain fold eye', { core: 'brain', fold: 'brain', eye: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.62, 0.14, 0, 0.95), 0);
  if (dist() > 0.85) return dist() - 0.75;
  for (const f of KOLKROLLS) if (kolknear(x, y, z, f) < dist() + 0.05) {
    const d = kolkroll(f) - 0.012;
    melt(d, 0.05, abs(kolkO) < 0.5 * f[13] * (0.55 + 0.45 * kolkT) && kolkN > 0 ? 1 : 0);
  }
  for (const p of NEUROARMS) { const d = tube(p === KOLKBACK ? ax : x, y, z, p); if (d < dist() + 0.05) melt(d, 0.05, tube(p === KOLKBACK ? ax : x, y + 0.07, z - 0.07, p) < -0.045 ? 1 : 0); }
  if (z > 0.35) {
    melt(egg(x, y - 0.18, z - 1.02, 0.68, 0.7, 0.6), 0.06, 0);
    melt(limb(x, y, z, 0, -0.26, 1.24, 0, -0.84, 0.72, 0.33, 0.21), 0.14, 0);
    melt(limb(ax, y, z, 0.3, -0.42, 1.3, 0.52, -0.16, 1.28, 0.1, 0.1), 0.1, 0);
    if (dist() < 0.03) {
      const v = y * C + (z - 0.6) * S;
      // Two halves, folded like walnuts, and the stem below them.
      if (max(egg(x, y - 0.1, z - 1.24, 0.6, 0.68, 0.48), -0.02 - v - 0.5 * ax * ax) < 0) {
        const s = sin(17 * v + 9 * noise(x * 4.2, v * 4.2, 1.5, 7) + 5 * ax);
        paint(-1, abs(s) < 0.3 || ax < 0.022 ? 3 : 2);
      } else if (ax < 0.2 - 0.1 * abs(v + 0.25) && v > -0.55 && y < 0 && abs(sin(ax * 24 + 2.4 * noise(x * 5, v * 5, 0, 3))) > 0.4) paint(-1, 1);
    }
    add(egg(ax - 0.42, y + 0.36, z - 1.12, 0.12, 0.13, 0.1), 4);
  }
  return dist();
}, { step: 0.65 });

// --- Archetype: Deathkrabba -------------------------------------------------------------------------
// What is left of a Kolkrabba: a long beast's skull on a bare block, and arms that are only beads on a cord.

const DEATHROLLS = [
  kolkarm(-0.6, -0.84, 0.52, -0.2, 0.4, 0.31, 1.3, 0.085, 0, -1),
  kolkarm(0.04, -0.96, 0.3, 0, 0.38, 0.2, 1.2, 0.08, 0.3, 1),
  kolkarm(0.6, -0.84, 0.54, 0.2, 0.4, 0.31, 1.3, 0.085, 0.05, 1),
  kolkarm(0.9, -0.2, 0.4, 1.57, 0.4, 0.26, 1.25, 0.08, 0, -1),
  kolkarm(0.84, 0.44, 0.52, 1.57, 0.4, 0.3, 1.3, 0.085, 0.4, 1),
  kolkarm(-0.9, -0.12, 0.4, -1.57, 0.4, 0.26, 1.25, 0.08, 0, 1),
  kolkarm(-0.84, 0.5, 0.52, -1.57, 0.4, 0.3, 1.3, 0.085, 0.4, -1),
  kolkarm(0.4, 0.88, 0.5, PI, 0.4, 0.3, 1.3, 0.085),
  kolkarm(-0.4, 0.88, 0.5, PI, 0.4, 0.3, 1.3, 0.085),
];
const DEATHCORDS = [
  [-0.3, -0.5, 1.02, 0.08, -0.56, -0.66, 0.92, 0.08, -0.84, -0.7, 0.7, 0.08], [0.3, -0.52, 1.02, 0.08, 0.5, -0.68, 0.9, 0.08, 0.74, -0.68, 0.82, 0.08],
  [0.4, -0.2, 1.06, 0.08, 0.74, -0.26, 0.88, 0.08, 0.86, -0.38, 0.62, 0.08], [0.4, 0.3, 1.1, 0.08, 0.72, 0.36, 0.94, 0.08, 0.78, 0.6, 0.8, 0.08],
  [0.16, -0.72, 0.82, 0.08, 0.12, -0.86, 0.6, 0.08, 0.2, -0.94, 0.44, 0.07], [-0.4, -0.2, 1.06, 0.08, -0.74, -0.2, 0.88, 0.08, -0.86, -0.3, 0.62, 0.08],
];
const DEATHBEADS = DEATHCORDS.map((p) => { const q = [], r = []; for (let i = 0; i < p.length; i += 4) { const a = p[i], b = p[i + 1], s = abs(a) > abs(b) * 1.1 ? 1 : 0; q.push(a + (s ? 0 : 0.075), b - (s ? 0.075 : 0.03), p[i + 2] + 0.05); r.push(a - (s ? 0 : 0.075), b + (s ? 0.075 : -0.03), p[i + 2] + 0.05); } return kolkspots(q, 0.115).concat(kolkspots(r, 0.115)); });

model('94f9da2b', 'Archetype', 'Deathkrabba', 'body skull socket arm bead', { socket: 'skull', arm: 'skull', bead: 'arm' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.6, 0.05, 0, 1.0), 0);
  if (dist() > 0.8) return dist() - 0.6;
  for (const f of DEATHROLLS) if (kolknear(x, y, z, f) < dist() + 0.05) {
    const d = kolkroll(f);
    add(d, 3);
    if (d < 0.2) add(kolkcups(f, 14, 0.062, 1.0, 0.35), 4);
  }
  for (let i = 0; i < DEATHCORDS.length; i++) {
    const d = tube(x, y, z, DEATHCORDS[i]);
    add(d, 3);
    if (d < 0.2) add(kolkballs(x, y, z, DEATHBEADS[i], 0.05), 4);
  }
  if (z > 0.5) {
    // s runs down the snout, u up out of the forehead.
    const s = -y * 0.87 - (z - 1.18) * 0.49, u = (z - 1.18) * 0.87 - y * 0.49;
    let d = smin(egg(x, s + 0.34, u - 0.02, 0.46, 0.48, 0.38), limb(x, s, u, 0, 0.1, 0.0, 0, 0.74, -0.06, 0.32, 0.2), 0.14);
    d = smin(d, box(x, s - 0.8, u + 0.07, 0.2, 0.18, 0.14, 0.09), 0.08);
    // Cheek bones stand out from the head like handles; a raised rim runs round each eye.
    d = smin(d, tube(ax, s, u, [0.26, 0.44, -0.08, 0.1, 0.54, 0.2, -0.06, 0.1, 0.6, -0.1, -0.04, 0.085, 0.4, -0.46, -0.04, 0.09]), 0.06);
    d = smin(d, ball(ax - 0.34, s - 0.06, u - 0.1, 0.23), 0.07);
    d = smin(d, limb(x, s, u, 0, -0.7, 0.28, 0, -0.1, 0.36, 0.05, 0.05), 0.1);
    add(d, 1);
    carve(egg(ax - 0.4, s - 0.1, u - 0.27, 0.17, 0.165, 0.2), 0.03, 2);
    carve(egg(ax - 0.47, s + 0.26, u - 0.14, 0.1, 0.15, 0.2), 0.04, 2);
    carve(egg(ax - 0.075, s - 0.92, u - 0.07, 0.048, 0.13, 0.1), 0.015, 2);
    carve(limb(ax, s, u, 0.24, 0.42, 0.24, 0.2, 0.82, 0.12, 0.04), 0.05, 1);
    carve(egg(x - 0.12, s + 0.78, u - 0.26, 0.12, 0.13, 0.14), 0.03, 1);
  }
  return dist();
}, { step: 0.65 });

// --- Archetype: Skullkrabba (Stitches) --------------------------------------------------------------
// The Skullkrabba sewn up: its skin is held to the skull by a row of thick stitches from the temple to the front corner.

/** A curled arm: a ring of beads. p and q lie in its plane, n sticks out of it. */
const stitchbeads = (p, q, n, R) => {
  const a = atan2(q, p), h = hypot(p, q) - R, s = (2 * PI) / round(R * 48);
  return min(hypot(h, n) - 0.038, ball(h, R * (a - s * round(a / s)), n - 0.05, 0.058));
};
/** Beads in a row from a to b. */
const stitchrow = (x, y, z, ax, ay, az, bx, by, bz) => {
  const dx = bx - ax, dy = by - ay, dz = bz - az, l = hypot(dx, dy, dz), n = round(l / 0.125);
  const t = clamp(round((((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (l * l)) * n) / n);
  return ball(x - ax - dx * t, y - ay - dy * t, z - az - dz * t, 0.06);
};
// Along the front, how high, how wide.
const STITCHCURLS = [[0.4, 0.5, 0.29], [-0.62, 0.34, 0.21], [-0.13, 0.22, 0.18], [-0.17, 0.72, 0.22], [-0.66, 0.78, 0.15]];

// The arms still in their skin: one hooked round the front corner, two rolled up along the right side.
const STITCHARMS = [kolkarm(0.76, -0.76, 0.43, 0.75, 0.6, 0.36, 1.15, 0.15, 0.2, 1), kolkarm(0.87, 0.0, 0.46, 1.5, 0.5, 0.37, 1.15, 0.15, 0.3, 1), kolkarm(0.81, 0.64, 0.48, 1.6, 0.45, 0.33, 1.15, 0.14, 0.1, 1)];
// The upper ends of those arms, coming down from under the skin.
const STITCHLEGS = [[0.5, -0.4, 1.06, 0.15, 0.72, -0.5, 0.86, 0.17, 0.84, -0.56, 0.62, 0.16], [0.5, 0.06, 1.16, 0.17, 0.76, 0.1, 0.92, 0.19, 0.9, 0.24, 0.7, 0.16], [0.36, 0.46, 1.12, 0.17, 0.62, 0.62, 0.9, 0.18, 0.76, 0.84, 0.6, 0.15]];

// The Skullkrabba sewn up. The skull looks out over the front corner: two huge sockets, a short snout and no forehead, for
// the skin has been drawn over it and sewn down along the brow and the right cheek. Suckers in curls cover the front, fat arms the right.

// The Skullkrabba sewn up. The skull looks out over the front corner: two huge sockets, a short snout and no forehead, for
// the skin has been drawn over it and sewn down along the brow and the right cheek. Suckers in curls cover the front, fat arms the right.

// The Skullkrabba sewn up. The skull looks out over the front corner: two huge sockets, a short snout and no forehead, for
// the skin has been drawn over it and sewn down along the brow and the right cheek. Suckers in curls cover the front, fat arms the right.

// The Skullkrabba sewn up. The skull looks out over the front corner: two huge sockets, a short snout and no forehead, for
// the skin has been drawn over it and sewn down along the brow and the right cheek. Suckers in curls cover the front, fat arms the right.

// The Skullkrabba sewn up. The skull looks out over the front corner: two huge sockets, a short snout and no forehead, for
// the skin has been drawn over it and sewn down along the brow and the right cheek. Suckers in curls cover the front, fat arms the right.

// The Skullkrabba sewn up. The skull looks out over the front corner: two huge sockets, a short snout and no forehead, for
// the skin has been drawn over it and sewn down along the brow and the right cheek. Suckers in curls cover the front, fat arms the right.

// The Skullkrabba sewn up. The skull looks out over the front corner: two huge sockets, a short snout and no forehead, for
// the skin has been drawn over it and sewn down along the brow and the right cheek. Suckers in curls cover the front, fat arms the right.

model('e2bddd7a', 'Archetype', 'Skullkrabba (Stitches)', 'body head socket skull tentacle base thread', { head: 'body', socket: 'head', tentacle: 'skull', base: 'tentacle', thread: 'body' }, (x, y, z) => {
  const block = smin(cap(x, y, z, 0.6, 0.2, 0, 1.1), egg(x, y - 0.08, z - 0.98, 0.7, 0.66, 0.69), 0.25);
  if (block > 0.65) return block - 0.4;
  begin();
  add(block, 5);
  // The skull is turned to the right. X, v and n are its own right, up and out.
  const X = x * 0.96 + y * 0.28, Y = y * 0.96 - x * 0.28, Z = z - 1.06, v = Y * 0.72 + Z * 0.694, n = Z * 0.72 - Y * 0.694, aX = abs(X);
  // Below zero where the skin is gone: under the brow, left of the right front corner, not round the back.
  const bare = smax(smax(v - 0.38 + 0.12 * X * X, X - 0.62 - 0.1 * (1.1 - z), 0.16), y + 0.25 * z - 0.2, 0.2);
  if (bare < 0.15) {
    if (y < -0.2 && z < 1.05) for (const [cx, cz, R] of STITCHCURLS) {
      const h = z - cz, o = -(y + 0.98 - 0.4 * cz), p = x - cx, q = h * 0.92 - o * 0.39, m = o * 0.92 + h * 0.39;
      carve(egg(p, q, m, R - 0.03, R - 0.03, 0.2), 0.02, 5);
      add(stitchbeads(p, q, m - 0.02, R), 4);
    }
    if (x < -0.3 && z < 0.9) {
      const h = z - 0.46, o = -(x + 0.98 - 0.4 * 0.46), q = h * 0.92 - o * 0.39, m = o * 0.92 + h * 0.39;
      carve(egg(y + 0.36, q, m, 0.19, 0.19, 0.2), 0.02, 5);
      add(stitchbeads(y + 0.36, q, m - 0.02, 0.24), 4);
    }
    add(min(stitchrow(x, y, z, -0.02, -0.66, 0.92, -0.06, -0.78, 0.56), stitchrow(x, y, z, 0.16, -0.68, 0.88, 0.42, -0.7, 0.8), stitchrow(x, y, z, -0.6, -0.62, 0.94, -0.8, -0.76, 0.6), stitchrow(x, y, z, -0.42, -0.66, 0.98, -0.86, -0.86, 0.3)), 4);
    if (z > 0.6) {
      add(smax(egg(X, v - 0.02, n - 0.2, 0.92, 0.5, 0.56), bare - 0.02, 0.04), 3);
      melt(egg(X, v + 0.3, n - 0.5, 0.34, 0.16, 0.24), 0.1, 3);
      melt(egg(aX - 0.6, v + 0.14, n - 0.42, 0.2, 0.15, 0.2), 0.07, 3);
      melt(tube(aX, v, n, [0.0, 0.16, 0.76, 0.07, 0.34, 0.27, 0.7, 0.09, 0.7, 0.14, 0.5, 0.09]), 0.06, 3);
      carve(egg(aX - 0.36, v - 0.02, n - 0.78, 0.27, 0.215, 0.32), 0.04, 2);
      carve(egg(aX - 0.06, v + 0.28, n - 0.76, 0.055, 0.08, 0.15), 0.015, 2);
    }
  }
  if (bare > -0.2) {
    const fold = block - 0.05 - 0.07 * sin(atan2(y, x) * 9 + 0.8) * clamp(1.35 - z), end = 0.4 - z;
    add(min(smax(smax(fold, -bare, 0.06), end, 0.1), max(hypot(fold + 0.03, bare) - 0.075, end)), z > 0.95 ? 1 : 0);
    // The good eye is a lump under the skin.
    if (z > 0.7) melt(ball(x - 0.6, y - 0.04, z - 1.26, 0.22), 0.12, 1);
    if (z < 1.3) {
      let d = 9;
      if (x > 0) { if (z > 0.4) for (const l of STITCHLEGS) d = min(d, tube(x, y, z, l)); if (z < 1) for (const f of STITCHARMS) if (kolknear(x, y, z, f) < d) d = min(d, kolkroll(f)); }
      if (y > 0 && z < 1) d = min(d, coil(abs(x) - 0.36, z - 0.42, y - 0.9 + (z - 0.42) * 0.4, 0.24, 1.05, 0.13, 0.2), coil(y - 0.56, z - 0.42, -x - 0.9 + (z - 0.42) * 0.4, 0.24, 1.05, 0.13, 0.55));
      melt(d, 0.05, z > 0.95 ? 1 : 0);
    }
    // Stitches across the edge of the skin, one every so often round the skull.
    if (z > 0.74 && dist() < 0.3) {
      const a = atan2(v + 0.3, X) / 0.36, r = hypot(v + 0.3, X);
      add(hypot(max(abs(bare - 0.07) - 0.05, 0), r * 0.36 * (a - round(a)), max(dist() - 0.02, 0)) - 0.042, 6);
    }
  }
  return dist();
}, { step: 0.6, defaults: { skull: '#ece4d0' } });

// --- Archetype: Hux ---------------------------------------------------------------------------------
// A sorry monster: a big square forehead with a staple in it, bolts at the temples, drooping lids over
// large wet eyes, and an upper lip that hangs over the rest of the face.

// A sorry monster: a big smooth square forehead with a staple in it, bolts at the temples, high round lids over
// two large wet eyes with a thin bridge between them, and an upper lip that hangs over the rest of the face.

// A sorry monster: a big smooth square forehead with a staple in it, bolts at the temples, high round lids over
// two large wet eyes with a thin bridge between them, and an upper lip that hangs over the rest of the face.

model('c8cdb727', 'Archetype', 'Hux', 'body eye pupil bolt staple lip nostril', { staple: 'bolt', lip: 'eye', nostril: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.26, 0, 1.36), n - 0.6, 0.36), 0);
  // The edge of the cap stands out like a seam round the back and the sides.
  melt(smax(box(x, y - 0.1, z - 0.3, 1.0, 0.96, 0.3, 0.12), abs(z - 0.14) - 0.12, 0.06), 0.1, 0);
  if (n > -0.2) {
    // A few soft folds across the forehead.
    if (dist() < 0.08) swell(0.014 * sin(20 * (v - 0.12 * x * x) + 1.6 * noise(x * 2, v * 2, 0, 5)) * smooth(0.42, 0.52, v) * smooth(0.95, 0.8, v) * smooth(0.76, 0.5, ax));
    // Cheeks and the long lip, wider than the head.
    melt(tube(ax, v, n, [0, -0.6, 0.72, 0.18, 0.46, -0.64, 0.66, 0.19, 0.86, -0.6, 0.36, 0.2]), 0.1, 0);
    melt(egg(ax - 0.86, v + 0.28, n - 0.2, 0.2, 0.4, 0.26), 0.14, 0);
    // Eye hollows, the eyes, and the lids arching over them.
    carve(egg(ax - 0.42, v + 0.12, n - 0.78, 0.38, 0.32, 0.3), 0.05, 0);
    add(smax(egg(ax - 0.42, v + 0.18, n - 0.42, 0.4, 0.35, 0.27), 0.055 - ax, 0.05), 1);
    add(ball(ax - 0.32, v + 0.14, n - 0.645, 0.08), 2);
    melt(limb(x, v, n, 0, 0.14, 0.62, 0, -0.46, 0.76, 0.06, 0.075), 0.05, 0);
    melt(tube(ax, v, n, [0.06, 0.17, 0.64, 0.1, 0.26, 0.26, 0.63, 0.14, 0.52, 0.18, 0.58, 0.15, 0.76, -0.04, 0.46, 0.14, 0.88, -0.34, 0.34, 0.12]), 0.07, 0);
    carve(egg(ax - 0.06, v + 0.5, n - 0.9, 0.036, 0.065, 0.1), 0.012, 6);
    // Under the lip, a gap, the lower lip and a tongue in another color.
    add(tube(ax, v, n, [0, -0.9, 0.5, 0.11, 0.36, -0.92, 0.44, 0.11, 0.6, -0.93, 0.3, 0.08]), 5);
  }
  // Six-sided bolts.
  const by = y - 0.06, bz = z - 0.86, hex = max(abs(bz), abs(bz) * 0.5 + abs(by) * 0.866) - 0.17;
  add(smax(hex, abs(ax - 0.9) - 0.14, 0.03), 3);
  if (z > 1.0) {
    const a = (x - 0.14) * 0.86 + (v - 0.86) * 0.5, b = (v - 0.86) * 0.86 - (x - 0.14) * 0.5;
    add(smax(rect(b, a, 0.055, 0.15, 0.02), dist() - 0.06, 0.03), 4);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#1c1a1e', nostril: '#2c2624' } });

// --- Archetype: Milo --------------------------------------------------------------------------------
// A monkey in a space suit. One half of the face is a riveted steel plate with a lamp for an eye.

model('a24d5c4c', 'Archetype', 'Milo', 'body plate face lamp eye mouth trim gear box base pack', { plate: 'body', face: 'plate', eye: 'lamp', trim: 'body', gear: 'trim', box: 'gear', base: 'body', pack: 'gear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.12, 1.0, 1.0, 0.12, 0.05) - (z < 0.2 && abs(every(x + y, 9, 0.44)) > 0.19 ? 0 : 0.015), 9);
  if (z > 0.05) add(smax(cap(x, y, z, 0.8, 0.26, 0, 1.2), n - 0.36, 0.2), 0);
  // The helmet, a round-cornered window in front.
  const w = v - 0.3;
  add(smax(egg(x, y - 0.12, z - 1.0, 0.92, 0.9, 0.76), rect(x, w, 0.92, 0.78, 0.6), 0.16), 0);
  const win = rect(x, w, 0.73, 0.59, 0.44);
  if (n > -0.1) {
    add(smax(rect(x, w, 0.87, 0.73, 0.55), max(n - 0.64, -n), 0.12), 0);
    carve(max(win, 0.4 - n), 0.05, 0);
    if (win < 0.1) {
      // Monkey on the right: round eye socket, small nose, a muzzle that is all lips.
      add(smax(egg(x, w, n - 0.36, 0.86, 0.74, 0.36), win - 0.02, 0.04), x < 0.02 + 0.16 * smooth(-0.1, -0.5, w) - 0.1 * smooth(0.1, -0.2, w) ? 1 : 2);
      melt(smax(egg(x - 0.13, w + 0.27, n - 0.62, 0.34, 0.28, 0.28), -(x + 0.12), 0.04), 0.05, 2);
      melt(egg(x - 0.07, w + 0.02, n - 0.78, 0.11, 0.1, 0.12), 0.05, 2);
      melt(ring(x - 0.35, w - 0.19, n - 0.66, 0.23, 0.05), 0.06, 2);
      add(ball(x - 0.34, w - 0.19, n - 0.6, 0.165), 4);
      carve(egg(x - 0.15, w + 0.3, n - 0.9, 0.24, 0.055, 0.16), 0.02, 5);
      // Steel on the left: rivets, a brow, the lamp in its socket.
      add(ring(x + 0.36, w - 0.14, n - 0.66, 0.19, 0.05), 1);
      add(ball(x + 0.36, w - 0.14, n - 0.62, 0.15), 3);
      add(tube(x, w, n, [-0.56, 0.33, 0.66, 0.05, -0.42, 0.42, 0.7, 0.06, -0.26, 0.39, 0.74, 0.05]), 6);
      add(min(ball(x + 0.64, w - 0.0, n - 0.56, 0.05), ball(x + 0.12, w - 0.47, n - 0.63, 0.05), ball(x + 0.42, w + 0.34, n - 0.6, 0.05)), 1);
      if (abs(x - 0.02 - 0.16 * smooth(-0.1, -0.5, w) + 0.1 * smooth(0.1, -0.2, w)) < 0.02 && material() < 3) swell(-0.03);
    }
    // Hands at the front corners holding the controls, a box between them.
    add(tube(ax, v, n, [0.94, -0.3, -0.06, 0.2, 0.92, -0.54, 0.2, 0.2, 0.64, -0.72, 0.42, 0.18]), 6);
    add(box(ax * 0.8 + v * 0.6 - 0.02, v * 0.8 - ax * 0.6 + 0.98, n - 0.56, 0.12, 0.17, 0.08, 0.04), 7);
    add(ball(ax - 0.84, v + 0.62, n - 0.32, 0.12), 7);
    add(box(x, v + 0.9, n - 0.4, 0.2, 0.13, 0.12, 0.03), 8);
    add(limb(ax, v, n, 0.24, -0.98, 0.36, 0.86, -0.96, 0.2, 0.05), 6);
  }
  // Ears of the helmet, and the pack on top.
  add(ring(z - 0.92, y - 0.02, ax - 0.93, 0.15, 0.07), 6);
  add(ball(ax - 0.92, y - 0.02, z - 0.92, 0.1), 0);
  add(box(ax - 0.2, y - 0.6, z - 1.51, 0.13, 0.2, 0.08, 0.05), 10);
  return dist();
}, { step: 0.6, defaults: { lamp: '#b8bcc0', mouth: '#8c3c40' } });

// --- Goldenstar Keycap: Wojtek ----------------------------------------------------------------------
// The soldier bear: a broad scowling head with a beret pulled over one side and a cigar in the corner of his mouth.

// The soldier bear: a round scowling head as wide as the key on a low square plinth, round ears at its upper corners,
// a beret flopped over between them, a big wet nose on a heavy muzzle and a cigar in the corner of his mouth.

// The soldier bear: a round scowling head as wide as the key on a low square plinth, round ears at its upper corners,
// a beret flopped over between them, a big wet nose on a heavy muzzle and a cigar in the corner of his mouth.

// The soldier bear: a round scowling head as wide as the key on a low square plinth, round ears at its upper corners,
// a beret flopped over between them, a big wet nose on a heavy muzzle and a cigar in the corner of his mouth.

// The soldier bear: a round scowling head as wide as the key on a low square plinth, round ears at its upper corners,
// a beret flopped over between them, a big wet nose on a heavy muzzle and a cigar in the corner of his mouth.

// The soldier bear: a round scowling head as wide as the key on a low square plinth, round ears at its upper corners,
// a beret flopped over between them, a big wet nose on a heavy muzzle and a cigar in the corner of his mouth.

model('fb3b30ad', 'Goldenstar Keycap', 'Wojtek', 'body muzzle nose eye pupil ear beret badge cigar ember mouth base', { muzzle: 'body', ear: 'body', badge: 'beret', pupil: 'eye', ember: 'cigar', base: 'beret', mouth: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.12, 1.0, 1.0, 0.12, 0.05), 11);
  if (z < 0.1 && dist() > 0.4) return dist();
  // The head, a neck of fur under it, and cheeks that swell out to the sides.
  add(smax(egg(x, y - 0.04, z - 0.8, 0.93, 0.9, 0.74), 0.16 - z, 0.05), 0);
  melt(smax(box(x, y, z - 0.42, 0.94, 0.94, 0.3, 0.26), 0.16 - z, 0.05), 0.2, 0);
  melt(egg(ax - 0.66, y + 0.3, z - 0.74, 0.36, 0.42, 0.42), 0.12, 0);
  if (dist() < 0.08) swell(0.02 * sin(26 * (z * 0.8 - 0.5 * y + 0.4 * ax) + 5 * noise(x * 3, y * 3, z * 3, 3)) * smooth(0.6, 0.78, max(ax, y)));
  // Round ears at the upper corners.
  melt(smax(hypot(ax - 0.76, v - 0.6) - 0.27, abs(n - 0.16) - 0.13, 0.1), 0.05, 5);
  carve(egg(ax - 0.77, v - 0.6, n - 0.32, 0.16, 0.16, 0.12), 0.03, 5);
  if (n > 0) {
    // The scowl: two heavy brows pressed together over deep set eyes.
    carve(egg(ax - 0.44, v - 0.06, n - 0.92, 0.24, 0.15, 0.24), 0.05, 0);
    add(egg(ax - 0.44, v - 0.06, n - 0.65, 0.17, 0.13, 0.15), 3);
    add(ball(ax - 0.42, v - 0.05, n - 0.78, 0.06), 4);
    melt(limb(ax, v, n, 0.15, 0.17, 0.85, 0.74, 0.34, 0.58, 0.105, 0.085), 0.06, 0);
    // Muzzle: a thick bridge, a wide nose, jowls that hang down at the corners of the mouth.
    melt(limb(x, v, n, 0, 0.2, 0.7, 0, -0.14, 0.82, 0.17, 0.2), 0.1, 0);
    melt(egg(x, v + 0.4, n - 0.64, 0.56, 0.35, 0.46), 0.08, 1);
    melt(egg(ax - 0.42, v + 0.54, n - 0.62, 0.24, 0.25, 0.32), 0.07, 1);
    add(egg(x, v + 0.78, n - 0.58, 0.36, 0.16, 0.28), 1);
    carve(tube(ax, v, n, [0, -0.56, 1.05, 0.04, 0.24, -0.62, 1.0, 0.045, 0.46, -0.8, 0.84, 0.06]), 0.03, 10);
    carve(limb(x, v, n, 0, -0.2, 1.12, 0, -0.54, 1.05, 0.026), 0.03, 10);
    add(smax(egg(x, v + 0.15, n - 1.0, 0.31, 0.21, 0.18), v + 0.02, 0.06), 2);
    carve(egg(ax - 0.12, v + 0.19, n - 1.13, 0.055, 0.045, 0.06), 0.01, 10);
    // Cigar.
    const cigar = limb(x, v, n, 0.38, -0.62, 0.74, 0.64, -0.74, 1.0, 0.14);
    if (cigar < dist()) add(cigar, (x - 0.38) * 0.68 - (v + 0.62) * 0.28 + (n - 0.74) * 0.66 > 0.27 ? 9 : 8);
  }
  // The beret leans to the left and flops over the edge.
  const p = x + 0.08, q = y - 0.3 + 0.3 * (z - 1.48), r = z - 1.48 - 0.14 * p + 0.1 * q;
  add(egg(p, q, r, 0.58, 0.52, 0.18), 6);
  add(egg(p + 0.2, q + 0.04, r - 0.09, 0.42, 0.42, 0.16), 6);
  add(min(egg(x - 0.2, v - 0.62, n - 0.8, 0.07, 0.11, 0.08), limb(abs(x - 0.2), v, n, 0.04, 0.6, 0.82, 0.16, 0.69, 0.77, 0.05)), 7);
  return dist();
}, { step: 0.6, defaults: { eye: '#e8c43c', nose: '#1f1c1e', mouth: '#241a1a', ember: '#e86c2c' } });

// --- Goldenstar Keycap: Leo -------------------------------------------------------------------------
// A helmet in the shape of a great cat, its fangs over the brow of the face looking out of its mouth.
// Two more faces sit in the cheek plates.

const LEOFRAME = [0, -1.04, 0.36, -0.86, 0.54, -0.62, 0.66, -0.54, 0.58, -0.38, 0.62, -0.02, 0.44, -0.18, 0.44, -0.5, 0.3, -0.72, 0, -0.88];

model('a297fc72', 'Goldenstar Keycap', 'Leo', 'body cat nose eye pupil fang mane crown frame face side', { mane: 'body', crown: 'body', frame: 'body', nose: 'fang', side: 'face', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(box(x, y, z - 0.64, 0.98, 0.98, 0.66, 0.24), n - 0.4, 0.24), 0);
  // Cheek plates with a face in each side.
  if (ax > 0.7) {
    const p = y + 0.16, q = z - 0.58, d = disc(p, q, 0.42, 0.46);
    carve(max(d, 0.86 - ax), 0.04, 0);
    add(smax(d + 0.04, abs(ax - 0.84) - 0.1, 0.06), 10);
    if (d < 0.05) {
      melt(egg(p, q, ax - 0.84, 0.34, 0.4, 0.18), 0.05, 10);
      melt(limb(p, q, ax, 0, 0.12, 1.0, 0, -0.06, 1.04, 0.045, 0.06), 0.04, 10);
      carve(egg(abs(p) - 0.15, q - 0.08, ax - 1.02, 0.1, 0.06, 0.07), 0.02, 10);
      melt(egg(p, q + 0.2, ax - 1.0, 0.11, 0.05, 0.05), 0.01, 10);
      carve(limb(p, q, ax, -0.1, -0.2, 1.07, 0.1, -0.2, 1.07, 0.014), 0.015, 10);
    }
  }
  if (n > -0.3) {
    // Tufts of mane at the upper corners.
    if (ax > 0.5 && v > 0) { const m = egg(ax - 0.87, v - 0.56, n - 0.18, 0.2, 0.42, 0.3); add(m - 0.03 * sin(v * 26 + ax * 14), 6); }
    // The human face, set back in the mouth.
    carve(max(poly(ax, v, [0, -0.88, 0.3, -0.72, 0.44, -0.5, 0.44, 0.1, 0, 0.1]), 0.2 - n), 0.02, 9);
    if (ax < 0.5 && v < 0.1) {
      add(smax(egg(x, v + 0.36, n - 0.26, 0.46, 0.58, 0.32), v - 0.05, 0.04), 9);
      melt(limb(x, v, n, 0, -0.06, 0.56, 0, -0.3, 0.68, 0.05, 0.08), 0.05, 9);
      melt(egg(ax - 0.08, v + 0.32, n - 0.6, 0.055, 0.05, 0.05), 0.03, 9);
      melt(egg(x, v + 0.78, n - 0.46, 0.18, 0.12, 0.13), 0.06, 9);
      // Full lips.
      add(tube(ax, v, n, [0, -0.52, 0.64, 0.06, 0.08, -0.5, 0.63, 0.06, 0.22, -0.56, 0.5, 0.035]), 9);
      add(egg(ax, v + 0.64, n - 0.58, 0.15, 0.06, 0.08), 9);
    }
    // Cheek plates: a groove follows the frame, studs at both ends.
    if (ax > 0.6 && v < 0.1) {
      carve(max(min(line(ax, v, 0.7, 0.02, 0.76, -0.5, 0.022), line(ax, v, 0.76, -0.5, 0.52, -0.9, 0.022)), -dist() - 0.05), 0.02, 0);
      add(min(hypot(ax - 0.8, v + 0.08, dist()), hypot(ax - 0.76, v + 0.76, dist())) - 0.045, 0);
    }
    // The angular frame round it.
    add(smax(poly(ax, v, LEOFRAME) - 0.015, abs(n - 0.4) - 0.16, 0.05), 8);
    // The cat: flat broad skull, small round eyes wide apart, a blunt muzzle full of pits.
    add(smax(rect(x, v - 0.4, 0.8, 0.48, 0.36), max(n - 0.56 + 0.3 * x * x, -n), 0.24), 1);
    melt(tube(ax, v, n, [0.1, 0.66, 0.58, 0.1, 0.36, 0.68, 0.54, 0.12, 0.6, 0.56, 0.42, 0.1]), 0.06, 1);
    melt(limb(x, v, n, 0, 0.56, 0.58, 0, 0.26, 0.76, 0.15, 0.17), 0.08, 1);
    melt(egg(ax - 0.21, v - 0.07, n - 0.66, 0.29, 0.22, 0.24), 0.04, 1);
    melt(egg(ax - 0.58, v - 0.2, n - 0.36, 0.22, 0.2, 0.18), 0.14, 1);
    carve(egg(ax - 0.44, v - 0.44, n - 0.7, 0.18, 0.14, 0.16), 0.03, 1);
    add(ball(ax - 0.43, v - 0.43, n - 0.54, 0.138), 3);
    add(ball(ax - 0.42, v - 0.43, n - 0.668, 0.045), 4);
    melt(limb(ax, v, n, 0.18, 0.52, 0.66, 0.62, 0.68, 0.46, 0.075), 0.05, 1);
    add(smax(poly(ax, v, [0, 0.34, 0.17, 0.33, 0.13, 0.22, 0.03, 0.12, 0, 0.12]) - 0.015, abs(n - 0.86) - 0.09, 0.04), 2);
    if (material() === 1 && dist() < 0.05 && v < 0.24) { const i = every(ax - 0.2, 3, 0.13), j = every(v - 0.06, 3, 0.11); carve(ball(i, j, dist() - 0.02, 0.028), 0.02, 1); }
    add(limb(ax, v, n, 0.24, -0.02, 0.68, 0.25, -0.32, 0.72, 0.075, 0.015), 5);
    // The crown: a low heart-shaped band over the brow.
    add(smax(poly(ax, v, [0, 0.86, 0.2, 0.98, 0.5, 0.96, 0.72, 0.88, 0.76, 0.99, 0.5, 1.09, 0.2, 1.11, 0, 0.98]) - 0.02, abs(n - 0.2) - 0.24, 0.06), 7);
  }
  return dist();
}, { step: 0.6 });

// --- Gooey Keys: 20XX -------------------------------------------------------------------------------
// A heap of skulls in the shape of a key, each turned its own way and sunk into the ground between them.

/** A skull at (cx, cy, cz), looking along yaw and pitch, k in size, tilted by roll. */
const heapskull = (cx, cy, cz, yaw, pitch, k, roll = 0) => {
  const f = kolkarm(cx, cy, cz, yaw, pitch, 1, 1, 0), c = cos(roll), s = sin(roll);
  return [cx, cy, cz, f[3] * c + f[5] * s, f[4] * c + f[6] * s, f[7] * s, f[5] * c - f[3] * s, f[6] * c - f[4] * s, f[7] * c, f[8], f[9], f[10], k];
};
const HEAP = [
  heapskull(-0.04, 0.12, 0.98, 0.1, 0.95, 0.5, -0.12), heapskull(-0.66, 0.52, 0.86, -0.7, 0.9, 0.48, 0.25), heapskull(0.6, 0.5, 0.94, 0.5, 0.95, 0.46, -0.15), heapskull(-0.02, 0.76, 0.94, 0.1, 1.1, 0.36),
  heapskull(-0.6, -0.36, 0.86, -0.4, 0.75, 0.5, 0.2), heapskull(0.6, -0.26, 0.86, 0.6, 0.8, 0.46, -0.2), heapskull(0.06, -0.62, 0.72, 0.05, 0.6, 0.42), heapskull(-0.86, 0.12, 0.7, -1.2, 0.6, 0.38),
  heapskull(-0.62, -0.82, 0.42, -0.25, 0.5, 0.4, 0.12), heapskull(0.58, -0.78, 0.48, 0.3, 0.5, 0.42, -0.12), heapskull(0.0, -0.93, 0.26, 0, 0.4, 0.34), heapskull(-0.86, -0.9, 0.14, -0.5, 0.3, 0.26), heapskull(0.86, -0.9, 0.16, 0.7, 0.3, 0.28),
  heapskull(0.87, -0.32, 0.36, 1.3, 0.5, 0.38), heapskull(0.84, 0.24, 0.6, 1.45, 0.6, 0.42, 0.1), heapskull(0.93, 0.26, 0.18, 1.5, 0.3, 0.32), heapskull(0.84, 0.78, 0.48, 1.6, 0.5, 0.4),
  heapskull(-0.88, -0.32, 0.34, -1.4, 0.4, 0.36), heapskull(-0.88, 0.6, 0.4, -1.5, 0.3, 0.4), heapskull(0.0, 0.86, 0.6, PI, 0.4, 0.4),
];

model('90aae900', 'Gooey Keys', '20XX', 'body jaw hole ground', { jaw: 'body', hole: 'jaw', ground: 'jaw' }, (x, y, z) => {
  begin();
  const base = cap(x, y, z, 0.72, 0.16, 0, 1.0);
  add(base + (base < 0.1 ? 0.07 * (noise(x * 5, y * 5, z * 5, 2) - 0.5) : 0), 3);
  for (const f of HEAP) {
    const a = x - f[0], b = y - f[1], c = z - f[2], k = f[12];
    if (hypot(a, b, c) - k * 1.15 > dist()) continue;
    const u = (a * f[3] + b * f[4] + c * f[5]) / k, v = (a * f[6] + b * f[7] + c * f[8]) / k, h = (a * f[9] + b * f[10] + c * f[11]) / k, au = abs(u);
    let d = smin(egg(u, v - 0.2, h + 0.08, 0.62, 0.6, 0.74), egg(u, v + 0.28, h - 0.22, 0.44, 0.34, 0.38), 0.18);
    d = smin(d, box(u, v + 0.62, h - 0.26, 0.27, 0.19, 0.24, 0.1), 0.1);
    d = smin(d, limb(au, v, h, 0.1, 0.04, 0.6, 0.42, -0.02, 0.42, 0.09), 0.08);
    const m = v < -0.36 ? 1 : 0;
    add(d * k, m);
    if (h > 0) {
      carve(egg(au - 0.23, v + 0.17, h - 0.62, 0.18, 0.165, 0.26) * k, 0.02, 2);
      carve(egg(u, v + 0.42, h - 0.62, 0.07, 0.1, 0.16) * k, 0.01, 2);
      carve(max(abs(v + 0.62) - 0.03, au - 0.24, 0.3 - h) * k, 0.01, 2);
    }
  }
  return dist();
}, { step: 0.7 });

/** An egg-shaped button half sunk into whatever surface is there already; p and q are measured from its middle. */
const mellyDot = (p, q, a, b, h, m) => add(egg(p, q, dist(), a, b, h), m);

// --- Pretty Petite Crafty: Nakama ------------------------------------------------------------------
// A smooth, rounded bear key: a white button of a muzzle, small eyes level with it, flat round ears.

model('51361e08', 'Pretty Petite Crafty', 'Nakama', 'body rim ear muzzle eye nose blush', { rim: 'body', muzzle: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.36, 1.24, 0.56, 0.5), egg(x, y, z - 0.45, 1.3, 1.3, 0.98), 0.3), 0);
  if (v > 0.2) {
    // Ears: a disc each, with a half moon let into the outer side.
    const p = ax - 0.67, q = v - 0.76, e = hypot(p, q);
    add(smax(e - 0.32, abs(n - 0.06) - 0.1, 0.07), 1);
    add(smax(max(e - 0.25, -0.04 - p * 0.5 - q * 0.86), abs(n - 0.1) - 0.08, 0.03), 2);
  }
  if (n > 0) {
    paint(disc(ax - 0.67, v - 0.04, 0.12, 0.11), 6);
    raise(disc(x, v - 0.09, 0.36), 0.08, 3, 0.1);
    raise(min(disc(x, v - 0.25, 0.06), line(x, v, 0, 0.24, 0, 0.12, 0.03), line(ax, v, 0, 0.13, 0.15, 0.01, 0.032)), 0.04, 5);
    mellyDot(ax - 0.52, v - 0.16, 0.125, 0.125, 0.1, 4);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#17151a', nose: '#17151a', blush: '#f4747c', ear: '#f4f1ec' } });

// --- Klaykaps: Melly ---------------------------------------------------------------------------------
// A marshmallow of a keycap with a scooped top: tiny eyes, stub arms, two feet along the bottom edge.

model('d8d1f97f', 'Klaykaps', 'Melly', 'body arm foot belly eye blush', { arm: 'body', foot: 'arm', belly: 'body', blush: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.94, 0.1, 0.17, 1.22), n - 0.3, 0.1), 0);
  if (n > 0) {
    if (n > 0.15) {
      paint(disc(ax - 0.61, v - 0.06, 0.12, 0.1), 5);
      paint(disc(x, v + 0.6, 0.35, 0.36), 3);
    }
    melt(limb(ax, v, n, 0.84, -0.27, 0.2, 0.55, -0.31, 0.27, 0.12, 0.13), 0.05, 1);
    add(smax(egg(ax - 0.46, v + 0.96, n - 0.28, 0.29, 0.33, 0.2), -1.0 - v, 0.05), 2);
    add(ball(ax - 0.42, v - 0.19, n - 0.32, 0.13), 4);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#17151a' } });

// --- Rath: Keyriboh ------------------------------------------------------------------------------------
// A ball of fur squeezed into a keycap: furrows fanning out from between two round eyes, four clawed green feet.

// A round ball of soft fur squeezed into a keycap: shallow locks fanning out from between two round eyes, four clawed feet.

// A round ball of soft fur squeezed into a keycap: shallow locks fanning out from between two round eyes, four clawed feet.

// A round ball of soft fur squeezed into a keycap: shallow locks fanning out from between two round eyes, four clawed feet.

// A round ball of soft fur squeezed into a keycap: shallow locks fanning out from between two round eyes, four clawed feet.

model('84178f44', 'Rath', 'Keyriboh', 'body eye pupil paw claw', { paw: 'body', claw: 'paw', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.5, 1.2, 0.54, 0.42), ball(x, y - 0.02, z * 1.1 - 0.11, 1.24), 0.24), 0);
  if (dist() < 0.08) {
    // Wavering locks: long ones down the belly, short ones swept up and out over the brow.
    const k = smooth(0.05, 0.4, v), g = 7 * noise(x * 2.2, v * 1.8, n * 2, 7), a = sin(atan2(x, 1.7 - v) * 60 + g), b = sin(atan2(x, v + 0.1) * 24 + g);
    swell(0.022 * smooth(-0.05, 0.4, z) * (a * (1 - k) + b * k * smooth(0.2, 0.5, hypot(x, v))) + 0.03 * (noise(x * 5, v * 3, n * 4, 3) - 0.5));
  }
  if (n > 0) {
    add(ball(ax - 0.38, v - 0.17, n - 0.51, 0.21), 1);
    paint(max(disc(ax - 0.375, v - 0.16, 0.1, 0.105), 0.6 - n), 2);
  }
  if (v < 0) {
    // Upper feet at the sides, lower ones on the front edge, three claws on each.
    const p = ax - 0.84, q = v + 0.38, s = ax - 0.5, w = v + 0.88;
    add(smax(egg(p, q, n - 0.28, 0.24, 0.28, 0.24), 0.75 * abs(p) + 0.66 * q - 0.21, 0.05), 3);
    add(smax(egg(s, w, n - 0.3, 0.23, 0.2, 0.22), 0.75 * abs(s) + 0.66 * w - 0.17, 0.05), 3);
    add(limb(every(p, 3, 0.135), q, n, 0, -0.2, 0.36, 0, -0.29, 0.4, 0.065, 0.05), 4);
    add(limb(every(s, 3, 0.135), w, n, 0, -0.13, 0.4, 0, -0.21, 0.4, 0.062, 0.05), 4);
  }
  return dist();
}, { step: 0.6 });

// --- Yu.Keys: Rami --------------------------------------------------------------------------------------
// A ram in thick wool: a wide flat face with pinprick eyes, stepped horns taller than the key, mitts and hooves.

// A ram in smooth thick wool, scalloped round the edge only: a wide flat face with pinprick eyes, stepped horns
// taller than the key, mitts and hooves.

// A ram in smooth thick wool, scalloped round the edge only: a wide flat face with pinprick eyes, stepped horns
// taller than the key, mitts and hooves.

// A ram in smooth thick wool, scalloped round the edge only: a wide flat face with pinprick eyes, stepped horns
// taller than the key, mitts and hooves.

model('c111f32f', 'Yu.Keys', 'Rami', 'body face eye horn arm foot blush', { arm: 'face', foot: 'horn', blush: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.12, 0.36, 0.24), 0);
  if (dist() < 0.2) {
    // Soft tufts: columns down the sides and the back that fade out on the face of it.
    const s = smooth(0.62, 0.92, ax), t = smooth(0.5, 0.82, v) * (1 - s), b = smooth(-0.62, -0.95, v) * (1 - s) * smooth(1.02, 0.9, ax);
    swell(0.085 * (s * (abs(cos((v + 0.1) * 8.6)) - 0.45) + t * (abs(cos(x * 8.8 + PI / 2)) - 0.4)) + 0.03 * b * (abs(cos(x * 8.8)) - 0.5));
  }
  if (n > 0) {
    // The face, a flat plate like a rice ball: domed brow, wide low cheeks.
    const w = v - 0.02, f = w > 0 ? disc(x, w, 0.8, 0.64) : smax(disc(x, w, 0.8, 0.52), -w - 0.42, 0.1);
    add(smax(f, n - 0.54, 0.1), 1);
    paint(max(disc(ax - 0.58, v + 0.04, 0.14, 0.11), f), 6);
    sink(disc(ax - 0.42, v - 0.13, 0.085, 0.085), 0.05, 2);
    sink(min(disc(x, v + 0.02, 0.06, 0.045), line(x, v, 0, -0.03, 0, -0.16, 0.026)), 0.05, 2);
    // Mitts pointing inwards, hooves split at the top.
    add(limb(ax, v, n, 0.72, -0.63, 0.34, 0.5, -0.61, 0.4, 0.18, 0.08), 4);
    add(smax(egg(ax - 0.38, v + 0.98, n - 0.34, 0.28, 0.22, 0.25), -1.12 - v, 0.05), 5);
    if (abs(ax - 0.38) < 0.12) sink(poly(abs(ax - 0.38), v, [-0.2, -0.84, 0, -0.84, 0.1, -1.01, -0.2, -1.01]), 0.06, 5, 0.01);
  }
  if (v > 0) {
    // Each step of the horn overhangs the next.
    add(smax(limb(ax, v, n, 0.68, 0.44, 0.24, 0.82, 0.76, 0.26, 0.33, 0.34), (v - 0.7) * 0.9 + (ax - 0.8) * 0.44, 0.06), 3);
    add(smax(limb(ax, v, n, 0.76, 0.68, 0.3, 0.84, 0.98, 0.3, 0.3, 0.3), (v - 0.94) * 0.97 + (ax - 0.84) * 0.22, 0.06), 3);
    add(limb(ax, v, n, 0.83, 0.94, 0.3, 0.76, 1.14, 0.34, 0.235, 0.15), 3);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Blank Works: Mooing ------------------------------------------------------------------------------------
// A cow in a cube: a huge pillow of a muzzle, pinhead eyes, baby horns and a belt with a round bell.

// A cow in a soft cube: a huge pillow of a muzzle, pinhead eyes above it, little ears and baby horns right at the
// top corners, and a thin belt with a round bell under the chin.

// A cow in a soft cube: a huge pillow of a muzzle, pinhead eyes above it, little ears and baby horns right at the
// top corners, and a thin belt with a round bell under the chin.

// A cow in a soft cube: a huge pillow of a muzzle, pinhead eyes above it, little ears and baby horns right at the
// top corners, and a thin belt with a round bell under the chin.

// A cow in a soft cube: a huge pillow of a muzzle, pinhead eyes above it, little ears and baby horns right at the
// top corners, and a thin belt with a round bell under the chin.

model('f9ff5cc8', 'Blank Works', 'Mooing', 'body muzzle eye horn ear collar bell slot', { ear: 'body', horn: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, f = 1 + 0.02 * z;
  begin();
  add(smax(smax(smax(box(x * f, y * f, z - 0.4, 1.02, 1.02, 1.08, 0.46), n - 0.64, 0.4), z + 0.5 * y - 1.52, 0.4), -z, 0.05), 0);
  raise(abs(z - 0.42) - 0.08, 0.06, 5, 0.05);
  if (v > 0.3) {
    add(limb(ax, v, n, 0.72, 0.74, 0.34, 0.85, 0.9, 0.34, 0.17, 0.095), 4);
    carve(limb(ax, v, n, 0.75, 0.78, 0.52, 0.83, 0.87, 0.47, 0.07, 0.045), 0.03, 4);
    add(limb(ax, v, n, 0.46, 0.76, 0.46, 0.47, 0.88, 0.49, 0.085, 0.06), 3);
  }
  if (n > 0) {
    mellyDot(ax - 0.38, v - 0.46, 0.095, 0.095, 0.08, 2);
    add(egg(x, v + 0.12, n - 0.52, 0.83, 0.49, 0.4), 1);
    // Nostrils: a low ring round a dimple.
    const r = hypot(ax - 0.52, v + 0.16);
    raise(abs(r - 0.1) - 0.032, 0.035, 1);
    sink(r - 0.06, 0.035, 1);
    const b = ball(x, v + 0.78, n - 0.56, 0.2);
    add(b, 6);
    if (b < 0.03) paint(min(disc(x, v + 0.76, 0.05), line(x, v, 0, -0.77, 0, -1.0, 0.026)), 7);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#17151a', slot: '#3a2a14' } });

// --- Craftkey: Dolly ---------------------------------------------------------------------------------------------
// A big-eyed kitten in a hood drawn tight under the chin: thick piping round the face, toggles, a clip over one ear.

// A big-eyed kitten in a tall round hood drawn tight under the chin: thick piping round the face and down to the hem,
// short round-tipped ears on top, toggles, a clip over one ear.

// A big-eyed kitten in a tall round hood drawn tight under the chin: thick piping round the face and down to the hem,
// short round-tipped ears on top, toggles, a clip over one ear.

// A big-eyed kitten in a tall round hood drawn tight under the chin: thick piping round the face and down to the hem,
// short round-tipped ears on top, toggles, a clip over one ear.

model('296acfc1', 'Craftkey', 'Dolly', 'body trim face white iris pupil nose ear inner collar badge knot clip', { ear: 'face', inner: 'ear', collar: 'trim', badge: 'knot', clip: 'knot', knot: 'trim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(smax(box(x, y - 0.02, z - 0.5, 1.0, 0.98, 1.0, 0.56), n - 0.6, 0.3), egg(x, y, z - 0.3, 1.24, 1.3, 1.2), 0.3), -z, 0.05), 0);
  if (v > 0.2) {
    // Ears poking up through the hood.
    const u = ax - 0.64 - 0.2 * (v - 0.62), w = v - 0.62;
    const e = smax((abs(u) - 0.32 * (1 - w / 0.54)) * 0.85, -w - 0.12, 0.1);
    const t = smax(e, w - 0.36, 0.1);
    add(smax(t, abs(n - 0.34 + 0.2 * w) - 0.14, 0.1), 7);
    paint(max(t + 0.085, 0.34 - 0.2 * w - n), 8);
  }
  if (n > 0) {
    // The opening, its piping and the two ends running down to the hem.
    const q = disc(x, v + 0.06, 0.8, 0.78);
    raise(max(line(ax, v, 0, -0.7, 0, -1.1, 0.42), -1.12 - v), 0.02, 9);
    raise(v > -0.66 ? abs(q - 0.06) - 0.075 : line(ax, v, 0.52, -0.66, 0.4, -1.06, 0.075), 0.08, 1);
    carve(max(q, 0.1 - n), 0.03, 9);
    add(egg(x, v + 0.06, n - 0.4, 0.81, 0.79, 0.36), 2);
    if (q < 0.1) {
      // Cheeks and a small padded muzzle.
      melt(egg(ax - 0.36, v + 0.48, n - 0.58, 0.32, 0.2, 0.15), 0.12, 2);
      melt(egg(ax - 0.09, v + 0.49, n - 0.76, 0.13, 0.09, 0.08), 0.04, 2);
      add(egg(x, v + 0.38, n - 0.8, 0.08, 0.055, 0.065), 6);
      // Big round eyes, half iris, half pupil, with a lash line on top.
      const g = ax - 0.4, w = v + 0.05, f = disc(g, w, 0.25, 0.262);
      raise(max(f - 0.05, 0.02 - w - 0.3 * g), 0.02, 5);
      raise(f, 0.04, 3);
      if (dist() < 0.04) {
        paint(disc(g + 0.03, w - 0.01, 0.222, 0.246), 4);
        paint(disc(g + 0.04, w - 0.01, 0.15, 0.175), 5);
        paint(disc(g + 0.03 + 0.07 * sign(x), w - 0.09, 0.055), 3);
      }
    }
    // Toggles, badge and the clip.
    add(ball(ax - 0.6, v + 0.98, n - 0.44, 0.085), 11);
    add(limb(ax, v, n, 0.6, -0.86, 0.46, 0.56, -0.76, 0.46, 0.04, 0.035), 11);
    add(box(x, v + 0.98, n - 0.46, 0.13, 0.11, 0.09, 0.05), 10);
  }
  if (x > 0.4) {
    add(limb(x, v, n, 0.8, 0.44, 0.42, 0.92, 0.12, 0.42, 0.1, 0.1), 12);
    add(ball(x - 0.88, v - 0.28, n - 0.48, 0.115), 1);
  }
  return dist();
}, { step: 0.7, defaults: { white: '#ece8ec', pupil: '#17151a', nose: '#1f1c22' } });

// --- Matae Keycaps: Pompokey -----------------------------------------------------------------------------------------
// A raccoon dog curled up on a square key, two swept brows over the eyes, ringed tail under the chin, one paw showing its pads.

const POMPOKEY_MASK = [-0.4, 0.02, 0, 0.02, 0.05, 0.14, 0.12, 0.4, 0.42, 0.38, 0.72, 0.25, 0.94, 0.03, 1.02, -0.14, 0.8, -0.24, 0.5, -0.42, 0.26, -0.62, -0.4, -0.62];

model('de70ca36', 'Matae Keycaps', 'Pompokey', 'body mask patch ear inner eye tail stripe paw pad', { patch: 'mask', ear: 'body', inner: 'ear', tail: 'body', stripe: 'mask', paw: 'body', pad: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.1, 0.98, 0.24, 0.16), 0);
  if (dist() < 0.05) swell(0.007 * sin(atan2(x, v + 0.5) * 46 + 9 * noise(x * 2.4, v * 1.2, z * 2, 4)) * noise(x * 5, v * 2, z * 3, 6));
  if (v > 0.4) {
    // Cupped ears on the corners.
    const p = (ax - 0.7) * 0.9 - (v - 0.76) * 0.42, q = (v - 0.76) * 0.9 + (ax - 0.7) * 0.42, e = disc(p, q, 0.24 - 0.14 * max(0, q), 0.3);
    melt(smax(e, abs(n - 0.02) - 0.16, 0.1), 0.04, 3);
    carve(egg(p + 0.05, q + 0.07, n - 0.24, 0.16, 0.2, 0.26), 0.04, 4);
  }
  if (n > 0) {
    const m = poly(ax, v, POMPOKEY_MASK);
    raise(m, 0.09, 1, 0.08);
    // Hollows under the brows, the eyes set in them, the snout between.
    if (m < 0.1) {
      paint(max(m + 0.05, disc(ax - 0.52, v + 0.1, 0.4, 0.17)), 2);
      carve(egg(ax - 0.44, v + 0.16, n - 0.42, 0.34, 0.15, 0.17), 0.1, 2);
      melt(egg(x, v + 0.36, n - 0.3, 0.24, 0.26, 0.22), 0.12, 1);
    }
    add(ball(ax - 0.36, v + 0.17, n - 0.31, 0.105), 5);
  }
  if (v < 0.1) {
    // The tail comes round from the left: pale edge, dark ring, pale ring, dark tip.
    const t = tube(x, v, n, [-0.8, -0.6, 0.18, 0.37, -0.42, -0.68, 0.26, 0.35, -0.08, -0.76, 0.36, 0.25, 0.22, -0.72, 0.46, 0.11]);
    if (t < 0.06) {
      const g = x - 0.25 * (v + 0.6), a = g < -0.98 ? 7 : g < -0.55 ? 6 : g < -0.14 ? 7 : 6;
      const edge = min(abs(g + 0.98), abs(g + 0.55), abs(g + 0.14));
      add(t - 0.008 * sin(v * 60 - 14 * x) + 0.03 * smooth(0.05, 0, edge), a);
    } else add(t, 6);
    const p = x - 0.67, q = v + 0.68;
    add(egg(p, q, n - 0.26, 0.4, 0.37, 0.3), 8);
    if (n > 0.3) {
      raise(smax(disc(p, q + 0.09, 0.2, 0.16), -q - 0.21, 0.05), 0.045, 9);
      const a = atan2(p, q + 0.05), i = clamp(round(a / 0.62), -2, 2) * 0.62;
      raise(disc(p * cos(i) - (q + 0.05) * sin(i), p * sin(i) + (q + 0.05) * cos(i) - 0.265, 0.07, 0.085), 0.045, 9);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1a181c' } });

// --- 2Tcraft: Leo ---------------------------------------------------------------------------------------------------------
// A lion cub with a flower of a mane: broad puffy face, curled ears, tall shiny eyes and a wide double smile.

const LEO_MANE = (() => { const p = []; for (let i = 0; i < 14; i++) { const a = (i * 2 * PI) / 14, c = sin(a), s = cos(a), r = (abs(c) ** 3 + abs(s) ** 3) ** (-1 / 3); p.push(0.86 * r * c, 0.86 * r * s); } return p; })();

model('318443fa', '2Tcraft', 'Leo', 'body mane face ear eye iris shine nose mouth foot toe', { mane: 'body', foot: 'body', toe: 'ear', ear: 'mane', nose: 'ear', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v + 0.03;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.12, 0, 1.0), n - 0.06, 0.06), 0);
  // Petals round the edge.
  let d = 9;
  for (let i = 0; i < LEO_MANE.length; i += 2) d = min(d, hypot(x - LEO_MANE[i], w - LEO_MANE[i + 1]) - 0.2);
  add(smax(min(d, rect(x, w, 0.76, 0.76, 0.3)), abs(n - 0.24) - 0.16, 0.08), 1);
  if (n > 0) {
    // The face, a pillow with full cheeks.
    const f = rect(x * (1 + 0.08 * (v - 0.05)), v - 0.04, 0.82, 0.73, 0.44);
    add(smax(f, egg(x, v - 0.03, n - 0.1, 1.25, 1.15, 0.66), 0.14), 2);
    // Ears like a curled leaf, open towards the brow.
    const p = ax - 0.64, q = v - 0.53, e = hypot(p, q);
    add(smax(e - 0.29, abs(n - 0.54) - 0.17, 0.14), 3);
    carve(egg(p + 0.09, q + 0.1, n - 0.76, 0.17, 0.17, 0.2), 0.04, 3);
    if (dist() < 0.3 && n > 0.4) {
      const s = ax - 0.47, t = v - 0.04;
      sink(max(abs(hypot(ax - 0.23, (v + 0.24) * 1.4) - 0.23) - 0.028, v + 0.24), 0.04, 8, 0.02);
      raise(disc(s, t, 0.145, 0.205), 0.03, 4);
      if (dist() < 0.05) {
        paint(disc(s, t, 0.1, 0.155), 5);
        paint(min(disc(s + 0.02 * sign(x), t - 0.055, 0.045), disc(s - 0.02 * sign(x), t + 0.07, 0.024)), 6);
      }
      mellyDot(x, v + 0.13, 0.06, 0.05, 0.05, 7);
    }
  }
  if (v < -0.6) {
    add(egg(ax - 0.6, v + 1.05, n - 0.14, 0.2, 0.17, 0.24), 9);
    add(egg(every(ax - 0.6, 3, 0.125), v + 1.15, n - 0.27, 0.06, 0.06, 0.09), 10);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b1a20', iris: '#1b1a20', shine: '#f8f6f4' } });

// --- Sandun: Sugar --------------------------------------------------------------------------------------------------------------
// A long-tailed tit as round as a snowball: eyes and beak close together near the top, folded wings, twig feet at the hem.

// A long-tailed tit as round as a snowball, narrower at the head: small eyes and beak close together near the top,
// a wing folded against each side, twig feet at the hem.

// A long-tailed tit as round as a snowball, narrower at the head: small eyes and beak close together near the top,
// a wing folded against each side, twig feet at the hem.

// A long-tailed tit as round as a snowball, narrower at the head: small eyes and beak close together near the top,
// a wing folded against each side, twig feet at the hem.

model('47e72f42', 'Sandun', 'Sugar', 'body belly eye beak foot', { belly: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A fat body with the head growing out of the top of it.
  add(smax(smax(box(x, y, z - 0.3, 1.0, 1.0, 0.98, 0.62), egg(x, y + 0.02, z - 0.2, 1.17, 1.2, 1.06), 0.3), -z, 0.05), 0);
  melt(egg(x, y - 0.14, z - 0.86, 0.76, 0.72, 0.62), 0.3, 0);
  // Wings folded against the sides.
  melt(egg(ax - 0.88, y - 0.2, z - 0.56 + 0.25 * (y - 0.2), 0.16, 0.52, 0.34), 0.1, 0);
  if (n > 0) {
    paint(disc(x, v + 0.3, 0.62, 0.52), 1);
    const p = ax - 0.5;
    raise(min(line(p, v, 0, -0.9, -0.14, -0.74, 0.036), line(p, v, 0, -0.94, 0, -0.68, 0.036), line(p, v, 0, -0.9, 0.14, -0.74, 0.036)), 0.045, 4);
    mellyDot(ax - 0.29, v - 0.52, 0.088, 0.088, 0.07, 2);
    add(egg(x, v - 0.53, dist(), 0.115, 0.068, 0.12), 3);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b1a1e', beak: '#2a282c', foot: '#2a282c' } });

// --- Matae Keycaps: Nezukey ------------------------------------------------------------------------------------------------------------
// A little animal wrapped in a shawl: the face looks out of an arch of cord with cat ears, both hands on the knot.

// A little animal wrapped in a smooth shawl: the face looks out of an arch of cord with small cat ears, both hands on the knot.

// A little animal wrapped in a smooth shawl: the face looks out of an arch of cord with small cat ears, both hands on the knot.

model('3ad125fa', 'Matae Keycaps', 'Nezukey', 'body hood face eye nose scarf paw arm', { hood: 'body', nose: 'face', scarf: 'hood', arm: 'face', paw: 'scarf' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A barrel with its front end cut off at a slant.
  const e = smax(cap(x, y, z, 0.94, 0.2, 0, 1.4), (z - 1.3 + 0.55 * x * x + 0.1 * max(0, y)) * 0.86, 0.16);
  add(smax(e, n - 0.36, 0.05), 0);
  // The cord follows the arch only; along the bottom hem there is none.
  const s = smax((ax - 1 + 0.045 * z) * 0.98, (z - 1.3 + 0.55 * x * x + 0.1 * max(0, y)) * 0.86, 0.16);
  add(smax(hypot(s + 0.02, n - 0.38) - 0.08, -1.0 - y, 0.04), 1);
  if (v > 0.2) {
    // Ears are small loops of the same cord.
    const p = (ax - 0.56) * 0.8 - (v - 0.6) * 0.6, q = (v - 0.6) * 0.8 + (ax - 0.56) * 0.6, t = tri(p, q, 0.15);
    add(smax(t - 0.055, abs(n - 0.36) - 0.08, 0.06), 1);
    carve(max(t + 0.03, 0.34 - n), 0.02, 0);
  }
  if (n > 0) {
    const f = smax(smax(egg(x, v + 0.1, n - 0.2, 1.0, 0.92, 0.36), e + 0.06, 0.06), -0.52 - v, 0.05);
    add(f, 2);
    if (f < 0.2) {
      melt(egg(x, v + 0.12, n - 0.48, 0.3, 0.24, 0.13), 0.16, 2);
      mellyDot(x, v + 0.08, 0.08, 0.075, 0.04, 4);
      mellyDot(ax - 0.42, v - 0.18, 0.11, 0.11, 0.09, 3);
    }
    // The knot and its two loops.
    add(limb(ax, v, n, 0.88, -0.5, 0.4, 0.08, -0.58, 0.5, 0.08), 5);
    add(ball(x, v + 0.59, n - 0.54, 0.12), 5);
    add(limb(ax, v, n, 0.05, -0.66, 0.52, 0.18, -0.88, 0.48, 0.06, 0.115), 5);
    carve(limb(ax, v, n, 0.11, -0.78, 0.66, 0.18, -0.9, 0.64, 0.02, 0.05), 0.02, 5);
    // Hands: a row of four fingers over a pale sleeve.
    add(egg(ax - 0.67, v + 0.94, n - 0.34, 0.29, 0.22, 0.21), 7);
    add(egg(ax - 0.68, v + 0.72, n - 0.4, 0.29, 0.13, 0.16), 6);
    melt(limb(every(ax - 0.68, 4, 0.13), v, n, 0, -0.66, 0.48, 0, -0.8, 0.5, 0.076, 0.076), 0.03, 6);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1f2226' } });

// --- Namong: Phantory ---------------------------------------------------------------------------
// A little ghost under a bedsheet: cat ears, two stubby arms, folds round the hem, and a round window
// with a fringe and a face like a mask.

model('2b640d87', 'Namong', 'Phantory', 'body rim face eye mouth ear', { rim: 'eye', face: 'body', mouth: 'eye', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 1.08, 0.36, 0.3), 0);
  melt(egg(x, v - 0.16, n - 0.02, 0.92, 0.78, 0.56), 0.24, 0);
  // Folds that widen towards the hem.
  if (z < 0.8 && dist() < 0.2) { const a = atan2(y, x); swell(0.034 * smooth(0.85, 0.3, z) * smooth(-0.1, 0.2, z) * (sin(a * 12 + 0.6) + 0.4 * sin(a * 17 + 2))); }
  melt(limb(ax, v, n, 0.58, 0.64, 0.22, 0.73, 0.93, 0.26, 0.26, 0.08), 0.05, 5);
  melt(egg(ax - 0.8, v + 0.5, n - 0.4, 0.22, 0.21, 0.22), 0.07, 0);
  if (n > 0.1) {
    const w = v - 0.16, pane = rect(x * (1 + 0.24 * w), w, 0.68, 0.48, 0.4);
    melt(hypot(max(pane, -0.02) - 0.04, n - 0.5) - 0.06, 0.12, 0);
    carve(max(pane, 0.36 - n), 0.05, 1);
    // The mask, with a fringe that ends in soft waves.
    const fringe = w - 0.36 - 0.022 * cos(x * 14 + 0.5) + 0.22 * x * x;
    add(smax(egg(x, w, n - 0.08, 0.94, 0.8, 0.52), max(pane + 0.085, fringe), 0.05), 2);
    carve(egg(ax - 0.37, w + 0.02, n - 0.62, 0.125, 0.145, 0.16), 0.02, 3);
    carve(max(egg(x, w + 0.17, n - 0.62, 0.16, 0.1, 0.13), -w - 0.19), 0.02, 4);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1a191d' } });

// --- Kuco: Zero ---------------------------------------------------------------------------------
// A stocky little figure, all head: a mop of thick locks, a headband pulled down to the eyes,
// a T-shirt, and big round shoes.

/** What the two figures have in common: face, eyes, arms, trousers and shoes, stood in the leaning frame. */
const kucoFigure = (x, ax, v, n, fv, ev, skin, eye, pants, shoe, sole) => {
  add(egg(x, v - fv, n - 0.14, 0.8, 0.39, 0.6), skin);
  if (n > 0) paint(disc(ax - 0.3, v - ev, 0.135, 0.13), eye);
  add(tube(ax, v, n, [0.9, -0.2, 0.02, 0.1, 0.94, -0.46, 0.1, 0.1, 0.92, -0.6, 0.16, 0.13]), skin);
  add(box(x, v + 0.64, n - 0.02, 0.66, 0.24, 0.46, 0.18), pants);
  if (n > 0.2 && material() === pants) paint(max(ax - 0.012, -v - 0.95), eye);
  const foot = disc(ax - 0.55, n - 0.24, 0.42, 0.45);
  add(smax(egg(ax - 0.55, v + 0.86, n - 0.22, 0.4, 0.28, 0.43), -v - 0.9, 0.03), shoe);
  add(smax(foot, abs(v + 0.93) - 0.075, 0.05), sole);
};

model('e7b9772', 'Kuco', 'Zero', 'body hair band skin eye trim pants shoe sole tuft', { trim: 'band', sole: 'band', tuft: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.06, n = Z * C - y * S;
  const far = box(x, v - 0.02, n + 0.02, 1.1, 1.08, 0.94, 0.4);
  if (far > 0.15) return far;
  begin();
  if (v < 0.6) {
    add(box(x, y - 0.1, z - 0.3, 0.66, 0.7, 0.32, 0.2), 0);
    // T-shirt with short sleeves, loose at the hem.
    add(smax(box(x, v + 0.3, n - 0.02, 0.8, 0.36, 0.48, 0.3), -v - 0.56 - 0.05 * sin(x * 5 + 1), 0.05), 0);
    melt(limb(ax, v, n, 0.74, -0.06, 0.0, 0.9, -0.24, 0.02, 0.17, 0.145), 0.05, 0);
    add(smax(limb(ax, v, n, 0.88, -0.24, 0.02, 0.92, -0.3, 0.03, 0.165), abs(v + 0.27) - 0.035, 0.02), 5);
    kucoFigure(x, ax, v, n, 0.1, 0.13, 3, 4, 6, 7, 8);
    add(egg(ax - 0.76, v - 0.12, n - 0.12, 0.1, 0.24, 0.24), 9);
    add(smax(disc(x, n - 0.03, 0.95, 0.76), abs(v + 0.13 * x * x - 0.32) - 0.075, 0.04), 2);
  } else add(v - 0.48, 0);
  // Locks as thick as fingers, falling from the crown on all sides and ending at different heights.
  if (v < -0.1) add(0.14 - v, 1);
  else {
    const a = atan2(x, n + 0.4) + 0.06, s = PI / 10, i = round(a / s), c = abs(cos((a / s) * PI)), end = 0.36 + 0.07 * sin(i * 2.3) - 0.05 * abs(x) + 0.14 * (1 - c);
    const mop = smax(egg(x, v - 0.38, n, 0.98, 0.72, 0.76), v - 0.92, 0.3);
    add(smax(mop - 0.11 * sqrt(c), end - v, 0.14), 1);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#1f1d22' } });

// --- Kuco: Tina ---------------------------------------------------------------------------------
// Zero's sister, in a trucker cap worn low and a little askew, with a knotted scarf and a zipped jacket.

model('e671697f', 'Kuco', 'Tina', 'body crown left right brim stud scarf skin eye stripe zip hem pants shoe sole', { left: 'crown', right: 'brim', stud: 'crown', hem: 'pants', zip: 'stud', sole: 'stripe' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.06, n = Z * C - y * S;
  const far = box(x, v - 0.02, n - 0.05, 1.1, 1.08, 0.98, 0.3);
  if (far > 0.15) return far;
  begin();
  if (v < 0.55) {
    add(box(x, y - 0.1, z - 0.3, 0.66, 0.7, 0.32, 0.2), 0);
    add(smax(box(x, v + 0.32, n - 0.02, 0.8, 0.34, 0.48, 0.3), -v - 0.5, 0.05), 0);
    melt(limb(ax, v, n, 0.74, -0.06, 0.0, 0.88, -0.28, 0.02, 0.17, 0.14), 0.05, 0);
    if (n > 0.1 && v < 0) {
      paint(line(ax, v, 0.56, -0.2, 0.74, -0.5, 0.035), 9);
      add(box(x - 0.02, v + 0.38, n - 0.5, 0.09, 0.2, 0.06, 0.03), 10);
      paint(max(min(abs(abs(v + 0.36) - 0.06) - 0.018, abs(ax - 0.02) - 0.012), 0.54 - n), 8);
    }
    add(smax(rect(x, n, 0.78, 0.52, 0.28), abs(v + 0.53) - 0.05, 0.04) - 0.014 * cos(x * 40), 11);
    kucoFigure(x, ax, v, n, 0.03, 0.05, 7, 8, 12, 13, 14);
    if (n > 0) add(smax(poly(x, v, [0.44, 0.12, 0.96, 0.16, 0.9, -0.12, 0.72, -0.3]) - 0.02, abs(n - 0.54 + 0.3 * (x - 0.6)) - 0.12, 0.08), 6);
  } else add(v - 0.42, 0);
  // Cap: a tall crown of three panels, studs on the seams, and a brim that bends down at both ends.
  if (v < -0.2) add(-0.05 - v, 1);
  else {
    const q = x - 0.12, r = v - 0.4, top = smax(box(x, v - 0.6, n + 0.02 + 0.22 * max(0, r), 0.95 - 0.16 * max(0, r), 0.41, 0.72, 0.26), egg(x, v - 0.3, n + 0.1, 1.12, 0.76, 1.06), 0.1);
    add(top, q > 0.5 ? 3 : q < -0.5 ? 2 : 1);
    if (dist() < 0.04 && n > -0.2 && v > 0.3) sink(abs(abs(q) - 0.5) - 0.012, 0.03, 1, 0.01);
    if (v > 0.7) add(min(ball(x + 0.38, v - 0.96, n - 0.2, 0.07), ball(x - 0.14, v - 1.0, n - 0.2, 0.07), ball(x - 0.62, v - 0.94, n - 0.2, 0.07)), 5);
    const u = v - 0.44 + 0.13 * smooth(0.6, 1.0, n) + 0.44 * x * x - 0.06 * x;
    add(smax(disc(x, n - 0.3, 0.99, 0.72), abs(u) - 0.055, 0.05) * 0.75, 4);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#1f1d22' } });

// --- meof: BUNN ---------------------------------------------------------------------------------
// A television with rabbit ears, a lightning bolt on each, little fists on its sides and two feet
// sticking out in front. What is on the screen changes with every colorway.

const bunnBolt = [0.05, 0.2, -0.12, -0.035, -0.01, -0.035, -0.05, -0.2, 0.12, 0.035, 0.01, 0.035];

model('edd8958d', 'meof', 'BUNN', 'body rim ear bolt hand foot screen', { rim: 'body', ear: 'body', foot: 'hand' }, (x, y, z) => {
  const ax = abs(x), t = (z - 1.0) * 0.98 - y * 0.2, u = y * 0.98 + (z - 1.0) * 0.2, side = sign(x);
  begin();
  add(smax(cap(x, y, z, 0.84, 0.24, 0, 1.4), t - 0.02, 0.12), 0);
  // The front of the set is a plate of its own.
  add(smax(rect(x, u, 0.86, 0.86, 0.26), abs(t - 0.02) - 0.09, 0.08), 1);
  if (t > 0) {
    const pane = rect(x, u + 0.17, 0.66, 0.5, 0.17);
    melt(hypot(max(pane, 0) - 0.05, t - 0.1) - 0.035, 0.05, 1);
    carve(max(pane, 0.03 - t), 0.03, 1);
    add(smax(egg(x, u + 0.17, t + 0.3, 2.2, 1.8, 0.4), pane + 0.02, 0.03), 6);
  }
  // Ears, standing up behind the screen and facing you.
  const e = (y - 0.38) * 0.5 + (z - 1.1) * 0.866, d = (z - 1.1) * 0.5 - (y - 0.38) * 0.866, p = x - side * 0.47;
  add(smax(rect(p, e - 0.3, 0.24, 0.48, 0.21), abs(d) - 0.12, 0.08), 2);
  add(max(poly(p, e - 0.38, bunnBolt) - 0.02, abs(d - 0.12) - 0.05), 3);
  add(egg(x, u - 0.78, t - 0.12, 0.12, 0.1, 0.09), 4);
  // Arms: two puffs of sleeve and a mitten.
  add(min(egg(ax - 0.9, y - 0.1, z - 0.74, 0.14, 0.14, 0.13), egg(ax - 0.96, y + 0.08, z - 0.67, 0.15, 0.13, 0.16), egg(ax - 1.0, y + 0.3, z - 0.58, 0.15, 0.18, 0.17), ball(ax - 1.06, y + 0.22, z - 0.72, 0.09)), 4);
  add(smax(hypot(ax - 0.46, z - 0.56) - 0.17 + 0.12 * (y + 0.9), -1.17 - y, 0.05), 5);
  return dist();
}, { step: 0.65 });

// --- Omega Keycaps: Oreo ------------------------------------------------------------------------
// A cross little raccoon in a flying cap: heavy goggles pushed up like a second pair of ears, a badge
// between them, angry brows, a big pale muzzle and a plaster on one cheek.

const oreoBadge = [-0.34, -0.17, 0.34, -0.17, 0.2, 0.2, -0.2, 0.2];

model('68b21986', 'Omega Keycaps', 'Oreo', 'body helmet face patch brow white eye muzzle nose goggle lens badge skull tape ear line', { patch: 'brow', white: 'muzzle', badge: 'muzzle', ear: 'face', tape: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(box(x, y, z - 0.36, 1.0, 1.0, 0.46, 0.3), n - 0.16, 0.2), 0);
  roundEar(ax, y, z, 0.93, 0.12, 0.96, 0.25, 14, 7);
  if (n > -0.4) {
    // Helmet, open over the face, with a flap down each cheek.
    const open = disc(x, v + 0.42, 0.79, 0.88);
    add(smax(smax(egg(x, v + 0.06, n - 0.02, 0.92, 0.86, 0.64), -open, 0.05), -v - 0.42 - 0.3 * ax, 0.05), 1);
    add(egg(x, v + 0.2, n - 0.04, 0.85, 0.74, 0.6), 2);
    melt(egg(ax - 0.42, v + 0.46, n - 0.26, 0.42, 0.36, 0.34), 0.12, 2);
    if (n > 0.1) {
      if (material() === 2) {
        if (dist() < 0.05) swell(0.02 * noise(x * 16, v * 16, n * 9, 4));
        paint(poly(ax, v, [0, 0.2, 0.1, 0.45, 0, 0.5]), 4);
        paint(line(ax, v, 0.66, -0.4, 0.86, -0.5, 0.07), 4);
      }
      paint(disc(ax - 0.48, v + 0.17, 0.31, 0.27), 3);
      add(egg(ax - 0.45, v + 0.18, n - 0.5, 0.2, 0.2, 0.15), 5);
      add(egg(ax - 0.44, v + 0.185, n - 0.55, 0.145, 0.15, 0.13), 6);
      add(min(limb(ax, v, n, 0.17, -0.07, 0.6, 0.44, 0.09, 0.52, 0.1, 0.095), limb(ax, v, n, 0.44, 0.09, 0.52, 0.72, 0.2, 0.28, 0.095, 0.05)), 4);
      melt(egg(ax - 0.15, v + 0.56, n - 0.52, 0.32, 0.26, 0.26), 0.05, 7);
      add(egg(x, v + 0.33, n - 0.76, 0.15, 0.1, 0.1), 8);
      if (material() === 7) paint(max(abs(hypot(x, v + 0.79) - 0.17) - 0.022, -v - 0.72), 15);
      // Plaster.
      const p = (x - 0.62) * 0.9 + (v + 0.52) * 0.4, q = (v + 0.52) * 0.9 - (x - 0.62) * 0.4;
      add(max(min(rect(p, q, 0.17, 0.06, 0.04), rect(p, q, 0.06, 0.17, 0.04)), abs(n - 0.52) - 0.09), 13);
    }
    // Goggles.
    const gx = (ax - 0.64) * 0.92 + (v - 0.78) * 0.38, gv = (v - 0.78) * 0.92 - (ax - 0.64) * 0.38, gn = n - 0.42 + 0.3 * (ax - 0.64);
    add(min(smax(rect(gx, gv, 0.32, 0.43, 0.2), abs(gn) - 0.12, 0.08), smax(rect(gx, gv, 0.27, 0.38, 0.17), abs(gn - 0.12) - 0.1, 0.08)), 9);
    add(smax(rect(gx, gv, 0.18, 0.29, 0.13), abs(gn - 0.2) - 0.08, 0.05), 10);
    add(smax(poly(x, v - 0.72, oreoBadge) - 0.03, abs(n - 0.52 + 0.3 * (v - 0.72)) - 0.12, 0.05), 11);
    if (n > 0.4) {
      const k = min(disc(x, v - 0.76, 0.16, 0.13), rect(x, v - 0.63, 0.1, 0.07, 0.02));
      add(max(k, abs(n - 0.64 + 0.3 * (v - 0.72)) - 0.05), 12);
      if (material() === 12) paint(disc(ax - 0.07, v - 0.74, 0.048), 15);
    }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1c1a20', line: '#4a4248', nose: '#1f1d22' } });

// --- SodieCaps: Catnap --------------------------------------------------------------------------
// A cat tucked up in bed: arms behind its head, flat button eyes, and a blanket with the edge turned
// down and two feet poking up at the bottom.

// A cat tucked up in bed: a soft pillow of a head as wide as the key with broad ears at its corners, arms alongside,
// big round button eyes, and a thick blanket with the edge turned down and two feet poking up at the bottom.

// A cat tucked up in bed: a soft pillow of a head as wide as the key with broad ears at its corners, arms alongside,
// big round button eyes, and a thick blanket with the edge turned down and two feet poking up at the bottom.

// A cat tucked up in bed: a soft pillow of a head as wide as the key with broad ears at its corners, arms alongside,
// big round button eyes, and a thick blanket with the edge turned down and two feet poking up at the bottom.

model('1d8abb7f', 'SodieCaps', 'Catnap', 'body ear eye pupil nose cuff blanket', { ear: 'body', nose: 'ear', cuff: 'blanket' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.34, 1.12, 0.32, 0.24), z + 0.62 * y - 1.22, 0.3), v < -0.26 - 0.1 * x * x ? 6 : 0);
  // Head, ears at the corners, and the arms alongside.
  melt(smax(egg(x, v - 0.32, n - 0.1, 1.06, 0.84, 0.52), rect(x, v - 0.32, 0.9, 0.58, 0.32), 0.18), 0.1, 0);
  const e = poly(ax, v, [0.34, 0.72, 0.88, 0.62, 0.72, 0.98]) - 0.1;
  melt(smax(e, abs(n - 0.2) - 0.2, 0.12), 0.1, 0);
  add(limb(ax, v, n, 0.94, 0.42, 0.1, 0.94, -0.06, 0.2, 0.12, 0.16), 0);
  if (n > 0) {
    if (material() === 0) paint(max(poly(ax, v, [0.44, 0.74, 0.8, 0.67, 0.7, 0.93]) - 0.045, 0.2 - n), 1);
    raise(disc(ax - 0.38, v - 0.4, 0.235, 0.23), 0.045, 2, 0.02);
    if (material() === 2) paint(disc(ax - 0.38, v - 0.4, 0.14, 0.14), 3);
    if (disc(x, v - 0.26, 0.16) < 0) raise(poly(ax, v, [0, 0.19, 0.085, 0.31, 0, 0.31]) - 0.025, 0.05, 4);
    // Blanket.
    const w = v + 0.1 * x * x;
    melt(smax(box(x, v + 0.66, n - 0.1, 0.97, 0.5, 0.46, 0.28), w + 0.3, 0.06), 0.03, 6);
    melt(egg(ax - 0.6, v + 0.88, n - 0.44, 0.28, 0.24, 0.24), 0.12, 6);
    add(smax(box(x, v + 0.26, n - 0.1, 1.02, 0.6, 0.53, 0.26), abs(w + 0.34) - 0.155, 0.12), 5);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#1c1a1f' } });

// --- Jibii: Ung Ing' ----------------------------------------------------------------------------
// A chubby cat in a quilted suit: a big smooth head with hanging cheeks, short thick ears, one paw raised,
// a bell on its collar and its tail laid along the back edge.

model('4373f715', 'Jibii', 'Ung Ing\'', 'body head earl earr eye blush nose dot paw toe collar bell sole tail tip', { earr: 'earl', toe: 'earl', nose: 'dot', dot: 'blush', paw: 'head', bell: 'collar', tail: 'body', tip: 'tail', sole: 'blush' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const far = box(x, v, n - 0.06, 1.12, 1.14, 0.9, 0.4);
  if (far > 0.15) return far;
  begin();
  add(wedge(x, y, z, 0.86, 0.28, 0.95, 0.14, 0.24), 0);
  // Quilting: plump pads that sink into each other, two of them the legs.
  let d = min(egg(ax - 0.74, v - 0.12, n + 0.02, 0.29, 0.5, 0.32), egg(ax - 0.6, v + 0.68, n - 0.08, 0.36, 0.4, 0.32));
  d = min(d, egg(x, v + 0.68, n - 0.1, 0.34, 0.36, 0.34));
  melt(d, 0.1, 0);
  add(egg(ax - 0.76, v + 0.93, n - 0.22, 0.15, 0.09, 0.16), 12);
  add(smax(tube(x, v, n, [-0.68, 0.76, 0.04, 0.24, 0.1, 0.8, 0.02, 0.24, 0.62, 0.74, -0.06, 0.22]), v - 0.98, 0.1), x < -0.46 ? 14 : 13);
  if (n > -0.2) {
    // Head: a dome over cheeks as broad as the shoulders.
    let h = smin(egg(x, v - 0.36, n - 0.34, 0.6, 0.48, 0.46), egg(ax - 0.33, v - 0.04, n - 0.4, 0.4, 0.32, 0.38), 0.22);
    h = smin(h, egg(x, v + 0.0, n - 0.52, 0.32, 0.24, 0.26), 0.12);
    add(h, 1);
    add(limb(ax, v, n, 0.42, 0.66, 0.36, 0.56, 1.0, 0.3, 0.2, 0.03), x < 0 ? 2 : 3);
    if (n > 0.2) {
      if (material() === 1) {
        paint(disc(ax - 0.5, v - 0.03, 0.17, 0.14), 5);
        paint(disc(ax - 0.16, v - 0.54, 0.075, 0.06), 7);
        paint(poly(ax, v, [0, -0.02, 0.08, 0.09, 0, 0.13]), 6);
      }
      add(egg(ax - 0.29, v - 0.22, n - 0.76, 0.085, 0.1, 0.06), 4);
      // Collar with a round bell, and the beckoning paw.
      add(tube(x, v, n, [-0.5, -0.3, 0.42, 0.08, -0.1, -0.4, 0.54, 0.085, 0.3, -0.36, 0.52, 0.085, 0.62, -0.22, 0.36, 0.08]), 10);
      add(egg(x - 0.02, v + 0.52, n - 0.54, 0.17, 0.17, 0.11), 11);
      carve(ball(x - 0.02, v + 0.52, n - 0.69, 0.11), 0.03, 11);
      add(egg(x + 0.6, v + 0.46, n - 0.46, 0.25, 0.25, 0.25), 8);
      add(egg(every(x + 0.58, 3, 0.15), v + 0.28, n - 0.6, 0.078, 0.085, 0.08), 9);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a1f' } });

// --- Namong: Tory -------------------------------------------------------------------------------
// A rabbit in a hooded suit, headphones on: tall round ears, a swoop of a visor over the face,
// both paws held up to show the pads, and an oval belly.

model('b1661d44', 'Namong', 'Tory', 'body face visor ear inner phone core eye nose muzzle pad belly', { visor: 'inner', core: 'inner', nose: 'inner', belly: 'inner', phone: 'ear', pad: 'muzzle', muzzle: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.16, 1.05, 0.2, 0.14), 0);
  melt(egg(x, v - 0.02, n - 0.02, 0.88, 0.88, 0.54), 0.12, 0);
  // Ears.
  const e = v - 0.95, eu = ax - 0.42 - 0.08 * e;
  add(smax(rect(eu, e, 0.25, 0.42, 0.24), abs(n - 0.12) - 0.13, 0.1), 3);
  add(max(rect(eu, e + 0.1, 0.115, 0.31, 0.11), abs(n - 0.24) - 0.05), 4);
  // Headphones, facing sideways.
  const h = hypot(v - 0.12, n - 0.14);
  add(smax(h - 0.34, abs(ax - 0.93) - 0.085, 0.06), 5);
  add(smax(h - 0.19, abs(ax - 1.0) - 0.07, 0.05), 6);
  if (n > 0) {
    const pane = rect(x, v - 0.02, 0.72, 0.52, 0.42);
    carve(max(pane, 0.2 - n), 0.08, 0);
    add(smax(egg(x, v + 0.02, n - 0.06, 0.84, 0.64, 0.54), pane + 0.03, 0.05), 1);
    // Visor: a crescent with a dip in the middle.
    const low = v - 0.5 + 0.72 * x * x + 0.09 * smooth(0.34, 0, abs(x + 0.04));
    add(smax(smax(egg(x, v - 0.06, n - 0.02, 0.92, 0.82, 0.68), -low, 0.06), -v - 0.12, 0.05), 2);
    // Face.
    add(egg(ax - 0.4, v - 0.06, n - 0.52, 0.11, 0.115, 0.08), 7);
    add(min(egg(ax - 0.125, v + 0.14, n - 0.6, 0.155, 0.13, 0.12), egg(x, v + 0.27, n - 0.56, 0.08, 0.06, 0.08)), 9);
    add(egg(x, v + 0.01, n - 0.68, 0.1, 0.075, 0.07), 8);
    add(min(limb(ax, v, n, 0.38, -0.13, 0.55, 0.54, -0.1, 0.5, 0.04), limb(ax, v, n, 0.34, -0.26, 0.53, 0.47, -0.29, 0.47, 0.04)), 9);
    // Belly and paws.
    add(egg(x, v + 0.8, n - 0.42, 0.44, 0.18, 0.16), 11);
    melt(limb(ax, v, n, 0.86, -0.36, 0.1, 0.84, -0.6, 0.38, 0.2, 0.2), 0.08, 0);
    const p = ax - 0.86, q = v + 0.62, r = n - 0.5;
    add(egg(p, q, r, 0.29, 0.28, 0.2), 0);
    add(min(egg(p + 0.02, q + 0.09, r - 0.17, 0.115, 0.09, 0.07), egg(p, q - 0.15, r - 0.15, 0.06, 0.07, 0.07), egg(abs(p) - 0.16, q - 0.05, r - 0.13, 0.06, 0.07, 0.07)), 10);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1f1d22' } });

// --- Jibii: Mr. Apache --------------------------------------------------------------------------
// An old gentleman of a cat: a smooth cushion of a face in a hood with a rolled edge, one-piece spectacles low on it,
// a big soft moustache, a pleated bib and two buttons of paws.

model('ec6ddcae', 'Jibii', 'Mr. Apache', 'body face ear brow frame lens nose stache tip bib paw', { brow: 'ear', frame: 'lens', lens: 'nose', nose: 'brow', stache: 'brow', tip: 'stache', bib: 'brow', paw: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.34, 1.16, 0.3, 0.24), 0);
  if (n > -0.3) {
    // The hood is a roll round the face; it comes down on either side of the bib.
    const pane = rect(x, v - 0.16, 0.85, 0.78, 0.4);
    melt(hypot(pane - 0.06, n - 0.28) - 0.11, 0.12, 0);
    add(smax(egg(x, v - 0.1, n - 0.04, 1.35, 1.3, 0.54), pane - 0.02, 0.22), 1);
    if (n > 0.2) {
      add(egg((ax - 0.6) * 0.8 + (v - 0.72) * 0.6, (v - 0.72) * 0.8 - (ax - 0.6) * 0.6, n - 0.36, 0.14, 0.1, 0.12), 2);
      // Brows, glasses, nose.
      add(egg((ax - 0.36) * 0.97 - (v - 0.5) * 0.2, (v - 0.5) * 0.97 + (ax - 0.36) * 0.2, n - 0.53, 0.15, 0.09, 0.08), 3);
      add(smax(hypot(ax - 0.33, v - 0.2) - 0.19, abs(n - 0.57) - 0.06, 0.05), 5);
      add(limb(ax, v, n, 0, 0.25, 0.62, 0.17, 0.23, 0.61, 0.055), 4);
      // Moustache: two fat commas, tips turned up.
      add(tube(ax, v, n, [0.08, -0.13, 0.64, 0.11, 0.25, -0.26, 0.6, 0.2, 0.44, -0.31, 0.56, 0.18, 0.63, -0.22, 0.5, 0.11, 0.76, -0.06, 0.44, 0.045]), ax > 0.5 ? 8 : 7);
      add(egg(x, v + 0.02, n - 0.68, 0.11, 0.08, 0.07), 6);
    }
    // Bib and paws.
    const bib = smax(egg(x, v + 0.86, n - 0.14, 0.58, 0.36, 0.38), max(ax - 0.52 + 0.12 * (v + 0.9), -y - 0.98), 0.06);
    add(bib + 0.014 * cos(x * 32), 9);
    add(egg(ax - 0.66, v + 0.76, n - 0.4, 0.13, 0.11, 0.1), 10);
  }
  return dist();
}, { step: 0.6 });

// --- T-Lab: Ki ----------------------------------------------------------------------------------
// A tall block whose sloping top is all dog: round eyes side by side, a stub of a muzzle with the tongue out,
// ears on the back corners and two paws hooked over the front edge. The clothes go round the walls below.

const KIC = cos(0.55), KIS = sin(0.55);

model('40b54bea', 'T-Lab', 'Ki', 'body mask ear inner eye pupil nose tongue paw pad sleeve belly', { mask: 'body', ear: 'body', inner: 'ear', paw: 'mask', pad: 'paw', sleeve: 'body', belly: 'mask', tongue: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * KIC + Z * KIS, n = Z * KIC - y * KIS;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.1, 0, 1.44), n - 0.44, 0.12), 0);
  paint(z - 0.62, 10);
  if (y < 0) paint(max(z - 0.6, ax - 0.6), 11);
  if (n > -0.2) {
    // The head stands out a little over the clothes, its jaw in the colour of the muzzle.
    melt(box(x, v - 0.02, n - 0.3, 0.92, 0.86, 0.2, 0.18), 0.04, 0);
    if (material() === 0 && n > 0.2) paint(v + 0.22 - 0.2 * ax * ax, 1);
    // Ears.
    const w = (y - 0.42) * 0.5 + (z - 1.36) * 0.866, f = (z - 1.36) * 0.5 - (y - 0.42) * 0.866, e = poly(ax - 0.1 * w, w, [0.4, -0.12, 0.88, -0.12, 0.72, 0.34]) - 0.04;
    melt(smax(e, abs(f) - 0.11, 0.1), 0.05, 2);
    paint(max(e + 0.09, 0.02 - f), 3);
  }
  if (n > 0.2) {
    // Muzzle, nose and tongue.
    melt(egg(x, v, n - 0.54, 0.42, 0.34, 0.32), 0.14, 1);
    melt(egg(ax - 0.17, v + 0.1, n - 0.7, 0.25, 0.21, 0.21), 0.06, 1);
    melt(egg(x, v + 0.4, n - 0.52, 0.3, 0.16, 0.18), 0.1, 1);
    add(egg(x, v + 0.35, n - 0.74, 0.13, 0.18, 0.09), 7);
    add(egg(x, v - 0.13, n - 0.85, 0.17, 0.13, 0.12), 6);
    add(egg(ax - 0.34, v - 0.38, n - 0.5, 0.225, 0.225, 0.2), 4);
    if (material() === 4) paint(disc(ax - 0.31, v - 0.37, 0.115, 0.125), 5);
  }
  // Paws.
  add(limb(ax, y, z, 0.94, -0.6, 0.4, 0.88, -0.86, 0.6, 0.13, 0.18), 10);
  const p = ax - 0.8, q = v + 0.8, r = n - 0.5;
  add(egg(p, q, r, 0.22, 0.24, 0.2), 8);
  if (material() === 8 && r > 0.05) paint(min(disc(p, q + 0.06, 0.09, 0.075), disc(p, q - 0.12, 0.05), disc(abs(p) - 0.12, q - 0.06, 0.045, 0.055)), 9);
  return dist();
}, { step: 0.6, defaults: { pupil: '#1b191d', nose: '#d8342c' } });

// --- PrimeCaps: Nuther Skull ----------------------------------------------------------------------------
// The whole key is one tall skull standing upright: a high smooth forehead with a branching crack over one eye, big
// round sockets half way up, cheekbones out to the edges, and a clenched double row of teeth right above the chin.

const nutherCrack = (x, v) => min(line(x, v, -0.44, 0.92, -0.3, 0.62, 0.026), line(x, v, -0.3, 0.62, -0.1, 0.4, 0.03), line(x, v, -0.3, 0.62, -0.02, 0.7, 0.022), line(x, v, -0.3, 0.62, -0.6, 0.54, 0.022), line(x, v, -0.1, 0.4, 0.0, 0.28, 0.018));
const NUC = cos(1), NUS = sin(1);

model('94cec8cc', 'PrimeCaps', 'Nuther Skull', 'body hole eye tooth crack', { eye: 'hole', tooth: 'body', crack: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * NUC + Z * NUS, n = Z * NUC - y * NUS;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.36, 0, 1.62), n - 0.56, 0.36), 0);
  if (n > 0) {
    // Forehead, a soft brow, temples pinched in behind it.
    melt(egg(x, v - 0.5, n - 0.2, 0.86, 0.5, 0.5), 0.16, 0);
    carve(egg(ax - 1.02, v - 0.2, n - 0.4, 0.12, 0.2, 0.3), 0.16, 0);
    melt(tube(ax, v, n, [0.1, 0.2, 0.6, 0.08, 0.44, 0.46, 0.57, 0.09, 0.8, 0.28, 0.44, 0.09, 0.86, 0.02, 0.38, 0.09]), 0.16, 0);
    // Cheekbones sweep back to the sides, over a hollow behind the teeth.
    carve(egg(ax - 0.76, v + 0.58, n - 0.62, 0.13, 0.24, 0.26), 0.1, 1);
    melt(tube(ax, v, n, [0.3, -0.3, 0.62, 0.11, 0.62, -0.25, 0.58, 0.12, 0.88, -0.18, 0.4, 0.13, 0.96, -0.06, 0.1, 0.1]), 0.14, 0);
    melt(egg(x, v + 0.62, n - 0.46, 0.62, 0.4, 0.32), 0.1, 0);
    melt(limb(ax, v, n, 0, -0.98, 0.58, 0.62, -0.92, 0.46, 0.13, 0.13), 0.12, 0);
    const p = (ax - 0.42) * 0.99 - (v - 0.13) * 0.12, q = (v - 0.13) * 0.99 + (ax - 0.42) * 0.12;
    carve(egg(p, q, n - 0.74, 0.355, 0.295, 0.42), 0.06, 1);
    add(egg(p, q, n - 0.42, 0.17, 0.15, 0.12), 2);
    carve(max(poly(ax, v, [0, 0.0, 0.08, -0.1, 0.16, -0.34, 0.06, -0.39, 0, -0.32]), 0.46 - n), 0.03, 1);
    // Teeth, biggest in the middle, the row turned up at the ends.
    const arc = n - 0.78 + 0.5 * x * x, row = v + 0.68 - 0.24 * x * x;
    add(box(every(x, 8, 0.145), row, arc, 0.066, 0.1, 0.1, 0.05), 3);
    add(box(every(x, 8, 0.135), row + 0.19, arc + 0.03, 0.06, 0.08, 0.09, 0.045), 3);
    if (v > 0.2) sink(nutherCrack(x, v), 0.04, 4, 0.02);
  }
  return dist();
}, { step: 0.7, defaults: { hole: '#1b191c' } });

// --- ProjectKey: Void Mask ------------------------------------------------------------------------------
// A bare fanged jaw with a gas can on each cheek, holding up a big clear cranium that ends in two horns.

model('a1d13c2', 'ProjectKey', 'Void Mask', 'body dome eye rim tooth can ring plug hole', { rim: 'dome', tooth: 'body', can: 'body', ring: 'can', plug: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 0.9, 0.06, 0.1), 0);
  // Mechanical plates round the skirt.
  if (n < 0.1 && dist() < 0.05) swell(abs(every(z - 0.36, 2, 0.34)) < 0.02 || abs(every(ax > abs(y) ? y : x, 3, 0.5)) < 0.02 ? -0.03 : 0);
  if (n > -0.6) {
    // Cranium: flat on top between the horns, which stand on its front corners.
    add(smax(box(x, v - 0.38, n - 0.06, 0.8, 0.56, 0.42, 0.24), n - 0.5 + 0.3 * x * x, 0.1), 1);
    melt(limb(ax, v, n, 0.66, 0.68, 0.24, 0.92, 1.12, 0.36, 0.24, 0.015), 0.1, 1);
  }
  if (n > -0.3) {
    // Pillars at the temples.
    add(box(ax - 0.93, v - 0.02 - 0.2 * (ax - 0.9), n - 0.06, 0.1, 0.44, 0.24, 0.06), 0);
    melt(limb(ax, v, n, 0.86, 0.36, 0.2, 0.84, -0.1, 0.3, 0.09, 0.12), 0.05, 0);
    for (let i = 0; i < 3; i++) carve(ball(ax - 0.9 + 0.03 * i, v - 0.3 + 0.1 * i, n - 0.34, 0.045), 0.01, 8);
  }
  if (n > 0) {
    // Slanting eyes seen through the resin.
    const p = (ax - 0.4) * 0.8 + (v - 0.18) * 0.6, q = (v - 0.18) * 0.8 - (ax - 0.4) * 0.6, e = disc(p, q, 0.32, 0.19) + 0.1 * p;
    raise(abs(e - 0.02) - 0.035, 0.035, 3);
    carve(max(e, 0.3 - n), 0.02, 2);
    // Cheek bars, the arch of the nose and the snout.
    add(tube(ax, v, n, [0.2, -0.32, 0.5, 0.1, 0.52, -0.22, 0.42, 0.1, 0.86, 0.02, 0.24, 0.1]), 0);
    add(egg(x, v + 0.3, n - 0.4, 0.34, 0.16, 0.24), 0);
    carve(max(poly(ax, v, [0, 0.16, 0.13, -0.12, 0.08, -0.22, 0, -0.18]), 0.4 - n), 0.02, 8);
    add(tube(ax, v, n, [0, 0.16, 0.56, 0.07, 0.12, -0.02, 0.62, 0.07, 0.23, -0.2, 0.58, 0.085]), 0);
    // Jaw in segments, teeth with a fang at each end.
    add(box(x, v + 0.52, n - 0.36, 0.42, 0.14, 0.2, 0.08), 8);
    add(egg(every(x, 5, 0.1), v + 0.47, n - 0.6 + 0.5 * x * x, 0.052, 0.12, 0.07), 4);
    add(limb(ax, v, n, 0.31, -0.36, 0.55, 0.33, -0.6, 0.58, 0.075, 0.025), 4);
    add(box(x, v + 0.72, n - 0.46, 0.17, 0.11, 0.2, 0.05), 0);
    add(box(ax - 0.36, v + 0.66 - 0.4 * (ax - 0.36), n - 0.38, 0.15, 0.1, 0.2, 0.05), 0);
    add(ball(ax - 0.17, v + 0.9, n - 0.34, 0.1), 7);
    // Cans, a cross set into each lid.
    const u = ax - 0.76, w = v + 0.52, h = n - 0.4, s = u * 0.62 - w * 0.36 + h * 0.697;
    const a = u * 0.502 + w * 0.865, b = -u * 0.603 + w * 0.35 + h * 0.717, r = hypot(a, b);
    add(smax(r - 0.215, abs(s + 0.08) - 0.12, 0.03), 6);
    add(smax(r - 0.25, abs(s - 0.13) - 0.1, 0.04), 5);
    carve(max(r - 0.17, 0.16 - s, 0.035 - min(abs(a + b), abs(a - b)) * 0.707), 0.01, 8);
  }
  return dist();
}, { step: 0.6, defaults: { hole: '#1b1a1e', eye: '#26262c' } });

// --- Hunger Work Studio: Smiling Jack -------------------------------------------------------------------
// Jack's skull laid over the whole narrow top of an ordinary key, from the brows that bulge past the back edge to the
// wrinkled chin on the front one: heavy-lidded eyes in deep rings, and a grin that runs out past its lips.

const SMILING_JACK = [-0.3, 0.7, 0.1, 0.71, 0.24, 0.76, 0.58, 0.74, 0.72, 0.56, 0.72, 0.36, 0.66, 0.2, 0.74, 0.02, 0.66, -0.08, 0.54, -0.1, 0.5, -0.4, 0.48, -0.68, -0.3, -0.7];

model('cd9c6ed9', 'Hunger Work Studio', 'Smiling Jack', 'body skull hole tooth ball', { skull: 'body', hole: 'skull', tooth: 'skull', ball: 'skull' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0, 1.0), 0);
  if (z > 0.7) {
    add(slab(poly(ax, y, SMILING_JACK), z, 0.8, 1.12, 0.08), 1);
    // Eyes: a deep ring, and in it an eyeball behind two thick lids.
    const u = ax - 0.39, w = y - 0.45, e = disc(u, w, 0.25, 0.22);
    melt(hypot(e - 0.02, (z - 1.11) * 1.1) - 0.085, 0.09, 1);
    if (e < 0) {
      carve(max(e + 0.04, 1.0 - z), 0.03, 1);
      add(egg(u, w, z - 1.0, 0.2, 0.17, 0.13), 1);
      carve(max(disc(u, w + 0.13, 0.22, 0.19), disc(u, w - 0.13, 0.22, 0.19), 1.0 - z), 0.02, 2);
      add(ball(u, w, z - 1.03, 0.065), 4);
    }
    melt(limb(ax, y, z, 0.04, 0.44, 1.13, 0.14, 0.66, 1.11, 0.09), 0.08, 1);
    // Nose, and cheekbones that bulge past the edge.
    melt(limb(ax, y, z, 0.05, 0.4, 1.16, 0.22, 0.12, 1.12, 0.06, 0.09), 0.08, 1);
    carve(max(poly(ax, y, [0.012, 0.36, 0.05, 0.36, 0.15, 0.14, 0.08, 0.1, 0.012, 0.16]), 1.0 - z), 0.02, 2);
    melt(limb(ax, y, z, 0.38, 0.17, 1.11, 0.62, 0.12, 1.06, 0.11, 0.14), 0.09, 1);
    // The grin: lips drawn out to a point on either side, tall upper teeth over a shorter row.
    const grin = max(disc(x, y + 0.7, 0.9, 0.74), disc(x, y - 0.24, 0.82, 0.66));
    carve(max(grin, 1.0 - z), 0.02, 2);
    if (grin < 0.1) {
      add(max(grin, egg(every(x, 6, 0.12), y + 0.1 + 0.1 * x * x, z - 1.1, 0.058, 0.145, 0.13)), 3);
      add(max(grin, egg(every(x, 6, 0.108), y + 0.33 - 0.36 * x * x, z - 1.09, 0.052, 0.1, 0.12)), 3);
    }
    melt(hypot(grin - 0.03, (z - 1.11) * 1.2) - 0.06, 0.06, 1);
    // Chin, ribbed by the roots of the teeth.
    melt(egg(x, y + 0.57, z - 1.0, 0.5, 0.17, 0.2), 0.05, 1);
    if (y < -0.44 && z > 0.92 && material() === 1 && dist() < 0.05) swell(0.009 * cos(x * 44));
  }
  return dist();
}, { step: 0.7 });

// --- DCcaps: Mini Reaper v2 -----------------------------------------------------------------------------
// A smooth little skull with tall oval eyes, two nostrils and a stub of a jaw, looking out of a thick arched hood.

const MINI_REAPER = [0, 0.3, 0.68, 0.2, 0.75, -0.28, 0.47, -0.32, 0.4, -0.68, 0.28, -0.72, 0, -0.73];

model('3a0a11d1', 'DCcaps', 'Mini Reaper v2', 'body rim skull socket', { rim: 'body', skull: 'body', socket: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const arch = (r, b) => smax(hypot(max(ax - 0.98 + 0.7, 0), max(v - b + 0.7, 0)) - r, -1.4 - v, 0.1);
  begin();
  add(smax(wedge(x, y, z, 0.93, 0.2, 1.42, 0.4, 0.14), arch(0.7, 1.0), 0.1), 0);
  if (n > 0) {
    if (n > 0.16) paint(-9, 1);
    const well = smax(hypot(max(ax - 0.2, 0), max(v - 0.26, 0)) - 0.6, max(-0.78 - v, ax - 0.8), 0.16);
    carve(max(well, 0.08 - n), 0.08, 1);
    const front = n + 0.2 * x * x + 0.1 * v * v;
    add(slab(smin(disc(x, v - 0.17, 0.7, 0.62), poly(ax, v, MINI_REAPER), 0.04), front, 0, 0.44, 0.1), 2);
    const p = (ax - 0.36) * 0.99 + (v - 0.08) * 0.14, q = (v - 0.08) * 0.99 - (ax - 0.36) * 0.14;
    carve(egg(p, q, n - 0.46, 0.225, 0.3, 0.18), 0.06, 3);
    carve(egg((ax - 0.09) - 0.4 * (v + 0.35), v + 0.35, n - 0.42, 0.042, 0.07, 0.1), 0.02, 3);
    carve(max(min(line(ax, v, 0.14, -0.8, 0.13, -0.6, 0.02), line(x, v, 0, -0.8, 0, -0.65, 0.016)), 0.32 - n, -0.74 - v), 0.02, 3);
  }
  return dist();
}, { step: 0.75 });

// --- Suited Up Keycaps: Legion II -----------------------------------------------------------------------
// A roaring demon skull as tall as the key, ridged over the brow, its jaw hung open on a bristling chin.
// A small skull leans on it at either side; tentacles run back over the bare corners.

const LEGION_ZIG = [0.13, 0.5, 0.2, 0.84, 0.32, 0.56, 0.38, 0.78, 0.5, 0.5];
const legionZig = (a, v, r) => { let d = 9; for (let i = 2; i < 10; i += 2) d = min(d, line(a, v, LEGION_ZIG[i - 2], LEGION_ZIG[i - 1], LEGION_ZIG[i], LEGION_ZIG[i + 1], r)); return d; };

model('edad4a49', 'Suited Up Keycaps', 'Legion II', 'body skull mark eye mouth hair tooth jaw kid spark', {
  mark: 'skull', hair: 'body', tooth: 'skull', jaw: 'skull', kid: 'skull', spark: 'eye', mouth: 'eye',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, X = x / 1.16, a = ax / 1.16;
  begin();
  add(wedge(x, y, z, 0.86, 0.08, 0.92, 0.04, 0.08), 0);
  if (n > -0.2) {
    // Tentacles behind the head.
    add(tube(ax, v, n, [0.4, 0.3, 0.2, 0.1, 0.78, 0.36, 0.22, 0.09, 1.0, 0.56, 0.06, 0.06]), 5);
    add(tube(ax, v, n, [0.4, 0.54, 0.2, 0.1, 0.76, 0.62, 0.2, 0.09, 0.96, 0.82, 0.04, 0.06]), 5);
    // Cranium, narrowing to the cheeks.
    add(egg(X, v - 0.44, n - 0.3, 0.58, 0.52, 0.46), 1);
    melt(egg(X, v - 0.04, n - 0.38, 0.44, 0.3, 0.3), 0.1, 1);
  }
  if (n > 0) {
    // Brow ridges sweeping down to the nose, and flared cheekbones.
    melt(limb(a, v, n, 0.05, 0.22, 0.72, 0.5, 0.42, 0.54, 0.08, 0.09), 0.06, 1);
    melt(tube(a, v, n, [0.14, -0.08, 0.68, 0.08, 0.38, -0.02, 0.62, 0.09, 0.56, 0.14, 0.44, 0.07]), 0.06, 1);
    const p = (a - 0.28) * 0.92 + (v - 0.17) * 0.39, q = (v - 0.17) * 0.92 - (a - 0.28) * 0.39;
    carve(egg(p, q, n - 0.66, 0.19, 0.12, 0.22), 0.03, 4);
    add(egg(p, q, n - 0.51, 0.135, 0.085, 0.1), 3);
    carve(max(poly(a, v, [0, 0.12, 0.1, -0.08, 0.03, -0.11, 0, -0.04]), 0.5 - n), 0.02, 4);
    // Upper jaw with its teeth, the open mouth, the lower jaw and its bristles.
    melt(egg(X, v + 0.2, n - 0.52, 0.34, 0.14, 0.2), 0.05, 1);
    add(egg(X, v + 0.5, n - 0.32, 0.34, 0.24, 0.22), 4);
    add(egg(every(X, 6, 0.105), v + 0.29 - 0.3 * X * X, n - 0.68 + 0.8 * X * X, 0.056, 0.095, 0.07), 6);
    add(tube(a, v, n, [0.42, -0.12, 0.34, 0.07, 0.38, -0.44, 0.38, 0.08, 0.26, -0.7, 0.46, 0.11, 0, -0.76, 0.5, 0.13]), 7);
    melt(egg(X, v + 0.8, n - 0.3, 0.36, 0.21, 0.26), 0.08, 7);
    if (material() === 7 && dist() < 0.05) swell(0.016 * sin(atan2(X, -v - 0.4) * 15));
    // Ridges over the forehead, a crest in the middle.
    if (v > 0.3) { raise(legionZig(a, v, 0.045), 0.03, 2); add(tube(X, v, n, [0, 0.26, 0.73, 0.05, 0, 0.56, 0.75, 0.07, 0, 0.8, 0.62, 0.08, 0, 0.94, 0.46, 0.07]), 2); }
    // The two smaller skulls: big brow, slanted eyes, a pinched jaw.
    if (ax > 0.3 && v < 0.2) {
      const u = (ax - 0.78) * 0.97 - (v + 0.32) * 0.2, w = (v + 0.32) * 0.97 + (ax - 0.78) * 0.2, h = n - 0.24, au = abs(u);
      add(egg(u, w - 0.08, h, 0.28, 0.27, 0.28), 8);
      melt(egg(u, w + 0.2, h - 0.04, 0.17, 0.2, 0.2), 0.06, 8);
      melt(limb(au, w, h, 0.02, 0.05, 0.31, 0.25, 0.17, 0.2, 0.05, 0.05), 0.04, 8);
      add(egg((au - 0.12) * 0.9 + (w - 0.02) * 0.42, (w - 0.02) * 0.9 - (au - 0.12) * 0.42, h - 0.22, 0.1, 0.06, 0.08), 9);
      add(limb(u, w, h, 0, 0.14, 0.28, 0, 0.36, 0.1, 0.045, 0.04), 2);
      carve(max(disc(u, w + 0.24, 0.1, 0.045), 0.1 - h), 0.02, 4);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8c85c' } });

// --- Hot Keys Project: Astronskull ----------------------------------------------------------------------
// A skull in a square space suit, lying in its collar with the visor flipped open behind it.
// Pads on both shoulders, two cylinders and a buckle on the chest.

const ASTRON_EYE = [0.08, -0.04, 0.2, 0.1, 0.46, 0.3, 0.55, 0.16, 0.52, -0.06, 0.42, -0.17, 0.18, -0.16];

const ASTRON_SKULL = [0, 0.77, 0.48, 0.75, 0.63, 0.6, 0.61, 0.4, 0.55, 0.22, 0.6, 0.06, 0.56, -0.2, 0.36, -0.28, 0.33, -0.62, 0.22, -0.68, 0, -0.68];
const ASTRON_VISOR = [0, 0.32, 0.4, 0.3, 0.58, 0.16, 0.76, -0.3, 0.64, -0.34, 0.5, -0.14, 0, -0.16];

model('b5e3c0a1', 'Hot Keys Project', 'Astronskull', 'body skull eye nose pad tube buckle visor crack', { tube: 'pad', buckle: 'tube', visor: 'pad' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.08, X = ax / 1.14, Y = (y - 0.05) / 1.14, h = 1 + (z + 0.12 * y - 1.04) / 1.14;
  begin();
  add(cap(x, y, z, 0.95, 0.06, 0, 0.8), 0);
  // Panel lines round the skirt.
  if (z < 0.7 && dist() < 0.05) swell(abs(z - 0.32) < 0.025 || (z > 0.32 && abs(every(ax > abs(y) ? y : x, 3, 0.52)) < 0.02) ? -0.03 : 0);
  if (z > 0.4) {
    // Collar, high at the back, and the plates that run from it to the front corners.
    const c = disc(x, w - 0.02, 0.74, 0.86);
    add(smax(abs(c) - 0.1, abs(z - 0.84 - 0.08 * y) - 0.14, 0.05), 0);
    add(smax(rect(ax - 0.76, y - 0.62, 0.17, 0.3, 0.05), abs(z - 0.86) - 0.12, 0.04), 0);
    if (z > 0.9) sink(min(rect(ax - 0.78, y - 0.78, 0.09, 0.028), hypot(ax - 0.76, y - 0.5) - 0.035, hypot(ax - 0.76, y - 0.38) - 0.035), 0.04, 0);
    carve(max(c + 0.06, 0.74 - z), 0.04, 0);
    if (z > 0.7) sink(line(ax, y, 0.92, -0.2, 0.62, -0.9, 0.025), 0.04, 0);
    // Shoulder pads face outwards, ribbed like a wheel.
    const r = hypot(y - 0.5, z - 0.78), a = atan2(z - 0.78, y - 0.5);
    add(smax(r - 0.38, abs(ax - 1.0) - 0.12, 0.07), 4);
    if (material() === 4 && dist() < 0.05) swell(abs(r - 0.24) < 0.025 || (r > 0.24 && abs(sin(a * 3)) < 0.12) ? -0.03 : 0);
    // Cylinders and buckle.
    const t = ((ax - 0.78) * -0.45 + (y + 0.58) * -0.3) / 0.541;
    add(limb(ax, y, z, 0.8, -0.6, 0.9, 0.36, -0.9, 0.84, 0.07, 0.065) - (t > 0.36 && t < 0.42 ? 0.02 : 0), 5);
    add(box(x, y + 0.86, z - 0.8, 0.17, 0.14, 0.12, 0.04), 0);
    add(box(x, y + 0.9, z - 0.84, 0.085, 0.11, 0.13, 0.03), 6);
    // Visor, hinged at the back and hollow towards you.
    if (y > 0.7) {
      const b = (y - 1.02) * 0.414 + (z - 1.26) * 0.91, d = (z - 1.26) * 0.414 - (y - 1.02) * 0.91;
      add(smax(min(poly(ax, b, ASTRON_VISOR), rect(x, b + 0.3, 0.18, 0.2, 0.03)), abs(d - 0.3 * x * x) - 0.045, 0.03), 7);
      if (material() === 7 && abs(b - 0.14 + 0.2 * x * x) < 0.02 && d > 0.3 * x * x) swell(-0.02);
    }
  }
  if (z > 0.6) {
    // Skull: broad square forehead, scowling brow, narrow jaw.
    const top = h + 0.22 * X * X + 0.12 * Y * Y;
    add(slab(poly(X, Y, ASTRON_SKULL), top, 0.7, 1.14, 0.2), 1);
    melt(limb(X, Y, h, 0, 0.1, 1.06, 0.52, 0.34, 1.02, 0.07, 0.08), 0.12, 1);
    melt(limb(X, Y, h, 0.4, -0.2, 1.02, 0.56, -0.06, 0.98, 0.07, 0.08), 0.06, 1);
    if (h > 0.95) {
      carve(max(poly(X, Y, ASTRON_EYE), 1.0 - h), 0.03, 2);
      carve(max(poly(X, Y, [0, 0.0, 0.08, -0.05, 0.14, -0.24, 0.08, -0.27, 0, -0.2]), 0.98 - h), 0.02, 3);
      // Teeth: four broad ones over four more.
      add(box(every(x / 1.14, 4, 0.13), abs(Y + 0.48) - 0.078, h - 1.09, 0.053, 0.063, 0.07, 0.02), 1);
      const c = x / 1.14;
      if (y < 0.94) sink(min(line(c, Y, -0.03, 0.64, 0.0, 0.38, 0.034), line(c, Y, -0.1, 0.5, 0.07, 0.54, 0.024), line(c, Y, 0, 0.44, 0.06, 0.37, 0.024)), 0.08, 8);
    }
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#201c1c', crack: '#2c2424' } });

// --- LazyCaps: Grimm ------------------------------------------------------------------------------------
// A tall soft block of a skull: one round socket, one half shut under a swollen brow, a speck of a nose, and
// below a step the plain band of a jaw, as broad as the key. There is a plaster on top.

model('59446947', 'LazyCaps', 'Grimm', 'body brow socket jaw patch nose', { brow: 'body', socket: 'body', jaw: 'body', patch: 'body', nose: 'socket' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.94, 0.4, 1.4, 0.24, 0.26), 3);
  const lip = v + 0.42 - 0.08 * x - 0.1 * x * x;
  if (n > -0.6) {
    // The upper head bulges over the jaw and is parted at the top.
    add(smax(box(x, v - 0.36, n - 0.04, 0.96, 0.88, 0.4, 0.36), -lip, 0.1), 0);
    carve(egg(x - 0.02, v - 0.9, n - 0.56, 0.12, 0.4, 0.2), 0.2, 0);
  }
  if (n > 0) {
    melt(smax(egg(x, v + 0.84, n - 0.08, 1.25, 0.32, 0.3), ax - 0.94, 0.14), 0.12, 3);
    // Right eye: open and round, in a soft rim.
    const a = x - 0.46, b = v - 0.36, r = disc(a, b, 0.31, 0.34);
    melt(hypot(r - 0.08, n - 0.36) - 0.09, 0.2, 0);
    melt(tube(x, v, n, [0.12, 0.54, 0.38, 0.09, 0.3, 0.76, 0.34, 0.12, 0.6, 0.78, 0.3, 0.12, 0.84, 0.58, 0.28, 0.09]), 0.14, 1);
    carve(egg(a, b, n - 0.5, 0.33, 0.36, 0.5), 0.1, 2);
    // Left eye: squeezed from above.
    const c = x + 0.44, d = v - 0.2, s = disc(c, d, 0.32, 0.22);
    melt(hypot(s - 0.08, n - 0.36) - 0.08, 0.2, 0);
    carve(egg(c, d - 0.02, n - 0.5, 0.34, 0.26, 0.5), 0.09, 2);
    melt(tube(x, v, n, [-0.8, 0.46, 0.28, 0.14, -0.46, 0.55, 0.42, 0.19, -0.12, 0.38, 0.42, 0.13]), 0.08, 1);
    // Nose.
    carve(max(poly(abs(x - 0.02), v, [0, -0.02, 0.06, -0.05, 0.16, -0.22, 0.07, -0.24, 0, -0.18]), 0.2 - n), 0.04, 5);
  }
  // Plaster on top, at the back left: two strips crossed.
  if (v > 0.6 && n > -0.3) { const p = x + 0.48 - 0.35 * (v - 1.02), q = v - 1.02 + 0.35 * (x + 0.48); raise(min(rect(p, q, 0.25, 0.075, 0.06), rect(p, q, 0.075, 0.17, 0.06)), 0.06, 4); }
  return dist();
}, { step: 0.7 });

// --- Unknown Keycaps: Stoner “the OG” -------------------------------------------------------------------
// The face on the long sloping front of a keycap: big glasses up at the edge of the top over drooping lids, a ring
// in the nose, a cigarette in the moustache, a ribbed collar and two bony hands coming out of their sleeves.

model('d302a506', 'Unknown Keycaps', 'Stoner “the OG”', 'body face glass eye lid pupil nose stache smoke hand sleeve collar', {
  face: 'body', glass: 'face', lid: 'face', nose: 'face', hand: 'face', sleeve: 'body', collar: 'face',
}, (x, y, z) => {
  const ax = abs(x), v = y * 0.6 + (z - 0.86) * 0.8 - 0.18, n = (z - 0.86) * 0.6 - y * 0.8;
  begin();
  add(smax(cap(x, y, z, 0.78, 0.08, 0.02, 1.2), n - 0.32, 0.06), 0);
  if (n > 0) {
    // Head, set into the front of the key.
    add(egg(x, v + 0.62, n - 0.26, 0.72, 0.6, 0.44), 1);
    melt(egg(x, v + 0.94, n - 0.4, 0.4, 0.2, 0.26), 0.1, 1);
    add(limb(x, v, n, -0.5, -1.12, 0.34, 0.5, -1.12, 0.34, 0.15) - (abs(x) < 0.5 ? 0.014 * sin(x * 30) : 0), 11);
    // Eyes nearly closed.
    const p = ax - 0.43, q = v + 0.3, d = hypot(p, q, n - 0.56);
    add(d - 0.31, 3);
    paint(max(hypot(p + 0.03, q + 0.01) - 0.085, 0.6 - n), 5);
    add(max(d - 0.345, 0.05 - q + 0.12 * p), 4);
    // Glasses: thick rims, square at the top, with a pin at each hinge.
    const g = rect(p, q + 0.03, 0.4, 0.36, 0.28) + 0.04 * q;
    add(smax(abs(g) - 0.055, abs(n - 0.72 + 0.16 * ax * ax) - 0.1, 0.04), 2);
    add(box(x, v + 0.12, n - 0.74, 0.1, 0.075, 0.1, 0.03), 2);
    add(limb(ax, v, n, 0.88, -0.08, 0.64, 0.98, -0.06, 0.62, 0.08), 2);
    add(limb(ax, v, n, 0.9, -0.14, 0.52, 0.94, -0.42, 0.02, 0.07, 0.09), 2);
    // Nose with a ring through it.
    add(limb(x, v, n, 0, -0.4, 0.68, 0, -0.62, 0.82, 0.08, 0.125), 6);
    melt(egg(ax - 0.1, v + 0.66, n - 0.76, 0.08, 0.07, 0.08), 0.04, 6);
    add(hypot(hypot(x + 0.17, v + 0.62) - 0.075, n - 0.86) - 0.035, 8);
    // Moustache over a pouting lip, cigarette in the corner.
    add(tube(ax, v, n, [0, -0.76, 0.78, 0.1, 0.17, -0.79, 0.77, 0.13, 0.38, -0.9, 0.64, 0.08]) - 0.012 * sin(ax * 34 + v * 12), 7);
    add(limb(ax, v, n, 0, -0.94, 0.68, 0.2, -0.92, 0.64, 0.055, 0.04), 1);
    add(limb(x, v, n, 0.1, -0.88, 0.68, 0.36, -1.02, 0.7, 0.06, 0.055), 8);
  }
  // Sleeves stand out of the front corners; the hands hang limp.
  if (ax > 0.4 && y < 0.1) {
    const s = limb(ax, v, n, 0.78, -1.06, 0.24, 0.84, -0.84, 0.56, 0.19, 0.225);
    add(max(s, (v + 0.84) * 0.5 + (n - 0.56) * 0.86 - 0.1), 10);
    carve(ball(ax - 0.85, v + 0.79, n - 0.68, 0.165), 0.02, 10);
    add(limb(ax, v, n, 0.84, -0.84, 0.58, 0.86, -0.74, 0.76, 0.1, 0.11), 9);
    for (let i = 0; i < 3; i++) add(tube(ax, v, n, [0.83, -0.66 - i * 0.085, 0.81, 0.055, 0.95, -0.63 - i * 0.09, 0.8, 0.05, 1.05, -0.67 - i * 0.075, 0.68, 0.045]), 9);
    add(limb(ax, v, n, 0.81, -0.68, 0.78, 0.86, -0.52, 0.84, 0.05, 0.045), 9);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#ecebe4', pupil: '#17151a', stache: '#d8d6d0', smoke: '#f1efec' } });

// --- Fraktal Kaps: SkEarleton ---------------------------------------------------------------------------
// Half a man, half a skull, split down the middle: flat hair, a moustache and big teeth on the left, a square
// socket and a hollow cheek on the right. He wears a ridged suit and a bow tie; one hand is flesh, one is bone.

model('bab55634', 'Fraktal Kaps', 'SkEarleton', 'body skin bone hair eye pupil socket stache tooth fang hand tie line hollow', {
  hair: 'skin', socket: 'bone', stache: 'skin', tooth: 'bone', fang: 'tooth', hand: 'skin', tie: 'bone', line: 'body', eye: 'bone',
}, (x, y, z) => {
  const ax = abs(x), u = x / 1.17, p = (y * 0.94 + (z - 1) * 0.342 + 0.07) / 1.17, q = ((z - 1) * 0.94 - y * 0.342) / 1.17;
  begin();
  add(smax(cap(x, y, z, 0.82, 0.12, 0, 1.2), (z - 1) * 0.94 - y * 0.342 - 0.06, 0.08), 0);
  // The suit is ridged all over the back and sides.
  if (z < 1.1 && y > -0.55 && dist() < 0.05) swell(0.035 * sin((ax > abs(y) ? z : x) * 26));
  if (y < 0 && z < 1) {
    // Sleeves down the front corners, lapels, bow tie.
    add(tube(ax, y, z, [0.8, -0.4, 0.78, 0.13, 0.92, -0.72, 0.52, 0.14, 0.86, -0.96, 0.24, 0.13]), 0);
    raise(line(ax, z, 0, 0.26, 0.6, 0.62, 0.035), 0.035, 12);
    add(egg(ax - 0.13, y + 0.92, z - 0.46, 0.14, 0.1, 0.09), 11);
    add(ball(x, y + 0.97, z - 0.46, 0.065), 11);
    // Cuffs with a button; a hand of flesh, a hand of bones.
    add(ball(ax - 0.9, y + 1.04, z - 0.3, 0.075), 4);
    if (x < 0) { add(egg(x + 0.6, y + 0.98, z - 0.24, 0.2, 0.14, 0.15), 10); add(limb(x, y, z, -0.62, -1.02, 0.18, -0.36, -1.02, 0.12, 0.08, 0.06), 10); }
    else { const u = x - 0.56, w = z - 0.24; add(egg(every(u, 4, 0.12), y + 1.0, every(w + 0.2 * u, 3, 0.13), 0.06, 0.12, 0.066), 2); }
  }
  if (z > 0.7) {
    // The head is a slab lying on the key, a little thicker on the living side.
    const slope = q - 0.02 + 0.1 * u * u;
    if (u < 0) {
      add(smax(rect(u + 0.32, p - 0.1, 0.34, 0.74, 0.08), abs(slope - 0.06) - 0.24, 0.07), 1);
      add(smax(rect(u + 0.32, p - 0.69, 0.35, 0.23, 0.06), abs(slope - 0.09) - 0.28, 0.05), 3);
      melt(limb(u, p, q, -0.64, 0.4, 0.3, -0.04, 0.44, 0.36, 0.07, 0.07), 0.05, 1);
      melt(egg(u + 0.36, p + 0.36, q - 0.24, 0.32, 0.16, 0.18), 0.05, 1);
      melt(egg(u - 0.0, p - 0.16, q - 0.32, 0.13, 0.18, 0.14), 0.05, 1);
      add(egg(u + 0.24, p - 0.27, q - 0.32, 0.12, 0.095, 0.08), 4);
      paint(max(hypot(u + 0.24, p - 0.27) - 0.052, 0.3 - q), 5);
      melt(tube(u, p, q, [-0.42, 0.24, 0.29, 0.03, -0.26, 0.14, 0.33, 0.03, -0.1, 0.2, 0.33, 0.03]), 0.02, 1);
      add(tube(u, p, q, [-0.6, 0.16, 0.28, 0.035, -0.46, 0.04, 0.32, 0.065, -0.2, 0.06, 0.36, 0.075, -0.06, -0.02, 0.36, 0.05]), 7);
    } else {
      add(smax(poly(u, p, [0, 0.82, 0.52, 0.8, 0.64, 0.66, 0.64, 0.22, 0.58, 0.1, 0.62, 0.0, 0.5, -0.6, 0, -0.62]), abs(slope - 0.02) - 0.22, 0.07), 2);
      melt(egg(u - 0.44, p - 0.1, q - 0.24, 0.2, 0.1, 0.12), 0.05, 2);
      carve(max(rect(u - 0.31, p - 0.36, 0.16, 0.145, 0.05), 0.1 - q), 0.03, 6);
      sink(min(line(u, p, 0.36, 0.86, 0.4, 0.72, 0.024), line(u, p, 0.4, 0.72, 0.52, 0.64, 0.022), line(u, p, 0.4, 0.72, 0.46, 0.8, 0.018)), 0.07, 13);
      carve(max(line(u, p, 0.42, -0.06, 0.46, -0.38, 0.05), 0.02 - q), 0.02, 13);
      melt(limb(u, p, q, 0.54, 0.0, 0.18, 0.54, -0.42, 0.18, 0.06, 0.07), 0.03, 2);
      carve(max(disc(u, p - 0.12, 0.05, 0.1), 0.18 - q), 0.02, 13);
    }
    // One set of teeth for the two of them.
    add(max(rect(u + 0.02, p + 0.2, 0.46, 0.15, 0.04), abs(q - 0.12) - 0.1), 13);
    add(box(u + 0.15, p + 0.15, q - 0.26, 0.12, 0.105, 0.1, 0.04), 8);
    add(egg(u + 0.36, p + 0.1, q - 0.24, 0.1, 0.1, 0.1), 8);
    add(box(u - 0.1, p + 0.13, q - 0.26, 0.1, 0.125, 0.1, 0.04), 9);
    add(box(u - 0.28, p + 0.13, q - 0.24, 0.07, 0.11, 0.1, 0.04), 9);
    add(box(u - 0.08, p + 0.31, q - 0.25, 0.09, 0.055, 0.1, 0.03), 9);
    add(box(u - 0.26, p + 0.31, q - 0.23, 0.08, 0.055, 0.1, 0.03), 9);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a', hollow: '#2a2422' } });

// --- Hot Keys Project: Deadhead -------------------------------------------------------------------------
// A square-headed zombie, sewn shut at the mouth, brain showing where the lid came off. One eye wide, one narrow.

const DEAD_FOLDS = [
  [[-0.86, 0.5, 0.1, 0.1, -0.5, 0.72, 0.24, 0.13, -0.1, 0.6, 0.28, 0.12, 0.06, 0.5, 0.3, 0.11], 0],
  [[-0.84, 0.74, 0.02, 0.13, -0.4, 0.93, 0.12, 0.15, 0.06, 0.78, 0.22, 0.14], 1.5],
  [[-0.7, 0.98, -0.12, 0.13, -0.2, 1.08, -0.04, 0.14, 0.1, 0.98, 0.04, 0.14], 3],
  [[0.27, 0.52, 0.3, 0.12, 0.54, 0.62, 0.28, 0.13, 0.88, 0.52, 0.1, 0.1], 1],
  [[0.3, 0.78, 0.2, 0.15, 0.6, 0.86, 0.16, 0.14, 0.88, 0.74, 0.02, 0.12], 2.5],
  [[0.32, 1.02, 0.0, 0.14, 0.76, 1.02, -0.1, 0.13], 4],
];

model('ee620c40', 'Hot Keys Project', 'Deadhead', 'body brain eye stitch hem', { stitch: 'brain', hem: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.14, 1.24, 0.24, 0.1), 0);
  // The torn edge of the neck, and small ears.
  if (z < 0.3) add(smax(cap(x, y, z, 1.0, 0.1, 0, 0.5) - 0.03, z - 0.15 - 0.03 * sin(x * 9) - 0.03 * sin(y * 11), 0.03), 4);
  add(egg(ax - 0.97, y + 0.04, z - 0.6, 0.09, 0.16, 0.2), 0);
  carve(egg(ax - 1.06, y + 0.04, z - 0.6, 0.04, 0.08, 0.11), 0.03, 0);
  // Brain: two halves pressed together, each a stack of soft folds.
  if (n > -0.5 && v > 0.1) for (const [a, b] of DEAD_FOLDS) melt(tube(x, v - 0.025 * sin(x * 9 + b), n, a), 0.02, 1);
  if (n > 0) {
    // Brow, sockets and eyes.
    melt(tube(x, v, n, [-0.84, 0.3, 0.2, 0.08, -0.5, 0.52, 0.3, 0.08, -0.1, 0.42, 0.36, 0.08, 0.1, 0.34, 0.4, 0.07, 0.5, 0.46, 0.32, 0.08, 0.84, 0.36, 0.2, 0.07]), 0.06, 0);
    carve(egg(x + 0.44, v - 0.24, n - 0.38, 0.36, 0.22, 0.24), 0.05, 0);
    carve(egg(x - 0.6, v - 0.24, n - 0.36, 0.27, 0.15, 0.2), 0.05, 0);
    add(max(egg(x + 0.42, v - 0.2, n - 0.23, 0.31, 0.21, 0.17), disc(x + 0.42, v - 0.06, 0.34, 0.3), disc(x + 0.42, v - 0.32, 0.36, 0.3)), 2);
    add(max(egg(x - 0.6, v - 0.18, n - 0.23, 0.26, 0.17, 0.16), v - 0.26 - 0.1 * (x - 0.6)), 2);
    // Nose: a wedge, broad and flat underneath.
    const t = clamp((0.46 - v) / 0.5);
    melt(smax(max(abs(x - 0.09) - 0.1 - 0.17 * t, n - 0.34 - 0.34 * t), max(-0.08 - v, v - 0.5), 0.07), 0.06, 0);
    // Cheeks fall away to the corners of the mouth; a round chin.
    carve(limb(x, v, n, -0.74, -0.02, 0.4, -0.62, -0.5, 0.42, 0.1, 0.1), 0.16, 0);
    carve(limb(x, v, n, 0.82, 0.0, 0.4, 0.76, -0.5, 0.42, 0.1, 0.1), 0.16, 0);
    melt(egg(x - 0.1, v + 0.72, n - 0.12, 0.52, 0.34, 0.27), 0.03, 0);
    sink(min(line(x, v, -0.6, -0.44, -0.26, -0.3, 0.032), line(x, v, -0.26, -0.3, 0.62, -0.29, 0.03), line(x, v, 0.62, -0.29, 0.74, -0.42, 0.028)), 0.09, 0);
    // Stitches.
    for (const a of [-0.17, 0.0, 0.1, 0.44, 0.53]) add(limb(x, v, n, a, -0.19, 0.3, a - 0.01, -0.4, 0.3, 0.052), 3);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f0a02c' } });

// --- MelonKeys: Kamikaze -------------------------------------------------------------------------
// An eagle's head as broad as the key: curled brows, a jewel under a crest, and a hooked beak with a wide gape.

const kamikazeBrow = [0.26, 0.25, 0.72, 0.1, 0.44, 0.27, 0.72, 0.13, 0.68, 0.38, 0.6, 0.12, 0.92, 0.5, 0.36, 0.05];
const kamikazeHorn = [0.26, 0.5, 0.52, 0.08, 0.47, 0.62, 0.44, 0.13, 0.54, 0.84, 0.26, 0.12, 0.44, 1.06, 0.14, 0.04];
const kamikazeCheek = [
  [0.3, -0.5, 0.56, 0.08, 0.6, -0.5, 0.5, 0.13, 0.86, -0.56, 0.3, 0.12, 0.94, -0.76, 0.16, 0.06],
  [0.26, -0.58, 0.56, 0.08, 0.52, -0.68, 0.48, 0.14, 0.78, -0.8, 0.3, 0.13, 0.82, -0.98, 0.2, 0.06],
  [0.22, -0.66, 0.54, 0.07, 0.38, -0.82, 0.46, 0.12, 0.56, -0.98, 0.32, 0.09, 0.6, -1.08, 0.26, 0.04],
];
const kamikazeBill = [0, 0.18, 0.17, 0.12, 0.33, -0.08, 0.36, -0.24, 0.27, -0.42, 0.15, -0.62, 0.05, -0.8, 0, -0.82];
const kamikazeGape = [0.1, -0.02, 0.4, -0.1, 0.8, -0.12, 0.84, -0.2, 0.6, -0.28, 0.2, -0.36];
const kamikazeJaw = [0, -0.4, 0.3, -0.36, 0.78, -0.24, 0.8, -0.3, 0.5, -0.46, 0.2, -0.6, 0, -0.62];

model('53bb8e39', 'MelonKeys', 'Kamikaze', 'body brow brow2 jewel crest horn beak eye lid cheek chin braid hollow', { brow: 'body', brow2: 'brow', jewel: 'brow', crest: 'body', horn: 'crest', beak: 'brow', lid: 'brow', cheek: 'body', chin: 'cheek', braid: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.26, 1.14, 0.36, 0.24), 0);
  // Feathers over the crown and sides, a plait down each flank.
  if (dist() < 0.06) swell(0.05 * scales(x + 0.1 * v, v + 0.3 * n, 0.24, 0.2) - 0.02);
  const plait = tube(ax, v, n, [0.9, -0.5, 0.1, 0.12, 0.92, 0.0, 0.16, 0.13, 0.86, 0.6, 0.02, 0.11]);
  if (plait < 0.1) melt(plait - 0.035 * abs(sin(v * 9 + n * 5)), 0.05, 11);
  if (n > -0.1 && z > 0.12) {
    // Cheek feathers curling out under the beak, short ones on the chin.
    for (let i = 0; i < 3; i++) add(tube(ax, v, n, kamikazeCheek[i]), 9);
    add(limb(ax, v, n, 0.12, -0.7, 0.62, 0.2, -0.98, 0.46, 0.11, 0.06), 10);
    // Crest: one tall feather, shorter ones beside it, and two bent like horns.
    add(smax(egg(x, v - 0.82, n - 0.3, 0.22, 0.38, 0.32), 0.018 - abs(ax - 0.08), 0.02), 4);
    add(limb(ax, v, n, 0.24, 0.62, 0.4, 0.3, 0.98, 0.12, 0.11, 0.08), 0);
    add(tube(ax, v, n, kamikazeHorn), 5);
    add(ball(x, v - 0.48, n - 0.56, 0.17), 3);
    // Eyes glaring out from under the brow.
    carve(egg(ax - 0.52, v - 0.02, n - 0.6, 0.27, 0.19, 0.22), 0.04, 12);
    add(egg(ax - 0.53, v - 0.03, n - 0.5, 0.2, 0.165, 0.14), 8);
    add(ball(ax - 0.52, v - 0.03, n - 0.54, 0.125), 7);
    const b = tube(ax, v, n, kamikazeBrow);
    add(b < 0.1 ? b - 0.012 * sin(ax * 9 - v * 34) : b, x < 0 ? 1 : 2);
    add(ring(ax - 0.19, v - 0.24, n - 0.76, 0.1, 0.075), x < 0 ? 1 : 2);
    add(egg(ax - 0.19, v - 0.24, n - 0.77, 0.06, 0.06, 0.04), 12);
    // Beak: the gape reaches past the eyes, the bill is a steep ridge that hooks down over it.
    add(smax(poly(ax, v, kamikazeJaw) - 0.02, n - 0.66 + 0.22 * ax, 0.08), 6);
    carve(tube(ax, v, n, [0.2, -0.4, 0.8, 0.045, 0.5, -0.33, 0.64, 0.035, 0.84, -0.22, 0.52, 0.025]), 0.02, 12);
    add(smax(poly(ax, v, kamikazeGape) - 0.03, n - 0.8 + 0.34 * ax, 0.1), 6);
    add(smax(poly(ax, v, kamikazeBill) - 0.03, (n - 1.06 + 0.9 * ax + 0.9 * (v + 0.34) * (v + 0.34)) * 0.74, 0.14), 6);
    carve(egg(ax - 0.17, v + 0.0, n - 0.9, 0.04, 0.07, 0.08), 0.02, 12);
  }
  return dist();
}, { step: 0.6, defaults: { hollow: '#17151a', eye: '#f0b030' } });

// --- Lividity: Wormhog ---------------------------------------------------------------------------
// A one-eyed hog lying flat on its key, its hide scratched all over. A short fat worm curls out by one ear, a long one
// arches down beside the big button of a snout; under it a crooked mouth with one tusk and a flat tongue.

const wormhogLeft = [-0.88, 0.5, 0.26, 0.11, -0.82, 0.3, 0.42, 0.14, -0.62, 0.2, 0.48, 0.145, -0.4, 0.22, 0.46, 0.105];
const wormhogRight = [0.36, 0.38, 0.42, 0.11, 0.56, 0.42, 0.48, 0.14, 0.76, 0.27, 0.46, 0.15, 0.85, 0.02, 0.42, 0.145, 0.8, -0.24, 0.42, 0.115, 0.72, -0.34, 0.42, 0.08];

model('29852343', 'Lividity', 'Wormhog', 'body ear worm ring eye nose tusk mouth tongue', { ear: 'body', worm: 'ear', ring: 'body', nose: 'ear', tusk: 'eye', mouth: 'body', tongue: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.12, 1.06, 0.26, 0.12), 0);
  if (n > 0) {
    // The snout swells out of the face and overhangs the mouth.
    melt(egg(x, v + 0.12, n - 0.2, 0.62, 0.42, 0.4), 0.14, 0);
    melt(tube(ax, v, n, [0, -0.72, 0.28, 0.14, 0.5, -0.68, 0.26, 0.13, 0.84, -0.56, 0.18, 0.1]), 0.08, 0);
  }
  if (dist() < 0.05) swell(0.02 * noise(x * 7 + v * 6, v * 22 - ax * 10, n * 9, 3));
  if (n > -0.3) {
    // Ears folded into loops on the back corners.
    const e = disc((ax - 0.78) * 0.86 - (v - 0.8) * 0.5, (v - 0.8) * 0.86 + (ax - 0.78) * 0.5, 0.21, 0.3);
    add(smax(e, abs(n - 0.16) - 0.13, 0.12), 1);
    carve(egg((ax - 0.75) * 0.86 - (v - 0.72) * 0.5, (v - 0.72) * 0.86 + (ax - 0.75) * 0.5, n - 0.32, 0.1, 0.22, 0.17), 0.04, 0);
    // One eye in the middle of the forehead, on a flat patch.
    add(egg(x, v - 0.6, n - 0.26, 0.23, 0.25, 0.1), 3);
    add(egg(x, v - 0.6, n - 0.32, 0.13, 0.15, 0.13), 4);
    // Mouth, one tusk, and the tongue hanging out over the lip.
    carve(tube(x, v, n, [-0.74, -0.6, 0.36, 0.06, -0.3, -0.52, 0.48, 0.07, 0.3, -0.5, 0.48, 0.07, 0.84, -0.46, 0.32, 0.05]), 0.07, 7);
    paint(max(disc(x + 0.56, v + 0.68, 0.26, 0.22), 0.1 - n), 7);
    add(tube(x, v, n, [-0.52, -0.78, 0.4, 0.12, -0.58, -0.64, 0.48, 0.12, -0.52, -0.46, 0.52, 0.03]), 6);
    add(smax(rect(x + 0.06 + 0.12 * (v + 0.7), v + 0.7, 0.17, 0.26, 0.13), abs(n - 0.44 + 0.25 * (v + 0.6) ** 2) - 0.09, 0.08), 8);
    if (material() === 8 && n > 0.4 && dist() < 0.05) sink(line(x + 0.06, v, 0.05, -0.5, 0.0, -0.84, 0.018), 0.04, 8);
    // Snout like a button: a broad heart with two holes.
    add(smax(smin(egg(ax - 0.17, v + 0.18, n - 0.54, 0.27, 0.27, 0.25), egg(x, v + 0.02, n - 0.54, 0.27, 0.27, 0.25), 0.1), n - 0.75, 0.08), 5);
    carve(egg(ax - 0.16, v + 0.2, n - 0.77, 0.065, 0.085, 0.12), 0.02, 5);
    // The worms, ringed.
    const l = tube(x, v, n, wormhogLeft), r = tube(x, v, n, wormhogRight);
    if (min(l, r) < 0.1) add(l < r ? l - 0.005 * sin(atan2(v - 0.62, x + 0.5) * 22) : r - 0.005 * sin(atan2(v + 0.02, x - 0.36) * 20), 2); else add(min(l, r), 2);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1efec' } });

// --- Suited Up Keycaps: Flex ---------------------------------------------------------------------
// A silverback planted on both fists, all shoulders and chest, grinning over the front of the key.

model('131cb4d3', 'Suited Up Keycaps', 'Flex', 'body face chest eye mouth belly', { face: 'body', chest: 'face', belly: 'body', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The broad back and haunches behind.
  add(cap(x, y, z, 0.78, 0.3, 0, 0.56), 5);
  melt(egg(x, y - 0.24, z - 0.5, 0.84, 0.74, 0.58), 0.1, 0);
  melt(egg(ax - 0.62, y - 0.62, z - 0.22, 0.38, 0.38, 0.38), 0.08, 0);
  // Shoulders like boulders, arms, fists.
  add(egg(ax - 0.76, v - 0.02, n - 0.14, 0.36, 0.42, 0.44), 0);
  add(limb(ax, v, n, 0.84, -0.42, 0.24, 0.9, -0.7, 0.3, 0.2, 0.17), 0);
  add(egg(ax - 0.8, v + 0.98, n - 0.3, 0.21, 0.17, 0.2), 0);
  if (dist() < 0.05) swell(0.03 * sin(ax * 20 + 4 * noise(x * 4, v * 4, n * 4, 2)) * noise(x * 5, v * 3, n * 5, 7));
  if (n > -0.1) {
    // Chest in two slabs over a ridged stomach.
    add(egg(x, v + 0.8, n - 0.1, 0.62, 0.42, 0.34), 5);
    add(smax(egg(ax - 0.31, v + 0.6, n - 0.26, 0.35, 0.31, 0.3), n - 0.5, 0.08), 2);
    // Head: a high crest over a long broad face.
    add(egg(x, v - 0.42, n - 0.44, 0.52, 0.56, 0.48), 0);
    melt(egg(x, v - 0.82, n - 0.36, 0.27, 0.22, 0.3), 0.14, 0);
    if (n > 0.36) {
      melt(smax(egg(x, v - 0.44, n - 0.62, 0.48, 0.38, 0.32), v - 0.76, 0.05), 0.02, 1);
      carve(egg(ax - 0.23, v - 0.49, n - 0.96, 0.18, 0.13, 0.16), 0.03, 4);
      add(egg((ax - 0.23) * 0.96 + (v - 0.47) * 0.28, (v - 0.47) * 0.96 - (ax - 0.23) * 0.28, n - 0.84, 0.13, 0.085, 0.1), 3);
      melt(tube(ax, v, n, [0, 0.55, 0.96, 0.08, 0.22, 0.67, 0.94, 0.08, 0.46, 0.58, 0.72, 0.075]), 0.03, 1);
      melt(tube(ax, v, n, [0.33, 0.33, 0.82, 0.075, 0.48, 0.38, 0.64, 0.07]), 0.05, 1);
      // Muzzle and a wide open grin over a long chin.
      add(egg(x, v + 0.04, n - 0.74, 0.38, 0.32, 0.3), 1);
      melt(egg(x, v - 0.22, n - 0.88, 0.35, 0.17, 0.23), 0.04, 1);
      melt(egg(ax - 0.11, v - 0.33, n - 1.05, 0.11, 0.08, 0.08), 0.03, 1);
      carve(egg(ax - 0.1, v - 0.32, n - 1.14, 0.045, 0.045, 0.07), 0.015, 4);
      carve(tube(ax, v, n, [0, 0.0, 1.06, 0.1, 0.17, 0.04, 1.0, 0.09, 0.38, 0.2, 0.8, 0.04]), 0.02, 4);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1efec' } });

// --- Suited Up Keycaps: Duke v1 ------------------------------------------------------------------
// The first Duke, a bulldog: jowls hung over a jutting jaw, resting on a base with a collar and tag.

const DUKE1_BLAZE = [0, 0.36, 0.14, 0.46, 0.16, 0.6, 0.34, 0.8, 0.2, 0.78, 0.22, 0.96, 0.08, 0.86, 0, 1.0];

model('5ad58e68', 'Suited Up Keycaps', 'Duke v1', 'body base ear socket eye flew nose chin lip blaze', { base: 'body', ear: 'body', socket: 'body', eye: 'socket', flew: 'body', nose: 'flew', chin: 'flew', lip: 'chin', blaze: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Base, collar, and the tag on it.
  add(cap(x, y, z, 0.96, 0.02, 0, 0.46), 1);
  add(smax(box(x, y, z - 0.44, 1.0, 1.0, 0.07, 0.06), -0.2 - z, 0.03), 1);
  add(egg(x, y + 1.0, z - 0.3, 0.11, 0.06, 0.14), 1);
  if (z > 0.4) {
    melt(smax(wedge(x, y, z, 0.88, 0.24, 1.2, 0.42, 0.26), 0.56 - z, 0.12), 0.02, 0);
    // Small ears folded over the top corners.
    add(egg((ax - 0.88) * 0.95 + (v - 0.72) * 0.25, (v - 0.72) * 0.97 - (ax - 0.88) * 0.25, n - 0.1, 0.14, 0.26, 0.18), 2);
  }
  if (n > 0 && z > 0.4) {
    melt(egg(ax - 0.52, v - 0.04, n - 0.3, 0.42, 0.5, 0.3), 0.1, 0);
    // Furrowed forehead.
    if (v > 0.3 && dist() < 0.06) swell(0.032 * sin(atan2(ax, v - 0.1) * 13) * smooth(0.36, 0.5, v) * smooth(0.75, 0.4, ax));
    // Tired eyes under slanting lids.
    carve(egg(ax - 0.53, v - 0.31, n - 0.64, 0.23, 0.15, 0.16), 0.05, 3);
    add(egg(ax - 0.53, v - 0.3, n - 0.52, 0.15, 0.115, 0.11), 4);
    melt(limb(ax, v, n, 0.3, 0.34, 0.64, 0.68, 0.46, 0.46, 0.06, 0.05), 0.04, 0);
    melt(tube(ax, v, n, [0.34, 0.2, 0.62, 0.04, 0.54, 0.17, 0.56, 0.045, 0.72, 0.26, 0.44, 0.04]), 0.04, 0);
    // The jaw juts out, the flews hang down either side of it.
    const jaw = smax(rect(x, v + 0.5, 0.46, 0.34, 0.16), n - 0.8 + 0.5 * x * x + 0.5 * (v + 0.42) * (v + 0.42), 0.14);
    add(jaw < 0.05 ? jaw + 0.02 * smooth(-0.3, -0.6, v) * sin(ax * 26 + 1.6) : jaw, 7);
    melt(tube(ax, v, n, [0, 0.02, 0.7, 0.17, 0.3, -0.03, 0.66, 0.18, 0.56, -0.26, 0.54, 0.19, 0.62, -0.6, 0.4, 0.16]), 0.02, 5);
    carve(tube(ax, v, n, [0, -0.2, 0.88, 0.045, 0.28, -0.22, 0.82, 0.045, 0.42, -0.36, 0.7, 0.045, 0.46, -0.74, 0.5, 0.04]), 0.02, 8);
    // Rope of skin over a broad flat nose.
    melt(tube(ax, v, n, [0, 0.32, 0.72, 0.06, 0.2, 0.26, 0.74, 0.065, 0.42, 0.08, 0.7, 0.06, 0.66, -0.14, 0.5, 0.04]), 0.03, 5);
    add(egg(x, v - 0.12, n - 0.86, 0.2, 0.11, 0.1), 6);
    add(limb(x, v, n, 0, 0.06, 0.87, 0, -0.1, 0.86, 0.045, 0.03), 6);
    carve(egg(ax - 0.1, v - 0.1, n - 0.97, 0.05, 0.035, 0.05), 0.02, 6);
    if (material() === 0) paint(poly(ax, v + 0.06 * noise(x * 9, v * 9, 1, 3), DUKE1_BLAZE), 9);
  }
  return dist();
}, { step: 0.6 });

// --- CozCaps: Growler ----------------------------------------------------------------------------
// A cat with a soft square head: one eye a huge smooth bulge under a drawn-down lid, a thick patch over the other,
// a button of a nose. The fur is only scratched in.

const growlerEye = [-0.92, -0.04, -0.86, 0.2, -0.66, 0.36, -0.42, 0.28, -0.14, 0.02, -0.2, -0.16, -0.42, -0.3, -0.72, -0.28];
const growlerPatch = [0.02, 0.42, 0.14, 0.52, 0.62, 0.47, 0.92, 0.26, 1.02, 0.08, 0.86, -0.2, 0.6, -0.34, 0.34, -0.26, 0.16, 0.06];
const growlerNose = [-0.26, -0.48, -0.16, -0.36, 0.02, -0.34, 0.14, -0.46, 0.14, -0.58, 0.02, -0.66, -0.12, -0.67, -0.24, -0.6];

model('1084305b', 'CozCaps', 'Growler', 'body ear eye patch strap nose', { ear: 'body', patch: 'body', strap: 'patch', nose: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.46, 1.14, 0.34, 0.5), rect(x, y, 1, 1, 0.5), 0.1), 0);
  melt(egg(x, v + 0.42, n - 0.06, 0.92, 0.56, 0.42), 0.16, 0);
  if (dist() < 0.06) swell(0.004 * sin(x * 30 + 8 * noise(x * 3, v * 4, n * 4, 5)) * max(smooth(0.2, 0.45, v), smooth(0.3, 0.5, x) * smooth(-0.7, -0.5, v)));
  if (n > -0.5 && v > 0.3) {
    // Pointed ears on the back corners, open at the front.
    melt(limb(ax, v, n, 0.68, 0.6, 0.02, 0.98, 1.05, 0.06, 0.3, 0.05), 0.12, 1);
    carve(egg((ax - 0.84) * 0.84 - (v - 0.84) * 0.54, (v - 0.84) * 0.84 + (ax - 0.84) * 0.54, n - 0.24, 0.11, 0.2, 0.13), 0.05, 1);
  }
  if (n > 0) {
    // The eye bulges out from under its lid.
    const e = poly(x, v, growlerEye) - 0.05;
    melt(tube(x, v, n, [-0.94, 0.16, 0.24, 0.06, -0.68, 0.44, 0.38, 0.08, -0.4, 0.36, 0.44, 0.08, -0.08, 0.06, 0.46, 0.05]), 0.08, 0);
    add(smax(e, egg(x + 0.52, v - 0.02, n - 0.24, 0.5, 0.44, 0.42), 0.14), 2);
    // The patch, its string and the knot on the edge.
    const p = poly(x, v, growlerPatch) - 0.05;
    add(smax(p, egg(x - 0.54, v - 0.08, n - 0.2, 0.7, 0.62, 0.46), 0.14), 3);
    if (p < 0) carve(min(ball(x - 0.34, v - 0.28, n - 0.72, 0.115), ball(x - 0.58, v - 0.3, n - 0.71, 0.105), ball(x - 0.42, v - 0.0, n - 0.74, 0.115), ball(x - 0.68, v - 0.02, n - 0.7, 0.115)), 0.04, 3);
    add(ball(x - 1.03, v - 0.1, n - 0.24, 0.085), 3);
    add(tube(x, v, n, [0.12, 0.44, 0.46, 0.055, 0.06, 0.62, 0.36, 0.05, 0.02, 0.92, 0.1, 0.045]), 4);
    // Nose, the split lip, whisker holes.
    add(smax(poly(x, v, growlerNose) - 0.04, egg(x + 0.05, v + 0.5, n - 0.38, 0.32, 0.3, 0.22), 0.1), 5);
    sink(line(x, v, -0.05, -0.74, -0.05, -0.92, 0.022), 0.04, 0);
    if (v < -0.4) sink(disc(every(ax - 0.5, 2, 0.24), v + 0.7 + 0.2 * (ax - 0.5), 0.03), 0.04, 0);
  }
  return dist();
}, { step: 0.6 });

// --- Alpha Keycaps: Alpha Ape --------------------------------------------------------------------
// A gorilla's face laid over a furry key: brows like goggles, a frown across a great round muzzle, one tooth out.

const alphaapeBrow = [0.08, 0.52, 0.56, 0.12, 0.3, 0.6, 0.56, 0.15, 0.62, 0.6, 0.46, 0.15, 0.86, 0.4, 0.34, 0.12, 0.92, 0.14, 0.28, 0.1, 0.84, -0.06, 0.3, 0.09, 0.62, -0.09, 0.42, 0.075, 0.4, 0.0, 0.52, 0.065, 0.2, 0.12, 0.6, 0.08];

model('879cbdc7', 'Alpha Keycaps', 'Alpha Ape', 'body brow muzzle socket eye tusk', { brow: 'body', muzzle: 'brow', socket: 'body', tusk: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.06, 0.28, 0.16), 0);
  // Thick fur: straight up over the crown, fanning out at the cheeks, combed down the sides.
  if (dist() < 0.06) swell(0.026 * sin((v > 0.45 ? ax * 26 : atan2(v - 0.45, ax) * 26) + 3 * noise(x * 3, v * 3, n * 3, 4)));
  if (n > -0.1) {
    // Both eyes sit in one frame of heavy brow.
    carve(egg(ax - 0.54, v - 0.24, n - 0.44, 0.34, 0.27, 0.42), 0.05, 3);
    add(ball(ax - 0.42, v - 0.22, n - 0.4, 0.15), 4);
    melt(tube(ax, v, n, alphaapeBrow), 0.04, 1);
    melt(limb(x, v, n, 0, 0.5, 0.52, 0, 0.12, 0.6, 0.12, 0.13), 0.05, 1);
    if (v > 0.3 && dist() < 0.05) sink(min(line(ax, v, 0.075, 0.34, 0.085, 0.72, 0.025), line(ax, v, 0.3, 0.56, 0.24, 0.76, 0.022)), 0.06, 1);
    // Muzzle: lip above the frown, a ribbed chin below it.
    melt(egg(x, v + 0.52, n - 0.42, 0.58, 0.46, 0.42), 0.03, 2);
    melt(egg(x, v + 0.2, n - 0.6, 0.4, 0.14, 0.24), 0.05, 2);
    if (dist() < 0.05) {
      if (material() === 2 && v < -0.6) swell(0.02 * sin(ax * 30) * smooth(-0.58, -0.68, v));
      sink(max(abs(v + 0.36 + 0.62 * x * x) - 0.04, ax - 0.54), 0.1, 2, 0.02);
      sink(max(abs(v + 0.6 + 0.42 * x * x) - 0.02, ax - 0.44), 0.04, 2);
    }
    // Flared nostrils.
    melt(limb(x, v, n, 0, 0.14, 0.7, 0, -0.06, 0.84, 0.07, 0.07), 0.05, 1);
    melt(ring(ax - 0.15, (v - 0.04) * 0.9 + 0.3 * (ax - 0.15), n - 0.78, 0.11, 0.05), 0.03, 1);
    carve(egg(ax - 0.15, v - 0.04, n - 0.82, 0.075, 0.08, 0.14), 0.02, 3);
    // One tooth, up from the corner of the mouth.
    add(tube(x, v, n, [-0.44, -0.44, 0.74, 0.07, -0.5, -0.28, 0.76, 0.1, -0.42, -0.1, 0.78, 0.03]), 5);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#e8d8a0' } });

// --- Keyzen: Ari ---------------------------------------------------------------------------------
// A plump little beast folded up on its key, all soft swellings: flat round eyes, a moon on its forehead between two
// horn buds, short ears on the back corners, paws tucked under the chin.

model('1c7f504d', 'Keyzen', 'Ari', 'body ear horn moon eye mouth claw', { ear: 'body', horn: 'moon', moon: 'body', mouth: 'moon', eye: 'body', claw: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.36, 0, 0.66), 0);
  // The body bulges out on every side.
  melt(smax(rect(x, v - 0.1, 0.84, 0.8, 0.5), max(n - 0.42, -0.4 - n), 0.34), 0.16, 0);
  melt(egg(ax - 0.78, y - 0.1, z - 0.56, 0.2, 0.28, 0.24), 0.14, 0);
  melt(egg(ax - 0.72, y - 0.62, z - 0.5, 0.26, 0.26, 0.26), 0.14, 0);
  // Ears on the back corners, two horn buds in front of them.
  melt(limb(ax, v, n, 0.74, 0.68, 0.08, 0.94, 0.94, 0.1, 0.24, 0.07), 0.08, 1);
  if (n > 0) {
    add(egg((ax - 0.43) * 0.9 - (v - 0.76) * 0.44, (v - 0.76) * 0.9 + (ax - 0.43) * 0.44, n - 0.32, 0.13, 0.16, 0.12), 2);
    // Paws under the chin: a round elbow and a small claw each, and the feet below them.
    melt(egg(ax - 0.7, v + 0.38, n - 0.26, 0.29, 0.27, 0.27), 0.09, 0);
    melt(egg(ax - 0.5, v + 0.78, n - 0.26, 0.36, 0.17, 0.2), 0.12, 0);
    add(egg((ax - 0.29) * 0.9 + (v + 0.45) * 0.4, (v + 0.45) * 0.9 - (ax - 0.29) * 0.4, n - 0.44, 0.13, 0.18, 0.15), 6);
    // Eyes, mouth and moon like pieces of flat candy.
    raise(disc(ax - 0.4, v - 0.14, 0.215), 0.06, 4);
    raise(line(ax, v, 0, 0.0, 0.15, -0.12, 0.05), 0.06, 5);
    raise(max(disc(x - 0.03, v - 0.6, 0.23), -disc(x + 0.08, v - 0.67, 0.19)), 0.06, 3);
  }
  return dist();
}, { step: 0.65, defaults: {} });

// --- Bro Caps: Rustler ---------------------------------------------------------------------------
// A gorilla's face on a tall arched key: a smooth heavy brow, small eyes, a broad nose with open nostrils and a wide
// closed smile. The hair is no more than fine lines.

const rustlerFace = [0, 0.24, 0.13, 0.2, 0.2, 0.0, 0.34, -0.16, 0.54, -0.42, 0.58, -0.7, 0.46, -0.93, 0.2, -1.02, 0, -1.03];

model('5bfdd6a2', 'Bro Caps', 'Rustler', 'body face eye pupil hollow', { face: 'body', eye: 'body', pupil: 'eye', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.38, 1.26, 0.36, 0.34), 0);
  if (n > 0) {
    // Brow, nose and a full muzzle.
    melt(tube(ax, v, n, [0, 0.34, 0.44, 0.13, 0.34, 0.38, 0.42, 0.15, 0.68, 0.2, 0.26, 0.11]), 0.14, 0);
    melt(limb(x, v, n, 0, 0.24, 0.44, 0, -0.18, 0.54, 0.12, 0.19), 0.12, 1);
    melt(egg(x, v + 0.54, n - 0.3, 0.6, 0.42, 0.4), 0.16, 1);
    melt(egg(ax - 0.12, v + 0.18, n - 0.66, 0.14, 0.12, 0.12), 0.06, 1);
    carve(egg(ax - 0.11, v + 0.21, n - 0.8, 0.07, 0.08, 0.1), 0.03, 4);
    // Eyes set deep on either side of the bridge.
    carve(egg(ax - 0.38, v - 0.12, n - 0.56, 0.23, 0.15, 0.18), 0.09, 4);
    add(egg(ax - 0.37, v - 0.12, n - 0.43, 0.13, 0.1, 0.09), 2);
    paint(max(disc(ax - 0.36, v - 0.12, 0.05), 0.4 - n), 3);
    melt(tube(ax, v, n, [0.22, 0.05, 0.42, 0.03, 0.36, 0.0, 0.41, 0.035, 0.54, 0.05, 0.33, 0.03]), 0.06, 0);
  }
  const inside = poly(ax, v, rustlerFace);
  if (material() < 2 && n > 0) { paint(1, 0); if (dist() < 0.3) add(dist() - 0.001, inside < 0 ? 1 : 0); }
  // Hair lies back from the face all round.
  if (inside > 0.06 && dist() < 0.05 && material() === 0) swell(0.007 * sin(atan2(v + 0.05, ax) * 30 + 7 * noise(x * 3, v * 3, n * 3, 6)) * smooth(0.06, 0.3, inside));
  // The smile, deeper at the corners, and the lip under it.
  if (n > 0.2 && inside < 0) sink(max(abs(v + 0.68 - 0.62 * x * x) - 0.035, ax - 0.46), 0.08, 4);
  return dist();
}, { step: 0.6 });

// --- Bro Caps: Toadster --------------------------------------------------------------------------
// A fat toad sitting upright, filling the key like a pyramid: a round belly down to the desk, thick arms hanging in
// front of the haunches, skin in folds under the chin. The head is broad and blunt, with bulging eyes on top under heavy
// lids that end in a point, and one long closed smile from side to side.

model('6fa83482', 'Bro Caps', 'Toadster', 'body belly eye pupil lid lip mouth', { belly: 'body', lid: 'body', lip: 'body', mouth: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.66, 0.4, 0, 0.98), 0);
  if (dist() > 0.9) return dist() - 0.65;
  // Back, haunches, belly, and a throat as broad as the head.
  melt(egg(x, y - 0.24, z - 0.6, 0.82, 0.74, 0.58), 0.12, 0);
  melt(egg(ax - 0.74, y - 0.42, z - 0.26, 0.27, 0.54, 0.38), 0.16, 0);
  melt(egg(x, y + 0.34, z - 0.46, 0.72, 0.64, 0.56), 0.08, 0);
  if (y < -0.3 && z < 0.95 && material() === 0) paint(disc(x, z - 0.42, 0.56, 0.52), 1);
  // Arms from the shoulders to the front corners.
  melt(tube(ax, y, z, [0.62, -0.12, 0.88, 0.18, 0.84, -0.44, 0.52, 0.2, 0.82, -0.74, 0.2, 0.18]), 0.09, 0);
  melt(egg(ax - 0.78, y + 0.86, z - 0.08, 0.2, 0.15, 0.1), 0.06, 0);
  if (z > 0.6) {
    // Head; m is the height over the mouth, which rises towards the corners.
    const e = box(x, y + 0.18, z - 1.02, 0.72, 0.58, 0.33, 0.3), m = z - 0.98 - 0.42 * ax * ax;
    if (y < -0.1) {
      // The smile is one dark crease with the lips closed over it.
      melt(max(e + 0.01, m), 0.12, 0);
    }
    melt(e, 0.05 + 0.11 * smooth(-0.5, -0.1, y), 0);
    if (y < -0.1) {
      paint(max(abs(m + 0.08) - 0.08, e - 0.06, y + 0.25), 5);
      carve(max(hypot(m, e) - 0.045, y + 0.27), 0.03, 6);
      paint(max(abs(m) - 0.042, e - 0.02, y + 0.25), 6);
    }
    carve(ball(ax - 0.1, y + 0.72, z - 1.2, 0.04), 0.02, 6);
    // Eyes on top, looking outwards.
    melt(egg(ax - 0.37, y + 0.26, z - 1.36, 0.22, 0.25, 0.21), 0.07, 4);
    melt(limb(ax, y, z, 0.42, -0.2, 1.44, 0.59, -0.16, 1.53, 0.1, 0.04), 0.06, 4);
    add(ball(ax - 0.39, y + 0.37, z - 1.4, 0.17), 2);
    if (material() === 2) paint(ball(ax - 0.46, y + 0.48, z - 1.51, 0.085), 3);
  }
  // Warts, and wrinkles under the chin.
  if (dist() < 0.05 && material() < 2) swell(0.05 * max(0, noise(x * 7, y * 7, z * 7, 9) - 0.62) + 0.008 * sin(z * 50 + 9 * noise(x * 3, y * 3, z * 3, 5)) * smooth(0.5, 0.7, z) * smooth(0.95, 0.85, z));
  return dist();
}, { step: 0.65, defaults: { eye: '#e02c30' } });

// --- KrakenKap: Brox -----------------------------------------------------------------------------
// A furious boar: a huge snout in the middle, lips dragged back off its tusks, one earring, a tuft of beard.

const broxSnout = [0, 0.36, 0.13, 0.33, 0.35, 0.04, 0.5, -0.2, 0.49, -0.42, 0.3, -0.54, 0, -0.56];

model('d769057d', 'KrakenKap', 'Brox', 'body ear snout eye tusk beard ring mouth nostril', { ear: 'body', snout: 'body', beard: 'tusk', ring: 'tusk', nostril: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.14, 0.38, 0.26), 0);
  if (n > -0.4 && v > 0.3) {
    // Thick ears on the top corners.
    const e = poly(ax, v, [0.54, 0.76, 0.9, 0.98, 0.96, 0.86, 0.86, 0.52]) - 0.13;
    melt(smax(e, abs(n - 0.06) - 0.2, 0.18), 0.08, 1);
    carve(egg((ax - 0.84) * 0.7 - (v - 0.76) * 0.7, (v - 0.76) * 0.7 + (ax - 0.84) * 0.7, n - 0.26, 0.13, 0.24, 0.15), 0.05, 1);
    add(egg(x + 1.02, v - 0.68, n - 0.24, 0.11, 0.17, 0.12), 6);
  }
  if (n > 0) {
    melt(egg(x, v - 0.6, n - 0.14, 0.62, 0.36, 0.36), 0.1, 0);
    melt(egg(ax - 0.6, v + 0.3, n - 0.24, 0.38, 0.5, 0.36), 0.1, 0);
    // Scowl.
    carve(egg((ax - 0.42) * 0.93 + (v - 0.24) * 0.36, (v - 0.24) * 0.93 - (ax - 0.42) * 0.36, n - 0.64, 0.23, 0.13, 0.18), 0.04, 0);
    add(egg((ax - 0.42) * 0.93 + (v - 0.24) * 0.36, (v - 0.24) * 0.93 - (ax - 0.42) * 0.36, n - 0.53, 0.18, 0.105, 0.09), 3);
    melt(tube(ax, v, n, [0.1, 0.32, 0.56, 0.1, 0.4, 0.45, 0.52, 0.12, 0.66, 0.54, 0.36, 0.1]), 0.14, 0);
    // Lips curled up at the sides, tusks inside them.
    melt(tube(ax, v, n, [0, -0.78, 0.5, 0.13, 0.36, -0.82, 0.5, 0.12, 0.74, -0.74, 0.4, 0.13, 0.92, -0.46, 0.3, 0.12, 0.82, -0.2, 0.36, 0.09]), 0.04, 0);
    carve(tube(ax, v, n, [0.34, -0.62, 0.64, 0.1, 0.62, -0.56, 0.6, 0.15, 0.74, -0.36, 0.52, 0.1]), 0.04, 7);
    add(tube(ax, v, n, [0.42, -0.6, 0.5, 0.1, 0.64, -0.52, 0.47, 0.14, 0.74, -0.38, 0.42, 0.07]), 4);
    // Snout: a blunt wedge with two long holes.
    add(smax(poly(ax, v, broxSnout) - 0.05, n - 0.92 + 0.35 * v * v - 0.1 * v, 0.16), 2);
    carve(egg(ax - 0.17 - 0.12 * (v + 0.14), v + 0.14, n - 0.94, 0.08, 0.2, 0.16), 0.03, 8);
    // Beard.
    add(smin(limb(ax, v, n, 0.1, -0.84, 0.56, 0.08, -1.08, 0.46, 0.15, 0.1), limb(x, v, n, 0, -0.84, 0.58, 0, -1.1, 0.46, 0.12, 0.09), 0.02) - 0.02 * sin(x * 38), 5);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f2ee', tusk: '#ece6d8', mouth: '#1c181c' } });
