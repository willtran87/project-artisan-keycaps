// How a season begins. You take a Keychron to your first meetup, where nobody looks at
// it twice, because of one keycap on the next table. You win a blind bag in the raffle, go
// home and open it, stay up far too late reading about what was in it, and need more.
// The two caps in the bag are the two you start with, and the cap on the next table is the
// first on your list. firstmeetup.js has the evening, and play.js decides when to tell it.

import * as G from '../season/season.js';
import { SCULPTS } from '../caps/sculpts.js';
import { colorwayOf } from '../caps/caps.js';
import { kitFor } from '../season/kits.js';
import { ramp } from '../render/color.js';
import { noise } from '../render/noise.js';
import { pixelsOf } from '../ui/legend.js';
import { keysOf, letterKey } from '../ui/pixels.js';
import { still } from '../ui/motion.js';
import { density } from '../ui/frame.js';
import { CROWD } from '../meetup/crowd.js';
import { readyHall } from '../meetup/hall/hall.js';
import { VENUES } from '../meetup/hall/venues.js';
import { bookmark, onStage, storyteller } from './story.js';
import { speak } from '../sound/voices.js';
import { drum } from '../meetup/stands/rafflestand.js';
import { drawSeated, ROOM } from '../ui/seated.js';
import { escOf, firstMeetup, sample } from '../meetup/firstmeetup.js';

const { RULES } = G;
const CALLER = 'Raffle';                               // whoever calls the numbers sounds as they do at the meetups
const { abs, floor, max, min, round, sin, cos, atan2, hypot, PI } = Math;

// --- the blind bag ---------------------------------------------------------------------

const W = 92, H = 124, LUMPS = [[31, 94], [61, 91]];    // art pixels, and where the caps bulge
const JAG = [0, 1, 3, 2, 4, 3, 1, 2, 0, 2, 3, 1, 0, 1, 2, 4, 2];
const tear = (x) => 15 + JAG[(x * 5 + floor(x / 7)) % JAG.length];   // where the top comes off

/** Is this pixel part of the pouch? Its ends are crimped into teeth, and its middle is puffed up. */
function inside(x, y) {
  const teeth = abs((x % 6) - 3), slim = y < 13 || y > H - 13 ? 6 : 6 - round(4 * sin((PI * (y - 13)) / (H - 26)));
  return x >= slim && x < W - slim && y >= teeth && y < H - teeth;
}

const STAR = { x: 46, y: 43 };
/** The label's starburst: 2 for its face, 1 for its outline. */
function star(x, y) {
  const dx = x - STAR.x, dy = y - STAR.y, reach = 20 + 3 * cos(atan2(dy, dx) * 14), d = hypot(dx, dy);
  return d < reach - 1.4 ? 2 : d < reach + 0.4 ? 1 : 0;
}

/** Pixels of a word, `by` times their size, with its top left at x, y. */
function print(text, x, y, by) {
  const { dots } = pixelsOf(text), on = new Set();
  for (const [i, j] of dots) for (let a = 0; a < by; a++) for (let b = 0; b < by; b++) on.add((y + j * by + b) * W + x + i * by + a);
  return on;
}
const centred = (text, middle, by) => round(middle - (pixelsOf(text).width * by) / 2);
const MARK = print('?', centred('?', STAR.x, 3), 30, 3), WORDS = print('BLIND BAG', centred('BLIND BAG', 46, 1), 67, 1);

/** Draw one piece of the bag: all of it, what is left once it is torn open, or the strip that comes off. `full` is how many caps are still in it. */
export function bag(kit, piece = 'whole', full = LUMPS.length) {
  const c = document.createElement('canvas'), image = new ImageData(W, H), out = image.data;
  const foil = ramp(kit.accent), dark = ramp(kit.panel), paper = ramp(kit.alpha), mark = ramp(kit.mod);
  c.width = W;
  c.height = H;
  c.className = `flat bag-${piece}`;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!inside(x, y)) continue;
    const put = (rgb) => { const o = (y * W + x) * 4; out[o] = rgb[0]; out[o + 1] = rgb[1]; out[o + 2] = rgb[2]; out[o + 3] = 255; };
    const under = y - tear(x), k = y * W + x;
    if (piece === 'strip' && under > 0) continue;
    if (piece === 'torn' && under <= 0) {
      // Behind the tear you can see a little way into the bag.
      if (under > -6) put(under === -5 ? dark[1] : dark[under > -3 ? 0 : 1]);
      continue;
    }
    if (piece !== 'whole' && abs(under - 0.5) < 1) { put(paper[5]); continue; }        // the torn edge
    if (!inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1)) { put(dark[1]); continue; }
    const burst = star(x, y);
    if (burst) { put(burst === 1 ? dark[1] : MARK.has(k) ? mark[4] : MARK.has(k - 1 - W) ? mark[6] : paper[x + y > 98 ? 4 : 5]); continue; }
    if (WORDS.has(k)) { put(paper[6]); continue; }
    if (WORDS.has(k - W) || WORDS.has(k - 1) || WORDS.has(k - 1 - W)) { put(dark[1]); continue; }

    // Foil: brighter on the left, dark towards the right, and creased.
    const u = (x - W / 2) / (W / 2);
    let tone = 4 - u * 0.9 - (u > 0.72 ? 1 : 0) + (abs(u + 0.62) < 0.07 ? 1.6 : 0);
    if (y < 13 || y > H - 13) tone += x % 3 === 0 ? -1.3 : x % 3 === 1 ? 0.7 : 0;       // the crimped ends
    else {
      const crease = noise(x / 15 + y / 40, y / 11, 3, 41);
      if (abs(crease - 0.5) < 0.03) tone += 1.1; else if (abs(crease - 0.57) < 0.025) tone -= 0.8;
      if (y < 16 || y > H - 16) tone -= 0.9;
      for (const [a, b] of LUMPS.slice(0, full)) {
        const dx = (x - a) / 14, dy = (y - b) / 13, d = dx ** 4 + dy ** 4;
        if (d < 1) tone += -dx * 0.9 - dy * 1.3 + 0.3; else if (d < 1.7 && dx + dy > 0) tone -= 1.4;
      }
    }
    tone += ((x + y) % 2) * 0.5 - 0.25;                                                  // dithered, like the room
    put(foil[max(0, min(6, round(tone)))]);
  }
  c.getContext('2d').putImageData(image, 0, 0);
  return c;
}

// --- the story ------------------------------------------------------------------------------

/** How late it is on the wall clock, in the room and in words, as one search leads to the next. */
const NIGHT = [[11.3, 0.8, '11:18 pm'], [12.8, 0.9, '12:47 am'], [2.2, 1, '2:11 am'], [4, 1, '4:02 am']];

/**
 * `play` gives it play.js's building blocks, and:
 * setRoom(what)  show something in the room      look()  how the player looks
 * hush(on)       turn the music down, or up      done()  start the first week
 */
export function openingScreens(play) {
  const { h, cx, wide, picture, turntable, badge, nameOf, made, plain, react, thock, roll, burst, later, wholeBoard } = play;
  const now = bookmark(), { quip, people: crowd, hall } = onStage(play, now);

  const caps = () => [...play.S.caps].sort((a, b) => b.value - a.value);       // in the order they go on the shelf
  const lineup = () => play.S.makers.map(sample);
  const room = (what) => play.setRoom({ site: 'title', caps: [], ...what });
  const evening = () => firstMeetup(play.S);

  // --- at the meetup ---

  /** Whoever turned up. They are the same people wherever you see them. */
  const people = (...how) => crowd(`${play.S.seed}/first`, ...how);

  /** The place itself, with you coming in at the door. */
  function doorway() {
    const { S } = play, { venue, tables } = evening();
    return hall({ key: `${S.seed}/first`, venue, seed: `${S.seed}/first`, boards: tables, label: `${VENUES[venue].name}, full of people looking at each other's keyboards` });
  }

  /** Your keyboard as it was before you had anything to put on it. Everyone comes over, and then almost everyone goes. */
  function yourTable(fresh) {
    let bored = !fresh || still();
    if (!bored) later(3300, () => { bored = true; });                 // they go one by one, while you are told that they do
    const { S } = play, bare = { ...S, board: S.board.map(() => null) };
    return h('div', { class: 'showing' }, quip('Oh, a Keychron!', 1500, '', 'by the door'), people(wide() ? 920 : 390, 2, () => (bored ? 'aside' : 'watch'), !!fresh), wholeBoard(bare, { width: wide() ? 900 : 370 }));
  }

  /** The next table, close enough to see what all of them are looking at. */
  function nextTable() {
    const { star, cap, maker } = evening(), { layout, works } = star.built, esc = escOf(layout), [one, zoom, x, y] = wide() ? [160, 3, 206, 326] : [96, 2, 26, 262];
    // The cap is drawn as small as it is on your own board, so its pixels grow with everything else.
    const seat = (c, slot) => {
      if (!c) return h('span', { class: 'spot' });
      const css = one * ROOM, device = css * density(), art = h('canvas', { class: 'seated', role: 'img', 'aria-label': `${cap.name}, where Esc should be`, style: { width: `${css}px`, height: `${css}px` } });
      drawSeated(art, c.sculpt, colorwayOf(c), round(device / max(1, round(device / (64 * ROOM)))), () => art.classList.add('ready'));
      return h('span', { class: 'spot', style: { '--i': slot } }, art);
    };
    const [side] = works.rim, board = wholeBoard(star, { one, seat }), eye = [x + (side / 19.05 + esc.x + 0.5) * one, y + one * 0.7];
    Object.assign(board.style, { left: `${x}px`, top: `${y}px` });
    let oohs = 0;
    // They stand along the keyboard, and like it they go on past the edge of the stage.
    const around = people(wide() ? 1440 : 468, zoom, () => (oohs % 3 ? 'stirred' : 'judge'));
    Object.assign(around.style, { left: `${x - 6}px`, top: `${y + 8 - CROWD.h * zoom}px` });
    if (!still()) (function again() { oohs++; later(1300, again); })();
    return h('div', { class: 'lean', style: { 'transform-origin': eye.map((v) => `${round(v)}px`).join(' ') } }, around, board, quip(`That's ${cap.name}, by ${maker}. Look all you like. Don't touch.`, 2000, '', 'the busy table'));
  }

  /** The raffle. The number they call is yours, and it takes its time: first the drum turns, and then there is one digit after another. */
  function raffle(fresh) {
    const { ticket } = evening(), kit = kitFor(play.S.week), digits = [...ticket], box = drum(h, wide(), ['#fff4dc', kit.accent, '#fff4dc', kit.mat[1], '#ffd23f']);
    const said = quip('Next up, the blind bag. The number is...', 700, '', CALLER), number = h('div', { class: 'number', 'aria-hidden': 'true' }, digits.map(() => h('i', {}, '\u00b7')));
    const mine = h('div', { class: 'ticket' }, h('span', {}, 'Your ticket'), h('b', { class: 'num', 'aria-label': ticket }, digits.map((d) => h('i', {}, d)))), prize = h('div', { class: 'pouch', 'aria-hidden': 'true' }, bag(kit));
    let won = false;
    const call = (i) => { if (number.children[i].className) return; number.children[i].textContent = digits[i]; number.children[i].className = mine.lastChild.children[i].className = 'in'; };
    const win = () => {
      digits.forEach((_, i) => call(i));
      won = true;
      box.turning = false;
      said.textContent = 'That\'s you! Come and get it.';
      if (fresh && !still()) speak(said.textContent, CALLER, { wait: 0.35 });
      for (const el of [number, mine, prize]) el.classList.add('won');
    };
    if (!fresh || still()) win();
    else {
      const from = 3600, each = 1300, finish = () => { win(); play.hush(false); roll(8); burst(prize, ['#ffd23f', '#3fe08a', '#35b7ff', kit.accent, '#ffffff'], 130); now.turn(1); };
      play.hush(true);
      box.turning = true;
      for (let i = 0; i < 17; i++) later(200 + i * 160, () => thock({ pitch: 0.8 + (i % 2) * 0.1, gain: 0.22 }));
      later(3000, () => { box.turning = false; });
      digits.forEach((_, i) => later(from + i * each, () => { call(i); thock({ pitch: 1 + i * 0.12, gain: 0.8 }); speak(digits[i], CALLER); }));
      later(from + digits.length * each, finish);
    }
    return h('div', { class: 'showing' }, said, people(wide() ? 1052 : 390, 2, () => (won ? 'cheer' : 'watch')), h('div', { class: 'cloth' }, h('span', { class: 'num', 'aria-hidden': 'true' }, 'Raffle'), box.el, number, prize), mine);
  }

  // --- at home ---

  const pouch = (state, onclick, full) => { const kit = kitFor(play.S.week); return h('div', { class: cx('pouch', state), onclick, 'aria-hidden': 'true' }, state ? [bag(kit, 'torn', full), bag(kit, 'strip')] : bag(kit)); };

  /** A cap that has just come out of the bag. */
  function pulled(cap, left) {
    const show = turntable(cap, wide() ? 316 : 168);
    if (now.at !== now.shown) {
      later(left ? 2600 : 1450, () => show.spin());
      const kit = kitFor(play.S.week);
      later(left ? 1700 : 550, () => burst(document.querySelector('.pulled .podium'), [kit.alpha, kit.accent, kit.mod], 60));
    }
    return h('div', { class: cx('pulled', left ? 'first' : 'second') }, pouch(left ? 'open tearing' : 'open', null, left ? 1 : 0),
      h('div', { class: 'catch' }, h('div', { class: 'podium' }, show, badge(cap)), h('h2', { class: cx(cap.name.length > 60 ? 'longest' : cap.name.length > 34 && 'long') }, nameOf(cap)), h('p', { class: cx(made(cap).length > 60 ? 'longest' : made(cap).length > 40 && 'long') }, made(cap))));
  }

  /** One of the pages you end up reading. */
  const tab = (letter, title, body, i) => h('article', { class: 'tab-page', style: { '--n': i } },
    h('h3', {}, letterKey(letter, keysOf(kitFor(play.S.week))[['accent', 'mod', 'alpha', 'accent'][i]]), title), h('div', {}, body));

  const SCENES = [
    { id: 'door', out: true, go: 'Find a table', hold: 1200,
      head: () => 'Saturday, 8 pm',
      text: () => 'It\'s your first keyboard meetup, so you\'ve brought your keyboard. You only have the one.',
      // A room full of people trying each other's keys.
      enter: () => { for (let i = 0; i < 32; i++) later(300 + i * 190 + (i % 5) * 50, () => thock({ pitch: 0.8 + ((i * 7) % 9) * 0.09, gain: 0.1 + ((i * 5) % 4) * 0.03 })); },
      show: doorway,
      leave: (on) => { if (!now.place) { on(); return; } now.reached = () => later(700, on); now.stroll(); } },
    { id: 'table', out: true, go: 'See what they\'re looking at',
      head: () => 'Your table',
      text: () => 'Everyone is very nice about it, because everyone has had one. Then almost all of them go to the next table.',
      hold: 2800,                                         // somebody has to ask first
      show: yourTable },
    { id: 'next', out: true, go: 'Stay for the raffle', hold: 3400,
      head: () => 'The next table',
      text: () => 'It\'s one key. It\'s where Esc should be, it\'s the size of a sugar cube, and nobody has asked about the rest of the keyboard.',
      show: nextTable },
    { id: 'raffle', out: true, steps: 2, go: 'Take it home', hold: 2000,
      head: () => 'The raffle',
      text: (step) => ['They gave you a ticket at the door, and you\'d forgotten about it.', 'It\'s your number. You\'ve won a blind bag, and the only applause you\'ll get tonight.'][step],
      show: raffle },
    { id: 'home', go: 'Open the bag', hold: 1000,
      head: () => 'Home, 10 pm',
      text: () => 'It rattles. There are two lumps in it, each about the size of a key.',
      room: () => room({ time: 0.62, clock: 10 }),
      enter: () => later(1500, () => react('puzzled', '?')),
      show: () => pouch('', () => tell.next()) },
    { id: 'first', go: 'Open the other one', hold: 2800,
      head: () => 'It\'s one of those',
      text: () => 'A tiny sculpture, cast in resin, that goes where a key should be. Your Esc key has never looked so plain.',
      room: () => room({ time: 0.68, clock: 10.2, caps: caps().slice(0, 1).map(plain) }),
      enter: () => { for (let i = 0; i < 5; i++) later(450 + i * 130, () => thock({ pitch: 1.5 - i * 0.1, gain: 0.3 })); roll(5, 1.75); later(2500, () => react('wow', '!')); },
      show: () => pulled(caps()[0], true) },
    { id: 'second', go: 'Look them up', hold: 1800,
      head: () => 'And another one',
      text: () => 'You put them both on the shelf over your desk. Then you sit down again, because you have questions.',
      room: () => room({ time: 0.74, clock: 10.5, caps: caps().map(plain) }),
      enter: () => { roll(6, 0.6); later(1500, () => react('cheer', '!')); },
      show: () => pulled(caps()[1], false) },
    { id: 'research', go: 'I need more of these', hold: 700,
      head: (step) => NIGHT[step][2],
      text: () => 'You only meant to look up one thing.',
      room: (step) => { const [clock, time] = NIGHT[step], want = lineup().map(plain); room({ clock, time, caps: caps().map(plain), ...[{ site: 'thockboard' }, { site: 'swapmeet', listings: want }, { site: 'capfeed', cap: want[0] }, { site: 'capfeed', cap: want[1], state: 'entered' }][step] }); },
      steps: NIGHT.length, every: 2100,
      show: () => {
        const [one] = caps(), small = wide() ? 104 : 54, pics = (list) => h('div', { class: 'pics' }, list.map((c) => picture(c, small)));
        return h('div', { class: 'tabs-open' }, [
          ['W', 'What are these?', [pics(caps()), h('p', {}, `Artisan keycaps, cast in small runs. Each of yours is one of ${one.edition}.`)]],
          ['$', 'What are they worth?', [h('p', { class: cx('num', caps().map((c) => c.value).join('').length > 5 && 'long') }, caps().map((c) => h('span', {}, `$${c.value} `))), h('p', {}, 'For two keycaps. The bag was free.')]],
          ['+', 'Are there more?', [pics(lineup().slice(0, wide() ? 3 : 2)), h('p', {}, `${Object.keys(SCULPTS).length.toLocaleString('en-US')} sculpts on file. You have 2.`)]],
          ['?', 'How do I buy one?', [h('p', { class: 'big' }, 'Raffles.'), h('p', {}, 'If you win, you\'re allowed to pay for it.')]],
        ].map(([letter, title, body], i) => tab(letter, title, body, i)));
      } },
    { id: 'want', go: 'Start week 1', hold: 1400,
      head: () => 'Sunday, 9 am',
      text: () => `You've made a list, and the one from the meetup is at the top. You have $${RULES.cash}, and ${RULES.weeks} weeks until the convention. Next time, they're going to look at your keyboard.`,
      room: () => room({ time: 0.05, clock: 9, site: 'capfeed', cap: plain(lineup()[0]), caps: caps().map(plain) }),
      enter: () => { roll(6, 0.5); react('type'); },
      show: () => h('div', { class: 'wants' }, h('h2', {}, 'Need'), h('ul', {}, lineup().map((cap, i) => h('li', { class: i === 0 ? 'theone' : undefined, style: { '--n': i } }, picture(cap, wide() ? 138 : 74),
        h('b', { class: cx(cap.name.length > 34 ? 'longest' : cap.name.length > 18 && 'long') }, cap.name), h('span', {}, G.makerOf(cap)))))) },
  ];

  /** Fetch the venue ahead of time, so that it is there when you walk in. */
  const ready = () => readyHall(evening().venue).catch(() => {});
  const tell = storyteller(play, now, { label: 'How it started', scenes: SCENES, done: play.done, ready });
  return tell;
}
