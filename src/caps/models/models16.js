// The next 40 sculpts, modelled by eye from archive photos like those in models14.js.
// The second half is in models17.js.

import './models15.js';
import {
  begin, add, melt, carve, paint, swell, dist, material, smax, smin, smooth,
  ball, egg, box, limb, disc, rect, line, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge, supple, wave } from './models2.js';
import { fugthulhu } from './fugthulhu.js';
import { model, MORE, raise, sink } from './models14.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

// --- Rubrehose: Loosquatch -----------------------------------------------------------------
// An old cartoon star wedged into a box: one knee up, gloves over the rim at both top corners.

model('8caaf3ab', 'Rubrehose', 'Loosquatch (Rubrehose x Levelcaps Collab)', 'body hole figure hand face horn ink', { hole: 'body', horn: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.12, 0, 1.08), 0);
  if (z > 0.4) {
    carve(slab(rect(x, y - 0.04, 0.6, 0.6, 0.16), z, 0.68, 2, 0.05), 0.04, 1);
    // A pear of a belly, arms and legs, all of them hose.
    add(tube(x, y, z, [-0.08, 0.4, 0.94, 0.1, 0.02, 0.2, 0.97, 0.16, 0.07, 0.0, 0.95, 0.19]), 2);
    add(tube(x, y, z, [-0.02, 0.34, 0.98, 0.07, 0.28, 0.32, 1.0, 0.065, 0.54, 0.52, 1.08, 0.06]), 2);
    add(tube(x, y, z, [-0.1, 0.34, 0.98, 0.07, -0.34, 0.2, 1.0, 0.065, -0.56, 0.4, 1.08, 0.06]), 2);
    add(tube(x, y, z, [0.02, -0.02, 1.0, 0.13, -0.34, 0.02, 1.04, 0.105, -0.4, -0.24, 1.0, 0.075, -0.52, -0.36, 1.06, 0.06]), 2);
    add(tube(x, y, z, [0.1, -0.06, 0.96, 0.14, 0.24, -0.3, 0.98, 0.1, 0.14, -0.44, 0.94, 0.075, 0.26, -0.54, 0.96, 0.06]), 2);
    // White gloves over the rim, and a shoe.
    for (const [a, b, t] of [[0.6, 0.58, 0.7], [-0.62, 0.46, 2.8]]) {
      add(egg(x - a, y - b, z - 1.13, 0.12, 0.12, 0.08), 3);
      for (const s of [-0.8, 0, 0.8]) add(limb(x, y, z, a, b, 1.13, a + 0.18 * cos(t + s), b + 0.18 * sin(t + s), 1.12, 0.05, 0.045), 3);
    }
    add(egg(x + 0.55, y + 0.44, z - 1.09, 0.13, 0.17, 0.09), 3);
    // Horns to both sides of a pale face, all eyes and muzzle.
    const p = x + 0.08, q = y - 0.42, ap = abs(p);
    add(tube(ap, q, z, [0.1, 0.06, 1.08, 0.06, 0.25, 0.05, 1.08, 0.06, 0.31, 0.18, 1.1, 0.03]), 5);
    add(egg(p, q, z - 1.08, 0.17, 0.2, 0.14), 4);
    add(egg(p, q + 0.15, z - 1.11, 0.21, 0.11, 0.12), 4);
    if (z > 1.05) {
      paint(disc(ap - 0.065, q - 0.05, 0.04, 0.08), 6);
      paint(max(abs(hypot(p, q + 0.07) - 0.13) - 0.018, q + 0.12), 6);
    }
  }
  return dist();
}, { name: 'Loosquatch', step: 0.7, defaults: { figure: '#1d1c20', hand: '#f1efec', face: '#f1efec', ink: '#17151a' } });

// --- SodieCaps: Kin ------------------------------------------------------------------------
// Something with a ragged mouth and a long tongue, at home in a heavy hood.

const KIN = [[-0.74, -0.7, 0.09], [-0.52, -0.84, 0.12], [-0.3, -0.72, 0.09], [-0.1, -0.88, 0.11], [0.1, -0.72, 0.08], [0.3, -0.86, 0.12], [0.52, -0.72, 0.09], [0.72, -0.82, 0.1]];

model('35d87c5d', 'SodieCaps', 'Kin', 'body face brow tongue mouth', { face: 'body', brow: 'body', tongue: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.18, 0.26, 0.24), 0);
  // Pebbles round the hem.
  if (ax > 0.7 && z < 0.6) swell(0.045 * max(0, sin(y * 17) * sin(z * 17 + 1)));
  if (n > 0) {
    if (v < -0.5) for (const [a, b, r] of KIN) add(ball(x - a, v - b, n - 0.24, r), 0);
    const q = v - 0.14, d = disc(x, q, 0.6, 0.6);
    melt(egg(x, q - 0.02, n - 0.12, 0.82, 0.74, 0.4), 0.1, 0);
    // The cloth folds down to the middle.
    melt(hypot(d - 0.06, n - 0.4) - 0.09, 0.08, 0);
    melt(tube(ax, v, n, [0.82, 0.1, 0.36, 0.07, 0.66, -0.34, 0.4, 0.09, 0.06, -0.6, 0.42, 0.08]), 0.08, 0);
    carve(egg(x, q, n - 0.6, 0.62, 0.62, 0.52), 0.04, 4);
    // A wide pale face that is mostly mouth.
    add(egg(x, q - 0.04, n - 0.2, 0.5, 0.48, 0.26), 1);
    const w = q + 0.04, r = hypot(x, w), a = atan2(w, x);
    carve(egg(x, w, n - 0.5, 0.3, 0.32, 0.3), 0.03, 4);
    if (r > 0.05) add(hypot(r - 0.33 + 0.06 * abs(sin(a * 4.5)), n - 0.46) - 0.06, 1);
    add(tube(x, v, n, [0, 0.14, 0.34, 0.1, 0.0, 0.0, 0.5, 0.14, 0.03, -0.2, 0.57, 0.14, 0.06, -0.36, 0.55, 0.09]), 3);
    if (material() === 3) paint(max(abs(x - 0.01) - 0.012, 0.5 - n), 4);
    // Curled feelers where the brows would be.
    add(tube(ax, q, n, [0.16, 0.4, 0.48, 0.05, 0.28, 0.54, 0.54, 0.075, 0.46, 0.54, 0.54, 0.08, 0.58, 0.36, 0.5, 0.07, 0.54, 0.22, 0.48, 0.05]), 2);
    for (const [s, t] of [[0.3, 0.42], [0.44, 0.4]]) add(ball(ax - s, q - t, n - 0.54, 0.07), 2);
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#17151a' } });

// --- Win Keys: Goober ------------------------------------------------------------------------
// A squat, pillowy head under a bucket of goo that drips over a row of lumpy teeth. One big button for an eye.

model('995ed22f', 'Win Keys', 'Goober', 'body eye mark tooth jaw band drip', { mark: 'eye', jaw: 'body', band: 'body', drip: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.8, 0.3, 0, 0.6), 4);
  const a = atan2(y, x), h = square(x, y);
  // Teeth all the way round, lumpy and close together.
  if (z < 0.8) {
    const s = PI / 9, i = round(a / s), b = a - s * i;
    add(egg(b * h, h - 0.84 - 0.03 * sin(i * 5), z - 0.32 - 0.03 * sin(i * 7), 0.19, 0.17, 0.3), 3);
  }
  // The goo ends in fat drips of different lengths.
  const run = 0.5 - 0.13 * cos(a * 12 + 0.6) - 0.05 * cos(a * 5 + 2);
  add(smax(wedge(x, y, z, 0.92, 0.46, 1.24, 0.56, 0.4) - 0.03, run - z, 0.12), 0);
  if (n > 0) {
    // Another run of goo over the crown on one side, and a plain stripe right across at eye level.
    const u = x + 0.42, w = v - 0.42;
    raise(min(disc(u, w - 0.12, 0.36, 0.3), line(u, w, -0.2, 0, -0.2, -0.2, 0.1), line(u, w, 0.08, 0, 0.08, -0.32, 0.11)), 0.05, 6, 0.06);
    paint(max(abs(v - 0.02) - 0.17, 0.2 - n, 0.4 - z), 5);
    // The button sits half sunk at the other side.
    const p = x - 0.42, q = v - 0.06, r = hypot(p, q);
    melt(hypot(r - 0.34, n - 0.5) - 0.06, 0.1, 0);
    add(egg(p, q, n - 0.54, 0.31, 0.31, 0.17), 1);
    if (r < 0.24) sink(min(line(p, q, -0.1, -0.08, 0.1, 0.08, 0.03), line(p, q, -0.08, 0.1, 0.08, -0.1, 0.03)), 0.04, 2, 0.03);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', mark: '#38363c', tooth: '#d8d0bc' } });

// --- Keycat: Pipo ----------------------------------------------------------------------------
// An animal in a space suit: nearly all dome, with a squinting face pressed up behind it.

model('515e2ba4', 'Keycat', 'Pipo', 'body face muzzle ear paw disc eye nose cheek', { muzzle: 'face', ear: 'body', disc: 'body', cheek: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.04, 0.24, 0.24), 0);
  // Round ears at the back corners, and a badge between them.
  add(egg(ax - 0.6, v - 0.88, n - 0.02, 0.22, 0.26, 0.14), 3);
  add(box(x, v - 0.86, n - 0.16, 0.2, 0.07, 0.12, 0.05), 5);
  // Headphones.
  add(limb(ax, v, n, 0.84, 0.04, 0.08, 0.95, 0.04, 0.08, 0.26, 0.23), 0);
  add(limb(ax, v, n, 1.0, 0.04, 0.08, 1.06, 0.04, 0.08, 0.14, 0.13), 5);
  if (n > 0) {
    const q = v + 0.01, d = rect(x, q, 0.78, 0.76, 0.56);
    melt(hypot(d, n - 0.32) - 0.09, 0.08, 0);
    add(max(egg(x, q, n - 0.14, 0.86, 0.84, 0.62), d), 1);
    if (material() === 1) {
      // Pale cheeks and a round snout.
      paint(q + 0.16 - 0.4 * max(0, ax - 0.34) + 0.03 * sin(ax * 22), 2);
      paint(disc(x, q + 0.2, 0.26, 0.22), 2);
      paint(disc(ax - 0.52, q + 0.14, 0.09, 0.06), 8);
      paint(line(ax, q, 0.22, 0.02, 0.44, 0.1, 0.035), 6);
      paint(disc(x, q + 0.18, 0.12, 0.085), 7);
    }
    // Feet along the bottom, hands at the front corners.
    add(egg(ax - 0.27, v + 0.9, n - 0.3, 0.23, 0.13, 0.2), 4);
    add(egg(ax - 0.8, v + 0.7, n - 0.22, 0.16, 0.22, 0.2), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1d1c20', nose: '#1d1c20', paw: '#f1efec' } });

// --- Amidst The Clouds: Starboi ----------------------------------------------------------------
// A soft starfish draped over a pillow of puffy shells, its five arms hanging down to the hem.

const STARBOI = [1.66, 0.36, -0.82, -1.86, 3.02].map((a) => [cos(a), sin(a)]), PUFF = [1.02, -0.22, -1.34, 2.34].map((a) => [cos(a), sin(a)]);

model('d7cf408a', 'Amidst The Clouds', 'Starboi', 'body star face shell dot', { star: 'body', shell: 'body', face: 'dot' }, (x, y, z) => {
  begin();
  const cx = x, cy = y - 0.12, r = hypot(cx, cy), p = (x + y) * 0.707, q = (y - x) * 0.707;
  add(cap(x, y, z, 0.86, 0.42, 0, 0.92), 0);
  melt(egg(x, y, z - 0.4, 1.0, 1.0, 0.66), 0.1, 0);
  if (dist() < 0.3) {
    // How far each point is from the nearest arm, and from the tongue in the middle of each puff.
    let arm = 9, along = 0, fold = 9;
    for (const [c, s] of STARBOI) { const f = cx * c + cy * s, g = abs(cy * c - cx * s); if (f > 0 && g < arm) { arm = g; along = f; } }
    for (const [c, s] of PUFF) { const f = cx * c + cy * s; if (f > 0) fold = min(fold, max(abs(cy * c - cx * s), 0.6 - f)); }
    const star = min(arm - 0.3 + 0.17 * min(1, r), r - 0.36), corner = p < -0.4 ? smooth(0.6, 0.3, abs(q)) : 0;
    // Puffs rise away from the arms and dip again to the tongue.
    swell((1 - corner) * smooth(-0.3, 0.6, z) * (0.14 * max(0, min(1, star / 0.26)) ** 0.5 - 0.04 * smooth(0.18, 0.04, fold)));
    const b = dist();
    if (fold < 0.09) paint(fold - 0.065, 1);
    if (star < 0.08) {
      add(smax(star, b - 0.08, 0.1), 1);
      if (r > 0.4 && material() === 1 && dist() < 0.05) swell(0.012 * smooth(0.05, 0.02, arm) * cos(along * 42));
    }
  }
  if (z > 0.7) {
    // Squeezed-shut eyes and a small open mouth.
    const e = abs(cx), f = cy - 0.04;
    raise(min(line(e, f, 0.09, 0.02, 0.26, 0.13, 0.042), line(e, f, 0.09, 0.02, 0.26, -0.09, 0.042), disc(cx, f + 0.2, 0.07, 0.06)), 0.045, 2, 0.02);
  }
  // A spotted shell clings to the front corner.
  if (p < -0.3 && z < 1.3) {
    add(egg(q, p + 0.84, z - 0.42, 0.4, 0.46, 0.66), 3);
    if (material() === 3 && dist() < 0.1) {
      const w = 0.56 * atan2((z - 0.42) / 0.66, -(p + 0.84) / 0.46), i = round(w / 0.24), u = q - 0.12 * (abs(i) % 2), k = round(u / 0.24);
      if (abs(u) < 0.36) raise(hypot(u - 0.24 * k, w - 0.24 * i) - 0.085, 0.035, 4, 0.02);
    }
  }
  return dist();
}, { step: 0.55, defaults: { dot: '#f0e06c' } });

// --- Booper-Omniclectic: Cosmonaut -----------------------------------------------------------------
// A great round visor in a helmet as wide as the key; a chest pack under it, and an air hose looped across the front.

model('9d0dd9e5', 'Booper-Omniclectic', 'Cosmonaut', 'body visor helm hose panel', { visor: 'body', helm: 'body', hose: 'body', panel: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.9, 0.16, 0, 0.66), 0);
  if (n > -0.8) {
    // Chest pack: three holes and a six-sided knob.
    add(egg(x, v + 0.5, n - 0.2, 0.8, 0.34, 0.44), 4);
    add(egg(x, v - 0.3, n - 0.04, 0.95, 0.7, 0.56), 2);
    if (n > 0) {
      const q = v - 0.3, d = disc(x, q, 0.61, 0.58);
      melt(hypot(d - 0.03, n - 0.44) - 0.12, 0.08, 2);
      add(max(egg(x, q, n - 0.3, 0.7, 0.67, 0.5), d), 1);
    }
    add(limb(ax, v, n, 0.8, 0.18, 0.06, 0.88, 0.18, 0.06, 0.22, 0.19), 2);
    if (n > 0.3 && v < -0.36) {
      const k = abs(x - 0.36), w = abs(v + 0.57);
      raise(max(k * 0.866 + w * 0.5, w) - 0.09, 0.04, 4, 0.02);
      carve(ball(every(x + 0.14, 3, 0.2), v + 0.58, n - 0.64, 0.055), 0.02, 4);
    }
    const h = tube(x, v, n, [-0.56, -0.62, 0.5, 0.09, -0.72, -0.7, 0.46, 0.12, -0.56, -0.84, 0.44, 0.12, 0.0, -0.9, 0.46, 0.12, 0.54, -0.82, 0.44, 0.12, 0.84, -0.48, 0.42, 0.12, 0.98, -0.12, 0.28, 0.12, 0.96, 0.16, 0.16, 0.11]);
    add(h, 3);
    if (material() === 3 && h < 0.04) swell(0.012 * sin(atan2(v + 0.2, x * 0.8) * 22));
  }
  return dist();
}, { step: 0.75 });

// --- Fraktal Kaps: Banana Taped to Keycap ------------------------------------------------------------
// Exactly what it says, priced like the one on the gallery wall. The tape runs corner to corner over the fruit.

model('57ef006b', 'Fraktal Kaps', 'Banana Taped to Keycap', 'body banana tip tape', { tip: 'banana', banana: 'body', tape: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.02, 1.12), 0);
  if (z > 0.5) {
    const b = dist(), f = tube(x, y, z, [-0.56, 0.76, 1.13, 0.065, -0.52, 0.56, 1.18, 0.13, -0.32, 0.18, 1.2, 0.19, -0.02, -0.18, 1.2, 0.2, 0.34, -0.46, 1.17, 0.15, 0.54, -0.58, 1.12, 0.07]);
    add(f, 1);
    if (material() === 1) paint(min(ball(x + 0.56, y - 0.76, z - 1.14, 0.16), ball(x - 0.54, y + 0.58, z - 1.12, 0.12)), 2);
    // One broad strip of tape, pulled tight over the banana and stuck down at both ends.
    const w = (y - 0.02) * 0.766 - x * 0.643;
    add(smax(smin(b, f, 0.34) - 0.05, max(abs(w) - 0.23, abs(x * 0.766 + y * 0.643 + 0.06) - 0.92, 0.8 - z), 0.03), 3);
  }
  return dist();
}, { step: 0.7, defaults: { tip: '#5c3a1c' } });

// --- haoN: Apostle V2 ------------------------------------------------------------------------------------
// A masked brow with short thorns, a tall diamond of a nose, and long thick teeth fanning out from under it.

const APOSTLE = [[0.13, -0.37, 0.06, 0.125, 0.33], [0.37, -0.34, 0.16, 0.14, 0.34], [0.61, -0.3, 0.22, 0.13, 0.31], [0.82, -0.23, 0.26, 0.095, 0.24]];

model('7f0da57b', 'haoN', 'Apostle V2', 'body lower tooth spike eye gem side', { lower: 'body', spike: 'tooth', gem: 'eye', side: 'lower' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.08, 0.24, 0.2), 1);
  carve(egg(x, y + 1.06, z, 0.56, 0.26, 0.3), 0.06, 1);
  // Red gums and long teeth down the flanks.
  if (ax > 0.7 && z < 0.74 && y > -0.62) {
    paint(-1, 6);
    for (const b of [-0.42, -0.1, 0.22, 0.54]) add(egg(ax - 0.95 + 0.12 * z, y - b + 0.3 * (z - 0.36), z - 0.36, 0.08, 0.13, 0.33), 2);
  }
  if (n > -0.8) {
    // The brow is one broad plate as wide as the key, with padded cheeks under the eyes.
    melt(smax(egg(x, v - 0.5, n - 0.02, 1.02, 0.5, 0.5), 0.2 - v - 0.12 * ax, 0.08), 0.05, 0);
    melt(tube(ax, v, n, [0.12, 0.34, 0.46, 0.08, 0.44, 0.45, 0.44, 0.09, 0.84, 0.38, 0.26, 0.08]), 0.07, 0);
    melt(tube(ax, v, n, [0.1, 0.0, 0.44, 0.1, 0.44, 0.02, 0.42, 0.12, 0.78, 0.12, 0.26, 0.09]), 0.06, 0);
    if (n > 0) {
      const p = ax - 0.45, q = v - 0.21 - 0.12 * p;
      carve(egg(p, q, n - 0.54, 0.26, 0.13, 0.18), 0.04, 0);
      add(egg(p, q, n - 0.38, 0.22, 0.11, 0.1), 4);
      for (const [a, b, t, r, l] of APOSTLE) {
        const c = cos(t), s = sin(t), u = (ax - a) * c + (v - b) * s, w = (v - b) * c - (ax - a) * s;
        add(egg(u, w, n - 0.36 + 0.28 * a * a - 0.1 * w, r * (1 + 0.5 * w), l, r * 1.2), 2);
      }
      // Nose plate with a stone set in it.
      add(smax((ax * 1.9 + abs(v - 0.2) * 0.62 - 0.27) * 0.5, abs(n - 0.48) - 0.14 + 0.4 * ax, 0.03), 0);
      add(max((ax * 1.3 + abs(v - 0.16) - 0.13) * 0.6, abs(n - 0.58) - 0.09), 5);
    }
    for (const [a, b, c] of [[0.36, 0.76, 0.42], [0.76, 0.72, 0.26], [0.84, 0.42, 0.28]]) add(limb(ax, v, n, a, b, c, a * 1.14, b * 1.08, c + 0.18, 0.095, 0.015), 3);
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#e8dcae', spike: '#e8dcae', eye: '#c8202c', gem: '#c8202c' } });

// --- Jelly Key: Dragons of Eden, the Rise of Supreme Power ---------------------------------------------------
// A long dragon laid round a block of clear resin: the head and its mane at the back, the body looped right round the edge.

const COILS = [0.3, 0.44, 1.02, 0.15, 0.56, 0.32, 1.02, 0.17, 0.6, -0.1, 1.02, 0.18, 0.46, -0.46, 1.02, 0.17, 0.04, -0.58, 1.02, 0.16, -0.4, -0.5, 1.02, 0.15, -0.6, -0.14, 1.02, 0.13, -0.56, 0.26, 1.02, 0.1, -0.34, 0.24, 1.03, 0.07, -0.22, 0.0, 1.03, 0.04];

model('bfa54bb3', 'Jelly Key', 'Dragons of Eden: the Rise of Supreme Power (2022/12/17)', 'body top dragon mane head horn base', { top: 'body', mane: 'dragon', head: 'dragon', horn: 'head', base: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.12, 0, 1.06), 0);
  // Swirled floor, then loops of the body seen through the sides.
  paint(z - 0.26 - 0.1 * sin(x * 4 + y * 3), 6);
  if (z < 0.98) {
    const u = abs(x) > abs(y) ? y : x, w = z - 0.56 + 0.1 * u, l = w - 0.2 * sin(u * 4.4 + 0.8);
    const f = max(abs(l) - 0.15, abs(u) - 0.8);
    if (f < 0 && dist() < 0.05) swell(0.02 * smooth(0, -0.08, f));
    paint(f, 2);
    paint(max(abs(l - 0.15) - 0.07 + 0.03 * sin(u * 30), abs(u) - 0.78), 3);
  }
  if (z > 0.7) {
    paint(max(rect(x, y - 0.04, 0.72, 0.72, 0.1), 0.9 - z), 1);
    // Sunk half way into the resin.
    const h = z + 0.05, b = tube(x, y, h, COILS);
    if (b < 0.4) {
      add(b, 2);
      if (material() === 2 && dist() < 0.05) {
        // Scales, and a mane along the outer edge.
        const r = square(x, y - 0.02);
        swell(0.014 * sin(atan2(y, x) * 24) * cos(r * 26));
        paint(0.66 + 0.04 * sin(atan2(y, x) * 14) - r, 3);
      }
    }
    // The head, all mane, horns and jaw, looks down into the ring.
    const p = x + 0.04, q = y - 0.42, R = hypot(p, q - 0.08), A = atan2(q - 0.08, p);
    if (R < 0.7) add(smax(R - 0.4 - 0.1 * abs(sin(A * 4.5)), abs(h - 1.1) - 0.09, 0.06), 3);
    add(egg(p, q, h - 1.18, 0.22, 0.22, 0.17), 4);
    add(egg(p + 0.03, q + 0.27, h - 1.17, 0.15, 0.22, 0.14), 4);
    if (h > 1.2) carve(ball(abs(p + 0.03) - 0.06, q + 0.4, h - 1.28, 0.035), 0.02, 3);
    add(limb(abs(p), q, h, 0.09, 0.1, 1.28, 0.34, 0.4, 1.24, 0.055, 0.025), 5);
    add(limb(abs(p), q, h, 0.2, 0.24, 1.26, 0.44, 0.2, 1.22, 0.04, 0.02), 5);
    if (h > 1.18) paint(disc(abs(p) - 0.1, q - 0.02, 0.055, 0.045), 5);
  }
  return dist();
}, { name: 'Dragons of Eden: the Rise of Supreme Power', step: 0.6, defaults: { horn: '#d89c34' } });

// --- Jelly Key: Timber Haven ---------------------------------------------------------------------------------------
// A cottage deep in the woods on a crag, puffy trees crowding round it, with a stream falling off the front edge.

model('b1184831', 'Jelly Key', 'Timber Haven artisan keycaps (2023/14/06)', 'body ground stream tree trunk wall roof door stone bush log', { ground: 'bush', trunk: 'log', door: 'roof', bush: 'tree' }, (x, y, z) => {
  begin();
  // Rock below, turf on top and creeping over the edge; the ground climbs to the back.
  const bank = 0.46 + 0.2 * smooth(-0.6, 0.3, y) + 0.05 * noise(x * 3, y * 3, 1, 5), rock = 0.07 * noise(x * 3 + y * 2, z * 2, y * 3, 7) + 0.05 * abs(sin((x + y) * 7 + 3 * noise(x * 2, y * 2, z * 2, 3)));
  add(smax(cap(x, y, z, 0.76, 0.1, 0, 1.2) + rock, z - bank, 0.08), 0);
  paint(bank - 0.12 - 0.16 * noise(x * 4, y * 4, 1, 9) - z, 1);
  // The stream winds from the house to the front and falls down the rock.
  const run = min(line(x, y, 0.06, -0.2, 0.3, -0.56, 0.1), max(abs(x - 0.32 - 0.03 * sin(z * 9)) - 0.15, y + 0.56));
  if (run < 0.1) { carve(max(run, abs(z - 0.4) - 0.6), 0.03, 2); add(max(run, cap(x, y, z, 0.76, 0.06, 0, 1.2) + 0.05, z - bank + 0.05), 2); }
  if (z > 0.3) {
    // Cottage: its gable looks out to the front.
    const p = (x - 0.12) * 0.95 + (y - 0.12) * 0.31, q = (y - 0.12) * 0.95 - (x - 0.12) * 0.31, ap = abs(p);
    if (hypot(p, q) < 0.9) {
      const gable = (ap + (z - 1.42) * 0.8) * 0.78;
      add(max(ap - 0.28, abs(q) - 0.32, gable, abs(z - 0.9) - 0.6), 5);
      const lid = max(abs(gable - 0.05) - 0.06, abs(q) - 0.39, 0.96 - z);
      add(lid, 6);
      if (material() === 6 && lid < 0.03) swell(0.01 * sin(q * 26) * cos(z * 26));
      if (q < -0.24) {
        raise(max(min(rect(p - 0.04, z - 0.72, 0.1, 0.13), hypot(p - 0.04, z - 0.85) - 0.1), q), 0.02, 7, 0.01);
        raise(max(min(rect(p, z - 1.12, 0.07, 0.05), rect(p + 0.18, z - 0.82, 0.05, 0.07)), q), 0.02, 7, 0.01);
      }
      add(box(p - 0.2, q - 0.14, z - 1.36, 0.07, 0.07, 0.17, 0.01), 8);
    }
    // Round trees in thick leaf at both sides, and firs behind.
    const leaf = 0.04 * sin(x * 19 + 2 * z) * sin(y * 19) + 0.035 * sin(z * 20 + x * 7);
    add(limb(x, y, z, -0.5, 0.36, 0.5, -0.5, 0.4, 1.0, 0.09, 0.06), 4);
    add((min(ball(x + 0.52, y - 0.36, z - 1.16, 0.3), ball(x + 0.36, y - 0.6, z - 1.32, 0.24), ball(x + 0.72, y - 0.12, z - 0.86, 0.22), ball(x - 0.68, y - 0.34, z - 1.02, 0.26), ball(x - 0.62, y - 0.64, z - 1.16, 0.22)) - leaf) * 0.8, 3);
    add((min(limb(x, y, z, 0.0, 0.72, 1.0, 0.0, 0.72, 1.56, 0.26, 0.05), limb(x, y, z, 0.34, 0.74, 0.9, 0.34, 0.74, 1.5, 0.24, 0.05)) - leaf * 0.7) * 0.8, 3);
    // Bushes, stepping stones and a hollow log.
    let bush = 9;
    for (const [a, b, r] of [[-0.34, -0.06, 0.17], [0.66, -0.24, 0.2], [-0.72, -0.62, 0.18], [0.02, -0.68, 0.14], [0.74, 0.04, 0.16], [0.66, -0.66, 0.19], [-0.4, -0.66, 0.15]]) bush = min(bush, ball(x - a, y - b, z - 0.5 - 0.2 * smooth(-0.6, 0.3, b), r));
    add((bush - leaf * 0.7) * 0.8, 9);
    for (const [a, b] of [[-0.14, -0.26], [-0.32, -0.36], [-0.16, -0.46], [-0.34, -0.5]]) add(egg(x - a, y - b, z - 0.54 - 0.1 * (b + 0.5), 0.1, 0.08, 0.06), 8);
    add(limb(x, y, z, -0.8, -0.36, 0.6, -0.62, -0.04, 0.68, 0.14, 0.14), 10);
    carve(limb(x, y, z, -0.84, -0.54, 0.58, -0.76, -0.3, 0.62, 0.08, 0.08), 0.02, 4);
  }
  return dist();
}, { name: 'Timber Haven', step: 0.5, defaults: { stream: '#2c8ce0', stone: '#a8a8a4', log: '#5c3420', trunk: '#4a2c1c' } });

// --- Just Another Keymaker: Kota ---------------------------------------------------------------------------------------
// A baby triceratops, nearly all head: three stout horns, a drooping beak, and feet at the front corners.

model('c6e1d3', 'Just Another Keymaker', 'Kota', 'body horn eye beak', { beak: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.26, 0, 0.5), 0);
  // Feet at the corners.
  melt(egg(ax - 0.76, y + 0.8, z - 0.2, 0.25, 0.25, 0.28), 0.05, 0);
  if (n > -1) {
    melt(egg(x, v - 0.08, n - 0.0, 0.96, 0.88, 0.58), 0.08, 0);
    // Horns, large at the crown and small at the nose.
    add(tube(ax, v, n, [0.38, 0.58, 0.36, 0.17, 0.46, 0.8, 0.5, 0.135, 0.46, 0.98, 0.7, 0.04]), 1);
    add(tube(x, v, n, [0, 0.0, 0.52, 0.16, 0, 0.1, 0.68, 0.12, 0, 0.18, 0.8, 0.04]), 1);
    // A few flat studs round the frill.
    for (const [a, b, c] of [[0.93, 0.24, 0.02], [0.84, -0.36, 0.16]]) add(egg(ax - a, v - b, n - c, 0.08, 0.13, 0.13), 1);
    add(egg(x, v - 0.93, n - 0.02, 0.13, 0.08, 0.12), 1);
    if (n > 0) {
      carve(egg(ax - 0.42, v - 0.06, n - 0.6, 0.18, 0.21, 0.1), 0.05, 0);
      add(egg(ax - 0.42, v - 0.06, n - 0.45, 0.155, 0.185, 0.12), 2);
      // The beak arches over a wide closed mouth.
      carve(max(rect(x, v + 0.76, 0.46, 0.28, 0.1), 0.36 - n), 0.08, 0);
      add(box(x, v + 0.78, n - 0.28, 0.44, 0.2, 0.16, 0.08), 3);
      melt(tube(ax, v, n, [0, -0.3, 0.6, 0.14, 0.18, -0.38, 0.57, 0.13, 0.42, -0.58, 0.46, 0.11, 0.66, -0.66, 0.26, 0.09]), 0.08, 0);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a', horn: '#ecebec' } });

// --- Krap Shop: CopyCat -----------------------------------------------------------------------------------------------------
// A little skull that has borrowed a cat to wear: a wide round opening under the cat's muzzle, and a cross stitched on the chest.

model('f2096554', 'Krap Shop', 'CopyCat', 'body skull socket slot ear nose spot button toe muzzle', { muzzle: 'body', ear: 'body', slot: 'socket', nose: 'body', spot: 'body', button: 'toe', toe: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.28, 1.1, 0.24, 0.24), 0);
  // Fur below, smooth above.
  if (dist() < 0.05) swell(0.009 * sin((ax > 0.8 ? y : x) * 30 + 5 * noise(x * 3, y * 3, z * 2, 2)) * smooth(-0.3, -0.6, v));
  if (n > -0.5) {
    // Round ears on the corners.
    add(egg(ax - 0.78, v - 0.78, n - 0.08, 0.23, 0.24, 0.16), 0);
    carve(egg(ax - 0.8, v - 0.8, n - 0.26, 0.14, 0.15, 0.1), 0.03, 4);
  }
  if (n > 0) {
    // The opening and the skull inside.
    const q = v + 0.04, e = disc(x, q, 0.66, 0.5);
    melt(hypot(e - 0.05, n - 0.24) - 0.12, 0.07, 0);
    carve(max(e, 0.1 - n), 0.05, 0);
    if (e < 0.05) {
      add(egg(x, q, n - 0.02, 0.72, 0.6, 0.24), 1);
      carve(egg(ax - 0.26, q - 0.02, n - 0.27, 0.15, 0.14, 0.1), 0.03, 2);
      carve(egg(x, q + 0.15, n - 0.3, 0.045, 0.05, 0.08), 0.02, 2);
      add(box(every(x, 3, 0.22), q + 0.36, n - 0.2, 0.062, 0.12, 0.1, 0.04), 3);
    }
    // The cat's muzzle hangs over the edge.
    add(egg(ax - 0.19, v - 0.42, n - 0.32, 0.22, 0.17, 0.16), 9);
    add(egg(x, v - 0.57, n - 0.42, 0.12, 0.08, 0.09), 5);
    if (n > 0.42) paint(disc(abs(ax - 0.21) - 0.05, abs(v - 0.39) - 0.04, 0.022), 2);
    // Its eyes, patches over the crown, and the cross.
    raise(disc(ax - 0.38, v - 0.73, 0.12, 0.1), 0.05, 8, 0.05);
    raise(min(rect(x, v - 0.8, 0.14, 0.07, 0.03), rect(x + 0.68, v - 0.46, 0.1, 0.13, 0.03)), 0.045, 6, 0.03);
    raise(min(line(ax, v, 0, -0.81, 0.17, -0.67, 0.065), line(ax, v, 0, -0.81, 0.17, -0.95, 0.065)), 0.06, 7, 0.03);
  }
  return dist();
}, { step: 0.65, defaults: { socket: '#1d1c20', skull: '#efe6d2' } });

// --- MelonKeys: Dark Magician ----------------------------------------------------------------------------------------------------
// The duellist's favourite spellcaster, all head: a heavy helmet, hair down both sides, and big angry eyes over a mouth guard.

model('d7d7eeba', 'MelonKeys', 'Dark Magician', 'body rim hair face eye pupil guard gem', { rim: 'body', guard: 'rim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.06, 0.1, 0.24), 0);
  if (n > -0.8) {
    // Face first, hair laid round it.
    add(egg(x, v + 0.14, n - 0.02, 0.72, 0.62, 0.34), 3);
    for (const [a, p, r] of [[0.84, 0.9, 0.84], [0.68, 0.76, 0.7]]) add(tube(ax, v, n, [a, 0.34, 0.16, 0.12, p, -0.14, 0.2, 0.14, r, -0.72, 0.18, 0.08]), 2);
    for (const [a, p, q, r] of [[-0.42, -0.6, 0.12, 0.1], [-0.2, -0.3, 0.1, 0.11], [0.0, 0.02, 0.02, 0.11], [0.2, 0.34, 0.12, 0.11], [0.42, 0.62, 0.14, 0.1]]) add(tube(x, v, n, [a * 0.8, 0.46, 0.34, 0.13, (a + p) / 2, 0.28, 0.4, 0.12, p, q - 0.04, 0.34, 0.03]), 2);
    if (dist() < 0.05 && material() === 2) swell(0.012 * sin((x + 0.3 * v) * 40));
    // Eyes with the brows pressed down on them.
    if (n > 0.1) {
      const p = ax - 0.35, q = v + 0.12, lid = q - 0.08 - 0.42 * p;
      add(max(egg(p, q, n - 0.32, 0.22, 0.19, 0.1), lid), 4);
      paint(max(disc(p + 0.02, q, 0.085, 0.11), 0.3 - n), 5);
      if (n > 0.3) paint(disc(x + 0.4 - (x > 0 ? 0.7 : 0), q - 0.05, 0.045, 0.045), 3);
      add(max(abs(lid - 0.02) - 0.03, abs(p) - 0.21, abs(n - 0.38) - 0.06), 5);
    }
    // Helmet: the rim dips to a point in front and runs down both cheeks.
    add(smax(egg(x, v - 0.54, n - 0.06, 0.96, 0.52, 0.46), 0.32 - v + 0.16 * ax, 0.05), 0);
    melt(tube(x, v, n, [0, 0.36, 0.5, 0.1, -0.08, 0.66, 0.58, 0.12, -0.14, 0.96, 0.42, 0.06]), 0.12, 0);
    melt(limb(ax, v, n, 0.7, 0.66, 0.16, 0.98, 0.94, 0.12, 0.16, 0.03), 0.08, 0);
    add(tube(ax, v, n, [0, 0.3, 0.55, 0.11, 0.3, 0.42, 0.51, 0.11, 0.64, 0.34, 0.39, 0.11, 0.92, 0.06, 0.17, 0.1, 0.96, -0.34, 0.08, 0.08, 0.86, -0.72, 0.12, 0.07]), 1);
    add(tube(ax, v, n, [0, 0.92, 0.28, 0.07, 0.42, 0.84, 0.24, 0.08, 0.88, 0.62, 0.08, 0.08]), 1);
    // The horn, rolled up on one side.
    add(egg(x - 0.3, v - 0.68, n - 0.46, 0.3, 0.27, 0.16), 0);
    add(coil(x - 0.3, v - 0.68, n - 0.58, 0.24, 1.5, 0.055, 0.2), 1);
    // Mouth guard: a chevron over a jewel like an eye.
    add(max(egg(x, v + 0.74, n - 0.1, 0.7, 0.48, 0.36), v + 0.44 + 0.42 * ax), 0);
    add(tube(ax, v, n, [0, -0.44, 0.5, 0.095, 0.32, -0.58, 0.44, 0.095, 0.7, -0.8, 0.26, 0.08]), 6);
    add(egg(x, v + 0.82, n - 0.42, 0.32, 0.13, 0.11), 6);
    add(egg(x, v + 0.82, n - 0.5, 0.13, 0.11, 0.09), 7);
  }
  return dist();
}, { step: 0.6, defaults: { face: '#ece4c4', eye: '#3c7cc0', pupil: '#17151a', gem: '#e0c01c' } });

// --- Monstera Keycaps: Dragon Warrior ----------------------------------------------------------------------------------------------
// A furry cube of a panda: small ears, great dark patches sweeping up from the nose, narrow eyes and clenched teeth.

model('7e6ce21d', 'Monstera Keycaps', 'Dragon Warrior', 'body patch ear nose eye tooth', { ear: 'patch', nose: 'patch', tooth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.32, 1.12, 0.3, 0.28), 0);
  if (n > -0.6) {
    add(egg(ax - 0.72, v - 0.76, n - 0.04, 0.2, 0.19, 0.14), 2);
    carve(egg(ax - 0.71, v - 0.76, n - 0.18, 0.1, 0.1, 0.07), 0.03, 2);
  }
  if (n > 0) {
    melt(egg(x, v + 0.12, n - 0.14, 0.8, 0.76, 0.26), 0.14, 0);
    // Patches from the nose out to the edge of the face, ending in a point above.
    const p = ax - 0.54, q = v + 0.1, d = smin(disc(p * 0.94 - q * 0.34, q * 0.94 + p * 0.34, 0.27, 0.36), line(p, q, 0.08, 0.2, 0.15, 0.4, 0.07), 0.16);
    raise(max(d, 0.09 - ax), 0.02, 1, 0.03);
    // Muzzle, nose, and a snarl to one side.
    melt(egg(x, v + 0.5, n - 0.32, 0.4, 0.28, 0.17), 0.1, 0);
    melt(limb(x, v, n, 0, 0.2, 0.34, 0, -0.2, 0.44, 0.07, 0.1), 0.14, 0);
    add(max(egg(x, v + 0.25, n - 0.52, 0.16, 0.1, 0.09), v + 0.19), 3);
    const e = v + 0.12 - 0.4 * (ax - 0.42);
    carve(egg(ax - 0.42, e, n - 0.46, 0.18, 0.08, 0.1), 0.02, 1);
    add(egg(ax - 0.42, e, n - 0.39, 0.16, 0.07, 0.06), 4);
    const m = v + 0.52 - 0.08 * x;
    carve(egg(x - 0.02, m, n - 0.48, 0.24, 0.1, 0.12), 0.02, 1);
    add(egg(x - 0.02, m, n - 0.41, 0.21, 0.085, 0.08), 5);
    if (material() === 5) paint(max(abs(abs(x - 0.02) - 0.08) - 0.008, abs(m) - 0.07), 1);
  }
  const m = material();
  if (dist() < 0.05 && (m === 0 || m === 1)) swell(0.005 * sin(atan2(v + 0.1, x) * 30 + 8 * noise(x * 4, v * 4, n * 4, 4)) * smooth(0.4, 0.8, hypot(x, v + 0.1) + (n < 0 ? 1 : 0)));
  return dist();
}, { step: 0.6, defaults: { patch: '#1d1c20', ear: '#1d1c20', nose: '#1d1c20', eye: '#f1efec', tooth: '#f1efec' } });

// --- PrimeCaps: TRDL ----------------------------------------------------------------------------------------------------------------------
// An old turtle: eyes like marbles bulging at the top corners, a broad bill between them, and a wrinkled neck.

model('56940780', 'PrimeCaps', 'TRDL', 'body eye beak base', { beak: 'body', base: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 0.98, 0.14, 0.22), 0);
  paint(z - 0.14, 3);
  if (dist() < 0.08) swell(0.03 * smooth(0.12, 0.3, z) * sin(z * 20 + 5 * noise(x * 2, y * 2, z * 2, 3)) * (0.5 + noise(x * 5, y * 5, z * 5, 6)));
  if (n > -0.4) {
    // Chin first, then the upper jaw hanging over it.
    melt(egg(x, v + 0.5, n - 0.1, 0.78, 0.3, 0.34), 0.08, 0);
    const lip = v + 0.36 - 0.36 * ax * ax;
    add(smax(egg(x, v - 0.06, n - 0.04, 1.0, 0.64, 0.48), -lip, 0.08), 0);
    if (n > 0) {
      // The bill widens from between the eyes down to the lip, two pinholes at the top.
      const w = 0.42 - 0.62 * v;
      add(smax(smax((ax - w) * 0.8, v - 0.54, 0.1), max(-lip - 0.05, n - 0.72 + 0.7 * ax * ax + 0.3 * (v - 0.1) * (v - 0.1)), 0.18), 2);
      carve(egg(ax - 0.065, v - 0.38, n - 0.7, 0.034, 0.055, 0.08), 0.02, 2);
    }
    // Eyes out at the corners in heavy rims, brows folded over them.
    const p = ax - 0.58, q = v - 0.46, k = p * 0.4 + (n - 0.32) * 0.92, u = p * 0.92 - (n - 0.32) * 0.4;
    melt(egg(u, q, k + 0.02, 0.38, 0.36, 0.24), 0.05, 0);
    melt(hypot(hypot(u, q) - 0.29, k - 0.14) - 0.075, 0.04, 0);
    add(ball(u, q, k - 0.13, 0.26), 1);
    melt(tube(ax, v, n, [0.1, 0.62, 0.5, 0.07, 0.32, 0.8, 0.44, 0.08, 0.64, 0.86, 0.3, 0.08, 0.9, 0.68, 0.12, 0.06]), 0.05, 0);
  }
  return dist();
}, { step: 0.55, defaults: { eye: { c: '#5cb4a8', clear: 0.3 } } });

// --- Save Caps: Royalty -----------------------------------------------------------------------------------------------------------------------
// A crown afloat in a clear block over a floor of glitter.

model('4aa9df59', 'Save Caps', 'Royalty', 'body floor crown', { floor: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.09, 0.03, 1.08), 0);
  if (z > 0.9) {
    paint(rect(x, y - 0.04, 0.66, 0.66, 0.1), 1);
    // Turned a little: a solid band, three points with the middle one tallest, and a bead over each.
    const p = (x - 0.02) * 0.94 + (y - 0.02) * 0.34, q = (y - 0.02) * 0.94 - (x - 0.02) * 0.34, ap = abs(p);
    const top = ap < 0.18 ? 0.26 - 1.1 * ap : 0.06 + 1.0 * (ap - 0.18);
    const d = max((ap - 0.35 - 0.12 * q) * 0.98, -0.26 - q, (q - top) * 0.7);
    const bead = min(hypot(p, q - 0.38), hypot(ap - 0.39, q - 0.34)) - 0.055;
    raise(min(d, bead), 0.035, 2, 0.02);
  }
  return dist();
}, { step: 0.7, defaults: { crown: '#d8a83c' } });

// --- trmk: Oak ------------------------------------------------------------------------------------------------------------------------------------
// One soft, pillowy block of old wood: two big round sunken eyes, a worn nose and a small calm mouth. The face is a
// change of colour only, with a slightly uneven edge; the grain is faint and wavy.

model('e35f84f1', 'trmk', 'Oak', 'body base pupil mouth band glow', { base: 'body', pupil: 'body', mouth: 'body', band: 'body', glow: 'base' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.46, 1.12, 0.4, 0.4), 1);
  if (n > -0.3) {
    melt(egg(x, v - 0.02, n - 0.04, 0.94, 0.88, 0.48), 0.14, 1);
    // Where the bark ends: just short of the hem, the crown and the flanks.
    paint(max(rect(x, v - 0.02, 0.9, 0.78, 0.2) + 0.02 * sin(x * 13 + 2) + 0.015 * sin(v * 9), -0.1 - n), 0);
    if (n > 0) {
      // Nose and cheekbones, all worn smooth.
      const m = material();
      melt(limb(x, v, n, 0, 0.32, 0.46, 0, -0.14, 0.5, 0.05, 0.11), 0.18, m);
      melt(limb(ax, v, n, 0.2, -0.17, 0.44, 0.6, -0.12, 0.37, 0.08, 0.08), 0.2, m);
      // Grain, running round the eyes and fading out between them.
      if (m === 0 && dist() < 0.05) {
        const t = x * 3.7 + 1.3 * noise(x * 2, v * 1.5, 1, 5) + 9, c = abs(t - floor(t) - 0.5);
        swell(-0.016 * smooth(0.32, 0.5, c) * smooth(0.02, 0.16, disc(ax - 0.39, v - 0.14, 0.29, 0.29)) * smooth(0.02, 0.2, disc(x, v + 0.44, 0.3, 0.26)));
      }
      carve(egg(ax - 0.39, v - 0.14, n - 0.6, 0.31, 0.31, 0.29), 0.08, 0);
      add(egg(ax - 0.38, v - 0.13, n - 0.32, 0.13, 0.16, 0.08), 2);
      paint(max(disc(x, v + 0.5, 0.56, 0.18), 0.2 - n), 4);
      if (dist() < 0.12) sink(max(abs(v + 0.5) - 0.052, ax - 0.19), 0.09, 3, 0.02);
      if (v < -0.8) paint(line(ax, v, 0, -0.93, 0.3, -0.89, 0.035), 5);
    }
  }
  return dist();
}, { step: 0.6 });

// --- DRiiiP Keys: Lil'Dentist ----------------------------------------------------------------------------------------------------------------------------
// All grin, high up on a smooth leathery block. The eyes bulge from under one folded brow and the teeth are perfect.

model('7dbb996a', 'DRiiiP Keys', 'Lil\'Dentist', 'body eye pupil tooth top gum', { top: 'body', tooth: 'eye', gum: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.12, 0.26, 0.22), 0);
  paint(1.0 - z, 4);
  if (n > 0) {
    melt(egg(x, v + 0.1, n - 0.12, 0.88, 0.56, 0.34), 0.1, 0);
    // One folded brow, thin and frowning.
    melt(tube(ax, v, n, [0, 0.5, 0.42, 0.08, 0.32, 0.68, 0.42, 0.09, 0.74, 0.68, 0.24, 0.07]), 0.06, 0);
    paint(0.66 - v + 0.02 * sin(x * 9), 4);
    // Eyes that bulge from under it.
    add(ball(ax - 0.35, v - 0.4, n - 0.42, 0.215), 1);
    paint(max(disc(ax - 0.32, v - 0.38, 0.085, 0.1), 0.44 - n), 2);
    melt(tube(ax, v, n, [0.06, 0.4, 0.52, 0.05, 0.3, 0.61, 0.54, 0.055, 0.6, 0.62, 0.38, 0.05]), 0.03, 0);
    // The grin: a wide slice, thick lips and two rows of square teeth.
    const e = max(disc(x, v - 0.2, 0.76, 0.74), v - 0.12 - 0.26 * x * x);
    carve(max(e, 0.24 - n), 0.05, 5);
    if (e < 0.12) {
      const f = 0.44 - 0.3 * x * x, u = every(x, 6, 0.2), w = abs(v + 0.16 - 0.16 * x * x);
      add(smax(box(u, w - 0.13, n - f + 0.02, 0.093, 0.122, 0.1, 0.03), e + 0.04, 0.02), 3);
    }
    add(hypot(e - 0.02, n - 0.46 + 0.26 * x * x) - 0.08, 0);
  }
  // Skin like fine leather.
  if (material() === 0 || material() === 4) if (dist() < 0.05) swell(0.006 * sin(x * 30 + y * 7) * sin((z - y * 0.6) * 30 + x * 6));
  return dist();
}, { step: 0.55, defaults: { eye: '#e8e4d8', tooth: '#e8e0c4', pupil: '#17151a', gum: '#1c1a1e' } });

// --- Grimey as Fuck: Trash Panda v1 ----------------------------------------------------------------------------------------------------------------------------
// A red panda with twice the usual number of eyes. The head is the whole key, with a broad white muzzle and a big wet nose in the middle.

model('1d85332e', 'Grimey as Fuck', 'Trash Panda v1', 'body mask blaze muzzle nose eye ear inner tongue mouth goo', { mask: 'body', blaze: 'body', muzzle: 'blaze', ear: 'muzzle', inner: 'ear', goo: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.34, 1.12, 0.22, 0.3), 0);
  if (n > -0.6) {
    // Curled ears on the corners.
    const u = ax - 0.76 - 0.3 * (v - 0.7), w = v - 0.72;
    add(smax(egg(u, w, n - 0.1, 0.24, 0.32, 0.2), abs(n - 0.1) - 0.13, 0.05), 6);
    carve(egg(u + 0.02, w - 0.02, n - 0.28, 0.14, 0.2, 0.15), 0.03, 7);
    if (n > 0) {
      melt(egg(x, v - 0.06, n - 0.04, 0.88, 0.86, 0.44), 0.12, 0);
      // The mouth hangs open under the muzzle.
      carve(egg(x, v + 0.68, n - 0.44, 0.42, 0.2, 0.26), 0.05, 9);
      melt(tube(ax, v, n, [0, -0.92, 0.28, 0.09, 0.34, -0.84, 0.28, 0.09, 0.56, -0.62, 0.24, 0.09]), 0.05, 2);
      paint(max(0.56 - ax, disc(ax - 0.76, v + 0.42, 0.26, 0.4)), 2);
      paint(max(disc((ax - 0.44) * 0.96 + (v - 0.2) * 0.2, (v - 0.2) * 0.96 - (ax - 0.44) * 0.2, 0.28, 0.46), 0.1 - n), 1);
      paint(max(ax - 0.1 - 0.16 * max(0, v - 0.3), 0.1 - v, 0.1 - n), 2);
      // The muzzle: a ridge from the brow that spreads into two heavy cheeks.
      melt(tube(x, v, n, [0, 0.24, 0.44, 0.09, 0, 0.02, 0.5, 0.17, 0, -0.28, 0.48, 0.28]), 0.06, 3);
      melt(egg(ax - 0.32, v + 0.42, n - 0.4, 0.34, 0.19, 0.22), 0.06, 3);
      add(egg(x, v + 0.1, n - 0.72, 0.25, 0.17, 0.13), 4);
      carve(egg(ax - 0.1, v + 0.13, n - 0.84, 0.045, 0.04, 0.05), 0.02, 4);
      // Four eyes in puffy lids.
      for (const [a, b, c] of [[0.36, 0.44, 0.4], [0.47, 0.1, 0.38]]) {
        melt(hypot(disc(ax - a, v - b, 0.15, 0.14), n - c - 0.01) - 0.045, 0.03, 1);
        add(egg(ax - a, v - b, n - c, 0.13, 0.12, 0.09), 5);
      }
      add(tube(x, v, n, [0.0, -0.62, 0.34, 0.14, 0.02, -0.74, 0.44, 0.15, 0.04, -0.92, 0.42, 0.12]), 8);
      add(limb(ax, v, n, 0.24, -0.56, 0.46, 0.25, -0.7, 0.45, 0.055, 0.015), 6);
      // Something has been spilled from both corners.
      add(tube(ax, v, n, [0.46, -0.62, 0.36, 0.06, 0.62, -0.64, 0.34, 0.1, 0.74, -0.58, 0.26, 0.06]), 10);
      add(limb(ax, v, n, 0.6, -0.68, 0.34, 0.58, -0.84, 0.32, 0.06, 0.04), 10);
    }
  }
  const m = material();
  if (dist() < 0.05 && m < 3) swell(0.008 * sin(atan2(v - 0.1, x) * 30 + 8 * noise(x * 4, v * 4, n * 4, 4)) * smooth(0.6, 0.9, hypot(x, v)));
  return dist();
}, { step: 0.6, defaults: { nose: '#17151a', eye: '#1d1c20', ear: '#efe4cc', tongue: '#d84c74', mouth: '#1c1216' } });

// --- Hunger Work Studio: Fugthulhu -------------------------------------------------------------------------------------------------------------------------------------
// The same cap as the one from Nightcaps in models.js.

model('7dcd2f97', 'Hunger Work Studio', 'Fugthulhu (ETF x HWS)', 'body eye spike arm fin thorn barb logo peep trim', { spike: 'body', arm: 'body', fin: 'body', thorn: 'spike', barb: 'spike', logo: 'arm', peep: 'arm', trim: 'body' },
  fugthulhu({ face: 0, eye: 1, spike: 2, base: 3, fan: 4, thorn: 5, barb: 6, badge: 7, peep: 8, trim: 9, lobe: 0, left: 0, right: 9 }), { step: 0.5, defaults: { eye: '#a8a8ac' } });
