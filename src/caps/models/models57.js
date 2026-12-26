// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, pointEar, paw } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models56.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Coconut Keycaps: Max -----------------------------------------------------------------------
// A dog hanging over the edge of the key: the head is the whole cap, with a panting tongue, thick
// ears at the corners and both front paws up beside the chin.

model('41bbfdeb', 'Coconut Keycaps', 'Max', 'body mask blaze ear inner eye nose mouth tongue paw claw', { mask: 'body', blaze: 'body', ear: 'mask', paw: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.2, 0.36, 0.26), 0);
  if (dist() > 0.75) return dist() - 0.5;
  if (n > -0.3) {
    melt(egg(x, v - 0.08, n - 0.08, 0.9, 0.92, 0.42), 0.12, 0);
    // The cap of darker fur, split by the blaze.
    if (dist() < 0.05) {
      paint(max(0.02 - v + 0.5 * max(0, 0.24 - ax) - 0.34 * smooth(0.5, 0.95, ax), -n - 0.2), 1);
      if (n > 0) paint(max(ax - 0.13 - 0.1 * smooth(0.5, 0.1, v), -v), 2);
    }
  }
  if (dist() < 0.06 && (ax > 0.55 || n < 0.3)) {
    const a = atan2(x, v), r = hypot(x, v);
    swell(0.05 * smooth(0.55, 0.85, max(ax, 0.9 - n * 2)) * (noise(a * 15 + noise(x * 4, v * 4, z * 4, 3) * 2, r * 5, n > 0 ? 1 : z * 5, 7) - 0.45));
  }
  // Ears: thick rims, tips leaning out.
  const eu = ax - 0.73, ew = v - 0.8, p = eu * 0.9 - ew * 0.43, q = ew * 0.9 + eu * 0.43;
  const e = smax(smax(smax(p * 0.88 + q * 0.47, -p * 0.88 + q * 0.47, 0.1) - 0.23, -q - 0.27, 0.1), abs(n - 0.18) - 0.13, 0.08);
  melt(e, 0.05, 3);
  if (n > 0.1) carve(max(smax(abs(p) * 0.88 + q * 0.47 - 0.1, -q - 0.16, 0.06), 0.23 - n), 0.03, 4);
  if (n > 0) {
    // Muzzle, cheeks, nose.
    melt(egg(ax - 0.16, v + 0.46, n - 0.5, 0.27, 0.2, 0.22), 0.14, 2);
    melt(egg(x, v + 0.3, n - 0.48, 0.2, 0.26, 0.24), 0.14, 2);
    add(egg(x, v + 0.32, n - 0.72, 0.15, 0.1, 0.09), 6);
    // Open mouth, tongue out over the edge.
    carve(egg(x, v + 0.76, n - 0.52, 0.32, 0.18, 0.24), 0.04, 7);
    carve(tube(ax, v, n, [0, -0.44, 0.72, 0.02, 0.1, -0.56, 0.7, 0.022, 0.34, -0.55, 0.58, 0.02]), 0.03, 2);
    add(tube(x, v, n, [0, -0.7, 0.5, 0.16, 0, -0.88, 0.54, 0.185, 0.01, -1.0, 0.45, 0.165]), 8);
    if (material() === 8) carve(limb(x, v, n, 0, -0.66, 0.68, 0.01, -1.05, 0.7, 0.03), 0.03, 8);
    // Eyes.
    const ey = ball(ax - 0.42, v - 0.14, n - 0.45, 0.145);
    carve(ey - 0.03, 0.03);
    add(ey, 5);
  }
  // Paws.
  const pw = egg(ax - 0.82, v + 0.74, n - 0.34, 0.33, 0.29, 0.3);
  if (pw < 0.3) {
    add(pw, 9);
    if (material() === 9 && v < -0.7 && n > 0.2) carve(limb(abs(ax - 0.82) - 0.1, v, n, 0, -0.78, 0.7, 0, -1.05, 0.44, 0.02), 0.04, 9);
    for (const a of [0.64, 0.82, 1.0]) add(ball(ax - a, v + 1.02, n - 0.32, 0.055), 10);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a', nose: '#17151a', mouth: '#a83848', tongue: '#f0607a', inner: '#f2efe9', claw: '#1b191d' } });

// --- CYSM: Yule Blank -------------------------------------------------------------------------------
// A tall plain blank with a Christmas tree on top that is only suggested: a star, three swags of
// ribbon and a handful of baubles.

const yuleblankRope = [[-0.62, -0.13, -0.1, -0.15, 0.32, 0.05, 0.6, 0.42], [-0.62, -0.24, -0.08, -0.32, 0.3, -0.3, 0.62, -0.2], [-0.62, -0.58, -0.02, -0.56, 0.38, -0.42, 0.62, -0.28]];
const yuleblankBall = [[-0.42, 0.01, 3], [0.46, 0.07, 3], [0.22, -0.1, 4], [-0.15, -0.44, 4], [0.38, -0.58, 3]];

model('3c512b4d', 'CYSM', 'Yule Blank', 'body star rope bauble light', { light: 'bauble' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0, 1.08), 0);
  if (z > 0.95) {
    const w = y - 0.04, h = z - 1.08;
    for (const p of yuleblankRope) add(min(limb(x, w, h, p[0], p[1], 0.02, p[2], p[3], 0.02, 0.04), limb(x, w, h, p[2], p[3], 0.02, p[4], p[5], 0.02, 0.04), limb(x, w, h, p[4], p[5], 0.02, p[6], p[7], 0.02, 0.04)), 2);
    for (const [a, b, m] of yuleblankBall) add(ball(x - a, w - b, h - 0.02, 0.088), m);
    // The star swells towards its middle.
    const u = x + 0.04, t = w - 0.38, s = (2 * PI) / 5;
    let a = atan2(u, t) - 0.06;
    a -= s * round(a / s);
    const r = hypot(u, t), k = r * cos(a), l = r * abs(sin(a));
    add(smax((l + 0.42 * k - 0.145) * 0.9, max(k - 0.36, h - 0.14 + 0.26 * l + 0.18 * r, -h - 0.05), 0.05), 1);
  }
  return dist();
}, { step: 0.75 });

// --- DeagCaps: Biine -----------------------------------------------------------------------------------
// A horned lump of a creature whose front is split open from brow to belly: a net of ribs with the
// inside showing through, narrow eyes to the sides and two stubby arms.

const biineHoles = [[0.02, 0.92, 0.26, 0.05], [-0.13, 0.72, 0.16, 0.07], [0.2, 0.73, 0.1, 0.06], [0.02, 0.47, 0.3, 0.11], [-0.1, 0.18, 0.19, 0.1], [0.22, 0.22, 0.08, 0.075], [0.02, -0.07, 0.3, 0.08], [-0.17, -0.29, 0.12, 0.07], [0.15, -0.3, 0.13, 0.07], [0, -0.51, 0.27, 0.075], [-0.02, -0.73, 0.32, 0.065]];

model('41a03fc7', 'DeagCaps', 'Biine', 'body inner bib horn eye ring cheek', { bib: 'body', horn: 'body', ring: 'body', cheek: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.97, 0.36, 1.2, 0.42, 0.3), 0);
  if (dist() > 0.75) return dist() - 0.5;
  if (n > -0.1) {
    // Stub arms hang from the sides of the belly.
    melt(tube(ax, v, n, [0.84, -0.12, 0.32, 0.1, 0.72, -0.24, 0.38, 0.1, 0.64, -0.4, 0.38, 0.09]), 0.05, 0);
    if (ax < 0.8) {
      const b = dist();
      // White over the lower ribs, torn at the edge.
      melt(smax(abs(ax - 0.36 - 0.03 * sin(v * 14)) - 0.03, max(b - 0.03, v - 0.95, -0.85 - v), 0.03), 0.04, 0);
      const t = max(abs(x + 0.02) - 0.42 - 0.2 * smooth(-0.02, -0.36, v) + 0.14 * smooth(-0.55, -0.85, v) - 0.03 * sin(v * 17), v + 0.02 + 0.04 * sin(x * 9 + 1), -0.88 - v - 0.03 * sin(x * 9));
      melt(smax(t * 0.8, b - 0.05, 0.06), 0.02, 2);
      let d = 9;
      for (const [a, c, p, q] of biineHoles) d = min(d, rect(x - a, v - c - 0.35 * (x - a) * (x - a) - 0.08 * (x - a) * sign(c - 0.3), p, q, q));
      carve(max(d, -b - 0.13), 0.045);
      paint(max(d - 0.005, b + 0.05), 1);
    }
    // Eyes: slits, the one on the right outlined.
    const b = dist(), er = smax(disc(ax - 0.62, v - 0.25, 0.17, 0.28), abs(ax - 0.62) * 0.9 + abs(v - 0.25) * 0.5 - 0.145, 0.03);
    if (x > 0) add(smax(er, b - 0.03, 0.02), 5);
    add(smax(disc(ax - 0.62, v - 0.25, 0.09, 0.155), b - 0.045, 0.02), 4);
    add(smax(disc(ax - 0.8, v + 0.04, 0.1, 0.065), b - 0.035, 0.03), 6);
  }
  // Horns: a turned base, the tip bent up and out.
  const h = tube(ax, y, z, [0.68, 0.42, 1.06, 0.29, 0.8, 0.46, 1.26, 0.22, 0.94, 0.48, 1.45, 0.125, 1.0, 0.44, 1.7, 0.005]);
  if (h < 0.3) {
    add(h, 3);
    if (material() === 3 && dist() < 0.05) swell(-0.025 * smooth(0.88, 1, abs(sin((z + 0.35 * ax - 0.12 * y) * 9.5))) * smooth(1.46, 1.3, z));
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1a181c' } });

// --- Doohickeys: Baby Ghost ----------------------------------------------------------------------------
// A small ghost lying on top of a plain key: two little arms up, the tail flicked out to the left.

const babyghostArms = [-0.3, 0.12, -0.58, 0.44, -0.24, 0.5, 0.24, 0.5, 0.52, 0.48, 0.42, 0.12], babyghostTail = [-0.2, -0.62, -0.5, -0.46, -0.61, -0.16, -0.4, -0.27, -0.2, -0.16];

model('a0a854de', 'Doohickeys', 'Baby Ghost', 'body top ghost eye pupil mouth tooth', { top: 'body', ghost: 'body', eye: 'body', pupil: 'body', mouth: 'body', tooth: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0, 0.98), 0);
  if (z > 0.8) {
    const w = y - 0.04, h = z - 0.98;
    paint(max(rect(x, w, 0.68, 0.68, 0.16), 0.9 - z), 1);
    let d = smin(disc(x + 0.02, w - 0.29, 0.4, 0.37), disc(x - 0.03, w + 0.22, 0.51, 0.44), 0.2);
    d = smin(d, poly(x, w, babyghostArms) - 0.02, 0.05);
    d = smin(d, poly(x, w, babyghostTail) - 0.02, 0.06);
    add(smax(d * 0.9, h - 0.17, 0.2), 2);
    // Eyes stand out, the mouth hangs open to one side.
    const e = x + 0.03, el = hypot(abs(e) - 0.2, w - 0.36);
    add(smax(el - 0.115, h - 0.2, 0.05), 3);
    add(smax(el - 0.062, h - 0.215, 0.02), 4);
    const mv = w - 0.15 - 0.9 * e * e, m = max(disc(e, mv, 0.15, 0.075), mv - 0.045);
    if (h > 0) { carve(max(m, 0.1 - h), 0.02, 5); add(max(m + 0.01, abs(e + 0.02) - 0.03, mv < 0 ? 0.01 - mv - 0.03 : -9, h - 0.15), 6); }
  }
  return dist();
}, { step: 0.7 });

// --- FromScratch Caps: Geoblank ----------------------------------------------------------------------
// A plain key for things set in resin: a flat plate on top, a soft shoulder round it, straight skirts.

model('5bcb8a3c', 'FromScratch Caps', 'Geoblank', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.17, 0, 0.98), 0);
  const w = y - 0.06;
  add(smax(rect(x, w, 0.61, 0.64, 0.15), abs(z - 0.92) - 0.1, 0.03), 1);
  return dist();
}, { step: 0.8 });

// --- Gooey Keys: NFT ------------------------------------------------------------------------------------
// A resin block on a cast metal foot, three fat letters standing in a trench on top, and a loop in
// front with two links of chain on it.

const nftLetters = (x, y) => min(
  rect(x + 0.6, y, 0.075, 0.3), rect(x + 0.24, y, 0.075, 0.3), line(x, y, -0.6, 0.25, -0.24, -0.25, 0.075),
  rect(x + 0.02, y, 0.075, 0.3), rect(x - 0.1, y - 0.225, 0.19, 0.075), rect(x - 0.07, y - 0.01, 0.15, 0.065),
  rect(x - 0.42, y - 0.225, 0.26, 0.075), rect(x - 0.42, y, 0.075, 0.3));

model('37a6e21e', 'Gooey Keys', 'NFT', 'body letter trench loop base chain', { letter: 'body', trench: 'body', loop: 'body', chain: 'base' }, (x, y, z) => {
  begin();
  // The foot, with a low lip round the block.
  add(smax(cap(x, y, z, 0.62, 0.02, 0, 1.3), z - 0.5, 0.03), 4);
  const b = box(x, y, z - 0.86, 0.79, 0.79, 0.42, 0.05);
  add(b, 0);
  if (z > 1.05) {
    const d = nftLetters(x, y);
    carve(max(d - 0.06, 1.14 - z), 0.01, 2);
    add(smax(d, abs(z - 1.24) - 0.16, 0.02), 1);
  }
  if (y < -0.7) {
    // Loop and links.
    add(hypot(hypot(y + 0.8, z - 0.9) - 0.14, x + 0.06) - 0.05, 3);
    const p = y + 0.96, q = z - 0.68, c1 = q * 0.64 + p * 0.77, d1 = q * 0.77 - p * 0.64;
    add(hypot(hypot(x + 0.05, c1) - 0.15, d1) - 0.045, 5);
    const g = y + 1.03, k = z - 0.38, c2 = k * 0.64 + g * 0.77, d2 = k * 0.77 - g * 0.64, u = (x - 0.05) * 0.8 + d2 * 0.6, t = d2 * 0.8 - (x - 0.05) * 0.6;
    add(hypot(hypot(u, c2) - 0.15, t) - 0.045, 5);
  }
  return dist();
}, { step: 0.65, defaults: { base: { c: '#8b8b8f', metal: true }, chain: { c: '#c4c5ca', metal: true } } });

// --- KeyCapCustoms: The Bears ----------------------------------------------------------------------------
// A square block of fur with a bear looking out of the front: small round ears on the corners, eyes
// close to a long heavy nose, tip of the tongue showing.

model('3989cb60', 'KeyCapCustoms', 'The Bears', 'body muzzle patch ear hollow eye shine nose mouth tongue hem', { muzzle: 'body', patch: 'body', ear: 'body', hollow: 'ear', hem: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.12, 1.16, 0.34, 0.16), 0);
  if (dist() > 0.75) return dist() - 0.5;
  if (dist() < 0.08) {
    // Shaggy sides, combed downwards, and a jagged hem.
    const u = n > 0.2 ? x : abs(x) > abs(y) ? y + 4 : x;
    swell((n < 0.24 ? 0.06 : 0.035) * (noise(u * 10 + 2 * noise(x * 3, y * 3, z * 3, 5), v * 3.4, 1, 6) - 0.45));
    paint(max(z - 0.16 - 0.13 * abs(sin(u * 7.5)), n - 0.6), 10);
  }
  // Ears.
  const er = hypot(ax - 0.72, v - 0.86), e = smax(er - 0.28, abs(n - 0.24) - 0.12, 0.09);
  melt(e, 0.06, 3);
  if (n > 0.2) carve(max(er - 0.16, 0.26 - n), 0.05, 4);
  if (n > 0) {
    // Brow, eye hollows, the long nose.
    melt(tube(ax, v, n, [0.16, 0.16, 0.4, 0.06, 0.26, 0.36, 0.38, 0.075, 0.48, 0.4, 0.34, 0.07, 0.66, 0.24, 0.28, 0.05]), 0.09, 0);
    melt(tube(ax, v, n, [0.72, 0.1, 0.24, 0.09, 0.66, -0.2, 0.28, 0.13, 0.5, -0.42, 0.28, 0.12]), 0.12, 0);
    const pt = disc((ax - 0.42) * 0.9 + (v - 0.1) * 0.35, (v - 0.1) * 0.9 - (ax - 0.42) * 0.35, 0.2, 0.27);
    paint(pt, 2);
    melt(egg(x, v + 0.34, n - 0.38, 0.45 - 0.17 * smooth(-0.35, 0.2, v), 0.52, 0.36), 0.14, material());
    if (dist() < 0.03) paint(max(disc(x, v + 0.42, 0.5, 0.42), -0.9 - v), 1);
    if (dist() < 0.03) paint(disc(x, v + 0.1, 0.22, 0.3), 1);
    if (dist() < 0.03) paint(pt, 2);
    add(egg(x, v + 0.28, n - 0.72, 0.29, 0.2, 0.15), 7);
    if (material() === 7) carve(ball(ax - 0.13, v + 0.33, n - 0.87, 0.045), 0.03, 7);
    carve(egg(x, v + 0.62, n - 0.64, 0.23, 0.09, 0.14), 0.03, 8);
    add(egg(x, v + 0.67, n - 0.6, 0.12, 0.12, 0.1), 9);
    const ey = ball(ax - 0.41, v - 0.14, n - 0.38, 0.14);
    carve(ey - 0.035, 0.03);
    add(ey, 5);
    add(ball(ax - 0.4 - 0.02 * sign(x), v - 0.19, n - 0.49, 0.045), 6);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', shine: '#f5f3ee', nose: '#1b191d', mouth: '#2a1a20', tongue: '#a8507e' } });

// --- Craftkey: Vorma ---------------------------------------------------------------------------------------
// An armoured owl: two round lenses under a V of long brows, a diamond crest wedged between them,
// a beak in facets and a bent plate below each eye.

const vormaBrow = [0.03, -0.24, 0.0, 0.12, 0.2, 0.36, 0.44, 0.58, 0.6, 0.94, 0.86, 0.66, 0.86, 0.4, 0.62, 0.36, 0.4, 0.3, 0.22, 0.12, 0.13, -0.16];
const vormaCrest = [0, -0.3, 0.1, -0.06, 0.23, 0.42, 0.13, 0.72, 0, 0.82], vormaGem = [0, 0.08, 0.11, 0.42, 0, 0.62];
const vormaPlate = [0.96, 0.06, 0.82, -0.16, 0.74, -0.33, 0.42, -0.36, 0.24, -0.62, 0.32, -0.88, 0.5, -0.6, 0.86, -0.56, 1.0, -0.22];
const vormaBeak = [0, -0.24, 0.14, -0.3, 0.27, -0.42, 0.2, -0.6, 0.1, -0.74, 0, -0.78];

const vormaChin = [0.46, -0.72, 0.54, -0.66, 0.86, -0.64, 0.84, -0.78, 0.5, -0.8, 0.38, -0.96, 0.34, -0.92];

model('2f852c4e', 'Craftkey', 'Vorma', 'body brow crest gem rim left right plate beak trim shell', { plate: 'brow', trim: 'body', shell: 'body', beak: 'body', right: 'left' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v - 0.08;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 1.16, 0.4, 0.1), 0);
  const b = dist();
  if (b > 0.7) return b - 0.5;
  if (b < 0.1 && n < 0.3) {
    // Panels on the sides.
    const u = ax > abs(y) ? y : x;
    raise(max(rect(u - 0.05, z - 0.42, 0.62, 0.2, 0.02), 0.1 * u - 0.1), 0.05, 10, 0.02);
    raise(poly(abs(u) - 0.1, z, [0.2, 0.0, 0.5, 0.14, 0.86, 0.14, 0.86, 0.0]), 0.08, 7, 0.02);
  }
  if (n > 0) {
    const er = hypot(ax - 0.49, w + 0.02);
    // Cheek plates, then the beak in three facets.
    raise(poly(ax, w, vormaPlate), 0.1, 7, 0.03);
    raise(poly(ax, w, vormaChin), 0.07, 9, 0.02);
    const k = poly(ax, w, vormaBeak);
    add(max(k * 0.9, b - 0.16 + 0.3 * ax - 0.1 * w, -b - 0.1), 8);
    if (k > 0.02) raise(line(ax, w, 0.34, -0.24, 0.42, -0.4, 0.05), 0.07, 9, 0.02);
    // Lenses in thick collars.
    add(hypot(er - 0.33, b - 0.05) - 0.07, 4);
    carve(max(er - 0.3, 0.02 - n), 0.02, 4);
    add(egg(ax - 0.49, w + 0.02, b + 0.05, 0.3, 0.3, 0.19), x < 0 ? 5 : 6);
    // Brows rise to horns; the crest lies over both.
    const br = poly(ax, w, vormaBrow);
    add(smax(br, b - 0.15 - 0.2 * max(0, w - 0.3), 0.06), 1);
    const cr = poly(ax, w, vormaCrest);
    add(smax(cr, b - 0.24 + 0.12 * abs(w - 0.2), 0.04), 2);
    if (b > 0) carve(max(poly(ax, w, vormaGem), 0.14 - b), 0.02, 3);
  }
  return dist();
}, { step: 0.6, defaults: { rim: '#1d1b20', gem: '#241f2a' } });

// --- Crystal Pieces: Meowster ------------------------------------------------------------------------------
// A little cat with an enormous grin, three eyes and two horns. The mane is a wall of flames that runs
// round the back of the head and down to the ground.

const meowsterUpper = [[-0.55, 0.1], [-0.42, 0.14], [-0.27, 0.19], [-0.12, 0.13], [0, 0.12], [0.12, 0.13], [0.27, 0.19], [0.42, 0.14], [0.55, 0.1]];
const meowsterLower = [[-0.46, 0.14], [-0.31, 0.2], [-0.15, 0.16], [0, 0.15], [0.15, 0.16], [0.31, 0.2], [0.46, 0.14]];

model('a47e11cd', 'Crystal Pieces', 'Meowster', 'body face flame horn ear inner eye pupil third nose tooth mouth tongue paw belly lid', { horn: 'flame', ear: 'body', third: 'eye', paw: 'face', belly: 'face', lid: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Body, chest and four paws.
  add(smax(egg(x, y + 0.02, z - 0.3, 0.86, 0.84, 0.52), -z, 0.04), 0);
  const m0 = egg(x, v - 0.12, n + 0.22, 0.98, 0.98, 0.46), h = egg(x, v - 0.02, n - 0.38, 0.79, 0.64, 0.48), far = min(dist(), m0, h);
  if (far > 0.62) return far - 0.5;
  paint(egg(x, y + 0.84, z - 0.42, 0.4, 0.4, 0.42), 14);
  add(limb(ax, y, z, 0.3, -0.72, 0.3, 0.32, -0.86, 0.12, 0.17, 0.15), 0);
  add(egg(ax - 0.33, y + 0.93, z - 0.11, 0.17, 0.19, 0.12), 13);
  add(egg(ax - 0.88, y + 0.52, z - 0.11, 0.17, 0.24, 0.12), 13);
  // Mane.
  const mw = v - 0.1, ma = atan2(x, mw), mr = hypot(x, mw);
  if (mr > 0.4 || n < 0.1) {
    melt(m0, 0.04, 2);
    if (m0 > 0.4 || n > 0.5) add(max(m0 - 0.28, 0.1), 2);
    else for (const [s0, off, R0, R1, h0, h1, r] of [[0.46, 0, 0.72, 1.12, -0.12, -0.08, 0.24], [0.46, 0.23, 0.7, 1.0, 0.1, 0.18, 0.2], [0.5, 0.12, 0.7, 1.04, -0.38, -0.44, 0.24]]) {
      const k = clamp(round((ma - off) / s0), -5, 5), a = k * s0 + off, c = cos(a), e = sin(a), u = mw * c + x * e, t = x * c - mw * e, g = R1 + 0.06 * sin(k * 2.7 + off * 9);
      melt(limb(t, u, n, 0, R0, h0, 0.09 * sin(k * 4.1 + off * 7), g, h1, r, 0.03), 0.04, 2);
    }
  }
  if (h > 0.62) return min(dist(), h - 0.5);
  if (n > -0.35) {
    // Ears.
    const eu = ax - 0.68, ew = v - 0.6, p = eu * 0.86 - ew * 0.5, q = ew * 0.86 + eu * 0.5, e = smax(smax(abs(p) * 0.88 + q * 0.42 - 0.17, -q - 0.2, 0.06), abs(n - 0.32) - 0.1, 0.06);
    add(e, 4);
    if (n > 0.36) paint(max(abs(p) * 0.88 + q * 0.42 - 0.1, -q - 0.2), 5);
    // Head, tufts on the cheeks.
    melt(h, 0.05, 0);
    if (ax > 0.45) for (const [a, b] of [[0.98, 0.02], [0.98, -0.18], [0.9, -0.36]]) melt(limb(ax, v, n, 0.6, b * 0.6, 0.42, a, b, 0.3, 0.13, 0.02), 0.05, 0);
    if (n > 0.2 && dist() < 0.03) paint(min(max(v - 0.1 + 0.25 * ax, -0.62 - v, ax - 0.8 + 0.05 * sin(v * 40)), max(ax - 0.12 + 0.2 * v, v - 0.4)), 1);
    if (h > 0.32) add(h - 0.13, 0);
    else if (n > 0.2) {
      // Muzzle rolls out round the mouth.
      const top = -0.06 + 0.4 * x * x, m = smax(disc(x, v + 0.06, 0.66, 0.54), v - top, 0.06);
      melt(hypot(m - 0.02, h - 0.01) - 0.07, 0.06, 1);
      carve(max(m, -h - 0.17), 0.04, 11);
      add(egg(x, v + 0.36, h + 0.1, 0.28, 0.15, 0.1), 12);
      const band = abs(h + 0.0) - 0.055;
      let d = 9, f = 9;
      for (const [a, l] of meowsterUpper) { const t = top - v + 0.02; d = min(d, max(abs(x - a) - 0.07 * (1.12 - t / l), t - l, -t)); }
      for (const [a, l] of meowsterLower) { const t = v + 0.06 + 0.54 * sqrt(max(0, 1 - (x / 0.66) ** 2)) + 0.02; f = min(f, max(abs(x - a) - 0.07 * (1.12 - t / l), t - l, -t)); }
      add(min(smax(d * 0.85, band, 0.04), smax(f * 0.85, abs(h - 0.05) - 0.07, 0.04)), 10);
      add(egg(x, v - 0.0, h - 0.03, 0.075, 0.05, 0.05), 9);
      // Three eyes in heavy lids.
      const pu = (ax - 0.36) * 0.96 - (v - 0.22) * 0.28, pv = (v - 0.22) * 0.96 + (ax - 0.36) * 0.28;
      add(egg(pu, pv, h + 0.0, 0.23, 0.17, 0.09), 15);
      add(egg(pu, pv, h - 0.03, 0.18, 0.125, 0.1), 6);
      if (material() === 6) paint(disc(pu + 0.01, pv, 0.035, 0.1), 7);
      add(egg(x, v - 0.45, h, 0.14, 0.19, 0.09), 15);
      add(egg(x, v - 0.45, h - 0.03, 0.1, 0.145, 0.1), 8);
      if (material() === 8) paint(disc(x, v - 0.45, 0.03, 0.11), 7);
    }
    // Horns.
    add(tube(ax, v, n, [0.38, 0.5, 0.62, 0.115, 0.44, 0.66, 0.72, 0.08, 0.46, 0.84, 0.76, 0.02]), 3);
  }
  return dist();
}, { step: 0.62, defaults: { pupil: '#17151a', tooth: '#f4f1e8', mouth: '#8a2434', tongue: '#e88a94', nose: '#f0a0a4', inner: '#c8a0a0' } });

// --- Emotikeys: Duality ----------------------------------------------------------------------------------------
// A key with a window in it. Somebody has torn the picture behind the glass across the middle and is holding
// both halves open: two eyes and two fists at the top, two eyes and two fists at the bottom.

const dualityFists = [[-0.32, 0.3, 0.2], [0.14, 0.42, 0.25], [-0.26, -0.44, 0.2], [0.36, -0.57, 0.1]], dualityEyes = [[-0.28, 0.5, 0.05, -0.05], [0.0, 0.54, -0.04, -0.05], [0.05, -0.54, 0.02, 0.05], [0.33, -0.36, -0.04, 0.03]];

model('fed857af', 'Emotikeys', 'Duality', 'body rim picture flap eye pupil fist', { rim: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.07, 0, 1.04), 0);
  if (z > 0.7) {
    const w = y - 0.04, d = rect(x, w, 0.59, 0.64, 0.12);
    paint(max(d - 0.1, 0.96 - z), 1);
    melt(hypot(d - 0.05, z - 1.02) - 0.05, 0.04, 1);
    if (d < 0.2) {
      carve(max(d, 0.86 - z), 0.02, 2);
      // The halves, higher than the picture, with a ragged edge.
      const t = max(d - 0.02, min(0.34 + 0.2 * x + 0.03 * sin(x * 14) - w, w + 0.34 - 0.22 * x + 0.03 * sin(x * 12 + 2)));
      add(smax(t, abs(z - 0.88) - 0.06, 0.03), 3);
      for (const [a, b, p, q] of dualityEyes) {
        const e = ball(x - a, w - b, z - 1.0, 0.14);
        add(e, 4);
        if (material() === 4 && e < 0.02) paint(hypot(x - a - p, w - b - q) - 0.062, 5);
      }
      for (const [a, b, k] of dualityFists) for (const i of [-1, 0, 1]) add(egg(x - a - i * 0.105, w - b - i * 0.105 * k, z - 1.05, 0.064, 0.09, 0.09), 6);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f2ee', fist: '#f4f2ee', pupil: '#17151a' } });

// --- EzKeys: Visca ------------------------------------------------------------------------------------------------
// A fox playing detective: checked cap with the flaps tied up, a big magnifying glass over one eye, the other
// screwed shut, a bent pipe in the corner of the mouth.

const viscaCollar = [0.08, -0.7, 0.2, -0.62, 0.46, -0.66, 0.5, -0.78, 0.34, -0.98, 0.26, -0.8];

model('b9345fe0', 'EzKeys', 'Visca', 'body coat collar hat flap rim lens muzzle nose brow pipe paw cuff pack strap wink', { flap: 'hat', cuff: 'collar', paw: 'body', brow: 'body', strap: 'hat', pack: 'coat', pipe: 'hat', muzzle: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.22, 1.14, 0.34, 0.22), 0);
  if (dist() > 0.8) return dist() - 0.6;
  paint(max(z - 0.46 - 0.1 * y, v + 0.44), 1);
  if (n < 0.2) paint(z - 0.6, 1);
  // Satchel on the right flank.
  if (x > 0.6) {
    add(egg(x - 0.86, y - 0.12, z - 0.72, 0.2, 0.42, 0.34), 14);
    add(egg(x - 0.92, y - 0.12, z - 0.72, 0.2, 0.31, 0.25), 13);
  }
  // Ears stand either side of the cap.
  const eu = ax - 0.68, ew = v - 0.82, e = smax(smax(abs(eu - 0.12 * ew) * 0.9 + ew * 0.42 - 0.16, -ew - 0.24, 0.06), abs(n - 0.2) - 0.11, 0.07);
  melt(e, 0.06, 0);
  if (n > 0) {
    // Face: a long soft muzzle that hangs a little to the left.
    melt(egg(x, v + 0.02, n - 0.26, 0.8, 0.6, 0.28), 0.12, 0);
    melt(egg(x + 0.02, v + 0.18, n - 0.5, 0.2, 0.3, 0.22), 0.12, 0);
    melt(egg(ax - 0.14, v + 0.3, n - 0.56, 0.22, 0.16, 0.18), 0.06, 0);
    if (dist() < 0.03) paint(min(disc(ax - 0.13, v + 0.32, 0.25, 0.19), disc(x + 0.02, v + 0.14, 0.17, 0.3)), 7);
    add(egg(x - 0.0, v + 0.2, n - 0.74, 0.1, 0.075, 0.07), 8);
    melt(egg(x, v + 0.56, n - 0.46, 0.17, 0.12, 0.14), 0.06, 0);
    // Shut eye under a lifted brow.
    add(limb(x, v, n, 0.34, 0.24, 0.5, 0.64, 0.3, 0.4, 0.05), 9);
    carve(limb(x, v, n, 0.32, 0.1, 0.56, 0.66, 0.17, 0.42, 0.028), 0.03, 15);
    // Cap: a dome, a short peak, the flaps turned up at the sides.
    add(egg(x - 0.02, v - 0.82, n - 0.28, 0.36, 0.3, 0.38), 3);
    add(smax(egg(x - 0.02, v - 0.66, n - 0.54, 0.35, 0.16, 0.13), 0.55 - v, 0.05), 3);
    add(egg(abs(x - 0.02) - 0.36, v - 0.86, n - 0.28, 0.1, 0.25, 0.27), 4);
    // Collar in two points, cuffs, paws.
    raise(poly(ax, v, viscaCollar), 0.12, 2, 0.04);
    for (const s of [-1, 1]) {
      const px = x - (s < 0 ? -0.66 : 0.74), pv = v + (s < 0 ? 0.46 : 0.42);
      add(smax(egg(px - s * 0.06, pv + 0.14, n - 0.4, 0.27, 0.24, 0.25), pv - 0.02 - 0.05 * sin(px * 22), 0.04), 12);
      add(egg(px, pv, n - 0.54, 0.2, 0.19, 0.2), 11);
      if (material() === 11 && n > 0.6) carve(limb(abs(px) - 0.06, pv, n, 0, 0.0, 0.76, 0, -0.16, 0.7, 0.015), 0.03, 11);
    }
    // Pipe.
    add(tube(x, v, n, [0.2, -0.38, 0.62, 0.04, 0.36, -0.42, 0.68, 0.045, 0.52, -0.36, 0.7, 0.05, 0.58, -0.24, 0.7, 0.06]), 10);
    add(limb(x, v, n, 0.58, -0.26, 0.7, 0.63, -0.04, 0.68, 0.115, 0.125), 10);
    carve(ball(x - 0.64, v - 0.08, n - 0.7, 0.085), 0.02, 15);
    // Magnifying glass.
    const lx = x + 0.6, lv = v - 0.24, ln = n - 0.6 + 0.12 * lx, r = hypot(lx, lv);
    add(max(r - 0.42, abs(ln) - 0.07), 5);
    add(hypot(r - 0.43, ln) - 0.085, 5);
    add(egg(lx, lv, ln, 0.38, 0.38, 0.15), 6);
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#26232a', rim: '#1d1c20', wink: '#2a2428' } });

// --- KeyLabs Keycaps: Rocketeer ---------------------------------------------------------------------------------------
// A space helmet that is nearly all visor: a big glass ball held by an angular white frame, four clamps at its corners,
// a round hatch on either side and an air hose wrapped in coils under the chin.

model('87eb5247', 'KeyLabs Keycaps', 'Rocketeer', 'body dome hatch hose plate', { hatch: 'dome', plate: 'hatch' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.06, 1.3, 0.06, 0.06), ax * 0.6 + z * 0.8 - 1.42, 0.03), 0);
  if (n > -0.6) {
    // The frame, in two halves: an arch over the ball and a collar below it.
    const u = v - 0.1, r = disc(x, u, 0.74, 0.76);
    const arch = max(ax - 0.93, ax * 0.62 + v * 0.785 - 1.03, v - 1.0, 0.2 - u, 0.0 - r, abs(n - 0.06) - 0.36, (r - 0.1) * 0.6 + (n - 0.32) * 0.8);
    add(arch, 0);
    add(box(x, v - 0.93, n - 0.28, 0.24, 0.15, 0.22, 0.04), 0);
    const collar = max(ax - 1.0, ax * 0.5 - v * 0.866 - 1.18, u + 0.28, 0.0 - r, abs(n - 0.02) - 0.32, (r - 0.2) * 0.6 + (n - 0.24) * 0.8);
    add(collar, 0);
    // Hatches in the gap between them.
    add(smax(hypot(u + 0.06, n - 0.06) - 0.23, abs(ax - 0.9) - 0.12, 0.04), 2);
    carve(smax(hypot(u + 0.06, n - 0.06) - 0.12, 0.96 - ax, 0.02), 0.02, 2);
    // The visor.
    add(egg(x, u, n - 0.1, 0.76, 0.78, 0.66), 1);
    // Clamps.
    const p = ax - 0.58, q = u - 0.53, s = u + 0.5;
    add(box(p * 0.75 + q * 0.66, p * 0.66 - q * 0.75, n - 0.36, 0.1, 0.19, 0.1, 0.02), 0);
    add(box(p * 0.7 - s * 0.71, p * 0.71 + s * 0.7, n - 0.38, 0.1, 0.23, 0.12, 0.02), 0);
    // Hose and coil.
    add(tube(ax, v, n, [0.98, -0.42, 0.2, 0.12, 0.66, -0.66, 0.32, 0.15, 0.2, -0.78, 0.4, 0.14]), 0);
    add(max(hypot(v + 0.78, n - 0.4) - 0.185 - 0.022 * cos(x * 57), ax - 0.33) * 0.9, 3);
    add(box(x, v + 1.0, n - 0.2, 0.24, 0.12, 0.1, 0.03), 4);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- KiyoKaps: Mimi ---------------------------------------------------------------------------------------------------
// A cat-eared maid with a temper. Her hair is the whole key; the face sits in it under a heavy fringe, with fierce
// eyes and one fang. Frills between the ears, a bow in the hair, a collar with a pendant.

const MIMI_EAR = [0.4, 0.62, 0.5, 0.94, 0.8, 1.21, 0.93, 0.94, 0.9, 0.5];
const MIMI_FRINGE = [-0.62, 0.86, 0.62, 0.86, 0.72, 0.1, 0.56, 0.38, 0.42, 0.3, 0.3, 0.4, 0.2, 0.26, 0.1, 0.36, -0.02, 0.22, -0.12, 0.36, -0.24, 0.26, -0.34, 0.4, -0.44, 0.3, -0.56, 0.38, -0.72, 0.1];
const MIMI_LASH = [0.14, 0.09, 0.2, 0.2, 0.42, 0.3, 0.66, 0.32, 0.56, 0.16, 0.5, 0.17, 0.32, 0.15];

model('9704c8cf', 'KiyoKaps', 'Mimi', 'body skin lash white iris blush mouth ear frill bow gem band', { ear: 'body', frill: 'white', gem: 'bow', band: 'bow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.16, 0.2, 0.2), 0);
  if (n > -0.5) {
    if (v > 0.2) add(smax(poly(ax, v, MIMI_EAR) - 0.03, abs(n - 0.02) - 0.17, 0.12), 7);
  }
  if (n > 0) {
    // Hair: a soft crown, and long locks that close under the chin.
    melt(egg(x, v - 0.42, n - 0.14, 0.86, 0.5, 0.3), 0.1, 0);
    add(egg(x, v + 0.24, n - 0.14, 0.72, 0.68, 0.27), 1);
    melt(tube(ax, v, n, [0.76, 0.42, 0.26, 0.16, 0.84, -0.1, 0.22, 0.17, 0.76, -0.62, 0.22, 0.17, 0.36, -0.94, 0.26, 0.09]), 0.03, 0);
    // Fringe.
    const b = dist();
    if (b < 0.3) {
      const f = smax(max(poly(x, v, MIMI_FRINGE), -egg(x, v - 0.36, n - 0.12, 0.72, 0.6, 0.27)), egg(x, v - 0.36, n - 0.12, 0.8, 0.68, 0.36), 0.03);
      add(f + 0.016 * sin(x * 26 + 2 * v), 0);
    }
    // Eyes under slanting lashes.
    const h = 0.4 - 0.16 * ax * ax - 0.1 * (v + 0.24) ** 2;
    add(egg(ax - 0.36, v - 0.01, n - h + 0.03, 0.18, 0.15, 0.07), 3);
    paint(max(disc(ax - 0.34, v - 0.03, 0.1, 0.16), 0.2 - n), 4);
    paint(max(disc(ax - 0.34, v - 0.02, 0.035, 0.09), 0.2 - n), 2);
    if (n < h + 0.1 && abs(v) < 0.55) {
      add(max(poly(ax, v, MIMI_LASH), abs(n - h) - 0.07) * 0.9, 2);
      add(max(min(line(ax, v, 0.24, -0.14, 0.48, -0.12, 0.035), line(ax, v, 0.48, -0.12, 0.56, -0.05, 0.03)), abs(n - h) - 0.06), 2);
      add(egg(ax - 0.45, v + 0.28, n - h + 0.02, 0.13, 0.075, 0.06), 5);
    }
    // One fang in a crooked mouth.
    if (abs(v + 0.4) < 0.3 && abs(x) < 0.4) {
    const mouth = poly(x, v, [-0.17, -0.3, -0.02, -0.34, 0.16, -0.27, 0.14, -0.45, 0.0, -0.54, -0.12, -0.46]) - 0.02;
    carve(max(mouth, 0.24 - n), 0.02, 6);
    add(limb(x, v, n, -0.1, -0.33, 0.36, -0.08, -0.44, 0.38, 0.05, 0.012), 3);
    }
    // Tufts in the ears, a bow in the hair.
    add(egg(ax - 0.7, v - 0.8, n - 0.16, 0.11, 0.17, 0.12) - 0.02 * sin(v * 40), 3);
    const c = x - 0.86, t = v - 0.02;
    add(min(box(abs(c) - 0.08, t, n - 0.4, 0.1, 0.12, 0.07, 0.04), box(c, t + 0.22, n - 0.36, 0.06, 0.12, 0.06, 0.03), box(c + 0.02, t - 0.26, n - 0.4, 0.1, 0.09, 0.06, 0.03)), 9);
    // Collar.
    add(limb(ax, v, n, 0, -0.9, 0.28, 0.42, -0.8, 0.28, 0.07, 0.05), 11);
    add(egg(x, v + 0.9, n - 0.34, 0.15, 0.1, 0.09), 10);
  }
  if (n > -0.3) {
    // Frills on a band.
    const w = v - 0.94 + 0.35 * x * x;
    if (abs(w) < 0.4) {
      add(egg(every(x, 5, 0.17), w, n - 0.17, 0.11, 0.1, 0.13), 8);
      add(egg(every(x, 4, 0.18), w - 0.22, n - 0.06, 0.11, 0.09, 0.13), 8);
      add(box(x, w - 0.12, n - 0.13, 0.4, 0.05, 0.11, 0.02), 11);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { lash: '#17151a', white: '#f4f1ec', blush: '#ee8a8c', mouth: '#a8343c' } });

// --- Klaykaps: Inu-nigiri ---------------------------------------------------------------------------------------------
// A rice-ball dog tucked into its seaweed: the head is the top half of the key, the nori goes round the rest and is cut
// in an arch over the bottom edge. Two small paws hold on to the hem.

model('cb3379d6', 'Klaykaps', 'Inu-nigiri', 'body nori nose muzzle cheek brow ear paw', { muzzle: 'body', cheek: 'body', brow: 'cheek', ear: 'body', paw: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const w = wedge(x, y, z, 0.86, 0.12, 1.12, 0.2, 0.14);
  begin();
  add(w, 0);
  if (n > 0) paint(max(v - 0.2 - 0.12 * smooth(0.45, 0.1, ax), -0.3 - v), 4);
  // Nori, wrapped round front and sides.
  add(smax(w - 0.04, max(v + 0.02, disc(x, v + 1.32, 0.92, 0.68) * -1), 0.02), 1);
  if (n > -0.4) {
    // Ears.
    const e = poly(ax, v, [0.38, 0.62, 0.6, 1.0, 0.76, 1.12, 0.88, 0.96, 0.92, 0.58]);
    melt(smax(e - 0.02, abs(n - 0.1) - 0.2, 0.12), 0.08, 0);
    if (n > 0) {
      carve(max(e + 0.13, 0.22 - n), 0.06, 6);
      add(egg(x, v - 0.27, n - 0.24, 0.27, 0.26, 0.2), 3);
      add(egg(x, v - 0.47, n - 0.4, 0.15, 0.1, 0.1), 2);
      add(ball(ax - 0.52, v - 0.23, n - 0.2, 0.1), 2);
      paint(max(disc(ax - 0.42, v - 0.47, 0.075), 0.1 - n), 5);
      // Paws over the hem.
      add(limb(ax, v, n, 0.9, 0.14, 0.1, 0.82, 0.02, 0.24, 0.1, 0.12), v - 0.6 * ax + 0.42 < 0 ? 7 : 0);
    }
  }
  return dist();
}, { step: 0.75, defaults: { nori: '#1b1b1f', nose: '#17151a' } });

// --- Omega Keycaps: Slot Machine --------------------------------------------------------------------------------------
// A lucky cat with a slot machine between its jaws. Three sixes on the drum, coins for eyes, one paw up and one on the
// machine, and a plinth with lamps all round.

const slotmachineSix = (p, q) => min(abs(disc(p, q + 0.08, 0.095, 0.1)) - 0.034, slotmachineBend(p, q, -0.09, -0.06, -0.06, 0.12, 0.07, 0.22, 0.036));
const slotmachineBend = (p, q, a, b, c, d, e, f, r) => min(line(p, q, a, b, c, d, r), line(p, q, c, d, e, f, r));

model('8ef75c3e', 'Omega Keycaps', 'Slot Machine', 'body base lamp button panel reel digit eye coin lip nose tuft ear', { panel: 'base', reel: 'base', lip: 'panel', eye: 'lip', tuft: 'nose', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.84, 0.04, 0, 0.5), 1);
  if (z < 0.6) {
    const s = 0.93 - 0.32 * z;
    add(egg(every(y, 3, 0.56), ax - s, z - 0.27, 0.15, 0.11, 0.15), 2);
    if (y < 0) {
      add(box(x, y + 0.88, z - 0.3, 0.27, 0.12, 0.25, 0.03), 4);
      add(egg(x, y + 1.0, z - 0.32, 0.2, 0.11, 0.18), 3);
      add(egg(ax - 0.62, y + s, z - 0.27, 0.15, 0.11, 0.15), 2);
    }
  }
  if (z > 0.3) {
    // Cat: haunches and head in one round lump.
    melt(egg(x, y - 0.2, z - 0.86, 0.86, 0.76, 0.86), 0.02, 0);
    melt(box(x, y - 0.12, z - 0.66, 0.78, 0.66, 0.4, 0.3), 0.15, 0);
    // The machine.
    add(box(x, y + 0.42, z - 0.55, 0.66, 0.42, 0.2, 0.03), 4);
    const a = y + 0.36, b = z - 0.62, r = hypot(a, b);
    add(smax(r - 0.5, ax - 0.66, 0.03) + 0.03 * smooth(0.03, 0, abs(ax - 0.21)), 5);
    if (a < 0 && r > 0.4 && r < 0.7) {
      const u = (atan2(b, -a) - 0.72) * 0.52, c = every(x, 3, 0.42);
      add(max(slotmachineSix(c, u), abs(r - 0.51) - 0.045) * 0.85, 6);
    }
    add(limb(ax, y, z, 0.66, -0.36, 0.62, 0.72, -0.36, 0.62, 0.17, 0.14), 4);
    // Lip from the muzzle down both sides, and the muzzle itself with two fangs.
    add(tube(ax, y, z, [0.1, -0.52, 1.2, 0.09, 0.5, -0.46, 1.2, 0.075, 0.7, -0.62, 0.9, 0.065, 0.78, -0.74, 0.55, 0.06]), 9);
    add(egg(ax - 0.17, v - 0.16, n - 0.78, 0.23, 0.18, 0.18), 9);
    add(limb(ax, v, n, 0.24, 0.02, 0.76, 0.24, -0.12, 0.82, 0.085, 0.025), 9);
    add(egg(x, v - 0.31, n - 0.92, 0.15, 0.09, 0.08), 10);
    // Eyes: a coin on one side, a wink on the other.
    if (n > 0.3) {
      const a = (ax - 0.43) * 0.9 - (n - 0.72) * 0.44, b = (n - 0.72) * 0.9 + (ax - 0.43) * 0.44, c = v - 0.54;
      add(egg(a, c, b, 0.29, 0.27, 0.12), 7);
      if (x < 0) add(egg(a, c, b - 0.07, 0.2, 0.19, 0.11), 8);
      else add(max(min(line(a, c, 0.05, -0.13, -0.11, 0.07, 0.07), line(a, c, 0.05, -0.13, 0.12, 0.11, 0.07)), abs(b - 0.1) - 0.08), 8);
      const q = atan2(x, 1.0 - v), k = hypot(x, (v - 1.0) * 1.1);
      add(max(k - 0.23 - 0.05 * cos(q * 7), abs(n - 0.6) - 0.16) * 0.8, 11);
    }
    // Ears.
    const ea = ax - 0.62, ev = v - 0.86, en = n - 0.2, er = hypot(ea, ev);
    add(smax(er - 0.27, abs(en) - 0.1, 0.08), 12);
    if (en > 0) { carve(max(er - 0.15, 0.04 - en), 0.03, 9); }
    // One arm up, one on the machine.
    if (x > 0) {
      add(tube(x, y, z, [0.8, 0.16, 0.6, 0.22, 0.95, -0.02, 0.96, 0.17, 0.94, -0.1, 1.36, 0.15]), 0);
      if (material() === 0 && x > 0.8) paint(max(abs(every(z - 0.72 - 0.4 * (y + 0.1), 3, 0.15)) - 0.035, -0.02 - y + 0.0, z - 1.0), 11);
      add(min(limb(x, y, z, 0.87, -0.1, 1.46, 0.84, -0.1, 1.7, 0.095, 0.08), limb(x, y, z, 1.01, -0.1, 1.44, 1.03, -0.1, 1.62, 0.09, 0.075)), 0);
      add(egg(x - 0.94, y + 0.24, z - 1.36, 0.12, 0.1, 0.11), 0);
    } else {
      const arm = tube(-x, y, z, [0.78, 0.26, 0.92, 0.26, 0.88, -0.3, 0.76, 0.22, 0.76, -0.76, 0.6, 0.19]);
      add(arm, 0);
      if (material() === 0) paint(max(abs(every(y + 0.08, 3, 0.28)) - 0.06, 0.97 - ax), 11);
      add(min(ball(-x - 0.66, y + 0.88, z - 0.62, 0.1), ball(-x - 0.8, y + 0.9, z - 0.56, 0.11), ball(-x - 0.92, y + 0.82, z - 0.54, 0.1)), 0);
    }
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#1b1a1e' } });

// --- Sonder Caps: Plague Doctor ---------------------------------------------------------------------------------------
// A beaked leather mask looking over the front right corner of a low key: two big goggles along the back edge, a beak
// that starts as wide as both of them, and a riveted seam under it.

const plaguedoctorX = 0.5, plaguedoctorY = 0.866;

model('e9a7853e', 'Sonder Caps', 'Plague Doctor', 'body beak rim lens rivet', { beak: 'body', rim: 'body', rivet: 'body' }, (x, y, z) => {
  begin();
  const roof = 0.62 + 0.16 * y;
  add(smax(cap(x, y, z, 0.8, 0.08, 0, 1.1), z - roof, 0.06), 0);
  if (z > 0.2) {
    // t runs from between the goggles to the tip of the beak, s across it.
    const px = x - 0.2, py = y - 0.24, t = px * plaguedoctorX - py * plaguedoctorY, s = px * plaguedoctorY + py * plaguedoctorX + 0.1 * sin(2.4 * t);
    const k = clamp(t / 1.5), w = lerp(s < 0 ? 0.84 : 0.66, 0.22, k ** 0.85), h = lerp(0.68, 0.33, k ** 1.6), c = 0.5 + 0.06 * k;
    const q = hypot(s / w, (z - c) / h);
    const beak = smax(smax((q - 1) * min(w, h) * 0.75, t - 1.52 + 0.9 * s * s, 0.16), -t, 0.1);
    // The seam: a thick welt that follows the lower edge of the beak.
    melt(tube(x, y, z, [-0.86, -0.56, 0.46, 0.1, -0.5, -0.72, 0.48, 0.14, 0.0, -0.86, 0.46, 0.15, 0.5, -1.0, 0.44, 0.12]), 0.04, 0);
    carve(beak - 0.035, 0.02, 0);
    add(beak, 1);
    carve(tube(x, y, z, [-0.56, 0.2, 0.66, 0.04, -0.6, -0.1, 0.61, 0.04, -0.68, -0.42, 0.56, 0.035]), 0.03, 0);
    // Goggles.
    for (let i = 0; i < 2; i++) {
      const a = x - (i ? 0.52 : -0.22), b = y - (i ? 0.52 : 0.42), e = z - 0.92, f = e * 0.94 - b * 0.34, g = b * 0.94 + e * 0.34, r = hypot(a, g);
      add(smax(r - 0.38, abs(f + 0.1) - 0.24, 0.06), 2);
      carve(max(r - 0.29, 0.06 - f), 0.02, 2);
      add(egg(a, g, f - 0.05, 0.3, 0.3, 0.06), 3);
    }
    // Rivets.
    for (const [a, b, e] of plaguedoctorRivets) add(ball(x - a, y - b, z - e, 0.05), 4);
  }
  return max(dist(), -z);
}, { step: 0.6 });

const plaguedoctorRivets = [[-0.78, -0.62, 0.56], [-0.48, -0.77, 0.61], [-0.18, -0.87, 0.61], [0.1, -0.94, 0.6], [0.36, -1.01, 0.56], [-0.78, 0.0, 0.62], [-0.76, 0.5, 0.7]];

// --- Symbio Keys: Fenrir (Ascended) -------------------------------------------------------------------------------------
// The wolf with half its mask torn off, looking to the left: one side of the face is a smooth plate full of flowing
// lines that hangs down over the flank, the other is bare fur, and rows of leaf-shaped locks fan out under the jaw.

const ascendedC = 0.88, ascendedS = 0.475;
const ascendedMask = [0.02, 0.62, -0.3, 0.7, -0.62, 0.66, -0.98, 0.56, -1.08, 0.1, -1.04, -0.5, -0.98, -0.98, -0.82, -0.6, -0.68, -0.22, -0.5, -0.06, -0.3, 0.12, -0.06, 0.3];
const ascendedRows = [0.42, 0.58, 0.77, 0.98, 1.21];

model('d2e2fa77', 'Symbio Keys', 'Fenrir (Ascended)', 'body crown ear mask line eye bare muzzle nose ruff hem', { crown: 'body', ear: 'crown', line: 'mask', bare: 'eye', muzzle: 'body', nose: 'muzzle', ruff: 'body', hem: 'ruff' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.86, 0.24, 1.02, 0.16, 0.2);
  const far = min(b - 0.12, egg(x - 0.12, v + 0.24, n - 0.04, 0.98, 0.84, 0.46) - 0.28, ball(x + 0.2, v - 0.4, n - 0.4, 1.12)); if (far > 0.2) return far;
  add(b, 0);
  // Coarse fur that hangs down all round.
  if (b < 0.09) swell(0.05 * sin((abs(y) > abs(x) ? x : y) * 24 + 4 * noise(x * 3, y * 3, z * 3, 4)) * smooth(1.3, 0.7, z));
  if (n > -0.5) {
    // p, q, f: across, up and out of the turned head.
    const X = x + 0.16, N = n - 0.1, p = X * ascendedC + N * ascendedS, f = N * ascendedC - X * ascendedS, q = v - 0.24, ap = abs(p);
    // Chest under the locks.
    melt(egg(x - 0.12, v + 0.24, n - 0.04, 0.98, 0.84, 0.46), 0.06, 0);
    if (n > 0) {
      const e = hypot((x - 0.12) / 0.98, (v + 0.24) / 0.84), top = 0.04 + 0.46 * sqrt(max(0, 1 - e * e));
      const mx = x + 0.42, mv = v - 0.02, r = hypot(mx, mv), a = atan2(mv, mx);
      if (abs(n - top) < 0.34 && r < 1.5) for (let i = 4; i >= 0; i--) {
        const R = ascendedRows[i], d = r - R;
        if (abs(d) > 0.3) continue;
        const w = 0.31, o = (i & 1) * 0.5, j = clamp(round((a + 0.8) / w + o) - o, -3, 5), k = (j + 0.12 * sin(j * 9.1 + i * 4)) * w - 0.8, half = 0.18 * R + 0.02, len = 0.17 + 0.1 * R;
        const t = r * (a - k), g = d - 0.04 * sin(j * 5.3 + i * 2);
        add(smax(egg(t, g, n - top - 0.06 - 0.5 * g + 0.2 * abs(t), half * 1.1, len, 0.09), (abs(t) / half + g / len - 0.95) * half * 0.8, 0.03) * 0.75, i > 2 ? 10 : 9);
      }
    }
    // Head, brow tufts and ears.
    const near = ball(p, q - 0.1, f - 0.4, 0.95) < dist() + 0.06;
    if (near) melt(egg(p, q - 0.08, f, 0.68, 0.52, 0.5), 0.04, 1);
    if (n > 0 && dist() < 0.08 && material() === 1) swell(0.045 * sin(atan2(q + 0.1, p) * 15 + hypot(p, q) * 6));
    if (near && q > -0.1 && f > -0.3) for (let i = 0; i < 4; i++) add(limb(p, q, f, 0.2 + 0.13 * i, 0.26 - 0.05 * i, 0.42 - 0.08 * i, 0.36 + 0.17 * i, 0.52 - 0.09 * i, 0.42 - 0.12 * i, 0.09, 0.015), 1);
    if (v > 0.3) for (let i = -1; i < 2; i += 2) {
      const c = x - (i < 0 ? -0.54 : 0.38), u = v - 0.7, w = c - i * 0.1 * u, g = n - 0.12;
      add(smax(smax(abs(w) - 0.25 * (1 - u / 0.56), -u - 0.14, 0.04) * 0.85, abs(g) - 0.13, 0.07), 2);
      carve(max((abs(w) - 0.14 * (1 - u / 0.4)) * 0.85, -u - 0.02, 0.06 - g), 0.02, 2);
    }
    // The half mask: a plate over the left eye that runs down the flank.
    if (x < 0.2) {
      const s = min(egg(p, q - 0.08, f, 0.73, 0.57, 0.55), b - 0.07);
      if (s * 0.8 < dist()) add(smax(poly(x, v, ascendedMask), s, 0.05) * 0.8, 3);
      const g = hypot((x + 0.62) * 1.25, v > 0.36 ? (v - 0.36) * 1.3 : (v - 0.36) * 0.42) + 0.05 * sin(v * 7);
      if (material() === 3) paint(abs(every(g - 0.42, 4, 0.17)) - 0.036, 4);
    }
    // Eyes.
    if (near && f > 0.1 && abs(q - 0.13) < 0.5) {
      const u = (ap - 0.36) * 0.94 + (q - 0.13) * 0.34, w = (q - 0.13) * 0.94 - (ap - 0.36) * 0.34;
      if (p < 0) add(max(abs(disc(u, w, 0.17, 0.12)) - 0.035, abs(f - 0.46) - 0.12), 4);
      add(egg(u, w, f - (p < 0 ? 0.45 : 0.42), 0.16, p < 0 ? 0.11 : 0.08, 0.12), p < 0 ? 5 : 6);
      if (p > 0) add(min(limb(u, w, f, -0.22, 0.05, 0.56, 0.24, 0.15, 0.42, 0.075, 0.05), limb(u, w, f, -0.16, -0.08, 0.5, 0.2, -0.08, 0.38, 0.03, 0.03)), 1);
    }
    // Muzzle, turned with the head.
    if (!near) return max(dist(), -z);
    melt(limb(p, q, f, 0, 0.12, 0.36, 0, -0.12, 0.84, 0.23, 0.21), 0.06, 7);
    melt(egg(ap - 0.12, q + 0.24, f - 0.8, 0.18, 0.16, 0.2), 0.04, 7);
    carve(max(line(ap, q, 0, -0.3, 0.26, -0.34, 0.022), 0.5 - f), 0.03, 8);
    add(egg(p, q + 0.06, f - 1.02, 0.15, 0.115, 0.09), 8);
    carve(ball(ap - 0.07, q + 0.08, f - 1.12, 0.035), 0.015, 8);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Varsity Keys: Deimos ---------------------------------------------------------------------------------------------
// An empty hood with a glass egg where the face should be. A skull sits on one shoulder, two snakes wind round the
// sides, and a pair of little skulls holds the hem together at the front.

const deimosHood = [0, 1.12, 0.36, 0.9, 0.68, 0.54, 0.84, 0.04, 0.76, -0.36, 0.86, -0.88, 0.2, -0.94, 0, -0.8];

model('4fbf1c9b', 'Varsity Keys', 'Deimos', 'body hood orb skull socket snake viper moss eye', { hood: 'body', snake: 'body', viper: 'snake', moss: 'snake', eye: 'hood' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const block = wedge(x, y, z, 0.92, 0.18, 1.08, 0.14, 0.16); if (block > 0.8) return block - 0.62;
  add(block, 0);
  if (n > -0.5) {
    // Snake bodies down both sides, with scales.
    if (x > 0) add(tube(x, v, n, [0.5, 0.94, 0.02, 0.17, 0.86, 0.74, 0.02, 0.18, 0.96, 0.2, 0.02, 0.16, 0.96, -0.4, 0.04, 0.16, 0.84, -0.72, 0.16, 0.14, 0.5, -0.62, 0.36, 0.07, 0.42, -0.5, 0.42, 0.025]), 5);
    else add(tube(x, v, n, [-0.6, 0.94, -0.02, 0.14, -0.92, 0.6, -0.02, 0.17, -0.95, 0.1, 0.02, 0.17, -0.94, -0.6, 0.02, 0.17, -0.7, -0.95, 0.1, 0.12]), 6);
    if (dist() < 0.05 && ax > 0.66) swell(0.022 * scales(v + 3, (x > 0 ? n : -n) + ax + 3, 0.14, 0.12) - 0.015);
  }
  if (n > 0) {
    // Hood, folded to a peak; its edge stands up round the glass.
    const h = poly(ax, v, deimosHood), o = disc(x, v + 0.06, 0.55, 0.64);
    const top = 0.52 - 0.12 * smooth(0.3, 0.85, ax) - 0.1 * max(0, v - 0.4) - 0.24 * smooth(-0.5, -0.95, v);
    add(smax(h, n - top, 0.12) * 0.9, 1);
    if (material() === 1 && v < -0.5) swell(0.02 * sin(ax * 22));
    melt(hypot(max(o - 0.02, disc(x, v - 0.3, 0.48, 0.62) * -9), n - top + 0.02) - 0.085, 0.05, 1);
    carve(max(o, 0.2 - n), 0.04, 1);
    add(egg(x, v + 0.07, n - 0.26, 0.52, 0.64, 0.4), 2);
    // Snake heads: one over the right shoulder, one on the left hip.
    if (v > 0.2 && x > 0) {
    const a = (x - 0.6) * 0.86 + (v - 0.72) * 0.5, b = (v - 0.72) * 0.86 - (x - 0.6) * 0.5;
    add(smin(egg(a - 0.06, b, n - 0.46, 0.28, 0.25, 0.22), egg(a + 0.16, b, n - 0.46, 0.2, 0.18, 0.16), 0.06), 6);
    carve(max(line(a, abs(b), -0.38, 0.1, -0.08, 0.2, 0.014), 0.3 - n), 0.02, 6);
    add(ball(a - 0.06, abs(b) - 0.2, n - 0.58, 0.065), 8);
    }
    if (x < -0.1 && abs(v + 0.32) < 0.6) {
    add(smin(egg(x + 0.84, v + 0.3, n - 0.4, 0.25, 0.22, 0.22), egg(x + 0.64, v + 0.34, n - 0.42, 0.18, 0.16, 0.16), 0.06), 5);
    add(ball(x + 0.86, v + 0.34, n - 0.6, 0.065), 8);
    carve(line(x, v, -0.86, -0.46, -0.46, -0.4, 0.014) + max(0, 0.3 - n), 0.02, 5);
    }
    // Skulls.
    deimosSkull((x + 0.68) * 0.97 + (v - 0.62) * 0.24, (v - 0.62) * 0.97 - (x + 0.68) * 0.24, n - 0.3, 0.33);
    deimosSkull(ax - 0.16, v + 0.8, n - 0.4, 0.17);
    // Ragged moss along the hem.
    if (v < -0.8) add(max(abs(v + 1.03) - 0.06 - 0.035 * sin(x * 23) - 0.03 * sin(x * 9 + 1), abs(n - 0.2) - 0.1, ax - 0.96) * 0.8, 7);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { socket: '#2a2624' } });

function deimosSkull(u, v, h, k) {
  if (hypot(u, v, h) > k * 1.5 + dist()) return;
  const a = abs(u) / k, b = v / k, c = h / k;
  add(smin(egg(a, b - 0.22, c, 0.86, 0.84, 0.86), box(a, b + 0.62, c - 0.12, 0.44, 0.44, 0.5, 0.16), 0.24) * k, 3);
  carve(egg(a - 0.36, b - 0.02, c - 0.86, 0.24, 0.24, 0.4) * k, 0.02, 4);
  if (k > 0.2) {
    carve(egg(a, b + 0.34, c - 0.8, 0.1, 0.14, 0.4) * k, 0.01, 4);
    carve(max(abs(b + 0.72) - 0.05, a - 0.36, 0.3 - c) * k, 0.01, 4);
  }
}

// --- Alee Keycaps: Skulee ---------------------------------------------------------------------------------------------
// A plain key with a deep-cut picture on top: a skull-faced girl under a frilled hat. The hat, the eyes and the frill
// under the chin stand at the level of the key, everything round them is sunk.

const skuleeFlame = [0.36, -0.12, 0.45, 0.0, 0.48, -0.13, 0.68, -0.1, 0.55, -0.24, 0.66, -0.37, 0.48, -0.34, 0.4, -0.3];
const skuleeHeart = (p, q, r) => min(disc(abs(p) - r * 0.45, q - r * 0.3, r * 0.6), max(abs(p) * 0.75 + abs(q) * 0.7 - r * 0.78, q - r * 0.3));

model('847b19ab', 'Alee Keycaps', 'Skulee', 'body inlay eye nose', { eye: 'body', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.02;
  begin();
  const d = cap(x, y, z, 0.8, 0.05, 0.0, 1.0);
  add(d, 0);
  if (z > 0.7 && d < 0.2) {
    // The face, under the frill of the hat and over the one at the chin.
    let f = rect(x, w + 0.2, 0.71, 0.44, 0.02);
    f = max(f, -disc(every(x, 4, 0.35), w - 0.29, 0.18, 0.15), -rect(ax - 0.7, w - 0.1, 0.07, 0.16));
    f = max(f, -disc(every(x, 5, 0.3), w + 0.7, 0.16, 0.13), -rect(ax - 0.71, w + 0.56, 0.05, 0.1));
    // Windows either side of the crown, open at the back, and a heart in it.
    const g = min(rect(ax - 0.4, w - 0.78, 0.15, 0.32, 0.07), line(ax, w, 0.36, 0.5, 0.6, 0.46, 0.05));
    const e = min(max(min(disc(ax - 0.35, w + 0.26, 0.17, 0.175), poly(ax, w, skuleeFlame)), -min(rect(ax - 0.35, w + 0.26, 0.034, 0.1), rect(ax - 0.35, w + 0.26, 0.1, 0.034))), line(ax, w, 0.13, 0.01, 0.28, 0.07, 0.036)), h = skuleeHeart(x, w + 0.4, 0.08);
    carve(max(min(f, g, skuleeHeart(x, w - 0.47, 0.095)), -e, -h, 0.955 - z), 0.01, 1);
    if (material() === 0) { paint(max(e, f), 2); paint(max(h, f), 3); }
  }
  return dist();
}, { step: 0.7 });

// --- Animech: Wolfy ---------------------------------------------------------------------------------------------------
// A grinning kid in a wolf-shaped helmet with a machine for a body: the hat's snout and brow over a swept fringe, a
// rotor on each flank, two wheels for fists.

const wolfyBrow = [0, 0.74, 0.3, 0.78, 0.78, 0.7, 0.86, 0.4, 0.5, 0.36, 0.2, 0.46, 0, 0.46];
const wolfySmile = [-0.26, -0.12, 0, -0.17, 0.28, -0.1, 0.23, -0.25, 0.09, -0.35, -0.09, -0.35, -0.22, -0.26];

const wolfyRotor = (p, q, h, r, ringM, fillM, petalM) => {
  const k = hypot(p, q);
  if (max(k - r, abs(h)) > dist() + 0.2) return;
  add(max(k - r * 0.86, abs(h) - 0.05), fillM);
  add(hypot(k - r * 0.84, h - 0.03) - r * 0.24, ringM);
  const s = (2 * PI) / 5, a = atan2(q, p) + 0.3, t = a - s * round(a / s);
  add(egg(k * cos(t) - r * 0.36, k * sin(t), h - 0.06, r * 0.27, r * 0.14, 0.06), petalM);
};

model('58b2226d', 'Animech', 'Wolfy', 'body skin hair streak eye ear crest ring wheel petal collar trim', { hair: 'body', ear: 'body', crest: 'hair', wheel: 'ring', petal: 'streak', collar: 'wheel', trim: 'ring' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.08, 1.14, 0.2, 0.1), 0);
  if (n > -0.6 && ax > 0.6) {
    // Rotors, one on each flank and turned a little to the front.
    const p = ax - 0.93, q = n - 0.04;
    wolfyRotor(q * 0.88 - p * 0.47, v + 0.06, p * 0.88 + q * 0.47, 0.34, 7, 8, 9);
  }
  if (n > -0.3 && v > 0) {
    // Helmet: crown with plates, brow band, ears.
    melt(egg(x, v - 0.72, n - 0.1, 0.72, 0.4, 0.34), 0.04, 0);
    if (n > 0) for (let i = 0; i < 3; i++) add(limb(ax, v, n, 0.13 * i, 0.72, 0.46 - 0.04 * i, 0.25 * i, 1.06 - 0.05 * i, 0.24 - 0.05 * i, 0.09, 0.12), i === 0 ? 11 : 6);
    const u = v - 0.8, w = ax - 0.66 - 0.2 * u, e = smax(smax(abs(w) - 0.22 * (1 - u / 0.6), u - 0.42, 0.1), -u - 0.1, 0.05) * 0.85;
    add(smax(e, abs(n - 0.1) - 0.13, 0.08), 5);
    if (n > 0.1) carve(max(e + 0.085, 0.16 - n), 0.03, 3);
  }
  if (n > 0) {
    // Face.
    add(egg(x, v + 0.1, n - 0.22, 0.68, 0.48, 0.34), 1);
    const h = 0.22 + 0.34 * sqrt(max(0, 1 - (x / 0.68) ** 2 - ((v + 0.1) / 0.48) ** 2));
    add(egg(x, v + 0.0, n - 0.56, 0.065, 0.055, 0.05), 1);
    if (abs(n - h) < 0.2 && ax < 0.7) {
      const m = poly(x, v, wolfySmile);
      carve(max(abs(m - 0.02) - 0.018, abs(n - h) - 0.03), 0.01, 1);
      add(max(m, abs(n - h) - 0.025) * 0.9, 3);
      add(max(min(line(ax, v, 0.12, 0.02, 0.24, 0.11, 0.04), line(ax, v, 0.24, 0.11, 0.38, 0.09, 0.05), line(ax, v, 0.38, 0.09, 0.51, -0.01, 0.035)), abs(n - h) - 0.05) * 0.9, 4);
    }
    // Cheek guards and hood round the face.
    melt(tube(ax, v, n, [0.78, 0.3, 0.18, 0.12, 0.82, -0.1, 0.2, 0.11, 0.72, -0.46, 0.26, 0.12, 0.36, -0.64, 0.28, 0.11]), 0.03, 0);
    // Fringe, swept from one side to the other.
    add(limb(x, v, n, -0.12, 0.38, 0.5, -0.56, 0.08, 0.34, 0.12, 0.06), 2);
    add(limb(x, v, n, -0.05, 0.4, 0.52, -0.36, 0.2, 0.48, 0.12, 0.07), 2);
    add(limb(x, v, n, -0.2, 0.24, 0.5, 0.1, 0.4, 0.5, 0.075, 0.12), 2);
    add(limb(x, v, n, -0.08, 0.22, 0.54, 0.32, 0.36, 0.48, 0.05, 0.12), 3);
    add(limb(x, v, n, 0.14, 0.24, 0.52, 0.5, 0.26, 0.42, 0.05, 0.11), 3);
    add(limb(ax, v, n, 0.58, 0.24, 0.38, 0.62, -0.1, 0.34, 0.08, 0.04), 3);
    // Brow band with the wolf's eyes, and its snout.
    if (v > 0.1) {
    const b = poly(ax, v, wolfyBrow), t = 0.6 - 0.22 * ax * ax;
    add(smax(b, max(n - t, t - 0.34 - n), 0.05), 0);
    carve(max(poly(ax, v, [0.26, 0.54, 0.64, 0.66, 0.62, 0.54, 0.44, 0.49]), t - 0.06 - n), 0.02, 4);
    add(egg(x, v - 0.56, n - 0.62, 0.22, 0.13, 0.13), 3);
    add(egg(x, v - 0.65, n - 0.68, 0.16, 0.085, 0.09), 4);
    }
    if (v > -0.1) return max(dist(), -z);
    // Collar, drops at the ears, wheels.
    add(limb(ax, v, n, 0, -0.56, 0.5, 0.36, -0.5, 0.42, 0.075, 0.06), 10);
    add(limb(ax, v, n, 0, -0.69, 0.44, 0.34, -0.63, 0.38, 0.055, 0.045), 3);
    add(limb(ax, v, n, 0.46, -0.42, 0.44, 0.42, -0.26, 0.46, 0.08, 0.02), 11);
    add(box(x, v + 0.88, n - 0.24, 0.12, 0.18, 0.12, 0.03), 4);
    wolfyRotor(ax - 0.54, v + 0.82, n - 0.34, 0.25, 8, 8, 9);
    add(limb(ax, v, n, 0.8, -0.56, 0.24, 0.86, -0.74, 0.2, 0.07, 0.06), 3);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1b1a20' } });

// --- Artzeikaps: Lil’Huey ---------------------------------------------------------------------------------------------
// A square pumpkin with triangle eyes set wide and a lip that hangs over its grin in ragged flaps. The stalk is bent
// over the right eye; a vine with one leaf and one curl lies across the bottom.

const lilhueyLeaf = (p, q) => { const a = atan2(q, p), r = hypot(p, q); return (r - 0.32 - 0.024 * cos(a * 8 + 2.4) - 0.05 * cos(a - 2.2)) * 0.88; };

model('b76b8c3b', 'Artzeikaps', 'Lil’Huey', 'body eye pupil mouth stem brim leaf curl vine', { brim: 'stem', curl: 'vine', vine: 'stem', leaf: 'vine' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Ribs: a wide one in the middle, two at each side.
  const u = ax < 0.32 ? ax / 0.32 : ax < 0.8 ? (ax - 0.56) / 0.24 : (ax - 0.94) / 0.14, rib = 0.06 * sqrt(max(0, 1 - u * u)) - 0.05;
  add(wedge(x, y, z, 0.92, 0.24, 1.26, 0.3, 0.24) - rib, 0);
  if (dist() < 0.05) swell(0.022 * (noise(x * 15, v * 2, abs(x) > 0.9 ? y * 15 : 1, 5) - 0.5));
  if (n > 0) {
    // Upper lip, and the mouth under it.
    const c = ax < 0.32 ? -0.26 + 0.5 * x * x : -0.16 + 0.24 * (ax - 0.55) ** 2 + 0.1 * smooth(0.6, 0.9, ax);
    const teeth = 0.05 * cos(x * 21) * (0.6 + 0.4 * sin(x * 9 + 1));
    const lip = v - c - teeth;
    if (abs(v + 0.3) < 0.5 && ax < 0.9) {
      const b = dist();
      const slit = max(lip, -(v - c + 0.2), ax - 0.84);
      carve(max(slit, -b - 0.12), 0.03, 3);
      add(max(-lip, v - c - 0.3, b - 0.05 * smooth(0.3, 0.05, v - c), ax - 0.86) * 0.8, 0);
    }
    // Eyes.
    const e = poly(ax, v, [0.34, 0.06, 0.8, 0.06, 0.62, 0.42, 0.52, 0.42]) - 0.03, b = dist();
    if (e < 0.2) {
      add(smax(e, abs(n - 0.32) - 0.08, 0.04), 1);
      add(smax(poly(ax, v, [0.43, 0.1, 0.71, 0.1, 0.57, 0.33]) - 0.02, abs(n - 0.35) - 0.09, 0.03), 2);
    }
    // Vine, leaf and curl.
    add(tube(x, v, n, [-1.0, -0.94, 0.2, 0.09, -0.4, -0.96, 0.28, 0.09, 0.2, -1.0, 0.3, 0.1, 0.7, -0.88, 0.28, 0.085, 1.04, -0.78, 0.18, 0.07]), 8);
    add(coil(x - 0.3, v + 0.75, n - 0.4, 0.24, 1.3, 0.1, 0.72), 7);
    const p = x + 0.32, q = v + 0.82;
    add(smax(lilhueyLeaf(p, q), abs(n - 0.46 + 0.5 * hypot(p, q) ** 2 + 0.05 * abs(p + 0.3 * q)) - 0.06, 0.04) * 0.85, 6);
    if (material() === 6 && dist() < 0.04) swell(-0.03 * smooth(0.03, 0, min(abs(p * 0.8 + q * 0.6), abs(abs(p * 0.8 + q * 0.6) - 0.7 * abs(every(q * 0.8 - p * 0.6, 3, 0.2))) + 0.012)));
  }
  // Stalk, bent over and cut off.
  add(smax(tube(x, v, n, [0.24, 0.74, 0.16, 0.2, 0.36, 0.98, 0.26, 0.2, 0.5, 1.12, 0.44, 0.17]), (x - 0.5) * 0.5 + (v - 1.1) * 0.3 + (n - 0.42) * 0.8, 0.05), 4);
  add(max(hypot(hypot(x - 0.24, v - 0.76) - 0.2, n - 0.22) - 0.07, -9), 5);
  return max(dist(), -z);
}, { step: 0.6, defaults: { pupil: '#17151a', mouth: '#1f1416' } });

// --- Azi Keycaps: BAG ------------------------------------------------------------------------------
// A satchel seen from its front: three fat doughy letters, two buckles on the flap's seam, and a handle strapped along the back edge.

const bagA = [-0.3, -0.62, -0.17, 0.17, -0.09, 0.24, 0.06, 0.23, 0.14, 0.15, 0.28, -0.66, 0.1, -0.67, 0.065, -0.45, -0.07, -0.44, -0.1, -0.63];
const bagLetters = (x, y) => {
  const a = max(poly(x, y, bagA), -disc(x + 0.015, y + 0.12, 0.035, 0.12));
  if (x < 0) {
    const b = smin(smin(rect(x + 0.56, y + 0.18, 0.12, 0.43, 0.08), disc(x + 0.48, y - 0.06, 0.23, 0.2), 0.04), disc(x + 0.46, y + 0.39, 0.25, 0.23), 0.03);
    return min(max(b, -disc(x + 0.46, y - 0.07, 0.07, 0.06), -disc(x + 0.44, y + 0.38, 0.08, 0.07), 0.06 - a), a);
  }
  const g = max(disc(x - 0.47, y + 0.2, 0.26, 0.46), -disc(x - 0.51, y + 0.18, 0.06, 0.22), -rect(x - 0.66, y + 0.04, 0.16, 0.06));
  return min(a, max(min(g, rect(x - 0.61, y + 0.26, 0.11, 0.08, 0.03)), 0.06 - a));
};

model('7512161e', 'Azi Keycaps', 'BAG', 'body letter strap handle', { letter: 'body', strap: 'letter', handle: 'letter' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0, 1.02), 0);
  if (z > 0.8) {
    if (dist() < 0.1) carve(hypot(y - 0.42 + 0.14 * smooth(0.3, 0.0, ax) - 0.1 * smooth(0.35, 0.65, ax), z - 1.03) - 0.02, 0.03, 0);
    raise(bagLetters(x, y - 0.02), 0.08, 1, 0.055);
    // Buckles: a strap end standing up from the seam.
    add(box(ax - 0.24, y - 0.42, z - 1.05, 0.06, 0.13, 0.07, 0.02), 2);
    add(box(ax - 0.24, y - 0.34, z - 1.06, 0.085, 0.05, 0.07, 0.02), 2);
  }
  if (y > 0.4) {
    add(tube(ax, y, z, [0, 0.8, 0.95, 0.075, 0.58, 0.8, 0.95, 0.075, 0.7, 0.77, 0.9, 0.08, 0.76, 0.68, 0.76, 0.08]), 3);
    add(box(ax - 0.28, y - 0.79, z - 0.94, 0.065, 0.12, 0.12, 0.05), 2);
  }
  return dist();
}, { step: 0.7 });

// --- Bailong: Technology Man -------------------------------------------------------------------------
// A square-headed hero in a helmet: a shield on the brow, two blunt horns, a mask with angry eyes, and a breather with a hose on each side.

const techShield = [-1, 1.0, 0, 1.0, 0.32, 0.95, 0.46, 0.76, 0.4, 0.46, 0.18, 0.1, 0, 0.0, -1, 0.0];
const techBrow = [-1, 0.06, 0, 0.06, 0.1, 0.06, 0.4, 0.2, 0.68, 0.4, 0.72, 0.12, 0.62, 0.06, 0.34, -0.1, 0.12, -0.16, -1, -0.16];
const techMask = [-1, 0.0, 0.76, 0.24, 0.75, -0.38, 0.66, -0.58, 0.38, -0.54, 0.17, -0.32, 0, -0.2, -1, -0.2];
const techEye = [0.13, -0.13, 0.36, -0.02, 0.65, 0.14, 0.66, -0.24, 0.52, -0.38, 0.26, -0.33];
const techHose = [0.22, -0.6, 0.64, 0.065, 0.42, -0.6, 0.6, 0.07, 0.66, -0.52, 0.54, 0.07, 0.8, -0.6, 0.48, 0.07, 0.78, -0.76, 0.48, 0.07, 0.58, -0.86, 0.52, 0.07];

model('be7ed02a', 'Bailong', 'Technology Man', 'body shield brow mask eye pupil hose snout muzzle horn side disc', { shield: 'body', brow: 'mask', mask: 'body', pupil: 'eye', hose: 'muzzle', snout: 'muzzle', muzzle: 'body', horn: 'body', side: 'body', disc: 'side' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 1.02, 0.34, 1.5, 0.52, 0.2), hypot(x * 0.78, y * 0.78, (z - 0.5) * 0.4) - 0.93, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n < 0.4) {
    paint(max(-0.6 - v, v + 0.1, 0.72 - ax), 8);
    paint(max(0.84 - ax, abs(n - 0.2) - 0.23, abs(v - 0.26) - 0.42), 10);
    add(limb(ax, y, z, 0.86, -0.1, 0.62, 0.99, -0.1, 0.6, 0.27, 0.24), 11);
    carve(ball(ax - 1.24, y + 0.1, z - 0.6, 0.18), 0.03, 11);
  }
  // Horns on the corners of the crown.
  melt(limb(ax, v, n, 0.68, 0.84, 0.24, 0.74, 1.1, 0.34, 0.23, 0.11), 0.04, 9);
  if (n > 0) {
    const f = dist();
    // Helmet folds that run back from the brow.
    carve(limb(ax, v, n, 0.5, 0.58, 0.56, 0.86, 0.72, 0.3, 0.03), 0.05, 0);
    carve(limb(ax, v, n, 0.74, 0.5, 0.46, 0.78, 0.1, 0.44, 0.03), 0.05, 0);
    if (v < 0.35) paint(v + 0.4 - 0.2 * ax, 8);
    const m = poly(ax, v, techMask);
    paint(max(m, -f - 0.3), 3);
    sink(poly(ax, v, techEye), 0.06, 4);
    if (material() === 4) paint(abs(ax - 0.35) - 0.06, 5);
    raise(poly(ax, v, techBrow), 0.08, 2, 0.05);
    const s = poly(ax, v, techShield);
    add(smax(s, n - 0.67 + 0.4 * x * x + 0.14 * abs(v - 0.45), 0.09), 1);
    // Breather: a mound that rises to the bridge of the nose, a dome in it, a hose from each side.
    melt(egg(x, v + 0.68, n - 0.36, 0.5, 0.42, 0.28), 0.05, 8);
    paint(max(disc(x, v + 0.66, 0.5, 0.44), 0.4 - n), 8);
    add(egg(x, v + 0.76, n - 0.54, 0.28, 0.22, 0.17), 7);
    const h = tube(ax, v, n, techHose);
    if (h < 0.1) add(h + 0.008 * sin(50 * (v < -0.5 && ax > 0.68 ? v : ax)), 6);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- BKM Caps: Doyle -----------------------------------------------------------------------------------
// A smooth tall key with a scowl pressed out of its upper half: heavy brows, glaring eyes, puffed cheeks and a small pursed mouth.

model('9689c2af', 'BKM Caps', 'Doyle', 'body eye iris pupil mouth', { mouth: 'body', iris: 'eye', pupil: 'iris', eye: 'body' }, (x, y, z) => {
  const Z = z - 0.6, k = 1.2, u = x / k, au = abs(u), n = Z * C - y * S, v = (y * C + Z * S - 0.14) / k;
  begin();
  add(wedge(x, y, z, 0.86, 0.34, 1.46, 0.5, 0.4), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (n > 0.1 && v > -0.75) {
    // The brows dive to the root of the nose.
    melt(limb(au, v, n, 0.1, 0.24, 0.49, 0.5, 0.4, 0.4, 0.115, 0.1), 0.12, 0);
    carve(egg(au - 0.34, v - 0.13, n - 0.64, 0.24, 0.12, 0.18), 0.06, 0);
    melt(egg(au - 0.46, v + 0.17, n - 0.38, 0.26, 0.2, 0.2), 0.1, 0);
    melt(limb(au, v, n, 0.2, 0.02, 0.49, 0.54, 0.02, 0.44, 0.045, 0.035), 0.05, 0);
    add(egg(au - 0.34, v - 0.14, n - 0.43, 0.165, 0.105, 0.1), 1);
    if (material() === 1) { const d = hypot(au - 0.335, v - 0.14); paint(d - 0.1, 2); paint(d - 0.05, 3); }
    melt(limb(u, v, n, 0, 0.24, 0.5, 0, -0.05, 0.65, 0.055, 0.1), 0.06, 0);
    melt(egg(au - 0.1, v + 0.09, n - 0.55, 0.09, 0.08, 0.1), 0.05, 0);
    // Pursed lips round a hole.
    melt(hypot(disc(u, v + 0.38, 0.12, 0.085), n - 0.52) - 0.07, 0.08, 0);
    carve(egg(u, v + 0.38, n - 0.6, 0.11, 0.075, 0.14), 0.03, 4);
  }
  return dist();
}, { step: 0.6 });

// --- Cantoclicks: Siumai ---------------------------------------------------------------------------------
// A square food box in three steps with a clasp in the middle of every side, and three dumplings standing in its tray.

const siumaiSpots = [[-0.27, -0.3], [-0.25, 0.32], [0.33, 0.03]];

model('1b0cb41d', 'Cantoclicks', 'Siumai', 'body rim floor wrap filling roe', { rim: 'body', floor: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  // Each step is a plate; the clasp is a slightly wider band across the middle.
  const step = (a, z0, z1, m) => add(smax(min(rect(x, y, a, a, 0.12), rect(ax, ay, a + 0.045, 0.24, 0.02), rect(ax, ay, 0.24, a + 0.045, 0.02)), max(z0 - z, z - z1), 0.03), m);
  step(1.0, 0, 0.46, 0);
  step(0.91, 0.4, 0.86, 0);
  step(0.925, 0.86, 0.92, 1);
  step(0.8, 0.9, 1.5, 0);
  carve(max(rect(x, y, 0.72, 0.72, 0.06), 1.44 - z), 0.02, 0);
  carve(max(rect(x, y, 0.66, 0.66, 0.06), 1.0 - z), 0.02, 0);
  if (z > 0.9) {
    paint(max(rect(x, y, 0.655, 0.655), z - 1.03), 2);
    if (z < 1.1) carve(max(abs(every(x, 5, 0.26)) - 0.035, rect(x, y, 0.6, 0.6), 0.97 - z), 0.02, 0);
    for (let i = 0; i < 3; i++) {
      const p = x - siumaiSpots[i][0], q = y - siumaiSpots[i][1], r = hypot(p, q);
      if (r > 0.5) continue;
      // Pleated wrapper, bulging in the middle, open at the top.
      const w = 0.27 + 0.05 * cos((z - 1.24) * 3.4) + 0.014 * sin(atan2(q, p) * 9 + i);
      add(smax(r - w, max(z - 1.56, 0.95 - z), 0.12), 3);
      add(egg(p, q, z - 1.52, 0.2, 0.19, 0.075), 4);
      add(min(ball(p + 0.045, q, z - 1.59, 0.06), ball(p - 0.045, q - 0.03, z - 1.59, 0.055), ball(p - 0.02, q + 0.06, z - 1.59, 0.055)), 5);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Death Dealer: Slumber V2 ----------------------------------------------------------------------------
// The coffin again, longer and lower, askew on a sharp steep key that is cast in two layers.

const slumberTwoLid = [-0.12, 0.47, 0.12, 0.47, 0.27, 0.22, 0.15, -0.47, -0.15, -0.47, -0.27, 0.22];

model('b5c1b6cc', 'Death Dealer', 'Slumber V2', 'body top coffin', { top: 'body', coffin: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.03, 0.02, 1.0), 0);
  paint(0.46 - z, 1);
  if (z > 0.8) {
    const u = x * 0.9 - (y - 0.03) * 0.436, w = (y - 0.03) * 0.9 + x * 0.436, d = poly(u, w, slumberTwoLid);
    add(max(d, z - 1.13, (d + z - 1.09) * 0.707), 2);
  }
  return dist();
}, { step: 0.75 });

// --- Kook: Croaks --------------------------------------------------------------------------------------------
// A pudgy frog with a domed head as wide as the key, a long pouting lip, bead eyes set far apart, and small feet under its chin.

model('71b8c5bb', 'Kook', 'Croaks', 'body eye ring foot belly', { ring: 'body', foot: 'body', belly: 'foot' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Haunches at the back, a chest that pouts under the lip, arms that come down to the feet.
  add(egg(ax - 0.74, y - 0.42, z - 0.42, 0.33, 0.5, 0.4), 0);
  melt(box(x, y - 0.04, z - 0.34, 0.78, 0.94, 0.36, 0.28), 0.08, 0);
  melt(limb(ax, y, z, 0.68, -0.6, 0.46, 0.72, -0.86, 0.14, 0.18, 0.16), 0.1, 0);
  melt(egg(ax - 0.71, y + 0.93, z - 0.1, 0.26, 0.21, 0.15), 0.05, 0);
  if (y < -0.7) {
    paint(egg(ax - 0.71, y + 1.08, z - 0.06, 0.23, 0.2, 0.17), 3);
    add(egg(x, y + 0.86, z - 0.1, 0.33, 0.2, 0.17), 4);
  }
  // The head looks up a little: a dome cut off by the lip, which arches in the middle over a pouting chin.
  const p = y * 0.92 - (z - 0.68) * 0.39, q = (z - 0.68) * 0.92 + y * 0.39;
  melt(egg(x, p + 0.5, q + 0.24, 0.72, 0.42, 0.28), 0.1, 0);
  const lip = -0.02 + 0.06 * smooth(0.5, 0, ax) + 0.1 * smooth(0.55, 0.85, ax);
  add(smax(egg(x, p - 0.05, q, 0.91, 0.95, 0.74), lip - q, 0.13), 0);
  if (p < 0 && q > -0.1) {
    // The line of the mouth, from cheek to cheek.
    if (p < -0.4 && q < 0.12) carve(max(hypot(q - lip + 0.045, max(0, dist())) - 0.04, ax - 0.62), 0.03, 0);
    // Eyes: a flat ring with a bead in it.
    if (hypot(ax - 0.51, p + 0.64, q - 0.36) < 0.35) {
      const e = dist(), d = disc((ax - 0.51) * 0.9 + (p + 0.64) * 0.43, (q - 0.36) * 0.8 + (p + 0.64) * 0.45, 0.13, 0.14);
      add(hypot(d, e) - 0.045, 2);
      add(hypot(max(d + 0.035, 0), e) - 0.04, 1);
    }
    carve(ball(ax - 0.085, p + 0.86, q - 0.24, 0.05), 0.02, 0);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#141216' } });

// --- KUG: The Decapitant -----------------------------------------------------------------------------------------
// A goblin's severed head on its back on a heap of cloth: chin up, a rag over the eyes, a bun, one pointed ear, a bound braid,
// and the neck sawn through at the front.

const decapBraid = [-0.62, 0.3, 1.0, 0.1, -0.76, 0.0, 0.92, 0.1, -0.8, -0.3, 0.78, 0.09, -0.8, -0.56, 0.6, 0.1];

model('9d0b934', 'KUG', 'The Decapitant', 'body face hair band lip nostril ear braid bun neck bone', { face: 'body', hair: 'body', band: 'hair', lip: 'face', nostril: 'lip', ear: 'face', braid: 'hair', bun: 'hair', neck: 'body', bone: 'neck' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Folds of cloth that run down on both sides.
  add(cap(x, y, z, 0.86, 0.2, 0, 0.72), 0);
  if (dist() > 0.95) return dist() - 0.75;
  melt(limb(ax, y, z, 0.7, -0.7, 0.42, 0.74, 0.7, 0.62, 0.22, 0.2), 0.12, 0);
  if (dist() < 0.14) swell(0.055 * sin(ax * 15 + 5 * noise(x * 2.4, y * 2.4, z * 2.4, 5) + 2 * y) * smooth(0.25, 0.5, ax) * smooth(1.12, 0.9, ax) + 0.03 * (noise(x * 8, y * 5, z * 8, 8) - 0.5));
  // The cut, turned up towards the front: a torn collar of skin round rings of flesh and bone.
  if (y < -0.2) {
    melt(limb(x, y, z, 0, -0.86, 0.42, 0, -0.3, 0.62, 0.4, 0.42), 0.06, 9);
    const m = (z - 0.43) * 0.57 - (y + 0.82) * 0.82, w = (z - 0.43) * 0.82 + (y + 0.82) * 0.57, a = atan2(w, x), r = hypot(x * 0.92, w), t = 0.03 * sin(a * 2 + 1) + 0.022 * sin(a * 5);
    add(max(r - 0.375 - t, abs(m - 0.18) - 0.14), 9);
    if (m > 0.15) {
      carve(max(r - 0.31 - t, 0.22 - m), 0.02, 10);
      add(max(abs(r - 0.18) - 0.045, abs(m - 0.25) - 0.05), 10);
      add(max(r - 0.065, abs(m - 0.25) - 0.05), 10);
    }
  }
  if (z > 0.5) {
    // Skull, a heavy jaw that hangs over the cut, a chin with a cleft.
    melt(egg(x, y - 0.4, z - 0.96, 0.7, 0.62, 0.52), 0.05, 1);
    melt(egg(x, y + 0.08, z - 1.02, 0.58, 0.56, 0.4), 0.12, 1);
    melt(limb(ax, y, z, 0.06, -0.56, 1.12, 0.14, -0.52, 1.12, 0.26, 0.23), 0.08, 1);
    carve(min(limb(x, y, z, -0.06, -0.7, 1.36, 0.1, -0.56, 1.4, 0.015), limb(x, y, z, 0.1, -0.72, 1.35, -0.04, -0.56, 1.4, 0.015)), 0.03, 1);
    // Nose, seen from below, and a mouth turned down at the corners.
    melt(limb(x, y, z, 0, 0.36, 1.46, 0, 0.16, 1.52, 0.1, 0.13), 0.06, 1);
    melt(ball(ax - 0.12, y - 0.16, z - 1.46, 0.08), 0.05, 1);
    carve(ball(ax - 0.075, y - 0.05, z - 1.5, 0.055), 0.02, 5);
    melt(limb(ax, y, z, 0, -0.13, 1.42, 0.2, -0.2, 1.34, 0.06, 0.04), 0.06, 4);
    carve(tube(ax, y, z, [0, -0.07, 1.47, 0.035, 0.16, -0.11, 1.42, 0.035, 0.26, -0.2, 1.34, 0.03]), 0.03, 4);
    // The rag, pulled tight over the eyes and sagging at the cheeks; hair combed back to the bun.
    const h = egg(x, y - 0.44, z - 0.97, 0.75, 0.64, 0.56), edge = y - 0.24 + 0.4 * smooth(0.15, 0.75, ax);
    if (h < 0.12) {
      const w = noise(x * 5, y * 9, z * 5, 3);
      add(smax(h - 0.02 - 0.035 * sin(y * 19 + 4 * w - 6 * ax * ax), max(-edge, y - 0.64), 0.05), 3);
      add(smax(h - 0.015 - 0.04 * sin(atan2(x, 1.1 - y) * 15 + 3 * w), 0.56 - y, 0.05), 2);
    }
    add(ball(x, y - 0.98, z - 1.34, 0.2), 8);
    add(tube(x, y, z, decapBraid), 7);
    if (material() === 7) swell(0.02 * sin(y * 28));
    // Ear: a leaf with a hollow, only on this side.
    const p = x - 0.86, q = y - 0.42, e = max(poly(p * 0.9 + (z - 1.16) * 0.44, q, [-0.3, -0.14, -0.05, -0.19, 0.36, 0.14, 0.02, 0.2, -0.3, 0.14]), abs((z - 1.16) * 0.9 - p * 0.44) - 0.05);
    add(e, 6);
    carve(egg(p + 0.02, q, z - 1.24, 0.16, 0.1, 0.07), 0.03, 6);
  }
  return max(dist(), -z);
}, { step: 0.55 });

// --- Lazy Factory: MeowHe -----------------------------------------------------------------------------------------
// A lucky cat dressed for a parade: a wide grin, a swirl for one eye and a peppermint for the other, a rope over the head
// with flowers on it, one paw up, the other holding a pleated golden apron.

const meowRope = [0, 0.94, 0.5, 0.06, 0.34, 0.93, 0.46, 0.065, 0.66, 0.74, 0.36, 0.065, 0.88, 0.42, 0.24, 0.065];
const meowTooth = [-0.64, 0.25, -0.46, 0.12, -0.22, 0.04, 0, 0.02, 0.22, 0.04, 0.46, 0.12, 0.64, 0.25, 0.52, 0.0, 0.28, -0.16, 0, -0.21, -0.28, -0.16, -0.52, 0.0];
const meowPeak = [-1, 1.2, -1, 0.5, 0, 0.5, 0.1, 0.7, 0.36, 0.79, 0.6, 0.68, 0.74, 0.46, 1, 0.4, 1, 1.2];

model('ee62b76b', 'Lazy Factory', 'MeowHe', 'body face rim swirl candy stripe nose sleeve paw bib rope flower ear', { rim: 'body', stripe: 'rim', sleeve: 'body', paw: 'face', flower: 'rope', ear: 'body', swirl: 'face', candy: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.34, 1.3, 0.4, 0.24), hypot(x * 0.82, y * 0.82, z * 0.4) - 0.95, 0.2), 0);
  if (dist() > 0.7) return dist() - 0.45;
  // Head, wider than the body, with a tuft of mane behind.
  melt(egg(x, v - 0.38, n - 0.06, 0.94, 0.7, 0.5), 0.06, 0);
  if (n < 0.4 && v > 0.2) melt(egg(x, v - 0.78, n + 0.16, 0.66, 0.42, 0.42), 0.04, 12);
  if (z > 1.1) pointEar(ax, y, z, 0.7, 0.42, 1.36, 0.26, 0.46, 0.25, 0, 12);
  // Sleeves on both sides, a cuff and a paw at the end of each.
  if (v < 0.4) {
    add(egg(ax - 0.8, v + 0.4, n - 0.12, 0.34, 0.42, 0.34), 7);
    add(limb(x, v, n, -0.92, -0.2, 0.3, -0.95, 0.1, 0.4, 0.19, 0.15), 7);
  }
  if (n > 0.1) {
    // Face: a white mask with a fringe of fur on the cheeks, under a dark widow's peak.
    const g = disc(x, v - 0.3, 0.76, 0.54) - 0.04 * abs(sin(atan2(v - 0.3, x) * 7)) * smooth(0.4, 0.65, ax) * smooth(0.6, 0.3, v), top = n - 0.72 + 0.26 * x * x;
    add(smax(g, top, 0.08), 1);
    if (material() === 1 && v > 0.4) paint(poly(ax, v, meowPeak), 0);
    if (dist() < 0.3) {
      // Eyes: a lollipop swirl and a peppermint, both in thick rims.
      const p = x + 0.32, q = x - 0.29, w = v - 0.5, rp = hypot(p, w), rq = hypot(q, w);
      add(smax(rp - 0.235, top - 0.07, 0.03), 2);
      add(smax(rp - 0.17, top - 0.09, 0.03), 3);
      if (rp < 0.17) carve(coil(p, w, top - 0.1, 0.17, 2, 0.026), 0.01, 3);
      add(smax(rq - 0.26, top - 0.07, 0.03), 2);
      add(smax(rq - 0.2, top - 0.12 + 1.2 * rq * rq, 0.03), 4);
      if (material() === 4 && rq > 0.035 && sin(6 * atan2(w, q) + 9 * rq) > 0.1) paint(-1, 5);
      add(egg(x + 0.02, v - 0.24, top - 0.03, 0.14, 0.1, 0.09), 6);
      // The grin: a long crescent with a zigzag between the teeth.
      const s = poly(x, v, meowTooth);
      if (s < 0.1 && top < 0.1) carve(max(s, -top - 0.03), 0.02, 1);
      if (s < 0.03) carve(max(abs(v + 0.13 - 0.55 * x * x - 0.24 * abs(((x * 4.2 + 60) % 1) - 0.5)) - 0.02, -top - 0.09), 0.01, 1);
    }
    // Rope, bells and flowers.
    if (v > 0.2) {
      const r = tube(ax, v, n, meowRope);
      if (r < 0.1) add(r + 0.016 * sin(40 * (ax - v)), 10);
      add(min(egg(ax - 0.1, v - 0.92, n - 0.58, 0.09, 0.065, 0.05), egg(x, v - 1.02, n - 0.52, 0.075, 0.065, 0.05), egg(x, v - 0.83, n - 0.64, 0.075, 0.065, 0.05)), 11);
    }
    add(ball(x - 0.94, v - 0.22, n - 0.36, 0.145), 11);
    add(egg(x + 0.93, v - 0.32, n - 0.48, 0.19, 0.2, 0.17), 8);
    if (x < -0.6 && v > 0) add(min(ball(x + 0.93, v - 0.27, n - 0.64, 0.065), ball(abs(x + 0.93) - 0.055, v - 0.42, n - 0.6, 0.042), ball(abs(x + 0.93) - 0.14, v - 0.36, n - 0.57, 0.04)), 1);
    if (v < 0.1) {
      add(min(egg(x + 0.98, v + 0.12, n - 0.42, 0.09, 0.09, 0.07), egg(x + 0.84, v + 0.44, n - 0.44, 0.09, 0.09, 0.07), egg(x - 1.02, v + 0.24, n - 0.3, 0.08, 0.1, 0.08)), 11);
      // Apron, gathered into pleats that swing out to the right.
      const c = v + 0.58 - 0.1 * x + 0.12 * smooth(0.4, 0.9, x), k = 0.05 * sin(x * 15 + 2.4 * v);
      add(smax(rect(x - 0.1, c, 0.66, 0.27, 0.08), n - 0.54 - k + 0.2 * x * x, 0.08), 9);
      add(egg(x - 0.56, v + 0.3, n - 0.62, 0.24, 0.19, 0.17), 8);
      if (material() === 8 && x > 0) carve(min(limb(x, v, n, 0.46, -0.5, 0.8, 0.48, -0.34, 0.82, 0.02), limb(x, v, n, 0.59, -0.5, 0.8, 0.59, -0.36, 0.82, 0.02)), 0.03, 8);
      add(tube(x, v, n, [-0.8, -0.86, 0.3, 0.07, 0, -0.93, 0.42, 0.07, 0.8, -0.86, 0.3, 0.07]), 10);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { nose: '#17151a' } });

// --- Lilith Project: Broken MECHA --------------------------------------------------------------------------------------
// The first war machine with half of its armour gone: on the left the bare head of the thing inside, on the right the mask,
// the deck and one grab handle, all with torn edges.

const BMECHAC = cos(0.85), BMECHAS = sin(0.85);
const bmechaMask = [-0.1, 0.72, 0.02, 0.7, 0.62, 0.76, 0.7, 0.62, 0.86, 0.66, 0.9, 0.48, 0.6, 0.24, 0.3, 0.0, 0.34, -0.06, 0.62, 0.02, 0.92, 0.16, 0.98, 0.0, 0.84, -0.06, 0.8, -0.28, 0.62, -0.2, 0.56, -0.42, 0.4, -0.34, 0.14, -0.46, -0.16, -0.44, -0.44, -0.24, -0.22, -0.04, -0.1, 0.24, -0.2, 0.44];
const bmechaEye = [0.3, -0.02, 0.62, 0.24, 0.94, 0.5, 0.94, 0.2, 0.66, 0.04, 0.36, -0.06];
const bmechaJaw = [1.3, 0.1, 1.0, 0.0, 0.92, -0.3, 0.8, -0.34, 0.78, -0.56, 0.68, -0.6, 0.62, -0.46, 0.48, -0.54, 0.46, -0.78, 0.34, -0.8, 0.28, -0.68, 0.12, -0.74, -0.1, -0.62, -0.28, -0.46, -0.44, -0.58, -0.57, -0.26, -0.69, -0.44, -0.79, -0.02, -0.93, -0.3, -1.3, -0.3, -1.3, -1.6, 1.3, -1.6];
const bmechaTear = (y) => 0.06 * sin(y * 11 + 1) + 0.04 * sin(y * 23);

model('c6f244ec', 'Lilith Project', 'Broken MECHA', 'body mask eye under tab handle skull iris tooth', { mask: 'body', under: 'body', eye: 'under', tab: 'mask', handle: 'body', skull: 'body', iris: 'skull', tooth: 'under' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * BMECHAC + Z * BMECHAS, n = Z * BMECHAC - y * BMECHAS, f = n - 0.46 + 0.16 * ax;
  begin();
  const w = 1 - 0.07 * z, side = rect(x, y - 0.03 * z, w, w, 0.1), roof = z - 1.38 - 0.08 * y + 0.12 * ax, tear = bmechaTear(y + z) - x;
  add(smax(smax(side, roof, 0.05), max(f + 0.09, -z, tear - 0.05), 0.04), 3);
  // The head inside: swept back, a ridge that curls round an almond eye, a groove for the mouth.
  add(smax(smax(side + 0.02, roof + 0.02, 0.3), max(f + 0.02, -z, x - 0.02 - 0.28 * smooth(-0.25, 0.05, v), -0.7 - v), 0.2), 6);
  if (dist() > 0.4) return dist() - 0.28;
  if (x < 0.1 && v > -0.6 && material() === 6) {
    melt(egg(x + 0.46, v - 0.7, n - 0.26, 0.44, 0.38, 0.32), 0.1, 6);
    const e = (x + 0.6) * 0.84 + (v - 0.14) * 0.54, q = (v - 0.14) * 0.84 - (x + 0.6) * 0.54, d = max(disc(e, q - 0.14, 0.36, 0.32), disc(e, q + 0.14, 0.36, 0.32));
    // The eye: a raised rim, a hollow, a ringed bead.
    if (d < 0.25) {
      const t = dist();
      melt(hypot(d - 0.04, t) - 0.05, 0.04, 6);
      carve(max(d, -t - 0.09), 0.02, 6);
      add(hypot(max(hypot(e, q) - 0.09, 0), t + 0.05) - 0.055, 7);
      carve(ball(e, q, t - 0.03, 0.05), 0.02, 7);
    }
    melt(tube(x, v, n, [-0.94, 0.5, 0.16, 0.05, -0.56, 0.6, 0.44, 0.06, -0.26, 0.4, 0.5, 0.06, -0.26, 0.0, 0.46, 0.05]), 0.05, 6);
    carve(tube(x, v, n, [-0.8, 1.02, 0.18, 0.03, -0.46, 0.8, 0.54, 0.03, -0.14, 0.7, 0.54, 0.03]), 0.05, 6);
  }
  const whole = tear;
  // The deck, its spine and the handle, on the armoured side only.
  if (z > 1.0) {
    add(max(side - 0.02, roof - 0.03, f - 0.1, 0.65 - 0.08 * ax - v, whole), 0);
    add(smax(max(ax - 0.04 - 0.16 * smooth(0, 0.9, y), side), max(roof - 0.09, f - 0.12, 1.15 - z), 0.12), 0);
    const h = rect(x - 0.6, y - 0.52, 0.23, 0.15, 0.06);
    add(smax(h, max(roof - 0.15, 1.1 - z), 0.05), 5);
    carve(max(h + 0.085, 0.06 - roof), 0.02, 5);
    if (roof > -0.06 && x > 0) carve(line(x, y, 0.28, 0.2, 0.5, 0.26, 0.025), 0.03, 0);
  }
  if (f < 0.0 && z < 1.4) add(max(side - 0.04, z - 1.3, f + 0.1, whole, min(0.62 - z - 0.3 * sin(y * 5), abs(y - 0.45) - 0.24)), 0);
  if (f > -0.25) {
    const plate = (p, h, m) => add(max(poly(x, v, p), f - h, -0.25 - f, side - 0.03, -z), m);
    plate(bmechaEye, 0.03, 2);
    plate(bmechaJaw, 0.07, 0);
    if (v < -0.8 && f > -0.02) carve(max(v + 1.0 - 0.07 * abs(sin(x * 4.4 + 0.6)), 0.02 - f, x - 0.62), 0.02, 8);
    const k = poly(x, v, bmechaMask);
    add(smax(max(k, side - 0.03, -0.25 - f), f - 0.1 - 0.05 * smooth(-0.1, -0.4, v) * smooth(0.6, 0, ax), 0.05), 1);
    add(max(rect(x, v + 0.78, 0.1, 0.17, 0.03), f - 0.15, -0.2 - f), 4);
  }
  return dist();
}, { step: 0.6 });

// --- Mariotheguy: Mury -----------------------------------------------------------------------------------------------------
// A plain key turned puppy: an ear folded over each side, two bead eyes high on the front, and worried eyebrows.

model('c428de1', 'Mariotheguy', 'Mury', 'body ear brow eye', { ear: 'body', brow: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.66, 0.24, 0, 1.1), 0);
  // Ears grow out of the top, bend at the edge and hang down the sides, wider towards the tip.
  melt(tube(ax, y, z, [0.5, -0.2, 1.08, 0.12, 0.72, -0.15, 1.05, 0.15, 0.88, -0.02, 0.84, 0.16]), 0.02, 1);
  const t = (ax - 0.93) * 0.95 + (z - 0.58) * 0.3, u = (z - 0.58) * 0.95 - (ax - 0.93) * 0.3;
  melt(egg(t, (y - 0.12) * 0.9 + u * 0.42, u * 0.9 - (y - 0.12) * 0.42, 0.16, 0.31, 0.42), 0.05, 1);
  if (y < 0) {
    add(ball(ax - 0.24, y + 0.85, z - 0.62, 0.12), 3);
    add(limb(ax, y, z, 0.13, -0.73, 0.95, 0.42, -0.79, 0.83, 0.085, 0.075), 2);
  }
  return dist();
}, { step: 0.75 });

// --- Ochre + Moss: DSA -------------------------------------------------------------------------------
// The low DSA blank: straight sloping sides, round edges and a shallow round dish. The pour does the rest.

model('304560ba', 'Ochre + Moss', 'DSA', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0, 0.9), 0);
  carve(ball(x, y - 0.04, z - 3.4, 2.6), 0.05, 0);
  return dist();
}, { step: 0.8 });

// --- Psycho Keycaps: Caspin --------------------------------------------------------------------------
// A little owl of a cap: a thick tile of a face laid over the key, three goggling eyes in an arc,
// curled horns at the corners, a feathered wing on each side and three studs along the back.

model('ae5a381b', 'Psycho Keycaps', 'Caspin', 'body face ear wing rim eye stud', { stud: 'ear', rim: 'eye' }, (x, y, z) => {
  const ax = abs(x), q = (z - 1.1) * 0.976 - y * 0.216, p = y * 0.976 + (z - 1.1) * 0.216;
  begin();
  add(cap(x, y, z, 0.78, 0.06, 0, 1.06), 0);
  // Wings: long leaves standing off the flanks, combed downwards.
  if (ax > 0.6) {
    const e = (y + 0.08) * 0.94 - (z - 0.62) * 0.34, f = (z - 0.62) * 0.94 + (y + 0.08) * 0.34;
    add(egg(ax - 0.9, e, f, 0.17, 0.36, 0.52), 3);
    if (material() === 3 && dist() < 0.05) swell(0.028 * sin(e * 26 + 5 * noise(e * 3, f * 2.4, 1, 4)) - 0.01);
  }
  if (z > 0.7) {
    add(smax(rect(x, p, 0.66, 0.78, 0.17), abs(q) - 0.15, 0.09), 1);
    add(tube(ax, y, z, [0.62, 0.58, 1.3, 0.19, 0.78, 0.6, 1.42, 0.17, 0.86, 0.66, 1.62, 0.05]), 2);
    for (let i = -1; i < 2; i++) add(egg(x - 0.34 * i, y - 0.84, z - 1.22, 0.12, 0.09, 0.1), 6);
    if (q > 0) {
      const mid = ax < 0.18, u = mid ? x : ax - 0.33, w = p - (mid ? 0.4 : 0.14);
      add(egg(u, w, q - 0.16, 0.19, 0.19, 0.09), 4);
      add(ball(u, w, q - 0.2, 0.145), 5);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Sludgekidd: Oooze It ----------------------------------------------------------------------------
// A pitted lump of slime with a face piped onto it: two ring eyes, a smaller ring for a nose, a long
// drooping mouth, and something running out of all three.

const ooozeLip = [0, 0.02, 0.36, 0.08, 0.3, -0.08, 0.36, 0.08, 0.58, -0.26, 0.34, 0.08, 0.74, -0.52, 0.28, 0.085, 0.6, -0.66, 0.28, 0.085, 0.38, -0.52, 0.34, 0.085, 0, -0.4, 0.38, 0.085];
const ooozePit = [[-0.34, 0.86, 0.14], [0.2, 0.92, 0.12], [0.62, 0.84, 0.11], [-0.72, 0.84, 0.1], [0.0, 0.76, 0.08], [-0.9, -0.1, 0.08], [0.88, -0.24, 0.09], [-0.5, -0.86, 0.1], [0.3, -0.9, 0.12], [-0.05, -0.76, 0.07], [0.72, -0.84, 0.08]];

model('e296dfc8', 'Sludgekidd', 'Oooze It', 'body ring hole goo', { ring: 'body', hole: 'body', goo: 'ring' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.2, 1.26, 0.28, 0.24), hypot(x * 0.82, y * 0.82, (z - 0.2) * 0.62) - 1.04, 0.1), 0);
  if (dist() < 0.1) {
    swell(0.03 * (noise(x * 3, y * 3, z * 3, 5) - 0.5));
    if (n > -0.2) for (const [a, b, r] of ooozePit) carve(egg(x - a, v - b, n - 0.28 + 0.55 * max(0, b - 0.72), r * 1.2, r * 1.2, r), 0.05, 0);
    else carve(ball(y - round(y / 0.42) * 0.42, z - 0.25 - round((z - 0.25) / 0.4) * 0.4, ax - 0.98 + 0.12 * z, 0.09), 0.05, 0);
  }
  if (n > 0 && v < 0.8) {
    // Eyes and nose: a deep bowl with a hole at the bottom, a fat bead of slime round it.
    const side = ax > 0.27, u = side ? ax - 0.59 : x, w = v - (side ? 0.34 : 0.44), R = side ? 0.245 : 0.16, t = side ? 0.1 : 0.085;
    carve(egg(u, w, n - 0.36, R, R, 0.24), 0.05, 2);
    add(hypot(hypot(u, w) - R, n - 0.33) - t, 1);
    // The mouth, open right to its drooping corners.
    carve(max(poly(ax, v, [-0.1, -0.02, 0.3, -0.08, 0.58, -0.26, 0.74, -0.52, 0.6, -0.66, 0.38, -0.52, -0.1, -0.4]), 0.14 - n), 0.05, 2);
    add(tube(ax, v, n, ooozeLip), 1);
    // What runs out: a tear from each eye, three fat drops from the mouth.
    add(tube(ax, v, n, [0.59, 0.28, 0.24, 0.05, 0.62, 0.12, 0.46, 0.08, 0.66, -0.02, 0.48, 0.095, 0.68, -0.13, 0.44, 0.09]), 3);
    add(tube(x, v, n, [0.12, -0.2, 0.26, 0.08, 0.12, -0.36, 0.48, 0.12, 0.12, -0.52, 0.48, 0.1]), 3);
    melt(limb(abs(x - 0.12), v, n, 0.02, -0.42, 0.5, 0.13, -0.6, 0.44, 0.09, 0.075), 0.03, 3);
    melt(limb(x, v, n, 0.12, -0.44, 0.52, 0.12, -0.7, 0.46, 0.09, 0.075), 0.03, 3);
  }
  return dist();
}, { step: 0.7 });

// --- trmk: PinBot (BROCAPS X TRMKCAPS) ---------------------------------------------------------------
// A robot's armoured scowl bolted onto a key: brow plates over slit eyes, a square stud on the forehead,
// a heavy jaw below with a small block on it, and pins sticking out all round.

const pinbotPin = (a, b, c, r) => max(hypot(a, b) - r, abs(c) - 0.09);

model('803c89c5', 'trmk', 'PinBot (BROCAPS X TRMKCAPS)', 'body mask jaw eye pin chin ear block', { mask: 'body', jaw: 'mask', chin: 'jaw', ear: 'body', block: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.78, 0.04, 1.24, 0.12, 0.06), 0);
  // Pods on the flanks: a strap and an oval, both rough.
  if (ax > 0.5) {
    add(max(min(rect(y - 0.26, z - 0.84, 0.13, 0.3, 0.03), disc(y - 0.06, z - 0.54, 0.21, 0.27)), abs(ax - 0.95 + 0.2 * z) - 0.07), 6);
    if (material() === 6 && dist() < 0.04) swell(0.05 * noise(x * 9, y * 9, z * 9, 2));
  }
  if (n > -0.1) {
    // The jaw is the front edge of the key, thick and bevelled.
    add(smax(max(rect(x, v + 0.26, 0.8, 0.34, 0.03), ax * 0.97 - 0.12 * v - 0.78), smax(n - 0.29, n * 0.7 - v * 0.7 - 0.54, 0.03), 0.04), 2);
    if (v < 0) add(smax(rect(x, v + 0.46, 0.14, 0.17, 0.02), smax(n - 0.36, n * 0.7 - v * 0.7 - 0.62, 0.03), 0.03), 5);
    if (v > -0.2) {
      // The mask: cheeks, forehead, then the brow plates over them, eyes sunk between.
      add(smax(poly(ax, v, [-0.1, 0.03, 0.42, -0.01, 0.64, 0.08, 0.84, 0.3, 0.84, 0.44, -0.1, 0.44]), n - 0.33, 0.03), 1);
      add(smax(rect(x, v - 0.74, 0.8, 0.27, 0.08), n - 0.34 - 0.1 * (0.74 - v), 0.04), 1);
      carve(max(poly(ax, v, [0.13, 0.22, 0.16, 0.36, 0.7, 0.46, 0.66, 0.25, 0.36, 0.17]), 0.17 - n), 0.02, 3);
      add(smax(poly(ax, v, [0.07, 0.34, 0.07, 0.56, 0.86, 0.72, 0.88, 0.48]), n - 0.44, 0.03), 1);
      add(smax(poly(ax, v, [-0.1, 0.08, 0.08, 0.08, 0.05, 0.6, -0.1, 0.6]), n - 0.44, 0.03), 1);
      add(smax(rect(x, v - 0.78, 0.18, 0.18, 0.02), n - 0.47, 0.03), 7);
      // Pins: out of the plates, up from the top edge and off both sides.
      add(min(pinbotPin(ax - 0.46, v - 0.76, n - 0.42, 0.06), pinbotPin(x, v - 0.78, n - 0.5, 0.06), pinbotPin(ax - 0.54, v - 0.1, n - 0.38, 0.06)), 4);
      add(min(pinbotPin(ax - 0.52, n - 0.2, v - 1.05, 0.055), pinbotPin(x, n - 0.34, v - 1.02, 0.055), pinbotPin(v - 0.28, n - 0.22, ax - 0.92, 0.055)), 4);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#5c1420', pin: '#e8a850' } });

// --- Vice Caps: Stiletto -----------------------------------------------------------------------------
// One high-heeled shoe in side view, lying on the top of a tall smooth key: a thin heel, a steep arch
// and a platform under the toe.

const stilettoUpper = [-0.47, 0.36, -0.43, 0.48, -0.32, 0.54, -0.16, 0.5, 0.02, 0.3, 0.12, 0.04, 0.26, -0.09, 0.42, -0.14, 0.51, -0.26, 0.5, -0.34, 0.04, -0.36, -0.2, 0.12, -0.32, 0.22];

model('19f5217d', 'Vice Caps', 'Stiletto', 'body top shoe', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.67, 0.06, 0.03, 1.24), 0);
  paint(1.17 - z, 1);
  if (z > 1.0) {
    const w = y - 0.02, up = poly(x, w, stilettoUpper), sole = poly(x, w, [0.02, -0.31, 0.5, -0.31, 0.46, -0.47, 0.03, -0.47]);
    raise(line(x, w, -0.36, 0.3, -0.38, -0.44, 0.038 + 0.05 * smooth(0, 0.3, w)), 0.1, 2, 0.04);
    raise(max(abs(x + 0.38) - 0.055, abs(w + 0.43) - 0.05), 0.1, 2, 0.02);
    raise(sole, 0.15, 2, 0.04);
    if (up < 0.1) add(smax(up, z - 1.24 - 0.2 * smooth(0.02, -0.14, up), 0.03), 2);
    if (material() === 2) sink(min(line(x, w, 0.0, -0.33, 0.52, -0.3, 0.012), line(x, w, 0.1, -0.2, 0.44, -0.16, 0.01)), 0.05, 2, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- Deathcaps: Clarence -----------------------------------------------------------------------------
// A square skull that fills the whole key: wide sockets, a long open nose, knuckly cheekbones and a row
// of long upper teeth sticking out over an empty chin.

model('f3d3be63', 'Deathcaps', 'Clarence', 'body socket nose cheek tooth chin', { socket: 'body', nose: 'socket', cheek: 'body', tooth: 'body', chin: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.12, 1.36, 0.24, 0.14), 0);
  if (n > -0.3) {
    paint(max(v + 0.42, 0.1 - n), 5);
    // Cheekbones push out past the sides, hollow underneath.
    melt(egg(ax - 0.64, v + 0.02, n - 0.08, 0.42, 0.25, 0.36), 0.2, 3);
    carve(egg(ax - 0.68, v + 0.42, n - 0.4, 0.2, 0.17, 0.18), 0.1, 0);
    if (n > 0) {
      // The brow ridge and the rims.
      melt(hypot(disc(ax - 0.5, v - 0.54, 0.41, 0.34), n - 0.25) - 0.06, 0.12, 0);
      carve(max(egg((ax - 0.5) * 0.97 - (v - 0.54) * 0.24, (v - 0.54) * 0.97 + (ax - 0.5) * 0.24, n - 0.4, 0.39, 0.3, 0.62), -0.1 - n), 0.07, 1);
      // Upper jaw: one mass, split into long uneven teeth that stop short in mid-air.
      melt(smax(egg(x, v + 0.0, n - 0.26, 0.6, 0.56, 0.46), -0.42 - v + 0.05 * sin(x * 9 + 1), 0.05), 0.06, 4);
      if (v < 0.14 && v > -0.44 && dist() < 0.08 && ax < 0.56) {
        const u = x + 0.05 * sin(x * 7 + 1);
        sink(abs(abs(every(u, 5, 0.2)) - 0.1) - 0.018, 0.11 * smooth(0.14, -0.1, v), 4, 0.05);
      }
      // The nose: two standing walls round a long triangular hole.
      melt(tube(ax, v, n, [0, 0.66, 0.42, 0.08, 0.15, 0.36, 0.6, 0.065, 0.27, 0.12, 0.64, 0.075, 0.12, 0.05, 0.71, 0.06, 0, 0.1, 0.73, 0.05]), 0.05, 0);
      carve(max(poly(ax, v, [-0.1, 0.6, 0, 0.58, 0.19, 0.15, 0, 0.13, -0.1, 0.13]), 0.24 - n), 0.04, 2);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Stupid Fruit: Nose Knows ------------------------------------------------------------------------
// A tall block of a face, all nose: heavy brows in three lumps, tired eyes, a gaping mouth with a thick
// under-lip, and a chin that sags in folds to the bottom edge.

model('8170ec42', 'Stupid Fruit', 'Nose Knows', 'body nose eye mouth', { nose: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.36, 0.2, 0.22), 0);
  if (dist() > 0.8) return dist() - 0.45;
  if (n > -0.5) {
    // Folds under the chin, each one hanging over the next.
    if (v < -0.4) for (let i = 0; i < 3; i++) melt(max(tube(ax, v, n, [0, -0.7 - 0.15 * i, 0.24 - 0.05 * i, 0.12, 0.6, -0.69 - 0.15 * i, 0.2 - 0.05 * i, 0.12, 0.9, -0.6 - 0.15 * i, 0.06 - 0.05 * i, 0.11]), 0.02 - z), 0.01, 0);
    if (v > 0.2) {
      add(egg(ax - 0.52, v - 0.58, n - 0.2, 0.27, 0.25, 0.25), 2);
      // Brows: a fat lump over each eye and a third between them.
      melt(tube(ax, v, n, [0.27, 0.9, 0.32, 0.14, 0.5, 0.96, 0.32, 0.18, 0.76, 0.86, 0.22, 0.15, 0.9, 0.62, 0.12, 0.1]), 0.02, 0);
      melt(limb(x, v, n, 0, 1.02, 0.22, 0, 0.74, 0.36, 0.14, 0.14), 0.02, 0);
      melt(tube(ax, v, n, [0.24, 0.42, 0.34, 0.06, 0.5, 0.33, 0.36, 0.07, 0.82, 0.42, 0.2, 0.07]), 0.05, 0);
    }
    if (n > 0) {
      // The mouth and its two lips: the lower one is a trough.
      melt(egg(x, v + 0.24, n - 0.14, 0.94, 0.42, 0.32), 0.08, 0);
      if (dist() < 0.08 && v > 0) sink(min(line(ax, v, 0.46, 0.23, 0.84, 0.27, 0.014), line(ax, v, 0.54, 0.13, 0.86, 0.15, 0.014)), 0.06, 0, 0.05);
      melt(tube(ax, v, n, [0, -0.5, 0.48, 0.13, 0.5, -0.48, 0.44, 0.13, 0.78, -0.38, 0.32, 0.12, 0.84, -0.18, 0.26, 0.09]), 0.04, 0);
      melt(tube(ax, v, n, [0.2, 0.06, 0.46, 0.08, 0.5, 0.05, 0.42, 0.08, 0.84, -0.08, 0.26, 0.08]), 0.06, 0);
      carve(max(poly(ax, v, [-0.1, 0.0, 0.44, -0.04, 0.7, -0.14, 0.7, -0.32, 0.56, -0.37, -0.1, -0.38]) - 0.02, 0.22 - n), 0.04, 3);
      // The nose: a straight bridge, a round tip and two bulbs.
      melt(limb(x, v, n, 0, 0.58, 0.38, 0, 0.14, 0.62, 0.17, 0.26), 0.05, 1);
      melt(egg(x, v - 0.05, n - 0.7, 0.24, 0.19, 0.2), 0.04, 1);
      melt(ball(ax - 0.35, v - 0.05, n - 0.58, 0.175), 0.03, 1);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#2a2622' } });

// --- Aero Keys: MechaShark ---------------------------------------------------------------------------
// A shark coming straight up out of the board: flat sides, a slit eye low on the flank, and the whole top
// of the key split into two jaws, the thick snout behind and the thin lower lip in front, with cones for teeth.

const mechasharkGape = [-1.3, 2.4, -1.3, 1.5, -0.74, 1.46, -0.6, 1.2, -0.36, 0.92, -0.1, 0.8, 0.14, 0.98, 0.34, 1.26, 0.5, 1.56, 0.6, 1.84, 0.62, 2.4];
const mechasharkTeeth = [[0.2, 0.56, 1.72, 0.3, 1.86], [0.5, 0.48, 1.54, 0.2, 1.68], [0.6, 0.34, 1.3, 0.06, 1.44], [0.65, 0.16, 1.06, -0.12, 1.2], [0.18, -0.8, 1.42, -0.72, 1.72], [0.48, -0.76, 1.38, -0.66, 1.66], [0.62, -0.6, 1.2, -0.5, 1.48], [0.67, -0.42, 1.02, -0.3, 1.26]];

model('52e1b4d1', 'Aero Keys', 'MechaShark', 'body tooth mouth eye pupil', { tooth: 'body', mouth: 'body', eye: 'body', pupil: 'tooth' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.7, 0.1, 0, 1.86), hypot(ax * 0.8, y * 0.62, max(0, z - 0.5) * 0.52) - 0.92, 0.1), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // The lower jaw is set back from the flat cheek; folds run round the corner of the mouth.
  const c = y - 0.12 + 0.3 * z;
  if (ax > 0.5) carve(max(c, 0.93 - 0.165 * z - ax), 0.03, 0);
  if (ax > 0.5 && c < 0 && dist() < 0.08) {
    const r = hypot(y + 0.05, z - 0.96);
    sink(max(min(abs(r - 0.36), abs(r - 0.56)) - 0.02, z - 0.9), 0.05, 0, 0.05);
  }
  // The gape runs right through; the throat goes deeper between the jaws.
  carve(poly(y, z, mechasharkGape), 0.05, 0);
  carve(egg(x, y + 0.14 - 0.12 * (z - 1), z - 1.2, 0.56, 0.42, 0.78), 0.06, 2);
  if (z > 0.7) for (const [a, b, h, e, f] of mechasharkTeeth) melt(limb(ax, y, z, a, b, h, a * 0.96, e, f, 0.125, 0.03), 0.03, 1);
  // Eye: a long upright slit near the back edge, a round pupil in it.
  if (ax > 0.6) {
    const p = y - 0.5 + 0.06 * (z - 0.7), q = z - 0.76;
    sink(max(hypot(p + 0.36, q) - 0.54, hypot(p - 0.36, q) - 0.54), 0.07, 3, 0.02);
    add(ball(p, q, ax - 0.84, 0.14), 4);
  }
  return dist();
}, { step: 0.65 });

// --- Atelier Axiom: RK-01 ----------------------------------------------------------------------------
// A plain key with sharp edges. The pattern of cells is inside it, seen through the resin.

model('8f6abfe8', 'Atelier Axiom', 'RK-01', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.05, 0.05, 1.04), 0);
  paint(0.97 - z, 1);
  return dist();
}, { step: 0.8 });

// --- B.o.B Handcraft: Rudolph ------------------------------------------------------------------------
// The reindeer's head resting on a flat base with a green collar: a huge red nose at the front edge,
// two forked antlers, pointed ears and a little Santa hat between them.

model('b34e4402', 'B.o.B Handcraft', 'Rudolph', 'body base scarf nose eye hat trim pom antler', { base: 'body', antler: 'body', pom: 'trim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.13, 1.02, 1.02, 0.13, 0.1), 1);
  add(box(x, y, z - 0.32, 0.98, 0.98, 0.16, 0.12) - 0.03 * sin(x * 7 + 1) * sin(y * 6), 2);
  // The head: broad at the back, narrower and lower towards the nose.
  add(smax(box(x, y - 0.02, z - 0.76, 0.83 + 0.13 * y, 0.9, 0.72, 0.34), n - 0.46, 0.34), 0);
  if (n > -0.3) {
    add(ball(x, v + 0.6, n - 0.5, 0.36), 3);
    add(egg(ax - 0.4, v - 0.14, n - 0.42, 0.14, 0.17, 0.1), 4);
    // Ears lie out to the sides under the antlers.
    melt(tube(ax, v, n, [0.62, 0.5, 0.26, 0.17, 0.86, 0.48, 0.36, 0.13, 1.08, 0.52, 0.5, 0.03]), 0.05, 0);
    add(tube(ax, v, n, [0.56, 0.84, 0.2, 0.13, 0.7, 0.94, 0.44, 0.115, 0.64, 1.06, 0.68, 0.14]), 8);
    melt(limb(ax, v, n, 0.68, 0.9, 0.4, 0.97, 0.86, 0.5, 0.115, 0.13), 0.03, 8);
    // Hat: a fur ring, a red cushion in it and the bobble on top.
    add(hypot(disc(x, v - 0.68, 0.31, 0.27), n - 0.5) - 0.085, 6);
    add(egg(x, v - 0.7, n - 0.46, 0.3, 0.26, 0.26), 5);
    add(ball(x, v - 0.94, n - 0.72, 0.19), 7);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Black Mage Caps: Merlin the Menace, The Awful Apprentice ----------------------------------------
// A cat with enormous slit eyes in a wizard's hood: one ear out, the other lost under the brim, the tip
// of the hood wound up like a shell at the back, and a cloak fastened under the chin.

const merlinBrim = [-0.74, 0.6, -0.06, 0.05, -0.46, 0.96, 0.04, 0.07, 0.0, 1.02, 0.3, 0.09, 0.5, 0.88, 0.44, 0.1, 0.92, 0.5, 0.44, 0.1, 1.04, 0.0, 0.34, 0.1, 0.94, -0.5, 0.24, 0.08];
const merlinTip = [0.5, 0.64, -0.2, 0.36, 0.8, 0.76, -0.02, 0.29, 0.93, 0.85, 0.16, 0.2];

model('c7a15793', 'Black Mage Caps', 'Merlin the Menace, The Awful Apprentice', 'body muzzle eye pupil nose inner hood cloak trim clasp glint', { muzzle: 'body', clasp: 'trim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.88, 0.24, 0, 0.5), 7);
  // The hood hugs the back of the head and stands further forward on the right.
  add(max(smax(egg(x - 0.05, v - 0.06, n + 0.02, 1.03, 1.02, 0.76), n - 0.22 - 0.22 * x, 0.06), 0.04 - z), 6);
  add(tube(x, v, n, merlinBrim), 6);
  if (x > 0.2 && v > 0.1) {
    // The wound-up tip, ringed like a shell, with a knob at the end.
    const t = tube(x, v, n, merlinTip);
    add(t < 0.1 ? t - 0.05 * sin(((x - 0.5) * 0.72 + (v - 0.64) * 0.35 + n * 0.5) * 27) : t, 6);
    add(ball(x - 0.95, v - 0.88, n - 0.32, 0.15), 6);
  }
  if (n > -0.4) {
    add(egg(x, v + 0.05, n - 0.1, 0.92, 0.88, 0.68), 0);
    // The ear: wide, thick at the edge, pink inside.
    if (x < 0.1 && v > 0.4) {
      const u = x + 0.52 + 0.1 * (v - 0.8), e = poly(u, v, [-0.32, 0.44, -0.2, 0.98, -0.04, 1.2, 0.14, 1.02, 0.32, 0.6]);
      melt(smax(e, abs(n - 0.26) - 0.14, 0.1), 0.05, 0);
      carve(max(e + 0.1, 0.28 - n), 0.03, 5);
    }
    if (n > 0.2) {
      melt(egg(ax - 0.14, v + 0.36, n - 0.7, 0.22, 0.18, 0.17), 0.08, 0);
      if (material() === 0 && dist() < 0.05) {
        const m = poly(ax, v, [-0.1, 0.24, 0.1, 0.2, 0.1, -0.04, 0.26, -0.18, 0.44, -0.4, 0.8, -0.66, 0.6, -1.0, -0.1, -1.0]);
        const splash = min(line(x, v, 0, 0.14, -0.15, 0.4, 0.05), line(x, v, 0, 0.14, 0.02, 0.48, 0.055), line(x, v, 0.02, 0.14, 0.18, 0.38, 0.05));
        paint(min(m, splash), 1);
      }
      // Eyes, each in its own shallow socket, with a slit and a glint.
      const side = x > 0 ? 1 : -1, u = ax - 0.41, w = v - 0.02, a = 0.95 * u - 0.12 * w, b = 0.99 * w + 0.12 * u;
      carve(egg(a, b, n - 0.72, 0.33, 0.28, 0.16), 0.03, 0);
      add(egg(a, b, n - 0.52, 0.3, 0.25, 0.2), 2);
      if (material() === 2) { paint(disc(a, b, 0.055, 0.19), 3); paint(disc(a * side + 0.1, b - 0.12, 0.05), 10); }
      add(egg(x, v + 0.18, n - 0.82, 0.13, 0.08, 0.08), 4);
      if (material() < 2) sink(min(line(ax, v, 0, -0.26, 0, -0.38, 0.012), line(ax, v, 0, -0.38, 0.14, -0.44, 0.012)), 0.05, 1, 0.02);
    }
    // Cloak edge round the neck, meeting in two points under the chin.
    add(tube(ax, v, n, [0.07, -0.93, 0.4, 0.08, 0.4, -0.86, 0.4, 0.1, 0.78, -0.68, 0.27, 0.1, 1.02, -0.4, 0.04, 0.09]), 8);
    add(smax(poly(ax, v, [-0.1, -0.82, 0.15, -0.82, 0.04, -1.05, -0.1, -1.05]), abs(n - 0.42) - 0.1, 0.03), 9);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#17151a', nose: '#f0a8a8', inner: '#f0b4b8', glint: '#f8f6f4' } });

// --- Jelly Key: Tiny Little Monster ---------------------------------------------------------------------
// A shaggy little thing that fills its key: a pale mask of fur with a ragged hem, two big round eyes set wide apart,
// a sly toothy grin between them, and two fat ridged horns that curl off the sides.

const TINYMONSTER_HORN = [0.26, 0.46, 1.08, 0.2, 0.44, 0.52, 1.28, 0.24, 0.66, 0.5, 1.32, 0.225, 0.86, 0.38, 1.28, 0.165, 1.0, 0.38, 1.36, 0.1, 1.02, 0.52, 1.5, 0.035];

model('19dac11', 'Jelly Key', 'Tiny Little Monster (2016/4/5)', 'body face eye horn tooth mouth', { face: 'body', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.87 + Z * 0.49, n = Z * 0.87 - y * 0.49;
  begin();
  add(smax(cap(x, y, z, 0.68, 0.22, 0, 1.24), n - 0.5, 0.3), 0);
  if (n > -0.2) melt(egg(x, v - 0.08, n - 0.1, 0.78, 0.74, 0.48), 0.2, 0);
  if (dist() < 0.12) {
    // Shaggy fur on the key, combed fur on the face, the hem hanging in points.
    const u = abs(y) > ax ? x : y, hem = 0.8 - 0.12 * abs(sin(u * 8 + 0.6)) - 0.04 * sin(u * 5);
    if (z > hem) {
      paint(-1, 1);
      swell(0.045 * smooth(0, 0.05, z - hem) + 0.018 * sin(x * 13 + 2.5 * sin(v * 7 + 2 * x)) * sin(v * 11 + 2 * sin(x * 5)));
    } else swell(0.03 * sin(u * 17 + 2.4 * sin(z * 8 + u * 4)) * sin(z * 13 + 2 * sin(u * 6)));
  }
  if (n > 0) {
    melt(egg(ax - 0.44, v - 0.06, n - 0.44, 0.33, 0.34, 0.16), 0.05, 1);
    add(egg(ax - 0.44, v - 0.06, n - 0.5, 0.265, 0.28, 0.19), 2);
    // The grin, and the soft chin under it.
    melt(egg(x, v + 0.36, n - 0.46, 0.3, 0.13, 0.12), 0.1, 1);
    const g = smax(disc(x, v + 0.12, 0.23, 0.2), 0.02 - hypot(x * 0.8, v - 0.14) + 0.19, 0.02);
    carve(max(g, 0.4 - n), 0.03, 5);
    add(smax(max(g + 0.025, -0.28 - v), n - 0.56 - 0.012 * cos(x * 50), 0.03), 4);
  }
  if (z > 0.85) {
    const h = tube(ax, y, z, TINYMONSTER_HORN);
    add(h < 0.1 ? h - 0.009 * sin((ax * 0.95 - z * 0.3) * 38) : h, 3);
  }
  return dist();
}, { name: 'Tiny Little Monster', step: 0.6, defaults: { eye: '#17151a', tooth: '#ece0c0' } });

// --- Jelly Key: Guardian of the East ----------------------------------------------------------------------
// A guardian lion's mask over the whole key: curls of mane above and below, long slanted eyes, a nose like a clover leaf,
// and a wide mouth with a small row of teeth between three pairs of tusks.

const GUARDIAN_LIP = [0, -0.7, 0.2, -0.7, 0.3, -0.76, 0.48, -0.85, 0.62, -0.76, 0.75, -0.56, 0.88, -0.32];
const GUARDIAN_MANE = [0, 0.62, 0.1, 0.6, 0.28, 0.42, 0.6, 0.34, 1.1, 0.44, 1.1, 1.3, 0, 1.3];
const GUARDIAN_BEARD = [0, -0.7, 0.2, -0.7, 0.3, -0.76, 0.48, -0.85, 0.62, -0.76, 0.75, -0.56, 0.88, -0.32, 1.2, -0.32, 1.2, -1.4, 0, -1.4];
const guardianStroke = (a, b, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(a, b, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

model('4cc7f958', 'Jelly Key', 'Guardian of the East (2016/4/5)', 'body mane groove eye nose tooth mark lip mouth', { nose: 'mane', groove: 'mane', mark: 'body', lip: 'mane', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, w = y * C + Z * S - 0.08, v = w < 0 ? w * 0.86 : w, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.34, 0.36, 0.16), 0);
  if (dist() > 0.4) return dist() - 0.2;
  // Pads of mane on the flanks.
  add(egg(ax - 0.95, v + 0.02, n - 0.02, 0.09, 0.32, 0.2), 1);
  if (n > 0) {
    // The mouth: a wide sneer, deepest under the tusks.
    sink(max(disc(ax * 0.96, v + 0.42, 0.88, 0.36), v + 0.3 - 0.2 * ax * ax), 0.09, 8, 0.06);
    const b = dist();
    // Puffed cheeks with creases, nostrils, and the nose.
    melt(egg(ax - 0.36, v + 0.13, b, 0.3, 0.15, 0.14), 0.08, 0);
    carve(egg(ax - 0.16, v + 0.06, b - 0.14, 0.075, 0.09, 0.1), 0.03, 0);
    melt(limb(x, v, b, 0, 0.14, 0.07, 0, -0.18, 0.15, 0.13, 0.035), 0.03, 4);
    add(egg(ax - 0.16, v - 0.15, b - 0.07, 0.155, 0.13, 0.14), 4);
    raise(line(ax, v, 0.43, 0.12, 0.8, 0.29, 0.135 - 0.065 * clamp((ax - 0.43) / 0.4)), 0.09, 3, 0.05);
    for (let i = 0; i < 3; i++) sink(line(ax, v, 0.24, -0.16 + i * 0.07, 0.56, -0.1 + i * 0.09, 0.014), 0.03, 0, 0.02);
    // Two chevrons between the brows.
    if (v > 0.2 && ax < 0.3) raise(min(line(ax, v, 0, 0.32, 0.22, 0.4, 0.036), line(ax, v, 0, 0.46, 0.1, 0.56, 0.034)), 0.04, 6, 0.02);
    // Mane above and beard below, both with curls cut into them.
    raise(poly(ax, v, GUARDIAN_MANE), 0.12, 1, 0.08);
    raise(poly(ax, v, GUARDIAN_BEARD), 0.1, 1, 0.06);
    if (dist() < 0.05) {
      if (v > 0.3) sink(min(coil(ax - 0.47, v - 0.67, 0, 0.22, 2, 0.02, 0.3), coil(0.15 - ax, v - 0.76, 0, 0.12, 1.2, 0.02, 0.1), coil(ax - 0.83, v - 0.56, 0, 0.13, 1.3, 0.02, 0.6), line(x, v, 0, 0.64, 0, 0.88, 0.026), max(abs(sin(ax * 17 - 4 * v)) * 0.055 - 0.018, 0.82 - v, 0.2 - ax, 0.27 - hypot(ax - 0.47, v - 0.66))), 0.05, 2, 0.02);
      else if (v < -0.4) {
        sink(min(coil(ax - 0.17, v + 0.86, 0, 0.13, 1.5, 0.018, 0.7), coil(0.82 - ax, v + 0.74, 0, 0.15, 1.5, 0.018, 0.2), line(ax, v, 0.36, -0.94, 0.62, -0.9, 0.02), line(ax, v, 0.3, -1.06, 0.72, -0.98, 0.02), line(ax, v, 0.08, -1.06, 0.2, -1.12, 0.02), line(ax, v, 0.4, -1.16, 0.8, -1.1, 0.02)), 0.045, 2, 0.02);
        paint(guardianStroke(ax, v, GUARDIAN_LIP, 0.026), 7);
      }
    }
    // Teeth: a small double row, a stub and a drop beside it, then the tusks.
    const t = every(x, 5, 0.072);
    add(min(box(t, v + 0.385, b - 0.02, 0.034, 0.048, 0.12, 0.02), box(t, v + 0.48, b - 0.02, 0.034, 0.048, 0.12, 0.02)), 5);
    add(limb(ax, v, b, 0.24, -0.6, 0.03, 0.24, -0.5, 0.06, 0.05, 0.02), 5);
    add(limb(ax, v, b, 0.35, -0.34, 0.04, 0.39, -0.48, 0.12, 0.085, 0.04), 5);
    add(limb(ax, v, b, 0.53, -0.68, 0.05, 0.55, -0.38, 0.17, 0.105, 0.05), 5);
    add(limb(ax, v, b, 0.72, -0.46, 0.03, 0.88, -0.24, 0.14, 0.105, 0.06), 5);
  }
  return dist();
}, { name: 'Guardian of the East', step: 0.6, defaults: { tooth: '#f4f1ec' } });

// --- Keycat: Beee -------------------------------------------------------------------------------------------
// A bee as a soft square cushion: knobbed feelers, two folded wings peeking over the back, and a double cord round its
// middle with a buckle in front. Eyes and belly are painted differently on each one.

model('753442de', 'Keycat', 'Beee', 'body cord buckle wing eye cheek', { buckle: 'wing', cheek: 'wing' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.9 + Z * 0.435, n = Z * 0.9 - y * 0.435;
  begin();
  add(smax(box(x, y, z - 0.64, 0.92, 0.9, 0.68, 0.36), n - 0.58, 0.4), 0);
  const q = rect(x, y, 0.95, 0.93, 0.44);
  add(min(hypot(q, z - 0.52) - 0.07, hypot(q + 0.01, z - 0.37) - 0.07), 1);
  add(box(x, y + 0.96, z - 0.45, 0.25, 0.09, 0.12, 0.05), 2);
  // Wings: two folded petals with a seam between them.
  add(egg((ax - 0.31) * 0.97 + (y - 0.76) * 0.22, (y - 0.76) * 0.97 - (ax - 0.31) * 0.22, z - 1.2, 0.35, 0.17, 0.17), 3);
  if (z > 1) {
    melt(limb(ax, y, z, 0.44, 0.32, 1.24, 0.62, 0.54, 1.54, 0.06, 0.05), 0.06, 0);
    add(ball(ax - 0.66, y - 0.58, z - 1.62, 0.17), 0);
  }
  if (n > 0.1) {
    raise(disc(ax - 0.48, v - 0.13, 0.25), 0.035, 4, 0.03);
    raise(disc(ax - 0.65, v + 0.26, 0.095, 0.07), 0.03, 5, 0.03);
    // A small smile pressed into the front.
    sink(line(ax, v + 0.36 - 1.6 * ax * ax, 0, 0, 0.14, 0, 0.02), 0.035, 0, 0.02);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1f1d22' } });

// --- Kit Ann Caps: Intergalactic Interloper -------------------------------------------------------------------
// A flying saucer hovering on a see-through key: a wide riveted rim round a big glass dome.

model('8cadec94', 'Kit Ann Caps', 'Intergalactic Interloper', 'body dome rivet base', { rivet: 'body' }, (x, y, z) => {
  const r = hypot(x, y);
  begin();
  add(cap(x, y, z, 0.56, 0.04, 0, 1.0), 3);
  if (z < 0.6) return min(dist(), max(0.12, 0.8 - z));
  add(smax(r - 1.1 + 0.9 * max(0, z - 1.12), smax(abs(z - 1.12) - 0.1, 0.55 * (r - 0.86) - (z - 0.98) - 0.02, 0.04), 0.05) * 0.8, 0);
  add(hypot(r - 1.08, z - 1.06) - 0.045, 0);
  add(hypot(r - 1.02, z - 0.98) - 0.05, 0);
  add(egg(x, y, z - 1.18, 0.84, 0.84, 0.76), 1);
  melt(hypot(r - 0.85, z - 1.2) - 0.04, 0.05, 0);
  const s = PI / 4, a = atan2(y, x) + 0.32, k = a - s * round(a / s);
  add(ball(r * cos(k) - 0.98, r * sin(k), z - 1.21, 0.085), 2);
  return dist();
}, { step: 0.75 });

// --- Kit Ann Caps: Witches Brew ---------------------------------------------------------------------------------
// A cauldron nearly as wide as its key, with a pointed hat hung on the rim on one side and a robe thrown over the other,
// which falls to the foot of the key in folds and ends in a torn hem.

model('937f154f', 'Kit Ann Caps', 'Witches Brew', 'body pot brew hat robe collar', { pot: 'body', hat: 'body', robe: 'body', collar: 'robe' }, (x, y, z) => {
  const r = hypot(x + 0.03, y - 0.03);
  begin();
  add(slab(rect(x, y, 1, 1, 0.1) + 0.012 * sin(x * 13 + 2 * sin(y * 9)), z, -0.2, 0.15, 0.05), 0);
  melt(cap(x, y, z, 0.6, 0.2, 0, 0.6), 0.05, 0);
  add(smax(egg(x + 0.03, y - 0.03, z - 0.7, 0.92, 0.92, 0.66), z - 1.12, 0.05), 1);
  add(hypot(r - 0.76, z - 1.1) - 0.075, 1);
  if (z > 0.8) carve(max(r - 0.69, 0.92 - z), 0.03, 1);
  add(max(r - 0.72, abs(z - 0.9) - 0.06), 2);
  // The robe wraps the near right corner; its two edges lean towards the rim.
  if (z < 1.35) {
    const a = atan2(y, x), h = clamp(z / 1.1), from = -1.85 + 0.75 * h * h, to = 0.78 - 0.32 * h;
    const w = 1.02 - 0.19 * h, q = square(x, y), fold = 0.045 * sin(a * 13 + 0.5) * (1.1 - h) + 0.02 * sin(a * 29);
    const hem = 0.2 + 0.05 * sin(a * 9) + 0.04 * sin(a * 23), corner = 0.09 - hypot(a + 0.72, z - 0.26);
    add(smax(smax(abs(lerp(q, r, h) - w + 0.02 - fold) - 0.055, max(from - a, a - to) * 0.9, 0.05), smax(hem - z, max(z - 1.2, corner), 0.04), 0.04) * 0.7, 4);
    melt(tube(x, y, z, [0.24, -0.72, 1.08, 0.09, 0.42, -0.6, 1.18, 0.15, 0.66, -0.34, 1.2, 0.15, 0.78, -0.02, 1.16, 0.11, 0.76, 0.3, 1.1, 0.07]) - (dist() < 0.15 ? 0.022 * sin(a * 26) * sin((r + z) * 26) : 0), 0.05, 5);
  }
  // The hat leans back and outwards, so its long point shows.
  if (z > 0.8 && x < 0.5) {
    const X = x + 0.5, Y = y + 0.24, H = z - 1.2, e = -0.26 * X + 0.5 * Y + 0.826 * H, c = sqrt(max(0, X * X + Y * Y + H * H - e * e));
    add(smax(c - 0.37, abs(e - 0.02) - 0.035, 0.03), 3);
    melt(smax((c - 0.26 + 0.27 * e) * 0.95, max(-e, e - 0.92), 0.02), 0.05, 3);
    add(hypot(c - 0.25, e - 0.09) - 0.04, 3);
  }
  return dist();
}, { step: 0.4 });

// --- Klaykaps: S’morie --------------------------------------------------------------------------------------------
// A marshmallow, toasted on one side, with a small smile and half a biscuit stuck to its forehead in melting chocolate.

const SMORIE_MELT = [-1.1, 1.1, 0.06, 1.1, 0.2, 0.92, 0.17, 0.82, 0.3, 0.7, 0.27, 0.48, -0.24, 0.24, -0.6, -0.12, -0.78, -0.26, -0.92, -0.42, -1.1, -0.36];
const SMORIE_HOLES = [[-0.24, 0.22], [-0.43, 0.21], [-0.21, 0.08], [-0.42, 0.05], [-0.22, -0.1], [-0.42, -0.12], [0.31, 0.22], [0.14, 0.24], [0.33, 0.06], [0.15, 0.07], [0.35, -0.12], [0.18, -0.11]];

model('2c32f7c8', 'Klaykaps', 'S’morie', 'body eye biscuit hole chocolate', { hole: 'chocolate' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.62, 0.3, 0, 1.0), 0);
  const b = dist();
  if (b > 0.7) return b - 0.4;
  if (b < 0.2) raise(poly(x, y, SMORIE_MELT) + 0.02, 0.06, 4, 0.06);
  if (z > 0.7 && y < 0.3) {
    raise(disc(abs(x - 0.03) - 0.27, y + 0.15, 0.125, 0.135), 0.03, 1, 0.03);
    const u = abs(x - 0.03), w = y + 0.44 - 1.5 * u * u;
    if (dist() < 0.05) paint(max(abs(w) - 0.028, u - 0.16), 1);
  }
  // The biscuit: two halves with a groove between them, pricked all over.
  const p = (x + 0.38) * 0.861 + (y - 0.4) * 0.509, q = (y - 0.4) * 0.861 - (x + 0.38) * 0.509, h = z - 1.03 + 0.2 * q - 0.05 * p;
  if (h > -0.4) {
    add(box(abs(p) - 0.255, q, h, 0.255, 0.36, 0.09, 0.06), 2);
    if (h > 0) for (const [i, j] of SMORIE_HOLES) if (abs(p - i) < 0.1 && abs(q - j) < 0.1) carve(limb(p, q, h, i, j, 0.04, i, j, 0.3, 0.034), 0.02, 3);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#1b191c' } });

// --- KiyoKaps: Ojou --------------------------------------------------------------------------------------------------
// A plain glossy key with a crest under clear resin: a curl of fire between tall flames, two leaves and a drop above it.

const OJOU_CREST = [
  [-0.14, 0.72, -0.01, 0.52, 0.09, 0.38, 0.06, 0.22, -0.17, 0.22, -0.3, 0.36, -0.14, 0.48],
  [-0.6, 0.36, -0.32, 0.22, -0.26, 0.0, -0.48, 0.1],
  [0.48, 0.38, 0.17, 0.24, 0.12, 0.03, 0.36, 0.12],
  [-0.66, 0.16, -0.54, -0.02, -0.52, -0.2, -0.44, -0.35, -0.42, -0.55, -0.62, -0.5, -0.69, -0.3, -0.66, -0.1],
  [0.62, 0.1, 0.52, -0.1, 0.53, -0.36, 0.44, -0.6, 0.24, -0.64, 0.32, -0.42, 0.36, -0.3, 0.29, -0.14, 0.4, 0.0],
  [0.76, 0.02, 0.66, -0.06, 0.66, -0.36, 0.56, -0.6, 0.3, -0.7, -0.1, -0.68, 0.0, -0.8, 0.42, -0.8, 0.68, -0.66, 0.77, -0.4],
  [-0.68, -0.58, -0.46, -0.58, -0.28, -0.66, -0.12, -0.8, -0.36, -0.79, -0.6, -0.7],
  [-0.13, 0.2, 0.02, 0.0, 0.12, -0.1, -0.24, -0.14, -0.14, 0.0],
];
const OJOU_CURL = [0.26, -0.56, 0.06, -0.52, -0.1, -0.44, -0.15, -0.3, -0.04, -0.2, 0.07, -0.27, 0.02, -0.36];

model('197c80d0', 'KiyoKaps', 'Ojou', 'body flame', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0.04, 1.12), 0);
  if (z > 0.7 && dist() < 0.05) {
    // The fiery curl is a disc with a spiral left out of it.
    const u = x / 0.95, w = (y - 0.08) / 0.93; let d = 9, e = 9;
    for (const p of OJOU_CREST) d = min(d, poly(u, w, p));
    for (let i = 2; i < OJOU_CURL.length; i += 2) e = min(e, line(u, w, OJOU_CURL[i - 2], OJOU_CURL[i - 1], OJOU_CURL[i], OJOU_CURL[i + 1], 0.042));
    paint(min(d, max(disc(u + 0.04, w + 0.34, 0.3, 0.3), -e)), 1);
  }
  return dist();
});

// --- Kuco: Jack ---------------------------------------------------------------------------------------------------------
// The smallest of the stocky figures, under a helmet as wide as he is tall that has a pair of round holes of its own; his fringe
// hides half his eyes, and the strap hangs loose under his chin.

model('ddf8f38', 'Kuco', 'Jack', 'body hole bolt hair skin eye strap buckle shirt pants shoe toe sole lace', { bolt: 'hole', buckle: 'strap', toe: 'body', sole: 'toe', lace: 'sole', pants: 'shirt', shoe: 'pants' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.05, n = Z * C - y * S;
  const far = box(x, v, n - 0.04, 1.1, 1.06, 0.98, 0.3);
  if (far > 0.15) return far;
  begin();
  if (v < 0.5) {
    // Arms, shirt and trousers.
    add(box(x, y - 0.1, z - 0.3, 0.66, 0.7, 0.32, 0.2), 9);
    add(tube(ax, v, n, [0.84, 0.1, 0.06, 0.13, 0.94, -0.3, 0.12, 0.12, 0.92, -0.52, 0.2, 0.14]), 4);
    add(smax(box(x, v + 0.26, n - 0.06, 0.82, 0.36, 0.54, 0.3), -v - 0.56, 0.05), 8);
    add(box(x, v + 0.68, n - 0.02, 0.72, 0.26, 0.52, 0.18), 9);
    if (n > 0.3 && v < -0.56) sink(min(line(x, v, 0, -0.6, 0, -0.9, 0.012), line(x, v, 0.09, -0.6, 0.07, -0.82, 0.01)), 0.03, 9, 0.01);
    if (n > 0.2) paint(disc(x, v + 0.2, 0.36, 0.17), 4);
    // Face with the fringe low over it.
    add(egg(x, v - 0.1, n - 0.24, 0.84, 0.38, 0.62), 4);
    if (n > 0.2) {
      raise(disc(ax - 0.32, v - 0.17, 0.135, 0.14), 0.03, 5, 0.02);
      const i = clamp(round((x + 0.06 * sin(x * 9)) / 0.21), -3, 3), c = x - i * 0.21;
      add(egg((c + 0.35 * (v - 0.24)) * 0.94, v - 0.3 + 0.02 * sin(i * 2.6), n - 0.8 + 0.4 * x * x, 0.15, 0.1, 0.1), 3);
      // Strap and buckles.
      const s = v + 0.24 - 0.62 * x * x, e = n - 0.8 + 0.6 * x * x;
      add(smax(abs(s) - 0.05, abs(e) - 0.05, 0.03) * 0.7 + max(0, ax - 0.86), 6);
      const k = (ax - 0.58) * 0.86 + s * 0.4;
      add(smax(rect(k, s, 0.075, 0.09, 0.03), abs(e - 0.03) - 0.06, 0.02) * 0.7, 7);
    }
    // Shoes: round toecaps, a thick sole, two rows of laces.
    const foot = smax(egg(ax - 0.57, v + 0.8, n - 0.3, 0.42, 0.28, 0.5), -v - 0.88, 0.03);
    add(foot, 10);
    if (foot < 0.03 && n > 0.42) paint(max(0.44 - n, v + 0.58), 11);
    add(smax(disc(ax - 0.57, n - 0.32, 0.44, 0.52), abs(v + 0.92) - 0.07, 0.05), 12);
    if (n > 0) add(min(limb(ax, v, n, 0.66, -0.52, 0.44, 0.88, -0.56, 0.34, 0.045), limb(ax, v, n, 0.68, -0.58, 0.54, 0.92, -0.63, 0.42, 0.045)), 13);
  } else add(v - 0.42, 0);
  // The helmet comes down lower over the ears than in front.
  if (v < -0.1) add(0.04 - v, 0);
  else {
    const hem = 0.36 - 0.26 * smooth(0.72, 0.95, ax) * smooth(0.5, 0.2, n) - 0.05 * smooth(0.4, -0.2, n);
    add(smax(smax(box(x, v - 0.5, n - 0.0, 1.03 - 0.1 * max(0, v - 0.4), 0.54, 0.88, 0.3), 0.7 * (hypot(x * 0.8, n) - 1.04), 0.12), hem - v, 0.05), 0);
    if (n > 0.3) sink(disc(ax - 0.32, v - 0.68, 0.13, 0.13), 0.035, 1, 0.02);
    add(egg(ax - 1.0, v - 0.34, n - 0.2, 0.09, 0.12, 0.12), 2);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#1f1d22' } });

// --- meof: Dino ---------------------------------------------------------------------------------------------------------------
// A round little dinosaur, mostly mouth: a wide open jaw with two teeth in it, bead eyes, three blunt spikes down its back,
// and stubby hands and feet stuck to the front corners.

model('3c2fe259', 'meof', 'Dino', 'body spike hand eye glint tooth spot mouth', { hand: 'spike', spot: 'spike', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.94, 0.3, 0, 0.78), hypot(x, y, 0.4 * z) - 1.22, 0.1), 0);
  if (dist() > 0.9) return dist() - 0.7;
  melt(egg(x, y - 0.1, z - 0.72, 0.94, 0.9, 0.88), 0.36, 0);
  // The mouth, a wedge cut in from the front.
  if (y < 0.2) carve(max(z - 0.84 - 0.5 * (0.02 - y), 0.74 - z, y - 0.0), 0.05, 7);
  if (z > 0.6) {
    add(max(limb(ax, y, z, 0.42, -0.78, 0.74, 0.42, -0.77, 1.02, 0.14, 0.045), 0.7 - z), 5);
    add(ball(ax - 0.38, y + 0.48, z - 1.32, 0.135), 3);
    if (dist() < 0.02 && y < -0.4) paint(ball(ax - 0.36, y + 0.54, z - 1.45, 0.075), 4);
    if (dist() < 0.03 && material() === 0) paint(min(ball(ax - 0.52, y + 0.12, z - 1.44, 0.065), ball(ax - 0.72, y + 0.2, z - 1.22, 0.065), ball(ax - 0.68, y - 0.1, z - 1.33, 0.055), ball(ax - 0.34, y - 0.1, z - 1.54, 0.055)), 6);
    // Spikes, each shorter than the one before.
    add(min(limb(x, y, z, 0, -0.06, 1.5, 0, -0.03, 1.9, 0.19, 0.07), limb(x, y, z, 0, 0.34, 1.46, 0, 0.44, 1.82, 0.17, 0.07), limb(x, y, z, 0, 0.68, 1.24, 0, 0.86, 1.5, 0.15, 0.06)), 1);
  }
  // Mittens above, feet with three toes below.
  if (y < -0.4) {
    const hx = ax - 0.84, hy = y + 0.86;
    add(egg(hx, hy, z - 0.6, 0.18, 0.18, 0.17), 2);
    melt(limb(hx, hy, z, 0, -0.1, 0.62, -0.14, -0.22, 0.68, 0.09, 0.075), 0.03, 2);
    add(egg(hx, hy, z - 0.12, 0.19, 0.18, 0.14), 2);
    melt(min(ball(hx + 0.13, hy + 0.08, z - 0.22, 0.08), ball(hx + 0.02, hy + 0.17, z - 0.22, 0.08), ball(hx - 0.12, hy + 0.12, z - 0.22, 0.08)), 0.03, 2);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#17151a', glint: '#f6f4f2', tooth: '#f3f0ea' } });

// --- okeydokey studio: Panda ------------------------------------------------------------------------------------------------------
// Red panda or raccoon, depending on the paint: a waisted block with the top edge drawn up into two ears, a face high on
// the front, and a tail behind that ends in a big round ball.

const PANDA_UP = cos(0.86), PANDA_OUT = sin(0.86);

model('d288fd41', 'okeydokey studio', 'Panda', 'body tip tail', { tip: 'body', tail: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * PANDA_UP + Z * PANDA_OUT, n = Z * PANDA_UP - y * PANDA_OUT;
  const t = (max(0, 0.95 - z) / 0.95) ** 1.7, hw = 0.68 + 0.32 * t + 0.05 * smooth(0.0, 0.4, v) * smooth(0.95, 0.5, v), yf = -0.66 - 0.34 * t;
  begin();
  // The head: its top edge sags in the middle and slopes away behind.
  const ridge = 0.7 + 0.36 * min(1.3, ax / 0.66) ** 2.2;
  add(smax(smax(rect(x, y - (yf + 0.9) / 2, hw, (0.9 - yf) / 2, 0.18) * 0.85, smax(v - ridge, z - 1.5 - 0.26 * (ax / 0.66) ** 2 + 0.9 * max(0, y - 0.25), 0.1) * 0.7, 0.09), n - 0.44, 0.14), 0);
  // The back sits lower, and the tail grows out of it.
  melt(cap(x, y, z, 0.72, 0.3, 0, 0.8), 0.1, 0);
  melt(limb(x, y, z, 0, 0.66, 0.6, 0, 0.84, 1.1, 0.26, 0.22), 0.2, 2);
  melt(ball(x, y - 0.84, z - 1.42, 0.35), 0.06, 2);
  if (n > 0) {
    // A small snout, drawn out to the nose.
    melt(egg(x, v - 0.24, n - 0.38, 0.27, 0.26, 0.2), 0.14, 0);
    paint(max(0.86 - v - 0.3 * abs(ax - 0.62), 0.42 - ax), 1);
  }
  return max(dist(), -z);
}, { step: 0.65 });
