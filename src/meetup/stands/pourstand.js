// The casting bench, close up: three moulds by one maker, a row of pots, and the maker, who does the scary bit for you.
// closeup.js has the people behind it and the card beside it, and workshop.js the rules.

import { dice, hash } from '../../season/chance.js';
import { enlarge } from '../../ui/frame.js';
import { burst, calm } from '../../ui/motion.js';
import { addsTonight, canAdjust, canPour, homeFlex, pourCap, pourOf } from '../../season/season.js';
import { CAST, POUR } from '../talk/sayings.js';
import { another, lineFor } from '../talk/talk.js';
import { RESIN } from '../hall/venues.js';
import { CASTING, POTS, WAYS, mouldsOf, nameFor } from './workshop.js';

const { abs, floor, max, min, sin } = Math;

const W = 184, H = 88;                                 // the picture of it being poured, in dots of two pixels
const LENGTH = 5000;                                   // how long that takes, in milliseconds
const clamp = (v) => max(0, min(1, v)), part = (t, from, to) => clamp((t - from) / (to - from));
const soft = (v) => v * v * (3 - 2 * v);

/** The mould, cut open so that you can see it fill up, `t` of the way through. Resin goes in upside down, so the top of the cap is at the bottom. */
export function paint(ctx, t, { a, b, way }) {
  const box = (colour, x, y, w, h) => { ctx.fillStyle = colour; ctx.fillRect(floor(x), floor(y), floor(w), floor(h)); };
  const first = POTS[a].c, second = way.two ? POTS[b].c : null, shake = t > 0.46 && t < 0.58 ? floor(sin(t * 420) * 1.6) : 0, X = W / 2 + shake, low = 74, deep = 34;
  ctx.clearRect(0, 0, W, H);
  // the bench, with a few old accidents on it
  box('#8f97a8', 0, 76, W, 3); box('#5d6478', 0, 79, W, 9);
  for (const [x, w, c] of [[14, 9, 2], [31, 4, 8], [142, 12, 10], [160, 5, 4], [66, 3, 6]]) box(POTS[c].c, x, 76, w, 1);
  // the mould
  box('#cfc6d6', X - 40, 32, 80, 44); box('#fbf6ee', X - 40, 32, 80, 42); box('#e4dce8', X - 40, 70, 80, 4);
  for (const s of [-1, 1]) for (const y of [38, 62]) { box('#d2c8da', X + s * 34 - 2, y, 4, 4); }
  // the hole in it, and what is in that
  const full = part(t, 0.06, way.two ? 0.42 : 0.36), top = low - 4 - deep * full, wide = (y) => 15 + ((low - 4 - y) / deep) * 7, mixed = part(t, 0.24, 0.36);
  const sides = [part(t, 0.07, 0.25), part(t, 0.24, 0.42)].map((v) => low - 4 - deep * v);        // with something between them, one side is filled and then the other
  for (let y = low - 4 - deep; y < low - 4; y++) {
    const half = floor(wide(y));
    box('#b9aec4', X - half - 1, y, 2 * half + 2, 1);
    if (way.id === 'halves') { box('#6c6078', X - half, y, 2 * half, 1); if (y >= sides[0]) box(first, X - half, y, half, 1); if (y >= sides[1]) box(second, X, y, half, 1); continue; }
    if (y < top) { box('#6c6078', X - half, y, 2 * half, 1); continue; }
    const up = (low - 4 - y) / deep;
    if (way.id === 'layers') box(up < 0.5 ? first : second, X - half, y, 2 * half, 1); else {
      box(first, X - half, y, 2 * half, 1);
      if (way.id === 'swirl') for (let x = -half; x < half; x++) if (sin(x * 0.42 + sin(y * 0.31 + t * 9 * (1 - part(t, 0.5, 0.6))) * 2.4) > 1.25 - mixed) box(second, X + x, y, 1, 1);
      if (way.id === 'clear') { ctx.globalAlpha = 0.3; box('#ffffff', X - half + 2, y, 2 * half - 4, 1); box('#ffffff', X - half + 5, y, 3, 1); ctx.globalAlpha = 1; }
      if (way.id === 'glitter') for (let x = -half; x < half; x++) if ((x * 7 + y * 13 + (x * y) % 5) % 11 === 0) box((x + y + floor(t * 40)) % 3 ? '#fff1b8' : '#ffffff', X + x, y, 1, 1);
    }
  }
  if (full > 0 && way.id !== 'halves') { ctx.globalAlpha = 0.45; box('#ffffff', X - floor(wide(top)) + 2, top, 9, 1); ctx.globalAlpha = 1; }
  // bubbles, on their way up while it is shaken
  if (t > 0.4 && t < 0.64) for (let i = 0; i < 9; i++) { const age = (t * 7 + i * 0.37) % 1, y = low - 6 - age * (deep - 3); if (y > top) box('#ffffff', X + sin(i * 5) * 13, y, i % 3 ? 1 : 2, i % 3 ? 1 : 2); }
  // the cups. The second comes when the first is half empty
  const cup = (side, colour, from, to) => {
    const come = soft(part(t, from - 0.06, from)) - soft(part(t, to, to + 0.07)); if (come <= 0) return;
    const x = W / 2 + side * (17 + 62 * (1 - come)), y = 13 - 4 * come, flow = t > from && t < to;
    for (let i = 0; i < 17; i++) { const lean = side * i * 0.55 * come; box('#f5eedd', x + lean - 8 + i * 0.12, y + i - 6, 17 - i * 0.24, 1); }
    box(colour, x - 7, y - 6, 15, 3); box('#ffffff', x + side * 5, y - 2, 2, 7);
    if (flow) { const sway = floor(sin(t * 90) * 0.7), at = W / 2 + side * 7 + sway; const to = way.id === 'halves' ? sides[side < 0 ? 0 : 1] : top; box(colour, at - 1, y - 3, 3, max(0, to - y + 3)); box('#ffffff', at - 1, y + 2, 1, max(0, (to - y) * 0.6)); for (let i = 0; i < 3; i++) box(colour, at - 4 + i * 4, to - 1, 2, 1); }
  };
  if (second) { cup(-1, first, 0.07, 0.25); cup(1, second, 0.24, 0.42); } else cup(-1, first, 0.07, 0.36);
  // the lamp, which comes down over it and makes everything violet
  const lamp = soft(part(t, 0.6, 0.67)) - soft(part(t, 0.93, 1));
  if (lamp > 0) {
    const y = -20 + 34 * lamp, on = t > 0.68 && t < 0.94;
    if (on) { for (let i = 0; i < 5; i++) { ctx.globalAlpha = 0.1 + 0.03 * sin(t * 60); const w = 60 + i * 9; box('#a98aff', W / 2 - w / 2, y + 8, w, 76 - y - 8); } ctx.globalAlpha = 1; }
    box('#3b3350', W / 2 - 1, 0, 3, max(0, y)); box('#4d4468', W / 2 - 36, y, 72, 6); box('#2b2440', W / 2 - 36, y + 6, 72, 1); box(on ? '#f3eaff' : '#7a6fa0', W / 2 - 32, y + 7, 64, 2);
  }
}

/**
 * The bench. `at.pour` is what you have chosen so far. `say` is for the maker whose it is, `crew()` the people behind it,
 * `changed()` is called when the card and the keys are out of date, and `wear(uid)` is the key that takes that cap to your own table, or null.
 */
export function pourTable(play, { at, say, crew, changed, wear }) {
  const { S, h, key, cx, wide, picture, badge, nameOf, made, turntable, colour, presence, thock, roll, kept, purse } = play;
  const moulds = mouldsOf(S), luck = dice(hash(`${S.seed}/${S.week}/bench`)), size = wide() ? 150 : 84;
  const how = (at.pour ??= { mould: moulds[0], a: luck.int(0, POTS.length - 1), b: luck.int(0, POTS.length - 1), way: 2, n: 0, name: nameFor(S, 0) });
  if (how.a === how.b) how.b = (how.b + 5) % POTS.length;
  const enough = () => canPour(S) && purse() >= RESIN;                       // the prize for tonight may be in `S.cash` already, and you don't know that yet
  let running = false, timers = [], title = null;
  const later = (ms, f) => timers.push(setTimeout(() => { if (el.isConnected) f(); }, ms));

  const tray = h('div', { class: 'closer-tray pour' }), recipe = h('div', { class: 'recipe' }), el = h('div', { class: 'pour-table' }, tray, recipe);
  const pedestals = moulds.map((id, i) => h('button', { type: 'button', class: 'pedestal', 'data-key': `mould-${i}`, onclick: () => choose({ mould: id }) }));

  /** One of a row, where the arrows go from one to the next. `items` have a name, and `look` says what is on the button. */
  function row(what, items, now, set, look) {
    const buttons = items.map((it, i) => h('button', { type: 'button', role: 'radio', class: what === 'way' ? 'way' : 'pot', 'data-key': `${what}-${i}`, title: it.name, 'aria-label': it.name, onclick: () => set(i), ...look(it) }, what === 'way' && it.name));
    const el = h('div', { class: `${what === 'way' ? 'ways' : 'pots'}`, role: 'radiogroup', 'aria-label': { first: 'First colour', second: 'Second colour', way: 'How it\'s poured' }[what] }, buttons);
    return { el, show(off) { buttons.forEach((b, i) => { const on = i === now(); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; b.disabled = off; }); }, step(n) { const to = (now() + n + items.length) % items.length; set(to); buttons[to].focus({ preventScroll: true }); }, has: (b) => buttons.includes(b) };
  }
  const pot = (p) => ({ style: { '--pot': p.c } });
  const rows = { a: row('first', POTS, () => how.a, (a) => choose({ a }), pot), b: row('second', POTS, () => how.b, (b) => choose({ b }), pot), way: row('way', WAYS, () => how.way, (way) => choose({ way }), () => ({})) };
  const called = { a: h('span', {}), b: h('span', {}) };
  const field = h('input', { type: 'text', class: 'pour-name', maxlength: CASTING.letters, autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Its name', 'data-key': 'pour-name', placeholder: nameFor(S, how.n), oninput: () => { how.name = field.value; if (title) title.textContent = pourOf(S, now()).name; } });
  field.value = how.name;
  const now = () => ({ ...how, name: how.name.trim() || nameFor(S, how.n) });

  function choose(what) {
    if (running || S.poured) return;
    Object.assign(how, what);
    thock({ pitch: 0.9 + (what.a ?? what.b ?? what.way ?? 4) * 0.04, gain: 0.35 });
    changed('mould' in what);
  }

  /** The caps in the colours you picked, and which pots those are. */
  function refresh() {
    const { poured } = S;
    el.classList.toggle('done', !!poured && !running);
    if (running) return;
    if (poured) {
      tray.replaceChildren(h('div', { class: 'pedestal mine', title: `${poured.name}, ${made(poured)}` }, picture(poured, size), badge(poured), h('span', { class: 'price' }, 'Yours')));
      recipe.replaceChildren(h('p', {}, h('b', {}, `${poured.name} comes home with you tonight.`), ' Everybody has seen your board, so it can go on next week.'));
      if (poured.out) recipe.replaceChildren(h('p', {}, h('b', {}, `${poured.name} is yours.`), !canAdjust(S) ? '' : S.board.includes(poured.uid) ? ' It\'s on your board already.' : ' The lamp has set it, so it can go on your board tonight.'));
      return;
    }
    pedestals.forEach((b, i) => {
      const cap = pourOf(S, { ...now(), mould: moulds[i] });
      b.title = made(cap);
      b.setAttribute('aria-pressed', String(how.mould === moulds[i]));
      b.replaceChildren(picture(cap, size));
    });
    if (!tray.contains(pedestals[0])) tray.replaceChildren(...pedestals);
    const two = !!WAYS[how.way].two;
    rows.a.show(); rows.b.show(!two); rows.way.show();
    called.a.textContent = POTS[how.a].name; called.b.textContent = two ? POTS[how.b].name : 'Not in this one';
    if (!recipe.contains(field)) recipe.replaceChildren(
      h('div', { class: 'colours' }, h('div', {}, h('h3', {}, 'First colour ', called.a), rows.a.el), h('div', {}, h('h3', {}, 'Second colour ', called.b), rows.b.el)),
      h('div', { class: 'rest' }, h('div', {}, h('h3', {}, 'How it\'s poured'), rows.way.el), h('div', {}, h('h3', {}, 'Its name'), h('div', { class: 'naming' }, field, key('Another name', () => { how.name = nameFor(S, ++how.n); field.placeholder = field.value = how.name; if (title) title.textContent = how.name; }, { id: 'pour-other', mini: true })))));
  }

  // --- the pour ---
  const after = () => lineFor(`${S.seed}/${S.week}/cast`, CAST);
  function finish() {
    timers.forEach(clearTimeout);
    timers = [];
    running = false;
    const { poured } = S;
    refresh();
    say(calm() ? after() : another(POUR.out));
    roll(8);
    burst(tray, [poured.colour === 'Neutral' ? '#ffffff' : POTS[how.a].c, POTS[how.b].c, '#ffd23f', '#3fe08a', '#ffffff'], 130);
    crew()?.all('cheer');
    changed(true);
  }
  function start() {
    if (running) { finish(); return; }                                       // seen enough
    if (!enough() || !pourCap(S, now())) return;
    kept();                                                                  // it is paid for and yours, whether you stay to see it or not
    if (calm()) { finish(); return; }
    running = true;
    const css = W * 2, by = enlarge(W, css), c = h('canvas', { class: 'pouring', width: W * by, height: H * by, role: 'img', 'aria-label': 'Resin going into a mould', style: { width: `${css}px`, height: `${H * 2}px` } }), ctx = c.getContext('2d'), way = WAYS[how.way], born = performance.now();
    ctx.scale(by, by);
    tray.replaceChildren(c);
    el.classList.add('busy');
    recipe.inert = true;
    (function step() {
      if (!c.isConnected) return;
      paint(ctx, clamp((performance.now() - born) / LENGTH), { a: how.a, b: how.b, way });
      requestAnimationFrame(step);
    })();
    say(another(POUR.start));
    for (let i = 0; i < 7; i++) thock({ at: 0.4 + i * 0.2, pitch: 0.55 + i * 0.05, gain: 0.22 });      // glug
    if (way.two) later(LENGTH * 0.24, () => say(another(POUR.second)));
    later(LENGTH * 0.46, () => { say(another(POUR.tap)); for (let i = 0; i < 6; i++) thock({ at: i * 0.09, pitch: 1.1, gain: 0.4 }); });
    later(LENGTH * 0.67, () => { say(another(POUR.lamp)); crew()?.all('down'); });
    later(LENGTH, finish);
    changed();
  }

  /** What would come out of the mould, or has, for the card. */
  const gains = new Map(), soon = () => canAdjust(S) || !!S.poured?.out;
  function gain(cap) {
    const k = `${cap.sculpt}/${cap.colour}`, it = { ...cap, uid: cap.uid || S.nextId };
    if (!gains.has(k)) gains.set(k, soon() ? addsTonight(S, it) : homeFlex({ ...S, poured: it }) - homeFlex({ ...S, poured: undefined }));
    return gains.get(k);
  }
  function about() {
    el.classList.toggle('busy', running);
    recipe.inert = running;
    const cap = running || !S.poured ? pourOf(S, now()) : S.poured, long = `${cap.name}${made(cap)}`.length > 110, big = turntable(cap, wide() ? (long ? 180 : 240) : 104), n = gain(cap);
    title = h('b', {}, ...(S.poured && !running ? [nameOf(cap)].flat().filter(Boolean) : [cap.name]));
    return [big, h('figure', { class: cx('closer-cap', long && 'long') }, h('div', { class: 'shot' }, big, badge(cap)),
      h('figcaption', {}, title, h('span', { class: 'soft' }, made(cap)), h('span', { class: 'traits' }, colour(cap), ` Presence ${presence(cap)}`),
        n > 0 ? h('span', { class: 'good' }, `+${n} Clout ${canAdjust(S) ? 'tonight' : soon() ? 'on your board' : 'from next week'}`) : h('span', { class: 'soft' }, 'No Clout for the board you have')))];
  }
  const call = () => (S.poured && !running ? wear(S.poured.uid) : key(running ? 'Skip' : `Pour it, $${RESIN}`, start, { id: 'closer-draw', accent: true, disabled: !running && !enough(), title: running ? undefined : enough() ? 'One each' : `You have $${purse()}` }));

  /** Typing a name is only that, and the arrows go along the row that you are in. True if a key was for the bench. */
  function steer(e) {
    if (e.target === field) { if (e.key === 'Enter') field.blur(); return e.key !== 'Escape'; }
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key], r = n && Object.values(rows).find((o) => o.has(e.target));
    if (!r) return false;
    e.preventDefault();
    e.stopImmediatePropagation();
    r.step(n);
    return true;
  }
  return { el, refresh, about, call, steer, subtitle: () => (running ? 'Hold your breath' : S.poured ? 'One each, and that was yours' : `Casting bench, $${RESIN} for one cap`), line: () => (S.poured && !running ? after() : null) };
}

/** What to say of the bench in the hall. */
export const benchNote = (S) => (S.poured ? 'You\'ve cast yours' : `Casting bench, $${RESIN}`);
