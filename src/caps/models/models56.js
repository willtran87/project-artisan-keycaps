// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands, tri } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models55.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Slime Scholar: GARGLE v2.0 ------------------------------------------------------------------------
// A pitted key with a big smooth bulge of a mouth on top, an upper lip hugging it, and two ball eyes at the back.

const garglePits = [-0.52, 0.8, 0.08, -0.3, 0.88, 0.065, -0.05, 0.74, 0.09, 0.2, 0.9, 0.07, 0.42, 0.72, 0.09, -0.4, 0.56, 0.07, -0.14, 0.5, 0.085, 0.16, 0.6, 0.06, 0.5, 0.46, 0.07, -0.6, 0.34, 0.06, 0.3, 0.36, 0.065, 0.02, 0.3, 0.06];

model('b45c78f7', 'Slime Scholar', 'GARGLE v2.0', 'body eye mouth lip pit', { lip: 'body', pit: 'body' }, (x, y, z) => {
  const c = 0.966, s = 0.259, q = y * c + (z - 1.0) * s, n = (z - 1.0) * c - y * s, b = q + 0.12;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.12, 0, 1.5), n, 0.16), 0);
  if (dist() > 0.6) return dist() - 0.1;
  if (abs(x) > 0.6 && dist() < 0.15) for (let i = 0; i < 36; i += 3) carve(ball(abs(x) - 1.03 + 0.2 * garglePits[i + 1], x > 0 ? y - garglePits[i] : y + garglePits[i] * 0.9, z - garglePits[i + 1], garglePits[i + 2] * 1.05), 0.02, 4);
  if (n > -0.5) {
    const m = hypot(x, b);
    // The upper lip, from one cheek over the top to the other, running up to the eyes.
    melt(smax(max(m - 0.76 - 0.1 * smooth(0, 0.5, q), -q - 0.2 + 0.3 * x), n - 0.05, 0.06), 0.05, 3);
    carve(hypot(m - 0.59, n - 0.03) - 0.05, 0.04, m < 0.62 ? 2 : 3);
    add(egg(x, b, n + 0.04, 0.58, 0.56, 0.24), 2);
    add(ball(x + 0.42, q - 0.62, n - 0.13, 0.25), 1);
    add(ball(x - 0.4, q - 0.64, n - 0.13, 0.25), 1);
  }
  return dist();
}, { step: 0.75 });

// --- alheckz: Bongoji -----------------------------------------------------------------------------------
// Half cat, half king of the monsters: ears on the back corners, a scowling scaly face, a row of fangs over
// a ribbed belly, and both paws hung over the front edge.

const bongojiEar = [0.99, 1.12, 0.34, 0.74, 0.6, 0.34, 1.0, 0.24];
const bongojiInner = [0.94, 1.04, 0.42, 0.73, 0.75, 0.37];
const bongojiBrow = [0.1, 0.09, 0.66, 0.06, 0.26, 0.2, 0.66, 0.07, 0.46, 0.27, 0.62, 0.065, 0.68, 0.17, 0.56, 0.045];

model('cbc2a934', 'alheckz', 'Bongoji', 'body inner eye ring pupil claw tooth pad belly tail mouth', { inner: 'body', pad: 'inner', belly: 'inner', tail: 'inner', claw: 'body', tooth: 'claw', ring: 'eye', pupil: 'eye', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.1, 1.14, 0.54, 0.12), 0);
  if (dist() > 0.8) return dist() - 0.5;
  // Knobbly hide: scutes fan out over the forehead, slabs of scale down the sides.
  if (dist() < 0.12) {
    if (n > 0.1 && v > 0.16) {
      const w = v + 0.12, a = atan2(ax + 0.06, w) * 4.4, f = a - round(a), r = hypot(ax, w) * 5.6 + 0.5 * (round(a) & 1), g = r - round(r);
      melt(max(dist() - 0.085 + 0.34 * f * f + 0.34 * g * g, 0.24 + 0.1 * ax - v), 0.03, 0);
    } else if (ax > 0.8 || y > 0.7) {
      const u = ax > 0.8 ? y : x, j = round(z / 0.17), o = (u + 0.13 * (j & 1)) / 0.26, i = round(o), e = z / 0.17 - j;
      swell(0.045 * (1 - 2.4 * (o - i) ** 2 - 2.6 * e * e) - 0.02);
    }
  }
  // The tail end of the crest, over the back edge.
  if (y > 0.4) add(tube(x, y, z, [0, 0.62, 1.12, 0.1, 0.02, 0.8, 1.26, 0.09, 0.03, 0.92, 1.34, 0.05]), 9);
  if (v > 0.1) {
    const e = poly(ax, v, bongojiEar);
    add(smax(e, abs(n - 0.06) - 0.14, 0.05), 0);
    if (n > 0.1) add(max(poly(ax, v, bongojiInner) - 0.01, n - 0.28), 1);
  }
  if (n > 0) {
    // Cheeks and a broad muzzle with a split lip.
    melt(egg(x, v + 0.16, n - 0.5, 0.58, 0.25, 0.22), 0.1, 0);
    melt(egg(ax - 0.19, v + 0.3, n - 0.66, 0.24, 0.15, 0.18), 0.03, 0);
    if (v < -0.2) {
      carve(egg(x, v + 0.52, n - 0.62, 0.42, 0.13, 0.2), 0.03, 10);
      add(limb(every(x, 4, 0.19), v, n, 0, -0.38, 0.68, 0, -0.55, 0.75, 0.09, 0.03), 6);
    }
    // Snub nose.
    melt(egg(x, v + 0.1, n - 0.76, 0.22, 0.11, 0.14), 0.03, 0);
    carve(egg(ax - 0.1, v + 0.11, n - 0.9, 0.06, 0.045, 0.07), 0.02, 10);
    // Eyes like buttons under a heavy brow.
    add(egg(ax - 0.43, v - 0.01, n - 0.58, 0.155, 0.155, 0.1), 2);
    if (material() === 2) { const r = hypot(ax - 0.43, v - 0.01); paint(r - 0.1, 3); paint(r - 0.065, 4); }
    melt(tube(ax, v, n, bongojiBrow), 0.03, 0);
  }
  if (y < 0) {
    // Belly plates on the front.
    if (y < -0.7) {
      const w = z - 0.28, d = smax(disc(x, w, 0.5, 0.36), -z, 0.04);
      add(smax(d, abs(y + 0.93 - 0.06 * z) - 0.12 - 0.05 * abs(sin(z * 13 - 0.6 * x * x)), 0.05), 8);
    }
    // Arms, paws and claws.
    const arm = limb(ax, v, n, 0.82, -0.27, 0.42, 0.8, -0.52, 0.62, 0.21, 0.25);
    melt(arm + (arm < 0.05 ? 0.012 * sin(v * 30 + 3 * sin(ax * 12)) : 0), 0.03, 0);
    add(egg(every(ax - 0.8, 3, 0.16), v + 0.66 - 0.6 * (ax - 0.8) ** 2, n - 0.76, 0.075, 0.1, 0.09), 5);
    add(egg(ax - 0.8, v + 0.78, n - 0.58, 0.15, 0.09, 0.12), 7);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- alheckz: Goji: Howler --------------------------------------------------------------------------------
// The monster with its mouth wide open: a square key whose top is all glaring eyes and stub of a nose, the
// lower half two rows of teeth around a gaping mouth, and plates of hide down the front.

model('7ac43b8e', 'alheckz', 'Goji: Howler', 'body white iris pupil tooth mouth lip skirt nose', { lip: 'body', skirt: 'body', nose: 'body' }, (x, y, z) => {
  const c = 0.94, s = 0.342, ax = abs(x), q = y * c + (z - 1.06) * s, n = (z - 1.06) * c - y * s;
  begin();
  const k = cap(x, y, z, 0.7, 0.06, 0, 1.45);
  add(smax(k, n, 0.09), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (dist() < 0.12 && n < -0.06) {
    // Plates in rows, ruled off by deep lines.
    paint(-1, 7);
    const f = y < -0.3 && -y > ax, u = f ? x : y, j = round((z - 0.12) / 0.24), i = u / (f ? 0.29 : 0.34) + (f ? 0 : 0.5 * (j & 1)), e = (z - 0.12) / 0.24 - j, g = i - round(i);
    swell(0.055 * (1 - 14 * e ** 4 - 7 * g ** 4) - 0.03);
  }
  if (n > -0.45) {
    const near = dist();
    // Forehead: a comb of ridges along the back edge.
    if (q > 0.36) { const g = every(x, 7, 0.21); melt(limb(g, q, n, 0, 0.46, 0.0, 0, 0.7, -0.03, 0.055, 0.105), 0.03, 0); }
    // The mouth runs right round the front edge, from one side to the other.
    const m = q + 0.46;
    carve(max(rect(x, m, 0.8, 0.25, 0.08), -n - 0.2, near - 0.4), 0.03, 5);
    if (q < 0) {
      const t = every(x, 6, 0.255), l = every(x, 6, 0.26);
      add(limb(t, q, n, 0, -0.24, -0.04, 0, -0.36, 0.0, 0.112, 0.04), 4);
      add(limb(l, q, n, 0, -0.7, -0.06, 0, -0.58, -0.02, 0.115, 0.055), 4);
      melt(limb(ax, q, n, 0, -0.78, -0.05, 0.72, -0.76, -0.08, 0.075, 0.07), 0.02, 6);
    }
    // A knuckled upper lip.
    if (q < 0.1) { const g = every(x, 7, 0.21); melt(egg(g, q + 0.17, n - 0.015, 0.12, 0.075, 0.075), 0.03, 0); }
    if (q > -0.2) {
      // Eyes, almond shaped and set at a slant, under brows that knot over the nose.
      const p = (ax - 0.37) * 0.96 + (q - 0.24) * 0.28, r = (q - 0.24) * 0.96 - (ax - 0.37) * 0.28;
      const e = max(hypot(p, r + 0.11) - 0.315, hypot(p, r - 0.11) - 0.315);
      add(smax(e, n - 0.055, 0.06), 1);
      if (material() === 1) { const a = hypot(ax - 0.33, q - 0.235); paint(a - 0.125, 2); paint(a - 0.058, 3); }
      melt(tube(ax, q, n, [0.04, 0.16, 0.05, 0.055, 0.17, 0.36, 0.05, 0.06, 0.42, 0.5, 0.03, 0.05, 0.66, 0.48, 0.0, 0.045]), 0.03, 0);
      melt(tube(ax, q, n, [0.13, 0.12, 0.03, 0.035, 0.32, 0.05, 0.03, 0.045, 0.6, 0.12, 0.0, 0.04]), 0.03, 0);
      melt(limb(x, q, n, 0, 0.3, 0.02, 0, 0.12, 0.06, 0.05, 0.07), 0.04, 0);
      add(egg(x, q - 0.0, n - 0.1, 0.2, 0.165, 0.2), 8);
      carve(egg(ax - 0.08, q + 0.08, n - 0.27, 0.035, 0.045, 0.06), 0.01, 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { white: '#f0ece4', pupil: '#17151a', tooth: '#f2eee4', mouth: '#1a171c' } });

// --- Ato Works: Samurai -----------------------------------------------------------------------------------
// A warlord in full armour: tall forked crest with a demon's head between its blades, studded wings folded back
// from the helmet, a moustached iron mask in its shadow and the chin cord tied in a bow.

const samuraiCrest = [0.1, 0.4, 0.36, 0.56, 0.55, 0.81, 0.8, 1.15, 0.76, 1.24, 0.52, 1.22, 0.47, 1.03, 0.34, 0.76, 0.13, 0.6];
const samuraiWing = [0.52, 0.36, 0.88, 0.38, 1.12, 0.06, 0.62, -0.32, 0.4, -0.16, 0.42, 0.1];
const samuraiStuds = [0.69, 0.23, 0.07, 0.96, 0.07, 0.05, 0.83, -0.04, 0.046, 0.72, -0.13, 0.046, 0.61, -0.22, 0.042];

/** The other two generals. Each is a helmet over a face that fills the front, cords crossed below. */
const samuraiHead = (who) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, calm = who === 'yukimura';
  begin();
  add(wedge(x, y, z, 0.93, 0.12, 1.08, 0.14, 0.12), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n < -0.4) return dist();
  // The mask: long and still, or a grimace under a bristling moustache.
  add(egg(x, v + 0.12, n - 0.16, calm ? 0.5 : 0.56, 0.66, 0.42), 7);
  melt(egg(ax - 0.2, v + 0.02, n - 0.46, 0.17, 0.12, 0.12), 0.08, 7);
  melt(limb(x, v, n, 0, 0.2, 0.52, 0, -0.08, 0.7, 0.06, 0.09), 0.05, 7);
  melt(egg(x, v + 0.56, n - 0.38, 0.22, 0.16, 0.2), 0.08, 7);
  if (calm) {
    if (dist() < 0.05) carve(min(tube(ax, v, n, [0.16, -0.06, 0.62, 0.016, 0.27, -0.24, 0.52, 0.016, 0.24, -0.44, 0.5, 0.014]), limb(ax, v, n, 0.34, 0.02, 0.5, 0.44, -0.3, 0.36, 0.014)), 0.02, 7);
    carve(egg(ax - 0.21, v - 0.13, n - 0.62, 0.13, 0.05, 0.1), 0.03, 5);
    melt(limb(ax, v, n, 0, -0.29, 0.61, 0.16, -0.32, 0.54, 0.05, 0.025), 0.02, 7);
    melt(limb(ax, v, n, 0, -0.41, 0.6, 0.12, -0.39, 0.54, 0.055, 0.03), 0.02, 7);
    if (dist() < 0.04) carve(limb(ax, v, n, 0, -0.35, 0.68, 0.17, -0.34, 0.58, 0.02), 0.01, 5);
  } else {
    carve(egg(ax - 0.24, v - 0.1, n - 0.62, 0.17, 0.06, 0.14), 0.03, 5);
    carve(smax(rect(x, v + 0.36, 0.27, 0.07, 0.05), 0.38 - n, 0.03), 0.02, 5);
    melt(limb(ax, v, n, 0, -0.5, 0.56, 0.24, -0.46, 0.46, 0.06, 0.035), 0.02, 7);
    const b = tube(ax, v, n, [0, -0.07, 0.74, 0.08, 0.2, -0.12, 0.68, 0.1, 0.42, -0.24, 0.54, 0.05]);
    add(b + (b < 0.05 ? 0.018 * sin(x * 52) : 0), 2);
    add(tube(ax, v, n, [0.3, -0.38, 0.56, 0.055, 0.46, -0.4, 0.56, 0.05, 0.54, -0.28, 0.56, 0.03, 0.54, -0.18, 0.54, 0.012]), 4);
  }
  // Neck guard and side wings: lames laced one over the other.
  const w = calm ? poly(ax, v, [0.5, 0.82, 1.0, 0.82, 1.0, 0.18, 0.72, 0.1, 0.52, 0.3]) : poly(ax, v, [0.56, 0.42, 0.98, 0.26, 1.06, -0.42, 0.86, -0.6, 0.6, -0.12]);
  add(smax(w - 0.02, abs(n - 0.3 + 0.24 * (ax - 0.6)) - 0.2, 0.05), 6);
  if (material() === 6 && dist() < 0.05) swell(0.022 * sin(v * 34 + 4 * ax));
  // Bowl and brow band; the peak hangs over the eyes.
  add(egg(x, v - 0.6, n - 0.1, 0.72, 0.5, 0.52), 6);
  add(smax(egg(x, v - 0.34, n - 0.24, 0.72, 0.3, 0.6), 0.22 - 0.12 * x * x - v, 0.03), 6);
  if (calm) {
    // A gilded plate of rings between two short horns.
    add(smax(egg(x, v - 0.72, n - 0.36, 0.34, 0.27, 0.34), 0.5 - v, 0.04), 1);
    if (material() === 1 && dist() < 0.05) { const p = every(x, 3, 0.2), q = every(v - 0.7, 2, 0.2); carve(abs(hypot(p, q) - 0.06) - 0.018, 0.025, 1); }
    add(tube(ax, v, n, [0.48, 0.58, 0.42, 0.13, 0.56, 0.84, 0.42, 0.1, 0.52, 1.06, 0.42, 0.03]), 6);
    // Gold leaf along the edges of the key.
    if (material() === 0 && z < 0.8 && ax + abs(y) > 1.5) paint(0.45 - noise(x * 5, y * 5, z * 5, 3), 1);
  } else {
    // Two rolled knobs, a silver leaf standing between them.
    add(egg(ax - 0.68, v - 0.62, n - 0.3, 0.33, 0.33, 0.32), 6);
    if (dist() < 0.05 && hypot(ax - 0.68, v - 0.62) < 0.32) { const r = hypot(ax - 0.68, v - 0.62); swell(-0.045 * smooth(0.05, 0.0, abs(r - 0.2))); paint(r - 0.17, 3); }
    const l = abs(x) - 0.2 * sin(clamp((v - 0.52) / 0.66) * PI) ** 0.6 * (v > 0.52 && v < 1.18 ? 1 : 0);
    add(smax(max(l, abs(v - 0.85) - 0.33), abs(n - 0.6 + 0.3 * (v - 0.6)) - 0.09, 0.05), 1);
    if (material() === 1 && dist() < 0.05) carve(max(abs(x) - 0.014, 0.4 - n), 0.04, 1);
  }
  // Cords crossed under the chin.
  const r = tube(ax, v, n, [0, -0.72, 0.42, 0.09, 0.3, -0.82, 0.38, 0.08, 0.66, -0.98, 0.26, 0.085, 0.8, -1.04, 0.2, 0.05]);
  add(r < 0.05 ? r - 0.016 * sin((ax + v) * 44) : r, calm ? 7 : 1);
  add(tube(ax, v, n, [0, -0.74, 0.44, 0.07, 0.3, -0.62, 0.42, 0.075, 0.6, -0.56, 0.32, 0.07]), calm ? 7 : 1);
  return dist();
};

model('3a8af3e3', 'Ato Works', 'Samurai', 'body silver brush cord fang mouth helm face', { brush: 'silver', cord: 'silver', fang: 'silver', helm: 'body', face: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 0.92, 0.06, 0.14), 0);
  if (dist() > 1.05) return dist() - 0.85;
  if (n > -0.2) {
    // The mask: nose, brush of a moustache, slot of a mouth, round chin.
    if (ax < 0.7 && v < 0.5) {
      add(egg(x, v + 0.02, n - 0.1, 0.62, 0.56, 0.3), 5);
      add(egg(x, v + 0.04, n - 0.34, 0.36, 0.5, 0.38), 7);
      melt(egg(x, v + 0.41, n - 0.48, 0.3, 0.19, 0.28), 0.04, 7);
      melt(limb(x, v, n, 0, 0.32, 0.66, 0, 0.14, 0.82, 0.06, 0.1), 0.04, 7);
      melt(egg(ax - 0.1, v - 0.12, n - 0.76, 0.08, 0.06, 0.08), 0.02, 7);
      carve(ball(ax - 0.06, v - 0.06, n - 0.86, 0.035), 0.01, 5);
      melt(tube(ax, v, n, [0.16, 0.14, 0.7, 0.03, 0.3, 0.0, 0.62, 0.035, 0.31, -0.24, 0.56, 0.03]), 0.03, 7);
      carve(smax(rect(x, v + 0.21, 0.22, 0.05, 0.03), 0.42 - n, 0.02), 0.02, 5);
      const b = tube(ax, v, n, [0, -0.03, 0.78, 0.055, 0.16, -0.05, 0.74, 0.08, 0.37, -0.16, 0.6, 0.04]);
      add(b + (b < 0.05 ? 0.014 * sin(x * 60) : 0), 2);
    }
    // Bow under the chin, with two thick tails.
    if (v < -0.2) {
      const p = (ax - 0.38) * 0.9 - (v + 0.47) * 0.43, q = (v + 0.47) * 0.9 + (ax - 0.38) * 0.43;
      add(egg(p, q, n - 0.46, 0.23, 0.17, 0.17), 3);
      carve(egg(p - 0.03, q, n - 0.62, 0.12, 0.055, 0.08), 0.03, 3);
      add(limb(ax, v, n, 0.04, -0.7, 0.5, 0.56, -0.95, 0.34, 0.055, 0.09), 3);
      add(egg(x, v + 0.64, n - 0.54, 0.1, 0.09, 0.09), 3);
      // Paired cords down over the shoulders.
      add(min(limb(ax, v, n, 0.62, -0.52, 0.14, 0.86, -1.1, 0.1, 0.04), limb(ax, v, n, 0.74, -0.5, 0.14, 0.99, -1.06, 0.08, 0.04)), 1);
    }
    // Wings of the helmet.
    if (v > -0.5 && v < 0.6) {
      const top = 0.6 - 0.34 * (ax - 0.4);
      add(smax(poly(ax, v, samuraiWing) - 0.02, abs(n - top + 0.12) - 0.12, 0.05), 0);
      if (dist() < 0.08) {
        const w = v - 0.2 * (ax - 0.4);
        sink(line(ax, w, 0.4, 0.02, 1.1, 0.12, 0.018), 0.05, 0);
        sink(line(ax, w, 0.36, 0.1, 1.0, 0.2, 0.014), 0.035, 0);
      }
      for (let i = 0; i < 15; i += 3) add(ball(ax - samuraiStuds[i], v - samuraiStuds[i + 1], n - (0.6 - 0.34 * (samuraiStuds[i] - 0.4)), samuraiStuds[i + 2]), 1);
    }
    // Bowl and peak, cut off below so that they overhang the face.
    if (v > 0.1) {
      add(egg(x, v - 0.62, n - 0.1, 0.5, 0.46, 0.48), 0);
      add(smax(egg(x, v - 0.38, n - 0.24, 0.68, 0.36, 0.74), 0.36 - 0.24 * x * x - v, 0.03), 6);
      // The demon on the bowl.
      if (v > 0.5) {
        melt(egg(x, v - 0.86, n - 0.5, 0.27, 0.18, 0.22), 0.04, 6);
        melt(limb(ax, v, n, 0.06, 0.9, 0.72, 0.24, 1.02, 0.62, 0.05, 0.05), 0.02, 6);
        carve(egg(x, v - 0.74, n - 0.72, 0.2, 0.08, 0.12), 0.02, 5);
        add(ball(ax - 0.18, v - 0.92, n - 0.7, 0.04), 1);
        add(limb(ax, v, n, 0.16, 0.82, 0.7, 0.15, 0.66, 0.74, 0.045, 0.02), 4);
        add(limb(ax, v, n, 0.055, 0.82, 0.74, 0.055, 0.7, 0.76, 0.04, 0.025), 4);
      }
      // Crest and the clasp that holds it.
      add(smax(poly(ax, v, samuraiCrest) - 0.01, abs(n - 0.92 + 0.36 * (v - 0.4)) - 0.06, 0.03), 6);
      melt(egg(ax - 0.12, v - 0.48, n - 0.92, 0.17, 0.12, 0.09), 0.04, 6);
      melt(limb(x, v, n, 0, 0.6, 0.9, 0, 0.36, 0.97, 0.04, 0.05), 0.03, 6);
    }
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#141316' }, shapes: {
  yukimura: { map: samuraiHead('yukimura'), of: (name) => name.includes('Yukimura') },
  nobunaga: { map: samuraiHead('nobunaga'), of: (name) => name.includes('Nobunaga') },
} });

// --- Ato Works: Tanuki --------------------------------------------------------------------------------------
// A raccoon dog under a wide straw hat, only its round head showing out of a heap of leaves and pebbles.

const tanukiCollar = [-0.86, 0.02, 0.24, 0.15, -0.66, -0.28, 0.4, 0.17, -0.3, -0.47, 0.5, 0.17, 0.12, -0.5, 0.52, 0.18, 0.52, -0.38, 0.46, 0.19, 0.84, -0.12, 0.3, 0.17];

/** Pebbles k apart, jumbled: how high the nearest one stands, 0 to 1. */
const tanukiPebbles = (u, w, k) => {
  const a = u / k, b = w / k, i = floor(a), j = floor(b);
  let best = 9;
  for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++) {
    const h = sin(p * 127.1 + q * 311.7) * 43758.5, g = sin(p * 269.5 + q * 183.3) * 24634.6, s = a - p - 0.2 - 0.6 * (h - floor(h)), t = b - q - 0.2 - 0.6 * (g - floor(g));
    best = min(best, s * s + t * t);
  }
  return sqrt(max(0, 1 - best * 1.7));
};

model('aaa3e352', 'Ato Works', 'Tanuki', 'body face hat brim leaf eye nose', { face: 'body', brim: 'hat', leaf: 'body', nose: 'face' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.1, 1.0, 0.24, 0.1), 0);
  if (dist() > 0.95) return dist() - 0.7;
  if (n > -0.4) {
    // The heap: a thick collar under the chin, a tumble down each front corner, more behind the hat.
    melt(tube(x, v, n, tanukiCollar), 0.06, 4);
    if (v < -0.3) melt(min(limb(x, v, n, -0.56, -0.4, 0.34, -0.5, -0.8, 0.26, 0.16, 0.13), limb(x, v, n, 0.66, -0.4, 0.34, 0.6, -0.74, 0.24, 0.17, 0.12)), 0.05, 4);
    if (v > 0.4) melt(limb(x, v, n, -0.5, 0.74, -0.06, 0.4, 0.78, -0.08, 0.14, 0.15), 0.05, 4);
  }
  if (dist() < 0.16) {
    const f = n > 0 || (abs(x) < 0.85 && y < 0);
    if (material() === 4) swell(0.15 * tanukiPebbles(f ? x : y, f ? v : z, 0.2) - 0.05);
    else if (abs(x) > 0.7 || y > 0.4) swell(0.035 * tanukiPebbles(abs(x) > 0.75 ? y + 4 : x, abs(x) > 0.75 ? z : v, 0.22));
  }
  if (n > -0.5) {
    // The hat: a shallow cone tipped back, so its front rim stands up over the head.
    const X = x - 0.02, V = v - 0.08, N = n - 0.34, h = 0.12 * X + 0.72 * V - 0.684 * N, a = X - 0.12 * h, w = 0.69 * V + 0.72 * N, r = hypot(a / 0.98, w / 0.78);
    const d = (h - 0.78 * (1 - r) * (1 + 0.25 * r)) * 0.68;
    add(smax(abs(d) - 0.045, (r - 1) * 0.8, 0.05), 2);
    add(hypot((r - 0.97) * 0.8, d) - 0.075, 3);
    // Head, ears tucked under the brim, stub of a muzzle turned to the left.
    if (n > 0) {
      add(ball(x + 0.55, v - 0.2, n - 0.52, 0.12), 1);
      add(ball(x - 0.5, v - 0.14, n - 0.54, 0.12), 1);
      add(smax(egg(x + 0.02, v - 0.01, n - 0.56, 0.62, 0.48, 0.5), v - 0.42, 0.1), 1);
      melt(egg(x + 0.2, v + 0.04, n - 1.0, 0.19, 0.13, 0.14), 0.05, 1);
      add(egg(x + 0.43, v - 0.12, n - 0.88, 0.105, 0.105, 0.11), 5);
      add(egg(x - 0.12, v - 0.11, n - 0.99, 0.16, 0.1, 0.1), 5);
      add(egg(x + 0.2, v - 0.06, n - 1.12, 0.075, 0.055, 0.055), 6);
      if (v < 0.06 && dist() < 0.05) sink(min(line(x, v, -0.2, 0.0, -0.2, -0.07, 0.018), line(x, v, -0.2, -0.07, -0.33, -0.08, 0.018), line(x, v, -0.2, -0.07, -0.07, -0.1, 0.018)), 0.04, 1);
    }
  }
  return dist();
}, { step: 0.6 });

// --- BrewCaps: Lonely Deep ----------------------------------------------------------------------------------
// A plain key of clear resin with a small skull sunk in it, looking up and out of the front.

model('6f39099a', 'BrewCaps', 'Lonely Deep', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.04, 0.05, 1.04), 0);
  return dist();
}, { step: 0.85 });

// --- BrewCaps: Cozy Camp -------------------------------------------------------------------------------------
// A camp site at night inside a clear key: a sandy clearing with a tent, a log by the fire, and woods behind.

model('aad9a005', 'BrewCaps', 'Cozy Camp', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.73, 0.03, 0.05, 1.1), 0);
  return dist();
}, { step: 0.85 });

// --- Clackeys: Flux Keypacitor ---------------------------------------------------------------------------------
// The time machine's heart in its box: behind a framed window, three lit tubes meeting in a Y, each with a
// plug and a hose of its own. Two clamps on the left side, a label on the front.

const fluxNodes = [-0.44, 0.38, 0.27, 0.38, -0.08, -0.44];
const fluxHoses = [
  [-0.45, 0.2, 0.86, 0.05, -0.45, 0.02, 0.88, 0.05, -0.34, -0.17, 0.82, 0.05],
  [0.36, 0.24, 0.86, 0.05, 0.42, 0.04, 0.88, 0.05, 0.36, -0.12, 0.86, 0.05, 0.24, -0.2, 0.82, 0.05],
  [0.16, -0.46, 0.86, 0.05, 0.36, -0.46, 0.88, 0.05, 0.49, -0.36, 0.87, 0.05, 0.44, -0.24, 0.82, 0.05],
];

model('f134a7c9', 'Clackeys', 'Flux Keypacitor', 'body frame rim floor plate tube plug hose tip clamp label', { frame: 'body', rim: 'frame', plate: 'floor', tip: 'hose', label: 'clamp' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.12, 0, 0.94), 0);
  add(slab(rect(x, y - 0.03, 0.9, 0.9, 0.2), z, 0.44, 1.05, 0.12), 0);
  if (dist() > 0.5) return dist() - 0.2;
  const w = y - 0.03, r = rect(x, w, 0.72, 0.72, 0.16);
  if (z > 0.6) {
    // Frame and window.
    add(smax(abs(r - 0.01) - 0.055, abs(z - 1.05) - 0.05, 0.04), 1);
    carve(max(r + 0.04, 0.72 - z), 0.02, 3);
    add(max(abs(r + 0.095) - 0.05, (z - 1.03 - 0.9 * (r + 0.05)) * 0.74, 0.7 - z), 2);
    if (r < 0) {
      for (let i = 0; i < 6; i += 2) {
        const a = fluxNodes[i], b = fluxNodes[i + 1], l = hypot(a + 0.08, b + 0.02), u = (a + 0.08) / l, t = (b + 0.02) / l, p = x + 0.08, q = w + 0.02;
        add(smax(min(hypot(x - a, w - b) - 0.21, line(x, w, -0.08, -0.02, a, b, 0.1)), z - 0.82, 0.03), 4);
        // Three rivets round each plate.
        for (let j = -1; j < 2; j++) { const e = atan2(t, u) + (i === 2 ? 0.9 : i ? -1.4 : -0.9) + j * 0.55; add(ball(x - a - 0.15 * cos(e), w - b - 0.15 * sin(e), z - 0.815, 0.03), 4); }
        const m = l * 0.5;
        add(limb(p, q, z, u * (m - 0.13), t * (m - 0.13), 0.84, u * (m + 0.09), t * (m + 0.09), 0.84, 0.072), 5);
      }
      add(min(limb(x, w, z, -0.45, 0.41, 0.86, -0.45, 0.24, 0.86, 0.105, 0.075), limb(x, w, z, 0.27, 0.41, 0.86, 0.35, 0.28, 0.86, 0.105, 0.075), limb(x, w, z, -0.08, -0.46, 0.86, 0.12, -0.46, 0.86, 0.105, 0.075)), 6);
      for (const h of fluxHoses) {
        const d = tube(x, w, z, h), e = h.length;
        add(d, 7);
        add(ball(x - h[e - 4], w - h[e - 3], z - h[e - 2], 0.062), 8);
      }
    }
  }
  if (x < -0.7) {
    // Clamps, each a five-sided plate under a screw.
    const u = abs(y - 0.03) - 0.32, t = z - 0.72;
    add(smax(max(abs(u) - 0.12, abs(u) * 0.7 + abs(t) * 0.72 - 0.17), abs(x + 0.9) - 0.055, 0.02), 9);
    add(ball(x + 0.94, u, t + 0.03, 0.055), 4);
  }
  if (y < -0.7) add(smax(disc(x, z - 0.32, 0.19, 0.15), abs(y + 0.94) - 0.08, 0.05), 10);
  return dist();
}, { step: 0.7, defaults: { clamp: '#34323a' } });

// --- Clackeys: One Eyed Willie ----------------------------------------------------------------------------------
// The pirate's skull thrown back on a lump of black rock: bandana, one deep socket, a studded patch over the other.

const willieNose = [0.1, -0.06, 0.2, -0.24, 0.24, -0.4, 0.15, -0.42, 0.1, -0.36, 0.05, -0.42, -0.04, -0.4, 0.0, -0.24];
const williePatch = [0.16, 0.4, 0.84, 0.4, 0.86, 0.1, 0.78, -0.2, 0.42, -0.24, 0.22, 0.04];
const willieTeeth = [-0.31, 0.055, 0.17, -0.2, 0.06, 0.2, -0.075, 0.065, 0.23, 0.07, 0.07, 0.23, 0.22, 0.062, 0.14, 0.33, 0.05, 0.19, 0.42, 0.045, 0.16];

model('94787bb', 'Clackeys', 'One Eyed Willie', 'body cloth patch stud rock socket', { cloth: 'body', patch: 'body', stud: 'patch' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const base = smax(cap(x, y, z, 0.84, 0.2, 0, 0.74), n - 0.32, 0.12);
  add(base, 4);
  if (base > 1.1) return base - 0.9;
  if (base < 0.2) swell(0.13 * (noise(x * 4.5, y * 4.5, z * 4.5, 4) - 0.35) + 0.05 * (noise(x * 10, y * 10, z * 10, 8) - 0.5));
  if (v > -1) {
    // Brain case, cheekbones, upper jaw.
    const c = egg(x, v - 0.4, n - 0.06, 0.82, 0.74, 0.76);
    add(c, 0);
    if (n > 0) {
      melt(limb(ax, v, n, 0.3, -0.18, 0.6, 0.72, -0.22, 0.36, 0.2, 0.17), 0.1, 0);
      melt(egg(x - 0.04, v + 0.42, n - 0.42, 0.42, 0.26, 0.32), 0.1, 0);
      carve(egg(ax - 0.76, v + 0.62, n - 0.4, 0.26, 0.22, 0.5), 0.06, 4);
      if (v < -0.4 && ax > 0.5) paint(-1, 4);
      melt(limb(x, v, n, 0.08, 0.2, 0.74, 0.09, -0.02, 0.82, 0.12, 0.08), 0.06, 0);
      // The open socket, with its raised rim, and the nose.
      const e = disc(x + 0.29, v - 0.02, 0.27, 0.26);
      melt(hypot(e - 0.02, n - 0.7 + 0.35 * (x + 0.29) * (x + 0.29)) - 0.065, 0.05, 0);
      carve(egg(x + 0.29, v - 0.02, n - 0.78, 0.26, 0.25, 0.42), 0.03, 5);
      carve(max(poly(x, v, willieNose), 0.5 - n), 0.03, 5);
      // Teeth, worn and uneven, in the upper jaw only.
      if (v < -0.4) {
        for (let i = 0; i < 21; i += 3) { const a = willieTeeth[i]; add(box(x - a, v + 0.6 + willieTeeth[i + 2] * 0.5, n - 0.68 + 0.9 * (a - 0.04) ** 2, willieTeeth[i + 1], willieTeeth[i + 2] * 0.5, 0.06, 0.03), 0); }
        if (dist() < 0.05 && v > -0.62) sink(abs(x - 0.04 - 0.125 * round((x - 0.04) / 0.125 - 0.5) - 0.0625) - 0.012, 0.03, 0);
      }
      // The patch and its strap.
      const p = poly(x, v, williePatch) - 0.02;
      add(smax(p, abs(egg(x, v - 0.2, n - 0.06, 0.88, 0.86, 0.8)) - 0.06, 0.05), 2);
      if (p < 0) { sink(max(abs(v - 0.09 * sin(x * 7) - 0.11 * round((v - 0.09 * sin(x * 7)) / 0.11)) - 0.012, p + 0.03), 0.02, 2); }
      if (p < 0.1 && n > 0.3) for (let i = 0; i < 6; i++) { const a = i * 1.2566 + 0.3, u = 0.53 + (i < 5 ? 0.135 * cos(a) : 0), t = 0.1 + (i < 5 ? 0.135 * sin(a) : 0); add(ball(x - u, v - t, n - 0.1 - 0.8 * sqrt(max(0, 1 - (u / 0.88) ** 2 - ((t - 0.2) / 0.86) ** 2)), 0.05), 3); }
      add(limb(x, v, n, 0.02, 0.48, 0.84, 0.24, 0.32, 0.84, 0.035), 2);
    }
    // Bandana, in long folds, tied down behind the temples.
    const edge = v - 0.42 + 0.06 * x + 0.75 * max(0, 0.42 - n);
    const f = c - 0.06;
    add(smax(f + (abs(f) < 0.1 ? 0.018 * sin((v - 0.35 * n) * 34 + 5 * noise(x * 1.6, v * 1.6, 1, 5)) : 0), -edge, 0.04), 1);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- CozCaps: Growler v2 ------------------------------------------------------------------------------------------
// The one-eyed cat again, plumper: a small round eye deep in its lid, a paw print pressed into the patch, a
// three-cornered nose, and one ear notched by claws.

const growler2Patch = [0.0, 0.26, 0.12, 0.38, 0.36, 0.42, 0.62, 0.3, 0.78, 0.08, 0.74, -0.14, 0.52, -0.34, 0.34, -0.36, 0.14, -0.2, 0.02, 0.04];
const growler2Nose = [-0.2, -0.14, -0.06, -0.16, 0.12, -0.42, 0.08, -0.54, -0.12, -0.6, -0.38, -0.54, -0.4, -0.44];

model('23c4a089', 'CozCaps', 'Growler v2', 'body lid eye patch nose', { lid: 'body', patch: 'body', nose: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.46, 1.1, 0.34, 0.5), rect(x, y, 1, 1, 0.5), 0.1), 0);
  melt(egg(x, v + 0.42, n - 0.08, 0.92, 0.6, 0.46), 0.18, 0);
  melt(egg(x, v - 0.36, n - 0.04, 0.78, 0.48, 0.42), 0.16, 0);
  if (n > -0.5 && v > 0.3) {
    // Rounded ears, standing out from the back corners.
    melt(smax(limb(ax, v, n, 0.54, 0.52, 0.0, 0.82, 0.88, 0.04, 0.42, 0.27), abs(n - 0.06) - 0.24, 0.14), 0.16, 0);
    if (x < 0) carve(egg((ax - 0.84) * 0.84 - (v - 0.88) * 0.54, (v - 0.88) * 0.84 + (ax - 0.84) * 0.54, n - 0.36, 0.18, 0.24, 0.16), 0.08, 0);
    else for (let i = 0; i < 3; i++) carve(limb(x, v, n, 0.72 + 0.13 * i, 0.96 - 0.13 * i, 0.34, 0.9 + 0.12 * i, 1.16 - 0.16 * i, 0.14, 0.035), 0.05, 0);
  }
  if (n > 0) {
    // The lid is a thick ring, heaviest above; the eye sits down inside it.
    const p = x + 0.48, q = v - 0.1, r = hypot(p, q);
    melt(hypot(max(0, abs(r - 0.28) - 0.03 - 0.05 * smooth(0, 0.3, q)), n - 0.47 + 0.3 * p * p) - 0.06, 0.05, 1);
    if (r < 0.27) paint(-1, 1);
    carve(egg(p, q + 0.03, n - 0.62, 0.26, 0.24, 0.2), 0.04, 1);
    add(egg(p, q + 0.03, n - 0.4, 0.24, 0.215, 0.22), 2);
    // Patch with a paw print, its string over the forehead and the knot at the edge.
    const d = poly(x, v, growler2Patch) - 0.05;
    add(smax(d, egg(x - 0.4, v - 0.02, n - 0.22, 0.6, 0.6, 0.44), 0.14), 3);
    if (d < 0) carve(min(egg(x - 0.4, v + 0.1, n - 0.7, 0.12, 0.1, 0.1), ball(x - 0.22, v - 0.1, n - 0.7, 0.075), ball(x - 0.4, v - 0.18, n - 0.72, 0.085), ball(x - 0.58, v - 0.08, n - 0.69, 0.075)), 0.04, 3);
    add(tube(x, v, n, [0.12, 0.34, 0.5, 0.06, 0.02, 0.56, 0.44, 0.05, -0.04, 0.86, 0.3, 0.045]), 3);
    add(limb(x, v, n, 0.8, -0.06, 0.4, 0.95, -0.1, 0.24, 0.06, 0.07), 3);
    // Nose, split lip, whisker marks.
    add(smax(poly(x, v, growler2Nose) - 0.04, egg(x + 0.14, v + 0.38, n - 0.4, 0.36, 0.34, 0.24), 0.1), 4);
    if (v < -0.4 && dist() < 0.1) {
      sink(min(line(x, v, -0.1, -0.66, -0.08, -0.84, 0.02), line(x, v, 0.12, -0.6, 0.14, -0.76, 0.014), line(x, v, 0.26, -0.56, 0.3, -0.72, 0.014)), 0.04, 0);
      sink(disc(every(ax - 0.52, 2, 0.24), v + 0.68 + 0.2 * (ax - 0.5), 0.028), 0.04, 0);
    }
  }
  return dist();
}, { step: 0.6 });

// --- CozCaps: Eldritch Escape ------------------------------------------------------------------------------
// The brick chest again, but its lid is a square whirlpool now and something with tentacles is climbing out:
// two hooked arms at the back, three tips holding on to the edge, and the small lock still on the front.

const eldritch = (maze) => (x, y, z) => {
  const ax = abs(x);
  begin();
  const c = cap(x, y, z, 0.77, 0.17, 0, 1.05);
  add(c, 0);
  if (z < 0.78 && c < 0.06) {
    const h = 0.26, r = floor(z / h), s = ((ax > abs(y) ? y : x) + (r & 1) * 0.33 + 0.06) / 0.66;
    swell(-0.014 * smooth(0.035, 0, min(abs(z - round(z / h) * h), abs(s - round(s)) * 0.66) - 0.02));
  }
  paint(0.8 - z, 1);
  if (z > 0.5) {
    // Terraces going down, each a little less square than the one above.
    const q = rect(x, y - 0.02, 0.56, 0.56, 0.2), t = clamp(-q / 0.11, 0, 4.5), k = floor(t);
    carve(smax(q, 0.97 - 0.055 * (k + smooth(0.55, 1, t - k)) - z, 0.03), 0.03, 2);
    if (maze && dist() < 0.05 && z > 0.6) {
      // One line winding inwards, round and round, and a coil in the middle.
      const a = atan2(y - 0.02, x) / (2 * PI) + 0.5, r = hypot(x, y - 0.02), s = r < 0.24 ? r / 0.12 - a : -(q - 0.06) / 0.13 + a;
      if (q < 0.08) paint(abs(s - floor(s) - 0.5) - 0.2 - 0.05 * sin(x * 13 + y * 9), 5);
    }
    add(tube(x, y, z, [-0.46, 0.08, 0.84, 0.09, -0.32, 0.2, 1.02, 0.095, -0.24, 0.42, 1.18, 0.085, -0.36, 0.58, 1.3, 0.07, -0.54, 0.56, 1.32, 0.05, -0.62, 0.46, 1.26, 0.035]), 3);
    add(tube(x, y, z, [0.4, 0.0, 0.84, 0.095, 0.48, 0.2, 1.06, 0.11, 0.5, 0.44, 1.32, 0.1, 0.38, 0.6, 1.48, 0.085, 0.2, 0.56, 1.46, 0.07, 0.1, 0.42, 1.34, 0.055, 0.08, 0.34, 1.24, 0.035]), 3);
    add(limb(x, y, z, -0.48, -0.03, 1.03, -0.34, -0.05, 1.0, 0.115, 0.09), 3);
    add(limb(x, y, z, -0.42, -0.34, 1.02, -0.27, -0.3, 0.98, 0.12, 0.09), 3);
    add(limb(x, y, z, 0.44, -0.24, 1.03, 0.29, -0.22, 0.98, 0.115, 0.09), 3);
  }
  if (y < -0.5 && ax < 0.4) {
    const f = y + 0.83 - 0.2 * (z - 0.72);
    add(smax(poly(ax, z - 0.88, [-0.1, 0.13, 0.12, 0.13, 0.17, 0.03, 0.12, -0.14, -0.1, -0.14]), abs(f) - 0.1, 0.06), 4);
  }
  return dist();
};

model('7bcc206', 'CozCaps', 'Eldritch Escape', 'body lid pit arm lock line', { lid: 'body', pit: 'lid', arm: 'body', lock: 'body' }, eldritch(false), { step: 0.6, shapes: {
  maze: { map: eldritch(true), of: (name, at) => at < 5 },
} });

// --- GTB: Bassface -----------------------------------------------------------------------------------------
// A smooth, tall key with a face printed under its clear top: two crosses for eyes and a line of crooked teeth from edge to edge.

const BASSFACE_TEETH = [-0.45, -0.12, -0.32, -0.46, -0.21, -0.17, -0.14, -0.36, -0.07, -0.17, 0.01, -0.42, 0.08, -0.17, 0.15, -0.35, 0.21, -0.17, 0.32, -0.47, 0.45, -0.12];

model('4f554715', 'GTB', 'Bassface', 'body ink', { ink: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.69, 0.09, 0, 1.16), 0);
  if (z > 0.95 && dist() < 0.1) {
    // The edge of the top window.
    sink(abs(rect(x, y, 0.62, 0.61, 0.14)) - 0.012, 0.03, 0, 0.02);
    const a = ax - 0.26, b = y - 0.22;
    sink(min(rect((a + b) * 0.707, (a - b) * 0.707, 0.2, 0.052), rect((a - b) * 0.707, (a + b) * 0.707, 0.2, 0.052)), 0.012, 1, 0.01);
    sink(min(rect(x, y + 0.115, 0.54, 0.032), poly(x, y, BASSFACE_TEETH)), 0.012, 1, 0.01);
    paint(rect(ax - 0.7, y + 0.115, 0.04, 0.03), 1);
  }
  return dist();
}, { step: 0.8 });

// --- GTB: Crux Caps ----------------------------------------------------------------------------------------
// A plain square key with a sandy top and a climbing hold bolted to it. The real holds come off and there are many;
// this is the round one with the ragged foot.

model('737d61f3', 'GTB', 'Crux Caps', 'body top hold bolt', { top: 'body', hold: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.05, 0, 1.0), 0);
  if (z > 0.9) {
    paint(-1, 1);
    if (dist() < 0.05) swell(0.016 * (noise(x * 17, y * 17, 1, 3) - 0.5));
    const a = atan2(y, x), r = 0.6 + 0.025 * sin(a * 3 + 1), h = hypot(x, y - 0.06);
    const d = smax(egg(x, y + 0.02, z - 0.94, r, r * 0.95, 0.5), 0.9 - z, 0.04);
    if (d < 0.2) {
      const low = smooth(1.36, 1.05, z);
      add(d - 0.1 * low * (noise(x * 7, y * 7, z * 7, 5) - 0.4) - 0.014 * noise(x * 16, y * 16, z * 16, 8), 2);
      carve(max(h - 0.15, 1.3 - z), 0.03, 2);
      add(slab(h - 0.14, z, 1.2, 1.4, 0.03), 3);
      carve(max(max(abs(x) * 0.866 + abs(y - 0.06) * 0.5, abs(y - 0.06)) - 0.06, 1.33 - z), 0.01, 3);
    }
  }
  return dist();
}, { step: 0.5, defaults: { bolt: '#26262c' } });

// --- M1K ART: Shinobu --------------------------------------------------------------------------------------
// A chubby little ninja in a flight helmet: a window over the whole forehead, eyes peering out under it, a cloth up to the nose, horns,
// earphones, and two small fists held together over the buckle.

model('ff0e4699', 'M1K ART', 'Shinobu', 'body visor skin eye pupil mask cup disc horn hand belt rope', { visor: 'body', mask: 'body', cup: 'body', disc: 'cup', horn: 'disc', hand: 'skin', belt: 'horn', rope: 'belt' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.42, 1.38, 0.34, 0.3), rect(x, y, 0.97, 0.97, 0.4), 0.1), 0);
  if (dist() > 0.9) return dist() - 0.5;
  if (n > -0.5) {
    add(tube(ax, v, n, [0.6, 0.76, -0.04, 0.19, 0.72, 0.92, -0.04, 0.15, 0.82, 1.04, -0.02, 0.1, 0.84, 1.16, 0, 0.04]), 8);
    add(limb(ax, v, n, 0, 1.0, 0.24, 0.27, 0.97, 0.2, 0.09), 6);
  }
  if (n > -0.2) {
    // Helmet, a thick round edge, and the window in it, cut off straight over the eyes.
    const e = disc(x, v - 0.04, 0.88, 0.84);
    melt(max(hypot(e, n - 0.24) - 0.12, -0.14 - v), 0.07, 0);
    add(smax(egg(x, v - 0.06, n - 0.14, 0.88, 0.82, 0.52), 0.07 - v + 0.05 * ax, 0.05), 1);
    // The strip of face.
    add(egg(x, v + 0.08, n - 0.22, 0.74, 0.26, 0.34), 2);
    const p = (ax - 0.3) * 0.98 + (v + 0.06) * 0.2, q = (v + 0.06) * 0.98 - (ax - 0.3) * 0.2;
    add(egg(p, q, n - 0.48, 0.2, 0.16, 0.1), 3);
    if (material() === 3) paint(disc(ax - 0.27, v + 0.06, 0.095, 0.115), 4);
    // Cloth over nose and mouth, slung from ear to ear.
    add(smax(egg(x, v + 0.38, n - 0.26, 0.86, 0.34, 0.42), v + 0.22 - 0.09 * smooth(0.18, 0, ax) - 0.16 * ax * ax, 0.05), 5);
    // Earphones, turned half forward.
    const a = ax - 0.9, h = n - 0.2, l = a * 0.7 + h * 0.71, w = hypot(h * 0.7 - a * 0.71, v + 0.06);
    add(smax(w - 0.27, abs(l) - 0.13, 0.08), 6);
    add(smax(w - 0.17, abs(l - 0.09) - 0.1, 0.06), 7);
    add(egg(ax - 0.71, v + 0.1, n - 0.42, 0.08, 0.18, 0.11), 10);
    // Sleeves and fists, buckle, and the rope that comes round from behind.
    add(limb(ax, v, n, 0.8, -0.56, 0.14, 0.44, -0.74, 0.36, 0.19, 0.16), 0);
    add(ball(ax - 0.3, v + 0.74, n - 0.46, 0.15), 9);
    melt(ball(ax - 0.2, v + 0.68, n - 0.53, 0.085), 0.03, 9);
    add(egg(x, v + 0.94, n - 0.32, 0.22, 0.11, 0.14), 10);
    const s = tube(ax, v, n, [0.96, -0.26, 0.18, 0.07, 0.93, -0.6, 0.22, 0.07, 0.72, -0.88, 0.26, 0.065, 0.24, -0.98, 0.28, 0.05]);
    if (s < 0.1) add(s - 0.02 * sin(30 * (v - 0.7 * ax)), 11);
  }
  return dist();
}, { step: 0.65, defaults: { skin: '#f4cdb0', eye: '#f4f2f0', pupil: '#17151a' } });

// --- M1K ART: Jeri00 ---------------------------------------------------------------------------------------
// The same crew as a robot: a square box with a framed window over a strip of face, two half-round eyes hanging from it, a label on the
// chin, a carrying handle on top, round ears and buttons down the side.

model('e81eb930', 'M1K ART', 'Jeri00', 'body frame visor skin eye collar trim ear disc button plate gap', { frame: 'body', collar: 'frame', ear: 'trim', disc: 'trim', button: 'trim', plate: 'trim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.07, 1.38, 0.26, 0.05), 0);
  // Three buttons on each side wall, round ears turned a little forward.
  if (ax > 0.7) {
    add(box(ax - 0.96, every(v - 0.46, 3, 0.25), n + 0.26, 0.07, 0.09, 0.13, 0.02), 9);
    const a = ax - 0.96, h = n - 0.12, l = a * 0.8 + h * 0.6, w = hypot(h * 0.8 - a * 0.6, v + 0.1);
    add(smax(w - 0.24, abs(l) - 0.12, 0.05), 7);
    add(smax(w - 0.15, abs(l - 0.05) - 0.1, 0.03), 8);
  }
  if (n > -0.2) {
    // Handle.
    add(smax(rect(x, v - 0.93, 0.46, 0.11, 0.03), abs(n - 0.2) - 0.22, 0.03), 1);
    sink(rect(x, v - 0.94, 0.36, 0.045, 0.02), 0.06, 6, 0.01);
    // Frame, and the collar that is its lower half.
    add(smax(rect(x, v, 0.86, 0.83, 0.06), abs(n - 0.24) - 0.2, 0.05), v < -0.02 ? 5 : 1);
    if (dist() < 0.05) sink(abs(v + 0.02) - 0.014, 0.05, 11, 0.01);
    carve(max(rect(x, v - 0.18, 0.69, 0.64, 0.05), 0.3 - n), 0.02, 11);
    add(smax(rect(x, v + 0.22, 0.65, 0.2, 0.03), abs(n - 0.3) - 0.14, 0.05), 3);
    if (material() === 3) sink(disc(ax - 0.28, v + 0.06, 0.17, 0.2), 0.04, 4, 0.01);
    add(smax(rect(x, v - 0.4, 0.67, 0.4, 0.05), abs(n - 0.3) - 0.19, 0.05), 2);
    // Label on the chin; below it the plate on the foot, with two lights either side.
    add(box(x, v + 0.6, n - 0.42, 0.27, 0.075, 0.06, 0.02), 6);
    add(smax(poly(ax, v + 0.94, [-0.1, 0.07, 0.4, 0.07, 0.3, -0.1, -0.1, -0.1]), abs(n - 0.2) - 0.14, 0.03), 6);
    paint(max(poly(ax, v + 0.94, [-0.1, 0.02, 0.32, 0.02, 0.26, -0.05, -0.1, -0.05]), 0.1 - n), 10);
    add(box(abs(ax - 0.64) - 0.07, v + 0.92, n - 0.22, 0.045, 0.05, 0.06, 0.01), 9);
  }
  return dist();
}, { step: 0.7, defaults: { gap: '#1a191d', skin: '#eec0a4', eye: '#1b1a1e' } });

// --- Navacaps: Topre Blanks (Esc+Fn) -----------------------------------------------------------------------
// A plain key in the Topre shape: clear edges, a hollow running front to back, sides that lean in.

model('d03a81a2', 'Navacaps', 'Topre Blanks (Esc+Fn)', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.08, 0, 1.02 + 0.05 * y), 0);
  carve(hypot(x, z - 3.42) - 2.46, 0.04, 0);
  return dist();
}, { step: 0.8 });

// --- Navacaps: Zoomah --------------------------------------------------------------------------------------
// An owl as square as the key and in a bad mood: a crest of thick feathers fans out from between the eyes, which slant down to
// a big kite of a beak; round cheeks, and folded wings down either side.

model('69d8d8a4', 'Navacaps', 'Zoomah', 'body base chest mask rim iris pupil beak crest plume brow tuft wing tip', { base: 'body', chest: 'body', mask: 'body', rim: 'mask', iris: 'mask', beak: 'rim', crest: 'body', plume: 'crest', brow: 'body', tuft: 'crest', wing: 'body', tip: 'wing' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = smax(wedge(x, y, z, 0.93, 0.26, 1.24, 0.22, 0.24), rect(x, y, 0.95, 0.95, 0.36), 0.1);
  add(b, 1);
  if (b > 0.75) return b - 0.55;
  // Wings: rows of feathers down the side.
  if (ax > 0.6 && z > 0.2) {
    const w = y - 0.1 + 0.25 * (z - 0.6), t = 0.06 * abs(sin(z * 11));
    swell(0.05 * smooth(-0.5, -0.4, w) * smooth(0.2, 0.32, z));
    if (w > -0.45) paint(-1, w > 0.32 - t ? 13 : w > -0.02 - t ? 12 : 0);
    swell(-0.03 * smooth(0.03, 0, min(abs(w + 0.02 + t), abs(w - 0.32 + t))));
  }
  // Tufts at the back corners.
  add(egg(ax - 0.66, v - 0.84, n - 0.04, 0.24, 0.19, 0.24), 11);
  if (n > -0.25) {
    // Head and cheeks, ending below in a ragged row of tips over the feet.
    const tips = 0.15 * abs(((ax / 0.3) % 1) * 2 - 1);
    add(smax(egg(x, v - 0.02, n - 0.08, 1.0, 0.9, 0.42), -0.7 - tips - v + 0.28 * ax * ax, 0.05), 0);
    melt(egg(ax - 0.42, v + 0.28, n - 0.28, 0.48, 0.36, 0.26), 0.08, 0);
    if (material() === 0) {
      // Below a scalloped line the cheeks give way to the breast.
      const g = v + 0.4 - 0.42 * ax * ax + tips;
      if (ax < 0.92) sink(abs(g) - 0.02, 0.03, 0, 0.03);
      paint(g, 2);
    }
    // Eyes: a dark mask that dips to the beak, a pale ring and the pupil.
    const p = (ax - 0.42) * 0.84 + (v - 0.2) * 0.54, q = (v - 0.2) * 0.84 - (ax - 0.42) * 0.54;
    melt(egg(p, q, n - 0.42, 0.44, 0.33, 0.17), 0.04, 3);
    melt(limb(ax, v, n, 0.03, 0.08, 0.56, 0.24, -0.04, 0.54, 0.08, 0.06), 0.05, 3);
    const o = smax(disc(p, q + 0.01, 0.35, 0.27), q - 0.1, 0.03);
    raise(abs(o + 0.045) - 0.045, 0.035, 4, 0.02);
    sink(o + 0.09, 0.03, 5, 0.02);
    paint(max(disc(ax - 0.4, v - 0.18, 0.08, 0.12), 0.3 - n), 6);
    // Beak.
    add(smax(poly(ax, v, [-0.1, 0.05, 0.08, 0.05, 0.2, -0.09, 0.11, -0.28, 0, -0.48, -0.1, -0.48]), n - 0.82 + 0.8 * ax + 0.5 * abs(v + 0.14), 0.08), 7);
    // Crest, outermost feathers first.
    const f = (tx, tv, r, tn, m) => { const d = limb(ax, v, n, 0.03, 0.26, 0.56, tx, tv, tn, 0.05, r); add(d + 0.02 * smooth(0.03, 0, abs((ax - 0.03) * (tv - 0.26) - (v - 0.26) * (tx - 0.03)) / hypot(tx, tv - 0.26)), m); };
    f(0.8, 0.62, 0.14, 0.24, 10);
    f(0.58, 0.82, 0.16, 0.24, 10);
    f(0.3, 0.92, 0.15, 0.28, 9);
    f(0, 0.96, 0.15, 0.32, 8);
  }
  return dist();
}, { step: 0.55, defaults: { pupil: '#17151a' } });

// --- NibbNubb Keycaps: Mjölner -----------------------------------------------------------------------------
// Thor's hammer lying on a block of rough stone, as the old amulets have it: a wide head that comes to a point, a raven's face on the
// grip with its beak towards the head, and runes cut into the block.

const MJOLNER_HEAD = [-0.2, 0.04, 0.13, 0.04, 0.78, 0, 0.82, -0.4, 0.38, -0.52, 0, -0.88, -0.2, -0.88];

model('d95ecf6d', 'NibbNubb Keycaps', 'Mjölner', 'body hammer line rune', { hammer: 'body', line: 'hammer', rune: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.09, 0, 0.94), 0);
  if (dist() < 0.08) {
    swell(0.035 * (noise(x * 2.6, y * 2.6, z * 2.6, 6) - 0.5) + 0.02 * (noise(x * 7, y * 7, z * 7, 2) - 0.5));
    if (y < -0.7 && z < 0.75) sink(min(line(x, z, -0.42, 0.22, -0.4, 0.62, 0.045), line(x, z, -0.4, 0.62, -0.58, 0.42, 0.045), line(x, z, 0.38, 0.62, 0.22, 0.3, 0.045), line(x, z, 0.38, 0.62, 0.58, 0.34, 0.045)), 0.05, 3, 0.02);
  }
  if (z > 0.7) {
    const h = poly(ax, y, MJOLNER_HEAD);
    add(slab(h, z, 0.8, 1.14, 0.06), 1);
    // The grip widens into the raven's head; a thick roll closes it at the back.
    add(limb(x, y, z, 0, 0, 1.0, 0, 0.36, 1.04, 0.16, 0.25), 1);
    melt(egg(x, y - 0.48, z - 1.04, 0.38, 0.34, 0.28), 0.08, 1);
    melt(limb(x, y, z, -0.28, 0.72, 1.02, 0.28, 0.72, 1.02, 0.2), 0.06, 1);
    melt(tube(x, y, z, [0, 0.62, 1.28, 0.08, 0, 0.36, 1.33, 0.085, 0, 0.12, 1.2, 0.05]), 0.05, 1);
    if (dist() < 0.08) {
      const k = hypot(x, y + 0.36);
      raise(min(abs(h + 0.05) - 0.034, abs(k - 0.19) - 0.03), 0.04, 2, 0.02);
      raise(min(max(abs(ax - abs(y + 0.36)) * 0.707 - 0.024, k - 0.19), abs(disc(ax - 0.39, y + 0.24, 0.1, 0.09)) - 0.026, disc(ax - 0.64, y + 0.2, 0.05)), 0.035, 2, 0.02);
      if (y > 0.04 && z > 0.98) raise(min(abs(disc(ax - 0.2, y - 0.5, 0.14, 0.16)) - 0.032, line(ax, y, 0.32, 0.42, 0.12, 0.08, 0.032), disc(ax - 0.2, y - 0.48, 0.05)), 0.035, 2, 0.02);
      if (y > 0.62) raise(abs(disc(ax - 0.2, z - 1.08, 0.1, 0.07)) - 0.022, 0.03, 2, 0.02);
    }
  }
  return dist();
}, { step: 0.5 });

// --- NibbNubb Keycaps: Bubba -------------------------------------------------------------------------------
// A tree frog with folded arms: a broad smiling head with an enormous eye at either end, elbows on the front corners, knobbly
// fingers laced in the middle and the toes stacked along the sides.

model('acae507c', 'NibbNubb Keycaps', 'Bubba', 'body eye pupil finger pad mouth', { finger: 'body', pad: 'finger', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.56, 0.2, 0, 0.92), 0);
  if (dist() > 1) return dist() - 0.7;
  // Back and haunches.
  melt(egg(x, y - 0.16, z - 0.56, 0.6, 0.7, 0.5), 0.16, 0);
  melt(egg(ax - 0.7, y - 0.46, z - 0.42, 0.29, 0.46, 0.42), 0.05, 0);
  // Upper arm down to the corner, forearm back up to the middle, a hollow between them.
  add(limb(ax, y, z, 0.62, -0.42, 0.8, 0.88, -0.84, 0.12, 0.19, 0.14), 0);
  melt(limb(ax, y, z, 0.88, -0.88, 0.12, 0.2, -0.86, 0.4, 0.12, 0.17), 0.04, 0);
  if (z < 0.03) return max(dist(), -z);
  // Fingers and toes: knobs at the ends.
  if (y < -0.5) {
    const i = clamp(round((z - 0.42) / 0.18 + 1.5), 0, 3), o = 0.42 + (i - 1.5) * 0.18, s = (i & 1 ? 0.04 : -0.04), Y = -1.1 + 0.24 * o;
    add(limb(x, y, z, -0.2 + s, Y, o - 0.03, 0.28 + s, Y, o + 0.04, 0.062), 3);
    add(min(ball(x + 0.24 - s, y - Y, z - o + 0.03, 0.09), ball(x - 0.32 - s, y - Y, z - o - 0.04, 0.09)), 4);
  }
  if (ax > 0.7) {
    const i = clamp(round((z - 0.4) / 0.17 + 1.5), 0, 3), o = 0.4 + (i - 1.5) * 0.17, X = 1.05 - 0.18 * o;
    add(limb(ax, y, z, X, 0.16, o, X, -0.22, o, 0.062), 3);
    add(ball(ax - X, y + 0.25, z - o, 0.09), 4);
  }
  if (n > 0) {
    // The head, wide and flat, tipped up a little; the eyes stand out of its upper corners.
    add(egg(x, v - 0.06, n - 0.44, 0.8, 0.38, 0.42), 0);
    melt(egg(x, v + 0.04, n - 0.66, 0.44, 0.27, 0.24), 0.12, 0);
    melt(ball(ax - 0.62, v - 0.28, n - 0.56, 0.31), 0.08, 0);
    add(ball(ax - 0.67, v - 0.27, n - 0.68, 0.27), 1);
    if (material() === 1) paint(ball(ax - 0.71, v - 0.25, n - 0.94, 0.14), 2);
    const s = dist();
    if (s < 0.1) carve(max(hypot(v + 0.13 - 0.34 * x * x, s) - 0.034, ax - 0.64), 0.03, 5);
    carve(ball(ax - 0.12, v - 0.08, n - 0.9, 0.05), 0.02, 5);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#141216' } });

// --- Bad Habit Caps: Blank ---------------------------------------------------------------------------------
// A plain key cast in metal: steep straight sides, softly rounded edges and a shallow dish in the top.

model('a25f5bf9', 'Bad Habit Caps', 'Blank', 'body hem green ring core', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.09, 0.06, 1.08), 0);
  return dist();
}, { step: 0.7, shapes: {
  ring: {
    map: (x, y, z) => {
      begin(); add(cap(x, y, z, 0.7, 0.09, 0.06, 1.08), 0);
      if (dist() < 0.06) { const w = 0.05 * sin(x * 5 + y * 3); if (z > 0.95) { const r = hypot(x + 0.06, y + 0.04) + 0.02 * sin(atan2(y, x) * 4); paint(max(0.5 - x * 0.75 - y * 0.75 + w, -1), 2); paint(r - 0.42, 3); paint(r - 0.23, 4); } else { paint(max(z - 0.36 - w - 0.05 * sin(y * 6 + x * 7), -1), 1); if (x > 0.3 && y > 0.1) paint(0.78 + w - z, 2); } }
      return dist();
    },
    of: (name, at) => at === 2,
  },
  drift: {
    map: (x, y, z) => {
      begin(); add(cap(x, y, z, 0.7, 0.09, 0.06, 1.08), 0);
      if (dist() < 0.06) { const w = 0.07 * sin(x * 5 + 1), t = y + 0.35 * x + w; if (z > 0.86) { paint(0.36 - t, 2); paint(max(t + 0.22, -1), 3); paint(max(t + 0.36, -1), 4); } else { if (y < -abs(x) * 0.9) paint(0.76 + w - z, 4); paint(z - 0.24 - 0.12 * noise(x * 4, y * 4, z * 4, 3), 1); paint(0.68 - noise(x * 5, y * 5, z * 5, 6), 1); } }
      return dist();
    },
    of: (name, at) => at === 3,
  },
} });

// --- Catto Caps: Catto Crossing ------------------------------------------------------------------------------
// A tall key with one flat sloping face: a ring for a mouth, arms out to both sides and stubby spikes on its head.

const CROSSING_C = cos(0.84), CROSSING_S = sin(0.84);
const CROSSING_SPIKES = [[-0.5, 0.66, -0.86, 1.0], [-0.2, 0.76, -0.36, 1.2], [0.15, 0.76, 0.19, 1.24], [0.42, 0.68, 0.76, 1.08]];

model('1276c70f', 'Catto Caps', 'Catto Crossing', 'body eye ring mouth cheek arm cuff spike second third fourth', { ring: 'body', arm: 'body', cuff: 'arm', second: 'spike', third: 'spike', fourth: 'second' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * CROSSING_C + Z * CROSSING_S, n = Z * CROSSING_C - y * CROSSING_S;
  begin();
  add(smax(cap(x, y, z, 0.56, 0.32, 0, 1.52), n - 0.42, 0.08), 0);
  if (dist() > 0.95) return dist() - 0.7;
  add(limb(ax, v, n, 0.62, 0.1, 0.12, 1.06, 0.3, 0.16, 0.12, 0.145), 5);
  if (material() === 5) paint(1.02 - ax, 6);
  if (v > 0.3) for (let i = 0; i < 4; i++) { const [a, b, c, d] = CROSSING_SPIKES[i]; add(limb(x, v, n, a, b, 0.08, c, d, 0.12, 0.11, 0.13), 7 + i); }
  if (n > 0.2) {
    add(egg(ax - 0.38, v - 0.22, n - 0.42, 0.13, 0.13, 0.075), 1);
    add(hypot(hypot(x, v - 0.06) - 0.125, n - 0.43) - 0.048, 2);
    paint(max(disc(x, v - 0.06, 0.1), 0.3 - n), 3);
    add(egg(ax - 0.53, v - 0.0, n - 0.42, 0.105, 0.1, 0.05), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#3a3e46', mouth: '#2c2f36' } });

// --- Kapsule Lab: Tito ---------------------------------------------------------------------------------------
// A soft cube with a horn on its back edge, bead eyes, pink cheeks, a mouth like a wave and two little nubs for hands.

const TITO_MOUTH = [-0.42, -0.08, -0.31, -0.2, -0.16, -0.12, -0.03, -0.2, 0.12, -0.12, 0.28, -0.2, 0.4, -0.08];

model('673b69ec', 'Kapsule Lab', 'Tito', 'body horn eye shine cheek mouth hand', { horn: 'body', hand: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.34, 1.26, 0.42, 0.3), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (n > -0.1) {
    // The horn: a small cone tucked in front of a bigger one.
    add(limb(x, v, n, 0, 0.78, 0.26, 0.02, 1.08, 0.4, 0.23, 0.07), 1);
    add(limb(x, v, n, 0, 0.62, 0.36, 0.0, 0.82, 0.52, 0.17, 0.07), 1);
    add(ball(ax - 0.84, v + 0.42, n - 0.26, 0.16), 6);
    if (n > 0.2) {
      add(egg(ax - 0.31, v - 0.14, n - 0.42, 0.125, 0.13, 0.11), 2);
      paint(max(hypot(ax * sign(x) - 0.31 * sign(x) + 0.04, v - 0.19) - 0.04, 0.4 - n), 3);
      add(egg(ax - 0.56, v + 0.06, n - 0.41, 0.13, 0.1, 0.05), 4);
      if (dist() < 0.12 && v < 0.05) { let d = 9; for (let i = 2; i < 14; i += 2) d = min(d, line(x, v, TITO_MOUTH[i - 2], TITO_MOUTH[i - 1], TITO_MOUTH[i], TITO_MOUTH[i + 1], 0.034)); raise(d, 0.03, 5); }
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17161a', shine: '#ffffff', cheek: '#f07c9c', mouth: '#2a2628' } });

// --- Kapsule Lab: Blank --------------------------------------------------------------------------------------
// A plain sculpted key with a wide flat top. The picture is set into it.

const kapsuleKey = (x, y, z, tx, ty, h, edge, corner) => {
  const t = clamp(z / h), r = 0.09 + (corner - 0.09) * t;
  const a = abs(x) - 1 - (tx - 1) * t + r, b = abs(y - 0.05 * t) - 1 - (ty - 1) * t + r;
  return smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94, z - h - 0.05 * y, edge), -z, 0.04);
};

model('7a3100ad', 'Kapsule Lab', 'Blank', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(kapsuleKey(x, y, z, 0.7, 0.74, 1.04, 0.06, 0.15), 0);
  paint(max(rect(x, y - 0.05, 0.62, 0.65, 0.1), 0.94 - z), 1);
  return dist();
}, { step: 0.85 });

// --- 404Artisans: #094 × Christmas ---------------------------------------------------------------------------
// The grinning ghost in a block again, this time with a small Santa hat pulled over one ear.

const XMAS_CHEEK = [0.44, 0.1, 0.4, 0.05, 0.62, -0.12, 0.36, 0.08, 0.56, -0.42, 0.33, 0.09];
const XMAS_FOLD = [-0.92, 0.3, 0.3, 0.05, -0.7, 0.4, 0.44, 0.07, -0.36, 0.2, 0.56, 0.08, -0.24, 0.1, 0.6, 0.08, -0.08, 0.24, 0.56, 0.08, 0.2, 0.5, 0.46, 0.08, 0.5, 0.5, 0.36, 0.05];
const XMAS_EYE = [-0.26, -0.1, -0.1, -0.14, 0.16, 0.02, 0.26, 0.3, 0.02, 0.16], XMAS_WINK = [-0.2, -0.08, 0, -0.12, 0.2, 0.04, 0.22, 0.22, 0, 0.1];
const XMAS_JAWS = [-0.52, 0.04, 0.56, 0.06, 0.6, -0.14, 0.42, -0.46, 0.05, -0.62, -0.34, -0.54, -0.5, -0.24];
const XMAS_HANDS = [[0.9, 0.12, 0.36, 1], [-0.94, 0.2, 0.24, -1], [0.74, -0.64, 0.4, 1]];

model('cd51abaf', '404Artisans', '#094 × Christmas', 'body eye pupil tooth tongue mouth hat fur', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, a = x + 0.2;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.2, 0.26, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.7;
  // Ears.
  if (x > 0) melt(limb(x, y, z, 0.6, 0.48, 1.1, 1.03, 0.46, 1.54, 0.28, 0.06), 0.12, 0);
  else melt(limb(-x, y, z, 0.6, 0.5, 1.0, 0.88, 0.57, 1.26, 0.26, 0.08), 0.2, 0);
  melt(egg(x + 0.05, y - 0.3, z - 1.12, 0.62, 0.42, 0.3), 0.2, 0);
  if (n > -0.4) {
    melt(egg(a, v + 0.02, n - 0.12, 0.76, 0.8, 0.42), 0.2, 0);
    if (n > 0 && dist() > 0.5) swell(0.36);
    else if (n > 0) {
      // Folds sweeping back from the brow.
      if (v > 0 && dist() < 0.2) {
        melt(tube(x, v, n, XMAS_FOLD), 0.08, 0);
        melt(tube(x, v, n, [-0.24, 0.2, 0.56, 0.06, -0.2, 0.5, 0.48, 0.07, -0.3, 0.7, 0.36, 0.05]), 0.08, 0);
        melt(tube(x, v, n, [-0.08, 0.4, 0.5, 0.04, 0.16, 0.74, 0.36, 0.06, 0.34, 0.92, 0.2, 0.04]), 0.08, 0);
        melt(tube(x, v, n, [0.1, 0.42, 0.5, 0.04, 0.4, 0.66, 0.36, 0.06, 0.7, 0.8, 0.18, 0.04]), 0.08, 0);
      }
      // Eyes: slanted triangles with a slit.
      const e = abs(v - 0.16) > 0.5 || dist() > 0.2 ? 1 : x > -0.22 ? -0.03 + poly(x - 0.1, v - 0.12, XMAS_EYE) : -0.02 + poly(-x - 0.56, v - 0.08, XMAS_WINK);
      if (e < 0.15) {
        sink(e, 0.05, 1);
        if (material() === 1) paint(min(disc((x - 0.13) * 0.94 - (v - 0.14) * 0.34, (v - 0.14) * 0.94 + (x - 0.13) * 0.34, 0.05, 0.15), disc((x + 0.58) * 0.94 + (v - 0.08) * 0.34, (v - 0.08) * 0.94 - (x + 0.58) * 0.34, 0.042, 0.12)), 2);
      }
      // The mouth, higher on the right.
      const w = v + 0.2 - 0.16 * a - 0.22 * a * a;
      if (w < 0.2 && dist() < 0.4) carve(max(poly(a, w, XMAS_JAWS), 0.22 - n), 0.05, 5);
      if (v < 0.3 && x > -0.1 && dist() < 0.3) melt(tube(x, v, n, XMAS_CHEEK), 0.06, 0);
      if (hypot(a, w) < 0.9 && dist() < 0.7) {
        const t = every(a - 0.02, 7, 0.16);
        add(egg(t, w + 0.04, n - 0.56 + 0.24 * a * a, 0.09, 0.115 + 0.06 * smooth(0.3, 0.5, a) + 0.02 * smooth(0.3, 0.48, -a), 0.1), 3);
        add(egg(every(a - 0.3, 4, 0.12), w + 0.42 - 0.55 * (a - 0.05) ** 2, n - 0.44, 0.07, 0.1, 0.09), 3);
        add(tube(a, w, n, [0.08, -0.28, 0.24, 0.18, 0.0, -0.32, 0.5, 0.21, -0.14, -0.5, 0.6, 0.2, -0.22, -0.7, 0.52, 0.14]), 4);
        if (material() === 4) carve(line(a, w, 0.0, -0.28, -0.22, -0.72, 0.022) + (n < 0.5 ? 1 : 0), 0.03, 4);
      }
    }
    // The hat: a fur roll, the red crown, and a bobble hanging forwards.
    if (hypot(x + 0.4, v - 0.92, n - 0.46) - 0.58 < dist()) {
      add(egg(x + 0.42, v - 1.0, n - 0.42, 0.35, 0.28, 0.32), 6);
      melt(egg(x + 0.24, v - 1.04, n - 0.54, 0.2, 0.17, 0.2), 0.08, 6);
      const f = hypot(hypot(x + 0.42, n - 0.4) - 0.31, (v - 0.72 - 0.1 * (x + 0.42)) * 0.95) - 0.1;
      add(f < 0.06 ? f - 0.04 * (noise(x * 14, v * 14, n * 14, 5) - 0.5) : f, 7);
      add(ball(x + 0.24, v - 1.07, n - 0.74, 0.135), 7);
    }
    // Hands: one up on either side, and a fat foot in the right corner.
    for (const [p, q, k, f] of XMAS_HANDS) {
      const i = x - p, j = v - q;
      if (hypot(i, j, n - k) > min(0.65, dist() + 0.5)) continue;
      const big = q < 0 ? 1.8 : f > 0 ? 1.3 : 1;
      melt(egg(i, j, n - k, 0.13 * big, 0.14 * big, 0.14 * big), 0.06, 0);
      for (let h = 0; h < 3; h++) { const w = f > 0 ? 0.35 + h * 0.75 : PI - 0.35 - h * 0.75; melt(limb(i, j, n - k, 0.08 * big * cos(w), 0.08 * big * sin(w), 0.05, 0.2 * big * cos(w), 0.2 * big * sin(w), 0.1, 0.062 * big, 0.05 * big), 0.02, 0); }
    }
  }
  return dist();
}, { step: 0.7, defaults: { pupil: '#17151a', mouth: '#241a26', tooth: '#f4f1ea', tongue: '#ec94a8', hat: '#d42028', fur: '#f4f0ee' } });

// --- 404Artisans: EZIO ---------------------------------------------------------------------------------------
// The guardian dog under a deep hood that comes to a point: slit eyes at its rim, a short snout below the peak,
// and a mane of fat locks hanging all around.

const EZIO_HOOD = [0, 0.98, 0.3, 0.84, 0.5, 0.66, 0.76, 0.52, 0.9, 0.3, 0.86, 0.02, 0.74, -0.2, 0.5, -0.3, 0.26, -0.2, 0, -0.14];

model('cc1426b2', '404Artisans', 'EZIO', 'body hood eye snout ear cup lock braid strand apron', { ear: 'hood', cup: 'lock', snout: 'lock', eye: 'lock', strand: 'lock', apron: 'braid', braid: 'hood' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.02, 0.2, 0.16), 0);
  if (dist() > 0.95) return dist() - 0.75;
  // Ears: thick folded flaps across the back corners, with the cup showing below.
  add(smax(poly(ax, v, [0.36, 0.68, 0.42, 0.84, 0.66, 0.9, 0.92, 0.96, 0.98, 0.82, 0.88, 0.72, 0.62, 0.66]) - 0.1, abs(n - 0.12) - 0.22, 0.16), 4);
  add(egg(ax - 0.92, v - 0.5, n - 0.12, 0.16, 0.22, 0.2), 5);
  if (n > -0.3) {
    // Mane: thin strands at the edge, a big braid, a lock beside the chin and a ribbed tuft in the middle.
    if (v < 0.4) {
      add(egg(ax - 0.93, v - 0.1, n - 0.14, 0.14, 0.24, 0.18), 7);
      add(limb(ax, v, n, 0.92, -0.08, 0.16, 0.97, -0.8, 0.2, 0.08, 0.12), 8);
      add(tube(ax, v, n, [0.6, -0.16, 0.3, 0.12, 0.7, -0.42, 0.36, 0.17, 0.7, -0.88, 0.3, 0.2]), 7);
      if (material() === 7 && dist() < 0.05) carve(min(abs(v + 0.42 + 0.3 * ax), abs(v + 0.74 + 0.3 * ax)) - 0.012, 0.03, 7);
      add(limb(ax, v, n, 0.34, -0.42, 0.42, 0.35, -0.82, 0.34, 0.13, 0.18), 6);
      if (material() === 6 && dist() < 0.05) carve(min(max(abs(ax - 0.35) - 0.008, v + 0.66), abs(v + 0.68) - 0.01), 0.03, 6);
      add(smax(poly(ax, v, [0, -0.46, 0.17, -0.5, 0.18, -0.94, 0, -1.06]), abs(n - 0.32) - 0.14, 0.05) + 0.02 * abs(cos(x * 26)), 9);
    }
    if (n > 0) {
      // Snout: broad, with a nose on top and the lip drawn down to a point.
      add(smax(poly(ax, v, [0, -0.02, 0.42, -0.2, 0.44, -0.32, 0.2, -0.48, 0, -0.6]) - 0.02, (n - 0.8 + 0.9 * ax * ax + 0.5 * max(0, -v - 0.4)) * 0.8, 0.12), 3);
      if (material() === 3 && v < -0.1) {
        melt(egg(x, v + 0.28, n - 0.82, 0.18, 0.1, 0.09), 0.04, 3);
        carve(limb(ax, v, n, 0.03, -0.35, 0.9, 0.11, -0.3, 0.88, 0.02), 0.03, 3);
        carve(line(ax, v, 0, -0.44, 0.3, -0.36, 0.012) + max(0, 0.4 - n), 0.02, 3);
      }
      // The hood, one swelling dome with folds drawn over the eyes.
      const h = poly(ax, v, EZIO_HOOD) - 0.03;
      add(smax(h * 0.95, egg(x, v - 0.22, n - 0.04, 1.02, 0.92, 0.82), 0.12), 1);
      if (h < 0.1) {
        melt(tube(ax, v, n, [0.0, -0.06, 0.78, 0.08, 0.3, -0.08, 0.72, 0.09, 0.56, 0.12, 0.56, 0.08, 0.8, 0.3, 0.38, 0.06]), 0.08, 1);
        melt(tube(ax, v, n, [0.12, 0.88, 0.36, 0.05, 0.42, 0.6, 0.52, 0.07, 0.5, 0.3, 0.6, 0.05]), 0.1, 1);
        const p = (ax - 0.62) * 0.7 - (v + 0.06) * 0.714, q = (v + 0.06) * 0.7 + (ax - 0.62) * 0.714;
        carve(egg(p, q, n - 0.62, 0.13, 0.26, 0.2), 0.03, 1);
        add(egg(p, q, n - 0.4, 0.12, 0.235, 0.14), 2);
      }
    }
  }
  return dist();
}, { step: 0.55 });

// --- Jusherhoe: Tootsie --------------------------------------------------------------------------------------
// A shaggy block that is all mouth: a great peaked upper lip, a lower one like a bowl, a stepped tongue with toes
// curled up around it, and two skulls for eyes.

const TOOTSIE_MOUTH = [0, 0.62, 0.42, 0.36, 0.72, -0.1, 0.84, -0.46, 0.5, -0.72, 0, -0.84];
const TOOTSIE_TOES = [[-0.28, -0.72, -0.22, -0.34, 0.135], [0.09, -0.76, 0.1, -0.38, 0.13], [0.42, -0.68, 0.36, -0.34, 0.12], [-0.6, -0.26, -0.4, -0.1, 0.11], [0.62, -0.28, 0.5, -0.1, 0.105]];

model('c099dd53', 'Jusherhoe', 'Tootsie', 'body lip eye hole tongue toe nail mouth', { lip: 'body', tongue: 'lip', toe: 'body', nail: 'toe', mouth: 'body', eye: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.1, 1.32, 0.28, 0.1), 0);
  if (dist() > 0.7) return dist() - 0.5;
  // Fur on the face, combed away from the mouth. The sides are plain.
  if (dist() < 0.08 && n > 0.05) { const a = atan2(v + 0.05, x) * 9, r = hypot(x, v); swell(0.06 * (noise(a, r * 2.6, 1, 3) - 0.5) + 0.03 * (noise(a * 2.4, r * 5, 2, 8) - 0.5)); }
  if (n > -0.1) {
    // A nose at the very top, a nostril either side of the lip.
    melt(egg(x, v - 0.88, n - 0.32, 0.46, 0.2, 0.26), 0.1, 0);
    carve(egg(ax - 0.36, v - 0.92, n - 0.5, 0.09, 0.085, 0.14), 0.04, 7);
    const m = poly(ax, v, TOOTSIE_MOUTH);
    melt(hypot(m - 0.06, n - 0.3) - 0.1, 0.08, 0);
    carve(max(m, -0.02 - n), 0.05, 7);
    // Eyes: little skulls in a ring of fur.
    if (v > 0) {
      melt(hypot(hypot(ax - 0.77, v - 0.5) - 0.2, n - 0.28) - 0.07, 0.05, 0);
      add(egg(ax - 0.77, v - 0.5, n - 0.32, 0.18, 0.19, 0.13), 2);
      if (material() === 2) paint(min(disc(abs(ax - 0.77) - 0.07, v - 0.54, 0.05, 0.055), disc(ax - 0.77, v - 0.45, 0.025, 0.03), max(abs(v - 0.385) - 0.016, abs(ax - 0.77) - 0.08)), 3);
    }
    if (m < 0.12) {
      // Tongue in three steps.
      const w = v + 0.02 * cos(x * 8);
      add(box(x - 0.05, w - 0.26, n - 0.12, 0.25, 0.13, 0.16, 0.08), 4);
      add(box(x - 0.05, w - 0.12, n - 0.22, 0.31, 0.13, 0.16, 0.09), 4);
      add(box(x - 0.05, w + 0.05, n - 0.32, 0.34, 0.17, 0.16, 0.1), 4);
      for (const [a, b, c, d, r] of TOOTSIE_TOES) {
        const t = limb(x, v, n, a, b, 0.2, c, d, 0.44, r * 0.95, r);
        if (t > 0.15) { add(t, 5); continue; }
        add(t, 5);
        const p = c + (a - c) * 0.2, q = d + (b - d) * 0.2;
        add(egg(x - p, v - q, n - 0.4 - r * 0.8, r * 0.66, r * 0.7, r * 0.45), 6);
      }
    }
    // The lips stand well clear of the block.
    add(tube(ax, v, n, [0, 0.82, 0.48, 0.2, 0.2, 0.76, 0.48, 0.2, 0.42, 0.46, 0.46, 0.13, 0.62, 0.14, 0.4, 0.095, 0.78, -0.08, 0.3, 0.065]), 1);
    if (material() === 1 && v > 0.3) carve(egg(x, v - 0.56, n - 0.62, 0.08, 0.1, 0.2), 0.08, 1);
    add(tube(ax, v, n, [0, -0.9, 0.42, 0.13, 0.36, -0.82, 0.4, 0.125, 0.66, -0.64, 0.34, 0.1, 0.92, -0.42, 0.24, 0.06]), 1);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { hole: '#2a2426' } });

// --- Key Capital: Blanks -------------------------------------------------------------------------------------
// A crisp sculpted key with a scooped top; every one of them has a different picture cast into it.

model('c1ac8400', 'Key Capital', 'Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(kapsuleKey(x, y, z, 0.69, 0.75, 1.08, 0.05, 0.13), 0);
  paint(max(rect(x, y - 0.05, 0.67, 0.72, 0.12), 0.98 - z), 1);
  return dist();
}, { step: 0.85 });

// --- Keyzen: Horo --------------------------------------------------------------------------------------------
// A bear cub zipped up to the chin: round ears with a thorn in front of each, half-shut eyes and tiny round glasses.

const horoHeart = (p, q, r) => min(hypot(abs(p) - 0.45 * r, q - 0.2 * r) - 0.52 * r, poly(abs(p), q, [0, 0.4 * r, 0.9 * r, -0.05 * r, 0, -0.95 * r]));

model('c7be650a', 'Keyzen', 'Horo', 'body ear cup thorn eye glass bridge hoodie zip pull heart', { ear: 'body', thorn: 'cup', bridge: 'glass', zip: 'heart', pull: 'zip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The hoodie bags out over the bottom of the key.
  add(cap(x, y, z, 0.94, 0.16, 0, 0.7), 7);
  if (dist() > 1.3) return dist() - 1.1;
  melt(smax(box(x, v + 0.58, n - 0.06, 0.98, 0.42, 0.44, 0.2), -z, 0.05), 0.08, 7);
  add(smax(box(x, v - 0.32, n + 0.02, 0.92, 0.68, 0.56, 0.42), -z, 0.05), 0);
  melt(ball(ax - 0.87, v - 0.4, n - 0.2, 0.13), 0.06, 0);
  melt(ball(ax - 0.89, v - 0.12, n - 0.22, 0.14), 0.06, 0);
  // Ears.
  if (v > 0.3) add(smax(egg(ax - 0.62, v - 0.95, n - 0.04, 0.35, 0.35, 0.22), n - 0.16, 0.06), 1);
  if (n > 0) {
    if (v > 0.5) {
      carve(max(hypot(ax - 0.62, v - 0.95) - 0.25, 0.08 - n), 0.04, 1);
      add(smax(egg(ax - 0.62, v - 0.95, n - 0.02, 0.27, 0.27, 0.14), n - 0.12, 0.05), 2);
      add(limb(ax, v, n, 0.38, 0.68, 0.46, 0.31, 0.87, 0.58, 0.1, 0.03), 3);
    }
    // Eyes: half discs, cut straight across the top.
    const q = v - 0.31 - 0.08 * (ax - 0.46), e = smax(disc(ax - 0.49, q + 0.02, 0.2, 0.23), q, 0.02);
    if (e < 0.3 && n > 0.3) raise(e, 0.06, 4);
    add(smax(hypot(ax - 0.17, v - 0.18) - 0.135, abs(n - 0.6) - 0.06, 0.03), 5);
    add(limb(ax, v, n, 0, 0.27, 0.62, 0.09, 0.2, 0.62, 0.032), 6);
    // Collar, zip, a heart and a patch.
    if (v < 0.1) {
      melt(tube(ax, v, n, [0, -0.29, 0.53, 0.085, 0.5, -0.27, 0.47, 0.09, 0.88, -0.2, 0.24, 0.1]), 0.03, 7);
      if (dist() < 0.12 && v < -0.2 && n > 0.2) {
        raise(line(x, v, 0, -0.46, 0, -0.98, 0.036), 0.02, 8);
        raise(rect(x, v + 0.42, 0.065, 0.13, 0.03), 0.07, 9);
        raise(horoHeart(x - 0.42, v + 0.66, 0.19), 0.035, 10);
        raise(line(x, v, -0.72, -0.6, -0.5, -0.64, 0.045), 0.03, 10);
        carve(limb(ax, v, n, 0.12, -0.42, 0.56, 0.2, -0.7, 0.54, 0.02), 0.05, 7);
      }
    }
  }
  return dist();
}, { step: 0.65 });

// --- Macher Studio: Petals -----------------------------------------------------------------------------------
// A slide of a key, high in front and low behind, with a succulent growing on the slope and a small round-bellied
// face on the front.

const PETALS_C = cos(0.88), PETALS_S = sin(0.88);

model('eb486d84', 'Macher Studio', 'Petals', 'body belly eye nose cheek horn petal inner', { horn: 'body', inner: 'petal' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * PETALS_C + Z * PETALS_S, n = Z * PETALS_C - y * PETALS_S;
  begin();
  const side = (ax - 1 + 0.29 * z) * 0.96, back = (y - 1 + 0.12 * z) * 0.99;
  const roof = (z - lerp(1.44, 0.68, smooth(0.04, 0.7, y))) * 0.56;
  add(smax(smax(smax(side, back, 0.24), roof, 0.18), max(n - 0.42, -z), 0.1), 0);
  if (dist() > 0.95) return dist() - 0.7;
  if (n > 0.2) {
    // Belly, inlaid flush; eyes as beads.
    raise(max(disc(x, v + 1.03, 0.74, 0.88), -1.02 - v), 0.018, 1);
    add(ball(ax - 0.25, v - 0.13, n - 0.43, 0.125), 2);
    add(egg(x, v - 0.02, n - 0.42, 0.055, 0.05, 0.04), 3);
    add(egg(ax - 0.47, v + 0.01, n - 0.41, 0.11, 0.11, 0.035), 4);
  }
  if (z > 1.1) add(limb(ax, y, z, 0.18, 0.14, 1.34, 0.19, 0.18, 1.68, 0.085), 5);
  if (y > -0.1 && z > 0.6) {
    // The succulent faces up the back of the slope: six leaves, four more inside them, a closed heart.
    const h = (y - 0.52) * 0.6 + (z - 1.0) * 0.8, q = (y - 0.52) * 0.8 - (z - 1.0) * 0.6, r = hypot(x, q);
    if (r < 0.95 && h < 0.8) {
      const a = atan2(q, x), f = (k, o) => { const w = 2 * PI / k; return a + o - w * round((a + o) / w); };
      let t = f(6, 0.52), p = r * cos(t), s = r * sin(t);
      add(smax(egg(p - 0.34, s, h - 0.1 - 0.45 * p * p, 0.4, 0.33, 0.12), p + 0.9 * abs(s) - 0.72, 0.04), 6);
      t = f(4, 0.2); p = r * cos(t); s = r * sin(t);
      add(smax(egg(p - 0.2, s, h - 0.24 - 0.6 * p * p, 0.32, 0.3, 0.13), p + 0.9 * abs(s) - 0.5, 0.04), 6);
      add(egg(x, q, h - 0.34, 0.15, 0.15, 0.2), 7);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17161a', nose: '#2c2628' } });

// --- Mastonon.kaps: End Sim ----------------------------------------------------------------------------------
// A head split down the middle, one half flesh and one half machine, its crown broken open: a row of teeth along
// the front, torn walls behind, and a bandaged bundle sitting in what is left.

const ENDSIM_C = cos(1.12), ENDSIM_S = sin(1.12);
const ENDSIM_HALF = [-1.4, -1.4, -0.07, -1.4, -0.07, -0.72, -0.12, -0.4, -0.24, -0.1, -0.46, 0.14, -0.7, 0.24, -1.4, 0.24];
const ENDSIM_FOLDS = [[-0.1, -0.1, 0.24, -0.27, -0.33, -0.06, 0.16, 0.2], [0.07, -0.14, 0.24, 0.05, -0.44, -0.08, 0.12, 0.16], [0.16, -0.08, 0.24, 0.35, -0.28, -0.06, 0.14, 0.2], [-0.16, 0.06, 0.24, -0.4, 0.04, -0.02, 0.15, 0.2], [0.18, 0.12, 0.22, 0.4, 0.12, -0.02, 0.15, 0.2]];

model('6ec63692', 'Mastonon.kaps', 'End Sim', 'body half eye ring iris bar plate wall tooth goo wrap', { half: 'body', ring: 'body', bar: 'body', plate: 'body', wall: 'body', tooth: 'body', goo: 'body', wrap: 'body', eye: 'half', iris: 'ring' }, (x, y, z) => {
  const Z = z - 0.6, v = y * ENDSIM_C + Z * ENDSIM_S, n = Z * ENDSIM_C - y * ENDSIM_S;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.06, 0, 1.12), n - 0.6, 0.06), 0);
  if (dist() > 1.2) return dist() - 1.0;
  // The two halves, with a groove between them.
  if (n > -0.6 && dist() < 0.15 && z < 1.05) {
    const g = poly(x, v, ENDSIM_HALF);
    paint(g, 1);
    if (g < 0) swell(0.03 * smooth(0, 0.3, -g));
    carve(max(abs(g) - 0.014, 0.1 - n), 0.05, 0);
  }
  if (n > 0.3) {
    // Left: an almond eye under a stepped plate. Right: a lens in a thick ring with three bars running off it.
    const l = max(hypot(x + 0.54, v + 0.72) - 0.34, hypot(x + 0.54, v + 0.32) - 0.34);
    carve(max(l - 0.06, 0.5 - n), 0.04, 1);
    add(smax(l, egg(x + 0.54, v + 0.52, n - 0.42, 0.34, 0.24, 0.22), 0.03), 2);
    raise(min(rect(x + 0.72, v + 0.03, 0.17, 0.075, 0.02), rect(x + 0.6, v + 0.13, 0.07, 0.1, 0.02), line(x, v, -0.58, -0.2, -0.46, -0.24, 0.02), line(x, v, -0.46, -0.24, -0.46, -0.36, 0.02)), 0.05, 6);
    const r = hypot(x - 0.4, v + 0.46);
    carve(max(r - 0.24, 0.48 - n), 0.03, 0);
    add(hypot(r - 0.23, n - 0.6) - 0.055, 3);
    add(hypot(r - 0.105, n - 0.56) - 0.035, 3);
    add(egg(x - 0.4, v + 0.46, n - 0.54, 0.085, 0.085, 0.08), 4);
    if (x > 0.6) for (let i = -1; i < 2; i++) raise(line(x, v, 0.7, -0.44 + 0.15 * i, 1.1, -0.44 + 0.16 * i, 0.034), 0.025, 5, 0.01);
    if (v > -0.1) for (let i = -1; i < 2; i++) carve(limb(x, v, n, -0.02 + 0.09 * i, 0.12, 0.6, -0.02 + 0.045 * i, -0.02, 0.6, 0.026), 0.03, 0);
  }
  // A second ring on the right side.
  if (x > 0.5) { const r = hypot(y - 0.14, z - 0.52); carve(max(r - 0.22, 0.78 - x), 0.03, 0); add(hypot(r - 0.23, x - 0.89) - 0.065, 3); add(hypot(r - 0.09, x - 0.84) - 0.04, 3); }
  if (z > 0.7) {
    const b = y - 0.12, k = square(x, b);
    carve(max(k - 0.64, 0.92 - z), 0.04, 9);
    paint(max(k - 0.66, 0.9 - z), 9);
    if (material() === 9 && dist() < 0.06) swell(0.05 * (noise(x * 8, y * 8, 1, 4) - 0.5));
    // Torn walls, highest at the back corners.
    {
      const a = atan2(b, x), t = 1.18 + 0.42 * smooth(-0.35, 0.35, b) * (0.55 + 0.45 * abs(cos(a))) + 0.3 * (noise(a * 4.2, 1, 2, 9) - 0.5);
      add(smax(abs(k - 0.7 - 0.12 * (z - 1.1)) - 0.075 + 0.05 * (noise(x * 7, y * 7, z * 6, 6) - 0.5), (z - t) * 0.6, 0.05) * 0.8, 7);
    }
    // Teeth along the front rim, turning the corners.
    if (y < -0.1) for (let i = 0; i < 8; i++) { const u = (i - 3.5) / 3.5, c = 0.66 * u, d = -0.62 + 0.24 * u * u * u * u; if (abs(x - c) < 0.3) add(box(x - c, y - d, z - 1.17 + 0.03 * (i & 1), 0.083, 0.1, 0.13, 0.05), 8); }
    // The bundle, with the loose end rolled up on top.
    const p = x + 0.04, q = y + 0.01, h = z - 1.31, d = hypot(p, q, h);
    if (d - 0.8 < dist()) {
      // Fat folds spilling out from under the knot, and a band slanting across them.
      add(egg(p, q, h - 0.02, 0.4, 0.4, 0.34), 10);
      for (const [a, b, c, e, f, g, i, j] of ENDSIM_FOLDS) add(limb(p, q, h, a, b, c, e, f, g, i, j), 10);
      const t = p * 0.55 - q * 0.2 + h * 0.81, u = sqrt(max(0, d * d - t * t));
      add(hypot(max(0, abs(t + 0.02) - 0.05), u - 0.44) - 0.06, 10);
      // The rolled end on top, tipped to the right.
      const a = p - 0.08, b = q + 0.04, k = h - 0.53, w = k * 0.88 + a * 0.36 - b * 0.3, l = sqrt(max(0, a * a + b * b + k * k - w * w));
      add(smax(l - 0.26, abs(w) - 0.2, 0.05), 10);
      if (dist() < 0.1) carve(hypot(l - 0.14, w - 0.2) - 0.035, 0.02, 10);
    }
  }
  return dist();
}, { step: 0.65, defaults: { iris: '#d8385c' } });

// --- Miniworld: Neo-Valkyrie ---------------------------------------------------------------------------------
// A cyborg looking up from behind a wide glass visor: swept hair with a bun and a braid, a headset, full lips, a heavy
// collar with a clip at the chin and a bright jacket off her shoulders.

const VALKYRIE_VISOR = [-0.82, 0.38, -0.76, 0.32, -0.1, 0.33, -0.02, 0.42, 0.24, 0.42, 0.32, 0.33, 0.72, 0.37, 0.78, 0.44, 0.78, 0.74, 0.7, 0.8, -0.72, 0.8, -0.82, 0.72];
const VALKYRIE_LOCK = [-0.46, 0.8, 0.44, 0.2, -0.64, 0.4, 0.48, 0.2, -0.6, 0.08, 0.56, 0.14, -0.46, -0.16, 0.6, 0.05];
const VALKYRIE_COLLAR = [-0.8, -0.02, 0.32, 0.12, -0.6, -0.34, 0.46, 0.11, -0.3, -0.5, 0.56, 0.1, 0.1, -0.55, 0.6, 0.1, 0.44, -0.44, 0.52, 0.11, 0.68, -0.14, 0.36, 0.12];

const valkyrie = (empress) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x * 1.05, y * 1.05, z, 0.96, 0.3, 0.92, 0.12, 0.16) * 0.95, 0);
  if (dist() > 1.0) return dist() - 0.8;
  // Jacket: two padded shoulders, open over the chest.
  melt(egg(ax - 0.64, v + 0.68, n - 0.1, 0.41, 0.4, 0.36), 0.14, 0);
  if (material() === 0 && dist() < 0.05 && v < 0) swell(0.02 * sin((ax * 0.6 - v) * 24));
  if (n > -0.5) {
    if (v < 0) {
      add(egg(x, v + 0.74, n - 0.2, 0.36, 0.36, 0.22), 11);
      if (material() === 11) carve(max(abs(x) - 0.012, abs(v + 0.8) - 0.2), 0.03, 11);
      add(tube(ax, v, n, [0.62, -0.78, 0.42, 0.06, 0.52, -0.88, 0.42, 0.075, 0.4, -0.82, 0.42, 0.05]), 9);
    }
    // Head and jaw.
    add(egg(x, v - 0.3, n - 0.18, 0.62, 0.74, 0.54), 2);
    melt(egg(x, v + 0.1, n - 0.4, 0.38, 0.3, 0.27), 0.14, 2);
    if (n > 0.3 && v < 0.55) {
      melt(limb(x, v, n, 0, 0.44, 0.68, 0, 0.25, 0.8, 0.07, 0.095), 0.08, 2);
      melt(egg(ax - 0.08, v - 0.22, n - 0.74, 0.06, 0.05, 0.05), 0.03, 2);
      // Lips.
      if (dist() < 0.2) {
        melt(egg(ax - 0.085, v - 0.03, n - 0.68, 0.15, 0.075, 0.11), 0.02, 3);
        melt(egg(x, v + 0.09, n - 0.67, 0.165, 0.09, 0.11), 0.02, 3);
        if (material() === 3) carve(line(ax, v, 0, -0.022, 0.22, -0.01, 0.014), 0.02, 3);
        if (material() === 2 && dist() < 0.04) carve(tube(ax, v, n, [0.38, 0.3, 0.58, 0.014, 0.36, -0.02, 0.6, 0.014, 0.26, -0.24, 0.6, 0.014]), 0.03, 2);
      }
      if (!empress) add(box(x - 0.38, v - 0.2, n - 0.62, 0.085, 0.08, 0.07, 0.025), 10);
    }
    // Hair: two puffs over the brow and a long lock down the left cheek.
    if (v > -0.45 && hypot(x, v - 0.4, n) - 1.15 < dist()) {
      let h = max(egg(x, v - 0.56, n - 0.02, 0.8, 0.62, 0.56), -max(disc(x - 0.06, v - 0.28, 0.52, 0.5), 0.2 - n));
      h = smin(h, egg(x + 0.32, v - 0.94, n - 0.3, 0.44, 0.28, 0.34), 0.06);
      h = smin(h, egg(x - 0.4, v - 0.98, n - 0.28, 0.35, 0.26, 0.32), 0.02);
      if (n > 0) h = smin(h, x < 0 ? tube(x, v, n, VALKYRIE_LOCK) : limb(x, v, n, 0.52, 0.8, 0.4, 0.7, 0.42, 0.38, 0.18, 0.15), 0.06);
      // Strands run from the parting out over the crown and down the sides.
      if (h < 0.05) h += 0.034 * sin(atan2(x - 0.04, v + 0.35) * 32 + 3 * n);
      add(h, 1);
    }
    // The bun.
    const b = hypot(x + 0.93, v - 0.74, n - 0.12) - 0.2;
    if (b < dist() + 0.05) {
      add(b < 0.05 ? b - 0.02 * sin(atan2(v - 0.74, x + 0.93) * 9) : b, 1);
      add(limb(x, v, n, -0.74, 0.62, 0.14, -0.78, 0.86, 0.12, 0.1), 5);
    }
    // The braid.
    if (hypot(x - 0.84, max(0, abs(v + 0.1) - 0.5), n - 0.28) - 0.28 < dist()) {
      const i = clamp(round((0.4 - v) / 0.2), 0, 3);
      for (const k of [i, i ? i - 1 : 1]) add(egg((x - 0.84) * 0.9 + (k & 1 ? 1 : -1) * (v - 0.4 + 0.2 * k) * 0.35 + (k & 1 ? 0.03 : -0.03), v - 0.4 + 0.2 * k, n - 0.28, 0.165, 0.13, 0.15), 1);
      add(limb(x, v, n, 0.74, -0.42, 0.3, 0.94, -0.4, 0.26, 0.105), 5);
      add(limb(x, v, n, 0.84, -0.5, 0.28, 0.86, -0.66, 0.28, 0.12, 0.07), 1);
    }
    // Headset and collar.
    if (v < 0.5 && box(x + 0.1, v + 0.14, n - 0.45, 0.94, 0.5, 0.28) < dist()) {
      add(tube(x, v, n, VALKYRIE_COLLAR), 6);
      add(box(x - 0.1, v + 0.5, n - 0.68, 0.12, 0.085, 0.07, 0.03), 8);
      const r = hypot(x + 0.8, v - 0.04);
      add(smax(r - 0.25, abs(n - 0.42) - 0.12, 0.05), 6);
      add(smax(r - 0.165, abs(n - 0.5) - 0.1, 0.04), 7);
      if (material() === 7) carve(max(abs(v - 0.04 + 0.5 * (x + 0.8)) - 0.025, 0.55 - n), 0.02, 6);
    }
    // The visor.
    if (empress) {
      if (n > 0.2 && dist() < 0.06 && material() === 2) {
        // Eyes with heavy lids, brows running up to the temples, a flush under them.
        const p = ax - 0.27, q = v - 0.47 - 0.16 * p;
        paint(disc(p - 0.06, q + 0.17, 0.16, 0.05), 14);
        paint(disc(p, q, 0.165, 0.085), 13); paint(disc(p - 0.01, q, 0.075, 0.085), 12);
        paint(line(p, q, -0.17, 0.05, 0.2, 0.09, 0.026), 12);
        paint(poly(ax, v, [0.12, 0.6, 0.3, 0.72, 0.5, 0.74, 0.32, 0.65]) - 0.014, 12);
        paint(max(disc(x - 0.3, v - 0.5, 0.03), 0.3 - n), 13); paint(max(disc(x + 0.24, v - 0.5, 0.03), 0.3 - n), 13);
      }
    } else if (n > 0.3 && box(x, v - 0.55, n - 0.72, 0.84, 0.26, 0.1) < dist()) add(smax(poly(x, v, VALKYRIE_VISOR), abs(n - 0.74 + 0.18 * max(0, abs(x) - 0.4)) - 0.07, 0.03), 4);
  }
  return max(dist(), -z);
};

model('25eaf06f', 'Miniworld', 'Neo-Valkyrie', 'body hair skin lip visor tie set dial clip patch tab chest eye white blush', { tie: 'hair', dial: 'set', clip: 'tie', patch: 'clip', tab: 'skin', chest: 'skin' }, valkyrie(false), { step: 0.7, defaults: { set: '#1d1c20' }, shapes: {
  empress: { map: valkyrie(true), of: (name) => name === 'The Last Empress' },
} });

// --- Namong: Baekho ------------------------------------------------------------------------------------------
// The white tiger of the west, as square as its key: feathered brows curling round narrow eyes, a stub of a horn,
// whisker pads scored with lines and a snarl full of teeth.

const BAEKHO_DOTS = [[0.64, 0.42, 0.05], [0.78, 0.44, 0.045], [0.72, 0.29, 0.055], [0.86, 0.31, 0.04]];

model('7e309ff8', 'Namong', 'Baekho', 'body cup eye horn nose mouth tooth dot stripe', { cup: 'nose', eye: 'nose', horn: 'body', dot: 'body', stripe: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.14, 1.34, 0.28, 0.16), v - 0.86, 0.12), 0);
  if (dist() > 0.6) return dist() - 0.45;
  // Ears at the corners.
  if (v > 0.3) {
    const u = ax - 0.78 - 0.22 * (v - 0.8), e = smax((abs(u) - 0.25 * (1 - (v - 0.74) / 0.44)) * 0.85, 0.64 - v, 0.06);
    add(smax(e, abs(n - 0.2) - 0.13, 0.08), 0);
    if (n > 0.2) carve(max(e + 0.08, 0.22 - n), 0.03, 1);
  }
  // Fur in short rows down the cheeks.
  if (dist() < 0.07 && v < 0.2 && v > -0.75 && ax > 0.62) swell(0.05 * abs(sin((v + 0.9 * (ax - 0.4) - n * 0.6) * 15 + 0.6 * sin(ax * 14))) - 0.02);
  if (n > -0.2) {
    melt(tube(ax, v, n, [0.92, 0.12, 0.1, 0.1, 0.86, -0.2, 0.24, 0.13, 0.76, -0.5, 0.28, 0.13]), 0.08, 0);
    // Forehead, a horn standing on it.
    melt(egg(x, v - 0.74, n - 0.24, 0.6, 0.32, 0.24), 0.12, 0);
    add(limb(x, v, n, 0, 0.88, 0.4, 0, 1.08, 0.66, 0.15, 0.035), 3);
  }
  if (n > 0) {
    // Brows: curls fanned around each eye.
    const p = ax - 0.45, q = v - 0.6, r = hypot(p, q);
    melt(egg(p, q - 0.12, n - 0.36, 0.32, 0.26, 0.2), 0.08, 0);
    if (r < 0.5 && r > 0.1 && q > -0.05 && dist() < 0.06) swell(0.045 * sin(atan2(q, p) * 9 + r * 8) * smooth(0.14, 0.22, r) * smooth(0.46, 0.34, r));
    const a = p * 0.96 + q * 0.28, b = q * 0.96 - p * 0.28;
    carve(egg(a, b, n - 0.62, 0.21, 0.13, 0.15), 0.04, 0);
    add(egg(a, b + 0.01, n - 0.5, 0.155, 0.095, 0.09), 2);
    // Nose on a broad bridge.
    melt(limb(x, v, n, 0, 0.74, 0.42, 0, 0.42, 0.62, 0.11, 0.15), 0.08, 0);
    // Whisker pads.
    melt(egg(ax - 0.28, v - 0.12, n - 0.5, 0.4, 0.2, 0.22), 0.06, 0);
    if (dist() < 0.05 && disc(ax - 0.38, v - 0.1, 0.34, 0.16) < 0) swell(0.024 * sin((v + 0.3 * ax * ax) * 46));
    add(smax(poly(ax, v, [0, 0.46, 0.14, 0.47, 0.235, 0.38, 0.11, 0.24, 0, 0.13]) - 0.015, (n - 0.82 + 0.35 * abs(v - 0.34) + 0.4 * ax * ax) * 0.8, 0.07), 4);
    if (material() === 4) carve(egg(ax - 0.14, v - 0.3, n - 0.8, 0.055, 0.03, 0.08), 0.02, 5);
    // The snarl.
    const m = poly(ax, v, [0, -0.01, 0.2, -0.04, 0.46, 0.02, 0.5, -0.12, 0.42, -0.4, 0.2, -0.46, 0, -0.46]);
    if (m < 0.4) {
      melt(hypot(m - 0.05, n - 0.46) - 0.07, 0.06, 0);
      carve(max(m, 0.14 - n), 0.03, 5);
      const t = every(x, 4, 0.14);
      add(limb(t, v, n, 0, 0.0, 0.5, 0, -0.09, 0.53, 0.066, 0.045), 6);
      add(limb(t, v, n, 0, -0.46, 0.44, 0, -0.36, 0.48, 0.062, 0.042), 6);
      add(limb(ax, v, n, 0.38, 0.0, 0.5, 0.37, -0.28, 0.6, 0.095, 0.03), 6);
      add(limb(ax, v, n, 0.3, -0.46, 0.46, 0.27, -0.2, 0.54, 0.075, 0.028), 6);
    }
    // Chin with a short beard.
    melt(egg(x, v + 0.59, n - 0.42, 0.34, 0.14, 0.18), 0.05, 0);
    melt(egg(x, v + 0.71, n - 0.36, 0.2, 0.1, 0.12), 0.04, 0);
    if (v < -0.64 && v > -0.82 && dist() < 0.05 && ax < 0.24) swell(0.02 * sin(x * 48));
    paint(tube(ax, v, n, [0.0, -0.96, 0.3, 0.05, 0.22, -0.86, 0.3, 0.06, 0.46, -0.88, 0.3, 0.03]), 8);
    for (const [a, b, c] of BAEKHO_DOTS) if (abs(ax - a) < 0.2) raise(hypot(ax - a, v - b) - c, 0.025, 7);
  }
  return dist();
}, { step: 0.7, defaults: { mouth: '#241a1e' } });

// --- Ritual Master: To Be Named Watcher -----------------------------------------------------------
// A smooth square pebble of a face: two arched sockets with a flat sill, a round eye resting on each.
// Everything below the eyes is left bare for the painter.

model('4b12b483', 'Ritual Master', 'To Be Named Watcher', 'body socket eye', { socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.96, 0.16, 1.12, 0.4, 0.2), hypot(x * 0.68, y * 0.68, z * 0.6) - 1.0, 0.2), 0);
  if (n > 0) {
    melt(egg(x, v + 0.4, n - 0.2, 0.74, 0.4, 0.28), 0.2, 0);
    melt(limb(x, v, n, 0, 0.6, 0.3, 0, 0, 0.33, 0.1, 0.14), 0.2, 0);
    const u = ax - 0.41, w = v - 0.3;
    carve(smax(egg(u, w, n - 0.5, 0.35, 0.4, 0.4), -w - 0.1, 0.03), 0.04, 1);
    melt(smax(abs(disc(u, w, 0.4, 0.45)) - 0.03, max(abs(n - 0.38) - 0.07, -w - 0.06), 0.03), 0.05, 0);
    add(smax(ball(u, v - 0.34, n - 0.26, 0.195), 0.2 - v, 0.02), 2);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b1a1e' } });

// --- Sublyme Keys: Kitters ------------------------------------------------------------------------
// A cat in a hood with ears, looking up through round goggles: puffed cheeks, a button on either side
// of the hood, a bib under the chin, and a folded collar all round the bottom.

model('ea5b7e40', 'Sublyme Keys', 'Kitters', 'body base fur goggle lens nose mouth button bib dot', { base: 'body', nose: 'fur', button: 'body', bib: 'body', dot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Two folds of cloth, one on the other, and the head on top of them.
  add(box(x, y, z - 0.115, 1.03, 1.03, 0.135, 0.1), 1);
  add(box(x, y, z - 0.31, 0.97, 0.97, 0.12, 0.1), 1);
  add(smax(wedge(x, y, z, 0.86, 0.3, 1.2, 0.36, 0.26), hypot(x * 0.74, y * 0.74, z * 0.5) - 1.0, 0.16), 0);
  if (z > 0.8) {
    melt(limb(ax, v, n, 0.5, 0.62, 0.0, 0.7, 1.12, 0.0, 0.36, 0.1), 0.12, 0);
    carve(limb(ax, v, n, 0.52, 0.72, 0.44, 0.67, 1.02, 0.27, 0.17, 0.05), 0.06, 0);
  }
  add(egg(ax - 0.9, v - 0.34, n + 0.12, 0.14, 0.2, 0.17), 7);
  if (n > 0) {
    // The opening of the hood with a rolled edge, and the face in it.
    carve(max(disc(x, v + 0.14, 0.84, 0.54), 0.3 - n), 0.05, 0);
    melt(hypot(disc(x, v + 0.14, 0.89, 0.6), n - 0.31) - 0.095, 0.05, 0);
    // Whisker holes on the brow.
    if (v > 0.4 && v < 0.74 && material() === 0) paint(hypot(ax - 0.42 - 0.13 * clamp(round((ax - 0.42) / 0.13), -1, 1), v - 0.53 - 0.12 * clamp(round((v - 0.53) / 0.12), 0, 1)) - 0.036, 9);
    add(egg(x, v + 0.14, n - 0.22, 0.84, 0.54, 0.28), 2);
    melt(egg(ax - 0.2, v + 0.45, n - 0.5, 0.27, 0.17, 0.17), 0.06, 2);
    melt(egg(x, v + 0.6, n - 0.46, 0.2, 0.1, 0.13), 0.04, 2);
    add(egg(x, v + 0.56, n - 0.58, 0.1, 0.065, 0.07), 6);
    add(egg(x, v + 0.31, n - 0.66, 0.155, 0.105, 0.11), 5);
    // Goggles.
    add(limb(ax, v, n, 0, 0.0, 0.54, 0.3, 0.0, 0.54, 0.1), 3);
    const r = hypot(ax - 0.46, v);
    add(smax(r - 0.36, abs(n - 0.48) - 0.15, 0.06), 3);
    add(smax(r - 0.265, abs(n - 0.48) - 0.165, 0.03), 4);
    add(smax(poly(ax, v, [0, -0.68, 0.19, -0.7, 0.0, -0.98]), abs(n - 0.34) - 0.17, 0.04), 8);
  }
  return dist();
}, { step: 0.7, defaults: { mouth: '#1b1a1e' } });

// --- TinyMakesThings: Retrochick x tinymakesthings: Keymo -----------------------------------------
// A pocket game console as a tall keycap: the screen is the top, with a laughing face on it, and the
// buttons sit on the sloping front.

model('66f8bead', 'TinyMakesThings', 'Retrochick x tinymakesthings - Keymo', 'body screen pad bar tri dot lime rose', { bar: 'body', tri: 'bar', dot: 'bar', lime: 'rose' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.685, 0.07, 0, 1.2), 0);
  if (z > 1) {
    const d = rect(x, y - 0.04, 0.575, 0.6, 0.14);
    carve(max(d, 1.13 - z), 0.04, 0);
    paint(max(d - 0.015, z - 1.17), 1);
  }
  const p = (y + 1) * 0.273 + z * 0.962, q = z * 0.273 - (y + 1) * 0.962;
  if (q > -0.2 && y < -0.4) {
    const knob = (d, h, m) => add(smax(d, abs(q) - h, 0.05), m);
    knob(rect(x + 0.36, p - 0.92, 0.29, 0.045, 0.04), 0.07, 3);
    knob(min(rect(x + 0.42, p - 0.56, 0.21, 0.07, 0.02), rect(x + 0.42, p - 0.56, 0.07, 0.21, 0.02)), 0.09, 2);
    knob(rect(abs(x + 0.39) - 0.2, p - 0.2, 0.155, 0.05, 0.045), 0.07, 3);
    knob(poly(x - 0.2, p - 0.6, [-0.14, -0.1, 0.14, -0.1, 0, 0.14]), 0.08, 4);
    knob(disc(x - 0.42, p - 0.85, 0.115, 0.1), 0.09, 5);
    knob(disc(x - 0.62, p - 0.6, 0.13, 0.12), 0.09, 6);
    knob(disc(x - 0.52, p - 0.31, 0.17, 0.13), 0.09, 7);
  }
  return dist();
}, { name: 'Retrochick x tinymakesthings: Keymo', step: 0.7, defaults: { pad: '#3c3c44' } });

// --- KBK-KWK: Death Lives II ----------------------------------------------------------------------
// The second one, on a tall key: two heavy planks, a riveted plate behind the first and before the last,
// and between the planks a scowling pair of sockets with a split nose.

const deathTwoSocket = [0.1, 0.17, 0.62, 0.17, 0.45, -0.1, 0.3, -0.1];

model('bc20c0be', 'KBK-KWK', 'Death Lives II', 'body face socket eye', { face: 'body', socket: 'body', eye: 'socket' }, (x, y, z) => {
  const ax = abs(x), T = 1.22, w = y - 0.02, t = z - T;
  begin();
  add(cap(x, y, z, 0.74, 0.12, 0, T), 0);
  if (z > 0.6) {
    // Plates, bent down over the edges of the top, each with two rivets and two straps.
    const c = abs(w) - 0.66, lie = t + 0.02 + 0.55 * max(0, abs(w) - 0.56);
    add(smax(rect(x, c, 0.69, 0.17, 0.1), max(lie - 0.03, -0.3 - t), 0.04), 0);
    carve(max(rect(x, c, 0.31, 0.11, 0.03), -0.05 - lie), 0.02, 2);
    add(smax(rect(ax - 0.37, c, 0.05, 0.17, 0.02), max(lie - 0.13, -0.3 - t), 0.03), 0);
    add(egg(ax - 0.56, c - 0.01, lie - 0.03, 0.08, 0.08, 0.08), 0);
    // The face at the bottom of the gap.
    carve(max(rect(x, w - 0.02, 0.7, 0.19, 0.02), -0.07 - t), 0.02, 1);
    carve(max(poly(ax, w, deathTwoSocket), -0.3 - t), 0.02, 2);
    add(max(poly(ax, w, deathTwoSocket), abs(t + 0.27) - 0.06), 3);
    melt(limb(ax, w, t, 0.0, 0.16, -0.08, 0.17, -0.14, -0.08, 0.05, 0.05), 0.03, 1);
    melt(limb(x, w, t, 0, 0.16, -0.06, 0, -0.14, -0.05, 0.05, 0.035), 0.02, 1);
    carve(max(poly(ax, w, [0.035, 0.03, 0.055, 0.03, 0.12, -0.13, 0.04, -0.13]), -0.25 - t), 0.01, 2);
    // Planks; the front one has a point standing up at each end.
    add(smax(rect(x, w - 0.36, 0.72, 0.175, 0.02), max(t - 0.07, -0.2 - t), 0.03), 0);
    add(smax(min(rect(x, w + 0.34, 0.72, 0.175, 0.02), poly(ax, w, [0.5, -0.2, 0.66, 0.02, 0.72, -0.04, 0.72, -0.2])), max(t - 0.07, -0.2 - t), 0.03), 0);
  }
  return dist();
}, { step: 0.7 });

// --- Lividity: Blanks -----------------------------------------------------------------------------
// A plain key with crisp edges and a deep scoop in its top. The splashes of color are the whole story.

model('38fd0b64', 'Lividity', 'Blanks', 'body fleck splash cross', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.03, 0.11, 1.08), 0);
  return dist();
}, { step: 0.8, shapes: {
  splash: {
    map: (x, y, z) => { begin(); add(cap(x, y, z, 0.7, 0.03, 0.11, 1.08), 0); if (dist() < 0.06) { paint(0.62 - noise(x * 5, y * 5, z * 5, 4), 1); paint(0.66 - noise(x * 3.4, y * 3.4, z * 3.4, 8), 2); if (y < -abs(x)) paint(min(line(x, z - 0.5, -0.14, -0.14, 0.14, 0.14, 0.045), line(x, z - 0.5, -0.14, 0.14, 0.14, -0.14, 0.045)), 3); } return dist(); },
    of: (name, at) => at === 1,
  },
} });

// --- 2MCaps: Osedax -------------------------------------------------------------------------------
// A skull screaming with its whole face: staring eyeballs, a split nose, a mouth as wide as the key with
// skin still strung across its corners, and a pitted crown behind the brow.

model('ea665021', '2MCaps', 'Osedax', 'body crown hollow eye iris pupil mouth tooth', { crown: 'body', hollow: 'body', pupil: 'iris' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.3, 1.3, 0.34, 0.3), hypot(x * 0.8, y * 0.74, z * 0.5) - 1.0, 0.16), 0);
  // The crown lies a step lower than the brow and is full of pits.
  const edge = v - 0.8 + 0.3 * ax * ax + 0.05 * noise(x * 5, 1, 2, 3);
  if (dist() < 0.12 && (edge > 0 || n < -0.2) && z > 0.5) { swell(-0.05 * smooth(0, 0.08, max(edge, -0.2 - n)) + 0.05 * (noise(x * 7, y * 7, z * 7, 5) - 0.5)); paint(-1, 1); }
  if (n > -0.1) {
    melt(limb(ax, v, n, 0.12, 0.64, 0.38, 0.72, 0.62, 0.2, 0.13, 0.13), 0.12, 0);
    melt(limb(x, v, n, 0, 0.6, 0.4, 0, 0.2, 0.46, 0.12, 0.12), 0.1, 0);
    melt(limb(ax, v, n, 0.24, 0.02, 0.46, 0.78, 0.02, 0.22, 0.13, 0.13), 0.1, 0);
    melt(limb(ax, v, n, 0.8, 0.1, 0.16, 0.76, -0.2, 0.24, 0.12, 0.04), 0.06, 0);
    melt(egg(x, v + 0.1, n - 0.34, 0.54, 0.24, 0.26), 0.1, 0);
    carve(egg(ax - 0.44, v - 0.35, n - 0.6, 0.33, 0.3, 0.42), 0.05, 2);
    add(ball(ax - 0.44, v - 0.35, n - 0.3, 0.27), 3);
    paint(max(disc(ax - 0.42, v - 0.36, 0.195), 0.3 - n), 4);
    paint(max(disc(ax - 0.4, v - 0.35, 0.1), 0.3 - n), 5);
    // Nose.
    carve(max(poly(ax, v, [0, 0.29, 0.07, 0.27, 0.17, 0.06, 0.13, -0.04, 0, 0.0]), 0.3 - n), 0.03, 2);
    add(limb(x, v, n, 0, 0.29, 0.5, 0, -0.02, 0.55, 0.03), 0);
    // Hollow under the cheekbones, then mouth, jaw and the strings of skin.
    carve(egg(ax - 1.06, v + 0.3, n - 0.14, 0.17, 0.2, 0.4), 0.08, 0);
    melt(tube(ax, v, n, [0, -0.92, 0.38, 0.15, 0.4, -0.85, 0.31, 0.15, 0.74, -0.5, 0.12, 0.15]), 0.1, 0);
    carve(smax(disc(x, v + 0.48, 0.61, 0.36), 0.06 - n, 0.06), 0.05, 6);
    add(limb(ax, v, n, 0.62, -0.12, 0.32, 0.62, -0.76, 0.26, 0.07, 0.06), 0);
    const i = every(x, 8, 0.125), k = x - i, e = 0.42 * k * k;
    if (abs(v + 0.48) < 0.48) {
      add(egg(i, v + 0.22 + e, n - 0.46 + 0.5 * k * k, 0.062, 0.095, 0.07), 7);
      add(egg(i, v + 0.755 - e * 0.95, n - 0.38 + 0.5 * k * k, 0.062, 0.085, 0.07), 7);
    }
  }
  return dist();
}, { step: 0.65, defaults: { iris: '#1b1a1e', mouth: '#1f1a20', tooth: '#f0ece4' } });

// --- 2Tcraft: Tobor (v1) --------------------------------------------------------------------------
// A little robot on its back: a round-cornered tub of a body, a glass dome that takes up all of the top,
// two paddle hands at the back, two booted feet at the front and a badge between them.

model('a9cda6c1', '2Tcraft', 'Tobor (v1)', 'body dome limb badge', {}, (x, y, z) => {
  const ax = abs(x), q = square(x, y);
  begin();
  add(max(smax(box(x, y, z - 0.38, 0.94, 0.94, 0.5, 0.36), hypot(x, y) - 1.14, 0.1), -z), 0);
  melt(hypot(q - 0.78, z - 0.85) - 0.075, 0.06, 0);
  add(egg(q, 0, z - 0.78, 0.75, 0.75, 0.5), 1);
  add(box((ax - y) * 0.707, (ax + y) * 0.707 - 1.22, z - 0.7, 0.24, 0.16, 0.26, 0.14), 2);
  add(limb(ax, y, z, 0.74, -0.72, 0.36, 1.0, -0.9, 0.44, 0.12, 0.13), 2);
  add(ball(ax - 1.04, y + 0.93, z - 0.45, 0.15), 2);
  add(ball(ax - 0.62, y + 0.98, z - 0.32, 0.15), 2);
  add(box(x, y + 0.92, z - 0.42, 0.2, 0.09, 0.14, 0.05), 3);
  return dist();
}, { step: 0.7 });

// --- Amidst The Clouds: Squiddy -------------------------------------------------------------------
// A squid sitting on its key: a smooth tall mantle under a fin that hangs over it like a hood, big round eyes,
// a little curled arm tip beside each, two fat arms meeting in the middle below, and more down the sides.

model('6fb485f8', 'Amidst The Clouds', 'Squiddy', 'body fin arm eye shine', { fin: 'body', arm: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.14, 0, 0.92), n - 0.1, 0.2), 2);
  // Arms down the sides, one beside the other.
  if (ax > 0.6 && z < 1) {
    const p = y - 0.04 - 0.32 * clamp(round((y - 0.04) / 0.32), -2, 2);
    melt(limb(ax, p, z, 0.84, 0, 0.5, 1.0, 0, 0.08, 0.1, 0.12), 0.1, 2);
  }
  // The fin: a bent leaf over the back of the mantle, cut off above the eyes.
  const bend = n + 0.08 + 0.4 * ax * ax;
  add(smax(smax(disc(x, v - 0.24, 1.04, 0.9), abs(bend) - 0.075, 0.06), 0.12 - v + 0.2 * (1 - ax), 0.06) * 0.8, 1);
  if (n > -0.4) {
    melt(egg(x, v - 0.24, n - 0.06, 0.76 - 0.14 * clamp(v), 0.86, 0.48), 0.05, 0);
    melt(egg(x, v + 0.14, n - 0.1, 0.8, 0.46, 0.44), 0.14, 0);
  }
  if (n > -0.1) {
    // The two in front, like a moustache, and the pair under them.
    add(tube(ax, v, n, [0.17, -0.45, 0.42, 0.17, 0.42, -0.5, 0.4, 0.2, 0.74, -0.58, 0.22, 0.19]), 2);
    melt(limb(ax, v, n, 0.2, -0.76, 0.36, 0.74, -0.84, 0.14, 0.17, 0.17), 0.04, 2);
    // Curled tips beside the eyes.
    add(tube(ax, v, n, [0.7, -0.3, 0.28, 0.12, 0.76, -0.2, 0.42, 0.095, 0.9, -0.1, 0.5, 0.08]), 2);
    carve(egg(ax - 0.4, v - 0.03, n - 0.62, 0.23, 0.26, 0.2), 0.05, 0);
    melt(hypot(disc(ax - 0.4, v - 0.03, 0.215, 0.25), n - 0.47) - 0.035, 0.04, 0);
    add(egg(ax - 0.4, v - 0.03, n - 0.42, 0.185, 0.22, 0.14), 3);
    paint(max(disc(ax - 0.4, v - 0.05, 0.08, 0.095), 0.3 - n), 4);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1b1a1e', shine: '#f4f1ee' } });

// --- Avocaps: Love letter -------------------------------------------------------------------------
// An envelope seen from the back: four flaps meet in the middle of the top, sealed with a small heart.

const crushHeart = (u, v, r) => {
  const a = abs(u) / r, b = v / r + 0.55;
  return (a + b > 1 ? hypot(a - 0.25, b - 0.75) - 0.3536 : Math.sqrt(min(a * a + (b - 1) ** 2, (a - 0.5 * max(a + b, 0)) ** 2 + (b - 0.5 * max(a + b, 0)) ** 2)) * sign(a - b)) * r;
};

model('a563810e', 'Avocaps', 'Love letter', 'body top heart', { top: 'body' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.04;
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0.02, 1.04), 0);
  if (z > 0.85) {
    const d = rect(x, w, 0.64, 0.64, 0.1), s = dist();
    paint(d, 1);
    if (s < 0.1) {
      carve(max(abs(d) - 0.022, -s - 0.025), 0.02, 1);
      carve(max(min(line(ax, w, 0, 0, 0.6, 0.58, 0.02), line(ax, w, 0, 0, 0.6, -0.58, 0.02)), -s - 0.03), 0.02, 1);
    }
    add(slab(crushHeart(x, w - 0.02, 0.42), z, 0.9, 1.16, 0.12), 2);
  }
  return dist();
}, { step: 0.75 });

// --- AX Studio: Madam Medusa ----------------------------------------------------------------------
// A calm face looks out of a square of coiling hair. One snake lies over her brow, another against her
// cheek, and loose locks hang down the other side.

const medusaHair = [
  [0.3, 0.84, 0.22, 0.13, -0.14, 0.8, 0.32, 0.17, -0.56, 0.6, 0.28, 0.15, -0.74, 0.16, 0.26, 0.12, -0.72, -0.24, 0.3, 0.14],
  [-0.2, 0.9, 0.0, 0.14, -0.68, 0.78, 0.04, 0.17, -0.9, 0.42, 0.14, 0.17, -0.82, 0.0, 0.18, 0.17, -0.88, -0.42, 0.1, 0.16],
  [0.2, 0.88, 0.08, 0.15, 0.66, 0.8, 0.06, 0.17, 0.92, 0.46, 0.08, 0.15, 0.9, -0.1, 0.18, 0.17, 0.9, -0.6, 0.08, 0.14],
  [0.78, 0.5, 0.3, 0.12, 0.88, 0.2, 0.3, 0.11, 0.86, -0.2, 0.34, 0.11, 0.76, -0.66, 0.34, 0.1],
];

model('bfb95103', 'AX Studio', 'Madam Medusa', 'body face eye lip snake', { face: 'body', eye: 'face', lip: 'face', snake: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.18, 1.2, 0.24, 0.2), 0);
  if (dist() < 0.12 && n < 0.2) swell(0.04 * smooth(0, 0.25, z) * smooth(0.9, 0.6, max(ax * 0.9, y)) * sin(9 * z + 4 * sin(3 * (x + y)) + 3 * x));
  if (n > -0.1) {
    const u = x - 0.12, au = abs(u);
    add(egg(u, v + 0.05, n - 0.08, 0.76, 0.92, 0.4), 1);
    melt(egg(au - 0.34, v + 0.22, n - 0.34, 0.2, 0.2, 0.12), 0.12, 1);
    // Eye hollows, brow, a long nose, full lips, a small chin.
    carve(egg(au - 0.32, v - 0.06, n - 0.62, 0.23, 0.15, 0.2), 0.1, 1);
    melt(limb(u, v, n, 0, 0.24, 0.45, 0, -0.24, 0.56, 0.055, 0.08), 0.09, 1);
    melt(egg(au - 0.09, v + 0.29, n - 0.51, 0.065, 0.055, 0.06), 0.03, 1);
    melt(limb(au, v, n, 0.14, 0.25, 0.46, 0.5, 0.2, 0.32, 0.05, 0.035), 0.1, 1);
    add(egg(au - 0.33, v - 0.03, n - 0.4, 0.17, 0.103, 0.095), 2);
    melt(limb(au, v, n, 0.17, 0.155, 0.46, 0.51, 0.15, 0.38, 0.026, 0.022), 0.02, 1);
    melt(limb(au, v, n, 0.03, -0.51, 0.51, 0.21, -0.56, 0.42, 0.055, 0.03), 0.02, 3);
    melt(limb(au, v, n, 0, -0.64, 0.5, 0.15, -0.61, 0.44, 0.07, 0.035), 0.02, 3);
    melt(egg(u, v + 0.84, n - 0.36, 0.17, 0.1, 0.12), 0.1, 1);
    for (const a of medusaHair) add(tube(x, v, n, a), 0);
    // The snakes: a flat head with a neck running back into the hair.
    add(egg((x - 0.54) * 0.92 - (v - 0.5) * 0.39, (v - 0.5) * 0.92 + (x - 0.54) * 0.39, n - 0.5, 0.2, 0.3, 0.15), 4);
    add(tube(x, v, n, [0.42, 0.66, 0.42, 0.14, 0.2, 0.86, 0.2, 0.15]), 4);
    add(egg((x + 0.4) * 0.95 + (v + 0.58) * 0.3, (v + 0.58) * 0.95 - (x + 0.4) * 0.3, n - 0.5, 0.3, 0.24, 0.17), 4);
    add(tube(x, v, n, [-0.58, -0.64, 0.4, 0.17, -0.84, -0.76, 0.16, 0.16]), 4);
  }
  return dist();
}, { step: 0.65 });

// --- CLOVER: Crush --------------------------------------------------------------------------------
// A plain key with a fat heart on the upper half of its top.

model('2ba24d03', 'CLOVER', 'Crush', 'body heart', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0.03, 1.1), 0);
  if (z > 0.8) add(slab(crushHeart(x, y - 0.16, 0.72), z, 0.95, 1.27, 0.2), 1);
  return dist();
}, { step: 0.75 });
