// The people you keep meeting: what each of them looks like, and what they like in a keyboard. Their
// names are in community.js and here, what they say is in sayings.js and chats-folk.js, and theirs.js
// works out what they own this season. No DOM in here.
//
// Somebody with a name that comes back has to be known by their face before you have read it. So `look` is
// the same every time: skin, hair, a beard, and whatever they always have on their head or nose. Of the
// rest they have a few things each, all in colours of their own, and wear another one of them every week.

import { hash } from '../season/chance.js';
import { dressed } from '../room/looks.js';
import { SWITCHES } from '../gear/switches/switches.js';
import { LOCALS, REGULARS } from '../season/community.js';

/** Everybody with a keyboard who may be at any meetup. The one with the switch tester has a table of their own. */
export const CREW = [...REGULARS.filter((name) => name !== 'switchtester'), ...LOCALS];
/** Only at the biggest conventions. */
export const FROM_AFAR = ['hhkb_henrik', 'shift_shirley', 'plateless_petra', 'keywell_kofi'];

const says = (b) => `${b.kind} ${b.note}`, sized = (...sizes) => (b) => sizes.includes(b.size);
/** In one piece, and with a row of letters that you could rest your hands on. */
const whole = (b) => !/split|halves|\b2[78] keys|grid|terminal|178 keys/i.test(b.kind);
const takes = (kind) => (b) => !b.takes || b.takes.some((id) => SWITCHES[id]?.kind === kind);
const PURPLE = /purple|violet|lavender|lilac|plum|grape/i, numbers = /full|96%|98%|1800|number pad|calculator|10[0-9] keys/i;

/**
 * look      skin, hair, cut and beard, and `head` and `eyes` if they always have the same thing on
 * shirts    what they wear in turn, as [what, colour], and `pants` and `shoes`
 * switches  the kind they'd have, or null if they aren't fussy
 * board     which keyboards suit them
 * always    the one keyboard that they have every season
 * finish    the colour they'd have it in, or as near as it comes, and `named` if it has to be called that
 * caps      what they collect: a colour, or 'maker' for one maker or 'any' for whatever they like
 */
export const PEOPLE = {
  clackmaster9k: {
    look: { skin: '#e0a578', hair: '#d23a3a', cut: 'mohawk', beard: 'beard' },
    shirts: [['tank', '#35323f'], ['merch', '#35323f'], ['flannel', '#d8433f']], pants: [['ripped', '#35323f'], ['jeans', '#47578a']], shoes: [['boots', '#35323f']],
    switches: 'clicky', board: (b) => takes('clicky')(b) && whole(b) && ['tkl', '75', '65'].includes(b.size), finish: '#c9b99a', caps: 'Red',
  },
  tactile_tina: {
    look: { skin: '#c98d62', hair: '#3a2a35', cut: 'buns', beard: 'none' },
    shirts: [['stripes', '#f07b3a'], ['knit', '#f4c542'], ['cardigan', '#f07b3a']], pants: [['dungarees', '#47578a'], ['jeans', '#28305c']], shoes: [['canvas', '#f4c542']],
    switches: 'tactile', board: (b) => takes('tactile')(b) && whole(b) && ['65', '75'].includes(b.size), finish: '#f07b3a', caps: 'maker',
  },
  sixtypercent: {
    look: { skin: '#d2a56f', hair: '#221a22', cut: 'buzz', beard: 'stubble' },
    shirts: [['tee', '#f3eff7'], ['tee', '#8f93a5'], ['tank', '#f3eff7']], pants: [['shorts', '#35323f'], ['shorts', '#c9a878']], shoes: [['sneakers', '#f3eff7']],
    switches: 'linear', board: (b) => /^60%/.test(b.kind) && !/number pad|more keys|64 keys/.test(b.kind) && takes('linear')(b) && whole(b), finish: '#d9d6de', caps: 'Neutral',
  },
  moundsofcaps: {
    look: { skin: '#f2c29b', hair: '#d9693b', cut: 'curly', beard: 'beard', head: ['bucket', '#3c9a57'] },
    shirts: [['flannel', '#d8433f'], ['tiedye', '#7a58c4'], ['stripes', '#3c9a57']], pants: [['dungarees', '#7a5138'], ['dungarees', '#47578a']], shoes: [['boots', '#7a5138']],
    switches: null, board: (b) => whole(b) && b.size === 'tkl' && /tenkeyless|full|1800/i.test(b.kind) && !b.takes, finish: '#3c9a57', caps: 'any',
  },
  budgetkeeb: {
    look: { skin: '#b67d4e', hair: '#221a22', cut: 'short', beard: 'goatee', head: ['cap', '#f4c542'] },
    shirts: [['layers', '#4aa3e8'], ['jersey', '#d8433f'], ['tee', '#8fc24a']], pants: [['ripped', '#47578a'], ['shorts', '#6d7440']], shoes: [['sandals', '#7a5138']],
    switches: 'tactile', board: (b) => b.price < 100 && takes('tactile')(b) && whole(b), finish: '#35323f', caps: 'any',
  },
  onemorecap: {
    look: { skin: '#eab48c', hair: '#7a4a2b', cut: 'bob', beard: 'none', head: ['keycap', '#ee7fae'] },
    shirts: [['merch', '#28305c'], ['hoodie', '#ee7fae'], ['baseball', '#ee7fae']], pants: [['jeans', '#47578a'], ['leggings', '#35323f']], shoes: [['sneakers', '#ee7fae']],
    switches: 'linear', board: (b) => whole(b) && sized('65', '75', 'alice')(b) && takes('linear')(b), finish: '#ee9fbe', caps: 'any',
  },
  linear_larry: {
    look: { skin: '#fbe3d0', hair: '#dfe3ee', cut: 'shaved', beard: 'moustache', eyes: ['glasses', '#35323f'] },
    shirts: [['cardigan', '#47578a'], ['tee', '#4aa3e8'], ['zip', '#28305c']], pants: [['jeans', '#8f93a5'], ['track', '#28305c']], shoes: [['loafers', '#7a5138']],
    switches: 'linear', board: (b) => whole(b) && sized('65', 'tkl')(b) && takes('linear')(b) && !numbers.test(b.kind), finish: '#5b7fc4', caps: 'Blue',
  },
  ortho_otto: {
    look: { skin: '#f6d2b8', hair: '#e8c46a', cut: 'short', beard: 'none', eyes: ['square', '#35323f'] },
    shirts: [['flannel', '#2f9c9a'], ['flannel', '#47578a'], ['flannel', '#8c2f3f']], pants: [['rolled', '#35323f'], ['jeans', '#c9a878']], shoes: [['loafers', '#35323f']],
    switches: 'tactile', board: (b) => /grid/i.test(b.kind), finish: '#2f9c9a', caps: 'Green',
  },
  spacebarbara: {
    look: { skin: '#8d5a3b', hair: '#dfe3ee', cut: 'bun', beard: 'none', head: ['flowers', '#4aa3e8'] },
    shirts: [['cardigan', '#4aa3e8'], ['floral', '#28305c'], ['knit', '#bda6ec']], pants: [['longskirt', '#28305c'], ['longskirt', '#4aa3e8']], shoes: [['loafers', '#28305c']],
    switches: 'linear', board: (b) => whole(b) && b.layout.keys.some((k) => k.w >= 6.75) && takes('linear')(b) && !numbers.test(b.kind), finish: '#4a6fc4', caps: 'Blue',
  },
  numlock_ness: {
    look: { skin: '#fbe3d0', hair: '#8f3b2c', cut: 'long', beard: 'none', head: ['phones', '#8fc24a'] },
    shirts: [['zip', '#8fc24a'], ['hoodie', '#8f93a5'], ['layers', '#3c9a57']], pants: [['jeans', '#28305c'], ['pyjamas', '#8fc24a']], shoes: [['slippers', '#8fc24a']],
    switches: 'linear', board: (b) => /full size/i.test(b.kind) && whole(b) && !/no f-row/i.test(b.kind) && takes('linear')(b), finish: '#8f93a5', caps: 'Green',
  },
  wristrest_wren: {
    look: { skin: '#a86f4a', hair: '#dfe3ee', cut: 'locs', beard: 'none', eyes: ['glasses', '#7a5138'] },
    shirts: [['knit', '#7a5138'], ['cardigan', '#c9a878'], ['overshirt', '#6d7440']], pants: [['longskirt', '#7a5138'], ['track', '#6d7440']], shoes: [['sandals', '#7a5138']],
    switches: 'tactile', board: (b) => whole(b) && (/wood|walnut|bamboo|beech/i.test(`${b.made} ${says(b)}`) || (b.size === 'alice' && /alice|arisu/i.test(b.kind))) && takes('tactile')(b), finish: '#8a5a34', caps: 'Neutral',
  },
  barebones_bo: {
    look: { skin: '#533226', hair: '#221a22', cut: 'shaved', beard: 'none' },
    shirts: [['tank', '#f0e9e0'], ['tee', '#f0e9e0'], ['tee', '#35323f']], pants: [['shorts', '#8f93a5'], ['rolled', '#8f93a5']], shoes: [['socks', '#f3eff7']],
    switches: 'linear', board: (b) => whole(b) && /winkeyless|WKL|HHKB|corners left out|58 keys/i.test(b.kind) && takes('linear')(b), finish: '#b9b7bd', caps: 'Neutral',
  },
  capslock_carl: {
    look: { skin: '#f2c29b', hair: '#d9693b', cut: 'quiff', beard: 'moustache' },
    shirts: [['hivis', '#8fc24a'], ['hivis', '#f07b3a'], ['varsity', '#d8433f']], pants: [['jeans', '#47578a'], ['jeans', '#28305c']], shoes: [['runners', '#d8433f']],
    switches: 'clicky', board: (b) => whole(b) && sized('tkl', '75')(b) && takes('clicky')(b) && !/HHKB|WKL|winkeyless/i.test(b.kind), finish: '#d8433f', caps: 'Red',
  },
  fkey_faye: {
    look: { skin: '#e0a578', hair: '#e8437b', cut: 'bob', beard: 'none', head: ['beret', '#28305c'] },
    shirts: [['layers', '#d93b8c'], ['stripes', '#28305c'], ['suit', '#28305c']], pants: [['tartan', '#d93b8c'], ['skirt', '#28305c']], shoes: [['boots', '#8c2f3f']],
    switches: 'tactile', board: (b) => whole(b) && (/F13/.test(says(b)) || /^tenkeyless(, 8[47] keys)?$/i.test(b.kind)) && takes('tactile')(b), finish: '#e07aa8', caps: 'Red',
  },
  homerow_hana: {
    look: { skin: '#f6d2b8', hair: '#221a22', cut: 'ponytail', beard: 'none', head: ['sweatband', '#2f9c9a'] },
    shirts: [['jersey', '#2f9c9a'], ['tank', '#2f9c9a'], ['zip', '#f3eff7']], pants: [['track', '#35323f'], ['leggings', '#2f9c9a']], shoes: [['runners', '#2f9c9a']],
    switches: 'linear', board: (b) => b.size === '40' && whole(b) && takes('linear')(b), finish: '#49b0a8', caps: 'maker',
  },
  gasket_gus: {
    look: { skin: '#c98d62', hair: '#7a4a2b', cut: 'curly', beard: 'beard', head: ['beanie', '#8f93a5'] },
    shirts: [['puffer', '#f07b3a'], ['puffer', '#47578a'], ['puffer', '#6d7440']], pants: [['jeans', '#35323f'], ['track', '#8f93a5']], shoes: [['slippers', '#f07b3a']],
    switches: 'tactile', board: (b) => /gasket/i.test(b.mount) && whole(b) && takes('tactile')(b), finish: '#e8955a', caps: 'maker',
  },
  pcb_priya: {
    look: { skin: '#b67d4e', hair: '#221a22', cut: 'braids', beard: 'none', eyes: ['loupe', '#3c9a57'] },
    shirts: [['overshirt', '#3c9a57'], ['merch', '#3c9a57'], ['tee', '#28305c']], pants: [['dungarees', '#35323f'], ['jeans', '#35323f']], shoes: [['canvas', '#3c9a57']],
    switches: 'linear', board: (b) => whole(b) && sized('60', '65', '75')(b) && (/circuit board|PCB|see-?through|acrylic|clear|polycarbonate/i.test(`${b.mount} ${b.made} ${says(b)}`)) && takes('linear')(b), finish: '#3f9a6a', caps: 'Green',
  },
  lube_station_lou: {
    look: { skin: '#6f4530', hair: '#221a22', cut: 'afro', beard: 'goatee' },
    shirts: [['apron', '#f0e9e0'], ['apron', '#8f93a5'], ['apron', '#7a5138']], pants: [['jeans', '#28305c'], ['jeans', '#35323f']], shoes: [['boots', '#7a5138']],
    switches: 'linear', board: (b) => whole(b) && sized('65', '75', 'tkl')(b) && !b.takes && !numbers.test(b.kind), finish: '#e6dcc6', caps: 'Gold',
  },
  stab_rattle_ray: {
    look: { skin: '#d2a56f', hair: '#dfe3ee', cut: 'curly', beard: 'stubble', head: ['earmuffs', '#d8433f'] },
    shirts: [['zip', '#d8433f'], ['overshirt', '#47578a'], ['hoodie', '#35323f']], pants: [['jeans', '#47578a'], ['jeans', '#7a5138']], shoes: [['sneakers', '#d8433f']],
    switches: 'tactile', board: (b) => whole(b) && sized('tkl', '65')(b) && !b.takes && !numbers.test(b.kind), finish: '#6a6a76', caps: 'any',
  },
  tilde_tomas: {
    look: { skin: '#eab48c', hair: '#3a2a35', cut: 'quiff', beard: 'moustache', eyes: ['square', '#f4c542'] },
    shirts: [['floral', '#2f9c9a'], ['floral', '#f07b3a'], ['cardigan', '#f4c542']], pants: [['rolled', '#c9a878'], ['jeans', '#7a5138']], shoes: [['loafers', '#c9a878']],
    switches: 'tactile', board: (b) => whole(b) && b.size === '75' && takes('tactile')(b), finish: '#d9b23c', caps: 'Gold',
  },
  numpad_nadia: {
    look: { skin: '#e0a578', hair: '#221a22', cut: 'bob', beard: 'none', head: ['headscarf', '#8c2f3f'], eyes: ['square', '#35323f'] },
    shirts: [['suit', '#47578a'], ['cardigan', '#8c2f3f'], ['suit', '#35323f']], pants: [['longskirt', '#35323f'], ['longskirt', '#47578a']], shoes: [['loafers', '#35323f']],
    switches: 'linear', board: (b) => b.size === 'tkl' && /^tenkeyless/i.test(b.kind) && whole(b) && takes('linear')(b), finish: '#8c4a5a', caps: 'Purple',
  },
  backlit_bea: {
    look: { skin: '#8d5a3b', hair: '#8a5bd0', cut: 'long', beard: 'none', head: ['cats', '#7a58c4'] },
    shirts: [['knit', '#7a58c4'], ['hoodie', '#7a58c4'], ['tiedye', '#7a58c4']], pants: [['leggings', '#35323f'], ['ripped', '#35323f']], shoes: [['canvas', '#7a58c4']],
    switches: 'linear', board: (b) => whole(b) && b.colours.some((c) => PURPLE.test(c.name)) && takes('linear')(b), finish: '#8a5bd0', named: PURPLE, caps: 'Purple',
  },
  hhkb_henrik: {
    look: { skin: '#f6d2b8', hair: '#f1e2b8', cut: 'long', beard: 'beard' },
    shirts: [['hoodie', '#8f93a5'], ['tee', '#8f93a5'], ['zip', '#8f93a5']], pants: [['jeans', '#35323f']], shoes: [['sneakers', '#8f93a5']],
    switches: null, board: (b) => /^HHKB/.test(b.name), always: 'HHKB Professional', finish: '#e4e0d4', caps: 'Neutral',
  },
  shift_shirley: {
    look: { skin: '#6f4530', hair: '#f1e2b8', cut: 'buzz', beard: 'none', eyes: ['hearts', '#d8433f'] },
    shirts: [['varsity', '#7a58c4'], ['varsity', '#2f9c9a'], ['baseball', '#8c2f3f']], pants: [['skirt', '#35323f'], ['longsocks', '#7a58c4']], shoes: [['canvas', '#d8433f']],
    switches: 'tactile', board: (b) => whole(b) && b.size === 'tkl' && /^tenkeyless/i.test(b.kind) && takes('tactile')(b), finish: '#7a58c4', caps: 'Purple',
  },
  plateless_petra: {
    look: { skin: '#fbe3d0', hair: '#221a22', cut: 'bob', beard: 'none', head: ['bandana', '#d8433f'] },
    shirts: [['stripes', '#28305c'], ['stripes', '#d8433f'], ['knit', '#28305c']], pants: [['rolled', '#28305c'], ['shorts', '#28305c']], shoes: [['wellies', '#f4c542']],
    switches: 'linear', board: (b) => /or none|no plate/i.test(b.plate ?? '') && whole(b) && takes('linear')(b), finish: '#3a4a7a', caps: 'Blue',
  },
  keywell_kofi: {
    look: { skin: '#533226', hair: '#221a22', cut: 'curly', beard: 'beard', eyes: ['glasses', '#f4c542'] },
    shirts: [['floral', '#f4c542'], ['puffer', '#f4c542'], ['layers', '#3c9a57']], pants: [['jeans', '#28305c'], ['shorts', '#c9a878']], shoes: [['runners', '#f4c542']],
    switches: 'tactile', board: (b) => /split|halves/i.test(b.kind) && !/in one (case|piece)|laptop/i.test(b.kind) && takes('tactile')(b), finish: '#4a4a52', caps: 'Gold',
  },
};

/** Do they come back every season? */
export const isRegular = (name) => name in PEOPLE;

const turn = (list, name, part, week) => list[(hash(`${name}/${part}`) + week) % list.length];
/** What one of them looks like in this `week`, counted from the first one of all: always the same face, and something else on. */
export function regularLook(name, week = 0) {
  const { look: { head = ['bare', '#35323f'], eyes = ['none', '#35323f'], ...face }, shirts, pants, shoes } = PEOPLE[name];
  return dressed({ ...face, head, eyes, shirt: turn(shirts, name, 'shirt', week), pants: turn(pants, name, 'pants', week), shoes: turn(shoes, name, 'shoes', week) });
}
