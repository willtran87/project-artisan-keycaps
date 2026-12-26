// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models38.js to models47.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
} from '../../render/sdf.js';
import { every, square, hood, strands, tri, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models42.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- SodieCaps: Karasu -----------------------------------------------------------------------------
// A startled face in a hood, wrapped up like a masked fighter: two woven straps run across it, one over the nose and one under the mouth.

const karasuArch = (x, v) => smax(v > 0.12 ? hypot(x, (v - 0.12) * 1.08) - 0.98 : abs(x) - 0.98, -v - 1.02, 0.12);

const karasuWeave = (a, b) => abs(abs(((a + b * 0.8) * 5.5) % 1) - 0.5) + abs(abs(((a - b * 0.8) * 5.5 + 40) % 1) - 0.5) - 0.5;

model('d770a5af', 'SodieCaps', 'Karasu', 'body face strap eye pupil brow', { face: 'body', strap: 'body', eye: 'face', brow: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const o = karasuArch(x, v);
  add(smax(wedge(x, y, z, 0.94, 0.12, 1.14, 0.06, 0.12), v > 0 ? o : -9, 0.08), 0);
  if (dist() > 0.8) return dist() - 0.55;
  if (dist() < 0.06) swell(0.03 * (noise(x * 8, y * 8, z * 8, 3) - 0.4));
  if (n > -0.3) {
    // The rolled edge of the hood, and a second one under the chin.
    melt(hypot(o + 0.07, n - 0.04) - 0.08, 0.04, 0);
    if (dist() < 0.05) swell(0.018 * karasuWeave(v > 0.3 ? atan2(x, v) : ax > 0.8 ? v : x, o));
    const f = egg(x, v - 0.01, n - 0.02, 0.92, 0.89, 0.6);
    add(f, 1);
    if (n > 0 && f < 0.2) {
      // Headband, thick over the brow and gone at the temples.
      raise(max(0.8 + 0.06 * v - hypot(x * 0.96, v + 0.02), 0.2 - v), 0.05, 2);
      melt(tube(x, v, n, [0.0, 0.42, 0.58, 0.05, 0.02, 0.22, 0.66, 0.105]), 0.08, 1);
      // Wide open eyes, brows up.
      const q = v - 0.47, p = ax - 0.38, e = max(hypot(p, q + 0.17) - 0.305, hypot(p, q - 0.17) - 0.305);
      raise(e, 0.05, 3, 0.03);
      paint(hypot(p + (x < 0 ? -0.02 : 0.03), q) - 0.062, 4);
      raise(line(ax, v, 0.2, 0.69, 0.54, 0.64, 0.035), 0.045, 5, 0.03);
      // The straps, a little lower at the sides.
      const s1 = abs(v - 0.12 + 0.2 * x * x) - 0.125, s2 = abs(v + 0.38 + 0.18 * x * x) - 0.115;
      raise(smax(min(s1, s2), ax - 0.86, 0.06), 0.075, 2, 0.04);
      if (material() === 2 && dist() < 0.04) swell(0.016 * karasuWeave(x, s1 < s2 ? s1 : s2));
      if (material() === 1) sink(line(x, v, 0.2, -0.21, 0.48, -0.24, 0.02), 0.05, 1, 0.02);
    }
  }
  return max(dist(), 0.012 - z);
}, { step: 0.6, defaults: { pupil: { c: '#1c1a1c', matte: true } } });

// --- SodieCaps: LIT: Crescent: MFC Collaboration ---------------------------------------------------
// A tall key with the man in the moon curled round its top and a star between his horns. Something with
// eyes on stalks has squeezed itself in under the skirt and looks out at the front.

const litStar = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i) => { const a = PI / 2 + 0.25 + (i * PI) / 5, r = i % 2 ? 0.1 : 0.21; return [r * cos(a), r * sin(a)]; });

model('99d34a6c', 'SodieCaps', 'LIT: Crescent - MFC Collaboration', 'body moon star slime eye lid', { moon: 'body', star: 'moon', slime: 'moon', eye: 'star', lid: 'moon' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.66, 0.05, 0.03, 1.24), 0);
  if (z > 1) {
    const w = y - 0.05, d = smax(hypot(x - 0.03, w + 0.01) - 0.55, 0.38 - hypot(x + 0.09, w - 0.05), 0.03);
    // The face looks in at the middle: brow, nose, two lips.
    const f = min(d, disc(x - 0.33, w - 0.15, 0.08, 0.1), poly(x, w, [0.36, 0.13, 0.17, 0.0, 0.34, -0.05]), disc(x - 0.29, w + 0.1, 0.075, 0.035), disc(x - 0.25, w + 0.18, 0.08, 0.05));
    add(smax(f, abs(z - 1.24) - 0.05 - 0.09 * smooth(0.02, -0.13, f), 0.04), 1);
    if (f < 0.02) { sink(line(x, w, 0.37, 0.09, 0.48, 0.11, 0.028), 0.05, 5, 0.02); sink(line(x, w, 0.25, -0.13, 0.36, -0.15, 0.018), 0.05, 1, 0.02); }
    add(smax(poly(x + 0.44, w - 0.24, litStar) - 0.02, abs(z - 1.26) - 0.12, 0.06), 2);
  }
  if (z < 0.75) {
    // Folds of it bulge out all round the hem.
    const side = ax > abs(y), u = side ? y : x, e = (side ? ax : abs(y)) - 1.0, i = round(u / 0.31);
    const lump = 0.03 * sin(i * 5.1 + (side ? 2 : 0));
    melt(egg(u - i * 0.31, e + 0.05, z - 0.07 - lump, 0.21, 0.125, 0.12 + lump), 0.05, 3);
    if (y < -0.4) {
      const f = -y;
      melt(egg(x, f - 0.93, z - 0.24, 0.5, 0.19, 0.3), 0.04, 3);
      add(tube(ax, f, z, [0, 1.1, 0.27, 0.075, 0.2, 1.1, 0.22, 0.07, 0.44, 1.02, 0.12, 0.055]), 3);
      add(tube(ax, f, z, [0, 1.12, 0.1, 0.075, 0.2, 1.11, 0.08, 0.07, 0.44, 1.03, 0.06, 0.055]), 3);
      melt(limb(ax, f, z, 0.2, 0.82, 0.42, 0.27, 1.0, 0.47, 0.17, 0.165), 0.03, 3);
      add(ball(ax - 0.28, f - 1.04, z - 0.49, 0.155), 4);
    }
  }
  return max(dist(), 0.012 - z);
}, { name: 'LIT: Crescent: MFC Collaboration', step: 0.7 });

// --- SodieCaps: Scythejams: Phage Caps Collaboration -------------------------------------------------
// A bear hood with nobody in it: its mouth is a big glass dome with a scythe set inside.

const scytheBlade = [0.14, 0.57, -0.06, 0.58, -0.34, 0.51, -0.58, 0.31, -0.71, 0.03, -0.73, -0.16, -0.6, 0.03, -0.44, 0.2, -0.26, 0.32, -0.06, 0.37, 0.14, 0.4];

model('f2472d68', 'SodieCaps', 'Scythejams - Phage Caps Collaboration', 'body ear eye snout nose glass blade grip knot rim', { ear: 'body', eye: 'ear', snout: 'body', nose: 'ear', blade: 'nose', grip: 'blade', knot: 'body', rim: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.14, 0.3, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (dist() < 0.06) swell(0.05 * (noise(x * 9, v * 4.5, n * 6, 3) - 0.4));
  if (n > -0.35 && v > 0.4) {
    // Ears like little dishes.
    const e = hypot(ax - 0.72, v - 0.9), k = n - 0.2 + 0.35 * (ax - 0.72);
    add(smax(e - 0.27, abs(k) - 0.11, 0.09), 0);
    if (k > 0) { carve(max(e - 0.2, 0.06 - k), 0.03, 0); add(smax(e - 0.19, abs(k - 0.05) - 0.05, 0.05), 1); }
  }
  if (n > 0) {
    if (v > 0.4) {
      add(egg(ax - 0.36, v - 0.8, n - 0.35, 0.1, 0.075, 0.075), 2);
      add(egg(x, v - 0.82, n - 0.34, 0.2, 0.16, 0.16), 3);
      raise(min(line(ax, v, 0, 0.84, 0.075, 0.91, 0.032), line(x, v, 0, 0.84, 0, 0.75, 0.032)), 0.03, 4, 0.02);
    }
    const w = v + 0.07, o = disc(x, w, 0.8, 0.66);
    if (abs(o) < 0.2) { melt(hypot(o - 0.02, n - 0.3) - 0.065, 0.05, 9); if (material() === 9 && dist() < 0.03) swell(0.014 * sin(atan2(x, w) * 46)); }
    add(egg(x, w, n - 0.22, 0.79, 0.65, 0.5), 5);
    if (material() === 5) {
      paint(tube(x, w, 0, [0.0, 0.5, 0, 0.09, 0.0, 0.16, 0, 0.085, 0.14, -0.14, 0, 0.09, 0.46, -0.42, 0, 0.095]), 7);
      paint(poly(x, w, scytheBlade), 6);
    }
    // The cord that shuts the hood.
    if (v < -0.5) {
      melt(tube(x, v, n, [-0.26, -0.86, 0.3, 0.055, 0.02, -0.8, 0.36, 0.06, 0.3, -0.84, 0.3, 0.055]), 0.03, 8);
      melt(tube(ax, v, n, [0.12, -0.84, 0.34, 0.05, 0.17, -0.99, 0.29, 0.06]), 0.03, 8);
    }
  }
  return max(dist(), 0.012 - z);
}, { name: 'Scythejams: Phage Caps Collaboration', step: 0.6 });

// --- SodieCaps: Bottle nCap ---------------------------------------------------------------------------
// A plain key with a clear top, and under it a crown cap off a soda bottle with its label painted by hand.

model('20ea3cdd', 'SodieCaps', 'Bottle nCap', 'body top crown label', { top: 'body', label: 'crown' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.05, 0.0, 1.0), 0);
  paint(0.36 - z, 1);
  if (z > 0.85) {
    const w = y - 0.04, r = hypot(x, w), a = atan2(w, x);
    // The pleated skirt flares out into teeth.
    const wave = cos(a * 21);
    raise(r - 0.6 - 0.085 * smooth(-0.45, 0.25, wave), 0.035 - 0.02 * smooth(0.55, 0.7, r), 2, 0.02);
    if (r > 0.52 && r < 0.72 && dist() < 0.05 && material() === 2) swell(0.02 * wave);
    raise(r - 0.52, 0.04, 3, 0.03);
  }
  return dist();
}, { step: 0.7 });

// --- Bhomass Caps: spiralcap ----------------------------------------------------------------------------
// A plain key given a twist: the sharp square top is turned against the base and the edges sweep round to it.

model('ddf20dfa', 'Bhomass Caps', 'spiralcap', 'body top', { top: 'body' }, (x, y, z) => {
  const t = clamp(z / 1.06), a = 0.38 * t * (0.55 + 0.45 * t), c = cos(a), s = sin(a);
  const p = x * c + y * s, q = y * c - x * s, w = 1 - 0.38 * t - 0.26 * t * (1 - t), r = 0.045;
  const i = abs(p) - w + r, j = abs(q) - w + r, side = (hypot(max(i, 0), max(j, 0)) + min(max(i, j), 0) - r) * 0.84;
  begin();
  add(smax(smax(side, z - 1.06, 0.045), -z, 0.04), 0);
  paint(1.03 - z, 1);
  return dist();
}, { step: 0.75 });

// --- Bhomass Caps: Mouthew ---------------------------------------------------------------------------------
// A jaw that is all teeth, and sitting inside it a hump like a tongue folded over, with two round eyes under its lip.

const mouthewRow = [-0.83, -0.5, -0.17, 0.17, 0.5, 0.83];

model('55d41272', 'Bhomass Caps', 'Mouthew', 'body tooth eye', { tooth: 'body', eye: 'tooth' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const rim = 0.42 + 0.2 * smooth(-0.3, 0.8, y);
  const e = max(ax, abs(y));
  // The jaw: gums stand up in scallops round a floor.
  const u = ax > abs(y) ? y : x;
  add(cap(x, y, z, 0.95, 0.06, 0, rim + 0.02 * cos(u * 19)) + 0.018 * cos(u * 19) * smooth(0.1, 0.4, z), 0);
  if (z > 0.2) {
    carve(max(e - 0.68, 0.36 - z), 0.08, 0);
    // The hump: a big roll behind, a lower one in front that hangs over the eyes.
    const sag = 0.07 * cos(x * 4.2);
    melt(box(x, y - 0.2, z - 0.5, 0.64, 0.48, 0.4, 0.14), 0.05, 0);
    melt(box(x, y - 0.32, z - 0.88, 0.68, 0.36, 0.24, 0.2), 0.04, 0);
    melt(box(x, y + 0.24, z - 0.92 + sag, 0.71, 0.17, 0.11, 0.105), 0.04, 0);
    carve(limb(x, y, z, 0, 0.05, 1.12, 0, 0.75, 1.14, 0.07, 0.07), 0.05, 0);
    if (y < -0.1 && z < 0.85) {
      // Folds hang down from the lip between the eyes.
      const f = abs(every(x, 5, 0.17));
      melt(limb(f, y, z, 0, -0.28, 0.82, 0, -0.42, 0.4, 0.05, 0.06), 0.04, 0);
      add(ball(ax - 0.4, y + 0.46, z - 0.71, 0.175), 2);
    }
    // Teeth, not one of them straight.
    for (let i = 0; i < 6; i++) {
      const a = mouthewRow[i], k = 0.03 * sin(i * 7.3);
      add(box(x - a, y + 0.84 - 0.5 * k, z - 0.5 - k, 0.115 + k * 0.4, 0.09, 0.115, 0.045), 1);
      add(box(x - a * 0.94 - k, y - 0.84, z - 0.76 + k, 0.13, 0.09, 0.14, 0.045), 1);
    }
    add(box(ax - 0.86, y + 0.52, z - 0.52, 0.085, 0.105, 0.12, 0.045), 1);
    add(min(box(ax - 0.86, y - 0.3, z - 0.64, 0.09, 0.13, 0.14, 0.045), box(ax - 0.86, y - 0.6, z - 0.72, 0.09, 0.115, 0.14, 0.045)), 1);
  }
  return max(dist(), 0.012 - z);
}, { step: 0.65 });

// --- Bhomass Caps: Kyler the Whale -------------------------------------------------------------------------
// A whale's head with nothing after it: a soft block split by a grin from side to side, small eyes far out on the corners.

const kylerTeeth = [0.14, 0.1, 0.42, 0.1, 0.69, 0.085, 0.89, 0.06];

model('3a01920', 'Bhomass Caps', 'Kyler the Whale', 'body tooth eye mouth back socket', { tooth: 'body', mouth: 'body', back: 'body', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.3, 1.2, 0.26, 0.34), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (y > 0.6 && ax > 0.5) paint(-1, 4);
  // Upper jaw with a rolled lip, lower jaw with a thinner one, and the split between them.
  const m = v - 0.08 + 0.07 * x * x, d = dist();
  if (n > -0.5 && abs(m) < 0.6) {
    const side = -n - 0.2;
    melt(max(hypot(m - 0.37, d + 0.03) - 0.1, side), 0.1, 0);
    melt(max(hypot(m + 0.35, d + 0.03) - 0.075, side), 0.07, 0);
    carve(max(abs(m) - 0.27, -d - 0.24, side + 0.08), 0.04, 3);
    if (abs(m) < 0.3) for (let i = 0; i < 8; i += 2) {
      const p = ax - kylerTeeth[i], w = kylerTeeth[i + 1], k = 0.018 * sin(i * 3 + (x < 0 ? 2 : 0)), t = abs(d + 0.05) - 0.07;
      add(smax(rect(p, m - 0.165 + k, w - 0.012 * (1 + 4 * (0.2 - m)), 0.105, 0.04), t, 0.04), 1);
      add(smax(rect(p - 0.02, m + 0.175 + k, w - 0.012 * (1 + 4 * (0.2 + m)), 0.09, 0.04), t, 0.04), 1);
    }
  }
  const ex = ax - 0.86, ey = v - 0.52, ez = n - 0.13;
  if (ex > -0.3) { melt(egg(ex, ey, ez, 0.1, 0.14, 0.17), 0.08, 5); add(egg(ex - 0.035, ey, ez - 0.075, 0.08, 0.085, 0.11), 2); }
  return max(dist(), 0.012 - z);
}, { step: 0.55 });

// --- Bhomass Caps: Mumi -----------------------------------------------------------------------------------------
// A mummy's head rising out of a slab of rubble, bandaged so that only the nose, a bit of each cheek and the chin show.

const mumiBand = (p) => (x, w) => { let d = 9; for (let i = 3; i < p.length; i += 3) { const ax = p[i - 3], ay = p[i - 2], bx = p[i], by = p[i + 1], ex = bx - ax, ey = by - ay, t = clamp(((x - ax) * ex + (w - ay) * ey) / (ex * ex + ey * ey)); d = min(d, hypot(x - ax - ex * t, w - ay - ey * t) - lerp(p[i - 1], p[i + 2], t)); } return d; };

const mumiWraps = [
  [-0.78, 0.36, 0.05, -0.45, 0.68, 0.075, 0.05, 0.84, 0.06, 0.45, 0.7, 0.03],
  [-0.56, 0.12, 0.05, -0.1, 0.42, 0.1, 0.4, 0.55, 0.1, 0.72, 0.46, 0.06],
  [-0.77, 0.32, 0.09, -0.25, 0.4, 0.125, 0.3, 0.24, 0.125, 0.85, -0.16, 0.07],
  [-0.84, -0.18, 0.07, -0.45, 0.03, 0.12, -0.05, 0.29, 0.095, 0.08, 0.38, 0.04],
  [-0.62, -0.62, 0.06, -0.1, -0.54, 0.1, 0.62, -0.38, 0.06],
  [-0.7, -0.24, 0.06, -0.2, -0.39, 0.12, 0.3, -0.53, 0.11, 0.6, -0.62, 0.05],
].map(mumiBand);

model('f3d235ec', 'Bhomass Caps', 'Mumi', 'body wrap face', { wrap: 'body', face: 'body' }, (x, y, z) => {
  const w = y - 0.02;
  begin();
  add(cap(x, y, z, 0.93, 0.02, 0, 0.57), 0);
  if (dist() < 0.14) swell(0.11 * (noise(x * 4.6, y * 4.6, z * 4.6, 5) - 0.45) + 0.05 * (noise(x * 11, y * 11, z * 11, 2) - 0.5));
  const f = egg(x, w, z - 0.48, 0.83, 0.94, 0.7);
  add(f, 2);
  if (z > 0.55 && f < 0.3) {
    // Nose, the hollows of the eyes, lips and chin.
    carve(egg(abs(x) - 0.3, w - 0.1, z - 1.24, 0.2, 0.12, 0.16), 0.1, 2);
    melt(tube(x, w, z, [0, 0.22, 1.16, 0.05, 0, -0.06, 1.24, 0.1]), 0.07, 2);
    melt(egg(abs(x) - 0.085, w + 0.09, z - 1.17, 0.07, 0.06, 0.06), 0.03, 2);
    melt(egg(x, w + 0.72, z - 0.82, 0.24, 0.1, 0.18), 0.08, 2);
    for (let i = 0; i < 6; i++) { const d = mumiWraps[i](x, w); if (d < 0.2) raise(d, 0.05, 1, 0.035); }
  }
  return max(dist(), 0.012 - z);
}, { step: 0.6 });

// --- Bogan Caps: Roadkill --------------------------------------------------------------------------------------------
// One koala, two halves: on the left what is left of it, a skull with an empty socket and an open nose; on the right the
// live one, sleepy under a heavy lid, with a black nose and a jowl. A seam runs down between them.

const roadkillEar = [0.66, 0.84, 1.0, 1.01, 1.0, 0.6, 0.9, 0.44];

model('94afc5bd', 'Bogan Caps', 'Roadkill', 'body skull hole eye nose tooth fur throat', { skull: 'body', hole: 'skull', tooth: 'skull', fur: 'body', throat: 'skull' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, p = x + 0.07;
  begin();
  add(wedge(x, y, z, 0.94, 0.08, 1.14, 0.1, 0.1), p < 0 ? 1 : 0);
  if (dist() > 0.8) return dist() - 0.55;
  if (n > -0.35) {
    if (p < 0.12) {
      // The dead half. Brow and cheekbone run round the socket, the ridge of the nose beside the seam.
      const e = hypot((x + 0.62) * 1.12, v - 0.6);
      melt(egg(x + 0.5, v - 0.5, n - 0.04, 0.46, 0.5, 0.26), 0.08, 1);
      melt(hypot(e - 0.31, n - 0.27) - 0.075, 0.07, 1);
      melt(tube(x, v, n, [-0.2, 0.86, 0.1, 0.15, -0.2, 0.45, 0.22, 0.15, -0.16, 0.1, 0.3, 0.12]), 0.14, 1);
      melt(tube(x, v, n, [-0.9, 0.3, 0.12, 0.08, -0.55, 0.12, 0.24, 0.07, -0.42, -0.1, 0.3, 0.06]), 0.06, 1);
      carve(egg(x + 0.62, v - 0.6, n - 0.34, 0.25, 0.28, 0.24), 0.05, 2);
      // Nose hole, a tall oval in a raised rim.
      const o = disc(x + 0.31, v + 0.19, 0.15, 0.27);
      melt(egg(x + 0.28, v + 0.22, n - 0.18, 0.26, 0.4, 0.24), 0.05, 1);
      melt(hypot(o - 0.025, n - 0.39) - 0.045, 0.05, 1);
      carve(max(o, 0.2 - n), 0.03, 2);
      // Folds of what used to be the cheek.
      melt(tube(x, v, n, [-0.94, -0.1, 0.06, 0.1, -0.72, -0.16, 0.14, 0.1, -0.52, -0.2, 0.16, 0.05]), 0.03, 1);
      melt(tube(x, v, n, [-0.94, -0.42, 0.06, 0.12, -0.72, -0.46, 0.16, 0.13, -0.5, -0.46, 0.18, 0.06]), 0.03, 1);
      if (v < -0.6 && x < -0.1) paint(max(v + 0.62 - 0.12 * x, n - 0.24), 7);
      add(min(egg(x + 0.38, v + 0.62, n - 0.24, 0.075, 0.12, 0.09), egg(x + 0.24, v + 0.68, n - 0.26, 0.08, 0.13, 0.1), egg(x + 0.09, v + 0.65, n - 0.26, 0.07, 0.11, 0.09)), 5);
    }
    if (p > -0.12) {
      // The live half: ear, brow like a flap, eye half shut, bags, cheek and jowl.
      if (x > 0.3 && v > 0.2) melt(smax(poly(x, v, roadkillEar) - 0.02, abs(n - 0.16) - 0.12, 0.08), 0.03, 6);
      melt(egg(x - 0.36, v - 0.4, n - 0.02, 0.44, 0.5, 0.26), 0.08, 6);
      melt(egg(x - 0.6, v + 0.22, n - 0.06, 0.38, 0.4, 0.3), 0.05, 6);
      melt(egg(x - 0.17, v + 0.44, n - 0.18, 0.25, 0.2, 0.28), 0.03, 6);
      melt(tube(x, v, n, [0.34, 0.24, 0.24, 0.05, 0.56, 0.14, 0.3, 0.065, 0.82, 0.26, 0.2, 0.05]), 0.03, 6);
      carve(egg(x - 0.6, v - 0.38, n - 0.38, 0.24, 0.16, 0.16), 0.03, 6);
      add(ball(x - 0.6, v - 0.37, n - 0.24, 0.185), 3);
      // One thick lid hangs across the eye, and the brow rolls over that.
      melt(egg(x - 0.6, v - 0.53 - 0.1 * (x - 0.6), n - 0.28, 0.29, 0.125, 0.2), 0.02, 6);
      melt(tube(x, v, n, [0.06, 0.46, 0.26, 0.09, 0.32, 0.72, 0.28, 0.13, 0.66, 0.74, 0.24, 0.1, 0.86, 0.6, 0.18, 0.06]), 0.05, 6);
      add(smax(egg(x - 0.05, v + 0.05, n - 0.25, 0.24, 0.32, 0.29), max(-p, n - 0.5), 0.05), 4);
      if (material() === 4) carve(ball(x - 0.13, v + 0.17, n - 0.5, 0.075), 0.02, 4);
    }
    // The seam itself.
    if (dist() < 0.06 && n > 0) { const g = abs(p + 0.01 * sin(v * 9)) - 0.018; if (g < 0.03 && material() !== 4 && material() !== 5) carve(max(g, -dist() - 0.05), 0.03); }
  }
  return max(dist(), 0.012 - z);
}, { step: 0.6, defaults: { eye: '#d8c8c0', nose: '#2a2a30' } });

// --- Bogan Caps: Koala-Gare Xray -----------------------------------------------------------------------------------------
// Koala-Gare cast in clear resin with its bones left in: a skull behind the bubble eyes and cheeks, and ribs where the chest
// should be, with fur packed in around them.

const koalaxrayEar = [0.55, 0.92, 0.06, 0.1, 0.82, 0.93, 0.04, 0.14, 0.93, 0.7, 0.04, 0.13, 0.94, 0.36, 0.05, 0.1, 0.9, 0.08, 0.06, 0.07];

model('69017060', 'Bogan Caps', 'Koala-Gare Xray', 'body face eye wink nose cheek tooth fur rib gap', { face: 'body', wink: 'eye', nose: 'face', cheek: 'face', tooth: 'face', fur: 'body', rib: 'face', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.12, 0.14, 0.12), 7);
  if (dist() > 0.8) return dist() - 0.6;
  const chest = ax - 0.42 + 0.9 * (v + 0.42);
  if (dist() < 0.08) {
    if (n < 0 || v > -0.35 || chest > 0) { const a = n > 0.02 || abs(y) > ax ? x : y, w = n > 0.02 ? v : z, t = n > 0.02 ? sign(x) * 0.8 * w : 0; swell(0.045 * (scales((a + t) * 1.0 + 0.09 * noise(a * 6, w * 6, 1, 4), w + 0.12 * noise(a * 7, w * 5, 2, 6), 0.14, 0.27) - 0.4) + 0.06 * (noise(a * 9, w * 4, 3, 2) - 0.5)); }
    else { paint(-1, 9); const r = v + 0.56 + 0.05 * ax * ax + 0.015 * sin(x * 7); swell(0.03 * cos(r * 34) * smooth(0.02, 0.2, z)); if (cos(r * 34) > -0.25) paint(-1, 8); }
  }
  if (n > -0.25) {
    melt(tube(ax, v, n, koalaxrayEar), 0.06, 0);
    add(egg(x, v - 0.24, n - 0.02, 0.62, 0.62, 0.22), 1);
  }
  if (n > 0) {
    // Eyes like marbles under half closed lids.
    const l = x < 0 ? 1 : 0, p = ax - 0.45, q = v - 0.5;
    melt(hypot(hypot(p, q) - 0.29, n - 0.22) - 0.06, 0.05, 0);
    add(egg(p, q, n - 0.26, 0.27, 0.27, 0.25), l ? 2 : 3);
    const d = hypot(p, q);
    if (d < 0.27) sink(abs(q + 0.02 - 0.5 * p * p) - 0.01, 0.02, 0, 0.02);
    // Cheeks, the two halves of the muzzle, teeth.
    add(egg(ax - 0.62, v + 0.02, n - 0.2, 0.27, 0.26, 0.24), 5);
    add(egg(ax - 0.22, v + 0.26, n - 0.3, 0.28, 0.19, 0.25), 1);
    add(limb(x, v, n, 0, 0.3, 0.29, 0, 0.02, 0.34, 0.215, 0.24), 4);
    if (material() === 4) sink(abs(v - 0.02 - 0.6 * x * x) - 0.012, 0.03, 4, 0.02);
    melt(egg(x, v + 0.5, n - 0.2, 0.17, 0.1, 0.16), 0.05, 1);
    add(box(ax - 0.07, v + 0.56, n - 0.32, 0.066, 0.11, 0.07, 0.035), 6);
  }
  return max(dist(), 0.012 - z);
}, { step: 0.6 });

// --- Bogan Caps: Chad Dingo ----------------------------------------------------------------------------
// A dingo howling at the sky: small eyes under heavy brows, a big nose on a fat muzzle, the mouth wide open below it.

const CHAD_C = cos(0.52), CHAD_S = sin(0.52);
// The rim of the open mouth: up the cheeks, round under the chin.
const chadRim = [0.5, 0.06, 0.42, 0.1, 0.8, 0.04, 0.3, 0.1, 0.84, -0.26, 0.24, 0.1, 0.74, -0.58, 0.28, 0.12, 0.42, -0.76, 0.34, 0.13, 0, -0.82, 0.38, 0.14];

model('c894536a', 'Bogan Caps', 'Chad Dingo', 'body brow eye nose tooth mouth tongue', { brow: 'body', mouth: 'body', tongue: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = 0.97 * (y * CHAD_C + Z * CHAD_S) - 0.05, n = Z * CHAD_C - y * CHAD_S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.05, 0, 1.32), n - 0.22, 0.08), 0);
  if (dist() > 0.9) return dist() - 0.7;
  // Fur in tufts along the edges.
  if (dist() < 0.08 && (n < 0.12 || ax > 0.84 || v < -0.8)) {
    const a = abs(y) > ax ? x : y;
    swell(0.07 * (scales(a + 0.05 * noise(a * 7, z * 6, 1, 4), z * 0.9 + 0.1 * noise(a * 6, z * 5, 2, 6), 0.13, 0.24) - 0.4));
  }
  if (n > -0.2) {
    // Beard under the chin.
    for (const [a, b] of [[-0.42, -0.98], [-0.16, -1.04], [0.12, -1.05], [0.38, -1.0]]) melt(limb(x, v, n, a * 0.9, -0.8, 0.24, a, b, 0.16, 0.13, 0.05), 0.06, 0);
    // The mouth, then its rim.
    carve(max(rect(x, v + 0.36, 0.72, 0.46, 0.34), 0.06 - n), 0.06, 5);
    add(egg(ax - 0.13, v + 0.56, n - 0.06, 0.24, 0.2, 0.17), 6);
    melt(tube(ax, v, n, chadRim), 0.06, 0);
    melt(tube(ax, v, n, [0.9, 0.1, 0.12, 0.09, 0.95, -0.24, 0.08, 0.08, 0.88, -0.6, 0.1, 0.08]), 0.04, 0);
  }
  if (n > 0 && v > -0.6) {
    // Sockets, eyes, a fold under each and a brow that runs down to the nose.
    const p = (ax - 0.5) * 0.98 + (v - 0.55) * 0.17, q = (v - 0.55) * 0.98 - (ax - 0.5) * 0.17;
    carve(egg(p, q, n - 0.34, 0.27, 0.17, 0.17), 0.05, 1);
    add(egg(p, q, n - 0.22, 0.22, 0.135, 0.13), 2);
    melt(tube(ax, v, n, [0.1, 0.52, 0.42, 0.11, 0.24, 0.72, 0.4, 0.11, 0.52, 0.82, 0.32, 0.1, 0.86, 0.68, 0.2, 0.08]), 0.05, 1);
    melt(tube(ax, v, n, [0.24, 0.42, 0.36, 0.05, 0.5, 0.34, 0.32, 0.06, 0.84, 0.46, 0.2, 0.05]), 0.05, 1);
    melt(tube(ax, v, n, [0.3, 0.3, 0.36, 0.07, 0.6, 0.2, 0.34, 0.08, 0.86, 0.26, 0.2, 0.06]), 0.04, 0);
    // Muzzle in two halves with the nose on top.
    melt(limb(x, v, n, 0, 0.7, 0.3, 0, 0.35, 0.44, 0.15, 0.22), 0.08, 0);
    melt(egg(ax - 0.26, v - 0.07, n - 0.46, 0.32, 0.21, 0.26), 0.05, 0);
    melt(limb(ax, v, n, 0.4, 0.08, 0.46, 0.68, 0.08, 0.34, 0.17, 0.1), 0.06, 0);
    add(egg(x, v - 0.31, n - 0.64, 0.275, 0.175, 0.17), 3);
    if (material() === 3) carve(egg(ax - 0.12, v - 0.23, n - 0.77, 0.06, 0.05, 0.07), 0.03, 3);
    // Canines.
    add(limb(ax, v, n, 0.48, -0.06, 0.46, 0.46, -0.36, 0.5, 0.075, 0.035), 4);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f2f0ea', nose: '#26242a', tooth: '#f4f0e4' } });

// --- Bogan Caps: Ratbastard ----------------------------------------------------------------------------
// A rat made of melted skin: a bulb of a nose on a stalk, eyes loose in drooping rings, slack lips swung
// round both sides of the nose, and folds running down to every edge.

const RAT_C = cos(0.5), RAT_S = sin(0.5);
const ratbastardLip = [-0.8, 0.2, 0.34, 0.07, -0.9, -0.08, 0.32, 0.085, -0.66, -0.36, 0.38, 0.09, -0.3, -0.45, 0.46, 0.08, -0.06, -0.38, 0.5, 0.07, 0.2, -0.46, 0.46, 0.08, 0.52, -0.36, 0.38, 0.09, 0.72, -0.08, 0.32, 0.085, 0.62, 0.18, 0.34, 0.07];

const ratbastardFolds = [
  [0.42, 0.66, 0.2, 0.05, 0.76, 0.42, 0.2, 0.06, 0.88, 0.02, 0.18, 0.05], [0.32, 0.56, 0.26, 0.05, 0.66, 0.5, 0.24, 0.05, 0.78, 0.1, 0.22, 0.05],
  [0.92, 0.5, 0.1, 0.05, 0.96, -0.1, 0.1, 0.06, 0.82, -0.5, 0.18, 0.06], [-0.4, 0.58, 0.26, 0.05, -0.76, 0.52, 0.22, 0.06, -0.92, 0.2, 0.18, 0.05],
];

model('259d4f2e', 'Bogan Caps', 'Ratbastard', 'body mouth eye nose tooth', { eye: 'body', nose: 'body', tooth: 'body', mouth: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * RAT_C + Z * RAT_S, n = Z * RAT_C - y * RAT_S, u = x + 0.14, au = abs(u), ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.86, 0.05, 0, 1.2), n - 0.2, 0.1), 0);
  if (dist() > 0.9) return dist() - 0.7;
  // Folds hanging down the sides and across the front.
  if (dist() < 0.1) {
    const w = n > 0.1 ? v : z, a = abs(y) > ax || n > 0.1 ? x : y;
    if (w < (n > 0.1 ? -0.42 : 0.9)) swell(0.05 * sin(w * 19 + 2.4 * sin(a * 3.3 + 0.6) + 1.6 * sin(a * 7.1 + w * 3)));
  }
  if (n > -0.3) {
    // Corners pulled up to points.
    melt(limb(ax, v, n, 0.6, 0.7, 0.1, 0.86, 0.96, 0.16, 0.18, 0.07), 0.12, 0);
    carve(egg(ax - 0.76, v - 0.62, n - 0.3, 0.09, 0.2, 0.14), 0.06, 1);
    // A dish in the forehead with ridges draped under it.
    melt(hypot(disc(x, v - 0.76, 0.4, 0.17), n - 0.24) - 0.055, 0.05, 0);
    carve(egg(x, v - 0.76, n - 0.32, 0.36, 0.13, 0.2), 0.05, 1);
    for (const [b, r] of [[0.56, 0.05], [0.43, 0.055]]) melt(hypot(v - b - 0.55 * u * u + 0.1, n - 0.3 + 0.12 * u * u) - r + max(0, au - 0.5), 0.04, 0);
  }
  if (n > 0) {
    // Skin pulled in long folds from the forehead to the right edge.
    for (const f of ratbastardFolds) melt(tube(x, v, n, f), 0.04, 0);
    // The mouth to both sides of the nose, and its lips.
    carve(egg(au - 0.38, v + 0.12, n - 0.32, 0.45, 0.31, 0.36), 0.04, 1);
    melt(tube(u, v, n, ratbastardLip), 0.05, 0);
    // Eyes hanging out of loops of skin.
    const e = au - 0.46, f = v - (u < 0 ? 0.26 : 0.2);
    melt(hypot(disc(e, f, 0.19, 0.25), n - 0.34) - 0.06, 0.05, 0);
    carve(egg(e, f, n - 0.42, 0.14, 0.2, 0.18), 0.03, 1);
    melt(limb(e, f, n, 0, 0.06, 0.4, 0.02, -0.2, 0.36, 0.1, 0.045), 0.04, 0);
    add(ball(e, f - 0.09, n - 0.46, 0.15), 2);
    // Buck teeth under the nose.
    add(box(au - 0.068, v + 0.36, n - 0.52, 0.062, 0.16, 0.06, 0.035), 4);
    // The nose: a bulb on a neck that rises out of the mouth, its tip drooping back over the brow.
    melt(limb(u, v, n, 0, -0.1, 0.36, 0, 0.16, 0.6, 0.15, 0.17), 0.08, 0);
    melt(tube(au, v, n, [0.06, -0.14, 0.46, 0.06, 0.2, 0.0, 0.42, 0.06, 0.22, 0.16, 0.38, 0.05]), 0.04, 0);
    add(egg(u, v - 0.18, n - 0.76, 0.25, 0.23, 0.22), 3);
    melt(limb(u, v, n, 0.02, 0.38, 0.9, 0.06, 0.52, 0.94, 0.14, 0.13), 0.04, 3);
  }
  return dist();
}, { step: 0.55 });

// --- Bogan Caps: Decoffinated --------------------------------------------------------------------------
// A mummy fresh from the coffin: eyes in a slit across the top of the wrappings, the front one torn-open mouth
// with a tooth missing and something hanging through the gap.

const DECOF_C = cos(0.85), DECOF_S = sin(0.85);
// Upper teeth, drawn flat: x, bottom, half width, length.
const decofTeeth = [[-0.66, 0.2, 0.075, 0.3], [-0.5, 0.36, 0.085, 0.32], [-0.31, 0.5, 0.09, 0.3], [0.06, 0.42, 0.09, 0.38], [0.24, 0.42, 0.088, 0.36], [0.41, 0.36, 0.08, 0.32], [0.55, 0.27, 0.07, 0.3], [0.67, 0.14, 0.06, 0.28]];

model('c5987951', 'Bogan Caps', 'Decoffinated', 'body socket eye gum tooth drip mouth tongue low', { gum: 'mouth', low: 'tooth', drip: 'tongue', socket: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * DECOF_C + Z * DECOF_S, n = Z * DECOF_C - y * DECOF_S;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.04, 0, 1.08), n - 0.44, 0.05), 0);
  if (dist() > 0.9) return dist() - 0.7;
  // Wrappings: overlapping bands on the sides.
  if (dist() < 0.1 && n < 0.36) { const a = ax > abs(y) ? y * sign(x) : x, w = z * 4.6 + 1.1 * a + 0.5 * sin(a * 3 + 1), f = w - floor(w); swell(0.07 * (f - 0.5) * smooth(0, 0.18, 1 - f)); }
  // Brow, a folded bandage across the back, its ends sticking out.
  const by = y - 0.5 + 0.1 * x;
  melt(box(x + 0.04, by, z - 1.12, 0.66, 0.2, 0.17, 0.08), 0.06, 0);
  carve(hypot(by + 0.06 + 0.14 * x, z - 1.3) - 0.035, 0.03, 0);
  melt(limb(ax, y, z, 0.66, 0.42, 0.98, 0.94, 0.36, 1.0, 0.16, 0.06), 0.06, 0);
  // The slit with two eyes in it.
  carve(max(rect(x, y - 0.04, 0.6, 0.23, 0.16), 0.72 - z), 0.04, 1);
  add(ball(ax - 0.25, y - 0.03, z - 0.87, 0.21), 2);
  if (n > -0.1) {
    const q = (v + 0.9) * 0.93, r = (ax ** 2.6 + max(0, q * 0.9) ** 2.6) ** (1 / 2.6), t = atan2(x, q * 0.84);
    // The nose, sagging folds under the slit.
    melt(tube(x, v, n, [-0.2, 0.24, 0.42, 0.05, -0.02, 0.1, 0.5, 0.06, 0.14, 0.06, 0.54, 0.07, 0.3, 0.1, 0.5, 0.06, 0.46, 0.24, 0.42, 0.05]), 0.04, 0);
    // The torn mouth.
    const arch = (q > 0 ? r : ax) - 0.79 - 0.1 * abs(((t * 2.7 + 20) % 1) - 0.5) * 2 * (q > 0 ? 1 : 0);
    melt(max(hypot(r - 0.88, n - 0.42) - 0.1, -q), 0.06, 0);
    carve(max(arch, 0.02 - n), 0.015, 6);
    add(max(hypot((r - 0.74) * 0.8, n - 0.3) - 0.12, -q, -arch - 0.3), 3);
    for (const [a, b, w, l] of decofTeeth) add(smax(rect(x - a, q - b - 0.05, w, l * 0.44, w * 0.8), abs(n - 0.46 + 0.1 * a * a) - 0.09, 0.07), 4);
    // What hangs in the gap, the tongue, the lower teeth.
    add(tube(x, q, n, [-0.13, 0.58, 0.32, 0.11, -0.13, 0.38, 0.42, 0.11, -0.06, 0.24, 0.48, 0.075]), 5);
    add(tube(x, q, n, [-0.26, 0.32, 0.4, 0.07, 0.0, 0.33, 0.44, 0.08, 0.32, 0.27, 0.4, 0.06]), 5);
    add(egg(ax - 0.17, q - 0.07, n - 0.34, 0.24, 0.13, 0.17), 7);
    if (q < 0.3) add(egg(every(ax - 0.61, 2, 0.19), q - 0.07 - 0.1 * (ax - 0.5), n - 0.42, 0.095, 0.12, 0.09), 8);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#c02430', tooth: '#f2ead8', mouth: '#2a1820', tongue: '#d87078' } });

// --- CYSM: Booo (Cold Fingers) -------------------------------------------------------------------------
// The pillow ghost again, this time with stiff little hands in another color.

model('443605cc', 'CYSM', 'Booo (Cold Fingers)', 'body eye mouth hand', { eye: 'body', mouth: 'eye' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  // Edges drawn in between the pinched corners.
  const px = x * (1.09 - 0.09 * min(1, y * y)), py = y * (1.07 - 0.07 * min(1, x * x));
  add(cap(px, py, z, 0.86, 0.26, 0, 0.9), 0);
  melt(egg(x, y, z - 0.62, 0.84, 0.84, 0.48), 0.14, 0);
  melt(limb(ax, ay, z, 0.62, 0.62, 0.72, 1.0, 1.0, 0.22, 0.17, 0.02), 0.1, 0);
  add(egg(ax - 0.81, y - 0.02, z - 0.84, 0.13, 0.145, 0.17), 3);
  if (z > 0.7) {
    const ex = ax - 0.29, ey = y - 0.2;
    carve(max(disc(ex * 0.97 + ey * 0.24, ey * 0.97 - ex * 0.24, 0.15, 0.195), 0.94 - z), 0.04, 1);
    carve(max(rect(x, y + 0.31, 0.125, 0.2, 0.115), 0.9 - z), 0.04, 2);
  }
  return dist();
}, { step: 0.8, defaults: { hand: '#f1efec' } });

// --- CYSM: Luna ----------------------------------------------------------------------------------------
// The moon as a soft square, pocked all over, with a small content face low on the front and two stubs for arms.

// Craters on the front and top: x, up, radius, depth. Then those on the sides: y, z, radius.
const lunaPocks = [
  [-0.12, 0.9, 0.18, 1], [-0.54, 0.58, 0.13, 1], [-0.25, 0.5, 0.09, 0.7], [0.1, 0.24, 0.14, 1], [0.42, 0.72, 0.11, 1], [-0.62, 0.22, 0.08, 0.8], [0.56, 0.38, 0.09, 0.8],
  [-0.26, 0.14, 0.055, 0.6], [0.7, -0.08, 0.08, 0.8], [-0.76, -0.1, 0.07, 0.8], [-0.3, -0.66, 0.08, 0.8], [0.12, -0.6, 0.07, 0.8], [0.4, -0.7, 0.09, 0.8], [0.7, -0.5, 0.075, 0.8], [-0.7, -0.62, 0.075, 0.8],
  [-0.46, -0.92, 0.16, 1], [0.1, -0.88, 0.09, 0.8], [0.66, -0.88, 0.08, 0.8],
];
const lunaSide = [[-0.52, 0.8, 0.11], [-0.1, 0.86, 0.09], [0.24, 0.58, 0.13], [-0.34, 0.46, 0.09], [0.06, 0.26, 0.08], [0.56, 0.84, 0.1], [-0.64, 0.2, 0.07], [0.6, 0.3, 0.1]];
/** Height of the ground around a crater of radius r, d from its middle. */
const lunaDent = (d, r) => (d > r * 1.7 ? 0 : d < r ? -0.5 * r * (1 - (d / r) ** 2) + 0.1 * r * (d / r) ** 4 : 0.1 * r * (1 - (d - r) / (0.7 * r)));

const lunaMoon = (rabbit) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.26, 1.14, 0.38, 0.32), 0);
  melt(egg(ax - 0.96, y + 0.42, z - 0.42, 0.1, 0.08, 0.1), 0.05, 0);
  if (dist() < 0.12) {
    let h = 0;
    if (n > 0.02) for (const [a, b, r, k] of lunaPocks) h += k * lunaDent(hypot(x - a, v - b), r);
    else if (ax > 0.7) for (const [a, b, r] of lunaSide) h += lunaDent(hypot(y * sign(x) - a, z - b), r);
    swell(h);
  }
  if (n > 0.1) {
    const m = x > 0 ? 1 : 0;
    raise(disc(ax - 0.42, v + 0.39, 0.155, 0.14), 0.035, 4 + m, 0.04);
    const b = dist();
    add(hypot(ax - 0.24, v + 0.18, b - 0.03) - 0.072, 1 + m);
    raise(max(abs(hypot(x, v + 0.1) - 0.16) - 0.026, v + 0.215), 0.025, 3, 0.02);
  }
  if (rabbit && z > 0.9) {
    // A small white rabbit sits on the back edge.
    add(smin(egg(x + 0.08, y - 0.62, z - 1.26, 0.17, 0.13, 0.2), min(limb(x, y, z, -0.17, 0.62, 1.38, -0.2, 0.64, 1.62, 0.065, 0.055), limb(x, y, z, 0.01, 0.62, 1.38, 0.04, 0.64, 1.62, 0.065, 0.055)), 0.03), 6);
    if (material() === 6 && y < 0.6) paint(hypot(abs(x + 0.08) - 0.07, z - 1.32) - 0.026, 1);
  }
  return dist();
};

model('392e10d6', 'CYSM', 'Luna', 'body eye eyeb smile cheek cheekb rabbit', { eyeb: 'eye', smile: 'eye', cheekb: 'cheek' }, lunaMoon(false), { step: 0.7, shapes: {
  rabbit: { map: lunaMoon(true), of: (name) => name === 'Full Moon' || name === 'New Moon' },
} });

// --- CYSM: Bare Bear -----------------------------------------------------------------------------------
// A bear asleep in a snowfield of a blanket: it lies over the key, wrapped up to the chin, and only the head looks out.

// A block with hollow walls. tx: half-width of the top. bow: below 0 for hollow walls.
const bareBlock = (x, y, z, tx, h, lean, bow) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + 0.2 * q, w = 1 + (tx - 1) * t - r;
  const a = abs(x) - w, b = abs(y - lean * t) - w;
  return smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.9, z - h, 0.2), -z, 0.04);
};
const bareCloak = [-0.66, 0.42, -0.84, 0.02, -0.9, -0.26, -0.5, -0.4, -0.16, -0.54, 0.16, -0.54, 0.42, -0.4, 0.52, -0.14, 0.46, 0.16, 0.3, 0.42];

model('a7f08f47', 'CYSM', 'Bare Bear', 'body head eye nose ear patch back', { ear: 'head', patch: 'head', back: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(bareBlock(x, y, z, 0.56, 0.92, 0.12, -0.6), 0);
  // The body under the blanket, humped towards the back right.
  melt(egg(x - 0.24, y - 0.3, z - 0.62, 0.74, 0.64, 0.56), 0.16, 0);
  if (material() === 0) paint(max(0.42 - y, 0.5 - x, z - 0.86 - 0.2 * noise(x * 3, y * 3, z * 3, 5)), 6);
  // One corner of the blanket sticks out on the left.
  melt(limb(x, y, z, -0.5, -0.36, 0.84, -1.0, -0.66, 0.5, 0.2, 0.05), 0.12, 0);
  if (n > -0.1) {
    // The loose end, wrapped round the front, and folds in it.
    raise(poly(x, v, bareCloak) - 0.08, 0.1, 0, 0.03);
    if (dist() < 0.08) { const a = atan2(v - 0.5, x + 0.2), r = hypot(x + 0.2, v - 0.5); swell(0.022 * sin(a * 9 + 1.5 * r) * smooth(0.45, 0.6, r) * smooth(1.05, 0.8, r)); }
  }
  // Collar, then the head, tipped to one side.
  melt(ring(x + 0.18, (y + 0.02) * 0.9 + (z - 0.98) * 0.4, (z - 0.98) * 0.9 - (y + 0.02) * 0.4, 0.38, 0.11), 0.06, 0);
  const hx = x + 0.18, hy = y + 0.04, hz = z - 1.3;
  if (hypot(hx, hy, hz) < 1) {
    const p = hx * 0.95 + (hy * 0.75 + hz * 0.66) * 0.3, q = (hy * 0.75 + hz * 0.66) * 0.95 - hx * 0.3, m = hz * 0.75 - hy * 0.66, ap = abs(p);
    add(egg(p, q, m, 0.41 - 0.05 * q, 0.42, 0.4), 1);
    melt(egg(ap - 0.3, q - 0.35, m + 0.02, 0.135, 0.15, 0.1), 0.04, 4);
    melt(egg(p + 0.05, q + 0.08, m - 0.3, 0.2, 0.17, 0.2), 0.1, 1);
    if (m > 0.1 && (material() === 1)) paint(disc((abs(p + 0.05) - 0.19) * 0.9 + (q - 0.12) * 0.4, (q - 0.12) * 0.9 - (abs(p + 0.05) - 0.19) * 0.4, 0.1, 0.135), 5);
    if (m > 0) {
      add(ball(abs(p + 0.05) - 0.18, q - 0.12, m - 0.36, 0.068), 2);
      add(egg(p + 0.05, q + 0.05, m - 0.5, 0.125, 0.115, 0.1), 3);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1b1a1e', nose: '#1b1a1e' } });

// --- CYSM: Moon Bunny ----------------------------------------------------------------------------------
// A rabbit that lives in a crater: a lump of moon with a hole in the top, and out of it a bald head with two
// tiny eyes close together and very long ears.

// Craters on the front (x, z, radius) and on the sides (y, z, radius).
const moonbunnyFront = [[0.02, 0.66, 0.09], [0.22, 0.54, 0.1], [0.46, 0.36, 0.17], [0.48, 0.7, 0.1], [0.68, 0.5, 0.09], [0.06, 0.2, 0.1], [-0.6, 0.56, 0.12]];
const moonbunnySide = [[-0.5, 0.56, 0.14], [-0.12, 0.7, 0.12], [0.22, 0.44, 0.15], [-0.2, 0.32, 0.11], [0.5, 0.74, 0.11], [-0.62, 0.26, 0.09], [0.6, 0.3, 0.1]];
/** One long ear, a flat leaf hollowed in front, from (0, 0, 0) to a tip at (dx, dy, dz). */
const moonbunnyEar = (x, y, z, dx, dy, dz) => {
  const l = hypot(dx, dy, dz), k = hypot(dx, dz), a = (x * dx + y * dy + z * dz) / l, p = (x * dz - z * dx) / k;
  const q = (-y * k * k + dy * (x * dx + z * dz)) / (k * l), t = clamp(a / l), w = 0.075 + 0.13 * smooth(0.05, 0.6, t);
  return smax(egg(p, a - l * 0.5, q, w, l * 0.54, 0.09), 0.05 - egg(p, a - l * 0.56, q - 0.1, w * 0.62, l * 0.4, 0.08), 0.03);
};

model('7286bf49', 'CYSM', 'Moon Bunny', 'body head eye ear', { ear: 'head' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  add(cap(x, y, z, 0.57, 0.08, 0, 0.98), 0);
  melt(egg(x + 0.54, y + 0.05, z - 0.64, 0.32, 0.56, 0.28), 0.14, 0);
  if (dist() < 0.14 && z < 1) {
    let h = 0.05 * (noise(x * 2.6, y * 2.6, z * 2.6, 4) - 0.5) + 0.02 * (noise(x * 9, y * 9, z * 9, 8) - 0.5);
    for (const [a, b, r] of ay > ax ? moonbunnyFront : moonbunnySide) h += 1.7 * lunaDent(hypot((ay > ax ? x : y * sign(x)) - a, (z - b) * 1.05), r);
    swell(h);
  }
  // The hole and its rim, the head, the ears.
  const hx = x - 0.06, hy = y + 0.01;
  melt(ring(hx, hy, z - 0.97, 0.52, 0.065), 0.08, 0);
  carve(egg(hx, hy, z - 1.1, 0.49, 0.49, 0.5), 0.03, 0);
  add(egg(hx, hy, z - 1.02, 0.44, 0.43, 0.46), 1);
  if (z > 1.1) {
    melt(moonbunnyEar(hx + 0.2, hy - 0.12, z - 1.3, -0.46, 0.5, 0.7), 0.05, 3);
    melt(moonbunnyEar(hx - 0.2, hy - 0.12, z - 1.3, 0.55, 0.33, 0.6), 0.05, 3);
  }
  add(ball(abs(hx - 0.02) - 0.125, hy + 0.33, z - 1.28, 0.068), 2);
  return dist();
}, { step: 0.6, defaults: { eye: '#1b1a1e' } });

// --- CYSM: Avo Blank -----------------------------------------------------------------------------------
// Half an avocado in a soft key once more, but the stone is gone: a smooth round hollow is left.

const avoblankShape = (x, y) => rect(x * (1 + 0.28 * y), y - 0.02, 0.56, 0.74, 0.5) * 0.86;

model('f67a0d92', 'CYSM', 'Avo Blank', 'body rim flesh pit', { rim: 'body', pit: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.12, 0, 0.86), 0);
  if (z > 0.55) {
    const d = avoblankShape(x, y);
    melt(smax(d - 0.1, z - 1.0, 0.1), 0.1, 1);
    paint(max(d - 0.11, 0.86 - z), 1);
    // Flesh, a little lower than the skin, then the hollow.
    carve(max(d, 0.95 - z), 0.03, 2);
    carve(ball(x, y + 0.12, z - 1.06, 0.31), 0.09, 3);
  }
  return dist();
}, { step: 0.75 });

// --- Inkblot Caps: Blank V3 ----------------------------------------------------------------------------
// A cartoon glove laid flat on a low square key: rolled cuff, thumb out, three fat fingers, three darts in the back.

/** The glove. cuff, thumb and fingers: tubes seen from above; all of them melt into the palm at (px, py). */
const blankGlove = (x, y, h, px, py, pa, pb, cuff, thumb, fingers, m) => {
  add(tube(x, y, h, cuff), m);
  add(egg(x - px, y - py, h, pa, pb, 0.3), m);
  melt(tube(x, y, h, thumb), 0.08, m);
  for (const [a, b, c, d, r] of fingers) melt(limb(x, y, h, a, b, 0.0, c, d, -0.02, r, r), 0.035, m);
};
const blankv3Cuff = [-0.48, 0.62, 0, 0.115, -0.64, 0.34, 0.03, 0.14, -0.6, 0.02, 0, 0.115];
const blankv3Thumb = [0.05, 0.36, 0, 0.24, 0.42, 0.48, 0.03, 0.15, 0.68, 0.68, 0.04, 0.165];
const blankv3Fingers = [[0.44, 0.16, 0.6, 0.18, 0.2], [0.36, -0.14, 0.48, -0.22, 0.195], [0.08, -0.28, 0.13, -0.42, 0.22]];
const blankv3Darts = [[-0.32, 0.46, 0.0, 0.42], [-0.36, 0.26, -0.03, 0.18], [-0.34, 0.07, -0.12, -0.08]];

model('6c4a86b4', 'Inkblot Caps', 'Blank V3', 'body glove dart', { dart: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.88, 0.03, 0, 0.82), 0);
  if (z > 0.6) {
    blankGlove(x, y, z - 0.82, 0.04, 0.06, 0.56, 0.52, blankv3Cuff, blankv3Thumb, blankv3Fingers, 1);
    if (material() === 1) for (const [a, b, c, d] of blankv3Darts) raise(limb(x, y, 0, a, b, 0, c, d, 0, 0.035, 0.078), 0.012, 2, 0.02);
  }
  return dist();
}, { step: 0.75, defaults: { glove: '#f1efec' } });

// --- Inkblot Caps: Old Scratch -------------------------------------------------------------------------
// A rubber-hose devil laid on by hand: horns, pie eyes in a white mask, and a grin in a thick rope of a lip, wider than the key.

/** The mask around both eyes, with its dip in the middle. */
const scratchMask = (x, v) => min(disc(abs(x) - 0.39, v - 0.24, 0.42, 0.42), rect(x, v + 0.06, 0.74, 0.38, 0.24));
/** A smile w half as wide and h half as high, its ends pulled up. */
const scratchGrin = (x, v, w, h, up) => rect(x, v - up * x * x, w, h - 0.17 * x * x, 0.17) * 0.9;
/** One pie eye, the slice missing on the left. */
const scratchPie = (p, q, a, b) => max(disc(p, q, a, b), -0.93 * p - 0.37 * q - 0.78 * hypot(p, q));

model('62960cfe', 'Inkblot Caps', 'Old Scratch', 'body mask eye eyeb nose lip tooth gap horn hornb', { mask: 'body', eyeb: 'eye', nose: 'eye', lip: 'eye', gap: 'tooth', horn: 'body', hornb: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, s = x > 0 ? 1 : 0;
  begin();
  add(wedge(x, y, z, 0.84, 0.3, 1.08, 0.3, 0.3), 0);
  if (n > 0) {
    raise(scratchMask(x, v), 0.035, 1);
    raise(scratchPie(x - sign(x) * 0.37, v - 0.26, 0.155, 0.2), 0.045, 2 + s);
    const d = scratchGrin(x, v + 0.53, 0.96, 0.34, 0.29);
    raise(d, 0.06, 6);
    if (material() === 6) paint(abs(v + 0.56 - 0.28 * x * x - 0.04 * sin(x * 13)) - 0.028, 7);
    const b = dist();
    add(hypot(d, b - 0.0) - 0.08, 5);
    add(ball(x, v + 0.03, n - 0.42, 0.16), 4);
  }
  add(limb(ax, v, n, 0.68, 0.7, 0.16, 0.87, 1.02, 0.34, 0.185, 0.02), 8 + s);
  return dist();
}, { step: 0.7, defaults: { eye: '#1b1a1e', tooth: '#f1efec' } });

// --- Inkblot Caps: Old Scratch V2 ----------------------------------------------------------------------
// The devil again, now smooth and even: the mask sits in a groove, the lip is thinner and the horns are plump.

const scratch2Mask = (x, v) => min(disc(abs(x) - 0.39, v - 0.26, 0.41, 0.4), rect(x, v + 0.04, 0.74, 0.37, 0.24));
const scratch2Grin = (x, v) => rect(x, v - 0.17 * x * x, 0.88, 0.31 - 0.15 * x * x, 0.16) * 0.9;

model('e9b91365', 'Inkblot Caps', 'Old Scratch V2', 'body mask eye nose lip tooth gap horn hornb', { mask: 'body', nose: 'eye', lip: 'eye', gap: 'tooth', horn: 'eye', hornb: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, s = x > 0 ? 1 : 0;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.18, 0.34, 0.28), 0);
  if (n > 0) {
    const f = scratch2Mask(x, v);
    sink(f - 0.035, 0.05, 0, 0.03);
    raise(f + 0.01, 0.06, 1, 0.04);
    const p = x - sign(x) * 0.36, q = v - 0.28;
    raise(max(disc(p, q, 0.13, 0.205), -0.95 * p - 0.31 * q - 0.76 * hypot(p, q)), 0.045, 2);
    const d = scratch2Grin(x, v + 0.53);
    raise(d, 0.06, 5);
    if (material() === 5) paint(abs(v + 0.57 - 0.17 * x * x - 0.04 * sin(x * 13)) - 0.028, 6);
    const b = dist();
    add(hypot(d, b + 0.01) - 0.065, 4);
    add(egg(x, v + 0.02, n - 0.46, 0.155, 0.155, 0.16), 3);
  }
  add(limb(ax, v, n, 0.69, 0.74, 0.18, 0.86, 1.0, 0.36, 0.195, 0.045), 7 + s);
  return dist();
}, { step: 0.7, defaults: { eye: '#1b1a1e', mask: '#f1efec', tooth: '#f1efec' } });

// --- Inkblot Caps: Blank -------------------------------------------------------------------------------
// The first glove, smaller and rounder, stuck up in the right corner of an ordinary key.

const blankv1Cuff = [-0.28, 0.56, 0, 0.1, -0.42, 0.28, 0.03, 0.12, -0.37, -0.03, 0, 0.1];
const blankv1Thumb = [0.2, 0.3, 0, 0.18, 0.42, 0.42, 0.04, 0.12, 0.58, 0.58, 0.06, 0.145];
const blankv1Fingers = [[0.46, 0.12, 0.59, 0.12, 0.16], [0.38, -0.11, 0.49, -0.18, 0.165], [0.2, -0.22, 0.26, -0.33, 0.18]];
const blankv1Darts = [[-0.03, 0.38, 0.15, 0.35], [-0.07, 0.22, 0.11, 0.18], [-0.1, 0.07, 0.06, -0.02]];

model('7fb206d5', 'Inkblot Caps', 'Blank', 'body glove dart', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.08, 0.02, 1.0), 0);
  if (z > 0.75) {
    blankGlove(x, y, z - 1.02, 0.15, 0.1, 0.45, 0.45, blankv1Cuff, blankv1Thumb, blankv1Fingers, 1);
    for (const [a, b, c, d] of blankv1Darts) add(limb(x, y, z, a, b, 1.29, c, d, 1.29, 0.055, 0.055), 2);
  }
  return dist();
}, { step: 0.75, defaults: { glove: '#f1efec', dart: '#1b1a1e' } });

// --- Inkblot Caps: Dickey ---------------------------------------------------------------------------------
// A die with a face: three pie-cut pips for eyes, a clown nose, a grin between two knobs and a tongue hanging out.

const DICKEY_GRIN = [-0.6, -0.18, -0.36, -0.3, -0.04, -0.34, 0.26, -0.28, 0.58, -0.1, 0.4, -0.42, 0.04, -0.77, -0.3, -0.5];
const dickeyPie = (p, q) => max(disc(p, q, 0.175, 0.225), -0.9 * (p - 0.03) - 0.43 * q - 0.8 * hypot(p - 0.03, q));

model('21e5f9cb', 'Inkblot Caps', 'Dickey', 'body third left right knob tongue mouth pip', { left: 'third', right: 'left', tongue: 'knob', pip: 'third' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.87, 0.04, 0, 1.3), 0);
  if (z > 1.1) {
    const w = y - 0.04;
    const eyes = w > 0.37 ? dickeyPie(x, w - 0.6) : dickeyPie(x - (x < 0 ? -0.36 : 0.35), w - 0.17);
    sink(eyes, 0.03, w > 0.37 ? 1 : x < 0 ? 2 : 3, 0.015);
    let grin = poly(x, w, DICKEY_GRIN);
    for (let i = 0; i < 8; i += 2) grin = min(grin, line(x, w, DICKEY_GRIN[i], DICKEY_GRIN[i + 1], DICKEY_GRIN[i + 2], DICKEY_GRIN[i + 3], 0.032));
    sink(grin, 0.12, 6, 0.02);
    add(egg(x + 0.02, w, z - 1.32, 0.13, 0.165, 0.16), 4);
    add(egg(x + 0.65, w + 0.17, z - 1.31, 0.165, 0.155, 0.16), 4);
    add(egg(x - 0.64, w + 0.09, z - 1.31, 0.165, 0.155, 0.16), 4);
    add(egg((x - 0.29) * 0.94 + (w + 0.53) * 0.34, (w + 0.53) * 0.94 - (x - 0.29) * 0.34, z - 1.32, 0.18, 0.23, 0.17) + 0.04 * smooth(0.05, 0, abs(x - 0.27 + (w + 0.53) * 0.36)) * smooth(-0.62, -0.42, w), 5);
  } else {
    // Six on the front, two on the right.
    if (y < -0.6) sink(disc(abs(x) - 0.3, z - 0.68 - 0.34 * clamp(round((z - 0.68) / 0.34), -1, 1), 0.13, 0.095), 0.025, 7, 0.015);
    if (x > 0.6) sink(min(disc(y - 0.28, z - 0.92, 0.12, 0.13), disc(y + 0.3, z - 0.44, 0.12, 0.13)), 0.025, 7, 0.015);
  }
  return dist();
}, { step: 0.7, defaults: { mouth: '#1f1d22' } });

// --- Sludgekidd: Bheezlebun -------------------------------------------------------------------------------
// A pudgy rabbit with stubby round ears, an eye in its forehead and one on each cheek. The mouth is an
// arch with two furry front teeth in it, and a fat tongue comes out below them.

model('a0d17f52', 'Sludgekidd', 'Bheezlebun', 'body ear eye pupil cross mouth tongue tooth lid', { ear: 'body', pupil: 'eye', cross: 'eye', lid: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.14, 0.24, 0.3), 0);
  melt(egg(x, v - 0.62, n - 0.06, 0.52, 0.42, 0.44), 0.24, 0);
  melt(tube(ax, y, z, [0.56, 0.3, 0.9, 0.2, 0.62, 0.5, 1.15, 0.22, 0.68, 0.72, 1.4, 0.26]), 0.12, 1);
  if (n > -0.2 && dist() < 0.6) {
    // Forehead eye between two lids.
    const e = disc(x, v - 0.7, 0.26, 0.165);
    melt(hypot(e, n - 0.47) - 0.05, 0.06, 8);
    add(egg(x, v - 0.7, n - 0.36, 0.25, 0.165, 0.17), 2);
    if (material() === 2) paint(hypot(x, v - 0.7) - 0.085, 3);
    // The hood over the mouth, running down both cheeks.
    melt(tube(ax, v, n, [0, 0.38, 0.38, 0.09, 0.28, 0.33, 0.36, 0.1, 0.48, 0.12, 0.31, 0.1, 0.54, -0.2, 0.26, 0.09, 0.56, -0.5, 0.22, 0.07]), 0.14, 0);
    carve(max(disc(x, v, 0.42, 0.32), -0.2 - v, 0.16 - n), 0.05, 5);
    add(box(x, v + 0.26, n - 0.28, 0.33, 0.4, 0.2, 0.19) + 0.07 * smooth(0.09, 0, ax) * smooth(-0.6, -0.2, v), 6);
    const t = egg(ax - 0.19, v - 0.08, n - 0.45, 0.165, 0.19, 0.15);
    add(t < 0.05 ? t + 0.02 * sin((ax - 0.2) * 62 + 1.5) * smooth(0.2, 0, v) : t, 7);
  }
  // One more eye on each cheek, crossed out.
  const p = (ax - 0.86) * 0.62 - (n - 0.1) * 0.78, o = (ax - 0.86) * 0.78 + (n - 0.1) * 0.62, q = v - 0.08, c = disc(p, q, 0.17, 0.25);
  if (abs(o) < 0.3 && c < 0.2) {
    melt(hypot(c - 0.03, o + 0.01) - 0.045, 0.05, 8);
    add(egg(p, q, o + 0.02, 0.17, 0.25, 0.09), 2);
    if (material() === 2) paint(min(line(p, q, -0.08, -0.12, 0.08, 0.12, 0.022), line(p, q, 0.08, -0.12, -0.08, 0.12, 0.022)), 4);
  }
  return dist();
}, { step: 0.6 });

// --- Sludgekidd: Weeper Blank -----------------------------------------------------------------------------
// The Weeper sunk in a plain key: a skull with drooping sockets and a row of long teeth, looking up through clear resin.

model('bbebe09e', 'Sludgekidd', 'Weeper Blank', 'body crown bone socket tooth', { crown: 'body', socket: 'body', tooth: 'bone' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.05, 0, 1.12), 0);
  if (z > 0.8) {
    const w = y - 0.04, ax = abs(x), u = ax / 0.72, q = w / 0.72, h = z - 1.0;
    const pane = rect(x, w, 0.69, 0.69, 0.13);
    // The skull lies in a shallow tray, so that only the rim of the key stands round it.
    carve(max(pane, 0.95 - z), 0.02, 0);
    const forehead = max(disc(u, q - 0.3, 0.98, 0.66) * 0.72, pane + 0.02);
    add(smax(forehead, h + 0.01 - 0.05 * noise(x * 9, w * 14, 1, 5), 0.06), 1);
    // Sockets that hang down outwards, in thick rims; the bridge between them.
    const a = u - 0.57, b = q - 0.16, s = a * 0.83 + b * 0.55, t = b * 0.83 - a * 0.55, e = disc(s, t, 0.24, 0.35) * 0.72;
    const rim = hypot(e - 0.075, h - 0.03) - 0.085;
    melt(max(rim, pane + 0.02), 0.05, 2);
    melt(max(egg(x, w - 0.08, h, 0.3, 0.36, 0.11), pane), 0.08, 2);
    melt(max(egg(x, w + 0.3, h + 0.01, 0.56, 0.2, 0.09), pane), 0.08, 2);
    carve(max(e, 0.93 - z), 0.03, 3);
    // The nose, a dart with a notch in its foot.
    carve(max(poly(ax, w, [0, 0.2, 0.17, -0.14, 0.08, -0.19, 0, -0.1]), 0.95 - z), 0.02, 3);
    // Teeth: two long ones in the middle.
    const i = clamp(round(x / 0.2 + 0.5), -2, 3), j = i - 0.5, g = x - j * 0.2, len = 0.59 - 0.03 * j * j;
    add(max(limb(g, w, h, 0, -0.35 + 0.012 * j * j, 0.03, 0, -len, 0.03, 0.082, 0.1), pane - 0.02), 4);
  }
  return dist();
}, { step: 0.6 });

// --- Sludgekidd: Fughoul (Nightcaps x Sludgekidd) ---------------------------------------------------------
// The Fugu gone bad: a spiny block of a head, all scowl, with one eye wide and one screwed up, a hole for a
// nose, claws for teeth and a fat cleft tongue.

const FUGHOUL_CLAWS = [-0.31, -0.33, 0.44, 0.075, 0.12, -0.55, -0.44, 0.46, 0.135, 0.19, -0.68, -0.72, 0.36, 0.115, 0.15, -0.8, -0.9, 0.24, 0.075, 0.1, 0.33, -0.31, 0.44, 0.075, 0.12, 0.6, -0.46, 0.46, 0.135, 0.2, 0.68, -0.77, 0.36, 0.125, 0.17];
const FUGHOUL_SPIKES = [-0.42, 0.66, 0.26, 0.02, 0.54, 0.3, 0.44, 0.66, 0.26];
const FUGHOUL_CROWN = [-0.84, 0.02, 1.14, -0.3, -0.12, 1.22, 0.14, -0.14, 1.24, 0.6, -0.08, 1.2, 0.88, 0.02, 1.12];

model('784bffde', 'Sludgekidd', 'Fughoul (Nightcaps x Sludgekidd)', 'body face brow eye mouth tongue tooth spike claw', { face: 'body', brow: 'face', spike: 'face', claw: 'spike' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(cap(x, y, z, 0.97, 0.1, 0, 1.6), n - 0.34, 0.14), v - 0.9, 0.16), 0);
  if (dist() > 0.6) return dist() - 0.45;
  if (dist() < 0.05) swell(0.022 * sin(18 * atan2(v + 0.1, ax + 0.2) + 5 * noise(x * 2, y * 2, z * 2, 4)) * smooth(0.74, 0.9, ax));
  // Spines: a crown of them along the top, three on the brow and one on each cheek.
  let s = limb(ax, v, n, 0.84, -0.22, 0.08, 1.16, -0.18, 0.16, 0.14, 0.02);
  if (v > 0.5) for (let i = 0; i < 15; i += 3) { const a = FUGHOUL_CROWN[i]; s = min(s, limb(x, v, n, a, 0.84, FUGHOUL_CROWN[i + 1], a * 1.08, FUGHOUL_CROWN[i + 2], FUGHOUL_CROWN[i + 1] + 0.06, 0.15, 0.015)); }
  melt(s, 0.08, 7);
  if (n > -0.1) {
    if (v > 0.2) for (let i = 0; i < 9; i += 3) { const a = FUGHOUL_SPIKES[i], b = FUGHOUL_SPIKES[i + 1], c = FUGHOUL_SPIKES[i + 2]; melt(limb(x, v, n, a, b, c, a * 1.06, b + 0.24, c + 0.3, 0.14, 0.015), 0.07, abs(a) > 0.3 ? 8 : 7); }
    if (dist() < 0.05 && material() === 0) paint(0.16 - n, 1);
    // Cheeks and upper lip fold down from the nose to the corners of the mouth.
    melt(tube(ax, v, n, [0.08, -0.06, 0.48, 0.1, 0.4, -0.15, 0.42, 0.1, 0.76, -0.2, 0.32, 0.12, 0.9, -0.5, 0.18, 0.1]), 0.1, 1);
    // Left socket round and open, right one a slit under a heavy brow.
    const left = x < 0, p = left ? x + 0.44 : x - 0.5, q = left ? v - 0.2 : v - 0.13 - 0.22 * p;
    const e = left ? disc(p, q + 0.1 * p, 0.29, 0.23) : disc(p, q, 0.28, 0.15);
    melt(left ? hypot(e - 0.05, n - 0.38) - 0.075 : tube(x, v, n, [0.12, 0.12, 0.48, 0.1, 0.5, 0.3, 0.46, 0.115, 0.86, 0.46, 0.26, 0.08]), 0.08, 2);
    melt(limb(x, v, n, -0.86, 0.48, 0.24, -0.12, 0.17, 0.5, 0.08, 0.11), 0.1, 2);
    carve(max(e, 0.12 - n), 0.04, 4);
    add(left ? ball(x + 0.42, v - 0.19, n - 0.2, 0.195) : ball(x - 0.5, v - 0.1, n - 0.24, 0.17), 3);
    if (!left) melt(limb(x, v, n, 0.24, -0.02, 0.4, 0.8, 0.1, 0.3, 0.06, 0.05), 0.06, 1);
    // The bridge comes down in a hook over an open nose.
    melt(limb(x, v, n, 0, 0.32, 0.42, 0, 0.07, 0.66, 0.11, 0.16), 0.08, 1);
    // Mouth.
    carve(max(rect(x, v + 0.52, 0.5, 0.36, 0.26), 0.06 - n), 0.06, 4);
    carve(egg(x, v + 0.17, n - 0.54, 0.1, 0.14, 0.22), 0.03, 4);
    melt(tube(ax, v, n, [0, -0.96, 0.24, 0.1, 0.4, -0.93, 0.22, 0.1, 0.66, -0.8, 0.2, 0.09]), 0.08, 1);
    add(egg(ax - 0.17, v + 0.72 - 0.16 * ax, n - 0.34, 0.31, 0.27, 0.27), 5);
    for (let i = 0; i < 35; i += 5) add(egg(x - FUGHOUL_CLAWS[i], v - FUGHOUL_CLAWS[i + 1], n - FUGHOUL_CLAWS[i + 2], FUGHOUL_CLAWS[i + 3], FUGHOUL_CLAWS[i + 4], FUGHOUL_CLAWS[i + 3]), 6);
  }
  return dist();
}, { step: 0.55, defaults: { mouth: '#17131a' } });

// --- Sludgekidd: Baaaphomet Skinned -----------------------------------------------------------------------
// What is left of the three-eyed ram: a bare skull whose snout is all cords and slits, with its ringed
// horns still curling round the cheeks and tufts of fleece in the bottom corners.

const SKINNED_HORN = [0.8, 0.62, 0.14, 0.1, 0.93, 0.36, 0.18, 0.15, 0.95, 0.04, 0.24, 0.175, 0.84, -0.27, 0.32, 0.16, 0.7, -0.52, 0.36, 0.12, 0.54, -0.72, 0.36, 0.05];
const SKINNED_SLITS = [
  [0.0, 0.36, 0.02, -0.12, 0.035], [-0.01, -0.3, 0.02, -0.96, 0.035], [0.14, 0.44, 0.17, -0.06, 0.03], [0.17, -0.06, 0.13, -0.42, 0.04], [0.2, -0.5, 0.15, -0.96, 0.035],
  [0.31, 0.26, 0.3, -0.16, 0.03], [0.32, -0.3, 0.25, -0.94, 0.04], [0.45, -0.1, 0.4, -0.34, 0.045], [0.41, -0.46, 0.36, -0.84, 0.03], [0.6, 0.0, 0.52, -0.12, 0.05], [0.37, 0.44, 0.36, 0.3, 0.035],
];

model('5d01b4f8', 'Sludgekidd', 'Baaaphomet Skinned', 'body skull horn nub crease socket third fleece', { skull: 'body', horn: 'skull', nub: 'skull', crease: 'body', socket: 'crease', third: 'socket', fleece: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.06, 0.18, 0.24), 0);
  if (dist() > 0.9) return dist() - 0.75;
  if (n > -0.3) {
    // Tufts of fleece in the bottom corners.
    const f = egg(ax - 0.7, v + 0.76, n - 0.06, 0.32, 0.26, 0.24);
    if (f < 0.1) melt(f + 0.028 * sin(ax * 30 + 9 * (v + 0.8) ** 2 + v * 16), 0.05, 7); else add(f, 7);
    // The plate of the skull: a broad brow running down into the snout.
    melt(egg(x, v - 0.4, n - 0.1, 0.78, 0.52, 0.32), 0.06, 1);
    melt(smax(limb(x, v, n, 0, 0.2, 0.02, 0, -0.84, 0.08, 0.52, 0.38), abs(v) - 0.96, 0.08), 0.06, 1);
    // Deep slits part it into cords; the two halves don't quite match.
    if (dist() < 0.12) {
      const u = ax + 0.02 * sin(v * 8 + (x > 0 ? 0.6 : 3.4)), g = v + (x > 0 ? 0.05 : 0);
      let d = 9;
      for (const [a, b, c, e, k] of SKINNED_SLITS) d = min(d, line(u, g, a, b, c, e, k));
      sink(d, 0.1, 1, 0.06);
      paint(d + 0.012, 4);
    }
    // Bone round the eyes.
    const t = hypot(x, (v - 0.74) * 1.1), p = (ax - 0.55) * 0.9 + (v - 0.32) * 0.4, q = (v - 0.32) * 0.9 - (ax - 0.55) * 0.4, e = disc(p, q, 0.19, 0.15);
    melt(limb(ax, v, n, 0.28, 0.62, 0.34, 0.42, 0.5, 0.34, 0.1, 0.09), 0.08, 1);
    melt(hypot(e - 0.055, n - 0.36) - 0.085, 0.05, 1);
    melt(hypot(t - 0.225, n - 0.38) - 0.085, 0.05, 1);
    carve(max(e, 0.2 - n), 0.03, 5);
    carve(max(t - 0.155, 0.2 - n), 0.03, 6);
  }
  const h = tube(ax, v, n, SKINNED_HORN);
  if (h < 0.1) { const a = atan2(v - 0.05, ax - 0.4) * 2.7 + 9, k = a - floor(a); add(h + 0.045 * k, 2); } else add(h, 2);
  const k = limb(ax, v, n, 0.44, 0.86, 0.14, 0.56, 1.1, 0.6, 0.15, 0.045);
  add(k < 0.06 ? k - 0.024 * sin(n * 34 + v * 14) : k, 3);
  return dist();
}, { step: 0.55 });

// --- Sludgekidd: Scully -----------------------------------------------------------------------------------
// A flat, wide baby of a skull on a lump of clear resin: two long holes for eyes, a scar on the forehead
// and three big teeth over the edge.

model('21ac4b9a', 'Sludgekidd', 'Scully', 'body skull hole tooth crease', { hole: 'body', tooth: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.02, v = y * 0.93 + Z * 0.37, n = Z * 0.93 - y * 0.37;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.16, 0, 1.12), n + 0.02, 0.1), 0);
  if (dist() < 0.06 && n < -0.06) swell(0.02 * sin(noise(x * 1.5, y * 1.5, z * 1.5, 7) * 20) * smooth(0.1, 0.35, z));
  if (n > -0.3) {
    // Broad across the eyes, drawn in a little where the teeth start.
    const jaw = -0.58 - 0.08 * smooth(0.28, 0.5, ax), d = smax(rect(x, v - 0.1, 0.93 - 0.08 * smooth(0.1, 0.8, v), 0.8, 0.48), jaw - v, 0.12);
    const r = hypot(x * 0.95, v - 0.1);
    add(smax(d + 0.06, abs(n - 0.06) - 0.24 + 0.16 * r * r, 0.22) - 0.02, 1);
    if (n > 0) {
      carve(max(line(ax, v, 0.56, -0.14, 0.54, 0.18, 0.15), 0.02 - n), 0.05, 2);
      // A nose like a small heart upside down.
      carve(max(line(ax, v, 0.03, -0.12, 0.09, -0.21, 0.042), 0.08 - n), 0.03, 4);
      sink(min(line(x, v, -0.2, 0.52, 0.18, 0.32, 0.018), line(x, v, 0.1, 0.62, -0.06, 0.24, 0.018)), 0.05, 4, 0.02);
      const u = every(x + 0.02, 3, 0.235);
      if (dist() < 0.06) sink(max(abs(u) - 0.018, abs(v + 0.44) - 0.09), 0.04, 4, 0.02);
      add(limb(u, v, n, 0, -0.48, 0.16, 0, -0.82, 0.18, 0.085, 0.128), 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { crease: '#1c191c' } });

// --- Gothcaps: Sunken Mason -------------------------------------------------------------------------------
// The eye in its triangle cast flat into the key, under a thick lid of clear resin.

model('917413b5', 'Gothcaps', 'Sunken Mason', 'body top seal', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0.02, 1.12), 0);
  if (z > 0.55) {
    const ax = abs(x), w = y - 0.02;
    paint(max(rect(x, w, 0.8, 0.8, 0.12), 0.74 - z), 1);
    // The foot of the triangle shows again through the front wall of the lid, a corner of it through the right one.
    if (y < -0.7) paint(max(ax - 0.5, abs(z - 0.87) - 0.035), 2);
    if (x > 0.7) paint(abs(y + 0.42) * 1.3 + abs(z - 0.9) - 0.12, 2);
    if (z > 1.0) {
      const tri = max(ax * 0.895 + (w - 0.7) * 0.446, -0.6 - w);
      const lens = max(hypot(x, w + 0.38) - 0.42, hypot(x, w - 0.14) - 0.46);
      const iris = max(hypot(x, w + 0.08) - 0.13, 0.045 - hypot(x + 0.05, w + 0.04), lens);
      raise(min(abs(tri + 0.06) - 0.062, max(abs(lens) - 0.045, tri), iris), 0.015, 2, 0.01);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Brimcap V2 ---------------------------------------------------------------------------------
// The brimstone sign in raised, rounded strokes with serifs on a slim key cast in two colors.

const BRIMCAP2_LOOP = [0, -0.32, 0.19, -0.17, 0.37, -0.1, 0.53, -0.16, 0.595, -0.32, 0.53, -0.48, 0.37, -0.54, 0.19, -0.47, 0, -0.32];

model('4b745189', 'Gothcaps', 'Brimcap V2', 'body skirt seal', { skirt: 'body', seal: 'body' }, (x, y, z) => {
  begin();
  // The sides curve in on the way up.
  add(cap(x, y, z, 0.7, 0.08, 0.02, 1.1) + 0.05 * sin(PI * clamp(z / 1.1)), 0);
  paint(z - 0.6 - 0.02 * sin(5 * x), 1);
  if (z > 0.8) {
    const w = (y - 0.03) * 1.06, u = x * 1.06, ax = abs(u);
    if (z > 0.95) {
      const flare = (a, l) => 0.066 + 0.06 * max(0, (abs(a) - l + 0.12) / 0.12) ** 2;
      let loop = 9;
      for (let i = 2; i < BRIMCAP2_LOOP.length; i += 2) loop = min(loop, line(ax, w, BRIMCAP2_LOOP[i - 2], BRIMCAP2_LOOP[i - 1], BRIMCAP2_LOOP[i], BRIMCAP2_LOOP[i + 1], 0.08));
      const bar = (b, l) => max(abs(w - b) - flare(u, l), ax - l);
      const post = max(ax - (w > 0.48 ? flare(w, 0.64) : 0.07), abs(w - 0.16) - 0.48);
      add(slab(min(loop, bar(0.41, 0.34), bar(0.17, 0.46), post) * 0.94, z, 0.94, 1.17, 0.05), 2);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Gothcaps: Sunken Visitor -----------------------------------------------------------------------------
// The head of a grey, cut from a sheet and drowned in the key; its chin shows a second time through the front.

const sunkenvisitorHead = (x, w) => { const t = clamp((0.16 - w) / 0.74); return hypot(x, w - 0.16 + 0.74 * t) - lerp(0.54, 0.08, t) - 0.05 * sin(PI * t); };
const sunkenvisitorEye = (ax, w) => { const p = (ax - 0.27) * 0.85 + (w + 0.02) * 0.53, q = (w + 0.02) * 0.85 - (ax - 0.27) * 0.53; return max(hypot(p, q + 0.14) - 0.258, hypot(p, q - 0.14) - 0.258); };

model('bdebccf3', 'Gothcaps', 'Sunken Visitor', 'body top head eye', { top: 'body', eye: 'top' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.07, 0.02, 1.12), 0);
  if (z > 0.55) {
    const ax = abs(x), w = y - 0.02;
    paint(max(rect(x, w, 0.82, 0.82, 0.12), 0.74 - z), 1);
    if (y < -0.7) paint(max(ax * 0.7 + (0.9 - z) - 0.13, z - 0.93, 0.76 - z), 2);
    if (z > 1.0) {
      const d = sunkenvisitorHead(x, w), e = sunkenvisitorEye(ax, w);
      raise(d, 0.02, 2, 0.01);
      if (d < 0) sink(e, 0.02, 3, 0.01);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Pillars ------------------------------------------------------------------------------------
// A tall top-row key of clear resin with ink let down into it: it spreads in pads on top and stands in ragged columns below.

model('a137f3f1', 'Gothcaps', 'Pillars', 'body', {}, (x, y, z) => {
  begin();
  // Top-row SA: high, bulging sides, the top tipped towards the typist.
  const h = 1.42, q = clamp(z / h), t = q - 0.32 * q * (1 - q), r = 0.09 + 0.1 * q, w = y - 0.04 * t;
  const a = abs(x) - 1 + 0.36 * t + r, b = abs(w) - 1 + 0.38 * t + r, side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  add(smax(smax(side, (z - h - 0.2 * w + 0.02 * (1 - (x / 0.64) ** 2)) * 0.96, 0.07), -z, 0.04), 0);
  return dist();
}, { step: 0.75 });

// --- Hunger Work Studio: Hidden Hunger --------------------------------------------------------------------
// An innocent key with a smile cut into it, dark resin at the bottom of the holes. The Hunger itself hides on the back.

model('7ae7a9f1', 'Hunger Work Studio', 'Hidden Hunger', 'body gem shell', { gem: 'body', shell: 'body' }, (x, y, z) => {
  const ax = abs(x), a = abs(x) > abs(y) ? y : x;
  begin();
  add(cap(x, y, z, 0.75, 0.05, 0, 1.18), 0);
  // In one of them the top is another resin, which runs down the sides in fingers.
  if (z > 0.3 && dist() < 0.05) paint(0.86 - 0.24 * (0.5 + 0.5 * sin(a * 21)) * (0.6 + 0.4 * sin(a * 5 + 1)) - z, 2);
  if (z > 0.9) {
    const w = y - 0.04, p = x * 0.985 + (w + 0.24) * 0.17, q = (w + 0.24) * 0.985 - x * 0.17;
    const smile = smax(max(hypot(p, q - 0.34) - 0.55, 0.78 - hypot(p, q - 0.82)), abs(p) - 0.37, 0.12);
    sink(min(hypot(ax - 0.32, w - 0.29) - 0.145, smile), 0.06, 1, 0.02);
  } else if (y > 0.4) {
    // A cat's head in relief with its ears out and its mouth wide open.
    const o = y - 1 + 0.2 * z, u = z - 0.58;
    melt(egg(x, u, o, 0.44, 0.34, 0.2), 0.03, 0);
    melt(min(limb(ax, u, o, 0.3, 0.12, 0.05, 0.66, 0.3, 0.06, 0.13, 0.03), limb(ax, u, o, 0.34, -0.12, 0.04, 0.6, -0.24, 0.04, 0.09, 0.025)), 0.04, 0);
    carve(egg(x, u + 0.09, o - 0.2, 0.28, 0.19, 0.14), 0.03, 0);
    add(egg(x, u + 0.15, o - 0.1, 0.15, 0.11, 0.09), 0);
    carve(egg(ax - 0.19, u - 0.18, o - 0.17, 0.085, 0.055, 0.08), 0.02, 0);
  }
  return dist();
}, { step: 0.7 });

// --- Hunger Work Studio: Earl Esc -------------------------------------------------------------------------
// A gentleman on an escape key, carved deep: a big nose, one baggy eye, a monocle as wide as half the top, brows that
// stand up over the back edge, a moustache that hangs down over both sides and odd teeth that stick out over the front.

const EARLESC_STACHE = [0.08, -0.21, 1.09, 0.08, 0.32, -0.25, 1.1, 0.145, 0.62, -0.32, 1.02, 0.195, 0.84, -0.38, 0.8, 0.18, 0.96, -0.45, 0.46, 0.06];
const EARLESC_SIDE = [0.74, 0.5, 1.0, 0.07, 0.84, 0.2, 0.9, 0.08, 0.88, -0.1, 0.8, 0.09];
const EARLESC_BROWS = [[-0.72, 0.4, 1.06, 0.06, -0.5, 0.6, 1.12, 0.1, -0.2, 0.52, 1.14, 0.07], [0.14, 0.6, 1.12, 0.07, 0.4, 0.68, 1.12, 0.1, 0.72, 0.5, 1.04, 0.07]];
// Teeth: across, half width, half length, how far up, tilt.
const EARLESC_TEETH = [[-0.57, 0.066, 0.11, 0, 0.1], [-0.4, 0.075, 0.12, 0.02, -0.06], [-0.13, 0.125, 0.18, 0.05, 0.04], [0.14, 0.12, 0.19, 0.04, -0.12], [0.36, 0.08, 0.14, 0.03, 0.08], [0.54, 0.07, 0.11, 0, -0.08]];

model('f4485adc', 'Hunger Work Studio', 'Earl Esc', 'body face', { face: 'body' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.04, h = z - 1.0;
  begin();
  add(cap(x, y, z, 0.77, 0.08, 0, 1.02), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (z > 0.3) {
    // The moustache: thin under the nose, thick at the edge, then down the side in a long lobe. Sideburns behind it.
    const m = tube(ax, w, z, EARLESC_STACHE);
    melt(tube(ax, w, z, EARLESC_SIDE), 0.04, 1);
    add(m < 0.06 ? m + 0.014 * sin((w + 0.42 * ax - 0.5 * h) * 38) : m, 1);
  }
  if (z > 0.75) {
    // The mouth: a hollow at the front edge, the teeth in it and a lip below them.
    const c = w + 0.62 - 0.24 * x * x;
    carve(max(rect(x, c, 0.68, 0.16, 0.12), 0.93 - z), 0.03, 1);
    melt(max(hypot(c + 0.17, z - 0.9) - 0.06, ax - 0.7), 0.03, 1);
    if (dist() < 0.3) for (const [a, p, q, up, t] of EARLESC_TEETH) { const u = x - a, s = w + 0.63 - 0.24 * a * a; add(box(u + t * s, s - t * u, h - up, p, q, 0.12, 0.04), 1); }
    // The nose: a long wedge that ends in a heavy tip with two wings.
    melt(limb(x, w, h, 0, 0.62, 0.04, 0, 0.16, 0.2, 0.1, 0.16), 0.04, 1);
    melt(egg(x, w - 0.04, h - 0.16, 0.16, 0.15, 0.17), 0.05, 1);
    melt(ball(ax - 0.17, w - 0.11, h - 0.08, 0.11), 0.03, 1);
    for (const b of EARLESC_BROWS) add(tube(x, w, z, b), 1);
    // The left eye half shut between a heavy lid and two bags.
    const p = x + 0.45, q = w - 0.26;
    carve(egg(p, q, h - 0.06, 0.26, 0.2, 0.16), 0.03, 1);
    add(egg(p, q, h, 0.17, 0.12, 0.1), 1);
    add(ball(p - 0.02, q, h - 0.07, 0.06), 1);
    add(tube(p, q, h, [-0.24, 0, 0.04, 0.05, -0.06, 0.11, 0.1, 0.065, 0.17, 0.07, 0.09, 0.05]), 1);
    add(tube(p, q, h, [-0.23, -0.09, 0.03, 0.035, 0, -0.16, 0.05, 0.045, 0.2, -0.08, 0.05, 0.035]), 1);
    // The monocle, a thick ring round a flat glass, with two knobs for its cord.
    const d = hypot(x - 0.45, w - 0.26);
    add(slab(d - 0.27, h, -0.15, 0.09, 0.03), 1);
    add(hypot(d - 0.25, h - 0.1) - 0.065, 1);
    add(egg(x - 0.45, w - 0.26, h - 0.06, 0.15, 0.15, 0.09), 1);
    add(min(ball(x - 0.76, w - 0.33, h, 0.07), ball(x - 0.78, w - 0.17, h - 0.02, 0.07)), 1);
  }
  return dist();
}, { step: 0.6 });

// --- Hunger Work Studio: Comedy and Tragedy ---------------------------------------------------------
// The laughing half of the pair: a theatre mask under a jester's hat laid over the front of a tall key,
// all teeth, with two ribbons hanging down beside the chin.

const comedyFace = [-1, 0.44, 0.6, 0.44, 0.68, 0.16, 0.7, -0.12, 0.56, -0.38, 0.32, -0.6, 0.12, -0.68, -1, -0.68];
const comedyRibbon = [0.7, -0.5, 0.98, 0.1, 0.62, -0.78, 0.72, 0.13, 0.7, -0.9, 0.44, 0.11, 0.6, -0.97, 0.16, 0.08];

const comedyMask = (sad) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.66, 0.08, 1.3, 0.5, 0.1), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (y < 0) add(tube(ax, y, z, comedyRibbon), 0);
  if (n > 0) {
    // The mask, a thick rounded plate.
    add(smax(poly(ax, v, comedyFace) - 0.04, abs(n - 0.4 + 0.14 * x * x) - 0.26, 0.12), 1);
    // Laughing eyes: arches of shadow over fat lower lids, brows lifted.
    carve(egg(ax - 0.35, v - 0.17, n - 0.7, 0.24, 0.17, 0.24), 0.03, 4);
    add(egg(ax - 0.33, v - 0.17, n - 0.54, 0.14, 0.09, 0.06), 3);
    if (sad) {
      // Weeping: brows pulled up in the middle, lids and mouth drooping at the corners.
      melt(tube(ax, v, n, [0.12, 0.27, 0.62, 0.05, 0.34, 0.24, 0.66, 0.06, 0.6, 0.02, 0.54, 0.05]), 0.03, 1);
      melt(tube(ax, v, n, [0.16, 0.08, 0.6, 0.04, 0.36, 0.02, 0.64, 0.05, 0.6, -0.1, 0.52, 0.045]), 0.03, 1);
      melt(tube(ax, v, n, [0.07, 0.44, 0.67, 0.07, 0.3, 0.38, 0.66, 0.065, 0.64, 0.12, 0.54, 0.05]), 0.05, 1);
      carve(max(disc(x, v + 0.72, 0.56, 0.5), -(v + 0.6), 0.4 - n), 0.03, 4);
      if (v < 0) { const t = every(x, 5, 0.19), i = round(x / 0.19); add(smax(rect(t, v + 0.36 + 0.045 * i * i, 0.088, 0.1, 0.03), abs(n - 0.58 + 0.1 * x * x) - 0.08, 0.05), 2); }
      add(tube(ax, v, n, [0, -0.2, 0.7, 0.06, 0.28, -0.24, 0.66, 0.07, 0.52, -0.42, 0.57, 0.08, 0.6, -0.7, 0.5, 0.08]), 1);
      add(tube(ax, v, n, [0, -0.58, 0.68, 0.11, 0.26, -0.61, 0.64, 0.1, 0.44, -0.7, 0.55, 0.06]), 1);
    } else {
    melt(tube(ax, v, n, [0.14, 0.0, 0.58, 0.05, 0.34, 0.06, 0.66, 0.06, 0.56, -0.01, 0.56, 0.05]), 0.04, 1);
    melt(tube(ax, v, n, [0.1, 0.27, 0.68, 0.06, 0.34, 0.39, 0.66, 0.065, 0.63, 0.24, 0.54, 0.05]), 0.05, 1);
    // Mouth first, then the straight upper lip, the long teeth hanging from it and the great curved lower lip.
    carve(max(disc(x, v + 0.17, 0.62, 0.44), v + 0.14, 0.44 - n), 0.03, 4);
    if (v < 0) {
      const t = every(x, 5, 0.215), i = round(x / 0.215);
      add(smax(rect(t - 0.07 * (v + 0.2) * i, v + 0.3 - 0.035 * i * i, 0.084, 0.2, 0.05), abs(n - 0.55 + 0.1 * x * x) - 0.08, 0.05), 2);
    }
    add(tube(ax, v, n, [0, -0.14, 0.7, 0.05, 0.34, -0.11, 0.66, 0.06, 0.7, -0.07, 0.5, 0.075]), 1);
    add(tube(ax, v, n, [0.7, -0.12, 0.48, 0.07, 0.58, -0.4, 0.56, 0.08, 0.32, -0.6, 0.62, 0.09, 0, -0.68, 0.65, 0.1]), 1);
    }
    // A long nose coming to a point over the lip.
    melt(limb(x, v, n, 0, 0.26, 0.64, 0, -0.08, 0.84, 0.07, 0.11), 0.06, 1);
    melt(limb(x, v, n, 0, -0.08, 0.84, 0, -0.24, 0.8, 0.1, 0.035), 0.03, 1);
    melt(egg(ax - 0.1, v + 0.04, n - 0.72, 0.075, 0.06, 0.08), 0.03, 1);
    // Hat: a folded band and three lobes, the outer two curling down into knobs.
    add(tube(ax, v, n, [0, 0.46, 0.64, 0.085, 0.36, 0.44, 0.6, 0.085, 0.66, 0.36, 0.46, 0.07]), 1);
    add(tube(ax, v, n, [0.24, 0.66, 0.46, 0.17, 0.56, 0.7, 0.44, 0.17, 0.82, 0.58, 0.4, 0.13, 0.88, 0.36, 0.4, 0.09, 0.8, 0.26, 0.42, 0.06]), 1);
    add(tube(x, v, n, [0.02, 0.56, 0.5, 0.2, 0.0, 0.78, 0.5, 0.16, 0.06, 0.96, 0.46, 0.1, 0.17, 0.92, 0.52, 0.06]), 1);
    if (v > 0.5 && dist() < 0.08) swell(0.014 * sin(atan2(v - 0.4, x) * 13) * smooth(0.5, 0.62, v));
  }
  return dist();
};

model('6e7a04f4', 'Hunger Work Studio', 'Comedy and Tragedy', 'body mask tooth eye gap', { mask: 'body', tooth: 'mask', eye: 'gap', gap: 'mask' }, comedyMask(false), { step: 0.7, shapes: {
  tragedy: { map: comedyMask(true), of: (name) => name === 'Faux Metal' },
} });

// --- Hunger Work Studio: Gargamcus ------------------------------------------------------------------
// An old man's face as big as the key: brows rising in a great V from a hooked nose, hollow round eyes,
// sharp cheekbones, a moustache in heavy strands and a beard cut round at the bottom.

const gargamcusFace = [-1, 1.0, 0.6, 1.0, 0.66, 0.66, 0.82, 0.38, 0.66, 0.1, 0.6, -0.1, 0.7, -0.3, 0.68, -0.6, 0.46, -0.88, 0.2, -0.98, -1, -0.98];

model('d0052164', 'Hunger Work Studio', 'Gargamcus', 'body face tache beard eye', { face: 'body', tache: 'face', beard: 'face', eye: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.76, 0.06, 1.2, 0.38, 0.1), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (n > 0) {
    melt(smax(poly(ax, v, gargamcusFace) - 0.02, abs(n - 0.24 + 0.1 * x * x) - 0.28, 0.12), 0.03, 1);
    // Sockets, each with a ring for an eye.
    carve(egg(ax - 0.4, v - 0.38, n - 0.6, 0.27, 0.23, 0.26), 0.05, 1);
    const e = disc(ax - 0.42, v - 0.36 + 0.25 * (ax - 0.42), 0.16, 0.125);
    melt(smax(e, abs(n - 0.36) - 0.07, 0.05), 0.02, 1);
    carve(max(abs(e + 0.06) - 0.026, 0.34 - n), 0.015, 4);
    melt(tube(ax, v, n, [0.2, 0.36, 0.48, 0.04, 0.4, 0.53, 0.46, 0.05, 0.62, 0.4, 0.42, 0.045]), 0.03, 1);
    // Brows: a V from the nose up to the hairline, then round and down over the eye to the cheekbone.
    melt(tube(ax, v, n, [0.04, 0.2, 0.6, 0.12, 0.16, 0.46, 0.55, 0.11, 0.32, 0.72, 0.48, 0.11, 0.6, 0.74, 0.4, 0.09, 0.82, 0.46, 0.34, 0.06]), 0.12, 1);
    melt(tube(ax, v, n, [0.8, 0.38, 0.36, 0.06, 0.62, 0.16, 0.44, 0.08, 0.36, 0.1, 0.46, 0.06]), 0.06, 1);
    // Creases run from the nose out over the cheeks.
    if (dist() < 0.05 && v > -0.2 && v < 0.2 && ax > 0.2) swell(0.006 * sin((v + 0.5 * ax) * 30));
    // The nose: narrow bridge, wide wings, a long drooping point.
    melt(limb(x, v, n, 0, 0.34, 0.56, 0, 0.0, 0.78, 0.09, 0.18), 0.07, 1);
    melt(egg(ax - 0.19, v - 0.02, n - 0.6, 0.12, 0.13, 0.13), 0.05, 1);
    melt(limb(x, v, n, 0, 0.0, 0.8, 0, -0.32, 0.88, 0.18, 0.055), 0.05, 1);
    // Beard in upright strands, longest in the middle.
    if (v < -0.2) {
      const s = 0.07 * abs(sin(x * 14 + 4 * noise(x * 3, v * 2.2, 1, 4))) + 0.04 * noise(x * 17, v * 3, 2, 6);
      add(smax(max(disc(x, v + 0.42, 0.8, 0.64), v + 0.38), abs(n - 0.3 + 0.16 * x * x) - 0.24, 0.12) - s + 0.02, 3);
      // Mouth and a small lower lip under the moustache.
      carve(egg(x, v + 0.4, n - 0.62, 0.2, 0.1, 0.14), 0.02, 4);
      add(egg(x, v + 0.5, n - 0.55, 0.16, 0.055, 0.08), 3);
    }
    if (v < 0) {
      const t = tube(ax, v, n, [0.07, -0.26, 0.64, 0.1, 0.28, -0.33, 0.66, 0.17, 0.54, -0.41, 0.58, 0.15, 0.8, -0.24, 0.48, 0.06]);
      if (t < 0.12) add((t - 0.03 * sin((v + 0.5 * ax - 0.45 * ax * ax) * 40)) * 0.9, 2); else add(t, 2);
    }
  }
  return dist();
}, { step: 0.6 });

// --- KBK-KWK: Mummy I -------------------------------------------------------------------------------
// The first of the mummies: a plain key wound from back to front in broad bandages, one gap left open
// with two empty eyes in it and the bare bone of a nose.

// Where the seams run, back to front.
const mummyoneSeams = [0.5, -0.28, -0.62, -0.98, -1.34];

model('38bd6a41', 'KBK-KWK', 'Mummy I', 'body seam slit bone', { seam: 'body', slit: 'seam', bone: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.7, 0.2, 0, 1.04), 0);
  if (dist() > 0.3) return dist() - 0.1;
  const w = clamp((abs(y) - ax) * 4 + 0.6), d = max(0, 1.04 - z), q = y + sign(y) * d * w + (1 - w) * 0.2 * d * sin(y * 5) + (0.03 + 0.05 * d) * sin(x * 3.1 + 1) + (0.04 + 0.12 * d) * (noise(x * 3, y * 3, z * 3, 3) - 0.5);
  if (dist() < 0.12) {
    let e = 9; for (const s of mummyoneSeams) { const g = q - s - (s < -0.7 ? 0.16 : 0.05) * x * sin(s * 9); if (abs(g) < abs(e)) e = g; }
    if (w < 0.8) { const g = q + 0.0; if (abs(g) < abs(e)) e = g; }
    // Each turn laps over the one in front of it, a dark seam between.
    swell(0.06 * smooth(0, 0.06, abs(e)) - 0.045 + 0.016 * noise(x * 9, y * 9, z * 9, 5));
    if (abs(e) < 0.024 + 0.02 * w * d + 0.02 * noise(x * 4, y * 4, z * 4, 9)) paint(-1, 1);
  }
  if (z > 0.7) {
    // The gap, ragged along its lower edge.
    const g = max(abs(y - 0.12 - 0.02 * sin(x * 5)) - 0.13 - 0.02 * sin(x * 23) * (y < 0.1 ? 1 : 0.2) + 0.09 * smooth(0.45, 0.72, ax), ax - 0.72);
    carve(max(g, 0.76 - z), 0.03, 2);
    // Bone: a ridge between the eyes, two nostrils in it.
    add(egg(x, y - 0.08, z - 0.96, 0.19, 0.15, 0.13), 3);
    add(limb(x, y, z, 0, 0.24, 0.94, 0, 0.1, 1.02, 0.07, 0.09), 3);
    add(tube(ax, y, z, [0.14, 0.02, 0.92, 0.09, 0.4, -0.05, 0.92, 0.065, 0.66, -0.03, 0.88, 0.05]) + 0.03 * noise(x * 12, y * 12, z * 6, 2), 3);
    carve(egg(ax - 0.075, y - 0.02, z - 1.08, 0.05, 0.065, 0.1), 0.015, 2);
  }
  return dist();
}, { step: 0.6 });

// --- KBK-KWK: Karma Bat -----------------------------------------------------------------------------
// A bat's head thrown over the key: two deep ears, a pointed nose leaf full of holes between them, bulging
// eyes at the corners, a loop of jaw hanging in front and little feet holding on at both sides.

const karmabatLeaf = [-1, 1.02, 0.05, 1.02, 0.16, 0.66, 0.34, 0.16, 0.34, -0.1, -1, -0.1];
const karmabatHoles = [0.075, 0.74, 0.05, 0.13, 0.47, 0.085, 0.2, 0.2, 0.075];

model('68eaaa5d', 'KBK-KWK', 'Karma Bat', 'body bat eye hole', { bat: 'body', eye: 'body', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.76, 0.08, 0, 0.9), 0);
  // The hide, folded in long ridges down the sides and back.
  const h = smax(wedge(x, y, z, 0.8, 0.16, 1.1, 0.34, 0.2) - 0.05, max(-0.62 - v - 0.06 * sin(x * 17), 0.18 + 0.05 * sin(y * 13) - z), 0.05);
  add(h, 1);
  if (dist() > 0.9) return dist() - 0.7;
  if (dist() < 0.08 && material() === 1 && (ax > 0.62 || y > 0.6) && n < 0.3) swell(0.05 * sin((y * 0.8 + z * 0.55 - (ax > 0.7 ? 0 : x * 0.2)) * 22 + 2 * noise(y * 2, z * 2, 1, 3)));
  if (n > -0.3) {
    // Ears: thick shells open to the front, creased inside, each drawn up to a point.
    const p = (ax - 0.52) * 0.97 + (v - 0.55) * 0.12, q = (v - 0.55) * 0.97 - (ax - 0.52) * 0.12;
    melt(egg(p, q, n - 0.3, 0.38, 0.58, 0.3), 0.05, 1);
    melt(limb(ax, v, n, 0.5, 0.85, 0.36, 0.4, 1.24, 0.34, 0.2, 0.03), 0.08, 1);
    carve(egg(p + 0.01, q - 0.0, n - 0.6, 0.27, 0.47, 0.36), 0.04, 1);
    if (dist() < 0.05 && egg(p, q, n - 0.55, 0.28, 0.48, 0.4) < 0.02) swell(0.018 * sin(p * 26 + 3 * q));
  }
  if (n > 0) {
    // Nose leaf with two rows of holes, and the ridges that run on down into the snout.
    melt(smax(poly(ax, v, karmabatLeaf), abs(n - 0.42) - 0.22, 0.07), 0.04, 1);
    for (let i = 0; i < 9; i += 3) carve(max(disc(ax - karmabatHoles[i], v - karmabatHoles[i + 1], karmabatHoles[i + 2], karmabatHoles[i + 2] * 1.15), 0.42 - n), 0.02, 3);
    melt(tube(ax, v, n, [0.02, 1.02, 0.6, 0.05, 0.24, 0.5, 0.62, 0.055, 0.42, 0.1, 0.6, 0.07, 0.4, -0.22, 0.56, 0.07]), 0.04, 1);
    melt(egg(x, v + 0.32, n - 0.42, 0.42, 0.38, 0.24), 0.05, 1);
    melt(tube(ax, v, n, [0.04, 0.3, 0.64, 0.04, 0.1, -0.1, 0.7, 0.05, 0.25, -0.52, 0.62, 0.05]), 0.03, 1);
    carve(limb(ax, v, n, 0.2, -0.05, 0.7, 0.29, -0.32, 0.68, 0.04), 0.03, 3);
    carve(egg(ax - 0.1, v + 0.48, n - 0.66, 0.055, 0.12, 0.12), 0.02, 3);
    melt(tube(ax, v, n, [0.0, -0.68, 0.56, 0.05, 0.22, -0.64, 0.56, 0.055, 0.48, -0.5, 0.5, 0.06]), 0.03, 1);
    // Jaw: a loop of bone hanging over the plain front.
    add(hypot(rect(x, v + 0.84, 0.15, 0.15, 0.08), n - 0.46) - 0.055, 1);
    paint(max(rect(x, v + 0.84, 0.12, 0.1, 0.06), n - 0.45), 3);
    // Eyes in thick rims.
    melt(hypot(hypot(ax - 0.68, v + 0.18) - 0.25, n - 0.38) - 0.08, 0.06, 1);
    add(ball(ax - 0.68, v + 0.18, n - 0.48, 0.24), 2);
  }
  // Feet over the front corners, three toes each.
  if (y < -0.4 && z < 0.8) for (let i = -1; i < 2; i++) add(tube(ax, y, z, [0.8, -0.72, 0.68, 0.09, 0.84 + 0.1 * i, -0.92 + 0.04 * abs(i), 0.46, 0.055, 0.84 + 0.12 * i, -1.02 + 0.03 * abs(i), 0.14, 0.05]), 1);
  return dist();
}, { step: 0.6 });

// --- KBK-KWK: Dr. Witch -----------------------------------------------------------------------------
// A tall plain key with half a skull on its front: buttons crossed out for eyes, a row of thin teeth,
// ram horns rolled up at the corners and a rough crest running back over the top.

model('dc78344b', 'KBK-KWK', 'Dr. Witch', 'body skull eye crest horn hole', { skull: 'body', eye: 'body', crest: 'skull', horn: 'skull', hole: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.64, 0.05, 1.22, 0.52, 0.06), 0);
  if (n > 0.05) {
    // Forehead and cheekbones, then flaps of skin down to the corners.
    melt(smax(max(disc(x, v + 0.2, 0.88, 0.52), -0.52 - v), abs(n - 0.44 + 0.2 * x * x) - 0.2, 0.08), 0.03, 1);
    add(tube(ax, y, z, [0.72, -0.66, 0.8, 0.15, 0.82, -0.86, 0.48, 0.13, 0.95, -0.98, 0.1, 0.05]), 1);
    melt(tube(ax, v, n, [0, 0.02, 0.7, 0.06, 0.3, 0.11, 0.66, 0.07, 0.62, 0.11, 0.56, 0.07, 0.82, -0.1, 0.46, 0.06]), 0.03, 1);
    melt(tube(ax, v, n, [0, 0.17, 0.62, 0.055, 0.34, 0.25, 0.6, 0.05, 0.62, 0.24, 0.52, 0.05]), 0.03, 1);
    // Nose, and dark gaps between hanging teeth.
    carve(egg(ax - 0.08, v + 0.32, n - 0.7, 0.055, 0.14, 0.2), 0.02, 5);
    if (v < -0.36) {
      const i = round(clamp(x / 0.17, -3, 3)), t = x - i * 0.17;
      add(limb(t, v, n, 0, -0.5, 0.58 - 0.02 * i * i, 0, -0.78 + 0.03 * abs(i) - 0.05 * (i & 1), 0.6 - 0.02 * i * i, 0.066, 0.045), 1);
      paint(max(abs(v + 0.6) - 0.1, abs(x) - 0.52, n - 0.54), 5);
    }
    // Buttons for eyes, crossed.
    const u = ax - 0.46, w = v + 0.21, r = hypot(u, w);
    melt(hypot(r - 0.28, n - 0.56) - 0.055, 0.04, 1);
    add(smax(r - 0.25, abs(n - 0.56) - 0.14, 0.07), 2);
    if (r < 0.3) carve(max(min(abs(u + w), abs(u - w)) * 0.707 - 0.048, r - 0.17, 0.54 - n), 0.02, 5);
  }
  // Horns: one tight ring each, ridged all the way round.
  {
    const p = y + 0.14, q = z - 1.08, a = ax - 0.76, r = hypot(p, q), t = atan2(q, p);
    const d = hypot(r - 0.21, a - 0.02 + 0.1 * p) - 0.175;
    add(d < 0.1 ? (d - 0.024 * sin(t * 13)) * 0.85 : d, 4);
    const l = limb(ax, y, z, 0.66, -0.06, 1.33, 0.32, 0.02, 1.24, 0.17, 0.12);
    add(l < 0.1 ? (l - 0.02 * sin(ax * 34)) * 0.9 : l, 4);
    carve(egg(p, q, ax - 1.02, 0.08, 0.08, 0.3), 0.02, 5);
  }
  // Crest, as rough as bark, cut off blunt over the forehead.
  if (z > 0.8 && ax < 0.5) {
    const c = tube(x, y, z, [0, -0.1, 1.16, 0.23, 0, 0.2, 1.19, 0.21, 0.02, 0.5, 1.18, 0.18, 0.0, 0.7, 1.1, 0.15]);
    add(c < 0.12 ? c - 0.07 * (noise(x * 13, y * 5, z * 9, 7) - 0.4) : c, 3);
  }
  return dist();
}, { step: 0.6 });

// --- KBK-KWK: False Idol ----------------------------------------------------------------------------
// A bull's head draped over a tall key: tufts of hair and curled horns on top, two heavy eyes at the
// sides, a third looking out above a snout bound round and round with wrinkles.

model('cbf78641', 'KBK-KWK', 'False Idol', 'body head eye hole', { head: 'body', eye: 'head', hole: 'head' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Key with an upright rim round the foot.
  add(cap(x, y, z - 0.1, 0.62, 0.06, 0, 1.04), 0);
  add(box(x, y, z - 0.1, 0.99, 0.99, 0.12, 0.09), 0);
  if (n > -0.35) {
    // Forehead: matted hair hanging in tufts all round the edge.
    const e = egg(x, v - 0.42, n - 0.36, 0.74 + 0.05 * sin(v * 26), 0.62, 0.42);
    melt(e, 0.02, 1);
    if (dist() < 0.1 && v > 0.12) swell(0.045 * abs(sin(x * 17 + 5 * noise(x * 3, v * 3, 1, 4))) + 0.07 * noise(x * 11, v * 5, n * 5, 7) - 0.055);
    // Holes among the hair.
    carve(egg(ax - 0.17, v - 0.42, n - 0.82, 0.05, 0.06, 0.12), 0.02, 3);
    carve(egg(ax - 0.3, v - 0.62, n - 0.74, 0.045, 0.05, 0.12), 0.02, 3);
    // Ears and horns rolled up at the back corners.
    add(tube(ax, v, n, [0.44, 0.8, 0.46, 0.13, 0.62, 0.74, 0.54, 0.13, 0.76, 0.84, 0.5, 0.11, 0.74, 0.98, 0.42, 0.08, 0.64, 0.98, 0.42, 0.05]), 1);
    melt(tube(ax, v, n, [0.62, 0.42, 0.44, 0.12, 0.78, 0.52, 0.38, 0.11, 0.84, 0.66, 0.36, 0.05]), 0.04, 1);
    // Tufts under the eyes.
    add(min(limb(ax, v, n, 0.6, 0.02, 0.44, 0.68, -0.24, 0.42, 0.1, 0.015), limb(ax, v, n, 0.74, 0.1, 0.36, 0.86, -0.12, 0.34, 0.09, 0.015), limb(ax, v, n, 0.48, 0.0, 0.5, 0.52, -0.2, 0.5, 0.08, 0.015)), 1);
  }
  if (n > 0) {
    // Side eyes between fat lids.
    melt(egg(ax - 0.62, v - 0.17, n - 0.5, 0.25, 0.22, 0.21), 0.04, 1);
    carve(egg(ax - 0.63, v - 0.15, n - 0.72, 0.21, 0.145, 0.16), 0.02, 3);
    add(ball(ax - 0.63, v - 0.15, n - 0.6, 0.145), 2);
    if (material() === 2 && abs(v - 0.13) < 0.018) carve(0.7 - n - 0.02, 0.01, 3);
    // The snout, wound in wrinkles that sag in the middle.
    const s = max(egg(x, v + 0.28, n - 0.5, 0.57, 0.54, 0.42), -9);
    add(s < 0.12 && v > -0.66 ? s - 0.03 * sin((v + 0.2 * x * x + 0.12 * (noise(x * 3, v * 3, 1, 9) - 0.5)) * 40) - 0.07 * (noise(x * 3, v * 15 + 2 * x, 1, 6) - 0.3) : s, 1);
    // Third eye.
    melt(egg(x, v - 0.25, n - 0.74, 0.24, 0.17, 0.13), 0.03, 1);
    carve(egg(x, v - 0.25, n - 0.9, 0.17, 0.11, 0.12), 0.02, 3);
    add(ball(x, v - 0.25, n - 0.77, 0.1), 2);
    carve(ball(x, v - 0.25, n - 0.88, 0.035), 0.01, 3);
    // A pig's nose at the end: two slanting nostrils and a cleft.
    melt(egg(x, v + 0.76, n - 0.6, 0.41, 0.23, 0.32), 0.03, 1);
    carve(limb(ax, v, n, 0.12, -0.84, 0.94, 0.24, -0.7, 0.88, 0.055, 0.075), 0.03, 3);
    carve(max(abs(x) - 0.018, abs(v + 0.88) - 0.1, 0.72 - n), 0.03, 3);
  }
  return dist();
}, { step: 0.6 });

// --- KUG: Greaseboy v2 ------------------------------------------------------------------------------
// A hide stretched over a key: the back corners pulled up into ears, two round lenses in thick rings, long
// folds down the sides and a hem in small torn scallops along the front.

const greaseboytwoFold = (a, b, k, s) => { const f = noise(a * k, b * k, 3, s); return 1 - min(1, abs(f - 0.5) * 6); };

model('5182c875', 'KUG', 'Greaseboy v2', 'body skirt eye rim', { skirt: 'body', eye: 'body', rim: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(max(cap(x, y, z, 0.74, 0.05, 0, 0.92) + 0.03, -z), 1);
  if (dist() > 0.5) return dist() - 0.25;
  // The hide, cut away in front below the scalloped hem.
  const f = (x * 5.5 + 20 + 1.4 * noise(x * 3, 1, 1, 11)) % 1, hem = 0.1 * abs(f - 0.5) + 0.06 * noise(x * 5, 2, 3, 13);
  const hide = cap(x, y, z, 0.8, 0.07, 0.04, 1.02) - 0.005, gap = max(y + 0.5, z - 0.8 + hem, ax - 0.97 + 0.18 * z);
  add(smax(hide, -gap, 0.03), 0);
  if (y < -0.4 && dist() < 0.15) melt(hypot(gap, hide) - 0.03, 0.03, 0);
  // Back corners up in points, front corners just pinched.
  melt(limb(ax, y, z, 0.62, 0.62, 0.94, 0.84, 0.86, 1.2, 0.17, 0.03), 0.12, 0);
  melt(limb(ax, y, z, 0.68, -0.56, 0.92, 0.84, -0.72, 0.98, 0.1, 0.03), 0.1, 0);
  // A soft roll along the back edge from ear to ear.
  melt(limb(ax, y, z, 0, 0.68, 0.98, 0.7, 0.74, 1.04, 0.09, 0.1), 0.1, 0);
  if (z > 0.8) {
    const e = hypot(ax - 0.29, y - 0.23);
    melt(hypot(e - 0.265, z - 1.0) - 0.055, 0.03, 3);
    carve(max(e - 0.225, 0.95 - z), 0.02, 3);
    add(max(e - 0.23, abs(z - 0.94) - 0.03), 2);
  }
  if (dist() < 0.06 && material() === 0) {
    const top = z > 0.92, u = top ? x * 0.8 - y * 0.6 : ax > abs(y) ? y : x, w = top ? (y * 0.8 + x * 0.6) * 0.5 : z * 0.5 - u * 0.6, e = smooth(0.3, 0.5, hypot(ax - 0.29, y - 0.23)) * (y > 0.1 && top ? 0.4 : 1);
    swell((0.055 * greaseboytwoFold(u, w, 2, 5) - 0.02) * (top ? e : 1));
  }
  return dist();
}, { step: 0.6 });

// --- KUG: The Sorting Cap ---------------------------------------------------------------------------
// A plain key wearing a crumpled wizard's hat on its back corner, the tip flopped over to one side.

model('503e9a49', 'KUG', 'The Sorting Cap', 'body top hat band', { top: 'body', hat: 'body', band: 'hat' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.04, 1.02), 0);
  paint(0.78 - z, 1);
  // The hat stands on the corner, tipped outwards.
  const X = (x - 0.4) / 0.93, Y = (y - 0.42) / 0.93, Q = (z - 1.05) / 0.93, a = X * 0.9 - Q * 0.36, c = Q * 0.9 + X * 0.36, b = Y * 0.95 - c * 0.2, h = c * 0.95 + Y * 0.2;
  if (hypot(a, b, h - 0.3) < 1.1) {
    const t = atan2(b, a), r = hypot(a, b), wave = 0.055 * sin(t * 3 + 0.6) + 0.035 * sin(t * 7 + 2), rim = 0.55 + 0.05 * sin(t * 5 + 1) + 0.02 * sin(t * 13);
    // Brim, drooping and curled in waves.
    add(smax(r - rim, abs(h - 0.02 - wave + 0.22 * r * r) - 0.055, 0.06) * 0.75, 2);
    // Crown in sagging folds, narrowing fast, then the bent tip.
    const k = tube(a, b, h, [0, 0, 0.02, 0.37, 0.02, 0.02, 0.3, 0.27, 0.08, 0.03, 0.52, 0.19, 0.21, 0.02, 0.69, 0.14, 0.36, -0.04, 0.69, 0.09, 0.5, -0.1, 0.63, 0.035]);
    melt((k < 0.1 ? k - 0.022 * sin(h * 26 + 4 * a + 2 * noise(a * 4, b * 4, h * 4, 3)) : k) * 0.92, 0.06, 2);
    if (material() === 2) paint(max(abs(h - 0.2 - 0.05 * sin(t + 1)) - 0.045, r - 0.42), 3);
  }
  return dist();
}, { step: 0.6 });

// --- KUG: Monarch v1 --------------------------------------------------------------------------------
// The first Monarch: a low plain key, a three-pointed crown lying flat on it askew and a wrinkled eyeball
// sunk to its middle just below.

const monarchoneCrown = [-0.42, -0.22, 0.42, -0.22, 0.47, 0.1, 0.52, 0.42, 0.36, 0.34, 0.28, 0.14, 0.17, 0.12, 0.1, 0.22, 0.03, 0.4, -0.08, 0.28, -0.13, 0.14, -0.25, 0.12, -0.33, 0.24, -0.46, 0.46, -0.5, 0.1];

model('b44e7cba', 'KUG', 'Monarch v1', 'body top crown lid eye', { top: 'body', crown: 'body', lid: 'body', eye: 'lid' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.05, 0.03, 0.98), 0);
  paint(0.955 - z, 1);
  if (z > 0.75) {
    // Crown, tilted to the left, its foot bent round the eye.
    const p = ((x + 0.13) * 0.95 + (y - 0.29) * 0.3) * 0.93, q = ((y - 0.29) * 0.95 - (x + 0.13) * 0.3) * 0.93;
    if (hypot(p, q) < 0.9) {
      const d = poly(p, q + 0.18 * p * p, monarchoneCrown);
      add(slab(d, z, 0.85, 1.1, 0.05), 2);
      if (dist() < 0.06 && material() === 2) carve(max(abs(d + 0.075) - 0.018, 1.07 - z), 0.03, 2);
    }
    const X = x - 0.1, Y = y + 0.25, Q = z - 0.98, r = hypot(X, Y, Q);
    carve(r - 0.42, 0.02);
    if (r < 0.6) {
      // Eyelids in folds that meet at both corners, the eye slightly open.
      const w = Y * 0.8 + Q * 0.6, u = X * 0.95 + w * 0.3, s = w * 0.95 - X * 0.3, m = Q * 0.8 - Y * 0.6, e = max(disc(u, s - 0.02, 0.28, 0.155), -m);
      add(r - 0.34, 4);
      const k = (s - 0.02) / max(0.16, sqrt(max(0, 0.3 - u * u * 1.7)));
      add(smax(r - 0.375 - (r < 0.44 ? 0.02 * sin(k * 15 + 1.5 + sign(s)) : 0), -e, 0.04), 3);
    }
  }
  return dist();
}, { step: 0.6 });

// --- KUG: Acid Blank --------------------------------------------------------------------------------
// A plain key with a square of blotting paper cast under its clear top.

model('5ac3b6c5', 'KUG', 'Acid Blank', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.05, 1.0), 0);
  return dist();
}, { step: 0.8 });

// --- Lividity: MAL-Fn -------------------------------------------------------------------------------
// A rounded block of a head, skinned and furious: swollen brows hanging over slanted eyes, no nose, a square
// mouth of bare teeth, and cheeks torn open so that more teeth show between the sinews.

model('93522048', 'Lividity', 'MAL-Fn', 'body brow eye tooth lip hole tongue', { brow: 'body', lip: 'body', tongue: 'hole' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.2, 0.36, 0.24), 0);
  if (dist() > 0.5) return dist() - 0.25;
  // Cheeks: slots in the sides with teeth behind, sinews left standing.
  if (ax > 0.5 && z > 0.05 && z < 1.1) {
    const g = every(y + 0.34, 3, 0.3);
    carve(max(rect(g, z - 0.5, 0.095, 0.28, 0.08), 0.74 - ax), 0.03, 5);
    add(max(box(ax - 0.67, every(y + 0.34, 7, 0.13), abs(z - 0.5) - 0.17, 0.08, 0.058, 0.1, 0.03), abs(y + 0.34) - 0.42), 3);
  }
  if (n > 0) {
    // Swollen brows with a cleft between them, dry paint on their crests.
    melt(egg(ax - 0.47, v - 0.78, n - 0.34, 0.42, 0.2, 0.2), 0.08, 0);
    if (material() === 0) paint(egg(ax - 0.47, v - 0.86 + 0.05 * sin(x * 9), n - 0.5, 0.36, 0.13, 0.3), 1);
    if (v > 0.4) carve(limb(x, v, n, 0, 0.55, 0.56, 0, 1.0, 0.44, 0.05), 0.08, 0);
    // Eyes slanting down to the nose under the overhang.
    const p = (ax - 0.45) * 0.95 + (v - 0.44) * 0.3, q = (v - 0.44) * 0.95 - (ax - 0.45) * 0.3;
    carve(egg(p, q, n - 0.54, 0.29, 0.15, 0.26), 0.03, 5);
    add(egg(p, q, n - 0.39, 0.24, 0.125, 0.08), 2);
    if (abs(p) < 0.045 && material() === 2) paint(q * q - 0.006, 5);
    melt(limb(ax, v, n, 0.13, 0.5, 0.54, 0.74, 0.72, 0.42, 0.06, 0.075), 0.04, 0);
    melt(limb(ax, v, n, 0.24, 0.25, 0.44, 0.7, 0.42, 0.36, 0.055, 0.05), 0.04, 0);
    // What is left of the nose.
    melt(egg(x, v - 0.22, n - 0.42, 0.18, 0.2, 0.16), 0.06, 0);
    carve(limb(ax, v, n, 0.07, 0.28, 0.6, 0.11, 0.13, 0.6, 0.05, 0.065), 0.02, 5);
    // Mouth: a square frame, two rows of teeth pulled apart.
    const m = rect(x, v + 0.42, 0.44, 0.38, 0.12);
    carve(max(m, 0.3 - n), 0.03, 5);
    melt(hypot(m - 0.04, n - 0.44) - 0.075, 0.05, 0);
    add(max(hypot(m + 0.02, n - 0.5) - 0.045, 0.2 - abs(v + 0.42)), 4);
    const t = every(x, 5, 0.16);
    add(box(t, v + 0.21, n - 0.44, 0.076, 0.12, 0.1, 0.035), 3);
    add(box(t, v + 0.65, n - 0.44, 0.076, 0.1, 0.1, 0.035), 3);
    add(egg(x, v + 0.47, n - 0.36, 0.2, 0.06, 0.1), 6);
    // Sinews from the cheekbones to the jaw.
    if (dist() < 0.05 && material() === 0 && ax > 0.52 && v < 0.3) swell(0.016 * sin(ax * 40 + 2 * noise(x * 3, v * 3, 1, 3)));
  }
  return dist();
}, { step: 0.6, defaults: { hole: '#1c1719', tooth: '#f1efec', eye: '#1c1719' } });

// --- Lividity: Baby Shriiek -----------------------------------------------------------------------------
// The wailing face cast inside a plain key: two eyes that have run down a small square top, and a wide gape in the front.

const babyShriiekEyes = (a, b) => min(limb(a, b, 0, 0.22, 0.3, 0, 0.19, 0.04, 0, 0.17, 0.065), limb(a, b, 0, 0.19, 0.04, 0, 0.2, -0.25, 0, 0.065, 0.125));

model('fc3cc8bb', 'Lividity', 'Baby Shriiek', 'body plate socket gape', { plate: 'body', socket: 'plate', gape: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.64, 0.05, 0, 1.24), 0);
  if (dist() < 0.15) {
    if (z > 1.0) {
      paint(max(rect(x, y - 0.04, 0.58, 0.57, 0.14), 1.14 - z), 1);
      raise(abs(rect(x, y - 0.04, 0.59, 0.58, 0.14)) - 0.012, 0.02, 1, 0.02);
      sink(babyShriiekEyes(ax, y - 0.02), 0.065, 2, 0.04);
    }
    // The gape: an arch in the front, under a rolled upper lip.
    if (y < -0.4) {
      const g = smax(smax(ax - 0.72 + 0.12 * z, z - 0.66 + 0.42 * x * x, 0.2), 0.1 - z, 0.06);
      sink(g, 0.032, 3, 0.12);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Lividity: LivBean (DE --------------------------------------------------------------------------------
// A plump square bean with two ringed horns, small oval eyes, a cat's upper lip and stubby arms.

model('57da426a', 'Lividity', 'LivBean (DE', 'body horn hornr tip tipr eye eyer cheek cheekr hand mouth', {
  horn: 'body', hornr: 'horn', tip: 'horn', tipr: 'tip', eyer: 'eye', cheek: 'eye', cheekr: 'cheek', hand: 'body', mouth: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, R = x > 0 ? 1 : 0;
  begin();
  add(smax(box(x, v + 0.03, n + 0.08, 0.95, 0.99, 0.6, 0.44) - 0.05 * clamp(1 - x * x - v * v), abs(y) - 1.02, 0.12), 0);
  if (dist() > 0.8) return dist() - 0.5;
  // Horns, wound in a few thick turns to a blunt point.
  if (v > 0.2) {
    const t = clamp(((ax - 0.62) * 0.25 + (v - 0.68) * 0.4 + (n - 0.34) * 0.06) / 0.2261, 0, 1);
    add(limb(ax, v, n, 0.62, 0.68, 0.34, 0.87, 1.08, 0.4, 0.28, 0.08) - 0.024 * sin(t * 19 + atan2(n - 0.25, ax - 0.7)), t > 0.5 ? 3 + R : 1 + R);
  }
  if (n > 0) {
    // Upper lip in two lobes with the open mouth under it.
    melt(egg(ax - 0.15, v - 0.24, n - 0.59, 0.19, 0.115, 0.12), 0.04, 0);
    carve(egg(x, v - 0.06, n - 0.68, 0.16, 0.13, 0.18), 0.02, 10);
    melt(egg(x, v + 0.09, n - 0.54, 0.14, 0.05, 0.06), 0.04, 0);
    sink(max(abs(disc(ax - 0.15, v - 0.25, 0.2, 0.14)) - 0.022, v - 0.22), 0.05, 10, 0.02);
    melt(limb(ax, v, n, 0.76, -0.12, 0.35, 0.5, -0.52, 0.43, 0.17, 0.19), 0.03, 0);
    if (dist() < 0.05) paint(disc(ax - 0.48, v + 0.52, 0.16, 0.15), 9);
    raise(disc(ax - 0.43, v - 0.34, 0.085, 0.15), 0.035, 5 + R);
    raise(disc(ax - 0.65, v - 0.1, 0.095, 0.062), 0.03, 7 + R);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Lividity: Liiterbox ----------------------------------------------------------------------------------
// A cat curled up in a square box, wearing its own skull: melted eye holes, a split nose and two blunt fangs.

const LIITERBOX_MASK = [0, 0.8, 0.34, 0.79, 0.5, 0.84, 0.76, 1.04, 0.88, 0.96, 0.85, 0.5, 0.78, 0.24, 0.9, 0.0, 0.78, -0.2, 0.64, -0.36, 0.6, -0.62, 0.42, -0.74, 0, -0.68];
const LIITERBOX_HIND = [0.98, -0.02, 0.06, 0.16, 1.0, -0.4, 0.2, 0.2, 0.8, -0.66, 0.36, 0.2, 0.5, -0.8, 0.36, 0.15];
const LIITERBOX_ARM = [-0.94, 0.72, 0.0, 0.13, -1.03, 0.4, 0.12, 0.16, -0.94, 0.06, 0.22, 0.14];
const LIITERBOX_TAIL = [1.06, 0.86, 0.1, 0.1, 1.0, 0.56, 0.3, 0.1, 0.84, 0.36, 0.42, 0.1, 0.78, 0.18, 0.46, 0.1, 0.88, 0.07, 0.44, 0.1, 1.02, 0.14, 0.34, 0.1, 1.06, 0.3, 0.2, 0.09];
const liiterboxEyes = (a, v) => min(limb(a, v, 0, 0.29, 0.5, 0, 0.27, 0.2, 0, 0.18, 0.06), limb(a, v, 0, 0.27, 0.2, 0, 0.31, -0.05, 0, 0.06, 0.12));

model('71831ffc', 'Lividity', 'Liiterbox', 'body face socket nose tooth limb toe', { face: 'body', socket: 'face', nose: 'face', tooth: 'body', limb: 'body', toe: 'limb' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.1, 1.12, 0.08, 0.1), 0);
  if (dist() > 0.9) return dist() - 0.55;
  // Toes rolled up at the front corner.
  if (z < 0.5 && x > 0.6) add(min(ring(y + 0.76, z - 0.24, x - 0.93, 0.085, 0.05), ring(y + 0.5, z - 0.26, x - 0.93, 0.085, 0.05)), 6);
  if (n > -0.5) {
    add(tube(ax, v, n, LIITERBOX_HIND), 5);
    if (x < 0) add(tube(x, v, n, LIITERBOX_ARM), 5); else add(tube(x, v, n, LIITERBOX_TAIL), 5);
    if (v < 0) sink(max(abs(hypot(ax - 0.78, v + 0.56) - 0.1) - 0.02, v + 0.5), 0.05, 5, 0.03);
    // The skull: high between the eyes, hollow in the cheeks, pushed out over the fangs.
    const f = poly(ax, v, LIITERBOX_MASK) - 0.03;
    if (f < 0.4) {
      const top = 0.46 - 0.16 * x * x + 0.12 * smooth(-0.1, -0.5, v) + 0.1 * smooth(0.4, 0.9, ax * 0.6 + v * 0.4);
      melt(smax(f, max(n - top, -0.1 - n), 0.12), 0.02, 1);
      if (n > 0.1) {
        melt(limb(x, v, n, 0, 0.5, 0.42, 0, 0.0, 0.47, 0.09, 0.08), 0.14, 1);
        carve(egg(ax - 0.62, v + 0.0, n - 0.62, 0.14, 0.24, 0.18), 0.12, 1);
        const e = liiterboxEyes(ax, v);
        raise(abs(e - 0.035) - 0.02, 0.02, 1, 0.05);
        sink(e, 0.13, 2, 0.05);
        sink(limb(ax, v, 0, 0.015, -0.08, 0, 0.065, -0.21, 0, 0.04, 0.05), 0.12, 3, 0.03);
        // Ears dished on the inside.
        carve(limb(ax, v, n, 0.66, 0.76, 0.6, 0.76, 0.9, 0.62, 0.07, 0.03), 0.05, 1);
        add(limb(ax, v, n, 0.27, -0.66, 0.48, 0.27, -0.92, 0.52, 0.11, 0.08), 4);
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- SM caps: Doll ------------------------------------------------------------------------------------------
// A ventriloquist's doll peeping over its own fingers: goggle eyes, a ball nose, a hinged jaw, and a hood strapped
// over a ribbed cap with a flower on the strap.

const dollBrim = (x) => 0.44 - 0.3 * x * x;
const DOLL_FINGERS = [[0.93, -0.47], [0.85, -0.65], [0.71, -0.81], [0.54, -0.93]];

model('99200ab1', 'SM caps', 'Doll', 'body beanie strap star gem face eye pupil nose jaw finger nail pom mouth', {
  beanie: 'body', strap: 'beanie', star: 'body', gem: 'pupil', face: 'body', jaw: 'face', finger: 'body', nail: 'finger', pom: 'strap', nose: 'pupil', mouth: 'face',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.14, 0.88, 0.86, 0.16, 0.08), 0);
  if (dist() > 1.4) return dist() - 1.1;
  // The ribbed cap behind, then the hood with its ear flaps.
  add(smax(egg(x, v - 0.12, n + 0.26, 0.94, 1.02, 0.84) - 0.02 * sin(x * 44), 0.55 - v, 0.04), 1);
  const lip = dollBrim(x), vc = lip + 0.38;
  add(smax(egg(x, v - 0.02, n + 0.02, 1.03, 0.94, 0.72), max(lip - v, v - lip - 0.6), 0.06), 0);
  add(egg(ax - 0.97, v + 0.14, n - 0.02, 0.12, 0.33, 0.27), 0);
  if (n > -0.5) {
    add(egg(x, v + 0.12, n + 0.06, 0.98, 0.95, 0.72), 5);
    if (n > 0) {
      if (v > 0.2) {
        raise(rect(x + 0.4, v - vc, 0.9, 0.205, 0.19), 0.06, 2, 0.04);
        const p = x - 0.02, q = v - vc, a = atan2(p, q);
        if (abs(p) < 0.4 && abs(q) < 0.4) {
          raise(hypot(p, q) - 0.17 - 0.06 * cos(a * 5), 0.06, 3, 0.03);
          raise(hypot(p, q) - 0.075, 0.05, 4, 0.03);
        }
        carve(ball(x - 0.62, v - 0.62, n - 0.56, 0.06), 0.03, 0);
        carve(ball(x - 0.74, v - 0.5, n - 0.46, 0.05), 0.03, 0);
      }
      if (v < 0.5) {
        raise(disc(ax - 0.53, v + 0.1, 0.235), 0.08, 6, 0.06);
        raise(disc(ax - 0.53, v + 0.1, 0.115), 0.03, 7, 0.03);
        add(egg(x, v + 0.19, n - 0.64, 0.165, 0.155, 0.16), 8);
        sink(min(line(x, v, 0, -0.34, 0, -0.44, 0.022), line(ax, v, 0, -0.43, 0.22, -0.52, 0.026)), 0.05, 13, 0.02);
        sink(poly(ax, v, [0, -0.44, 0.15, -0.53, 0.13, -0.62, 0, -0.62]), 0.1, 13, 0.02);
        const j = rect(x, v + 0.87, 0.22 + 0.06 * (v + 0.87), 0.27, 0.1);
        sink(abs(j - 0.02) - 0.02, 0.05, 5, 0.03);
        raise(j, 0.05, 9, 0.04);
      }
    }
    // The cap's double pompom.
    add(min(ring(x - 0.66, v - 1.04, n - 0.14, 0.1, 0.062), ring(x - 0.9, v - 0.92, n - 0.14, 0.1, 0.062)), 12);
    // Four fingers a side, hooked over the edge of the face.
    if (v < 0 && ax > 0.3) for (let i = 0; i < 4; i++) {
      const p = DOLL_FINGERS[i][0], q = DOLL_FINGERS[i][1];
      add(min(ball(ax - p * 0.93, v - q * 0.93, n - 0.4, 0.115), limb(ax, v, n, p * 1.03, q * 1.03, 0.36, p * 1.12, q * 1.12, 0.24, 0.115, 0.11)), hypot(ax, v) < 1.07 ? 11 : 10);
    }
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#f4f2ee', pupil: '#17151a' } });

// --- SM caps: Toad Li ---------------------------------------------------------------------------------------
// A tiger hauling its own jaws open with both fists; inside, the doll's face with a rag wound over its eyes.

const TOADLI_ARM = [0.72, 0.34, 0.26, 0.2, 0.88, 0.06, 0.32, 0.27, 0.88, -0.26, 0.4, 0.2];
const TOADLI_ROLL = [0.82, -0.62, 0.34, 0.12, 0.5, -0.82, 0.46, 0.165, 0.14, -0.92, 0.48, 0.12];
const TOADLI_CHIN = [0.92, -0.66, 0.16, 0.16, 0.6, -0.98, 0.3, 0.14, 0, -1.08, 0.36, 0.14];

model('f0496a6b', 'SM caps', 'Toad Li', 'body ear eye nose tooth wrap roll face button patch', { ear: 'body', button: 'nose', roll: 'wrap', patch: 'nose', face: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.22, 1.2, 0.05, 0.2), 0);
  if (dist() > 1.0) return dist() - 0.7;
  if (n > -0.6) {
    // The head, and a muzzle pushed out over the teeth.
    melt(box(x, v - 0.42, n - 0.08, 0.84, 0.46, 0.46, 0.34), 0.05, 0);
    melt(egg(x, v - 0.16, n - 0.5, 0.56, 0.2, 0.2), 0.12, 0);
    if (v > 0.4) {
      add(egg(ax - 0.76, v - 0.84, n - 0.12, 0.28, 0.27, 0.22), 1);
      carve(ball(ax - 0.76, v - 0.86, n - 0.38, 0.15), 0.05, 1);
      add(ball(ax - 0.76, v - 0.85, n - 0.26, 0.085), 2);
    }
    if (n > 0 && v < 0.1) {
      carve(egg(x, v + 0.46, n - 0.66, 0.68, 0.46, 0.5), 0.05, 5);
      // The doll: nose and mouth below the rag.
      add(egg(x, v + 0.58, n - 0.12, 0.57, 0.43, 0.4), 7);
      if (dist() < 0.12) {
        const b = v + 0.36 + 0.35 * x * x - 0.08 * x;
        if (b > 0) { paint(-1, 5); swell(0.035 + 0.02 * sin((v - 0.14 * x) * 46)); }
        const c = line(x, v, -0.62, -0.62, 0.1, -0.3, 0.05);
        raise(c, 0.05, 5, 0.03);
      }
      add(egg(x - 0.01, v + 0.47, n - 0.56, 0.12, 0.09, 0.1), 8);
    }
    // Arms and fists, the fingers folded in round the corners of the mouth.
    if (v < 0.7) {
      melt(tube(ax, v, n, TOADLI_ARM), 0.06, 0);
      if (v < 0 && n > 0) {
        const q = v + 0.44;
        add(limb(ax, every(q, 3, 0.115), n, 0.9, 0, 0.48, 0.66, 0, 0.58, 0.085, 0.07), 0);
      }
    }
    if (n > 0) {
      // The lower lip with a thick rolled rag lying in it and small teeth between.
      if (v < -0.3) {
        add(tube(ax, v, n, TOADLI_CHIN), 0);
        add(limb(every(x, 3, 0.2), v, n, 0, -1.05, 0.48, 0, -0.95, 0.58, 0.085, 0.06), 4);
        add(tube(ax, v, n, TOADLI_ROLL) - 0.016 * sin((ax * 0.85 - v * 0.5) * 44), 6);
      }
      if (v < 0.2) {
        add(limb(ax, v, n, 0.62, -0.02, 0.56, 0.62, -0.36, 0.68, 0.125, 0.02), 4);
        add(limb(every(x, 3, 0.31), v, n, 0, 0.0, 0.62, 0, -0.17, 0.69, 0.125, 0.025), 4);
      }
      // Heavy brows over slanting eyes, a broad nose.
      if (v > 0) {
        melt(limb(ax, v, n, 0.2, 0.44, 0.54, 0.62, 0.62, 0.46, 0.09, 0.09), 0.08, 0);
        melt(limb(x, v, n, 0, 0.62, 0.48, 0, 0.36, 0.6, 0.1, 0.12), 0.1, 0);
        const p = ax - 0.46, q = v - 0.42, s = q * 0.9 - p * 0.43, t = p * 0.9 + q * 0.43;
        sink(disc(t, s, 0.17, 0.1), 0.04, 0, 0.05);
        raise(disc(t, s, 0.145, 0.08), 0.05, 2, 0.04);
        if (ax < 0.5) for (let i = 0; i < 2; i++) sink(line(ax, v, 0.08, 0.72 + i * 0.13, 0.3, 0.8 + i * 0.12, 0.02), 0.04, 0, 0.04);
        add(min(egg(x, v - 0.33, n - 0.7, 0.2, 0.085, 0.11), egg(ax - 0.13, v - 0.29, n - 0.69, 0.1, 0.075, 0.1)), 3);
        carve(egg(ax - 0.09, v - 0.25, n - 0.8, 0.045, 0.035, 0.08), 0.02, 3);
      }
    }
    // A stitched patch on one arm.
    if (x > 0.6 && dist() < 0.1) { const p = v + 0.1, q = n - 0.34; raise(min(rect(p, q, 0.2, 0.085, 0.06), rect(p, q, 0.085, 0.2, 0.06)), 0.05, 9, 0.03); }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#17151a', nose: '#17151a', tooth: '#f6f4ee', wrap: '#8a8c90' } });

// --- SM caps: Fulu ------------------------------------------------------------------------------------------
// A glossy bottle gourd lying on a plain key, a cord knotted round its waist and a curl of vine at the neck.

const FULU_ROPE = [-0.46, -0.16, 1.2, 0.075, -0.29, -0.1, 1.31, 0.075, -0.06, 0.0, 1.35, 0.078, 0.14, 0.1, 1.3, 0.075, 0.27, 0.18, 1.16, 0.07];
const FULU_CURL = [-0.42, 0.56, 1.24, 0.05, -0.38, 0.74, 1.26, 0.07, -0.26, 0.85, 1.27, 0.08, -0.11, 0.82, 1.26, 0.08, -0.07, 0.7, 1.24, 0.065];
const FULU_TAIL = [-0.56, -0.12, -0.42, -0.16, -0.37, -0.36, -0.38, -0.64, -0.5, -0.57, -0.6, -0.63, -0.67, -0.52, -0.85, -0.42, -0.65, -0.35];

model('46f34c5c', 'SM caps', 'Fulu', 'body gourd cord vine stem', { cord: 'gourd', vine: 'gourd' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.03, 1.12), 0);
  if (z > 0.9) {
    const p = x * 0.66 - y * 0.75, q = x * 0.75 + y * 0.66;
    add(egg(p - 0.34, q + 0.07, z - 1.13, 0.46, 0.47, 0.3), 1);
    melt(egg(x + 0.2, y - 0.24, z - 1.17, 0.33, 0.32, 0.29), 0.05, 1);
    melt(limb(x, y, z, -0.3, 0.38, 1.2, -0.42, 0.54, 1.22, 0.13, 0.09), 0.08, 1);
    add(ball(x + 0.44, y - 0.56, z - 1.22, 0.115), 1);
    add(limb(x, y, z, -0.48, 0.58, 1.24, -0.7, 0.64, 1.26, 0.06, 0.05), 4);
    const w = (x * 0.8 + y * 0.45) * 40 + z * 14;
    add(tube(x, y, z, FULU_ROPE) - 0.012 * sin(w), 2);
    add(ball(x + 0.5, y + 0.14, z - 1.2, 0.12), 2);
    add(slab(poly(x, y, FULU_TAIL) - 0.02, z, 1.05, 1.19 - 0.05 * sin((x + 0.55) * 14), 0.06), 2);
    add(tube(x, y, z, FULU_CURL), 3);
  }
  return dist();
}, { step: 0.7, defaults: { stem: '#5a3424' } });

// --- SM caps: Egg Supreman ----------------------------------------------------------------------------------
// A square-jawed man with a tight curly head, eggs for eyes, a hero's fin down the brow, a moustache and a cigarette.

const EGGSUP_FIN = [0, 0.1, 0.62, 0.05, 0, 0.42, 0.68, 0.075, 0, 0.76, 0.68, 0.1, 0.0, 1.02, 0.5, 0.1];
const EGGSUP_BROW = [0.1, 0.2, 0.58, 0.05, 0.28, 0.33, 0.6, 0.09, 0.5, 0.3, 0.54, 0.09, 0.68, 0.12, 0.46, 0.055];
const EGGSUP_LIP = [-0.44, -0.6, 0.52, 0.045, -0.33, -0.45, 0.58, 0.07, -0.05, -0.38, 0.63, 0.08, 0.19, -0.44, 0.61, 0.08, 0.32, -0.64, 0.55, 0.05];
const EGGSUP_BEARD = [-0.42, -0.88, 0.46, 0.065, -0.22, -0.97, 0.47, 0.085, 0.1, -0.98, 0.47, 0.085, 0.32, -0.87, 0.47, 0.065];

model('96464cbb', 'SM caps', 'Egg Supreman', 'body hair fin eye brow beard nose jaw tooth cigarette mouth', { brow: 'hair', beard: 'brow', nose: 'body', jaw: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const head = smax(box(x, v + 0.02, n + 0.1, 0.94 - 0.05 * v, 1.06, 0.64, 0.46), abs(y) - 1.02, 0.12);
  add(head, 0);
  if (dist() > 0.7) return dist() - 0.4;
  // Ears, then the hair: a thick cap of small curls round the whole back of the head.
  add(egg(ax - 0.97, v + 0.1, n - 0.1, 0.13, 0.2, 0.15), 0);
  carve(egg(ax - 1.06, v + 0.09, n - 0.16, 0.06, 0.11, 0.07), 0.03, 0);
  if (n > 0) paint(v + 0.3 + 0.35 * smooth(0.2, 0.5, ax), 7);
  const line2 = max(-rect(x, v + 0.34, 0.88, 1.05, 0.36), lerp(-0.55, 0.12, smooth(-0.14, 0.06, n)) - v);
  const h = smax(head - 0.075, line2, 0.05);
  if (h < 0.1) add(h - 0.05 * abs(sin(x * 15 + 3 * noise(x * 5, v * 5, n * 5, 2)) * sin(v * 15 + 3 * noise(x * 5, v * 5, n * 5, 8)) * 1.3) * (0.4 + noise(x * 9, v * 9, n * 9, 5)), 1); else add(h - 0.03, 1);
  if (n > 0.1) {
    // Worry lines, cheek folds.
    if (v > 0.3 && v < 0.6 && ax > 0.12 && ax < 0.5) sink(abs(every(v - 0.44, 2, 0.09) + 0.05 * ax) - 0.012, 0.025, 0, 0.03);
    sink(line(ax, v, 0.34, -0.3, 0.56, -0.64, 0.03), 0.04, material(), 0.08);
    add(egg(ax - 0.36, v - 0.02, n - 0.5, 0.275, 0.19, 0.2), 3);
    add(tube(ax, v, n, EGGSUP_BROW) - 0.012 * sin(ax * 60 - v * 20), 4);
    add(smax(tube(x, v, n, EGGSUP_FIN), ax - 0.09, 0.04), 2);
    // Nose, the snarl under it, the cigarette in its corner.
    melt(limb(x, v, n, 0, -0.02, 0.54, 0, -0.27, 0.7, 0.075, 0.105), 0.05, 6);
    melt(egg(ax - 0.11, v + 0.28, n - 0.6, 0.08, 0.07, 0.09), 0.04, 6);
    const mx = x + 0.07, mv = v + 0.63;
    if (hypot(mx, mv) < 0.5) {
      melt(hypot(disc(mx, mv, 0.24, 0.12), n - 0.55) - 0.06, 0.04, 7);
      carve(max(disc(mx, mv, 0.22, 0.1), 0.48 - n), 0.03, 10);
      add(egg(every(mx + 0.02, 4, 0.1), mv - 0.03, n - 0.54, 0.052, 0.07, 0.06), 8);
      add(limb(x, v, n, 0.06, -0.66, 0.56, 0.24, -0.76, 0.76, 0.05, 0.05), 9);
    }
    add(tube(x, v, n, EGGSUP_LIP) - 0.012 * sin(x * 60 + v * 16), 5);
    add(tube(x, v, n, EGGSUP_BEARD) - 0.012 * sin(x * 60), 5);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#f0eeea', tooth: '#efe6d8', cigarette: '#f4f2ee', mouth: '#5a2c28' } });

// --- BKM Caps: Blobbert -------------------------------------------------------------------------------------
// A tall domed key that is not happy: ringed eyes, a drooping mouth with a few teeth, a knob on either cheek.

const BLOB_C = cos(0.42), BLOB_S = sin(0.42);

model('445f9e4f', 'BKM Caps', 'Blobbert', 'body eye pupil knob tooth mouth', { eye: 'body', pupil: 'eye', knob: 'body', tooth: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.9, v = y * BLOB_C + Z * BLOB_S, n = Z * BLOB_C - y * BLOB_S;
  begin();
  add(smax(cap(x, y, z, 0.72, 0.08, 0, 1.6), hypot(x, y - 0.02, z + 0.15) - 1.5, 0.26), 0);
  if (dist() > 0.5) return dist() - 0.25;
  if (z > 0.6) {
    // Knobs on short creased stalks.
    melt(limb(ax, v, n, 0.62, -0.1, 0.26, 0.86, -0.14, 0.34, 0.1, 0.1), 0.05, 0);
    add(ball(ax - 0.86, v + 0.13, n - 0.36, 0.14), 3);
    const e = disc(ax - 0.42, v - 0.17, 0.135, 0.18);
    raise(abs(e - 0.02) - 0.028, 0.04, 0, 0.05);
    sink(e, 0.05, 0, 0.04);
    raise(disc(ax - 0.42, v - 0.17, 0.085, 0.115), 0.05, 1, 0.05);
    paint(disc(ax - 0.42, v - 0.17, 0.05, 0.06), 2);
    // The mouth droops at both ends, thick-lipped.
    const w = v + 0.27 + 1.1 * x * x, m = rect(x, w, 0.33, 0.07, 0.06);
    raise(abs(m - 0.015) - 0.035, 0.05, 0, 0.05);
    sink(m, 0.1, 5, 0.04);
    if (abs(x) < 0.4) raise(disc(every(x, 3, 0.13), w - 0.035, 0.05, 0.045), 0.06, 4, 0.03);
  }
  return dist();
}, { step: 0.65 });

// --- BKM Caps: G4rble: Collab ---------------------------------------------------------------------------------
// The warty frog again, its thick-lipped mouth gaping wide round a pool of clear resin with something floating in it.

const GARBLE_RIM = [0.0, 0.64, -0.36, 0.48, -0.57, 0.1, -0.71, -0.34, -0.64, -0.64, -0.32, -0.74, 0.02, -0.86, 0.42, -0.78, 0.74, -0.58, 0.8, -0.26, 0.67, 0.06, 0.38, 0.46];
/** The rim run through a smooth curve, two steps to a corner. */
const garbleMouth = GARBLE_RIM.flatMap((_, i) => {
  if (i % 2) return [];
  const at = (k, o) => GARBLE_RIM[(i + 2 * k + 24) % 24 + o];
  const mid = (o) => (9 * (at(0, o) + at(1, o)) - at(-1, o) - at(2, o)) / 16;
  return [at(0, 0), at(0, 1), mid(0), mid(1)];
});
const garbleLip = [...garbleMouth, garbleMouth[0], garbleMouth[1]].flatMap((p, i, a) => (i % 2 ? [] : [p, a[i + 1], 0.43 + 0.05 * smooth(0, -0.7, a[i + 1]), 0.09 + 0.02 * smooth(0, 0.6, a[i + 1])]));

model('8447bc9d', 'BKM Caps', 'G4rble - Collab', 'body lip pool eye iris pupil', { lip: 'body', iris: 'eye', pupil: 'iris' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.12, 0.24, 0.16), 0);
  // Warts and folds, thickest round the foot.
  if (dist() < 0.1 && (v < -0.5 || ax > 0.75 || v > 0.5)) {
    const a = (ax > 0.8 && n < 0.1 ? n : x) * 2.9 + 0.5 * sin(v * 6), b = v * 2.9 + 0.3 * sin(x * 5), i = floor(a), j = floor(b);
    swell(0.055 * smooth(0.6, 0.05, hypot(a - i - 0.5 + 0.3 * (noise(i, j, 1, 3) - 0.5), b - j - 0.5 + 0.3 * (noise(i, j, 5, 3) - 0.5))) * smooth(0.3, 0.8, noise(i * 3, j * 3, 2, 5) + 0.15));
  }
  if (n > -0.4 && v > 0) {
    // Eyes on two stalks, the right one closer in and higher.
    const right = x > 0, ex = right ? x - 0.57 : x + 0.78, ev = v - (right ? 0.8 : 0.7);
    melt(egg(ex, ev + 0.05, n - 0.1, 0.33, 0.32, 0.28), 0.08, 0);
    add(ball(ex, ev, n - 0.28, 0.285), 3);
    if (dist() < 0.05) { const d = hypot(ex - 0.03, ev - 0.0); if (n > 0.3) { paint(d - 0.145, 4); paint(d - 0.075, 5); } }
  }
  if (n > 0) {
    const m = poly(x, v, garbleMouth);
    melt(smax(m - 0.1, abs(n - 0.2) - 0.17, 0.1), 0.08, 0);
    carve(max(m, 0.3 - n), 0.03, 2);
    add(max(m - 0.02, n - 0.33), 2);
    // The lips, with a knot at one corner and the other tucked in.
    if (m < 0.4) add(tube(x, v, n, garbleLip), 1);
    melt(ball(x - 0.7, v + 0.0, n - 0.46, 0.13), 0.03, 1);
    melt(limb(x, v, n, 0.7, 0.0, 0.42, 0.93, -0.06, 0.28, 0.09, 0.075), 0.03, 1);
    melt(tube(x, v, n, [-0.68, -0.56, 0.44, 0.11, -0.84, -0.42, 0.34, 0.08, -0.9, -0.2, 0.26, 0.055]), 0.03, 1);
  }
  return max(dist(), -z);
}, { name: 'G4rble: Collab', step: 0.55 });

// --- BKM Caps: Boyle --------------------------------------------------------------------------------------------
// A smooth tall key whose upper half has broken out in a face: bulging brows, a round nose, and boils all over.

const BOYLE_BIG = [
  [-0.14, 0.86, 0.08], [0.14, 0.8, 0.105], [-0.04, 0.68, 0.095], [0.34, 0.74, 0.08], [0.2, 0.61, 0.11], [0.1, 0.44, 0.085],
  [-0.7, 0.13, 0.1], [-0.53, 0.02, 0.12], [-0.31, 0.01, 0.12], [-0.6, -0.26, 0.12], [-0.46, 0.76, 0.075], [0.56, 0.8, 0.065], [-0.76, 0.38, 0.07],
];

model('19c9370f', 'BKM Caps', 'Boyle', 'body boil spot eye pupil nose mouth', { boil: 'body', spot: 'boil', nose: 'body', mouth: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.24, 1.5, 0.5, 0.36), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (n > 0.1 && v > -0.75) {
    // Brows: a ridge on the left, a fat sausage on the right, bags beneath the eyes.
    melt(limb(x, v, n, -0.6, 0.42, 0.46, -0.16, 0.4, 0.55, 0.14, 0.13), 0.07, 0);
    melt(limb(x, v, n, 0.32, 0.45, 0.56, 0.74, 0.54, 0.44, 0.15, 0.125), 0.04, 0);
    melt(limb(x, v, n, 0.3, -0.02, 0.48, 0.7, 0.08, 0.42, 0.08, 0.07), 0.06, 0);
    const e = x < 0.1 ? disc(x + 0.33, v - 0.2, 0.22, 0.13) : disc(x - 0.53, v - 0.24, 0.22, 0.13), ex = x < 0.1 ? x + 0.33 : x - 0.53, ev = x < 0.1 ? v - 0.2 : v - 0.24;
    sink(e, 0.08, 0, 0.05);
    if (e < 0.2) { add(egg(ex, ev, n - 0.45 + 0.1 * x * x, 0.19, 0.115, 0.1), 3); if (dist() < 0.05) paint(hypot(ex - 0.02, ev) - 0.075, 4); }
    // A round nose with a small pouting mouth close under it.
    melt(limb(x, v, n, 0.1, 0.34, 0.5, 0.1, 0.04, 0.61, 0.09, 0.22), 0.05, 5);
    melt(hypot(disc(x - 0.07, v + 0.37, 0.14, 0.1), n - 0.5) - 0.07, 0.06, 0);
    carve(egg(x - 0.07, v + 0.37, n - 0.59, 0.12, 0.08, 0.13), 0.02, 6);
    // Boils sit on whatever is there, as whole beads; small spots crowd the cheeks.
    const b = dist();
    if (b < 0.2) {
      for (let i = 0; i < 13; i++) { const q = BOYLE_BIG[i]; add(hypot(x - q[0], v - q[1], b - q[2] * 0.25) - q[2], 1); }
      if (hypot((x - 0.04) / 0.9, (v - 0.18) / 0.8) < 1 && e > 0.03 && hypot(x - 0.1, v - 0.04) > 0.27 && hypot(x - 0.07, v + 0.37) > 0.2) {
        const i = floor(x / 0.15), j = floor(v / 0.15);
        if (noise(i * 2.3, j * 8.7, 3, 9) > 0.56 - 0.16 * smooth(0.1, -0.3, v)) add(hypot(x - (i + 0.35 + 0.3 * noise(i * 7.3, j * 5.1, 1, 11)) * 0.15, v - (j + 0.35 + 0.3 * noise(i * 3.7, j * 9.1, 4, 6)) * 0.15, b) - 0.034 - 0.026 * noise(i * 5.9, j * 4.3, 7, 2), 2);
      }
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8e4dc', pupil: '#2a2628' } });
