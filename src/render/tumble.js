// Geometry of a cap held in the hand and seen from any side, for shade.js.
//
// gbuffer.js measures the exact shape at every step of every ray. That is too
// slow to follow a drag, so here a coarse block of distances is worked out once
// per cap. Rays cross empty space on the block and only use the exact shape
// close to the surface, where the detail is. A `quick` view, for a cap on the
// move, also reads its shadows off the block.

import { begin, material } from './sdf.js';
import { viewOf } from '../caps/sizes.js';

const { abs, ceil, cos, floor, hypot, max, min, sin } = Math;

const CENTRE_Z = 0.54;                                 // the same framing as gbuffer.js
const LIGHT = (() => { const v = [-0.52, 0.62, 0.6]; const l = hypot(...v); return v.map((c) => c / l); })();

// --- the block of distances ---------------------------------------------------

const CELL = 0.06, SIDE = 1.68, LOW = -0.18, HIGH = 2.22, SKIP = 4;
const cells = (long) => ceil(long / CELL / SKIP) * SKIP + 1, NY = cells(2 * SIDE), NZ = cells(HIGH - LOW);

/** Sample a shape. Only cells near the surface are measured one by one. The block of a wide cap is longer from left to right. */
export function bake(map, half = 1) {
  const side = SIDE + half - 1, NX = cells(2 * side), d = new Float32Array(NX * NY * NZ);
  const at = (i, j, k) => (k * NY + j) * NX + i;
  const measure = (i, j, k) => map(i * CELL - side, j * CELL - SIDE, k * CELL + LOW);
  for (let k = 0; k < NZ; k += SKIP) for (let j = 0; j < NY; j += SKIP) for (let i = 0; i < NX; i += SKIP) d[at(i, j, k)] = measure(i, j, k);

  const c = new Float32Array(8);
  for (let k = 0; k < NZ - 1; k += SKIP) for (let j = 0; j < NY - 1; j += SKIP) for (let i = 0; i < NX - 1; i += SKIP) {
    let near = 9;
    for (let q = 0; q < 8; q++) { c[q] = d[at(i + (q & 1) * SKIP, j + ((q >> 1) & 1) * SKIP, k + (q >> 2) * SKIP)]; near = min(near, abs(c[q])); }
    const close = near < CELL * SKIP * 1.25;
    for (let r = 0; r <= SKIP; r++) for (let q = 0; q <= SKIP; q++) for (let p = 0; p <= SKIP; p++) {
      if (!(p % SKIP || q % SKIP || r % SKIP)) continue;
      const n = at(i + p, j + q, k + r);
      if (close) { d[n] ||= measure(i + p, j + q, k + r); continue; }
      const u = p / SKIP, v = q / SKIP, w = r / SKIP;
      d[n] ||= (1 - w) * ((1 - v) * (c[0] * (1 - u) + c[1] * u) + v * (c[2] * (1 - u) + c[3] * u))
        + w * ((1 - v) * (c[4] * (1 - u) + c[5] * u) + v * (c[6] * (1 - u) + c[7] * u));
    }
  }
  return { d, side, NX };
}

/** Distance at any point, blended from the eight samples round it. */
function look({ d, side, NX }, x, y, z) {
  const a = (x + side) / CELL, b = (y + SIDE) / CELL, c = (z - LOW) / CELL;
  const i = floor(a), j = floor(b), k = floor(c);
  if (i < 0 || j < 0 || k < 0 || i >= NX - 1 || j >= NY - 1 || k >= NZ - 1) return side === SIDE ? 0.2 : max(0.2, abs(x) - side, abs(y) - SIDE, z - HIGH);
  const u = a - i, v = b - j, w = c - k, n = (k * NY + j) * NX + i, m = n + NX * NY;
  const p = (d[n] * (1 - u) + d[n + 1] * u) * (1 - v) + (d[n + NX] * (1 - u) + d[n + NX + 1] * u) * v;
  const q = (d[m] * (1 - u) + d[m + 1] * u) * (1 - v) + (d[m + NX] * (1 - u) + d[m + NX + 1] * u) * v;
  return p * (1 - w) + q * w;
}

// --- one view -------------------------------------------------------------------

const PARTS = { hit: 1, mat: 1, normal: 3, pos: 3, depth: 1, ao: 1, sun: 1, thick: 1 };
const make = (n) => Object.fromEntries(Object.entries(PARTS).map(([name, w]) => [name, new (name === 'hit' || name === 'mat' ? Uint8Array : Float32Array)(n * w)]));

/**
 * Every `of`th row of the picture, starting at row `from`, packed together.
 * With `desk`, the cap stands on something and casts a shadow on it.
 * Materials from `inner` on are the hollow and the stem, where light bounces
 * about, and the slot in the stem, which stays dark so that the cross reads.
 */
export function rows({ map, step, inner = 99, half = 1 }, block, { size, yaw, elevation, from = 0, of = 1, quick = false, desk = false }) {
  const g = make(size * ceil((size - from) / of));
  g.depth.fill(-99);
  begin(); // a cap that names no material is all body, not whatever the cap before it ended on

  const ce = cos(elevation), se = sin(elevation), cy = cos(yaw), sy = sin(yaw);
  const C = [sy * ce, -cy * ce, se], R = [cy, sy, 0], U = [-sy * se, cy * se, ce];
  const L = [0, 1, 2].map((i) => R[i] * LIGHT[0] + U[i] * LIGHT[1] + C[i] * LIGHT[2]);
  // The desk shadow uses a higher sun so that it stays close to the cap.
  const G = (() => { const v = [L[0], L[1], L[2] + 1.1]; const l = hypot(...v); return v.map((c) => c / l); })();
  const HALF_VIEW = viewOf(half), REACH = 2.2 + HALF_VIEW - 1.58, side = SIDE + half - 1;
  const px = (2 * HALF_VIEW) / size, eps = min(px, 0.033) * 0.45;

  const FAR = quick ? 0.09 : 0.14, SHY = quick ? 0.05 : 0.06;   // when to trust the block, and by how much
  const near = quick ? (x, y, z) => look(block, x, y, z) : map;

  const sunlight = (x, y, z, dir = L) => {
    let t = quick ? 0.12 : 0.06, s = 1;
    for (let i = 0; i < 18 && t < 2.2; i++) {
      const X = x + dir[0] * t, Y = y + dir[1] * t, Z = z + dir[2] * t;
      if (abs(X) > side || abs(Y) > SIDE || Z > HIGH) break;   // out of the block, so nothing is left to cast a shadow
      const d = t < 0.2 ? near(X, Y, Z) : look(block, X, Y, Z);
      s = min(s, (7 * d) / t);
      if (s < 0.02) return 0;
      t += max(0.05, d * 0.9);
    }
    return s;
  };

  let k = 0;
  for (let j = from; j < size; j += of) {
    const v = HALF_VIEW - (j + 0.5) * px;
    for (let i = 0; i < size; i++, k++) {
      const u = (i + 0.5) * px - HALF_VIEW;
      const ox = R[0] * u + U[0] * v, oy = R[1] * u + U[1] * v, oz = CENTRE_Z + U[2] * v;

      let t = REACH, found = false, x = 0, y = 0, z = 0;
      for (let s = 0; s < 120 && t > -REACH; s++) {
        x = ox + C[0] * t; y = oy + C[1] * t; z = oz + C[2] * t;
        const rough = look(block, x, y, z);
        if (rough > FAR) { t -= (rough - SHY) * step; continue; }
        const d = map(x, y, z);
        if (d < 0.004) { found = true; break; }
        t -= max(d * step, 0.004);
      }
      if (!found) {
        if (!desk) continue;
        // Where does this ray meet the desk, and is that spot in shadow?
        const tg = -oz / C[2], gx = ox + C[0] * tg, gy = oy + C[1] * tg;
        if (hypot(max(0, abs(gx) - half + 1), gy) < 1.55 && sunlight(gx, gy, 0.01, G) < 0.3) g.hit[k] = 2;
        continue;
      }

      g.hit[k] = 1;
      g.mat[k] = material();
      g.depth[k] = t;
      g.pos[k * 3] = x; g.pos[k * 3 + 1] = y; g.pos[k * 3 + 2] = z;

      const a = map(x + eps, y - eps, z - eps), b = map(x - eps, y - eps, z + eps);
      const c = map(x - eps, y + eps, z - eps), e = map(x + eps, y + eps, z + eps);
      let nx = a - b - c + e, ny = -a - b + c + e, nz = -a + b - c + e;
      const l = hypot(nx, ny, nz) || 1;
      nx /= l; ny /= l; nz /= l;
      g.normal[k * 3] = nx * R[0] + ny * R[1];
      g.normal[k * 3 + 1] = nx * U[0] + ny * U[1] + nz * U[2];
      g.normal[k * 3 + 2] = nx * C[0] + ny * C[1] + nz * C[2];

      let occ = 0, w = 1;
      for (let s = 1; s <= 4; s++) {
        const h = 0.055 * s;
        occ += (h - near(x + nx * h, y + ny * h, z + nz * h)) * w;
        w *= 0.72;
      }
      g.ao[k] = max(0, min(1, 1 - occ * 2.7));
      g.sun[k] = sunlight(x + nx * 0.03, y + ny * 0.03, z + nz * 0.03);
      if (g.mat[k] >= inner) {
        const slot = g.mat[k] === inner + 2, bounce = g.mat[k] === inner ? 0.35 : 0.6;
        g.sun[k] = slot ? 0 : bounce + (1 - bounce) * g.sun[k];
        g.ao[k] = slot ? 0 : bounce + (1 - bounce) * g.ao[k];
      }

      let th = 0.08;
      while (th < 1.6 && look(block, x - C[0] * th, y - C[1] * th, z - C[2] * th) < 0) th += 0.12;
      g.thick[k] = th;
    }
  }
  return g;
}

/** Put the rows from each worker back in order, ready for shade(). */
export function weave(bands, size) {
  const g = make(size * size), of = bands.length;
  bands.forEach((band, from) => {
    for (const [name, w] of Object.entries(PARTS)) {
      const run = size * w;
      for (let r = 0, j = from; j < size; r++, j += of) g[name].set(band[name].subarray(r * run, (r + 1) * run), j * run);
    }
  });
  // A one-pixel gap inside the cap takes after its neighbour.
  for (let k = size; k < size * size - size; k++) {
    if (g.hit[k] === 1 || g.hit[k - 1] !== 1 || g.hit[k + 1] !== 1 || g.hit[k - size] !== 1 || g.hit[k + size] !== 1) continue;
    for (const [name, w] of Object.entries(PARTS)) g[name].copyWithin(k * w, (k - 1) * w, k * w);
  }
  return Object.assign(g, { size, light: LIGHT });
}
