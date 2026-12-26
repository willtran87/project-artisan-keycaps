// Small solid things made of flat faces, seen from any side: the switches in solidswitch.js and the
// cases in solidcase.js. The camera, the light and the shades are those of solidboard.js, so they look
// like they are from the same desk as the keyboards. No DOM in here.
//
// In millimetres: x to the right, y towards the back, z up.
//
// A material is { tones, finish, at, glass, key, sinks, shadow }:
//   tones   from `shades`                             finish  as for `glint`, or none for something dull
//   at      (x, y, z, n, t) => t, or [t, tones], for whatever is drawn on it
//   glass   how much of it you see, from 0 to 1. What is behind it shows through, and `at` may answer with a third number for that
//   key     the number of the key that a press on it presses       sinks   it goes down with that key
//   shadow  it is only a shadow on the desk

import { axes, lightFrom, shades } from './solidboard.js';
import { glint } from '../gear/boards/casework.js';

const { abs, ceil, cos, floor, hypot, max, min, round, sin, PI } = Math;
export { shades };

/** Points round a rectangle, anticlockwise from the front left. `r` rounds its corners off, or cuts them off with one `bend`. */
export function ringOf(x0, x1, y0, y1, r = 0, bends = 3) {
  if (!r) return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  if (bends === 1) return [[x0 + r, y0], [x1 - r, y0], [x1, y0 + r], [x1, y1 - r], [x1 - r, y1], [x0 + r, y1], [x0, y1 - r], [x0, y0 + r]];
  const out = [], turn = (cx, cy, from) => { for (let i = 0; i < bends; i++) { const a = from + ((i / (bends - 1)) * PI) / 2; out.push([cx + r * cos(a), cy + r * sin(a)]); } };
  turn(x0 + r, y0 + r, PI); turn(x1 - r, y0 + r, -PI / 2); turn(x1 - r, y1 - r, 0); turn(x0 + r, y1 - r, PI / 2);
  return out;
}
export const circleOf = (cx, cy, r, k = 14) => Array.from({ length: k }, (_, i) => { const a = ((i + 0.5) / k) * 2 * PI; return [cx + r * cos(a), cy + r * sin(a)]; });

export class Mesh {
  at = []; way = []; of = []; mats = [];
  /** How whatever is added next is moved, and back again for `at`: { to(p), from(p) }. */
  pose = null;
  mat(m) { this.mats.push({ ...m, pose: this.pose }); return this.mats.length - 1; }
  /** Four corners, anticlockwise seen from outside. */
  quad(a, b, c, d, id) {
    if (this.pose) [a, b, c, d] = [a, b, c, d].map(this.pose.to);
    const u = [0, 1, 2].map((i) => c[i] - a[i]), v = [0, 1, 2].map((i) => d[i] - b[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = hypot(...n);
    if (l < 1e-9) return;
    this.at.push(...a, ...b, ...c, ...d);
    this.way.push(...n.map((q) => q / l));
    this.of.push(id);
  }
  /** Walls from one ring up to the next: [ring, z] each, with the same number of points. `lid` and `foot` close it. */
  loft(bands, id, { lid = id, foot = null, inside = false } = {}) {
    for (let s = 0; s < bands.length - 1; s++) {
      const [a, za] = bands[s], [b, zb] = bands[s + 1];
      for (let i = 0; i < a.length; i++) { const j = (i + 1) % a.length, q = [[...a[i], za], [...a[j], za], [...b[j], zb], [...b[i], zb]]; this.quad(...(inside ? q.reverse() : q), id); }
    }
    if (lid !== null) this.flat(...bands.at(-1), lid);
    if (foot !== null) this.flat(...bands[0], foot, true);
  }
  /** A ring filled in, facing up, or down with `under`. */
  flat(ring, z, id, under = false) {
    const n = ring.length, O = [0, 1].map((q) => ring.reduce((s, p) => s + p[q], 0) / n);
    if (n === 4) { const q = ring.map((p) => [...p, z]); this.quad(...(under ? q.reverse() : q), id); return; }
    for (let i = 0; i < n; i++) { const a = [...ring[i], z], b = [...ring[(i + 1) % n], z], o = [...O, z]; if (under) this.quad(b, a, o, o, id); else this.quad(a, b, o, o, id); }
  }
  box(x0, x1, y0, y1, z0, z1, id, how) { this.loft([[ringOf(x0, x1, y0, y1), z0], [ringOf(x0, x1, y0, y1), z1]], id, { foot: id, ...how }); }
  pin(cx, cy, r, z0, z1, id, { tip = 0, k = 12, ...how } = {}) { const c = circleOf(cx, cy, r, k); this.loft([[c, z0], ...(tip ? [[c, z1 - tip], [circleOf(cx, cy, r - tip, k), z1]] : [[c, z1]])], id, { foot: id, ...how }); }
  /** Finished. `keys` is one for each that can be pressed, and `travel` how far they go. */
  done({ keys = [], travel = 0 } = {}) {
    const at = new Float32Array(this.at), low = [1e9, 1e9, 1e9], high = [-1e9, -1e9, -1e9];
    this.of.forEach((id, f) => { if (!this.mats[id].shadow) for (let q = 0; q < 12; q++) { const v = at[f * 12 + q], i = q % 3; low[i] = min(low[i], v); high[i] = max(high[i], v); } });
    return { at, way: new Float32Array(this.way), of: Uint16Array.from(this.of), count: this.of.length, mats: this.mats, keys, travel, low, high };
  }
}

/** The corners of the box round it, or round a keyboard. */
const cornersOf = ({ low, high, box }) => box ?? [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [0, 1, 2].map((q) => ((i >> q) & 1 ? high : low)[q]));

/** How big it can be in a picture `w` by `h` dots, seen from here, and where the middle of it goes. */
export function fitOf(solid, { yaw, elevation }, { w, h }, edge = 4) {
  const { R, U } = axes(yaw, elevation), xs = [], ys = [];
  for (const [x, y, z] of cornersOf(solid)) { xs.push(R[0] * x + R[1] * y); ys.push(U[0] * x + U[1] * y + U[2] * z); }
  const [x0, x1, y0, y1] = [min(...xs), max(...xs), min(...ys), max(...ys)], scale = min((w - 2 * edge) / (x1 - x0), (h - 2 * edge) / (y1 - y0));
  return { scale, x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
}

/**
 * Draw it. `view` is { yaw, elevation, scale, x, y }: dots to the millimetre, and where 0, 0, 0 goes. `down` is a
 * key being pressed. The answer has the picture, how near each dot is, and which key it shows, or -1.
 */
export function drawFacets(solid, w, h, view, down = -1) {
  const { yaw, elevation, scale, x: ox, y: oy } = view, { R, U, C } = axes(yaw, elevation), { at, way, of, count, mats, travel } = solid, n = w * h, from = lightFrom({ R, U, C }), [gx, gy, gz] = from.L;
  const depth = new Float32Array(n).fill(-1e9), who = new Int16Array(n).fill(-1), face = new Int32Array(n).fill(-1), rgba = new Uint8ClampedArray(n * 4);
  // Whoever turns it over holds it so that light falls on the underside.
  const lamp = 0.6 * max(0, min(1, 0.25 - elevation * 1.6)), sunk = (m) => (m.sinks && m.key === down ? travel : 0);
  const px = new Float32Array(4), py = new Float32Array(4), pd = new Float32Array(4);

  /** Every dot of a face, with how near it is there. */
  const fill = (f, dot) => {
    const sink = sunk(mats[of[f]]);
    for (let q = 0; q < 4; q++) { const m = f * 12 + q * 3, x = at[m], y = at[m + 1], z = at[m + 2] - sink; px[q] = ox + (R[0] * x + R[1] * y) * scale; py[q] = oy - (U[0] * x + U[1] * y + U[2] * z) * scale; pd[q] = C[0] * x + C[1] * y + C[2] * z; }
    for (const [b, c] of [[1, 2], [2, 3]]) {
      const bx = px[b] - px[0], by = py[b] - py[0], qx = px[c] - px[0], qy = py[c] - py[0], area = bx * qy - by * qx;
      if (abs(area) < 1e-6) continue;
      const x0 = max(0, ceil(min(px[0], px[b], px[c]) - 0.5)), x1 = min(w - 1, floor(max(px[0], px[b], px[c]) - 0.5)), y0 = max(0, ceil(min(py[0], py[b], py[c]) - 0.5)), y1 = min(h - 1, floor(max(py[0], py[b], py[c]) - 0.5));
      for (let j = y0; j <= y1; j++) {
        const sy = j + 0.5 - py[0];
        let inside = false;
        for (let i = x0; i <= x1; i++) {
          const sx = i + 0.5 - px[0], v = (sx * qy - sy * qx) / area, u = (sy * bx - sx * by) / area;
          // The second half leaves the line between them to the first, so that glass isn't twice as thick there.
          if (v < -1e-4 || u < (b === 2 ? 1e-4 : -1e-4) || u + v > 1.0001) { if (inside) break; continue; }
          inside = true;
          dot(j * w + i, pd[0] + v * (pd[b] - pd[0]) + u * (pd[c] - pd[0]));
        }
      }
    }
  };
  const seen = [], clear = [], dark = [];
  for (let f = 0; f < count; f++) {
    if (way[f * 3] * C[0] + way[f * 3 + 1] * C[1] + way[f * 3 + 2] * C[2] <= 1e-6) continue;
    (mats[of[f]].shadow ? dark : mats[of[f]].glass ? clear : seen).push(f);
  }
  for (const f of seen) fill(f, (k, d) => { if (d > depth[k]) { depth[k] = d; face[k] = f; } });

  const N = [0, 0, 0], P = [0, 0, 0];
  let tones, much;
  /** What a dot of a face looks like: its t, and leaves its `tones` and how `much` of it there is. This runs for every dot, so it makes no lists. */
  const look = (f, k, d) => {
    const m = mats[of[f]], a = ((k % w) + 0.5 - ox) / scale, b = (oy - floor(k / w) - 0.5) / scale;
    P[0] = R[0] * a + U[0] * b + C[0] * d; P[1] = R[1] * a + U[1] * b + C[1] * d; P[2] = U[2] * b + C[2] * d + sunk(m);
    N[0] = way[f * 3]; N[1] = way[f * 3 + 1]; N[2] = way[f * 3 + 2];
    tones = m.tones; much = m.glass;
    let t = 1.4 + 4.3 * max(0, (N[0] * gx + N[1] * gy + N[2] * gz) * (1 - lamp) + (N[0] * C[0] + N[1] * C[1] + N[2] * C[2]) * lamp * 0.8);
    if (m.finish) t = glint(m.finish, N, from, P[0] * 4, (P[1] + P[2]) * 4, t);
    if (!m.at) return t;
    const p = m.pose ? m.pose.from(P) : P;
    const own = m.at(p[0], p[1], p[2], N, t, from);
    if (typeof own === 'number') return own;
    tones = own[1] ?? tones; much = own[2] ?? much;
    return own[0];
  };
  const mix = (k, t) => {
    const s = max(0, min(24, round(t * 4))) * 3, o = k * 4, was = rgba[o + 3] / 255, all = much + was * (1 - much);
    for (let c = 0; c < 3; c++) rgba[o + c] = (tones[s + c] * much + rgba[o + c] * was * (1 - much)) / all;
    rgba[o + 3] = all * 255;
  };

  // Round the outside goes a dark line, and a thinner one where one thing stands in front of another.
  const behind = 1.6, bare = (j) => !mask[j], front = (j, d) => face[j] >= 0 && depth[j] > d + behind;
  const edged = (k) => { const x = k % w; return (x > 0 && bare(k - 1)) || (x < w - 1 && bare(k + 1)) || (k >= w && bare(k - w)) || (k + w < n && bare(k + w)); };
  const covered = (k, d) => { const x = k % w; return (x > 0 && front(k - 1, d)) || (x < w - 1 && front(k + 1, d)) || (k >= w && front(k - w, d)) || (k + w < n && front(k + w, d)); };
  const mask = new Uint8Array(n);
  for (let k = 0; k < n; k++) if (face[k] >= 0) mask[k] = 1;
  const panes = clear.map((f) => { let near = 0; for (let q = 0; q < 4; q++) near += at[f * 12 + q * 3] * C[0] + at[f * 12 + q * 3 + 1] * C[1] + at[f * 12 + q * 3 + 2] * C[2]; return [near, f]; }).sort((a, b) => a[0] - b[0]);
  for (const [, f] of panes) fill(f, (k, d) => { if (d > depth[k]) mask[k] = 1; });

  for (const f of dark) fill(f, (k) => { if (!mask[k]) rgba[k * 4 + 3] = 64; });
  for (let k = 0; k < n; k++) {
    if (face[k] < 0) continue;
    const m = mats[of[face[k]]];
    let t = look(face[k], k, depth[k]);
    if (!m.glow) { if (edged(k)) t = min(t, 0.5); else if (covered(k, depth[k])) t -= 1.1; }
    much = 1;
    mix(k, t);
    who[k] = m.key ?? -1;
  }
  for (const [, f] of panes) fill(f, (k, d) => {
    if (d <= depth[k]) return;
    const m = mats[of[f]];
    let t = look(f, k, d);
    if (edged(k)) { t = min(t, 1.2); much = 0.92; }
    mix(k, t);
    if (m.key !== undefined) who[k] = m.key;
  });
  return { w, h, rgba, depth, who };
}

/** The same picture with dots twice the size, which takes a quarter of the time. For something slow while it is on the move. */
export function drawHalved(solid, w, h, at, down) {
  const few = ceil(w / 2), p = drawFacets(solid, few, ceil(h / 2), { ...at, scale: at.scale / 2, x: at.x / 2, y: at.y / 2 }, down), dots = new Uint32Array(p.rgba.buffer), rgba = new Uint32Array(w * h), who = new Int16Array(w * h);
  for (let y = 0, k = 0; y < h; y++) for (let x = 0; x < w; x++, k++) { const from = (y >> 1) * few + (x >> 1); rgba[k] = dots[from]; who[k] = p.who[from]; }
  return { w, h, rgba: new Uint8ClampedArray(rgba.buffer), who };
}
