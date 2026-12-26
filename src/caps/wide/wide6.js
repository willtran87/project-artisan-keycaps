// What sculpts look like on wide keys, modelled by eye from archive photos. See wide.js for how these work.

import {
  add, begin, box, carve, clamp, disc, dist, egg, lerp, limb, line, paint, poly, rect, smax,
  smooth, swell, tube, unrollY,
} from '../../render/sdf.js';
import { raise, sink } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { along, long, nth, wide, which } from './wide.js';

const { abs, atan2, cos, floor, hypot, max, min, round, sign, sin, sqrt } = Math;

/** Fold x into the nearest of n evenly spaced places, w apart. */
const cityEvery = (x, n, w) => { const o = (n - 1) / 2; return x - w * (clamp(round(x / w + o), 0, n - 1) - o); };
/** Things in a long scene, sorted by x so that only the near ones are looked at. Each starts [x, y, how far it reaches, …]. */
const cityNear = (list, h) => {
  const cells = Array.from({ length: floor(4 * h) + 4 }, (_, i) => list.filter(([x, , r]) => abs(x + h + 0.25 - i * 0.5) < 0.6 + r));
  return (x) => cells[clamp(floor((x + h + 0.5) * 2), 0, cells.length - 1)];
};

// --- Jelly Key: Lost cities 2: City of Catastrophe ---
// The flood runs right round an island of broken blocks on a long iron plinth. On the space bar the city fills the left half,
// then comes open sea with one leaning ruin in it, and a last small island at the right.

wide('k930395d', (h, u) => {
  const blocks = [], sea = u > 3, dice = (i, j) => noise(i, j, 0, 7);
  const build = (x, y, w, d, top, lx = 0, ly = 0, t = 0) => blocks.push([x, y, max(w, d) + 0.1, w, d, top, lx, ly, cos(t), sin(t), blocks.length]);
  // Three crooked rows, with room for the green avenue that opens towards the right.
  const town = (x0, x1, s) => [0.5, 0.05, -0.42].forEach((y, r) => {
    let x = x0 + 0.1 * dice(s, r);
    for (let k = 0; x < x1 - 0.2; k++) {
      const a = dice(k * 3 + s, r), b = dice(k * 3 + s + 1, r), c = dice(k * 3 + s + 2, r), w = 0.15 + 0.08 * a, avenue = r === 1 ? 0.45 : r === 0 ? 0.12 : 0.08;
      if (c > avenue) build(x + w, y + 0.12 * (b - 0.5), w, 0.14 + 0.05 * c, 1.02 + 0.36 * b, 0.1 * (a - 0.5), 0, 0.5 * (c - 0.5));
      x += 2 * w + 0.06 + 0.13 * c;
    }
  });
  if (sea) {
    town(0.4 - h, 0.2, 40); town(4.35, h - 0.45, 90);
    build(0.62, -0.36, 0.2, 0.13, 0.78, 0, 0, 0.2); build(0.86, 0.08, 0.17, 0.14, 0.7, 0, 0, -0.3); build(0.6, 0.46, 0.2, 0.12, 0.76, 0, 0, 0.1);
    build(2.36, 0.12, 0.15, 0.17, 1.22, 0.12, 0.05, 0.3); build(2.66, -0.1, 0.2, 0.09, 0.74, 0, 0, -0.35); build(3.1, 0.2, 0.15, 0.08, 0.66, 0, 0, 0.2);
  } else town(0.5 - h, h - 0.45, round(u * 4));
  const near = cityNear(blocks, h);
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.74, 0.12, 0.03, 1.3);
    if (e > 0.12) return e - 0.05;
    const side = abs(x) - h > abs(y) - 1, s = side ? y : x;
    // Iron plinth: plates, seams and rivets.
    add(max(e, z - 0.3), 0);
    if (z < 0.3 && e < 0.03) {
      if (min(abs(z - 0.03), abs(s + 0.12 - 0.52 * round((s + 0.12) / 0.52))) < 0.018) swell(z > 0.06 ? -0.02 : 0);
      else if (z > 0.06 && hypot(s - 0.26 * round(s / 0.26), abs(z - 0.17) - 0.08) < 0.03) swell(-0.02);
      if (noise(s * 3, z * 5, side ? 3 : 1, 5) > 0.56) paint(-1, 7);
    }
    if (z < 0.2) return dist();
    // The flood, foam running over it in a net.
    if (z > 0.75) add(z - 0.58, 1);
    else {
      const wave = noise(x * 5, y * 5, 1, 4), chop = noise(x * 11 + 4 * wave, y * 11, 2, 7);
      add(max(e + 0.02, (z - 0.44 - 0.09 * wave - 0.05 * chop) * 0.8), abs(wave + 0.35 * chop - 0.68) < 0.095 ? 2 : 1);
    }
    // The land climbs out of it to a green top with grey rubble.
    const shore = z > 1.2 ? 9 : 0.24 * (noise(x * 2.6, y * 2.6, 3, 8) - 0.5) + (sea ? min(rect(x + h / 2 - 0.1, y, h / 2 - 0.06, 0.72, 0.3), rect(x - 5.2, y, 0.98, 0.62, 0.35)) : rect(x, y - 0.02, h - 0.38, 0.66, 0.3));
    if (shore === 9) add(z - 1.0, 3);
    else if (shore < 0.3) {
      const grain = noise(x * 8, y * 8, 5, 5);
      add(max(e + 0.05, (z - 0.36 - 0.52 * smooth(0.1, -0.26, shore) - 0.12 * grain) * 0.55), grain > 0.67 ? 4 : noise(x * 4, y * 4, 9, 5) > 0.56 ? 6 : 3);
    }
    if (z > 0.4) for (const [a, b, r, w, d, tall, lx, ly, c, n, i] of near(x)) {
      const k = z - 0.7, p0 = x - a - lx * k, q0 = y - b - ly * k;
      if (abs(p0) > r + 0.2 || abs(q0) > r + 0.2) { add(max(abs(p0), abs(q0)) - r, 4); continue; }
      const p = p0 * c + q0 * n, q = q0 * c - p0 * n, top = tall + 0.2 * p * (i & 1 ? 1 : -1) + 0.07 * (noise(p * 9, q * 9, i, 6) - 0.5), g = max(abs(p) - w, abs(q) - d);
      const f = max(g * 0.92, (z - top) * 0.92, e + 0.01);
      if (f >= dist()) continue;
      add(f, 4);
      if (f > 0.03) continue;
      if (z < top - 0.07) { const j = (z - top) / 0.13, front = abs(q) - d > abs(p) - w; if (j - floor(j) < 0.46 && abs(cityEvery(front ? p : q, 2, front ? w : d)) < 0.3 * (front ? w : d)) { paint(-1, 5); swell(-0.02); } }
      else if (g < -0.045 && i % 3) { swell(-0.035); if (i % 3 === 1 && g < -0.08) paint(-1, 5); }
      if (z > top - 0.07 && noise(x * 5, y * 5, 3, 5) > 0.6) paint(-1, 6);
    }
    return min(dist(), 0.35);
  };
}, { step: 0.6 });

// --- Jelly Key: Lost Cities 3: The Mad Future ---
// A street of overgrown houses under the clear top, no two at the same height: flat painted roofs, round trees, a car left in the
// rubble, lamp posts, and the buried layers running along below. The space bar has seven houses and a pool.

const MADSTREET = {
  // houses: x, y, half width, half depth, top, 1 with a painted sign; trees: x, y, z, radius; cars: x, y, turn, kind (0 car, 1 van); lamps: x, y
  1.75: { house: [[-0.98, 0.16, 0.38, 0.44, 1.3], [0.12, 0.26, 0.5, 0.36, 1.22]], tree: [[-0.44, 0.0, 0.94, 0.16], [0.86, 0.4, 0.9, 0.24]], car: [[0.16, -0.36, 0, 1], [1.1, -0.42, -0.35, 1], [-0.4, -0.68, 0.1, 0]], lamp: [[-0.46, -0.44]] },
  2: { house: [[-1.18, 0.22, 0.42, 0.4, 1.28, 1], [-0.2, 0.24, 0.42, 0.42, 1.28], [1.28, -0.06, 0.36, 0.5, 1.24]], tree: [[0.5, 0.42, 0.88, 0.22], [-0.7, -0.24, 0.86, 0.16]], car: [[-0.56, -0.62, 0.15, 0], [-1.34, -0.6, -0.1, 0]], lamp: [[0.62, -0.5]] },
  2.25: { house: [[-1.4, 0.2, 0.46, 0.44, 1.32], [-0.06, 0.26, 0.44, 0.4, 1.28], [1.34, 0.0, 0.48, 0.46, 1.3]], tree: [[0.62, -0.38, 1.0, 0.27], [0.66, 0.5, 0.86, 0.2]], car: [[-0.5, -0.62, 0.12, 0]], lamp: [[-0.86, -0.46], [1.18, -0.72]] },
  6.25: {
    house: [[-5.3, 0.14, 0.44, 0.46, 1.3, 1], [-1.2, 0.18, 0.44, 0.42, 1.3], [0.16, 0.2, 0.42, 0.42, 1.28, 1], [1.2, 0.16, 0.44, 0.44, 1.26], [2.62, 0.14, 0.46, 0.46, 1.32], [4.2, 0.26, 0.4, 0.38, 1.22], [5.42, 0.02, 0.44, 0.5, 1.3]],
    tree: [[-4.16, 0.14, 1.04, 0.32], [-2.2, 0.1, 1.06, 0.36], [-0.52, -0.3, 1.0, 0.27], [1.84, -0.34, 0.98, 0.26], [3.42, 0.3, 0.96, 0.28]], car: [[0.3, -0.62, 0.1, 0], [3.5, -0.52, -0.2, 1], [-4.5, -0.66, 0, 0]], lamp: [[0.72, -0.5], [2.3, -0.62], [-4.76, -0.5]], pool: [-3.18, 0.02],
  },
};

wide('k57f67588', (h, u) => {
  const { house, tree, car, lamp, pool } = MADSTREET[u] ?? MADSTREET[u > 3 ? 6.25 : 2.25];
  // Green along the back, round both ends and in heaps along the front.
  const leaves = tree.map(([x, y, z, r]) => [x, y, r, z, 1]);
  for (let x = 0.3 - h, i = 0; x < h - 0.2; x += 0.27, i++) {
    const a = noise(i, 1, 0, 3), b = noise(i, 2, 0, 3);
    leaves.push([x, 0.84, 0.17 + 0.09 * a, 0.62 + 0.22 * b, 1.15]);
    if (b > 0.42) leaves.push([x, -0.86, 0.11 + 0.09 * a, 0.46 + 0.05 * a, 1.15]);
  }
  for (const s of [-1, 1]) for (const y of [-0.62, -0.2, 0.24, 0.6]) leaves.push([s * (h - 0.2), y, 0.2, 0.58, 1.15], [s * (h - 0.36), y + 0.2, 0.16, 0.84, 1.15]);
  const homes = cityNear(house.map((a) => [a[0], a[1], max(a[2], a[3]) + 0.16, ...a.slice(2)]), h), green = cityNear(leaves, h);
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.74, 0.14, 0, 1.36);
    if (e > 0.12) return e - 0.05;
    const side = abs(x) - h > abs(y) - 1, s = side ? y : x;
    // Buried layers, rolling along, with lumps of something else in them.
    add(max(e, z - 0.44), 0);
    if (dist() < 0.05 && z < 0.46) {
      const b = z + 0.01 + 0.06 * sin(s * 3.1 + (side ? 2 : 0)) + 0.05 * noise(s * 5, side ? 1 : 3, 1, 5), t = s - 0.8 * round(s / 0.8);
      if (b > 0.1) paint(-1, 1);
      if (b > 0.17 && b < 0.23) { paint(-1, 2); swell(0.02); }
      if (b > 0.28 && b < 0.36) { paint(-1, 3); swell(0.02); }
      const lump = disc(t, z - 0.25, 0.22, 0.075);
      if (lump < 0.03) paint(-1, lump < 0 ? 2 : 3);
      // Culverts at the right corner.
      const o = side ? hypot(y + 0.6, z - 0.2) : hypot(x - h + 0.34, z - 0.2);
      if (o < 0.15 && x > 0) { if (o < 0.08) { paint(-1, 9); swell(-0.05); } else { paint(-1, 2); swell(0.03); } }
    }
    if (z < 0.36) return dist();
    // White rubble in front of the houses, grass between them.
    if (z > 0.8) add(z - 0.6, 4);
    else {
      const grit = noise(x * 8, y * 8, 1, 3), grass = noise(x * 3.4, y * 3.4, 2, 6);
      add(max(e + 0.04, (z - 0.52 - 0.07 * grit) * 0.8), grass + 0.3 * y > 0.6 ? 6 : grit > 0.74 ? 1 : 4);
    }
    if (pool) {
      const d = disc(x - pool[0], y - pool[1], 0.44, 0.36);
      if (d < 0.3) { add(max(abs(d) - 0.07, z - 0.76), 8); if (d < 0) add(max(d, z - 0.7), 5); add(box(x - pool[0] - 0.3, y - pool[1] + 0.3, z - 0.72, 0.13, 0.1, 0.18, 0.06), 7); }
    }
    for (const [a, b, r, w, d, top, sign] of homes(x)) {
      const p = x - a, q = y - b, ap = abs(p), aq = abs(q);
      if (max(ap, aq) > r + 0.25) { add(max(ap, aq) - r, 7); continue; }
      // A wide ground floor with a terrace, one floor over it, and the roof.
      const low = max(ap - w - 0.09, abs(q + 0.08) - d - 0.1, z - 0.9), up = max(ap - w + 0.04, aq - d + 0.04, z - top + 0.05), f = min(low, up);
      if (f < dist()) {
        add(f, 7);
        if (f < 0.04) {
          const front = low < up ? abs(q + 0.08) - d > ap - w : aq - d > ap - w, t = front ? p : q;
          if (low < up && z > 0.89 && up > 0.03) paint(-1, max(ap - w - 0.09, abs(q + 0.08) - d - 0.1) > -0.045 ? 8 : 7);
          else if (z > 0.86 && z < 0.94) paint(-1, 8);
          else if (abs(cityEvery(t, 3, 0.27)) < 0.08 && (z < 0.8 || (z > 1.0 && z < top - 0.14))) { paint(-1, 9); swell(-0.04); }
        }
      }
      const roof = max(ap - w, aq - d);
      add(max(roof, abs(z - top) - 0.05), 8);
      if (roof < -0.055 && z > top) {
        paint(-1, 10); swell(-0.02);
        if (!sign && roof > -0.3 && noise(x * 4.6, y * 4.6, 6, 5) - 0.6 * max(0, -roof - 0.1) > 0.62) { paint(-1, 6); swell(0.02 + 0.05 * noise(x * 19, y * 19, 3, 2)); }
        else if (sign && min(rect(p + 0.2, q - 0.02, 0.034, 0.2), rect(p + 0.1, q + 0.17, 0.13, 0.034), rect(p, q + 0.07, 0.034, 0.12), rect(p - 0.12, q - 0.03, 0.13, 0.034), rect(p - 0.2, q + 0.08, 0.034, 0.12)) < 0) paint(-1, 11);
      }
    }
    for (const [a, b, t, van] of car) {
      const p0 = x - a, q0 = y - b, d = hypot(p0, q0, z - 0.7);
      if (d > 0.7) continue;
      const c = cos(t), n = sin(t), p = p0 * c + q0 * n, q = q0 * c - p0 * n;
      if (van) {
        const f = box(p, q, z - 0.76, 0.33, 0.16, 0.19, 0.07);
        add(f, 12);
        if (f < 0.02) { if (z > 0.9) paint(-1, 8); else if (z > 0.76) paint(-1, abs(cityEvery(p, 4, 0.15)) > 0.05 ? 8 : 13); }
      } else {
        const cabin = box(p + 0.03, q, z - 0.72, 0.13, 0.11, 0.09, 0.05);
        add(box(p, q, z - 0.62, 0.25, 0.14, 0.09, 0.06), 7);
        add(cabin, 13);
        if (cabin < 0.02 && z > 0.78) paint(-1, 7);
      }
    }
    for (const [a, b] of lamp) if (abs(x - a) < 0.35 && abs(y - b) < 0.35) { add(limb(x, y, z, a, b, 0.5, a, b, 1.06, 0.032, 0.032), 13); add(limb(x, y, z, a, b, 1.06, a - 0.12, b - 0.02, 1.08, 0.035, 0.045), 8); }
    // Leaves over everything, the trees rounder and lumpier than the bushes.
    let leaf = 9;
    const heaps = green(x);
    for (let n = 0; n < heaps.length; n++) { const v = heaps[n], i = x - v[0], j = y - v[1], k = (z - v[3]) * v[4], d = i * i + j * j + k * k, far = leaf + v[2]; if (far > 0 && d < far * far) leaf = sqrt(d) - v[2]; }
    if (leaf < dist() + 0.12) add((leaf + 0.08 - (leaf < 0.12 ? 0.13 * noise(x * 9, y * 9, z * 9, 6) + (leaf < 0.06 ? 0.05 * noise(x * 19, y * 19, z * 19, 2) : 0.05) : 0.18)) * 0.85, 6);
    // Nothing breaks through the walls of the key.
    return max(min(dist(), 0.35), e - 0.015);
  };
}, { step: 0.6 });

// --- Jelly Key: The Rehabilitation of Lost Cities ---
// A whole quarter seen from the air: crowded roofs at the back and to the right, growth creeping over the front, and rivers that run
// from between the houses down the front of the key. The Shift for the right side has a broken highway too.

const REHABWIDE = {
  // Rivers as lines on the top and on down the front (below y = -0.72), each point [x, y, half its width]; the road is one more.
  2: { river: [[0.14, 0.72, 0.07, 0.2, 0.2, 0.09, 0.06, -0.16, 0.1, 0.4, -0.72, 0.17, 0.34, -1.2, 0.24, 0.44, -1.5, 0.16], [-1.5, -0.95, 0.1, -1.3, -1.6, 0.09], [1.7, -0.8, 0.08, 1.6, -1.7, 0.12]] },
  2.25: { river: [[-0.5, 0.1, 0.1, -0.86, -0.3, 0.13, -0.8, -0.74, 0.12, -1.16, -1.1, 0.09, -1.2, -1.7, 0.08], [-0.8, -0.74, 0.1, -0.56, -1.2, 0.08, -0.6, -1.6, 0.07], [1.5, -0.9, 0.08, 1.56, -1.8, 0.09]] },
  2.75: { river: [[-2.1, -1.5, 0.08, -1.96, -0.96, 0.09, -1.66, -0.96, 0.09, -1.6, -1.6, 0.07], [1.1, 0.68, 0.06, 1.3, 0.2, 0.08, 0.64, -0.1, 0.08, 0.76, -0.5, 0.08, 0.1, -1.0, 0.09, 0.9, -1.6, 0.09], [1.9, -1.3, 0.08, 2.4, -1.5, 0.09]], road: [0.96, 0.4, 0.12, 0.98, -0.1, 0.13, 1.3, -0.62, 0.13, 2.0, -1.0, 0.13] },
};
const rehabLine = (x, y, v) => { let d = 9; for (let i = 0; i < v.length - 3; i += 3) d = min(d, line(x, y, v[i], v[i + 1], v[i + 3], v[i + 4], lerp(v[i + 2], v[i + 5], 0.5))); return d; };

wide('kfa232e06', (h, u) => {
  const { river, road } = REHABWIDE[u] ?? REHABWIDE[2.25], TALL = 1.46;
  // One house on every plot of the grid: how high, how wide.
  const house = (x, y, z, i, j) => {
    const k = noise(i, j, 1, 7), s = noise(i, j, 2, 7), a = abs(x - (i + 0.5) * 0.25 - 0.05 * (s - 0.5)) - 0.085 - 0.03 * s, b = abs(y - (j + 0.5) * 0.25 - 0.05 * (k - 0.5)) - 0.085 - 0.03 * k;
    return k < 0.12 ? 9 : max(a, b, z - 1.3 - 0.15 * s);
  };
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.72, 0.16, 0, TALL);
    if (e > 0.12) return e - 0.05;
    const top = z > 1.12, Y = top ? y : -0.72 - max(0, 1.3 - z), front = abs(y) - 1 > abs(x) - h, green = noise(x * 4.4, y * 4.4, z * 4.4, 3), rough = noise(x * 11, y * 11, z * 11, 6);
    let wet = 9;
    if (top || (front && y < 0)) for (const v of river) wet = min(wet, rehabLine(x, Y, v));
    wet += 0.12 * (rough - 0.5);
    const way = road && (top || (front && y < 0)) ? rehabLine(x, Y, road) : 9;
    // The front and the ends: growth above, bright earth below, and streams in both.
    add(max(e, z - 1.24), 0);
    if (dist() < 0.05) {
      const line = 0.72 + 0.34 * (noise(x * 2.2, y * 2.2, 4, 5) - 0.4);
      if (front && y > 0) paint(-1, z > 0.6 ? 0 : 4);
      else if (z > 1.02 && z < 1.2) { const k = (front ? x : y) * 7, c = k - floor(k); paint(-1, green > 0.6 ? 4 : c > 0.35 && c < 0.75 ? 3 : 1); }
      else if (z > line) paint(-1, green > 0.7 ? 1 : 4);
      else paint(-1, green > 0.62 ? 4 : 5);
      swell(-0.03 * rough);
      if (!front && z < 0.7 && abs(noise(y * 3, z * 4, 2, 4) - 0.5) < 0.07) paint(-1, 6);
    }
    if (z > 1.0) {
      // Up on top: lanes and lawns, the houses, and a hard glint along the edge of the clear resin.
      const lawn = y + 0.3 + 0.7 * (noise(x * 1.8, y * 1.8, 7, 5) - 0.5);
      add(max(e + 0.015, z - 1.26 - 0.06 * rough), lawn < 0 || green > 0.52 ? 4 : 8);
      if (e < 0.04 && min(wet, way) > 0) {
        const p = x / 0.25, q = y / 0.25, i = floor(p), j = floor(q), i2 = p - i > 0.5 ? i + 1 : i - 1, j2 = q - j > 0.5 ? j + 1 : j - 1;
        for (const [a, b] of [[i, j], [i2, j], [i, j2], [i2, j2]]) {
          const cy = (b + 0.5) * 0.25, cx = (a + 0.5) * 0.25;
          if (cy + 0.3 + 0.7 * (noise(cx * 1.8, cy * 1.8, 7, 5) - 0.5) < 0.04) continue;
          const f = max(house(x, y, z, a, b), e + 0.01, 0.03 - wet, 0.03 - way);
          if (f >= dist()) continue;
          add(f, 1);
          if (f < 0.03) { const o = max(abs(x - cx), abs(y - cy)), k = noise(a, b, 3, 7); if (z > 1.29 && o > 0.055) paint(-1, 2); else if (k > 0.6 && o < 0.055) { paint(-1, 3); swell(-0.03); } if (green > 0.68) paint(-1, 4); }
        }
      }
      const rim = rect(x, y - 0.03, h - 0.34, 0.66, 0.1);
      add(max(abs(rim) - 0.018, z - TALL + 0.05, 1.2 - z), 0);
    }
    if (wet < 0.05) paint(max(wet, e - 0.05), wet > -0.02 ? 7 : 6);
    if (way < 0) { paint(max(way, e - 0.05), abs(abs(way + 0.06) - 0.045) < 0.02 ? 2 : 1); }
    return dist();
  };
}, { step: 0.5 });

// --- Jelly Key: Analog Archive ---
// One record player on a longer case: the rest of the lid is given over to mixing desks, sliders and knobs, laid out differently
// for every width, and the grille in front gets longer.

const ANALOGDESK = {
  // plate: middle of the record and its radius; post: foot of the arm; panel: x, y, half width, half depth, part; slot the same, flush;
  // knob: x, y, radius, part, and the part of its cap if it has one
  1.25: { plate: [-0.3, 0.02, 0.76], post: [0.98, 0.62], panel: [], slot: [], knob: [[-1.0, -0.74, 0.1, 8, 13], [0.52, -0.74, 0.1, 7], [0.92, -0.42, 0.13, 9]] },
  1.5: { plate: [-0.52, 0.04, 0.74], post: [0.7, 0.58], panel: [[1.08, 0.12, 0.3, 0.26, 11], [1.02, -0.6, 0.32, 0.18, 11]], slot: [[0.44, -0.48, 0.05, 0.16, 8], [0.72, -0.28, 0.04, 0.12, 8], [1.1, -0.6, 0.18, 0.11, 9]],
    knob: [[-1.26, -0.72, 0.11, 10], [0.92, 0.26, 0.065, 10], [1.24, 0.28, 0.065, 10], [1.22, 0.0, 0.065, 10], [0.94, -0.02, 0.065, 10], [0.72, -0.24, 0.07, 7], [0.82, -0.6, 0.06, 8]] },
  1.75: { plate: [-0.78, 0.04, 0.74], post: [0.42, 0.58], panel: [[1.3, 0.58, 0.36, 0.2, 11], [1.12, 0.02, 0.44, 0.28, 11], [0.86, -0.6, 0.72, 0.17, 11]], slot: [[1.4, 0.58, 0.18, 0.1, 13], [1.12, 0.02, 0.05, 0.16, 8], [1.12, 0.02, 0.18, 0.04, 8], [1.16, -0.6, 0.28, 0.045, 8]],
    knob: [[-1.52, -0.72, 0.11, 10], [1.06, 0.58, 0.07, 8], [0.82, 0.16, 0.075, 10], [1.42, 0.18, 0.075, 10], [1.4, -0.14, 0.075, 10], [0.84, -0.14, 0.075, 10], [0.3, -0.6, 0.08, 7], [0.58, -0.6, 0.08, 7], [1.1, -0.6, 0.13, 7], [0.42, -0.2, 0.09, 8, 13]] },
  2: { plate: [0.2, 0.08, 0.64], post: [1.3, 0.56], panel: [[-1.24, 0.08, 0.56, 0.64, 10], [0.98, -0.58, 0.19, 0.12, 10]], slot: [[-0.92, 0.12, 0.13, 0.5, 8], [-1.36, 0.3, 0.12, 0.025, 8]],
    knob: [[-1.58, 0.48, 0.1, 9], [-1.24, 0.48, 0.1, 9], [-1.26, 0.12, 0.09, 9], [-1.52, -0.28, 0.16, 7], [-0.92, 0.28, 0.12, 9], [-0.5, -0.62, 0.12, 8, 9], [1.26, -0.02, 0.09, 8], [1.5, 0.14, 0.08, 7], [1.72, 0.3, 0.09, 10], [1.54, -0.54, 0.17, 8, 13]] },
  2.25: { plate: [-0.96, 0.05, 0.7], post: [0.4, 0.42], panel: [[1.38, 0.02, 0.62, 0.68, 10], [0.28, -0.6, 0.26, 0.13, 10]], slot: [[1.0, 0.06, 0.14, 0.52, 8], [1.6, 0.34, 0.16, 0.025, 8], [1.5, 0.04, 0.16, 0.025, 8]],
    knob: [[-1.98, 0.64, 0.12, 10], [-1.98, 0.34, 0.09, 7], [-1.98, 0.08, 0.09, 9], [-1.96, -0.36, 0.17, 8, 13], [0.6, -0.16, 0.09, 8], [0.18, -0.6, 0.07, 13], [0.39, -0.6, 0.07, 13], [1.0, 0.26, 0.12, 9], [1.42, 0.38, 0.1, 9], [1.78, 0.38, 0.1, 9], [1.68, 0.02, 0.1, 9], [1.48, -0.4, 0.17, 7]] },
  2.75: { plate: [-0.78, 0.05, 0.7], post: [0.56, 0.48], panel: [[-2.1, 0.08, 0.54, 0.66, 11], [0.76, -0.5, 0.28, 0.24, 11], [1.52, 0.52, 0.34, 0.18, 11], [1.46, -0.22, 0.36, 0.46, 11], [2.22, 0.06, 0.29, 0.68, 11]],
    slot: [[-1.98, 0.28, 0.03, 0.14, 8], [1.6, 0.52, 0.16, 0.1, 9], [1.46, 0.02, 0.2, 0.12, 13], [1.24, -0.42, 0.03, 0.16, 8], [1.46, -0.42, 0.03, 0.16, 8], [1.68, -0.42, 0.03, 0.16, 8], [2.22, -0.26, 0.05, 0.28, 8], [0.76, -0.5, 0.04, 0.12, 8]],
    knob: [[-2.36, 0.52, 0.1, 7], [-2.42, 0.22, 0.09, 13], [-2.42, -0.06, 0.09, 8], [-1.76, 0.52, 0.09, 8], [-2.04, 0.42, 0.09, 8], [-1.86, 0.1, 0.09, 8], [-2.34, -0.4, 0.14, 10], [-1.84, -0.34, 0.15, 7], [0.14, -0.6, 0.15, 8, 13], [0.62, -0.34, 0.06, 10], [0.92, -0.34, 0.06, 10], [0.92, -0.64, 0.06, 10], [0.6, -0.66, 0.06, 10],
      [0.86, 0.02, 0.08, 8], [1.32, 0.52, 0.06, 8], [1.24, -0.46, 0.065, 13], [1.46, -0.36, 0.065, 13], [1.68, -0.5, 0.065, 13], [2.12, 0.5, 0.08, 7], [2.34, 0.5, 0.08, 7], [2.22, -0.14, 0.15, 7]] },
};

wide('k75355301', (h, u) => {
  const { plate: [cx, cy, R], post: [px, py], ...desk } = ANALOGDESK[u] ?? ANALOGDESK[2.25], m = h - 1;
  const panels = cityNear(desk.panel, h), slots = cityNear(desk.slot, h), knobs = cityNear(desk.knob, h);
  const hx = cx + 0.56 * R, hy = cy - 0.42 * R, at = (t, s) => [lerp(px, hx, t), lerp(py, hy, s)];
  const [ax1, ay1] = at(0.12, 0.42), [ax2, ay2] = at(0.5, 0.84), ARM = [px, py, 1.15, 0.07, ax1, ay1, 1.15, 0.06, ax2, ay2, 1.11, 0.06, hx, hy, 1.07, 0.06], turn = atan2(hy - ay2, hx - ax2), c = cos(turn), s = sin(turn);
  return (x, y, z) => {
    if (z > 1.6) return z - 1.4;
    begin();
    const X = abs(x) - m, w = 0.96 - 0.12 * z * z;
    add(smax(rect(x, y, m + w, w, 0.26), abs(z - 0.43) - 0.37, 0.18), 0);
    add(smax(hypot(X - 0.7, abs(y) - 0.7) - 0.23, abs(z - 0.08) - 0.08, 0.06), 12);
    if (z > 0.6) {
      const p = x - cx, q = y - cy, r = hypot(p, q);
      // Platter, record and spindle.
      add(smax(r - R, abs(z - 0.85) - 0.09, 0.04), 1);
      add(smax(r - R + 0.08, abs(z - 0.89) - 0.08, 0.02), 2);
      if (r > 0.27 && r < R - 0.1 && z > 0.93) { const g = (r - 0.27) / 0.088; if (abs(g - round(g)) < 0.24) paint(-1, 3); }
      add(smax(r - 0.2 + 0.5 * (z - 0.97), z - 1.08, 0.03), 4);
      add(smax(r - 0.085, z - 1.19, 0.04), 13);
      // The arm: its foot in a round plate, a weight behind, the head over the grooves.
      add(smax(hypot(x - px, y - py) - 0.24, z - 0.86, 0.03), 10);
      add(smax(hypot(x - px, y - py) - 0.14, z - 1.17, 0.05), 5);
      add(tube(x, y, z, ARM), 6);
      add(limb(x, y, z, px, py, 1.15, px + 0.12, py + 0.16, 1.17, 0.08, 0.1), 7);
      const a = (x - hx) * c + (y - hy) * s, b = (y - hy) * c - (x - hx) * s;
      add(box(a, b, z - 1.07, 0.15, 0.1, 0.06, 0.03), 7);
      add(hypot(abs(a) - 0.07, b, z - 1.15) - 0.05, 13);
      // Panels with whatever sits on them.
      for (const [a, b, i, j, part] of panels(x)) { const d = rect(x - a, y - b, i, j, 0.08); add(smax(d, abs(z - 0.76) - 0.09, 0.03), part); if (d < -0.02 && d > -0.055 && z > 0.8 && z < 0.9) swell(-0.02); }
      if (z < 0.92) for (const [a, b, i, j, part] of slots(x)) { const d = rect(x - a, y - b, i, j, 0.03); add(smax(d, abs(z - 0.76) - 0.1, 0.02), part); }
      for (const [a, b, i, part, tip] of knobs(x)) {
        const d = hypot(x - a, y - b);
        if (d > i + 0.3) continue;
        add(smax(d - i, z - 0.93 - 0.3 * i, 0.05), part);
        if (tip) add(smax(d - 0.66 * i, z - 0.97 - 0.3 * i, 0.03), tip);
      }
    }
    if (y < -0.4) {
      // Speakers in the front corners, a slatted grille all the way between them.
      const Z = z + 0.03, r = hypot(X - 0.65, Z - 0.46);
      add(smax(r - 0.21, abs(y + 0.9) - 0.09, 0.03), 10);
      add(smax(r - 0.14, abs(y + 0.94) - 0.08, 0.02), 9);
      add(smax(rect(x, Z - 0.46, m + 0.38, 0.17, 0.03), abs(y + 0.88) - 0.09 - 0.02 * sin(Z * 74), 0.02), 11);
    }
    return min(dist(), 0.35);
  };
}, { step: 0.6 });

// --- Jelly Key: Retro TV series: Disco hustle ---
// The same helmet of a television with a wider tube in it.

wide('ka779532b', (h) => (x, y, z) => {
  const ax = abs(x), X = ax - h + 1, f = -0.84 * (y + 1.02) + 0.543 * (z - 0.3), w = 0.543 * (y + 1.02) + 0.84 * (z - 0.3);
  begin();
  const side = X - 1.0 + 0.15 * max(0, z - 0.3), roof = z - 1.66 + 0.3 * (y - 0.1) ** 2 + 0.14 * (x / h) ** 2;
  add(smax(smax(smax(side, f, 0.3), y - 1.0 + 0.16 * z, 0.4), smax(roof * 0.85, -z, 0.02), 0.34), 0);
  if (dist() > 0.3) return dist() - 0.1;
  // Hood round the tube, a pale seam, and the works showing at the back.
  const back = y - 0.06 - 0.5 * clamp(z - 1.2, -0.7, 0.4), low = z - 0.42;
  if (low < 0) {
    paint(-1, 4);
    const k = X > 0.86 ? y * 2.6 : x * 2.6 + 9;
    if (abs(z - 0.24) < 0.08 && k - floor(k) < 0.6) paint(-1, 5);
  } else if (back < 0) paint(-1, 1);
  else if (X < 0.56 && z > 0.8) { paint(-1, 2); if (abs(ax - 0.27) < 0.13 && back > 0.16 && back < 0.62) paint(-1, 3); }
  else if (z < 0.62) paint(-1, 3);
  if (low > 0 && abs(back) < 0.045) { swell(0.02); paint(-1, 6); }
  if (abs(low) < 0.035) paint(-1, 6);
  if (low > 0 && back < 0 && X > 0.9 - 0.15 * (z - 0.3)) paint(-1, 0);
  if (X > 0.7) {
    const e = smax(rect(y - 0.2, z - 0.88, 0.37, 0.35, 0.24), abs(X - 0.95) - 0.2, 0.09);
    add(e, 7);
    if (e < 0.02 && rect(y - 0.2, z - 0.88, 0.24, 0.24, 0.16) < 0 && abs(sin(z * 26)) < 0.3) swell(-0.02);
  }
  if (y < 0.4) {
    const s = rect(x, w - 0.75, h - 0.17, 0.59, 0.34);
    if (s < 0.1) {
      add(smax(s - 0.035, f - 0.03, 0.05), 8);
      add(smax(egg(x, w - 0.75, f + 0.16, h + 0.2, 0.92, 0.27), s + 0.035, 0.03), 9);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Dwarf Factory: Weapon Box ---
// The field pack grown into a duffel bag: an assault rifle with a ribbed launcher under its barrel on Backspace, a sniper rifle with a
// scope as long as the whole bag on Shift. A broad strap loops round the left end, tins or rods and loose rounds lie in the opening.

// Everything lying loose, by width: pockets x and half width, straps x, rounds x y and turn, tins x y half sizes and turn, rods from and to, drums x y,
// back: from where to where the sheeting lies.
const DUFFEL = {
  2: { pockets: [[-0.62, 0.34], [0.62, 0.72]], straps: [-1.5, -0.62, 0.22, 1.04], rounds: [[0.98, -0.26, 1.5], [1.08, -0.26, 1.5], [1.18, -0.26, 1.5], [1.28, -0.26, 1.5], [1.42, -0.5, 0.5], [0.1, -0.46, 0.4]], tins: [[0.56, -0.24, 0.2, 0.17, 0.3], [1.14, -0.28, 0.27, 0.2, -0.1]], rods: [[-1.4, 0.5, -0.6, 0.62], [-1.36, 0.66, -0.7, 0.74]], drums: [], back: [-0.5, 1.1] },
  2.75: { pockets: [[-0.72, 0.3], [0.9, 1.08]], straps: [-2.2, -0.72, 0.2, 0.86, 1.6], rounds: [[0.76, -0.12, 0.9], [0.92, -0.34, 1.7], [1.1, -0.1, 0.3], [1.16, -0.42, 2.2], [1.3, -0.26, 1.2], [1.0, -0.5, 0.2]], tins: [[1.66, -0.42, 0.22, 0.18, 0.2]], rods: [[-0.42, -0.2, 0.56, -0.5], [-0.26, -0.08, 0.64, -0.32], [-2.3, 0.62, -1.4, 0.4], [-2.14, 0.72, -1.3, 0.52], [-1.9, 0.78, -1.1, 0.62]], drums: [[0.86, 0.8], [1.3, 0.78], [1.74, 0.76]], back: [-1.0, 0.5] },
};
/** The short rifle, lying on its side: u runs to the muzzle, w up, t out of the bag. */
const duffelRifle = (u, w, t) => {
  // Stock, buffer tube, receiver, grip, magazine.
  add(smax(max(poly(u, w, [-1.92, 0.16, -1.05, 0.14, -1.05, -0.06, -1.42, -0.1, -1.78, -0.36, -1.92, -0.36]) - 0.02, -poly(u, w, [-1.76, -0.02, -1.42, -0.02, -1.74, -0.24])), abs(t) - 0.1, 0.04), 5);
  add(limb(u, w, t, -1.2, 0.05, 0, -0.7, 0.05, 0, 0.08, 0.08), 4);
  add(box(u + 0.36, w - 0.04, t, 0.42, 0.16, 0.12, 0.03), 4);
  add(box(u + 0.24, w - 0.05, t - 0.06, 0.16, 0.06, 0.08, 0.02), 6);
  add(smax(poly(u, w, [-0.76, -0.06, -0.52, -0.06, -0.72, -0.56, -0.94, -0.5]) - 0.02, abs(t) - 0.09, 0.04), 4);
  add(hypot(rect(u + 0.44, w + 0.2, 0.12, 0.08, 0.06), t) - 0.03, 4);
  const m = smax(poly(u, w, [-0.3, -0.1, 0.0, -0.1, 0.1, -0.66, -0.2, -0.7]) - 0.02, abs(t) - 0.1, 0.03);
  add(m, 6);
  if (m < 0.03 && abs(sin((u + 0.15 * w) * 26)) < 0.35) swell(-0.02);
  // Handguard with a toothed rail, the launcher under it, barrel and sight.
  add(box(u - 0.62, w - 0.06, t, 0.58, 0.1, 0.12, 0.03), 4);
  add(box(u - 0.5, w - 0.19, t, 0.76, 0.035, 0.07, 0.01) + (sin(u * 42) > 0 ? 0.022 : 0), 5);
  add(limb(u, w, t, 0.3, -0.14, 0.02, 1.06, -0.14, 0.02, 0.125, 0.125) + 0.02 * sin(u * 46), 3);
  add(limb(u, w, t, 1.06, -0.14, 0.02, 1.56, -0.14, 0.02, 0.1, 0.11), 4);
  add(limb(u, w, t, 1.1, 0.07, 0, 1.72, 0.07, 0, 0.05, 0.06), 4);
  add(box(u - 1.24, w - 0.17, t, 0.05, 0.1, 0.04, 0.02), 4);
};
/** The long one: a stock with a hole for the thumb, a scope, a heavy barrel. */
const duffelSniper = (u, w, t) => {
  if (u > 1.3) add(u - 1, 5);
  else {
    const stock = max(poly(u, w, [-2.56, 0.16, -1.3, 0.1, 0.9, 0.12, 0.9, -0.1, -0.62, -0.16, -0.78, -0.24, -1.18, -0.26, -1.32, -0.52, -1.56, -0.52, -1.66, -0.4, -2.56, -0.42]) - 0.02, -egg(u + 1.5, w + 0.12, 0, 0.2, 0.12, 1));
    add(smax(stock, abs(t) - 0.12, 0.05), 5);
    if (stock < 0 && t > 0.08) { paint(max(rect(u - 0.42, w, 0.34, 0.035, 0.03)), 2); if (hypot(u + 0.16, w) < 0.045 || hypot(u + 2.2, w - 0.02) < 0.045) paint(-1, 3); }
  }
  add(box(u + 2.64, w + 0.13, t, 0.09, 0.33, 0.13, 0.04), 4);
  add(hypot(rect(u + 0.96, w + 0.26, 0.15, 0.09, 0.07), t) - 0.035, 4);
  add(box(u + 0.42, w + 0.2, t, 0.24, 0.07, 0.1, 0.02), 4);
  // Action, bolt, barrel and brake.
  add(limb(u, w, t, -1.3, 0.16, 0.02, 0.3, 0.16, 0.02, 0.1, 0.09), 4);
  add(limb(u, w, t, -1.05, 0.12, 0.1, -1.12, -0.04, 0.16, 0.035, 0.06), 4);
  add(limb(u, w, t, 0.3, 0.14, 0, 2.34, 0.12, 0, 0.075, 0.06), 4);
  add(box(u - 2.5, w - 0.12, t, 0.2, 0.1, 0.09, 0.03), 4);
  if (abs(u - 2.54) < 0.09 && abs(w - 0.12) < 0.05) paint(-1, 2);
  // Scope on its two rings.
  if (u > 1.3) return;
  add(limb(u, w, t, -1.3, 0.42, 0.04, 0.2, 0.4, 0.04, 0.085, 0.085), 3);
  add(limb(u, w, t, -1.42, 0.42, 0.04, -1.16, 0.42, 0.04, 0.115, 0.1), 4);
  add(limb(u, w, t, 0.14, 0.4, 0.04, 0.72, 0.39, 0.04, 0.12, 0.135), 4);
  for (const a of [-0.86, -0.1]) add(box(u - a, w - 0.34, t, 0.06, 0.16, 0.12, 0.03), 4);
  add(limb(u, w, t, -0.48, 0.42, 0.04, -0.48, 0.42, 0.2, 0.1, 0.09), 4);
  add(limb(u, w, t, -0.48, 0.42, 0.04, -0.48, 0.58, 0.04, 0.09, 0.09), 4);
};

wide('kad9f6816', (h, u) => {
  const { pockets, straps, drums, back, ...loose } = DUFFEL[u] ?? DUFFEL[u > 2.3 ? 2.75 : 2], long = u > 2.3, m = h - 1, tilt = long ? 0.09 : 0.1, c = cos(tilt), s = sin(tilt);
  const ARCH = [h - 1.1, 0.02, 1.08, 0.08, h - 0.7, -0.1, 1.12, 0.1, h - 0.46, -0.36, 1.12, 0.11, h - 0.38, -0.74, 1.02, 0.09];
  const rounds = cityNear(loose.rounds.map(([a, b, t]) => [a, b, 0.24, t]), h), tins = cityNear(loose.tins.map(([a, b, ...v]) => [a, b, 0.34, ...v]), h), rods = cityNear(loose.rods.map(([a, b, i, j]) => [(a + i) / 2, b, abs(a - i) / 2 + 0.1, a, i, j]), h);
  return (x, y, z) => {
    if (z > 1.75) return z - 1.6;
    begin();
    // The bag: soft sides that sag in creases.
    const X = along(x, h), top = 0.84 - 0.08 * smooth(0.4, 1.0, z), side = rect(X, y, top + 0.1, top + 0.1, 0.24);
    add(smax(side, z - 0.98, 0.12), 0);
    if (dist() > 0.7) return dist() - 0.4;
    if (dist() < 0.06 && z < 0.95) swell(0.022 * sin((abs(X) > abs(y) ? y : x) * 15 + 3 * noise(x * 3, y * 3, z * 2, 6)));
    // Unzipped: a dark well with a rolled edge and the teeth of the zip round it.
    const o = rect(x, y - 0.1, m + 0.68, 0.58, 0.2);
    if (z > 0.6) {
      carve(max(o, 0.72 - z), 0.03, 2);
      const lip = 1.0 + 0.04 * sin(x * 4 + 1) + 0.05 * sin(y * 5);
      add(hypot(o - 0.09, z - lip + 0.04) - 0.09, 0);
      if (abs(o) < 0.12) add(hypot(o, z - lip - 0.02) - 0.055 - 0.02 * sin((abs(X) > abs(y - 0.1) + 0.1 ? y : x) * 34), 1);
    }
    if (y < -0.6) {
      // Front: a ribbed pouch and a long pocket under its flap, with straps over them.
      for (const [a, w] of pockets) {
        if (abs(x - a) > w + 0.3) continue;
        add(box(x - a, y + 0.98, z - 0.3, w * 0.94, 0.13, 0.28, 0.08), 0);
        add(box(x - a, y + 1.02, z - 0.52, w * 0.96, 0.13, 0.07, 0.04), 0);
        if (w < 0.4 && dist() < 0.04 && z < 0.44) swell(0.02 * sin(z * 44));
      }
      for (const a of straps) { if (abs(x - a) > 0.4) continue; add(box(x - a, y + 1.08, z - 0.46, 0.075, 0.08, 0.2, 0.02), 10); add(box(x - a, y + 1.12, z - 0.34, 0.09, 0.06, 0.06, 0.02), 1); }
    }
    if (x > h - 0.5) {
      // Right end: a canteen in one pouch and a tin in the other.
      const e = x - m;
      for (const a of [-0.46, 0.44]) {
        add(box(e - 0.98, y - a, z - 0.28, 0.16, 0.36, 0.28, 0.1), 0);
        add(hypot(rect(e - 0.98, y - a, 0.12, 0.32, 0.08), z - 0.56) - 0.05, 0);
        add(box(e - 1.12, y - a, z - 0.36, 0.05, 0.06, 0.24, 0.02), 10);
      }
      add(egg(e - 0.96, y + 0.46, z - 0.66, 0.17, 0.3, 0.24), 9);
      add(limb(e, y, z, 0.92, -0.46, 0.84, 0.92, -0.46, 1.04, 0.1, 0.115), 9);
      add(box(e - 0.96, y - 0.44, z - 0.66, 0.14, 0.3, 0.16, 0.05), 9);
    }
    if (x < 0.5 - h) add(box(x + m + 0.98, y - 0.1, z - 0.34, 0.13, 0.56, 0.3, 0.1), 0);
    if (z > 0.6) {
      // Behind the rifle: grey sheeting, rods, drums in a row.
      if (y > 0.3) {
        const sheet = limb(x, y, z, back[0], 0.78, 1.0, back[1], 0.76, 0.98, 0.2, 0.17);
        add(sheet < 0.1 ? sheet + 0.04 * sin(x * 13 + 5 * y) * sin(y * 11 + 2 * x) : sheet, 11);
        for (const [a, b] of drums) add(limb(x, y, z, a, b, 0.9, a + 0.08, b, 1.1, 0.17, 0.16), 9);
      }
      for (const [, b, , a, i, j] of rods(x)) add(limb(x, y, z, a, b, 1.0, i, j, 0.98, 0.075, 0.075), 1);
      // The blanket folded in at the left, and the strap that loops round the corner.
      if (x < 1.4 - h) {
        const fold = box(x + h - 0.84, y + 0.52, z - 0.92, 0.56, 0.22, 0.16, 0.06);
        add(fold < 0.05 ? fold + 0.015 * sin(y * 48) : fold, 0);
      }
      if (x < 2 - h) {
        const p = x + h - 0.8, q = y + 0.14;
        add(max(abs(hypot(p, q) - 0.84) - 0.115, abs(z - 0.93 - 0.1 * (x + h)) - 0.1, q - (p < 0 ? 0.28 : -0.23)) * 0.95, 10);
      }
      if (long && x > h - 1.6) { add(tube(x, y, z, ARCH), 10); add(egg(x - h + 0.78, y + 0.34, z - 0.96, 0.2, 0.22, 0.14), 8); }
      else if (x > h - 0.8) add(limb(x, y, z, h - 0.42, -0.66, 1.02, h - 0.34, -0.28, 1.06, 0.1, 0.12) + 0.015 * sin(y * 40), 10);
      for (const [a, b, , i, j, t] of tins(x)) {
        const p = (x - a) * cos(t) + (y - b) * sin(t), q = (y - b) * cos(t) - (x - a) * sin(t);
        add(box(p, q, z - 0.88, i, j, 0.12, 0.03), 1);
        if (!long && i > 0.22 && max(abs(p) - i + 0.05, abs(q) - j + 0.05) < 0) carve(0.94 - z, 0.02, 2);
      }
      for (const [a, b, , t] of rounds(x)) add(limb(x, y, z, a, b, 0.98, a + 0.17 * cos(t), b + 0.17 * sin(t), 1.0, 0.055, 0.035), 7);
      // The rifle itself.
      const p = x * c + (y - 0.2) * s, q = (y - 0.2) * c - x * s, t = z - 1.22;
      if (abs(t) < 0.45 && abs(q) < 0.9) (long ? duffelSniper : duffelRifle)(p, q, t);
      else add(max(abs(t) - 0.35, abs(q) - 0.75), 4);
    }
    return max(min(dist(), 0.35), -z);
  };
}, { step: 0.6 });

// --- PrimeCaps: SA R3 ---
// Backspace in the same tall profile: three coffee beans in a row, all turned the same way, or a pancake at one end and a waffle at the other.

const sar3Long = (x, y, z, h, two) => {
  const X = along(x, h), q = clamp(z / 1.24), t = q - 0.42 * q * (1 - q), w = 1 - 0.36 * t, r = 0.08 + 0.06 * q;
  const a = abs(X) - w + r, b = abs(y - 0.02 * t) - w + r, side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.92;
  begin();
  add(smax(smax(side, (z - 1.18 - 0.09 * min(1, (X * X + y * y) * 1.4)) * 0.96, 0.06), -z, 0.04), 0);
  if (two && z < 0.4 + 0.03 * sin(x * 3 + y * 2)) { paint(-1, 1); swell(0.02); }
  paint(max(rect(X, y - 0.02, 0.6, 0.6, 0.1), 1.05 - z), 2);
};
const SAR3_POOL = [-0.32, -0.12, -0.36, 0.14, -0.16, 0.36, 0.08, 0.28, 0.32, 0.34, 0.38, 0.06, 0.26, -0.1, 0.3, -0.34, 0.1, -0.24, -0.08, -0.38, -0.18, -0.16];

wide('keb2fe1fe', (h) => (x, y, z) => {
  sar3Long(x, y, z, h, true);
  if (z > 0.95) {
    // Each lies askew, its crease running off to the back right.
    const X = nth(x, h, 3, 0.6), t = [0.86, 0.74, 0.66][which()], p = X * cos(t) - (y - 0.02) * sin(t), q = (y - 0.02) * cos(t) + X * sin(t), d = egg(p, q, z - 1.13, 0.35, 0.44, 0.2);
    if (d < dist()) {
      add(d, 3);
      const c = abs(p - 0.05 * sin(q * 8));
      swell(-0.05 * smooth(0.07, 0, c));
      paint(c - 0.035, 4);
    }
  }
  return dist();
});

wide('keb2fe1fe~brunch', (h) => (x, y, z) => {
  sar3Long(x, y, z, h);
  if (z > 0.8 && x < 0) {
    const p = x + h - 1.12, q = y + 0.02, d = disc(p, q, 0.6, 0.6) + 0.05 * (noise(x * 3, y * 3, 1, 6) - 0.5), f = smax(d, abs(z - 1.1) - 0.17, 0.12);
    if (d < 0.1 && f < dist()) { add(f, 3); if (z > 1.18) paint(poly(p, q, SAR3_POOL) + 0.06 * (noise(x * 9, y * 9, 1, 3) - 0.5), 4); }
    add(box(p - 0.06, q + 0.12, z - 1.27, 0.1, 0.075, 0.05, 0.02), 5);
  } else if (z > 0.8) {
    // Three by three hollows, syrup in most of them, butter in the middle.
    const p = x - h + 1.12, q = y + 0.02, d = rect(p, q, 0.56, 0.56, 0.1), f = smax(d, abs(z - 1.12) - 0.18, 0.05);
    if (d < 0.1 && f < dist()) {
      add(f, 3);
      const i = clamp(round(p / 0.33), -1, 1), j = clamp(round(q / 0.33), -1, 1), pit = rect(p - 0.33 * i, q - 0.33 * j, 0.115, 0.115, 0.03);
      if (pit < 0 && z > 1.18) { swell(-0.05 * smooth(0, -0.04, pit)); if ((i * 2 + j * 3 + 9) % 4) paint(pit, 4); }
    }
    add(box((p - 0.02) * 0.9 + q * 0.44, q * 0.9 - (p - 0.02) * 0.44, z - 1.28, 0.1, 0.07, 0.05, 0.02), 5);
  }
  return dist();
}, { step: 0.7 });

// --- Text Styles: acrylic frame v1 ---
// The same low frame, only made wide for one design: dark cloth with a skeleton stitched from end to end, its head at the left.
// The stitches are the light part here and the cushion the dark one.

const FRAMEBONES = [
  // x, y, x, y, half width; all but the spine are there twice, above and below it
  -1.2, 0.05, -0.92, 0.38, 0.032, -0.86, 0.42, -0.42, 0.46, 0.032, -0.32, 0.46, -0.22, 0.5, 0.045,
  -1.02, 0.07, -0.98, 0.2, 0.026, -0.88, 0.07, -0.84, 0.21, 0.026, -0.74, 0.07, -0.7, 0.18, 0.026,
  -0.02, 0.2, 0.7, 0.3, 0.036, 0.82, 0.28, 1.36, 0.35, 0.026, 0.82, 0.38, 1.36, 0.43, 0.026, 1.48, 0.38, 1.56, 0.54, 0.045,
];

wide('k7d6e5dfb', (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.84, 0.06, 0, 0.74), 0);
  const q = rect(x, y - 0.03, h - 0.25, 0.75, 0.12);
  carve(max(q - 0.02, 0.66 - z), 0.02, 0);
  const cushion = smax(q, z - 0.86, 0.12);
  if (cushion < dist()) { add(cushion, 2); if (cushion < 0.04 && z > 0.7) swell(0.012 * sin(x * 52) * sin(y * 52)); }
  if (z > 0.8 && dist() < 0.1) {
    const p = (x * 1.98) / (h - 0.34), v = y - 0.03, a = abs(v);
    let d = min(line(p, v, -1.2, 0, -0.36, 0, 0.03), max(min(disc(p + 1.6, v, 0.19, 0.19), rect(p + 1.42, v, 0.08, 0.1, 0.03)), 0.045 - hypot(p + 1.56, a - 0.08)), line(p, v, -1.36, -0.08, -1.36, 0.08, 0.03));
    if (p > -0.36 && p < 0.06) d = min(d, abs(disc(p + 0.17, a - 0.11, 0.14, 0.1)) - 0.028);
    for (let i = 0; i < FRAMEBONES.length; i += 5) d = min(d, line(p, a, FRAMEBONES[i], FRAMEBONES[i + 1], FRAMEBONES[i + 2], FRAMEBONES[i + 3], FRAMEBONES[i + 4]));
    if (d < 0.05) add(smax(d, dist() - 0.03, 0.02), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Gothcaps: Pillars ---
// A space bar of clear resin and ink, rounded over from front to back.

wide('ka137f3f1', (h) => (x, y, z) => {
  begin();
  const H = 1.42, q = clamp(z / H), t = q - 0.32 * q * (1 - q), r = 0.09 + 0.1 * q, w = y - 0.04 * t;
  const a = abs(x) - h + 0.36 * t + r, b = abs(w) - 1 + 0.38 * t + r, side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  add(smax(smax(side, (z - H + 0.05 * (w / 0.62) ** 2) * 0.94, 0.08), -z, 0.04), 0);
  return dist();
}, { step: 0.75 });

// --- Booper-Omniclectic: Blanks ---
// The plain cap a quarter wider, with the mark in the middle of the front once.

wide('kebc7be8d', (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.74, 0.05, 0.05, 1.0), 0);
  if (z > 0.86) paint(-1, 1);
  if (y < -0.6 && z < 0.86 && dist() < 0.1) {
    const q = unrollY(y, z) + 1.52, d = min(abs(hypot(x, q) - 0.25) - 0.03, poly(x, q, [-0.06, 0.15, 0.06, 0.15, 0.03, -0.03, -0.03, -0.03]), hypot(x, q + 0.11) - 0.045);
    swell(-0.05 * clamp(0.5 - d / 0.03));
    paint(d, 2);
  }
  return dist();
});

// --- Fraktal Kaps: Fraktal Blank (SA) ---
// The tall round-shouldered key a quarter wider.

wide('k968c0faa', (h) => (x, y, z) => {
  begin();
  const X = along(x, h), t = clamp(z / 1.44), w = 1 - 0.09 * t - 0.31 * t * t;
  const side = rect(X, y - 0.03 * t, w, w, 0.18) * 0.84;
  add(smax(smax(side, z - 1.42 + 0.09 * max(0, 1 - (X * X + y * y) / 0.36), 0.08), -z, 0.04), 0);
  paint(max(rect(X, y - 0.03, 0.6, 0.6, 0.12), 1.24 - z), 1);
  return dist();
});

// --- Craftkey: National Flags & Emblems: American Glory ---
// The one long key among the flags. Stars and slanting stripes run on over all four sides, and the arms of the United States
// lie across the middle in gold: an eagle with a shield on its breast, under a round cloud of stars, a branch in one claw and arrows in the other.
const GLORY_STAR = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i) => { const a = (0.5 + i / 5) * Math.PI, r = i & 1 ? 0.42 : 1; return [r * cos(a), r * sin(a)]; });
const GLORY_WING = [0.05, 0.12, 0.17, 0.2, 0.27, 0.31, 0.35, 0.41, 0.4, 0.31, 0.47, 0.38, 0.5, 0.28, 0.6, 0.35, 0.57, 0.18, 0.5, 0.02, 0.41, -0.12, 0.29, -0.23, 0.14, -0.29, 0.05, -0.2];
const GLORY_SHIELD = [-0.18, -0.03, 0, -0.06, 0.18, -0.03, 0.18, -0.27, 0.12, -0.39, 0, -0.46, -0.12, -0.39, -0.18, -0.27];

wide('k2ce49793', (h) => (x, y, z) => {
  const high = 1.0, top = 0.75;
  begin();
  add(long(x, y, z, h, top, 0.12, 0.015, high), 10);
  if (dist() > 0.3) return dist();
  // The flag is folded down over the edges of the top.
  const w = y - 0.04, X = h - 1 + top, down = max(0, high - 0.03 - z), a = abs(x) - X, b = abs(w) - top, end = a > b;
  const p = end ? sign(x) * (min(abs(x), X) + down) : x, q = end ? w : sign(w) * (min(abs(w), top) + down);
  const s = (p - 0.95 * q - 0.13) / 0.49;
  if (s > 0) paint(-1, floor(s) & 1 ? 9 : 2);
  else {
    const j = round((q + 0.015) / 0.227), o = j & 1 ? 0 : 0.21, k = round((p + 1.82 - 0.21 + o) / 0.42);
    const u = p + 1.82 - 0.21 + o - k * 0.42, v = q + 0.015 - j * 0.227;
    if (p < -0.3 - 0.35 * max(0, -q) && s < -0.5) paint(poly(u / 0.118, v / 0.118, GLORY_STAR), 9);
  }
  if (z < 0.85 || abs(x - 0.08) > 0.75) return dist();
  const g = x - 0.08, e = abs(g), t = w, wing = poly(e, t, GLORY_WING);
  raise(wing - 0.01, 0.07, 4, 0.03);
  if (e > 0.2 && wing < -0.02) { const r = hypot(e + 0.05, t - 0.5) / 0.115; sink(abs(r - round(r)) * 0.115 - 0.018, 0.03, 5, 0.01); }
  // A branch and a sheaf of arrows, curving up from under the wings.
  raise(min(line(e, t, 0.34, -0.5, 0.52, -0.2, 0.02), line(e, t, 0.1, -0.44, 0.34, -0.5, 0.025)), 0.05, 4, 0.02);
  for (const [i, k] of [[0.38, -0.42], [0.47, -0.27], [0.54, -0.12]]) raise(min(disc(e - i + 0.06, t - k, 0.035, 0.07), disc(e - i - 0.06, t - k + 0.05, 0.035, 0.07)), 0.05, 4, 0.02);
  // The tail, the shield with its bars, the head looking to the left.
  raise(disc(g, t + 0.58, 0.19, 0.11), 0.06, 4, 0.02);
  const shield = poly(g, t, GLORY_SHIELD);
  sink(shield - 0.045, 0.04, 5, 0.01);
  raise(shield, 0.12, 4, 0.02);
  if (shield < -0.03 && t < -0.15) paint(abs(g - 0.09 * round(g / 0.09)) - 0.017, 5);
  const head = min(line(g, t, 0.01, 0.02, -0.01, 0.12, 0.07), line(g, t, -0.03, 0.13, -0.13, 0.09, 0.028));
  sink(max(head - 0.04, -t - 0.02), 0.05, 5, 0.01);
  raise(head, 0.12, 4, 0.03);
  // The cloud: a scalloped ring round a disc of stars.
  const r = hypot(g, t - 0.46), c = atan2(t - 0.46, g);
  raise(r - 0.225 - 0.018 * cos(c * 12), 0.07, 4, 0.03);
  if (r < 0.2) paint(max(abs(r - 0.155) - 0.018, 0.3 - abs(cos(c * 6))), 5);
  if (r < 0.12) paint(max(abs(r - 0.06) - 0.02, 0.4 - abs(cos(c * 2))), 5);
  return dist();
}, { step: 0.7 });
