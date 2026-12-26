// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, thorns, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models28.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Dwarf Factory: The Primal Mecha -----------------------------------------------------------------
// Mc.Voyager X: the head of a mechanical dragon with upright ears, laid across a dark glass block in an armoured frame.

const primalNeck = [0.12, 0.3, 1.2, 0.15, 0.4, 0.22, 1.18, 0.14, 0.56, -0.02, 1.06, 0.12, 0.54, -0.28, 0.94, 0.09];
const primalWires = [-0.62, -0.4, 0.8, 0.045, -0.3, -0.62, 0.84, 0.045, 0.1, -0.5, 0.86, 0.045, 0.24, -0.72, 0.8, 0.045, -0.06, -0.86, 0.76, 0.04];
const primalWires2 = [-0.5, -0.16, 0.8, 0.045, -0.2, -0.36, 0.86, 0.05, 0.02, -0.26, 0.84, 0.045, 0.3, -0.5, 0.82, 0.045, 0.6, -0.42, 0.78, 0.045];

model('31f65295', 'Dwarf Factory', 'The Primal Mecha', 'body bumper stripe pipe rig glass wire head snout jaw joint mark tooth', {
  stripe: 'bumper', pipe: 'bumper', wire: 'bumper', snout: 'head', jaw: 'head', tooth: 'joint',
}, (x, y, z) => {
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071;
  begin();
  // Frame: a low armoured box with a colored foot and a deep corner bumper.
  const o = rect(x, y, 1.03, 1.03, 0.2);
  add(smax(o, z - 0.56, 0.06), 0);
  if (z < 0.62 && dist() < 0.06) {
    const s = abs(x) > abs(y) ? y : x;
    if (z < 0.12) paint(-1, 2);
    else if (abs(z - 0.42) < 0.018 || abs(s + 0.5) < 0.02) swell(-0.03);
    else if (z > 0.18 && z < 0.36 && sin(s * 31) > 0.2 && s > -0.4) paint(-1, 4);
  }
  add(smax(smax(rect(x, y, 1.09, 1.09, 0.22), 0.94 - (x - y) * 0.7071, 0.05), abs(z - 0.3) - 0.3, 0.06), 1);
  // The rim the glass sits in; a loop of rail at the far corner, a pipe along the front edge.
  add(hypot(rect(x, y, 0.93, 0.93, 0.2), z - 0.56) - 0.075, 0);
  add(hypot(rect(y - 0.66, z - 0.4, 0.2, 0.13, 0.08), x - 1.04) - 0.05, 2);
  add(hypot(rect(x + 0.72, z - 0.34, 0.16, 0.1, 0.05), y + 1.03) - 0.02, 11);
  add(tube(x, y, z, [-0.62, -0.92, 0.64, 0.1, 0.46, -0.94, 0.64, 0.085]), 3);
  add(ball(x + 0.66, y + 0.9, z - 0.62, 0.14), 3);
  add(limb(x, y, z, 0.94, -0.5, 0.64, 0.94, -0.26, 0.64, 0.1, 0.1) + 0.012 * sin(y * 70), 4);
  if (z < 0.5) return max(dist(), -z);
  // The glass block, open towards us so that its dark walls stand behind the head.
  const k = clamp((z - 0.5) / 0.9), g = rect(x, y, 0.88 - 0.22 * k, 0.88 - 0.22 * k, 0.1), lid = 0.88 + 0.5 * smooth(-0.7, 0.75, q);
  add(smax(g, z - lid, 0.03) * 0.95, 5);
  carve(max(g + 0.055, 0.78 - z), 0.02, 5);
  if (z < 0.98) {
    add(tube(p, q, z, primalWires), 6);
    add(tube(p, q, z, primalWires2), 4);
    add(limb(p, q, z, -0.08, -0.42, 0.88, 0.0, -0.4, 0.94, 0.1, 0.09), 4);
  }
  // Head: u runs from the back of the skull to the tip of the snout, w across it.
  const u = (0.18 - p) * 0.94 + (0.34 - q) * 0.34, w = (q - 0.34) * 0.94 + (0.18 - p) * 0.34, t = z - 1.28 + 0.12 * u, aw = abs(w);
  if (abs(t) < 0.9) {
    const W = 0.24 - 0.13 * smooth(0.3, 1.05, u) - 0.05 * smooth(0.2, -0.05, u);
    add(smax(smax(rect(u - 0.5, w, 0.52, W, 0.1), abs(t) - 0.14 + 0.3 * aw, 0.06), -0.02 - u, 0.05), 7);
    if (u > 0.56 && material() === 7) paint(-1, 8);
    add(box(u - 0.3, aw - 0.15, t - 0.07, 0.24, 0.035, 0.05, 0.02), 7);
    // White line work: a cross on the brow, a forked outline, an arrow head at the nose.
    if (t > 0) {
      const a = min(line(u, w, 0.12, 0.1, 0.3, -0.1, 0.028), line(u, w, 0.12, -0.1, 0.3, 0.1, 0.028)), b = min(line(u, aw, 0.36, 0.0, 0.48, 0.12, 0.024), line(u, aw, 0.48, 0.12, 0.68, 0.115, 0.024));
      paint(min(b, abs(poly(u, w, [0.82, 0.05, 0.82, -0.05, 0.93, 0])) - 0.018), 11);
      paint(a, 10);
    }
    // Lower jaw in two prongs, hinged on an eye like a bolt.
    add(limb(p, q, z, -0.02, -0.04, 1.14, 0.22, -0.42, 1.0, 0.13, 0.07), 9);
    add(limb(p, q, z, 0.18, 0.06, 1.14, 0.42, -0.3, 1.0, 0.1, 0.05), 9);
    add(limb(p, q, z, 0.54, -0.28, 0.96, 0.36, -0.52, 0.9, 0.08, 0.05), 9);
    const e = hypot(p + 0.02, q + 0.0);
    add(smax(e - 0.13, abs(z - 1.26) - 0.07, 0.03), 10);
    paint(max(abs(e - 0.065) - 0.022, 1.3 - z), 4);
    add(smax(hypot(p - 0.18, q - 0.08) - 0.09, abs(z - 1.26) - 0.06, 0.03), 10);
    // Neck, bent back under the head, with a row of teeth on its outer edge.
    add(tube(p, q, z, primalNeck), 9);
    for (let i = 0; i < 6; i++) { const a = 1.25 - i * 0.42; add(box(p - 0.2 - 0.44 * cos(a), q + 0.06 - 0.44 * sin(a), z - 1.24 + 0.05 * i, 0.055, 0.055, 0.07, 0.02), 12); }
    // Ears like blades, black inside.
    for (const s of [-0.16, 0.2]) {
      add(limb(p, q, z, s, 0.36, 1.3, s + 0.01, 0.52, 1.44, 0.1, 0.105), 10);
      const l = clamp((z - 1.34) / 0.6), f = p - s - 0.03 * l, b = q - 0.46 - 0.2 * l;
      add(smax(hypot(f, b * 1.3) - 0.12 * (1 - l) * (0.6 + 1.6 * l) - 0.03, abs(z - 1.62) - 0.3, 0.04), 7);
      paint(max(hypot(f, z - 1.6) - 0.05, b), 4);
    }
    // Side gun along the far cheek.
    add(limb(p, q, z, -0.2, 0.36, 1.2, -0.66, 0.2, 1.14, 0.06, 0.045), 4);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { rig: '#4c4a50', glass: '#1c1b20', mark: '#f0eeec' } });

// --- Dwarf Factory: Albert XI ---------------------------------------------------------------------
// A gorilla scowling out of a space helmet: the visor fills the face of the key, armour plates all round it.

const albertPlate = [-0.72, 0.86, -0.46, 1.04, 0.46, 1.04, 0.72, 0.86, 0.64, 0.74, 0.36, 0.64, -0.36, 0.64, -0.64, 0.74];
const albertChin = [-0.44, -0.6, -0.26, -0.47, 0.26, -0.47, 0.44, -0.6, 0.26, -0.82, -0.26, -0.82];

model('901812bf', 'Dwarf Factory', 'Albert XI', 'body plate trim lamp lamp2 button face brow hollow glare', { plate: 'body', trim: 'body', lamp2: 'lamp', brow: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.2, 0.34, 0.16), 0);
  if (n < -0.15) return dist();
  // The visor, wide at the top and drawn in at the jaw, with the face right behind it.
  const W = 0.58 + 0.3 * smooth(-0.55, 0.1, v), o = rect(x, v - 0.04, W, 0.62, 0.26) * 0.9;
  carve(max(o, 0.02 - n), 0.05, 8);
  if (o < 0.1) {
    add(max(egg(x, v + 0.02, n - 0.02, 0.92, 0.78, 0.32), o + 0.02), 6);
    // Brow in deep upright folds, hanging over two slits.
    melt(limb(ax, v, n, 0, 0.45, 0.4, 0.56, 0.42, 0.28, 0.17, 0.13), 0.06, 7);
    if (v > 0.26 && dist() < 0.05) swell(0.016 * cos(x * 26));
    carve(limb(ax, v, n, 0.17, 0.29, 0.5, 0.6, 0.36, 0.34, 0.085, 0.06), 0.03, 8);
    // Nose: a bridge that forks round two big nostrils.
    melt(limb(x, v, n, 0, 0.27, 0.36, 0, 0.16, 0.46, 0.09, 0.1), 0.08, 6);
    melt(tube(ax, v, n, [0.09, 0.27, 0.44, 0.08, 0.34, 0.2, 0.44, 0.1, 0.42, 0.02, 0.4, 0.09]), 0.05, 6);
    // Muzzle and lips.
    melt(egg(x, v + 0.17, n - 0.26, 0.58, 0.26, 0.32), 0.08, 6);
    melt(egg(x, v + 0.44, n - 0.24, 0.42, 0.15, 0.28), 0.05, 6);
    carve(egg(ax - 0.2, v - 0.12 + 0.3 * (ax - 0.2), n - 0.58, 0.135, 0.1, 0.17), 0.03, 8);
    melt(egg(x, v - 0.1, n - 0.52, 0.065, 0.09, 0.09), 0.03, 6);
    carve(tube(ax, v, n, [0, -0.27, 0.59, 0.04, 0.24, -0.29, 0.56, 0.04, 0.5, -0.42, 0.42, 0.04]), 0.03, 8);
    // Folds running out over the cheeks.
    if (ax > 0.5 && v < 0.24 && dist() < 0.05) swell(0.016 * sin((v - (ax - 0.4) * 0.5) * 26));
    // Light caught along the top of the glass.
    add(tube(ax, v, n, [0, 0.6, 0.5, 0.06, 0.36, 0.59, 0.47, 0.06, 0.64, 0.48, 0.38, 0.035]), 9);
  }
  // Rim of the visor.
  add(hypot(o - 0.03, n - 0.36) - 0.045, 0);
  // Plate across the brow, with a row of holes at either end; blocks on the corners.
  add(smax(poly(x, v, albertPlate) - 0.01, abs(n - 0.32) - 0.2, 0.05), 1);
  if (n > 0.44) paint(min(disc(ax - 0.4, v - 0.8, 0.03), disc(ax - 0.5, v - 0.82, 0.03), disc(ax - 0.6, v - 0.85, 0.03)), 8);
  add(box(ax - 0.25, v - 1.0, n - 0.42, 0.06, 0.1, 0.08, 0.03), 0);
  add(box((ax - 0.9) * 0.95 + (v - 0.8) * 0.3, (v - 0.8) * 0.95 - (ax - 0.9) * 0.3, n - 0.24, 0.13, 0.18, 0.2, 0.05), 2);
  // Side plates carry two lamps each.
  add(box(ax - 0.99, v - 0.5, n - 0.24, 0.1, 0.13, 0.18, 0.04), 1);
  for (const k of [0.27, 0.07]) {
    const r = hypot(ax - 1.0, v - k);
    add(smax(r - 0.12, abs(n - 0.24) - 0.18, 0.03), 0);
    add(smax(r - 0.08, abs(n - 0.26) - 0.2, 0.04), k > 0.2 ? 3 : 4);
  }
  // Jaw guards, and the fat elbows of the suit in the lower corners.
  const p = (ax - 0.9) * 0.92 + (v + 0.28) * 0.4, q = (v + 0.28) * 0.92 - (ax - 0.9) * 0.4;
  add(box(p, q, n - 0.24, 0.15, 0.2, 0.22, 0.05), 2);
  add(box(ax - 0.72, v + 0.24, n - 0.38, 0.06, 0.06, 0.08, 0.02), 4);
  add(limb(ax, v, n, 0.98, -0.5, 0.1, 0.9, -0.84, 0.14, 0.17, 0.2), 2);
  add(limb(ax, v, n, 0.8, -0.96, 0.18, 0.44, -0.98, 0.28, 0.1, 0.08), 1);
  add(tube(ax, v, n, [0.76, -0.58, 0.32, 0.09, 0.6, -0.76, 0.36, 0.1, 0.36, -0.88, 0.34, 0.09]) + 0.018 * sin((ax - v) * 34), 0);
  // Chin plate with its button, and the arms that hold it.
  add(limb(ax, v, n, 0.38, -0.56, 0.44, 0.66, -0.46, 0.4, 0.075, 0.07), 1);
  add(smax(poly(x, v, albertChin) - 0.01, abs(n - 0.42) - 0.2 + 0.25 * abs(v + 0.6), 0.05), 1);
  add(box(x, v + 0.53, n - 0.62, 0.17, 0.05, 0.06, 0.03), 5);
  add(box(x, v + 0.97, n - 0.3, 0.17, 0.13, 0.14, 0.04), 1);
  return max(dist(), -z);
}, { step: 0.6, defaults: { hollow: '#17141a', glare: '#e8e6e8' } });

// --- Dwarf Factory: The Heist ----------------------------------------------------------------------
// Four thieves in hooded packs. Three wear a mask over fat smooth jowls, and a board with a face of its own across the
// brow: The Knuckles is a bulldog under a bear, Triple Q has a broad flat bill under a bird whose lower edge is cut in
// points, T-Bone a bull's nose with a ring in it under somebody in a green cap. The fourth, BB-5A, is a machine.

const heistBoard = [-0.86, 0.52, -0.86, 0.96, -0.66, 1.12, 0.66, 1.12, 0.86, 0.96, 0.86, 0.52];
const heistBear = [-0.86, 0.58, -0.86, 0.96, -0.66, 1.12, 0.66, 1.12, 0.86, 0.96, 0.86, 0.58];
const heistCap = [-0.92, 0.9, -0.9, 1.04, -0.6, 1.2, 0.6, 1.2, 0.9, 1.04, 0.92, 0.9];
const heistBeak = [-0.22, 0.9, 0.22, 0.9, 0, 0.58];
const heistMuzzle = [-0.1, 0.94, 0.1, 0.94, 0.21, 0.67, -0.21, 0.67];

// What sits in the middle of the jowls, and the face on the board.
const heistNose = {
  // A muzzle in two lobes over a small chin.
  knuckles(x, v, n, ax) {
    add(egg(x, v + 0.3, n - 0.56, 0.16, 0.13, 0.18), 11);
    add(egg(ax - 0.15, v + 0.06, n - 0.66, 0.24, 0.25, 0.24), 11);
    add(egg(x, v - 0.19, n - 0.82, 0.155, 0.115, 0.12), 12);
  },
  bill(x, v, n, ax) {
    // An upper half that arches over from a hump between the eyes and droops at both ends, a round lower half in it.
    add(egg(x, v + 0.03, n - 0.58, 0.37, 0.19, 0.22), 15);
    const w = v - 0.18 + 0.75 * x * x, o = n - 0.76 + 0.75 * x * x;
    add(smax(hypot(w, o) - 0.12, ax - 0.52, 0.1) * 0.66, 11);
    melt(egg(x, v - 0.22, n - 0.64, 0.17, 0.13, 0.2), 0.08, 11);
    add(egg(ax - 0.11, v - 0.19, n - 0.84, 0.06, 0.05, 0.04), 12);
  },
  // Two fat folds round the nostrils that meet in an arch, and the ring between them.
  bull(x, v, n, ax) {
    add(egg(x, v - 0.02, n - 0.56, 0.44, 0.3, 0.22), 11);
    melt(min(limb(ax, v, n, 0.02, 0.24, 0.74, 0.3, 0.1, 0.74, 0.12, 0.14), limb(ax, v, n, 0.3, 0.1, 0.74, 0.14, -0.14, 0.76, 0.14, 0.11), limb(ax, v, n, 0.36, -0.02, 0.6, 0.12, -0.26, 0.66, 0.12, 0.09)), 0.04, 11);
    carve(egg(ax - 0.14, v - 0.03, n - 0.86, 0.075, 0.06, 0.09), 0.03, 12);
    add(max(ring(x, v + 0.03, n - 0.9, 0.13, 0.042), v - 0.02), 15);
  },
};
const heistFace = {
  knuckles(x, v, h, ax) {
    add(ring(ax - 0.47, v - 0.88, h - 0.18, 0.13, 0.04), 3);
    add(egg(ax - 0.47, v - 0.88, h - 0.18, 0.12, 0.12, 0.09), 4);
    add(smax(poly(x, v, heistMuzzle) - 0.02, h - 0.3 + 0.3 * abs(x), 0.04), 5);
    paint(max(min(rect(x, v - 0.74, 0.022, 0.12), line(ax, v, 0, 0.88, 0.09, 0.95, 0.025)), 0.18 - h), 10);
    add(min(limb(ax, v, h, 0.5, 0.63, 0.18, 0.5, 0.7, 0.18, 0.04), limb(ax, v, h, 0.63, 0.65, 0.18, 0.63, 0.72, 0.18, 0.04)), 6);
  },
  bill(x, v, h, ax) {
    add(ring(ax - 0.47, v - 0.86, h - 0.18, 0.14, 0.04), 3);
    add(egg(ax - 0.47, v - 0.86, h - 0.18, 0.13, 0.13, 0.09), 4);
    paint(max(disc(x - sign(x) * 0.47 + 0.04, v - 0.86, 0.05, 0.05), 0.2 - h), 10);
    add(limb(ax, v, h, 0.3, 1.0, 0.18, 0.62, 1.05, 0.16, 0.05, 0.04), 19);
    add(smax(poly(x, v, heistBeak) - 0.02, h - 0.34 + 0.5 * abs(x), 0.04), 5);
    add(limb(ax, v, h, 0.28, 0.72, 0.18, 0.38, 0.66, 0.18, 0.035), 19);
  },
  bull(x, v, h, ax) {
    add(egg(ax - 0.42, v - 0.82, h - 0.17, 0.12, 0.1, 0.08), 4);
    paint(max(disc(ax - 0.42, v - 0.8, 0.045, 0.045), 0.2 - h), 10);
    add(egg(x, v - 0.8, h - 0.2, 0.15, 0.1, 0.12), 5);
    add(smax(poly(x, v, heistCap) + 0.02 * noise(x * 6, v * 6, 1, 4), abs(h - 0.13 + 0.12 * x * x + 0.6 * (v - 1.05) ** 2) - 0.16, 0.05), 3);
    add(smax(rect(x, v - 0.58, 0.36, 0.13, 0.03) + 0.015 * sin(x * 30), abs(h - 0.16) - 0.12, 0.03), 20);
  },
};

const heist = (who) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.36, 1.2, 0.2, 0.3), hypot(x * 0.84, y * 0.84, z * 0.3) - 1.02, 0.14), 0);
  if (who !== 'knuckles') add(smax(cap(x, y, z, 0.94, 0.3, 0, 0.62), n - 0.1, 0.1), 0);
  // Pack: a ringed speaker and a pouch on either side, bolts at the foot.
  const s = hypot(y - 0.12, z - 0.55);
  add(smax(s - 0.27, abs(ax - 0.94) - 0.1, 0.05), 0);
  add(hypot(s - 0.18, ax - 1.03) - 0.045, 1);
  add(egg(ax - 1.02, y - 0.12, z - 0.55, 0.05, 0.08, 0.08), 1);
  add(box(ax - 0.95, y + 0.5, z - 0.3, 0.1, 0.24, 0.12, 0.04), 0);
  add(tube(ax, y, z, [0.9, 0.62, 0.12, 0.08, 0.96, 0.56, 0.5, 0.07, 0.84, 0.5, 0.86, 0.07]), 1);
  add(ball(ax - 0.8, y + 0.84, z - 0.18, 0.11), 1);
  // The hood rolls round the face.
  const f = disc(x, v + 0.17, 0.86, 0.78);
  add(hypot(f - 0.03, n - 0.22) - 0.13, 1);
  // Cheeks.
  if (n > -0.3) {
    if (who === 'knuckles') {
      add(egg(x, v + 0.12, n - 0.12, 0.8, 0.74, 0.5), 7);
      melt(egg(ax - 0.36, v + 0.3, n - 0.3, 0.44, 0.4, 0.38), 0.12, 7);
    } else {
      add(egg(x, v + 0.08, n - 0.12, 0.8, 0.74, 0.46), 7);
      melt(egg(x, v + 0.28, n - 0.22, 0.82, 0.5, 0.46), 0.1, 7);
    }
    // Collar of ribbed wool under the chin.
    add(tube(ax, v, n, [0, -0.86, 0.36, 0.16, 0.4, -0.8, 0.32, 0.15, 0.7, -0.62, 0.2, 0.12]) + 0.028 * abs(sin(x * 15)), 13);
    // Mask of a thief: a band with points at the cheeks.
    const b = max(v - 0.6, 0.12 + 0.06 * cos(ax * 7) - 0.16 * smooth(0.45, 0.75, ax) - v, ax - 0.78);
    if (b < 0.03) { const e = dist(); add(smax(b, e - 0.04, 0.03), 8); }
    // Heavy-lidded eyes.
    const eu = ax - 0.37, ev = v - 0.33;
    paint(max(disc(eu, ev, 0.165, 0.115), 0.2 - n), 10);
    add(egg(eu, ev - 0.005, n - 0.52, 0.135, 0.095, 0.09), 9);
    paint(max(disc(eu + 0.01, ev, 0.05, 0.055), 0.46 - n), 10);
    add(egg(eu - 0.01, ev - 0.13 - 0.12 * eu, n - 0.5, 0.17, 0.05, 0.1), 8);
    heistNose[who](x, v, n, ax);
    // Plaster on one cheek.
    const pu = (x + 0.44) * 0.95 - (v + 0.46) * 0.3, pv = (v + 0.46) * 0.95 + (x + 0.44) * 0.3;
    if (rect(pu, pv, 0.19, 0.085, 0.07) < 0.03) { const e = dist(); add(smax(rect(pu, pv, 0.19, 0.085, 0.07), e - 0.025, 0.02), 14); }
  }
  // The board, thick and tipped back, with a face of its own.
  const h = n - 0.42 + 0.3 * (v - 0.8), a = who === 'bill' ? smax(poly(x, v, heistBoard), 0.52 + 0.26 * abs(x * 2.3 - round(x * 2.3)) - v, 0.02) : poly(x, v, heistBear);
  add(smax(a - 0.05, abs(h + 0.06) - 0.12, 0.05), 3);
  add(smax(a + 0.03 + 0.012 * sin(x * 23), abs(h - 0.06) - 0.12, 0.05), 2);
  if (h > 0.1) {
    if (dist() < 0.03) swell(0.012 * sin(v * 40 + 3 * noise(x * 3, v * 3, 1, 4)));
    heistFace[who](x, v, h, ax);
  }
  if (who === 'knuckles') add(box(ax - 0.93, v - 0.82, n - 0.32, 0.07, 0.13, 0.1, 0.03), 3);
  // Tufts of feather on the bird, leaves under the cap.
  else if (who === 'bill') {
    add(min(limb(ax, v, h, 0.78, 0.88, -0.02, 0.96, 1.05, 0.0, 0.09, 0.03), limb(ax, v, h, 0.82, 0.78, -0.02, 1.0, 0.88, 0.0, 0.08, 0.03)), 5);
    const c = ax * 3.4 - round(ax * 3.4);
    if (ax < 0.7) add(smax(disc(c / 3.4, v - 1.1, 0.13, 0.17), abs(h + 0.08) - 0.05, 0.03), 19);
  } else {
    add(smax(min(disc(ax - 0.9, v - 0.66 + 0.4 * (ax - 0.9), 0.17, 0.09), disc(ax - 0.96, v - 0.82, 0.08, 0.15)), abs(h - 0.02) - 0.07, 0.04), 19);
  }
  return max(dist(), -z);
};

// BB-5A: a bevelled screen where the board is, a pale plate with a slit of an eye under it, a jaw plate full of holes, and a
// cloth bag with straps over one shoulder. Cables hang out of the other side.
const heistScreen = [-0.72, 0.5, -0.8, 0.62, -0.8, 0.98, -0.66, 1.1, 0.66, 1.1, 0.8, 0.98, 0.8, 0.62, 0.72, 0.5, 0.24, 0.5, 0.16, 0.57, 0.08, 0.5, 0, 0.57, -0.08, 0.5, -0.16, 0.57, -0.24, 0.5];
const heistPlate = [-0.72, -0.02, -0.52, 0.18, 0.06, 0.32, 0.8, 0.36, 0.92, 0.2, 0.62, 0.04, 0.16, -0.04, -0.2, -0.14];
const heistJaw = [-0.3, -0.42, -0.14, -0.2, 0.3, -0.1, 0.98, 0.02, 1.0, -0.18, 0.4, -0.36, -0.2, -0.54];
const heistSlit = [-0.4, 0.1, -0.02, 0.2, 0.12, 0.08, -0.14, -0.03];
const heistRobot = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The pack, its flap and strap.
  add(smax(wedge(x, y, z, 0.92, 0.36, 1.1, 0.22, 0.3), hypot(x * 0.84, y * 0.84, z * 0.3) - 1.04, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.4;
  if (z < 0.6 && dist() < 0.05) swell(0.03 * noise(x * 5, y * 5, z * 5, 3));
  add(box(x - 0.34, y + 0.98, z - 0.24, 0.1, 0.06, 0.24, 0.03), 1);
  add(ball(x - 0.34, y + 1.03, z - 0.34, 0.05), 3);
  if (n > -0.4) {
    // Dark works behind the plates.
    add(smax(rect(x, v + 0.02, 0.84, 0.6, 0.2), n - 0.36, 0.06), 12);
    for (let i = 0; i < 6; i++) add(limb(x, v, n, 0.1 + 0.15 * i, -0.4 + 0.05 * i, 0.4, 0.08 + 0.15 * i, -0.68 + 0.04 * i, 0.32, 0.06, 0.06), 12);
    add(smax(poly(x, v, heistJaw) - 0.03, abs(n - 0.52 + 0.1 * x) - 0.1, 0.03), 3);
    if (material() === 3 && x > 0.05 && x < 0.55) { const p = x * 6.2 - round(x * 6.2), q = (v + 0.29 - 0.16 * x) * 6.2; if (abs(q) < 1) carve(max(hypot(p, q - round(q)) / 6.2 - 0.036, 0.5 - n), 0.01, 12); }
    add(smax(poly(x, v, heistPlate) - 0.03, abs(n - 0.64 + 0.14 * abs(x - 0.1)) - 0.1, 0.04), 17);
    carve(max(poly(x, v, heistSlit), 0.62 - n), 0.02, 12);
    add(egg(x + 0.09, v - 0.09, n - 0.68, 0.1, 0.06, 0.06), 4);
    add(min(line(x, v, 0.3, 0.3, 0.52, 0.32, 0.018), line(x, v, 0.3, 0.24, 0.44, 0.255, 0.018)) + max(0, 0.62 - n), 12);
    // The joint of the jaw.
    add(smax(disc(x + 0.36, v + 0.12, 0.17, 0.17), n - 0.62, 0.04), 18);
    add(ring(x + 0.36, v + 0.12, n - 0.63, 0.11, 0.03), 18);
    // Bag over the shoulder, two straps with buckles.
    const p = x + 0.62, q = v + 0.5, b = egg(p, q, n - 0.22, 0.34, 0.36, 0.44);
    add(b, 0);
    for (const c of [-0.14, 0.12]) { add(smax(abs(p - c) - 0.05, b - 0.035, 0.02), 1); add(max(abs(rect(p - c, q - 0.06, 0.075, 0.09, 0.01)) - 0.02, b - 0.07), 1); }
    add(tube(x, v, n, [-0.86, 0.36, 0.2, 0.07, -1.02, 0.16, 0.16, 0.06, -0.9, -0.06, 0.24, 0.06]), 5);
    add(tube(x, v, n, [-0.96, 0.4, 0.0, 0.07, -1.06, 0.1, -0.02, 0.06, -0.94, -0.2, 0.06, 0.07]), 1);
    add(limb(x, v, n, -1.06, 0.24, 0.12, -0.82, 0.12, 0.3, 0.06, 0.05), 5);
  }
  // The head: a bevelled box, and the screen sunk in its face.
  const h = n - 0.42 + 0.3 * (v - 0.8), a = rect(x, v - 0.83, 0.86, 0.34, 0.14);
  add(smax(a, abs(h + 0.1) - 0.32, 0.1), 2);
  add(smax(rect(x, v - 0.46, 0.5, 0.08, 0.04), abs(h + 0.06) - 0.2, 0.05), 3);
  if (h > 0.05) {
    const s = poly(x, v, heistScreen) + 0.06;
    // A little rounded, so that it does not shine all over at once.
    const k = h - 0.19 + 0.12 * x * x + 0.5 * (v - 0.84) ** 2;
    carve(max(s, -k), 0.02, 16);
    add(max(s, k - 0.01), 16);
    add(smax(line(ax, v, 0.36, 0.76, 0.56, 0.92, 0.055), h - 0.22, 0.03), 4);
    add(smax(min(line(x, v, -0.07, 0.72, -0.05, 0.78, 0.02), line(x, v, 0.07, 0.72, 0.05, 0.78, 0.02)), h - 0.21, 0.02), 6);
    if (abs(x) < 0.26) add(smax(abs(v - 0.6 - 0.04 * abs(((x * 6.2) % 1 + 1) % 1 - 0.5)) - 0.02, h - 0.22, 0.02), 6);
  }
  add(box(ax - 0.9, v - 0.8, h + 0.1, 0.07, 0.16, 0.14, 0.04), 1);
  return max(dist(), -z);
};

model('3a5029c0', 'Dwarf Factory', 'The Heist', 'body strap board rim boardeye boardnose dash face mask eye pupil snout nose collar patch bill screen plate joint leaf plank', {
  strap: 'body', rim: 'board', mask: 'body', snout: 'face', collar: 'board', patch: 'face', pupil: 'nose', bill: 'snout', screen: 'nose', plate: 'board', joint: 'rim', leaf: 'boardnose', plank: 'dash',
}, heist('bill'), {
  step: 0.6, defaults: { eye: '#f1efec', nose: '#4a1c24' },
  shapes: {
    knuckles: { map: heist('knuckles'), of: (name) => name.includes('Knuckles') },
    bull: { map: heist('bull'), of: (name) => name.includes('T-Bone'), defaults: { eye: '#f1efec', nose: '#3a1c20', bill: '#d8dce0', plank: '#7c4430' } },
    robot: { map: heistRobot, of: (name) => name.includes('BB-5A'), defaults: { nose: '#1c1c24', screen: '#14161c' } },
  },
});

// --- Dwarf Factory: Weapon Box -----------------------------------------------------------------------
// A canvas field pack left unzipped, a pistol lying across the opening on top of magazines, loose rounds and rag.

const weaponPockets = [[-0.34, 0.5], [0.42, 0.3]];
const weaponRounds = [[-0.02, -0.12, 0.3], [0.24, -0.02, 2.2], [0.1, -0.26, -0.3], [0.3, -0.2, 1.9], [-0.46, 0.64, 0.6]];

model('ad9f6816', 'Dwarf Factory', 'Weapon Box', 'body zip dark slide gun grip mag brass cloth bottle strap roll', { cloth: 'strap', bottle: 'zip', roll: 'body', gun: 'slide', grip: 'gun', zip: 'dark' }, (x, y, z) => {
  begin();
  // The bag: soft sides that sag in creases.
  const top = 0.84 - 0.08 * smooth(0.4, 1.0, z), side = rect(x, y, top + 0.1, top + 0.1, 0.24);
  add(smax(side, z - 0.98, 0.12), 0);
  if (dist() < 0.06 && z < 0.95) swell(0.022 * sin((abs(x) > abs(y) ? y : x) * 15 + 3 * noise(x * 3, y * 3, z * 2, 6)));
  // Unzipped: a dark well with a rolled edge and the teeth of the zip round it.
  const o = rect(x + 0.02, y - 0.02, 0.7, 0.7, 0.24);
  carve(max(o, 0.72 - z), 0.03, 2);
  const lip = 1.0 + 0.05 * sin(x * 4 + 1) + 0.06 * sin(y * 5);
  add(hypot(o - 0.09, z - lip + 0.04) - 0.09, 0);
  if (abs(o) < 0.12) add(hypot(o - 0.0, z - lip - 0.02) - 0.055 - 0.018 * sin(atan2(y, x) * 34), 1);
  // Front: a wide flat pocket and a narrower one, each under a flap with a strap, and a webbing handle above.
  if (y < -0.6) {
    for (const [c, w] of weaponPockets) {
      add(box(x - c, y + 0.98, z - 0.3, w * 0.9, 0.13, 0.28, 0.08), 0);
      add(box(x - c, y + 1.02, z - 0.52, w * 0.92, 0.13, 0.07, 0.04), 0);
      add(box(x - c, y + 1.1, z - 0.42, 0.065, 0.07, 0.17, 0.02), 10);
    }
    add(tube(x, y, z, [-0.36, -0.94, 0.8, 0.05, -0.3, -1.04, 0.82, 0.06, -0.02, -1.04, 0.82, 0.06, 0.04, -0.94, 0.8, 0.05]) + 0.02 * sin(x * 52), 10);
  }
  // Right side: a canteen in one pouch and a tin in the other.
  if (x > 0.5) {
    for (const c of [-0.46, 0.44]) {
      add(box(x - 0.98, y - c, z - 0.28, 0.16, 0.36, 0.28, 0.1), 0);
      add(hypot(rect(x - 0.98, y - c, 0.12, 0.32, 0.08), z - 0.56) - 0.05, 0);
      add(box(x - 1.12, y - c, z - 0.36, 0.05, 0.06, 0.24, 0.02), 10);
    }
    add(egg(x - 0.96, y + 0.46, z - 0.66, 0.17, 0.3, 0.24), 9);
    add(limb(x, y, z, 0.92, -0.46, 0.84, 0.92, -0.46, 1.04, 0.1, 0.115), 9);
    add(box(x - 0.96, y - 0.44, z - 0.66, 0.14, 0.3, 0.16, 0.05), 9);
  }
  if (x < -0.6) {
    add(box(x + 0.98, y + 0.1, z - 0.34, 0.13, 0.62, 0.3, 0.1), 0);
    add(box(x + 1.1, y + 0.1, z - 0.42, 0.05, 0.07, 0.2, 0.02), 10);
  }
  if (z > 0.6) {
    // Back corner: a bedroll, a buckled strap, a flap folded over.
    add(limb(x, y, z, -0.1, 0.86, 1.04, 0.42, 0.88, 0.98, 0.19, 0.17) + 0.016 * sin(x * 30), 11);
    add(egg(x - 0.72, y - 0.62, z - 0.98, 0.26, 0.28, 0.2), 0);
    add(box((x - 0.4) * 0.8 + (y - 0.62) * 0.6, (y - 0.62) * 0.8 - (x - 0.4) * 0.6, z - 1.06, 0.09, 0.2, 0.12, 0.04), 10);
    // Magazine, rounds, a rag.
    const mu = (x - 0.16) * 0.97 - (y + 0.5) * 0.24, mv = (y + 0.5) * 0.97 + (x - 0.16) * 0.24;
    add(box(mu, mv, z - 0.94, 0.33, 0.115, 0.12, 0.03), 6);
    add(box(mu - 0.3, mv, z - 0.96, 0.05, 0.13, 0.13, 0.02), 6);
    for (const [a, b, t] of weaponRounds) add(limb(x, y, z, a, b, 0.92, a + 0.13 * cos(t), b + 0.13 * sin(t), 0.95, 0.055, 0.035), 7);
    const cl = egg((x - 0.54) * 0.8 - (y + 0.04) * 0.6, (y + 0.04) * 0.8 + (x - 0.54) * 0.6, z - 0.92, 0.2, 0.34, 0.2);
    if (cl < 0.1) add(cl + 0.035 * sin(12 * (x - y) + 3 * sin(y * 7)), 8);
    else add(cl, 8);
    // The pistol: grip towards us, slide running up to the right.
    const u = (x + 0.02) * 0.925 + (y - 0.42) * 0.38, w = (y - 0.42) * 0.925 - (x + 0.02) * 0.38, t = z - 1.2;
    if (abs(t) < 0.4) {
      add(box(u, w - 0.02, t, 0.76, 0.135, 0.11, 0.035), 3);
      if (material() === 3) { if (u < -0.42 && u > -0.64 && dist() < 0.03) swell(-0.02 * (sin(u * 85) > 0 ? 1 : 0)); paint(max(rect(u - 0.12, w - 0.02, 0.12, 0.05), 0.07 - t), 2); }
      add(box(u - 0.02, w + 0.14, t + 0.02, 0.62, 0.06, 0.09, 0.02), 4);
      add(smax(poly(u, w, [-0.72, 0.0, -0.3, 0.0, -0.44, -0.74, -0.86, -0.68]) - 0.02, abs(t + 0.02) - 0.085, 0.05), 4);
      add(smax(poly(u, w, [-0.68, -0.14, -0.38, -0.14, -0.5, -0.66, -0.8, -0.61]) - 0.01, abs(t + 0.0) - 0.115, 0.04), 5);
      add(hypot(rect(u + 0.15, w + 0.27, 0.15, 0.11, 0.08), t) - 0.04, 4);
      add(limb(u, w, t, -0.15, -0.16, 0, -0.18, -0.3, 0, 0.035, 0.03), 4);
      add(limb(u, w, t, -0.7, 0.04, 0, -0.8, 0.1, 0, 0.05, 0.04), 4);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { dark: '#1b1a1e', brass: '#d8942c' } });

// --- Dwarf Factory: Great Duckie -------------------------------------------------------------------------
// A bath duck afloat in a globe on a square foot, with whatever it lives in rearing up behind it.

model('4f7dc40a', 'Dwarf Factory', 'Great Duckie', 'body rim floor wall tip duck beak eye hat trim coat prop prop2', {
  hat: 'duck', trim: 'hat', coat: 'duck', tip: 'wall', prop2: 'prop', rim: 'body',
}, (x, y, z) => {
  begin();
  // The foot, and the rolled rim the globe sits in.
  add(box(x, y, z - 0.3, 1.02 - 0.05 * z, 1.02 - 0.05 * z, 0.32, 0.3), 0);
  const o = rect(x, y, 0.95, 0.95, 0.4);
  add(smax(smax(abs(o + 0.01) - 0.075, z - 0.74, 0.07), 0.55 - z, 0.03), 1);
  
  const r = hypot(x, y), a = atan2(x, y);
  add(max(o + 0.05, z - 0.64), 2);
  // Whatever it is that rears up, highest at the back and combed inwards at the crest.
  const back = smooth(2.5, 0.9, abs(a + 0.12)), H = 0.74 + 0.82 * back + 0.05 * sin(a * 11);
  const R = sqrt(max(0.01, 1 - max(0, z - 0.62) ** 2 / 1.25)) * 0.97;
  if (z > 0.4 && r > 0.25) {
    const k = sin(a * 17 + 2.4 * sin(z * 5 + a * 3)), T = 0.11 + 0.03 * back;
    add(max(smax(abs(r - R + T) - T - 0.03 * k, z - H - 0.05 * k, 0.12), o + 0.07), 3);
    if (material() === 3 && (z > H - 0.2 - 0.07 * k || k > 0.72)) paint(-1, 4);
  }
  // The duck: round cheeks, a flat bill, a tail that turns up.
  const dx = x - 0.04, dy = y + 0.14;
  if (hypot(dx, dy, z - 1.0) < 1.0) {
    add(egg(dx, dy + 0.0, z - 0.82, 0.5, 0.56, 0.34), 5);
    melt(limb(dx, dy, z, 0.04, 0.4, 0.9, 0.08, 0.6, 1.06, 0.16, 0.05), 0.12, 5);
    if (material() === 5 && z < 1.04) paint(-1, 10);
    add(egg(dx, dy + 0.06, z - 1.28, 0.32, 0.32, 0.31), 5);
    melt(egg(abs(dx) - 0.4, dy - 0.06, z - 0.84, 0.12, 0.34, 0.2), 0.06, 10);
    add(egg(dx, dy + 0.36, z - 1.3 + 0.3 * dx * dx + 0.3 * (dy + 0.36), 0.17, 0.2, 0.065), 6);
    add(egg(dx, dy + 0.38, z - 1.2, 0.12, 0.13, 0.05), 6);
    add(ball(abs(dx) - 0.18, dy + 0.2, z - 1.47, 0.065), 7);
    // A cap for those that wear one.
    add(smax(egg(dx, dy - 0.14, z - 1.48, 0.25, 0.22, 0.2), 1.46 - z, 0.05), 8);
    add(hypot(hypot(dx, dy - 0.14) - 0.235, z - 1.48) - 0.05, 9);
  }
  // Something round and striped at its side.
  const px = x - 0.66, pu = (y - 0.02) * C + (z - 1.12) * S, pn = (z - 1.12) * C - (y - 0.02) * S, pr = hypot(px, pu);
  add(hypot(pr - 0.17, pn) - 0.09, 11);
  if (material() === 11 && sin(atan2(px, pu) * 4 + 0.6) > 0) paint(-1, 12);
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1c1a1e', beak: '#f08c28' } });

// --- Dwarf Factory: S’Weed ---------------------------------------------------------------------------
// A pot plant in a sack with a rope tied round it. Four plants: La Dudu is a crown of narrow pointed leaflets in three tiers,
// seen from above as a star, with two flowers; Monstera has broad split leaves; Vieria whole striped ones and a ladybird;
// Paleo ferns over broad leaves, with red pitchers and berries. Each comes under a clear dome and in a clear square block.

// Tiers from the bottom up: leaflets, turn, where they start and end, half width, how far above the dome, material.
const sweedTiers = [[12, 0.1, 0.5, 1.2, 0.18, 0.03, 6], [10, 0.3, 0.2, 1.0, 0.165, 0.1, 6], [9, 0.1, -0.02, 0.76, 0.12, 0.19, 5]];
const sweedBlooms = [[0.66, 0.34, 0.2], [0.24, 0.78, 1.1]];

const sweedTier = (X, Y, d, tiers, teeth) => {
  const R = hypot(X, Y), A = atan2(Y, X);
  for (const [n, turn, from, to, wid, up, m] of tiers) {
    const step = (2 * PI) / n, i = round((A - turn) / step), a = A - turn - i * step, len = (to - from) * (1 + 0.12 * sin(((i + n) % n) * 12.9));
    const w = (R * cos(a) - from) / len, u = abs(R * sin(a));
    if (w > 1.2 || w < -0.2) continue;
    // Widest a third of the way out, drawn to a point, with a crease along the rib.
    let half = wid * sqrt(clamp(w * 2.6 + 0.12)) * clamp(1.32 - 1.32 * w ** 1.6, 0, 1);
    if (teeth && m === 5) { const f = (w - u) * 9; half *= 0.72 + 0.6 * abs(f - round(f)); }
    const h = d - up - 0.07 * w * w + 0.4 * u;
    add(smax(max(u - half, (w - 1) * len, -w * len - 0.06) * 0.8, abs(h) - 0.045, 0.02) * 0.8, m);
    if (material() === m && dist() < 0.02 && h > 0 && u < 0.026 && w < 0.85) paint(-1, 7);
  }
};
// Heart-shaped leaves drawn out to a tip: middle, direction of the tip, length, width, how far above the dome, material.
const sweedHearts = (X, Y, d, leaves, split) => {
  for (const [cx, cy, a, b, len, wid, up, m] of leaves) {
    const l = hypot(a, b), p = X - cx, q = Y - cy, w = (p * a + q * b) / l / len + 0.5, u = abs(q * a - p * b) / l / wid;
    if (w < -0.2 || w > 1.2 || u > 0.7) continue;
    const half = 0.5 * sqrt(max(0, 1 - ((w - 0.38) / (w > 0.38 ? 0.64 : 0.42)) ** 2)) * (1 - 0.35 * smooth(0.6, 1, w));
    const s = (w - (split ? 0.5 : 0.6) * u) * (split ? 4 : 7) + 0.5, g = abs(s - round(s)), h = d - up - 0.07 + 0.32 * u * u;
    // Deep cuts between the ribs of a split leaf.
    const e = max((u - half) * wid * 0.75 + max(0, w - 0.97, 0.02 - w), split ? min((g - 0.3) * len * 0.24, (u - 0.17) * wid) : -9);
    if (e < 0.05 && h < 0.02) paint(-1, 4);
    add(smax(e, abs(h) - 0.045, 0.025) * 0.8, m);
    if (material() === m && dist() < 0.02 && e < -0.005 && abs(h) < 0.08 && (u < (split ? 0.045 : 0.035) || (g < (split ? 0.1 : 0.16) && u < half - 0.1))) paint(-1, 7);
  }
};
const sweedFlowers = (X, Y, d, list) => {
  for (const [cx, cy, turn] of list) {
    const fx = X - cx, fy = Y - cy, fr = hypot(fx, fy);
    if (fr > 0.45) continue;
    const pet = abs(cos((atan2(fy, fx) + turn) * 2.5));
    add(smax(fr - 0.1 - 0.23 * pet, abs(d - 0.15 - 0.1 * fr) - 0.05, 0.04) * 0.7, pet > 0.75 ? 9 : 8);
    add(ball(fx, fy, d - 0.21, 0.08), 11);
  }
};
const sweedSplit = [[-0.1, 0.62, 0.5, 1, 0.86, 1.0, 0.05, 5], [0.02, -0.74, 0.1, -1, 0.84, 1.0, 0.03, 6], [-0.52, -0.16, -0.85, -0.5, 0.92, 1.04, 0.12, 5], [0.56, -0.2, 0.85, -0.55, 0.96, 1.04, 0.14, 5]];
const sweedWhole = [[-0.42, 0.58, -0.7, 1, 1.0, 1.0, 0.04, 6], [0.78, -0.1, 1, -0.2, 0.86, 0.8, 0.02, 6], [-0.62, -0.32, -1, -0.5, 0.96, 0.9, 0.06, 6], [0.5, 0.52, 1, 0.5, 0.92, 0.86, 0.13, 5], [0.12, -0.42, 0.25, -1, 1.0, 1.0, 0.15, 5]];
const sweedBroad = [0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.047 + 0.35; return [0.68 * cos(a), 0.68 * sin(a), cos(a), sin(a), 0.92, 0.72, 0.03 + 0.03 * (i % 2), 6]; });
const sweedFerns = [[7, 0.2, 0.08, 0.86, 0.17, 0.14, 5], [5, 0.7, -0.02, 0.5, 0.15, 0.2, 5]];
const sweedPitchers = [[0.02, 0.32, 0.4], [0.34, 0.02, 1.6], [-0.18, -0.02, 3.4]];
const sweedPlants = {
  dudu(X, Y, d) { sweedTier(X, Y, d, sweedTiers); sweedFlowers(X, Y, d, sweedBlooms); },
  monstera(X, Y, d) { sweedHearts(X, Y, d, sweedSplit, true); sweedFlowers(X, Y, d, [[0.16, 0.18, 0.2], [0.6, 0.52, 1.1]]); },
  vieria(X, Y, d) {
    sweedHearts(X, Y, d, sweedWhole);
    // The ladybird, on its way up the front leaf.
    const u = (X - 0.12) * 0.9 + (Y + 0.36) * 0.44, w = (Y + 0.36) * 0.9 - (X - 0.12) * 0.44, h = d - 0.24;
    if (hypot(u, w) < 0.4) {
      add(egg(u, w - 0.15, h, 0.1, 0.08, 0.08), 13);
      add(egg(u, w, h, 0.17, 0.19, 0.12), 12);
      if (material() === 12) paint(min(abs(u) - 0.018, disc(abs(u) - 0.09, w - 0.06, 0.04), disc(abs(u) - 0.08, w + 0.08, 0.04)), 13);
    }
  },
  paleo(X, Y, d) {
    sweedHearts(X, Y, d, sweedBroad);
    sweedTier(X, Y, d, sweedFerns, true);
    for (const [cx, cy, a] of sweedPitchers) {
      const p = (X - cx) * cos(a) + (Y - cy) * sin(a), q = (Y - cy) * cos(a) - (X - cx) * sin(a);
      if (hypot(p, q) < 0.4) add(tube(p, q, d - 0.22, [-0.12, -0.08, 0, 0.045, -0.08, 0.08, 0.04, 0.055, 0.06, 0.1, 0.05, 0.065, 0.14, 0.0, 0.02, 0.07]), p > 0.08 && q < 0.04 ? 9 : 8);
    }
    for (const [cx, cy] of [[-0.42, -0.22], [0.7, 0.24], [-0.16, 0.62]]) for (let i = 0; i < 4; i++) add(ball(X - cx - 0.1 * cos(i * 1.7), Y - cy - 0.1 * sin(i * 1.7), d - 0.24, 0.062), i % 2 ? 11 : 8);
  },
};

const sweed = (plant, square) => (x, y, z) => {
  begin();
  const o = rect(x, y, 1.02 - 0.06 * z, 1.02 - 0.06 * z, 0.34);
  add(smax(o, z - 0.66, 0.1), 0);
  if (z > 0.46) paint(0.5 + 0.03 * sin(5 * x + 3 * y) - z, 1);
  // The sack of La Dudu is striped green, yellow and red.
  if (plant === sweedPlants.dudu && material() < 2 && z < 0.5) paint(-1, x > 0.6 && y > -0.75 ? (y < -0.3 ? 5 : y < 0.3 ? 10 : 12) : y < -0.6 && z < 0.2 && x < -0.1 ? 12 : material());
  // Two turns of rope with a slipped knot, a tag on the front.
  if (abs(o) < 0.16 && z < 0.6) {
    const t = abs(x) > abs(y) ? y : x;
    for (const h of [0.28, 0.4]) add(hypot(o, z - h) - 0.045 - 0.014 * sin(t * 40 + z * 30), 2);
  }
  if (y < -0.7 && z < 0.75) {
    add(tube(x, y, z, [0.5, -1.04, 0.34, 0.06, 0.3, -1.07, 0.48, 0.06, 0.12, -1.06, 0.32, 0.06, 0.3, -1.07, 0.18, 0.06, 0.5, -1.04, 0.34, 0.06]), 2);
    add(tube(x, y, z, [0.5, -1.06, 0.34, 0.06, 0.74, -1.04, 0.44, 0.055, 0.8, -1.03, 0.28, 0.05, 0.56, -1.06, 0.24, 0.05]), 2);
    add(box((x + 0.42) * 0.96 + (z - 0.44) * 0.28, y + 1.0, (z - 0.44) * 0.96 - (x + 0.42) * 0.28, 0.2, 0.05, 0.16, 0.02), 3);
    paint(max(disc(x + 0.42, z - 0.44, 0.06), y + 1.03), 10);
  }
  if (z < 0.5) return max(dist(), -z);
  // The clear part, packed with leaves: a dome, or a block whose corners stay empty.
  if (square) add(smax(cap(x, y, z, 0.74, 0.1, 0, 1.6), z - 1.42 - 0.06 * y, 0.1), 14);
  const d = smax(egg(x, y, z - 0.46, 1.2, 1.2, 1.22), rect(x, y, square ? 1.04 : 1.02, square ? 1.04 : 1.02, square ? 0.4 : 0.56), 0.08) + (square ? 0.17 : 0.13);
  add(d, 4);
  if (d < 0.35) {
    // Measured round the dome, so that leaves near the edge hang down it.
    const r = hypot(x, y), k = r > 0.01 ? (0.86 * atan2(r, z - 0.46)) / r : 1;
    plant(x * k, y * k, d);
  }
  return max(dist(), -z);
};

model('b0f3afc0', 'Dwarf Factory', 'S’Weed', 'body rim rope tag dark leaf low rib bloom bloom2 seed heart bug spot glass', { heart: 'seed', rim: 'body', low: 'leaf', rib: 'leaf', bloom2: 'bloom', bug: 'bloom', spot: 'dark', glass: 'rim' }, sweed(sweedPlants.dudu), {
  step: 0.4, defaults: { dark: '#1c2c1e', bug: '#e42c28', spot: '#1c181c', glass: '#d2cfb8' },
  shapes: Object.fromEntries(Object.entries({ dudu: 'La Dudu', monstera: 'Monstera', vieria: 'Vieria', paleo: 'Paleo' }).flatMap(([p, word]) => [
    ...(p === 'dudu' ? [] : [[p, { map: sweed(sweedPlants[p]), step: p === 'monstera' ? 0.4 : 0.3, of: (name) => name.startsWith('DOM ') && name.includes(word) }]]),
    [`${p}square`, { map: sweed(sweedPlants[p], true), step: p === 'vieria' ? 0.3 : 0.4, of: (name) => name.startsWith('SA ') && name.includes(word) }],
  ])),
});

// --- Dwarf Factory: Ancient Judgment -----------------------------------------------------------------
// Undertow: a crowned sea dragon looking out over one corner, its ringed arms coiled round sunken ruins in clear resin.

const judgeArms = [
  [0.46, 0.16, 1.16, 0.06, 0.62, 0.24, 1.14, 0.09, 0.84, 0.14, 1.02, 0.13, 0.98, -0.14, 0.84, 0.16, 0.92, -0.46, 0.64, 0.18, 0.66, -0.74, 0.5, 0.18, 0.4, -0.94, 0.34, 0.16],
  [-0.52, 0.4, 1.12, 0.08, -0.84, 0.24, 1.0, 0.12, -1.02, -0.06, 0.8, 0.15, -0.94, -0.42, 0.58, 0.16, -0.7, -0.74, 0.42, 0.16, -0.4, -0.98, 0.28, 0.14],
  [-0.78, 0.12, 1.06, 0.06, -0.66, -0.16, 1.06, 0.1, -0.74, -0.42, 0.94, 0.11, -0.56, -0.64, 0.84, 0.1, -0.36, -0.56, 0.9, 0.06],
  [0.02, -1.04, 0.94, 0.05, -0.12, -0.9, 1.06, 0.075, -0.3, -0.84, 1.0, 0.105, -0.42, -0.94, 0.8, 0.125, -0.38, -1.08, 0.58, 0.14, -0.14, -1.18, 0.44, 0.15, 0.16, -1.18, 0.44, 0.15, 0.38, -1.06, 0.58, 0.14, 0.42, -0.86, 0.8, 0.12, 0.3, -0.7, 0.98, 0.1],
];
/** Distance to an arm; judgeAt says how far along it the nearest point lies, for the rings. */
let judgeAt = 0;
const judgeArm = (p, q, z, v) => {
  let best = 9, run = 0;
  for (let i = 0; i < v.length - 4; i += 4) {
    const a = v[i + 4] - v[i], b = v[i + 5] - v[i + 1], c = v[i + 6] - v[i + 2], l = hypot(a, b, c), t = clamp(((p - v[i]) * a + (q - v[i + 1]) * b + (z - v[i + 2]) * c) / (l * l));
    const d = hypot(p - v[i] - a * t, q - v[i + 1] - b * t, z - v[i + 2] - c * t) - lerp(v[i + 3], v[i + 7], t);
    if (d < best) { best = d; judgeAt = run + t * l; }
    run += l;
  }
  return best;
};
const judgeHorns = [
  [0.16, 0.16, 1.4, 0.09, 0.42, 0.44, 1.56, 0.015], [0.28, 0.06, 1.3, 0.09, 0.58, 0.2, 1.4, 0.015], [0.28, -0.06, 1.22, 0.07, 0.5, -0.02, 1.24, 0.012],
  [0.08, 0.28, 1.44, 0.07, 0.18, 0.62, 1.62, 0.015],
];
const judgeBeads = [[-0.12, -1.04, 0.7], [0.06, -1.06, 0.68], [0.0, -0.92, 0.8], [0.2, -0.96, 0.76], [-0.06, -0.8, 0.9], [0.14, -0.82, 0.88]];

model('2b1f83f8', 'Dwarf Factory', 'Ancient Judgment', 'body rock arm ridge sucker head horn web gem eye ruin ember', {
  rock: 'body', ridge: 'arm', horn: 'head', sucker: 'web', ember: 'web', eye: 'gem',
}, (x, y, z) => {
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, u = p + 0.03, au = abs(u);
  begin();
  // The block: a tall sloping cap, cleared away in front so that what is cast in it stands free.
  const c = cap(x, y, z, 0.7, 0.12, 0, 1.3);
  if (c > 0.5) return c - 0.2;
  add(max(c, z - 0.24 - 0.9 * smooth(0.5, 0.75, q)), 0);
  add(max(c + 0.13, z - 1.0 - 0.1 * q), 1);
  // Arms, ringed all the way down.
  for (let i = 0; i < 4; i++) {
    const off = i === 0 ? 0.22 - p : i === 3 ? 0 : p + 0.24;
    if (off > 0.2) { add(off, 2); continue; }
    if (i === 3) { const far = hypot(p, q + 0.96, z - 0.74) - 0.68; if (far > 0.2) { add(far, 2); break; } }
    const d = judgeArm(p, q, z, judgeArms[i]), s = sin(judgeAt * 52);
    add(d - 0.012 * s, s > -0.1 ? 3 : 2);
  }
  if (q < -0.5) for (const [a, b, h] of judgeBeads) add(ball(p - a, q - b, z - h, 0.09), 4);
  // More suckers along the foot of the front corner and on the right.
  if (z < 0.3 && q < 0.3) { const s = abs(x) > abs(y) ? y : x; add(hypot(rect(x, y, 0.92, 0.92, 0.12), z - 0.14, every(s, 9, 0.2)) - 0.09, 4); }
  if (p > 0.6) for (let i = 0; i < 4; i++) add(ball(p - 1.0 + 0.02 * i * i, q - 0.34 + 0.13 * i, z - 0.92 + 0.12 * i, 0.09), 4);
  if (z > 0.6) {
    // Ruins: a broken gable on the right, columns on the left, coals still burning in them.
    const a = (p - 0.62) * 0.8 + (q + 0.18) * 0.6, b = (q + 0.18) * 0.8 - (p - 0.62) * 0.6;
    add(box(a, b, z - 0.9, 0.24, 0.14, 0.16, 0.02), 10);
    add(box(a + 0.02, b + 0.13, z - 0.92, 0.19, 0.05, 0.1, 0.02), 11);
    add(box((p - 0.5) * 0.7 - (q - 0.36) * 0.7, (q - 0.36) * 0.7 + (p - 0.5) * 0.7, z - 1.0, 0.07, 0.26, 0.1, 0.02), 10);
    add(limb(p, q, z, 0.6, 0.52, 1.1, 0.8, 0.26, 1.06, 0.045, 0.045), 11);
    add(box(p + 0.44, q + 0.1, z - 0.96, 0.11, 0.12, 0.18, 0.02), 10);
    add(box(p + 0.44, q + 0.23, z - 0.92, 0.1, 0.05, 0.08, 0.02), 11);
    // Throat, then the head: long snout, broad cheeks, spikes swept back.
    add(tube(u, q, z, [0, -0.3, 1.1, 0.16, 0, -0.62, 0.92, 0.15, 0, -0.76, 0.7, 0.13]) - 0.012 * sin((q - z) * 34), 3);
    const h = z - 1.2;
    const far = hypot(u, q - 0.1, h) - 0.85;
    if (far > 0.15) add(far, 5);
    else {
      add(egg(u, q - 0.14, h, 0.34, 0.36, 0.24), 5);
      melt(limb(u, q, z, 0, 0.1, 1.28, 0, -0.46, 1.14, 0.2, 0.115), 0.08, 5);
      melt(limb(au, q, z, 0.26, 0.02, 1.2, 0.1, -0.34, 1.12, 0.1, 0.06), 0.05, 5);
      melt(limb(au, q, z, 0.05, -0.08, 1.42, 0.3, 0.12, 1.38, 0.055, 0.07), 0.04, 5);
      carve(limb(au, q, z, 0.13, -0.14, 1.4, 0.28, -0.01, 1.36, 0.045, 0.05), 0.02, 1);
      add(limb(au, q, z, 0.16, -0.13, 1.335, 0.25, -0.05, 1.325, 0.045, 0.045), 9);
      carve(ball(au - 0.06, q + 0.5, z - 1.21, 0.035), 0.02, 1);
      if (material() === 5 && dist() < 0.04) swell(0.014 * sin(u * 40) * sin(q * 40));
      for (const e of judgeHorns) add(limb(au, q, z, ...e.slice(0, 3), ...e.slice(4, 7), e[3], e[7]), 6);
      // A fan of spines with webs between them, standing up behind the brow.
      const fr = hypot(u, q - 0.3), fa = atan2(u, q - 0.3);
      if (abs(fa) < 1.35) { const s = abs(cos(fa * 4.6)); add(smax(fr - 0.4 - 0.12 * s, abs(z - 1.24 - 0.35 * fr) - 0.045 - 0.03 * s, 0.04) * 0.8, s > 0.6 ? 6 : 7); }
      add(smax((abs(u) / 0.085 + abs(q + 0.02) / 0.17 - 1) * 0.07, abs(z - 1.44) - 0.08, 0.02), 8);
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { rock: '#26242a', ruin: '#5c5a60', gem: '#e02430' } });

// --- Dwarf Factory: Mystic Dragon v1 -----------------------------------------------------------------
// A dragon winding through a ring under a clear dome, wings half open, over crags and a river that falls down the corner.

const mysticNeck = [0.3, -0.16, 1.08, 0.1, 0.42, 0.08, 1.16, 0.13, 0.36, 0.36, 1.26, 0.14, 0.1, 0.5, 1.34, 0.145, -0.2, 0.44, 1.4, 0.145, -0.34, 0.2, 1.46, 0.14, -0.2, 0.0, 1.5, 0.14];
const mysticThorns = [[0.55, 0.12, 1.2], [0.5, 0.42, 1.3], [0.26, 0.6, 1.38], [-0.04, 0.63, 1.44], [-0.33, 0.52, 1.48], [-0.47, 0.26, 1.52]];
// Wings: the outline of the skin, scalloped between the fingers, then the wrist and where each finger ends.
const mysticWing = [0.48, 0.08, 0.5, 0.58, 1.08, 0.34, 0.96, 0.1, 0.99, -0.17, 0.75, -0.27, 0.6, -0.56, 0.44, -0.2];
const mysticWing2 = [-0.46, 0.24, -0.6, 0.64, -1.08, 0.3, -0.96, 0.06, -0.98, -0.16, -0.77, -0.17, -0.6, -0.36, -0.46, 0.0];
const mysticRibs = [[0.52, 0.54, 1.04, 0.33], [0.52, 0.54, 0.94, -0.15], [0.52, 0.54, 0.59, -0.52], [-0.61, 0.6, -1.04, 0.29], [-0.61, 0.6, -0.94, -0.15], [-0.61, 0.6, -0.6, -0.32]];
const mysticCrags = [[-0.62, -0.72, 1.12, 0.22], [-0.3, -0.76, 1.0, 0.18], [0.04, -0.78, 0.9, 0.16], [-0.8, -0.4, 1.04, 0.22], [0.86, 0.3, 0.8, 0.2], [0.8, 0.66, 0.96, 0.22], [-0.5, 0.72, 1.12, 0.26], [-0.8, 0.3, 0.96, 0.22]];

model('2a3dc848', 'Dwarf Factory', 'Mystic Dragon v1', 'body rock river deep ring scale spike wing bone eye', {
  deep: 'rock', spike: 'scale', bone: 'spike', wing: 'scale', eye: 'ring',
}, (x, y, z) => {
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071;
  begin();
  // The dome: square at the foot, round at the top, hollowed so that the dragon stands clear.
  const D = smax(rect(x, y, 1.0 - 0.06 * z, 1.0 - 0.06 * z, 0.24 + 0.3 * smooth(0.1, 0.9, z)), egg(x, y, z - 0.35, 1.22, 1.22, 1.1), 0.1);
  if (D > 0.6) return D - 0.3;
  add(max(D, z - 0.7 - 0.56 * smooth(-0.5, 0.9, q)), 0);
  carve(max(D + 0.09, 0.6 - z), 0.03, 3);
  // Crags and river seen through the wall.
  if (dist() < 0.05 && z > 0.1) {
    const t = abs(x) > abs(y) ? y : x, f = noise(x * 9, y * 9, z * 5, 3), wide = 0.44 - 0.3 * z + 0.12 * (noise(z * 5, p > 0 ? 1 : 7, 2, 4) - 0.5);
    if (D > -0.06) {
      if (q < 0 && abs(p) < wide) { const s = sin(p * 24 + 2 * sin(z * 5)); paint(-1, s > -0.75 ? 2 : 3); swell(0.012 * s); }
      else if (z < 0.2 + 0.7 * noise(t * 3.2, x > 0 ? 3 : 8, 1, 9)) { paint(-1, f > 0.4 ? 1 : 3); swell(0.03 * f); }
    }
  }
  if (abs(x) > 0.3 || abs(y) > 0.4) for (const [a, b, h, r] of mysticCrags) { const d = limb(x, y, z, a, b, 0.4, a * 0.94, b * 0.94, h, r, 0.03); add(d < 0.1 ? d + 0.05 * (noise(x * 9, y * 9, z * 6, 5) - 0.5) : d, 1); }
  if (z > 0.6) {
    // The ring, a flat hoop.
    const r = hypot(p, q);
    add(smax(abs(r - 0.6) - 0.055, abs(z - 1.06 + 0.06 * q) - 0.09, 0.04), 4);
    // Wings below the neck: dark skin stretched between a few stout fingers.
    const wz = 1.1 + 0.16 * smooth(-0.6, 0.5, q);
    if (abs(p) > 0.3 && abs(z - wz) < 0.3) {
      add(smax(p > 0 ? poly(p, q, mysticWing) : poly(p, q, mysticWing2), abs(z - wz) - 0.03, 0.03) * 0.8, 7);
      let f = 9;
      for (const [a, b, c, e] of mysticRibs) if (a * p > 0) f = min(f, line(p, q, a, b, c, e, 0));
      add(hypot(f, z - wz - 0.04) - 0.038, 8);
    }
    add(limb(p, q, z, 0.4, 0.14, 1.16, 0.52, 0.55, 1.3, 0.07, 0.065), 8);
    add(limb(p, q, z, -0.34, 0.24, 1.36, -0.61, 0.6, 1.3, 0.075, 0.065), 8);
    // Neck: one loop round the inside of the ring, a row of thorns on its outer edge.
    const n = tube(p, q, z, mysticNeck);
    add(n < 0.1 ? n - 0.01 * sin(atan2(p - 0.04, q - 0.2) * 16) : n, 5);
    if (n < 0.3) for (const [a, b, c] of mysticThorns) add(limb(p, q, z, a, b, c, a * 1.16, b * 1.12 + 0.02, c + 0.1, 0.05, 0.015), 6);
    // Head: a long wedge lying over the ring, horns swept back on either side.
    const u = p + 0.08 + 0.12 * (q + 0.1), au = abs(u);
    if (hypot(u, q + 0.2, z - 1.5) < 0.85) {
      melt(limb(u, q, z, 0, -0.04, 1.56, 0, -0.3, 1.52, 0.2, 0.15), 0.04, 5);
      melt(limb(u, q, z, 0, -0.3, 1.52, 0, -0.76, 1.38, 0.14, 0.085), 0.05, 5);
      melt(limb(au, q, z, 0.17, -0.08, 1.5, 0.1, -0.42, 1.42, 0.09, 0.06), 0.04, 5);
      add(tube(au, q, z, [0.15, -0.02, 1.66, 0.075, 0.27, 0.12, 1.74, 0.06, 0.36, 0.34, 1.78, 0.018]), 6);
      add(limb(au, q, z, 0.2, -0.14, 1.52, 0.36, -0.02, 1.54, 0.055, 0.015), 6);
      add(limb(au, q, z, 0.05, -0.3, 1.65, 0.16, -0.14, 1.7, 0.04, 0.055), 6);
      add(ball(au - 0.135, q + 0.27, z - 1.61, 0.06), 9);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { deep: '#1f1d22' } });

// Glass capsules by Dwarf Factory: a square key at the foot, a full round dome at the top. Scenes are laid
// out from corner to corner: P runs to the right of the near corner, Q away from it.

const mysticDome = (x, y, z) => {
  const k = lerp(7, 2.1, smooth(0.3, 1.4, z)), r = (abs(x) ** k + abs(y) ** k) ** (1 / k);
  return max(disc(r, max(z - 0.72, 0), 1, 1.18) * 0.92, -z);
};

// A place on the scenery and which way it faces: centre, two directions across, one out.
const terraSpot = (cx, cy, cz, a, b, c) => {
  const l = hypot(a, b, c), n = [a / l, b / l, c / l], k = hypot(n[2], n[0]), e = [n[2] / k, 0, -n[0] / k];
  return [cx, cy, cz, ...e, n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0], ...n];
};

// Rows of petals round a middle. Each row: how many, turn, reach, lift, pitch, length, width, thickness.
const terraRose = (x, y, z, s, R, rows, m) => {
  const a = x - s[0], b = y - s[1], c = z - s[2], far = hypot(a, b, c) - R * 1.12;
  if (far > dist()) return;
  if (far > 0.12) { add(far, m); return; }
  const p = (a * s[3] + b * s[4] + c * s[5]) / R, q = (a * s[6] + b * s[7] + c * s[8]) / R, t = (a * s[9] + b * s[10] + c * s[11]) / R, r = hypot(p, q), g = atan2(q, p);
  let d = 9;
  for (const [n, turn, reach, lift, cp, sp, len, wide, thick] of rows) {
    const w = (2 * PI) / n, h = g / w - turn, f = (h - round(h)) * w, u = r * cos(f) - reach, v = r * sin(f), k = t - lift;
    const l = u * cp + k * sp;
    d = min(d, egg(l, v / (1 - 0.35 * clamp(l / len, -1, 1)), k * cp - u * sp - 0.5 * v * v, len, wide, thick));
  }
  add(d * R * 0.8, m);
};
const terraRows = (...rows) => rows.map(([n, turn, reach, lift, pitch, ...size]) => [n, turn, reach, lift, cos(pitch), sin(pitch), ...size]);

// Fat leaves packed round a stem that nobody sees.
const terraDirs = Array.from({ length: 15 }, (_, i) => { const t = 1 - (i + 0.5) / 13, r = sqrt(max(0, 1 - t * t)); return [r * cos(i * 2.4), r * sin(i * 2.4), t]; });
const terraBunch = (x, y, z, cx, cy, cz, R, thick, m, from = 0.45) => {
  const a = x - cx, b = y - cy, c = z - cz, far = hypot(a, b, c) - R;
  if (far > dist()) return;
  if (far > 0.12) { add(far, m); return; }
  let d = far + R * 0.55;
  const e = R - thick;
  for (const [i, j, k] of terraDirs) d = min(d, limb(a, b, c, i * e * from, j * e * from, k * e * from, i * e, j * e, k * e, thick, thick * 0.7));
  add(d, m);
};
const terraBeads = (x, y, z, list, m) => { let d = 9; for (const [a, b, c, r] of list) d = min(d, hypot(x - a, y - b, z - c) - r); add(d, m); };

// --- Dwarf Factory: Mystic Dragon v3 ------------------------------------------------------------------------------------
// A tall smooth dome, rock below and clear above. Inside it a dragon seen from behind climbs from the rocks to the top of
// the glass, ribs and spikes down its back and a wing hung like a curtain on either side. Nothing breaks through the glass.

const mysticSpine = [0.34, -1.0, 0.06, 0.2, -0.92, 0.08, -0.04, -0.74, 0.1, -0.16, -0.48, 0.13, -0.16, -0.16, 0.17, -0.08, 0.1, 0.17, 0.02, 0.28, 0.1, 0.08, 0.42, 0.09];
const mysticArms = [[-0.12, 0.12, -0.42, 0.24, 0.075], [-0.42, 0.24, -0.54, 0.6, 0.06], [0.0, 0.12, 0.46, 0.18, 0.075], [0.46, 0.18, 0.62, 0.54, 0.06], [-0.14, -0.36, 0.24, -0.26, 0.095], [0.24, -0.26, 0.24, -0.54, 0.075], [-0.18, -0.38, -0.46, -0.24, 0.09], [-0.46, -0.24, -0.46, -0.52, 0.07]];
const mysticFingers = [
  [-0.54, 0.62, -0.98, 0.42, -1.22, -0.16], [-0.54, 0.62, -0.84, 0.16, -0.9, -0.52], [-0.5, 0.56, -0.62, 0.14, -0.6, -0.4],
  [0.62, 0.56, 1.04, 0.3, 1.22, -0.26], [0.62, 0.56, 0.86, 0.04, 0.88, -0.6], [0.56, 0.48, 0.64, 0.02, 0.58, -0.48],
];
const mysticLeft = [-0.54, 0.64, -1.0, 0.44, -1.24, -0.18, -1.06, -0.24, -0.9, -0.54, -0.76, -0.24, -0.6, -0.42, -0.42, -0.02, -0.34, 0.36];
const mysticRight = [0.62, 0.58, 1.06, 0.32, 1.24, -0.28, 1.06, -0.34, 0.88, -0.62, 0.74, -0.32, 0.58, -0.5, 0.44, -0.08, 0.38, 0.32];
const mysticSpikes = [[-0.02, 0.38, -0.2, 0.26], [0.14, 0.36, 0.3, 0.2], [-0.03, 0.46, -0.28, 0.44], [0.2, 0.46, 0.44, 0.38], [-0.2, 0.14, -0.4, 0.14], [0.06, 0.1, 0.28, 0.04]];
const mysticFangs = [[-0.44, -0.72, 0.15, 0.42], [0.5, -0.76, 0.16, 0.4], [-1.08, -0.6, 0.12, 0.24], [1.14, -0.5, 0.13, 0.28]];
const mysticHoard = [[-0.3, -0.6, 0.09], [0.02, -0.52, 0.1], [0.28, -0.72, 0.09]];

// The square ones: the same rocks under a tall four-sided block. The dragon lies across the top of it, spine to the back and
// head to the right, one wing let down over the front corner like a fan, and water falls down the right-hand side.
const mysticLie = [-0.66, 0.02, 0.05, -0.76, 0.2, 0.06, -0.56, 0.36, 0.08, -0.26, 0.42, 0.12, 0.06, 0.42, 0.14, 0.34, 0.32, 0.12, 0.52, 0.16, 0.09, 0.66, 0.1, 0.1, 0.82, 0.02, 0.05];
const mysticFan = [0.22, 0.34, -0.3, 0.2, -0.78, -0.1, -0.56, -0.2, -0.4, -0.34, -0.16, -0.32, 0.06, -0.46, 0.2, -0.34, 0.46, -0.42, 0.44, -0.14];
const mysticSail = [0.1, 0.72, 0.64, 0.52, 0.5, 0.36, 0.42, 0.46, 0.32, 0.34, 0.2, 0.5, 0.06, 0.42];
const mysticRays = [[0.22, 0.34, -0.3, 0.2, -0.78, -0.1], [0.22, 0.34, -0.12, 0.06, -0.4, -0.34], [0.22, 0.34, 0.08, 0.0, 0.06, -0.46], [0.22, 0.34, 0.36, 0.06, 0.46, -0.42]];
const mysticBack = [[-0.1, 0.42, 0.1, 0.7], [0.1, 0.7, 0.62, 0.5], [0.1, 0.7, 0.34, 0.46], [-0.36, 0.38, -0.44, 0.12], [-0.44, 0.12, -0.24, 0.04], [0.4, 0.26, 0.6, -0.1]];
const mysticBlock = (x, y, z) => {
  const g = smax(cap(x, y, z, 0.74, 0.14, 0, 1.6), z - 1.42 - 0.07 * y, 0.12);
  if (g > 0.1) return max(g - 0.05, -z);
  const P = (x + y) * 0.7071, Q = (y - x) * 0.7071, s = Q * 0.72 + (z - 1.1) * 0.69, n = (z - 1.1) * 0.72 - Q * 0.69;
  begin();
  add(g, 1);
  const rag = noise(x * 7, y * 7, z * 7, 7);
  const rock = z - 0.66 - 0.3 * noise(x * 3, y * 3, 1, 5) + 0.12 * smooth(-0.6, -0.1, P) * smooth(0.6, 0.1, P);
  if (rock < 0.1) {
    add(smax(g - 0.03 * smooth(0.35, 0.65, rag), rock, 0.06), 0);
    if (material() === 0 && rag < 0.36) paint(-1, 1);
    // Water: streaks down the right.
    if (P > 0.72 && y < 0.5 && material() < 2 && sin((y + 0.06 * sin(z * 9)) * 42) > -0.1) paint(-1, 4);
  }
  if (n > -0.7) for (const [a, b, c, h] of [[-0.12, -1.0, 0.12, 0.36], [0.14, -1.02, 0.13, 0.46], [0.42, -0.94, 0.12, 0.36], [-0.86, -0.7, 0.12, 0.4]]) {
    const t = clamp((s - b) / h);
    add(hypot(max(abs(P - a) - 0.03, 0), g + 0.05, max(s - b - h, b - s, 0)) - c * (1 - 0.6 * t) + 0.03 * rag, 0);
  }
  if (n > -0.5 && s > -0.7) {
    add(smax(min(poly(P, s, mysticFan), poly(P, s, mysticSail)), abs(g) - 0.03, 0.03), 4);
    let d = 9;
    for (const [a, b, c, e, h, i] of mysticRays) d = min(d, line(P, s, a, b, c, e, 0), line(P, s, c, e, h, i, 0));
    for (const [a, b, c, e] of mysticBack) d = min(d, line(P, s, a, b, c, e, 0) - 0.02);
    add(hypot(max(d, 0), g) - 0.036, 2);
    d = 9;
    let row = 9;
    for (let i = 0; i < mysticLie.length - 3; i += 3) {
      const a = mysticLie[i], b = mysticLie[i + 1], dx = mysticLie[i + 3] - a, dy = mysticLie[i + 4] - b, l = hypot(dx, dy), u = P - a, w = s - b, t = clamp((u * dx + w * dy) / (l * l)), r = lerp(mysticLie[i + 2], mysticLie[i + 5], t);
      d = min(d, hypot(u - dx * t, w - dy * t, g + 0.02) - r);
      const c = t * l * 9, f = (c - floor(c) - 0.5) / 9;
      if (t > 0 && t < 1) row = min(row, max(abs(u * dy / l - w * dx / l) - r * 0.7, abs(f) - 0.03));
    }
    melt(d, 0.03, 2);
    if (material() === 2) paint(row, 3);
    add(min(limb(P, s, g, 0.62, 0.16, 0.04, 0.48, 0.32, 0.06, 0.05, 0.02), limb(P, s, g, 0.66, 0.06, 0.04, 0.56, -0.02, 0.05, 0.04, 0.02)), 3);
  }
  return max(dist(), -z);
};

model('c433a964', 'Dwarf Factory', 'Mystic Dragon v3', 'body cave dragon spike wing coin', { spike: 'wing', wing: 'dragon' }, (x, y, z) => {
  const g = mysticDome(x, y, z);
  if (g > 0.08 || g < -0.32) { begin(); add(g, 1); return g > 0 ? g - 0.02 : g + 0.1; }
  // The dragon keeps its back to us: s runs up the glass from its tail to its nose, P to the right.
  const P = (x + y) * 0.7071, Q = (y - x) * 0.7071, s = Q * 0.72 + (z - 1) * 0.69, n = (z - 1) * 0.72 - Q * 0.69;
  begin();
  add(g + 0.1, 1);
  const rag = noise(x * 6, y * 6, z * 6, 7);
  // Rock round the foot and up the back, its folds just under the glass, and stumps of it in front of the dragon.
  const rock = min(s + 0.56 - 0.24 * smooth(0.8, 1.3, P) - 0.2 * smooth(-0.8, -1.3, P), n + 0.35), skin = g + 0.03 * smooth(0.35, 0.65, rag);
  add(smax(skin, rock + 0.2 * (rag - 0.5), 0.06), 0);
  if (s < 0) for (const [a, b, c, h] of mysticFangs) {
    const t = clamp((s - b) / h);
    add(hypot(max(abs(P - a - 0.05 * t) - 0.03, 0), g + 0.06, max(s - b - h, b - s, 0)) - c * (1 - 0.6 * t) + 0.03 * rag, 0);
  }
  if (n > -0.5) {
    for (const [a, b, r] of mysticHoard) if (abs(P - a) < 0.35) add(hypot(P - a, s - b, g + 0.06) - r, 5);
    // Wings: skin stretched between long fingers.
    add(smax(poly(P, s, P < 0.2 ? mysticLeft : mysticRight), abs(g + 0.08) - 0.045, 0.03), 4);
    let d = 9;
    for (const [a, b, c, e, h, i] of mysticFingers) if (a < 0 === P < 0.2) d = min(d, line(P, s, a, b, c, e, 0), line(P, s, c, e, h, i, 0));
    add(hypot(d, g + 0.04) - 0.04, 2);
    d = 9;
    for (const [a, b, c, e, r] of mysticArms) d = min(d, hypot(line(P, s, a, b, c, e, 0), g + 0.06) - r);
    let row = 9;
    if (abs(P) < 0.7) for (let i = 0; i < mysticSpine.length - 3; i += 3) {
      const a = mysticSpine[i], b = mysticSpine[i + 1], dx = mysticSpine[i + 3] - a, dy = mysticSpine[i + 4] - b, l = hypot(dx, dy), u = P - a, w = s - b, t = clamp((u * dx + w * dy) / (l * l)), r = lerp(mysticSpine[i + 2], mysticSpine[i + 5], t);
      d = min(d, hypot(u - dx * t, w - dy * t, g + 0.08) - r);
      // Ribs across the back.
      const c = t * l * 6.5, f = (c - floor(c) - 0.5) / 6.5;
      if (t > 0 && t < 1) row = min(row, max(abs(u * dy / l - w * dx / l) - r * 0.62, abs(f) - 0.042));
    }
    // The head: a wedge, narrow at the nose.
    const t = clamp((s - 0.46) / 0.24);
    d = min(d, hypot(P - 0.1 - 0.06 * t, s - 0.46 - 0.24 * t, g + 0.06) - lerp(0.17, 0.1, smooth(0.15, 0.6, t)));
    melt(d, 0.04, 2);
    if (material() === 2) paint(row, 3);
    // Spikes behind the head and over the shoulders.
    if (s > -0.2 && abs(P) < 0.8) for (const [a, b, c, e] of mysticSpikes) {
      const i = c - a, j = e - b, k = clamp(((P - a) * i + (s - b) * j) / (i * i + j * j));
      add(hypot(P - a - i * k, s - b - j * k, g + 0.02) - 0.065 * (1 - 0.6 * k), 3);
    }
  }
  return max(smax(dist(), g, 0.03), -z);
}, { step: 0.6, defaults: { cave: '#241c1c', coin: '#d8982c' }, shapes: { square: { map: mysticBlock, of: (name, at) => name.startsWith('SA ') || at === 3 } } });

// --- Dwarf Factory: Terrarium v2 ----------------------------------------------------------------------------------------
// Succulents crowded into a wooden crate under a dome: a great one at the back, a tight rose in front of it,
// small rosettes and beads along the edge, and two strings of leaves hanging over the near corner.

const terraLotus = terraRows([7, 0.25, 0.64, 0.02, 0.35, 0.42, 0.28, 0.12], [5, 0.7, 0.4, 0.2, 0.8, 0.38, 0.27, 0.12], [3, 0.1, 0.15, 0.36, 1.2, 0.3, 0.2, 0.12]);
const terraTight = terraRows([7, 0.1, 0.7, 0.05, 0.95, 0.36, 0.29, 0.15], [6, 0.55, 0.42, 0.2, 1.15, 0.33, 0.23, 0.13], [3, 0.2, 0.15, 0.3, 1.4, 0.28, 0.18, 0.11]);
const terraSmall = terraRows([6, 0, 0.62, 0.05, 0.6, 0.4, 0.3, 0.18], [3, 0.5, 0.2, 0.3, 1.1, 0.34, 0.26, 0.18]);
const terraBig = terraSpot(0.06, 0.34, 1.36, 0.02, -0.35, 0.93), terraMid = terraSpot(-0.05, -0.44, 1.12, -0.03, -0.5, 0.86);
const terraMinor = [[terraSpot(0.62, 0.02, 1.16, 0.4, -0.3, 0.86), 0.26, 6], [terraSpot(0.86, 0.12, 1.0, 0.7, -0.2, 0.7), 0.2, 6], [terraSpot(0.86, -0.2, 0.98, 0.6, -0.4, 0.7), 0.18, 6], [terraSpot(0.62, -0.46, 0.98, 0.4, -0.5, 0.76), 0.22, 7], [terraSpot(0.34, -0.74, 0.96, 0.2, -0.6, 0.77), 0.22, 7]];
const terraFront = [[-0.86, -0.24, 0.96, 0.1], [-0.72, -0.36, 1.0, 0.11], [-0.6, -0.52, 0.97, 0.11], [-0.46, -0.64, 0.98, 0.11], [-0.34, -0.8, 0.95, 0.11], [-0.16, -0.84, 1.0, 0.13], [-0.18, -1.02, 0.92, 0.11], [0.02, -1.0, 0.98, 0.13], [0.14, -0.86, 1.02, 0.11], [0.16, -1.08, 0.92, 0.1], [0, -1.2, 0.88, 0.09]];
const terraVine = [];
for (let i = 0; i < 9; i++) terraVine.push([0.62 + 0.07 * sin(i * 2.4), -0.98 - 0.03 * (i % 2), 0.92 - i * 0.095, 0.075 - 0.002 * i], [1.0 + 0.03 * (i % 2), -0.62 + 0.07 * sin(i * 2.1), 0.92 - i * 0.095, 0.075 - 0.002 * i]);
for (let i = 0; i < 9; i++) terraVine.push([0.95 - 0.02 * (i % 3), -0.5 + i * 0.15, 0.95 + 0.06 * (i % 2), 0.075]);

model('7c6fc089', 'Dwarf Factory', 'Terrarium v2', 'body grain bolt soil lotus rose rosa rosb bush bead vine leaf', { rosb: 'rosa', leaf: 'vine' }, (x, y, z) => {
  const P = (x + y) * 0.707, Q = (y - x) * 0.707, g = mysticDome(x, y, z);
  begin();
  if (g > 0.25 || g < -0.7) return g > 0 ? g - 0.14 : g + 0.4;
  // The crate: two boards to a side, bolted at the ends.
  const crate = smax(g + 0.01, z - 0.86, 0.05);
  add(crate, 0);
  if (z < 0.95) {
    const side = abs(x) > abs(y), t = side ? y : x;
    if (dist() < 0.05) {
      const wave = 0.03 * sin(t * 4 + (side ? 2 : 0)), seam = min(abs(z - 0.44 - 0.3 * wave), side ? 9 : abs(t + 0.82)), line = min(abs(z - 0.24 - wave), abs(z - 0.66 + wave));
      if (seam < 0.035) { swell(-0.04); paint(-1, 1); }
      else if (line < 0.018 && sin(t * 6 + z * 9) > -0.5) { swell(-0.015); paint(-1, 1); }
      if (z > 0.8 && max(abs(x), abs(y)) < 0.86) paint(-1, 3);
    }
    if (side && x > 0) for (const i of [0.24, 0.66]) add(hypot(abs(t) - 0.78, z - i, g + 0.02) - 0.07, 2);
  }
  add(smax(g + 0.4, 0.7 - z, 0.05), 3);
  terraRose(P, Q, z, terraBig, 0.68, terraLotus, 4);
  terraRose(P, Q, z, terraMid, 0.58, terraTight, 5);
  for (const [s, r, m] of terraMinor) terraRose(P, Q, z, s, r, terraSmall, m);
  terraBunch(P, Q, z, -0.64, 0.36, 1.26, 0.38, 0.085, 8, 0.3);
  terraBunch(P, Q, z, -0.88, 0.0, 1.06, 0.34, 0.08, 8, 0.3);
  terraBunch(P, Q, z, 0.84, 0.46, 1.16, 0.34, 0.065, 11, 0.3);
  if (Q < 0.2) terraBeads(P, Q, z, terraFront, 9);
  if (x > 0.4) terraBeads(x, y, z, terraVine, 10);
  return max(dist(), g - 0.08, -z);
}, { step: 0.7, defaults: { grain: '#2c1c1c', bolt: '#3c3430', soil: { c: '#1c1a20', matte: true } } });

// --- Dwarf Factory: Miracle Islands -------------------------------------------------------------------------------------
// A scrap of forest under a dome: a log laid across a pool, a beetle on the log, two open flowers and a mossy
// bank behind, all standing in a foot of coloured resin.

const miraclePetals = terraRows([5, 0.25, 0.54, 0.1, 0.35, 0.46, 0.33, 0.13]);
const miracleFlowers = [[terraSpot(-0.72, 0.22, 1.2, -0.25, -0.5, 0.83), 0.56], [terraSpot(-0.32, 0.74, 1.44, -0.05, -0.4, 0.91), 0.46]];
const miracleBloom = [[1.12, 0.1, 0.92, 0.12], [1.16, 0.24, 0.8, 0.11], [1.0, 0.28, 1.02, 0.11], [1.14, -0.02, 0.76, 0.1], [0.98, 0.12, 1.06, 0.09]];

model('361c527d', 'Dwarf Factory', 'Miracle Islands', 'body bark moss petal stamen bug head bloom', { bloom: 'petal', head: 'bug' }, (x, y, z) => {
  const P = (x + y) * 0.707, Q = (y - x) * 0.707, g = mysticDome(x, y, z);
  begin();
  if (g > 0.25 || g < -0.8) return g > 0 ? g - 0.14 : g + 0.4;
  // Clear colour to the waterline, dished a little where the pool lies open.
  const rag = noise(x * 6, y * 6, z * 6, 9), pool = disc(P - 0.12, Q + 0.72, 0.54, 0.78);
  add(smax(g, z - 0.8, 0.08), 0);
  carve(egg(P - 0.12, Q + 0.42, z - 1.1, 0.5, 0.5, 0.46), 0.08, 0);
  add(smax(g + 0.2, 0.25 - Q + 0.6 * abs(P - 0.62), 0.1), 0);
  // Banks of root and bark, open towards the near corner.
  const grain = 0.035 * sin(26 * z + 9 * rag + 5 * P);
  add(smax(smax(g + 0.03 + grain, max(z - 0.94 - 0.2 * rag, 0.42 + 0.1 * rag - z), 0.08), 0.02 - pool + 0.1 * rag, 0.06), 1);
  if (dist() < 0.05 && material() === 1 && rag > 0.56) paint(-1, 2);
  // The mossy hummock and the log in front of it.
  const lump = g < 0.1 ? noise(x * 9, y * 9, z * 9, 5) : 0.5;
  add(egg(P + 0.02, Q - 0.62, z - 1.02, 0.6, 0.5, 0.56) + 0.12 * (lump - 0.5), 2);
  add(limb(P, Q, z, -0.42, -0.2, 0.92, -0.2, -0.1, 0.9, 0.17, 0.2) + 0.06 * (lump - 0.5), 2);
  const log = tube(P, Q, z, [-0.6, 0.02, 1.0, 0.26, -0.2, 0.08, 1.1, 0.19, 0.4, 0.08, 1.12, 0.18, 0.98, 0.06, 0.98, 0.24]);
  add(log + 0.025 * sin(atan2(z - 1.08, Q - 0.07) * 7 + P * 3 + rag * 5) + 0.05 * (rag - 0.5), 1);
  for (const [s, r] of miracleFlowers) {
    terraRose(P, Q, z, s, r, miraclePetals, 3);
    const a = P - s[0], b = Q - s[1], c = z - s[2], t = a * s[9] + b * s[10] + c * s[11];
    add(hypot(a - s[9] * 0.12, b - s[10] * 0.12, c - s[11] * 0.12) - 0.09, 4);
    if (t < 0.24 && t > 0) add(hypot(a - s[9] * 0.2 + 0.03, b - s[10] * 0.2 + 0.08, c - s[11] * 0.2) - 0.055, 4);
  }
  terraBeads(P, Q, z, miracleBloom, 7);
  // The beetle.
  const u = (P - 0.2) * 0.97 + (Q - 0.02) * 0.24, w = (Q - 0.02) * 0.97 - (P - 0.2) * 0.24, h = z - 1.36;
  add(egg(u, w, h, 0.31, 0.22, 0.2), 5);
  add(egg(u - 0.31, w, h + 0.02, 0.12, 0.13, 0.12), 6);
  add(min(limb(u, abs(w), h, 0.4, 0.05, 0.04, 0.54, 0.14, 0.08, 0.03), limb(u, w, h, 0.05, -0.2, -0.06, 0.08, -0.33, -0.2, 0.035), limb(u, w, h, -0.14, -0.18, -0.06, -0.18, -0.31, -0.2, 0.035)), 6);
  return max(dist(), -z);
}, { step: 0.6, defaults: { bark: '#4c3630', moss: '#6c8038' } });

// --- Dwarf Factory: Stardust --------------------------------------------------------------------------------------------
// An astronaut rowing a boatload of stars over a sea of space, seen through a round dome: oars out, a net
// propped behind the helmet, rings of ripples running out to the glass.

const stardustStar = [];
for (let i = 0; i < 10; i++) stardustStar.push((i % 2 ? 0.45 : 1) * sin(i * PI / 5), (i % 2 ? 0.45 : 1) * cos(i * PI / 5));
const stardustSky = [[-0.16, 0.6, 0.12, 0.2], [0.5, 0.4, 0.13, -0.3], [-0.98, 0.1, 0.13, 0.4], [-0.72, 0.2, 0.14, 0], [0.34, -0.72, 0.12, 0.5]];

model('416083a3', 'Dwarf Factory', 'Stardust', 'body sea ripple boat deck suit visor gold net star oar', { sea: 'body', ripple: 'sea' }, (x, y, z) => {
  const P = (x + y) * 0.707, Q = (y - x) * 0.707, g = mysticDome(x, y, z);
  begin();
  if (g > 0.2) return g - 0.02;
  add(g, 0);
  // The sea is a shallow bowl under the glass.
  carve(smax(hypot(P, Q) - 0.84, 1.3 - z, 0.3), 0.05, 1);
  if (z > 0.76 - 0.06 * sin(P * 5)) paint(-1, 1);
  const p = P + 0.06, q = Q + 0.04, up = z - 0.1, hull = hypot(abs(p) + 0.42, q, max(1.24 - z, 0) * 0.8) - 0.8;
  if (dist() < 0.05 && material() === 1) {
    const f = hull + 0.14 * noise(P * 2.4, Q * 2.4, z * 2, 6), c = sin(f * 42), k = smooth(0.35, -0.25, Q);
    if (k > 0.1) { if (c > 0.35 && noise(P * 3, Q * 3, z * 3, 12) > 0.34) paint(-1, 2); }
  }
  if (z > 0.95) for (const [a, b, r, w] of stardustSky) { const i = P - a, j = Q - b; if (hypot(i, j) < r * 1.4) raise(poly((i * cos(w) - j * sin(w)) / r, (i * sin(w) + j * cos(w)) / r, stardustStar) * r, 0.05, 9); }
  if (hypot(p, q) < 0.95 && z > 1) {
    // The boat, bow to the near corner.
    const side = smax(hull + 0.35 * (1.42 - up), q - 0.44, 0.04);
    add(smax(side, max(up - 1.42, 1.1 - up), 0.04), 3);
    carve(max(hull + 0.075, q - 0.37, 1.31 - up), 0.02, 4);
    for (const [a, b, r] of [[-0.09, -0.12, 0.09], [0.09, -0.13, 0.09], [0, -0.22, 0.08], [0.01, -0.06, 0.09], [-0.14, 0.24, 0.1], [0.14, 0.22, 0.1], [0, -0.38, 0.05]]) add(ball(p - a, q - b, up - 1.36, r), 7);
    // The rower.
    const a = abs(p);
    add(egg(a, q - 0.12, up - 1.46, 0.18, 0.15, 0.2), 5);
    add(ball(p, q - 0.1, up - 1.72, 0.2), 5);
    if (material() === 5 && up > 1.55) paint(egg(p, q + 0.1, up - 1.68, 0.15, 0.14, 0.12), 6);
    add(tube(a, q, up, [0.15, 0.12, 1.56, 0.075, 0.27, 0.02, 1.48, 0.07, 0.22, -0.1, 1.46, 0.07]), 5);
    add(limb(a, q, up, 0.12, -0.12, 1.5, 0.52, 0.02, 1.44, 0.03, 0.035), 10);
    add(egg(a - 0.6, q - 0.05, up - 1.43, 0.13, 0.06, 0.035), 10);
    // The net behind the helmet.
    const e = (q - 0.33) * 0.7 + (up - 1.74) * 0.7, f = (up - 1.74) * 0.7 - (q - 0.33) * 0.7, r = disc(p - 0.17, e, 0.16, 0.2);
    add(smax(r, abs(f) - 0.05, 0.03), 5);
    if (r < -0.045 && f > 0) paint(-1, 8);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { boat: '#c8ccd4', deck: '#30303c', suit: '#f4f4f6', visor: '#24222c', gold: '#f4a828', star: '#e8a43c', oar: '#e4e6ec', net: '#7c4c5c' } });

// --- Dwarf Factory: Terrarium v1 ----------------------------------------------------------------------------------------
// A cloth pot full of succulents under a dome: a loose lotus in the middle, clusters of fat leaves all round
// it, a woven hem and a card with the maker's initials pegged to the front.

const potLotus = terraRows([7, 0.1, 0.62, 0.02, 0.45, 0.44, 0.26, 0.11], [6, 0.6, 0.4, 0.2, 0.85, 0.38, 0.22, 0.11], [3, 0.3, 0.14, 0.32, 1.25, 0.3, 0.18, 0.11]);
const potSpiky = terraRows([7, 0, 0.6, 0.04, 0.35, 0.5, 0.2, 0.12], [4, 0.5, 0.32, 0.22, 0.95, 0.42, 0.18, 0.12]);
const potMid = terraSpot(-0.04, 0.04, 1.34, -0.12, -0.4, 0.9), potSide = terraSpot(0.62, 0.16, 1.16, 0.4, -0.15, 0.9);
const potBunches = [[0.52, -0.6, 1.04, 0.36, 0.1, 7, 0.4], [-0.56, -0.6, 0.98, 0.34, 0.13, 8, 0.5], [-0.08, -0.82, 0.96, 0.24, 0.1, 8, 0.5], [-0.72, -0.02, 1.08, 0.32, 0.12, 9, 0.5], [-0.62, 0.42, 1.18, 0.32, 0.12, 9, 0.5], [-0.24, 0.66, 1.28, 0.34, 0.1, 10, 0.5], [0.4, 0.62, 1.26, 0.38, 0.11, 11, 0.5]];

model('e5669133', 'Dwarf Factory', 'Terrarium v1', 'body band card ink soil lotus spiky pink plump tall back berry peg', { band: 'body', tall: 'plump', back: 'tall' }, (x, y, z) => {
  const g = mysticDome(x, y, z);
  begin();
  if (g > 0.34 || g < -0.7) return g > 0 ? g - (y < -0.6 ? 0.2 : 0.12) : g + 0.4;
  add(smax(g + 0.04, z - 0.9, 0.06), 0);
  add(smax(smax(g, abs(z - 0.84) - 0.1, 0.05), -(g + 0.13), 0.04), 1);
  if (dist() < 0.04 && material() === 1) swell(0.008 * sin((x + y) * 30 + z * 30));
  add(smax(g + 0.4, 0.7 - z, 0.05), 4);
  terraRose(x, y, z, potMid, 0.66, potLotus, 5);
  terraRose(x, y, z, potSide, 0.48, potSpiky, 6);
  for (const [a, b, c, r, k, m, f] of potBunches) terraBunch(x, y, z, a, b, c, r, k, m, f);
  if (y < -0.7) {
    // The card hangs from a peg over the hem and stands off the cloth at the bottom.
    const u = x + 0.36, a = z - 0.92, b = y + 1, v = a * 0.94 + b * 0.34, n = a * 0.34 - b * 0.94;
    add(smax(rect(u - 0.03 * v, v + 0.32, 0.37 - 0.08 * v, 0.33, 0.03), abs(n - 0.03) - 0.035, 0.02), 2);
    if (material() === 2 && n > 0) {
      const e = u - 0.06 * v, f = v + 0.38;
      const D = min(line(e, f, -0.24, -0.15, -0.18, 0.17, 0), line(e, f, -0.18, 0.17, -0.04, 0.09, 0), line(e, f, -0.04, 0.09, -0.06, -0.07, 0), line(e, f, -0.06, -0.07, -0.24, -0.15, 0));
      const F = min(line(e, f, 0.1, -0.16, 0.14, 0.16, 0), line(e, f, 0.14, 0.16, 0.3, 0.17, 0), line(e, f, 0.12, 0.01, 0.25, 0.02, 0));
      if (min(D, F, hypot(e - 0.035, f + 0.15) - 0.02) < 0.034) paint(-1, 3);
    }
    add(box(u, v - 0.04, n - 0.06, 0.075, 0.17, 0.07, 0.03), 12);
  }
  return max(y < -0.7 && z < 1.1 ? dist() : max(dist(), g - 0.08), -z);
}, { step: 0.7, defaults: { soil: { c: '#201c1c', matte: true }, ink: '#241c18' } });

// The dome that Dwarf Factory casts: straight walls on a square foot, running up into a ball of clear resin.
const vivariumDome = (x, y, z) => smax(rect(x, y, 1 - 0.04 * z, 1 - 0.04 * z, 0.3), (hypot(x / 1.35, y / 1.35, z / 1.4) - 1) * 1.33, 0.14);

/** Looks at the dome over one of its corners: [right, up] of a point, in dome units. */
const vivariumLook = (yaw, tilt) => { const a = cos(yaw), b = sin(yaw), s = sin(tilt), c = 1.5 * cos(tilt); return { right: (x, y) => x * a + y * b, up: (x, y, z) => (y * a - x * b) * s + z * c, a, b, s, c }; };

// Things that lie in the middle of the glass seem to float under the spot of it that you look through.
const vivariumRise = (x, y, z, r, sunk) => {
  for (let t = 2.6; t > -2; t -= 0.01) { const a = x + 0.15 * t, b = y - 0.484 * t, c = z + 0.862 * t; if (vivariumDome(a, b, c) < -r * sunk) return [a, b, c, r]; }
  return [x, y, z, r];
};

// --- Dwarf Factory: Vivarium -----------------------------------------------------------------------------
// A glass dome on a skirt of roots and planks that dips towards one corner. Under the glass an insect of brass and enamel spreads
// four wings over dark ground, with a root curling round it, flowers or crystals along the edge
// and shelves of fungus down the near corner.

const vivariumRoots = [[78, 132, 116, 162, 158, 178, 206, 194, 252, 188, 290, 160, 318, 120], [226, 22, 262, 18, 296, 32, 314, 62]];
const vivariumWing = [[202, 78, 150, 48, 7, 20, 2], [222, 76, 276, 62, 7, 20, 2], [201, 88, 154, 114, 6, 17, 3], [214, 90, 252, 134, 6, 17, 3]];
const vivariumBlooms = [[96, 158, 14], [124, 198, 13], [322, 150, 13], [92, 94, 12], [156, 10, 12], [160, 146, 11]];

model('6465f2a9', 'Dwarf Factory', 'Vivarium', 'body glass wing low bug root bloom shelf', { glass: 'body', low: 'wing', root: 'body', shelf: 'bloom' }, (x, y, z) => {
  begin();
  const d = vivariumDome(x, y, z);
  add(d, 1);
  if (d < 0.1 && d > -0.1) {
    // The skirt: grain that follows the edge of the glass, and roots along it.
    const u = abs(x) > abs(y) ? y : x, e = z - 0.56 - 0.05 * sin(u * 5 + 1) - 0.03 * sin(u * 11);
    if (e < 0) { paint(-1, 0); swell(0.05 * smooth(0, -0.05, e) + 0.026 * sin(e * 30 + 2.2 * sin(u * 4 + 1)) * smooth(0, -0.1, e)); }
    else if (e > 0.02) {
      // u runs to the right and w down, seen over the near corner; the painted scenes in art15.js use the same map.
      const t = (z - 0.95) / 0.862, k = x - 0.15 * t, l = y + 0.484 * t, u = 205 + 72.4 * (k + l), w = 101 - 65 * (l - k);
      const lay = (e, h, m) => { if (e < 9) raise(e / 80, h, m, 0.04); };
      let r = 99;
      if (w > 105 || u > 212) for (const v of vivariumRoots) for (let i = 0; i < v.length - 2; i += 2) r = min(r, line(u, w, v[i], v[i + 1], v[i + 2], v[i + 3], 10));
      lay(r, 0.03, 5);
      for (const [a, b, c] of vivariumBlooms) { const p = u - a, q = w - b, r = hypot(p, q); if (r < 24) lay(r - c * (1 + 0.25 * cos(atan2(q, p) * 5)), 0.04, 6); }
      const near = abs(u - 213) < 92 && abs(w - 86) < 82;
      if (near) for (const [a, b, c, e, f, g, m] of vivariumWing) {
        const h = limb(u, w, 0, a, b, 0, c, e, 0, f, g);
        lay(h, 0.035, m);
        // A dark rib down the middle of each wing.
        if (h < -3 && line(u, w, a, b, c, e, 2.4) < 0) paint(-1, 1);
      }
      if (near && abs(u - 210) < 50) {
        lay(min(line(u, w, 212, 50, 200, 24, 4), line(u, w, 223, 48, 240, 26, 4)), 0.035, 4);
        const q = limb(u, w, 0, 207, 88, 0, 188, 150, 0, 14, 8);
        lay(q, 0.06, 4); if (q < 0 && sin(w * 0.42) > 0.55) paint(-1, 3);
        lay(min(hypot(u - 211, w - 76) - 17, hypot(u - 217, w - 55) - 13), 0.08, 4);
      }
    }
    // Shelves of fungus, stone or crystal, one above another down the near corner.
    if (x - y > 0.9) { const p = (x + y) * 0.7071; for (let i = 0; i < 4; i++) raise(disc(p, z - 0.14 - 0.17 * i - 0.5 * p * p, 0.38 - 0.03 * i, 0.075), 0.05, 7, 0.04); }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { wing: '#38a8b8', low: '#2c8cb0', bug: '#b87c44', bloom: '#d8503c', shelf: '#dc8c70' } });

// --- Dwarf Factory: Apollo -------------------------------------------------------------------------------
// A lunar lander on a block of cratered ground, cast into a tall clear key. The glass is cut open towards the viewer.

const apolloCrater = [[-0.42, -0.52, 0.11], [0.5, -0.66, 0.15], [0.66, 0.1, 0.1], [-0.68, 0.0, 0.08], [0.3, 0.68, 0.12], [-0.4, 0.62, 0.1], [0.7, -0.3, 0.07], [-0.1, -0.7, 0.07]];

/** Walls between cells, like foam: the gap between the nearest two of a scatter of points. */
const apolloFoam = (u, v, seed) => {
  const i = floor(u), j = floor(v); let a = 9, b = 9;
  for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++) {
    const h = sin(p * 127.1 + q * 311.7 + seed) * 43758.5, k = sin(p * 269.5 + q * 183.3 + seed) * 43758.5, d = hypot(p + h - floor(h) - u, q + k - floor(k) - v);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return b - a;
};

model('8fcaf26e', 'Dwarf Factory', 'Apollo', 'body vein wall glass craft hull leg hatch flag', { wall: 'body', hatch: 'leg', flag: 'leg' }, (x, y, z) => {
  const shell = cap(x, y, z, 0.68, 0.07, 0, 1.26);
  if (shell > 0.3) return shell - 0.1;
  begin();
  // Glass: what is left of the walls once the near half is taken away, with a bright cut edge.
  const cut = (z - 0.62) * C - y * 0.54 + x * 0.34;
  if (z > 0.42) add(max(shell, -shell - 0.05, cut), 3);
  if (z > 0.42) add(hypot(shell + 0.03, cut) - 0.035, 3);
  add(max(shell, z - 0.06), 3);
  // The ground shows through the walls.
  if (shell > -0.03 && z > 0.07 && z < 0.5) {
    const u = abs(x) > abs(y) ? y : x;
    if (abs(u) < 0.88 - 0.2 * z) paint(-1, z > 0.43 || noise(u * 15, z * 6, abs(x) > abs(y) ? 2 : 7, 4) > 0.66 ? 1 : 2);
  }
  // Ground, a little smaller than the key, hollowed where the walls meet the top.
  const w = 0.93 - 0.2 * z, top = 0.5 + 0.03 * sin(x * 5 + 1) * sin(y * 4);
  add(smax(rect(x, y - 0.01, w, w, 0.12), z - top, 0.05), 0);
  if (dist() < 0.05 && material() === 0) {
    if (z > 0.43) {
      let near = 9;
      for (const [a, b, r] of apolloCrater) near = min(near, abs(hypot(x - a, y - b) - r) - 0.016 + (hypot(x - a, y - b) < r ? 0 : 0.0));
      let inside = false; for (const [a, b, r] of apolloCrater) if (hypot(x - a, y - b) < r) inside = true;
      const f = apolloFoam(x * 4.4, y * 4.4, 3);
      if (inside) swell(-0.05); else swell(0.02 * smooth(0.2, 0.05, f));
      if (near < 0.01 || (!inside && f < 0.12)) paint(-1, 1);
    } else {
      paint(-1, 2);
      const u = abs(x) > abs(y) ? y : x;
      if (z > 0.38 || noise(u * 15, z * 6, abs(x) > abs(y) ? 2 : 7, 4) > 0.66) paint(-1, 1);
    }
  }
  // The lander: four legs along the axes, a flat lower stage, a lumpy cabin with a round hatch on top.
  const r = hypot(x, y);
  if (r < 0.85 && z > 0.4) {
    const a = max(abs(x), abs(y)), b = min(abs(x), abs(y)), o = max(a, (a + b) * 0.707);
    add(smax(o - 0.37, abs(z - 0.76) - 0.085, 0.03), 5);
    add(smax(o - 0.4, abs(z - 0.75) - 0.025, 0.02), 6);
    const cabin = smin(smin(egg(x, y, z - 0.98, 0.3, 0.3, 0.18), egg(x + 0.17, y + 0.17, z - 0.94, 0.17, 0.17, 0.15), 0.05), egg(x - 0.2, y - 0.1, z - 0.95, 0.16, 0.18, 0.14), 0.05);
    add(cabin, 4);
    if (cabin < 0.05) swell(0.02 * sin(x * 24) * sin(y * 24));
    add(max(abs(r - 0.15) - 0.035, abs(z - 1.13) - 0.05), 7);
    add(max(r - 0.12, abs(z - 1.1) - 0.045), 4);
    add(max(r - 0.05, abs(z - 1.13) - 0.05), 7);
    add(limb(a, b, z, 0.36, 0, 0.8, 0.63, 0, 0.53, 0.05, 0.045), 6);
    add(limb(a, b, z, 0.3, 0.13, 0.7, 0.55, 0, 0.62, 0.028, 0.028), 6);
    add(max(hypot(a - 0.65, b) - 0.09, abs(z - 0.53) - 0.028), 6);
  }
  // Somebody out for a walk on the right, a flag on the left.
  add(limb(x, y, z, 0.7, 0.3, 0.52, 0.7, 0.3, 0.74, 0.07, 0.065), 4);
  add(ball(x - 0.7, y - 0.3, z - 0.86, 0.08), 4);
  add(limb(x, y, z, -0.62, -0.5, 0.5, -0.62, -0.5, 0.84, 0.022, 0.022), 8);
  add(box(x + 0.52, y + 0.5, z - 0.77, 0.1, 0.02, 0.07, 0.01), 8);
  return dist();
}, { step: 0.7, defaults: { glass: '#dfe5ea', craft: '#5c6068', hull: '#8c7a4c', leg: '#e0b048', vein: '#c8ccd2' } });

// --- Dwarf Factory: Moondust -----------------------------------------------------------------------------
// Marbled resin with a square window over the whole top. Under it lies black cracked ground, where a little astronaut
// with a pack bends over a long shovel.

const moondustPack = [-0.19, 0.4, 1.28, 0.11, -0.19, 0.27, 1.27, 0.12], moondustBody = [-0.06, 0.27, 1.25, 0.12, -0.11, 0.12, 1.23, 0.11];
const moondustKnee = [-0.11, 0.1, 1.23, 0.095, -0.03, -0.02, 1.22, 0.07], moondustArm = [0.0, 0.2, 1.27, 0.065, 0.05, 0.07, 1.26, 0.055];
const moondustPole = [0.04, 0.1, 1.28, 0.045, 0.13, -0.26, 1.24, 0.045], moondustBlade = [0.13, -0.24, 1.24, 0.08, 0.19, -0.44, 1.21, 0.12];

// The round ones have a dome on top and a round window in it.
const moonroundPin = (list, sunk) => { const out = []; for (let i = 0; i < list.length; i += 3) out.push(...vivariumRise(list[i], list[i + 1], 0.98, list[i + 2], sunk)); return out; };
const moonroundHead = moonroundPin([0.08, 0.36, 0.19], 0.8), moonroundPack = moonroundPin([-0.21, 0.47, 0.13, -0.19, 0.33, 0.14], 0.6), moonroundBody = moonroundPin([-0.06, 0.28, 0.15, -0.16, 0.14, 0.15], 1.1);
const moonroundKnee = moonroundPin([-0.2, 0.08, 0.12, -0.08, -0.04, 0.09], 1.1), moonroundArm = moonroundPin([-0.06, 0.2, 0.08, 0.06, 0.02, 0.07], 0.8), moonroundGlove = moonroundPin([0.08, -0.03, 0.075], 0.8);
const moonroundPole = moonroundPin([0.06, 0.04, 0.045, 0.2, -0.34, 0.045], 0.8), moonroundBlade = moonroundPin([0.19, -0.3, 0.085, 0.27, -0.52, 0.125], 0.7);

const moondustRound = (x, y, z) => {
  begin();
  const d = vivariumDome(x, y, z);
  add(d, 0);
  if (d > 0.25) return max(d, -z);
  // Threads of smoke hang down the walls.
  if (d < 0.02) {
    const u = abs(x) > abs(y) ? y + 4 : x, k = noise(u * 6 + 3 * noise(u * 3, z * 4, 1, 3), z * 1.8, abs(x) > abs(y) ? 2 : 5, 4);
    if (abs(k - 0.5) < 0.12 && z < 0.95) paint(-1, 9);
  }
  if (z > 0.7) {
    const e = hypot(x * 0.98, y + 0.06) - 0.84;
    if (e < 0.05) {
      carve(max(e, -d - 0.12), 0.03, 1);
      if (material() === 1 && dist() < 0.03) {
        const f = apolloFoam(x * 3.4 + noise(x * 5, y * 5, 1, 2), y * 3.4 + noise(x * 5, y * 5, 3, 2), 8);
        const l = f - 0.02 - 0.12 * smooth(-0.3, -0.85, y);
        if (l < 0.035) { paint(-1, 2); swell(0.02); }
        // Pale resin has run in from the left.
        if (x + 0.42 + 0.2 * sin(y * 4 + 0.6) + 0.3 * (noise(x * 4, y * 4, 1, 6) - 0.5) < 0 && y < 0.5) paint(-1, 0);
      }
      add(hypot(e, d + 0.03) - 0.035, 8);
      if (e < 0) {
        add(tube(x, y, z, moonroundPack) , 4);
        add(tube(x, y, z, moonroundBody), 5);
        add(tube(x, y, z, moonroundKnee), 5);
        add(tube(x, y, z, moonroundArm), 5);
        add(ball(x - moonroundHead[0], y - moonroundHead[1], z - moonroundHead[2], 0.19), 3);
        add(ball(x - moonroundGlove[0], y - moonroundGlove[1], z - moonroundGlove[2], 0.075), 3);
        add(tube(x, y, z, moonroundPole), 6);
        add(tube(x, y, z, moonroundBlade), 7);
      }
    }
  }
  return max(dist(), -z);
};

model('d292737d', 'Dwarf Factory', 'Moondust', 'body pit vein helmet pack suit pole shovel rim smoke', { rim: 'body', shovel: 'helmet', smoke: 'rim' }, (x, y, z) => {
  begin();
  const top = z - 1.32 - 0.09 * y, d = smax(cap(x, y, z, 0.82, 0.2, 0, 1.6), top, 0.14);
  add(d, 0);
  if (d > 0.25) return max(d, -z);
  const e = rect(x, y + 0.0, 0.74, 0.75, 0.18);
  // Threads of smoke hang down the walls.
  if (d < 0.03 && e > 0.02 && z < 1.1) {
    const u = abs(x) > abs(y) ? y + 4 : x, k = noise(u * 7 + 2 * noise(u * 3, z * 3, 1, 3), z * 1.3, abs(x) > abs(y) ? 2 : 5, 4);
    if (abs(k - 0.5) < 0.1) paint(-1, 9);
  }
  if (z > 0.9 && e < 0.12) {
    carve(max(e, -top - 0.1), 0.03, 1);
    if (material() === 1 && dist() < 0.03) {
      // Stones with bright cracks between them.
      const f = apolloFoam(x * 2.7 + 0.7 * noise(x * 4, y * 4, 1, 2), y * 2.7 + 0.7 * noise(x * 4, y * 4, 3, 2), 8);
      if (f < 0.13) { paint(-1, 2); swell(-0.02); } else swell(0.03 * smooth(0.13, 0.4, f));
    }
    add(hypot(e, top + 0.02) - 0.04, 8);
    if (e < 0) {
      add(tube(x, y, z, moondustPack), 4);
      add(min(tube(x, y, z, moondustBody), tube(x, y, z, moondustKnee), tube(x, y, z, moondustArm)), 5);
      add(ball(x - 0.07, y - 0.34, z - 1.31, 0.165), 3);
      add(tube(x, y, z, moondustPole), 6);
      add(tube(x, y, z, moondustBlade), 7);
    }
  }
  return max(dist(), -z);
}, { step: 0.7, shapes: { round: { map: moondustRound, of: (name) => name.startsWith('DOM ') } } });

// --- Dwarf Factory: Gnarly Drakon --------------------------------------------------------------------------
// A bony little dragon curled up in the dark behind a round window: ribbed back, two scalloped wings, a horned skull. Stones and threads set in the skirt.

const drakonView = vivariumLook(0.785, 0.8);
const drakonSee = (x, y, z) => { const t = (z - 0.72) / 0.862, a = x - 0.15 * t, b = y + 0.484 * t; return [(a + b) * 0.707, (b - a) * 0.707 * 0.92 + 0.775]; };
const drakonFlat = (list) => list.map((v, i) => (i % 2 ? (198 - v) / 113.5 : (v - 208) / 113.5));
const drakonPin = (list, sunk) => {
  const out = [];
  for (let i = 0; i < list.length; i += 3) { const p = (list[i] - 208) / 113.5, d = ((198 - list[i + 1]) / 113.5 - 0.775) / 0.92; out.push(...vivariumRise((p - d) * 0.707, (p + d) * 0.707, 0.72, list[i + 2], sunk)); }
  return out;
};
const drakonBack = drakonPin([232, 146, 0.1, 246, 116, 0.115, 240, 80, 0.13, 218, 48, 0.12, 228, 20, 0.11, 262, 10, 0.1, 296, 28, 0.08], 0.75);
const drakonTail = drakonPin([204, 214, 0.06, 208, 196, 0.085, 232, 188, 0.1, 262, 192, 0.105, 292, 182, 0.105, 318, 166, 0.1], 0.8);
const drakonSkull = drakonPin([180, 168, 0.1, 198, 159, 0.155, 222, 150, 0.19], 0.8);
const drakonHorn = [[218, 140, 0.06, 246, 118, 0.02], [226, 146, 0.06, 262, 134, 0.02], [226, 154, 0.06, 258, 152, 0.02], [220, 162, 0.055, 246, 170, 0.02]].map((l) => drakonPin(l, 0.4));
const drakonEye = drakonPin([205, 169, 0.075], 0.0), drakonEye2 = drakonPin([190, 146, 0.06], 0.1);
const drakonArm = drakonPin([196, 122, 0.05, 172, 146, 0.055, 158, 172, 0.045], 1.4), drakonStrut = [[132, 112, 0.035, 112, 152, 0.035], [146, 118, 0.035, 128, 166, 0.035]].map((l) => drakonPin(l, 1.2)), drakonBone = drakonPin([160, 188, 0.06, 182, 194, 0.07], 0.9);
const drakonWing = [
  { edge: drakonFlat([240, 122, 212, 112, 182, 120, 164, 110, 142, 112, 116, 96, 126, 72, 146, 58, 172, 52, 196, 60, 212, 84, 240, 104]), hub: drakonFlat([182, 118]), ribs: drakonFlat([118, 96, 138, 64, 170, 54, 200, 66]) },
  { edge: drakonFlat([250, 112, 248, 78, 262, 58, 290, 58, 316, 74, 332, 104, 316, 108, 300, 122, 284, 112, 268, 116]), hub: drakonFlat([298, 118]), ribs: drakonFlat([254, 70, 284, 58, 314, 74, 330, 102]) },
];

/** Distance to a run of round pieces, and how far along the nearest point lies. */
let drakonRun = 0;
const drakonReach = (x, y, z, l) => {
  let best = 9, far = 0;
  for (let i = 0; i + 4 < l.length; i += 4) {
    const a = l[i + 4] - l[i], b = l[i + 5] - l[i + 1], c = l[i + 6] - l[i + 2], q = a * a + b * b + c * c, t = clamp(((x - l[i]) * a + (y - l[i + 1]) * b + (z - l[i + 2]) * c) / q);
    const d = hypot(x - l[i] - a * t, y - l[i + 1] - b * t, z - l[i + 2] - c * t) - lerp(l[i + 3], l[i + 7], t), s = sqrt(q);
    if (d < best) { best = d; drakonRun = far + s * t; }
    far += s;
  }
  return best;
};

model('cb3808d4', 'Dwarf Factory', 'Gnarly Drakon', 'body stone thread pit drake ridge wing rib skull eye bone', { ridge: 'drake', rib: 'ridge', bone: 'skull' }, (x, y, z) => {
  begin();
  const d = vivariumDome(x, y, z);
  add(d, 0);
  if (d > 0.2) return max(d, -z);
  const e = 0.62 - z + 0.05 * sin(5 * x) + 0.05 * sin(4 * y + 1) - 0.5 * max(0, d + 0.02);
  if (e < 0.04) carve(max(e, -d - 0.2), 0.04, 3);
  if (material() === 0 && dist() < 0.04) {
    // Threads sweep round the near corner; flat stones are bedded in everywhere else.
    const p = drakonView.right(x, y), q = drakonView.up(x, y, z), near = y < -0.6 && x < 0.45 + 0.6 * z ? 1 : 0, f = apolloFoam(p * 3.6 + 0.7, q * 3.6, 5);
    if (near > 0.5) { const s = sin(z * 26 + x * 5 + 5 * noise(x * 2.4, z * 2.4, 1, 4)); swell(0.02 * s); if (s > 0.45) paint(-1, 2); }
    else if (f > 0.26 && noise(p * 2.6, q * 2.6, 4, 7) > 0.36) { swell(0.03); paint(-1, 1); }
    else if (f < 0.1) paint(-1, 2);
  }
  if (e < 0.02) {
    const [p, q] = drakonSee(x, y, z);
    for (const s of drakonStrut) add(tube(x, y, z, s), 10);
    add(tube(x, y, z, drakonBone), 10);
    add(tube(x, y, z, drakonArm), 4);
    for (const { edge, hub, ribs } of drakonWing) {
      const w = max(abs(p - hub[0] + 0.1 * sign(hub[0])) - 0.7, abs(q - hub[1] - 0.25) - 0.6);
      if (w > 0.05) continue;
      const f = poly(p, q, edge), t = abs(d + 0.075) - 0.035;
      add(smax(f, t, 0.03), 6);
      let r = 9; for (let i = 0; i < 8; i += 2) r = min(r, line(p, q, hub[0], hub[1], ribs[i], ribs[i + 1], 0.012));
      add(hypot(max(r, 0), d + 0.04) - 0.028, 7);
    }
    const tail = drakonReach(x, y, z, drakonTail);
    if (tail < 0.1) { add(tail + 0.03 * abs(sin(drakonRun * 17)), 4); if (sin(drakonRun * 17) ** 2 > 0.8 && material() === 4) paint(tail - 0.02, 5); } else add(tail, 4);
    const back = drakonReach(x, y, z, drakonBack);
    if (back < 0.1) {
      add(back + 0.035 * abs(sin(drakonRun * 15)), 4);
      // A row of pale knobs down the middle of the back.
      if (d > -0.09 && back < 0.04 && material() === 4) paint(max(back - 0.03, -d - 0.05), 5);
    } else add(back, 4);
    if (d < 0.1) for (const h of drakonHorn) add(tube(x, y, z, h), 8);
    add(tube(x, y, z, drakonSkull), 8);
    add(ball(x - drakonEye[0], y - drakonEye[1], z - drakonEye[2], 0.075), 9);
    add(ball(x - drakonEye2[0], y - drakonEye2[1], z - drakonEye2[2], 0.05), 9);
  }
  return max(smax(dist(), d - 0.03, 0.02), -z);
}, { step: 0.6, defaults: { pit: '#1a1516' } });

// --- Dwarf Factory: Fluffy Unicorn ---------------------------------------------------------------------------
// A plump unicorn asleep on two banks of cloud, under a glass dome that is cut open towards the viewer.

const unicornLow = [[-0.72, -0.86, 0.36], [-0.22, -0.92, 0.36], [0.28, -0.9, 0.34], [0.74, -0.86, 0.36]], unicornHigh = [[-0.78, -0.48, 0.25], [-0.36, -0.44, 0.36], [0.14, -0.48, 0.31], [0.54, -0.4, 0.28], [0.8, -0.5, 0.25]];
const unicornMane = [[-0.22, 0.32, 0.1], [-0.1, 0.42, 0.1], [0.03, 0.5, 0.1], [0.14, 0.56, 0.09]];

model('a43343c0', 'Dwarf Factory', 'Fluffy Unicorn', 'body cloud glass pony belly mane curl lock tail streak horn eye cheek mist', { belly: 'pony', curl: 'mane', lock: 'mane', tail: 'mane', streak: 'tail', mist: 'cloud' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, d = vivariumDome(x, y, z);
  if (d > 0.35) return d - 0.1;
  begin();
  add(smax(d, n + 0.02, 0.02), 2);
  add(hypot(d + 0.03, n + 0.02) - 0.045, 2);
  // Clouds: the lower bank fills the foot of the key.
  add(smax(d + 0.05, max(v + 0.72, n - 0.4), 0.1), 0);
  add(smax(d + 0.05, max(v + 0.4, n - 0.2), 0.1), 1);
  if (v < 0) {
    for (const [a, b, r] of unicornLow) melt(egg(x - a, v - b, n - 0.36, r, r * 0.8, r), 0.06, 0);
    for (const [a, b, r] of unicornHigh) add(egg(x - a, v - b, n - 0.22, r, r * 0.8, r), a > 0.4 && a < 0.6 ? 13 : 1);
  }
  if (v > -0.6 && n > -0.3) {
    // Tail streaming to the left in stripes.
    const t = tube(x, v, n, [-0.44, 0.0, 0.16, 0.14, -0.66, 0.16, 0.14, 0.18, -0.92, 0.12, 0.1, 0.17]);
    add(t, 8);
    if (material() === 8) paint(0.25 - sin((v - 0.12 * x + 0.05 * sin(x * 7)) * 30), 9);
    // Body, legs tucked back, a big head.
    add(limb(x, v, n, -0.36, -0.06, 0.2, 0.08, 0.14, 0.24, 0.25, 0.23), 3);
    melt(limb(x, v, n, -0.42, -0.08, 0.3, -0.5, -0.26, 0.34, 0.14, 0.1), 0.06, 3);
    melt(limb(x, v, n, 0.06, 0.02, 0.34, 0.16, -0.16, 0.4, 0.13, 0.09), 0.06, 3);
    if (material() === 3) paint(v + 0.0 - 0.36 * x + 0.04 * sin(x * 9), 4);
    melt(ball(x - 0.28, v - 0.26, n - 0.34, 0.25), 0.05, 3);
    melt(ball(x - 0.42, v - 0.2, n - 0.38, 0.18), 0.05, 3);
    add(limb(x, v, n, 0.14, 0.4, 0.42, 0.13, 0.56, 0.42, 0.08, 0.02), 3);
    unicornMane.forEach(([a, b, r], i) => add(ball(x - a, v - b, n - 0.32, r), 5 + (i % 3)));
    add(limb(x, v, n, 0.27, 0.46, 0.38, 0.34, 0.78, 0.36, 0.075, 0.02), 10);
    // Shut eye with its lashes, and a blushing cheek.
    if (n > 0.3) {
      const a = x - 0.4, b = v - 0.27, m = max(abs(hypot(a, b - 0.05) - 0.085) - 0.02, b - 0.03);
      paint(min(m, line(a, b, 0.07, -0.01, 0.12, -0.04, 0.014), line(a, b, 0.03, -0.04, 0.05, -0.09, 0.014)), 11);
      paint(disc(x - 0.22, v - 0.2, 0.06, 0.055), 12);
    }
  }
  return max(v < 0 ? smax(dist(), d - 0.07, 0.05) : dist(), -z);
}, { step: 0.65, defaults: { glass: '#e9edef', eye: '#2a2430' } });

// --- Dwarf Factory: Kraken Absolut ---------------------------------------------------------------------------
// An octopus that fills a glass dome: a bulging head beaded with warts, eyes close together, arms coiled down over the corner. A diver keeps his distance.

const krakenView = vivariumLook(0.6, 0.65);
// Points in the frame of the octopus: [right, away, up, radius].
const krakenSet = (list) => { const out = []; for (let i = 0; i < list.length; i += 4) out.push(list[i] * krakenView.a - list[i + 1] * krakenView.b, list[i] * krakenView.b + list[i + 1] * krakenView.a, list[i + 2], list[i + 3]); return out; };
const krakenHead = krakenSet([0.1, 0.24, 0.8, 0.64, 0.05, 0.0, 0.84, 0.54, -0.13, -0.38, 0.86, 0.3, -0.17, -0.6, 0.72, 0.23]);
// The arms as you see them from the front, [right, up, radius], each a smooth run laid on the glass:
// one hooked over to the left, two that come down the face and curl up at either side, one behind, a stray tip at the corner.
const krakenLay = (list) => {
  const out = [], n = list.length / 3, at = (i, k) => list[max(0, min(n - 1, i)) * 3 + k];
  for (let i = 0; i < n - 1; i++) for (const t of i === n - 2 ? [0, 0.5, 1] : [0, 0.5]) {
    const [u, v, r] = [0, 1, 2].map((k) => { const a = at(i - 1, k), b = at(i, k), c = at(i + 1, k), e = at(i + 2, k); return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - e + t * (3 * (b - c) + e - a))); });
    out.push(...vivariumRise(0.955 * u - 0.2547 * v, 0.2955 * u + 0.8236 * v, 0.506 * v, r, 0.9));
  }
  return out;
};
const krakenRuns = [
  [-0.16, -0.2, 0.13, -0.42, -0.27, 0.12, -0.68, -0.19, 0.11, -0.86, -0.02, 0.1, -1.03, -0.09, 0.09, -1.04, -0.27, 0.075, -0.92, -0.32, 0.055],
  [-0.06, -0.2, 0.14, -0.15, -0.38, 0.125, -0.04, -0.54, 0.12, 0.02, -0.7, 0.11, -0.16, -0.73, 0.105, -0.32, -0.6, 0.1, -0.47, -0.46, 0.09, -0.68, -0.42, 0.085, -0.82, -0.52, 0.07, -0.72, -0.62, 0.055, -0.62, -0.55, 0.04],
  [0.1, -0.16, 0.14, 0.24, -0.33, 0.12, 0.3, -0.53, 0.115, 0.41, -0.71, 0.11, 0.59, -0.73, 0.1, 0.71, -0.56, 0.085, 0.71, -0.36, 0.075, 0.8, -0.22, 0.065, 0.91, -0.28, 0.05, 0.86, -0.37, 0.04],
  [0.24, -0.14, 0.11, 0.48, -0.13, 0.1, 0.7, -0.03, 0.09, 0.87, 0.13, 0.075],
  [0.18, -0.87, 0.05, 0.27, -0.83, 0.06, 0.35, -0.9, 0.05],
];
const krakenArms = krakenRuns.map((run) => {
  const l = krakenLay(run), far = [9, 9, 9, -9, -9, -9]; let long = 0;
  for (let i = 0; i < l.length; i += 4) {
    for (let k = 0; k < 3; k++) { far[k] = min(far[k], l[i + k] - l[i + 3]); far[k + 3] = max(far[k + 3], l[i + k] + l[i + 3]); }
    if (i) long += hypot(l[i] - l[i - 4], l[i + 1] - l[i - 3], l[i + 2] - l[i - 2]);
  }
  // Every piece ready for krakenReach: start, direction, 1 / length², length, radii, how far along it begins.
  const bits = []; let from = 0;
  for (let i = 4; i < l.length; i += 4) {
    const a = l[i] - l[i - 4], b = l[i + 1] - l[i - 3], c = l[i + 2] - l[i - 2], q = a * a + b * b + c * c + 1e-9;
    bits.push(l[i - 4], l[i - 3], l[i - 2], a, b, c, 1 / q, sqrt(q), l[i - 1], l[i + 3] - l[i - 1], from); from += sqrt(q);
  }
  return { bits: Float64Array.from(bits), far, long };
});
/** Like drakonReach, for long arms: a piece is only worked out in full when it can be nearer than what is there. */
const krakenReach = (x, y, z, l, best) => {
  for (let i = 0; i < l.length; i += 11) {
    const u = x - l[i], v = y - l[i + 1], w = z - l[i + 2], a = l[i + 3], b = l[i + 4], c = l[i + 5];
    let t = (u * a + v * b + w * c) * l[i + 6]; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const p = u - a * t, q = v - b * t, r = w - c * t, k = l[i + 8] + l[i + 9] * t, m = p * p + q * q + r * r, o = best + k;
    if (o > 0 && m < o * o) { best = sqrt(m) - k; drakonRun = l[i + 10] + l[i + 7] * t; }
  }
  return best;
};
// Suckers along the outside of the two curls.
const krakenCups = [[1, 5.6, 9.2], [2, 3, 7.4]].flatMap(([a, from, to]) => {
  const run = krakenRuns[a], out = [];
  for (let t = from; t < to; t += 0.46) {
    const i = floor(t) * 3, f = t - floor(t), p = run[i + 3] - run[i], q = run[i + 4] - run[i + 1], l = hypot(p, q), r = lerp(run[i + 2], run[i + 5], f), u = run[i] + p * f + (q / l) * r, v = run[i + 1] + q * f - (p / l) * r;
    out.push(vivariumRise(0.955 * u - 0.2547 * v, 0.2955 * u + 0.8236 * v, 0.506 * v, 0.05, 0.7));
  }
  return out;
});
const krakenSpot = (list) => { const out = []; for (let i = 0; i < list.length; i += 3) out.push(...vivariumRise(0.955 * list[i] - 0.2547 * list[i + 1], 0.2955 * list[i] + 0.8236 * list[i + 1], 0.506 * list[i + 1], list[i + 2], 0.6)); return out; };
const krakenEye = krakenSet([-0.4, -0.46, 0.98, 0.1, 0.13, -0.46, 0.98, 0.1]), krakenDiver = krakenSet([0.52, -0.3, 1.08, 0.05, 0.8, -0.2, 1.02, 0.055]), krakenFin = krakenSet([0.52, -0.3, 1.08, 0.035, 0.42, -0.4, 1.14, 0.04, 0.52, -0.3, 1.08, 0.035, 0.44, -0.46, 1.02, 0.04]), krakenPrize = krakenSpot([0.56, -0.56, 0.045, 0.54, -0.38, 0.06]);
// Warts in rows from the eyes back over the head: [angle, how far back].
const krakenWart = [];
for (const a of [-0.9, -0.42, 0.0, 0.42, 0.9]) for (const t of [0.0, 0.25, 0.5, 0.75, 1.0]) {
  const s = a === 0 ? t + 0.12 : t, p = lerp(-0.12, 0.12, s), d = lerp(-0.32, 0.28, s), z = 0.84, r = lerp(0.36, 0.65, min(1, s * 1.2)), q = a * 0.9 + 0.1;
  krakenWart.push(...krakenSet([p + r * sin(q), d, z + r * cos(q), 0.032]));
}

model('8e840f17', 'Dwarf Factory', 'Kraken Absolut', 'body crown tip deep sea wart eye pupil diver prize sucker arm', { arm: 'body', crown: 'body', tip: 'body', sea: 'deep', wart: 'crown', prize: 'wart', sucker: 'tip' }, (x, y, z) => {
  const d = vivariumDome(x, y, z);
  if (d > 0.25) return max(d, -z);
  begin();
  // The glass is cut open towards the viewer; the far half makes a dark background.
  add(smax(d, 0.15 * x - 0.484 * y + 0.862 * (z - 0.6), 0.05), 3);
  add(smax(d + 0.2, z - 0.6, 0.1), 3);
  const p = krakenView.right(x, y);
  if (dist() < 0.05 && x > 0.5 && z < 0.75) { paint(-1, 4); swell(0.025 * sin(z * 26 + 3 * noise(p * 3, z * 3, 1, 2))); }
  const h = tube(x, y, z, krakenHead);
  add(h, 0);
  if (h < 0.05) {
    const a = y * krakenView.a - x * krakenView.b; paint(abs(p + 0.1 - 0.2 * (a + 0.45)) - 0.13 - 0.3 * smooth(-0.45, 0.15, a), 1);
    swell(0.02 * noise(x * 13, y * 13, z * 13, 5));
    if (dist() < 0.04) for (let i = 0; i < krakenWart.length; i += 4) add(ball(x - krakenWart[i], y - krakenWart[i + 1], z - krakenWart[i + 2], 0.034), 5);
  }
  for (let i = 4; i >= 0; i--) {
    const { bits, far, long } = krakenArms[i];
    if (max(far[0] - x, x - far[3], far[1] - y, y - far[4], far[2] - z, z - far[5]) > dist()) continue;
    const a = krakenReach(x, y, z, bits, dist());
    if (a >= dist()) continue;
    add(a, 0);
    if (a < 0.05) {
      if (i === 4 || drakonRun > long * (i === 3 ? 0.7 : 0.58)) paint(-1, 2);
      else if ((i === 1 || i === 2) && drakonRun < 0.34) paint(-1, 1);
      else if (i > 0 && i < 3) paint(-1, 11);
    }
  }
  if (dist() < 0.045 && z < 0.8 && material() !== 1) for (let i = 0; i < krakenCups.length; i++) { const e = krakenCups[i], a = x - e[0], b = y - e[1], c = z - e[2]; add(sqrt(a * a + b * b + c * c) - e[3], 10); }
  if (z > 0.5) {
    for (let i = 0; i < 8; i += 4) {
      const a = x - krakenEye[i], b = y - krakenEye[i + 1], c = z - krakenEye[i + 2];
      melt(hypot(a, b, c) - 0.13, 0.04, 0);
      add(ball(a - 0.02, b + 0.04, c - 0.05, 0.105), 6);
      paint(ball(a - 0.03, b + 0.09, c - 0.14, 0.045), 7);
    }
    add(tube(x, y, z, krakenDiver), 8);
    add(min(limb(x, y, z, ...krakenFin.slice(0, 3), ...krakenFin.slice(4, 7), 0.03, 0.045), limb(x, y, z, ...krakenFin.slice(8, 11), ...krakenFin.slice(12, 15), 0.03, 0.045)), 8);
  }
  add(tube(x, y, z, krakenPrize), 9);
  return max(smax(dist(), d - 0.04, 0.03), -z);
}, { step: 0.6, defaults: { deep: '#1c1a22', diver: '#121216', pupil: '#141014' } });

// --- Goldenstar Keycap: Hundun ---------------------------------------------------------------------------------
// A cube that is nearly all mouth: buck teeth hanging from a wavy lip, a fat tongue lolling out to the left, limbs folded round the sides.

const hundunUpper = [[-0.7, 0.16, 0.1, 0.16], [-0.4, 0.08, 0.2, 0.3], [0.02, 0.06, 0.21, 0.32], [0.38, 0.13, 0.14, 0.23], [0.64, 0.16, 0.11, 0.18]], hundunLower = [[-0.66, -0.7, 0.1, 0.12], [-0.41, -0.79, 0.15, 0.14], [-0.1, -0.84, 0.16, 0.15], [0.21, -0.83, 0.15, 0.14], [0.47, -0.76, 0.12, 0.13], [0.67, -0.66, 0.09, 0.11]];
const hundunLimb = [[0.92, 0.36, 0.25], [0.98, -0.06, 0.22], [0.86, -0.6, 0.26]];

model('8a07dd39', 'Goldenstar Keycap', 'Hundun', 'body lip gum tooth fang tongue throat ridge limb', { lip: 'body', fang: 'tooth', ridge: 'throat', limb: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.22, 1.2, 0.34, 0.2), 0);
  if (dist() > 0.55) return dist() - 0.4;
  if (n > -0.4) {
    // Limbs folded against the cheeks, knuckles towards the mouth.
    if (0.62 - ax < dist() + 0.05) for (const [a, b, r] of hundunLimb) {
      const e = egg(ax - a, v - b, n - 0.2, r * 0.86, r, r * 1.15);
      if (e < 0.1) { melt(e, 0.05, 8); if (e < 0.03 && ax < a - 0.02) swell(-0.02 * smooth(0.6, 1, abs(cos((v - b) * 24)))); }
      else add(e, 8);
    }
    // The upper lip, three waves of it.
    if (abs(v - 0.42) - 0.4 < dist() + 0.05) { const wave = 0.5 + 0.05 * cos(x * 7) - 0.2 * x * x;
    melt(smax(abs(v - wave) - 0.12, max(ax - 0.78, abs(n - 0.32) - 0.14), 0.12), 0.05, 1); }
  }
  if (n > -0.3) {
    const m = rect(x, v + 0.24, 0.72, 0.62, 0.3);
    carve(max(m, -0.25 - n), 0.06, 6);
    if (material() === 6 && dist() < 0.04) { const s = sin(hypot(x - 0.1, v + 0.15) * 30); swell(0.03 * s); if (s > 0.3) paint(-1, 7); }
    // Gums, and the teeth set in them.
    if (abs(v - 0.29) - 0.18 < dist()) add(tube(x, v, n, [-0.68, 0.24, 0.26, 0.1, -0.36, 0.34, 0.38, 0.12, 0.02, 0.35, 0.42, 0.12, 0.38, 0.32, 0.38, 0.11, 0.68, 0.24, 0.26, 0.1]), 2);
    if (abs(v + 0.81) - 0.23 < dist()) add(tube(x, v, n, [-0.7, -0.7, 0.26, 0.1, -0.36, -0.88, 0.36, 0.1, 0, -0.93, 0.38, 0.1, 0.36, -0.88, 0.36, 0.1, 0.7, -0.68, 0.26, 0.1]), 2);
    if (max(abs(v - 0.08) - 0.42, abs(n - 0.42) - 0.3) < dist()) for (const [a, b, w, h] of hundunUpper) { const u = (x - a) / (1 + 0.9 * (v - b)); add(box(u, v - b - 0.1 * abs(u / w) ** 2, n - 0.45 + 0.3 * a * a - 0.2 * (v - b), w * 0.9, h * 0.72, 0.11, 0.095) - 0.012 * abs(sin(u * 26)), a < -0.6 || a > 0.6 ? 4 : 3); }
    if (max(abs(v + 0.72) - 0.3, abs(n - 0.36) - 0.24) < dist()) for (const [a, b, w, h] of hundunLower) add(egg(x - a, v - b - 0.05, n - 0.4 + 0.25 * a * a, w, h, 0.11), 4);
    if (abs(v + 0.44) - 0.32 < dist()) add(tube(x, v, n, [0.42, -0.42, 0.0, 0.22, 0.22, -0.36, 0.26, 0.24, -0.08, -0.5, 0.4, 0.22, -0.42, -0.52, 0.58, 0.19, -0.68, -0.36, 0.68, 0.15]), 5);
    // A groove down the middle of the tongue.
    if (material() === 5 && dist() < 0.04) swell(-0.04 * smooth(0.05, 0, abs(v + 0.42 - 0.08 * sin(x * 6))) * smooth(-0.7, -0.4, x));
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Goldenstar Keycap: Namicorn ---------------------------------------------------------------------------------
// A cube-headed toy unicorn, stitched down the middle: a thick mane that parts under the horn and curls down over the forehead,
// a muzzle as wide as the face, eyes out at the corners, tufts for cheeks, a shell and a hoof at its feet.

const namicornLocks = [
  [2, [-0.06, 0.98, 0.2, 0.2, -0.52, 0.86, 0.24, 0.26, -0.82, 0.56, 0.18, 0.2, -0.93, 0.26, 0.08, 0.1]],
  [4, [0.12, 0.98, 0.2, 0.2, 0.58, 0.86, 0.24, 0.26, 0.86, 0.56, 0.18, 0.2, 0.95, 0.28, 0.08, 0.1]],
  [3, [-0.04, 0.9, 0.42, 0.16, -0.32, 0.76, 0.44, 0.22, -0.54, 0.5, 0.42, 0.19, -0.44, 0.27, 0.42, 0.06]],
  [5, [0.08, 0.9, 0.44, 0.16, 0.42, 0.74, 0.48, 0.25, 0.48, 0.42, 0.46, 0.2, 0.26, 0.21, 0.46, 0.06]],
  [3, [0.0, 0.88, 0.5, 0.16, 0.04, 0.66, 0.5, 0.2, -0.06, 0.44, 0.47, 0.15, -0.22, 0.31, 0.45, 0.05]],
];
const namicornTuft = [[0.86, 0.34], [0.94, 0.2], [0.97, 0.05], [0.97, -0.1], [0.94, -0.25], [0.88, -0.38]];

model('5f768931', 'Goldenstar Keycap', 'Namicorn', 'body muzzle lock1 lock2 lock3 lock4 horn stripe ear tuft eye iris glint shell hoof sole belly', { lock2: 'lock1', lock3: 'lock1', lock4: 'lock3', stripe: 'horn', ear: 'horn', tuft: 'body', iris: 'eye', hoof: 'shell', sole: 'hoof', belly: 'tuft' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.36, 1.34, 0.22, 0.26), 0);
  if (dist() > 0.75) return dist() - 0.6;
  if (n <= -0.5 && dist() < 0.05 && z > 0.12 + 0.05 * sin(x * 9)) { paint(-1, x < 0 ? 2 : 4); swell(0.03 * sin(x * 15 + 2 * sin(z * 5))); }
  if (n > -0.5) {
    if (max(0.64 - ax, abs(v + 0.04) - 0.48, abs(n - 0.16) - 0.13) < dist()) for (const [a, b] of namicornTuft) add(limb(ax, v, n, a - 0.14, b, 0.12, a + 0.05, b - 0.05, 0.2, 0.08, 0.05), 9);
    // Hair falls down both sides and the back.
    if (n < 0.12 && dist() < 0.05) { const h = ax - 0.8 - 0.4 * n; if (h > 0 || v > 0.56) { paint(-1, x < 0 ? 2 : 4); swell(0.03 * sin(z * 16 + y * 9 + 2 * sin(y * 5))); } }
    // Ears like little fans behind the mane.
    const f = max(0.45 - ax, 0.65 - v) < dist() ? limb(ax, v, n, 0.6, 0.94, 0.1, 0.8, 1.12, 0.12, 0.1, 0.15) : 9;
    add(f, 8); if (f < 0.04 && material() === 8) swell(-0.02 * smooth(0.5, 1, abs(sin(atan2(v - 0.9, ax - 0.54) * 11))));
  }
  if (n > -0.1) {
    melt(egg(x, v - 0.06, n - 0.06, 0.9, 0.72, 0.34), 0.14, 0);
    if (v > 0.52 && material() === 0) paint(-1, x < 0 ? 3 : 5);
    // Belly scales under the chin, then the muzzle.
    if (v < -0.6) { add(egg(x, v + 0.88, n - 0.16, 0.5, 0.17, 0.22), 16); if (material() === 16) swell(0.03 * scales(x, v, 0.16, 0.12)); }
    melt(egg(x, v + 0.42, n - 0.22, 0.87, 0.44, 0.41), 0.02, 1);
    if (material() === 1 && dist() < 0.04) carve(egg(ax - 0.3, v + 0.24, n - 0.6, 0.055, 0.04, 0.06), 0.03, 1);
    // Stitches.
    if (dist() < 0.05 && material() < 2 && v < 0.13) { if (ax < 0.022) swell(-0.035); else if (ax < 0.07 && v < 0.08 && abs(sin(v * 19)) > 0.93) swell(-0.025); }
    // Eyes stand almost on the corners of the face.
    add(egg(ax - 0.67, v - 0.04, n - 0.23, 0.19, 0.24, 0.18), 10);
    paint(max(disc(ax - 0.66, v, 0.13, 0.14), 0.2 - n, material() === 10 ? -1 : 1), 11);
    paint(max(min(disc(ax - 0.65, v - 0.12, 0.062, 0.07), disc(ax - 0.72, v + 0.03, 0.03)), 0.2 - n, material() >= 10 && material() < 12 ? -1 : 1), 12);
    if (v > 0 && abs(n - 0.3) - 0.42 < dist()) for (const [m, l] of namicornLocks) { const h = tube(x, v, n, l); add(h, m); }
    // Horn, wound like a shell.
    const h = limb(x, v, n, 0.02, 0.92, 0.48, 0.02, 1.24, 0.78, 0.2, 0.04);
    if (h < 0.1) { const s = sin((v + n) * 22 + x * 5); add(h - 0.015 * s, 6); if (s < -0.2 && material() === 6) paint(-1, 7); } else add(h, 6);
    // A scallop on the left, a round hoof on the right.
    const p = x + 0.8, q = v + 0.76, g = egg(p, q, n - 0.36, 0.18, 0.21, 0.18);
    add(g, 13); if (g < 0.04 && material() === 13) swell(-0.025 * smooth(0.5, 1, abs(sin(atan2(q + 0.3, p) * 9))));
    add(egg(x - 0.72, v + 0.78, n - 0.32, 0.19, 0.18, 0.17), 14);
    paint(max(disc(x - 0.72, v + 0.78, 0.12), 0.36 - n, material() === 14 ? -1 : 1), 15);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#17151a', glint: '#f6f4f2' } });

// --- Goldenstar Keycap: Longshou -----------------------------------------------------------------------
// A pup in a lion dance head: brows like two thick curled rolls over big round eyes, a pompom and a horn, and a wide furry lip
// with fangs, its own stitched muzzle peeking out below between two paws.

const longshouBrow = [0.2, 0.18, 0.56, 0.14, 0.42, 0.42, 0.54, 0.24, 0.72, 0.55, 0.45, 0.31, 0.98, 0.62, 0.28, 0.23];
const longshouMane = [[0.0, 0.74, 0.32, 0.2], [0.26, 0.74, 0.32, 0.17], [0.42, 0.88, 0.16, 0.16], [0.18, 0.96, 0.2, 0.17], [0.62, 0.94, 0.0, 0.15]];
const longshouLip = [0, -0.22, 0.5, 0.17, 0.4, -0.27, 0.48, 0.18, 0.76, -0.42, 0.36, 0.17, 0.98, -0.6, 0.16, 0.12];

model('5497dd34', 'Goldenstar Keycap', 'Longshou', 'body mane brow fur lip nose ball horn eye iris belly paw fang', { mane: 'body', lip: 'fur', ball: 'nose', paw: 'nose', horn: 'ball', belly: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.3, 0.2, 0.24), 0);
  if (dist() < 0.06 && n < 0.24) swell(0.018 * sin((y * 0.7 + z * 0.8) * 24 + 5 * noise(x * 2, y * 2, z * 2, 3)));
  if (v > 0.4) {
    // The mane: thick locks combed back from the pompom, with a loose clump at each side.
    let m = 9;
    for (const [a, b, c, q] of longshouMane) m = min(m, egg(ax - a, v - b, n - c, q, q * 1.1, q));
    add(m < 0.1 ? m - 0.016 * sin(atan2(x, v - 0.3) * 30) : m, 1);
    add(limb(x, v, n, 0, 0.74, 0.44, 0, 1.24, 0.52, 0.19, 0.035) - 0.02 * sin((v + x * 0.14) * 42), 7);
  }
  if (n > -0.1) {
    // Furry lip hanging over the belly, and fur round the outside of the eyes.
    add(egg(x, v + 0.64, n - 0.1, 0.8, 0.46, 0.46), 10);
    if (v < -0.2) sink(min(line(x, v, 0, -1.1, 0, -0.3, 0.018), line(ax, v, 0, -0.6, 0.07, -0.6, 0.016), line(ax, v, 0, -0.82, 0.07, -0.82, 0.016)), 0.03, 0, 0.015);
    const f = min(tube(ax, v, n, longshouLip), egg(ax - 0.84, v + 0.08, n - 0.14, 0.2, 0.34, 0.2));
    if (f < 0.1) melt(f - 0.022 * sin(atan2(x, v - 0.75) * 46), 0.03, 3); else melt(f, 0.03, 3);
    if (material() === 3) paint(v + 0.19 + 0.36 * x * x, 4);
    add(limb(ax, v, n, 0.58, -0.44, 0.5, 0.56, -0.68, 0.5, 0.08, 0.02), 12);
    // Paws with a cross stitched into them.
    const p = ax - 0.9, q = v + 0.74;
    add(ball(p, q, n - 0.26, 0.22), 11);
    if (hypot(p, q) < 0.3 && n > 0.2) sink(min(line(p, q, -0.12, 0, 0.12, 0, 0.016), line(p, q, 0, -0.12, 0, 0.12, 0.016)), 0.03, 11, 0.015);
  }
  if (n > 0.05) {
    // Eyes, cut off at a slant by the brow.
    add(egg(ax - 0.68, v + 0.06, n - 0.39, 0.28, 0.28, 0.2), 8);
    if (n > 0.37) {
      paint(disc(ax - 0.66, v + 0.08, 0.18, 0.2), 9);
      paint(min(disc(x - sign(x) * 0.66 + 0.06, v + 0.01, 0.07), disc(x - sign(x) * 0.66 - 0.08, v + 0.16, 0.038)), 8);
    }
    // The brows: folds fan out from the eye, so that each roll ends in a row of curls.
    const d = tube(ax, v, n, longshouBrow);
    if (d < 0.12) { const p = ax - 0.62, q = v - 0.08, k = (atan2(q, p) + 1.1 * hypot(p, q)) * 1.35; add(d + 0.07 * (2 * abs(k - round(k))) ** 3, 2); } else add(d, 2);
    // Broad lion nose under its pompom.
    add(limb(x, v, n, 0, 0.3, 0.52, 0, 0.05, 0.62, 0.16, 0.22), 5);
    melt(egg(ax - 0.25, v + 0.03, n - 0.6, 0.2, 0.15, 0.18), 0.05, 5);
    carve(egg(ax - 0.24, v + 0.12, n - 0.78, 0.07, 0.045, 0.07), 0.02, 5);
    add(egg(x, v - 0.52, n - 0.56, 0.22, 0.2, 0.2), 6);
  }
  return dist();
}, { step: 0.7, defaults: { fang: '#f0e4c8', eye: '#f4f2ee' } });

// --- Goldenstar Keycap: Kitsune ------------------------------------------------------------------------
// A white fox with painted eyes and a crescent on its brow, ruffed in curls, with a rope collar, a bell and two paws.

const kitsuneCurls = [[0.95, 0.42, -0.02, 0.19], [0.98, 0.02, 0.0, 0.18], [0.94, -0.42, 0.06, 0.21], [0.2, 0.96, 0.06, 0.18], [0.46, 0.98, -0.04, 0.17]];
const kitsuneRope = [0, -0.72, 0.42, 0.11, 0.34, -0.66, 0.36, 0.11, 0.66, -0.46, 0.16, 0.1];
const kitsuneLash = [0.17, -0.1, 0.3, 0.05, 0.5, 0.17, 0.62, 0.4];

model('1237cdf7', 'Goldenstar Keycap', 'Kitsune', 'body hair ear eye iris liner mark nose tooth rope bell claw', { ear: 'hair', mark: 'ear', liner: 'nose', claw: 'nose', rope: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.28, 0.06, 0.24), 1);
  if (dist() < 0.06) swell(0.02 * sin((z + 0.5 * y) * 22 + 6 * noise(x * 2, y * 2, z * 2, 4)));
  if (n > -0.4) {
    // Swirled tufts all round the head.
    for (const [p, q, h, r] of kitsuneCurls) { const a = ax - p, b = v - q, d = ball(a, b, n - h, r); if (d < 0.1) add(d - 0.03 * sin(hypot(a, b) * 26 + 2 * atan2(b, a)), 1); else add(d, 1); }
  }
  if (n > -0.2) {
    // Ears.
    const e = max(poly(ax, v, [0.32, 0.56, 0.62, 1.14, 0.8, 1.08, 0.92, 0.5]), abs(n - 0.2) - 0.1);
    add(smax(e, abs(n - 0.2) - 0.1, 0.06) - 0.03, 0);
    if (n > 0.2) { const i = poly(ax, v, [0.44, 0.6, 0.65, 1.02, 0.74, 1.0, 0.82, 0.54]); carve(max(i, 0.24 - n), 0.02, 2); }
    // Head: broad brow, cheeks fraying into points, a muzzle that comes well forward.
    melt(egg(x, v - 0.36, n - 0.08, 0.66, 0.5, 0.4), 0.02, 0);
    melt(egg(ax - 0.36, v + 0.08, n - 0.1, 0.46, 0.4, 0.34), 0.1, 0);
    let c = 9;
    c = min(limb(ax, v, n, 0.6, 0.1, 0.24, 0.94, 0.2, 0.1, 0.13, 0.02), limb(ax, v, n, 0.6, -0.06, 0.24, 1.02, -0.08, 0.12, 0.14, 0.02), limb(ax, v, n, 0.5, -0.22, 0.24, 0.9, -0.36, 0.14, 0.15, 0.02));
    melt(c, 0.05, 0);
    if (dist() < 0.05 && material() === 0) swell(0.005 * sin(ax * 34 + v * 8 + 6 * noise(x * 3, v * 3, 1, 2)));
    // Rope, bell, paws.
    const rp = tube(ax, v, n, kitsuneRope);
    add(rp < 0.08 ? rp - 0.025 * sin((x * 1.0 + v * 0.7) * 26) : rp, 9);
    add(ball(x, v + 0.94, n - 0.34, 0.19), 10);
    if (n > 0.3) paint(max(abs(v + 0.94) - 0.022, hypot(x, v + 0.94) - 0.2), 7);
    add(egg(ax - 0.62, v + 0.84, n - 0.14, 0.33, 0.2, 0.28), 0);
    const w = every(ax - 0.6, 3, 0.15);
    add(egg(w, v + 0.86, n - 0.36, 0.05, 0.12, 0.09), 11);
  }
  if (n > 0.1) {
    melt(limb(x, v, n, 0, 0.06, 0.32, 0, -0.26, 0.6, 0.18, 0.18), 0.16, 0);
    melt(egg(ax - 0.13, v + 0.38, n - 0.54, 0.18, 0.13, 0.15), 0.05, 0);
    melt(egg(x, v + 0.52, n - 0.42, 0.18, 0.12, 0.14), 0.04, 0);
    add(limb(ax, v, n, 0.13, -0.44, 0.62, 0.13, -0.58, 0.6, 0.045, 0.015), 8);
    add(egg(x, v + 0.24, n - 0.75, 0.14, 0.1, 0.1), 7);
    // Painted eyes: narrow, tipped up, with one long stroke under and past them.
    const lx = min(line(ax, v, 0.16, -0.11, 0.36, -0.05, 0.03), line(ax, v, 0.36, -0.05, 0.58, 0.03, 0.03), line(ax, v, 0.22, 0.13, 0.44, 0.28, 0.04), line(ax, v, 0.44, 0.28, 0.67, 0.46, 0.035), line(ax, v, 0.16, -0.1, 0.22, 0.1, 0.04), line(ax, v, 0.58, 0.03, 0.62, 0.36, 0.03));
    const slit = poly(ax, v, [0.18, -0.08, 0.36, -0.03, 0.56, 0.05, 0.6, 0.27, 0.42, 0.25, 0.24, 0.12]);
    if (material() === 0) {
      paint(slit, 3);
      paint(max(disc(ax - 0.4, v - 0.11, 0.095, 0.14), slit), 4);
      paint(lx, 5);
      // Brow dots, stripes on the cheeks, crescent and pearl.
      paint(disc((ax - 0.34) * 0.9 + (v - 0.4) * 0.3, (v - 0.4) * 0.9 - (ax - 0.34) * 0.3, 0.12, 0.05), 6);
      paint(min(line(ax, v, 0.6, -0.04, 0.8, 0.02, 0.03), line(ax, v, 0.56, -0.18, 0.8, -0.2, 0.035)), 6);
      paint(min(max(disc(x, v - 0.62, 0.2), -disc(x, v - 0.71, 0.155)), disc(x, v - 0.74, 0.06), poly(ax, v, [0, 0.5, 0.07, 0.46, 0, 0.26])), 6);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f2efe9', tooth: '#f6f2e8' } });

// --- Goldenstar Keycap: Puffycorn ----------------------------------------------------------------------
// A puffy one in a lion dance hood: goggle eyes and a pig's snout on top, curly whiskers, a bristly
// moustache over a row of teeth, and under the fringe the wearer's own wide, downturned mouth.

const puffycornWhisker = [0.5, 0.36, 0.6, 0.06, 0.56, 0.24, 0.56, 0.065, 0.67, 0.2, 0.52, 0.065, 0.74, 0.32, 0.48, 0.065, 0.74, 0.5, 0.44, 0.06, 0.8, 0.62, 0.38, 0.06, 0.88, 0.58, 0.32, 0.055, 0.93, 0.5, 0.3, 0.05, 1.02, 0.56, 0.22, 0.045, 1.05, 0.68, 0.14, 0.03];
const puffycornTeeth = [[0.09, 0.09, 0.09], [0.27, 0.08, 0.09], [0.43, 0.06, 0.08]];
const puffycornFangs = [[-0.1, -0.6, 0.11], [0.1, -0.6, 0.11], [0.29, -0.64, 0.105], [-0.29, -0.64, 0.105], [0.46, -0.71, 0.08], [-0.46, -0.71, 0.08], [0.6, -0.77, 0.07], [-0.6, -0.77, 0.07], [0.72, -0.83, 0.06], [-0.72, -0.83, 0.06]];

model('d424c899', 'Goldenstar Keycap', 'Puffycorn', 'body face trim nose crest eye orb iris whisker stache tooth beard lip tongue hand', { trim: 'body', crest: 'nose', whisker: 'nose', orb: 'eye', hand: 'nose', tongue: 'lip', stache: 'body', beard: 'stache' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, s = sign(x);
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.24, 0.22, 0.24), 0);
  if (dist() < 0.06 && n < 0.1 && ax > 0.7) swell(0.02 * sin((y + z) * 20));
  if (n > -0.3) {
    // The wearer's face, framed by the edge of the hood.
    melt(egg(x, v + 0.36, n + 0.02, 0.9, 0.72, 0.42), 0.02, 1);
    add(tube(ax, v, n, [0.88, 0.2, 0.26, 0.08, 0.95, -0.2, 0.2, 0.08, 0.92, -0.6, 0.16, 0.07]), 2);
    if (n > 0.1) {
      add(egg(ax - 0.67, v + 0.24, n - 0.32, 0.17, 0.23, 0.1), 5);
      paint(max(disc(ax - 0.67, v + 0.25, 0.125, 0.18), 0.32 - n), 7);
      paint(max(min(disc(x - s * 0.67 + 0.04, v + 0.16, 0.05), disc(x - s * 0.67 - 0.05, v + 0.33, 0.03)), 0.32 - n), 5);
    }
    // Hood: a heavy roll over the top with everything else set on it.
    melt(egg(x, v - 0.64, n - 0.16, 0.92, 0.36, 0.36), 0.03, 0);
    for (const [a, b, r] of [[0, 1.0, 0.13], [0.2, 1.04, 0.13], [0.38, 0.98, 0.12], [0.44, 0.82, 0.1]]) add(ball(ax - a, v - b, n - 0.26, r), 4);
  }
  if (n > 0.1) {
    add(ball(ax - 0.2, v - 0.86, n - 0.46, 0.19), 5);
    paint(max(hypot(x - s * 0.2, v - 0.85) - 0.1, 0.5 - n), 6);
    // Snout.
    add(egg(x, v - 0.61, n - 0.57, 0.34, 0.21, 0.22), 3);
    melt(egg(ax - 0.19, v - 0.56, n - 0.6, 0.18, 0.15, 0.17), 0.04, 3);
    carve(egg(ax - 0.14, v - 0.56, n - 0.8, 0.055, 0.065, 0.08), 0.02, 3);
    // Moustache, teeth, fringe.
    const m = tube(ax, v, n, [0, 0.36, 0.62, 0.13, 0.3, 0.33, 0.58, 0.12, 0.54, 0.2, 0.48, 0.07]);
    add(m < 0.08 ? m - 0.018 * sin(atan2(x, v - 0.9) * 60) : m, 9);
    for (const [a, b, r] of puffycornTeeth) add(egg(ax - a, v - b, n - 0.5, r, 0.1, 0.1), 10);
    const b = tube(ax, v, n, [0, 0.0, 0.42, 0.17, 0.34, 0.0, 0.4, 0.15, 0.6, 0.02, 0.32, 0.08]);
    add(b < 0.1 ? b - 0.03 * sin(atan2(x, v - 0.7) * 40) - 0.03 * sin(x * 11 + 1) : b, 11);
    add(tube(ax, v, n, puffycornWhisker), 8);
    // The big mouth, corners down.
    add(tube(ax, v, n, [0, -0.49, 0.42, 0.08, 0.4, -0.55, 0.38, 0.08, 0.8, -0.8, 0.22, 0.07]), 12);
    for (const [a, b, r] of puffycornFangs) add(egg(x - a, v - b, n - 0.48 + 0.3 * a * a, r, r * 1.1, 0.12), 10);
    const t = egg(x, v + 0.96, n - 0.32, 0.5, 0.2, 0.22);
    add(t < 0.08 ? t - 0.025 * abs(sin(atan2(x, v + 0.5) * 8)) : t, 13);
    add(tube(ax, v, n, [0, -0.8, 0.5, 0.08, 0.4, -0.85, 0.44, 0.08, 0.82, -0.89, 0.22, 0.07]), 12);
  }
  if (v < -0.4 && n > -0.3) {
    add(ball(ax - 0.96, v + 0.8, n - 0.22, 0.17), 14);
    for (let i = -1; i < 2; i++) add(egg(ax - 0.96 - i * 0.1, v + 0.7 + 0.03 * i * i, n - 0.34, 0.06, 0.1, 0.08), 14);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ee', tooth: '#f6f2ea' } });

// --- Goldenstar Keycap: Dynacorn -----------------------------------------------------------------------
// A cow in a lion dance hood: a fin of a horn with its mane, hooded almond eyes, a braided brim with teeth
// and a fringe under it, then the wide stitched muzzle.

const dynacornBrim = [0, 0.6, 0.54, 0.065, 0.4, 0.53, 0.52, 0.065, 0.7, 0.36, 0.42, 0.065, 0.94, 0.34, 0.22, 0.055];
const dynacornTooth = [0.07, 0.21, 0.35, 0.48];
const dynacornMane = [[0.2, 0.72, 0.46, 0.18], [0.18, 0.9, 0.48, 0.16], [0.14, 1.06, 0.5, 0.13], [0.08, 1.2, 0.5, 0.09], [-0.14, 0.76, 0.42, 0.15], [-0.1, 0.96, 0.44, 0.13], [-0.05, 1.12, 0.46, 0.1]];

model('2c637e3f', 'Goldenstar Keycap', 'Dynacorn', 'body horn mane trim edge ring orb pupil tooth fringe face eye iris muzzle hoof strap bell', { edge: 'trim', ring: 'trim', strap: 'trim', mane: 'horn', bell: 'horn', fringe: 'mane' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, s = sign(x);
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.2, 0.2, 0.24), 10);
  if (dist() < 0.06 && n < 0.1 && y > -0.4) { paint(-0.4 - y, 9); swell(0.022 * sin((y - z * 0.5) * 20 + 5 * noise(x * 2, y * 2, z * 2, 5))); }
  if (n > -0.4) {
    melt(egg(x, v + 0.2, n + 0.04, 0.88, 0.7, 0.42), 0.04, 10);
    // Hood with a net of seams.
    const h = egg(x, v - 0.62, n - 0.1, 0.88, 0.46, 0.42);
    add(h, 0);
    if (h < 0.05 && n > 0) { const a = abs(sin(x * 13)), b = abs(sin((v + 0.3 * x * x) * 13)); if (min(a, b) < 0.2) swell(-0.02); }
    // Straps like tusks from the brim down the sides.
    add(tube(ax, v, n, [0.84, 0.56, 0.26, 0.09, 1.0, 0.36, 0.14, 0.1, 1.02, 0.1, 0.08, 0.08, 0.98, -0.06, 0.1, 0.045]), 15);
    // Hooves.
    const p = ax - 0.86, q = v + 0.86;
    add(ball(p, q, n - 0.2, 0.2), 14);
    if (hypot(p, q) < 0.3 && n > 0.2) sink(min(line(p, q, -0.1, -0.1, 0.1, 0.1, 0.016), line(p, q, -0.1, 0.1, 0.1, -0.1, 0.016)), 0.03, 14, 0.015);
    add(egg(x, v + 1.0, n - 0.22, 0.12, 0.12, 0.12), 16);
  }
  if (n > 0) {
    // Muzzle: one smooth pillow across the whole key.
    add(egg(x, v + 0.62, n - 0.16, 0.8, 0.44, 0.44), 13);
    if (v < 0.2) {
      sink(min(line(x, v, 0, -1.0, 0, 0.1, 0.016), line(ax, v, 0, -0.5, 0.07, -0.5, 0.016), line(ax, v, 0, -0.7, 0.07, -0.7, 0.016), line(x, v, -0.5, -0.76, -0.34, -0.84, 0.02)), 0.03, material(), 0.015);
      carve(ball(ax - 0.3, v + 0.47, n - 0.6, 0.085), 0.03, 13);
    }
    add(egg(ax - 0.72, v + 0.11, n - 0.34, 0.18, 0.23, 0.13), 11);
    if (n > 0.34) { paint(disc(ax - 0.72, v + 0.12, 0.13, 0.175), 12); paint(min(disc(x - s * 0.72 + 0.04, v + 0.03, 0.055), disc(x - s * 0.72 - 0.05, v + 0.2, 0.03)), 11); }
    // Fringe, teeth, brim.
    const f = tube(ax, v, n, [0, 0.24, 0.44, 0.18, 0.28, 0.21, 0.42, 0.17, 0.5, 0.15, 0.36, 0.11]);
    add(f < 0.1 ? f - 0.022 * sin(atan2(x, v - 1.1) * 50 + 2 * sin(v * 9)) - 0.035 * sin(x * 13 + 1) * smooth(0.25, 0, v) : f, 9);
    for (const a of dynacornTooth) add(egg(ax - a, v - 0.46 + 0.42 * a * a, n - 0.54 + 0.2 * a * a, 0.078, 0.095, 0.09), 8);
    add(tube(ax, v, n, dynacornBrim), 3);
    add(tube(ax, v - 0.1, n, dynacornBrim), 4);
    // Eyes at the corners of the hood.
    const u = ax - 0.58, w = v - 0.82, a = u * 0.9 + w * 0.42, b = w * 0.9 - u * 0.42;
    add(egg(a, b, n - 0.42, 0.29, 0.19, 0.13), 5);
    add(egg(a + 0.03, b + 0.01, n - 0.49, 0.18, 0.13, 0.12), 6);
    paint(max(disc(a + 0.04, b + 0.01, 0.08), 0.5 - n), 7);
    add(max(egg(a, b, n - 0.4, 0.31, 0.2, 0.15), 0.1 + 0.08 * a - b), 0);
    // Horn: a thin blade in front, ruffled mane behind.
    add(tube(x, v, n, [0, 0.58, 0.6, 0.08, 0, 0.86, 0.66, 0.065, 0, 1.28, 0.62, 0.02]), 1);
  }
  if (v > 0.4) {
    // Four fat scallops of mane, smaller towards the tip, leaning over to one side.
    for (const [a, b, c, r] of dynacornMane) { const p = x - a, q = v - b, d = ball(p, q, n - c, r); add(d < 0.08 ? d - 0.02 * sin(hypot(p + r, q) * 40) : d, 2); }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ee', orb: '#f0ece2', pupil: '#17151a', tooth: '#f6f2ea' } });

// --- Goldenstar Keycap: Mictlan Rebirth: The Revenants -------------------------------------------------
// Yollo: a plain key painted as a skull whose jaw hangs open on a fat, stepped tongue in four colors,
// with ringed eyes on the top and crossed-out ones on the front.

const yolloFrame = (p, q, r) => disc(p, q, r) - 0.022 * cos(atan2(q, p) * 10);

model('72e06780', 'Goldenstar Keycap', 'Mictlan Rebirth - The Revenants', 'body one two three four frame eye socket cross nose dot bead rib band', { two: 'one', three: 'two', four: 'three', bead: 'dot', rib: 'nose' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.6, 0.06, 0, 1.26), 0);
  // Tongue: flush with the top at its left end, stepping out and down over the front towards the right.
  const s = clamp((x + 0.46) / 1.1), k = clamp(floor(s * 4), 0, 3), gap = abs(s * 4 - round(s * 4)) < 0.05 && s > 0.1 && s < 0.9 ? 0.03 : 0;
  const d = smax(smax(max(abs(x - 0.09) - 0.55, -0.82 - 0.2 * s - y + gap), 1.0 - 0.5 * s - z, 0.06), max(z * 0.86 - y * 0.5 - 1.36 - 0.1 * s + gap, y + 0.29), 0.06);
  add(d, 1 + k);
  if (dist() < 0.08) {
    if (z > 1.1 && y > -0.3) {
      // Two flower-ringed eyes, a big one and a small one, over a heart of a nose and a row of dots.
      const L = x < 0.1, p = L ? x + 0.25 : x - 0.31, q = L ? y - 0.32 : y - 0.26, r = L ? 0.27 : 0.19, f = yolloFrame(p, q, r);
      raise(f, 0.03, 5);
      if (f < 0) sink(disc(p, q, r * 0.76), 0.03, 6);
      raise(min(disc(abs(x - 0.03) - 0.045, y + 0.06, 0.055), poly(x - 0.03, y, [-0.09, -0.08, 0.09, -0.08, 0, -0.17])), 0.02, 9);
      raise(min(disc(x + 0.52, y - 0.0, 0.058), disc(x + 0.37, y + 0.05, 0.058), disc(x + 0.2, y + 0.09, 0.055), disc(x - 0.23, y + 0.09, 0.055), disc(x - 0.4, y + 0.06, 0.055)), 0.015, 10);
    } else if (y < 0 && abs(y) > abs(x)) {
      // The same again on the front, crossed out.
      const L = x < -0.02, p = L ? x + 0.44 : x - 0.3, q = L ? z - 0.38 : z - 0.2, r = L ? 0.27 : 0.18, f = yolloFrame(p, q, r);
      if (material() === 0) {
        raise(f, 0.03, 5);
        if (f < 0) { sink(disc(p, q, r * 0.78), 0.03, 7); paint(max(min(abs(p + q), abs(p - q)) - r * 0.17, hypot(p, q) - r * 0.68), 8); }
        raise(min(disc(abs(x + 0.02) - 0.045, z - 0.48, 0.055), poly(x + 0.02, z, [-0.09, 0.46, 0.09, 0.46, 0, 0.35])), 0.02, 9);
        raise(min(poly(abs(x + 0.02), z, [0, 0.3, 0.05, 0.16, 0.16, 0.08, 0, 0.12]), disc(x + 0.82, z - 0.42, 0.05), disc(x + 0.82, z - 0.24, 0.05), disc(x - 0.64, z - 0.34, 0.045), disc(x - 0.68, z - 0.2, 0.045), disc(x - 0.6, z - 0.08, 0.045)), 0.02, 11);
      }
    } else if (abs(x) > 0.5) {
      // Ribs round the sides.
      const w = y + 0.1;
      raise(max(abs(z - 0.92 + 0.5 * w * w - 0.2 * w) - 0.1, abs(w) - 0.42), 0.02, 12);
      raise(max(abs(z - 0.52 + 0.4 * w * w - 0.2 * w) - 0.1, abs(w) - 0.58), 0.02, 13);
    }
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#f2eee4', socket: '#1b191d', cross: '#f2eee4', dot: '#1b191d' } });

// --- Goldenstar Keycap: Elle ---------------------------------------------------------------------------
// A baby elephant, round as a cushion, under a carved crown with a stone in its peak. Big dark eyes at the
// sides, a trunk as wide as the face, stubby tusks and little hands with painted nails.

const elleRim = [0, 0.7, 0.46, 0.12, 0.36, 0.66, 0.42, 0.12, 0.72, 0.53, 0.28, 0.12, 0.98, 0.36, 0.02, 0.1];

model('887da70', 'Goldenstar Keycap', 'Elle', 'body crown rim gem cloth trunk brow eye iris tusk nail', { crown: 'rim', cloth: 'body', trunk: 'body', tusk: 'body', brow: 'rim', nail: 'rim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, s = sign(x);
  begin();
  add(wedge(x, y, z, 0.86, 0.36, 1.24, 0.18, 0.3), 4);
  if (n > -0.4) {
    // One round head, belly and all.
    add(egg(x, v + 0.16, n + 0.04, 0.92, 0.86, 0.5), 0);
    // Ears folded back, hands and feet at the edges.
    melt(egg(ax - 0.92, v - 0.12, n - 0.02, 0.16, 0.26, 0.2), 0.05, 0);
    add(ball(ax - 0.98, v + 0.32, n - 0.14, 0.15), 0);
    add(egg(ax - 0.74, v + 0.88, n - 0.24, 0.24, 0.17, 0.2), 0);
    for (let i = -1; i < 2; i++) { add(ball(ax - 1.02 - 0.05 * abs(i) * -1, v + 0.32 - i * 0.1, n - 0.27, 0.055), 10); add(ball(ax - 0.76 - i * 0.12, v + 0.92 + 0.02 * i * i, n - 0.43, 0.06), 10); }
  }
  if (n > 0) {
    // Trunk: a broad fold straight across, rolling over into the chin.
    melt(egg(x, v + 0.58, n - 0.2, 0.74, 0.46, 0.44), 0.03, 5);
    if (v > -0.2 && v < 0.6) sink(min(line(x, v, 0, 0.0, 0, 0.5, 0.014), line(ax, v, 0, 0.12, 0.05, 0.12, 0.014)), 0.025, 0, 0.015);
    add(limb(ax, v, n, 0.42, -0.72, 0.5, 0.46, -0.82, 0.66, 0.1, 0.05), 9);
    add(egg(ax - 0.67, v - 0.02, n - 0.26, 0.2, 0.26, 0.16), 7);
    if (n > 0.28) { paint(disc(ax - 0.67, v + 0.07, 0.12, 0.13), 8); paint(disc(ax - 0.67, v + 0.03, 0.07, 0.1), 7); }
    if (hypot(x - s * 0.67 + 0.05, v - 0.13) < 0.066 && n > 0.3) paint(-1, 9);
    add(box(ax - 0.5, v - 0.35 + 0.14 * (ax - 0.5), n - 0.42, 0.15, 0.055, 0.07, 0.03), 6);
    // The crease where the trunk begins.
    if (ax < 0.72) sink(abs(v + 0.13 + 0.3 * x * x) - 0.014, 0.03, material(), 0.015);
  }
  if (v > 0.2 && n > -0.6) {
    // Crown: tall leaves that rise to a point over the stone, on a rolled band.
    const top = 1.12 - 0.36 * ax - 0.16 * ax * ax, c = smax(egg(x, v - 0.46, n + 0.02, 0.98, 0.94, 0.52), max((v - top) * 0.9, 0.46 - 0.2 * ax - v), 0.05);
    if (c < 0.08) add(c - 0.024 * sin((ax * 0.75 - v * 0.66 + 0.1 * sin(v * 6)) * 15) * smooth(0.24, 0.4, ax), 1); else add(c, 1);
    add(tube(ax, v, n, elleRim), 2);
    if (n > 0.1) {
      // The peak: a pointed boss with the stone set in a ring.
      add(smax(poly(ax, v, [0, 1.27, 0.17, 1.1, 0.32, 0.94, 0.24, 0.74, 0, 0.68]) - 0.02, abs(n - 0.34) - 0.16, 0.06), 1);
      add(hypot(hypot(x, v - 0.93) - 0.155, n - 0.5) - 0.045, 2);
      add(egg(x, v - 0.93, n - 0.49, 0.115, 0.125, 0.1), 3);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a20', iris: '#6a4030', tusk: '#f2eee8' } });

// --- Goldenstar Keycap: Rey ----------------------------------------------------------------------------
// A gentleman of a skull: a braided moustache from cheek to cheek, a twisted headband with roses and leaves
// over it, and a jaw held open between two straps.

const reyBand = [0, 0.74, 0.48, 0.14, 0.4, 0.71, 0.44, 0.14, 0.76, 0.6, 0.28, 0.13, 0.98, 0.46, 0.04, 0.11];
const reyTache = [0, -0.16, 0.66, 0.1, 0.2, -0.24, 0.64, 0.16, 0.48, -0.34, 0.54, 0.16, 0.76, -0.32, 0.4, 0.12, 0.94, -0.14, 0.26, 0.07, 0.92, 0.0, 0.24, 0.035];
const reyBlooms = [[0.52, 0.95, 0.22, 0.24, 5], [-0.1, 1.04, 0.16, 0.22, 5], [-0.6, 0.92, 0.12, 0.2, 5], [0.88, 0.78, 0.02, 0.17, 6], [-0.88, 0.74, 0.0, 0.17, 6], [0.2, 0.96, 0.3, 0.12, 6], [-0.36, 0.98, 0.26, 0.12, 6]];

// A rose in relief: a flat ball wound with one spiral lip.
const reyRose = (p, q, n, r) => { const d = egg(p, q, n, r, r, r * 0.8); return d < 0.08 ? d - r * 0.13 * sin((hypot(p, q) / r) * 11 - atan2(q, p)) : d; };
// Leaves: a row of small points.
const reyLeaf = (p, q, n, r) => { const d = egg(p, q, n, r, r, r * 0.7); return d < 0.08 ? d - r * 0.2 * cos(atan2(q, p) * 5) : d; };

model('40fbc759', 'Goldenstar Keycap', 'Rey', 'body skull rope tache rose bud leaf socket orb tooth jaw strap boot trim', { rose: 'body', bud: 'rose', leaf: 'body', tache: 'rope', jaw: 'skull', strap: 'body', boot: 'rose', trim: 'skull', orb: 'socket' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.26, 1.24, 0.16, 0.22), 0);
  // A zigzag hem on the jacket.
  if (y > -0.86 && ax > 0.5 && dist() < 0.05) paint(abs(z - 0.24 - 0.62 * abs((y * 1.7 + 9.2) % 1 - 0.5)) - 0.06, 13);
  if (n > -0.4) {
    // Skull: a wide brow narrowing to the cheekbones, flat across the face.
    add(smax(rect(x, v - 0.22, 0.84 - 0.1 * smooth(0, -0.4, v), 0.6, 0.24), abs(n - 0.06) - 0.36, 0.2), 1);
    // Foliage down the sides, roses along the top.
    for (const [a, b, c, r] of [[0.96, 0.5, -0.08, 0.17], [0.98, 0.22, -0.06, 0.16], [0.95, 0.0, -0.02, 0.13]]) add(reyLeaf(ax - a, v - b, n - c, r), 6);
    for (const [a, b, c, r, m] of reyBlooms) add(m === 5 ? reyRose(x - a, v - b, n - c, r) : reyLeaf(x - a, v - b, n - c, r), m === 5 && a < 0 ? 5 : m === 5 ? 4 : 6);
    const b = tube(ax, v, n, reyBand);
    add(b < 0.1 ? b - 0.032 * sin((x * 0.8 + v * 0.9 - n * 0.4) * 19) : b, 2);
  }
  if (n > 0) {
    // Jaw: teeth over a dark gap and a chin plate, straps on both sides.
    add(smax(rect(x, v + 0.78, 0.42, 0.3, 0.1), abs(n - 0.1) - 0.24, 0.08), 10);
    carve(max(rect(x, v + 0.76, 0.36, 0.055, 0.02), 0.2 - n), 0.02, 7);
    add(egg(x, v + 0.44, n - 0.24, 0.48, 0.18, 0.2), 1);
    const w = every(x, 5, 0.15);
    add(egg(w, v + 0.61, n - 0.4, 0.082, 0.115, 0.09), 9);
    add(limb(ax, v, n, 0.52, -0.42, 0.34, 0.5, -1.0, 0.3, 0.11, 0.12), 11);
    add(egg(ax - 0.52, v + 1.02, n - 0.3, 0.17, 0.1, 0.17), 12);
    // Deep sockets under a sloped brow, with a sharp nose between.
    melt(tube(ax, v, n, [0.1, 0.36, 0.44, 0.09, 0.4, 0.48, 0.42, 0.09, 0.74, 0.36, 0.3, 0.09]), 0.08, 1);
    melt(tube(ax, v, n, [0.3, -0.06, 0.42, 0.08, 0.56, -0.04, 0.38, 0.09, 0.76, 0.14, 0.28, 0.08]), 0.08, 1);
    carve(egg(ax - 0.42, v - 0.18, n - 0.46, 0.28, 0.23, 0.24), 0.05, 7);
    add(egg(ax - 0.42, v - 0.18, n - 0.16, 0.22, 0.19, 0.2), 8);
    melt(limb(x, v, n, 0, 0.38, 0.44, 0, 0.06, 0.62, 0.07, 0.1), 0.06, 1);
    const t = tube(ax, v, n, reyTache);
    add(t < 0.08 ? t - 0.03 * abs(sin((ax * 1.0) * 17 + 14 * abs(v + 0.26 + 0.22 * ax))) : t, 3);
  }
  return dist();
}, { step: 0.65, defaults: { socket: '#1d1a1e', tooth: '#f4f0e6' } });

// --- Goldenstar Keycap: Reina --------------------------------------------------------------------------
// A lady with a sugar skull's painted eyes, heavy lids and full lips, hair parted under a band, a flower
// over one ear and a collar of roses.

const reinaCollar = [[-0.78, -0.54, 0.16, 0.2], [-0.52, -0.84, 0.24, 0.2], [-0.14, -0.96, 0.3, 0.19], [0.26, -0.92, 0.3, 0.2], [0.62, -0.74, 0.24, 0.22], [0.82, -0.42, 0.12, 0.18]];
const reinaLock = [0, 0.88, 0.32, 0.1, 0.38, 0.77, 0.38, 0.14, 0.7, 0.5, 0.28, 0.14, 0.85, 0.1, 0.18, 0.13, 0.86, -0.2, 0.16, 0.11];
// Five round petals, each folded over at the edge.
const reinaPetal = (p, q, n, r) => {
  const h = hypot(p, q);
  if (h > r * 1.4) return h - r * 1.1;
  const k = (2 * PI) / 5; let a = atan2(q, p) + 0.3; a -= k * round(a / k);
  const u = h * cos(a) - r * 0.58, w = h * sin(a);
  return egg(u, w, n + 0.1 * u, r * 0.5, r * 0.46, r * 0.4) + 0.05 * r * sin((hypot(u, w) / r) * 18);
};

model('f24d579d', 'Goldenstar Keycap', 'Reina', 'body face band flower heart rose bloom leaf ring lid eye iris lip', { band: 'body', heart: 'flower', rose: 'flower', bloom: 'rose', ring: 'flower', lid: 'ring', lip: 'ring' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.26, 0.06, 0.24), 0);
  if (dist() < 0.06) swell(0.018 * sin((y * 0.9 - z * 0.3) * 24 + 4 * noise(x * 2, y * 2, z * 2, 6)));
  if (n > -0.3) {
    // Heart-shaped face.
    add(egg(x, v - 0.06, n - 0.02, 0.8 - 0.14 * smooth(0, -0.7, v), 0.86, 0.42), 1);
    // Hair swept off the parting to both sides, ending in a curl.
    const h = tube(ax, v, n, reinaLock);
    add(h < 0.1 ? h - 0.024 * sin((ax * 0.75 + v * 0.55) * 40) : h, 0);
    add(coil(ax - 0.9, v + 0.24, n - 0.14, 0.18, 1.4, 0.075, 0.2), 0);
    add(tube(ax, v, n, [0, 1.02, 0.2, 0.11, 0.42, 0.94, 0.18, 0.11, 0.78, 0.68, 0.06, 0.1, 0.96, 0.4, -0.1, 0.08]), 2);
    // Flower over one ear, a rose and its leaves over the other.
    if (x < -0.3) { add(reinaPetal(x + 0.8, v - 0.6, n - 0.32, 0.29), 3); add(ball(x + 0.8, v - 0.6, n - 0.5, 0.1), 4); add(reyLeaf(x + 0.56, v - 0.9, n - 0.24, 0.11), 7); }
    if (x > 0.2) { add(reyRose(x - 0.64, v - 0.9, n - 0.22, 0.21), 3); add(reyLeaf(x - 0.9, v - 0.66, n - 0.14, 0.13), 7); }
    let k = 0;
    for (const [a, b, c, r] of reinaCollar) add(reyRose(x - a, v - b, n - c, r), k++ % 2 ? 6 : 5);
    add(reyLeaf(ax - 0.84, v + 0.8, n - 0.14, 0.18), 7);
  }
  if (n > 0.1 && ax < 0.75) {
    // Scalloped rings round the eyes.
    const a = ax - 0.36, b = v - 0.18, r = disc(a, b, 0.29, 0.33) - 0.024 * cos(atan2(b, a) * 12);
    if (material() === 1) { raise(r, 0.02, 8); if (r < -0.06) carve(egg(a, b, n - 0.52, 0.19, 0.18, 0.12), 0.04, 8); }
    add(egg(a, b + 0.03, n - 0.35, 0.2, 0.17, 0.12), 10);
    if (material() === 10) paint(disc(a, b + 0.05, 0.105, 0.12), 11);
    const l = max(egg(a, b + 0.01, n - 0.36, 0.23, 0.21, 0.15), 0.07 + 0.14 * a - b);
    add(l, 9);
    melt(limb(x, v, n, 0, 0.16, 0.4, 0, -0.06, 0.52, 0.045, 0.075), 0.08, 1);
    melt(egg(ax - 0.06, v + 0.1, n - 0.47, 0.055, 0.045, 0.05), 0.03, 1);
    // Lips.
    add(tube(ax, v, n, [0, -0.32, 0.47, 0.045, 0.07, -0.29, 0.47, 0.055, 0.19, -0.37, 0.4, 0.025]), 12);
    add(egg(x, v + 0.42, n - 0.44, 0.13, 0.065, 0.07), 12);
    melt(egg(x, v + 0.62, n - 0.32, 0.16, 0.12, 0.12), 0.08, 1);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f1ec' } });

// --- Goldenstar Keycap: Guerrera -----------------------------------------------------------------------
// A round little skeleton under a hat brim heaped with roses: sleepy eyes, one of them ringed with petals,
// a row of teeth over bare ribs, and an embroidered jacket with a skull pinned to it.

const guerreraBrim = [0, 0.6, 0.5, 0.12, 0.4, 0.56, 0.46, 0.12, 0.76, 0.42, 0.3, 0.12, 0.98, 0.28, 0.06, 0.1];
const guerreraBlooms = [[-0.56, 0.84, 0.22, 0.27, 3], [-0.13, 0.91, 0.3, 0.21, 4], [0.22, 0.92, 0.28, 0.19, 5], [0.6, 0.84, 0.2, 0.27, 4], [-0.92, 0.6, 0.0, 0.18, 6], [0.94, 0.58, 0.0, 0.17, 6], [0.36, 1.08, 0.12, 0.13, 6], [-0.34, 1.08, 0.12, 0.13, 6], [0.98, 0.26, -0.06, 0.18, 3], [-0.98, 0.24, -0.08, 0.17, 4]];

model('5d46a684', 'Goldenstar Keycap', 'Guerrera', 'body skull brim rose bloom bud leaf ring lid eye iris tooth hole trim charm', { bloom: 'rose', bud: 'bloom', leaf: 'body', brim: 'body', ring: 'rose', lid: 'ring', trim: 'skull', charm: 'bud', tooth: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.34, 1.2, 0.14, 0.26), 0);
  if (n > -0.4) {
    // Jacket fronts open over the ribs.
    add(egg(x, v + 0.62, n - 0.02, 0.96, 0.52, 0.36), 0);
    if (v < -0.3 && n > 0) {
      const z1 = abs(ax - 0.68 - 0.1 * abs(((v * 2.6 + 9) % 1) - 0.5) * 4) - 0.03;
      if (material() === 0) paint(z1, 13);
      const c = max(rect(x, v + 0.82, 0.46, 0.4, 0.2), 0.0 - n);
      carve(max(c, 0.22 - n), 0.03, 12);
      const r = 0.12 * x * x;
      for (const q of [-0.68, -0.83, -0.98]) add(tube(ax, v + r * 3, n, [0, q, 0.36, 0.055, 0.44, q, 0.24, 0.05]), 1);
      add(limb(x, v, n, 0, -0.6, 0.34, 0, -1.02, 0.34, 0.09), 1);
    }
    // Skull, wide at the cheekbones.
    melt(egg(x, v - 0.16, n - 0.04, 0.88, 0.62, 0.48), 0.01, 1);
    melt(egg(ax - 0.62, v + 0.18, n - 0.2, 0.22, 0.17, 0.2), 0.08, 1);
    // Roses and leaves, then the brim they sit behind.
    for (const [a, b, c, r, m] of guerreraBlooms) { const X = x - a, V = v - b; add(m === 6 ? reyLeaf(X, V, n - c, r) : reyRose(X, V, n - c, r), m); }
    const b = tube(ax, v, n, guerreraBrim);
    add(b < 0.06 ? b - 0.012 * sin((v + 0.25 * x * x) * 60) : b, 2);
  }
  if (n > 0.1) {
    melt(egg(x, v + 0.3, n - 0.34, 0.42, 0.18, 0.2), 0.05, 1);
    const w = every(x, 5, 0.15);
    add(egg(w, v + 0.47 + 0.12 * x * x, n - 0.46, 0.082, 0.1, 0.09), 11);
    // Eyes half shut; petals round the one on the left.
    const a = ax - 0.34, b = v - 0.1;
    if (x < 0 && material() === 1) raise(disc(a, b, 0.31, 0.31) - 0.024 * cos(atan2(b, a) * 11), 0.025, 7);
    carve(egg(a, b, n - 0.58, 0.22, 0.21, 0.16), 0.03, x < 0 ? 7 : 8);
    add(ball(a, b, n - 0.35, 0.215), 9);
    if (material() === 9 && n > 0.4) paint(disc(a, b + 0.05, 0.105, 0.105), 10);
    add(max(ball(a, b, n - 0.35, 0.24), 0.03 - b), 8);
    if (n > 0.3) carve(egg(ax - 0.05, v + 0.16, n - 0.52, 0.05, 0.075, 0.1), 0.02, 12);
    // The pin on the jacket.
    if (x > 0.4 && v < -0.2) {
      add(min(egg(x - 0.72, v + 0.52, n - 0.42, 0.13, 0.12, 0.1), box(x - 0.72, v + 0.66, n - 0.42, 0.075, 0.07, 0.07, 0.03)), 14);
      paint(max(min(disc(abs(x - 0.72) - 0.05, v + 0.53, 0.035, 0.04), rect(abs(x - 0.72) - 0.03, v + 0.67, 0.012, 0.05)), 0.4 - n), 12);
    }
  }
  return dist();
}, { step: 0.65, defaults: { hole: '#1d1a1e', eye: '#f4f1ec' } });

// --- Goldenstar Keycap: Lahan --------------------------------------------------------------------------
// A mahakala mask: three small skulls on its brow, a third eye, bushy brows drawn down hard, round cheeks
// and a fanged mouth in a beard of hooked strands.

const lahanBrows = [[0.22, 0.24, 0.58, 0.3, 0.38, 0.58, 0.1], [0.36, 0.28, 0.56, 0.48, 0.5, 0.52, 0.12], [0.54, 0.36, 0.5, 0.68, 0.62, 0.42, 0.125], [0.72, 0.46, 0.4, 0.88, 0.74, 0.28, 0.12], [0.88, 0.52, 0.28, 1.0, 0.72, 0.16, 0.09]];
const lahanStrands = [[0.98, 0.14, 0.06, 0.99, -0.2, 0.22, 0.78, -0.52, 0.36, 0.52, -0.62, 0.4], [1.02, -0.1, 0.04, 0.98, -0.44, 0.2, 0.74, -0.74, 0.36, 0.44, -0.8, 0.42], [1.0, -0.4, 0.06, 0.9, -0.68, 0.22, 0.6, -0.92, 0.36, 0.26, -0.98, 0.42]];

model('b41a8240', 'Goldenstar Keycap', 'Lahan', 'body brow eye third bone band beard lip tooth ribbon pearl mouth', { third: 'eye', band: 'brow', beard: 'brow', lip: 'bone', ribbon: 'eye', pearl: 'third', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.32, 0.18, 0.16), 0);
  if (n > -0.3) {
    // Headband wound with strands, a carved ridge under it.
    const b = tube(ax, v, n, [0, 0.82, 0.3, 0.13, 0.5, 0.86, 0.24, 0.13, 0.92, 0.84, 0.08, 0.12]);
    add(b < 0.08 ? b - 0.025 * sin(ax * 16 + 5 * sin(v * 12)) : b, 5);
    // Skulls.
    const m = ax < 0.42, p = m ? ax : ax - 0.8, q = m ? v - 1.0 : v - 1.0, r = m ? 0.23 : 0.19, h = n - (m ? 0.42 : 0.24);
    add(min(egg(p, q, h, r, r * 0.95, r * 0.9), egg(p, q + r * 0.95, h - 0.02, r * 0.56, r * 0.5, r * 0.6)), 4);
    if (h > 0) { carve(egg(abs(p) - r * 0.42, q + r * 0.2, h - r * 0.86, r * 0.27, r * 0.3, r * 0.4), 0.015, 11); }
  }
  if (n > 0) {
    melt(tube(ax, v, n, [0, 0.66, 0.42, 0.07, 0.3, 0.7, 0.36, 0.06, 0.74, 0.8, 0.2, 0.05]), 0.06, 0);
    // Cheeks, chin, and a broad nose with flared wings.
    melt(egg(ax - 0.52, v + 0.22, n - 0.3, 0.28, 0.24, 0.24), 0.05, 0);
    carve(egg(ax - 0.46, v - 0.04, n - 0.5, 0.26, 0.14, 0.14), 0.06, 0);
    melt(egg(x, v + 0.9, n - 0.26, 0.46, 0.2, 0.22), 0.06, 0);
    melt(limb(x, v, n, 0, 0.26, 0.44, 0, -0.1, 0.62, 0.12, 0.17), 0.07, 0);
    melt(egg(x, v + 0.18, n - 0.68, 0.18, 0.15, 0.15), 0.04, 0);
    melt(egg(ax - 0.2, v + 0.21, n - 0.54, 0.12, 0.11, 0.13), 0.03, 0);
    // Almond eyes, tipped down towards the nose.
    const a = (ax - 0.5) * 0.97 + (v - 0.03) * 0.22, b = (v - 0.03) * 0.97 - (ax - 0.5) * 0.22;
    add(egg(a, b, n - 0.4, 0.24, 0.135, 0.12), 2);
    // Third eye, upright in a raised rim.
    add(hypot(disc(x, v - 0.46, 0.15, 0.2), n - 0.46) - 0.055, 0);
    add(egg(x, v - 0.46, n - 0.44, 0.13, 0.18, 0.12), 3);
    // Brows: bushy tufts, each swept up over the next, thick at the temples.
    let d = 9;
    for (const [e, f, g, h, i, j, r] of lahanBrows) d = min(d, limb(ax, v, n, e, f, g, h, i, j, r, r * 0.8));
    add(d < 0.08 ? d - 0.018 * sin((ax * 0.85 - v * 0.5) * 38 + 2 * sin(v * 14)) : d, 1);
    // Beard: hooked strands swept in under the mouth, a ribbon curling out behind them.
    add(tube(ax, v, n, [1.0, -0.5, 0.02, 0.1, 0.94, -0.84, 0.12, 0.15, 0.62, -1.04, 0.22, 0.11]), 9);
    d = 9;
    for (const e of lahanStrands) d = min(d, limb(ax, v, n, e[0], e[1], e[2], e[3], e[4], e[5], 0.03, 0.07), limb(ax, v, n, e[3], e[4], e[5], e[6], e[7], e[8], 0.07, 0.06), limb(ax, v, n, e[6], e[7], e[8], e[9], e[10], e[11], 0.06, 0.02));
    add(d, 6);
    // Mouth: the lip peaks beside the nose and droops at the corners, open on its fangs.
    if (v < -0.2) {
      const w = poly(ax, v, [0, -0.43, 0.2, -0.35, 0.42, -0.52, 0.66, -0.84, 0.5, -0.92, 0, -0.93]);
      add(smax(w - 0.02, abs(n - 0.42) - 0.13, 0.08), 7);
      carve(max(poly(ax, v, [0, -0.52, 0.2, -0.46, 0.36, -0.6, 0.46, -0.78, 0.3, -0.82, 0, -0.82]), 0.4 - n), 0.02, 11);
      const t = every(x, 3, 0.1);
      add(min(egg(t, v + 0.56, n - 0.46, 0.05, 0.06, 0.05), egg(t, v + 0.78, n - 0.46, 0.05, 0.05, 0.05)), 8);
      add(limb(ax, v, n, 0.21, -0.5, 0.5, 0.23, -0.76, 0.54, 0.07, 0.024), 8);
      add(ball(x, v + 1.05, n - 0.38, 0.12), 10);
    }
  }
  return dist();
}, { step: 0.65, defaults: { tooth: '#f4efe2' } });
