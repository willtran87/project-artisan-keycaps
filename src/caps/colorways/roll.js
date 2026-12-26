// Rolls a brand new colorway for any sculpt. The same seed always gives the
// same cap, so a cap can be stored or shared as just (sculpt, seed).

import { hexToLch, lchToRgb, rgbToHex } from '../../render/color.js';
import { rng } from '../../season/chance.js';

// Flavours follow the words collectors really use most in the archive.
export const FIRST = ['Midnight', 'Toxic', 'Blood', 'Cosmic', 'Frozen', 'Electric', 'Sunken', 'Velvet', 'Burnt', 'Lunar',
  'Haunted', 'Neon', 'Royal', 'Desert', 'Stormy', 'Bruised', 'Lucid', 'Static', 'Molten', 'Sour'];
export const SECOND = ['Taro', 'Cherry', 'Droplet', 'Milk', 'Matcha', 'Miami', 'Plum', 'Ember', 'Tide', 'Nebula',
  'Candy', 'Moss', 'Copper', 'Orchid', 'Lagoon', 'Bone', 'Honey', 'Soda', 'Ash', 'Papaya'];

const TECHNIQUES = [
  ['solid', 30], ['marble', 22], ['clear', 14], ['fade', 12], ['glitter', 10], ['metal', 7], ['glow', 5],
];

const HUE_GAPS = [[0.5, -0.4], [2.6, 3.1], [2.1, 4.2], [Math.PI, 0.45], [1.2, -1.2]];

/** Colours for the small parts, so that they contrast with the body and faces stay readable. */
function smallParts({ base, second, third, pale, ink, dark, body }, sculpt, r) {
  const one = (list) => list[Math.floor(r() * list.length)];
  const eye = dark ? one([third, pale]) : r() < 0.7 ? ink : second;
  const parts = {
    body, eye: body.glow ? { c: ink } : eye,
    face: r() < 0.6 ? pale : undefined, ear: second, foot: second, arm: r() < 0.5 ? pale : undefined, cheek: third,
    antlerL: second, antlerR: r() < 0.2 ? third : undefined, belly: r() < 0.7 ? pale : second, hand: pale, tuft: r() < 0.4 ? second : undefined,
    bean: dark ? third : second, mark: second, nose: r() < 0.4 ? third : undefined, glint: '#fbf8f0',
    crown: r() < 0.6 ? second : undefined, brow: r() < 0.5 ? pale : third, mask: r() < 0.5 ? third : undefined, beak: r() < 0.5 ? second : undefined,
    plate: r() < 0.55 ? second : undefined, block: r() < 0.5 ? third : undefined,
    head: r() < 0.25 ? { c: second, clear: 0.4 } : undefined,
    line: dark ? pale : ink, bird: r() < 0.5 ? second : '#8b95a0', neck: third, wing: pale, tile: r() < 0.4 ? pale : undefined,
  };
  if (sculpt.mats.includes('face') && parts.face && !sculpt.mats.includes('antlerL')) parts.eye = ink;
  if (sculpt.mats.includes('antlerL')) { parts.face = pale; parts.eye = ink; }
  return parts;
}

const BONE = '#ece2c8';

/** Parts added later draw their luck last, so that older seeds keep their colours. */
function laterParts({ second, third, pale, ink, dark }, sculpt, r) {
  const has = (m) => sculpt.mats.includes(m), maybe = (p, c) => (r() < p ? c : undefined);
  const parts = {};
  if (r() < 0.45) parts.muzzle = pale;
  if (r() < 0.4) parts.rim = has('plume') ? third : second;
  if (r() < 0.4) parts.plume = pale;
  if (!sculpt.allParts) return parts; // the first ten sculpts, which saved games may hold
  Object.assign(parts, {
    mane: r() < 0.7 ? second : undefined, horn: r() < 0.5 ? BONE : second, tooth: BONE, fang: BONE, bone: r() < 0.6 ? BONE : second, claw: BONE, skull: BONE, toe: pale, moon: pale,
    pupil: ink, socket: maybe(0.4, ink), nostril: ink, smile: ink, stripe: ink, gate: ink, mouth: r() < 0.6 ? '#4a1822' : ink, gum: maybe(0.6, third), lip: r() < 0.5 ? third : undefined,
    paw: r() < 0.4 ? pale : maybe(0.5, second), suit: maybe(0.6, second), pad: second, knob: third, trim: second, button: third, hose: second, ring: maybe(0.6, second), bow: third, bobble: second,
    visor: r() < 0.5 ? ink : { c: third, clear: 0.5 }, fur: r() < 0.5 ? pale : second, helmet: second, snout: maybe(0.7, third), patch: second, half: maybe(0.75, second), tentacle: maybe(0.4, second),
    wrap: maybe(0.3, second), finger: maybe(0.6, pale), hoof: r() < 0.5 ? pale : second, tip: pale, flower: second, logo: r() < 0.6 ? second : pale, floor: r() < 0.6 ? second : ink,
    fish: r() < 0.5 ? '#f0ebe2' : '#d8402a', spot: r() < 0.5 ? '#d8402a' : ink, rock: maybe(0.6, second), foam: pale,
    water: { c: third, clear: 0.4 }, leaf: r() < 0.6 ? '#5a9a48' : second, land: '#6aa84a', tree: '#3a8a4c', roof: second, wall: r() < 0.5 ? pale : '#9a7a5c', gear: third, path: second,
    trunk: '#7a5a3c',
  });
  // On stand-in shapes the pupils are always dark, so the eyes around them are light.
  if (sculpt.standIn) {
    parts.eye = r() < 0.5 ? '#f4f0e6' : dark ? third : r() < 0.5 ? pale : third;
    if (r() < 0.7) parts.nose = r() < 0.6 ? ink : third;
  }
  return parts;
}

/** Fill in every material the sculpt has. */
const fit = (sculpt, parts) => Object.fromEntries(sculpt.mats.filter((m) => parts[m] !== undefined).map((m) => [m, parts[m]]));

/** Dress a sculpt in a palette: { base, second, third, pale, ink, dark, body }. */
export const dress = (sculpt, palette, r) => fit(sculpt, { ...smallParts(palette, sculpt, r), ...laterParts(palette, sculpt, r) });

// --- the ones you pour yourself ------------------------------------------------------------------------
// See workshop.js. Saved caps point into both lists, so new ones go at the end and nothing moves.

/** Seeds from here on are pours. The ones that are rolled stay below a million. */
export const POURED = 1e7;
/** Two pots for each colour family that a match can be made of. */
export const POTS = [
  { name: 'Bone', c: '#efe6d2' }, { name: 'Ink', c: '#2a2932' }, { name: 'Cherry', c: '#c4303d' }, { name: 'Peach', c: '#f2917c' }, { name: 'Honey', c: '#e2a02a' }, { name: 'Lemon', c: '#f3dc5c' },
  { name: 'Moss', c: '#4f8a43' }, { name: 'Mint', c: '#86dcae' }, { name: 'Lagoon', c: '#2c9cb8' }, { name: 'Navy', c: '#2c4a9c' }, { name: 'Plum', c: '#74389a' }, { name: 'Lilac', c: '#b89be2' },
];
/** How to pour them. The second colour is in the body for those that are `two`, and in the details for all of them. */
export const WAYS = [
  { id: 'solid', name: 'Solid', body: (a) => ({ c: a }) },
  { id: 'clear', name: 'Clear', body: (a) => ({ c: a, clear: 0.65 }) },
  { id: 'swirl', name: 'Swirl', two: true, body: (a, b, r) => ({ c: [a, b], mix: 'marble', scale: 0.7 + r() * 0.5 }) },
  { id: 'layers', name: 'Layers', two: true, body: (a, b) => ({ c: [a, b], mix: 'fade', axis: 'z' }) },
  { id: 'halves', name: 'Halves', two: true, body: (a, b) => ({ c: [a, b], mix: 'split', axis: 'x' }) },
  { id: 'glitter', name: 'Glitter', body: (a, b, r, dark) => ({ c: a, flake: dark ? '#eaf4ff' : '#fff1b8', density: 0.24, clear: 0.25 }) },
];

function pouredColorway(sculpt, seed) {
  const n = seed - POURED, P = POTS.length, a = POTS[n % P].c, b = POTS[Math.floor(n / P) % P].c, way = WAYS[Math.floor(n / P / P) % WAYS.length], twist = Math.floor(n / P / P / WAYS.length), r = rng(twist + 1);
  const [L, , hue] = hexToLch(a), [Lb, , hueB] = hexToLch(b), colour = (l, c, h) => rgbToHex(lchToRgb(l, c, h)), dark = L < 0.45;
  // Two pots of the same colour still have to leave something to see the details by.
  const second = a === b ? colour(dark ? 0.7 : Math.max(0.3, L - 0.24), 0.08, hue) : b, palette = { base: a, second, third: colour(Lb > 0.6 ? Lb - 0.18 : Lb + 0.24, 0.12, hueB + 0.5), pale: colour(0.92, 0.025, hueB), ink: colour(0.2, 0.03, hue), dark, body: way.body(a, second, r, dark) };
  // Which part is which colour depends on the pots alone, so that what you see at the bench is what you get.
  return { name: `${way.name} ${POTS[n % P].name}`, seed: twist, finish: dress(sculpt, palette, rng(n % (P * P) + 7)), rolled: true };
}

export function rollColorway(sculpt, seed) {
  if (seed >= POURED) return pouredColorway(sculpt, seed);
  const r = rng(seed);
  const one = (list) => list[Math.floor(r() * list.length)];
  const colour = (L, C, H) => rgbToHex(lchToRgb(L, C, H));

  const hue = r() * Math.PI * 2;
  const gaps = one(HUE_GAPS);
  const dark = r() < 0.3;
  const L = dark ? 0.24 + r() * 0.12 : 0.52 + r() * 0.34;
  const C = dark ? 0.03 + r() * 0.07 : 0.06 + r() * 0.15;
  const base = colour(L, C, hue);
  const second = colour(dark ? 0.62 + r() * 0.2 : 0.38 + r() * 0.45, 0.1 + r() * 0.12, hue + gaps[0]);
  const third = colour(0.55 + r() * 0.35, 0.09 + r() * 0.12, hue + gaps[1]);
  const pale = colour(0.92, 0.025, hue + gaps[0]);
  const ink = colour(0.2, 0.03, hue);

  let ticket = r() * TECHNIQUES.reduce((a, t) => a + t[1], 0);
  const technique = TECHNIQUES.find((t) => (ticket -= t[1]) < 0)[0];
  const body = {
    solid: { c: base, matte: r() < 0.3 },
    marble: { c: r() < 0.5 ? [base, second] : [base, second, third], mix: 'marble', scale: 0.6 + r() * 0.7, clear: r() < 0.35 ? 0.4 : 0 },
    clear: { c: base, clear: 0.7 },
    fade: { c: [base, second, third].slice(0, r() < 0.6 ? 2 : 3), mix: 'fade', axis: one(['x', 'z', 'z']), clear: r() < 0.5 ? 0.5 : 0 },
    glitter: { c: base, flake: r() < 0.5 ? '#f3c65a' : '#eaf4ff', density: 0.15 + r() * 0.2, clear: r() < 0.4 ? 0.4 : 0 },
    metal: { c: one(['#c48e3c', '#b7bac0', '#b8714a', base]), metal: true },
    glow: { c: colour(0.86, 0.06, hue), clear: 0.3, glow: colour(0.88, 0.2, hue) },
  }[technique];

  const palette = { base, second, third, pale, ink, dark, body };
  const parts = smallParts(palette, sculpt, r);
  const name = `${one(FIRST)} ${one(SECOND)}`;
  Object.assign(parts, laterParts(palette, sculpt, r));
  return { name, seed, finish: fit(sculpt, parts), rolled: true };
}
