// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, clamp, lerp, smax, smin, smooth, ball, egg, box, limb, ring, cap, tube } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { bar } from '../wide/wide.js';
import { metal, longMetal, sunk, path, soft, edge, disc, line, poly, rect, shiny, oil, GOLD } from '../models/metal.js';

const { abs, max, min, hypot, sin, round, sqrt, sign } = Math;

// --- LOGA: Rabbot ---------------------------------------------------------------------------------
// A metal rabbit that fills its key: two long hollow ears leaning back, bolts for eyes, a fat little muzzle with one tooth, and a scarf
// rolled round the front.

const RABBOT_EAR = [-0.1, -0.12, -0.1, 0.12, 0.15, 0.24, 0.45, 0.29, 0.63, 0.22, 0.79, 0.09, 0.88, -0.05, 0.79, -0.13, 0.4, -0.14];
found('loga-rabbot', 'body inner', { inner: 'body' }, (x, y, h) => {
  const ax = abs(x), z = h + 0.06;
  begin();
  add(cap(x, y, h, 0.84, 0.26, 0, 0.92), 0);
  if (z < 0.4) return min(dist(), 0.62 - z);
  // The head, a soft block that stands a little higher than the collar.
  melt(box(x, y - 0.12, z - 0.84, 0.76, 0.7, 0.32, 0.26), 0.06, 0);
  // The scarf: a roll round the front half of the neck, and the end of it coming out below at the right.
  const r = 0.17 * smooth(0.55, -0.1, y);
  if (r > 0.02 && dist() < 0.4) {
    add(hypot(rect(x, y - 0.14, 0.78, 0.76, 0.32), z - 0.97 + 0.05 * x) - r * (1 - 0.35 * smooth(0.4, 0.8, x)), 0);
    if (x > -0.3) add(hypot(rect(x, y - 0.1, 0.86, 0.95, 0.3), z - 0.75 - 0.03 * x) - r * 0.85 * smooth(-0.25, 0.3, x), 0);
  }
  if (z > 0.8) {
    // Muzzle: nose, two cheeks, a tooth.
    melt(egg(x, y + 0.07, z - 1.2, 0.17, 0.12, 0.12), 0.02, 0);
    add(ball(ax - 0.15, y + 0.23, z - 1.16, 0.155), 0);
    add(box(x, y + 0.37, z - 1.14, 0.06, 0.07, 0.1, 0.03), 0);
    // Eyes: a dome with a ring on it.
    melt(egg(ax - 0.53, y + 0.04, z - 1.12, 0.185, 0.185, 0.16), 0.02, 0);
    add(ring(ax - 0.53, y + 0.05, z - 1.275, 0.08, 0.03), 0);
    if (hypot(ax - 0.53, y + 0.05) < 0.055) paint(1.24 - z, 1);
    // Ears.
    const Y = y - 0.31, Z = z - 1.08, p = Y * 0.79 + Z * 0.613, n = Z * 0.79 - Y * 0.613, w = ax - 0.52 - 0.14 * p;
    if (p > 1.2 || abs(n) > 0.5) add(hypot(max(p - 0.9, 0), max(abs(n) - 0.1, 0), max(abs(w) - 0.3, 0)) * 0.9, 0);
    else {
      const d = soft(p, w, RABBOT_EAR, 0.02);
      add(smax(d, abs(n) - 0.1, 0.06), 0);
      carve(max(d + 0.08, 0.03 - n), 0.02, 1);
    }
  }
  return dist();
}, { step: 0.7, list: [
  ['Gold', { body: GOLD, inner: shiny('#a87c34') }, 'Zinc alloy'],
  ['Rainbow', { body: oil('#8a4fc0', '#c05fb0', '#d0a850', '#4fb08a', '#2f9fb4'), inner: shiny('#5a3a70') }, 'Zinc alloy'],
  ['Silver', { body: shiny('#c6c2be'), inner: shiny('#7d7874') }, 'Zinc alloy'],
] });

// --- LOGA: Sirimongkol ----------------------------------------------------------------------------
// Seven small flames in a peak round a curled sign, with two lines below them, like a yantra: black lines in gold.
const SIRI_FLAME = [0, 0, 0.005, -0.2, 0.03, -0.24, -0.035, -0.28, 0.045, -0.33, -0.04, -0.37];
found('loga-sirimongkol', 'body line', {}, metal((u, v) => {
  const a = abs(u), sign = path(u, v, [-0.08, -0.28, -0.14, -0.24, -0.16, -0.16, -0.12, -0.07, -0.04, -0.06, 0.02, -0.12, 0.08, -0.06, 0.15, -0.06, 0.18, -0.12, 0.17, -0.28], 0.036);
  let d = min(sign, path(u, v, [0.01, 0.61, 0.02, 0.4, -0.01, 0.35], 0.027), edge(disc(u - 0.015, v - 0.3, 0.05, 0.035), 0.022), line(u, v, 0.01, 0.18, 0.01, 0.06, 0.026));
  for (const [x, y] of [[0.18, 0.37], [0.35, 0.14], [0.52, -0.03]]) d = min(d, path(a - x, v - y, SIRI_FLAME, 0.022));
  d = min(d, line(a, v, 0, -0.42, 0.38, -0.4, 0.024), line(a, v, 0, -0.53, 0.5, -0.5, 0.026));
  sunk(d, 1, 0.045);
}), { list: [['Gold', { body: GOLD, line: '#2c2b2f' }, 'Zinc alloy']] });

// --- LohaCustom: Black Walnut -----------------------------------------------------------------------
// A plain key of walnut, with the grain running across it.
/** Grain of wood that runs along x, in layers that lean back a little: fine lines in material `line`, broad darker streaks in `streak`. `f` is how close together they are. */
const woodGrain = (x, y, z, line, streak, f, fine, broad, seed) => {
  if (abs(dist()) > 0.05) return;
  const t = y + 0.25 * z + 0.05 * sin(x * 1.9 + seed + z);
  if (noise(x * 0.7, t * f * 0.4, z * 0.9, seed) > broad) paint(-1, streak);
  if (noise(x * 0.6, t * f, z * 0.8, seed + 1) > fine) paint(-1, line);
};
const walnutKey = metal(() => {}, { wx: 0.7, wy: 0.79, cy: 0.11, high: 1.12, dish: 0.07, corner: 0.16, sides: (x, y, z) => woodGrain(x, y, z, 1, 2, 14, 0.67, 0.55, 4) });
found('lohacustom-black-walnut', 'body line streak', { line: 'body', streak: 'body' }, walnutKey, { list: [
  ['Black walnut', { body: { c: '#ba9074', matte: true }, line: { c: '#80604f', matte: true }, streak: { c: '#9b7863', matte: true } }, 'Black walnut'],
] });

// --- Lost Keys: Slurp ---------------------------------------------------------------------------------
// A frog-like monster that licks its chops: a smooth snout, heavy brows that run back over two bulging eyes, a long lower lip like a
// shelf with a pointed chin under it, a tongue out at the right corner of the mouth, and a small furry crest on the back of the head.
found('lost-slurp', 'body crest eye tongue', { crest: 'body', tongue: 'eye' }, (x, y, z) => {
  const ax = abs(x), far = box(x, y + 0.02, z - 0.7, 1, 1.06, 0.76);
  if (far > 0.12) return far;
  begin();
  add(cap(x, y, z, 0.9, 0.2, 0, 0.72), 0);
  if (z < 0.05) return dist();
  // Skull and snout.
  melt(box(x, y - 0.12, z - 0.66, 0.84, 0.8, 0.36, 0.3), 0.1, 0);
  melt(egg(x, y + 0.3, z - 0.82, 0.72, 0.6, 0.38), 0.14, 0);
  melt(egg(x, y - 0.25, z - 0.85, 0.62, 0.6, 0.3), 0.2, 0);
  // Brows, which hang over the eyes.
  melt(tube(ax, y, z, [0.26, -0.52, 0.96, 0.13, 0.46, -0.24, 1.15, 0.19, 0.6, 0.14, 1.2, 0.22, 0.68, 0.5, 1.05, 0.22, 0.72, 0.74, 0.78, 0.18]), 0.2, 0);
  // Mouth, and the lower lip under it.
  if (y < -0.2 && z < 0.95) {
    melt(tube(x, y, z, [-0.74, -0.7, 0.5, 0.11, -0.45, -0.84, 0.46, 0.17, 0, -0.9, 0.44, 0.19, 0.45, -0.84, 0.46, 0.17, 0.74, -0.7, 0.5, 0.11]), 0.06, 0);
    carve(box(x, y + 0.98 - 0.25 * x * x, z - 0.65, 0.74, 0.3, 0.035, 0.03), 0.03, 0);
    melt(limb(x, y, z, 0.05, -0.88, 0.32, 0.05, -1.03, 0.2, 0.12, 0.05), 0.08, 0);
  }
  // Eyes in their sockets, with a point to the front, and the ribbed corner behind them.
  if (ax > 0.3 && z > 0.4) {
    carve(limb(ax, y, z, 0.92, 0.24, 0.82, 0.7, -0.54, 0.84, 0.18, 0.06), 0.05, 0);
    add(limb(ax, y, z, 0.75, -0.16, 0.88, 0.65, -0.47, 0.84, 0.22, 0.1), 2);
  }
  // Tongue: flat against the cheek, with a groove down it.
  if (x > 0.2 && y < 0) {
    const X = x - 0.62, Y = y + 0.72, Z = z - 0.79, w = X * 0.8 + Y * 0.6, n = (X * 0.6 - Y * 0.8) * 0.9 + Z * 0.43, t = Z * 0.9 - (X * 0.6 - Y * 0.8) * 0.43;
    add(smin(limb(w, t, n * 1.2, -0.06, -0.18, 0, -0.02, 0.1, 0.02, 0.14, 0.15), limb(w, t, n * 1.2, 0.1, -0.16, 0, 0.13, 0.06, 0.02, 0.11, 0.125), 0.05), 3);
  }
  // Crest.
  if (z > 0.9 && ax < 0.45) {
    const f = poly(y, z, [-0.05, 1.05, 0.22, 1.26, 0.5, 1.4, 0.72, 1.35, 0.84, 1.0]);
    melt(smax(f, ax - 0.05 - 0.2 * max(0, y) + 0.3 * (z - 1.1) - 0.025 * sin(y * 42 + ax * 30), 0.05), 0.03, 1);
  }
  return dist();
}, { step: 0.7, list: [
  ['Swell Slurp', { body: '#2a5fd8', eye: '#eef0f2', tongue: '#2a2a30' }, 'Resin, triple shot'],
  ['Dirt Slurp', { body: '#6e4434', eye: '#ecd22c', tongue: '#e0382e' }, 'Resin, triple shot'],
  ['Purp Slurp', { body: '#6a6894', eye: '#ecebe4', tongue: '#ec7f8a' }, 'Resin, triple shot'],
  ['Slime Slurp', { body: { c: '#20383f', clear: 0.3 }, crest: '#4fc264', eye: '#2a2a32', tongue: '#d62a30' }],
  ['Brown and tan', { body: '#5f4030', eye: '#7c5a42', tongue: '#cba58a' }],
  ['Light blue', { body: '#86b8e8', crest: '#e2d24a', eye: '#f0eeea', tongue: '#d8232a' }],
  ['Clear yellow', { body: { c: '#cfc02a', clear: 0.6 }, crest: '#ecd838', eye: '#33302c', tongue: '#e23a22' }],
  ['Clear red', { body: { c: '#7a1c26', clear: 0.5 }, crest: '#eceae6', eye: '#eceae6', tongue: '#e2261f' }],
  ['White with teal eyes', { body: '#e2dfde', eye: '#4fbcc0', tongue: '#a0415a' }],
  ['White with black eyes', { body: '#f0eeea', crest: '#d9a24a', eye: '#26262b', tongue: '#d8232a' }],
] });

// --- Makingo: Celestial Orbit --------------------------------------------------------------------------
// A planet with a ring of its own on a post, a level orbit and an upright one round it, and a great leaning hoop that grows out of
// the open square foot. You look right through it.
/** A ring of radius R round the middle of (x, y, z) that faces along (a, b, c), `r` thick and `f` times as thick across. */
const hoop = (x, y, z, a, b, c, R, r, f = 1) => { const n = x * a + y * b + z * c; return hypot(sqrt(max(0, x * x + y * y + z * z - n * n)) - R, n * f) - r; };
found('makingo-celestial-orbit', 'body', {}, (x, y, z) => {
  const Z = z - 1.06, far = box(x, y - 0.02, z - 0.92, 1.02, 1.04, 0.94);
  if (far > 0.2) return far;
  begin();
  add(hypot(rect(x, y, 0.9, 0.9, 0.36), (z - 0.13) * 0.9) - 0.11, 0);
  // The post, the planet and its ring.
  add(max(hypot(x, y) - 0.26, z - 0.9, 0.1 - z), 0);
  add(ball(x, y, Z, 0.37), 0);
  add(hoop(x, y, Z, -0.3, -0.3, 0.905, 0.5, 0.05), 0);
  // The two orbits.
  add(hoop(x, y, Z, 0.85, -0.21, 0.483, 0.66, 0.06), 0);
  add(hoop(x, y, Z, 0, -0.17, 0.985, 0.88, 0.085, 1.2), 0);
  // The hoop: a band, wide along its axis and thin across.
  const Y = y + 0.03, W = z - 0.9, p = Y * 0.766 + W * 0.643, n = W * 0.766 - Y * 0.643;
  add(smax(abs(disc(x, p, 0.93, 1.22)) - 0.05, abs(n) - 0.14, 0.07), 0);
  // The wall between it and the foot, all round the front and cut away in a curve at both sides.
  if (z < 1.4) melt(smax(abs(rect(x, y, 0.93, 0.95, min(0.93, 0.3 + 0.65 * z))) - 0.05, max(n, (y - 0.08 - 0.6 * (z - 0.35) ** 2) * 0.85, 0.05 - z), 0.06), 0.06, 0);
  return dist();
}, { step: 0.9, list: [
  ['Platinum', { body: shiny('#c9cbd0') }, 'Copper alloy, plated'],
  ['Gold', { body: shiny('#e0b03a') }, 'Copper alloy, plated'],
  ['Black Gold', { body: shiny('#45434a') }, 'Copper alloy, plated'],
] });

// --- Makingo: Crystal Lattice of Cells ---------------------------------------------------------------------
// An open cage of smooth struts: a five-cornered top with one bar across it, sides of triangles and lopsided cells that bulge out
// halfway down, a square ring for a foot, and the stem on a saddle inside. No picture shows the back clearly, so it is filled in alike.
const LATTICE = (() => {
  const P1 = [-0.64, 0, 1.3], P2 = [-0.1, -0.7, 1.22], P3 = [0.64, 0.08, 1.3], P4 = [0.5, 0.68, 1.26], P5 = [-0.3, 0.74, 1.28];
  const ML = [-0.88, -0.62, 0.72], MR = [0.52, -0.88, 0.7], S = [0.92, -0.08, 0.56], R3 = [0.86, 0.78, 0.62], K1 = [-0.88, 0.64, 0.74], T = [0.12, 0.92, 0.66];
  const B = [0.12, -0.92, 0.1], ends = (...p) => p.map(([a, b]) => { const d = b.map((v, i) => v - a[i]); return [...a, ...d, 1 / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)]; });
  return [                                              // [strut, …] for each side, and how far in that side reaches
    [(x, y, z) => 1.0 - z, ends([P1, P2], [P2, P3], [P3, P4], [P4, P5], [P5, P1], [P1, P3])],
    [(x, y) => y + 0.55, ends([P2, ML], [P2, MR], [ML, [-0.84, -0.84, 0.12]], [ML, B], [B, MR], [MR, [0.84, -0.84, 0.12]])],
    [(x) => 0.4 - x, ends([P3, MR], [P3, S], [S, [0.92, -0.5, 0.1]], [S, [0.92, 0.3, 0.1]], [P4, [0.92, 0.3, 0.1]], [P4, R3], [R3, [0.86, 0.8, 0.12]])],
    [(x) => x + 0.55, ends([P1, ML], [P1, K1], [ML, [-0.92, -0.08, 0.1]], [K1, [-0.92, -0.08, 0.1]], [K1, [-0.84, 0.84, 0.12]])],
    [(x, y) => 0.55 - y, ends([P5, K1], [P5, T], [P4, T], [T, R3], [T, [-0.3, 0.92, 0.1]], [T, [0.45, 0.92, 0.1]], [K1, [-0.3, 0.92, 0.1]])],
  ];
})();
found('makingo-crystal-lattice-of-cells', 'body stem', { stem: 'body' }, (x, y, z) => {
  const far = box(x, y, z - 0.7, 0.96, 0.98, 0.7);
  if (far > 0.2) return far;
  let near = hypot(rect(x, y, 0.9, 0.9, 0.3), z - 0.1) - 0.09, d = near;
  for (const [side, struts] of LATTICE) {
    if (side(x, y, z) - 0.09 > max(0.05, near)) continue;
    for (const [ax, ay, az, dx, dy, dz, k] of struts) {
      const px = x - ax, py = y - ay, pz = z - az, t = clamp((px * dx + py * dy + pz * dz) * k), qx = px - dx * t, qy = py - dy * t, qz = pz - dz * t;
      const e = sqrt(qx * qx + qy * qy + qz * qz) - 0.092;
      if (e < near) near = e;
      d = smin(d, e, 0.16);
    }
  }
  begin();
  add(max(d, near - 0.025), 0);                          // struts flow into each other without a knot where many meet
  // The stem, and the saddle that carries it.
  if (z < 0.9) {
    add(max(hypot(x, y) - 0.27, z - 0.62, 0.1 - z), 1);
    melt(tube(x, y, z, [-0.86, 0.3, 0.2, 0.09, -0.4, 0.1, 0.56, 0.1, 0, 0, 0.6, 0.12, 0.4, 0.05, 0.56, 0.1, 0.88, 0.1, 0.2, 0.09]), 0.1, 1);
  }
  return dist();
}, { step: 0.9, list: [
  ['Silver', { body: shiny('#bcbec3') }, 'Copper, plated'],
  ['Golden', { body: shiny('#dba23c') }, 'Copper, plated'],
  ['Black', { body: shiny('#3a393f') }, 'Copper, plated'],
] });

// --- Matsuba: HHKB 30th Anniversary Wooden Keycaps ----------------------------------------------------------
// Plain wooden keys with crisp edges and the grain running along them: Esc, Enter and the space bar of it.
const PLANK = { wx: 0.7, wy: 0.78, cy: 0.06, high: 1.04, dish: 0.08, edge: 0.04, corner: 0.07, sides: (x, y, z) => woodGrain(x, y, z, 1, 2, 13, 0.67, 0.58, 11) };
const planks = (name, body, line, streak, stuff, ...made) => ['', ' Enter 2.25u', ' space bar 6u'].map((key) => [name + key, { body: { c: body, matte: true }, line: { c: line, matte: true }, streak: { c: streak, matte: true } }, stuff, ...made]);
found('matsuba-hhkb-30th-anniversary-wooden-keycaps', 'body line streak', { line: 'body', streak: 'body' }, metal(() => {}, PLANK), {
  wide: (h) => (h < 4 ? longMetal(() => {}, PLANK)(h) : (x, y, z) => { begin(); add(bar(x, y - 0.02, z, h, 0.72, 0.03, 0.07, 0.98), 0); woodGrain(x, y, z, 1, 2, 13, 0.67, 0.58, 11); return dist(); }),
  list: [
    ...planks('Purpleheart', '#b8647f', '#98485f', '#a8566f', 'Purpleheart wood'),
    ...planks('Pink ivory', '#e58a86', '#c46263', '#d77773', 'Pink ivory wood', 50),
    ...planks('Tulipwood', '#e2a470', '#a9573a', '#cf8450', 'Tulipwood', 50),
  ],
});

// --- Meletrix: Kitty & Corgi ------------------------------------------------------------------------------------
// The two cat's paws of the box: a square foot whose sides draw in to a rim in the outline of a paw, filled with a soft white cushion,
// and on it a pink pad and four toes. The other two caps of the box are left out.
const pawRim = (x, y) => { const ax = abs(x); return smin(disc(x, y + 0.03, 0.83, 0.72), smin(hypot(ax - 0.23, y - 0.6) - 0.31, hypot(ax - 0.52, y - 0.36) - 0.3, 0.12), 0.16); };
found('meletrix-kitty-and-corgi', 'body rim fur bean', { rim: 'body' }, (x, y, z) => {
  const ax = abs(x), t = clamp(z / 0.98), rim = pawRim(x, y);
  begin();
  add(smax(lerp(rect(x, y, 1, 1, 0.07), rim, t ** 0.8) * 0.86, max(z - 0.98, -z), 0.03), 0);
  if (z < 0.7) return dist();
  // The rim, then the cushion inside it.
  add(hypot(rim + 0.03, z - 0.97) - 0.05, 1);
  carve(max(rim + 0.05, 0.9 - z), 0.02, 1);
  add(smax(rim + 0.1, z - 1.13 + 0.09 * (x * x + y * y), 0.14), 2);
  // Pad and toes.
  const Y = y - 0.02, pad = smin(disc(x, Y - 0.05, 0.37, 0.33), disc(ax - 0.2, Y + 0.15, 0.25, 0.22), 0.1);
  add(smax(pad, z - 1.24 + 0.5 * max(0, pad + 0.22) ** 2 * 4, 0.12), 3);
  add(egg(ax - 0.2, y - 0.6, z - 1.1, 0.16, 0.2, 0.16), 3);
  add(egg(ax - 0.53, y - 0.32, z - 1.08, 0.15, 0.185, 0.16), 3);
  return dist();
}, { step: 0.7, list: [
  ['Pink chrome base', { body: shiny('#ecb8e4'), rim: shiny('#c4789f'), fur: { c: '#f6f2f0', matte: true }, bean: { c: '#f4beb6', matte: true } }, 'Polycarbonate base, silicone top'],
  ['White base', { body: '#f3f2f3', fur: { c: '#f6f2f0', matte: true }, bean: { c: '#f4beb6', matte: true } }, 'Polycarbonate base, silicone top'],
] });
