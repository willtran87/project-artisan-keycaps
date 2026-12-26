// Turns a sculpt into per-pixel geometry: what was hit, which way it faces, how
// lit it is and how thick it is. No colour is decided here, so one buffer can
// be reused for every colorway of the sculpt.

import { begin, material } from './sdf.js';
import { viewOf } from '../caps/sizes.js';

const { cos, sin, hypot, max, min } = Math;

export const DEFAULT_YAW = 0.3;
export const DEFAULT_ELEVATION = 1.04;

const CENTRE_Z = 0.54;

/** How many pixels wide a seated cap's picture is, if it is `size` high. It has the same room beside it as a 1u one. */
export const acrossOf = (half, size) => Math.round(size * (1 + (half - 1) / 1.58));

// Light is fixed relative to the camera: upper left, towards the viewer.
const LIGHT = (() => { const v = [-0.52, 0.62, 0.6]; const l = hypot(...v); return v.map((c) => c / l); })();

/**
 * The picture is `size` pixels square, and a wide cap is drawn smaller so that it fits. With `seated` everything
 * is drawn to the scale of the keys around it instead: the picture is `size` high, and `across` says how wide.
 */
export function renderGeometry(sculpt, size = 96, yaw = DEFAULT_YAW, elevation = DEFAULT_ELEVATION, seated = false) {
  const map = sculpt.map, { half = 1 } = sculpt;
  const HALF_VIEW = seated ? 1.58 : viewOf(half);          // world units from the centre to the top of the frame
  const across = seated ? acrossOf(half, size) : size, FAR = 2.7 + viewOf(half) - 1.58;
  begin(); // a cap that names no material is all body, not whatever the cap before it ended on
  const stride = sculpt.step ?? 0.85;
  const n = across * size;
  const g = {
    size, across,
    hit: new Uint8Array(n),          // 0 empty, 1 surface, 2 shadow on the desk
    mat: new Uint8Array(n),
    normal: new Float32Array(n * 3), // camera space
    pos: new Float32Array(n * 3),    // object space, so patterns stick to the cap
    depth: new Float32Array(n).fill(-99),
    ao: new Float32Array(n),
    sun: new Float32Array(n),
    thick: new Float32Array(n),
    light: LIGHT,
  };

  const ce = cos(elevation), se = sin(elevation), cy = cos(yaw), sy = sin(yaw);
  const C = [sy * ce, -cy * ce, se];   // towards the camera
  const R = [cy, sy, 0];               // screen right
  const U = [-sy * se, cy * se, ce];   // screen up
  const L = [0, 1, 2].map((i) => R[i] * LIGHT[0] + U[i] * LIGHT[1] + C[i] * LIGHT[2]);
  // The desk shadow uses a higher sun so that it stays close to the cap.
  const G = (() => { const v = [L[0], L[1], L[2] + 1.1]; const l = hypot(...v); return v.map((c) => c / l); })();
  const px = (2 * HALF_VIEW) / size;
  const eps = Math.min(px, 0.033) * 0.45, steps = half > 1 ? 160 : 90, aside = half - 1;

  const sunlight = (x, y, z, dir = L) => {
    let t = 0.06, s = 1;
    for (let i = 0; i < 18 && t < 2.2; i++) {
      const d = map(x + dir[0] * t, y + dir[1] * t, z + dir[2] * t);
      s = min(s, (7 * d) / t);
      if (s < 0.02) return 0;
      t += max(0.05, d * 0.9);
    }
    return s;
  };

  for (let j = 0; j < size; j++) {
    const v = HALF_VIEW - (j + 0.5) * px;
    for (let i = 0; i < across; i++) {
      const u = (i + 0.5 - across / 2) * px;
      const k = j * across + i;
      const ox = R[0] * u + U[0] * v, oy = R[1] * u + U[1] * v, oz = CENTRE_Z + U[2] * v;

      let t = FAR, found = false, x = 0, y = 0, z = 0;
      for (let s = 0; s < steps; s++) {
        x = ox + C[0] * t; y = oy + C[1] * t; z = oz + C[2] * t;
        const d = map(x, y, z);
        if (d < 0.004) { found = true; break; }
        t -= max(d * stride, 0.004);
        if (t < -FAR || z < -0.05) break;
      }

      if (!found) {
        // Where does this ray meet the desk, and is that spot in shadow?
        const tg = -oz / C[2];
        const gx = ox + C[0] * tg, gy = oy + C[1] * tg;
        if (hypot(max(0, Math.abs(gx) - aside), gy) < 1.55 && sunlight(gx, gy, 0.01, G) < 0.3) g.hit[k] = 2;
        continue;
      }

      map(x, y, z);
      g.hit[k] = 1;
      g.mat[k] = material();
      g.depth[k] = t;
      g.pos[k * 3] = x; g.pos[k * 3 + 1] = y; g.pos[k * 3 + 2] = z;

      // Normal from a tetrahedron of samples.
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
        occ += (h - map(x + nx * h, y + ny * h, z + nz * h)) * w;
        w *= 0.72;
      }
      g.ao[k] = max(0, min(1, 1 - occ * 2.7));

      const o = 0.03;
      g.sun[k] = sunlight(x + nx * o, y + ny * o, z + nz * o);

      let th = 0.08;
      while (th < 1.6 && map(x - C[0] * th, y - C[1] * th, z - C[2] * th) < 0) th += 0.12;
      g.thick[k] = th;
    }
  }

  // A one-pixel gap inside the cap takes after its neighbour.
  for (let k = across; k < n - across; k++) {
    if (g.hit[k] === 1 || g.hit[k - 1] !== 1 || g.hit[k + 1] !== 1 || g.hit[k - across] !== 1 || g.hit[k + across] !== 1) continue;
    for (const f of [g.hit, g.mat, g.depth, g.ao, g.sun, g.thick]) f[k] = f[k - 1];
    for (const f of [g.pos, g.normal]) f.copyWithin(k * 3, k * 3 - 3, k * 3);
  }
  return g;
}
