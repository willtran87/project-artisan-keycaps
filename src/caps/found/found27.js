// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, smax, smin, smooth, ball, egg, limb, ring, cap, tube } from '../../render/sdf.js';
import { raise, sink } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { every } from '../parts.js';
import { metal, sunk, raised, above, path, soft, edge, disc, line, poly, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, round } = Math;

// --- BOXXX KEYCAP: Undead? ------------------------------------------------
// A flat, lopsided skull leans out of rough rock over a single bone. One eye is a small hole, the other a wide socket with a ball
// deep in it, and three nicks at the lower left are its teeth.

const ROCK = { c: '#2e2d31', matte: true }, GEM = { c: ['#6a22c0', '#d050ea', '#8038e8'], mix: 'marble', scale: 2.5, flake: '#f6b8f8', density: 0.15 };
found('boxxx-undead', 'body skull ball', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.02, 0, 1.12), 0);
  if (dist() > 0.9) return dist() - 0.75;
  carve(0.55 * (y + 0.6) - 0.835 * (z - 0.74), 0.05, 0);
  if (dist() < 0.06) swell(0.09 * (noise(x * 3.8 + 7, y * 3.8, z * 3.8, 5) - 0.5));
  // The bone lies across the front.
  if (y < -0.4) add(smin(tube(x, y, z, [-0.8, -0.98, 0.54, 0.15, -0.1, -1.0, 0.5, 0.115, 0.6, -0.96, 0.52, 0.18]), min(
    limb(x, y, z, -0.74, -0.98, 0.56, -0.93, -0.92, 0.78, 0.13, 0.14), limb(x, y, z, -0.74, -0.98, 0.52, -0.92, -1.02, 0.35, 0.13, 0.135), ball(x - 0.66, y + 0.93, z - 0.6, 0.155), ball(x - 0.67, y + 0.97, z - 0.44, 0.155)), 0.09), 1);
  // The skull: v runs up its face and n out of it.
  const Y = y - 0.02, Z = z - 1.12, v = Y * 0.8 + Z * 0.6, n = Z * 0.8 - Y * 0.6;
  if (n > -0.6) {
    const p = x * 0.94 - v * 0.34, q = v * 0.94 + x * 0.34;
    let d = smin(egg(p, q - 0.06, n, 1.04, 0.84, 0.4), egg(x + 0.3, v + 0.42, n + 0.02, 0.55, 0.42, 0.33), 0.25);
    add(d, 1);
    if (d < 0.1) {
      melt(ring(x - 0.35, v + 0.06, n - 0.27, 0.41, 0.09), 0.18, 1);
      carve(limb(x, v, n, 0.33, 0, 0.6, 0.37, -0.08, 0.08, 0.38, 0.23), 0.07, 1);
      carve(limb(x * 1.25, v, n, -0.62, 0.36, 0.66, -0.56, 0.25, 0.05, 0.3, 0.14), 0.08, 1);
      if (n < 0.12) paint(limb(x * 1.25, v, n, -0.6, 0.34, 0.7, -0.56, 0.24, 0.0, 0.2, 0.15), 0);
      add(ball(x - 0.36, v + 0.09, n - 0.1, 0.21), 2);
      for (const [a, b] of [[-0.66, -0.46], [-0.44, -0.58], [-0.22, -0.66]]) carve(egg(x - a - 0.25 * (v - b), v - b, n - 0.28, 0.045, 0.17, 0.2), 0.03, 1);
    }
  }
  return dist();
}, { step: 0.75, list: [
  ['White on black', { body: ROCK, skull: { c: '#f0eeea', matte: true }, ball: '#1b1b20' }],
  ['LV', { body: ROCK, skull: { c: '#b9abea', matte: true }, ball: GEM }],
  ['WH', { body: { c: '#9485cf', matte: true }, skull: { c: '#e6e2da', matte: true }, ball: GEM }],
  ['BK', { body: { c: '#b9abea', matte: true }, skull: { c: '#3a383c', matte: true }, ball: GEM }],
] });

// --- BOXXX KEYCAP: THINK D.Pumilio ----------------------------------------
// A frog's head that grows out of the key, eyes on its sides and a wide mouth. Its arms are crossed under the chin, and one hand
// holds a finger up to the corner of the mouth.
const THINK_HAND = [-0.94, -0.7, 0.42, 0.13, -0.86, -0.95, 0.24, 0.17, -0.45, -1.02, 0.3, 0.1, 0.0, -1.07, 0.27, 0.1, 0.3, -1.08, 0.26, 0.125];
const THINK_ARM = [1.02, -0.3, 0.42, 0.1, 0.98, -0.76, 0.38, 0.15, 0.6, -0.98, 0.46, 0.1, 0.0, -1.03, 0.45, 0.07];
const THINK_LOW = [0.98, -0.78, 0.3, 0.12, 0.7, -1.04, 0.16, 0.08, 0.28, -1.08, 0.06, 0.09], THINK_MID = [0.98, -0.78, 0.34, 0.12, 0.7, -1.04, 0.3, 0.07, 0.36, -1.09, 0.3, 0.075];
found('boxxx-think-dpumilio', 'body hand eye pupil lip', { lip: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.04, 0, 1.0), 0);
  if (dist() > 0.8) return dist() - 0.62;
  if (z > 0.2) {
    melt(egg(x, y + 0.4, z - 0.72, 0.86, 0.62, 0.32), 0.1, 0);
    melt(smax(egg(x, y + 0.16, z - 1.0, 1.0, 0.87, 0.44), ax - 0.86, 0.14), 0.24, 0);
    melt(smax(egg(x, y - 0.26, z - 0.92, 1.05, 0.66, 0.46), max(ax - 0.84, y - 0.8), 0.1), 0.24, 0);
    melt(egg(x, y + 0.14, z - 1.16, 0.66, 0.66, 0.28), 0.2, 0);
    melt(limb(ax, y, z, 0.58, 0.24, 1.29, 0.48, -0.5, 1.17, 0.23, 0.14), 0.24, 0);
    const m = z - 0.62 + 0.4 * y;
    if (y < 0.1 && dist() < 0.1) {
      sink(max(abs(m) - 0.03, y + 0.12), 0.09, 0, 0.03);
      paint(max(m, -m - 0.34 * (1 - (x / 0.95) ** 2), y + 0.2), 4);
      carve(ball(ax - 0.36, y + 0.72, z - 1.31, 0.065), 0.04, 0);
    }
    const e = egg(ax - 0.68, y + 0.02, z - 1.1, 0.32, 0.4, 0.42);
    if (e < 0.1) { add(e, 2); paint(max(e - 0.01, z - 1.2 - 0.3 * y, 0.84 - ax - 0.35 * (z - 1.05), -0.2 - y), 3); }
    melt(limb(ax, y, z, 0.6, 0.36, 1.34, 0.61, -0.32, 1.26, 0.19, 0.13), 0.04, 0);
  }
  if (y < -0.2 && z < 1.3 && dist() > -0.3) {
    const o = max(-0.08 - x, z - 0.62, y + 0.19), p = max(x - 0.44, y + 0.41), a = o > 0.15 ? o : smin(tube(x, y, z, THINK_ARM), smin(tube(x, y, z, THINK_LOW), tube(x, y, z, THINK_MID), 0.05), 0.05), h = p > 0.15 ? p : smin(tube(x, y, z, THINK_HAND), min(limb(x, y, z, -0.84, -0.93, 0.3, -0.73, -0.88, 0.75, 0.13, 0.1), limb(x, y, z, -0.73, -0.88, 0.75, -0.72, -0.74, 1.06, 0.1, 0.14),
      limb(x, y, z, -0.93, -0.8, 0.4, -0.98, -0.54, 0.7, 0.1, 0.125), limb(x, y, z, -0.6, -1.0, 0.36, -0.1, -1.06, 0.58, 0.1, 0.14), limb(x, y, z, -0.1, -1.05, 0.22, 0.04, -1.06, 0.1, 0.1, 0.1)), 0.1);
    add(min(a, h), 1);
  }
  return dist();
}, { step: 0.75, list: [
  ['D.Pumilio', { body: '#e23a22', hand: { c: '#1d4b9e', clear: 0.35 }, eye: '#17161a' }, , 15],
  ['P.Terribilis R2', { body: '#f4c02c', hand: '#e8752a', eye: '#17161a' }, , 5],
  ['ICE', { body: { c: '#d3d5d6', clear: 0.6, matte: true }, hand: { c: '#dadcdd', clear: 0.6, matte: true }, eye: '#17161a' }],
  ['Persimmon', { body: { c: '#c8842c', clear: 0.2 }, hand: { c: '#a99a84', clear: 0.4 }, eye: '#f4f2ee', pupil: '#17161a', lip: '#d9b3bc' }],
] });

// --- BOXXX KEYCAP: Tuna Shirauo -------------------------------------------
// The head of a tuna that shoots straight up out of a block of clear resin: mouth on top and a little open, a round black eye
// on either side.
const TUNA = [0.84, 0.2, 0.86, 1.08, 0.62, 1.4, 0.28, 1.62, -0.08, 1.75, -0.26, 1.72, -0.42, 1.72, -0.56, 1.72, -0.76, 1.5, -0.94, 1.18, -0.98, 0.6, -0.9, 0.2];
found('boxxx-tuna-shirauo', 'body head eye mouth', { head: 'body', mouth: 'head' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.85, 0.02, 0, 0.68), 0);
  if (z < 0.25) return dist();
  const w = 0.74 - 0.3 * smooth(0.5, 1.75, z) - 0.1 * smooth(0.3, 1, y) - 0.2 * smooth(-0.35, -1, y), h = smax(poly(y, z, TUNA) + 0.03, ax - w, 0.34) * 0.85;
  melt(h, 0.1, 1);
  if (h < 0.15) {
    raise(poly(y, z, [-0.12, 1.9, -0.62, 1.9, -0.7, 0.92, -0.52, 0.86]), 0.055, 1, 0.08);
    raise(line(y, z, -0.06, 1.54, -0.44, 0.88, 0.06), 0.05, 1, 0.06);
    carve(max(poly(y, z, [-0.27, 1.95, -0.4, 1.95, -0.61, 0.96, -0.58, 0.96]) - 0.02, -h - 0.16), 0.05, 3);
    if (y < -0.5) sink(line(ax, z, 0.14, 1.16, 0.34, 0.6, 0.025), 0.035, 1, 0.05);
    melt(hypot(hypot(y - 0.08, z - 0.87) - 0.25, ax - w - 0.02) - 0.05, 0.06, 1);
    add(egg(ax - w + 0.01, y - 0.08, z - 0.87, 0.16, 0.22, 0.22), 2);
  }
  return dist();
}, { step: 0.65, list: [['Shirauo', { body: { c: '#8d9599', clear: 0.85 }, head: { c: '#b3babd', clear: 0.85 }, eye: '#141318', mouth: { c: '#5f6669', clear: 0.5 } }, 'Polyurethane resin with a urethane clear coat', 11]] });

// Booper's Cadet: a space helmet with a big round window, round ears, a panel with two holes and a six-sided one below it, and a
// jointed hose that starts on the panel, runs along the front and up the right side. `face(u, w)` paints the window, whose edge is
// 1 from its middle. Parts: 0 the suit, 1 the window, 2 the hose, 3 the bottom of the holes.
const CADET_HOSE = [-0.3, -0.52, 0.56, 0.135, -0.6, -0.54, 0.54, 0.125, -0.84, -0.68, 0.46, 0.125, -0.74, -0.88, 0.42, 0.125, -0.3, -0.96, 0.42, 0.125, 0.3, -0.94, 0.42, 0.125, 0.68, -0.78, 0.45, 0.125, 0.84, -0.5, 0.45, 0.125], CADET_SIDE = [0.68, -0.78, 0.45, 0.125, 0.84, -0.5, 0.45, 0.125, 0.95, -0.28, 0.3, 0.12, 1.0, 0.0, -0.06, 0.12, 0.98, 0.36, -0.22, 0.11, 0.94, 0.66, -0.2, 0.11];
const cadet = (x, y, z, face) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.82 + Z * 0.572, n = Z * 0.82 - y * 0.572, q = v - 0.3;
  begin();
  add(cap(x, y, z, 0.86, 0.06, 0, 0.8), 0);
  if (n < -0.9 || dist() > 1) return dist() - (dist() > 1 ? 0.75 : 0);
  melt(smax(egg(x, v + 0.46, n - 0.12, 0.84, 0.44, 0.46), n - 0.5, 0.1), 0.06, 0);
  melt(egg(x, q, n - 0.06, 0.88, 0.8, 0.54), 0.08, 0);
  const d = hypot(x / 0.66, q / 0.63) - 1;
  if (n > 0) {
    melt(hypot(d * 0.64 - 0.07, n - 0.46) - 0.115, 0.06, 0);
    const g = max(egg(x, q, n - 0.36, 0.73, 0.7, 0.38), d * 0.64 - 0.02);
    add(g, 1);
    if (face && g < 0.008 && dist() === g) face(x / 0.66, q / 0.63);
    if (v < -0.3) {
      const a = abs(x - 0.4), b = abs(v + 0.65), h = min(ball(every(x + 0.02, 2, 0.24), v + 0.65, 0, 0.055), max(a * 0.866 + b * 0.5, b) - 0.095);
      carve(max(h, 0.4 - n), 0.02, 3);
    }
  }
  // Ears: a disc with a ring on it.
  const e = hypot(v - 0.2, n - 0.14), s = ax - 0.83 + 0.1 * (n - 0.1);
  add(smax(e - 0.36, abs(s) - 0.1, 0.06), 0);
  add(hypot(e - 0.24, s - 0.1) - 0.05, 0);
  if (v < -0.2 || x > 0.5) {
    const o = max(v + 0.37, 0.28 - n, n - 0.7), p = max(0.55 - x, n - 0.6), h = min(o > 0.12 ? o : tube(x, v, n, CADET_HOSE), p > 0.12 ? p : tube(x, v, n, CADET_SIDE));
    if (h < 0.05) add(h + 0.03 * smooth(0.82, 1, cos(v > -0.42 && x > 0 ? v * 26 : atan2(v + 0.65, x * 0.62) * 13)), 2);
    else add(h, 2);
  }
  return dist();
};

// --- Booper-Omniclectic: Vlad - Monster Mash Cadet ------------------------
// Dracula in a Cadet helmet, painted in flat colors with thick black lines: a widow's peak, heavy lids, two fangs and a red collar.
const VLAD = [-0.17, 0.44, 0.0, 0.63, 0.18, 0.7, 0.42, 0.64, 0.57, 0.47, 0.64, 0.19, 0.61, -0.12, 0.48, -0.43, 0.28, -0.69, 0.01, -0.82, -0.24, -0.8, -0.46, -0.63, -0.67, -0.36, -0.79, -0.08, -0.81, 0.23, -0.73, 0.43, -0.55, 0.54, -0.32, 0.53];
const vlad = (u, w) => {
  const ink = (d) => paint(d, 1);
  paint(poly(u, w, VLAD), 4);
  paint(max(poly(u, w, VLAD), u + (w > 0 ? 0.59 : 0.28)), 5);
  paint(poly(u, w, [-0.62, 0.22, -0.33, 0.2, -0.28, -0.02, -0.72, -0.02]), 6);
  paint(poly(u, w, [0.07, 0.36, 0.3, 0.54, 0.45, 0.48, 0.49, 0.22, 0.3, 0.14, 0.05, 0.07]), 7);
  ink(path(u, w, [-0.6, 0.26, -0.45, 0.32, -0.31, 0.22, -0.26, 0.05, -0.28, -0.08], 0.05));
  ink(max(disc(u + 0.48, w, 0.25, 0.27), w - 0.02));
  paint(disc(u + 0.56, w + 0.12, 0.085, 0.09), 4);
  ink(path(u, w, [0.38, 0.55, 0.2, 0.56, 0.04, 0.38, -0.01, 0.16, 0.03, -0.05, 0.06, -0.3, -0.05, -0.36, -0.17, -0.33], 0.048));
  ink(poly(u, w, [0, 0.07, 0.28, 0.15, 0.5, 0.22, 0.48, 0.03, 0.36, -0.12, 0.2, -0.19, 0.05, -0.16]));
  paint(poly(u, w, [0.09, 0.0, 0.27, 0.06, 0.32, -0.03, 0.23, -0.11, 0.1, -0.11]), 4);
  ink(path(u, w, [-0.3, -0.53, -0.11, -0.57, 0.09, -0.53, 0.3, -0.4], 0.042));
  ink(min(poly(u, w, [-0.23, -0.54, -0.05, -0.56, -0.13, -0.73]), poly(u, w, [0.05, -0.53, 0.22, -0.45, 0.18, -0.65])));
  paint(disc(u + 0.24, w - 0.76, 0.2, 0.1), 3);
  paint(disc(u - 0.06, w + 0.94, 0.24, 0.07), 3);
  paint(disc(u - 0.8, w - 0.1, 0.1, 0.24), 4);
  paint(disc(u - 0.77, w - 0.1, 0.06, 0.16), 5);
  paint(disc(u + 0.93, w + 0.18, 0.07, 0.18), 7);
  paint(min(poly(u, w, [-0.66, -0.52, -0.78, -0.68, -0.24, -0.98, -0.26, -0.86]), poly(u, w, [0.61, -0.32, 0.8, -0.45, 0.4, -0.82, 0.42, -0.64])), 8);
};
found('booper-vlad-monster-mash-cadet', 'body ink hose panel face sun lid lash collar', {}, (x, y, z) => cadet(x, y, z, vlad), { step: 0.75, list: [
  ['Vlad', { body: '#55213c', ink: '#17151a', hose: '#ab967f', panel: '#8d9f9c', face: '#efe6dc', sun: '#f0a51e', lid: '#a5c05a', lash: '#5fb0b2', collar: '#c8202c' }],
] });

// --- Booper-Omniclectic: Juicies ------------------------------------------
// One of the maker's sculpts, the Cadet, cast in a single clear color as bright as a sweet. The helmet is empty.
const juicy = (c, deep) => ({ body: { c, clear: 0.6 }, visor: { c: deep, clear: 0.8 }, hole: { c: deep, clear: 0.5 } });
found('booper-juicies', 'body visor hose hole', { hose: 'body' }, (x, y, z) => cadet(x, y, z), { step: 0.75, list: [
  ['Orange', juicy('#f4601c', '#ea3c10')], ['Lemon', juicy('#f2cf32', '#efb91c')], ['Green Apple', juicy('#4fae5e', '#2f9648')], ['Cherry', juicy('#a3142c', '#86091f')],
  ['Watermelon', juicy('#e0406c', '#d42558')], ['Baja Blast', juicy('#2faea4', '#119a90')], ['Blue Raspberry', juicy('#2a8fc4', '#1a78b4')], ['Grape', juicy('#5a35b4', '#4622a4')],
] });

// --- Badnewscaps / Key Cap Dungeon: Mr. Shakey Hands ----------------------
// A square block of a skull: two big eyes scored like a peeled fruit, wrinkled skin between them, a slit of a nose, and two rows of
// long pointed teeth that take up the whole front.
const shakey = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.94, 0.1, 0, 0.98), 0);
  if (dist() > 0.5) return dist() - 0.3;
  carve(0.4 * (y + 0.5) - 0.917 * (z - 0.92) + 0.02, 0.16, 0);
  if (z > 0.5) {
    melt(min(ball(x + 0.42, y - 0.66, z - 0.92, 0.16), ball(x + 0.12, y - 0.7, z - 0.95, 0.15), ball(x - 0.16, y - 0.68, z - 0.95, 0.15), ball(x - 0.52, y - 0.66, z - 0.92, 0.18)), 0.14, 0);
    // Rims of the sockets and the bridge between them.
    const p = ax - 0.51, q = y + 0.25, r = hypot(p, q);
    melt(limb(x, y, z, 0, 0.6, 0.94, 0, -0.5, 0.86, 0.13, 0.08), 0.12, 0);
    melt(hypot(r - 0.45, z - 0.88 - 0.2 * q) - 0.07, 0.12, 0);
    carve(egg(p, q, z - 1.08, 0.4, 0.4, 0.28), 0.05, 0);
    if (dist() < 0.05 && r > 0.42) swell(0.012 * sin(r * 25 + 3 * sin(atan2(q, p) * 2 + x * 3)));
    const e = egg(p, q, z - 0.92 - 0.3 * q, 0.37, 0.37, 0.27);
    add(e, 1);
    if (e < 0.08) carve(max(min(abs(p + 0.06 + 0.3 * q * q), abs(p - 0.13 + 0.5 * q * q)) - 0.014, -e - 0.04), 0.035, 1);
  }
  if (y < -0.6 && z < 0.95 && dist() < 0.25) {
    // Teeth: short ones stand at the foot, long ones hang over them from the gums.
    const i = clamp(round(x / 0.22 + 0.5), -3, 4) - 0.5, h = 0.07 * sin(i * 4.1), t = (a, b, c, e, r, q) => { const k = clamp((z - b) / (e - b)); return hypot(x - a - (c - a) * k, z - b - (e - b) * k) - r - (q - r) * k; };
    const j = clamp(round(x / 0.22), -4, 4);
    raise(t(j * 0.22, 0.08, j * 0.215, 0.36, 0.115, 0.015), 0.05, 2, 0.06);
    raise(t(i * 0.23, 0.2 + h, i * 0.2, abs(i) < 1 ? 0.55 : 0.72, 0.02, 0.115), 0.1, 2, 0.1);
  }
  // The nose: a slit on either side of a thin ridge.
  if (z > 0.4 && ax < 0.6 && y < -0.3) carve(limb(ax, y, z, 0.03, -0.52, 0.94, 0.22, -1.02, 0.6, 0.05, 0.075), 0.05, 0);
  if (z < 0.85) {
    if (dist() < 0.05 && (ax > 0.86 || y > 0.8)) swell(0.013 * sin((ax > abs(y) ? y : x) * 17 + 2 * sin(z * 5)));
    paint(max(z - 0.7 - 0.07 * sin(x * 6 + 0.6) + (ax < 0.24 ? 0.16 : 0), y + 0.45 + 0.1 * sin(z * 9)), 2);
  }
  return dist();
};
found('badnewscaps-cap-dungeon-mr-shakey-hands', 'body eye tooth', { eye: 'body', tooth: 'body' }, shakey, { step: 0.7, list: [
  ['Grey and white', { body: { c: '#4a4f56', matte: true }, eye: '#dcdcda', tooth: '#d6d3d1' }],
  ['Blue', { body: { c: '#1277c0', clear: 0.35 } }],
  ['Black and red', { body: { c: '#2b2b30', matte: true }, eye: '#a32a1c', tooth: '#7f1a18' }],
  ['Grey and red', { body: { c: '#7b8086', matte: true }, tooth: '#8f1318' }],
] });

// --- Boost: Superhero -----------------------------------------------------
// An angry face pressed into the top of a plain white cap: a mask that stands proud of the face below it, two slanted eyes in it,
// and a mouth full of clenched teeth. The photo shows some with pupils, and some without, whose mouth is pinched in the middle.
const HERO_CUT = [-0.9, -0.1, -0.45, -0.09, -0.24, -0.04, -0.14, -0.08, -0.06, -0.14, 0.02, -0.15, 0.1, -0.13, 0.2, -0.05, 0.29, -0.03, 0.45, -0.08, 0.9, -0.1, 0.9, -1.2, -0.9, -1.2];
const hero = (pupils) => metal((u, v) => {
  if (above() < -0.2) return;
  sunk(poly(u, v, HERO_CUT), 0, 0.07);
  const eye = soft(abs(u), v, [0.53, 0.43, 0.54, 0.09, 0.36, 0.07, 0.19, 0.1, 0.09, 0.2], 0.03);
  sunk(eye, 0, 0.065);
  if (pupils) raised(max(min(disc(u + 0.29, v - 0.16, 0.12), disc(u - 0.42, v - 0.16, 0.12)), eye + 0.01), 1, -0.02);
  const mouth = pupils ? soft(u, v, [-0.36, -0.29, 0, -0.33, 0.38, -0.27, 0.36, -0.62, 0, -0.66, -0.34, -0.62], 0.05)
    : soft(u, v, [-0.34, -0.26, -0.22, -0.2, 0.02, -0.33, 0.24, -0.2, 0.42, -0.24, 0.4, -0.52, 0.26, -0.64, 0.02, -0.6, -0.2, -0.64, -0.34, -0.56], 0.04);
  if (mouth > 0.15) return;
  sunk(edge(mouth, 0.03), 0, 0.12);
  raised(mouth + 0.03, 0, -0.035);
  sunk(max(min(abs(v + 0.47 - 0.03 * u), abs(every(u, 3, 0.2))) - 0.018, mouth), 0, 0.09);
}, { high: 1.14 });
found('boost-superhero', 'body pupil', { pupil: 'body' }, hero(true), { shapes: { blank: { map: hero(false), step: 0.85, of: (name) => /without/.test(name) } }, list: [
  ['White', { body: '#efeeec' }],
  ['White without pupils', { body: '#efeeec' }],
] });
