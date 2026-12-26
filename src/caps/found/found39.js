// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, smax, smin, smooth, ball, egg, limb, slab, cap, scales, tube } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { metal, sunk, raised, flat, above, DSA, path, edge, word, disc, line, poly, rect, anod, shiny } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, round, sqrt, PI } = Math;

/** Can anything within r of this point be nearer than what is there already? To skip the small parts wherever they don't matter. */
const near = (x, y, z, r, k = 0) => hypot(x, y, z) - r < dist() + k;

// --- mountainblocks: DSA Hardwood ----------------------------------------
// A plain low key turned from one piece of walnut or cherry, with the grain running from left to right. Some have ESC engraved.
const grain = (x, y, z) => {
  const a = sin(y * 23 + 1.6 * sin(x * 1.9 + 0.6) + z * 15 + 0.7 * sin(x * 4.3 - y * 3));
  if (a > 0.9) paint(-1, 1);
};
const wooden = (draw) => metal((u, v, x, y, z) => { draw(u, v); }, { ...DSA, high: 0.95, edge: 0.05, corner: 0.15, sides: grain });
const WALNUT = { body: { c: '#78645a', matte: true }, grain: { c: '#62514a', matte: true }, cut: '#3a2c25' }, CHERRY = { body: { c: '#cc9b75', matte: true }, grain: { c: '#b98560', matte: true }, cut: '#80502e' };
found('mountainblocks-dsa-hardwood', 'body grain cut', { grain: 'body', cut: 'body' }, wooden(() => {}), {
  shapes: { esc: { map: wooden((u, v) => sunk(word(u, v, 'ESC', { cv: 0.08, tall: 0.27, r: 0.028, gap: 0.4 }), 2, 0.05)), step: 0.85, of: (name) => name.endsWith('ESC') } },
  list: [['Walnut', WALNUT, 'Walnut with a plastic stem'], ['Cherry', CHERRY, 'Cherry wood with a plastic stem'],
    ['Walnut ESC', WALNUT, 'Walnut with a plastic stem, engraved'], ['Cherry ESC', CHERRY, 'Cherry wood with a plastic stem, engraved']],
});

// --- Monokei: Zimo Dragon ------------------------------------------------
// A white top held by a magnet on a green foot, with one of the three dragon tiles of mahjong cut into it: the empty frame, 中 or 發.
const twoPart = (draw) => metal(draw, { edge: 0.07, corner: 0.17, sides: (x, y, z) => {
  paint(z - 0.71, 1);
} });
const HAIR = [[-0.28, 0.365, -0.1, 0.365, -0.05, 0.31, -0.22, 0.13, -0.4, 0.035], [-0.35, 0.265, -0.24, 0.15], [-0.2, 0.09, -0.14, 0.04, -0.14, -0.08, -0.31, -0.08, -0.32, -0.2, -0.18, -0.22, -0.12, -0.28, -0.14, -0.4, -0.22, -0.43, -0.33, -0.385],
  [-0.05, 0.31, 0.16, 0.16, 0.24, 0.1, 0.39, 0.075], [0.15, 0.36, 0.05, 0.25], [0.29, 0.28, 0.16, 0.16, 0.18, -0.03, 0.27, -0.08, 0.37, -0.01, 0.35, 0.08], [0.17, 0.065, 0, 0.065, 0.01, -0.08, -0.03, -0.085],
  [-0.02, -0.195, 0.31, -0.19, 0.2, -0.34, -0.03, -0.43], [0.06, -0.29, 0.2, -0.38, 0.4, -0.405]];
const zimo = { body: { c: '#eeedea', matte: true }, foot: '#0f8a45', red: '#cc2a28', leaf: '#2f8f58', blue: '#1f55b4' }, held = 'Two metal parts held by a magnet, colored recess';
found('monokei-zimo-dragon', 'body foot red leaf blue', {}, twoPart((u, v) => {
  const f = rect(u, v, 0.365, 0.4, 0.11);
  sunk(edge(f, 0.031), 4, 0.04);
  sunk(edge(f + 0.12, 0.031), 3, 0.04);
}), {
  shapes: {
    red: { map: twoPart((u, v) => sunk(min(edge(rect(u, v - 0.015, 0.35, 0.145, 0.09), 0.05), line(u, v, 0, 0.37, 0, -0.44, 0.05)), 2, 0.06)), step: 0.85, of: (name) => name === 'Red Dragon' },
    green: { map: twoPart((u, v) => { let d = 1; for (const p of HAIR) d = min(d, path(u, v, p, 0.043)); sunk(d, 3, 0.06); }), step: 0.85, of: (name) => name === 'Green Dragon' },
  },
  list: [['White Dragon', zimo, held], ['Red Dragon', zimo, held], ['Green Dragon', zimo, held]],
});

// --- Moistcaps: Alien ----------------------------------------------------
// The head of a gray alien in low relief, as large as the top of the key: two great slanting eyes cut deep, two nostrils and a small mouth with teeth.
const GRAY = [-0.3, 0.72, 0, 0.72, 0.22, 0.69, 0.41, 0.57, 0.54, 0.36, 0.57, 0.14, 0.52, -0.12, 0.4, -0.36, 0.22, -0.6, 0.09, -0.72, 0, -0.74, -0.3, -0.74];
const STARE = [0.07, -0.29, 0.085, -0.02, 0.17, 0.13, 0.32, 0.24, 0.47, 0.28, 0.53, 0.19, 0.49, 0, 0.38, -0.16, 0.2, -0.28];
found('moistcaps-alien-dabluedee', 'body eye', { eye: 'body' }, metal((u, v) => {
  const a = abs(u), d = poly(a, v, GRAY), e = poly(a, v, STARE);
  sunk(edge(d - 0.015, 0.02), 0, 0.03);
  add(smax(d, above() - 0.02 - 0.075 * sqrt(clamp(-d / 0.22)), 0.03) * 0.75, 0);
  melt(max(edge(e - 0.025, 0.02), above() - 0.11, -above()), 0.03, 0);
  carve(max(e, -above() + 0.005), 0.015, 1);
  carve(max(min(disc(a - 0.055, v + 0.37, 0.028, 0.04), rect(u, v + 0.535, 0.125, 0.045, 0.02)), -above() + 0.03), 0.01, 1);
}, { edge: 0.035, corner: 0.13 }), { step: 0.7, list: [
  ['DaBlueDee', { body: { c: '#3440cc', clear: 0.45 }, eye: { c: '#2430ac', clear: 0.45 } }],
  ['Meteor Dust', { body: { c: '#a3a7b0', clear: 0.35 }, eye: { c: '#73757c', clear: 0.35 } }],
  ['Greenie', { body: { c: '#167a5c', clear: 0.5 }, eye: { c: '#0c5440', clear: 0.5 } }],
  ['Lemon Sneeze', { body: { c: '#d9d534', clear: 0.45 }, eye: { c: '#bcb71c', clear: 0.45 } }],
] });

// --- MKC: Pop Up Aluminum ------------------------------------------------
// A tall silver key with a bold picture on top: a dragon standing between deep pockets, a cute skull, or a skull and crossbones.
// The ones with logos and characters of others are left out.
const OEM4 = { wx: 0.67, wy: 0.76, cy: 0.1, high: 1.22, tilt: -0.05, dish: 0.02, edge: 0.035, corner: 0.14 };
const POCKETS = [
  [-0.45, 0.35, -0.28, 0.46, -0.05, 0.49, 0.06, 0.55, 0.15, 0.48, 0.11, 0.36, -0.03, 0.29, -0.26, 0.26, -0.39, 0.2],
  [-0.36, -0.05, -0.2, 0.08, 0.01, 0.1, 0.15, 0.17, 0.27, 0.28, 0.32, 0.18, 0.27, 0.07, 0.1, -0.03, -0.1, -0.09, -0.27, -0.15],
  [0.35, 0.7, 0.43, 0.74, 0.54, 0.65, 0.47, 0.59, 0.45, 0.49, 0.37, 0.55], [0.35, 0.44, 0.43, 0.44, 0.5, 0.33, 0.47, 0.19, 0.4, 0.28], [0.32, 0.11, 0.39, 0.14, 0.41, 0, 0.34, -0.1, 0.29, -0.02],
  [-0.29, 0.7, -0.18, 0.74, -0.19, 0.64, -0.26, 0.58], [0.06, 0.79, 0.15, 0.8, 0.16, 0.69, 0.06, 0.7], [-0.56, -0.1, -0.51, -0.18, -0.43, -0.19, -0.43, -0.34, -0.51, -0.38, -0.57, -0.28],
  [-0.42, -0.42, -0.36, -0.32, -0.28, -0.4, -0.2, -0.36, -0.1, -0.43, 0.02, -0.58, 0.02, -0.74, -0.07, -0.66, -0.13, -0.57, -0.25, -0.6, -0.36, -0.53, -0.43, -0.66, -0.5, -0.68],
  [-0.08, -0.34, 0, -0.3, 0.05, -0.38, 0.12, -0.45, 0.19, -0.42, 0.27, -0.5, 0.25, -0.65, 0.12, -0.64, 0.04, -0.52], [0.13, -0.28, 0.2, -0.21, 0.32, -0.21, 0.42, -0.34, 0.5, -0.46, 0.53, -0.58, 0.48, -0.7, 0.41, -0.65, 0.37, -0.5, 0.26, -0.4, 0.14, -0.4]];
const WORM = [-0.4, 0.43, -0.16, 0.57, 0.1, 0.61, 0.24, 0.44, 0.1, 0.27, -0.15, 0.19, -0.4, 0.05, -0.44, -0.12, -0.3, -0.27, -0.05, -0.27, 0.1, -0.16, 0.28, -0.12, 0.42, -0.28];
const CUTE = [-0.5, 0.67, 0, 0.67, 0.25, 0.63, 0.46, 0.49, 0.58, 0.26, 0.58, 0.04, 0.5, -0.2, 0.42, -0.32, 0.43, -0.5, 0.33, -0.57, 0.21, -0.53, 0.165, -0.45, 0.1, -0.54, 0, -0.58, -0.5, -0.58];
const silver = { body: anod('#c6c9cc'), pit: '#2a2b30', relief: shiny('#d2d5d9'), cut: '#83878d' }, red = { body: anod('#d0333c'), pit: '#5e1218', relief: anod('#dc4048'), cut: '#8c1c24' }, alu = 'Polished aluminium';
const popUp = (draw) => metal(draw, OEM4);
found('mkc-pop-up-aluminum', 'body pit relief cut', { pit: 'body', relief: 'body', cut: 'pit' }, popUp((u, v) => {
  let d = min(disc(u + 0.17, v + 0.2, 0.055), disc(u - 0.14, v + 0.07, 0.04), disc(u + 0.17, v - 0.565, 0.055, 0.045));
  for (const p of POCKETS) d = min(d, poly(u, v, p));
  sunk(d - 0.012, 1, 0.09);
  flat(path(u, v, WORM, 0.12), 2);
}), {
  shapes: {
    skull: { map: popUp((u, v) => {
      const a = abs(u), d = poly(a, v, CUTE), r = hypot(a - 0.24, v - 0.14);
      raised(d, 2, 0.1, 0.04);
      carve(max(r - 0.155, -above() + 0.01), 0.015, 1);
      add(max(hypot(r, above() + 0.06) - 0.13, r - 0.12), 2);
    }), step: 0.8, of: (name) => name.startsWith('Adorable') },
    bones: { map: popUp((u, v) => {
      const a = abs(u), b = abs(v - 0.03), s = min(rect(u, v - 0.16, 0.3, 0.22, 0.14), rect(u, v + 0.16, 0.2, 0.19, 0.06));
      raised(min(line(a, b, 0, 0, 0.42, 0.52, 0.07), disc(a - 0.38, b - 0.62, 0.095), disc(a - 0.51, b - 0.5, 0.095)), 2, 0.07, 0.04);
      raised(s, 2, 0.12, 0.04);
      carve(max(min(disc(a - 0.135, v - 0.13, 0.085, 0.095), disc(u, v + 0.08, 0.045, 0.065)), -above() + 0.03), 0.01, 1);
    }), step: 0.8, of: (name) => name === 'Skull and Crossbones' },
  },
  list: [['Dragon', silver, alu], ['Adorable Skull', silver, alu], ['Skull and Crossbones', silver, alu], ['Adorable Skull in red', red, 'Red anodised aluminium']],
});

// --- Meletrix: Bear ------------------------------------------------------
// A bear hugging the key: a lightning bolt over one eye and a star over the other, a white muzzle and a wide crooked grin with pointed
// teeth and one jewel, paws over the front edge and a belt with a buckle between them. Its face is drawn as seen from 65 degrees above the front.
const BOLT = [-0.83, 0.42, -0.52, 0.42, -0.42, 0.53, -0.2, 0.19, -0.44, 0.27, -0.58, 0.1], SPARK = [-0.12, 0.68, -0.32, 0.46, -0.2, 0.3], STARE4 = [0.2, 0.58, 0.36, 0.47, 0.54, 0.56, 0.46, 0.38, 0.55, 0.2, 0.36, 0.3, 0.17, 0.21, 0.28, 0.4];
const GRIN = [-0.38, -0.08, -0.4, -0.3, -0.33, -0.43, -0.19, -0.51, 0.1, -0.51, 0.3, -0.43, 0.48, -0.31, 0.62, -0.16, 0.71, 0.1, 0.58, 0.02, 0.35, -0.08, 0, -0.1], JAW = [-0.47, -0.16, -0.47, -0.32, -0.4, -0.46, -0.25, -0.56, -0.08, -0.59, 0.12, -0.58, 0.33, -0.51, 0.52, -0.39, 0.67, -0.24, 0.77, -0.08, 0.81, 0.08, 0.79, 0.19, 0.71, 0.25];
found('meletrix-bear', 'body eye pad nail muzzle mouth tooth gem belt buckle nose', { pad: 'eye', nail: 'pad', nose: 'pad' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.12, 0, 0.95), 0);
  const a = abs(x);
  if (dist() > 0.75) return dist() - 0.62;
  const v = y * 0.91 + z * 0.41, H = egg(x, y + 0.12, z - 0.84, 0.87, 0.86, 0.63);
  melt(H, 0.1, 0);
  melt(limb(a, y, z, 0.86, 0.1, 0.62, 0.8, -0.72, 0.66, 0.16, 0.2), 0.08, 0);
  if (near(a - 0.63, y + 0.86, z - 0.6, 0.29)) add(egg(a - 0.63, y + 0.86, z - 0.6, 0.27, 0.25, 0.29), 0);
  if (near(a - 0.65, y - 0.33, z - 1.21, 0.36)) {
    add(egg(a - 0.68, y - 0.38, z - 1.2, 0.31, 0.25, 0.31), 0);
    add(egg(a - 0.57, y - 0.13, z - 1.31, 0.145, 0.1, 0.15), 2);
  }
  if (dist() > 0.35) return dist() - 0.25;
  if (y < 0.4 && H < 0.3) {
    const g = poly(x, v, GRIN);
    if (v < 0.4 && z > 0.62 + 0.45 * (y + 1)) {
      melt(hypot(path(x, v, JAW, 0), H - 0.01) - 0.085, 0.05, 0);
      carve(max(g, -H - 0.2), 0.03, 5);
      if (g < 0.06) {
        add(min(limb(x, v, H, -0.15, -0.1, -0.02, -0.13, -0.27, -0.02, 0.085, 0.02), limb(x, v, H, 0.06, -0.12, -0.02, 0.05, -0.32, -0.01, 0.1, 0.02), limb(x, v, H, 0.28, -0.1, -0.02, 0.26, -0.27, -0.01, 0.1, 0.02),
          limb(x, v, H, 0.49, -0.03, -0.02, 0.45, -0.17, -0.02, 0.08, 0.02), limb(x, v, H, 0.65, 0.07, -0.02, 0.6, -0.07, -0.02, 0.065, 0.02)) * 0.8, 6);
        add(min(limb(x, v, H, -0.04, -0.46, -0.03, -0.04, -0.3, -0.03, 0.095, 0.02), limb(x, v, H, 0.18, -0.44, -0.03, 0.16, -0.24, -0.03, 0.105, 0.02), limb(x, v, H, 0.39, -0.31, -0.03, 0.37, -0.18, -0.03, 0.08, 0.02)) * 0.8, 6);
        add(ball(x + 0.25, v + 0.36, H + 0.02, 0.1) * 0.85, 7);
      }
      if (near(x + 0.03, y + 0.63, z - 1.32, 0.45)) add(smin(egg(x + 0.21, y + 0.64, z - 1.29, 0.21, 0.21, 0.18), egg(x - 0.14, y + 0.61, z - 1.31, 0.23, 0.19, 0.18), 0.1), 4);
      if (near(x + 0.04, y + 0.62, z - 1.47, 0.11)) add(egg(x + 0.04, y + 0.62, z - 1.47, 0.11, 0.09, 0.07), 10);
    }
    if (v > 0.05 && v < 0.75) add(max(min(poly(x, v, BOLT), poly(x, v, SPARK), poly(x, v, STARE4) - 0.02), abs(H) - 0.085) * 0.8, 1);
  }
  if (y < -0.7 && z < 1) {
    const t = atan2(z - 0.42, x), q = disc(x, z - 0.42, 0.4, 0.29) + 0.02 * cos(t * 14);
    add(smax(q, abs(y + 0.9) - 0.12, 0.05), 8);
    add(max(hypot(x, z - 0.4) - 0.17, abs(y + 0.95) - 0.14), 9);
    carve(max(abs(hypot(x, z - 0.4) - 0.09) - 0.02, -1.05 - y), 0.01, 9);
    add(min(ball(a - 0.6, y + 1.09, z - 0.76, 0.075), ball(a - 0.58, y + 1.12, z - 0.59, 0.075), ball(a - 0.6, y + 1.08, z - 0.43, 0.075)), 3);
  }
  if (y > 0.6) add(egg(x, y - 0.93, z - 0.62, 0.3, 0.07, 0.16), 8);
  return dist();
}, { step: 0.7, list: [
  ['Pink', { body: '#f4c6cc', eye: '#d99fb2', pad: '#e8646e', muzzle: '#f8f4f0', mouth: '#7c3c4c', tooth: '#b8788a', gem: { c: '#e08a14', clear: 0.5 }, belt: '#b0687c', buckle: '#ece8e8' }],
  ['Black', { body: '#2c2b30', eye: '#dc3030', muzzle: '#f4f2ee', mouth: '#17161a', tooth: '#96969a', gem: { c: '#d8860e', clear: 0.5 }, belt: '#d8c4e0', buckle: '#5c3a9c', nose: '#26252a' }],
  ['Brown', { body: '#6a4232', eye: '#a87a4c', pad: '#f0a08c', nail: '#c08c58', muzzle: '#f4dcc0', mouth: '#2c1a14', tooth: '#efe6d8', gem: { c: '#a8641c', clear: 0.5 }, belt: '#d8c8b8', buckle: '#e8dccc' }],
  ['Gray', { body: '#8c8a90', eye: '#96d8d2', pad: '#1c8458', muzzle: '#f6f6f4', mouth: '#38363c', tooth: '#c4c2c4', gem: { c: '#8a8a90', flake: '#ffffff', density: 0.3 }, belt: '#dce6e2', buckle: '#178250' }],
  ['Blue', { body: '#6cb0c8', eye: '#eaec4c', pad: '#e4a8d0', nail: '#e6e440', muzzle: '#f6f4f2', mouth: '#2c4450', tooth: '#a4a8b0', gem: { c: '#b06818', clear: 0.5 }, belt: '#e4e6e8', buckle: '#e8e63c' }],
  ['Purple', { body: { c: '#b868ae', clear: 0.5, flake: '#f0d0ee', density: 0.1 }, eye: '#f6e08c', pad: '#8a44a0', muzzle: '#f6ecd4', mouth: { c: '#8c4488', clear: 0.4 }, tooth: '#9a84d4', gem: { c: '#d87a14', clear: 0.5 }, belt: '#7458b0', buckle: '#e4dccc' }],
] });

// --- MOO·OON x Keykobo: Bloom --------------------------------------------
// A white furry beast in a folded robe, looking down over the front edge: a lotus of clear glittering resin with two horns grows on its
// head, two big petals hang on either side, and it wears a collar with a round jewel and a jewel on each shoulder.
const VISOR = [-0.3, -0.62, 0, -0.62, 0.22, -0.4, 0.5, -0.16, 0.44, 0.02, 0.2, -0.1, -0.3, -0.1];
found('moo-oon-x-keykobo-bloom', 'body trim jewel face nose eye crystal deep spark', { nose: 'face', deep: 'crystal', spark: 'crystal' }, (x, y, z) => {
  begin();
  const a = abs(x);
  add(cap(x, y, z, 0.84, 0.16, 0, 0.9), 0);
  if (dist() > 0.85) return dist() - 0.7;
  if (near(a - 0.68, y + 0.62, z - 0.42, 0.48, 0.1)) melt(egg(a - 0.68, y + 0.62, z - 0.42, 0.36, 0.44, 0.48), 0.1, 0);
  if (near(a - 0.76, y + 0.42, z - 0.84, 0.26, 0.08)) melt(egg(a - 0.76, y + 0.42, z - 0.84, 0.23, 0.26, 0.26), 0.08, 0);
  if (dist() < 0.12) swell(0.022 * sin(13 * z + 7 * a + 2.5 * sin(4 * y + 3 * a)) * smooth(1, 0.7, z));
  if (near(a - 0.8, y + 0.54, z - 0.94, 0.18, 0.02)) melt(egg(a - 0.8, y + 0.54, z - 0.94, 0.13, 0.17, 0.18), 0.02, 2);
  const horn = min(limb(a, y, z, 0.28, 0.34, 1.2, 0.38, 0.62, 1.42, 0.16, 0.12), limb(a, y, z, 0.38, 0.62, 1.42, 0.52, 0.86, 1.62, 0.12, 0.03)), b = min(dist(), horn, hypot(x, y + 0.1, (z - 0.7) * 1.05) - 1.05);
  if (b > 0.3) return b - 0.12;
  if (near(x, y + 0.72, z - 0.86, 0.75)) add(max(hypot(hypot(x, (y + 0.52) * 0.95) - 0.56, (z - 0.88 - 0.12 * (y + 1)) * 0.8) - 0.075, y + 0.42), 1);
  if (near(x, y + 1, z - 0.4, 0.55)) {
    add(smax(hypot(x, z - 0.58) - 0.23, abs(y + 0.99) - 0.13, 0.05), 1);
    add(egg(x, y + 1.08, z - 0.58, 0.155, 0.1, 0.155), 2);
    add(min(limb(a, y, z, 0.39, -1.0, 0.66, 0.31, -1.02, 0.36, 0.06, 0.085), limb(a, y, z, 0.31, -1.02, 0.36, 0.13, -1.02, 0.2, 0.085, 0.06), limb(a, y, z, 0.28, -1.02, 0.28, 0.42, -1.0, 0.06, 0.08, 0.05)), 1);
  }
  // the crown
  if (near(x, y - 0.12, z - 1.2, 0.85, 0.08)) {
    if (near(x, y - 0.24, z - 1.0, 0.68)) add(egg(x, y - 0.24, z - 1.0, 0.68, 0.6, 0.34), 7);
    melt(smax(poly(a, y, VISOR), abs(z - 1.46 + 0.35 * hypot(a, 0.12) + 0.12 * y) - 0.09, 0.08) * 0.9, 0.05, 6);
    add(limb(x, y, z, 0, -0.5, 1.43, 0, -0.08, 1.42, 0.03, 0.1), 6);
    add(min(egg(x, y - 0.26, z - 1.36, 0.17, 0.15, 0.27), limb(a, y, z, 0.17, 0.06, 1.3, 0.27, 0.2, 1.52, 0.1, 0.055)), 8);
    if (near(x, y - 0.4, z - 1.25, 0.75)) add(min(limb(a, y, z, 0.14, 0.46, 1.22, 0.3, 0.62, 1.42, 0.12, 0.06), limb(a, y, z, 0.4, 0.4, 1.14, 0.64, 0.62, 1.34, 0.14, 0.04), limb(a, y, z, 0.44, 0.12, 1.2, 0.6, 0.24, 1.36, 0.1, 0.04)), 6);
  }
  add(horn, 6);
  paint(max(horn - 0.01, 1.5 - z), 1);
  // the petals at its sides
  if (near(a - 0.74, y, z - 1.2, 0.62)) {
    add(smin(egg(a - 0.74, y + 0.28, z - 1.28, 0.27, 0.18, 0.18), limb(a, y, z, 0.74, -0.32, 1.24, 0.58, -0.42, 1.0, 0.17, 0.07), 0.08), 1);
    add(min(limb(a, y, z, 0.6, -0.1, 1.22, 0.74, 0.16, 1.26, 0.09, 0.1), limb(a, y, z, 0.74, 0.16, 1.26, 0.86, 0.34, 1.36, 0.1, 0.12)), 1);
  }
  // the head
  if (near(x, y + 0.68, z - 1.14, 0.66, 0.12)) {
    const h = egg(x, y + 0.6, z - 1.1, 0.5, 0.48, 0.42), wool = h < 0.12 && z < 1.42 ? 0.032 * sin(17 * x + 3 * sin(9 * z)) * sin(15 * z - 5 * y) * smooth(1.42, 1.2, z) : 0;
    add(h - wool, 3);
    if (near(x, y + 0.93, z - 1.12, 0.35, 0.12)) melt(egg(x, y + 0.93, z - 1.12, 0.31, 0.24, 0.26) - wool, 0.12, 3);
    melt(limb(a, y, z, 0.16, -0.74, 1.4, 0.41, -0.46, 1.4, 0.09, 0.12), 0.08, 3);
    melt(ball(a - 0.1, y + 1.1, z - 1.09, 0.11), 0.03, 3);
    add(limb(a, y, z, 0.345, -0.85, 1.21, 0.34, -0.76, 1.43, 0.125, 0.03), 5);
    if (near(x, y + 1.06, z - 1.26, 0.15)) add(egg(x, y + 1.06, z - 1.26, 0.15, 0.1, 0.1), 4);
  }
  return dist();
}, { step: 0.75, list: [
  ['Dawn', { body: '#e9dcea', trim: '#a56bb0', jewel: '#a01c70', face: '#f8f6f0', nose: '#dcbfd8', eye: '#2a2036', crystal: { c: '#e2cfe6', clear: 0.5, flake: '#ff8fd0', density: 0.12 }, deep: { c: '#7c6282', clear: 0.4, flake: '#9fe8f4', density: 0.3 }, spark: { c: '#d8b8dc', clear: 0.5, flake: '#ffb03c', density: 0.35 } }],
  ['Twilight', { body: '#94659f', trim: '#94206c', jewel: '#ebe4f0', face: '#f6f4ee', nose: '#d9bcd8', eye: '#dccadf', crystal: { c: '#c4a6cc', clear: 0.5, flake: '#ffc860', density: 0.12 }, deep: { c: '#5c4464', clear: 0.4, flake: '#7ce4b4', density: 0.3 }, spark: { c: '#b48cc0', clear: 0.5, flake: '#ff8c5c', density: 0.35 } }],
] });

// --- MiLuxKey: Bruto -----------------------------------------------------
// A roaring brute that fills the key: a round stone between two plates on its forehead, a deep V of brows, a wide open mouth with a row of teeth,
// a tongue and two fangs, and a thick ringed tusk down each side that curls in before the jaw. Drawn as seen from 60 degrees above the front.
const MAW = [-0.1, 0.0, 0, 0.0, 0.17, -0.05, 0.32, -0.19, 0.42, -0.42, 0.41, -0.62, 0.3, -0.78, 0.14, -0.85, 0, -0.86, -0.1, -0.86], ARCH = [0, 0.08, 0.2, 0.02, 0.37, -0.13, 0.49, -0.38], CHIN = [0.5, -0.5, 0.48, -0.68, 0.35, -0.86, 0.17, -0.94, 0, -0.96];
const BROW = [0.03, 0.29, 0.28, 0.42, 0.6, 0.6], CHEEK = [0.2, 0.08, 0.42, 0.18, 0.6, 0.42], CHEEK2 = [0.48, -0.12, 0.62, 0.06, 0.74, 0.32], NOSE = [0, 0.3, 0, 0.12], PLATE = [0, 0.14, 0.15, 0.08, 0.15, -0.07, 0.02, -0.14, -0.13, -0.05, -0.13, 0.09];
const TUSK = [0.74, 0.5, 1.02, 0.13, 0.83, 0.12, 0.98, 0.15, 0.86, -0.32, 0.84, 0.17, 0.82, -0.72, 0.68, 0.17], TIP = [0.82, -0.72, 0.68, 0.19, 0.75, -0.96, 0.54, 0.17, 0.58, -1.05, 0.42, 0.12, 0.34, -1.13, 0.36, 0.03];
found('miluxkey-bruto', 'body pit tooth', { tooth: 'body' }, (x, y, z) => {
  begin();
  const a = abs(x);
  add(cap(x, y, z, 0.86, 0.12, 0, 0.94), 0);
  if (dist() > 0.7) return dist() - 0.5;
  const w = 0.87 * y + 0.5 * z - 0.52, H = smin(egg(x, y - 0.32, z - 0.86, 0.84, 0.66, 0.46), egg(x, y + 0.38, z - 0.8, 0.66, 0.68, 0.48), 0.15);
  melt(H, 0.08, 0);
  if (dist() > 0.45) return dist() - 0.28;
  // the tusks
  const q = tube(a, y, z, TUSK);
  if (q < 0.2) add((q - 0.035 * cos(38 * (y - 0.5 * z))) * 0.9, 0);
  if (near(a - 0.6, y + 0.93, z - 0.52, 0.5)) add(tube(a, y, z, TIP), 2);
  if (dist() > 0.3) return dist() - 0.18;
  const on = (p, r, up = 0) => hypot(path(a, w, p, 0), H - up) - r;
  if (y > 0.3 && z > 0.8 && dist() < 0.1) swell(0.045 * scales(x + 0.1, y * 0.9 - z * 0.7, 0.34, 0.22) - 0.02);
  if (H < 0.35 && y < 0.75) {
    // brows, eyes and the ridges of the cheeks
    if (w > -0.25) {
      if (w > 0.1) melt(on(BROW, 0.07, 0.04), 0.04, 0);
      if (w > -0.1) melt(on(CHEEK, 0.07), 0.04, 0);
      if (a > 0.3) melt(on(CHEEK2, 0.075), 0.04, 0);
      carve(egg(a - 0.32, w - 0.27, H - 0.03, 0.12, 0.045, 0.1), 0.02, 1);
      melt(on(NOSE, 0.075, 0.05), 0.05, 0);
      melt(egg(a - 0.12, w - 0.15, H - 0.05, 0.1, 0.075, 0.09), 0.03, 0);
      carve(ball(a - 0.13, w - 0.14, H - 0.15, 0.045), 0.02, 1);
    }
    // the mouth
    if (w < 0.2) {
      if (w > -0.55) melt(on(ARCH, 0.085, 0.03), 0.04, 0);
      if (w < -0.3) melt(on(CHIN, 0.1, 0.0), 0.05, 0);
      const m = poly(a, w, MAW);
      carve(max(m, -H - 0.3), 0.03, 1);
      if (m < 0.1) {
        add(min(limb(a, w, H, 0.07, 0, -0.03, 0.065, -0.2, -0.02, 0.07, 0.045), limb(a, w, H, 0.2, -0.05, -0.03, 0.19, -0.24, -0.02, 0.068, 0.04), limb(a, w, H, 0.31, -0.17, -0.04, 0.28, -0.33, -0.03, 0.06, 0.035), limb(a, w, H, 0.4, -0.31, -0.05, 0.35, -0.44, -0.04, 0.055, 0.03)), 2);
        add(smax(egg(x, w + 0.6, H + 0.17, 0.21, 0.27, 0.1), -(abs(x) - 0.012 + max(0, H + 0.12)), 0.03), 0);
      }
      if (w < -0.2 && a < 0.6) add(min(limb(a, w, H, 0.29, -0.8, 0.02, 0.32, -0.62, 0.08, 0.12, 0.09), limb(a, w, H, 0.32, -0.62, 0.08, 0.29, -0.42, 0.11, 0.09, 0.02)), 2);
    }
    // the stone and the plates
    if (w > 0.2) add(egg(x, w - 0.55, H - 0.04, 0.2, 0.2, 0.17), 2);
    if (w > 0.4) add(smax(poly(a - 0.37, w - 0.76, PLATE), abs(H) - 0.12, 0.02), 2);
  }
  return dist();
}, { step: 0.68, list: [
  ['MILUXKEY-01', { body: shiny('#c4a250'), pit: '#4e3a18' }, 'Cast, gold colored'], ['MILUXKEY-02', { body: shiny('#9c683e'), pit: '#38200f' }, 'Cast, bronze colored'],
  ['MILUXKEY-03', { body: shiny('#6a6a70'), pit: '#1a1a1c' }, 'Cast, gunmetal colored'], ['MILUXKEY-04', { body: anod('#dfe0d8'), pit: '#8f8b78' }, 'Cast, pearl white'],
] });

// --- Namong: 3D Kohaku ---------------------------------------------------
// A pond on a block of green waves: a rough copper slab with a white and green koi curled across it, a yellow lotus and a lily pad.
const PATCH = [[-0.2, -0.33, -0.13, -0.2, -0.06, -0.22, -0.04, -0.35, -0.12, -0.42, -0.2, -0.39], [0.06, -0.47, 0.09, -0.25, 0.17, -0.16, 0.26, -0.24, 0.22, -0.4, 0.12, -0.47],
  [0.04, -0.02, 0.1, 0.07, 0.16, 0.1, 0.17, 0.2, 0.23, 0.24, 0.29, 0.2, 0.22, 0.07, 0.12, -0.07, 0.05, -0.07], [0.27, -0.07, 0.38, 0.1, 0.43, 0.17, 0.51, 0.05, 0.49, -0.08, 0.37, -0.12, 0.33, -0.2],
  [0.28, 0.36, 0.31, 0.55, 0.36, 0.58, 0.38, 0.45, 0.35, 0.34], [0.43, 0.35, 0.44, 0.55, 0.52, 0.5, 0.53, 0.35, 0.48, 0.28]];
const KOI = [-0.25, -0.55, 1.18, 0.195, -0.02, -0.37, 1.19, 0.245, 0.26, -0.12, 1.2, 0.25, 0.42, 0.15, 1.19, 0.205, 0.45, 0.42, 1.2, 0.155, 0.4, 0.68, 1.23, 0.1];
found('namong-3d-kohaku', 'body slab koi patch eye lily lotus heart', {}, (x, y, z) => {
  begin();
  add(cap(x, y - 0.02, z, 0.94, 0.12, 0, 0.98), 0);
  if (dist() > 0.6) return dist() - 0.45;
  if (dist() < 0.15) swell(0.045 * sin(21 * z + 1.5 * sin(5.2 * x + 1) + 1.5 * sin(5.2 * y + 2.2) + 0.6 * sin(9 * (x - y))) - 0.02);
  if (z > 0.75) {
    const s = smax(rect(x, y, 0.83, 0.83, 0.1), max(z - 1.17, 0.95 + 0.03 * sin(9 * x + 1) * cos(9 * y) - z), 0.05);
    add(s, 1);
    if (s < 0.06) swell(0.028 * (noise(x * 9 + 40, y * 9 + 40, z * 9, 5) + 0.6 * noise(x * 19 + 40, y * 19 + 40, z * 12, 8) - 0.8));
    if (z > 1.05) {
      const u = x / 1.28, v = y / 1.04;
      if (x < 0.1 && y > -0.2) {
        // the lily pad and the lotus
        const a = x + 0.35, b = y - 0.27, r = hypot(a, b), t = atan2(b, a), n = abs(atan2(sin(t + 0.95), cos(t + 0.95)));
        add(smax(max(r - 0.33, r * sin(0.38 - min(n, 1.5)) * 0.9), abs(z - 1.22) - 0.035 - 0.012 * cos(t * 16) * min(1, r * 4), 0.03) * 0.9, 5);
        const p = x + 0.55, q = y - 0.62, R = hypot(p, q), k = atan2(q, p);
        const leaf = (c, o, l, h, w) => { const g = c - (2 * PI / 8) * round(c / (2 * PI / 8)), e = R * cos(g), f = R * sin(g); return limb(e, f * w, z, o, 0, h, l, 0, h + 0.07, 0.1, 0.045); };
        add(min(leaf(k, 0.1, 0.29, 1.27, 0.75), leaf(k + PI / 8, 0.06, 0.18, 1.35, 0.8)) * 0.85, 6);
        add(ball(p, q, z - 1.42, 0.07), 7);
      }
      // the koi
      const Z = 1.17 + (z - 1.17) * 0.85;
      const f = min(tube(x, y, Z, KOI));
      if (f < 0.35) {
        add(f, 2);
        melt(limb(x, y, Z, 0.12, -0.12, 1.42, 0.36, 0.13, 1.41, 0.03, 0.045), 0.05, 2);
        melt(limb(x, y, Z, 0.36, 0.13, 1.41, 0.45, 0.42, 1.34, 0.045, 0.03), 0.05, 2);
        for (const c of PATCH) paint(max(poly(u, v, c), dist() - 0.01, 1.2 - z), 3);
        melt(limb(x, y, z, 0, -0.14, 1.2, -0.1, 0.04, 1.2, 0.07, 0.1), 0.03, 2);
        melt(limb(x, y, z, 0.14, -0.5, 1.2, 0.29, -0.67, 1.2, 0.07, 0.11), 0.03, 2);
        add(min(ball(x + 0.1, y + 0.62, z - 1.31, 0.08), ball(x + 0.29, y + 0.36, z - 1.28, 0.08)), 4);
      }
      if (y > 0.4) melt(min(egg(x - 0.32, y - 0.83, z - 1.36, 0.2, 0.12, 0.17), limb(x, y, z, 0.32, 0.78, 1.3, 0.17, 0.6, 1.22, 0.11, 0.04)), 0.07, 2);
    }
  }
  return dist();
}, { step: 0.6, list: [['Reseda Green', { body: { c: '#6d9280', matte: true }, slab: anod('#a0603a'), koi: '#f2f0ec', patch: '#74a088', eye: '#1c4c3c', lily: '#3a7857', lotus: '#e6cf55', heart: '#f6eec0' }]] });
