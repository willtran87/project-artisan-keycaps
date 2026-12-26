// What sculpts look like on wide keys, modelled by eye from archive photos. See wide.js for how these work.

import {
  add, ball, begin, box, carve, clamp, disc, dist, egg, line, paint, poly, rect, ring, smax,
  smooth, swell,
} from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { along, long, wide } from './wide.js';

const { PI, abs, atan2, floor, hypot, max, min, round, sign, sin, sqrt } = Math;

// --- Jelly Key: what the 8-bit towns share ---
// Tiles that stand a little out of a block, and rows of different things set side by side, chosen by the width of the cap.

/** How far tiles stand out just here: less towards the foot of the cap, so that it stays within its key. */
let streetRise = 1;
/** A flat shape standing h out of whatever is there. */
const streetTile = (d, h, m) => { const b = dist(); if (d < b) add(smax(d, b - h * streetRise, 0.012), m); };
/** Where this is on the unrolled block: y on the top and at the ends, and on down the front below height z0. */
const streetDown = (x, y, z, h, z0) => { streetRise = min(z < 0.9 ? 1.16 * max(0, z - 0.04) : 1, y > 0.7 ? clamp((0.82 - y) / 0.08, 0.05) : 1); return -y > abs(x) - h + 1 ? y - 0.9 * max(0, z0 - z) : y; };
/** n of something in a row, `gap` apart. */
const streetEvery = (x, n, gap) => { const s = (n - 1) / 2; return x - gap * (clamp(round(x / gap + s), 0, n - 1) - s); };
/** Round things come out in squares. */
const streetPix = (v, s = 0.066) => (floor(v / s) + 0.5) * s;
/** Is this spot in the joint between two bricks? */
const streetJoint = (a, b, w, r, t = 0.02) => { const j = floor(b / r), k = a / w + (j & 1) * 0.5; return (b / r - j) * r < t || (k - floor(k)) * w < t; };
/** Sets the things named out from left to right, and shares what room is left among them. */
const streetRow = (h, names, size, draw) => {
  const list = names.split(' '), k = (2 * h) / list.reduce((s, n) => s + size[n], 0);
  let end = -h;
  return list.map((n, i) => { const w = size[n] * k; end += w; return { draw: draw[n], mid: end - w / 2, end, k, i }; });
};
/** Draws the one thing in a row that is at x. */
const streetDraw = (row, x, v) => { let i = 0; while (i < row.length - 1 && x > row[i].end) i++; const t = row[i]; t.draw((x - t.mid) / t.k, v, t.i); };
const streetStar = (p, q, r) => { const a = atan2(p, q) / (0.4 * PI) + 10.5, k = abs(a - floor(a) - 0.5) * 2; return (hypot(p, q) - r * (0.45 + 0.55 * (1 - k))) * 0.6; };

// --- Jelly Key: 8-Bit, Pipeline Battle ---
// A pixel coast: along the front stand houses, brick towers and pipes with their feet in the sea, no two neighbours alike;
// behind them float a life bar, loops of green pipe, coins, clouds and bits of brick with grass on. V runs over the top and on down the front.

const PIPE_SIZE = {
  house: 0.95, tall: 0.85, tower: 0.5, eyes: 1.1, barrels: 0.9, hoop: 1.05, frame: 1.25, fir: 0.6, gold: 0.9, arcade: 1.1,
  life: 1.05, loop: 1.15, cloud: 0.8, star: 0.55, quiz: 0.55, pane: 0.65, coins: 0.85, shelf: 0.8, guy: 0.6,
};
const PIPE_TOWN = {
  1.25: ['house tower eyes', 'life loop'],
  1.5: ['tall tower eyes', 'guy pane cloud shelf'],
  1.75: ['gold fir hoop gold', 'life cloud star loop'],
  2: ['arcade hoop frame gold', 'loop star quiz shelf guy'],
  2.25: ['house tower eyes barrels hoop', 'life cloud loop quiz shelf'],
  2.75: ['arcade hoop frame fir house gold', 'life star loop pane coins shelf guy'],
  6.25: ['arcade tall tower eyes barrels hoop frame fir house tower arcade hoop gold', 'life loop star pane quiz guy loop cloud coins shelf star loop coins cloud shelf'],
  7: ['arcade tall tower eyes barrels hoop frame fir house tower arcade eyes hoop gold', 'life loop star pane quiz guy loop cloud coins shelf star loop coins cloud pane guy shelf'],
};
const pipeGrass = (x, v, a) => streetTile(rect(x, v + 0.035 * (floor(x * 11) & 1), a, 0.075), 0.12, 1);
const pipeBricks = (x, v, a, b) => { const d = rect(x, v, a, b); streetTile(d, 0.08, 2); if (d < -0.01 && streetJoint(x + 9, v + 9, 0.17, 0.1)) swell(-0.022); };
const pipeCoin = (x, v) => { const r = hypot(x, v); streetTile(r - 0.115, 0.09, 4); if (r < 0.055) { paint(-1, 5); swell(-0.02); } };
const PIPE_DRAW = {
  // A window in a brick frame, a wheel under it, on steps of snow.
  house(x, v) {
    paint(max(abs(x) - 0.42 + 0.05 * floor((-v - 0.5) * 4), v + 0.6, -1.75 - v), 3);
    pipeBricks(x, v + 0.33, 0.34, 0.33);
    const w = rect(x, v + 0.31, 0.22, 0.21);
    paint(w, 0);
    streetTile(rect(streetEvery(x, 2, 0.21), streetEvery(v + 0.31, 2, 0.2), 0.082, 0.078), 0.02, 3);
    pipeGrass(x, v - 0.02, 0.4);
    pipeCoin(x + 0.1, v + 0.78);
  },
  // The same twice as high, and no grass.
  tall(x, v) {
    pipeBricks(x, v + 0.42, 0.33, 0.52);
    paint(rect(x, v + 0.33, 0.23, 0.37), 0);
    streetTile(rect(streetEvery(x, 2, 0.21), streetEvery(v + 0.33, 4, 0.18), 0.08, 0.065), 0.02, 3);
    streetTile(rect(x, v + 1.05, 0.36, 0.16), 0.1, 2);
    pipeCoin(x, v + 1.03);
  },
  // Bricks from the top right down into the sea, and a gold pipe through them.
  tower(x, v) {
    streetTile(rect(x, v + 0.42, 0.3, 0.05), 0.05, 4);
    const d = rect(x, v + 0.85, 0.16, 0.95);
    streetTile(d, 0.1, 2);
    if (d < -0.01 && streetJoint(x + 9, v + 9, 0.16, v < -0.8 ? 0.2 : 0.1)) swell(-0.022);
    streetTile(rect(x, v + 0.1, 0.1, 0.1), 0.05, 3);
    paint(rect(x, v + 0.1, 0.045, 0.045), 0);
  },
  // A gold hall on two legs that looks out of three green windows.
  eyes(x, v) {
    streetTile(rect(abs(x) - 0.29, v + 1.2, 0.18, 0.65), 0.08, 4);
    paint(rect(abs(x) - 0.29, v + 1.2, 0.11, 0.6), 5);
    streetTile(rect(abs(x) - 0.29, v + 1.06, 0.06, 0.1), 0.03, 4);
    const d = rect(x, v + 0.38, 0.49, 0.45, 0.1);
    streetTile(d, 0.12, 4);
    if (d < -0.08) { paint(-1, 5); swell(-0.025); }
    const w = min(line(abs(x), v, 0.29, -0.12, 0.25, -0.38, 0.075), disc(x, v + 0.18, 0.085));
    streetTile(w - 0.03, 0.03, 6);
    paint(w + 0.045, 1);
    streetTile(rect(streetPix(abs(x) - 0.27), v + 0.68, 0.09, 0.075), 0.035, 4);
    streetTile(rect(x, v + 0.62, 0.095, 0.13, 0.04), 0.06, 3);
  },
  // Three pale drums under a grassy roof, on stilts.
  barrels(x, v) {
    streetTile(rect(streetEvery(x, 4, 0.24), v + 1.1, 0.055, 0.6), 0.07, 5);
    const d = rect(x, v + 0.42, 0.42, 0.36);
    streetTile(d, 0.08, 5);
    streetTile(rect(x, v + 0.8, 0.44, 0.045), 0.1, 4);
    const p = streetEvery(x, 3, 0.27);
    streetTile(rect(p, v + 0.46, 0.09, 0.22, 0.05), 0.07 * sqrt(max(0, 1 - 40 * p * p)) + 0.04, 3);
    paint(rect(p, v + 0.46, 0.035, 0.12), 0);
    pipeGrass(x, v + 0.04, 0.44);
  },
  // A red pipe across the edge and down into the sea, snow under it.
  hoop(x, v) {
    streetTile(rect(x - 0.06, v + 0.7, 0.42, 0.5), 0.03, 3);
    paint(max(rect(streetEvery(x - 0.06, 3, 0.25), v + 0.6, 0.07, 0.04)), 2);
    if (v < -1.1) paint(max(abs(v + 1.35 + 0.08 * (floor(x * 8) & 1)) - 0.05, abs(x) - 0.45), 3);
    const g = min(line(x, v, -0.12, -0.3, -0.12, -0.85, 0.05), line(x, v, -0.12, -0.85, 0.14, -0.85, 0.05));
    streetTile(g, 0.06, 6);
    const p = min(line(x, v, -0.4, -1.6, -0.4, -0.12, 0.075), line(x, v, -0.4, -0.12, 0.56, -0.12, 0.075));
    streetTile(p, 0.12, 2);
    if (p < -0.02 && (abs(streetEvery(x, 9, 0.12)) < 0.018 || (v < -0.3 && abs(streetEvery(v + 1, 7, 0.24)) < 0.03))) swell(-0.025);
    streetTile(rect(x + 0.4, v + 0.45, 0.11, 0.06), 0.14, 4);
  },
  // A gold pipe round a stretch of open sea, a brick with grass on hanging over it.
  frame(x, v) {
    if (v < 0 && v > -1) paint(abs(v + 0.32 + 0.09 * abs(((x * 4 + 40) % 1) - 0.5) + 0.05 * (floor(x * 3) & 1)) - 0.04, 3);
    if (v < -1.1) paint(max(abs(v + 1.45 + 0.08 * (floor(x * 7) & 1)) - 0.05, abs(x) - 0.4), 3);
    const p = abs(max(abs(x) - 0.5, -0.86 - v)) - 0.065;
    streetTile(max(p, v + 0.02), 0.12, 4);
    if (p < -0.045 && v < 0) paint(-1, 5);
    pipeBricks(x - 0.1, v + 0.14, 0.25, 0.1);
    pipeGrass(x - 0.1, v - 0.0, 0.29);
    pipeCoin(abs(x) - 0.5, v + 0.05);
  },
  // A dark fir under snow.
  fir(x, v) {
    const f = (v + 1.0) / 0.3, w = 0.09 + 0.13 * (1 - f + floor(f)) + 0.028 * (3 - floor(f));
    streetTile(max(abs(x) - w, v - 0.02, -1.0 - v) * 0.8, 0.1, 0);
    if (v < 0.04 && v > -1.0) paint(max(abs(x) - w + 0.02, abs(f - floor(f) - 0.25 - 0.3 * abs(((x * 5 + 40) % 1) - 0.5)) * 0.3 - 0.04), 3);
    streetTile(rect(x, v + 1.35, 0.16, 0.22), 0.05, 3);
    paint(abs(streetEvery(v + 1.35, 2, 0.2)) - 0.03 + max(0, abs(x) - 0.16), 0);
  },
  // A gold house over the edge, three lights on its roof, plants before the door.
  gold(x, v) {
    const d = rect(x, v + 1.05, 0.42, 1.0, 0.08);
    streetTile(d, 0.12, 4);
    if (d < -0.07) { paint(-1, 5); swell(-0.02); }
    if (v > -0.86) {
      const l = rect(streetEvery(x, 3, 0.24), v + 0.38, 0.09, 0.13, 0.03);
      streetTile(l, 0.04, 4);
      paint(l + 0.05, 5);
      streetTile(rect(x, v + 0.68, 0.38, 0.04), 0.04, 4);
    } else {
      streetTile(rect(abs(x) - 0.17, v + 1.08, 0.09, 0.11), 0.04, 3);
      streetTile(min(rect(abs(x - 0.02) - 0.18, v + 1.6, 0.045, 0.24), rect(x + 0.16, v + 1.5, 0.11, 0.06)), 0.05, 6);
    }
    pipeGrass(x, v + 0.05, 0.42);
  },
  // Gold arches with the sea running in between, grass on top.
  arcade(x, v) {
    const p = streetEvery(x, 4, 0.27);
    streetTile(rect(p, v + 0.8, 0.1, 0.52), 0.09, 5);
    streetTile(rect(p, v + 1.02, 0.12, 0.1), 0.1, 4);
    streetTile(rect(streetEvery(x, 3, 0.27), v + 0.52, 0.075, 0.24, 0.05), 0.11, 3);
    paint(rect(streetEvery(x, 3, 0.27), v + 0.52, 0.028, 0.13), 0);
    streetTile(rect(p, v + 0.42, 0.055, 0.07), 0.1, 4);
    streetTile(rect(x, v + 0.2, 0.53, 0.06), 0.11, 4);
    pipeGrass(x, v + 0.07, 0.53);
  },
  // A heart and how much life is left.
  life(x, v) {
    streetTile(rect(x - 0.1, v - 0.6, 0.39, 0.125, 0.03), 0.05, 0);
    streetTile(rect(x - 0.05, v - 0.6, 0.29, 0.075), 0.03, 1);
    paint(rect(x - 0.4, v - 0.6, 0.06, 0.075), 3);
    const p = streetPix(abs(x + 0.36), 0.05), q = streetPix(v - 0.62, 0.05);
    streetTile(min(hypot(p - 0.07, q - 0.05) - 0.09, max(p * 0.75 - q * 0.66 - 0.13, q - 0.05)), 0.1, 2);
    pipeCoin(x - 0.28, v - 0.24);
    pipeBricks(x + 0.12, v - 0.27, 0.2, 0.07);
  },
  // Green pipe doubling back on itself.
  loop(x, v, i) {
    const s = i & 1 ? -x : x, r = rect(s + 0.06, v - 0.48, 0.38, 0.19, 0.05), p = min(abs(r), max(abs(s - 0.32), abs(v - 0.14) - 0.17), max(abs(v - 0.62), abs(s - 0.44) - 0.12));
    streetTile(p - 0.07, 0.1, 6);
    if (p < 0.022) { paint(-1, 1); swell(-0.02); }
    if (r < -0.1) streetTile(rect(streetEvery(s + 0.06, 3, 0.15), v - 0.48, 0.045, 0.045), 0.06, 4);
  },
  // Clouds, one coin.
  cloud(x, v) {
    const p = streetPix(x, 0.08), q = streetPix(v, 0.06);
    streetTile(min(disc(p + 0.05, q - 0.55, 0.3, 0.1), disc(p + 0.1, q - 0.66, 0.14, 0.1), disc(p - 0.2, q - 0.28, 0.18, 0.06)), 0.03, 3);
    pipeCoin(x + 0.22, v - 0.27);
  },
  // A star over a brick with grass on.
  star(x, v) {
    streetTile(streetStar(x, v - 0.52, 0.21) - 0.03, 0.12, 4);
    paint(rect(abs(x) - 0.045, v - 0.51, 0.018, 0.035), 0);
    pipeBricks(x, v - 0.16, 0.17, 0.08);
    pipeGrass(x, v - 0.26, 0.19);
  },
  // The block with the question mark.
  quiz(x, v) {
    streetTile(rect(x, v - 0.38, 0.22, 0.21, 0.02), 0.13, 3);
    const q = min(rect(x, v - 0.5, 0.09, 0.032), rect(x - 0.075, v - 0.44, 0.032, 0.07), rect(x - 0.02, v - 0.37, 0.05, 0.03), rect(x, v - 0.33, 0.03, 0.05), rect(x, v - 0.235, 0.03, 0.028), rect(abs(x) - 0.17, abs(v - 0.38) - 0.16, 0.02, 0.02));
    if (q < 0) { paint(-1, 2); swell(-0.02); }
    paint(max(rect(x, v - 0.72, 0.2, 0.05)), 3);
  },
  // A small window in bricks.
  pane(x, v) {
    pipeBricks(x, v - 0.44, 0.27, 0.27);
    paint(rect(x, v - 0.44, 0.18, 0.18), 0);
    streetTile(rect(streetEvery(x, 2, 0.17), streetEvery(v - 0.44, 2, 0.17), 0.066, 0.066), 0.02, 3);
  },
  // Coins along a green pipe.
  coins(x, v) {
    const p = min(line(x, v, -0.5, 0.66, -0.1, 0.66, 0), line(x, v, -0.1, 0.66, -0.1, 0.46, 0), line(x, v, -0.1, 0.46, 0.5, 0.46, 0));
    streetTile(p - 0.065, 0.09, 6);
    if (p < 0.02) paint(-1, 1);
    pipeCoin(x + 0.26, v - 0.66);
    pipeCoin(x - 0.2, v - 0.46);
    pipeCoin(x + 0.14, v - 0.2);
    paint(rect(streetPix(x - 0.25), v - 0.7, 0.14, 0.05), 3);
  },
  // Bricks with grass on, a small dark thing walking there.
  shelf(x, v) {
    pipeBricks(x, v - 0.36, 0.36, 0.1);
    pipeGrass(x, v - 0.49, 0.39);
    streetTile(rect(x + 0.1, v - 0.68, 0.14, 0.11, 0.04), 0.1, 0);
    paint(rect(abs(x + 0.1) - 0.05, v - 0.68, 0.025, 0.035), 4);
    pipeCoin(x - 0.26, v - 0.7);
    paint(rect(streetPix(x - 0.1), v - 0.18, 0.2, 0.05), 3);
  },
  // The hero: a pale face in a yellow helmet under a leaf.
  guy(x, v) {
    streetTile(rect(x, v - 0.4, 0.19, 0.16, 0.05), 0.12, 4);
    paint(rect(x, v - 0.4, 0.12, 0.085), 3);
    paint(rect(abs(x) - 0.05, v - 0.4, 0.02, 0.04), 0);
    streetTile(rect(x + 0.05, v - 0.6, 0.2, 0.05, 0.02), 0.13, 2);
    streetTile(rect(abs(x) - 0.09, v - 0.2, 0.045, 0.05), 0.08, 4);
    streetTile(rect(x - 0.26, v - 0.36, 0.07, 0.03), 0.08, 5);
  },
};

wide('pipeline', (h, u) => {
  const [front, back] = PIPE_TOWN[u] ?? PIPE_TOWN[u > 6.4 ? 7 : 2.25], F = streetRow(h - 0.1, front, PIPE_SIZE, PIPE_DRAW), B = streetRow(h - 0.18, back, PIPE_SIZE, PIPE_DRAW);
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.82, 0.24, 0, 1.02), 0);
    if (dist() > 0.24) return dist() - 0.14;
    if (dist() < -0.2) return dist();
    const v = streetDown(x, y, z, h, 0.96);
    if (v < 0.09) streetDraw(F, x, v); else if (z > 0.7) streetDraw(B, x, v);
    carve(z, 0.01);
    return dist();
  };
}, { step: 0.5 });

// --- Jelly Key: 8-Bit, Gaismas Kingdom ---
// A castle front runs along the near edge: walls with green battlements, slim towers with a gold cross, gateways, banners.
// Over it one looks into a hall of round arches between columns, with somebody different under every arch.

const GAISMAS_SIZE = {
  wall: 0.95, tower: 0.46, gate: 0.95, castle: 0.95, fort: 1.2, banner: 0.36, gap: 0.28, tank: 0.36,
  wheel: 0.95, nook: 0.7, beast: 0.85, skull: 0.8, fire: 0.75, post: 0.3, lintel: 0.75, dragon: 0.95, robot: 0.7,
};
const GAISMAS_TOWN = {
  1.25: ['gate gap castle', 'post wheel post skull'],
  1.5: ['castle banner fort', 'dragon lintel fire skull'],
  1.75: ['wall gap tower gap gate', 'wheel post beast post fire'],
  2: ['gate gap wall gap tower gap castle', 'robot dragon fire post beast post skull'],
  2.25: ['wall gap tower gap tower gap tower gap wall', 'wheel post nook post beast post skull post'],
  2.75: ['castle tank gate gap fort gap castle', 'robot wheel post fire nook post beast skull'],
  6.25: ['gate gap wall gap tower gap tower gap tower gap tank castle gap castle banner fort gap gate gap fort gap castle', 'robot dragon fire post wheel post nook post beast lintel dragon skull post wheel post robot beast lintel'],
};
const gaismasMerlons = (x, v, n, at) => streetTile(min(rect(x, v - at + 0.05, n * 0.11, 0.045), rect(streetEvery(x, n, 0.22), v - at, 0.075, 0.085)), 0.17, 6);
/** A round arch over a dark hall, `r` to the inside of the ring. */
const gaismasArch = (x, v, r) => {
  const d = min(hypot(x, v - 0.67 + r) - r, max(abs(x) - r, v - 0.67 + r));
  streetTile(max(d - 0.1, -d), 0.1, 0);
  streetTile(max(abs(d - 0.05) - 0.018, -0.2 - v), 0.02, 0);
};
const gaismasCoin = (x, v) => { const r = hypot(x, v); streetTile(r - 0.1, 0.12, 4); if (r < 0.04) swell(-0.03); };
const GAISMAS_DRAW = {
  // Battlements, and two rows of small windows.
  wall(x, v) {
    streetTile(rect(x, v + 1.2, 0.46, 0.84), 0.13, 1);
    paint(rect(streetEvery(x, 5, 0.17), v + 0.62, 0.045, 0.06), 2);
    paint(rect(streetEvery(x, 5, 0.17), v + 0.8, 0.045, 0.05), 4);
    if (v < -1 && v > -1.6 && streetJoint(x + 9, v + 9, 0.3, 0.26, 0.03)) swell(-0.015);
    gaismasMerlons(x, v, 4, -0.38);
  },
  tower(x, v) {
    streetTile(rect(x, v + 1.2, 0.18, 0.84), 0.14, 1);
    streetTile(rect(x, v + 0.42, 0.22, 0.08), 0.18, 6);
    streetTile(min(rect(x, v + 0.65, 0.1, 0.045), rect(x, v + 0.65, 0.045, 0.1)), 0.05, 4);
    paint(rect(x, v + 1.35, 0.1, 0.2), 0);
  },
  // Two legs and an arch with the night behind it.
  gate(x, v) {
    const a = min(hypot(x, v + 0.95) - 0.25, max(abs(x) - 0.25, v + 0.95));
    streetTile(max(rect(x, v + 1.2, 0.46, 0.84), -a), 0.13, 1);
    streetTile(max(a, -a - 0.06), 0.05, 0);
    paint(max(abs(abs(streetEvery(abs(x) - 0.34, 2, 0.12))) - 0.035, abs(v + 0.62) - 0.07), 2);
    gaismasMerlons(x, v, 4, -0.38);
  },
  // Yellow windows under stepped battlements.
  castle(x, v) {
    streetTile(rect(x, v + 1.2, 0.46, 0.84), 0.13, 1);
    streetTile(rect(x + 0.12, v + 0.36, 0.26, 0.12), 0.13, 1);
    paint(rect(streetEvery(x, 6, 0.15), v + 0.7, 0.04, 0.05), 2);
    streetTile(rect(abs(x) - 0.18, v + 1.15, 0.1, 0.16), 0.03, 4);
    streetTile(min(rect(x + 0.12, v + 0.25, 0.29, 0.05), rect(streetEvery(x + 0.12, 3, 0.2), v + 0.22, 0.06, 0.07), rect(x - 0.33, v + 0.4, 0.16, 0.05)), 0.17, 6);
  },
  // The same with a gold door over a row of lit windows.
  fort(x, v) {
    streetTile(rect(x, v + 1.2, 0.58, 0.8), 0.13, 1);
    streetTile(rect(x, v + 0.4, 0.34, 0.18), 0.15, 1);
    streetTile(min(hypot(x, v + 0.5) - 0.11, rect(x, v + 0.6, 0.11, 0.1)), 0.05, 4);
    paint(rect(streetEvery(x, 6, 0.18), v + 0.86, 0.05, 0.05), 2);
    streetTile(rect(streetEvery(x, 3, 0.32), v + 1.25, 0.09, 0.15), 0.03, 4);
    streetTile(min(rect(x, v + 0.23, 0.38, 0.05), rect(streetEvery(x, 3, 0.3), v + 0.2, 0.07, 0.07), rect(abs(x) - 0.48, v + 0.42, 0.13, 0.05)), 0.18, 6);
  },
  banner(x, v) {
    streetTile(rect(x, v + 1.2, 0.18, 0.84), 0.06, 1);
    streetTile(rect(abs(x) - 0.085, v + 1.2, 0.045, 0.82), 0.09, 3);
    streetTile(rect(x, v + 0.42, 0.18, 0.05), 0.16, 6);
  },
  gap(x, v) {
    streetTile(rect(x, v + 1.35, 0.15, 0.68), 0.04, 0);
    paint(rect(x, v + 1.35 + 0.25 * (floor(v * 4) & 1), 0.14, 0.12), 5);
    streetTile(rect(x, v + 0.56, 0.12, 0.05), 0.06, 0);
  },
  // A glass tank on a shelf.
  tank(x, v) {
    streetTile(rect(x, v + 0.62, 0.16, 0.2), 0.13, 6);
    paint(rect(x, v + 0.62, 0.1, 0.12), 1);
    streetTile(rect(x, v + 1.35, 0.16, 0.45), 0.06, 0);
    paint(rect(streetEvery(x, 2, 0.14), v + 1.2, 0.035, 0.08), 4);
  },
  // An arch with a spoked window; a red bird before it.
  wheel(x, v) {
    gaismasArch(x, v, 0.34);
    const p = x, q = v - 0.38, r = hypot(p, q), a = abs(streetEvery(((atan2(q, p) / PI) * 3 + 6) % 2 - 1, 2, 1)) * r;
    if (r < 0.29) paint(-1, 1);
    streetTile(max(min(abs(r - 0.27) - 0.025, a - 0.03), r - 0.29), 0.05, 4);
    streetTile(hypot(p - 0.03, q) - 0.095, 0.12, 3);
    const b = min(line(x, v, -0.3, -0.2, -0.05, 0.02, 0.035), line(x, v, -0.05, 0.02, 0.34, -0.13, 0.035), line(x, v, -0.05, 0.02, -0.16, 0.24, 0.035), rect(x - 0.36, v + 0.14, 0.06, 0.05));
    streetTile(b, 0.13, 2);
  },
  nook(x, v) {
    gaismasArch(x, v, 0.23);
    paint(rect(streetPix(x, 0.1), v - 0.4, 0.13, 0.13), 1);
    streetTile(disc(x, v - 0.12, 0.11, 0.09), 0.13, 1);
    streetTile(min(rect(x + 0.03, v - 0.24, 0.06, 0.04), rect(x - 0.12, v - 0.1, 0.05, 0.03)), 0.13, 3);
    gaismasCoin(x - 0.24, v + 0.1);
    gaismasCoin(x + 0.22, v + 0.12);
  },
  // Something green with big hands.
  beast(x, v, i) {
    gaismasArch(x, v, 0.3);
    const s = i & 1 ? -x : x, p = streetPix(s, 0.05), q = streetPix(v, 0.05);
    streetTile(min(rect(p, q - 0.3, 0.13, 0.11), rect(p, q - 0.08, 0.1, 0.14), rect(abs(p) - 0.2, q - 0.14 - 0.3 * p, 0.06, 0.1), rect(abs(p) - 0.09, q + 0.12, 0.045, 0.06), rect(abs(p) - 0.13, q - 0.44, 0.03, 0.05)), 0.13, 6);
    paint(rect(p, q - 0.06, 0.06, 0.06), 1);
    streetTile(rect(abs(s) - 0.06, v - 0.31, 0.03, 0.03), 0.02, 3);
    gaismasCoin(s - 0.33, v + 0.08);
  },
  // A shaggy blue face looking out.
  skull(x, v) {
    gaismasArch(x, v, 0.27);
    const p = streetPix(x, 0.05), q = streetPix(v - 0.1, 0.05), r = hypot(p, q);
    streetTile(r - 0.2 + 0.03 * (floor(atan2(q, p) * 3) & 1), 0.12, 6);
    streetTile(min(rect(p, q - 0.03, 0.12, 0.08), rect(p, q + 0.09, 0.07, 0.05)), 0.05, 1);
    paint(rect(abs(p) - 0.06, q - 0.02, 0.03, 0.03), 5);
    gaismasCoin(x + 0.3, v + 0.12);
    gaismasCoin(x + 0.3, v - 0.1);
  },
  // A ball of fire with a face.
  fire(x, v) {
    const r = hypot(x, v - 0.18), a = atan2(v - 0.18, x), d = r - 0.27 - 0.04 * sin(a * 9);
    streetTile(d, 0.13, 3);
    streetTile(d + 0.07, 0.03, 2);
    streetTile(r - 0.15 - 0.02 * sin(a * 6), 0.02, 4);
    paint(min(rect(abs(x) - 0.06, v - 0.21, 0.025, 0.03), rect(x, v - 0.12, 0.05, 0.02)), 5);
    streetTile(rect(streetEvery(x, 3, 0.22), v - 0.66, 0.08, 0.09), 0.1, 2);
  },
  // A column lying back from the wall, its orange head at the far edge.
  post(x, v) {
    streetTile(rect(x, v - 0.2, 0.055, 0.42), 0.11, 1);
    streetTile(rect(x, v - 0.64, 0.15, 0.13), 0.15, 2);
    streetTile(rect(x, v - 0.64, 0.075, 0.06), 0.02, 4);
  },
  lintel(x, v) {
    streetTile(rect(x, v - 0.66, 0.38, 0.1), 0.14, 2);
    paint(rect(streetEvery(x, 4, 0.18), v - 0.62, 0.04, 0.04), 4);
    paint(rect(x, v - 0.3, 0.3, 0.22), 0);
    const p = streetPix(x, 0.05), q = streetPix(v, 0.05);
    streetTile(min(rect(p, q - 0.32, 0.12, 0.1), rect(p, q - 0.1, 0.05, 0.12), rect(p, q - 0.12, 0.14, 0.03)), 0.12, 1);
    paint(rect(abs(p) - 0.06, q - 0.32, 0.03, 0.03), 5);
    gaismasCoin(x - 0.27, v + 0.05);
  },
  // A red dragon with an orange belly, spread over its coins.
  dragon(x, v, i) {
    const s = i & 1 ? -x : x, w = max(poly(s, v, [-0.44, 0.5, -0.1, 0.62, 0.1, 0.3, 0.02, 0.1, -0.14, 0.22, -0.22, 0.14, -0.32, 0.3]));
    streetTile(w, 0.09, 3);
    if (w < -0.02 && abs(((s * 7 + v * 3 + 40) % 1) - 0.5) < 0.12) swell(-0.02);
    streetTile(min(disc(s - 0.08, v - 0.14, 0.24, 0.15), line(s, v, 0.24, 0.2, 0.38, 0.36, 0.08), line(s, v, -0.1, 0.06, -0.34, -0.06, 0.05)), 0.13, 3);
    streetTile(disc(s - 0.08, v - 0.08, 0.16, 0.08), 0.03, 2);
    streetTile(rect(s - 0.4, v - 0.4, 0.05, 0.035), 0.12, 2);
    paint(rect(s - 0.36, v - 0.42, 0.02, 0.02), 5);
    for (const c of [-0.24, 0, 0.26]) gaismasCoin(s - c, v + 0.14 - c * 0.2);
    streetTile(rect(x, v - 0.72, 0.44, 0.06), 0.1, 2);
  },
  robot(x, v) {
    gaismasArch(x, v, 0.22);
    streetTile(rect(x, v - 0.22, 0.17, 0.13, 0.03), 0.13, 1);
    paint(rect(x, v - 0.22, 0.12, 0.07), 5);
    paint(rect(abs(x) - 0.05, v - 0.22, 0.02, 0.035), 4);
    streetTile(min(rect(x, v - 0.02, 0.12, 0.09), rect(abs(x) - 0.17, v - 0.02, 0.04, 0.08)), 0.11, 6);
    streetTile(rect(x - 0.24, v - 0.12, 0.035, 0.16), 0.12, 2);
  },
};

wide('ka57faa1b', (h, u) => {
  const [front, back] = GAISMAS_TOWN[u] ?? GAISMAS_TOWN[u > 6 ? 6.25 : 2.25], F = streetRow(h - 0.06, front, GAISMAS_SIZE, GAISMAS_DRAW), B = streetRow(h - 0.18, back, GAISMAS_SIZE, GAISMAS_DRAW);
  return (x, y, z) => {
    begin();
    add(long(x, y, z, h, 0.82, 0.1, 0, 0.94), 5);
    if (dist() > 0.24) return dist() - 0.18;
    if (dist() < -0.2) return dist();
    const v = streetDown(x, y, z, h, 0.9);
    if (z < 0.86 && abs(x) > h - 0.3) paint(-1, 0);
    if (v < -0.2) streetDraw(F, x, v); else if (z > 0.7) streetDraw(B, x, v);
    carve(z, 0.01);
    return dist();
  };
}, { step: 0.7 });

// --- Jelly Key: 8-bit series, Enigma Path ---
// A row of castle rooms leaning back towards the far edge: tall windows of stained glass between pillars with fires on them, doors, a
// stair with a skeleton holding a light, a knight on his tower, a wizard in his niche. Vaults with water under them carry it all.
// The scene leans back: w runs up it, n comes out of it.

const ENIGMA_SIZE = { window: 1.2, door: 0.65, stairs: 1.0, knight: 0.8, niche: 0.7, banner: 0.75, doors: 0.8, vines: 0.55, twin: 1.0, roofs: 0.8 };
const ENIGMA_TOWN = {
  1.25: 'twin vines knight', 1.5: 'window door banner', 1.75: 'niche vines window stairs', 2: 'door banner window stairs', 2.25: 'knight door stairs window niche',
  2.75: 'knight door stairs window doors niche', 3: 'banner door stairs window vines twin knight',
  6.25: 'niche vines window doors banner knight door stairs niche window knight doors twin banner knight',
  7: 'niche vines window doors banner knight door stairs niche window vines knight doors twin banner stairs knight',
};
const enigmaArch = (x, w, a, top) => max(abs(x) - a, w - top + 0.9 * max(0, abs(x) - 0.3 * a) + 0.35 * max(0, abs(x) - 0.75 * a));
/** Vaults under a floor, with water standing in them. */
const enigmaVaults = (x, w, n) => {
  const p = streetEvery(x, n, 0.3), d = max(abs(p) - 0.1, min(w + 0.64, hypot(p, w + 0.64) - 0.1));
  streetTile(max(abs(d - 0.025) - 0.03, -0.98 - w), 0.08, 18);
  if (d < 0) { paint(-1, w < -0.8 ? 17 : 9); swell(-0.05); }
};
const enigmaFloor = (x, w, at, a) => { streetTile(rect(x, w - at, a, 0.05), 0.12, 20); streetTile(rect(streetEvery(x, round(a / 0.09), 0.17), w - at - 0.01, 0.06, 0.028), 0.03, 21); };
const enigmaBricks = (x, w, a, b) => streetTile(min(rect(x - a, w - b, 0.07, 0.03), rect(x - a - 0.09, w - b + 0.1, 0.06, 0.03)), 0.03, 2);
/** The round spout in the wall. */
const enigmaSpout = (x, w) => { const r = hypot(x, w); streetTile(r - 0.115, 0.07, 8); streetTile(max(abs(x) + abs(w) - 0.08, r - 0.08), 0.02, 12); };
const enigmaRoof = (x, w, a) => {
  streetTile(rect(x, w - 0.78, a, 0.16), 0.1, 1);
  const j = floor((w - 0.62) / 0.107), p = x + (j & 1) * 0.07;
  if (w > 0.62 && w < 0.94) streetTile(max(rect(p - round(p / 0.14) * 0.14, w - 0.673 - j * 0.107, 0.056, 0.042), abs(x) - a), 0.05, 2);
  streetTile(max(abs(w - 0.6 + 0.05 * abs(sin(x * 14))) - 0.03, abs(x) - a), 0.12, 1);
};
const enigmaBand = (x, w, a) => { streetTile(rect(x, w - 0.8, a, 0.13), 0.09, 1); streetTile(rect(streetEvery(x, round(a / 0.13), 0.25), w - 0.86, 0.09, 0.04), 0.04, 2); };
const enigmaVine = (x, w, s) => {
  const p = x * s;
  streetTile(min(line(p, w, -0.1, -0.3, 0.02, -0.04, 0.028), line(p, w, 0.02, -0.04, 0.0, 0.3, 0.028), abs(hypot(p + 0.12, w - 0.28) - 0.115) - 0.028, max(abs(hypot(p - 0.1, w - 0.1) - 0.085) - 0.028, w - 0.14)), 0.05, 10);
  streetTile(min(hypot(p + 0.15, w - 0.27), hypot(p - 0.13, w - 0.17)) - 0.05, 0.08, 12);
};
/** A leaded window with a pointed top. */
const enigmaGlass = (x, w, a, top) => {
  const d = max(enigmaArch(x, w, a, top), -0.3 - w);
  streetTile(max(d - 0.075, -d), 0.12, 6);
  streetTile(max(d, -0.035 - d), 0.04, 3);
  if (d >= -0.035) return;
  const r = 0.09 / a * 0.36 + 0.06, q = w + 0.4 * abs(abs(x) - 0.5 * a), i = floor(x / a * 1.5 + 0.5), j = floor(q / 0.17);
  paint(-1, (i * 3 + j * 2 + 20) % 5 < 3 ? 4 : 5);
  swell(-0.05);
  if (abs(q / 0.17 - j - 0.5) > 0.41 || abs(abs(x) - a / 3) < r * 0.18) { paint(-1, 13); swell(0.03); }
};
const ENIGMA_DRAW = {
  window(x, w) {
    enigmaBand(x, w, 0.56);
    enigmaGlass(x, w, 0.3, 0.6);
    streetTile(rect(abs(x) - 0.47, w - 0.03, 0.07, 0.37), 0.13, 7);
    streetTile(rect(abs(x) - 0.47, w - 0.4, 0.1, 0.05), 0.15, 7);
    streetTile(max(abs(abs(x) - 0.47) - 0.075 + 0.28 * max(0, w - 0.52), abs(w - 0.58) - 0.12), 0.16, 8);
    streetTile(min(hypot(x - 0.02, w + 0.13) - 0.06, line(x, w, -0.02, -0.17, -0.18, -0.25, 0.03)), 0.12, 14);
    enigmaFloor(x, w, -0.38, 0.57);
    enigmaVaults(x, w, 4);
  },
  door(x, w, i) {
    enigmaRoof(x, w, 0.33);
    enigmaDoor(x, w, 0.17);
    streetTile(rect(abs(x) - 0.26, w - 0.1, 0.045, 0.46), 0.1, 7);
    if (i & 1) enigmaChest(x, w); else enigmaPotion(x, w);
    enigmaFloor(x, w, -0.38, 0.33);
    enigmaVaults(x, w, 2);
  },
  // Steps up to the right, the skeleton at the top of them.
  stairs(x, w) {
    enigmaBand(x, w, 0.5);
    paint(rect(x, w - 0.14, 0.5, 0.5), 9);
    enigmaVine(x + 0.24, w - 0.06, 1);
    const at = -0.38 + 0.11 * clamp(floor((x + 0.42) / 0.14), 0, 4), d = max(w - at, abs(x) - 0.5, -0.98 - w);
    streetTile(d, 0.11, 0);
    if (d < 0 && w > at - 0.055) paint(-1, abs(streetEvery(x + 0.07, 7, 0.14)) < 0.05 ? 21 : 20);
    enigmaBricks(x, w, -0.02, -0.4);
    enigmaBricks(x, w, 0.3, -0.18);
    enigmaSpout(x - 0.27, w + 0.42);
    streetTile(rect(x - 0.27, w + 0.75, 0.035, 0.2), 0.04, 17);
    const c = max(abs(x + 0.24) - 0.13, min(w + 0.62, hypot(x + 0.24, w + 0.62) - 0.13));
    streetTile(max(abs(c - 0.025) - 0.03, -0.98 - w), 0.07, 18);
    if (c < 0) { paint(-1, w < -0.78 ? 17 : 9); swell(-0.05); }
    enigmaBones(x - 0.24, w - 0.2);
  },
  knight(x, w, i) {
    enigmaRoof(x, w, 0.4);
    paint(rect(x, w - 0.2, 0.4, 0.42), 9);
    enigmaVine(x - 0.26, w - 0.05, -1);
    const d = max(abs(x + 0.02) - 0.36 + 0.09 * (w > -0.28), w + 0.16, -0.98 - w);
    streetTile(d, 0.13, 0);
    streetTile(max(abs(w + 0.18) - 0.04, abs(x + 0.02) - 0.3), 0.14, 20);
    streetTile(rect(streetEvery(x + 0.02, 3, 0.18), w + 0.17, 0.06, 0.025), 0.03, 21);
    enigmaSpout(x + 0.1, w + 0.46);
    enigmaBricks(x, w, 0.16, -0.34);
    enigmaBricks(x, w, 0.14, -0.72);
    streetTile(rect(x + 0.14, w + 0.8, 0.14, 0.05), 0.03, 2);
    // Helmet and visor, red plume, sword.
    const s = i & 1 ? -x : x;
    streetTile(rect(s + 0.05, w - 0.12, 0.19, 0.19, 0.07), 0.17, 11);
    if (abs(w - 0.15) < 0.028 && abs(s + 0.05) < 0.14) { paint(-1, 9); swell(-0.05); } else if (abs(w - 0.02) < 0.06 && abs(streetEvery(s + 0.05, 3, 0.09)) < 0.018) swell(-0.05);
    streetTile(rect(s + 0.1, w - 0.36, 0.17, 0.07, 0.03), 0.17, 12);
    streetTile(rect(s - 0.2, w - 0.02, 0.06, 0.06), 0.17, 12);
    streetTile(line(s, w, 0.22, 0.06, 0.34, 0.32, 0.035), 0.15, 13);
  },
  // A wizard under a round arch, white hood and a staff with an orb.
  niche(x, w, i) {
    enigmaBand(x, w, 0.35);
    const a = max(abs(x) - 0.27, min(w - 0.36, hypot(x, w - 0.36) - 0.27), -0.2 - w);
    streetTile(max(a - 0.07, -a), 0.12, 6);
    if (a < 0) { paint(-1, 9); swell(-0.05); }
    const s = i & 1 ? -x : x;
    streetTile(max(rect(s - 0.03, w - 0.02, 0.1 + 0.25 * max(0, 0.12 - w), 0.2)), 0.15, 13);
    streetTile(min(hypot(s - 0.03, w - 0.22) - 0.16, line(s, w, 0.04, 0.32, 0.18, 0.44, 0.045)), 0.17, 13);
    paint(disc(s - 0.02, w - 0.19, 0.115, 0.1), 9);
    paint(rect(abs(s - 0.02) - 0.05, w - 0.2, 0.026, 0.032), 14);
    paint(max(abs(w - 0.02) - 0.025, abs(s - 0.03) - 0.14), 12);
    streetTile(line(s, w, -0.17, -0.18, -0.17, 0.34, 0.026), 0.16, 10);
    streetTile(hypot(s + 0.17, w - 0.38) - 0.085, 0.17, 10);
    streetTile(hypot(s + 0.17, w - 0.38) - 0.045, 0.02, 12);
    streetTile(rect(x, w + 0.62, 0.33, 0.4), 0.1, 0);
    enigmaFloor(x, w, -0.24, 0.35);
    enigmaBricks(x, w, -0.12, -0.42);
    enigmaBricks(x, w, 0.1, -0.56);
    streetTile(rect(x - 0.02, w + 0.8, 0.15, 0.08), 0.05, 16);
  },
  // A gate tower with a banner over the gate.
  banner(x, w) {
    enigmaBand(x, w, 0.38);
    streetTile(rect(x, w + 0.1, 0.35, 0.78), 0.06, 0);
    streetTile(rect(abs(x) - 0.27, w - 0.26, 0.06, 0.3), 0.1, 7);
    streetTile(max(abs(w - 0.55) - 0.06, abs(x) - 0.36), 0.14, 7);
    paint(rect(x, w - 0.2, 0.2, 0.3), 9);
    streetTile(max(rect(x, w - 0.22, 0.155, 0.26), -0.04 + 0.6 * abs(x) - w), 0.08, 12);
    streetTile(min(disc(x, w - 0.25, 0.06, 0.09), rect(x, w - 0.15, 0.085, 0.022)), 0.03, 14);
    streetTile(rect(x, w - 0.46, 0.18, 0.025), 0.04, 14);
    enigmaFloor(x, w, -0.24, 0.37);
    const c = max(abs(x) - 0.17, min(w + 0.52, hypot(x, w + 0.52) - 0.17));
    streetTile(max(abs(c - 0.04) - 0.045, -0.98 - w), 0.08, 18);
    if (c < 0) { paint(-1, w < -0.72 ? 17 : 9); swell(-0.08); }
    enigmaBricks(abs(x), w, 0.27, -0.42);
  },
  doors(x, w) {
    enigmaRoof(x, w, 0.4);
    enigmaDoor(abs(x) - 0.19, w, 0.13);
    streetTile(rect(streetEvery(x, 3, 0.375), w - 0.08, 0.035, 0.44), 0.1, 7);
    enigmaPotion(x + 0.02, w);
    streetTile(rect(x, w + 0.68, 0.36, 0.3), 0.07, 0);
    enigmaFloor(x, w, -0.38, 0.4);
    enigmaBricks(x, w, -0.2, -0.56);
    enigmaBricks(x, w, 0.12, -0.7);
  },
  vines(x, w) {
    enigmaBand(x, w, 0.27);
    paint(rect(x, w - 0.14, 0.28, 0.5), 9);
    enigmaVine(x + 0.06, w - 0.08, 1);
    enigmaVine(x - 0.12, w + 0.02, -1);
    enigmaFloor(x, w, -0.38, 0.28);
    enigmaVaults(x, w, 2);
  },
  // Two arches side by side, a window behind one and the reaper in the other.
  twin(x, w) {
    enigmaBand(x, w, 0.5);
    const s = abs(x) - 0.23, a = max(abs(s) - 0.17, min(w - 0.32, hypot(s, w - 0.32) - 0.17), -0.3 - w);
    if (x > 0) enigmaGlass(x - 0.23, w, 0.17, 0.5);
    else if (a < 0) { paint(-1, 9); swell(-0.05); }
    streetTile(max(a - 0.06, -a), 0.12, 6);
    streetTile(rect(streetEvery(x, 3, 0.46), w - 0.02, 0.055, 0.32), 0.14, 7);
    streetTile(rect(streetEvery(x, 3, 0.46), w - 0.33, 0.085, 0.05), 0.16, 7);
    streetTile(min(rect(x + 0.08, w + 0.08, 0.13, 0.2, 0.04), hypot(x + 0.08, w - 0.15) - 0.13), 0.15, 11);
    streetTile(disc(x + 0.08, w - 0.14, 0.075, 0.085), 0.03, 13);
    paint(rect(abs(x + 0.08) - 0.033, w - 0.15, 0.018, 0.028), 9);
    streetTile(min(line(x, w, -0.3, -0.26, -0.24, 0.3, 0.024), line(x, w, -0.24, 0.3, -0.04, 0.36, 0.035)), 0.17, 14);
    enigmaFloor(x, w, -0.38, 0.5);
    enigmaVaults(x, w, 3);
  },
};
const enigmaDoor = (x, w, a) => {
  const d = max(enigmaArch(x, w, a, 0.52), -0.33 - w);
  if (d < 0) { paint(-1, 9); swell(-0.05); }
  streetTile(max(abs(x) - a * 0.62 * clamp((0.5 - w) / 0.4), -0.3 - w), 0.05, 1);
  if (abs(x) < a * 0.6 && w > -0.3 && w < 0.42 && abs((((w + 0.7 * abs(x)) * 5.5 + 9) % 1) - 0.5) < 0.16) { paint(-1, 9); swell(-0.02); }
};
const enigmaPotion = (x, w) => { streetTile(min(hypot(x, w + 0.24) - 0.08, rect(x, w + 0.14, 0.03, 0.04)), 0.12, 17); };
const enigmaChest = (x, w) => { streetTile(rect(x, w + 0.21, 0.13, 0.11, 0.02), 0.14, 15); if (rect(x, w + 0.21, 0.09, 0.07) < 0 && abs(w + 0.2) > 0.02) swell(-0.03); };
const enigmaBones = (x, w) => {
  streetTile(rect(x, w - 0.18, 0.1, 0.095, 0.035), 0.16, 13);
  paint(rect(abs(x) - 0.045, w - 0.17, 0.027, 0.03), 12);
  streetTile(min(rect(x, w - 0.02, 0.028, 0.09), rect(x, streetEvery(w - 0.02, 2, 0.07), 0.085, 0.018), line(abs(x), w, 0.02, -0.06, 0.07, -0.16, 0.026)), 0.13, 13);
  streetTile(line(x, w, 0.06, 0.0, 0.2, 0.06, 0.022), 0.13, 13);
  streetTile(max(abs(x - 0.21) - 0.06 + 0.3 * max(0, w - 0.18), abs(w - 0.18) - 0.12), 0.15, 14);
};

wide('k3c148391', (h, u) => {
  const row = streetRow(h - 0.13, ENIGMA_TOWN[u] ?? ENIGMA_TOWN[u > 6.4 ? 7 : 2.25], ENIGMA_SIZE, ENIGMA_DRAW);
  return (x, Y, Z) => {
    const y = Y * 0.9 + (Z - 0.68) * 0.435, n = (Z - 0.68) * 0.9 - Y * 0.435, ax = abs(along(x, h));
    begin();
    // The block, its corners cut in little steps.
    const p = floor(Z / 0.13) * 0.13, side = 1 - 0.1 * Z, e = max(ax - side, abs(Y) - side, (ax + abs(Y)) * 0.707 - 1.29 + 0.05 * (p - 0.5));
    add(max(e * 0.9, n, -Z), 0);
    if (dist() > 0.25) return dist() - 0.18;
    if (n < -0.12) { if (y > 0.6 && Z > 0.7) paint(-1, 19); return dist(); }
    streetRise = 1;
    paint(-0.05 - n, 19);
    paint(max(e + 0.06, -0.05 - n), 0);
    if (e < 0) streetDraw(row, x, y / 1.1);
    // Whatever stands out stays over the block.
    carve(-e - 0.02, 0.01);
    return dist();
  };
}, { step: 0.55 });

// --- Jelly Key: 8-bit series II, Pipeline Bots ---
// The machine town under its smooth clear block, one works after another: tiled roofs that roll over the front edge and let a pipe
// down into the water, gates on two legs, a truss, a wall, stone blocks along the bottom; behind them crates, signs, clouds and robots.

const BOTS_SIZE = {
  roofed: 1.35, pier: 1.1, gate: 0.8, castle: 1.4, truss: 1.2, bulwark: 1.1, shore: 0.7,
  lattice: 0.95, sky: 1.0, robot: 0.55, crates: 0.8, sign: 0.75, rails: 0.85, hook: 0.5, tiles: 1.2, bot: 0.55,
};
const BOTS_TOWN = {
  1.25: ['roofed bulwark', 'sign robot rails'],
  1.5: ['castle roofed', 'robot crates bot sign'],
  2: ['castle pier bulwark', 'tiles sky hook robot'],
  2.25: ['roofed pier gate shore', 'lattice sky hook robot sign'],
  2.75: ['truss roofed bulwark roofed', 'crates robot sign bot sky rails hook'],
  6.25: ['roofed pier truss gate castle pier bulwark roofed truss gate bulwark roofed', 'lattice sky hook crates robot sign crates sky tiles bot rails sky hook robot sign'],
};
const botsCog = (x, v) => { const r = hypot(x, v); streetTile(max(r - 0.085, 0.03 - r), 0.045, 4); };
const botsBeam = (x, v, a) => { streetTile(rect(x, v, a, 0.075), 0.045, 3); streetTile(rect(streetEvery(x, max(2, round(a / 0.13)), 0.25), v, 0.065, 0.05), 0.015, 8); };
/** Stone blocks along the foot, n of them, with a yellow plant on top here and there. */
const botsBlocks = (x, v, n) => {
  const p = streetEvery(x, n, 0.23), d = rect(p, v + 1.52, 0.1, 0.24, 0.02);
  streetTile(min(d, rect(x, v + 1.78, n * 0.115 - 0.02, 0.09)), 0.04, 9);
  if (d < -0.02 && rect(abs(p) - 0.04, v + 1.5, 0.02, 0.09) < 0) swell(-0.03);
  if (n > 3) streetTile(rect(streetPix(x - 0.12, 0.05), v + 1.2, 0.12, 0.05), 0.05, 4);
};
const botsWater = (x, v) => { if (v < -0.85 && v > -1.25) paint(max(abs((((v * 4 + 20) % 1) - 0.5)) - 0.12, abs(((x * 1.3 + floor(v * 4) * 0.37 + 30) % 1) - 0.5) - 0.24), 11); };
const botsCloud = (x, v, a) => { const p = streetPix(x, 0.05), q = streetPix(v, 0.05); streetTile(min(disc(p, q, a, a * 0.42), disc(p + a * 0.3, q - a * 0.3, a * 0.55, a * 0.4)), 0.02, 10); };
const BOTS_DRAW = {
  roofed(x, v) {
    botsWater(x, v);
    const d = rect(x + 0.04, v + 0.72, 0.58, 0.3, 0.06);
    streetTile(d, 0.05, 8);
    if (d < -0.02 && (abs(streetEvery(x + 0.04, 5, 0.23)) < 0.02 || abs(v + 0.74) < 0.02)) swell(-0.03);
    streetTile(rect(x - 0.56, v + 1.15, 0.065, 0.68), 0.05, 8);
    botsBeam(x, v + 0.36, 0.63);
    botsBlocks(x + 0.1, v, 5);
  },
  pier(x, v) {
    botsWater(x, v);
    botsCloud(x + 0.1, v + 0.52, 0.32);
    streetTile(max(abs(v + 0.36) - 0.025, abs(x) - 0.5), 0.02, 2);
    botsBlocks(x, v, 4);
  },
  gate(x, v) {
    botsWater(x, v);
    streetTile(rect(abs(x) - 0.2, v + 1.15, 0.085, 0.72), 0.05, 8);
    if (abs(abs(x) - 0.2) < 0.02 && v < -0.4 && v > -1.6) swell(-0.02);
    streetTile(rect(x, v + 0.56, 0.34, 0.16, 0.03), 0.06, 7);
    botsBeam(x, v + 0.38, 0.35);
    streetTile(rect(streetEvery(x, 3, 0.2), v + 0.6, 0.05, 0.06), 0.02, 8);
  },
  // Orange arches with a dark lattice in the middle of them.
  castle(x, v) {
    botsWater(x, v);
    const p = abs(x) - 0.42, a = max(rect(x, v + 0.72, 0.68, 0.32), -max(abs(p) - 0.1, v + 0.8));
    streetTile(a, 0.05, 8);
    if (a < -0.02 && abs(streetEvery(x, 7, 0.21)) < 0.018) swell(-0.03);
    streetTile(rect(x, v + 0.72, 0.17, 0.42), 0.07, 3);
    streetTile(rect(streetEvery(x, 2, 0.15), streetEvery(v + 0.64, 3, 0.17), 0.045, 0.05), 0.015, 10);
    botsBeam(abs(x) - 0.42, v + 0.36, 0.25);
    streetTile(rect(abs(x) - 0.6, v + 0.82, 0.05, 0.08), 0.07, 4);
    streetTile(rect(x + 0.5, v + 1.52, 0.16, 0.24), 0.04, 9);
  },
  // A dark frame on three legs over a drum in red and white.
  truss(x, v) {
    botsWater(x, v);
    streetTile(rect(x, v + 0.62, 0.52, 0.17, 0.05), 0.04, 10);
    streetTile(rect(streetEvery(x, 4, 0.25), v + 0.62, 0.06, 0.15), 0.015, 7);
    streetTile(min(rect(streetEvery(x, 3, 0.52), v + 0.78, 0.055, 0.48), rect(x, v + 0.38, 0.57, 0.05)), 0.07, 3);
    botsBlocks(x, v, 5);
  },
  bulwark(x, v) {
    botsWater(x, v);
    const d = min(rect(x, v + 0.62, 0.52, 0.17), rect(streetEvery(x, 5, 0.22), v + 0.44, 0.07, 0.07));
    streetTile(d, 0.05, 9);
    if (d < -0.01 && (abs(streetEvery(x, 6, 0.2) - 0.1) < 0.02 || abs(v + 0.62) < 0.02)) swell(-0.03);
    streetTile(rect(x - 0.42, v + 1.1, 0.06, 0.4), 0.05, 3);
    botsBlocks(x, v, 4);
  },
  shore(x, v) {
    botsWater(x, v);
    paint(max(abs(x + 0.1 + 0.05 * (floor(v * 6) & 1)) - 0.15, v + 0.3), 10);
    streetTile(rect(x - 0.1, v + 1.58, 0.24, 0.2), 0.04, 7);
  },
  // A dark wall of little windows under a tiled roof.
  lattice(x, v) {
    streetTile(rect(x, v - 0.12, 0.42, 0.3), 0.03, 9);
    const w = rect(streetEvery(x, 4, 0.2), streetEvery(v - 0.13, 3, 0.18), 0.065, 0.055);
    if (w < 0) { paint(-1, 3); swell(-0.03); }
    streetTile(rect(x, v - 0.56, 0.45, 0.11), 0.04, 7);
    botsBeam(x, v - 0.6, 0.45);
    botsCog(x + 0.3, v - 0.16);
    botsCog(x + 0.05, v - 0.02);
    botsCog(x - 0.24, v + 0.14);
  },
  // Clouds, a key and a few bricks in the air.
  sky(x, v) {
    botsCloud(x + 0.22, v - 0.55, 0.22);
    botsCloud(x - 0.3, v - 0.4, 0.17);
    streetTile(rect(streetEvery(x + 0.12, 3, 0.11), v - 0.12, 0.048, 0.07), 0.05, 7);
    streetTile(min(abs(hypot(x - 0.3, v - 0.12) - 0.055) - 0.03, line(x, v, 0.22, 0.08, 0.08, 0.0, 0.026)), 0.06, 4);
  },
  robot(x, v) {
    streetTile(rect(x, v - 0.08, 0.2, 0.16, 0.04), 0.06, 5);
    paint(rect(x, v - 0.08, 0.14, 0.1), 6);
    paint(rect(abs(x) - 0.05, v - 0.09, 0.02, 0.035), 11);
    streetTile(rect(abs(x) - 0.13, v + 0.13, 0.045, 0.05), 0.05, 5);
    botsCog(x + 0.16, v - 0.42);
    botsCog(x - 0.1, v - 0.54);
  },
  // A crate with a cross on it in a red and white frame.
  crates(x, v) {
    const d = rect(x, v - 0.4, 0.32, 0.27);
    streetTile(d, 0.04, 7);
    if (d > -0.07 && d < 0 && ((floor(x / 0.09) + floor(v / 0.09)) & 1)) paint(-1, 10);
    if (d < -0.07) paint(-1, 3);
    streetTile(max(min(abs(abs(x) - abs(v - 0.4)) - 0.035, hypot(x, v - 0.4) - 0.075), d + 0.09), 0.025, 8);
    botsCloud(x + 0.1, v + 0.02, 0.16);
    botsCog(x - 0.27, v + 0.04);
  },
  sign(x, v) {
    streetTile(rect(x, v - 0.45, 0.31, 0.17), 0.04, 3);
    streetTile(rect(x, v - 0.45, 0.25, 0.115), 0.015, 7);
    streetTile(max(abs(x) + abs(v - 0.45) - 0.12, 0.05 - abs(x) - abs(v - 0.45)), 0.03, 4);
    streetTile(rect(abs(x) - 0.22, v - 0.68, 0.035, 0.09), 0.03, 9);
    botsCloud(x, v - 0.06, 0.2);
  },
  rails(x, v) {
    botsCloud(x - 0.1, v - 0.34, 0.24);
    streetTile(min(rect(x, v - 0.6, 0.4, 0.035), rect(x + 0.2, v - 0.4, 0.035, 0.22), rect(x, v - 0.14, 0.4, 0.035)), 0.05, 9);
    streetTile(rect(streetEvery(x, 3, 0.3), v - 0.14, 0.05, 0.065), 0.055, 9);
    botsCog(x - 0.02, v - 0.0);
  },
  // An orange pipe bending over a green one.
  hook(x, v) {
    streetTile(min(line(x, v, -0.05, -0.25, -0.05, 0.12, 0), line(x, v, -0.05, 0.12, 0.2, 0.24, 0)) - 0.05, 0.04, 11);
    streetTile(min(line(x, v, -0.14, -0.25, -0.14, 0.24, 0), line(x, v, -0.14, 0.24, 0.12, 0.36, 0)) - 0.07, 0.06, 8);
    streetTile(rect(x - 0.14, v - 0.35, 0.05, 0.1), 0.08, 7);
    botsCloud(x + 0.02, v - 0.6, 0.15);
  },
  // Rows of tiles behind a red yard.
  tiles(x, v) {
    streetTile(rect(x, v - 0.2, 0.56, 0.42), 0.02, 7);
    if (v < 0.4 && streetJoint(x + 9, v + 9, 0.26, 0.15)) swell(-0.015);
    botsBeam(x, v - 0.64, 0.57);
    botsBeam(x + 0.06, v - 0.48, 0.57);
    streetTile(rect(x + 0.22, v - 0.1, 0.17, 0.13, 0.03), 0.06, 9);
    paint(rect(x + 0.22, v - 0.1, 0.11, 0.075), 6);
    streetTile(rect(x - 0.28, v - 0.04, 0.12, 0.06), 0.04, 4);
    if (abs((((x + v) * 9 + 40) % 1) - 0.5) < 0.2) paint(rect(x - 0.28, v - 0.04, 0.12, 0.06), 3);
    botsCog(x - 0.24, v - 0.24);
  },
  // A robot that looks like a blue screen with ears.
  bot(x, v) {
    streetTile(rect(x, v - 0.1, 0.19, 0.15, 0.05), 0.06, 11);
    streetTile(rect(abs(x) - 0.21, v - 0.12, 0.035, 0.07), 0.05, 4);
    paint(rect(x, v - 0.09, 0.13, 0.085), 3);
    paint(rect(abs(x) - 0.055, v - 0.09, 0.03, 0.035), 6);
    botsCog(x, v - 0.42);
    botsCloud(x, v - 0.62, 0.17);
  },
};

wide('k5e92bc', (h, u) => {
  const [front, back] = BOTS_TOWN[u] ?? BOTS_TOWN[u > 6 ? 6.25 : 2.25], F = streetRow(h - 0.12, front, BOTS_SIZE, BOTS_DRAW), B = streetRow(h - 0.28, back, BOTS_SIZE, BOTS_DRAW);
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.74, 0.07, 0, 1.0);
    add(e, 0);
    if (e > 0.18) return e - 0.07;
    if (e < -0.15) return e;
    const v = streetDown(x, y, z, h, 0.95), end = abs(x) - h + 1 > -y && z < 0.95;
    paint(-1, end ? 2 : v < -0.3 ? 1 : 0);
    if (end) { if (x > 0 || y > 0.2) paint(abs(y - 0.25 + 0.06 * (floor(z * 8) & 1)) - 0.24, 10); if (y < -0.35) streetDraw(F, x, v); }
    else if (v < -0.28) streetDraw(F, x, v); else if (z > 0.7) streetDraw(B, x, v);
    carve(z, 0.01);
    return dist();
  };
}, { step: 0.75 });

// --- Jelly Key: 8-bit series III, Neon era ---
// A street front in a smooth clear block. One long roof runs over the front edge with its lights on; under it follow drains with slime
// running out, a fan, a train, rows of servers. Behind it, on the top, lie towers and signs, and a robot flying past on a rocket.

const NEON_SIZE = {
  sewers: 1.2, fan: 0.7, train: 1.3, servers: 1.1, drum: 0.55, kiosk: 0.4,
  friend: 1.15, cam: 0.5, board: 0.6, tower: 0.7, stripes: 0.6, gem: 0.45, blast: 0.6, coins: 0.45, lamp: 0.5,
};
const NEON_TOWN = {
  1.25: ['fan sewers', 'board friend stripes'],
  1.5: ['train drum kiosk', 'board stripes lamp tower'],
  1.75: ['sewers fan train', 'tower friend cam board'],
  2: ['drum servers train kiosk', 'stripes tower friend board lamp'],
  2.25: ['sewers fan kiosk train', 'gem tower friend board cam stripes'],
  2.75: ['sewers fan train servers drum', 'cam board friend blast tower gem lamp stripes'],
  6.25: ['sewers kiosk train fan drum servers kiosk sewers train drum servers kiosk train sewers fan', 'gem tower board friend tower blast lamp coins stripes gem board cam friend tower coins stripes lamp board tower gem'],
};
/** The roof over the front edge, its light let into it. */
const neonRoof = (x, v, a) => {
  streetTile(rect(x, v + 0.66, a, 0.25), 0.05, 1);
  if (v < -0.62 && abs(streetEvery(v + 0.78, 2, 0.12)) < 0.015) swell(-0.02);
  streetTile(max(rect(x, v + 0.52, a - 0.06, 0.04), abs(streetEvery(x, max(1, round(a / 0.22)), 0.42)) - 0.16), 0.02, 2);
};
const neonSlime = (x, v, a) => paint(max(v + 1.52 - 0.08 * (floor(x * 6) & 1), abs(x) - a), 7);
/** Neon writing in a frame. */
const neonText = (x, v, a, b, m) => {
  streetTile(max(rect(x, v, a, b), -rect(x, v, a - 0.045, b - 0.045)), 0.05, m);
  const i = floor(x / 0.1);
  streetTile(max(rect(x, v, a - 0.08, b - 0.075), min(abs(x / 0.1 - i - 0.5) * 0.1 - 0.022, abs(v + (i & 1 ? 0.03 : -0.03)) - 0.018)), 0.04, m);
};
const NEON_DRAW = {
  sewers(x, v) {
    paint(max(abs(streetEvery(x, 4, 0.36)) - 0.06, v + 0.9), 4);
    neonSlime(x, v, 0.62);
    const p = streetEvery(x, 3, 0.36);
    streetTile(rect(p, v + 1.2, 0.11, 0.14, 0.02), 0.05, 5);
    paint(max(abs(p) - 0.05, v + 1.2), 7);
    neonRoof(x, v, 0.6);
  },
  // A big fan let into the roof, one drain below it.
  fan(x, v) {
    paint(max(abs(x) - 0.33, v + 0.9), 3);
    neonSlime(x, v, 0.36);
    streetTile(rect(x, v + 1.3, 0.11, 0.12, 0.02), 0.04, 5);
    paint(max(abs(x) - 0.05, v + 1.3), 7);
    neonRoof(x, v, 0.35);
    streetTile(rect(x, v + 0.62, 0.25, 0.27, 0.02), 0.06, 6);
    const r = hypot(x, v + 0.62), a = atan2(x, v + 0.62);
    paint(r - 0.2, 1);
    streetTile(max(r - 0.18, 0.05 - r, abs(streetEvery(((a / PI) * 1.5 + 4.5) % 1 - 0.5, 1, 1)) - 0.27), 0.03, 13);
  },
  // Windows in a row, a row of small ones below, hatches in the roof.
  train(x, v) {
    streetTile(rect(x, v + 1.3, 0.62, 0.5), 0.03, 3);
    streetTile(rect(streetEvery(x, 5, 0.24), v + 1.08, 0.085, 0.13), 0.03, 4);
    streetTile(rect(streetEvery(x, 9, 0.135), v + 1.38, 0.04, 0.07), 0.03, 5);
    paint(rect(x, v + 1.68, 0.62, 0.14), 9);
    neonRoof(x, v, 0.65);
    const p = streetEvery(x, 3, 0.4);
    streetTile(rect(p, v + 0.68, 0.14, 0.09), 0.02, 14);
    if (rect(p, v + 0.68, 0.14, 0.09) < 0 && abs((((x + v) * 8 + 40) % 1) - 0.5) < 0.2) paint(-1, 1);
  },
  servers(x, v) {
    streetTile(rect(x, v + 1.3, 0.54, 0.5), 0.02, 1);
    streetTile(max(rect(streetEvery(x, 3, 0.42), v + 1.3, 0.09, 0.46), 0.04 - abs(((v * 5 + 20) % 1) - 0.5) * 0.2), 0.04, 5);
    streetTile(rect(streetEvery(abs(x) - 0.21, 2, 0.1), v + 1.28, 0.026, 0.26), 0.03, 7);
    neonRoof(x, v, 0.55);
    streetTile(rect(x, v + 0.76, 0.5, 0.035), 0.02, 9);
  },
  // A round tank lying over the edge.
  drum(x, v) {
    const d = rect(x, v + 0.85, 0.24, 0.42, 0.1);
    streetTile(d, 0.09, 17);
    streetTile(max(abs(v + 0.68) - 0.06, d), 0.02, 13);
    streetTile(max(abs(v + 0.5) - 0.05, d), 0.02, 10);
    streetTile(rect(x, v + 1.55, 0.25, 0.3), 0.04, 17);
    streetTile(rect(x, v + 1.45, 0.11, 0.09), 0.03, 6);
  },
  kiosk(x, v) {
    streetTile(rect(x, v + 1.25, 0.18, 0.55), 0.05, 15);
    streetTile(rect(streetEvery(x, 2, 0.13), v + 1.1, 0.04, 0.06), 0.02, 10);
    streetTile(rect(x, v + 1.5, 0.09, 0.13), 0.03, 5);
    paint(rect(x, v + 0.5, 0.17, 0.14), 9);
    paint(rect(streetPix(x, 0.12), v + 0.52, 0.1, 0.03), 13);
  },
  // The robot on a rocket, fire behind.
  friend(x, v) {
    streetTile(line(x, v, -0.48, 0.02, -0.02, -0.1, 0.075), 0.06, 9);
    streetTile(hypot(x + 0.5, v - 0.02) - 0.05, 0.08, 13);
    const k = clamp((x - 0.05) / 0.45), f = abs(v + 0.12 + 0.1 * k - 0.03 * sin(x * 26)) - 0.1 * (1 - 0.6 * k) - 0.015 * sin(x * 40);
    streetTile(max(f, 0.02 - x, x - 0.52), 0.06, 14);
    streetTile(max(f + 0.045, 0.02 - x, x - 0.42), 0.02, 13);
    streetTile(rect(x + 0.26, v - 0.14, 0.17, 0.14, 0.05), 0.09, 11);
    paint(rect(x + 0.27, v - 0.11, 0.12, 0.075), 12);
    paint(rect(abs(x + 0.27) - 0.05, v - 0.12, 0.022, 0.035), 3);
    neonText(x - 0.22, v - 0.24, 0.26, 0.12, 15);
    streetTile(rect(x + 0.05, v - 0.56, 0.44, 0.13), 0.03, 3);
    streetTile(rect(streetEvery(x + 0.05, 4, 0.2), v - 0.56, 0.055, 0.06), 0.03, 9);
  },
  // Something like an eye in a black frame, and a coin.
  cam(x, v) {
    streetTile(rect(x, v - 0.02, 0.19, 0.19, 0.06), 0.07, 1);
    streetTile(max(abs(rect(x, v - 0.02, 0.11, 0.1, 0.04)) - 0.025, 0.03 - abs(x + v)), 0.03, 11);
    paint(rect(x, v - 0.02, 0.04, 0.04), 14);
    neonText(x, v - 0.5, 0.21, 0.15, 14);
  },
  board(x, v) {
    neonText(x, v - 0.5, 0.26, 0.17, 15);
    streetTile(rect(x, v - 0.04, 0.25, 0.2), 0.03, 3);
    streetTile(max(abs(abs(streetEvery(x, 2, 0.24)) * 0.8 + v - 0.02) - 0.035, abs(x) - 0.22), 0.04, 13);
    streetTile(rect(x, v + 0.14, 0.2, 0.025), 0.04, 9);
  },
  // A tower block with its lights on.
  tower(x, v, i) {
    streetTile(rect(x, v - 0.24, 0.3, 0.44), 0.05, i % 3 ? 3 : 1);
    streetTile(rect(streetEvery(x, 3, 0.17), streetEvery(v - 0.14, 4, 0.15), 0.055, 0.045), 0.03, i % 2 ? 9 : 10);
    streetTile(rect(x, v - 0.56, 0.24, 0.07), 0.03, i % 2 ? 14 : 13);
    streetTile(rect(x + 0.2, v - 0.68, 0.05, 0.08), 0.06, 10);
  },
  // White bars across a red wall.
  stripes(x, v) {
    streetTile(rect(x, v - 0.16, 0.26, 0.38), 0.04, 9);
    streetTile(max(rect(x, v - 0.16, 0.24, 0.35), abs((((x * 0.6 + v) * 5 + 40) % 1) - 0.5) * 0.17 - 0.042), 0.04, 10);
    streetTile(rect(x, v - 0.64, 0.24, 0.06), 0.05, 13);
  },
  gem(x, v) {
    const d = abs(x) + abs(v - 0.5), g = abs(x) + abs(v + 0.02);
    streetTile((d - 0.21) * 0.7, 0.05, 10);
    paint(d - 0.15, 14);
    paint(d - 0.07, 13);
    streetTile(max(g - 0.18, 0.1 - g) * 0.7, 0.05, 14);
    paint(g - 0.06, 14);
  },
  // Bang.
  blast(x, v) {
    const r = hypot(x, v - 0.1), a = atan2(v - 0.1, x), d = r - 0.2 - 0.045 * sin(a * 8);
    streetTile(d, 0.07, 14);
    streetTile(d + 0.07, 0.02, 13);
    paint(r - 0.07, 10);
    streetTile(rect(x, v - 0.56, 0.2, 0.12), 0.05, 6);
    paint(rect(abs(x) - 0.08, v - 0.56, 0.04, 0.05), 1);
  },
  coins(x, v) {
    const p = streetEvery(x + 0.5 * v + 0.05, 1, 1), q = streetEvery(v - 0.05, 3, 0.22), r = hypot(p, q);
    streetTile(max(r - 0.095, 0.035 - r), 0.06, 13);
    streetTile(rect(x, v - 0.58, 0.16, 0.1), 0.05, 9);
    paint(rect(x, v - 0.58, 0.1, 0.05), 10);
  },
  // A lamp like a flower, on a dark box.
  lamp(x, v) {
    const r = hypot(x, v - 0.02), a = atan2(v - 0.02, x);
    streetTile(r - 0.17 - 0.02 * sin(a * 8), 0.06, 16);
    paint(r - 0.1, 11);
    paint(r - 0.045, 13);
    streetTile(rect(x, v - 0.48, 0.2, 0.18), 0.04, 3);
    streetTile(max(abs(abs(x) * 0.8 + v - 0.5) - 0.035, abs(x) - 0.15), 0.03, 14);
    streetTile(rect(x, v - 0.4, 0.13, 0.03), 0.04, 13);
  },
};

wide('kb6d549d6', (h, u) => {
  const [front, back] = NEON_TOWN[u] ?? NEON_TOWN[u > 6 ? 6.25 : 2.25], F = streetRow(h - 0.12, front, NEON_SIZE, NEON_DRAW), B = streetRow(h - 0.28, back, NEON_SIZE, NEON_DRAW);
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.74, 0.07, 0, 1.0);
    add(e, 0);
    if (e > 0.18) return e - 0.07;
    if (e < -0.15) return e;
    const v = streetDown(x, y, z, h, 0.95), end = abs(x) - h + 1 > -y && z < 0.95;
    if (end) {
      // The ends: stepped walls at the front, then whatever glows behind.
      const k = y * 0.8 + z * 0.5 + 0.35;
      paint(-1, y < -0.42 ? (z > 0.72 ? 1 : 3) : k > 0.05 && k < 0.55 ? 17 : 8);
      if (y < -0.42 && abs(((z * 6) % 1) - 0.5) < 0.12) swell(-0.015);
      if (z < 0.2 + 0.1 * (floor(y * 6) & 1)) paint(-1, 7);
    } else if (v < -0.36) { if (v < -0.9) paint(-1, 3); streetDraw(F, x, v); } else if (z > 0.7) streetDraw(B, x, v);
    carve(z, 0.01);
    return dist();
  };
}, { step: 0.75 });

// --- Jelly Key: 8-bit series, Pipeline City ---
// A landscape in a clear block on a plinth of bricks with coins let into it. Up to 2.25u it is one piece of country: cliffs, a river
// or a pond, hedges on brick walls, trees, a flag. The space bar is another cap: low, its hills laid flat like a painting, and the
// weather changing from summer on the left through a golden evening to ice on the right.

const cityJoint = (a, z) => z < 0.36 && z > 0.09 && streetJoint(a + 9, z, 0.26, 0.12, 0.018);
/** Everything that stands in the landscape: what, x, y, z of its middle, size. x counts from the middle of the cap. */
const CITY_THINGS = {
  1.5: [
    ['coin', -1.14, -0.42, 1.0], ['bush', -0.95, 0.5, 1.06, 0.26], ['bush', -0.5, 0.62, 1.08, 0.2], ['robot', -0.55, 0.22, 1.12], ['tree', -0.72, -0.36, 1.0, 0.19], ['toad', -0.32, -0.62, 0.78],
    ['star', 0.06, -0.52, 0.94], ['wall', 0.2, 0.32, 0.36], ['bush', 0.4, 0.66, 1.08, 0.2], ['blocks', 0.84, 0.6, 1.08], ['hedge', 0.48, -0.42, 0.2], ['robot', 0.86, -0.62, 0.84], ['toad', 1.06, 0.12, 1.06], ['bush', 1.14, -0.3, 0.84, 0.17],
    ['ring', 0.24, 0.02, 1.0], ['ring', 0.72, -0.05, 0.98],
  ],
  2: [
    ['toad', -1.62, 0.12, 1.06, 1.3], ['bush', -1.5, 0.6, 1.06, 0.24], ['castle', -1.02, 0.28, 0], ['bush', -1.26, -0.3, 1.0, 0.25], ['ghost', -0.72, -0.12, 1.0], ['bush', -0.86, -0.58, 0.82, 0.24], ['ring', -1.02, -0.72, 0.94], ['bush', -0.42, -0.5, 0.76, 0.2],
    ['bush', -0.3, 0.55, 1.08, 0.27], ['mush', -0.44, 0.16, 1.1], ['robot', 0.24, 0.62, 1.12], ['bush', 0.62, 0.6, 1.08, 0.22], ['wall', 0.62, 0.26, 0.86], ['star', 0.62, -0.22, 1.12], ['tuft', 0.62, -0.18, 0.98], ['blocks', 1.1, 0.62, 1.08],
    ['pot', 1.42, -0.62, 0.86], ['bush', 1.55, 0.5, 1.04, 0.22], ['pot', 1.64, -0.16, 0.92],
  ],
  2.25: [
    ['coin', -1.94, -0.36, 1.0], ['bush', -1.9, 0.12, 1.06, 0.22], ['toad', -1.58, 0.56, 1.08, 1.2], ['robot', -1.42, -0.36, 1.08], ['bush', -1.66, -0.66, 0.92, 0.2], ['bush', -1.24, 0.62, 1.06, 0.18], ['bush', -1.42, 0.08, 1.05, 0.18],
    ['bush', -0.2, 0.62, 1.08, 0.22], ['mush', -0.46, 0.66, 1.12], ['hedge', -0.26, 0.02, 0.24], ['ring', -0.42, -0.18, 1.06], ['ring', -0.26, 0.2, 1.12], ['chomp', 0.08, -0.46, 0.82],
    ['blocks', 0.4, 0.68, 1.08], ['mush', 0.24, 0.42, 1.1], ['flag', 0.52, -0.2, 0.9], ['star', 0.98, 0.52, 1.14], ['bush', 0.8, 0.62, 1.04, 0.16], ['tree', 0.82, -0.5, 0.88, 0.2], ['hedge', 1.16, -0.12, 0.24], ['ring', 1.12, 0.1, 1.12],
    ['pot', 1.36, 0.54, 1.06], ['robot', 1.36, -0.52, 0.9], ['toad', 1.74, 0.42, 1.08, 1.1], ['ring', 1.68, -0.4, 0.96], ['bush', 1.8, -0.68, 0.72, 0.18], ['bush', 1.92, 0.1, 1.0, 0.16], ['ring', 1.94, -0.22, 0.98],
  ],
};
const cityLump = (p, q, r, a) => egg(p, q, r, a, a * 0.95, 0.17) + 0.02 * (floor(p * 9 + 40) + floor(q * 9 + 40) + floor(r * 9 + 40) & 1);
const CITY_DRAW = {
  bush: (p, q, z, a) => add(cityLump(p, q, z, a), 7),
  tuft(p, q, z) { add(cityLump(p, q, z, 0.24), 4); add(box(p, q, z + 0.14, 0.12, 0.1, 0.1, 0.03), 7); },
  tree(p, q, z, a) { add(box(p, q, z + 0.3, 0.04, 0.04, 0.24), 1); add(cityLump(p, q, z, a) - 0.03, 7); },
  coin(p, q, z) { const c = hypot(p, q * 0.8 + z * 0.6), t = abs(z * 0.8 - q * 0.6); add(max(c - 0.19, t - 0.05), 1); add(max(rect(p, q * 0.8 + z * 0.6, 0.035, 0.1), t - 0.065), 12); },
  ring(p, q, z) { const c = hypot(p, q * 0.8 + z * 0.6); add(max(abs(c - 0.06) - 0.04, abs(z * 0.8 - q * 0.6) - 0.04), 1); },
  star(p, q, z) { add(max(streetStar(p, q * 0.85 + z * 0.53, 0.21) - 0.02, abs(z * 0.85 - q * 0.53) - 0.05), 12); if (hypot(abs(p) - 0.04, q * 0.85 + z * 0.53 - 0.01) < 0.024) paint(-1, 0); },
  // A head on two feet, two eyes under a brow.
  robot(p, q, z) { add(box(p, q, z, 0.13, 0.11, 0.12, 0.02), 1); add(box(p, q, z + 0.17, 0.09, 0.08, 0.06), 5); if (z > -0.03 && q < -0.03 && abs(abs(p) - 0.055) < 0.03) paint(-1, 0); },
  toad(p, q, z, a = 1) { const s = 0.15 * a; add(egg(p, q, z, s, s * 0.92, 0.12 * a), 11); if (hypot(streetEvery(p, 3, s * 0.85), streetEvery(q, 3, s * 0.85)) < 0.036 * a && dist() < 0.05) paint(-1, 9); add(ring(p, q, z + 0.09, 0.1 * a, 0.045), 7); },
  mush(p, q, z) { add(box(p, q, z, 0.12, 0.08, 0.07, 0.03), 11); if (abs(q) < 0.04 && abs(p) < 0.07) paint(-1, 9); },
  blocks(p, q, z) { add(box(streetEvery(p, 3, 0.2), q, z, 0.085, 0.085, 0.08, 0.02), 1); if (abs(streetEvery(p, 3, 0.2)) < 0.025) swell(-0.02); },
  // Brick with turf on it.
  hedge(p, q, z, a) { const s = p * 0.8 - q * 0.6, t = q * 0.8 + p * 0.6; add(box(s, t, z + 0.2, 0.1, a, 0.2), 5); add(box(s, t, z, 0.13, a + 0.03, 0.06, 0.02) - 0.02 * (floor(t * 9 + 30) & 1), 4); },
  wall(p, q, z, a) { const d = box(p, q, z - 0.72, a, 0.07, 0.3); add(d, 5); if (d < 0.02 && streetJoint(p + 9, z, 0.2, 0.12)) swell(-0.02); },
  chomp(p, q, z) { add(ball(p, q, z, 0.17), 0); if (z < 0.05 && z > -0.1 && q < 0) paint(-1, abs(((p * 11 + 40) % 1) - 0.5) < 0.28 ? 9 : 10); if (hypot(abs(p) - 0.07, z - 0.12) < 0.03) paint(-1, 9); },
  flag(p, q, z) { add(box(p, q, z, 0.028, 0.028, 0.28), 1); add(max(hypot(p, q) - 0.09, abs(z + 0.26) - 0.03), 1); add(max(poly(p, q * 0.7 + z * 0.7, [0, 0.3, 0.34, 0.17, 0, 0.04]), abs(z * 0.7 - q * 0.7 - 0.12) - 0.04), 10); },
  pot(p, q, z) { const r = hypot(p, q); add(max(r - 0.12, z), 8); add(max(abs(r - 0.1) - 0.05, abs(z - 0.02) - 0.05), 8); if (r < 0.06) paint(-1, 7); },
  ghost(p, q, z) { add(box(p, q, z, 0.11, 0.09, 0.14, 0.04), 9); if (q < 0) { if (hypot(abs(p) - 0.045, z - 0.04) < 0.025) paint(-1, 0); if (abs(p) < 0.04 && z < -0.03) paint(-1, 10); } },
  castle(p, q, z) { const d = box(p, q, z - 0.8, 0.26, 0.22, 0.32); add(d, 0); add(box(streetEvery(p, 3, 0.2), abs(q) - 0.18, z - 1.14, 0.06, 0.05, 0.05), 0); if (d < 0.03 && streetJoint(p + 9, z, 0.2, 0.12)) swell(-0.02); },
};
/** How far each thing reaches from its middle, for skipping it. */
const CITY_REACH = { hedge: 0.38, wall: 0.9, castle: 0.4, flag: 0.36, blocks: 0.32, tuft: 0.28 };

const cityLand = (h, u) => {
  const things = (CITY_THINGS[u] ?? CITY_THINGS[2.25]).map(([kind, a, b, c, s]) => ({ draw: CITY_DRAW[kind], a, b, c, s, far: CITY_REACH[kind] ?? 0.3 })), pool = u === 2;
  // Where the water runs, and how far the cliff at the left comes down over the bricks.
  const water = (x, y) => (pool ? rect(x - 0.72, y + 0.42, 0.98, 0.46, 0.1) : u === 1.5 ? 1 : abs(x + 0.8 + 0.12 * sin(y * 5) + 0.05 * (floor(y * 8) & 1)) - 0.14 - 0.3 * max(0, -0.25 - y));
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.73, 0.08, 0, 1.24);
    if (e > 0.25) return e - 0.06;
    if (e < -0.4 && z < 0.4) return e;
    const end = abs(x) - h + 1 > abs(y), a = end ? y : x, cliff = x + h - 0.55 - 0.05 * floor(z * 8);
    add(max(e, z - 0.36), 0);
    if (z < 0.4) {
      if (cityJoint(a, z)) swell(-0.03);
      const c = end ? hypot(streetEvery(y, 2, 0.8), z - 0.17) : hypot(streetEvery(x - 0.2, u > 2 ? 4 : 3, 0.84), z - 0.17);
      add(max(abs(c - 0.055) - 0.04, e - 0.03), 1);
      if (y < 0) add(max(hypot(x + 0.42 * h, z * 0) - 0.11, abs(y + 0.9) - 0.1, z - 0.34), 8);
    }
    add(max(e, abs(z - 0.38) - 0.05), 2);
    add(max(e - 0.02, cliff, z - 0.6), 6);
    if (z < 0.34) return dist();
    // The land lies in steps: a shelf in front, the rest nearly up to the lid. Turf hangs over the edges in blocks.
    const w = water(x, y), t = 0.05 * (floor(x * 7 + 40) & 1) + 0.04 * (floor(x * 3 + 40) & 1);
    const back = max(0.02 + t - y, w === 1 ? -9 : -w), front = max(-0.42 + t - y, -w), low = max(e + 0.02, -w), high = min(back, max(cliff - 0.55, -0.62 - y));
    add(max(e, z - 0.52), 3);
    add(max(low, z - 0.62), 6);
    add(max(e + 0.03, front, z - 0.8), 6);
    add(max(e + 0.04, high, -w, z - 0.98), 6);
    const n = noise(x * 2.6 + 9, y * 2.6 + 9, 1, 5);
    if (w > 0.03 && z > 0.55 && n > 0.5 && dist() < 0.05) { paint(-1, 4); swell(0.025); } else if (w < 0.02 && w > -0.05 && z < 0.56) paint(-1, 2);
    // What stands on it, no higher than the lid.
    const lid = max(e - 0.02, z - 1.27);
    for (const o of things) {
      const p = x - o.a, q = y - o.b, far = max(abs(p), abs(q)) - o.far;
      if (far > 0.12) add(far, 7); else o.draw(p, q, o.draw === CITY_DRAW.wall || o.draw === CITY_DRAW.castle ? z : z - o.c, o.draw === CITY_DRAW.wall ? o.c : o.s);
    }
    carve(-lid, 0.01);
    return dist();
  };
};

// The space bar, laid out flat.
const CITY_SIZE = { hill: 1.1, robot: 0.6, dome: 0.8, plants: 0.75, barrels: 0.6, slope: 1.2, tent: 1.0, ice: 1.1, pole: 0.6, cave: 0.9 };
const cityRing = (x, v) => { const r = hypot(x, v); streetTile(max(r - 0.085, 0.03 - r), 0.07, 1); };
const cityCloud = (x, v, a) => streetTile(min(disc(streetPix(x, 0.08), streetPix(v, 0.05), a, a * 0.3), disc(streetPix(x - a * 0.4, 0.08), streetPix(v + a * 0.24, 0.05), a * 0.6, a * 0.25)), 0.03, 9);
const cityPeak = (x, v, a, top, m, tip) => { const d = max(abs(x) * top / a + v - top, -0.6 - v) * 0.7; streetTile(d, 0.05, m); if (d < 0 && v + 0.05 * abs(((x * 7 + 40) % 1) - 0.5) * 4 > top - 0.3) paint(-1, tip); if (d < 0 && abs((((v + abs(x) * 0.5) * 7 + 40) % 1) - 0.5) < 0.12) swell(-0.02); };
const CITY_FLAT = {
  // Round green hills.
  hill(x, v) {
    for (const [a, r, t] of [[0.16, 0.42, 0.42], [-0.22, 0.34, 0.12]]) { const d = max(hypot(x - a, (v + 0.55) * r / (t + 0.55)) - r, -0.6 - v); streetTile(d, 0.06, a > 0 ? 7 : 4); if (d < 0 && abs(((-d * 11) % 1) - 0.5) < 0.15) swell(-0.02); }
    cityCloud(x + 0.1, v - 0.62, 0.3);
    cityRing(x - 0.44, v + 0.2);
  },
  robot(x, v) {
    streetTile(rect(x, v + 0.18, 0.15, 0.15, 0.02), 0.12, 1);
    paint(min(rect(abs(x) - 0.065, v + 0.15, 0.03, 0.035), rect(x, v + 0.3, 0.1, 0.02)), 9);
    streetTile(rect(streetEvery(x, 3, 0.16), v - 0.36, 0.07, 0.065), 0.08, 1);
    if (abs(streetEvery(x, 3, 0.16)) < 0.022 && abs(v - 0.36) < 0.05) swell(-0.02);
  },
  dome(x, v) {
    const d = max(hypot(x, v + 0.5) - 0.42, -0.6 - v);
    streetTile(d, 0.07, 5);
    if (d < 0 && abs(((-d * 10) % 1) - 0.5) < 0.15) swell(-0.025);
    streetTile(streetStar(x + 0.2, v - 0.3, 0.16) - 0.015, 0.09, 12);
    cityCloud(x - 0.14, v - 0.62, 0.24);
    for (const c of [-0.24, 0, 0.24]) cityRing(x - c, v + 0.2 + c * c);
  },
  // Snapping flowers in green pots.
  plants(x, v) {
    const s = abs(x) - 0.18, k = x > 0 ? 0.14 : -0.06;
    streetTile(min(rect(s, v + 0.42 - k, 0.09, 0.2), rect(s, v + 0.24 - k, 0.12, 0.05)), 0.09, 8);
    streetTile(hypot(s, v + 0.06 - k) - 0.13, 0.12, 11);
    if (hypot(streetEvery(s, 2, 0.13), streetEvery(v + 0.06 - k, 2, 0.13)) < 0.036) paint(-1, 9);
    streetTile(rect(x - 0.02, v - 0.46, 0.13, 0.055, 0.02), 0.08, 11);
    paint(rect(x - 0.02, v - 0.46, 0.07, 0.025), 9);
  },
  barrels(x, v) {
    streetTile(min(rect(x, v + 0.3, 0.19, 0.1, 0.03), rect(x - 0.04, v - 0.02, 0.18, 0.09, 0.03)), 0.12, 0);
    if (abs(streetEvery(x, 3, 0.13)) < 0.018 && v < 0.08 && v > -0.4) swell(-0.02);
    cityCloud(x, v - 0.5, 0.2);
    cityRing(x - 0.22, v - 0.24);
  },
  // Brown slopes with turf in steps, a red flag on one.
  slope(x, v) {
    cityPeak(x + 0.16, v, 0.5, 0.4, 5, 5);
    cityPeak(x - 0.34, v, 0.34, 0.12, 6, 6);
    streetTile(max(abs(v + 0.22 - 0.1 * floor(x * 4)) - 0.045, abs(x) - 0.5), 0.09, 4);
    streetTile(max(poly(x, v, [0.12, 0.42, 0.36, 0.32, 0.12, 0.2])), 0.08, 10);
    streetTile(rect(x - 0.11, v - 0.22, 0.02, 0.22), 0.09, 1);
    cityCloud(x + 0.1, v - 0.64, 0.28);
    for (const c of [-0.36, 0, 0.36]) cityRing(x - c, v + 0.1 - 0.4 * c);
  },
  tent(x, v) {
    cityPeak(x, v, 0.46, 0.34, 6, 5);
    streetTile(rect(streetEvery(x, 2, 0.17), v - 0.5, 0.07, 0.06), 0.08, 1);
    cityCloud(x + 0.3, v - 0.6, 0.16);
    cityRing(x + 0.24, v + 0.16);
    cityRing(x - 0.24, v + 0.16);
    cityRing(x, v - 0.02);
  },
  ice(x, v) {
    cityPeak(x + 0.2, v, 0.4, 0.5, 3, 9);
    cityPeak(x - 0.28, v, 0.3, 0.2, 3, 9);
    cityRing(x + 0.06, v + 0.16);
    cityRing(x - 0.42, v - 0.42);
    streetTile(rect(x - 0.2, v + 0.3, 0.14, 0.12, 0.03), 0.1, 11);
    paint(rect(x - 0.2, v + 0.28, 0.09, 0.045), 9);
  },
  pole(x, v) {
    streetTile(rect(x, v + 0.05, 0.024, 0.45), 0.09, 1);
    streetTile(poly(x, v, [0.02, 0.44, 0.27, 0.32, 0.02, 0.2]), 0.07, 10);
    cityCloud(x, v - 0.64, 0.2);
    cityRing(x + 0.2, v + 0.18);
  },
  cave(x, v) {
    const d = max(hypot(x, (v + 0.6) * 0.62) - 0.42, -0.62 - v), i = max(hypot(x, (v + 0.6) * 0.62) - 0.22, -0.62 - v);
    streetTile(max(d, -i), 0.08, 9);
    if (i < 0) paint(-1, 3);
    streetTile(rect(x + 0.02, v + 0.36, 0.13, 0.12, 0.03), 0.09, 9);
    paint(rect(abs(x + 0.02) - 0.05, v + 0.33, 0.025, 0.035), 10);
    cityCloud(x, v - 0.55, 0.22);
    cityRing(x - 0.36, v - 0.2);
  },
};
const cityBar = (h) => {
  const row = streetRow(h - 0.3, 'hill robot dome plants hill barrels slope tent pole slope robot plants ice cave dome ice cave', CITY_SIZE, CITY_FLAT);
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.76, 0.07, 0, 1.0);
    add(e, 0);
    if (e > 0.25) return e - 0.09;
    if (e < -0.15) return e;
    const v = streetDown(x, y, z, h, 0.95), k = x / h, cold = k > 0.38 + 0.04 * floor(v * 4), side = abs(x) - h + 1 > abs(y);
    if (z < 0.5) {
      const a = side ? y : x;
      if (z > 0.09 && streetJoint(a + 9, z, 0.26, 0.125, 0.025)) swell(-0.025);
      streetTile(hypot(streetEvery(a, side ? 2 : 9, side ? 0.8 : 1.36), z - 0.26) - 0.09, 0.05, 1);
      return dist();
    }
    // Earth over the bricks, turf along the edge; ice at the cold end.
    const edge = -0.56 + 0.07 * (floor(x * 1.7) & 1) + 0.03 * (floor(x * 8) & 1);
    if (v < edge && !(side && y > -0.5)) {
      paint(-1, cold ? 3 : 6);
      if (streetJoint(x + 9, v + 9, 0.3, 0.1, 0.022)) swell(-0.02);
      if (!side && v > edge - 0.16) { paint(-1, cold ? 9 : 4); swell(0.05); }
    } else if (z > 0.8) {
      // The sky: blue, then gold, then the dark of winter, each running into the next in rags.
      const n = k + 0.05 * sin(v * 9) + 0.03 * (floor(v * 10) & 1);
      paint(-1, n < -0.16 ? 3 : n < 0.4 ? 12 : 0);
      streetDraw(row, x, v);
    } else paint(-1, x < 0 ? 7 : 3);
    carve(z, 0.01);
    return dist();
  };
};
wide('k5177c8d4', (h, u) => (u > 3 ? cityBar(h) : cityLand(h, u)), { step: 0.6 });

// --- Jelly Key: The Terix ---
// Falling blocks set loose in clear resin. The wide ones have room to fall: a dozen or so on the top, more of them round the sides,
// and on the space bar they crowd at the left and thin out until the right end is empty.

const TERIX_SHAPES = ['####', '##/##', '###/#..', '###/..#', '###/.#.', '##./.##', '.##/##.', '###', '##', '#', '#/#/#/#', '#./#./##', '.#/.#/##', '#./##/.#', '#/#', '#/#/#', '#/##', '#./##'].map((s) => s.split('/'));
/** Drops blocks on a sheet of `wide` by `high` cells, none on top of another. `gap` keeps them apart. */
const terixSheet = (wide, high, tries, gap, seed, thin) => {
  const at = new Uint8Array(wide * high);
  let s = seed, n = 0;
  const roll = (k) => { s = (s * 16807) % 2147483647; return floor((s / 2147483647) * k); };
  for (let t = 0; t < tries; t++) {
    const shape = TERIX_SHAPES[roll(TERIX_SHAPES.length)], m = 1 + ((n * 3 + seed) % 8), a = roll(wide), b = roll(high), keep = roll(1000) / 1000;
    if (thin && keep < thin(a / wide)) continue;
    let ok = true;
    shape.forEach((r, j) => [...r].forEach((c, i) => {
      if (c !== '#') return;
      if (a + i >= wide || b + j >= high) { ok = false; return; }
      for (let q = -gap; q <= gap; q++) for (let p = -gap; p <= gap; p++) { const X = a + i + p, Y = b + j + q; if (X >= 0 && X < wide && Y >= 0 && Y < high && at[Y * wide + X] && (!p || !q)) ok = false; }
    }));
    if (ok) n++;
    if (ok) shape.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') at[(b + j) * wide + a + i] = m; }));
  }
  return { wide, high, at };
};
const terixCell = (s, p, q) => { const i = floor(p), j = floor(q); return i < 0 || j < 0 || i >= s.wide || j >= s.high ? 0 : s.at[j * s.wide + i]; };

wide('k39d480cb', (h, u) => {
  const k = 0.17, n = 2 * floor((h - 0.3) / k), m = 2 * floor((h - 0.08) / k), long6 = u > 3, thin = long6 ? (a) => 1.15 * a - 0.05 : null;
  const top = terixSheet(n, 8, long6 ? 150 : 30, 1, 5, long6 ? (a) => 0.2 + 0.95 * a : null), front = terixSheet(m, 6, long6 ? 420 : 110, 1, 11, thin), back = terixSheet(m, 6, long6 ? 260 : 70, 1, 23, thin), left = terixSheet(10, 6, 16, 1, 3), right = terixSheet(10, 6, long6 ? 1 : 16, 1, 8);
  return (x, y, z) => {
    begin();
    const q = clamp(z / 1.02), t = q - 0.03 * q * (1 - q), r = 0.08 + 0.02 * q, w = y - 0.05 * t, a = abs(along(x, h)) - 1 + 0.3 * t + r, b = abs(w) - 1 + 0.26 * t + r;
    const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93, lie = along(x, h) / 0.7, roof = z - 1.02 - 0.08 * w + (long6 ? 0.05 * w * w : 0.02 * (1 - min(1, lie * lie)));
    add(smax(smax(side, roof * 0.97, 0.045), -z, 0.04), 0);
    if (dist() < 0.05) {
      const e = abs(x) - h + 1 > abs(y), face = z > 0.97 + 0.08 * y ? top : e ? (x < 0 ? left : right) : y < 0 ? front : back;
      const c = face === top ? x / k + n / 2 : (e ? y : x) / k + face.wide / 2, d = face === top ? 4 - (y - 0.05) / 0.178 : (1.0 - z) / 0.17, i = terixCell(face, c, d);
      if (i > 0) { const f = c - floor(c), g = d - floor(d); swell(0.018 * smooth(0, 0.12, min(f, 1 - f, g, 1 - g))); paint(-1, i); }
    }
    return dist();
  };
}, { step: 0.6 });
