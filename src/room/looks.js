// What there is to wear, and which colours that gives the baked art. No DOM in here. The
// player picks from it in dressing.js, and everybody at the meetups gets something from it too.
//
// People are traced in one plain outfit with nothing on their head. Hair, hats, glasses, beards
// and skirts each have a shape, so they are layers that wardrobe.js puts over that (see LAYERS
// in tools/room.mjs). All other clothes have one shape, cut into zones that can each have a
// colour: 'hoodie:h' is where a stripe would go, and 'hoodie:f' is a forearm. So a T-shirt is a
// hoodie with skin on its forearms. A zone that is not mentioned here is coloured like the rest
// of what it belongs to.

import { dice, hash } from '../season/chance.js';
import { mix } from '../render/color.js';

const PALE = '#f6f2ec', INK = '#35304a', SOCK = '#efeae2';
const light = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return r * 0.3 + g * 0.59 + b * 0.11 > 150; };
const darker = (c, by = 0.22) => mix(c, '#1a1028', by), paler = (c, by = 0.4) => mix(c, '#ffffff', by), against = (c) => (light(c) ? INK : PALE);

// --- what there is ---------------------------------------------------------------------------

export const SKINS = [['#fbe3d0', 'Ivory'], ['#f6d2b8', 'Porcelain'], ['#f2c29b', 'Peach'], ['#eab48c', 'Sand'], ['#e0a578', 'Honey'], ['#d2a56f', 'Olive'], ['#c98d62', 'Caramel'], ['#b67d4e', 'Amber'], ['#a86f4a', 'Chestnut'], ['#8d5a3b', 'Umber'], ['#6f4530', 'Espresso'], ['#533226', 'Ebony']];
export const HAIRS = [['#221a22', 'Black'], ['#3a2a35', 'Dark brown'], ['#7a4a2b', 'Brown'], ['#8f3b2c', 'Auburn'], ['#d9693b', 'Ginger'], ['#e8c46a', 'Blond'], ['#f1e2b8', 'Platinum'], ['#dfe3ee', 'Silver'], ['#d23a3a', 'Red'], ['#e8437b', 'Pink'], ['#8a5bd0', 'Purple'], ['#2b2f52', 'Navy'], ['#3f8fe0', 'Blue'], ['#35b3a8', 'Teal'], ['#1f5e57', 'Dark green'], ['#6fbf5a', 'Green']];
/** Haircuts. Each is a layer. */
export const CUTS = [['short', 'Short'], ['buzz', 'Buzz cut'], ['shaved', 'Shaved'], ['quiff', 'Quiff'], ['curly', 'Curly'], ['afro', 'Afro'], ['mohawk', 'Mohawk'], ['bob', 'Bob'], ['long', 'Long'], ['locs', 'Locs'], ['ponytail', 'Ponytail'], ['bun', 'Bun'], ['buns', 'Two buns'], ['braids', 'Braids']];
/** Hair that stands up from the head has another layer, '-under', for when something in FLAT presses it down. */
export const UPRIGHT = ['short', 'quiff', 'curly', 'afro', 'mohawk', 'ponytail', 'bun', 'buns'];
export const FLAT = ['beanie', 'cap', 'backcap', 'bucket', 'beret', 'bandana', 'propeller', 'frog', 'mushroom', 'wizard', 'santa', 'turban', 'headscarf'];
/** These cover all of it. */
export const COVERED = ['turban', 'headscarf'];
export const BEARDS = [['none', 'None'], ['stubble', 'Stubble'], ['moustache', 'Moustache'], ['goatee', 'Goatee'], ['beard', 'Full beard']];
/** The looks there were at first. Old saves have the number of one. */
export const LOOKS = [
  { skin: '#f2c29b', hair: '#3a2a35' }, { skin: '#8d5a3b', hair: '#221a22' }, { skin: '#e0a578', hair: '#d9693b' }, { skin: '#c98d62', hair: '#2b2f52' },
  { skin: '#f6d2b8', hair: '#e8c46a' }, { skin: '#6f4530', hair: '#8a5bd0' }, { skin: '#eab48c', hair: '#dfe3ee' }, { skin: '#a86f4a', hair: '#1f5e57' },
];
/** 'week' is the accent colour of the week's keyset, so it changes as the season goes on. */
export const DYES = [['week', 'This week\'s keyset'], ['#f3eff7', 'White'], ['#f0e9e0', 'Cream'], ['#8f93a5', 'Grey'], ['#35323f', 'Black'], ['#7a5138', 'Brown'], ['#c9a878', 'Tan'], ['#8c2f3f', 'Maroon'], ['#d8433f', 'Red'], ['#f07b3a', 'Orange'], ['#f8b48e', 'Peach'], ['#f4c542', 'Yellow'],
  ['#8fc24a', 'Lime'], ['#3c9a57', 'Green'], ['#6d7440', 'Olive'], ['#9fdcc0', 'Mint'], ['#2f9c9a', 'Teal'], ['#4aa3e8', 'Sky blue'], ['#47578a', 'Denim'], ['#28305c', 'Navy'], ['#7a58c4', 'Purple'], ['#bda6ec', 'Lavender'], ['#ee7fae', 'Pink'], ['#d93b8c', 'Magenta']];

/** The body of a shirt. A print goes over any pattern. */
function body(c, { h = c, v = c, both = h, print, cap = print } = {}) {
  const zones = {};
  for (const p of ['', 'p', 'q']) for (const a of ['', 'h']) for (const b of ['', 'v']) zones[p + a + b ? `hoodie:${p}${a}${b}` : 'hoodie'] = (p === 'p' && print) || (p === 'q' && cap) || (a && b ? both : a ? h : b ? v : c);
  return zones;
}
/** Sleeves: upper arm, forearm and cuff. */
const sleeves = (upper, fore = upper, cuff = fore, { h = upper, hf = fore } = {}) => ({ 'hoodie:a': upper, 'hoodie:ah': h, 'hoodie:f': fore, 'hoodie:fh': hf, 'hoodie2:c': cuff });
/** Trousers: thigh, shin and ankle, each with places for stripes round it and one down the side. */
function legs(thigh, shin = thigh, ankle = shin, { round, side } = {}) {
  const zones = { hoodie2: thigh };              // the hips, which the body of the shirt was baked with
  for (const [part, c] of [['t', thigh], ['s', shin], ['k', ankle]]) for (const h of ['', 'h']) for (const l of ['', 'l']) zones[`jeans:${part}${h}${l}`] = (l && side) || (h && round && part !== 'k' ? round : c);
  return zones;
}

/** A skirt's cloth: stripes round it (h) and folds down it (v). The legs under it are bare, down to the socks. */
const skirt = (c, skin, { h = c, v = c, both = h } = {}) => ({ ...legs(skin, skin, SOCK), hoodie2: c, skirt: c, 'skirt:h': h, 'skirt:v': v, 'skirt:hv': both });

// Everything takes the colour you picked, and your skin where it shows any. The newer hats share
// three materials, and so do the glasses.
export const WEAR = {
  head: {
    bare: { name: 'Nothing', plain: true, paint: () => ({}) },
    phones: { name: 'Headphones', paint: (c) => ({ phones: c, pads: light(c) ? '#3c394a' : darker(c, 0.5) }) },
    cats: { name: 'Cat-ear headset', paint: (c) => ({ phones: c, pads: light(c) ? '#3c394a' : darker(c, 0.5), 'hat:cats': c, 'hat2:cats': light(c) ? '#f08fb0' : paler(c, 0.6) }) },
    beanie: { name: 'Beanie', paint: (c) => ({ 'hat:beanie': c, 'hat2:beanie': light(c) ? darker(c, 0.3) : paler(c, 0.55) }) },
    cap: { name: 'Baseball cap', paint: (c) => ({ 'hat:cap': c }) },
    backcap: { name: 'Cap, backwards', paint: (c) => ({ hat: c, hat2: darker(c, 0.35) }) },
    bucket: { name: 'Bucket hat', paint: (c) => ({ 'hat:bucket': c, 'hat2:bucket': against(c) }) },
    beret: { name: 'Beret', paint: (c) => ({ hat: c, hat2: darker(c, 0.35) }) },
    sunvisor: { name: 'Sun visor', paint: (c) => ({ hat: c, hat2: light(c) ? darker(c, 0.25) : paler(c, 0.3) }) },
    sweatband: { name: 'Sweatband', paint: (c) => ({ hat: c, hat2: against(c) }) },
    bandana: { name: 'Bandana', paint: (c) => ({ hat: c, hat2: against(c) }) },
    propeller: { name: 'Propeller cap', paint: (c) => ({ hat: c, hat2: light(c) ? '#d8433f' : '#f4c542', hat3: against(c) }) },
    earmuffs: { name: 'Earmuffs', paint: (c) => ({ hat: c, hat2: against(c) }) },
    bow: { name: 'Bow', paint: (c) => ({ 'hat:bow': c, 'hat2:bow': darker(c, 0.3) }) },
    flowers: { name: 'Flower crown', paint: (c) => ({ hat: c, hat2: light(c) ? '#ee7fae' : paler(c, 0.7), hat3: '#7fae4a' }) },
    crown: { name: 'Crown', paint: (c) => ({ hat: c, hat2: light(c) ? '#d8433f' : '#ffe08a' }) },
    bunny: { name: 'Bunny ears', paint: (c) => ({ hat: c, hat2: light(c) ? '#f3a1bc' : paler(c, 0.55) }) },
    frog: { name: 'Frog hat', paint: (c) => ({ hat: c, hat2: '#fbf8f4', hat3: INK }) },
    mushroom: { name: 'Mushroom', paint: (c) => ({ hat: c, hat2: against(c) }) },
    wizard: { name: 'Wizard hat', paint: (c) => ({ hat: c, hat2: light(c) ? '#7a58c4' : '#f4c542' }) },
    santa: { name: 'Santa hat', paint: (c) => ({ hat: c, hat2: light(c) ? '#d8433f' : '#fbf8f4' }) },
    keycap: { name: 'Keycap', paint: (c) => ({ 'hat:keycap': c, 'hat2:keycap': against(c) }) },
    headscarf: { name: 'Headscarf', paint: (c) => ({ hat: c, hat2: darker(c, 0.16) }) },
    turban: { name: 'Turban', paint: (c) => ({ hat: c, hat2: darker(c, 0.3) }) },
  },
  eyes: {
    none: { name: 'Nothing', plain: true, paint: () => ({}) },
    glasses: { name: 'Round glasses', paint: (c) => ({ specs: c }) },
    square: { name: 'Square glasses', paint: (c) => ({ specs: c }) },
    shades: { name: 'Sunglasses', paint: (c) => ({ specs: c, specs2: darker(c, 0.82) }) },
    wrap: { name: 'Wraparounds', paint: (c) => ({ specs: against(c), specs2: c }) },
    hearts: { name: 'Hearts', paint: (c) => ({ specs: c, specs2: '#ffffff' }) },
    patch: { name: 'Eye patch', paint: (c) => ({ specs: c }) },
    loupe: { name: 'Loupe', paint: (c) => ({ specs: c, specs2: '#c4ecff' }) },
  },
  shirt: {
    hoodie: { name: 'Hoodie', paint: (c) => ({ ...body(c), ...sleeves(c, c, darker(c)), 'hoodie:n': c }) },
    tee: { name: 'T-shirt', paint: (c, skin) => ({ ...body(c), ...sleeves(c, skin), 'hoodie:n': c }) },
    merch: { name: 'Keycap tee', paint: (c, skin) => ({ ...body(c, { print: against(c), cap: light(c) ? '#e8437b' : '#ffc42b' }), ...sleeves(c, skin), 'hoodie:n': c }) },
    stripes: { name: 'Striped top', paint: (c) => ({ ...body(c, { h: against(c) }), ...sleeves(c, c, c, { h: against(c), hf: against(c) }), 'hoodie:n': c }) },
    baseball: { name: 'Baseball tee', paint: (c) => { const b = light(c) ? INK : PALE; return { ...body(b), ...sleeves(c), 'hoodie:n': b }; } },
    flannel: { name: 'Flannel shirt', paint: (c) => { const d = darker(c, 0.42); return { ...body(c, { h: d, v: d, both: darker(c, 0.75) }), ...sleeves(c, c, d, { h: d, hf: d }), 'hoodie:n': d }; } },
    zip: { name: 'Zip-up hoodie', layer: 'zip', paint: (c) => ({ ...body(c), ...sleeves(c, c, darker(c)), 'hoodie:n': darker(c, 0.12), front: against(c) }) },
    layers: { name: 'Layered tee', paint: (c) => ({ ...body(c), ...sleeves(c, against(c)), 'hoodie:n': c }) },
    jersey: { name: 'Sports jersey', paint: (c, skin) => { const b = against(c); return { ...body(c, { cap: b }), ...sleeves(b, skin), 'hoodie:n': b }; } },
    tank: { name: 'Tank top', paint: (c, skin) => ({ ...body(c), ...sleeves(skin), 'hoodie:n': skin }) },
    tiedye: { name: 'Tie-dye tee', paint: (c, skin) => ({ ...body(c, { h: paler(c, 0.55), v: mix(c, light(c) ? '#ee7fae' : '#4aa3e8', 0.6), both: paler(c, 0.82), cap: paler(c, 0.7) }), ...sleeves(c, skin, skin, { h: paler(c, 0.55) }), 'hoodie:n': c }) },
    floral: { name: 'Holiday shirt', paint: (c, skin) => { const f = light(c) ? '#e8437b' : '#ffd36b', g = light(c) ? '#3c9a57' : paler(c, 0.72); return { ...body(c, { both: f, v: c, h: c }), 'hoodie:pv': g, 'hoodie:qv': g, ...sleeves(c, skin, skin, { h: f }), 'hoodie:n': c }; } },
    knit: { name: 'Winter jumper', paint: (c) => { const b = against(c); return { ...body(c, { both: b, h: c }), ...sleeves(c, c, b, { h: b }), 'hoodie:n': b }; } },
    cardigan: { name: 'Cardigan', layer: 'open', paint: (c) => ({ ...body(c), ...sleeves(c, c, darker(c, 0.3)), 'hoodie:n': darker(c, 0.3), front: against(c) }) },
    overshirt: { name: 'Open flannel', layer: 'open', paint: (c) => { const d = darker(c, 0.42); return { ...body(c, { h: d, v: d, both: darker(c, 0.75) }), ...sleeves(c, c, d, { h: d, hf: d }), 'hoodie:n': d, front: '#f3eff7' }; } },
    puffer: { name: 'Puffer vest', paint: (c) => { const d = darker(c, 0.3), b = light(c) ? '#5b5870' : '#d9d4e4'; return { ...body(c, { h: d }), ...sleeves(b), 'hoodie:n': c }; } },
    hivis: { name: 'High-vis vest', paint: (c) => ({ ...body(c, { h: '#f4f3ea' }), ...sleeves('#3a4668'), 'hoodie:n': c }) },
    apron: { name: 'Apron', layer: 'apron', paint: (c, skin) => { const b = light(c) ? '#5b5870' : PALE; return { ...body(b), ...sleeves(b, skin), 'hoodie:n': b, front: c, front2: darker(c, 0.28) }; } },
    suit: { name: 'Suit and tie', layer: 'lapel', paint: (c) => ({ ...body(c), ...sleeves(c, c, '#fbf8f4'), 'hoodie:n': darker(c, 0.25), front: '#fbf8f4', front2: light(c) ? '#8c2f3f' : '#d8433f' }) },
    varsity: { name: 'Varsity jacket', paint: (c) => { const b = light(c) ? INK : PALE; return { ...body(c, { cap: b }), ...sleeves(b, b, c), 'hoodie:n': b }; } },
  },
  pants: {
    jeans: { name: 'Jeans', paint: (c) => legs(c) },
    rolled: { name: 'Rolled jeans', paint: (c) => legs(c, c, light(c) ? darker(c, 0.3) : paler(c, 0.55)) },
    track: { name: 'Track pants', paint: (c) => legs(c, c, darker(c, 0.35), { side: against(c) }) },
    shorts: { name: 'Shorts', paint: (c, skin) => legs(c, skin, SOCK) },
    ripped: { name: 'Ripped jeans', paint: (c, skin) => ({ ...legs(c), 'jeans:sh': skin }) },
    leggings: { name: 'Leggings', paint: (c) => legs(c, light(c) ? INK : '#d9d4e4') },
    longsocks: { name: 'Long socks', paint: (c, skin) => ({ ...legs(c, SOCK, SOCK), 'jeans:sh': light(c) ? darker(c, 0.35) : c, 'jeans:th': c, 'jeans:thl': c, 'jeans:tl': mix(c, skin, 0.25) }) },
    dungarees: { name: 'Dungarees', layer: 'bib', paint: (c) => ({ ...legs(c, c, light(c) ? darker(c, 0.3) : paler(c, 0.4)), bib: c, bib2: light(c) ? darker(c, 0.3) : '#f4c542' }) },
    skirt: { name: 'Skirt', layer: 'skirt', paint: (c, skin) => skirt(c, skin, { v: darker(c, 0.14), both: darker(c, 0.14) }) },
    tartan: { name: 'Tartan skirt', layer: 'skirt', paint: (c, skin) => skirt(c, skin, { h: darker(c, 0.4), v: darker(c, 0.4), both: against(c) }) },
    longskirt: { name: 'Long skirt', layer: 'longskirt', paint: (c, skin) => skirt(c, skin, { v: darker(c, 0.16), both: darker(c, 0.16) }) },
    pyjamas: { name: 'Pyjamas', paint: (c) => legs(c, c, c, { round: light(c) ? darker(c, 0.3) : paler(c, 0.5) }) },
  },
  // Boots and socks come up over the ankle.
  shoes: {
    sneakers: { name: 'Sneakers', paint: (c) => ({ shoe: c, 'shoe:t': c, 'shoe:b': PALE }) },
    canvas: { name: 'High-tops', paint: (c) => ({ shoe: c, 'shoe:t': PALE, 'shoe:b': PALE, ...ankle(c) }) },
    boots: { name: 'Boots', paint: (c) => ({ shoe: c, 'shoe:t': darker(c, 0.18), 'shoe:b': INK, ...ankle(c) }) },
    runners: { name: 'Running shoes', paint: (c) => ({ shoe: c, 'shoe:t': paler(c, 0.45), 'shoe:b': light(c) ? '#e8437b' : '#d8f24a' }) },
    loafers: { name: 'Loafers', paint: (c, skin) => ({ shoe: c, 'shoe:t': paler(c, 0.16), 'shoe:b': darker(c, 0.55), ...ankle(skin) }) },
    wellies: { name: 'Rain boots', paint: (c) => ({ shoe: c, 'shoe:t': c, 'shoe:b': darker(c, 0.4), ...ankle(c), ...ankle(c, 's') }) },
    sandals: { name: 'Socks and sandals', paint: (c) => ({ shoe: c, 'shoe:t': SOCK, 'shoe:b': darker(c, 0.35), ...ankle(SOCK) }) },
    slippers: { name: 'Slippers', paint: (c) => ({ shoe: paler(c, 0.6), 'shoe:t': c, 'shoe:b': darker(c, 0.35) }) },
    socks: { name: 'Just socks', paint: (c) => ({ shoe: c, 'shoe:t': light(c) ? darker(c, 0.25) : paler(c, 0.5), 'shoe:b': c, ...ankle(c) }) },
  },
};
function ankle(c, part = 'k') { return Object.fromEntries(['', 'h', 'l', 'hl'].map((zone) => [`jeans:${part}${zone}`, c])); }
export const PARTS = Object.keys(WEAR);

/** What the player has always worn. */
export const USUAL = { skin: '#f2c29b', hair: '#3a2a35', cut: 'short', beard: 'none', head: ['phones', '#f3eff7'], eyes: ['none', '#35323f'], shirt: ['hoodie', 'week'], pants: ['jeans', '#47578a'], shoes: ['sneakers', '#f0e9e0'] };

// --- keeping it -----------------------------------------------------------------------------------

const has = (list, id) => list.some(([v]) => v === id);

/** A look from what was saved. Whatever can't be read, or isn't there any more, goes back to the usual. */
export function readLook(text) {
  let kept = null;
  try { kept = JSON.parse(text); } catch { /* not one of ours */ }
  if (Number.isInteger(kept)) return { ...USUAL, ...LOOKS[kept] };          // from when there were only LOOKS to go through
  const look = { ...USUAL };
  if (!kept || typeof kept !== 'object') return look;
  if (has(SKINS, kept.skin)) look.skin = kept.skin;
  if (has(HAIRS, kept.hair)) look.hair = kept.hair;
  if (has(CUTS, kept.cut)) look.cut = kept.cut;
  if (has(BEARDS, kept.beard)) look.beard = kept.beard;
  // Glasses used to go where a hat goes, so whoever had some on had nothing else.
  if (Array.isArray(kept.head) && ['glasses', 'shades'].includes(kept.head[0])) kept = { ...kept, head: ['bare', USUAL.head[1]], eyes: kept.head };
  for (const part of PARTS) {
    const [cut, dye] = Array.isArray(kept[part]) ? kept[part] : [];
    look[part] = [Object.hasOwn(WEAR[part], cut) ? cut : USUAL[part][0], has(DYES, dye) ? dye : USUAL[part][1]];
  }
  return look;
}

const one = (list, random) => list[Math.floor(random() * list.length)];
/** One of a list, or most of the time the first of them, which is nothing. */
const some = (ids, odds, random) => (random() < odds ? one(ids.slice(1), random) : ids[0]);

/** Something else, chosen at random. */
export function anyLook(random = Math.random) {
  const dye = () => one(DYES, random)[0], ids = (part) => Object.keys(WEAR[part]);
  return {
    skin: one(SKINS, random)[0], hair: one(HAIRS, random)[0], cut: one(CUTS, random)[0], beard: some(BEARDS.map(([id]) => id), 0.3, random),
    head: [some(ids('head'), 0.75, random), dye()], eyes: [some(ids('eyes'), 0.4, random), dye()], shirt: [one(ids('shirt'), random), dye()], pants: [one(ids('pants'), random), dye()], shoes: [one(ids('shoes'), random), dye()],
  };
}

// What people wear to a meetup. Most have a hat you see every day, and somebody always comes as a wizard.
const DAILY = ['phones', 'beanie', 'cap', 'backcap', 'bucket', 'beret', 'cats', 'bandana', 'headscarf'], NATURAL = HAIRS.slice(0, 8), LEGS = ['#47578a', '#28305c', '#35323f', '#8f93a5', '#7a5138', '#c9a878', '#6d7440', '#8c2f3f'], FEET = ['#f0e9e0', '#f3eff7', '#35323f', '#7a5138', '#d8433f', '#2f9c9a', '#f4c542'];
/** Somebody at a meetup. `cloth` is a list of colours for what they wear on top, and `random` decides who they are. */
function someone(cloth, random) {
  const ids = (part) => Object.keys(WEAR[part]), dye = () => one(cloth, random), r = random(), head = r < 0.42 ? 'bare' : r < 0.84 ? one(DAILY, random) : one(ids('head').slice(1), random), bottom = one(ids('pants'), random);
  return {
    skin: one(SKINS, random)[0], hair: one(random() < 0.68 ? NATURAL : HAIRS, random)[0], cut: one(CUTS, random)[0], beard: some(BEARDS.map(([id]) => id), head === 'headscarf' ? 0 : 0.28, random),
    head: [head, head === 'phones' && random() < 0.6 ? one(['#f3eff7', '#35323f'], random) : dye()], eyes: [r > 0.4 && r < 0.6 ? one(['glasses', 'square'], random) : some(ids('eyes'), 0.2, random), random() < 0.6 ? '#35323f' : dye()],
    shirt: [one(ids('shirt'), random), dye()], pants: [bottom, ['skirt', 'tartan', 'longskirt', 'pyjamas', 'track'].includes(bottom) && random() < 0.6 ? dye() : one(LEGS, random)], shoes: [one(ids('shoes'), random), one(FEET, random)],
  };
}

// --- wearing it ------------------------------------------------------------------------------------

/** The first `n` people at a meetup, as { id, look }. The same seed always brings the same ones, in the week's colours. */
export function cast(kit, seed, n) {
  const d = dice(hash(`${seed}/crowd`)), cloth = [kit.accent, kit.mod, kit.alpha, mix(kit.mat[2], '#000000', 0.25), '#3c9a57', '#ffc42b', '#2f5bff', '#e8437b', '#f07b3a', '#5b48a8'], random = () => d.next();
  const alike = (a, b) => b && (a.cut === b.cut || (a.head[0] !== 'bare' && a.head[0] === b.head[0]) || a.shirt[0] === b.shirt[0]);
  let before = null;
  return Array.from({ length: n }, (_, id) => {
    let look;
    do look = someone(cloth, random); while (alike(look, before));                 // nobody stands next to their double
    before = look;
    return { id, look: dressed(look) };
  });
}

/** A look as the painters take it. */
export const dressed = (look) => ({ skin: look.skin, hair: look.cut === 'buzz' ? mix(look.hair, look.skin, 0.28) : look.hair, wear: look });

/** The same look on somebody 'young', who has no beard yet, or 'old', who has gone grey. */
export const aged = (look, age) => (age ? dressed({ ...look.wear, ...(age === 'young' ? { beard: 'none', cut: look.wear.cut === 'shaved' ? 'short' : look.wear.cut } : { hair: '#dfe3ee' }) }) : look);

/**
 * The layers a look is made of, in the order they go on. `desk` is for the player in their room, who was drawn
 * with headphones on and has to take those off first, unless they are just what the look has.
 */
export function layersOf(look, desk = false) {
  const { cut, beard, head: [head], eyes: [eyes] } = look, same = desk && head === 'phones' && cut === 'short';
  const hair = COVERED.includes(head) ? null : !FLAT.includes(head) || !UPRIGHT.includes(cut) ? cut : cut === 'short' ? null : `${cut}-under`;
  const over = ['shirt', 'pants'].map((part) => WEAR[part][look[part][0]].layer).filter(Boolean).sort((a, b) => (a === 'apron') - (b === 'apron'));       // an apron goes over everything
  return [!same && desk && 'bare', ...over, !same && head !== 'bare' && head, !same && hair, beard !== 'none' && beard, eyes !== 'none' && eyes].filter(Boolean);
}

/** What `look` does to the palette. Shoes come after the trousers they cover. */
export const clothes = (kit, look) => Object.assign({ beard: look.beard === 'stubble' ? mix(look.skin, look.hair, 0.36) : darker(look.hair, 0.1) }, ...['shirt', 'pants', 'shoes', 'head', 'eyes'].map((part) => {
  const [cut, dye] = look[part], c = dye === 'week' ? kit.accent : dye;
  return WEAR[part][cut].paint(c, look.skin);
}));
