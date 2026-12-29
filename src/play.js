// The season screen. All rules live in season.js; this file only draws the
// current state and turns clicks into calls to it.

import * as G from './season/season.js';
import { colorwayOf, isStandIn, makerName, sculptName, sizeOfCap } from './caps/caps.js';
import { fitOf, sizeName } from './caps/fit.js';
import { halfOf, goesOn, placesFor, stemFits } from './caps/sizes.js';
import { shapeOf } from './caps/sculpts.js';
import { TIERS } from './season/market.js';
import { SITES, chatter, replied, reply, threadFor } from './season/community.js';
import { RESULT, VERDICT } from './meetup/talk/sayings.js';
import { lineFor, thisWeek } from './meetup/talk/talk.js';
import { checkDone, checkNow } from './season/interest.js';
import { STEPS, cancelTurns, drawCap, geometry } from './render/render.js';
import { hold, yawOf } from './ui/hand.js';
import { KITS, kitFor } from './season/kits.js';
import { keysOf, letterKey, mysteryKey, typeName, wear } from './ui/pixels.js';
import { density, enlarge, fit, frame, sharpen } from './ui/frame.js';
import { ROOM, drawSeated, prepare } from './ui/seated.js';
import { burst, calm, count, glide, layMat, still } from './ui/motion.js';
import { hurry, leaving, pass, readyDoors, unseen } from './ui/between.js';
import { changeLook, openRoom, playerLook, react, setRoom } from './room/room.js';
import { CROWD, gather, roomFor } from './meetup/crowd.js';
import { REMARKS, remarksFor } from './meetup/talk/remarks.js';
import { remember } from './meetup/talk/onlookers.js';
import { hallScreens } from './meetup/hall/hallscreen.js';
import { MATS, matStyle } from './gear/mats/deskmats.js';
import { VENUES, comingSpecial, loudAt, placeOf, venueOf } from './meetup/hall/venues.js';
import { roll, thock, thud, wake } from './sound/sound.js';
import { endTune, hushMusic, musicGenre, playTune, throughDoor } from './sound/music.js';
import { hushVoices } from './sound/voices.js';
import { facts as factsOf, keysOn, owns, setsOn, wornSet } from './season/setmarket.js';
import { drawSetKey, setKey, setKeys } from './gear/keysets/setart.js';
import { SETLIST, keysetScreens } from './shops/setshop.js';
import { layoutOf, seatOf } from './gear/boards/boards.js';
import { rigOf, stockWorks } from './gear/boards/realboards.js';
import { bagOf, gotTonight } from './meetup/tables.js';
import { pickup } from './ui/pickup.js';
import { tapOn } from './ui/turnboard.js';
import { about as gearFacts, goesIn, inside as switchesIn, isSwitch } from './gear/deskgear.js';
import { SWITCHES } from './gear/switches/switches.js';
import { spotUnder } from './ui/reach.js';
import { bareSwitch, edgesOf, paintCase } from './gear/gearcards.js';
import { GEAR, gearScreens } from './shops/gearshop.js';
import { loadoutScreen } from './ui/loadout.js';
import { deskScreens } from './shops/deskshop.js';
import { DISCORD, REDDIT, tradeScreens } from './shops/tradeshop.js';
import { menuScreens } from './ui/menus.js';
import { openingScreens } from './story/opening.js';
import { closingScreens } from './story/closing.js';
import { TEMPO } from './story/pace.js';
import { firstMeetup } from './meetup/firstmeetup.js';
import { Comes, HINT, Swaps, WHY, arrived, bought, comes, due as dueOn, dueIn, early, isShow, paid, swapped } from './season/express.js';
import { askedFor, endOf } from './story/preview.js';
import { due, openFilm } from './story/film.js';
import { haul } from './meetup/stands/raffle.js';
import { openCollection } from './collection/collectionscreen.js';

const { RULES } = G;
const SAVE = 'grail-season';           // the game's first name, kept so that seasons saved under it still load
const $ = (id) => document.getElementById(id);
const pct = (v) => `${Math.round(v * 100)}%`;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const COLOURS = { Neutral: '#b9b7b2', Red: '#e0445c', Gold: '#e6a93a', Green: '#4fa73f', Blue: '#3f8fd0', Purple: '#8a5fc8' };
const wide = () => frame.shape === 'wide';              // which of the two stages in frame.js is in use

// --- state ----------------------------------------------------------------------

let kept = null;                        // the save as this tab last read or wrote it
const preview = askedFor(location.search);        // index.html?closing plays that story by itself, with a made-up game that isn't saved
const saved = preview ? null : load();
let S = preview === 'closing' ? endOf(wantedSeed()) : saved ?? G.newSeason(wantedSeed());
let begun = !!saved;                    // is there a season to go back to?

// What the screen is showing. None of this is part of the season, so none of it is saved.
const ui = {
  cover: !preview && (!saved || !new URLSearchParams(location.search).has('play')),   // the title screen. index.html?play goes straight to the season
  stamp: null,                        // id of the drop to stamp "Entered" on
  held: null,                         // uid of the cap picked up from the board or shelf
  pick: null,                         // id of the drop, letter or thread on the monitor
  site: 'capfeed',                    // the site on the monitor
  spin: null,                         // uid of a cap to turn once when it is next drawn
  card: false,                        // the "Week 3" card between weeks
  stamps: [],                         // ids of the results still to be stamped W or L, after opening them all
  before: null,                       // the cash to show until the meetup's verdict lands
  hall: null,                         // are you looking round the meetup? 'before' or 'after' your board has been seen, or 'adjust' while you set up your table
  turned: {},                         // which page each row of cards is on
  drawer: null,                       // what is open over the room: 'board', 'loadout', 'case', 'scoring' or 'makers'
  place: 'board',                     // what the loadout is showing: 'board', 'keys', 'switch' or 'mat'
  part: 'all',                        // and which of your keycaps it changes: 'all', 'alpha', 'mod' or 'accent'
  room: 'selling',                    // the channel open on the Discord
  write: null,                        // uid of the cap you are writing a post about
  want: 'caps',                       // what your post is about: selling 'caps' or 'gear', which is anything else, or a sculpt that you 'want'
  gear: false,                        // and does your offer in the Discord show the gear?
  shelf: 'keyboards',                 // what Deskworks is showing: 'keyboards' or 'cases'
  panel: 'page',                      // the tall stage has room for one panel: 'page', 'side' or 'room'
  read: '',                           // the week whose notice has been closed
  notice: false,                      // is that notice open again?
  selling: true,                      // short on mail day: show caps to sell, or the results?
};

function wantedSeed() {
  const s = Number(new URLSearchParams(location.search).get('seed'));
  return Number.isInteger(s) && s > 0 ? s : 1 + Math.floor(Math.random() * 999999);
}
function load() {
  try {
    kept = localStorage.getItem(SAVE);
    const s = JSON.parse(kept);
    const asked = new URLSearchParams(location.search).get('seed');
    if (s?.version !== 1 || (asked && Number(asked) !== s.seed)) return null;
    try { return G.upgrade(s); } catch (e) {
      // Nothing would show at all, today or ever again. So it goes aside, where it can still be found, and there is a new game.
      console.error(e);
      localStorage.setItem(`${SAVE}-aside`, kept);
      return null;
    }
  } catch { return null; }
}
let told = null;
const TALKS = 'resin-lyfe-talks', readHeard = () => { try { const list = JSON.parse(localStorage.getItem(TALKS)); return Array.isArray(list) ? list.filter((id) => typeof id === 'string') : []; } catch { return []; } };
function save() {
  if (preview) return;
  try { localStorage.setItem(SAVE, kept = JSON.stringify(S)); } catch { /* private window: play on without saving */ }
}

/** Run a rule, then save and redraw. `note` may read the new state. */
function act(rule, note) {
  const { week, phase } = S;
  if (!rule()) return;
  G.judgeAgain(S);                                         // at a meetup, until you have shown it
  if (S.week !== week) { ui.site = 'capfeed'; ui.write = null; }
  if (ui.held && !G.capById(S, ui.held)) ui.held = null;
  save();
  const words = S.phase === 'over' ? '' : typeof note === 'function' ? note() : note, card = S.week !== week && !calm(); // the end screen speaks for itself
  if (S.week === week && S.phase !== phase && !toClose()) { say(); go(WAYS[S.phase], () => { draw(); say(words); }); return; }
  say(card ? '' : words);
  if (toClose()) slowly(draw); else if (S.week === week) draw(); else if (card) titleCard(words); else go('mat');
}
/** What is between one phase and the next: resin for the drops, a parcel for the mail, posts for the market and the doors of the meetup. */
const WAYS = { drops: 'resin', mail: 'parcel', market: 'posts', meetup: 'doors', over: 'iris' };

/**
 * From one scene to the next. Something covers the old one, `change` draws the new one behind it, and it opens again: see
 * between.js. The music dies away with the old scene and comes up with the new one, unless both have the same tune.
 * `tune` is for when what is on the screen now doesn't say yet which one that will be.
 */
function go(kind, change = draw, { tune = tuneOf(screenNow()), ...how } = {}) {
  hushVoices();
  // The music of a meetup is on already when you get there, behind the doors, and you hear it properly once they open.
  if (!calm()) { endTune(tune[0], tune[1], kind === 'doors' ? { out: 0.5, rise: 1 } : {}); if (kind === 'doors') throughDoor(0.85, 0.75); }
  pass(kind, change, { ...coverHow(), ...how });
}

/** What every cover is told, see between.js. */
const coverHow = () => ({ kit: kitFor(S.week), way: S.week % 2 ? 1 : -1, seed: S.week + S.season * 8, place: venueOf(S) });

/** For what is only the other side of the same room. */
const aside = () => ({ ink: kitFor(S.week).panel, times: [240, 280] });

/** Announce the new week and its keyset, then show the drops. A click skips it. `words` are said once it has gone, because they would cover it. */
let cardTimer, afterCard;
function titleCard(words) {
  ui.card = true;
  afterCard = words;
  // A new week means a new keyset, and its desk mat is rolled out over the old one.
  go('mat', () => {
    draw();
    cardTimer = setTimeout(endCard, unseen() + (comingSpecial(S) || VENUES[venueOf(S)].where ? 4200 : 1700));      // a place with a rule of its own takes longer to read about
  }, { kit: kitFor(Math.max(1, S.week - 1)), next: kitFor(S.week), focus: frame.left + (frame.w / 2) * frame.scale });
}
function endCard() {
  clearTimeout(cardTimer);
  if (!ui.card) return;
  ui.card = false;
  go(WAYS.drops, () => { draw(); say(afterCard); $('frame').focus({ preventScroll: true }); });
}

/** The way into the last night and out of it: the lights go down slowly, `change` happens in the dark, and then they come up again. */
const paced = (...ms) => ms.map((t) => t * TEMPO), [DOWN, UP] = paced(1600, 2600), READY = 700;           // ms
let veil = null;
function slowly(change) {
  if (veil) return;
  if (calm()) { change(); return; }
  veil = h('div', { class: 'dusk', 'aria-hidden': 'true', style: { '--down': `${DOWN}ms` } });
  document.body.append(veil);
  endTune();
  hushVoices();
  setTimeout(() => { if (change() !== false) lightsUp(); }, DOWN + 150);          // false is for another page, which has a dawn of its own
}
/** From the dark, which is also how the page begins. */
function lightsUp(up = UP) {
  veil ??= document.body.appendChild(h('div', { class: 'dusk', 'aria-hidden': 'true' }));
  const old = veil;
  old.style.setProperty('--up', `${up}ms`);
  old.classList.add('up');
  setTimeout(() => { if (veil === old) veil = null; }, up * 0.5);          // from here on you can see what you press
  setTimeout(() => old.remove(), up + 300);
}

let hush;
function say(text = '') {
  clearTimeout(hush);
  $('say').textContent = text;
  if (text) hush = setTimeout(() => { $('say').textContent = ''; }, Math.max(4500, text.length * 55));
}

// --- building blocks ----------------------------------------------------------------

function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === false || v === null) continue;
    if (k === 'style') for (const [p, x] of Object.entries(v)) el.style.setProperty(p, x);
    else if (k.startsWith('on')) el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(2).filter((c) => c !== null && c !== undefined && c !== false && c !== ''));
  return el;
}
const cx = (...names) => names.filter(Boolean).join(' ');

const key = (label, onclick, { id = label, accent, mini, pressed, disabled, title } = {}) =>
  h('button', { class: cx('key', accent && 'accent', mini && 'mini'), 'data-key': id, onclick, disabled, title, 'aria-pressed': pressed === undefined ? undefined : String(pressed) }, h('span', {}, label));

/** How many art pixels to draw so that each covers a whole number of screen pixels. */
function artSize(css, base) {
  const device = css * density();
  return Math.round(device / Math.max(1, Math.round(device / base)));
}

function picture(cap, css, base = 96) {
  const size = artSize(css, base);
  const c = h('canvas', { width: size, height: size, role: 'img', 'aria-label': `${cap.name}, ${sculptName(cap.sculpt)}`, style: { width: `${css}px`, height: `${css}px` } });
  c.classList.add('waiting');                                // a plain key stands in for it until it is drawn
  drawCap(c, cap.sculpt, colorwayOf(cap), { size }).then((ok) => { if (ok) c.classList.remove('waiting'); });
  return c;
}

/** A cap on a switch: square on, and the size of the stock keys beside it. `key` is one key's width. */
function seated(cap, width = 64) {
  const css = width * ROOM, c = h('canvas', { class: 'seated', 'aria-hidden': 'true' });
  drawSeated(c, cap.sculpt, colorwayOf(cap), artSize(css, css), () => c.classList.add('ready'));
  Object.assign(c.style, { width: `${(css * c.width) / c.height}px`, height: `${css}px` });      // one for a big key is wider than it is high
  return c;
}

/**
 * A cap in a case, square on as well, in the middle of a place that is `cell` pixels wide. Its foot is `width` wide.
 * Every cap takes one place, so one for a big key is drawn smaller. It starts on a whole pixel, or it would be a blur.
 */
function stowed(cap, cell, width) {
  // In the small picture of a case a very wide one would come out as nothing at all.
  const css = Math.max(cell % 2 || 2, cell + 2 * Math.round(((width / halfOf(sizeOfCap(cap).u)) * ROOM - cell) / 2)), c = h('canvas', { class: 'stowed', 'aria-hidden': 'true' });
  drawSeated(c, cap.sculpt, colorwayOf(cap), artSize(css, 48), () => c.classList.add('ready'));
  const across = Math.round((css * c.width) / c.height);
  Object.assign(c.style, { width: `${across}px`, height: `${css}px`, left: `${Math.round((cell - across) / 2)}px`, top: `${(cell - css) / 2}px` });
  return c;
}

/** Work out the other angles of a cap ahead of time, nearest first. */
function warm(cap, size) {
  cancelTurns(cap.sculpt);
  const shape = shapeOf(cap.sculpt, colorwayOf(cap));
  for (let i = 1; i <= STEPS / 2; i++) for (const step of [i, STEPS - i]) geometry(shape, { step, size, urgent: false });
}

/** A cap you can turn any way you like, and that can turn once by itself. `base` is about how many dots across it is drawn. */
function turntable(cap, css, base) {
  const c = picture(cap, css, base), size = c.width, cw = colorwayOf(cap), shape = shapeOf(cap.sculpt, cw);
  let step = 0, busy = false;
  // Until somebody picks it up, this function draws it. After that, hand.js does.
  const hand = hold(c, { size, resting: true, onlift: () => yawOf(step) });
  hand.show(cap.sculpt, cw);
  const face = async (n, stale) => {
    if (await drawCap(c, cap.sculpt, cw, { step: n, size, stale: () => hand.lifted || stale?.() })) step = n;
  };
  c.title = 'Drag to turn it any way';
  c.controls = hand.controls;
  c.hand = hand;
  c.spin = async () => {
    if (still()) return;
    busy = true;
    warm(cap, size);
    for (let i = 1; i <= STEPS && !hand.lifted; i++) {
      await Promise.all([geometry(shape, { step: i % STEPS, size }), new Promise((r) => { setTimeout(r, 42); })]);
      if (!c.isConnected) return;
      await face(i % STEPS);
    }
    busy = false;
  };
  // Left alone, it rocks a few degrees each way so that you can see it is solid.
  const rock = [0.4, 0.8, 1.2, 1.2, 0.8, 0.4, 0, -0.4, -0.8, -0.8, -0.4, 0];
  const pause = (ms) => new Promise((r) => { setTimeout(r, ms); });
  (async () => {
    await pause(1600);
    while (c.isConnected && !hand.lifted) {
      if (!busy && !calm()) {
        await Promise.all([...new Set(rock)].map((s) => geometry(shape, { step: s, size, urgent: false })));
        for (const s of rock) {
          if (busy || hand.lifted || !c.isConnected) break;
          await face(s, () => busy);
          await pause(95);
        }
      }
      await pause(2800);
    }
  })();
  return c;
}

/** A name typed out in this week's keycaps. When `fresh`, the keys land one by one. */
function typed(name, { fresh = false, ...how } = {}) {
  const { el, count } = typeName(name, keysOf(kitFor(S.week)), how);
  if (fresh && !still()) {
    el.classList.add('fresh');
    for (let i = 0; i < count; i++) thock({ at: 0.08 + i * 0.035, gain: 0.28, pitch: 1.15 });
  }
  return el;
}

const edition = (cap) => (cap.cast ? 'You cast this one yourself' : cap.edition === 1 ? 'One of one' : `Edition of ${cap.edition}`);
const badge = (cap) => h('span', { class: `badge ${cap.cast ? 'diy' : `e${cap.edition}`}`, title: edition(cap) }, cap.cast ? 'DIY' : cap.edition === 1 ? '1/1' : `/${cap.edition}`);
const colour = (cap) => h('span', { class: 'nowrap' }, h('i', { class: 'swatch', style: { background: COLOURS[cap.colour] } }), cap.colour);
const made = (cap) => `${sculptName(cap.sculpt)} by ${G.makerOf(cap)}`;
const presence = (cap) => G.presenceOf(cap);
/** The same in words. A cap that is won from its maker has more, and says so. */
const presenceText = (cap, won = ', won') => `Presence ${presence(cap)}${cap.raffle ? won : ''}`;
const isRolled = (cap) => cap.cw.seed !== undefined && !cap.cast;
/** What the room needs to know to draw a cap. `look` can't be its uid, which another season uses again. */
const plain = (cap) => ({ sculpt: cap.sculpt, colorway: colorwayOf(cap), look: `${cap.sculpt}/${cap.cw.real ?? `s${cap.cw.seed}`}/${cap.name}` });
const nameOf = (cap) => [cap.name, isRolled(cap) && h('i', { class: 'rolled', title: 'Generated colorway, never released' })];
/**
 * A cap that turns, with what it is written under it. `last` is the line at the bottom, if that isn't its colour and Presence.
 * The name always shows whole, so the longest ones get a smaller picture above them.
 */
function capFigure(cap, last) {
  // The words under it can take two lines or three each, and then the picture is smaller.
  const lines = (text, n) => Math.ceil(text.length / n), long = lines(cap.name, 31) + lines(made(cap), 34) + !!misfit(cap) > 2, big = turntable(cap, wide() ? (long ? 180 : 240) : 104);
  return Object.assign(h('figure', { class: cx('closer-cap', long && 'long') }, h('div', { class: 'shot' }, big, badge(cap)),
    h('figcaption', {}, h('b', {}, nameOf(cap)), h('span', { class: 'soft' }, made(cap)), last || h('span', { class: 'traits' }, colour(cap), ` ${presenceText(cap)}`), misfit(cap))), { spin: big.spin });
}
/** From ten thousand on, a comma makes the amount easier to read. */
const dollars = (n) => `$${n < 10000 ? n : n.toLocaleString('en-US')}`;
const cash = (n) => h('b', { class: 'num' }, dollars(n));

/**
 * What a cap would add to your board, or cost it if you give up `giving` for it. Every cap on
 * a page asks at every redraw, so each answer is kept for as long as you own the same things. A cap
 * that comes in sizes has one for each.
 */
const sums = { of: '', seen: new Map() };
function adds(cap, giving) {
  const of = JSON.stringify([S.seed, S.week, keysOn(S), S.layout, S.case, S.caps.map((c) => c.uid), posted().map((c) => c.uid)]), id = `${cap.uid}/${cap.cw.real}/${!!cap.raffle}/${giving}`;
  if (sums.of !== of) Object.assign(sums, { of, seen: new Map() });
  if (!sums.seen.has(id)) sums.seen.set(id, G.tryCap(S, cap, giving));
  return clout(sums.seen.get(id));
}
const clout = (n) => h('span', { class: n > 0 ? 'good' : n < 0 ? 'bad' : 'soft', title: 'With your caps arranged as well as they can be' }, n > 0 ? `Adds ${n} Clout` : n < 0 ? `Loses ${-n} Clout` : 'Adds no Clout');

/** What swapping a cap costs you at tonight's meetup, because it leaves your board today. Nothing in the week of the convention, or if theirs is at the counter: then it is there tonight as well. */
function costs(uid, who = '') {
  if (isShow(S) || early(S)) return null;
  const n = Math.max(0, G.without(S) - G.without(S, uid));
  return h('span', { class: n ? 'bad' : 'soft', title: 'With your caps arranged as well as they can be' }, `${who ? `${who} costs` : 'Costs'} ${n || 'no'} Clout tonight`);
}

/** A list has no room for both beside the longest names. There, what the cap adds says more than its Presence. */
const presenceBeside = (cap, more) => !(more && `${cap.name}${made(cap)}`.length > LONG) && h('span', {}, `Presence ${presence(cap)}`);
const LONG = 60;

/** What a cap would do for you, and how many like it you have. `as` is the cap as you would get it, if you still can. */
function forYou(cap, as) {
  const same = (list) => list.filter((c) => c.sculpt === cap.sculpt && c.uid !== cap.uid).length, n = same(S.caps), coming = same(posted());
  const own = wide() ? (n ? `You own ${n} of this sculpt${coming ? `, and ${coming} more in the post` : ''}` : `You have ${coming} of this sculpt in the post`)
    : n ? `You own ${n}${coming ? `, ${coming} in the post` : ''}` : `${coming} in the post`;
  return as || n || coming ? h('p', { class: 'traits' }, as && adds(as), (n || coming) > 0 && h('span', { class: 'good' }, own)) : null;
}

/** The width of a cap for a big key and which of yours it goes on, or that it needs a Topre keyboard. */
function fitLine(cap) {
  const f = fitOf(cap, layoutOf(S));
  return f && h('p', { class: cx('traits', f.good ? 'good' : f.on.length ? 'soft' : 'bad') }, wide() ? f.text : f.short);
}

/** The same in a few words, where there is only room to say that a cap needs a Topre keyboard. */
const misfit = (cap) => { const f = fitOf(cap, layoutOf(S)); return f?.topre && f.none && h('span', { class: 'bad' }, wide() ? f.none : 'Needs Topre'); };

/** The sizes a maker sells a design in. Those that go on no key of yours can be had too, but look it. */
function sizeKeys(d) {
  const all = G.sizesIn(S, d), layout = layoutOf(S);
  if (all.length < 2 || G.isBanned(S, d) || (d.done && d.kind !== 'group')) return null;
  const choose = (s) => act(() => { const ok = G.chooseSize(S, d.id, s.real); if (ok) thock({ gain: 0.6 }); return ok; });
  // A phone has no room for ten of them, so there you leaf through them.
  if (!wide()) {
    const at = Math.max(0, all.findIndex((s) => s.real === d.cap.cw.real)), go = (by) => () => choose(all[(at + by + all.length) % all.length]);
    return h('div', { class: 'sizes', role: 'group', 'aria-label': 'Size' }, key('←', go(-1), { id: `size${d.id}-back`, mini: true, title: 'The size before' }), h('b', {}, sizeName(all[at], all), h('span', { class: 'soft' }, ` ${at + 1} of ${all.length}`)), key('→', go(1), { id: `size${d.id}-on`, mini: true, title: 'The next size' }));
  }
  return h('div', { class: 'sizes', role: 'group', 'aria-label': 'Size' }, all.map((s) => {
    const on = placesFor(s, layout).length > 0, name = sizeName(s, all), now = s.real === d.cap.cw.real, taken = d.took?.includes(s.real);
    return h('button', { class: cx('size', !on && 'none', taken && 'taken'), style: { '--u': s.u }, 'data-key': `size${d.id}-${s.real}`, 'aria-pressed': String(now), title: `${name}${taken ? ', ordered' : on ? '' : !stemFits(s, layout) ? '. It needs a Topre keyboard' : `. No key on your keyboard is ${s.u}u wide`}`,
      onclick: () => !now && choose(s) }, name);
  }));
}

/** What a listing says about a cap. `won` is how it says that the cap is a win. */
function facts(cap, won) {
  const { low, high } = G.estimate(cap), tier = TIERS[cap.tier]?.name, hype = cap.hype && (/colorway/.test(cap.hype) ? cap.hype : `${cap.hype} colorway`), fit = fitLine(cap);
  return [h('p', {}, h('b', {}, made(cap))),
    h('p', { class: 'traits' }, h('span', { class: fit ? 'extra' : '' }, edition(cap)), colour(cap), h('span', {}, presenceText(cap, won))), fit,      // a phone needs the room for the line about its size, and the picture has the edition on it
    h('p', { class: 'traits soft' }, tier && h('span', { class: 'extra' }, tier), hype && h('span', { class: 'extra' }, hype), h('span', {}, `Resells for $${low} to $${high}`)),
    (isRolled(cap) || isStandIn(cap)) && h('p', { class: 'traits soft' }, isRolled(cap) && h('span', {}, h('i', { class: 'rolled' }), wide() ? 'Generated colorway, never released' : 'Generated, never released'),
      isStandIn(cap) && h('span', {}, 'Shown with a stand-in shape'))];
}

let onPage = '';
/**
 * The top of a page: a picture on the left, and on the right its name, what there
 * is to know and what you can do. Everything has a set place on it.
 */
function stage(cap, { id, name = cap.name, label, actions, view, verdict, mood, kind, room, sized, bare }) {
  const at = `${S.seed}/${S.week}/${S.phase}/${id}`, fresh = at !== onPage, pictured = cap || view;
  onPage = at;
  const show = view ?? (cap && turntable(cap, frame.hero));
  if (cap && ui.spin === cap.uid) { ui.spin = null; setTimeout(() => show.spin?.(), mood ? 900 : 60); }
  return h('section', { class: cx('stage', mood, kind, fresh && 'arrive', !pictured && 'text'), 'aria-label': 'On the page' },
    typed(name, { room: room ?? (pictured ? frame.words : frame.page - 48), tall: sized ? frame.sized : frame.name, long: sized ? { ...frame.long, tall: frame.sized } : frame.long, fresh }),
    pictured && h('div', { class: 'display', style: { width: `${frame.hero}px` } },
      h('div', { class: 'podium' }, show, cap && !bare && badge(cap), verdict && verdictKey(verdict)), !/sealed|lost/.test(mood) && show.controls),
    h('div', { class: 'label' }, label), h('div', { class: 'act' }, actions));
}

/** Keys that leaf through a row with more in it than there is room for. */
const leaf = (id, at, pages, go) => pages > 1 && h('div', { class: 'leaf' },
  key('←', () => go((at + pages - 1) % pages), { id: `${id}-back`, mini: true, title: 'The ones before' }),
  h('span', { class: 'soft' }, `${at + 1} of ${pages}`),
  key('→', () => go((at + 1) % pages), { id: `${id}-on`, mini: true, title: 'More of them' }));

/**
 * The row of cards along the bottom of a page. `cards` are functions, so that only
 * the ones you can see are drawn. When `star` changes, the row leafs to it.
 */
function strip(id, title, cards, { note, star = -1, starred, beside } = {}) {
  const pages = Math.max(1, Math.ceil(cards.length / frame.cards)), mine = (ui.turned[id] ??= { at: 0 });
  if (starred !== undefined && mine.starred !== starred) Object.assign(mine, { starred, at: Math.floor(Math.max(0, star) / frame.cards) });
  const at = (mine.at = Math.min(mine.at, pages - 1));
  return h('section', { class: 'strip' },
    h('div', { class: 'heading' }, typeof title === 'string' ? h('h2', {}, title) : title, note && h('p', { class: 'soft' }, note), leaf(id, at, pages, (n) => { mine.at = n; draw(); })),
    h('div', { class: 'cards' }, cards.slice(at * frame.cards, (at + 1) * frame.cards).map((card) => card()), beside));
}

/** Caps that are yours and on their way. Nobody knows yet what is in a blind box. */
const posted = () => G.onTheWay(S).map((p) => p.cap);
const isPosted = (cap) => posted().some((c) => c.uid === cap.uid);

/** Something to read before this week's drops. It pops up over the page once. */
function noticeOf() {
  if (S.phase !== 'drops') return null;
  if (S.news) return { title: S.news.title, body: [h('p', { class: 'big' }, S.news.text), h('p', { class: 'soft' }, S.news.real)] };
  if (isShow(S)) return { title: WHY.title, body: [h('p', { class: 'big' }, WHY.big), h('p', {}, WHY.why), h('p', {}, WHY.you)] };
  if (S.week > 1) return null;
  if (S.season > 1) return { title: `Season ${S.season}`, body: [h('p', { class: 'big' }, 'Everybody\'s back, and so are you.'),
    h('p', {}, 'There are other makers and other places to go. The caps are a little rarer, and the meetups hope for a little more Clout.'),
    h('p', { class: 'soft' }, 'Everything you own has come with you.')] };
  return { title: 'How raffles work', body: [h('p', { class: 'big' }, 'Winning a raffle gets you an invoice, not a cap.'),
    h('p', {}, `Pay it, and the cap comes with next week's mail. A cap you win has ${pct(RULES.won)} more Presence than one you buy.`),
    h('p', {}, 'Win more than you can pay for and you can sell something, borrow, or walk away from one. That costs 2 Rep, and its maker won\'t sell to you again this season.')] };
}

/**
 * The trading sites before the market opens: closed, but there to be seen. Beside the
 * drops a phone only has room for a padlock, which stands for both.
 */
function closedTabs() {
  if (S.phase === 'market') return null;
  const dark = S.news?.id === 'blackout', later = 'at the market, after the mail.', shut = 'r/mechmarket is dark this week.';
  const tab = (id, label, name, text) => h('button', { class: 'tab shut', 'data-key': `shut-${id}`, 'aria-disabled': 'true', 'aria-label': `${name}, closed`, title: text, onclick: () => { thud(); say(text); } }, h('i', { class: 'lock' }), label);
  if (!wide() && S.phase === 'drops') return tab('both', '', 'r/mechmarket and Discord', dark ? `${shut} Discord opens after the mail.` : 'r/mechmarket and Discord open after the mail.');
  return [tab(REDDIT.id, REDDIT.name, REDDIT.name, dark ? shut : `r/mechmarket opens ${later}`), tab(DISCORD.id, DISCORD.tab, 'Discord', `The Discord opens ${later}`), h('span', { class: 'until' }, dark ? 'Reddit is dark' : wide() ? 'Open at the market' : 'Open later')];
}

/** The browser window. `tabs` are the sites that are open, and `path` is where you are. */
function browser(tabs, path, top, row) {
  const here = tabs.find((t) => t.here), notice = noticeOf(), week = `${S.seed}/${S.week}`, open = notice && (ui.notice || ui.read !== week);
  drawCollect(collection.online(here.id, ui.shelf));
  const shut = () => { ui.read = week; ui.notice = false; draw(); $('page').querySelector('[data-key="notice"]')?.focus({ preventScroll: true }); };
  return [
    h('div', { class: 'tabs' }, h('nav', { 'aria-label': 'Open sites' }, tabs.map((t) => h('button', { class: 'tab', 'data-key': `site-${t.id}`, 'aria-current': t.here ? 'page' : undefined, disabled: tabs.length === 1, onclick: () => visit(t.id) },
      t.tab ?? t.name, t.count ? h('b', { class: 'num' }, t.count) : '')), closedTabs()), S.phase !== 'drops' && h('p', { class: 'address' }, path)),
    h('div', { class: `masthead ${here.skin ?? here.id}` }, letterKey(here.name[0].toUpperCase(), keysOf(kitFor(S.week)).alpha), h('b', { class: 'num' }, here.name), here.nav || h('span', {}, here.tagline),
      notice && key(S.news && !wide() ? 'Read the news' : notice.title, open ? shut : () => { ui.notice = true; draw(); }, { id: 'notice', mini: true, accent: true, pressed: !!open })),
    top, row,
    open && h('section', { class: 'popup', role: 'dialog', 'aria-label': notice.title }, h('h2', {}, notice.title), h('div', {}, notice.body, key('Got it', shut, { id: 'read', accent: true })))];
}

function visit(site) {
  if (site !== ui.site) Object.assign(ui, { read: `${S.seed}/${S.week}`, notice: false });      // a notice left open would cover the next site as well
  ui.site = site;
  ui.pick = null;
  react('look');
  draw();
}

/** Confetti in this week's colours. A one of one gets more of it. */
function celebrate(cap, wait = 0) {
  const kit = kitFor(S.week);
  queueMicrotask(() => burst(document.querySelector('.podium') ?? $('page'), [kit.alpha, kit.accent, kit.mod, ...(cap?.edition === 1 ? ['#ffe58a', '#9df5c4', '#8fd3ff', '#cfa8ff'] : [])], cap?.edition === 1 ? 170 : 70, wait));
}

/** W or L, the way every raffle ends. */
function verdictKey(letter) {
  const c = letterKey(letter, keysOf(kitFor(S.week))[letter === 'W' ? 'accent' : 'mod']);
  c.classList.add('verdict');
  c.setAttribute('aria-hidden', 'true');
  return c;
}

// --- status bar ------------------------------------------------------------------------

const pips = (n, of, cls = '') => h('span', { class: `pips ${cls}` }, Array.from({ length: of }, (_, i) => h('i', { class: i < n ? 'on' : '' })));

const last = {};                      // what the numbers said when they were last drawn

function drawHud() {
  const { cash: money } = ui.before ?? S;
  const steps = [['drops', 'Drops'], ['mail', 'Mail'], ['market', 'Market'], ['meetup', 'Meetup']];
  const purse = cash(money), change = last.cash === undefined ? 0 : money - last.cash;
  count(purse, last.cash, money, dollars);
  last.cash = money;
  $('hud').replaceChildren(
    h('div', {}, 'Season', h('b', { class: 'num' }, S.season)),
    h('div', { 'aria-label': `Week ${S.week} of ${RULES.weeks}` }, 'Week', h('b', { class: 'num' }, `${S.week}/${RULES.weeks}`),
      h('span', { class: 'weeks', 'aria-hidden': 'true' }, KITS.slice(0, RULES.weeks).map((k, i) => h('i', { class: i < S.week ? 'on' : '', title: `Week ${i + 1} keyset: ${k.name}`, style: { '--c': k.mat[0] } })))),
    h('div', {}, h('span', { class: 'word' }, 'Cash'), h('span', { class: 'purse' }, purse, change ? h('span', { class: cx('delta', change > 0 ? 'good' : 'bad'), 'aria-hidden': 'true' }, `${change > 0 ? '+' : '-'}$${Math.abs(change)}`) : ''), S.debt ? h('span', { class: 'bad' }, `owes $${S.debt}`) : ''),
    h('div', { 'aria-label': `${S.hours} hours left` }, 'Hours', pips(S.hours, RULES.hours)),
    h('div', {}, 'Rep', h('b', { class: 'num' }, S.rep)),
    h('ol', { class: 'steps' }, steps.map(([id, name]) => h('li', { 'aria-current': S.phase === id ? 'step' : undefined }, name))),
    h('div', { class: 'keys' }, key(h('i', { class: 'quaver' }), () => menus.show('music'), { id: 'music', mini: true, title: `Music: ${musicGenre().name}` }),
      key('Menu', () => menus.show('pause'), { id: 'menu', mini: true, title: 'Or press Esc' })),
  );
}

// --- title screen --------------------------------------------------------------------------

const menus = menuScreens({
  get S() { return S; }, h, key, cx, picture, typed, wide,
  begun: () => begun,
  resume: play,
  deal: () => (begun ? restart(1 + Math.floor(Math.random() * 999999)) : play()),
  forget,
  quit: () => { story().leave(); ui.cover = true; go('keys', draw, { way: -1, words: ['Resin', 'Lyfe'] }); },
  escape: () => { if (ui.cover || ui.card) return; if (story().on()) { story().stop(); return; } if ($('side').querySelector('.holding')?.checkVisibility()) { ui.held = null; redrawSide(); return; } const read = $('page').querySelector('.popup [data-key="read"]'); if (read) read.click(); else menus.show('pause'); },
  stir: () => react('look'),
  say: (text) => say(text), bop: () => react('bop'),
  film: () => go('dusk', () => showFilm(), { tune: [], even: true, times: [420, 460] }),
  look: () => playerLook().wear, wear: changeLook, seen: () => react('wave'),
  get collection() { return collection; },
});

/** The opening film. It plays before the title every time the game is opened, and the title is poured as it ends. `gate` waits for a key press first. */
function showFilm(gate = false) {
  openFilm({ h, key, kit: kitFor(S.week), gate, leave: (change) => go('resin', change, { tune: [] }), onend: () => { onPage = shown = ''; draw(); } });
  music();                              // the film brings its own
}

/** Leave the title screen for the season, or for the story it opens with. */
function play() {
  begun = true;
  ui.cover = false;
  if (S.bag) opening.begin();
  save();
  if (S.bag) go('dusk', draw, { even: true, times: paced(900, 1300) }); else go('keys', draw, { words: S.phase === 'over' ? ['Season', `${S.season}`] : ['Week', `${S.week}`] });
}

function drawCover() {
  // The shelf over the desk has your own caps on it, so it is empty until you open the bag.
  const shelf = S.bag ? [] : [...S.caps].sort((a, b) => b.value - a.value);
  if (S.bag) (window.requestIdleCallback ?? setTimeout)(opening.ready);
  setRoom({ kit: kitFor(S.week), time: 'cycle', site: 'title', caps: shelf.slice(0, 6).map(plain), keys: setKeys(factsOf(wornSet(S))) });
  return { page: menus.title(onPage !== (onPage = 'cover')) };
}

/** The card between weeks. */
function drawCard() {
  return { scene: [h('section', { class: 'card', onclick: endCard },
    typed(S.week > 1 || S.season === 1 ? `Week ${S.week}` : `Season ${S.season}`, { tag: 'h1', room: wide() ? 900 : 404, tall: 180, max: 9, fresh: true }),
    h('div', { class: 'label' }, h('p', { class: 'big' }, `The ${G.isLast(S) ? 'convention' : 'meetup'} hopes for ${G.target(S)} Clout`),
      h('p', {}, `${G.isLast(S) ? 'The big show of the season. ' : ''}It's ${placeOf(venueOf(S))}`), h('p', { class: 'soft venue-about' }, VENUES[venueOf(S)].about),
      ((next) => next && h('p', { class: 'venue-about' }, `Next week it's ${placeOf(next)}.`))(comingSpecial(S)), h('p', { class: 'soft' }, `Keyset: ${kitFor(S.week).name}`)))] };
}

// --- keycap sets ----------------------------------------------------------------------------

const sets = keysetScreens({ get S() { return S; }, h, key, cx, act, stage, leaf, cash, ui, wide, redraw: () => draw(), react, roll, celebrate, wholeBoard, capFigure });

// --- r/mechmarket, the Discord, keyboards and cases -------------------------------------------

const lent = { get S() { return S; }, h, key, cx, act, stage, strip, leaf, cash, ui, wide, picture, stowed, badge, facts, adds, clout, costs, isPosted, presenceBeside, misfit, made, nameOf, colour, react, roll, thud, celebrate, redraw: () => draw(), thumb: () => frame.thumb,
  ownCard: (...a) => ownCard(...a), sayCap: (...a) => sayCap(...a), visit: (id) => visit(id), redrawSide: () => redrawSide(), showCase: () => { ui.drawer = 'case'; if (!wide()) ui.panel = 'side'; draw(); }, sellerOf: (cap) => sellerOf(cap), avatar: (name) => letterKey(name[0].toUpperCase(), keysOf(kitFor(S.week)).mod), accent: () => { const { face, ink } = keysOf(kitFor(S.week)).accent; return [face, ink]; } };
const desk = deskScreens(lent);
lent.desk = desk;
lent.sets = sets;
const trades = tradeScreens(lent), gear = gearScreens(lent);
lent.cases = gear.cases;
lent.gear = gear;
const loadout = loadoutScreen(lent);

// --- your collection -----------------------------------------------------------------------------

const collection = openCollection({ ...lent, get S() { return S; }, turntable, artSize });

/** What the key to it says: how much is new since you last looked. */
function drawCollect(more) {
  const n = collection.fresh(), label = $('collect').querySelector('b');
  label.textContent = n || '';
  $('collect').title = n ? `${n} new since you last looked` : 'Everything you have found, in every season';
  if (more) { $('collect').classList.remove('more'); void $('collect').offsetWidth; $('collect').classList.add('more'); }
}
/** You lean in over a table, and see everything on it. */
function met(stop) {
  const n = collection.table(stop);
  if (stop.kind === 'board' && stop.id !== 'you' && G.meet(S, stop.name)) save();
  if (n) { drawCollect(); say(`${n} new in your collection.`); }
}

// --- how a season begins ------------------------------------------------------------------------

const opening = openingScreens({
  get S() { return S; }, h, key, cx, wide, picture, turntable, badge, nameOf, made, plain, react, thock, roll: (n, at = 0) => roll(n, at * TEMPO), burst, wholeBoard, look: playerLook, hush: hushMusic, later: (ms, f) => later(ms * TEMPO, f), redraw: () => draw(),
  over: (change, out) => go(out === opening.away() ? 'dusk' : 'iris', change, { way: 1, ink: kitFor(S.week).panel, times: paced(800, 1000), tune: [out ? 'meetup' : 'story', S.week] }),
  setRoom: (what) => setRoom({ kit: kitFor(S.week), keys: setKeys(factsOf(wornSet(S))), ...what }),
  done() { if (preview) { slowly(again); return; } G.openBag(S); collection.table({ own: firstMeetup(S).star }); save(); if (calm()) draw(); else titleCard(); },
});

// --- and how the first one ends -------------------------------------------------------------------

const closing = closingScreens({
  get S() { return S; }, h, key, cx, wide, plain, react, thock, roll: (n, at = 0) => roll(n, at * TEMPO), burst, wholeBoard, look: playerLook, hush: hushMusic, later: (ms, f) => later(ms * TEMPO, f), redraw: () => draw(),
  over: (change) => go('dusk', change, { even: true, times: paced(1000, 1500), tune: ['closing', S.week] }),
  setRoom: (what) => setRoom({ kit: kitFor(S.week), keys: setKeys(factsOf(wornSet(S))), ...what }),
  done() { if (preview) { slowly(again); return; } G.closeStory(S); save(); slowly(draw); },
});
/** After a story that was played by itself comes the title screen, with your own game. That page starts in the dark this one ended in. */
const DAWN = '#dawn';
const again = () => { location.replace(`${location.pathname}${DAWN}`); return false; };
/** Whichever of the two is being told. */
const story = () => (closing.on() ? closing : opening);
/** Is it time for the last night? */
const toClose = () => S.phase === 'over' && !!S.ending;

// --- drops ----------------------------------------------------------------------------------

const KINDS = { raffle: 'Raffle', flash: 'Flash sale', group: 'Group buy', box: 'Random cap' };

function enter(d) {
  const ok = G.toggleEntry(S, d.id);
  if (ok) { ui.stamp = d.id; react(d.entered ? 'hope' : 'look'); }
  return ok;
}

/** What it costs, how likely it is, and the keys that go for it. */
function dropControls(d) {
  if (G.isBanned(S, d)) return [h('p', { class: 'bad' }, S.flips?.[G.makerOf(d.cap)] > 1 ? 'You resold their caps too soon, twice. No more sales to you.' : 'You walked away from their invoice. No more sales to you.')];
  const price = (odds) => h('p', { class: 'price' }, cash(d.price), odds && h('b', {}, odds), d.shipping && h('span', { class: 'soft extra' }, `Includes $${d.shipping} shipping`));
  if (d.kind === 'raffle') {            // you enter on its card, and only there
    return [sizeKeys(d), price(`${pct(d.odds)} to win`), d.charity && h('p', { class: 'good charity' }, wide() ? 'For charity. Win it and pay, and you gain 2 extra Rep.' : 'For charity. Pay for 2 extra Rep.'),
      !d.entered && S.hours < 1 && h('p', { class: 'soft' }, 'You\'re out of hours this week.')];
  }
  if (d.kind === 'flash') {
    if (d.done) return [h('p', { class: d.done === 'won' ? 'good' : '' }, d.done === 'won' ? `You got it for $${d.price}. It comes on Mail Day.` : `Sold out in ${2 + (d.id % 7)} seconds. You missed it.`)];
    const camp = (hrs) => act(() => {
      const ok = G.camp(S, d.id, +hrs);
      if (ok && d.done === 'won') { ui.spin = d.cap.uid; roll(6, 0.1); celebrate(d.cap); react('cheer', 'W'); } else if (ok) { thud(0.1); react('slump', 'L'); }
      return ok;
    });
    // The hours are what it costs, so they have to read as that, and not as how long the sale is on.
    // With sizes to choose from there is no row left for words about it: a phone then says so beside the price.
    const roomy = G.sizesIn(S, d).length < 2;
    return [sizeKeys(d), price(wide() || roomy ? 'comes on Mail Day' : 'Use hours to try:'), roomy && h('p', { class: cx('soft', wide() && 'extra') }, wide() ? 'Use more hours for a better chance.' : 'Use hours for a chance:'),
      h('div', { class: 'keys camp' }, Object.keys(RULES.camp).map((hrs) => [hrs, plural(+hrs, 'hour'), G.campOdds(S, +hrs)]).map(([hrs, time, p]) => key(wide() ? `Use ${time}: ${pct(p)}` : [time, h('br'), pct(p)], () => camp(hrs),
        { id: `on${d.id}-${hrs}`, accent: true, disabled: S.hours < hrs || S.cash < d.price, title: `Use ${time}, ${pct(p)} chance` })))];
  }
  if (d.kind === 'box') {
    if (d.done) return [h('p', { class: 'good' }, d.cap ? `Opened. You paid $${d.price}.` : 'It\'s in the post. You\'ll see what\'s in it on Mail Day.')];      // with its cap, it is from before boxes were posted
    return [price('comes on Mail Day, no refunds'), key('Buy', () => act(() => { const ok = G.buy(S, d.id); if (ok) { roll(4); react('hope'); } return ok; }, 'Paid. You\'ll see what\'s in it on Mail Day.'), { id: `on${d.id}`, accent: true, disabled: S.cash < d.price })];
  }
  if (d.done) return [sizeKeys(d), h('p', { class: 'good' }, `Ordered. It arrives in ${dueIn(d.arrives, G.weekName(d.arrives))}.`)];
  return [sizeKeys(d), price(isShow(S) ? 'comes on Mail Day, by express' : `arrives ${wide() ? dueIn(d.arrives, G.weekName(d.arrives)) : G.weekName(d.arrives)}`), key('Order', () => act(() => { const ok = G.buy(S, d.id); if (ok) react('enter'); return ok; }, `Ordered. ${d.cap.name} arrives in ${dueIn(d.arrives, G.weekName(d.arrives))}.`), { id: `on${d.id}`, accent: true, disabled: S.cash < d.price })];
}

const boxKey = (css) => { const c = mysteryKey(keysOf(kitFor(S.week)).accent); c.className = 'blind'; c.style.width = c.style.height = `${css}px`; return c; };

function dropPage(d) {
  if (!d.cap) return stage(null, { id: d.id, name: 'Blind box', view: boxKey(frame.hero), label: [h('p', {}, h('b', {}, 'A random cap from anywhere in the hobby')), h('p', { class: 'soft' }, 'It could be a one of one. It could be your fourth of the same thing.')], actions: dropControls(d) });
  const sizes = sizeKeys(d);
  return stage(d.cap, { id: `${d.id}${d.done ?? ''}`, sized: !!sizes, label: [d.kind === 'raffle' ? facts(G.asWon(d.cap), ' if won') : facts(d.cap), forYou(d.cap, !d.done && !G.isBanned(S, d) && (d.kind === 'raffle' ? G.asWon(d.cap) : d.cap))], actions: dropControls(d) });
}

/** This week's question on the forum. Taking part is how you get known. */
function threadPage() {
  const t = threadFor(S), mine = replied(S), full = S.rep === RULES.maxRep;
  const answer = (i) => act(() => {
    const ok = reply(S, i);
    if (ok) { react('type'); react(replied(S).right ? 'yes' : 'puzzled', replied(S).right ? '+' : '?', 1400); }
    return ok;
  });
  return stage(null, { id: `thread${mine ? 'done' : ''}`, name: t.title, kind: 'forum', room: wide() ? 420 : undefined,
    label: [h('p', { class: 'asker' }, letterKey(t.who[0].toUpperCase(), keysOf(kitFor(S.week)).mod), h('b', {}, t.who), h('span', { class: 'soft' }, 'is new here')), h('p', { class: 'big' }, t.ask)],
    actions: mine ? [h('ol', { class: 'answers' }, t.answers.map((a, i) => h('li', { class: a.right ? 'good' : i === mine.pick ? 'bad' : 'soft' }, a.text, i === mine.pick ? ' (your reply)' : ''))),
      h('p', {}, mine.right ? h('b', { class: 'good' }, full ? 'That solved it. Your Rep is as high as it goes. ' : 'That solved it. Rep up 1. ') : h('b', { class: 'bad' }, 'That didn\'t help. '), t.why)]
      : [h('div', { class: 'answers' }, t.answers.map((a, i) => key(a.text, () => answer(i), { id: `answer${i}`, disabled: S.hours < 1 }))),
        h('p', { class: 'soft' }, S.hours < 1 ? 'You\'re out of hours this week.' : 'Replying takes 1 hour. Good advice earns 1 Rep.')] });
}

function threadCard(picked) {
  const t = threadFor(S), mine = replied(S);
  return h('div', { class: cx('tile', picked && 'picked', mine && 'entered') },
    h('button', { class: 'pick', 'data-key': 'thread', 'aria-pressed': String(picked), onclick: () => { ui.pick = 'thread'; draw(); } },
      h('span', { class: 'shot asker' }, letterKey('?', keysOf(kitFor(S.week)).mod)), h('span', { class: 'tile-name' }, t.title)),
    h('p', { class: 'tile-kind' }, mine ? (mine.right ? 'Solved' : 'Replied') : '1 hour, 1 Rep'));
}

function dropCard(d, picked) {
  const banned = G.isBanned(S, d), raffle = d.kind === 'raffle' && !banned;
  // You can enter from the card, so it has to say on there when you couldn't use what you'd win.
  const topre = !d.done && d.cap && !!misfit(d.cap), flag = topre ? 'Topre' : d.private ? 'Private' : d.charity ? 'Charity' : null;
  const state = banned ? 'Not to you' : { won: 'In the post', missed: 'Sold out', opened: 'Opened', ordered: d.kind === 'box' ? 'In the post' : 'Ordered' }[d.done];
  const odds = d.kind === 'raffle' ? pct(d.odds) : d.kind === 'group' ? G.weekName(d.arrives).split(' of ')[0] : d.kind === 'flash' ? `to ${pct(G.campOdds(S, 3))}` : '';
  return h('div', { class: cx('tile', picked && 'picked', d.entered && 'entered', (banned || d.done === 'missed') && 'gone', ui.stamp === d.id && 'stamped') },
    h('button', { class: 'pick', 'data-key': `drop${d.id}`, 'aria-pressed': String(picked), onclick: () => { ui.pick = d.id; draw(); } },
      h('span', { class: 'shot' }, d.cap ? picture(d.cap, frame.thumb) : boxKey(frame.thumb * 0.8), d.cap && badge(d.cap), flag && h('span', { class: cx('flag', topre && 'bad') }, flag),
        h('span', { class: 'tag' }, cash(d.price), odds && h('span', {}, odds))),
      h('span', { class: 'tile-name' }, d.cap ? nameOf(d.cap) : 'Blind box')),
    raffle ? key(d.entered ? 'Entered' : 'Enter', () => act(() => enter(d)), { id: `quick${d.id}`, mini: true, pressed: d.entered, disabled: !d.entered && S.hours < 1, title: d.entered ? 'Take your entry back' : `Enter this raffle. It uses one of your hours this week${topre ? '. The cap needs a Topre keyboard' : ''}` })
      : h('p', { class: 'tile-kind' }, state ?? KINDS[d.kind]));
}

const TAGLINES = { capfeed: 'Every raffle, one feed', clacker: 'The chat that never sleeps', thockboard: 'Ask first, solder later', luckydip: 'You get what you get' };
const HEADINGS = { capfeed: 'This week\'s raffles', clacker: 'Going in the chat', thockboard: 'On the forum', luckydip: 'Blind boxes' };

const pen = document.createElement('canvas').getContext('2d');
/** How wide some words are in bold, in the font this computer has, to know what there is room for. */
const widthOf = (words, px) => { pen.font = `700 ${px}px ${getComputedStyle(document.body).fontFamily}`; return pen.measureText(words).width; };

/** As much of the chat as there is room for beside so many cards, with nothing cut short. */
function heard(cards) {
  const [card, size, rows, most] = wide() ? [128, 15, 7, 6] : [99, 12.8, 9, 3], room = (frame.cards - cards) * card - 14;
  const all = chatter(S), said = [];
  let left = rows;
  all.forEach((line, i) => {
    // An answer goes with what it answers, or not at all.
    const lines = line.to ? [] : all[i + 1]?.to ? [line, all[i + 1]] : [line], n = lines.reduce((sum, { who, text }) => sum + Math.ceil((widthOf(`${who} ${text}`, size) * 1.05) / room), 0);
    if (n > left || said.length + lines.length > most) return;
    left -= n;
    said.push(...lines);
  });
  return said;
}

function drawDrops() {
  const e = G.exposure(S), n = S.drops.filter((d) => d.entered).length;
  const shop = S.shop ?? [], sites = [...SITES.filter((s) => s.id === 'thockboard' || S.drops.some(s.holds)), ...(shop.length ? [SETLIST] : [])], site = sites.find((s) => s.id === ui.site) ?? sites[0];
  const here = S.drops.filter(site.holds), forum = site.id === 'thockboard', canGet = (o) => !o.done && !owns(S, o.set);
  const offer = site === SETLIST && (shop.find((o) => `set${o.id}` === ui.pick) ?? shop.find(canGet) ?? shop[0]);
  const rarest = here.filter((d) => d.cap && !d.done && !G.isBanned(S, d)).sort((a, b) => a.cap.edition - b.cap.edition || b.price - a.price)[0];
  const star = here.find((d) => d.id === ui.pick) ?? (forum ? null : rarest ?? here[0]);
  const checks = forum ? [checkNow(S), checkDone(S)].filter(Boolean) : [], check = checks.find((c) => `ic${c.week}` === ui.pick);
  const waiting = (s) => (s === SETLIST ? shop.filter(canGet).length : 0) + S.drops.filter((d) => s.holds(d) && !d.entered && !d.done && !G.isBanned(S, d)).length + (s.id === 'thockboard' ? !replied(S) + !!(checkNow(S) && !checkNow(S).said) : 0);
  if (offer) dress(site.id, offer, offer.done && 'won');
  else if (check) dress(site.id, check, check.state === 'dropped' ? 'lost' : check.said && 'entered');
  else dress(site.id, star, star ? (star.entered ? 'entered' : star.done && (star.done === 'missed' ? 'lost' : 'won')) : replied(S) && (replied(S).right ? 'good' : 'bad'));
  const [bar, size, pad] = wide() ? [360, 16, 12] : [240, 13.8, 8], fits = (words, p) => widthOf(words, size) + pad <= p * bar;
  const seg = (cls, p, label) => {
    const el = h('div', { class: cx(cls, p < 0.005 && 'nil'), style: { 'flex-grow': p, 'flex-basis': '0' } }, [`${label} ${pct(p)}`, pct(p)].find((words) => fits(words, p)) ?? '');
    const was = last[cls];
    last[cls] = p;
    queueMicrotask(() => glide(el, 'flexGrow', was, p));
    return el;
  };
  const cards = offer ? shop.map((o) => () => sets.shopCard(o, o === offer)) : [...(forum ? [() => threadCard(!star && !check), ...checks.map((c) => () => sets.checkCard(c, c === check))] : []), ...here.map((d) => () => dropCard(d, d === star))];
  const row = strip(`drops/${site.id}`, HEADINGS[site.id] ?? site.heading, cards, {
    star: offer ? shop.indexOf(offer) : check ? 1 + checks.indexOf(check) : star || !forum ? here.indexOf(star) + (forum ? 1 + checks.length : 0) : 0, starred: (offer || star)?.id ?? (check ? ui.pick : 'thread'),
    note: G.weeksIn(S) > 1 && `Payday: $${RULES.payday} came in${S.repaid ? `, and $${S.repaid} went straight to your loan` : ''}.${S.incoming.length + S.mm.parcels.length ? ` ${plural(S.incoming.length + S.mm.parcels.length, 'cap')} in the post.` : ''}`,
    beside: offer ? wide() && h('div', { style: { 'grid-column': `${cards.length + 1} / -1`, display: 'grid' } }, sets.beside(offer)) : site.id === 'clacker' && h('section', { class: 'chat', 'aria-label': 'What people are saying', style: { 'grid-column': `${cards.length + 1} / -1` } }, h('ul', {}, heard(cards.length).map(({ who, text }) => h('li', {}, h('b', {}, who), ' ', text)))),
  });
  ui.stamp = null;                      // it only lands once
  return { title: `Week ${S.week} drops`,
    page: browser(sites.map((s) => ({ ...s, here: s === site, count: waiting(s), tagline: TAGLINES[s.id] ?? s.tagline })), `${site.id} / week ${S.week} / ${star?.cap ? star.cap.name.toLowerCase() : site.about.toLowerCase()}`, offer ? sets.shopPage(offer) : check ? sets.checkPage(check) : star ? dropPage(star) : threadPage(), row),
    dock: [
      h('p', {}, n ? [`${plural(n, 'raffle')} entered. If they all hit, you owe `, cash(e.worst), ' and you have ', cash(S.cash)] : 'No raffles entered yet. The bar shows what could happen as you enter them.'),
      h('div', { class: 'odds', role: 'img', 'aria-label': `Win nothing ${pct(e.nothing)}, win and can pay ${pct(e.covered)}, win more than you can pay ${pct(e.short)}` },
        seg('nothing', e.nothing, 'Win nothing'), seg('covered', e.covered, 'Can pay'), seg('short', e.short, 'Can\'t pay')),
      key(n ? 'Lock in entries' : 'Skip the raffles', () => act(() => { ui.pick = null; const ok = G.closeDrops(S), [first] = S.mail.parcels; if (first) { ui.spin = first.uid; react('yes', '+'); } return ok; }), { id: 'go', accent: true })],
  };
}

// --- mail -----------------------------------------------------------------------------------------

/** Open the result on the mat, or else the next one, and leave it there. */
function openOne() {
  const shut = S.mail.draws.filter((d) => !d.open), next = shut.find((d) => d.id === ui.pick) ?? shut[0];
  if (!next) return false;
  ui.pick = next.id;
  ui.reveal = next.id;
  react('tense');
  if (next.won) { roll(7, 0.75); celebrate(next.cap, 780); react('cheer', 'W', 800); } else { thud(0.75); react('slump', 'L', 800); }
  for (let i = 0; i < 3; i++) thock({ at: 0.12 + i * 0.2, gain: 0.3, pitch: 0.8 });
  return G.openNext(S, next.id);
}

/** Open every result there is, then stamp them one at a time. With animation off, they are all stamped at once. */
function openAll() {
  const shut = S.mail.draws.filter((d) => !d.open).map((d) => d.id);
  while (G.openNext(S));
  if (calm()) { sumUp(); return true; }
  ui.stamps = shut;
  ui.pick ??= shut[0];                  // what is on the page stays there
  react('tense');
  return true;
}

/** Every result is stamped, so put the first win on the page. */
function sumUp() {
  const wins = G.invoices(S);
  ui.stamps = [];
  ui.pick = (wins[0] ?? S.mail.draws[0]).id;
  if (wins.length) { roll(7, 0.1); celebrate(wins[0].cap); react('cheer', 'W'); } else { thud(0.1); react('slump', 'L'); }
}

/** Is this result still a secret? They are all open in the season before the first stamp lands. */
const isShut = (d) => !d.open || ui.stamps.includes(d.id);

/**
 * Stamp the next result in the row, and then the one after it. Only its card is replaced, so that
 * nothing you are pressing goes away. A redraw starts this again from where it was.
 */
function stampNext(star, sheet, wait) {
  later(wait, () => {
    const d = S.mail.draws.find((x) => x.id === ui.stamps[0]), card = (x) => $('page').querySelector(`[data-key="mail${x}"]`)?.closest('.tile');
    ui.stamps.shift();
    keepFocus(() => {
      card(d.id)?.replaceWith(mailCard(d, d === star, 'dealt'));
      if (d === star) { $('page').querySelector('.stage').replaceWith(sheet('dealt')); dress('inbox', d, d.won ? 'won' : 'lost'); }
    });
    sharpen($('page').querySelectorAll('.verdict'));
    snug();
    if (d.won) { const kit = kitFor(S.week); roll(5); burst(card(d.id), [kit.alpha, kit.accent, kit.mod], 26); } else thud();
    if (!ui.stamps.length) later(1000, () => { sumUp(); draw(); });
    else if (card(ui.stamps[0])) stampNext(star, sheet, d.won ? 620 : 340);
    else later(620, draw);              // the rest are on the row's next page
  });
}

const ARRIVED = { flash: 'Your flash sale cap arrived', box: 'This was in your blind box', group: 'Your group buy arrived', swapmeet: 'Your Swapmeet buy arrived', discord: 'Your Discord buy arrived', swap: 'Your swap arrived', found: 'The one you asked for arrived' };

/** What the letter says, and what you can do about it. */
function invoice(d, sealed, next) {
  const cap = d.cap, about = d.parcel ? facts(cap) : facts(G.asWon(cap), isShut(d) || !d.won ? ' if won' : wide() ? ', won' : ''), big = (text, cls = '') => h('p', { class: `big ${cls}` }, text);
  if (d.parcel) return { label: [big(((from) => (from === 'box' ? `${ARRIVED.box}.` : arrived(S, cap.raffle ? 'Your raffle win arrived' : ARRIVED[from] ?? ARRIVED.group)))(S.mail.from?.[cap.uid]), 'good'), ...about], actions: sealed ? key('Open a result', () => act(openOne), { id: 'open', accent: true }) : null };
  const words = (list) => lineFor(`${S.seed}/${S.week}/${d.id}`, list);
  if (isShut(d)) return { label: [big(words(RESULT.sealed)), ...about], actions: key('Open the result', () => act(openOne), { id: 'open', accent: true }) };
  const more = sealed ? key('Open the next one', () => act(openOne), { id: 'open', accent: true })
    : next && next !== d ? key('Next invoice', () => { ui.pick = next.id; draw(); }, { id: 'open', accent: true }) : null;
  if (!d.won) return { label: [big(words(RESULT.lost)), ...about], actions: more };
  if (d.status === 'paid') return { label: [big(isPosted(cap) ? `Paid. It ${dueOn(S, S.week + 1, G.weekName(S.week + 1))}.` : G.postsWins(S) ? 'Paid. It\'s yours.' : 'Paid. It came by express, so it\'s yours already.', 'good'), ...about], actions: more };
  if (d.status === 'lapsed') return { label: [big('You walked away.', 'bad'), h('p', {}, `${G.makerOf(cap)} won't sell to you again this season.`)], actions: more };
  return { label: [big(words(RESULT.won), 'good'), ...about], actions: [
    h('p', { class: 'price' }, cash(d.price), h('b', {}, sealed ? 'to pay when they\'re all open' : d.charity ? 'due now, for charity' : 'due now')),
    sealed ? more : h('div', { class: 'keys' },
      key(`Pay $${d.price}`, () => act(() => { const ok = G.pay(S, d.id); if (ok) { ui.spin = cap.uid; roll(6, 0.05); react('enter'); } return ok; }), { id: 'open', accent: true, disabled: S.cash < d.price }),
      key('Walk away', () => act(() => { const ok = G.lapse(S, d.id); if (ok) { thud(0.05); react('despair'); } return ok; }, () => `That cost you 2 Rep. ${G.makerOf(cap)} is done with you until next season.`), { id: `no${d.id}`, title: 'You lose 2 Rep, and this maker stops selling to you for the season' }))] };
}

function mailCard(d, picked, how) {
  const shut = !d.parcel && isShut(d), state = d.parcel ? 'Arrived' : shut ? 'Sealed' : !d.won ? 'Not picked' : { due: `Owe $${d.price}`, paid: isPosted(d.cap) ? 'In the post' : 'Paid', lapsed: 'Walked away' }[d.status];
  return h('div', { class: cx('tile', picked && 'picked', !d.parcel && !shut && (!d.won || d.status === 'lapsed') && 'gone', shut && 'sealed', d.won && !shut && d.status !== 'lapsed' && 'entered', ui.reveal === d.id && 'just', how) },
    h('button', { class: 'pick', 'data-key': `mail${d.id}`, 'aria-pressed': String(picked), onclick: () => { ui.pick = d.id; draw(); } },
      h('span', { class: 'shot' }, picture(d.cap, frame.thumb)), h('span', { class: 'tile-name' }, nameOf(d.cap))),
    h('p', { class: 'tile-kind' }, state), !d.parcel && !shut && d.status !== 'lapsed' && verdictKey(d.won ? 'W' : 'L'));
}

function drawMail() {
  const { draws, parcels } = S.mail, sealed = G.unopened(S), due = G.amountDue(S), busy = ui.stamps.length > 0, short = !sealed && !busy && due > S.cash;
  const items = [...parcels.map((cap) => ({ id: `p${cap.uid}`, cap, parcel: true })), ...gear.letters(), ...trades.letters(), ...sets.letters(), ...draws];
  const owed = draws.filter((d) => d.open && d.won && d.status === 'due'), next = owed[0];
  const star = items.find((d) => d.id === ui.pick) ?? (sealed === draws.length && items.find((d) => d.parcel || d.gear) || draws.find(isShut)) ?? next ?? items[0];      // what has come goes on the mat before the results
  const mood = !star || star.parcel || star.keyset || star.letter || star.gear ? '' : isShut(star) ? 'sealed' : ui.reveal === star.id ? 'reveal' : '';
  const outcome = !star ? null : star.letter ? star.outcome : star.parcel || star.gear ? (star.gear?.refund ? 'lost' : 'won') : star.keyset ? (star.kind === 'arrived' ? 'won' : /cancelled|shut/.test(star.kind) ? 'lost' : null) : isShut(star) ? 'sealed' : star.won ? 'won' : 'lost';
  dress('inbox', star?.gear ? { ...wornSet(S), set: wornSet(S).id } : star, mood === 'reveal' ? 'sealed' : outcome);
  if (mood === 'reveal') later(800, () => dress('inbox', star, outcome));
  const sheet = (how) => { const open = !star.parcel && !isShut(star); return stage(star.cap, { id: star.id, mood: cx(how, open && !star.won && 'lost'), verdict: open && star.status !== 'lapsed' && (star.won ? 'W' : 'L'), ...invoice(star, sealed, next), ...(busy && !star.parcel && { actions: key(open ? 'Open the next one' : 'Open the result', null, { id: 'open', accent: true, disabled: true }) }) }); };
  const top = star?.letter ? trades.letterPage(star) : star?.keyset ? sets.letterPage(star) : star?.gear ? gear.letterPage(star) : star ? sheet(mood)
    : stage(null, { id: 'none', name: 'No mail', label: h('p', {}, 'You sat this week\'s raffles out.') });
  // Short of money, you can sell caps from the same place as the results.
  const pickRow = (selling) => () => { ui.selling = selling; draw(); };
  const cornered = short && (S.caps.length > 0 || S.keysets?.length > 0 || S.owned.some((g) => !G.onlyBoard(S, g.id))), title = cornered ? h('div', { class: 'keys' }, key(wide() ? 'Sell something to cover it' : 'Sell to cover it', pickRow(true), { id: 'row-sell', mini: true, pressed: ui.selling }), key('Results', pickRow(false), { id: 'row-mail', mini: true, pressed: !ui.selling })) : 'This week\'s results';
  const row = cornered && ui.selling
    ? strip('dump', title, [...S.caps.map((c) => () => ownCard(c, `Sell $${G.dumpPrice(c)}`, () => act(() => G.dump(S, c.uid), `Sold ${c.name} for $${G.dumpPrice(c)}.`), { id: `dump${c.uid}` })), ...desk.sellCards(), ...sets.sellCards()], { note: `In a hurry you get ${pct(RULES.dump)} of what a thing is worth.` })
    : strip('mail', title, items.map((d) => () => (d.letter ? trades.letterCard : d.keyset ? sets.letterCard : d.gear ? gear.letterCard : mailCard)(d, d === star)), busy ? { star: items.findIndex((d) => d.id === ui.stamps[0]), starred: {} } : { star: items.indexOf(star), starred: star?.id });      // the row stays with the stamps
  if (busy) stampNext(star, sheet, 420);
  const dock = busy ? [h('p', {}, 'Opening them all.'), key('Skip', () => { sumUp(); draw(); }, { id: 'all' })] : sealed ? [h('p', {}, `${plural(sealed, 'raffle result')} still sealed.`), sealed > 1 ? key('Open them all', () => act(openAll), { id: 'all' })
    : !draws.includes(star) && !star.parcel && key('Open it', () => act(openOne), { id: 'all', accent: true })]      // a letter or a parcel is on the mat
    : due > 0 ? [h('p', { class: short ? 'bad' : '' }, 'You owe ', cash(due), ' and have ', cash(S.cash), short ? `. You're $${due - S.cash} short.` : ''),
      short && h('p', { class: 'soft' }, 'Walking away costs 2 Rep.'),
      !short && owed.length > 1 && draws.includes(star) && key(owed.length === 2 ? 'Pay both' : `Pay all ${owed.length}`, () => act(() => { const ok = owed.every((d) => G.pay(S, d.id)); if (ok) { ui.pick = star.id; roll(8, 0.05); react('enter'); } return ok; }), { id: 'payall', accent: true }),
      !(short && G.canBorrow(S)) && next && !draws.includes(star) && key('See the invoice', () => { ui.pick = next.id; draw(); }, { id: 'due', accent: true }),      // a letter or a parcel is on the mat
      short && G.canBorrow(S) && key(`Borrow $${RULES.loan}, repay $${RULES.loanDue}`, () => act(() => G.borrow(S), `Borrowed $${RULES.loan}. $${RULES.loanDue} comes out of your next payday.`), { id: 'borrow', title: 'Comes out of your next payday' })]
      : [h('p', {}, draws.length ? `${plural(G.invoices(S).length, 'win')} from ${plural(draws.length, 'raffle')} this week.` : 'Nothing to pay for.'),
        key('Go to the market', () => act(() => { ui.pick = null; ui.selling = true; return G.finishMail(S); }), { id: 'go', accent: true })];
  ui.reveal = null;
  return { title: 'Mail Day', dock,
    page: browser([{ id: 'inbox', name: 'Mail Day', here: true, count: sealed, tagline: sealed ? `${plural(sealed, 'result')} to open` : 'Nothing left to open' }], `mail day / week ${S.week} / ${star ? (star.keyset ?? star.gear ?? star.cap).name.toLowerCase() : 'empty'}`, top, row) };
}

const ownCard = (cap, label, onclick, props, warning) => h('div', { class: 'tile own' },
  h('span', { class: 'shot', title: `${cap.name}, ${made(cap)}` }, picture(cap, frame.thumb), badge(cap), warning && h('span', { class: 'flag bad' }, warning)), h('span', { class: 'tile-name' }, nameOf(cap)), key(label, onclick, { ...props, mini: true }));

// --- market --------------------------------------------------------------------------------------------

// Invented people. Real makers never appear as sellers.
const SELLERS = ['thockdoc', 'lubedfilms', 'springswap', 'gasketgus', 'tapemodtess', 'stabrattle', 'deskmatdana', 'numpadless', 'plateforkpat', 'endgameagain', 'coiledcable', 'typingtestted'];
const sellerOf = (cap) => SELLERS[cap.uid % SELLERS.length];

/** A seller's photo: the cap on their mat, with a dated note to prove they have it. */
const photo = (cap, who, css) => h('div', { class: 'photo' }, picture(cap, css), badge(cap), who && h('span', { class: 'note' }, who, h('br'), `week ${S.week}`));

function drawMarket() {
  const t = S.market.trade, mine = t && (t.gave ?? G.capById(S, t.give)), flex = G.scoreBoard(S).flex, goal = G.target(S);
  const about = (cap, more) => [h('h3', {}, nameOf(cap)), h('p', {}, made(cap)), h('p', { class: 'traits' }, colour(cap), presenceBeside(cap, more), more, ((f) => f?.none && h('span', { class: 'bad' }, f.none))(fitOf(cap, layoutOf(S))), S.caps.some((c) => c.sculpt === cap.sculpt && c.uid !== cap.uid) && h('span', { class: 'good' }, 'You own one'))];
  const { listings, keysets = [] } = S.market, open = listings.filter((l) => !l.sold).length, setting = ui.site === 'keysets', forSale = keysets.filter((l) => !l.sold).length;
  const site = [REDDIT, DISCORD, GEAR].find((s) => s.id === ui.site);
  dress(site?.id ?? 'swapmeet', site === GEAR ? { ...wornSet(S), set: wornSet(S).id } : null);
  const sale = () => (listings.length ? h('section', { class: 'listings', 'aria-label': 'For sale' }, listings.map((l) => h('article', { class: cx('listing', l.sold && 'sold') },
    photo(l.cap, sellerOf(l.cap), wide() ? 144 : 76), h('div', { class: 'about' }, about(l.cap, !l.sold && adds(l.cap))), h('div', { class: 'buy' }, h('p', { class: 'price' }, cash(l.price)),
      l.sold ? h('p', { class: 'good' }, bought(S)) : key('Buy', () => act(() => { const ok = G.buyListing(S, l.id); if (ok) { roll(4); react('yes', '+'); } return ok; }, () => paid(S, l.cap.name)), { id: `buy${l.id}`, accent: true, disabled: S.cash < l.price, title: Comes(S) })))))
    : stage(null, { id: 'none', name: 'No listings', label: h('p', {}, S.news ? `${S.news.title}. No listings and no trades this week.` : 'Nobody is selling this week.') }));
  const side = (title, cap, who, more) => h('div', { class: 'side-of' }, photo(cap, who, wide() ? 176 : 76), h('div', { class: 'about' }, h('p', { class: 'soft' }, title), about(cap, more)));
  const trade = () => h('section', { class: 'trade', 'aria-label': 'Trade offer' }, h('h2', {}, t.done ? 'You traded' : `${sellerOf(t.cap)} wants to trade`),
    side(!t.done ? 'They have' : isPosted(t.cap) ? Comes(S) : 'You got', t.cap, sellerOf(t.cap), !t.done && adds(t.cap, t.give)), side(t.done ? 'You gave' : 'They want', mine, 'you', !t.done && costs(mine.uid)),
    !t.done && key('Accept, Rep +1', () => act(() => { const ok = G.acceptTrade(S); if (ok) { roll(4); react('yes', '+'); } return ok; }, swapped(S, t.cap.name)), { id: 'trade', accent: true, title: Swaps(S) }));
  const other = site && { [REDDIT.id]: trades.reddit, [DISCORD.id]: () => trades.discord(t && mine && trade, t?.done ? 0 : 1), [GEAR.id]: gear.page }[site.id]();
  const row = setting ? strip('ownsets', 'Your keysets', sets.sellCards(), { note: S.keysets?.length ? `You get ${pct(G.saleShare(S))} of what a set is worth.` : 'You only have the keys that came with your keyboard.' }) : strip('own', 'Your caps', S.caps.map((c) => () => {
    const flip = G.isFlip(S, c), price = G.salePrice(S, c);
    return ownCard(c, `${flip ? 'Flip' : 'Sell'} $${price}`, () => act(() => { const ok = G.sell(S, c.uid); if (ok) react(flip ? 'sly' : 'enter'); return ok; }, `Sold ${c.name} for $${price}.${flip ? ' Rep down 1.' : ''}`),
      { id: `sell${c.uid}`, title: G.flipBans(S, c) ? `Costs 1 Rep, and ${G.makerOf(c)} will stop selling to you` : flip ? 'Costs 1 Rep' : undefined }, G.flipBans(S, c) && 'Gets you banned');
  }), { note: S.caps.length ? [`You get ${pct(G.saleShare(S))} of what a cap is worth. `, h('span', { title: `More as your Rep grows. A maker who catches you flipping twice stops selling to you.` }, `Selling a raffle win within ${RULES.flipWeeks} weeks is a flip, and costs 1 Rep.`)] : 'You don\'t own any caps.' });
  const skin = 'swapmeet', left = (list) => (list ?? []).filter((l) => !l.sold && !l.gone).length, tabs = [{ id: 'sale', skin, name: 'Swapmeet', here: !site && !setting, count: open, tagline: 'Collector to collector' },
    { id: 'keysets', skin, name: 'Keysets', here: setting, count: forSale, tagline: 'Second-hand sets' },
    { ...REDDIT, here: site === REDDIT, nav: other?.nav, count: left(S.market.posts) + desk.left('reddit') + gear.cases.left('reddit') }, { ...DISCORD, here: site === DISCORD, count: left(S.market.chat) + desk.left('discord') + gear.cases.left('discord') + (t && mine && !t.done ? 1 : 0) }, { ...GEAR, here: site === GEAR }];
  const words = [h('p', {}, `The ${G.isLast(S) ? 'convention' : 'meetup'} hopes for `, h('b', { class: 'num' }, goal), ' Clout. Your board has ', h('b', { class: `num ${flex >= goal ? 'good' : 'bad'}` }, flex)),
    h('p', { class: 'soft' }, isShow(S) ? HINT[wide() ? 0 : 1] : early(S) ? 'What you get is at the counter tonight.' : comingSpecial(S) ? VENUES[comingSpecial(S)].soon[wide() ? 0 : 1] : 'What you get comes next Mail Day.')];      // one above the other on a phone
  return { title: 'Market', page: browser(tabs, other ? `${site.name.toLowerCase()} / ${other.path}` : `swapmeet / week ${S.week} / ${setting ? 'keysets' : open ? `${open} for sale` : 'nothing for sale'}`, other ? other.top : setting ? sets.listings(sellerOf) : sale(), other ? other.row : row),
    dock: [...(wide() ? words : [h('div', {}, words)]),
      key('Go to the meetup', () => act(() => G.goToMeetup(S)), { id: 'go', accent: true })] };
}

// --- the whole keyboard -----------------------------------------------------------------------------------

const zoneOf = (slot) => seatOf(layoutOf(S), slot).zone;

/**
 * Every key of a keyboard, as big as it fits in `width`, in its case, which is that of a real one if it is one. boards.js says where they are.
 * It is the one in use unless `own` is somebody else's. With `onpick(cap)` its artisans can be pressed.
 * `one` is the size of a key. Small ones are drawn in half as many pixels. `seat(cap, slot, one)` makes what goes in each
 * place for artisans, filled or not, instead.
 */
function wholeBoard(own = S, { width = 1024, one, onpick, picked, seat } = {}) {
  const layout = layoutOf(own), { w, h: high, keys } = layout, px = (v) => `${v * one}px`;
  // A real one has borders of its own, in millimetres.
  const rig = rigOf(own), rim = rig?.works.rim?.map((mm) => mm / 19.05);
  one ??= Math.min(64, Math.floor(width / (w + (rim ? 2 * rim[0] : 0)) / 2) * 2);
  const unit = one < 24 ? 1 : 2, art = 16 * unit;
  // The picture goes on past the keys to the edge of the case, for what a real one has on its border.
  const edge = rim ? edgesOf(layout, rig.works, art) : { left: 0, right: 0, top: 0, bottom: 0 }, across = w * art + edge.left + edge.right, down = Math.ceil(high * art) + edge.top + edge.bottom;
  const c = h('canvas', { width: across, height: down, 'aria-hidden': 'true', style: { width: px(across / art), height: px(down / art), left: px(-edge.left / art), top: px(-edge.top / art) } }), ctx = c.getContext('2d'), worn = wornSet(own);
  ctx.translate(edge.left, edge.top);
  if (rig) paintCase(ctx, layout, rig.works, art);
  // Where the cats have had a cap there is only the switch.
  for (const k of keys) if (own.gap === undefined || k.slot !== own.gap) drawSetKey(ctx, k.x * art, k.y * art, k.w * 16, 16, factsOf(worn), k.kind, { legend: k.legend, right: k.right, unit, shine: worn.shine }); else bareSwitch(ctx, k.x * art, k.y * art, k.w * art, art);
  if (rig) paintCase(ctx, layout, rig.works, art, true);
  const caps = keys.map(({ slot, x, y, w: u }) => {
    const cap = slot !== undefined && own.board[slot] && G.capById(own, own.board[slot]);
    if (seat && slot !== undefined) { const place = seat(cap || null, slot, one); if (place) Object.assign(place.style, { left: px(x), top: px(y), width: px(u), height: px(1) }); return place; }
    return cap && h(onpick ? 'button' : 'span', { class: 'spot', 'data-zone': seatOf(layout, slot).zone, 'data-uid': cap.uid, title: `${cap.name}, ${made(cap)}`, ...(onpick && { 'data-key': `cap${cap.uid}`, 'aria-label': `${cap.name}, ${made(cap)}`, 'aria-pressed': String(cap.uid === picked), onclick: () => onpick(cap) }), style: { left: px(x), top: px(y), width: px(u), height: px(1), '--i': slot } }, seated(cap, one));
  });
  return h('div', { class: 'case', style: rig && { '--alpha': rig.shell, padding: [rim[1], rim[0], rim[2], rim[0]].map(px).join(' ') } }, h('div', { class: 'plate', style: { width: px(w), height: px(high) } }, c, caps));
}

/** What to say of the caps in a zone. Those on the other keys make no sets. */
const zoneAbout = (z, short) => (z.id === 'rest' ? `${pct(RULES.elsewhere)} ${short ? 'each' : 'of their Presence'}` : z.set ? `${z.set} ×${z.mult}` : '');

const zoneCells = () => h('div', { class: 'tally' }, ((k) => h('div', { 'data-zone': 'keyset' }, h('span', {}, k.name), h('b', { class: 'num' }, k.flex), h('span', { class: 'soft' }, k.about)))(sets.line()), G.scoreBoard(S).zones.filter((z) => !['big', 'rest'].includes(z.id) || z.flex).map((z) => h('div', { 'data-zone': z.id }, h('span', {}, z.name), h('b', { class: 'num' }, z.flex), h('span', { class: 'soft' }, zoneAbout(z, !wide()) || (z.flex ? 'No bonus' : 'Empty')))),
  ((k) => k && h('div', { 'data-zone': 'kept' }, h('span', {}, k.name), h('b', { class: 'num' }, k.flex), (wide() && gear.shown()) || h('span', { class: 'soft' }, k.about)))(gear.line()),
  ((k) => k && h('div', { 'data-zone': 'desk' }, h('span', {}, k.name), h('b', { class: 'num' }, k.flex), h('span', { class: 'soft' }, wide() ? k.about : k.short)))(desk.line()));

// --- meetup and the end ------------------------------------------------------------------------------------

const hall = hallScreens({ get S() { return S; }, h, key, cx, wide, picture, badge, nameOf, made, ui, thock, look: playerLook, over: (kind, how = kind === 'dusk' ? aside() : {}) => go(kind, how.from ? () => { draw(); $('scene').firstElementChild?.classList.add('landed'); } : draw, how), redraw: () => draw(), redrawSide: () => redrawSide(), bigSeat: (cap, slot, one) => seatButton(cap, slot, one, 'table'), turntable, wholeBoard, capFigure, misfit, colour, presence, roll, thud, save, clout, desk, sets, cases: gear.cases, board: gear.board,
  met,
  /** The money you know you have. If you passed, the prize for it is there already, but nobody has told you. */
  purse: () => (ui.before ?? S).cash,
  /** Something was bought or won without the page being drawn again. */
  kept: () => { save(); if (ui.before) ui.before = arrivedWith(); drawHud(); },
  /** What people have told you, in every season so far. It decides what they come up with next. */
  talked: { get list() { return told ??= readHeard(); }, save() { try { localStorage.setItem(TALKS, JSON.stringify(told)); } catch { /* private window: they'll tell it again */ } } } });

/** Your keyboard on the table, with whoever turned up standing behind it. */
function showOff(mood, { who, note } = {}) {
  const width = wide() ? 1052 : 390, by = enlarge(width / 2, width), people = h('canvas', { class: 'crowd', width: (width / 2) * by, height: CROWD.h * by, 'aria-hidden': 'true' });
  gather(people, { kit: kitFor(S.week), seed: `${S.seed}/${S.week}`, mood, by, arriving: S.phase === 'meetup' && !!ui.before, folk: who?.(roomFor(width / 2)) });
  // On a wide page there is room for the mat that it lies on.
  const mat = S.phase === 'meetup' && wide() && MATS[S.mat], table = mat && h('div', { class: 'set-table on-mat' }, wholeBoard(S, { width: 980 }));
  if (mat) matStyle(table, mat, [width, 460]);
  return h('div', { class: 'showing' }, people, mat ? table : wholeBoard(S, wide() ? {} : { width: 370 }), note);
}

let timers = [];
const later = (ms, f) => timers.push(setTimeout(f, ms + unseen()));

/** What you had when you got to the meetup. The verdict is in the save already, but it is not to be seen yet. */
const arrivedWith = () => ({ cash: S.cash - (S.result.passed ? G.prizeOf(S) : 0) });

/** Go home from a meetup by one of the rules, and hear what you have brought with you. */
function goHome(rule) {
  // What you got isn't put to use by itself if you had one already, so this says where to do it. Switches that don't fit your keyboard can wait.
  const idle = (got) => {
    const left = got.filter(({ set, gear }) => (set ? !S.keysets.some((k) => k.id === set.id && setsOn(S).includes(k.uid)) : gear && ![S.layout, S.mat, S.switch, S.case].includes(gear.id) && (!isSwitch(gear.id) || goesIn(S.layout, gear.id))));
    // With more than one thing in the bag, "it" could be any of them.
    const it = got.length > 1 && left.length === 1 ? (left[0].set ? factsOf(left[0].set) : gearFacts(left[0].gear.id)).name : left.length > 1 || isSwitch(left[0]?.gear?.id) ? 'them' : 'it';
    return left.length ? ` To use ${it}, open your board's Loadout page.` : '';
  };
  const bag = bagOf(S), dealt = [...gotTonight(S), ...(S.event?.shelf ?? []).filter((p) => p.sold)], won = haul(S.door, (p) => !p.given || !p.cap || G.capById(S, p.cap.uid)), cast = S.tables?.gone.includes(S.poured?.uid) || (S.poured?.out && !G.capById(S, S.poured.uid)) ? null : S.poured, thanks = G.thanksFor(S), found = G.eventHaul(S);
  collection.mine();
  act(rule, () => {
    const got = [bag && `${bag} from the tables`, cast && `${cast.name} from the casting bench`, ...found, thanks, won && `${won} from the raffle`].filter(Boolean);
    return got.length ? `You took home ${got.join(', and ')}.${idle(dealt)}` : '';
  });
}

function drawMeetup(fresh) {
  const { flex, target, passed } = S.result, judging = ui.hall === 'judge';
  const next = () => key(!G.isLast(S) ? `Start week ${S.week + 1}` : S.ended ? 'See how the season went' : 'Stay until they close', () => goHome(() => G.nextWeek(S)), { id: 'go', accent: true });
  if (fresh) ui.hall = null;                               // the evening doesn't start over because you opened the menu or loaded the page again
  if (!ui.hall && !S.result.told) ui.hall = 'before';      // and until you have shown your board, you are still looking round
  if (['before', 'adjust'].includes(ui.hall)) ui.before = arrivedWith();
  if (ui.hall === 'adjust') return { scene: [hall.setUp()] };
  if (['before', 'after'].includes(ui.hall)) return { scene: [hall.draw(next)] };
  ui.hall = null;
  if (!S.result.told) { S.result.told = true; remember(S); save(); }      // from here on the prize is yours to spend
  hushMusic(judging && !still());                          // nobody should miss the verdict
  if (judging && !still()) ui.before = arrivedWith();
  const total = h('b', { class: 'num' }, flex), scene = h('section', { class: cx('meetup', passed ? 'passed' : 'failed') }), talk = remarks.tonight(scoredIn().map((z) => z.id));
  scene.append(
    h('div', { class: 'banner late' }, h('div', {}, h('h1', {}, ((how) => thisWeek(S, how, VERDICT[how])[0])(loudAt(S) > 1 ? (passed ? 'heard' : 'unheard') : passed ? 'passed' : 'failed')),
      h('p', { class: passed ? 'good' : '' }, passed ? `You won $${G.prizeOf(S)}.` : 'No prize tonight, and a good night out all the same.')),
    h('div', { class: 'keys' }, next(), key('Look around', () => { ui.hall = 'after'; go('dusk', draw, aside()); }, { id: 'look' }))),
    showOff(() => (scene.classList.contains('scoring') ? 'judge' : passed ? 'cheer' : 'easy'), { who: talk.who }),
    h('div', { class: 'total' }, total, h('span', {}, `Clout, and they hoped for ${target}`)), zoneCells());
  talk.over(scene);
  if (judging && !still()) scoreIt(scene, total, talk); else talk.goOn();
  return { scene: [scene] };
}

/** What people say about your board, see remarks.js. */
const remarks = remarksFor({ h, wide, get S() { return S; }, kit: () => kitFor(S.week), keep: !preview, busy: () => !!ui.drawer || document.body.hasAttribute('data-covered') });

/** The parts of the score, in the order that they are added up. */
function scoredIn() {
  const { zones: all, keyset, kept, desk: setup } = G.scoreBoard(S);
  return [{ id: 'keyset', flex: keyset.flex, slots: [] }, ...(S.case ? [{ id: 'kept', flex: kept.flex, slots: [] }] : []), ...(setup.flex ? [{ id: 'desk', flex: setup.flex, slots: [] }] : []), ...all.filter((z) => z.id !== 'rest' || z.flex)];
}

/** Light the board up zone by zone, Esc last, then give the verdict. People have something to say about some of it, and those take longer. Click to skip. */
function scoreIt(scene, total, talk) {
  const { flex } = S.result, zones = scoredIn();
  let sum = 0, at = 550;
  scene.classList.add('scoring');
  total.textContent = 0;
  const finish = () => {
    timers.forEach(clearTimeout);
    timers = [];
    scene.classList.remove('scoring');
    scene.onclick = null;
    total.textContent = flex;
    ui.before = null;
    drawHud();
    hushMusic(false);
    talk.goOn();
    if (S.result?.passed) { const k = kitFor(S.week); roll(8); burst(scene.querySelector('.case'), [k.alpha, k.accent, k.mod, '#ffd23f', '#3fe08a', '#35b7ff'], 190); } else roll(3);
    if (scene.isConnected && [document.body, null].includes(document.activeElement)) scene.querySelector('[data-key="go"]').focus({ preventScroll: true });
  };
  zones.forEach((z, i) => { later(at, () => {
    const from = sum;
    talk.quick(z.id);
    sum += z.flex;
    scene.querySelectorAll(`[data-zone="${z.id}"]`).forEach((el) => el.classList.add('lit'));
    if (z.flex) scene.querySelector('.crowd').dataset.lit = i + 1;          // the crowd reacts to anything that counts
    z.slots.filter((s) => S.board[s]).slice(0, 12).forEach((_, k) => thock({ at: k * 0.05, pitch: 0.76 + i * 0.14 + k * 0.05, deep: z.id === 'esc' ? 1 : 0 }));
    for (let k = 1; k <= 10; k++) later(k * 32, () => { total.textContent = Math.round(from + (z.flex * k) / 10); });
  }); at += 650 + talk.pause(z.id); });
  later(at + 250, finish);
  scene.onclick = finish;
}

/** A new game, which begins with the story. */
function restart(seed) {
  if (S.result?.told) collection.mine();                     // the last verdict counts, also when you leave straight after it
  S = G.newSeason(seed);
  closing.leave();
  opening.begin();
  begun = true;
  ui.cover = ui.card = false;
  ui.held = ui.pick = ui.stamp = ui.spin = ui.reveal = onBoard = null;       // ids start again too
  ui.stamps = [];
  ui.site = 'capfeed';
  ui.turned = {};
  ui.write = null;
  for (const k of Object.keys(last)) delete last[k];
  history.replaceState(null, '', location.pathname);
  save();
  say();
  go('dusk', draw, { even: true, times: paced(900, 1300) });
}

/** Forget the season and the collection, and open the game as it is without them. Your look and the options are not progress, so they stay. */
function forget() {
  collection.forget();
  told = null;
  try { localStorage.removeItem(SAVE); localStorage.removeItem(TALKS); localStorage.removeItem(REMARKS); } catch { /* nothing was saved */ }
  history.replaceState(null, '', location.pathname);
  location.reload();
}

function drawOver() {
  const s = S.stats, caps = G.capsAtHome(S), best = [...caps].sort((a, b) => b.value - a.value)[0], since = performance.now(), { flex, target } = S.result ?? { flex: G.scoreBoard(S).flex, target: G.target(S) };
  const on = (go) => () => { if (performance.now() - since > 700) go(); };     // pressing the key that brought you here twice doesn't skip this screen
  const row = (a, b) => h('tr', {}, h('td', {}, a), h('td', {}, h('b', { class: 'num' }, b)));
  return { scene: [h('section', { class: 'meetup over' },
    h('div', { class: 'banner' }, h('div', {}, h('h1', {}, S.finished ? 'What a season' : `That was season ${S.season}`),
      h('p', {}, `The convention hoped for ${target} Clout. ${S.finished ? 'You had it.' : `You were ${target - flex} short, and nobody minded.`}`)),
    h('div', { class: 'keys' }, key(`Start season ${S.season + 1}`, on(() => goHome(() => G.nextSeason(S))), { id: 'go', accent: true }), key('That last night again', on(() => slowly(() => { closing.begin(); draw(); })), { id: 'again' }))),
    showOff(() => (S.finished ? 'cheer' : 'watch'), { note: h('span', { class: 'note' }, `Season ${S.season}`, h('br'), `week ${S.week}`) }),
    h('div', { class: 'total' }, h('b', { class: 'num' }, flex), h('span', {}, 'Clout at the convention')),
    h('div', { class: 'after' },
      best && h('div', { class: 'side-of' }, wide() && photo(best, null, 144), h('div', { class: 'about' }, h('p', { class: 'soft' }, `Your best cap${wide() ? '' : `, worth $${best.value}`}`), h('h3', { title: best.name }, nameOf(best)), h('p', {}, made(best)), wide() && h('p', { class: 'soft' }, `Worth $${best.value}`))),
      h('table', { class: 'zones' }, h('tbody', {}, row('Meetups with enough Clout', `${s.passed}/${S.week}`), row('Raffles entered', s.entered), row('Raffles won', s.won), wide() && row('Won at the meetups', s.prizes ?? 0),
        wide() && row('Keycaps you own', caps.length), row('New in your collection', collection.thisSeason()), wide() && row('People you know by now', G.peopleMet(S).length)))))] };
}

// --- your keyboard --------------------------------------------------------------------------------------------

let landed = new Set(), onBoard = null; // caps that have just taken a slot, and where every cap was before

/** Note which caps moved since the last drawing, so that they can drop into place. */
function noteLandings() {
  const now = new Map(S.board.map((uid, slot) => [uid, `${S.seed}/${slot}`]).filter(([uid]) => uid));
  landed = new Set(onBoard ? [...now].filter(([uid, at]) => onBoard.get(uid) !== at).map(([uid]) => uid) : []);
  onBoard = now;
  if (!calm()) [...landed].slice(0, 6).forEach((_, i) => thock({ at: 0.24 + i * 0.05, gain: 0.7, pitch: 0.95 + i * 0.05 }));
}

/** A key from the set on your keyboard. */
const stockKey = ({ kind, legend, w, right }) => { const own = wornSet(S); return setKey(factsOf(own), kind, legend, w, own.shine, w, right); };

/** What a button for a cap, or for a place that can hold one, says and does. */
function sayCap(cap, slot) {
  const seat = slot === undefined ? '' : seatOf(layoutOf(S), slot).name, label = cap ? `${cap.name}, ${made(cap)}` : `Empty ${seat} ${zoneOf(slot) === 'rest' ? 'key' : 'slot'}`;
  return { title: label, 'aria-label': cap && seat ? `${seat}: ${label}` : label, 'aria-pressed': String(!!cap && cap.uid === ui.held), onclick: () => lift(cap, slot) };
}

/** A spare cap. */
const spareButton = (cap) => h('button', { class: 'slot full', 'data-key': `shelf${cap.uid}`, ...sayCap(cap) }, picture(cap, frame.slot, 64));

/** Does the cap in your hand go there? */
const takes = (slot) => !!ui.held && goesOn(sizeOfCap(G.capById(S, ui.held)), layoutOf(S).seats[slot]);

/**
 * A place on your keyboard. The key that belongs there is part of the picture of the keyboard, so an empty one shows through. A key
 * outside the zones is only a place while there is a cap on it or one for it in your hand. Pressed at other times, it picks the keyboard up.
 */
const seatButton = (cap, slot, size, at = 'slot') => (cap || takes(slot) || zoneOf(slot) !== 'rest') && h('button', { class: cx('spot', 'seat', cap && 'full', landed.has(cap?.uid) && 'land', takes(slot) && 'aim'), 'data-zone': zoneOf(slot), 'data-key': `${at}${slot}`, ...sayCap(cap, slot) },
  cap && (cap.uid === ui.held ? picture(cap, size * 2) : seated(cap, size)));      // picked up, it is on show again, so it goes back to its angle

/** How many of the other keys there is room for at once. */
const PLACES = 18;

/** The same place, large enough for a finger. A phone shows these while you hold a cap. */
const placeButton = (slot) => {
  const cap = S.board[slot] && G.capById(S, S.board[slot]), size = 52, key = layoutOf(S).seats[slot];
  return h('button', { class: cx('slot', cap && 'full', 'aim'), 'data-key': `to${slot}`, ...sayCap(cap || null, slot), style: { width: `${key.w * size}px` } }, stockKey({ ...key, legend: seatOf(layoutOf(S), slot).mark }), cap && (cap.uid === ui.held ? picture(cap, size * 1.5) : seated(cap, size)));
};

/** Put the focus on a place of your board, or on a spare cap, before the key that has it goes away. */
const focusOn = (id) => $('side').querySelector(`[data-key="${id}"]`)?.focus({ preventScroll: true });

function lift(cap, slot) {
  if (ui.held && slot !== undefined && !cap && !takes(slot)) {
    const size = sizeOfCap(G.capById(S, ui.held)), { u } = size, { w } = layoutOf(S).seats[slot];
    thud();
    return say(!stemFits(size, layoutOf(S)) ? 'This cap has a Topre stem. It only goes on a Topre keyboard.' : `That key is ${w}u wide, and this cap is ${u}u.`);
  }
  if (ui.held && slot !== undefined && cap?.uid !== ui.held && takes(slot)) {
    const uid = ui.held;
    ui.held = null;
    focusOn(`slot${slot}`);
    act(() => G.place(S, uid, slot));
  } else { ui.held = cap && cap.uid !== ui.held ? cap.uid : null; ui.turned.where = 0; redrawSide(); }
}

/**
 * Your whole keyboard as it is on your desk. Press a cap on it and then a place to move it there. Drag the
 * keyboard, or press it anywhere else, and it comes up off the page to be turned round and looked at.
 */
function myBoard() {
  const layout = layoutOf(S), worn = wornSet(S), flat = wholeBoard(S, { width: wide() ? 424 : 374, seat: seatButton });
  let finger = false;
  flat.addEventListener('pointerdown', (e) => { finger = e.pointerType === 'touch'; });
  // The places are small for a fingertip. One that comes down just beside a place was meant for it.
  flat.addEventListener('click', (e) => {
    const near = finger && !e.target.closest('.seat') && spotUnder(flat, e, true);
    if (near) { e.stopImmediatePropagation(); near.click(); }
  });
  return pickup(flat, { onkey: tapOn(SWITCHES[switchesIn(S)]), set: factsOf(worn), shine: worn.shine, layout, works: rigOf(S)?.works ?? stockWorks(layout), caps: G.seatedOn(S), about: (uid) => capFigure(G.capById(S, uid)),
    leave(e) {
      if (e.target.closest('.seat')) return true;
      if (!ui.held) return false;
      ui.held = null;                   // beside the places, it only puts the cap down
      redrawSide();
      return true;
    },
    onmove: (up) => react(up ? 'hold' : 'putDown') });
}

/** Pick your keyboard up from wherever you are. On a phone, that turns to it first. */
function raise() {
  if (ui.held) ui.held = null;
  if (!wide() && ui.panel !== 'side') { ui.panel = 'side'; draw(); } else redrawSide();
  $('side').querySelector('.case').lift();
}

/** This season's makers, and whether each still sells you anything. */
function sellers() {
  const open = new Map();
  for (const id of S.makers) open.set(makerName(id), !S.banned.some((b) => makerName(b) === makerName(id)));
  return [...open];
}

/** Are you setting up your table at a meetup? Then the drawer stays open, because there is nothing under it. */
const settingUp = () => S.phase === 'meetup' && ui.hall === 'adjust';

/** On a phone, every place for the cap in your hand: those in the zones first, and the other keys on the pages after that. */
function whereTo() {
  const all = S.board.map((_, slot) => slot).filter(takes), zoned = all.filter((slot) => zoneOf(slot) !== 'rest'), others = all.filter((slot) => zoneOf(slot) === 'rest');
  const sheets = [zoned, ...Array.from({ length: Math.ceil(others.length / PLACES) }, (_, i) => others.slice(i * PLACES, (i + 1) * PLACES))].filter((s) => s.length), at = Math.min(ui.turned.where ?? 0, sheets.length - 1), outside = sheets[at] !== zoned;
  return h('section', { class: 'drawer seating', 'aria-label': 'Where to put it' },
    h('div', { class: 'heading' }, h('h3', {}, all.length && outside ? 'Outside the zones' : 'Where does it go?'), leaf('where', at, sheets.length, (n) => { ui.turned.where = n; redrawSide(); })),
    all.length > 0 && outside && h('p', { class: 'soft' }, `A cap here counts for ${pct(RULES.elsewhere)} of its Presence.`),
    h('div', { class: 'placing' }, all.length ? sheets[at].map(placeButton) : h('p', { class: 'soft' }, 'No key on this keyboard is as wide as this cap. Keep it for another one, or sell it.')));
}

/** What is open above your board: spare caps and zones, how boards score, or who is selling. */
function drawer(open, zones, spare) {
  const show = (name) => () => { ui.drawer = name; redrawSide(); }, line = (a, b, c) => h('tr', {}, h('td', {}, a), c !== undefined && h('td', { class: 'soft' }, c), h('td', {}, h('b', { class: 'num' }, b)));
  const table = (rows, two) => h('table', { class: cx('zones', two && 'two') }, h('tbody', {}, rows));
  const parts = [sets.line(), gear.line(), desk.line()].filter(Boolean), shown = zones.filter((z) => z.id !== 'rest' || z.flex), two = !wide() && shown.length + parts.length > 7;      // on a phone, a long list goes in two columns
  const counts = [...shown.map((z) => [z.name, z.flex, two ? (z.mult > 1 || z.id === 'rest' ? `×${z.mult}` : '') : zoneAbout(z, true)]), ...parts.map((k) => [k.name, k.flex, two ? '' : k.about])];
  // The more there is that counts, the less room there is for the spare ones below it.
  const per = wide() && counts.length > 7 ? frame.spares / 2 : frame.spares, pages = Math.max(1, Math.ceil(spare.length / per)), at = Math.min(ui.turned.spare ?? 0, pages - 1);
  // A phone has no room for both, and with a cap in your hand you want the places.
  if (!wide() && ui.held) return whereTo();
  // It slides in when it opens, and not each time that something in it changes.
  return h('section', { class: cx('drawer', !$('side').querySelector('.drawer') && 'opening'), 'aria-label': 'About your board' },
    h('div', { class: 'keys' }, [['board', 'Zones'], ['loadout', 'Loadout'], ['case', 'Case'], ['scoring', 'Scoring'], !settingUp() && ['makers', 'Makers']].filter(Boolean).map(([id, name]) => key(name, show(id), { id: `drawer-${id}`, mini: true, pressed: open === id })), wide() && !settingUp() && key('Close', show(null), { id: 'drawer', mini: true })),
    open === 'loadout' && loadout.drawer(),
    open === 'case' && gear.drawer(),
    open === 'board' && [table(counts.map((c) => line(...c)), two),
      h('div', { class: 'heading' }, h('h3', {}, spare.length ? 'Not on the board' : 'Every cap you own is on the board'), leaf('spare', at, pages, (n) => { ui.turned.spare = n; redrawSide(); })),
      spare.length ? h('div', { class: 'shelf' }, spare.slice(at * per, (at + 1) * per).map(spareButton)) : h('p', { class: 'soft' }, 'Click a cap, then a key, to move it there.')],
    open === 'scoring' && [h('p', {}, wide() ? 'Each zone adds up the Presence of its caps, then multiplies it by its best set.' : 'Each zone adds up the Presence of its caps, times its best set.', layoutOf(S).boost > 1 || !wide() ? '' : ` A cap you won has ${pct(RULES.won)} extra.`, ' A cap only fits a key of its own width, and shows 25% less on the wrong row.'),
      table([...(wide() ? [['Two of a sculpt', '×1.5'], ['Three of a sculpt', '×2'], ['Zone full, all one colour', '×2'], ['Zone full, all one sculpt', '×3']] : [['Two or three of a sculpt', '×1.5, ×2'], ['Zone full, all one colour or sculpt', '×2, ×3']]), ['Both at once', '×5'], ['Esc, always', '×2'], ['Three big keys that match', '×3'], ['Outside the zones, always', `×${RULES.elsewhere}`], ...(layoutOf(S).boost > 1 ? [[`Every zone, on a ${layoutOf(S).name}`, `×${layoutOf(S).boost}`]] : [])].map(([a, b]) => line(a, b))), sets.scoring()],
    open === 'makers' && [h('p', {}, 'Selling caps this season. Walk away from an invoice and that maker stops selling to you.'),
      h('ul', { class: 'makers' }, sellers().map(([name, still]) => h('li', { class: still ? '' : 'soft' }, h(still ? 'span' : 's', {}, name), !still && ' won\'t sell to you'))), desk.vouched()]);
}

function drawSide() {
  const { zones, flex } = G.scoreBoard(S), goal = G.target(S), spare = G.shelf(S), cap = ui.held && G.capById(S, ui.held);
  const open = ui.drawer ?? (wide() && !settingUp() ? null : 'board');
  noteLandings();
  const score = h('b', { class: 'num' }), bar = h('i', { class: flex >= goal ? 'met' : '', style: { width: pct(Math.min(1, flex / goal)) } });
  const was = last.flex, wasFull = last.full;
  last.flex = flex;
  last.full = pct(Math.min(1, flex / goal));
  count(score, was, flex);
  queueMicrotask(() => glide(bar, 'width', wasFull, last.full, 420));
  $('side').replaceChildren(...[
    open && drawer(open, zones, spare),
    // While you hold a cap, what it is takes the place of the keys, so that its whole name fits.
    h('div', { class: cx('goal', cap && 'holding') }, score, cap ? h('p', {}, h('b', {}, cap.name), ' ', h('span', { class: 'soft' }, `${made(cap)}.`), ' ', h('span', {}, `${presenceText(cap)}, worth $${cap.value}. ${((f) => (f && !(f.good && f.u === 1) ? f.text : 'Pick a key.'))(fitOf(cap, layoutOf(S)))}`))
      : h('p', {}, h('b', {}, 'Clout on your board'), h('span', { class: flex >= goal ? 'good' : 'soft' }, `${flex >= goal && flex < 1000 ? 'Enough. ' : ''}They hope for ${goal}`))),
    h('div', { class: 'meter' }, bar),
    myBoard(),
    h('div', { class: 'keys' }, cap ? [
      S.board.includes(cap.uid) && key('Take it off', () => { const at = S.board.indexOf(cap.uid); act(() => { ui.held = null; focusOn(`slot${at}`); return G.takeOff(S, cap.uid); }, `${cap.name} is with your spares.`); if (zoneOf(at) === 'rest') focusOn('arrange'); }, { id: 'off', mini: true }),
      key('Put it back', () => { const at = S.board.indexOf(cap.uid); ui.held = null; if (at >= 0) focusOn(`slot${at}`); redrawSide(); if (at < 0) focusOn(`shelf${cap.uid}`); }, { id: 'back', mini: true })] : [
      key('Pick it up', raise, { id: 'raise', mini: true, title: 'Or drag the keyboard' }),
      key('Auto-arrange', () => act(() => G.arrange(S), () => `Your board has ${G.scoreBoard(S).flex} Clout.`), { id: 'arrange', mini: true, disabled: !S.caps.length }),
      wide() && !settingUp() && [key('Loadout', () => { ui.drawer = open === 'loadout' ? null : 'loadout'; redrawSide(); }, { id: 'loadout', mini: true, pressed: open === 'loadout', title: 'Change your keyboard, keycaps, switches and mat' }),
        key(spare.length ? `${spare.length} spare` : 'Details', () => { ui.drawer = open && open !== 'loadout' ? null : 'board'; redrawSide(); }, { id: 'drawer', mini: true, pressed: !!open && open !== 'loadout', title: 'Your spare caps, your zones and how boards score' })]].flat()),
  ].filter(Boolean));
}

/** Only your keyboard changed, so leave the rest of the page alone. */
function redrawSide() {
  keepFocus(() => { drawSide(); drawPanels(); if (settingUp()) hall.lay(); });
  sharpen(document.querySelectorAll(FLAT));
  snugHeld();
}

/** On the tall stage, the keys that switch between the page, your board and your room. */
function drawPanels() {
  document.body.dataset.panel = ui.panel;
  const show = (panel) => () => { ui.panel = panel; draw(); };
  $('panels').replaceChildren(...(wide() ? [] : [['page', 'Browser'], ['side', `Board ${G.scoreBoard(S).flex}/${G.target(S)}`], ['room', 'Room']].map(([id, name]) => key(name, show(id), { id: `panel-${id}`, mini: true, pressed: ui.panel === id }))));
}

// --- draw everything ----------------------------------------------------------------------------------------------

/** Show on the player's monitor, and in their room, what is happening on the page. */
function dress(site, item, state) {
  const mail = S.phase === 'mail', cap = item?.cap;
  // Raffles close late at night, the mail comes in the morning, and people list their caps after dinner.
  const [time, clock] = { mail: [0.06, 10.1], market: [0.42, 7.6] }[S.phase] ?? [1 - S.hours / RULES.hours];
  setRoom({
    kit: kitFor(S.week), time, clock, listings: ui.site === 'keysets' ? S.market?.keysets?.map((l) => ({ keys: setKeys(factsOf(l)), sold: l.sold })) : ({ [REDDIT.id]: S.market?.posts, [DISCORD.id]: S.market?.chat }[ui.site] ?? S.market?.listings)?.map((l) => ({ ...plain(l.cap), sold: l.sold || l.gone })),
    site, cap: cap && plain(cap), keyset: item?.set && setKeys(factsOf(item)), keys: setKeys(factsOf(wornSet(S))), state, ping: !mail && S.drops.some((d) => d.private && !d.entered), worried: S.debt > 0,
    caps: [...S.caps].sort((a, b) => b.value - a.value).slice(0, 6).map(plain),
  });
}

// Pixel art drawn once, at its own size, which frame.js then enlarges. Caps are not
// on the list: they are worked out at the size they are shown at.
const FLAT = '.flat, .typed canvas, .masthead canvas, .asker canvas, .blind, .verdict, .placing .slot > canvas:first-child, .plate > canvas';

/**
 * Redrawing replaces the buttons, so hand keyboard focus back. If yours is gone because you
 * have bought or sold what it was for, it goes to the one that took its place, and never to
 * the key that ends the drops or the market. In the mail, where you may owe more than you have,
 * it goes to the row of cards when there is no other key to go to.
 */
function keepFocus(change, moved = false) {
  const was = document.activeElement, id = was?.dataset?.key, staying = !moved && ['drops', 'market'].includes(S.phase), mail = !moved && document.body.dataset.view === 'mail';
  const list = (staying ? ['.cards', '.listings', '.posts', '.messages', '#page'] : mail ? ['.cards'] : []).find((q) => was?.closest(q)), live = (q) => [...(document.querySelector(q)?.querySelectorAll('button:not(:disabled)') ?? [])];
  const at = list ? live(list).indexOf(was) : -1;
  change();
  if (!id) return;
  const beside = () => { const near = live(list).length ? live(list) : live('#page'); return near[Math.min(at, near.length - 1)]; };
  (document.querySelector(`[data-key="${id}"]:not(:disabled)`) ?? document.querySelector('[data-key="open"]:not(:disabled)') ?? (at >= 0 ? beside() : document.querySelector('[data-key="go"]') ?? (mail ? live('.strip')[0] : null)))?.focus({ preventScroll: true });
}

/** The desk mat covers the window, and its pattern centres on whatever is on show. */
function spread(kit, screen) {
  const x = !wide() || screen === 'card' || story().away() ? frame.w / 2 : ['cover', 'story'].includes(screen) ? 1100 : /meetup|over/.test(screen) ? 546 : frame.room, dpr = devicePixelRatio || 1;
  layMat($('mat'), kit, frame.left + x * frame.scale, Math.max(2, Math.round(4 * density())) / dpr);
}

/** Give this the largest of these letters that keep it within a height. */
const shrink = (el, sizes, most) => sizes.find((rem) => { el.style.fontSize = `${rem}rem`; return el.offsetHeight <= most; });

/** The cap you have picked up is named in full above your board. */
function snugHeld() {
  const held = $('side').querySelector('.holding p');
  if (held) shrink(held, [0.9, 0.84, 0.78, 0.72, 0.68, 0.64, 0.6], held.parentElement.clientHeight);
}

/**
 * A card shows the whole of a name. The picture gives up its lower edge for as many as
 * five lines (see play.css), and the few names longer than that get smaller letters. So
 * does your best cap on the end screen, whose maker comes after the name, and a name for
 * sale at the Swapmeet, on r/mechmarket or in the Discord, which has room for two lines or three.
 */
function snug() {
  const [size, most] = wide() ? [0.84, 71] : [0.8, 68];      // rem, and the height of five lines
  for (const name of $('page').querySelectorAll('.tile-name')) {
    shrink(name, [size, 0.72, 0.66, 0.6, 0.54, 0.5, 0.46], most);
    name.closest('.tile').style.setProperty('--name', `${name.offsetHeight}px`);
  }
  for (const name of $('page').querySelectorAll('.listing h3')) [wide() ? 1.1 : 0.98, 0.9, 0.82, 0.76, 0.7, 0.64, 0.58, 0.52].find((rem) => { name.style.fontSize = `${rem}rem`; return name.scrollHeight <= name.clientHeight + 1; });
  for (const name of $('page').querySelectorAll('.post .about > :is(h3, p:not(.traits))')) {
    for (let rem = parseFloat(getComputedStyle(name).fontSize) / 16; name.scrollHeight > name.clientHeight + 1 && rem > 0.52 && !name.closest('.chatter h3');) name.style.fontSize = `${rem *= 0.94}rem`;
  }
  const best = $('scene').querySelector('.after .about');
  if (best) shrink(best, wide() ? [1, 0.94, 0.88, 0.82, 0.76, 0.7] : [0.9, 0.84, 0.78, 0.72, 0.66, 0.6], wide() ? 276 : 56);
  snugHeld();
}

/** The tune that goes with a screen. Those of a season move to another key every week. */
function tuneOf(screen) {
  const id = { cover: 'title', card: 'drops', over: 'won', story: closing.on() ? 'closing' : opening.away() ? 'meetup' : 'story' }[screen] ?? screen;
  return document.body.classList.contains('filming') ? [null] : [id, id === 'title' ? 1 : S.week];
}
function music(screen = document.body.dataset.view) { playTune(...tuneOf(screen)); }

/** What there is to see: the title screen, a story, the card between weeks, or a phase of the week. */
const screenNow = () => (ui.cover ? 'cover' : story().on() ? 'story' : ui.card ? 'card' : S.phase);

let shown = '', settled = '';
function draw() {
  if (leaving()) return;                                   // what is on the screen is going, and the new scene is drawn once it has
  const views = { drops: drawDrops, mail: drawMail, market: drawMarket, meetup: drawMeetup, over: drawOver };
  if (toClose() && !ui.cover && !closing.on()) closing.begin();
  const screen = screenNow(), scenic = ['cover', 'story', 'card'].includes(screen);
  const now = `${S.seed}/${S.week}/${screen}`, moved = shown !== now, kit = kitFor(S.week);
  timers.forEach(clearTimeout);
  timers = [];
  ui.before = null;
  if (moved) { ui.panel = 'page'; ui.inside = false; ui.drawer = ui.held = null; ui.hall = null; }
  if (moved) hushVoices();
  if (S.phase === 'market') { hall.ready(); if (moved) (window.requestIdleCallback ?? setTimeout)(() => S.phase === 'market' && readyDoors(coverHow())); }
  if (begun) drawCollect(collection.mine());
  wear(kit);
  document.body.dataset.view = screen;
  hushMusic(false);
  music(screen);
  keepFocus(() => {
    // The page and the dock go beside your room and your board. A scene has the stage to itself.
    const { title, page = [], dock = [], scene = [] } = ui.cover ? drawCover() : story().on() ? story().draw() : ui.card ? drawCard() : views[S.phase](moved && shown !== ''), place = `${now}/${ui.site}`;
    $('page').replaceChildren(...[title && h('h1', { class: 'hush' }, title), ...page].filter(Boolean));
    $('dock').replaceChildren(...dock.filter(Boolean));
    $('scene').replaceChildren(...scene);
    $('page').classList.toggle('opening', settled !== place);
    settled = place;
    document.body.toggleAttribute('data-adjusting', !scenic && settingUp());
    for (const list of document.querySelectorAll('.cards, .listings')) [...list.children].forEach((el, i) => el.style.setProperty('--n', i));
    if (scenic) for (const id of ['hud', 'side', 'panels']) $(id).replaceChildren(); else { drawHud(); drawSide(); drawPanels(); if (settingUp()) hall.lay(); }
  }, moved);
  sharpen(document.querySelectorAll(FLAT));
  snug();
  spread(kit, screen);
  shown = now;
  if (moved && ui.cover) menus.settle();
}

// Every button is a keycap, so every button sounds like one.
addEventListener('pointerdown', (e) => {
  wake();
  const b = e.target.closest?.('button:not(:disabled)');
  if (b) thock({ deep: b.matches('.accent') ? 0.8 : 0, pitch: b.matches('.key') ? 1 : 1.2, gain: b.matches('.key') ? 1 : 0.6 });
}, { capture: true });
addEventListener('keydown', (e) => {
  wake();
  if (veil || (leaving() && !e.ctrlKey && !e.metaKey && !e.altKey && !/^F\d/.test(e.key))) { e.preventDefault(); e.stopImmediatePropagation(); return; }                  // it's dark, and what you see has gone already
  if (e.repeat && e.key === 'Enter' && e.target.closest?.('button, a')) { e.preventDefault(); return; }     // holding it down is still one press
  if (!['Enter', ' '].includes(e.key)) press.at = -QUICK;       // you have gone to another key yourself
  if (ui.card && !e.repeat) { endCard(); if (e.key === 'Escape') e.stopPropagation(); }      // Esc is for the card, not for the menu under it
  if (!e.repeat && ['Enter', ' '].includes(e.key) && e.target.closest?.('button:not(:disabled)')) thock({ deep: e.target.matches('.accent') ? 0.8 : 0 });
}, { capture: true });

// A double-click, or two quick presses of Enter, can land on whatever has just taken the place of
// the key you pressed: another cap to sell, or the way out of the market. So a quick second press
// only counts if it is still on the same key. Scripts can press as fast as they like.
const QUICK = 400;                    // ms
let press = { at: -QUICK };
addEventListener('click', (e) => {
  if (leaving()) { e.stopPropagation(); e.preventDefault(); if (!e.isTrusted) hurry(); return; }          // what you pressed has gone already. A script doesn't wait for the show
  if (!e.isTrusted) return;
  const b = e.target.closest?.('button, a'), what = `${S.phase}/${b ? `${b.dataset.key}/${b.textContent}` : e.target.className}`;
  const again = e.timeStamp - press.at < QUICK && (e.detail === 0 || Math.hypot(e.clientX - press.x, e.clientY - press.y) < 8);
  if (again && what !== press.what) { press.at = e.timeStamp; e.stopPropagation(); e.preventDefault(); } else press = { at: e.timeStamp, x: e.clientX, y: e.clientY, what };
}, { capture: true });

// The season may have gone on in another tab. That save is the newer one, so pick it up instead of writing over it.
document.addEventListener('visibilitychange', () => {
  if (document.hidden || preview) return;
  try { const now = localStorage.getItem(SAVE); if (now && now !== kept) location.reload(); } catch { /* nothing is saved */ }
});

// If another tab has reset everything, this one starts again too. Otherwise it would save the old season and collection once more.
addEventListener('storage', (e) => { if (e.key === SAVE && e.newValue === null) location.reload(); });

// One-of-one foil shifts as the pointer moves, like tilting it under a lamp.
addEventListener('pointermove', (e) => $('frame').style.setProperty('--tilt', `${Math.round((e.clientX / innerWidth) * 100)}%`), { passive: true });

/** Fit the stage to the window. On a phone held sideways it is very small, and the space beside it says what to do about that. */
const upright = document.body.appendChild(h('p', { class: 'upright', hidden: true }, h('span', {}, 'Turn your phone upright')));
function settle() {
  fit($('frame'));
  upright.hidden = !(frame.shape === 'tall' && frame.scale < 0.6 && innerWidth > innerHeight * 1.5);
  upright.style.width = `${frame.left}px`;
}

let resized;
$('look').onclick = () => menus.show('look');
$('collect').onclick = () => menus.show('collection');
settle();
if (preview === 'opening') opening.begin(); else if (!ui.cover) G.openBag(S);            // ?play goes past the story as well
openRoom($('diorama'), { mayLift: () => !ui.cover && !ui.card && !story().on(), lift: raise });
prepare(S.makers, artSize(frame.slot * ROOM, frame.slot * ROOM));
// The stage follows the window at once. What is on it is drawn again, sharp, when the window comes to rest.
addEventListener('resize', () => {
  const before = frame.shape;
  settle();
  clearTimeout(resized);
  const again = () => { draw(); menus.redraw(); };
  if (frame.shape !== before) again(); else resized = setTimeout(again, 150);
});
draw();
// A story comes out of the dark, and so does the title screen after one that was played by itself.
const dawn = location.hash === DAWN;
if (dawn) history.replaceState(null, '', location.pathname);
// Otherwise it only takes as long as it needs to be pleasant. Until now index.html has shown the dark and a few keys.
veil = $('boot');
if (calm()) { veil.remove(); veil = null; } else lightsUp(dawn || preview || closing.on() ? UP : READY);
if (ui.cover && due()) showFilm(true);
