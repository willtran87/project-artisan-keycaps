// The raffle table, close up: what there is to win, your ticket and the draw.
// closeup.js has the people behind it and the card beside it, and raffle.js the rules.

import { kitFor } from '../../season/kits.js';
import { enlarge } from '../../ui/frame.js';
import { burst, calm } from '../../ui/motion.js';
import { pixelsOf } from '../../ui/legend.js';
import { facts } from '../../season/setmarket.js';
import { setClose } from '../../gear/keysets/setart.js';
import { capById, drawPrize } from '../../season/season.js';
import { chance, haul, wins } from './raffle.js';
import { earning } from '../hunt.js';
import { DRAW } from '../talk/sayings.js';
import { another, fill, lineFor } from '../talk/talk.js';

const { PI, cos, floor, hypot, max, min, random, round, sin } = Math;

/** What a prize is called when there is no room for its name. */
const short = (p) => (p.kind === 'cash' ? `$${p.cash}` : p.kind === 'set' ? 'the keycap set' : p.cap.edition === 1 ? 'the one of one' : `the /${p.cap.edition} cap`);
const worth = (p) => p.cash ?? p.cap?.value ?? p.value;

/** An envelope with some money looking out of it, `css` wide. */
export function cashIn(p, css) {
  const w = 48, h = 40, by = enlarge(w, css), c = document.createElement('canvas'), ctx = c.getContext('2d'), { dots, width } = pixelsOf(`$${p.cash}`);
  Object.assign(c, { width: w * by, height: h * by });
  Object.assign(c.style, { width: `${css}px`, height: `${(css * h) / w}px` });
  c.setAttribute('role', 'img');
  c.setAttribute('aria-label', `$${p.cash} in an envelope`);
  ctx.scale(by, by);
  const box = (colour, ...at) => { ctx.fillStyle = colour; ctx.fillRect(...at); };
  for (const [x, y, dark, light] of [[9, 3, '#2c6e49', '#5fb37c'], [5, 6, '#33805a', '#7ccb95']]) { box(dark, x, y, 34, 20); box(light, x + 1, y + 1, 32, 18); box(dark, x + 3, y + 3, 28, 14); box(light, x + 4, y + 4, 26, 12); }
  ctx.fillStyle = '#1d4a33';
  for (const [x, y] of dots) ctx.fillRect(round(22 - width / 2) + x, 9 + y, 1, 1);
  box('#8d6f4a', 2, 19, 44, 20); box('#f1ddb4', 3, 20, 42, 18); box('#fff2d2', 3, 20, 42, 1);
  ctx.fillStyle = '#c9a878';
  for (let i = 0; i < 21; i++) { ctx.fillRect(3 + i, 20 + floor(i * 0.5), 1, 1); ctx.fillRect(44 - i, 20 + floor(i * 0.5), 1, 1); }
  box('#d8433b', 21, 28, 6, 6); box('#f07a5f', 22, 29, 2, 2);
  return c;
}

/** The drum the tickets are in. Set `turning` and it goes round until it is unset. */
export function drum(h, wide, colours) {
  const R = wide ? 25 : 16, w = 2 * R + 16, tall = 2 * R + 12, by = enlarge(w, w * 2), c = h('canvas', { class: 'drum', width: w * by, height: tall * by, 'aria-hidden': 'true', style: { width: `${w * 2}px`, height: `${tall * 2}px` } }), ctx = c.getContext('2d');
  const X = R + 5, Y = R + 2, slips = Array.from({ length: wide ? 34 : 18 }, (_, i) => ({ a: i * 2.4, r: (0.25 + 0.6 * ((i * 0.618) % 1)) * R, at: ((i * 0.618) % 1) * 2 - 1, up: floor(i / (wide ? 9 : 6)), c: colours[i % colours.length], own: 0.7 + ((i * 0.37) % 1) * 0.7 }));
  const state = { el: c, turning: false };
  const born = performance.now();
  let angle = 0.4, speed = 0, before = born;
  const box = (colour, x, y, a, b) => { ctx.fillStyle = colour; ctx.fillRect(round(x), round(y), a, b); };
  const bar = (colour, x0, y0, x1, y1, thick) => { const n = max(1, round(hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) box(colour, x0 + ((x1 - x0) * i) / n - (thick - 1) / 2, y0 + ((y1 - y0) * i) / n - (thick - 1) / 2, thick, thick); };
  function paint() {
    ctx.setTransform(by, 0, 0, by, 0, 0);
    ctx.clearRect(0, 0, w, tall);
    for (const s of [-1, 1]) bar('#4a3a5c', X, Y, X + s * R * 0.8, tall - 2, 3);
    box('#2b2034', X - R * 0.8 - 5, tall - 3, round(R * 1.6) + 11, 3);
    for (let y = -R; y <= R; y++) { const half = floor(Math.sqrt(R * R - y * y)); box('#35284a', X - half, Y + y, 2 * half + 1, 1); }
    // Lying in a heap at the bottom, or thrown about, or somewhere between the two.
    for (const s of slips) {
      const low = R - 6 - s.up * 3, x0 = s.at * Math.sqrt(max(1, R * R - (low + 3) ** 2)) * 0.82, a = s.a + angle * s.own, x = x0 + (cos(a) * s.r - x0) * speed, y = low + (sin(a) * s.r - low) * speed;
      const flat = speed < 0.3 || sin(a * 2) > 0;
      box(s.c, X + x - 2, Y + y - 1, flat ? 5 : 3, flat ? 3 : 5);
    }
    for (let i = 0; i < 3; i++) { const a = angle + (i * PI) / 3; bar('#8a6a2c', X + cos(a) * (R - 1), Y + sin(a) * (R - 1), X - cos(a) * (R - 1), Y - sin(a) * (R - 1), 1); }
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = hypot(x, y); if (d <= R + 0.4 && d > R - 2.4) box(d > R - 0.7 ? '#a9782a' : x + y < 0 ? '#ffdd7a' : '#e0a63a', X + x, Y + y, 1, 1); }
    box('#e0a63a', X - 3, Y - 3, 7, 7); box('#ffdd7a', X - 2, Y - 2, 3, 3);
    const kx = X + cos(angle) * R * 0.62, ky = Y + sin(angle) * R * 0.62;
    bar('#d9d3e6', X, Y, kx, ky, 2); box('#8f1f2b', kx - 3, ky - 3, 6, 6); box('#e2463f', kx - 2, ky - 3, 4, 4);
  }
  (function step() {
    const now = performance.now(), dt = min(0.1, (now - before) / 1000);
    before = now;
    const to = state.turning && !calm() ? 1 : 0, was = speed;
    speed += (to - speed) * min(1, dt * (to ? 6 : 3.2));
    if (speed < 0.01 && !to) speed = 0;
    angle += speed * dt * 9;
    if (speed || was || !state.painted) { paint(); state.painted = true; }
    if (c.isConnected || now - born < 1000) requestAnimationFrame(step);
  })();
  return state;
}

/**
 * The table. `at.prize` is the prize that was picked. `say` is for whoever runs it, and
 * `crew()` the people behind it. `wear(uid)` is the key that takes a cap to your own table, or null. `oncalled(yours)` is called with each number and `changed()` when the card and the keys are out of date.
 */
export function raffleTable(play, { at, say, crew, changed, oncalled, wear }) {
  const { S, h, key, cx, wide, picture, badge, nameOf, made, turntable, misfit, colour, presence, thock, roll, kept } = play, door = S.door, { prizes } = door, n = prizes.length;
  const size = wide() ? (n > 5 ? 104 : n > 4 ? 124 : n > 3 ? 148 : 184) : (n > 5 ? 58 : n > 3 ? 68 : 76), left = () => n - door.drawn;
  let timers = [], shown = door.drawn, running = false;                      // `shown` is how many of the draws you have seen
  at.prize = min(at.prize ?? n, n - 1);
  const later = (ms, f) => timers.push(setTimeout(() => { if (el.isConnected) f(); }, ms));
  const { mat, accent } = kitFor(S.week), box = drum(h, wide(), ['#fff4dc', accent, '#fff4dc', mat[1], '#ffd23f']);
  const confetti = ['#ffd23f', '#3fe08a', '#35b7ff', accent, '#ffffff'], called = h('div', { class: 'called', hidden: true }), tray = h('div', { class: 'closer-tray raffle', 'data-prizes': n }), tickets = h('div', { class: 'tickets' }), el = h('div', { class: 'raffle-table' }, tray, called, tickets);

  const image = (p, css) => { if (p.cap) return picture(p.cap, css); if (p.cash) return cashIn(p, round(css * 0.86)); const c = setClose(facts(p), 1, round(css / 2) - 4, round(css / 2.4)); Object.assign(c.style, { width: `${c.width}px`, height: `${c.height}px` }); return c; };
  const pedestals = prizes.map((p, i) => h('button', { class: 'pedestal prize', 'data-key': `prize-${i}`, title: p.cap ? `${p.cap.name}, ${made(p.cap)}` : p.cash ? short(p) : facts(p).name, onclick: () => { at.prize = i; changed(true); } },
    h('span', { class: 'art', style: { height: `${size}px` } }, image(p, size)), p.cap && badge(p.cap), h('span', { class: 'price' })));
  tray.append(box.el, ...pedestals);

  /** The tags on the prizes and your ticket, as far as you have seen the draw. */
  function refresh() {
    const { mine } = door, won = prizes.slice(0, shown);
    pedestals.forEach((b, i) => {
      const p = prizes[i], gone = i < shown;
      b.setAttribute('aria-pressed', String(at.prize === i));
      b.classList.toggle('gone', gone && !p.mine);
      b.classList.toggle('mine', gone && !!p.mine);
      b.lastChild.textContent = gone ? (p.mine ? 'Yours' : `No. ${p.number}`) : `${wide() && !p.cash ? 'Worth ' : ''}$${worth(p)}`;
    });
    const got = won.some((p) => p.mine);
    tickets.replaceChildren(
      h('div', { class: 'stubs', role: 'list', 'aria-label': mine.length > 1 ? 'Your tickets' : 'Your ticket' }, mine.map((t) => h('span', { role: 'listitem', class: cx('stub', won.some((p) => p.number === t) && 'won') }, t))),
      h('p', {}, shown ? (left() || running ? `${got ? 'You\'ve won! ' : ''}${n - shown ? `${n - shown} still to draw.` : 'That was the last one.'}` : got ? `You won ${haul(door)} tonight.` : 'Your number didn\'t come up this time.')
        : [h('b', {}, mine.length > 1 ? `Your free ticket, and ${mine.length - 1} from your card.` : 'Your free ticket.'), ` ${mine.length > 1 ? `The others have ${door.tickets - mine.length}` : `${door.tickets} people have one each`}, so you have a ${round(chance(door) * 100)}% chance to win something.${earning(S) ? ' Your card could still get you more.' : ''}`]));
  }

  // --- the draw ---
  function reveal(p, quiet) {
    shown = prizes.indexOf(p) + 1;
    at.prize = shown - 1;
    kept();
    if (!quiet) {
      if (p.mine) { roll(8); burst(pedestals[shown - 1], confetti, 130); }
      say(another(p.mine ? DRAW.yours : DRAW.theirs));
      crew()?.all(p.mine ? 'cheer' : 'wow');
      oncalled(p.mine);
      called.classList.add(p.mine ? 'mine' : 'theirs');
    }
    changed(true);
  }
  function next() {
    const p = drawPrize(S);
    if (!p) { finish(); return; }
    play.save();                                                              // it has been drawn, whether you stay to see it or not
    called.hidden = true;
    called.className = 'called';
    at.prize = shown;                                                         // what this one is for
    changed(true);
    say(fill(another(!shown ? DRAW.first : shown === n - 1 ? DRAW.last : DRAW.next), { prize: short(p) }));
    box.turning = true;
    for (let i = 0; i < 6; i++) thock({ at: 0.1 + i * 0.16, pitch: 0.8 + (i % 2) * 0.1, gain: 0.25 });
    const digits = String(p.number).split('');
    later(1150, () => { box.turning = false; called.replaceChildren(...digits.map(() => h('i', {}, '·'))); called.hidden = false; });
    digits.forEach((d, i) => later(1500 + i * 420, () => { called.children[i].textContent = d; called.children[i].className = 'in'; thock({ pitch: 1 + i * 0.12, gain: 0.8 }); crew()?.all('down'); }));
    later(1500 + digits.length * 420 + 260, () => reveal(p));
    later(1500 + digits.length * 420 + 2100, next);
  }
  /** What you can do with what you have won: with the prize you're looking at, or else the last one. */
  const use = () => { const won = wins(door).filter((p) => !p.cash && (!p.cap || capById(S, p.cap.uid))), p = won.find((w) => w === prizes[at.prize]) ?? won.at(-1); return p ? wear(p.cap?.uid) : null; };
  /** The last word of the evening, which stands for as long as you're here. */
  const over = () => lineFor(`${S.seed}/${S.week}/drawn`, wins(door).length ? DRAW.won : DRAW.lost);
  function finish() {
    running = false;
    box.turning = false;
    called.hidden = true;
    say(over());
    changed();
  }
  function start() {
    if (running) {                                                            // seen enough: call the rest at once
      timers.forEach(clearTimeout);
      timers = [];
      while (drawPrize(S));
      play.save();
      const fresh = prizes.slice(shown);
      for (const p of fresh) reveal(p, true);
      if (fresh.some((p) => p.mine)) { roll(8); burst(tray, confetti, 130); }
      finish();
      return;
    }
    running = true;
    if (calm()) { start(); return; }
    say(another(DRAW.open));
    box.turning = true;
    changed();
    later(900, next);
  }

  /** What was picked, for the card. */
  function about() {
    const p = prizes[at.prize], long = p.cap && `${p.cap.name}${made(p.cap)}`.length > 110, css = wide() ? (long ? 180 : 240) : 104, big = p.cap && turntable(p.cap, css), set = p.kind === 'set' && facts(p), gone = at.prize < shown;
    return [big, h('figure', { class: cx('closer-cap', long && 'long') }, h('div', { class: 'shot' }, big ?? image(p, css), p.cap && badge(p.cap)),
      h('figcaption', {}, h('b', {}, p.cap ? nameOf(p.cap) : set ? set.name : `$${p.cash}`), h('span', { class: 'soft' }, p.cap ? made(p.cap) : set ? [set.designer && `Keycap set by ${set.designer}`, set.year].filter(Boolean).join(', ') || 'Keycap set' : 'Cash, in an envelope'),
        p.cap && h('span', { class: 'traits' }, colour(p.cap), ` Presence ${presence(p.cap)}`),
        p.cap && misfit(p.cap),
        gone ? h('span', { class: p.mine ? 'good' : 'soft' }, p.mine ? `Yours, with number ${p.number}` : `Went to number ${p.number}`) : !p.cash && h('span', {}, `Worth about $${worth(p)}`)))];
  }
  return { el, refresh, about, call: () => (left() || running ? key(running ? 'Skip' : door.drawn ? 'Carry on drawing' : 'Start the draw', start, { id: 'closer-draw', accent: true }) : use()), subtitle: () => (running ? 'Listen for your number' : left() ? (earning(S) ? 'Your card closes when you start' : 'One free ticket each') : 'All drawn'), line: () => (left() || running ? null : over()) };
}
