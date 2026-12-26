// Colours what tools/film.mjs baked for the opening film. Nothing here touches the
// page, so the same code can draw previews from the command line.

import { ramp } from '../render/color.js';

const { min, max, round, floor, sqrt, hypot } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);

/** Split film.bin, once it is unzipped, into sets and caps. */
export function openReel(buffer) {
  const size = new DataView(buffer).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)));
  let at = 4 + size;
  const take = (names, n) => Object.fromEntries(names.map((p) => { const plane = new Uint8Array(buffer, at, n); at += n; return [p, plane]; }));
  const sets = {}, caps = {};
  for (const [name, s] of Object.entries(head.sets)) {
    const frames = Object.fromEntries(s.frames.map((f) => [f.name, { ...f, mats: s.mats, colours: s.colours, lights: s.lights, ...take(s.planes, f.w * f.h) }]));
    sets[name] = { ...s, frames, first: frames[s.frames[0].name] };
  }
  for (const [name, c] of Object.entries(head.caps)) caps[name] = { ...c, facets: head.facets, views: Array.from({ length: c.frames }, () => take(head.capPlanes, c.size * c.size)) };
  return { sets, caps };
}

// Broad surfaces take a little dither. On small things it only looks like noise.
const GRAINY = new Set(['wood', 'wall', 'floor', 'table', 'velvet', 'stage', 'card', 'mat', 'stone', 'cushion']);

/** A light plane for a light that is off. */
const DARK = new Uint8Array(1 << 19);
/**
 * Colour a set, or a frame of one. `lights` gives each light [power, colour], and those
 * left out are off. `colours` changes materials, and `live` paints them: it maps a material
 * to a function of where on it a pixel is, which returns [r, g, b].
 * With `near`, only what stands in front of a cap is drawn. `see` is the part of the set to
 * paint, as [left, top, right, bottom]. `wave` adds a light of its own to each pixel under
 * the keys, as [power, r, g, b].
 */
export function paintSet(p, lights, out, { colours = {}, live = {}, near = false, amb = [0.1, '#8c93e6'], into = p.w, see, wave } = {}) {
  const names = p.mats, paints = names.map((m) => live[m]), grain = Float32Array.from(names, (m) => (GRAINY.has(m) ? 0.5 : 0.12)), planks = Uint8Array.from(names, (m) => m === 'wood' || m === 'table');
  const tones = new Float32Array(names.length * 21);
  names.forEach((m, i) => ramp(colours[m] ?? p.colours[m] ?? '#8c8a99').forEach((c, j) => tones.set(c, i * 21 + j * 3)));
  // Always four lights, so that the loop below has no loop in it.
  const lit = p.lights.filter((l) => lights[l]?.[0] > 0.004).map((l) => ({ plane: p[l], power: lights[l][0] / 255, tint: channels(lights[l][1]).map((c) => c / 255) }));
  while (lit.length < 4) lit.push({ plane: DARK, power: 0, tint: [0, 0, 0] });
  const [{ plane: A, power: pa, tint: ta }, { plane: B, power: pb, tint: tb }, { plane: C, power: pc, tint: tc }, { plane: D, power: pd, tint: td }] = lit;
  const [ar, ag, ab] = ta, [br, bg, bb] = tb, [cr, cg, cb] = tc, [dr, dg, db] = td, [zr, zg, zb] = channels(amb[1]).map((c) => c / 255), base = amb[0];
  const { mat, ao, edge, u, v: V, w } = p, front = near ? p.near : null, under = wave ? p.under : null, X = p.x ?? 0, Y = p.y ?? 0;
  const x0 = max(0, see ? see[0] - X : 0), x1 = min(w, see ? see[2] - X : w), y0 = max(0, see ? see[1] - Y : 0), y1 = min(p.h, see ? see[3] - Y : p.h);
  for (let y = y0; y < y1; y++) for (let x = x0, k = y * w + x0, o = ((y + Y) * into + x0 + X) * 4, row = ((y + Y) & 3) * 4; x < x1; x++, k++, o += 4) {
    const m = mat[k];
    if (!m || (front && !front[k])) continue;
    out[o + 3] = 255;
    if (paints[m]) { const c = paints[m](u[k], V[k], x + X, y + Y); out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; continue; }
    const shade = ao[k] / 255, z = base * (0.25 + 0.75 * shade), a = A[k] * pa, b = B[k] * pb, c = C[k] * pc, d = D[k] * pd;
    let all = z + a + b + c + d, r = z * zr + a * ar + b * br + c * cr + d * dr, g = z * zg + a * ag + b * bg + c * cg + d * dg, l = z * zb + a * ab + b * bb + c * cb + d * db;
    if (under && under[k]) { const q = wave(u[k], under[k] / 255, edge[k]); if (q) { all += q[0]; r += (q[0] * q[1]) / 255; g += (q[0] * q[2]) / 255; l += (q[0] * q[3]) / 255; } }
    all *= 0.55 + 0.45 * shade;
    let s = 0.7 + sqrt(all) * 4.3 + (edge[k] - 128) / 40 + BAYER[row + ((x + X) & 3)] * grain[m];
    if (planks[m]) s += V[k] ? -1 : (u[k] / 255 - 0.5) * 0.9;
    // What the light does not reach goes darker than the darkest shade.
    const i = m * 21 + (s < 0 ? 0 : s >= 6 ? 6 : s | 0) * 3, most = (r > g ? (r > l ? r : l) : g > l ? g : l) || 1, dim = all >= 0.147 ? 1 : max(0.12, ((all * 37.5 + 0.5) | 0) / 6) / 16;
    const e = dim === 1 ? 0.0625 : dim;
    out[o] = tones[i] * ((r / most * 16 + 0.5) | 0) * e; out[o + 1] = tones[i + 1] * ((g / most * 16 + 0.5) | 0) * e; out[o + 2] = tones[i + 2] * ((l / most * 16 + 0.5) | 0) * e;
  }
  return out;
}

const unit = (v) => { const l = hypot(...v) || 1; return v.map((c) => c / l); };

/**
 * Colour one view of a cap. Directions are as you see them: x right, y up, z towards you.
 * light   [x, y, z, power, colour]        rim   the same, for a light behind it
 * full    how far it has been poured, 0 to 1. `skin` is the colour of the surface of the liquid
 * mould   colour of what has not been poured yet, or nothing at all
 * shine   how strong its highlights are
 */
export function paintCap(cap, view, out, { light = [-0.5, 0.62, 0.6, 1, '#ffffff'], rim, amb = 0.24, tint = '#b9a9ee', full = 1, skin = '#ffffff', mould, shine = 1, wobble = 0, flash = 0 } = {}) {
  const p = cap.views[clamp(view, 0, cap.views.length - 1)], n = cap.size * cap.size, facets = cap.facets, ramps = cap.hexes.map((hex) => ramp(hex));
  const L = unit(light.slice(0, 3)), H = unit([L[0], L[1], L[2] + 1]), power = light[3], warm = channels(light[4]).map((c) => c / 255), cool = channels(tint).map((c) => c / 255);
  const B = rim && unit(rim.slice(0, 3)), back = rim && channels(rim[4]), top = channels(skin), empty = mould && ramp(mould), level = full * 235 - 6;
  out.fill(0);
  for (let k = 0; k < n; k++) {
    const t = p.tone[k];
    if (!t) continue;
    const o = k * 4, x = k % cap.size, y = floor(k / cap.size);
    const nx = p.nx[k] / facets - 1, ny = p.ny[k] / facets - 1, nz = sqrt(max(0, 1 - nx * nx - ny * ny)), ao = p.ao[k] / 16;
    const surface = level + (full < 1 ? Math.sin(x * 0.16 + wobble * 7) * 3 + Math.sin(x * 0.07 - wobble * 5) * 2 : 0);
    const poured = full >= 1 || p.high[k] < surface;
    if (t === 255) {                                     // its outline
      if (!poured && !empty) continue;
      const edge = rim ? min(1, rim[3]) * 0.5 : 0;
      out[o] = 10 + back?.[0] * edge * 0.3 || 10; out[o + 1] = 6 + back?.[1] * edge * 0.3 || 6; out[o + 2] = 18 + back?.[2] * edge * 0.3 || 18; out[o + 3] = 255;
      continue;
    }
    if (!poured) {
      if (!empty) continue;
      const c = empty[clamp(round(0.4 + max(0, nx * L[0] + ny * L[1] + nz * L[2]) * 1.6 * power + BAYER[(y & 3) * 4 + (x & 3)] * 0.3 - (1 - ao)), 0, 3)];
      out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; out[o + 3] = 255;
      continue;
    }
    if (full < 1 && p.high[k] > surface - 7) { const f = p.high[k] > surface - 3 ? 1 : 0.6, c = ramps[t - 1][6]; out[o] = c[0] + (top[0] - c[0]) * f; out[o + 1] = c[1] + (top[1] - c[1]) * f; out[o + 2] = c[2] + (top[2] - c[2]) * f; out[o + 3] = 255; continue; }
    const face = max(0, nx * L[0] + ny * L[1] + nz * L[2]), lit = face * (0.35 + (0.65 * p.sun[k]) / 8) * power, a = amb * (0.4 + 0.6 * ao), all = a + lit;
    let s = 0.4 + sqrt(all) * 4.1 - (1 - ao) * 1.7 + BAYER[(y & 3) * 4 + (x & 3)] * 0.22 + flash;
    const spec = max(0, nx * H[0] + ny * H[1] + nz * H[2]);
    if (power * shine > 0.2) { if (spec > 0.983) s = max(s, 6); else if (spec > 0.95) s = max(s + 0.9 * shine, 4.6); }
    const c = ramps[t - 1][clamp(round(s), 0, 6)], dim = min(1, max(0.1, round((all / 0.2) * 6) / 6)), mix = lit / all;
    for (let i = 0; i < 3; i++) out[o + i] = c[i] * (round((cool[i] + (warm[i] - cool[i]) * mix) * 16) / 16) * dim;
    if (B) {                                             // light from behind catches whatever turns away
      const r = max(0, nx * B[0] + ny * B[1] + nz * B[2]) * (1 - nz) * rim[3] * (0.4 + 0.6 * ao), q = round(min(1, r * 2.6) * 4) / 4;
      if (q) for (let i = 0; i < 3; i++) out[o + i] = min(255, out[o + i] * (1 - q * 0.6) + back[i] * q);
    }
    out[o + 3] = 255;
  }
  return out;
}
