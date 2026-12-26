// Sculpts modelled by eye from archive photos, like those in models14.js. The 200
// of this set are in models20.js to models23.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, visage, hood, paw, strands, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models19.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// A plain blank. tx, ty: half-widths of the top. h: height of the middle. tip: how much the back edge stands higher.
// lean: how far back the top sits. bow: how much the walls bulge. dish: depth of the scoop, a trough (bowl 0) or a bowl (1).
const royalBlankBody = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish, bowl) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + (corner - 0.08) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  const u = x / tx, v = w / ty, roof = z - h - tip * w + dish * (1 - min(1, u * u + bowl * v * v));
  return smax(smax(side, roof * 0.97, edge), -z, 0.04);
};

// --- Latrialum: Flakes: Royal (Gold) ------------------------------------------------------------
// A tall blank with crisp edges. Leaves of real gold lie along the back of the top, over inked resin.

const royalLeaf = (x, y) => {
  const n = noise(x * 4.5, y * 5.5, 1, 4) * 0.5 + noise(x * 12, y * 12, 2, 8) * 0.5;
  return 0.78 - 0.4 * smooth(-0.15, 0.6, y - 0.2 * x) - n;
};

model('ff52e2d6', 'Latrialum', 'Flakes: Royal (Gold)', 'body gold', {}, (x, y, z) => {
  begin();
  add(royalBlankBody(x, y, z, 0.68, 0.72, 1.18, 0.05, 0.05, 0.12, 0.14, 0.07, 0.05, 0), 0);
  if (z > 1.0 && dist() < 0.05) {
    const d = max(royalLeaf(x, y), rect(x, y - 0.05, 0.65, 0.68, 0.1));
    if (d < 0) { swell(0.03 * noise(x * 11, y * 11, 3, 6)); paint(-1, 1); }
  }
  return dist();
}, { step: 0.75, defaults: { gold: { c: ['#a8701c', '#e8b23c', '#ffe28a'], mix: 'marble', scale: 5 } } });

// --- LazyCaps: Cherry Blanks --------------------------------------------------------------------
// A low blank cast in two layers: a thick top slab, a thin seam, and the skirt below.

model('9ce834c8', 'LazyCaps', 'Cherry Blanks', 'body top line', { top: 'body', line: 'top' }, (x, y, z) => {
  const low = z - 0.66 - 0.1 * y;
  begin();
  add(royalBlankBody(x, y, z, 0.66, 0.76, 0.95, 0.1, 0.06, 0.05, 0.2, 0.08, 0.06, 0), 0);
  if (dist() < 0.05) { if (low > 0) swell(0.014); else if (low > -0.09) swell(0.007); }
  paint(-low, 1);
  paint(abs(low + 0.045) - 0.045, 2);
  return dist();
}, { step: 0.7 });

// --- Hellbent Caps: très blank ------------------------------------------------------------------
// Three balloons lying on a blank, two behind and one in front, with a string trailing down the front.

const tresString = [0.03, -0.56, 1.05, 0.06, 0.02, -0.7, 0.98, 0.075, -0.16, -0.78, 0.8, 0.075, -0.26, -0.86, 0.55, 0.075, -0.19, -0.93, 0.32, 0.075, 0.0, -0.98, 0.16, 0.075, 0.27, -1.0, 0.09, 0.07];

model('8df450a5', 'Hellbent Caps', 'très blank', 'body left right front string', { left: 'body', right: 'left', front: 'left', string: 'front' }, (x, y, z) => {
  begin();
  add(royalBlankBody(x, y, z, 0.68, 0.7, 1.06, 0, 0.04, 0.04, 0.12, 0.09, 0.02, 0), 0);
  add(tube(x, y, z, tresString), 4);
  if (z > 0.85) {
    add(egg(x + 0.33, y - 0.42, z - 1.08, 0.31, 0.3, 0.2), 1);
    add(egg(x - 0.35, y - 0.38, z - 1.08, 0.3, 0.32, 0.2), 2);
    add(egg(x + 0.02, y + 0.2, z - 1.1, 0.35, 0.36, 0.24), 3);
    melt(limb(x, y, z, 0, -0.42, 1.12, 0.03, -0.62, 1.07, 0.13, 0.05), 0.1, 3);
  }
  return dist();
}, { step: 0.7 });

// --- Hunger Work Studio: Synth Blanks -----------------------------------------------------------
// A low, flat-topped blank with round corners, cast as a slab, a seam and a skirt. Faces are cast into the slab.

model('935170ab', 'Hunger Work Studio', 'Synth Blanks', 'body top line', { top: 'body', line: 'top' }, (x, y, z) => {
  const low = z - 0.66 - 0.05 * y;
  begin();
  add(royalBlankBody(x, y, z, 0.68, 0.78, 0.94, 0.05, 0.05, 0, 0.2, 0.1, 0.02, 0), 0);
  if (dist() < 0.05) { if (low > 0) swell(0.02); else if (low > -0.11) swell(0.012); }
  paint(-low, 1);
  paint(abs(low + 0.055) - 0.055, 2);
  return dist();
}, { step: 0.7 });

// --- Phage Caps: Hex Blank ----------------------------------------------------------------------
// A tall blank with a scooped top. A one-line hexagram stands up from the upper half.

const phageHexLine = [0, 0.47, -0.41, -0.22, 0.41, 0.22, 0, -0.47, -0.41, 0.22, 0.41, -0.22, 0, 0.47];

model('21c348ad', 'Phage Caps', 'Hex Blank', 'body hex', { hex: 'body' }, (x, y, z) => {
  begin();
  add(royalBlankBody(x, y, z, 0.66, 0.68, 1.12, 0.1, 0.08, 0.1, 0.16, 0.09, 0.08, 0), 0);
  if (z > 0.9) {
    const v = y - 0.18; let d = 9;
    for (let i = 2; i < phageHexLine.length; i += 2) d = min(d, line(x, v, phageHexLine[i - 2], phageHexLine[i - 1], phageHexLine[i], phageHexLine[i + 1], 0.045));
    raise(d, 0.07, 1, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- Frumpzkeys: Cherry Blank v7 ----------------------------------------------------------------
// A crisp Cherry blank with a square top. Pictures and splatter are cast under a clear skin.

model('5006125a', 'Frumpzkeys', 'Cherry Blank v7', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(royalBlankBody(x, y, z, 0.69, 0.76, 0.98, 0.1, 0.05, 0.04, 0.12, 0.05, 0.05, 0), 0);
  paint(max(rect(x, y - 0.05, 0.665, 0.735, 0.1), 0.86 + 0.1 * y - z), 1);
  return dist();
}, { step: 0.75 });

// --- PrimeCaps: SA Blanks -----------------------------------------------------------------------
// A tall SA blank with bowed walls and a round dish, cast in long ribbons of color.

model('fd5ab9a5', 'PrimeCaps', 'SA Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(royalBlankBody(x, y, z, 0.6, 0.6, 1.42, 0.02, 0.02, 0.52, 0.14, 0.05, 0.08, 1), 0);
  return dist();
}, { step: 0.75 });

// --- Tokkipee: Esc / Ctrl / WASD / Fn (Topre) ----------------------------------------------------
// A soft-edged Topre blank in milky resin. The round stem shows through the top; a small star sits low on the front, by the right corner.

const tokkiStar = [0, 0.13, -0.035, 0.045, -0.125, 0.04, -0.055, -0.02, -0.08, -0.105, 0, -0.055, 0.08, -0.105, 0.055, -0.02, 0.125, 0.04, 0.035, 0.045];

model('115586f8', 'Tokkipee', 'Esc / Ctrl / WASD / Fn (Topre)', 'body stem star', { stem: 'body', star: 'body' }, (x, y, z) => {
  begin();
  add(royalBlankBody(x, y, z, 0.66, 0.68, 1.04, 0.08, 0.07, 0.04, 0.18, 0.12, 0.08, 0), 0);
  if (z > 0.85) paint(abs(hypot(x, y - 0.06) - 0.3) - 0.04, 1);
  if (y < -0.5) raise(poly((x - 0.6) * 0.95, (z - 0.24) * 0.95, tokkiStar) / 0.95 - 0.01, 0.03, 2, 0.02);
  return dist();
}, { step: 0.7 });

// --- KBK-KWK: Blanks ----------------------------------------------------------------------------
// A low blank with a deep trough and soft edges, and the maker's skull pressed faintly into the front, low down.

const kbkSkull = (x, w) => {
  const ax = abs(x), d = smin(disc(x, w - 0.07, 0.23, 0.19), rect(x, w + 0.15, 0.15, 0.1, 0.04), 0.06);
  return max(d, -disc(ax - 0.1, w - 0.04, 0.065, 0.06), -rect(x, w + 0.2, 0.03, 0.08, 0.02));
};

model('3462c397', 'KBK-KWK', 'Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(royalBlankBody(x, y, z, 0.68, 0.7, 0.96, 0.05, 0.04, 0, 0.14, 0.08, 0.1, 0), 0);
  if (y < -0.5 && z < 0.75) sink(kbkSkull(x, z - 0.36), 0.03, 0, 0.025);
  paint(0.56 - z, 1);
  return dist();
}, { step: 0.7 });

// --- Latrialum: Flakes: Blank -------------------------------------------------------------------
// The tall Flakes blank on its own: a glossy inked top framed by the paler resin of the walls.

model('ab4526ed', 'Latrialum', 'Flakes: Blank', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(royalBlankBody(x, y, z, 0.68, 0.72, 1.18, 0.05, 0.05, 0.12, 0.14, 0.07, 0.05, 0), 0);
  paint(max(rect(x, y - 0.05, 0.63, 0.67, 0.13), 1.05 - z), 1);
  return dist();
}, { step: 0.75 });

// --- PrimeCaps: Cherry Blanks -----------------------------------------------------------------------
// A low plain key with crisp edges, cast to be looked into.

model('7ff8b5bf', 'PrimeCaps', 'Cherry Blanks', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.03, 0.06, 0.95), 0);
  return dist();
}, { step: 0.8 });

// --- Stupid Fruit: Blanks ---------------------------------------------------------------------------
// A plain soft key, there to be painted on.

model('2c62c6b1', 'Stupid Fruit', 'Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.71, 0.1, 0.04, 1.1), 0);
  paint(max(rect(x, y - 0.04, 0.68, 0.68, 0.14), 0.98 - z), 1);
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Cherry Blank v3 --------------------------------------------------------------------
// A low plain key whose top is cast on its own, like a lid with a sharp edge and a scoop in it.

model('576bd643', 'Frumpzkeys', 'Cherry Blank v3', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.75, 0.04, 0.08, 1.0), 0);
  paint(0.76 - z, 1);
  return dist();
}, { step: 0.8 });

// --- Gothcaps: Lucifer ------------------------------------------------------------------------------
// The sigil of Lucifer, standing up from a plain key.

const luciferSide = [-0.57, 0.62, 0, -0.18, 0.18, -0.41, 0.28, -0.47, 0.41, -0.44, 0.48, -0.32];

model('b71802cd', 'Gothcaps', 'Lucifer', 'body top seal', { top: 'body', seal: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.73, 0.08, 0.02, 1.08), 0);
  if (z > 0.8) {
    const w = y - 0.02, r = 0.034;
    paint(max(rect(x, w, 0.7, 0.7, 0.14), 0.98 - z), 1);
    let d = min(line(x, w, -0.57, 0.62, 0.57, 0.62, r), line(x, w, -0.57, 0.62, 0.38, 0.0, r), line(x, w, 0.57, 0.62, -0.38, 0.0, r));
    // The sides of the triangle cross, carry on down and curl up at the ends.
    for (let i = 0; i < 10; i += 2) d = min(d, line(x, w, luciferSide[i], luciferSide[i + 1], luciferSide[i + 2], luciferSide[i + 3], r), line(-x, w, luciferSide[i], luciferSide[i + 1], luciferSide[i + 2], luciferSide[i + 3], r));
    d = min(d, line(abs(x), w, 0.27, -0.23, 0, -0.66, r));
    add(slab(d, z, 0.94, 1.14, 0.02), 2);
  }
  return dist();
}, { step: 0.7 });

// --- Dollartacos: Blesk -----------------------------------------------------------------------------
// A puffy bolt of lightning, round as a pillow, lying on a plain key with steep walls.

const bleskBolt = [-0.24, 0.46, 0.13, 0.5, 0.09, 0.19, 0.31, 0.08, -0.2, -0.52, -0.09, -0.13, -0.3, -0.05];

model('5319f223', 'Dollartacos', 'Blesk', 'body top bolt', { top: 'body', bolt: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0.03, 1.08), 0);
  paint(0.66 - z, 1);
  if (z > 0.8) {
    // Swollen towards the middle, with no hard edge anywhere.
    const w = y - 0.04, d = poly(x, w, bleskBolt) - 0.065;
    melt(smax(d, z - 1.1 - 0.17 * sqrt(smooth(0.03, -0.17, d)), 0.12), 0.02, 2);
  }
  return dist();
}, { step: 0.7 });

// --- LAZERCAPS: The Gatekeeper ----------------------------------------------------------------------
// A stern old face made of plates that covers the whole top: a crested helmet, eyes under a hard brow, and a beard
// like folded planks down to the front edge.

const gatekeeperCheek = [0.62, 0.5, 0.62, 0.28, 0.44, 0.1, 0.62, -0.02, 0.62, -0.14, 0.14, 0.05, 0, -0.06, 0, 0.5];

const gatekeeperHole = [0.54, 0.42, 0.09, 0.37, 0.08, 0.13, 0.17, 0.19, 0.27, 0.05, 0.42, 0.03, 0.35, 0.13, 0.54, 0.32];

const gatekeeperEye = [0.54, 0.42, 0.09, 0.38, 0.32, 0.25];

const gatekeeperBeard = [0.63, -0.14, 0.14, 0.05, 0, -0.06, 0, -0.56, 0.21, -0.75, 0.33, -0.76, 0.37, -0.65, 0.64, -0.62];

const gatekeeperCrest = [0, 0.32, 0.23, 0.6, 0.18, 0.74, 0, 0.74];

model('1427b2b', 'LAZERCAPS', 'The Gatekeeper', 'body frame beard panel eye gem', { frame: 'body', beard: 'frame', panel: 'body', eye: 'panel', gem: 'eye' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.1, 0, 1.0), 0);
  if (z > 0.6) {
    const w = (y - 0.03) / 1.06, ax = abs(x) / 1.08;
    // Floor of the face, with the eyes set in under the brow.
    paint(max(rect(ax, w - 0.24, 0.62, 0.4), 0.9 - z), 3);
    add(slab(poly(ax, w, gatekeeperEye), z, 0.9, 1.05, 0.02), 4);
    add(smax(poly(ax, w, gatekeeperHole), z - 1.0 - 0.1 * smooth(0.34, 0.06, w), 0.03), 3);
    // Helmet: brow, nose and cheekpieces in one, a second band above it, and the crest.
    add(slab(max(poly(ax, w, gatekeeperCheek), 0.02 - poly(ax, w, gatekeeperHole)), z, 0.9, 1.14, 0.03), 1);
    add(slab(rect(ax, w - 0.62, 0.62, 0.04, 0.01), z, 0.9, 1.12, 0.02), 1);
    const c = poly(ax, w, gatekeeperCrest);
    add(slab(c, z, 0.9, 1.2, 0.03), 1);
    if (c < 0) sink(max(abs(ax * 0.8 + abs(w - 0.58) * 0.8 - 0.125) - 0.02, 0), 0.05, 1, 0.01);
    add(smax(ax * 0.72 + abs(w - 0.58) * 0.62 - 0.066, z - 1.25 + 0.3 * (ax + abs(w - 0.58)), 0.02), 5);
    // Beard: three planks a side, each one tucked under its neighbour.
    const e = max(-w, 0), a = 0.15 + 0.1 * e, b = 0.28 + 0.24 * e, f = ax < a ? ax / a : ax < b ? (ax - a) / (b - a) : (ax - b) / 0.34;
    add(smax(max(poly(ax, w, gatekeeperBeard), 0.72 - z), (z - 1.2 + 0.11 * clamp(f)) * 0.8, 0.02), 2);
  }
  return dist();
}, { step: 0.6 });

// --- SodieCaps: Crescent Cap ------------------------------------------------------------------------
// The man in the moon in profile, looking at a small fat star.

const crescentBite = [-0.35, 0.56, -0.1, 0.57, 0.1, 0.5, 0.21, 0.4, 0.29, 0.27, 0.28, 0.13, 0.05, -0.01, 0.17, -0.07, 0.07, -0.16, 0.15, -0.22, 0.04, -0.32, 0.02, -0.4, -0.1, -0.42, -0.28, -0.36, -0.42, -0.23, -0.52, -0.06, -0.57, 0.12, -1, 0.3, -0.7, 0.9];

const crescentStar = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i) => { const a = PI / 2 + 0.1 + (i * PI) / 5, r = i % 2 ? 0.1 : 0.2; return [r * cos(a), r * sin(a)]; });

model('af2e87b8', 'SodieCaps', 'Crescent Cap', 'body top moon star', { top: 'body', moon: 'body', star: 'moon' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.73, 0.1, 0.03, 1.08), 0);
  paint(0.96 - z, 1);
  if (z > 0.8) {
    const w = y - 0.04, d = max(hypot(x, w - 0.0) - 0.64, -poly(x, w, crescentBite));
    add(smax(d, z - 1.07 - 0.13 * smooth(0.02, -0.12, d), 0.04), 2);
    // Eye closed, mouth shut, a crease beside the nose.
    if (d < 0.02) sink(min(line(x, w, 0.28, 0.13, 0.44, 0.1, 0.03), line(x, w, 0.12, -0.16, 0.26, -0.18, 0.022)), 0.06, 2, 0.02);
    add(smax(poly(x + 0.46, w - 0.38, crescentStar) - 0.025, z - 1.2, 0.07), 3);
  }
  return dist();
}, { step: 0.7 });

// --- Fraktal Kaps: Dollface -------------------------------------------------------------------------
// A doll nobody wanted, its big smooth head sealed in a clear block: buttons for eyes at the brow, a pig's nose, bad teeth, a heavy chin.

const dollfaceFlap = [-0.74, 0.5, -0.6, 0.24, -0.62, -0.1, -0.74, 0.02];

const dollfaceTeeth = [[-0.17, -0.12, 0.075], [0, -0.09, 0.09], [0.17, -0.12, 0.075], [-0.19, -0.3, 0.075], [-0.01, -0.33, 0.09], [0.18, -0.3, 0.075]];

model('44066d9', 'Fraktal Kaps', 'Dollface', 'body face button other cross nose nostril mouth tooth lip flap', { button: 'face', other: 'button', cross: 'button', nose: 'face', nostril: 'nose', mouth: 'face', tooth: 'face', lip: 'face', flap: 'face' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.07, 0, 1.0), 0);
  if (z > 0.7) {
    const w = y - 0.02, t = z - 1.05;
    // The head swells up through the block, widest at the brow.
    add(smax(rect(x / (0.98 + 0.08 * w), w, 0.7, 0.72, 0.38), t - 0.07 + 0.16 * (x * x + w * w) ** 2, 0.14), 1);
    for (const [s, m] of [[-1, 2], [1, 3]]) {
      const p = x - 0.02 - 0.34 * s, q = w - 0.44, r = hypot(p, q);
      add(smax(r - 0.215, abs(t - 0.08) - 0.09, 0.05), m);
      if (r < 0.21 && t > 0.08) paint(min(line(p, q, -0.09, -0.09, 0.09, 0.09, 0.036), line(p, q, -0.09, 0.09, 0.09, -0.09, 0.036)), 4);
    }
    melt(egg(x - 0.02, w - 0.2, t - 0.1, 0.18, 0.13, 0.14), 0.05, 5);
    carve(egg(abs(x - 0.02) - 0.075, w - 0.17, t - 0.22, 0.045, 0.055, 0.1), 0.01, 6);
    // Mouth wide open with a thin lip, three teeth above and three below; the chin under it is left bare.
    const o = disc(x, w + 0.21, 0.35, 0.2);
    melt(smax(abs(o) - 0.05, abs(t - 0.05) - 0.08, 0.05), 0.05, 9);
    carve(max(o, -0.06 - t), 0.02, 7);
    for (const [a, b, r] of dollfaceTeeth) add(box(x - a, w - b, t - 0.05, r, 0.085, 0.07, 0.03), 8);
    melt(egg(x, w + 0.55, t - 0.02, 0.3, 0.1, 0.07), 0.08, 1);
    add(max(poly(x, w, dollfaceFlap), abs(t + 0.03) - 0.07), 10);
  }
  return dist();
}, { step: 0.65 });

// --- Clack Factory: Zwei-Color Skulls ---------------------------------------------------------------
// A square-jawed skull that fills the top of the key, scowling.

const zweiEye = [0.12, 0.06, 0.54, 0.22, 0.54, -0.04, 0.17, -0.14];

const zweiNose = [0, 0.05, 0.095, -0.15, 0, -0.31, -0.095, -0.15];

model('3b9cdc41', 'Clack Factory', 'Zwei-Color Skulls', 'body skull eye nose', { skull: 'body', eye: 'body', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.75, 0.08, 0.02, 1.04), 0);
  if (z > 0.7) {
    const w = y - 0.04;
    // Forehead, cheekbones and jaw: three blocks, one on top of the other.
    const d = min(rect(x, w - 0.42, 0.48, 0.42, 0.03), rect(x, w + 0.07, 0.72, 0.31, 0.04), rect(x, w + 0.46, 0.38, 0.22, 0.04));
    add(smax(smax(d, cap(x, y, z, 0.77, 0.08, 0, 1.14), 0.05), 0.8 - z, 0.03), 1);
    carve(ball(x, w - 0.56, z - 1.92, 0.9), 0.03, 1);
    // Brows run down to the nose.
    melt(limb(ax, w, z, 0.08, 0.12, 1.11, 0.64, 0.32, 1.1, 0.06, 0.06), 0.06, 1);
    if (z > 0.9) { sink(poly(ax, w, zweiEye), 0.1, 2, 0.02); sink(poly(x, w, zweiNose), 0.13, 3, 0.02); }
    // Four teeth hooked over the front edge.
    if (w < -0.3) {
      const p = ax < 0.18 ? ax - 0.09 : ax - 0.275;
      carve(max(abs(x) - 0.4, w + 0.62, 0.9 - z), 0.03, 1);
      add(tube(p, w, z, [0, -0.6, 1.05, 0.08, 0, -0.71, 1.04, 0.09, 0, -0.78, 0.97, 0.085]), 1);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Nightcaps: ETF x Primecaps, Al Buman -----------------------------------------------------------
// A calm sleeping face, rounded at the brow and narrower at the jaw, that fills a block of clear resin; the first sales have a
// skull painted over it.

model('76bf0d5d', 'Nightcaps', 'ETF x Primecaps - Al Buman', 'body face skull', { face: 'body', skull: 'face' }, (x, y, z) => {
  begin();
  if (z > 0.4) {
    const w = y - 0.02, ax = abs(x);
    add(smax(rect(x / (0.98 + 0.08 * w), w, 0.71, 0.72, 0.3), z - 0.95 + 0.1 * (x * x + w * w), 0.08), 1);
    visage(x, w, z, 1.24, 0.06, 0.93, 1, 1, 1);
    carve(-rect(x, w, 0.73, 0.74, 0.16), 0.02);
    // Cranium, less sockets and nose, and a row of teeth.
    const sock = disc(ax - 0.33, w - 0.17, 0.225, 0.17), nose = max(ax * 1.5 + w * 0.8 - 0.06, -w - 0.22);
    const head = min(disc(x, w - 0.24, 0.68, 0.46), rect(x, w + 0.19, 0.46, 0.13, 0.05));
    let teeth = 9; for (const a of [0.09, 0.275]) teeth = min(teeth, disc(ax - a, w + 0.43, 0.06, 0.14));
    if (z > 0.7) paint(min(max(head, -sock, -nose), teeth), 2);
  }
  add(smax(cap(x, y, z, 0.81, 0.06, 0, 1.04), -down(rect(x, y - 0.02, 0.75, 0.75, 0.16), z, 0.7), 0.03), 0);
  return dist();
}, { name: 'ETF x Primecaps: Al Buman', step: 0.65 });

// --- Jelly Key: Zen Pond II: A Story of Everything --------------------------------------------------------------------
// A tall smooth block of clear resin. Two koi circle each other just under the flat top, one heading forwards on the left and one
// backwards on the right, with small round leaves about them and weed painted up the sides from the bottom of the pond.

const POND2_KOI = [0.08, -0.46, 0, 0.085, -0.02, -0.32, 0, 0.14, -0.2, -0.1, 0, 0.13, -0.38, 0.08, 0, 0.08, -0.5, 0.18, 0, 0.045];
const POND2_REAR = [0.1, 0.56, 0, 0.085, 0.17, 0.4, 0, 0.14, 0.3, 0.16, 0, 0.13, 0.44, -0.06, 0, 0.08, 0.5, -0.2, 0, 0.045];
// Tail and side fins of each: from, to, and the two thicknesses.
const POND2_FINS = [
  [[-0.5, 0.18, -0.64, 0.18, 0.035, 0.06], [-0.5, 0.18, -0.54, 0.38, 0.035, 0.06], [-0.04, -0.28, -0.26, -0.36, 0.05, 0.06], [-0.04, -0.28, 0.14, -0.1, 0.05, 0.06]],
  [[0.5, -0.2, 0.44, -0.4, 0.035, 0.06], [0.5, -0.2, 0.61, -0.38, 0.035, 0.06], [0.18, 0.38, -0.02, 0.26, 0.05, 0.06], [0.18, 0.38, 0.4, 0.42, 0.05, 0.06]],
];
const POND2_PADS = [[-0.5, 0.54, 0.1], [-0.3, 0.44, 0.075], [-0.22, 0.6, 0.06], [0.52, 0.6, 0.07], [0.03, 0.06, 0.06], [-0.46, -0.44, 0.08], [-0.54, -0.22, 0.06], [-0.26, -0.54, 0.06], [0.32, -0.56, 0.08], [0.26, -0.36, 0.05]];

model('e39da103', 'Jelly Key', 'Zen Pond II – A Story of Everything (2019/10/25)', 'body side weed deep fish crown patch rear eye pad', { side: 'body', deep: 'side', crown: 'fish', patch: 'fish', rear: 'patch', pad: 'weed' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.02, 1.2), 0);
  if (dist() > 0.1) return dist();
  if (z < 1.13) {
    // Weed in long strands, thickest at the corner between the front and the right side.
    const side = abs(x) > abs(y), u = side ? y : x;
    paint(-1, z < 0.3 + 0.16 * noise(u * 4, 1, side ? 2 : 6, 5) ? 3 : 1);
    const k = u * (side ? 5.5 : 8) + 0.35 * sin(z * 5 + u * 4), n = floor(k), v = noise(n * 3.7, side ? 2.2 : 8.1, 1, 7);
    const reach = (v < 0.36 ? -0.4 : 0.24) + 0.75 * v + 0.7 * smooth(0.8, 0.15, hypot(x - 0.85, y + 0.85)), c = abs(k - n - 0.5);
    if (z < reach ? c < 0.42 - 0.22 * z / reach : hypot(c, (z - reach) * 9) < 0.42) { paint(-1, 2); swell(0.008); }
  } else {
    for (const [a, b, r] of POND2_PADS) raise(hypot(x - a, y - b) - r, 0.015, 9, 0.02);
    for (let i = 0; i < 2; i++) {
      let d = tube(x, y, 0, i ? POND2_REAR : POND2_KOI);
      for (const [a, b, c, e, r, s] of POND2_FINS[i]) d = min(d, limb(x, y, 0, a, b, 0, c, e, 0, r, s));
      raise(d, 0.02 + 0.04 * smooth(0, -0.1, d), i ? 7 : 4, 0.02);
    }
    // Head and back of the one, two spots on the other, and four eyes.
    if (material() === 4) { const w = 0.08 * (noise(x * 9, y * 9, 1, 3) - 0.5); paint(hypot(x + 0.0, y + 0.36) - 0.1 + w, 5); paint(hypot(x + 0.25, y + 0.05) - 0.15 + w, 6); }
    if (material() === 7) paint(min(hypot(x - 0.2, y - 0.36) - 0.09, hypot(x - 0.38, y - 0.04) - 0.09), 6);
    paint(min(hypot(x - 0.15, y + 0.4), hypot(x + 0.0, y + 0.48), hypot(x - 0.02, y - 0.5), hypot(x - 0.18, y - 0.56)) - 0.036, 8);
  }
  return dist();
}, { name: 'Zen Pond II: A Story of Everything', step: 0.75, defaults: { eye: '#17151a' } });

// --- Dreadkeys: Wormhole ----------------------------------------------------------------------------------------------
// Two thick arms wound round each other from the crown of a dome all the way down to a low square foot, whose edge they push out of true.

model('b5a28aa3', 'Dreadkeys', 'Wormhole', 'body arm twin heart core rim edge groove', { arm: 'body', twin: 'arm', heart: 'arm', core: 'twin', rim: 'arm', edge: 'twin', groove: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.9, 0.12, 0, 0.42), 0);
  const r = hypot(x, y), dome = egg(x, y, z - 0.3, 0.98, 0.98, 0.88);
  if (dome > 0.3) { melt(dome, 0.12, 0); return dist(); }
  // Turns are counted down the dome from the top, clockwise, half a turn apart.
  const a = -atan2(y, x) / (2 * PI), t = (atan2(r, max(0, (z - 0.3) * 1.11)) - 0.2) / 0.68 - a, k = round(t * 2), w = abs(t * 2 - k) * 2, odd = abs(k % 2), turn = a + k / 2;
  const d = dome + 0.07 - 0.15 * sqrt(max(0, 1 - w * w)) * smooth(0.22, 0.45, z);
  melt(d * 0.75, 0.05, w > 0.84 ? 7 : turn < 0.4 ? 3 + odd : turn < 1.0 ? 1 + odd : 5 + odd);
  return dist();
}, { step: 0.6 });

// --- Apothecary Caps: Gateway -----------------------------------------------------------------------------------------
// A plain key with a stone doorway let into the top, and a whirl turning inside it.

model('eb6733b6', 'Apothecary Caps', 'Gateway', 'body stone pool swirl sill', { sill: 'stone' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0.02, 1.0), 0);
  if (z > 0.7) {
    const w = y - 0.02, b = w - 0.1, t = z - 1.0;
    const bow = b > 0 ? hypot(x, b) : abs(x);
    // Five big stones round the arch, two down each side, and one long sill.
    const inner = max(bow - 0.36, -0.48 - w);
    carve(max(inner, -0.06 - t), 0.02, 2);
    const s = b > 0 ? atan2(abs(x), b) / 0.628 + 0.5 : b / 0.27, gap = abs(s - round(s)) * 0.28;
    const rough = 0.03 * noise(x * 9, w * 9, 1, 3);
    add(smax(max(abs(bow - 0.46) - 0.115, -0.52 - w), abs(t - 0.02) - 0.13, 0.07) + rough + 0.07 * smooth(0.045, 0, gap), 1);
    add(box(x, w + 0.57, t - 0.02, 0.63, 0.1, 0.16, 0.06) + rough, 4);
    if (inner < 0.02) {
      const c = coil(x, (w - 0.03) * 0.8, 0, 0.36, 1.6, 0.052 + 0.01 * sin(atan2(w, x) * 7), 0.3);
      add(max(c, abs(t + 0.05) - 0.05), 3);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Jelly Key: Men v. Droids: untold stories ------------------------------------------------------------------------
// A tall key with its skin torn open: brain, heart and gut packed in behind it, ribs round the side.

const DROID_GUT = [-0.4, -0.94, 0.14, 0.1, -0.1, -1.0, 0.1, 0.11, 0.3, -1.0, 0.13, 0.11, 0.62, -0.96, 0.12, 0.1, 0.6, -0.9, 0.3, 0.1, 0.2, -0.92, 0.29, 0.11, -0.2, -0.92, 0.31, 0.1, -0.42, -0.86, 0.32, 0.08];
const DROID_COLON = [-0.42, -0.78, 0.5, 0.085, -0.05, -0.86, 0.46, 0.09, 0.35, -0.86, 0.47, 0.09, 0.66, -0.84, 0.42, 0.09, 0.76, -0.88, 0.16, 0.09];
const DROID_VEIN = [-0.16, -0.08, -0.08, -0.17, 0.0, -0.08, 0.1, -0.18, 0.22, -0.22, 0.2, -0.36], DROID_VEIN2 = [0.1, -0.18, 0.04, -0.3, 0.3, -0.1, 0.22, -0.22];

model('5fe4978d', 'Jelly Key', 'Men v. Droids – untold stories (2021/03/30)', 'body edge flesh brain heart vein colon gut rib lung kidney plate lens', { edge: 'body' }, (x, y, z) => {
  begin();
  const shell = cap(x, y, z, 0.7, 0.09, 0, 1.3);
  if (shell > 0.45) return shell - 0.2;
  // Where the skin stops: down the front near the left corner, and slantwise across the top.
  const g = 0.8 * (x + 0.46) - 0.6 * (y + 0.74) * smooth(0.1, 1.15, z) + 0.05 * (noise(x * 6, y * 6, z * 6, 4) - 0.5);
  add(max(shell, g), 0);
  if (g > -0.07) paint(-1, 1);
  add(max(shell + 0.2, -g - 0.2, z - 1.0 + 0.3 * max(0, -y - 0.2)), 2);
  if (g > -0.25) {
    // Brain: two halves of thick folds.
    const p = (x - 0.24) * 0.9 + (y + 0.12) * 0.3, q = (y + 0.12) * 0.95 - (x - 0.24) * 0.3;
    const b = egg(p, q, z - 1.04, 0.52, 0.4, 0.36);
    if (b < 0.15) {
      const f = sin(15 * q + 3 * sin(9 * abs(p) + 3 * z));
      add(b + 0.045 * smooth(0.5, 0, abs(f)) + 0.05 * smooth(0.05, 0, abs(p)), 3);
      if (b < 0.06) {
        add(max(box(p - 0.02, q - 0.02, z - 1.36, 0.17, 0.2, 0.08, 0.03), 0), 11);
        add(box(p - 0.2, q + 0.06, z - 1.28, 0.1, 0.07, 0.08, 0.03), 11);
      }
    }
    // Heart hanging below it.
    const h = smin(egg((x - 0.1) * 0.96 + (y + 0.7) * 0.26, (y + 0.7) * 0.96 - (x - 0.1) * 0.26, z - 0.72, 0.38, 0.32, 0.3), limb(x, y, z, 0.0, -0.6, 0.9, 0.04, -0.46, 1.0, 0.1, 0.09), 0.08);
    add(h, 4);
    if (material() === 4 && dist() < 0.03) {
      let e = 9; for (const l of [DROID_VEIN, DROID_VEIN2]) for (let i = 2; i < l.length; i += 2) e = min(e, line(x, y * 0.86 + z * 0.5, l[i - 2], l[i - 1], l[i], l[i + 1], 0.024));
      paint(e, 5);
    }
    add(min(limb(x, y, z, -0.24, -0.66, 0.86, -0.26, -0.74, 0.96, 0.09, 0.08), limb(x, y, z, -0.18, -0.84, 0.76, -0.2, -0.93, 0.85, 0.085, 0.075)), 12);
    add(egg(x + 0.42, y + 0.72, z - 0.72, 0.07, 0.08, 0.12), 10);
    // Bowels.
    add(tube(x, y, z, DROID_COLON) + 0.02 * smooth(0.3, 0, abs(sin(x * 13))), 6);
    add(tube(x, y, z, DROID_GUT) + 0.02 * smooth(0.25, 0, abs(sin(x * 6 + z * 5))), 7);
    // Lung behind three ribs, on the right.
    add(egg(x - 0.68, y + 0.06, z - 0.68, 0.24, 0.56, 0.44), 9);
    for (const [c, k] of [[0.3, 1.0], [0.62, 0.9], [0.93, 0.8]]) add(tube(x, y, (z - c - 0.12 * (y + 0.6)) * 0.9, [k * 0.72, -k * 0.84, 0, 0.045, k * 0.94, -k * 0.62, 0, 0.055, k * 0.97, 0.0, 0, 0.055, k * 0.9, 0.6, 0, 0.05]), 8);
  }
  return dist();
}, { name: 'Men v. Droids: untold stories', step: 0.6, defaults: { flesh: '#6c1424', brain: '#3c8ce8', heart: '#c0241c', vein: '#f4e8e8', gut: '#58b040', rib: '#ecc88c', kidney: '#f0a41c', lung: '#8c1c38', plate: '#4c98ec', lens: '#c8281c', colon: '#2ca08c' } });

// --- Jelly Key: Born of forest: It listens ----------------------------------------------------------------------------
// A square of rolling country that fills its block to nearly the same height on all four sides, on a wooden plinth: broken cliffs round
// the edge, low rounded folds of rock and snow at the back and the right, small bushes, and a stream that falls over the front edge.

const FOREST_TREES = [[-0.6, -0.3, 0.12], [-0.42, -0.42, 0.1], [-0.64, -0.54, 0.1], [-0.46, -0.16, 0.1], [0.3, -0.56, 0.11], [0.18, -0.4, 0.08], [0.48, -0.62, 0.09], [-0.66, -0.04, 0.09], [0.44, -0.46, 0.08], [-0.52, 0.1, 0.07]];
const FOREST_LAKE = [[0.2, 0.16, 0.0, -0.02], [0.0, -0.02, -0.22, -0.14], [-0.22, -0.14, -0.1, -0.42], [-0.1, -0.42, -0.1, -1], [0.0, -0.02, 0.42, -0.2], [0.42, -0.2, 1, -0.34]];
// The slope the land lies on. The folds die away towards the edge, so the rim stays level.
const forestGround = (x, y) => 0.76 + 0.2 * smooth(-0.8, 0.8, y + 0.15 * x);

model('f25419da', 'Jelly Key', 'Born of forest – It listens (2021/10/20)', 'body rock moss water fall cliff peak tree autumn flower crater', { rock: 'body', fall: 'water', peak: 'cliff', autumn: 'tree', flower: 'moss', crater: 'moss' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.76, 0.07, 0, 1.3);
  if (e > 0.4) return e - 0.15;
  const side = abs(x) > abs(y), u = side ? y : x;
  add(max(e, z - 0.24), 0);
  if (z < 0.24 && e < 0.03 && (abs(z - 0.13) < 0.014 || abs(every(u - 0.2, 2, 0.9)) < 0.014)) swell(-0.03);
  let lake = 9; for (const [a, b, c, d] of FOREST_LAKE) lake = min(lake, line(x, y, a, b, c, d, 0.1));
  // Folds: 1 on a crest, 0 in the bottom of a valley, with round backs.
  const far = y + 0.45 * x, fold = 0.5 + 0.5 * cos(x * 15 - y * 6 + 9 * noise(x * 2.4, y * 2.4, 1, 7)), range = smooth(-0.05, 0.25, far) * smooth(0, 0.12, lake);
  const h = forestGround(x, y) + 0.14 * range * fold * smooth(-0.02, -0.2, e) + 0.03 * noise(x * 7, y * 7, 1, 5) - 0.06 * smooth(0.05, -0.03, lake);
  const crack = noise(u * 7 + noise(u * 3, z * 4, 1, 3), z * 1.6, side ? 2 : 9, 6);
  add(smax(e + 0.03 + 0.07 * smooth(0.5, 0.36, crack) * smooth(0, -0.1, z - h), (z - h) * 0.75, 0.05), 1);
  if (material() === 1) {
    const top = z > h - 0.08;
    if (lake < 0) paint(-1, z > h - 0.06 ? 3 : 4);
    else if (top && range > 0.4) paint(-1, hypot(x + 0.12, y - 0.4) < 0.15 ? 10 : fold > 0.8 ? 6 : fold < 0.25 ? 2 : 5);
    else if (top || z > h - 0.16 * noise(u * 8, 5, side ? 4 : 1, 8) - 0.04) paint(-1, noise(x * 14, y * 14, 2, 6) > 0.72 ? 9 : 2);
  }
  // Bushes, round and close to the ground.
  if (z > 0.7) for (let i = 0; i < FOREST_TREES.length; i++) {
    const [p, q, r] = FOREST_TREES[i];
    if (hypot(x - p, y - q) > r + 0.1) continue;
    const b = egg(x - p, y - q, z - forestGround(p, q) - 0.03, r, r, r * 1.1);
    if (b < 0.1) add(max(b + 0.03 * noise(x * 14, y * 14, z * 14, 3), e - 0.02) * 0.8, i & 1 ? 8 : 7);
  }
  return dist();
}, { name: 'Born of forest: It listens', step: 0.6 });

// --- Jelly Key: Artifact Series: Savanna --------------------------------------------------------------------------------
// Land seen from the air, in layers: a hill of rings with coloured fields set between them, a river round its foot, banded earth below.

const SAVANNA_RING = [0, 0.32, 0.4, 0.6, 0.72, 0.94, 1.03, 1.13, 2];

model('f3d8ccc8', 'Jelly Key', 'Artifact Series – Savanna artisan keycaps (2023/16/11)', 'body layer line ridge edge field patch river', { layer: 'body', line: 'layer', patch: 'field', river: 'line' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.72, 0.12, 0, 1.3);
  if (e > 0.4) return e - 0.1;
  const p = x + 0.27, q = y - 0.36, a = atan2(q, p), f = hypot(p, q) + 0.06 * sin(3 * a + 1.2) + 0.14 * (noise(x * 2.2, y * 2.2, 1, 5) - 0.5);
  // Rings: 0 crown, 2 and 4 hold the fields, 1, 3 and 5 are bare ridges, 6 the river, 7 the near bank.
  let i = 0; while (i < 7 && f > SAVANNA_RING[i + 1]) i++;
  const c = (f - SAVANNA_RING[i]) / (SAVANNA_RING[i + 1] - SAVANNA_RING[i]);
  const h = i === 7 ? 0.62 + 0.12 * smooth(0, 0.16, c) : i === 6 ? 0.54 : 1.28 - 0.09 * i + (i ? 0.03 * sin(c * PI) : 0) - 0.09 * smooth(0.6, 1, c);
  add(smax(e, (z - h) * 0.6, 0.05), 3);
  if (z < 0.54) {
    paint(-1, z < 0.2 ? 0 : z < 0.36 ? 1 : z < 0.45 ? 2 : 4);
    if (abs(z - 0.1) < 0.02 || abs(z - 0.28) < 0.015) swell(-0.012);
    return dist();
  }
  if (z < h - 0.09) return dist();
  const fold = line(x, y, -0.8, 0.02, -0.12, -0.34, 0.035);
  if (fold < 0) { paint(-1, 7); swell(-0.04); } else if (i === 6) paint(-1, 7);
  else if (i === 7) {
    // Fields on the near bank.
    const k = (x + y) * 2.1 + 0.35, n = k - floor(k);
    paint(-1, c > 0.07 && e < -0.05 && n > 0.12 ? 5 + (floor(k) & 1) : 4);
  } else if (i === 0 || i === 2 || i === 4) {
    const k = a * (i === 0 ? 0.64 : i === 2 ? 1.12 : 1.43) + i * 0.3, n = abs(k - round(k));
    if (c > (i ? 0.16 : 0.1) && c < 0.86 && n * f > (i ? 0.045 : 0.03)) { paint(-1, abs(floor(k) * 5) % 3 === 1 ? 6 : 5); if (dist() < 0.04) swell(-0.015); } else paint(-1, 4);
  } else if (c > 0.4 && c < 0.66) paint(-1, 4);
  return dist();
}, { name: 'Artifact Series: Savanna', step: 0.4 });

// --- Jelly Key: 8-bit series II: Pipeline Bots --------------------------------------------------------------------------
// A machine town seen through a smooth flat block: a robot with a screen for a face, brass cogs, a bridge, pillars down the front.
// Nothing stands out of the block; the parts lie side by side just under the clear top.

model('5e92bc', 'Jelly Key', '8-bit series II: Pipeline Bots (2021/05/05)', 'body wall right beam cog robot screen bridge pillar grate cloud pipe', { wall: 'body', right: 'body', beam: 'wall', robot: 'cog', bridge: 'beam', pillar: 'beam', grate: 'wall', cloud: 'right', pipe: 'wall' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.72, 0.07, 0, 1.04);
  add(e, 0);
  if (e > 0.06) return e;
  if (z < 0.98) {
    // Pillars and a row of grates down the front, cloud drifting along the right.
    const front = -y > abs(x) * 0.98;
    paint(-1, front ? 1 : 2);
    if (front) {
      raise(max(min(abs(x + 0.62), abs(x + 0.2)) - 0.105, 0.08 - z), 0.012, 8, 0.01);
      const g = rect(x - 0.38, z - 0.24, 0.38, 0.15);
      raise(g, 0.012, 9, 0.01);
      if (g < -0.03 && (abs(every(x - 0.38, 2, 0.25)) < 0.022 || abs(z - 0.24) < 0.022)) swell(-0.02);
    } else if (x > 0) paint(min(rect(y - 0.1, z - 0.62, 0.2, 0.2), rect(y - 0.2, z - 0.4, 0.34, 0.1), rect(y + 0.42, z - 0.7, 0.13, 0.2)), 10);
  }
  if (z > 0.86) {
    // Beam across the back with a cog on it, and a ladder.
    raise(rect(x + 0.24, y - 0.52, 0.42, 0.16, 0.02), 0.02, 3, 0.01);
    if (material() === 3 && abs(abs(y - 0.52) - 0.09) < 0.02) swell(-0.02);
    raise(abs(hypot(x + 0.22, y - 0.52) - 0.1) - 0.045, 0.035, 4, 0.01);
    raise(min(rect(x - 0.44, y - 0.54, 0.2, 0.04), rect(every(x - 0.44, 3, 0.15), y - 0.54, 0.036, 0.14)), 0.03, 4, 0.01);
    // Robot, looking up.
    raise(min(rect(x + 0.36, y - 0.04, 0.23, 0.19, 0.05), rect(x + 0.36, y + 0.2, 0.12, 0.07, 0.02)), 0.045, 5, 0.02);
    if (material() === 5 && rect(x + 0.36, y - 0.05, 0.155, 0.11, 0.03) < 0) { paint(-1, 6); swell(-0.02); }
    // Three cogs in a row.
    for (const [a, b] of [[0.03, 0.2], [0.16, 0.04], [0.02, -0.16]]) raise(abs(hypot(x - a, y - b) - 0.06) - 0.042, 0.03, 4, 0.01);
    // The bridge runs down to the front edge; a pipe crosses in front of the robot.
    const s = x - 0.44 - 0.12 * (y + 0.2);
    raise(min(rect(abs(s) - 0.12, y + 0.2, 0.05, 0.5), rect(s, every(y + 0.2, 4, 0.24), 0.13, 0.04)), 0.02, 7, 0.01);
    raise(rect(x + 0.36, y + 0.54, 0.36, 0.13, 0.02), 0.02, 8, 0.01);
    if (material() === 8 && abs(y + 0.54) < 0.025) swell(-0.02);
    raise(min(line(x, y, -0.06, 0.32, -0.04, -0.34, 0.055), line(x, y, -0.04, -0.34, 0.14, -0.4, 0.055), line(x, y, 0.14, -0.4, 0.14, -0.72, 0.055)), 0.03, 11, 0.02);
  }
  return dist();
}, { name: '8-bit series II: Pipeline Bots', step: 0.7, defaults: { screen: '#8ce0d8', cog: '#e8c420' } });

// --- Jelly Key: 8-bit series III: Neon era ----------------------------------------------------------------------------
// A shop front in a smooth flat block: the roof runs round the front edge with its light on, a row of lit boxes hangs under it;
// behind it, just under the clear top, lie a robot, his friend, stacked lamps and neon signs.

model('b6d549d6', 'Jelly Key', '8-bit series III: Neon era artisan keycaps (2022/06/08)', 'body roof tube front lamp teeth badge base right rail block robot face bar sign neon friend stripe', {
  tube: 'block', front: 'roof', teeth: 'block', badge: 'front', base: 'front', right: 'body', rail: 'body', bar: 'block', neon: 'sign', stripe: 'right', lamp: 'tube',
}, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.72, 0.07, 0, 1.04);
  add(e, 0);
  if (e > 0.06) return e;
  if (z < 0.98) {
    if (-y > abs(x) * 0.98) {
      paint(-1, z < 0.24 ? 7 : 3);
      raise(rect(x + 0.3, z - 0.12, 0.4, 0.045), 0.01, 5, 0.01);
      raise(rect(every(x, 9, 0.18), z - 0.29, 0.05, 0.04), 0.01, 5, 0.01);
      raise(rect(every(x, 5, 0.3), z - 0.5, 0.11, 0.13, 0.01), 0.015, 4, 0.01);
      // The roof comes down over the edge, with a round badge on it.
      paint(0.72 - z, 1);
      raise(hypot(x - 0.24, z - 0.76) - 0.13, 0.015, 6, 0.01);
    } else if (x > 0) {
      const k = y * 0.8 + z * 0.5 + 0.35;
      paint(-1, z > 0.72 && y < -0.42 ? 1 : k > 0.05 && k < 0.55 ? 17 : 8);
    }
  }
  if (z > 0.86) {
    raise(rect(x, y + 0.6, 0.74, 0.16), 0.02, 1, 0.02);
    raise(rect(x + 0.04, y + 0.6, 0.52, 0.05, 0.02), 0.03, 2, 0.01);
    // Rails of little lamps running to the back.
    raise(rect(every(x + 0.43, 3, 0.2), y - 0.37, 0.08, 0.36), 0.012, 9, 0.01);
    raise(rect(every(x + 0.43, 3, 0.2), every(y - 0.38, 4, 0.18), 0.062, 0.06, 0.015), 0.03, 10, 0.01);
    // Robot, and his friend at the corner.
    const p = x + 0.28, q = y + 0.2;
    raise(rect(p, q, 0.24, 0.19, 0.06), 0.045, 11, 0.02);
    if (material() === 11 && rect(p, q, 0.17, 0.115, 0.03) < 0) paint(-1, disc(abs(p) - 0.08, q, 0.04, 0.065) < 0 ? 3 : 12);
    const u = x - 0.46, v = y + 0.26;
    raise(disc(u, v, 0.2, 0.165), 0.045, 16, 0.02);
    if (material() === 16 && disc(u, v, 0.14, 0.095) < 0) paint(-1, hypot(abs(u) - 0.062, v) < 0.04 ? 3 : 12);
    // Bars, a square sign on its corner, another further back, and writing in neon.
    raise(rect(every(x - 0.1, 3, 0.09), y - 0.06, 0.03, 0.22), 0.025, 13, 0.01);
    raise(abs(abs(x - 0.45) + abs(y - 0.1) - 0.15) - 0.055, 0.03, 14, 0.01);
    const n = abs(x - 0.1) + abs(y - 0.53);
    raise(n - 0.18, 0.03, n < 0.085 ? 14 : 15, 0.01);
    raise(min(abs(rect(x - 0.5, y - 0.5, 0.17, 0.13)) - 0.025, rect(every(x - 0.5, 3, 0.1), y - 0.5, 0.022, 0.07)), 0.025, 15, 0.01);
  }
  return dist();
}, { name: '8-bit series III: Neon era', step: 0.7, defaults: { robot: '#3cc4bc', face: '#f4d4c0', friend: '#a8e0e4' } });

// --- Jelly Key: 8-bit series: Pipeline City ----------------------------------------------------------------------------
// A green city that fills a clear block up to its flat top, on a plinth of brick with coins let into it: turf over brick walls,
// bushes, pipes and toadstools packed close, and a pond in the front corner.

const PIPELINE_BUSH = [[-0.4, 0.4, 0.24, 1.08], [0.06, 0.54, 0.2, 1.08], [-0.56, -0.06, 0.18, 1.06], [0.5, 0.12, 0.19, 1.04], [-0.62, -0.5, 0.15, 0.84], [-0.1, 0.08, 0.15, 1.08]];
const PIPELINE_COIN = [[-0.42, -0.62, 0.9], [-0.22, -0.32, 1.1], [0.14, 0.26, 1.1], [0.34, 0.36, 1.1]];
const pipelineBrick = (u, z) => { const r = floor(z / 0.12), k = u / 0.26 + (r & 1) * 0.5; return min(abs(z / 0.12 - r - 0.5) * -0.12 + 0.06, (0.5 - abs(k - floor(k) - 0.5)) * 0.26); };

model('5177c8d4', 'Jelly Key', '8-bit series: Pipeline City (2020/07/18)', 'body coin ground pond grass wall path tree pipe ghost tongue plant star', { ground: 'path', pond: 'body', tree: 'grass', wall: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.73, 0.08, 0, 1.24);
  if (e > 0.25) return e - 0.06;
  const side = abs(x) > abs(y), u = side ? y : x;
  add(max(e, z - 0.36), 0);
  if (z < 0.36 && e < 0.03 && pipelineBrick(u, z) < 0.016) swell(-0.03);
  add(max(e, abs(z - 0.38) - 0.05), 2);
  // Coins let into the brick.
  if (z < 0.36) {
    const c = side ? min(hypot(y + 0.42, z - 0.17), hypot(y - 0.4, z - 0.17)) : min(hypot(x + 0.56, z - 0.17), hypot(x - 0.12, z - 0.17));
    add(max(abs(c - 0.06) - 0.035, e - 0.03), 1);
    return dist();
  }
  // Pond to the front right, a low shelf beside it, the rest nearly up to the lid. Turf hangs over the brick in blocks.
  const pond = rect(x - 0.4, y + 0.55, 0.46, 0.33, 0.04), shelf = y + 0.38, h = shelf < 0 ? 0.84 : 1.06;
  const step = 0.04 * floor(noise(floor(u * 8), 3, side ? 7 : 1, 3) * 4), q = max(e + 0.035, -pond, z - h);
  if (pond < 0 && z < 0.5) paint(-1, 3);
  add(q, 5);
  if (material() === 5) {
    if (z > h - 0.14 - step) { paint(-1, z > h - 0.02 && noise(x * 3.4, y * 3.4, h * 5, 2) > 0.6 ? 6 : 4); swell(0.02); }
    else if (pipelineBrick(u, z) < 0.02) swell(-0.03);
  }
  if (z > 0.45) {
    const lid = max(e - 0.01, z - 1.22);
    const g = 0.035 * floor(noise(floor(x * 9), floor(y * 9), floor(z * 9), 3) * 3);
    for (const [a, b, r, c] of PIPELINE_BUSH) { const d = max(egg(x - a, y - b, z - c, r, r * 0.95, 0.17) + g * 0.6, lid); if (d < 0.2) add(d, 7); }
    add(max(box(x + 0.36, y - 0.02, z - 1.1, 0.12, 0.11, 0.1, 0.02), lid), 5);
    // Toadstools with white spots.
    for (const [a, b, c] of [[0.3, 0.6, 1.13], [0.24, -0.04, 1.1], [-0.36, -0.56, 0.9]]) { const p = x - a, w = y - b; add(max(egg(p, w, z - c, 0.13, 0.12, 0.1), lid), 11); if (material() === 11 && hypot(every(p, 3, 0.11), every(w, 3, 0.11)) < 0.032) paint(-1, 9); }
    // Pipes, a ghost with his tongue out, a star over the pond.
    for (const [a, b, c, r] of [[0.62, 0.42, 1.2, 0.1], [0.66, -0.34, 0.8, 0.1], [-0.16, -0.62, 0.72, 0.09]]) { const p = hypot(x - a, y - b); add(max(min(max(p - r, z - c), max(p - r - 0.03, abs(z - c + 0.04) - 0.05)), e - 0.03), 8); }
    add(box(x - 0.14, y + 0.6, z - 0.62, 0.11, 0.08, 0.15, 0.04), 9);
    add(box(x - 0.16, y + 0.69, z - 0.54, 0.05, 0.04, 0.07, 0.02), 10);
    for (const [a, b, c] of PIPELINE_COIN) add(max(abs(hypot(x - a, (y - b) * 0.8 + (z - c) * 0.6) - 0.045) - 0.035, abs((z - c) * 0.8 - (y - b) * 0.6) - 0.035), 1);
    const p = x - 0.44, w = (y + 0.56) * 0.8 + (z - 0.72) * 0.6, a = atan2(p, w), k = abs(((a / (0.4 * PI)) % 1 + 1.5) % 1 - 0.5) * 2;
    add(max((hypot(p, w) - 0.07 - 0.11 * k) * 0.6, abs((z - 0.72) * 0.8 - (y + 0.56) * 0.6) - 0.045), 12);
  }
  return dist();
}, { name: '8-bit series: Pipeline City', step: 0.55, defaults: { coin: '#f0b81c', star: '#f4c41c', ghost: '#ece8e8', tongue: '#e0201c', plant: '#e0242c', pipe: '#28a04c' } });

// --- Jelly Key: A Betta Saga ------------------------------------------------------------------------------------------
// A tall soft block of clear resin with a fighting fish asleep under its smooth top, its tail spread out behind it, over a ring of
// pebbles; weed is painted up the sides.

// One fan of fin: where it starts, which way it points, half its spread, and its length.
const bettaFan = (x, y, a, b, turn, wide, long) => {
  const p = x - a, q = y - b, r = hypot(p, q), s = atan2(p, q) - turn;
  return max(r * sin(max(0, min(1.5, abs(s) - wide))), r - long - 0.03 * sin(s * 13));
};
const BETTA_FISH = [-0.15, -0.5, 0, 0.12, -0.1, -0.33, 0, 0.2, -0.01, -0.06, 0, 0.16, 0.06, 0.14, 0, 0.09];

model('e0ab6dde', 'Jelly Key', 'A Betta Saga (2020/03/23)', 'body side bed weed fish fin tail tip eye pad', { side: 'body', bed: 'body', fin: 'tail', tip: 'tail', pad: 'weed' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.17, 0.03, 1.2), 0);
  if (dist() > 0.1) return dist();
  if (z < 1.05) {
    const side = abs(x) > abs(y), u = side ? y : x, k = u * (side ? 6 : 8) + 0.4 * sin(z * 5 + u * 4), n = floor(k), v = noise(n * 3.7, side ? 5.2 : 1.1, 1, 7);
    paint(-1, 1);
    // Short weed all round, a tall clump at the corner between the front and the right side.
    const near = smooth(0.52, 0.3, hypot(x - 0.85, y + 0.85)), reach = max((v < 0.36 ? -0.3 : 0.12) + 0.5 * v, near * (0.8 + 0.4 * v)), c = abs(k - n - 0.5);
    if (z < reach ? c < 0.38 - 0.2 * z / reach : hypot(c, (z - reach) * 8) < 0.42) { paint(-1, 3); swell(0.008); }
  } else {
    // Pebbles in rings round the fish, no more than a pattern in the resin.
    const r = hypot(x, y + 0.02), i = floor(r / 0.13), a = atan2(y + 0.02, x) * (i * 2 + 2) + i;
    paint(max(r - 0.6, hypot((r / 0.13 - i - 0.5) * 1.1, (a - round(a)) * 0.9) - 0.44), 2);
    for (const [a, b, s] of [[0.5, -0.46, 0.09], [0.36, -0.55, 0.07], [0.56, -0.28, 0.06], [-0.54, 0.5, 0.08], [-0.42, 0.58, 0.055]]) raise(hypot(x - a, y - b) - s, 0.012, 9, 0.02);
    // Tail and fins in rays, then the body, swelling the top by no more than a hair.
    const f = bettaFan(x, y, 0.0, -0.06, 0.28, 0.72, 0.7);
    raise(f * 0.8, 0.022 + 0.01 * sin(atan2(x, y + 0.06) * 13), 6, 0.02);
    if (material() === 6 && hypot(x, y + 0.06) > 0.5 + 0.08 * noise(x * 9, y * 9, 1, 3)) paint(-1, 7);
    raise(min(bettaFan(x, y, -0.14, -0.26, -1.15, 0.5, 0.44), bettaFan(x, y, 0.0, -0.24, 1.6, 0.45, 0.42)) * 0.8, 0.03, 5, 0.02);
    const b = tube(x, y, 0, BETTA_FISH);
    raise(b, 0.03 + 0.05 * smooth(0, -0.12, b), 4, 0.02);
    paint(min(hypot(x + 0.25, y + 0.42), hypot(x + 0.02, y + 0.46)) - 0.048, 8);
  }
  return dist();
}, { name: 'A Betta Saga', step: 0.7, defaults: { eye: '#17151a' } });

// --- Jelly Key: Untouched by Civilization --------------------------------------------------------------------------------
// A carved mask as big as the cap: hexagon eyes under fat brows, and a snarling mouth over the whole lower half.
// Feathers, horns and bones round the sides.

const tikiPlanks = [[-0.52, 0.62, 0.1], [-0.32, 0.74, 0.1], [0.32, 0.74, 0.1], [0.52, 0.62, 0.1]];
const tikiHex = (p, q, r) => max(abs(q), abs(p) * 0.866 + abs(q) * 0.5) - r;

model('e629337c', 'Jelly Key', 'Untouched by Civilization (2022/10/08)', 'body crest gem leaf horn stripe brow rim eye nose lip bone plume belt root', {
  crest: 'body', leaf: 'brow', stripe: 'plume', gem: 'brow', belt: 'brow', root: 'brow', rim: 'lip',
}, (x, y, z) => {
  // The mask stands steeper than most faces: v runs up it and n out of it.
  const ax = abs(x), Z = z - 0.6, v = y * 0.6 + Z * 0.8, n = Z * 0.6 - y * 0.8;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.16, 0, 1.36), n - 0.24, 0.1), 0);
  // Plumage all over the back.
  if (n < 0.22) { paint(-1, 12); if (dist() < 0.05) swell(0.03 * sin(x * 17 + 2 * sin(y * 6)) - 0.02 * abs(sin(y * 7 + z * 5))); }
  // Feathers, a red band and striped horns round the sides.
  if (ax > 0.5) {
    for (const [a, b] of [[-0.2, 1.0], [0.08, 1.14], [0.36, 1.18]]) add(limb(ax, y, z, 0.92, a, 0.42, 0.84, a + 0.1, b, 0.13, 0.08), 12);
    add(box(ax - 0.9, y - 0.02, z - 0.42, 0.14, 0.5, 0.13, 0.05), 13);
    const h = tube(ax, v, n, [0.76, 0.4, 0.04, 0.17, 0.88, 0.68, 0.06, 0.14, 0.84, 0.98, 0.1, 0.05]);
    add(h, 4);
    if (material() === 4 && abs(v - 0.6) < 0.08) swell(0.02), paint(-1, 5);
  }
  if (n > -0.2) {
    // Three red leaves behind the board.
    add(smax(max(abs(every(x, 3, 0.27)) - 0.13 * clamp((1.12 - v) / 0.3), v - 1.1, 0.5 - v), abs(n - 0.2) - 0.08, 0.03) * 0.85, 3);
    // The board: split planks along the top, a chin that narrows.
    add(smax(rect(x, v + 0.08, 0.76 - 0.1 * smooth(-0.4, -0.8, v), 0.7, 0.12), abs(n - 0.24) - 0.14, 0.06), 0);
    for (const [a, b, w] of tikiPlanks) add(box(x - a, v - b + 0.2, n - 0.24, w - 0.012, 0.28, 0.13, 0.03), 0);
    // Forehead plate with a slot and two slits.
    add(smax(max(ax - 0.27 + 0.12 * clamp(0.4 - v), abs(v - 0.55) - 0.36, ax * 0.7 + (v - 0.86) * 0.7 - 0.12), abs(n - 0.38) - 0.16, 0.05), 1);
    add(box(x, v - 0.64, n - 0.54, 0.055, 0.17, 0.05, 0.02), 2);
    add(limb(ax, v, n, 0.13, 0.4, 0.51, 0.18, 0.6, 0.51, 0.045, 0.025), 3);
    // Eyes sunk in fat hexagon frames that slope down to the nose, under heavy brows.
    const p = ax - 0.42, q = v - 0.03 - 0.3 * p, h = tikiHex(p * 0.86, q, 0.19);
    add(smax(h - 0.1, abs(n - 0.4) - 0.14, 0.04), 7);
    carve(max(h + 0.01, 0.34 - n), 0.02, 8);
    add(limb(ax, v, n, 0.2, 0.24, 0.53, 0.72, 0.42, 0.4, 0.085, 0.11), 6);
    // Wedge of a nose.
    add(smax(max(ax - 0.07 - 0.12 * clamp((0.2 - v) / 0.45), abs(v + 0.03) - 0.23), abs(n - 0.5) - 0.2 + 0.2 * clamp((v + 0.1) / 0.4), 0.04), 9);
    // The mouth: a thick lip like a dog's bone, low in the middle and wide open at the corners, teeth clenched inside.
    const w = v + 0.52 - 0.1 * x * x, open = 0.14 + 0.42 * x * x, m = rect(x, w, 0.56, open, 0.12 + 0.24 * x * x) * 0.86;
    add(hypot(m, n - 0.46) - 0.1, 10);
    if (m < 0) {
      add(max(m, abs(n - 0.34) - 0.1), 8);
      add(max(box(every(x, 5, 0.17), abs(w) - open * 0.5, n - 0.45, 0.074, open * 0.43, 0.08, 0.025), m), 11);
    }
    // Carved feet, and a bone at each corner.
    add(box(every(x, 6, 0.21), v + 0.88, n - 0.3, 0.095, 0.11, 0.17, 0.06), 14);
    add(limb(ax, v, n, 0.6, -0.72, 0.36, 0.86, -0.72, 0.34, 0.1), 11);
    add(min(ball(ax - 0.88, v + 0.61, n - 0.36, 0.13), ball(ax - 0.86, v + 0.82, n - 0.36, 0.13)), 11);
  }
  return dist();
}, { name: 'Untouched by Civilization', step: 0.6, defaults: { eye: '#1c1a24', bone: '#ece8e0', horn: '#f0eeec' } });

// --- Jelly Key: Dream Journey series: Harvest ------------------------------------------------------------------------------
// A round little car on its way back from the fields, with a crow and a scarecrow behind the windscreen.

model('5e99a819', 'Jelly Key', 'Dream Journey series – Harvest artisan keycaps (2024/10/24)', 'body rim grille hole lamp lens tyre hub inside crow beak face nose hat shirt basket fruit greens lid cargo', {
  rim: 'body', hole: 'grille', lamp: 'body', lens: 'rim', hub: 'lens', shirt: 'fruit', cargo: 'fruit',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Lower body with four fat mudguards, then the tall round cabin with its raked screen.
  add(box(x, y, z - 0.44, 0.74, 0.98, 0.26, 0.2), 0);
  melt(egg(ax - 0.74, y + 0.64, z - 0.42, 0.29, 0.36, 0.34), 0.08, 0);
  melt(egg(ax - 0.7, y - 0.6, z - 0.32, 0.24, 0.32, 0.27), 0.08, 0);
  melt(box(x, y + 0.58, z - 0.58, 0.5, 0.42, 0.24, 0.2), 0.08, 0);
  melt(smax(box(x, y - 0.18, z - 0.9, 0.8 - 0.06 * z, 0.62, 0.72, 0.36), n - 0.44, 0.16), 0.05, 0);
  // The rest of the harvest, strapped on behind.
  if (y > 0.5) add(box(x, y - 0.88, z - 0.82, 0.5, 0.17, 0.3, 0.14) * 0.8 - 0.03 * sin(x * 21) * sin(z * 23 + y * 9), 19);
  add(smax(hypot(abs(y) - 0.62, z - 0.2) - 0.2, abs(ax - 0.88) - 0.09, 0.04), 6);
  add(smax(hypot(abs(y) - 0.62, z - 0.2) - 0.09, abs(ax - 0.93) - 0.07, 0.03), 7);
  if (z > 0.6) {
    // Side window.
    if (ax > 0.5 && y > -0.2) {
      const w = disc(y - 0.26, z - 0.98, 0.26, 0.32);
      add(hypot(w, ax - 0.75) - 0.045, 1);
      carve(max(w, 0.68 - ax), 0.02, 8);
    }
    // Windscreen, open from the bonnet to the roof.
    const s = rect(x, v - 0.34, 0.62 - 0.16 * v, 0.44, 0.27);
    if (s < 0.14 && n > 0) {
      add(max(abs(s - 0.025) - 0.05, abs(n - 0.4) - 0.09), 1);
      carve(max(s, 0.16 - n), 0.02, 8);
      if (s < 0.06) {
        // Crow on the left, eyes half shut.
        add(egg(x + 0.34, v - 0.48, n - 0.38, 0.22, 0.27, 0.22), 9);
        add(limb(x, v, n, -0.2, 0.44, 0.52, -0.13, 0.24, 0.54, 0.07, 0.025), 10);
        add(ball(x + 0.33, v - 0.52, n - 0.56, 0.1), 18);
        if (material() === 18 && abs(v - 0.49) < 0.02) paint(-1, 9);
        // Scarecrow: floppy hat, red nose, both arms on the wheel.
        add(egg(x - 0.26, v - 0.36, n - 0.36, 0.21, 0.2, 0.2), 11);
        add(ball(x - 0.22, v - 0.36, n - 0.56, 0.055), 12);
        add(ball(abs(x - 0.23) - 0.1, v - 0.43, n - 0.53, 0.032), 9);
        add(egg((x - 0.24) * 0.96 + (v - 0.54) * 0.28, (v - 0.54) * 0.96 - (x - 0.24) * 0.28, n - 0.4, 0.31, 0.075, 0.22), 13);
        add(egg(x - 0.2, v - 0.64, n - 0.36, 0.17, 0.14, 0.18), 13);
        add(egg(x - 0.34, v - 0.08, n - 0.26, 0.24, 0.2, 0.2), 14);
        add(ring(x - 0.34, v - 0.02, n - 0.46, 0.12, 0.035), 5);
        // A basket of the harvest.
        add(egg(x + 0.18, v - 0.04, n - 0.36, 0.24, 0.14, 0.2), 15);
        add(min(ball(x + 0.3, v - 0.16, n - 0.46, 0.085), ball(x + 0.05, v - 0.15, n - 0.46, 0.085)), 16);
        add(ball(x + 0.17, v - 0.18, n - 0.48, 0.09), 17);
      }
    }
  }
  // Grille and headlamps, turned up a little.
  if (y < -0.4 && z > 0.3) {
    const b = (y + 0.86) * 0.62 + (z - 0.6) * 0.78, c = (z - 0.6) * 0.62 - (y + 0.86) * 0.78;
    const g = rect(x, b, 0.35 - 0.04 * b, 0.25, 0.09);
    add(smax(g, abs(c - 0.06) - 0.12, 0.05), 2);
    if (material() === 2 && c > 0.12 && g < -0.05 && hypot(every(x, 4, 0.14), every(b, 3, 0.14)) < 0.04) swell(-0.03), paint(-1, 3);
    const l = hypot(ax - 0.68, b - 0.06);
    add(smax(l - 0.17, abs(c - 0.0) - 0.2, 0.05), 4);
    if (l < 0.13 && c > 0.12) carve(max(l - 0.11, 0.15 - c), 0.01, 5);
    add(ball(ax - 0.76, y + 0.32, z - 0.84, 0.095), 4);
  }
  return dist();
}, { name: 'Dream Journey series: Harvest', step: 0.6, defaults: { tyre: '#232226', inside: '#181414', crow: '#3c3b46', beak: '#f0a828', nose: '#e43428', basket: '#a8642c', fruit: '#d8302c', greens: '#58a434', face: '#c88444', hat: '#b08850', lid: '#dcdfe2' } });

// --- Jelly Key: Retro TV series: Classics Reimagined -------------------------------------------------------------------------
// A space helmet whose whole front is a television, with a glass dome full of toys over the back half.

model('d6ace524', 'Jelly Key', 'Retro TV series – Classics Reimagined artisan keycaps (2024/03/25)', 'body visor base seam ear knob lamp gear dome toy junk trim', {
  base: 'body', knob: 'ear', lamp: 'knob', gear: 'toy', junk: 'dome', trim: 'body',
}, (x, Y, Z0) => {
  // The crown leans forward over the visor.
  const y = Y + 0.1 * max(0, Z0 - 0.6) ** 2, z = Z0;
  const ax = abs(x), q = (ax ** 2.8 + abs(y) ** 2.8) ** 0.35714, up = z - 0.76;
  begin();
  const helm = (hypot(q / 1.0, up * (up > 0 ? 0.97 : 0.6)) - 1) * 0.84;
  add(helm, 0);
  if (dist() > 0.35) return max(dist() - 0.12, -Z0);
  const v = y * 0.68 + (z - 0.6) * 0.73, n = (z - 0.6) * 0.68 - y * 0.73;
  // The shell in front, the dome behind it, set in a little. The shell reaches back round the earpiece.
  const shell = smin(smin(y + 0.08, z - 0.48, 0.2), hypot(y + 0.26, z - 0.76) - 0.44, 0.12);
  if (shell > 0) {
    swell(-0.05 * clamp(shell / 0.05));
    paint(-1, 8);
    if (shell < 0.05) paint(-1, 11);
    else {
      const a = noise(x * 4.6, y * 4.6, z * 4.6, 11), b = noise(x * 5 + 7, y * 5, z * 5, 5);
      if (a > 0.6) swell(0.03), paint(-1, 9); else if (b > 0.56) swell(0.015), paint(-1, 10);
    }
  } else {
    // Below the cheek line the shell is panelled.
    if (z < 0.44) paint(-1, 2);
    if (dist() < 0.06) {
      const groove = min(abs(z - 0.44), z < 0.44 ? min(abs(ax - 0.42) + (y > 0 ? 9 : 0), abs(y + 0.62) + (ax < 0.6 ? 9 : 0), abs(y - 0.2) + (ax < 0.6 ? 9 : 0)) : 9);
      if (groove < 0.03) swell(-0.03), paint(-1, 3);
    }
  }
  // Visor: a soft diamond from the chin to the crown, sharper at the top, with a raised edge.
  if (n > 0.1) {
    const p = ax / 0.86, w = v + 0.05, e = w > 0 ? 1.4 : 1.9, d = ((p ** e + abs(w / (w > 0 ? 0.78 : 0.65)) ** e) ** (1 / e) - 1) * 0.6;
    if (d < 0.1) { if (d > 0) swell(0.04 * (1 - d / 0.1)); else { swell(-0.03); paint(-1, 1); } }
  }
  if (ax > 0.7) {
    // Earpiece and knob.
    const r = hypot(y + 0.26, z - 0.76);
    add(smax(r - 0.3, abs(ax - 0.94) - 0.14, 0.05), 4);
    carve(smax(abs(r - 0.2) - 0.03, 1.04 - ax, 0.02), 0.01, 4);
    add(smax(r - 0.15, abs(ax - 0.98) - 0.15, 0.04), 5);
    // Slot full of works.
    const s = rect(y + 0.21, z - 0.22, 0.36, 0.14, 0.05);
    if (s < 0 && helm > -0.1) { carve(max(s, 0.88 - ax), 0.01, 3); add(ball(every(y + 0.21, 4, 0.17), z - 0.22, ax - 0.9, 0.08), 7); }
  }
  // Lamps low on the cheeks.
  add(ball(ax - 0.52, y + 0.82, z - 0.27, 0.14), 6);
  return max(dist(), -Z0);
}, { name: 'Retro TV series: Classics Reimagined', step: 0.6, defaults: { visor: '#17181e', seam: '#232226' } });

// --- Jelly Key: Timber Haven: Peaceful ---------------------------------------------------------------------------------------
// A burrow of a house as wide as the key: one low soft roof that arches up over a round door and the window
// above it, a little tiled turret in front, and a garden with a fence on a low wall of stones.

model('5788cc88', 'Jelly Key', 'Timber Haven – Peaceful (2024/05/04)', 'body mortar ground roof wall frame door tile flower fence chimney', {
  mortar: 'body', roof: 'ground', fence: 'frame', chimney: 'tile', wall: 'frame',
}, (x, y, z) => {
  // The front of the house leans back so that it can be seen from above: h runs up it.
  const Y = y - 0.3 * max(0, z - 0.42), h = (z - 0.66) * 1.05;
  begin();
  add(smax(rect(x, y, 0.98, 0.98, 0.18), abs(z - 0.16) - 0.16, 0.05), 0);
  if (z < 0.33 && dist() < 0.05) {
    // Cobbles.
    const u = (abs(x) > abs(y) ? y + 5 : x) + 9, row = floor(z / 0.16), c = u / 0.3 + 0.5 * (row & 1), g = min(abs(c - round(c)) * 0.3, abs(z / 0.16 - round(z / 0.16)) * 0.16);
    if (g < 0.024) swell(-0.035), paint(-1, 1);
  }
  // Turf hanging over the stones.
  const rag = 0.12 * noise(x * 5, y * 5, 2, 3);
  add(smax(rect(x, y, 0.98, 0.98, 0.22) - 0.02, abs(z - 0.34) - 0.02 - rag, 0.05) * 0.8, 2);
  if (z > 0.3) {
    // Walls, and the roof that swallows them, arched up over the door and a little over the window.
    const arch = (0.46 * smooth(0.42, 0.16, abs(x - 0.06)) + 0.08 * smooth(0.3, 0.1, abs(x - 0.68))) * smooth(0.25, -0.1, y);
    add(max(rect(x - 0.02, y - 0.16, 0.9, 0.8, 0.3), -0.52 - Y, z - 0.94 - arch * 0.8, 0.3 - z) * 0.7, 4);
    const a = x * x, b = ((y - 0.27 - 0.2 * smooth(-0.1, -0.4, x) * smooth(0.4, -0.2, y)) / 0.76) ** 2, c = hypot(a, b) ** 1.4, roof = smax(((c + (max(0, z - 0.76) / 0.64) ** 2.8) ** 0.35714 - 1) * 0.62, 0.86 + arch - z, 0.1);
    if (roof < 0.15) {
      const leaf = 0.07 * (noise(x * 9, y * 9, z * 9, 7) - 0.5) + 0.04 * (noise(x * 17, y * 17, z * 17, 2) - 0.5);
      add((roof - leaf) * 0.7, 3);
    } else add(roof - 0.08, 3);
    if (Y < -0.3) {
      // Round door in the middle with a round window over it, another window to the right.
      const r = hypot(x - 0.06, max(h, 0) + min(h + 0.1, 0) * 0.5);
      add(smax(abs(r - 0.26) - 0.055, abs(Y + 0.54) - 0.09, 0.03), 5);
      add(max(r - 0.22, abs(Y + 0.5) - 0.05), 6);
      const w = min(hypot(x - 0.68, h) - 0.17, hypot(x - 0.06, h - 0.45) - 0.12);
      add(smax(abs(w) - 0.05, abs(Y + 0.54) - 0.08, 0.03), 5);
      add(max(w - 0.03, abs(Y + 0.5) - 0.05), 6);
      // Turret with a low cone of tiles.
      const t = hypot(x + 0.56, Y + 0.44);
      add(max(t - 0.29, abs(z - 0.6) - 0.26) * 0.8, 4);
      add(smax(abs(hypot(x + 0.56, h) - 0.14) - 0.045, abs(Y + 0.72) - 0.05, 0.02) * 0.8, 5);
      add(max(hypot(x + 0.56, h) - 0.11, abs(Y + 0.69) - 0.05) * 0.8, 6);
    }
    const t = hypot(x + 0.56, Y + 0.42), cone = smax((hypot(t, max(0, z - 0.5) * 0.9) - 0.52) * 0.66, 0.8 - z, 0.05);
    add(cone, 7);
    if (material() === 7 && cone < 0.04) swell(0.016 * sin(t * 48) + 0.005 * cos(atan2(Y + 0.42, x + 0.56) * 12));
    if (x > 0.7) {
      const w = hypot(y - 0.3, z - 0.66);
      add(smax(abs(w - 0.16) - 0.045, abs(x - 0.92) - 0.07, 0.03), 5);
      add(max(w - 0.14, abs(x - 0.88) - 0.06), 6);
    }
    // Chimney with a wide cap.
    add(limb(x, y, z, 0.62, 0.56, 1.0, 0.62, 0.58, 1.32, 0.12), 4);
    add(smax(egg(x - 0.62, y - 0.58, z - 1.32, 0.24, 0.23, 0.18), 1.29 - z, 0.04), 10);
    // Fence, flowers.
    if (y < -0.3) {
      const a = (x - 0.46) * 0.98 + (y + 0.78) * 0.2, b = (y + 0.78) * 0.98 - (x - 0.46) * 0.2;
      add(limb(every(a, 5, 0.21), b, z, 0, 0, 0.33, 0, 0.06, 0.62, 0.06), 9);
      add(limb(a, b, z, -0.46, -0.03, 0.54, 0.46, -0.03, 0.5, 0.045), 9);
      const f = atan2(y + 0.82, x + 0.66), k = hypot(x + 0.66, y + 0.82);
      add((egg(x + 0.66, y + 0.82, z - 0.48, 0.19, 0.17, 0.15) + 0.025 * cos(f * 6) * smooth(0, 0.1, k)) * 0.8, 8);
      add(egg(x + 0.34, y + 0.87, z - 0.45, 0.12, 0.11, 0.11), 8);
    }
  }
  return dist();
}, { name: 'Timber Haven: Peaceful', step: 0.6 });

// --- Booper-Omniclectic: Leafy -------------------------------------------------------------------------------------------------
// A broad leaf of seven blades that nearly fills the clear top of a plain key.

const leafyBlades = [[0, 0.92, 0.2], [0.84, 0.9, 0.19], [-0.84, 0.9, 0.19], [1.7, 0.7, 0.15], [-1.7, 0.7, 0.15], [2.5, 0.44, 0.1], [-2.5, 0.44, 0.1], [PI, 0.52, 0.06]];
// Distance to the leaf, and how far from the rib of its nearest blade.
const leafyLeaf = (p, q) => {
  let d = hypot(p, q) - 0.06, h = 1;
  for (const [a, L, w] of leafyBlades) {
    const u = p * sin(a) + q * cos(a), t = abs(p * cos(a) - q * sin(a)), k = clamp(u / L);
    const half = w * sin(PI * k ** 1.15) * (1.12 - 0.42 * ((k * 3.4) % 1)) + 0.015 * (1 - k), e = u < 0 || u > L ? hypot(u - clamp(u, 0, L), t) : (t - half) * 0.75;
    if (e < d) { d = e; h = t / w; }
  }
  return [d, h];
};

model('3fbac83b', 'Booper-Omniclectic', 'Leafy', 'body glass leaf', { glass: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.79, 0.08, 0.02, 1.02), 0);
  if (z > 0.85) {
    paint(rect(x, y - 0.04, 0.72, 0.72, 0.16), 1);
    const [d, h] = leafyLeaf(x, y + 0.2);
    raise(d, 0.04 + 0.04 * clamp(1 - h), 2, 0.02);
  }
  return dist();
}, { step: 0.75 });

// --- Latrialum: Encapsulated: Year of the Rabbit -------------------------------------------------------------------------------
// A plain key with a deep window, and an egg of a rabbit's head floating in it. Each sale painted its own face on it.

const lunarRabbit = (x, y) => max(smin(disc(x, y + 0.12, 0.47, 0.47), line(abs(x), y, 0.3, 0.02, 0.24, 0.42, 0.155), 0.1), -rect(x, y - 0.6, 0.105, 0.36, 0.05));

model('42794d64', 'Latrialum', 'Encapsulated: Year of the Rabbit', 'body glass rabbit edge', { glass: 'body', edge: 'rabbit' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.1, 0.06, 1), 0);
  if (z > 0.78) {
    const w = rect(x, y - 0.03, 0.68, 0.68, 0.18);
    paint(w, 1);
    if (abs(w) < 0.05) swell(-0.02 * clamp(1 - abs(w) / 0.03));
    const r = lunarRabbit(x / 1.12, y / 1.12 - 0.02) * 1.12;
    raise(r, 0.03, 2, 0.02);
    if (material() === 2 && r > -0.045) paint(-1, 3);
  }
  return dist();
}, { step: 0.85 });

// --- Dreadkeys: Altered Ego -----------------------------------------------------------------------------------------------------
// A wide skull floating up through the top of a clear key, big whirlpools in its sockets and paint running out of them.

model('af2f9285', 'Dreadkeys', 'Altered Ego', 'body skull eye drip tooth socket', { skull: 'body', eye: 'skull', drip: 'eye', tooth: 'skull', socket: 'skull' }, (x, y, z) => {
  const ax = abs(x), t = z - 0.98;
  begin();
  add(cap(x, y, z, 0.78, 0.2, 0, 0.98), 0);
  if (z > 0.6) {
    // Brow, cheekbones and the long middle of the face.
    melt(egg(ax - 0.4, y - 0.24, t + 0.04, 0.44, 0.47, 0.2), 0.06, 1);
    melt(egg(ax - 0.6, y + 0.24, t + 0.05, 0.22, 0.2, 0.18), 0.08, 1);
    melt(box(x, y + 0.28, t + 0.02, 0.38, 0.44, 0.17, 0.13), 0.1, 1);
    // Bridge of the nose between two ridges, and the hole under it.
    melt(limb(ax, y, t, 0.05, 0.44, 0.14, 0.15, -0.1, 0.15, 0.065, 0.055), 0.06, 1);
    const p = ax - 0.44, q = y - 0.25;
    melt(hypot(disc(p, q, 0.33, 0.35), t - 0.14) - 0.06, 0.05, 1);
    carve(egg(p, q, t - 0.21, 0.31, 0.33, 0.25), 0.03, 5);
    add(coil(p, q, t - 0.06, 0.28, 2, 0.06, x > 0 ? 0.1 : 0.6), 2);
    // Paint over the lower lid, running down in three thick strings.
    add(max(hypot(disc(p, q, 0.31, 0.33), t - 0.17) - 0.065, q + 0.17), 3);
    for (const [a, b] of [[-0.17, 0.48], [0.0, 0.72], [0.17, 0.52]]) add(limb(p, q, t, a, -0.27, 0.17, a, -b, 0.12, 0.055, 0.072), 3);
    carve(max(egg(ax - 0.06, y + 0.17, t - 0.18, 0.08, 0.17, 0.15), 0.02 - t), 0.03, 5);
    // One row of long uneven teeth along the front edge.
    const u = every(x, 6, 0.145), i = x - u;
    add(egg(u, y + 0.73 - 0.28 * i * i + 0.025 * sin(i * 31), t + 0.0, 0.077, 0.135, 0.14), 4);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#e8e6e0' } });

// --- CYSM: Ice Cube --------------------------------------------------------------------------------------------------------------
// A key halfway through melting: the top has run over the edges in thick slow tongues.

const iceTongues = [[-0.42, 0.5, 0.15], [0.26, 0.64, 0.12]];

model('9c6d47f3', 'CYSM', 'Ice Cube', 'body', {}, (x, y, z) => {
  begin();
  const ax = abs(x), ay = abs(y);
  add(cap(x, y, z, 0.62, 0.2, 0.04, 0.98), 0);
  // The coat that has slipped down: gone in arches along the sides, all the way down at the corners.
  const c = min(ax, ay), arch = 0.62 - 0.55 * smooth(0.5, 0.82, c);
  melt(smax(cap(x, y, z, 0.7, 0.2, 0.04, 1.03) - 0.02, arch - z, 0.12) * 0.85, 0.08, 0);
  for (const [a, b, r] of iceTongues) {
    const o = 1 - 0.34 * b;
    if (y < 0) melt(limb(x, y, z, a * 0.95, -0.66, 0.78, a, -o, b, r * 0.7, r), 0.12, 0);
    else melt(limb(x, y, z, -a * 0.95, 0.68, 0.78, -a, o, b, r * 0.7, r), 0.12, 0);
    if (x > 0) melt(limb(x, y, z, 0.66, a * 0.95, 0.78, o, a, b, r * 0.7, r), 0.12, 0);
    else melt(limb(x, y, z, -0.66, -a * 0.95, 0.78, -o, -a, b, r * 0.7, r), 0.12, 0);
  }
  if (dist() < 0.06) swell(0.035 * (noise(x * 2.2, y * 2.2, z * 2, 4) - 0.5));
  return max(dist(), -z);
}, { step: 0.7 });

// --- EchoppCaps: GlassKey -----------------------------------------------------------------------------------------------------------
// A plain key with a pair of round spectacles on, their frame as thick as a finger.

const glassKeyArm = [0.6, 0.34, 1.08, 0.07, 0.78, 0.34, 1.0, 0.07, 0.86, 0.3, 0.74, 0.07, 0.92, 0.2, 0.52, 0.08];

model('6f7a6239', 'EchoppCaps', 'GlassKey', 'body frame', {}, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.72, 0.1, 0.02, 1.02), 0);
  add(ring(ax - 0.365, y - 0.3, (z - 1.07) * 0.9, 0.225, 0.095), 1);
  add(limb(ax, y, z, 0, 0.33, 1.1, 0.12, 0.31, 1.08, 0.075), 1);
  add(tube(ax, y, z, glassKeyArm), 1);
  return dist();
}, { step: 0.8 });

// --- Black Mage Caps: Mage Hat V3 -----------------------------------------------------------------------------------------------
// A tall, sharp-cornered key with a crooked wizard's hat laid flat on it.

const mageHatCone = [-0.34, -0.12, -0.21, 0.12, -0.11, 0.36, -0.01, 0.5, 0.1, 0.54, 0.2, 0.44, 0.27, 0.36, 0.4, 0.42, 0.37, 0.28, 0.25, 0.22, 0.24, 0.04, 0.33, -0.22, 0.1, -0.3, -0.14, -0.26];
const mageHatBand = [-0.33, -0.17, -0.16, -0.27, 0.08, -0.31, 0.34, -0.28];

model('8ff9ed2a', 'Black Mage Caps', 'Mage Hat V3', 'body hat', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.62, 0.05, 0.02, 1.2), 0);
  if (z > 1.0) {
    const w = y - 0.05, b = mageHatBand;
    const brim = disc((x - 0.02) * 0.99 - (w + 0.25) * 0.12, (w + 0.25) * 0.99 + (x - 0.02) * 0.12, 0.51, 0.19);
    const band = min(line(x, w, b[0], b[1], b[2], b[3], 0.032), line(x, w, b[2], b[3], b[4], b[5], 0.032), line(x, w, b[4], b[5], b[6], b[7], 0.032));
    raise(max(min(brim, poly(x, w, mageHatCone)), -band), 0.075, 1, 0.03);
  }
  return dist();
}, { step: 0.8 });

// --- Goldenstar Keycap: Hogzilla ---------------------------------------------------------------------
// A shouting warrior in the skin of a boar: its head is his hood, snout and tusks hang over his brow,
// and the trotters are tied up on both sides of his chin.

const HOG_STRAP = [0.62, -0.1, 0.34, 0.12, 0.6, -0.42, 0.34, 0.12, 0.48, -0.74, 0.32, 0.12, 0.26, -1.0, 0.26, 0.1];
const HOG_TUSK = [0.42, -0.14, 0.62, 0.08, 0.56, -0.08, 0.66, 0.09, 0.62, 0.08, 0.68, 0.07, 0.6, 0.24, 0.7, 0.03];

model('66f849ac', 'Goldenstar Keycap', 'Hogzilla', 'body ear spike snout nostril tusk eye face mouth lip hoof bead strap', { ear: 'body', snout: 'body', strap: 'body', tusk: 'spike', hoof: 'spike', bead: 'hoof', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.1, 0.12, 0.2), 0);
  // Tufts of fur, laid like shingles down the sides.
  if (n < 0.4 && dist() < 0.16) swell(0.13 * scales((ax > abs(y) ? y : x) + 5, z + 5, 0.3, 0.25) - 0.06);
  if (n > -0.5) {
    // The boar: a broad skull with a heavy brow, cupped ears standing up at the corners, a wide flat snout.
    const tuft = 0.02 * sin(ax * 13 + 3 * sin(v * 9)) * sin(v * 17 + 2 * sin(ax * 7));
    melt(egg(x, v - 0.54, n - 0.12, 0.84, 0.46, 0.42) - tuft, 0.08, 0);
    melt(limb(ax, v, n, 0.16, 0.42, 0.52, 0.72, 0.62, 0.34, 0.12, 0.11), 0.08, 0);
    carve(egg(ax - 0.52, v - 0.42, n - 0.52, 0.2, 0.08, 0.14), 0.04, 0);
    add(egg(ax - 0.5, v - 0.42, n - 0.4, 0.12, 0.065, 0.08), 6);
    melt(limb(ax, v, n, 0.36, 0.27, 0.44, 0.74, 0.32, 0.26, 0.08, 0.1), 0.06, 0);
    add(smin(egg(ax - 0.85, v - 0.74, n - 0.2, 0.2, 0.29, 0.24), limb(ax, v, n, 0.88, 0.8, 0.22, 0.95, 1.06, 0.3, 0.13, 0.05), 0.08), 1);
    carve(egg(ax - 0.8, v - 0.76, n - 0.42, 0.1, 0.22, 0.2), 0.04, 1);
    // The man under it: an open mouth, a pointed chin.
    if (v < 0.2) {
      add(egg(x * (1.04 - 0.44 * v), v + 0.42, n - 0.2, 0.74, 0.56, 0.4), 7);
      if (n > 0.2) {
        melt(limb(x, v, n, 0, -0.1, 0.5, 0, -0.33, 0.62, 0.06, 0.09), 0.06, 7);
        melt(egg(x, v + 0.61, n - 0.46, 0.36, 0.2, 0.15), 0.05, 9);
        carve(egg(x, v + 0.61 - 0.2 * x * x, n - 0.64, 0.27, 0.115, 0.17), 0.03, 8);
        add(egg(x, v + 0.665 - 0.2 * x * x, n - 0.52, 0.21, 0.045, 0.07), 9);
        melt(egg(x, v + 0.88, n - 0.36, 0.17, 0.1, 0.12), 0.06, 7);
      }
      // Plaited straps, beads, trotters.
      add(tube(ax, v, n, HOG_STRAP) - 0.025 * sin(v * 30 + ax * 14), 12);
      add(egg((ax - 0.72) * 0.9 + (v + 0.2) * 0.44, (v + 0.2) * 0.9 - (ax - 0.72) * 0.44, n - 0.38, 0.12, 0.18, 0.13), 11);
      add(egg(ax - 0.38, v + 0.93, n - 0.32, 0.1, 0.13, 0.11), 11);
      const p = ax - 0.79, q = v + 0.6;
      add(smin(egg(p, q, n - 0.37, 0.22, 0.21, 0.21), egg(abs(p) - 0.075, q + 0.12, n - 0.46, 0.1, 0.12, 0.12), 0.03), 10);
    }
    const w = v - 0.06 + 0.55 * (n - 0.6);
    if (n > 0.2) {
      melt(limb(x, v, n, 0, 0.44, 0.34, 0, 0.16, 0.6, 0.28, 0.3), 0.08, 0);
      add(smax(egg(x, v - 0.07, n - 0.66, 0.43, 0.36 - 0.05 * clamp(ax * 3 - 0.2), 0.36), n - 0.9 - 0.1 * v, 0.12), 3);
      carve(egg(ax - 0.16, v - 0.03, n - 0.94, 0.08, 0.1, 0.12), 0.03, 4);
      add(tube(ax, v, n, HOG_TUSK), 5);
      add(limb(ax, v, n, 0.46, -0.08, 0.7, 0.44, 0.12, 0.74, 0.06, 0.02), 5);
    }
    // Horns of bone down the middle of the skull, a smaller one either side.
    add(limb(x, v, n, 0, 0.58, 0.44, 0, 0.7, 0.92, 0.17, 0.03), 2);
    add(limb(x, v, n, 0, 0.92, 0.2, 0, 1.16, 0.56, 0.18, 0.03), 2);
    add(limb(ax, v, n, 0.38, 0.86, 0.2, 0.43, 1.06, 0.46, 0.12, 0.025), 2);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#c8402c', nostril: '#1c1718', mouth: '#2a1a1c' } });

// --- Goldenstar Keycap: Anatomy Velites ----------------------------------------------------------------
// The lion hood cut down the middle, as square as the key: fur, muzzle and a calm face on the left; brain, bone and a
// stitched skull on the right. One fang hangs on each side of the cut, and a row of claws closes the bottom.

/** Folds of a brain: fat rolls with narrow grooves between them. */
const anatomyBrain = (p, q, r, k = 1) => 0.075 * smooth(0, 0.75, abs(sin(15 * noise(p * 2.7 * k + 3, q * 2.7 * k + 3, r * 2 + 3, 5))));

const AVEL_CURL = [0.46, -0.3, 0.4, 0.07, 0.66, -0.42, 0.38, 0.11, 0.74, -0.64, 0.32, 0.12, 0.64, -0.84, 0.32, 0.1, 0.54, -0.78, 0.38, 0.07];
const AVEL_FLESH = [0.08, -0.12, 0.44, 0.1, 0.42, -0.12, 0.48, 0.13, 0.78, -0.24, 0.36, 0.15, 0.92, -0.5, 0.2, 0.15, 0.9, -0.86, 0.12, 0.14];
const AVEL_MANE = [0.56, -0.24, 0.42, 0.11, 0.74, -0.44, 0.36, 0.16, 0.74, -0.7, 0.32, 0.17, 0.58, -0.86, 0.32, 0.12];

model('75290f20', 'Goldenstar Keycap', 'Anatomy Velites', 'body mane brain bone eye pupil nose fang skin lip skull flesh curl pad seam claw', { mane: 'body', flesh: 'brain', curl: 'flesh', pad: 'mane', lip: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, left = x < 0;
  begin();
  add(wedge(x, y, z, 0.94, 0.16, 1.02, 0.24, 0.2), left ? 0 : 11);
  if (dist() > 0.8) return dist() - 0.55;
  // The head over it: a block with soft corners, its front laid back.
  const block = smax(box(x, y - 0.1, z - 0.98, 0.93, 0.85, 0.48, 0.24), n - 0.46, 0.16);
  if (dist() < 0.1) {
    if (left) swell(0.035 * sin((x < y ? y : x) * 15 + 3 * sin(z * 7)));
    else swell(0.04 * sin(z * 16 + 1.6 * sin((ax > abs(y) ? y : x) * 5)));
  }
  if (n < -0.55) return dist();
  // The mouth the two half faces look out of.
  if (v < 0.1) {
    carve(egg(x, v + 0.56, n - 0.5, 0.66, 0.48, 0.3), 0.06, left ? 0 : 11);
    add(egg(x * (0.94 - 0.24 * v), v + 0.48, n - 0.08, 0.66, 0.5, 0.38), left ? 8 : 10);
    if (n > 0.2) {
      if (left) {
        melt(tube(ax, v, n, [0, -0.57, 0.47, 0.065, 0.18, -0.57, 0.45, 0.065, 0.36, -0.64, 0.36, 0.035]), 0.03, 9);
        melt(tube(ax, v, n, [0, -0.69, 0.45, 0.065, 0.18, -0.69, 0.42, 0.055, 0.32, -0.66, 0.35, 0.035]), 0.03, 9);
      } else {
        const t = abs(abs(x * 9 - floor(x * 9)) - 0.5) * 0.19;
        carve(max(abs(v + 0.7 - t) - 0.026, x - 0.42), 0.015, 14);
      }
    }
    // Locks of the mane curl in from both sides.
    if (left) add(tube(ax, v, n, AVEL_MANE) - 0.02 * sin(ax * 30 - v * 14), 1);
    else { add(tube(x, v, n, AVEL_FLESH) - 0.018 * sin((v + 0.3 * x) * 44), 11); add(tube(x, v, n, AVEL_CURL), 12); }
    add(egg(ax - 0.98, v + 0.34, n + 0.06, 0.1, 0.22, 0.18), 13);
    if (v < -0.7) {
      add(egg(every(ax - 0.52, 3, 0.2), v + 0.95, n - 0.26, 0.095, 0.09, 0.13), 15);
      add(egg(x, v + 0.95, n - 0.26, 0.17, 0.1, 0.14), 13);
    }
  }
  if (left) {
    // Fur: brow, cheek and muzzle combed back from the nose, an ear laid flat at the corner.
    const comb = 0.03 * sin(atan2(v + 0.1, ax + 0.1) * 17 + 3 * sin(hypot(ax, v) * 9));
    add(smax(smax(block - comb, -0.24 - v, 0.12), x, 0.02), 0);
    add(smax(egg(ax - 0.24, v - 0.02, n - 0.42, 0.32, 0.27, 0.26) - comb * 0.8, x, 0.02), 0);
    add(limb(ax, v, n, 0.74, 0.62, 0.34, 0.95, 0.86, 0.34, 0.18, 0.08), 0);
    carve(limb(ax, v, n, 0.78, 0.64, 0.54, 0.93, 0.8, 0.48, 0.08, 0.04), 0.03, 13);
    if (n > 0.2) {
      melt(tube(ax, v, n, [0.1, 0.38, 0.54, 0.08, 0.4, 0.5, 0.48, 0.09, 0.7, 0.6, 0.3, 0.07]) - comb * 0.6, 0.05, 0);
      carve(egg((ax - 0.42) * 0.95 + (v - 0.32) * 0.3, (v - 0.32) * 0.95 - (ax - 0.42) * 0.3, n - 0.54, 0.2, 0.085, 0.12), 0.04, 0);
      add(egg((ax - 0.42) * 0.95 + (v - 0.32) * 0.3, (v - 0.32) * 0.95 - (ax - 0.42) * 0.3, n - 0.44, 0.17, 0.08, 0.09), 4);
      add(smax(egg(ax - 0.06, v - 0.13, n - 0.66, 0.17, 0.13, 0.13), x, 0.02), 6);
    }
  } else {
    add(smax(max(block + 0.02 - anatomyBrain(x, v, n), -0.1 - v), -x, 0.02), 2);
    // The plate of bone round the eye, broken off along the top and drawn out to the cheek.
    const plate = poly(x, v, [-0.02, 0.58, 0.5, 0.6, 1.1, 0.52, 1.1, 0.0, 0.7, -0.08, 0.46, -0.06, 0.24, -0.02, -0.02, 0.02]);
    add(smax(plate - 0.02, block - 0.08, 0.05), 3);
    if (n > 0.2) {
      melt(smax(egg(x - 0.04, v - 0.12, n - 0.5, 0.24, 0.2, 0.22), -x, 0.02), 0.08, 3);
      melt(tube(x, v, n, [0.1, 0.36, 0.56, 0.08, 0.42, 0.52, 0.56, 0.09, 0.84, 0.44, 0.4, 0.08]), 0.1, 3);
      melt(tube(x, v, n, [0.28, 0.02, 0.54, 0.08, 0.62, 0.02, 0.5, 0.09, 0.92, 0.12, 0.32, 0.08]), 0.1, 3);
      carve(egg(x - 0.47, v - 0.27, n - 0.66, 0.26, 0.18, 0.2), 0.04, 14);
      add(egg(x - 0.47, v - 0.27, n - 0.46, 0.2, 0.15, 0.15), 4);
      paint(ball(x - 0.47, v - 0.27, n - 0.6, 0.08), 5);
    }
  }
  if (n > 0.2 && v < 0.2) add(limb(ax, v, n, 0.2, -0.1, 0.58, 0.18, -0.46, 0.66, 0.115, 0.03), 7);
  return dist();
}, { step: 0.62, defaults: { eye: '#e8b838', pupil: '#1c1a1e', nose: '#2a2428', fang: '#f0e4c4', seam: '#211c20', claw: '#e8e2d6' } });

// --- Goldenstar Keycap: Anatomy Wooloo -----------------------------------------------------------------
// The girl under the ram, cut down the middle: a wide eye and red lips on the left, a bare skull sewn
// shut on the right. The ram above her is cut the same way.

const AWOO_HORN = [0.36, 0.88, -0.02, 0.18, 0.66, 0.88, -0.1, 0.21, 0.86, 0.66, -0.12, 0.21, 0.88, 0.4, 0.0, 0.19];

model('90b74812', 'Goldenstar Keycap', 'Anatomy Wooloo', 'body right horn tip ram nose bone tooth face eye pupil lip skull socket paw', { right: 'body', tip: 'horn', ram: 'horn', bone: 'skull', tooth: 'bone', paw: 'tip', nose: 'ram' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, left = x < 0;
  const hair = left ? 0 : 1;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.06, 0.04, 0.22), hair);
  if (dist() > 0.9) return dist() - 0.65;
  if (dist() < 0.1) swell(0.04 * sin((ax > abs(y) ? y : x) * 15 + 2.5 * sin(z * 6)));
  if (n < -0.55) return dist();
  // Hair in thick locks all round the face, and a fringe swept off the brow to both sides.
  const a = atan2(x, v + 0.3), r = hypot(x, v + 0.3);
  add(egg(x, v + 0.28, n - 0.06, 0.95, 0.76, 0.48) - 0.035 * sin(r * 24 + 3 * a) - 0.03 * sin(a * 7), hair);
  carve(egg(x, v + 0.38, n - 0.62, 0.74, 0.64, 0.32), 0.06, hair);
  add(egg(x * (1 - 0.14 * v + 0.4 * max(0, -0.5 - v)), v + 0.37, n - 0.26, 0.76, 0.66, 0.4), left ? 8 : 12);
  if (n > 0.1) {
    add(tube(ax, v, n, [0, 0.31, 0.62, 0.1, 0.34, 0.28, 0.58, 0.11, 0.68, 0.08, 0.42, 0.13, 0.86, -0.26, 0.26, 0.13, 0.82, -0.68, 0.2, 0.13]) - 0.022 * sin(r * 36 - 2 * a), hair);
    melt(smax(limb(x, v, n, 0, -0.08, 0.64, 0, -0.38, 0.72, 0.05, left ? 0.08 : 0.04), left ? x : -x, 0.02), 0.04, left ? 8 : 12);
    if (left) {
      carve(egg(ax - 0.35, v + 0.17, n - 0.76, 0.25, 0.2, 0.16), 0.03, 10);
      add(egg(ax - 0.35, v + 0.17, n - 0.56, 0.22, 0.185, 0.09), 9);
      paint(disc(ax - 0.34, v + 0.16, 0.095), 10);
      paint(min(disc(ax - 0.39, v + 0.09, 0.05), disc(ax - 0.27, v + 0.23, 0.03)), 8);
      add(smax(egg(ax - 0.1, v + 0.64, n - 0.6, 0.27, 0.07, 0.1), x, 0.02), 11);
      add(smax(egg(ax - 0.07, v + 0.75, n - 0.57, 0.21, 0.07, 0.1), x, 0.02), 11);
    } else {
      carve(egg((x - 0.36) * 0.97 - (v + 0.14) * 0.24, (v + 0.14) * 0.97 + (x - 0.36) * 0.24, n - 0.66, 0.23, 0.15, 0.2), 0.03, 13);
      carve(max(abs(v + 0.7 - 0.14 * x - abs(abs(x * 5.8 - floor(x * 5.8)) - 0.5) * 0.26) - 0.028, x - 0.53, 0.3 - n), 0.015, 13);
      carve(egg(x - 0.07, v + 0.4, n - 0.73, 0.035, 0.05, 0.08), 0.02, 13);
    }
  }
  // The ram: half a head with its nose on, half a skull with teeth.
  if (v > 0.1) {
    const h = left ? 4 : 6;
    add(egg(x, v - 0.72, n - 0.22, 0.54, 0.34, 0.42), h);
    melt(limb(ax, v, n, 0.12, 0.7, 0.46, 0.1, 0.42, 0.68, 0.24, 0.15), 0.06, h);
    melt(limb(ax, v, n, 0.2, 0.82, 0.52, 0.48, 0.72, 0.42, 0.08, 0.08), 0.05, h);
    if (left) {
      add(egg(ax - 0.36, v - 0.67, n - 0.56, 0.1, 0.06, 0.08), 9);
      add(smax(egg(ax - 0.09, v - 0.34, n - 0.78, 0.13, 0.09, 0.09), x, 0.02), 5);
    } else {
      carve(egg(x - 0.35, v - 0.66, n - 0.62, 0.13, 0.11, 0.2), 0.03, 13);
      carve(egg(x - 0.09, v - 0.42, n - 0.86, 0.045, 0.08, 0.1), 0.02, 13);
      add(egg(every(x - 0.18, 3, 0.115), v - 0.27, n - 0.68, 0.05, 0.075, 0.07), 7);
    }
    // Ram horns round the corners of the cap, the points turned out and up in front.
    add(tube(ax, v, n, AWOO_HORN) - 0.02 * sin(atan2(v - 0.6, ax - 0.5) * 16), 2);
    add(tube(ax, v, n, [0.76, 0.36, 0.26, 0.2, 0.88, 0.5, 0.34, 0.16, 1.02, 0.8, 0.4, 0.025]) - 0.008 * sin(ax * 40), 3);
  }
  if (v < -0.4) add(egg(ax - 0.72, v + 0.88, n - 0.24, 0.21, 0.16, 0.22) - 0.025 * cos((ax - 0.72) * 46), 14);
  return dist();
}, { step: 0.62, defaults: { eye: '#e8a030', pupil: '#201c22', lip: '#c02c38', socket: '#211c22' } });

// --- Goldenstar Keycap: Anatomy Bara -------------------------------------------------------------------
// The temple beast cut down the middle, as square as the key: scowl, moustache and beard on the left; brain, skull, ribs
// and gut on the right. Two blocky folded ears fill the top corners, and a fat ring still hangs from its half a nose.

const ABAR_BEARD = [[0.66, 0.02, 0.9, -0.3, 0.15], [0.6, -0.28, 0.86, -0.62, 0.17], [0.44, -0.56, 0.62, -0.9, 0.16], [0.24, -0.66, 0.32, -1.0, 0.14], [0.06, -0.68, 0.08, -1.0, 0.12]];

model('b1d9b54b', 'Goldenstar Keycap', 'Anatomy Bara', 'body face nose ring tusk eye pupil mark ear hair skull brain rib flesh gap', { ear: 'body', hair: 'body', nose: 'face', flesh: 'brain', rib: 'skull', mark: 'nose', tusk: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, left = x < 0;
  begin();
  add(wedge(x, y, z, 0.93, 0.18, 1.14, 0.18, 0.2), left ? 0 : v > -0.36 ? 14 : 13);
  if (dist() > 0.8) return dist() - 0.55;
  const block = smax(box(x, y - 0.1, z - 0.98, 0.92, 0.84, 0.47, 0.22), n - 0.22, 0.16);
  if (dist() < 0.1 && left) swell(0.04 * sin((ax > abs(y) ? y : x) * 16 + 2.5 * sin(z * 6)));
  if (n < -0.55) return dist();
  // Ears at the corners, wide at the top and folded inside.
  if (v > 0.2) add(smax(poly(ax, v, [0.52, 0.72, 0.84, 0.36, 1.0, 0.5, 1.03, 0.98, 0.58, 0.98]) - 0.02, abs(n - 0.24) - 0.24 + 0.1 * smooth(0.14, 0.02, abs(ax - 0.62 - 0.35 * (v - 0.6))), 0.07) * 0.9, 8);
  if (left) {
    add(smax(max(block - 0.02 * sin(ax * 22 + 3 * sin(v * 5)), 0.1 - v), x, 0.02), 9);
    add(egg(every(x + 0.36, 4, 0.17), v - 0.88 + 0.3 * x * x, n - 0.12, 0.1, 0.16, 0.2), 9);
    if (v < 0.2) for (const [bx, by, cx, cy, r] of ABAR_BEARD) add(limb(ax, v, n, bx, by, 0.32 - 0.16 * bx, cx, cy, 0.24 - 0.16 * bx, r * 0.9, r) - 0.02 * sin((ax * (cy - by) - v * (cx - bx)) * 120), 0);
    add(smax(egg(x, v - 0.26, n - 0.12, 0.8, 0.66, 0.42), x, 0.02), 1);
    add(limb(ax, v, n, 0.74, 0.2, 0.2, 0.96, 0.3, 0.2, 0.13, 0.07), 1);
  } else {
    add(smax(max(block - anatomyBrain(x, v, n, 1.15), 0.1 - v), -x, 0.02), 11);
    // Ribs reach round the side, three of them, over a dark gap.
    for (let i = 0; i < 3; i++) add(tube(x, v, n, [0.5, 0.06 - i * 0.2, 0.36, 0.07, 0.8, 0.08 - i * 0.22, 0.28, 0.08, 1.02, 0.04 - i * 0.24, 0, 0.08, 1.04, -0.02 - i * 0.24, -0.4, 0.07]), 12);
    if (v < -0.2) add(egg(x - 0.56, v + 0.76, n - 0.14, 0.5, 0.32, 0.3) - 0.09 * scales(x * 0.9 + v * 0.3 + 5, v - 0.2 * x + 5, 0.3, 0.21), 13);
    // The skull: forehead, cheekbone and a long jaw down to the chin.
    add(smax(egg(x, v - 0.26, n - 0.1, 0.74, 0.48, 0.44), -x, 0.02), 10);
    melt(limb(x, v, n, 0.36, 0.08, 0.38, 0.82, 0.3, 0.22, 0.12, 0.09), 0.05, 10);
    add(smax(poly(x, v, [-0.02, -0.1, 0.34, -0.06, 0.56, -0.34, 0.44, -0.6, 0.24, -0.92, -0.02, -0.9]) - 0.02, abs(n - 0.24) - 0.2, 0.08), 10);
  }
  if (n > 0.15) {
    if (left) {
      melt(tube(ax, v, n, [0.12, 0.36, 0.52, 0.09, 0.4, 0.46, 0.46, 0.09, 0.62, 0.46, 0.32, 0.07]), 0.09, 1);
      carve(egg(ax - 0.47, v - 0.28, n - 0.52, 0.2, 0.1, 0.14), 0.04, 1);
      add(egg(ax - 0.46, v - 0.27, n - 0.4, 0.14, 0.09, 0.08), 5);
      paint(ball(ax - 0.44, v - 0.27, n - 0.5, 0.055), 6);
      melt(limb(ax, v, n, 0.4, 0.02, 0.44, 0.68, 0.06, 0.28, 0.12, 0.1), 0.05, 1);
      const s = (x + 0.36) * 0.9 - (v - 0.7) * 0.44, t = (v - 0.7) * 0.9 + (x + 0.36) * 0.44;
      add(box(every(s, 3, 0.15), t, n - 0.46, 0.035, 0.09, 0.09, 0.025), 7);
      // Upper lip over the tusk, lower lip under it.
      melt(egg(ax - 0.3, v + 0.24, n - 0.42, 0.34, 0.14, 0.2), 0.05, 1);
      add(tube(ax, v, n, [0, -0.6, 0.46, 0.1, 0.3, -0.56, 0.42, 0.1, 0.52, -0.48, 0.34, 0.07]), 1);
      add(smax(egg(ax - 0.09, v - 0.07, n - 0.58, 0.32, 0.23, 0.26), x, 0.02), 2);
    } else {
      carve(egg(x - 0.4, v - 0.24, n - 0.56, 0.26, 0.2, 0.22), 0.03, 14);
      add(ball(x - 0.4, v - 0.24, n - 0.32, 0.13), 5);
      paint(ball(x - 0.4, v - 0.24, n - 0.46, 0.065), 6);
      melt(smax(egg(x, v - 0.1, n - 0.5, 0.16, 0.16, 0.14), -x, 0.02), 0.05, 10);
      carve(egg(x - 0.09, v - 0.0, n - 0.64, 0.06, 0.1, 0.12), 0.02, 14);
    }
    add(egg(every(x, 5, 0.16), v + 0.38, n - 0.5, 0.075, 0.1, 0.09), 4);
    if (!left) add(egg(every(x - 0.21, 3, 0.15), v + 0.56, n - 0.46, 0.07, 0.085, 0.08), 4);
    add(limb(ax, v, n, 0.46, -0.48, 0.48, 0.7, -0.1, 0.56, 0.14, 0.03), 4);
    const rv = v + 0.1;
    add(max(hypot(hypot(x - 0.02, rv) - 0.25, n - 0.74 + 0.1 * rv) - 0.095, rv - 0.06), 3);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#e8902c', pupil: '#1e1a1e', gap: '#1d1a1e' } });

// --- Goldenstar Keycap: Anatomy Sokratis ---------------------------------------------------------------
// The owl of letters cut down the middle, as square as the key, under one plaited band: a round eye in a fan of feathers
// with its lens on the left, bone, brain and three fat bare fingers on the right. The broad beak hangs over the cut.

const ASOK_LEAF = [-0.7, 0.76, 0.38, 0.16, -0.5, 0.86, 0.38, 0.15, -0.3, 0.8, 0.4, 0.1, -0.24, 0.68, 0.42, 0.08, -0.12, 0.66, 0.42, 0.05];

model('cbe95fc', 'Goldenstar Keycap', 'Anatomy Sokratis', 'body wood leaf brain braid ruff eye pupil lens beak bone socket finger flesh drop', { wood: 'body', leaf: 'braid', ruff: 'body', finger: 'bone', drop: 'beak', flesh: 'brain' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, left = x < 0;
  begin();
  add(wedge(x, y, z, 0.95, 0.18, 1.16, 0.22, 0.2), left ? 0 : 13);
  if (dist() > 0.8) return dist() - 0.55;
  const block = smax(box(x, y - 0.1, z - 0.98, 0.93, 0.84, 0.45, 0.22), n - 0.28, 0.16);
  if (dist() < 0.1) {
    if (!left) swell(0.02 * sin(z * 24 + 3 * sin((ax > abs(y) ? y : x) * 5)));
    else if (v < 0.1) swell(0.07 * scales((ax > abs(y) ? y : x) + 5, z, 0.3, 0.2) - 0.03);
  }
  if (n < -0.55) return dist();
  if (v > 0.2) {
    // Above the band: a stump with a curled shoot on it, and the brain.
    if (left) {
      add(smax(max(block, 0.3 - v), x, 0.02) - 0.012 * sin(v * 40 + 3 * sin(x * 7)), 1);
      add(tube(x, v, n, ASOK_LEAF), 2);
    } else add(smax(max(block - anatomyBrain(x, v, n, 1.1), 0.24 - v), -x, 0.02), 3);
  }
  // Two cords twisted together, with a thorn over each eye.
  const s = x * 9;
  const sweep = 0.48 - 0.24 * x * x, front = 0.42 - 0.22 * x ** 4;
  if (v > -0.2) {
    const p = v - sweep, q = n - front;
    add(min(hypot(p - 0.075 * sin(s), q - 0.05 * cos(s)), hypot(p + 0.075 * sin(s), q + 0.05 * cos(s))) * 0.8 - 0.075 + max(0, ax - 1.0), 4);
    add(limb(ax, v, n, 0.64, 0.42, 0.36, 0.76, 0.7, 0.42, 0.085, 0.025), 4);
  }
  if (v < 0.36) {
    const u = x + 0.44, w = v + 0.18;
    if (left) {
      // The fan: long feathers standing out all round the eye.
      const d = hypot(u, w), t = atan2(w, u);
      add(smax(egg(u, w, n - 0.2, 0.58, 0.53, 0.32) - 0.045 * sin(t * 19) * smooth(0.27, 0.4, d), x - 0.02, 0.03), 5);
      if (n > 0.2) {
        melt(hypot(d - 0.3, n - 0.47) - 0.045, 0.03, 5);
        add(egg(u, w, n - 0.39, 0.28, 0.255, 0.17), 6);
        paint(ball(u, w, n - 0.54, 0.12), 7);
      }
    } else {
      // The bone round the other eye, pointed at the cheek, with a square socket.
      const plate = poly(x, v, [-0.02, 0.24, 0.5, 0.22, 0.88, 0.1, 0.8, -0.2, 0.92, -0.5, 0.56, -0.54, 0.24, -0.4, -0.02, -0.34]);
      add(smax(plate, egg(x, v + 0.1, n + 0.02, 1.1, 0.96, 0.52), 0.05), 10);
      if (n > 0.2) {
        carve(max(rect((x - 0.42) + 0.2 * (v + 0.13), v + 0.13, 0.24, 0.18, 0.08), 0.34 - n), 0.03, 11);
        add(ball(x - 0.42, v + 0.13, n - 0.28, 0.13), 6);
        paint(ball(x - 0.42, v + 0.13, n - 0.4, 0.065), 7);
      }
      // Fingers folded across the breast.
      for (let i = 0; i < 3; i++) add(tube(x, v, n, [0.34 + 0.06 * i, -0.56 - i * 0.18, 0.38, 0.085, 0.66, -0.6 - i * 0.17, 0.36, 0.09, 0.96, -0.52 - i * 0.16, 0.12, 0.09]), 12);
    }
  }
  if (n > 0.2 && v < 0.2) {
    add(ball(x + 0.15, v + 0.14, n - 0.62, 0.125), 8);
    // A crumpled beak, broad at the top, and three drops of down below the fan.
    add(tube(x, v, n, [0.04, -0.22, 0.52, 0.12, 0.02, -0.42, 0.6, 0.19, 0.0, -0.66, 0.6, 0.06]), 9);
    melt(egg(ax - 0.17, v + 0.42, n - 0.5, 0.12, 0.13, 0.12), 0.05, 9);
    if (left) add(limb(every(x + 0.27, 3, 0.19), v, n, 0, -0.66, 0.38, 0, -0.84, 0.34, 0.05, 0.08), 14);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#e0b040', pupil: '#201c22', lens: '#eceaf0', socket: '#241f26' } });

// --- Goldenstar Keycap: Unipilot -----------------------------------------------------------------------
// A pilot with a duck's bill, looking out of a tall helmet that is all mouth: a visor right across the top with a gem and
// a badge, a row of teeth under it and another on the lower jaw, headphones on the sides, a hand in each corner.

model('117ba81b', 'Goldenstar Keycap', 'Unipilot', 'body visor tooth hair horn face eye glint bill hand phone core gem badge jaw', { visor: 'body', phone: 'body', core: 'phone', jaw: 'body', horn: 'gem', badge: 'visor' }, (x, y, z) => {
  // The front stands steeper than most: v runs up it and n out of it.
  const ax = abs(x), Z = z - 0.6, v = y * 0.6 + Z * 0.8, n = Z * 0.6 - y * 0.8;
  begin();
  const shell = smax(cap(x, y, z, 0.9, 0.26, 0, 1.52), n - 0.34, 0.16);
  add(shell, 0);
  if (shell > 0.5) return shell - 0.25;
  // Bolts and slots along the bottom of the sides.
  if (z < 0.4 && shell < 0.05) carve(min(ball(y + 0.62, z - 0.2, 0, 0.05), rect(y - 0.1, z - 0.18, 0.3, 0.035, 0.03)) + (ax > abs(y) ? 0 : 9), 0.02, 2 + 12);
  // Headphones: a tall ring with a boss in it on each side.
  if (ax > 0.6) {
    const p = y + 0.14 - 0.3 * (z - 0.82), q = z - 0.82;
    add(smax(disc(p, q, 0.36, 0.46), abs(ax - 0.88) - 0.16, 0.06), 10);
    add(smax(disc(p, q, 0.21, 0.28), abs(ax - 0.92) - 0.17, 0.05), 11);
  }
  if (n > -0.3) {
    // The open mouth with the pilot in it.
    const w = v + 0.06, hole = rect(x, w, 0.78, 0.62, 0.3);
    carve(max(hole, 0.0 - n), 0.04, 3);
    if (n > -0.1) {
      add(smax(egg(x, w, n - 0.02, 0.84, 0.74, 0.42), hole - 0.02, 0.03), 5);
      // Fringe parted round a stub of horn.
      for (const [bx, by, cx, cy] of [[0.08, 0.38, 0.2, 0.17], [0.27, 0.38, 0.44, 0.19], [0.5, 0.34, 0.66, 0.06], [0.7, 0.2, 0.74, -0.2]]) add(limb(ax, w, n, bx, by, 0.38 - 0.18 * bx, cx, cy, 0.47 - 0.32 * cx, 0.15, 0.05), 3);
      add(limb(x, w, n, 0, 0.24, 0.44, 0, 0.34, 0.7, 0.1, 0.03), 4);
      add(egg(ax - 0.44, w + 0.03, n - 0.33, 0.15, 0.17, 0.1), 6);
      paint(disc(ax - 0.4, w - 0.04, 0.055), 7);
      // The bill, as wide as the face, with a seam across and one down.
      add(egg(x, w + 0.3, n - 0.32, 0.6, 0.25, 0.32), 8);
      sink(min(max(abs(w + 0.34 - 0.3 * x * x) - 0.018, ax - 0.5), max(ax - 0.016, abs(w + 0.28) - 0.18)), 0.03, 8, 0.015);
    }
    // Visor round the front and the temples, a lip along the lower jaw, a row of teeth along each.
    add(smax(smax(shell - 0.07, abs(v - 0.75 + 0.1 * x * x) - 0.18, 0.06), -0.12 - n, 0.05), 1);
    if (v > 0) add(egg(every(x, 7, 0.215), v - 0.5 + 0.14 * x * x, n - 0.44 + 0.1 * x * x, 0.12, 0.16, 0.14), 2);
    if (v < -0.1) {
      add(smax(smax(shell - 0.09, abs(v + 0.78 - 0.1 * x * x) - 0.1, 0.06), ax - 0.84, 0.05), 14);
      add(egg(every(x, 7, 0.205), v + 0.61 - 0.12 * x * x, n - 0.42 + 0.1 * x * x, 0.115, 0.13, 0.14), 2);
    }
    add(egg(ax - 0.74, v + 0.42, n - 0.4, 0.15, 0.17, 0.15), 9);
    // Gem in a collar at the top, a round badge beside it.
    add(hypot(hypot(x, v - 0.86) - 0.18, n - 0.35) - 0.075, 1);
    add(ball(x, v - 0.86, n - 0.35, 0.17), 12);
    add(smax(disc(x - 0.45, v - 0.76, 0.13), abs(n - 0.42) - 0.06, 0.03), 13);
  }
  return dist();
}, { step: 0.65, defaults: { tooth: '#f2ece0', hand: '#f2ece0', eye: '#1c1a1e', glint: '#f4f2f0', hair: '#2c2422', face: '#f2ece4', bill: '#f0a030' } });

// --- Goldenstar Keycap: Magnus -------------------------------------------------------------------------
// A viking under the hide of a horned beast: two fat upright horns, a crumpled skull as wide as the key that comes to
// a point over his nose, and below it nothing but moustache and a beard as round as a pumpkin, held by two clasps.

const MAG_HORN = [0.6, 0.44, 0.1, 0.25, 0.8, 0.52, 0.24, 0.29, 0.87, 0.76, 0.36, 0.25, 0.82, 0.98, 0.44, 0.16, 0.7, 1.14, 0.46, 0.04];

model('5c33db4d', 'Goldenstar Keycap', 'Magnus', 'body hide horn skin stache tooth beard clasp strap bead claw', { strap: 'body', claw: 'horn', skin: 'hide' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.4, 0.98, 0.1, 0.24), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Fur in short overlapping tufts.
  if (dist() < 0.14) swell(0.08 * scales((ax > abs(y) ? y : x) + 5, z + 5, 0.24, 0.2) - 0.04);
  if (n > -0.4) {
    if (v > -0.3) for (let i = 0; i < 4; i++) add(limb(ax, v, n, 0.62, 0.3 - i * 0.13, 0.28, 0.98, 0.24 - i * 0.17, 0.2 - i * 0.02, 0.13, 0.05), 0);
    // Straps down both sides with three beads on each.
    add(tube(ax, v, n, [0.86, -0.1, 0.2, 0.14, 0.88, -0.46, 0.18, 0.16, 0.66, -0.9, 0.16, 0.14]), 8);
    add(min(ball(ax - 0.87, v + 0.2, n - 0.32, 0.09), ball(ax - 0.9, v + 0.44, n - 0.32, 0.105), ball(ax - 0.84, v + 0.7, n - 0.3, 0.125)), 9);
    add(egg(every(x, 4, 0.27), v + 0.98, n - 0.18, 0.11, 0.09, 0.12), 10);
    // Face, moustache, a row of teeth, then the beard in deep ribs.
    add(egg(x, v + 0.14, n - 0.24, 0.62, 0.32, 0.3), 3);
    if (v < 0.1) {
      const a = atan2(x, n + 0.1);
      add(egg(x, v + 0.6, n - 0.2, 0.7, 0.43, 0.5) - 0.055 * smooth(0, 0.7, abs(sin(a * 9 + 0.2 * sin(v * 9)))) * smooth(0.46, 0.2, abs(v + 0.6)), 6);
      add(egg(x, v + 0.33, n - 0.6, 0.22, 0.055, 0.08), 5);
      add(tube(ax, v, n, [0.08, -0.22, 0.54, 0.1, 0.34, -0.2, 0.55, 0.14, 0.62, -0.3, 0.42, 0.05]), 4);
      add(box(ax - 0.47, v + 0.55, n - 0.57 + 0.55 * (ax - 0.47), 0.15, 0.1, 0.1, 0.03), 7);
      carve(box(ax - 0.47, v + 0.55, n - 0.69 + 0.55 * (ax - 0.47), 0.07, 0.04, 0.05, 0.01), 0.01, 6);
    }
    // The hide: broad over the brow, drawn in to a nose, hollow where the eyes were.
    if (v > -0.5) {
      const crease = 0.05 * (noise(x * 3 + 3, v * 3 + 3, n * 3 + 3, 7) - 0.5) + 0.01 * sin(ax * 18 + 5 * sin(v * 6));
      const tip = 1 + 1.5 * smooth(0.25, -0.4, v);
      add(smin(egg(x, v - 0.46, n - 0.22, 0.78, 0.48, 0.5), egg(x * tip, v - 0.02, n - 0.5, 0.62, 0.46, 0.38) * 0.75, 0.14) - crease, 1);
      melt(limb(ax, v, n, 0.12, 0.46, 0.66, 0.6, 0.36, 0.44, 0.09, 0.08), 0.06, 1);
      if (n > 0.3) {
        carve(egg((ax - 0.42) * 0.9 - (v - 0.2) * 0.4, (v - 0.2) * 0.9 + (ax - 0.42) * 0.4, n - 0.74, 0.2, 0.1, 0.24), 0.05, 1);
        carve(limb(x, v, n, 0, 0.4, 0.84, 0, -0.36, 0.86, 0.03, 0.04), 0.05, 1);
      }
    }
    add(tube(ax, v, n, MAG_HORN) - 0.022 * sin(v * 20 - ax * 14), 2);
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#f2ece0' } });

// --- P.Craft Studio: Limited Raffle: Butora ------------------------------------------------------------
// A guardian mask from the opera, as broad as the key: a round horned beast for a crest between two white cords, beads
// along the brow, worked pads at the temples, ropes down the sides, and tusks in a wide red mouth.

const BUT_HORN = [0.18, 0.62, 0.48, 0.17, 0.48, 0.6, 0.52, 0.15, 0.7, 0.7, 0.5, 0.11, 0.84, 0.94, 0.46, 0.03];
const BUT_CORD = [0.6, 1.0, 0.24, 0.055, 0.68, 0.76, 0.44, 0.06, 0.58, 0.46, 0.58, 0.06, 0.42, 0.24, 0.66, 0.055, 0.3, 0.08, 0.7, 0.035];

model('e1aecdb7', 'P.Craft Studio', 'Limited Raffle - Butora', 'body crest cord bead pad stud rope face eye lip tusk chin', { stud: 'pad', rope: 'cord', chin: 'lip', face: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.2, 0.2, 0.22), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (n > -0.6) {
    // Ropes and folds hang down each side, one behind the other.
    add(tube(ax, v, n, [0.84, 0.86, -0.1, 0.12, 0.98, 0.3, 0.02, 0.12, 0.98, -0.4, 0.02, 0.12, 0.84, -0.9, 0.0, 0.11]) - 0.02 * sin(v * 42), 6);
    add(tube(ax, v, n, [0.98, 0.7, -0.24, 0.09, 1.04, 0.0, -0.2, 0.1, 1.0, -0.8, -0.24, 0.1]), 2);
    add(tube(ax, v, n, [0.76, -0.16, 0.2, 0.1, 0.78, -0.5, 0.16, 0.1, 0.6, -0.86, 0.14, 0.1]) - 0.018 * sin(v * 50), 6);
    // Temple pads with a rosette.
    add(smax(poly(ax, v, [0.5, 0.42, 0.94, 0.46, 0.94, 0.08, 0.86, -0.28, 0.66, -0.28, 0.54, 0.02]) - 0.03, abs(n - 0.32) - 0.13, 0.05), 4);
    const p = ax - 0.75, q = v - 0.06, r = hypot(p, q);
    if (n > 0.3 && r < 0.2) raise(r - 0.12 - 0.025 * cos(atan2(q, p) * 8), 0.03, 5, 0.02);
    // The face: hard brows, slit eyes, a flat nose.
    if (v < 0.4) {
      add(egg(x * (1 - 0.12 * v), v + 0.42, n - 0.14, 0.78, 0.64, 0.45), 7);
      if (n > 0.2) {
        melt(tube(ax, v, n, [0.1, -0.13, 0.56, 0.07, 0.34, -0.05, 0.54, 0.075, 0.58, 0.04, 0.38, 0.06]), 0.05, 7);
        carve(egg((ax - 0.29) * 0.92 + (v + 0.19) * 0.38, (v + 0.19) * 0.92 - (ax - 0.29) * 0.38, n - 0.6, 0.2, 0.075, 0.14), 0.03, 0);
        add(egg((ax - 0.28) * 0.92 + (v + 0.19) * 0.38, (v + 0.19) * 0.92 - (ax - 0.28) * 0.38, n - 0.48, 0.17, 0.062, 0.08), 8);
        melt(limb(x, v, n, 0, -0.06, 0.54, 0, -0.3, 0.68, 0.07, 0.1), 0.05, 7);
        melt(egg(ax - 0.15, v + 0.36, n - 0.62, 0.14, 0.1, 0.1), 0.04, 7);
        melt(egg(ax - 0.54, v + 0.42, n - 0.4, 0.2, 0.17, 0.14), 0.06, 7);
        // Mouth: a bowed upper lip, teeth, a tusk each side, a thick lower lip on a jutting chin.
        add(tube(ax, v, n, [0, -0.52, 0.65, 0.085, 0.24, -0.5, 0.6, 0.1, 0.56, -0.66, 0.42, 0.08]), 9);
        add(egg(every(x, 5, 0.15), v + 0.66, n - 0.57, 0.078, 0.11, 0.1), 10);
        add(tube(ax, v, n, [0.38, -0.72, 0.56, 0.12, 0.49, -0.62, 0.66, 0.1, 0.62, -0.42, 0.7, 0.03]), 10);
        add(tube(ax, v, n, [0, -0.81, 0.6, 0.095, 0.28, -0.8, 0.54, 0.095, 0.52, -0.74, 0.4, 0.06]), 9);
        melt(egg(x, v + 0.96, n - 0.42, 0.42, 0.13, 0.17), 0.05, 11);
      }
      add(egg(every(x, 8, 0.19), v + 0.98, n - 0.18, 0.09, 0.1, 0.12), 6);
    }
    // Brow band and its beads, dipping under the crest.
    const dip = 0.7 * ax * ax * (1.4 - ax), out = 0.66 - 0.3 * ax * ax;
    add(max(hypot(v - dip, n - out + 0.05) - 0.1, ax - 0.94), 0);
    add(hypot(every(x, 11, 0.172), v - dip, n - out - 0.06) - 0.07, 3);
    // The crest: a small beast's round head with wide thick horns, nose down on the beads.
    if (v > -0.1) {
      const ring = 0.022 * cos(atan2(v - 0.4, x) * 7) * smooth(0.12, 0.26, hypot(x, v - 0.4));
      add(smin(egg(x, v - 0.44, n - 0.56, 0.36, 0.35, 0.34), egg(x, v - 0.24, n - 0.78, 0.18, 0.12, 0.12), 0.08) - ring, 1);
      add(tube(ax, v, n, BUT_HORN), 1);
      add(limb(x, v, n, 0, 0.76, 0.56, 0, 1.02, 0.6, 0.12, 0.02), 1);
      add(tube(ax, v, n, BUT_CORD), 2);
    }
  }
  return dist();
}, { name: 'Limited Raffle: Butora', step: 0.6, defaults: { eye: '#f0ece4' } });

// --- Gaia’s Creature: Aubrey ---------------------------------------------------------------------------
// A small elf queen hiding behind a low rock with only her eyes over the edge. Her crown goes right round her head and
// runs down into her cape, and a fat animal nearly as wide as her face sits in it.

const AUB_POINTS = [[0, 0.46, 0.26, 0.78], [0.68, 0.38, 0.28, 0.8], [1.3, 0.3, 0.23, 0.86]];

model('b0dc8cff', 'Gaia’s Creature', 'Aubrey', 'body face eye blush mark hair crown panel gem pearl ear hand pet muzzle nose', { ear: 'face', hand: 'face', panel: 'crown', pearl: 'hand', muzzle: 'pet', nose: 'eye', mark: 'gem' }, (x, Y, z) => {
  // Above the rock everything leans back, so that both faces can be seen from above.
  const ax = abs(x), y = Y - 0.48 * max(0, z - 0.36);
  begin();
  // The rock: a low block, split and chipped.
  const rock = cap(x, y, z, 0.86, 0.06, 0, 0.38), chip = z < 0.6 && rock < 0.2 ? noise(x * 3 + 3, y * 3 + 3, z * 5, 4) : 0.5;
  add(rock - 0.06 * chip, 0);
  if (dist() < 0.06 && z < 0.42) swell(-0.05 * smooth(0.82, 1, sin((ax > abs(y) ? y : x) * 15 + 2.5 * sin(z * 9))));
  add(limb(x, y, z, -0.74, -0.76, 0.33, 0.74, -0.76, 0.33, 0.12 + 0.05 * chip), 0);
  if (z < 0.14) return dist();
  // Her head: hair below the crown, the cape above and behind it. rim is the height over the plane of the crown.
  const rim = (z - 0.93 + 0.3 * (y + 0.6)) * 0.9, head = egg(x, y - 0.04, z - 0.4, 0.95, 0.86, 0.8);
  if (rim < 0) add(head - 0.02 * sin(atan2(x, y - 0.1) * 18 + 5 * z), 5); else add(head, 7);
  add(hypot(max(head - 0.05, -0.1), rim) - 0.1, 6);
  if (y < 0) {
    // Her face, wide and low, with a fringe combed to both sides and a lock in front of each ear.
    if (rim < 0.1) {
      add(egg(x, y + 0.1, z - 0.42, 0.76, 0.82, 0.5), 1);
      if (y < -0.4) {
        add(ball(ax - 0.3, y + 0.79, z - 0.58, 0.08), 2);
        paint(max(disc(ax - 0.47, z - 0.46, 0.1, 0.055), y + 0.4), 3);
        paint(min(disc(x, z - 0.73, 0.04, 0.07), disc(ax - 0.08, z - 0.76, 0.035, 0.05)), 4);
      }
      add(tube(ax, y, z, [0.03, -0.62, 0.86, 0.1, 0.36, -0.61, 0.81, 0.12, 0.66, -0.55, 0.64, 0.14, 0.76, -0.52, 0.36, 0.13]) - 0.014 * sin((ax + z) * 34), 5);
      add(egg(ax - 0.52, y + 0.82, z - 0.42, 0.13, 0.12, 0.11), 11);
    }
    // Five pointed plates stand on the band, each with its stone.
    for (const [a, h, w, R] of AUB_POINTS) {
      const s = sin(a), c = cos(a), p = ax * s - (y - 0.08) * c, u = ax * c + (y - 0.08) * s, f = p - R - 0.12 * rim;
      const e = max((abs(u) / w + (max(0, rim) / h) ** 1.6 - 1) * w * 0.8, -rim);
      add(smax(e, abs(f) - 0.07, 0.03), 6);
      if (a) { paint(max(e + 0.045, -f), 7); add(ball(u, rim - 0.13, f - 0.08, 0.06), 9); }
      else add(egg(u, rim - 0.2, f - 0.08, 0.1, 0.18, 0.08), 8);
    }
  }
  // Ears, long and level.
  add(limb(ax, y, z, 0.74, -0.28, 0.56, 1.03, -0.14, 0.62, 0.14, 0.045), 10);
  carve(limb(ax, y, z, 0.8, -0.4, 0.6, 0.98, -0.24, 0.65, 0.06, 0.03), 0.03, 10);
  // The animal: a big round head on a fat body, small ears, a snout, and stubby arms over the crown.
  if (z > 0.9) {
    add(egg(x, y + 0.02, z - 1.3, 0.52, 0.47, 0.41), 12);
    melt(egg(x, y - 0.22, z - 1.08, 0.58, 0.5, 0.34), 0.08, 12);
    add(egg(ax - 0.4, y - 0.02, z - 1.58, 0.14, 0.09, 0.13), 12);
    add(egg(ax - 0.4, y + 0.42, z - 1.1, 0.12, 0.13, 0.11), 12);
    if (y < -0.2) {
      add(egg(x, y + 0.42, z - 1.26, 0.23, 0.17, 0.14), 13);
      add(egg(x, y + 0.55, z - 1.34, 0.075, 0.055, 0.055), 14);
      add(egg(ax - 0.27, y + 0.37, z - 1.44, 0.095, 0.075, 0.1), 2);
    }
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#1c191c', blush: '#ec9c8c', face: '#f6ecdc' } });

// --- Gaia’s Creature: Finn -----------------------------------------------------------------------------
// A boy whose head fills the key, looking over a low brick wall: a fat beret with a buckle, a thick ragged fringe, a scar
// over one eye, one gloved hand on the bricks and a satchel on his back.

const FINN_FRINGE = [[-0.62, 0.08, -0.8, -0.26], [-0.36, 0.16, -0.5, -0.2], [-0.1, 0.19, -0.16, -0.2], [0.17, 0.19, 0.2, -0.12], [0.43, 0.14, 0.54, -0.14], [0.65, 0.04, 0.82, -0.22]];

model('f77a282f', 'Gaia’s Creature', 'Finn', 'body face eye blush scar hair hat band buckle ear hand cuff bag strap', { ear: 'face', band: 'hat', buckle: 'band', hand: 'hat', cuff: 'band', bag: 'hat', strap: 'band' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The wall, two courses of brick.
  add(cap(x, y, z, 0.94, 0.03, 0, 0.4), 0);
  if (z < 0.6 && dist() < 0.06) {
    const u = ax > abs(y) ? y : x, row = z > 0.2 ? 1 : 0;
    const joint = min(abs(z - 0.2), abs(every(u + 0.17 * row, 7, 0.44)), z > 0.36 ? abs(every((ax > abs(y) ? x : u) + 0.17, 7, 0.44)) : 9);
    swell(-0.045 * smooth(0.045, 0.0, joint) + 0.02 * noise(x * 4 + 3, y * 4 + 3, z * 4, 6));
  }
  if (z < 0.2) return dist();
  // His head, and the satchel on the back corner.
  add(egg(x, y - 0.1, z - 0.6, 0.9, 0.88, 0.54), 1);
  add(box(x - 0.72, y - 0.52, z - 0.6, 0.26, 0.3, 0.36, 0.12), 12);
  add(box(x - 0.98, y - 0.5, z - 0.74, 0.05, 0.1, 0.12, 0.03), 8);
  add(tube(x, y, z, [0.74, 0.0, 1.06, 0.08, 0.92, 0.2, 0.92, 0.08, 1.02, 0.44, 0.66, 0.08, 1.02, 0.5, 0.4, 0.07]), 13);
  if (n > -0.5) {
    add(egg(x, v + 0.32, n - 0.22, 0.84, 0.52, 0.45), 1);
    if (n > 0.1 && v < 0.24) {
      add(egg(ax - 0.32, v + 0.42, n - 0.63, 0.075, 0.085, 0.05), 2);
      paint(disc(ax - 0.47, v + 0.55, 0.11, 0.06), 3);
      // The scar: a stroke with three stitches across it.
      const p = x - 0.44, q = v + 0.24;
      paint(min(line(p, q, -0.1, 0.1, 0.1, -0.1, 0.026), line(p, q, -0.1, 0.0, 0.0, 0.1, 0.022), line(p, q, -0.045, -0.055, 0.055, 0.045, 0.022), line(p, q, 0.01, -0.11, 0.11, -0.01, 0.022)), 4);
    }
    add(egg(ax - 0.89, v + 0.34, n - 0.18, 0.15, 0.2, 0.13), 9);
    carve(egg(ax - 0.91, v + 0.34, n - 0.31, 0.07, 0.12, 0.07), 0.03, 9);
    // Fringe: pointed leaves of hair fanned out from under the hat.
    add(egg(x, v - 0.08, n - 0.14, 0.9, 0.36, 0.46), 5);
    for (const [bx, by, cx, cy] of FINN_FRINGE) add(limb(x, v, n, bx, by, 0.55 - 0.45 * bx * bx, cx, cy, 0.67 - 0.52 * cx * cx, 0.2, 0.045), 5);
    // The beret, puffed out over the band to both sides, a tab and buckle in front.
    add(egg(x, v - 0.68, n - 0.08, 0.94, 0.4, 0.52), 6);
    add(egg(x + 0.5, v - 0.55, n - 0.38, 0.47, 0.31, 0.33), 6);
    add(egg(x - 0.52, v - 0.55, n - 0.38, 0.48, 0.32, 0.34), 6);
    add(box(x, v - 0.53, n - 0.58, 0.15, 0.18, 0.13, 0.05), 7);
    add(box(x, v - 0.48, n - 0.71, 0.11, 0.11, 0.07, 0.025), 8);
    // Hands on the wall.
    add(egg(x - 0.52, v + 0.68, n - 0.64, 0.22, 0.14, 0.14), 10);
    if (material() === 10) paint(abs(x - 0.54) - 0.055, 11);
    add(egg(x + 0.88, v + 0.62, n - 0.38, 0.13, 0.14, 0.14), 10);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#1c191c', blush: '#f0a088', face: '#f6ecdc' } });
