// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, lerp, smax, smin, smooth, ball, egg, limb, ring, cap } from '../../render/sdf.js';
import { raise } from '../models/models14.js';
import { every } from '../parts.js';
import { path, edge, spun, star, disc, line, poly, rect, glows } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sqrt, sign, PI } = Math;

// --- UCHU.CLUB: Lucky Bun Bun --------------------------------------------
// A plump dome of a key with two stubby ears lying on its forehead, a tiny wide face low on the front (dots for eyes, a crossed nose,
// two whiskers and a blushing cheek on either side) and a bobble of a tail. Each release dresses the same bunny up in another way.

const star5 = star(5, 0.12, 0.05), BLOOM = (u, v) => hypot(u, v) - 0.14 - 0.03 * cos(atan2(v, u) * 5);
const HEART = [0, -0.95, 0.75, -0.25, 1, 0.2, 0.85, 0.62, 0.5, 0.75, 0.15, 0.6, 0, 0.3, -0.15, 0.6, -0.5, 0.75, -0.85, 0.62, -1, 0.2, -0.75, -0.25];
const heart = (u, v, s) => poly(u / s, v / s, HEART) * s;
const SCRAWL = [-0.5, 0.92, -0.5, 0.66, -0.36, 0.68, -0.38, 0.8, -0.5, 0.78], SCRAWL2 = [-0.24, 0.66, -0.24, 0.84], SCRAWL3 = [-0.1, 0.92, -0.1, 0.68, -0.02, 0.68], SCRAWL4 = [0.08, 0.78, 0.24, 0.8, 0.18, 0.88, 0.08, 0.8, 0.12, 0.68, 0.24, 0.7];
const SCRAWL5 = [-0.08, 0.34, -0.06, 0.52, 0.04, 0.5, 0.06, 0.34, 0.08, 0.5, 0.18, 0.5, 0.2, 0.34], SCRAWL6 = [0.3, 0.44, 0.46, 0.46, 0.4, 0.54, 0.3, 0.46, 0.34, 0.34, 0.46, 0.36];
const CURL = [0.02, 0.62, -0.1, 0.5, 0.06, 0.44, -0.06, 0.28, 0.1, 0.2], WAVE = [-0.5, 0.86, -0.38, 0.98, -0.3, 0.8, -0.18, 0.94, -0.08, 0.78, 0.06, 0.92, 0.14, 0.76, 0.28, 0.88];
const bun = (dress = {}) => (x, y, z) => {
  const ax = abs(x), far = max(ax - 1, abs(y) - 1.03, z - 1.8);
  if (far > 0.3) return far;
  begin();
  const xx = x * x, yy = y * y, q = lerp(sqrt(sqrt(xx * xx + yy * yy)), sqrt(xx + yy), 0.9 * smooth(0.3, 1.3, z)) / 0.99, h = max(z, 0) / 1.45;
  add(smax((sqrt(q * q + h * h) - 1) * 0.86, -z, 0.04), 0);
  if (dist() > 0.6) return dist() - 0.32;
  const front = y < 0 && z < 1.1;
  if (dist() < 0.05) {
    if (dress.sauce) { const e = 1.0 + 0.05 * sin(x * 5 + 1) + 0.04 * sin(y * 7) - z - 0.12 * smooth(-0.3, -0.7, y); if (e < 0) { paint(-1, 5); swell(0.03 * smooth(0, 0.06, -e)); } }
    // Crayon drawings: u runs to the right on each side as you look at it.
    if (dress.ink && z < 1.15) {
      const side = ax > abs(y), u = side ? sign(x) * y : -sign(y) * x;
      if (side && x < 0) {
        const v = -y;
        if (dress.ink === 1) { paint(edge(BLOOM(v + 0.35, z - 0.72), 0.03), 11); paint(edge(disc(v - 0.62, z - 0.62, 0.09, 0.12), 0.03), 9); paint(path(v + 0.1, z - 0.05, CURL, 0.03), 8); paint(path(v * 1.2 - 0.75, z * 1.4 + 0.42, WAVE, 0.045), 10); }
        if (dress.ink === 2) { paint(min(path(v, z, SCRAWL, 0.03), path(v, z, SCRAWL2, 0.03), path(v, z, SCRAWL3, 0.03), path(v, z, SCRAWL4, 0.03), path(v, z, SCRAWL5, 0.03), path(v, z, SCRAWL6, 0.03)), 9); paint(edge(heart(v + 0.45, z - 0.3, 0.17), 0.028), 9); }
        if (dress.ink === 3) { paint(path(v, z, WAVE, 0.03), 11); paint(edge(poly(v + 0.4, z - 0.5, star5), 0.03), 9); paint(poly(v, z - 0.5, star5), 10); paint(max(disc(v - 0.42, z - 0.46, 0.15), -disc(v - 0.5, z - 0.5, 0.13)), 10); }
      } else if (side) {
        if (dress.ink === 1) { paint(edge(disc(y - 0.02, z - 0.78, 0.17, 0.15), 0.032), 9); paint(edge(disc(y - 0.08, z - 1.0, 0.07, 0.05), 0.028), 10); paint(path(y + 0.42, z - 0.02, CURL, 0.032), 9); paint(poly(y - 0.12, z - 0.36, star5), 10); paint(edge(disc(y - 0.52, z - 0.46, 0.09), 0.03), 11); }
        if (dress.ink === 2) { paint(edge(disc(u + 0.35, z - 0.5, 0.16), 0.03), 9); paint(edge(heart(u - 0.25, z - 0.52, 0.2), 0.03), 9); }
        if (dress.ink === 3) { paint(edge(BLOOM(u + 0.3, z - 0.55), 0.03), 11); paint(edge(heart(u - 0.3, z - 0.55, 0.18), 0.03), 9); }
      } else if (y < 0) {
        if (dress.ink === 1) { paint(path(x * 1.1 + 0.62, z * 1.3 + 0.52, WAVE, 0.042), 10); paint(poly(x + 0.08, z - 0.26, star5), 9); paint(edge(BLOOM(x - 0.62, z - 0.26), 0.03), 11); }
        if (dress.ink === 2) paint(min(edge(disc(ax - 0.1, z - 0.35, 0.075, 0.055), 0.026), line(ax, z, 0.02, 0.3, 0.08, 0.2, 0.026)), 9);
        if (dress.ink === 3) { paint(edge(heart(x + 0.62, z - 0.24, 0.24), 0.032), 9); paint(min(edge(disc(ax - 0.1, z - 0.33, 0.075, 0.055), 0.026), line(ax, z, 0.02, 0.3, 0.08, 0.2, 0.026)), 10); paint(edge(heart(x + 0.2, z - 0.15, 0.1), 0.026), 9); paint(edge(disc(x - 0.7, z - 0.28, 0.08), 0.028), 11); }
      } else {
        paint(edge(heart(u + 0.4, z - 0.6, 0.2), 0.03), 9); paint(edge(BLOOM(u - 0.45, z - 0.35), 0.03), dress.ink === 2 ? 9 : 11);
      }
    }
    if (front && dress.blush) paint(disc(ax - 0.54, z - 0.47, 0.2, 0.13), 3);
  }
  // The ears.
  const ey = y + 0.44, ez = z - 1.2, a = ey * 0.8 + ez * 0.6, b = ez * 0.8 - ey * 0.6;
  if (y < 0.1 && z > 0.7) add(egg(ax - 0.27, a, b, 0.27, 0.32, 0.25), 2);
  if (front && dist() < 0.15) {
    const s = dress.sauce || dress.jelly ? 0.035 : 0.045;
    raise(disc(ax - 0.48, z - 0.59, 0.08, 0.08), 0.03, 3, 0.03);
    raise(min(disc(ax - 0.31, z - 0.65, 0.085, 0.105), line(ax, abs(z - 0.64), 0, 0, 0.06, 0.07, 0.034), line(ax, z, 0.61, 0.66, 0.71, 0.69, 0.034), line(ax, z, 0.62, 0.54, 0.74, 0.53, 0.034)), s, 1, 0.03);
  }
  // The tail.
  if (y > 0.4) add(egg(x, y - 0.86, z - 0.72, 0.18, 0.16, 0.18), 4);
  if (z > 1) {
    if (dress.cream) { const t = atan2(y - 0.12, x); add(egg(x, y - 0.12, z - 1.4, 0.33 + 0.025 * cos(t * 7), 0.33 + 0.025 * cos(t * 7), 0.13), 6); add(egg(x, y - 0.12, z - 1.55, 0.13, 0.13, 0.12), 7); }
    if (dress.snow) { melt(egg(x - 0.02, y - 0.02, z - 1.39, 0.24, 0.24, 0.11), 0.03, 6); add(egg(ax - 0.27, y + 0.36, z - 1.38, 0.19, 0.17, 0.11), 6); add(egg(x - 0.28, y - 0.12, z - 1.36, 0.13, 0.12, 0.08), 6); }
    if (dress.wing) { const c = ax * 0.96 + (y - 0.16) * 0.28, w = (y - 0.16) * 0.96 - ax * 0.28; add(egg(c - 0.32, w, z - 1.41 - 0.12 * ax, 0.34, 0.23, 0.07), 8); }
    if (dress.horn) add(limb(ax, y, z, 0.62, -0.34, 1.1, 0.68, -0.38, 1.36, 0.085, 0.02), 9);
    if (dress.halo) { const t = y + 0.1, h = z - 1.6; add(ring(x, t * 0.94 + h * 0.34, h * 0.94 - t * 0.34, 0.27, 0.062), 7); }
  }
  return dist();
};
found('uchuclub-lucky-bun-bun', 'body face ear cheek tail sauce cream cherry wing ink green blue', { ear: 'body', tail: 'body', sauce: 'body', cream: 'body', cherry: 'body', wing: 'body', ink: 'body', green: 'body', blue: 'body' }, bun(), {
  shapes: {
    pudding: { map: bun({ sauce: 1, cream: 1 }), of: (n) => n === 'Pudding' },
    jelly: { map: bun({ cream: 1, jelly: 1 }), of: (n) => n.includes('Jelly') },
    snow: { map: bun({ snow: 1 }), of: (n) => n === 'Deep Frost' || n === 'Snowcap' },
    doodles: { map: bun({ ink: 1 }), of: (n) => n === 'Doodles' },
    boo: { map: bun({ wing: 1, blush: 1 }), of: (n) => n === 'Twinkle Boo' },
    bite: { map: bun({ wing: 1, horn: 1, ink: 2 }), of: (n) => n === 'Bite Me' },
    cupid: { map: bun({ wing: 1, halo: 1, ink: 3, blush: 1 }), of: (n) => n === 'Cupid' },
  },
  list: [
    ['Clover', { body: { c: '#f1efe4', matte: true }, face: '#3a2a22', cheek: '#eecbb0', tail: '#b4c63c' }],
    ['Pudding', { body: '#fbdc8c', face: '#5a2c18', cheek: '#ffe35a', ear: '#7d3a16', tail: '#7d3a16', sauce: '#a3541f', cream: '#f0ead2', cherry: '#f0602c' }],
    ['Doodles', { body: { c: '#f6ecdc', matte: true }, face: '#c096cc', cheek: '#f0b088', ear: '#f4d0b2', tail: '#c8a0d8', ink: '#eea03c', green: '#bfd23c', blue: '#96d6e0', wing: '#f2b8b4' }],
    ['Twinkle Boo', { body: { c: '#e4cfe8', matte: true }, face: '#9fd8b4', cheek: '#f3b09c', ear: '#f5cdba', wing: { c: '#b45ac8', clear: 0.3 }, tail: '#b45ac8' }],
    ['Deep Frost', { body: { c: '#4cc6da', clear: 0.25 }, face: '#0a86c4', cheek: '#ecd4cc', ear: '#74d2e0', cream: '#f1f1ee', tail: '#0a7ab0' }],
    ['Snowcap', { body: { c: '#c2e6ea', clear: 0.25 }, face: '#0f92d2', cheek: '#f0d6cc', ear: '#a9dce4', cream: '#f4f4f1', tail: '#0a8ac0' }],
    ['Bite Me', { body: { c: '#f6d6bf', matte: true }, face: '#4a2624', cheek: '#f0703a', ear: '#f7bd86', tail: '#ea4a3c', wing: '#a5242a', ink: '#ec7a3c' }],
    ['Cupid', { body: { c: '#f3ebdd', matte: true }, face: '#6ab9cc', cheek: '#f4b79c', ear: '#f2d6c0', tail: '#5cb0cc', wing: { c: '#efeada', clear: 0.4, flake: '#ffffff', density: 0.12 }, cherry: '#f0cb4e', ink: '#f09a80', green: '#eecb52', blue: '#94d0d6' }],
    ['Kyoho Jelly', { body: { c: '#cba4dc', clear: 0.4 }, face: '#5a2320', cheek: '#ecd6ee', ear: '#f0e6f0', cream: '#f2eef0', cherry: '#ec4a2a', tail: '#f0e6f0' }],
    ['Sakura Jelly', { body: { c: '#f0bba4', clear: 0.4 }, face: '#5a2320', cheek: '#f8ddd0', ear: '#f6e4da', cream: '#f4eee8', cherry: '#ec4a2a', tail: '#f6e4da' }],
    ['Shine Muscat Jelly', { body: { c: '#c6ca26', clear: 0.4 }, face: '#5a2320', cheek: '#e9ea9c', ear: '#f0f0d4', cream: '#f2f0e4', cherry: '#ec4a2a', tail: '#f0f0d4' }],
    ['Blue Hawaii Jelly', { body: { c: '#9adfe6', clear: 0.4 }, face: '#5a2320', cheek: '#d9f2f2', ear: '#e4f4f4', cream: '#eef4f2', cherry: '#ec4a2a', tail: '#e4f4f4' }],
  ],
});

// --- Vkeycaps: Owly ------------------------------------------------------
// A feathered owl as wide as its key. The big head sits on a ball bearing and turns, here a little to its left: ear tufts, a heavy brow
// that runs down to the beak, and round eyes. Body and head are laid with pointed feathers all over.
const feathers = (u, v, w, h) => { const row = floor(v / h), f = v / h - row; let a = u / w + (row & 1) * 0.5; a = abs(a - round(a)) * 2; const lip = f - 0.62 * a; return lip < 0 ? 0.55 + lip * 0.5 : 1 - lip * 0.9; };
found('vkeycaps-owly', 'body head eye pupil rim beak', { head: 'body', eye: 'body', pupil: 'rim', beak: 'rim' }, (x, y, z) => {
  const far = max(abs(x) - 1.08, abs(y) - 1.12, z - 1.84);
  if (far > 0.3) return far;
  begin();
  const xx = x * x, yy = y * y, q = sqrt(sqrt(xx * xx + yy * yy));
  add(smax(smax(q - 0.99 + 0.07 * clamp(z / 0.8), z - 0.72, 0.16), -z, 0.04) * 0.92, 0);
  if (abs(dist()) < 0.1 && z < 0.8) swell(0.065 * (feathers(atan2(y, x), z, PI / 13, 0.21) - 0.45));
  const c = 0.92, s = 0.39, p = x * c + y * s, w = y * c - x * s, ap = abs(p), h = z - 0.8;
  const ball1 = sqrt(xx + yy + h * h) - 1.16;
  if (ball1 > 0.2) add(ball1, 1);
  else if (z > 0.4) {
    let d = smax(egg(p, w, h, 0.95 - 0.1 * clamp(h), 0.93 - 0.08 * clamp(h), 0.88) * 0.95, 0.62 - z, 0.2);
    d = smin(d, limb(ap, w, z, 0.34, 0.02, 1.34, 0.56, -0.1, 1.77, 0.26, 0.06), 0.14);
    d = smin(d, limb(ap, w, z, 0.05, -0.9, 1.02, 0.54, -0.42, 1.44, 0.07, 0.13), 0.14);
    d = smax(d, -egg(ap - 0.38, w + 0.98, z - 0.94, 0.27, 0.22, 0.24), 0.08);
    if (abs(d) < 0.12) {
      // They run away from the beak, over the crown and round the cheeks.
      const up = h * 0.91 + w * 0.42, from = atan2(hypot(p, up), h * 0.42 - w * 0.91);
      if (from > 0.3) d -= 0.06 * smooth(0.3, 0.8, from) * (feathers(atan2(up, p), -from * 0.9, PI / 9, 0.2) - 0.45);
    }
    add(d, 1);
    if (w < -0.4) {
      const u = ap - 0.38, v = z - 0.95, r = hypot(u, v);
      if (r < 0.3) { add(egg(u, w + 0.72, v, 0.2, 0.17, 0.2), 4); paint(max(r - 0.165, w), 2); paint(max(hypot(u + 0.02, v) - 0.085, w), 3); }
      add(limb(p, w, z, 0, -0.9, 0.98, 0, -1.02, 0.74, 0.1, 0.045), 5);
    }
  }
  return dist();
}, { step: 0.7, list: [
  ['Dark blue #44', { body: '#3c5a9c', eye: '#e8a428', rim: '#1e2030' }],
  ['White #36', { body: { c: '#f0ece2', matte: true }, rim: '#26262b', pupil: '#f0ece2', eye: '#f0ece2' }],
  ['Purple #53', { body: '#7a62cc', rim: '#2c2450' }],
  ['Blue #79', { body: { c: '#2f6be0', matte: true }, rim: '#142a66' }],
  ['Black #78', { body: '#4a4a48', rim: '#1e1e20' }],
  ['Black #61', { body: '#3a3a40', eye: '#e8b43c', rim: '#1a1a1e' }],
  ['Green #25', { body: { c: '#2fc39a', matte: true }, rim: '#0e5a48' }],
] });

// --- Werewolf Keycaps: Fuzzles -------------------------------------------
// A shaggy little monster filling a domed key: three tufts of hair along the back, two bead eyes, ribbed ears low on the sides, and a
// fringe that ends in three locks over a skirt of long strands. Rudolph has a red nose as well.
const fringe = (a) => (a < 0.64 ? -0.37 + 0.24 * abs((a < 0.21 ? a : a - 0.42) / 0.21) ** 2.2 + (a > 0.5 ? (a - 0.5) * 0.4 : 0) : -0.02 - 0.25 * (a - 0.64));
found('werewolf-fuzzles', 'body hair eye ear nose', { hair: 'body', ear: 'eye', nose: 'hair' }, (x, y, z) => {
  const ax = abs(x), far = max(ax - 1.12, abs(y) - 1.12, z - 1.5);
  if (far > 0.3) return far;
  begin();
  const Y = y - 0.13 * z, xx = x * x, yy = Y * Y, q = lerp(sqrt(sqrt(xx * xx + yy * yy)), sqrt(xx + yy), 0.4 * smooth(0.3, 1.2, z)), h = max(z, 0) / 1.28;
  add(smax((sqrt(q * q + h * h) - 1) * 0.86, -z, 0.04), 0);
  if (dist() > 0.7) return dist() - 0.4;
  // The tufts.
  if (y > 0) melt(min(egg(x, y - 0.66, z - 0.92, 0.27, 0.4, 0.42), egg(ax - 0.6, y - 0.66, z - 0.8, 0.27, 0.36, 0.38)), 0.12, 0);
  if (dist() < 0.12) {
    const d = (fringe(ax) - y) * 0.5, a = atan2(x, 0.3 - y), hair = d < 0 && z > 0.2;
    if (d > 0 || z < 0.2) {
      const s = abs(sin(a * 6.5 + PI / 2 + 0.4 * sin(z * 5)));
      swell(-0.09 * (1 - smooth(0, 0.5, s)) * smooth(0.0, 0.1, z < 0.2 ? 1 : d + 0.02));
    }
    if (z > 0.2) swell(0.065 * smooth(0.03, -0.03, d));
    if (hair) paint(-1, 1);
  }
  if (abs(y - 0.42) < 0.5) {
    const u = y - 0.36, o = (ax - 0.9) * 0.8 + (z - 0.72) * 0.6, v = (z - 0.72) * 0.8 - (ax - 0.9) * 0.6;
    add(egg(u, v, o, 0.31, 0.3, 0.14), 3);
    if (o > 0) carve(egg(u + 0.02, abs(every(v + 0.02, 3, 0.15)), o - 0.15, 0.15, 0.035, 0.09), 0.03, 3);
  }
  add(ball(ax - 0.28, y - 0.29, z - 1.255, 0.14), 2);
  paint(max(disc(x, y - 0.03, 0.09), 0.9 - z), 4);
  return dist();
}, { step: 0.75, list: [
  ['Dypsy', { body: { c: '#44678f', matte: true }, eye: '#c4e2ee', ear: '#f2b91e' }],
  ['Rudolph', { body: { c: '#a97c42', matte: true }, eye: '#26262b', ear: '#75401f', nose: '#c84a44' }],
  ['DarkHammer', { body: { c: '#4a4664', matte: true }, eye: '#6cd8b6' }],
  ['Scarlet', { body: { c: '#33383b', matte: true }, eye: '#e23a2c' }],
  ['Bumblebee', { body: { c: '#33383b', matte: true }, eye: '#e6c81e' }],
  ['Violet', { body: { c: '#33383b', matte: true }, eye: '#7c4c9c' }],
  ['Cthulhu', { body: { c: '#3a3a3a', matte: true }, hair: { c: '#279a80', clear: 0.3 }, eye: glows('#7fdccb', '#2fe0ea'), ear: glows('#d3e2d2', '#2fe0ea') }],
  ['Black and blue', { body: { c: '#33383b', matte: true }, eye: '#2cb2e4' }],
  ['Black and green', { body: { c: '#33383b', matte: true }, eye: '#36b45c' }],
  ['Black and white', { body: { c: '#33383b', matte: true }, eye: '#e6eaec' }],
] });

// --- WinterWinds / Defect: Fist ------------------------------------------
// A clenched fist on a key: four fat fingers curled over the front, and the thumb laid across below them from the right, sticking out
// over the edge of the key.
found('winterwinds-defect-fist', 'body fist nail', { fist: 'body', nail: 'fist' }, (x, y, z) => {
  const far = max(abs(x) - 1.17, abs(y) - 1.13, z - 1.58);
  if (far > 0.3) return far;
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0, 0.8), 0);
  // The back of the hand, then the fingers.
  add(egg(x - 0.07, y - 0.22, z - 0.84, 0.86, 0.68, 0.46), 1);
  if (x - 0.1 > -dist()) melt(egg(x - 0.62, y - 0.05, z - 0.68, 0.42, 0.62, 0.3), 0.12, 1);
  for (let i = 0; i < 4; i++) {
    const c = [-0.53, -0.14, 0.27, 0.67][i], t = [1.13, 1.27, 1.32, 1.21][i], f = [0.6, 0.52, 0.52, 0.6][i], r = [0.2, 0.22, 0.225, 0.21][i];
    if (max(abs(x - c) - r, 0.36 - z, y - 0.7) > dist() + 0.05) continue;
    const o = smin(limb(x, y, z, c, 0.42, t - 0.16, c, -0.2, t + 0.03, r), limb(x, y, z, c, -0.2, t + 0.03, c, -0.56, t - 0.12, r), 0.14);
    melt(smin(o, limb(x, y, z, c, -0.56, t - 0.12, c, -0.7, f, r * 1.04, r * 0.94), 0.14), 0.04, 1);
  }
  // The thumb and its nail.
  if (max(z - 0.92, y - 0.4, -0.2 - x) > dist() + 0.1) return dist();
  const d = smin(smin(limb(x, y, z, 0.86, 0.15, 0.66, 0.93, -0.5, 0.52, 0.22, 0.23), limb(x, y, z, 0.93, -0.5, 0.52, 0.6, -0.84, 0.42, 0.23, 0.22), 0.14), limb(x, y, z, 0.6, -0.84, 0.42, 0.04, -0.9, 0.38, 0.22, 0.21), 0.12);
  melt(d, 0.05, 1);
  if (d < 0.1 && y < -0.9 && x < 0.4) { const e = rect(x - 0.08, z - 0.43, 0.14, 0.1, 0.06); swell(0.035 * smooth(0.03, -0.03, e)); if (e < 0) paint(-1, 2); }
  return dist();
}, { step: 0.9, list: [
  ['Red', { body: { c: '#742c2e', matte: true }, fist: { c: '#b43c3c', matte: true }, nail: { c: '#c24e4c', matte: true } }],
  ['White on purple', { body: '#8d78b8', fist: { c: '#efe9da', matte: true }, nail: { c: '#f4f0e6', matte: true } }],
] });

// --- War of Betrayal: KIRA -----------------------------------------------
// A soldier in an armoured mask, looking up from the key: a riveted helmet band over the brow, narrow slanted lenses, a wedge of a snout
// and a filter can on either side of it. The caps of 2017 have the lower half of the mask in a second color.
const LENS = [0.12, 0.26, 0.67, 0.41, 0.67, 0.14, 0.56, 0, 0.3, 0, 0.12, 0.13], JAW = [-0.1, -0.16, 0.12, -0.16, 0.2, -0.25, 0.72, -0.25, 0.86, -0.39, 0.82, -0.67, 0.62, -0.9, 0.25, -0.98, -0.1, -0.98];
const SNOUT = [-0.1, -0.15, 0.14, -0.15, 0.1, -0.4, 0.26, -1, -0.1, -1], SLOT = [-0.1, -0.42, 0.045, -0.42, 0.13, -0.9, -0.1, -0.9];
found('war-of-betrayal-kira', 'body mask lens can band', { mask: 'body', can: 'mask', band: 'body' }, (x, y, z) => {
  begin();
  const ax = abs(x), t = z / 1.4, w = 1 - 0.17 * t, qx = ax - w + 0.12, qy = abs(y - 0.05 * t) - w + 0.12;
  const side = (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - 0.12) * 0.95, H = (z - (1.13 + 0.42 * y - 0.13 * x * x)) * 0.92;
  if (max(side, H) > 0.7) return max(side, H) - 0.35;
  add(smax(smax(side, H, 0.08), -z, 0.04), 0);
  if (z > 0.35) {
    // The helmet band.
    add(smax(smax(side - 0.01, H - 0.17, 0.09), 0.44 - 0.1 * x * x - y, 0.05), 4);
    if (y > 0.4) for (const v of [0.56, 0.78]) add(egg(ax - 0.6, y - v, H - 0.17, 0.055, 0.055, 0.05), 4);
    if (y < 0.55 && y > -0.35) {
      const e = poly(ax, y, LENS);
      add(smax(smax(e - 0.09, H - 0.07, 0.04), side, 0.04), 0);
      carve(max(e, -H - 0.02), 0.02, 2);
      add(limb(x, y, H, 0, 0.3, 0.02, 0, -0.1, 0.1, 0.05, 0.08), 0);
    }
    // Ear pieces.
    add(smax(egg(y - 0.06, z - 0.88, side, 0.32, 0.3, 0.13), -abs(y - 0.06 + (z - 0.88) * 0.3) + 0.02, 0.03), 0);
    if (y < 0.1) {
      add(smax(smax(poly(ax, y, JAW), H - 0.13, 0.06), -H - 0.12, 0.05), 1);
      add(smax(smax(poly(ax, y, SNOUT), H - 0.25 - 0.05 * smooth(-0.45, -0.2, y), 0.05), -H - 0.1, 0.05), 1);
      carve(max(poly(ax, y, SLOT), 0.2 - H), 0.03, 1);
      // The cans, tipped outwards.
      const c = 0.93, s = 0.37, a = (ax - 0.55) * c - (H - 0.1) * s, n = (H - 0.1) * c + (ax - 0.55) * s, r = hypot(a, y + 0.57);
      add(smax(r - 0.27 + 0.16 * n, abs(n - 0.08) - 0.26, 0.05), 3);
      carve(max(abs(r - 0.15) - 0.024, 0.29 - n), 0.02, 3);
    }
  }
  return dist();
}, { step: 0.75, list: [
  ['HyperFuse purple and white', { body: { c: '#6b45a4', matte: true }, mask: { c: '#e4e4dc', matte: true }, lens: '#1cb8c4' }],
  ['HyperFuse teal and purple', { body: { c: '#1eb0c0', matte: true }, mask: { c: '#54398a', matte: true }, lens: '#a06ccc' }],
  ['HyperFuse white and teal', { body: { c: '#ebe9e2', matte: true }, mask: { c: '#1ea6b8', matte: true }, lens: '#1cb8c4' }],
  ['HyperFuse purple', { body: { c: '#7a3c96', matte: true }, lens: '#124a4c' }],
  ['HyperFuse teal', { body: { c: '#1ea6b8', matte: true }, lens: '#3a2048' }],
  ['HyperFuse white', { body: { c: '#efede6', matte: true }, lens: '#11666a' }],
  ['Weathered red', { body: { c: ['#5c3432', '#8a6460'], mix: 'marble', scale: 0.5, matte: true }, lens: '#2a2a30', can: '#b0a29c', band: { c: ['#8e7472', '#6a4a48'], mix: 'marble', scale: 0.4, matte: true } }],
  ['Weathered green', { body: { c: ['#444a2e', '#808468'], mix: 'marble', scale: 0.5, matte: true }, lens: '#2a2a30', can: '#b0ae9a', band: { c: ['#8c8c76', '#666a4c'], mix: 'marble', scale: 0.4, matte: true } }],
  ['Clear teal', { body: { c: '#2cc4c8', clear: 0.5, flake: '#1c3c50', density: 0.08 }, lens: { c: '#6adce0', clear: 0.5 } }],
  ['Clear purple', { body: { c: '#a878e0', clear: 0.5, flake: '#4a2a70', density: 0.08 }, lens: { c: '#caa4f0', clear: 0.5 } }],
] });

// --- widdlekitty caps: Polysplat Red -------------------------------------
// A plain key with very round edges and a scooped top. The clean one is red above, with a thin yellow and green band, and light blue
// below; on the dirty one the red has run down the sides and left bare, purplish patches, and there is a yellow spot on the top.
const splat = (dirty) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.63, 0.15, 0.075, 1.14), 0);
  if (dist() > 0.05) return dist();
  if (z > 0.98) { if (dirty) { const [u, v] = spun(x, y, 35, 0.2, 0.28); paint(disc(u, v, 0.26, 0.13), 1); } return dist(); }
  const front = abs(y - 0.04 * z) > abs(x), u = front ? x : y, low = u * u * 0.05;
  if (!dirty) { paint(z - 0.69 + low, 1); paint(z - 0.58 + low, 2); paint(z - 0.48 + low, 3); return dist(); }
  // Where the blue starts, side by side: it reaches up in arches between the runs.
  const at = front ? [0.08] : x > 0 ? [-0.36, 0.38] : [0.05], wide1 = 0.19;
  let near = 9;
  for (const a of at) near = min(near, abs(u - a) - wide1);
  const arch = 0.74 - 0.1 * smooth(0.25, 0, near) - 0.5 * smooth(0.06, -0.06, near) - 0.06 * u;
  paint(z - arch, 1); paint(z - arch + 0.09, 2); paint(z - arch + 0.15, 3);
  if (front || x > 0) paint(smax(near, abs(z - (front ? 0.42 : 0.38)) - 0.27, 0.06), 4);
  else { paint(smax(near + 0.05, 0.2 - z, 0.05), 2); }
  if (x > 0 && !front) paint(disc(y - 0.28, z - 0.82, 0.12, 0.09), 1);
  return dist();
};
found('widdlekitty-polysplat-red', 'body yellow green blue bare', {}, splat(false), { shapes: { dirty: { map: splat(true), of: (n) => n.includes('dirty') } }, list: [
  ['Polysplat Red, clean', { body: '#bc1008', yellow: '#f0c010', green: '#a8bc20', blue: '#6cb8e4' }],
  ['Polysplat Red, dirty', { body: '#bc1008', yellow: '#f0c010', green: '#a8bc20', blue: '#6cb8e4', bare: '#8a5a80' }],
] });
