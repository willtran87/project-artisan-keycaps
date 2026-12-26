// The screen for your collection, one of the menus in menus.js: everything there is to find, in the
// shadows until you have. Seen online, a thing is still half dark. Seen at a meetup, it has its colours
// and its facts. Owned, it is lit up. What counts is in collection.js, and this also keeps the record.

import { SCULPTS } from '../caps/sculpts.js';
import { COLORWAYS } from '../caps/colorways/colorways.js';
import { KEYSETS } from '../gear/keysets/keysets.js';
import { KINDS as FEELS, SWITCHES } from '../gear/switches/switches.js';
import { REALS } from '../gear/boards/realboards.js';
import { MATS, hasArt, matDots, matLine } from '../gear/mats/deskmats.js';
import { CASES } from '../gear/cases.js';
import { VENUES, weeksOf } from '../meetup/hall/venues.js';
import { RULES, targetsOf } from '../season/season.js';
import { SMALL, VIEW, drawVenue, readyVenue, venueStage } from '../meetup/hall/venueart.js';
import { TIERS, marketOf } from '../season/market.js';
import { setBoard, setClose } from '../gear/keysets/setart.js';
import { buildOf, creditOf, madeOf, suits, worthOf } from '../gear/keysets/setwords.js';
import { dealCard, drawSwitch, gearCards } from '../gear/gearcards.js';
import { sharpen } from '../ui/frame.js';
import { FIRST, LAYOUTS } from '../gear/boards/boards.js';
import { rigOf } from '../gear/boards/realboards.js';
import { facts as setFacts, wornSet } from '../season/setmarket.js';
import { closer } from '../ui/closer.js';
import { artisan, turning } from './turntables.js';
import { thock } from '../sound/sound.js';
import { KINDS, MEETUP, ONLINE, OWNED, PARTS, SAVE, STEPS, been, beaten, career, colorwaysOf, foundColorways, merge, mostOf, newThisSeason, note, onSite, onTable, read, record, stepOf, stepsOf, tally, total, whenOf, yours } from './collection.js';

const num = (n) => n.toLocaleString('en-US'), capital = (words) => words[0].toUpperCase() + words.slice(1);
/** How many there is room for, and how wide the picture on each is. */
const SHOWN = { wide: { all: 18, shot: 92, big: 236 }, tall: { all: 9, shot: 78, big: 150 } };
/** What you can turn, and how much room there is for it: on the card, and on a stage of its own. */
const TURNS = new Set(['cap', 'set', 'switch', 'board', 'case']);
const ROOM = { wide: { card: [372, 232], stage: [1304, 580] }, tall: { card: [384, 168], stage: [380, 470] } };
/** When in a season you could be at a place. */
const whenIs = (id) => { const [from, to] = weeksOf(id); return from === to ? `Week ${from}` : `Week ${from}${to - from > 1 ? ' to' : ' or'} ${to}`; };
/** Where to look for one that you have never seen. */
const HINTS = {
  cap: 'It could be in a raffle, for sale, or on somebody\'s keyboard. Every season has other makers.',
  set: 'Setlist sells new ones and Swapmeet has used ones. People wear them to meetups.',
  switch: 'Try the switch tester at a meetup. Bags of them are sold online, and every keyboard has some in it.',
  board: 'Deskworks, r/mechmarket and Discord have a few every week. People bring theirs to meetups.',
  mat: 'Deskworks, r/mechmarket and Discord have a few every week. There\'s one under every keyboard at a meetup.',
  case: (id) => (CASES[id].stock ? 'This one is still made, and Deskworks sells it. Used ones turn up as well.' : 'It\'s sold out, so look for a used one on r/mechmarket, on Discord or at a meetup.'),
  place: (id) => `Every season goes to eight places, and they are different each time. This one could be in ${whenIs(id).toLowerCase()}.`,
};
const HOW = [['Not seen', 'It stays in the shadows.'], ['Seen online', 'It was on a site you opened.'], ['Seen at a meetup', 'You leaned in over its table.'], ['Owned', 'It has been yours, even if you sold it.']];
/** Where a kind says something else about its steps. */
const HOWS = { case: HOW.map(([name, what], i) => [name, i === ONLINE ? 'It was for sale on a site you opened.' : what]), place: [['Not been', 'No meetup you went to was here.'], null, ['Been there', 'You went to a meetup here.'], ['Beat the target', 'Your board had the Clout they wanted.']] };

/** `play` gives it play.js's building blocks. `desk` draws keyboards and mats. */
export function openCollection(play) {
  const { h, key, cx, picture, desk } = play;

  // --- the record, which is saved apart from the season ---------------------------------------------

  const stored = () => { try { return localStorage.getItem(SAVE); } catch { return null; } };
  let kept = stored();
  const book = read(kept);
  function keep() {
    const now = stored();
    if (now !== kept) merge(book, read(now));              // another tab has been collecting as well
    try { localStorage.setItem(SAVE, kept = JSON.stringify(book)); } catch { /* a private window: it lasts as long as the page */ }
  }
  /** Take what is saved away. The page still has it until it is loaded again. */
  const forget = () => { try { localStorage.removeItem(SAVE); } catch { /* nothing was saved */ } };
  /** Note some things, and say how many have moved up. */
  function got(step, things) {
    const before = book.fresh.length;
    if (note(book, play.S, step, things)) keep();
    return book.fresh.length - before;
  }

  // --- what is on the screen --------------------------------------------------------------------------

  const at = { kind: 'cap', only: null, maker: null, page: 0, pick: null, look: null, stats: false, card: {} };   // `stats` is for a phone, where the card has no place of its own
  let seen = new Set(), redraw = () => {}, zoom = () => {};                // what has been shown as new since the screen was opened
  const isNew = (kind, id) => book.fresh.includes(`${kind}/${id}`), size = () => SHOWN[play.wide() ? 'wide' : 'tall'];
  const go = (to) => { Object.assign(at, { page: 0, pick: null, look: null, stats: false }, to); redraw(); };

  /** The convention is called the same every year, but it is never in the same place. */
  const nameOf = (kind, id) => (kind === 'place' && weeksOf(id)[0] === RULES.weeks ? `${VENUES[id].name}, ${VENUES[id].kind}` : ({ cap: SCULPTS, set: KEYSETS, switch: SWITCHES, board: REALS, mat: MATS, case: CASES, place: VENUES })[kind][id].name);
  /** What you can tell about one from its shadow. */
  const clue = (kind, id) => (kind === 'cap' ? TIERS[marketOf(id).tier].name : kind === 'set' ? KEYSETS[id].maker : kind === 'switch' ? FEELS[SWITCHES[id].kind].name : kind === 'board' ? REALS[id].kind : kind === 'case' ? `Holds ${CASES[id].places}` : kind === 'place' ? capital(VENUES[id].kind) : (MATS[id].seller ?? MATS[id].by).split(/ and |, /)[0]);

  /** A sculpt in one of its colorways: the one asked for, the best that you have found, or its first. */
  function capOf(id, name = foundColorways(book, id)[0]?.[0]) {
    const real = Math.max(0, COLORWAYS[id].findIndex((cw) => cw.name === name));
    return { sculpt: id, cw: { real }, name: COLORWAYS[id][real].name };
  }
  const flat = (canvas, by = 1) => { canvas.className = 'flat'; canvas.style.width = `${canvas.width * by}px`; canvas.style.height = `${canvas.height * by}px`; return canvas; };
  function shot(kind, id, css) {
    if (kind === 'cap') return picture(capOf(id), css);
    if (kind === 'set') return flat(setClose(KEYSETS[id], 1, Math.round(css / 2), Math.round(css * 0.4)));
    if (kind === 'switch') { const c = h('canvas', { width: 34, height: 38 }); drawSwitch(c.getContext('2d'), SWITCHES[id]); return flat(c, css > 100 ? 4 : 2); }
    if (kind === 'case') return play.cases.shot(id, Math.round(css * 1.36), Math.round(css * 0.86));
    if (kind === 'place') { const big = css > 100, [w, tall] = big ? VIEW : SMALL, by = Math.min(1, big ? (play.wide() ? 1 : 164 / tall) : (css * 1.5) / w), c = drawVenue(h('canvas'), id, big); return Object.assign(flat(c, by), { ariaHidden: 'true' }); }
    return css > 100 ? desk.shot({ id }, play.wide() ? 340 : 330, play.wide() ? 200 : 140) : desk.shot({ id }, play.wide() ? 126 : 108, play.wide() ? 84 : 68);
  }

  /** One that you can turn, for the card or for a stage of its own. A keyboard has your keycaps on it, as in the shops. */
  function turned(kind, id, where, onready) {
    const wide = play.wide(), large = where === 'stage', [w, t] = ROOM[wide ? 'wide' : 'tall'][where], name = nameOf(kind, id), dots = large ? 128 : 96;
    if (kind === 'cap') { onready?.(); return artisan(play.turntable(capOf(id, at.look ?? undefined), large ? Math.min(w, t) : size().big, dots)); }
    if (kind === 'switch') return turning({ kind, name, wide: w, tall: t, by: Math.min(w, t) / play.artSize(Math.min(w, t), dots), thing: SWITCHES[id], onready });
    if (kind === 'case') return turning({ kind, name, wide: w, tall: t, by: large && wide ? 3 : 2, thing: CASES[id], onready });
    const mine = wornSet(play.S), { shell, works } = kind === 'board' ? rigOf({ layout: id }) : {};
    return turning({ kind, name, wide: w, tall: t, by: large && wide ? 2 : 1, onready, board: kind === 'board' ? { layout: REALS[id].layout, set: setFacts(mine), shine: mine.shine, shell, works } : { layout: LAYOUTS[FIRST], set: KEYSETS[id] } });
  }

  /** The steps there are for one of a kind, or up to `most`. */
  const stepped = (kind, most = OWNED) => [ONLINE, MEETUP, OWNED].filter((step) => stepsOf(kind)[step] && step <= most);
  const pips = (step, steps) => h('span', { class: 'pips', 'aria-hidden': 'true' }, steps.map((s) => h('i', { class: s <= step ? 'on' : '' })));
  /** How a list of things is going, as a bar: owned, then seen at a meetup, then online. */
  const bar = ({ n, all }) => h('span', { class: 'going', 'aria-hidden': 'true' }, [OWNED, MEETUP, ONLINE].map((step) => n[step] > 0 && h('i', { class: `s${step}`, style: { width: `max(3px, ${(n[step] / all) * 100}%)` } })));

  function tile(kind, id) {
    const step = stepOf(book, kind, id), fresh = isNew(kind, id), name = nameOf(kind, id), what = clue(kind, id);
    if (fresh) seen.add(`${kind}/${id}`);
    return h('button', { type: 'button', class: cx('find', `s${step}`, fresh && 'fresh'), 'data-key': `find-${id}`, 'aria-pressed': String(at.pick === id), 'aria-label': step ? `${name}. ${stepsOf(kind)[step].name}` : `${kind === 'place' ? 'Not been there' : 'Not seen'} yet. ${what}`, onclick: () => pick(at.pick === id ? null : id) },
      h('span', { class: 'shot' }, shot(kind, id, size().shot), fresh && h('span', { class: 'flag' }, 'New')), h('span', { class: 'find-name' }, step ? name : '???'),
      h('span', { class: 'find-step' }, pips(step, stepped(kind, mostOf(kind, id))), step ? stepsOf(kind)[step].short : what));
  }

  /** A maker, or a size of keyboard, with whichever of its things you've got furthest with. */
  function partTile([name, ids]) {
    const { kind } = at, t = tally(book, kind, ids), best = ids.reduce((a, b) => (stepOf(book, kind, b) > stepOf(book, kind, a) ? b : a)), fresh = ids.some((id) => isNew(kind, id));
    return h('button', { type: 'button', class: cx('find', 'maker', `s${stepOf(book, kind, best)}`), 'data-key': `maker-${name}`, 'aria-label': `${name}. ${t.found} of ${ids.length} found`, onclick: () => go({ maker: name, from: at.page }) },
      h('span', { class: 'shot' }, shot(kind, best, size().shot), fresh && h('span', { class: 'flag' }, 'New')), h('span', { class: 'find-name' }, name), h('span', { class: 'find-step' }, `${t.found} of ${ids.length}`, bar(t)));
  }

  /** What the page lists: makers, all that one maker has, or everything that is at one step or new. Keyboards go by size. */
  function listed() {
    const { kind, only, maker } = at;
    if (only === 'new') return KINDS[kind].all.filter((id) => isNew(kind, id));
    if (only) return KINDS[kind].all.filter((id) => stepOf(book, kind, id) === only);
    if (!PARTS[kind]) return KINDS[kind].all;
    const { list } = PARTS[kind];
    if (maker) return list.find(([name]) => name === maker)[1];
    if (kind === 'board') return list;
    // The makers you know come first, and then the ones with the most to find.
    return list.map((m) => [m, tally(book, kind, m[1]).found]).sort((a, b) => b[1] - a[1] || b[0][1].length - a[0][1].length || (a[0][0] < b[0][0] ? -1 : 1)).map(([m]) => m);
  }

  // --- the card beside the list ---------------------------------------------------------------------------

  /** The steps, and when you got to each. */
  const track = (kind, id) => h('ol', { class: 'track', style: { '--steps': stepped(kind).length } }, stepped(kind).map((step) => {
    const { name, short } = stepsOf(kind)[step], when = whenOf(book, kind, id, step), never = step > mostOf(kind, id);
    return h('li', { class: when ? `on s${step}` : '' }, h('b', {}, play.wide() ? name : short), h('span', {}, when ? `Season ${when.season}, week ${when.week}` : never ? 'Nobody sells it' : 'Not yet'));
  }));
  const line = (name, ...what) => h('div', {}, h('dt', {}, name), h('dd', {}, ...what)), cards = gearCards(play, line);
  const title = (name, about) => h('div', { class: 'gear-name' }, h('h3', {}, name), about && h('p', { class: 'soft' }, about));

  /** Its colorways that you've found, a row at a time. Press one to see it larger. */
  function colorways(id) {
    const found = foundColorways(book, id), all = colorwaysOf(id).size, across = 5, now = at.look ?? found[0]?.[0], rows = [];
    for (let i = 0; i < found.length; i += across) rows.push(h('div', { class: 'swatches' }, found.slice(i, i + across).map(([name, step]) => h('button', { type: 'button', class: `s${step}`, 'data-key': `cw-${name}`, title: `${name}. ${STEPS[step].name}`, 'aria-label': `${name}. ${STEPS[step].name}`, 'aria-pressed': String(name === now), onclick: () => { at.look = name; thock({ gain: 0.5 }); showCard(`cw-${name}`); } }, picture(capOf(id, name), play.wide() ? 56 : 48, 48)))));
    return all ? [h('p', {}, h('b', {}, `${found.length} of ${all} colorway${all === 1 ? '' : 's'} found`)), ...rows, now && h('p', { class: 'soft' }, now)] : [];
  }

  const facts = (...rows) => h('dl', { class: 'closer-facts gear' }, rows.map(([name, main, more]) => line(name, main, more && h('span', { class: more.length > 22 ? 'soft long' : 'soft' }, more))));
  function casing(id) {
    const c = CASES[id];
    return [title(c.name, c.demand), facts(['Holds', `${c.places} caps`], ['Shows', `${Math.round(c.share * 100)}% of their Presence`], ['Cost', `$${c.price}`, c.stock ? 'new, and still sold' : 'when it was new']), h('p', { class: 'story' }, c.about)];
  }
  function placed(id) {
    const v = VENUES[id], [from, to] = weeksOf(id), [least, most] = [from, to].map((w) => targetsOf(play.S.season)[w - 1]);
    return [title(v.name, capital(v.kind)), h('p', { class: 'story' }, v.about), facts(['When', whenIs(id), 'of a season'], ['Hopes for', least === most ? `${least} Clout` : `${least} to ${most} Clout`]),
      v.where && h('p', {}, h('b', {}, `${capital(v.where)}.`)), h('p', { class: 'soft' }, `Overheard: \u201c${v.says[0]}\u201d`)];
  }

  /** What there is to say about it, which is more once you have seen it for yourself. The first part is its name. */
  function about(kind, id) {
    const step = stepOf(book, kind, id);
    if (!step) return [title(kind === 'place' ? 'Not been there yet' : 'Not seen yet', kind === 'cap' ? `by ${SCULPTS[id].maker}` : clue(kind, id)), h('p', {}, typeof HINTS[kind] === 'function' ? HINTS[kind](id) : HINTS[kind])];
    const later = step === ONLINE && h('p', { class: 'soft' }, 'You\'ve only seen it on a screen. Find it at a meetup, or get one, to know more.');
    if (kind === 'cap') { const m = marketOf(id); return [title(nameOf(kind, id), `by ${SCULPTS[id].maker}`), ...(later ? [] : [h('p', { class: 'soft' }, `${TIERS[m.tier].name}. $${Math.round(m.retail[0])} to $${Math.round(m.retail[1])} from its maker.`)]), ...colorways(id), later]; }
    if (kind === 'set') { const k = KEYSETS[id]; return [title(k.name, creditOf(k)), ...(later ? [] : [k.about && h('p', { class: 'story' }, k.about), h('p', {}, buildOf(k)), h('p', {}, `${madeOf(k)}. ${worthOf(k)}.`), h('p', { class: 'soft' }, `${suits(k)}.`)]), later]; }
    if (later) return [title(nameOf(kind, id), kind === 'mat' ? matLine(MATS[id]) : kind === 'case' ? CASES[id].demand : `by ${(kind === 'board' ? REALS : SWITCHES)[id].by}`), later];
    if (kind === 'case') return casing(id);
    if (kind === 'place') return placed(id);
    return kind === 'switch' ? cards.switches(SWITCHES[id], { tester: mostOf(kind, id) < OWNED }) : kind === 'board' ? cards.board({ built: REALS[id], colour: REALS[id].colours[0].name }) : cards.mat(MATS[id]);
  }

  /** With nothing picked, how this part of the collection is going and how it works. */
  function summary() {
    const t = tally(book, at.kind), all = total(book);
    return [h('div', { class: 'sum' }, h('b', { class: 'num' }, num(t.found)), h('span', {}, `of ${num(t.all)} ${KINDS[at.kind].name.toLowerCase()} ${at.kind === 'place' ? 'visited' : 'found'}`), bar(t)),
      h('ul', { class: 'legend' }, (HOWS[at.kind] ?? HOW).map((how, step) => how && ((name, what) => h('li', { class: `s${step}` }, h('i', {}), h('div', {}, h('b', {}, name), h('span', { class: 'soft' }, what)), h('b', { class: 'num' }, num(t.n[step]))))(...how))),
      h('p', { class: 'soft' }, `${num(all.found)} of ${num(all.all)} things found in all, and ${num(all.n[OWNED])} owned.${play.wide() ? ' It all stays when a season ends.' : ''}`)];
  }

  /** What all your seasons come to. It is the same whichever list you're on. */
  function seasons() {
    const c = career(book), row = (name, n) => h('div', {}, h('dt', {}, name), h('dd', { class: 'num' }, n)), of = (n, all) => [num(n), h('small', {}, `/${num(all)}`)];
    return h('section', { class: 'career' }, h('h3', {}, 'Your seasons'), !c.seasons ? h('p', { class: 'soft' }, 'How they go is kept here, from your first one on.')
      : [h('dl', {}, row('Played', num(c.seasons)), row('Conventions with enough Clout', num(c.made)), row('Meetups with enough Clout', of(c.passed, c.met)),
        row('Most Clout at a meetup', num(c.clout)), row('Raffles won', of(c.won, c.entered)), c.best && row('Best cap', `$${num(c.best.value)}`)),
        c.best && h('p', { class: 'soft best-name' }, `${c.best.name}${SCULPTS[c.best.sculpt] ? `, ${SCULPTS[c.best.sculpt].name}` : ''}`)]);
  }

  function card() {
    const { kind, pick: id } = at, el = h('aside', { class: cx('find-card', id && `s${stepOf(book, kind, id)}`), 'aria-live': 'polite' });
    if (!id) { el.append(...summary(), seasons()); return el; }
    const step = stepOf(book, kind, id), css = size().big, turns = !!step && TURNS.has(kind);
    // Whatever takes a moment to draw from all sides lies flat until then.
    const big = turns && ['cap', 'switch', 'case'].includes(kind) ? null : kind === 'cap' ? picture(capOf(id, at.look ?? undefined), css) : kind === 'set' ? flat(setBoard(KEYSETS[id])) : kind === 'switch' ? shot(kind, id, css) : kind === 'case' ? play.cases.shot(id, play.wide() ? 300 : 260, play.wide() ? 200 : 146) : shot(kind, id, play.wide() ? 268 : 236);
    const it = turns && turned(kind, id, 'card', () => big?.remove());
    if (kind === 'place' && step) readyVenue(id);
    // A place is worth a better look, and so is a mat with art on it, so there the picture is a button. In menus.js, going back looks for this key.
    const view = step && (kind === 'place' || (kind === 'mat' && hasArt(MATS[id]))) ? h('button', { type: 'button', class: 'shot zooms', 'data-key': 'menu-closeup', 'aria-label': `${nameOf(kind, id)}. Zoom in`, onclick: () => zoom() }, big, h('span', { class: 'cue', 'aria-hidden': 'true' }, 'Zoom in')) : h('div', { class: cx('shot', turns && 'turns') }, big, it?.canvas, turns && h('button', { type: 'button', class: 'cue', 'data-key': 'menu-closeup', 'aria-label': `Zoom in on ${nameOf(kind, id)}`, onclick: () => zoom() }, 'Zoom in'));
    dealCard(h, el, [view, track(kind, id)], about(kind, id), at.card);
    return el;
  }

  /** Whatever is on the card as large as it goes, and you can turn it there as well. In a place you can look round. */
  function closeup() {
    if (at.kind === 'mat') return matCloseup();
    const { kind, pick: id } = at, step = stepOf(book, kind, id), wide = play.wide(), [w, t] = ROOM[wide ? 'wide' : 'tall'].stage, room = kind === 'place' && VENUES[id];
    const it = room ? venueStage(id, { wide: w, tall: t, dot: wide ? 4 : 3, name: room.name }) : turned(kind, id, 'stage');
    const stage = h('div', { class: cx('closeup-stage', `s${step}`, `of-${kind}`), style: { width: `${w}px`, height: `${t}px` } }, it.canvas);
    const near = key('Closer', () => move.go(true), { id: 'closer', mini: true, title: 'Or turn the wheel' }), far = key('Further', () => move.go(false), { id: 'further', mini: true, disabled: true });
    const move = closer(stage, it, { wide: w, tall: t, onnear: (n, most) => { near.disabled = n >= most; far.disabled = n <= 1; } });
    stage.append(h('div', { class: 'closeup-keys' }, !room && (it.controls ?? key('Flip over', () => it.flip(), { id: 'flip', mini: true, title: 'See the other side' })), h('div', { class: 'keys' }, far, near)));
    const by = room ? capital(room.kind) : kind === 'cap' ? `${capOf(id, at.look ?? undefined).name}, by ${SCULPTS[id].maker}` : kind === 'set' ? creditOf(KEYSETS[id]) : kind === 'case' ? CASES[id].demand : `by ${(kind === 'board' ? REALS : SWITCHES)[id].by}`;
    return [stage, h('div', { class: 'closeup-words' }, h('h3', {}, room ? room.name : nameOf(kind, id)), h('p', { class: 'soft' }, by), h('p', { class: 'soft how' }, room ? `${wide ? 'Scroll' : 'Pinch'} to go closer, and drag to look round.` : `Drag to turn it${kind === 'switch' ? ', press it to hear it' : ['set', 'board'].includes(kind) ? ', press a key to hear it' : ''}. ${wide ? 'Scroll' : 'Pinch'} to go closer.`))];
  }

  /** The mat on the card as large as it goes. A phone has room for a piece of it at that size, so there it is whole above, with a frame round the piece that you see. */
  function matCloseup() {
    const id = at.pick, m = MATS[id], step = stepOf(book, 'mat', id), wide = play.wide(), [room, tall] = wide ? [1304, 580] : [380, 168], whole = desk.shot({ id }, room, tall);
    const words = h('div', { class: 'closeup-words' }, h('h3', {}, m.name), h('p', { class: 'soft' }, matLine(m)), h('p', { class: 'soft credit' }, cards.credit(m)));
    if (wide) return [h('div', { class: `closeup-mat s${step}` }, whole), words];
    const W = parseFloat(whole.style.width), H = parseFloat(whole.style.height), high = 330, near = desk.shot({ id }, (W / H) * high + 1, high), across = parseFloat(near.style.width), share = Math.min(1, room / across), most = Math.max(0, across - room);
    const frame = h('i', { 'aria-hidden': 'true', style: { width: `${share * 100}%` } }), slide = h('input', { type: 'range', min: 0, max: 1000, 'aria-label': 'Which part of it you see close by', oninput: () => move(slide.value / 1000) });
    let now = 0;
    const move = (to) => { now = Math.max(0, Math.min(1, to)); slide.value = now * 1000; near.style.translate = `${-now * most}px`; frame.style.left = `${now * (1 - share) * 100}%`; };
    move(most ? ((m.look ? m.look[0] / matDots(m.size)[0] : 0.5) * across - room / 2) / most : 0);
    let from = null;
    const pane = h('div', { class: `closeup-near s${step}`, style: { height: `${high}px` }, onpointerdown: (e) => { from = [e.clientX, now, pane.getBoundingClientRect().width / room]; pane.setPointerCapture(e.pointerId); }, onpointermove: (e) => { if (from && most) move(from[1] - (e.clientX - from[0]) / from[2] / most); }, onpointerup: () => { from = null; }, onpointercancel: () => { from = null; } }, near);
    return [h('div', { class: `closeup-mat s${step}`, style: { width: `${W}px`, height: `${H}px` } }, whole, most > 0 && frame, most > 0 && slide), pane, words];
  }

  let root = null;
  /** The same for the name of your best cap, which has whatever room the rest leaves. */
  function snugCard() {
    const el = root.querySelector('.find-card'), name = el.querySelector('.best-name');
    if (name) for (const rem of [0.86, 0.78, 0.7, 0.62, 0.54]) { name.style.fontSize = `${rem}rem`; if (el.scrollHeight <= el.clientHeight) break; }
  }
  /** Only the card has changed, so leave the list alone. */
  function showCard(focus) {
    const was = root.querySelector('.find-card');
    was.replaceWith(card());
    sharpen(root.querySelectorAll('.find-card .flat'));
    root.classList.toggle('picked', !!at.pick || at.stats);
    snugCard();
    if (focus) root.querySelector(`[data-key="${CSS.escape(focus)}"]`)?.focus({ preventScroll: true });
  }
  function pick(id, stats = false) {
    Object.assign(at, { pick: id, look: null, stats, card: {} });
    for (const b of root.querySelectorAll('.find')) b.setAttribute('aria-pressed', String(b.dataset.key === `find-${id}`));
    showCard(play.wide() ? null : 'find-back');
  }

  // --- the whole page ----------------------------------------------------------------------------------------

  function draw(done, again, closer) {
    redraw = again;
    zoom = closer;
    const { kind, only, maker } = at, t = tally(book, kind), fresh = (k) => book.fresh.filter((f) => f.startsWith(`${k}/`)).length, wide = play.wide();
    if (only === 'new' && !fresh(kind)) at.only = null;
    const all = listed(), per = size().all, pages = Math.max(1, Math.ceil(all.length / per)), makers = !at.only && !maker && !!PARTS[kind], { many, list } = PARTS[kind] ?? {};
    at.page = Math.min(at.page, pages - 1);
    const here = all.slice(at.page * per, (at.page + 1) * per), turn = (by) => { at.page = (at.page + by + pages) % pages; at.pick = null; at.stats = false; redraw(); };
    const filter = (id, label, n) => key([label, ' ', h('b', { class: 'n' }, num(n))], () => go({ only: id, maker: null }), { id: `only-${id ?? 'all'}`, mini: true, pressed: at.only === id, disabled: !n && id !== null });
    const heading = maker && !at.only ? [key(wide ? `All ${many}` : capital(many), () => go({ maker: null, page: at.from ?? 0 }), { id: 'makers', mini: true }), h('h3', {}, maker, ' ', h('span', { class: 'soft' }, `${tally(book, kind, all).found} of ${all.length} found`))]
      : [h('h3', {}, makers ? `${list.length} ${many}` : at.only === 'new' ? 'New since you last looked' : at.only ? stepsOf(kind)[at.only].name : `${all.length} ${KINDS[kind].name.toLowerCase()}`)];
    root = h('div', { class: cx('collection', (at.pick || at.stats) && 'picked') },
      h('nav', { class: 'keys kinds', 'aria-label': 'Kinds of things' }, Object.entries(KINDS).map(([id, k]) => key([wide ? k.name : k.short ?? k.name, fresh(id) > 0 && h('b', { class: 'n new', title: 'New' }, fresh(id))], () => go({ kind: id, only: null, maker: null }), { id: `kind-${id}`, mini: true, pressed: id === kind, title: k.name }))),
      h('div', { class: 'keys only', role: 'group', 'aria-label': 'Show' }, fresh(kind) > 0 && filter('new', 'New', fresh(kind)), filter(null, 'All', t.all), stepped(kind).map((step) => filter(step, stepsOf(kind)[step][wide ? 'name' : 'short'], t.n[step]))),
      h('div', { class: 'heading' }, heading, !wide && (!maker || at.only) && key('Stats', () => pick(null, true), { id: 'stats', mini: true, title: 'How your collection and your seasons are going' }), pages > 1 && h('span', { class: 'pager' }, key('←', () => turn(-1), { id: 'finds-back', mini: true, title: 'Page before' }), h('span', { class: 'num' }, `${at.page + 1}/${pages}`), key('→', () => turn(1), { id: 'finds-on', mini: true, title: 'Next page' }))),
      h('div', { class: 'finds' }, here.map((it, i) => { const el = makers ? partTile(it) : tile(kind, it); el.style.setProperty('--n', i); return el; })),
      card(), !wide && key('Back to the list', () => { const from = at.pick ? `find-${at.pick}` : 'stats'; pick(null); root.querySelector(`[data-key="${CSS.escape(from)}"]`)?.focus({ preventScroll: true }); }, { id: 'find-back', accent: true }));
    return root;
  }

  return {
    forget,
    book, draw, closeup,
    /** What kind of thing the card is about. */ kind: () => capital(KINDS[at.kind].one),
    /** It has just been opened. If there is anything new, that comes first. */
    enter() {
      const kind = Object.keys(KINDS).find((k) => book.fresh.some((f) => f.startsWith(`${k}/`)));
      seen = new Set();
      Object.assign(at, { only: null, maker: null, page: 0, pick: null, look: null, stats: false }, kind && { kind, only: 'new' });
    },
    /** It has closed, so what it showed is not new any more. */
    leave() {
      if (!seen.size) return;
      book.fresh = book.fresh.filter((f) => !seen.has(f));
      seen = new Set();
      keep();
    },
    /** Names stay whole. A long one gets smaller letters, and what is under it goes on two lines if it has to. */
    snug() {
      for (const name of root.querySelectorAll('.find-name')) for (const rem of play.wide() ? [0.86, 0.78, 0.7, 0.62, 0.54, 0.48] : [0.82, 0.74, 0.66, 0.58, 0.52, 0.46]) { name.style.fontSize = `${rem}rem`; if (name.scrollHeight <= name.clientHeight) break; }
      for (const step of root.querySelectorAll('.find-step')) for (const [rem, two] of [[play.wide() ? 0.8 : 0.76], [0.7], [0.62], [0.62, true], [0.56, true], [0.5, true]]) { step.style.fontSize = `${rem}rem`; step.classList.toggle('two', !!two); if (step.scrollWidth <= step.clientWidth && step.scrollHeight <= step.clientHeight) break; }
      snugCard();
      sharpen(root.querySelectorAll('.flat'));
    },
    fresh: () => book.fresh.length,
    total: () => total(book),
    thisSeason: () => newThisSeason(book, play.S),
    // What happens in the season.
    online: (site, shelf) => got(ONLINE, onSite(play.S, site, shelf)),
    table: (stop) => got(MEETUP, onTable(stop, play.S)),
    mine: () => { if (record(book, play.S)) keep(); return got(MEETUP, been(play.S)) + got(OWNED, [...yours(play.S), ...beaten(play.S)]); },
  };
}
