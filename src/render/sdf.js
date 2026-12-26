// Signed distance toolkit for keycap sculpts.
//
// Space: x = right, y = away from the typist, z = up out of the keyboard.
// A 1u cap has a base half-width of 1 and its top face sits near z = 1.05.
//
// A sculpt is a function that calls begin(), then add/melt/carve/paint. The
// running distance and material live in module state so that the hot loop
// (hundreds of thousands of calls per cap) never allocates.

const { abs, min, max, hypot, sqrt, sign, atan2, floor, PI } = Math;

let D = 1e9;
let M = 0;

export const begin = () => { D = 1e9; M = 0; };
export const dist = () => D;
export const material = () => M;

/** Hard union. */
export const add = (d, m) => { if (d < D) { D = d; M = m; } };

/** Smooth union: shapes flow into each other over radius k. */
export const melt = (d, k, m) => {
  const h = max(k - abs(D - d), 0) / k;
  if (d < D) M = m;
  D = min(D, d) - h * h * k * 0.25;
};

/** Smooth subtraction. If m is given, the cut surface takes that material. */
export const carve = (d, k, m) => {
  const b = -d;
  const h = max(k - abs(D - b), 0) / k;
  if (m !== undefined && b > D - k * 0.35) M = m;
  D = max(D, b) + h * h * k * 0.25;
};

/** Recolour whatever surface lies inside the volume, without changing shape. */
export const paint = (d, m) => { if (d < 0) M = m; };

/** Push the surface outwards by h (inwards if negative). */
export const swell = (h) => { D -= h; };

// --- scalar helpers -------------------------------------------------------

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * 0.25; };
export const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25; };

// --- 3D primitives --------------------------------------------------------

export const ball = (x, y, z, r) => hypot(x, y, z) - r;

export const egg = (x, y, z, a, b, c) => {
  const k0 = hypot(x / a, y / b, z / c);
  if (k0 < 1e-4) return -min(a, b, c);
  const k1 = hypot(x / (a * a), y / (b * b), z / (c * c));
  return (k0 * (k0 - 1)) / k1;
};

export const box = (x, y, z, a, b, c, r = 0) => {
  const qx = abs(x) - a + r, qy = abs(y) - b + r, qz = abs(z) - c + r;
  return hypot(max(qx, 0), max(qy, 0), max(qz, 0)) + min(max(qx, qy, qz), 0) - r;
};

/** Capsule from a to b whose radius goes from r1 to r2. */
export const limb = (x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const px = x - ax, py = y - ay, pz = z - az;
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  const t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz));
  return hypot(px - dx * t, py - dy * t, pz - dz * t) - lerp(r1, r2, t);
};

/** Ring lying in the xy plane. */
export const ring = (x, y, z, R, r) => hypot(hypot(x, y) - R, z) - r;

// --- 2D shapes, used on the top face --------------------------------------

export const disc = (x, y, a, b = a) => {
  const k0 = hypot(x / a, y / b);
  if (k0 < 1e-4) return -min(a, b);
  return (k0 * (k0 - 1)) / hypot(x / (a * a), y / (b * b));
};

export const rect = (x, y, a, b, r = 0) => {
  const qx = abs(x) - a + r, qy = abs(y) - b + r;
  return hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r;
};

export const line = (x, y, ax, ay, bx, by, r) => {
  const px = x - ax, py = y - ay, dx = bx - ax, dy = by - ay;
  const t = clamp((px * dx + py * dy) / (dx * dx + dy * dy));
  return hypot(px - dx * t, py - dy * t) - r;
};

/** Closed polygon, points as a flat [x0, y0, x1, y1, ...] array. */
export const poly = (x, y, v) => {
  const n = v.length;
  let d = 1e9, s = 1;
  for (let i = 0, j = n - 2; i < n; j = i, i += 2) {
    const ex = v[j] - v[i], ey = v[j + 1] - v[i + 1];
    const wx = x - v[i], wy = y - v[i + 1];
    const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey));
    const bx = wx - ex * t, by = wy - ey * t;
    d = min(d, bx * bx + by * by);
    const c1 = y >= v[i + 1], c2 = y < v[j + 1], c3 = ex * wy > ey * wx;
    if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s;
  }
  return s * sqrt(d);
};

/** Turn a 2D shape on the top face into a cutter that reaches down to z0. */
export const down = (d2, z, z0) => max(d2, z0 - z);

/** Slab of a 2D shape between z0 and z1, with softened edges. */
export const slab = (d2, z, z0, z1, k = 0.04) => smax(d2, max(z0 - z, z - z1), k);

// --- the keycap itself ----------------------------------------------------

export const TOP = 1.05;

/**
 * Sculpted-profile 1u cap. `top` is the half-width of the top face, `soft` the
 * edge rounding, `dish` the depth of the finger scoop.
 */
export const cap = (x, y, z, top = 0.7, soft = 0.1, dish = 0.05, h = TOP) => {
  const t = clamp(z / h);
  const w = 1 + (top - 1) * t;
  const r = 0.1 + soft * 0.6;
  const qx = abs(x) - w + r, qy = abs(y - 0.04 * t) - w + r;
  const side = (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r) * 0.955;
  const s = min(1, abs(x) / top);
  const roof = z - (h - dish * (1 - s * s));
  return smax(smax(side, roof, soft * 1.6 + 0.02), -z, 0.04);
};

/** Unrolled surface coordinates: walk from the top face down over the skirt. */
export const unrollX = (x, z) => x + sign(x) * max(0, TOP - z);
export const unrollY = (y, z) => y + sign(y) * max(0, TOP - z);

/** Overlapping scales or feathers. Returns 0..1, highest at each lower lip. */
export const scales = (u, v, w, h) => {
  const row = floor(v / h);
  const fv = v / h - row;
  let fu = u / w + (row & 1) * 0.5;
  fu = (fu - floor(fu) - 0.5) * 2;
  const lip = fv - 0.42 * fu * fu;
  return lip < 0 ? 0.72 + lip * 0.8 : 1 - lip * 0.85;
};

/** A tube through a list of points, given as a flat [x, y, z, radius, ...] array. */
export const tube = (x, y, z, v) => {
  let d = 1e9;
  for (let i = 0; i < v.length - 4; i += 4) {
    d = min(d, limb(x, y, z, v[i], v[i + 1], v[i + 2], v[i + 4], v[i + 5], v[i + 6], v[i + 3], v[i + 7]));
  }
  return d;
};

/** A tube rolled into a flat spiral. p and q lie in its plane, n sticks out of it. */
export const coil = (p, q, n, R, turns, thick, phase = 0) => {
  const pitch = R / turns;
  let a = atan2(q, p) / (2 * PI) + phase;
  a -= floor(a);
  const r = hypot(p, q);
  let k = floor(r / pitch - a + 0.5);
  if (k + a > turns) k = floor(turns - a);
  if (k < 0) k = 0;
  return hypot(r - (k + a) * pitch, n) - thick;
};
