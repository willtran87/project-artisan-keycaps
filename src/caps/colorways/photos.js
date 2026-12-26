// Colours read from each colorway's photo in the archive. Only colours are kept,
// packed small in data/photocolors.js; the photos themselves are not.
//
// How a colorway is packed: for each part, its place in the sculpt's list of parts,
// how the colours are mixed and what the resin is like, how many colours there are
// if more than one, then the colours at three characters each, the glitter's last.
// Every character stands for a number from 0 to 63.

import { hexToLch, lchToRgb, rgbToHex } from '../../render/color.js';
import { readName } from './names.js';
import { PARTS, PHOTOS } from '../../../data/photocolors.js';

const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const VALUE = Object.fromEntries([...DIGITS].map((c, i) => [c, i]));
const MIXES = [{}, { mix: 'marble' }, { mix: 'fade' }, { mix: 'fade', axis: 'x' }, { mix: 'fade', axis: 'y' }, { mix: 'split' }];
const RESINS = [{}, { clear: 0.5 }, { metal: true }, { matte: true }, { flake: '' }, { clear: 0.5, flake: '' }];
const DENSITY = 0.12;

const pair = (n) => n.toString(16).padStart(2, '0');

/** One colorway's paint, as packed text. The other way round from `unpack`. */
export function pack(parts, finish) {
  return parts.map((m, i) => {
    const f = finish[m]; if (f === undefined) return '';
    const c = [].concat(f.c ?? f), kind = MIXES.findIndex((x) => x.mix === f.mix && x.axis === f.axis);
    const resin = RESINS.findIndex((x) => !x.clear === !f.clear && !x.metal === !f.metal && !x.matte === !f.matte && ('flake' in x) === !!f.flake);
    return DIGITS[i] + DIGITS[kind + 8 * resin] + (kind ? DIGITS[c.length] : '') + (f.flake ? [...c, f.flake] : c).map((h) => [1, 3, 5].map((at) => DIGITS[Math.round(parseInt(h.slice(at, at + 2), 16) / 255 * 63)]).join('')).join('');
  }).join('');
}

/** Packed text back to paint: { body: '#a1b2c3', eye: … }. */
export function unpack(parts, text) {
  const finish = {};
  for (let i = 0; i < text.length;) {
    const part = parts[VALUE[text[i++]]], how = VALUE[text[i++]], kind = how % 8, resin = { ...RESINS[how >> 3] }, count = kind ? VALUE[text[i++]] : 1, c = [];
    const colour = () => { const h = '#' + [0, 1, 2].map((at) => pair(Math.round(VALUE[text[i + at]] / 63 * 255))).join(''); i += 3; return h; };
    for (let k = 0; k < count; k++) c.push(colour());
    if ('flake' in resin) { resin.flake = colour(); resin.density = DENSITY; }
    finish[part] = how ? { c: kind ? c : c[0], ...MIXES[kind], ...resin } : c[0];
  }
  return finish;
}

const lists = new Map();
/** The packed colours of colorway number `at` in the archive's list of a sculpt, or nothing. */
export function photoOf(id, at) {
  if (!PHOTOS[id]) return undefined;
  if (!lists.has(id)) lists.set(id, PHOTOS[id].split(' '));
  const text = lists.get(id)[at];
  return text ? { id, text } : undefined;
}

/** The paint itself. What the resin is like is hard to see in a small photo, so the name has a say in that too. */
export function photoFinish({ id, text }, name) {
  const finish = unpack(PARTS[id].split(' '), text), { how } = readName(name);
  const body = typeof finish.body === 'object' ? finish.body : { c: finish.body };
  const [L, C, h] = hexToLch([].concat(body.c)[0]);
  if (how.has('metal')) { body.metal = true; delete body.clear; delete body.matte; }
  else if (how.has('matte')) { body.matte = true; delete body.clear; delete body.metal; }
  else if (how.has('clear')) body.clear = 0.5;
  if (how.has('flake') && !body.flake) { body.flake = rgbToHex(lchToRgb(Math.min(0.95, L + 0.28), C * 0.7, h)); body.density = 0.1; }
  if (how.has('glow')) body.glow = rgbToHex(lchToRgb(0.88, 0.2, C < 0.04 ? 2.4 : h));
  finish.body = Object.keys(body).length > 1 ? body : body.c;
  return finish;
}
