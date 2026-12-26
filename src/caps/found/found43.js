// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, smax, smin, ball, egg, box, limb, ring, cap, tube, coil } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { long } from '../wide/wide.js';
import { every } from '../parts.js';
import { metal, above, edge, disc, poly, rect, shiny } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, sign } = Math;

// Where a point is in a field of pebbles about `s` apart: how far the nearest one's middle is, how far the next one's, and a number for the nearest.

const pebble = [0, 0, 0], chance = (a, b, c) => { const s = sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - floor(s); };
const pebbles = (u, v, s, seed) => {
  const U = u / s, V = v / s, iu = floor(U), iv = floor(V);
  let f = 9, g = 9, id = 0;
  for (let i = iu - 1; i <= iu + 1; i++) for (let j = iv - 1; j <= iv + 1; j++) {
    const a = chance(i, j, seed), d = hypot(i + 0.14 + 0.72 * a - U, j + 0.14 + 0.72 * chance(j, i, seed + 5) - V);
    if (d < f) { g = f; f = d; id = chance(i, j, seed + 9); } else if (d < g) g = d;
  }
  pebble[0] = f * s; pebble[1] = g * s; pebble[2] = id;
};

// --- SEVEN Studio: Rhinocerotic Lacquer ------------------------------------
// A plain, glossy key in rubbed lacquer: chips of shell in dark rings, with layers of gold winding between them, over the top and all sides.
found('seven-rhinocerotic-lacquer', 'body vein ring shell blue rose', { blue: 'shell', rose: 'shell' }, metal(() => {}, {
  high: 1.14, edge: 0.1, corner: 0.16, dish: 0.05, sides: (x, y, z) => {
    if (abs(dist()) > 0.02) return;
    const w = 0.16 * (noise(x * 4, y * 4, z * 4, 3) - 0.5), top = above() > -0.05, front = abs(y - 0.05) > abs(x);
    pebbles((top || front ? x : y) + w, (top ? y : z) - w, 0.235, top ? 1 : front ? 2 + sign(y) : 7 + sign(x));
    const [f, g, id] = pebble, r = 0.025 + 0.042 * ((id * 7) % 1), n = noise(x * 5.5 + 7, y * 5.5, z * 5.5, 5);
    if (f < r) paint(-1, id < 0.42 ? 3 : id < 0.8 ? 4 : id < 0.88 ? 5 : 2);
    else if (f < r + 0.036) paint(-1, 2);
    else if (abs(g - f - 0.035) < 0.006 + 0.058 * (n - 0.4)) paint(-1, 1);
  },
}), { list: [
  ['Blue', { body: '#1f3f9c', vein: shiny('#d39a45'), ring: '#141a44', shell: shiny('#45c98c'), blue: shiny('#4a9fd8'), rose: shiny('#e07f78') }, 'Pottery, Chinese lacquer'],
  ['Green', { body: '#17302a', vein: shiny('#5fae4c'), ring: '#0f1a1c', shell: shiny('#4fd090'), blue: shiny('#5a93d8'), rose: shiny('#a07898') }, 'Pottery, Chinese lacquer'],
  ['Gold', { body: '#2c1d16', vein: shiny('#d8963a'), ring: '#17130f', shell: shiny('#54cf86'), blue: shiny('#5d95d6'), rose: shiny('#b49ad0') }, 'Pottery, Chinese lacquer'],
  ['Red', { body: '#b8371f', vein: shiny('#c8743a'), ring: '#8a2a1c', shell: shiny('#7fc79a'), blue: shiny('#c98ab4'), rose: shiny('#e8d0c8') }, 'Pottery, Chinese lacquer'],
] });

// --- Switzcaps: Octo ------------------------------------
// An octopus sitting on a small key with its arms hanging: two of them curl in towards each other over the front, the others hug the sides and
// the back. A smooth, squarish head with goggle eyes and a frown sits on top.
const OCTO_FRONT = [0.1, -0.2, 1.1, 0.22, 0.42, -0.42, 0.98, 0.23, 0.68, -0.64, 0.72, 0.23, 0.72, -0.76, 0.46, 0.21, 0.54, -0.86, 0.28, 0.19, 0.27, -0.86, 0.32, 0.17, 0.22, -0.8, 0.5, 0.14, 0.34, -0.76, 0.58, 0.12];
const OCTO_SIDE = [0.2, 0.05, 1.1, 0.24, 0.62, 0.06, 0.94, 0.25, 0.82, 0.02, 0.62, 0.22, 0.88, 0.16, 0.36, 0.19, 0.88, 0.42, 0.32, 0.16, 0.86, 0.48, 0.5, 0.13];
const OCTO_BACK = [0.14, 0.24, 1.1, 0.24, 0.42, 0.58, 0.94, 0.24, 0.56, 0.78, 0.6, 0.21, 0.48, 0.88, 0.34, 0.18, 0.22, 0.88, 0.32, 0.15, 0.18, 0.86, 0.5, 0.12];
found('switzcaps-octo', 'body', {}, (x, y, z) => {
  const a = abs(x);
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0, 0.9), 0);
  if (dist() > 1.1) return dist() - 0.9;
  melt(egg(x, y - 0.02, z - 0.7, 0.76, 0.76, 0.62), 0.1, 0);
  if (dist() < -0.2 || (z < 0.95 && dist() > 0.45)) return dist() > 0 ? dist() - 0.3 : dist();
  if (z < 1.5) {
    melt(min(y < 0.75 ? tube(a, y, z, OCTO_SIDE) : 9, y > 0 ? tube(a, y, z, OCTO_BACK) : 9) - 0.02, 0.2, 0);
    if (y < 0.15) melt(tube(a, y, z, OCTO_FRONT), 0.09, 0);
  }
  // The head, with its eyes in rings under two slanting brows.
  if (z > 0.8) {
    melt(box(x, y - 0.1, z - 1.41 - 0.25 * y, 0.46, 0.5, 0.44, 0.34) * 0.95, 0.12, 0);
    melt(ball(a - 0.29, y + 0.36, z - 1.42, 0.245), 0.05, 0);
    carve(ball(a - 0.38, y + 0.58, z - 1.59, 0.18), 0.03, 0);
    add(ball(a - 0.33, y + 0.46, z - 1.5, 0.11), 0);
    melt(limb(a, y, z, 0.36, -0.24, 1.72, 0.06, -0.5, 1.5, 0.07, 0.085), 0.05, 0);
    melt(limb(x, y, z, 0, -0.44, 1.42, 0, -0.46, 1.14, 0.1, 0.13), 0.05, 0);
  }
  return dist();
}, { step: 0.7, list: [
  ['Pink', { body: '#dc3f72' }], ['Blue', { body: '#1f6fae' }], ['Yellow', { body: '#c6cc4e' }], ['Clear', { body: { c: '#d3d3cf', clear: 0.75 } }], ['Black', { body: '#2c2830' }], ['Magenta', { body: '#c42470' }],
] });

// --- SSIPAK's Bootlegcaps: Moonpuh ------------------------------------
// A one-eyed creature that hangs over its key: a great eye in a wide socket under a crown of curls, and fat tentacles that run from
// the bridge of its nose down over the front, two of them round an arched tongue.
// Right, up the slope of the face, out of it, radius.
const PUH_IN = [0.08, 0.2, 0.08, 0.17, 0.24, -0.04, 0.15, 0.16, 0.41, -0.34, 0.14, 0.15, 0.46, -0.66, 0.05, 0.14, 0.45, -0.96, -0.14, 0.12];
const PUH_OUT = [0.12, 0.2, 0.06, 0.16, 0.46, 0.04, 0.1, 0.16, 0.76, -0.18, -0.04, 0.16, 0.91, -0.42, -0.2, 0.14, 0.83, -0.66, -0.3, 0.12];
const PUH_CURLS = [[0, 1.0, -0.22, 0.17], [0.26, 0.97, -0.18, 0.15], [0.48, 0.88, -0.18, 0.17], [0.68, 0.7, -0.18, 0.2], [0.76, 0.46, -0.24, 0.15], [0.16, 1.0, -0.46, 0.2], [0.46, 0.92, -0.44, 0.2], [0.68, 0.74, -0.46, 0.2]];
found('ssipaks-bootlegcaps-moonpuh', 'body beast eye crown', { beast: 'body', eye: 'beast', crown: 'beast' }, (x, y, z) => {
  const a = abs(x), q = (y + 0.2) * 0.82 + (z - 1.24) * 0.57, n = (z - 1.24) * 0.82 - (y + 0.2) * 0.57;
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0, 0.95), 0);
  if (z < 0.2) return dist();
  // The head leans back over the key.
  const d = smin(egg(x, q - 0.06, n + 0.28, 0.76, 1.02, 0.4), egg(x, y - 0.34, z - 1.05, 0.7, 0.56, 0.68), 0.2);
  if (d > 0.45) return min(dist(), d - 0.32);
  if (d < -0.24) return d;
  {
    add(d, 1);
    // Crown and curls.
    if (q > 0.2) for (const [u, v, w, r] of PUH_CURLS) melt(ball(a - u, q - v, n - w, r), 0.05, 3);
    // The socket, its thick lower lid and the eye.
    carve(egg(x, q - 0.66, n - 0.18, 0.52, 0.28, 0.24), 0.06, 1);
    const k = hypot(x * 0.66, q - 0.66);
    if (q > 0 && q < 1.05) melt(hypot(k - 0.35, n - 0.03) - 0.1 + 0.22 * (max(0, q - 0.6) / max(k, 0.1)) ** 2, 0.06, 1);
    add(egg(x, q - 0.65, n - 0.08, 0.32, 0.23, 0.22), 2);
    // Bridge, tentacles and tongue.
    melt(limb(x, q, n, 0, 0.22, 0.02, 0, -0.1, 0, 0.17, 0.32), 0.08, 1);
    if (q < 0.85) melt(min(tube(a, q, n, PUH_IN), tube(a, q, n, PUH_OUT)), 0.06, 1);
    add(box(x, q + 0.62, n + 0.03, 0.26, 0.4, 0.17, 0.16) + 0.012 * cos(x * 36), 1);
    if (a < 0.5) return dist();
    if (x > 0) { melt(limb(x, q, n, 0.7, 0.2, -0.06, 0.88, 0.22, 0.04, 0.17, 0.14), 0.04, 1); carve(ball(x - 0.92, q - 0.2, n - 0.18, 0.08), 0.02, 1); }
    else melt(ball(a - 0.9, q + 0.06, n + 0.12, 0.17), 0.05, 1);
  }
  return dist();
}, { step: 0.75, list: [
  ['Pink', { body: '#e6c6d8', beast: '#efb9c9', eye: '#f0eeea' }],
  ['Pink on white', { body: '#e9ece8', beast: '#ee9fb4' }],
  ['Black, red eye', { body: '#33224f', beast: '#2a2729', eye: '#b3242a' }],
  ['Clear, red eye', { body: { c: '#d5cec6', clear: 0.7 }, eye: '#b3242a' }],
  ['Clear on dark green', { body: '#17423f', beast: { c: '#b9c6c4', clear: 0.6 } }],
  ['Yellow on mint', { body: '#8cc7b0', beast: '#ece55c' }],
  ['Red on black', { body: '#23272b', beast: '#8e1c28' }],
  ['White, pink crown', { body: '#e8e8e6', beast: '#f0eeea', crown: '#ee3f86' }],
  ['Dark green on clear', { body: { c: '#cfd0c4', clear: 0.7 }, beast: '#14514c' }],
  ['Light blue', { body: '#62abdc', beast: '#74b7e4' }],
  ['Orange', { body: { c: '#f08a1a', clear: 0.35 } }],
  ['Peach', { body: '#f7a45e' }],
  ['Purple', { body: '#4a35a0' }],
] });

// --- The Eye Key: Anubis ------------------------------------
// A bust of Anubis: a black jackal's head with red eyes and tall ears looks out of a striped headcloth with a gold disc over each ear.
// Two gold bands run from the discs down over the chest, and the shoulders are an arch with a gold half-round on either side.
const ANUBIS_CLOTH = [0.12, 1.44, 0.32, 1.28, 0.62, 0.9, 1.1, 0.2, 0.74, 0.42, 0.4, 0.68, 0.18, 0.92, 0.1, 1.1];
const ANUBIS_BAND = [0.47, -0.12, 1.24, 0.1, 0.47, -0.3, 0.92, 0.11, 0.42, -0.62, 0.7, 0.12, 0.34, -0.88, 0.5, 0.11];
const ANUBIS_FOLD = [0.54, -0.02, 1.2, 0.14, 0.62, -0.24, 0.86, 0.2, 0.68, -0.54, 0.56, 0.22, 0.68, -0.76, 0.3, 0.2];
found('the-eye-anubis', 'body gold face eye arch groove', { arch: 'gold', groove: 'arch' }, (x, y, z) => {
  const a = abs(x);
  begin();
  // Shoulders: an arch from side to side.
  const vault = disc(y, z, 1.05, 0.68), side = a - 1 + 0.1 * z;
  add(smax(smax(vault, side, 0.06), max(-z, abs(y) - 1), 0.06), 0);
  if (dist() > 1.8) return dist() - 1.6;
  if (a > 0.85) paint(disc(y, z, 0.8, 0.45), 4);
  // A ribbed front between the bands, with a gold hem.
  if (y < -0.5 && a < 0.34 && z > 0.2 && vault < 0.03) { if (z < 0.34) paint(-1, 1); else if (abs(every(x, 5, 0.13)) < 0.024) swell(-0.035); }
  // The headcloth, wider and further back the lower it is.
  if (z > 0.2) {
    const back = 1.0 - 0.33 * z ** 1.4, w = 0.95 - 0.27 * z, front = z > 1.1 ? -0.1 - 0.35 * (z - 1.1) : -0.1 - 0.5 * (1.1 - z);
    const c = smax(smax(disc(x, y + 0.05, w, back + 0.05), front - y, 0.08), z - 1.84, 0.5);
    melt(c, 0.05, 0);
    if (c < 0.03 && ((a < 0.09 && z > 1.3) || (a > 0.2 && poly(y, z, ANUBIS_CLOTH) < 0))) paint(-1, 1);
    if (dist() < -0.15) return dist();
    // Bands over the chest, the wide fold of cloth beside each, and the discs.
    const near = hypot(max(a - 0.9, 0), max(abs(y + 0.4) - 0.65, 0), max(abs(z - 0.9) - 0.8, 0));
    if (near > 0.12) add(near, 1);
    else {
      melt(tube(a, y, z, ANUBIS_FOLD), 0.12, 0);
      add(tube(a, y, z, ANUBIS_BAND), 1);
      const r = hypot(y + 0.1, z - 1.4);
      add(smax(r - 0.25, a - 0.64, 0.05), 1);
      add(max(r - 0.09, a - 0.68), 1);
      if (a > 0.56 && (abs(r - 0.14) < 0.03 || r < 0.045)) paint(-1, 5);
    }
    // Neck, skull, muzzle, and nothing of them when far away.
    const far = hypot(max(a - 0.42, 0), max(abs(y + 0.55) - 0.66, 0), max(abs(z - 1.4) - 0.75, 0));
    if (far > 0.12) { add(far, 2); return dist(); }
    add(limb(x, y, z, 0, -0.1, 1.2, 0, -0.34, 0.7, 0.32, 0.3), 2);
    melt(egg(x, y + 0.36, z - 1.42, 0.38, 0.4, 0.33), 0.08, 2);
    melt(limb(x, y, z, 0, -0.52, 1.29, 0, -1.0, 1.04, 0.25, 0.12), 0.1, 2);
    melt(limb(a, y, z, 0.07, -0.72, 1.45, 0.3, -0.48, 1.55, 0.07, 0.07), 0.06, 2);
    melt(egg(x, y + 1.07, z - 1.07, 0.09, 0.07, 0.07), 0.04, 2);
    carve(max(abs(z - 0.98 - 0.3 * (y + 1)) - 0.015, y + 0.62, 0.06 - a), 0.03, 2);
    add(egg(a - 0.23, y + 0.63, z - 1.38, 0.11, 0.1, 0.06), 3);
    add(egg(x, y + 0.58, z - 1.66, 0.1, 0.16, 0.09), 1);
    // Ears.
    melt(limb(a, y, z, 0.25, -0.2, 1.64, 0.35, -0.28, 2.09, 0.19, 0.03), 0.04, 2);
    carve(limb(a, y, z, 0.28, -0.41, 1.74, 0.35, -0.4, 1.98, 0.1, 0.02), 0.03, 2);
  }
  return dist();
}, { step: 0.7, list: [
  ["'Asli", { body: '#eceae6', gold: shiny('#c98f2c'), face: '#2b2b31', eye: '#e02a1e', arch: '#c4923a', groove: '#8a6420' }],
  ['Barid', { body: '#3b3d45', gold: shiny('#cf962e'), face: '#27272c', eye: '#e02a1e', arch: '#c29a52', groove: '#4a3a1c' }],
] });

// --- The Eye Key: Chameleon 2026 ------------------------------------
// A chameleon with bulging eyes, a crested head and a curled-up tail stands along half a log, over the sawn end of it. The bark is
// wrinkled and dark, with tufts of moss.
const CHAM_LEG = [0.2, -0.1, 1.18, 0.12, 0.46, -0.14, 1.04, 0.1, 0.56, -0.28, 0.76, 0.075, 0.6, -0.46, 0.7, 0.06];
const CHAM_HIND = [0.2, 0.56, 1.18, 0.15, 0.48, 0.5, 1.06, 0.12, 0.54, 0.66, 0.78, 0.075, 0.62, 0.52, 0.72, 0.06];
const CHAM_TOES = [0.56, -0.28, 0.74, 0.06, 0.74, -0.24, 0.58, 0.055], CHAM_HEEL = [0.54, 0.66, 0.76, 0.06, 0.72, 0.72, 0.58, 0.055];
const CHAM_MOSS = [[-0.62, -0.5, 0.17], [-0.74, -0.2, 0.13], [-0.8, 0.45, 0.16], [0.3, -0.94, 0.14], [-0.45, -0.9, 0.13], [0.8, -0.7, 0.12], [0.72, 0.3, 0.16], [0.2, 0.9, 0.18], [-0.35, 0.86, 0.13]];
found('the-eye-chameleon-2026', 'body end moss skin back crest pupil', { end: 'body' }, (x, y, z) => {
  const a = abs(x);
  begin();
  // Half a log with its sawn ends set back a little inside the bark.
  const log = disc(x, z, 1.02, 0.86), long = abs(y) - 1 + 0.06 * z;
  add(smax(smax(log, long, 0.05), -z, 0.04), 0);
  if (dist() > 1.4) return dist() - 1.15;
  if (dist() < -0.16) return dist();
  if (dist() < 0.05) {
    const t = atan2(z, x);
    if (long > -0.1 && log < -0.11) { const w = sin(hypot(x * 0.86, z) * 38); paint(-1, w > 0.2 ? 0 : 1); swell(-0.05 - 0.01 * w); }
    else {
      swell(-0.02 + 0.022 * sin(t * 21 + 2.5 * sin(y * 3 + t * 5)));
      for (const [u, v, r] of CHAM_MOSS) if ((x - u) ** 2 + (y - v) ** 2 < r * r * 2) {
        const m = noise(x * 9, y * 9, z * 9, 4);
        if (hypot(x - u, y - v) < r * (0.6 + 0.8 * m)) { paint(-1, 2); swell(0.045 * noise(x * 16, y * 16, z * 16, 2)); }
        break;
      }
    }
  }
  if (z < 0.5) return dist();
  const far = hypot(max(a - 0.75, 0), max(abs(y) - 1.1, 0), max(abs(z - 1.2) - 0.65, 0));
  if (far > 0.15) { add(far, 3); return dist(); }
  // Body, legs, and the tail rolled up behind.
  const lit = z + (z > 1.25 && z < 1.7 ? 0.12 * noise(x * 6, y * 6, z * 6, 8) : 0.06), tone = lit > 1.42 ? 4 : 3, face = lit > 1.66 ? 4 : 3;
  add(egg(x, y - 0.26, z - 1.26, 0.31, 0.52, 0.31), tone);
  if (z < 1.4) melt(y < 0.15 ? min(tube(a, y, z, CHAM_LEG), tube(a, y, z, CHAM_TOES)) : min(tube(a, y, z, CHAM_HIND), tube(a, y, z, CHAM_HEEL)), 0.07, 3);
  if (y > 0.4) melt(min(limb(x, y, z, 0, 0.66, 1.16, 0, 0.86, 1.0, 0.16, 0.1), limb(x, y, z, 0, 0.86, 1.0, 0, 1.04, 1.02, 0.1, 0.08)), 0.06, 3);
  if (y > 0.5) add(coil(y - 0.92, z - 1.18, x, 0.19, 1.6, 0.065, 0.25), 3);
  if (y > 0.4) return dist();
  // Head: a flat-sided wedge with a crest and two brows, a long mouth, and eyes on turrets.
  melt(egg(x, y + 0.36, z - 1.36, 0.36, 0.4, 0.31), 0.06, face);
  melt(egg(x, y + 0.72, z - 1.27, 0.27, 0.36, 0.18), 0.14, face);
  melt(limb(x, y, z, 0, -0.06, 1.72, 0, -0.36, 1.64, 0.09, 0.08), 0.1, 5);
  melt(limb(a, y, z, 0.06, -0.2, 1.66, 0.25, -0.58, 1.58, 0.07, 0.07), 0.08, face);
  carve(max(abs(z - 1.2 - 0.14 * (y + 0.75) ** 2) - 0.024, y + 0.3), 0.035, 3);
  carve(egg(a - 0.42, y + 0.52, z - 1.42, 0.2, 0.25, 0.25), 0.04, 3);
  add(ball(a - 0.35, y + 0.52, z - 1.42, 0.19), 3);
  add(ball(a - 0.435, y + 0.63, z - 1.5, 0.09), 6);
  return dist();
}, { step: 0.7, list: [
  ['Forest', { body: '#4a422c', end: '#2b3a26', moss: '#a5bf30', skin: { c: '#12a452', glow: '#6cf09a' }, back: { c: '#6fd4ae', glow: '#a4f7c6' }, crest: { c: '#c6ebb0', glow: '#d2fbc0' }, pupil: '#17171a' }],
] });

// --- Savujak: Kohaku Koi Diorama Cube ------------------------------------
// A cube of clear resin with a pond in it: a white koi with green patches curves round a forked piece of driftwood over a bed of sand, with
// leaves and moss at its foot. Of the clear cube only the foot and the edges are there, so that the pond can be seen.
const POND_KOI = [-0.6, -0.26, 0.93, 0.05, -0.38, -0.02, 0.97, 0.13, -0.08, 0.12, 1.02, 0.2, 0.22, 0.06, 1.04, 0.22, 0.46, -0.13, 1.03, 0.19, 0.58, -0.28, 1.01, 0.12];
const POND_WOOD = [0.04, -0.44, 0.5, 0.11, -0.03, -0.46, 0.76, 0.09, -0.14, -0.44, 0.96, 0.085, -0.36, -0.46, 1.32, 0.07], POND_FORK = [-0.1, -0.44, 0.92, 0.08, 0.06, -0.38, 1.12, 0.07, 0.14, -0.4, 1.32, 0.06];
const POND_PATCH = [[-0.36, 0.06, 0.12, 0.05], [-0.28, -0.05, 0.1, 0.04], [-0.02, 0.2, 0.15, 0.07], [0.04, 0.02, 0.15, 0.06], [0.32, 0.09, 0.1, 0.07], [0.5, -0.12, 0.08, 0.09]];
const POND_LEAF = [[0.2, -0.46, 0.68, 0.1], [0.3, -0.36, 0.76, 0.09], [0.08, -0.34, 0.86, 0.08], [0.24, -0.52, 0.58, 0.09]];
found('savujak-kohaku-koi-diorama-cube', 'body core sand wood koi patch leaf moss eye', { core: 'body', eye: 'wood' }, (x, y, z) => {
  const W = 0.93, H = 1.46, a = abs(x), b = abs(y);
  begin();
  // The foot of the cube with the hollow key inside it, the upright edges and the rim.
  add(box(x, y, z - 0.22, W, W, 0.23, 0.03), 0);
  if (max(a, b) > W - 0.04 && z < 0.46) paint(max(min(a, b) - 0.84 + 0.22 * z, 0.05 - z), 1);
  add(box(a - W + 0.035, b - W + 0.035, z - H / 2, 0.03, 0.03, H / 2, 0.02), 0);
  add(min(box(x, b - W + 0.035, z - H + 0.035, W, 0.035, 0.035, 0.02), box(a - W + 0.035, y, z - H + 0.035, 0.035, W, 0.035, 0.02)), 0);
  const far = hypot(max(a - 0.8, 0), max(b - 0.75, 0), max(abs(z - 0.9) - 0.5, 0));
  if (far > 0.12) { add(far, 2); return dist(); }
  // Sand, heaped a little to the middle.
  if (dist() < -0.12) return dist();
  const bed = max(rect(x, y, 0.74, 0.7, 0.2), z - 0.64), g = bed < 0.15 ? noise(x * 15, y * 15, z * 15, 3) : 0.5;
  add(smax(rect(x, y, 0.74, 0.7, 0.2) + 0.12 * (g - 0.5), z - 0.62 + 0.12 * (x * x + y * y) - 0.09 * g, 0.06), 2);
  // Driftwood, leaves and moss.
  add(min(tube(x, y, z, POND_WOOD), tube(x, y, z, POND_FORK)) + 0.02 * sin(z * 9 + atan2(y + 0.44, x + 0.05) * 5), 3);
  const tuft = ball(x + 0.44, y + 0.38, z - 0.62, 0.24);
  if (tuft < 0.1) add(tuft + 0.16 * noise(x * 13, y * 13, z * 13, 6), 7); else add(tuft, 7);
  if (x > -0.1 && y < 0) for (const [u, v, w, r] of POND_LEAF) add(egg(x - u, y - v, z - w, r, r * 0.8, r * 0.75), 6);
  // The koi, higher than it is wide, with a forked tail and fins.
  const Z = 1 + (z - 1) * 0.86, k = tube(x, y, Z, POND_KOI) + 0.015;
  add(k, 4);
  if (k < 0.3) {
    const p = (x + 0.64) * 0.7 + (y + 0.32) * 0.7, q = (y + 0.32) * 0.7 - (x + 0.64) * 0.7;
    melt(smax(max(poly(p, z, [0.12, 0.96, -0.2, 1.22, -0.12, 0.94, -0.2, 0.7]), 0), abs(q) - 0.03, 0.03), 0.05, 4);
    melt(limb(x, y, z, 0.36, -0.16, 0.95, 0.24, -0.36, 0.84, 0.07, 0.045), 0.03, 4);
    melt(limb(x, y, z, 0.52, 0.02, 0.95, 0.68, 0.12, 0.84, 0.07, 0.045), 0.03, 4);
    if (z > 1.02) for (const [u, v, r, s] of POND_PATCH) paint(disc(x - u, y - v, r, s), 5);
    add(ball(x - 0.42, y + 0.3, z - 1.07, 0.05), 8); add(ball(x - 0.65, y + 0.16, z - 1.07, 0.05), 8);
  }
  return dist();
}, { step: 0.7, list: [
  ['Reseda Green', { body: { c: '#ccd5dc', clear: 0.8 }, core: { c: '#eef1f4', clear: 0.8 }, sand: { c: ['#e8c994', '#d79a44', '#f4e6cc', '#6b5238'], mix: 'spots', scale: 3 }, wood: '#96603f', koi: '#f4eed8', patch: '#4f9c5e', leaf: '#1f5a38', moss: '#7c6c30', eye: '#1c1a1a' }, 'Clear resin, sand, moss'],
] });
