// The cap tray: every sculpt and colorway in the archive, searchable.

import { SCULPTS, MODELLED } from './caps/sculpts.js';
import { COLORWAYS, namesToSearch } from './caps/colorways/colorways.js';
import { rollColorway } from './caps/colorways/roll.js';
import { describe, isLeftOut, isModelled, makerSite, makerUrl } from './caps/caps.js';
import { TIERS, marketOf, resale } from './season/market.js';
import { drawCap, unqueue } from './render/render.js';
import { VIEWS, hold } from './ui/hand.js';
import { KITS } from './season/kits.js';
import { keysOf, typeName, wear } from './ui/pixels.js';

const SIZE = 96;
const $ = (id) => document.getElementById(id);

// --- drawing ------------------------------------------------------------------

// The tray wears the first week's keyset. Lights off is the finale's, darker still.
const NIGHT = { ...KITS[7], desk: '#151030', panel: '#0b0720', mat: ['#1b1440', '#241b52', '#150f33'] };
const kit = () => (dark ? NIGHT : KITS[0]);

let dark = false;
let picked = null;                    // { id, cw }

const hand = hold($('stage'), { size: SIZE });
$('cap-stem').append(hand.controls);

/** What we know about where the shape and the colours came from. */
function provenance(id, cw) {
  if (cw.rolled) return `Rolled from seed ${cw.seed}. Not a real release.`;
  const shape = isLeftOut(id, cw) ? 'A plain key, not the real shape' : isModelled(id) ? 'Shape modelled from photos' : 'Stand-in shape, not the real sculpt';
  if (!cw.byName) return `${shape}. Colors matched by eye.`;
  if (cw.photo) return `${shape}. Colors read from its photo.`;
  return `${shape}. ${cw.guessed ? 'The name gives no color, so these colors are made up.' : 'Colors guessed from the name.'}`;
}

const dollars = (n) => `$${Math.round(n).toLocaleString('en-US')}`;

function select(id, cw) {
  // Another colorway of the same sculpt stays the way you were holding it.
  hand.show(id, cw, picked?.id === id ? undefined : VIEWS.front);
  picked = { id, cw };
  markPicked();

  const s = SCULPTS[id], m = marketOf(id);
  spell();
  $('cap-origin').textContent = `${s.name} by ${s.maker}`;
  $('cap-finish').textContent = `${describe(cw)}.${cw.size ? ` ${cw.size === 1 ? 'One cap' : `${cw.size} caps`} made.` : ''}`;
  $('cap-worth').textContent = cw.rolled ? '' : `In the game: ${dollars(m.retail[0])} to ${dollars(m.retail[1])} new, resells for around ${dollars(resale(id, cw.name))}. Market tier: ${TIERS[m.tier].name.toLowerCase()}.`;
  $('cap-truth').textContent = provenance(id, cw);
  $('cap-source').replaceChildren(...(cw.rolled ? [] : [Object.assign(document.createElement('a'), { href: makerUrl(s), textContent: makerSite(s), target: '_blank', rel: 'noopener' })]));
  $('stage').setAttribute('aria-label', `${cw.name}, ${s.name} by ${s.maker}`);
}

function markPicked() {
  for (const w of document.querySelectorAll('.well[aria-pressed]')) w.setAttribute('aria-pressed', w.cap.cw === picked.cw && w.cap.id === picked.id);
}

/** Spell the cap's name in keycaps. */
function spell() {
  const room = $('cap-name').clientWidth || 480;
  $('cap-name').replaceChildren(typeName(picked.cw.name, keysOf(kit()), { tag: 'h1', room, max: 3 }).el);
}

// --- the tray --------------------------------------------------------------------

const ROWS = 24;                      // sculpts added at a time
const FIRST = 6, MORE = 56;           // colorways shown at first, and with each press

const count = (n, one) => `${n.toLocaleString('en-US')} ${one}${n === 1 ? '' : 's'}`;
const make = (tag, props = {}, ...children) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };

// Rows draw their caps when they scroll into view and give up their place in the
// queue when they leave, so a fast scroll never waits for caps it has passed.
const watch = new IntersectionObserver((entries) => {
  for (const { target: row, isIntersecting } of entries) {
    row.near = isIntersecting;
    if (isIntersecting) row.draw(); else if (row.dataset.sculpt !== picked?.id) unqueue(row.dataset.sculpt);
  }
}, { rootMargin: '300px' });

function makeWell(id, cw) {
  const canvas = make('canvas', { width: SIZE, height: SIZE });
  const b = make('button', { className: cw.rolled ? 'well rolled' : 'well', title: cw.name, cap: { id, cw } }, canvas);
  b.setAttribute('aria-label', `${cw.name}, ${SCULPTS[id].name}${cw.rolled ? ', rolled' : ''}`);
  b.setAttribute('aria-pressed', !!picked && picked.cw === cw && picked.id === id);
  b.onclick = () => select(id, cw);
  b.draw = async () => {
    const look = String(dark);
    if (b.look === look) return;
    b.look = look;
    if (!await drawCap(canvas, id, cw, { dark }) && b.look === look) b.look = null;
  };
  return b;
}

/** One sculpt: its first colorways, a way to see the rest, and an empty switch to roll into. */
function makeRow(id, query) {
  const s = SCULPTS[id], all = COLORWAYS[id];
  // Colorways that match the search come first.
  const hits = query ? all.filter((cw) => cw.name.toLowerCase().includes(query)) : [];
  const list = hits.length && hits.length < all.length ? [...hits, ...all.filter((cw) => !hits.includes(cw))] : all;
  const row = make('section', { className: 'row' });
  row.dataset.sculpt = id;
  const maker = make('button', { className: 'by', textContent: s.maker, title: `Show only ${s.maker}` });
  maker.onclick = () => { $('maker').value = s.maker; search(); $('maker').focus(); };
  const wells = make('div', { className: 'wells' });
  const empty = make('button', { className: 'well empty', title: 'Roll a new colorway' });
  empty.setAttribute('aria-label', `Roll a new ${s.name} colorway`);
  const more = make('button', { className: 'more' });
  let shown = 0;
  const show = (n) => {
    const from = shown;
    shown = Math.min(list.length, shown + n);
    for (let i = from; i < shown; i++) empty.before(makeWell(id, list[i]));
    more.hidden = shown === list.length;
    more.textContent = `Show ${Math.min(MORE, list.length - shown)} more`;
    if (from) { row.draw(); wells.children[from].focus({ preventScroll: true }); }
  };
  row.draw = () => { for (const w of wells.children) w.draw?.(); };
  row.roll = () => {
    const cw = rollColorway(s, Math.floor(Math.random() * 1e6)), well = makeWell(id, cw);
    empty.before(well);
    well.draw();
    select(id, cw);
  };
  empty.onclick = row.roll;
  more.onclick = () => show(MORE);
  wells.append(empty);
  show(all.length === FIRST + 1 ? FIRST + 1 : FIRST);
  row.append(
    make('h2', {}, s.name, maker),
    make('p', { className: 'soft' }, `${count(all.length, 'colorway')}. ${hits.length && hits.length < all.length ? `${hits.length} ${hits.length === 1 ? 'match' : 'matches'} for “${query}” shown first. ` : ''}${isModelled(id) ? 'Modelled from photos.' : 'Stand-in shape.'}`),
    wells, more,
  );
  return row;
}

// --- search ------------------------------------------------------------------------

// Sculpts modelled from photos come first, then those with the most colorways.
const byCount = Object.keys(SCULPTS).sort((a, b) => isModelled(b) - isModelled(a) || SCULPTS[b].count - SCULPTS[a].count);
let names;                            // sculpt id -> all its colorway names, for searching
let found = byCount, query = '', shownRows = 0;

function addRows() {
  const batch = found.slice(shownRows, shownRows + ROWS).map((id) => makeRow(id, query));
  shownRows += batch.length;
  $('rows').append(...batch);
  batch.forEach((row) => watch.observe(row));
  $('more-rows').hidden = shownRows >= found.length;
  $('more-rows').firstElementChild.textContent = `Show ${Math.min(ROWS, found.length - shownRows)} more sculpts`;
  return batch[0];
}

function search() {
  query = $('search').value.trim().toLowerCase();
  const maker = $('maker').value, real = $('real').checked;
  if (query) names ??= namesToSearch();
  const pool = byCount.filter((id) => (!maker || SCULPTS[id].maker === maker) && (!real || isModelled(id)));
  const titled = (id) => `${SCULPTS[id].name} ${SCULPTS[id].archive} ${SCULPTS[id].maker}`.toLowerCase().includes(query);
  found = query ? [...pool.filter(titled), ...pool.filter((id) => !titled(id) && names.get(id).includes(query))] : pool;
  watch.disconnect();
  document.querySelectorAll('.row').forEach((r) => unqueue(r.dataset.sculpt));
  $('rows').replaceChildren();
  shownRows = 0;
  $('found').textContent = found.length
    ? `${count(found.length, 'sculpt')}${query ? (found.length === 1 ? ' matches' : ' match') : ` with ${count(found.reduce((n, id) => n + SCULPTS[id].count, 0), 'colorway')}`}.`
    : 'Nothing matches. Try a shorter word, or clear the maker.';
  $('clear').hidden = !query && !maker && !real;
  addRows();
}

for (const m of [...new Set(byCount.map((id) => SCULPTS[id].maker))].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }))) $('maker').append(new Option(m, m));

let typing;
$('search').oninput = () => { clearTimeout(typing); typing = setTimeout(search, 160); };
$('maker').onchange = $('real').onchange = search;
$('find').onsubmit = (e) => { e.preventDefault(); clearTimeout(typing); search(); };
$('clear').onclick = () => { $('find').reset(); search(); $('search').focus(); };
$('more-rows').onclick = () => addRows()?.querySelector('.well')?.focus({ preventScroll: true });

// --- controls ----------------------------------------------------------------------

$('turn-left').onclick = () => hand.nudge(-Math.PI / 12, 0);
$('turn-right').onclick = () => hand.nudge(Math.PI / 12, 0);
$('roll').onclick = () => {
  const row = document.querySelector(`.row[data-sculpt="${picked.id}"]`);
  if (row) row.roll(); else select(picked.id, rollColorway(SCULPTS[picked.id], Math.floor(Math.random() * 1e6)));
};
$('lights').onclick = () => {
  dark = !dark;
  wear(kit());
  spell();
  $('lights').setAttribute('aria-pressed', dark);
  $('lights').firstElementChild.textContent = dark ? 'Lights on' : 'Lights off';
  document.querySelectorAll('.row').forEach((r) => r.near && r.draw());
  hand.lights(!dark);
};

// One art pixel should always cover a whole number of screen pixels.
function fit() {
  const dpr = devicePixelRatio || 1;
  const unit = SIZE / dpr;
  const wide = document.documentElement.clientWidth;   // innerWidth grows if anything sticks out
  const room = wide > 1000 ? Math.min(wide * 0.36, innerHeight - 330) : Math.min(wide - 32, 384);
  document.documentElement.style.setProperty('--cap', `${unit * Math.max(1, Math.round(dpr))}px`);
  document.documentElement.style.setProperty('--stage', `${unit * Math.max(2, Math.floor(room / unit))}px`);
}
addEventListener('resize', fit);
wear(kit());
fit();

select(MODELLED[0], COLORWAYS[MODELLED[0]][0]);
search();
