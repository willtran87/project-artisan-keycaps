// The catalogue of keycap sets: every one in the game, drawn, with where its facts came from.

import { KEYSETS, MATERIALS, PROFILES } from './gear/keysets/keysets.js';
import { setBoard, setSide } from './gear/keysets/setart.js';
import { pickup } from './ui/pickup.js';
import { buildOf, creditOf, flexOf, madeOf, suits, worthOf } from './gear/keysets/setwords.js';
import { KITS } from './season/kits.js';
import { wear } from './ui/pixels.js';

wear(KITS[1]);
const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids.filter(Boolean));
  return e;
};
const p = (text, className = '') => el('p', { textContent: text, className });

const all = Object.values(KEYSETS), sorts = {
  worth: ['Dearest first', (a, b) => b.resale - a.resale],
  rare: ['Rarest first', (a, b) => (a.made ?? 1e9) - (b.made ?? 1e9)],
  year: ['Oldest first', (a, b) => (a.year ?? 9999) - (b.year ?? 9999)],
};

function card(k) {
  return el('li', {}, pickup(setBoard(k), { set: k }),
    el('h3', { textContent: k.name }), p(creditOf(k)), p(buildOf(k)), p(madeOf(k)),
    p(k.plain ? 'Comes with the keyboard' : `${k.generic ? 'Costs' : 'Group buy'} $${k.buy}. ${worthOf(k)}.`), p(`${suits(k)}. ${flexOf(k)}.`, 'soft'));
}

function show() {
  const profile = $('profile').value, material = $('material').value;
  const sets = all.filter((k) => (!profile || k.profile === profile) && (!material || k.material === material)).sort(sorts[$('sort').value][1]);
  $('sets').replaceChildren(...sets.map(card));
  $('found').textContent = sets.length ? `${sets.length} ${sets.length === 1 ? 'set' : 'sets'}` : 'No sets are made that way.';
}

const option = (value, text) => el('option', { value, textContent: text });
$('profile').append(option('', 'Any profile'), ...Object.entries(PROFILES).map(([id, v]) => option(id, v.name)));
$('material').append(option('', 'Any material'), ...Object.entries(MATERIALS).map(([id, v]) => option(id, v.name)));
$('sort').append(...Object.entries(sorts).map(([id, [name]]) => option(id, name)));
for (const id of ['profile', 'material', 'sort']) $(id).onchange = show;

$('shapes').append(...Object.entries(PROFILES).map(([id, v]) => {
  const k = all.find((x) => x.profile === id && !x.plain) ?? all.find((x) => x.profile === id);
  return el('li', {}, setSide(k), el('h3', { textContent: v.name }), p(`${v.height} mm. ${v.about}.`));
}));
$('plastics').append(...Object.values(MATERIALS).map((m) => el('li', {}, el('h3', { textContent: m.name }), p(`${m.about}.`))));
show();
