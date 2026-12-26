// Forty more sculpts by number of colorways, modelled by eye from archive photos.
// The other half is in models5.js. Like those in models2.js, they keep their archive ids.

import {
  begin, add, melt, carve, paint, swell, dist, smax, smin, clamp,
  ball, egg, box, limb, disc, rect, line, poly, down, slab, cap, tube, coil, scales, unrollX, unrollY,
} from '../../render/sdf.js';
import { every, square, visage, pointEar, paw, strands, koi, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model, C, S, wedge } from './models2.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

/** A five-pointed star with one point towards +v; negative inside. */
export const star = (u, v, r, waist = 0.42) => {
  const s = (2 * PI) / 5;
  let a = atan2(u, v);
  a = abs(a - s * round(a / s));
  const q = hypot(u, v), nx = r * waist * 0.809, ny = r * waist * 0.588;
  return ((q * cos(a) - r) * ny - q * sin(a) * (nx - r)) / hypot(nx - r, ny);
};

// --- Craftkey: Ahura --------------------------------------------------------------
// A king, head only and as tall as he is wide: jewelled turban, beaded veil, a beard you could lose a ring in, a wound scarf.

/** The leaning frame of models2.js, tipped further forwards: for heads that look you in the eye. */
const CF = cos(0.95), SF = sin(0.95);

model('a887477e', 'Craftkey', 'Ahura', 'body face wrap trim knob brow mane eye', { wrap: 'body', brow: 'mane' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.75, v = y * CF + Z * SF, n = Z * CF - y * SF;
  begin();
  add(smax(cap(x, y, z, 0.94, 0.4, 0, 1.12), n - 0.46, 0.2) - 0.012 * sin(ax * 30 + v * 3), 0);
  if (n > 0) {
    add(egg(x, v + 0.18, n - 0.4, 0.47, 0.6, 0.36), 1);
    carve(egg(ax - 0.2, v + 0.03, n - 0.82, 0.17, 0.085, 0.14), 0.05, 1);
    melt(limb(x, v, n, 0, 0.06, 0.7, 0, -0.22, 0.83, 0.04, 0.075), 0.06, 1);
    add(egg(ax - 0.19, v + 0.05, n - 0.67, 0.1, 0.05, 0.06), 7);
    add(limb(ax, v, n, 0.06, 0.05, 0.77, 0.35, 0.12, 0.61, 0.058, 0.035), 5);
    // Beard and moustache.
    add(egg(x, v + 0.62, n - 0.5, 0.38, 0.34, 0.32) - 0.014 * sin(x * 40), 6);
    add(limb(ax, v, n, 0.03, -0.32, 0.82, 0.32, -0.5, 0.68, 0.085, 0.045), 6);
    // Bead strings beside the face.
    add(min(ball(ax - 0.57, every(v + 0.26, 5, 0.17), n - 0.48, 0.055), ball(ax - 0.78, every(v + 0.32, 5, 0.17), n - 0.42, 0.055)), 3);
  }
  // The turban parts over the brow and falls to either side.
  const t = ax * clamp(n * 3 + 0.4), edge = 0.36 - 0.4 * t - 0.5 * max(0, 0.4 - n) - v;
  add(smax(egg(x, v - 0.36, n + 0.04, 1.02, 0.66, 0.84) - 0.022 * sin((v + 0.55 * t) * 19), edge * 0.9, 0.05), 2);
  add(tube(ax, v, n, [0, 0.38, 0.78, 0.07, 0.4, 0.26, 0.68, 0.07, 0.74, 0.1, 0.42, 0.065, 0.96, 0.0, 0.05, 0.05]) - 0.014 * sin((ax - v) * 32), 3);
  add(tube(ax, v, n, [0.1, 0.66, 0.72, 0.045, 0.5, 0.5, 0.62, 0.05, 0.9, 0.36, 0.12, 0.045]) - 0.012 * sin((ax - v) * 32), 3);
  // A pointed jewel in its setting.
  const h = n + 0.6 * (v - 0.62);
  add(slab(hypot(ax + 0.18, v - 0.62) - 0.43, h, 0.4, 0.84, 0.07) * 0.85, 3);
  add(egg(x, v - 0.61, h - 0.79, 0.16, 0.26, 0.13) * 0.85, 4);
  // Two turns of scarf, with a row of beads.
  if (z < 0.6) {
    const o = rect(x, y, 0.95, 0.95, 0.4);
    add(min(hypot(o + 0.02, z - 0.34) - 0.13, hypot(o - 0.02, z - 0.14) - 0.13) - 0.012 * sin((x + y) * 16 + z * 20), 2);
    add(ball(every(x, 6, 0.32), y + 1.08, z - 0.24, 0.06), 3);
  }
  return max(dist(), -z);
}, { step: 0.8, defaults: { face: '#e8c0a4', eye: '#2a2024', mane: '#ece8e4', trim: '#d0a040', knob: '#3c9c78' } });

// --- Fraktal Kaps: Fraktal Blank -----------------------------------------------------

model('76e673f4', 'Fraktal Kaps', 'Fraktal Blank (Cherry)', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.06, 0.98), 0);
  return dist();
}, { name: 'Fraktal Blank' });

// --- KBK-KWK: Box Head ------------------------------------------------------------------
// A carton with a face pushed into it, a flap folded over the top and an arrow for a smile.

model('13532619', 'KBK-KWK', 'Box Head', 'body eye lip', { eye: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.17, 0, 1.13), 0);
  if (z > 0.6) {
    if (dist() < 0.1) swell(0.02 * (noise(x * 6, y * 6, z * 6, 5) - 0.5));
    carve(down(rect(ax - 0.36, y - 0.22, 0.24, 0.24, 0.06), z, 1.0), 0.04, 0);
    carve(down(disc(ax - 0.36, y - 0.21, 0.2), z, 0.92), 0.03, 0);
    add(egg(ax - 0.36, y - 0.21, z - 0.96, 0.18, 0.18, 0.1), 1);
    add(slab(rect(x + 0.03, y - 0.72, 0.36, 0.19, 0.07), z, 0.8, 1.23, 0.06), 0);
    // The smile swells in the middle; its right end is an arrowhead.
    add(tube(x, y, z, [-0.62, -0.12, 1.08, 0.045, -0.4, -0.3, 1.12, 0.1, -0.02, -0.38, 1.12, 0.135, 0.32, -0.28, 1.12, 0.115, 0.56, -0.08, 1.1, 0.07]), 2);
    add(tube(x, y, z, [0.4, -0.02, 1.14, 0.06, 0.6, 0.0, 1.12, 0.075, 0.64, -0.25, 1.08, 0.06]), 2);
    // Wet cardboard running down below it.
    const u = every(x + 0.03 * sin(y * 20), 6, 0.21), j = round(x / 0.21 + 0.5);
    melt(max(limb(u, y, z, 0, -0.56, 1.08, 0.02, -0.76 - 0.1 * abs(sin(j * 2.3)), 0.92, 0.075, 0.055), ax - 0.66), 0.04, 0);
  }
  return dist();
});

// --- Namong: Cookie ------------------------------------------------------------------------
// A calico in a hooded suit that is the whole cap: ears on the corners, paws up in front, a patch for a belly.
// `patch` is its left side, `half` its right.

model('9c2fca07', 'Namong', 'Cookie', 'body face patch half bean eye nose belly tuft', { half: 'patch', belly: 'patch', tuft: 'patch' }, (x, y, z) => {
  const ax = abs(x), side = x < 0 ? 2 : 3, Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.1, 0.42, 0.25), 0);
  melt(egg(x, v - 0.02, n, 0.96, 0.86, 0.6), 0.14, 0);
  if (n > -0.2) {
    triEar(ax, v, n, 0.68, 0.66, 0.16, side, 4);
    add(egg(every(x, 3, 0.2), v - 0.74, n - 0.36, 0.085, 0.13, 0.1), 8);
    // The window, soft at the edge, and the face looking out.
    const pane = disc(x, v - 0.06, 0.68, 0.53);
    melt(hypot(pane - 0.04, n - 0.46) - 0.12, 0.14, 0);
    carve(max(pane, 0.1 - n), 0.12, 0);
    add(max(egg(x, v - 0.06, n - 0.02, 0.95, 0.8, 0.52), pane - 0.01), 1);
    // Two locks of hair, parted in the middle.
    add(limb(ax, v, n, 0.16, 0.46, 0.38, 0.48, 0.2, 0.36, 0.17, 0.15), side);
    melt(egg(ax - 0.09, v + 0.19, n - 0.51, 0.12, 0.1, 0.08), 0.03, 1);
    add(ball(ax - 0.31, v + 0.05, n - 0.48, 0.095), 5);
    add(egg(x, v + 0.09, n - 0.59, 0.08, 0.055, 0.05), 6);
    add(min(limb(ax, v, n, 0.45, -0.17, 0.45, 0.58, -0.13, 0.4, 0.04), limb(ax, v, n, 0.42, -0.29, 0.42, 0.52, -0.3, 0.38, 0.04)), side);
    add(egg(x, v + 0.8, n - 0.34, 0.47, 0.24, 0.18), 7);
    melt(limb(ax, v, n, 0.84, -0.2, 0.2, 0.72, -0.5, 0.42, 0.2, 0.2), 0.1, 0);
  }
  paw(ax, y, z, 0.72, -0.82, 0.66, 0.31, 0, 4);
  return dist();
}, { defaults: { face: '#f6f1ec', bean: '#f6efe8', eye: '#27242c', nose: '#d8886c' } });

/** Round-tipped triangular ears standing up from (ex, ev) in the leaning frame, inner colour towards you. */
function triEar(ax, v, n, ex, ev, en, m, inner, k = 1) {
  const w = (v - ev) / k, u = (ax - ex) / k - 0.28 * w, h = (n - en) / k, e = poly(u, w, [-0.23, -0.12, 0.23, -0.12, 0, 0.32]) - 0.14;
  melt(smax(e, abs(h) - 0.12, 0.1) * k, 0.06, m);
  paint(max(e + 0.13, -h), inner);
}

// --- Hunger Work Studio: Deal With It Jack ----------------------------------------------------
// Jack's skull in thick sunglasses. It covers the whole top and stands well up from it: cheekbones as wide as the
// key, two rows of teeth, and a heavy jaw that turns up at the corners. The glasses reach out over the back edge.

const DEAL_CHEEK = [-0.4, 0.72, 0.6, 0.72, 0.74, 0.55, 0.75, 0.24, 0.62, 0.07, 0.47, 0.08, 0.33, 0.2, 0.24, 0.24, -0.4, 0.24];
const DEAL_JAW = [-0.4, -0.2, 0.32, -0.24, 0.44, -0.33, 0.55, -0.24, 0.64, 0.04, 0.73, 0.05, 0.79, -0.2, 0.78, -0.6, 0.68, -0.72, 0.3, -0.72, 0.12, -0.67, -0.4, -0.67];
const DEAL_FRAME = [0.4, 0.1, 0.6, 0.0, 0.7, 0.08, 0.83, 0.14, 0.82, 0.22, 0.4, 0.2];

model('f19ba6ba', 'Hunger Work Studio', 'Deal With It Jack', 'body skull trim visor socket', { trim: 'skull', visor: 'trim', socket: 'skull' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.82, 0.1, 0, 0.98), 0);
  if (z > 0.6) {
    // Brow and cheekbones, then the upper jaw with the hole of the nose.
    add(slab(poly(ax, y, DEAL_CHEEK) - 0.02, z, 0.8, 1.21, 0.16), 1);
    melt(egg(x, y - 0.56, z - 1.0, 0.68, 0.27, 0.36), 0.08, 1);
    add(box(x, y - 0.08, z - 1.05, 0.28, 0.22, 0.24, 0.1), 1);
    melt(tube(ax, y, z, [0.7, 0.4, 1.1, 0.08, 0.6, 0.17, 1.15, 0.08, 0.44, 0.17, 1.18, 0.08, 0.2, 0.25, 1.2, 0.09]), 0.08, 1);
    melt(egg(ax - 0.3, y - 0.3, z - 1.1, 0.26, 0.12, 0.15), 0.08, 1);
    melt(limb(x, y, z, 0, 0.58, 1.26, 0, 0.38, 1.32, 0.07, 0.06), 0.05, 1);
    carve(down(poly(ax, y, [-0.1, 0.36, 0, 0.36, 0.05, 0.33, 0.12, 0.2, 0.05, 0.17, 0, 0.22, -0.1, 0.22]), z, 1.1), 0.02, 4);
    // The jaw: chin in the middle, corners curling up at both sides.
    add(slab(poly(ax, y, DEAL_JAW) - 0.02, z, 0.8, 1.2, 0.2), 1);
    melt(box(x, y + 0.24, z - 1.05, 0.29, 0.2, 0.22, 0.1), 0.03, 1);
    melt(limb(ax, y, z, 0.68, -0.36, 1.14, 0.69, 0.02, 1.18, 0.12, 0.07), 0.06, 1);
    melt(egg(x, y + 0.46, z - 1.15, 0.28, 0.17, 0.17), 0.05, 1);
    carve(limb(ax, y, z, 0.42, -0.4, 1.3, 0.38, -0.62, 1.3, 0.09, 0.06), 0.08, 1);
    // Teeth, clenched: a taller row over a shorter one.
    if (y < 0.28 && y > -0.32) {
      const bite = y + 0.03 - 0.25 * x * x, t = every(x, 5, 0.118), c = 0.5 * x * x;
      carve(max(abs(bite) - 0.2, ax - 0.3, 1.24 - c - z), 0.02, 1);
      carve(max(abs(bite) - 0.022, ax - 0.3, 1.2 - c - z), 0.01, 4);
      add(box(t, bite - 0.112, z - 1.22 + c, 0.047, 0.09, 0.09, 0.035), 1);
      add(box(t, bite + 0.1, z - 1.21 + c, 0.047, 0.08, 0.09, 0.035), 1);
    }
    // Sunglasses, leaning towards the typist.
    const w = (y - 0.56) * 0.95 + (z - 1.37) * 0.31, h = (z - 1.37) * 0.95 - (y - 0.56) * 0.31, u = ax - 0.42;
    const lens = smax(disc(u, w - 0.02, 0.23, 0.21), w - 0.09 - 0.1 * u, 0.06);
    add(egg(u, w + 0.03, h + 0.01, 0.255, 0.19, 0.06), 3);
    add(slab(max(smin(lens - 0.09, poly(ax, w, DEAL_FRAME), 0.04), -lens), h, -0.07, 0.075, 0.05), 2);
    add(limb(ax, w, h, 0, 0.09, 0.0, 0.18, 0.09, 0.0, 0.065), 2);
  }
  return dist();
}, { step: 0.8 });

// --- MelonKeys: Dark Magician Girl ---------------------------------------------------------------
// All head: a big anime face under a visor, the hat's folded tip lying to one side, hair down to the desk.

model('354328e6', 'MelonKeys', 'Dark Magician Girl', 'body face helmet trim mane eye pupil cheek flower glint lip', { helmet: 'body', cheek: 'trim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.72, v = y * CF + Z * SF, n = Z * CF - y * SF;
  begin();
  add(smax(cap(x, y, z, 0.93, 0.36, 0, 1.2), n - 0.3, 0.2), 0);
  add(egg(x, v + 0.1, n + 0.02, 0.97, 0.94, 0.68) - 0.02 * sin(ax * 22 + 2 * sin(v * 5)), 4);
  if (n > -0.1) {
    add(egg(x, v + 0.36, n - 0.38, 0.64, 0.56, 0.4), 1);
    // Eyes that take up half the face, under a heavy lash.
    add(egg(ax - 0.31, v + 0.28, n - 0.7, 0.17, 0.2, 0.08), 5);
    paint(egg(ax - 0.3, v + 0.29, n - 0.77, 0.09, 0.12, 0.1), 6);
    add(ball(ax - 0.25, v + 0.2, n - 0.78, 0.042), 9);
    add(tube(ax, v, n, [0.12, -0.12, 0.76, 0.02, 0.3, -0.06, 0.74, 0.032, 0.49, -0.17, 0.63, 0.025]), 6);
    add(egg(x, v + 0.66, n - 0.71, 0.09, 0.025, 0.04), 10);
    add(ball(x + 0.5, v + 0.52, n - 0.6, 0.08), 7);
    // Fringe, then the long locks beside the face.
    add(limb(x, v, n, 0.1, 0.12, 0.78, -0.04, -0.14, 0.8, 0.1, 0.03), 4);
    add(limb(x, v, n, 0.24, 0.12, 0.76, 0.54, -0.12, 0.6, 0.12, 0.05), 4);
    add(limb(x, v, n, -0.16, 0.12, 0.78, -0.54, -0.12, 0.6, 0.12, 0.05), 4);
    add(limb(ax, v, n, 0.6, 0.02, 0.5, 0.62, -0.74, 0.58, 0.13, 0.06), 4);
  }
  add(limb(ax, v, n, 0.76, 0.05, 0.3, 0.84, -0.98, 0.4, 0.24, 0.17) - 0.016 * sin((ax + v * 0.12) * 40), 4);
  // The hat, with ribs running round its folded tip.
  const r = hypot(x + 0.4, v - 0.82, n - 0.62), rib = min(abs(r - 0.36), abs(r - 0.62), abs(r - 0.88));
  add(smax(egg(x, v - 0.42, n - 0.0, 1.0, 0.56, 0.76), 0.1 - v, 0.08) - 0.03 * max(0, 1 - rib / 0.09), 2);
  melt(limb(x, v, n, -0.16, 0.62, 0.36, -0.4, 0.84, 0.66, 0.36, 0.17), 0.08, 2);
  paint(max(rib - 0.05, 0.3 - v), 3);
  // Its visor dips to the sides and ends in a rosette.
  add(tube(x, v, n, [-0.98, 0.2, 0.1, 0.1, -0.76, 0.16, 0.5, 0.14, -0.28, 0.26, 0.76, 0.18, 0.3, 0.28, 0.72, 0.16, 0.78, 0.26, 0.42, 0.13, 0.98, 0.32, 0.05, 0.1]), 3);
  const p = (x - 0.9) * 0.6 - (n - 0.36) * 0.8, q = v - 0.4, w = (x - 0.9) * 0.8 + (n - 0.36) * 0.6;
  add(smax(hypot(p, q) - 0.21, abs(w) - 0.09, 0.05), 3);
  add(coil(p, q, w - 0.1, 0.18, 1.5, 0.045), 3);
  // Collar and rose.
  add(tube(ax, v, n, [0, -0.98, 0.5, 0.11, 0.56, -0.94, 0.44, 0.1]), 3);
  add(smax(hypot(x - 0.5, v + 0.68) - 0.21, abs(n - 0.62) - 0.1, 0.08), 8);
  add(coil(x - 0.5, v + 0.68, n - 0.73, 0.15, 1.5, 0.04), 8);
  return max(dist(), -z);
}, { step: 0.8, defaults: { face: '#f4d8cc', eye: '#3f8c6c', pupil: '#1e2226', glint: '#ffffff', lip: '#c87c78' } });

// --- Nightcaps x Hello Caps: Bongoface ----------------------------------------------------------------
// Bongo Cat with Eggface looking out of a round window; flat ears on the back corners, big mitts on the front ones.

model('4f0cd78c', 'Nightcaps', 'ETF x Hello Caps - Bongoface', 'body face ear eye lip bean', { face: 'body', ear: 'body', eye: 'face', lip: 'face', bean: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.17, 0, 1.04), 0);
  pointEar(ax, y, z, 0.53, 0.58, 1.02, 0.34, 0.52, 0.22, 0, 2);
  if (z > 0.5) {
    melt(egg(x, y - 0.1, z - 0.9, 0.72, 0.7, 0.24), 0.1, 0);
    melt(ringAt(x, y - 0.1, z - 1.06, 0.57, 0.08), 0.06, 0);
    carve(egg(x, y - 0.1, z - 1.26, 0.55, 0.55, 0.34), 0.03, 0);
    visage(x * 0.86, y, z, 0.82, 0.09, 1.0, 1, 3, 4);
    add(egg(ax - 0.25, y - 0.18, z - 1.06, 0.13, 0.075, 0.06), 3);
  }
  melt(limb(ax, y, z, 0.6, -0.3, 0.8, 0.62, -0.7, 0.8, 0.26, 0.3), 0.06, 0);
  paw(ax, y, z, 0.64, -0.76, 0.82, 0.35, 0, 5);
  return dist();
}, { name: 'Bongoface' });

function ringAt(x, y, z, R, r) { return hypot(hypot(x, y) - R, z) - r; }

// --- Jelly Key: Zen Pond IV -----------------------------------------------------------------------------
// Two koi circling in a block of clear resin, with paint swirled round the sides.

model('5d62a629', 'Jelly Key', 'Zen Pond IV – God’s creation artisan keycaps (2022/01/18)', 'body fish spot water foam', { water: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.13, 0.01, 1.08), 0);
  const u0 = unrollX(x, z), v0 = unrollY(y, z), w = noise(u0 * 1.6, v0 * 1.6, z, 4), t = noise(u0 * 3 + 5 * w, v0 * 3 - 4 * w, z * 2, 11);
  if (w + 0.4 * t > 0.72) paint(-1, 3);
  if (t > 0.74) paint(-1, 4);
  if (z < 0.95) return dist();
  for (const [cx, cy, a, bend, k] of [[-0.24, 0.0, -0.35, 0.4, 1.35], [0.34, 0.12, 0.5, -0.5, 1.1]]) {
    const u = ((x - cx) * cos(a) + (y - cy) * sin(a)) / k, v = ((y - cy) * cos(a) - (x - cx) * sin(a)) / k, b = u - bend * v * v * 0.6;
    add(slab(koi(b, v) * k, z, 1.0, 1.12, 0.03), 1);
    if (abs(b) < 0.11 && v > -0.26 && v < 0.24 && noise(b * 10 + cx * 9, v * 9, 1, 3) > 0.46) paint(koi(b, v), 2);
    paint(max(line(u, v, 0, -0.48, bend * 0.5, -0.66, 0.05), 1.0 - z), 4);
  }
  return dist();
}, { name: 'Zen Pond IV', defaults: { fish: '#f4efe8', spot: '#d8321f', foam: '#f6eef0' } });

// --- Nightcaps x Bro Caps: Egg Pilot ------------------------------------------------------------------------
// Eggface filling a flying helmet, between two rows of fat teeth; a phone on each ear and a button on top.

model('8bc59fc6', 'Nightcaps', 'ETF x Bro Caps - Egg Pilot', 'body face eye lip nose trim button pad', { face: 'body', eye: 'face', lip: 'face', nose: 'face', trim: 'body', button: 'trim', pad: 'body' }, (x, y, z) => {
  // It looks further up than its neighbours, so it leans back less: v up the face, n out of it.
  const ax = abs(x), Z = z - 0.7, v = y * 0.9 + Z * 0.435, n = Z * 0.9 - y * 0.435;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.3, 0, 1.36), n - 0.28, 0.2), 0);
  add(max(hypot(v + 0.02, n + 0.14) - 0.36, abs(ax - 0.87) - 0.14) - 0.04, 7);
  add(hypot(hypot(v + 0.02, n + 0.14) - 0.23, ax - 1.04) - 0.04, 0);
  if (n > -0.1) {
    carve(max(rect(x, v + 0.12, 0.7, 0.62, 0.32), 0.08 - n), 0.05, 0);
    visage(x * 0.86, v, n, 0.94, -0.14, 0.18, 1, 2, 3);
    add(egg(ax - 0.29, v + 0.04, n - 0.23, 0.15, 0.085, 0.07), 2);
    paint(ball(x, v + 0.23, n - 0.44, 0.1), 4);
    // Teeth above and below, and the brow band with its button.
    const lift = 0.2 * x * x;
    add(egg(every(x, 6, 0.215), v - 0.42 + lift, n - 0.28, 0.118, 0.14, 0.17), 5);
    add(egg(every(x, 6, 0.215), v + 0.68 - lift, n - 0.28, 0.118, 0.13, 0.17), 5);
    melt(smax(abs(v - 0.65 + lift) - 0.13, max(abs(n - 0.2) - 0.18, ax - 0.8), 0.1), 0.06, 0);
    add(ball(x, v - 0.78, n - 0.32, 0.14), 6);
    add(hypot(hypot(x, v - 0.78) - 0.17, n - 0.32) - 0.05, 0);
  }
  return dist();
}, { name: 'Egg Pilot', step: 0.8 });

// --- SodieCaps: Crescent Cap v2 -----------------------------------------------------------------------------------
// A plain cap with a fat moon on top, whose face looks at a star between its horns.

model('15e7bc46', 'SodieCaps', 'Crescent Cap v2', 'body moon mark', { mark: 'moon' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.01, 1.04), 0);
  if (z > 0.9) {
    const inner = disc(x + 0.15, y - 0.03, 0.36), moon = max(disc(x, y, 0.54), -inner);
    // Brow, nose, lips and chin along the inner edge.
    const face = min(moon, disc(x - 0.18, y - 0.16, 0.07, 0.09), poly(x, y, [0.25, 0.12, 0.04, -0.03, 0.23, -0.07]), disc(x - 0.17, y + 0.12, 0.07, 0.035), disc(x - 0.14, y + 0.2, 0.08, 0.05));
    add(smax(face, abs(z - 1.02) - 0.11, 0.1), 1);
    carve(egg(x - 0.26, y - 0.07, z - 1.14, 0.065, 0.035, 0.05), 0.02, 1);
    carve(max(abs(disc(x - 0.36, y + 0.05, 0.1, 0.17)) - 0.01, 1.09 - z, 0.36 - x), 0.02, 1);
    add(slab(star(x + 0.4, y - 0.38, 0.21, 0.52), z, 0.96, 1.14, 0.05), 2);
  }
  return dist();
}, { defaults: { moon: '#d8b46a' } });

// --- Bro Caps: Gamersets --------------------------------------------------------------------------------------------
// Caps with grip: a honeycomb of raised tiles, four to a row.

const honeycomb = (x, y, s) => {
  const w = s * 1.732, a = x - s * round(x / s), b = y - w * round(y / w);
  const c = x - s * (floor(x / s) + 0.5), d = y - w * (floor(y / w) + 0.5);
  const [u, v] = a * a + b * b < c * c + d * d ? [abs(a), abs(b)] : [abs(c), abs(d)];
  return s / 2 - max(u, u * 0.5 + v * 0.866);
};
model('6201e6eb', 'Bro Caps', 'Gamersets', 'body tile', { tile: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.06, 0.0, 0.98), 0);
  if (z > 0.85) add(smax(max(rect(x, y - 0.03, 0.73, 0.73, 0.12), 0.02 - honeycomb(x, y - 0.03, 0.36)), abs(z - 0.98) - 0.07, 0.04), 1);
  return dist();
});

// --- Glyco Caps: Drip v1 ------------------------------------------------------------------------------------------------
// Paint poured over the back edge, one thick run reaching the middle of the top.

model('70da993c', 'Glyco Caps', 'Drip v1', 'body trim', { trim: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0.03, 1.0), 0);
  if (z > 0.8) {
    const w = 0.08, run = smin(smin(rect(x, y - 0.64, 0.64, 0.14, 0.13), line(x, y, -0.52, 0.6, -0.5, 0.42, 0.12), w), smin(line(x, y, -0.2, 0.6, -0.18, 0.3, 0.1), smin(line(x, y, 0.12, 0.62, 0.13, -0.2, 0.105), line(x, y, 0.52, 0.6, 0.52, 0.42, 0.11), w), w), w);
    melt(smax(min(run, disc(x - 0.13, y + 0.24, 0.145, 0.2)), abs(z - 0.98) - 0.13, 0.14), 0.02, 1);
  }
  return dist();
});

// --- Hunger Work Studio: Meet Popsi-Skull ------------------------------------------------------------------------------------
// A skull carved from an ice lolly stick, drowning in what has melted off it. The round end of the stick is its bald head,
// with the skin creeping up it in a point; four long teeth over a screaming mouth, a loose lip, a tear, one hand held up.

/** Runs of goo: where along the side, how far down they start and end, how thick. */
const POPSI_RUN = [-0.62, 0.8, 0.3, 0.09, -0.27, 0.75, 0.62, 0.1, 0.08, 0.95, 0.4, 0.1, 0.42, 0.9, 0.7, 0.09, 0.7, 0.8, 0.36, 0.1];
const POPSI_LIP = [-0.25, -0.82, 0.48, 0.13, 0.02, -0.92, 0.44, 0.115, 0.3, -0.84, 0.42, 0.11, 0.46, -0.55, 0.42, 0.1, 0.44, -0.2, 0.44, 0.09];
const POPSI_FINGERS = [-0.99, -0.2, 0.42, -0.84, -0.03, 0.47, -0.65, -0.03, 0.51, -0.49, -0.18, 0.54, -0.5, -0.44, 0.57];
const popsiRuns = (a, z, d) => { let e = 9; for (let i = 0; i < 20; i += 4) { const r = POPSI_RUN[i + 3]; e = min(e, limb(a, d, z, POPSI_RUN[i], 0, POPSI_RUN[i + 1], POPSI_RUN[i], 0.02, POPSI_RUN[i + 2], r * 0.4, r)); } return e; };

model('45c1f5e4', 'Hunger Work Studio', 'Meet Popsi-Skull', 'body skull trunk eye tooth hand socket tear', { skull: 'body', tooth: 'trunk', hand: 'body', socket: 'skull', tear: 'skull' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, u = x - 0.03, au = abs(u);
  begin();
  add(wedge(x, y, z, 0.93, 0.18, 1.24, 0.42, 0.14), 0);
  if (dist() > 0.9) return dist() - 0.7;
  if (dist() < 0.12) swell(0.05 * (noise(x * 4, y * 4, z * 3, 9) - 0.45));
  // Lumps on the corners, runs down the sides and the back.
  if (dist() < 0.2) {
    const side = 1 - 0.056 * z;
    melt(min(ball(x - 0.78, y - 0.66, z - 1.2, 0.17), ball(x + 0.8, y - 0.6, z - 1.18, 0.19), ball(x - 0.86, y - 0.3, z - 1.04, 0.13), ball(x + 0.44, y - 0.8, z - 1.2, 0.12)), 0.08, 0);
    if (abs(x) > 0.8) melt(popsiRuns(x > 0 ? y : 0.1 - y, z, abs(x) - side), 0.03, 0);
    if (y > 0.8) melt(popsiRuns(x, z, y - side - 0.03), 0.03, 0);
  }
  // The stick, with its grain.
  const s = rect(u, v - 0.7, 0.51, 0.54, 0.5);
  if (s < 0.3) add(slab(s, n, 0.1, 0.35, 0.05) + (n > 0.26 && s < -0.04 ? 0.022 * noise(u * 14, v * 1.8, 2, 8) : 0), 2);
  if (n > 0) {
    if (v > -0.45) {
      // Skin over the forehead, its edge drawn up to a point in the middle.
      const edge = 0.52 + 0.3 * max(0, 1 - au / 0.26) ** 1.6 + 0.9 * max(0, au - 0.27) ** 2;
      melt(smax(egg(u, v - 0.18, n - 0.14, 0.78, 0.6, 0.36), v - edge, 0.03), 0.03, 1);
      melt(limb(au, v, n, 0.08, 0.38, 0.47, 0.54, 0.4, 0.37, 0.07, 0.07), 0.14, 1);
      melt(tube(au, v, n, [0.16, 0.02, 0.49, 0.05, 0.36, -0.03, 0.47, 0.06, 0.6, 0.1, 0.36, 0.05]), 0.12, 1);
      melt(limb(u, v, n, 0, 0.26, 0.48, 0, 0.0, 0.52, 0.06, 0.09), 0.12, 1);
      if (dist() < 0.05) paint(min(rect(u, v - 0.12, 0.62, 0.46, 0.3), rect(u, v + 0.3, 0.38, 0.2, 0.1)), 1);
      // The left eye sleepy, the right one wide open.
      const e = hypot(au - 0.36, (v - 0.17) * (u < 0 ? 1.25 : 1));
      carve(max(e - 0.14, 0.38 - n), 0.04, 6);
      add(ball(au - 0.36, v - 0.16, n - 0.41, 0.088), 3);
      if (u < 0) melt(limb(u, v, n, -0.5, 0.27, 0.45, -0.24, 0.29, 0.5, 0.05), 0.03, 1);
      carve(egg(au - 0.08, v - 0.03, n - 0.56, 0.045, 0.05, 0.1), 0.02, 6);
    }
    // Screaming mouth, lips loose around it, four long teeth over it.
    if (v < 0.1) {
      melt(tube(-u, v, n, [0.34, -0.7, 0.42, 0.08, 0.42, -0.4, 0.46, 0.08, 0.36, -0.14, 0.5, 0.06]), 0.07, 0);
      carve(smax(rect(u, v + 0.5, 0.33, 0.36, 0.14), 0.28 - n, 0.08), 0.05, 0);
      melt(tube(u, v, n, POPSI_LIP), 0.05, 0);
      const t = every(u, 4, 0.155), fan = 0.16 + 0.35 * u * u;
      add(box(t - 0.1 * (u - t) * -(v + 0.3), v + fan + 0.17, n - 0.5 + 0.3 * u * u, 0.076, 0.19, 0.11, 0.07), 4);
      melt(tube(au, v, n, [0, -0.1, 0.55, 0.06, 0.2, -0.13, 0.54, 0.06, 0.38, -0.26, 0.48, 0.05]), 0.04, 1);
    }
    add(limb(u, v, n, -0.14, 0.06, 0.58, -0.3, -0.05, 0.58, 0.03, 0.07), 7);
    // The hand, palm to the front.
    if (x < -0.3 && v < 0.2) {
      add(egg(x + 0.76, v + 0.52, n - 0.42, 0.25, 0.25, 0.18), 5);
      melt(limb(x, v, n, -0.8, -0.72, 0.32, -0.82, -0.95, 0.22, 0.14, 0.12), 0.08, 0);
      for (let i = 0; i < 15; i += 3) {
        const a = POPSI_FINGERS[i], b = POPSI_FINGERS[i + 1], c = POPSI_FINGERS[i + 2];
        add(min(limb(x, v, n, a * 0.6 - 0.31, -0.42, 0.46, a, b, c, 0.09, 0.095), ball(x - a, v - b, n - c, 0.115)), 5);
      }
      melt(egg(x + 0.8, v + 0.6, n - 0.54, 0.16, 0.1, 0.09), 0.05, 5);
    }
    // A fold and drops at the right.
    if (x > 0.5) {
      melt(tube(x, v, n, [0.76, 0.5, 0.36, 0.1, 0.7, 0.0, 0.4, 0.07, 0.72, -0.5, 0.38, 0.05]), 0.08, 0);
      melt(limb(x, v, n, 0.86, 0.1, 0.38, 0.84, -0.2, 0.44, 0.04, 0.095), 0.04, 0);
      melt(limb(x, v, n, 0.8, -0.4, 0.4, 0.78, -0.7, 0.44, 0.04, 0.1), 0.04, 0);
    }
  }
  return dist();
}, { step: 0.65, defaults: { trunk: '#d8c49c', eye: '#22202a' } });

// --- Win Keys: Goobear --------------------------------------------------------------------------------------------------------
// A bear's head, square as a brick: one eye popping, the other drowned in something thick poured over the top.

model('a6aedd84', 'Win Keys', 'Goobear', 'body fur snout nose eye ear tooth', { fur: 'body', snout: 'fur', ear: 'fur' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.7, v = y * CF + Z * SF, n = Z * CF - y * SF;
  begin();
  const head = smax(cap(x, y, z, 0.95, 0.3, 0, 1.45), n - 0.5, 0.3);
  add(head - 0.014 * strands(x, v, -0.4, 30), 1);
  // Ears curl forward on the corners.
  const e = hypot(ax - 0.76, v - 0.9);
  add(smax(e - 0.21, abs(n - 0.16) - 0.12, 0.08), 5);
  add(hypot(e - 0.18, n - 0.26) - 0.07, 1);
  if (n > -0.2) {
    carve(egg(x + 0.38, v - 0.02, n - 0.64, 0.3, 0.26, 0.24), 0.05, 1);
    add(ball(x + 0.38, v + 0.02, n - 0.48, 0.25), 4);
  }
  // Goo: over the brow, one run by the cheek and long ones where the other eye was.
  const run = (at, w, d) => d * max(0, 1 - ((x - at) / w) ** 2);
  const lip = 0.26 - 0.5 * max(0, y) - 0.36 * clamp((x + 0.06) * 4) - run(-0.86, 0.13, 0.4) - run(0.02, 0.13, 0.2) - run(0.42, 0.13, 0.16) - run(0.72, 0.17, 0.46);
  add(smax(head - 0.085 - 0.03 * noise(x * 4, y * 4, z * 4, 2), (lip - v) * 0.55, 0.12), 0);
  if (n > 0) {
    add(tube(x, v, n, [-0.74, 0.2, 0.42, 0.08, -0.38, 0.31, 0.56, 0.11, -0.04, 0.2, 0.58, 0.09]), 0);
    melt(limb(x, v, n, 0.36, 0.3, 0.5, 0.44, 0.02, 0.56, 0.1, 0.14), 0.05, 0);
    // Muzzle.
    add(egg(x - 0.02, v + 0.62, n - 0.44, 0.54, 0.4, 0.42) - 0.014 * noise(x * 9, v * 9, n * 9, 3), 2);
    melt(egg(x - 0.02, v + 0.98, n - 0.4, 0.32, 0.14, 0.26), 0.04, 2);
    add(egg(x - 0.02, v + 0.42, n - 0.82, 0.24, 0.16, 0.13), 3);
    carve(max(abs(x - 0.02) - 0.016, abs(v + 0.7) - 0.12, 0.6 - n), 0.02, 2);
    add(limb(x, v, n, -0.32, -0.8, 0.66, -0.33, -1.0, 0.64, 0.065, 0.015), 6);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { nose: '#241d22', eye: '#eceae2', tooth: '#f0e8d0' } });

// --- Dreadkeys: Takeover -----------------------------------------------------------------------------------------------------------
// Hypnotised, melting and mid-scream: a skull as big as the cap, jaw hanging over the front edge, lumps of rot behind.

model('a38a7047', 'Dreadkeys', 'Takeover', 'body skull eye gum tooth mouth lip', { skull: 'body', eye: 'body', gum: 'body', lip: 'body', tooth: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.06, 0.26, 0.2) - 0.13 * (noise(x * 4, y * 4, z * 4, 6) - 0.45), 0);
  if (n > -0.35) {
    // Forehead, cheeks and a jaw like a horseshoe.
    add(egg(x, v - 0.3, n - 0.02, 0.98, 0.64, 0.62), 1);
    melt(egg(x, v + 0.04, n - 0.16, 0.78, 0.36, 0.5), 0.08, 1);
    melt(tube(ax, v, n, [0.72, -0.06, 0.26, 0.17, 0.7, -0.6, 0.34, 0.16, 0.4, -0.92, 0.46, 0.17, 0, -0.96, 0.5, 0.17]), 0.08, 1);
    carve(egg(x, v + 0.54, n - 0.66, 0.6, 0.38, 0.58), 0.04, 5);
    add(egg(x, v + 0.72, n - 0.36, 0.3, 0.2, 0.17), 6);
    // Spiral eyes in deep sockets.
    carve(egg(ax - 0.45, v - 0.46, n - 0.72, 0.38, 0.35, 0.2), 0.04, 2);
    add(coil(ax - 0.45, v - 0.46, n - 0.52, 0.3, 1.75, 0.08), 2);
    carve(down(poly(ax, v, [0, 0.36, 0.13, 0.12, 0.05, 0.06, 0, 0.13]), n, 0.5), 0.03, 5);
    // Goo running out from under them.
    add(tube(ax, v, n, [0.24, 0.16, 0.64, 0.05, 0.46, 0.1, 0.61, 0.08, 0.76, 0.2, 0.44, 0.07]), 3);
    add(limb(ax, v, n, 0.66, 0.1, 0.52, 0.72, -0.28, 0.42, 0.06, 0.09), 3);
    add(limb(ax, v, n, 0.42, 0.06, 0.62, 0.46, -0.08, 0.6, 0.06, 0.075), 3);
    // Two arcs of teeth.
    const e = every(x, 6, 0.19), j = (x - e) / 0.19;
    add(egg(e, v + 0.17 + 0.026 * j * j, n - 0.66 + 0.024 * j * j, 0.09, 0.15, 0.11), 4);
    add(egg(e, v + 0.84 - 0.034 * j * j, n - 0.62 + 0.024 * j * j, 0.09, 0.13, 0.11), 4);
  }
  return max(dist(), -z);
}, { step: 0.75, defaults: { mouth: '#3a1620' } });

// --- Fraktal Kaps: Mortem -------------------------------------------------------------------------------------------------------------
// Skull and crossbones under a clear shell.

model('a44f66d3', 'Fraktal Kaps', 'Mortem (Cherry)', 'body floor skull socket', { floor: 'body', socket: 'floor' }, (x, y, z) => {
  const ax = abs(x), v = y - 0.04;
  begin();
  add(cap(x, y, z, 0.76, 0.06, 0.03, 1.0), 0);
  if (z > 0.86) {
    paint(rect(x, v, 0.63, 0.63, 0.1), 1);
    // Bones behind, each with two knuckles.
    add(limb(ax, v, z, 0.2, 0.18, 1.0, 0.44, 0.38, 1.0, 0.055), 2);
    add(limb(ax, v, z, 0.14, -0.2, 1.0, 0.4, -0.42, 1.0, 0.055), 2);
    add(min(ball(ax - 0.46, v - 0.47, z - 1.01, 0.08), ball(ax - 0.54, v - 0.37, z - 1.01, 0.08), ball(ax - 0.42, v + 0.51, z - 1.01, 0.08), ball(ax - 0.51, v + 0.41, z - 1.01, 0.08)), 2);
    bones(x, v, z, 0.66, 0, 0.08, 1.02, 2, 3);
  }
  return dist();
}, { name: 'Mortem', defaults: { skull: '#ece8dc' } });

// --- KeyForge: Orochi --------------------------------------------------------------------------------------------------------------------
// A lion dragon's face from ear to ear, on a mane of leaves that falls down all four sides.

/** A ring of n pointed leaves lying outwards from radius R at height z0, tipped down by `fall`. (a, q) is the place seen from above. */
const petals = (a, q, z, n, R, z0, fall, phase) => {
  const s = (2 * PI) / n;
  a += phase;
  a -= s * round(a / s);
  const u = q * sin(a), r = q * cos(a) - R, h = z - z0;
  const p = r * cos(fall) - h * sin(fall), k = r * sin(fall) + h * cos(fall), w = (2.7 / n) * clamp(1 - p / 0.36, 0.1, 1);
  return max(egg(u, p, k, 0.18, 0.34, 0.1), (abs(u) - w) * 0.8) + 0.02 * max(0, 1 - abs(u) / 0.03);
};

model('dbecd780', 'KeyForge', 'Orochi', 'body mane horn eye snout fang', { mane: 'body', horn: 'body', snout: 'body', fang: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.66, v = y * 0.825 + Z * 0.565, n = Z * 0.825 - y * 0.565;
  begin();
  add(smax(cap(x, y, z, 0.82, 0.2, 0, 1.06), n - 0.3, 0.2), 0);
  if (dist() > 0.75) return dist() - 0.5;
  const a = atan2(y, x), q = square(x, y);
  if (z < 0.62) add(petals(a, q, z, 22, 0.86, 0.3, 1.1, 0.1), 1);
  if (z < 0.95) add(petals(a, q, z, 22, 0.84, 0.56, 0.9, 0.25), 1);
  add(petals(a, q, z, 21, 0.76, 0.8, 0.6, 0.1), 1);
  if (y > 0) add(petals(a, q, z, 17, 0.62, 1.0, 0.2, 0.3), 1);
  if (n > 0) {
    // Skull, brow plates and the bridge of the nose.
    add(egg(x, v - 0.16, n - 0.08, 0.66, 0.76, 0.44), 0);
    melt(egg(x, v - 0.68, n - 0.2, 0.36, 0.26, 0.24), 0.05, 0);
    melt(egg(ax - 0.27, v - 0.5, n - 0.34, 0.24, 0.16, 0.18), 0.04, 0);
    melt(limb(x, v, n, 0, 0.3, 0.46, 0, 0.04, 0.66, 0.12, 0.15), 0.06, 0);
    // Muzzle, mouth and chin.
    melt(egg(x, v + 0.22, n - 0.42, 0.5, 0.31, 0.38), 0.07, 4);
    melt(egg(x, v + 0.66, n - 0.36, 0.33, 0.15, 0.3), 0.04, 4);
    if (dist() < 0.06) swell(0.02 * noise(x * 15, v * 15, n * 15, 4));
    carve(egg(x, v + 0.51, n - 0.7, 0.29, 0.08, 0.26), 0.03, 4);
    add(egg(every(x, 5, 0.09), v + 0.47, n - 0.66, 0.042, 0.06, 0.05), 5);
    melt(egg(x, v + 0.05, n - 0.76, 0.15, 0.14, 0.14), 0.03, 4);
    melt(egg(ax - 0.15, v + 0.12, n - 0.73, 0.11, 0.08, 0.1), 0.03, 4);
    add(limb(ax, v, n, 0.3, -0.4, 0.68, 0.32, -0.74, 0.7, 0.075, 0.015), 5);
    carve(egg(ax - 0.33, v - 0.12, n - 0.6, 0.17, 0.11, 0.14), 0.04, 0);
    add(egg(ax - 0.33, v - 0.12 - 0.25 * (ax - 0.33), n - 0.48, 0.15, 0.085, 0.09), 3);
    // Tufted eyebrows, each a fan of four.
    for (let i = 0; i < 4; i++) add(limb(ax, v, n, 0.17 + 0.11 * i, 0.27 + 0.02 * i, 0.56 - 0.03 * i, 0.13 + 0.16 * i, 0.44, 0.58 - 0.06 * i, 0.075, 0.045), 2);
    // Ears on the corners, stubs before them, and whiskers that curl up.
    add(limb(ax, v, n, 0.6, 0.66, 0.1, 0.86, 1.06, 0.12, 0.18, 0.03), 2);
    add(limb(ax, v, n, 0.52, 0.56, 0.3, 0.6, 0.68, 0.44, 0.1, 0.07), 2);
    add(tube(ax, v, n, [0.2, -0.14, 0.66, 0.045, 0.46, -0.18, 0.56, 0.04, 0.7, -0.02, 0.4, 0.035, 0.74, 0.3, 0.32, 0.03, 0.8, 0.52, 0.26, 0.02]), 2);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#e8c83c' } });

// --- Rath: Polirath --------------------------------------------------------------------------------------------------------------------------
// A frog in a foul mood: two boulders of brow, and a whirlpool of a belly that runs down to the desk.

model('69f56d91', 'Rath', 'Polirath', 'body belly stripe eye pupil', { belly: 'body', stripe: 'belly', eye: 'belly' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.34, 1.12, 0.38, 0.25), 0);
  if (n > -0.3) {
    melt(egg(ax - 0.56, v - 0.52, n - 0.14, 0.36, 0.36, 0.38), 0.25, 0);
    // Eyes cut off by the slanting lids.
    add(egg(ax - 0.52, v - 0.09, n - 0.32, 0.29, 0.22, 0.17), 3);
    paint(egg(ax - 0.46, v - 0.04, n - 0.48, 0.12, 0.13, 0.12), 4);
    melt(limb(ax, v, n, 0.12, 0.05, 0.4, 0.86, 0.48, 0.32, 0.08, 0.17), 0.06, 0);
    melt(egg(ax - 0.07, v + 0.04, n - 0.42, 0.07, 0.05, 0.05), 0.05, 0);
    // The belly plate: an arch, bent over the front edge, with a spiral that starts near the bottom.
    const plate = smax(smax(rect(x, v + 0.95, 0.82, 0.82, 0.5), 0.16 - n, 0.06), smax(n - 0.54, -1.06 - y, 0.16), 0.12);
    add(plate, 1);
    add(max(plate - 0.03, coil(x, v + 0.8, 0, 0.66, 2.4, 0.07, 0.25)), 2);
  }
  return max(dist(), -z);
}, { step: 0.8, defaults: { pupil: '#17161b' } });

// --- Alpha Keycaps: Devoura -------------------------------------------------------------------------------------------------------------------------
// A horned owl from above, frowning: heavy ribbed brows, fans of bristles round the eyes, long feathers falling away from the beak.

model('5e61ebd7', 'Alpha Keycaps', 'Devoura', 'body brow eye beak ring wing', { brow: 'body', beak: 'brow', ring: 'body', wing: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.18, 0, 1.04), 0);
  if (dist() < 0.12) {
    const r = hypot(ax - 0.4, y - 0.04), X = unrollX(x, z), Y = unrollY(y, z), q = hypot(X, Y), a = atan2(X, 0.1 - Y), g = a * 4.6 + 0.3 * sin(q * 5), fold = abs(sin(g * PI)), tip = q / 0.52 + 0.45 * (floor(g) & 1) + 0.25 * (1 - fold);
    if (y > 0.16 + 0.5 * ax && z > 0.7) swell(0.04 * scales(x, -y, 0.15, 0.12));
    else if (r < 0.5 && z > 0.8) swell(0.024 * sin(atan2(y - 0.04, ax - 0.4) * 20) + 0.06 * (r - 0.2));
    else swell(0.05 * (tip - floor(tip)) + 0.05 * fold);
  }
  if (z > 0.75) {
    paint(disc(ax - 0.44, y - 0.06, 0.4, 0.36), 4);
    carve(egg(ax - 0.41, y - 0.04, z - 1.2, 0.28, 0.22, 0.2), 0.04, 4);
    add(egg(ax - 0.4, y - 0.02, z - 1.0, 0.22, 0.17, 0.13), 2);
    // Pale feathers either side of the beak.
    for (const [ex, ey] of [[0.09, -0.66], [0.27, -0.6], [0.43, -0.48]]) melt(limb(ax, y, z, 0.07, -0.06, 1.1, ex, ey, 1.04, 0.05, 0.078), 0.02, 5);
    add(limb(x, y, z, 0, 0.06, 1.18, 0, -0.2, 1.16, 0.09, 0.035), 3);
    // Brows: a smooth root at the beak, then ribbed horns sweeping up and back.
    melt(tube(ax, y, z, [0.02, 0.1, 1.14, 0.08, 0.36, 0.18, 1.17, 0.11, 0.62, 0.36, 1.12, 0.1, 0.74, 0.6, 1.06, 0.06]), 0.04, 0);
    const t = ax * 0.75 + y * 0.66;
    add(tube(ax, y, z, [0.22, 0.24, 1.2, 0.08, 0.4, 0.34, 1.24, 0.12, 0.58, 0.52, 1.2, 0.12, 0.63, 0.72, 1.15, 0.1, 0.56, 0.84, 1.1, 0.06]) - 0.016 * sin(t * 44), 1);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#23212a' } });

// --- DELLA KEY: Hammy ------------------------------------------------------------------------------------------------------------------------------------
// A piglet in a woolly suit, wearing a bib: one soft lump of wool with a wide face let into the middle.

model('7ed3129', 'DELLA KEY', '3. Hammy', 'body face ear eye nose cheek bow hand button', { ear: 'cheek', bow: 'cheek', button: 'bow', hand: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.42, 1.16, 0.4, 0.35), 0);
  melt(egg(x, v - 0.04, n, 0.94, 0.92, 0.56), 0.14, 0);
  // Wool: soft lumps, with two rows of curls for a fringe.
  if (dist() < 0.12 && v > 0.3) swell(0.035 * sin(x * 9) * sin(v * 9 + 1));
  if (n > 0) {
    triEar(ax, v, n, 0.7, 0.74, 0.22, 0, 2, 0.75);
    const pane = smax(disc(x, v - 0.1, 0.75, 0.53), v - 0.3, 0.1);
    carve(max(pane, 0.1 - n), 0.08, 0);
    add(max(egg(x, v - 0.02, n - 0.02, 1.0, 0.8, 0.5), pane - 0.01), 1);
    melt(egg(every(x, 4, 0.33), v - 0.47 + 0.14 * x * x, n - 0.34, 0.2, 0.17, 0.18), 0.12, 0);
    melt(egg(every(x, 3, 0.36), v - 0.7 + 0.1 * x * x, n - 0.26, 0.22, 0.18, 0.17), 0.12, 0);
    add(egg(ax - 0.31, v + 0.04, n - 0.47, 0.066, 0.092, 0.06), 3);
    add(egg(x, v + 0.15, n - 0.54, 0.185, 0.135, 0.11), 4);
    carve(egg(ax - 0.065, v + 0.15, n - 0.655, 0.036, 0.052, 0.05), 0.01, 4);
    add(egg(ax - 0.58, v + 0.16, n - 0.38, 0.13, 0.16, 0.11), 5);
    // Scalloped bib with a bun on it, held in two trotters.
    add(slab(disc(x, v + 0.68, 0.42, 0.2) - 0.03 * abs(sin(atan2((v + 0.68) * 1.8, x) * 6)), n, 0.2, 0.56, 0.07), 6);
    add(egg(x, v + 0.67, n - 0.56, 0.16, 0.1, 0.07), 8);
    add(egg(ax - 0.56, v + 0.65, n - 0.46, 0.18, 0.13, 0.15), 7);
  }
  add(slab(star(x, z - 0.24, 0.13, 0.5), -y, 0.8, 1.07, 0.03), 8);
  return dist();
}, { name: 'Hammy', defaults: { face: '#fbe6dc', eye: '#2c2024', nose: '#f0889c', cheek: '#f4909c' } });
