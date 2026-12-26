// Painted artwork for the sculpts in models60.js and models61.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, poly } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, cos, atan2, floor, round, PI } = Math;

// Faces tilt back towards the camera. V runs up them and N out of them, as in models2.js.
const C = cos(0.7), S = sin(0.7);

const V = (y, z) => y * C + (z - 0.6) * S, N = (y, z) => (z - 0.6) * C - y * S;

/** A stroke through a list of points: x, y, x, y, … */
const stroke = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

/** Artwork drawn on the sloping face: draw(x, v, |x|, material) names the paint. */
const face = (paints, draw, from = 0) => ({ paints, mark(x, y, z, m) { return N(y, z) > from ? draw(x, V(y, z), abs(x), m, x, y, z) : undefined; } });

/** Where a point lies on whichever side of the cap it belongs to: [along, up]. */
const flat = (x, y, z) => (z > 0.95 ? [x, y] : abs(x) > abs(y) ? [y + 5 * (x > 0 ? 1 : -1), z] : [x, z - 9]);

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// --- Latrialum's resins. u and w run from -1 to 1 across the clear top and carry on down the sides.
const glacialMatte = (paints) => Object.fromEntries(Object.entries(paints).map(([k, f]) => [k, typeof f === 'string' ? { c: f, matte: true } : { matte: true, ...f }]));
const glacialSheet = (paints, draw, tall = false) => ({ paints: glacialMatte(paints), mark(x, y, z, m) {
  if (z > (tall ? 1.08 : 0.97)) return draw(x / (tall ? 0.64 : 0.69), (y - 0.055) / (tall ? 0.68 : 0.71), m);
  const s = 1.05 + ((tall ? 1.14 : 1.03) - z) * 1.25, side = abs(x) > abs(y - 0.03);
  return side ? draw(x > 0 ? s : -s, y / 0.85, m) : draw(x / 0.85, y > 0 ? s : -s, m);
} });
const glacialFog = (u, w, s) => noise(u + 7, w + 7, 1, s) * 0.6 + noise(u * 2.3 + 7, w * 2.3 + 7, 2, s + 3) * 0.28 + noise(u * 5 + 7, w * 5 + 7, 3, s + 5) * 0.12;
const glacialVein = (u, w, k, s) => abs(2 * glacialFog(u * k, w * k, s) - 1);
/** How deep a point lies in trails of points u, w, radius: 1 on the middle line, 0 at the edge. */
const glacialTrails = (u, w, list) => {
  let best = -9;
  for (const p of list) for (let i = p.length > 3 ? 3 : 0; i < p.length; i += 3) {
    const j = max(0, i - 3), dx = p[i] - p[j], dy = p[i + 1] - p[j + 1], t = max(0, min(1, ((u - p[j]) * dx + (w - p[j + 1]) * dy) / (dx * dx + dy * dy + 1e-6)));
    best = max(best, 1 - hypot(u - p[j] - dx * t, w - p[j + 1] - dy * t) / (p[j + 2] + (p[i + 2] - p[j + 2]) * t));
  }
  return best;
};
const glacialSmoke = (u, w, list, seed, amp) => glacialTrails(u + amp * 2 * (glacialFog(u * 2.4, w * 2.4, seed) - 0.5), w + amp * 2 * (glacialFog(u * 2.4 + 9, w * 2.4, seed + 1) - 0.5), list);
/** Torn leaf along trails: k sets how small the pieces are, gate how few. */
const glacialLeaf = (list, names, seed, k = 7, gate = 0.5) => (u, w) => {
  const d = glacialTrails(u, w, list); if (d < -0.5) return;
  const n = noise(u * k + 50, w * k + 50, 1, seed) * 0.55 + noise(u * k * 2.2 + 50, w * k * 2.2 + 50, 2, seed + 1) * 0.45;
  if (n < gate - 0.12 * min(d, 0.6)) return;
  return names[floor(noise(floor(u * 21) * 5.3 + 90, floor(w * 21) * 3.7 + 90, 3, seed + 2) * 97) % names.length];
};
/** Loose crumbs, thickest in the middle of their trails. */
const glacialDust = (list, names, seed, much = 0.6) => (u, w) => {
  const d = glacialTrails(u, w, list); if (d < -0.7) return;
  const i = floor(u * 21), j = floor(w * 21), h = noise(i * 5.7 + 90, j * 3.9 + 90, 1, seed), g = noise(i * 3.1 + 90, j * 7.3 + 90, 2, seed);
  return h < 0.25 + much * 0.45 * (d + 0.7) ? names[floor(g * 197) % names.length] : undefined;
};
/** Smoke hanging in resin: long strands that curl round each other, 0 in the middle of one, 1 between them. */
const glacialWisp = (u, w, k, s) => {
  const p = (u + 1.5 * (glacialFog(u * 0.9 + 3, w * 0.9, s) - 0.5)) * k, q = (w + 1.5 * (glacialFog(u * 0.9, w * 0.9 + 5, s + 1) - 0.5)) * k;
  return min(1, 5 * abs(noise(p * 1.1 + 30, q * 3.6 + 30, 1, s + 2) * 0.75 + noise(p * 2.2 + 30, q * 8 + 30, 2, s + 4) * 0.25 - 0.5));
};
/** The Flakes keys: layers of leaf over a top with smoke in it. */
const glacialTop = (paints, layers, k, seed, wide = 0.2, deep = 1) => glacialSheet(paints, (u, w, m) => {
  for (const f of layers) { const hit = f(u, w); if (hit) return hit; }
  const r = glacialWisp(u, w, m === 'top' ? k : k * 0.7, seed); if (m !== 'top') return paints.haze && r < 0.3 ? 'haze' : undefined;
  return r < wide ? 'veil' : r > deep ? 'deep' : undefined;
}, true);

// --- Latrialum: Flakes: Glacial (Blue)
const glacialFoil = { ink: '#12123c', navy: '#1c2470', violet: '#5c44c0', spark: '#90a0f8' }, glacialMix = ['ink', 'navy', 'ink', 'violet', 'ink', 'navy', 'spark'];
const glacialparadise = glacialTop({ ...glacialFoil, haze: { c: '#9cbccc', clear: 0.22, matte: false }, veil: '#4494b8', deep: '#083c5c' }, [glacialLeaf([[-0.03, 0.95, 0.13, -0.12, 0.6, 0.16, 0.02, 0.3, 0.1, 0.1, 0.0, 0.14, 0.0, -0.4, 0.15, 0.06, -0.78, 0.1]], glacialMix, 201, 9, 0.5)], 1.5, 202, 0.16, 0.7);
const glacialwater = glacialTop({ ...glacialFoil, haze: { c: '#c8e2e8', clear: 0.22, matte: false }, veil: '#d4eaee', deep: '#7cb0c0' }, [glacialLeaf([[0.08, 0.95, 0.1, 0.2, 0.6, 0.18, 0.3, 0.3, 0.2, 0.02, 0.0, 0.16, 0.0, -0.3, 0.1, 0.1, -0.5, 0.14, -0.03, -0.85, 0.08]], glacialMix, 203, 9, 0.5)], 1.4, 204, 0.3, 0.75);

// --- Latrialum: Flakes: Immortal
const immortalFoil = { black: '#120a0c', soot: '#2c1214', ember: '#701018' }, immortalMix = ['black', 'black', 'soot', 'black', 'black', 'ember'];
const immortalheat = glacialTop({ ...immortalFoil, haze: { c: '#e85860', clear: 0.22, matte: false }, veil: '#f0505c', deep: '#8c0c18' }, [glacialLeaf([[-0.7, 0.95, 0.3, 0.75, 0.95, 0.34], [-0.6, 0.7, 0.3, 0.7, 0.65, 0.36]], immortalMix, 211, 7, 0.32), glacialDust([[-0.5, 0.3, 0.34, 0.6, 0.25, 0.4], [-0.3, -0.1, 0.24, 0.5, -0.1, 0.3]], ['black', 'black', 'soot'], 213, 0.36)], 1.6, 212, 0.12, 0.8);
const immortalblood = glacialTop({ ...immortalFoil, veil: '#e8303c', deep: '#a80c18' }, [glacialLeaf([[-0.35, 0.95, 0.26, -0.55, 0.4, 0.24, -0.7, -0.25, 0.22], [0.25, 0.3, 0.2, 0.05, 0.28, 0.14], [0.36, 0.1, 0.16, 0.4, -0.25, 0.18], [1.2, 0.75, 0.2, 1.4, 0.45, 0.24]], immortalMix, 215, 7, 0.45)], 1.1, 216, 0.08, 1);

// --- Latrialum: Flakes: Ephemeral (Pink Technicolor)
const ephemeralFoil = { pink: '#f88ca4', peach: '#f8c098', copper: '#d88460', brown: '#8c4c48', rose: '#d85c94' };
const ephemeraloblivion = glacialTop({ ...ephemeralFoil, haze: { c: '#6c6898', clear: 0.22, matte: false }, veil: '#6c60a4', deep: '#0c0820' }, [glacialLeaf([[-0.1, 0.9, 0.1, -0.17, 0.45, 0.16, -0.05, 0.12, 0.16, -0.1, -0.2, 0.15, -0.02, -0.65, 0.1], [-0.2, -1.05, 0.06]], ['pink', 'rose', 'peach', 'pink', 'copper'], 221, 8, 0.55)], 1.1, 222, 0.26, 0.8);
const ephemeralredemption = glacialTop({ ...ephemeralFoil, haze: { c: '#a89cdc', clear: 0.22, matte: false }, veil: '#b4a8e4', deep: '#583cb8' }, [glacialLeaf([[0.15, 0.95, 0.12, 0.12, 0.7, 0.13, 0.08, 0.4, 0.16, 0.24, 0.3, 0.14, 0.05, -0.13, 0.17, 0.1, -0.6, 0.12], [0, -1.12, 0.06]], ['copper', 'peach', 'brown', 'copper', 'peach'], 223, 8, 0.54)], 1.2, 224, 0.24, 0.84);

// --- Latrialum: Flakes:
const regalFoil = { ink: '#160c24', plum: '#48205c', orchid: '#c468d8', pink: '#f4a4d8' };
const regalperiwinkle = glacialTop({ ...regalFoil, coral: '#d87c7c', veil: '#6460b0', deep: '#14122c' }, [glacialLeaf([[-0.1, 0.95, 0.2, 0.05, 0.85, 0.2, -0.12, 0.5, 0.14, 0.0, 0.2, 0.24, -0.05, -0.12, 0.2, -0.17, -0.6, 0.14]], ['ink', 'orchid', 'ink', 'coral', 'plum', 'pink', 'ink'], 231, 8, 0.49)], 1.4, 232, 0.16, 0.8);
const regalallium = glacialTop({ ...regalFoil, veil: '#dcc8d6', deep: '#a07c9c' }, [glacialLeaf([[0.32, 0.85, 0.16, 0.25, 0.55, 0.2, -0.05, 0.55, 0.12], [0.0, 0.2, 0.16, 0.17, 0.08, 0.12], [-0.05, -0.2, 0.15, -0.17, -0.45, 0.14]], ['ink', 'ink', 'plum', 'ink', 'orchid'], 233, 8, 0.48)], 1.3, 234, 0.24, 0.8);

// --- Latrialum: Flakes: Euphoric (Three Toned)
const euphoricFoil = { indigo: '#241058', blue: '#4058e0', violet: '#8c3ce0', lilac: '#d8a0fc', pink: '#f08cd0' };
const euphoricbutterfly = glacialTop({ ...euphoricFoil, veil: '#9c80d0', deep: '#5038a0' }, [glacialLeaf([[0.05, 0.9, 0.2, -0.2, 0.7, 0.22, -0.4, 0.62, 0.12], [0.05, 0.12, 0.2, 0.0, -0.05, 0.16]], ['indigo', 'lilac', 'blue', 'indigo', 'violet', 'indigo', 'pink'], 241, 8, 0.46), glacialDust([[-0.35, 0.4, 0.16, 0.1, 0.5, 0.2]], ['violet', 'blue'], 243, 0)], 1.6, 242, 0.16, 0.72);
const euphoricaster = glacialTop({ silver: '#e4dcf4', lilac: '#b890e8', slate: '#5c6490', veil: '#2c2c98', deep: '#0a0830' }, [glacialDust([[0.0, 0.9, 0.24, -0.15, 0.55, 0.3, -0.3, 0.0, 0.3, -0.3, -0.4, 0.3, -0.5, -0.7, 0.16], [0.4, -0.3, 0.12]], ['silver', 'lilac', 'silver', 'slate'], 245, 0.3)], 1.3, 246, 0.12, 0.62);

// --- Latrialum: Encapsulated: Heartbreak
const heartbreakdiamond = glacialSheet({ sky: '#58b8e8', gold: '#f0c050', white: '#e8ecf4', rose: '#d058b0' }, (u, w, m) => {
  if (m !== 'glass' && m !== 'body') return;
  const i = floor(u * 21), j = floor(w * 21), h = noise(i * 5.7 + 90, j * 3.9 + 90, 1, 251), g = noise(i * 3.1 + 90, j * 7.3 + 90, 2, 252);
  return h < (m === 'glass' ? 0.13 : 0.09) ? ['sky', 'white', 'gold', 'white', 'rose'][floor(g * 197) % 5] : undefined;
});
const heartbreakstrangelove = glacialSheet({ veil: '#fcb4b8', deep: '#e0506c' }, (u, w, m) => { if (m !== 'glass') return; const r = glacialWisp(u, w, 1.8, 253); return r < 0.24 ? 'veil' : r > 0.85 ? 'deep' : undefined; });

// --- Latrialum: Encapsulated: Gudako
const gudakofiery = glacialSheet({ vein: '#8c1014', ember: '#3c0608' }, (u, w, m) => { const r = glacialWisp(u, w, 1.5, 255); if (m === 'glass') return hypot(u, w - 0.05) > 0.5 && r < 0.16 ? 'vein' : r < 0.36 ? 'ember' : undefined; });
const gudakogolden = glacialSheet({ gold: '#dcac34', flash: '#fce080' }, (() => {
  const f = glacialDust([[0.4, -0.6, 0.24, 0.65, -0.4, 0.3, 0.9, -0.1, 0.24], [0.6, 0.9, 0.2, 0.95, 0.6, 0.14], [-0.8, 0.75, 0.24, -0.9, 0.3, 0.14], [0.3, -1.05, 0.14, 0.7, -1.05, 0.12]], ['gold', 'gold', 'flash'], 257, 0.1);
  return (u, w, m) => (m === 'crest' ? undefined : f(u, w));
})());

// --- Latrialum: SA Profile(All)
const saBubbles = [[-0.5, 0.72, 0.22], [-0.42, 0.18, 0.14], [0.2, 0.34, 0.15], [0.58, 0.78, 0.1], [0.55, 0.52, 0.08], [-0.06, 0.12, 0.08]];
const saetherealbliss = glacialSheet({ bubble: '#f4d8e8', rim: '#a87c9c', veil: { c: '#ccc4da', clear: 0.22, matte: false }, plum: { c: '#6c5878', clear: 0.22, matte: false }, night: '#2c2a40' }, (u, w, m) => {
  if (m === 'top') for (const [a, b, r] of saBubbles) { const d = hypot(u - a, w - b); if (d < r) return r > 0.12 && d > r * 0.4 && d < r * 0.7 ? 'rim' : 'bubble'; }
  const g = w + 0.35 * u + 0.8 * (glacialFog(u * 1.4, w * 1.4, 262) - 0.5), r = glacialWisp(u * 1.4, w * 0.6, 1.5, 261);
  if (g > (m === 'top' ? 0.3 : 0.25 + 6 * (max(abs(u), abs(w)) - 1.05))) return 'night';
  if (m === 'top') return r < 0.34 ? 'veil' : undefined;
  return r < 0.26 ? 'veil' : r > 0.92 ? 'plum' : undefined;
}, true);
const saroyalethereal = glacialSheet({ gold: '#e8bc54', flash: '#fcf0b8', rich: '#a87828', black: '#1c161c', veil: { c: '#e0bcd0', clear: 0.22, matte: false }, smoke: { c: '#645c68', clear: 0.22, matte: false } }, (() => {
  const f = glacialLeaf([[-0.8, 0.8, 0.22, -0.3, 0.55, 0.3, -0.4, 0.0, 0.26, -0.55, -0.45, 0.16]], ['gold', 'flash', 'gold', 'rich'], 265, 7, 0.55);
  return (u, w, m) => {
    const r = glacialWisp(u, w, 1.1, 266);
    if (m === 'top') return f(u, w) ?? (glacialSmoke(u, w, [[-0.8, 0.7, 0.4, -0.45, 0.2, 0.5, -0.7, -0.5, 0.36]], 267, 0.2) > 0 ? 'black' : r < 0.16 ? 'veil' : undefined);
    return r < 0.2 ? 'veil' : r > 0.7 && u + 0.6 * glacialFog(u, w, 268) < 0 ? 'smoke' : undefined;
  };
})(), true);

// --- Latrialum: Textured: Quake
const quakexueyu = glacialSheet({ veil: '#fafaf8', deep: '#c0bcbc', blush: '#dccccc', dark: '#6c040c' }, (u, w, m) => {
  const r = glacialWisp(u, w, 1.7, 271);
  if (m === 'crack') return glacialVein(u, w, 3, 272) > 0.42 ? 'dark' : undefined;
  if (m === 'glass') return r < 0.2 ? 'veil' : r > 0.86 ? 'deep' : w < -0.5 && r > 0.4 ? 'blush' : undefined;
});

// --- Latrialum: Flakes: Seasonal & Misc.
const seasonalReds = { red: '#b01c2c', wine: '#5c1018', scarlet: '#e44c4c' }, seasonalGreens = { green: '#2c8c3c', pine: '#14381c', lime: '#a8dc4c' };
const seasonalmistletoe = glacialTop({ ...seasonalReds, ...seasonalGreens, gold: '#f0dc70', veil: '#b8d0bc', deep: '#6c9078' }, [glacialLeaf([[-0.8, 0.8, 0.26, -0.55, 0.4, 0.26, -0.55, 0.15, 0.16]], ['red', 'wine', 'red', 'scarlet'], 281, 9, 0.42), glacialLeaf([[0.1, 0.65, 0.2, -0.05, 0.4, 0.26, -0.15, 0.1, 0.16]], ['green', 'gold', 'lime', 'pine', 'green'], 283, 9, 0.42)], 1.6, 282, 0.2, 0.8);
const seasonalchronic = glacialTop({ blue: '#3c7cf0', sky: '#a4e0fc', mint: '#7cf0dc', navy: '#0c2454', veil: '#2ca4ac', deep: '#044850' }, [glacialLeaf([[0.2, 0.95, 0.12, -0.05, 0.5, 0.16, -0.14, 0.05, 0.16, -0.27, -0.4, 0.14], [-0.55, 0.1, 0.08]], ['sky', 'blue', 'mint', 'navy', 'sky'], 285, 9, 0.52)], 1.5, 286, 0.16, 0.72);
const seasonalhibana = glacialTop({ ...seasonalReds, sky: '#4c9ce8', azure: '#1c5cb8', navy: '#142448', ink: '#1c1c18', olive: '#5c5834', veil: '#f8f8f6', deep: '#d0d0ce' }, [glacialLeaf([[-0.7, 0.85, 0.26, -0.6, 0.45, 0.28]], ['sky', 'azure', 'azure', 'navy'], 287, 8, 0.44), glacialLeaf([[0.66, 0.8, 0.14, 0.62, 0.2, 0.28, 0.42, -0.1, 0.2]], ['red', 'wine', 'red', 'ink'], 289, 8, 0.45), glacialLeaf([[-0.35, 0.65, 0.24, 0.1, 0.4, 0.3, -0.3, 0.08, 0.2], [-0.8, -0.6, 0.18]], ['ink', 'olive', 'ink'], 291, 8, 0.46)], 1.4, 288, 0.2, 0.92);
const seasonalamai = glacialTop({ ...seasonalGreens, black: '#101c14', veil: '#f88ca0', deep: '#b82c4c' }, [glacialLeaf([[0.68, 0.88, 0.2, 0.42, 0.5, 0.28, 0.36, 0.15, 0.18], [0.1, 0.75, 0.12, -0.14, 0.48, 0.16], [-0.67, 0.31, 0.14, -0.6, -0.03, 0.18, -0.35, 0.05, 0.12], [-0.2, -0.35, 0.12], [0.8, -0.1, 0.07]], ['pine', 'black', 'pine', 'green', 'black'], 293, 8, 0.45)], 1.5, 294, 0.12, 0.8);
const seasonalelysium = glacialTop({ gold: '#c89430', rust: '#8c5424', umber: '#3c2818', lemon: '#f4d84c', blue: '#3c6ce0', pink: '#e86cb0', veil: '#fafafa', deep: '#d8d8da' }, [glacialLeaf([[0.3, 0.95, 0.14, 0.05, 0.62, 0.22, 0.2, 0.4, 0.28, 0.0, 0.13, 0.22, -0.1, -0.2, 0.3, 0.0, -0.5, 0.2, -0.07, -0.82, 0.14], [-0.95, 0.3, 0.07]], ['gold', 'umber', 'rust', 'gold', 'lemon', 'umber', 'blue', 'gold', 'pink'], 295, 8, 0.48)], 1.1, 296, 0.14, 0.92);

// --- Latrialum: Encapsulated: ResinWriting
const writingSerpent = [
  [-1.0, 1.0, 0.03, -0.97, 0.7, 0.07, -0.95, 0.4, 0.02], [-0.98, 0.7, 0.07, -0.8, 0.67, 0.07, -0.61, 0.54, 0.13, -0.45, 0.4, 0.18, -0.27, 0.32, 0.12, -0.07, 0.08, 0.08, 0.12, -0.05, 0.11, 0.5, -0.12, 0.07, 0.74, -0.27, 0.08, 0.87, -0.52, 0.09, 0.92, -0.84, 0.12],
  [-0.27, 0.36, 0.08, -0.16, 0.56, 0.02], [-0.48, 0.32, 0.1, -0.42, 0.08, 0.02], [-0.63, 0.5, 0.08, -0.72, 0.28, 0.02], [0.0, 0.0, 0.05, -0.13, -0.2, 0.09, -0.13, -0.46, 0.11, 0.04, -0.63, 0.12, 0.24, -0.6, 0.1, 0.36, -0.42, 0.09, 0.32, -0.2, 0.09, 0.14, -0.1, 0.09], [0.0, -0.64, 0.08, -0.05, -0.78, 0.03],
];
const writingfate = glacialSheet({ blood: '#b40c20', dark: '#780816', veil: '#eaeef6', deep: '#a4b0cc' }, (u, w, m) => {
  const d = glacialSmoke(u, w, writingSerpent, 301, 0.05), r = glacialWisp(u, w, 1.5, 302);
  if (d > 0) return d > 0.45 && r > 0.5 ? 'dark' : 'blood';
  return m === 'glass' ? (r < 0.18 ? 'veil' : r > 0.75 ? 'deep' : undefined) : undefined;
});
const writingSwirl = [[0.52, -0.42, 0.03, 0.66, 0.1, 0.045, 0.68, 0.49, 0.04, 0.41, 0.76, 0.04, -0.05, 0.82, 0.04, -0.5, 0.66, 0.04, -0.7, 0.31, 0.045, -0.73, -0.04, 0.06, -0.66, -0.24, 0.1, -0.42, -0.42, 0.11, -0.05, -0.49, 0.1, 0.32, -0.39, 0.08, 0.5, -0.17, 0.05],
  [-0.16, 0.25, 0.08, 0.05, 0.37, 0.11, 0.3, 0.27, 0.13, 0.42, 0.06, 0.11, 0.34, -0.15, 0.09, 0.07, -0.27, 0.08, -0.35, -0.24, 0.07, -0.66, -0.15, 0.05], [-0.47, 0.27, 0.02, -0.42, 0.06, 0.07, -0.23, -0.08, 0.03]];
const writingStripes = [[1.24, 0.42, 0.07, 1.5, 0.34, 0.1], [1.28, -0.08, 0.1, 1.55, -0.14, 0.08]];
const writingheliu = glacialSheet({ ink: '#1c1c20', wash: '#5c6066', veil: '#f0f2f4', deep: '#a0a6ac' }, (u, w, m) => {
  if (glacialTrails(u, w, writingSwirl) > 0) return glacialVein(u, w, 4.5, 303) < 0.09 ? 'wash' : 'ink';
  if (u > 1.1 && glacialSmoke(u, w, writingStripes, 304, 0.06) > 0) return 'ink';
  const r = glacialWisp(u, w, 1.3, 305); return m !== 'glass' ? undefined : r < 0.16 ? 'veil' : r > 0.75 ? 'deep' : undefined;
});
const writingBrush = [[-1.0, 0.32, 0.16, -0.65, 0.54, 0.18, -0.08, 0.66, 0.18, 0.43, 0.5, 0.14, 0.76, 0.18, 0.08, 0.8, -0.2, 0.04], [-0.92, 0.2, 0.2, -0.8, -0.3, 0.24, -0.66, -0.64, 0.16], [-0.6, 0.0, 0.14, -0.4, -0.1, 0.08]];
const writingrestless = glacialSheet({ white: '#e0dcf0', mist: '#8078bc', rose: '#c428b4', petal: '#e864d4', wine: '#7c1c80', heart: '#7434cc', smoke: '#50246c', glint: '#6c5cd0' }, (u, w, m) => {
  if (m !== 'glass') return;
  const p = u - 0.25, q = w + 0.2, d = hypot(p, q * 0.92) + 0.05 * (noise(u * 6 + 9, w * 6 + 9, 1, 306) - 0.5);
  if (d < 0.32) { if (d < 0.1) return 'heart'; const s = sin(d * 34 + atan2(q, p) * 2); return s > 0.55 ? 'petal' : s < -0.6 ? 'wine' : 'rose'; }
  const k = glacialSmoke(u, w, [[-0.1, -0.55, 0.16, 0.08, -0.8, 0.26, 0.05, -1.0, 0.22]], 307, 0.08); if (k > 0) return glacialVein(u, w, 3.5, 308) < 0.12 ? 'petal' : k < 0.25 ? 'wine' : 'rose';
  if (glacialSmoke(u, w, [[0.5, -0.5, 0.2, 0.52, -0.85, 0.22]], 309, 0.08) > 0) return glacialVein(u, w, 3.5, 308) < 0.12 ? 'wine' : 'smoke';
  const b = glacialSmoke(u, w, writingBrush, 310, 0.06); if (b > 0) return glacialWisp(u, w, 2.6, 311) < 0.62 ? 'white' : b > 0.3 ? 'mist' : undefined;
  return w > 0.93 && abs(u) < 0.8 ? 'glint' : undefined;
});
const writingace = glacialSheet({ ink: '#1c1e2c', red: '#a80c20', dark: '#780818', rim: '#f8f8f6' }, (u, w, m) => {
  if (m !== 'glass') return;
  if (min(hypot(u + 0.66, w - 0.57), hypot(u - 0.68, w + 0.6)) < 0.125) return 'ink';
  const d = hypot(u - 0.03, w + 0.01); if (d < 0.2) return d < 0.1 ? 'dark' : 'red';
  return abs(max(abs(u), abs(w)) - 0.93) < 0.035 ? 'rim' : undefined;
});
const writingEnso = [[-0.24, -0.3, 0.13, -0.4, -0.22, 0.11, -0.52, 0.06, 0.1, -0.42, 0.37, 0.13, -0.1, 0.53, 0.14, 0.2, 0.44, 0.14, 0.34, 0.22, 0.12, 0.3, -0.06, 0.07]];
const writingmastery = glacialSheet({ white: '#eef0f4', grey: '#b0bccc', spark: '#3484b8', deep: '#062c48', veil: { c: '#a0b4d0', clear: 0.22, matte: false }, dusk: '#184c74' }, (u, w, m) => {
  if (m === 'glass') {
    const d = glacialSmoke(u, w, writingEnso, 312, 0.03); if (d > 0) return d < 0.3 && u + w < -0.1 ? 'grey' : 'white';
    const r = glacialVein(u, w, 3, 313); return r < 0.09 ? 'spark' : r > 0.4 ? 'deep' : undefined;
  }
  return glacialWisp(u, w, 0.9, 314) < 0.4 ? 'veil' : undefined;
});

// --- Latrialum: the resin block. u and w run from -1 to 1 across its clear top.
const chibiMatte = (paints) => Object.fromEntries(Object.entries(paints).map(([k, f]) => [k, typeof f === 'string' ? { c: f, matte: true } : { matte: true, ...f }]));
const chibiFog = (u, w, s) => noise(u + 7, w + 7, 1, s) * 0.6 + noise(u * 2.3 + 7, w * 2.3 + 7, 2, s + 3) * 0.28 + noise(u * 5 + 7, w * 5 + 7, 3, s + 5) * 0.12;
const chibiWisps = (u, w, m, s) => { if (m !== 'glass') return; const r = abs(2 * chibiFog(u * 1.6, w * 1.6, s) - 1); return r < 0.06 ? 'wisp' : r > 0.42 ? 'murk' : undefined; };
/** An ellipse as a list of points, leaning by tilt. */
const chibiOval = (cx, cy, a, b, tilt = 0) => { const p = []; for (let i = 0; i < 14; i++) { const t = (i / 7) * PI, u = a * cos(t), w = b * sin(t); p.push(cx + u * cos(tilt) - w * sin(tilt), cy + u * sin(tilt) + w * cos(tilt)); } return p; };
/**
 * Inlaid drawings. frame: middle of the block, then the arrows to its right and top edge, all in the drawing's own units (y down).
 * Shapes, bottom one first: [paint, edge, …points]. Edge > 0: a filled shape with an ink line that wide; 0: no line; < 0: a stroke that thick.
 */
const chibiSheet = (seed, paints, [cx, cy, rx, ry, ux, uy], list, more) => {
  const k = rx * uy - ry * ux, shapes = list.map(([name, r, ...p]) => {
    const q = []; for (let i = 0; i < p.length; i += 2) { const a = p[i] - cx, b = p[i + 1] - cy; q.push((a * uy - b * ux) / k, (b * rx - a * ry) / k); }
    return [name, r, q];
  }).reverse();
  return { paints: chibiMatte(paints), mark(x, y, z, m) {
    const u = x / 0.69, w = (y - 0.055) / 0.71;
    if (z > 0.97) for (const [name, r, p] of shapes) {
      if (r < 0) { if (stroke(u, w, p, -r) < 0) return name; } else { const d = poly(u, w, p); if (d < r) return d > -r ? 'ink' : name; }
    }
    return more?.(x, y, z, m, u, w) ?? (z > 0.97 ? chibiWisps(u, w, m, seed) : undefined);
  } };
};

// --- Latrialum: Textured: Chibi. Little faces in black outline.
const CHIBI_LINE = 0.027, CHIBI_EYE = -0.042, CHIBI_THIN = -0.026;
const chibigura = chibiSheet(3, { ink: '#14161c', hair: '#dce8f8', face: '#eeeae4', wisp: '#5c9cc4', murk: '#0c3c5c' }, [206, 118, 144, 0, 0, -132], [
  ['hair', CHIBI_LINE, 114, 98, 95, 95, 78, 122, 92, 125, 88, 144, 104, 144, 116, 122], ['hair', CHIBI_LINE, 298, 98, 318, 110, 335, 121, 322, 126, 326, 145, 308, 148, 297, 124],
  ['hair', CHIBI_LINE, 112, 190, 119, 112, 111, 97, 118, 75, 136, 57, 165, 47, 205, 43, 245, 46, 275, 57, 293, 75, 301, 97, 293, 112, 299, 192, 283, 183, 268, 196, 265, 106, 148, 106, 148, 202, 133, 187],
  ['face', CHIBI_LINE, 148, 106, 265, 106, 266, 186, 240, 191, 175, 191, 148, 186], ['ink', CHIBI_THIN, 180, 82, 175, 104], ['ink', CHIBI_THIN, 238, 82, 241, 104],
  ['ink', CHIBI_EYE, 165, 128, 165, 147], ['ink', CHIBI_EYE, 246, 128, 246, 147], ['ink', CHIBI_THIN, 195, 167, 200, 172, 210, 172, 215, 167],
]);
const chibibloop = chibiSheet(17, { ink: '#14161c', blue: '#48689c', belly: '#f0eeec', hat: '#8c1420', brim: '#b8b2b8', wisp: '#bcdce0', murk: '#5c98a4' }, [623, 113, 132, 0, 0, -124], [
  ['blue', CHIBI_LINE, 585, 66, 610, 42, 650, 38, 690, 50, 713, 85, 721, 125, 716, 157, 702, 184, 680, 198, 635, 201, 592, 195, 566, 191, 560, 201, 549, 214, 542, 204, 545, 182, 524, 168, 526, 155, 548, 157, 566, 158, 568, 148, 543, 132, 548, 113, 570, 110, 576, 90],
  ['belly', CHIBI_LINE, 592, 98, 612, 98, 650, 72, 688, 96, 712, 100, 718, 126, 684, 154, 696, 170, 700, 184, 680, 198, 635, 201, 590, 193, 612, 176, 638, 155, 622, 143, 600, 135, 591, 115],
  ['belly', CHIBI_LINE, ...chibiOval(624, 83, 17, 17)], ['belly', CHIBI_LINE, ...chibiOval(688, 83, 17, 17)], ['ink', -0.05, 626, 83, 626.1, 83], ['ink', -0.05, 686, 83, 686.1, 83],
  ['brim', CHIBI_LINE, ...chibiOval(661, 107, 20, 14)], ['ink', -0.018, 648, 102, 654, 109, 661, 103, 668, 109, 675, 102],
  ['ink', -0.024, 647, 46, 664, 62], ['ink', -0.024, 664, 47, 649, 62],
  ['brim', CHIBI_LINE, 543, 66, 554, 46, 575, 37, 606, 40, 592, 64, 565, 76], ['hat', CHIBI_LINE, 583, 40, 591, 20, 620, 6, 660, 3, 682, 10, 688, 46, 650, 36, 610, 38],
]);
const chibimeku = chibiSheet(29, { ink: '#10181a', hair: '#6cc8c0', face: '#e0dce6', tie: '#94205c', wisp: '#4cac9c', murk: '#084438' }, [1026, 130, 140, 0, 0, -130], [
  ['hair', CHIBI_LINE, 962, 41, 932, 48, 918, 85, 908, 130, 903, 165, 908, 192, 926, 205, 945, 220, 950, 205, 962, 192, 947, 175, 940, 150, 947, 120, 957, 85, 976, 52], ['hair', CHIBI_LINE, 1090, 42, 1118, 46, 1130, 75, 1142, 120, 1150, 160, 1145, 190, 1125, 205, 1107, 222, 1102, 205, 1093, 195, 1110, 175, 1115, 150, 1106, 110, 1095, 80, 1080, 54],
  ['hair', CHIBI_LINE, 975, 158, 963, 148, 960, 120, 963, 90, 976, 65, 1000, 50, 1026, 45, 1052, 50, 1077, 65, 1091, 92, 1094, 122, 1089, 150, 1077, 160, 1055, 166, 1000, 166],
  ['face', CHIBI_LINE, 978, 118, 1001, 108, 1012, 82, 1030, 112, 1044, 82, 1055, 104, 1075, 114, 1076, 140, 1063, 158, 1045, 168, 1026, 172, 1008, 168, 990, 157, 977, 140],
  ['tie', CHIBI_LINE, 948, 80, 968, 44, 984, 52, 965, 88], ['tie', CHIBI_LINE, 1072, 52, 1087, 46, 1106, 80, 1090, 88],
  ['ink', CHIBI_EYE, 1000, 122, 1000, 134], ['ink', CHIBI_EYE, 1055, 122, 1055, 134], ['ink', CHIBI_THIN, 1021, 149, 1033, 149],
]);
const chibi002 = chibiSheet(41, { ink: '#141014', hair: '#e09ca8', light: '#ecbcc0', face: '#d4d8d2', horn: '#b81c2c', wisp: '#b42038', murk: '#3c0408' }, [200, 426, 143, 0, 0, -138], [
  ['hair', CHIBI_LINE, 70, 541, 72, 515, 85, 470, 95, 420, 98, 370, 115, 338, 145, 318, 190, 311, 235, 317, 268, 338, 287, 372, 293, 420, 301, 470, 314, 520, 312, 541, 290, 547, 240, 542, 195, 548, 140, 542, 95, 548],
  ['light', 0, ...chibiOval(193, 349, 42, 9)], ['ink', CHIBI_THIN, 105, 455, 100, 505, 88, 540], ['ink', CHIBI_THIN, 279, 455, 286, 505, 298, 540],
  ['face', CHIBI_LINE, 131, 430, 252, 430, 255, 468, 242, 494, 216, 508, 190, 511, 162, 506, 140, 489, 130, 462],
  ['ink', CHIBI_THIN, 124, 405, 122, 470, 132, 500, 152, 517], ['ink', CHIBI_THIN, 262, 408, 260, 470, 248, 500, 236, 517],
  ['ink', CHIBI_THIN, 150, 392, 141, 428], ['ink', CHIBI_THIN, 174, 400, 175, 430], ['ink', CHIBI_THIN, 207, 400, 207, 430], ['ink', CHIBI_THIN, 236, 392, 242, 428],
  ['horn', CHIBI_LINE, 133, 319, 147, 343, 162, 356, 158, 371, 134, 370], ['horn', CHIBI_LINE, 257, 317, 260, 345, 254, 371, 232, 371, 230, 354, 246, 340],
  ['ink', CHIBI_THIN, 139, 446, 173, 446], ['ink', CHIBI_THIN, 217, 446, 250, 446], ['ink', -0.034, 156, 448, 156, 460], ['ink', -0.034, 234, 448, 234, 460],
  ['ink', CHIBI_THIN, 177, 480, 191, 485, 205, 480], ['horn', -0.034, 225, 468, 224, 488],
]);
const chibipeko = chibiSheet(53, { ink: '#14161c', hair: '#bcd0f4', pink: '#d4acb8', face: '#eaece8', carrot: '#eca43c', leaf: '#3c8c50', wisp: '#84a4f0', murk: '#0c2c98' }, [621, 424, 137, 0, 0, -128], [
  ['hair', CHIBI_LINE, 556, 392, 545, 346, 557, 326, 575, 345, 590, 378, 578, 392], ['hair', CHIBI_LINE, 676, 390, 678, 350, 672, 324, 655, 345, 640, 378, 652, 392], ['pink', 0, ...chibiOval(570, 364, 8, 19, -0.2)], ['pink', 0, ...chibiOval(660, 363, 8, 19, 0.2)],
  ['hair', CHIBI_LINE, ...chibiOval(529, 412, 24, 14, -0.2)], ['hair', CHIBI_LINE, ...chibiOval(514, 443, 16, 19)], ['hair', CHIBI_LINE, ...chibiOval(522, 496, 13, 20, 0.5)], ['carrot', CHIBI_LINE, ...chibiOval(512, 478, 19, 12, -0.2)],
  ['hair', CHIBI_LINE, ...chibiOval(702, 411, 24, 14, 0.2)], ['hair', CHIBI_LINE, ...chibiOval(713, 458, 15, 19)], ['hair', CHIBI_LINE, ...chibiOval(712, 494, 13, 21, -0.5)], ['carrot', CHIBI_LINE, ...chibiOval(716, 431, 20, 11, -0.2)],
  ['hair', CHIBI_LINE, 565, 506, 552, 480, 547, 440, 556, 405, 580, 384, 616, 374, 650, 383, 676, 405, 686, 440, 682, 480, 670, 506, 652, 490, 580, 490],
  ['face', CHIBI_LINE, 563, 458, 584, 442, 598, 413, 621, 444, 640, 412, 654, 445, 672, 458, 670, 477, 655, 498, 636, 508, 612, 511, 590, 506, 572, 492, 563, 474],
  ['ink', CHIBI_EYE, 587, 456, 587, 467], ['ink', CHIBI_EYE, 646, 456, 646, 467], ['ink', CHIBI_THIN, 604, 476, 614, 482, 627, 476],
], (x, y, z, m) => {
  // A carrot lying across the front.
  if (y > -0.6 || z > 0.9) return;
  const p = x * 0.97 + (z - 0.42) * 0.25, q = (z - 0.42) * 0.97 - x * 0.25, d = poly(p, q, [-0.32, -0.02, -0.1, 0.12, 0.14, 0.13, 0.2, 0, 0.12, -0.1, -0.12, -0.09]);
  const l = min(disc(p - 0.27, q - 0.07, 0.1, 0.07), disc(p - 0.28, q + 0.05, 0.1, 0.06));
  return d < 0.02 ? (d > -0.02 ? 'ink' : 'carrot') : l < 0.02 ? (l > -0.02 ? 'ink' : 'leaf') : undefined;
});

// --- Latrialum: Textured: Symbols. One sign laid into the same block.
const symbolinugami = chibiSheet(7, { ink: '#0c0a0c', tooth: '#f0f0f4', ember: '#c84424', dark: '#4c4c54', wisp: '#e4283c', murk: '#8c0414' }, [317, 400, 164, 23.5, 31, -168], [
  ['ink', 0, 235, 600, 262, 565, 285, 550, 292, 530, 288, 505, 290, 490, 270, 484, 230, 482, 195, 476, 170, 458, 178, 440, 196, 438, 212, 450, 228, 442, 245, 450, 262, 442, 280, 452, 300, 454, 312, 440, 300, 425, 285, 417, 272, 402, 258, 394, 250, 380, 236, 372, 228, 357, 217, 347, 222, 323, 240, 316, 260, 326, 270, 345, 287, 358, 302, 372, 318, 385, 335, 395, 350, 398, 356, 366, 370, 364, 376, 380, 370, 402, 380, 405, 393, 378, 413, 368, 421, 380, 404, 405, 400, 418, 416, 425, 438, 403, 457, 399, 461, 412, 441, 433, 421, 450, 421, 475, 419, 500, 426, 530, 447, 560, 450, 620, 235, 620],
  ...[238, 364, 253, 379, 268, 396, 284, 411, 298, 427, 312, 443, 196, 458, 215, 463, 235, 459, 255, 464, 275, 461, 297, 466].reduce((l, v, i, a) => (i % 2 ? l : [...l, ['tooth', -0.028, v, a[i + 1], v + 3, a[i + 1] + 3]]), []),
  ['ember', -0.036, 328, 413, 340, 418], ['ember', -0.04, 360, 432, 376, 440], ['ember', -0.036, 380, 461, 390, 470],
], (x, y, z, m) => {
  // Black resin fills the front right of the key, below the neck.
  if (z > 0.97 && abs(y - 0.055) < 0.71 && abs(x) < 0.69) return;
  return (y < 0 && abs(y) > abs(x) ? x > -0.36 - 0.12 * (1 - z) : x > 0 && z < 0.98 - 1.05 * (y + 0.72)) ? 'dark' : undefined;
});
const symboldiva = chibiSheet(19, { ink: '#a8488c', aqua: '#84d8e0', purple: '#9464b0', wisp: '#3c7c8c', murk: '#060a10' }, [616, 130, 139, 0, 0, -136], [
  ['aqua', 0.034, 563, 46, 525, 46, 503, 70, 503, 180, 525, 201, 563, 201, 563, 178, 538, 178, 538, 72, 563, 72], ['purple', 0, 558, 51, 527, 51, 508, 72, 508, 108, 533, 100, 533, 67, 558, 67],
  ['aqua', 0.034, 569, 47, 605, 47, 627, 70, 627, 180, 605, 201, 569, 201, 569, 178, 593, 178, 593, 72, 569, 72],
  ['aqua', 0.034, 700, 46, 732, 46, 732, 205, 692, 205, 692, 86, 659, 86, 659, 72], ['purple', 0, 698, 145, 726, 130, 726, 199, 698, 199],
]);
const symbolkumiho = chibiSheet(31, { teal: '#1c9490', crimson: '#c01c48', ember: '#b01c18', wisp: '#f4ccd0', murk: '#e08c9c' }, [964, 95, 212, 57, 58, -216], [
  ['teal', -0.042, 862, 60, 868, 15, 897, -65, 915, -30, 945, 22, 960, 40, 985, 45, 1010, 60, 1040, 45, 1085, 22, 1122, 8], ['teal', 0, 860, 60, 862, -10, 897, -70, 896, -20, 890, 24, 880, 14, 874, 42],
  ['teal', 0, 1125, 4, 1118, 60, 1106, 102, 1082, 114, 1090, 90, 1076, 92, 1098, 60, 1108, 30], ['teal', -0.042, 1106, 98, 1096, 135, 1078, 168],
  ['teal', 0, 852, 40, 844, 60, 845, 90, 832, 112, 812, 158, 840, 150, 866, 142, 884, 128, 868, 104, 858, 72],
  ['teal', -0.042, 808, 178, 845, 178, 874, 195, 893, 225, 906, 262], ['teal', -0.08, 915, 270, 915.5, 270], ['teal', -0.042, 926, 268, 955, 244, 990, 234, 1025, 240, 1060, 264],
  ['teal', -0.036, 912, 75, 916, 110, 937, 151], ['teal', -0.036, 978, 160, 1010, 150, 1040, 113], ['teal', -0.044, 878, 128, 905, 150, 917, 180, 920, 222], ['teal', -0.044, 950, 232, 972, 198, 1008, 180, 1050, 178, 1078, 158],
  ['teal', 0, 1040, 176, 1080, 156, 1074, 205, 1070, 244, 1048, 205], ['ember', -0.044, 891, 142, 901, 160], ['ember', -0.044, 992, 191, 1012, 184],
  ['crimson', -0.042, 986, 66, 993, 98, 990, 124, 970, 134, 952, 121, 954, 102, 970, 98],
]);
const oblivionArms = [[905, 402, 4, 945, 380, 13, 1000, 380, 22, 1043, 415, 30, 1056, 470, 32, 1030, 528, 34, 975, 562, 30, 905, 560, 26, 852, 518, 19, 829, 460, 13, 835, 402, 9, 853, 366, 4], [998, 314, 5, 960, 342, 9, 915, 365, 12, 891, 405, 12, 893, 445, 12, 925, 476, 13, 960, 476, 12, 976, 450, 8, 968, 425, 4]];
const symboloblivion = chibiSheet(43, { ring: '#94409c', teal: '#8cd0d0', deep: '#48b0c4', spirit: { c: '#7c5cc4', flake: '#d8bcf4', density: 0.25 }, wisp: '#f4f2f4', murk: '#cccace' }, [943, 425, 253, 0, 0, -258], [], (x, y, z, m, u, w) => {
  if (z < 0.97) return;
  const px = 943 + u * 253, py = 430 - w * 258, r = hypot(px - 943, py - 430);
  if (r > 187) return;
  if (r > 172) return 'ring';
  for (const p of oblivionArms) for (let i = 0; i < p.length - 3; i += 3) { const dx = p[i + 3] - p[i], dy = p[i + 4] - p[i + 1], t = max(0, min(1, ((px - p[i]) * dx + (py - p[i + 1]) * dy) / (dx * dx + dy * dy))); if (hypot(px - p[i] - dx * t, py - p[i + 1] - dy * t) < p[i + 2] + (p[i + 5] - p[i + 2]) * t) return 'spirit'; }
  return r + 26 * noise(u * 3 + 5, w * 3 + 5, 1, 9) < 100 ? 'deep' : 'teal';
});
const symboldna = chibiSheet(59, { wine: { c: ['#8c1424', '#5c0818'], mix: 'marble', scale: 3 }, blue: { c: ['#1c48b8', '#4c84d8', '#143490'], mix: 'marble', scale: 2.5 }, wisp: '#f4f4f0', murk: '#d0d0cc' }, [618, 432, 138, 0, 0, -138], [
  ['wine', -0.052, 541, 364, 568, 445, 606, 508], ['wine', -0.052, 566, 366, 609, 470], ['wine', -0.045, 612, 367, 587, 405], ['wine', -0.04, 612, 416, 597, 440], ['wine', -0.052, 566, 448, 511, 551], ['wine', -0.052, 583, 470, 539, 551],
  ['blue', -0.052, 629, 370, 696, 508], ['blue', -0.052, 723, 315, 667, 432], ['blue', -0.052, 695, 314, 659, 388], ['blue', -0.052, 628, 408, 664, 508], ['blue', -0.045, 625, 470, 640, 452], ['blue', -0.045, 625, 503, 645, 484],
]);

// --- Zouabi Co.: Blanks. A figure dancing in front of the moon.
const joyStrokes = [
  [12, 934, 61, 906, 68, 890, 98, 906, 124, 940, 134], [24, 972, 94, 992, 92], [10, 944, 78, 1016, 84], [28, 962, 124, 934, 168, 916, 206], [11, 995, 112, 1050, 100, 1072, 130], [13, 1064, 136, 1044, 150], [9, 1044, 150, 1012, 182, 1010, 216],
  [10, 916, 178, 880, 150, 842, 148, 820, 184, 800, 214], [11, 784, 188, 802, 226], [18, 914, 210, 902, 262], [10, 904, 276, 940, 284, 982, 262], [9, 984, 246, 990, 292], [7, 940, 226, 1000, 234, 1036, 254],
];
const joycraters = [[925, -14, 32], [748, 62, 24], [1090, 170, 25], [998, 334, 28], [790, 296, 17]];
const blanksjoyboy = { paints: chibiMatte({ moon: { c: '#dce4e2', flake: '#fcfcfc', density: 0.2 }, rim: '#b4c0c0', ink: { c: '#101014', flake: '#6c7078', density: 0.1 }, lagoon: '#0c6cac', foam: '#2ca4d4' }), mark(x, y, z, m) {
  if (m !== 'top') return;
  const u = x / 0.69, w = (y - 0.05) / 0.72, px = 915 + (u * 0.99 + w * 0.12) * 273, py = 170 - (w * 0.99 - u * 0.12) * 280, r = hypot(px - 915, py - 170);
  if (r < 238) {
    for (const [k, ...p] of joyStrokes) if (stroke(925 + (px - 925) / 1.18, 178 + (py - 178) / 1.18, p, k) < 0) return 'ink';
    for (const [a, b, k] of joycraters) if (abs(hypot(px - a, py - b) - k) < 7) return 'rim';
    return 'moon';
  }
  const f = chibiFog(u * 1.4, w * 1.4, 77);
  return f > 0.6 ? 'foam' : f < 0.4 ? 'lagoon' : undefined;
} };
const susuSpark = (a, b, r) => (abs(a) ** 0.5 + abs(b) ** 0.5) ** 2 < r * 1.15 || (abs(a) + abs(b) < r * 0.62);
const susuSparks = [
  // Which side (0 top, 1 front, 2 right, 3 left, 4 back), along, up, size, color.
  [0, -0.36, 0.6, 0.12, 'pink'], [0, 0.4, -0.56, 0.14, 'gold'], [1, -0.55, 0.62, 0.11, 'pink'], [1, -0.1, 0.42, 0.18, 'teal'], [1, 0.22, 0.62, 0.1, 'teal'], [1, 0.48, 0.3, 0.16, 'pink'], [1, 0.62, 0.72, 0.13, 'gold'], [1, -0.62, 0.22, 0.13, 'gold'],
  [2, 0.12, 0.66, 0.17, 'sky'], [2, -0.32, 0.5, 0.14, 'pink'], [2, 0.02, 0.24, 0.15, 'pink'], [2, 0.62, 0.36, 0.14, 'gold'], [2, -0.62, 0.22, 0.12, 'teal'], [3, 0.1, 0.6, 0.16, 'teal'], [3, -0.4, 0.4, 0.14, 'pink'], [3, 0.5, 0.3, 0.14, 'gold'], [4, 0, 0.5, 0.16, 'sky'], [4, 0.5, 0.4, 0.14, 'pink'],
];
const blankssusu = { paints: chibiMatte({ white: '#eceaf0', ink: '#14141a', pink: '#ffacbe', gold: '#f8e028', teal: '#94d4d0', sky: '#98dcf8' }), mark(x, y, z, m) {
  const f = m === 'top' || z > 1.04 ? 0 : abs(x) > abs(y - 0.03) ? (x > 0 ? 2 : 3) : y < 0 ? 1 : 4, a = f > 1 && f < 4 ? y : x, b = f ? z : y;
  if (!f) {
    const u = abs(x) / 0.69, w = (y - 0.05) / 0.72;
    if (disc(u - 0.4, w - 0.04, 0.16, 0.2) < 0) return 'ink';
    if (disc(u - 0.49, w - 0.04, 0.365, 0.36) < 0) return 'white';
  }
  for (const [s, p, q, r, c] of susuSparks) if (s === f && susuSpark((a - p) * 0.9 + (b - q) * 0.3, (b - q) * 0.9 - (a - p) * 0.3, r)) return c;
} };

const aerispaint = face({ red: '#ee3c5c', gold: '#f4b440', sea: '#40b8c8', rose: '#e0305c' }, (x, v, ax, m) => {
  if (m === 'eye' && x < 0) return 'rose';
  if (m !== 'skin') return;
  // Drops of paint on the brow, under the eyes and along the chin.
  if (disc(x, v - 0.5, 0.045, 0.1) < 0 || disc(ax - 0.27, v + 0.12, 0.045, 0.075) < 0 || disc(x, v + 0.72, 0.05, 0.05) < 0) return 'red';
  if (disc(ax - 0.42, v + 0.13, 0.05, 0.075) < 0 || disc(ax - 0.17, v - 0.44, 0.04, 0.06) < 0 || disc(ax - 0.15, v + 0.7, 0.04, 0.045) < 0) return 'gold';
  if (disc(ax - 0.57, v + 0.1, 0.05, 0.075) < 0) return 'sea';
});

const aerisribbon = face({ gold: '#f8b434' }, (x, v, ax, m) => (m === 'plumethree' && v > 0.4 ? 'gold' : undefined), -2);

const clovadiamond = face({ black: '#33262e' }, (x, v, ax, m) => {
  if (m === 'skin' && poly(ax, v, [0.1, 0.08, 0.24, 0.22, 0.27, 0.36, 0.33, 0.24, 0.5, 0.18, 0.36, 0.0, 0.27, -0.14, 0.21, 0.0]) < 0) return 'black';
});

const clovacrest = face({ black: '#3c3038' }, (x, v, ax, m) => {
  // A crest between the brows: two lobes, a stem and a crescent on one side.
  if (m === 'skin' && (disc(ax - 0.1, v - 0.37, 0.1, 0.08) < 0 || line(x, v, 0, 0.22, 0, 0.5, 0.035) < 0 || max(disc(x - 0.24, v - 0.46, 0.13, 0.15), -disc(x - 0.19, v - 0.47, 0.1, 0.11)) < 0)) return 'black';
});

// Spedo: the number on its plate.
const spedoplate = { paints: { ink: '#3a2050' }, mark(x, y, z, m) { if (m !== 'plate') return; const s = (z - 0.6) * 0.44 - y * 0.9, p = 0.02 - s * 0.91 + x * 0.42, q = (z - 0.6) * 0.9 + y * 0.44 - 0.3; if (min(stroke(p, q, [-0.04, -0.09, -0.04, 0.09, -0.2, -0.03, 0.0, -0.03], 0.022), stroke(p, q, [0.22, 0.08, 0.1, 0.08, 0.1, -0.08, 0.22, -0.08, 0.22, 0, 0.1, 0], 0.022)) < 0) return 'ink'; } };

// Pixel: buttons and toes in four colors.
const pixelmictlan = face({ blue: '#54a0ec', lime: '#a8e84c', orange: '#f8a044', pink: '#f05088', green: '#5cc864', cream: '#f2ccb0' }, (x, v, ax, m) => {
  if (m === 'button') return v > 0.27 ? 'blue' : v < 0.13 ? 'orange' : x > 0.7 ? 'lime' : 'pink';
  if (m === 'pad' && v > -0.86) return ax < 0.68 ? (x < 0 ? 'green' : 'lime') : ax > 0.82 ? 'pink' : 'blue';
});

// Kami: signs on the coat, bricks of the basket in many colors.
const kamimictlan = {
  paints: { sign: { c: '#5cb4fc', glow: '#5cb4fc' }, blue: '#5078f8', mint: '#90fcd0', pink: '#fc74c0', cream: '#fce0c0', violet: '#9478d8' },
  mark(x, y, z, m) {
    if (m === 'basket') {
      const side = abs(x) > abs(y), u = side ? y : x, k = floor(z / 0.19), i = floor(u / 0.5 + 0.5 * (k & 1));
      return ['blue', 'mint', 'pink', 'cream', 'violet', 'blue', 'pink'][floor(noise(i * 5.3, k * 3.7, side ? 4 : 1, 5) * 97) % 7];
    }
    if (m !== 'body') return;
    const v = V(y, z) - 0.07, r = 0.022;
    if (N(y, z) < 0) return;
    const a = x + 0.04, b = v - 0.56 - 0.25 * a, s = x - 0.42, t = v - 0.44, p = x + 0.52, q = v - 0.26;
    const star = [0, 0.16, 0.1, -0.14, -0.16, 0.05, 0.16, 0.05, -0.1, -0.14, 0, 0.16];
    if (min(abs(hypot(abs(a) - 0.085, b) - 0.06) - r, abs(disc(p, q - 0.12, 0.055, 0.08)) - r, line(p, q, 0, 0.04, 0, -0.2, r), line(p, q, -0.11, 0, 0.11, 0, r), stroke(s, t, star, r)) < 0) return 'sign';
  },
};

// One Pieces’s serial: tongues of light and dark in the flames.
const onepieceflame = { paints: { bright: { c: '#fff09c', clear: 0.3 }, deep: { c: '#f07028', clear: 0.3 } }, mark(x, y, z, m) { if (m !== 'body') return; const [u, w] = flat(x, y, z), f = noise(u * 4.5 + 1.4 * noise(u * 3, w * 3, 1, 8), w * 1.9, 1, 6) + 0.16 * (z - 0.7); return f < 0.36 ? 'bright' : f > 0.62 ? 'deep' : undefined; } };

/** Black smoke hanging down from the rim into the green of the tray. */
const sleepingBeautyTray = (x, y, z, m) => { if (m !== 'base') return; const u = abs(x) > abs(y) ? y + 5 : x, w = z; return w > 0.3 - 0.5 * (noise(u * 3.1, w * 2, 1, 4) - 0.5) - 0.24 * (noise(u * 8, w * 7, 2, 9) - 0.5) ? 'soot' : undefined; };
const sleepingbeautymoss = { paints: { soot: '#26282a' }, mark: sleepingBeautyTray };

/** The same duck after somebody found a marker: a curl on the belly, rings round the eyes, scribbles. */
const sleepingBeautyCurl = (x, y) => { const r = hypot(x, y), a = (atan2(y, x) / (2 * PI) + 1) % 1; return r < 0.3 && abs(((r / 0.135 - a + 9) % 1) - 0.5) < 0.2; };
const sleepingbeautyprank = { paints: { soot: '#26282a', ink: '#2e2c32' }, mark(x, y, z, m) {
  if (m !== 'body') return sleepingBeautyTray(x, y, z, m);
  const ax = abs(x);
  if (y > 0.02) return abs(disc(ax - 0.44, y - 0.22, 0.2, 0.14)) < 0.026 || abs(ax - 0.42) + abs(y - 0.6) < 0.085 || stroke(x, y, [-0.08, 0.5, 0, 0.6, 0.02, 0.72], 0.022) < 0 ? 'ink' : undefined;
  if (sleepingBeautyCurl(x - 0.2, y + 0.55)) return 'ink';
  const r = hypot(x - 0.2, y + 0.55), a = atan2(y + 0.55, x - 0.2);
  if (r > 0.29 && r < 0.38 && abs(sin(a * 3 + 0.4)) > 0.95) return 'ink';
  if (abs(hypot(x + 0.36, y + 0.6) - 0.1) < 0.026 || stroke(x, y, [-0.6, -0.5, -0.46, -0.56, -0.5, -0.42], 0.026) < 0 || stroke(x, y, [-0.36, -0.44, -0.36, -0.34], 0.026) < 0) return 'ink';
  return abs(hypot(x - 0.68, y + 0.42) - 0.085) < 0.026 && x < 0.73 ? 'ink' : undefined;
} };

/** Round spots of pink, blue and yellow all over the hood. */
const BUBBLE_MCFIN_SPOTS = [[-0.78, -0.86, 0.17, 'lemon'], [-0.26, -0.9, 0.18, 'rose'], [0.16, -0.86, 0.1, 'rose'], [0.52, -0.86, 0.19, 'lemon'], [0.9, -0.62, 0.17, 'sea'], [-0.93, -0.42, 0.17, 'sea'], [0.95, -0.2, 0.15, 'rose'], [-0.92, 0.36, 0.16, 'rose'], [0.9, 0.5, 0.16, 'lemon'], [-0.62, 0.86, 0.14, 'lemon'], [0.5, 0.96, 0.15, 'rose']];
const bubblemcfinspots = { paints: { rose: '#ff98c8', sea: '#54b4ec', lemon: '#fff078' }, mark(x, y, z, m) {
  if (m !== 'body') return; const v = V(y, z), t = 0.12 * (noise(x * 5, v * 5, 1, 3) - 0.5);
  for (const [a, b, r, c] of BUBBLE_MCFIN_SPOTS) if (hypot(x - a, v - b) < r + t) return c;
} };

/** Rings round the pupil, violet sheen on the smoke, embers in the cracks of the rock. */
const redeyestoonember = { paints: { ring: '#f8c4bc', sheen: '#6c58b4', ember: { c: '#ff6a38', glow: '#ff7a40' } }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'iris') { const r = hypot(x - 0.74, v - 0.18); return r < 0.03 || (r > 0.055 && r < 0.085) || (r > 0.12 && r < 0.148) ? 'ring' : undefined; }
  if (m === 'smoke') return noise(x * 5 + v * 4, v * 9 - x * 3, z * 3, 6) > 0.68 ? 'sheen' : undefined;
  if (m === 'body' && x > 0.2) return;
  if (m === 'body' || m === 'plate') return abs(noise(x * 3.4, v * 3.4, z * 2, 12) - 0.5) < 0.02 && noise(x * 2, v * 2, 1, 5) > 0.5 ? 'ember' : undefined;
} };

/** Split into ragged cells: a number 0…1 for the cell a point is in and how far it is from the cell's rim. */
const lepanthesCell = (u, w, seed) => {
  let a = 9, b = 9, id = 0; const i = floor(u), j = floor(w);
  for (let p = i - 1; p < i + 2; p++) for (let q = j - 1; q < j + 2; q++) {
    const h = noise(p * 5.31 + 0.5, q * 3.77, 1.3, seed), g = noise(p * 2.93, q * 6.11 + 0.5, 4.7, seed), d = hypot(u - p - h, w - q - g);
    if (d < a) { b = a; a = d; id = (h * 53.7 + g * 91.3) % 1; } else if (d < b) b = d;
  }
  return [id, b - a];
};

/** Torn leaf where `leaf` is high, glitter where `dust` is high; the names of the glitter colors are in `bits`. */
const lepanthesLeaf = (paints, bits, seed, leaf, dust) => ({ paints, mark(x, y, z) {
  if (z > 1.12) { const [h, rim] = lepanthesCell(x * 8, y * 8, seed), g = leaf(x, y); if (h < g && rim > 0.1) return h < g * 0.4 ? 'glint' : 'leaf'; }
  const k = 24, h = noise(floor(x * k) * 5.7 + 0.3, floor(y * k) * 3.9 + 0.7, floor(z * k) * 4.3, seed + 3);
  return h > 0.97 - dust(x, y, z) ? bits[floor(h * 971) % bits.length] : undefined;
} });
const lepanthesgold = lepanthesLeaf({ leaf: '#e4c068', glint: '#fdf0b8', dust: '#a87838', spark: '#e8b860' }, ['dust', 'dust', 'spark'], 7,
  (x, y) => 1.0 - 2.5 * abs(y - 0.3 + 0.22 * x) - 0.25 * x, (x, y, z) => (z > 1.12 ? 0.27 - 0.2 * abs(y + 0.1) : 0.1 - 0.05 * x));
const lepanthessilver = lepanthesLeaf({ leaf: '#dfe6e4', glint: '#ffffff', dust: '#a88440', spark: '#e0b458', sea: '#3c98b4' }, ['dust', 'spark', 'dust', 'sea'], 19,
  (x, y) => 0.95 - 2.2 * abs(y - 0.16 - 0.16 * x) - 0.45 * max(0, x), (x, y, z) => (z > 1.12 ? 0.27 : 0.12 + 0.05 * x));

/** Clouds in the resin, darker or paler, and slivers of foil that shine green, blue and yellow. */
const altisseCloud = (paints, seed, cloud, foil) => ({ paints, mark(x, y, z) {
  if (z > 1.1) { const [h, rim] = lepanthesCell(x * 11 + y * 4, y * 11 - x * 3, seed); if (h < foil(x, y) && rim > 0.08) return ['shard', 'shard', 'blue', 'shard', 'green', 'shard', 'lime'][floor(h * 97) % 7]; }
  const a = noise(x * 1.9, y * 1.9, z * 1.9, seed + 1) * 3, s = noise(x * 2.4 + a, y * 2.4 - a, z * 2.4, seed + 2) * 0.7 + noise(x * 6 - a, y * 6 + a, z * 6, seed + 4) * 0.3 + cloud(x, y, z);
  return s > 0.8 ? 'heavy' : s > 0.62 ? 'thin' : s < 0.33 ? 'pale' : undefined;
} });
const altissesmoke = altisseCloud({ heavy: '#c2c1c0', thin: '#cdccc9', pale: '#eeede9', shard: '#26323c', blue: '#3c64c0', green: '#44b478', lime: '#c4e04c' }, 5,
  (x, y, z) => (z > 1.1 ? 0.02 : -0.12), (x, y) => max(0.95 - 2.6 * hypot((x + 0.05) * 0.7, (y - 0.2) * 2), 0.85 - 2.8 * hypot(x - 0.42, (y + 0.2) * 1.3)));
const altissestain = altisseCloud({ heavy: '#30333c', thin: '#70757f', pale: '#dfe3ea', shard: '#141a20', blue: '#5c84dc', green: '#44b09c', lime: '#e4dc50' }, 9,
  (x, y, z) => (z > 1.1 ? 0.04 + max(0, 0.42 - 0.9 * hypot(x + 0.36, (y - 0.42) * 1.5), 0.42 - 0.9 * hypot(x - 0.26, (y + 0.08) * 1.4)) : -0.15), (x, y) => max(0.9 - 2.4 * hypot(x + 0.34, (y + 0.32) * 1.4), 0.8 - 2.4 * hypot((x - 0.46) * 1.6, (y - 0.2) * 0.9)));

/** Broken up into little cells: a number 0…1 for the cell a point is in, and how far it is from the cell's rim. */
const avarisCell = (u, w, seed) => {
  let a = 9, b = 9, id = 0; const i = floor(u), j = floor(w);
  for (let p = i - 1; p < i + 2; p++) for (let q = j - 1; q < j + 2; q++) {
    const h = noise(p * 5.31 + 0.5, q * 3.77, 1.3, seed), g = noise(p * 2.93, q * 6.11 + 0.5, 4.7, seed), d = hypot(u - p - h, w - q - g);
    if (d < a) { b = a; a = d; id = (h * 53.7 + g * 91.3) % 1; } else if (d < b) b = d;
  }
  return [id, b - a];
};
/** A random number for each little cube of resin, for glitter that sits in the depth. */
const avarisDust = (x, y, z, k, seed) => noise(floor(x * k) * 5.7 + 0.3, floor(y * k) * 3.9 + 0.7, floor(z * k) * 4.3, seed);
/** Curling smoke: how dense it is, and how near a point is to one of its bright folds. */
const malaxisSmoke = (x, y, z, seed, k = 1) => {
  const a = noise(x * 1.8 * k, y * 1.8 * k, z * 1.8 * k, seed) * 3.6, b = noise(x * 1.8 * k + 7, y * 1.8 * k, z * 1.8 * k, seed + 1) * 3.6;
  return [noise(x * 2.6 * k + a, y * 2.6 * k + b, z * 2.6 * k + a, seed + 2) * 0.75 + noise(x * 7 + b, y * 7 + a, z * 7, seed + 4) * 0.25, abs(noise(x * 2.8 * k + b, y * 2.8 * k + a, z * 2.8 * k, seed + 3) - 0.5)];
};

/** Paints without a shine, for dark resin where a highlight would grey the whole top. */
const avarisDull = (paints) => Object.fromEntries(Object.entries(paints).map(([name, c]) => [name, typeof c === 'string' ? { c, matte: true } : { ...c, matte: true }]));

// Rotala: round pods, each with a creased skin, over streaming color.
const rotalaPods = (paints, pods, seed, stream) => ({ paints: avarisDull(paints), mark(x, y, z) {
  if (z > 1) for (let i = 0; i < pods.length; i += 3) {
    const r = pods[i + 2], d = hypot(x - pods[i], y - pods[i + 1]) - r * (0.86 + 0.4 * (noise(x * 8, y * 8, 1, seed) - 0.3));
    if (d < 0) return r > 0.06 && abs(noise(x * 13, y * 13, 2, seed) - 0.5) < 0.035 ? 'crease' : 'pod';
  }
  const q = noise(x * 6, y * 1.7, z * 1.7, seed) * 0.6 + noise(x * 13, y * 4, z * 4, seed + 1) * 0.4;
  return stream(q, x, y, z);
} });
const rotalaveil = rotalaPods({ pod: '#ffdcde', crease: '#ee9ca6', rose: { c: '#d4606a', clear: 0.2 }, blush: { c: '#ea929c', clear: 0.3 }, milk: { c: '#fae6ea', clear: 0.6 } },
  [0.05, 0.64, 0.08, 0.02, 0.44, 0.07, 0.3, 0.42, 0.13, 0.26, 0.62, 0.07, -0.08, 0.26, 0.07, 0.17, 0.2, 0.07, -0.02, 0.04, 0.1, -0.24, -0.02, 0.13, 0.52, 0.0, 0.14, -0.58, 0.04, 0.1, -0.6, -0.24, 0.12, -0.34, -0.28, 0.12, -0.06, -0.28, 0.12, 0.2, -0.16, 0.1, 0.28, -0.42, 0.06, 0.44, -0.4, 0.05, -0.36, 0.3, 0.05, 0.4, 0.2, 0.045], 5,
  (q, x, y, z) => { const c = z > 1 ? q + 0.26 - 0.3 * hypot(x * 1.2, y + 0.2) : y < 0 && z > 0.9 ? 0.45 : z > 0.88 && x > 0.4 && abs(y) < 0.3 ? q + 0.16 : q - 0.3; return c > 0.56 ? 'rose' : c > 0.36 ? 'blush' : 'milk'; });
const rotalamint = rotalaPods({ pod: '#ffb0a4', crease: '#e0847c', cloud: '#c08078', wisp: '#9cb0a6', deep: { c: '#0c5048', clear: 0.1 } },
  [0.3, 0.68, 0.11, 0.1, 0.64, 0.05, 0.46, 0.6, 0.06, -0.3, 0.5, 0.06, -0.5, 0.4, 0.06, 0.3, 0.46, 0.045, 0.02, 0.36, 0.06, 0.12, 0.2, 0.09, -0.14, 0.24, 0.05, 0.46, 0.24, 0.07, 0.14, 0.02, 0.08, 0.42, 0.04, 0.1, 0.3, -0.16, 0.18, -0.16, -0.06, 0.06, -0.02, -0.14, 0.07, -0.08, -0.38, 0.08, -0.26, -0.42, 0.06, 0.14, -0.42, 0.06, 0.44, -0.42, 0.05, -0.36, 0.14, 0.045, 0.26, 0.3, 0.035], 9,
  (q, x, y, z) => {
    const c = z > 1 ? q + 0.4 * max(0, min(0.35, y - x - 0.45)) + (y < -0.45 ? 0.08 : 0) - 0.04 : y < 0 ? (z > 0.7 ? q - 0.02 : q - 0.14) : q - 0.2;
    return c > 0.58 ? 'cloud' : c > 0.51 ? 'wisp' : c < 0.4 && z > 1 ? 'deep' : undefined;
  });

// Avaris: broken bright lines, glitter in the panes between them.
const avarisNet = (paints, seed, k, much, dust) => ({ paints: avarisDull(paints), mark(x, y, z) {
  const [u, w] = flat(x, y, z), [, rim] = avarisCell(u * k + 0.6 * noise(u * 3, w * 3, 1, seed), w * k + 0.6 * noise(u * 3 + 5, w * 3, 1, seed), seed);
  const g = noise(x * 19, y * 19, z * 19, seed + 2);
  if (rim < 0.1 && g > 1 - much(x, y, z)) return g > 0.72 ? 'flash' : noise(x * 2, y * 2, z * 2, seed + 3) > 0.52 ? 'line' : 'line2';
  const h = avarisDust(x, y, z, 17, seed), s = dust(x, y, z);
  return h > 1 - s ? ['dust', 'dust2', 'dust3'][floor(h * 971) % 3] : undefined;
} });
const avarisadastra = avarisNet({ line: '#a8dccc', line2: '#dcb0c0', flash: '#f4fcf6', dust: '#28348c', dust2: '#1c2460', dust3: '#40508c' }, 17, 1.9, (x, y, z) => (z > 1 ? 0.4 + 0.5 * noise(x * 2.4, y * 2.4, 2, 31) : 0.4 + 0.2 * (z - 0.6)), (x, y, z) => (z > 1 ? 0.3 + 0.1 * y : 0.04));
const avarisigno = avarisNet({ line: '#c8c428', line2: '#e09a24', flash: '#f4f490', dust: '#e23c22', dust2: '#f08428', dust3: '#a82c1c' }, 14, 2.1, (x, y, z) => (z > 1 ? 0.56 - 0.2 * x : y < 0 ? 0.5 - 0.2 * x : 0.36), (x, y, z) => (z > 1 ? 0.3 + 0.24 * y - 0.06 * x : z > 0.85 ? 0.14 : 0.03));

// Telorr: ink that has run through the pour, dark in the middle and thin at its edges.
const telorrInk = (paints, veins, seed, rough, more = () => undefined) => ({ paints: avarisDull(paints), mark(x, y, z) {
  if (z < 0.98) return more(x, y, z);
  const X = x + rough * (noise(x * 6, y * 6, 1, seed) - 0.5) + rough * 0.6 * (noise(x * 15, y * 15, 1, seed + 1) - 0.5), Y = y + rough * (noise(x * 6 + 9, y * 6, 1, seed) - 0.5) + rough * 0.6 * (noise(x * 15, y * 15 + 9, 1, seed + 1) - 0.5);
  let d = 9;
  for (const [r, ...p] of veins) d = min(d, stroke(X, Y, p, r));
  return d < -0.022 ? 'ink' : d < 0 ? 'thin' : more(X, Y, z);
} });
const telorrcarnage = telorrInk({ ink: '#241412', thin: '#6a4030', blood: '#8e1622', stain: '#d08484' },
  [[0.09, -0.74, -0.46, -0.6, -0.2, -0.46, 0.0], [0.07, -0.46, 0.0, -0.16, 0.2, -0.1, 0.4], [0.08, -0.36, 0.76, -0.16, 0.5, -0.02, 0.38], [0.05, 0.16, 0.5, 0.46, 0.5], [0.06, 0.46, 0.5, 0.48, 0.24, 0.66, 0.02]], 5, 0.2,
  (x, y, z) => { const d = disc(x - 0.16, y - 0.52, 0.36, 0.26) + 0.3 * (noise(x * 9, y * 9, 4, 5) - 0.45); return z < 0.98 ? undefined : d < 0 ? (noise(x * 14, y * 7, 3, 6) > 0.64 ? 'ink' : 'blood') : d < 0.05 ? 'stain' : undefined; });
const telorrsui = telorrInk({ ink: '#0c4660', thin: '#3c88a4', wash: '#74b8c8', milk: '#c4e4e8' },
  [[0.13, -0.64, 0.7, -0.58, 0.5], [0.08, -0.58, 0.5, -0.52, 0.2, -0.42, -0.02], [0.045, -0.44, 0.1, -0.38, -0.3, -0.27, -0.49], [0.07, -0.27, -0.49, 0, -0.5, 0.15, -0.35], [0.075, -0.5, 0.7, -0.22, 0.56, -0.05, 0.2, -0.05, -0.18, -0.24, -0.3],
    [0.09, 0.6, 0.74, 0.36, 0.7, 0.18, 0.56, 0.16, 0.2], [0.07, 0.16, 0.2, 0.13, -0.15, 0.06, -0.38], [0.036, 0.43, 0.62, 0.59, 0.23, 0.5, -0.25, 0.32, -0.28]], 8, 0.1,
  (x, y, z) => { const q = noise(x * 2.4, y * 2.4, z * 2.4, 8) * 0.6 + noise(x * 7, y * 5, z * 5, 9) * 0.4; return z > 0.98 && hypot(x + 0.03, y - 0.02) < 0.24 ? 'wash' : z > 0.98 && q > 0.58 ? 'milk' : undefined; });

// Balath: black sparkling grit in a seam across the top, and little round cream beads.
const BALATH_BEADS = [0.62, 0.16, 0.06, 0.58, -0.18, 0.06, 0.62, 0.36, 0.045, -0.04, 0.48, 0.06, 0.08, 0.54, 0.05, -0.3, 0.38, 0.04, -0.56, -0.44, 0.06, -0.44, -0.52, 0.045, 0.14, -0.1, 0.04, 0.4, 0.62, 0.04, -0.6, 0.1, 0.04];
const balathferric = { paints: { grit: '#221c20', glint: '#9ab8b8', rust: '#5c4640', bead: '#f6ecd0', cream: '#eae2d2', pearl: '#c6c9d4' }, mark(x, y, z) {
  if (z < 0.98) return undefined;
  const w = 0.12 * (noise(x * 9, y * 9, 1, 3) - 0.5) + 0.1 * (noise(x * 20, y * 20, 1, 4) - 0.5);
  const d = min(hypot(x - 0.36, y - 0.4) - 0.2, line(x, y, 0.2, 0.26, -0.02, 0.12, 0.1), disc(x + 0.08, y - 0.02, 0.14, 0.24), line(x, y, -0.14, -0.2, -0.38, -0.34, 0.09)) + w;
  if (d < 0) { const h = avarisDust(x, y, z, 19, 4); return h > 0.74 ? 'glint' : h < 0.28 ? 'rust' : 'grit'; }
  for (let i = 0; i < BALATH_BEADS.length; i += 3) if (hypot(x - BALATH_BEADS[i], y - BALATH_BEADS[i + 1]) < BALATH_BEADS[i + 2]) return 'bead';
  const q = noise(x * 3, y * 3, 2, 6) * 0.6 + noise(x * 9, y * 12, 2, 7) * 0.4 + 0.12 * (hypot(x, y) - 0.5);
  return q > 0.58 ? 'cream' : q < 0.42 ? 'pearl' : undefined;
} };

// Ergaux: blue, teal, green, yellow and brown bleeding into each other; the left side is another pour in lilac.
const ergauxantares = { paints: avarisDull({ blue: '#2a74c4', deep: '#164888', teal: '#186e6c', green: '#489440', dark: '#6c7c20', brown: { c: '#a08a4a', clear: 0.3 }, olive: { c: '#b8ac44', clear: 0.3 }, lilac: '#a4b0dc', mauve: '#8c94c4', gold: '#fce4a8' }), mark(x, y, z) {
  const n = noise(x * 2.2, y * 2.2, z * 2.2, 3), f = noise(x * 5 + 2 * n, y * 5, z * 5 + 2 * n, 5), g = noise(x * 13, y * 13, z * 13, 6), w = 0.75 * (n - 0.5) + 0.5 * (f - 0.5) + 0.16 * (g - 0.5);
  if (z < 1 && -x > abs(y)) return f + 0.3 * y > 0.56 ? 'mauve' : 'lilac';
  if (z > 1 && x < -0.2 && x > -0.68 && avarisDust(x, y, z, 17, 8) > 0.82 + 0.3 * abs(x + 0.5)) return 'gold';
  const s = (z > 1 ? y + 0.06 - 0.12 * x : y < 0 && abs(y) > abs(x) ? -0.85 - 0.5 * (1.1 - z) : y - 0.2) - 0.18 * x + w;
  if (s > 0.38) return x + w < 0.12 ? (f > 0.56 ? 'deep' : 'blue') : f > 0.6 ? 'deep' : 'teal';
  if (s > 0.08) return 'green';
  if (s < -1.1) return 'brown';
  return (z > 1 && abs(f - 0.5) < 0.035) || s > 0 ? 'dark' : z < 1 ? 'olive' : undefined;
} };

// Malaxis: a bank of cloud along the back, threads coming off it, a puff low at the front, sparks down the right.
const malaxischroma = { paints: avarisDull({ haze: '#46464c', mist: '#84827f', pale: '#d2cec6', a: '#58d08a', b: '#f0604c', c: '#6ca4f0', d: '#f4f4f0' }), mark(x, y, z) {
  const h = avarisDust(x, y, z, 17, 6), p = z > 1 ? (x > 0.2 ? 0.2 + 0.16 * x : 0.08) : x > 0 ? 0.1 + 0.08 * x : 0.03;
  if (h > 1 - p) return ['d', 'a', 'b', 'c', 'd'][floor(h * 971) % 5];
  const [s, w] = malaxisSmoke(x, y, z, 21), bank = 0.42 - 1.1 * abs(y - 0.26 + 0.25 * x), puff = 0.42 - 1.3 * hypot(x + 0.1, y + 0.9, z - 0.75), c = s + (z > 0.9 ? max(-0.1, bank) : max(-0.12, puff));
  if (w < 0.045 && c > 0.42) return c > 0.62 ? 'pale' : 'mist';
  if (z > 1 && abs(noise(x * 6 + 4 * s, y * 6 + 5 * s, 3, 24) - 0.5) < 0.05 && c > 0.3) return c > 0.5 ? 'pale' : 'mist';
  return c > 0.84 ? 'pale' : c > 0.68 ? 'mist' : c > 0.54 ? 'haze' : undefined;
} };

// Otatea: torn gold leaf and hair-thin veins.
const otateagold = { paints: { gold: '#dcae48', bright: '#f8dc84', vein: '#fbf8f4', speck: '#c08a4c', warm: '#e8d4b0' }, mark(x, y, z) {
  const w = 0.14 * (noise(x * 8, y * 8, z * 8, 4) - 0.5) + 0.12 * (noise(x * 18, y * 18, z * 18, 5) - 0.5);
  if (z > 1) {
    const d = min(stroke(x, y, [0.44, 0.64, 0.34, 0.5, 0.26, 0.28], 0.07), disc(x - 0.3, y - 0.08, 0.08, 0.05), disc(x + 0.42, y - 0.42, 0.09, 0.05), disc(x + 0.14, y - 0.5, 0.11, 0.05), disc(x - 0.02, y + 0.17, 0.12, 0.05), disc(x - 0.34, y + 0.14, 0.04, 0.05), disc(x - 0.02, y + 0.52, 0.2, 0.09), line(x, y, 0.2, -0.46, 0.62, -0.31, 0.05), disc(x + 0.6, y + 0.52, 0.06, 0.06)) + w;
    if (d < 0) return noise(x * 15, y * 15, 3, 6) > 0.5 ? 'bright' : 'gold';
    if (d < 0.03) return 'warm';
    const v = x + 0.12 * noise(x * 3, y * 3, 1, 8), q = y + 0.12 * noise(x * 3 + 5, y * 3, 1, 8);
    if (min(stroke(v, q, [-0.24, 0.6, 0.1, 0.36, 0.62, 0.06], 0.012), stroke(v, q, [-0.6, -0.1, -0.2, 0.0, 0.1, 0.36], 0.011), stroke(v, q, [-0.1, -0.12, 0.3, -0.3, 0.64, -0.2], 0.01)) < 0) return 'vein';
  } else if (hypot(x + 0.8, y + 0.86, (z - 0.72) * 0.8) + w < 0.16 || noise(x * 3, y * 3, z * 3, 12) + w > 0.86) return 'bright';
  return avarisDust(x, y, z, 17, 9) > (z > 1 ? 0.78 : 0.9) ? 'speck' : undefined;
} };

// Syllaion: glitter of every color, the gold gathered in two heaps.
const syllaionau = { paints: avarisDull({ gold: '#e8a838', bright: '#fce49c', amber: '#a8681c', a: '#3ca878', b: '#5470d8', c: '#a058c8', d: '#c8b858', e: '#c05038' }), mark(x, y, z) {
  const w = 0.2 * (noise(x * 10, y * 10, 1, 3) - 0.5), k = avarisDust(x, y, z, 21, 5);
  if (z > 1.05) {
    const d = min(stroke(x, y, [-0.26, 0.38, 0.02, 0.26, 0.16, 0.0], 0.045), line(x, y, 0.1, 0.22, 0.32, 0.24, 0.045), disc(x - 0.08, y - 0.2, 0.12, 0.11), line(x, y, -0.22, -0.3, -0.08, -0.44, 0.07)) + 0.8 * w;
    if (d < 0 && k > 0.33) return k > 0.58 ? 'bright' : k < 0.42 ? 'amber' : 'gold';
    if (d < 0.12 && k > 0.6) return 'gold';
  }
  return k > (z > 1.05 ? 0.66 : z > 0.8 ? 0.72 + 0.4 * (1.05 - z) : 0.88) ? ['a', 'b', 'c', 'd', 'a', 'b', 'e'][floor(k * 971) % 7] : undefined;
} };

// Tentyra: folds of smoke in a band from side to side, copper on the right, a dull glow behind.
const tentyrachalcolithic = { paints: avarisDull({ haze: '#3a3c42', mist: '#787a80', pale: '#cacaca', glow: '#545a64', gold: '#f0a840', copper: '#c4582c', rust: '#8c3c1c' }), mark(x, y, z) {
  const h = avarisDust(x, y, z, 17, 11), cu = z > 0.98 ? 0.62 - 1.4 * hypot(x - 0.3, (y - 0.3) * 1.3) : 0;
  if (h > 0.94 - max(0, cu) - (z > 0.98 && abs(y - 0.05) < 0.34 ? 0.16 : 0)) return cu > 0.2 && h > 0.56 ? 'gold' : h * 97 % 1 > 0.5 ? 'copper' : 'rust';
  const [s, w] = malaxisSmoke(x, y * 1.7, z, 33), band = z > 0.98 ? 0.26 - 0.9 * abs(y - 0.02 + 0.2 * x) : z > 0.6 && y < 0 ? 0.02 : -0.2, c = s + band;
  if (w < 0.045 && c > 0.5) return c > 0.6 ? 'pale' : 'mist';
  if (z > 0.98 && hypot(x + 0.15, y - 0.6) + 0.3 * (s - 0.5) < 0.3) return 'glow';
  return c > 0.76 ? 'mist' : c > 0.6 ? 'haze' : undefined;
} };

// Collabs.
const collabssoyamilk = { paints: { blue: '#2c6cb8', navy: '#1c4a8c', red: '#dc4838', pink: { c: '#f8ccbc', clear: 0.3 }, swirl: '#d0a05c', milk: '#f6e8c8' }, mark(x, y, z) {
  const n = noise(x * 5, y * 5, z * 5, 3), X = x + 0.05 * (n - 0.5), Y = y + 0.05 * (noise(x * 5 + 7, y * 5, z * 5, 3) - 0.5), r = hypot(X - 0.02, Y - 0.32), a = atan2(Y - 0.32, X - 0.02);
  if (z > 1) {
    // An open ring swept with a dry brush, heavy on the right, with a ragged tail inside it.
    if (a > -0.9 && abs(r - 0.29) < 0.055 - 0.012 * a) return 'blue';
    if (a > 0 && abs(r - 0.18) < 0.016) return 'blue';
    if (stroke(X, Y, [-0.28, 0.28, -0.16, 0.22, -0.12, 0.3, 0.0, 0.16, 0.06, 0.2], 0.032) < 0) return 'navy';
    if (min(stroke(X, Y, [-0.56, -0.06, -0.42, -0.2, -0.3, -0.18, -0.16, -0.32, 0.06, -0.36], 0.04), line(X, Y, -0.36, -0.02, -0.28, -0.14, 0.03)) + 0.08 * (noise(x * 16, y * 16, 1, 4) - 0.5) < 0) return 'red';
  }
  if (hypot(x + 0.9, (y + 0.9) * 0.8, (z - 0.55) * 0.8) + 0.5 * (n - 0.5) < 0.44) return 'pink';
  const [s, w] = malaxisSmoke(x, y, z, 41, 0.7);
  return w < 0.03 && s > (z > 1 ? 0.56 : 0.42) ? 'swirl' : s > 0.66 ? 'milk' : undefined;
} };
const collabszenpond = { paints: avarisDull({ white: '#f4f8f8', foam: '#a8ccd8', cyan: '#5cc4dc', sun: '#e8442c', ember: '#fc9070', sea: '#3c84a0', deep: '#183450' }), mark(x, y, z) {
  const w = 0.16 * (noise(x * 7, y * 7, z * 7, 5) - 0.5) + 0.1 * (noise(x * 17, y * 17, z * 17, 6) - 0.5);
  if (z > 0.98) {
    const s = hypot(x + 0.28, y + 0.06);
    if (s < 0.15) return hypot(x + 0.33, y - 0.0) < 0.05 ? 'ember' : 'sun';
    if (min(disc(x + 0.48, y + 0.56, 0.28, 0.18), disc(x - 0.34, y - 0.44, 0.24, 0.28), line(x, y, 0.36, 0.5, 0.6, 0.72, 0.16), line(x, y, 0.06, 0.0, 0.3, 0.36, 0.12)) + w < 0) return 'white';
    if (stroke(x, y, [-0.36, 0.4, -0.5, 0.2, -0.54, -0.08, -0.38, -0.32, -0.1, -0.4, 0.14, -0.5], 0.065) + 0.6 * w < 0) return 'foam';
    if (min(disc(x + 0.12, y - 0.36, 0.1, 0.13), disc(x - 0.38, y - 0.0, 0.1, 0.07), disc(x + 0.5, y - 0.56, 0.16, 0.08), disc(x + 0.02, y + 0.16, 0.05, 0.05)) + 0.8 * w < 0) return 'cyan';
  }
  const [s, v] = malaxisSmoke(x, y, z, 52, 1.1);
  if (v < (z < 1 && y < 0 ? 0.06 : 0.04) && s > 0.34) return 'foam';
  return s > (z < 1 && y < 0 ? 0.48 : 0.6) || (z > 1 && y > 0.4 && s > 0.42) ? 'sea' : s < 0.4 ? 'deep' : undefined;
} };
const COLLABS_DROPS = [
  ['red', -0.36, 0.6, 0.15], ['red', -0.66, 0.68, 0.09], ['crimson', -0.3, 0.42, 0.07], ['crimson', -0.27, 0.14, 0.08], ['crimson', -0.14, 0.26, 0.07], ['crimson', -0.42, 0.18, 0.05], ['plum', 0.11, 0.66, 0.08], ['plum', -0.02, 0.44, 0.05], ['orange', 0.07, 0.28, 0.11],
  ['red', 0.38, 0.38, 0.1], ['green', 0.24, -0.02, 0.12], ['green', 0.4, 0.14, 0.08], ['green', 0.1, 0.06, 0.06], ['pine', -0.4, -0.4, 0.08], ['yellow', -0.14, -0.28, 0.08], ['yellow', 0.02, -0.12, 0.06], ['yellow', 0.24, 0.18, 0.05], ['blue', 0.42, -0.36, 0.05], ['orange', 0.42, -0.6, 0.07],
  ['pine', 0.3, -0.24, 0.06], ['yellow', 0.18, -0.5, 0.08], ['blue', 0.06, -0.56, 0.045], ['green', 0.26, -0.4, 0.05], ['red', -0.5, 0.42, 0.045], ['red', -0.64, 0.24, 0.05],
];
const collabshandarbeige = { paints: { red: '#d42c38', crimson: '#a81c44', plum: '#542458', orange: '#ee6c28', green: '#349444', pine: '#1c5c3c', yellow: '#e4cc2c', blue: '#1c74a4', blush: '#f0a8a0', lemon: { c: '#ecdc8c', clear: 0.3 } }, mark(x, y, z) {
  const w = 0.1 * (noise(x * 9, y * 9, z * 9, 7) - 0.5) + 0.08 * (noise(x * 21, y * 21, z * 21, 8) - 0.5);
  if (z > 1) {
    for (const [c, a, b, r] of COLLABS_DROPS) if (hypot(x - a, y - b) - r + w < 0) return c;
    if (line(x, y, 0.62, -0.02, 0.5, -0.32, 0.045) + w < 0) return 'blue';
    if (stroke(x, y, [0.62, 0.74, 0.66, 0.4, 0.64, 0.16], 0.07) + w < 0) return 'yellow';
    const h = avarisDust(x, y, z, 17, 13);
    if (h > 0.98 - 0.26 * (1 - hypot(x, y))) return x + y < -0.1 ? ['red', 'crimson', 'yellow'][floor(h * 971) % 3] : ['green', 'yellow', 'orange', 'blue', 'pine'][floor(h * 971) % 5];
  }
  if (hypot(x + 0.82, y + 0.84, z - 0.8) + 2 * w < 0.2) return 'red';
  if (x < -0.4 && noise(x * 4, y * 4, z * 4, 9) > 0.6) return 'blush';
  return z < 1 && x > abs(y) && y + 2 * w > -0.1 ? 'lemon' : undefined;
} };
const collabsSoft = (v) => max(0, min(1, v * 2));
const collabszephyr = { paints: { frost: { c: '#e4ece8', clear: 0.3 }, sage: { c: '#7ea89c', clear: 0.2 }, moss: { c: '#557f74', clear: 0.2 }, glint: '#fbfdfc', ice: { c: '#c2d4cc', clear: 0.3 } }, mark(x, y, z) {
  if (z > 1 && y > 0.2 && avarisDust(x, y, z, 17, 4) > 0.8) return 'glint';
  // Fine ripples like frost, and a darker heart under the back of the top.
  const a = z > 1 ? y : y < 0 ? -1 + (z - 1) : z - 1, n = noise(x * 3, a * 3, 1, 5), q = noise(x * 8 + 2 * n, a * 5, 1, 6) * 0.3 + noise(x * 19, a * 11 + 2 * n, 2, 7) * 0.34 + noise(x * 2.2, y * 2.2, z * 2.2, 8) * 0.36;
  const c = q + 0.06 - (z > 1 ? 0.2 * collabsSoft(0.6 - hypot(x - 0.05, y - 0.2)) : 0);
  return c > 0.62 ? 'frost' : c > 0.52 ? 'ice' : c < 0.34 ? 'moss' : c < 0.42 ? 'sage' : undefined;
} };
const COLLABS_SHEET = [-0.24, 0.3, -0.3, -0.1, -0.44, -0.56, -0.2, -0.58, -0.12, -0.54, 0.02, -0.6, 0.12, -0.55, 0.3, -0.58, 0.32, -0.1, 0.3, 0.3];
const collabsghost = { paints: { ghost: '#f2f0e4', veil: '#c4c6c4', eye: '#7c8086', frost: '#a8aeb4', smoke: '#7a7e86' }, mark(x, y, z, m) {
  if (m !== 'window') return noise(x * 3, y * 3, z * 3, 4) * 0.6 + noise(x * 9, y * 5, z * 5, 5) * 0.4 > 0.56 ? 'smoke' : undefined;
  if (disc(abs(x - 0.05) - 0.115, y - 0.08, 0.066, 0.1) < 0) return 'eye';
  const d = min(poly(x, y, COLLABS_SHEET), disc(x - 0.03, y - 0.32, 0.28, 0.27)) + 0.04 * (noise(x * 12, y * 12, 1, 3) - 0.5);
  return d < 0 ? 'ghost' : d < 0.05 ? 'veil' : avarisDust(x, y, z, 21, 6) > 0.62 ? 'frost' : undefined;
} };

// Mastiv: dark spots on the dead dog's cheeks and a red patch on his headphones; the fly's headphones are a mesh of cells.
const mastivspots = { paints: { spot: '#173022', red: '#d2442c' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), ax = abs(x);
  if (m === 'light' && disc(v + 0.08, n - 0.02, 0.13, 0.12) < 0) return 'red';
  if (m === 'jowl' && n > 0.2 && min(disc(ax - 0.62, v + 0.24, 0.05, 0.07), disc(ax - 0.52, v + 0.3, 0.045, 0.055), disc(ax - 0.62, v + 0.4, 0.06, 0.05)) < 0) return 'spot';
} };
const mastivcells = { paints: { line: '#3a1c14' }, mark(x, y, z, m) {
  if (m !== 'light') return;
  const a = V(y, z) * 7, b = N(y, z) * 7, k = floor(a), p = b + 0.5 * (k & 1), t = abs(p - floor(p) - 0.5), u = a - k;
  if (t > 0.4 || u < 0.16) return 'line';
} };

// Leo: scrolls on the white parts, a stepped gold line along the sides of the key.
const leoornament = { paints: { gilt: { c: '#c8944a', metal: true } }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'collar' && abs(sin(x * 11) * 0.06 - (v + 0.65)) < 0.03) return 'gilt';
  if (m === 'can' && noise(x * 9, v * 9, N(y, z) * 9, 8) > 0.66) return 'gilt';
  if (m === 'body' && ax > 0.7) { const s = 0.55 + 0.5 * y + (((y * 3.2) % 1 + 1) % 1 < 0.5 ? 0.12 : -0.12); if (abs(z - s) < 0.05 || abs(((y * 6.4) % 1 + 1) % 1 - 0.0) < 0.1 && abs(z - 0.55 - 0.5 * y) < 0.14) return 'gilt'; }
} };

// Nanoform Beowulf: a cross on each cup and on the paws.
const nanobeowulfcross = { paints: { dark: '#4a1a14' }, mark(x, y, z, m) {
  if (m === 'cup' && abs(x) > 1.05) { const a = y - 0.06, b = z - 0.82; if (abs(a) < 0.2 && abs(b) < 0.2 && min(abs(a - b), abs(a + b)) < 0.06) return 'dark'; }
  if (m === 'paw' && y < -0.6) { const a = abs(x) - 0.76, b = z - 0.72; if (abs(a) < 0.1 && abs(b) < 0.1 && min(abs(a - b), abs(a + b)) < 0.028) return 'dark'; }
} };

// Steve in gold: dark patina left standing round the eyes. Mo: a pink corner on the plate, and the lower corner in the color of the key.
const stevepatina = face({ patina: '#5c3a18' }, (x, v, ax, m, a, y, z) => { if (m !== 'eye' && ax < 0.74 && v > -0.12 && v < 0.62 && noise(x * 5, v * 7, z * 5, 4) > 0.42 + 0.9 * abs(v - 0.2)) return 'patina'; });
const mopatch = { paints: { pink: '#f27a86', teal: { c: '#2f9fc0', clear: 0.2 } }, mark(x, y, z, m) {
  if (m !== 'plate') return;
  if (x < -0.18 && y > 0.36 && x + y < 0.4) return 'pink';
  if (x < 0.02 && y < -0.3) return 'teal';
} };

// Aviator v2 'Christmas': a dark tuft under the lower lip.
const aviatortuft = face({ tuft: '#2a6c66' }, (x, v, ax, m) => (m === 'skin' && rect(x - 0.04, v + 0.6 - 0.1 * x, 0.17, 0.05, 0.02) < 0 ? 'tuft' : undefined));

// Aviator v2 'Bloody': half of the face is covered, from the brow down to the teeth.
const aviatorbloody = face({ blood: '#5a2422' }, (x, v, ax, m) => {
  if (m === 'skin' && x < -0.04 - 0.1 * v && v > -0.12 - 0.5 * ax && v < 0.62) return 'blood';
  if ((m === 'hair' || m === 'ball') && x < 0) return 'blood';
  if (m === 'teeth') return 'blood';
});

// Droplet Bros: Wiiso is white with black spots from behind the knobs on.
const dropletspots = {
  paints: { white: '#e4e0e0', black: '#1c1a1e' },
  mark(x, y, z, m) {
    if (m !== 'body' || x < 0.5 || y < 0.24 - 0.3 * (z - 0.5)) return;
    return min(hypot(y - 0.42, z - 0.86), hypot(y - 0.72, z - 0.6), hypot(y - 0.46, z - 0.34)) < 0.09 ? 'black' : 'white';
  },
};

// Beowulf: a star over an arc of light on the visor of the ice bear.
const beofrost = face({ light: '#f4fcff' }, (x, v, ax, m) => {
  if (m !== 'visor') return;
  const a = atan2(x - 0.06, v - 0.52), r = hypot(x - 0.06, v - 0.52), k = abs(((a / PI) * 2) % 1 - 0.5) * 2 < 0.5 ? 1 : 0;
  if (r < 0.08 + (k < 0.5 ? 0.38 : 0.24) * (abs(sin(a * 4 + PI / 2)) ** 7)) return 'light';
  if (abs(hypot(x, v - 0.0) - 0.8) < 0.055 - 0.05 * ax && v > 0.36) return 'light';
});

// Beowulf: every row of the piñata's paper is another color, and so are the hats.
const beopaper = {
  paints: { red: '#e03028', orange: '#f08a24', yellow: '#f4c830', green: '#3aa844', blue: '#2c74d0', sky: '#40b8dc', pink: '#ec4c94' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'fur') return ['green', 'blue', 'orange', 'green', 'yellow', 'orange', 'sky', 'blue', 'green', 'orange', 'red'][((floor((v - 0.2 * x * x) * 7) + 6) % 11 + 11) % 11];
    if (m === 'hair') return ['blue', 'sky', 'pink', 'red', 'pink', 'yellow'][v < 0.3 ? 5 : min(4, max(0, floor((x < 0 ? (v - 0.7) * 0.96 - (x + 0.54) * 0.27 : (v - 0.66) * 0.93 + (x - 0.6) * 0.37) * 8)))];
    if (m === 'horn' && v < 0.3) return 'orange';
    if (m === 'horn' && z > 1.15 && y > 0.2 && sin(z * 40 + x * 30) > 0.2) return 'sky';
  },
};

// Fan Creations: dark chocolate runs through the white in the beard.
const fanveins = {
  paints: { vein: '#8a4a2c' },
  mark(x, y, z, m) {
    if (m !== 'beard') return;
    const v = V(y, z), w = 0.05 * sin(v * 17) + 0.03 * sin(v * 41);
    if (abs(x - 0.12 - 0.22 * (0.2 - v) - w) < 0.018 && v < 0.12 && v > -0.75) return 'vein';
    if (abs(x + 0.24 + 0.34 * (0.2 - v) - 1.4 * w) < 0.018 && v < 0.2 && v > -0.6) return 'vein';
    if (abs(v + 0.14 + 0.7 * (x + 0.5) - w) < 0.018 && x < -0.3 && x > -0.72) return 'vein';
    if (abs(x + 0.02 - w) < 0.018 && v < 0.12 && v > -0.12) return 'vein';
  },
};

// Red hair dipped first in purple and then, at the very ends, in pale teal.
const tourguidedip = face({ purple: '#8850b4', teal: '#a8d8d0', red: '#c8304c' }, (x, v, ax, m, a, y, z) => {
  if (m === 'body' || m === 'hat') return noise(x * 7 + 2 * v, v * 5, z * 5, 8) > 0.64 ? 'red' : undefined;
  if (m === 'bun') return v + 0.3 * ax < 0.86 + 0.1 * noise(x * 9, y * 9, z * 9, 3) ? 'teal' : undefined;
  if (m !== 'hair' || ax < 0.42) return;
  const t = v + 0.24 * (noise(x * 14, v * 2, 1, 5) - 0.5);
  return t < -0.26 ? 'teal' : t < 0.02 ? 'purple' : undefined;
}, -9);

// Green ooze lying on the dome.
const gigenooze = face({ ooze: '#7cd42c' }, (x, v, ax, m) => (m === 'dome' && disc((x + 0.42) * 0.9 + (v - 0.42) * 0.3, v - 0.42 - 0.3 * (x + 0.42), 0.26, 0.13) < 0 ? 'ooze' : undefined));

// The painted face: blue strokes over the eyes and nose, a dot on one cheek, dark hair at the edge.
const albumenstarchild = face({ blue: '#5c50e0', iris: '#5c9cc0', pupil: '#1c1a20', shade: '#8c6a60', dark: '#2a2224' }, (x, v, ax, m) => {
  if (m === 'eye') return disc(ax - 0.31, v - 0.42, 0.03) < 0 ? 'pupil' : disc(ax - 0.31, v - 0.42, 0.075) < 0 ? 'iris' : undefined;
  if (m !== 'visor') return;
  if (stroke(x, v, [-0.64, 0.24, -0.4, 0.38], 0.04) < 0 || stroke(x, v, [0.46, 0.34, 0.66, 0.1], 0.04) < 0 || disc(x + 0.32, v - 0.18, 0.07) < 0) return 'blue';
  if (stroke(x, v, [-0.15, 0.44, -0.13, 0.16], 0.045) < 0 || stroke(x, v, [0.12, 0.44, 0.14, 0.16], 0.045) < 0) return 'blue';
  if (stroke(ax, v, [0.14, 0.58, 0.32, 0.63, 0.5, 0.57], 0.03) < 0) return 'dark';
  if (disc(x, v - 0.05, 0.14, 0.03) < 0) return 'shade';
  if (disc(x, v - 0.34, 0.7, 0.56) > 0) return 'dark';
});

export const ART31 = {
  glacialparadise, glacialwater, immortalheat, immortalblood, ephemeraloblivion, ephemeralredemption, regalperiwinkle, regalallium,
  euphoricbutterfly, euphoricaster, heartbreakdiamond, heartbreakstrangelove, gudakofiery, gudakogolden, saetherealbliss,
  saroyalethereal, quakexueyu, seasonalmistletoe, seasonalchronic, seasonalhibana, seasonalamai, seasonalelysium, writingfate,
  writingheliu, writingrestless, writingace, writingmastery, chibigura, chibibloop, chibimeku, chibi002, chibipeko, symbolinugami,
  symboldiva, symbolkumiho, symboloblivion, symboldna, blanksjoyboy, blankssusu, aerispaint, aerisribbon, clovadiamond, clovacrest,
  spedoplate, onepieceflame, pixelmictlan, kamimictlan, sleepingbeautymoss, sleepingbeautyprank, bubblemcfinspots, redeyestoonember,
  lepanthesgold, lepanthessilver, altissesmoke, altissestain, rotalaveil, rotalamint, avarisadastra, avarisigno, telorrcarnage,
  telorrsui, balathferric, ergauxantares, malaxischroma, otateagold, syllaionau, tentyrachalcolithic, collabssoyamilk,
  collabszenpond, collabshandarbeige, collabszephyr, collabsghost, stevepatina, mopatch, mastivspots, mastivcells, leoornament,
  nanobeowulfcross, dropletspots, beofrost, beopaper, fanveins, aviatortuft, aviatorbloody, tourguidedip, gigenooze,
  albumenstarchild,
};
