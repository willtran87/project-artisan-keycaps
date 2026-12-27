// Facts about caps that both the tray and the game need.

import { SCULPTS } from './sculpts.js';
import { COLORWAYS } from './colorways/colorways.js';
import { rollColorway } from './colorways/roll.js';
import { hexToLch } from '../render/color.js';
import { sizeOf } from './sizes.js';
import { stemsOf } from './stems.js';
import { WIDE } from './wide/wide.js';

/**
 * A cap stores its colorway as { real: index } or { seed }, along with its name. If
 * the list has grown since the cap was saved, the name still finds the right one.
 */
export function colorwayOf(cap) {
  if (cap.cw.real === undefined) return rollColorway(SCULPTS[cap.sculpt], cap.cw.seed);
  const list = COLORWAYS[cap.sculpt], at = list[cap.cw.real];
  return cap.name === undefined || at?.name === cap.name ? at : list.find((cw) => cw.name === cap.name) ?? at;
}

const sizes = new Map();
/**
 * How wide a colorway of a sculpt is and which row it is for, as sizes.js has it, with `topre: true` if it was only
 * made with a Topre stem, as stems.js has it. An invented one never was.
 */
export function sizeNamed(id, name = '', rolled = false) {
  const sculpt = SCULPTS[id];
  if (rolled) return sizeOf(id, name, sculpt.maker, true);
  let known = sizes.get(id);
  if (!known) sizes.set(id, known = new Map());
  let size = known.get(name);
  if (!size) { size = sizeOf(id, name, sculpt.maker); if (!stemsOf(sculpt, { name }).includes('mx')) size = { ...size, topre: true }; known.set(name, size); }
  return size;
}
/** The same for a cap. */
export const sizeOfCap = (cap) => sizeNamed(cap.sculpt, cap.name, cap.cw?.real === undefined);

export const sculptName = (id) => SCULPTS[id].name;
export const makerName = (id) => SCULPTS[id].maker;
/** Was this sculpt modelled from photos, or is it wearing a stand-in shape? */
export const isModelled = (id) => !SCULPTS[id].standIn;
/** Is this cap wearing one, or a plain key? The wide caps of a few stand-ins were modelled. */
export const isStandIn = (cap) => (!!SCULPTS[cap.sculpt].standIn && !(WIDE[cap.sculpt] && sizeOfCap(cap).u !== 1)) || isLeftOut(cap.sculpt, colorwayOf(cap));

/**
 * Some caps in a maker's mixed bag show a character or a portrait that we left out, or can't be made out in
 * their photo. They are plain keys in the main color of the cap: the places in the archive's list, or all of them.
 */
const LEFT_OUT = {
  k1fd744a: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 24, 25, 26, 31, 37, 38, 39, 40],
  kbca15eed: [6, 7], k68e39519: [16, 40, 41, 49, 51, 52, 54], k614008d5: [0, 1, 2], kaccab7b7: true,
};
/** Is this colorway of a modelled sculpt drawn as a plain key for want of its real shape? */
export const isLeftOut = (id, cw) => LEFT_OUT[id] === true || !!LEFT_OUT[id]?.includes(cw.at);

export const makerUrl = (s) => (s.facts ? s.facts.url : `https://keycap-archivist.com/maker/${s.maker.toLowerCase().replace(/[.’']/g, '').replace(/\s+/g, '-')}/`);
/** Where that is. */
export const makerSite = (s) => (s.facts ? `Where we found ${s.name}: ${new URL(s.facts.url).hostname.replace(/^www\./, '')}` : `See ${s.maker} in Keycap Archivist`);

/** Colour family of the body resin. Families are what colour matches are made of. */
export const colourFamily = (cw) => familyOf([].concat(cw.finish.body.c ?? cw.finish.body)[0]);

/** Which colour family a single colour belongs to. */
export function familyOf(hex) {
  const [, C, h] = hexToLch(hex);
  const hue = ((h * 180) / Math.PI + 360) % 360;
  if (C < 0.045) return 'Neutral';
  if (hue >= 340 || hue < 40) return 'Red';
  if (hue < 110) return 'Gold';
  if (hue < 165) return 'Green';
  if (hue < 280) return 'Blue';
  return 'Purple';
}

/** Say what the resin is, from the parts of the finish that show. */
export function describe(cw) {
  if (cw.stuff) return cw.stuff;
  const all = Object.values(cw.finish).filter((f) => typeof f === 'object');
  const body = typeof cw.finish.body === 'object' ? cw.finish.body : {};
  const words = [];
  if (body.metal) words.push('metallic');
  else if (body.clear) words.push('translucent');
  else words.push(body.matte ? 'matte' : 'solid');
  if (Array.isArray(body.c)) words.push({ marble: 'marbled', fade: 'faded', split: 'two-tone', spots: 'speckled', bands: 'striped' }[body.mix]);
  let text = `${words.join(', ')} resin`;
  if (all.some((f) => f.flake)) text += ' with glitter';
  if (all.some((f) => f.glow)) text += ', glows in the dark';
  return text[0].toUpperCase() + text.slice(1);
}
