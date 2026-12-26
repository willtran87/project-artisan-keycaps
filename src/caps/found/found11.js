// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, paint, dist, clamp, smax, ring, cap } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { every } from '../parts.js';
import { metal, longMetal, sunk, raised, flat, above, SA, KAT, arc, path, edge, less, spun, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, PI } = Math;

/** Spatter from a spray gun: round spots of paint, big and small, that run together where `much` (0 to 1) is high. */
const spots = (x, y, z, s, much) => { const i = floor(x), j = floor(y), k = floor(z), at = (n) => 0.32 + 0.36 * noise(i, j, k, s + n), h = noise(i, j, k, s); return h > much ? 1 : hypot(x - i - at(1), y - j - at(2), z - k - at(3)) - 0.2 - 0.38 * (much - h); };
const spatter = (x, y, z, m, much, seed, f = 4.2) => {
  if (abs(dist()) > 0.05 || much <= 0) return;
  const w = 0.35 * noise(x * 9, y * 9, z * 9, seed), X = x * f + w, Y = y * f - w, Z = z * f + w;
  paint(min(spots(X, Y, Z, seed, much), spots(X * 0.8 + Y * 0.6 + 0.5, Y * 0.8 - X * 0.6, Z + 0.5, seed + 5, much), spots(X * 1.9, Y * 1.9, Z * 1.9, seed + 9, much)), m);
};

// --- Salvun: Gateway -----------------------------------------------------
// The set's portal: a ring of brush strokes, the same when it is turned upside down, etched into the coat. Paint in the other color is spattered over it.
const PORTAL = [0.05, 0.545, 0.2, 0.5, 0.32, 0.39, 0.4, 0.23, 0.42, 0.08, 0.39, -0.08, 0.32, -0.26, 0.15, -0.44], PORTAL_IN = [0.09, 0.41, 0.19, 0.35, 0.27, 0.25, 0.315, 0.1, 0.31, -0.05, 0.27, -0.18, 0.13, -0.35], turned = (p) => [...p, ...p.map((c) => -c)];
const PORTALS = [turned(PORTAL), turned(PORTAL_IN)], STROKE_OUT = [0.05, 0.545, -0.1, 0.515, -0.25, 0.43, -0.37, 0.32, -0.45, 0.17, -0.5, 0, -0.495, -0.11, -0.46, -0.11, -0.43, 0.04, -0.37, 0.18, -0.28, 0.28, -0.1, 0.4], STROKE_IN = [0, 0.42, -0.14, 0.34, -0.2, 0.2, -0.24, 0.02, -0.19, 0.02, -0.145, 0.17, -0.06, 0.3];
const gateway = (blue) => metal((u, v, x, y, z) => {
  if (above() > -0.1) flat(min(less(poly(u, v, PORTALS[0]), poly(u, v, PORTALS[1])), poly(u, v, STROKE_OUT), poly(-u, -v, STROKE_OUT), poly(u, v, STROKE_IN), poly(-u, -v, STROKE_IN)), 1);
}, { sides: (x, y, z) => { if (blue) spatter(x, y, z, 2, clamp(0.7 - 0.6 * x - 0.52 * y - 0.2 * z, 0, 1), 7); else spatter(x, y, z, 2, clamp(0.26 + 0.4 * x - 0.3 * y, 0, 0.6), 21); } });
found('salvun-gateway', 'body ring spatter', {}, gateway(false), { shapes: { blue: { map: gateway(true), of: (name) => name === 'Blue' } }, list: [
  ['Blue', { body: coat('#3fb0ec'), ring: '#dcd9cf', spatter: coat('#e8581c') }, 'Brass, coated and spattered', 93],
  ['Orange', { body: coat('#f97428'), ring: '#ebe6dc', spatter: coat('#58b0ea') }, 'Brass, coated and spattered', 86]] });

// --- HIBI: SA Geoma ------------------------------------------------------
// Three open rings that lock into each other, on the tall round-sided SA shape. HIBI's little flower is on the back.
const plump = (high, wx, wy) => (x, y, z) => { const t = clamp(z / high), b = 0.25 * t * (1 - t), w = 1 + (wx - 1) * t + b, d = 1 + (wy - 1) * t + b; add(smax(rect(x, y - 0.02 * t, w, d, 0.08 + 0.1 * t) * 0.93, max(above() + 0.05, -z), 0.07), 0); };
const geoma = plump(1.42, 0.66, 0.66), flower = (x, z, r) => hypot(x, z) - r * (0.86 + 0.16 * cos(8 * atan2(z, x)));
found('hibi-sa-geoma', 'body line', {}, metal((u, v) => {
  if (above() > 0.1) return;
  let d = 1e9;
  for (let k = 0; k < 3; k++) { const [p, q] = spun(u, v, 120 * k, 0, -0.06); d = min(d, arc(p, q, 0, 0.18, 0.256, -35, 158, 0.04), arc(p, q, 0, 0.18, 0.256, 206, 270, 0.04)); }
  sunk(d, 1);
}, { ...SA, high: 1.42, sides: (x, y, z) => { geoma(x, y, z); if (y > 0.7 && z < 0.7) carve(max(flower(x, z - 0.4, 0.16), 0.97 - y - 0.1 * z), 0.01, 1); } }), { list: [
  ['Dark', { body: anod('#333436'), line: '#6fc0b6' }, 'Anodised aluminium, enamel', 77], ['Teal', { body: anod('#6cc0b5'), line: '#1f2728' }, 'Anodised aluminium, enamel', 117]] });

// --- RAMA WORKS: Grand Prix Le Mans --------------------------------------
// The race track of Le Mans as a groove across a brass Enter key, with the finish line drawn over it.
const TRACK = [-1.36, 0.51, -0.9, 0.41, -0.5, 0.325, 0, 0.245, 0.08, 0.26, 0.14, 0.32, 0.19, 0.4, 0.27, 0.43, 0.83, 0.53, 0.91, 0.48, 0.935, 0.4, 0.9, 0.29, 0.95, 0.21, 1.04, 0.18, 1.13, 0.19, 1.39, 0.265, 1.45, 0.13, 1.1, -0.07, 0.4, -0.41, 0.15, -0.51, -0.05, -0.55, -0.2, -0.53, -0.36, -0.45, -0.52, -0.37, -0.65, -0.45, -0.85, -0.33, -1, -0.25, -1.1, -0.23, -1.23, -0.21, -1.33, -0.15, -1.375, -0.05, -1.33, 0.04, -1.2, 0.07, -1.05, 0.04, -0.7, -0.11, -0.58, -0.135, -0.49, -0.06, -0.52, 0.06, -0.66, 0.17, -0.85, 0.25, -1.36, 0.37, -1.44, 0.43];
found('rama-grand-prix-le-mans', 'body groove', { groove: 'body' }, longMetal((u, v) => {
  if (above() < 0.1) sunk(min(path(u, v, TRACK, 0.034, true), line(u, v, 1.08, 0.035, 1.17, -0.165, 0.032)), 1, 0.05);
}), { list: [['Grand Prix', { body: shiny('#c5a566'), groove: shiny('#a8741f') }, 'Gold-colored metal, engraved']] });

// --- RAMA WORKS: Grand Prix Olive Wreath ---------------------------------
// The winner's wreath: two bent rows of olive leaves, open at the top and at the bottom.
const LEAVES = [-0.32, 0.35, -0.225, 0.425, -0.31, 0.26, -0.205, 0.315, -0.345, 0.135, -0.245, 0.21, -0.35, 0, -0.285, 0.1, -0.29, -0.145, -0.27, -0.03, -0.195, -0.26, -0.235, -0.14, -0.09, -0.34, -0.15, -0.23, -0.37, 0.23, -0.41, 0.375, -0.38, 0.075, -0.46, 0.21, -0.36, -0.075, -0.47, 0.035, -0.305, -0.205, -0.435, -0.125, -0.215, -0.32, -0.355, -0.265, -0.11, -0.385, -0.25, -0.4];
const leaf = (u, v, a, b, c, d, fat) => { const l = hypot(c - a, d - b) / 2, ex = (c - a) / (2 * l), ey = (d - b) / (2 * l), p = u - (a + c) / 2, q = v - (b + d) / 2, s = p * ex + q * ey, n = abs(q * ex - p * ey), r = (l * l + fat * fat) / (2 * fat); return max(hypot(s, n + r - fat) - r, abs(s) - l); };
found('rama-grand-prix-olive-wreath', 'body groove', { groove: 'body' }, metal((u, v) => {
  if (above() > 0.1 || disc(u, v, 0.56) > 0) return;
  let d = 1e9;
  for (let i = 0; i < LEAVES.length; i += 4) d = min(d, leaf(-abs(u), v, LEAVES[i], LEAVES[i + 1], LEAVES[i + 2], LEAVES[i + 3], i < 28 ? 0.036 : 0.042));
  sunk(d, 1, 0.045);
}), { list: [['Grand Prix', { body: shiny('#c5a566'), groove: shiny('#a8741f') }, 'Gold-colored metal, engraved']] });

// --- RAMA WORKS: Hallyu --------------------------------------------------
// The gold cap has a closed eye with four lashes. The rose gold one has the Korean finger heart: a hand with the thumb across the first finger, and a heart over it.
const HAND = [-0.13, 0.01, -0.27, 0.17, -0.27, 0.215, -0.22, 0.24, -0.165, 0.22, 0.12, -0.02, 0.21, -0.1, 0.255, -0.2, 0.25, -0.31, 0.19, -0.42, 0.1, -0.49, -0.01, -0.52, -0.12, -0.49, -0.22, -0.4, -0.29, -0.3, -0.29, -0.25, -0.25, -0.225, -0.13, -0.32], HAND_2 = [-0.25, -0.225, -0.26, -0.17, -0.23, -0.12, -0.18, -0.11, -0.07, -0.2], HAND_3 = [-0.18, -0.11, -0.185, -0.04, -0.15, 0.005, -0.09, -0.01, 0.015, -0.09], HAND_4 = [-0.23, 0.19, 0.01, -0.085], THUMB = [-0.025, 0.12, 0.03, 0.19, 0.08, 0.205, 0.12, 0.17, 0.1, 0.03], HEART = [-0.045, 0.27, -0.13, 0.37, -0.145, 0.43, -0.12, 0.48, -0.08, 0.485, -0.045, 0.455, -0.01, 0.485, 0.03, 0.48, 0.055, 0.43, 0.04, 0.37];
found('rama-hallyu', 'body groove', { groove: 'body' }, metal((u, v) => {
  if (above() < 0.1 && abs(v) < 0.3) sunk(min(arc(u, v, -0.02, 0.367, 0.387, 224, 316, 0.03), line(u, v, -0.22, 0, -0.26, -0.075, 0.027), line(u, v, -0.103, -0.03, -0.11, -0.125, 0.027), line(u, v, 0.06, -0.03, 0.065, -0.125, 0.027), line(u, v, 0.185, 0, 0.225, -0.075, 0.027)), 1, 0.05);
}), { shapes: { heart: { of: (name) => name === 'Rose gold', map: metal((u, v) => {
  if (above() < 0.1 && abs(v) < 0.6 && abs(u) < 0.4) sunk(min(path(u, v, HAND, 0.027), path(u, v, HAND_2, 0.024), path(u, v, HAND_3, 0.024), path(u, v, HAND_4, 0.02), path(u, v, THUMB, 0.025), path(u, v, HEART, 0.026, true)), 1, 0.05);
}) } }, list: [
  ['Rose gold', { body: shiny('#dba088'), groove: shiny('#a8583c') }, 'Brass with a rose gold PVD coat', 1165], ['Gold', { body: shiny('#d3b878'), groove: shiny('#9c7430') }, 'Brass with a gold PVD coat', 182]] });

// --- THOK: KAT Great Wave ------------------------------------------------
// Hokusai's wave: a white crest that rolls over to the right and runs off the left edge, and under it a hollow of blue water with three ridges.
const s93 = (p) => p.map((c) => c * 0.93);
const CREST = s93([-0.77, -0.03, -0.6, 0.17, -0.45, 0.31, -0.3, 0.42, -0.1, 0.52, 0.05, 0.555, 0.17, 0.565, 0.3, 0.55, 0.45, 0.49, 0.56, 0.385, 0.62, 0.28, 0.645, 0.17, 0.61, 0.04, 0.52, -0.04, 0.4, -0.085, 0.325, -0.075, 0.36, -0.02, 0.37, 0.04, 0.34, 0.1, 0.27, 0.13, 0.2, 0.12, 0.07, 0.06, -0.04, 0.035, -0.15, 0.055, -0.25, 0.07, -0.31, 0.05, -0.37, -0.02, -0.32, -0.07, -0.295, -0.13, -0.32, -0.2, -0.405, -0.245, -0.4, -0.19, -0.45, -0.15, -0.5, -0.15, -0.6, -0.21, -0.77, -0.33]);
const WATER = s93([-0.77, -0.42, -0.66, -0.29, -0.5, -0.2, -0.43, -0.23, -0.4, -0.29, -0.33, -0.27, -0.265, -0.2, -0.245, -0.12, -0.27, -0.05, -0.31, -0.02, -0.25, 0.03, -0.15, 0.01, -0.04, -0.01, 0.07, 0.01, 0.2, 0.075, 0.29, 0.1, 0.22, -0.05, 0.19, -0.2, 0.2, -0.35, 0.25, -0.5, 0.35, -0.63, 0.46, -0.72, 0.6, -0.95, -0.77, -0.95]);
const RIDGES = [[-0.55, -0.15, -0.55, -0.35, -0.52, -0.5, -0.47, -0.65, -0.4, -0.85], [-0.3, -0.15, -0.315, -0.35, -0.28, -0.5, -0.22, -0.65, -0.13, -0.85], [-0.04, 0.02, -0.085, -0.15, -0.085, -0.3, -0.05, -0.47, 0.02, -0.62, 0.15, -0.85]].map(s93), STEP = s93([0.25, 0.1, 0.18, -0.07, 0.155, -0.22, 0.17, -0.36, 0.22, -0.5, 0.31, -0.63, 0.48, -0.82]);
found('thok-kat-great-wave', 'body crest', {}, metal((u, v) => {
  if (above() > 0.1) return;
  const w = poly(u, v, WATER);
  if (w < 0.1) sunk(max(w, -min(path(u, v, RIDGES[0], 0.032), path(u, v, RIDGES[1], 0.032), path(u, v, RIDGES[2], 0.038), path(u, v, STEP, 0.034))), 0, 0.085);
  if (w < 0.1) sunk(max(w, path(u, v, STEP, 0.04)), 0, 0.045);
  sunk(poly(u, v, CREST), 1, 0.05);
}, KAT), { list: [['Great Wave', { body: anod('#2f38a8'), crest: '#e4e0e0' }, 'Machined aluminium']] });

// --- Salvun: Handarbeit Bunt and Schwarz ---------------------------------
// A big round-handed H laid bare in the brass. Bunt is red with green spatter from the back left and violet from the front right, Schwarz is all black.
const HAND_H = [-0.54, 0.22, -0.52, 0.29, -0.45, 0.34, -0.3, 0.37, -0.12, 0.38, 0, 0.355, 0.05, 0.3, 0.06, 0.24, 0.04, 0.14, -0.045, 0.01, 0.04, 0.035, 0.08, 0.13, 0.16, 0.25, 0.26, 0.34, 0.37, 0.385, 0.47, 0.365, 0.525, 0.3, 0.51, 0.24, 0.46, 0.215, 0.41, 0.235, 0.36, 0.28, 0.32, 0.285, 0.26, 0.23, 0.2, 0.12, 0.165, 0, 0.15, -0.1, 0.15, -0.24, 0.12, -0.32, 0.05, -0.345, -0.02, -0.32, -0.04, -0.24, -0.03, -0.12, 0, -0.055, -0.07, -0.07, -0.15, -0.12, -0.23, -0.23, -0.32, -0.31, -0.41, -0.34, -0.49, -0.3, -0.51, -0.23, -0.47, -0.165, -0.42, -0.165, -0.35, -0.185, -0.28, -0.16, -0.2, -0.06, -0.13, 0.08, -0.08, 0.2, -0.1, 0.21, -0.25, 0.19, -0.36, 0.16, -0.45, 0.115, -0.52, 0.13];
const daub = (x, y, z, m, much, seed) => { if (abs(dist()) < 0.05 && much > 0) paint(1.02 - 0.58 * much - 0.62 * noise(x * 7, y * 4, z * 3.4, seed) - 0.3 * noise(x * 17, y * 11, z * 10, seed + 1), m); };
const letterH = (u, v) => { if (above() < 0.1) sunk(poly(u, v, HAND_H), 1, 0.02); };
found('salvun-handarbeit-bunt', 'body letter green violet', {}, metal((u, v) => { letterH(u, v); }, { sides: (x, y, z) => {
  if (z > 0.9 && poly(x, y - 0.05, HAND_H) < 0) return;
  daub(x, y, z, 2, clamp(max(0.46 - 0.72 * x + 0.38 * y, z > 0.8 && x > 0.3 ? 2 * (y - 0.3) : 0), 0, 1) * (y > -0.65 ? 1 : 0), 3);
  daub(x, y, z, 3, clamp(0.42 + 0.5 * x - 0.5 * y, 0, 0.85), 12);
} }), { list: [['Bunt', { body: coat('#e2464a'), letter: shiny('#c0a14c'), green: coat('#53c23a'), violet: coat('#7a4fb4') }, 'Coated in three colors, letter in bare metal']] });
found('salvun-handarbeit-schwarz', 'body letter', {}, metal((u, v) => { letterH(u, v); }), { list: [['Schwarz', { body: coat('#3a3a3c'), letter: shiny('#c8a850') }, 'Cerakote, letter in bare metal']] });

// --- RAMA WORKS: Harvest -------------------------------------------------
// An apple with a leaf and a stem stands in a round pit that goes down in two steps.
const APPLE = [0.02, 0.1, 0.1, 0.118, 0.18, 0.07, 0.218, -0.02, 0.2, -0.13, 0.13, -0.23, 0.05, -0.29, 0, -0.27, -0.05, -0.29, -0.13, -0.245, -0.205, -0.13, -0.228, -0.02, -0.2, 0.07, -0.13, 0.118, -0.05, 0.1], LEAF = [-0.1, 0.09, -0.145, 0.235, -0.06, 0.225, -0.005, 0.17, 0, 0.09];
found('rama-harvest', 'body pit apple', { pit: 'body', apple: 'body' }, metal((u, v) => {
  if (above() > 0.1) return;
  const r = hypot(u + 0.005, (v + 0.01) * 0.95);
  sunk(r - 0.44, 0, 0.045); sunk(r - 0.38, 1, 0.1);
  if (r < 0.4) raised(min(poly(u, v, APPLE), poly(u, v, LEAF), line(u, v, 0.03, 0.09, 0.05, 0.215, 0.026)), 2, -0.02, 0.01);
}), { list: [['Polished brass', { body: shiny('#dcc070'), pit: shiny('#b8953f'), apple: shiny('#e2c878') }, 'Polished brass']] });

// --- RAMA WORKS: Hazakura ------------------------------------------------
// The face of a cat with a heart on its forehead, round tufts of whiskers and a small mouth, in a shallow pocket.
const CAT = [-0.1, 0.225, -0.2, 0.285, -0.29, 0.32, -0.345, 0.29, -0.375, 0.2, -0.375, 0.05, -0.38, -0.1, -0.36, -0.2, -0.29, -0.24, -0.2, -0.295, -0.1, -0.325, 0, -0.335], CATS = [...CAT, ...CAT.flatMap((c, i) => (i & 1 ? [] : [-c - 0.01, CAT[i + 1]])).reduceRight((o, c, i, a) => (i & 1 ? o : [...o, a[i], a[i + 1]]), [])];
found('rama-hazakura', 'body face red pink', { face: 'body', pink: 'red' }, metal((u, v) => {
  if (above() > 0.1 || disc(u, v, 0.56) > 0) return;
  const a = abs(u + 0.005);
  sunk(min(poly(u, v, CATS), disc(a - 0.385, v + 0.055, 0.062), disc(a - 0.37, v + 0.185, 0.066)), 1, 0.03);
  raised(min(disc(a - 0.036, v - 0.143, 0.04), poly(a, v, [0, 0.16, 0.05, 0.16, 0.073, 0.13, 0, 0.055, -0.05, 0.1]), path(a, v, [0.255, -0.1, 0.32, -0.077, 0.39, -0.073], 0.022), path(a, v, [0.25, -0.17, 0.31, -0.178, 0.375, -0.21], 0.022)), 2, -0.012, 0.01);
  raised(min(disc(a - 0.155, v, 0.05, 0.088), path(a, v, [0, -0.135, 0.035, -0.152, 0.068, -0.132], 0.024), disc(a, v + 0.115, 0.028)), 3, -0.012, 0.01);
}), { list: [
  ['e-White', { body: coat('#efeeec'), red: '#f5304a', pink: '#f7638c' }, 'Aluminium with a white e-coat, enamel'], ['Pink', { body: anod('#cf9cb0'), face: '#f3f1ef', red: anod('#b9808f'), pink: anod('#b9808f') }, 'Anodised aluminium, enamel']] });

// --- Monokei: Hanok ------------------------------------------------------
// A black roof tile: the top goes down a step in the middle, and from its front edge hangs a pointed plate with a lotus and two dots in white.
const PLATE = [0.62, 1.3, 0.62, 1.05, 0.595, 0.86, 0.51, 0.68, 0.37, 0.53, 0.2, 0.43, 0, 0.36, -0.2, 0.43, -0.37, 0.53, -0.51, 0.68, -0.595, 0.86, -0.62, 1.05, -0.62, 1.3];
found('monokei-hanok', 'body line', {}, metal((u, v) => { sunk(v + 0.03, 0, 0.1); }, { wx: 0.7, wy: 0.74, cy: 0.04, high: 1.2, tilt: 0, dish: 0.07, corner: 0.09, sides: (x, y, z) => {
  if (y > -0.5 || z < 0.25) return;
  const t = z / 1.2, s = 0.04 * t - 1 + 0.26 * t - y, d = max(poly(x, z, PLATE), above() + 0.1);
  add(smax(d, max(s - 0.1, -s - 0.12), 0.02), 0);
  if (s < 0.07) return;
  const a = abs(x), mid = leaf(x, z, 0, 0.51, 0, 0.93, 0.095);
  carve(max(min(edge(d + 0.05, 0.021), disc(a - 0.42, z - 0.9, 0.058, 0.064), edge(mid, 0.017), max(edge(leaf(a, z, 0, 0.5, 0.3, 0.8, 0.095), 0.017), -mid)), 0.085 - s), 0.008, 1);
} }), { list: [['Dark grey', { body: coat('#5d6063'), line: '#f2eee6' }, 'Metal with a dull dark coat, white lines']] });

// --- Captus: Hellas Pillar -----------------------------------------------
// A pale blue cap with a Greek key pattern along both sides of the top. In each side four fluted Doric pillars stand in tall niches.
const KEY = [0.42, 0, 0.42, 0.08, 0.55, 0.08, 0.55, 0.325, 0.485, 0.325, 0.485, 0.15, 0.42, 0.15, 0.42, 0.385];
found('captus-hellas-pillar', 'body key', {}, metal((u, v) => {
  const a = abs(u) / 1.07, b = v / 0.937, q = 0.81 - b;
  if (above() > 0.1 || a < 0.3) return;
  const field = rect(a - 0.481, b, 0.135, 0.74, 0.01), c = q - 0.385 * clamp(floor(q / 0.385), 0, 3);
  sunk(max(field, -min(path(a, c, KEY, 0.019), line(a, c, 0.42, 0, 0.65, 0, 0.019), line(a, c, 0.42, 0.385, 0.65, 0.385, 0.019))), 1, 0.012);
}, { wx: 0.69, wy: 0.74, cy: 0.03, high: 1.12, corner: 0.09, sides: (x, y, z) => {
  const t = clamp(z / 1.12), s = 1 - 0.31 * t - abs(x), k = 1 - 0.24 * t;
  if (s > 0.35 || abs(z - 0.5) > 0.55) return;
  const q = every((y - 0.08) / k, 4, 0.42) * k, w = 0.165 * k;
  carve(max(abs(q) - w, abs(z - 0.52) - 0.42, s - 0.13), 0.01, 0);
  add(max(hypot(q, s - w - 0.02) - w * 0.96 + 0.014 * cos(atan2(q, s - w - 0.02) * 12), z - 1, 0.13 - z), 0);
} }), { step: 0.7, list: [['Pale blue', { body: coat('#a3c4db'), key: '#e8c998' }, 'Aluminium']] });

// --- HIBI: Gladiator -----------------------------------------------------
// A gladiator's helmet that fills the top: a smooth crown over two brows, half-round eyes, a nose guard that ends in a point, and cheek guards beside an open mouth.
const both = (p) => [...p, ...p.reduceRight((o, c, i, a) => (i & 1 || !c ? o : [...o, -c, a[i + 1]]), [])];
const HELMET = both([0, 0.77, 0.5, 0.52, 0.56, 0.44, 0.59, 0.28, 0.575, 0.1, 0.53, -0.1, 0.48, -0.26, 0.43, -0.35, 0.365, -0.42, 0.305, -0.95]), CROWN = both([0, 0.77, 0.5, 0.52, 0.34, 0.46, 0.19, 0.38, 0.07, 0.29, 0.025, 0.2, 0, 0.18]);
const VISOR = both([0, 0.15, 0.45, 0.15, 0.49, 0.1, 0.49, 0.02, 0.45, -0.1, 0.4, -0.17, 0.3, -0.25, 0.265, -0.3, 0.12, -0.95]), EYE = [0.06, 0.13, 0.45, 0.13, 0.47, 0.09, 0.465, 0, 0.42, -0.08, 0.34, -0.135, 0.26, -0.15, 0.18, -0.135, 0.11, -0.09, 0.07, 0], NOSE = both([0, 0.17, 0.04, 0.17, 0.05, 0, 0.095, -0.18, 0, -0.29]), POINT = both([0, 0, 0.05, 0, 0.12, -0.29, 0, -0.45]);
/** HIBI's flower as a ring of petals, cut into the back. */
const hibi = (x, y, z, o) => { if (y < 0.7 || abs(z - 0.38) > 0.25) return; const t = z / o.high, r = hypot(x, z - 0.38), s = o.cy * t + 1 + (o.wy - 1) * t - y, a = atan2(z - 0.38, x), n = (2 * PI) / 10, w = a - n * round(a / n); carve(max(hypot(r * cos(w) - 0.125, r * sin(w)) - 0.03, s - 0.035), 0.01, 0); };
const HB = { wx: 0.65, wy: 0.77, cy: 0.05, high: 1.08 };
/** How far a point is outside the slanted sides of such a cap: front and back, or left and right. */
const past = (o, w, at, z) => (at - 1 + ((1 - w) * z) / o.high) * 0.96;
found('hibi-gladiator', 'body eye', { eye: 'body' }, metal((u, v, x, y, z) => {
  const r = above(), a = abs(u);
  if (r > 0.25) return;
  const bend = 0.08 - 0.2 * a * a, h = smax(poly(u, v, HELMET), past(HB, 0.72, -y, z), 0.02);
  add(smax(h, max(r - bend, -r - 0.1), 0.015), 0);
  add(smax(poly(u, v, CROWN), max(r - 0.105 + 0.12 * a * a, -r - 0.1), 0.012), 0);
  carve(max(poly(u, v, VISOR), -0.025 - r), 0.012, 0);
  carve(max(poly(a, v, EYE), -0.11 - r), 0.012, 1);
  add(smax(poly(u, v, POINT), max(r - 0.03 - 0.2 * (v + 0.38), -r - 0.1), 0.01), 0);
  add(smax(poly(u, v, NOSE), max(r - 0.085, -r - 0.1), 0.01), 0);
}, { ...HB, sides: (x, y, z) => hibi(x, y, z, HB) }), { step: 0.7, list: [['Gold', { body: anod('#c6b98c'), eye: anod('#a3936a') }, 'Gold anodised aluminium']] });

// --- HIBI: Gladiator Colosseum -------------------------------------------
// The Colosseum stands out from the rounded top as a bent band, four rows of arches high on the left, where the outer wall is left, and three on the right.
const RUIN = [-0.8, -0.48, -0.64, -0.52, -0.35, -0.585, 0, -0.61, 0.35, -0.585, 0.64, -0.52, 0.8, -0.48, 0.8, 0.14, 0.64, 0.21, 0.4, 0.31, 0.2, 0.365, 0, 0.385, -0.26, 0.35, -0.33, 0.62, -0.265, 0.66, -0.29, 0.7, -0.38, 0.68, -0.52, 0.59, -0.64, 0.46, -0.8, 0.34];
const PANELS = [[-0.61, -0.32, -0.12, -0.31, -0.12, -0.535, -0.35, -0.51, -0.61, -0.455], [0.11, -0.31, 0.61, -0.325, 0.61, -0.46, 0.35, -0.505, 0.11, -0.53], [-0.6, -0.09, -0.35, -0.035, 0, -0.01, 0.35, -0.045, 0.595, -0.11, 0.595, -0.255, -0.61, -0.255], [-0.58, 0.185, -0.4, 0.255, -0.215, 0.3, -0.12, 0.045, -0.35, 0.02, -0.58, -0.025], [0.1, 0.32, 0.35, 0.265, 0.57, 0.185, 0.57, -0.03, 0.35, 0.02, 0.1, 0.05], [-0.555, 0.47, -0.37, 0.61, -0.3, 0.34, -0.57, 0.25]];
const ARCHES = [-0.475, -0.49, -0.36, -0.27, -0.52, -0.365, 0.26, -0.52, -0.37, 0.46, -0.48, -0.36, -0.475, -0.27, -0.125, -0.28, -0.27, -0.125, 0.255, -0.27, -0.125, 0.45, -0.27, -0.13, -0.455, 0, 0.135, -0.27, 0.035, 0.175, 0.24, 0.035, 0.175, 0.44, 0, 0.135, -0.45, 0.28, 0.475], arch = (u, v, c, foot, top, w) => rect(u - c, v - (foot + top) / 2, w, (top - foot) / 2, w * 0.95);
const RB = { wx: 0.66, wy: 0.77, cy: 0.05, high: 1.03, dish: -0.06, tilt: 0.02 };
found('hibi-gladiator-colosseum', 'body arch', { arch: 'body' }, metal((u, v, x, y, z) => {
  const r = above();
  if (r > 0.25) return;
  add(smax(poly(u, v, RUIN), smax(max(r - 0.05 + 0.06 * v, -r - 0.09), past(RB, RB.wx, abs(x), z) - 0.02, 0.02), 0.01), 0);
  if (r < -0.1) return;
  let p = 1e9, a = 1e9, w = 1e9;
  for (const q of PANELS) p = min(p, poly(u, v, q));
  for (let i = 0; i < ARCHES.length; i += 3) { const c = ARCHES[i], foot = ARCHES[i + 1], top = ARCHES[i + 2]; if (abs(u - c) > 0.16) continue; a = min(a, arch(u, v, c, foot - 0.1, top, 0.073)); w = min(w, arch(u, v, c, foot + 0.005, top - 0.042, 0.034)); }
  a = min(a, arch(u, v, -0.015, -0.6, -0.1, 0.115)); w = min(w, arch(u, v, -0.015, -0.535, -0.165, 0.062));
  sunk(max(p, -a), 0, -0.022 + 0.06 * v); sunk(w, 1, 0.01 + 0.06 * v);
}, { ...RB, sides: (x, y, z) => hibi(x, y, z, RB) }), { step: 0.7, list: [['Gold', { body: anod('#c6b98c'), arch: anod('#9a8a60') }, 'Gold anodised aluminium']] });
