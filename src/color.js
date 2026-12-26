// Colour ramps in OKLCH, so that every resin colour shades evenly: shadows
// drift towards violet and highlights towards warm yellow.

const { cbrt, hypot, atan2, cos, sin, PI, max, min, round } = Math;

const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export function hexToLch(hex) {
  const v = parseInt(hex.slice(1), 16);
  const r = toLinear((v >> 16) / 255), g = toLinear(((v >> 8) & 255) / 255), b = toLinear((v & 255) / 255);
  const l = cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, hypot(A, B), atan2(B, A)];
}

function lchToLinear(L, C, H) {
  const A = C * cos(H), B = C * sin(H);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** OKLCH to [r, g, b] bytes. Chroma is reduced until the colour fits sRGB. */
export function lchToRgb(L, C, H) {
  L = max(0, min(1, L));
  let rgb = lchToLinear(L, C, H);
  for (let i = 0; i < 14 && rgb.some((c) => c < -0.002 || c > 1.002); i++) {
    C *= 0.88;
    rgb = lchToLinear(L, C, H);
  }
  return rgb.map((c) => round(255 * toGamma(max(0, min(1, c)))));
}

export const rgbToHex = (rgb) => '#' + rgb.map((c) => c.toString(16).padStart(2, '0')).join('');

const turnTowards = (h, target, t) => {
  let d = target - h;
  while (d > PI) d -= 2 * PI;
  while (d < -PI) d += 2 * PI;
  return h + d * t;
};

export const LEVELS = 7;
export const BASE_LEVEL = 4;
const DARKEN = [0.36, 0.52, 0.69, 0.86, 1];
const VIOLET = (285 * PI) / 180;
const AMBER = (85 * PI) / 180;

const cache = new Map();

/** Seven shades from deep shadow to highlight. The input colour is level 4. */
export function ramp(hex, clear = false) {
  const key = hex + (clear ? 'c' : '');
  if (cache.has(key)) return cache.get(key);
  const [L, C, H] = hexToLch(hex);
  const out = [];
  for (let i = 0; i < LEVELS; i++) {
    if (i <= BASE_LEVEL) {
      const away = (BASE_LEVEL - i) / BASE_LEVEL;
      let k = DARKEN[i];
      k += (1 - k) * (0.26 * L * L + (clear ? 0.3 : 0));
      const tint = C < 0.04 ? 0.012 * away : 0;
      const chroma = C * (1 + (clear ? 0.35 : 0.08) * away) + tint;
      const hue = C < 0.006 ? VIOLET : turnTowards(H, VIOLET, 0.2 * away);
      out.push(lchToRgb(L * k, chroma, hue));
    } else {
      const up = i === 5 ? 0.22 : 0.58;
      const hue = C < 0.02 ? AMBER : turnTowards(H, AMBER, up * 0.2);
      out.push(lchToRgb(L + (0.99 - L) * up, C * (1 - up * 0.55), hue));
    }
  }
  cache.set(key, out);
  return out;
}

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
/** Part of the way from one colour to another. */
export const mix = (a, b, t) => { const q = channels(b); return `#${channels(a).map((v, i) => round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('')}`; };
