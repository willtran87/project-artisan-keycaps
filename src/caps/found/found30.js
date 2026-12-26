// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, smax, smin, smooth, ball, egg, box, limb, slab, cap, scales, tube } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { long } from '../wide/wide.js';
import { metal, raised, flat, path, edge, disc, line, poly, anod } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sign, PI } = Math;

// --- Dragon Key: Dragon Warden ---------------------------------------------------------------------------
// An egg on four claws, open: a small dragon with a crest of flames sits in a hoard of gems, and the lid leans back behind it.

const WARDEN_GEM = [-0.68, 0.12, 0.13, -0.7, -0.14, 0.13, -0.6, -0.38, 0.15, -0.4, -0.56, 0.13, -0.17, -0.66, 0.13, 0.08, -0.68, 0.14, 0.33, -0.6, 0.14, 0.54, -0.45, 0.14, 0.67, -0.2, 0.18, 0.63, 0.12, 0.2, -0.58, 0.36, 0.13, 0.48, 0.42, 0.13, -0.48, -0.14, 0.1, -0.2, -0.46, 0.1, 0.14, -0.49, 0.1, 0.46, -0.24, 0.1];
const warden = (...c) => ({ c, mix: 'marble', metal: true, satin: true });
const WARDEN_CLAW = [0.67, 0.74, 0.22, 0.25, 0.65, 0.78, 0.44, 0.15, 0.6, 0.82, 0.7, 0.02], WARDEN_LEAN = 0.42, WARDEN_UP = 0.5;
found('dragon-warden', 'body inside claw gem moss bed drake crest horn belly eye face', { inside: 'body', claw: 'body', moss: 'gem', bed: 'gem', crest: 'horn', horn: 'crest', belly: 'drake', eye: 'horn', face: 'drake' }, (x, y, z) => {
  const ax = abs(x), r = hypot(x, y);
  begin();
  // The lower half of the egg, square at the foot and round at its rolled rim.
  if (z > 1) add(z - 0.72, 0);
  else {
    const n = 4 - 1.9 * clamp(z / 0.55), s = (ax ** n + abs(y) ** n) ** (1 / n), a = atan2(y, x);
    add(smax(smax((s - 0.88 - 0.09 * smooth(0, 0.5, z)) * 0.85, z - 0.6, 0.05), -z, 0.04), 0);
    if (r < 0.9) carve(max(r - 0.8, 0.46 - z + 0.035 * sin(15 * x) * sin(15 * y)), 0.03, 5);
    melt((hypot(r - 0.9, z - 0.6) - 0.095 - 0.014 * sin(a * 7 + 9 * (z - 0.6))) * 0.85, 0.04, 0);
    const c = tube(ax, abs(y), z, WARDEN_CLAW);
    add(c, 2);
    if (z > 0.8) add(z - 0.74, 3);
    else if (r < 0.95 && z > 0.3) for (let i = 0; i < WARDEN_GEM.length; i += 3) {
      const g = WARDEN_GEM[i + 2], p = x - WARDEN_GEM[i], q = y - WARDEN_GEM[i + 1], h = z - 0.5;
      if (abs(p) + abs(q) > 0.5) continue;
      const u = abs(p * cos(i) + q * sin(i)), v = abs(q * cos(i) - p * sin(i)), w = abs(h);
      add((max(u + 0.5 * v, v + 0.5 * w, w + 0.5 * u) - g * 1.12) * 0.8, i % 2 ? 4 : 3);
    }
  }
  // The dragon.
  const near = box(x, y - 0.08, z - 1, 0.8, 0.5, 0.65);
  if (near > 0.1) add(near, 6);
  else {
    const e = egg(x, y - 0.08, z - 0.66, 0.35, 0.33, 0.36);
    add(e, e < dist() && ax < 0.2 && y < -0.06 ? 9 : 6);
    add(min(limb(ax, y, z, 0.3, 0.02, 0.84, 0.41, -0.2, 0.7, 0.13, 0.12), limb(ax, y, z, 0.41, -0.2, 0.7, 0.19, -0.35, 0.68, 0.12, 0.085)), 6);
    add(smax(poly(ax, z, [0.2, 0.96, 0.52, 1.08, 0.78, 0.94, 0.72, 0.76, 0.58, 0.8, 0.5, 0.66, 0.36, 0.76, 0.2, 0.62]), abs(y - 0.3 - 0.25 * ax + 0.4 * (z - 0.9)) - 0.04, 0.03), 6);
    melt(egg(x, y - 0.02, z - 1.02, 0.33, 0.29, 0.25), 0.05, 11);
    melt(egg(x, y + 0.27, z - 0.93, 0.17, 0.13, 0.1), 0.06, 11);
    add(egg(ax - 0.18, y + 0.26 - 0.3 * ax, z - 1.06 - 0.4 * (ax - 0.18), 0.14, 0.09, 0.075), 10);
    add(limb(ax, y, z, 0.03, -0.27, 1.12, 0.38, -0.08, 1.24, 0.045, 0.03), 6);
    let c = min(limb(x, y, z, 0, -0.28, 1.16, 0, -0.16, 1.34, 0.07, 0.115), limb(x, y, z, 0, -0.16, 1.34, 0, 0.1, 1.6, 0.115, 0.015));
    c = min(c, limb(ax, y, z, 0.13, -0.14, 1.2, 0.17, 0.0, 1.37, 0.08, 0.09), limb(ax, y, z, 0.17, 0, 1.37, 0.11, 0.2, 1.57, 0.09, 0.015), limb(ax, y, z, 0.1, 0.12, 1.2, 0.2, 0.26, 1.42, 0.14, 0.02));
    add(c, 7);
    add(tube(ax, y, z, [0.27, -0.12, 1.15, 0.055, 0.42, -0.14, 1.26, 0.07, 0.46, -0.08, 1.4, 0.055, 0.4, 0.0, 1.58, 0.015]), 8);
  }
  // The lid, hinged at the back.
  if (y < 0.3) add(0.62 - y, 0);
  else {
    const s = sin(WARDEN_LEAN), c = cos(WARDEN_LEAN), Y = y - 0.7 - WARDEN_UP * s, Z = z - 0.68 - WARDEN_UP * c, up = Y * s + Z * c, out = Z * s - Y * c;
    const shell = smax(egg(x, up, out, 0.91, WARDEN_UP + 0.02, 0.33), out, 0.04);
    if (shell < 0.3) {
      const cut = egg(x, up, out, 0.79, WARDEN_UP - 0.09, 0.25), d = smax(shell, -cut, 0.03);
      add(d, cut < 0.03 && out < 0.05 ? 1 : 0);
    } else add(shell, 0);
  }
  return dist();
}, { step: 0.75, list: [
  ['Twilight ember', { body: warden('#4a4560', '#5c5468', '#8a6f52'), inside: anod('#5a4a9c'), claw: anod('#8d7458'), gem: '#9a58b8', bed: '#4a2c5c', drake: '#6a4450', crest: '#e0509a', belly: '#9a4a40', eye: '#f0602c' }],
  ['Crimson Bloom', { body: warden('#5a4560', '#6e5468', '#7a6272'), inside: anod('#7a3f8c'), claw: anod('#8a6a86'), gem: '#d2365e', bed: '#6a1a30', drake: '#5a3a48', crest: '#ee3f52', belly: '#c8505a', eye: '#ff5a48' }],
  ['Ember tyrant', { body: warden('#4a3a34', '#5e4636', '#8a4a30'), inside: anod('#a05a2c'), claw: anod('#8a5a48'), gem: '#a8443a', bed: '#4a1c1c', drake: '#5a4048', crest: '#8a3a66', belly: '#7a4440', eye: '#f04a30' }],
  ['Emerald bloom', { body: warden('#5c5c4c', '#7a745c', '#4a5a54'), inside: anod('#3f7878'), claw: anod('#8a8894'), gem: '#3f9a4a', bed: '#1e4a28', drake: '#5e5648', crest: '#52c468', belly: '#7a7048', eye: '#c8e040' }],
  ['Frostborn ember', { body: { c: ['#8fd0f0', '#b8e2f4', '#e6eef0'], mix: 'marble' }, inside: anod('#b4ccd2'), claw: '#7a4a42', gem: '#7a3f34', moss: '#f0eeea', bed: '#5a3028', drake: '#5cb4e4', face: '#f0f0ee', crest: '#dceaf2', horn: '#e87a34', belly: '#eef0f0', eye: '#ff8a20' }],
  ['Golden hoardling', { body: warden('#e89c30', '#f0ae40', '#d88424'), inside: anod('#d87a1c'), claw: anod('#f0a84c'), gem: '#f2a040', bed: '#c06818', drake: '#d8742c', face: '#d8ccca', crest: '#d4ccd2', horn: '#e8862c', belly: '#d2c4c6', eye: '#ffd028' }],
  ['Lapis warden', { body: warden('#4a5072', '#5c6488', '#7a7c92'), inside: anod('#2c4690'), claw: anod('#7c7490'), gem: '#3a78d0', bed: '#1a2e6a', drake: '#55485a', crest: '#4a5cac', belly: '#6a5248', eye: '#3a8cf0' }],
  ['Verdant guardian', { body: warden('#c09a2c', '#d0a838', '#a88424'), inside: anod('#d0901c'), claw: anod('#d0a040'), gem: '#76809a', moss: '#6cb428', bed: '#3a5a22', drake: '#3f8a34', crest: '#3c9a3a', horn: '#e0a42c', belly: '#c89c34', eye: '#f0c020' }],
  ['Red with moss', { body: warden('#9a3424', '#b0442c', '#7c2a20'), inside: anod('#b0501c'), claw: anod('#a8482c'), gem: '#8a5230', moss: '#74c02c', bed: '#4a2418', drake: '#c43a24', crest: '#a82a22', horn: '#eee2c4', belly: '#e0703c', eye: '#3cb4c4' }],
  ['Red and gold', { body: warden('#d88a2c', '#c86a24', '#e8a43c'), inside: anod('#c86018'), claw: anod('#b8502c'), gem: '#e09a34', bed: '#8a4a18', drake: '#a83428', crest: '#c8382a', horn: '#f0ece6', belly: '#c04c30', eye: '#f0c43c' }],
  ['Bronze and gold', { body: warden('#6a5c40', '#8a7440', '#4e4434'), inside: anod('#a8842c'), claw: anod('#b08a58'), gem: '#c08030', bed: '#5a3818', drake: '#5e4c5c', crest: '#8a6a4c', horn: '#cc9640', belly: '#8a6440', eye: '#f09028' }],
] });

// --- Dragon Key: Aegis Talon ------------------------------------------------------------------------------
// A bird of prey in armor: a feathered face with a big hooked beak under a visor that comes to a point, an eagle on top of the
// helmet, one on the breastplate and a round seal on each shoulder, cloth wound round the neck.
const TALON_TOP = [0, -0.14, 0.72, 0.36, 0.74, 0.46, 0.48, 0.74, -0.48, 0.74, -0.74, 0.46, -0.72, 0.36], TALON_CHEEK = [0.36, 1.46, -0.16, 0.98, -0.42, 0.6, -0.2, 0.5, 0.6, 0.5, 0.66, 1.4];
const TALON_LEG = [0.74, 0.36, 1.46, 0.075, 0.83, 0.1, 1.2, 0.07, 0.87, -0.12, 0.92, 0.07, 0.86, -0.36, 0.62, 0.065], TALON_LEG2 = [0.78, 0.46, 1.42, 0.07, 0.9, 0.36, 1.1, 0.065, 0.95, 0.12, 0.8, 0.065, 0.88, -0.34, 0.6, 0.06];
const TALON_LOOP = [0.93, -0.55, 0.56, 0.055, 0.94, -0.16, 0.6, 0.055, 0.98, -0.06, 0.46, 0.055, 1.0, -0.28, 0.22, 0.05], TALON_FOOT = [0.5, -0.99, 0.3, 0.05, 0.72, -0.99, 0.16, 0.055, 0.96, -0.86, 0.16, 0.055, 1.0, -0.62, 0.24, 0.05];
const TALON_CHEST = [-0.52, 0.64, 0.52, 0.64, 0.4, 0.26, 0.2, 0.18, -0.2, 0.18, -0.4, 0.26], TALON_BIRD = [0, 0.09, 0.08, 0.0, 0.3, 0.16, 0.24, -0.02, 0.1, -0.09, 0.06, -0.18, 0, -0.14];
found('dragon-aegis-talon-silver-falcon', 'body frame cloth feather beak eye pupil crest seal bird', { bird: 'frame', seal: 'cloth', crest: 'cloth' }, (x, y, z) => {
  const ax = abs(x), far = box(x, y, z - 0.78, 1.02, 1.04, 0.8, 0.2);
  begin();
  if (far > 0.12) return far;
  add(cap(x, y, z, 0.8, 0.1, 0, 0.72), 0);
  // Cloth in folds round the neck.
  const n = (ax ** 4 + abs(y + 0.02) ** 4) ** 0.25;
  add((hypot(n - 0.8, (z - 0.56 + 0.32 * smooth(-0.3, -0.75, y) * smooth(0.95, 0.6, ax)) * 0.8) - 0.17 - 0.03 * sin(z * 26 + 3 * sin(x * 3 + y * 4))) * 0.8, 2);
  // Head: feathers lie outwards from the beak.
  const head = max(egg(x, y - 0.02, z - 0.72, 0.82, 0.86, 0.66), y - 0.5);
  if (head < 0.08) { const v = (z - 1.05) * 0.75 + (y + 0.35) * 0.65; add(head - 0.05 * scales(atan2(x, v) * 2.6, -hypot(x, v), 0.62, 0.19) + 0.03, 3); } else add(head - 0.02, 3);
  if (y < 0.1 && z > 0.7 && ax < 0.75) {
    carve(egg(ax - 0.4, y + 0.5, z - 1.16, 0.19, 0.15, 0.13), 0.05, 6);
    const e = egg(ax - 0.4, y + 0.38, z - 1.1, 0.16, 0.12, 0.13), look = hypot(ax - 0.38, (y + 0.44) * 0.7 - (z - 1.14) * 0.7);
    add(e, e < dist() && look < 0.06 ? 6 : 5);
    melt(limb(ax, y, z, 0.2, -0.3, 1.29, 0.6, -0.16, 1.22, 0.02, 0.05), 0.16, 3);
    const bill = min(tube(ax, y, z, [0.03, -0.24, 1.3, 0.18, 0.03, -0.54, 1.28, 0.21, 0.01, -0.76, 1.12, 0.15, 0, -0.85, 0.88, 0.03]), limb(ax, y, z, 0.05, -0.6, 1.04, 0.31, -0.52, 1.0, 0.12, 0.05));
    add(bill, 4);
    paint(max(hypot(y + 0.5, z - 1.2) - 0.045, 0.14 - ax), 6);
    if (bill <= dist()) paint(max(abs(z - 1.045 - 0.06 * ax) - 0.018, 0.1 - ax, y + 0.4), 6);
  }
  // Helmet: a flat top that comes to a point over the beak, framed cheeks.
  if (z > 0.3) {
    const top = z > 0.8 || y > 0 ? poly(x, y, TALON_TOP) : 1, high = 1.47 + 0.06 * ax, t = max(top - 0.1 * clamp((high - z) / 0.9), 0.3 - z);
    add(smax(t, z - high + 0.05, 0.04), 0);
    add(smax(abs(top) - 0.075, abs(z - high + 0.06) - 0.09, 0.05), 1);
    if (ax > 0.5) add(smax(poly(y, z, TALON_CHEEK), abs(ax - 0.8 + 0.13 * (z - 0.9)) - 0.07, 0.03), 0);
    if (ax > 0.5) add(min(tube(ax, y, z, TALON_LEG), tube(ax, y, z, TALON_LEG2)), 1);
    if (z > 1.35 && ax < 0.45) add(smax(poly(ax * 0.92, (y - 0.34) * 0.92, TALON_BIRD), abs(z - 1.47) - 0.05, 0.04), 7);
    add(egg(x, y - 0.35, z - 1.5, 0.09, 0.15, 0.08), 7);
  }
  // Breastplate, shoulder seals and the bands below them.
  if (y < -0.3 && z < 0.9) {
    const f = y + 0.96 - 0.3 * (z - 0.3), p = poly(x, z, TALON_CHEST);
    add(smax(p, abs(f - 0.06) - 0.06, 0.02), 0);
    add(smax(abs(p) - 0.055, abs(f - 0.02) - 0.07, 0.04), 1);
    add(smax(poly(ax, z - 0.42, TALON_BIRD), abs(f) - 0.035, 0.03), 9);
    const a = (ax - 0.74) * 0.55 + (y + 0.8) * -0.62 + (z - 0.48) * 0.56, b = hypot(ax - 0.74 - 0.55 * a, y + 0.8 + 0.62 * a, z - 0.48 - 0.56 * a);
    add(smax(b - 0.3, abs(a) - 0.12, 0.05), 1);
    carve(max(b - 0.205, 0.07 - a), 0.02, 8);
    const u = (ax - 0.74) * 0.75 + (y + 0.8) * 0.66, v = (z - 0.48) * 0.83 + (y + 0.8) * 0.4 - (ax - 0.74) * 0.36;
    if (b < 0.2 && a > 0) add(max(min(disc(u, v, 0.05, 0.11), poly(abs(u), v, [0, 0.03, 0.05, 0.02, 0.13, 0.1, 0.11, -0.05, 0.04, -0.09, 0, -0.06])), abs(a - 0.07) - 0.04), 9);
    add(tube(ax, y, z, TALON_FOOT), 1);
  }
  if (ax > 0.6 && z < 0.9) add(tube(ax, y, z, TALON_LOOP), 1);
  return max(dist(), -z);
}, { step: 0.75, list: [
  ['Silver Falcon', { body: '#34343c', frame: { c: '#a6a6aa', metal: true, satin: true }, cloth: '#3030a0', feather: '#b0b2b2', beak: '#e08a1c', eye: '#2f86e0', pupil: '#17151a', crest: '#3038b8', seal: '#2a2c90', bird: '#c4c2c0' }, 'Layered resin'],
  ['Crimson Sovereign', { body: '#342c28', frame: { c: '#b87c40', metal: true, satin: true }, cloth: '#b8242c', feather: '#dcdedc', beak: '#e6920c', eye: '#c08020', pupil: '#17151a', crest: '#a86428', seal: '#2c2422', bird: '#e8b030' }, 'Layered resin'],
] });

// --- Dragon Key: Coralo Oasis -----------------------------------------------------------------------------
// Three houses in sea shells on a reef: one of spiky coral on a tower, one with tiled dormers under a snail shell, and one in a
// conch on blue waves with cogwheel windows. Two little fish swim in front of each, among knobs of coral.
const REEF = 'body house shell trim door teal step pink blue orange yellow white tang clown black';
const REEF_OWN = { shell: '#f79a4a', trim: '#f3d9a6', door: '#1f4f66', teal: '#2f9a96', step: '#f2c996', pink: '#f98098', blue: '#4aa0dc', orange: '#f09a3c', yellow: '#f0d040', white: '#c4d8f0', tang: '#2a52d0', clown: '#e07a26', black: '#1c1a22' };
/** Knobs of coral from a list of x, y, z, radius and part. Each small cube of space remembers which of them can be the nearest there. */
const reefOf = (list) => {
  const cells = [], n = list.length / 5, W = 0.17, at = (v, o) => clamp(floor(v / W) + o, 0, 15);
  const pick = (i, j, k) => {
    const d = Array.from({ length: n }, (_, m) => hypot((i - 6.5) * W - list[5 * m], (j - 6.5) * W - list[5 * m + 1], (k - 0.5) * W - list[5 * m + 2]) - list[5 * m + 3]), least = min(...d) + 1.74 * W;
    return d.flatMap((v, m) => (v <= least ? [5 * m] : []));
  };
  return (x, y, z) => {
    const a = at(x, 7), b = at(y, 7), c = at(z, 1), k = a * 256 + b * 16 + c;
    for (const i of (cells[k] ??= pick(a, b, c))) {
      const p = x - list[i], q = y - list[i + 1], h = z - list[i + 2], r = list[i + 3], d = hypot(p, q, h) - r;
      add(d < 0.05 ? (d + 0.16 * r * sin((p * 5.2) / r) * sin((q * 5.2) / r + 1) * sin((h * 5.2) / r)) * 0.75 : d - 0.02, list[i + 4]);
    }
  };
};
/** Pale fingers of coral at both sides, from a list of ends. */
const fingers = (x, y, z, l) => { if (abs(x) > 0.45 && z > 0.4) for (let i = 0; i < l.length; i += 6) if (x * l[i] > 0) add(limb(x, y, z, l[i], l[i + 1], l[i + 2], l[i + 3], l[i + 4], l[i + 5], 0.09, 0.08), 11); };
/** A fish that swims to the front, `s` as large as usual and turned by `a`. */
const reefFish = (x, y, z, fx, fy, fz, a, m) => {
  const X = x - fx, Y = y - fy, h = z - fz, far = hypot(X, Y, h);
  if (far > 0.42) return add(far - 0.36, m);
  const p = X * cos(a) + Y * sin(a), q = Y * cos(a) - X * sin(a);
  const d = min(egg(p, q, h, 0.2, 0.09, 0.13), smax(egg(p + 0.25, q, h, 0.1, 0.035, 0.13), p + 0.14, 0.03));
  add(d, m);
  if (d > dist()) return;
  if (m === 12) { paint(max(0.03 - p, p - 0.3), 14); paint(max(abs(h - 0.02) - 0.04, abs(p + 0.05) - 0.09), 14); paint(p + 0.2, 10); }
  else { paint(abs(p - 0.02) - 0.03, 14); paint(abs(p + 0.13) - 0.025, 14); paint(abs(p + 0.055) - 0.025, 11); }
  paint(hypot(p - 0.13, h - 0.04) - 0.032, m === 12 ? 11 : 14);
};
/** The point in front of a door or window at (cx, cy, cz) that looks to the front and up by `a`: puts [right, up, out] in SEEN. */
const SEEN = [0, 0, 0];
const facing = (x, y, z, cx, cy, cz, a, side = 0) => {
  const X = x - cx, Y = y - cy, h = z - cz, far = hypot(X, Y, h);
  if (far > 0.55) return far;
  const p = X * cos(side) + Y * sin(side), q = Y * cos(side) - X * sin(side);
  SEEN[0] = p; SEEN[1] = q * sin(a) + h * cos(a); SEEN[2] = h * sin(a) - q * cos(a);
  return far;
};
const ground = (x, y, z, high) => { const d = cap(x, y, z, 0.88, 0.1, 0, high); return d < 0.1 ? d + 0.025 * sin(17 * x) * sin(17 * y) * sin(17 * z) : d; };
const spireKnobs = reefOf([-0.8, -0.74, 0.5, 0.22, 7, -0.47, -0.84, 0.42, 0.17, 9, -0.2, -0.82, 0.42, 0.13, 9, 0.56, -0.82, 0.44, 0.17, 9, 0.86, -0.74, 0.5, 0.16, 8, 0.44, -0.95, 0.28, 0.15, 7, -0.74, -0.97, 0.24, 0.12, 8, -0.46, -0.98, 0.24, 0.13, 8, -0.24, -0.97, 0.24, 0.1, 8, 0.7, -0.95, 0.26, 0.09, 5, 0.94, -0.88, 0.28, 0.08, 11, 0.16, -1.0, 0.2, 0.07, 11,
  -0.56, -0.42, 0.86, 0.2, 8, -0.84, -0.42, 0.72, 0.15, 9, 0.88, -0.42, 0.74, 0.16, 9, 0.84, 0.12, 0.6, 0.2, 7, -0.86, 0.2, 0.6, 0.2, 8, 0.6, 0.78, 0.56, 0.22, 9, 0, 0.84, 0.54, 0.22, 7, -0.6, 0.78, 0.56, 0.22, 8]);
const SPIRE_TIPS = [-0.38, 0.32, 1.46, -0.44, 0.42, 1.8, 0.18, 0.42, 1.5, 0.2, 0.54, 1.82, 0.5, 0.3, 1.38, 0.74, 0.4, 1.7, -0.52, 0.1, 1.3, -0.86, 0.12, 1.42, -0.52, -0.02, 1.08, -0.84, -0.08, 1.06, 0.5, -0.08, 1.1, 0.78, -0.18, 1.18, 0.1, 0.6, 1.1, 0.12, 0.9, 1.2];
const spire = (x, y, z) => {
  const far = box(x, y, z - 0.88, 1.05, 1.05, 0.9, 0.2);
  begin();
  if (far > 0.12) return far;
  add(ground(x, y, z, 0.42), 0);
  // The coral on its tower, all over rings, with spikes.
  const e = smin(egg(x + 0.02, y - 0.12, z - 1.16, 0.66, 0.55, 0.47), egg(x - 0.05, y + 0.18, z - 0.7, 0.36, 0.4, 0.52), 0.14);
  add(e < 0.08 ? e + 0.02 * sin(15 * x + 3 * sin(9 * z)) * sin(15 * (y + z)) : e - 0.02, 1);
  if (z > 0.8 && e < 0.42) for (let i = 0; i < SPIRE_TIPS.length; i += 6) if (hypot(x - SPIRE_TIPS[i + 3], y - SPIRE_TIPS[i + 4], z - SPIRE_TIPS[i + 5]) < 0.62) melt(limb(x, y, z, SPIRE_TIPS[i], SPIRE_TIPS[i + 1], SPIRE_TIPS[i + 2], SPIRE_TIPS[i + 3], SPIRE_TIPS[i + 4], SPIRE_TIPS[i + 5], 0.16, 0.012), 0.06, 1);
  for (const [cx, cy, cz, r] of SPIRE_EYES) if (facing(x, y, z, cx, cy, cz, 0.75) < 0.4) {
    const [u, v, w] = SEEN, d = hypot(u, v);
    add(smax(d - r, abs(w) - 0.09, 0.04), 3); carve(max(d - r * 0.68, 0.02 - w), 0.02, 5); paint(max(hypot(u, v) - r * 0.32, abs(w) - 0.1), 14);
  }
  if (facing(x, y, z, 0.05, -0.66, 0.62, 0.5) < 0.5) {
    const [u, v, w] = SEEN, arch = max(hypot(u, max(v, 0)), v < 0 ? abs(u) : 0);
    add(smax(max(arch - 0.27 - 0.02 * sin(atan2(v, u) * 12), -v - 0.16), abs(w) - 0.1, 0.04), 3); carve(max(arch - 0.16, 0.0 - w, -v - 0.13), 0.02, 4);
    paint(max(abs(abs(v + 0.02) - 0.06) - 0.02, u, w - 0.06, arch - 0.15), 10);
  }
  for (let i = 0; i < 4; i++) add(egg(x - 0.05 + 0.03 * i, y + 0.8 + 0.075 * i, z - 0.45 + 0.085 * i, 0.19, 0.12, 0.07), 6);
  spireKnobs(x, y, z);
  add(min(limb(x, y, z, 0.76, 0.12, 0.7, 0.72, 0.18, 1.3, 0.15, 0.13), limb(x, y, z, 0.64, -0.44, 0.7, 0.66, -0.5, 0.9, 0.14, 0.12)), 11);
  add(min(limb(x, y, z, 0.88, -0.2, 0.8, 0.8, -0.18, 1.12, 0.1, 0.09), limb(x, y, z, -0.8, -0.16, 0.8, -0.74, -0.1, 1.08, 0.13, 0.11)), 10);
  reefFish(x, y, z, -0.38, -0.76, 0.74, -0.25, 12);
  reefFish(x, y, z, 0.42, -0.76, 0.74, 3.5, 13);
  return dist();
};
const SPIRE_EYES = [[0.1, -0.4, 1.24, 0.22], [0.06, -0.56, 0.93, 0.185]];
const bloomKnobs = reefOf([0.46, -0.76, 0.6, 0.2, 7, 0.36, -0.93, 0.36, 0.13, 7, 0.4, -1.0, 0.18, 0.12, 8, 0.86, -0.78, 0.42, 0.13, 5, -0.9, -0.76, 0.56, 0.13, 9, -0.82, -0.86, 0.4, 0.1, 9, -0.5, -0.86, 0.46, 0.15, 7, -0.44, -0.96, 0.3, 0.09, 9, -0.92, -0.92, 0.26, 0.1, 11, -0.72, -0.2, 1.06, 0.15, 7, 0.76, -0.16, 0.96, 0.17, 9, -0.88, -0.4, 0.66, 0.16, 7, 0.9, 0.1, 0.66, 0.2, 7, -0.88, 0.2, 0.6, 0.18, 5, 0.6, 0.78, 0.56, 0.22, 8, 0, 0.84, 0.54, 0.22, 9, -0.6, 0.78, 0.56, 0.22, 7]);
const BLOOM_FINGERS = [-0.66, -0.52, 0.6, -0.76, -0.5, 0.98, -0.6, -0.46, 0.7, -0.6, -0.5, 1.0, -0.86, 0.0, 0.7, -0.92, -0.04, 1.2, 0.82, -0.44, 0.56, 0.8, -0.5, 0.84, 0.84, -0.4, 0.6, 0.94, -0.42, 0.8, 0.84, 0.16, 0.8, 0.9, 0.1, 1.3];
const starfish = (u, v, r) => { let a = atan2(u, v); a -= ((2 * PI) / 5) * round((a * 5) / (2 * PI)); const h = hypot(u, v); return abs(h * sin(a)) - 0.32 * (r - h * cos(a)); };
const bloom = (x, y, z) => {
  const far = box(x, y, z - 0.88, 1.05, 1.05, 0.9, 0.2);
  begin();
  if (far > 0.12) return far;
  add(ground(x, y, z, 0.42), 0);
  const e = egg(x - 0.04, y - 0.12, z - 0.86, 0.68, 0.62, 0.7);
  add(e < 0.08 ? e + 0.012 * sin(24 * hypot(((x * 2.3 + 9) % 1) - 0.5, ((z * 2.3 + 9.4) % 1) - 0.5)) : e - 0.015, 1);
  // Snail shell on the roof, a yellow scallop and teeth beside it.
  if (z > 0.9 && e < 0.6) {
    const a = (x + 0.12) * -0.86 + (y - 0.24) * 0.3 + (z - 1.36) * 0.4, c = hypot(x + 0.12 + 0.86 * a, y - 0.24 - 0.3 * a, z - 1.36 - 0.4 * a), w = atan2(y - 0.24 - 0.3 * a, z - 1.36 - 0.4 * a);
    const s = min(disc(a - 0.06, c, 0.17, 0.36), disc(a - 0.32, c, 0.13, 0.25), disc(a - 0.5, c, 0.1, 0.16), disc(a - 0.62, c, 0.07, 0.08));
    add(s < 0.06 ? s - 0.012 * sin(w * 16) : s - 0.012, 2);
    add(egg(x - 0.12, y - 0.2, z - 1.58, 0.17, 0.12, 0.13), 10);
    if (x > -0.05 && z > 1.3) for (const [px, py, pz] of BLOOM_TEETH) add(limb(x, y, z, px, py, pz - 0.08, px + 0.02, py, pz + 0.1, 0.075, 0.015), 3);
  }
  // Dormers with tiled roofs, and a round window on the right.
  if (facing(x, y, z, -0.3, -0.34, 1.22, 0.7, -0.35) < 0.5) {
    const [u, v, w] = SEEN;
    add(box(u, v, w, 0.19 + 0.06 * v, 0.17, 0.11, 0.03) + 0.015 * sin(u * 45) * sin(v * 45), 5); add(box(u + 0.2, v + 0.05, w + 0.02, 0.035, 0.16, 0.08, 0.02), 10);
  }
  if (facing(x, y, z, 0.28, -0.4, 1.2, 0.7, 0.2) < 0.5) {
    const [u, v, w] = SEEN;
    add(smax(hypot(u, v + 0.03) - 0.15, abs(w) - 0.08, 0.03), 10); paint(max(min(abs(u), abs(v + 0.03)) - 0.02, hypot(u, v + 0.03) - 0.09), 14);
    add(max(abs(hypot(u, v + 0.03) - 0.15) - 0.035, v + 0.04, abs(w - 0.02) - 0.1), 5);
    add(max(abs(v - 0.13 + abs(u) * 0.8) - 0.055, abs(u) - 0.21, abs(w) - 0.12) * 0.8, 5);
  }
  if (facing(x, y, z, 0.62, -0.08, 1.22, 0.6, 0.8) < 0.5) { const [u, v, w] = SEEN, d = hypot(u, v); add(smax(d - 0.2 - 0.02 * sin(9 * atan2(v, u)), abs(w) - 0.07, 0.03), 5); paint(max(d - 0.12, abs(w) - 0.12), 14); }
  // The porch: an orange arch with a scalloped cream edge round a blue door, and flat stones that lead to it.
  if (facing(x, y, z, 0, -0.58, 0.68, 0.45) < 0.5) {
    const [u, v, w] = SEEN, arch = max(hypot(u, max(v, 0)), v < 0 ? abs(u) : 0);
    add(smax(max(arch - 0.33, -v - 0.2), abs(w + 0.02) - 0.13, 0.05), 1); add(smax(max(arch - 0.265 - 0.02 * sin(atan2(v, u) * 13), -v - 0.2), abs(w - 0.03) - 0.12, 0.03), 3);
    carve(max(arch - 0.175, 0.04 - w), 0.02, 4); if (arch < 0.17 && w < 0.12) { paint(abs(v - 0.02) - 0.015, 14); paint(hypot(u, v - 0.09) - 0.035, 9); }
  }
  for (let i = 0; i < 3; i++) add(box(x + 0.02 + 0.07 * i, y + 0.86 + 0.07 * i, z - 0.42 + 0.115 * i, 0.19, 0.12, 0.06, 0.05), 6);
  bloomKnobs(x, y, z);
  fingers(x, y, z, BLOOM_FINGERS);
  if (y < -0.6 && z < 0.6) { const f = y + 1.02 - 0.3 * (z - 0.2); add(max(min(starfish(x + 0.66, z - 0.24, 0.2), starfish(x - 0.68, z - 0.3, 0.16)) * 0.8, abs(f) - 0.05), 9); }
  reefFish(x, y, z, -0.52, -0.68, 0.76, -1.1, 13);
  reefFish(x, y, z, 0.62, -0.56, 0.9, -1.9, 12);
  return dist();
};
const BLOOM_TEETH = [[0.06, 0.34, 1.66], [0.36, 0.2, 1.54], [0.26, -0.04, 1.52], [0.42, -0.02, 1.44], [0.3, -0.18, 1.42], [0.5, 0.16, 1.4]];
const tideKnobs = reefOf([0.24, -0.72, 0.56, 0.16, 9, -0.45, -0.72, 0.6, 0.14, 10, -0.5, -0.86, 0.46, 0.15, 9, -0.78, -0.72, 0.52, 0.17, 9, -0.3, -0.92, 0.4, 0.11, 6, 0.7, -0.86, 0.48, 0.21, 7, 0.48, -0.8, 0.5, 0.13, 8, 0.4, -0.62, 0.72, 0.11, 7, -0.24, -0.46, 1.1, 0.13, 7, -0.06, -0.46, 1.12, 0.1, 12, 0.2, -0.5, 1.02, 0.12, 9, 0.24, -0.42, 1.18, 0.08, 8, -0.46, -0.4, 1.02, 0.1, 9, -0.7, -0.4, 0.96, 0.13, 7, -0.62, -0.1, 1.2, 0.1, 9, -0.5, 0.16, 1.42, 0.12, 9, 0.02, 0.0, 1.6, 0.08, 7, 0.86, -0.7, 0.72, 0.13, 3, 0.9, -0.44, 0.82, 0.1, 10, 0.84, -0.1, 0.94, 0.17, 7, 0.7, -0.4, 0.74, 0.14, 12, 0.86, 0.2, 0.6, 0.2, 8, -0.86, 0.2, 0.6, 0.2, 9, 0.6, 0.78, 0.56, 0.22, 7, 0, 0.84, 0.54, 0.22, 10, -0.6, 0.78, 0.56, 0.22, 9, 0.4, 0.0, 1.38, 0.08, 9, 0.56, 0.04, 1.36, 0.09, 9]);
const TIDE_FINGERS = [-0.82, -0.44, 0.6, -0.84, -0.5, 0.96, -0.8, -0.1, 0.8, -0.86, -0.12, 1.18, -0.7, 0.0, 0.9, -0.66, 0.02, 1.32, 0.86, -0.06, 0.9, 0.96, -0.1, 1.16];
const cog = (x, y, z, cx, cy, cz, a, side) => {
  if (facing(x, y, z, cx, cy, cz, a, side) > 0.5) return;
  const [u, v, w] = SEEN, d = hypot(u, v);
  add(smax(d - 0.225 - 0.035 * clamp(3 * sin(11 * atan2(v, u)), -1, 1), abs(w) - 0.09, 0.04), 5); carve(max(d - 0.13, -w), 0.02, 4);
};
const tide = (x, y, z) => {
  const far = box(x, y, z - 0.88, 1.05, 1.05, 0.9, 0.2);
  begin();
  if (far > 0.12) return far;
  // Waves that curl round one another.
  let g = cap(x, y, z, 0.9, 0.1, 0, 0.5);
  if (g < 0.12) { const p = abs(x) > abs(y) ? y : x, c = p - 0.52 * round(p / 0.52), h = z > 0.46 ? hypot(x, y) - 0.7 : z - 0.24; g += 0.05 * sin(atan2(h, c) - 21 * hypot(c, h)); }
  add(g * 0.75, 0);
  add(egg(x + 0.04, y - 0.1, z - 0.9, 0.64, 0.64, 0.66), 1);
  if (z > 0.8) {
    const a = (x - 0.18) * 0.68 + (y - 0.2) * 0.24 + (z - 1.2) * 0.69, c = hypot(x - 0.18 - 0.68 * a, y - 0.2 - 0.24 * a, z - 1.2 - 0.69 * a);
    add(min(disc(a - 0.02, c, 0.2, 0.42), disc(a - 0.26, c, 0.14, 0.31), disc(a - 0.44, c, 0.11, 0.21), disc(a - 0.58, c, 0.08, 0.13)), 2);
    add(limb(x, y, z, 0.55, 0.33, 1.6, 0.68, 0.38, 1.74, 0.07, 0.02), 11);
  }
  cog(x, y, z, -0.24, -0.16, 1.38, 0.95, -0.2);
  cog(x, y, z, 0.46, -0.42, 0.98, 0.5, 0.45);
  // A door in an arch of roots, half open.
  if (facing(x, y, z, -0.12, -0.62, 0.74, 0.5) < 0.5) {
    const [u, v, w] = SEEN, arch = max(hypot(u, max(v, 0)), v < 0 ? abs(u) : 0);
    add(smax(max(arch - 0.29 - 0.018 * sin(arch * 90), -v - 0.22), abs(w) - 0.13, 0.06), 9); carve(max(arch - 0.17, -0.04 - w), 0.02, 14);
    add(box(u + 0.08, v + 0.03, w - 0.05, 0.03, 0.15, 0.1, 0.02), 13);
  }
  for (let i = 0; i < 3; i++) add(egg(x + 0.1, y + 0.82 + 0.06 * i, z - 0.52 + 0.06 * i, 0.2, 0.12, 0.06), 6);
  tideKnobs(x, y, z);
  fingers(x, y, z, TIDE_FINGERS);
  reefFish(x, y, z, -0.62, -0.78, 0.74, -0.7, 13);
  reefFish(x, y, z, 0.58, -0.84, 0.76, 3.3, 12);
  return dist();
};
found('dragon-coralo-oasis', REEF, {}, spire, { step: 0.9, defaults: REEF_OWN,
  shapes: { bloom: { map: bloom, step: 0.9, of: (n) => n === 'Seabloom Dwelling' }, tide: { map: tide, step: 0.9, of: (n) => n === 'Tidewhisper Cottage' } },
  list: [
    ['Coral Spire Haven', { body: '#b45a38', house: { c: ['#fb7e54', '#fb9266'], mix: 'marble', scale: 2 } }],
    ['Tidewhisper Cottage', { body: { c: ['#1c86bc', '#2ba4d4', '#1674a8'], mix: 'marble', scale: 1.6 }, house: { c: ['#f7a08c', '#f6c9b4', '#f28a7c'], mix: 'marble' }, shell: { c: ['#f7c4b0', '#f08a80'], mix: 'bands', axis: 'z' }, teal: '#62b0b4', orange: '#ee9440', step: '#eeb070', clown: '#d8602a' }],
    ['Seabloom Dwelling', { body: '#5c3230', house: '#f4783c', step: '#f3cfb8', trim: '#f0ecc8', teal: '#1f7494' }],
  ] });

// --- Dragon Key: Thang Long Spirit ------------------------------------------------------------------------
// A golden dragon curled round a bronze drum with a star in the middle, in a hollow between gilded rocks filled with deep red resin.
// One version is the drum alone. On the wide keys there is more rock to both sides.
const LONG_ROCK = [-0.62, 0.68, 0.84, 0.21, 0.19, 0.36, -0.3, 0.8, 0.72, 0.16, 0.12, 0.2, 0.64, 0.6, 0.76, 0.24, 0.24, 0.34, 0.2, 0.78, 0.86, 0.22, 0.15, 0.13, 0.78, 0.02, 0.7, 0.14, 0.28, 0.24, -0.78, -0.28, 0.66, 0.14, 0.2, 0.22, 0.64, -0.72, 0.58, 0.18, 0.17, 0.3, -0.8, 0.22, 0.68, 0.13, 0.18, 0.22, -0.66, -0.76, 0.46, 0.2, 0.17, 0.24, 0.1, -0.86, 0.5, 0.26, 0.11, 0.2, 0.84, -0.42, 0.5, 0.12, 0.16, 0.2, -0.24, -0.88, 0.4, 0.17, 0.11, 0.22];
const LONG_MORE = [-0.52, 0.2, 0.78, 0.26, 0.24, 0.18, -0.2, 0.62, 0.78, 0.24, 0.2, 0.18, -0.28, -0.56, 0.7, 0.26, 0.2, 0.13, 0.42, -0.06, 0.82, 0.26, 0.38, 0.14, 0.2, 0.56, 0.78, 0.28, 0.2, 0.18, 0.24, -0.6, 0.72, 0.26, 0.2, 0.18, 0.0, 0.2, 0.74, 0.16, 0.18, 0.12];
const longRocks = (x, y, z, l, side) => { for (let i = 0; i < l.length; i += 6) { if (side && side * l[i] < 0) continue; const p = (x - l[i]) / l[i + 3], q = (y - l[i + 1]) / l[i + 4], h = (z - l[i + 2]) / l[i + 5], r = hypot(p, q, h); melt((r - 1) * min(l[i + 3], l[i + 4], l[i + 5]) * 1.05, 0.04, 1); if (r < 1.3 && h > 0.3) carve(abs(hypot(p, q) - 0.5) - 0.12 + max(0, 0.5 - h), 0.03); } };
const longDrum = (x, y, z) => {
  const r = hypot(x, y);
  if (z < 0.4 || r > 1) return;
  add(slab(r - 0.67, z, 0.4, 0.8, 0.04), 2);
  if (dist() > 0.03 || r > 0.66 || z < 0.76) return;
  const a = atan2(y, x), k = (a * 4) / PI, ray = abs(k - round(k)) * r * 0.785, tick = sin(a * 24);
  const line = r < 0.2 ? ray - 0.055 * (1 - r / 0.21) : r < 0.42 ? min(abs(r - 0.25), abs(r - 0.38)) - 0.022 : r < 0.6 ? (abs(r - 0.47) < 0.05 ? 0.3 * (0.5 - abs(sin(a * 7))) : abs(r - 0.56) - 0.02) : 0.01 - 0.02 * tick;
  if (line > 0) { swell(-0.02); paint(-1, 3); }
};
const LONG_MANE = [-0.3, 0.14, 1.14, -0.62, 0.3, 1.24, -0.34, 0.04, 1.16, -0.76, 0.1, 1.24, -0.34, -0.08, 1.12, -0.72, -0.16, 1.16, -0.3, -0.16, 1.06, -0.62, -0.38, 1.02, -0.18, -0.2, 1.02, -0.38, -0.46, 0.98, -0.04, -0.2, 0.98, -0.12, -0.42, 0.92];
const longDragon = (x, y, z) => {
  const far = box(x, y, z - 1, 0.95, 0.95, 0.35);
  if (far > 0.15) return add(far, 4);
  const r = hypot(x, y); let t = (PI - atan2(y, x)) / (2 * PI);
  // The body lies in a ring, from the neck at the left round the back to the tail in front.
  if (t < 0.79) {
    const fat = 0.14 - 0.06 * smooth(0.45, 0.79, t), high = 0.9 + 0.08 * sin(t * 7), R = 0.7 + 0.04 * sin(t * 19), d = hypot(r - R, z - high) - fat;
    add(d < 0.06 ? d + 0.014 * sin(t * 150 + 14 * (r - 0.7)) * sin((z - high + r) * 38) : d - 0.014, 4);
    if (d < 0.25) { const n = 20, s = (t * n - floor(t * n) - 0.5) * ((2 * PI * 0.7) / n); melt(limb(s, r - R, z - high, 0, 0.05, fat - 0.04, 0.04, 0.1, fat + 0.03, 0.06, 0.02), 0.03, 4); }
  } else add(t < 0.9 ? hypot(x + 0.17, y + 0.68, z - 0.86) - 0.1 : ball(x + 0.7, y, z - 0.9, 0.155), 4);
  add(min(tube(x, y, z, LONG_ARM), tube(x, y, z, LONG_LEG), tube(x, y, z, LONG_CLAW)), 4);
  // The head lies on the drum and looks to the right, its mane blown back.
  if (x < 0.45 && r < 1.1) {
    melt(limb(x, y, z, -0.68, 0.06, 0.92, -0.3, 0, 1.02, 0.15, 0.15), 0.05, 4);
    melt(egg(x + 0.2, y, z - 1.08, 0.25, 0.23, 0.17), 0.05, 4);
    melt(limb(x, y, z, -0.1, 0.02, 1.06, 0.2, 0.08, 1.05, 0.16, 0.12), 0.04, 4);
    add(min(ball(x - 0.27, y - 0.02, z - 1.12, 0.07), ball(x - 0.24, y - 0.17, z - 1.12, 0.07), ball(x + 0.06, y + 0.1, z - 1.22, 0.08), ball(x + 0.1, y - 0.14, z - 1.22, 0.08)), 4);
    add(min(ball(x - 0.03, y + 0.13, z - 1.17, 0.065), ball(x, y - 0.18, z - 1.17, 0.065)), 5);
    add(limb(x, y, z, -0.12, -0.04, 0.94, 0.18, 0.02, 0.87, 0.1, 0.06), 4);
    for (let i = 0; i < LONG_MANE.length; i += 6) add(limb(x, y, z, LONG_MANE[i], LONG_MANE[i + 1], LONG_MANE[i + 2], LONG_MANE[i + 3], LONG_MANE[i + 4], LONG_MANE[i + 5], 0.095, 0.02), 4);
  }
};
const LONG_ARM = [0.62, 0.12, 0.9, 0.08, 0.38, 0.06, 0.96, 0.055, 0.42, -0.14, 0.86, 0.05], LONG_LEG = [0.68, -0.14, 0.9, 0.08, 0.92, -0.06, 0.96, 0.055, 0.9, -0.3, 0.84, 0.05], LONG_CLAW = [-0.3, 0.62, 0.95, 0.08, -0.02, 0.46, 0.94, 0.06, 0.1, 0.36, 0.86, 0.05];
/** The rock with its hollow. X is x as it is on a 1u cap. */
const longBase = (x, y, z, h) => {
  const e = h - 1, X = x > e ? x - e : x < -e ? x + e : 0, d = cap(X, y, z, 0.82, 0.08, 0.05, 0.75) + (z > 0.5 ? 0.012 * sin(9 * x) * sin(9 * y + 1) : 0);
  if (d > 0.2) return add(d - 0.06, 1);
  // Upright ridges down the sides, gilded where they stick out.
  const s = abs(X) > abs(y) ? 20 + y : x, w = z < 0.7 ? noise(s * 5.5, z * 2.2, 1, 3) - 0.5 : 0;
  add(d - 0.11 * w - 0.02, w > -0.17 && z < 0.68 ? 1 : 0);
  if (h > 1) longRocks(x - sign(x) * e, y, z, LONG_MORE, sign(x) || 1);
  longRocks(h > 1 ? x - sign(x) * e : x, y, z, LONG_ROCK, h > 1 ? sign(x) || 1 : 0);
};
found('dragon-thang-long-spirit', 'body rock drum groove dragon eye', { groove: 'body', eye: 'body' }, (x, y, z) => {
  begin(); longBase(x, y, z, 1); longDrum(x, y, z); longDragon(x, y, z);
  return dist();
}, { step: 0.85,
  shapes: { drum: { map: (x, y, z) => { begin(); longBase(x, y, z, 1); longDrum(x, y, z); return dist(); }, step: 0.75, of: (n) => n === 'Drum alone' } },
  wide: (h) => (x, y, z) => { begin(); longBase(x, y, z, h); longDrum(x + 0.08, y, z); longDragon((x + 0.08) / 1.2, y, z); return dist(); },
  list: ['Gold on red', 'Drum alone', 'Gold on red 2u', 'Gold on red 2.25u'].map((n) => [n, { body: { c: '#5a1012', clear: 0.3 }, rock: { c: ['#6a2a18', '#a06a2c', '#c08c3c', '#7a3a1c'], mix: 'marble', scale: 2.4, metal: true, satin: true }, drum: { c: '#c8a04a', metal: true, satin: true }, groove: '#5a2018', dragon: { c: ['#c8721e', '#e2a030', '#d08422', '#b85a1c'], mix: 'marble', scale: 2.6 }, eye: '#6a1412' }]) });

// --- Gas Mask Keycaps: Gas Mask ---------------------------------------------------------------------------
// A mask set into the top of a black key: a hood with a curved rim at the back, two round eyes under it, and a big filter with a ring of holes that sticks out in front.
found('gas-mask-gas-mask', 'body hood eye hole', { hole: 'body' }, (x, y, z) => {
  const ax = abs(x), rim = hypot(x, (y + 0.34) * 0.92) - 0.65;
  begin();
  const d = cap(x, y, z, 0.68, 0.1, 0, 1.18);
  add(d, z > 1.08 ? 1 : 0);
  if (d > 0.5) return d - 0.12;
  // The face lies deeper than the hood, down to the front edge.
  carve(max(rim, 0.98 - z, ax - 0.6, y - 0.4), 0.03, 0);
  add(smax(max(abs(rim + 0.01) - 0.045, -0.3 - y), max(z - 1.23, 0.9 - z), 0.03), 1);
  // Straps: two steps along both sides, parted where the rim ends.
  carve(max(hypot(ax - 0.74, z - 1.06) - 0.035, -y - 0.05), 0.02, 0); carve(max(hypot(ax - 0.8, z - 0.93) - 0.03, abs(y) - 0.8), 0.02, 0);
  add(box(ax - 0.7, y + 0.42, z - 0.92, 0.075, 0.28, 0.06, 0.03), 0); add(box(ax - 0.73, y + 0.42, z - 0.95, 0.03, 0.27, 0.035, 0.02), 1);
  carve(max(abs(y + 0.09) - 0.035, 0.62 - ax, 0.84 - z), 0.02, 0);
  // Eyes, and the bridge between them.
  add(egg(ax - 0.28, y - 0.0, z - 1.0, 0.205, 0.2, 0.15), 2);
  add(limb(x, y, z, 0, 0.1, 0.98, 0, -0.3, 1.06, 0.05, 0.08), 0);
  add(limb(ax, y, z, 0.36, -0.36, 0.95, 0.54, -0.22, 0.95, 0.09, 0.06), 1);
  // The filter leans to the front a little.
  const v = (y + 0.66) * 0.97 + (z - 1.12) * 0.24, w = (z - 1.12) * 0.97 - (y + 0.66) * 0.24, r = hypot(x, v);
  if (r < 0.7 && abs(w) < 0.5) {
    add(smax(r - 0.44, max(w - 0.1, -0.3 - w), 0.04), w > 0.02 ? 1 : 0);
    let a = atan2(v, x); a -= ((2 * PI) / 9) * round((a * 9) / (2 * PI));
    carve(max(hypot(r * cos(a) - 0.335, r * sin(a)) - 0.042, 0.03 - w), 0.01, 3);
    carve(max(abs(r - 0.21) - 0.028, 0.04 - w), 0.015, 3); carve(max(abs(r - 0.105) - 0.014, 0.05 - w), 0.01, 3); carve(max(r - 0.04, 0.03 - w), 0.01, 3);
  }
  return dist();
}, { step: 0.7, list: [
  ['Black with green eyes', { body: { c: '#2c2b2c', matte: true }, hood: { c: '#80786a', matte: true }, eye: '#52c42a', hole: '#1e1c1c' }],
  ['Black with red eyes', { body: { c: '#2c2b2c', matte: true }, hood: { c: '#80786a', matte: true }, eye: '#cc3a40', hole: '#1e1c1c' }],
] });

// --- FUJIKKO: Rainbow Dragon ------------------------------------------------------------------------------
// A tall clear key, blue inside: a shining dragon winds down between white clouds, with a painted rainbow behind it.
const NIJI_BODY = [0.0, 0.22, 0.1, 0.38, 0.22, 0.43, 0.33, 0.34, 0.37, 0.16, 0.31, 0.0, 0.14, -0.11, -0.08, -0.15, -0.21, -0.25, -0.2, -0.38, -0.08, -0.48, 0.08, -0.53, 0.12, -0.66];
const NIJI_THIN = [[-0.2, 0.14, -0.29, 0.08], [-0.02, 0.32, -0.04, 0.5], [-0.09, 0.3, -0.14, 0.46], [0.05, 0.34, 0.08, 0.5], [-0.18, 0.2, -0.28, 0.25], [0.36, 0.3, 0.44, 0.34], [0.38, 0.18, 0.45, 0.16], [0.24, 0.12, 0.14, 0.24], [0.24, 0.12, 0.3, 0.2], [-0.04, 0.06, 0.12, 0.02], [-0.04, 0.06, -0.14, 0.02], [-0.22, -0.24, -0.35, -0.2], [-0.22, -0.28, -0.32, -0.34], [0.06, -0.52, 0.2, -0.58], [0.08, -0.52, 0.2, -0.46], [-0.1, -0.48, -0.12, -0.74], [-0.12, -0.72, -0.2, -0.76], [0.28, 0.4, 0.35, 0.49], [0.2, 0.43, 0.22, 0.53], [0.34, 0.06, 0.43, 0.02], [0.27, -0.04, 0.35, -0.12], [0.37, 0.24, 0.46, 0.25], [-0.2, -0.36, -0.29, -0.44]];
const NIJI_CLOUD = [-0.5, -0.2, 0.09, 0.2, -0.45, -0.5, 0.13, 0.22, -0.36, -0.7, 0.13, 0.1, 0.34, -0.62, 0.26, 0.12, 0.08, -0.76, 0.26, 0.1, 0.56, -0.46, 0.13, 0.14, -0.34, 0.42, 0.16, 0.09, 0.54, 0.38, 0.12, 0.1, -0.38, 0.74, 0.2, 0.07, 0.54, 0.7, 0.08, 0.08];
found('fujikko', 'body cloud teal yellow pink dragon', {}, metal((u, v) => {
  const w = hypot(u, v + 0.1), a = atan2(v + 0.1, u), puff = 0.09 * (noise(u * 9, v * 9, 1, 5) - 0.5) + 0.06 * (noise(u * 21, v * 21, 1, 6) - 0.5);
  if (a > -0.8 - 2 * puff || a < -2.9) {
    const back = abs(a - 1.6) < 0.45 ? 1 : 0;                     // there the blue is over it
    if (!back) flat(max(w - 0.62 + puff, 0.5 - w), 4);
    flat(max(w - 0.5, 0.43 - w), 3);
    flat(max(w - 0.43, 0.27 - w - puff), 2);
  }
  let c = 9; for (let i = 0; i < NIJI_CLOUD.length; i += 4) c = min(c, disc(u - NIJI_CLOUD[i], v - NIJI_CLOUD[i + 1], NIJI_CLOUD[i + 2], NIJI_CLOUD[i + 3]));
  flat(c + 1.2 * puff, 1);
  let d = min(path(u, v, NIJI_BODY, 0.05 - 0.022 * smooth(0, -0.6, v) + 0.012 * sin(34 * (u - v))), poly(u, v, [-0.24, 0.17, -0.12, 0.1, 0.06, 0.16, 0.1, 0.28, 0.02, 0.36, -0.1, 0.33]));
  for (const [p, q, s, t] of NIJI_THIN) d = min(d, line(u, v, p, q, s, t, 0.017));
  raised(d, 5, 0.018, 0.015);
}, { wx: 0.66, wy: 0.76, cy: 0.05, high: 1.24, tilt: 0.02, dish: 0.02, edge: 0.03, corner: 0.08,
  // Wisps of cloud all round, lower down.
  sides: (x, y, z) => { if (z < 1.17) { const s = abs(x) > abs(y) ? y + 4 : x; paint(0.6 - noise(s * 2.6 + 1.5 * z, z * 5, y > abs(x) ? 3 : 1, 4) - 0.12 * (noise(s * 16, z * 16, 1, 2) - 0.5) + 0.12 * abs(z - 0.75), 1); } } }), { list: [
  ['Rainbow on dark blue', { body: { c: ['#3c60d2', '#5278e0', '#7090e0', '#3654c0'], mix: 'marble', clear: 0.5 }, cloud: '#f4f4f4', teal: { c: ['#3a9cc4', '#4ab0b8'], mix: 'marble', clear: 0.3 }, yellow: '#d2d06a', pink: { c: ['#d8707c', '#cc88b4'], mix: 'marble' }, dragon: { c: ['#4ad4f4', '#f6ec84', '#f4a050', '#3c90f0'], mix: 'marble', scale: 2.6 } }, 'Clear resin, hologram dragon, painted by hand'],
] });
