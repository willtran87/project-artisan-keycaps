// Real sculpts, reinterpreted as code. Each one was modelled by eye from archive
// photos; no photo or mesh is used at runtime.
//
//   mats      material names, index = the number passed to add/melt/paint
//   fallback  material to borrow a finish from when a colorway leaves one out
//   defaults  finish of last resort for small details
//   step      ray step scale; lower it when displacement is steep
//   shapes    other shapes under the same name; see shapeOf at the end

import {
  begin, add, melt, carve, paint, swell, dist, smax,
  ball, egg, box, limb, disc, rect, line, poly, down, slab,
  cap, unrollX, unrollY, scales, tube, coil,
} from '../render/sdf.js';

import { octopus } from './parts.js';
import { MODELS } from './models/models.js';
import { MORE } from './models/models80.js';
import { FOUND } from './found/founds.js';
import { addArchive } from './archive.js';
import { CAST, WIDTHS, halfOf, sizeOf } from './sizes.js';
import { SIZED, widened } from './wide/wide.js';
import './wide/wide1.js';
import './wide/wide2.js';
import './wide/wide3.js';
import './wide/wide4.js';
import './wide/wide5.js';
import './wide/wide6.js';
import './wide/wide7.js';
import './wide/casts1.js';
import './wide/casts2.js';
import './wide/casts3.js';
import './wide/casts80.js';
import './wide/casts81.js';
import './wide/casts82.js';
import './wide/wide80.js';
import './wide/wide81.js';

const { abs, max, min, hypot, sin, cos, atan2 } = Math;

// --- Clack Factory: Skull ---------------------------------------------------
// A plain cap with the face sunk into its top: round forehead plate, a strip at
// each temple, slanted sockets, kite nose, square jaw and four hanging teeth.

const SKULL_EYE = [0.13, 0.0, 0.56, 0.2, 0.59, -0.05, 0.46, -0.15, 0.2, -0.15];
const SKULL_NOSE = [0, 0.03, 0.11, -0.16, 0.05, -0.3, 0, -0.34, -0.05, -0.3, -0.11, -0.16];

function skull(x, y, z) {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.76, 0.06, 0), 0);
  if (z > 0.6) {
    const plate = rect(x, y - 0.66, 0.45, 0.4, 0.34);
    melt(slab(line(ax, y, 0.08, 0.07, 0.62, 0.3, 0.06), z, 0.9, 1.12, 0.05), 0.05, 0);
    melt(slab(line(ax, y, 0.26, -0.26, 0.64, -0.24, 0.07), z, 0.9, 1.1, 0.05), 0.05, 0);
    melt(slab(rect(ax - 0.62, y - 0.56, 0.09, 0.2, 0.03), z, 0.9, 1.11, 0.03), 0.02, 0);
    carve(down(abs(plate) - 0.022, z, 0.97), 0.03, 0);
    carve(egg(x, y - 0.62, z - 1.22, 0.4, 0.34, 0.24), 0.04, 0);
    carve(down(poly(ax, y, SKULL_EYE), z, 0.8), 0.03, 1);
    carve(down(poly(x, y, SKULL_NOSE), z, 0.82), 0.03, 1);
    carve(max(rect(ax - 0.72, y + 0.62, 0.23, 0.25, 0.03), 0.98 - z), 0.02, 0);
    carve(down(rect(x, y + 0.66, 0.405, 0.16, 0.05), z, 0.84), 0.03, 1);
    const tooth = abs(abs(ax - 0.2) - 0.1);
    add(limb(tooth, y, z, 0, -0.5, 1.0, 0, -0.7, 0.97, 0.075, 0.085), 0);
  }
  return dist();
}

// --- Ritual Master: Watcher v2 ----------------------------------------------
// A pillow of a cap with two shallow thumb prints in it, long ones that fade out
// below, and a bead of an eye bulging from the upper end of each.

function watcher(x, y, z) {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.44, 0), 0);
  if (z > 0.4) {
    melt(egg(x, y - 0.02, z - 0.7, 0.9, 0.9, 0.4), 0.25, 0);
    carve(egg(ax - 0.41, y - 0.12, z - 1.27, 0.35, 0.48, 0.36), 0.08, 0);
    add(ball(ax - 0.42, y - 0.25, z - 0.92, 0.19), 1);
    paint(ball(ax - 0.4, y - 0.21, z - 1.1, 0.075), 2);
  }
  return dist();
}

// --- CYSM: Keyby --------------------------------------------------------------
// A little slab of a fellow leaning on a cap: a tall flat front with the whole face
// low down on it, tall bead eyes, pill cheeks, stub arms and boots under the edge.

function keyby(x, y, z) {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.07, 0), 0);
  // The slab stands a little proud of the top and runs down the front.
  const front = -0.82 - 0.14 * (1.08 - z), mid = (front + 0.74) / 2;
  if (z > 0.3) add(slab(rect(x, y - mid, 0.69, 0.74 - mid, 0.12), z, 0.42, 1.1, 0.05), 1);
  if (z > 0.8) {
    carve(max(abs(hypot(x, y + 0.36) - 0.115) - 0.024, y + 0.4, 1.02 - z), 0.01, 4);
    add(egg(ax - 0.18, y + 0.2, z - 1.08, 0.1, 0.175, 0.055), 2);
    add(box(ax - 0.43, y + 0.42, z - 1.08, 0.11, 0.06, 0.045, 0.04), 3);
  }
  add(limb(ax, y, z, 0.8, -0.42, 0.78, 0.97, -0.62, 0.56, 0.08, 0.125), 5);
  add(egg(ax - 0.36, y + 0.96, z - 0.3, 0.29, 0.25, 0.2), 6);
  return dist();
}

// --- Hello Caps: Bongo Cat v2 -------------------------------------------------
// Triangle ears leaning back off the far corners, button eyes set wide, a puffy
// two-lobed muzzle and round paws hung over the front edge.

const EAR = [-0.4, -0.1, 0.3, -0.1, 0.07, 0.63];
const EAR_IN = [-0.31, -0.03, 0.24, -0.03, 0.06, 0.51];

function bongo(x, y, z) {
  const ax = abs(x), s = x < 0 ? -1 : 1;
  begin();
  add(cap(x, y, z, 0.86, 0.2, 0), 0);
  if (y > 0.3 && z > 0.6) {
    // Ear space: w across, h up to the tip, d out of the face.
    const h = (y - 0.62) * 0.5 + (z - 0.98) * 0.866, d = (z - 0.98) * 0.5 - (y - 0.62) * 0.866;
    const w = ax - 0.56 - 0.1 * h;
    const ear = poly(w, h, EAR);
    melt(smax(ear - 0.02, abs(d + 0.03) - 0.09, 0.08), 0.07, 0);
    if (h > 0.04 && d > -0.13) {
      paint(ear - 0.04, 11);
      paint(max(poly(w, h, EAR_IN), -d), 1);
    }
  }
  if (z > 0.8) {
    paint(max(min(rect(x, y - 0.56, 0.06, 0.24, 0.05), rect(ax - 0.2, y - 0.58, 0.06, 0.2, 0.05)), 0.9 - z), 9);
    paint(max(disc(ax - 0.61, y - 0.0, 0.11, 0.085), 0.8 - z), 8);
    paint(max(disc(x, y - 0.06, 0.36, 0.24), 0.9 - z), 10);
    melt(egg(ax - 0.16, y + 0.05, z - 1.02, 0.22, 0.17, 0.15), 0.05, 10);
    carve(max(line(x, y, 0, 0.02, 0, -0.2, 0.02), 1.08 - z), 0.02, 10);
    add(egg(x, y - 0.06, z - 1.15, 0.075, 0.055, 0.05), 4);
    add(egg(ax - 0.42, y - 0.13, z - 1.03, 0.15, 0.16, 0.06), 2);
    paint(disc(x - s * 0.42 + 0.045, y - 0.19, 0.05, 0.06) + max(0, 1.0 - z), 3);
    paint(disc(x - s * 0.42 - 0.05, y - 0.08, 0.03, 0.035) + max(0, 1.0 - z), 3);
  }
  paint(max(disc(x, z - 0.12, 0.42, 0.4), y + 0.6), 7);
  if (y < 0) {
    // Paw space: the palm faces the typist, tipped upwards.
    const px = ax - 0.68, u = (y + 0.62) * 0.866 + (z - 0.92) * 0.5, n = (z - 0.92) * 0.866 - (y + 0.62) * 0.5;
    add(limb(ax, y, z, 0.78, -0.42, 0.8, 0.68, -0.62, 0.92, 0.27, 0.31), 5);
    if (n > 0.1) {
      add(egg(px, u + 0.09, n - 0.28, 0.12, 0.08, 0.06), 6);
      add(egg(abs(px) - 0.14, u - 0.05, n - 0.265, 0.05, 0.06, 0.045), 6);
      add(egg(px, u - 0.11, n - 0.28, 0.055, 0.06, 0.045), 6);
    }
  }
  return dist();
}

// --- Alpha Keycaps: Keypora ----------------------------------------------------
// The owl: roped brows sweeping up into horns, half-hidden eyes in thick rims, a
// ribbed fan round each eye, whisker plumes, pinecone crown and shaggy chest.

const BROW = [0, 0.03, 1.1, 0.12, 0.28, 0.14, 1.13, 0.135, 0.55, 0.36, 1.13, 0.13, 0.72, 0.6, 1.14, 0.115, 0.77, 0.84, 1.2, 0.065];
const PLUME = [0.07, -0.06, 1.1, 0.06, 0.16, -0.32, 1.1, 0.085, 0.34, -0.56, 1.05, 0.08, 0.56, -0.72, 1.0, 0.06, 0.8, -0.74, 0.92, 0.045];

function keypora(x, y, z) {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.16, 0), 0);
  if (dist() > 0.4) return dist() - 0.25;
  const crown = 0.13 + ax * 0.72 - y, u = unrollX(x, z), v = unrollY(y, z);
  if (crown < 0 && z > 0.85) {
    swell(0.06 * scales(u, -v, 0.2, 0.17));
    paint(-1, 1);
  } else {
    swell(0.055 * scales(u + 0.03 * sin(v * 9), v, 0.15, 0.33));
  }
  if (z > 0.6) {
    // The fan, ribbed outwards from the eye.
    const ex = ax - 0.38, ey = y + 0.02;
    const rib = cos(atan2(ey, ex) * 17), far = hypot(ex, ey);
    const fan = max(disc(ax - 0.45, y + 0.09, 0.42, 0.42 + 0.025 * rib), -crown - 0.1);
    melt(slab(fan, z, 0.7, 1.115 + 0.022 * rib * min(1, far * 4) - 0.1 * max(0, far - 0.25), 0.06), 0.03, 3);
    // Eye and its rim, tipped up at the outer end.
    const p = ex * 0.95 + ey * 0.3, q = ey * 0.95 - ex * 0.3;
    const eye = disc(p, q, 0.18, 0.15);
    carve(max(eye, 1.04 - z), 0.02, 4);
    paint(max(eye - 0.01, 0.9 - z), 4);
    add(hypot(eye - 0.03, z - 1.09) - 0.045, 5);
    const twist = 0.014 * sin((ax * 0.8 - y * 0.75) * 36);
    melt(tube(ax, y, z, PLUME) + 0.012 * sin((ax * 0.85 + y * 0.5) * 60), 0.03, 7);
    add(tube(ax, y, z, BROW) + twist, 2);
    add(limb(x, y, z, 0, -0.06, 1.16, 0, -0.33, 1.13, 0.08, 0.062), 6);
  }
  return dist();
}

// --- Bro Caps: BroBot BBV2 -------------------------------------------------------
// Armour plate over the top half of a plain cap, slabs for brows, slot eyes, a
// seam above the chin guard, a block front and back and a flat disc on each side.

const BOT_BROW = [0.045, 0.1, 0.73, 0.3, 0.73, 0.6, 0.045, 0.42];
const BOT_EYE = [0.17, -0.05, 0.52, 0.03, 0.6, 0.12, 0.6, 0.3, 0.13, 0.16];
const BOT_CHEEK = [1, 0.2, 0.66, 0.2, 0.66, 0.0, 0.57, -0.1, 0.57, -0.24, 0.66, -0.36, 1, -0.36];

function brobot(x, y, z) {
  const ax = abs(x);
  begin();
  const shell = cap(x, y, z, 0.8, 0.04, 0);
  add(shell, 0);
  paint(0.7 - z, 1);
  add(max(hypot(y + 0.02, z - 0.42) - 0.31, shell - 0.05, 0.6 - ax), 4);
  if (z > 0.6) {
    carve(down(poly(ax, y, BOT_CHEEK), z, 0.84), 0.02, 0);
    add(max(slab(rect(x, y + 0.57, 0.9, 0.21, 0.02), z, 0.7, 1.11, 0.03), shell - 0.06), 1);
    add(slab(poly(ax, y, BOT_BROW), z, 0.9, 1.15, 0.03), 1);
    carve(down(max(poly(ax, y, BOT_EYE), -poly(ax, y, BOT_BROW)), z, 0.96), 0.02, 2);
    add(box(x, y + 0.08, z - 1.06, 0.06, 0.15, 0.1, 0.02), 1);
    add(box(x, y - 0.76, z - 1.0, 0.18, 0.17, 0.19, 0.03), 3);
    add(box(x, y + 0.74, z - 0.98, 0.18, 0.17, 0.19, 0.03), 3);
  }
  return dist();
}

// --- Nightcaps: Moonblanks --------------------------------------------------------
// A crisp, scooped cap that exists to show off the resin, with a thin crescent
// pressed into the front.

function moonblank(x, y, z) {
  begin();
  add(cap(x, y, z, 0.68, 0.03, 0.1), 0);
  if (y < -0.5) {
    const moon = max(disc(x, z - 0.52, 0.21, 0.25), -disc(x - 0.07, z - 0.58, 0.17, 0.2));
    carve(max(moon, y + 0.74), 0.02, 1);
  }
  return dist();
}

// --- Archetype: Kolkrabba (Smooth Boi) ----------------------------------------------
// A heavy bald octopus: brow bumps, small angry eyes at the sides, a broad trunk
// down the front and thick arms rolled up on every side, all on a square base.

const kolkrabba = (x, y, z) => octopus(x, y, z);

// --- Namong: Rudory --------------------------------------------------------------------
// The suit is the whole cap: a thick hood round a wide round face, branching antlers
// off its top corners, small ears at its sides, ball mitts on the front corners and a
// tummy patch between them.

const TILT_C = cos(0.36), TILT_S = sin(0.36);

function rudory(x, y, z) {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.22, 0, 0.84), 0);
  // Head space, tipped towards the typist.
  const hy = (y - 0.14) * TILT_C + (z - 0.94) * TILT_S;
  const hz = (z - 0.94) * TILT_C - (y - 0.14) * TILT_S;
  if (z > 0.3) {
    melt(egg(x, hy, hz, 0.98, 0.82, 0.38), 0.2, 0);
    melt(hypot(disc(x, hy - 0.01, 0.83, 0.67), hz - 0.18) - 0.12, 0.12, 0);
    add(egg(x, hy - 0.01, hz - 0.08, 0.76, 0.61, 0.41), 1);
    if (ball(ax - 0.67, y - 0.66, z - 1.38, 0.52) < dist()) {
      const m = x < 0 ? 4 : 5;
      add(limb(ax, y, z, 0.54, 0.56, 1.1, 0.68, 0.64, 1.38, 0.13, 0.19), m);
      melt(limb(ax, y, z, 0.7, 0.65, 1.38, 0.84, 0.66, 1.46, 0.19, 0.14), 0.04, m);
      melt(limb(ax, y, z, 0.64, 0.65, 1.38, 0.58, 0.66, 1.48, 0.145, 0.11), 0.03, m);
      melt(limb(ax, y, z, 0.6, 0.57, 1.29, 0.46, 0.51, 1.41, 0.1, 0.09), 0.03, m);
    }
    if (dist() > 0.45) return dist() - 0.25; // the rest stays close to the surface
    melt(egg(ax - 0.88, hy - 0.22, hz - 0.16, 0.13, 0.19, 0.14), 0.04, 0);
    paint(egg(ax - 0.89, hy - 0.2, hz - 0.28, 0.085, 0.14, 0.12), 7);
    if (hz > 0.2) {
      paint(disc(ax - 0.46, hy + 0.16, 0.09, 0.06), 9);
      add(egg(ax - 0.37, hy, hz - 0.42, 0.075, 0.1, 0.05), 2);
      melt(egg(ax - 0.09, hy + 0.2, hz - 0.45, 0.12, 0.09, 0.075), 0.03, 1);
      add(egg(x, hy + 0.08, hz - 0.5, 0.09, 0.065, 0.05), 3);
      if (hy > 0.2) {
        add(min(
          limb(ax, hy, hz, 0, 0.42, 0.38, 0, 0.66, 0.44, 0.05, 0.042),
          limb(ax, hy, hz, 0.03, 0.42, 0.38, 0.13, 0.64, 0.42, 0.048, 0.04),
          limb(ax, hy, hz, 0.05, 0.41, 0.38, 0.22, 0.55, 0.4, 0.045, 0.036),
        ), 10);
      }
    }
  }
  if (y < 0) {
    if (y < -0.4) add(smax(dist() - 0.05, disc(x, z - 0.36, 0.52, 0.38), 0.05), 6);
    melt(limb(ax, y, z, 0.84, -0.5, 0.6, 0.76, -0.74, 0.7, 0.2, 0.2), 0.08, 0);
    add(ball(ax - 0.74, y + 0.84, z - 0.76, 0.2), 8);
  }
  return dist();
}

// --- Level caps: Sky Rat ------------------------------------------------------------------
// A pigeon in profile, facing left and drawn in raised outline: small round head,
// thick neck, full chest and a long wing that runs out into the tail.

const BEAK = [-0.32, 0.5, -0.52, 0.42, -0.32, 0.36];
const TORSO = [-0.36, 0.42, -0.39, 0.2, -0.44, -0.04, -0.38, -0.26, -0.2, -0.4, 0.1, -0.42, 0.34, -0.38, 0.56, -0.43, 0.36, -0.14, 0.04, 0.2, -0.05, 0.42];
const WING = [0.0, 0.14, -0.14, 0.0, -0.1, -0.13, 0.16, -0.3, 0.53, -0.41, 0.33, -0.12];

function skyrat(x, y, z) {
  begin();
  // The top face is narrower than it is deep.
  add(smax(cap(x, y, z, 0.76, 0.06, 0.02), (abs(x) - 1 + 0.32 * z) * 0.95, 0.1), 0);
  paint(max(rect(x, y - 0.04, 0.62, 0.7, 0.1), 0.97 - z), 1);
  if (z > 0.85) {
    const v = y - 0.05, top = 0.9 - z;
    const torso = min(poly(x, v, TORSO), disc(x + 0.21, v - 0.46, 0.165, 0.175)) - 0.01;
    const wing = poly(x, v, WING), beak = poly(x, v, BEAK);
    const feet = min(line(x, v, 0.03, -0.42, 0.03, -0.56, 0.04), line(x, v, -0.17, -0.575, 0.2, -0.57, 0.035));
    add(slab(min(torso, beak, feet) - 0.045, z, 0.9, 1.08, 0.02), 2);
    paint(max(min(beak, feet), top), 6);
    paint(max(torso, top), 3);
    paint(max(torso, abs(v - 0.12 - x * 0.15) - 0.13, top), 4);
    paint(max(wing - 0.03, top), 2);
    paint(max(wing + 0.012, top), 5);
    paint(max(disc(x + 0.23, v - 0.46, 0.05), top), 7);
  }
  return dist();
}

// ----------------------------------------------------------------------------------------------

export const SCULPTS = {
  skull: {
    maker: 'Clack Factory', name: 'Skull', archive: 'Solid Color Skulls', map: skull,
    mats: ['body', 'socket'], fallback: { socket: 'body' },
  },
  watcher: {
    maker: 'Ritual Master', name: 'Watcher v2', archive: 'Watcher v2', map: watcher,
    mats: ['body', 'eye', 'pupil'], fallback: { pupil: 'eye' },
  },
  keyby: {
    maker: 'CYSM', name: 'Keyby', archive: 'Keyby', map: keyby,
    mats: ['body', 'face', 'eye', 'cheek', 'smile', 'arm', 'foot'],
    fallback: { face: 'body', smile: 'cheek', arm: 'body' },
  },
  bongo: {
    maker: 'Hello Caps', name: 'Bongo Cat v2', archive: 'Bongo Cat v2', map: bongo,
    mats: ['body', 'ear', 'eye', 'glint', 'nose', 'paw', 'bean', 'belly', 'cheek', 'mark', 'muzzle', 'rim'],
    fallback: { nose: 'eye', paw: 'body', belly: 'body', cheek: 'body', mark: 'body', muzzle: 'body', rim: 'body' },
    defaults: { glint: '#fbf8f0' },
  },
  keypora: {
    maker: 'Alpha Keycaps', name: 'Keypora', archive: 'Keypora', map: keypora, step: 0.7,
    mats: ['body', 'crown', 'brow', 'mask', 'eye', 'rim', 'beak', 'plume'],
    fallback: { crown: 'body', mask: 'brow', beak: 'brow', rim: 'mask', plume: 'mask' },
  },
  brobot: {
    maker: 'Bro Caps', name: 'BroBot BBV2', archive: 'BroBot - BBV2', map: brobot,
    mats: ['body', 'plate', 'eye', 'block', 'ear'],
    fallback: { plate: 'body', eye: 'body', block: 'plate', ear: 'body' },
  },
  moonblank: {
    maker: 'Nightcaps', name: 'Moonblanks', archive: 'Moonblanks', map: moonblank,
    mats: ['body', 'moon'], fallback: { moon: 'body' },
  },
  kolkrabba: {
    maker: 'Archetype', name: 'Kolkrabba', archive: 'Kolkrabba (Smooth Boi)', map: kolkrabba, step: 0.7,
    mats: ['body', 'head', 'eye'], fallback: { head: 'body', eye: 'body' },
  },
  rudory: {
    maker: 'Namong', name: 'Rudory', archive: 'Rudory', map: rudory,
    mats: ['body', 'face', 'eye', 'nose', 'antlerL', 'antlerR', 'belly', 'ear', 'hand', 'cheek', 'tuft'],
    fallback: { antlerR: 'antlerL', hand: 'face', belly: 'face', ear: 'face', cheek: 'face', tuft: 'face', nose: 'eye' },
    defaults: { eye: '#17131a' },
  },
  skyrat: {
    maker: 'Level caps', name: 'Sky Rat', archive: 'Sky Rat', map: skyrat,
    mats: ['body', 'tile', 'line', 'bird', 'neck', 'wing', 'foot', 'eye'],
    fallback: { tile: 'body', neck: 'bird', wing: 'bird' },
    defaults: { eye: '#1a1614', foot: '#d8502c' },
  },
  ...MODELS,
  ...MORE,
  ...FOUND,
};

/** Sculpts modelled from photos. Everything added below is a stand-in shape. */
export const MODELLED = Object.keys(SCULPTS);

addArchive(SCULPTS);

// The archive files some different caps under one name, such as a round and a square one. The
// sculpt then has `shapes`: name -> { of, map, … }, where `of(colorway name, its place in the
// archive's list)` says which colorways are cast in it, and the rest is whatever differs from the
// sculpt itself. Each shape can be drawn by an id of its own, like 'k1234~round'. Those ids are
// left out when SCULPTS is listed, because they are not sculpts to collect.
for (const id of MODELLED) for (const [name, { of, ...own }] of Object.entries(SCULPTS[id].shapes ?? {})) {
  Object.defineProperty(SCULPTS, `${id}~${name}`, { value: { ...SCULPTS[id], shapes: undefined, ...own } });
}

// And a cap for a wider key has a shape as wide as that, which is `half` to either side: 'edenflow~2.25u', or
// 'k1234~round~2u'. They are made when somebody asks for one. A sculpt that was only cast in one size is that size itself.
const widths = WIDTHS.filter((u) => u !== 1);
const asWide = (id, one, u) => {
  const own = { u, half: halfOf(u), ...widened(id, one, u, halfOf(u)) };
  return one.standIn ? Object.create(one, Object.getOwnPropertyDescriptors(own)) : { ...one, shapes: undefined, ...own };   // a stand-in works out what it is made of when somebody asks
};
for (const id of SIZED) for (const own of [id, ...Object.keys(SCULPTS[id].shapes ?? {}).map((name) => `${id}~${name}`)]) for (const u of widths) {
  let made;
  Object.defineProperty(SCULPTS, `${own}~${u}u`, { get: () => (made ??= asWide(own, SCULPTS[own], u)) });
}
for (const [id, { u }] of Object.entries(CAST)) {
  const one = SCULPTS[id];
  let made;
  Object.defineProperty(SCULPTS, id, { enumerable: true, configurable: true, get: () => (made ??= one.standIn ? asWide(id, one, u) : { ...asWide(id, one, u), shapes: one.shapes }) });
}

/** The id to draw a cap by: that of the sculpt, or of the shape under its name that this colorway has. */
export function shapeOf(id, cw) {
  const { shapes, maker } = SCULPTS[id];
  if (!cw || cw.rolled || id.includes('~')) return id;
  const { u } = sizeOf(id, cw.name, maker), wide = u === 1 || CAST[id] ? '' : `~${u}u`;
  if (shapes) for (const name in shapes) if (shapes[name].of(cw.name, cw.at)) return `${id}~${name}${wide}`;
  return id + wide;
}
