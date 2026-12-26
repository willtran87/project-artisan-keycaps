// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, smax, smin, smooth, ball, egg, box, limb, cap, tube } from '../../render/sdf.js';
import { long } from '../wide/wide.js';
import { every } from '../parts.js';
import { metal, flat, path, edge, disc, line, poly, rect, anod, shiny } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sqrt, sign, PI } = Math;

/** What two shapes have in common. */

// --- NZ Caps: No Man Left Behind -------------------------------------------
// A dead astronaut: a skull under a glass dome that is nearly as wide as the key, in a black suit with a ribbed hose laid
// round its hem, an air tank at each back corner and the shell of the helmet rising behind the dome.
/** A skull pressed into a glass dome: p across and q up its face, n out of it, in dome radii; k is that radius. */
const bubbleSkull = (p, q, n, k, skull, hole) => {
  if (n < 0.02) return;
  const a = abs(p), up = dist();
  const head = min(disc(a, q - 0.3, 0.76, 0.62), poly(a, q, [0, 0.4, 0.76, 0.3, 0.72, 0.02, 0.78, -0.16, 0.7, -0.34, 0.5, -0.44, 0.44, -0.8, 0.26, -0.92, 0, -0.94]) - 0.02);
  add(smax(head * k, up - 0.045, 0.07), skull);
  const top = dist();
  carve(egg(a - 0.37, q - 0.02 + 0.14 * (a - 0.37), n - 0.96, 0.27, 0.215, 0.26) * k, 0.06, hole);
  carve(max((poly(a, q, [0, -0.13, 0.06, -0.15, 0.17, -0.42, 0.07, -0.46, 0, -0.4]) - 0.01) * k, -0.1 - top), 0.02, hole);
  // The hollows under the cheekbones, and the bite.
  carve(egg((a - 0.6) * 0.9 + (q + 0.58) * 0.3, q + 0.58, n - 0.78, 0.13, 0.17, 0.2) * k, 0.06, hole);
  if (a < 0.4) carve(max(min(abs(q + 0.74 - 0.1 * a * a) - 0.03, max(min(a, abs(a - 0.14), abs(a - 0.28)) - 0.018, abs(q + 0.68) - 0.1)) * k, -0.04 - top), 0.01, hole);
};
found('nz-no-man-left-behind', 'body dome skull hole', { hole: 'dome' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.02, Z = z - 0.86, b = ball(x, Y, Z, 0);
  begin();
  add(cap(x, y, z, 0.66, 0.08, 0, 0.66), 0);
  // The dome.
  add(b - 0.77, 1);
  if (dist() > 0.4) return dist() - 0.12;
  if (b < 0.95) bubbleSkull(x / 0.77, (Y * 0.8 + Z * 0.6) / 0.77, (Z * 0.8 - Y * 0.6) / 0.77, 0.77, 2, 3);
  // The shell of the helmet: low in front, up over the back.
  const back = (y - 0.24) * 0.925 - (z - 0.5) * 0.38, low = 0.6 - 0.12 * y - z, cut = min(-back, -low);
  add(smax(b - 0.83, cut, 0.03), 0);
  add(hypot(b - 0.81, cut) - 0.05, 0);
  // Bolts on its back rim.
  add(min(limb(ax, y, z, 0.24, 0.58, 1.36, 0.27, 0.65, 1.42, 0.055), limb(ax, y, z, 0.54, 0.52, 1.2, 0.6, 0.57, 1.25, 0.055), limb(ax, y, z, 0.76, 0.36, 0.88, 0.82, 0.39, 0.9, 0.055)), 0);
  // Ear pieces, tanks.
  add(smax(hypot(y - 0.2, z - 0.52) - 0.17, abs(ax - 0.84) - 0.08, 0.04), 0);
  carve(smax(hypot(y - 0.2, z - 0.52) - 0.09, 0.88 - ax, 0.02), 0.02);
  const t = hypot(ax - 0.8, y - 0.8);
  add(smax(t - 0.155 - 0.025 * smooth(0.02, 0, abs(abs(z - 0.52) - 0.07) - 0.02), max(z - 0.98, -z), 0.04), 0);
  carve(max(t - 0.085, 0.9 - z), 0.03);
  // The hose, ribbed all along, and the pleats of the neck above it.
  const a = atan2(x, 0.1 - y), h = rect(x, y - 0.02, 0.86, 0.86, 0.36);
  if (y < 0.2) {
    add(smax(hypot(h, z - 0.27) - 0.13 - 0.05 * sqrt(abs(cos(a * 11))), y - 0.12, 0.04), 0);
    add(smax(hypot(h + 0.17, z - 0.5) - 0.07 - 0.03 * abs(cos(a * 15)), y + 0.1, 0.04), 0);
  }
  // The box on the chest.
  add(smax(rect(x, z - 0.36, 0.13 + 0.12 * (z - 0.36), 0.18, 0.02), abs(y + 0.93) - 0.14, 0.03), 0);
  return dist();
}, { step: 0.7, list: [
  ['OG', { body: { c: '#2a2a2e', matte: true }, dome: { c: '#a8772a', clear: 0.6 }, skull: { c: '#dfb866', flake: '#fff0c0', density: 0.04 }, hole: '#5c370f' }, 'Resin, clear over a painted skull'],
  ['CPR', { body: anod('#b5623c'), dome: { c: '#c9b8a4', clear: 0.6 }, skull: { c: '#e6e0d8', flake: '#ffffff', density: 0.04 }, hole: '#94826c' }, 'Resin, clear over a painted skull'],
  ['Cosmic', { body: '#8c1f4a', dome: { c: '#b9bfc0', clear: 0.6 }, skull: { c: '#e4e9e8', flake: '#ffffff', density: 0.04 }, hole: '#868c8c' }, 'Resin, clear over a painted skull'],
  ['Dark green and gold', { body: anod('#3c5a4c'), dome: { c: '#a8772a', clear: 0.6 }, skull: { c: '#dfb866', flake: '#fff0c0', density: 0.04 }, hole: '#5c370f' }, 'Resin, clear over a painted skull'],
] });

// --- NZ Caps: Man Overboard ------------------------------------------------
// An old diving helmet with a drowned diver in it: a skull behind the big round window, a port at each side with a cross in it,
// a valve beside the window, two stubs of pipe on the crown, a bolted collar, and an air hose that comes round to the breast plate.
found('nz-man-overboard', 'body trim glass skull hole base', { trim: 'body', hole: 'glass', base: 'glass' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.02, Z = z - 1.0, b = hypot(x, Y, Z);
  begin();
  add(cap(x, y, z, 0.86, 0.1, 0, 0.72), 0);
  add(b - 0.86, 0);
  if (dist() > 0.4) return dist() - 0.16;
  // The breast plate is arched at the sides, and the clear key shows under it.
  carve(max(hypot(y, z + 0.12) - 0.5, 0.86 - ax), 0.02, 5);
  // Collar: a flange, and a band with bolts under it.
  const R = hypot(x, Y), S = atan2(x, -Y);
  add(smax(R - 0.98, abs(z - 0.66) - 0.04, 0.03), 0);
  add(smax(R - 0.91, abs(z - 0.56) - 0.1, 0.03), 0);
  const w = S - (PI / 9) * round(S / (PI / 9)), bx = R * cos(w), by = R * sin(w);
  add(limb(bx, by, z, 0.88, 0, 0.54, 1.0, 0, 0.54, 0.066), 1);
  // The window and the skull in it: p across, q up, n out of the window.
  const q = Y * 0.6 + Z * 0.8, n = Z * 0.6 - Y * 0.8, r = hypot(x, q - 0.02);
  if (n > 0.3) {
    carve(max(r - 0.5, 0.5 - n), 0.02, 2);
    add(max(b - 0.8, r - 0.52), 2);
    if (r < 0.6) bubbleSkull(x / 0.46, q / 0.46 + 0.06, 1 + (n - 0.79) / 0.46, 0.46, 3, 4);
    add(smax(max(min(r - 0.6, max(ax + abs(q - 0.02) - 0.98, max(ax, abs(q - 0.02)) - 0.58)), 0.485 - r), max(b - 0.95, n - 0.78), 0.04), 1);
    add(smax(hypot(ax - 0.47, abs(q - 0.02) - 0.45) - 0.055, b - 0.99, 0.03), 1);
  }
  // Ports at the sides, a valve at the front right.
  const e = hypot(y - 0.12, z - 1.02);
  add(smax(max(e - 0.32, 0.2 - e), abs(ax - 0.82) - 0.1, 0.04), 1);
  paint(max(e - 0.21, 0.7 - ax), 2);
  add(max(min(abs(y - 0.12 - z + 1.02), abs(y - 0.12 + z - 1.02)) - 0.04, e - 0.24, abs(ax - 0.84) - 0.04), 1);
  const vx = x * 0.8 - Y * 0.6, vy = x * 0.6 + Y * 0.8, f = hypot(vy, Z + 0.1);
  add(smax(f - 0.15, abs(vx - 0.86) - 0.07, 0.03), 1);
  carve(max(abs(vy - Z - 0.1) - 0.025, f - 0.11, 0.88 - vx), 0.01, 2);
  // Pipe stubs on the crown.
  add(limb(ax, y, z, 0.24, 0.2, 1.7, 0.3, 0.26, 1.88, 0.075, 0.075), 1);
  // The hose along the left side, its end at the front, and the knob at the right.
  const hose = tube(x, y, z, [-0.92, 0.78, 0.5, 0.1, -1.0, 0.1, 0.46, 0.1, -0.98, -0.5, 0.42, 0.1, -0.82, -0.86, 0.36, 0.1, -0.56, -0.97, 0.32, 0.1]);
  add(hose - 0.025 * abs(sin((x - y) * 16)), 1);
  add(smax(hypot(x + 0.52, z - 0.31) - 0.2, abs(y + 0.95) - 0.09, 0.05), 1);
  add(smax(abs(hypot(x - 0.52, z - 0.31) - 0.13) - 0.06, abs(y + 0.93) - 0.1, 0.04), 1);
  add(box(x - 0.52, y + 0.95, z - 0.42, 0.045, 0.1, 0.12, 0.02), 1);
  return dist();
}, { step: 0.7, list: [
  ['Copper Patina', { body: anod('#a4532e'), trim: { c: ['#8d5344', '#7d8890', '#a35c40'], mix: 'marble', scale: 2, metal: true, satin: true }, glass: '#26262b', skull: { c: '#c2c6cb', metal: true, satin: true }, hole: '#26262b', base: { c: '#c9ccc8', clear: 0.6 } }, 'Resin, painted by hand'],
  ['Tarnished Silver', { body: anod('#9b9da1'), trim: anod('#83868b'), glass: '#2b2416', skull: { c: '#d9ae4a', metal: true, satin: true }, hole: '#33260f', base: { c: '#c9c39a', clear: 0.6 } }, 'Resin, painted by hand'],
] });

// --- NZ Caps: Crypt --------------------------------------------------------
// A heap of little skulls cast in clear resin: one looks up out of the top, one out of each front corner, one out of the side.
/** Where a skull lies: its middle, the way it faces (degrees: 0 right, 90 back; then how far up) and how far it is tipped over. */
const lying = (cx, cy, cz, way, up, tip, k = 1) => {
  const a = (way * PI) / 180, e = (up * PI) / 180, t = (tip * PI) / 180, n = [cos(a) * cos(e), sin(a) * cos(e), sin(e)], r = [-sin(a), cos(a), 0];
  const q = [n[1] * r[2] - n[2] * r[1], n[2] * r[0] - n[0] * r[2], n[0] * r[1] - n[1] * r[0]];
  return { c: [cx, cy, cz], k, n, p: r.map((v, i) => v * cos(t) + q[i] * sin(t)), q: r.map((v, i) => q[i] * cos(t) - v * sin(t)) };
};
let P = 0, Q = 0, N = 0;
const turn = (x, y, z, { c, k, p, q, n }) => { const X = (x - c[0]) / k, Y = (y - c[1]) / k, Z = (z - c[2]) / k; P = X * p[0] + Y * p[1] + Z * p[2]; Q = X * q[0] + Y * q[1] + Z * q[2]; N = X * n[0] + Y * n[1] + Z * n[2]; };
/** A whole skull 0.8 wide, at P, Q and N; the middle of its head is at 0. */
const skullBone = () => {
  const a = abs(P);
  let d = egg(P, Q - 0.05, N + 0.12, 0.38, 0.38, 0.46);
  d = smin(d, limb(a, Q, N, 0.06, -0.02, 0.29, 0.27, -0.03, 0.18, 0.07, 0.06), 0.06);
  d = smin(d, limb(a, Q, N, 0.27, -0.03, 0.18, 0.25, -0.25, 0.14, 0.06, 0.07), 0.05);
  return smin(d, box(P, Q + 0.42, N - 0.14, 0.17, 0.2, 0.16, 0.08), 0.08);
};
const skullHoles = (shut) => {
  const a = abs(P);
  if (N < 0) return 9;
  return min(egg(a - 0.155, Q + 0.12, N - 0.3, 0.115, 0.1, 0.17), max(poly(a, Q, [0, -0.2, 0.03, -0.21, 0.07, -0.34, 0, -0.33]), 0.16 - N), shut ? 9 : max(abs(Q + 0.48) - 0.018, a - 0.14, 0.2 - N));
};
const heap = (x, y, z, list, skull, hole, stain, gap, inside) => {
  let d = 9, e = 9, near = list[0];
  for (const s of list) {
    if (hypot(x - s.c[0], y - s.c[1], z - s.c[2]) - 0.64 * s.k > min(d + 0.08, 0.12)) continue;
    turn(x, y, z, s);
    const f = skullBone() * s.k;
    if (f < d) { e = d; d = f; near = s; } else if (f < e) e = f;
  }
  if (d > 0.3) return;
  const at = smax(d, inside, 0.08), mine = at < dist();
  add(at, skull);
  if (d > 0.04 || !mine) return;
  turn(x, y, z, near);
  const h = skullHoles(near.shut) * near.k;
  paint(min(h - 0.04, max(e - d - 0.07, -0.035 - d)), stain); paint(max(e - d - 0.03, -0.03 - d), gap);
  if (h < 0.2) carve(h, 0.02, hole);
};
const CRYPT = [
  { ...lying(-0.02, 0.1, 0.74, -56, 60, -8, 0.98), shut: true }, lying(0.42, -0.52, 0.55, -50, 26, 5, 1.04), lying(-0.5, -0.56, 0.42, -138, 20, -20, 0.95), lying(0.54, 0.4, 0.56, -10, 26, -6, 1.06),
  lying(0.54, 0.04, 0.6, -24, 24, 8, 0.92), lying(-0.26, 0.53, 0.65, 125, 25, 0, 1.02), lying(-0.4, -0.36, 0.69, -140, 30, 16, 0.92), lying(0.28, 0.62, 0.5, 84, 20, 8, 1.0), lying(-0.56, 0.2, 0.5, 184, 22, 10, 0.95), lying(-0.06, -0.64, 0.38, -92, 20, 16, 0.9),
];
found('nz-crypt', 'body skull hole gap stain', { gap: 'hole', stain: 'skull' }, metal(() => {}, { sides: (x, y, z) => {
  const d = dist();
  begin();
  add(d + 0.09 + 0.12 * smooth(0.8, 1, z), 3);
  if (d < 0.05) heap(x, y, z, CRYPT, 1, 2, 4, 3, max(d, 0.07 - z));
  add(max(d, z - 0.08), 0);
} }), { step: 0.6, list: [
  ['Bone', { body: { c: '#a89a82', clear: 0.7 }, skull: '#ecdfc4', stain: '#b98d54', hole: '#33200f', gap: '#5e4020' }, 'Painted resin skulls in clear resin'],
  ['Gold', { body: { c: '#94855a', clear: 0.7 }, skull: shiny('#d3a23c'), stain: shiny('#8f6420'), hole: '#241705', gap: '#3f290d' }, 'Painted resin skulls in clear resin'],
  ['Silver', { body: { c: '#989ca1', clear: 0.7 }, skull: shiny('#c3c6ca'), stain: shiny('#7d8086'), hole: '#1f2024', gap: '#34363b' }, 'Painted resin skulls in clear resin'],
] });

// --- NZ Caps: Long Live The King -------------------------------------------
// A dead king laid out on his tomb, cast in clear resin: a skull in a hood of mail, a ragged gold crown fallen back from it, and the
// mail hanging down over the stone blocks. The wide one shows more of him: bare ribs, hips and a sword hilt, and vines on the stone.
/** His head: s says how it lies. */
const kingHead = (x, y, z, s, mail, bone, hole, crown) => {
  turn(x, y, z, s);
  const k = s.k, r = hypot(P, N + 0.3 - 0.2 * Q), rib = 0.012 * sin(24 * (Q + 0.6 * abs(P))), w = atan2(P, N + 0.2), face = disc(P, Q + 0.14, 0.35, 0.47);
  melt((egg(P, Q - 0.02, N + 0.08, 0.5, 0.62, 0.54) + rib) * k, 0.12, mail);
  if (N > 0) carve(max(face, 0.02 - N) * k, 0.05, hole);
  const b = skullBone();
  add(max(b, face - 0.02) * k, bone);
  if (b < 0.1 && N > 0) carve(skullHoles() * k, 0.02, hole);
  const top = 0.62 + 0.16 * abs(((w * 9) / (2 * PI) + 20) % 1 - 0.5) * 2 + 0.05 * sin(w * 5);
  add(smax(abs(r - 0.5 - 0.06 * smooth(0.2, 0.8, Q)) - 0.05, max(0.3 - Q, Q - top), 0.04) * 0.8 * k, crown);
};
/** Blocks of stone in three courses, w to either side at the foot. */
const tomb = (x, y, z, w, high, stone, seam) => {
  const t = 0.24 * z, e = rect(x, y, w - t, 0.9 - t, 0.06), side = abs(x) - (w - t) > abs(y) - (0.9 - t), u = side ? y : x, row = floor(z / (high / 3));
  add(smax(e, z - high, 0.05), stone);
  if (e > -0.05 && dist() < 0.05 && z < high - 0.02 && z > 0.1) {
    const v = z - (high / 3) * round(z / (high / 3)), o = u + (row & 1 ? 0.3 : 0) + 6.3, c = o - 0.62 * round(o / 0.62);
    carve(max(min(abs(v), abs(c)) - 0.016, -e - 0.05), 0.02, seam);
  }
};
const KING = lying(0.1, -0.06, 0.84, -84, 40, 42, 1.0), KING2 = lying(-0.98, -0.12, 0.96, -88, 46, 52, 0.72);
found('nz-long-live-the-king', 'body stone mail bone hole crown seam vine', { seam: 'hole', vine: 'stone' }, (x, y, z) => {
  begin();
  add(max(cap(x, y, z, 0.7, 0.05, 0, 1.3), z - 0.09), 0);
  tomb(x, y, z, 0.9, 0.6, 1, 6);
  if (dist() > 0.9) return dist() - 0.4;
  // The mail hangs over the front of the stone in two flaps, and down the side at his feet.
  const t = 0.24 * z, f = 0.012 * sin(34 * (z + 0.25 * sin(x * 4))), over = rect(x, y, 0.95 - t, 0.95 - t, 0.1);
  add(smax(over + f, max(z - 0.67, -0.34 - 0.3 * (0.6 - z) - x, y - 0.4, 0.04 + 0.32 * (1 - smooth(0.05, 0.34, abs(x - 0.46))) - z), 0.06), 2);
  kingHead(x, y, z, KING, 2, 3, 4, 5);
  return dist();
}, { step: 0.6,
  wide: (h) => (x, y, z) => {
    begin();
    add(max(long(x, y, z, h, 0.7, 0.05, 0, 1.3), z - 0.09), 0);
    tomb(x, y, z, h - 0.12, 0.62, 1, 6);
    if (dist() > 0.9) return dist() - 0.4;
    // Vines over the stone.
    const e = rect(x, y, h - 0.12 - 0.24 * z, 0.9 - 0.24 * z, 0.06), u = abs(x) - h > abs(y) - 1 ? y : x;
    if (abs(e) < 0.2 && z < 0.7) for (const [a, b, m] of [[0, 0.32, 2.3], [2.6, 0.3, 1.7]]) add(hypot(z - b - 0.17 * sin(u * m + a), e) * 0.8 - 0.026, 7);
    if (z < 0.5) return dist();
    kingHead(x, y, z, KING2, 2, 3, 4, 5);
    // His body in its mail, torn open over the ribs.
    const g = 0.01 * sin(30 * (x + 0.3 * z)), q = (y + 0.02) * 0.64 + (z - 0.9) * 0.77, n = (z - 0.9) * 0.64 - (y + 0.02) * 0.77;
    melt(egg(x + 0.1, y + 0.05, z - 0.62, 1.0, 0.7, 0.13) + g, 0.05, 2);
    melt(egg(x - 0.12, y - 0.02, z - 0.88, 0.72, 0.52, 0.46) + g, 0.14, 2);
    const hole = disc(x - 0.24, q + 0.02, 0.44, 0.31);
    if (n > 0) {
      carve(max(hole, 0.12 - n), 0.05, 4);
      const w = every(x - 0.24 - 0.35 * q, 6, 0.145);
      add(max(hypot(w, max(0, abs(egg(x - 0.12, y - 0.02, z - 0.88, 0.68, 0.48, 0.42)) - 0.02)) - 0.036, hole - 0.02), 3);
    }
    // Hips, the bones of an arm, the hilt of his sword.
    add(limb(x, y, z, 0.75, 0.06, 0.86, 1.2, 0.04, 0.8, 0.13, 0.12), 3);
    for (const [a, b, c] of [[1.38, -0.3, -0.5], [1.36, 0.36, 0.5]]) {
      const X = x - a, Y = y - b, Z = z - 0.86, U = Y * 0.8 + Z * c * 1.2, V = Z * 0.8 - Y * c * 1.2;
      melt(egg(X + 0.25 * U * sign(b), U, V, 0.3 + 0.12 * smooth(-0.2, 0.2, X), 0.27, 0.1), 0.08, 3);
      melt(limb(X, U, V, 0.1, 0, 0, 0.42, 0.1 * sign(b), 0.04, 0.1, 0.13), 0.06, 3);
      carve(egg(X + 0.04, U, V - 0.16, 0.2, 0.14, 0.12), 0.08, 3);
    }
    add(limb(x, y, z, 0.66, -0.34, 0.8, 1.14, -0.36, 0.74, 0.07, 0.06), 3);
    add(min(limb(x, y, z, 0.78, 0.4, 0.9, 0.62, 0.36, 1.32, 0.045), ball(x - 0.61, y - 0.36, z - 1.35, 0.085), limb(x, y, z, 0.54, 0.24, 1.08, 0.92, 0.5, 1.14, 0.05)), 5);
    return dist();
  }, list: [
  ['The King', { body: { c: '#a9adad', clear: 0.7 }, stone: '#625d5b', mail: anod('#806a60'), bone: '#e3cf9f', hole: '#2a1d14', crown: shiny('#c98a24'), vine: '#2f7a3c' }, 'Painted resin in clear resin'],
  ['The King 2u', { body: { c: '#a9adad', clear: 0.7 }, stone: '#6f6260', mail: anod('#806a60'), bone: '#e3cf9f', hole: '#2a1d14', crown: shiny('#c98a24'), vine: '#2f7a3c' }, 'Painted resin in clear resin'],
] });

// --- Nuxros: Sebas ---------------------------------------------------------
// A small vampire in a hood with long hanging ears, looking straight up: a beret with a cross pulled down over flat black eyes,
// a wide grin with two square teeth, a collar with a pendant, a button on the front and stitches on the ears.
found('nuxros-sebas', 'body ear hat face eye light cross nose collar gem button', { hat: 'body', light: 'face', nose: 'eye', button: 'ear', gem: 'eye' }, (x, y, z) => {
  const ax = abs(x), v = y;
  begin();
  const b = smax(cap(x, y, z, 0.84, 0.3, 0, 1.28), egg(x, y - 0.02, z - 0.28, 1.16, 1.16, 0.98), 0.12);
  add(b, 0);
  if (b > 0.36) return b - 0.12;
  // The opening of the hood: round above, narrowing to the collar.
  const open = smin(disc(x, v - 0.2, 0.7, 0.7), disc(x, v + 0.52, 0.36, 0.3), 0.12);
  if (z > 0.5 && b < 0.16) {
    carve(max(open, -b - 0.11), 0.05, 0);
    melt(hypot(open - 0.03, b + 0.01) - 0.045, 0.05, 0);
    const face = smin(disc(x, v - 0.1, 0.63, 0.5), disc(x, v + 0.12, 0.6, 0.3), 0.1);
    add(smax(max(face, -v - 0.52), b + 0.03 + 0.1 * smooth(-0.1, -0.6, v), 0.07), 3);
    // Collar, two flaps with the pendant between them.
    add(smax(poly(ax, v, [0.0, -0.5, 0.08, -0.46, 0.3, -0.42, 0.35, -0.58, 0.24, -0.72, 0.03, -0.76, 0.03, -0.66, 0.0, -0.64]) - 0.01, b + 0.02, 0.04), 8);
    const up = dist();
    carve(max(poly(ax, v, [0, -0.53, 0.1, -0.7, 0, -0.71]), -up - 0.03), 0.01, 9);
    add(max(hypot(x, v + 0.665) - 0.035, up - 0.02), 5);
    // Eyes under the brim, and the grin.
    carve(max(disc(ax - 0.34, v - 0.22, 0.235, 0.215), v - 0.24, -up - 0.03), 0.015, 4);
    paint(max(poly(ax, v, [0.285, 0.24, 0.375, 0.24, 0.33, 0.07]), -up - 0.05), 5);
    carve(max(disc(x, v - 0.13, 0.56, 0.44), -disc(x, v - 0.36, 0.78, 0.54), -up - 0.05), 0.015, 4);
    add(max(rect(ax - 0.095, v + 0.205, 0.09, 0.062, 0.015), up - 0.02), 5);
    add(egg(ax, v + 0.02, up - 0.0, 0.075, 0.055, 0.05), 7);
    // The beret, and its cross upside down.
    const brim = 0.215 + 0.03 * smooth(0, 0.6, ax) - v;
    add(smax(max(disc(x, v - 0.2, 0.655, 0.655), brim), b - 0.045, 0.07), 2);
    const cx = min(rect(x, v - 0.47, 0.03 + 0.05 * abs(v - 0.43), 0.185), rect(x, v - 0.425, 0.135, 0.028 + 0.12 * ax));
    if (cx < 0.1) add(smax(cx, b - 0.085, 0.02), 6);
  }
  // Ears, stitched near their ends.
  if (ax > 0.25) {
  const ear = tube(ax, y, z, [0.46, 0.9, 0.72, 0.12, 0.68, 0.78, 0.74, 0.16, 0.81, 0.54, 0.74, 0.185, 0.85, 0.24, 0.72, 0.2, 0.84, -0.06, 0.68, 0.22, 0.79, -0.34, 0.62, 0.245, 0.71, -0.58, 0.54, 0.27, 0.68, -0.66, 0.5, 0.27]);
  add(ear, 1);
  if (ear < 0.02) paint(max(min(abs(y + 0.44) - 0.022, abs(y + 0.56) - 0.022), 0.9 - ax, abs(z - 0.6) - 0.2), 4);
  }
  // A label at the back, the button on the front.
  add(box(x, y - 0.9, z - 0.82, 0.32, 0.09, 0.12, 0.04), 1);
  add(smax(hypot(x, z - 0.5) - 0.14, abs(y + 0.92) - 0.09, 0.03), 10);
  carve(max(hypot(x, z - 0.5) - 0.05, y + 0.97), 0.02, 4);
  return dist();
}, { step: 0.7, list: [
  ['Cream', { body: '#b5a58b', ear: '#f0e6d2', hat: '#ab9c80', face: '#f3eddd', eye: '#26262b', cross: '#f0e8d8', nose: '#8d7c60', collar: '#42444d', gem: '#f0eeea', light: '#f3eddd', button: '#4a4c55' }],
  ['Purple', { body: '#2c2b33', ear: '#5e4090', hat: '#383842', face: '#f1ecdc', eye: '#26262b', cross: '#7d5bb4', nose: '#8d7c60', collar: '#41414c', gem: '#7d5bb4', light: '#f1ecdc', button: '#5e4090' }],
  ['Red', { body: '#26262b', ear: '#cf2a22', hat: '#2f2f35', face: '#d42c20', eye: '#1f1c20', cross: '#7a56b0', nose: '#26262b', collar: '#6f4fa6', gem: '#cf2a22', light: '#f0e6cc', button: '#6f4fa6' }],
  ['White', { body: '#28282d', ear: '#eeece8', hat: '#232328', face: '#f0eeea', eye: '#222226', cross: '#f0eeea', nose: '#222226', collar: '#eeece8', gem: '#222226', light: '#f0eeea', button: '#e8e6e2' }],
  ['Orange', { body: '#ee6d1c', ear: '#efece4', hat: '#f07420', face: '#f0eeea', eye: '#26262b', cross: '#34343b', nose: '#34343b', collar: '#3d3f47', gem: '#f0eeea', light: '#f0eeea', button: '#efece4' }],
  ['Pink', { body: '#f08fa4', ear: '#f4ecda', hat: '#f29aad', face: '#f4eee2', eye: '#d42f3c', cross: '#8fd4c4', nose: '#f08fa4', collar: '#f0b62e', gem: '#8fd4c4', light: '#f4eee2', button: '#8fd4c4' }],
  ['Light Blue', { body: '#8fdccb', ear: '#f1ead9', hat: '#86d6c5', face: '#f1ece0', eye: '#2b2329', cross: '#f1ead9', nose: '#2b2329', collar: '#33272f', gem: '#f1ead9', light: '#f1ece0', button: '#2b2329' }],
] });

// --- Nkaps: Ratnimel -------------------------------------------------------
// A rat's head as square and soft as a cushion: a big ball of a nose in the middle, small eyes far apart, two fat whisker pads
// that hang over the mouth, buck teeth and a chin below them, and flat round ears at the back corners.
found('nkaps-ratnimel', 'body ear eye nose muzzle tooth cheek belly patch tip dot', { ear: 'body', cheek: 'body', belly: 'body', patch: 'body', tip: 'muzzle', dot: 'muzzle' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.88, 0.32, 0, 1.12), egg(x, y - 0.02, z - 0.2, 1.24, 1.24, 0.96), 0.14), 0);
  if (dist() > 0.45) return dist() - 0.2;
  // The face falls away below the nose, and the chin comes out again.
  carve(egg(ax - 0.2, y + 1.02, z - 0.86, 0.75, 0.3, 0.26), 0.16, 0);
  melt(egg(x, y + 0.72, z - 0.44, 0.7, 0.35, 0.33), 0.12, 7);
  const up = dist();
  paint(max(egg(ax - 0.62, y - 0.1, z - 1.0, 0.24, 0.32, 0.4), -up - 0.1), 8);
  paint(egg(ax - 0.8, y + 0.16, z - 0.94, 0.17, 0.14, 0.3), 6);
  melt(egg(x, y + 0.24, z - 0.98, 0.42, 0.42, 0.26), 0.2, 0);
  // Whisker pads.
  const p = egg((ax - 0.4) * 0.98 - (y + 0.55) * 0.17, (y + 0.55) * 0.98 + (ax - 0.4) * 0.17, z - 0.86, 0.45, 0.24, 0.27);
  melt(p, 0.03, 4);
  if (p < 0.02) { paint(ax < 0.68 ? 1 : -1, 9); paint(min(hypot(ax - 0.17, y + 0.68), hypot(ax - 0.42, y + 0.73)) - 0.1, 10); }
  add(ball(x, y + 0.3, z - 1.12, 0.3), 3);
  // Eyes, ears, teeth.
  add(egg(ax - 0.62, y - 0.1, z - 0.99, 0.1, 0.17, 0.1), 2);
  const e = hypot(ax - 0.66, (y - 0.6) * 0.9 + (z - 0.9) * 0.44), n = (z - 0.9) * 0.9 - (y - 0.6) * 0.44;
  add(smax(e - 0.23, abs(n + 0.04) - 0.13, 0.08), 1);
  carve(max(e - 0.14, 0.03 - n), 0.05, 1);
  add(box(ax - 0.11, (y + 0.88) * 0.9 - (z - 0.62) * 0.43, (z - 0.62) * 0.9 + (y + 0.88) * 0.43, 0.105, 0.09, 0.26, 0.05), 5);
  return dist();
}, { step: 0.75, list: [
  ['Violet', { body: '#7d77d2', eye: '#26262b', nose: '#26262b', muzzle: { c: ['#2c2c31', '#d9d7d2'], mix: 'marble', scale: 5 }, tooth: '#eccfd2', cheek: '#ee4f9c', belly: '#dcdce4' }],
  ['White and pink', { body: { c: '#e6e4de', clear: 0.3 }, ear: '#f2b6cc', eye: '#de3f34', nose: '#dfddd6', muzzle: '#e6e4de', tooth: '#f2a9c4', tip: '#f2b6cc', dot: '#de3f34' }],
  ['Orange', { body: '#f2955e', ear: '#f0dcd0', eye: '#f0eeea', nose: '#26262b', muzzle: { c: ['#2c2c31', '#a8a4a2'], mix: 'marble', scale: 5 }, tooth: '#f0eeea', cheek: '#2c2a2c', belly: '#c08a7a', patch: '#2c2a2c' }],
] });

// --- Pantheonkeys: Jade Lacquered Ceramic ----------------------------------
// A plain key under many coats of lacquer that are sanded back, so that pools of blue-green come through the dark green, each
// with a thin gold line round it. Every one is different; this is the one in the shop's picture.
const JADE_BAND = [-0.67, 0.44, -0.68, 0.1, -0.67, -0.14, -0.6, -0.28, -0.45, -0.3, -0.3, -0.26, -0.15, -0.15, -0.05, 0, 0.03, 0.13, 0.1, 0.13, 0.28, 0.09, 0.42, 0.13, 0.55, 0.22, 0.62, 0.36];
const JADE_EYE = [-0.18, -0.9, -0.17, -0.72, -0.08, -0.58, 0.08, -0.53, 0.24, -0.6, 0.33, -0.78, 0.3, -0.9], JADE_LID = [-0.32, -0.9, -0.26, -0.72, -0.14, -0.54, 0.08, -0.44, 0.26, -0.52, 0.42, -0.68, 0.55, -0.7, 0.63, -0.62];
const JADE_WAVE = [-0.96, 0.02, -0.74, 0.25, -0.46, 0.25, -0.1, 0.36, 0.38, 0.54, 0.6, 0.34, 0.8, 0.25, 1, 0.02], JADE_DROP = [-0.74, 0, -0.74, 0.78, -0.28, 0.67, 0.02, 0.32, -0.08, 0.05, -0.12, 0];
found('pantheonkeys-jade-lacquered-ceramic', 'body pool line deep blue', { deep: 'body', blue: 'pool' }, metal((u, v) => {
  flat(poly(u, v, [...JADE_BAND, 0.7, 0.9, -0.7, 0.9]), 3);
  flat(min(disc(u + 0.5, v - 0.48, 0.17, 0.07), poly(u, v, [-0.09, 0.38, -0.02, 0.38, 0.1, 0.17, -0.02, 0.14])), 4);
  flat(path(u, v, JADE_BAND, 0.024), 2);
  for (const d of [disc(u + 0.39, v - 0.06, 0.215, 0.25), disc(u - 0.33, v - 0.47, 0.24, 0.26), poly(u, v, JADE_EYE)]) { flat(d, 1); flat(edge(d, 0.019), 2); }
  flat(path(u, v, JADE_LID, 0.022), 2);
}, { edge: 0.09, corner: 0.18, sides: (x, y, z) => {
  if (z > 0.96 || dist() > 0.1) return;
  if (abs(y - 0.04) > abs(x)) {
    const u = (y < 0 ? x : -x) / (1 - 0.34 * z), w = path(u, z, JADE_WAVE, 0);
    paint(poly(u, z, [...JADE_WAVE, 1, -0.1, -0.96, -0.1]), 3);
    paint(poly(u, z + 0.1, [...JADE_WAVE, 1, -0.1, -0.96, -0.1]), 4);
    paint(poly(u, z + 0.17, [...JADE_WAVE, 1, -0.1, -0.96, -0.1]), 3);
    paint(w - 0.024, 2);
    paint(min(disc(u + 0.3, z - 0.07, 0.12, 0.05), edge(disc(u - 0.2, z - 0.17, 0.11, 0.07), 0.022)), 2);
  } else {
    const v = (x > 0 ? y : -y) / (1 - 0.22 * z), d = disc(v + 0.24, z - 0.28, 0.18, 0.2), e = disc(v - 0.68, z - 0.3, 0.13, 0.15), f = poly(v, z, JADE_DROP) - 0.04;
    paint(f, 3);
    paint(edge(f, 0.022), 2);
    for (const o of [d, e]) { paint(o, 1); paint(edge(o, 0.02), 2); }
    paint(hypot(v - 0.5, z - 0.6) - 0.035, 2);
  }
} }), { list: [
  ['Jade', { body: '#165339', pool: '#1f5d5a', line: '#c9a148', deep: '#12392f', blue: '#1f5a78' }, 'Ceramic with a sanded lacquer'],
] });
