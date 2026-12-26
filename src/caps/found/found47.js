// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, lerp, smax, smooth, ball, egg, box, limb, cap, tube } from '../../render/sdf.js';
import { raise } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { every } from '../parts.js';
import { metal, soft, edge, disc, line, poly, rect, glows } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sign, PI } = Math;

// --- Zazie's Keycaps: Rootbeer --------------------------------------------
// A plain blank poured in two layers: the top and a little of the sides in a light milky resin, the rest clear and darker.

found('zazies-rootbeer', 'body top', { top: 'body' }, metal(() => {}, { wx: 0.65, wy: 0.76, high: 1.2, dish: 0.07, tilt: 0.05, edge: 0.07, corner: 0.16, sides: (x, y, z) => paint(0.93 + 0.04 * y - z, 1) }), {
  list: [
    ['Rootbeer', { body: { c: '#9a673c', clear: 0.55 }, top: '#ecd4b6' }],
    ['Grape Soda', { body: { c: '#9a7cb0', clear: 0.55 }, top: '#dcc4e0' }],
    ['Orange Soda', { body: { c: '#f4581e', clear: 0.35 }, top: '#fb8e6a' }],
    ['Hefeweizen', { body: { c: '#dccb62', clear: 0.6 }, top: '#efe8bc' }],
    ['Outrun', { body: { c: ['#a41c46', '#10b2c2', '#14aebe', '#10b2c2', '#14aebe'], mix: 'marble', scale: 0.8, clear: 0.3 } }],
    ['White on red', { body: { c: '#c8462a', clear: 0.35 }, top: '#f4e6de' }],
    ['Red and gold', { body: { c: ['#b01c34', '#e07a2c', '#eaa63c'], mix: 'marble', scale: 0.8, clear: 0.4 } }],
    ['Blue and yellow', { body: { c: ['#1f4f92', '#3f7ea8', '#dcd286'], mix: 'marble', scale: 0.8, clear: 0.45 } }],
    ['Clear lilac', { body: { c: '#b3a0c4', clear: 0.65 } }],
  ],
});

// --- ZOMOPLUS: Cat Paw ----------------------------------------------------
// The sides of a key close in to the outline of a paw, four toes and a wrist, with five soft pads standing on it.
const PAW = [0, 0.95, 0.28, 1.0, 0.47, 0.93, 0.61, 0.6, 0.85, 0.42, 0.93, 0.22, 0.84, -0.06, 0.6, -0.4, 0.47, -0.62, 0.2, -0.72, 0, -0.74, -0.2, -0.72, -0.47, -0.62, -0.6, -0.4, -0.84, -0.06, -0.93, 0.22, -0.85, 0.42, -0.61, 0.6, -0.47, 0.93, -0.28, 1.0];
const PADS = [[-0.27, 0.68, 0.235, 0.3], [0.28, 0.68, 0.235, 0.3], [-0.665, 0.25, 0.2, 0.215], [0.675, 0.25, 0.2, 0.215]];
found('zomoplus-zomo-plus', 'body pad', {}, (x, y, z) => {
  begin();
  const q = rect(x, y, 1, 1, 0.12);
  if (q > 0.4 || z > 1.7) { add(max(q, z - 1.25), 0); return dist(); }
  const k = smooth(-0.1, 0.95, z);
  add(smax(smax(lerp(q, soft(x, y, PAW, 0.06), k) * 0.72, z - 1.12, 0.16), -z, 0.04), 0);
  if (z > 0.95) {
    for (const [a, b, p, r] of PADS) add(egg(x - a, y - b, z - 1.1, p, r, 0.16), 1);
    const w = y + 0.21, wide = 0.49 - 0.13 * w - 0.25 * max(0, w) ** 2;
    add(smax(disc(x / wide * 0.47, w, 0.47, 0.48) * 0.8, abs(z - 1.08) - 0.17, 0.14), 1);
  }
  return dist();
}, {
  step: 0.7,
  list: [
    ['White and pink', { body: '#e9ebee', pad: '#ee9fae' }, 'Plastic with soft silicone pads'],
    ['Black and pink', { body: '#29292c', pad: '#f0bcc6' }, 'Plastic with soft silicone pads'],
    ['White and black', { body: '#dde3e5', pad: '#45494e' }, 'Plastic with soft silicone pads'],
  ],
});

/** Whether a group of shapes inside the ball round (a, b, c) can matter here. */
const near = (x, v, n, a, b, c, r) => { const d = dist() + r, p = x - a, q = v - b, o = n - c; return d > 0 && p * p + q * q + o * o < d * d; };

// --- WYW Caps: EEY --------------------------------------------------------
// A furry block of a head: hollow eyes far apart, a pig's nose between them and a mouth pulled open right across the front.
found('wyw-eey', 'body hole', { hole: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.86, 0.3, 0, 1.2);
  if (b > 0.45) return b - 0.33;
  add(b, 0);
  melt(egg(x, y - 0.1, z - 0.75, 0.98, 0.9, 0.62), 0.2, 0);
  // Fur, combed forwards over the top.
  if (dist() < 0.1 && y > -0.35) swell(0.006 * sin(ax * 46 + 5 * noise(x * 4, y * 3, z * 4, 2)));
  if (z > 0.4 && y < -0.1) {
    // Lips round the mouth, and the mouth itself with a few blunt teeth far inside.
    const bend = z + 0.07 * x * x;
    melt(limb(ax, y, z, 0, -0.6, 1.18, 0.78, -0.52, 1.04, 0.15, 0.13), 0.16, 0);
    melt(limb(ax, y, z, 0, -0.96, 0.66, 0.8, -0.86, 0.74, 0.11, 0.1), 0.08, 0);
    carve(smax(egg(x, y + 0.92, bend - 0.965, 0.88, 0.62, 0.19), ax - 0.82, 0.08), 0.04, 1);
    melt(limb(ax, y, z, 0, -0.84, 0.76, 0.74, -0.76, 0.82, 0.065, 0.05), 0.03, 0);
    if (y < -0.3) add(limb(every(x, 6, 0.24), y, z, 0, -0.5, 1.06, 0, -0.53, 0.99, 0.08, 0.05), 0);
  }
  if (z > 0.8) {
    // Eyes, holes with a lid below; ears, two small dents at the corners.
    if (near(ax, y, z, 0.68, 0.1, 1.2, 0.5)) {
    melt(hypot(hypot(ax - 0.62, y - 0.04) - 0.15, z - 1.2) - 0.05, 0.08, 0);
    carve(egg(ax - 0.62, y - 0.06, z - 1.26, 0.13, 0.13, 0.22), 0.04, 1);
    carve(ball(ax - 0.88, y - 0.32, z - 1.06, 0.1), 0.05, 1);
    }
    if (!near(x, y, z, 0, 0.0, 1.3, 0.42)) return dist();
    // The nose.
    melt(egg(x, y + 0.02, z - 1.31, 0.24, 0.24, 0.2), 0.03, 0);
    melt(egg(x, y + 0.15, z - 1.3, 0.27, 0.15, 0.17), 0.05, 0);
    carve(egg(ax - 0.125, y + 0.17, z - 1.48, 0.055, 0.07, 0.12), 0.02, 1);
  }
  return dist();
}, {
  step: 0.65,
  list: [
    ['Wasabi', { body: { c: '#b3c795', matte: true }, hole: { c: '#5d7046', matte: true } }, null, 10],
    ["Unicorn's Blood", { body: { c: '#e4e6e0', clear: 0.45, flake: '#a4a9b2', density: 0.05 }, hole: { c: '#b4b9b2', matte: true } }],
  ],
});

// --- YMDK: Owl ------------------------------------------------------------
// A feathered key that glares: a thick V of brows ending in horns, a fan of feathers under each eye, a beak where they
// meet and two long whiskers of feathers down the front.
const OC = cos(0.62), OS = sin(0.62);
found('ymdk-owl', 'body brow eye beak shine', { shine: 'eye', beak: 'brow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * OC + Z * OS, n = Z * OC - y * OS;
  begin();
  const b = cap(x, y, z, 0.76, 0.2, 0, 0.98);
  if (b > 0.42) return b - 0.22;
  add(b, 0);
  melt(egg(x, y - 0.1, z - 0.82, 0.72, 0.72, 0.42), 0.16, 0);
  if (dist() < 0.12) {
    // Short feathers, combed down and out.
    const a = atan2(x, 1.4 - v), f = (1.4 - v) * 7 + 0.9 * sin(a * 19);
    swell(0.014 * (f - floor(f)) - 0.007 + 0.01 * sin(a * 46 + 2.4 * floor(f)));
  }
  if (z > 0.15 && n > -0.45) {
    // The fan round each eye, cut into feathers, with the hollow the eye lies in.
    const p = ax - 0.46, q = v - 0.04, r = hypot(p, q), a = r < 0.8 ? atan2(q, p) : 0, lid = v - 0.02 - 0.66 * ax;
    if (r < 0.85 && dist() < 0.25) raise(max(disc(p - 0.1, q - 0.02, 0.5 + 0.02 * sin(a * 23), 0.5 + 0.02 * sin(a * 23)), lid, 0.42 - z), 0.05 + 0.016 * sin(a * 23) * smooth(0.2, 0.4, r), 1, 0.05);
    carve(max(egg(p, q, n - 0.66, 0.3, 0.25, 0.3), lid), 0.03, 0);
    add(max(egg(p + 0.02, q - 0.04, n - 0.38, 0.25, 0.2, 0.13), lid), 2);
    if (n > 0.4) paint(max(abs(hypot(p + 0.02, q - 0.1) - 0.17) - 0.05, q - 0.12), 4);
    // Brows, whiskers and beak.
    const w = 0.012 * sin((ax + v) * 30);
    add(tube(ax, v, n, [0, -0.08, 0.66, 0.125, 0.34, 0.12, 0.6, 0.12, 0.66, 0.4, 0.36, 0.11, 0.81, 0.68, 0.07, 0.09, 0.8, 0.86, -0.02, 0.06]) + w, 1);
    if (dist() > 0.25 || v > 0.1) return dist();
    raise(line(ax, v, 0.06, -0.16, 0.3, -0.42, 0.08), 0.08, 1, 0.06);
    raise(line(ax, v, 0.3, -0.42, 0.56, -0.58, 0.07), 0.075, 1, 0.05);
    raise(line(ax, v, 0.56, -0.58, 0.72, -0.8, 0.05), 0.06, 1, 0.05);
    add(limb(x, v, n, 0, -0.18, 0.72, 0, -0.42, 0.64, 0.1, 0.05), 3);
  }
  return dist();
}, {
  step: 0.55,
  list: [
    ['Black and white', { body: '#24242a', brow: '#f2f2f4', eye: '#1c1c22', shine: '#a9bfd4' }],
    ['White and red', { body: '#f1efec', brow: '#dc2a2a', eye: '#1d1b1e', beak: '#e6e272' }],
    ['Purple and green', { body: '#7a4a80', brow: '#1f9a48', eye: '#1d1b1e', beak: '#eca024' }],
    ['Blue and white', { body: '#4596dc', brow: '#eef0ee', eye: '#1d1b1e', beak: '#1d1b1e' }],
    ['Yellow', { body: '#eab01c', brow: '#eef07a', eye: '#1d1b1e', beak: '#d8341c' }],
    ['Black and red', { body: '#2c2f36', brow: '#d62c30', eye: '#d62c30', shine: '#f0eeec', beak: '#efeeec' }],
    ['Red and white', { body: '#b81c20', brow: '#efe9e4', eye: '#1d1b1e', beak: '#1d1b1e' }],
    ['Green and white', { body: '#58b85a', brow: '#f0ede6', eye: '#1d1b1e', beak: '#1d1b1e' }],
  ],
});

// --- ZayaCaps: Echo -------------------------------------------------------
// A vampire bat with its wings wrapped round the key: tall cupped ears, a pig's nose with a leaf over it and a wide mouth.
// The frame leans back by TILT: v runs up the face and n comes out of it.
const TILT = 0.7, TC = cos(TILT), TS = sin(TILT);
const ECHO_EAR = [0.48, 0.06, 0.52, 0.45, 0.66, 0.78, 0.86, 1.08, 0.92, 0.8, 1.05, 0.5, 1.05, 0.15, 0.9, -0.2, 0.68, -0.2];
const ECHO_LIP = [-0.2, -0.2, 0.18, -0.24, 0.26, -0.38, 0.46, -0.4, 0.68, -0.32, 0.66, -0.43, 0.42, -0.53, 0.16, -0.55, -0.2, -0.53];
const ECHO_JAW = [-0.2, -0.69, 0.2, -0.71, 0.46, -0.66, 0.68, -0.51, 0.62, -0.68, 0.36, -0.89, 0, -0.94, -0.2, -0.94];
found('zayacaps-echo', 'body head muzzle lip leaf eye pupil rim inner mouth', { muzzle: 'head', lip: 'muzzle', leaf: 'lip', eye: 'leaf', pupil: 'head', rim: 'head', inner: 'rim', mouth: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * TC + Z * TS, n = Z * TC - y * TS;
  begin();
  const b = cap(x, y, z, 0.8, 0.22, 0, 1.06);
  if (b > 0.6) return b - 0.35;
  add(b, 0);
  if (z < 1.1 && ax > 0.6 && b < 0.25) {
    // The fingers of the folded wings, spread out from a thumb at each front corner.
    melt(min(limb(ax, y, z, 0.97, -0.8, 0.16, 0.95, 0.9, 0.2, 0.09), limb(ax, y, z, 0.95, -0.76, 0.2, 0.86, 0.86, 0.66, 0.09), limb(ax, y, z, 0.93, -0.74, 0.26, 0.8, 0.5, 1.0, 0.09)), 0.1, 0);
    melt(limb(ax, y, z, 0.86, -0.9, 0.36, 0.95, -1.0, 0.1, 0.12, 0.08), 0.06, 0);
  }
  if (n > -0.6) {
    const e = hypot(ax - 0.8, v - 0.45, n - 0.1) < 1.1 ? poly(ax, v, ECHO_EAR) - 0.05 : 0.4, cup = 0.06 + 1.5 * (ax - 0.78 - 0.08 * v) ** 2, w = v + 0.24, m = n + 0.12;
    melt(box(x, v - 0.02, n - 0.12, 0.72, 0.74, 0.47, 0.36), 0.14, 1);
    if (z < 0.9 && y < 0.2) melt(box(x, y + 0.6, z - 0.42, 0.78, 0.46, 0.38, 0.28), 0.1, 1);
    if (dist() < 0.1) swell(0.006 * sin(x * 36 + 6 * noise(x * 4, v * 6, n * 5, 4)) * smooth(0.75, 0.5, n));
    if (m > -0.1) melt(egg(x, w + 0.08, m - 0.5, 0.64, 0.52, 0.4), 0.14, 1);
    if (e < 0.35) { melt(smax(e, abs(n - cup) - 0.13, 0.06), 0.06, 1); paint(max(e - 0.01, cup + 0.02 - n), 7); }
    if (e < 0.1) carve(smax(e + 0.1, 0.03 + cup - n, 0.05), 0.04, 8);
    if (n > 0.3) {
      if (e > 0 && m > 0.4) paint(disc(x, w - 0.02, 0.7, 0.56), 2);
      if (dist() > 0.35) return dist() - 0.2;
      const g = hypot(ax - 0.42, w - 0.27);
      raise(max(g - 0.15, 0.57 - m), 0.06, 5, 0.05);
      carve(max(g - 0.065, 0.3 - m), 0.02, 6);
      // The mouth between the lip and the jaw, then the nose.
      carve(max(rect(ax, w + 0.24 - 0.2 * ax * ax, 0.66, 0.1), 0.66 - m), 0.04, 9);
      if (dist() < 0.25) { raise(poly(ax, w - 0.32, ECHO_LIP) - 0.02, 0.1, 3, 0.07); raise(poly(ax, w - 0.32, ECHO_JAW) - 0.02, 0.1, 3, 0.07); }
      melt(hypot(hypot(x, w - 0.24) - 0.23, m - 0.88) - 0.08 + 0.3 * max(0, 0.18 - w), 0.03, 4);
      melt(egg(x, w - 0.1, m - 0.93, 0.25, 0.21, 0.18), 0.04, 3);
      carve(egg(ax - 0.1, w - 0.11, m - 1.1, 0.065, 0.1, 0.12), 0.03, 6);
    }
  }
  return dist();
}, {
  step: 0.6,
  list: [
    ['Yellow, orange and white', { body: { c: '#ecd648', clear: 0.25 }, head: { c: '#ee6a44', clear: 0.35 }, muzzle: '#f4f0ec', pupil: '#eab09a', rim: { c: '#ee9048', clear: 0.35 } }],
    ['Black and orange', { body: '#2c2f33', head: '#27282b', lip: glows('#ec5a26', '#e8c478'), rim: glows('#ec5a26', '#e8c478'), inner: '#27282b' }],
    ['White and black', { body: { c: ['#23262e', '#2b3038', '#e4e6ea'], mix: 'marble', scale: 1.3 }, head: '#f1ece6', inner: '#c4cbd2' }],
  ],
});

/** The block these figures are carved from: upright sides, and a front that leans back to n = `cut`. */
const block = (x, y, z, n, top, high, cut, k = 0.2) => smax(cap(x, y, z, top, 0.3, 0, high), n - cut, k);
// --- Zuno Studio: Festive Season ------------------------------------------
// Six little characters dressed for Christmas, each a block with its face on the front, in the frame of TILT above.
// Parts: 0 body, 1 white, 2 red, 3 green, 4 skin or fur, 5 black, 6 gold, 7 brown, 8 pink, 9 cream, 10 lime.

/** A snowflake r wide to each side. */
const flake = (u, v, r, t = 0.022) => {
  const l = hypot(u, v);
  if (l > r * 1.3) return l - r;
  const a = atan2(v, u), b = a - (PI / 3) * round(a / (PI / 3)), p = l * cos(b), q = abs(l * sin(b));
  return min(line(p, q, 0, 0, r, 0, 0), line(p, q, 0.5 * r, 0, 0.82 * r, 0.32 * r, 0)) - t;
};
/** Snowflakes printed on both sides of a block. */
const snowy = (x, y, z, m = 1) => { if (abs(x) > 0.8 && dist() < 0.04) paint(min(flake(y - 0.25, z - 0.72, 0.24), flake(y + 0.32, z - 0.38, 0.17), flake(y - 0.62, z - 0.28, 0.15)), m); };
/** The frame of these figures: [v, n]. */
const lean = (y, z) => [y * TC + (z - 0.6) * TS, (z - 0.6) * TC - y * TS];

// Zuno Cat: a grey cat in sunglasses, with a white moustache and a Santa hat that keeps the shape of its ears.
const CAT_HOOD = [0, -0.7, 0.24, -0.63, 0.5, -0.67, 0.7, -0.61, 0.79, -0.44, 0.72, -0.08, 0.6, 0.4, -0.6, 0.4, -0.72, -0.08, -0.79, -0.44, -0.7, -0.61, -0.5, -0.67, -0.24, -0.63];
const deer = (u, v) => min(line(u, v, -0.13, 0, 0.03, 0.02, 0.06), line(u, v, 0.03, 0.03, 0.08, 0.13, 0.045), line(u, v, 0.08, 0.13, 0.16, 0.1, 0.032), line(u, v, -0.16, -0.03, -0.23, -0.17, 0.022), line(u, v, 0, -0.03, 0.05, -0.16, 0.022),
  line(u, v, 0.05, 0, 0.14, -0.1, 0.022), line(u, v, -0.17, 0.03, -0.2, 0.09, 0.02), line(u, v, 0.06, 0.15, -0.07, 0.23, 0.02), line(u, v, 0.08, 0.15, 0.2, 0.23, 0.02), line(u, v, 0, 0.19, 0.01, 0.26, 0.018), line(u, v, 0.14, 0.19, 0.12, 0.26, 0.018));
const festiveCat = (x, y, z) => {
  const ax = abs(x), [v, n] = lean(y, z);
  begin();
  const b = block(x, y, z, n, 0.94, 1.38, 0.36);
  if (b > 0.7) return b - 0.4;
  add(b, 0);
  // The ears push the hat up at its front corners.
  melt(limb(ax, v, n, 0.66, 0.74, 0.12, 0.84, 0.97, 0.16, 0.24, 0.1), 0.16, 0);
  add(ball(x - 0.86, y - 0.7, z - 1.36, 0.2), 1);
  snowy(x, y, z);
  if (n > 0) {
    const h = poly(x, v, CAT_HOOD) - 0.08;
    add(smax(h - 0.1, abs(n - 0.34) - 0.13, 0.08), 1);
    carve(max(h, 0.4 - n), 0.03, 4);
    if (h < 0.1 && v < 0.7) {
      melt(smax(h + 0.02, abs(n - 0.4) - 0.1, 0.16), 0.05, 4);
      melt(egg(x, v + 0.4, n - 0.4, 0.7, 0.3, 0.18), 0.1, 4);
      melt(egg(x, v + 0.57, n - 0.46, 0.3, 0.17, 0.17), 0.1, 4);
      const lid = v - 0.27;
      add(smax(max(hypot(ax - 0.38, v - 0.24) - 0.38, lid), abs(n - 0.46) - 0.13, 0.05), 6);
      add(max(egg(ax - 0.38, v - 0.24, n - 0.55, 0.285, 0.3, 0.13), lid), 5);
      add(smax(egg(ax - 0.3, v + 0.17, n - 0.54, 0.36, 0.3, 0.19), v + 0.06 - 0.12 * ax - 0.3 * (ax - 0.36) ** 2, 0.06), 1);
      add(egg(x, v + 0.05, n - 0.7, 0.14, 0.11, 0.1), 2);
    }
    if (v > 0.6 && dist() < 0.04) paint(deer(x, v - 0.88), 1);
    add(box(x, v - 0.48, n - 0.38, 1.0, 0.19, 0.26, 0.09), 1);
  }
  // The fur band goes round to the sides.
  if (b < 0.3) add(smax(smax(b - 0.07, abs(v - 0.47) - 0.19, 0.08), -n - 0.7, 0.05), 1);
  if (z > 0.8 && dist() < 0.1 && abs(v - 0.47) < 0.24) swell(0.02 * (noise(x * 9, v * 9, n * 9, 3) - 0.5));
  if (n > 0.2 && v < -0.75) paint(min(rect(ax - 0.16, v + 0.93, 0.1, 0.07, 0.05), rect(x, v + 0.93, 0.05, 0.03)), 3);
  return dist();
};

// Capy Capy: a capybara with a leaf-green drop at its nose, in a red jacket and a hat with room for its square ears.
const festiveCapy = (x, y, z) => {
  const ax = abs(x), [v, n] = lean(y, z);
  begin();
  const b = block(x, y, z, n, 0.92, 1.34, 0.26);
  if (b > 0.75) return b - 0.45;
  add(b, 0);
  // The jacket, open at the bottom, its hem white.
  paint(max(z - 0.72, 0.2 - z, n - 0.2), 2);
  if (z < 0.8 && n < 0.3) snowy(x, y, z);
  if (n < 0.24 && z < 0.9) add(smax(b - 0.04, abs(z - 0.72) - 0.05, 0.04), 1);
  if (n > -0.5) {
    melt(egg(x, v - 0.2, n - 0.18, 1.0, 0.52, 0.5), 0.08, 0);
    // The hat: a band of fur in an arc, terry above it and a box over each ear.
    const c = v - 0.79 + 0.36 * ax * ax;
    if (v > 0.2) {
      add(smax(egg(x, v - 0.72, n - 0.02, 0.86, 0.36, 0.52), -c, 0.05), 2);
      if (near(ax, v, n, 0.78, 0.82, 0.2, 0.5)) add(box(ax - 0.78, v - 0.82, n - 0.2, 0.25, 0.24, 0.36, 0.11), 2);
      add(smax(egg(x, v - 0.3, n - 0.12, 1.08, 0.8, 0.68), abs(c) - 0.115, 0.09), 1);
      if (dist() < 0.1 && c > -0.14) swell(0.025 * (noise(x * 10, v * 10, n * 10, 3) - 0.5));
    }
    if (n > 0.1) {
      melt(box(x, v - 0.18, n - 0.5, 0.42, 0.4, 0.3, 0.25), 0.05, 7);
      if (n > 0.6 && v > -0.3) {
        paint(min(line(x, v, 0, 0.42, 0, 0.0, 0.028), line(ax, v, 0, 0.02, 0.09, -0.05, 0.028), line(ax, v, 0.07, 0.5, 0.15, 0.47, 0.035)), 5);
        add(min(egg(x - 0.2, v - 0.32, n - 0.78, 0.11, 0.12, 0.08), limb(x, v, n, 0.19, 0.36, 0.78, 0.13, 0.49, 0.74, 0.07, 0.03)), 10);
      }
      if (v > 0.3) add(limb(ax, v, n, 0.47, 0.49, 0.6, 0.63, 0.43, 0.53, 0.06, 0.05), 5);
      if (v < 0) {
        // Belly in the jacket, collar, arms, and the soles of its feet.
        melt(egg(x, v + 0.62, n - 0.22, 0.62, 0.36, 0.3), 0.08, 2);
        if (n > 0.3 && dist() < 0.04) paint(min(flake(x + 0.24, v + 0.52, 0.13), flake(x - 0.22, v + 0.68, 0.17), flake(x + 0.3, v + 0.8, 0.11)), 1);
        add(limb(ax, v, n, 0, -0.45, 0.5, 0.36, -0.28, 0.52, 0.055), 1);
        add(egg(x, v + 0.57, n - 0.52, 0.09, 0.09, 0.05), 1);
        add(limb(ax, v, n, 0.86, -0.32, 0.3, 0.5, -0.32, 0.5, 0.14), 0);
        add(limb(ax, v, n, 0.7, -0.24, 0.42, 0.7, -0.44, 0.42, 0.13, 0.12), 1);
        add(egg(ax - 0.4, v + 0.3, n - 0.58, 0.14, 0.17, 0.14), 7);
        if (near(ax, v, n, 0.76, -0.7, 0.42, 0.4)) {
          const t = every(ax - 0.76, 3, 0.15), q = v + 0.5 + 2 * (ax - 0.76) ** 2;
          add(egg(ax - 0.76, v + 0.72, n - 0.38, 0.23, 0.27, 0.17), 0);
          add(egg(ax - 0.76, v + 0.8, n - 0.53, 0.13, 0.11, 0.05), 7);
          add(ball(t, q, n - 0.46, 0.1), 7);
          add(ball(t, q, n - 0.55, 0.04), 1);
        }
      }
    }
  }
  return dist();
};

// Oink Oink: a cross-looking pig with rosy cheeks, a Santa hat over one eye and a striped scarf.
const OINK_EAR = [0.62, 0.66, 0.66, 0.94, 1.0, 1.0, 0.98, 0.72, 0.9, 0.44];
const festiveOink = (x, y, z) => {
  const ax = abs(x), [v, n] = lean(y, z);
  begin();
  const b = block(x, y, z, n, 0.92, 1.32, 0.24);
  if (b > 0.75) return b - 0.45;
  add(b, 0);
  snowy(x, y, z);
  if (n > -0.5) {
    const c = v - 0.68 + 0.42 * ax * ax;
    melt(egg(x, v - 0.16, n - 0.16, 1.0, 0.56, 0.48), 0.06, 4);
    if (v > 0) {
      add(smax(egg(x, v - 0.56, n - 0.06, 0.92, 0.52, 0.52), -c, 0.05), 2);
      add(smax(egg(x, v - 0.2, n - 0.12, 1.06, 0.74, 0.62), abs(c) - 0.075, 0.07), 1);
      if (near(ax, v, n, 0.82, 0.74, 0.2, 0.42)) {
        const e = poly(ax, v, OINK_EAR) - 0.04;
        add(smax(e, abs(n - 0.2 - 0.4 * (ax - 0.8)) - 0.1, 0.06), 4);
        if (n > 0.2) paint(max(e + 0.09, -c), 8);
      }
      add(ball(x - 0.68, v - 0.56, n - 0.62, 0.17), 1);
    }
    if (n > 0.2) {
      if (v > -0.2) {
        add(limb(ax, v, n, 0.23, 0.32, 0.64, 0.42, 0.42, 0.6, 0.065, 0.025), 5);
        add(egg(ax - 0.25, v - 0.5, n - 0.6, 0.07, 0.05, 0.05), 8);
        add(smax(disc(x, v - 0.08, 0.32, 0.26), abs(n - 0.6) - 0.22, 0.1), 7);
        carve(egg(ax - 0.11, v - 0.08, n - 0.86, 0.055, 0.12, 0.12), 0.03, 7);
        const p = disc(ax - 0.66, v - 0.04, 0.175);
        raise(p, 0.03, 8);
        if (p < 0 && n > 0.3 && dist() < 0.04) paint(line(every(ax - 0.66 - 0.3 * (v - 0.04), 3, 0.11), v, 0, 0, 0, 0.09, 0.02), 1);
      }
      if (v < 0) {
        // Belly, the scarf with its knot, the arms and the soles.
        melt(egg(x, v + 0.72, n - 0.2, 0.42, 0.34, 0.22), 0.06, 4);
        const s = every(ax - 0.69, 4, 0.24);
        add(smax(egg(x, v + 0.38, n - 0.14, 1.08, 0.3, 0.52), -v - 0.6, 0.05), abs(s) < 0.055 ? 3 : 1);
        add(limb(x, v, n, 0.06, -0.3, 0.62, 0.1, -0.52, 0.62, 0.17), 3);
        add(box(x - 0.13, v + 0.7, n - 0.5, 0.17, 0.2, 0.09, 0.05), 3);
        add(box(x - 0.13, v + 0.93, n - 0.46, 0.17, 0.06, 0.09, 0.03), 1);
        if (near(ax, v, n, 0.72, -0.4, 0.5, 0.48)) {
          add(limb(ax, v, n, 0.9, -0.42, 0.34, 0.76, -0.4, 0.48, 0.2), 0);
          add(limb(ax, v, n, 0.73, -0.4, 0.5, 0.69, -0.4, 0.54, 0.19), 1);
          add(limb(ax, v, n, 0.6, -0.38, 0.6, 0.46, v > -0.36 ? -0.27 : -0.42, 0.66, 0.14, 0.08), 7);
        }
        add(egg(ax - 0.68, v + 0.78, n - 0.34, 0.24, 0.27, 0.16), 1);
        add(smax(egg(ax - 0.66, v + 0.78, n - 0.44, 0.185, 0.25, 0.14), 0.045 - hypot(ax - 0.66, v + 0.52), 0.05), 7);
      }
    }
  }
  return dist();
};
// Toro: a shiba licking a lollipop, eyes squeezed shut, a thumb up and a snowflake on its belly.
const TORO_MASK = [0, 0.72, 0.72, 0.72, 0.62, 0.36, 0.44, 0.08, 0.36, -0.14, 0.18, -0.2, 0, -0.13, -0.18, -0.2, -0.36, -0.14, -0.44, 0.08, -0.62, 0.36, -0.72, 0.72];
const TORO_EAR = [0.6, 0.76, 0.76, 0.98, 1.0, 1.02, 1.02, 0.56];
const festiveToro = (x, y, z) => {
  const ax = abs(x), [v, n] = lean(y, z);
  begin();
  const b = block(x, y, z, n, 0.92, 1.34, 0.26);
  if (b > 0.75) return b - 0.45;
  add(b, 0);
  snowy(x, y, z);
  if (n > -0.5) {
    const c = v - 0.76 + 0.4 * ax * ax;
    if (v > 0.1) {
      add(smax(egg(x, v - 0.58, n - 0.04, 0.96, 0.5, 0.5), -c, 0.05), 2);
      if (near(ax, v, n, 0.82, 0.78, 0.15, 0.45)) {
        const e = poly(ax, v, TORO_EAR) - 0.03;
        add(smax(e - 0.05, abs(n - 0.08) - 0.12, 0.06), 1);
        add(smax(e, abs(n - 0.18) - 0.12, 0.06), 6);
        if (n > 0.1) carve(max(e + 0.1, 0.24 - n), 0.02, 1);
      }
      if (abs(c) < 0.3) add(smax(egg(x, v - 0.2, n - 0.12, 1.04, 0.76, 0.6), abs(c) - 0.075, 0.07), 1);
    }
    if (n > 0.1) {
      if (v > -0.6) {
        // Fat white cheeks and the yellow mask between them.
        melt(egg(ax - 0.52, v - 0.02, n - 0.26, 0.52, 0.47, 0.4), 0.1, 1);
        if (near(x, v, n, 0, 0.15, 0.35, 0.8)) {
        const m = dist() < 0.3 ? poly(x, v, TORO_MASK) - 0.02 : 9;
        add(smax(smax(m, egg(x, v - 0.24, n - 0.3, 0.9, 0.72, 0.4), 0.06), c, 0.03), 6);
        melt(egg(ax - 0.16, v + 0.03, n - 0.56, 0.22, 0.16, 0.16), 0.08, 6);
        add(egg(ax - 0.3, v - 0.42, n - 0.62, 0.19, 0.17, 0.09), 1);
        add(limb(ax, v, n, 0.14, 0.2, 0.74, 0.48, 0.37, 0.68, 0.03, 0.065), 5);
        add(egg(x, v - 0.06 - 0.3 * abs(x), n - 0.72, 0.13, 0.08, 0.08), 5);
        add(limb(x, v, n, 0.02, -0.2, 0.6, -0.04, -0.4, 0.6, 0.11, 0.1), 8);
        }
      }
      if (v < 0) {
        const r = hypot(x - 0.2, v + 0.42);
        add(smax(r - 0.23, abs(n - 0.7) - 0.07, 0.04), abs(r - 0.17) < 0.022 || abs(r - 0.095) < 0.02 || r < 0.03 ? 1 : 3);
        add(egg(x, v + 0.8, n - 0.24, 0.4, 0.3, 0.16), 1);
        if (n > 0.2 && dist() < 0.04) paint(flake(x, v + 0.8, 0.18, 0.026), 2);
        // Sleeves, cuffs, a thumb up on the left and a fist on the right, and the soles.
        if (near(ax, v, n, 0.74, -0.45, 0.44, 0.45)) {
          add(limb(ax, v, n, 0.9, -0.44, 0.3, 0.84, -0.48, 0.42, 0.19), 2);
          add(limb(ax, v, n, 0.8, -0.5, 0.42, 0.75, -0.51, 0.48, 0.2), 1);
          add(egg(ax - 0.62, v + 0.52, n - 0.54, 0.17, 0.2, 0.16), 6);
          if (x < 0) add(limb(ax, v, n, 0.6, -0.4, 0.56, 0.56, -0.22, 0.56, 0.095, 0.075), 6);
        }
        if (!near(ax, v, n, 0.79, -0.79, 0.36, 0.4)) return dist();
        add(egg(ax - 0.8, v + 0.82, n - 0.32, 0.25, 0.28, 0.15), 1);
        add(egg(ax - 0.78, v + 0.83, n - 0.4, 0.2, 0.23, 0.15), 6);
        add(ball(every(ax - 0.78, 3, 0.13), v + 0.64, n - 0.46, 0.095), 6);
        const p = ax - 0.78, q = v + 0.86;
        if (n > 0.4) paint(max(hypot(p, q - 0.6 * abs(p)) - 0.085, 0.4 - n), 1);
      }
    }
  }
  return dist();
};

// Cro Cro: a fat crocodile with hats on its brows and headphones, a snowman in one claw and a candy cane in the other.
const CRO_CANE = [0.5, -0.02, 0.62, 0.095, 0.62, -0.06, 0.62, 0.095, 0.8, 0.0, 0.56, 0.095, 0.88, 0.16, 0.52, 0.095, 0.84, 0.32, 0.5, 0.095, 0.7, 0.4, 0.5, 0.09, 0.6, 0.34, 0.52, 0.08];
const festiveCro = (x, y, z) => {
  const ax = abs(x), [v, n] = lean(y, z);
  begin();
  const b = block(x, y, z, n, 0.9, 1.3, 0.16);
  if (b > 0.85) return b - 0.55;
  add(b, 0);
  if (ax > 0.7 && n < 0.3 && z < 0.8 && b < 0.04) { paint(max(z - 0.74, 0.14 - z), 2); if (z > 0.64) paint(0.64 - z, 1); snowy(x, y, z); }
  if (n > -0.6) {
    // Headphones.
    if (v > 0.3) {
      add(smax(egg(x, v - 0.4, n + 0.16, 1.08, 0.72, 0.3), 0.72 - v - 0.2 * ax, 0.05), 2);
      if (ax > 0.7) {
      const p = hypot(v - 0.6, n) * 0.95, side = ax - 1.0;
      add(smax(p - 0.29, abs(side) - 0.1, 0.05), p < 0.2 ? 1 : 2);
      if (side > 0 && p < 0.25 && dist() < 0.04) paint(min(limb(v, n, 0, 0.52, -0.05, 0, 0.7, -0.05, 0, 0.03), limb(v, n, 0, 0.5, 0.07, 0, 0.7, 0.09, 0, 0.03), limb(v, n, 0, 0.7, -0.05, 0, 0.7, 0.09, 0, 0.04), hypot(v - 0.5, n + 0.02) - 0.055, hypot(v - 0.48, n - 0.1) - 0.055) - 0.012, 2);
      }
    }
    // Cream cheeks and throat under a green face.
    if (v > -0.55) {
      melt(egg(x, v + 0.04, n - 0.18, 1.0, 0.42, 0.48), 0.08, 9);
      melt(egg(ax - 0.4, v - 0.46, n - 0.24, 0.54, 0.33, 0.38), 0.05, 0);
    }
    if (n > 0.1) {
      if (v > 0 && near(ax, v, n, 0.5, 0.6, 0.45, 0.62)) {
        add(egg(ax - 0.52, v - 0.38, n - 0.48, 0.32, 0.23, 0.2), 1);
        if (n > 0.5 && dist() < 0.04) paint(disc(ax - 0.48, v - 0.38, 0.055, 0.19), 5);
        // Brows, then horns and the two hats.
        if (near(ax, v, n, 0.5, 0.78, 0.45, 0.55)) {
        add(limb(ax, v, n, 0.16, 0.42, 0.66, 0.84, 0.64, 0.38, 0.09, 0.07), 0);
        add(limb(ax, v, n, 0.24, 0.6, 0.5, 0.4, 0.92, 0.6, 0.15, 0.03), 7);
        const w = ax - 0.6;
        add(limb(w, v, n, 0, 0.72, 0.28, sign(x) * -0.12, 1.02, 0.34, 0.19, 0.06), 2);
        add(hypot(hypot(w, (n - 0.28) * 0.9) - 0.16, v - 0.68) - 0.065, 1);
        add(ball(w + sign(x) * 0.2, v - 0.98, n - 0.4, 0.095), 1);
        }
      }
      if (v < 0.5 && near(x, v, n, 0, 0, 0.55, 0.85)) {
        // The snout with its teeth.
        melt(egg(x, v - 0.04, n - 0.58, 0.52, 0.24, 0.32), 0.1, 0);
        melt(egg(ax - 0.2, v - 0.14, n - 0.8, 0.14, 0.13, 0.13), 0.08, 0);
        carve(egg(ax - 0.21, v - 0.15, n - 0.94, 0.06, 0.06, 0.09), 0.02, 5);
        add(min(limb(ax, v, n, 0.2, -0.1, 0.78, 0.2, -0.24, 0.8, 0.06, 0.02), limb(ax, v, n, 0.38, -0.05, 0.68, 0.4, -0.18, 0.7, 0.06, 0.02)), 1);
        melt(egg(x, v + 0.24, n - 0.46, 0.36, 0.17, 0.24), 0.04, 9);
      }
      if (v < 0.6 && near(x, v, n, 0.7, 0.16, 0.54, 0.4)) add(tube(x, v, n, CRO_CANE), sin(15 * atan2(v - 0.14, x - 0.66)) > 0 ? 2 : 1);
      if (v < 0) {
        // Belly in folds, legs, arms and claws.
        melt(egg(x, v + 0.66, n - 0.2, 0.46, 0.46, 0.4 + 0.035 * sin(20 * (v - 0.3 * x * x))), 0.04, 9);
        if (near(ax, v, n, 0.76, -0.82, 0.25, 0.42)) {
        melt(egg(ax - 0.74, v + 0.78, n - 0.2, 0.3, 0.3, 0.3), 0.06, 0);
        add(limb(every(ax - 0.78, 3, 0.16), v, n, 0, -0.92, 0.44, 0, -1.0, 0.48, 0.09, 0.05), 1);
        }
        if (!near(ax, v, n, 0.56, -0.42, 0.55, 0.62)) return dist();
        add(limb(ax, v, n, 0.92, -0.42, 0.22, 0.84, -0.42, 0.36, 0.2), 2);
        add(limb(ax, v, n, 0.82, -0.36, 0.44, 0.78, -0.35, 0.48, 0.19), 1);
        add(egg(ax - 0.74, v + 0.3, n - 0.56, 0.16, 0.17, 0.15), 0);
        if (x > 0) add(limb(x, every(v + 0.24, 3, 0.12), n, 0.66, 0, 0.66, 0.54, 0, 0.72, 0.065, 0.045), 1);
        else {
          // The snowman.
          add(ball(x + 0.34, v + 0.62, n - 0.6, 0.27), 1);
          add(ball(x + 0.44, v + 0.27, n - 0.68, 0.19), 1);
          add(hypot(hypot(x + 0.42, n - 0.66) - 0.15, v + 0.43 + 0.2 * (x + 0.42)) - 0.06, 2);
          add(limb(x, v, n, -0.48, -0.46, 0.84, -0.5, -0.64, 0.82, 0.05, 0.06), 2);
          if (n > 0.7 && dist() < 0.1) {
            paint(min(hypot(abs(x + 0.44) - 0.075, v + 0.22) - 0.035, hypot(x + 0.32, every(v + 0.65, 3, 0.15)) - 0.045, max(abs(hypot(x + 0.44, v + 0.25) - 0.11) - 0.022, v + 0.3)), 5);
            add(limb(x, v, n, -0.44, -0.27, 0.86, -0.42, -0.28, 0.93, 0.035, 0.02), 2);
          }
          add(limb(x, every(v + 0.44, 3, 0.12), n, -0.7, 0, 0.68, -0.58, 0, 0.8, 0.065, 0.045), 1);
        }
      }
    }
  }
  return dist();
};

// Succubus: a laughing horned face in a fur-edged hood, green hair, a gold bow over her brow and another at her chin.
const SUC_HOOD = [0, 0.8, 0.5, 0.74, 0.72, 0.5, 0.74, 0.1, 0.84, -0.2, 0.78, -0.54, 0.5, -0.76, 0, -0.86, -0.5, -0.76, -0.78, -0.54, -0.84, -0.2, -0.74, 0.1, -0.72, 0.5, -0.5, 0.74];
const SUC_FACE = [0, 0.6, 0.5, 0.6, 0.53, 0.14, 0.46, -0.24, 0.24, -0.54, 0, -0.64, -0.24, -0.54, -0.46, -0.24, -0.53, 0.14, -0.5, 0.6];
const SUC_LASH = [0.08, 0.06, 0.18, 0.2, 0.4, 0.3, 0.6, 0.41, 0.54, 0.24, 0.49, 0.1, 0.32, 0.01, 0.18, -0.01];
const SUC_WHITE = [0.13, 0.08, 0.23, 0.17, 0.5, 0.27, 0.45, 0.12, 0.3, 0.045, 0.18, 0.035];
const SUC_MOUTH = [-0.33, -0.12, -0.16, -0.19, 0, -0.2, 0.16, -0.19, 0.33, -0.12, 0.29, -0.3, 0.16, -0.45, -0.16, -0.45, -0.29, -0.3];
/** A bow lying in the frame round (0, cv), w wide to each side. */
const ribbon = (ax, v, n, cv, h, w) => { add(smax(poly(ax, v - cv, [0, 0.06, w * 0.8, 0.36 * w, w, 0.1 * w, w * 0.9, -0.4 * w, 0, -0.06]) - 0.03, abs(n - h + 0.3 * ax * ax) - 0.1 + 0.02 * sin(ax * 34), 0.08), 6); add(egg(ax, v - cv, n - h - 0.03, 0.1, 0.12, 0.12), 6); };
const festiveSuccubus = (x, y, z) => {
  const ax = abs(x), [v, n] = lean(y, z);
  begin();
  const b = block(x, y, z, n, 0.94, 1.34, 0.34);
  if (b > 0.85) return b - 0.55;
  add(b, 0);
  snowy(x, y, z);
  if (ax > 0.8 && z > 0.6) add(limb(ax, y, z, 0.84, -0.12, 1.22, 0.95, 0.5, 0.9, 0.07), 1);
  if (n > -0.2) {
    const h = poly(x, v, SUC_HOOD);
    add(smax(h - 0.12, abs(n - 0.34) - 0.13, 0.09), 1);
    carve(max(h, 0.24 - n), 0.03, 3);
    if (v > 0.4 && b < 0.6) {
      // Horns out of tufts of fur, ringed.
      add(egg(ax - 0.58, v - 0.7, n - 0.38, 0.27, 0.24, 0.2), 1);
      const q = tube(ax, v, n, [0.56, 0.72, 0.44, 0.2, 0.72, 0.8, 0.56, 0.18, 0.82, 0.88, 0.6, 0.13, 0.83, 0.99, 0.57, 0.085, 0.79, 1.07, 0.53, 0.045]);
      add(q, abs(every(ax * 0.75 + v * 0.75 - 1.3, 5, 0.12)) < 0.018 ? 1 : 2);
      ribbon(ax, v, n, 0.86, 0.46, 0.34);
    }
    if (n > 0.1 && h < 0.1) {
      // Hair in strands, the face, then the fringe over it.
      melt(smax(h + 0.04, abs(n - 0.32) - 0.12 - 0.02 * sin(ax * 40 + 5 * v), 0.12), 0.02, 3);
      const f = poly(x, v, SUC_FACE);
      add(smax(smax(f - 0.03, egg(x, v - 0.02, n - 0.18, 0.74, 0.82, 0.5), 0.08), -n, 0.05), 4);
      if (v > 0.3) add(smax(smax(rect(x, v - 0.6, 0.66, 0.2 - 0.06 * ax, 0.05), egg(x, v - 0.1, n - 0.2, 0.86, 0.9, 0.58 + 0.012 * sin(x * 30)), 0.05), 0.2 - n, 0.05), 3);
      melt(limb(ax, v, n, 0.6, -0.04, 0.38, 0.44, -0.17, 0.56, 0.09, 0.03), 0.02, 3);
      melt(limb(ax, v, n, 0.58, -0.46, 0.34, 0.32, -0.45, 0.52, 0.12, 0.03), 0.02, 3);
      if (n > 0.4 && f < 0.05 && dist() < 0.25) {
        raise(poly(ax, v, SUC_LASH), 0.03, 5, 0.03);
        const w = poly(ax, v, SUC_WHITE);
        paint(w, 1); paint(max(w, hypot(ax - 0.27, v - 0.11) - 0.115), 3); paint(max(w, hypot(ax - 0.25, v - 0.08) - 0.065), 5);
        raise(line(ax, v, 0.1, 0.27, 0.22, 0.37, 0.035), 0.03, 5, 0.03);
        melt(egg(x, v - 0.0, n - 0.68, 0.07, 0.1, 0.09), 0.07, 4);
        // The mouth: two rows of teeth with fangs, and a long tongue with a heart on it.
        const m = poly(x, v, SUC_MOUTH) - 0.02;
        if (m < 0.1) {
          carve(max(m, 0.42 - n), 0.02, 5);
          add(max(m, abs(v + 0.2 - 0.6 * x * x) - 0.035, n - 0.62), 1);
          add(limb(ax, v, n, 0.17, -0.2, 0.58, 0.17, -0.31, 0.6, 0.045, 0.015), 1);
          add(max(m, abs(v + 0.44 - 1.3 * x * x) - 0.03, n - 0.56), 1);
        }
        add(limb(x, v, n, 0, -0.36, 0.52, 0.04, -0.52, 0.66, 0.12, 0.08), 2);
        if (n > 0.56) paint(hypot(x - 0.02, v + 0.4 - 0.6 * abs(x - 0.02)) - 0.045, 3);
      }
    }
    if (v < -0.5) ribbon(ax, v, n, -0.78, 0.48, 0.42);
  }
  return dist();
};
found('zuno-festive-season', 'body white red green skin black gold brown pink cream lime', {}, festiveCat, {
  step: 0.6,
  shapes: {
    capy: { map: festiveCapy, step: 0.6, of: (name) => name === 'Capy Capy' },
    oink: { map: festiveOink, step: 0.6, of: (name) => name === 'Oink Oink' },
    toro: { map: festiveToro, step: 0.6, of: (name) => name === 'Toro Toro' },
    cro: { map: festiveCro, step: 0.55, of: (name) => name === 'Cro Cro' },
    succubus: { map: festiveSuccubus, step: 0.55, of: (name) => name === 'Succubus' },
  },
  list: [
    ['Zuno Cat', { body: '#d3262a', white: '#f3f3f3', red: '#dc2a24', green: '#1f8a3c', skin: '#a19d90', black: '#22242a', gold: '#d3bd7c' }],
    ['Capy Capy', { body: '#c58416', white: '#f3f3f3', red: '#d3262a', black: '#231d1e', brown: '#6a4232', lime: '#79c21c' }],
    ['Oink Oink', { body: '#d3262a', white: '#f3f3f3', red: '#d3262a', green: '#149040', skin: '#f6b5a4', black: '#232228', brown: '#ea857a', pink: '#e2557e' }],
    ['Toro Toro', { body: '#d3262a', white: '#f3f3f3', red: '#d3262a', green: '#128a46', black: '#232228', gold: '#f0ab22', pink: '#ea7690' }],
    ['Cro Cro', { body: '#11803a', white: '#f3f3f3', red: '#d3262a', black: '#232228', brown: '#bd721a', cream: '#efd28c' }],
    ['Succubus', { body: '#d3262a', white: '#f3f3f3', red: '#e02c30', green: '#148a3c', skin: '#fbe0c6', black: '#232228', gold: '#c98318' }],
  ],
});
