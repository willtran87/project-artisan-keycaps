// Sculpts modelled by eye from archive photos, like those in models14.js. The 200
// of this set are in models20.js to models23.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, bones } from '../parts.js';
import { noise, hash } from '../../render/noise.js';
import { C, S, wedge, supple, wave } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models20.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Artkey: Porcus -------------------------------------------------------------------------------
// A pig in a flying helmet: a glass dome down to the brow, a very big round snout just under it, fat jowls, ribbed hoses.

const porcusHose = [0.94, -0.1, 0.1, 0.09, 0.92, -0.34, 0.24, 0.095, 0.84, -0.54, 0.36, 0.09, 0.7, -0.66, 0.46, 0.08];
const porcusChin = [0, -0.96, 0.4, 0.07, 0.34, -0.93, 0.38, 0.07, 0.6, -0.86, 0.3, 0.065];

model('cc6c810d', 'Artkey', 'Porcus', 'body helmet band ear lobe snout nostril phone knob hose mouth tusk', { band: 'body', ear: 'body', lobe: 'ear', snout: 'body', phone: 'band', knob: 'phone', hose: 'phone' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.4, 1.06, 0.0, 0.24), hypot(x, y) - 1.2, 0.16), 2);
  if (y < -0.3) paint(-1, 0);
  // Frame of the helmet, a hoop from one earphone over the crown to the other.
  add(smax(rect(x, v - 0.02, 0.94, 0.92, 0.52), abs(n - 0.0) - 0.14, 0.08), 2);
  // The dome of glass, cut off along the brow.
  add(smax(egg(x, v - 0.14, n - 0.04, 0.9, 0.82, 0.68), -0.01 + 0.04 * x * x - v, 0.05), 1);
  // Ears folded over at the top corners.
  const p = (ax - 0.72) * 0.8 - (v - 0.78) * 0.6, q = (v - 0.78) * 0.8 + (ax - 0.72) * 0.6;
  add(smax(disc(p - 0.04, q + 0.02, 0.27 - 0.2 * max(0, q), 0.26), abs(n - 0.24 + 0.4 * q) - 0.1, 0.1), 3);
  paint(max(disc(p - 0.04, q, 0.17 - 0.2 * max(0, q), 0.17), 0.22 - 0.4 * q - n), 4);
  // Earphones: a plate with a button on it.
  add(box(ax - 0.94, v - 0.08, n - 0.0, 0.08, 0.34, 0.24, 0.05), 7);
  add(limb(ax, v, n, 0.98, 0.08, 0.02, 1.05, 0.08, 0.02, 0.18, 0.16), 8);
  if (n > -0.3) {
    // Cheeks and jowls, brushed outwards.
    add(egg(x, v + 0.36, n - 0.02, 0.92, 0.62, 0.56), 0);
    melt(egg(ax - 0.42, v + 0.36, n - 0.36, 0.42, 0.32, 0.26), 0.1, 0);
    // A fist at each front corner.
    add(egg(ax - 0.7, v + 0.8, n - 0.26, 0.21, 0.2, 0.22), 0);
    if (material() === 0 && dist() < 0.05) swell(0.008 * sin(atan2(x, 0.1 - v) * 24 + 5 * noise(x * 4, v * 4, 1, 3)));
    // Mouth, lower lip, and a tusk at each corner.
    carve(tube(ax, v, n, [0, -0.65, 0.64, 0.06, 0.28, -0.63, 0.62, 0.055, 0.52, -0.46, 0.54, 0.03]), 0.03, 10);
    add(egg(x, v + 0.74, n - 0.44, 0.3, 0.09, 0.16), 5);
    add(tube(ax, v, n, [0.44, -0.56, 0.56, 0.065, 0.54, -0.4, 0.64, 0.065, 0.53, -0.24, 0.66, 0.025]), 11);
    // Snout: a thick disc tipped up a little.
    const t = n - 0.68 - 0.06 * (v + 0.29);
    add(smax(disc(x, v + 0.29, 0.44, 0.35), abs(t) - 0.21, 0.15), 5);
    carve(egg(ax - 0.17 - 0.14 * (v + 0.29), v + 0.29, t - 0.23, 0.09, 0.185, 0.14), 0.03, 6);
    add(tube(ax, v, n, porcusHose) + 0.018 * sin((v + ax) * 30), 9);
    add(tube(ax, v, n, porcusChin) + 0.016 * sin(ax * 26), 9);
    // Valve on the far side.
    add(box(x - 0.82, v + 0.6, n - 0.34, 0.13, 0.12, 0.17, 0.04), 7);
    add(limb(x, v, n, 0.82, -0.6, 0.5, 0.82, -0.6, 0.56, 0.08, 0.07), 8);
  }
  return dist();
}, { step: 0.6, defaults: { nostril: '#2a1a1e', mouth: '#2a1a1e', tusk: '#efe6d2' } });

// --- Artkey: Ursa MkX -----------------------------------------------------------------------------
// A bear with goggles pushed up over the whole forehead, a big X across them, a fat muzzle, one eye behind a small lens.

const ursaHose = [-0.94, -0.16, 0.16, 0.08, -0.88, -0.42, 0.34, 0.08, -0.66, -0.54, 0.5, 0.07];

model('a0223c67', 'Artkey', 'Ursa MkX', 'body goggle well cross stud fur muzzle nose tongue eye lens clip phone hose', { fur: 'body', muzzle: 'fur', well: 'goggle', stud: 'cross', eye: 'nose', clip: 'phone', phone: 'body', hose: 'phone' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.08, 0.0, 0.24), 0);
  if (z < 0.5 && dist() < 0.05) swell(0.02 * abs(sin((x + y + z) * 16) * sin((x + y - z) * 16)));
  // Ears and a knot of hair behind the goggles.
  add(egg(ax - 0.76, v - 0.84, n - 0.0, 0.26, 0.25, 0.16), 5);
  add(egg(x, v - 0.96, n - 0.06, 0.24, 0.1, 0.14), 5);
  // Earphones: flat discs.
  add(smax(disc(v - 0.04, n + 0.04, 0.32), abs(ax - 0.9) - 0.12, 0.08), 12);
  add(ring(v - 0.04, n + 0.04, ax - 1.02, 0.17, 0.045), 0);
  if (n > -0.4) {
    // The head, then two fat cheeks and the muzzle.
    add(box(x, v + 0.16, n - 0.12, 0.88, 0.58, 0.38, 0.36), 5);
    melt(egg(ax - 0.52, v + 0.28, n - 0.36, 0.38, 0.32, 0.28), 0.06, 5);
    if (n > 0) {
      // Arms folded up under the chin.
      add(tube(ax, v, n, [0.84, -0.6, 0.1, 0.17, 0.74, -0.82, 0.24, 0.18, 0.44, -0.86, 0.38, 0.15]), 5);
      add(egg(x, v + 0.14, n - 0.5, 0.34, 0.36, 0.34), 6);
      melt(egg(ax - 0.17, v + 0.36, n - 0.62, 0.27, 0.22, 0.24), 0.05, 6);
      if (dist() < 0.05) swell(0.006 * smooth(0.05, -0.2, v) * sin(atan2(x, v - 0.06) * 22 + 5 * noise(x * 4, v * 4, 1, 5)));
      add(egg(x, v + 0.15, n - 0.87, 0.21, 0.145, 0.12), 7);
      carve(egg(x, v + 0.61, n - 0.68, 0.17, 0.08, 0.13), 0.02, 9);
      add(egg(x, v + 0.69, n - 0.72, 0.145, 0.19, 0.09), 8);
      // One eye, narrowed; the other sits behind a lens on a clip.
      carve(egg((x + 0.47) * 0.96 - (v - 0.11) * 0.28, (v - 0.11) * 0.96 + (x + 0.47) * 0.28, n - 0.62, 0.2, 0.1, 0.16), 0.03, 6);
      add(ball(x + 0.46, v - 0.11, n - 0.51, 0.095), 9);
      add(box(x - 0.52, v - 0.08, n - 0.62, 0.21, 0.13, 0.08, 0.04), 10);
      add(box(x - 0.81, v - 0.06, n - 0.44, 0.11, 0.14, 0.14, 0.04), 11);
      add(tube(x, v, n, ursaHose) + 0.02 * sin(x * 50), 13);
    }
    // The goggles: a slab bent round the brow, with a notch over the nose.
    const t = n - 0.3 + 0.18 * x * x, h = v - 0.6;
    const g = max(rect(x, h, 0.91, 0.33, 0.13), -rect(x, h + 0.36, 0.28, 0.1, 0.04));
    add(smax(g, abs(t) - 0.28, 0.08), 1);
    if (n > 0) {
      const c = line(ax, abs(h - 0.02), 0, 0, 0.46, 0.16, 0.07);
      raise(max(c - 0.06, -c), 0.07, 3);
      if (c < 0) paint(0.24 - n, 2);
      add(ball(ax - 0.75, abs(h) - 0.2, t - 0.27, 0.06), 4);
    }
  }
  return dist();
}, { step: 0.55, defaults: { tongue: '#d8604c', lens: '#e8a040' } });

// --- Artkey: Joker --------------------------------------------------------------------------------
// A jester: two fat rolls of a cap with bells on the ends, a ball of a nose, and pillowy cheeks round thick, wide, grinning lips.

model('9e05cd18', 'Artkey', 'Joker', 'body hat stripe face brow nose lip crease tuft bell collar', { stripe: 'hat', brow: 'face', nose: 'lip', tuft: 'nose', bell: 'nose', collar: 'stripe', crease: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.24, 1.0, -0.08, 0.16), hypot(x, y) - 1.22, 0.1), 0);
  // A collar of points all round the foot, one layer over another.
  if (z < 0.75 && dist() < 0.1) {
    const q = (abs(x) > abs(y) ? y : x) / 0.4, e = abs(q - round(q)) * 2, h = 0.02 + 0.3 * e;
    if (z > h) { swell(0.09); if (z < h + 0.17) paint(-1, 10); }
  }
  if (n > -0.8) {
    // Face: a broad cushion, widest at the jowls.
    add(box(x, v + 0.28, n - 0.08, 0.86 - 0.12 * smooth(-0.3, 0.3, v), 0.52, 0.42, 0.32), 3);
    if (n > 0) {
      melt(egg(ax - 0.54, v + 0.36, n - 0.34, 0.35, 0.36, 0.25), 0.12, 3);
      melt(egg(x, v + 0.69, n - 0.32, 0.5, 0.15, 0.2), 0.1, 3);
      paint(-0.02 - v, 4);
      // Eyes laughed shut under raised brows.
      melt(egg(ax - 0.42, v - 0.08, n - 0.44, 0.27, 0.15, 0.18), 0.05, 4);
      melt(tube(ax, v, n, [0.16, 0.18, 0.56, 0.06, 0.4, 0.3, 0.52, 0.07, 0.68, 0.18, 0.4, 0.05]), 0.03, 4);
      paint(max(abs(v - 0.12 + 1.5 * (ax - 0.42) ** 2) - 0.028, abs(ax - 0.42) - 0.22, 0.4 - n), 7);
      // The grin.
      const u = tube(ax, v, n, [0, -0.34, 0.62, 0.12, 0.36, -0.32, 0.59, 0.12, 0.7, -0.14, 0.48, 0.085]);
      const l = tube(ax, v, n, [0, -0.57, 0.62, 0.15, 0.36, -0.52, 0.59, 0.145, 0.72, -0.18, 0.47, 0.085]);
      add(min(u, l), 6);
      paint(max(abs(v + 0.445 - 0.42 * x * x) - 0.03, ax - 0.62, 0.4 - n), 7);
      add(ball(x, v + 0.08, n - 0.72, 0.245), 5);
    }
    // The two rolls of the cap, up from the brow and over to each side.
    add(tube(ax, v, n, [0.22, 0.4, 0.3, 0.2, 0.42, 0.62, 0.2, 0.33, 0.68, 0.58, 0.12, 0.33, 0.88, 0.34, 0.1, 0.24, 0.93, 0.14, 0.12, 0.17]), 1);
    if (material() === 1 && dist() < 0.05) {
      // Bands that fan out from the middle of the brow.
      const a = atan2(v - 0.2, ax - 0.34) * 2.3 + 0.8 * hypot(ax, v - 0.3), r = abs(a - round(a));
      if (r < 0.09) { swell(0.025); paint(-1, 2); } else swell(0.045 * sin(r * PI) - 0.015);
    }
    add(ball(ax - 0.93, v + 0.06, n - 0.18, 0.2), 9);
    // A tuft of hair between them.
    add(tube(x, v, n, [0, 0.24, 0.56, 0.11, 0.02, 0.4, 0.62, 0.09, 0, 0.58, 0.6, 0.02]), 8);
    add(tube(ax, v, n, [0.08, 0.22, 0.54, 0.1, 0.19, 0.35, 0.58, 0.08, 0.24, 0.5, 0.56, 0.02]), 8);
  }
  return dist();
}, { step: 0.55 });

// --- Artkey: Leuleu -------------------------------------------------------------------------------
// An ape-faced traveller in a slim ring of padded blocks: hammered dome, a curl of tusk over one eye, fingers in the grin,
// and a rolled lower jaw that hangs out over the foot of the ring.

const leuleuCurl = [-0.1, -0.06, 0.64, 0.05, -0.1, 0.08, 0.62, 0.09, -0.32, 0.12, 0.6, 0.15, -0.55, -0.04, 0.52, 0.2, -0.62, -0.3, 0.5, 0.21, -0.48, -0.52, 0.55, 0.18, -0.24, -0.63, 0.61, 0.12, 0, -0.64, 0.62, 0.05];

model('c7e293ac', 'Artkey', 'Leuleu', 'body dome skin curl eye tooth mouth finger lug pupil', { skin: 'body', curl: 'skin', finger: 'lug', lug: 'dome' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.36, 1.06, -0.04, 0.2), hypot(x, y) - 1.2, 0.16), 0);
  if (n > -0.6) {
    // The ring, cut into blocks.
    const f = rect(x, v - 0.02, 0.96, 0.94, v > 0 ? 0.62 : 0.4), a = atan2(v, x) * 3.6, r = abs(a - round(a));
    add(smax(abs(f + 0.055) - 0.075, abs(n - 0.02) - 0.18, 0.05) + 0.05 * smooth(0.1, 0.02, r), 0);
    add(box((ax - 0.62) * 0.8 + (v - 0.79) * 0.6, (v - 0.79) * 0.8 - (ax - 0.62) * 0.6, n - 0.18, 0.15, 0.1, 0.16, 0.05), 0);
    add(ball(ax - 0.78, v - 0.9, n - 0.02, 0.09), 8);
    add(ball(ax - 0.98, v + 0.3, n - 0.06, 0.1), 8);
    add(box(ax - 0.86, v + 0.7, n - 0.12, 0.13, 0.11, 0.16, 0.05), 8);
    if (n > -0.1) {
      // Face, with a long lower jaw rolled up at the sides.
      add(egg(x, v + 0.26, n - 0.1, 0.84, 0.68, 0.46), 2);
      if (n > 0) {
        add(tube(ax, v, n, [0, -0.86, 0.54, 0.16, 0.44, -0.8, 0.48, 0.17, 0.82, -0.54, 0.26, 0.14]), 2);
        // The grin, teeth in two rows.
        carve(max(disc(x - 0.17, v + 0.49, 0.5, 0.205), 0.3 - n), 0.03, 6);
        add(egg(every(x - 0.21, 5, 0.145), v + 0.385, n - 0.49, 0.068, 0.085, 0.075), 5);
        add(egg(every(x - 0.19, 5, 0.145), v + 0.595, n - 0.49, 0.068, 0.075, 0.075), 5);
        // Nose, and the one eye that shows.
        melt(egg(x - 0.12, v + 0.05, n - 0.58, 0.18, 0.13, 0.16), 0.05, 2);
        melt(egg(abs(x - 0.12) - 0.16, v + 0.11, n - 0.56, 0.1, 0.085, 0.11), 0.03, 2);
        carve(egg(x - 0.54, v + 0.04, n - 0.52, 0.22, 0.115, 0.16), 0.03, 6);
        add(egg(x - 0.54, v + 0.04, n - 0.41, 0.17, 0.1, 0.09), 4);
        paint(max(hypot(x - 0.58, v + 0.04) - 0.06, 0.3 - n), 9);
        melt(limb(x, v, n, 0.3, -0.21, 0.54, 0.72, -0.22, 0.38, 0.06, 0.07), 0.04, 2);
        add(tube(x, v, n, leuleuCurl), 3);
        // Three fingers hooked over the corner of the mouth.
        const k = every(x - 0.7, 3, 0.13);
        add(tube(k, v + 0.46, n - 0.42 + 0.3 * (x - 0.64), [0.02, 0.19, 0.02, 0.065, 0, 0, 0.1, 0.07, -0.03, -0.19, 0.04, 0.06]), 7);
      }
      // The dome, hammered all over, ending in a ragged fringe.
      const e = 0.13 - 0.24 * x * x + 0.08 * abs(sin(x * 7.4 + 0.4)) - v;
      add(smax(smax(box(x, v - 0.1, n - 0.06, 0.84, 0.79, 0.6, 0.5), egg(x, v - 0.06, n - 0.02, 1.0, 0.98, 0.68), 0.1), e, 0.05), 1);
      if (material() === 1 && dist() < 0.05) {
        const k = v * 5.2 + 0.7 * noise(x * 4, v * 4, 1, 5), q = floor(k) & 1, i = k - floor(k) - 0.5, j = x * 4.4 + q * 0.5 + 0.7 * noise(x * 4, v * 4, 1, 9), w = j - round(j);
        swell(0.08 * min(0.24, i * i + w * w) - 0.014);
      }
    }
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#c8702c', pupil: '#17141a', tooth: '#efece4', mouth: '#2a171c' } });

// --- Artkey: Hipo ---------------------------------------------------------------------------------
// A squat hippo in an open crash helmet: a wide blank face, nostrils like trumpets, a jaw as broad as the key, one tooth.

model('89555dee', 'Artkey', 'Hipo', 'body helmet trim ear inner nostril hole eye tooth lip foot', { helmet: 'body', trim: 'helmet', ear: 'helmet', inner: 'ear', hole: 'nostril', lip: 'body', foot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(box(x, y, z - 0.36, 0.94, 0.94, 0.4, 0.34), n - 0.1, 0.1), 0);
  // Helmet with the front cut wide open, down to a flap over each cheek.
  const h = smin(egg(x, v - 0.12, n + 0.06, 0.96, 0.92, 0.84), egg(x, y - 0.1, z - 0.6, 0.99, 0.96, 0.8), 0.24);
  const open = smin(smax(ax - 0.82, v - 0.6 + 0.24 * x * x, 0.36), v + 0.5, 0.1);
  add(smax(h, -max(open, -0.16 - n), 0.04), 1);
  if (material() === 1 && dist() < 0.04) swell(0.022 * noise(x * 13, v * 13, n * 13, 3));
  if (n > -0.2) add(smax(h - 0.05, abs(open) - 0.05, 0.04), 2);
  add(egg(ax - 0.62, v - 0.76, n - 0.34, 0.25, 0.24, 0.2), 3);
  paint(max(disc(ax - 0.62, v - 0.74, 0.15), 0.42 - n), 4);
  if (n > -0.2) {
    // Face, and the upper lip that swells out of it from cheek to cheek.
    add(box(x, v + 0.02, n - 0.1, 0.84, 0.7, 0.48, 0.36), 0);
    melt(egg(x, v + 0.12, n - 0.34, 0.8, 0.31, 0.48), 0.12, 0);
    add(ball(ax - 0.42, v - 0.34, n - 0.54, 0.07), 7);
    // Nostrils.
    add(limb(ax, v, n, 0.43, -0.06, 0.5, 0.46, -0.03, 0.8, 0.15, 0.185), 5);
    carve(ball(ax - 0.465, v + 0.02, n - 0.98, 0.14), 0.03, 6);
    // Lower jaw and the tooth.
    add(smax(egg(x, v + 0.52, n - 0.2, 0.8, 0.5, 0.56), v + 0.35 - 0.12 * x * x, 0.1), 9);
    add(egg(x + 0.2, v + 0.34, n - 0.78, 0.085, 0.11, 0.075), 8);
    // Buckles on the ends of the strap.
    add(ring(ax - 0.76, v + 0.46, n - 0.36, 0.075, 0.04), 2);
    add(egg(ax - 0.56, v + 0.94, n - 0.26, 0.19, 0.11, 0.26), 10);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1d1a20', tooth: '#f4efe4' } });

// --- Artkey: Skeleton -----------------------------------------------------------------------------
// A skull in a knight's helmet, visor up, the chin guard folded shut under the teeth.

model('95b2ef47', 'Artkey', 'Skeleton', 'body visor slot trim side edge guard keel skull eye pupil tooth', { visor: 'body', trim: 'visor', side: 'visor', edge: 'trim', guard: 'side', keel: 'guard', slot: 'trim', tooth: 'skull', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.12, 0, 0.96), n + 0.02, 0.08), 0);
  if (n > -0.5) {
    if (n > -0.2) {
      // Skull: brow, sockets, cheekbones, a hole for a nose.
      add(box(x, v + 0.3, n - 0.1, 0.72, 0.42, 0.36, 0.14), 8);
      if (n > 0) {
        melt(limb(ax, v, n, 0.12, -0.05, 0.54, 0.6, 0.02, 0.32, 0.06, 0.06), 0.04, 8);
        melt(egg(ax - 0.44, v + 0.42, n - 0.44, 0.2, 0.09, 0.1), 0.05, 8);
        const p = (ax - 0.39) * 0.95 + (v + 0.14) * 0.3, q = (v + 0.14) * 0.95 - (ax - 0.39) * 0.3;
        carve(egg(p, q, n - 0.52, 0.23, 0.14, 0.16), 0.04, 8);
        add(egg(p, q + 0.01, n - 0.39, 0.15, 0.115, 0.1), 9);
        paint(max(hypot(ax - 0.37, v + 0.15) - 0.06, 0.4 - n), 10);
        carve(max(poly(ax, v, [0, -0.08, 0.1, -0.3, 0.04, -0.33, 0, -0.28]), 0.38 - n), 0.02, 8);
        add(box(every(x, 4, 0.12), v + 0.42, n - 0.52, 0.054, 0.1, 0.06, 0.03), 11);
      }
    }
    // Plates down both sides, and the chin guard: two faces that meet in a keel.
    add(smax(max(abs(ax - 0.85 + 0.14 * max(0, -v - 0.4)) - 0.11, abs(v + 0.36) - 0.48 + 0.4 * max(0, ax - 0.8)), abs(n - 0.12) - 0.32, 0.06), 4);
    if (material() === 4) paint(max(ax - 0.79, 0.2 - n), 5);
    const g = n - 0.66 + 0.42 * ax;
    add(smax(max(ax - 0.76, v + 0.6, -v - 1.04 + 0.42 * ax), abs(g + 0.2) - 0.2, 0.05), 6);
    if (material() === 6) { paint(max(ax - 0.07, 0.2 - n), 7); paint(max(-0.63 - v, 0.0 - n), 5); }
    // Visor pushed up: a prow with slots, and a heavy rim along the bottom.
    const w = n - 0.62 + 0.36 * ax + 0.26 * max(0, v - 0.3), top = v - 0.98 + 0.26 * ax, low = 0.12 - 0.02 * ax - v;
    add(smax(max(ax - 0.96, top, low), max(w, -0.3 - n), 0.07), 1);
    if (n > 0) {
      const s = abs(ax - 0.27 - 0.27 * clamp(round((ax - 0.27) / 0.27), 0, 2)) - 0.035;
      carve(max(s, abs(v - 0.55 + 0.12 * ax) - 0.2, -w - 0.07), 0.02, 2);
      if (material() === 1) paint(max(ax - 0.055, -0.1 - w), 3);
    }
    add(smax(max(ax - 1.0, abs(v - 0.16) - 0.06), max(w - 0.05, -0.3 - n), 0.04), 3);
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#ece8dc' } });

// --- Artkey: Devourer -----------------------------------------------------------------------------
// A ball of a creature with four goggled eyes strapped to it and one long smile full of points.

model('cb6b3925', 'Artkey', 'Devourer', 'body head crown strap rim lens pupil gem lip tooth hand gum', { head: 'body', crown: 'head', strap: 'rim', gem: 'head', lip: 'head', hand: 'body', gum: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.38, 0.9, 0.9, 0.4, 0.38), 0);
  melt(egg(x, v, n, 0.96, 0.98, 0.66), 0.14, 0);
  paint(-0.34 - v, 1);
  if (x < 0) paint(0.56 - v - 0.4 * ax, 2);
  if (n > -0.5) {
    if (dist() < 0.05) swell(0.014 * sin(v * 20 + 5 * noise(x * 3, v * 3, n * 3, 2)));
    // Two straps, one for each pair of goggles, tied to a stone in the middle.
    const s = egg(x, v, n, 0.98, 1.0, 0.7);
    add(smax(s, abs(abs(v - 0.27 - 0.1 * x * x) - 0.28) - 0.08, 0.03), 3);
    if (n > 0) {
      for (const b of [0.56, -0.02]) {
        const p = ax - 0.45, q = v - b, t = n - 0.56 + 0.2 * p, r = hypot(p, q);
        add(smax(r - 0.28, abs(t) - 0.14, 0.05), 4);
        add(ring(p, q, t - 0.13, 0.22, 0.055), 4);
        add(egg(p, q, t - 0.08, 0.17, 0.17, 0.12), 5);
        paint(max(r - 0.075, 0.1 - t), 6);
      }
      add(smax((abs(x) + abs(v - 0.27)) * 0.707 - 0.13, abs(n - 0.64) - 0.14, 0.1), 7);
      // The mouth, curling up at the ends, with two rows of points that bite together.
      const m = v + 0.58 - 0.34 * x * x, d = smax(abs(m) - 0.17 * sqrt(max(0, 1 - (x / 0.72) ** 2)), ax - 0.66, 0.04), k = 0.26 * x * x;
      add(smax(d - 0.07, abs(n - 0.46 + k) - 0.22, 0.06), 8);
      carve(max(d, 0.5 - k - n), 0.02, 9);
      if (material() === 9) {
        const q = x / 0.19, w = abs(q - round(q)) * 2;
        paint(abs(m - 0.17 * (w - 0.5)) - 0.026, 11);
      }
    }
    // Small fat hands.
    add(egg(ax - 0.86, v + 0.66, n - 0.3, 0.16, 0.18, 0.18), 10);
    for (const i of [-0.1, 0.06]) add(egg(ax - 0.84 - i, v + 0.82, n - 0.38, 0.075, 0.1, 0.09), 10);
  }
  return dist();
}, { step: 0.5, defaults: { tooth: '#f2ead8', pupil: '#1b181c' } });

// --- Artkey: Mumkey -------------------------------------------------------------------------------
// A mummy's skull, one eye bandaged over, wrapped round the jaw and down the sides of the key.

model('f50af255', 'Artkey', 'Mumkey', 'body skull band eye tooth', { skull: 'body', band: 'body', tooth: 'skull', eye: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.84, 0.3, 1.08, 0.3, 0.16), hypot(x, y) - 1.26 + 0.16 * z, 0.1), 0);
  if (n > -0.1) {
    // The hollow, a roll of cloth round it, and the skull standing inside.
    const o = disc(x, v - 0.02, 0.8, 0.84);
    carve(max(o, 0.02 - n), 0.05, 3);
    add(smax(abs(o + 0.02) - 0.09, abs(n - 0.24) - 0.18, 0.09), 0);
    add(egg(x, v - 0.36, n - 0.06, 0.64, 0.46, 0.42), 1);
    melt(egg(x - 0.0, v + 0.06, n - 0.14, 0.4, 0.42, 0.4), 0.1, 1);
    add(egg(x + 0.02, v + 0.36, n - 0.16, 0.5, 0.36, 0.38), 1);
    if (n > 0) {
      // Cheekbones reaching out to the cloth, brows, sockets, and a hole for a nose.
      const ax = abs(x);
      melt(limb(ax, v, n, 0.3, -0.02, 0.44, 0.74, 0.14, 0.3, 0.09, 0.1), 0.06, 1);
      if (x > 0) melt(tube(x, v, n, [0.14, 0.32, 0.52, 0.07, 0.42, 0.46, 0.46, 0.08, 0.74, 0.34, 0.28, 0.09]), 0.05, 1);
      carve(egg((ax - 0.42) * 0.96 + (v - 0.23) * -0.26, (v - 0.23) * 0.96 + (ax - 0.42) * 0.26, n - 0.5, 0.21, 0.11, 0.24), 0.04, 3);
      carve(max(poly(ax, v, [0, 0.18, 0.05, 0.22, 0.12, 0.0, 0.08, -0.05, 0.02, 0.04, 0, 0.02]), 0.34 - n), 0.03, 3);
      // Big teeth, the upper row over the lower.
      const t = every(x + 0.02, 6, 0.15), c = n - 0.5 + 0.34 * x * x;
      melt(limb(t, v, c, 0, -0.16, -0.04, 0, -0.36, -0.02, 0.04, 0.055), 0.02, 1);
      add(box(t, v + 0.39, c, 0.068, 0.095, 0.08, 0.04), 4);
      add(box(t, v + 0.6, c + 0.02, 0.066, 0.085, 0.08, 0.04), 4);
    }
    // Strips slanting over the brow and one eye.
    const q = (v - 0.2) * 0.69 - (x + 0.35) * 0.725, p = (v - 0.2) * 0.725 + (x + 0.35) * 0.69;
    const f = egg(x, v - 0.06, n - 0.08, 0.86, 0.9, 0.5);
    for (let i = 0; i < 3; i++) add(smax(f - 0.01 - 0.015 * i, max(abs(q + 0.07 - i * 0.17 + 0.06 * p) - 0.082, o), 0.04), 2);
  }
  // Folds of cloth down the sides.
  if (material() === 0 && dist() < 0.05) swell(0.018 * sin((n > 0.1 ? hypot(x, v) * 30 : z * 24 + 3 * x + 2 * y) + 5 * noise(x * 3, y * 3, z * 3, 4)));
  return dist();
}, { step: 0.5 });

// --- Artkey: Euphik -------------------------------------------------------------------------------
// A toad-faced ogre, bored: big drooping eyes under heavy lids, a flat wrinkled nose, a lower lip like a trough with tusks standing in it.

model('e6607f67', 'Artkey', 'Euphik', 'body lid eye pupil lip tusk mouth wart', { lid: 'body', lip: 'body', wart: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.78, 0.32, 0, 0.9), n - 0.1, 0.24), 0);
  melt(egg(x, v - 0.12, n - 0.02, 0.86, 0.74, 0.5), 0.16, 0);
  add(tube(ax, v, n, [0.78, 0.22, 0.04, 0.15, 0.95, 0.3, 0.08, 0.09]), 7);
  add(egg(x, v - 0.82, n - 0.26, 0.09, 0.14, 0.13), 0);
  if (n > -0.3) {
    // Eyes bulging out of the top of the head, lids half down.
    melt(egg(ax - 0.38, v - 0.5, n - 0.32, 0.37, 0.33, 0.31), 0.04, 1);
    if (n > 0) {
      const p = (ax - 0.4) * 0.97 - (v - 0.38) * 0.24, q = (v - 0.38) * 0.97 + (ax - 0.4) * 0.24;
      carve(egg(p, q, n - 0.66, 0.3, 0.14, 0.2), 0.03, 6);
      add(egg(p, q, n - 0.52, 0.285, 0.15, 0.12), 2);
      paint(max(hypot(p, q - 0.02) - 0.08, 0.4 - n), 3);
      melt(tube(ax, v, n, [0.1, 0.52, 0.52, 0.06, 0.38, 0.54, 0.62, 0.075, 0.7, 0.36, 0.42, 0.05]), 0.05, 1);
      // Bags under them, a broad nose, and folds that sweep out from it.
      melt(tube(ax, v, n, [0.14, 0.25, 0.54, 0.055, 0.42, 0.17, 0.58, 0.07, 0.7, 0.16, 0.38, 0.05]), 0.05, 0);
      melt(egg(x, v - 0.24, n - 0.42, 0.18, 0.36, 0.22), 0.1, 0);
      melt(egg(ax - 0.21, v + 0.05, n - 0.52, 0.25, 0.17, 0.2), 0.07, 0);
      carve(tube(ax, v, n, [0.13, -0.15, 0.76, 0.055, 0.26, -0.1, 0.74, 0.08, 0.38, -0.02, 0.64, 0.045]), 0.03, 6);
      for (let i = 0; i < 2; i++) melt(tube(ax, v, n, [0.2 + i * 0.16, 0.14 - i * 0.02, 0.52 - i * 0.05, 0.06, 0.5 + i * 0.16, 0.0, 0.48 - i * 0.08, 0.08, 0.62 + i * 0.14, -0.22, 0.38 - i * 0.1, 0.06]), 0.06, 0);
      carve(tube(ax, v, n, [0, -0.27, 0.62, 0.09, 0.44, -0.25, 0.54, 0.08, 0.76, -0.14, 0.32, 0.05]), 0.04, 6);
      // Tusks behind the lip: one in each corner, one more on the left.
      add(tube(ax, v, n, [0.72, -0.36, 0.34, 0.16, 0.76, -0.12, 0.46, 0.125, 0.68, 0.16, 0.5, 0.025]), 5);
      if (x < 0) add(tube(ax, v, n, [0.43, -0.4, 0.5, 0.14, 0.45, -0.17, 0.6, 0.11, 0.44, 0.05, 0.62, 0.025]), 5);
    }
    if (material() === 0 && dist() < 0.04) swell(0.012 * noise(x * 9, v * 9, n * 9, 6));
    // The lip: deep, thick, wider at the rim, creased from top to bottom.
    add(smax(box(x, v + 0.62, n - 0.08, 0.99 + 0.12 * (v + 0.5), 0.44, 0.52, 0.32), v + 0.29 - 0.16 * x * x, 0.12), 4);
    if (material() === 4 && dist() < 0.05) {
      const a = x * 6.5 + 1.8 * noise(x * 3, v * 2, 1, 5), r = abs(a - round(a));
      swell(-0.045 * smooth(0.16, 0.0, r) * smooth(-1.0, -0.6, v));
    }
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#e8b02c', pupil: '#17141a', tusk: '#efe6cc', mouth: '#241a1c' } });

// --- Hunger Work Studio: Revthulhu ----------------------------------------------------------------
// A three-eyed skull whose skin hangs over a square key like wet cloth: two slanted sockets and a round one above them,
// all with thick rolled rims, a nose like a big drop, folds that fan out from between them down to a hem full of points.
// Under the hem lie fat arms with suckers: one rolled up at the left, a lobe either side of the middle, one doubled up at the right.

/** The rims: round a socket, round the nose. */
const REV_SOCKET = supple([0.1, 0.22, 0.5, 0.06, 0.3, 0.41, 0.51, 0.075, 0.58, 0.54, 0.42, 0.075, 0.79, 0.48, 0.28, 0.075, 0.79, 0.27, 0.27, 0.07, 0.6, 0.11, 0.38, 0.07, 0.34, 0.09, 0.46, 0.065, 0.1, 0.22, 0.5, 0.06], 2);
const REV_NOSE = supple([0, 0.24, 0.52, 0.055, 0.1, 0.06, 0.53, 0.05, 0.19, -0.15, 0.5, 0.055, 0.11, -0.27, 0.49, 0.055, 0, -0.29, 0.49, 0.055], 2);
/** The arms: the lobe that the rolled one hangs from, the lobe and the doubled arm at the right, a short one at each side. */
const REV_ARMS = [
  [-0.15, -0.5, 0.14, 0.14, -0.16, -0.66, 0.31, 0.175, -0.19, -0.82, 0.31, 0.15, -0.28, -0.95, 0.26, 0.13],
  [0.19, -0.5, 0.14, 0.14, 0.18, -0.68, 0.31, 0.185, 0.29, -0.85, 0.32, 0.17, 0.5, -0.76, 0.32, 0.17, 0.74, -0.66, 0.24, 0.16, 0.92, -0.76, 0.12, 0.13, 0.84, -0.94, 0.12, 0.12, 0.54, -1.0, 0.18, 0.11, 0.24, -1.04, 0.16, 0.08],
  [0.8, -0.36, 0.06, 0.12, 0.92, -0.46, 0.04, 0.12, 0.98, -0.6, -0.04, 0.09],
  [-0.8, -0.34, 0.06, 0.12, -0.92, -0.42, 0.04, 0.12, -0.98, -0.56, -0.04, 0.09],
].map((t) => supple(t, 2));
model('c6b4398e', 'Hunger Work Studio', 'Revthulhu (DeathCaps x HWS)', 'body skull eye third arm cup', { skull: 'body', eye: 'skull', third: 'eye', arm: 'body', cup: 'arm' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.06, 0.05, 0.16), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (n > -0.35) {
    // The skin: folds run out from the bridge of the nose, every one of them ends in a point of the hem. A square tab stands behind the third eye.
    const w = atan2(ax, 0.25 - v), far = hypot(ax, v - 0.25), fold = cos(w * 19) * smooth(0.36, 0.7, far) * smooth(2.0, 1.5, w), fan = cos(w * 7 - 1.1) * smooth(0.3, 0.55, far);
    const hem = -0.47 - 0.07 * smooth(0.4, 0.2, ax) - 0.055 * fold + 0.14 * smooth(0.6, 0.95, ax), top = max(smax(ax - 0.44, v - 1.03 + 0.4 * x * x + 2.5 * max(0, 0.12 - n) ** 2, 0.2), 0.4 - v);
    const edge = max(ax - 0.8 - 0.13 * smooth(0.1, -0.12, v), hem - v, v - 0.98 + 0.75 * max(0, ax - 0.4));
    add(smax(min(edge, top), abs(n - 0.08) - 0.33 + 0.2 * x * x - 0.035 * fold - 0.035 * fan, 0.1), 1);
    if (n > 0 && dist() < 0.3) {
      melt(egg(x, v - 0.06, n - 0.34, 0.26, 0.36, 0.2), 0.14, 1);
      melt(tube(ax, v, n, [0.3, 0.44, 0.44, 0.06, 0.5, 0.68, 0.33, 0.06, 0.6, 0.84, 0.2, 0.05]), 0.12, 1);
      // Sockets, deep and slanted down to the nose; the third eye; the nose. Each has a floor of its own color.
      const p = (ax - 0.45) * 0.95 + (v - 0.32) * 0.31, q = (v - 0.32) * 0.95 - (ax - 0.45) * 0.31, r = hypot(x, v - 0.73);
      const drop = min(disc(x, v + 0.12, 0.15, 0.13), poly(ax, v, [0, 0.21, 0.05, 0.12, 0.145, -0.1, 0, -0.12]));
      carve(egg(p, q, n - 0.52, 0.32, 0.18 + 0.12 * p, 0.38), 0.05, 1);
      melt(wave(ax, v, n, REV_SOCKET), 0.06, 1);
      melt(hypot(r - 0.255, n - 0.46) - 0.068, 0.08, 1);
      carve(egg(x, v - 0.73, n - 0.56, 0.21, 0.21, 0.42), 0.05, 1);
      carve(max(drop, 0.2 - n), 0.05, 1);
      melt(wave(ax, v, n, REV_NOSE), 0.06, 1);
      if (material() === 1 && dist() < 0.06) {
        paint(egg(p, q, n - 0.22, 0.29, 0.155 + 0.12 * p, 0.14), 2);
        paint(max(r - 0.19, n - 0.34), 3);
        paint(max(drop - 0.01, n - 0.36), 2);
      }
    }
  }
  if (n > -0.3 && v < -0.1) {
    const p = x + 0.58, q = v + 0.75, k = n - 0.2, c = coil(p, q, k, 0.37, 1.4, 0.135, 0.4), a = atan2(q, p) * 2.2, r = hypot(p, q);
    add(c, 4);
    melt(box(x, y + 0.7, z - 0.08, 0.95, 0.27, 0.11, 0.08), 0.03, 4);
    REV_ARMS.forEach((t) => melt(wave(x, v, n, t), 0.03, 4));
    // Ribs on the inside of the arms, suckers in a row along the outside.
    if (dist() < 0.05 && material() === 4) swell(0.012 * (x < -0.2 ? 0.6 * cos(a * 6) * smooth(0.34, 0.24, r) * smooth(0.08, 0.18, r) : x > 0.34 ? 0.5 * cos(x * 44) * smooth(-0.72, -0.84, v) : 0));
    if (r > 0.2 && (q > 0 || p < 0)) add(max(ball((a - round(a)) / 2.2 * r, r - 0.37, k - 0.08, 0.06), c - 0.03), 5);
    if (x > 0.3) add(ball(every(x - 0.64, 4, 0.16), v + 0.64 - 0.1 * (x - 0.6), n - 0.42 + 0.4 * (x - 0.6) ** 2 + 0.2 * (x - 0.5), 0.055), 5);
    add(ball(ax - 1.0, abs(v + 0.47) - 0.075, n - 0.08, 0.055), 5);
  }
  return dist();
}, { step: 0.5 });

// --- Simulacra Caps: Bonerider -----------------------------------------------------------------------------------
// A grinning rider's skull under a leather helmet with a rolled brim, big round-cornered goggles pushed up, wide flaps hanging down both sides.

model('88e5421a', 'Simulacra Caps', 'Bonerider', 'body strap helmet goggle skull eye tooth', { strap: 'body', helmet: 'strap', goggle: 'helmet', skull: 'helmet', eye: 'skull', tooth: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.05, 0.06, 0.22), 0);
  // Ear flaps and straps, creased, running down to the chin.
  melt(tube(ax, v, n, [0.76, 0.4, 0.06, 0.21, 0.84, 0.0, 0.08, 0.19, 0.82, -0.4, 0.08, 0.18, 0.7, -0.76, 0.12, 0.15]), 0.1, 1);
  if (n > 0 && dist() < 0.05 && ax > 0.55) swell(0.012 * sin(v * 13 + ax * 12));
  // Helmet with a rolled brim.
  add(smax(egg(x, v - 0.5, n - 0.02, 0.88, 0.6, 0.6), 0.36 - 0.1 * x * x - v, 0.06), 2);
  if (n > -0.3) melt(tube(ax, v, n, [0, 0.43, 0.64, 0.085, 0.4, 0.38, 0.54, 0.085, 0.74, 0.25, 0.3, 0.085, 0.89, 0.18, 0.0, 0.07]), 0.03, 2);
  if (n > 0) {
    // Goggles: two fat lenses, a bridge, a band round the back.
    add(tube(ax, v, n, [0, 0.78, 0.56, 0.09, 0.36, 0.8, 0.5, 0.12, 0.74, 0.74, 0.3, 0.14, 0.9, 0.66, 0.02, 0.11]), 3);
    const e = (ax - 0.4) * 0.97 + (v - 0.78) * 0.2, f = (v - 0.78) * 0.97 - (ax - 0.4) * 0.2;
    add(box(e, f, n - 0.46, 0.38, 0.25, 0.21, 0.2), 3);
    carve(max(rect(e, f, 0.29, 0.165, 0.13), 0.62 - n), 0.03, 3);
    // Skull: broad across the cheekbones, long narrow jaw.
    add(smax(egg(x, v - 0.1, n - 0.22, 0.76, 0.56, 0.46), v - 0.38, 0.05), 4);
    melt(limb(ax, v, n, 0.28, -0.17, 0.55, 0.68, -0.04, 0.34, 0.11, 0.12), 0.06, 4);
    melt(box(x, v + 0.45, n - 0.3, 0.45 - 0.09 * smooth(-0.4, -0.8, v), 0.37, 0.31, 0.19), 0.07, 4);
    carve(egg(ax - 0.66, v + 0.36, n - 0.46, 0.15, 0.2, 0.22), 0.05, 4);
    melt(tube(ax, v, n, [0.06, 0.2, 0.66, 0.055, 0.35, 0.33, 0.62, 0.065, 0.64, 0.23, 0.46, 0.065]), 0.05, 4);
    // Slanted sockets with an eye sunk in each.
    const p = (ax - 0.355) * 0.95 - (v - 0.08) * 0.3, q = (v - 0.08) * 0.95 + (ax - 0.355) * 0.3;
    carve(egg(p, q, n - 0.64, 0.27, 0.2, 0.3), 0.03, 4);
    add(egg(p, q, n - 0.36, 0.24, 0.19, 0.1), 5);
    carve(down(poly(ax, v, [0, 0.02, 0.115, -0.2, 0.035, -0.22, 0, -0.17]), n, 0.46), 0.02, 4);
    // Two rows of teeth.
    if (ax < 0.46 && v < -0.2 && v > -0.7) {
      add(box(every(x, 6, 0.13), v + 0.36, n - 0.57, 0.057, 0.09, 0.09 - 0.3 * x * x, 0.03), 6);
      add(box(every(x, 6, 0.122), v + 0.55, n - 0.57, 0.053, 0.075, 0.08 - 0.3 * x * x, 0.03), 6);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Bro Caps: Reaper Classic -------------------------------------------------------------------------------------
// A tall key wrapped in creased cloth. The top is the mouth of a hood, a smooth thick rim with a few nicks, filled by a skull
// with flaring cheekbones and no lower jaw.

model('3e36ff9', 'Bro Caps', 'Reaper Classic', 'body rim hollow skull', { rim: 'body', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.62, 0.16, 0, 1.44), 0);
  // The hood opens towards the typist: its front edge sits lower than the back.
  const t = (z - 1.12 - 0.3 * y) * 0.958, w = (y - 0.02) * 0.958 + (z - 1.12) * 0.287;
  if (t < -0.12 && dist() < 0.05) {
    const u = abs(x) > abs(y) ? y : x, k = z * 22 + 5 * noise(u * 1.6, z * 2.2, 3, 5) + 1.2 * sin(u * 3);
    swell(0.022 * sin(k) * smooth(-0.12, -0.24, t));
  }
  if (t > -0.6) {
    const o = rect(x, w, 0.8, 0.81, 0.4 + 0.14 * smooth(0, 0.3, w));
    carve(max(-0.02 - t, o - 0.3), 0.03, 0);
    add(smax(max(o - 0.01, -o - 0.17), abs(t + 0.05) - 0.12, 0.1), 1);
    if (material() === 1 && dist() < 0.05) {
      const s = atan2(w, x) * 0.8 + 0.4 * sin(atan2(w, x) * 3 + 1);
      if (abs(s - round(s)) < 0.022) swell(-0.025);
    }
    carve(max(o + 0.16, -0.36 - t), 0.03, 2);
    // Skull: high round brow, cheekbones swept out to points, upper jaw only.
    const n = t + 0.24, v = w - 0.02;
    if (o < 0) {
      melt(egg(x, v - 0.17, n - 0.02, 0.58, 0.47, 0.38), 0.02, 3);
      melt(tube(ax, v, n, [0.24, -0.14, 0.28, 0.1, 0.48, -0.12, 0.2, 0.12, 0.58, -0.28, 0.08, 0.05]), 0.06, 3);
      melt(box(x, v + 0.36, n - 0.1, 0.27, 0.27, 0.26, 0.14), 0.08, 3);
      melt(tube(ax, v, n, [0.04, 0.12, 0.38, 0.055, 0.28, 0.23, 0.36, 0.06, 0.54, 0.09, 0.22, 0.055]), 0.05, 3);
      if (material() === 3) {
        const p = (ax - 0.29) * 0.92 - (v - 0.02) * 0.38, q = (v - 0.02) * 0.92 + (ax - 0.29) * 0.38;
        carve(max(box(p, q, n - 0.36, 0.215, 0.155, 0.3, 0.13), 0.02 - n), 0.03, 2);
        carve(down(poly(ax, v, [0, -0.05, 0.1, -0.26, 0.035, -0.28, 0, -0.22]), n, 0.12), 0.02, 2);
        if (v < -0.45 && ax < 0.27) carve(max(abs(abs(every(x, 5, 0.108)) - 0.054) - 0.014, 0.14 - n), 0.012, 3);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- KeyForge: Mulder v2 -------------------------------------------------------------------------------------------
// A tall, soft-shouldered key whose whole top is a skull: the dome is its crown, the sockets are deep, and it has no jaw at all.

model('8718e947', 'KeyForge', 'Mulder v2', 'body skull socket', { skull: 'body', socket: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.74, 0.44, 1.24, 0.34, 0.42), 0);
  if (n > 0) {
    // Crown and brow in one smooth dome, pressed in at the temples.
    melt(egg(x, v - 0.36, n - 0.16, 0.7, 0.56, 0.42), 0.16, 1);
    carve(egg(ax - 0.8, v - 0.12, n - 0.5, 0.2, 0.34, 0.24), 0.14, 1);
    melt(tube(ax, v, n, [0, 0.26, 0.56, 0.09, 0.3, 0.38, 0.54, 0.1, 0.6, 0.22, 0.4, 0.08]), 0.16, 1);
    // Cheekbones and the upper jaw.
    melt(tube(ax, v, n, [0.16, -0.16, 0.54, 0.1, 0.46, -0.14, 0.46, 0.1, 0.64, 0.06, 0.32, 0.08]), 0.1, 1);
    melt(egg(x, v + 0.3, n - 0.36, 0.4, 0.3, 0.28), 0.1, 1);
    carve(egg(ax - 0.56, v + 0.42, n - 0.5, 0.16, 0.16, 0.2), 0.12, 1);
    carve(egg((ax - 0.31) * 0.97 - (v - 0.08) * 0.2, (v - 0.08) * 0.97 + (ax - 0.31) * 0.2, n - 0.58, 0.25, 0.22, 0.38), 0.05, 2);
    carve(down(min(disc(ax - 0.06, v + 0.24, 0.075, 0.11), poly(ax, v, [0, 0.0, 0.05, -0.12, 0.14, -0.31, 0, -0.28])), n, 0.34), 0.03, 2);
    // Upper teeth, with a shadow below them.
    if (ax < 0.42 && v < -0.34 && v > -0.7) add(box(every(x, 7, 0.108), v + 0.51 - 0.1 * x * x, n - 0.57 + 0.6 * x * x, 0.047, 0.09, 0.07, 0.03), 1);
    carve(max(line(x, v, -0.32, -0.66, 0.32, -0.66, 0.035), 0.36 - n), 0.06, 2);
  }
  return dist();
}, { step: 0.65 });

// --- Simulacra Caps: Pompaskull v2 --------------------------------------------------------------------------------
// An angry skull as wide as the key itself, a small quiff on top, and a huge sulking jaw that droops at both corners.

model('8bdd8ba3', 'Simulacra Caps', 'Pompaskull v2', 'body hair eye mouth', { hair: 'body', mouth: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.24, 1.1, 0.08, 0.22), hypot(x * 0.96, max(v, 0) * 0.94) - 0.9, 0.16), 0);
  melt(egg(x, v - 0.36, n - 0.04, 0.82, 0.6, 0.54), 0.1, 0);
  // Short sides, combed back; the quiff stands up from the middle of the brow.
  const edge = 0.78 - 0.6 * smooth(0.5, 0.86, ax);
  if (v > edge && n > -0.75) {
    paint(-1, 1);
    if (dist() < 0.05) swell(0.013 * sin(v * 20 - ax * 16 + 2 * noise(x * 4, v * 4, n * 4, 2)));
  }
  if (n > -0.5 && v > 0.3) {
    const q = smin(limb(x, v, n, 0.02, 0.66, 0.46, -0.06, 0.88, 0.48, 0.1, 0.21), limb(x, v, n, -0.06, 0.88, 0.48, 0.06, 1.04, 0.26, 0.21, 0.17), 0.08);
    melt(q, 0.08, 1);
    if (material() === 1 && q < 0.04) swell(0.018 * sin((x - 0.4 * (v - 0.6)) * 30 + 1.5 * noise(x * 4, v * 4, n * 4, 2)));
  }
  if (n > 0) {
    // Brow, pinched in the middle; cheekbones drawn back in cords.
    melt(tube(ax, v, n, [0.04, 0.24, 0.62, 0.065, 0.36, 0.37, 0.6, 0.08, 0.76, 0.46, 0.34, 0.07]), 0.08, 0);
    melt(tube(ax, v, n, [0.14, -0.08, 0.6, 0.065, 0.46, -0.06, 0.56, 0.075, 0.82, 0.12, 0.3, 0.07]), 0.07, 0);
    melt(tube(ax, v, n, [0.48, -0.2, 0.5, 0.05, 0.68, -0.14, 0.4, 0.055, 0.86, -0.04, 0.2, 0.05]), 0.06, 0);
    const p = (ax - 0.38) * 0.96 + (v - 0.17) * 0.26, q = (v - 0.17) * 0.96 - (ax - 0.38) * 0.26;
    carve(egg(p, q, n - 0.64, 0.31, 0.175, 0.28), 0.04, 0);
    add(egg(p, q, n - 0.41, 0.29, 0.17, 0.11), 2);
    carve(down(poly(ax, v, [0, 0.14, 0.11, -0.08, 0.03, -0.1, 0, -0.05]), n, 0.46), 0.02, 0);
    // Muzzle, then teeth in a drooping row like a moustache.
    melt(egg(x, v + 0.28, n - 0.3, 0.62, 0.3, 0.3), 0.08, 0);
    carve(egg(ax - 0.7, v + 0.3, n - 0.44, 0.12, 0.15, 0.2), 0.06, 0);
    const b = v + 0.265 + 0.42 * x * x;
    if (ax < 0.56 && abs(b) < 0.24) {
      add(box(every(x, 8, 0.125), b - 0.075, n - 0.57 + 0.4 * x * x, 0.054, 0.08 - 0.1 * x * x, 0.08, 0.03), 3);
      add(box(every(x, 8, 0.125), b + 0.085, n - 0.56 + 0.4 * x * x, 0.054, 0.08 - 0.1 * x * x, 0.08, 0.03), 3);
    }
    // The jaw: a thick lip bowed like a frown, with a smooth chin sloping away under it to the desk.
    const j = v + 0.48 + 0.24 * x * x;
    melt(smax(smax(rect(x, v + 0.76, 0.9, 0.36, 0.1), j, 0.08), n - 0.6 + 0.24 * x * x - 0.34 * min(0, j + 0.1), 0.12), 0.04, 0);
  }
  return dist();
}, { step: 0.55 });

// --- Lividity: Moses -------------------------------------------------------------------------------------------------
// A sorrowful skull coming up through folds of flesh, cords pulled across its cheeks, and a pitted beard where the jaw should be.

model('557cde4b', 'Lividity', 'Moses', 'body strand skull tooth mark', { strand: 'skull', tooth: 'skull', mark: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.0, 0.16, 0.34), 0);
  if (n > 0) {
    // Folds running round the face like a cowl.
    melt(egg(x, v - 0.1, n - 0.02, 0.84, 0.86, 0.42), 0.1, 0);
    if (dist() < 0.06) {
      const r = hypot(ax * 1.05, (v - 0.1) * 0.8);
      if (v > -0.34 && ax > 0.4) swell(0.03 * sin(r * 30 + 3 * noise(x * 3, v * 3, 1, 6)) * smooth(0.4, 0.55, ax));
    }
    // Brow like a gable, sockets that slope away from the nose.
    const k = ax * (1 + 0.62 * smooth(0.42, 0.98, v));
    melt(egg(k, v - 0.36, n - 0.22, 0.54, 0.5, 0.33), 0.05, 2);
    melt(box(x, v + 0.04, n - 0.4, 0.3, 0.2, 0.2, 0.1), 0.08, 2);
    melt(tube(ax, v, n, [0.03, 0.44, 0.62, 0.06, 0.28, 0.45, 0.6, 0.075, 0.6, 0.18, 0.42, 0.055]), 0.05, 2);
    const p = (ax - 0.3) * 0.86 - (v - 0.22) * 0.5, q = (v - 0.22) * 0.86 + (ax - 0.3) * 0.5;
    carve(egg(p, q, n - 0.56, 0.23, 0.15, 0.4), 0.03, 2);
    melt(tube(ax, v, n, [0.03, 0.34, 0.64, 0.04, 0.1, 0.1, 0.66, 0.045, 0.12, -0.04, 0.62, 0.04]), 0.04, 2);
    carve(down(poly(ax, v, [0, 0.24, 0.08, 0.02, 0.05, -0.04, 0, -0.01]), n, 0.42), 0.02, 2);
    // Cords across the cheeks.
    melt(tube(ax, v, n, [0.24, 0.0, 0.52, 0.09, 0.48, 0.01, 0.42, 0.075, 0.7, 0.1, 0.28, 0.06]), 0.04, 1);
    melt(tube(ax, v, n, [0.26, -0.15, 0.5, 0.085, 0.5, -0.17, 0.4, 0.075, 0.74, -0.08, 0.26, 0.06]), 0.04, 1);
    paint(max(ax - 0.36, 0.2 - n, abs(v + 0.05) - 0.2), 2);
    // A row of blunt teeth.
    if (v < -0.1 && v > -0.42) add(egg(every(x, 6, 0.13), v + 0.27 + 0.16 * x * x, n - 0.57 + 0.3 * x * x, 0.076, 0.08, 0.1), 3);
    // Cuffs either side of the beard, creased across.
    if (v < -0.25) {
      melt(egg(ax - 0.68, v + 0.6, n - 0.1, 0.36, 0.32, 0.28), 0.12, 0);
      melt(limb(ax, v, n, 0.46, -0.44, 0.36, 0.92, -0.36, 0.16, 0.08, 0.07), 0.04, 0);
      if (ax > 0.42) {
        if (dist() < 0.05) swell(0.008 * sin((v - 0.2 * ax) * 30));
        paint(poly(ax, v, [0.44, -0.44, 0.62, -0.48, 0.6, -0.74, 0.5, -0.72]), 4);
      }
      melt(egg(x, v + 0.56, n - 0.3, 0.38, 0.32, 0.24), 0.05, 0);
      if (dist() < 0.06 && ax < 0.36) {
        const j = floor((v + 0.9) / 0.125), a = x / 0.14 + (j & 1) * 0.5;
        swell(-0.06 * smooth(0.068, 0.03, hypot((a - round(a)) * 0.14, v + 0.9 - (j + 0.5) * 0.125)));
      }
    }
  }
  return dist();
}, { step: 0.55 });

// --- Lividity: Viscera ----------------------------------------------------------------------------------------------
// A rib cage laid flat over the key: a broad breastbone, thick ribs with deep gaps between them, and fat coils of gut along the front.

model('9ac3cf13', 'Lividity', 'Viscera', 'body rib gut', { rib: 'body', gut: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.14, 0, 0.9), y < -0.45 ? 2 : 0);
  // Fat ribs, level at the collar, drooping a little at the waist, running down both sides. The collar bones are thicker.
  const q = y + 0.03 * ax + 0.16 * ax * smooth(0.2, -0.5, y) + 0.04 * z - 0.12, k = every(q - 0.1, 6, 0.25), fat = 0.03 * smooth(0.5, 0.62, q);
  const over = cap(x, y, z, 0.8, 0.16, -0.03, 1.02) - 0.02;
  if (over < 0.3) add(smax(hypot(k, over) - 0.09 - fat, max(0.08 - z, -0.7 - q), 0.06), 1);
  // Breastbone: broad at the collar, narrow at the waist, the ribs flowing into it.
  if (z > 0.6) melt(smax(rect(x, y - 0.11, 0.16 + 0.1 * smooth(0.0, 0.75, y), 0.69, 0.1), abs(z - 1.03) - 0.12, 0.08), 0.12, 1);
  if (y < 0.0) {
    // The gut fills the front down to the desk: rolled up on one side, folded over itself on the other.
    const f = (y + 0.76) * 0.8 + (z - 0.62) * 0.6, e = (z - 0.62) * 0.8 - (y + 0.76) * 0.6;
    add(box(x, y + 0.64, z - 0.36, 0.91, 0.34, 0.35, 0.2), 2);
    const o = rect(x, f + 0.06, 0.92, 0.46, 0.24);
    add(smax(o + 0.04, abs(e) - 0.17, 0.12), 2);
    const g = (x + 0.45) * 0.96 + (f + 0.04) * 0.26, h = (f + 0.04) * 0.96 - (x + 0.45) * 0.26;
    add(smax(coil(g * 0.82, h * 1.05, e - 0.12, 0.36, 1.05, 0.165, 0.55), o, 0.14), 2);
    add(tube(x, f, e, [0.08, 0.1, 0.14, 0.16, 0.26, 0.28, 0.17, 0.17, 0.56, 0.22, 0.17, 0.18, 0.8, 0.0, 0.1, 0.17, 0.84, -0.26, 0.02, 0.16]), 2);
    add(tube(x, f, e, [0.12, -0.3, 0.1, 0.16, 0.3, -0.06, 0.16, 0.17, 0.5, -0.12, 0.16, 0.17, 0.54, -0.34, 0.08, 0.15]), 2);
  }
  return dist();
}, { step: 0.55 });

// --- Maison of the West: The Longest Hug --------------------------------------------------------------------------------
// A tall key held from both sides by a pair of skeleton hands, fingers laced over the top and down the front.

const hugNear = [
  [0.6, -0.4, 1.24, 0.46, -0.66, 1.16, 0.35, -0.79, 0.9, 0.26, -0.87, 0.66],
  [0.54, -0.34, 1.3, 0.2, -0.56, 1.28, 0.0, -0.74, 1.04, -0.16, -0.84, 0.72],
  [0.5, -0.27, 1.32, 0.1, -0.4, 1.36, -0.32, -0.56, 1.28, -0.6, -0.72, 1.02, -0.74, -0.84, 0.7],
  [0.48, -0.2, 1.32, 0.05, -0.21, 1.37, -0.4, -0.3, 1.32, -0.72, -0.4, 1.12, -0.88, -0.46, 0.76],
  [0.46, -0.12, 1.32, 0.08, -0.04, 1.35, -0.34, -0.08, 1.31, -0.66, -0.14, 1.18, -0.82, -0.18, 0.9],
], hugFar = [
  [-0.5, 0.2, 1.32, -0.06, 0.15, 1.34, 0.34, 0.12, 1.31, 0.66, 0.1, 1.2, 0.82, 0.08, 0.9],
  [-0.5, 0.28, 1.33, -0.05, 0.32, 1.36, 0.38, 0.32, 1.33, 0.7, 0.32, 1.18, 0.86, 0.32, 0.84],
  [-0.5, 0.36, 1.33, -0.05, 0.48, 1.35, 0.36, 0.52, 1.31, 0.66, 0.54, 1.16, 0.84, 0.56, 0.84],
  [-0.5, 0.44, 1.31, -0.08, 0.63, 1.31, 0.28, 0.7, 1.25, 0.54, 0.74, 1.1, 0.72, 0.8, 0.82],
];

/** A finger: bones thin in the middle and knobbly where they meet. */
const hugFinger = (x, y, z, p) => {
  let d = 9;
  for (let i = 0; i < p.length - 3; i += 3) {
    const a = p[i], b = p[i + 1], c = p[i + 2], e = p[i + 3] - a, f = p[i + 4] - b, g = p[i + 5] - c;
    const t = clamp(((x - a) * e + (y - b) * f + (z - c) * g) / (e * e + f * f + g * g)), u = (2 * t - 1) ** 2;
    d = min(d, hypot(x - a - e * t, y - b - f * t, z - c - g * t) - 0.062 - 0.03 * u * u);
  }
  return d;
};

model('b775666f', 'Maison of the West', 'The Longest Hug', 'body hand far', { hand: 'body', far: 'hand' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.62, 0.08, 0.02, 1.36), 0);
  z -= 0.12;
  if (dist() < 0.4) {
    let d = 9;
    for (const p of hugFar) d = min(d, hugFinger(x, y, z, p));
    // Wrist bones, and the forearm hanging down the side.
    d = min(d, egg(x + 0.57, y - 0.33, z - 1.29, 0.15, 0.19, 0.1), tube(x, y, z, [-0.66, 0.24, 1.2, 0.08, -0.88, 0.22, 0.66, 0.065, -1.03, 0.22, -0.04, 0.09]), tube(x, y, z, [-0.66, 0.42, 1.2, 0.08, -0.88, 0.42, 0.66, 0.06, -1.03, 0.42, -0.04, 0.08]));
    add(d, 2);
    d = 9;
    for (const p of hugNear) d = min(d, hugFinger(x, y, z, p));
    d = min(d, egg(x - 0.57, y + 0.26, z - 1.29, 0.15, 0.2, 0.1), tube(x, y, z, [0.66, -0.18, 1.2, 0.08, 0.88, -0.14, 0.66, 0.065, 1.03, -0.12, -0.04, 0.09]), tube(x, y, z, [0.66, -0.36, 1.2, 0.08, 0.88, -0.34, 0.66, 0.06, 1.03, -0.32, -0.04, 0.08]));
    add(d, 1);
  }
  return dist();
}, { step: 0.6 });

// --- Archetype: Sýn (Reaper) ------------------------------------------------------------------------------------------
// A squat skull with big beads for eyes, looking out from under a smooth cowl that hangs to the ground behind it.

model('f9bbfb7a', 'Archetype', 'Sýn (Reaper)', 'body hood skull eye hole', { hood: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.98, 0.03, 0, 0.14), 0);
  // The cowl: a dome with a seam up the middle and a soft fold either side. Its hem juts out over the face.
  const hem = 0.02 + 0.05 * smooth(0.4, 0, ax) - 0.14 * smooth(0.55, 0.92, ax);
  const fold = 0.025 * cos(ax * 6) * smooth(-0.1, 0.3, v) - 0.025 * max(0, 1 - ax * 14);
  const e = smin(smax(wedge(x, y, z, 0.86, 0.38, 1.12, 0.4, 0.36), hypot(x * 0.92, max(v, 0) * 0.92) - 0.94, 0.2), egg(x, v - 0.22, n - 0.0, 0.86, 0.62, 0.6), 0.16) - fold;
  add(smax(e, min(hem - v, n + 0.04 + 0.2 * smooth(0.8, 0.95, ax)), 0.05), 1);
  if (dist() < 0.04 && material() === 1) swell(0.0035 * (n > 0.1 ? sin(x * 36) * sin(v * 36) : sin(y * 36) * sin(z * 36)));
  if (n > -0.3 && v < 0.3) {
    // Skull, broad across the cheekbones, tapering to a narrow upper jaw near the ground.
    add(smax(smax(rect(x, v + 0.33, 0.89 - 0.3 * smooth(-0.45, -0.95, v), 0.6, 0.28), n - 0.38 + 0.24 * x * x, 0.24), 0.13 - z, 0.16), 2);
    melt(tube(ax, v, n, [0.2, -0.42, 0.42, 0.1, 0.48, -0.45, 0.36, 0.12, 0.76, -0.28, 0.16, 0.1]), 0.1, 2);
    carve(egg(ax - 0.49, v + 0.14, n - 0.48, 0.26, 0.22, 0.2), 0.06, 2);
    add(ball(ax - 0.49, v + 0.14, n - 0.36, 0.205), 3);
    // Nose slits, then the upper jaw with a gap in the middle.
    melt(egg(x, v + 0.22, n - 0.34, 0.2, 0.22, 0.14), 0.1, 2);
    carve(down(disc((ax - 0.085) * 0.94 + (v + 0.27) * 0.34, (v + 0.27) * 0.94 - (ax - 0.085) * 0.34, 0.052, 0.12), n, 0.3), 0.015, 4);
    melt(egg(x, v + 0.66, n - 0.24, 0.36, 0.2, 0.24), 0.1, 2);
    carve(max(rect(x, v + 0.8, 0.028, 0.1, 0.02), 0.16 - n), 0.02, 4);
    carve(egg(ax - 0.52, v + 0.68, n - 0.34, 0.15, 0.12, 0.2), 0.08, 2);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1b20', hole: '#17151a' } });

// --- KBK-KWK: Death Lives FC ----------------------------------------------------------------------------------------
// A tall plain key. Its top is a face made of two planks, with a skull's eyes and nose glaring through the gap between them.

model('db6d356f', 'KBK-KWK', 'Death Lives FC', 'body face eye', { face: 'body', eye: 'face' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0, 1.2), 0);
  if (z > 0.8) {
    const w = y - 0.04, t = z - 1.2;
    paint(max(rect(x, w, 0.67, 0.67, 0.1), -0.13 - t), 1);
    // Everything but the planks is cut down a step.
    carve(max(rect(x, w - 0.6, 0.4, 0.09, 0.02), -0.13 - t), 0.02, 1);
    carve(max(rect(x, w + 0.55, 0.42, 0.1, 0.02), -0.13 - t), 0.02, 1);
    carve(max(rect(x, w - 0.12, 0.62, 0.16, 0.03), -0.2 - t), 0.02, 1);
    // Nose, lids and the eyes behind them.
    add(max(poly(ax, w, [0, 0.24, 0.07, 0.16, 0.14, -0.02, 0, -0.02]), abs(t + 0.1) - 0.09), 1);
    add(max(poly(ax, w, [0.14, -0.04, 0.2, 0.03, 0.58, 0.2, 0.66, 0.2, 0.66, -0.04]), abs(t + 0.1) - 0.09), 1);
    add(max(rect(ax - 0.34, w - 0.12, 0.26, 0.16, 0.02), abs(t + 0.18) - 0.05), 2);
    carve(max(disc(ax - 0.055, w - 0.07, 0.035, 0.045), -0.18 - t), 0.01, 2);
    // Planks, a little proud and roughly planed; posts and rivets at the corners.
    add(smax(rect(x, w - 0.39, 0.67, 0.12, 0.03), abs(t + 0.02) - 0.06, 0.03), 1);
    add(smax(rect(x, w + 0.24, 0.67, 0.2, 0.03), abs(t + 0.02) - 0.06, 0.03), 1);
    add(max(rect(ax - 0.36, w + 0.55, 0.03, 0.1, 0.01), abs(t + 0.05) - 0.06), 1);
    carve(max(abs(hypot(ax - 0.53, w + 0.55) - 0.055) - 0.02, -0.05 - t), 0.01, 1);
    add(max(rect(ax - 0.42, w - 0.58, 0.03, 0.08, 0.01), abs(t + 0.08) - 0.06), 1);
    if (dist() < 0.04 && material() === 1 && t > -0.03) swell(0.008 * noise(x * 5, w * 24, 1, 4));
  }
  return dist();
}, { step: 0.7 });

// --- Navacaps: Dethmask ----------------------------------------------------------------------------------------------
// The whole key is a scowling mask like a lump of clay: ringed eyes, a small nose hole, fat worn teeth, little horns at the top corners.

model('f47f4f81', 'Navacaps', 'Dethmask', 'body mask horn eye', { mask: 'body', horn: 'mask', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.34, 0.9, 0.0, 0.24), 0);
  if (n > -0.3) {
    add(tube(ax, v, n, [0.56, 0.58, 0.08, 0.2, 0.66, 0.74, 0.18, 0.16, 0.74, 0.9, 0.25, 0.1, 0.77, 1.04, 0.27, 0.025]), 2);
    // The mask: a broad dome, as wide and as tall as the key.
    add(smax(rect(x, v + 0.0, 0.93, 0.86, 0.64), egg(x, v + 0.02, n + 0.14, 1.34, 1.3, 0.54), 0.2), 1);
  }
  if (n > 0) {
    // Heavy lids sloping to the nose, pouches below, so that each eye sits in a ring.
    melt(tube(ax, v, n, [0.06, 0.06, 0.38, 0.09, 0.34, 0.31, 0.38, 0.1, 0.66, 0.36, 0.28, 0.09]), 0.12, 1);
    melt(tube(ax, v, n, [0.66, 0.32, 0.28, 0.09, 0.75, 0.02, 0.24, 0.09, 0.5, -0.2, 0.31, 0.11, 0.16, -0.1, 0.38, 0.08]), 0.12, 1);
    const p = (ax - 0.42) * 0.94 + (v - 0.07) * 0.34, q = (v - 0.07) * 0.94 - (ax - 0.42) * 0.34;
    carve(egg(p, q, n - 0.46, 0.27, 0.185, 0.26), 0.04, 1);
    add(egg(p, q, n - 0.28, 0.24, 0.18, 0.1), 3);
    carve(down(poly(ax, v, [0, -0.1, 0.09, -0.31, 0, -0.27]), n, 0.2), 0.03, 0);
    // Teeth like river stones, worn flat.
    for (const [a, b, r] of [[-0.69, -0.56, 0.18], [-0.32, -0.7, 0.2], [0.09, -0.74, 0.19], [0.46, -0.69, 0.18], [0.77, -0.53, 0.15]]) melt(box(x - a, v - b, n - 0.21 + 0.2 * a * a, r - 0.01, r, 0.22, 0.14), 0.015, 1);
    if (dist() < 0.05 && material() === 1) swell(0.014 * noise(x * 5, v * 5, 1, 8));
  }
  return dist();
}, { step: 0.55 });

// --- ProjectKey: Soul Eater ------------------------------------------------------------------------
// A big scowling skull under the brim of a samurai helmet, with a round badge, a curled crest and two horns; smoke rolls round its jaw.

const SOUL_SKULL = [0, 0.16, 0.4, 0.24, 0.66, 0.36, 0.76, 0.24, 0.74, 0.02, 0.66, -0.18, 0.5, -0.32, 0.37, -0.42, 0.35, -0.66, 0, -0.7];
const SOUL_EYE = [0.15, -0.12, 0.21, -0.03, 0.52, 0.12, 0.58, 0.03, 0.47, -0.16, 0.24, -0.2];
const SOUL_CREST = [0.12, 0.62, 0.0, 0.12, 0.2, 0.78, 0.03, 0.12, 0.29, 0.92, 0.05, 0.12, 0.42, 0.97, 0.05, 0.11];

model('4c07909f', 'ProjectKey', 'Soul Eater', 'body skull eye crest emblem horn tab rope', { emblem: 'body', horn: 'skull', tab: 'crest', rope: 'tab' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.08, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 1.36, 0.24, 0.1), 0);
  if (dist() > 0.8) return dist() - 0.55;
  // Braided cords down both sides.
  if (ax > 0.8 && z > 0.12) {
    const w = every(y + 0.02, 3, 0.4), t = ax - 0.93 + 0.1 * z;
    add(max(hypot(w, t) - 0.11, z - 0.84, 0.14 - z) - 0.018 * sin(z * 34 + w * 16), 7);
  }
  if (n > 0) {
    // Helmet bowl, then the skull: a domed mask with cheekbones, scowling sockets and a row of teeth.
    melt(egg(x, v - 0.5, n - 0.16, 0.84, 0.5, 0.3), 0.05, 0);
    add(smax(poly(ax, v, SOUL_SKULL), egg(x, v + 0.12, n - 0.08, 1.05, 1.05, 0.44), 0.12), 1);
    melt(limb(ax, v, n, 0.1, -0.02, 0.5, 0.64, 0.24, 0.36, 0.07, 0.06), 0.05, 1);
    melt(limb(ax, v, n, 0.36, -0.28, 0.42, 0.68, -0.06, 0.32, 0.07, 0.06), 0.06, 1);
    carve(max(poly(ax, v, SOUL_EYE), 0.32 - n), 0.05, 2);
    carve(max(poly(ax, v, [0, -0.22, 0.09, -0.42, 0.03, -0.44, 0, -0.4]), 0.36 - n), 0.02, 2);
    add(egg(every(x, 5, 0.13), v + 0.62, n - 0.44, 0.062, 0.1, 0.08), 1);
    // The brim, a thick hoop with drooping ends.
    add(tube(ax, v, n, [0, 0.2, 0.5, 0.09, 0.34, 0.25, 0.46, 0.09, 0.68, 0.37, 0.36, 0.09, 0.92, 0.5, 0.16, 0.08]), 0);
    // Crest: a round badge with a small skull in it, two curled arms.
    add(max(disc(x, v - 0.5, 0.31), abs(n - 0.42) - 0.11), 3);
    add(smax(poly(ax, v, [0.1, 0.28, 0.52, 0.33, 0.24, 0.58]), abs(n - 0.4) - 0.08, 0.03), 3);
    carve(max(disc(x, v - 0.5, 0.2), 0.46 - n), 0.02, 4);
    add(max(min(disc(x, v - 0.54, 0.125, 0.1), rect(x, v - 0.42, 0.055, 0.07, 0.02)), abs(n - 0.46) - 0.05), 3);
    carve(max(min(disc(ax - 0.055, v - 0.54, 0.036), disc(x, v - 0.46, 0.018)), 0.4 - n), 0.01, 4);
    add(tube(ax, v, n - 0.4, SOUL_CREST), 3);
    add(ball(ax - 0.45, v - 0.87, n - 0.46, 0.11), 3);
    // Horns out of round sockets.
    melt(hypot(hypot(ax - 0.66, v - 0.5) - 0.19, n - 0.34) - 0.06, 0.03, 0);
    add(tube(ax, v, n, [0.66, 0.48, 0.34, 0.19, 0.71, 0.66, 0.52, 0.165, 0.78, 0.84, 0.64, 0.11, 0.8, 1.04, 0.68, 0.025]), 5);
    // Smoke, knobs and tabs along the jaw.
    melt(tube(ax, v, n, [0.44, -0.62, 0.32, 0.1, 0.68, -0.54, 0.3, 0.1, 0.86, -0.38, 0.2, 0.09, 0.93, -0.12, 0.12, 0.08, 0.9, 0.08, 0.14, 0.06]), 0.04, 0);
    melt(tube(ax, v, n, [0.5, -0.78, 0.28, 0.09, 0.74, -0.7, 0.24, 0.09, 0.9, -0.56, 0.14, 0.07]), 0.04, 0);
    carve(tube(ax, v, n, [0.68, -0.42, 0.36, 0.05, 0.82, -0.26, 0.28, 0.06, 0.88, -0.1, 0.22, 0.03]), 0.03, 0);
    add(tube(ax, v, n, [0.17, -0.94, 0.34, 0.09, 0.17, -0.84, 0.46, 0.07, 0.15, -0.72, 0.5, 0.02]), 0);
    add(box(ax - 0.44 - 0.2 * (v + 0.92), v + 0.92, n - 0.3, 0.12, 0.12, 0.1, 0.04), 6);
    add(egg(ax - 0.82, v + 0.88, n - 0.24, 0.11, 0.11, 0.1), 0);
  }
  return dist();
}, { step: 0.7 });

// --- SM caps: SM X Bro Caps - Bang Pilot -----------------------------------------------------------
// A flight helmet that is all mouth: an arch of gums and thick teeth round a curly-haired skull that nearly fills it.

const BANG_CURLS = [[0.0, 0.44, 0.24], [0.25, 0.42, 0.24], [0.49, 0.34, 0.24], [0.68, 0.16, 0.28], [0.71, -0.08, 0.29], [0.68, -0.32, 0.3], [0.6, -0.55, 0.3]];

model('14d5669a', 'SM caps', 'SM X Bro Caps - Bang Pilot', 'body gum tooth hair skull grin eye lens badge pad bolt tongue', {
  grin: 'skull', badge: 'body', pad: 'body', bolt: 'body', tongue: 'gum', lens: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.09, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.16, 1.42, 0.38, 0.14), 0);
  // Ear cups.
  melt(egg(ax - 0.88, v + 0.06, n - 0.04, 0.2, 0.5, 0.36), 0.03, 0);
  melt(egg(ax - 0.9, v - 0.5, n - 0.06, 0.12, 0.16, 0.2), 0.03, 0);
  paint(max(disc(v + 0.06, n - 0.04, 0.32, 0.22), 0.98 - ax), 9);
  paint(max(disc(v - 0.5, n - 0.06, 0.1, 0.11), 0.95 - ax), 9);
  if (n > -0.1) {
    const hole = rect(x, v + 0.06, 0.77, 0.7, 0.3);
    carve(max(hole, 0.02 - n), 0.05, 3);
    // Lens in the brow, a rabbit scratched left of it, a badge to the right.
    melt(egg(x, v - 0.94, n - 0.28, 0.27, 0.2, 0.26), 0.05, 0);
    add(ball(x, v - 0.95, n - 0.43, 0.16), 7);
    raise(disc(x - 0.48, v - 0.86, 0.15, 0.09), 0.03, 8);
    raise(min(line(x, v, -0.48, 0.8, -0.46, 0.84, 0.045), line(x, v, -0.5, 0.84, -0.6, 0.9, 0.022), line(x, v, -0.48, 0.86, -0.51, 0.97, 0.022)), 0.03, 8);
    // Curls.
    for (const [a, b, c] of BANG_CURLS) {
      const p = ax - a, q = v - b, t = n - c;
      if (abs(p) < 0.24 && abs(q) < 0.24) add(min(ring(p, q, t - 0.06, 0.088, 0.045), ball(p, q, t, 0.12), ball(p, q, t - 0.08, 0.042)), 3);
    }
    // The skull.
    if (hypot(x, v + 0.1) < 0.86) {
      add(smin(egg(x, v - 0.03, n - 0.27, 0.6, 0.41, 0.35), egg(x, v + 0.36, n - 0.3, 0.36, 0.28, 0.26), 0.1), 4);
      melt(limb(ax, v, n, 0.08, 0.13, 0.61, 0.48, 0.17, 0.43, 0.065, 0.055), 0.05, 4);
      melt(limb(ax, v, n, 0.24, -0.23, 0.5, 0.49, -0.13, 0.36, 0.06, 0.05), 0.05, 4);
      carve(egg(ax - 0.25, v + 0.02, n - 0.59, 0.18, 0.15, 0.19), 0.03, 6);
      carve(max(poly(ax, v, [0, -0.13, 0.08, -0.29, 0, -0.25]), 0.4 - n), 0.02, 6);
      const u = every(x, 6, 0.112);
      add(min(egg(u, v + 0.43, n - 0.51 + x * x * 0.8, 0.057, 0.075, 0.07), egg(u, v + 0.57, n - 0.49 + x * x * 0.8, 0.057, 0.07, 0.07)), 5);
    }
    // Tongue, then gums and teeth, one row curving up and one down.
    melt(egg(x, v + 0.7, n - 0.22, 0.5, 0.09, 0.2), 0.02, 11);
    const up = v - 0.74 + 0.3 * x * x, lo = v + 0.98 - 0.24 * x * x, e = max(ax - 0.78, 0), k = n - 0.42 + 0.2 * x * x;
    add(hypot(up * 0.9, k + 0.02, e) - 0.12, 1);
    add(hypot(lo * 0.9, k + 0.02, e) - 0.125, 1);
    const g = every(x, 7, 0.222);
    add(egg(g, up + 0.17, k - 0.05, 0.122, 0.18, 0.16), 2);
    add(egg(g, lo - 0.17, k - 0.05, 0.122, 0.165, 0.16), 2);
    add(hypot(hypot(ax - 0.84, v + 0.98) - 0.055, n - 0.36) - 0.035, 10);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1a181b' } });

// --- KrakenKap: Threadward -------------------------------------------------------------------------
// A square lump of a head with eyes in its upper corners, and a wide mouth sewn up in a hurry with a few fat stitches.

const THREADWARD_STITCH = [
  [-0.82, -0.1, 0.22, -0.84, -0.6, 0.22], [-0.5, -0.12, 0.42, -0.76, -0.33, 0.34], [-0.72, -0.33, 0.36, -0.46, -0.6, 0.38], [-1.02, -0.1, -0.06, -1.0, -0.48, 0.0],
  [-0.2, -0.1, 0.5, 0.14, -0.6, 0.47], [0.18, -0.08, 0.5, -0.14, -0.56, 0.49],
  [0.6, -0.16, 0.4, 0.48, -0.62, 0.38], [0.96, -0.06, 0.14, 0.88, -0.5, 0.2],
  [0.34, 0.88, 0.26, 0.36, 1.0, 0.1], [0.62, 0.82, 0.2, 0.68, 0.94, 0.04], [0.88, 0.54, 0.12, 0.96, 0.58, -0.04],
];

model('b5aec131', 'KrakenKap', 'Threadward', 'body thread eye socket nose', { socket: 'body', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.34, 1.34, 0.4, 0.24), hypot(x * 0.8, y * 0.8, z * 0.3) - 1.08, 0.2), 0);
  if (n > -0.1) {
    // Brow and snout swell between the eyes; the lower lip sticks out under a sagging mouth.
    melt(egg(x, v - 0.78, n - 0.28, 0.62, 0.2, 0.2), 0.12, 0);
    melt(egg(x, v - 0.24, n - 0.38, 0.27, 0.38, 0.18), 0.12, 0);
    const mouth = v + 0.34 + 0.06 * sin(x * 4.4 + 0.6) - 0.1 * x * x;
    melt(egg(x, mouth + 0.28, n - 0.28, 0.84, 0.24, 0.24), 0.08, 0);
    carve(max(abs(mouth) - 0.05, ax - 1.1, 0.1 - n), 0.05, 4);
    const p = ax - 0.56, q = v - 0.42 - 0.04 * x;
    paint(max(hypot(p, q * 0.92) - 0.28 - 0.018 * sin(atan2(q, p) * 7), 0.1 - n), 3);
    carve(egg(p, q, n - 0.5, 0.22, 0.22, 0.2), 0.06, 3);
    add(ball(p, q + 0.03, n - 0.38, 0.155), 2);
    carve(egg(ax - 0.1, v - 0.24 + ax * 0.6, n - 0.58, 0.065, 0.11, 0.14), 0.03, 4);
  }
  if (dist() < 0.06 && material() === 0) swell(0.014 * noise(x * 5, y * 5, z * 5, 3) + 0.008 * sin(x * 16 + 6 * noise(x * 2, v * 2, 1, 4)));
  let t = 9;
  for (const s of THREADWARD_STITCH) t = min(t, limb(x, v, n, s[0], s[1], s[2], s[3], s[4], s[5], 0.1, 0.095));
  add(t, 1);
  return dist();
}, { step: 0.7, defaults: { eye: '#f1efec' } });

// --- trmk: Ominous Pinhead -------------------------------------------------------------------------
// A tin mask with a fin for a nose, heavy brows, a grille in an arched mouth and pins driven in all round the edge.

const PINHEAD_PINS = [[0.4, 0.8, 0.3, 0.45, 0.94, 0.46], [0.74, 0.76, 0.2, 0.88, 0.88, 0.34], [0.86, 0.42, 0.16, 1.03, 0.47, 0.28], [0.88, 0.08, 0.18, 1.06, 0.1, 0.3], [0.78, -0.24, 0.28, 0.9, -0.25, 0.46]];

model('ec243f7f', 'trmk', 'Ominous Pinhead', 'body eye slot pin drip mouth', { mouth: 'body', slot: 'eye', drip: 'pin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.06, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.93, 0.26, 1.38, 0.34, 0.16), (n - 0.36 - 0.75 * (v + 0.7)) * 0.8, 0.05), 0);
  if (n > -0.1) {
    // Cheeks folded back on either side of the jaw.
    melt(tube(ax, v, n, [0.62, -0.28, 0.32, 0.07, 0.78, -0.5, 0.26, 0.09, 0.86, -0.86, 0.06, 0.08]), 0.08, 0);
    const jaw = max(disc(x, v + 0.68, 0.66, 0.54), -0.64 - v);
    raise(jaw, 0.07, 0, 0.07);
    raise(jaw + 0.1, 0.035, 5, 0.03);
    const u = every(x, 6, 0.16), i = min(2, floor(ax / 0.16));
    sink(rect(u, v + 0.43 + 0.025 * i * i, 0.05, 0.155 - 0.03 * i, 0.045), 0.08, 2, 0.02);
    // An eye in a ring on either side, and the fin: a ridge like a tent that climbs from between them to a point over the top edge.
    melt(egg(x, v - 0.54, n - 0.22, 0.78, 0.38, 0.22), 0.1, 0);
    melt(hypot(hypot(ax - 0.38, v - 0.26) - 0.2, n - 0.4) - 0.045, 0.06, 0);
    add(egg(ax - 0.38, v - 0.26, n - 0.38, 0.18, 0.18, 0.08), 1);
    melt(smax((ax + 0.13 * (n - 0.44 - 0.42 * v)) * 0.98, max(-v - 0.02, v - 1.08 + 0.12 * n, n - 0.42 - 0.42 * v), 0.06) - 0.05, 0.08, 0);
    // Rust run down from every pin and out of the eyes.
    raise(min(line(ax, v, 0.33, 0.52, 0.38, 0.76, 0.032), line(ax, v, 0.3, 0.02, 0.28, -0.08, 0.025), line(ax, v, 0.42, 0.02, 0.43, -0.12, 0.025), line(ax, v, 0.71, 0.5, 0.73, 0.72, 0.026), line(ax, v, 0.74, -0.48, 0.76, -0.24, 0.026), line(ax, v, 0.82, 0.2, 0.86, 0.4, 0.026)), 0.012, 4, 0.01);
  }
  if (dist() < 0.04 && material() === 0) swell(0.012 * noise(x * 6, v * 6, z * 6, 3));
  let t = 9;
  for (const p of PINHEAD_PINS) t = min(t, limb(ax, v, n, p[0], p[1], p[2], p[3], p[4], p[5], 0.048, 0.05));
  add(t, 3);
  return dist();
}, { step: 0.7, defaults: { pin: '#2a2422' } });

// --- Crystal Pieces: Skeleton Drageris -------------------------------------------------------------
// A tubby little dragon that is only half alive: skin on one side, bones on the other. The head with its
// broad flat snout is wider than the body and more than half the height; arms folded on a round belly.

// These figures sit up straighter than a mask, so their frame leans back less than the usual one.
const UP = cos(0.86), FR = sin(0.86);

model('483227cb', 'Crystal Pieces', 'Skeleton Drageris', 'body bone muzzle belly guts eye iris socket glow horn spike hair claw mouth tooth limb wing', {
  muzzle: 'body', guts: 'socket', horn: 'bone', spike: 'horn', hair: 'body', claw: 'tooth', mouth: 'socket', tooth: 'bone', limb: 'bone', wing: 'limb', glow: 'socket', iris: 'socket',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * UP + Z * FR, n = Z * UP - y * FR, R = x > 0.03;
  begin();
  // Belly, rump and the ribs that show where the skin stops.
  add(smax(cap(x, y, z, 0.86, 0.4, 0, 0.95), n - 0.42, 0.2), R ? 15 : 0);
  melt(egg(x, v + 0.5, n - 0.2, 0.8, 0.52, 0.42), 0.1, R ? 15 : 0);
  const head = smax(egg(x, y - 0.02, z - 1.08, 1.0, 0.92, 0.6), n - 0.54, 0.3);
  if (min(dist(), head) > 0.6) return min(dist(), head) - 0.4;
  if (n > 0) {
    paint(max(disc(x, v + 0.56, 0.56, 0.5), 0.1 - n), R ? 4 : 3);
    if (dist() < 0.05 && (material() === 3 || material() === 4)) swell(R ? 0.03 * abs(sin(v * 15 - x * 1.4)) : 0.014 * abs(sin(v * 11)));
  }
  // Arms folded on the belly, feet below.
  melt(tube(ax, v, n, [0.86, -0.22, 0.3, 0.19, 0.84, -0.44, 0.5, 0.17, 0.5, -0.42, 0.66, 0.13]), 0.03, R ? 15 : 0);
  if (n > 0) for (const a of [-0.1, 0, 0.1]) add(limb(ax, v, n, 0.48, -0.38 + a, 0.7, 0.28, -0.42 + 1.4 * a, 0.72, 0.07, 0.04), R ? 1 : 12);
  add(egg(ax - 0.62, v + 0.78, n - 0.44, 0.32, 0.22, 0.32), R ? 15 : 0);
  if (n > 0.2) add(egg(every(ax - 0.64, 3, 0.18), v + 0.88, n - 0.72, 0.09, 0.09, 0.12), 12);
  // A small wing behind each cheek.
  for (const a of [0, 1, 2]) add(limb(ax, y, z, 0.86, 0.3, 0.7, 1.12 - 0.04 * a, 0.42, 0.86 - 0.17 * a, 0.09, 0.05), 16);
  // The head: as wide as the cap, with a broad flat snout.
  add(head, R ? 1 : 0);
  melt(egg(x, v - 0.13, n - 0.42, 0.95, 0.37, 0.42), 0.12, R ? 1 : 0);
  if (n > 0.1) {
    // Lips and teeth right across.
    const lip = v + 0.03 - 0.1 * smooth(0.3, 0.85, ax) + 0.03 * sin(x * 9);
    if (!R) paint(max(v - 0.2 - 0.12 * ax, 0.3 - n, -0.27 - v), 2);
    carve(max(abs(lip) - 0.05, ax - 0.8, 0.3 - n), 0.04, 13);
    if (R) for (const [a, h] of [[0.12, 0.09], [0.32, 0.07], [0.5, 0.1], [0.66, 0.07]]) add(egg(x - a, lip - 0.02, n - 0.79 + 0.33 * a * a, 0.06, h, 0.07), 14);
    add(egg(ax - 0.27, lip, n - 0.79, 0.055, 0.085, 0.06), 14);
    melt(egg(ax - 0.17, v - 0.32, n - 0.74, 0.13, 0.09, 0.11), 0.05, R ? 1 : 0);
    carve(egg(ax - 0.19, v - 0.3, n - 0.86, 0.05, 0.04, 0.07), 0.02, 7);
    // Cheekbone and brow; an eye on one side, an empty socket on the other.
    melt(limb(ax, v, n, 0.2, 0.6, 0.66, 0.78, 0.84, 0.4, 0.1, 0.09), 0.06, R ? 1 : 0);
    if (R) {
      carve(egg(x - 0.5, v - 0.53, n - 0.72, 0.31, 0.24, 0.26), 0.04, 7);
      add(ball(x - 0.48, v - 0.52, n - 0.55, 0.16), 8);
    } else {
      add(egg(x + 0.5, v - 0.53, n - 0.54, 0.31, 0.25, 0.2), 5);
      add(egg(x + 0.45, v - 0.52, n - 0.7, 0.17, 0.18, 0.07), 6);
      add(ball(x + 0.44, v - 0.52, n - 0.73, 0.07), 7);
    }
  }
  // Horns out of the temples, spikes over the crown, a shock of hair on the living side.
  add(tube(ax, v, n, [0.8, 0.68, 0.2, 0.17, 0.95, 0.84, 0.26, 0.11, 1.0, 1.02, 0.28, 0.02]), 9);
  if (v > 0.5) {
    for (const [a, b, c] of [[0.0, 0.88, 0.44], [0.34, 0.84, 0.36], [0.16, 0.9, 0.04]]) add(limb(ax, v, n, a, b, c, a * 1.1, b + 0.24, c + 0.02, 0.14, 0.02), 10);
    for (const [a, b, c, d, e, f] of [[-0.1, 0.98, 0.26, 0.12, 0.78, 0.68], [-0.18, 1.0, 0.24, -0.06, 0.72, 0.72], [-0.26, 1.0, 0.22, -0.24, 0.78, 0.66], [-0.34, 0.98, 0.2, -0.46, 0.88, 0.5], [-0.3, 0.98, 0.16, -0.6, 1.0, 0.3]]) melt(limb(x, v, n, a, b, c, d, e, f, 0.15, 0.05), 0.02, 11);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f1efec', socket: '#201c1e', tooth: '#f1ece0' } });

// --- Crystal Pieces: Phelix ------------------------------------------------------------------------
// A cube of a phoenix chick: a feather mane over crown and back, a face as wide as the cap with big eyes over
// puffed white cheeks, a flame on the forehead, and a short body with a bib between folded wings.

model('3bd5f552', 'Crystal Pieces', 'Phelix', 'body cheek mask brow eye iris beak flame band wing tip foot claw belly bib', {
  mask: 'body', brow: 'body', flame: 'beak', band: 'flame', wing: 'body', tip: 'wing', foot: 'beak', claw: 'foot', belly: 'body', bib: 'belly',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * UP + Z * FR, n = Z * UP - y * FR;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.32, 0, 1.55), n - 0.38, 0.24), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // Feathers over the back, combed forward over the crown.
  if (dist() < 0.08 && (v > 0.6 || ax > 0.8 || y > 0.5)) {
    const u = z > 1.42 ? x : y * 0.9 + x * 0.3, w = z > 1.42 ? y * 1.1 : z;
    swell(0.075 * scales(u, w, 0.36, 0.32) - 0.02);
  }
  if (n > 0) {
    for (const [a, b] of [[0, 1.02], [0.3, 1.02], [0.58, 0.97], [0.8, 0.86]]) melt(limb(ax, v, n, a, b, 0.3, a * 1.08 + 0.02, b + 0.02, 0.56, 0.17, 0.05), 0.04, 0);
    // Breast and belly.
    melt(egg(x, v + 0.52, n - 0.3, 0.76, 0.44, 0.32), 0.05, 13);
    if (material() === 13 && dist() < 0.05) swell(0.018 * sin(x * 26 + 5 * noise(x * 3, v * 3, 1, 5)) * smooth(-0.4, -0.6, v));
    // Mask, and the puffed cheeks that meet under the beak.
    melt(egg(x, v - 0.38, n - 0.32, 0.88, 0.5, 0.4), 0.06, 2);
    add(egg(ax - 0.42, v - 0.02, n - 0.4, 0.54, 0.29, 0.31), 1);
    melt(egg(x, v + 0.06, n - 0.46, 0.4, 0.21, 0.27), 0.1, 1);
    // Eyes slant down to the beak, tufted brows over them.
    const p = (ax - 0.44) * 0.95 + (v - 0.4) * 0.31, q = (v - 0.4) * 0.95 - (ax - 0.44) * 0.31;
    add(egg(p, q, n - 0.6, 0.28, 0.22, 0.15), 4);
    add(egg(p + 0.03, q - 0.01, n - 0.7, 0.155, 0.18, 0.07), 5);
    add(ball(p + 0.08, q - 0.07, n - 0.755, 0.045), 4);
    for (const [a, b, c, d] of [[0.16, 0.52, 0.66, 0.76], [0.54, 0.7, 0.94, 0.74], [0.5, 0.74, 0.86, 0.93], [0.76, 0.56, 1.0, 0.52]]) melt(limb(ax, v, n, a, b, 0.62, c, d, 0.44, 0.115, 0.045), 0.02, 3);
    // Beak, and the flame above it.
    add(egg(x, v - 0.22, n - 0.74, 0.165, 0.16, 0.18), 6);
    melt(limb(x, v, n, 0, 0.18, 0.84, 0, 0.0, 0.86, 0.11, 0.03), 0.04, 6);
    add(egg(x, v - 0.56, n - 0.64, 0.27, 0.12, 0.17), 8);
    add(tube(x, v, n, [0, 0.64, 0.68, 0.18, 0, 0.84, 0.7, 0.16, 0, 1.08, 0.6, 0.03]), 7);
    melt(tube(ax, v, n, [0.08, 0.64, 0.66, 0.14, 0.27, 0.8, 0.66, 0.12, 0.37, 1.0, 0.56, 0.03]), 0.02, 7);
    // Bib tied under the chin.
    add(smax(poly(ax, v, [0, -0.2, 0.62, -0.16, 0.66, -0.34, 0.4, -0.52, 0, -0.72]), abs(n - 0.58) - 0.1, 0.06), 14);
    // Feet.
    const t = every(ax - 0.52, 3, 0.17);
    add(limb(t, v, n, 0, -0.84, 0.4, 0, -0.9, 0.62, 0.11, 0.095), 11);
    add(egg(t, v + 0.95, n - 0.7, 0.065, 0.065, 0.09), 12);
  }
  // Wings hang at the sides in layers.
  if (ax > 0.5) {
    for (const i of [0, 1, 2]) {
      const c = 0.1 + 0.22 * i;
      add(limb(ax, v, n, 0.88, -0.2, 0.56 - c, 0.95, -0.5, 0.66 - c, 0.19, 0.16), 9);
      add(limb(ax, v, n, 0.95, -0.5, 0.67 - c, 0.96, -0.78, 0.7 - c, 0.16, 0.08), 10);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f2ee', iris: '#1c1a1e' } });

// --- Crystal Pieces: Kirineris ---------------------------------------------------------------------
// A guardian lion cub, all head: a huge curling mane, big scowling eyes over a broad muzzle with two fangs,
// a crest on the brow, and four fat paws in fur cuffs right under the chin.

const KIRIN_LOCKS = [[0, 0.98, 0.14, 0, 1.1, 0.42], [0.32, 0.96, 0.12, 0.37, 1.08, 0.38], [0.62, 0.86, 0.1, 0.74, 0.95, 0.36], [0.84, 0.62, 0.08, 0.99, 0.68, 0.34], [0.92, 0.34, 0.08, 1.08, 0.34, 0.34], [0.92, 0.06, 0.12, 1.06, 0.0, 0.36]];

model('2595e091', 'Crystal Pieces', 'Kirineris', 'body mane streak muzzle ear eye iris rim nose mouth tooth crest horn chest cuff paw claw coat', {
  coat: 'body', streak: 'mane', muzzle: 'body', ear: 'body', rim: 'body', crest: 'mane', horn: 'crest', chest: 'body', cuff: 'mane', paw: 'body', mouth: 'nose',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * UP + Z * FR, n = Z * UP - y * FR;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.36, 0, 0.95), n - 0.44, 0.2), 17);
  // The mane: a ball at the back, combed into thick waves.
  add(smax(egg(x, y - 0.12, z - 0.95, 1.0, 0.92, 0.78), n - 0.36, 0.2), 1);
  if (dist() < 0.09 && material() === 1) {
    const w = sin(atan2(v - 0.3, x) * 9 + 6 * n + 3 * sin(hypot(x, v) * 5));
    swell(0.05 * w);
    if (w > 0.6) paint(-1, 2);
  }
  if (min(dist(), egg(x, v - 0.28, n - 0.3, 0.84, 0.58, 0.46), egg(x, v + 0.5, n - 0.3, 0.8, 0.5, 0.5)) > 0.6) return min(dist(), 1) - 0.4;
  for (const s of KIRIN_LOCKS) if (ax > s[0] - 0.4 && v > s[1] - 0.6) melt(limb(ax, v, n, s[0], s[1], s[2], s[3], s[4], s[5], 0.18, 0.05), 0.04, 1);
  // Chest and legs.
  melt(egg(x, v + 0.5, n - 0.2, 0.74, 0.44, 0.4), 0.05, 17);
  if (n > 0) add(smax(poly(ax, v, [0, -0.2, 0.54, -0.16, 0.44, -0.48, 0, -0.76]), abs(n - 0.56) - 0.14, 0.08), 13);
  if (v < 0.2) for (const [a, b, c] of [[0.62, 0, 0.46], [0.9, 0.04, -0.12]]) {
    add(limb(ax, v, n, a, -0.32 + b, c - 0.1, a, -0.7 + b, c, 0.23, 0.22), 0);
    const q = atan2(ax - a, n - c);
    add(egg(ax - a, v + 0.56 - b + 0.03 * sin(q * 6), n - c, 0.31, 0.16, 0.3), 14);
    add(egg(ax - a, v + 0.8 - b, n - c - 0.08, 0.3, 0.18, 0.29), 15);
    if (n > c) add(egg(every(ax - a, 4, 0.14), v + 0.87 - b, n - c - 0.33, 0.055, 0.08, 0.08), 16);
  }
  // Face.
  add(egg(x, v - 0.28, n - 0.28, 0.82, 0.56, 0.46), 0);
  if (n > 0 && v > -0.5) {
    // Cheek fur in points.
    for (const [a, b] of [[0.06, 0.2], [-0.06, 0.04], [-0.16, -0.1]]) melt(limb(ax, v, n, 0.55, a, 0.54, 0.94, b, 0.36, 0.14, 0.02), 0.04, 0);
    melt(egg(ax - 0.2, v - 0.02, n - 0.62, 0.31, 0.21, 0.21), 0.06, 3);
    melt(egg(x, v + 0.17, n - 0.56, 0.3, 0.12, 0.2), 0.03, 3);
    melt(limb(x, v, n, 0, 0.48, 0.66, 0, 0.22, 0.8, 0.17, 0.12), 0.08, 0);
    sink(min(line(ax, v, 0, 0.06, 0.2, -0.08, 0.026), line(ax, v, 0.2, -0.08, 0.5, 0.02, 0.026)), 0.05, 9, 0.02);
    add(limb(ax, v, n, 0.24, -0.05, 0.78, 0.24, -0.18, 0.79, 0.055, 0.015), 10);
    add(egg(x, v - 0.17, n - 0.89, 0.13, 0.085, 0.08), 8);
    // Eyes under heavy lids.
    add(egg(ax - 0.42, v - 0.36, n - 0.62, 0.25, 0.2, 0.14), 7);
    add(egg(ax - 0.41, v - 0.35, n - 0.68, 0.205, 0.16, 0.11), 5);
    add(egg(ax - 0.37, v - 0.345, n - 0.755, 0.11, 0.125, 0.06), 6);
    melt(limb(ax, v, n, 0.12, 0.42, 0.78, 0.68, 0.62, 0.52, 0.08, 0.07), 0.04, 0);
  }
  // Ears, and the tuft between them with a curl of horn on each side.
  const e = hypot(ax - 0.7, v - 0.76);
  add(smax(e - 0.2, abs(n - 0.4) - 0.09, 0.08), 4);
  carve(max(e - 0.11, 0.4 - n), 0.04, 4);
  if (v > 0.3) {
    add(tube(x, v, n, [0, 0.58, 0.72, 0.15, 0, 0.84, 0.68, 0.16, 0, 1.12, 0.54, 0.03]), 11);
    melt(tube(ax, v, n, [0.08, 0.6, 0.7, 0.13, 0.28, 0.8, 0.64, 0.12, 0.36, 1.04, 0.5, 0.03]), 0.02, 11);
    add(tube(ax, v, n, [0.36, 0.72, 0.58, 0.08, 0.48, 0.66, 0.66, 0.075, 0.52, 0.76, 0.66, 0.06]), 12);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f1efec', iris: '#1a181c', nose: '#231f22', tooth: '#f4f0e6', claw: '#ece6d8' } });

// --- MelonKeys: Hayabusa ---------------------------------------------------------------------------
// A falcon's glare built out of feathers, braids and small machine parts.

const HAYABUSA_LASH = [[0.62, 0.36, 0.86, 0.5], [0.66, 0.27, 0.92, 0.33], [0.66, 0.17, 0.92, 0.16]];

model('c58bb9e0', 'MelonKeys', 'Hayabusa', 'body feather plume vee pipe ring gem shield beak lid eye lash braid collar bolt crown', {
  crown: 'feather',
  feather: 'body', plume: 'feather', vee: 'plume', pipe: 'body', ring: 'pipe', shield: 'gem', lid: 'body', lash: 'feather', braid: 'feather', collar: 'feather', bolt: 'gem', eye: 'gem',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.3, 0.22, 0.14), 0);
  paint(0.34 - z - 0.12 * sin(y * 7 + x * 5), 15);
  // Feathers sweeping back over the crown and down the sides.
  if (dist() < 0.05 && z > 0.1 && (n < 0.1 || ax > 0.75)) swell(0.03 * sin((ax * 1.2 + (v - 0.6) * 0.8) * 24 + 3 * noise(x * 3, y * 3, z * 3, 2)));
  if (n > -0.1) {
    // Cheeks and brow.
    melt(egg(x, v - 0.1, n - 0.14, 0.86, 0.4, 0.26), 0.05, 1);
    // Eyes sunk under the plumes.
    carve(egg(ax - 0.44, v - 0.22, n - 0.44, 0.24, 0.15, 0.14), 0.03, 0);
    add(max(abs(disc(ax - 0.42, v - 0.22, 0.17, 0.15)) - 0.035, abs(n - 0.35) - 0.06), 9);
    add(ball(ax - 0.41, v - 0.225, n - 0.36, 0.115), 10);
    for (const s of HAYABUSA_LASH) add(limb(ax, v, n, s[0], s[1], 0.3, s[2], s[3], 0.16, 0.045, 0.035), 11);
    for (const [a, b, c, d, r] of [[0.18, 0.34, 0.76, 0.56, 0.085], [0.24, 0.48, 0.78, 0.78, 0.105], [0.34, 0.7, 0.68, 1.02, 0.1]]) add(tube(ax, v, n, [a, b, 0.46, r * 0.7, (a + c) / 2, (b + d) / 2 - 0.03, 0.4, r, c, d, 0.16, r * 0.7]), 2);
    // The V that runs from the crown down onto the beak.
    add(tube(ax, v, n, [0.0, 0.08, 0.62, 0.06, 0.18, 0.36, 0.48, 0.075, 0.33, 0.72, 0.42, 0.08, 0.42, 1.06, 0.26, 0.05]), 3);
    add(smax(poly(ax, v, [0, 0.36, 0.17, 0.36, 0, 0.0]), abs(n - 0.52) - 0.08, 0.04), 3);
    // Pistons, gem and shield on the forehead.
    add(tube(ax, v, n, [0.16, 0.54, 0.5, 0.065, 0.2, 0.74, 0.46, 0.055, 0.22, 0.96, 0.36, 0.06]), 4);
    add(ball(ax - 0.16, v - 0.54, n - 0.52, 0.085), 4);
    add(max(max(ax * 0.866 + abs(v - 0.42) * 0.5, abs(v - 0.42)) - 0.19, abs(n - 0.52) - 0.12), 5);
    add(ball(x, v - 0.42, n - 0.6, 0.125), 6);
    add(smax(max(poly(ax, v, [0, 0.66, 0.1, 0.78, 0.13, 0.96, 0.05, 0.96, 0, 0.88]), 0), abs(n - 0.4) - 0.09, 0.03), 7);
    // Beak with its long drawn-out corners.
    add(egg(x, v + 0.12, n - 0.4, 0.3, 0.24, 0.27), 8);
    melt(limb(x, v, n, 0, -0.1, 0.6, 0, -0.5, 0.58, 0.14, 0.035), 0.1, 8);
    melt(tube(ax, v, n, [0.12, -0.18, 0.46, 0.1, 0.42, -0.14, 0.4, 0.065, 0.76, 0.0, 0.3, 0.035]), 0.05, 8);
    // Collar plates and the bolt on the breast.
    if (v < -0.1) {
      for (const [a, b] of [[0.07, 0.16], [0.16, 0.38]]) add(limb(ax, v, n, b, -0.34 - 0.1 * b, 0.27, a, -0.92, 0.26, 0.085, 0.045), 13);
      add(limb(ax, v, n, 0.6, -0.16, 0.26, 0.34, -1.02, 0.18, 0.06, 0.075), 13);
      add(max(disc(x, v + 0.72, 0.135), abs(n - 0.36) - 0.09), 14);
      carve(hypot(disc(x, v + 0.72, 0.075), n - 0.45) - 0.025, 0.01, 0);
    }
    // A braid down each cheek.
    if (ax > 0.45) {
      const t = clamp((0.02 - v) / 0.92), c = 0.86 - 0.22 * t, d = n - 0.22 + 0.06 * t;
      const w = (v + 0.8 * (ax - c)) / 0.23, k = w - round(w);
      add(smax(egg(ax - c, k * 0.23, d, 0.17, 0.14, 0.15) * 0.75, max(v - 0.06, 0.12 - z), 0.04), 12);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Archetype: Oni --------------------------------------------------------------------------------
// A demon's broad, softly wrinkled face pushes out of a pyramid of curling cloud: heavy scowling brow, big flared
// nose, a tight mouth with short tusks, and two stout ribbed horns.

const ONI_CURLS = [[0.8, -0.42, 0.1, 0.2, 0.2], [0.92, -0.06, -0.04, 0.18, 0.6], [0.46, -0.84, 0.28, 0.17, 0.1], [0.84, -0.82, 0.12, 0.18, 0.4], [0.12, -0.92, 0.26, 0.15, 0.7]];

model('4a53c100', 'Archetype', 'Oni', 'body face rim horn eye third nose tusk mouth', { face: 'body', rim: 'face', third: 'rim', nose: 'face', horn: 'body', mouth: 'body', tusk: 'horn', eye: 'rim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.68, 0.14, 1.24, 0.2, 0.14), 0);
  // Clouds: contour bands of a slow noise, and proper scrolls at the corners.
  if (dist() < 0.07 && z > 0.1) swell(0.032 * sin(24 * noise(x * 1.9, y * 1.9, z * 1.9, 5)));
  if (n > -0.2) for (const [a, b, c, r, t] of ONI_CURLS) {
    const p = ax - a, q = v - b;
    if (abs(p) < 0.3 && abs(q) < 0.3) melt(coil(p, q, n - c, r, 1.6, 0.052, t), 0.02, 0);
  }
  if (n > -0.1) {
    // Skull, with a few slow wrinkles over the brow.
    const s = smin(egg(x, v - 0.36, n - 0.1, 0.78, 0.64, 0.44), egg(x, v + 0.18, n - 0.2, 0.7, 0.46, 0.38), 0.18);
    melt(s, 0.03, 1);
    if (material() === 1 && dist() < 0.05) swell(0.022 * sin((v * 1.1 - 0.5 * ax + 0.12 * sin(ax * 9)) * 22) * smooth(0.22, 0.4, v) * smooth(0.12, 0.26, hypot(x, v - 0.66)));
    // Third eye.
    melt(hypot(disc(x, v - 0.66, 0.12, 0.1), n - 0.48) - 0.035, 0.02, 2);
    add(ball(x, v - 0.66, n - 0.46, 0.085), 5);
    // Brow drawn down hard over narrow eyes.
    melt(tube(ax, v, n, [0.05, 0.16, 0.6, 0.1, 0.34, 0.29, 0.56, 0.11, 0.68, 0.48, 0.34, 0.08]), 0.06, 1);
    const p = (ax - 0.36) * 0.94 + (v - 0.1) * 0.34, q = (v - 0.1) * 0.94 - (ax - 0.36) * 0.34;
    carve(egg(p, q, n - 0.58, 0.24, 0.11, 0.12), 0.03, 2);
    add(egg(p, q, n - 0.49, 0.195, 0.085, 0.08), 4);
    melt(tube(ax, v, n, [0.16, -0.04, 0.58, 0.035, 0.4, -0.02, 0.56, 0.04, 0.6, 0.13, 0.44, 0.03]), 0.02, 2);
    // Round cheeks, and a fold from the nose past the corners of the mouth.
    melt(egg(ax - 0.44, v + 0.16, n - 0.46, 0.24, 0.16, 0.16), 0.08, 1);
    melt(tube(ax, v, n, [0.2, -0.2, 0.6, 0.06, 0.42, -0.34, 0.54, 0.07, 0.62, -0.5, 0.36, 0.06]), 0.05, 1);
    // Nose, broad and flared.
    melt(limb(x, v, n, 0, 0.14, 0.6, 0, -0.1, 0.72, 0.08, 0.16), 0.05, 6);
    melt(egg(ax - 0.17, v + 0.14, n - 0.63, 0.12, 0.1, 0.11), 0.03, 6);
    // A tight mouth between two lips, short tusks standing up out of it, a stout one at each corner.
    carve(egg(x, v + 0.42 - 0.12 * x * x, n - 0.64, 0.46, 0.075, 0.2), 0.03, 8);
    melt(tube(ax, v, n, [0, -0.56, 0.56, 0.085, 0.3, -0.54, 0.5, 0.08, 0.52, -0.46, 0.38, 0.06]), 0.04, 1);
    add(tube(ax, v, n, [0.52, -0.5, 0.42, 0.095, 0.58, -0.42, 0.56, 0.085, 0.68, -0.24, 0.6, 0.02]), 7);
    add(tube(ax, v, n, [0.14, -0.5, 0.58, 0.07, 0.15, -0.4, 0.68, 0.055, 0.13, -0.3, 0.7, 0.015]), 7);
    add(tube(ax, v, n, [0.34, -0.48, 0.52, 0.065, 0.36, -0.39, 0.62, 0.05, 0.36, -0.31, 0.62, 0.015]), 7);
  }
  // Ears tied back, horns out of gilded sockets.
  melt(limb(ax, v, n, 0.72, 0.14, 0.06, 1.0, 0.36, -0.02, 0.13, 0.03), 0.04, 0);
  if (v > 0.4) {
    melt(hypot(hypot(ax - 0.54, v - 0.78) - 0.19, n - 0.24) - 0.05, 0.03, 2);
    const h = tube(ax, v, n, [0.54, 0.76, 0.18, 0.2, 0.69, 0.83, 0.38, 0.19, 0.84, 0.92, 0.46, 0.135, 0.92, 1.08, 0.44, 0.04]);
    add(h - 0.008 * sin((ax + v) * 27), 3);
  }
  return dist();
}, { step: 0.65 });

// --- TXD: Care Bare --------------------------------------------------------------------------------
// The bare skull of a bear laid over the front of a key: two deep tear-shaped sockets, a big round nose between
// them, a blunt muzzle, and cheeks that run down the front in ribs.

model('618a8590', 'TXD', 'Care Bare', 'body bear ear inner eye hollow nose', { bear: 'body', ear: 'bear', inner: 'ear', hollow: 'bear', nose: 'ear', eye: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.3, 0.2, 0.16), 0);
  // Ears on the top corners, cupped forward.
  const e = hypot(ax - 0.76, v - 0.94);
  melt(smax(e - 0.27, abs(n - 0.1) - 0.15, 0.12), 0.05, 2);
  carve(egg(ax - 0.75, v - 0.92, n - 0.3, 0.17, 0.17, 0.16), 0.04, 3);
  if (n > -0.15) {
    // The skull fills the front; soft ribs run down from each cheek.
    const w = 0.94 - 0.12 * smooth(0.3, 1.0, v), drip = -0.8 - 0.06 * sin(ax * 27 + 1.0) + 0.14 * ax;
    raise(max(rect(x, v - 0.06, w, 0.92, 0.36), drip - v), 0.08, 1, 0.08);
    melt(egg(x, v - 0.36, n - 0.12, 0.84, 0.6, 0.36), 0.1, 1);
    melt(egg(ax - 0.5, v + 0.24, n - 0.1, 0.42, 0.4, 0.3), 0.1, 1);
    if (dist() < 0.08 && ax > 0.2 && material() === 1) swell(0.036 * sin(ax * 27 + 1.0) * smooth(-0.08, -0.36, v) * smooth(0.2, 0.32, ax));
    // Muzzle, long and blunt, cleft under the nose.
    melt(limb(x, v, n, 0, 0.42, 0.36, 0, -0.06, 0.58, 0.16, 0.22), 0.1, 1);
    melt(box(x, v + 0.36, n - 0.42, 0.2, 0.24, 0.24, 0.12), 0.08, 1);
    carve(max(abs(v + 0.46 + 0.9 * x * x) - 0.022, ax - 0.22, 0.4 - n), 0.03, 1);
    carve(max(ax - 0.016, abs(v + 0.32) - 0.12, 0.5 - n), 0.03, 1);
    // Sockets: a round pit, and under it the shallower hollow of the cheekbone.
    carve(egg(ax - 0.52, v - 0.08, n - 0.48, 0.24, 0.32, 0.22), 0.05, 5);
    carve(max(disc(ax - 0.46, v - 0.44, 0.3, 0.28), 0.14 - n), 0.06, 1);
    add(egg(ax - 0.46, v - 0.44, n - 0.12, 0.31, 0.29, 0.13), 4);
    // Nose.
    add(egg(x, v - 0.03, n - 0.78, 0.225, 0.19, 0.18), 6);
    carve(egg(ax - 0.09, v + 0.08, n - 0.94, 0.05, 0.065, 0.09), 0.02, 6);
    carve(box(x, v + 0.14, n - 0.92, 0.02, 0.08, 0.08), 0.02, 6);
  }
  return dist();
}, { step: 0.7 });

// --- Just Another Keymaker: Rose ----------------------------------------------------------------------
// A garden rose in full bloom: a round bud, and petals with thick rolled lips wound about it down to the board.

/** A standing petal: an arc of radius R about a point c out along (ca, sa), w to either side, winding by k; its lip is t thick, at height h, thinner and lower at the ends. */
const rosePetal = (x, y, z, ca, sa, c, R, w, k, t, h, fall, lean) => {
  const p = x * ca + y * sa - c, q = y * ca - x * sa, th = atan2(q, p), u = min(abs(th) / w, 1.2), lip = z - h + fall * u * u, tt = t * (1 - 0.5 * u * u);
  return (hypot(hypot(p, q) - R - k * th - lean * max(lip, -0.5), max(lip + tt, 0), max((abs(th) - w) * R, 0)) - tt) * 0.85;
};

/** Petals as [direction, offset, radius, width, winding, thickness, lip, fall, lean]. */
const rosePetals = (list) => list.map(([a, ...r]) => [cos(a), sin(a), ...r]);

const ROSE = rosePetals([
  [1.7, 0.03, 0.24, 1.7, 0.03, 0.062, 1.2, 0.1, 0.1], [4.6, 0.02, 0.22, 1.2, 0.03, 0.055, 1.17, 0.08, 0.1],
  [3.4, 0.08, 0.36, 1.5, 0.03, 0.075, 1.2, 0.14, 0.2], [1.2, 0.08, 0.37, 1.35, 0.03, 0.075, 1.23, 0.14, 0.2], [5.4, 0.08, 0.38, 1.35, 0.03, 0.075, 1.19, 0.14, 0.2],
  [1.9, 0.18, 0.54, 1.45, 0.04, 0.095, 1.24, 0.18, 0.3], [4.1, 0.17, 0.54, 1.45, 0.04, 0.095, 1.17, 0.18, 0.3], [6.1, 0.17, 0.55, 1.35, 0.04, 0.095, 1.2, 0.18, 0.3],
]);
const ROSEOUT = [[2.7, 1.1, 0.1, 1.2], [0.8, 1.15, 0.03, 1.24], [5.65, 1.1, 0.11, 1.16], [4.15, 1.0, 0.02, 1.14]];

model('65fbab18', 'Just Another Keymaker', 'Rose', 'body bloom', { bloom: 'body' }, (x, y, z) => {
  const r = hypot(x, y), a = atan2(y, x);
  begin();
  // The body goes from a square foot by a slim waist to a round flaring top.
  const e = lerp(3.6, 2.1, smooth(0.05, 0.8, z)), rr = (abs(x) ** e + abs(y) ** e) ** (1 / e), side = (rr - 0.92 + 0.08 * smooth(0, 0.45, z) - 0.18 * smooth(0.5, 1.15, z)) * 0.8;
  add(smax(smax(side + 0.06, z - 1.04 + 0.12 * r, 0.1), -z, 0.03), z > 0.8 && r < 0.92 ? 1 : 0);
  // Big outer petals hug it, each with one edge over the next.
  for (let i = 0; i < 4; i++) {
    const p = ROSEOUT[i]; let th = a - p[0]; th -= 2 * PI * round(th / (2 * PI));
    const u = th / p[1], lip = z - p[3] + 0.2 * u * u + 0.1;
    if (abs(u) < 1.4) add(max(hypot(max(abs(side + 0.05 - p[2]) - 0.03, 0), max(lip, 0), max((abs(th) - p[1]) * r, 0)) - 0.09 + 0.04 * min(u * u, 1), -z), 0);
  }
  if (z > 0.6 && r < 1.05) {
    for (const p of ROSE) add(max(rosePetal(x, y, z, ...p), 0.7 - z), 1);
    add(ball(x - 0.01, y, z - 1.06, 0.13), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Just Another Keymaker: Peony ---------------------------------------------------------------------
// A peony half open: a shiny bud in a nest of cupped, pointed petals, row under row down to a square foot.

/** Rows of petals as [petals, turn, row radius, petal curve, half width, thickness, lip, fall, lean, squareness]. */
const PEONY = [
  [4, 0.5, 0.33, 0.28, 1.2, 0.07, 1.46, 0.3, -0.1, 0], [6, 0.1, 0.51, 0.34, 1.1, 0.085, 1.36, 0.34, 0.15, 0], [8, 0.3, 0.7, 0.32, 1.0, 0.085, 1.14, 0.34, 0.4, 0.2],
  [10, 0.1, 0.86, 0.34, 0.95, 0.08, 0.84, 0.3, 0.45, 0.7], [8, 0.39, 0.95, 0.5, 0.7, 0.08, 0.46, 0.18, 0.12, 1],
];

model('b677533', 'Just Another Keymaker', 'Peony', 'body heart foot', { heart: 'body', foot: 'body' }, (x, y, z) => {
  const r = hypot(x, y), a = atan2(y, x), sq = r > 0.01 ? (x ** 6 + y ** 6) ** (1 / 6) / r : 1;
  begin();
  add(smax(smax((r * sq - 0.93) * 0.9, z - 0.3, 0.1), -z, 0.03), 2);
  add(smax(egg(x, y, z - 0.1, 0.92, 0.92, 1.14), -z, 0.03), 0);
  add(egg(x, y, z - 1.12, 0.28, 0.28, 0.29), 1);
  for (let i = 0; i < 5; i++) {
    const [n, turn, R, c, w, t, h, fall, lean, s] = PEONY[i];
    if (z > h + 0.12 || z < h - 0.75 || abs(r - R) > 0.5) continue;
    const f = lerp(1, sq, s), step = 2 * PI / n, k = round((a - turn) / step), side = a - turn - k * step > 0 ? 1 : -1;
    for (let j = 0; j < 2; j++) {
      const m = k + j * side, odd = ((m % n) + n) % n, q = turn + m * step + 0.12 * sin(odd * 3.1 + i);
      const cq = cos(q), sq2 = sin(q), tilt = 0.12 * sin(odd * 2.3 + i * 1.7) * (y * f * cq - x * f * sq2);
      add(max(rosePetal(x * f, y * f, z + tilt, cq, sq2, R - c + 0.07 * (odd & 1), c, w, 0.05, t, h - 0.07 * (odd & 1) + 0.03 * sin(odd * 1.9 + i), fall, lean), -z), i > 3 ? 2 : 0);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Nightcaps: Tomatie -------------------------------------------------------------------------------
// A ripe tomato, low and wide, its shoulders drawn in to a leafy star with a stub of stalk.

model('a8dc0e79', 'Nightcaps', 'Tomatie', 'body leaf stalk', { leaf: 'body', stalk: 'leaf' }, (x, y, z) => {
  const r = hypot(x, y), a = atan2(y, x);
  begin();
  // Six shoulders swell between the furrows that run in to the stalk.
  const rib = abs(cos(a * 3 + 0.4)), near = smooth(0.95, 0.35, r);
  const d = egg(x, y, z - 0.62, 1.06, 1.06, 0.68);
  add(smax(d + (0.16 * smooth(0.5, 0, r) + 0.1 * near * smooth(0.05, 0.4, r) * (1 - rib)) * smooth(0.5, 0.9, z), -z, 0.05), 0);
  if (z > 0.8 && r < 0.62) {
    const b = dist(), w = abs(a * 7 / (2 * PI) - round(a * 7 / (2 * PI))) * 2 * PI / 7 * r;
    // Seven leaves, each with a crease down the middle.
    add(smax(max(w - 0.04 - 0.11 * smooth(0.52, 0.16, r), r - 0.5) * 0.8, b - 0.085 + 0.035 * smooth(0.03, 0, w), 0.03), 1);
    melt(limb(x, y, z, 0, 0, 1.0, 0.03, 0.02, 1.4, 0.1, 0.1), 0.06, 2);
  }
  return dist();
}, { step: 0.6 });

// --- Just Another Keymaker: Rose v2 -------------------------------------------------------------------
// The second rose: tighter in the middle, with two tall lobes standing up behind and big petals folding open in front.

const ROSEV2 = rosePetals([
  [1.9, 0.02, 0.17, 1.6, 0.03, 0.05, 1.22, 0.08, 0.1], [4.9, 0.02, 0.17, 1.3, 0.03, 0.05, 1.2, 0.08, 0.1],
  [3.3, 0.05, 0.3, 1.4, 0.03, 0.06, 1.2, 0.12, 0.2], [0.9, 0.05, 0.3, 1.4, 0.03, 0.06, 1.24, 0.12, 0.2], [5.2, 0.06, 0.31, 1.3, 0.03, 0.06, 1.17, 0.12, 0.2],
  [1.7, 0.12, 0.42, 1.25, 0.03, 0.075, 1.3, 0.16, 0.3], [3.8, 0.12, 0.42, 1.3, 0.03, 0.075, 1.18, 0.16, 0.3], [5.9, 0.12, 0.42, 1.3, 0.03, 0.075, 1.2, 0.16, 0.3],
  [2.2, 0.26, 0.48, 1.2, 0.02, 0.085, 1.36, 0.16, 0.3], [0.7, 0.26, 0.48, 1.15, 0.02, 0.085, 1.33, 0.16, 0.3], [4.6, 0.22, 0.48, 1.2, 0.02, 0.08, 1.12, 0.14, 0.4],
  [3.6, 0.26, 0.5, 1.1, 0.02, 0.085, 1.2, 0.16, 0.35], [5.9, 0.26, 0.5, 1.1, 0.02, 0.085, 1.22, 0.16, 0.35],
  [2.25, 0.46, 0.52, 1.35, 0, 0.09, 1.42, 0.2, 0.3], [0.85, 0.48, 0.52, 1.35, 0, 0.09, 1.38, 0.2, 0.3],
]);
const ROSEV2OUT = [[3.4, 0.8, 0.05, 1.2], [6.05, 0.85, 0.06, 1.22], [4.2, 0.78, 0.13, 1.1], [5.4, 0.8, 0.05, 1.12]];

model('317ac19', 'Just Another Keymaker', 'Rose v2', 'body bloom heart', { bloom: 'body', heart: 'bloom' }, (x, y, z) => {
  const r = hypot(x, y), a = atan2(y, x);
  begin();
  const e = lerp(4.5, 2.2, smooth(0.05, 0.9, z)), rr = (abs(x) ** e + abs(y) ** e) ** (1 / e), side = (rr - 0.9 + 0.1 * smooth(0, 0.5, z) - 0.2 * smooth(0.45, 1.05, z)) * 0.8;
  add(smax(smax(side + 0.06, z - 1.02 + 0.16 * r, 0.1), -z, 0.03), z > 0.8 && r < 0.72 ? 1 : 0);
  for (let i = 0; i < 4; i++) {
    const p = ROSEV2OUT[i]; let th = a - p[0]; th -= 2 * PI * round(th / (2 * PI));
    const u = th / p[1], lip = z - p[3] + 0.2 * u * u + 0.08;
    if (abs(u) < 1.6) add(max(hypot(max(abs(side + 0.05 - p[2]) - 0.03, 0), max(lip, 0), max((abs(th) - p[1]) * r, 0)) - 0.08 + 0.03 * min(u * u, 1), -z), z > 0.84 + 0.05 * sin(a * 9) ? 1 : 0);
  }
  if (z > 0.55) {
    for (let i = 0; i < 15; i++) add(max(rosePetal(x, y, z, ...ROSEV2[i]), 0.6 - z), i < 8 ? 2 : 1);
    add(ball(x, y, z - 1.1, 0.09), 2);
  }
  return dist();
}, { step: 0.7 });

// --- CozCaps: Volkeyno v2 -----------------------------------------------------------------------------
// A steep four-sided volcano, open at the top: a deep hole with a thick, broken rim that stands in points at the back and
// drops in one wide notch at the front, so that you look down into it. Half way up an uneven zigzag is scratched all
// round the slopes.

const volkeynoSaw = (u) => { const k = floor(u), t = u - k, a = noise(k * 7.1, 1, 1, 5), b = noise(k * 7.1 + 7.1, 1, 1, 5), c = 0.3 + 0.4 * a, top = 0.4 + 0.75 * hash(k, 5, 2, 3); return t < c ? lerp(a * 0.35, top, t / c) : lerp(top, b * 0.35, (t - c) / (1 - c)); };

model('5aec2503', 'CozCaps', 'Volkeyno v2', 'body snow line crater', { snow: 'body', line: 'snow', crater: 'line' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), r = hypot(x, y), a = atan2(y, x), t = clamp(z / 1.95);
  begin();
  // Flat slopes, a little fuller in the middle, with edges that run right up to the rim.
  const w = lerp(1, 0.5, t) + 0.05 * sin(t * PI), side = smax(ax, ay, 0.06 + 0.2 * t) - w;
  const front = smooth(0.0, -0.3, y), tip = 1.1 - hypot(sin(a * 3.5 + 0.3 * sin(a * 2) + 1.1), 0.25);
  const rim = 1.84 + front * (0.08 - 0.62 * sqrt(max(0, 1 - (x / 0.4) ** 2))) + (1 - front) * (0.4 * tip * (0.75 + 0.25 * sin(a * 5 + 1)) - 0.1) + 0.02 * sin(a * 13);
  add(smax(smax(side * 0.95, (z - rim) * 0.6, 0.07), -z, 0.04), 0);
  if (z > 0.4 && r < 0.8) carve(limb(x, y, z, 0, -0.04, 2.2, 0, 0.02, 0.62, 0.42, 0.2), 0.07, 3);
  if (dist() < 0.08 && z > 0.5 && z < 1.5 && r > 0.4 && material() === 0) {
    // Distance round the slopes, unrolled, and the height of the scratch there.
    const q = ax > ay ? y * sign(x) + (x > 0 ? 2 : 6) : -x * sign(y) + (y > 0 ? 4 : 8), edge = 0.72 + 0.46 * volkeynoSaw(q * 3);
    if (z > edge) paint(-1, 1);
    if (abs(z - edge) < 0.05) { paint(-1, 2); swell(-0.04); }
  } else if (z >= 1.2 && dist() < 0.08 && material() === 0) paint(-1, 1);
  return dist();
}, { step: 0.6 });

// --- Jelly Cap: Jelly Kun! ----------------------------------------------------------------------------
// A plump square jelly with icing running down its sides, a leaf on top and a small worried face.

model('383c83b0', 'Jelly Cap', 'Jelly Kun!', 'body icing leaf face', { icing: 'body', leaf: 'icing' }, (x, y, z) => {
  const ax = abs(x), a = atan2(y, x);
  begin();
  const e = 3.1, rr = (abs(x) ** e + abs(y) ** e) ** (1 / e), d = egg(rr, 0, z - 0.42, 1.0, 1, 0.88);
  const base = smax(smax(d, rr - 0.98, 0.1), -z, 0.05);
  add(base, 0);
  // Icing: a second skin whose edge hangs in uneven drops.
  const edge = 0.7 - 0.24 * abs(cos(a * 5 + 0.5)) ** 1.6 + 0.06 * sin(a * 3 + 1);
  add(smax(base - 0.065, edge - z, 0.08), 1);
  if (z > 0.7) {
    const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    // Eyes and mouth pressed into the front of the top.
    if (n > 0.2 && v < 0.6) {
      const eye = disc(ax - 0.34, v - 0.22, 0.066, 0.07), mouth = line(ax, v, 0, 0.17, 0.12, 0.09, 0.032);
      paint(min(eye, mouth), 3);
    }
    // The leaf, creased down the middle, lying at the back.
    const p = (x - 0.12) * 0.85 + (y - 0.42) * 0.53, q = (y - 0.42) * 0.85 - (x - 0.12) * 0.53, lf = disc(p, q, 0.2 * max(0.3, 1 - 1.8 * max(0, q)), 0.32);
    raise(lf, 0.07, 2, 0.04);
    if (lf < -0.03 && material() === 2) { const w = (q - abs(p) * 0.8) * 5; if (abs(p) < 0.022 || abs(w - round(w)) < 0.09) swell(-0.02); }
  }
  return dist();
}, { step: 0.7, defaults: { face: '#3a2430' } });

// --- BoomSnap Caps: Sneakey ---------------------------------------------------------------------------
// A long, low laced trainer with its toe towards you: punched toe box, five fat laces, a padded collar round the
// heel, a bomb and its fuse on either side.

/** The fuse, a wavy line back from the bomb. */
const sneakeyFuse = (s, z) => min(line(s, z, -0.34, 0.66, -0.44, 0.78, 0.05), line(s, z, -0.44, 0.78, -0.6, 0.7, 0.055), line(s, z, -0.6, 0.7, -0.74, 0.8, 0.06));

model('90ba1eff', 'BoomSnap Caps', 'Sneakey', 'body toe guard lace collar logo', { toe: 'body', guard: 'body', lace: 'body', collar: 'body', logo: 'body' }, (x, y, z) => {
  // s runs from the heel to the toe.
  const ax = abs(x), s = -y, c = clamp(s, -0.62, 0.54), out = hypot(ax, s - c) - lerp(0.54, 0.65, (c + 0.62) / 1.16) + 0.04 * smooth(0.45, 0, abs(s + 0.15));
  begin();
  const h = s > 0.45 ? lerp(0.68, 0.44, smooth(0.45, 1.15, s)) : lerp(0.68, 1.1, smooth(0.5, -0.32, s)) - 0.05 * smooth(-0.35, -0.75, s) + 0.05 * smooth(-0.85, -1.15, s);
  add(smax(out + 0.05 + 0.24 * max(z - 0.36, 0) + 0.12 * smooth(0.6, 0.1, s) * max(z - 0.66, 0), (z - h) * 0.85, 0.28), 0);
  // Mudguard round the toe, and the punched panel inside it.
  if (s > 0.2 && z > 0.26) {
    const t = disc(x, s - 0.72, 0.44, 0.38);
    raise(max(abs(t - 0.06) - 0.07, 0.44 - s + 0.3 * ax), 0.04, 2);
    if (t < 0.0 && material() === 0) { paint(-1, 1); if (dist() < 0.05 && t < -0.06) { const u = x * 6.5, w = s * 6.5 + 0.5 * (round(u) & 1); if (hypot(u - round(u), w - round(w)) < 0.22) swell(-0.05); } }
  }
  // The opening, its padded collar, and the tongue standing up in front.
  carve(max(egg(x, s + 0.6, z - 1.12, 0.26, 0.36, 0.72), 0.42 - z), 0.06, 0);
  if (z > 0.6) {
    const o = disc(x, s + 0.58, 0.33, 0.39);
    add(max(hypot(o, z - 0.94 - 0.07 * smooth(-0.8, -1.0, s)) - 0.125, s + 0.3) * 0.9, 4);
    add(smax(box(x, s + 0.2 + 0.45 * (z - 0.98), z - 1.0, 0.23, 0.07, 0.34, 0.06) * 0.9, z - 1.34 + ax * ax * 2, 0.06), 0);
    for (let i = 0; i < 5; i++) {
      const q = 0.42 - i * 0.155, g = 0.74 + i * 0.09;
      add(limb(ax, s, z, 0, q, g + 0.03, 0.34, q - 0.05, g - 0.1, 0.066, 0.07), 3);
    }
  }
  if (ax > 0.26 && z > 0.3) raise(min(disc(s + 0.2, z - 0.6, 0.2), sneakeyFuse(s, z)), 0.06, 5);
  // Sole: a thick band with a groove along its upper edge.
  add(smax(smax(out, z - 0.3, 0.06), -z, 0.05) + 0.03 * smooth(0.03, 0, abs(z - 0.22)), 0);
  return dist();
}, { step: 0.7 });

// --- Lo-Ki Caps: Bag ----------------------------------------------------------------------------------
// A cloth bag with a rope slung round its neck, knotted in front, and a square mouth tucked in at the sides.

model('fe756c05', 'Lo-Ki Caps', 'Bag', 'body mouth rope', { mouth: 'body', rope: 'body' }, (x, y, z) => {
  const ax = abs(x), a = atan2(y, x), t = clamp(z / 1.75);
  begin();
  // Slack sides, a waist under the rope, then up to the mouth with a tuck on the left and the right.
  const e = lerp(8, 5, t), rr = (ax ** e + abs(y) ** e) ** (1 / e), up = smooth(1.0, 1.65, z);
  const tuck = 0.26 * smooth(0.36, 0, abs(y - 0.02)) * smooth(0.1, 0.5, ax) + 0.05 * smooth(0.25, 0, abs(x + 0.05)) * smooth(0.2, 0.5, y);
  const w = lerp(0.98, 0.66, t) + 0.05 * sin(clamp(z / 1.05) * PI) - 0.03 * smooth(0.25, 0, abs(z - 1.12)) + (0.03 - tuck) * up;
  const top = 1.7 + 0.1 * smooth(0.55, 0.85, ax + abs(y) - 0.35) + 0.025 * sin(a * 5);
  add(smax(smax((rr - w) * 0.8, z - top, 0.09), -z, 0.05), 0);
  if (z > 1.2) paint(-1, 1);
  if (z > 0.6) carve(smax((rr - 0.59 + tuck + 0.12 * clamp(1.7 - z)) * 0.8, 0.8 - z, 0.35), 0.06, 1);
  // The rope hangs loose, wide at the sides and lower in front.
  const zr = 1.08 + 0.08 * y + 0.03 * sin(x * 5), q = (ax ** 3 + abs(y) ** 3) ** (1 / 3) - 0.83 - 0.05 * smooth(0.4, 0.9, ax);
  if (abs(z - zr) < 0.3 && rr > 0.5) add((hypot(q, z - zr) - 0.095 + 0.014 * sin(a * 30 + 1.6 * atan2(z - zr, q))) * 0.85, 2);
  if (y < -0.4) {
    // Knot: three turns stacked, two frayed ends.
    const u = x - 0.06, n = -y;
    add(tube(u, n, z, [-0.16, 0.92, 1.02, 0.09, 0.04, 1.05, 1.12, 0.1, 0.2, 0.92, 1.1, 0.08]), 2);
    add(tube(u, n, z, [-0.12, 0.95, 0.96, 0.09, 0.02, 1.08, 0.99, 0.1, 0.14, 0.95, 1.02, 0.08]), 2);
    add(tube(u, n, z, [-0.14, 0.98, 0.82, 0.09, 0.0, 1.08, 0.86, 0.1, 0.12, 0.96, 0.9, 0.08]), 2);
    add(tube(u, n, z, [-0.06, 0.96, 0.82, 0.08, -0.1, 1.04, 0.64, 0.075, -0.02, 1.08, 0.42, 0.085]), 2);
    add(tube(u, n, z, [0.06, 0.96, 0.84, 0.08, 0.2, 1.02, 0.7, 0.075, 0.34, 1.05, 0.52, 0.085]), 2);
  }
  return dist();
}, { step: 0.6 });

// --- CozCaps: Idlekey 2 -------------------------------------------------------------------------------
// A cut-off hand resting its fingers on a melted lump of a key, one finger short and wearing a ring.

/** Fingers of a resting hand, each a tube from the palm down over the key. The ringed one comes first. */
const idlekeyFingers = (list) => (x, y, z, sides) => { for (let i = 0; i < list.length; i++) { const m = sides[i]; melt(tube(x, y, z, list[i]), 0.05, m); } };

/** A flat band round a finger, its axis along (0, dy, dz). */
const idlekeyBand = (x, y, z, dy, dz, R) => { const u = y * dy + z * dz, r = hypot(x, y - u * dy, z - u * dz); return max(abs(r - R) - 0.035, abs(u) - 0.075) - 0.02; };

const IDLEKEY2 = idlekeyFingers([
  [0.02, -0.15, 1.18, 0.15, 0.03, -0.5, 1.08, 0.115, 0.04, -0.78, 0.88, 0.11, 0.05, -0.92, 0.62, 0.105],
  [-0.24, -0.1, 1.2, 0.16, -0.5, -0.45, 1.04, 0.125, -0.72, -0.72, 0.76, 0.12, -0.82, -0.88, 0.4, 0.105],
  [0.26, -0.1, 1.2, 0.16, 0.44, -0.48, 1.06, 0.125, 0.66, -0.76, 0.78, 0.12, 0.78, -0.92, 0.46, 0.105],
  [-0.2, 0.15, 1.3, 0.16, -0.72, -0.02, 1.02, 0.12, -0.95, -0.12, 0.76, 0.115, -1.03, -0.2, 0.42, 0.1],
  [0.2, 0.15, 1.3, 0.16, 0.72, 0.06, 1.02, 0.12, 0.96, 0.0, 0.78, 0.115, 1.04, -0.04, 0.48, 0.1],
]);
const IDLEKEY2SIDES = [2, 1, 2, 1, 2];

model('d089aaa8', 'CozCaps', 'Idlekey 2', 'body hand right ring half', { hand: 'body', right: 'hand', half: 'hand', ring: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The lump: soft, folded, and standing on scalloped feet.
  add(smax(cap(x, y, z, 0.7, 0.3, 0, 0.92), -z, 0.04), 0);
  carve(limb(ax, y, z, 0.42, -2, 0.0, 0.42, 2, 0.0, 0.24), 0.1, 0);
  carve(limb(x, abs(y), z, -2, 0.42, 0.0, 2, 0.42, 0.0, 0.24), 0.1, 0);
  if (dist() < 0.05) swell(0.05 * (noise(x * 3.2, y * 3.2, z * 5, 5) - 0.5));
  if (z > 0.3) {
    IDLEKEY2(x, y, z, IDLEKEY2SIDES);
    // Back of the hand, broad at the knuckles and narrowing up into the wrist; the cut end flares.
    const seam = x > 0.04 - 0.1 * (y + 0.4) ? 4 : 1, p = y * 0.77 + (z - 1.2) * 0.64, n = (z - 1.2) * 0.77 - y * 0.64;
    melt(smax(egg(x, p, n, 0.7 - 0.3 * smooth(-0.1, 0.55, p), 0.64, 0.25), -0.54 - p, 0.1), 0.12, seam);
    melt(limb(x * 0.85, y, z, 0, 0.24, 1.4, 0, 0.36, 1.95, 0.29, 0.35), 0.12, seam);
    carve(1.86 + 0.02 * sin(x * 16) - z - 0.3 * (y - 0.4), 0.03, seam);
    if (z > 1.72) carve(hypot(x * 0.9, y - 0.42, z - 1.98) - 0.16, 0.03, seam);
    if (material() > 0 && material() !== 3 && dist() < 0.04 && z > 0.95 && p > -0.45) swell(0.02 * sin(ax * lerp(14, 30, smooth(-0.4, 0.6, p)) + 1) * smooth(1.8, 1.6, z));
    add(idlekeyBand(x - 0.035, y + 0.62, z - 0.99, -0.8, -0.6, 0.135), 3);
    add(limb(x, y, z, 0.05, -0.9, 0.62, 0.055, -0.96, 0.46, 0.05, 0.04), 2);
  }
  return dist();
}, { step: 0.65 });

// --- CozCaps: Idlekey ---------------------------------------------------------------------------------
// The first severed hand: laid over a plain sharp-edged key, fingers down its sides, two bones out of the wrist.

const IDLEKEY = idlekeyFingers([
  [0.0, -0.05, 1.08, 0.15, 0.03, -0.55, 1.14, 0.14, 0.05, -0.86, 0.86, 0.14, 0.05, -0.98, 0.34, 0.12],
  [-0.2, -0.05, 1.08, 0.15, -0.52, -0.52, 1.14, 0.14, -0.68, -0.86, 0.78, 0.14, -0.7, -0.98, 0.28, 0.12],
  [0.2, -0.05, 1.08, 0.15, 0.56, -0.46, 1.12, 0.14, 0.78, -0.74, 0.78, 0.14, 0.84, -0.88, 0.3, 0.12],
  [-0.25, 0.15, 1.08, 0.16, -0.68, 0.06, 1.04, 0.135, -0.92, 0.0, 0.7, 0.13, -1.0, -0.08, 0.26, 0.11],
  [0.25, 0.15, 1.08, 0.16, 0.68, 0.14, 1.04, 0.135, 0.92, 0.1, 0.72, 0.13, 1.02, 0.04, 0.32, 0.11],
]);
const IDLEKEYSIDES = [1, 1, 1, 1, 1];

model('ba198049', 'CozCaps', 'Idlekey', 'body hand ring', { hand: 'body', ring: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.6, 0.0, 0, 0.92), 0);
  if (z > 0.1) {
    IDLEKEY(x, y, z, IDLEKEYSIDES);
    melt(smax(egg(x, y + 0.02, z - 0.98, 0.7 - 0.2 * smooth(-0.1, 0.5, y), 0.66, 0.34), -0.5 - y, 0.14), 0.12, 1);
    // Wrist, bent up and cut, with both bones left standing.
    melt(limb(x, y, z, 0, 0.3, 1.14, 0, 0.56, 1.42, 0.3, 0.29), 0.12, 1);
    carve(0.62 * (1.52 - z) + 0.78 * (0.62 - y), 0.05, 1);
    if (material() === 1 && dist() < 0.04 && z > 0.95 && y > -0.6 && y < 0.4) swell(0.024 * cos((x - 0.03) * lerp(12, 24, smooth(-0.5, 0.4, y))));
    add(limb(abs(x), y, z, 0.1, 0.55, 1.4, 0.1, 0.74, 1.82, 0.085, 0.075), 1);
    add(idlekeyBand(x - 0.045, y + 0.69, z - 1.02, -0.66, -0.75, 0.16), 2);
  }
  return dist();
}, { step: 0.7 });

// --- MelonKeys: Tamago ----------------------------------------------------------------------------
// A cat's hood in a diving mask: big rounded ears on the top corners, a fat rubber ring round a face with large eyes,
// a snorkel down one side and one paw up under the glass.

model('a2495ba5', 'MelonKeys', 'Tamago', 'body ear mask clip face eye glint nose paw pad snorkel', {
  ear: 'body', clip: 'mask', face: 'body', paw: 'body', pad: 'nose', snorkel: 'mask',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.12, 1.3, 0.3, 0.2), 0);
  // Ears at the two front corners, open towards the typist.
  if (v > 0.4) {
    const p = ax - 0.6 - 0.12 * (v - 0.7), e = smax((abs(p) - 0.38 * (1.32 - v) / 0.56) * 0.85, max(0.55 - v, v - 1.2), 0.2);
    melt(smax(e, abs(n - 0.16) - 0.24, 0.18), 0.1, 1);
    carve(smax(e + 0.14, 0.27 - n, 0.1), 0.06, 1);
  }
  if (n > 0) {
    // The window, and round it the ring.
    const g = rect(x, v - 0.21, 0.75, 0.45, 0.4);
    carve(max(g, 0.26 - n), 0.02, 4);
    add(hypot(g, n - 0.34) - 0.125, 2);
    add(smax(egg(x, v - 0.21, n - 0.12, 0.77, 0.47, 0.24), g, 0.03), 4);
    add(egg(ax - 0.36, v - 0.22, n - 0.29, 0.2, 0.205, 0.13), 5);
    add(ball(ax - 0.36 + (x > 0 ? 0.06 : -0.06), v - 0.3, n - 0.395, 0.062), 6);
    add(egg(x, v - 0.05 + 0.2 * ax, n - 0.38, 0.12, 0.09, 0.09), 7);
    // Mouthpiece on the lower edge, clip on the side.
    add(box(x - 0.2, v + 0.27, n - 0.41, 0.18, 0.13, 0.14, 0.07), 3);
  }
  add(box(x - 0.89, v - 0.14, n - 0.26, 0.1, 0.18, 0.17, 0.05), 3);
  // Tube from the mouthpiece round to the side, and the breathing end beside the ear.
  add(tube(x, v, n, [0.26, -0.32, 0.4, 0.11, 0.38, -0.5, 0.38, 0.11, 0.68, -0.5, 0.3, 0.11, 0.88, -0.28, 0.16, 0.11, 0.92, 0.0, 0.06, 0.11]), 10);
  add(tube(x, v, n, [0.94, 0.18, 0.2, 0.11, 0.9, 0.52, 0.28, 0.11, 0.64, 0.8, 0.46, 0.12]), 10);
  carve(limb(x, v, n, 0.6, 0.83, 0.56, 0.68, 0.76, 0.36, 0.05), 0.02, 10);
  // The paw, pads out.
  if (n > -0.2 && v < 0.1) {
    const p = (x + 0.48) * 0.84, q = (v + 0.6) * 0.84;
    add(egg(p, q, n - 0.26, 0.37, 0.32, 0.27), 8);
    if (n > 0.2) {
      if (q > -0.06) carve(egg(abs(p) - 0.12, q - 0.2, n - 0.54, 0.022, 0.2, 0.1), 0.03, 8);
      add(egg(p, q + 0.18, n - 0.44, 0.17, 0.1, 0.1), 9);
      add(egg(abs(p) - 0.21, q + 0.03, n - 0.45, 0.07, 0.065, 0.09), 9);
      add(egg(p, q, n - 0.5, 0.075, 0.065, 0.08), 9);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a', glint: '#f8f6f2' } });

// --- ALMONDcaps: TakoGato -------------------------------------------------------------------------
// Half cat, half octopus on a soft pillow of a face: three pearls along the brow, two arms melting down between them,
// small eyes that look past each other, and a beard of four fat arms knotted along the bottom.

const TAKO_ARM = [0.34, 1.0, 0.1, 0.11, 0.5, 0.86, 0.2, 0.12, 0.47, 0.6, 0.3, 0.12, 0.4, 0.38, 0.34, 0.115, 0.25, 0.19, 0.35, 0.09, 0.12, 0.06, 0.32, 0.05];
const TAKO_BEARD = [0.9, -0.44, 0.1, 0.1, 0.88, -0.62, 0.2, 0.16, 0.7, -0.78, 0.28, 0.19, 0.46, -0.66, 0.36, 0.2, 0.24, -0.66, 0.38, 0.18, 0.12, -0.82, 0.36, 0.17];
const TAKO_CUP = [[0.48, -0.6, 0.57], [0.74, -0.74, 0.46], [0.2, -0.76, 0.56]];

model('ba3fdb1a', 'ALMONDcaps', 'TakoGato', 'body arm pearl side ear eye pupil nose beard ring cup', {
  arm: 'body', side: 'pearl', ear: 'body', beard: 'body', ring: 'body', cup: 'beard',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.32, 1.2, 0.14, 0.3), 0);
  melt(egg(x, v - 0.1, n + 0.12, 0.96, 0.98, 0.4), 0.2, 0);
  // Ears on the far corners.
  if (v > 0.5) {
    const p = ax - 0.8, e = smax((abs(p) - 0.21 * (1.1 - v) / 0.36) * 0.85, 0.6 - v, 0.06);
    melt(smax(e, abs(n - 0.02) - 0.12, 0.08), 0.06, 4);
    carve(max(e + 0.09, 0.08 - n, 0.7 - v), 0.03, 4);
  }
  if (n > -0.2) {
    // Muzzle and cheeks.
    melt(egg(x, v + 0.16, n - 0.16, 0.56, 0.42, 0.28), 0.2, 0);
    melt(egg(ax - 0.7, v + 0.32, n - 0.1, 0.28, 0.16, 0.2), 0.12, 0);
    // The middle pearl in its socket.
    melt(hypot(hypot(x, v - 0.56) - 0.29, n - 0.24) - 0.09, 0.08, 9);
    add(ball(x, v - 0.56, n - 0.3, 0.26), 2);
    melt(hypot(hypot(ax - 0.82, v - 0.42) - 0.18, n - 0.02) - 0.06, 0.06, 9);
    add(ball(ax - 0.84, v - 0.42, n - 0.1, 0.2), 3);
    melt(tube(ax, v, n, TAKO_ARM), 0.1, 1);
    // Wall eyes under heavy lids.
    add(ball(ax - 0.68, v + 0.1, n - 0.18, 0.165), 5);
    add(egg(ax - 0.75, v + 0.11, n - 0.3, 0.085, 0.09, 0.06), 6);
    melt(tube(ax, v, n, [0.46, 0.0, 0.3, 0.05, 0.62, 0.08, 0.3, 0.055, 0.86, 0.06, 0.18, 0.05]), 0.08, 0);
    melt(tube(ax, v, n, [0.48, -0.24, 0.28, 0.05, 0.68, -0.31, 0.3, 0.055, 0.88, -0.25, 0.16, 0.05]), 0.08, 0);
    // Nose: broad on top, a point below.
    add(smax(egg(x, v + 0.26, n - 0.46, 0.19, 0.13, 0.12), -v - 0.31, 0.04), 7);
    add(limb(x, v, n, 0, -0.28, 0.48, 0, -0.38, 0.48, 0.085, 0.05), 7);
  }
  // Four arms knotted together under the chin.
  if (v < -0.2 && n > -0.3) {
    add(tube(ax, v, n, TAKO_BEARD), 8);
    melt(egg(ax - 0.46, v + 0.66, n - 0.34, 0.2, 0.24, 0.24), 0.04, 8);
    for (const [a, b, c] of TAKO_CUP) { const t = hypot(ax - a, v - b); if (t < 0.2) { melt(hypot(t - 0.075, n - c) - 0.035, 0.02, 8); carve(hypot(t, n - c - 0.02) - 0.05, 0.01, 10); } }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f2ee', pupil: '#17151a', nose: '#1b191c' } });

// --- Matae Keycaps: Keymera -----------------------------------------------------------------------
// A furry cub, mostly a big round head, with its paws up; small ears right at the corners and two little horns between them.

model('a6953e37', 'Matae Keycaps', 'Keymera', 'body ear inner horn eye nose pad', { ear: 'body', inner: 'ear', nose: 'ear', pad: 'ear', horn: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.1, 1.15, 0.02, 0.14), 0);
  // The head, wide in the cheeks.
  melt(egg(x, v - 0.26, n - 0.02, 0.94, 0.78, 0.56), 0.06, 0);
  melt(egg(ax - 0.46, v + 0.02, n - 0.12, 0.46, 0.3, 0.38), 0.12, 0);
  if (n > 0.2) {
    // Hollows for the eyes, a short muzzle between them.
    carve(egg(ax - 0.37, v - 0.05, n - 0.68, 0.2, 0.16, 0.14), 0.1, 0);
    melt(egg(x, v + 0.08, n - 0.46, 0.24, 0.16, 0.2), 0.1, 0);
  }
  if (dist() < 0.04 && v > -0.1) { const a = atan2(x, v + 0.1), r = hypot(x, v + 0.1); swell(0.0022 * sin(a * 40 + 9 * noise(x * 3, v * 3, n * 3, 3)) * smooth(0.3, 0.6, r)); }
  if (n > 0.2) {
    add(ball(ax - 0.37, v - 0.05, n - 0.49, 0.15), 4);
    add(smax(egg(x, v + 0.09, n - 0.66, 0.155, 0.13, 0.1), (ax - 0.03) * 0.8 - (v + 0.24) * 0.6, 0.05), 5);
  }
  // Ears: thick rims round deep cups.
  if (v > 0.4) {
    const p = (ax - 0.77) * 0.86 - (v - 0.84) * 0.5, q = (v - 0.84) * 0.86 + (ax - 0.77) * 0.5, e = disc(p, q, 0.225 - 0.2 * clamp(q, 0, 0.35), 0.26);
    melt(smax(e, abs(n - 0.12) - 0.18, 0.12), 0.04, 1);
    carve(max(e + 0.08, 0.16 - n), 0.05, 2);
    add(limb(ax, v, n, 0.27, 0.92, 0.14, 0.28, 1.12, 0.24, 0.11, 0.04), 3);
  }
  // Paws, soles out.
  if (v < 0.1) {
    const p = (ax - 0.5) * 1.1, q = (v + 0.62) * 1.1;
    add(egg(p, q, n - 0.2, 0.46, 0.4, 0.42) * 0.92, 0);
    if (n > 0.2) {
      const s = 0.62 - 0.55 * (p * p + q * q);
      if (p * p + q * q < 0.13 && dist() < 0.06) carve(hypot(disc(p, q, 0.3, 0.29), n - s - 0.02) - 0.02, 0.03, 0);
      add(egg(p, q + 0.1, n - s, 0.175, 0.125, 0.07), 6);
      add(egg(abs(p) - 0.09, q - 0.15, n - s, 0.075, 0.1, 0.06), 6);
      add(egg(abs(p) - 0.24, q - 0.0, n - s + 0.02, 0.06, 0.095, 0.06), 6);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1b1a1f' } });

// --- Avocaps: Shelby ------------------------------------------------------------------------------
// A blob of jelly slumped over a key: two upright bunny ears close together, shoulders that sag into soft points,
// a hem that droops over the foot, and a very tired face.

model('d6a01ef0', 'Avocaps', 'Shelby', 'body ear eye mouth cheek', { ear: 'body', mouth: 'eye', cheek: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Dome over a square foot, widest at the sagging shoulders.
  add(smax(box(x, y, z - 0.1, 0.96, 0.96, 0.32, 0.2), -z, 0.05), 0);
  melt(smax(egg(x, y - 0.02, z - 0.36, 0.98, 1.0, 0.98), 0.24 + 0.05 * sin(x * 5 + 1) + 0.05 * sin(y * 5) - z, 0.14), 0.12, 0);
  melt(limb(ax, y, z, 0.6, -0.1, 0.56, 0.97, -0.24, 0.42, 0.28, 0.13), 0.24, 0);
  if (z > 0.8) melt(limb(ax, y, z, 0.23, 0.12, 1.2, 0.27, 0.2, 1.78, 0.17, 0.195), 0.1, 1);
  if (n > 0.2) {
    const p = (ax - 0.38) * 0.88 - (v + 0.0) * 0.47, q = (v + 0.0) * 0.88 + (ax - 0.38) * 0.47;
    raise(rect(p, q, 0.185, 0.085, 0.08), 0.05, 2, 0.05);
    raise(min(line(ax, v, 0, -0.3, 0.1, -0.31, 0.095), line(ax, v, 0.1, -0.31, 0.24, -0.38, 0.08)), 0.05, 3, 0.05);
    paint(disc(ax - 0.64, v + 0.28, 0.11, 0.08), 4);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f0ea' } });

// --- BasilKeys: Gertie ----------------------------------------------------------------------------
// A hen boiled down to a pillow: beak, two pinpoint eyes, a comb and a wing on each side.

model('c624a413', 'BasilKeys', 'Gertie', 'body comb beak eye wing', { wing: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.6, 0.34, -0.1, 0.98), 0);
  if (z > 0.7) {
    melt(egg(x, y - 0.6, z - 0.98, 0.17, 0.25, 0.19), 0.05, 1);
    if (material() === 1 && dist() < 0.04) swell(-0.022 * (1 - smooth(0, 0.035, abs(ax - 0.06))));
    add(ball(x, y + 0.02, z - 1.07, 0.155), 2);
    add(ball(ax - 0.36, y - 0.05, z - 1.0, 0.085), 3);
  }
  // Wings lie flat on the flanks.
  if (ax > 0.6) raise(disc(y + 0.04, z - 0.5, 0.24, 0.2), 0.05, 4, 0.05);
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- okeydokey studio: Rex ------------------------------------------------------------------------
// A chick zipped into a dinosaur suit, a tall plain block: a smooth oval face low on the front inside a thin rolled rim,
// one soft point in the middle of the head, a low bump with a dimple at each corner, and small leaves tucked in behind.

model('eb535962', 'okeydokey studio', 'Rex', 'body face eye beak cheek wing', { wing: 'body', cheek: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * UP + Z * FR, n = Z * UP - y * FR;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.22, 0, 1.44), n - 0.48, 0.24), 0);
  if (z > 0.9) {
    // The leaves slope off the roof, only their tips over the sides.
    const p = (ax - 0.8) * 0.97 + (y - 0.56) * 0.24, q = (y - 0.56) * 0.97 - (ax - 0.8) * 0.24;
    add(smax(disc(p, q, 0.27, 0.16), abs(z - 1.31 + 0.5 * p + 0.3 * p * p) - 0.05, 0.04) * 0.88, 5);
    melt(limb(x, y, z, 0, 0.14, 1.57, 0, 0.05, 1.42, 0.12, 0.13), 0.24, 0);
    melt(ball(ax - 0.56, y - 0.13, z - 1.27, 0.22), 0.28, 0);
    if (n > 0) carve(ball(ax - 0.58, v - 0.5, n - 0.57, 0.085), 0.05, 0);
  }
  if (n > 0) {
    // The window's thin rim, and the face that fills it.
    const w = v + 0.15, g = disc(x, w, 0.56, 0.44), r = (x * x) / 0.3136 + (w * w) / 0.1936;
    melt(hypot(g - 0.03, n - 0.47) - 0.05, 0.08, 0);
    carve(max(g, 0.42 - n), 0.02, 0);
    add(smax(g + 0.012, (n - 0.55 + 0.09 * r * r) * 0.85, 0.05), 1);
    paint(max(disc(ax - 0.38, w + 0.14, 0.11, 0.07), g + 0.02), 4);
    add(ball(ax - 0.29, w - 0.06, n - 0.52, 0.105), 2);
    add(ball(x, w - 0.02, n - 0.55, 0.075), 3);
    // Little arms at the bottom corners.
    melt(limb(ax, v, n, 0.74, -0.56, 0.38, 0.63, -0.8, 0.42, 0.1, 0.14), 0.08, 0);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1b1a1f', beak: '#f0b440' } });

// --- CYSM: Olifu ----------------------------------------------------------------------------------
// An olive with a small smile, sunk in a round well and skewered on a toothpick.

model('f22ceb92', 'CYSM', 'Olifu', 'body well olive pick cheek eye', { well: 'body', cheek: 'pick', eye: 'olive' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.02, r = hypot(x, Y);
  begin();
  add(cap(x, y, z, 0.7, 0.3, 0, 0.98), 0);
  // A soft lip round the well.
  melt(hypot(r - 0.56, z - 0.9) - 0.09, 0.14, 0);
  carve(egg(x, Y, z - 1.0, 0.54, 0.54, 0.56), 0.08, 1);
  add(ball(x, Y, z - 0.75, 0.4), 2);
  if (z > 0.75 && r < 0.45) {
    // Eyes and smile pressed into it, cheeks painted on. The face is turned a little towards the typist.
    const q = Y * 0.97 + (z - 0.75) * 0.24, o = (z - 0.75) * 0.97 - Y * 0.24;
    carve(ball(ax - 0.145, q - 0.08, o - 0.385, 0.05), 0.02, 5);
    carve(max(abs(hypot(x, q - 0.02) - 0.125) - 0.024, q + 0.03, 0.3 - o), 0.02, 5);
    paint(max(disc(ax - 0.27, q + 0.05, 0.085, 0.06), -o), 4);
  }
  // The pick comes out through both flanks, sharp end on the left.
  if (ax > 0.7) {
    add(max(hypot(Y, z - 0.52) - 0.062, x < 0 ? 9 : abs(x - 0.86) - 0.21), 3);
    if (x < 0) add(limb(x, Y, z, -0.74, 0, 0.52, -1.09, 0, 0.52, 0.068, 0.02), 3);
  }
  return dist();
}, { step: 0.7 });

// --- shirouu.kaps: Kitsune Mask -------------------------------------------------------------------
// A tall smooth key whose back edge rises into two ears, painted like a festival mask.

const kitsuneBlank = (x, y, z) => {
  const ax = abs(x), t = clamp(z / 1.3), w = 1 - 0.27 * t - 0.05 * t * t, r = 0.24;
  const p = ax - w + r, q = abs(y - 0.02) - w + r, side = (hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.95;
  const b = (ax - 0.53) / 0.27, ear = 0.3 * Math.exp(-b * b) * smooth(-0.1, 0.62, y);
  const roof = (z - 1.02 - 0.42 * y - 0.05 * ax * ax - ear) * 0.8;
  return smax(smax(side, roof, 0.24), -z, 0.04);
};
const KITSUNE_MOUTH = [0, -0.2, 0.15, -0.33, 0.31, -0.2];

model('2483e5d5', 'shirouu.kaps', 'Kitsune Mask', 'body ear flower mouth whisker', { flower: 'ear', whisker: 'flower' }, (x, y, z) => {
  const ax = abs(x), v = y * C + (z - 0.6) * S;
  begin();
  add(kitsuneBlank(x, y, z), 0);
  if (y > -0.8 && z > 0.55 && dist() < 0.05) {
    // Ears, plum blossom and its petals, nose.
    const p = ax - 0.52, q = v - 0.56;
    paint(max((abs(p + 0.12 * q) - 0.21 * (0.26 - q) / 0.44) * 0.8, -0.16 - q) - 0.02, 1);
    const f = hypot(x, v - 0.28), a = atan2(x, v - 0.28), k = a - round(a / 1.2566) * 1.2566;
    paint(min(f - 0.075, hypot(f * cos(k) - 0.108, f * sin(k)) - 0.066), 2);
    paint(min(disc(ax - 0.27, v - 0.2, 0.05, 0.07), disc(ax - 0.42, v - 0.14, 0.045), disc(x, v + 0.07, 0.05)), 2);
    // Shut eyes, wavering mouth, two whisker strokes a side.
    paint(line(ax, v, 0.42, -0.08, 0.6, -0.02, 0.04), 3);
    let m = 9; for (let i = 2; i < 6; i += 2) m = min(m, line(ax, v, KITSUNE_MOUTH[i - 2], KITSUNE_MOUTH[i - 1], KITSUNE_MOUTH[i], KITSUNE_MOUTH[i + 1], 0.04));
    paint(m, 3);
    const w = 0.35 * (ax - 0.6) * (ax - 0.6) * 5;
    for (const c of [-0.23, -0.43]) paint(max(abs(v - c - w) - 0.042, abs(ax - 0.6) - 0.14), 4);
  }
  return dist();
}, { step: 0.7 });

// --- shirouu.kaps: Tsuneko ------------------------------------------------------------------------
// The same eared blank with a wide-eyed cat on it and a bow below its chin.

model('378686e3', 'shirouu.kaps', 'Tsuneko', 'body ear ring eye nose whisker bow', { ring: 'body', whisker: 'ear', bow: 'whisker', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), v = y * C + (z - 0.6) * S;
  begin();
  add(kitsuneBlank(x, y, z), 0);
  if (y < 0.75 && z > 0.3 && dist() < 0.05) {
    const p = ax - 0.52, q = v - 0.56;
    paint(max((abs(p + 0.12 * q) - 0.19 * (0.24 - q) / 0.4) * 0.8, -0.14 - q) - 0.02, 1);
    const e = disc(ax - 0.43, v - 0.06, 0.235, 0.22);
    paint(e, 2);
    paint(e + 0.055, 3);
    paint(disc(x, v - 0.02, 0.07, 0.045), 4);
    paint(min(line(ax, v, 0.61, -0.2, 0.75, -0.17, 0.036), line(ax, v, 0.59, -0.34, 0.72, -0.38, 0.036)), 5);
    // Bow: two loops, two tails.
    const w = v + 0.72;
    if (w < 0.3) paint(min(abs(disc(ax - 0.15, w - 0.05, 0.105, 0.09)) - 0.034, disc(x, w - 0.03, 0.055), line(ax, w, 0.03, 0, 0.13, -0.14, 0.035)), 6);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b191c' } });

// --- Nuhz Caps: Retto -----------------------------------------------------------------------------
// A square, pillowy little beast: eyes and nose in one row high on a big smooth head, tiny ears at the corners,
// two arms folded across the belly under its chin.

model('fd7cad11', 'Nuhz Caps', 'Retto', 'body ear face nose eye glint belly', { ear: 'body', face: 'body', belly: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.18, 1.2, 0.12, 0.16), 0);
  // The head: a pillow set into the upper front.
  melt(box(x, v - 0.25, n - 0.14, 0.88, 0.7, 0.4, 0.38), 0.05, 0);
  if (v > 0.4) melt(egg(ax - 0.72, v - 0.92, n - 0.18, 0.2, 0.19, 0.17), 0.05, 1);
  if (n > 0) {
    if (material() === 0) paint(max(rect(x, v - 0.24, 0.74, 0.58, 0.42), 0.2 - n), 2);
    add(egg(ax - 0.48, v - 0.42, n - 0.51, 0.175, 0.185, 0.1), 4);
    add(ball(ax - 0.48 + (x > 0 ? 0.045 : -0.045), v - 0.49, n - 0.58, 0.07), 5);
    // Nose: a rounded triangle, wide side up.
    add(smax(box(x, v - 0.37, n - 0.54, 0.19, 0.155, 0.12, 0.1), (ax - 0.06) * 0.8 - (v - 0.22) * 0.6 - 0.02, 0.08), 3);
    // Three whisker lines cut into each cheek.
    if (dist() < 0.04 && ax > 0.5 && v < 0.24) for (const c of [0.1, -0.01, -0.12]) if (line(ax, v, 0.6, c + 0.03, 0.8, c + 0.1 + c * 0.5, 0.018) < 0) swell(-0.04);
    // Belly patch, and the arms folded over it.
    if (v < -0.4) {
      if (material() === 0) paint(max(disc(x, v + 0.96, 0.52, 0.62), ax - 0.46), 6);
      melt(tube(ax, v, n, [0.9, -0.46, 0.0, 0.16, 0.74, -0.66, 0.16, 0.18, 0.4, -0.72, 0.24, 0.155]), 0.04, 0);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1b191d', glint: '#f8f6f4', nose: '#262428' } });
