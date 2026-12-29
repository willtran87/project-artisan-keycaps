// The page for looking a cap over from every side. turn.html?cap=bongo&colorway=2
// opens a given cap; any sculpt id works, including the stand-ins. Add
// &stem=topre to start with the Topre stem on a cap that came with both.

import { SCULPTS, MODELLED } from './caps/sculpts.js';
import { COLORWAYS } from './caps/colorways/colorways.js';
import { KITS } from './season/kits.js';
import { wear } from './ui/pixels.js';
import { VIEWS, hold, prefer } from './ui/hand.js';
import { STEMS, stemsOf } from './caps/stems.js';

const SIZE = 96;
const $ = (id) => document.getElementById(id);
const asked = new URLSearchParams(location.search);

prefer(asked.get('stem'));
const cap = hold($('cap'), { size: SIZE });
$('stem').append(cap.controls);
const option = (value, text) => Object.assign(document.createElement('option'), { value, textContent: text });

const ids = [...MODELLED];
const validCap = (q) => typeof q === 'string' && Object.hasOwn(SCULPTS, q) && Object.hasOwn(COLORWAYS, q) && Array.isArray(COLORWAYS[q]) && COLORWAYS[q].length > 0;
const askedCap = asked.get('cap');
let id = validCap(askedCap) ? askedCap : ids[0];
if (!ids.includes(id)) ids.unshift(id);
const sculptOption = (i) => option(i, `${SCULPTS[i].name} (${SCULPTS[i].maker})`);
$('sculpt').append(...ids.map(sculptOption));

function dress(n) {
  const cw = COLORWAYS[id][n] ?? COLORWAYS[id][0], s = SCULPTS[id];
  $('name').textContent = cw.name;
  $('origin').textContent = `${s.name} by ${s.maker}`;
  $('cap').setAttribute('aria-label', `${cw.name}, ${s.name} by ${s.maker}`);
  cap.show(id, cw);
}

/** Colorways that came in Topre say so in the list, unless their name already does. */
function label(cw) {
  const stems = stemsOf(SCULPTS[id], cw);
  if (!stems.includes('topre') || /topre|\bT\)/i.test(cw.name)) return cw.name;
  return `${cw.name} (${stems.map((s) => STEMS[s].name).join(' or ')})`;
}

function pick(next, n = 0) {
  id = validCap(next) ? next : ids[0];
  const list = COLORWAYS[id], idx = Number.isInteger(n) && n >= 0 && n < list.length ? n : 0;
  $('sculpt').value = id;
  $('colorway').replaceChildren(...list.map((cw, i) => option(i, label(cw))));
  $('colorway').value = idx;
  dress(idx);
}

$('sculpt').onchange = (e) => pick(e.target.value);
$('colorway').onchange = (e) => dress(+e.target.value);

for (const [name, view] of Object.entries(VIEWS)) {
  if (name === 'underside') continue;   // "Flip over" does that
  const b = Object.assign(document.createElement('button'), { className: 'key', onclick: () => cap.turnTo(view) });
  b.append(Object.assign(document.createElement('span'), { textContent: name[0].toUpperCase() + name.slice(1) }));
  $('views').append(b);
}

// One art pixel should always cover a whole number of screen pixels.
function fit() {
  const unit = SIZE / (devicePixelRatio || 1);
  const room = Math.min(document.documentElement.clientWidth - 32, Math.max(innerHeight - 330, 288), 672);
  document.documentElement.style.setProperty('--stage', `${unit * Math.max(2, Math.floor(room / unit))}px`);
}
addEventListener('resize', fit);
wear(KITS[0]);
fit();
pick(id, +asked.get('colorway') || 0);

// Few caps ever came in Topre and most of those are stand-ins, so list them too.
// This reads every colorway in the archive, so the first cap is drawn before it.
setTimeout(() => {
  const group = Object.assign(document.createElement('optgroup'), { label: 'Also made in Topre' });
  group.append(...Object.keys(SCULPTS).filter((i) => !ids.includes(i) && COLORWAYS[i].some((cw) => stemsOf(SCULPTS[i], cw).includes('topre'))).map(sculptOption));
  $('sculpt').append(group);
}, 300);
