// The second half of the 40 begun in models16.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, smax, smin, smooth,
  ball, egg, box, limb, disc, rect, line, poly, slab, cap, tube,
} from '../../render/sdf.js';
import { every } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models16.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

// Figures that stand up straighter than wedge() lets them: up runs up their front, out comes out
// of it, and upright() is a cap whose front slopes back that much.
const up = (y, z) => y * 0.6 + (z - 0.86) * 0.8, out = (y, z) => (z - 0.86) * 0.6 - y * 0.8;
const upright = (x, y, z, top, soft, h, cut, k) => smax(cap(x, y, z, top, soft, 0, h), out(y, z) - cut, k);

// --- Mastonon.kaps: Lowrider Blanks ----------------------------------------------------------
// A tall plain key in show-car paint. All of the work is in the finish.

model('25d8705a', 'Mastonon.kaps', 'Lowrider Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.04, 1.12), 0);
  paint(max(rect(x, y - 0.04, 0.64, 0.64, 0.12), 0.95 - z), 1);
  return dist();
}, { step: 0.8 });

// --- Nork: Bakeneko -----------------------------------------------------------------------------
// The cat that got old enough to grow a second tail. A broad smooth face over nearly the whole
// key, big ears, a rope collar with three bells, and two feet under the hem of its robe.

model('55579b9a', 'Nork', 'Bakeneko', 'body muzzle mask ear eye pupil nose mouth tooth rope bell moon cloth', { muzzle: 'body', mask: 'body', ear: 'body', nose: 'body', rope: 'body', bell: 'rope', moon: 'body', cloth: 'body' }, (x, y, z) => {
  const ax = abs(x), v = up(y, z), n = out(y, z);
  begin();
  add(cap(x, y, z, 0.92, 0.28, 0, 0.62), 12);
  if (z > 0.2) {
    // Big ears, hollow, set wide apart.
    const u = ax - 0.58 - 0.1 * (v - 0.5), w = v - 0.58;
    if (w > -0.3) {
      add(smax(smax((abs(u) - 0.42 * (1 - (w + 0.05) / 0.62)) * 0.84, max(w - 0.46, -w - 0.16), 0.12), abs(n + 0.02) - 0.2, 0.14), 0);
      const h = smax((abs(u + 0.02) - 0.3 * (1 - w / 0.44)) * 0.84, -w - 0.02, 0.08);
      carve(max(h, 0.0 - n), 0.04, 3);
    }
    // The back of the head, then the face, with fur swept back along the cheeks.
    melt(box(x, y - 0.14, z - 0.82, 0.95, 0.8, 0.54, 0.44), 0.06, 0);
    melt(egg(x, v + 0.12, n - 0.2, 0.93, 0.74, 0.5), 0.2, 0);
    if (dist() < 0.05 && material() === 0 && ax > 0.6) swell(0.022 * smooth(0.6, 0.85, ax) * sin((v + 0.6 * ax) * 26));
    if (n > 0.2) {
      paint(disc(ax - 0.38, v - 0.08 - 0.3 * (ax - 0.38), 0.32, 0.2), 2);
      paint(disc(x, v + 0.36, 0.54, 0.4), 1);
      if (dist() < 0.3) raise(max(hypot(x, v - 0.38) - 0.13, 0.095 - hypot(x, v - 0.44)), 0.03, 11, 0.02);
      // Eyes drawn out at the corners.
      const p = ax - 0.4, q = v - 0.06 - 0.3 * p;
      carve(egg(p, q, n - 0.62, 0.21, 0.11, 0.12), 0.06, 2);
      add(egg(p, q, n - 0.51, 0.17, 0.09, 0.08), 4);
      paint(max(disc(p + 0.01, q, 0.055, 0.085), 0.5 - n), 5);
      // Short muzzle, blunt nose, a small open mouth with fangs.
      melt(limb(x, v, n, 0, 0.16, 0.6, 0, -0.1, 0.72, 0.1, 0.1), 0.12, material());
      melt(egg(ax - 0.13, v + 0.27, n - 0.62, 0.2, 0.15, 0.14), 0.08, 1);
      add(egg(x, v + 0.14, n - 0.81, 0.095, 0.06, 0.06), 6);
      melt(egg(x, v + 0.54, n - 0.5, 0.2, 0.12, 0.14), 0.08, 1);
      carve(egg(x, v + 0.42, n - 0.7, 0.14, 0.12, 0.2), 0.03, 7);
      add(limb(ax, v, n, 0.1, -0.31, 0.73, 0.09, -0.43, 0.72, 0.04, 0.015), 8);
    }
  }
  // Twisted rope round the neck, knotted with three bells; two feet under the hem.
  const g = tube(ax, y, z, [1.0, 0.1, 0.56, 0.09, 0.94, -0.52, 0.44, 0.1, 0.56, -0.94, 0.36, 0.1, 0, -1.02, 0.32, 0.09]);
  add(g, 9);
  if (material() === 9 && g < 0.04) swell(0.022 * sin((ax * 1.2 - y * 1.2 + 0.8 * z) * 24));
  add(min(ball(ax - 0.27, y + 1.03, z - 0.38, 0.13), ball(x, y + 1.06, z - 0.33, 0.14)), 10);
  add(egg(ax - 0.24, y + 0.98, z - 0.1, 0.22, 0.13, 0.11), 0);
  return dist();
}, { step: 0.6, defaults: { eye: '#e8e4d8', pupil: '#17151a', mouth: '#5c2430', tooth: '#f1efec' } });

// --- okeydokey studio: Stripes ----------------------------------------------------------------------
// A sloping front, a long back, and two low round ears at the top corners: a tiger, if you go by
// the forehead.

model('925c6d5a', 'okeydokey studio', 'Stripes', 'body eye mark brow cheek nose ear', { mark: 'body', brow: 'mark', cheek: 'mark', nose: 'mark', ear: 'body' }, (x, y, z) => {
  // v runs up the front from its lower edge, n out of it.
  const ax = abs(x), v = (y + 1) * 0.61 + (z - 0.12) * 0.792, n = (z - 0.12) * 0.61 - (y + 1) * 0.792;
  begin();
  const side = smax((ax - 1) * 0.97 + 0.25 * z, y - 1 + 0.06 * z, 0.16);
  add(smax(smax(smax(max(side, -1 - y), n, 0.16), smax((y - 0.16) * 0.74 + (z - 1.3) * 0.673, z - 1.3, 0.2), 0.14), -z, 0.04), 0);
  // Ears: low bumps with a dimple in the front of each.
  melt(egg(ax - 0.5, y - 0.1, z - 1.2, 0.25, 0.22, 0.24), 0.07, 6);
  if (n > -0.4) {
    carve(ball(ax - 0.5, v - 1.54, n - 0.05, 0.08), 0.02, 6);
    // The least hint of a snout.
    melt(egg(x, v - 1.0, n + 0.08, 0.36, 0.3, 0.1), 0.24, 0);
    const w = v - 1.2, t = min(line(x, w, 0, -0.03, 0, 0.32, 0.036), line(ax, w, 0, 0.26, 0.1, 0.26, 0.034), line(ax, w, 0, 0.12, 0.16, 0.12, 0.04), line(ax, w, 0, 0.0, 0.1, 0.0, 0.034));
    if (dist() < 0.3) {
      raise(t, 0.025, 2, 0.02);
      raise(rect(ax - 0.41, v - 1.1 + 0.12 * (ax - 0.41), 0.12, 0.045, 0.04), 0.025, 3, 0.02);
      const p = (ax - 0.62) * 0.78 - (v - 0.8) * 0.62, q = (v - 0.8) * 0.78 + (ax - 0.62) * 0.62;
      raise(disc(p, q, 0.055, 0.14), 0.025, 4, 0.02);
      raise(hypot(x, v - 0.99) - 0.05, 0.025, 5, 0.02);
    }
    add(ball(ax - 0.46, v - 0.92, n - 0.02, 0.11), 1);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#17151a' } });

// --- Ritual Master: Protoplasmoid -----------------------------------------------------------------------
// The upper half of a skull, sunk to its cheekbones in a heap of slime, eyeballs still in place.

model('821ff7ca', 'Ritual Master', 'Protoplasmoid', 'body base eye tooth hole tongue', { base: 'body', tooth: 'body', hole: 'body', tongue: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S + 0.05, n = Z * C - y * S;
  begin();
  // Slime in thick folds that run down and outwards.
  add(wedge(x, y, z, 0.9, 0.24, 0.98, 0.18, 0.3), 1);
  if (dist() < 0.1) { const a = atan2(y + 0.1, x); swell((0.032 * sin(a * 13 + 2 * sin(a * 3 + 1)) + 0.02 * sin(a * 5 + z * 7)) * smooth(0.35, 0.8, hypot(x, y)) * smooth(-0.1, 0.4, z)); }
  if (n > -0.5) {
    // Crown and brow, cheekbones like two arms, a narrow upper jaw.
    melt(egg(x, v - 0.5, n - 0.12, 0.66, 0.48, 0.46), 0.03, 0);
    melt(tube(ax, v, n, [0, 0.22, 0.52, 0.1, 0.3, 0.3, 0.5, 0.1, 0.66, 0.24, 0.22, 0.1]), 0.1, 0);
    add(egg(x, v + 0.12, n - 0.22, 0.28, 0.44, 0.3), 0);
    melt(tube(ax, v, n, [0.2, -0.16, 0.42, 0.1, 0.5, -0.24, 0.34, 0.09, 0.8, -0.12, 0.12, 0.12]), 0.08, 0);
    if (n > 0) {
      add(ball(ax - 0.43, v - 0.05, n - 0.3, 0.17), 2);
      // Nose: a tall gap, a splinter of bone down the middle.
      carve(max((ax + 0.3 * (v - 0.2) - 0.14) * 0.94, abs(v + 0.08) - 0.24, 0.36 - n), 0.04, 4);
      add(limb(x, v, n, 0, 0.16, 0.5, 0, -0.32, 0.46, 0.035, 0.04), 0);
      // Teeth, and a tongue of slime behind them.
      const u = every(x, 6, 0.12), i = x - u;
      add(limb(u, v, n, 0, -0.48 + 0.3 * i * i, 0.4 - 0.4 * i * i, 0, -0.64 + 0.3 * i * i, 0.42 - 0.4 * i * i, 0.068, 0.04), 3);
      add(egg(x - 0.04, v + 0.7, n - 0.18, 0.2, 0.2, 0.16), 5);
    }
  }
  return dist();
}, { step: 0.7 });

// --- T-Lab: Spookie ----------------------------------------------------------------------------------------
// A hopping ghost in an official's drum of a hat, talisman pasted to the front, eyes as big as
// saucers, both fists up beside a stitched-up mouth.

model('1e15636a', 'T-Lab', 'Spookie', 'body hat tag eye pupil lid nose fist sleeve stitch', { fist: 'body', sleeve: 'hat', lid: 'hat', stitch: 'body' }, (x, y, z) => {
  const ax = abs(x), v = up(y, z), n = out(y, z);
  begin();
  add(upright(x, y, z, 0.88, 0.36, 0.8, 0.3, 0.34), 8);
  if (z > 0.1) {
    add(box(x, v + 0.26, n + 0.14, 0.88, 0.62, 0.62, 0.4), 0);
    // Ears low at the sides.
    add(egg(ax - 0.88, v + 0.2, n - 0.02, 0.13, 0.19, 0.14), 0);
    // The hat is a drum, a little wider at the top.
    add(smax(smax(rect(x, n + 0.2, 0.9 + 0.12 * (v - 0.1), 0.82, 0.76), abs(v - 0.38) - 0.32, 0.1), z - 1.66, 0.1), 1);
    if (n > 0.1) {
      // Talisman with its brush strokes.
      const w = v - 0.32, tag = max(ax - 0.19, abs(w) - 0.36 + 0.5 * max(0, ax - 0.06) * (w < 0 ? 1 : 0));
      if (dist() < 0.3) raise(tag, 0.05, 2, 0.02);
      if (tag < -0.02) sink(min(abs(rect(x, w - 0.08, 0.1, 0.09, 0.03)) - 0.014, line(x, w, 0, -0.24, 0, 0.0, 0.016), line(x, w, -0.1, 0.25, 0.1, 0.25, 0.016), line(ax, w, 0.02, -0.1, 0.1, -0.2, 0.016)), 0.03, 2, 0.01);
      // Muzzle, and a mouth sewn shut from cheek to cheek.
      melt(egg(x, v + 0.62, n - 0.3, 0.6, 0.29, 0.32), 0.1, 0);
      const m = v + 0.59 + 0.26 * x * x;
      if (ax < 0.5) sink(min(abs(m) - 0.018, max(abs(((x + 9) % 0.2) - 0.1) - 0.016, abs(m) - 0.055)), 0.03, 9, 0.01);
      // Eyes far too large for the face, thickly ringed.
      melt(hypot(hypot(ax - 0.42, v + 0.18) - 0.27, n - 0.46) - 0.05, 0.03, 5);
      add(egg(ax - 0.42, v + 0.18, n - 0.44, 0.26, 0.26, 0.16), 3);
      paint(max(disc(ax - 0.4, v + 0.18, 0.14, 0.15), 0.44 - n), 4);
      paint(max(disc(ax - 0.45, v + 0.11, 0.045, 0.045), 0.44 - n), 3);
      add(egg(x, v + 0.31, n - 0.58, 0.1, 0.075, 0.09), 6);
    }
    // Fists held up in front of the sleeves.
    add(limb(ax, v, n, 0.8, -1.1, 0.16, 0.76, -0.82, 0.5, 0.2, 0.2), 8);
    add(egg(ax - 0.73, v + 0.62, n - 0.62, 0.19, 0.2, 0.16), 7);
    add(egg(every(ax - 0.71, 4, 0.095), v + 0.46, n - 0.69, 0.06, 0.11, 0.1), 7);
  }
  return dist();
}, { step: 0.6, defaults: { hat: '#1d2434', sleeve: '#1d2434', tag: '#d8a41c', eye: '#f1efec', pupil: '#17151a', nose: '#d85c5c' } });

// --- Unknown Keycaps: Poser “the OG” ----------------------------------------------------------------------------
// Snapback, glasses from ear to ear, tongue out, hands coming out of very wide sleeves. Caught in
// the middle of a selfie. Only the cap and the hair have a weave to them.

model('4e9b457b', 'Unknown Keycaps', 'Poser “the OG”', 'body hat brim stripe glass eye pupil stache beard hand sleeve tongue', { brim: 'hat', stripe: 'glass', beard: 'stache', hand: 'body' }, (x, y, z) => {
  const ax = abs(x), v = up(y, z), n = out(y, z);
  begin();
  add(upright(x, y, z, 0.88, 0.34, 1.2, 0.3, 0.3), 8);
  if (dist() < 0.04) swell(0.014 * sin(x * 16 + y * 5) * sin(z * 17 + y * 13));
  if (z > 0.2) {
    add(egg(x, v + 0.42, n - 0.12, 0.72, 0.72, 0.44), 0);
    // The cap: a dome with a stripe over it, and a deep flat brim right across the front.
    const dome = smax(egg(x, y - 0.2, z - 0.92, 0.9, 0.84, 0.7), 0.04 - v + 0.3 * min(0, n), 0.08);
    add(dome, 1);
    if (dome < 0.04 && material() === 1) { swell(0.01 * sin(x * 34) * sin(y * 34 - z * 12)); paint(max(abs(ax - 0.02) - 0.07, -n), 3); paint(max(abs(y - 0.3) - 0.07, 0.7 - ax), 3); }
    add(smax(rect(x, v - 0.23, 0.9, 0.18, 0.12), abs(n - 0.42 + 0.16 * x * x) - 0.24, 0.1), 2);
    if (n > 0) {
      // Glasses, with the eyes wandering behind them.
      const p = ax - 0.4, q = v + 0.2;
      add(egg(p, q, n - 0.52, 0.27, 0.21, 0.09), 5);
      add(egg(p, q, n - 0.56, 0.17, 0.17, 0.13), 5);
      paint(max(disc(p + 0.03 * (x > 0 ? 1 : -1), q - 0.01, 0.07, 0.075), 0.6 - n), 6);
      add(smax(abs(rect(p, q, 0.34, 0.25, 0.16)) - 0.05, abs(n - 0.6 + 0.2 * ax * ax) - 0.07, 0.04), 4);
      add(limb(ax, v, n, 0.72, -0.12, 0.5, 0.94, -0.1, 0.1, 0.06, 0.06), 4);
      // Nose, moustache, tongue.
      add(egg(x, v + 0.47, n - 0.58, 0.11, 0.12, 0.12), 0);
      add(tube(ax, v, n, [0, -0.6, 0.58, 0.09, 0.2, -0.62, 0.54, 0.1, 0.38, -0.74, 0.44, 0.07]), 7);
      if (material() === 7 && dist() < 0.04) swell(0.012 * sin(x * 38) * sin(v * 30));
      add(egg(x, v + 0.78, n - 0.55, 0.1, 0.13, 0.08), 11);
      add(tube(ax, v, n, [0, -1.02, 0.44, 0.08, 0.36, -0.98, 0.38, 0.08, 0.6, -0.84, 0.24, 0.07]), 8);
    }
    // Hands up beside the face, out of wide sleeves.
    add(limb(ax, v, n, 0.84, -1.08, 0.16, 0.74, -0.78, 0.46, 0.17, 0.23), 10);
    add(egg(ax - 0.71, v + 0.64, n - 0.6, 0.14, 0.12, 0.1), 9);
    add(limb(every(ax - 0.71, 4, 0.085), v, n, 0, -0.62, 0.62, 0, -0.48, 0.66, 0.05, 0.045), 9);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1efec', pupil: '#17151a', stache: '#3c2c24', tongue: '#f04c9c' } });

// --- Archetype: :pepekolk: ------------------------------------------------------------------------------------------
// A smug frog's head on an octopus: the head as wide as the shoulders, the arms folded under it
// down to a rough square stone. It knows.

const suck = (x, y, z, v, r) => { let d = 9; for (let i = 0; i < v.length; i += 3) d = min(d, ball(x - v[i], y - v[i + 1], z - v[i + 2], r)); return d; };
const PEPE_A = [-0.34, -0.6, 0.8, -0.46, -0.72, 0.7, -0.58, -0.84, 0.56, -0.62, -0.94, 0.42, -0.1, -0.88, 0.66, 0.04, -0.96, 0.54, -0.22, -0.78, 0.76];
const PEPE_B = [0.6, -0.78, 0.66, 0.7, -0.88, 0.5, 0.66, -0.98, 0.34, 0.52, -1.02, 0.26, 0.4, -1.0, 0.38, 1.0, -0.32, 0.5, 1.0, -0.14, 0.6, 0.96, 0.06, 0.66, 1.02, 0.22, 0.52, 1.04, 0.38, 0.38];

model('f0d6784a', 'Archetype', ':pepekolk:', 'body eye pupil lid lip arm sucker base', { lid: 'body', arm: 'body', base: 'arm', sucker: 'arm' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.86, 0.1, 0, 0.36) + 0.03 * noise(x * 6, y * 6, z * 6, 2), 7);
  // Arms piled up round the neck and folded over the front.
  add(egg(x, y - 0.06, z - 0.44, 0.86, 0.86, 0.46), 5);
  melt(tube(x, y, z, [-0.66, 0.1, 0.66, 0.22, -0.76, -0.36, 0.56, 0.22, -0.4, -0.74, 0.54, 0.21, 0.06, -0.82, 0.44, 0.19]), 0.05, 5);
  melt(tube(x, y, z, [0.62, 0.1, 0.68, 0.22, 0.62, -0.42, 0.64, 0.23, 0.38, -0.78, 0.46, 0.21, 0.58, -0.92, 0.24, 0.14]), 0.05, 5);
  melt(tube(x, y, z, [0.64, 0.4, 0.64, 0.21, 0.84, 0.14, 0.54, 0.2, 0.9, -0.2, 0.34, 0.17, 0.86, -0.5, 0.2, 0.13]), 0.05, 5);
  melt(tube(x, y, z, [-0.62, 0.5, 0.62, 0.21, -0.86, 0.2, 0.46, 0.19, -0.92, -0.3, 0.3, 0.15]), 0.05, 5);
  if (z < 1) add(min(suck(x, y, z, PEPE_A, 0.066), suck(x, y, z, PEPE_B, 0.066)), 6);
  // The head: two domed eyes, half shut and looking sideways, over a very long mouth.
  if (z > 0.4) {
    const ax = abs(x), v = up(y, z), n = out(y, z);
    add(egg(x, v + 0.02, n - 0.02, 0.74, 0.58, 0.6), 0);
    melt(egg(ax - 0.25, v - 0.32, n - 0.1, 0.31, 0.38, 0.52), 0.06, 3);
    if (n > 0) {
      melt(egg(x, v + 0.36, n - 0.34, 0.56, 0.24, 0.28), 0.1, 0);
      const p = ax - 0.29, q = v - 0.06 + 0.1 * p;
      add(egg(p, q, n - 0.52, 0.25, 0.15, 0.12), 1);
      paint(max(disc(p - (x > 0 ? 0.08 : -0.08), q - 0.02, 0.09, 0.1), 0.5 - n), 2);
      add(smax(egg(p, v - 0.2, n - 0.4, 0.31, 0.24, 0.29), 0.11 - q, 0.03), 3);
      add(tube(p, q, n, [-0.23, -0.05, 0.54, 0.03, 0, -0.15, 0.58, 0.045, 0.23, -0.04, 0.46, 0.03]), 3);
      // Lips from ear to ear.
      add(tube(ax, v, n, [0, -0.3, 0.62, 0.07, 0.34, -0.26, 0.54, 0.07, 0.64, -0.08, 0.26, 0.06]), 4);
      add(tube(ax, v, n, [0, -0.43, 0.6, 0.075, 0.34, -0.39, 0.52, 0.075, 0.62, -0.18, 0.26, 0.05]), 4);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1efec', pupil: '#17151a', lip: '#b43c34' } });

// --- Artkey: Otis ------------------------------------------------------------------------------------------------------------
// A cat that fills the whole key: a lens as big as half its face where one eye should be,
// headphones, fat whisker pads, and two paws on the straps of its rucksack.

model('8f7da023', 'Artkey', 'Otis', 'body lens ear hair eye pupil muzzle nose paw pack phone hub mouth tooth', { ear: 'body', hair: 'body', muzzle: 'body', nose: 'body', paw: 'body', pack: 'body', phone: 'pack', hub: 'phone', tooth: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), v = up(y, z), n = out(y, z);
  begin();
  add(upright(x, y, z, 0.9, 0.26, 1.24, 0.3, 0.26), 9);
  if (z > 0.1) {
    add(box(x, v + 0.18, n + 0.06, 0.82, 0.66, 0.56, 0.42), 0);
    // Ears, then a thick shock of fur down the middle.
    const u = ax - 0.5, w = v - 0.5;
    add(smax(smax((abs(u) - 0.32 * (1 - w / 0.4)) * 0.8, max(w - 0.28, -w - 0.2), 0.1), abs(n - 0.08) - 0.13, 0.1), 0);
    carve(max((abs(u) - 0.2 * (1 - w / 0.3)) * 0.8, 0.12 - n, 0.02 - w), 0.03, 2);
    for (const [a, b, p, q] of [[-0.16, 0.6, 0.0, 0.1], [0.04, 0.66, 0.08, 0.14], [0.24, 0.6, 0.2, 0.18]]) melt(tube(x, v, n, [a, b, 0.26, 0.1, (a + p) / 2 - 0.03, (b + q) / 2, 0.52, 0.1, p, q, 0.52, 0.04]), 0.02, 3);
    // Headphones: a cushion and a hub, turned a little to the front.
    const e = (ax - 0.86) * 0.88 + (n - 0.02) * 0.47, f = (n - 0.02) * 0.88 - (ax - 0.86) * 0.47, r = hypot(v + 0.14, f);
    add(smax(r - 0.36, abs(e) - 0.13, 0.1), 10);
    add(smax(r - 0.2, abs(e - 0.1) - 0.09, 0.05), 11);
    if (n > 0) {
      // One good eye under a heavy lid.
      const p = x - 0.36, q = v + 0.02 + 0.14 * p;
      melt(egg(p, q, n - 0.4, 0.32, 0.22, 0.18), 0.05, 0);
      add(egg(p, q + 0.03, n - 0.54, 0.24, 0.14, 0.1), 4);
      paint(max(disc(p + 0.02, q + 0.03, 0.06, 0.13), 0.5 - n), 5);
      add(tube(p, q, n, [-0.26, 0.0, 0.54, 0.05, 0, 0.15, 0.62, 0.07, 0.27, 0.04, 0.48, 0.05]), 0);
      // The lens.
      const l = hypot(x + 0.42, v - 0.08);
      add(smax(l - 0.42, max(n - 0.72 + 0.6 * l * l, 0.1 - n), 0.08), 1);
      // Fur at the cheeks, a wide grin with teeth, and the whisker pads over it.
      add(limb(every(ax - 0.62, 2, 0.16), v, n, 0, -0.24, 0.44, 0.06, -0.52, 0.42, 0.1, 0.06), 3);
      melt(egg(x, v + 0.62, n - 0.32, 0.46, 0.24, 0.24), 0.05, 0);
      carve(max(disc(x, v + 0.5, 0.36, 0.17), 0.3 - n), 0.03, 12);
      add(egg(every(x, 5, 0.12), v + 0.55, n - 0.42, 0.06, 0.065, 0.06), 13);
      add(egg(ax - 0.18, v + 0.36, n - 0.52, 0.22, 0.17, 0.18), 6);
      add(egg(x, v + 0.22, n - 0.68, 0.1, 0.065, 0.07), 7);
      // Straps, and paws holding on to them.
      add(tube(ax, v, n, [0, -0.96, 0.4, 0.1, 0.4, -0.94, 0.38, 0.1, 0.62, -0.7, 0.36, 0.1]), 10);
      add(egg(ax - 0.66, v + 0.7, n - 0.44, 0.21, 0.2, 0.18), 8);
      add(egg(every(ax - 0.64, 3, 0.12), v + 0.56, n - 0.58, 0.065, 0.11, 0.08), 8);
    }
    add(egg(every(x, 6, 0.3), y + 0.96, z - 0.12, 0.13, 0.1, 0.12), 8);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#c8302c', pupil: '#17151a', mouth: '#1d1418' } });

// --- Artkey: Bull ---------------------------------------------------------------------------------------------------------------
/// A bull's head laid over the top of a tall key: horns that swing out and curl up, ears like cups under them,
// combed hair parted over a scowl, two nostrils you could lose a finger in, and below the sour lip a beard
// that hangs straight down to the desk on all sides.

const BULL_HORN = [0.5, 0.56, 0.08, 0.17, 0.78, 0.54, 0.1, 0.2, 1.0, 0.7, 0.15, 0.18, 1.03, 0.89, 0.2, 0.13, 0.94, 1.03, 0.26, 0.07, 0.83, 1.1, 0.3, 0.02];
/** A strand of hair: 1 along its back, 0 in the groove to the next one. */
const strand = (p) => { const f = p - floor(p) - 0.5; return 1 - 4 * f * f; };
model('8caaeb79', 'Artkey', 'Bull', 'body face horn eye nostril ear lip', { face: 'body', horn: 'body', eye: 'body', nostril: 'body', ear: 'body', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const hull = wedge(x, y, z, 0.76, 0.26, 1.12, 0.16, 0.26);
  if (hull > 0.7) return hull - 0.5;
  add(hull, 0);
  if (n > -0.2) melt(egg(x, v + 0.66, n - 0.16, 0.5, 0.4, 0.3), 0.12, 0); // chin
  if (dist() < 0.1) { const a = atan2(y - 0.1, x); swell(0.06 * smooth(-0.2, 0.3, z) * strand(a * 6.4 + 0.35 * sin(z * 6 + a * 3)) - 0.03); }
  if (n > -0.8) {
    add(tube(ax, v, n, BULL_HORN), 2);
    const p = (ax - 0.9) * 0.9 + (v - 0.3) * 0.44, q = (v - 0.3) * 0.9 - (ax - 0.9) * 0.44;
    add(egg(p, q, n - 0.08, 0.24, 0.14, 0.13), 5);
    carve(egg(p - 0.03, q, n - 0.23, 0.16, 0.075, 0.13), 0.03, 5);
  }
  if (n > -0.1) {
    add(egg(x, v - 0.26, n - 0.06, 0.72, 0.5, 0.4), 1);
    // Hair, combed up and out from the crease between the brows.
    const mop = egg(ax - 0.2, v - 0.64, n - 0.14, 0.36, 0.34, 0.38);
    add(mop < 0.1 ? mop - 0.05 * strand(atan2(ax, v - 0.1) * 5.4 + 0.1) + 0.015 : mop, 0);
    // Deep sockets under a frown, eyes slanting down to the nose.
    const s = (ax - 0.38) * 0.9 + (v - 0.25) * 0.44, t = (v - 0.25) * 0.9 - (ax - 0.38) * 0.44;
    carve(egg(s, t, n - 0.52, 0.27, 0.15, 0.24), 0.04, 1);
    add(egg(s, t + 0.01, n - 0.37, 0.19, 0.12, 0.1), 3);
    melt(tube(ax, v, n, [0.06, 0.26, 0.52, 0.08, 0.3, 0.43, 0.5, 0.09, 0.62, 0.58, 0.28, 0.08]), 0.04, 1);
    melt(tube(ax, v, n, [0.46, 0.05, 0.4, 0.06, 0.62, 0.15, 0.3, 0.06, 0.74, 0.34, 0.14, 0.05]), 0.04, 1);
    // The muzzle.
    melt(limb(x, v, n, 0, 0.26, 0.44, 0, -0.1, 0.58, 0.09, 0.18), 0.1, 1);
    melt(egg(ax - 0.2, v + 0.15, n - 0.4, 0.38, 0.27, 0.32), 0.1, 1);
    carve(egg((ax - 0.28) * 0.9 + (v + 0.15) * 0.4, (v + 0.15) * 0.9 - (ax - 0.28) * 0.4, n - 0.72, 0.2, 0.165, 0.33), 0.04, 4);
    // Upper lip, spread wide and turned down.
    melt(tube(ax, v, n, [0.03, -0.45, 0.5, 0.09, 0.26, -0.46, 0.48, 0.13, 0.48, -0.57, 0.38, 0.11, 0.64, -0.74, 0.3, 0.05]), 0.03, 6);
    carve(tube(ax, v, n, [0, -0.59, 0.52, 0.05, 0.26, -0.62, 0.5, 0.05, 0.52, -0.78, 0.36, 0.04]), 0.04, 0);
  }
  return dist();
}, { step: 0.7 });

// --- Hunger Work Studio: Lion Keyng V1 -----------------------------------------------------------------------------------------------
// A snarling lion's head lying on top of a plain key and hanging over its edges, mane and all.

model('76887700', 'Hunger Work Studio', 'Lion Keyng V1', 'body base ear', { base: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.8, 0.08, 0, 0.8), 1);
  if (z > 0.3) {
    // Ears, small and turned outwards, half hidden in the hair.
    add(egg((ax - 0.76) * 0.8 + (v - 0.92) * 0.6, (v - 0.92) * 0.8 - (ax - 0.76) * 0.6, n - 0.02, 0.15, 0.22, 0.13), 2);
    carve(egg((ax - 0.78) * 0.8 + (v - 0.94) * 0.6, (v - 0.94) * 0.8 - (ax - 0.78) * 0.6, n - 0.15, 0.08, 0.13, 0.08), 0.03, 2);
    // Mane: ropes of hair out from the face, over the edge of the key on every side.
    const q = v - 0.32, r = hypot(x, q), a = atan2(q, x);
    add(egg(x, q, n - 0.02, 0.95, 0.84, 0.58), 0);
    melt(egg(x, y + 0.12, z - 0.72, 0.97, 0.88, 0.3), 0.1, 0);
    if (dist() < 0.1 && r > 0.45 && material() === 0) swell(0.04 * sin(a * 19 + 3 * sin(r * 6)) * smooth(0.5, 0.78, r) + 0.025 * sin(r * 16 + 2 * sin(a * 7)) * smooth(0.6, 0.75, r));
    if (n > 0.1) {
      melt(egg(x, v - 0.34, n - 0.32, 0.62, 0.6, 0.42), 0.06, 0);
      // Brow drawn down in a V, slits under it.
      melt(tube(ax, v, n, [0.06, 0.52, 0.72, 0.1, 0.3, 0.68, 0.68, 0.13, 0.58, 0.72, 0.42, 0.08]), 0.05, 0);
      carve(egg(ax - 0.36, v - 0.49 - 0.4 * (ax - 0.36), n - 0.7, 0.2, 0.075, 0.15), 0.04, 0);
      // Blunt muzzle, wide nose, creased where it snarls.
      melt(limb(x, v, n, 0, 0.56, 0.68, 0, 0.26, 0.88, 0.17, 0.22), 0.08, 0);
      melt(egg(ax - 0.21, v - 0.08, n - 0.8, 0.31, 0.26, 0.28), 0.07, 0);
      melt(egg(ax - 0.08, v - 0.27, n - 1.1, 0.18, 0.1, 0.09), 0.03, 0);
      if (ax > 0.2 && ax < 0.5 && abs(v - 0.1) < 0.2 && dist() < 0.04) swell(0.016 * sin((v + 0.5 * ax) * 36));
      carve(max(ax - 0.022, abs(v - 0.05) - 0.15, 0.84 - n), 0.03, 0);
      // Open mouth, small teeth, full lower lip, a fringe of beard.
      carve(egg(x, v + 0.26, n - 0.8, 0.43, 0.14, 0.36), 0.04, 0);
      add(limb(every(x, 5, 0.13), v, n, 0, -0.13, 0.82, 0, -0.28, 0.8, 0.055, 0.025), 0);
      melt(tube(ax, v, n, [0, -0.46, 0.76, 0.11, 0.28, -0.42, 0.7, 0.11, 0.5, -0.2, 0.52, 0.075]), 0.03, 0);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Level caps: Jack Squatch -----------------------------------------------------------------------------------------------------------
// A sasquatch folded into a box two sizes too small: back against one wall, a big shaggy thigh
// across the front, one hand and one foot over the rim.

model('c9c8946a', 'Level caps', 'Jack Squatch', 'body hole figure hand face eye rim', { hole: 'body', figure: 'body', hand: 'figure', face: 'figure', eye: 'face', rim: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.07, 0, 1.08), 0);
  if (z > 0.4) {
    paint(max(rect(x, y - 0.04, 0.75, 0.75, 0.1), 0.98 - z), 6);
    carve(slab(rect(x, y - 0.04, 0.66, 0.66, 0.12), z, 0.66, 2, 0.04), 0.03, 1);
    // The bent back, round the left-hand side, and the belly inside it.
    add(tube(x, y, z, [0.12, 0.46, 0.9, 0.2, -0.24, 0.36, 0.94, 0.26, -0.38, 0.0, 0.86, 0.24, -0.26, -0.36, 0.86, 0.26]), 2);
    melt(egg(x + 0.04, y - 0.02, z - 0.8, 0.34, 0.4, 0.22), 0.08, 2);
    // Near arm down over the front corner, far arm up over the back one.
    add(tube(x, y, z, [-0.36, 0.34, 1.1, 0.16, -0.52, 0.0, 1.1, 0.14, -0.58, -0.36, 1.12, 0.13]), 2);
    add(tube(x, y, z, [0.2, 0.5, 1.0, 0.12, 0.44, 0.58, 1.08, 0.12, 0.58, 0.62, 1.14, 0.1]), 2);
    // Thigh, knee and shin, and a foot over the rim.
    add(tube(x, y, z, [-0.18, -0.36, 1.0, 0.2, 0.2, -0.2, 1.08, 0.2, 0.44, -0.18, 1.08, 0.15, 0.5, -0.44, 1.06, 0.13, 0.58, -0.6, 1.12, 0.12]), 2);
    if (dist() < 0.05 && material() === 2) swell(0.014 * sin((x + y * 1.3) * 24 + 7 * noise(x * 4, y * 4, z * 4, 5)));
    add(egg(x + 0.6, y + 0.54, z - 1.14, 0.14, 0.18, 0.11), 3);
    for (const t of [-0.08, 0.01, 0.1]) add(limb(x, y, z, -0.6 + t, -0.62, 1.14, -0.64 + t, -0.8, 0.98, 0.05, 0.045), 3);
    add(egg(x - 0.62, y - 0.66, z - 1.18, 0.13, 0.14, 0.1), 3);
    for (const t of [-0.1, -0.02, 0.06, 0.14]) add(limb(x, y, z, 0.6 + t, 0.68, 1.2, 0.62 + t * 1.3, 0.85, 1.22, 0.045, 0.04), 3);
    add(limb(x, y, z, 0.54, -0.66, 1.14, 0.82, -0.78, 1.06, 0.12, 0.09), 3);
    // The head, chin on its chest, staring out sideways.
    add(egg(x - 0.22, y - 0.26, z - 1.08, 0.24, 0.24, 0.22), 2);
    add(egg(x - 0.32, y - 0.2, z - 1.15, 0.17, 0.18, 0.17), 4);
    add(ball(x - 0.35, abs(y - 0.24) - 0.0, z - 1.3, 0.05), 5);
    add(ball(x - 0.46, y - 0.18, z - 1.25, 0.05), 5);
  }
  return dist();
}, { step: 0.6 });

// --- Navacaps: Mink ---------------------------------------------------------------------------------------------------------------------------
// A cross little face lying on top of a rough block: broad smooth cheeks, two round beads for eyes, a small nose over a
// smile. The brows run up in a V to ears at the back corners, and in the V sits a big cut stone. A smaller stone is set
// in the front of the block.

model('fd1cdb03', 'Navacaps', 'Mink', 'body gem eye nose ear chin', { gem: 'body', nose: 'body', ear: 'body', chin: 'body', eye: 'gem' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.93, 0.08, 0, 1.0), 0);
  if (dist() < 0.06) swell(0.034 * (noise(x * 9, y * 9, z * 6, 4) - 0.5));
  if (z < 0.7) {
    if (y < -0.7) { const k = ax + abs(z - 0.42); add(max((k - 0.17) * 0.7, (-y - 1.03 + 0.4 * k) * 0.8, y + 0.8), 1); }
    return dist();
  }
  // Ears, and the hollow of the forehead between them.
  add(egg((ax - 0.78) * 0.8 - (y - 0.76) * 0.6, (y - 0.76) * 0.8 + (ax - 0.78) * 0.6, z - 1.04, 0.13, 0.2, 0.16), 4);
  // Cheeks in one broad cushion, with an edge of its own.
  add(smax(rect(x, y + 0.2, 0.84, 0.68, 0.46), z - 1.18 + 0.12 * (x * x + (y + 0.2) ** 2), 0.2), 5);
  melt(tube(ax, y, z, [0.0, -0.02, 1.13, 0.1, 0.36, 0.16, 1.13, 0.13, 0.64, 0.44, 1.05, 0.14, 0.76, 0.72, 1.02, 0.11]), 0.18, 5);
  carve(egg(ax - 0.4, y + 0.14, z - 1.24, 0.19, 0.16, 0.1), 0.06, 5);
  add(egg(ax - 0.4, y + 0.13, z - 1.14, 0.15, 0.135, 0.12), 2);
  // The stone, four facets to a point.
  const k = ax * 1.1 + abs(y - 0.48);
  melt(smax(hypot((k - 0.47) * 0.67, z - 1.1) - 0.05, y - 0.62, 0.04), 0.05, 5);
  add(max((k - 0.37) * 0.67, (z - 1.46 + 0.8 * k) * 0.62), 1);
  // A button of a nose and a small smile.
  melt(egg(x, y + 0.34, z - 1.18, 0.17, 0.13, 0.08), 0.08, 5);
  add(egg(x, y + 0.27, z - 1.24, 0.11, 0.075, 0.05), 3);
  carve(max(hypot(y + 0.47 - 1.6 * x * x, z - 1.2) - 0.035, ax - 0.27), 0.03, 5);
  return dist();
}, { step: 0.7 });

// --- SirReal Caps: Grinix ----------------------------------------------------------------------------------------------------------------------------
// A smooth rounded block for painting on, whose lower half is one enormous grin: two rows of teeth
// from side to side, gums above and below, and a jaw that runs round them.

model('59ee35e2', 'SirReal Caps', 'Grinix', 'body gum tooth low', { low: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.36, 1.16, 0.38, 0.36), 0);
  const w = v + 0.51 - 0.18 * x * x, bend = 0.26 * x * x;
  paint(w - 0.42, 3);
  if (n > -0.2 && dist() < 0.4) {
    // The jaw stands proud of the face, the mouth cut across it.
    const m = rect(x, w, 0.86, 0.46, 0.34);
    melt(hypot(max(m, w - 0.2), n - 0.36 + bend) - 0.07, 0.1, 3);
    carve(max(m, 0.1 - n - bend), 0.04, 1);
    add(max(m, abs(n - 0.24 + bend) - 0.12), 1);
    if (material() === 1 && dist() < 0.04) swell(0.022 * cos(x * 29));
    for (const [q, b, k, s] of [[w - 0.17, 0.17, 7, 0.222], [w + 0.16, 0.15, 7, 0.205]]) {
      const u = every(x, k, s), i = x - u;
      add(box(u, q, n - 0.36 + 0.26 * i * i, s * 0.49, b, 0.12, 0.07), 2);
    }
  }
  return dist();
}, { step: 0.65, defaults: { gum: '#8c1c28', tooth: '#e4dccc' } });

// --- Tokkipee: R1 Blanks -----------------------------------------------------------------------------------------------------------------------------------
// A plain key from the top row.

model('236c12c4', 'Tokkipee', 'R1 Blanks (MX)', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.07, 0.02, 1.16), 0);
  return dist();
}, { name: 'R1 Blanks', step: 0.8 });

// --- Bailong: Superman Bubble ---------------------------------------------------------------------------------------------------------------------------------
// A kid with enormous eyes under the pulled-down hood of some animal, blowing a bubble. Hood above,
// face below, half the key each.

model('1431cbb9', 'Bailong', 'Superman Bubble', 'body hood ear glare slit face eye pupil shine nose bubble hand mark', { hood: 'body', ear: 'hood', slit: 'pupil', glare: 'eye', shine: 'eye', hand: 'hood', nose: 'bubble', mark: 'hood' }, (x, y, z) => {
  const ax = abs(x), v = up(y, z), n = out(y, z);
  begin();
  add(upright(x, y, z, 0.9, 0.3, 1.2, 0.3, 0.26), 0);
  if (z > 0.1) {
    // The hood: a second, crosser face pulled down to the brow.
    add(egg(ax - 0.68, v - 0.62, n - 0.02, 0.2, 0.22, 0.17), 2);
    add(smax(upright(x, y, z, 0.98, 0.36, 1.42, 0.5, 0.3), 0.06 + 0.1 * x * x - v, 0.08), 1);
    // Hands, or ear flaps, at the sides.
    add(egg(ax - 0.93, v + 0.42, n - 0.06, 0.13, 0.24, 0.19), 11);
    if (n > 0.1) {
      const p = ax - 0.46, q = v - 0.36 - 0.3 * p, lid = max(disc(p, q, 0.19, 0.17), q - 0.06);
      if (dist() < 0.3 && v > 0) {
        sink(lid, 0.03, 3, 0.02);
        if (lid < 0) paint(disc(p + 0.03, q + 0.02, 0.055, 0.1), 4);
        raise(hypot(x, v - 0.52) - 0.12, 0.03, 12, 0.02);
      }
      // Face, wavy along the lower edge.
      add(smax(rect(x, v + 0.38, 0.82, 0.44 + 0.05 * cos(x * 14), 0.2), abs(n - 0.26 + 0.12 * x * x) - 0.14, 0.08), 5);
      melt(egg(x, v + 0.5, n - 0.36, 0.4, 0.2, 0.12), 0.1, 5);
      add(egg(ax - 0.38, v + 0.22, n - 0.4, 0.27, 0.26, 0.11), 6);
      paint(max(disc(ax - 0.36, v + 0.23, 0.17, 0.18), 0.4 - n), 7);
      paint(max(min(disc(ax - 0.42, v + 0.15, 0.06, 0.06), disc(ax - 0.31, v + 0.32, 0.035, 0.035)), 0.4 - n), 8);
      add(egg(x, v + 0.38, n - 0.5, 0.075, 0.06, 0.06), 9);
      add(ball(x, v + 0.62, n - 0.54, 0.19), 10);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f1efec', pupil: '#17151a', face: '#f0cc9c', bubble: '#f08c8c', slit: '#17151a', glare: '#f1efec', shine: '#f1efec' } });

// --- Frumpzkeys: Dharoks v1 ----------------------------------------------------------------------------------------------------------------------------------------------
// The helm of a barrow brother, simplified down to a rounded block, one spike, and an opening like
// a broad letter Y: two big round eyeholes either side of a nose point, open down to the chin.

model('85f820d2', 'Frumpzkeys', 'Dharoks v1', 'body slit rim spike', { rim: 'body', spike: 'body', slit: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.42, 1.14, 0.3, 0.4), 0);
  add(tube(x, v, n, [0, 0.74, 0.16, 0.14, 0, 0.92, 0.26, 0.09, 0.02, 1.12, 0.4, 0.015]), 3);
  if (n > -0.3) {
    // The eyeholes, tilted outwards, and the wide gap for nose and mouth they run into.
    const p = ax - 0.41, q = v - 0.2, lobe = disc(p * 0.94 + q * 0.34, q * 0.94 - p * 0.34, 0.34, 0.27);
    const d = smax(smin(lobe, rect(x, v + 0.42, 0.29 - 0.05 * (v + 0.8), 0.5, 0.16), 0.2), (0.23 * (v + 0.26) - ax) * 0.96, 0.06);
    if (dist() < 0.3) {
      raise(abs(d - 0.02) - 0.035, 0.03, 2, 0.03);
      // Shallower towards the lower edge, and never down to the desk.
      sink(max(d, 0.1 - z), 0.05 + 0.08 * smooth(-0.85, -0.4, v), 1, 0.04);
    }
  }
  return dist();
}, { step: 0.75 });

// --- Gothcaps: Brimcap V3 ---------------------------------------------------------------------------------------------------------------------------------------------------------
// The brimstone sign again, drawn as large as the top allows, with serifs.

const LOOP = [0, -0.36, 0.2, -0.2, 0.38, -0.14, 0.54, -0.2, 0.6, -0.36, 0.54, -0.52, 0.38, -0.58, 0.2, -0.52, 0, -0.36];

model('3c73611f', 'Gothcaps', 'Brimcap V3', 'body top seal', { top: 'body', seal: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.02, 1.08), 0);
  if (z > 0.8) {
    const w = y - 0.02, ax = abs(x);
    paint(max(rect(x, w, 0.71, 0.71, 0.12), 1.0 - z), 1);
    if (z > 0.95) {
      const flare = (u, l) => 0.055 + 0.055 * max(0, (abs(u) - l + 0.12) / 0.12) ** 2;
      let loop = 9;
      for (let i = 2; i < LOOP.length; i += 2) loop = min(loop, line(ax, w, LOOP[i - 2], LOOP[i - 1], LOOP[i], LOOP[i + 1], 0.066));
      const bar = (b, l) => max(abs(w - b) - flare(x, l), ax - l);
      const post = max(ax - (w > 0.5 ? flare(w, 0.66) : 0.055), abs(w - 0.15) - 0.51);
      add(slab(min(loop, bar(0.42, 0.3), bar(0.12, 0.44), post), z, 0.94, 1.15, 0.03), 2);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Hello Caps: Anatomy --------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A plain key whose right half is opened up from back to front to show how it works: ribs over the
// top half and down the side, a folded gut in the front corner, two scraps of organ between them.

const LIVER = [0.08, 0.2, 0.08, -0.17, 0.46, -0.19], TRIPE = [0.08, -0.17, 0.08, -0.3, 0.8, -0.32, 0.42, -0.19];

model('850c6c72', 'Hello Caps', 'Anatomy', 'body bone cavity liver stomach colon gut', { cavity: 'body', liver: 'colon', stomach: 'colon', gut: 'colon' }, (x, y, z) => {
  begin();
  const b = cap(x, y, z, 0.74, 0.1, 0, 1.1);
  add(b, 0);
  if (z > 0.3 && x > -0.2) {
    // The cut runs from the middle over the right-hand edge.
    const w = y - 0.03;
    carve(max(0.05 - x, abs(w) - 0.75, 0.64 - z, -b - 0.16), 0.02, 2);
    // Ribs follow the shape of the key: a breastbone, and five that fan out and fall away from it.
    const i = min(4, max(0, round((0.63 - w - 0.1 * max(0, x - 0.18)) / (0.17 + 0.07 * max(0, x - 0.18))))), c = 0.63 - i * 0.17 - (0.1 + 0.07 * i) * max(0, x - 0.18);
    const rib = max(abs(w - c) - 0.076 - 0.03 * max(0, x - 0.18), 0.17 + 0.06 * max(0, i - 2) - x, 0.68 - z);
    add(smax(min(rib, max(abs(x - 0.13) - 0.06, 0.0 - w, w - 0.72)), abs(b + 0.05) - 0.07, 0.05), 1);
    if (w < 0.2) {
      // Two wedges of organ, then guts packed in the corner.
      add(smax(poly(x, w, LIVER), abs(b + 0.06) - 0.06, 0.03), 3);
      add(smax(poly(x, w, TRIPE), abs(b + 0.07) - 0.06, 0.03), 4);
      const r = rect(x - 0.42, w + 0.51, 0.3, 0.19, 0.08);
      if (r < 0.2) {
        const t = abs(x - 0.42) - 0.3 > abs(w + 0.51) - 0.19 ? w : x;
        add(hypot(r, b + 0.05) - 0.05 - 0.02 * abs(sin(t * 22)), 5);
        add(smax(r + 0.06, abs(b + 0.07) - 0.04, 0.02), 6);
        add(limb(x, every(w + 0.51, 3, 0.115), b, 0.2, 0, 0, 0.64, 0, 0, 0.062), 6);
      }
    }
  }
  return dist();
}, { step: 0.6, defaults: { bone: '#e4ddcc', colon: '#e8589c' } });

// --- Jelly Key: Mystic Snake -------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A thick snake wound twice round itself until it fills the key. The neck climbs over the back and
// the head comes to rest on the right; a big peony lies in the coils, another blooms at the corner.

const LOW = [-0.72, 0.62, 0.34, 0.26, -0.78, -0.1, 0.28, 0.24, -0.72, -0.72, 0.25, 0.23, 0.0, -0.8, 0.25, 0.23, 0.72, -0.72, 0.27, 0.24, 0.8, 0.0, 0.3, 0.24, 0.72, 0.7, 0.32, 0.25, 0, 0.76, 0.38, 0.26, -0.6, 0.62, 0.5, 0.27];
const HIGH = [-0.6, 0.62, 0.5, 0.27, -0.7, 0.1, 0.68, 0.28, -0.6, -0.42, 0.78, 0.29, -0.1, -0.6, 0.82, 0.3, 0.42, -0.48, 0.82, 0.3, 0.7, 0.0, 0.84, 0.29, 0.62, 0.5, 0.92, 0.28, 0.1, 0.66, 1.1, 0.27, -0.24, 0.56, 1.3, 0.25, 0.04, 0.4, 1.38, 0.22, 0.38, 0.22, 1.28, 0.19];

const peony = (x, y, z, R, m, core) => {
  // Three rings of petals, each standing a little higher.
  const r = hypot(x, y), a = atan2(y, x);
  if (r > R + 0.2 || abs(z) > 0.4) return;
  for (const [k, q, h, t] of [[1, 9, 0, 0], [0.7, 7, 0.09, 0.4], [0.42, 5, 0.15, 0.9]]) {
    const s = (2 * PI) / q; let b = a + t; b -= s * round(b / s);
    add(egg(r * cos(b) - R * k * 0.68, r * sin(b), z - h - 0.16 * r, R * 0.36, R * 0.32, 0.07), m);
  }
  add(ball(x, y, z - 0.17, R * 0.26), core);
};

model('88361a44', 'Jelly Key', 'Mystic Snake artisan keycap (2025/1/19)', 'body eye flower core bud leaf base bloom', { base: 'body', bud: 'flower', leaf: 'flower', core: 'flower', bloom: 'flower' }, (x, y, z) => {
  begin();
  add(smax(rect(x, y, 0.98, 0.98, 0.34), abs(z - 0.08) - 0.1, 0.08), 6);
  add(min(tube(x, y, z, LOW), tube(x, y, z, HIGH)), 0);
  add(egg(x, y - 0.06, z - 0.4, 0.74, 0.74, 0.66), 6);
  // The head, looking out over the right-hand edge: skull, jaw, and an eye on each side.
  if (z > 0.7) {
    const p = (x - 0.56) * 0.94 - (y - 0.02) * 0.34, q = (y - 0.02) * 0.94 + (x - 0.56) * 0.34, w = z - 1.24 + 0.5 * p;
    melt(egg(p, q, w, 0.36, 0.3, 0.2), 0.08, 0);
    melt(egg(p - 0.32, q, w + 0.02, 0.22, 0.19, 0.13), 0.08, 0);
    carve(max(abs(w + 0.07) - 0.022, 0.0 - p, 0.1 - abs(q)), 0.02, 0);
    add(ball(p - 0.12, abs(q) - 0.21, w - 0.1, 0.08), 1);
  }
  // Scales on everything that is snake.
  if (material() === 0 && dist() < 0.05) { const a = atan2(y, x) * 12, h = z * 19; swell(0.02 * (abs(sin(a + h)) + abs(sin(a - h)) - 1.2) * 0.7); }
  // Flowers, buds and leaves.
  const f = (y + 0.12) * 0.86 + (z - 1.06) * 0.5, g = (z - 1.06) * 0.86 - (y + 0.12) * 0.5;
  peony(x + 0.42, f, g, 0.48, 2, 3);
  const d = (x - 0.78) * 0.7 - (y + 0.78) * 0.7;
  peony((x - 0.78) * 0.7 + (y + 0.78) * 0.7, (z - 0.5) * 0.7 - d * 0.7, d * 0.7 + (z - 0.5) * 0.7 - 0.02, 0.36, 7, 3);
  for (const [a, b, c] of [[-0.6, 0.36, 1.36], [-0.88, -0.74, 0.72]]) { add(egg(x - a, y - b, z - c, 0.14, 0.14, 0.18), 4); add(limb(x, y, z, a, b, c - 0.1, a * 0.9, b * 0.8, c - 0.34, 0.06, 0.05), 5); }
  for (const [a, b, c, s] of [[-0.7, -0.88, 0.5, 1], [0.1, -0.92, 0.42, -1], [0.94, -0.3, 0.58, 1], [0.94, 0.5, 0.56, -1], [0.44, 0.86, 0.84, 1]]) { const u = x - a, t = y - b, h = z - c; add(egg(u * 0.8 + s * t * 0.6, t * 0.8 - s * u * 0.6, h + 0.3 * u * s, 0.25, 0.12, 0.08), 5); }
  return dist();
}, { name: 'Mystic Snake', step: 0.58, defaults: { eye: '#c8202c' } });

// --- Key Capital: Grave -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A tall stone of a key with its tenant pressed into the top: a skull nearly as wide as the top,
// turned a little to the right, chin at the front edge.

model('df76c1e9', 'Key Capital', 'Grave', 'body skull socket pit', { socket: 'skull', pit: 'skull' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.02, 1.12), 0);
  if (z > 0.7) {
    const p = x, q = y - 0.06;
    carve(min(egg(p, q - 0.05, z - 1.14, 0.62, 0.54, 0.14), egg(p - 0.14, q + 0.34, z - 1.14, 0.38, 0.26, 0.14)), 0.03, 3);
    // Crown to the back and left, cheeks, and a short upper jaw.
    add(egg(p, q - 0.06, z - 1.0, 0.56, 0.48, 0.26), 1);
    melt(egg(p - 0.14, q + 0.3, z - 1.02, 0.32, 0.24, 0.2), 0.08, 1);
    if (z > 0.98) {
      melt(limb(p, q, z, 0.16, -0.16, 1.2, -0.32, -0.14, 1.14, 0.06, 0.05), 0.05, 1);
      melt(limb(p, q, z, -0.14, 0.18, 1.24, 0.46, 0.08, 1.16, 0.06, 0.05), 0.06, 1);
      carve(egg(p + 0.01, q + 0.02, z - 1.26, 0.155, 0.14, 0.17), 0.03, 2);
      carve(egg(p - 0.39, q + 0.07, z - 1.2, 0.115, 0.135, 0.16), 0.03, 2);
      carve(egg(p - 0.23, q + 0.21, z - 1.24, 0.06, 0.08, 0.13), 0.02, 2);
      // A row of teeth.
      carve(max(abs(every(p - 0.14, 4, 0.11)) * -1 + 0.042, abs(q + 0.43) - 0.06, abs(p - 0.14) - 0.2, 1.08 - z), 0.015, 2);
    }
  }
  return dist();
}, { step: 0.65 });
