// Twenty more sculpts, modelled by eye from archive photos like those in models8.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, smax, smooth, clamp,
  ball, egg, box, limb, disc, rect, line, slab, cap, tube, coil, unrollX, unrollY, poly,
} from '../../render/sdf.js';
import { every, square, bones, koi, pointEar, roundEar } from '../parts.js';
import { noise, hash } from '../../render/noise.js';
import { model as sculpt, C, S, wedge } from './models2.js';

const { abs, max, min, hypot, sqrt, sin, cos, atan2, round, floor, PI } = Math;

/** Adds a sculpt. Far from it, the distance to the box it fits in is all a ray needs. */
export const model = (id, maker, archive, mats, fallback, map, more) => sculpt(id, maker, archive, mats, fallback, (x, y, z) => {
  const d = box(x, y, z - 1.0, 1.24, 1.24, 1.2);
  return d > 0.35 ? d : map(x, y, z);
}, more);

// --- Fraktal Kaps: Blank (SA) ------------------------------------------------------------
// A tall, round-shouldered key with a small deep dish.

model('968c0faa', 'Fraktal Kaps', 'Fraktal Blank (SA)', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  const t = clamp(z / 1.44), w = 1 - 0.09 * t - 0.31 * t * t;
  const side = rect(x, y - 0.03 * t, w, w, 0.18) * 0.84;
  add(smax(smax(side, z - 1.42 + 0.09 * max(0, 1 - (x * x + y * y) / 0.36), 0.08), -z, 0.04), 0);
  paint(max(rect(x, y - 0.03, 0.6, 0.6, 0.12), 1.24 - z), 1);
  return dist();
}, { name: 'Fraktal Blank (SA)' });

// --- KeyLabs Keycaps: Corvus ----------------------------------------------------------------
// A raven frowning out of a heavy cowl, with a third eye on its brow. The round cowl is as wide as the key.

model('f0d9f9c2', 'KeyLabs Keycaps', 'Corvus', 'body hood brow beak eye third', { hood: 'body', brow: 'body', eye: 'beak', third: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.24, 1.0, 0.1, 0.24), 1);
  if (dist() > 0.7) return dist() - 0.5;
  if (n > -0.5) {
    // The cowl: a thick twisted roll, faintly faceted, all the way round.
    const a = atan2(v, x), r = hypot(x, v), R = 0.9 + 0.025 * cos(a * 6 + 0.6);
    melt(hypot(r - R, (n - 0.16) * 0.7) - 0.115 - 0.01 * sin(a * 18 + n * 16), 0.08, 1);
    add(egg(x, v, n - 0.14, 0.86, 0.86, 0.46), 0);
    // Feathers sweep down and out from the beak.
    if (dist() < 0.06 && v < 0.3 && r < 0.84) swell(0.036 * abs(sin(atan2(v - 0.7, x) * 26 + 0.5 * sin(r * 16 + x * 9))) - 0.014);
    melt(egg(x, v - 0.46, n - 0.36, 0.56, 0.36, 0.25), 0.08, 0);
    // Brows like quills, close over the beak and turned up at their ends.
    const w = v - 0.26 - 0.3 * (ax - 0.12) - 0.5 * (ax - 0.12) ** 2;
    add(box(ax - 0.36, w * 0.9, n - 0.6 + 0.34 * ax * ax, 0.24, 0.1, 0.08, 0.05) - 0.016 * abs(sin(ax * 24 - w * 14)), 2);
    carve(ball(ax - 0.27, v - 0.08, n - 0.62, 0.12), 0.05, 0);
    add(ball(ax - 0.27, v - 0.1, n - 0.54, 0.09), 4);
    // Beak: a broad ridge that hooks down, over flared nostrils.
    melt(egg(x, v + 0.06, n - 0.6, 0.32, 0.1, 0.1), 0.02, 3);
    melt(tube(x, v, n, [0, 0.0, 0.62, 0.12, 0, -0.14, 0.72, 0.13, 0, -0.32, 0.74, 0.085, 0, -0.5, 0.66, 0.02]), 0.1, 3);
    carve(egg(ax - 0.13, v + 0.04, n - 0.7, 0.03, 0.035, 0.05), 0.02, 3);
    // Third eye, half shut.
    carve(egg(x, v - 0.6, n - 0.56, 0.24, 0.085, 0.12), 0.05, 0);
    add(egg(x, v - 0.59, n - 0.5, 0.11, 0.085, 0.08), 5);
  }
  return dist();
}, { step: 0.7, defaults: { beak: '#ece8e0' } });

// --- Sandun: Grim Reaper ------------------------------------------------------------------------
// A tall woven hood over a scowling skull, ribs below it and a garland of small skulls round the hem.

model('3814eca3', 'Sandun', 'Grim Reaper', 'body hood skull socket rune', { hood: 'body', skull: 'body', rune: 'socket' }, (x, y, z) => {
  // The face stands more upright than most: v runs up it, n comes out towards you.
  const ax = abs(x), Z = z - 0.8, v = y * 0.57 + Z * 0.822, n = Z * 0.57 - y * 0.822;
  begin();
  add(cap(x, y, z, 0.8, 0.2, 0, 0.9), 0);
  if (dist() > 1.1) return dist() - 0.85;
  // Hood: an arch as wide as the key, highest just behind the face.
  add(smax(egg(ax + 0.1 * z, y - 0.1, z - 0.36, 1.0, 0.94, 1.32), -z, 0.05), 1);
  if (dist() < 0.05) swell(0.014 * sin(z * 32 + ax * 5) + 0.008 * sin((x + y) * 30));
  if (n > -0.1) {
    add(tube(ax, v, n, [0, 0.8, 0.54, 0.14, 0.32, 0.7, 0.57, 0.14, 0.53, 0.4, 0.58, 0.13, 0.6, 0.0, 0.58, 0.12, 0.63, -0.5, 0.54, 0.11, 0.7, -0.8, 0.46, 0.09]) - 0.01 * sin(v * 40), 1);
    carve(smax(egg(ax, v - 0.02, n - 0.8, 0.57, 0.8, 0.44), -0.9 - v, 0.04), 0.05, 3);
    bones(x * 1.12, v, n, 1.0, 0, 0.08, 0.46, 2, 3, 0, 0.026);
    melt(limb(ax, v, n, 0.05, 0.16, 0.76, 0.35, 0.34, 0.62, 0.07, 0.055), 0.05, 2);
    // Cross on the forehead, signs on the hem.
    paint(max(min(rect(x, v - 0.42, 0.035, 0.15), rect(x, v - 0.46, 0.11, 0.032)), 0.5 - n), 4);
    for (const [a, b] of [[0.07, 0.84], [0.54, 0.44], [0.62, -0.04]]) paint(max(min(rect(ax - a, v - b, 0.022, 0.085), rect(ax - a, v - b + 0.03, 0.065, 0.022)), 0.5 - n), 4);
    // Ribs under the chin.
    for (const [b, w] of [[-0.6, 0.4], [-0.74, 0.44], [-0.88, 0.46]]) add(tube(ax, v, n, [0, b - 0.06, 0.6, 0.05, w * 0.6, b, 0.6, 0.05, w, b + 0.08, 0.5, 0.035]), 2);
  }
  // The garland: three skulls down each side, with a bone between.
  for (const [px, py, pz, r] of [[0.8, -0.72, 0.42, 0.17], [0.92, -0.3, 0.46, 0.165], [0.93, 0.14, 0.5, 0.16]]) {
    const o = 0.5 + 0.5 * (py > -0.6), u = (ax - px) * (1 - o * 0.6) + (y - py) * o, m = (ax - px) * o - (y - py) * (1 - o * 0.6), w = z - pz;
    if (hypot(u, m, w) > 0.5) continue;
    add(egg(u, w - 0.02, m, r, r * 0.95, r), 2);
    melt(box(u, w + r * 0.85, m - 0.02, r * 0.5, r * 0.4, r * 0.6, 0.04), 0.04, 2);
    carve(ball(abs(u) - r * 0.42, w - 0.01, m - r * 0.95, r * 0.34), 0.02, 3);
  }
  add(limb(ax, y, z, 0.96, -0.52, 0.16, 0.92, -0.5, 0.5, 0.05, 0.06), 2);
  return dist();
}, { step: 0.65, defaults: { socket: '#17151a', rune: '#17151a' } });

// --- 1of1Keycaps: Bonsai -----------------------------------------------------------------------------
// A wire tree growing out of a pot of sand.

const TRUNK = [0.16, -0.12, 0.62, 0.17, -0.16, 0.0, 0.92, 0.15, -0.12, 0.18, 1.2, 0.13, 0.16, 0.2, 1.42, 0.11, 0.1, 0.34, 1.68, 0.08];
const BOUGHS = [
  [-0.14, 0.16, 1.16, 0.09, -0.4, 0.12, 1.3, 0.07, -0.62, 0.06, 1.38, 0.05],
  [0.16, 0.2, 1.4, 0.08, 0.46, 0.18, 1.42, 0.06, 0.68, 0.12, 1.5, 0.05],
  [0.1, 0.32, 1.6, 0.07, -0.16, 0.44, 1.74, 0.05, -0.24, 0.46, 1.8, 0.04],
];
const LEAVES = [[-0.68, 0.06, 1.46, 0.27], [0.72, 0.12, 1.56, 0.28], [-0.26, 0.44, 1.84, 0.29], [0.24, 0.42, 1.86, 0.32]];

model('e2c87564', '1of1Keycaps', 'Bonsai', 'body sand trunk leaf', { }, (x, y, z) => {
  begin();
  add(box(x, y, z - 0.31, 0.9 - 0.05 * z, 0.9 - 0.05 * z, 0.33, 0.09), 0);
  carve(max(rect(x, y, 0.66, 0.66, 0.1), 0.5 - z), 0.05, 0);
  // Sand heaped inside the rim.
  add(max(rect(x, y, 0.68, 0.68, 0.1), z - 0.54 - 0.1 * noise(x * 4, y * 4, 1, 4), 0.4 - z), 1);
  if (dist() < 0.04 && z > 0.6) swell(0.03 * (noise(x * 14, y * 14, z * 14, 2) - 0.5));
  // Roots, then a trunk of twisted wire.
  const bark = min(
    tube(x, y, z, TRUNK), ...BOUGHS.map((b) => tube(x, y, z, b)),
    tube(x, y, z, [0.12, -0.12, 0.78, 0.12, 0.42, -0.36, 0.68, 0.08, 0.62, -0.62, 0.64, 0.04]),
    tube(x, y, z, [0.0, -0.1, 0.8, 0.12, -0.22, -0.4, 0.7, 0.08, -0.46, -0.66, 0.64, 0.04]),
    tube(x, y, z, [0.16, -0.1, 0.78, 0.12, 0.2, -0.46, 0.7, 0.07, 0.12, -0.72, 0.64, 0.04]),
    tube(x, y, z, [0.2, -0.06, 0.76, 0.1, 0.52, 0.0, 0.7, 0.07, 0.7, 0.14, 0.64, 0.04]),
  );
  add(bark - 0.018 * sin((x - y) * 16 + z * 26), 2);
  let d = 9;
  for (const [a, b, c, r] of LEAVES) d = min(d, egg(x - a, y - b, z - c, r * 1.12, r, r * 0.68));
  if (d < 0.2) d += 0.13 * noise(x * 12, y * 12, z * 12, 5) - 0.09;
  add(d, 3);
  return dist();
}, { step: 0.6, defaults: { sand: '#e8e4dc', trunk: '#4a2c20', leaf: '#1c9c3c' } });

// --- Fraktal Kaps: Frosted Blank --------------------------------------------------------------------------
// A plain, sharp-edged key, sometimes with a mood drawn on it.

model('52563233', 'Fraktal Kaps', 'Frosted Blank', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.06, 1.0), 0);
  paint(max(rect(x, y - 0.03, 0.7, 0.7, 0.06), 0.9 - z), 1);
  return dist();
});

// --- Gothcaps: Hellcap V1 -------------------------------------------------------------------------------------
// The first one: a pentacle in a ring, drawn in thin bars and laid on top of the key like a seal.

const POINTS = [0, 1, 2, 3, 4].map((i) => { const a = PI / 2 + (i * 4 * PI) / 5; return [0.62 * cos(a), 0.62 * sin(a)]; });

model('e369ba92', 'Gothcaps', 'Hellcap V1', 'body top seal plate', { top: 'body', seal: 'body', plate: 'top' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.73, 0.1, 0.02, 1.06), 0);
  if (z > 0.8) {
    const v = y - 0.04, r = hypot(x, v);
    paint(max(rect(x, v, 0.7, 0.7, 0.12), 0.94 - z), 1);
    paint(max(r - 0.62, 0.98 - z), 3);
    let d = abs(r - 0.62) - 0.055;
    for (let i = 0; i < 5; i++) { const [ax, ay] = POINTS[i], [bx, by] = POINTS[(i + 1) % 5]; d = min(d, line(x, v, ax, ay, bx, by, 0.045)); }
    add(slab(d, z, 0.99, 1.16, 0.03), 2);
  }
  return dist();
}, { step: 0.75 });

// --- Grimey as Fuck: Garbo Puss v1 -----------------------------------------------------------------------------------
// A three-eyed alley cat: the whole front is its face, jaw hanging off and full of rubbish.

model('6ce35f44', 'Grimey as Fuck', 'Garbo Puss v1', 'body muzzle nose eye third mouth jaw tooth wart ear', { muzzle: 'body', third: 'eye', mouth: 'nose', jaw: 'muzzle', tooth: 'muzzle', wart: 'nose', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.16, 0.34, 0.24), 0);
  if (dist() > 0.5) return dist() - 0.24;
  if (dist() < 0.06) swell((n > 0.24 ? 0.012 : 0.026) * sin((ax * 0.7 + v) * 20 + 7 * noise(x * 3, y * 3, z * 3, 2)));
  roundEar(ax, y, z, 0.68, 0.72, 1.08, 0.2, 0, 9);
  if (n > -0.1) {
    // Side eyes bulge from the edges; a third looks out of the brow.
    melt(egg(ax - 0.68, v - 0.24, n - 0.2, 0.28, 0.27, 0.26), 0.1, 0);
    add(ball(ax - 0.7, v - 0.25, n - 0.3, 0.22), 3);
    melt(egg(x, v - 0.6, n - 0.28, 0.32, 0.22, 0.14), 0.08, 0);
    add(egg(x, v - 0.6, n - 0.35, 0.25, 0.175, 0.14), 4);
    // The mouth, wide enough to lose a boot in, with stretched skin at its corners.
    add(egg(x, v + 0.4, n - 0.18, 0.9, 0.42, 0.3), 1);
    carve(smax(egg(x, v + 0.42, n - 0.44, 0.8, 0.34, 0.4), v + 0.13 + 0.28 * x * x, 0.08), 0.05, 5);
    // Muzzle: a broad snout, its lip hanging like a moustache.
    melt(tube(ax, v, n, [0, 0.0, 0.42, 0.17, 0.3, -0.05, 0.42, 0.14, 0.6, -0.12, 0.34, 0.1, 0.84, -0.3, 0.22, 0.07]), 0.08, 1);
    melt(egg(x, v - 0.12, n - 0.38, 0.32, 0.22, 0.2), 0.1, 1);
    add(smax(egg(x, v - 0.1, n - 0.56, 0.2, 0.12, 0.13), abs(x) * 0.7 - v - 0.02, 0.05), 2);
    for (const [u, h] of [[0.12, 0.12], [0.44, 0.25]]) add(limb(ax, v, n, u, -0.16 - 0.1 * u, 0.42, u + 0.01, -0.2 - h, 0.44, 0.085 - 0.03 * (h < 0.2), 0.015), 7);
    // Jaw: a fat curtain of a lip that spills over the front edge in drips.
    const f = 0.05 * sin(x * 10 + 1.2 + 2 * v), e = v + 0.82 + 0.05 * sin(x * 9 + 2);
    add(egg(x, e, n - 0.18 - f, 0.88, 0.25, 0.27), 6);
    melt(tube(ax, v, n, [0.36, -0.78, 0.36, 0.13, 0.7, -0.62, 0.28, 0.13, 0.84, -0.44, 0.2, 0.09]) + f, 0.06, 6);
    melt(tube(x, v, n, [0.3, -0.88, 0.28, 0.13, 0.34, -1.1, 0.08, 0.1]), 0.08, 6);
    melt(tube(x, v, n, [-0.5, -0.86, 0.24, 0.13, -0.52, -1.06, 0.06, 0.1]), 0.08, 6);
    add(ball(x - 0.02, v + 0.9, n - 0.4, 0.085), 8);
    add(ball(x - 0.72, v + 0.7, n - 0.3, 0.08), 8);
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#1b181c', eye: '#dfe4e0', tooth: '#f0ead8' } });

// --- Jelly Key: Zen Pond III: Cherry Circle of Life ----------------------------------------------------------------------
// Two koi on top; the water runs over every side of the key, one colour to the left and front, another to the right and back.

model('ed9d508', 'Jelly Key', 'Zen Pond III – Cherry Circle of Life (2020/09/15)', 'body fish spot fall deep pad', { fall: 'body', deep: 'body', pad: 'fall' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.08, 0.02, 1.12), 0);
  if (dist() > 0.1) return dist();
  // Where the two waters meet, corner to corner, with foam along the line.
  const side = abs(x) > abs(y), u = side ? y : x, meet = x + y + 0.7 * (noise(x * 2.6, y * 2.6, z * 1.6, 6) - 0.5);
  if (meet > 0) paint(-1, 3);
  if (z < 1.03) {
    // Paint running down the sides in long streaks.
    const w = noise(u * 9, z * 1.3, side ? 3 : 7, 4) + 0.35 * noise(u * 21, z * 2.4, 2, 9);
    if (w < 0.42) paint(-1, 4); else if (w > 0.94 || (abs(meet) < 0.16 && w > 0.74)) paint(-1, 5);
    if (dist() < 0.04) swell(0.02 * w);
    return dist();
  }
  // Pebbles of paint round the edge of the pool.
  const e = rect(x, y - 0.04, 0.64, 0.64, 0.05), p = noise(x * 6.5, y * 6.5, 1, 12);
  if ((e > -0.2 || abs(meet) < 0.2) && p > 0.58) { paint(-1, 5); swell(0.02); } else if (noise(x * 3, y * 3, 2, 5) > 0.68) paint(-1, 4);
  for (const [cx, cy, a, bend, k] of [[-0.28, 0.1, 0.5, 0.5, 0.74], [0.3, 0.02, -2.5, -0.4, 0.7]]) {
    const u = ((x - cx) * cos(a) + (y - cy) * sin(a)) / k, v = ((y - cy) * cos(a) - (x - cx) * sin(a)) / k, b = u - bend * v * v * 0.6;
    add(slab(koi(b, v) * k, z, 1.04, 1.18, 0.03), 1);
    if (abs(b) < 0.12 && v > -0.3 && v < 0.3 && noise(b * 9 + cx * 9, v * 8, 1, 3) > 0.44) paint(max(koi(b, v), 1.1 - z), 2);
  }
  return dist();
}, { name: 'Zen Pond III: Cherry Circle of Life', defaults: { fish: '#f4efe8', spot: '#dc4a1c' } });

// --- Jelly Key: Coral Oasis ---------------------------------------------------------------------------------------------------
// A reef cast in a tall clear block and packed right up to the glass: honeycomb and brain corals, anemones and a clownfish.

const REEF = [
  // x, y, z, radius, kind: 0 honeycomb, 1 brain, 2 anemone, 3 polyp
  [-0.34, 0.36, 1.1, 0.42, 1], [0.38, 0.4, 1.12, 0.4, 0], [0.44, -0.2, 1.02, 0.36, 3], [-0.12, -0.06, 1.0, 0.3, 2],
  [-0.62, -0.56, 0.66, 0.36, 2], [0.06, -0.7, 0.72, 0.36, 0], [0.66, -0.66, 0.6, 0.34, 1], [-0.72, 0.06, 0.74, 0.34, 3], [-0.34, -0.9, 0.36, 0.2, 3],
  [0.4, -0.92, 0.28, 0.2, 2], [0.8, -0.16, 0.54, 0.32, 2], [0.74, 0.42, 0.66, 0.38, 3], [-0.76, 0.6, 0.6, 0.36, 0], [0, 0.78, 0.72, 0.42, 2], [-0.9, -0.3, 0.3, 0.24, 1], [0.9, 0.2, 0.26, 0.24, 1],
];

model('9d89db60', 'Jelly Key', 'Coral Oasis artisan keycaps (2024/09/04)', 'body comb brain bloom tube fish band', { comb: 'body', bloom: 'brain' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.12, 0, 0.92), 0);
  if (dist() > 0.5) return dist() - 0.24;
  // Netted rock underneath it all.
  if (dist() < 0.05) swell(0.05 * smooth(0.02, 0.16, abs(noise(x * 7, y * 7, z * 7, 3) - 0.5)) - 0.03);
  for (const [cx, cy, cz, r, kind] of REEF) {
    const p = x - cx, q = y - cy, s = z - cz, d = hypot(p, q, s) - r;
    if (d > dist() + 0.1) continue;
    if (d > 0.09) { add(d - 0.04, kind + 1); continue; }
    if (kind === 0) add(d + 0.05 * smooth(0.3, 0.75, sin(p * 26 + 13 * q) * sin(q * 24) + 0.4 * sin(s * 24)), 1);
    else if (kind === 1) add(d + 0.035 * sin(18 * p + 6 * sin(q * 11 + s * 6)), 2);
    else if (kind === 2) add(d + 0.03 * sin(atan2(p * 0.9 - q * 0.3, (s * 0.7 - q * 0.7) || 1e-6) * 9), 3);
    else { const a = every(p, 3, r * 0.75), b = every(q, 3, r * 0.75); add(max(hypot(a, b, s - r * 0.2 + 0.4 * hypot(p, q)) - r * 0.4, d - 0.07), 4); melt(d + r * 0.34, 0.06, 4); }
  }
  // The clownfish, on its way past.
  const u = (x + 0.36) * 0.94 - (y + 0.3) * 0.34, w = (y + 0.3) * 0.94 + (x + 0.36) * 0.34, m = z - 1.1;
  add(egg(u, w, m, 0.24, 0.13, 0.12), 5);
  add(egg(u - 0.28, w, m, 0.08, 0.12, 0.04), 5);
  add(egg(u, w - 0.12, m, 0.12, 0.08, 0.035), 5);
  paint(max(min(abs(u + 0.1), abs(u - 0.06), abs(u - 0.2)) - 0.028, egg(u, w, m, 0.4, 0.3, 0.2)), 6);
  return dist();
}, { name: 'Coral Oasis', step: 0.5, defaults: { fish: '#f0701c', band: '#f4f0ea' } });

// --- Keycat: Spaceship ------------------------------------------------------------------------------------------------------------
// Somebody's dog behind the canopy of a very small ship. The canopy takes up nearly the whole key.

model('9780041a', 'Keycat', 'Spaceship', 'body trim face muzzle nose eye dot cheek tongue', { trim: 'body', muzzle: 'face', eye: 'nose', dot: 'muzzle', cheek: 'dot', tongue: 'cheek' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.22, 1.08, 0.22, 0.2), 0);
  if (dist() > 0.65) return dist() - 0.45;
  // Fins along the top corners, a cover behind the glass, feet at the front corners.
  add(box(ax - 0.95, y - 0.24, z - 0.82, 0.08, 0.36, 0.28, 0.05), 1);
  add(smax(egg(x, v - 0.72, n - 0.02, 0.6, 0.28, 0.34), ax - 0.52, 0.08), 1);
  paint(max(0.72 - ax + 0.4 * z, z - 0.42, y + 0.55), 1);
  if (n > -0.3) {
    // A soft square window frame, swollen well clear of the key.
    const q = v - 0.04, i = x * x, j = q * q, sq = sqrt(sqrt(i * i + j * j));
    melt(hypot(sq - 0.85, (n - 0.2) * 0.8) - 0.1, 0.12, 0);
    // Air holes and the tag under the canopy.
    carve(egg(ax - 0.76, v + 0.76, n - 0.26, 0.13, 0.1, 0.12), 0.05, 0);
    add(slab(rect(x, v + 0.97, 0.26, 0.08, 0.03), n, 0.1, 0.3, 0.03), 1);
    // The glass, with a face pressed up close to it.
    const g = smax(egg(x, q, n - 0.14, 0.9, 0.9, 0.54), sq - 0.77, 0.05);
    add(g, 2);
    if (g < 0.1) {
      paint(max(min(q + 0.2 + 0.1 * ax, disc(x, q + 0.32, 0.3, 0.28)), 0.24 - n), 3);
      melt(egg(x, q + 0.32, n - 0.62, 0.25, 0.22, 0.14), 0.06, 3);
      paint(max(disc(x, q + 0.25, 0.1, 0.085), 0.56 - n), 4);
      paint(max(line(ax, q, 0.28, 0.02, 0.48, 0.1, 0.036), 0.3 - n), 5);
      paint(max(disc(ax - 0.17, q - 0.28, 0.07, 0.055), 0.3 - n), 6);
      paint(max(disc(ax - 0.5, q + 0.18, 0.1, 0.055), 0.2 - n), 7);
      paint(max(disc(x, q + 0.54, 0.085, 0.06), 0.4 - n), 8);
    }
  }
  return dist();
}, { step: 0.7, defaults: { nose: '#241c22', eye: '#241c22' } });

// --- MFCAPS: Topre Gamer Sets ---------------------------------------------------------------------------------------------------------
// Four plain keys for the left hand, cast to fit a Topre board. This is one of them.

model('ac66aa33', 'MFCAPS', 'Topre Gamer Sets', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.67, 0.12, 0, 1.0), 0);
  carve(hypot(x * 0.8, z - 2.44) - 1.5, 0.05, 1);
  paint(max(rect(x, y - 0.03, 0.68, 0.68, 0.1), 0.86 - z), 1);
  return dist();
});

// --- S-Craft Studio: Pokémon ---------------------------------------------------------------------------------------------------------------
// A handheld console for a base and a clear block on top. The back of the block is lined in the console's colour;
// the scenery is heaped up to the glass in front of it, with somebody from the game sitting in the middle.

model('e13ff002', 'S-Craft Studio', 'Pokémon', 'body pocket leaf ear eye cheek belly pad button ball', { leaf: 'pocket', ear: 'pocket', belly: 'pocket', cheek: 'button', ball: 'button' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The console, with its controls along the front.
  add(max(cap(x, y, z, 0.7, 0.05, 0, 1.24), z - 0.42), 0);
  if (y < -0.7 && z < 0.5) {
    add(box(x + 0.6, y + 0.92, z - 0.22, 0.13, 0.06, 0.045, 0.01), 7);
    add(box(x + 0.6, y + 0.92, z - 0.22, 0.045, 0.06, 0.13, 0.01), 7);
    add(egg(x - 0.42, y + 0.93, z - 0.18, 0.09, 0.06, 0.085), 8);
    add(egg(x - 0.66, y + 0.92, z - 0.26, 0.09, 0.06, 0.085), 8);
    add(box(abs(x) - 0.12, y + 0.92, z - 0.17, 0.08, 0.05, 0.028, 0.01), 7);
  }
  // Undergrowth, heaped up to fill the block.
  const w = 1 - 0.242 * z;
  const g = max(rect(x, y, w - 0.1, w - 0.1, 0.1), z - 0.52 - 0.3 * noise(x * 3, y * 3, 1, 4) * clamp(1.4 - square(x, y)));
  add(g, 2);
  for (const [a, b, r, t] of [[-0.55, 0.45, 0.24, 9], [0.56, 0.36, 0.22, 9], [-0.58, -0.5, 0.2, 9]]) { const s = z - 0.62; add(ball(x - a, y - b, s, r), t); if (abs(s + (y - b) * 0.7) < 0.035) paint(ball(x - a, y - b, s, r + 0.01), 7); }
  for (const [a, b, c, d] of [[0.5, -0.5, 0.7, 0.5], [-0.16, -0.66, 0.6, -0.3], [0.2, 0.62, 0.8, 0.9], [0.68, -0.1, 0.7, 1.4], [-0.7, 0.0, 0.7, -1.2]]) {
    const p = (x - a) * cos(d) + (y - b) * sin(d), q = (y - b) * cos(d) - (x - a) * sin(d);
    add(egg(p, q, z - c + 0.8 * p * p, 0.12, 0.25, 0.05) - 0.012 * sin(q * 40), 2);
  }
  // Whoever it is: round head, two long ears, sitting on its tail.
  add(egg(x, y + 0.04, z - 0.74, 0.3, 0.27, 0.32), 1);
  add(egg(x, y + 0.12, z - 1.14, 0.34, 0.3, 0.28), 1);
  add(tube(ax, y, z, [0.2, 0.04, 1.32, 0.09, 0.33, 0.2, 1.52, 0.1, 0.42, 0.32, 1.68, 0.03]), 1);
  paint(max(limb(ax, y, z, 0.38, 0.27, 1.6, 0.44, 0.34, 1.72, 0.12, 0.12), 1.54 - z), 3);
  add(limb(ax, y, z, 0.24, -0.16, 0.86, 0.36, -0.34, 0.78, 0.075, 0.07), 1);
  add(egg(ax - 0.22, y + 0.38, z - 0.54, 0.12, 0.17, 0.1), 1);
  if (y < 0) {
    paint(max(egg(x, y + 0.3, z - 0.76, 0.17, 0.2, 0.2), -1), 6);
    add(ball(ax - 0.15, y + 0.35, z - 1.2, 0.062), 4);
    add(ball(ax - 0.27, y + 0.29, z - 1.07, 0.068), 5);
  }
  add(slab(poly(x, z, [0.2, 0.62, 0.5, 0.76, 0.42, 0.9, 0.74, 1.1, 0.62, 1.2, 0.3, 0.92, 0.38, 0.8, 0.16, 0.7]), y, 0.2, 0.32, 0.03), 1);
  return dist();
}, { step: 0.65, defaults: { eye: '#1c181c', pad: '#3c3c44', button: '#d8343c' } });

// --- Stupid Fruit: Craglus ----------------------------------------------------------------------------------------------------------------------
// Mostly lips: a pout as wide as the key, frowning, with a goggling eye high on either side.

model('25ef9ef7', 'Stupid Fruit', 'Craglus', 'body lip mouth eye crest', { lip: 'body', mouth: 'lip', eye: 'mouth', crest: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.2, 1.14, 0.3, 0.24), 0);
  if (dist() > 0.5) return dist() - 0.2;
  // Eyes far out on the sides, looking a little forwards out of rings of loose skin.
  const p = y - 0.34, q = z - 0.9, r = hypot(ax - 0.72, p, q);
  if (r < 0.6) {
    const e = (ax - 0.72) * 0.87 - p * 0.42 + q * 0.26, f = sqrt(max(0, r * r - e * e));
    melt(r - 0.27, 0.1, 0);
    melt(hypot(f - 0.2, e - 0.22) - 0.065, 0.05, 0);
    carve(max(f - 0.16, 0.1 - e), 0.04, 0);
    add(hypot(f, e - 0.1) - 0.15, 3);
  }
  // Gills.
  if (ax > 0.8 && z < 0.5) swell(-0.03 * max(0, sin((z - 0.2 * y) * 34)) * smooth(0.35, 0.2, abs(y + 0.1)) * smooth(0.22, 0.14, abs(z - 0.3)));
  if (n > -0.3) {
    // A wrinkled snout with two buttons of nostrils on it.
    melt(egg(x, v - 0.68, n - 0.16, 0.5, 0.26, 0.2), 0.16, 0);
    if (dist() < 0.05 && v > 0.6 && ax < 0.6) { swell(0.022 * sin(v * 42 + 5 * x * x)); paint(disc(x, v - 0.8, 0.26, 0.14), 4); }
    add(ball(ax - 0.25, v - 0.52, n - 0.42, 0.085), 0);
    // The lips: a great soft ring, broader below, turned down at the corners.
    const u = x * (1 + 0.3 * (v + 0.2));
    add(hypot(disc(u, v + 0.24, 0.71, 0.38), (n - 0.25) * 0.85) - 0.28, 1);
    const m = v + 0.15 + 0.55 * x * x;
    carve(smax(smax(abs(m) - 0.09, ax - 0.5, 0.1), 0.3 - n, 0.08), 0.1, 2);
    melt(egg(x, v + 0.16, n - 0.34, 0.05, 0.16, 0.12), 0.06, 2);
    // Scales under the chin.
    if (z < 0.5 && y < -0.7 && dist() < 0.05) swell(0.022 * max(0, cos(x * 26) * cos(z * 30)));
  }
  return dist();
}, { step: 0.65 });

// --- Bro Caps: Ribbit V2 -----------------------------------------------------------------------------------------------------------------------------
// A tree frog squatting on the whole key. The head is the highest part, with a bulging eye at each side, an ear drum
// behind it and a smile from ear to ear over a rolled lip; the warty back slopes down behind. Thighs, shins and folded
// arms fill the sides, the chest is one smooth face down to the desk.

model('e6215c16', 'Bro Caps', 'Ribbit V2', 'body eye', { }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.16, 0, 0.82), 0);
  if (dist() > 0.8) return dist() - 0.55;
  // Back, sloping down to the rump, warty all over.
  const Y = y - 0.24, Z = z - 0.68;
  melt(egg(x, Y * 0.95 - Z * 0.31, Z * 0.95 + Y * 0.31, 0.82, 0.8, 0.46), 0.1, 0);
  melt(limb(ax, y, z, 0.42, -0.1, 1.08, 0.56, 0.5, 0.94, 0.14, 0.12), 0.14, 0);
  if (dist() < 0.06 && z > 0.55 && y > -0.35) {
    const q = (y - 0.7 * z) * 7.4, j = floor(q), p = x * 6.6 + (j & 1) * 0.5, i = floor(p), h = hash(i, j, 0, 4) - 0.5, d = hypot(p - i - 0.5 - 0.5 * h, q - j - 0.5 + 0.4 * h);
    swell(0.03 * (1 + 1.6 * h) * max(0, 1 - 4.5 * d * d) * smooth(-0.35, 0, y) * smooth(0.55, 0.7, z));
  }
  // Legs along the sides.
  if (ax > 0.5) {
    melt(egg(ax - 0.84, y - 0.54, z - 0.42, 0.2, 0.38, 0.32), 0.05, 0);
    melt(tube(ax, y, z, [0.8, 0.22, 0.66, 0.14, 0.88, 0.1, 0.36, 0.15, 0.92, 0.08, 0.08, 0.14]), 0.05, 0);
    melt(tube(ax, y, z, [0.78, -0.12, 0.74, 0.14, 0.85, -0.26, 0.42, 0.17, 0.88, -0.44, 0.16, 0.14, 0.86, -0.84, 0.1, 0.13]), 0.05, 0);
  }
  if (y < 0.3 && z > 0.5) {
    // Head, and the plane of the mouth, which rises towards the ears.
    const e = egg(x, y + 0.32, z - 0.98, 0.8, 0.6, 0.32), m = z - 0.86 - 0.24 * (y + 0.9) - 0.1 * ax * ax;
    melt(e, 0.08, 0);
    melt(ball(ax - 0.47, y + 0.36, z - 1.16, 0.21), 0.08, 0);
    add(ball(ax - 0.53, y + 0.42, z - 1.2, 0.16), 1);
    if (y < 0) {
      melt(smax(smax(e - 0.08, m + 0.03, 0.1), max(-m - 0.2, y + 0.08), 0.08), 0.06, 0);
      carve(max(hypot(m, max(e, 0) * 0.5) - 0.026, y + 0.1), 0.03, 0);
    }
    carve(ball(ax - 0.74, y + 0.02, z - 1.12, 0.07), 0.03, 0);
    carve(ball(ax - 0.12, y + 0.8, z - 1.12, 0.045), 0.03, 0);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#141216' } });

// --- Bungkee: Fuku -----------------------------------------------------------------------------------------------------------------------------------------
// A piglet wrapped in a blanket, done up with a nappy pin. The bundle is a tall, soft-shouldered block with the face at the top.

model('a090f969', 'Bungkee', 'Fuku', 'body face snout ear eye pin', { snout: 'body', ear: 'snout', pin: 'ear' }, (x, y, z) => {
  // The front stands more upright than most: v runs up it, n comes out towards you.
  const ax = abs(x), Z = z - 0.8, v = y * 0.64 + Z * 0.768, n = Z * 0.64 - y * 0.768;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.24, 0, 1.38), n - 0.38, 0.24), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (n > -0.3) {
    // The blanket: its two edges come down round the face and cross over on the chest.
    const w = 0.055 * smooth(-0.03, 0.03, x - 0.04 + 0.4 * (v + 0.4));
    if (v < -0.3 && dist() < 0.08) swell((w - 0.03) * smooth(-0.3, -0.45, v));
    add(tube(ax, v, n, [0, 0.7, 0.14, 0.09, 0.4, 0.64, 0.17, 0.09, 0.7, 0.4, 0.24, 0.095, 0.76, 0.06, 0.32, 0.095, 0.52, -0.25, 0.4, 0.09, 0, -0.38, 0.44, 0.08]), 0);
    add(smax(egg(x, v - 0.16, n - 0.08, 0.8, 0.62, 0.44), rect(x, v - 0.2, 0.72, 0.5, 0.42), 0.06), 1);
    // Ears flop out over the corners.
    const p = ax - 0.72, q = v - 0.52, s = p * 0.83 + q * 0.55, t = q * 0.83 - p * 0.55;
    add(egg(s, t, n - 0.36 + 0.2 * abs(t), 0.21 - 0.22 * clamp(t, -0.25, 0.25), 0.3, 0.11), 3);
    add(egg(ax - 0.44, v - 0.2, n - 0.45, 0.1, 0.085, 0.08), 4);
    // Snout.
    add(smax(egg(x, v - 0.1, n - 0.5, 0.28, 0.22, 0.24), n - 0.69, 0.08), 2);
    carve(egg(ax - 0.095, v - 0.12, n - 0.72, 0.045, 0.08, 0.08), 0.02, 2);
    // The pin.
    add(tube(x, v, n, [-0.5, -0.86, 0.4, 0.055, 0.0, -0.8, 0.43, 0.05, 0.5, -0.62, 0.43, 0.055]), 5);
    add(hypot(hypot(x + 0.54, v + 0.83) - 0.1, n - 0.4) - 0.055, 5);
    add(limb(x, v, n, -0.5, -0.72, 0.42, -0.26, -0.65, 0.43, 0.05, 0.035), 5);
    add(box((x - 0.46) * 0.95 + (v + 0.6) * 0.31, (v + 0.6) * 0.95 - (x - 0.46) * 0.31, n - 0.42, 0.22, 0.13, 0.09, 0.07), 5);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1a161a' } });

// --- Deathcaps: MX Blanks/Sets ------------------------------------------------------------------------------------------------------------------------------
// The plain key again, this time for an ordinary switch.

model('af8babb8', 'Deathcaps', 'MX Blanks/Sets', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.08, 0.05, 1.06), 0);
  paint(max(rect(x, y - 0.03, 0.66, 0.66, 0.14), 0.92 - z), 1);
  return dist();
});

// --- LandCaps: Rangda v2 ----------------------------------------------------------------------------------------------------------------------------------------
// The witch queen of Bali: staring eyes, boar's tusks and a burning tongue. Her face is the whole key.

model('1b73a425', 'LandCaps', 'Rangda v2', 'body hair crown eye pupil tusk tooth tongue flame mouth nose', { crown: 'hair', tooth: 'tusk', tongue: 'hair', flame: 'tongue', nose: 'body', mouth: 'pupil' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.14, 0.26, 0.18), 1);
  if (dist() > 0.5) return dist() - 0.24;
  if (n > -0.5) {
    // Hair stands up in flames over the crown and hangs in locks below the cheeks.
    if (dist() < 0.08) swell(v > -0.35 ? 0.05 * abs(sin(atan2(v + 0.1, ax) * 15)) - 0.02 : 0.04 * abs(sin(ax * 19 + v * 2)) - 0.02);
    add(egg(x, v + 0.12, n - 0.12, 0.88, 0.62, 0.32), 0);
    // Crown: a band that arches over each brow to a point at the temple, spikes on it, a jewel in the middle.
    add(tube(ax, v, n, [0.05, 0.3, 0.44, 0.07, 0.24, 0.44, 0.42, 0.085, 0.5, 0.47, 0.36, 0.09, 0.74, 0.32, 0.28, 0.085, 0.86, 0.06, 0.22, 0.05]) - 0.015 * sin(ax * 50), 2);
    add(min(limb(ax, v, n, 0.46, 0.5, 0.34, 0.52, 0.74, 0.32, 0.08, 0.02), limb(ax, v, n, 0.72, 0.36, 0.28, 0.9, 0.56, 0.24, 0.08, 0.02), limb(ax, v, n, 0.24, 0.48, 0.36, 0.24, 0.7, 0.34, 0.07, 0.02)), 2);
    add(smax(egg(x, v - 0.68, n - 0.32, 0.15, 0.27, 0.17), abs(x) * 0.8 + (v - 0.94) * 0.6, 0.04), 2);
    // Eyes like lamps, ringed.
    add(egg(ax - 0.4, v - 0.12, n - 0.32, 0.22, 0.22, 0.19), 3);
    add(hypot(hypot(ax - 0.4, v - 0.12) - 0.225, n - 0.42) - 0.035, 0);
    paint(max(hypot(ax - 0.4, v - 0.12) - 0.1, 0.36 - n), 4);
    melt(limb(x, v, n, 0, 0.24, 0.42, 0, -0.1, 0.54, 0.075, 0.12), 0.04, 10);
    melt(ball(ax - 0.13, v + 0.13, n - 0.48, 0.095), 0.03, 10);
    // The mouth runs from ear to ear, lip above, six square teeth and two long fangs.
    carve(smax(egg(x, v + 0.52, n - 0.5, 0.66, 0.22, 0.24), v + 0.38, 0.05), 0.03, 9);
    add(tube(ax, v, n, [0, -0.3, 0.44, 0.06, 0.3, -0.29, 0.42, 0.065, 0.6, -0.2, 0.32, 0.07, 0.74, -0.06, 0.26, 0.05]), 0);
    add(box(every(x, 6, 0.135), v + 0.44, n - 0.42, 0.06, 0.1, 0.07, 0.025), 6);
    add(limb(ax, v, n, 0.45, -0.38, 0.42, 0.47, -0.84, 0.42, 0.085, 0.025), 6);
    add(tube(ax, v, n, [0.54, -0.36, 0.36, 0.13, 0.74, -0.32, 0.38, 0.14, 0.88, -0.1, 0.34, 0.1, 0.9, 0.12, 0.28, 0.02]), 5);
    // Tongue, with a fire painted on it.
    add(slab(disc(x, v + 0.76, 0.29, 0.26), n, 0.1, 0.46, 0.08), 7);
    add(slab(min(disc(x, v + 0.8, 0.13, 0.13), max(abs(x) - 0.05 - 0.35 * (-0.6 - v), v + 0.6, -0.82 - v)), n, 0.3, 0.52, 0.03), 8);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4e8c0', pupil: '#1b161a', mouth: '#1b161a', tusk: '#f0e8dc', tooth: '#f0e8dc' } });

// --- B.o.B Handcraft: Gengar -------------------------------------------------------------------------------------------------------------------------------------------
// All grin: a squat, round-shouldered ghost that fills its key, two horns and a crest of spines on top.

model('2ea1f6a1', 'B.o.B Handcraft', 'Gengar', 'body eye pupil tooth mouth', { mouth: 'pupil' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.6, 0.3, 0, 1.2), 0);
  melt(egg(x, y - 0.02, z - 0.44, 0.84, 0.86, 0.84), 0.2, 0);
  // Horns at the corners of the head, spines in a row between them.
  melt(tube(ax, y, z, [0.5, 0.16, 0.98, 0.3, 0.68, 0.22, 1.3, 0.19, 0.86, 0.28, 1.68, 0.03]), 0.1, 0);
  if (z > 0.9) for (const [a, b, h] of [[0.13, 0.26, 0.32], [0.36, 0.3, 0.2], [0, 0.56, 0.2]]) melt(limb(ax, y, z, a, b, 1.15, a * 1.3, b + 0.08, 1.24 + h, 0.12, 0.02), 0.05, 0);
  if (y < 0.3 && n > 0) {
    // Eyes slant down hard to the middle, under a heavy brow.
    const p = ax - 0.38, q = v - 0.04, s = p * 0.86 + q * 0.51, w = q * 0.86 - p * 0.51;
    melt(limb(ax, v, n, 0.12, 0.02, 0.62, 0.66, 0.34, 0.44, 0.1, 0.09), 0.1, 0);
    const lid = smax(disc(s, w, 0.29, 0.17), w - 0.05, 0.03);
    carve(max(lid, 0.48 - 0.3 * ax * ax - n), 0.03, 4);
    add(smax(egg(s, w, n - 0.44 + 0.3 * ax * ax, 0.26, 0.145, 0.13), w - 0.035, 0.02), 1);
    paint(max(hypot(ax - 0.29, v + 0.01) - 0.055, 0.3 - n), 2);
    // The grin runs right round the front: one row of big square teeth set into the body.
    const skin = dist(), t = atan2(x, 0.35 - y), m = z - 0.4 - 0.2 * t * t, a = abs(t);
    const jaw = smax(abs(m) - 0.19, a - 1.08, 0.14);
    if (jaw < 0.1) {
      carve(max(jaw, -0.09 - skin), 0.03, 4);
      const u = every(t, 8, 0.27) * 1.2;
      add(smax(smax(abs(u) - 0.152, jaw + 0.03, 0.05), skin + 0.005, 0.06), 3);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#d8242c', pupil: '#17131a', tooth: '#f0ead8' } });

// --- Goldenstar Keycap: Napicorn -------------------------------------------------------------------------------------------------------------------------------------------
// A soft-toy unicorn zipped into somebody else's pyjamas: the hood is as wide as the key, paws and tummy reach the desk.

model('e03e9874', 'Goldenstar Keycap', 'Napicorn', 'body hood ear horn hair face muzzle eye glint paw bean belly', { hood: 'body', ear: 'face', horn: 'hair', face: 'body', muzzle: 'ear', paw: 'body', bean: 'ear', belly: 'muzzle' }, (x, y, z) => {
  // The figure sits fairly upright: v runs up it, n comes out towards you.
  const ax = abs(x), Z = z - 0.8, v = y * 0.64 + Z * 0.768 - 0.04, n = Z * 0.64 - y * 0.768 + 0.06;
  begin();
  add(smax(cap(x, y, z, 0.82, 0.34, 0, 1.36), n - 0.46, 0.3), 0);
  if (dist() > 0.75) return dist() - 0.6;
  if (n > -0.6) {
    // Cat's ears, tall and round-tipped, lined with fluff; a twist of horn between them.
    const p = ax - 0.55 - 0.12 * (v - 0.5), q = v - 0.5, e = smax((hypot(p, 0.13) - 0.42 * (1 - q / 0.8)) * 0.9, -q - 0.1, 0.1);
    melt(smax(e, abs(n - 0.16) - 0.13, 0.1), 0.06, 1);
    paint(max(e + 0.09, 0.16 - n), 2);
    add(limb(x, y, z, 0, 0.1, 1.42, 0, 0.2, 1.74, 0.15, 0.045) + 0.014 * sin(z * 36 + x * 10), 3);
    // The hood's rim, a tuft of cheek fur on either side.
    const d = disc(x, v + 0.12, 0.82, 0.7), a = atan2(v + 0.12, x);
    add(hypot(d, (n - 0.5) * 0.9) - 0.105 - 0.006 * sin(a * 26), 1);
    melt(max(hypot(ax - 0.9, v + 0.2) - 0.15 + 0.05 * abs(sin(v * 14)), abs(n - 0.42) - 0.1), 0.04, 1);
    add(egg(x, v + 0.12, n - 0.4, 0.8, 0.7, 0.42), 5);
    // Fringe swept off to one side.
    add(min(tube(x, v, n, [0.04, 0.5, 0.64, 0.14, -0.26, 0.4, 0.72, 0.14, -0.48, 0.2, 0.68, 0.06]), tube(x, v, n, [0.04, 0.48, 0.66, 0.14, 0.28, 0.38, 0.72, 0.14, 0.38, 0.18, 0.74, 0.05]), tube(x, v, n, [-0.02, 0.48, 0.68, 0.13, 0.02, 0.32, 0.78, 0.1, 0.12, 0.18, 0.8, 0.03])) - 0.014 * sin((x * 0.8 - v) * 34), 4);
    // Eyes, a muzzle that fills the lower half, and the seam down the middle.
    add(egg(ax - 0.47, v + 0.02, n - 0.68, 0.17, 0.2, 0.13), 7);
    paint(max(min(hypot(ax - 0.46 + 0.05 * Math.sign(x), v - 0.07) - 0.055, hypot(ax - 0.46 - 0.04 * Math.sign(x), v + 0.09) - 0.04), 0.6 - n), 8);
    melt(egg(x, v + 0.42, n - 0.58, 0.62, 0.38, 0.34), 0.04, 6);
    carve(max(ax - 0.012, abs(v + 0.2) - 0.56, 0.7 - n), 0.02, 6);
    carve(egg(ax - 0.18, v + 0.3, n - 0.9, 0.035, 0.03, 0.05), 0.02, 6);
    carve(max(abs(v + 0.56 - 0.5 * (x + 0.1) ** 2) - 0.014, abs(x + 0.16) - 0.17, 0.6 - n), 0.02, 6);
    // Paws held up at the corners, a patch on the tummy.
    const s = ax - 0.76, t = v + 0.82;
    add(egg(s, t, n - 0.52, 0.22, 0.24, 0.2), 9);
    add(egg(s, t + 0.05, n - 0.7, 0.1, 0.08, 0.05), 10);
    add(egg(abs(s) - 0.055, t - 0.1, n - 0.69, 0.04, 0.05, 0.045), 10);
    add(egg(x, v + 1.02, n - 0.4, 0.44, 0.17, 0.2), 11);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1c1a2c', glint: '#fbf8f4' } });

// --- Goldenstar Keycap: Unipaw ----------------------------------------------------------------------------------------------------------------------------------------------------
// A patchwork kitten, all head, in a hat that is also a cat; paws up at the corners, toes on the desk.

model('ee42266f', 'Goldenstar Keycap', 'Unipaw', 'body hat snout ear horn eye iris glint muzzle nose paw bean stripe bead', { hat: 'body', snout: 'body', ear: 'hat', horn: 'hat', iris: 'eye', muzzle: 'hat', paw: 'muzzle', bean: 'body', stripe: 'hat', bead: 'eye' }, (x, y, z) => {
  // The figure sits fairly upright: v runs up it, n comes out towards you.
  const ax = abs(x), Z = z - 0.8, v = y * 0.64 + Z * 0.768 - 0.02, n = Z * 0.64 - y * 0.768 + 0.06, c = Math.sign(x);
  begin();
  add(smax(cap(x, y, z, 0.82, 0.36, 0, 1.26), n - 0.4, 0.3), 0);
  if (dist() > 0.75) return dist() - 0.6;
  paint(max(0.62 - z, n - 0.3), 1);
  if (n > -0.7) {
    pointEar(ax, y, z, 0.68, 0.24, 1.28, 0.28, 0.46, 0.1, 1, 3);
    // Hat, pulled down to the eyebrows, a cat's face on the front of it.
    const brim = 0.06 - 0.06 * x * x - v;
    add(smax(egg(x, v - 0.0, n - 0.02, 0.93, 0.7, 0.82), brim, 0.1), 1);
    if (dist() < 0.05 && ax > 0.44) paint(max(abs(abs(v - 0.3 - 0.12 * ax) - 0.12) - 0.05, 0.5 - ax), 12);
    add(egg(ax - 0.18, v - 0.28, n - 0.76, 0.225, 0.2, 0.18), 2);
    melt(egg(x, v - 0.44, n - 0.68, 0.22, 0.18, 0.16), 0.05, 2);
    add(egg(x, v - 0.52, n - 0.78, 0.11, 0.075, 0.08), 9);
    add(ball(ax - 0.44, v - 0.52, n - 0.52, 0.12), 13);
    add(limb(x, y, z, 0, 0.12, 1.42, 0, 0.22, 1.74, 0.13, 0.03) + 0.014 * sin(z * 38), 4);
    // Face, as wide as the key.
    add(egg(x, v + 0.32, n - 0.3, 0.96, 0.64, 0.5), 0);
    add(egg(ax - 0.52, v + 0.18, n - 0.69, 0.2, 0.225, 0.11), 5);
    paint(max(hypot(ax - 0.52, v + 0.18) - 0.15, 0.6 - n), 6);
    paint(max(hypot(ax - 0.52, v + 0.19) - 0.07, 0.6 - n), 5);
    paint(max(min(hypot(ax - 0.52 + 0.055 * c, v + 0.09) - 0.06, hypot(ax - 0.52 - 0.045 * c, v + 0.27) - 0.04), 0.6 - n), 7);
    add(egg(ax - 0.22, v + 0.02, n - 0.78, 0.075, 0.055, 0.05), 8);
    melt(egg(x, v + 0.59, n - 0.54, 0.66, 0.33, 0.3), 0.03, 8);
    add(egg(x, v + 0.46, n - 0.81, 0.1, 0.07, 0.06), 9);
    carve(max(abs(x) - 0.012, abs(v + 0.6) - 0.08, 0.7 - n), 0.02, 8);
    carve(max(abs(v + 0.68 - 3.2 * (ax - 0.12) ** 2) - 0.014, ax - 0.24, 0.65 - n), 0.02, 8);
    carve(max(abs(x) - 0.012, abs(v + 0.14) - 0.2, 0.6 - n), 0.02, 0);
    // Paws up, showing their pads; toes underneath.
    const p = ax - 0.78, q = v + 0.86;
    add(egg(p, q, n - 0.5, 0.21, 0.24, 0.18), 10);
    add(egg(p, q + 0.05, n - 0.66, 0.095, 0.075, 0.05), 11);
    add(egg(abs(p) - 0.055, q - 0.1, n - 0.65, 0.038, 0.048, 0.045), 11);
    melt(egg(x, v + 1.0, n - 0.32, 0.5, 0.2, 0.26), 0.05, 0);
    add(ball(every(x, 6, 0.14), v + 1.12, n - 0.46, 0.085), 10);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1c1a2c', glint: '#fbf8f4' } });
