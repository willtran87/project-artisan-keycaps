// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models65.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Clackeys: Igloo ----------------------------------------------------------------------------------------------
// A dome of ice blocks laid in rings round a square keystone, with an arched tunnel for a door.

const iglooRings = [0.38, 0.62, 0.89, 1.18, 1.49, 1.95];
const iglooBlocks = [7, 10, 12, 13, 14, 14];

model('6502b9f8', 'Clackeys', 'Igloo', 'body seam arch door', { seam: 'body', arch: 'body' }, (x, y, z) => {
  const r = hypot(x, y), h = z - 0.32;
  begin();
  add(h > 0 ? egg(x, y, h, 1.04, 1.04, 1.06) : r - 1.04, 0);
  if (dist() > 0.4) return dist() - 0.25;
  if (abs(dist()) < 0.08) {
    // The angle down from the pole says which ring this is, the angle round it which block.
    const a = h > 0 ? atan2(r, h) : PI / 2 - h, key = square(x * 0.94 + y * 0.34, y * 0.94 - x * 0.34) - 0.17;
    let i = 0, g = abs(key);
    while (i < 5 && a > iglooRings[i]) i++;
    if (key > 0) {
      g = min(g, abs(a - iglooRings[i]), i ? abs(a - iglooRings[i - 1]) : 9);
      const t = (atan2(y, x) / (2 * PI)) * iglooBlocks[i] + i * 0.37;
      g = min(g, (0.5 - abs(t - round(t))) * ((2 * PI) / iglooBlocks[i]) * r);
    }
    swell(-0.04 * (1 - smooth(0.01, 0.055, g)));
    paint(g - 0.024, 1);
  }
  // The tunnel, built of wedge-shaped blocks of its own.
  if (y < -0.4 && z < 1) {
    const u = z > 0.3 ? hypot(x, z - 0.3) : abs(x);
    add(smax(u - 0.47, abs(y + 0.78) - 0.37, 0.06), 2);
    if (material() === 2 && abs(dist()) < 0.08) {
      const t = z > 0.3 ? (atan2(z - 0.3, x) / PI) * 5 + 0.5 : 9, g = z > 0.3 ? (0.5 - abs(t - round(t))) * 0.6 * u : abs(z - 0.26);
      swell(-0.045 * (1 - smooth(0.012, 0.065, g)));
      paint(g - 0.028, 1);
    }
    carve(max(u - 0.3, y + 0.5), 0.02, 3);
    add(max(abs(x) - 0.32, abs(y + 0.78) - 0.34, z - 0.03), 3);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { door: '#0d1216' } });

// --- DustyCaps: Kleen ---------------------------------------------------------------------------------------------
// A squat bottle of hand sanitizer: a clear pillow of a bottle, a lattice pressed into its shoulders and a green
// pump with a blunt spout.

model('abd9979', 'DustyCaps', 'Kleen', 'body lattice pump slot', { lattice: 'body', slot: 'pump' }, (x, y, z) => {
  const r = hypot(x, y), q = r * r;
  begin();
  const w = 1.03 - 0.62 * (z - 0.4) ** 2;
  add(smax(smax(rect(x, y, w, w, 0.4) * 0.92, (z - 1.0 + 0.24 * q) * 0.88, 0.22), -z, 0.05), 0);
  if (z > 0.6 && abs(dist()) < 0.06) {
    const p = (x + y) * 2.5, t = (x - y) * 2.5, k = min(abs(p - round(p)), abs(t - round(t))), e = rect(x, y, 0.78, 0.78, 0.3);
    if (e < 0) { swell(0.05 * smooth(0, 0.06, -e) * (1 - smooth(0.08, 0.2, k))); paint(k - 0.13, 1); }
  }
  if (z > 0.7) {
    // Collar, step, stem.
    add(smax(r - 0.53, abs(z - 1.06) - 0.3, 0.09), 2);
    add(smax(r - 0.42, z - 1.45, 0.07), 2);
    add(max(r - 0.24, z - 1.6), 2);
    // The head: a round thumb rest that runs out into the spout.
    const u = -y * 0.985 - x * 0.17, t = x * 0.985 - y * 0.17, top = 1.86 - 0.1 * max(0, u);
    const f = smin(disc(u + 0.1, t, 0.36, 0.36), rect(u - 0.4, t, 0.44, 0.19 + 0.06 * smooth(0.45, 0.85, u), 0.05), 0.14);
    add(smax(f, max(z - top, 1.52 - 0.06 * max(0, u) - z), 0.1), 2);
    carve(box(u - 0.86, t, z - 1.62, 0.06, 0.13, 0.055, 0.03), 0.02, 3);
  }
  return dist();
}, { step: 0.7 });

// --- DustyCaps: Vidzu ---------------------------------------------------------------------------------------------
// A skull looking out of the jaws of a big cat: the nose and lip hang over the brow, two fangs stand
// at the temples and two more climb from the lower jaw across the teeth.

const vidzuLip = [0.1, 0.4, 0.54, 0.17, 0.5, 0.44, 0.5, 0.21, 0.92, 0.28, 0.28, 0.15];
const vidzuJaw = [0.95, 0.02, 0.1, 0.1, 0.94, -0.6, 0.16, 0.13, 0.84, -0.86, 0.18, 0.13, 0.56, -0.96, 0.24, 0.13, 0, -0.98, 0.28, 0.13];
const vidzuNose = [0, 0.0, 0.05, -0.02, 0.11, -0.27, 0.06, -0.33, 0, -0.27];

model('e3ee973d', 'DustyCaps', 'Vidzu', 'body skull hollow tooth eye', { skull: 'body', tooth: 'skull', eye: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.18, 0.16, 0.12), 0);
  if (n > -0.4) {
    // The skull lies in the open mouth.
    melt(egg(x, v + 0.02, n - 0.06, 0.8, 0.5, 0.42), 0.06, 1);
    if (n > 0 && v < 0.3) {
      melt(limb(ax, v, n, 0.28, -0.35, 0.42, 0.82, -0.26, 0.24, 0.12, 0.14), 0.12, 1);
      melt(limb(ax, v, n, 0.2, 0.12, 0.44, 0.74, 0.12, 0.3, 0.08, 0.08), 0.08, 1);
      melt(egg(x, v + 0.6, n - 0.18, 0.52, 0.28, 0.3), 0.05, 1);
      carve(egg(ax - 0.44, v + 0.08, n - 0.56, 0.23, 0.155, 0.3), 0.04, 2);
      add(egg(ax - 0.43, v + 0.13, n - 0.24, 0.12, 0.075, 0.08), 4);
      melt(limb(x, v, n, 0, 0.1, 0.46, 0, -0.03, 0.54, 0.09, 0.07), 0.06, 1);
      carve(max(poly(ax, v, vidzuNose), 0.22 - n), 0.02, 2);
      carve(egg(ax - 0.7, v + 0.53, n - 0.42, 0.12, 0.07, 0.22), 0.04, 2);
      // Two rows of teeth, closed.
      if (v < -0.4) {
        const row = v > -0.63 ? 0 : 1, a = abs(every(x + row * 0.03, 8, 0.115));
        const c = 0.44 - 0.5 * x * x;
        add(box(every(x + row * 0.03, 8, 0.115), v + (row ? 0.74 : 0.54), n - c + row * 0.02, 0.05, 0.085, 0.06, 0.035), 3);
        if (a > 0.06 && material() === 1 && ax < 0.5 && v > -0.84) paint(-1, 2);
        add(limb(ax, v, n, 0.38, -0.86, 0.38, 0.35, -0.44, 0.54, 0.1, 0.03), 3);
        add(box(every(ax - 0.71, 2, 0.13), v + 0.74, n - 0.24, 0.055, 0.12, 0.1, 0.04), 3);
      }
    }
    melt(tube(ax, v, n, vidzuJaw), 0.05, 0);
    if (v > -0.25) {
      // Cat: forehead, ears, broad nose, a lip on each side.
      melt(egg(x, v - 0.62, n - 0.02, 0.86, 0.36, 0.42), 0.1, 0);
      melt(egg(ax - 0.76, v - 0.72, n - 0.06, 0.25, 0.24, 0.2), 0.04, 0);
      carve(egg(ax - 0.77, v - 0.74, n - 0.28, 0.14, 0.13, 0.1), 0.04, 0);
      add(tube(ax, v, n, vidzuLip), 0);
      if (n > 0.3) carve(limb(x, v, n, 0, 0.5, 0.82, 0, 0.24, 0.76, 0.035), 0.05, 2);
      add(smax(rect(x, v - 0.74, 0.27 + 0.15 * smooth(1.0, 0.6, v), 0.26, 0.16), abs(n - 0.44) - 0.38, 0.18), 0);
      if (n > 0.5) carve(limb(ax, v, n, 0.16, 0.62, 0.84, 0.29, 0.7, 0.78, 0.08, 0.045), 0.03, 2);
      // The band of small teeth under the lip, and the temple fangs.
      add(box(x, v - 0.16, n - 0.46 + 0.3 * x * x, 0.62, 0.05, 0.1, 0.03), 3);
      if (material() === 3) sink(max(abs(abs(every(x, 11, 0.112)) - 0.056) - 0.014, ax - 0.6), 0.03, 2, 0.01);
      add(limb(ax, v, n, 0.84, 0.2, 0.3, 0.9, -0.12, 0.34, 0.1, 0.045), 3);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Inkblot Caps: Hat Jack ---------------------------------------------------------------------------------------
// Jack in a little top hat stuck to the back edge of his key: big pie eyes, brows running down to the middle,
// a round black nose, a grin from side to side and a crumpled bow on the front.

const hatjackBow = [-0.74, -0.84, 0.66, 0.07, -0.6, -0.9, 0.58, 0.1, -0.42, -0.9, 0.6, 0.07, -0.2, -0.93, 0.56, 0.12, 0, -0.93, 0.6, 0.08, 0.2, -0.93, 0.54, 0.12, 0.42, -0.9, 0.58, 0.07, 0.62, -0.92, 0.5, 0.1, 0.76, -0.84, 0.6, 0.07];

model('86d2ba60', 'Inkblot Caps', 'Hat Jack', 'body brow eye pupil nose lip tooth bow hat', { pupil: 'brow', nose: 'brow', lip: 'brow', bow: 'brow', hat: 'brow' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.03;
  begin();
  add(cap(x, y, z, 0.77, 0.06, 0, 1.08), 0);
  if (z > 0.8) {
    add(egg(ax - 0.38, w - 0.27, z - 1.07, 0.275, 0.275, 0.12), 2);
    const p = x - sign(x) * 0.38 - 0.02, q = w - 0.265;
    if (material() === 2) paint(max(disc(p, q, 0.195, 0.205), abs(q) < -1.05 * (p + 0.02) ? 1 : -1), 3);
    // Brows: flat rolls, the left one steeper.
    add(x < 0 ? limb(x, w, z, -0.46, 0.68, 1.13, -0.1, 0.53, 1.16, 0.085) : limb(x, w, z, 0.1, 0.51, 1.16, 0.52, 0.57, 1.13, 0.08), 1);
    // The grin: a rope of black round the teeth.
    const g = w + 0.42 - 0.42 * x * x, d = rect(x, g, 0.61, 0.22, 0.21);
    raise(d, 0.04, 6);
    if (material() === 6) sink(max(abs(x - 0.2 * round(x / 0.2)) - 0.013, abs(g) - 0.19), 0.03, 5, 0.01);
    add(hypot(d, z - 1.11) - 0.052, 5);
    add(egg(x, w, z - 1.1, 0.12, 0.12, 0.09), 4);
  }
  if (y > 0.4) {
    // The hat leans back over the edge: a brim and two rolls of crown.
    const t = (y - 0.92) * 0.8 + (z - 1.12) * 0.6, s = (z - 1.12) * 0.8 - (y - 0.92) * 0.6, r = hypot(x - 0.3, s);
    add(smax(r - 0.29, abs(t) - 0.055, 0.08), 8);
    add(smax(r - 0.21, abs(t - 0.12) - 0.07, 0.09), 8);
    add(smax(r - 0.19, abs(t - 0.25) - 0.07, 0.09), 8);
  }
  if (y < -0.6) add(tube(x, y, z, hatjackBow) - 0.02, 7);
  return dist();
}, { step: 0.75, defaults: { brow: '#1a191d', eye: '#f4f2ee', tooth: '#f4f2ec' } });

// --- Inkblot Caps: Piñata -----------------------------------------------------------------------------------------
// A key papered with rows of cut fringe, four colors over and over, each row lapping over the one below it.

model('fcd8e8a5', 'Inkblot Caps', 'Piñata', 'body pink teal purple', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.1, 0, 1.02), 0);
  if (abs(dist()) < 0.12) {
    const w = y - 0.04, top = z > 0.86 && rect(x, w, 0.6, 0.62, 0.06) < 0;
    let f, u, m;
    if (top) {
      // Purple at the back, then teal, pink, and yellow at the front edge.
      const k = clamp((0.62 - w) / 0.295, 0, 3.99), i = floor(k);
      f = k - i; u = x; m = 3 - i;
      if (i === 3) f = min(f, 0.75);
    } else {
      const k = clamp((1.02 - z) / 0.255, 0, 3.99), i = floor(k);
      f = k - i; u = abs(x) > abs(w) ? w : x; m = i;
    }
    const t = u * 9.5 + 0.9 * noise(u * 5, m * 3.1, top ? 1 : 2, 3), c = abs(t - round(t)) * 2;
    swell(0.065 * f * smooth(1, 0.86, f) - 0.026 * smooth(0.55, 1, c));
    paint(-1, m);
  }
  return dist();
}, { step: 0.55 });

// --- jankycaps: Terrazzo ------------------------------------------------------------------------------------------
// A plain key with sharp edges, sawn from a block of stone chips.

const terrazzoChips = (() => {
  const out = [];
  for (let i = 0; i < 2600 && out.length < 330; i++) {
    const a = (k) => noise(i * 1.37 + k * 7.7, k * 3.3 + 0.5, i * 0.71, 11);
    const h = (k) => { const s = sin(i * 127.1 + k * 311.7) * 43758.5453; return s - floor(s); };
    const c = [h(1) * 2.1 - 1.05, h(2) * 2.1 - 1.05, h(3) * 1.25], r = 0.06 + 0.15 * h(4) ** 1.3;
    if (out.some((o) => hypot(o.c[0] - c[0], o.c[1] - c[1], o.c[2] - c[2]) < (o.r + r) * 0.9 + 0.02)) continue;
    // Six cut faces, spread round the chip and knocked about.
    const planes = [];
    for (let j = 0; j < 6; j++) {
      const q = 1 - (2 * j + 1) / 6 + (h(j + 10) - 0.5) * 0.3, t = j * 2.4 + h(j + 20) * 1.2 + a(j), s = sqrt(max(0, 1 - q * q));
      planes.push([s * cos(t), s * sin(t), q, r * (0.5 + 0.55 * h(j + 30))]);
    }
    out.push({ c, r, planes });
  }
  return out;
})();

model('283104ce', 'jankycaps', 'Terrazzo', 'body chip', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.015, 0.02, 1.1), 0);
  if (abs(dist()) < 0.012) {
    for (const { c, r, planes } of terrazzoChips) {
      const p = x - c[0], q = y - c[1], s = z - c[2];
      if (p * p + q * q + s * s > r * r * 2.2) continue;
      let d = -9;
      for (const n of planes) d = max(d, p * n[0] + q * n[1] + s * n[2] - n[3]);
      if (d < 0) { paint(-1, 1); break; }
    }
  }
  return dist();
}, { step: 0.85 });

// --- jankycaps: Wisdom --------------------------------------------------------------------------------------------
// A molar standing in a tall key of gum.

model('248d5f39', 'jankycaps', 'Wisdom', 'body tooth', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.6, 0.3, -0.05, 1.12), 0);
  if (z > 0.7) {
    x *= 0.93;
    const w = (y - 0.03) * 0.93, r = rect(x, w, 0.5 + 0.16 * (z - 1.05) * (1.5 - z) * 4, 0.47 + 0.16 * (z - 1.05) * (1.5 - z) * 4, 0.26);
    melt(hypot(max(rect(x, w, 0.5, 0.47, 0.26), -0.2), z - 1.06) - 0.09, 0.08, 0);
    // The crown: five knobs round a basin, with grooves running down between them.
    let d = smax(r, abs(z - 1.2) - 0.34, 0.24);
    d = smin(d, egg(x + 0.25, w + 0.24, z - 1.44, 0.25, 0.23, 0.22), 0.08);
    d = smin(d, egg(x - 0.26, w + 0.22, z - 1.42, 0.23, 0.22, 0.22), 0.08);
    d = smin(d, egg(x + 0.24, w - 0.23, z - 1.5, 0.24, 0.22, 0.22), 0.08);
    d = smin(d, egg(x - 0.12, w - 0.28, z - 1.5, 0.19, 0.18, 0.2), 0.08);
    d = smin(d, egg(x - 0.36, w - 0.1, z - 1.46, 0.16, 0.18, 0.19), 0.08);
    d = smax(d, -egg(x, w, z - 1.62, 0.17, 0.15, 0.2), 0.12);
    add(d, 1);
  }
  return dist();
}, { step: 0.7 });

// --- Just Another Keymaker: Gramps --------------------------------------------------------------------------------
// An old man asleep in his chair: two huge round lenses, a drop of a nose between them, a moustache that hangs down
// to the corners, and the whole front of the key for a chin.

const grampsLip = [0.08, -0.2, 1.06, 0.17, 0.42, -0.24, 1.08, 0.22, 0.74, -0.42, 0.98, 0.2, 0.84, -0.62, 0.74, 0.12];

model('5b9dc2fa', 'Just Another Keymaker', 'Gramps', 'body lens nose', { lens: 'body', nose: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.14, -0.04, 1.08), 0);
  if (z > 0.3) {
    // Ears at the sides, a tuft behind each lens.
    melt(egg(ax - 0.93, y - 0.36, z - 0.86, 0.12, 0.3, 0.36), 0.04, 0);
    melt(egg(ax - 0.5, y - 0.86, z - 0.94, 0.34, 0.14, 0.2), 0.04, 0);
    // The moustache, creased where it folds over the cheek.
    if (y < 0.3) {
      const d = tube(ax, y, z, grampsLip);
      add(d, 0);
      if (abs(dist()) < 0.06 && ax > 0.26 && ax < 0.7 && z > 0.9) swell(-0.016 * smooth(-0.4, 1, sin((ax - 0.25 * y) * 21)) * smooth(0.26, 0.34, ax) * smooth(0.7, 0.6, ax));
    }
    const t = z - 0.06 * (y - 0.42);
    add(smax(hypot(ax - 0.475, y - 0.42) - 0.47, abs(t - 1.06) - 0.23, 0.08), 1);
    add(limb(x, y, z, 0, 0.14, 1.2, 0, -0.38, 1.28, 0.1, 0.285), 2);
  }
  return dist();
}, { step: 0.75 });

// --- Just Another Keymaker: Oddities ------------------------------------------------------------------------------
// Three one-offs: a catching ball in two halves on a square key, a lump covered in eyes, and Derpy with the long nose.

const odditiesBall = (x, y, z) => {
  const r = hypot(x, y);
  begin();
  add(cap(x, y, z, 0.74, 0.02, 0, 0.8), 0);
  if (z > 0.4) {
    // Two thick half moons with a slot between them and a round hole in the middle.
    let d = smax(r - 1.02, z - 1.22 + 0.2 * r * r, 0.16);
    d = smax(d, 0.045 - abs(y), 0.05);
    d = smax(d, 0.37 - r, 0.08);
    d = smax(d, 0.6 - z, 0.08);
    add(d, y > 0 ? 1 : 0);
    add(egg(x, y, z - 0.96, 0.31, 0.31, 0.34), 2);
  }
  return dist();
};

const odditiesLump = (x, y, z) => {
  return smax(cap(x, y, z, 0.76, 0.34, 0, 1.34), egg(x, y, z - 0.2, 1.32, 1.32, 1.24), 0.12);
};
// Where the eyes sit when you look at the lump face on: across, up, size, and 0 ball, 1 ringed, 2 almond, 3 a bump without a pupil.
const odditiesEyes = [
  [-0.86, 0.72, 0.19, 0], [-0.46, 0.88, 0.17, 0], [0.5, 0.9, 0.17, 0], [-0.64, 0.44, 0.21, 0], [0.0, 0.62, 0.2, 2], [0.5, 0.34, 0.19, 3],
  [0.17, 0.13, 0.19, 1], [-0.42, -0.0, 0.19, 1], [0.54, -0.12, 0.17, 1], [0.04, -0.34, 0.2, 0], [-0.4, -0.45, 0.17, 1], [-0.8, -0.42, 0.18, 0], [-0.26, -0.84, 0.2, 0],
  [0.34, -0.58, 0.17, 1], [0.74, -0.58, 0.19, 1], [0.84, 0.46, 0.16, 0], [0.86, -0.04, 0.17, 0], [0.1, -0.86, 0.13, 0], [0.62, -0.9, 0.12, 1], [-0.84, 0.12, 0.14, 0],
].map(([a, b, r, kind]) => {
  // Walk in from outside until the lump is there.
  let n = 1.6;
  for (let i = 0; i < 60; i++) n -= max(0, odditiesLump(a, b * C - n * S, 0.6 + b * S + n * C)) * 0.7;
  return [a, b * C - n * S, 0.6 + b * S + n * C, r * 1.16, kind];
}).concat([[-0.5, 0.66, 0.19, 0], [0.08, 0.4, 0.2, 1], [-0.12, 0.98, 0.17, 0], [0.62, 0.3, 0.17, 1], [0.7, 0.86, 0.16, 0]].map(([a, b, r, kind]) => {
  let n = 1.6;
  for (let i = 0; i < 60; i++) n -= max(0, odditiesLump(n, a, b)) * 0.7;
  return [n, a, b, r, kind];
})).map(([a, b, c, r, kind]) => {
  const e = 0.02, f = odditiesLump, g = [f(a + e, b, c) - f(a - e, b, c), f(a, b + e, c) - f(a, b - e, c), f(a, b, c + e) - f(a, b, c - e)], l = hypot(...g);
  return [a, b, c, r, kind, g[0] / l, g[1] / l, g[2] / l];
});

const odditiesStare = (x, y, z) => {
  begin();
  const base = odditiesLump(x, y, z);
  add(base, 0);
  if (base > 0.5) return base - 0.3;
  melt(egg(x, y - 0.3, z - 1.2, 0.42, 0.34, 0.3), 0.1, 0);
  for (const [a, b, c, r, kind, p, q, s] of odditiesEyes) {
    const dx = x - a, dy = y - b, dz = z - c;
    if (dx * dx + dy * dy + dz * dz > 0.25) continue;
    const h = dx * p + dy * q + dz * s, u = sqrt(max(0, dx * dx + dy * dy + dz * dz - h * h));
    if (kind === 0 || kind === 3) melt(ball(dx - p * r * 0.25, dy - q * r * 0.25, dz - s * r * 0.25, r), 0.04, 0);
    else {
      // A lid drawn round the eye like the rim of a crater.
      const o = kind === 2 ? hypot(dx * 0.72, u * 0.6 + 0.4 * hypot(dy, dz)) : u;
      melt(hypot(o - r * 0.95, h) - 0.045, 0.04, 0);
      carve(max(abs(o - r * 0.68) - 0.03, abs(h) - 0.05), 0.02, 3);
      add(ball(dx, dy, dz, r * 0.6), 0);
    }
    if (kind < 3) {
      const t = kind ? r * 0.6 : r * 1.25;
      carve(ball(dx - p * t, dy - q * t, dz - s * t, 0.07), 0.02, 3);
    }
  }
  return dist();
};

const odditiesDerpy = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, s = x < 0 ? 0 : 1, ex = s ? x - 0.42 : x + 0.37, ey = v - 0.42;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.14, 0.22, 0.14), 0);
  if (n > -0.5) {
    // Brows and lids swell out round both eyes; a wen on top.
    melt(egg(ex, ey - 0.12, n - 0.12, 0.44, 0.38, 0.3), 0.1, 0);
    melt(egg(x + 0.03, v - 0.92, n - 0.06, 0.17, 0.15, 0.18), 0.05, 0);
    if (n > 0) {
      carve(egg(ex, ey, n - 0.5, s ? 0.24 : 0.27, s ? 0.2 : 0.23, 0.22), 0.03, 3);
      add(egg(ex, ey + 0.015, n - 0.31, s ? 0.2 : 0.23, s ? 0.165 : 0.19, 0.17), 0);
      // Bags under them, then the long mouth.
      melt(egg(x - (s ? 0.56 : -0.52), v - 0.01, n - 0.16, 0.42, 0.23, 0.3), 0.05, 0);
      carve(limb(x, v, n, -0.74, -0.24, 0.37, 0.76, -0.22, 0.37, 0.05), 0.03, 3);
      melt(egg(x, v + 0.56, n - 0.04, 0.86, 0.34, 0.34), 0.1, 0);
      // The nose starts between the eyes and swings to one side.
      add(smin(limb(x, v, n, 0.03, 0.56, 0.42, 0.03, 0.04, 0.54, 0.05, 0.21), limb(x, v, n, 0.03, 0.04, 0.54, 0.29, -0.42, 0.5, 0.21, 0.25), 0.1), 0);
      // A tusk at each corner of the mouth, one pointed and one broken off.
      add(limb(x, v, n, -0.58, -0.3, 0.36, -0.68, -0.06, 0.42, 0.17, 0.05), 0);
      add(limb(x, v, n, 0.7, -0.32, 0.3, 0.8, -0.16, 0.42, 0.14, 0.11), 0);
    }
    // One long ear, one stub.
    if (x < 0) melt(limb(x, v, n, -0.95, 0.56, 0.2, -0.98, -0.1, 0.08, 0.07, 0.15), 0.05, 0);
    else melt(egg(x - 0.94, v - 0.6, n - 0.02, 0.12, 0.09, 0.09), 0.03, 0);
  }
  return dist();
};

model('e713686e', 'Just Another Keymaker', 'Oddities', 'body upper button crease', { upper: 'body', button: 'body', crease: 'body' }, odditiesBall, { step: 0.7, shapes: {
  eyes: { map: odditiesStare, of: (name) => name === 'Unnamed 3' },
  derpy: { map: odditiesDerpy, of: (name) => ['Derpy', 'Unnamed 4'].includes(name) },
} });

// --- Key Capital: Jester/Salem v1 ---------------------------------------------------------------------------------
// The first Salem as a jester: a flat clear key drawn up into two ears, a bell in each, and a scowling skull
// in a red hood set behind the front.

const jesterFront = [-0.2, 0.78, 0.4, 0.84, 0.66, 0.95, 0.88, 1.08, 0.9, 0.7, 0.88, -0.2, 0.9, -0.8, -0.2, -0.8];
const jesterSkull = [-0.2, 0.4, 0.62, 0.4, 0.71, 0.12, 0.66, -0.09, 0.47, -0.17, 0.36, -0.26, 0.37, -0.48, 0.3, -0.56, -0.2, -0.56];
const jesterSocket = [0.13, 0.1, 0.3, 0.2, 0.52, 0.3, 0.6, 0.2, 0.54, 0.0, 0.36, -0.06, 0.2, -0.0];

model('d9a6f018', 'Key Capital', 'Jester/Salem v1', 'body skull hood bell socket iris glass', { glass: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.05, 1.02, 0.26, 0.06), 0);
  add(slab(poly(ax, v, jesterFront), n, -0.12, 0.3, 0.05), 0);
  if (n > 0.1) {
    // Hood: a soft red band, dipping to a point in the middle, running up into the ears.
    const low = v - 0.36 + 0.12 * ax * ax, high = v - 0.56 - 0.46 * ax;
    paint(-high, 6);
    const k = poly(ax * 0.92, v * 0.96, jesterSkull);
    if (low < 0 && k < 0.075) paint(-1, 4);
    if (k < 0.1) {
      raise(k + 0.02, 0.09 - 0.12 * ax * ax, 1, 0.07);
      melt(limb(ax, v, n, 0.12, 0.2, 0.38, 0.56, 0.36, 0.34, 0.05, 0.04), 0.04, 1);
      carve(max(poly(ax, v, jesterSocket), 0.3 - n), 0.02, 4);
      const e = hypot(ax - 0.355, v - 0.115);
      add(smax(e - 0.155, n - 0.36, 0.03), 5);
      if (material() === 5) paint(e - 0.09, 4);
      carve(max(disc(ax - 0.045, v + 0.1, 0.075, 0.1), 0.3 - n), 0.02, 4);
      // Upper teeth, dark at the roots.
      if (v < -0.3) carve(max(abs(abs(every(x, 6, 0.115)) - 0.0575) - 0.014, v + 0.36, 0.36 - n), 0.01, 4);
      melt(limb(ax, v, n, 0.36, -0.12, 0.38, 0.64, -0.02, 0.33, 0.06, 0.05), 0.05, 1);
    }
    add(max(smax(abs(n - 0.24) - 0.18 + 0.12 * ax * ax - 0.02 * sin(ax * 9 + v * 6), high, 0.05), -low, poly(ax, v, jesterFront) + 0.03), 2);
    add(ball(ax - 0.68, v - 0.74, n - 0.38, 0.14), 3);
    if (ax > 0.7) paint(0.88 - v + 0.2 * (0.88 - ax), 4);
  }
  if (ax > 0.8) paint(egg(ax - 0.9, v - 0.02, n - 0.1, 0.14, 0.2, 0.1), 1);
  return dist();
}, { step: 0.7, defaults: { socket: '#141014' } });

// --- D.Slime: Tailed Beasts’re serials ----------------------------------------------------------------------------
// Beasts from an old tale, one to a key. Son Gokū the red ape: shaggy, a pale face with ruby eyes under a yellow
// crown whose ends turn up like horns, his hands and feet on the corners of the key.

const beastsCrown = [-0.02, 0.2, 0.34, 0.16, 0.62, 0.15, 0.8, 0.24, 0.9, 0.42, 0.88, 0.6, 1.0, 0.74, 0.86, 0.82, 0.72, 0.72, 0.72, 0.5, 0.64, 0.38, 0.4, 0.4, 0.36, 0.5, 0.3, 0.55, -0.02, 0.55];
const beastsToes = [
  [-0.88, -0.7, 0.3, -0.92, -0.84, 0.36], [-0.66, -0.76, 0.34, -0.68, -0.92, 0.36], [0.48, -0.78, 0.34, 0.46, -0.93, 0.36], [0.68, -0.76, 0.35, 0.68, -0.92, 0.37], [0.88, -0.7, 0.3, 0.92, -0.84, 0.34],
  [-0.9, 0.96, 0.2, -0.92, 1.12, 0.22], [-0.7, 1.0, 0.2, -0.7, 1.16, 0.22], [0.42, 0.96, 0.2, 0.42, 1.1, 0.24], [0.64, 0.98, 0.2, 0.64, 1.13, 0.24], [0.86, 0.98, 0.2, 0.88, 1.13, 0.24],
];

const beastsApe = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.2, 0.2, 0.2), 0);
  if (n > -0.5) {
    melt(egg(x, v - 0.02, n - 0.06, 0.86, 0.84, 0.42), 0.16, 0);
    // Arms along the back edge, feet at the front corners.
    melt(limb(x, v, n, x < 0 ? -0.8 : 0.3, x < 0 ? 0.66 : 0.8, 0.08, x < 0 ? -0.78 : 0.86, 0.94, 0.12, 0.18, 0.17), 0.06, 0);
    melt(limb(x, v, n, x < 0 ? -0.76 : 0.5, -0.86, 0.2, x < 0 ? -0.8 : 0.86, -0.82, 0.18, 0.17, 0.17), 0.05, 0);
    if (dist() < 0.07) {
      // Fur combed outwards from the face.
      const a = atan2(v + 0.05, x), r = hypot(x, v + 0.05);
      swell((0.014 * sin(a * 27 + 9 * noise(x * 3, v * 3, 1, 4)) + 0.05 * (noise(x * 5, v * 5, n * 5, 6) - 0.5)) * smooth(0.42, 0.6, r) * smooth(0.1, 0.6, z));
    }
    if (dist() < 0.4 && (v < -0.5 || v > 0.7)) for (const t of beastsToes) {
      if ((x < 0) !== (t[0] < 0) || (v < 0) !== (t[1] < 0)) continue;
      add(limb(x, v, n, ...t, 0.08, 0.065), 1);
      if (material() === 1) paint(ball(x - t[3], v - t[4], n - t[5], 0.075), 6);
    }
    // Ears like handles.
    add(smax(hypot(ax - 0.95, (v + 0.06) * 0.8) - 0.2, abs(n - 0.16) - 0.09, 0.08), 2);
    carve(egg(ax - 0.99, v + 0.06, n - 0.27, 0.1, 0.13, 0.08), 0.03, 2);
    if (n > 0) {
      add(egg(x, v + 0.06, n - 0.4, 0.55, 0.42, 0.2), 2);
      add(egg(x, v + 0.36, n - 0.56, 0.2, 0.13, 0.14), 2);
      add(egg(ax - 0.33, v + 0.08, n - 0.56, 0.145, 0.145, 0.08), 4);
      carve(egg(ax - 0.075, v + 0.36, n - 0.7, 0.04, 0.06, 0.06), 0.02, 1);
      // The crown, a plate in the middle of it with a scroll at each end.
      const c = poly(ax, v, beastsCrown);
      add(smax(c, abs(n - 0.52 + 0.2 * x * x) - 0.13, 0.08), 3);
      if (ax < 0.4) {
        add(smax(rect(x, v - 0.36, 0.38, 0.17, 0.1), abs(n - 0.6) - 0.1, 0.06), 3);
        if (material() === 3) sink(max(abs(hypot(ax - 0.21, v - 0.35) - 0.085) - 0.02, 0.27 - v - 0.1 * ax), 0.04, 3, 0.02);
      }
    }
  }
  return dist();
};

// Chōmei the beetle: a horned helmet with a ridge from front to back, light behind a row of round-ended slots, and
// orange wings standing up behind it.
const beastsWings = [[0, 0.36, 0.0, 0.16, 0.34], [0.36, 0.34, 0.28, 0.21, 0.38], [0.68, 0.22, 0.55, 0.2, 0.36]];

const beastsBeetle = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.3, 0, 1.0), n - 0.42, 0.24), 0);
  // The dome, creased along the middle.
  melt(egg(x, y - 0.1, z - 0.7, 0.72, 0.8, 0.66), 0.08, 0);
  melt(limb(x, y, z, 0, -0.42, 1.1, 0, 0.2, 1.4, 0.1, 0.13), 0.16, 0);
  if (z > 0.5) {
    // A curved rim that sweeps up into a point on either side.
    melt(tube(ax, v, n, [0, -0.02, 0.44, 0.1, 0.5, 0.0, 0.42, 0.12, 0.84, 0.22, 0.26, 0.13, 0.96, 0.56, 0.2, 0.04]), 0.1, 0);
    const up = (y - 0.36) * 0.78 + (z - 1.16) * 0.62, out = (z - 1.16) * 0.78 - (y - 0.36) * 0.62;
    for (const [a, b, lean, w, h] of beastsWings) {
      const p = (ax - a) * cos(lean) - (up - b) * sin(lean), q = (up - b) * cos(lean) + (ax - a) * sin(lean);
      add(egg(p, q, out + 0.06 + 0.1 * a, w, h, 0.08), 3);
      if (material() === 3) paint(q + 0.7 * abs(p) + 0.02, 6);
    }
  }
  if (n > 0) {
    const s = min(rect(ax - 0.21, v + 0.42, 0.13, 0.31, 0.13), rect(ax - 0.61, v + 0.36, 0.1, 0.2, 0.1));
    carve(max(s, 0.1 - n), 0.05, 0);
    if (s < 0.02) { const d = egg(x, y, z - 0.3, 1.04, 0.98, 0.67); add(max(d, s - 0.01), 4); }
  }
  if (ax > 0.7) { const s = rect(y + 0.34, z - 0.5, 0.08, 0.18, 0.08); if (s < 0) paint(-1, 4); }
  // Scalloped feet.
  if (z < 0.3) carve(max(abs(abs(every(x, 4, 0.44)) - 0.22) - 0.05 + z * 0.3, y + 0.7), 0.05, 0);
  return dist();
};

// Shukaku the badger: a round clear head with a black mask, brown swirls over the brow and a jagged mouth from ear to ear.
const beastsMask = [0, 0.2, 0.3, 0.33, 0.62, 0.34, 0.92, 0.46, 0.76, 0.14, 0.62, 0.02, 0.54, -0.16, 0.4, 0.04, 0.2, 0.06, 0, 0.1];
const beastsBite = [-0.95, -0.12, -0.78, -0.36, -0.6, -0.22, -0.42, -0.4, -0.2, -0.3, 0, -0.42, 0.2, -0.3, 0.42, -0.4, 0.6, -0.22, 0.78, -0.36, 0.95, -0.12];

const beastsBadger = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.1, 0, 0.6), 0);
  melt(egg(x, v - 0.06, n - 0.0, 0.98, 0.88, 0.7), 0.1, 0);
  // Ears, a paw at the left side, the end of the tail over the crown.
  add(egg(ax - 0.72, v - 0.76, n + 0.04, 0.24, 0.24, 0.14), 1);
  carve(egg(ax - 0.72, v - 0.76, n - 0.13, 0.15, 0.15, 0.1), 0.03, 0);
  melt(min(ball(x + 0.1, v - 0.98, n + 0.06, 0.2), ball(x - 0.12, v - 0.96, n + 0.04, 0.18), ball(x + 0.3, v - 0.92, n + 0.06, 0.15)), 0.05, 0);
  if (x < -0.7) {
    melt(limb(x, y, z, -0.92, 0.1, 0.4, -1.0, -0.16, 0.72, 0.13, 0.14), 0.05, 0);
    const k = every(y + 0.18, 3, 0.11);
    add(limb(x, k, z, -1.0, 0, 0.82, -1.03, 0, 0.92, 0.055, 0.035), 1);
  }
  if (n > 0) {
    let bite = 9, t = 0;
    for (let i = 0; i < 20; i += 2) {
      bite = min(bite, line(x, v, beastsBite[i], beastsBite[i + 1], beastsBite[i + 2], beastsBite[i + 3], 0.018));
      if (x >= beastsBite[i] && x < beastsBite[i + 2]) t = lerp(beastsBite[i + 1], beastsBite[i + 3], (x - beastsBite[i]) / (beastsBite[i + 2] - beastsBite[i]));
    }
    if (material() === 0 && dist() < 0.06) {
      // The lower jaw sits a step behind the upper one.
      if (v < t) { swell(-0.045); paint(-1, 2); }
      paint(bite, 1);
      const e = noise(x * 3, v * 3, 0, 9) * 0.03;
      paint(poly(ax, v, beastsMask), 1);
      paint(min(
        abs(hypot(ax - 0.27, v - 0.6) - 0.13) - 0.03 - (v > 0.6 ? e : -0.06 * (ax > 0.27 ? 1 : 0)), line(ax, v, 0.27, 0.6, 0.33, 0.58, 0.035),
        line(ax, v, 0.05, 0.66, 0.06, 0.42, 0.028), line(ax, v, 0.5, 0.66, 0.66, 0.5, 0.045), line(ax, v, 0.8, 0.1, 0.94, 0.02, 0.05),
        line(ax, v, 0.32, -0.68, 0.46, -0.62, 0.035), line(ax, v, 0.6, -0.54, 0.7, -0.44, 0.035)), 1);
    }
    add(egg(ax - 0.42, v - 0.17, n - 0.62, 0.15, 0.15, 0.1), 4);
    add(egg(x, v - 0.02, n - 0.7, 0.18, 0.11, 0.09), 1);
  }
  if (z < 0.5 && material() === 0) paint(max(noise(x * 5 + 2, y * 5, z * 2.4, 7) - 0.3, 0.06 - z), 1);
  return max(dist(), -z);
};

// Saiken the slug: a wet white pillow, eyes on stalks, six stubby tails along the back.
const beastsTails = [[-0.86, 0.72, -0.3], [-0.52, 0.86, -0.14], [-0.17, 0.92, -0.04], [0.17, 0.92, 0.04], [0.52, 0.86, 0.14], [0.86, 0.72, 0.3]];

const beastsSlug = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(rect(x, y, 1.0, 1.0, 0.24) + 0.16 * z * z, z - 0.5 - 0.04 * sin(x * 7 + y * 3), 0.24), 0);
  melt(egg(x, y - 0.04, z - 0.42, 0.9, 0.92, 0.78), 0.18, 0);
  if (z > 0.4) {
    for (const [a, b, l] of beastsTails) melt(limb(x, y, z, a, b, 0.7, a + l * 0.5, b + 0.14, 0.96, 0.16, 0.12), 0.07, 0);
    // Wet blisters.
    for (const [a, b, r] of [[-0.52, 0.02, 0.09], [-0.34, -0.2, 0.1], [0.02, -0.44, 0.14], [0.3, -0.34, 0.1], [-0.06, -0.08, 0.08], [0.56, -0.12, 0.08], [-0.42, -0.58, 0.08]]) melt(ball(x - a, y - b, z - 0.42 - 0.76 * sqrt(max(0, 1 - (a / 0.9) ** 2 - ((b - 0.04) / 0.92) ** 2)), r), 0.05, 0);
    melt(limb(ax, y, z, 0.52, 0.3, 1.0, 0.6, 0.3, 1.42, 0.17, 0.11), 0.1, 0);
    add(ball(ax - 0.62, y - 0.28, z - 1.6, 0.235), 4);
    if (material() === 4) paint(ball(ax - 0.64, y - 0.24, z - 1.86, 0.16), 5);
  }
  return max(dist(), -z);
};

// Matatabi the cat of blue flame: a great smooth muzzle with a pink nose on top of it, green eyes in black lashes,
// ears like two tongues of fire.
const beastsLash = [0.3, 0.44, 0.44, 0.03, 0.42, 0.62, 0.38, 0.08, 0.7, 0.6, 0.24, 0.07, 0.98, 0.72, 0.08, 0.015];

const beastsCat = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.18, 0.16, 0.16), 0);
  if (n > -0.5) {
    melt(egg(x, v - 0.14, n - 0.04, 0.84, 0.72, 0.46), 0.14, 0);
    if (dist() < 0.06) swell(0.024 * sin(v * 17 + 7 * noise(x * 2.2, v * 2.2, n, 3)) * smooth(0.5, 0.75, hypot(x, v + 0.25)) * smooth(0.2, 0.6, z));
    // Ears, each a lick of flame with a smaller one beside it.
    melt(min(limb(ax, v, n, 0.44, 0.74, 0.04, 0.5, 1.04, 0.06, 0.28, 0.15), limb(ax, v, n, 0.66, 0.74, 0.02, 0.8, 0.96, 0.02, 0.14, 0.07)), 0.08, 3);
    // Pink toes at the back corner.
    add(min(ball(x - 0.92, v - 0.62, n + 0.02, 0.1), ball(x - 0.95, v - 0.46, n + 0.02, 0.09), ball(x - 0.8, v - 0.75, n + 0.02, 0.1)), 7);
    if (n > 0) {
      add(egg(x, v + 0.25, n - 0.36, 0.57, 0.5, 0.42), 2);
      add(egg(x, v - 0.22, n - 0.64, 0.14, 0.1, 0.1), 7);
      // Black fur bristling round the eyes and down between them.
      const b = dist(), a = atan2(v - 0.3, ax - 0.47), r = hypot(ax - 0.47, v - 0.3);
      const l = max(r - 0.24 - 0.05 * sin(a * 9) - 0.14 * max(0, cos(a - 0.35)) ** 4, 0.02 - v + 0.1 * ax);
      if (material() !== 2 && material() !== 7) add(smax(l, b - 0.04, 0.03), 1);
      add(egg(ax - 0.47, v - 0.3, n - 0.5, 0.2, 0.21, 0.13), 4);
    }
  }
  // Tiger dashes, long ones at the cheeks and a row along the foot.
  if (material() === 0 && dist() < 0.04) {
    const p = abs(x) > abs(y) ? y : x, k = every(p, 6, 0.3) + (z - 0.25) * 0.4 * sign(x);
    paint(disc(k, z - 0.24, 0.05, 0.13), 1);
    if (n > 0) paint(min(line(ax, v, 0.66, -0.1, 0.84, -0.18, 0.04), line(ax, v, 0.62, -0.34, 0.78, -0.46, 0.04), line(ax, v, 0.44, -0.62, 0.56, -0.74, 0.035)), 1);
  }
  return dist();
};

// Kokuo, the white one between horse and dolphin: a smooth bulging head with a long mouth, green eyes over red crescents,
// orange hooves at the front corners, ears laid back with orange tips and an orange mane licking forward over the back.
const b7Kokuo = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.84, 0.2, 0, 0.86), 0);
  melt(limb(ax, y, z, 0.5, 0.0, 0.9, 0.82, 0.42, 0.92, 0.24, 0.17), 0.06, 0);
  melt(egg(x, y - 0.52, z - 0.86, 0.5, 0.4, 0.34), 0.12, 0);
  melt(egg(x, v + 0.06, n - 0.2, 0.84, 0.72, 0.56), 0.14, 2);
  if (n > 0) {
    // The mouth runs from cheek to cheek and turns up at the ends.
    melt(egg(x, v + 0.36, n - 0.36, 0.66, 0.36, 0.42), 0.12, 2);
    const m = v + 0.46 - 0.34 * ax * ax + 0.1 * smooth(0.5, 0.7, ax);
    carve(max(abs(m) - 0.024, ax - 0.68, 0.1 - n), 0.05, 2);
    carve(egg(ax - 0.13, v + 0.24, n - 0.82, 0.035, 0.05, 0.06), 0.03, 2);
    const e = hypot(ax - 0.56, v - 0.08);
    raise(max(e - 0.2, hypot(ax - 0.56, v - 0.02) - 0.19), 0.035, 1, 0.02);
    raise(hypot(ax - 0.55, v - 0.12) - 0.135, 0.07, 4, 0.04);
    paint(max(hypot(ax - 0.55, v - 0.17) - 0.07, 0.1 - n), 5);
  }
  add(limb(ax, y, z, 0.7, -0.76, 0.34, 0.78, -0.98, 0.2, 0.2, 0.17), 6);
  if (material() === 0 && dist() < 0.06) {
    // Mane: tongues of orange that run forward from the back edge.
    const w = 0.2 * sin(ax * 11 + 1.5) + 0.1 * sin(x * 7);
    paint(max(0.5 + w - y, 0.42 + 0.16 * sin(x * 9 + y * 6) - z), 3);
    paint(ball(ax - 0.86, y - 0.44, z - 0.94, 0.26), 3);
  }
  return max(dist(), -z);
};

// Isobu the turtle: a grey-blue crab face behind rows of spines, one eye open, and the rim of the shell standing up behind it,
// red inside with a row of teeth.
const b7IsobuSpines = [
  [0.0, 0.5, 0.26, 0.02, 0.12, 0.64, 0.21], [0.38, 0.48, 0.22, 0.3, 0.18, 0.6, 0.2], [0.68, 0.4, 0.12, 0.66, 0.08, 0.46, 0.18], [0.2, 0.62, 0.06, 0.18, 0.44, 0.42, 0.18], [0.56, 0.6, 0.0, 0.56, 0.4, 0.34, 0.18],
  [0.84, 0.3, 0.0, 0.98, -0.04, 0.24, 0.17], [0.7, -0.42, 0.24, 1.04, -0.5, 0.34, 0.17], [0.84, -0.16, 0.16, 1.1, -0.18, 0.22, 0.15], [0.52, -0.6, 0.36, 0.62, -0.38, 0.56, 0.13], [0.2, -0.68, 0.4, 0.24, -0.46, 0.62, 0.12],
];
const b7Isobu = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.16, 0.84, 0.12, 0.18), 0);
  if (dist() < 0.06 && n < 0.05 && z < 0.8) swell(0.05 * scales(ax > abs(y) ? y : x, z, 0.3, 0.24) - 0.03);
  melt(egg(x, v + 0.12, n - 0.12, 0.84, 0.68, 0.42), 0.12, 0);
  // The rim of the shell from corner to corner.
  if (y > -0.2) {
    const a = atan2(z - 0.62, x), r = hypot(x, (z - 0.62) * 0.98), t = every(a - PI / 2, 13, 0.235), up = z > 0.3 ? 0 : 0.3 - z;
    add(max(hypot(max(abs(r - 0.7) - 0.22, 0), max(abs(y - 0.5) - 0.05, 0)) - 0.06, up), 6);
    if (material() === 6 && dist() < 0.05) swell(-0.035 * abs(cos((a - PI / 2) * 13.4)));
    if (z > 0.3) add(limb(r * sin(t), r * cos(t), y - 0.58, 0, 0.92, 0, 0, 1.18, 0, 0.095, 0.01), 3);
  }
  if (n > 0) {
    // Eye sockets under the spines; the right eye is open.
    carve(egg(ax - 0.36, v - 0.1, n - 0.6, 0.24, 0.13, 0.2), 0.05, 1);
    if (x > 0) { add(egg(x - 0.36, v - 0.09, n - 0.42, 0.18, 0.13, 0.12), 4); if (material() === 4) paint(hypot(x - 0.4, v - 0.08) - 0.075, 5); }
    else melt(limb(ax, v, n, 0.2, 0.05, 0.5, 0.54, 0.09, 0.42, 0.055), 0.03, 0);
    // The mouth, low and wide, with the tongue in it.
    carve(egg(x, v + 0.52, n - 0.56, 0.56, 0.11, 0.26), 0.04, 1);
    add(egg(x, v + 0.62, n - 0.4, 0.42, 0.13, 0.2), 7);
    melt(tube(ax, v, n, [0, -0.86, 0.36, 0.12, 0.4, -0.8, 0.34, 0.12, 0.74, -0.6, 0.2, 0.12]), 0.06, 2);
    melt(egg(x, v + 0.24, n - 0.5, 0.5, 0.14, 0.18), 0.1, 0);
  }
  if (n > -0.2) for (const q of b7IsobuSpines) melt(limb(ax, v, n, q[0], q[1], q[2], q[3], q[4], q[5], q[6], 0.02), 0.03, 2);
  return max(dist(), -z);
};

model('c681af5e', 'D.Slime', 'Tailed Beasts’re serials', 'body mark face horn eye pupil claw nose', { face: 'body', horn: 'body', claw: 'body', nose: 'body' }, beastsApe, { step: 0.65, defaults: { mark: '#1c1a1e', pupil: '#121114' }, shapes: {
  kokuo: { map: b7Kokuo, of: (name, at) => at === 1 },
  isobu: { map: b7Isobu, of: (name, at) => at === 6 },
  beetle: { map: beastsBeetle, of: (name) => name === 'Nanabi no Chomei' },
  badger: { map: beastsBadger, of: (name) => name === 'Ichibi Shukaku' },
  slug: { map: beastsSlug, of: (name) => name === 'Rokubi no Saiken' },
  cat: { map: beastsCat, of: (name) => name === 'Nibi Matatabi' },
} });

// --- Jelly Key: The year of snake ---------------------------------------------------------------------------------
// Three snakes for the new year. Fortune laughs out of a sack tied up with rope, his tail out at the side and a
// stitched label on the front.

/** A twisted cord: d is the distance to its middle line, s the way along it. */
const yearSnakeCord = (d, r, s) => d - r - 0.022 * sin(s * 26);
/** Coarse cloth. */
const yearSnakeWeave = (a, b) => 0.014 * sin(a * 36) * sin(b * 36);
/** Diamond scales: grooves along the two diagonals of p, q. */
const yearSnakeScales = (p, q) => { const a = p + q, b = p - q; return -0.035 * (1 - smooth(0.03, 0.2, min(abs(a - round(a)), abs(b - round(b))))); };
/** A blossom of five petals, r wide, lying on a ball round the origin with its middle at p, q, s. */
const yearSnakeBloom = (x, y, z, [p, q, s], r) => {
  const d = hypot(x - p, y - q, z - s);
  if (d > r * 2.5) return d - r * 1.5;
  const l = hypot(p, q, s), h = ((x - p) * p + (y - q) * q + (z - s) * s) / l, a = atan2(((x - p) * q - (y - q) * p) / hypot(p, q, 0.01), (z - s) + 0.3 * h);
  const u = sqrt(max(0, d * d - h * h));
  return smax(u - r * (0.86 + 0.2 * cos(a * 5)), abs(h - 0.5 * u) - 0.05, 0.04) * 0.8;
};

// Fortune with her mouth shut, only the tongue out, or with a wide red laugh.
const a5SnakeShut = (x, y, z) => yearSnakeSack(x, y, z, 1);
const a5SnakeLaugh = (x, y, z) => yearSnakeSack(x, y, z, 2);
const yearSnakeSack = (x, y, z, face = 0) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, s = ax > abs(y) ? y : x;
  begin();
  const w = 1.04 - 0.36 * max(0, z - 0.1) ** 1.5 - 0.3 * max(0, 0.2 - z), top = z - 0.13 * y;
  add(smax(rect(x, y, w, w, 0.5) * 0.92, max(-z, top - 0.98), 0.08), 5);
  if (abs(dist()) < 0.03) swell(yearSnakeWeave(s, z));
  if (y < -0.4) {
    raise(rect(x - 0.18, z - 0.5, 0.32, 0.36, 0.04), 0.05, 7);
    raise(disc(x - 0.18, z - 0.5, 0.2, 0.23), 0.09, 14);
    if (face) { if (material() === 14 && dist() < 0.05 && abs(sin((x - 0.18) * 26 + (z - 0.5) * 5)) > 0.82) { paint(-1, 3); swell(-0.02); } if (material() === 7 && dist() < 0.05 && abs(rect(x - 0.18, z - 0.5, 0.265, 0.305, 0.02)) < 0.014 && (x + z) * 9 % 1 < 0.6) paint(-1, 6); }
  }
  if (z > 0.7) add(hypot(rect(x, y, 0.6, 0.6, 0.42), top - 1.04) - 0.1 - 0.025 * sin(atan2(y, x) * 24), 15);
  add(yearSnakeCord(hypot(rect(x, y, 0.97, 0.97, 0.46), z - 0.12), 0.1, s + z), 6);
  add(yearSnakeCord(hypot(rect(x, y, 0.73, 0.73, 0.46), top - 0.97), 0.09, s + z), 6);
  // The knot: a loop at the left with its end hanging down.
  if (x < -0.3) {
    add(yearSnakeCord(hypot(hypot(x + 0.62, (z - 0.98) * 0.8 + (y + 0.82) * 0.5) - 0.17, (y + 0.84) * 0.8 - (z - 0.98) * 0.4), 0.065, atan2(z - 0.98, x + 0.62) * 0.3), 6);
    add(yearSnakeCord(limb(x, y, z, -0.84, -0.62, 1.0, -0.98, -0.6, 0.5, 0), 0.07, z), 6);
    add(tube(x, y, z, [-0.46, 0.34, 1.0, 0.18, -0.7, 0.3, 1.34, 0.17, -0.94, 0.12, 1.42, 0.13, -1.06, -0.1, 1.3, 0.06]), 0);
  }
  if (z > 0.8) {
    // The head tips to one side.
    const a = x * 0.97 + (v - 0.5) * 0.24, b = (v - 0.5) * 0.97 - x * 0.24, m = n - 0.56, aa = abs(a);
    add(egg(a, b, m, 0.62, 0.52, 0.46), 0);
    if (dist() < 0.05 && material() === 0) swell(yearSnakeScales(a * 1.9, b * 2.4));
    melt(egg(a, b + 0.16, m - 0.28, 0.5, 0.3, 0.27), 0.05, 1);
    // Laughing: a wide open mouth, the tongue out over the lip, two fangs at the top.
    if (face === 1) {
      if (m > 0.3) {
        if (dist() < 0.05) { const l = b + 0.2 - 0.5 * a * a; if (abs(l) < 0.024 && aa < 0.4) { paint(-1, 16); swell(-0.02); } paint(max(hypot(aa - 0.07, b + 0.02) - 0.022, 0.4 - m), 16); }
        add(limb(a, b, m, 0.05, -0.2, 0.47, 0.13, -0.4, 0.5, 0.075, 0.06), 4);
      }
    } else if (face === 2) {
      if (m > 0.3) {
        carve(poly(aa, b, [0, -0.1, 0.14, -0.13, 0.32, -0.08, 0.27, -0.24, 0.12, -0.42, 0, -0.45]), 0.03, 16);
        add(egg(a, b + 0.36, m - 0.42, 0.13, 0.12, 0.1), 4);
        paint(max(hypot(aa - 0.07, b + 0.0) - 0.022, 0.4 - m), 16);
        add(min(ball(aa - 0.46, b - 0.0, m - 0.26, 0.07)), 10);
      }
    } else if (m > 0.3) {
      carve(smax(disc(a, b + 0.22, 0.27, 0.22), b + 0.13 + 0.3 * a * a, 0.04), 0.02, 16);
      add(limb(a, b, m, 0, -0.26, 0.42, 0.02, -0.44, 0.5, 0.11, 0.08), 4);
      add(limb(aa, b, m, 0.15, -0.16, 0.5, 0.15, -0.26, 0.52, 0.045, 0.015), 7);
      paint(max(hypot(aa - 0.07, b + 0.0) - 0.022, 0.4 - m), 3);
    }
    add(egg(aa - 0.32, b - 0.16, m - 0.34, 0.13, 0.14, 0.12), 2);
    if (material() === 2) paint(hypot(aa - 0.32, b - 0.16) - 0.09, 3);
    // A garland pushed back on the head.
    add(yearSnakeBloom(a, b, m, [-0.52, 0.2, 0.16], 0.17), 8);
    add(yearSnakeBloom(a, b, m, [-0.3, 0.42, 0.14], 0.17), 8);
    add(yearSnakeBloom(a, b, m, [0.0, 0.5, 0.14], 0.17), 8);
    add(yearSnakeBloom(a, b, m, [0.32, 0.42, 0.14], 0.15), 9);
    add(yearSnakeBloom(a, b, m, [0.55, 0.22, 0.12], 0.15), 9);
    add(egg(a + 0.6, b - 0.0, m - 0.12, 0.08, 0.13, 0.06), 10);
  }
  return max(dist(), -z);
};

// Blossom is curled up asleep on a corded cushion, a wreath of flowers round her head.
const yearSnakeWreath = Array.from({ length: 9 }, (_, i) => { const a = i * 0.698 + 0.18; return [0.52 * cos(a), 0.38 - 0.15 * sin(a), 0.46 * sin(a), i % 3 === 1 ? 9 : 8]; });

const yearSnakeCushion = (x, y, z) => {
  const ax = abs(x), ay = abs(y), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, s = ax > ay ? y : x, m4 = max(ax, ay) ** 4;
  begin();
  add(smax(rect(x, y, 0.98 + 0.05 * ax * ay, 0.98 + 0.05 * ax * ay, 0.16) * 0.95, abs(z - 0.27) - 0.28 + 0.15 * min(1, m4), 0.12), 5);
  if (z > 0.3 && dist() < 0.06) swell(0.03 * sin(atan2(y + 0.1, x + 0.1) * 9) * smooth(0.6, 0.9, hypot(x, y)) * (1 - min(1, m4)));
  add(yearSnakeCord(hypot(rect(x, y, 0.99, 0.99, 0.16), z - 0.27), 0.07, s + z), 6);
  // A tassel at the front corner.
  add(limb(x, y, z, -0.92, -1.05, 0.26, -0.56, -1.06, 0.2, 0.07, 0.125) - 0.015 * sin((y - z) * 60), 17);
  // The coil, the tail lifted behind it.
  const p = x + 0.12, q = y + 0.14, r = hypot(p, q), t = hypot(r - 0.41, z - 0.72) - 0.3;
  add(t, 0);
  if (abs(t) < 0.05) swell(yearSnakeScales(atan2(q, p) * 7 / PI, atan2(z - 0.72, r - 0.41) * 4 / PI));
  add(tube(x, y, z, [0.36, 0.42, 0.64, 0.22, 0.66, 0.4, 0.66, 0.17, 0.86, 0.34, 0.86, 0.1, 0.96, 0.24, 1.08, 0.03]), 0);
  if (z > 0.8) {
    add(limb(x, y, z, 0.02, 0.1, 0.8, 0.02, 0.1, 1.2, 0.27), 0);
    add(ring(x - 0.02, y - 0.1, z - 0.98, 0.27, 0.05), 10);
    add(egg(x - 0.38, y + 0.02, z - 0.96, 0.13, 0.11, 0.1), 10);
    const a = x - 0.03, b = v - 0.56, m = n - 0.46, aa = abs(a);
    add(egg(a, b, m, 0.51, 0.47, 0.45), 0);
    if (dist() < 0.05 && material() === 0) swell(yearSnakeScales(a * 1.9, b * 2.4));
    melt(egg(a, b + 0.14, m - 0.24, 0.41, 0.25, 0.25), 0.04, 1);
    // Shut eyes, a lash at the outer end of each.
    if (m > 0.2 && dist() < 0.05) paint(min(max(abs(hypot(aa - 0.21, b + 0.1) - 0.085) - 0.026, -b - 0.1), line(aa, b, 0.3, -0.09, 0.36, -0.03, 0.022)), 3);
    add(limb(a, b, m, 0, -0.24, 0.42, 0.02, -0.4, 0.46, 0.06, 0.05), 4);
    // The wreath dips over the brow and runs round behind.
    const far = hypot(a, b, m) - 0.86;
    if (far > 0.15) add(far, 10);
    else for (const [i, j, k, f] of yearSnakeWreath) {
      add(yearSnakeBloom(a, b, m, [i, j, k], 0.175), f);
      add(ball(a - i * 1.12, b - j * 1.12, m - k * 1.12, 0.05), 17 - f);
    }
    const c = hypot(a / 0.5, m / 0.45);
    add(hypot((c - 1) * 0.45, b - 0.38 + 0.15 * (m / 0.45)) - 0.075, 10);
  }
  return max(dist(), -z);
};

// Wise reads on a pile of books: round glasses, a shawl over his head that falls to the desk behind him.
const yearSnakeBooks = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The big book, its spine to the right; a thin one askew on it.
  add(box(x, y, z - 0.2, 1.0, 1.0, 0.2, 0.05), 11);
  if (y < -0.8) {
    carve(box(x + 0.08, y + 1.04, z - 0.2, 0.96, 0.09, 0.12, 0.02), 0.01, 7);
    if (x < -0.78 && material() === 11) paint(-1, 6);
  }
  if (x > 0.9) raise(abs(every(y, 4, 0.36)) - 0.045, 0.03, 6);
  const p = x * 0.99 - y * 0.14, q = y * 0.99 + x * 0.14;
  add(box(p, q, z - 0.5, 0.84, 0.82, 0.1, 0.04), 12);
  if (q < -0.7) carve(box(p + 0.1, q + 0.86, z - 0.5, 0.82, 0.07, 0.055, 0.01), 0.01, 7);
  // The coil under the open book.
  const r = hypot(x * 0.92, y + 0.08), t = hypot(r - 0.42, z - 0.84) - 0.28;
  add(t, 0);
  if (abs(t) < 0.05) swell(yearSnakeScales(atan2(y + 0.08, x * 0.92) * 7 / PI, atan2(z - 0.84, r - 0.42) * 4 / PI));
  if (z > 0.7) {
    const w = y + 0.6, f = (z - 1.12 - 0.34 * w - 0.34 * ax + 0.16 * ax * ax - 0.07 * smooth(0, 0.14, ax)) * 0.86;
    add(smax(rect(x, w, 0.82, 0.35, 0.03), abs(f) - 0.045, 0.02), 10);
    add(smax(rect(x, w - 0.01, 0.76, 0.31, 0.02), abs(f - 0.06) - 0.05, 0.02), 7);
    if (material() === 7) sink(max(abs(every(w, 4, 0.13)) - 0.016, 0.12 - ax, ax - 0.64), 0.02, 7, 0.01);
    add(limb(x, y, z, -0.44, -0.92, 1.18, -0.44, -1.0, 1.0, 0.055), 6);
    // Head and glasses.
    const b = v - 0.7, m = n - 0.62;
    add(egg(x, b, m, 0.46, 0.44, 0.44), 0);
    if (dist() < 0.05 && material() === 0) swell(yearSnakeScales(x * 1.9, b * 2.4));
    if (m > 0) {
      melt(egg(x, b + 0.2, m - 0.28, 0.28, 0.17, 0.2), 0.06, 1);
      add(egg(ax - 0.22, b + 0.01, m - 0.33, 0.15, 0.15, 0.1), 2);
      if (material() === 2) paint(hypot(ax - 0.2, b - 0.0) - 0.1, 3);
      add(min(hypot(hypot(ax - 0.23, b) - 0.185, m - 0.43) - 0.042, limb(ax, b, m, 0, 0.03, 0.47, 0.05, 0.02, 0.45, 0.035)), 6);
    }
  }
  // The shawl, with a plaited edge round the face.
  const hood = egg(x, v - 0.74, n - 0.52, 0.58, 0.55, 0.56), fall = egg(x, y - 0.52, z - 0.1, 1.0, 0.52, 1.55);
  let d = smax(smin(hood, fall, 0.2), n - 0.72, 0.04);
  if (abs(d) < 0.04) d -= yearSnakeWeave(x + 0.3 * y, z - 0.6 * y);
  add(d, 5);
  if (z > 1) add(hypot(egg(x, v - 0.74, n - 0.72, 0.52, 0.5, 0.5), n - 0.72) - 0.075 - 0.015 * sin(atan2(v - 0.74, x) * 26), 13);
  return max(dist(), -z);
};

model('71fd6754', 'Jelly Key', 'The year of snake artisan keycap', 'body belly eye pupil tongue cloth cord page flower bud leaf book tome hem coin ruff maw tassel', { hem: 'cloth', coin: 'cord', ruff: 'cloth', maw: 'pupil', tassel: 'cord', belly: 'body', flower: 'cord', bud: 'flower', leaf: 'cloth', book: 'cloth', tome: 'book' }, yearSnakeSack, { name: 'The year of snake', step: 0.65, defaults: { maw: '#17151a', pupil: '#17151a', eye: '#f0ece6', tongue: '#d42430', page: '#efe8d8' }, shapes: {
  shut: { map: a5SnakeShut, of: (name, at) => at === 3 || at === 6 },
  laugh: { map: a5SnakeLaugh, of: (name, at) => at === 9 },
  blossom: { map: yearSnakeCushion, of: (name) => name.endsWith('Blossom Snake') },
  wise: { map: yearSnakeBooks, of: (name) => name.endsWith('Wise Snake') },
} });

// --- Key Capital: Warden ---------------------------------------------------------------------------
// An old man of the woods: a folded cap pulled down to the bridge of a thin nose, two heavy square eyelids,
// and a moustache that fans out into a beard over the whole front of the key.

model('d899ef69', 'Key Capital', 'Warden', 'body hat face beard patina', { hat: 'body', face: 'body', beard: 'body', patina: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.12, 1.05, 0.26, 0.14), 0);
  if (dist() > 0.9) return dist() - 0.6;
  let g = 0;
  // Hair hanging down the sides and the back.
  if (dist() < 0.1) { g = sin((ax > abs(y) ? y : x) * 25 + 1.5 * sin(z * 4)); swell(0.03 * g); }
  if (n > -0.5) {
    if (n > 0 && v < 0.55) {
      add(limb(ax, v, n, 0.84, 0.5, 0.2, 0.9, -0.55, 0.16, 0.09, 0.08), 0);
      // Eyelids: a square hollow with a pad in it.
      carve(max(rect(ax - 0.43, v - 0.12, 0.33, 0.3, 0.07), 0.16 - n), 0.04, 4);
      add(smax(rect(ax - 0.43, v - 0.1, 0.26, 0.21, 0.08), n - 0.36 + 1.2 * hypot(ax - 0.43, v - 0.1) ** 2, 0.06), 2);
      // The beard, combed out from under the nose.
      const fan = sin(x / (0.2 + max(0, -v)) * 26 + 0.8 * sin(v * 7));
      melt(smax(egg(x, v + 0.62, n - 0.12, 0.9, 0.62, 0.36), v + 0.1 - 0.0 * ax, 0.1) - 0.04 * fan, 0.03, 3);
      if (material() === 3) g = fan;
      add(limb(x, v, n, 0, 0.44, 0.32, 0, -0.08, 0.44, 0.05, 0.085), 2);
    }
    // The cap: soft folds that run across from one side and curl up round the tip.
    if (v > 0.1) {
      const u = (x - 0.12 * (1 - x * x)) / 1.04, top = 0.46 + 0.68 * sqrt(max(0.02, 1 - u * u)), f = (v - 0.4 - 0.06 * x * x) / (top - 0.4), h = sin(f * 30 + 2.2 * x);
      add(smax(egg(x - 0.04, v - 0.34, n - 0.04, 1.08, 0.8, 0.62), 0.44 + 0.05 * x * x - v, 0.12) - 0.036 * h * smooth(1.05, 0.9, abs(u)), 1);
      melt(limb(x, v, n, 0.3, 0.86, 0.4, 0.7, 1.08, 0.5, 0.21, 0.13), 0.08, 1);
      if (material() === 1) g = h;
    }
  }
  if (dist() < 0.04 && g < -0.35 && noise(x * 3.4, v * 3.4, n * 3.4, 3) > 0.56) paint(-1, 4);
  return dist();
}, { step: 0.6 });

// --- Keyzen: Kain ----------------------------------------------------------------------------------
// A young man in a white jacket crouching on the key, gloved hands on its front corners: teal hair swept over
// to one side, a set jaw, a cuff on one ear and a stud in each.

const KAIN_LOCKS = [[-0.14, 0.84, 0.5, 0.2, 0.96, 0.5, 0.56, 0.78, 0.42, 0.64, 0.36, 0.36], [-0.1, 0.88, 0.54, 0.24, 0.96, 0.56, 0.46, 0.74, 0.58, 0.45, 0.4, 0.62], [-0.14, 0.88, 0.5, -0.4, 0.9, 0.44, -0.58, 0.66, 0.38, -0.54, 0.34, 0.46]];

model('1a41ce2', 'Keyzen', 'Kain', 'body shirt hand skin hair eye iris glint mouth cuff', { hand: 'shirt', mouth: 'skin' }, (x, y, z) => {
  const Z = z - 0.6;
  let ax = abs(x), v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.2, 0, 1.0), (z - 0.62 - 0.9 * (y + 0.6)) * 0.74, 0.16), 0);
  paint(max(ax - 0.7, y + 0.2), 1);
  paint(max(ball(ax - 1, y + 0.05, z - 0.5, 0.26), -0.6 - y), 1);
  // Sleeves, straps and gloves.
  add(tube(ax, y, z, [0.55, 0.4, 1.0, 0.24, 0.88, 0.0, 0.98, 0.2, 0.93, -0.55, 0.72, 0.16, 0.86, -0.82, 0.52, 0.13]), 0);
  if (y < -0.45 && z < 0.9 && dist() < 0.6) {
    add(limb(ax, y, z, 0.62, -0.72, 0.72, 0.46, -0.98, 0.34, 0.1, 0.09), 0);
    add(egg(ax - 0.84, y + 0.93, z - 0.36, 0.15, 0.14, 0.17), 2);
    for (const [a, b, c] of [[1.04, -0.98, 0.16], [0.9, -1.08, 0.1], [0.7, -1.08, 0.12]]) add(limb(ax, y, z, 0.86, -0.96, 0.34, a, b, c, 0.075, 0.06), 2);
  }
  if (n > -0.5 && v > -0.8) {
    v = (v + 0.06) / 1.12;
    n = (n - 0.12) / 1.12;
    x /= 1.12;
    ax /= 1.12;
    // Far from the head, a ball round it is enough.
    const far = ball(x, v - 0.25, n - 0.2, 1);
    if (far > 0.2) { add(far, 3); return dist(); }
    add(limb(x, v, n, 0, -0.05, 0.0, 0, -0.42, 0.06, 0.2, 0.24), 3);
    // Head: a broad forehead down to a narrow chin.
    add(egg(x, v - 0.36, n - 0.12, 0.62, 0.62, 0.5), 3);
    melt(limb(ax, v, n, 0.26, 0.1, 0.24, 0.06, -0.22, 0.38, 0.3, 0.17), 0.16, 3);
    add(egg(ax - 0.7, v - 0.17, n - 0.3, 0.11, 0.2, 0.12), 3);
    if (n > 0.2 && dist() < 0.3) {
      add(egg(ax - 0.27, v - 0.21, n - 0.55, 0.19, 0.115, 0.09), 5);
      const e = x - (x > 0 ? 0.27 : -0.21);
      if (material() === 5) { paint(disc(e, v - 0.21, 0.105, 0.13), 6); paint(disc(e - 0.035, v - 0.245, 0.046, 0.046), 7); }
      melt(limb(x, v, n, 0, 0.2, 0.58, 0, 0.09, 0.62, 0.03, 0.05), 0.05, 3);
      add(limb(ax, v, n, 0.14, 0.42, 0.62, 0.42, 0.42, 0.53, 0.034, 0.03), 4);
      if (v < 0.03) sink(max(line(ax, v, 0, -0.075, 0.15, -0.095, 0.022), 0.3 - n), 0.015, 8, 0.01);
    }
    add(ball(ax - 0.69, v + 0.03, n - 0.42, 0.07), 2);
    add(max(limb(x, v, n, -0.78, 0.27, 0.26, -0.7, 0.27, 0.42, 0.12), abs(v - 0.27) - 0.08), 9);
    // Hair: a cap of it, with thick locks from the parting.
    if (v > 0) {
      add(smax(egg(x, v - 0.6, n - 0.02, 0.68, 0.54, 0.5), n - 0.22 - 1.4 * max(0, v - 0.72), 0.08), 4);
      for (const [a, b, c, d, e, f, g, h, i, j, k, l] of KAIN_LOCKS) melt(tube(x, v, n, [a, b, c, 0.13, d, e, f, 0.18, g, h, i, 0.14, j, k, l, 0.045]), 0.04, 4);
      if (dist() < 0.05 && material() === 4) { sink(line(x, v, -0.15, 0.68, -0.02, 1.1, 0.012), 0.05, 4, 0.03); swell(0.022 * sin(9 * abs(x + 0.12) + 17 * v)); }
    }
  }
  return dist();
}, { step: 0.85, defaults: { eye: '#f6f4f2', glint: '#ffffff', cuff: '#7c8290' } });

// --- Keyzen: Mushy ---------------------------------------------------------------------------------
// A cheerful round face under a toadstool cap, wrapped up to the chin in a thick knitted jumper.

model('a20eb515', 'Keyzen', 'Mushy', 'body hat spot skin eye glint cheek mouth', { mouth: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.05, 0.1, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Knitted rows round the jumper.
  if (dist() < 0.08 && z < 0.75) swell(0.035 * sin(z * 19 + 0.5));
  if (n > -0.4) {
    // Hair at the sides, a fist at each corner of the collar.
    melt(limb(ax, v, n, 0.84, 0.4, 0.06, 0.86, -0.36, 0.14, 0.16, 0.15), 0.05, 0);
    add(egg(ax - 0.78, v + 0.5, n - 0.3, 0.2, 0.17, 0.18), 0);
    if (n > 0) {
      add(egg(x, v + 0.02, n - 0.12, 0.84, 0.62, 0.46), 3);
      // The ribbed collar, higher at the ends.
      const w = v + 0.63 - 0.2 * x * x, u = every(x, 9, 0.145);
      add(smax(box(u, w, n - 0.34 + 0.2 * x * x, 0.068, 0.13, 0.16, 0.05), ax - 0.68, 0.04), 0);
      add(egg(ax - 0.37, v - 0.08, n - 0.49, 0.175, 0.21, 0.09), 4);
      if (material() === 4) { const s = x > 0 ? ax - 0.31 : ax - 0.42; paint(disc(s, v - 0.17, 0.066, 0.066), 5); paint(disc(ax - 0.37, v + 0.03, 0.1, 0.066), 5); }
      add(egg(ax - 0.64, v + 0.14, n - 0.38, 0.15, 0.15, 0.09), 6);
      // A wavy grin pressed into the face.
      sink(max(-0.39 + 1.7 * x * x - v, v + 0.24 - 1.0 * x * x + 0.055 * cos(x * 20)) * 0.8, 0.035, 7, 0.01);
    }
    if (v > 0) {
      const brim = v - 0.47 + 0.24 * x * x;
      add(smax(egg(x, v - 0.5, n - 0.02, 1.02, 0.62, 0.68), -brim, 0.1), 1);
      if (dist() < 0.04 && material() === 1) paint(min(ball(x - 0.12, v - 0.76, n - 0.7, 0.15), ball(x + 0.52, v - 0.62, n - 0.6, 0.13), ball(x + 0.94, v - 0.42, n - 0.3, 0.15), ball(x - 0.7, v - 0.76, n - 0.4, 0.13), ball(x - 0.3, v - 1.04, n - 0.3, 0.12)), 2);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1a191d', glint: '#f8f7f5', cheek: '#f0a8c4' } });

// --- meof: Bun Manchi ------------------------------------------------------------------------------
// A round-cornered television of a snow beast: its face hangs in a pane of glitter, with curled horns above,
// feathery arms at the sides and two feet stuck out below.

model('f7688158', 'meof', 'Bun Manchi', 'body pane mask ink glint horn limb claw', { horn: 'body' }, (x, y, z) => {
  const ax = abs(x), t = (z - 1.0) * 0.94 - y * 0.34, u = y * 0.94 + (z - 1.0) * 0.34;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.28, 0, 1.5), t - 0.06, 0.24), 0);
  if (t > -0.3) {
    // The screen, a little domed.
    const pane = rect(x, u - 0.17, 0.6, 0.47, 0.14);
    carve(max(pane - 0.03, 0.0 - t), 0.03, 0);
    add(smax(pane, t - 0.09 + 0.12 * (x * x + (u - 0.17) ** 2), 0.05), 1);
    // The mask: a wide bean with a frayed lower edge.
    if (dist() < 0.06) {
      const p = u - 0.15, m = max(smin(disc(ax - 0.27, p - 0.03, 0.25, 0.23), rect(x, p + 0.05, 0.36, 0.18, 0.12), 0.05), -p - 0.22 + 0.02 * sin(x * 36));
      raise(m, 0.05, 2, 0.02);
      paint(max(m, -t), 2);
      if (material() === 2) {
        paint(disc(ax - 0.34, p - 0.05, 0.1, 0.105), 3);
        paint(disc(x + (x > 0 ? -0.31 : 0.37), p - 0.1, 0.034, 0.034), 4);
        paint(max(disc(x, p + 0.0, 0.12, 0.115), -p - 0.0), 3);
        paint(min(line(ax, p, 0, -0.115, 0.18, -0.11, 0.03), line(ax, p, 0.18, -0.11, 0.23, -0.06, 0.03)), 3);
      }
    }
    // Horns, curled like a ram's.
    add(egg(ax - 0.42, u - 0.76, t - 0.05, 0.15, 0.12, 0.12), 6);
    add(tube(ax, u, t, [0.42, 0.78, 0.12, 0.09, 0.52, 0.86, 0.3, 0.085, 0.42, 0.92, 0.42, 0.075, 0.3, 0.9, 0.34, 0.055]), 5);
    // Feet.
    add(egg(ax - 0.42, u + 0.7, t - 0.03, 0.23, 0.19, 0.19), 6);
    if (dist() < 0.02 && u < -0.6) paint(min(disc(ax - 0.42, u + 0.79, 0.045, 0.05), disc(ax - 0.29, u + 0.75, 0.045, 0.05), disc(ax - 0.55, u + 0.75, 0.045, 0.05)), 7);
  }
  if (ax > 0.6) {
    add(limb(ax, y, z, 0.94, 0.12, 0.86, 1.02, -0.32, 0.64, 0.1, 0.17), 6);
    add(min(ball(ax - 1.0, y + 0.48, z - 0.82, 0.085), ball(ax - 1.09, y + 0.5, z - 0.67, 0.085), ball(ax - 1.06, y + 0.48, z - 0.51, 0.08)), 7);
  }
  return dist();
}, { step: 0.65, defaults: { ink: '#1b1c20', claw: '#1b1c20', glint: '#f8f8f6' } });

// --- meof: Miss Pepper -----------------------------------------------------------------------------
// A pink-faced girl in a spotted animal suit: the hood has a snout, bead eyes and ears of its own, there are
// mittens at the lower corners and a zip under the chin.

model('8fb907f0', 'meof', 'Miss Pepper', 'body rim face eye pupil glint hair lip paw bean zip', { eye: 'rim', bean: 'rim', zip: 'hair' }, (x, y, z) => {
  const ax = abs(x), t = (z - 1.0) * 0.94 - y * 0.34, u = y * 0.94 + (z - 1.0) * 0.34, q = u - 0.0;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.36, 0, 1.5), t - 0.08, 0.3), 0);
  if (t > -0.3) {
    // The hood's fur edge round a flat pink face.
    const d = 0.5 * square(x, q) + 0.5 * hypot(x, q);
    add(hypot(d - 0.77, t - 0.06) - 0.135, 1);
    add(max(d - 0.7, t - 0.19 + 0.16 * d * d, -0.05 - t), 2);
    if (dist() < 0.2 && t > 0) {
      add(egg(ax - 0.41, q - 0.06, t - 0.13, 0.25, 0.25, 0.12), 3);
      if (material() === 3) { paint(disc(ax - 0.41, q - 0.06, 0.19, 0.19), 4); paint(disc(x - (x > 0 ? 0.33 : -0.49), q - 0.07, 0.06, 0.05), 5); }
      add(tube(x, q, t, [-0.17, -0.22, 0.17, 0.045, -0.1, -0.31, 0.18, 0.055, 0.04, -0.33, 0.18, 0.055, 0.14, -0.25, 0.17, 0.05]), 7);
      // Three locks of the fringe.
      for (const [a, b, c, e] of [[-0.26, 0.54, -0.3, 0.42], [0.02, 0.58, 0.0, 0.38], [0.29, 0.54, 0.32, 0.42]]) add(limb(x, q, t, a, b, 0.12, c, e, 0.15, 0.17, 0.11), 6);
    }
    // The animal's own face on top of the hood.
    add(egg(x, u - 0.9, t - 0.0, 0.25, 0.2, 0.16), 8);
    add(min(limb(ax, u, t, 0, 0.9, 0.17, 0.1, 0.95, 0.12, 0.045), limb(x, u, t, 0, 0.9, 0.17, 0, 0.8, 0.15, 0.04)), 4);
    add(ball(ax - 0.46, u - 0.88, t - 0.0, 0.07), 4);
    // The zip.
    add(ball(x, u + 0.9, t - 0.06, 0.12), 10);
    add(limb(x, u, t, 0, -1.0, 0.0, 0.03, -1.12, -0.14, 0.055), 1);
  }
  // Ears.
  { const e = (y - 0.72) * 0.34 + (z - 1.3) * 0.94, o = (z - 1.3) * 0.34 - (y - 0.72) * 0.94, w = ax - 0.72;
    const s = smax(hypot(abs(w) + 0.1, e) - 0.33, abs(o) - 0.09, 0.06); add(s, 0); if (dist() < 0.03 && o > 0.04 && material() === 0) paint(hypot(abs(w) + 0.1, e) - 0.25, 8); }
  // Mittens with pads.
  if (y < -0.4) {
    add(egg(ax - 0.86, y + 0.84, z - 0.68, 0.2, 0.19, 0.2), 8);
    add(min(ball(ax - 0.9, y + 1.01, z - 0.74, 0.075), ball(ax - 0.78, y + 0.98, z - 0.84, 0.055), ball(ax - 0.92, y + 0.93, z - 0.87, 0.055), ball(ax - 1.03, y + 0.92, z - 0.78, 0.055)), 9);
  }
  return dist();
}, { step: 0.65, defaults: { glint: '#dfeeff' } });

// --- Navacaps: Blanks ------------------------------------------------------------------------------
// A blank cast in two parts: a black base with a flat rim and a soft block of cloudy resin on it.

model('53eeca8e', 'Navacaps', 'Blanks', 'body base', { base: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.9, 0.05, 0, 0.32), 1);
  const k = 0.82 - 0.14 * (z - 0.3);
  add(smax(rect(x, y - 0.03, k, k, 0.16) * 0.97, abs(z - 0.6) - 0.42, 0.14), 0);
  if (dist() < 0.05 && material() === 0) swell(0.05 * (noise(x * 2.6, y * 2.6, z * 2.6, 8) - 0.5));
  return dist();
}, { step: 0.8 });

// --- Navacaps: Da Mr. Seal ---------------------------------------------------------------------------
// The face of a grumpy seal in the top of a low square key, behind a big pair of sunglasses.

const sealLens = [0.15, 0.05, 0.22, 0.24, 0.76, 0.3, 0.78, 0.0, 0.66, -0.16, 0.36, -0.17];

model('6c640491', 'Navacaps', 'Da Mr. Seal', 'body frame lens nose', { lens: 'body', nose: 'frame' }, (x, y, z) => {
  const ax = abs(x), t = (z - 0.86) * 0.96 - y * 0.28, u = y * 0.96 + (z - 0.86) * 0.28;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.2, 0, 1.2), t - 0.0, 0.2), 0);
  if (t > -0.25 && dist() < 0.4) {
    // Cheeks and a round muzzle, split by the turned-down mouth.
    melt(egg(x, u + 0.3, t + 0.02, 0.7, 0.46, 0.22), 0.1, 0);
    melt(egg(ax - 0.26, u + 0.2, t - 0.06, 0.3, 0.2, 0.18), 0.05, 0);
    if (dist() < 0.12) {
      const lip = u + 0.36 + 0.75 * ax * ax;
      sink(max(abs(lip) - 0.022, ax - 0.6), 0.07, 0, 0.04);
      sink(max(abs(u + 0.13 + 0.5 * (ax - 0.2) ** 2 + 0.3 * ax) - 0.014, abs(ax - 0.44) - 0.2), 0.05, 0, 0.04);
      if (lip < -0.03 && ax < 0.5 && u > -0.74) swell(0.014 * sin(x / (0.35 - u) * 26));
      const i = clamp(round((ax - 0.3) / 0.1), -1, 1), j = clamp(round((u + 0.2) / 0.09), 0, 1);
      sink(disc(ax - 0.3 - i * 0.1, u + 0.2 - j * 0.09, 0.022), 0.05, 0, 0.02);
    }
    // Sunglasses, higher at the outer corners.
    const p = u - 0.46, g = poly(ax, p, sealLens);
    add(smax(min(g - 0.1, rect(x, p - 0.13, 0.24, 0.08, 0.05)), t - 0.2, 0.06), 1);
    carve(max(g, 0.12 - t), 0.02, 1);
    add(smax(g, t - 0.15 + 0.3 * ((ax - 0.45) ** 2 + p * p), 0.04), 2);
    // Nose: a T.
    add(smax(min(poly(ax, u, [-0.1, 0.22, 0.12, 0.21, 0.29, 0.1, 0.25, 0.04, 0.1, 0.05, 0.085, -0.17, -0.1, -0.19]) - 0.01, 9), t - 0.27, 0.08), 3);
  }
  return dist();
}, { step: 0.65 });

// --- Ritual Master: Protoplasmoid v2 -----------------------------------------------------------------
// The skull lies on top of a mound of slime that runs down in long folds; a second color oozes out from under it.

model('3c737999', 'Ritual Master', 'Protoplasmoid v2', 'body goo tongue skull eye socket nose tooth', { goo: 'body', tongue: 'goo', socket: 'skull', nose: 'skull', tooth: 'skull' }, (x, y, z) => {
  const Z = z - 0.6;
  let ax = abs(x), v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.26, 0.98, 0.16, 0.3), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Long folds down every side, colored where the goo has followed them.
  const a = atan2(y + 0.05, x), fold = sin(a * 11 + 2.2 * sin(a * 3 + 1) + 1.2 * z);
  if (dist() < 0.14) {
    swell((0.05 * fold + 0.03 * sin(a * 5 + z * 6)) * smooth(0.3, 0.75, hypot(x, y)) * smooth(-0.3, 0.35, z));
    carve(1.06 - square(x, y), 0.1, 0);
    if (z > 0.52 - 0.26 * sin(a * 4 + 0.6) - 0.12 * fold) paint(-1, 1);
  }
  if (n > -0.5) {
    // A tongue lolling out under the jaw.
    add(tube(x, v, n, [-0.1, -0.1, 0.3, 0.2, -0.12, -0.4, 0.34, 0.17, -0.08, -0.62, 0.28, 0.1]), 2);
    v -= 0.06;
    n -= 0.04;
    // Cranium, brow, cheekbones, upper jaw.
    add(egg(x, v - 0.56, n - 0.14, 0.7, 0.5, 0.5), 3);
    if (n > -0.05) {
      melt(egg(x, v - 0.1, n - 0.2, 0.5, 0.4, 0.34), 0.08, 3);
      melt(tube(ax, v, n, [0.1, 0.46, 0.6, 0.08, 0.42, 0.55, 0.52, 0.09, 0.7, 0.4, 0.32, 0.09, 0.74, 0.14, 0.24, 0.09]), 0.07, 3);
      melt(tube(ax, v, n, [0.2, 0.0, 0.54, 0.08, 0.46, -0.06, 0.46, 0.09, 0.78, 0.02, 0.24, 0.12]), 0.05, 3);
      melt(egg(x, v + 0.14, n - 0.34, 0.38, 0.16, 0.24), 0.06, 3);
      carve(egg(ax - 0.42, v - 0.24, n - 0.56, 0.24, 0.22, 0.28), 0.04, 5);
      add(ball(ax - 0.42, v - 0.23, n - 0.4, 0.16), 4);
      carve(max((ax + 0.3 * (v - 0.18) - 0.15) * 0.94, abs(v - 0.18) - 0.22, 0.44 - n), 0.03, 6);
      add(limb(x, v, n, 0, 0.4, 0.54, 0, -0.02, 0.55, 0.028), 3);
      add(max(limb(ax, v, n, 0, 0.12, 0.54, 0.16, 0.02, 0.52, 0.025), ax - 0.2), 3);
      if (v < 0.4 && dist() < 0.05 && material() === 3) swell(0.04 * (noise(x * 8, v * 8, n * 8, 4) - 0.5));
      const c = 0.35 * x * x, a = every(x, 6, 0.13), i = round((x - a) / 0.13 + 0.5);
      add(limb(a, v, n, 0, -0.2 + c, 0.52 - c, 0.01 * i, -0.33 + c - 0.02 * sin(i * 2.6), 0.56 - c, 0.066, 0.042), 7);
    }
  }
  return dist();
}, { step: 0.62 });

// --- Ritual Master: Blob Protoplasmoid ---------------------------------------------------------------
// The same skull sunk under a smooth dome of resin, which has run down to the four corners. The skull is a
// shadow in it, the eyes are two darker spots.

model('c97ed539', 'Ritual Master', 'Blob Protoplasmoid', 'body dome eye', { dome: 'body', eye: 'dome' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  // A skirt pulled out at the corners, folded between them.
  add(cap(x, y, z, 0.7, 0.2, 0, 0.75), 0);
  melt(limb(ax, ay, z, 0.5, 0.5, 0.8, 0.92, 0.92, 0.1, 0.26, 0.15), 0.12, 0);
  melt(limb(ax, y, z, 0.6, -0.1, 0.7, 0.98, -0.14, 0.05, 0.16, 0.09), 0.12, 0);
  melt(limb(x, ay, z, 0.1, 0.6, 0.7, 0.14, 0.98, 0.05, 0.16, 0.09), 0.12, 0);
  melt(egg(x, y - 0.02, z - 0.66, 0.98, 0.98, 0.86), 0.12, 1);
  if (dist() < 0.05 && material() === 1) {
    swell(0.02 * (noise(x * 5, y * 5, z * 5, 5) - 0.5));
    const Z = z - 0.6, v = y * C + Z * S;
    // The skull shows down to its jaw; below that only resin.
    paint(v + 0.54 - 0.07 * sin(x * 7) - 0.25 * ax * ax, 0);
    if (material() === 1) paint(disc(ax - 0.42, v - 0.14, 0.17, 0.2), 2);
  }
  return max(dist(), -z);
}, { step: 0.75 });

// --- Rubrehose: BBC ------------------------------------------------------------------------------------
// The Big Bad Coyote recut: a hard angry brow over two tall panels with the pupils cut out of them, a wide white
// moustache with a fang at either end, and fur in fat curls.

const bbcPupil = [-0.2, 0.34, 0.16, 0.26, 0.17, 0.16, 0.02, 0.05, 0.18, -0.08, 0.18, -0.18, 0.03, -0.36, -0.13, -0.12];

model('98f39f5b', 'Rubrehose', 'BBC', 'body ear mask pupil muzzle nose fang jaw', { ear: 'body', mask: 'body', fang: 'muzzle', jaw: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.1, 0.16, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.65;
  // Curls all over.
  if (dist() < 0.14) { const s = ax > abs(y) ? y : x; swell(0.13 * (sqrt(abs(sin(s * 7 + 1.5 * sin(z * 6)) * sin(z * 7 + 1.5 * sin(s * 5)))) - 0.5)); }
  if (n > -0.45) {
    if (v > 0.25) {
      // Ears folded over, standing on the back corners.
      const p = (ax - 0.73) * 0.94 - (v - 0.84) * 0.34, q = (v - 0.84) * 0.94 + (ax - 0.73) * 0.34;
      const e = smax(hypot(p - 0.08, q) - 0.41, hypot(p + 0.08, q) - 0.41, 0.14);
      melt(smax(e - 0.03 * abs(sin(q * 11)), abs(n - 0.06) - 0.15, 0.08), 0.03, 1);
      carve(max(e + 0.17, 0.06 - n), 0.06, 0);
      // The tuft between them.
      for (const a of [-0.24, 0, 0.24]) add(limb(x, v, n, a, 0.72, 0.18, a * 1.3 + 0.05, 1.02, 0.2, 0.15, 0.08), 1);
    }
    if (n > 0) {
      // One panel for each eye, framed at the sides.
      add(smax(box(x, v - 0.34, n - 0.24, 0.6, 0.46, 0.22, 0.05), n - 0.46, 0.05), 2);
      add(limb(ax, v, n, 0.6, 0.62, 0.4, 0.64, -0.06, 0.4, 0.07, 0.08), 2);
      carve(max(poly(x - (x > 0 ? 0.29 : -0.27), v - 0.36, bbcPupil), 0.38 - n), 0.02, 3);
      // Brows, low in the middle.
      add(smax(line(ax, v, 0.03, 0.57, 0.58, 0.8, 0.1), abs(n - 0.36) - 0.18, 0.06), 2);
    }
    // Lower jaw in curls, a moustache frayed at both ends.
    melt(egg(x, v + 0.68, n - 0.18, 0.56, 0.28, 0.3) - 0.04 * abs(sin(x * 11 + 2 * sin(v * 8))), 0.05, 7);
    const s = sin((ax * 0.9 - v * 0.5) * 26);
    add(tube(ax, v, n, [0, -0.2, 0.36, 0.25, 0.34, -0.27, 0.36, 0.23, 0.68, -0.32, 0.24, 0.2, 0.88, -0.32, 0.12, 0.16]) - 0.012 * s, 4);
    for (const [a, b, c, d, e] of [[0.36, 0.4, -0.54, 0.42, 0.15], [0.76, 0.84, -0.68, 0.26, 0.17], [0.9, 1.04, -0.56, 0.06, 0.15]]) melt(limb(ax, v, n, a, -0.32, 0.26, b, c, d, e, 0.05), 0.06, 4);
    if (n > 0.2) {
      add(egg(x, v + 0.13, n - 0.6, 0.26, 0.17, 0.16), 5);
      carve(ball(ax - 0.1, v + 0.19, n - 0.75, 0.055), 0.02, 5);
      add(limb(ax, v, n, 0.56, -0.56, 0.4, 0.58, -0.82, 0.44, 0.105, 0.04), 6);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Rubrehose: Squirt Squad ---------------------------------------------------------------------------
// The coyote again, blindfolded with a glittering bow tie on a string: a round snout below it, two shut eyes
// peeping over the top, a tusk at each end of a long lip, and a ragged hem of fur.

model('ced8d021', 'Rubrehose', 'Squirt Squad', 'body bow knot string snout lash tusk inner', { knot: 'bow', string: 'knot', snout: 'body', inner: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.05, 0.12, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.65;
  if (dist() < 0.12) swell(0.03 * strands(x, v, 0.1, 36) - 0.01);
  const i = clamp(round(x / 0.13), -7, 7), j = clamp(round(y / 0.13), -7, 7), o = sin(i * 4.1), k = sin(j * 3.7 + 1);
  melt(limb(x - i * 0.13, y, z, 0.02 * k, -0.88, 0.24 + 0.08 * o, 0.04 * o, -1.06, 0.08 + 0.04 * o, 0.08, 0.03), 0.05, 0);
  melt(limb(ax, y - j * 0.13, z, 0.88, 0.02, 0.24 + 0.08 * k, 1.07, 0.04 * k, 0.08 + 0.04 * k, 0.08, 0.03), 0.05, 0);
  if (n > -0.45) {
    if (v > 0.3) {
      // Round ears, open to the front.
      const e = disc(ax - 0.72, v - 0.88, 0.32, 0.36);
      melt(smax(e, abs(n - 0.02) - 0.14, 0.1), 0.04, 0);
      carve(max(e + 0.1, 0.05 - n), 0.06, 7);
      // The forehead, with a shut eye on either side of the middle.
      melt(egg(x, v - 0.62, n - 0.12, 0.6, 0.3, 0.32), 0.1, 0);
      add(tube(ax, v, n, [0.12, 0.62, 0.47, 0.022, 0.17, 0.74, 0.44, 0.03, 0.27, 0.76, 0.42, 0.03, 0.33, 0.66, 0.42, 0.022]), 5);
    }
    // The long upper lip hangs over the mouth.
    melt(egg(x, v + 0.56, n - 0.1, 0.8, 0.32, 0.34) - 0.02 * strands(x, v, 0.1, 30), 0.08, 0);
    const lip = tube(ax, v, n, [0, -0.02, 0.42, 0.22, 0.34, -0.14, 0.42, 0.2, 0.62, -0.3, 0.32, 0.16, 0.86, -0.34, 0.14, 0.12]);
    carve(max(abs(v + 0.4 + 0.24 * ax * ax) - 0.09, ax - 0.62, 0.22 - n), 0.04, 7);
    melt(lip - 0.01 * sin((ax + v) * 26), 0.03, 0);
    if (n > 0.1) {
      carve(egg(ax - 0.7, v + 0.46, n - 0.44, 0.13, 0.15, 0.14), 0.03, 7);
      add(limb(ax, v, n, 0.72, -0.38, 0.32, 0.64, -0.58, 0.44, 0.085, 0.045), 6);
      // The snout.
      add(egg(x, v + 0.02, n - 0.62, 0.3, 0.2, 0.18), 4);
      carve(ball(ax - 0.11, v + 0.03, n - 0.81, 0.07), 0.02, 7);
      // The bow tie, a shade off level, with its string going back round the head.
      const a = x + 0.1 * (v - 0.4), b = v - 0.4 - 0.08 * x, w = abs(a);
      add(smax(poly(w, b, [-0.1, 0.1, 0.18, 0.1, 0.72, 0.3, 0.8, 0.24, 0.76, -0.24, 0.66, -0.32, 0.18, -0.1, -0.1, -0.1]) - 0.02, abs(n - 0.56 + 0.12 * w) - 0.09, 0.06), 1);
      add(box(a, b, n - 0.56, 0.14, 0.125, 0.13, 0.04), 2);
    }
    add(limb(ax, v, n, 0.76, 0.42, 0.44, 1.0, 0.34, -0.2, 0.045), 3);
  }
  return dist();
}, { step: 0.6 });

// --- Suited Up Keycaps: Blanks -----------------------------------------------------------------------------------
// A bare key with crisp edges and a small flat top; all the interest is in the poured camouflage.

model('649d78c3', 'Suited Up Keycaps', 'Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.62, 0.03, 0.02, 0.92), 0);
  return dist();
}, { step: 0.8 });

// --- Suited Up Keycaps: Feelsbadkey ------------------------------------------------------------------------------
// The sad frog, looking off to the right: two swollen brows, heavy lids over sidelong eyes and long pressed lips.
// The head bulges over a low key whose corners show all round.

const feelsLidA = [-0.24, 0.34, 0.52, 0.05, -0.02, 0.51, 0.64, 0.085, 0.24, 0.55, 0.68, 0.09, 0.5, 0.42, 0.62, 0.05];
const feelsLidB = [0.55, 0.42, 0.6, 0.05, 0.68, 0.53, 0.58, 0.085, 0.9, 0.53, 0.48, 0.085, 1.06, 0.4, 0.28, 0.05];
const feelsBagA = [-0.2, 0.34, 0.52, 0.04, -0.04, 0.2, 0.62, 0.06, 0.24, 0.17, 0.68, 0.06, 0.46, 0.3, 0.62, 0.04];
const feelsBagB = [0.56, 0.32, 0.6, 0.04, 0.7, 0.2, 0.58, 0.05, 0.92, 0.22, 0.42, 0.05, 1.02, 0.36, 0.28, 0.04];
const feelsUpper = [-0.42, -0.36, 0.56, 0.09, -0.3, -0.24, 0.66, 0.09, -0.02, -0.22, 0.78, 0.09, 0.36, -0.3, 0.84, 0.09, 0.74, -0.3, 0.74, 0.09, 1.06, -0.24, 0.5, 0.08];
const feelsLower = [-0.42, -0.36, 0.56, 0.09, -0.28, -0.46, 0.62, 0.08, 0.0, -0.42, 0.76, 0.085, 0.36, -0.49, 0.8, 0.09, 0.74, -0.49, 0.7, 0.09, 1.04, -0.4, 0.46, 0.08];

model('983f29d9', 'Suited Up Keycaps', 'Feelsbadkey', 'body lip eye pupil', { lip: 'body', eye: 'body', pupil: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * 0.94 + Z * 0.34, n = Z * 0.94 - y * 0.34;
  begin();
  add(cap(x, y, z, 0.74, 0.03, 0, 0.5), 0);
  if (z > 0.2) {
    melt(egg(x - 0.04, v + 0.0, n - 0.04, 0.98, 0.88, 0.66), 0.03, 0);
    melt(egg(x + 0.08, v - 0.66, n - 0.28, 0.44, 0.3, 0.32), 0.12, 0);
    melt(egg(x - 0.62, v - 0.66, n - 0.26, 0.36, 0.29, 0.31), 0.06, 0);
    melt(egg(x - 0.36, v + 0.14, n - 0.36, 0.74, 0.4, 0.42), 0.14, 0);
    melt(egg(x - 0.2, v + 0.66, n - 0.24, 0.66, 0.24, 0.36), 0.08, 0);
    if (n > 0) {
      add(egg(x - 0.14, v - 0.39, n - 0.52, 0.36, 0.21, 0.2), 2);
      add(egg(x - 0.8, v - 0.38, n - 0.42, 0.3, 0.18, 0.19), 2);
      if (material() === 2) paint(min(disc(x - 0.28, v - 0.38, 0.13, 0.14), disc(x - 0.88, v - 0.38, 0.12, 0.135)), 3);
      if (material() > 1) carve(max(min(abs(disc(x - 0.28, v - 0.38, 0.13, 0.14)), abs(disc(x - 0.88, v - 0.38, 0.12, 0.135))) - 0.016, -0.025 - dist()), 0.01);
      melt(min(tube(x, v, n, feelsLidA), tube(x, v, n, feelsLidB)), 0.05, 0);
      melt(min(tube(x, v, n, feelsBagA), tube(x, v, n, feelsBagB)), 0.05, 0);
      const l = min(tube(x, v, n, feelsUpper), tube(x, v, n, feelsLower));
      add(l, 1);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Unknown Keycaps: ded.Agent ----------------------------------------------------------------------------------
// The Agent long after: half his cap is gone and the brain shows, blank eyes behind the big glasses,
// loose teeth in a pink gum over a bare jawbone, and only bones left in the sleeves.

const dedFolds = (x, y, z, s) => smooth(0.02, 0.13, abs(noise(x * 3.6, y * 3.6, z * 3.6, s) - 0.5));
const dedAgentTeeth = [[-0.42, -0.61, 0.065, 0.11], [-0.27, -0.64, 0.068, 0.13], [-0.11, -0.64, 0.068, 0.12], [0.06, -0.65, 0.07, 0.14], [0.27, -0.62, 0.06, 0.11], [0.4, -0.65, 0.065, 0.13]];
const dedWool = (ax, v, n, x, y, z) => { const d = egg(ax - 0.84, v + 0.12, n - 0.04, 0.17, 0.36, 0.26); return d < 0.12 ? d - 0.07 * (noise(x * 11, y * 11, z * 11, 4) - 0.4) : d - 0.05; };

model('4e5dc07d', 'Unknown Keycaps', 'ded.Agent', 'body hat brim glass eye brain bone gum chin sleeve', { hat: 'body', brim: 'hat', glass: 'body', gum: 'brain', chin: 'bone', sleeve: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.3, 0, 1.05), n - 0.2, 0.25), 0);
  if (dist() > 1.0) return dist() - 0.7;
  add(egg(x, v + 0.1, n - 0.04, 0.8, 0.84, 0.48), 0);
  if (ax > 0.5) add(dedWool(ax, v, n, x, y, z), 6);
  if (z > 0.6) {
    // Cap on the right, a rim of skull, brain on the left.
    const dome = smax(egg(x, v - 0.52, n + 0.04, 0.96, 0.56, 0.72), 0.2 - v, 0.06);
    if (dome < 0.14) {
      const e = x + 0.06 * sin(y * 7);
      if (e < -0.04) add(dome - 0.05 * dedFolds(x, y, z, 3) + 0.01, 5);
      else if (e < 0.1 || e > 0.82) add(dome - 0.045, 6);
      else add(dome - 0.03 - 0.014 * sin(x * 38) * sin((y - z) * 27), 1);
    } else add(dome - 0.05, 1);
    // The stiff peak reaches further to the right.
    add(smax(rect(x - 0.18, v - 0.36 + 0.02 * x, 0.86, 0.18, 0.07), abs(n - 0.52 + 0.12 * x * x) - 0.26, 0.06), 2);
    add(limb(x, v, n, -0.6, 0.3, 0.5, -0.94, 0.16, 0.2, 0.09, 0.05), 2);
  }
  if (n > 0) {
    const p = ax - 0.4, q = v + 0.09, f = rect(p, q, 0.37, 0.28, 0.19);
    carve(max(f + 0.05, 0.48 - n), 0.03, 0);
    add(egg(p + 0.01, q, n - 0.46, 0.22, 0.22, 0.16), 4);
    add(smax(abs(f) - 0.06, abs(n - 0.6 + 0.14 * ax * ax) - 0.09, 0.05), 3);
    add(box(x, q - 0.03, n - 0.64, 0.09, 0.075, 0.07, 0.03), 3);
    add(limb(ax, v, n, 0.8, 0.08, 0.5, 0.96, 0.06, 0.0, 0.1, 0.08), 3);
    // Nose with two nostrils, the lip drawn up over the gum.
    melt(limb(x, v, n, 0, -0.18, 0.5, 0, -0.38, 0.58, 0.06, 0.09), 0.05, 0);
    melt(egg(ax - 0.09, v + 0.41, n - 0.55, 0.065, 0.05, 0.07), 0.03, 0);
    carve(egg(x, v + 0.72, n - 0.62, 0.52, 0.18, 0.24), 0.04, 7);
    melt(limb(ax, v, n, 0, -0.52, 0.5, 0.46, -0.55, 0.42, 0.06, 0.05), 0.04, 0);
    add(limb(ax, v, n, 0, -0.62, 0.5, 0.46, -0.63, 0.41, 0.085, 0.07), 7);
    for (const [a, b, r, h] of dedAgentTeeth) add(egg(x - a, v - b + 0.1, n - 0.53 + 0.35 * a * a, r, h, 0.07), 6);
    add(egg(x, v + 0.9, n - 0.36, 0.36, 0.17, 0.24), 8);
  }
  // Sleeves with their openings turned to us, the end of a bone in each.
  if (ax > 0.3) {
    const u = limb(ax, v, n, 0.72, -0.64, 0.5, 0.82, -0.74, -0.1, 0.29, 0.24);
    add(smax(u, n - 0.56 + 0.2 * (v + 0.64), 0.04), 9);
    carve(max(hypot(ax - 0.71, v + 0.64) - 0.225, 0.42 - n), 0.02, 9);
    const c = ax - 0.71, w = v + 0.62, t = x < 0 ? 0.45 : -0.75;
    add(egg(c * cos(t) * sign(x) + w * sin(t), w * cos(t) - c * sign(x) * sin(t), n - 0.5, 0.19, 0.125, 0.13), 6);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Unknown Keycaps: ded.Poser ----------------------------------------------------------------------------------
// The Poser long after: peak still turned up, brain out behind it, big glasses over blank eyes,
// a drooping pink gum with odd teeth, and a clean bone standing in each sleeve.

const dedPoserGum = [-0.46, -0.74, 0.4, 0.05, -0.34, -0.56, 0.5, 0.075, -0.1, -0.5, 0.56, 0.08, 0.16, -0.53, 0.55, 0.08, 0.36, -0.63, 0.48, 0.07, 0.48, -0.8, 0.38, 0.05];
const dedPoserTeeth = [[-0.42, -0.8, 0.45, 0.055, 0.11], [-0.24, -0.68, 0.56, 0.085, 0.13], [0.04, -0.66, 0.6, 0.06, 0.12], [0.34, -0.74, 0.52, 0.065, 0.11], [0.47, -0.86, 0.42, 0.06, 0.1]];

model('c455f59c', 'Unknown Keycaps', 'ded.Poser', 'body brim glass eye brain bone gum chin sleeve', { brim: 'body', glass: 'body', gum: 'brain', chin: 'bone', sleeve: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.3, 0, 1.05), n - 0.2, 0.25), 0);
  if (dist() > 1.0) return dist() - 0.7;
  add(egg(x, v + 0.1, n - 0.04, 0.8, 0.86, 0.48), 0);
  if (ax > 0.5) add(dedWool(ax - 0.08, v + 0.1, n + 0.2, x, y, z), 5);
  if (z > 0.6) {
    // The peak stands up in front, seen from below; everything under it is bare forehead.
    const t = v - 0.48 + 0.12 * x, a = t * 0.87 + (n - 0.46) * 0.5, b = (n - 0.46) * 0.87 - t * 0.5 + 0.14 * x * x;
    const dome = smax(egg(x, v - 0.52, n + 0.08, 0.94, 0.5, 0.74), 0.3 - v, 0.06);
    if (b > -0.06) add(dome, 0); else add(dome < 0.14 ? dome - 0.06 * dedFolds(x, y, z, 8) + 0.01 : dome - 0.05, 4);
    add(smax(rect(x + 0.02, a - 0.2, 0.98, 0.25, 0.12), abs(b) - 0.06, 0.04), 1);
  }
  if (n > 0) {
    const p = ax - 0.4, q = v - 0.14, f = rect(p, q, 0.37, 0.3, 0.22);
    carve(max(f + 0.05, 0.48 - n), 0.03, 0);
    add(egg(p + 0.01, q, n - 0.46, 0.225, 0.225, 0.16), 3);
    add(smax(abs(f) - 0.06, abs(n - 0.58 + 0.14 * ax * ax) - 0.09, 0.05), 2);
    add(box(x, q - 0.05, n - 0.62, 0.09, 0.075, 0.07, 0.03), 2);
    add(limb(ax, v, n, 0.8, 0.26, 0.5, 0.96, 0.24, 0.0, 0.1, 0.08), 2);
    melt(limb(x, v, n, 0, 0.02, 0.5, 0, -0.18, 0.6, 0.06, 0.1), 0.05, 0);
    melt(egg(ax - 0.1, v + 0.21, n - 0.56, 0.07, 0.05, 0.07), 0.03, 0);
    // A long bare lip hangs over the open mouth.
    carve(egg(x, v + 0.86, n - 0.62, 0.48, 0.3, 0.26), 0.04, 6);
    add(tube(x, v, n, dedPoserGum), 6);
    for (const [a, b, c, r, h] of dedPoserTeeth) add(egg(x - a, v - b, n - c, r, h, 0.07), 5);
    add(ball(x - 0.2, v + 0.75, n - 0.56, 0.07), 0);
    add(egg(x, v + 0.9, n - 0.36, 0.34, 0.15, 0.22), 7);
  }
  // Sleeves open upwards.
  if (ax > 0.3) {
    const u = limb(ax, v, n, 0.82, -1.02, 0.1, 0.78, -0.5, 0.42, 0.2, 0.27);
    add(smax(u, v + 0.46 + 0.5 * (n - 0.42), 0.04), 8);
    carve(limb(ax, v, n, 0.78, -0.6, 0.46, 0.78, -0.2, 0.46, 0.19, 0.21), 0.02, 8);
    add(limb(ax, v, n, 0.78, -0.55, 0.46, 0.78, -0.16, 0.58, 0.095, 0.095), 5);
    add(ball(abs(ax - 0.78) - 0.085, v + 0.08, n - 0.6, 0.12), 5);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Booper-Omniclectic: Jeans -----------------------------------------------------------------------------------
// A key cut out of old denim: waistband along the back with a belt loop and a copper button, the stitched fly
// curving away to the right, a slit pocket on the left.

const jeansFly = [0.2, 0.9, 0.2, 0.08, 0.26, -0.14, 0.44, -0.32, 0.8, -0.38], jeansSew = [0.36, 0.9, 0.36, 0.12, 0.42, -0.06, 0.55, -0.18, 0.8, -0.22];
const jeansFlap = [0.2, 1.1, 0.2, 0.08, 0.26, -0.14, 0.44, -0.32, 1.2, -0.44, 1.2, 1.1];
const jeansLine = (x, y, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, y, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

// Splashes of paint on three pairs, traced from their photos: [material, outline, …] in x and y, from above.
const b6Paint = [[
  7, [-0.29, 0.26, 0, 0.26, 0.26, 0.11, 0.29, -0.09, 0.15, -0.08, -0.08, 0.07],
  5, [-0.33, -0.14, -0.11, -0.1, 0.06, -0.03, 0, 0.03, -0.2, -0.01, -0.42, -0.06],
  5, [0.08, -0.19, 0.27, -0.21, 0.29, -0.28, 0.14, -0.3, 0.03, -0.35, -0.03, -0.29, 0.06, -0.26],
  9, [-0.45, -0.12, -0.54, -0.18, -0.71, -0.15, -0.88, -0.04, -0.96, 0.11, -0.86, 0.19, -0.65, 0.14, -0.49, 0.01],
  6, [-0.1, 0.76, -0.16, 0.73, -0.26, 0.79, -0.35, 0.9, -0.37, 1.01, -0.3, 1.04, -0.19, 0.97, -0.11, 0.86],
  8, [0.83, 0.14, 0.89, 0.03, 0.86, -0.28, 0.77, -0.25, 0.77, -0.07],
], [
  6, [-0.11, -0.21, -0.16, -0.15, -0.23, -0.14, -0.28, -0.19, -0.29, -0.27, -0.24, -0.33, -0.17, -0.34, -0.12, -0.29],
  6, [0.19, -0.21, 0.14, -0.15, 0.07, -0.14, 0.02, -0.19, 0.01, -0.27, 0.06, -0.33, 0.13, -0.34, 0.18, -0.29],
  6, [-0.5, -0.27, -0.28, -0.42, -0.01, -0.49, 0.25, -0.52, 0.41, -0.51, 0.43, -0.65, 0.23, -0.68, -0.03, -0.59, -0.32, -0.5, -0.54, -0.33],
  5, [0.43, 0.27, 0.59, 0.27, 0.61, 0.14, 0.83, 0.02, 0.9, -0.21, 0.92, -0.35, 0.87, -0.2, 0.74, -0.08, 0.57, 0.05, 0.47, 0.15],
], [
  5, [-1.1, 0.22, -0.73, 0.12, -0.47, 0.04, -0.45, 0.13, -0.78, 0.29, -1.1, 0.35],
  5, [-0.6, 0.17, -0.3, 0.11, -0.04, -0.03, -0.06, -0.08, -0.29, -0.04, -0.59, 0.09],
  6, [-0.08, -0.13, 0.07, 0.07, 0.24, 0, 0.38, -0.14, 0.18, -0.14, 0.01, -0.18],
  5, [0.03, -0.24, 0.25, -0.31, 0.42, -0.35, 0.45, -0.28, 0.28, -0.23, 0.07, -0.16],
  7, [0.37, -0.47, 0.32, -0.5, 0.24, -0.5, 0.18, -0.46, 0.18, -0.41, 0.24, -0.39, 0.32, -0.39, 0.37, -0.43],
]];

const b6Jeans = (spots) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.14, 0.02, 0.98), 0);
  const b = dist();
  if (b > 0.3) return b - 0.14;
  if (z > 0.62) {
    // Waistband and fly are a second layer with rolled edges; both have a row of stitches just inside.
    raise(0.28 - y, 0.04, 1, 0.03);
    raise(poly(x, y, jeansFlap), 0.05, 1, 0.03);
    raise(max(abs(y - 0.28) - 0.04, x - 0.2), 0.07, 1, 0.04);
    raise(jeansLine(x, y, jeansFly, 0.04), 0.1, 1, 0.05);
    if (dist() < 0.02) paint(min(max(jeansLine(x, y, jeansSew, 0.034), abs(every(y + x * 0.7, 16, 0.17)) - 0.055), max(abs(y - 0.44) - 0.034, abs(every(x, 11, 0.17)) - 0.055, x - 0.12)), 4);
    raise(rect(x + 0.24, y - 0.5, 0.1, 0.32, 0.04), 0.1, 2, 0.05);
    // Pocket: a slit running up to the right with a rolled lip under it.
    if (dist() < 0.02) paint(line(x, y, -0.72, -0.2, -0.1, 0.1, 0.045), 4);
    raise(line(x, y, -0.74, -0.31, -0.04, 0.02, 0.04), 0.06, 1, 0.04);
    add(ring(x - 0.6, y - 0.5, z - 1.07, 0.13, 0.065), 3);
    add(egg(x - 0.6, y - 0.5, z - 1.05, 0.14, 0.14, 0.07), 3);
  }
  if (dist() < 0.05 && material() < 3) swell(0.014 * (noise(x * 12, y * 12, z * 12, 5) - 0.5));
  if (spots && dist() < 0.05 && material() !== 3) {
    const w = 0.05 * (noise(x * 8, y * 8, 2, 4) - 0.5);
    if (z > 0.6) for (let i = 0; i < spots.length; i += 2) paint(poly(x + w, y - w, spots[i + 1]), spots[i]);
    else paint(min(disc(y + 0.45, z - 0.36, 0.14, 0.12), disc(x + 0.3, z - 0.2, 0.1, 0.06)) + w, 5);
  }
  return dist();
};

model('98f65e8d', 'Booper-Omniclectic', 'Jeans', 'body band loop button stitch splash dab wear teal amber', { band: 'body', loop: 'band', stitch: 'body', splash: 'body', dab: 'body', wear: 'body', teal: 'body', amber: 'wear' }, b6Jeans(), { step: 0.7, defaults: { button: '#a8664a' }, shapes: {
  dusty: { map: b6Jeans(b6Paint[0]), of: (name, at) => at === 1 },
  smiley: { map: b6Jeans(b6Paint[1]), of: (name, at) => at === 2 },
  streaked: { map: b6Jeans(b6Paint[2]), of: (name, at) => at === 3 },
} });

// --- Booper-Omniclectic: CAPZ / Lil Bandit -----------------------------------------------------------------------
// A little bandit: baseball cap pulled down to the eyes and right over the back of the key, a button on top,
// a painted mask with two almond eyes, and a scarf wrapped over nose and mouth.

const banditHat = (x, v, n) => egg(x, v - 0.2, n + 0.16, 1.0, 0.76, 0.96);
const banditBrow = [0.2, -0.04, 0.6, 0.06, 0.32, 0.03, 0.62, 0.085, 0.58, 0.0, 0.5, 0.08, 0.86, -0.2, 0.28, 0.045];

// `mark`: the number 1 painted on the front of the cap, 'spot' with a red blot behind it, 'print' as drawn on the thank-you card.
const b5Bandit = (mark) => { const print = mark === 'print'; return (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.4, 0, 1.1), n - 0.36, 0.3), 0);
  add(smax(egg(x, v + 0.42, n + 0.1, 0.98, 0.62, 0.56), -z, 0.1), 0);
  if (dist() > 0.95) return dist() - 0.65;
  // Folds of the scarf, sweeping back from under the eyes.
  const e = v + 0.6 - 0.36 * ax * ax;
  if (dist() < 0.08) {
    if (e < 0) swell(0.05 * smooth(0.0, -0.07, e) + 0.02 * sin(e * 27 + 4 * noise(x * 1.6, v * 2, 1, 4)) * smooth(0, -0.08, e));
    else if (n > -0.35 && v < 0.4) paint(-1, 4);
  }
  if (n > 0) {
    const p = ax - 0.45, q = v + 0.27;
    melt(egg(p, q + 0.14 * p + 0.03, n - 0.32, 0.35, 0.26, 0.17), 0.05, 4);
    if (print) { add(egg(p, q + 0.14 * p, n - 0.42, 0.29, 0.21, 0.17), 7); if (material() === 7) paint(disc(p, q + 0.14 * p, 0.22, 0.13), 5); }
    else add(mark ? egg(p, q + 0.18 * p, n - 0.42, 0.25, 0.17, 0.16) : egg(p, q + 0.14 * p, n - 0.42, 0.29, 0.21, 0.17), 5);
    add(tube(ax, v, n, banditBrow), 6);
  }
  // The cap: one seam over the crown, a button where it ends, and a broad peak.
  const h = smax(banditHat(x, v, n), 0.26 - v, 0.05);
  add(h, 1);
  if (h < 0.05 && material() === 1) {
    if (mark && n > 0.1) {
      if (mark === 'spot') paint(disc(x - 0.04, v - 0.68, 0.36, 0.22) + 0.1 * (noise(x * 5, v * 6, 1, 4) - 0.5), 8);
      if (print) paint(min(line(abs(x + 0.2), v, 0.05, 0.54, 0.05, 0.82, 0.028), line(x + 0.2, abs(v - 0.68), -0.13, 0.055, 0.13, 0.055, 0.028)), 7);
      const u = print ? x - 0.16 : x;
      paint(min(line(u, v, 0.0, 0.56, 0.07, 0.84, 0.05), line(u, v, -0.15, 0.55, 0.15, 0.55, 0.045), line(u, v, 0.07, 0.84, -0.1, 0.8, 0.035)), 7);
    }
    swell(-0.03 * smooth(0.035, 0, abs(n - 0.02)));
    if (print) paint(abs(n - 0.02) - 0.03, 7);
  }
  add(egg(x, v - 0.97, n - 0.0, 0.16, 0.1, 0.15), 3);
  const t = v - 0.29 - 0.1 * (n - 0.5) + 0.15 * x * x;
  add(smax(disc(x, n - 0.3, 1.12, 0.9), abs(t) - 0.09, 0.05), 2);
  return max(dist(), -z);
}; };

model('5380ffcf', 'Booper-Omniclectic', 'CAPZ / Lil Bandit', 'body hat brim button mask eye brow mark spot', { hat: 'body', brim: 'hat', button: 'brim', mask: 'body', brow: 'body', mark: 'hat', spot: 'hat' }, b5Bandit(), { step: 0.65, defaults: { eye: '#e6ecf4' }, shapes: {
  print: { map: b5Bandit('print'), of: (name, at) => at === 0 },
  spot: { map: b5Bandit('spot'), of: (name, at) => at === 4 },
  one: { map: b5Bandit('one'), of: (name, at) => at >= 1 && at <= 11 && at !== 4 },
} });

// --- Craftkey: Weather Symphony ----------------------------------------------------------------------------------
// Four skies in thick shiny relief on a block whose sides are all currents: a sun behind clouds, a sleeping moon,
// a thundercloud and a rainbow.

const weatherSwirl = (x, y, a, b, R, turns, phase = 0, flip = 1) => coil((x - a) * flip, y - b, 0, R, turns, 0, phase);
const weatherStar = (x, y, a, b, r, k = 5, t = 0) => { const p = x - a, q = y - b, s = (2 * PI) / k; let g = atan2(p, q) + t; g -= s * round(g / s); return (hypot(p, q) * (1 + 0.95 * abs(g) / (s / 2)) - r) * 0.62; };
const weatherDrop = (x, y, a, b, r) => { const p = x - a, q = y - b; return min(hypot(p, q) - r, line(p, q, 0, r * 0.7, 0, r * 2, r * 0.35)); };
const weatherPath = (x, y, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, y, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };
/** Whether something r wide around (a, b) can still be the closest thing. */
const weatherNear = (x, y, a, b, r) => hypot(x - a, y - b) - r < dist();
/** Half-round relief: everything inside the outline d rises to a rounded ridge w wide. */
const weatherLift = (d, z, w, h, m) => add(max(hypot(max(d + w, 0), max(z - 1.0, 0) * (w / h)) - w, 0.9 - z), m);
const weatherCoils = (x, y, z, list, phase) => { for (let i = 0; i < list.length; i += 5) if (weatherNear(x, y, list[i], list[i + 1], list[i + 2] + 0.08)) weatherLift(weatherSwirl(x, y, list[i], list[i + 1], list[i + 2], 1.35, phase, list[i + 3]) - 0.075, z, 0.07, 0.13, list[i + 4]); };
const weatherStars = (x, y, z, list) => { for (let i = 0; i < list.length; i += 4) if (weatherNear(x, y, list[i], list[i + 1], list[i + 2] + 0.02)) weatherLift(weatherStar(x, y, list[i], list[i + 1], list[i + 2], list[i + 3]), z, 0.06, 0.13, 3); };
const weatherDots = (x, y, z, list, r, m) => { for (let i = 0; i < list.length; i += 2) if (weatherNear(x, y, list[i], list[i + 1], r)) add(egg(x - list[i], y - list[i + 1], z - 1.0, r, r, r * 1.45), m); };
const weatherDrops = (x, y, z, list) => { for (let i = 0; i < list.length; i += 2) if (weatherNear(x, y, list[i], list[i + 1], 0.2)) weatherLift(weatherDrop(x, y, list[i], list[i + 1], 0.063), z, 0.05, 0.12, 2); };
const weatherWinds = (x, y, list, m) => { for (let i = 0; i < list.length; i++) raise(weatherPath(x, y, list[i], 0.085), 0.11, m, 0.09); };
/** Clouds: a round puff each, the larger ones with a coil on top. */
const weatherPuffs = (x, y, z, list) => {
  for (let i = 0; i < list.length; i += 4) {
    const a = list[i], b = list[i + 1], c = list[i + 2];
    if (!weatherNear(x, y, a, b, c + 0.07)) continue;
    add(egg(x - a, y - b, z - 1.0, c + 0.05, c + 0.05, 0.17), 4);
    if (c > 0.12) weatherLift(weatherSwirl(x, y, a, b, c, 1.4, 0.4, list[i + 3]) - 0.06, z - 0.06, 0.06, 0.155, 4);
  }
};

const weatherBeads = [-0.62, 0.66, -0.2, 0.42, 0.36, 0.68, 0.7, 0.36];

/** The block: currents running down the sides, ripples between the figures on top. */
const weatherBlock = (x, y, z, gold) => {
  begin();
  add(cap(x, y, z, 0.86, 0.12, 0, 1.0), 0);
  if (dist() > 0.36) return false;
  if (dist() < 0.09) {
    const side = z < 0.93, u = abs(x) > abs(y) ? y : x, k = abs(x) > abs(y) ? 3 : 8;
    if (side) {
      const s = sin(u * 9 + 5 * noise(u * 2, z * 2.4, k, 3) + 2.2 * sin(z * 4 + k));
      swell(0.045 * s * smooth(0.16, 0.4, z));
      if (s > 0) paint(-1, s > 0.75 ? 2 : 1);
      if (gold) for (let i = 0; i < 8; i += 2) raise(hypot(u - weatherBeads[i], z - weatherBeads[i + 1]) - 0.075, 0.08, 3, 0.05);
    } else swell(0.016 * sin(x * 21 + 4 * noise(x * 3, y * 3, 1, 2)) * sin(y * 19));
  }
  return z > 0.8;
};

const weatherArmsA = [[-0.72, 0.2, -0.64, 0.0, -0.6, -0.24, -0.5, -0.4], [-0.6, 0.56, -0.42, 0.72, -0.2, 0.72], [0.12, 0.62, 0.3, 0.58, 0.5, 0.7], [0.5, 0.36, 0.74, 0.16, 0.74, -0.24], [-0.6, -0.84, -0.3, -0.78, -0.1, -0.82]];
const weatherCoilsA = [-0.64, 0.42, 0.17, 1, 4, -0.26, 0.6, 0.16, 1, 4, 0.03, 0.7, 0.14, -1, 4, 0.56, 0.55, 0.19, 1, 4, -0.64, -0.64, 0.2, -1, 4];
const weatherStarsA = [-0.68, 0.7, 0.16, 5, 0.26, 0.44, 0.13, 5, -0.7, -0.3, 0.14, 5, 0.7, 0.0, 0.12, 5];
const weatherDotsA = [-0.5, 0.36, 0.5, 0.16, -0.34, -0.76, 0.56, 0.02];
const weatherPuffsA = [-0.36, -0.46, 0.17, 1, 0.02, -0.68, 0.19, -1, 0.34, -0.66, 0.17, 1, 0.38, -0.36, 0.16, 1, 0.64, -0.38, 0.13, -1];
const weatherSunny = (x, y, z) => {
  if (!weatherBlock(x, y, z, true)) return dist();
  // Winds, then the coiled clouds, then the sun with a face.
  weatherWinds(x, y, weatherArmsA, 2);
  weatherCoils(x, y, z, weatherCoilsA, 0.2);
  weatherStars(x, y, z, weatherStarsA);
  weatherDots(x, y, z, weatherDotsA, 0.055, 3);
  const p = x + 0.04, q = y - 0.0, r = hypot(p, q), s = PI / 5.5;
  if (r < 0.8) {
    let g = atan2(p, q); g -= s * round(g / s);
    add(max((r * (1 + 1.1 * abs(g) / s) - 0.68) * 0.5, z - 1.12, 0.9 - z), 3);
    add(egg(p, q, z - 1.0, 0.43, 0.43, 0.24), 3);
    if (material() === 3 && r < 0.4 && z > 1.05) {
      const t = abs(p);
      paint(max(abs(hypot(t - 0.17, q - 0.03) - 0.06) - 0.024, 0.03 - q), 5);
      paint(max(abs(hypot(p, q + 0.08) - 0.06) - 0.022, q + 0.1), 5);
      add(egg(t - 0.26, q + 0.09, z - 1.18, 0.07, 0.055, 0.045), 6);
    }
  }
  weatherPuffs(x, y, z, weatherPuffsA);
  return dist();
};

const weatherArmsB = [[0.7, -0.16, 0.5, -0.28, 0.64, -0.5, 0.46, -0.7, 0.0, -0.78, -0.4, -0.86], [0.3, 0.68, 0.4, 0.6, 0.36, 0.44], [-0.76, 0.5, -0.76, 0.1, -0.8, -0.3]];
const weatherCoilsB = [0.58, 0.54, 0.22, 1, 1, -0.58, 0.74, 0.12, -1, 1, -0.36, -0.68, 0.14, 1, 1];
const weatherStarsB = [-0.68, -0.46, 0.15, 5, 0.3, -0.5, 0.15, 5, 0.2, -0.24, 0.14, 4, 0.24, 0.42, 0.13, 4, 0.36, 0.74, 0.1, 4];
const weatherDotsB = [-0.62, -0.72, -0.12, -0.6, 0.12, 0.2, 0.1, 0.62];
const weatherDotsB2 = [0.3, 0.24, -0.44, -0.44, -0.24, -0.56, 0.08, -0.6, 0.1, 0.44];
const weatherPuffsB = [-0.52, -0.02, 0.22, 1, -0.24, -0.24, 0.15, -1, -0.06, -0.38, 0.1, 1, 0.7, 0.1, 0.19, -1, 0.42, 0.06, 0.13, 1, 0.24, 0.14, 0.07, 1];
const weatherMoon = (x, y, z) => {
  if (!weatherBlock(x, y, z, true)) return dist();
  weatherWinds(x, y, weatherArmsB, 1);
  weatherCoils(x, y, z, weatherCoilsB, 0.6);
  weatherStars(x, y, z, weatherStarsB);
  weatherDots(x, y, z, weatherDotsB, 0.055, 3);
  weatherDots(x, y, z, weatherDotsB2, 0.05, 1);
  // Moon asleep, nose in profile on the inner curve.
  const m = min(smax(hypot(x + 0.12, y - 0.3) - 0.52, 0.37 - hypot(x - 0.13, y - 0.32), 0.03), hypot(x + 0.2, y - 0.34) - 0.07);
  add(smax(m, abs(z - 0.98) - 0.22 - 0.3 * min(0.1, -m), 0.08), 3);
  if (material() === 3 && z > 1.05 && x < -0.18) {
    paint(max(abs(hypot(x + 0.33, y - 0.45) - 0.075) - 0.028, y - 0.44), 5);
    add(egg(x + 0.45, y - 0.34, z - 1.2, 0.08, 0.06, 0.05), 6);
  }
  weatherPuffs(x, y, z, weatherPuffsB);
  return dist();
};

const weatherArmsC = [[0.3, 0.84, 0.6, 0.7, 0.74, 0.34, 0.6, 0.08, 0.3, 0.02], [-0.32, 0.1, -0.44, -0.02, -0.52, -0.2], [-0.56, 0.72, -0.72, 0.5], [0.3, -0.8, 0.6, -0.74, 0.8, -0.56]];
const weatherBolt = [-0.14, 0.12, 0.12, 0.12, 0.05, -0.1, 0.28, -0.12, 0.1, -0.34, 0.27, -0.36, -0.12, -0.84, -0.06, -0.5, -0.24, -0.48, -0.1, -0.24, -0.32, -0.22];
const weatherCoilsC = [-0.44, -0.36, 0.2, 1, 1, 0.66, -0.12, 0.2, 1, 1, -0.6, -0.72, 0.18, -1, 1, 0.14, -0.78, 0.13, 1, 1];
const weatherDropsC = [0.34, -0.36, 0.5, -0.54, -0.24, -0.4, -0.32, -0.62];
const weatherCloudC = [-0.12, 0.6, 0.25, -0.44, 0.34, 0.23, 0.3, 0.38, 0.24, 0.18, 0.58, 0.2, -0.38, 0.54, 0.18, -0.08, 0.32, 0.27];
const weatherStorm = (x, y, z) => {
  if (!weatherBlock(x, y, z, false)) return dist();
  if (dist() < 0.08 && z > 0.93) swell(0.04 * noise(x * 6, y * 6, 1, 6));
  weatherWinds(x, y, weatherArmsC, 1);
  weatherCoils(x, y, z, weatherCoilsC, 0.3);
  weatherDrops(x, y, z, weatherDropsC);
  weatherLift(poly(x, y, weatherBolt), z, 0.06, 0.2, 3);
  // The cloud, not amused.
  for (let i = 0; i < 18; i += 3) melt(egg(x - weatherCloudC[i], y - weatherCloudC[i + 1], z - 1.0, weatherCloudC[i + 2], weatherCloudC[i + 2], 0.26), 0.09, 4);
  if (material() === 4 && z > 1.05) {
    const p = x + 0.06, t = abs(p);
    paint(line(t, y, 0.1, 0.37, 0.22, 0.43, 0.036), 5);
    paint(max(abs(hypot(p, y - 0.2) - 0.055) - 0.022, 0.21 - y), 5);
    add(egg(t - 0.27, y - 0.28, z - 1.24, 0.085, 0.065, 0.05), 6);
  }
  return dist();
};

const weatherArmsE = [[0.86, 0.06, 0.6, -0.24, 0.3, -0.44, 0.06, -0.56]], weatherArmsD = [[0.86, -0.3, 0.6, -0.5, 0.3, -0.72, -0.1, -0.84], [-0.8, 0.0, -0.76, -0.4, -0.66, -0.76]];
const weatherCoilsD = [-0.7, 0.32, 0.15, 1, 0, -0.1, -0.6, 0.17, 1, 1, 0.72, 0.22, 0.15, -1, 4, -0.6, 0.72, 0.13, 1, 1];
const weatherDropsD = [-0.62, -0.32, -0.46, -0.48, -0.3, -0.36, -0.44, -0.72, -0.64, -0.6];
const weatherCloudD = [-0.6, -0.02, 0.15, -0.4, 0.06, 0.2, -0.18, -0.02, 0.16, -0.38, -0.08, 0.2, 0.2, -0.04, 0.13, 0.38, 0.02, 0.17, 0.56, -0.04, 0.13, 0.38, -0.08, 0.16];
const weatherPrism = (x, y, z) => {
  if (!weatherBlock(x, y, z, false)) return dist();
  weatherWinds(x, y, weatherArmsD, 1);
  weatherWinds(x, y, weatherArmsE, 2);
  weatherCoils(x, y, z, weatherCoilsD, 0.3);
  weatherDrops(x, y, z, weatherDropsD);
  // Sun in the corner, the bow in front of it, a cloud at each foot.
  const c = hypot(x - 0.58, y - 0.62), g0 = atan2(x - 0.58, y - 0.62), s = PI / 5.5, g = g0 - s * round(g0 / s);
  if (c < 0.45) {
    add(max((c * (1 + 1.1 * abs(g) / s) - 0.3) * 0.55, z - 1.12, 0.9 - z), 3);
    add(egg(x - 0.58, y - 0.62, z - 1.0, 0.2, 0.2, 0.18), 3);
    if (z > 1.08 && material() === 3) paint(disc(abs(x - 0.56) - 0.07, y - 0.62, 0.026, 0.034), 5);
  }
  const r = hypot(x + 0.06, y - 0.12);
  add(smax(max(abs(r - 0.38) - 0.19, -y), abs(z - 1.0) - 0.17, 0.04), 7);
  for (let i = 0; i < 24; i += 3) if (weatherNear(x, y, weatherCloudD[i], weatherCloudD[i + 1], weatherCloudD[i + 2] + 0.03)) melt(egg(x - weatherCloudD[i], y - weatherCloudD[i + 1], z - 1.02, weatherCloudD[i + 2], weatherCloudD[i + 2], weatherCloudD[i + 2] * 1.4), 0.03, 4);
  if (material() === 4 && z > 1.12) {
    const u = x < 0.02 ? x + 0.38 : x - 0.38;
    paint(disc(abs(u) - 0.1, y + 0.02, 0.036, 0.045), 5);
    paint(disc(abs(u) - 0.19, y + 0.1, 0.055, 0.042), 6);
  }
  return dist();
};

/** The block is lower than it was drawn. */
const weatherSet = (map) => (x, y, z) => max(map(x, y, z + 0.16), -z);

model('1a529a98', 'Craftkey', 'Weather Symphony', 'body swirl pale gold cloud ink cheek bow', { pale: 'swirl', cloud: 'pale' }, weatherSet(weatherSunny), {
  step: 0.55, defaults: { ink: '#1f1a22', cheek: '#f08ca8', bow: '#e0352c' }, shapes: {
    moon: { map: weatherSet(weatherMoon), of: (name) => name === 'Moonlit Serenade' },
    storm: { map: weatherSet(weatherStorm), of: (name) => name === 'Stormy Pulse' },
    prism: { map: weatherSet(weatherPrism), of: (name) => name === 'Prism Iris' },
  },
});

// --- Crystal Pieces: Mecha Dra -----------------------------------------------------------------------------------
// A small armoured dragon sitting up: head as big as the rest of him, a wide visor notched for the nose,
// discs over the ears, horns in collars, and a plated chest with a gem held between his claws.

const mechaPlate = [0, 0.1, 0.26, 0.2, 0.7, 0.62, 0.76, 0.86, 0.54, 0.92, 0.26, 0.7, 0, 0.5], mechaVisor = [0, 1.55, 0.2, 1.53, 0.42, 1.4, 0.78, 1.38, 0.94, 1.5, 1.04, 1.86, 0, 1.86], mechaWing = [0.6, 0.6, 0.7, 0.12, 0.96, 0.62, 0.92, 0.11, 1.1, 0.62, 1.04, 0.09], mechaBlades = [1.13, 0.34, 1.03, 0.22, 0.93, 0.3];
const mechaHorn = [0.78, 0.1, 1.68, 0.14, 0.97, 0.0, 1.74, 0.11, 1.08, -0.14, 1.84, 0.075, 1.05, -0.24, 2.01, 0.02], mechaSize = 0.94, mechaCos = cos(0.62), mechaSin = sin(0.62);

model('5f26d4a5', 'Crystal Pieces', 'Mecha Dra', 'body jaw visor nose stripe disc horn claw plate arm leg frame line hand', { stripe: 'body', horn: 'disc', arm: 'body', frame: 'disc', nose: 'leg', hand: 'claw' }, (X, Y, H) => {
  const x = X / mechaSize, y = Y / mechaSize, z = H / mechaSize, ax = abs(x);
  begin();
  if (z < 1.15) {
    add(egg(x, y - 0.1, z - 0.4, 0.84, 0.86, 0.62), 0);
    if (y < -0.2) paint(-1, 10);
    // Haunches like wheels, short legs, three claws to a foot.
    const k = hypot(y - 0.2, z - 0.38);
    if (ax > 0.3 && y > -0.5) {
      add(smax(k - 0.31, abs(ax - 0.86) - 0.2, 0.1), 1);
      add(smax(abs(k - 0.13) - 0.045, abs(ax - 1.04) - 0.06, 0.03), 4);
      add(max(k - 0.1, ax - 1.07, 0.9 - ax), 5);
    }
    if (y < 0.1) {
      add(limb(ax, y, z, 0.64, -0.46, 0.5, 0.74, -0.62, 0.16, 0.2, 0.21), 10);
      add(box(ax - 0.74, y + 0.7, z - 0.13, 0.25, 0.24, 0.13, 0.06), 10);
      if (material() === 10 && y < -0.5) paint(max((abs(ax - 0.76) * 1.7 + abs(z - 0.42) - 0.15), abs(z - 0.42) - 0.09), 12);
      add(egg(every(ax - 0.74, 3, 0.155), y + 0.94, z - 0.11, 0.08, 0.14, 0.11), 7);
      // Chest plate, the gem in its bracket, arms with claws hooked over the plate.
      add(smax(poly(ax, z, mechaPlate), abs(y + 0.94 - 0.3 * ax - 0.45 * (z - 0.15)) * 0.9 - 0.14, 0.05), 8);
      add(limb(ax, y, z, 0.98, -0.34, 0.8, 0.64, -0.74, 0.88, 0.18, 0.16), 9);
      add(ball(ax - 0.99, y + 0.28, z - 0.8, 0.21), 11);
      add(limb(every((ax - 0.52) * 0.8 - (z - 0.8) * 0.6, 3, 0.1), y, (ax - 0.52) * 0.6 + (z - 0.8) * 0.8, 0, -0.88, 0.06, 0, -0.97, -0.08, 0.06, 0.04), 13);
      const g = ax + 1.15 * abs(z - 0.78);
      add(smax((g - 0.25) * 0.62, abs(y + 0.78 + 0.25 * g) - 0.17, 0.03), 2);
      add(smax(max(abs(g - 0.37) * 0.62 - 0.05, 0.78 - z), abs(y + 0.8) - 0.13, 0.04), 11);
    }
  }
  if (ax > 0.6 && y > 0) {
    // Folded wings: a jointed arm, three blades hanging from it.
    add(tube(ax, y, z, mechaWing), 0);
    for (let i = 0; i < 6; i += 2) add(limb(ax, y, z, mechaBlades[i] - 0.02, 0.62, 1.0, mechaBlades[i], 0.44, mechaBlades[i + 1], 0.07, 0.04), 10);
  }
  if (z > 0.55) {
    // The head, tipped back to look up.
    const q = y - 0.16, w = z - 1.14, hy = q * mechaCos - w * mechaSin, h = w * mechaCos + q * mechaSin + 1.32, a = atan2(ax, -hy), r = hypot(x, hy);
    // Jaw, then the upper head shutting over it along a wavy lip.
    const lip = 1.2 + 0.04 * cos(a * 7) + 0.2 * smooth(0.9, 1.6, a);
    add(egg(x, hy + 0.1, h - 1.12, 0.85, 0.96, 0.38), 1);
    if (material() === 1) paint(h - 0.9, 10);
    const top = smax(min(egg(x, hy, h - 1.44, 0.84, 0.8, 0.56), egg(x, hy + 0.6, h - 1.3, 0.52, 0.42, 0.24)), lip - h, 0.05);
    add(top, 0);
    if (material() === 0 && top < 0.1) {
      if (h > 1.6) {
        paint(abs(ax - 0.28 - 0.12 * hy) - 0.065, 4);
        paint(max(ax * 1.6 + abs(hy + 0.3) - 0.16, hy + 0.24), 5);
      } else paint(min(line(a, h, 0.72, 1.31, 0.8, 1.26, 0.028), line(a, h, 0.9, 1.31, 0.98, 1.26, 0.028), line(a, h, 1.08, 1.32, 1.3, 1.44, 0.026), line(a, h, 1.3, 1.44, 1.42, 1.62, 0.026)), 12);
    }
    if (hy < 0) {
      // Fangs, the visor, and the nose sitting in its notch.
      add(limb(ax, hy, h, 0.5, -0.76, 1.22, 0.52, -0.84, 1.08, 0.08, 0.035), 7);
      add(smax(smax(r - 0.93, hy + 0.36, 0.03), poly(a, h, mechaVisor), 0.04), 2);
      add(smax(egg(x, hy + 0.96, h - 1.44, 0.2, 0.15, 0.15), abs(x) + abs(h - 1.44) - 0.24, 0.03), 3);
    }
    // Ear discs with a slot, horns in collars, one stud on the crown.
    if (ax > 0.3) {
      const e = hypot(hy - 0.1, h - 1.26);
      add(smax(e - 0.27, abs(ax - 0.84) - 0.14, 0.05), 5);
      if (material() === 5 && ax > 0.93) paint(rect((hy - 0.1) * 0.94 + (h - 1.26) * 0.34, (h - 1.26) * 0.94 - (hy - 0.1) * 0.34, 0.11, 0.05, 0.02), 4);
      add(limb(ax, hy, h, 0.66, 0.12, 1.6, 0.78, 0.1, 1.67, 0.18, 0.18), 4);
      add(tube(ax, hy, h, mechaHorn), 6);
    }
    add(ball(x - 0.34, hy - 0.36, h - 1.92, 0.15), 5);
  }
  return max(dist(), -z) * mechaSize;
}, { step: 0.7, defaults: { line: '#17151a' } });

// --- Destroyer Caps: Gnarl ---------------------------------------------------------------------------------------
// A block of gristle with three bulging eyes in its corners and a mouth torn open towards the fourth, long
// fangs from both jaws crossing over the gap.

const gnarlMaw = [-0.2, 0.2, 0.1, 0.26, 0.42, 0.1, 0.8, -0.16, 0.92, -0.6, 0.88, -1.1, 0.34, -1.12, 0.1, -0.9, -0.04, -0.5, -0.16, -0.16];
const gnarlFangs = [
  [-0.4, -0.12, -0.1, -0.02, 0.06, 0.24], [-0.3, -0.42, 0.04, -0.34, 0.24, -0.06], [-0.14, -0.66, 0.24, -0.58, 0.48, -0.26], [0.0, -0.86, 0.38, -0.76, 0.58, -0.48], [0.12, -1.0, 0.44, -0.96, 0.66, -0.74], [0.3, -1.08, 0.58, -1.06, 0.8, -0.94],
  [0.24, 0.38, 0.18, 0.06, -0.04, -0.18], [0.5, 0.28, 0.5, -0.08, 0.26, -0.38], [0.76, 0.12, 0.76, -0.24, 0.5, -0.54], [0.82, -0.08, 0.86, -0.4, 0.7, -0.7],
];
const gnarlTop = (x, y) => 1.06 - 0.5 * smooth(0.7, 1.08, max(abs(x), abs(y))) - 0.1 * max(0, x - y - 0.8);

const gnarlTusks = gnarlFangs.map(([a, b, c, d, e, f]) => [a, b, gnarlTop(a, b) - 0.03, 0.085, c, d, gnarlTop(c, d) + 0.08, 0.07, e, f, gnarlTop(e, f) + 0.05, 0.022]);

model('97a935d1', 'Destroyer Caps', 'Gnarl', 'body eye tooth maw', { eye: 'body', maw: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.86, 0.3, 0, 1.0), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (dist() < 0.14) swell(0.1 * (abs(noise(x * 4 + y, y * 3.4, z * 3, 5) - 0.5) * -4 + 0.7) + 0.05 * noise(x * 9, y * 9, z * 8, 2));
  if (z > 0.3) {
    // A knot of flesh between the eyes and a torn ridge down the left.
    melt(egg(x + 0.02, y - 0.5, z - 1.04, 0.24, 0.24, 0.24), 0.12, 0);
    melt(egg(x + 0.36, y - 0.26, z - 1.02, 0.13, 0.13, 0.12), 0.06, 0);
    melt(tube(x, y, z, [-0.88, 0.28, 0.88, 0.1, -0.62, 0.2, 1.0, 0.07, -0.4, -0.06, 1.02, 0.13, -0.42, -0.34, 1.0, 0.09, -0.2, -0.6, 0.98, 0.13, -0.24, -0.92, 0.78, 0.1]), 0.08, 0);
    melt(tube(x, y, z, [0.3, 0.46, 1.06, 0.1, 0.64, 0.32, 1.02, 0.11, 0.92, 0.26, 0.86, 0.1]), 0.08, 0);
    carve(max(poly(x, y, gnarlMaw), 0.78 - z - 1.1 * max(0, -y - 0.6)), 0.08, 3);
    melt(tube(x, y, z, [0.1, -0.1, 0.8, 0.12, 0.42, -0.4, 0.76, 0.14, 0.7, -0.8, 0.56, 0.13]), 0.06, 3);
    // Eyes, each with a swollen lid round it.
    for (const [a, b, c, r, t] of [[-0.46, 0.64, 1.0, 0.26, 2.4], [0.54, 0.62, 0.98, 0.31, 0.8], [-0.76, -0.5, 0.82, 0.3, 0.3]]) {
      const p = x - a, q = y - b, g = atan2(q, p) - t, k = hypot(p, q);
      if (k > 0.75) continue;
      melt(smax(hypot(k - r - 0.08, z - c - 0.06) - 0.085, 0.12 - k * (0.6 + cos(g)), 0.08), 0.05, 0);
      add(ball(p, q, z - c, r), 1);
    }
    if (z > 0.55 && x > -0.6) for (const t of gnarlTusks) add(tube(x, y, z, t), 2);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- KrakenKap: Khan ---------------------------------------------------------------------------------------------
// A war mask: narrow eyes under a hard brow, a jagged grin from cheek to cheek, a little skull on the forehead,
// a horn standing at each side with a fat ring hanging below it, tusks at the lower corners.

const khanWidth = (v) => 1 + 0.5 * smooth(0.1, -1.05, v) + 0.12 * smooth(0.3, 0.95, v);
const khanTooth = (x) => { const t = x * 3.4; return abs(t - floor(t) - 0.5) * 4 - 1; };

model('d187f48e', 'KrakenKap', 'Khan', 'body skull horn eye socket mouth rim block ring cloth tusk fringe', { rim: 'body', tusk: 'horn', fringe: 'rim', block: 'rim', ring: 'block' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = khanWidth(v);
  begin();
  add(smax(cap(x, y, z, 0.86, 0.2, 0, 1.0), n - 0.12, 0.15), 9);
  if (dist() > 1.0) return dist() - 0.7;
  if (dist() < 0.05 && material() === 9) swell(0.03 * noise(x * 8, y * 8, z * 8, 2));
  // Braid over the back of the head.
  if (v > 0.4) add(tube(ax, v, n, [0, 0.98, 0.02, 0.13, 0.4, 0.88, 0.02, 0.13, 0.76, 0.56, 0.0, 0.12]) - 0.025 * sin((x * 1.2 + v) * 26), 9);
  add(box(ax - 0.88, v - 0.06, n - 0.08, 0.2, 0.26, 0.26, 0.06), 7);
  // Mask and its rim.
  const o = disc(x * w, v, 0.72, 0.95);
  add(smax(max(o - 0.075, v - 0.3), abs(n - 0.16) - 0.2, 0.06), 6);
  if (n > 0) {
    const s = tube(ax, v, n, [0, -0.98, 0.28, 0.07, 0.3, -0.9, 0.24, 0.07, 0.56, -0.62, 0.2, 0.06]);
    add(s - 0.022 * sin(x * 44), 11);
    add(smax(egg(x * w, v, n - 0.02, 0.74, 0.97, 0.6) * 0.8, o, 0.08), 0);
    if (o < 0.15) {
      melt(limb(ax, v, n, 0.08, 0.17, 0.62, 0.52, 0.42, 0.4, 0.08, 0.07), 0.06, 0);
      carve(egg(ax - 0.32, v - 0.12 - 0.35 * (ax - 0.32), n - 0.6, 0.2, 0.13, 0.17), 0.05, 4);
      add(egg(ax - 0.32, v - 0.12 - 0.35 * (ax - 0.32), n - 0.47, 0.18, 0.115, 0.12), 3);
      melt(limb(ax, v, n, 0.24, -0.04, 0.58, 0.54, 0.02, 0.4, 0.075, 0.06), 0.06, 0);
      melt(limb(x, v, n, 0, 0.2, 0.58, 0, -0.06, 0.68, 0.06, 0.085), 0.06, 0);
      melt(egg(ax - 0.085, v + 0.08, n - 0.63, 0.07, 0.055, 0.07), 0.04, 0);
      // The grin: teeth cut in zigzag, corners pulled up.
      const m = v + 0.43 - 0.75 * x * x, t = 0.11 * khanTooth(x) * smooth(0.56, 0.42, ax);
      melt(max(abs(m) - 0.2, ax - 0.5, n - 0.72), 0.12, 0);
      carve(max(abs(m - t) * 0.62 - 0.055, ax - 0.54, 0.2 - n), 0.02, 5);
      carve(max(abs(m - 0.24) - 0.018, ax - 0.54, 0.2 - n, egg(x * w, v, n - 0.02, 0.7, 0.93, 0.54) * -1), 0.05, 0);
    }
    bones(x * 0.76, (v - 0.75) * 1.12, n, 0.62, 0, 0, 0.42, 1, 4);
  }
  if (ax > 0.4) {
    add(tube(ax, v, n, [0.8, -0.04, 0.38, 0.15, 0.88, 0.24, 0.38, 0.18, 0.92, 0.6, 0.3, 0.145, 0.84, 1.04, 0.16, 0.035]), 2);
    add(ring(ax - 0.84, (v + 0.44) * 0.85, n - 0.36, 0.16, 0.12), 8);
    add(tube(ax, v, n, [0.94, -0.62, 0.0, 0.08, 1.0, -0.84, 0.16, 0.08, 0.8, -1.0, 0.32, 0.05]), 10);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { socket: '#17151a', mouth: '#a81c2c' } });

// --- MUBAI: Fluid Terminator ---------------------------------------------------------------------------
// The mask has run off one half of the face and shows the machine behind it: a steel eye with a small lit pupil.
// A cap with T-87 across its turned-up visor, a steel band over the crown and a circuit on each headphone.

const TERMINATOR_DRIPS = [-0.7, -0.4, 0.07, -0.5, -0.66, 0.11, -0.16, -0.5, 0.07, 0.04, -0.72, 0.12, 0.3, -0.56, 0.08, 0.46, -0.52, 0.07, 0.62, -0.62, 0.08];
const TERMINATOR_BARE = [0.1, 0.1, 0.2, 0.42, 0.44, 0.5, 0.8, 0.42, 0.86, -0.1, 0.72, -0.3, 0.34, -0.32, 0.14, -0.16];
// T-87, one stroke after another; letters are two units high.
const TERMINATOR_WORD = [[-3.6, 1, -2.0, 1], [-2.8, 1, -2.8, -1], [-1.2, 0, -0.5, 0], [0.4, 0.55, 0.75, 1, 1.25, 1, 1.6, 0.55, 0.4, -0.5, 0.75, -1, 1.25, -1, 1.6, -0.5, 0.4, 0.55], [2.4, 1, 3.8, 1, 2.9, -1]];
// Circuit on the headphones: start, end and radius of each arc.
const TERMINATOR_ARCS = [[0.2, 1.7, 0.31], [2.1, 3.6, 0.31], [4.0, 5.9, 0.31], [0.9, 2.9, 0.18], [3.5, 5.6, 0.18]];

model('ae68874a', 'MUBAI', 'Fluid Terminator', 'body mask steel eye pupil hollow band word grille', { band: 'steel', eye: 'steel', word: 'mask', grille: 'hollow', pupil: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const block = wedge(x, y, z, 0.86, 0.3, 1.08, 0.26, 0.3), far = min(block - 0.3, ball(x, v - 0.35, n - 0.05, 1.12), ball(x, (y - 0.7) * 1.2, z - 0.7, 0.96)); if (far > 0.25) return far;
  add(block, 0);
  // Headphones, a square block behind each, and the circuit on the lid.
  const dx = ax - 0.88, dy = y + 0.02, dz = z - 0.54, a = 0.86 * dx - 0.3 * dy + 0.41 * dz, p = 0.33 * dx + 0.94 * dy, q = 0.135 * dy + 0.907 * dz - 0.385 * dx, r = hypot(p, q);
  add(box(ax - 0.8, y - 0.5, z - 0.46, 0.2, 0.42, 0.46, 0.08), 0);
  add(smax(smax(r - 0.5 - (r > 0.45 && r < 0.56 && abs(a) < 0.16 ? 0.012 * sin(atan2(q, p) * 30) : 0), abs(a) - 0.13, 0.05), 0.02 - z, 0.02), 0);
  if (ax > 0.6) carve(max(abs(r - 0.42) - 0.014, 0.08 - a), 0.02, 0);
  if (a > 0.06 && r < 0.42 && dist() < 0.04) {
    let g = atan2(q, p); if (g < 0) g += 2 * PI;
    let d = r - 0.05;
    for (const [i, j, k] of TERMINATOR_ARCS) { if (g > i && g < j) d = min(d, abs(r - k) - 0.026); d = min(d, hypot(p - k * cos(i), q - k * sin(i)) - 0.045, hypot(p - k * cos(j), q - k * sin(j)) - 0.045); }
    paint(d, 7);
  }
  // The steel band over the crown, with holes along it.
  const w = hypot(x, max(0, z - 0.72) * 1.05);
  add(smax(smax(abs(w - 0.88) - 0.06, abs(y - 0.7) - 0.15, 0.04), 0.7 - z, 0.03), 6);
  if (material() === 6) paint(hypot(every(atan2(x, max(0.01, z - 0.72)), 7, 0.4) * 0.88, y - 0.7) - 0.05, 5);
  if (n > -0.8) {
    if (n > 0) {
      melt(egg(x, v + 0.12, n - 0.04, 0.84, 0.76, 0.43), 0.1, 0);
      if (dist() < 0.22) {
        const cover = max(ax - 0.76 + 0.16 * max(v, 0), -0.46 - v), edge = max(smin(cover, terminatorRuns(x, v, 0, TERMINATOR_DRIPS), 0.14), v - 0.5);
        raise(edge, 0.09, 1, 0.05);
        // The hollow eye with its soft rim, and the nose.
        const e = disc((x + 0.42) * 0.96 + (v - 0.16) * 0.28, (v - 0.16) * 0.96 - (x + 0.42) * 0.28, 0.27, 0.19);
        raise(abs(e - 0.02) - 0.05, 0.035, 1, 0.05);
        sink(e, 0.16, 5, 0.03);
        sink(disc(x + 0.04, v + 0.08, 0.1, 0.14), 0.07, 5, 0.03);
        // The machine: a ragged hole with cables running round a steel eye.
        const b = poly(x, v, TERMINATOR_BARE) + 0.025 * sin(x * 19 + 1) + 0.025 * sin(v * 17);
        raise(abs(b - 0.02) - 0.03, 0.03, 1, 0.04);
        sink(b, 0.13, 2, 0.02);
        if (b < 0.02) {
          const u = hypot((x - 0.47) * 0.9, v - 0.1);
          swell(0.026 * sin(u * 44) * smooth(0.2, 0.26, u));
          carve(abs(u - 0.24) - 0.02 + max(0, 0.2 - n), 0.02, 5);
          add(egg(x - 0.47, v - 0.1, n - 0.32, 0.22, 0.17, 0.16), 3);
          if (n > 0.3) paint(disc(x - 0.45, v - 0.1, 0.075), 4);
          add(ball(x - 0.24, v + 0.2, n - 0.36, 0.05), 3);
        }
        // Grille in the chin.
        if (v < -0.62) { const g = rect(x - 0.12, v + 0.94, 0.26, 0.08, 0.03); sink(g, 0.05, 8, 0.02); if (g < 0) swell(0.02 * sin(x * 60)); }
        // Paint running from under the visor.
        if (v > -0.1) raise(max(terminatorRuns(x, v, 0.6, [-0.7, 0.3, 0.06, -0.12, 0.38, 0.05, 0.08, 0.24, 0.06, 0.76, 0.1, 0.07]), v - 0.6), 0.06, 0, 0.04);
      }
    }
    // Crown, and the tall visor turned up in front of it.
    add(smax(wedge(x, y, z, 0.88, 0.32, 1.24, 0.42, 0.28), 0.4 - v, 0.05), 0);
    const c = n - 0.36 + 0.24 * x * x - 0.16 * (v - 0.6);
    add(smax(rect(x, v - 0.76, 0.84 - 0.1 * smooth(0.7, 1.1, v), 0.32, 0.2), abs(c) - 0.08, 0.05) * 0.9, 0);
    if (c > 0 && dist() < 0.03 && v > 0.5) { const s = x / 0.17 - 0.1, t = (v - 0.82) / 0.155; let d = 9; for (const l of TERMINATOR_WORD) for (let i = 2; i < l.length; i += 2) d = min(d, line(s, t, l[i - 2], l[i - 1], l[i], l[i + 1], 0.27)); paint(d, 7); }
  }
  return dist();
}, { step: 0.6, defaults: { hollow: '#1b1a1e' } });

/** Drips: x, how far down and how thick, hanging from a common height. */
function terminatorRuns(x, v, top, p) { let d = 9; for (let i = 0; i < p.length; i += 3) d = min(d, line(x, v, p[i], top, p[i], p[i + 1], p[i + 2])); return d; }

// --- Namong: Hyeonmoo ----------------------------------------------------------------------------------
// The black tortoise of the north: a broad dragon snout, slanted eyes under heavy brows, two gnarled horns with
// spikes between them, a ruff of long scales down each side and a chest of cracked plates.

const HYEONMOO_SPIKES = [[0, 0.98, 0.2, 0.13], [0.2, 0.9, 0.17, 0.11], [0.37, 0.98, 0.14, 0.1], [0.1, 0.76, 0.24, 0.1], [0.28, 0.72, 0.2, 0.09]];
const HYEONMOO_STUDS = [[0.52, 0.84], [0.24, 0.7], [0.5, 0.52], [-0.06, 0.52], [0.18, 0.42], [-0.3, 0.3]];
const HYEONMOO_CRACKS = [[0.02, -0.4, -0.04, -0.7, 0.04, -1.2], [-0.9, -0.62, -0.5, -0.56, 0, -0.66, 0.4, -0.58, 0.9, -0.7], [-0.9, -0.88, -0.3, -0.84, 0, -0.92, 0.5, -0.82, 0.9, -0.96], [-0.52, -0.56, -0.6, -0.86], [0.42, -0.58, 0.56, -0.82], [-0.3, -0.84, -0.36, -1.15], [0.3, -0.86, 0.26, -1.15], [0.62, -0.84, 0.72, -1.15]];

model('d4fa611d', 'Namong', 'Hyeonmoo', 'body horn eye tooth stud nostril plate', { horn: 'body', eye: 'horn', tooth: 'horn', stud: 'horn', plate: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const block = wedge(x, y, z, 0.86, 0.08, 1.1, 0.16, 0.12), horn = limb(ax, v, n, 0.6, 0.82, 0.24, 0.7, 1.06, 0.66, 0.18, 0.04), far = min(block - 0.25, ball(x * 0.9, v - 0.15, n - 0.1, 0.86), horn - 0.03);
  if (far > 0.2) return far;
  add(block, 0);
  if (z < 0.8 && dist() < 0.06 && n < 0.35) {
    // Skin of the flanks, studs set in it.
    if (ax > abs(y)) { swell(0.03 * (noise(y * 7, z * 7, 1, 3) - 0.5)); for (const [a, b] of HYEONMOO_STUDS) add(ball(ax - 1.0 + 0.13 * b, y - a, z - b, 0.085), 4); }
  }
  if (n > -0.25) {
    // Chest: plates with cracks between them.
    if (v < -0.4 && n > 0 && dist() < 0.08) {
      paint(-1, 6);
      let c = 9; const u = x + 0.04 * sin(v * 11), t = v + 0.03 * sin(x * 8);
      for (const l of HYEONMOO_CRACKS) for (let i = 2; i < l.length; i += 2) c = min(c, line(u, t, l[i - 2], l[i - 1], l[i], l[i + 1], 0));
      swell(-0.05 * smooth(0.06, 0.015, c) + 0.012);
    }
    // The ruff: long scales, one over the other.
    const f = tube(ax, v, n, [0.66, 0.94, 0.04, 0.13, 0.82, 0.56, 0.16, 0.17, 0.84, 0.06, 0.24, 0.17, 0.82, -0.4, 0.3, 0.15, 0.78, -0.66, 0.3, 0.07]);
    add(f < 0.12 ? (f - 0.09 * (1 - (((v + 2 - 0.7 * abs(ax - 0.82) + 0.02 * sin(v * 5)) / 0.21) % 1)) + 0.05) * 0.72 : f - 0.03, 0);
    // Skull, and the spikes on it.
    melt(egg(x, v - 0.46, n - 0.1, 0.72, 0.54, 0.38), 0.1, 0);
    for (const [a, b, l, r] of HYEONMOO_SPIKES) melt(limb(ax, v, n, a, b - 0.08, 0.26, a * 1.1, b + 0.08, 0.36 + l, r, 0.025), 0.03, 0);
    add((horn - (horn < 0.1 ? 0.022 * sin((v * 0.5 + n) * 40) : 0)) * 0.85, 1);
  }
  if (n > 0) {
    // Muzzle: wide and blunt, wrinkled on top.
    melt(limb(x, v, n, 0, 0.5, 0.36, 0, 0.1, 0.56, 0.2, 0.27), 0.12, 0);
    melt(egg(x, v + 0.05, n - 0.44, 0.62, 0.29, 0.34), 0.1, 0);
    melt(egg(ax - 0.2, v - 0.04, n - 0.7, 0.17, 0.14, 0.12), 0.06, 0);
    if (dist() < 0.05 && v > 0.12 && v < 0.5 && ax < 0.26) swell(0.022 * sin((v + 0.5 * ax) * 40));
    carve(egg(ax - 0.19, v - 0.03, n - 0.82, 0.075, 0.055, 0.1), 0.03, 5);
    // Eyes under brows that run down to the nose.
    const p = (ax - 0.48) * 0.92 + (v - 0.38) * 0.39, q = (v - 0.38) * 0.92 - (ax - 0.48) * 0.39;
    carve(egg(p, q, n - 0.58, 0.25, 0.16, 0.16), 0.04, 5);
    add(egg(p, q, n - 0.43, 0.19, 0.115, 0.13), 2);
    melt(tube(ax, v, n, [0.2, 0.36, 0.6, 0.06, 0.4, 0.56, 0.58, 0.085, 0.66, 0.66, 0.42, 0.07, 0.8, 0.58, 0.3, 0.03]), 0.03, 0);
    melt(tube(ax, v, n, [0.3, 0.22, 0.52, 0.04, 0.52, 0.22, 0.48, 0.05, 0.72, 0.36, 0.36, 0.04]), 0.03, 0);
    // Mouth, lower jaw, and the teeth that stick out.
    melt(egg(x, v + 0.36, n - 0.34, 0.5, 0.16, 0.24), 0.05, 0);
    carve(tube(ax, v, n, [0, -0.27, 0.68, 0.03, 0.3, -0.25, 0.62, 0.03, 0.56, -0.12, 0.44, 0.03]), 0.03, 5);
    add(limb(x, v, n, 0.2, -0.18, 0.66, 0.18, -0.47, 0.66, 0.095, 0.03), 3);
    add(limb(ax, v, n, 0.46, -0.32, 0.48, 0.48, -0.08, 0.6, 0.075, 0.025), 3);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { nostril: '#17171a' } });

// --- Ochre + Moss: Goob (Special Colorways) ------------------------------------------------------------
// The baby dragon in one-off paint: a broad snout with two nostrils over a long smile, big shiny eyes with a white
// crescent below, the top corners drawn out to points, two soft horns and round hands at the bottom corners.

model('24396821', 'Ochre + Moss', 'Goob (Special Colorways)', 'body horn eye rim cheek belly nostril glint', { rim: 'body', cheek: 'body', belly: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.14, 1.26, 0.22, 0.14), 0);
  swell(0.12 * smooth(0.5, 0.95, ax) * smooth(0.5, 0.95, v) * smooth(-0.7, 0.05, n));
  if (n > -0.1) {
    // Forehead ridge running down into the snout, hollows beside it.
    melt(limb(x, v, n, 0, 0.7, 0.08, 0, 0.12, 0.26, 0.2, 0.3), 0.24, 0);
    melt(egg(x, v + 0.02, n - 0.14, 0.86, 0.36, 0.38), 0.14, 0);
    // Smile: the upper lip hangs over a long groove, with a soft lower lip under it.
    melt(egg(x, v + 0.42, n - 0.14, 0.62, 0.17, 0.2), 0.04, 0);
    carve(tube(ax, v, n, [0, -0.33, 0.44, 0.045, 0.34, -0.28, 0.42, 0.045, 0.66, -0.12, 0.3, 0.035]), 0.03, 6);
    if (n > 0.3 && v < 0.1) paint(ball(ax - 0.14, v + 0.05, n - 0.5, 0.062), 6);
    // Eyes in thin rims.
    add(hypot(disc(ax - 0.52, v - 0.14, 0.195), n - 0.36) - 0.032, 3);
    add(ball(ax - 0.52, v - 0.14, n - 0.34, 0.21), 2);
    if (material() === 2) paint(min(disc(x - (x > 0 ? 0.49 : -0.55), v - 0.23, 0.07), disc(x - (x > 0 ? 0.6 : -0.44), v - 0.12, 0.045)), 7);
    else if (material() === 0) paint(disc(ax - 0.78, v + 0.06, 0.085, 0.07), 4);
    // Hands, and the belly between them.
    melt(egg(ax - 0.7, v + 0.68, n - 0.26, 0.24, 0.23, 0.24), 0.04, 0);
    if (material() === 0) paint(max(disc(x, v + 0.96, 0.46, 0.22), ax - 0.5), 5);
  }
  add(limb(x, y, z, 0, 0.5, 1.22, 0, 0.56, 1.62, 0.25, 0.08), 1);
  add(limb(x, y, z, 0, 0.9, 1.0, 0, 1.0, 1.5, 0.17, 0.06), 1);
  return dist();
}, { step: 0.65, defaults: { eye: '#1b1a1f', nostril: '#4c3034', glint: '#f8f6f4' } });

// --- okeydokey studio: rekt ----------------------------------------------------------------------------
// A tall little bird in a hooded suit, cut open down the middle: on one half the suit with its round window, on the
// other the filling, the window shut behind a pane. The peel stands off the top in flaps.

// Where each flap of the peel sits, how long it is and which way it points.
const REKT_FLAPS = [[0.6, 0.36, 1.5, 0.52, -0.25], [-0.44, 0.52, 1.52, 0.4, 2.75]];

model('e7e0e729', 'okeydokey studio', 'rekt', 'body inner face pane eye beak cheek ear patch petal edge', { inner: 'body', pane: 'inner', patch: 'body', petal: 'body', edge: 'petal', cheek: 'face' }, (x, y, z) => {
  const ax = abs(x), h = clamp(z / 1.45), w = 0.99 - 0.25 * h - 0.07 * h * h, f = y + 1 - 0.86 * h;
  begin();
  const d = smax(smax(smax(smax(ax - w, y - w, 0.16), -f * 0.86, 0.16), z - 1.45, 0.2), -z, 0.04) * 0.93;
  // Where the suit is gone: the right half of the front and round the corner, less of it higher up.
  const gone = max(0.02 - x, f - 0.14 - 0.62 * (1 - h), z - 1.36);
  add(smax(d, -gone, 0.02), 0);
  add(d + 0.07, 1);
  if (y < 0.1) {
    // Stubs of arms, and the ears: one under the suit, one bare.
    melt(egg(ax - 0.56, f - (x > 0 ? 0.1 : 0.05), z - 0.28, 0.14, 0.11, 0.14), 0.12, x > 0 ? 1 : 0);
    if (x < 0) { melt(ball(x + 0.5, f - 0.1, z - 1.34, 0.17), 0.12, 0); if (material() === 0) paint(hypot(x + 0.52, (f - 0.1) * 0.8, z - 1.36) - 0.29 - 0.03 * sin(x * 14), 8); }
    else add(ball(x - 0.55, f - 0.08, z - 1.34, 0.165), 7);
    // Window.
    if (f < 0.4) {
      const q = z - 0.84, o = disc(x, q, 0.54, 0.42);
      if (x < 0.02) {
        melt(max(abs(o - 0.03) - 0.05, f - 0.1, -f - 0.02), 0.04, 0);
        carve(max(o, f - 0.2, x - 0.01), 0.02, 0);
        add(max(egg(x, f - 0.18, q, 0.53, 0.2, 0.41), x - 0.01), 2);
        add(ball(x + 0.25, f - 0.05, q - 0.04, 0.1), 4);
        if (material() === 2) paint(disc(x + 0.33, q + 0.16, 0.09, 0.055), 6);
        add(egg(x + 0.06, f + 0.0, q + 0.03, 0.065, 0.08, 0.05), 5);
      } else {
        paint(max(o, f - 0.2), 3);
        carve(max(abs(o) - 0.018, abs(f - 0.07) - 0.03), 0.015, 1);
      }
    }
  }
  if (z > 1.1) {
    // The peel, pinched to a point over the forehead, a flap falling away on either side.
    melt(limb(x, y, z, 0.02, -0.18, 1.36, 0.03, 0.12, 1.72, 0.17, 0.07), 0.16, 0);
    for (const [a, b, c, l, g] of REKT_FLAPS) {
      const u = (x - a) * cos(g) + (y - b) * sin(g), t = (y - b) * cos(g) - (x - a) * sin(g), o = hypot(u, abs(t) + l * 0.3) - l, drop = c - 0.55 * max(0, u + 0.1) ** 2 - 0.3 * t * t;
      const e = smax(o, abs(z - drop) - 0.045, 0.05) * 0.8;
      if (e < dist()) { melt(e, 0.04, 9); if (o > -0.075) paint(-1, 10); }
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#232228', beak: '#f0a878', ear: '#f4f2ee', face: '#f4f1ec' } });

// --- RADcaps: Dangler ----------------------------------------------------------------------------------
// An anglerfish as stout as its key: bead eyes in thick rings, a wrinkled brow, a row of long teeth, and a stalk that
// rises from the nose and curls round a glowing pearl.

const DANGLER_STALK = [-0.04, -0.16, 0.6, 0.13, 0.08, 0.08, 0.62, 0.075, 0.28, 0.34, 0.6, 0.065, 0.48, 0.58, 0.5, 0.065, 0.52, 0.82, 0.38, 0.065, 0.34, 0.98, 0.32, 0.06, 0.14, 0.94, 0.38, 0.045];
const DANGLER_TEETH = [[-0.6, 0.2, 0.11], [-0.32, 0.31, 0.15], [0.0, 0.22, 0.12], [0.28, 0.32, 0.15], [0.58, 0.22, 0.11]];

model('d79f7744', 'RADcaps', 'Dangler', 'body eye pearl tooth mouth ring fin', { ring: 'body', fin: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.3, 1.24, 0.34, 0.34), hypot(x * 0.9, y * 0.9, max(0, z - 0.5)) - 1.0, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.55;
  // Rough skin, lumpier on the flanks.
  if (dist() < 0.08) swell((0.09 - 0.05 * smooth(0, 0.4, n)) * (noise(x * 8, y * 8, z * 8, 4) - 0.45));
  // Fins folded back against the sides, combed.
  const f = egg(ax - 0.84, y - 0.26, z - 0.74, 0.17, 0.36, 0.34);
  add(f < 0.08 ? (f - 0.028 * sin((y * 0.5 + (z - 0.74)) * 34)) * 0.85 : f, 6);
  if (n > -0.3) {
    // Crest on the crown, and folds over the brow.
    melt(limb(x, v, n, -0.26, 0.9, 0.12, -0.2, 0.62, 0.32, 0.17, 0.15), 0.12, 0);
    if (n > 0) {
      melt(egg(x + 0.3, v - 0.46, n - 0.26, 0.42, 0.26, 0.24), 0.08, 0);
      if (v > 0.24 && v < 0.78 && x < 0.24 && dist() < 0.06) swell(0.032 * sin(v * 36 + 1.6 * sin(x * 5)) * smooth(0.24, 0.32, v) * smooth(0.24, 0.1, x) * smooth(-0.8, -0.6, x));
      // Muzzle over the mouth.
      melt(egg(x, v + 0.12, n - 0.3, 0.74, 0.26, 0.3), 0.1, 0);
      carve(max(egg(x, v + 0.62, n - 0.36, 0.7, 0.28, 0.34), v + 0.32), 0.04, 4);
      melt(limb(ax, v, n, 0, -0.98, 0.32, 0.66, -0.84, 0.24, 0.08, 0.07), 0.05, 0);
      if (v < 0) for (const [a, l, r] of DANGLER_TEETH) add(limb(x, v, n, a, -0.38, 0.5 - 0.3 * a * a, a + 0.02, -0.4 - l, 0.5 - 0.3 * a * a, r, 0.025), 3);
      melt(limb(ax, v, n, 0, -0.29, 0.58, 0.74, -0.35, 0.36, 0.115, 0.09), 0.03, 0);
      // Eyes.
      const e = hypot(ax - 0.46, v - 0.06);
      melt(hypot(e - 0.17, n - 0.42) - 0.06, 0.05, 5);
      add(egg(ax - 0.46, v - 0.06, n - 0.42, 0.17, 0.17, 0.08), 5);
      add(ball(ax - 0.46, v - 0.06, n - 0.48, 0.125), 1);
    }
    const s = tube(x, v, n, DANGLER_STALK);
    melt(s, 0.04, 0);
    add(ball(x - 0.2, v - 0.68, n - 0.5, 0.2), 2);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#17151a', tooth: '#f4efe8' } });

// --- Save Caps: Gatekeeper -----------------------------------------------------------------------------
// A plain key with a helmet in relief on top: a crest with a set stone, slanted eyes, and a beard of flat blades
// opened like a fan.

const GATEKEEPER_HELM = [0, 0.54, 0.66, 0.6, 0.66, 0.42, 0.52, 0.16, 0.66, 0.02, 0.66, -0.12, 0.24, 0.04, 0.1, 0.06, 0, -0.03];
const GATEKEEPER_BEARD = [0, 0.02, 0.1, 0.1, 0.24, 0.08, 0.68, -0.08, 0.66, -0.44, 0.24, -0.5, 0.24, -0.64, 0.1, -0.58, 0, -0.4];

model('fbb32f08', 'Save Caps', 'Gatekeeper', 'body panel rim helm eye gem beard blade', { panel: 'body', rim: 'body', gem: 'eye', blade: 'beard' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.03;
  begin();
  add(cap(x, y, z, 0.76, 0.07, 0, 1.02), 0);
  if (z > 0.75) {
    const o = rect(x, w, 0.74, 0.74, 0.12);
    raise(o + 0.02, 0.02, 1, 0.02);
    if (dist() < 0.03) paint(max(0.012 - o - 0.04, z - 1.035), 2);
    if (z > 0.95) {
      // Rails across the forehead, then the helmet, highest along the nose.
      const base = 1.04, hi = z - base;
      add(smax(max(abs(w - 0.68) - 0.03, ax - 0.64), hi - 0.05, 0.02), 3);
      const helm = poly(ax, w, GATEKEEPER_HELM);
      add(smax(helm, hi - 0.1 - 0.06 * smooth(0.3, 0, ax), 0.03), 3);
      const e = poly(ax, w, [0.09, 0.3, 0.2, 0.42, 0.56, 0.5, 0.42, 0.27, 0.26, 0.21]);
      carve(max(e, 0.035 - hi), 0.015, 4);
      if (e > 0 && e < 0.2) carve(max(line(ax, w, 0.13, 0.16, 0.54, 0.1, 0.018), 0.07 - hi), 0.03, 3);
      add(smax(max(ax - 0.05, abs(w - 0.3) - 0.26), hi - 0.19, 0.03), 3);
      // Crest: a shield that stands over the back edge, a stone set in it.
      const c = max(poly(ax, w, [0, 0.42, 0.3, 0.7, 0.27, 0.86, 0, 0.82]), -hi - 0.2);
      add(smax(c, hi - 0.17, 0.03), 3);
      if (c < 0.02) { carve(max(c + 0.075, 0.12 - hi), 0.02, 3); add(smax(abs(x) + abs(w - 0.68) - 0.13, hi - 0.17, 0.03) * 0.75, 5); }
      // Beard: blades that fall away from the chin, each tipped a little against the next.
      const b = poly(ax, w, GATEKEEPER_BEARD);
      if (b < 0.2) {
        const g = ax / max(0.05, 0.42 - w), i = g < 0.22 ? 0 : g < 0.66 ? 1 : 2, t = i ? (g - (i > 1 ? 0.66 : 0.22)) / 0.44 : g / 0.22;
        add(smax(b, hi - 0.07 - 0.07 * (i ? 1 - min(1, t) : 0.4 + 0.6 * t), 0.02) * 0.9, i > 1 ? 7 : 6);
        if (i === 0 || t < 0.12 || t > 0.9) carve(max(min(abs(ax - (0.42 - w) * 0.22), abs(ax - (0.42 - w) * 0.66), ax) - 0.013, b, 0.04 - hi), 0.012, 1);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Sinpra Caps: Broken Nose --------------------------------------------------------------------------
// A daruma that has lost its nose and wears a button in its place: brushed brows and cheeks, ball eyes, a long
// mouth turned down at the corners and a chin rolled into two curls.

const BROKENNOSE_MOUTH = [-0.62, -0.5, 0.32, 0.075, -0.42, -0.26, 0.42, 0.09, -0.1, -0.15, 0.48, 0.095, 0.24, -0.2, 0.47, 0.095, 0.5, -0.36, 0.4, 0.09, 0.62, -0.5, 0.33, 0.075];

model('77673978', 'Sinpra Caps', 'Broken Nose', 'body brow eye nose mouth beard hole', { beard: 'brow', mouth: 'brow', hole: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.24, 0.24, 0.26), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Pinched in at the waist, a dip in the crown.
  swell(-0.07 * smooth(0.3, 0, abs(v - 0.12)) * smooth(0.6, 0.95, ax) - 0.05 * smooth(0.35, 0, ax) * smooth(0.6, 1.0, v));
  if (n > -0.2) {
    // Rolled skin over the forehead.
    melt(tube(ax, v, n, [0, 0.68, 0.3, 0.14, 0.3, 0.76, 0.24, 0.13, 0.7, 0.86, 0.06, 0.14, 0.92, 0.56, 0.04, 0.12]), 0.05, 0);
    if (n > 0) {
      melt(egg(ax - 0.42, v + 0.02, n - 0.2, 0.42, 0.2, 0.2), 0.1, 0);
      add(ball(ax - 0.42, v - 0.42, n - 0.4, 0.21), 2);
      const p = (ax - 0.46) * 0.995 - (v - 0.8) * 0.1, q = (v - 0.8) * 0.995 + (ax - 0.46) * 0.1, b = egg(p, q, n - 0.32, 0.31, 0.19, 0.16);
      add(b < 0.08 ? (b - 0.024 * sin(q * 60 + 5 * noise(x * 6, v * 6, 1, 4))) * 0.8 : b, 1);
      // The button, sitting a little askew.
      const a = (x + 0.01) * 0.99 + (v - 0.12) * 0.1, c = (v - 0.12) * 0.99 - (x + 0.01) * 0.1;
      add(smax(rect(a, c, 0.33 - 0.12 * max(0, c), 0.25, 0.12), abs(n - 0.46) - 0.12, 0.05), 3);
      add(smax(rect(a, c, 0.19, 0.16, 0.08), abs(n - 0.5) - 0.11, 0.05), 3);
      carve(max(hypot(abs(a) - 0.08, abs(c) - 0.075) - 0.045, 0.54 - n), 0.015, 6);
      add(tube(x, v, n, BROKENNOSE_MOUTH), 4);
      // Chin curls either side of a cleft.
      melt(egg(ax - 0.36, v + 0.74, n - 0.2, 0.38, 0.27, 0.22), 0.05, 0);
      if (v < -0.4) {
        const s = coil((ax - 0.32), v + 0.76, n - 0.42, 0.26, 1.35, 0.055, 0.2);
        melt(s, 0.05, 0);
      }
    }
    const t = egg((ax - 0.82) * 0.95 - (v + 0.12) * 0.2, (v + 0.12) * 0.98 + (ax - 0.82) * 0.2, n - 0.24, 0.27, 0.19, 0.2);
    add(t < 0.08 ? (t - 0.024 * sin(v * 62 + 5 * noise(x * 6, v * 6, 1, 6))) * 0.8 : t, 5);
  }
  return max(dist(), -z);
}, { step: 0.55 });

// --- Slime Scholar: GARGLE 2.5 -------------------------------------------------------------------------
// The gargling mouth again, cleaned up: smooth slime sagging into a wide black pool, two ball eyes at the back.

model('432d0147', 'Slime Scholar', 'GARGLE 2.5', 'body eye mouth lip', { lip: 'body', mouth: 'eye' }, (x, y, z) => {
  const c = 0.966, s = 0.259, q = y * c + (z - 1.0) * s, n = (z - 1.0) * c - y * s, b = q + 0.06;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.1, 0, 1.5), n, 0.14), 0);
  if (dist() > 0.6) return dist() - 0.1;
  if (dist() < 0.06) swell(0.02 * sin(x * 5 + 2 * sin(y * 4)) * sin(z * 6 + y * 3));
  if (n > -0.5) {
    const m = hypot(x, b) + 0.012 * sin(atan2(b, x) * 5 + 1);
    // Slime rising to the rim, then sinking to the pool.
    melt(hypot(m - 0.74, n + 0.05) - 0.09, 0.12, 3);
    carve(max(m - 0.66, -0.1 - n), 0.06, 3);
    add(smax(m - 0.655, abs(n + 0.1) - 0.06, 0.02), 2);
    add(egg(x + 0.42, q - 0.68, n - 0.12, 0.27, 0.26, 0.25), 1);
    add(egg(x - 0.42, q - 0.68, n - 0.1, 0.235, 0.23, 0.22), 1);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Varsity Keys: Nekros ------------------------------------------------------------------------------
// A skull deep in a pointed hood, a crystal flower grown over one eye, and the ribbed coil of a shell behind
// the shoulder.

const NEKROS_HOOD = [0, 1.1, 0.26, 0.96, 0.52, 0.66, 0.72, 0.16, 0.86, -0.4, 1.0, -1.06, 0, -1.12];
const NEKROS_OPEN = [0, 0.68, 0.28, 0.58, 0.5, 0.3, 0.63, -0.2, 0.72, -0.7, 0.76, -1.5, 0, -1.5];
const NEKROS_FLOWER = [[0.46, 0.1, 0.72, 0.26, 0.24, 0], [0.26, -0.02, 0.7, 0.24, 0.19, 0.6], [0.48, -0.15, 0.64, 0.24, 0.19, -0.5], [0.7, 0.02, 0.56, 0.25, 0.2, 0.3], [0.3, 0.26, 0.62, 0.24, 0.2, 2.2], [0.6, 0.34, 0.6, 0.28, 0.22, 1.0], [0.84, 0.34, 0.44, 0.24, 0.19, 0.8], [0.6, 0.62, 0.48, 0.26, 0.2, 1.6], [0.84, 0.66, 0.38, 0.28, 0.21, 1.2]];

model('5357133b', 'Varsity Keys', 'Nekros', 'body lining trim skull socket flower shell rib', { lining: 'body', trim: 'body', shell: 'flower', rib: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const block = wedge(x, y, z, 0.92, 0.14, 1.06, 0.12, 0.14); const far = min(block - 0.26, ball(x, v - 0.2, n - 0.1, 1.02)); if (far > 0.22) return far;
  add(block, 0);
  if (n > -0.5 && v > -0.2) {
    // The shell: fluted, coiling down at the side, its other end on the far side of the peak.
    const p = x + 0.4, q = v - 0.66, e = egg(x + 0.66, v - 0.58, n - 0.04, 0.44, 0.46, 0.34);
    add(e < 0.1 ? (e - 0.045 * abs(sin(atan2(q, p) * 5.5 + 3 * hypot(p, q))) + 0.02) * 0.8 : e, 6);
    const t = tube(x, v, n, [-0.94, 0.3, 0.02, 0.2, -1.0, 0.04, 0.02, 0.15, -0.98, -0.12, 0.08, 0.06]);
    add(t < 0.08 ? (t - 0.025 * sin(v * 30 + x * 8)) * 0.8 : t, 6);
    const u = egg(x - 0.42, v - 0.88, n - 0.12, 0.24, 0.2, 0.2);
    add(u < 0.08 ? (u - 0.03 * sin(atan2(v - 0.88, x - 0.3) * 8)) * 0.8 : u, 6);
  }
  if (n > -0.1) {
    const h = poly(ax, v, NEKROS_HOOD), o = poly(ax, v, NEKROS_OPEN), top = 0.54 - 0.16 * smooth(0.3, 0.9, ax) - 0.24 * max(0, v - 0.4) - 0.2 * smooth(-0.6, -1.05, v);
    add(smax(h, n - top, 0.1) * 0.9, 0);
    if (n > 0.1) {
      // The rim folds over; a ribbon runs along the outer edge.
      melt(smax(hypot(o - 0.06, n - top + 0.02) - 0.085, -0.92 - v, 0.05), 0.05, 0);
      if (dist() < 0.06 && v > -1.0) { if (material() === 0) paint(max(-0.08 - h, top - 0.13 - n), 2); if (material() === 2) swell(0.02); }
    }
    carve(max(o, 0.1 - n), 0.04, 1);
    if (v < -0.6) {
      // Ribs under the chin.
      const r = egg(x + 0.02, v + 0.96, n - 0.14, 0.34, 0.26, 0.2);
      add(r < 0.08 ? (r - 0.035 * sin((v + 0.3 * ax) * 42)) * 0.8 : r, 7);
    }
    nekrosSkull(x + 0.05, v + 0.2, n - 0.3, 0.67);
    let d = 9;
    for (const [a, b, c, l, k, g] of NEKROS_FLOWER) { const cg = cos(g), sg = sin(g), i = x - a, j = v - b, p = i * cg + j * sg, q = j * cg - i * sg; d = min(d, max(egg(p, q, n - c, l * 1.15, k * 1.2, 0.17), abs(p) * 0.6 + abs(q) + 0.5 * (n - c) - l * 0.72, 0.55 * abs(p) - 0.8 * q + 0.4 * (n - c) - l * 0.7)); }
    add(d, 5);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { socket: '#2a2624' } });

function nekrosSkull(u, v, h, k) {
  if (hypot(u, v, h) > k * 1.6 + dist()) return;
  const a = abs(u) / k, b = v / k, c = h / k;
  let d = smin(egg(a, b - 0.24, c + 0.1, 0.86, 0.84, 0.78), box(a, b + 0.62, c - 0.06, 0.44, 0.48, 0.46, 0.18), 0.2);
  d = smin(d, egg(a - 0.52, b + 0.2, c - 0.3, 0.26, 0.16, 0.3), 0.12);
  // Brow ridge, low towards the nose.
  d = smin(d, limb(a, b, c, 0.08, 0.1, 0.72, 0.62, 0.26, 0.5, 0.1, 0.07), 0.1);
  add(d * k, 3);
  carve(egg((a - 0.36) * 0.96 + b * 0.2, b * 0.96 - (a - 0.36) * 0.2 + 0.04, c - 0.72, 0.25, 0.2, 0.4) * k, 0.02, 4);
  carve(smax(egg(a - 0.07, b + 0.32, c - 0.74, 0.09, 0.17, 0.4), 0.02 - a, 0.02) * k, 0.01, 4);
  // Teeth: a dark bite with grooves up and down from it.
  const t = b + 0.72 - 0.12 * a * a;
  carve(max(abs(t) - 0.035, a - 0.44, 0.2 - c) * k, 0.01, 4);
  carve(max(abs(abs(every(u / k, 7, 0.13)) - 0.065) - 0.014, abs(t) - 0.15, a - 0.42, 0.42 - c) * k, 0.012, 4);
}

// --- Wheat Keys: Prophecy ------------------------------------------------------------------------------
// Two severed hands reach round a sharp-edged key from opposite sides and hold a crystal ball between them.

const PROPHECY_FINGERS = [
  [-0.2, -0.64, 1.08, 0.15, 0.26, -0.72, 1.08, 0.125, 0.56, -0.64, 1.12, 0.115, 0.76, -0.44, 1.14, 0.085],
  [-0.2, -0.78, 0.95, 0.15, 0.28, -0.88, 0.89, 0.125, 0.62, -0.84, 0.88, 0.115, 0.84, -0.62, 0.89, 0.085],
  [-0.22, -0.86, 0.8, 0.14, 0.26, -0.97, 0.69, 0.12, 0.62, -0.96, 0.65, 0.11, 0.86, -0.77, 0.65, 0.08],
  [-0.26, -0.9, 0.64, 0.125, 0.2, -1.02, 0.49, 0.105, 0.54, -1.04, 0.44, 0.095, 0.78, -0.92, 0.43, 0.075],
];
const PROPHECY_THUMB = [-0.6, -0.56, 1.1, 0.13, -0.24, -0.46, 1.16, 0.1, 0.06, -0.46, 1.12, 0.075];

model('97fcd98f', 'Wheat Keys', 'Prophecy', 'body hand orb cut', { hand: 'body' }, (x, y, z) => {
  const t = clamp(z), w = 1 - 0.36 * t;
  begin();
  add(smax(smax(max(abs(x) - w, abs(y) - w) * 0.94, z - 1.0, 0.03), -z, 0.03), 0);
  // The hands are one and the same, turned half round.
  const f = y > 0 ? -1 : 1, a = x * f, b = y * f;
  let d = limb(a, b, z, -1.0, -0.62, 1.02, -0.62, -0.68, 1.0, 0.23, 0.2);
  d = smin(d, egg((a + 0.34) * 0.98 - (z - 0.94) * 0.2, (b + 0.72) * 0.86 - (z - 0.94) * 0.5, (z - 0.94) * 0.86 + (b + 0.72) * 0.5, 0.36, 0.17, 0.27), 0.14);
  if (d < 0.9) { let e = 9; for (const p of PROPHECY_FINGERS) e = min(e, tube(a, b, z, p)); d = smin(d, smin(e, tube(a, b, z, PROPHECY_THUMB), 0.02), 0.05); }
  if (d < 0.06) d -= 0.03 * (noise(x * 7, y * 7, z * 7, 3) - 0.5);
  // Cut through at the wrist.
  const c = 0.5 * (b + 0.62) - 0.86 * a - 0.95;
  add(smax(d, c, 0.03), 1);
  if (material() === 1) paint(max(-0.02 - c, hypot(b + 0.62, z - 1.02) - 0.16), 3);
  add(ball(x, y, z - 1.5, 0.48), 2);
  return dist();
}, { step: 0.6 });

// --- ZOMGKEY: Exotics ---------------------------------------------------------------------------------
// Glass-clear keys with something from the tropics just under the top: a spotted Rafflesia lying on the forest floor, and
// a durian cut open in a wicker basket.

const exoticsKey = (x, y, z) => cap(x, y, z, 0.76, 0.08, 0, 1.14);
const exoticsFlower = (x, y, z) => {
  begin();
  add(exoticsKey(x, y, z), 0);
  if (dist() > 0.3) return dist() - 0.12;
  if (z < 1.08) {
    // Through the walls: roots and moss low down, and a slip of petal near the top edge.
    const u = abs(x) > abs(y) ? y : x, k = noise(x * 4, y * 4, z * 5, 3);
    if (z < 0.62 + 0.3 * noise(u * 4, 1, abs(x) > abs(y) ? 2 : 5, 4) && z > 0.1) paint(-1, k > 0.6 && z > 0.3 ? 2 : 1);
    paint(max(abs(u - 0.04) - 0.5 + 2 * abs(z - 0.96), abs(z - 0.97 - 0.08 * u) - 0.055), 3);
    return dist();
  }
  const Y = y - 0.03, r = hypot(x, Y), t = z - 1.1;
  if (max(abs(x), abs(Y)) < 0.69) paint(-1, noise(x * 5, y * 5, 1, 9) > 0.5 ? 2 : 1);
  // Five fat petals round a cup with a thick rim.
  const s = (2 * PI) / 5, a = atan2(Y, x) - 0.84, f = a - s * round(a / s), p = r * cos(f), q = r * sin(f);
  const e = egg(p - 0.47, q, t, 0.29, 0.345, 0.12);
  add(e, 3);
  if (e < 0.02) {
    paint(p + 0.3 * abs(q) - 0.39, 5);
    if (p > 0.43 && noise(p * 9 + 40 * round(a / s), q * 19 + 3, 2, 6) > 0.7) paint(-1, 4);
  }
  if (r < 0.34) {
    add(egg(x, Y, t, 0.3, 0.3, 0.1), 7);
    add(ring(x, Y, t - 0.09, 0.195, 0.062), 6);
    add(egg(x, Y, t - 0.05, 0.105, 0.105, 0.1), 8);
  }
  return dist();
};
const EXOTICS_HUSK = [-0.42, 0.56, -0.12, 0.64, 0.2, 0.62, 0.46, 0.44, 0.58, 0.1, 0.54, -0.24, 0.64, -0.38, 0.5, -0.5, 0.2, -0.57, -0.06, -0.54, -0.32, -0.36, -0.52, -0.02, -0.56, 0.32];
const exoticsDurian = (x, y, z) => {
  begin();
  add(exoticsKey(x, y, z), 0);
  if (dist() > 0.3) return dist() - 0.12;
  if (z < 1.08) {
    // Wicker all the way down, green showing over it.
    const u = (abs(x) > abs(y) ? y : x) * 5, w = z * 7.5, i = floor(w), c = abs(sin((u + (i & 1) * 0.5) * PI));
    if (z > 0.86 + 0.05 * sin(u * 2)) paint(-1, noise(x * 11, y * 11, z * 11, 4) > 0.55 ? 8 : 2);
    else if (abs(w - i - 0.5) < 0.16 + 0.22 * c) { paint(-1, 11); if (dist() < 0.05) swell(0.025 * c); }
    else paint(-1, 1);
    paint(max(abs(abs(x) > abs(y) ? y : x) - 0.34, abs(z - 1.0) - 0.035), 9);
    return dist();
  }
  const X = x, Y = y - 0.03, t = z - 1.12, m = max(abs(X), abs(Y));
  if (m > 0.64 && m < 0.74) {
    // The rim of the basket: a plait of short loops.
    const u = (abs(X) > abs(Y) ? Y : X) * 7, k = u - floor(u) - 0.5;
    paint(-1, 1);
    add(egg(k / 7, m - 0.69, t, 0.075, 0.045, 0.05), 11);
  } else if (m <= 0.64) {
    paint(-1, 2);
    if (noise(X * 13 + 4 * Y, Y * 13 - 4 * X, 1, 8) > 0.6) paint(-1, 8);
  }
  add(slab(poly(X, Y, EXOTICS_HUSK) - 0.02, t, -0.1, 0.05, 0.06), 9);
  if (material() === 9) {
    // Two pods, flat sides facing, and a sliver of a third at the front.
    const p = (X - 0.0) * 0.54 - (Y - 0.1) * 0.84, q = (X - 0.0) * 0.84 + (Y - 0.1) * 0.54;
    const l = max(disc(p, abs(q) - 0.07, 0.5, 0.31), 0.07 - abs(q));
    if (l < 0.05) add(smax(l, t - 0.12 + 0.6 * (abs(q) - 0.2) ** 2, 0.08), 10);
    if (l > 0.03) paint(disc(X - 0.2, Y + 0.47 - 0.15 * (X - 0.2), 0.2, 0.045), 10);
  }
  return dist();
};

model('68ed4ee3', 'ZOMGKEY', 'Exotics', 'body ground leaf petal spot inner disc hole core husk pod weave', { ground: 'body', leaf: 'body', petal: 'body', spot: 'petal', inner: 'petal', disc: 'petal', hole: 'ground', core: 'disc', husk: 'body', pod: 'husk', weave: 'ground' }, exoticsFlower, { step: 0.7, shapes: {
  durian: { map: exoticsDurian, of: (name) => name === 'Durian' },
} });

// --- 26Studio Asterisk: Jeri ----------------------------------------------------------------------------
// A tall puppy block leaning back: ears on the corners, round eyes over a fat white muzzle, tongue out, a collar, and two
// paws held out at the sides with the pads turned to the front.

const JERI_EAR = [0.4, 0.74, 0.44, 0.98, 0.56, 1.2, 0.68, 1.3, 0.8, 1.2, 0.9, 0.98, 0.93, 0.7];

model('3a9d8880', '26Studio Asterisk', 'Jeri', 'body white ear inner eye nose tongue collar bean', { white: 'body', ear: 'body', inner: 'white', eye: 'white', nose: 'collar', tongue: 'ear', bean: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.1, 1.42, 0.36, 0.1), 0);
  if (n > -0.4 && v > 0.5) {
    const e = poly(ax, v, JERI_EAR);
    melt(smax(e, abs(n - 0.16) - 0.17, 0.12), 0.05, 2);
    if (n > 0.16) { carve(max(e + 0.09, 0.27 - n, 0.84 - v), 0.03, 3); }
  }
  if (n > 0) {
    // White from the collar down, up into the cheeks and over the muzzle.
    if (material() === 0) paint(max(v - 0.2, 0.2 - n), 1);
    melt(egg(ax - 0.5, v - 0.15, n - 0.33, 0.36, 0.27, 0.11), 0.07, 1);
    melt(egg(ax - 0.58, v - 0.29, n - 0.33, 0.22, 0.22, 0.1), 0.05, 1);
    paint(disc(ax - 0.62, v - 0.31, 0.1, 0.085), 8);
    add(egg(ax - 0.33, v - 0.56, n - 0.38, 0.215, 0.205, 0.13), 4);
    melt(egg(x, v - 0.2, n - 0.46, 0.38, 0.27, 0.27), 0.04, 1);
    melt(egg(ax - 0.17, v - 0.13, n - 0.5, 0.24, 0.2, 0.24), 0.07, 1);
    carve(limb(ax, v, n, 0, 0.12, 0.78, 0.24, 0.0, 0.68, 0.02), 0.03, 1);
    add(egg(x, v - 0.39, n - 0.68, 0.19, 0.13, 0.12), 5);
    add(limb(x, v, n, 0, 0.04, 0.68, 0, -0.07, 0.66, 0.11, 0.135), 6);
    raise(max(abs(v + 0.37 - 0.16 * x * x) - 0.062, ax - 0.64), 0.05, 7, 0.05);
  }
  // Arms bend forward from the edge.
  if (ax > 0.4) {
    melt(limb(ax, v, n, 0.8, -0.18, 0.1, 0.9, -0.3, 0.4, 0.2, 0.2), 0.05, 0);
    const p = ax - 0.92, q = v + 0.42;
    add(egg(p, q, n - 0.46, 0.225, 0.24, 0.19), 1);
    if (material() === 1 && n > 0.5) {
      paint(disc(p + 0.01, q + 0.11, 0.115, 0.075), 8);
      paint(min(disc(p + 0.13, q - 0.02, 0.05, 0.06), disc(p + 0.02, q - 0.1, 0.05, 0.062), disc(p - 0.115, q - 0.04, 0.05, 0.06)), 8);
    }
  }
  return dist();
}, { step: 0.65 });

// --- ACkeys: JawsCat ------------------------------------------------------------------------------------
// A shark coming straight up with its mouth wide open, and an orange cat's head stuffed into it, looking out over the teeth.

const JAWSCAT_LIP = [-1, -0.36, 0.72, -0.36, 0.82, -0.24, 0.84, 0.1, 0.78, 0.5, 0.6, 0.86, 0.38, 1.12, 0.14, 1.24, -1, 1.25];
const JAWSCAT_SIDE = [-1, -2, 1.3, -2, 1.1, -1, 0.92, -0.3, 0.84, 0.1, 0.78, 0.5, 0.6, 0.86, 0.38, 1.12, 0.14, 1.24, -1, 1.25];
const jawscatTeeth = [0.2, 0.56];
const jawscatStubs = [[0.7, 0.0], [0.7, 0.27], [0.6, 0.55], [0.16, 0.98]];

model('9cf15fa3', 'ACkeys', 'JawsCat', 'body belly gum tooth stub fur ear muzzle mouth eye', { belly: 'body', stub: 'tooth', ear: 'fur', muzzle: 'fur', mouth: 'gum' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(smax(cap(x, y, z, 0.8, 0.14, 0, 2.05), (0.3 * z - y - 1) * 0.958, 0.1), poly(ax, v, JAWSCAT_SIDE), 0.16), n - 0.8, 0.12), 0);
  if (dist() > 0.7) return dist() - 0.35;
  const lip = poly(ax, v, JAWSCAT_LIP);
  // White along the lips and down the chin, breaking up into spatters where it meets the grey.
  const e = 0.16 * (noise(x * 9, y * 9, z * 9, 4) - 0.5);
  if (dist() < 0.06) paint(min(0.42 - n + e, y + 0.76 + e), 1);
  if (ax > 0.5) {
    carve(ball(ax - 0.93, y - 0.3, z - 0.92, 0.13), 0.06, 0);
    add(ball(ax - 0.83, y - 0.3, z - 0.92, 0.1), 9);
  }
  if (n > 0) {
    const m = lip + 0.1;
    carve(smax(m, 0.35 - n, 0.1), 0.05, 2);
    add(smax(abs(m) - 0.05, abs(n - 0.76) - 0.06, 0.07), 2);
    if (m < 0.2) {
      // The cat: a round head, small ears, wide-set eyes, a pale muzzle and an open mouth under it.
      add(egg(x, v - 0.3, n - 0.58, 0.62, 0.62, 0.48), 5);
      melt(egg(ax - 0.28, v - 0.12, n - 0.64, 0.33, 0.35, 0.37), 0.12, 5);
      add(limb(ax, v, n, 0.41, 0.68, 0.74, 0.54, 0.87, 0.84, 0.21, 0.09), 6);
      add(ball(ax - 0.31, v - 0.56, n - 0.95, 0.09), 9);
      add(egg(x, v - 0.23, n - 1.02, 0.14, 0.11, 0.08), 8);
      add(egg(ax - 0.13, v - 0.37, n - 1.06, 0.175, 0.13, 0.14), 7);
      melt(egg(x, v - 0.46, n - 1.08, 0.13, 0.09, 0.11), 0.05, 7);
    }
    for (const a of jawscatTeeth) add(limb(ax, v, n, a, -0.28, 0.82, a * 0.98, -0.04, 1.0, 0.095, 0.018), 3);
    for (const [a, b] of jawscatStubs) add(limb(ax, v, n, a, b, 0.8, a * 0.9, b - (b > 0.7 ? 0.08 : 0), 0.9, 0.085, 0.05), 4);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- Aero Keys: Aero Rose -------------------------------------------------------------------------------
// A swirl of icing piped onto a low key: a round, glossy dome of thin ropes winding up to a curl in the middle.

model('3281e796', 'Aero Keys', 'Aero Rose', 'body base', { base: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.3, 0, 0.7), 1);
  const r = hypot(x, y), h = z - 0.6, d = egg(x, y, h, 1.02, 1.02, 0.84);
  if (d > 0.12 || h < -0.4) { add(max(d - 0.04, -0.22 - h), 0); return dist(); }
  // Ropes wind outwards; each one overlaps the next with a rounded edge.
  const s = atan2(r, h + 0.1) * 0.95, a = atan2(y, x), p = (4 * a + 27 * s + 0.9 * sin(3 * a + 4 * s) + 1.5 * noise(x * 2, y * 2, z * 2, 4)) / (2 * PI), f = p - floor(p);
  const rope = sqrt(max(0, 1 - (f * 1.7 - 0.7) ** 2 * (f > 0.41 ? 1 : 2.04)));
  add(smax(d - 0.095 * rope * (0.4 + 0.6 * min(1, r * 3)) + 0.03, -0.2 - h - 0.05 * sin(3 * a), 0.08), 0);
  return dist();
}, { step: 0.55 });

// --- Amano Studio: Retro Glitch ----------------------------------------------------------------------------
// The clear Glitch key again, but the falling digits have run into a beach at sunset: black palms and a black shoreline.

model('2de14227', 'Amano Studio', 'Retro Glitch', 'body rim', { rim: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.06, 0, 1.14), 0);
  const w = 1 - 0.32 * clamp(z / 1.14), a = w - abs(x), b = w - abs(y - 0.036 * z / 1.14), c = 1.14 - z;
  if (a + b + c - max(a, b, c) < 0.14) paint(-1, 1);
  return dist();
}, { step: 0.85 });

// --- Animech: Guma Boi ----------------------------------------------------------------------------------
// A little bear in a poncho: a round hood with ears, a piped rim that ends in three blocks on one side, big eyes, a curly
// white mouth and a bow at the chin. The poncho hangs open down the middle.

const GUMA_FACE = [0.74, 0.16, 0.42, 0.045, 0.73, -0.1, 0.45, 0.045, 0.6, -0.36, 0.5, 0.045, 0.38, -0.5, 0.54, 0.045, 0.1, -0.54, 0.56, 0.045];
const GUMA_RIM = [-0.94, -0.2, 0.34, 0.05, -0.93, 0.04, 0.43, 0.085, -0.77, 0.32, 0.57, 0.095, -0.48, 0.52, 0.69, 0.095, -0.16, 0.6, 0.76, 0.095, 0.08, 0.59, 0.77, 0.09];
const GUMA_RIM2 = [0.75, 0.32, 0.58, 0.085, 0.87, 0.15, 0.5, 0.095, 0.93, -0.04, 0.42, 0.085, 0.94, -0.2, 0.36, 0.05];

model('e8ea5fb5', 'Animech', 'Guma Boi', 'body skin ear pink trim clasp eye shirt', { ear: 'skin', pink: 'ear', clasp: 'trim', shirt: 'trim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 1.0, 0.34, 0.1), 0);
  // Ears: a thick ring with a pink middle.
  if (v > 0.6) {
    const r = hypot(ax - 0.68, v - 1.02);
    add(smax(r - 0.25, abs(n - 0.2) - 0.1, 0.12), 2);
    add(hypot(r - 0.18, n - 0.26) - 0.075, 2);
    add(egg(ax - 0.68, v - 1.02, n - 0.27, 0.12, 0.13, 0.07), 3);
  }
  if (n > -0.5) {
    const hem = 0.56 - 0.8 * x * x;
    add(smax(egg(x, v - 0.38, n - 0.16, 0.98, 0.78, 0.55), hem - v, 0.05), 0);
    sink(line(ax, v, 0.42, 0.86, 0.39, 0.97, 0.025), 0.07, 0, 0.02);
  }
  if (n > 0) {
    // Poncho, spreading from the chin to the corners.
    if (v < 0.2) melt(egg(x, v + 0.5, n - 0.18, 0.96, 0.62, 0.36), 0.12, 0);
    carve(max(disc(x, v + 0.02, 0.72, 0.52), 0.34 - n), 0.05, 0);
    add(egg(x, v + 0.02, n - 0.22, 0.72, 0.56, 0.38), 1);
    if (v < -0.5) {
      const g = max(abs(x + 0.02) - 0.02 - 0.26 * (-0.55 - v), v + 0.55);
      sink(g, 0.09, 7, 0.02);
      sink(min(line(x, v, -0.52, -0.76, -0.4, -0.6, 0.024), line(x, v, -0.4, -0.6, -0.27, -0.78, 0.024), line(x, v, -0.44, -0.72, -0.34, -0.72, 0.02)), 0.05, 0, 0.02);
    }
    add(tube(ax, v, n, GUMA_FACE), 4);
    add(egg(ax - 0.38, v - 0.03, n - 0.53, 0.16, 0.2, 0.09), 6);
    add(egg(x, v + 0.11, n - 0.62, 0.085, 0.07, 0.07), 3);
    add(tube(ax, v, n, [0, -0.19, 0.61, 0.03, 0.05, -0.26, 0.61, 0.034, 0.12, -0.28, 0.6, 0.036, 0.21, -0.21, 0.58, 0.032]), 4);
    // The bow, and the rim of the hood.
    add(box(x, v + 0.58, n - 0.58, 0.12, 0.1, 0.09, 0.05), 5);
    add(box(ax - 0.2, v + 0.56, n - 0.55, 0.075, 0.095, 0.07, 0.04), 5);
    add(min(tube(x, v, n, GUMA_RIM), tube(x, v, n, GUMA_RIM2)), 4);
    const p = (x - 0.24) * 0.95 - (v - 0.56) * 0.31, q = (v - 0.56) * 0.95 + (x - 0.24) * 0.31;
    add(box(p, q, n - 0.75, 0.095, 0.1, 0.1, 0.03), 4);
    add(box(p - 0.225, q - 0.015, n - 0.7, 0.095, 0.105, 0.1, 0.03), 3);
    add(box(p - 0.41, q - 0.02, n - 0.63, 0.065, 0.1, 0.1, 0.03), 5);
  }
  return dist();
}, { step: 0.65 });

// --- Azi Keycaps: Barkey Puto -------------------------------------------------------------------------------
// The Barkey hood of bark with a duck inside: a smooth broad face, beady eyes far apart and a long flat bill.

const barkeyputoRune = (x, v) => Math.min(line(x, v, -0.12, 0.24, 0.27, 0, 0.034), line(x, v, 0.27, 0, -0.03, -0.2, 0.034), line(x, v, -0.03, -0.2, -0.27, 0.04, 0.034),
  line(x, v, -0.27, 0.04, -0.12, 0.12, 0.034), line(x, v, -0.12, 0.12, 0.02, 0.0, 0.034), line(x, v, 0.02, 0.0, -0.07, -0.05, 0.03));

model('ea40d666', 'Azi Keycaps', 'Barkey Puto', 'body clip face bill eye rune', { clip: 'body', bill: 'face', rune: 'clip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.1, 1.12, 0.22, 0.16), 0);
  const bark = noise(x * 10, v * 2.6, n * 10, 5) - 0.5;
  if (dist() < 0.06) swell(0.07 * bark);
  if (n > -0.2) {
    const o = smax((ax - 0.76 - 0.2 * (0.6 - v)) * 0.96, max(v - 0.9, -0.34 - v), 0.12);
    if (n > 0) carve(max(o, 0.08 - n), 0.05, 2);
    // One smooth egg of a face, a little fuller at the cheeks.
    add(egg(x, v - 0.34, n - 0.08, 0.78, 0.56, 0.46), 2);
    melt(egg(x, v - 0.06, n - 0.14, 0.72, 0.4, 0.36), 0.14, 2);
    if (n > 0.16) {
      add(egg(ax - 0.4, v - 0.46, n - 0.42, 0.095, 0.1, 0.09), 4);
      add(egg(x, v - 0.2, n - 0.52, 0.47, 0.135, 0.15), 3);
    }
    if (n > 0) {
      const hem = 0.82 - 0.26 * x * x + 0.08 * noise(x * 8, 2, 1, 3);
      add(smax(max(hem - v, v - 1.04, ax - 0.8), n - 0.38 + 0.26 * x * x + 0.2 * max(0, v - 0.84) - 0.12 * bark, 0.06) * 0.85, 0);
      add(box(ax - 0.42, v - 0.93, n - 0.36, 0.09, 0.11, 0.1, 0.03), 1);
      // Collar with a peak in front of each cheek, the rune on it.
      const edge = v + 0.2 - 0.5 * max(0, 1 - abs(ax - 0.66) / 0.24) ** 1.4 + 0.5 * max(0, ax - 0.76) - 0.09 * noise(x * 10, 1, 1, 7);
      add(smax(max(edge, ax - 0.95, -0.95 - v), n - 0.44 + 0.14 * x * x - 0.26 * min(0, v + 0.34) - 0.13 * bark, 0.07) * 0.8, 0);
      const r = barkeyputoRune(x - 0.02, v + 0.6);
      if (r < 0.02 && dist() < 0.05) paint(r, 5);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Bad Magic Trick: Beasthood -----------------------------------------------------------------------------
// A shaggy beast with a stained hide pulled down over its eyes, horns poking out beside it, snarling from under the hem.

const BEASTHOOD_HIDE = [-0.88, 0.2, -0.62, 0.2, -0.42, 0.32, -0.24, 0.38, 0, 0.3, 0.2, 0.16, 0.42, 0.02, 0.56, 0.12, 0.7, 0.08, 0.86, 0.24, 0.84, 0.82, 0.74, 1.08, 0.44, 1.02, 0.1, 1.07, -0.3, 1.0, -0.62, 1.1, -0.84, 0.9];

model('cadf31a3', 'Bad Magic Trick', 'Beasthood', 'body hide horn nose lip mouth tooth', { horn: 'lip', nose: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.14, 1.06, 0.3, 0.16), 0);
  if (n > 0) melt(egg(x, v + 0.12, n - 0.26, 0.74, 0.52, 0.34), 0.16, 0);
  if (dist() < 0.12) {
    // Short tufts of fur fall away from the mouth.
    const a = atan2(x, v - 0.4), r = hypot(x, v - 0.4);
    swell(0.1 * (noise(a * 17 + 2.5 * noise(x * 3, v * 3, z * 3, 5), r * 6, n * 6, 3) - 0.5));
  }
  if (v > 0.5) add(tube(ax, v, n, [0.76, 0.68, 0.14, 0.16, 0.94, 0.8, 0.22, 0.125, 0.99, 0.96, 0.3, 0.08, 0.91, 1.17, 0.4, 0.02]), 2);
  if (n > 0) {
    // Mouth: flat above, hanging open below, dark lips drawn back to the corners.
    const w = ax / 0.68, up = v + 0.07 + 0.1 * w * w, lo = -v - 0.48 + 0.33 * w * w, m = max(smax(up, lo, 0.05) * 0.8, ax - 0.74);
    const top = 0.66 - 0.36 * x * x;
    if (m < 0.2) {
      melt(smax(m - 0.085, n - top, 0.1), 0.04, 4);
      carve(max(m, 0.36 - 0.2 * x * x - n), 0.02, 5);
      const j = 0.025 * sin(x * 31), up2 = every(x + 0.02, 11, 0.105), lo2 = every(x - 0.03, 9, 0.105);
      if (ax < 0.6) add(limb(up2, v, n, 0, -0.08 - 0.2 * x * x, top - 0.06, 0, -0.17 + j - 0.18 * x * x, top - 0.01, 0.062, 0.022), 6);
      if (ax < 0.52) add(limb(lo2, v, n, 0, -0.47 + 0.66 * x * x, top - 0.08, 0, -0.375 + j + 0.52 * x * x, top - 0.02, 0.06, 0.022), 6);
    }
    melt(egg(x, v - 0.1, n - 0.56, 0.24, 0.14, 0.2), 0.08, 4);
    melt(egg(x, v - 0.15, n - 0.7, 0.19, 0.16, 0.14), 0.05, 4);
    add(egg(x, v - 0.17, n - 0.76, 0.14, 0.11, 0.11), 3);
    // The hide lies over the brow in loose pleats, its hem torn.
    if (v > -0.1) {
      const fold = 0.05 * sin(x * 15 + 1.2 * sin(v * 5)) * smooth(0.3, 0.9, v) + 0.06 * (noise(x * 5, v * 5, 1, 8) - 0.5);
      const over = 0.38 + 0.24 * (1 - x * x) - 0.55 * max(0, v - 0.5) ** 1.5 - 0.3 * max(0, ax - 0.7) + fold;
      add(smax(poly(x, v, BEASTHOOD_HIDE) - 0.05 * (noise(x * 9, v * 9, 2, 6) - 0.4), abs(n - over + 0.03) - 0.075, 0.04) * 0.85, 1);
    }
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#17151a' } });

// --- Bailong: Gula ------------------------------------------------------------------------------------------
// A square little head wearing a guava cake: jam running down over a green layer, a piped band, one eye crossed out, and
// two small hands up at the chin.

// Each drip: where it hangs, how far down it runs, how wide at the top and at the tip.
const gulaDrips = [[-0.96, 0.42, 0.1, 0.07], [-0.8, 0.52, 0.1, 0.075], [-0.05, 0.06, 0.19, 0.085], [0.26, 0.62, 0.1, 0.1], [0.72, 0.42, 0.1, 0.06], [0.97, 0.56, 0.1, 0.07]];

model('f8941550', 'Bailong', 'Gula', 'body hair hat hole jam horn band eye iris lime', { hair: 'jam', iris: 'jam', band: 'horn', hole: 'hat', lime: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.18, 1.5, 0.38, 0.16), v - 1.04, 0.2), 0);
  if (n < 0.24) paint(-1, 1);
  if (v > 0.0) {
    // The cake stands a little proud of the head all round, the band runs round its foot.
    const b = dist();
    add(smax(b - 0.05, 0.24 - v, 0.08), 2);
    if (v < 0.45 && b < 0.4) { const u = x * 4.2, k = u - floor(u) - 0.5; add(smax(smax(b - 0.115 + 0.12 * k * k, abs(v - 0.2) - 0.085, 0.08), 0.02 - n - 0.4, 0.05), 6); }
    if (n > 0) sink(min(disc(x + 0.62, v - 0.43, 0.075), disc(x - 0.22, v - 0.42, 0.07), disc(x - 0.56, v - 0.4, 0.055)), 0.08, 3);
  }
  if (v > -0.2) {
    let j = 0.82 + 0.03 * sin(x * 9) - v;
    for (const [a, b, r, s] of gulaDrips) j = smin(j, limb(x, v, 0, a, 0.86, 0, a, b, 0, r, s), 0.07);
    const b = dist();
    if (n > -0.1 || v > 0.7) add(smax(j, b - 0.07, 0.1), 4);
    if (n > 0) {
      add(limb(ax, v, n, 0.5, 0.58, 0.46, 0.53, 0.82, 0.58, 0.115, 0.05), 5);
      add(min(ball(x - 0.84, v - 0.94, n - 0.4, 0.11), ball(x - 0.95, v - 0.8, n - 0.36, 0.105), ball(x - 0.92, v - 0.63, n - 0.38, 0.1)), 9);
    }
  }
  if (n > 0 && v < 0.2) {
    if (material() === 0) paint(0.86 - ax, 1);
    add(egg(ax - 0.96, v + 0.18, n - 0.18, 0.1, 0.17, 0.13), 0);
    melt(egg(x, v + 0.42, n - 0.3, 0.84, 0.5, 0.18), 0.08, 0);
    // Eyes: white below, the colored disc sitting high in them.
    carve(egg(ax - 0.44, v + 0.13, n - 0.52, 0.26, 0.26, 0.09), 0.04, 0);
    add(egg(ax - 0.44, v + 0.15, n - 0.4, 0.235, 0.235, 0.11), 7);
    add(egg(ax - 0.44, v + 0.1, n - 0.43, 0.205, 0.195, 0.12), 8);
    if (x < 0 && material() === 8) paint(min(line(ax, v, 0.35, -0.02, 0.53, -0.2, 0.036), line(ax, v, 0.53, -0.02, 0.35, -0.2, 0.036)), 9);
    add(egg(x + 0.0, v + 0.24, n - 0.5, 0.1, 0.075, 0.05), 5);
    paint(max(disc(ax - 0.72, v + 0.45, 0.1, 0.11), 0.2 - n), 1);
    if (v < -0.3) {
      // Sleeves come in from the corners; one hand points across, the other up.
      add(limb(x, v, n, -0.78, -0.72, 0.3, -0.46, -0.84, 0.36, 0.17, 0.18), 9);
      add(limb(x, v, n, 0.82, -0.72, 0.3, 0.6, -0.84, 0.36, 0.17, 0.18), 9);
      add(egg(x + 0.26, v + 0.66, n - 0.54, 0.17, 0.14, 0.13), 0);
      melt(limb(x, v, n, -0.2, -0.6, 0.58, -0.0, -0.5, 0.58, 0.07, 0.05), 0.04, 0);
      add(egg(x - 0.56, v + 0.66, n - 0.54, 0.16, 0.15, 0.13), 0);
      melt(limb(x, v, n, 0.53, -0.57, 0.58, 0.49, -0.38, 0.58, 0.07, 0.05), 0.04, 0);
      paint(v + 0.92, 1);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1efec' } });

// --- Bowbie: Other ------------------------------------------------------------------------------------------
// A children's meal box as a key: steep front with a raised grin, a sloping lid with two round eyes pressed into it, and
// the handle standing up behind as a pair of arches.

model('7102993e', 'Bowbie', 'Other', 'body handle smile eye', { smile: 'handle', eye: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Front wall up to a crease, then the lid leaning back to a short ridge.
  const front = (-y - 1 + 0.55 * z) * 0.876, lid = (z - 0.92) * 0.86 - (y + 0.494) * 0.51, side = (ax - 1 + 0.3 * z) * 0.957, back = (y - 1 + 0.42 * z) * 0.92;
  add(smax(smax(smax(front, lid, 0.04), smax(side, back, 0.08), 0.06), max(z - 1.4, -z), 0.05), 0);
  if (dist() < 0.4) {
    if (z > 0.9) {
      // p runs up the lid; each eye is a shallow round pit with a button in it.
      const p = (y + 0.494) * 0.86 + (z - 0.92) * 0.51 - 0.47, r = hypot(ax - 0.3, p);
      sink(r - 0.2, 0.05, 3, 0.03);
      raise(r - 0.13, 0.035, 0, 0.04);
    }
    if (z < 0.92 && y < -0.3) {
      // The grin runs up the front, w measured along the wall.
      const w = z * 1.14, g = max(abs(w - 0.3 - 0.95 * x * x) * 0.72 - 0.052, ax - 0.55);
      raise(min(g, line(ax, w, 0.49, 0.66, 0.62, 0.56, 0.055)), 0.08, 2, 0.04);
    }
  }
  if (z > 1.1) {
    const t = y - 0.36 - 0.24 * (z - 1.36), b = ax - 0.29;
    add(smax(abs(hypot(b / 0.25, max(z - 1.34, 0) / 0.68) - 1) * 0.22 - 0.042, abs(t) - 0.075, 0.04) * 0.75, 1);
  }
  return dist();
}, { step: 0.6 });
