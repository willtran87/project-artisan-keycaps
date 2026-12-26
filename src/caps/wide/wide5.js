// What sculpts look like on wide keys, modelled by eye from archive photos. See wide.js for how these work.

import {
  add, ball, begin, box, carve, clamp, dist, egg, lerp, limb, melt, paint, ring, smax, smooth,
  swell, tube,
} from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { along, long, wide } from './wide.js';

const { PI, abs, atan2, cos, floor, hypot, max, min, round, sin, sqrt } = Math;

// --- Jelly Key: Born of forest: It listens ----------------------------------------------------------------------------
// The wide keys show one long valley: a chain of ridged mountains along the back, a river that runs round their foot and falls over the
// front edge, firs on the bank to the left of the fall. On the space bar the river leaves over the back edge and more mountains follow it.

/** Heights of a landscape, worked out once every 0.04 and read back smoothly in between. */
const listensMap = (h, f) => {
  const s = 0.04, a = round((h + 0.3) / s), b = 32, w = 2 * a + 1, l = 2 * b + 1, v = new Float32Array(w * l);
  for (let j = 0; j < l; j++) for (let i = 0; i < w; i++) v[j * w + i] = f((i - a) * s, (j - b) * s);
  return (x, y) => {
    const p = clamp(x / s + a, 0, w - 1.001), q = clamp(y / s + b, 0, l - 1.001), i = floor(p), j = floor(q), g = p - i, n = q - j, k = j * w + i;
    return (v[k] * (1 - g) + v[k + 1] * g) * (1 - n) + (v[k + w] * (1 - g) + v[k + w + 1] * g) * n;
  };
};
/** Sorts a list of things by where they are, so that only those near x are looked at: the first number of each is its x. */
const listensNear = (h, list, reach) => {
  const s = 0.25, n = Math.ceil((2 * h + 0.6) / s), bins = Array.from({ length: n }, (_, i) => { const x = -h - 0.3 + (i + 0.5) * s; return list.filter((t) => abs(t[0] - x) < reach + s / 2); });
  return (x) => bins[min(n - 1, max(0, floor((x + h + 0.3) / s)))];
};
/** How far it is to a line through points, given as [x, y, half the width, …]. */
const listensLine = (x, y, v) => {
  let d = 9;
  for (let i = 0; i < v.length - 3; i += 3) {
    const a = v[i + 3] - v[i], b = v[i + 4] - v[i + 1], p = x - v[i], q = y - v[i + 1], t = clamp((p * a + q * b) / (a * a + b * b));
    d = min(d, hypot(p - a * t, q - b * t) - lerp(v[i + 2], v[i + 5], t));
  }
  return d;
};
/** The same as hypot(), but quick. */
const listensAway = (a, b, c = 0) => sqrt(a * a + b * b + c * c);
/** Adds a shape and says whether it is now what one sees. */
const listensAdd = (d, m) => { const old = dist(); add(d, m); return d < old; };
const listensGround = (x, y) => 0.72 + 0.2 * smooth(-0.8, 0.8, y);
/** One mountain: how high it stands at this spot, and whether that is on a crest (1) or in a gully (0). */
let listensCrest = 0;
const listensPeak = (x, y, [p, q, high, r, n, seed]) => {
  const w = 0.34 * (noise(x * 3.4, y * 3.4, seed, 7) - 0.5), a = x - p + w, b = y - q + 0.3 * (noise(x * 3.1, y * 3.1, seed, 2) - 0.5), o = hypot(a * 0.86, b), t = 1 - o / r;
  if (t <= 0) return 0;
  // Ribs run down from the summit, mostly forwards, and fork on the way.
  const g = atan2(b, a * 0.6), c = 0.5 + 0.5 * cos(g * n + seed * 1.7 + 7 * w), d = 0.5 + 0.5 * cos(g * n * 2 + seed), m = lerp(c, max(c, d * 0.8), smooth(0.25, 0.4, o));
  listensCrest = m;
  return high * t ** 0.75 + 0.2 * (m - 0.75) * smooth(0.02, 0.2, o) * smooth(0, 0.3, t);
};

const listensScene = (h, u) => {
  const space = u > 5, two = u > 2.6, f = two ? -0.12 * h : 0.06 * h;
  // The mountains: x, y, height, radius, number of ridges, seed.
  const peaks = [], trees = [];
  if (space) for (const [x, y, z, r, n] of [[-0.88, 0.34, 0.36, 0.62, 7], [-0.79, 0.42, 0.42, 0.62, 8], [-0.7, 0.24, 0.3, 0.55, 7], [-0.47, 0.3, 0.4, 0.62, 8], [-0.39, 0.42, 0.36, 0.56, 7], [-0.3, 0.38, 0.3, 0.5, 7], [0.2, -0.34, 0.34, 0.46, 7], [0.29, -0.24, 0.38, 0.5, 8], [0.38, -0.36, 0.32, 0.46, 7], [0.55, -0.16, 0.38, 0.55, 8], [0.65, -0.28, 0.32, 0.5, 7], [0.81, 0.1, 0.42, 0.62, 8], [0.88, -0.1, 0.32, 0.5, 7]]) peaks.push([x * h, y, z, r, n, peaks.length]);
  else {
    const n = max(2, round(h * 1.5));
    for (let i = 0; i < n; i++) peaks.push([lerp(0.52 - h, 0.02 * h, i / (n - 1)), 0.36 + 0.14 * (i & 1), 0.42 - 0.07 * (i % 3 === 2), 0.6, 7 + (i & 1), i]);
    peaks.push([0.44 * h, 0.4, 0.34, 0.52, 7, 11]); if (h > 1.7) peaks.push([0.66 * h, 0.32, 0.26, 0.44, 7, 12]);
  }
  // The river, from the fall upwards, and a second fall beside the first where there is room.
  const river = space ? [[-0.6 * h, -1.1, 0.17, -0.59 * h, -0.5, 0.15, -0.5 * h, -0.36, 0.13, -0.3 * h, -0.3, 0.11, -0.13 * h, -0.1, 0.14, 0.1 * h, 0.2, 0.17, 0.36 * h, 0.36, 0.17, 0.6 * h, 0.46, 0.17, 0.7 * h, 0.72, 0.17, 0.72 * h, 1.1, 0.17], [-0.51 * h, -1.1, 0.13, -0.52 * h, -0.4, 0.12]]
    : [[f, -1.1, 0.17, f, -0.62, 0.15, f + 0.08, -0.26, 0.17, lerp(f, h, 0.45), -0.14, 0.15, 0.8 * h, -0.3, 0.13, h + 0.1, -0.36, 0.13]];
  if (two && !space) river.push([f + 0.52, -1.1, 0.12, f + 0.5, -0.6, 0.11, f + 0.4, -0.26, 0.12]);
  if (space) river.push([-0.62 * h, 0.12, 0.08, -0.585 * h, 0.2, 0.1]);
  const wet = (x, y) => { let d = 9; for (const r of river) d = min(d, listensLine(x, y, r)); return d; };
  const lake = listensMap(h, wet), crests = [];
  const land = listensMap(h, (x, y) => {
    let m = 0, c = 0; for (const p of peaks) { const z = listensPeak(x, y, p); if (z > m) { m = z; c = listensCrest; } }
    const w = wet(x, y), g = listensGround(x, y) + 0.03 * noise(x * 7, y * 7, 1, 5) + m * smooth(0, 0.14, w) - 0.07 * smooth(0.05, -0.04, w);
    crests.push(m * smooth(0, 0.1, w) > 0.07 ? 1 + c : 0);
    return g;
  });
  let k = 0; const stone = listensMap(h, () => crests[k++]);
  // Trees, wherever there is room for them: close together on the left bank, in twos and threes elsewhere.
  const plant = (x0, x1, y0, y1, gap, some) => {
    for (let y = y0; y <= y1; y += gap) for (let x = x0 + (round((y - y0) / gap) & 1) * gap * 0.5; x <= x1; x += gap) {
      const a = x + 0.3 * (noise(x * 9, y * 9, 3, 1) - 0.5), b = y + 0.3 * (noise(x * 9, y * 9, 8, 1) - 0.5), r = 0.075 + 0.08 * noise(x * 7, y * 7, 2, 4);
      if (abs(a) > h - 0.26 || noise(a * 1.7, b * 1.7, 5, 9) > some || wet(a, b) < r * 0.8 || stone(a, b) > 0.9) continue;
      trees.push([a, b, land(a, b), r, r * (2.1 + noise(x, y, 4, 4)), noise(a * 1.9, b * 1.9, 7, 3) > 0.5 ? 8 : 7]);
    }
  };
  if (space) { plant(-0.96 * h, -0.64 * h, -0.62, -0.2, 0.23, 0.6); plant(-0.48 * h, 0.12 * h, -0.62, 0.0, 0.23, 0.62); plant(0.12 * h, 0.94 * h, -0.62, -0.4, 0.24, 0.6); plant(-0.2 * h, 0.6 * h, 0.58, 0.66, 0.22, 0.55); plant(0.76 * h, 0.96 * h, 0.2, 0.66, 0.22, 0.8); }
  else { plant(0.3 - h, f - 0.2, -0.62, -0.02, 0.22, 0.66); plant(f + 0.2, h - 0.28, -0.7, -0.48, 0.24, 0.62); plant(0.6 * h, h - 0.28, 0.1, 0.66, 0.22, 0.7); }
  const near = listensNear(h, trees, 0.25);
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.78, 0.07, 0, 1.36);
    if (e > 0.11) return e - 0.02;
    const side = abs(along(x, h)) > abs(y), s = side ? y : x;
    // A plinth of planks.
    add(max(e, z - 0.22), 0);
    if (z < 0.22 && z > 0.05 && e < 0.03) { const t = s / 0.9 + (z > 0.12 ? 0.4 : 0); if (abs(z - 0.12) < 0.014 || abs(t - round(t)) < 0.016) swell(-0.03); else if (noise(s * 2.4, z * 22, side ? 2 : 1, 4) > 0.7) swell(-0.012); }
    const w = lake(x, y), g = land(x, y), crack = z < g + 0.12 ? noise(s * 7 + noise(s * 3, z * 4, 1, 3), z * 2.2, side ? 2 : 9, 6) : 0.5;
    const top = listensAdd(smax(e + 0.03 + (w > 0 ? 0.08 * smooth(0.5, 0.36, crack) : 0.03) * smooth(0, -0.1, z - g), (z - g) * 0.62, 0.05), 1);
    if (top && dist() < 0.06) {
      const t = stone(x, y);
      if (w < 0) paint(-1, z > g - 0.08 && y > -0.72 && (w < -0.05 || noise(x * 9, y * 9, 1, 2) > 0.3) ? (noise(x * 5, y * 11, 1, 3) > 0.76 ? 4 : 3) : noise(s * 17, z * 3, 1, 5) > 0.42 ? 4 : 3);
      else if (t > 0.9 && z > g - 0.14) paint(-1, t > 1.62 ? 6 : 5);
      else if (z > g - 0.08 || z > g - 0.2 * noise(s * 6, 5, side ? 4 : 1, 8)) { const n = noise(x * 13, y * 13, 2, 6); paint(-1, n > 0.74 ? 9 : noise(x * 3, y * 3, 6, 6) > 0.6 ? 10 : 2); }
    }
    if (z > 0.62 && z < 1.4) {
      let far = 9;
      for (const [a, b, c, r, l, m] of near(x)) {
        const o = listensAway(x - a, y - b) - r, k = z - c + 0.02;
        if (o > 0.08 || k > l + 0.08) { far = min(far, max(o, k - l)); continue; }
        // A fir in three tiers, or a rounder one.
        const t = clamp(k / l), j = t * 3;
        add(max(o + r * (m === 7 ? 0.86 : 0.7) * t ** (m === 7 ? 1 : 1.6) - 0.035 * (0.6 - j + floor(j)), k - l, -k) * 0.7, m);
      }
      if (far < 9) add(max(far, 0.05) * 0.8, 1);
    }
    return max(dist(), e - 0.02);
  };
};
wide('kf25419da', listensScene, { step: 0.6 });

// --- Jelly Key: Born of Forest ------------------------------------------------------------------------------------------------
// Wide keys have one great slab of layered rock at the back on the left, open meadow in front of it with firs standing in twos and threes,
// and a sandy path. The space bar has long ledges at both ends, two cliffs of upright columns and three log cabins between them.

// Rocks: x, y, half width, half depth, height, and what kind: 0 worn into rings, 1 a cliff of columns, 2 a low boulder.
const wealdRocks = (h, u) => u > 5 ? [
  [-0.9 * h, 0.44, 0.7, 0.42, 1.28, 0], [-0.74 * h, 0.5, 0.75, 0.32, 1.26, 0], [-0.56 * h, 0.54, 0.7, 0.28, 1.2, 0], [-0.44 * h, 0.12, 0.42, 0.38, 1.24, 1], [-0.32 * h, 0.52, 0.62, 0.26, 1.22, 0], [-0.17 * h, 0.58, 0.6, 0.2, 1.14, 0],
  [0.03 * h, -0.8, 0.42, 0.16, 0.74, 2], [0.56 * h, 0.5, 0.6, 0.3, 1.2, 0], [0.7 * h, 0.54, 0.62, 0.28, 1.26, 0], [0.86 * h, 0.52, 0.7, 0.3, 1.28, 0], [0.75 * h, 0.06, 0.32, 0.32, 1.12, 1], [h - 0.36, 0.1, 0.24, 0.6, 1.2, 1],
] : u > 2.6 ? [[-0.62 * h, 0.44, 0.9, 0.42, 1.28, 0], [-0.24 * h, 0.52, 0.62, 0.3, 1.26, 0], [-0.74 * h, 0.02, 0.44, 0.2, 1.08, 1], [-0.42 * h, 0.08, 0.42, 0.2, 1.06, 1], [0.46 * h, 0.54, 0.18, 0.12, 1.02, 2]]
  : [[-0.54 * h, 0.44, 0.44 * h, 0.42, 1.28, 0], ...(u > 1.8 ? [[(u > 2.1 ? 0.02 : 0.3) * h, -0.78, 0.24, 0.16, 0.78, 2], [-0.8 * h, -0.02, 0.2, 0.2, 0.98, 2]] : []),
    ...(u > 2.1 ? [[0.36 * h, 0.32, 0.17, 0.3, 1.16, 1], [-0.42 * h, -0.42, 0.26, 0.1, 0.8, 2], [0.84 * h, -0.78, 0.16, 0.1, 0.66, 2]] : [])];
const wealdPath = (h, u) => u > 5 ? [[-0.98 * h, -0.62, 0.05, -0.8 * h, -0.74, 0.07, -0.5 * h, -0.8, 0.06], [0.44 * h, -0.3, 0.07, 0.56 * h, -0.62, 0.09, 0.7 * h, -0.52, 0.07, 0.84 * h, -0.7, 0.08, h, -0.6, 0.08], [0.5 * h, -0.05, 0.08, 0.66 * h, 0.12, 0.08]]
  : u > 2.6 ? [[0.12 * h, 0.9, 0.09, 0.06 * h, 0.4, 0.09, 0.14 * h, 0.0, 0.08, 0.06 * h, -0.4, 0.08, 0.12 * h, -0.95, 0.08]]
    : u > 2.1 ? [[0.1 * h, 0.9, 0.1, 0.04 * h, 0.4, 0.09, 0.0, 0.0, 0.08, 0.06 * h, -0.4, 0.07, -0.02 * h, -0.74, 0.08], [0.3 * h, -0.86, 0.05, 0.6 * h, -0.84, 0.07, 0.9 * h, -0.88, 0.04]]
      : [[0.5 * h, 0.9, 0.09, 0.34 * h, 0.36, 0.09, 0.5 * h, -0.02, 0.1, 0.3 * h, -0.42, 0.08, 0.42 * h, -0.95, 0.09]];
const wealdCabins = (h, u) => u > 5 ? [[0.17 * h, -0.2, 0.3], [0.225 * h, -0.12, -0.2], [0.46 * h, -0.24, 0.3]] : u > 2.6 ? [[0.2 * h, 0.06, 0.3]] : u > 2.1 ? [[0.56 * h, -0.36, 0.3]] : u > 1.8 ? [[0.6 * h, -0.2, 0.3]] : [[0.5 * h, -0.16, 0.3]];

const wealdScene = (h, u) => {
  const rocks = wealdRocks(h, u), paths = wealdPath(h, u), cabins = wealdCabins(h, u), hedge = u > 2.6 && u < 5;
  const bank = (x, y) => (y + 0.9 + 0.14 * sin(x * 2.4)) / 0.34;
  const path = listensMap(h, (x, y) => { let d = 9; for (const p of paths) d = min(d, listensLine(x, y, p)); if (hedge && x > 0.2 * h && y < 0.36) { const t = bank(x, y); d = min(d, (abs(t - round(t)) - 0.1) * 0.34); } return d + 0.1 * (noise(x * 6, y * 6, 3, 5) - 0.5); });
  // How far into a rock a spot is: over 1 outside it.
  const worn = listensMap(h, (x, y) => 0.55 * (noise(x * 3.2, y * 3.2, 2, 7) - 0.5)), into = (x, y, [p, q, a, b]) => hypot((x - p) / a, (y - q) / b) + worn(x, y);
  const land = listensMap(h, (x, y) => {
    let g = 0.45 + 0.42 * smooth(-0.95, 0.15, y) + 0.05 * noise(x * 2, y * 2, 5, 3);
    // Clipped banks, one above the other, on the right of the longest Shift.
    if (hedge && x > 0.14 * h) { const t = bank(x, y); g += 0.13 * sin(PI * clamp(t - floor(t))) * smooth(0.14 * h, 0.24 * h, x) * smooth(0.5, 0.2, y); }
    return g;
  });
  const trees = [];
  const gap = 0.25;
  for (let y = -0.72, j = 0; y < 0.75; y += gap, j++) for (let x = -h + 0.3 + (j & 1) * 0.12; x < h - 0.24; x += gap) {
    const a = x + 0.22 * (noise(x * 9, y * 9, 3, 1) - 0.5), b = y + 0.22 * (noise(x * 9, y * 9, 8, 1) - 0.5), r = 0.095 + 0.05 * noise(x * 7, y * 7, 2, 4);
    if (path(a, b) < r * 0.6 || rocks.some((k) => into(a, b, k) < 1.12) || cabins.some((c) => hypot(a - c[0], b - c[1] + 0.06) < 0.33) || noise(a * 1.5, b * 1.5, 5, 9) > (hedge && a > 0.14 * h ? 0.3 : 0.56)) continue;
    trees.push([a, b, land(a, b), r, 0.32 + 0.16 * noise(x * 3, y * 3, 4, 4), noise(a * 1.9, b * 1.9, 7, 3) > 0.52 ? 6 : 5]);
  }
  const near = listensNear(h, trees, 0.25), stones = listensNear(h, rocks, 1);
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.76, 0.1, 0.02, 1.34);
    if (e > 0.11) return e - 0.01;
    const side = abs(along(x, h)) > abs(y), s = side ? y : x;
    // Planks.
    add(max(e, z - 0.17), 0);
    if (z < 0.17 && z > 0.05 && e < 0.03) { const t = z > 0.09 ? s / 0.8 : s / 0.9 + 0.4; if (abs(z - 0.09) < 0.014 || abs(t - round(t)) < 0.018) swell(-0.03); }
    // Pale stones set upright, dark earth between them.
    if (z > 0.5) add(max(e + 0.02, z - 0.44), 1);
    else {
      const lip = 0.38 + 0.06 * noise(x * 7, y * 7, 1, 2), k = s / 0.17 + 0.5 * noise(s * 3, side ? 1 : 4, 2, 3), f = abs(k - floor(k) - 0.5) * 2;
      if (listensAdd(max(e + 0.02, z - lip), 1) && z < lip - 0.02 && e < 0.02 && f > 0.86 - 0.4 * noise(floor(k) * 3, z * 6, side ? 2 : 5, 4)) { paint(-1, 2); swell(-0.03); }
    }
    if (z < 0.3) return dist();
    // The meadow, tufted all over, sand along its rim and on the path.
    const g = land(x, y), n = z < g + 0.16 ? noise(x * 13, y * 13, z * 13, 6) : 0.6, sand = min(path(x, y), 0.1 * n - e - 0.13);
    if (listensAdd(max(e + 0.07, (z - g - (sand < 0.03 ? -0.02 : 0.09 * n)) * 0.66), 4) && (sand < 0.02 || n < 0.15)) paint(-1, 3);
    const some = stones(x), dent = some.length ? worn(x, y) : 0, m = some.length ? noise(x * 2.4, y * 2.4, z, 3) : 0;
    for (const [p, q, a, b, top, kind] of some) {
      const o = listensAway((x - p) / a, (y - q) / b) + dent, c = (o - 0.96) * min(a, b);
      if (c > 0.3) { add(c * 0.8, 7); continue; }
      const X = x - p, Y = y - q, rings = kind === 1 ? sin(X * 24 + 6 * m + 5 * Y) : sin(o * 15 + 9 * m), crown = top - (kind === 2 ? 0.16 : 0.1) * o * o - 0.035 * rings;
      if (listensAdd(max(c * 0.7 + (kind === 1 ? 0.03 : 0.015) * rings, (z - crown) * 0.75, e), 7)) paint(-1, rings < -0.72 || (z < crown - 0.12 && sin(z * (kind === 1 ? 9 : 24) + 9 * m) < -0.62) ? 9 : z > crown - 0.1 ? 8 : 7);
    }
    let far = 9;
    for (const [a, b, c, r, l, m] of near(x)) {
      const o = listensAway(x - a, y - b) - r, t = (z - c) / l;
      if (o > 0.08 || t > 1.2) { far = min(far, max(o, z - c - l)); continue; }
      // A fir in tiers.
      const j = t * 3.4;
      add(max(max(o + r * (0.95 * t - 0.1) - 0.03 * (0.5 - j + floor(j)), c - 0.05 - z, z - c - l) * 0.72, e), m);
    }
    if (far < 9) add(max(far, 0.05) * 0.8, 4);
    for (const [a, b, turn] of cabins) {
      const o = listensAway(x - a, y - b); if (o > 0.5) { add(o - 0.35, 10); continue; }
      const c = cos(turn), i = sin(turn), q = (x - a) * c + (y - b) * i, w = (y - b) * c - (x - a) * i, l = z - land(a, b);
      if (listensAdd(box(q, w, l - 0.08, 0.17, 0.15, 0.15), 10) && w < 0 && abs(q) < 0.05 && l < 0.18) paint(-1, 9);
      if (listensAdd(max(abs(w) * 0.7 + l * 0.72 - 0.27, abs(q) - 0.2, 0.15 - l, -w - 0.15), 11) && dist() < 0.03) { const v = w / 0.06; if (abs(v - round(v)) < 0.2) swell(-0.02); }
    }
    return max(dist(), e - 0.01);
  };
};
wide('kecd65ac8', wealdScene, { step: 0.6 });

// --- Jelly Key: Born of forest series: Seasons of Sylvan Splendor -------------------------------------------------------------
// Wide keys follow a stream down from a waterfall among the rocks at the back on the right, past log huts and a mill wheel, over a wide
// fall in the middle of the front edge, with a wood to either side. The space bar has two falls, three huts and a stone bridge.

const gladeScene = (h, u) => {
  const space = u > 5;
  // Falls over the front edge: middle and half the width.
  const falls = space ? [[-0.45 * h, 0.5], [0.16 * h, 0.36]] : [[0.24 * h, 0.52]];
  // The stream, and the pools it leaves.
  const stream = space ? [[0.84 * h, 0.8, 0.24, 0.76 * h, 0.44, 0.26, 0.56 * h, 0.22, 0.2, 0.36 * h, 0.16, 0.2, 0.18 * h, -0.1, 0.2, 0.16 * h, -1.1, 0.32], [0.18 * h, -0.1, 0.18, 0.06 * h, 0.2, 0.18, -0.1 * h, 0.0, 0.12, -0.3 * h, -0.2, 0.16, -0.45 * h, -0.5, 0.36, -0.45 * h, -1.1, 0.48]]
    : [[0.62 * h, 0.9, 0.18, 0.56 * h, 0.4, 0.2, 0.36 * h, 0.06, 0.24, 0.24 * h, -0.4, 0.4, 0.24 * h, -1.1, 0.5]];
  const stream2 = listensMap(h, (x, y) => { let d = 9; for (const s of stream) d = min(d, listensLine(x, y, s)); return d; });
  // Huts: x, y, foot, turn, size.
  const huts = space ? [[-0.4 * h, 0.4, 0.8, -0.25, 0.9], [-0.22 * h, 0.12, 0.72, 0.3, 0.95], [0.035 * h, 0.46, 0.76, -0.2, 1.05]] : [[-0.06 * h, 0.12, 0.72, 0.25, 0.95], [0.2 * h, 0.5, 0.78, -0.2, 1.1]];
  const wheel = space ? null : [0.32 * h, 0.0, 0.94];
  // Boulders: x, y, z and the three radii.
  const rocks = [];
  const pile = (x0, x1, y, z, r) => { const n = max(2, round((x1 - x0) / (r * 1.5))); for (let i = 0; i < n; i++) { const t = noise(i * 3.7 + x0, 1, 2, 5); rocks.push([lerp(x0, x1, i / (n - 1)), y + 0.16 * (t - 0.5), z + 0.16 * (i & 1), r * (0.9 + 0.4 * t), r * 0.85, r * (0.8 + 0.4 * t)]); } };
  if (space) {
    pile(0.3 - h, 0.75 - h, 0.3, 0.94, 0.26); pile(0.18 * h, 0.5 * h, 0.62, 0.9, 0.24); pile(0.62 * h, 0.76 * h, 0.72, 1.06, 0.24); pile(0.9 * h, h - 0.26, 0.5, 1.02, 0.28); pile(0.86 * h, 0.9 * h, 0.12, 0.9, 0.22);
    rocks.push([0.46 * h, -0.36, 0.72, 0.22, 0.26, 0.3], [0.88 * h, -0.3, 0.8, 0.2, 0.2, 0.32], [-0.42 * h, -0.86, 0.38, 0.1, 0.13, 0.26], [-0.36 * h, -0.84, 0.5, 0.14, 0.14, 0.3], [0.11 * h, -0.8, 0.56, 0.12, 0.16, 0.4], [0.22 * h, -0.8, 0.5, 0.13, 0.15, 0.32]);
  } else {
    pile(0.32 - h, -0.55 * h, 0.4, 0.96, 0.28); pile(0.42 * h, 0.86 * h, 0.66, 1.08, 0.24); pile(0.76 * h, h - 0.32, 0.3, 0.9, 0.24);
    rocks.push([0.2 * h, -0.86, 0.36, 0.11, 0.13, 0.28], [-0.06 * h, -0.82, 0.5, 0.16, 0.16, 0.38], [0.6 * h, -0.62, 0.5, 0.2, 0.26, 0.24]);
  }
  const land = (x, y) => 0.58 + 0.24 * smooth(-0.6, 0.7, y);
  const clear = (x, y, r) => stream2(x, y) > r * 0.7 && !huts.some((k) => hypot(x - k[0], y - k[1] + 0.12) < 0.34 * k[4] + r) && !(wheel && hypot(x - wheel[0], y - wheel[1]) < 0.3);
  // A wood of firs and round-headed trees, thick on the left.
  const trees = [], bushes = [], gap = 0.29;
  for (let y = -0.6, j = 0; y < 0.72; y += gap, j++) for (let x = -h + 0.28 + (j & 1) * 0.14; x < h - 0.2; x += gap) {
    const a = x + 0.24 * (noise(x * 9, y * 9, 3, 1) - 0.5), b = y + 0.2 * (noise(x * 9, y * 9, 8, 1) - 0.5), r = 0.13 + 0.05 * noise(x * 7, y * 7, 2, 4), t = noise(a * 2.3, b * 2.3, 4, 6);
    if (!clear(a, b, r) || rocks.some((k) => k[2] > 0.7 && hypot((a - k[0]) / k[3], (b - k[1]) / k[4]) < 1) || noise(a * 1.4, b * 1.4, 5, 9) > 0.66) continue;
    trees.push([a, b, land(a, b), r, 0.42 + 0.2 * noise(x * 3, y * 3, 4, 4) - 0.1 * (b > 0.4 ? 1 : 0), t > 0.7 ? 7 : t > 0.45 ? 6 : 5, noise(x * 5, y * 5, 6, 2) > 0.5 ? 1 : 0]);
  }
  for (let x = -h + 0.2, i = 0; x < h - 0.16; x += 0.24, i++) {
    const b = i % 3 === 1 ? -0.52 : -0.8 + 0.08 * (i & 1), r = 0.12 + 0.05 * noise(x * 5, 1, 2, 4);
    if (falls.every((f) => abs(x - f[0]) > f[1] + 0.08)) bushes.push([x, b, 0.63, r, i % 4 === 2 ? 9 : 8]);
  }
  for (const [x, y, z, m] of space ? [[0.3 * h, -0.05, 0.7, 9], [-0.02 * h, 0.7, 0.86, 8], [0.62 * h, 0.55, 0.86, 8], [-0.55 * h, 0.7, 0.86, 9]] : [[0.52 * h, 0.72, 1.0, 9], [0.7 * h, 0.02, 0.76, 9], [-0.2 * h, 0.66, 0.9, 8]]) bushes.push([x, y, z, 0.18, m]);
  const woods = listensNear(h, trees, 0.3), low = listensNear(h, bushes, 0.35), stones = listensNear(h, rocks, 0.5), homes = listensNear(h, huts, 0.7);
  return (x, y, z) => {
    begin();
    const e = max(long(x, y, z, h, 0.76, 0.08, 0, 1.5), (0.36 * z - y - 1.02) * 0.94);
    if (e > 0.11) return e - 0.035;
    const side = abs(along(x, h)) > abs(y), s = side ? y : x;
    let fall = 9; if (!side && y < 0) for (const f of falls) fall = min(fall, abs(x - f[0]) - f[1]);
    const jag = z < 0.62 ? 0.06 * noise(s * 9, z * 7, side ? 1 : 3, 4) : 0, w = stream2(x, y), g = land(x, y);
    if (z < 0.62 && fall + jag < 0.03) {
      // Water comes down in streaks, white at the foot.
      add(max(e + 0.05, z - 0.55), 2);
      if (z < 0.53 && noise(s * 19 + 2 * noise(s * 5, z * 4, 1, 2), z * 2.4, 7, 5) > 0.52 || z < 0.07 + 0.14 * noise(s * 9, 2, 1, 3)) { paint(-1, 3); swell(0.02); }
    } else if (z > 0.68) add(max(e + 0.01, z - 0.57), 0);
    else {
      // Pillars of stone with dark gaps between them.
      const k = s / 0.21 + 0.5 * noise(s * 3, z * 2, side ? 1 : 4, 3), f = abs(k - floor(k) - 0.5) * 2, l = z / 0.27 + 1.7 * noise(floor(k) * 3.1, 1, side ? 2 : 6, 8), c = abs(l - floor(l) - 0.5) * 2;
      if (listensAdd(max(e + 0.01, z - 0.57), noise(floor(k) * 1.7, 3, 1, 4) > 0.55 ? 4 : 0) && dist() < 0.05) { if (f > 0.82 || c > 0.84) { paint(-1, 1); swell(-0.05 * smooth(0.04, 0.14, z)); } else swell(0.045 * (1 - f * f) * (1 - c * c) * smooth(0.04, 0.14, z)); }
    }
    // Foam along the foot, on both sides of a fall.
    if (z < 0.13 && fall < 0.7 && z < 0.05 + 0.08 * noise(s * 6, 5, 1, 3)) paint(-1, 3);
    if (z < 0.35) return dist();
    // Banks of moss, and the stream between them with foam where it drops.
    const n = z < g + 0.12 ? noise(x * 11, y * 11, z * 11, 6) : 0.5, bank = max(e + 0.05, (z - g - 0.06 * n) * 0.8);
    if (w > 0) { if (listensAdd(max(bank, 0.02 - w), 8) && n < 0.3) paint(-1, n < 0.2 ? 1 : 9); }
    if (listensAdd(max(e + 0.05, w - 0.03, (z - g + 0.06) * 0.8), 2)) {
      const steep = space ? smooth(0.7 * h, 0.76 * h, x) : smooth(0.3, 0.5, y);
      if (noise(x * 6 + 4 * y, y * 5, 2, 5) > lerp(0.7, 0.45, steep) || (y < -0.6 && noise(x * 13, y * 3, 1, 5) > 0.5)) paint(-1, 3);
    }
    const Y = y - 0.24 * (z - 0.6);
    let far = 9;
    for (const [a, b, c, p, q, r] of stones(x)) {
      const o = listensAway(x - a, Y - b, z - c) - max(p, q, r); if (o > 0.12) { far = min(far, o); continue; }
      const m = noise(x * 5, y * 5, z * 4, 7), k = 0.05 * abs(sin(x * 12 + y * 7 + 5 * m)) + 0.04 * abs(sin(z * 14 + 6 * m));
      add((egg(x - a, Y - b, z - c, p, q, r) + k) * 0.7, k < 0.022 ? 1 : (a * 7.3 + b * 3 - floor(a * 7.3 + b * 3)) > 0.4 ? 0 : 4);
    }
    // Huts with a bowed roof of logs, a dark door and a few steps.
    for (const [a, b, c, turn, size] of homes(x)) {
      const o = listensAway(x - a, Y - b, z - c - 0.2) - 0.55 * size; if (o > 0.12) { far = min(far, o); continue; }
      const i = cos(turn), j = sin(turn), p = ((x - a) * i + (Y - b) * j) / size, q = ((Y - b) * i - (x - a) * j) / size, l = (z - c) / size, k = abs(p);
      if (listensAdd(max(k - 0.2, abs(q) - 0.16, l - 0.26, -l - 0.1) * size, 11) && q < -0.12 && k < 0.09 && l < 0.2) { paint(-1, 12); swell(-0.03); }
      const v = abs(q) * 0.62 + l * 0.78 - 0.36, t = q / 0.075;
      if (listensAdd(max(abs(v) - 0.035, k - 0.29, 0.1 - l, -q - 0.21) * size * 0.9, 10)) { if (abs(p / 0.145 - round(p / 0.145)) < 0.09) paint(-1, 11); swell(0.018 * (1 - 4 * (t - round(t)) ** 2)); }
      for (let m = 0; m < 2; m++) add(limb(p, q, l, -0.13, -0.26 - m * 0.075, 0.02 - m * 0.04, 0.13, -0.26 - m * 0.075, 0.02 - m * 0.04, 0.036) * size, 11);
    }
    if (wheel) {
      // The mill wheel, leaning back so that its spokes show.
      const a = x - wheel[0], b = (Y - wheel[1]) * 0.8 - (z - wheel[2]) * 0.6, c = (z - wheel[2]) * 0.8 + (Y - wheel[1]) * 0.6, r = hypot(a, c);
      if (hypot(r, b) > 0.45) far = min(far, hypot(r, b) - 0.35);
      else { const t = atan2(c, a) / (PI / 4), k = abs(t - round(t)) * r * (PI / 4); add(max(min(abs(r - 0.25) - 0.05, max(k - 0.03, r - 0.25)), abs(b) - 0.06) * 0.9, 11); }
    } else {
      // The stone bridge across the stream.
      const a = (x - 0.52 * h) * 0.9 + (Y - 0.2) * 0.44, b = (Y - 0.2) * 0.9 - (x - 0.52 * h) * 0.44, c = z - 0.86 - 0.12 * cos(min(1, abs(a) / 0.6) * PI * 0.5), d = max(abs(a) - 0.56, abs(b) - 0.11, abs(c) - 0.06);
      if (d < dist() && listensAdd(d * 0.85, 0) && (abs(b) > 0.08 || abs(a / 0.13 - round(a / 0.13)) < 0.1)) paint(-1, abs(b) > 0.08 ? 4 : 1);
    }
    for (const [a, b, c, r, l, m, kind] of woods(x)) {
      const o = listensAway(x - a, Y - b) - r, k = z - c;
      if (o > 0.1 || k > l + 0.12) { far = min(far, max(o, k - l)); continue; }
      const t = clamp(k / l), j = t * (kind ? 4 : 2.6) + 0.35 * sin(3 * atan2(Y - b, x - a) + a * 9);
      add(max(o + r * (kind ? 0.95 * t - 0.15 : 0.8 * t ** 3 + 0.5 * (1 - t) ** 3) - 0.05 * (0.5 - j + floor(j)), -k, k - l) * 0.7, m);
    }
    if (far < 9) add(max(far, 0.06) * 0.8, 8);
    let bush = 9, m = 8;
    if (z < 1.25) for (const [a, b, c, r, i] of low(x)) { const d = listensAway(x - a, y - b, (z - c) * 1.5) - r; if (d < bush) { bush = d; m = i; } }
    if (bush < dist() + 0.12) add((bush + 0.06 - (bush < 0.15 ? 0.1 * noise(x * 11, y * 11, z * 11, 6) + 0.05 * noise(x * 21, y * 21, z * 21, 2) : 0.15)) * 0.7, m);
    return max(dist(), e - 0.035);
  };
};
wide('kd540d24d', gladeScene, { step: 0.6 });

// --- Jelly Key: Artifact Series: Savanna --------------------------------------------------------------------------------
// Terraced hills seen from the air, a different one every time, with fields set between their ridges and a river winding among them.
// Three hills and a few low islands on Shift and Enter; six of them on the space bar, where the river falls over the front edge twice.

// Hills: x, y, half width, half depth, how square, height, number of terraces, seed.
const strataHills = (h, u) => u > 5 ? [
  [0.62 - h, 0.34, 0.66, 0.66, 2, 1.28, 4, 1], [0.7 - h, -0.42, 0.62, 0.44, 2, 0.98, 2, 2], [-0.6 * h, 0.74, 1.02, 0.94, 1.7, 1.28, 5, 3], [-0.73 * h, 0.0, 0.17, 0.13, 2, 0.74, 1, 4], [-0.53 * h, -0.42, 0.4, 0.24, 2, 0.84, 2, 5],
  [-0.68 * h, -0.86, 0.72, 0.2, 2, 0.74, 2, 6], [-0.36 * h, -0.3, 0.6, 0.6, 2.6, 1.28, 4, 7], [-0.13 * h, -0.36, 0.62, 0.5, 2.4, 1.2, 3, 8], [0.12 * h, -0.38, 0.8, 0.52, 2.6, 1.28, 4, 9],
  [-0.33 * h, 0.72, 0.44, 0.24, 2.4, 0.84, 2, 10], [-0.17 * h, 0.64, 0.42, 0.24, 2.4, 0.84, 2, 11], [0.03 * h, 0.58, 0.5, 0.28, 2.4, 0.88, 2, 12], [0.19 * h, 0.72, 0.36, 0.22, 2.4, 0.78, 1, 13],
  [0.6 * h, 0.44, 1.5, 1.34, 2.3, 1.28, 6, 14], [h - 0.52, -0.26, 0.5, 0.6, 3, 1.24, 3, 15],
] : [
  [0.66 - h, 0.32, 0.66, 0.66, 2, 1.28, 4, 1], [0.74 - h, -0.4, 0.62, 0.42, 2, 0.98, 2, 2], [0.16 * h, 0.76, 1.08, 1.1, 1.6, 1.28, 5, 3], [-0.2 * h, -0.14, 0.24, 0.2, 2.2, 0.8, 1, 4], [0.14 * h, -0.5, 0.46, 0.25, 2, 0.86, 2, 5],
  [-0.34 * h, -0.84, 0.72, 0.2, 2, 0.76, 2, 6], [h - 0.7, -0.4, 0.62, 0.6, 3, 1.28, 4, 7], [h - 0.36, 0.62, 0.4, 0.3, 2.4, 0.86, 2, 10], [0.34 * h, -0.92, 0.36, 0.12, 2, 0.68, 1, 16],
];

const strataScene = (h, u) => {
  const hills = strataHills(h, u), near = listensNear(h, hills, 1.55), wind = listensMap(h, (x, y) => 0.34 * (noise(x * 1.9, y * 1.9, 1, 5) - 0.5));
  // Where the river pours over the front edge.
  const falls = u > 5 ? [0.4 * h, 0.85 * h] : [-h + 0.12, 0.44 * h];
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.74, 0.12, 0, 1.32);
    if (e > 0.1) return e;
    // The hill this spot belongs to: f runs from 0 on its crown to 1 at the water's edge.
    let f = 9, own = hills[0];
    for (const t of near(x)) {
      const p = abs(x - t[0]) / t[2], q = abs(y - t[1]) / t[3]; if (p > 1.4 || q > 1.4) continue;
      const a = atan2(y - t[1], x - t[0]), o = (p ** t[4] + q ** t[4]) ** (1 / t[4]) * (1 + 0.09 * sin(3 * a + t[7] * 1.7)) + wind(x, y) / min(1.4, 0.6 + t[2]);
      if (o < f) { f = o; own = t; }
    }
    const n = own[6], j = clamp(f, 0, 0.999) ** 1.25 * n, i = floor(j), c = j - i, dry = f < 1, step = (own[5] - 0.62) / n;
    const top = dry ? own[5] - step * i - 0.05 * smooth(0.8, 1, c) : 0.55 - 0.03 * smooth(1, 1.12, f);
    add(smax(e, (z - top) * 0.55, 0.05), 3);
    if (z < 0.49) {
      // Bands of earth below, cut through where the river comes down.
      const fall = y < 0 && abs(y) > abs(along(x, h)) && falls.some((k) => abs(x - k + 0.1 * (z - 0.4)) < 0.17) && z > 0.3;
      paint(-1, fall ? 7 : z < 0.2 ? 0 : z < 0.34 ? 1 : z < 0.43 ? 2 : 4);
      if (!fall && (abs(z - 0.1) < 0.02 || abs(z - 0.28) < 0.015)) swell(-0.012);
      return dist();
    }
    if (dist() > 0.06) return dist();
    if (!dry) paint(-1, f < 1.06 ? 2 : 7);
    else if (z < top - 0.07) paint(-1, i & 1 ? 3 : 2);
    else {
      // Fields in a row along each terrace, pale paths between them; every third terrace is bare.
      const size = min(own[2], own[3]), a = atan2((y - own[1]) / own[3], (x - own[0]) / own[2]), r = (i + 0.5) / n * (own[2] + own[3]) * 0.5, many = i ? max(3, round(r * 6.283 / 0.42)) : min(3, 1 + round(size * 3)), k = a / (2 * PI) * many + own[7] * 0.37 + i * 0.4, m = abs(k - round(k)) * r * 6.283 / many;
      const bare = n > 3 && i % 3 === 1, rim = size / n;
      if (c * rim > 0.035 && (1 - c) * rim > 0.03 && (many < 2 || m > 0.03) && !bare) { paint(-1, noise(floor(k + 0.5) * 3.3, i * 2.7, own[7], 3) > 0.62 ? 6 : 5); swell(-0.015); }
      else paint(-1, bare && abs(c - 0.5) < 0.3 ? 3 : 4);
    }
    return dist();
  };
};
wide('kf3d8ccc8', strataScene, { step: 0.5 });

// --- Jelly Key: Eden reimagined: Butterscotch Planet -------------------------------------------------------------------------
// The crust of red rock runs all the way along. On the 3u bar a round observatory with an opal dome stands on the left, a rover drives
// out from under the ribs of an old tunnel on the right. The space bar has a drone and three rovers strung out along one canyon.

/** A solar rover on six wheels, nose to the left. */
const scotchRover = (x, y, z, turn) => {
  const c = cos(turn), k = sin(turn), p = x * c + y * k, q = y * c - x * k, r = z, o = hypot(p, q, r - 0.15);
  if (o > 0.6) { add(o - 0.45, 6); return; }
  const w = hypot(abs(p) < 0.105 ? p : abs(p) - 0.21, r - 0.08);
  add(hypot(max(abs(abs(q) - 0.17) - 0.03, 0), max(w - 0.07, 0)) - 0.025, 8);
  add(box(p, q, r - 0.18, 0.32, 0.14, 0.05, 0.03), 6);
  add(box(p + 0.22, q, r - 0.27, 0.09, 0.13, 0.06, 0.03), 6);
  if (listensAdd(box(p - 0.1, q, r - 0.28 + 0.1 * q, 0.22, 0.18, 0.025, 0.01), 7) && (abs(p - 0.1) < 0.025 || abs(p - 0.1) > 0.2 || abs(q) > 0.155)) paint(-1, 6);
  add(ball(p + 0.24, q + 0.06, r - 0.35, 0.055), 9);
};
/** A rotor: a ring with crossed blades. */
const scotchRotor = (x, y, z) => {
  const r = hypot(x, y);
  if (r > 0.4) { add(r - 0.3, 10); return; }
  add(ring(x, y, z, 0.13, 0.034), 10);
  add(max(min(abs(x + y), abs(x - y)) * 0.71 - 0.02, r - 0.13, abs(z) - 0.02), 8);
};

const scotchScene = (h, u) => {
  const space = u > 5;
  // Sunken floors: x, y, half width, half depth, how deep.
  const floors = space ? [[-0.75 * h, -0.02, 0.75, 0.34, 0.2], [-0.5 * h, -0.2, 1.3, 0.2, 0.16], [-0.3 * h, -0.1, 0.62, 0.4, 0.26], [-0.07 * h, 0.12, 0.85, 0.4, 0.42], [0.12 * h, -0.14, 0.7, 0.38, 0.26], [0.37 * h, -0.08, 0.85, 0.42, 0.26], [0.7 * h, -0.24, 1.3, 0.2, 0.16]]
    : [[-1.0, 0.03, 0.78, 0.68, 0.24], [1.35, 0, 1.4, 0.54, 0.27], [-2.2, -0.1, 0.5, 0.3, 0.12]];
  const rovers = space ? [[-0.3 * h, -0.14, 0.96, 0.25], [0.11 * h, -0.18, 0.96, 0.3], [0.36 * h, -0.14, 0.96, 0.15]] : [[0.72, -0.14, 0.96, 0.25]];
  const rotors = space ? [[-0.75 * h - 0.15, 0.0, 1.22], [-0.75 * h + 0.15, 0.08, 1.22], [0.36 * h + 0.44, 0.02, 1.28], [0.36 * h + 0.42, 0.3, 1.28]] : [];
  const hoops = space ? [] : [[0.66, -0.9, 0.9], [1.16, -0.9, 0.9], [1.62, -0.3, 0.9], [2.06, -0.9, 0.5]];
  // How deep the floor is at a spot, and how steep the rocks round it are: 0 on the plateau, 1 on the floor.
  const sunk = listensMap(h, (x, y) => { let d = 0; const n = 0.5 * (noise(x * 3, y * 3, 1, 4) - 0.5); for (const [a, b, p, q, k] of floors) d = max(d, k * smooth(1.18, 0.72, hypot((x - a) / p, (y - b) / q) + n)); return d; });
  // Ribs worn into the rock, running down to the floors.
  const ribs = listensMap(h, (x, y) => abs(sin(x * 4.4 + 9 * noise(x * 1.7, y * 1.3, 2, 8) + 1.6 * y)));
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.72, 0.14, 0.02, 1.26);
    add(e, 0);
    if (e > 0.12) return e - 0.03;
    const side = abs(along(x, h)) > abs(y), s = side ? y : x, seed = x + y > 0 && side ? 2 : y > 0 ? 4 : 6;
    // Streaks running down the walls.
    if (e < 0.04 && noise(s * 9 + 3 * noise(s * 2, z * 3, 1, 5), z * 1.6, seed, 9) > 0.55) paint(-1, 1);
    if (z < 0.55) return dist();
    const edge = 0.84 + 0.08 * sin(s * 4.2 + seed) + 0.14 * noise(s * 6, seed, 1, 6);
    if (z > edge || e < -0.12) {
      const rib = ribs(x, y), deep = sunk(x, y), chip = noise(x * 8, y * 8, z * 8, 3), flat = smooth(0.08, 0.15, deep);
      swell(0.035 * rib - 0.05 * chip + 0.02); paint(-1, rib * 0.7 + chip < 0.66 ? 3 : 2);
      carve((1.25 - deep + 0.1 * (rib * 0.6 + chip * 0.5) * (1 - flat) - 0.04 - z) * 0.7, 0.02);
      if (deep > 0.32) paint(-1, chip > 0.6 ? 5 : 3);
      else if (flat > 0.9 && z < 1.25 - deep + 0.03) paint(-1, min(abs(noise(x * 4, y * 4, 1, 9) - 0.5), abs(noise(x * 4 + 9, y * 4, 1, 9) - 0.5)) < 0.05 ? 5 : 4);
    }
    if (z < 0.8) return dist();
    for (const [a, b, c, t] of rovers) scotchRover(x - a, y - b, z - c, t);
    for (const [a, b, c] of rotors) scotchRotor(x - a, y - b, z - c);
    if (!space) {
      // The observatory: broken rings of dark wall, capped with pale stone, round the dome.
      const p = x + 1.0, q = y - 0.03, r = hypot(p, q), a = atan2(q, p);
      if (r > 0.85) add(r - 0.68, 8);
      else {
        const outer = max(abs(r - 0.54) - 0.075, z - 1.24), inner = max(abs(r - 0.36) - 0.045, z - 1.28, 0.2 - r * abs(sin((a + 0.5) * 1.5))), stub = max(abs(r - 0.45) - 0.05, z - 1.18, r * abs(sin((a - 0.6) * 1)) - 0.2);
        if (listensAdd(min(outer, inner, stub) * 0.9, 8) && z > 1.14) { paint(-1, 10); if (abs(a * 3.2 - round(a * 3.2)) < 0.07) paint(-1, 8); }
        add(max(r - 0.32, z - 1.06), 8);
        // Opal: blue, with green lights in it.
        if (listensAdd(egg(p, q, z - 1.1, 0.26, 0.26, 0.24), 7)) { const n = noise(x * 7, y * 7, z * 7, 5); if (n > 0.6) paint(-1, 9); else if (n < 0.36) paint(-1, 10); }
      }
      // What is left of the tunnel: hoops from one side of the canyon to the other.
      for (const [t, lo, hi] of hoops) {
        const o = hypot(y / 0.6, (z - 0.92) / 0.36), k = max(abs(o - 1) * 0.36 - 0.045, abs(x - t - 0.06 * y) - 0.065, lo * 0.6 - y, y - hi * 0.6);
        if (listensAdd(k * 0.8, 10) && abs(abs(x - t - 0.06 * y) - 0.0) < 0.02 && z > 1.1) paint(-1, 8);
      }
    }
    return dist();
  };
};
wide('k9b497b54', scotchScene, { step: 0.65 });

// --- Jelly Key: Pillow Craft ----------------------------------------------------------------------------------------------
// The long key is one long pillow lying down: a fat hump right of the middle, a slumped part on the left with a roll of cloth folded up
// in front of it, and every fold running to the point where that roll is tucked in. The ends are gathered at their seams.

wide('k12e3cb46', (h) => {
  const px = 0.16 * h, roll = [0.38 - h, -0.6, 0.44, 0.38, -0.55 * h, -0.6, 0.5, 0.38, -0.2 * h, -0.66, 0.46, 0.34, 0.12 * h, -0.8, 0.34, 0.14];
  return (x, y, z) => {
    begin();
    const far = box(x, y, z - 0.7, h + 0.06, 1.06, 0.84, 0.3);
    if (far > 0.25) return far - 0.05;
    const bend = 0.12 * (noise(x * 1.6, y * 1.6, z * 1.6, 9) - 0.5), ax = abs(x);
    // Stuffing: the slumped left, the hump, the right-hand end, all of one cloth.
    add(box(x, y - 0.02 - 0.12 * smooth(px, -0.4 * h, x), z - 0.4, h - 0.04, 0.94 - 0.12 * smooth(px, -0.4 * h, x), 0.4, 0.36) + bend, 0);
    melt(egg(x + 0.5 * h, y - 0.2, z - 0.55, 0.53 * h, 0.82, 0.52), 0.12, 0);
    melt(egg(x - 0.2 * h, y - 0.06, z - 0.66, 0.5 * h, 0.96, 0.76), 0.1, 0);
    melt(egg(x - 0.72 * h, y - 0.12, z - 0.62, 0.34 * h, 0.88, 0.66), 0.06, 0);
    if (dist() < 0.2) {
      // Folds fanning out from the tuck, and the two deep creases beside the hump.
      const p = x - px, q = (y + 0.76) * 0.75 + (z - 0.4) * 0.66, r = hypot(p, q), a = atan2(q, p);
      if (r < 1.7) swell(-0.055 * smooth(1.7, 0.5, r) * smooth(0.02, 0.2, r) * (0.5 + 0.5 * sin(a * 9 + 4 * bend * 8)));
      swell(-0.09 * smooth(0.2, 0, abs(p - 0.5 * q - 0.28 + bend)) * smooth(-0.1, 0.4, q) - 0.08 * smooth(0.18, 0, abs(x + 0.3 * h + 0.35 * y + bend)) * smooth(-0.5, 0.2, y));
      // Gathers along the short seams and the foot.
      const end = smooth(h - 0.55, h - 0.08, ax);
      if (end) swell(0.035 * end * sin(y * 19 + 5 * z + 6 * noise(y * 2, z * 2, x > 0 ? 3 : 8, 2)) - 0.02 * end);
      if (z < 0.5 && ax < h - 0.3) swell(0.02 * smooth(0.5, 0.1, z) * sin(x * 17 + 6 * noise(x * 2, 1, 4, 3)));
    }
    // The roll in front.
    const t = tube(x, y, z, roll) + 0.5 * bend + 0.02 * sin(x * 15 + y * 9) * smooth(-0.5 * h, -0.9 * h, x);
    carve(t - 0.05, 0.05);
    add(t, 0);
    // Tufts on the corners, the right-hand one at the back standing up.
    const cz = x > 0 && y > 0 ? 1.02 : y > 0 ? 0.7 : 0.18, cy = y > 0 ? y - 0.72 : y + 0.82;
    melt(egg(ax - h + 0.2, cy, z - cz, 0.21, 0.21, x > 0 && y > 0 ? 0.32 : 0.16), 0.24, 0);
    return max(dist(), -z, ax - h - 0.16);
  };
}, { step: 0.7 });

// --- 1of1Keycaps: Bonsai -----------------------------------------------------------------------------
// The long bases are heaps of pebbles, some of them stacked, with one tree of twisted wire gripping them. On 1.5u it stands right of the
// middle with its crown spread to both sides; on 1.75u it leans out from the left with one bough low over the stones.

const cairnScene = (h, u) => {
  const big = u > 1.6, stones = [];
  const lay = (x, y, z, a, c, m) => stones.push([x, y, z, a, c, m]);
  // Pebbles round the foot and over the top, no two alike; the pale ones lie in twos and threes.
  const pale = (x, y, z) => (noise(x * 2.1, y * 2.1, z * 2.1, 6) > 0.6 ? 1 : 0);
  const row = (x0, y0, x1, y1, z) => {
    const l = hypot(x1 - x0, y1 - y0);
    for (let t = 0, i = 0; t <= l + 0.01; i++) { const k = noise(i * 3.7, x0 * 5 + y0 * 9, z * 9, 4), r = 0.13 + 0.17 * k, x = lerp(x0, x1, t / l), y = lerp(y0, y1, t / l); lay(x, y, z + 0.12 * (noise(i * 2.3, y0 * 7, z * 5, 1) - 0.5), r, r * (0.56 + 0.2 * k), pale(x, y, z)); t += r * 1.5; }
  };
  const w = h - 0.22;
  row(-w, -0.78, w, -0.78, 0.17); row(-w, 0.78, w, 0.78, 0.17); row(-w, -0.5, -w, 0.5, 0.17); row(w, -0.5, w, 0.5, 0.17);
  row(-w + 0.08, -0.68, w - 0.08, -0.68, 0.42); row(-w + 0.06, -0.36, -w + 0.06, 0.6, 0.42); row(w - 0.06, -0.36, w - 0.06, 0.6, 0.42); row(-w, 0.7, w, 0.7, 0.42);
  for (let x = -w + 0.2, i = 0; x < w - 0.1; x += 0.27, i++) for (let y = -0.42 + 0.13 * (i & 1), j = 0; y < 0.62; y += 0.27, j++) {
    const a = x + 0.2 * (noise(i * 2.7, j * 3.1, 1, 5) - 0.5), b = y + 0.2 * (noise(i * 2.7, j * 3.1, 5, 5) - 0.5), k = noise(i * 3.3, j * 2.1, 8, 3), r = 0.13 + 0.14 * k;
    lay(a, b, 0.58 + 0.08 * k, r * 1.1, r * 0.55, pale(a, b, 0.6));
  }
  // Stacks of flat ones.
  for (const [x, y, n] of big ? [[-0.8 * h, -0.36, 3], [-0.24 * h, 0.5, 5], [0.68 * h, -0.3, 3], [0.42 * h, 0.44, 3]] : [[-0.6 * h, 0.36, 4], [0.74 * h, -0.42, 3]]) for (let i = 0; i < n; i++) lay(x + 0.04 * (i & 1), y - 0.03 * (i & 1), 0.62 + i * 0.13, 0.27 - 0.035 * i, 0.09, i === 1 ? 1 : 0);
  const near = listensNear(h, stones, 0.36);
  const o = big ? -0.34 * h : 0.12 * h;
  const wood = big ? [
    [o + 0.1, -0.5, 0.62, 0.17, o + 0.02, -0.28, 0.86, 0.17, o - 0.12, 0.02, 1.08, 0.14, o + 0.16, 0.16, 1.34, 0.12, o + 0.2, 0.3, 1.66, 0.08],
    [o + 0.06, -0.24, 0.9, 0.12, o + 0.46, -0.06, 1.0, 0.09, o + 0.84, 0.0, 1.16, 0.07, o + 1.1, 0.04, 1.24, 0.05], [o + 0.14, 0.14, 1.34, 0.08, o - 0.2, 0.18, 1.52, 0.06, o - 0.42, 0.2, 1.56, 0.05],
    [o + 0.04, -0.4, 0.74, 0.12, o - 0.06, -0.74, 0.56, 0.09, o - 0.12, -0.95, 0.24, 0.05], [o + 0.12, -0.42, 0.74, 0.12, o + 0.34, -0.72, 0.6, 0.08, o + 0.4, -0.93, 0.3, 0.05], [o + 0.14, -0.4, 0.74, 0.1, o + 0.6, -0.42, 0.76, 0.07, o + 0.76, -0.62, 0.66, 0.04], [o, -0.36, 0.76, 0.1, o - 0.4, -0.42, 0.72, 0.06, o - 0.56, -0.56, 0.6, 0.04],
  ] : [
    [o, -0.24, 0.62, 0.17, o + 0.08, -0.04, 0.94, 0.15, o + 0.02, 0.12, 1.24, 0.13, o - 0.06, 0.24, 1.6, 0.08],
    [o + 0.02, 0.06, 1.18, 0.09, o - 0.36, 0.1, 1.38, 0.07, o - 0.76, 0.06, 1.42, 0.05], [o + 0.04, 0.08, 1.24, 0.09, o + 0.36, 0.1, 1.44, 0.07, o + 0.74, 0.06, 1.44, 0.05],
    [o - 0.04, -0.2, 0.76, 0.12, o - 0.3, -0.56, 0.66, 0.08, o - 0.44, -0.9, 0.3, 0.05], [o + 0.04, -0.2, 0.76, 0.12, o + 0.12, -0.62, 0.64, 0.08, o + 0.1, -0.94, 0.26, 0.05], [o + 0.08, -0.14, 0.76, 0.11, o + 0.42, -0.46, 0.66, 0.07, o + 0.6, -0.72, 0.56, 0.04], [o - 0.06, -0.12, 0.76, 0.1, o - 0.46, -0.14, 0.7, 0.07, o - 0.78, -0.3, 0.64, 0.04],
  ];
  const leaves = big ? [[o + 0.2, 0.34, 1.76, 0.33], [o - 0.44, 0.2, 1.62, 0.28], [o + 0.56, 0.4, 1.7, 0.24], [o + 1.12, 0.06, 1.32, 0.32], [o + 0.82, 0.3, 1.24, 0.22]]
    : [[o - 0.8, 0.06, 1.44, 0.32], [o - 0.42, 0.36, 1.72, 0.28], [o + 0.1, 0.36, 1.76, 0.3], [o + 0.52, 0.2, 1.66, 0.25], [o + 0.8, 0.08, 1.48, 0.29]];
  // A ball round each piece of the tree, to skip it from afar.
  const hulls = wood.map((v) => { const n = v.length / 4, a = [0, 0, 0]; for (let i = 0; i < v.length; i += 4) for (let j = 0; j < 3; j++) a[j] += v[i + j] / n; let r = 0; for (let i = 0; i < v.length; i += 4) r = max(r, hypot(v[i] - a[0], v[i + 1] - a[1], v[i + 2] - a[2]) + v[i + 3]); return [...a, r + 0.02]; });
  return (x, y, z) => {
    begin();
    const e = long(x, y, z, h, 0.8, 0.26, 0, 0.62), d = max(e, 0) + 0.02;
    add(e, 0);
    if (z < 1.3 && e < 0.7) {
      let far = 9;
      for (const [a, b, c, r, s, m] of near(x)) {
        const k = listensAway(x - a, y - b, z - c) - r; if (k > 0.15) { far = min(far, k); continue; }
        if (listensAdd(egg(x - a, y - b, z - c, r, r, s) * 0.9, m) && dist() < 0.03) swell(0.006 * sin(hypot(x - a, y - b) * 60));
      }
      if (far < 9) add(max(far, 0.05), 0);
    } else add(max(z - 1.2, d - 0.3), 0);
    let bark = 9; for (let i = 0; i < wood.length; i++) { const [a, b, c, r] = hulls[i], o = listensAway(x - a, y - b, z - c) - r; if (o < bark) bark = min(bark, o > 0.15 ? o : tube(x, y, z, wood[i])); }
    add(bark < 0.1 ? bark - 0.018 * sin((x - y) * 16 + z * 26) : bark - 0.02, 2);
    let leaf = 9; for (const [a, b, c, r] of leaves) { const o = listensAway(x - a, y - b, z - c) - r * 1.1; if (o < leaf) leaf = min(leaf, o > 0.3 ? o : egg(x - a, y - b, z - c, r * 1.1, r, r * 0.76)); }
    add(leaf < 0.2 ? leaf + 0.13 * noise(x * 12, y * 12, z * 12, 5) - 0.09 : leaf - 0.09, 3);
    return max(dist(), -z);
  };
};
wide('ke2c87564', cairnScene, { step: 0.6 });
