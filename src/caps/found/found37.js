// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, clamp, smax, smin, smooth, ball, egg, box, limb, slab, cap, scales, tube } from '../../render/sdf.js';
import { raise, sink } from '../models/models14.js';
import { every } from '../parts.js';
import { path, soft, spun, word, disc, line, poly, rect } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sign, PI } = Math;

// --- LOBU CAP: Breakfast toast --------------------------------------------
// The whole key is a thick slice of toast: wide at the back with a nick at either side, a brown crust all the way down and white bread on top.
// One has a fried egg on it, one a round slice of ham, one a square of glossy jam.

const SLICE = [0.86, -0.92, 0.93, -0.45, 0.915, 0, 0.83, 0.34, 0.935, 0.46, 0.94, 0.64, 0.84, 0.82, 0.62, 0.92, 0, 0.955], SLICED = [...SLICE, ...[7, 6, 5, 4, 3, 2, 1, 0].flatMap((i) => [-SLICE[2 * i], SLICE[2 * i + 1]])];
const toast = (top) => (x, y, z) => {
  begin();
  const t = clamp(z / 1.12), s = 1 - 0.2 * t, v = y - 0.03 * t, far = max(abs(x), abs(v)) - 1.02;
  if (far > 0.3 || z > 1.6) return max(far, z - 1.3) * 0.95 + 0.02;
  const side = (poly(x / s, v / s, SLICED) - 0.05) * s;
  add(smax(smax(side * 0.96, z - 1.12, 0.09), -z, 0.04), 0);
  if (z > 0.95) { carve(max(side + 0.085, 1.09 - z), 0.03, 1); top(x, v, z); }
  return dist();
};
found('lobu-cap-breakfast-toast', 'body bread topping yolk', { yolk: 'topping' }, toast((x, v, z) => {
  const w = smin(disc(x, v - 0.06, 0.37, 0.35), min(hypot(x - 0.38, v + 0.06) - 0.18, hypot(x + 0.1, v + 0.3) - 0.17, hypot(x - 0.22, v - 0.3) - 0.17, hypot(x + 0.2, v - 0.28) - 0.18, hypot(x + 0.3, v - 0.02) - 0.18), 0.2);
  add(slab(w, z, 1, 1.15, 0.07), 2);
  add(egg(x + 0.02, v - 0.08, z - 1.12, 0.27, 0.26, 0.09), 3);
}), {
  list: [
    ['Egg toast', { body: '#f3c79a', bread: '#fbf1dc', topping: '#fbfaf6', yolk: '#fbd92f' }],
    ['Ham toast', { body: '#f3c79a', bread: '#fbf1dc', topping: '#f7b695' }],
    ['Jam toast', { body: '#f3c79a', bread: '#fbf1dc', topping: { c: '#f2465a', clear: 0.25 }, yolk: '#f79aa8' }],
  ],
  shapes: {
    ham: { map: toast((x, v, z) => { add(slab(hypot(x, v - 0.07) - 0.5, z, 1, 1.18, 0.04), 2); }), of: (n) => n === 'Ham toast' },
    jam: { map: toast((x, v, z) => {
      const w = 0.025 * sin(17 * x + 2) * cos(15 * v), q = rect(x, v - 0.03, 0.38, 0.38, 0.04) + w;
      add(slab(q - 0.05, z, 1, 1.105, 0.03), 3);
      add(slab(q, z, 1, 1.15, 0.07), 2);
    }), of: (n) => n === 'Jam toast' },
  },
});

// --- Lobo: Capybara - Chilling --------------------------------------------
// A fat capybara dozing on a toilet, arms in its lap and feet over the front edge. Behind it the open lid and the tank.
found('lobo-capybara-chilling', 'body fur brown black', { black: 'brown' }, (x, y, z) => {
  begin();
  const ax = abs(x);
  add(box(x, y, z - 0.16, 1, 1, 0.16, 0.07), 0);
  melt(box(x, y, z - 0.31, 0.97, 0.97, 0.05, 0.05), 0.03, 0);
  add(box(x, y - 0.82, z - 0.8, 0.74, 0.09, 0.55, 0.08), 0);
  add(box(x, y - 0.99, z - 0.45, 0.8, 0.11, 0.42, 0.06), 0);
  add(box(x, y - 0.99, z - 0.9, 0.84, 0.13, 0.07, 0.05), 0);
  if (y < 0.85) {
    melt(limb(x, y, z, 0, 0.0, 0.35, 0, -0.06, 1.26, 0.8, 0.67), 0.05, 1);
    melt(limb(x, y, z, 0, -0.1, 1.24, 0, -0.52, 1.22, 0.55, 0.43), 0.25, 1);
    melt(egg(x, y + 0.35, z - 0.32, 0.78, 0.6, 0.2), 0.1, 1);
    melt(limb(ax, y, z, 0.55, -0.4, 0.42, 0.68, -0.86, 0.45, 0.3, 0.24), 0.08, 1);
    paint(max(-y - 2, hypot(ax - 0.7, z - 0.46) - 0.25, y + 0.98), 2);
    melt(limb(ax, y, z, 0.62, -0.5, 0.84, 0.27, -0.84, 0.6, 0.17, 0.14), 0.12, 1);
    paint(ball(ax - 0.21, y + 0.92, z - 0.57, 0.16), 2);
    if (z > 1.4) add(egg(ax - 0.47, y, z - 1.78, 0.13, 0.08, 0.17), 2);
    if (y > -0.2) return dist();
    add(egg(x, y + 0.88, z - 1.24, 0.35, 0.16, 0.32), 2);
    if (y < -0.85) { const v = z - 1.22; paint(min(line(ax, v, 0, 0, 0.12, 0.15, 0.04), line(ax, v, 0, 0, 0, -0.22, 0.04)), 3); }
    add(limb(ax, y, z, 0.47, -0.62, 1.5, 0.58, -0.53, 1.47, 0.045), 3);
  }
  return dist();
}, { list: [['Cream', { body: '#e9e8f2', fur: '#f2e2c6', brown: '#6e483d', black: '#1c191c' }]] });

// --- Lobo: Cell - Ghost ---------------------------------------------------
// Pale slime runs down over a plain key and wears a skull for a mask: two round goggles with a cross in each, a jaw with teeth.
// A cone stands out at either back corner, and a filter can with a sieve at either front corner.
found('lobo-cell-ghost', 'body slime skull cross sieve', { skull: 'body', cross: 'skull', sieve: 'slime' }, (x, y, z) => {
  begin();
  const ax = abs(x), b = cap(x, y, z, 0.8, 0.16, 0, 0.98);
  add(b, 0);
  if (b > 0.75) return b - 0.55;
  // The slime: a dome whose edge hangs down in drops.
  const e = ax > abs(y) ? y : x + 4, low = 0.4 + 0.3 * (0.5 - 0.5 * sin(e * 11.5 + (x > 0 ? 1 : 0))) ** 2 - 0.07 * sin(e * 5.3 + 1);
  if (b < 0.5) melt(smax(smin(b - 0.09, egg(x, y - 0.03, z - 0.82, 0.86, 0.86, 0.42), 0.12), low - z, 0.12), 0.02, 1);
  if (z > 0.75) {
    const face = smin(disc(x, y - 0.09, 0.9, 0.48), rect(x, y + 0.36, 0.42, 0.22, 0.05), 0.08);
    raise(max(face, -max(abs(ax - 0.15) - 0.028, y + 0.47)), 0.045, 2);
    // Goggles, turned a little outwards.
    const u = (ax - 0.5) * 0.944 - (z - 1.18) * 0.33, n = (ax - 0.5) * 0.33 + (z - 1.18) * 0.944, v = y - 0.05, r = hypot(u, v);
    add(smax(r - 0.335, abs(n - 0.02) - 0.1, 0.06), 1);
    carve(max(r - 0.25, 0.035 - n), 0.02, 4);
    add(max(min(rect(u, v, 0.075, 0.24), rect(u, v, 0.24, 0.075)), abs(n - 0.02) - 0.075), 3);
  }
  if (y > 0.2) {
    const t = limb(ax, y, z, 0.68, 0.64, 0.95, 0.86, 0.82, 1.34, 0.31, 0.1);
    add(t, 1);
    const k = (ax - 0.68) * 0.33 + (y - 0.64) * 0.34 + (z - 0.92) * 0.87;
    add(smax(t - 0.045, abs(k - 0.12) - 0.08, 0.04), 2);
  }
  if (y < -0.2) {
    const h = ((ax - 0.62) - (y + 0.62)) * 0.707, s = ((ax - 0.62) + (y + 0.62)) * 0.707, q = h * 0.9 + (z - 0.62) * 0.43, w = (z - 0.62) * 0.9 - h * 0.43, r = hypot(s, w);
    add(smax(r - 0.27, abs(q - 0.12) - 0.3, 0.03), 1);
    add(smax(r - 0.31, abs(q - 0.38) - 0.06, 0.03), 3);
    carve(max(r - 0.23, 0.36 - q), 0.02, 4);
  }
  return dist();
}, { list: [['Ghost', { body: '#eceae4', slime: '#c3c0cc', skull: '#f3f1e8', cross: '#f6f5fa', sieve: '#a19fac' }]] });

// --- LNV Keycaps: Reindeer ------------------------------------------------
// A shaggy brown reindeer looking up: a broad pink muzzle with a red nose and a small smile, eyes on two bumps right above it,
// drooping ears, short antlers of two fat knobs each, and a scarf wound round it and knotted in front (at the right on one, at the left on the other).
const reindeer = (tie) => (x, y, z) => {
  begin();
  const ax = abs(x), b = cap(x, y, z, 0.8, 0.16, 0, 1);
  if (b > 0.95) return b - 0.75;
  const hair = 0.009 * sin((ax > abs(y) ? y : x) * 34 + 3 * sin(z * 6 + y * 4));
  add(b + hair, 0);
  melt(egg(x, y - 0.2, z - 0.96, 0.84, 0.76, 0.44) + hair, 0.1, 0);
  // The scarf, a wide roll with folds, and its two ends.
  const s = z - 0.7 - 0.12 * y, f = 0.02 * sin(s * 22 + 2 * x), X = x * tie;
  const wrap = smax(b - 0.13 + f, abs(s) - 0.23, 0.16);
  let cloth = wrap;
  if (y < -0.5) cloth = smin(wrap, min(limb(X, y, z, 0.3, -1.02, 0.62, 0.42, -1.04, 0.62, 0.17), box(X - 0.16 - 0.5 * (0.6 - z), y + 1.02, z - 0.32, 0.16, 0.09, 0.3, 0.07), box(X - 0.5 + 0.1 * (0.6 - z), y + 1.02, z - 0.38, 0.13, 0.08, 0.24, 0.06)), 0.05);
  add(cloth, 1);
  if (cloth < 0.03) { const a = (abs(y) > ax ? x : y) + 4, q = (z - max(ax, abs(y))) / 0.2 + 9, h = floor(q), p = a / 0.24 + (h & 1) * 0.5; paint(max(hypot((p - floor(p) - 0.5) * 0.24, (q - h - 0.5) * 0.16) - 0.048, -0.03 - cloth), 2); }
  if (z < 0.6) return dist();
  // Ears hang out over the scarf, with a dark hollow each.
  if (y > -0.4) {
    melt(limb(ax, y, z, 0.58, 0.36, 1.24, 0.94, 0.14, 1.06, 0.13, 0.15) + hair, 0.06, 0);
    carve(egg(ax - 0.86, y - 0.06, z - 1.16, 0.14, 0.1, 0.07), 0.04, 5);
    melt(limb(ax, y, z, 0.52, 0.62, 1.15, 0.81, 0.76, 1.36, 0.15, 0.185), 0.03, 7);
    melt(limb(ax, y, z, 0.42, 0.62, 1.2, 0.38, 0.8, 1.38, 0.13, 0.14), 0.03, 7);
  }
  melt(egg(ax - 0.31, y - 0.26, z - 1.24, 0.31, 0.32, 0.31), 0.08, 0);
  add(egg(ax - 0.31, y - 0.15, z - 1.38, 0.2, 0.17, 0.16), 6);
  paint(hypot(ax - 0.3, y - 0.04, z - 1.52) - 0.085, 5);
  melt(egg(x, y + 0.42, z - 0.96, 0.78, 0.55, 0.5), 0.03, 3);
  if (y < 0) {
    const r = hypot(x, (y + 0.42) * 1.2);
    sink(max(abs(r - 0.42) - 0.018, y + 0.62), 0.03, 5);
    sink(max(ax - 0.014, abs(y + 0.7) - 0.07), 0.03, 5);
    add(egg(x, y + 0.34, z - 1.42, 0.35, 0.27, 0.16), 4);
    paint(egg(ax - 0.17, y + 0.48, z - 1.46, 0.11, 0.1, 0.1), 5);
  }
  return dist();
};
found('lnv-reindeer', 'body scarf dot muzzle nose dark eye antler', { dot: 'scarf' }, reindeer(1), {
  list: [
    ['Red scarf', { body: '#a04c24', scarf: '#d8281f', muzzle: '#e2a28e', nose: '#b01c1c', dark: '#231512', eye: '#f6f0ea', antler: '#f2d3ca' }, 'Clay, fired and painted by hand'],
    ['Green scarf with dots', { body: '#a04c24', scarf: '#1f4434', dot: '#f2efe9', muzzle: '#e2a28e', nose: '#b01c1c', dark: '#231512', eye: '#f6f0ea', antler: '#f2d3ca' }, 'Clay, fired and painted by hand'],
  ],
  shapes: { left: { map: reindeer(-1), of: (n) => n.startsWith('Green') } },
});

// --- LiuLiu: Liu in China -------------------------------------------------
// Liu lies looking up from under a red baseball cap whose peak stands over the face: a short black fringe, amber eyes, two frosted
// round glasses and a yellow glass ball on the nose. Red jacket with a white collar and gold frogs, gold headphones, white clouds.
found('liuliu-liu-in-china', 'body skin hair gold white iris lens bubble plaster', { bubble: 'gold', plaster: 'gold' }, (x, y, z) => {
  begin();
  const far = box(x, y + 0.02, z - 0.82, 1.1, 1.06, 0.84), ax = abs(x);
  if (far > 0.12) return far;
  const b = cap(x, y, z, 0.86, 0.14, 0, 0.74);
  add(b, y < -0.35 && ax < 0.66 + 0.1 * z ? 0 : 2);
  // The jacket: its slit, two frogs, a cloud to either side.
  if (y < -0.7 && z < 0.75 && b < 0.2) {
    sink(max(ax - 0.015, 0.05 - z), 0.02, 2);
    const v = abs(z - 0.33) - 0.13, f = min(line(ax, v, 0, 0, 0.12, 0, 0.035), hypot(ax - 0.13, abs(v) - 0.05) - 0.045, hypot(ax - 0.2, v) - 0.045);
    raise(f, 0.05, 3);
    raise(min(hypot(x + 0.42, z - 0.5) - 0.06, hypot(x + 0.34, z - 0.47) - 0.05, hypot(x + 0.49, z - 0.46) - 0.045, hypot(x - 0.42, z - 0.3) - 0.06, hypot(x - 0.34, z - 0.29) - 0.045, hypot(x - 0.49, z - 0.27) - 0.045), 0.04, 4);
  }
  // The head, with the fringe, brows and eyes on it.
  if (y < 0.5) {
    melt(egg(x, y - 0.02, z - 0.7, 0.83, 0.88, 0.58), 0.04, 1);
    if (z > 0.72 && y < 0.45 && dist() < 0.05) {
      const eu = ax - 0.4, ev = y + 0.36 + 0.15 * eu;
      paint(max(-(y - 0.03) - 0.13 * smooth(0.05, 0.6, ax), 0.05 - ax), 2);
      paint(max(abs(y - 0.06) - 0.16 + 3 * ax, ax - 0.05), 2);
      paint(max(abs(ev - 0.235 + 0.9 * eu * eu) - 0.022, abs(eu) - 0.2), 2);
      const ball2 = disc(eu, ev, 0.235, 0.155);
      paint(ball2, 4);
      paint(max(disc(eu + 0.03, ev, 0.125, 0.16), ball2 - 0.01), 2);
      paint(max(disc(eu + 0.03, ev + 0.005, 0.098, 0.13), ball2), 5);
      paint(disc(eu + 0.03, ev, 0.035, 0.055), 2);
      paint(max(abs(ball2) - 0.032, 0.03 - ev - 0.25 * max(0, eu)), 2);
      paint(line(eu, ev, 0.17, 0.07, 0.3, -0.02, 0.028), 2);
      paint(hypot(eu + 0.075, ev - 0.05) - 0.032, 4);
      raise(rect(x - 0.32, y + 0.76, 0.11, 0.1, 0.03), 0.03, 8);
    }
    // The collar, and the hair falling over the cheeks and shoulders.
    add(hypot(smax(b, z - 0.9, 0.05) + 0.03, z - 0.66 - 0.22 * ax * ax) - 0.075, y < -0.3 ? 4 : 2);
    melt(limb(ax, y, z, 0.76, 0.1, 0.92, 0.72, -0.72, 0.72, 0.15, 0.13), 0.04, 2);
    melt(limb(ax, y, z, 0.86, 0.0, 0.62, 0.78, -0.82, 0.44, 0.17, 0.15), 0.04, 2);
  }
  // Glasses and ball.
  if (y < 0 && z > 0.6) {
    const n = -(y + 0.68) * 0.57 + (z - 1.1) * 0.82, v = (y + 0.68) * 0.82 + (z - 1.1) * 0.57;
    add(smax(hypot(ax - 0.46, v + 0.06) - 0.235, abs(n + 0.02) - 0.035, 0.03), 6);
    add(ball(x, y + 0.75, z - 1.09, 0.255), 7);
  }
  // Headphones and their cord.
  if (ax > 0.6 && y > -0.5) {
    const r = hypot(y - 0.12, z - 0.6);
    add(smax(r - 0.36, abs(ax - 0.93) - 0.11, 0.08), 2);
    add(smax(r - 0.25, abs(ax - 1.0) - 0.08, 0.04), 3);
    add(limb(ax, y, z, 1.0, 0.3, 0.75, 0.88, 0.62, 0.86, 0.06), 3);
  }
  if (y < -0.1 && z < 0.8 && ax > 0.4) add(tube(ax, y, z, [1.0, -0.28, 0.5, 0.05, 0.9, -0.86, 0.5, 0.05, 0.68, -1.0, 0.36, 0.045, 0.62, -1.02, 0.05, 0.045]), 3);
  // The cap: crown at the back, the peak a curved plate that stands up and forward.
  if (y > -0.7) {
    const crown = smax(smin(cap(x, y, z, 0.9, 0.16, 0, 0.8) - 0.01, egg(x, y - 0.3, z - 0.66, 0.92, 0.78, 0.62), 0.1), 0.2 - y + 0.25 * max(0, 0.9 - z), 0.04);
    add(crown, 0);
    if (crown < 0.1) {
      const h = smin(disc(ax - 0.1, y - 0.55, 0.13, 0.12), rect(x * 0.707 + (y - 0.46) * 0.707, (y - 0.46) * 0.707 - x * 0.707, 0.1, 0.1, 0.02), 0.04);
      if (z > 0.8) {
        raise(h, 0.05, 3);
        paint(path(x, y, [-0.13, 0.5, -0.08, 0.6, -0.06, 0.5, 0, 0.57, 0.02, 0.51, 0.07, 0.57, 0.15, 0.55], 0.02), 2);
        raise(min(hypot(ax - 0.55, y - 0.42) - 0.09, hypot(ax - 0.63, y - 0.53) - 0.08, hypot(ax - 0.51, y - 0.54) - 0.07, hypot(ax - 0.32, y - 0.74) - 0.06, hypot(ax - 0.4, y - 0.76) - 0.05), 0.05, 4);
      } else if (y > 0.3) raise(abs(z - 0.14) - 0.035, 0.03, 4);
    }
    const p = -(y - 0.25) * 0.5 + (z - 0.8) * 0.87, q = (y - 0.25) * 0.87 + (z - 0.8) * 0.5;
    add(smax(smax(abs(disc(x, q + 0.32, 0.9, 0.52)) - 0.05, max(p - 0.76 + 0.3 * ax * ax, -0.05 - p), 0.05), -0.36 - q, 0.03), 0);
  }
  return dist();
}, { list: [['Red', { body: { c: '#b32a36', matte: true }, skin: { c: '#f8d6bf', matte: true }, hair: { c: '#26232a', matte: true }, gold: { c: '#d6ad70', matte: true }, white: { c: '#f3efef', matte: true }, iris: '#c0702f', lens: { c: '#b5aeb6', clear: 0.35 }, bubble: { c: '#fbbb1c', clear: 0.45 }, plaster: '#c4814e' }]] });

// --- KrakenKap: Mecha Owl -------------------------------------------------
// A robot owl's face as wide as the key. Its left cheek is thick feathers, its right one a smooth panel with a chip, a cable and a strap.
// Round buttons for eyes, a knob of a beak, a stripe over the crown between two fans of plates, and ears built of joints.
const OWL = {
  wing: [0.13, 0.13, 0.4, 0.35, 0.47, 0.45, 0.4, 0.6, 0.21, 0.52, 0.09, 0.2],
  band: [0.3, 0.27, 0.36, 0.4, 0.62, 0.52, 0.95, 0.66, 0.95, 0.47, 0.62, 0.34],
  plate: [0.05, 0.2, 0.1, 0.2, 0.48, 0.56, 0.66, 0.62, 0.66, 0.92, 0.05, 0.92],
  dark: [0.1, 0.7, 0.36, 0.66, 0.42, 0.72, 0.62, 0.74, 0.6, 0.93, 0.1, 0.93],
  lid: [0.17, 0.1, 0.3, 0.28, 0.55, 0.36, 0.78, 0.26, 0.86, 0.06, 0.72, 0.15, 0.55, 0.2, 0.36, 0.18],
  cheek: [-0.9, -0.08, -0.84, -0.34, -0.62, -0.38, -0.5, -0.46, -0.38, -0.36, -0.26, -0.2, -0.3, 0.02],
};
const owlText = (x, y, R) => { if (R < 0.12 && R > -0.05) paint(min(word(x, y, 'DAED', { cu: 0.2, cv: -0.66, tall: 0.09, r: 0.012, wide: 0.55 }), path(x, y, [0.1, -0.52, 0.15, -0.5, 0.2, -0.53], 0.015), path(x, y, [0.13, -0.44, 0.17, -0.46, 0.22, -0.44], 0.015)), 17); };
found('krakenkap-mecha-owl', 'body panel plate dark stripe wing head beak lid cheek band box ear eye iris cable tube ink vent quill', { cheek: 'panel', lid: 'panel', head: 'stripe', vent: 'cable', box: 'panel', band: 'plate', quill: 'wing' }, (x, y, z) => {
  begin();
  const ax = abs(x), t = clamp(z / 1.05), w = 1 - 0.1 * t, r = 0.12;
  const qx = ax - w + r, qy = abs(y - 0.02 * t) - w + r, side = hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r;
  const R = (z - 1.03 - 0.2 * y + 0.08 * x * x) * 0.97, b = smax(smax(side, R, 0.12), -z, 0.04);
  if (b > 0.75) return b - 0.55;
  const smart = x > 0.06 + 0.05 * (y > -0.45 ? 1 : 0) && y < 0.12, soft = smart ? 0 : 1;
  let tuft = 0;
  if (soft && b < 0.2) { const far = max(ax, abs(y)), V = z - far, U = ax > abs(y) ? y : x; tuft = 0.1 * scales(U + 0.09 * sin(6 * V + 2 * U) + 5, V + 0.07 * sin(7 * U) + 5, 0.42, 0.34) - 0.05; }
  add(b - tuft, smart ? 1 : 0);
  if (b > 0.35 && z < 0.9) return dist() - 0.05;
  if (b > 0.3 && ax > 0.3 && (y < 0.35 || ax < 0.4)) return b - 0.24;
  const lay = (d, h, m, k = 0.03) => add(smax(d, max(R - h, -R - 0.12), k), m);
  if (z > 0.6 && b < 0.5) {
    // The right cheek: a panel with cut corners, and a slit under it all round.
    if (x > 0) lay(max(rect(x - 0.48, y + 0.36, 0.41, 0.49), (x - 0.48 - (y + 0.36)) * 0.707 - 0.56, (-(x - 0.48) - (y + 0.36)) * 0.707 - 0.56), 0.06, 1);
    if (x < 0) lay(poly(x, y, OWL.cheek), 0.07, 9);
    if (y > 0) {
      lay(poly(ax, y, OWL.plate), 0.08, 2);
      lay(poly(ax, y, OWL.dark), 0.12, 3);
      lay(rect(ax - 0.24, y - 0.59, 0.05, 0.06), 0.1, 18, 0.01);
      lay(min(rect(ax - 0.25, y - 0.8, 0.06, 0.04), rect(ax - 0.43, y - 0.81, 0.055, 0.035)), 0.14, 18, 0.01);
      lay(poly(ax, y, OWL.band), 0.1, 10, 0.05);
      lay(disc(ax - 0.84, y - 0.3, 0.12, 0.13), 0.09, 3, 0.05);
      add(smax(ax - 0.1, max(b - 0.15, 0.1 - y, 0.55 - z), 0.05), 4);
    }
    // Eyes: a lid above, a dark almond, a button with a slot in it.
    lay(poly(ax, y, OWL.lid), 0.13, 8, 0.06);
    const eu = ax - 0.53, ev = y - 0.0, almond = max(hypot(eu, ev + 0.14) - 0.32, hypot(eu, ev - 0.16) - 0.34), n = hypot(eu - 0.02, ev);
    lay(almond, 0.1, 13);
    lay(n - 0.15, 0.15, 14);
    if (n < 0.12) { const a = (x > 0 ? eu - 0.02 : 0.02 - eu); paint(max(min(line(a, ev, -0.06, 0.05, 0.06, -0.05, 0.028), hypot(a - 0.06, ev - 0.05) - 0.028, hypot(a + 0.06, ev + 0.05) - 0.028), R - 0.2), 13); }
    // Short feathers under the eyes, seven on the right and a tuft on the left.
    if (y < 0.1) {
      if (x > 0) { let a = atan2(ev - 0.02, eu); const s = 0.42, i = clamp(round((a + 1.6) / s), -3, 3), c = i * s - 1.6; lay(egg(eu * cos(c) + ev * sin(c) - 0.32, ev * cos(c) - eu * sin(c), 0, 0.085, 0.07, 1), 0.12, 19); }
      else lay(min(disc(x + 0.24, y + 0.12, 0.05, 0.09), disc(x + 0.33, y + 0.2, 0.08, 0.075)), 0.12, 19);
    }
    if (y > 0) lay(poly(ax, y, OWL.wing), 0.2 - 0.06 * clamp((0.5 - y) / 0.4), 5, 0.05);
    if (y > 0 && y < 0.5) { const l = hypot(hypot(ax - 0.29, y - 0.2) - 0.1, R - 0.17) - 0.04; add(max(l, ax - 0.29 < -0.05 && y > 0.2 ? 0.05 : -1), 16); }
    // The strap over the left temple.
    if (x < -0.6) lay(rect(x + 0.84, y + 0.02, 0.1, 0.07), 0.12, 15);
    // The beak: a knob with two nostrils over a point that hangs forward.
    if (ax < 0.4) {
      const tip = limb(x, y, z, 0, -0.14, 1.12, 0, -0.45, 1.1, 0.19, 0.06);
      add(tip, 7);
      if (tip < 0.03) paint(max(abs(y + 0.17) - 0.045, 0.06 - ax), 6), paint(max(abs(abs(ax - 0.07 - 0.2 * (y + 0.4)) - 0.02) - 0.012, abs(y + 0.32) - 0.05), 17);
      melt(egg(x, y - 0.04, z - 1.14, 0.21, 0.23, 0.21), 0.02, 6);
      melt(egg(ax - 0.14, y + 0.05, z - 1.13, 0.12, 0.13, 0.17), 0.06, 6);
      paint(max(disc(ax - 0.075 - 0.2 * (y - 0.03), y - 0.02, 0.03, 0.07), 1.15 - z), 17);
    }
    // Chip, cable, strap and the lettered plate on the panel.
    if (x > 0.05 && y < -0.2) {
      lay(rect(x - 0.44, y + 0.42, 0.19, 0.14, 0.03), 0.1, 3);
      lay(rect(x - 0.44, y + 0.41, 0.13, 0.1, 0.02), 0.17, 11);
      lay(rect(x - 0.7, y + 0.37, 0.09, 0.055), 0.11, 16);
      lay(rect(x - 0.8, y + 0.39, 0.05, 0.09, 0.02), 0.13, 5);
      lay(rect(x - 0.9, y + 0.39, 0.06, 0.05), 0.11, 15);
      owlText(x, y, R);
    }
    // Ears: a joint on the arm, a block with a bunch of cords behind it, and the pointed tip.
    if (ax > 0.4 && y > 0.3) {
      const u = (ax - 0.68) * 0.87 + (y - 0.68) * 0.5, v = (y - 0.68) * 0.87 - (ax - 0.68) * 0.5, h = R - 0.1;
      add(box(u + 0.2, v + 0.02, h - 0.02, 0.12, 0.07, 0.1, 0.04), 11);
      add(box(u - 0.02, v, h - 0.05, 0.18, 0.115, 0.13, 0.04), 11);
      add(box(u - 0.02, v + 0.1, h - 0.02, 0.17, 0.07, 0.08, 0.03), 15);
      add(limb(ax, y, z, 0.55, 0.86, 1.2, 0.72, 0.86, 1.24, 0.09, 0.1), 16);
      paint(max(rect(u + 0.05, v, 0.04, 0.05), 0.1 - h), 15);
      melt(box((ax - 0.92) * 0.95 - (z - 1.18) * 0.31, y - 0.78, (z - 1.18) * 0.95 + (ax - 0.92) * 0.31, 0.1, 0.13, 0.3, 0.07), 0.02, 12);
    }
  }
  if (y < -0.45 && abs(x - 0.55) < 0.35) { const X = every(x - 0.44 - 0.2 * smooth(0.55, 0.85, -y), 3, 0.08); add(limb(X, y, z, 0, -0.5, 1.04, 0, -0.84, 0.97, 0.055), 15); add(limb(X, y, z, 0, -0.84, 0.97, 0, -0.98, 0.5, 0.055), 15); }
  return dist();
}, { list: [
  ['Mictlan', { body: '#322e35', panel: '#eef0f2', plate: '#322e36', dark: '#3b3740', stripe: '#7040c0', wing: '#5cc4e8', head: '#f2962e', beak: '#f4c624', cheek: '#f2a03c', band: '#f29c2c', ear: '#d832a4', box: '#f4f2f0', eye: '#5c2c84', iris: '#dc34b0', cable: '#c0308e', tube: '#b83878', ink: '#3a3640', vent: '#5cc0e4', quill: '#c840a8', lid: '#38333c' }],
  ['Gundam', { body: '#f1f1f3', panel: '#ebe7da', plate: '#38a8e4', dark: '#264f68', stripe: '#e02f3a', wing: '#e4303c', beak: '#e6e1d2', eye: '#7e1c2c', iris: '#f0982a', ear: '#f4f4f4', box: '#f2f0ec', cable: '#f0982a', tube: '#8fe0cc', ink: '#26262b' }],
  ['EVA', { body: '#8456c0', panel: '#f0eff2', plate: '#a8e460', dark: '#c6bedc', stripe: '#2a3746', wing: '#f2862e', head: '#f27c26', beak: '#bcaec4', band: '#2a3746', ear: '#f27c20', box: '#f2862e', eye: '#641c26', iris: '#dccc20', cable: '#9ce44e', tube: '#f0eef0', ink: '#c8404c', vent: '#2a3844', quill: '#9262ca', lid: '#8456c0' }],
  ['Laser', { body: '#7658d0', panel: '#2b3646', plate: '#3496a6', dark: '#d83642', stripe: '#de3442', wing: '#de3642', beak: '#e4bebe', cheek: '#50ccc0', band: '#263240', ear: '#d2ece6', box: '#62dcc8', eye: '#5a2434', iris: '#e03648', cable: '#66dcc8', tube: '#eef2f2', ink: '#8a78c8', vent: '#2a3644', lid: '#d83442' }],
  ['Carbon', { body: '#f27026', panel: '#f0eade', plate: '#f3eee4', dark: '#ee622c', stripe: '#46454a', wing: '#ee6230', head: '#f0ede7', beak: '#f09032', band: '#46454a', ear: '#f25e2c', box: '#f1eee6', eye: '#ecd2ca', iris: '#ee6c2e', cable: '#dc763e', tube: '#f2cc32', ink: '#26262b', vent: '#ee6230', quill: '#f2b440' }],
  ['Specter', { body: '#22c8a8', panel: '#a6a7a9', plate: '#cbcbc9', dark: '#5b5f64', stripe: '#e4e2d8', wing: '#64696e', head: '#1eb09a', beak: '#e9e7dc', cheek: '#888b8d', band: '#505358', ear: '#22bca0', box: '#d1cfca', eye: '#5f6660', iris: '#62e430', cable: '#dedcd6', tube: '#72e43c', ink: '#cc2c20', vent: '#28bca4', quill: '#d1cfc8', lid: '#6e7276' }],
] });

// --- Kraken Rebels: FesFood -----------------------------------------------
// Fast food with faces out of an old cartoon, five caps: a grinning burger, a carton of fries, a cross hotdog, a sulking brownie with its
// tongue out, and a donut in a tray that screams through its hole.
const SEEDS = [-0.62, 0.05, -0.38, 0.32, -0.5, 0.55, -0.08, 0.2, 0.12, 0.56, 0.33, 0.12, 0.62, 0.3, 0.42, 0.62, 0.68, -0.12, 0.5, -0.3, -0.1, 0.82, -0.76, 0.3];
const burger = (x, y, z) => {
  begin();
  const ax = abs(x), q = (x ** 4 + y ** 4) ** 0.25;
  add(cap(x, y, z, 0.96, 0.16, 0, 0.3), 0);
  if (z < 0.85) {
    const a = atan2(y, x), wave = sin(a * 9);
    add(slab(q - 0.99 - 0.07 * wave, z + 0.05 * sin(a * 13), 0.24, 0.33, 0.06), 6);
    add(slab(q - 0.9, z, 0.32, 0.5, 0.08), 8);
    const s = PI / 4, b1 = a - s * round(a / s), b2 = a + 0.4 - s * round((a + 0.4) / s);
    add(smax(hypot(q * sin(b1), q * cos(b1) - 0.72) - 0.29, abs(z - 0.36) - 0.045, 0.03), 7);
    add(smax(hypot(q * sin(b2), q * cos(b2) - 0.72) - 0.24, abs(z - 0.6) - 0.035, 0.03), 4);
    add(smax(q - 0.95, max(z - 0.56, 0.49 - 0.17 * max(0, sin(a * 7 + 1)) * smooth(0.8, 0.9, q) - z), 0.05), 5);
  }
  const dome = smax(egg(x, y, z - 0.6, 1, 0.97, 0.78), 0.58 - z, 0.12);
  add(dome, 1);
  if (dome > 0.35) return dist();
  if (z > 0.9) for (let i = 0; i < SEEDS.length; i += 2) { const u = x - SEEDS[i], v = y - SEEDS[i + 1]; if (abs(u) < 0.12 && abs(v) < 0.12) add(smax(hypot(u, v) - 0.055, dome - 0.035, 0.03), 2); }
  if (y < 0) {
    melt(egg(ax - 0.23, y + 0.56, z - 1.19, 0.23, 0.2, 0.24), 0.05, 1);
    add(egg(ax - 0.22, y + 0.6, z - 1.22, 0.2, 0.18, 0.22), 2);
    paint(max(egg(x - 0.05 - 0.21 * sign(x), y + 0.64, z - 1.29, 0.108, 0.3, 0.145), -egg(x - 0.1 - 0.21 * sign(x), y + 0.68, z - 1.4, 0.04, 0.3, 0.05)), 3);
    melt(egg(ax - 0.24, y + 0.69, z - 1.06, 0.23, 0.16, 0.11), 0.02, 1);
    add(tube(ax, y, z, [0.1, -0.34, 1.41, 0.055, 0.28, -0.3, 1.45, 0.06, 0.46, -0.3, 1.34, 0.05]), 5);
    // The grin: a row of teeth between two lips that curl up at the ends.
    const m = z - 0.81 - 0.5 * x * x, g = disc(x, m, 0.46, 0.15);
    add(smax(abs(g) - 0.035, abs(dome) - 0.07, 0.04), 1);
    if (g < 0) paint(max(dome - 0.05, y), abs(every(x, 6, 0.15)) > 0.066 ? 3 : 2);
    melt(egg(x, y + 0.94, z - 0.97, 0.1, 0.09, 0.075), 0.03, 1);
  }
  return dist();
};
const fries = (x, y, z) => {
  begin();
  const ax = abs(x), w = 1 - 0.08 * clamp(z), side = box(x, y - 0.02, z - 0.6, w, w, 0.75, 0.1);
  if (side > 0.9) return side - 0.4;
  const face = (z - 0.6) * 0.87 - (y + 0.95) * 0.49, rim = (y + 0.12) * 0.87 + (z - 1.0) * 0.49, up = ax > 0.6 ? 0.16 * smooth(0.6, 0.75, ax) : 0;
  const lip = (z - 1.02) * 0.87 + (y + 0.15) * 0.45 - up;                // the carton is cut off along a line that falls to the back
  const carton = smax(smax(side, face, 0.08), smax(lip, -z, 0.03), 0.03);
  add(carton, 0);
  if (ax > 0.8 && y > -0.6) sink(max(abs(every(y - 0.22, 3, 0.42)) - 0.022, lip + 0.12, 0.1 - z), 0.035, 0);
  add(smax(max(abs(lip) - 0.055), max(smax(side, face, 0.06) - 0.045, -0.12 - smax(side, face, 0.06)), 0.04), 5);
  // Three rows of fries, leaning back and spreading a little.
  if (z > 0.5 && y > -0.75) {
    const p = (y + 0.2) * 0.42 + (z - 0.85) * 0.9, s = (y + 0.2) * 0.9 - (z - 0.85) * 0.42;
    for (let r = 0; r < 4; r++) {
      const X = x / (1 + 0.13 * p) + (r & 1) * 0.12 - 0.06, c = clamp(round(X / 0.235), -3, 3), h = sin(c * 7.3 + r * 4.1), g = sin(c * 3.7 + r * 9.2), u = X - c * 0.235 - 0.13 * g * (p - 0.2);
      add(box(u, s - 0.05 - 0.24 * r - 0.05 * g, p - 0.1 - 0.3 * u * g, 0.095 + 0.012 * h, 0.115, 0.52 + 0.08 * r + 0.15 * h, 0.05) * 0.88, 1);
    }
  }
  if (carton < 0.2 && y < 0) {
    const v = rim + 0.5, e = disc(ax - 0.37, v + 0.04, 0.135, 0.2);
    raise(e, 0.05, 2);
    const s = sign(x) * (ax - 0.37);
    paint(max(min(hypot(s + 0.02, v - 0.05) - 0.055, hypot(s - 0.03, v + 0.13) - 0.055, line(s, v, 0.03, 0.05, 0.0, -0.13, 0.034)), face - 0.12), 3);
    raise(disc(x, v + 0.03, 0.15, 0.13), 0.02, 0);
    paint(max(disc(x, v + 0.03, 0.12, 0.1), v + 0.0, face - 0.1), 8);
    paint(max(disc(x, v + 0.1, 0.075, 0.05), face - 0.1), 4);
    add(egg(x, v - 0.1, face - 0.03, 0.085, 0.06, 0.06), 7);
  }
  return dist();
};
const hotdog = (x, y, z) => {
  begin();
  const ax = abs(x), b = cap(x, y, z, 0.84, 0.2, 0, 1.08);
  add(b, 0);
  if (b > 0.7) return b - 0.45;
  // The soft inside of the bun: two pillows to either side, with rags hanging down the sides.
  if (z > 0.3) {
    const rag = 0.07 * sin(9 * (ax > abs(y) ? y : x) + (x > 0 ? 0 : 2)) + 0.05 * sin(17 * y);
    const flap = max(smax(b - 0.05, 0.62 - 0.12 * (y < -0.4 ? 1 : 0) + rag - z, 0.08), y - 0.62, 0.3 - ax);
    add(flap, 1);
    melt(smin(egg(ax - 0.66, y + 0.42, z - 1.0, 0.34, 0.5, 0.25), egg(ax - 0.67, y - 0.28, z - 0.98, 0.31, 0.37, 0.25), 0.06), 0.1, 1);
  }
  add(limb(x, y, z, 0, -0.5, 1.0, 0, -0.1, 1.08, 0.4, 0.39), 7);
  melt(limb(x, y, z, 0, 0.38, 1.17, 0, 0.5, 1.17, 0.41, 0.4), 0.03, 7);
  if (z > 1) {
    if (y < 0.1) add(tube(x, y, z, [0.2, -0.08, 1.45, 0.055, -0.18, -0.22, 1.44, 0.055, 0.2, -0.38, 1.39, 0.055, -0.14, -0.53, 1.38, 0.05, 0.12, -0.64, 1.35, 0.05, 0.02, -0.76, 1.28, 0.045]), 5);
    if (y > 0) {
      add(egg(ax - 0.15, y - 0.3, z - 1.48, 0.135, 0.17, 0.1), 2);
      paint(egg(ax - 0.115, y - 0.27, z - 1.54, 0.085, 0.125, 0.09), 3);
      add(limb(ax, y, z, 0.03, 0.4, 1.59, 0.27, 0.52, 1.51, 0.06, 0.05), 7);
      paint(max(abs(hypot(x, (y + 0.02) * 1.3) - 0.13) - 0.022, 0.05 - y), 3);
      melt(limb(x, y, z, 0.02, 0.8, 1.44, -0.03, 0.62, 1.55, 0.07, 0.08), 0.02, 7);
    }
  }
  return dist();
};
const CHUNKS = [-0.42, 0.52, 0.16, 0.32, 0.6, 0.12, 0.4, 0.18, 0.17, -0.65, -0.08, 0.1];
const brownie = (x, y, z) => {
  begin();
  const far = box(x, y + 0.05, z - 0.7, 1.05, 1.12, 0.8);
  if (far > 0.15) return far;
  const ax = abs(x), o = max(ax, abs(y)), e = ax > abs(y) ? y : x, turn = ax > abs(y) ? 1.3 : 0.4, grit = 0.012 * sin(23 * x + 4 * z) * sin(21 * y + 9 * z);
  add(box(x, y, z - 0.21, 1 - 0.05 * z, 1 - 0.05 * z, 0.23, 0.05) + grit, 0);
  add(box(x, y, z - 0.49, 0.9, 0.9, 0.08, 0.05), 5);
  const top = box(x, y, z - 0.84, 0.92 - 0.06 * (z - 0.8), 0.92 - 0.06 * (z - 0.8), 0.31, 0.07);
  add(top + grit, 0);
  if (z > 0.6 && top < 0.3) {
    const hang = 0.98 - 0.13 * max(0, sin(e * 8 + turn)) - 0.07 * max(0, sin(e * 5 + 2 * turn));
    add(max(smax(top - 0.05, hang - z, 0.05), y < 0 ? 0.7 - hypot(x, (y + 1.02) * 1.05) : -1), 1);
    if (z > 1) for (let i = 0; i < CHUNKS.length; i += 3) { const [u, v] = spun(x, y, 25 * i - 20, CHUNKS[i], CHUNKS[i + 1]), k = CHUNKS[i + 2]; add(smax(max(abs(u) - k, abs(v) - 0.72 * k, (abs(u) + v) * 0.707 - 0.85 * k), abs(z - 1.18) - 0.075, 0.05), 8); }
  }
  add(box(every(e + 0.05 * turn, 4, 0.46), o - 0.98, z - 0.22 - 0.05 * sin(e * 9), 0.09, 0.07, 0.08, 0.05), 8);
  if (y > -0.5 || ax > 0.55) add(box(every(e, 3, 0.62), o - 0.91, z - 0.76, 0.08, 0.07, 0.07, 0.05), 8);
  if (y < -0.2) {
    // The face swells out of the front edge: two eyes with heavy lids, cheeks, and a mouth with the tongue out.
    melt(egg(ax - 0.26, y + 0.7, z - 1.07, 0.31, 0.32, 0.33), 0.08, 0);
    melt(egg(ax - 0.4, y + 0.88, z - 0.76, 0.2, 0.14, 0.15), 0.08, 0);
    add(egg(ax - 0.24, y + 0.82, z - 1.08, 0.23, 0.24, 0.26), 2);
    paint(egg(x - 0.05 - 0.22 * sign(x), y + 1.02, z - 1.13, 0.125, 0.18, 0.17), 3);
    const lid = egg(ax - 0.24, y + 0.8, z - 1.09, 0.265, 0.275, 0.29);
    add(smax(lid, 0.13 - (z - 1.09) + 0.5 * (ax - 0.24) - 0.55 * (y + 0.8), 0.03), 0);
    add(limb(ax, y, z, 0.13, -0.5, 1.37, 0.38, -0.5, 1.38, 0.07, 0.08), 8);
    carve(egg(x, y + 0.98, z - 0.7, 0.26, 0.14, 0.085), 0.03, 3);
    add(box(x, y + 0.95, z - 0.775, 0.09, 0.04, 0.03, 0.015), 2);
    add(limb(x, y, z, 0.02, -0.88, 0.68, 0.08, -1.05, 0.54, 0.12, 0.11), 4);
  }
  return dist();
};
const STREWN = [-0.55, 0.62, 0.4, 6, 0.1, 0.86, 1.4, 7, 0.55, 0.72, 2.2, 6, -0.1, 0.75, 0.2, 8, -0.78, 0.3, 1.2, 7, 0.86, 0.1, 0.9, 5, -0.72, -0.25, 2.4, 7, 0.82, -0.3, 1.8, 6, 0.42, -0.12, 0.6, 8, -0.4, -0.72, 1.1, 5, 0.05, -0.74, 2.5, 6, 0.45, -0.72, 0.5, 5, -0.25, -0.45, 0.2, 7, -0.75, 0.02, 2.0, 8, -0.32, 0.8, 1.9, 5];
const donut = (x, y, z) => {
  begin();
  const far = box(x, y, z - 0.65, 1.05, 1.05, 0.8);
  if (far > 0.15) return far;
  const ax = abs(x), ay = abs(y), t = clamp(z / 0.6), w = 1 - 0.06 * t, tray = smax(max(max(ax, ay) - w, (ax + ay) * 0.707 - w * 1.18), abs(z - 0.3) - 0.3, 0.03);
  add(tray + 0.02 * smooth(0.03, 0.0, abs(every(ax > ay ? y : x, 6, 0.32)) - 0.0), 0);
  carve(max(max(ax, ay) - 0.82, (ax + ay) * 0.707 - 0.98, 0.5 - z), 0.03, 0);
  if (z < 0.3) return dist();
  z += 0.16;
  const r = hypot(x, y), a = atan2(y, x), ringed = hypot(r - 0.6, (z - 0.94) * 1.05) - 0.35;
  add(ringed, 5);
  if (ringed > 0.4) return dist();
  const drip = 0.84 - 0.1 * sin(a * 6 + 1) - 0.07 * sin(a * 11) - (y < -0.6 ? 0.2 * smooth(0.25, 0.1, abs(x - 0.25)) : 0);
  add(smax(ringed - 0.04, (r > 0.6 ? drip : 0.6) - z, 0.05), 1);
  // The mouth is the hole: a red gullet with teeth along its back edge, and a long tongue over the front one.
  add(max(r - 0.42, abs(z - 0.72) - 0.08), 4);
  if (r < 0.45 && y > 0) add(egg(every(x, 4, 0.12), y - 0.25 + 0.6 * x * x, z - 1.05, 0.06, 0.07, 0.1), 2);
  if (y < 0.1) add(tube(x, y, z, [0.02, -0.08, 0.98, 0.11, 0.12, -0.28, 1.28, 0.12, 0.22, -0.52, 1.35, 0.12, 0.42, -0.62, 1.32, 0.13, 0.62, -0.6, 1.24, 0.13]), 4);
  if (z > 0.95) {
    // One big eye that bends round the ring and a smaller one, each with a heavy lower lid.
    add(tube(x, y, z, [0.3, 0.64, 1.22, 0.14, 0.52, 0.53, 1.24, 0.17, 0.66, 0.27, 1.24, 0.18]), 2);
    paint(max(limb(x, y, z, 0.42, 0.58, 1.42, 0.64, 0.33, 1.42, 0.09, 0.115), 1.2 - z), 3);
    add(tube(x, y, z, [-0.4, 0.48, 1.24, 0.13, -0.51, 0.3, 1.25, 0.15, -0.54, 0.12, 1.25, 0.15]), 2);
    paint(max(limb(x, y, z, -0.47, 0.38, 1.41, -0.54, 0.18, 1.41, 0.08, 0.095), 1.2 - z), 3);
    add(egg(x - 0.68, y - 0.06, z - 1.24, 0.23, 0.15, 0.2), 5);
    add(egg(x + 0.55, y + 0.06, z - 1.24, 0.19, 0.13, 0.18), 5);
    add(egg(x + 0.02, y - 0.52, z - 1.32, 0.07, 0.07, 0.06), 1);
    add(limb(x, y, z, 0.1, 0.76, 1.31, 0.28, 0.82, 1.25, 0.06), 5);
    add(limb(x, y, z, -0.36, 0.66, 1.3, -0.24, 0.62, 1.32, 0.055), 5);
    for (let i = 0; i < STREWN.length; i += 4) { const u = x - STREWN[i], v = y - STREWN[i + 1]; if (abs(u) < 0.14 && abs(v) < 0.14) { const c = cos(STREWN[i + 2]), s = sin(STREWN[i + 2]); add(smax(line(u, v, -0.055 * c, -0.055 * s, 0.055 * c, 0.055 * s, 0.032), abs(ringed - 0.05) - 0.03, 0.02), STREWN[i + 3]); } }
  }
  return dist();
};
found('kraken-rebels-fesfood', 'body main white black tongue sauce leaf slice dark', { main: 'body', leaf: 'main', slice: 'tongue', dark: 'black' }, burger, {
  step: 0.7,
  list: [
    ['Burger', { body: '#e8b45c', main: '#eeb468', white: '#f6f1e6', black: '#1f1c1f', tongue: '#3c9a34', sauce: '#f6bb22', leaf: '#6cc22e', slice: '#c42a22', dark: '#5a2a1e' }],
    ['Fries', { body: '#dc1f26', main: '#fbce1c', white: '#f6f1ea', black: '#1f1c1f', tongue: '#f08a94', sauce: '#f8b428', slice: '#ee6a78', dark: '#4a1418' }],
    ['Hotdog', { body: '#ecb46c', main: '#f8c68e', white: '#f6f1ea', black: '#1f1c1f', sauce: '#f4ecd0', slice: '#b0202a' }],
    ['Brownie', { body: '#a8713f', main: '#4a2820', white: '#f6f1ea', black: '#231a18', tongue: '#f28a84', sauce: '#4e3220', dark: '#5c4a24' }],
    ['Donut', { body: '#a8a294', main: '#f6c2c8', white: '#f6f1ea', black: '#1f1c1f', tongue: '#de3030', sauce: '#f2c24c', leaf: '#5cb02c', slice: '#d63030', dark: '#a8d4ec' }],
    ['Rubber Burger', { body: '#cbc8b8', main: '#bcb8a2', white: '#f0ede2', black: '#2a2a2c', tongue: '#dc2c20', sauce: '#d3cfba', leaf: '#6c6650', slice: '#dc2c20', dark: '#55575a' }],
    ['Rubber Fries', { body: '#a09b7a', main: '#cfc4a2', white: '#f0ede2', black: '#2a2a2c', tongue: '#e02c22', sauce: '#6a6d66', slice: '#c6b88e', dark: '#3a3830' }],
    ['Rubber Hotdog', { body: '#7e7a64', main: '#dcd8c8', white: '#f0ede2', black: '#2a2a2c', sauce: '#ece8d6', slice: '#e02a20' }],
    ['Rubber Brownie', { body: '#6e6748', main: '#aea67e', white: '#f0ede2', black: '#2a2a2c', tongue: '#e02c22', sauce: '#8e8864', dark: '#4c4e50' }],
    ['Rubber Donut', { body: '#45484b', main: '#d2ccae', white: '#f0ede2', black: '#2a2a2c', tongue: '#e02c22', sauce: '#b4aa80', leaf: '#ebe7d6', slice: '#ebe7d6', dark: '#ebe7d6' }],
  ],
  shapes: Object.fromEntries([['fries', 'Fries', fries], ['hotdog', 'Hotdog', hotdog], ['brownie', 'Brownie', brownie], ['donut', 'Donut', donut]].map(([k, n, map]) => [k, { map, step: 0.7, of: (name) => name.endsWith(n) }])),
});
