// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models38.js to models47.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models37.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Dwarf Factory: The Eye ---------------------------------------------------------------------------------
// A plain tall key with one tired eye in the middle of its top: a heavy lid above, a sagging bag below on the right.

model('2f4af8f4', 'Dwarf Factory', 'The Eye', 'body eye pupil', { pupil: 'eye' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.03, 1.2), 0);
  if (z > 0.8) {
    const u = x + 0.01, w = y - 0.13, lid = 0.13 - 0.8 * (u + 0.1) ** 2;
    carve(egg(u, w, z - 1.22, 0.55, 0.53, 0.13), 0.07, 0);
    add(egg(u, w, z - 1.12, 0.49, 0.47, 0.2), 1);
    paint(max(disc(u - 0.17, w + 0.03, 0.1, 0.1), 1.15 - z), 2);
    // The lid: a second skin over the ball, cut along a line that drops to the right.
    add(smax(egg(u, w - 0.02, z - 1.12, 0.54, 0.51, 0.285), lid - w, 0.03) * 0.9, 0);
    // The bag, thin on the left and fat on the right, with a crease under it.
    carve(tube(u, w, z, [-0.14, -0.6, 1.19, 0.02, 0.08, -0.66, 1.18, 0.05, 0.28, -0.67, 1.18, 0.06, 0.45, -0.58, 1.18, 0.06, 0.47, -0.46, 1.19, 0.04]), 0.03, 0);
    melt(tube(u, w, z, [-0.16, -0.54, 1.16, 0.03, 0.05, -0.55, 1.17, 0.06, 0.26, -0.54, 1.17, 0.095, 0.35, -0.46, 1.17, 0.06, 0.37, -0.38, 1.17, 0.03]), 0.03, 0);
  }
  return dist();
}, { step: 0.7 });

// --- Dwarf Factory: Dwarf’s Bakery --------------------------------------------------------------------------
// The OEM version: food cast in a clear, smooth key and pressed flat against its walls, so that the cap shows a different snack
// in every colorway while its shape stays the same. The snacks are painted on.

// The Cherry caps are the food itself, without a key round it.
const bakeryPits = [[-0.32, 0.42, 1.16, 0.17], [0.04, 0.34, 1.16, 0.07], [-0.4, -0.06, 1.15, 0.1], [-0.02, -0.12, 1.15, 0.13], [0.3, 0.12, 1.14, 0.06], [0.42, -0.34, 1.12, 0.15], [0.3, 0.56, 1.16, 0.08], [-0.34, -0.5, 1.13, 0.07],
  [-0.45, -0.92, 0.62, 0.18], [0.16, -0.88, 0.72, 0.13], [0.52, -0.97, 0.36, 0.15], [-0.08, -1.02, 0.2, 0.12], [-0.76, -1.02, 0.2, 0.1], [0.9, -0.34, 0.6, 0.17], [0.95, 0.34, 0.42, 0.2], [0.85, 0.12, 0.86, 0.1], [1.0, -0.06, 0.18, 0.1], [0.88, 0.56, 0.78, 0.08],
  [-0.92, -0.2, 0.55, 0.18], [-0.88, 0.4, 0.7, 0.13], [-1.0, 0.1, 0.2, 0.12], [-0.3, 0.94, 0.5, 0.17], [0.36, 0.9, 0.66, 0.13], [0.1, 1.0, 0.22, 0.11]];
const bakerySweets = [[-0.42, 0.36, 0.4, 7], [0.16, 0.5, -0.6, 7], [0.42, 0.34, 0.2, 7], [0.38, 0.0, 0.8, 6], [-0.44, -0.16, 0.6, 6], [-0.32, -0.42, 1.9, 7], [0.14, -0.38, 0.1, 7], [0.46, -0.28, 1.5, 7], [0.3, 0.16, 0.5, 8], [-0.1, -0.5, 0.5, 8], [-0.5, 0.14, 1.4, 7], [-0.14, 0.52, 1.1, 6]];
const bakeryRun = (x, y) => (abs(x) > abs(y) ? y * sign(x) + 3 : -x * sign(y || 1));
const bakeryFood = {
  // A block of cheese.
  cheese(x, y, z) {
    begin();
    add(cap(x, y, z, 0.74, 0.1, 0.04, 1.12), 0);
    if (dist() < 0.3) { let d = 9; for (const [a, b, c, r] of bakeryPits) d = min(d, ball(x - a, y - b, z - c, r)); carve(d, 0.03, 1); }
    return dist();
  },
  // A cake in a pleated paper cup: sponge, a line of cream, icing that runs over the edge, three cherries and sugar.
  cupcake(x, y, z) {
    const s = bakeryRun(x, y), pleat = cos(s * 15);
    begin();
    add(smax(rect(x, y, 0.88 + 0.12 * z + 0.035 * pleat, 0.88 + 0.12 * z + 0.035 * pleat, 0.16), max(z - 0.44 - 0.05 * pleat, -z), 0.05) * 0.85, 2);
    const w = 0.88 - 0.12 * z;
    add(smax(rect(x, y, w, w, 0.16), z - 0.9, 0.05), 0);
    if (dist() < 0.04 && material() === 0) { swell(0.03 * (noise(x * 9, y * 9, z * 9, 6) - 0.5)); if (z > 0.66 + 0.03 * sin(s * 6)) paint(-1, 3); }
    if (z > 0.4) {
      const run = 0.9 - 0.13 * smooth(0.2, 0.9, sin(s * 7 + 1)) - 0.12 * smooth(0.5, 1, sin(s * 11 + 4));
      add(smax(smax(rect(x, y, 0.82, 0.82, 0.22), z - 1.12 + 0.12 * (x * x + y * y), 0.16), run - z, 0.05), 4);
      if (z > 0.95) {
        for (const [a, b] of [[-0.24, 0.24], [0.12, 0.24], [-0.04, -0.12]]) add(ball(x - a, y - b, z - 1.13, 0.15), 5);
        for (const [a, b, t, m] of bakerySweets) add(limb(x, y, z, a - 0.05 * cos(t), b - 0.05 * sin(t), 1.1 - 0.12 * (a * a + b * b), a + 0.05 * cos(t), b + 0.05 * sin(t), 1.1 - 0.12 * (a * a + b * b), 0.04), m);
      }
    }
    return dist();
  },
  // Four waffles, no two laid square on each other, with butter and jam.
  waffle(x, y, z) {
    begin();
    for (const [c, r, t, a, b] of [[0.15, 0.97, 0.0, 0, 0], [0.42, 0.88, 0.16, 0.02, -0.02], [0.68, 0.84, -0.12, -0.02, 0.04], [0.98, 0.78, 0.06, -0.06, 0.02]]) {
      const p = (x - a) * cos(t) + (y - b) * sin(t), q = (y - b) * cos(t) - (x - a) * sin(t), h = c > 0.9 ? 0.15 : 0.12, d = smax(rect(p, q, r, r, 0.1), abs(z - c) - h, 0.07);
      add(d - 0.012 * sin(p * 9 + c * 30) * sin(q * 8), 0);
      if (d < 0.05 && abs(z - c) < 0.05 && material() === 0) swell(-0.02);
      if (c > 0.9 && z > 1.0) {
        const i = every(p, 6, 0.235), j = every(q, 6, 0.235);
        carve(max(rect(i, j, 0.078, 0.078, 0.02), 1.06 - z), 0.02, 1);
      }
    }
    if (z > 0.4) {
      const f = 0.07 * noise(x * 7, y * 7, z * 7, 4);
      add(smin(egg(x - 0.32, y - 0.34, z - 1.16, 0.42, 0.36, 0.1), limb(x, y, z, 0.5, 0.2, 1.12, 0.84, 0.06, 0.8, 0.17, 0.1), 0.12) - f + 0.02, 5);
      const p = (x + 0.12) * 0.85 + (y + 0.06) * 0.52, q = (y + 0.06) * 0.85 - (x + 0.12) * 0.52;
      add(box(p, q, z - 1.18, 0.14, 0.14, 0.08, 0.05), 9);
    }
    return dist();
  },
  // Toast on top, and under it cheese, ham, lettuce and the other slice.
  sandwich(x, y, z) {
    const s = bakeryRun(x, y);
    begin();
    add(smax(rect(x, y, 0.94, 0.94, 0.26), max(z - 0.42, 0.02 - z), 0.12), 1);
    if (dist() > 1) return dist() - 0.3;
    add(smax(rect(x, y, 0.92 + 0.07 * sin(s * 9), 0.92 + 0.07 * sin(s * 9), 0.2), abs(z - 0.47 - 0.05 * sin(s * 13 + 1)) - 0.035, 0.03) * 0.75, 11);
    add(smax(rect(x, y, 0.86, 0.86, 0.2), abs(z - 0.62) - 0.08, 0.06) - 0.02 * noise(x * 6, y * 6, z * 6, 3), 10);
    const a = max(abs(x), abs(y)), c = smax(rect(x, y, 0.86, 0.86, 0.04), abs(z - 0.77 + 0.5 * max(0, a - 0.72)) - 0.05, 0.02);
    add(c * 0.9, 12);
    if (material() === 12) carve(max(hypot(every(s - (abs(x) > abs(y) ? 3 : 0), 4, 0.4), z - 0.76) - 0.045, 0.72 - a), 0.01, 13);
    // The slice has a waist, as if cut from a tin loaf.
    const t = smin(rect(x, y - 0.3, 0.8, 0.44, 0.24), rect(x, y + 0.26, 0.74, 0.52, 0.14), 0.05);
    add(smax(t, abs(z - 1.0) - 0.15, 0.09), 1);
    if (z > 1.02) paint(t + 0.075, 14);
    return dist();
  },
  // A bun split along the top, the sausage lying in lettuce with mustard over it.
  hotdog(x, y, z) {
    begin();
    add(smax(cap(x, y, z, 0.82, 0.14, 0, 0.98), egg(x, y, z, 1.45, 1.45, 1.0), 0.1), 1);
    const p = x * 0.985 + y * 0.174, q = y * 0.985 - x * 0.174;
    if (z > 0.3) {
      const g = z - 1.02 + 0.32 * max(0, -q - 0.45) ** 1.5;
      carve(max(hypot(p, g) - 0.3, 0), 0.06, 1);
      add(hypot(max(0, abs(p) - 0.2 - 0.1 * sin(q * 14 + (p > 0 ? 2 : 0))), g + 0.06 - 0.1 * sin(q * 17 + p * 4), max(0, abs(q) - 0.72)) - 0.085, 11);
      add(hypot(p, g - 0.1, max(0, abs(q) - 0.64)) - 0.24, 15);
      add(hypot(p - 0.13 * sin(q * 16), g - 0.33 + 0.9 * p * p, max(0, abs(q) - 0.6)) * 0.55 - 0.032, 16);
      if (material() === 1 && dist() < 0.05) {
        const a = x * 5.5 + 40, b = (y + z) * 5.5 + 40, i = floor(a), j = floor(b), f = noise(i * 5.7, j * 3.9, 1, 7), h = noise(i * 3.1, j * 7.3, 2, 7);
        if (h > 0.44 && z > 0.55) raise(disc(a - i - 0.3 - 0.4 * f, b - j - 0.3 - 0.4 * h, 0.17, 0.27) / 5.5, 0.02, 17, 0.02);
      }
    }
    return dist();
  },
};

model('2e84c766', 'Dwarf Factory', 'Dwarf’s Bakery', 'body hole paper cream icing cherry berry sugar lime butter ham leaf cheese gap toast sausage mustard seed', { }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.04, 1.15), 0);
  return dist();
}, { step: 0.8, shapes: {
  cheese: { map: bakeryFood.cheese, of: (name) => name === 'Cherry Jerry Cheese' },
  cupcake: { map: bakeryFood.cupcake, of: (name) => name === 'Cherry Sweet Cupcakes', step: 0.6 },
  waffle: { map: bakeryFood.waffle, of: (name) => name === 'Cherry Fluffy Waffle', step: 0.6 },
  sandwich: { map: bakeryFood.sandwich, of: (name) => name === 'Cherry Tom Sandwich', step: 0.6 },
  hotdog: { map: bakeryFood.hotdog, of: (name) => name === 'Cherry NYC Hot Dog', step: 0.55 },
} });

// Scenes cast into clear Dwarf Factory keys, by one hand. Curves are smooth runs through a few points, each with a box round it, so that far ones cost nothing.
const dwarfCurve = (v, steps = 3) => {
  const n = v.length / 4, at = (i, k) => v[max(0, min(n - 1, i)) * 4 + k], out = [];
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < steps; j++) { const t = j / steps; for (let k = 0; k < 4; k++) { const a = at(i - 1, k), b = at(i, k), c = at(i + 1, k), e = at(i + 2, k); out.push(b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - e + t * (3 * (b - c) + e - a)))); } }
  out.push(...v.slice(-4)); return out;
};
const dwarfRun = (m, v, steps) => {
  const l = dwarfCurve(v, steps), lo = [9, 9, 9], hi = [-9, -9, -9];
  for (let i = 0; i < l.length; i++) if (i % 4 < 3) { const r = l[i - (i % 4) + 3]; lo[i % 4] = min(lo[i % 4], l[i] - r); hi[i % 4] = max(hi[i % 4], l[i] + r); }
  return { m, l: Float64Array.from(l), lo, hi };
};
const dwarfRuns = (x, y, z, runs) => {
  for (const { m, l, lo, hi } of runs) {
    const far = max(lo[0] - x, x - hi[0], lo[1] - y, y - hi[1], lo[2] - z, z - hi[2]);
    if (far < dist()) add(far > 0.12 ? far : tube(x, y, z, l), m);
  }
};
// Points given on a wall of the key, [along, up, radius], become points in space: half of the tube sinks into the wall.
const dwarfWall = (top, h, right, v, sunk = 0.3) => { const out = []; for (let i = 0; i < v.length; i += 3) { const w = 1 + ((top - 1) * v[i + 1]) / h - v[i + 2] * (1 - sunk); out.push(...(right ? [w, v[i]] : [v[i], -w]), v[i + 1], v[i + 2]); } return out; };

// --- Dwarf Factory: Kraken Lite ------------------------------------------------------------------------------
// The SA version: an octopus cast into a tall clear key. Its head sits under the top face, a pale blaze runs down between the eyes,
// and the arms spill down the front over gravel and round the right side.

const krakenliteArms = [
  dwarfRun(0, dwarfWall(0.7, 1.3, false, [0.08, 0.98, 0.12, 0.34, 1.04, 0.11, 0.56, 0.96, 0.095, 0.62, 0.8, 0.08])),
  dwarfRun(0, dwarfWall(0.7, 1.3, false, [-0.02, 0.98, 0.13, -0.28, 0.98, 0.115, -0.52, 0.86, 0.105, -0.6, 0.68, 0.1, -0.44, 0.56, 0.1, -0.2, 0.62, 0.1])),
  dwarfRun(0, dwarfWall(0.7, 1.3, false, [-0.3, 0.42, 0.09, -0.52, 0.44, 0.1, -0.76, 0.46, 0.095, -0.88, 0.3, 0.085, -0.8, 0.14, 0.07, -0.64, 0.16, 0.05])),
  dwarfRun(0, dwarfWall(0.7, 1.3, false, [0.1, 0.9, 0.14, 0.24, 0.72, 0.125, 0.48, 0.62, 0.115, 0.74, 0.5, 0.11, 0.8, 0.27, 0.105, 0.58, 0.13, 0.1, 0.32, 0.18, 0.09, 0.2, 0.36, 0.07])),
  dwarfRun(0, dwarfWall(0.7, 1.3, true, [-0.72, 0.5, 0.11, -0.44, 0.3, 0.11, -0.16, 0.44, 0.105, -0.16, 0.74, 0.09, 0.04, 0.94, 0.08, 0.22, 0.82, 0.065, 0.1, 0.68, 0.05])),
  dwarfRun(2, dwarfWall(0.7, 1.3, true, [0.1, 0.14, 0.1, 0.4, 0.24, 0.1, 0.62, 0.48, 0.09, 0.52, 0.72, 0.07])),
];
// Two more over the top, behind the head.
const krakenliteUp = [
  dwarfRun(0, [-0.38, -0.3, 1.16, 0.11, -0.56, -0.08, 1.18, 0.1, -0.44, 0.16, 1.2, 0.09, -0.56, 0.32, 1.18, 0.075]),
  dwarfRun(2, [0.42, -0.3, 1.16, 0.11, 0.58, -0.06, 1.18, 0.1, 0.42, 0.14, 1.2, 0.09, 0.52, 0.34, 1.18, 0.075]),
];
const krakenliteReef = [[-0.52, 0.36, 1.06, 0.2, 6], [-0.6, -0.02, 1.08, 0.15, 7], [-0.5, -0.34, 1.1, 0.13, 6], [0.5, 0.0, 1.1, 0.17, 7], [0.54, 0.4, 1.06, 0.2, 6], [0.2, 0.62, 1.02, 0.16, 7], [-0.2, 0.62, 1.06, 0.17, 6], [-0.84, 0.72, 0.78, 0.13, 7], [0.82, 0.5, 0.9, 0.12, 6]];

// The DOM keys: straight walls that close into a round top of glass. The scene made for the flat top of the other key is lifted until it
// lies just under the dome.
const dwarfDome = (x, y, z) => smax(smax(rect(x, y, 0.99, 0.99, 0.34), egg(x, y, z - 0.34, 1.2, 1.2, 1.12), 0.24), -z, 0.04);
const dwarfLift = (x, y) => 0.34 + 1.12 * sqrt(max(0.12, 1 - (x * x + y * y) / 1.44));

const krakenLite = (dome) => (X, Y, Z) => {
  const w = dome ? 1 - 0.2 * clamp(Z / 1.2) : 1, x = X * w, y = Y * w, z = dome ? Z - smooth(0.35, 0.95, Z) * (dwarfLift(X, Y) - 1.27) : Z;
  const k = dome ? dwarfDome(X, Y, Z) : cap(x, y, z, 0.7, 0.08, 0.02, 1.3);
  if (k > 0.12) return k - 0.03;
  begin();
  add(k + lerp(0.1, 0.03, smooth(-0.15, 0.45, y)), z > 1.0 && y > 0.36 ? 10 : 8);
  const f = noise(x * 11, y * 11, z * 11, 3);
  if (z < 0.42 && k > -0.2) add(k + 0.02 + 0.09 * f + 0.3 * max(0, z - 0.26), 5);
  if (z > 0.7) {
    for (const [a, b, c, r, m] of krakenliteReef) add(ball(x - a, y - b, z - c, r) + 0.08 * (f - 0.5), m);
    // The head: a bulb, narrowing to a brow with an eye on either side.
    add(egg(x - 0.05, y + 0.02, z - 1.06, 0.37, 0.4, 0.34), 0);
    melt(limb(x, y, z, 0.05, -0.3, 1.12, 0.03, -0.66, 1.0, 0.27, 0.21), 0.08, 0);
    melt(egg(x - 0.04, y + 0.7, z - 0.92, 0.27, 0.1, 0.2), 0.05, 0);
    melt(egg(abs(x - 0.04) - 0.36, y + 0.42, z - 1.08, 0.2, 0.24, 0.2), 0.05, 0);
    dwarfRuns(x, y, z, krakenliteUp);
  }
  dwarfRuns(x, y, z, krakenliteArms);
  if (y < -0.7 && z < 0.7) {
    // A rolled-up arm with something shiny in its middle.
    const g = y + 1 - 0.23 * z - 0.06;
    add(coil(x + 0.22, z - 0.26, g, 0.27, 1.5, 0.062, 0.55), 2);
    add(egg(x + 0.22, z - 0.26, g, 0.075, 0.075, 0.07), 4);
  }
  if (dist() < 0.05) {
    swell(0.035 * f);
    // The arms darken where they turn away from the glass, which keeps them apart.
    if (material() === 0 && z < 0.96 && k < -0.036) paint(-1, 11);
    if (material() === 0) { const e = abs(x - 0.05 + 0.04 * (z - 1)) - 0.07 - 0.16 * f * f; if (z > 0.6 && y < 0.1) paint(e, 1); if (f > 0.72 && z > 0.9) paint(-1, 1); }
  }
  if (z > 0.8 && y < -0.5) {
    const a = abs(x - 0.04) - 0.2;
    melt(ball(a, y + 0.72, z - 1.0, 0.11), 0.03, 0);
  }
  // Where the glass turns from the top to the front it catches a line of light.
  carve(0.02 - k, 0.03);
  if (z > 0.75 && y < -0.5) {
    add(ball(abs(x - 0.04) - 0.19, y + 0.745, z - 0.98, 0.075), 3);
    if (!dome) add(limb(x, y, z, -0.57, -0.665, 1.285, 0.6, -0.665, 1.285, 0.034), 9);
  }
  return dome ? smax(dist(), k - 0.015, 0.04) : dist();
};

model('b77baa40', 'Dwarf Factory', 'Kraken Lite', 'body blaze curl eye gem gravel reef coral sea glass haze shade', { curl: 'body', coral: 'curl' }, krakenLite(false), { step: 0.6, defaults: { glass: '#eef3f6', gem: { c: '#c9c6c0', metal: true }, sea: '#17161d', haze: '#8f959e' } , shapes: {
  dome: { map: krakenLite(true), of: (name) => name.startsWith('DOM '), step: 0.5 },
} });

// --- Dwarf Factory: Mystic Dragon v1 Lite --------------------------------------------------------------------
// The SA version: a dragon curled over a stone hoop just under the flat glass top, looking down at the near corner,
// where a waterfall runs between two banks of crags.

const mysticliteSpine = [-0.12, -0.22, 1.12, 0.15, -0.14, 0.04, 1.12, 0.14, 0.02, 0.24, 1.1, 0.13, 0.24, 0.24, 1.08, 0.12, 0.3, 0.0, 1.06, 0.11, 0.14, -0.2, 1.02, 0.1];
const mysticliteBody = dwarfRun(0, mysticliteSpine), mysticliteTail = dwarfRun(0, [0.5, -0.62, 1.0, 0.05, 0.74, -0.48, 1.04, 0.09, 0.92, -0.24, 1.02, 0.09, 1.0, -0.02, 0.94, 0.05]);
const mysticliteLeft = [-0.16, 0.1, -0.18, 0.42, -0.26, 0.7, -0.36, 0.52, -0.5, 0.5, -0.52, 0.34, -0.7, 0.26, -0.6, 0.1, -0.66, -0.14, -0.4, 0.0];
const mysticliteRight = [0.12, 0.1, 0.34, 0.42, 0.66, 0.32, 0.66, 0.14, 0.8, -0.02, 0.62, -0.12, 0.6, -0.34, 0.42, -0.32, 0.28, -0.52, 0.12, -0.36];
const mysticliteBones = [[-0.2, 0.1, -0.26, 0.7], [-0.24, 0.2, -0.5, 0.5], [-0.24, 0.16, -0.7, 0.26], [-0.24, 0.1, -0.66, -0.14], [0.14, 0.1, 0.36, 0.42], [0.36, 0.4, 0.66, 0.32], [0.36, 0.4, 0.8, -0.02], [0.36, 0.4, 0.6, -0.34], [0.36, 0.4, 0.28, -0.52]];
const mysticliteCrags = [[0.0, 0.72, 0.2, 1.22], [0.3, 0.6, 0.13, 1.14], [-0.28, 0.7, 0.12, 1.1], [-0.86, 0.02, 0.13, 1.08], [-0.76, -0.2, 0.1, 1.02], [0.9, 0.16, 0.12, 1.06], [0.62, 0.42, 0.1, 1.04]];

const mysticLite = (dome) => (x, y, Z) => {
  const z = dome ? Z - smooth(0.45, 0.95, Z) * (dwarfLift(x, y) - 1.1) : Z, k = dome ? dwarfDome(x, y, Z) : cap(x, y, z, 0.72, 0.07, 0.02, 1.2);
  if (k > 0.35) return k - 0.12;
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071 + (dome ? 0.24 : 0);
  begin();
  if (dome) {
    // Crags all round the foot, and the dragon above them in the dark of the glass.
    const f = noise(x * 5, y * 5, Z * 5, 3);
    add(k + 0.13, 5);
    add(smax(k + 0.05 - 0.05 * f, Z - 0.66 - 0.5 * (f - 0.5), 0.05), f > 0.55 ? 7 : 6);
  } else add(k, 10);
  const open = 0.945 - 0.233 * z; if (!dome) carve(max(rect(x, y - 0.033 * z, open, open, 0.12), 0.86 - z), 0.02, 10);
  if (!dome && dist() < 0.05 && z < 1.1 && k > -0.03) {
    // The walls: water in the near corner, crags on both sides, mist along the foot.
    const wide = 0.2 + 0.3 * z + 0.1 * (noise(z * 4, p > 0 ? 1 : 7, 2, 4) - 0.5), f = noise(x * 8, y * 8, z * 6, 3);
    if (q < 0 && abs(p) < wide) {
      const s = sin(p * 34 / (0.6 + 0.5 * z) + 3 * noise(p * 5, z * 3, 1, 2));
      paint(-1, abs(z - 0.72 + 0.4 * p * p) < 0.1 && abs(p) < 0.24 && f > 0.36 ? 7 : s > -0.35 ? 8 : 9);
    } else if (z > 0.1 + 0.16 * noise((x - y) * 3, 1, 2, 5) && z < 0.98 + 0.14 * f) { paint(-1, f > 0.5 ? 7 : 6); swell(0.08 * f - 0.03); }
  }
  if (z > 0.7) {
    const r = hypot(p + 0.02, q + 0.08);
    if (!dome) add(max(r - 0.6, abs(z - 0.88) - 0.02), 5);
    if (!dome) add(smax(abs(r - 0.6) - 0.065, abs(z - 1.0) - 0.07, 0.04), 4);
    for (const [a, b, c, h] of mysticliteCrags) { const d = limb(p, q, z, a, b, 0.8, a * 0.96, b * 0.96, h - c * 0.6, c * 1.15, c * 0.6); add(d < 0.1 ? d + 0.09 * (noise(x * 9, y * 9, z * 9, 5) - 0.5) : d, h > 1.12 ? 6 : 7); }
    // Wings: skin between long fingers, the left one raised, the right one spread low.
    const h = p < 0 ? 1.1 - 0.06 * q : 1.1 + 0.05 * q;
    if (abs(z - h) < 0.3) {
      add(smax(p < 0 ? poly(p, q, mysticliteLeft) : poly(p, q, mysticliteRight), abs(z - h) - 0.03, 0.03) * 0.8, 1);
      let f = 9; for (const [a, b, c, e] of mysticliteBones) if (a * p > 0) f = min(f, line(p, q, a, b, c, e, 0));
      add(hypot(f, z - h - 0.04) - 0.036, 0);
    }
    dwarfRuns(p, q, z, [mysticliteBody, mysticliteTail]);
    // Thorns down the back.
    if (r < 0.75) for (let i = 4; i < mysticliteBody.l.length - 8; i += 8) { const l = mysticliteBody.l; add(limb(p, q, z, l[i], l[i + 1], l[i + 2] + 0.08, l[i] * 1.1, l[i + 1] + 0.05, l[i + 2] + 0.22, 0.05, 0.012), 2); }
    // Head: a wedge with swept horns, its nose towards the corner.
    const u = p + 0.12 - 0.08 * (q + 0.3), au = abs(u);
    if (hypot(u, q + 0.4, z - 1.15) < 0.6) {
      melt(limb(u, q, z, 0, -0.24, 1.16, 0, -0.4, 1.17, 0.17, 0.14), 0.04, 0);
      melt(limb(u, q, z, 0, -0.42, 1.16, 0, -0.74, 1.1, 0.12, 0.065), 0.04, 0);
      add(tube(au, q, z, [0.11, -0.24, 1.26, 0.055, 0.2, -0.08, 1.3, 0.045, 0.24, 0.1, 1.3, 0.014]), 2);
      add(limb(au, q, z, 0.13, -0.34, 1.18, 0.27, -0.26, 1.2, 0.045, 0.012), 2);
      add(ball(au - 0.1, q + 0.44, z - 1.25, 0.045), 3);
    }
  }
  return max(dome ? smax(dist(), k - 0.01, 0.04) : dist(), -Z);
};

model('7f0e899c', 'Dwarf Factory', 'Mystic Dragon v1 Lite', 'body wing spike eye ring pool rock moss river deep mist', { wing: 'body', spike: 'body', moss: 'rock', mist: 'river' }, mysticLite(false), { step: 0.55, defaults: { pool: '#1d1c24' } , shapes: {
  dome: { map: mysticLite(true), of: (name) => name.startsWith('DOM '), step: 0.5 },
} });

// --- Dwarf Factory: McWhale 2022, McWhale 2021 ---------------------------------------------------------------
// A mechanical whale curled up under a flat glass roof, among a tangle of hoses, on an armoured tray: a numbered plate on the left,
// a hose along the front edge, a ridged block in the near corner, dark latches in the middle of each side.
// The 2022 version has ribbed hoses, a taller tray and a longer front fin.

// Hoses lying on the front and right walls, then those round the whale: material, points.
const mcwhaleHoses = [
  [4, false, [-0.72, 0.62, 0.054, -0.5, 0.9, 0.054, -0.2, 0.78, 0.054, 0.05, 0.98, 0.054, 0.3, 0.86, 0.054]], [5, false, [-0.75, 0.92, 0.054, -0.45, 0.66, 0.054, -0.1, 0.6, 0.054, 0.2, 0.74, 0.054, 0.6, 0.62, 0.054]],
  [6, false, [-0.3, 1.08, 0.054, -0.02, 0.84, 0.054, 0.34, 0.66, 0.054, 0.66, 0.84, 0.054]], [4, false, [0.3, 1.1, 0.05, 0.52, 0.94, 0.054, 0.7, 0.72, 0.05]],
  [5, false, [-0.2, 1.2, 0.05, 0.1, 1.12, 0.05, 0.36, 1.2, 0.05, 0.6, 1.08, 0.05]], [6, false, [-0.8, 0.8, 0.05, -0.62, 0.7, 0.05, -0.3, 0.7, 0.05, -0.06, 0.66, 0.05]],
  [6, true, [-0.7, 0.86, 0.05, -0.4, 0.76, 0.05, 0.0, 0.8, 0.05, 0.2, 0.62, 0.05]], [5, true, [-0.5, 1.2, 0.05, -0.2, 1.08, 0.05, 0.2, 1.2, 0.05]],
  [5, true, [-0.72, 0.64, 0.054, -0.5, 0.92, 0.054, -0.2, 0.72, 0.054, 0.1, 0.9, 0.054, 0.4, 0.7, 0.054]], [4, true, [-0.6, 1.06, 0.054, -0.3, 0.96, 0.054, 0.0, 0.66, 0.054, 0.36, 0.92, 0.054, 0.62, 0.7, 0.054]], [6, true, [-0.1, 1.1, 0.054, 0.2, 1.0, 0.054, 0.5, 1.0, 0.054, 0.64, 0.86, 0.05]],
].map(([m, right, v]) => dwarfRun(m, dwarfWall(0.7, 1.36, right, v, 0.75), 3));
const mcwhaleCoils = [
  [4, [-0.02, 0.36, 1.0, 0.055, 0.12, 0.62, 1.1, 0.055, 0.34, 0.5, 1.14, 0.055, 0.52, 0.2, 1.08, 0.055, 0.62, -0.06, 0.98, 0.05]], [5, [0.1, 0.3, 1.0, 0.05, 0.3, 0.32, 1.14, 0.05, 0.5, 0.04, 1.1, 0.05, 0.66, 0.14, 1.0, 0.05]],
  [6, [-0.5, 0.3, 0.94, 0.05, -0.36, 0.5, 1.0, 0.055, -0.14, 0.74, 1.06, 0.055, 0.1, 0.76, 1.0, 0.055]], [5, [0.0, -0.16, 1.0, 0.05, 0.1, -0.3, 1.08, 0.05, 0.28, -0.24, 1.08, 0.05]],
  [4, [-0.6, -0.12, 0.96, 0.05, -0.44, -0.34, 1.0, 0.055, -0.2, -0.42, 1.0, 0.055, -0.04, -0.62, 1.0, 0.05]], [6, [-0.3, -0.26, 0.98, 0.05, -0.12, -0.5, 1.02, 0.05, 0.1, -0.7, 1.0, 0.055, 0.26, -0.56, 1.0, 0.05]],
].map(([m, v]) => dwarfRun(m, v));
const mcwhaleBack = [-0.62, 0.02, 1.1, 0.2, -0.4, 0.14, 1.09, 0.28, -0.12, 0.2, 1.08, 0.28, 0.16, 0.15, 1.07, 0.22, 0.4, 0.0, 1.08, 0.15, 0.54, -0.22, 1.1, 0.095, 0.52, -0.42, 1.12, 0.055];

const mcwhale = (late) => (x, y, z) => {
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, ax = abs(x), ay = abs(y), low = late ? 0.56 : 0.5;
  begin();
  // Tray: a chamfered square, dark at heart, with a lip that the glass sits in.
  const plan = max(rect(x, y, 1.02, 1.02, 0.06), (ax + ay - 1.86) * 0.7071);
  if (plan > 0.4) return plan - 0.1;
  add(smax(plan + 0.09, z - low + 0.08, 0.03), 11);
  if (z < 0.85) {
    // Plates: left end of the front with the far left side, and the far right corner.
    const P = smax(plan, abs(z - 0.32) - low + 0.3, 0.05);
    if (P < dist()) {
      add(max(P, x + 0.3 - 0.5 * max(0, z - 0.34)), 8);
      add(max(P, 0.42 - y), 8);
      add(max(plan + 0.015, z - 0.09), 10);
      // The near corner: a ridged block under the hose.
      add(smax(max(plan - 0.02, z - low + 0.16, 0.18 - x, y + 0.24), -z, 0.02) + 0.018 * smooth(0.2, 0.45, abs(((z * 9) % 1) - 0.5)), 10);
    }
    // Latches: a stack of small boxes on the front and on the right.
    for (let i = 0; i < 2; i++) {
      const a = i ? y - 0.08 : x + 0.06, o = i ? x - 0.98 : -y - 0.98;
      if (abs(a) > 0.34 || o < -0.3) continue;
      add(box(a, o, z - 0.26, 0.17, 0.09, 0.22, 0.03), 11);
      add(box(a, o - 0.07, z - 0.36, 0.1, 0.05, 0.06, 0.02), 11);
      add(box(a - 0.03, o - 0.08, z - 0.17, 0.045, 0.04, 0.07, 0.015), 4);
      add(box(a + 0.08, o - 0.08, z - 0.2, 0.03, 0.035, 0.05, 0.015), 5);
    }
    // The big hose along the front edge, turning in at the near corner; a clamp on the right.
    const h = min(limb(x, y, z, -0.3, -0.93, low + 0.03, 0.72, -0.93, low + 0.03, 0.095), limb(x, y, z, 0.72, -0.93, low + 0.03, 0.92, -0.74, low + 0.03, 0.095));
    add(late ? h + 0.02 * (0.5 + 0.5 * sin((x - y) * 34)) : h, 9);
    add(box(x - 0.93, y + 0.42, z - low, 0.11, 0.2, 0.1, 0.05), 8);
    add(limb(x, y, z, 0.93, 0.12, low + 0.02, 0.93, 0.86, low + 0.02, 0.085), 9);
    add(limb(x, y, z, 0.93, 0.86, low + 0.02, 0.5, 0.94, low + 0.02, 0.085), 9);
    add(box(x + 0.36, y + 0.95, z - low - 0.02, 0.07, 0.11, 0.12, 0.04), 8);
  }
  if (z > low - 0.1) {
    // The glass: dark inside, open at the top, its walls covered with hoses.
    const w = 1 - (0.3 * z) / 1.36, wall = rect(x, y, w, w, 0.1);
    if (wall > 0.3) return max(min(dist(), wall - 0.1), -z);
    add(smax(wall + 0.04, z - 1.3, 0.03), 7);
    if (z > 1.26) paint(-1, 6);
    carve(max(wall + 0.12, 0.96 - z), 0.01, 7);
    if (wall > -0.2) dwarfRuns(x, y, z, mcwhaleHoses);
    if (z > 0.8) {
      dwarfRuns(p, q, z, mcwhaleCoils);
      // The whale, nose to the left, tail curled down to the right.
      const b = tube(p, q, z, mcwhaleBack);
      add(smax(b, z - 1.33, 0.08), 0);
      melt(limb(p, q, z, 0.52, -0.42, 1.12, 0.36, -0.52, 1.12, 0.05, 0.055), 0.04, 0);
      melt(limb(p, q, z, 0.52, -0.42, 1.12, 0.62, -0.58, 1.12, 0.05, 0.055), 0.04, 0);
      if (b < 0.05) {
        paint(disc((p + 0.3) * 0.96 + (q - 0.24) * 0.28, (q - 0.24) * 0.96 - (p + 0.3) * 0.28, 0.17, 0.085), 1);
        paint(disc(p - 0.22, q - 0.22, 0.11, 0.06), 1);
        paint(abs(p + 0.07 + 0.2 * (q - 0.1)) - 0.028, 11);
        paint(min(line(p, q, -0.59, 0.02, -0.51, 0.1, 0.018), line(p, q, -0.59, 0.1, -0.51, 0.02, 0.018)), 11);
        if (abs(q - 0.02) < 0.07) paint(abs(((p - 0.5 * q) * 11 + 20) % 1 - 0.5) - 0.22 + (p < 0 || p > 0.2 ? 1 : 0), 11);
      }
      add(tube(p, q, z, [-0.8, -0.06, 1.08, 0.05, -0.64, -0.17, 1.09, 0.065, -0.38, -0.17, 1.09, 0.07, -0.12, -0.1, 1.08, 0.06]), 3);
      // Fins: two claws, one towards us, one behind.
      const L = late ? 0.08 : 0;
      add(limb(p, q, z, -0.16, -0.24, 1.06, 0.0, -0.4 - L, 1.13, 0.06, 0.085), 2);
      add(limb(p, q, z, 0.0, -0.4 - L, 1.13, 0.2 + L, -0.5 - L, 1.13, 0.075, 0.025), 2);
      add(limb(p, q, z, 0.0, -0.4 - L, 1.13, 0.06 + L, -0.64 - L, 1.12, 0.07, 0.025), 2);
      add(limb(p, q, z, -0.36, 0.46, 1.1, -0.24, 0.62, 1.14, 0.08, 0.085), 2);
      add(limb(p, q, z, -0.2, 0.62, 1.16, -0.06, 0.74, 1.14, 0.07, 0.03), 2);
    }
  }
  return max(dist(), -z);
};
const mcwhaleParts = 'body window fin jaw hose hose2 cable deep plate bumper block latch', mcwhaleOwn = { step: 0.6, defaults: { deep: '#17171b', latch: '#26262b', cable: '#777982' } };

model('3e7c8c0a', 'Dwarf Factory', 'McWhale 2022', mcwhaleParts, { fin: 'body', jaw: 'cable', bumper: 'hose', block: 'plate' }, mcwhale(true), mcwhaleOwn);
model('a775ddb0', 'Dwarf Factory', 'McWhale 2021', mcwhaleParts, { fin: 'body', jaw: 'cable', bumper: 'hose', block: 'plate' }, mcwhale(false), mcwhaleOwn);

// --- Dwarf Factory: Keycasaurus ------------------------------------------------------------------------------
// A dinosaur egg let into a mossy rock: a baby dinosaur lies curled up under a round glass dome, inside a ring of cut stones.
// The rock is the same for every dinosaur; the animal itself is painted on the glass.

// Leaves: where they grow, which way they point, how long, how wide.
const saurusLeaves = [
  [1.0, 0.62, 0.62, 0.9, 0.24, 0.12], [1.04, 0.36, 0.55, 0.3, 0.24, 0.12], [1.05, 0.08, 0.48, -0.4, 0.23, 0.11], [1.05, -0.2, 0.42, -0.9, 0.2, 0.1], [0.98, 0.9, 0.6, 1.6, 0.2, 0.11],
  [-0.94, -0.72, 0.62, 3.6, 0.22, 0.12], [-1.0, -0.4, 0.62, 2.8, 0.2, 0.11], [-0.72, -0.96, 0.58, 4.4, 0.2, 0.11], [-1.02, -0.92, 0.4, 3.9, 0.2, 0.12],
  [-0.62, 0.96, 0.66, 2.2, 0.2, 0.1], [-0.9, 0.84, 0.62, 2.8, 0.2, 0.1], [0.74, -0.98, 0.5, -1.0, 0.22, 0.11], [0.96, -0.86, 0.46, -0.3, 0.18, 0.09],
].map(([a, b, c, t, l, w]) => [a * 0.93, b * 0.93, c, cos(t), sin(t), l * 0.95, w]);
const saurusBerries = [[-0.98, -0.14, 0.7], [-1.04, -0.6, 0.72], [-0.46, -1.04, 0.52], [0.94, 0.98, 0.62], [1.02, 0.22, 0.68]];

model('e8fff008', 'Dwarf Factory', 'Keycasaurus', 'body rock stone leaf berry gap', { }, (x, y, z) => {
  const r = hypot(x, y);
  begin();
  const g = noise(x * 2.2, y * 2.2, z * 2.2, 8);
  add(smax(rect(x, y, 1.05 - 0.1 * z, 1.05 - 0.1 * z, 0.26) + 0.16 * (g - 0.4), z - 0.66 - 0.12 * g, 0.12) * 0.85, 1);
  if (dist() > 0.5) return max(dist() - 0.25, -z);
  if (dist() < 0.06) swell(-0.05 * noise(x * 5, y * 5, z * 5, 5));
  if (z > 0.3) {
    // The ring: long stones with a gap between them, no two quite alike.
    const a = (atan2(y, x) / (2 * PI)) * 17, i = round(a), e = noise(i * 3.1, 2, 1, 6);
    add(smax(abs(r - 0.91 - 0.02 * e) - 0.075, abs(z - 0.68) - 0.11 - 0.05 * e, 0.05) + 0.05 * smooth(0.1, 0.02, abs(abs(a - i) - 0.5)), 2);
    add(smax(r - 0.86, abs(z - 0.68) - 0.03, 0.02), 5);
    add(egg(x, y, z - 0.68, 0.81, 0.81, 0.64), 0);
  }
  if (r > 0.8) {
    for (const [a, b, c, p, q, l, w] of saurusLeaves) {
      const u = x - a, t = y - b, k = z - c; if (u * u + t * t + k * k > 0.12) continue;
      const s = u * p + t * q, o = t * p - u * q;
      add(egg(s, o / (1 - 0.45 * clamp(s / l, -1, 1)), k + 0.5 * s * s - 0.35 * abs(o), l, w, 0.055) * 0.6, 3);
    }
    for (const [a, b, c] of saurusBerries) add(ball(x - a, y - b, z - c, 0.075), 4);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { gap: '#1c1712', stone: '#a08e68', leaf: '#2f8a34', berry: '#d8402a' } });

// --- Dwarf Factory: The P.A.M -------------------------------------------------------------------------------
// The AFV: a riveted crawler with a stubby gun, coming down a slope between its two broad tracks. Cast into a tall clear key
// that is filled up to its wheels with cracked ground.

model('409b96f6', 'Dwarf Factory', 'The P.A.M', 'body hull deck gun skirt soil dust crack hole', { gun: 'hull', skirt: 'body', deck: 'hull', crack: 'soil' }, (x, y, z) => {
  const k = cap(x, y, z, 0.72, 0.08, 0.02, 1.28);
  if (k > 0.35) return k - 0.12;
  begin();
  const s = x * 0.955 + y * 0.2955, t = y * 0.955 - x * 0.2955 - 0.1, as = abs(s);
  // Ground: falls away towards the near side.
  const f = noise(x * 6, y * 6, z * 6, 4), low = 0.98 - 0.34 * smooth(0.2, -0.85, t);
  add(smax(k, (z - low - 0.12 * (f - 0.5)) * 0.8, 0.04), 5);
  if (dist() < 0.05) {
    if (k < -0.03 || z > low - 0.12) paint(-1, f > 0.5 ? 6 : 5);
    else { // dried mud: tiles between crooked cracks
      const e = (abs(x) > abs(y) ? y : x) * 4.2 + 1.6 * noise(x * 4, y * 4, z * 4, 9), g = z * 4.6 + 1.8 * noise(x * 3, y * 3, z * 3, 2) + 0.5 * (floor(e) & 1);
      if (min(abs(e - round(e)), abs(g - round(g))) < 0.07) { paint(-1, 7); swell(-0.02); } else if (z > 0.45 && f > 0.6) paint(-1, 6); }
  }
  if (z > 0.45) {
    // Tracks: level behind, then down over the edge; a belt of links with two rivets each.
    const a = limb(0, t, z, 0, 0.56, 1.06, 0, 0.0, 1.06, 0.17), b = limb(0, t, z, 0, 0.0, 1.06, 0, -0.62, 0.8, 0.17), belt = min(a, b);
    const run = b < a ? t * 0.922 + (z - 1.06) * 0.387 : t, link = abs(((run + 4) * 9.5) % 1 - 0.5);
    const d = smax(belt, abs(as - 0.43) - 0.15, 0.03);
    add(d, 0);
    if (d < 0.05) { swell(link > 0.36 ? -0.022 : 0.012); if (link < 0.2 && abs(abs(as - 0.43) - 0.08) < 0.035) swell(0.016); }
    // Skirts hanging outside the tracks.
    add(smax(belt - 0.06, abs(as - 0.63) - 0.04, 0.03), 4);
    if (as < 0.34) {
      // Between them: deck slats, a hatch with a grille, and the bow with its gun.
      const u = t < -0.05 ? (t + 0.05) * 0.42 : 0, h = z - 1.1 - u;
      add(smax(max(abs(t + 0.02) - 0.6, as - 0.31), abs(h + 0.12) - 0.1, 0.03), t > 0.08 ? 2 : 1);
      if (t > 0.08 && dist() < 0.05) { const g = abs(((t + 0.02) * 5.4) % 1 - 0.5); swell(g > 0.38 ? -0.03 : 0.01); }
      add(box(s, t + 0.03, h - 0.0, 0.28, 0.09, 0.05, 0.03), 1);
      add(ring(s + 0.1, t + 0.03, h - 0.05, 0.055, 0.02), 3);
      for (const e of [0.05, 0.11, 0.17]) add(box(s - e, t + 0.03, h - 0.05, 0.014, 0.06, 0.02), 3);
      // Turret, a fat short barrel with a wide mouth, lamps and boxes on either side of it.
      add(box(s, t + 0.27, h - 0.02, 0.2, 0.11, 0.1, 0.05), 1);
      add(limb(s, t, z, 0.02, -0.26, 1.0, 0.02, -0.52, 1.1, 0.085, 0.085), 3);
      const o = 0.7 * (z - 1.12) - 0.714 * (t + 0.56), b = hypot(s - 0.02, 0.714 * (z - 1.12) + 0.7 * (t + 0.56));
      add(smax(b - 0.125, abs(o) - 0.06, 0.03), 3);
      paint(max(b - 0.072, 0.02 - o), 8);
      add(limb(s, t, z, -0.2, -0.36, 1.02, -0.2, -0.5, 0.95, 0.06, 0.06), 1);
      add(box(s - 0.22, t + 0.46, z - 0.92, 0.06, 0.1, 0.06, 0.02), 1);
    }
  }
  return smax(dist(), k, 0.03);
}, { step: 0.55, defaults: { hole: '#141316' } });

// --- Kook: Kook ------------------------------------------------------------------------------------------------
// A square head under a flat cap with three fat fingers of hair on top: goggle eyes, and a grin full of gappy teeth with the tongue out.

const kookUpper = [[-0.55, 0.095, 0.1], [-0.335, 0.105, 0.115], [-0.11, 0.105, 0.115], [0.115, 0.105, 0.115], [0.34, 0.11, 0.12], [0.56, 0.1, 0.105]];
const kookLower = [[-0.57, -0.47, 0.1, 0.09], [-0.38, -0.55, 0.09, 0.09], [0.37, -0.55, 0.08, 0.1], [0.56, -0.46, 0.115, 0.11]];

model('a2028fda', 'Kook', 'Kook', 'body hat finger eye pupil gum tooth tongue', { finger: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.95, 0.14, 1.5, 0.4, 0.14), v - 0.66, 0.08), 0);
  if (n > -0.75 && v > 0.35) {
    // The cap: a lens lying across the brow, brim to the front, a row of loops round its band.
    add(egg(x, v - 0.66, n + 0.06, 1.06, 0.15, 0.74) * 0.8, 1);
    melt(egg(x, v - 0.72, n + 0.1, 0.86, 0.22, 0.56) * 0.8, 0.08, 1);
    if (n > 0.3) { const q = every(x - 0.06, 6, 0.13); melt(egg(q, v - 0.71, n - 0.57, 0.05, 0.05, 0.06), 0.02, 1); }
    for (const [a, b, c] of [[-0.25, 1.0, 0.2], [0.04, 1.06, 0.24], [0.32, 1.0, 0.18]]) add(limb(x, v, n, a, b - 0.2, c, a * 1.12, b, c, 0.15, 0.135), 2);
  }
  if (n > 0) {
    const lip = v + 0.2 - 0.68 * x * x;
    // Cheeks and muzzle in one soft mass over the grin.
    melt(egg(x, v - 0.1, n - 0.3, 0.7, 0.34, 0.24), 0.14, 0);
    carve(max(smax(ax - 0.72, -v - 0.68, 0.16), lip, 0.18 - n), 0.05, 5);
    for (const [a, w, h] of kookUpper) if (abs(x - a) < 0.3) { const b = 0.68 * a * a - 0.2 - h * 0.85; add(box(x - a, v - b, n - 0.33, w, h, 0.12, 0.06), 6); }
    for (const [a, b, w, h] of kookLower) if (abs(x - a) < 0.3) add(box(x - a, v - b, n - 0.26, w, h, 0.12, 0.055), 6);
    add(egg(x, v + 0.62, n - 0.33, 0.22, 0.18, 0.17), 7);
    carve(limb(x, v, n, 0, -0.5, 0.5, 0, -0.72, 0.5, 0.025, 0.03), 0.04, 7);
    // Eyes like marbles, set close under the cap.
    melt(egg(ax - 0.35, v - 0.22, n - 0.38, 0.26, 0.25, 0.14), 0.05, 0);
    add(egg(ax - 0.35, v - 0.23, n - 0.42, 0.21, 0.21, 0.17), 3);
    paint(max(disc(ax - 0.34, v - 0.21, 0.105), 0.45 - n), 4);
    melt(egg(x, v - 0.06, n - 0.52, 0.09, 0.06, 0.06), 0.06, 0);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#17151a', gum: '#a85a48' } });

// --- Dwarf Factory: The Lighthouse ---------------------------------------------------------------------------
// A whale bends round a pool under a glass dome, nose down to the near corner; a small lighthouse stands in the rocks beside it. Light ripples over the walls.

// These keys are pictured over a corner. Look: [right, up] across the picture, and back from there to a point under the glass.
const lighthouseLook = (yaw) => {
  const a = cos(yaw), b = sin(yaw), s = 0.8624, c = 0.5062;
  const pin = (shell, u, w, deep) => { let x = 0, y = 0, z = 0; for (let t = 2.4; t > -1.6; t -= 0.01) { x = a * u - b * s * w + b * c * t; y = b * u + a * s * w - a * c * t; z = 0.54 + c * w + s * t; if (shell(x, y, z) < -deep) break; } return [x, y, z]; };
  return { u: (x, y) => x * a + y * b, w: (x, y, z) => (y * a - x * b) * s + (z - 0.54) * c, pin, run: (shell, list, sunk) => { const out = []; for (let i = 0; i < list.length; i += 3) out.push(...pin(shell, list[i], list[i + 1], list[i + 2] * sunk), list[i + 2]); return out; } };
};
/** Walls between cells: the gap between the nearest two of a scatter of points. */
const lighthouseCell = (u, v, seed) => {
  const i = floor(u), j = floor(v); let a = 9, b = 9;
  for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++) {
    const h = sin(p * 127.1 + q * 311.7 + seed) * 43758.5, k = sin(p * 269.5 + q * 183.3 + seed) * 43758.5, d = hypot(p + h - floor(h) - u, q + k - floor(k) - v);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return b - a;
};
const lighthouseDome = (x, y, z) => smax(rect(x, y, 1 - 0.04 * z, 1 - 0.04 * z, 0.3), (hypot(x / 1.35, y / 1.35, z / 1.5) - 1) * 1.33, 0.14);
const lighthouseView = lighthouseLook(0.785);
const lighthouseLay = (list, sunk) => lighthouseView.run(lighthouseDome, list.map((v, i) => (i % 3 === 1 ? 0.03 + v : v)), sunk);
const lighthouseWhale = lighthouseLay([0.32, -0.36, 0.09, 0.08, -0.24, 0.2, -0.16, -0.08, 0.29, -0.42, 0.24, 0.3, -0.36, 0.58, 0.25, -0.1, 0.82, 0.18, 0.2, 0.89, 0.12, 0.46, 0.8, 0.07], 0.8);
const lighthouseFins = [[-0.56, -0.08, 0.1, -0.78, -0.06, 0.09, -0.94, 0.04, 0.05], [-0.1, 0.2, 0.09, 0.06, 0.34, 0.08, 0.14, 0.45, 0.05], [0.46, 0.8, 0.08, 0.52, 0.62, 0.1, 0.48, 0.46, 0.05], [0.46, 0.8, 0.08, 0.64, 0.86, 0.09, 0.78, 0.82, 0.04]].map((l) => lighthouseLay(l, 0.9));
const lighthouseTower = lighthouseLay([0.68, 0.24, 0.16, 0.8, -0.0, 0.17, 0.95, -0.28, 0.19], 0.35), lighthouseFace = [sin(0.55) * 0.506, -cos(0.55) * 0.506, 0.8624];
const lighthouseSpots = [[-0.34, 0.6], [-0.42, 0.46], [-0.3, 0.42], [-0.44, 0.3], [-0.32, 0.24], [-0.2, 0.34], [-0.22, 0.12], [-0.1, 0.04]];

model('85634853', 'Dwarf Factory', 'The Lighthouse', 'body ripple sea rock moss whale belly spot tower stripe lamp', { ripple: 'body', sea: 'body', moss: 'rock', belly: 'whale', spot: 'belly', stripe: 'tower' }, (x, y, z) => {
  const d = lighthouseDome(x, y, z);
  if (d > 0.3) return max(d, -z);
  begin();
  add(d, 0);
  const u = lighthouseView.u(x, y), w = lighthouseView.w(x, y, z) - 0.03, e = 0.5 - z + 0.04 * sin(4 * u + 1);
  carve(max(e, -d - 0.09), 0.05, 2);
  if (dist() < 0.13) {
    if (material() === 2 || z > 0.52) {
      // Rocks fill the far right and the left edge; the pool runs in between them.
      const r = noise(x * 6, y * 6, z * 6, 3), right = u - (w > -0.3 ? 0.02 : 0.02 + 0.9 * (-0.3 - w)) + 0.24 * (r - 0.5), left = -0.98 - u + 0.24 * (r - 0.5);
      if (e < 0.02 && max(right, left) > 0) { paint(-1, noise(x * 13, y * 13, z * 13, 8) > 0.6 ? 4 : 3); swell(0.07 * noise(x * 7, y * 7, z * 7, 4) * smooth(0.22, 0.36, hypot(u - 0.72, w - 0.15))); }
      else if (lighthouseCell(u * 3 + 0.4 * sin(w * 5), w * 4.4, 6) < 0.09) paint(-1, 1);
    } else {
      const s = abs(x) > abs(y) ? y + 4 : x;
      if (abs(u) < 0.42) paint(-1, 2);
      if (lighthouseCell(s * 3.1 + 0.4 * sin(z * 7), z * 5.4, 2) < 0.1) paint(-1, 1);
    }
  }
  if (e < 0.1) {
    // The tower leans out of the rocks, the lantern on top looks the viewer in the face.
    const p = x - lighthouseTower[0], q = y - lighthouseTower[1], o = z - lighthouseTower[2], [a, b, c] = lighthouseFace, t = p * a + q * b + o * c - 0.14, r = hypot(p - a * (t + 0.14), q - b * (t + 0.14), o - c * (t + 0.14));
    add(tube(x, y, z, lighthouseTower), 8);
    if (material() === 8) paint(abs(w + 0.03 + 0.4 * (u - 0.8)) - 0.075, 9);
    if (r < 0.4) {
      add(smax(r - 0.21, abs(t) - 0.055, 0.02), 10);
      if (material() === 10 && t > 0) paint(abs(r - 0.125) - 0.036, 3);
      add(smax(r - 0.085, abs(t - 0.05) - 0.06, 0.02), 10);
    }
    const k = tube(x, y, z, lighthouseWhale);
    add(k, 5);
    for (const f of lighthouseFins) melt(tube(x, y, z, f), 0.06, 5);
    if (material() === 5 && dist() < 0.05) {
      // Pale belly along the outer edge and under the jaw, furrows on the snout, dots over the back.
      paint(min(line(u, w, -0.5, -0.22, 0.02, -0.46, 0.09), line(u, w, 0.02, -0.46, 0.34, -0.5, 0.09), line(u, w, -0.76, 0.24, -0.66, 0.68, 0.07)), 6);
      paint(min(line(u, w, -0.2, -0.16, 0.24, -0.32, 0.016), line(u, w, -0.1, -0.02, 0.26, -0.24, 0.016)), 6);
      for (const [a, b] of lighthouseSpots) paint(hypot(u - a, w - b) - 0.034, 7);
    }
  }
  return max(smax(dist(), d - 0.05, 0.03), -z);
}, { step: 0.5, defaults: { rock: '#2e2a26' } });

// --- Dwarf Factory: Kraken -----------------------------------------------------------------------------------
// An octopus cast into a tall black key: a long head beaded with pearls lies across the top, thick arms loop down over the near corner. Corals and a sunken helmet around it.

const krakenOldKey = (x, y, z) => cap(x, y, z, 0.68, 0.12, 0, 1.3);
const krakenOldView = lighthouseLook(0.9);
const krakenOldRun = (list, sunk) => krakenOldView.run(krakenOldKey, list, sunk);
const krakenOldHead = krakenOldRun([-0.62, 0.38, 0.22, -0.42, 0.38, 0.31, -0.2, 0.28, 0.32, 0.04, 0.1, 0.25, 0.24, -0.04, 0.19, 0.42, -0.16, 0.2], 0.85);
const krakenOldArms = [
  [0.4, -0.14, 0.18, 0.62, -0.1, 0.15, 0.88, -0.1, 0.14, 1.06, -0.24, 0.125, 1.02, -0.44, 0.115, 0.84, -0.48, 0.1, 0.74, -0.36, 0.08],
  [0.4, -0.2, 0.17, 0.48, -0.42, 0.15, 0.56, -0.66, 0.13, 0.76, -0.74, 0.12, 0.94, -0.66, 0.1],
  [0.26, -0.14, 0.18, 0.28, -0.4, 0.17, 0.16, -0.64, 0.16, -0.12, -0.72, 0.15, -0.38, -0.6, 0.13, -0.44, -0.38, 0.1],
  [-0.7, -0.74, 0.1, -0.46, -0.94, 0.12, -0.14, -1.03, 0.13, 0.2, -0.98, 0.13, 0.44, -0.92, 0.11],
  [0.06, 0.4, 0.1, 0.32, 0.28, 0.11, 0.5, 0.42, 0.1, 0.7, 0.36, 0.085, 0.84, 0.14, 0.07],
].map((l) => krakenOldRun(l, 0.7));
const krakenOldCoral = [[-1.04, 0.04, 0.06, -0.86, 0.02, 0.08, -0.8, -0.2, 0.07], [-0.72, -0.12, 0.08, -0.64, -0.36, 0.1]].map((l) => krakenOldRun(l, 0.9));
const krakenOldBuds = krakenOldRun([-0.3, 0.8, 0.09, 0.02, 0.7, 0.14], 0.9), krakenOldStalk = krakenOldRun([0.02, 0.76, 0.05, 0.06, 0.94, 0.05], 0.2), krakenOldHelm = krakenOldRun([0.42, 0.62, 0.13], 0.6), krakenOldGold = krakenOldRun([0.82, 0.02, 0.07, 0.68, 0.16, 0.08], 0.8);
const krakenOldEye = krakenOldRun([0.18, -0.2, 0.085, 0.42, 0.04, 0.085], 0.5), krakenOldGlint = krakenOldRun([-0.92, 0.35, 0.022, -0.6, -0.05, 0.022, -0.3, -0.42, 0.022], 0.0);

model('17c46801', 'Dwarf Factory', 'Kraken', 'body crown pearl deep weed coral stem bud helmet gold eye glint arm', { crown: 'body', arm: 'body', stem: 'coral', bud: 'arm', gold: 'stem' }, (x, y, z) => {
  const d = krakenOldKey(x, y, z);
  if (d > 0.3) return d;
  begin();
  add(d + 0.1, 3);
  const u = krakenOldView.u(x, y), w = krakenOldView.w(x, y, z);
  // Weed on the left wall and along the foot.
  if (d < 0 && (hypot(u + 0.98, w + 0.3) < 0.34 || z < 0.2)) { paint(-1, 4); swell(0.08 * noise(x * 11, y * 11, z * 11, 4)); }
  for (let i = krakenOldArms.length - 1; i >= 0; i--) {
    const a = tube(x, y, z, krakenOldArms[i]);
    if (i > 2) add(a, 12); else melt(a, 0.05, 0);
    if (a < 0.05 && i < 3) paint(max(-0.035 - d + 0.07 * noise(x * 9, y * 9, z * 9, 6), a - 0.04), 1);
  }
  for (const l of krakenOldCoral) add(tube(x, y, z, l), l === krakenOldCoral[0] ? 6 : 5);
  for (let i = 0; i < 8; i += 4) add(ball(x - krakenOldBuds[i], y - krakenOldBuds[i + 1], z - krakenOldBuds[i + 2], krakenOldBuds[i + 3]), i ? 7 : 5);
  add(tube(x, y, z, krakenOldStalk), 6);
  add(ball(x - krakenOldHelm[0], y - krakenOldHelm[1], z - krakenOldHelm[2], 0.12), 8);
  add(tube(x, y, z, krakenOldGold), 9);
  const h = tube(x, y, z, krakenOldHead);
  melt(h, 0.06, 0);
  if (h < 0.05) {
    // Pearls in rows that bulge with the head and thin out towards the arms.
    const a = u * 0.9 - w * 0.44 + 0.32, b = (u * 0.44 + w * 0.9 - 0.18) / (0.36 - 0.2 * smooth(0, 0.8, a)), i = round(b / 0.42), k = a / 0.17 + (i & 1) * 0.5, g = hypot((k - round(k)) * 0.17, (b - i * 0.42) * 0.3);
    paint(abs(b + 0.1) - 0.75, 1);
    if (a > -0.5 && a < 0.72 && g < 0.03) { swell(0.012); paint(-1, 2); }
  }
  for (let i = 0; i < 8; i += 4) {
    const a = x - krakenOldEye[i], b = y - krakenOldEye[i + 1], c = z - krakenOldEye[i + 2];
    melt(hypot(a, b, c) - 0.11, 0.05, 0);
    add(ball(a - 0.02, b + 0.03, c - 0.06, 0.08), 10);
    paint(ball(a - 0.03, b + 0.07, c - 0.13, 0.04), 3);
  }
  add(tube(x, y, z, krakenOldGlint), 11);
  return max(smax(dist(), d - 0.05, 0.03), -z);
}, { step: 0.65, defaults: { deep: '#15141a', glint: '#f2f4f8', helmet: { c: '#b8bcc4', metal: true }, eye: '#d8303c' } });

// --- Dwarf Factory: The Panzer II ----------------------------------------------------------------------------
// A stubby tank with a round turret drives over sand towards the near corner of a clear key. The foot of the key is crackled resin; the glass is cut open towards the viewer.

/** Walls of glass that are left once the near half is taken away, with a bright cut edge. */
const panzerGlass = (x, y, z, shell, m, low = 0.42) => {
  const cut = (z - 0.62) * C - y * 0.54 + x * 0.34;
  if (z < low - 0.1) return;
  add(max(shell, -shell - 0.05, cut, low - z), m);
  add(max(hypot(shell + 0.03, cut) - 0.035, low - z), m);
};
const panzerReef = [[0.5, 0.46, 0.09, 0.74, 0.2, 0.11, 0.8, -0.08, 0.11, 0.7, -0.3, 0.12], [-0.86, 0.14, 0.09, -0.9, -0.08, 0.1, -0.8, -0.24, 0.09]];

model('e798d4fb', 'Dwarf Factory', 'The Panzer II', 'body crack sand reef hull turret trim gun muzzle track hatch mark growth scrap wall glass', { crack: 'body', reef: 'sand', turret: 'hull', trim: 'hull', mark: 'trim', muzzle: 'gun', wall: 'body' }, (x, y, z) => {
  const shell = cap(x, y, z, 0.7, 0.12, 0, 1.3);
  if (shell > 0.3) return shell;
  begin();
  panzerGlass(x, y, z, shell, 15);
  // The far wall is painted like the foot, the one beside it is left dark.
  if (material() === 15 && z > 0.5 && z < 1.08 && shell < -0.02) { if (y > 0.5 && x > -0.6) paint(-1, 14); else if (x < -0.5 && y > -0.2) paint(-1, 9); }
  const p = 0.7071 * (x + y), q = 0.7071 * (y - x), ap = abs(p);
  const top = 0.5 + 0.05 * noise(x * 3, y * 3, 1, 5);
  add(smax(shell, z - top, 0.05), 0);
  for (const r of panzerReef) for (let i = 0; i < r.length - 3; i += 3) melt(limb(p, q, z, r[i], r[i + 1], 0.5, r[i + 3], r[i + 4], 0.5, r[i + 2], r[i + 5]), 0.06, 3);
  if (dist() < 0.05 && (material() === 0 || material() === 3)) {
    const s = abs(x) > abs(y) ? y + 4 : x;
    if (material() === 3) swell(0.03 * noise(x * 12, y * 12, z * 12, 3));
    else if (z > 0.33 + 0.12 * noise(s * 5, z * 5, 1, 7)) { paint(-1, 2); swell(0.035 * noise(x * 13, y * 13, z * 13, 3)); }
    else if (lighthouseCell(s * 4.2, z * 5, 4) < 0.1) paint(-1, 1);
  }
  if (z < 0.42) return max(dist(), -z);
  // Tracks: rounded belts with bars across, road wheels on the outside.
  const Q = q - 0.02, b = smax(rect(Q, z - 0.64, 0.58, 0.18, 0.17), abs(ap - 0.42) - 0.13, 0.04);
  if (b < 0.1) {
    add(b - 0.018 * sin((abs(z - 0.64) > 0.1 ? Q : Q + z) * 42), 9);
    if (material() === 9 && ap > 0.5) paint(max(rect(Q, z - 0.63, 0.44, 0.08, 0.07), 0.13 - hypot((Q + 0.6) % 0.22 - 0.11, z - 0.63) - 0.06), 6);
  }
  // Hull with a sloping nose, mudguards over the inner half of the tracks, two towing prongs.
  const hull = smax(box(p, Q, z - 0.68, 0.31, 0.5, 0.19, 0.03), -Q * 0.6 + (z - 0.6) * 0.8 - 0.36, 0.03);
  add(hull, 4);
  add(smax(rect(ap - 0.36, Q - 0.03, 0.075, 0.47, 0.03), abs(z - 0.85) - 0.03, 0.02), 4);
  add(limb(ap, Q, z, 0.2, -0.44, 0.66, 0.2, -0.62, 0.55, 0.075, 0.055), 4);
  if (z > 0.62) for (const [a, c] of [[0.24, -0.38], [0.36, -0.3], [0.36, 0.02], [0.36, 0.3]]) add(ball(ap - a, Q - c, z - 0.87 + (a < 0.3 ? 0.13 : 0), 0.035), 6);
  // Turret, a dome with a stripe round its foot; the hatch sits on its left shoulder.
  const T = q - 0.1, dome = egg(p, T, z - 0.86, 0.37, 0.37, 0.36);
  add(max(dome, 0.84 - z), 5);
  if (material() === 5) paint(abs(z - 0.94) - 0.025, 6);
  const h = p + 0.12, k = T - 0.08, o = z - 1.17 - 0.3 * h + 0.3 * k, r = hypot(h, k);
  add(smax(r - 0.17, abs(o) - 0.07, 0.02), 10);
  if (material() === 10 && r < 0.12) paint(-1, max(abs(h) - 0.04, abs(k + 0.02) - 0.05) < 0 ? 10 : 11);
  // A black mantlet and a short, fat barrel.
  add(box(p - 0.03, T + 0.31, z - 1.02, 0.1, 0.09, 0.1, 0.03), 7);
  add(limb(p, T, z, 0.03, -0.34, 1.0, 0.04, -0.62, 0.92, 0.075, 0.08), 8);
  paint(ball(p - 0.04, T + 0.7, z - 0.9, 0.055), 7);
  // Two round growths behind the turret, crossed scrap in the sand at the near corner.
  add(egg(p - 0.12, q - 0.66, z - 0.88, 0.13, 0.1, 0.13), 12);
  add(egg(p + 0.1, q - 0.72, z - 0.84, 0.11, 0.1, 0.12), 12);
  for (const e of [-1, 1]) add(limb(p, q, z, -0.13 * e, -0.86, 0.5, 0.13 * e, -0.78, 0.6, 0.032, 0.032), 13);
  add(limb(p, q, z, 0, -0.9, 0.5, 0, -0.76, 0.62, 0.032, 0.032), 13);
  return max(dist(), shell - 0.02, -z);
}, { step: 0.65, defaults: { glass: '#cfd6da', track: '#3a3836', gun: '#1b1a1e', hatch: '#1f1d20', scrap: '#34343a', growth: '#5a3c2c' } });

// --- Dwarf Factory: The Anura Fruit --------------------------------------------------------------------------
// A slice of fruit under clear resin: rind round the sides, a slope of pulp on top. A little frog lolls in a swimming ring, a second one dives in at the near corner.

const anuraPeelTop = (y) => 0.52 + 0.3 * (y + 0.8);

model('1e5b55de', 'Dwarf Factory', 'The Anura Fruit', 'body rim pulp face skin frill ring eye glass diver', { rim: 'pulp', frill: 'skin', ring: 'skin', diver: 'face' }, (x, y, z) => {
  const shell = smax(cap(x, y, z, 0.7, 0.12, 0, 1.65), z - 1.34 - 0.22 * y, 0.08);
  if (shell > 0.3) return shell;
  begin();
  panzerGlass(x, y, z, shell, 8, 0.6);
  if (y > 0.4 && abs(x) < 0.78 && z < 1.3 && material() === 8 && shell < -0.01) paint(-1, 0);
  const t = anuraPeelTop(y);
  add(smax(shell, (z - t) * 0.95, 0.06), 2);
  if (dist() < 0.05) {
    // Rind outside, a rim line, pulp inside it: the line runs round the top and dips low across the front.
    const e = z > t - 0.06 && shell < -0.02 ? min(0.7 - abs(x), 0.68 - y, y + 2) : y < -0.7 && abs(y) > abs(x) - 0.02 ? min(z - 0.32, (0.86 - abs(x)) + 0.3 * (z - 0.4)) : y > 0.5 && abs(y) > abs(x) ? -1 : z - 0.36 - 0.7 * max(0, y + 0.74);
    if (e < 0) paint(-1, 0); else if (e < 0.055) { paint(-1, 1); swell(0.015); }
    else if (z > t - 0.1) swell(0.05 * noise(x * 4.5, y * 4.5, 1, 4) + 0.03 * smooth(0.36, 0.1, hypot(x + 0.46, y + 0.5)) * sin(26 * hypot(x + 0.5, y + 0.44)));
  }
  const b = y - 0.1, c = z - anuraPeelTop(0.1), V = b * 0.958 + c * 0.287, n = c * 0.958 - b * 0.287, X = (x + 0.02) * 0.9 + V * 0.436, v = V * 0.9 - (x + 0.02) * 0.436, ax = abs(X);
  if (n > -0.15 && n < 0.8) {
    add(hypot(disc(X, v + 0.03, 0.46, 0.43), n - 0.03) - 0.135, 6);
    // Belly and legs hang out over the front of the ring.
    add(egg(X, v + 0.16, n - 0.12, 0.23, 0.2, 0.2), 3);
    const leg = tube(ax, v, n, [0.16, -0.3, 0.12, 0.08, 0.36, -0.26, 0.2, 0.08, 0.32, -0.42, 0.2, 0.055]);
    add(leg, 4);
    for (const s of [0.22, 0.32, 0.42]) melt(limb(ax, v, n, 0.32, -0.42, 0.2, s, -0.5, 0.16, 0.045, 0.035), 0.02, 4);
    // Frill behind the head, arms resting on the ring.
    const a = atan2(v - 0.26, X), f = hypot(X, (v - 0.26) * 1.1);
    add(smax(f - 0.35 - 0.025 * sin(a * 13), abs(n - 0.24) - 0.07, 0.05), 5);
    add(tube(ax, v, n, [0.24, 0.14, 0.26, 0.08, 0.4, 0.06, 0.26, 0.075, 0.33, -0.06, 0.24, 0.06]), 4);
    for (const s of [0.22, 0.32, 0.42]) melt(limb(ax, v, n, 0.33, -0.05, 0.24, s, -0.14, 0.21, 0.045, 0.035), 0.02, 4);
    // Head: wide, smooth and flat, eyes far apart.
    add(egg(X, v - 0.22, n - 0.36, 0.32, 0.24, 0.2), 3);
    melt(ball(ax - 0.19, v - 0.28, n - 0.44, 0.1), 0.08, 3);
    add(ball(ax - 0.2, v - 0.24, n - 0.52, 0.055), 7);
  }
  // The diver: a round back above a frilled collar.
  const g = x - 0.5, h = y + 0.44, k = z - anuraPeelTop(-0.44), r = hypot(g, h);
  if (r < 0.45) {
    const a = atan2(h, g);
    add(smax(r - 0.27 - 0.02 * sin(a * 11), abs(k - 0.03) - 0.05, 0.04), 5);
    add(egg(g, h, k - 0.08, 0.235, 0.235, 0.24), 9);
    if (material() === 9) paint(k - 0.15 + 0.03 * sin(a * 5), 4);
    melt(ball(g + 0.12, abs(h - 0.02) - 0.08, k - 0.26, 0.065), 0.05, 9);
  }
  return max(dist(), shell - 0.02, -z);
}, { step: 0.65, defaults: { eye: '#1c181a', glass: '#dfe6e0' } });

// --- Dwarf Factory: The Anura 2.0 ----------------------------------------------------------------------------
// A frog with heavy eyelids sits on a cloven lily pad in a tall clear key, licking its lips. A little salamander climbs out of the weed at the near corner; more pads float all round.

// Pads on the water: across, away, half width, half depth, where the slit points.
const anuraPondPads = [[0.62, -0.1, 0.17, 0.15, 2.4], [0.62, 0.32, 0.17, 0.14, 4], [-0.56, 0.42, 0.15, 0.13, 5], [-0.42, 0.0, 0.11, 0.09, 1], [-0.34, -0.2, 0.08, 0.07, 1]];
// Pads against the walls: along, up, half width, half height, slit.
const anuraPondRight = [[-0.56, 0.24, 0.24, 0.17, 4.2], [0.06, 0.4, 0.3, 0.2, 5.2], [0.62, 0.22, 0.24, 0.2, 1]], anuraPondFront = [[-0.64, 0.38, 0.27, 0.22, 5.2], [-0.16, 0.15, 0.24, 0.16, 1], [0.14, 0.46, 0.16, 0.12, 4], [0.6, 0.2, 0.28, 0.19, 2.6]];
const anuraPondLeaf = (p, q, l) => { let best = 9; for (const [a, b, c, d, t] of l) { const u = p - a, v = q - b, e = max(disc(u, v, c, d), 0.018 - (u * cos(t) + v * sin(t) > 0 ? abs(v * cos(t) - u * sin(t)) : 9)); if (e < best) best = e; } return best; };
const anuraPondNewt = [0.38, -0.44, 0.9, 0.045, 0.27, -0.54, 0.99, 0.08, 0.14, -0.67, 1.03, 0.1, 0.08, -0.81, 0.96, 0.095, 0.18, -0.94, 0.82, 0.055];

model('84caf833', 'Dwarf Factory', 'The Anura 2.0', 'body pad edge vein crown face chin eye pupil back tongue newt weed stick glass mouth', { edge: 'pad', vein: 'pad', face: 'crown', back: 'crown', stick: 'pad' }, (x, y, z) => {
  const shell = cap(x, y, z, 0.7, 0.05, 0, 1.3);
  if (shell > 0.3) return shell;
  begin();
  panzerGlass(x, y, z, shell, 14, 0.55);
  add(smax(shell, z - 0.6, 0.03), 0);
  const p = 0.7071 * (x + y), q = 0.7071 * (y - x);
  if (dist() < 0.13) {
    const flat = z > 0.56 && shell < -0.03, e = flat ? anuraPondLeaf(p, q, anuraPondPads) : x > abs(y) ? anuraPondLeaf(y, z, anuraPondRight) : y < -abs(x) ? anuraPondLeaf(x, z, anuraPondFront) : 9;
    if (e < 0) { swell((flat ? 0.045 : 0.03) * smooth(0, -0.03, e)); paint(-1, e > -0.04 ? 2 : 1); }
  }
  if (z < 0.5) return max(dist(), -z);
  // The big pad: a slit towards the viewer, ribs from the middle.
  const P = p - 0.03, L = q - 0.26, r = hypot(P, L), a = atan2(P, -L);
  if (r < 0.65 && z < 0.9) {
    add(smax(max(r - 0.57, 0.03 - (L < 0 ? abs(P + 0.02) : 9)), abs(z - 0.66) - 0.045, 0.02), 1);
    if (material() === 1 && dist() < 0.04) { paint(0.51 - r, 2); if (r < 0.51) paint(max(abs(a / 0.4 - round(a / 0.4)) * 0.4 * r - 0.016, r - 0.44), 3); }
  }
  // Head: hood of colour above, bare face, a pale pouch of a chin; the shoulders show at either side.
  const H = z - 0.98, Q = q - 0.22, v = Q * 0.84 + H * 0.54, n = H * 0.84 - Q * 0.54, u = p - 0.02, U = u - 0.03, au = abs(U);
  const head = egg(u, v - 0.04, n, 0.3, 0.33, 0.29);
  if (head < 0.4) {
    add(egg(abs(u) - 0.27, v - 0.03, n + 0.12, 0.12, 0.15, 0.13), 9);
    add(egg(u + 0.02, v + 0.22, n - 0.04, 0.25, 0.19, 0.2), 6);
    add(head, 4);
    melt(egg(U, v + 0.09, n - 0.24, 0.17, 0.1, 0.1), 0.06, 5);
    const lip = v + 0.13 - 1.5 * U * U;
    if (n > 0 && dist() < 0.05 && material() > 3 && material() < 7) {
      paint(lip, 6); paint(max(-lip, disc(U, v + 0.04, 0.21, 0.19)), 5);
      if (au < 0.22) paint(abs(lip) - 0.02, 15);
    }
    // Eyes half shut, looking down and inwards.
    add(ball(au - 0.13, v - 0.045, n - 0.235, 0.1), 7);
    if (material() === 7) { paint(0.06 - (v - 0.045), 5); paint(hypot(au - 0.1, v + 0.005) - 0.038, 8); }
    add(limb(U, v, n, 0.17, -0.1, 0.27, 0.225, 0.0, 0.25, 0.045, 0.04), 10);
  }
  // Weed and salamander, a pale stick along the left.
  const w = hypot(p - 0.1, q + 0.8, z - 0.62);
  if (w < 0.55) {
    const s = atan2(q + 0.8, p - 0.1);
    add((w - 0.25 - 0.05 * sin(s * 7) * sin(z * 17 + s * 3)) * 0.7, 12);
    add(tube(p, q, z, anuraPondNewt), 11);
    add(limb(p, q, z, 0.12, -0.7, 1.01, -0.2, -0.68, 0.9, 0.06, 0.04), 11);
  }
  add(limb(p, q, z, -0.8, 0.14, 0.64, -0.38, -0.5, 0.64, 0.075, 0.03), 13);
  return max(dist(), shell - 0.03, -z);
}, { step: 0.55, defaults: { eye: '#f6f2ea', pupil: '#1b181c', glass: '#dde4ea', mouth: '#6a2a20', tongue: '#a8402c' } });

// --- Dwarf Factory: The Curiosity Bottle ---------------------------------------------------------------------
// A square, pillowy bottle with a cork in its far edge. A heavy-browed face is pressed into the glass, looking off to the right; every bottle is painted as somebody else.

model('5ac0b64e', 'Dwarf Factory', 'The Curiosity Bottle', 'body neck cork', { neck: 'body' }, (x, y, z) => {
  begin();
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  add(smax(box(x, y, z - 0.42, 1.02, 1.0, 0.66, 0.42), n - 0.6, 0.3), 0);
  // The mouth of the bottle leans back over the far edge.
  const a = (y - 0.72) * 0.5 + (z - 0.98) * 0.866, b = (y - 0.72) * 0.866 - (z - 0.98) * 0.5, r = hypot(x + 0.04, b);
  if (r < 0.6 && a > -0.4) {
    melt(smax(r - 0.27, abs(a) - 0.16, 0.05), 0.12, 1);
    add(hypot(r - 0.29, a - 0.06) - 0.05, 1);
    add(hypot(r - 0.29, a - 0.16) - 0.055, 1);
    add(smax(r - 0.25, abs(a - 0.2) - 0.16, 0.05), 2);
    if (material() === 2 && dist() < 0.04) swell(0.03 * (noise(x * 14, y * 14, z * 14, 3) - 0.5));
  }
  if (n > 0.1 && v < 0.85) {
    // One long brow over both eyes, a fold at the left cheek, the nose between.
    melt(tube(x, v, n, [-0.56, 0.32, 0.36, 0.1, -0.2, 0.42, 0.46, 0.15, 0.18, 0.43, 0.49, 0.15, 0.4, 0.38, 0.5, 0.12, 0.68, 0.5, 0.38, 0.1]), 0.22, 0);
    carve(egg(x - 0.02, v - 0.2, n - 0.66, 0.24, 0.09, 0.1), 0.08);
    carve(egg(x - 0.66, v - 0.28, n - 0.54, 0.14, 0.08, 0.1), 0.08);
    melt(egg(x + 0.18, v + 0.18, n - 0.48, 0.32, 0.26, 0.15), 0.1, 0);
    melt(egg(x - 0.8, v + 0.02, n - 0.3, 0.14, 0.24, 0.15), 0.1, 0);
    melt(limb(x, v, n, 0.36, 0.26, 0.56, 0.46, -0.02, 0.66, 0.07, 0.11), 0.06, 0);
    melt(ball(x - 0.32, v + 0.05, n - 0.58, 0.08), 0.04, 0);
    // Pursed lips and a round chin.
    melt(egg(x - 0.46, v + 0.21, n - 0.58, 0.17, 0.055, 0.09), 0.03, 0);
    melt(egg(x - 0.48, v + 0.32, n - 0.55, 0.15, 0.06, 0.09), 0.03, 0);
    melt(egg(x - 0.5, v + 0.56, n - 0.42, 0.19, 0.14, 0.14), 0.08, 0);
    carve(limb(x, v, n, -0.62, 0.12, 0.64, -0.5, -0.44, 0.6, 0.05, 0.04), 0.08);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { cork: { c: ['#a8441c', '#c86a34'], mix: 'spots', scale: 2 } } });

// --- Dwarf Factory: The Underworld ---------------------------------------------------------------------------
// A black key whose top is a square skull with a narrower jaw: deep oblong sockets in scalloped frames, a slit nose, a clenched row of teeth. Bright enamel in curls and dots covers it.

model('5e1a2258', 'Dwarf Factory', 'The Underworld', 'body skull frame socket', { skull: 'body', socket: 'body' }, (x, y, z) => {
  const h = 0.87 + 0.04 * y, t = clamp(z / h), ax = abs(x), roof = (z - h) * 0.99;
  begin();
  // The skirt is as wide as any key; the top is cut to the outline of the skull, so the walls step in below the cheeks.
  const head = rect(x, y - lerp(0.31, 0.28, t), lerp(1, 0.8, t), lerp(0.69, 0.56, t), 0.1), jaw = rect(x, y + lerp(0.2, 0.18, t), lerp(1, 0.62, t), lerp(0.8, 0.62, t), 0.1);
  add(smax(smin(head, jaw, 0.03) * 0.93, roof, 0.05), 0);
  if (z > h - 0.18) {
    const top = max(roof, min(rect(x, y - 0.28, 0.77, 0.53, 0.1), rect(x, y + 0.18, 0.59, 0.59, 0.1)));
    if (z > h - 0.05) paint(top - 0.02, 1);
    if (dist() < 0.12) {
      // Scalloped frames round the eyes.
      const a = ax - 0.335, b = y - 0.27, f = rect(a, b, 0.18, 0.25, 0.08), s = abs(a) * 0.29 > abs(b) * 0.2 ? b : a;
      raise(max(f - 0.085 - 0.022 * cos(s * 38), 0.01 - f), 0.035, 2, 0.02);
      sink(f + 0.01, 0.16, 3, 0.02);
      // Nose: two leaning slits.
      sink(poly(ax, y, [0.015, -0.03, 0.05, -0.03, 0.13, -0.2, 0.1, -0.26, 0.015, -0.24]), 0.12, 3, 0.02);
      // The bite: one long line and the gaps between the teeth.
      sink(min(rect(x, y + 0.5, 0.64, 0.022, 0.01), rect(x, y + 0.5, 0.024, 0.11, 0.01), rect(ax - 0.29, y + 0.5, 0.024, 0.09, 0.01)), 0.1, 3, 0.015);
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { socket: '#141316' } });

// --- MOZIcaps: Hakarri -----------------------------------------------------------------------------
// A plain, boxy key with softly rounded corners and hardly any taper: clouds of white in clear, colored resin.

const hakarriKey = (x, y, z) => {
  const t = clamp(z / 1.12), w = 1 - 0.17 * t * t - 0.03 * t, r = 0.17 + 0.05 * t, a = abs(x) - w + r, b = abs(y - 0.03 * t) - w + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93, u = x / 0.8;
  return smax(smax(side, z - 1.12 + 0.05 * (1 - min(1, u * u)), 0.12), -z, 0.04);
};

model('ae7c7831', 'MOZIcaps', 'Hakarri', 'body window', { window: 'body' }, (x, y, z) => {
  begin();
  add(hakarriKey(x, y, z), 0);
  paint(max(rect(x, y - 0.03, 0.66, 0.68, 0.12), 0.94 - z), 1);
  return dist();
}, { step: 0.8 });

// --- Goldenstar Keycap: Monkey King Reborn ---------------------------------------------------------------
// A calm, heavy-browed face asleep in a great mane: tufts of fur curl away from it on all sides and run down
// the front like a beard. The two ends of a golden circlet roll up over the brow.

const MONKEY_CIRCLET = [0.35, 0.86, 0.6, 0.055, 0.25, 0.82, 0.58, 0.06, 0.2, 0.94, 0.56, 0.07, 0.32, 1.05, 0.52, 0.075, 0.48, 0.99, 0.54, 0.08, 0.52, 0.83, 0.58, 0.09, 0.58, 0.66, 0.58, 0.095, 0.7, 0.46, 0.48, 0.085];

model('295b93c0', 'Goldenstar Keycap', 'Monkey King Reborn', 'body tuft face crease circlet fang', { tuft: 'body', circlet: 'body', fang: 'face', crease: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.3, 1.2, 0.26, 0.3), 0);
  melt(egg(x, y - 0.32, z - 0.66, 0.88, 0.74, 0.58), 0.2, 0);
  if (dist() > 0.5) return dist() - 0.25;
  // Fur: rows of tufts, each a bundle of curling ridges.
  const w = v - 0.16, r = hypot(x, w), a = atan2(x, w);
  if (n > -0.2) melt(hypot(r - 0.86, n - 0.26) - 0.15, 0.16, 0);
  if (dist() < 0.16) {
    const t = r * 3.6 + 0.3 * sin(a * 7 + 1), row = floor(t), f = t - row, g = sin(a * 21 + 4.5 * (r - 0.6) * sin(a) + 1.5 * sin(r * 9 + 2 * sin(a * 4)) + row * 2.1), k = smooth(0.55, 0.75, r) * smooth(0.0, 0.3, z);
    swell(k * (0.032 * g + 0.055 * f * f - 0.03));
    if (g > -0.3 && f > 0.2) paint(-1, 1);
  }
  if (n > 0) {
    add(smax(egg(x, w, n - 0.18, 0.86, 0.84, 0.42), max(ax * 0.94 + w * 0.34, ax * 0.84 - w * 0.54, w + 0.06, -w - 0.02) - 0.6, 0.07), 2);
    if (r < 0.75) {
      // Brows, eyelids, a broad nose.
      melt(tube(ax, w, n, [0.06, 0.2, 0.63, 0.07, 0.26, 0.33, 0.6, 0.1, 0.52, 0.24, 0.46, 0.07]), 0.05, 2);
      melt(limb(x, w, n, 0, 0.24, 0.6, 0, -0.04, 0.76, 0.08, 0.12), 0.05, 2);
      melt(egg(ax - 0.15, w + 0.07, n - 0.64, 0.11, 0.09, 0.11), 0.04, 2);
      melt(egg(ax - 0.3, w - 0.12, n - 0.5, 0.18, 0.09, 0.12), 0.02, 2);
      add(tube(ax, w, n, [0.14, 0.09, 0.61, 0.026, 0.3, 0.045, 0.61, 0.034, 0.47, 0.07, 0.52, 0.024]), 3);
      // Cheekbones and a wide mouth pulled down at the ends.
      melt(egg(ax - 0.42, w + 0.12, n - 0.42, 0.18, 0.13, 0.16), 0.06, 2);
      melt(egg(x, w + 0.37, n - 0.42, 0.34, 0.18, 0.22), 0.05, 2);
      add(tube(ax, w, n, [0, -0.33, 0.645, 0.022, 0.16, -0.325, 0.635, 0.026, 0.31, -0.375, 0.53, 0.022]), 3);
      melt(egg(x, w + 0.43, n - 0.56, 0.21, 0.065, 0.1), 0.03, 2);
      add(tube(ax, w, n, [0.22, -0.11, 0.6, 0.012, 0.34, -0.2, 0.55, 0.016]), 3);
      add(egg(x + 0.25, w + 0.375, n - 0.6, 0.05, 0.06, 0.05), 5);
      if (w > 0.36) paint(max(abs(w - 0.45 + 0.3 * x * x) - 0.014, ax - 0.2), 3);
    }
    add(tube(ax, v, n, MONKEY_CIRCLET), 4);
  }
  return dist();
}, { step: 0.62 });

// --- Goldenstar Keycap: Avari ----------------------------------------------------------------------------
// A squat monster that is nearly all mouth: a small scowling face leans out over a crescent of pebble teeth
// and a fat rolled lip, a curved tusk on either side. Bubbles swarm at both corners, warts down the front.

const AVARI_TEETH = [[-0.56, -0.2, 0.09], [-0.42, -0.31, 0.075], [-0.27, -0.33, 0.1], [-0.1, -0.42, 0.075], [0.04, -0.37, 0.085], [0.21, -0.4, 0.105], [0.37, -0.31, 0.08], [0.49, -0.26, 0.085]];
const AVARI_BUBBLES = [
  [-0.56, 0.62, 0.1], [-0.72, 0.7, 0.12], [-0.86, 0.6, 0.1], [-0.6, 0.8, 0.1], [-0.78, 0.86, 0.11], [-0.92, 0.76, 0.09], [-0.5, 0.48, 0.07], [-0.66, 0.52, 0.075], [-0.46, 0.72, 0.075],
  [0.5, 0.74, 0.09], [0.64, 0.82, 0.115], [0.78, 0.74, 0.11], [0.9, 0.62, 0.1], [0.62, 0.66, 0.08], [0.76, 0.9, 0.09], [0.92, 0.8, 0.085], [0.95, 0.46, 0.08], [0.5, 0.88, 0.07],
];
const AVARI_WARTS = [[-0.72, -0.84, 0.1], [-0.52, -0.92, 0.07], [-0.24, -0.76, 0.075], [0.56, -0.7, 0.08], [0.2, -0.92, 0.06], [-0.92, -0.46, 0.07], [0.9, -0.5, 0.07], [0.78, -0.94, 0.06]];

model('711ec669', 'Goldenstar Keycap', 'Avari', 'body lip face eye tooth tusk bubble wart maw', { lip: 'body', face: 'body', tusk: 'tooth', wart: 'bubble' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.22, 1.16, 0.32, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.35;
  // Lumpy hide, folds sagging below the lip.
  if (dist() < 0.1) swell(0.05 * noise(x * 6, y * 6, z * 6, 4) - 0.02 + (v < -0.4 && n > -0.3 && z > 0.12 ? 0.02 * sin((v + 0.5 * x * x + 0.1 * sin(x * 5)) * 17) : 0));
  if (n > -0.1) {
    // The gape, then the lip that runs round under it.
    carve(max(disc(x, v - 0.14, 0.88, 0.58), 0.1 - n), 0.05, 8);
    add(tube(ax, v, n, [0.98, 0.22, 0.16, 0.12, 0.9, -0.14, 0.34, 0.15, 0.56, -0.46, 0.42, 0.16, 0, -0.6, 0.45, 0.16]) - 0.01 * sin(atan2(x, v - 0.3) * 19), 1);
    // Forehead and shoulders of the small face; two flaps of skin part over the crown.
    melt(egg(x, v - 0.72, n - 0.12, 0.62, 0.42, 0.36), 0.08, 2);
    if (v > 0.3) add(tube(ax, v, n, [0.05, 0.6, 0.5, 0.12, 0.18, 0.8, 0.46, 0.14, 0.36, 0.98, 0.26, 0.09]), 2);
    melt(egg(x, v - 0.32, n - 0.3, 0.54, 0.44, 0.32), 0.05, 2);
    if (dist() < 0.05 && v > 0.1) swell(0.03 * noise(x * 9, v * 9, 1, 8));
    if (disc(x, v - 0.2, 0.66, 0.62) < 0.1) {
      // Snout, hanging lip, nostrils.
      melt(egg(x, v - 0.02, n - 0.46, 0.53, 0.19, 0.22), 0.04, 2);
      melt(egg(x, v - 0.13, n - 0.64, 0.19, 0.13, 0.15), 0.03, 2);
      carve(egg(ax - 0.085, v - 0.09, n - 0.78, 0.045, 0.04, 0.07), 0.02, 8);
      add(tube(ax, v, n, [0, 0.0, 0.7, 0.022, 0.22, -0.02, 0.665, 0.026, 0.46, -0.11, 0.54, 0.022]), 8);
      // Eyes glare from under a knotted brow.
      carve(egg(ax - 0.27, v - 0.24, n - 0.64, 0.16, 0.1, 0.14), 0.03, 8);
      add(egg(ax - 0.26, v - 0.23, n - 0.56, 0.115, 0.085, 0.09), 3);
      add(tube(ax, v, n, [0.06, 0.27, 0.7, 0.065, 0.24, 0.38, 0.66, 0.08, 0.46, 0.38, 0.48, 0.07]), 2);
      melt(min(ball(x, v - 0.4, n - 0.64, 0.1), ball(x, v - 0.54, n - 0.6, 0.095), ball(ax - 0.17, v - 0.52, n - 0.56, 0.09), ball(ax - 0.42, v - 0.1, n - 0.5, 0.1)), 0.02, 2);
    }
    if (box(x, v + 0.31, n - 0.52, 0.68, 0.25, 0.13) < dist()) for (const [p, q, r] of AVARI_TEETH) add(egg(x - p, v - q, n - 0.52, r * 1.05, r * 1.25, r * 1.1), 4);
    // Tusks: the right one is the big one.
    if (box(ax - 0.78, v - 0.32, n - 0.58, 0.2, 0.52, 0.28) < dist()) add(x > 0 ? tube(x, v, n, [0.66, -0.06, 0.48, 0.12, 0.78, 0.12, 0.62, 0.15, 0.8, 0.36, 0.72, 0.12, 0.72, 0.6, 0.76, 0.07, 0.62, 0.76, 0.74, 0.02])
      : tube(-x, v, n, [0.74, 0.0, 0.42, 0.11, 0.86, 0.16, 0.54, 0.12, 0.87, 0.36, 0.6, 0.08, 0.8, 0.54, 0.62, 0.02]), 5);
    if (ax > 0.3 && v > 0.3) for (const [p, q, r] of AVARI_BUBBLES) if (p * x > 0) add(ball(x - p, v - q, n - 0.36 - 0.1 * (1 - abs(p)), r), 6);
    if (v < -0.3) for (const [p, q, r] of AVARI_WARTS) add(ball(x - p, v - q, n - 0.32, r), 7);
  }
  return dist();
}, { step: 0.6, defaults: { maw: '#1c1518', bubble: '#e8e4dc' } });

// --- Goldenstar Keycap: Libi -------------------------------------------------------------------------------
// A warty ogre with a lopsided grin: cut-off ears at the top corners, three cones on the forehead, one eye
// open and one screwed shut, and a fat tongue rolling out over the jaw and curling up at the tip.

const LIBI_MOUTH = [-0.66, 0.02, -0.5, -0.12, -0.3, -0.2, 0, -0.26, 0.3, -0.18, 0.5, -0.02, 0.68, 0.14, 0.66, -0.12, 0.44, -0.42, 0.14, -0.6, -0.2, -0.6, -0.46, -0.44];
const LIBI_UPPER = [[-0.53, -0.08, 0.05, 0.08], [-0.41, -0.12, 0.06, 0.12], [-0.27, -0.17, 0.075, 0.16], [-0.12, -0.2, 0.055, 0.08], [0.02, -0.21, 0.075, 0.14], [0.18, -0.18, 0.055, 0.08], [0.32, -0.12, 0.07, 0.13], [0.45, -0.04, 0.05, 0.08], [0.57, 0.06, 0.055, 0.1]];
const LIBI_LOWER = [[-0.45, -0.42, 0.075], [-0.31, -0.5, 0.09], [-0.13, -0.54, 0.095], [0.06, -0.54, 0.085]];
const LIBI_WARTS = [[-0.8, 0.2, 0.06], [-0.9, -0.12, 0.07], [-0.86, -0.42, 0.075], [-0.92, -0.66, 0.06], [-0.7, -0.72, 0.075], [-0.76, -0.94, 0.07], [-0.44, -0.9, 0.08], [-0.14, -0.78, 0.075], [-0.16, -0.98, 0.06], [0.16, -0.84, 0.06], [0.44, -0.9, 0.07], [0.9, 0.1, 0.06], [0.88, -0.86, 0.06], [-0.22, 0.62, 0.05], [0.14, 0.6, 0.05]];
const LIBI_TONGUE = [0.16, -0.38, 0.4, 0.12, 0.38, -0.42, 0.56, 0.16, 0.54, -0.58, 0.62, 0.17, 0.72, -0.68, 0.62, 0.17, 0.88, -0.56, 0.6, 0.16, 0.88, -0.38, 0.66, 0.15, 0.74, -0.32, 0.74, 0.12, 0.68, -0.42, 0.78, 0.08];

model('e47136b4', 'Goldenstar Keycap', 'Libi', 'body face cone ear dot eye tooth molar tongue wart maw', { face: 'body', ear: 'cone', dot: 'wart', molar: 'tooth', wart: 'cone' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.24, 1.18, 0.34, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (dist() < 0.08) swell(0.04 * noise(x * 7, y * 7, z * 7, 5) - 0.015);
  if (n > -0.3) {
    // Ears: short stumps sawn off flat, spotted across the cut.
    const e = egg((ax - 0.94) * 0.94 + (n - 0.2) * 0.34, v - 0.64, (n - 0.2) * 0.94 - (ax - 0.94) * 0.34, 0.2, 0.3, 0.22);
    add(smax(e, (n - 0.2) * 0.86 + (ax - 0.94) * 0.5 - 0.13, 0.04), 3);
    if (n > 0.1) paint(max(min(disc(ax - 0.92, v - 0.72, 0.055, 0.07), disc(ax - 0.98, v - 0.55, 0.045, 0.06)), 0.2 - n), 4);
  }
  if (n > 0) {
    melt(egg(x, v - 0.52, n - 0.2, 0.8, 0.46, 0.3), 0.1, 1);
    melt(egg(x + 0.02, v - 0.0, n - 0.3, 0.6, 0.3, 0.28), 0.06, 1);
    if (dist() < 0.05 && v > 0.1) swell(0.022 * sin((v + 1.2 * abs(ax - 0.02)) * 30) * smooth(0.95, 0.4, v));
    // The mouth, higher on the right.
    if (v < 0.3) carve(max(poly(x, v, LIBI_MOUTH), 0.16 - n), 0.04, 10);
    // Creases pull round the left corner of the grin and under the jaw.
    if (box(x + 0.35, v + 0.32, n - 0.38, 0.68, 0.62, 0.22) < dist()) add(min(tube(x, v, n, [-0.6, 0.14, 0.44, 0.05, -0.78, -0.04, 0.4, 0.06, -0.72, -0.36, 0.42, 0.065, -0.46, -0.64, 0.46, 0.07, -0.1, -0.7, 0.48, 0.08, 0.24, -0.68, 0.46, 0.08]), tube(x, v, n, [-0.72, 0.22, 0.34, 0.04, -0.93, -0.06, 0.3, 0.05, -0.84, -0.5, 0.34, 0.055, -0.54, -0.8, 0.38, 0.06])), 0);
    // The right cheek is bunched up in ribs.
    if (x > 0.5) melt(egg(x - 0.76, v - 0.1, n - 0.34, 0.2, 0.34, 0.16) - 0.03 * sin((v - 0.5 * x) * 44), 0.04, 0);
    // Brow, nose, nostrils.
    add(tube(ax, v, n, [0.07, 0.3, 0.62, 0.075, 0.3, 0.42, 0.58, 0.095, 0.58, 0.36, 0.42, 0.07]), 1);
    melt(egg(x, v - 0.09, n - 0.58, 0.25, 0.17, 0.17), 0.04, 1);
    melt(egg(ax - 0.3, v - 0.01, n - 0.52, 0.17, 0.12, 0.13), 0.04, 1);
    carve(egg(ax - 0.11, v - 0.06, n - 0.74, 0.07, 0.06, 0.09), 0.02, 10);
    // One eye open, the other a knot of folds.
    if (x < 0) { carve(egg(x + 0.37, v - 0.25, n - 0.58, 0.19, 0.1, 0.14), 0.03, 10); add(egg(x + 0.36, v - 0.24, n - 0.48, 0.15, 0.085, 0.09), 5); }
    else { melt(egg(x - 0.37, v - 0.23, n - 0.46, 0.17, 0.1, 0.11), 0.02, 1); add(tube(x, v, n, [0.2, 0.22, 0.58, 0.02, 0.37, 0.19, 0.585, 0.026, 0.54, 0.26, 0.5, 0.02]), 10); }
    if (box(x, v + 0.12, n - 0.46, 0.66, 0.3, 0.18) < dist()) for (const [p, q, r, h] of LIBI_UPPER) add(limb(x, v, n, p, q, 0.5 - 0.3 * p * p, p, q - h, 0.54 - 0.3 * p * p, r, 0.018), 6);
    if (box(x + 0.2, v + 0.5, n - 0.47, 0.36, 0.2, 0.12) < dist()) for (const [p, q, r] of LIBI_LOWER) add(ball(x - p, v - q, n - 0.47, r), 7);
    if (box(x - 0.55, v + 0.52, n - 0.55, 0.52, 0.36, 0.34) < dist()) add(tube(x, v, n, LIBI_TONGUE), 8);
    // Cones and warts.
    if (box(x, v - 0.78, n - 0.46, 0.7, 0.36, 0.3) < dist()) add(min(limb(x, v, n, -0.02, 0.74, 0.44, -0.02, 1.02, 0.66, 0.18, 0.02), limb(x, v, n, -0.5, 0.64, 0.38, -0.56, 0.84, 0.54, 0.13, 0.02), limb(x, v, n, 0.4, 0.62, 0.4, 0.44, 0.8, 0.55, 0.115, 0.02)), 2);
    for (const [p, q, r] of LIBI_WARTS) add(ball(x - p, v - q, n - 0.32 - (q > 0.5 ? 0.14 : 0), r), 9);
  }
  return dist();
}, { step: 0.6, defaults: { maw: '#1e1418', cone: '#e8e0d0' } });

// --- Goldenstar Keycap: Exocorn ------------------------------------------------------------------------
// A unicorn in an exosuit: a chamfered box with a clasp on its chin and a dial on each side, the visor
// flipped up to show a big-eyed face under a windswept fringe, two paws reaching out at the corners.

const EXOCORN_FRINGE = [
  [0.02, 0.46, 0.48, 0.15, 0.28, 0.5, 0.56, 0.17, 0.54, 0.38, 0.5, 0.14, 0.74, 0.16, 0.36, 0.04],
  [0.02, 0.38, 0.54, 0.13, 0.22, 0.34, 0.6, 0.12, 0.42, 0.22, 0.58, 0.04],
  [-0.03, 0.4, 0.54, 0.13, 0.0, 0.2, 0.62, 0.13, 0.1, 0.0, 0.6, 0.09, 0.06, -0.16, 0.56, 0.03],
  [-0.04, 0.46, 0.5, 0.15, -0.28, 0.46, 0.56, 0.16, -0.54, 0.34, 0.48, 0.13, -0.72, 0.12, 0.34, 0.04],
  [-0.04, 0.38, 0.55, 0.12, -0.2, 0.28, 0.6, 0.11, -0.3, 0.14, 0.58, 0.04],
];

model('adbf34eb', 'Goldenstar Keycap', 'Exocorn', 'body clasp visor lens face hair horn eye pupil paw pad disc back', {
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
      if (hair < 0.1) { hair = 9; for (const l of EXOCORN_FRINGE) hair = min(hair, tube(x, v, n, l)); }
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
}, { step: 0.7, defaults: { pupil: '#17151a', eye: '#58c0c8' } });

// --- Goldenstar Keycap: Hellboy -----------------------------------------------------------------------------
// The demon with the sawn-off horns: two flat stumps on a broad forehead, narrow eyes under a knotted brow,
// a long jaw with a heavy mouth turned down at the ends, thick curling sideburns and a stub of a beard.

const HELLBOY_BURNS = [0.94, 0.56, 0.02, 0.07, 0.94, 0.2, 0.14, 0.12, 0.92, -0.2, 0.2, 0.14, 0.84, -0.56, 0.24, 0.19, 0.66, -0.86, 0.28, 0.2];

model('18845460', 'Goldenstar Keycap', 'Hellboy', 'body horn hair beard eye lid lip', { hair: 'horn', beard: 'hair', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.16, 1.18, 0.34, 0.16), 0);
  if (dist() > 0.6) return dist() - 0.35;
  paint(0.5 - y, 2);
  if (n > -0.3) {
    // Sideburns: tufts combed back, curling up at the jaw.
    const b = tube(ax, v, n, HELLBOY_BURNS);
    if (b < 0.12) {
      const t = v * 3.6 + ax * 2.2 + 0.5 * sin(v * 5), f = t - floor(t), g = sin((v * 0.7 + ax * 1.5) * 24 + 2.2 * f);
      add((b - 0.075 * (1 - f) - 0.028 * g + 0.035) * 0.85, 2);
    } else add(b, 2);
  }
  if (n > 0) {
    // Long head: forehead, cheekbones, muzzle, chin.
    melt(smax(egg(x, v - 0.02, n - 0.06, 0.86, 1.16, 0.44), ax - 0.76, 0.12), 0.06, 0);
    melt(egg(x, v - 0.54, n - 0.2, 0.84, 0.4, 0.28), 0.1, 0);
    melt(egg(ax - 0.5, v + 0.08, n - 0.38, 0.2, 0.13, 0.15), 0.08, 0);
    carve(egg(ax - 0.6, v + 0.44, n - 0.62, 0.14, 0.26, 0.16), 0.08, 0);
    melt(egg(x, v + 0.48, n - 0.38, 0.4, 0.27, 0.22), 0.08, 0);
    melt(egg(x, v + 0.84, n - 0.34, 0.4, 0.2, 0.22), 0.08, 0);
    if (ax < 0.8 && v < 0.6) {
      // Eyes: slits in deep dark sockets.
      carve(egg(ax - 0.36, v - 0.1, n - 0.6, 0.23, 0.12, 0.16), 0.03, 5);
      add(egg(ax - 0.36, v - 0.09, n - 0.45, 0.17, 0.075, 0.1), 4);
      add(tube(ax, v, n, [0.07, 0.2, 0.62, 0.075, 0.28, 0.26, 0.64, 0.1, 0.62, 0.27, 0.42, 0.075]), 0);
      melt(egg(ax - 0.36, v + 0.06, n - 0.5, 0.18, 0.05, 0.07), 0.03, 0);
      // Two short furrows over the nose.
      carve(limb(ax, v, n, 0.07, 0.3, 0.68, 0.1, 0.46, 0.62, 0.022), 0.03, 0);
      // Nose.
      melt(limb(x, v, n, 0, 0.18, 0.62, 0, -0.12, 0.82, 0.08, 0.115), 0.05, 0);
      melt(egg(ax - 0.12, v + 0.14, n - 0.66, 0.085, 0.075, 0.09), 0.03, 0);
      carve(egg(ax - 0.07, v + 0.21, n - 0.72, 0.035, 0.03, 0.06), 0.02, 5);
      // Folds from the nose to the ends of the mouth.
      melt(tube(ax, v, n, [0.2, -0.12, 0.58, 0.05, 0.4, -0.3, 0.52, 0.06, 0.48, -0.58, 0.44, 0.05]), 0.04, 0);
      // Mouth.
      add(tube(ax, v, n, [0, -0.4, 0.62, 0.07, 0.12, -0.375, 0.62, 0.075, 0.44, -0.53, 0.46, 0.035]), 6);
      add(tube(ax, v, n, [0, -0.57, 0.62, 0.085, 0.18, -0.56, 0.59, 0.08, 0.42, -0.56, 0.46, 0.035]), 6);
      add(tube(ax, v, n, [0, -0.475, 0.665, 0.022, 0.16, -0.465, 0.65, 0.022, 0.46, -0.56, 0.485, 0.02]), 5);
    }
    // A stub of beard, ridged like a shell.
    const g = egg(x, v + 0.9, n - 0.52, 0.18, 0.18, 0.17);
    if (g < dist() + 0.05) add(g - 0.02 * sin((hypot(x, v + 0.98) + 0.05 * sin(x * 20)) * 52), 3);
    // Horn stumps in a collar of skin, scored across the cut.
    const h = disc(ax - 0.47, v - 0.7, 0.26, 0.26);
    melt(hypot(h - 0.02, n - 0.44) - 0.07, 0.06, 0);
    add(slab(h, n - 0.1 * (ax - 0.47), 0.1, 0.62, 0.05), 1);
    if (h < 0) carve(max(min(line(ax, v, 0.32, 0.6, 0.6, 0.78, 0.014), line(ax, v, 0.4, 0.84, 0.54, 0.6, 0.012)), 0.58 - n), 0.01, 1);
  }
  return dist();
}, { step: 0.62, defaults: { lid: '#241c20', eye: '#e03028' } });

// --- Goldenstar Keycap: Edenhorn ------------------------------------------------------------------------------
// A stitched unicorn of paradise: round white head with a broad muzzle, a wreath of leaves and apples on its
// crown and a snake coiled through it whose head hangs over the brow. It holds one more apple in its left hand.

const EDENHORN_SNAKE = [0.62, 0.8, 0.44, 0.13, 0.3, 1.04, 0.44, 0.16, -0.3, 1.04, 0.44, 0.17, -0.6, 0.82, 0.52, 0.17, -0.44, 0.64, 0.64, 0.17, -0.1, 0.7, 0.72, 0.17, 0.12, 0.52, 0.7, 0.16, 0.08, 0.3, 0.72, 0.15, -0.08, 0.17, 0.72, 0.14];
const EDENHORN_LEAVES = [
  [-0.78, 0.48, 0.38, 2.6], [-0.62, 0.4, 0.46, 3.3], [-0.42, 0.34, 0.54, 2.8], [-0.7, 0.72, 0.36, 2.0], [0.28, 0.36, 0.56, 3.5], [0.44, 0.28, 0.5, 2.9], [0.42, 0.56, 0.52, 0.6], [0.62, 0.62, 0.42, 1.2], [0.72, 0.34, 0.4, 3.6],
  [-0.94, 0.2, 0.2, 3.4], [0.3, 0.78, 0.5, 0.2], [-0.5, 1.02, 0.28, 5.6], [0.6, 0.86, 0.28, 0.9], [0.24, 1.02, 0.36, 0.4],
].flatMap(([p, q, h, a]) => [p, q, h, cos(a), sin(a)]);
const EDENHORN_APPLES = [[-0.2, 0.44, 0.6, 0.15], [-0.86, 0.3, 0.26, 0.16], [-0.78, 0.58, 0.3, 0.13], [0.62, 0.42, 0.44, 0.17], [0.82, 0.14, 0.26, 0.16], [0.84, 0.62, 0.12, 0.14]];

model('d95663bc', 'Goldenstar Keycap', 'Edenhorn', 'body muzzle leaf snake horn apple eye pupil mane seam gaze', {
  apple: 'horn', mane: 'leaf', gaze: 'apple', horn: 'snake',
}, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.96, 0.42, 1.24, 0.5, 0.34), hypot(x * 0.8, y * 0.8, (z - 0.5) * 0.7) - 0.98, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.6;
  // Mane down the flanks.
  if (abs(x) > 0.6 && y > -0.5) { const m = egg(abs(x) - 0.84, y - 0.06, z - 0.5, 0.2, 0.5, 0.48); if (m < 0.1) add(m - 0.025 * sin((y + 0.12 * sin(z * 7)) * 34), 8); }
  // Wreath: overlapping leaves over the whole crown.
  const g = egg(x, v - 0.72, n - 0.02, 0.96, 0.52, 0.6);
  if (g > 0.25) add((g - 0.1) * 0.8, 2);
  else if (g < dist() + 0.12) {
    // Two sizes of leaf at different angles, so that no rows show.
    const s = scales(x * 0.9 + 0.5 * v + 0.12 * sin(v * 7), v * 0.9 - 0.4 * x + 0.1 * sin(x * 8), 0.32, 0.27), t = scales(x * 0.8 - 0.6 * v, v * 0.8 + 0.6 * x + 0.1 * sin(x * 6), 0.3, 0.25);
    add((g - 0.13 * max(s, t - 0.12) + 0.05) * 0.7, 2);
  }
  if (n > -0.2) {
    // Single leaves lie loose along the front of it, each folded down the middle.
    const L = EDENHORN_LEAVES;
    if (box(x, v - 0.62, n - 0.42, 1.0, 0.62, 0.26) < dist()) for (let i = 0; i < L.length; i += 5) {
      const p = x - L[i], q = v - L[i + 1], h = n - L[i + 2];
      if (p * p + q * q + h * h > 0.12) continue;
      const u = abs(p * L[i + 3] - q * L[i + 4]), w = p * L[i + 4] + q * L[i + 3];
      add(smax(hypot(u + 0.13, w) - 0.25, abs(h - 0.5 * u - 0.02) - 0.05, 0.03) * 0.85, 2);
    }
    if (v > -0.2) for (const [p, q, h, r] of EDENHORN_APPLES) {
      const d = ball(x - p, v - q, n - h, r);
      if (d < dist()) { add(d, 5); paint(max(disc(x - p - 0.02, v - q - r * 0.6, 0.035), h - n), 9); }
    }
    let s = box(x, v - 0.58, n - 0.5, 0.75, 0.62, 0.4);
    if (s < 0.1) s = tube(x, v, n, EDENHORN_SNAKE);
    add(s, 3);
    // The snake's head, flat and blunt, eyes on the sides.
    add(egg((x + 0.18) * 0.8 + (v - 0.08) * 0.6, (v - 0.08) * 0.8 - (x + 0.18) * 0.6, n - 0.7, 0.19, 0.26, 0.16), 3);
    add(min(ball(x + 0.33, v - 0.11, n - 0.77, 0.058), ball(x + 0.09, v - 0.01, n - 0.81, 0.058)), 10);
    const h = limb(x, v, n, 0.0, 0.88, 0.62, 0.0, 1.27, 0.74, 0.19, 0.02);
    add(h - 0.022 * sin((v + 0.3 * n + 0.2 * x) * 36), 4);
  }
  if (n > 0) {
    // Muzzle, seamed down the middle and stitched.
    melt(egg(x - 0.04, v + 0.52, n - 0.28, 0.76, 0.4, 0.38), 0.02, 1);
    carve(egg(abs(x - 0.05) - 0.25, v + 0.36, n - 0.68, 0.05, 0.04, 0.07), 0.02, 9);
    if (v < 0.25 && dist() < 0.05) {
      const u = x - 0.1 - 0.05 * v;
      paint(max(abs(u) - 0.016, 0.3 - n), 9);
      for (const q of [-0.68, -0.52, -0.08, 0.06]) paint(max(rect(u, v - q, 0.085, 0.017), 0.3 - n), 9);
      paint(max(abs(hypot(x + 0.28, v + 0.84) - 0.14) - 0.02, -0.76 - v, 0.2 - n), 9);
    }
    // One eye; leaves and apples hide the other.
    carve(egg(x + 0.57, v + 0.05, n - 0.62, 0.21, 0.24, 0.12), 0.03, 0);
    add(egg(x + 0.57, v + 0.05, n - 0.46, 0.18, 0.21, 0.13), 6);
    paint(max(disc(x + 0.56, v + 0.05, 0.055, 0.14), 0.3 - n), 7);
    paint(max(disc(x + 0.63, v - 0.04, 0.042), 0.3 - n), 0);
    // Front feet: one planted, the other lifting an apple.
    add(limb(x, v, n, -0.6, -0.72, 0.1, -0.66, -0.82, 0.52, 0.2, 0.2), 0);
    add(limb(x, v, n, 0.72, -0.66, 0.1, 0.84, -0.6, 0.4, 0.18, 0.18), 0);
    add(ball(x - 0.88, v + 0.42, n - 0.52, 0.19), 5);
    paint(max(disc(x - 0.9, v + 0.28, 0.04), 0.5 - n), 9);
    // A sprig over the belly.
    const l = disc((x - 0.1) * 0.97 + (v + 0.95) * 0.25, (v + 0.95) * 0.97 - (x - 0.1) * 0.25, 0.3, 0.12);
    raise(l, 0.05, 2);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a', seam: '#4c3c3c' } });

// --- Goldenstar Keycap: Canvas -------------------------------------------------------------------------------------
// A plain keycap painted by hand: opera masks on the top face with the robe's collar running down the front.

model('27aad02a', 'Goldenstar Keycap', 'Canvas', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.09, 0.04, 1.08), 0);
  return dist();
}, { step: 0.9 });

// --- Goldenstar Keycap: Thi Bull --------------------------------------------------------------------------------
// A stuffed baby unicorn: round head sewn together down the middle, wide-set shiny eyes, a thick fringe with a
// bow on top and pointed ears, a dummy hanging from one side of its big muzzle and both fists held up.

model('da972921', 'Goldenstar Keycap', 'Thi Bull', 'body muzzle hair ear inner bow eye pupil brow dummy button paw seam', {
  ear: 'body', bow: 'inner', paw: 'muzzle', brow: 'hair', button: 'dummy',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.96, 0.42, 1.24, 0.5, 0.34), hypot(x * 0.8, y * 0.8, (z - 0.5) * 0.7) - 0.98, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.6;
  paint(0.3 - y, 2);
  // Fringe: a thick cap of hair combed down from the crown, open over the face.
  const g = egg(x, v - 0.72, n - 0.04, 0.95, 0.56, 0.64), rim = 0.4 - 0.32 * ax * ax - v;
  if (g < dist() + 0.15) {
    const a = atan2(x + 0.05, 1.3 - v), h = smax(g - 0.025 * sin(a * 24 + 0.6 * sin(v * 6)), rim, 0.09);
    add(h * 0.9, 2);
  }
  if (n > -0.3) {
    // Ears stand at the corners, hollow side forward.
    const p = (ax - 0.79) * 0.97 - (v - 0.76) * 0.24, q = (v - 0.76) * 0.97 + (ax - 0.79) * 0.24;
    const e = smax(abs(p) * 0.86 + q * 0.56 - 0.24, -q - 0.26, 0.16);
    add(smax(e, abs(n - 0.32) - 0.17, 0.12), 3);
    if (e < 0 && n > 0.36) carve(smax(e + 0.12, 0.44 - n, 0.03), 0.03, 4);
  }
  if (n > 0) {
    // Muzzle, nostrils, and the seam with its stitches.
    melt(egg(x, v + 0.5, n - 0.31, 0.79, 0.4, 0.38), 0.02, 1);
    carve(egg(ax - 0.3, v + 0.36, n - 0.68, 0.05, 0.045, 0.07), 0.02, 12);
    if (v < 0.4 && ax < 0.14) {
      carve(max(ax - 0.014, 0.2 - n, -dist() - 0.03), 0.02, 12);
      for (const w of [0.24, 0.13, 0.02]) paint(max(rect(x, v - w, 0.085, 0.015), 0.3 - n), 12);
    }
    // Eyes, far apart, each with two lights.
    add(egg(ax - 0.58, v - 0.0, n - 0.38, 0.19, 0.23, 0.17), 6);
    paint(max(disc(ax - 0.57, v - 0.0, 0.13, 0.175), 0.3 - n), 7);
    paint(max(min(disc(x - 0.57 * sign(x) + 0.05, v - 0.08, 0.05, 0.055), disc(x - 0.57 * sign(x) - 0.045, v + 0.08, 0.032)), 0.3 - n), 0);
    add(limb(ax, v, n, 0.58, 0.29, 0.46, 0.74, 0.22, 0.34, 0.05, 0.04), 8);
    // Fists.
    const f = egg(ax - 0.86, v + 0.66, n - 0.34, 0.23, 0.27, 0.24);
    add(f, 11);
    // Dummy, tucked in the corner of the mouth.
    const b = (x + 0.4) * 0.94 - (v + 0.66) * 0.34, c = (v + 0.66) * 0.94 + (x + 0.4) * 0.34;
    add(egg(b, c, n - 0.62, 0.25, 0.14, 0.1), 9);
    add(egg(b, c, n - 0.74, 0.11, 0.075, 0.09), 10);
    // Toes peep out below.
    melt(egg(ax - 0.14, v + 0.98, n - 0.34, 0.15, 0.12, 0.14), 0.03, 0);
    // Bow: two loops and a knot.
    add(min(egg((ax - 0.18) * 0.94 + (v - 1.06) * 0.2, v - 1.07 - 0.25 * (ax - 0.18), n - 0.54, 0.18, 0.115, 0.1), ball(x, v - 1.05, n - 0.58, 0.095)), 5);
    carve(egg(ax - 0.21, v - 1.07, n - 0.66, 0.08, 0.035, 0.05), 0.02, 5);
  }
  return dist();
}, { step: 0.62, defaults: { pupil: '#17151a', seam: '#8c7c7c' } });

// --- Goldenstar Keycap: Unifluid -----------------------------------------------------------------------
// A clown unicorn with a baseball cap pulled over its brow. The right half of the white mask has melted away
// round a stitched eye socket and a grin of bare teeth.

const UNIFLUID_HOLE = [0.2, 0.12, 0.36, 0.2, 0.62, 0.2, 0.78, 0.08, 0.8, -0.16, 0.76, -0.36, 0.9, -0.5, 0.88, -0.78, 0.68, -0.94, 0.32, -0.95, 0.06, -0.86, 0.0, -0.68, 0.12, -0.5, 0.26, -0.36, 0.18, -0.12];
const UNIFLUID_DRIPS = [[-0.1, 0.26, 0.07], [0.06, 0.16, 0.075], [0.24, 0.2, 0.07], [0.42, 0.24, 0.08], [0.62, 0.22, 0.07]];

model('911f1516', 'Goldenstar Keycap', 'Unifluid', 'body skull rim lip tooth socket cross eye pupil shine nose hair hat brim horn disc emblem hand sleeve', {
  brim: 'hat', emblem: 'disc', rim: 'body', hair: 'rim', hand: 'body', sleeve: 'hat', disc: 'hat', cross: 'nose', lip: 'rim', horn: 'nose', eye: 'nose',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.24, 1.16, 0.3, 0.24), 0);
  if (dist() > 0.95) return dist() - 0.72;
  melt(egg(x, v + 0.42, n - 0.12, 0.9, 0.66, 0.42), 0.12, 0);
  const brow = 0.36 - 0.16 * x * x;
  paint(min(n - 0.1, brow - v), 12);
  // Below the ragged hem of the mask: sleeves.
  paint(z - 0.15 - 0.05 * sin(x * 13), 18);
  // The crown of the cap, with a seam either side of the horn.
  if (v > brow - 0.1) {
    add(smax(smax(cap(x, y, z, 0.88, 0.26, 0, 1.24), n - 0.42, 0.2), brow - v, 0.04), 12);
    if (dist() < 0.05 && z > 0.8) swell(-0.025 * clamp(1 - abs(ax - 0.34 - 0.3 * (v - 0.7)) / 0.03));
  }
  // Round pads over the ears, and hooves held up at both front corners.
  const e = hypot(y - 0.02, z - 0.6);
  if (ax > 0.7) {
    add(smax(e - 0.4, ax - 1.07, 0.08), 15);
    if (e < 0.27) { carve(max(e - 0.26, 1.03 - ax), 0.02, 15); paint(e - 0.25, 16); }
  }
  add(limb(ax, y, z, 0.84, -0.7, 0.1, 0.88, -0.9, 0.36, 0.17, 0.2), 17);
  add(ball(ax - 0.98, y + 0.8, z - 0.44, 0.13), 17);
  if (n < 0) return dist();
  // Horn: a twisted cone.
  const h = limb(x, y, z, 0, 0.0, 1.2, 0, 0.72, 1.74, 0.2, 0.035);
  if (h < 0.1) add(h - 0.018 * sin((z * 0.6 + y * 0.8) * 36 + 1.5 * atan2(x, y - 0.1)), 14); else add(h, 14);
  if (v < 0.4) {
    if (dist() < 0.12) {
      // Mask seam with cross stitches.
      if (v > -0.24) sink(min(abs(x) - 0.014, rect(ax, every(v - 0.05, 3, 0.17), 0.06, 0.014)), 0.035, 0, 0.015);
      const hole = poly(x, v, UNIFLUID_HOLE) - 0.035 + 0.02 * sin(atan2(v + 0.4, x - 0.45) * 15);
      sink(hole, 0.045, 1);
      raise(abs(hole) - 0.038, 0.05, 2, 0.03);
      // Stitched-shut eye.
      raise(disc(x - 0.48, v + 0.08, 0.25, 0.28), 0.05, 1, 0.05);
      sink(disc(x - 0.48, v + 0.08, 0.175, 0.21), 0.05, 5);
      const p = (x - 0.48) * 0.95 + (v + 0.08) * 0.3, q = (v + 0.08) * 0.95 - (x - 0.48) * 0.3;
      raise(min(rect(p, q, 0.05, 0.14, 0.02), rect(p, q, 0.12, 0.05, 0.02)), 0.08, 6);
      // Teeth in an open lip that climbs at the right.
      const w = v + 0.72 - 0.34 * (x - 0.22) * abs(x - 0.22), m = rect(x - 0.45, w, 0.46, 0.205, 0.16);
      raise(m, 0.07, 3, 0.06);
      sink(m + 0.085, 0.04, 3);
      paint(max(abs(w - 0.028) - 0.02, m + 0.09), 5);
      if (m < 0.1) {
        const t = rect(every(x - 0.45, 6, 0.118), w - 0.04, 0.05, 0.062, 0.02), l = rect(every(x - 0.45, 6, 0.105), w + 0.072, 0.044, 0.04, 0.02);
        raise(max(min(t, l), m + 0.07), 0.07, 4, 0.02);
      }
      // The good eye, and the little brow over it.
      sink(disc(x + 0.48, v + 0.12, 0.2, 0.235), 0.03, 8);
      add(egg(x + 0.48, v + 0.12, n - 0.42, 0.17, 0.205, 0.13), 7);
      paint(disc(x + 0.46, v + 0.12, 0.085, 0.115), 8);
      paint(disc(x + 0.52, v + 0.04, 0.045), 9);
      raise(rect((x + 0.4) * 0.95 + (v - 0.17) * 0.3, (v - 0.17) * 0.95 - (x + 0.4) * 0.3, 0.1, 0.045, 0.03), 0.04, 8);
    }
    add(egg(x + 0.02, v + 0.38, n - 0.6, 0.215, 0.15, 0.18), 10);
    // Hair running out from under the brim.
    if (v > -0.45) {
      let d = 9;
      for (const [a, b, r] of UNIFLUID_DRIPS) d = min(d, line(x, v, a, 0.5, a, b, r));
      d = min(d, line(ax, v, 0.86, 0.3, 0.9, -0.22, 0.075));
      raise(d, 0.07, 11, 0.07);
    }
  }
  // The brim, bent down over both temples.
  const mid = 0.57 - 0.22 * x * x, u = v - mid, lean = n - 0.62 + 0.3 * u + 0.26 * x * x;
  add(smax(rect(x, u, 0.97, 0.235, 0.16), abs(lean) - 0.075, 0.07) * 0.9, 13);
  return dist();
}, { step: 0.65, defaults: { tooth: '#f2ece2', socket: '#1c1a1f', pupil: '#17151a', shine: '#fbfaf6' } });

// --- Goldenstar Keycap: Klaus --------------------------------------------------------------------------
// Father Christmas after a long shift: half-shut eyes under slanting brows, a cigar stuck through his moustache,
// a beard as wide as the key and a starry hat whose tail hangs down on the right.

const KLAUS_TACHE = [0.09, -0.16, 0.64, 0.1, 0.26, -0.23, 0.64, 0.12, 0.44, -0.3, 0.6, 0.095, 0.6, -0.22, 0.56, 0.065, 0.66, -0.1, 0.52, 0.03];
const KLAUS_TAIL = [0.36, 0.9, 0.14, 0.2, 0.72, 0.78, 0.2, 0.2, 0.92, 0.48, 0.2, 0.17, 0.96, 0.2, 0.24, 0.12];
const KLAUS_STARS = [[0.42, 0.86, 0.17, 0.3], [-0.46, 0.84, 0.16, -0.25], [-0.02, 1.02, 0.15, 0.1]];

/** A five-pointed star with its first point up. */
const klausStar = (p, q, r) => { const s = (2 * PI) / 5; let a = atan2(p, q); a -= s * round(a / s); const h = hypot(p, q); return (h * cos(a) - r) * 0.384 + abs(h * sin(a)) * 0.923; };

model('b629068e', 'Goldenstar Keycap', 'Klaus', 'body band star pom beard skin brow eye tache cigar ember base crease', {
  band: 'body', star: 'band', pom: 'star', beard: 'body', brow: 'beard', tache: 'brow', base: 'body', eye: 'skin', crease: 'skin',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.3, 1.1, 0.26, 0.24), 0);
  if (dist() > 0.95) return dist() - 0.72;
  paint(z - 0.12, 11);
  // Beard: thick locks that bow outwards from a drop-shaped one in the middle.
  const top = -0.32 + 0.6 * smooth(0.44, 0.84, ax);
  if (v < 0.5) {
    const t = clamp((v + 0.62) / 0.5, -1, 1), u = ax / (0.8 + 0.2 * (1 - t * t));
    const k = u < 0.34 ? u / 0.34 : u < 0.63 ? abs(u - 0.485) / 0.145 : u < 0.88 ? abs(u - 0.755) / 0.125 : abs(u - 1.0) / 0.12;
    const puff = 0.07 * sqrt(max(0, 1 - k * k));
    const hem = 0.06 + 0.07 * (u < 0.34 ? 0 : (floor(u * 7) & 1));
    add(smax(smax(smin(wedge(x, y, z, 0.98, 0.28, 1.0, 0.28, 0.2), egg(x, v + 0.5, n - 0.06, 0.98, 0.56, 0.46), 0.1) - puff, v - top, 0.08), hem - z, 0.03), 4);
    if (n > 0.2) for (const [a, b] of [[0.48, -0.5], [0.5, -0.84], [0.76, -0.34]]) sink(disc(ax - a, v - b, 0.04), 0.04, 4, 0.02);
  }
  // Hat: a slumped sack with creases, its tail folded over to the right.
  const roll = 0.6 - 0.3 * x * x;
  if (v > 0) {
    add(smax(egg(x, v - 0.5, n + 0.08, 0.98, 0.62, 0.6) - 0.016 * sin(x * 13 + v * 9) * smooth(0.5, 0.8, v), roll - v, 0.06), 0);
    const tail = tube(x, v, n, KLAUS_TAIL);
    add(tail - 0.014 * sin((v - x) * 18), 0);
    add(tube(-x, v, n, [0.84, 0.66, 0.06, 0.18, 0.96, 0.3, 0.0, 0.14, 0.99, -0.02, -0.04, 0.08]), 0);
    if (n > -0.35) for (const [a, b, r, w] of KLAUS_STARS) {
      const p = x - a, q = v - b;
      if (hypot(p, q) < 0.3) raise(klausStar(p * cos(w) - q * sin(w), q * cos(w) + p * sin(w), r), 0.06, 2, 0.02);
    }
  }
  add(egg(x - 0.95, v + 0.0, n - 0.26, 0.18, 0.21, 0.18), 3);
  if (n > 0) {
    if (v < 0.9) {
      melt(smax(egg(x, v - 0.14, n - 0.12, 0.76, 0.6, 0.42), v - roll, 0.04), 0.03, 5);
      // Eyes: tired slits with a heavy lid over them and a bag underneath.
      if (ax < 0.7 && v > -0.2 && v < 0.4) {
        carve(egg(ax - 0.37, v - 0.05, n - 0.6, 0.26, 0.17, 0.17), 0.02, 12);
        add(smax(egg(ax - 0.37, v - 0.02, n - 0.46, 0.2, 0.13, 0.1), v - 0.05 - 0.24 * ax, 0.02), 7);
        add(limb(ax, v, n, 0.12, 0.13, 0.54, 0.6, 0.24, 0.43, 0.05, 0.045), 5);
        melt(limb(ax, v, n, 0.2, -0.12, 0.5, 0.52, -0.1, 0.4, 0.035, 0.03), 0.03, 5);
      }
      melt(limb(x, v, n, 0, 0.16, 0.5, 0, 0.0, 0.62, 0.07, 0.12), 0.06, 5);
      melt(egg(ax - 0.1, v + 0.01, n - 0.56, 0.08, 0.07, 0.09), 0.03, 5);
      melt(egg(x, v + 0.36, n - 0.44, 0.2, 0.1, 0.14), 0.04, 5);
    }
    // The rolled edge of the hat, notched all along.
    const b = abs(v - roll) - 0.09;
    add(smax(smax(b, abs(n - 0.46 + 0.42 * x * x) - 0.13, 0.08), ax - 0.92, 0.05) + 0.012 * clamp(1 - abs(every(x, 11, 0.16)) / 0.02), 1);
    { const p = (ax - 0.46) * 0.92 + (v - 0.47) * 0.38, q = (v - 0.47) * 0.92 - (ax - 0.46) * 0.38; add(box(p, q, n - 0.6 + 0.3 * p, 0.27, 0.08 + 0.07 * p, 0.1, 0.05) * 0.9, 6); }
    if (v < 0.1) {
      add(tube(ax, v, n, KLAUS_TACHE), 8);
      const c = limb(x, v, n, 0.02, -0.22, 0.6, 0.1, -0.3, 0.95, 0.11, 0.13);
      add(c, 9);
      paint(max(c - 0.02, 0.9 - n + 0.03 * sin(x * 30)), 10);
    }
  }
  return dist();
}, { step: 0.65, defaults: { ember: '#d8281c', cigar: '#4a2a1c' } });

// --- Goldenstar Keycap: Thanos -------------------------------------------------------------------------
// The titan turning to dust. Skin still covers his furrowed chin, nose and forehead; on the right it has torn
// away from teeth and a skull of coloured stone, and the edge of the key crumbles into flakes.

const THANOS_SKIN = [-1.4, -0.4, -0.4, -0.38, -0.12, -0.36, 0.1, -0.4, 0.24, -0.32, 0.29, -0.18, 0.16, -0.06, 0.08, 0.08, 0.12, 0.24, 0.04, 0.38, 0.12, 0.56, 0.2, 0.74, 0.42, 0.86, 0.6, 0.86, 0.74, 0.7, 0.86, 0.8, 0.84, 1.4, -1.4, 1.4];
const THANOS_CRUST = [1.4, 1.4, 0.84, 1.0, 0.72, 0.82, 0.66, 0.7, 0.62, 0.5, 0.78, 0.42, 0.9, 0.28, 0.82, 0.1, 0.92, -0.02, 0.9, -0.3, 0.84, -0.5, 0.74, -0.62, 0.66, -0.86, 0.3, -1.02, 0, -1.08, -0.4, -1.04, -0.8, -0.8, -1.4, -0.6, -1.4, -1.6, 1.4, -1.6];

model('e0bc4f68', 'Goldenstar Keycap', 'Thanos', 'body stone crust tooth gum eye', { crust: 'stone' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.3, 1.0, 0.22, 0.24), 2);
  if (dist() > 0.95) return dist() - 0.72;
  if (n > -0.5) {
    melt(egg(x, v - 0.18, n + 0.02, 0.84, 0.86, 0.5), 0.14, 1);
    if (n > 0) {
      // Brow, cheekbones and jaw of the skull, then the hollow of the eye.
      melt(limb(ax, v, n, 0.14, 0.3, 0.52, 0.56, 0.36, 0.34, 0.12, 0.11), 0.12, 1);
      melt(egg(ax - 0.54, v + 0.14, n - 0.34, 0.2, 0.15, 0.17), 0.12, 1);
      melt(egg(x, v + 0.5, n - 0.2, 0.62, 0.26, 0.34), 0.12, 1);
      carve(egg(ax - 0.4, v - 0.1, n - 0.6, 0.23, 0.17, 0.3), 0.07, x > 0 ? 1 : 0);
      carve(egg(x - 0.34, v + 0.3, n - 0.66, 0.2, 0.08, 0.14), 0.08, 1);
    }
    const near = dist() < 0.14, r = near ? 0.05 * (noise(x * 9, v * 9, 3, 4) - 0.5) : 0;
    if (near) {
      if (material() !== 2) raise(poly(x, v, THANOS_SKIN) + r, 0.055, 0, 0.04);
      const edge = poly(x, v, THANOS_CRUST) + 2 * r;
      raise(edge, 0.09, 2, 0.03);
    }
  }
  // Flakes: the crust breaks up into small sharp chips.
  if (material() === 2 && dist() < 0.08) swell(0.075 * noise(x * 11, y * 11, z * 11, 7) - 0.03);
  if (n > 0) {
    if (v > 0.35 && x < 0.5 && dist() < 0.05 && material() === 0) swell(0.014 * sin(v * 34 + 3 * x));
    // Heavy brow, and the glaring eye under it.
    melt(limb(x, v, n, -0.6, 0.36, 0.38, -0.08, 0.2, 0.6, 0.11, 0.1), 0.07, 0);
    melt(ball(x - 0.06, v - 0.24, n - 0.56, 0.11), 0.06, 0);
    if (x < 0) {
      add(egg(x + 0.35, v - 0.08, n - 0.43, 0.14, 0.07, 0.08), 5);
      melt(limb(x, v, n, -0.52, -0.02, 0.42, -0.2, -0.02, 0.5, 0.05, 0.05), 0.04, 0);
      melt(egg(x + 0.5, v + 0.2, n - 0.34, 0.22, 0.2, 0.18), 0.1, 0);
    }
    // Nose.
    melt(limb(x, v, n, 0, 0.18, 0.54, 0, -0.1, 0.72, 0.09, 0.14), 0.06, 0);
    melt(egg(ax - 0.16, v + 0.14, n - 0.58, 0.11, 0.1, 0.13), 0.04, 0);
    carve(egg(ax - 0.1, v + 0.21, n - 0.7, 0.05, 0.05, 0.08), 0.02, 0);
    melt(egg(x + 0.02, v + 0.3, n - 0.48, 0.24, 0.1, 0.14), 0.06, 0);
    // Mouth: bare teeth from the middle to the right corner.
    const w = v + 0.5 + 0.1 * x;
    if (abs(w) < 0.24 && x > -0.5) {
      const bow = 0.6 - 0.34 * x * x;
      add(smax(rect(x - 0.14, w, 0.48, 0.13, 0.06), n - bow + 0.05, 0.04), 4);
      const up = rect(every(x - 0.16, 7, 0.125), w - 0.062, 0.054, 0.06, 0.03), low = rect(every(x - 0.16, 7, 0.125), w + 0.062, 0.05, 0.055, 0.03);
      add(smax(min(up, low), abs(n - bow + 0.1) - 0.1, 0.05), 3);
    }
    // Chin like a clenched fist, ploughed with furrows.
    const f = x * 21 + 2 * sin(v * 5 + x * 3);
    melt(limb(x, v, n, -0.56, -0.62, 0.42, 0.06, -0.63, 0.56, 0.08, 0.075), 0.04, 0);
    add(egg(x - 0.0, v + 0.86, n - 0.3, 0.74, 0.35, 0.46) - 0.026 * sin(f), 0);
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#ece6dc', eye: '#e8c040', gum: '#2a1c2c' } });

// --- Goldenstar Keycap: Teemo --------------------------------------------------------------------------
// A yordle scout grinning out of a unicorn hood: one eye squeezed shut, the other a button, buck teeth,
// tufts on both cheeks. The hood has a face of its own, a curl of mane and knobbly ear warmers.

const TEEMO_BAND = [1.0, 0.4, 0.1, 0.07, 0.94, 0.66, 0.1, 0.06, 0.8, 0.86, 0.06, 0.055, 0.6, 1.0, 0.0, 0.05];
const TEEMO_TUFT = [-0.3, 1.0, 0.18, 0.09, -0.14, 1.06, 0.24, 0.13, 0.05, 1.0, 0.36, 0.13, 0.12, 0.88, 0.45, 0.09, 0.06, 0.76, 0.48, 0.03];
const TEEMO_TUFT2 = [-0.24, 0.98, 0.26, 0.08, -0.06, 0.94, 0.38, 0.1, 0.05, 0.84, 0.46, 0.06, 0.03, 0.74, 0.48, 0.02];

model('b882259d', 'Goldenstar Keycap', 'Teemo', 'body eye tuft band puff face cheek patch slit button nose mouth tooth base knot', {
  band: 'puff', cheek: 'face', button: 'patch', slit: 'patch', base: 'body', knot: 'tuft', nose: 'mouth',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.06, 0.24, 0.24), 0);
  if (dist() > 0.95) return dist() - 0.72;
  paint(max(z - 0.42, v + 0.4), 13);
  // Hood: a round dome that comes down over both temples in a rolled edge.
  const hem = 0.27 - 0.56 * x * x;
  melt(smax(egg(x, v - 0.26, n - 0.0, 1.0, 0.84, 0.56), hem - v, 0.05), 0.08, 0);
  // Ear warmers, bumpy as a berry, on a band over the back.
  const b = ball(ax - 0.99, v - 0.4, n - 0.1, 0.175);
  if (b < 0.1) add(b - 0.028 * sin(ax * 34) * sin(v * 34 + 1) * sin(n * 34), 4); else add(b, 4);
  add(tube(ax, v, n, TEEMO_BAND), 3);
  if (n < 0) return dist();
  if (v > 0.2) {
    melt(tube(ax, v, n, [0, 0.29, 0.5, 0.055, 0.35, 0.21, 0.46, 0.055, 0.66, 0.03, 0.32, 0.055, 0.88, -0.17, 0.12, 0.05]), 0.04, 0);
    if (dist() < 0.1) sink(max(abs(hypot(x, v - 0.55) - 0.13) - 0.016, v - 0.47), 0.025, 0, 0.02);
    add(egg(ax - 0.39, v - 0.63, n - 0.42, 0.095, 0.125, 0.09), 1);
    add(tube(x, v, n, TEEMO_TUFT), 2);
    add(tube(x, v, n, TEEMO_TUFT2), 2);
    add(tube(-x, v, n, [0.2, 1.04, 0.14, 0.09, -0.06, 1.1, 0.12, 0.1, -0.22, 1.0, 0.24, 0.05]), 2);
  } else melt(tube(ax, v, n, [0, 0.29, 0.5, 0.055, 0.35, 0.21, 0.46, 0.055, 0.66, 0.03, 0.32, 0.055, 0.88, -0.17, 0.12, 0.05]), 0.04, 0);
  if (v < 0.4) {
    // The face, wide as the key, with fur standing out at the cheeks.
    add(smax(egg(x, v + 0.3, n - 0.04, 0.98, 0.64, 0.46), v - hem - 0.02, 0.03), 5);
    melt(egg(x, v + 0.4, n - 0.32, 0.56, 0.32, 0.24), 0.16, 5);
    const c = min(limb(ax, v, n, 0.74, -0.42, 0.2, 1.05, -0.48, 0.24, 0.2, 0.04), limb(ax, v, n, 0.76, -0.3, 0.2, 0.97, -0.28, 0.24, 0.14, 0.04), limb(ax, v, n, 0.7, -0.54, 0.2, 0.9, -0.66, 0.24, 0.14, 0.04));
    melt(c, 0.05, 6);
    if (material() === 5) paint(0.76 - ax - 0.05 * sin(v * 18), 6);
    if (dist() < 0.12) {
      const p = (x + 0.44) * 0.95 + (v + 0.02) * 0.3, q = (v + 0.02) * 0.95 - (x + 0.44) * 0.3;
      sink(disc(p, q, 0.25, 0.17), 0.035, 7);
      raise(rect(p, q + 0.02, 0.17, 0.045, 0.03), 0.05, 8);
      const r = disc(x - 0.44, v - 0.0, 0.225, 0.19);
      raise(r, 0.06, 9, 0.05);
      if (r < 0) sink(min(line(x, v, 0.32, -0.08, 0.56, 0.1, 0.018), line(x, v, 0.33, 0.1, 0.55, -0.08, 0.018)), 0.045, 9, 0.02);
      // Grin: high corners, two big teeth, gaps either side.
      const m = max(v + 0.34 - 0.4 * x * x, -(v + 0.55 - 1.3 * x * x));
      sink(m * 0.8, 0.07, 11, 0.02);
      const teeth = min(rect(x + 0.04, v + 0.43, 0.085, 0.115, 0.02), rect(x - 0.15, v + 0.41, 0.08, 0.09, 0.02), rect(x + 0.22, v + 0.35, 0.06, 0.045, 0.02));
      raise(teeth, 0.075, 12, 0.02);
    }
    add(smax(egg(x - 0.02, v + 0.14, n - 0.53, 0.085, 0.06, 0.07), abs(x - 0.02) - 0.08, 0.02), 10);
  }
  // Collar, with its little knot in the middle.
  if (v < -0.6) { add(egg(x - 0.02, y + 0.98, z - 0.24, 0.13, 0.1, 0.11), 14); if (dist() < 0.06) sink(line(x, z, 0.02, 0.36, 0.02, 0.02, 0.016), 0.03, 13, 0.02); }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a', mouth: '#2a1a1c', tooth: '#f4efe4' } });

// --- Goldenstar Keycap: Basilikorn ---------------------------------------------------------------------
// The unicorn wearing a basilisk: its stitched muzzle looks out between two rows of fangs. One hoof holds a sword
// up against the jaw, the other a gauntlet, and a hooked beak bites the snake over its right eye.

const BASILIKORN_UPPER = [[0.1, 0.2, 0.085], [0.31, 0.27, 0.1], [0.52, 0.18, 0.08], [0.69, 0.2, 0.075], [0.83, 0.11, 0.055]];
const BASILIKORN_LOWER = [[0.13, 0.23, 0.085], [0.37, 0.19, 0.075], [0.58, 0.14, 0.065]];
const BASILIKORN_LIP = [0, 0.5, 0.66, 0.06, 0.3, 0.48, 0.63, 0.06, 0.62, 0.4, 0.5, 0.06, 0.88, 0.24, 0.26, 0.06, 1.0, 0.02, 0.0, 0.06, 0.98, -0.22, 0.02, 0.055, 0.84, -0.48, 0.24, 0.055];
const BASILIKORN_CHIN = [0, -0.7, 0.5, 0.075, 0.3, -0.69, 0.48, 0.075, 0.6, -0.62, 0.36, 0.07, 0.84, -0.48, 0.22, 0.055];

model('852bd054', 'Goldenstar Keycap', 'Basilikorn', 'body lip tooth gum face muzzle eye pupil shine glare blade hilt gem hoof glove beak bird jaw', {
  lip: 'body', muzzle: 'face', hoof: 'face', jaw: 'body', gum: 'body', bird: 'glove', glare: 'eye',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.02, 0.12, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.62;
  if (dist() < 0.06 && z < 0.95) swell(0.02 * sin((x + y) * 17) * sin(z * 15));
  paint(max(z - 0.42, v + 0.5), 17);
  // The upper jaw: a flat, broad snout that hangs out over the face.
  const line_ = 0.5 - 0.26 * x * x;
  const snout = smax(smax(egg(x, v - 0.72, n - 0.12, 1.0, 0.46, 0.62), line_ - v, 0.08), n - 0.72, 0.2);
  add(snout, 0);
  if (n > 0) {
    // The unicorn: a wide barrel of a muzzle, seamed across and down the middle.
    add(egg(x, v + 0.12, n - 0.08, 0.9, 0.62, 0.42), 4);
    melt(egg(x, v + 0.36, n - 0.2, 0.76, 0.34, 0.36), 0.05, 5);
    paint(v + 0.17 + 0.16 * x * x, 5);
    if (dist() < 0.1 && v < 0.5) {
      const arc = v + 0.16 + 0.16 * x * x;
      if (material() > 3 && material() < 6) {
        sink(min(abs(arc) - 0.016, abs(x) - 0.014), 0.035, material(), 0.015);
        sink(rect(ax, min(abs(v - 0.1), abs(v + 0.38)), 0.075, 0.016), 0.035, material(), 0.015);
        sink(disc(ax - 0.27, v + 0.36, 0.035), 0.05, 5, 0.02);
      }
    }
    // Big eyes out at the corners.
    add(egg(ax - 0.66, v - 0.0, n - 0.3, 0.17, 0.215, 0.13), 7);
    paint(max(disc(ax - 0.66, v - 0.0, 0.135, 0.175), 0.25 - n), 6);
    paint(max(disc(ax - 0.655, v - 0.0, 0.075, 0.12), 0.25 - n), 7);
    paint(max(disc(ax - 0.7, v - 0.08, 0.045), 0.25 - n), 8);
    // Dark gum behind the fangs, then the fangs themselves.
    add(smax(egg(x, v - 0.42, n - 0.36, 0.72, 0.13, 0.2), 0.3 - v, 0.05) - 0.02 * sin(x * 38), 3);
  }
  add(tube(ax, v, n, BASILIKORN_LIP), 1);
  add(tube(ax, v, n, BASILIKORN_CHIN), 1);
  if (n > 0) {
    melt(egg(x, v + 0.88, n - 0.2, 0.8, 0.22, 0.28), 0.05, 17);
    if (v > -0.1 && v < 0.8) for (const [a, l, r] of BASILIKORN_UPPER) { const o = 0.46 - 0.24 * a * a, f = 0.62 - 0.44 * a * a; add(limb(ax, v, n, a, o, f, a, o - l, f + 0.04, r, 0.014), 2); }
    if (v < 0.1) for (const [a, l, r] of BASILIKORN_LOWER) { const o = -0.66 + 0.16 * a * a, f = 0.5 - 0.3 * a * a; add(limb(ax, v, n, a, o, f, a, o + l, f + 0.05, r, 0.014), 2); }
    if (v > 0.5) {
      // Nostrils, and small mean eyes under a ridge of scales.
      melt(egg(ax - 0.2, v - 0.68, n - 0.67, 0.15, 0.11, 0.1), 0.05, 0);
      carve(egg(ax - 0.21, v - 0.67, n - 0.78, 0.065, 0.05, 0.07), 0.02, 7);
      melt(limb(ax, v, n, 0.36, 0.84, 0.6, 0.78, 1.0, 0.34, 0.07, 0.1), 0.05, 0);
      const p = (ax - 0.62) * 0.9 + (v - 0.76) * 0.43, q = (v - 0.76) * 0.9 - (ax - 0.62) * 0.43;
      add(egg(p, q, n - 0.52, 0.21, 0.13, 0.15), 9);
      paint(max(disc(p, q, 0.036, 0.14), 0.4 - n), 7);
      if (dist() < 0.06 && material() === 0) swell(0.014 * smooth(0.85, 1.0, v + 0.3 * ax) * sin(ax * 19 + 1) * sin(v * 21));
    }
  }
  // Left corner: a hoof with a stitched stump, and the sword it holds up.
  if (x < -0.3) {
    add(ball(x + 0.78, v + 0.88, n - 0.24, 0.215), 13);
    if (dist() < 0.05 && material() === 13) sink(min(line(x, v, -0.88, -0.98, -0.7, -0.8, 0.016), line(x, v, -0.88, -0.8, -0.7, -0.98, 0.016)), 0.035, 13, 0.015);
    const p = (x + 0.8) * 0.9 + (v + 0.52) * 0.42, q = (v + 0.52) * 0.9 - (x + 0.8) * 0.42, m = n - 0.42;
    add(smax(max(abs(p) - 0.085 + 0.09 * max(0, q - 0.55), -q, q - 0.72), abs(m + 0.16 * q) - 0.055 + 0.4 * abs(p), 0.03) * 0.85, 10);
    add(min(limb(p, q, m, -0.2, 0.0, 0.02, 0.2, 0.0, 0.02, 0.055), limb(p, q, m, 0, 0.06, 0.03, 0, -0.2, 0.05, 0.06), ball(abs(p) - 0.21, q, m - 0.02, 0.085), ball(p, q + 0.23, m - 0.05, 0.085)), 11);
    add(min(ball(p - 0.21, q, m - 0.08, 0.055), ball(p, q + 0.23, m - 0.11, 0.055)), 12);
  }
  // Right corner: a ringed gauntlet. Above it the bird that has the snake by the eye.
  if (x > 0.3) {
    const f = limb(x, v, n, 0.86, -0.86, 0.22, 0.98, -0.46, 0.2, 0.2, 0.16);
    add(f - 0.022 * sin((v + 0.2 * x) * 34), 14);
    add(limb(x, v, n, 0.72, -0.62, 0.4, 0.86, -0.42, 0.42, 0.08, 0.075), 14);
    add(egg(x - 0.92, v - 0.76, n - 0.18, 0.18, 0.26, 0.24), 16);
    add(tube(x, v, n, [0.86, 0.92, 0.36, 0.13, 0.76, 0.86, 0.56, 0.1, 0.72, 0.72, 0.62, 0.05, 0.75, 0.6, 0.58, 0.02]), 15);
  }
  return dist();
}, { step: 0.62, defaults: { pupil: '#17151a', shine: '#f6f4f0', tooth: '#f2ead8', gem: '#dc2c24', hilt: '#8c8c94', blade: '#b4b8c0' } });

// --- Goldenstar Keycap: Cornusa ------------------------------------------------------------------------
// The unicorn as a gorgon: a heavy stitched muzzle, slit eyes out at the corners and a heap of snakes for a mane.
// One snake comes down the right side to rest its head beside a stitched hoof; a little stone idol stands at the left.

const CORNUSA_SNAKES = [
  [0.7, 0.64, 0.4, 0.13, 0.62, 0.86, 0.32, 0.14, 0.44, 0.76, 0.44, 0.15, 0.24, 0.62, 0.54, 0.15, 0.08, 0.78, 0.48, 0.15, -0.1, 0.96, 0.3, 0.14],
  [0.5, 0.98, 0.1, 0.13, 0.24, 1.02, 0.2, 0.15, -0.02, 0.76, 0.46, 0.15, -0.26, 0.84, 0.46, 0.15, -0.46, 0.72, 0.5, 0.15, -0.4, 0.52, 0.58, 0.14],
  [-0.14, 1.02, 0.14, 0.12, -0.42, 0.9, 0.3, 0.14, -0.64, 0.7, 0.36, 0.14, -0.78, 0.46, 0.34, 0.13, -0.9, 0.36, 0.3, 0.12],
  [-0.3, 1.06, 0.0, 0.12, -0.66, 0.96, 0.08, 0.13, -0.86, 0.72, 0.12, 0.13, -0.98, 0.46, 0.06, 0.12, -1.0, 0.12, -0.02, 0.11, -0.94, -0.16, 0.08, 0.1],
  [0.72, 0.98, 0.0, 0.12, 0.94, 0.72, 0.02, 0.13, 1.02, 0.4, 0.04, 0.12, 0.96, 0.14, 0.14, 0.12, 1.0, -0.14, 0.12, 0.12, 0.98, -0.4, 0.2, 0.12, 0.8, -0.58, 0.34, 0.11, 0.56, -0.66, 0.44, 0.1, 0.38, -0.78, 0.46, 0.1]];
/** Each snake with the middle and half size of the box round it, so that far ones can be skipped. */
const CORNUSA_COILS = CORNUSA_SNAKES.map((s) => { const side = (k) => { let a = 9, b = -9; for (let i = 0; i < s.length; i += 4) { a = min(a, s[i + k] - s[i + 3]); b = max(b, s[i + k] + s[i + 3]); } return [(a + b) / 2, (b - a) / 2]; }, [a, p] = side(0), [b, q] = side(1), [c, r] = side(2); return [s, a, b, c, p, q, r]; });
const CORNUSA_HEADS = [[-0.36, 0.47, 0.62, 0.35, -0.94], [-0.94, 0.4, 0.34, -0.75, -0.66], [0.26, -0.84, 0.5, -0.98, -0.2], [0.72, 0.62, 0.42, 0.5, -0.87], [-0.5, 0.88, 0.42, -0.85, -0.5]];

model('22b3b26a', 'Goldenstar Keycap', 'Cornusa', 'body snake eye pupil lid bead horn hoof idol rune belly belt head', {
  head: 'snake', lid: 'body', hoof: 'body', bead: 'eye', horn: 'idol', belt: 'idol', belly: 'body', rune: 'idol',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.28, 0.98, 0.14, 0.22), 1);
  if (dist() > 0.8) return dist() - 0.62;
  paint(v + 0.45, 10);
  if (n > -0.2) {
    // Head: brow above, muzzle below, a seam where they meet.
    add(egg(x, v - 0.12, n - 0.02, 0.86, 0.62, 0.46), 0);
    melt(egg(x, v + 0.24, n - 0.14, 0.72, 0.4, 0.46), 0.05, 0);
    if (n > 0.2 && dist() < 0.1) {
      const arc = v - 0.12 + 0.34 * x * x;
      sink(max(abs(arc) - 0.018, ax - 0.68), 0.04, 0, 0.015);
      sink(max(abs(x) - 0.015, v - 0.5), 0.035, 0, 0.015);
      sink(rect(ax, min(abs(v - 0.3), abs(v + 0.28)), 0.08, 0.017), 0.035, 0, 0.015);
      sink(disc(ax - 0.28, v + 0.1, 0.036), 0.04, 0, 0.02);
      // Mouth line under the muzzle.
      sink(max(abs(v + 0.5 - 0.26 * x * x) - 0.018, ax - 0.55), 0.04, 0, 0.02);
    }
    if (n > 0) {
      const p = (ax - 0.62) * 0.94 + (v - 0.08) * 0.34, q = (v - 0.08) * 0.94 - (ax - 0.62) * 0.34;
      melt(egg(p, q, n - 0.34, 0.28, 0.21, 0.2), 0.05, 4);
      carve(egg(p, q, n - 0.56, 0.21, 0.14, 0.12), 0.03, 3);
      add(egg(p, q, n - 0.45, 0.2, 0.14, 0.11), 2);
      paint(max(disc(p, q, 0.036, 0.11), 0.36 - n), 3);
      add(tube(p, q, n, [-0.25, 0.0, 0.48, 0.035, -0.06, 0.15, 0.54, 0.05, 0.14, 0.14, 0.48, 0.05, 0.28, 0.05, 0.36, 0.035]), 4);
    }
  }
  // Below the chin a braided belt over a scaled belly.
  if (v < -0.4) {
    add(tube(ax, v, n, [0, -0.72, 0.42, 0.08, 0.4, -0.68, 0.36, 0.08, 0.7, -0.58, 0.22, 0.07]) - 0.02 * sin(ax * 40 + v * 20), 11);
    add(egg(x, v + 0.92, n - 0.16, 0.6, 0.2, 0.26), 10);
    if (dist() < 0.05 && material() === 10) swell(0.03 * sin(x * 22) * sin(v * 26));
  }
  // The mane.
  for (const [s, a, b, c, p, q, r] of CORNUSA_COILS) if (hypot(max(0, abs(x - a) - p), max(0, abs(v - b) - q), max(0, abs(n - c) - r)) < dist()) add(tube(x, v, n, s) + 0.012, 1);
  if (v > 0.6) add(limb(x, v, n, 0.06, 0.94, 0.42, 0.1, 1.24, 0.72, 0.15, 0.02) - 0.016 * sin((v + n) * 34), 6);
  if (n > 0) for (const [a, b, c, p, q] of CORNUSA_HEADS) {
    const u = (x - a) * p + (v - b) * q, w = (v - b) * p - (x - a) * q, m = n - c;
    if (hypot(u, w, m) > 0.4) continue;
    add(egg(u - 0.05, w * (1 + 0.8 * max(0, u)), m - 0.03, 0.25, 0.18, 0.14), 12);
    add(ball(u - 0.06, abs(w) - 0.095, m - 0.1, 0.055), 5);
  }
  // Right corner: the stitched hoof.
  const h = ball(x - 0.76, v + 0.86, n - 0.34, 0.2);
  add(h, 7);
  if (h < 0.05 && material() === 7) sink(min(line(x, v, 0.68, -0.93, 0.84, -0.77, 0.018), line(x, v, 0.68, -0.77, 0.84, -0.93, 0.018)), 0.035, 7, 0.015);
  // Left corner: a squat carved figure, arms folded.
  if (x < -0.2 && v < 0) {
    const p = x + 0.8, q = v + 0.7, m = n - 0.3;
    add(box(p, q - 0.24, m, 0.2, 0.18, 0.17, 0.06), 8);
    add(box(p, q + 0.1, m + 0.02, 0.17, 0.2, 0.16, 0.06), 8);
    add(min(ball(abs(p) - 0.2, q + 0.04, m - 0.06, 0.085), ball(abs(p) - 0.1, q + 0.28, m - 0.06, 0.1), ball(p, q - 0.02, m - 0.16, 0.08)), 8);
    if (dist() < 0.06 && material() === 8 && m > 0) sink(min(rect(abs(p) - 0.085, q - 0.27, 0.045, 0.03), rect(p, q - 0.14, 0.09, 0.018), line(abs(p), q, 0.03, 0.36, 0.15, 0.38, 0.018)), 0.035, 9, 0.015);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a' } });

// --- Goldenstar Keycap: Automaton Velites --------------------------------------------------------------
// The lion hood cut down the middle, as square as the key. Left, fur over a snout and a riveted jaw of iron ribs;
// right, a plated helmet with a lens for an eye and a calm face in its shadow. Long locks curl down both sides.

const AUTOMATON_LOCK = [0.04, 0.12, 0.56, 0.08, 0.26, 0.22, 0.54, 0.085, 0.5, 0.18, 0.48, 0.1, 0.76, 0.06, 0.36, 0.12, 0.93, -0.18, 0.22, 0.12, 0.84, -0.44, 0.28, 0.11, 0.74, -0.62, 0.34, 0.11, 0.78, -0.78, 0.36, 0.1, 0.92, -0.74, 0.32, 0.06];

model('26c8da5d', 'Goldenstar Keycap', 'Automaton Velites', 'body plate eye pupil nose snout lens glass bolt fang fang2 lock lock2 jaw rib skin lip pad disc', {
  snout: 'body', plate: 'body', bolt: 'plate', lens: 'plate', fang2: 'fang', lock: 'body', lock2: 'lock', rib: 'jaw', pad: 'lock', disc: 'plate', nose: 'snout',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, left = x < 0;
  begin();
  add(wedge(x, y, z, 0.95, 0.16, 1.04, 0.22, 0.18), left ? 0 : 1);
  if (dist() > 0.8) return dist() - 0.55;
  if (dist() < 0.08) {
    if (left) swell(0.035 * smooth(0.3, 0.5, z) * sin((x < y ? y : x) * 15 + 3 * sin(z * 7)));
    else swell(-0.03 * clamp(1 - abs(abs(z - 0.62) - 0.2) / 0.03));
  }
  // Round bosses on the flanks.
  add(smax(hypot(y - 0.05, z - 0.42) - 0.3, ax - 1.06, 0.06), 18);
  if (n < -0.5) return dist();
  const block = smax(box(x, y - 0.1, z - 0.98, 0.93, 0.85, 0.5, 0.2), n - 0.44, 0.14);
  if (v < 0.2) {
    // The mouth of the hood and what looks out of it.
    carve(egg(x, v + 0.44, n - 0.54, 0.72, 0.54, 0.34), 0.06, left ? 0 : 1);
    add(egg(x, v + 0.4, n - 0.1, 0.66, 0.54, 0.38), left ? 13 : 15);
    if (n > 0.2) {
      if (left) {
        // Ribs that bend round the jaw, parted by a straight mouth.
        const t = (v + 0.5) / 0.5, u = ax / sqrt(max(0.12, 1.04 - 0.62 * t * t)), r = abs(u / 0.15 - floor(u / 0.15) - 0.5);
        if (dist() < 0.08 && material() === 13) swell(0.05 * smooth(0.5, 0.2, r) * (abs(v + 0.5) > 0.035 ? 1 : 0) - 0.01);
        if (r < 0.27 && abs(v + 0.5) > 0.035 && dist() < 0.05 && material() === 13) paint(-1, 14);
      } else {
        // Half a nose, half a mouth, a cheek and a chin.
        melt(smax(limb(x, v, n, 0, 0.0, 0.48, 0.01, -0.33, 0.66, 0.07, 0.105), -x, 0.02), 0.04, 15);
        melt(egg(x - 0.08, v + 0.36, n - 0.52, 0.06, 0.05, 0.06), 0.03, 15);
        melt(egg(x, v + 0.88, n - 0.34, 0.18, 0.12, 0.14), 0.08, 15);
        melt(tube(x, v, n, [0, -0.55, 0.55, 0.055, 0.1, -0.54, 0.54, 0.055, 0.27, -0.63, 0.44, 0.025]), 0.02, 16);
        melt(tube(x, v, n, [0, -0.69, 0.53, 0.06, 0.1, -0.69, 0.51, 0.06, 0.26, -0.64, 0.43, 0.025]), 0.02, 16);
        carve(egg(x - 0.27, v + 0.14, n - 0.52, 0.15, 0.07, 0.1), 0.05, 15);
        melt(egg(x - 0.34, v + 0.42, n - 0.36, 0.2, 0.2, 0.14), 0.1, 15);
      }
    }
  }
  // Furry pads and little bosses along the bottom edge.
  if (v < -0.6) {
    add(min(egg(ax - 0.42, v + 0.97, n - 0.26, 0.19, 0.11, 0.16), egg(ax - 0.76, v + 0.93, n - 0.2, 0.19, 0.13, 0.17)), 17);
    add(egg(x, v + 1.0, n - 0.26, 0.2, 0.08, 0.13), 18);
  }
  if (left) {
    const comb = 0.03 * sin(atan2(v - 0.3, ax + 0.1) * 17 + 3 * sin(hypot(ax, v - 0.3) * 9));
    add(smax(smax(block - comb, 0.1 - v, 0.1), x, 0.02), 0);
    // Snout: a broad cheek that overlaps the jaw, folds running back from the nose.
    add(smax(egg(ax - 0.28, v - 0.27, n - 0.42, 0.42, 0.24, 0.27) - comb * 0.8, x, 0.02), 5);
    add(limb(ax, v, n, 0.74, 0.76, 0.34, 0.92, 0.96, 0.3, 0.18, 0.09), 0);
    if (n > 0.2) {
      melt(tube(ax, v, n, [0.14, 0.68, 0.58, 0.08, 0.42, 0.78, 0.5, 0.1, 0.72, 0.8, 0.36, 0.08]) - comb * 0.6, 0.05, 0);
      const p = (ax - 0.46) * 0.95 + (v - 0.6) * 0.25, q = (v - 0.6) * 0.95 - (ax - 0.46) * 0.25;
      carve(egg(p, q, n - 0.56, 0.2, 0.09, 0.13), 0.04, 0);
      add(egg(p, q, n - 0.47, 0.16, 0.085, 0.09), 2);
      paint(max(disc(p + 0.02, q, 0.045, 0.06), 0.4 - n), 3);
    }
  } else {
    // Helmet: plates with cut seams, a ringed lens and a bolt beside it.
    add(smax(max(block, 0.14 - v), -x, 0.02), 1);
    if (n > 0.2) {
      if (dist() < 0.08) sink(min(abs(v - 0.36 + 0.2 * (x - 0.3)) - 0.016, max(abs(x - 0.84 + 0.2 * v) - 0.016, v - 0.7), max(abs(x - 0.16) - 0.014, 0.72 - v)), 0.04, 1, 0.02);
      const e = hypot(x - 0.48, v - 0.68);
      add(smax(e - 0.27, n - 0.6, 0.04), 6);
      carve(max(e - 0.19, 0.55 - n), 0.02, 6);
      add(smax(e - 0.155, n - 0.61, 0.05), 7);
      add(limb(x, v, n, 0.74, 0.72, 0.5, 0.88, 0.76, 0.42, 0.09, 0.1), 8);
    }
  }
  if (n > 0.2) {
    add(egg(x, v - 0.52, n - 0.64, 0.23, 0.13, 0.17), 4);
    if (dist() < 0.05) sink(max(abs(ax - 0.12) - 0.03, abs(v - 0.46) - 0.03), 0.04, 4, 0.03);
    // Locks sweep out from the middle and roll up at the ends.
    const w = tube(ax, v, n, AUTOMATON_LOCK);
    if (w > 0.25) add(w - 0.06, left ? 11 : 12);
    else for (const [a, b, c] of [[0, 0, 0], [0.09, 0.1, -0.03], [-0.09, -0.1, 0.01]]) add(tube(ax - a, v - b, n - c, AUTOMATON_LOCK) + 0.035, left ? 11 : 12);
    add(limb(ax, v, n, 0.2, 0.18, 0.62, 0.18, -0.16, 0.7, 0.105, 0.03), left ? 9 : 10);
  }
  if (ax < 0.03 && dist() < 0.05) swell(-0.03 * clamp(1 - ax / 0.022));
  return dist();
}, { step: 0.6, defaults: { eye: '#e8b838', pupil: '#1c1a1e', fang: '#f0e4c4', glass: '#24222a' } });
