// Paints a colorway onto a geometry buffer.
//
// A colorway maps material names to a finish. A finish is a hex colour, or:
//   c      one colour or a list of them
//   mix    how a list is combined: marble | fade | split | spots | bands
//   axis   for fade and bands: x | y | z
//   scale  pattern size, default 1
//   clear  0..1, translucent resin
//   metal  true for a polished metal look
//   satin  true for metal that is bead-blasted and anodised: the same light, but softer
//   matte  true to drop the glossy highlight
//   flake  hex colour of glitter; `density` 0..1
//   glow   hex colour emitted in the dark
//
// A colorway can also name hand-painted artwork from art.js in `art`.

import { ramp, LEVELS } from './color.js';
import { hash, noise } from './noise.js';
import { ART } from '../caps/art/art.js';

const { floor, max, min, hypot } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);

/** Which of `count` colours this spot gets. `dither` softens the boundaries. */
function pick(f, count, x, y, z, seed, dither) {
  if (count === 1) return 0;
  const k = f.scale ?? 1;
  switch (f.mix) {
    case 'split':
      return x + (noise(x * 3, y * 3, z * 3, seed) - 0.5) * 0.06 < 0 ? 0 : 1;
    case 'fade': {
      const p = f.axis === 'x' ? (x + 1) / 2 : f.axis === 'y' ? (y + 0.9) / 1.8 : z / 1.25;
      return clamp(floor(p * count + dither * 0.95), 0, count - 1);
    }
    case 'bands': {
      const p = f.axis === 'x' ? x : f.axis === 'z' ? z : y;
      const w = p * 3 * k + (noise(x * 2, y * 2, z * 2, seed) - 0.5) * 0.7;
      return ((floor(w) % count) + count) % count;
    }
    case 'spots': {
      const n = noise(x * 4.2 * k + 9, y * 4.2 * k, z * 4.2 * k, seed);
      return n > 0.68 ? 1 + (floor(n * 97) % (count - 1)) : 0;
    }
    default: { // marble
      const wx = noise(x * 1.7 * k, y * 1.7 * k, z * 1.7 * k, seed) * 2.4;
      const wy = noise(x * 1.7 * k + 5, y * 1.7 * k + 3, z * 1.7 * k, seed + 1) * 2.4;
      const n = noise(x * 1.5 * k + wx, y * 1.5 * k + wy, z * 1.5 * k, seed + 2);
      return clamp(floor((n - 0.22) / 0.56 * count + dither * 0.22), 0, count - 1);
    }
  }
}

const normalise = (f) => {
  const o = typeof f === 'string' ? { c: [f] } : { ...f, c: [].concat(f.c) };
  o.ramps = o.c.map((h) => ramp(h, !!o.clear));
  if (o.flake) o.flakeRamp = ramp(o.flake);
  if (o.glow) o.glowRamp = ramp(o.glow);
  return o;
};

/** Follow a sculpt's fallbacks until a material has a finish. */
function resolve(sculpt, colorway) {
  return sculpt.mats.map((name) => {
    let m = name;
    while (colorway.finish[m] === undefined && sculpt.fallback?.[m]) m = sculpt.fallback[m];
    const f = colorway.finish[m] ?? sculpt.defaults?.[name] ?? colorway.finish.body;
    return normalise(f);
  });
}

/** Returns RGBA bytes, as wide and high as the buffer: size x size, unless it is of a wide cap on its key. */
export function shade(g, sculpt, colorway, { dark = false } = {}) {
  const { size, across = size, hit, normal, pos, depth, light } = g;
  const out = new Uint8ClampedArray(across * size * 4);
  const finishes = resolve(sculpt, colorway);
  const seed = colorway.seed ?? 1;
  const art = ART[colorway.art];
  const paints = art && Object.fromEntries(Object.entries(art.paints).map(([name, f]) => [name, normalise(f)]));
  const hv = (() => { const v = [light[0], light[1], light[2] + 1]; const l = hypot(...v); return v.map((c) => c / l); })();

  const level = new Float32Array(across * size);
  const chosen = new Array(across * size);

  for (let j = 0; j < size; j++) {
    for (let i = 0; i < across; i++) {
      const k = j * across + i;
      if (hit[k] !== 1) continue;
      const d = BAYER[(j & 3) * 4 + (i & 3)];
      const nx = normal[k * 3], ny = normal[k * 3 + 1], nz = normal[k * 3 + 2];
      const x = pos[k * 3], y = pos[k * 3 + 1], z = pos[k * 3 + 2];
      const f = paints?.[art.mark(x, y, z, sculpt.mats[g.mat[k]])] ?? finishes[g.mat[k]];

      const ndl = nx * light[0] + ny * light[1] + nz * light[2];
      const lit = max(0, ndl) * (0.25 + 0.75 * g.sun[k]);
      const ndh = max(0, nx * hv[0] + ny * hv[1] + nz * hv[2]);

      let r = f.ramps[pick(f, f.ramps.length, x, y, z, seed, d)];
      let s;

      if (f.metal) {
        // Fake a studio reflection: bright sky, dark horizon line, dim floor.
        const up = ny * 0.85 - nx * 0.45;
        const sky = clamp((up - 0.12) / 0.55, 0, 1);
        const horizon = Math.exp(-(((up - 0.06) / 0.13) ** 2));
        s = 2.5 + sky * 2.9 - horizon * 1.7 + min(0, up) * 1.4 + lit * 0.7 - (1 - g.ao[k]) * 1.8;
        if (f.satin) s = 3.2 + (s - 3.2) * 0.5 + (ndh > 0.97 ? 0.7 : 0);
        else if (ndh > 0.97) s = 6;
      } else {
        s = 1.0 + lit * 3.45 + max(0, ny) * 0.25;
        s -= (1 - g.ao[k]) * 2.7;
        if (f.clear) {
          // Light leaks through thin areas and pools on the side away from the sun.
          const thin = Math.exp(-g.thick[k] * 1.5);
          s += f.clear * (thin * 2.6 + max(0, -ndl) * 1.6 + max(0, 0.75 - z) * 1.7 + 0.2);
        }
        if (!f.matte) {
          if (ndh > 0.985) s = max(s, 6);
          else if (ndh > 0.955) s = max(s + 0.8, 5);
        }
      }

      if (f.flake) {
        const q = 24;
        const h = hash(floor(x * q), floor(y * q), floor(z * q), seed + 7);
        const share = h / (f.density ?? 0.12);
        // Most flakes only catch a little light; a few flash.
        if (share < 0.3) { r = f.flakeRamp; s = 4 + lit * 1.5; }
        else if (share < 1) s += share < 0.65 ? 1.1 : -0.8;
      }

      if (dark) {
        if (f.glow) { r = f.glowRamp; s = 0.9 + g.ao[k] * 2.2 + nz * 1.9; }
        else s = max(0, s * 0.3 - 0.4);
      }

      level[k] = s + d * 0.22;
      chosen[k] = r;
    }
  }

  const put = (k, rgb, a = 255) => {
    out[k * 4] = rgb[0]; out[k * 4 + 1] = rgb[1]; out[k * 4 + 2] = rgb[2]; out[k * 4 + 3] = a;
  };
  const at = (i, j) => (i < 0 || j < 0 || i >= across || j >= size ? -1 : j * across + i);

  for (let j = 0; j < size; j++) {
    for (let i = 0; i < across; i++) {
      const k = j * across + i;
      const around = [at(i - 1, j), at(i + 1, j), at(i, j - 1), at(i, j + 1)];

      if (hit[k] === 1) {
        let s = level[k];
        // Crease line where something nearer overlaps this pixel.
        for (const q of around) if (q >= 0 && hit[q] === 1 && depth[q] - depth[k] > 0.13) { s = min(s - 1.4, 1.6); break; }
        // Catch the light along edges that turn away towards the shadow side.
        const q = at(i + 1, j + 1);
        if (!dark && q >= 0 && hit[q] === 1 && Math.abs(depth[q] - depth[k]) < 0.1) {
          const turn = (normal[k * 3 + 1] - normal[q * 3 + 1]) * light[1] + (normal[k * 3] - normal[q * 3]) * light[0];
          if (turn > 0.24 && level[k] > 2.6) s += 0.9;
        }
        put(k, chosen[k][clamp(Math.round(s), 0, LEVELS - 1)]);
        continue;
      }

      // Outline: the darkest shade of whatever it surrounds.
      const n = around.find((q) => q >= 0 && hit[q] === 1);
      if (n !== undefined) {
        const c = chosen[n][0];
        put(k, dark ? [c[0] * 0.4, c[1] * 0.4, c[2] * 0.4] : [c[0] * 0.62, c[1] * 0.6, c[2] * 0.68]);
      } else if (hit[k] === 2 && !dark) {
        put(k, [14, 10, 26], 96);
      }
    }
  }
  return out;
}
