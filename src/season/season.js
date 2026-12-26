// The rules of collecting. No DOM, no clocks and no Math.random: the whole game is
// plain data plus a seed, so it can be saved, replayed, or played by bots (tools/playtest.mjs).
//
// Each week runs drops -> mail -> market -> meetup. Eight weeks are a season, the last of
// them ends at the convention, and then the next season begins with everything you have.
// Nobody can lose: a meetup hopes for some Clout, and gives you a little money if your
// board has it. Every season the makers, the runs and what they hope for are a bit grander.
//
// Prices, odds and resale values follow market.js; the size of a run and what it does to
// a cap's worth are the game's own rules.

import { SCULPTS, MODELLED } from '../caps/sculpts.js';
import { COLORWAYS } from '../caps/colorways/colorways.js';
import { colorwayOf, colourFamily, sizeNamed, sizeOfCap } from '../caps/caps.js';
import { OFF_ROW, atHome as inRow, bulkOf, designOf, goesOn, placesFor, profileOf, stemFits } from '../caps/sizes.js';
import { NEWS, hypeOf, marketOf, resale } from './market.js';
import { dice, rand, between, hash, oneOf, weighted } from './chance.js';
import * as K from './setmarket.js';
import * as M from './mechmarket.js';
import * as I from './interest.js';
import * as P from './pricecheck.js';
import { FIRST, LAYOUTS, layoutCalled, layoutOf } from '../gear/boards/boards.js';
import * as C from '../gear/cases.js';
import * as O from '../gear/deskgear.js';
import * as T from '../meetup/tables.js';
import * as D from '../meetup/stands/raffle.js';
import { FIRST_EIGHT, RESIN, VENUES, tourOf, venueOf } from '../meetup/hall/venues.js';
import { CASTING, canMake, seedOf, tidyName, twistOf } from '../meetup/stands/workshop.js';
import { THREADS } from './threads.js';
import { eveningOf } from '../meetup/evening.js';
import * as H from '../meetup/hunt.js';
import * as Trio from '../meetup/threeway.js';
import { SHOW, inTime, isShow } from './express.js';
import { KEYSETS } from '../gear/keysets/keysets.js';
import { MATS } from '../gear/mats/deskmats.js';
import * as Cats from '../meetup/stands/strays.js';
import * as Shelf from '../meetup/stands/unclaimed.js';
import * as Fair from '../meetup/stands/fair.js';

export const RULES = {
  weeks: SHOW,
  makers: 6,             // makers selling this season
  designs: 3,            // sculpts that each of them brings
  raffles: 7,            // raffles in each week's feed
  hours: 8,
  cash: 170,
  payday: 110,
  shipping: 12,          // on every new cap; makers rarely share your postcode
  rep: 5,
  maxRep: 10,
  privateRep: 7,         // Rep needed for the private raffle
  coldRep: 2,            // at or below this, fewer makers tell you about sales
  targets: [25, 65, 110, 170, 240, 315, 430, 610],   // the first season's. Week 1 asks no more than the two caps you start with, once they are arranged
  climb: [0, 0.08, 0.17, 0.27, 0.38, 0.5, 0.64, 1],  // later ones go from a bit under the last convention to a bit over it, in these steps
  ease: 0.8,
  prize: 25,
  won: 0.5,              // a cap you won from its maker has this much more Presence than one you bought
  elsewhere: 0.2,        // how much of its Presence a cap still has on a key that is in none of the zones
  camp: { 1: 0.35, 2: 0.6, 3: 0.8 },
  box: 45,
  flipWeeks: 3,          // selling a raffle win sooner than this costs Rep
  news: 0.45,            // chance of news in weeks 2 to 7
  dump: 0.55,            // share of value when selling in a hurry on mail day
  loan: 85,
  loanDue: 105,         // must not exceed payday, or cash could go negative
};

// Fewer caps means longer odds, and more value and Clout. `odds` and `worth` multiply
// what market.js says about the sculpt.
export const EDITIONS = [
  { size: 25, weight: 42, odds: 1.35, presence: 10, worth: 0.88 },
  { size: 10, weight: 32, odds: 1, presence: 18, worth: 1 },
  { size: 3, weight: 18, odds: 0.55, presence: 32, worth: 1.55 },
  { size: 1, weight: 8, odds: 0.26, presence: 60, worth: 2.7 },
];

// --- season after season -------------------------------------------------------------

/** Who sells in each season, by tier: the bigger names come once people know yours. After the last of these it stays as it is. */
const LINEUPS = [
  [[0.3, 'grail', 'flagship'], 'high', 'high', 'solid', 'solid', [0.5, 'solid', 'small']],
  [[0.5, 'grail', 'flagship'], [0.5, 'flagship', 'high'], 'high', 'solid', 'solid', 'small'],
  ['grail', 'flagship', 'high', 'high', 'solid', [0.5, 'solid', 'small']],
  ['grail', 'flagship', 'high', 'high', 'high', 'solid'],
];
/** How much likelier each run size gets with every season, from 25 to a one-of-one, and for how many seasons. */
const RARER = { by: [0.85, 1, 1.1, 1.1], seasons: 4 };
/** How often a cap is one of so many, this season. */
const runsOf = (S) => { const n = Math.min((S.season ?? 1) - 1, RARER.seasons); return EDITIONS.map((e, i) => ({ ...e, weight: e.weight * RARER.by[i] ** n })); };

/** A week by name. What is ordered near the end of a season comes in the next one. */
export const weekName = (week) => (week > RULES.weeks ? `week ${week - RULES.weeks} of next season` : `week ${week}`);
/** How many weeks you have been at it, over all your seasons. */
export const weeksIn = (S) => S.week + RULES.weeks * (S.season - 1);
/** How much grander things are than in the first season, for what has no list of its own. */
const grander = (S) => 1 + 0.2 * Math.min(S.season - 1, 5);

/** The zones of the keyboard in use. boards.js says which ones each layout has. */
export const zonesOf = (S) => layoutOf(S).zones;

// --- caps ------------------------------------------------------------------------

export const editionOf = (cap) => EDITIONS.find((e) => e.size === cap.edition);

/** The run size nearest to the one the archive gives, if it gives one. */
const editionFor = (cw) => cw.size && EDITIONS.find((e) => cw.size >= [16, 6, 2, 1][EDITIONS.indexOf(e)]);
/** Metal caps are ordered by the hundred, and so were some others that the archive doesn't list. Those are never rare. */
const madeMany = (id) => { const f = SCULPTS[id].facts; return !!f && (!!f.metal || f.made >= 16); };
export const NAMELESS = /^(unknown|unnamed|untitled|n\/a|\?+$|tbd)/i;

/** The size of a real colorway. */
const sizeOfReal = (sculpt, i) => sizeNamed(sculpt, COLORWAYS[sculpt][i].name);
const wides = new Map();
/** Was this sculpt only ever made for bigger keys? */
export const onlyWide = (id) => { if (!wides.has(id)) wides.set(id, COLORWAYS[id].length > 0 && COLORWAYS[id].every((_, i) => sizeOfReal(id, i).u !== 1)); return wides.get(id); };

/** Does it go on a small key of any keyboard? That takes a cap that is 1u, and not only made for Topre. */
const plain = ({ u, topre }) => u === 1 && !topre;
const odd = new Map();
/** Was this sculpt never made like that? Then nobody can start with one, and its maker isn't one of the season's six: you couldn't use what you won. */
export const onlyOdd = (id) => { if (!odd.has(id)) odd.set(id, COLORWAYS[id].length > 0 && !COLORWAYS[id].some((_, i) => plain(sizeOfReal(id, i)))); return odd.get(id); };

/** A real colorway nobody has seen yet this season, favouring those matched to photos. `small` asks for one that goes on any keyboard. */
function pickColorway(S, sculpt, small) {
  const all = COLORWAYS[sculpt], matched = all.findIndex((cw) => cw.byName);
  const free = (i) => { const size = sizeOfReal(sculpt, i); return !S.seen.includes(`${sculpt}/${i}`) && !NAMELESS.test(all[i].name) && (!small || plain(size)); };
  if (matched !== 0 && rand(S) < 0.6) {
    const unseen = Array.from({ length: matched < 0 ? all.length : matched }, (_, i) => i).filter(free);
    if (unseen.length) return oneOf(S, unseen);
  }
  for (let tries = 0; tries < (small ? 60 : 12); tries++) {
    const i = Math.floor(rand(S) * all.length);
    if (free(i)) return i;
  }
  // Hundreds were made of most that the archive doesn't list, in one color or two, and nobody pours more. You may see one twice.
  if (SCULPTS[sculpt].facts) return Math.floor(rand(S) * all.length);
}

/** One of EDITIONS. */
const pickRun = (S) => { const { size } = weighted(S, runsOf(S)); return EDITIONS.find((e) => e.size === size); };

const ranges = new Map(), byMaker = new Map();
/**
 * What one of the season's makers brings: the sculpt that they are in the line-up for, and two more of theirs if they have them.
 * Those are of the same tier as the first, unless it is the only flagship they make. It follows from the seed, so a season saved before this has them, too.
 */
export function rangeOf(S, lead) {
  const key = `${S.seed}/${lead}`, was = ranges.get(key);
  if (was) return was;
  if (!byMaker.size) for (const id of MODELLED) byMaker.set(SCULPTS[id].maker, [...(byMaker.get(SCULPTS[id].maker) ?? []), id]);
  const known = (id) => COLORWAYS[id].filter((cw) => !NAMELESS.test(cw.name)).length >= 3, { tier } = marketOf(lead);
  const others = (byMaker.get(SCULPTS[lead].maker) ?? []).filter((id) => id !== lead && !onlyOdd(id) && known(id)), equals = others.filter((id) => marketOf(id).tier === tier);
  const d = dice(hash(`${key}/range`)), from = equals.length ? equals : others, out = [lead];
  while (out.length < RULES.designs && from.length) out.push(...from.splice(d.int(0, from.length - 1), 1));
  if (ranges.size > 500) ranges.clear();
  ranges.set(key, out);
  return out;
}
/** One of those. The first turns up twice as often as each of the others, or nobody would ever have two alike. `dealt` has the ones to leave out while there are more. */
function designBy(S, lead, dealt) {
  const all = rangeOf(S, lead), fresh = all.filter((id) => !dealt?.has(id)), id = weighted(S, (fresh.length ? fresh : all).map((id) => ({ id, weight: id === lead ? 2 : 1 }))).id;
  dealt?.add(id);
  return id;
}
/** Whose raffle is next in a week: every maker has one before anybody has a second, and then it is another sculpt. */
function turns(S, dealt) {
  let left = [];
  return () => {
    if (!left.length) left = [...S.makers];
    return designBy(S, left.splice(Math.floor(rand(S) * left.length), 1)[0], dealt);
  };
}

function makeCap(S, sculpt = designBy(S, oneOf(S, S.makers)), edition, small) {
  const m = marketOf(sculpt), real = pickColorway(S, sculpt, small);
  let cw = { real }, name;
  if (real !== undefined) S.seen.push(`${sculpt}/${real}`);
  else {
    // Every named colorway is used up, so invent one. The word list is short: skip repeats.
    for (let tries = 0; tries < 12 && (!name || S.seen.includes(name)); tries++) {
      cw = { seed: Math.floor(rand(S) * 1e6) };
      name = colorwayOf({ sculpt, cw }).name;
    }
    S.seen.push(name);
  }
  const colorway = colorwayOf({ sculpt, cw }), bulk = bulkOf(sizeOfCap({ sculpt, cw, name: colorway.name }).u);
  edition ??= editionFor(colorway) || (madeMany(sculpt) ? EDITIONS[0] : pickRun(S));
  return {
    uid: S.nextId++, sculpt, cw, name: colorway.name, colour: colourFamily(colorway), edition: edition.size,
    retail: Math.round(between(S, ...m.retail) * bulk),
    value: Math.max(3, Math.round(resale(sculpt, colorway.name) * edition.worth * between(S, 0.92, 1.08) * bulk)),
    presence: Math.round(edition.presence * m.flex * bulk),
    tier: m.tier, hype: hypeOf(sculpt, colorway.name).label,
  };
}

// --- sizes ---------------------------------------------------------------------------
// sizes.js says how wide a cap is and which keys it goes on. A maker who sells one design for many
// keys lets you say which one you want.

/** Can this cap go on the keyboard in use? */
export const fitsOn = (S, cap, layout = layoutOf(S)) => placesFor(sizeOfCap(cap), layout).length > 0;
/** Is this place in one of the zones, big keys included? */
const inZone = (layout, slot) => slot < layout.small + layout.wide;
/** The caps on keys that are in none of them. */
export const outside = (S) => { const l = layoutOf(S); return S.board.slice(l.small + l.wide).filter(Boolean).map((uid) => capById(S, uid)); };
/**
 * The place for a cap on a board: `seat` if that is free, or else the first free one it goes on, where it was made for before anywhere else.
 * Nobody puts a cap on a letter without asking you, so the other keys only count with `anywhere`.
 */
export function freeSeat(S, cap, seat = -1, board = S.board, layout = layoutOf(S), anywhere = false) {
  const free = placesFor(sizeOfCap(cap), layout).filter((slot) => board[slot] === null);
  return free.includes(seat) ? seat : free.find((slot) => anywhere || inZone(layout, slot)) ?? -1;
}

/** Every size that the maker sells this design in, narrowest first: which colorway of the sculpt each is, and its size. */
export function sizesOf(cap) {
  if (cap.cw.real === undefined) return [];
  const all = COLORWAYS[cap.sculpt], design = designOf(cap.name), profile = profileOf(all[cap.was?.real ?? cap.cw.real].name), byKey = new Map();
  all.forEach((cw, real) => {
    const size = sizeOfReal(cap.sculpt, real), key = `${size.u}/${size.row ?? ''}`;
    if (designOf(cw.name) !== design) return;
    // It keeps its profile, if they made that size in it. Some are listed twice, and then it stays the one it was.
    const how = real === cap.cw.real ? 3 : real === cap.was?.real ? 2 : profileOf(cw.name) === profile ? 1 : 0;
    if (!(byKey.get(key)?.how >= how)) byKey.set(key, { real, ...size, how });
  });
  const list = [...byKey.values()].map(({ how, ...s }) => s).sort((a, b) => a.u - b.u || (b.row ?? -1) - (a.row ?? -1));
  // One that is for no key in particular is only worth a line of its own if there is no other of that width.
  const some = list.filter((s) => s.row !== undefined || !list.some((o) => o.u === s.u && o.row !== undefined));
  return some.length > 1 ? some : [];
}
/** The same cap in another size. It costs, fetches and shows as much more as it is bigger. */
export function resized(cap, real) {
  const cw = COLORWAYS[cap.sculpt][real], was = cap.was ?? { real: cap.cw.real, name: cap.name, retail: cap.retail, value: cap.value, presence: cap.presence }, by = bulkOf(sizeOfReal(cap.sculpt, real).u) / bulkOf(sizeOfReal(cap.sculpt, was.real).u);
  return { ...cap, cw: { real }, name: cw.name, colour: colourFamily(cw), was, retail: Math.round(was.retail * by), value: Math.max(3, Math.round(was.value * by)), presence: Math.round(was.presence * by) };
}
let inSizes;
/** The sculpts that are sold for keys of three sizes or more. Their makers open a group buy for everybody, and you say which keys you want them for. */
const soldInSizes = () => (inSizes ??= MODELLED.filter((id) => !onlyWide(id) && COLORWAYS[id].some((cw, real) => sizeOfReal(id, real).u !== 1 && new Set(sizesOf({ sculpt: id, cw: { real }, name: cw.name }).map((s) => s.u)).size > 2)));
/** The one that is sold like that this season. It has chance of its own. */
const groupOf = (S) => { const all = soldInSizes(); return all[hash(`${S.seed}/sizes`) % all.length]; };

/** As a maker would offer it to you: in a size that goes on your keyboard, if there is one. */
function toFit(S, cap) {
  if (fitsOn(S, cap)) return cap;
  const layout = layoutOf(S), size = sizesOf(cap).find((s) => placesFor(s, layout).length);
  return size ? resized(cap, size.real) : cap;
}

/**
 * What somebody would swap for a cap: the nearest in worth of four, all from the same size of run. Which one that is depends on
 * what you own, so it isn't crossed off as used: the raffles deal the same as they would have, and may have it again.
 */
function likeFor(S, mine) {
  const { seen } = S, far = (c) => Math.abs(c.cap.value - mine.value);
  let best;
  for (let i = 0; i < 4; i++) {
    S.seen = [...seen];
    const c = { cap: makeCap(S, undefined, editionOf(mine)) };
    if (!best || far(c) < far(best)) best = c;
  }
  S.seen = seen;
  return best.cap;
}

/** Some caps by one maker, whether they are around this season or not. */
export const capsBy = (S, maker, n) => { const all = MODELLED.filter((id) => SCULPTS[id].maker === maker); return Array.from({ length: n }, () => makeCap(S, oneOf(S, all))); };
/** A cap from anywhere, mostly by smaller makers. */
export function strayCap(S, edition) {
  const all = Object.keys(SCULPTS);
  let id;
  do id = oneOf(S, all); while (!COLORWAYS[id].some((cw) => !NAMELESS.test(cw.name)) || (marketOf(id).tier === 'grail' && rand(S) < 0.8) || (edition && edition !== EDITIONS[0] && madeMany(id)));
  return makeCap(S, id, edition);
}

/**
 * What a cap adds to its zone. Anyone can buy a cap, so one that you won from its maker
 * counts for more: without that, buying picked caps from collectors beats entering
 * raffles. Caps in older saves only have their run size.
 */
export const presenceOf = (cap) => Math.round((cap.presence ?? editionOf(cap).presence) * (cap.raffle ? 1 + RULES.won : 1) * (cap.off ? 1 - OFF_ROW : 1));
/** A cap as it is on this key: made for another row, it leans the wrong way, and counts for less. */
export const onKey = (cap, key) => (cap && key.w !== 1 && !inRow(sizeOfCap(cap), key) ? { ...cap, off: true } : cap);
/** The cap as it will be if you win it. */
export const asWon = (cap) => ({ ...cap, raffle: true });

/** What the cap might fetch: most sales fall between low and high. */
export const estimate = (cap) => ({ low: Math.round(cap.value * 0.8), middle: cap.value, high: Math.round(cap.value * 1.25) });

export const makerOf = (cap) => SCULPTS[cap.sculpt].maker;
export const capById = (S, uid) => S.caps.find((c) => c.uid === uid);
const isTopre = (id) => !!layoutCalled(id)?.topre;
/** Do you have a cap, or one on its way, that needs a Topre keyboard, and no such keyboard? Nobody knows yet what is in a blind box. */
export const wantsTopre = (S) => [...S.caps, ...onTheWay(S).map((p) => p.cap)].some((c) => sizeOfCap(c).topre) && ![...S.layouts, ...S.gear.map((g) => g.id)].some(isTopre);
/** The caps on a board, for turnboard.js to draw: which slot each is in, and how it looks. */
export const seatedOn = (S) => S.board.flatMap((uid, slot) => { const cap = uid && capById(S, uid); return cap ? [{ slot, uid, sculpt: cap.sculpt, colorway: colorwayOf(cap) }] : []; });
export const shelf = (S) => S.caps.filter((c) => !S.board.includes(c.uid));
/** The spare caps that are in your case, and the ones that are not. */
export const inCase = (S) => C.packed(S, shelf(S), presenceOf);
export const loose = (S) => { const kept = inCase(S); return shelf(S).filter((c) => !kept.includes(c)); };

/** A cap is yours. It goes to `seat` if that place is still free, or else to the first one that is and that it fits. */
function receive(S, cap, raffle = false, week = S.week, seat = -1) {
  S.caps.push({ ...cap, week, raffle }); // a copy, so sale listings stay as they were
  const free = freeSeat(S, cap, seat);
  if (free >= 0) S.board[free] = cap.uid;
}
/**
 * Nothing you buy or swap for is yours on the spot. It comes with the next mail: this week's if
 * you buy it in Drops, and next week's after that. Only what changes hands at a meetup is there at once,
 * and so is everything in the week of the convention (express.js).
 */
export const nextMail = (S) => inTime(S.week + (S.phase === 'drops' ? 0 : 1));
/** Put a cap that is now yours in the post. `from` is where you got it, for the letter that comes with it, and `seat` the place that waits for it. */
const ship = (S, cap, from, seat) => { S.incoming.push({ cap, week: nextMail(S), from, seat }); rush(S); };
/** Something has just gone in the post. In the week of the convention it is at your door the same day, if that week's Mail Day has been. */
function rush(S) {
  if (!isShow(S) || !['mail', 'market'].includes(S.phase)) return true;
  takeIn(S);
  K.takeSets(S);
  return true;
}
/** Take in the caps, keyboards, mats, switches and the case that are due, and say what they were. */
function takeIn(S) {
  const due = S.incoming.filter((p) => p.week <= S.week), here = S.gear.filter((g) => g.week <= S.week), box = bringCase(S), lost = [];
  S.incoming = S.incoming.filter((p) => p.week > S.week);
  S.gear = S.gear.filter((g) => g.week > S.week);
  for (const g of here) {
    if (C.CASES[g.id]) continue;                             // bringCase has seen to it
    if (LAYOUTS[g.id]) S.layouts.push(g.id);
    else if (O.cameThrough(S, g)) O.getGear(S, g); else { S.cash += g.price; lost.push({ id: g.id, refund: g.price }); }
  }
  // The place a swap left free is kept for it, so those go first. Only a raffle win says when it is from.
  for (const { cap, seat } of [...due].sort((a, b) => (b.seat ?? -1) - (a.seat ?? -1))) receive(S, cap, cap.raffle, cap.week, seat);
  return {
    parcels: due.map((p) => p.cap), from: Object.fromEntries(due.map((p) => [p.cap.uid, p.from])), box, lost,
    gear: here.filter((g) => !C.CASES[g.id] && !lost.some((l) => l.id === g.id)).map((g) => g.id),
  };
}
function remove(S, uid) {
  S.caps = S.caps.filter((c) => c.uid !== uid);
  S.board = S.board.map((u) => (u === uid ? null : u));
  if (S.market?.trade?.give === uid && !S.market.trade.done) S.market.trade = null;
  M.gone(S, uid);
}
const addRep = (S, n) => { S.rep = Math.max(0, Math.min(RULES.maxRep, S.rep + n)); };

// --- flex, the score: on screen it is called Clout ---------------------------------

/** How many caps share the most common value of a field. */
function most(caps, key) {
  let best = 0;
  for (const a of caps) {
    let n = 0;
    for (const b of caps) if (a[key] === b[key]) n++;
    if (n > best) best = n;
  }
  return best;
}

/**
 * Best set in a zone, following the table in docs/concept.md. The big keys (`big`) are all of
 * different sizes and nobody has a cap on every one of them, so there is no set for filling them.
 */
export function scoreZone(caps, size, big = false) {
  let presence = 0;
  for (const c of caps) presence += presenceOf(c);
  if (big) {
    const [mult, set] = caps.some((a) => caps.filter((b) => b.sculpt === a.sculpt && b.colour === a.colour).length >= 3) ? [3, 'Matching keys'] : [[1, ''], [1, ''], [1.5, 'Pair'], [2, 'Trio']][Math.min(3, most(caps, 'sculpt'))];
    return { presence, mult, set, flex: Math.round(presence * mult) };
  }
  if (size === 1) return { presence, mult: 2, set: caps.length ? 'Grail slot' : '', flex: presence * 2 };
  const sculpts = most(caps, 'sculpt'), full = caps.length === size;
  const matched = full && most(caps, 'colour') === size;
  let mult = 1, set = '';
  if (matched && sculpts === size) { mult = 5; set = 'Full set'; }
  else if (full && sculpts === size) { mult = 3; set = 'Rainbow'; }
  else if (matched) { mult = 2; set = 'Colour match'; }
  else if (sculpts >= 3) { mult = 2; set = 'Trio'; }
  else if (sculpts === 2) { mult = 1.5; set = 'Pair'; }
  return { presence, mult, set, flex: Math.round(presence * mult) };
}

/** A zone's Clout on a keyboard. The fewer places a keyboard has, the more each zone counts for. */
const boosted = (scored, boost) => ({ ...scored, flex: Math.round(scored.flex * boost) });
/** What a cap shows on a key that is in none of the zones. */
const elsewhere = (cap) => presenceOf(cap) * RULES.elsewhere;
/** All of those together. They make no sets there, and it doesn't matter how small the keyboard is. */
const scoreRest = (caps) => { const flex = Math.round(caps.reduce((a, c) => a + elsewhere(c), 0)); return { presence: caps.reduce((a, c) => a + presenceOf(c), 0), mult: RULES.elsewhere, set: '', flex }; };

/** Every zone, what the keycap set around them adds, what is in your case, and what your keyboard, its mat and your name are worth. */
export function scoreBoard(S) {
  const own = K.wornSet(S), k = K.facts(own), keyset = { own, base: K.ownFlex(own), match: 0, lift: 0 }, layout = layoutOf(S);
  const zones = layout.zones.map((z) => {
    const caps = z.slots.map((i) => S.board[i] && onKey(capById(S, S.board[i]), layout.seats[i])).filter(Boolean), rest = z.id === 'rest', scored = rest ? scoreRest(caps) : boosted(scoreZone(caps, z.slots.length, z.id === 'big'), layout.boost);
    const extra = K.zoneExtra(k, z.id, caps, scored.flex, rest ? elsewhere : presenceOf);
    keyset.match += extra.match;
    keyset.lift += extra.lift;
    return { ...z, ...scored };
  });
  keyset.flex = keyset.base + keyset.match + keyset.lift;
  const caps = inCase(S), kept = { caps, flex: C.caseFlex(S, caps, presenceOf) }, desk = O.deskFlex(S);
  return { zones, keyset, kept, desk, flex: zones.reduce((a, z) => a + z.flex, keyset.flex + kept.flex + desk.flex) };
}

/** The best caps for the big keys. Only caps of one width can change places, so they are tried width by width. */
function arrangeBig(caps, { seats, small, wide }, zoneFlex) {
  const places = small + wide, on = Array(places).fill(null), left = [...caps].sort((a, b) => presenceOf(b) - presenceOf(a)), widths = new Map(left.map((c) => [c, sizeOfCap(c)]));
  for (let slot = small; slot < places; slot++) {
    const i = left.findIndex((c) => goesOn(widths.get(c), seats[slot]) && inRow(widths.get(c), seats[slot])), at = i >= 0 ? i : left.findIndex((c) => goesOn(widths.get(c), seats[slot]));
    if (at >= 0) [on[slot]] = left.splice(at, 1);
  }
  let flex = zoneFlex(on);
  for (let improved = true; improved;) {
    improved = false;
    for (let i = small; i < places; i++) {
      for (let j = i + 1; j < places + left.length; j++) {
        const other = j < places ? on[j] : left[j - places];
        if (j < places ? seats[j].w !== seats[i].w || on[i] === other : !goesOn(widths.get(other), seats[i])) continue;
        const mine = on[i], put = (a, b) => { on[i] = a; if (j < places) on[j] = b; else left[j - places] = b; };
        if (j >= places && !mine) { on[i] = other; left.splice(j - places, 1); flex = zoneFlex(on); improved = true; break; }
        put(other, mine);
        const now = zoneFlex(on);
        if (now > flex) { flex = now; improved = true; } else put(mine, other);
      }
    }
  }
  return { on: on.slice(small), left, flex };
}

/**
 * The caps that are left over go on the other keys, or in the case if they show more there. The best ones go in first. What it
 * answers with is one place for each of the other keys. A cap that is on one of them already stays where you put it.
 */
function spread(S, layout, ones, others) {
  const box = C.caseOf(S), kept = box?.share > RULES.elsewhere ? C.packed(S, [...ones, ...others], presenceOf) : [], first = layout.small + layout.wide, on = Array(layout.places - first).fill(null);
  const out = ones.filter((c) => !kept.includes(c)).sort((a, b) => presenceOf(b) - presenceOf(a)).slice(0, on.length), here = (c) => S.board.indexOf(c.uid) - first;
  for (const c of out) if (here(c) >= 0) on[here(c)] = c;
  for (const c of out) if (here(c) < 0) on[on.indexOf(null)] = c;
  return on;
}

/** Rearrange the board for the highest Clout, by swapping caps while it helps. */
export function arrange(S) {
  // A cap with the wrong stem for this keyboard is left with the wide ones, and goes on none of its keys.
  const layout = layoutOf(S), ones = S.caps.filter((c) => { const size = sizeOfCap(c); return size.u === 1 && stemFits(size, layout); }), wide = ones.length < S.caps.length ? S.caps.filter((c) => !ones.includes(c)) : [];
  const ranked = [...ones].sort((a, b) => presenceOf(b) - presenceOf(a));
  const starts = [
    ranked,
    [...ranked].sort((a, b) => a.sculpt.localeCompare(b.sculpt)),
    [...ranked].sort((a, b) => a.colour.localeCompare(b.colour)),
  ];
  const own = K.wornSet(S), k = K.facts(own), { zones, small: places, zoneOf, boost } = layout, grail = zones.find((z) => z.id === 'esc').slots[0];
  const zoneFlex = (all, z) => {
    const big = zones[z].id === 'big', caps = zones[z].slots.map((i) => (big ? onKey(all[i], layout.seats[i]) : all[i])).filter(Boolean), { flex } = boosted(scoreZone(caps, zones[z].slots.length, big), boost);
    const { match, lift } = K.zoneExtra(k, zones[z].id, caps, flex, presenceOf);
    return flex + match + lift;
  };
  // The wide caps never change places with the others, so the big keys are a job of their own.
  const bigZone = zones.findIndex((z) => z.id === 'big'), big = wide.length && bigZone >= 0 ? arrangeBig(wide, layout, (all) => zoneFlex(all, bigZone)) : { on: Array(layout.wide).fill(null), left: wide, flex: 0 };
  const restZone = zones.findIndex((z) => z.id === 'rest'), spare = (c) => (c && restZone >= 0 ? elsewhere(c) : 0);
  const always = K.ownFlex(own) + O.deskFlex(S).flex + big.flex;     // however the rest are arranged
  let best = { flex: -1 };
  for (const list of [...starts, null]) {
    const all = Array(Math.max(places, ones.length)).fill(null);
    if (list) {
      // The grail takes Esc; the rest fill the zones in order.
      const rest = list.filter((c) => c !== ranked[0]);
      all[grail] = ranked[0] ?? null;
      for (let i = 0, k = 0; k < rest.length; i++) if (i !== grail) all[i] = rest[k++];
    } else {
      // Or it starts from the board as it is, with what is loose on the free places. Swapping two at a time from the others can miss that one.
      const here = S.board.slice(0, places).map((uid) => ones.find((c) => c.uid === uid)), left = ranked.filter((c) => !here.includes(c));
      for (let i = 0; i < all.length; i++) all[i] = here[i] ?? left.shift() ?? null;
    }
    const flex = zones.map((_, z) => ([bigZone, restZone].includes(z) ? 0 : zoneFlex(all, z)));      // the big keys are in `always`, and the others come last
    for (let improved = true; improved;) {
      improved = false;
      for (let i = 0; i < places; i++) for (let j = i + 1; j < all.length; j++) {
        const zi = zoneOf[i], zj = j < places ? zoneOf[j] : undefined; // undefined for one that is left over
        if (zi === zj || all[i] === all[j]) continue;
        [all[i], all[j]] = [all[j], all[i]];
        const fi = zoneFlex(all, zi), fj = zj === undefined ? spare(all[j]) : zoneFlex(all, zj);
        if (fi + fj > flex[zi] + (zj === undefined ? spare(all[i]) : flex[zj])) {
          flex[zi] = fi;
          if (zj !== undefined) flex[zj] = fj;
          improved = true;
        } else [all[i], all[j]] = [all[j], all[i]];
      }
    }
    // Whatever is left over counts for a little on the other keys, or in the case.
    const over = all.slice(places).filter(Boolean), away = spread(S, layout, over, big.left), out = away.filter(Boolean), { match } = K.zoneExtra(k, 'rest', out, 0, elsewhere);
    const total = flex.reduce((a, b) => a + b, always) + scoreRest(out).flex + match + C.caseFlex(S, C.packed(S, [...over.filter((c) => !out.includes(c)), ...big.left], presenceOf), presenceOf);
    if (total > best.flex) best = { flex: total, all, away };
  }
  if (best.flex > scoreBoard(S).flex) S.board = [...best.all.slice(0, places), ...big.on, ...best.away].map((c) => c?.uid ?? null);
  return true;
}

/** Put a cap in a slot that it goes on. Whatever was there takes the cap's old place, which is just as wide. */
export function place(S, uid, slot) {
  const cap = capById(S, uid);
  if (!cap || !(slot >= 0 && slot < S.board.length) || !goesOn(sizeOfCap(cap), layoutOf(S).seats[slot])) return false;
  const from = S.board.indexOf(uid), out = S.board[slot];
  if (from >= 0) S.board[from] = out;
  S.board[slot] = uid;
  return true;
}

/** Take a cap off the board. It goes with your spares, which are in your case for as long as there is room. */
export function takeOff(S, uid) {
  const slot = S.board.indexOf(uid);
  if (slot < 0) return false;
  S.board[slot] = null;
  return true;
}

// --- starting and stepping weeks ------------------------------------------------------

const tiers = new Map();
/** The sculpts of a tier that a season can have: the `modelled` ones, and the `wide` ones that came in a dozen colorways or more. There are thousands to look through, and a meetup needs many line-ups. */
function ofTier(tier) {
  const fits = (id) => marketOf(id).tier === tier && !SCULPTS[id].facts && !onlyOdd(id);
  if (!tiers.has(tier)) tiers.set(tier, { modelled: MODELLED.filter(fits), wide: Object.keys(SCULPTS).filter((id) => SCULPTS[id].count >= 12 && fits(id)) });
  return tiers.get(tier);
}

/**
 * Six makers for the season: one everybody chases, two in demand and three you can
 * realistically win from. Sculpts modelled from photos turn up more often.
 */
export function lineUp(S, before = []) {
  const picks = [];
  const slots = LINEUPS[Math.min(S.season, LINEUPS.length) - 1].map((slot) => (typeof slot === 'string' ? slot : rand(S) < slot[0] ? slot[1] : slot[2]));
  for (const tier of slots) {
    // Nobody sells two seasons running, if there is anybody else.
    const all = ofTier(tier), fits = (id, again) => ![...picks, ...(again ? [] : before)].some((p) => SCULPTS[p].maker === SCULPTS[id].maker);
    const free = (ids) => { const fresh = ids.filter((id) => fits(id)); return fresh.length ? fresh : ids.filter((id) => fits(id, true)); };
    const modelled = free(all.modelled), wide = free(all.wide);
    picks.push(oneOf(S, modelled.length && rand(S) < 0.7 ? modelled : wide));
  }
  return picks;
}

/** A game from the beginning. It starts in its first season, but others have been at it for longer (see meetup.js). */
export function newSeason(seed, season = 1) {
  const S = {
    version: 1, season, seed, rng: seed | 0, nextId: 1, week: 0, phase: 'drops', tour: tourOf(seed),
    cash: RULES.cash, rep: RULES.rep, hours: 0, debt: 0,
    makers: [], seen: [], caps: [], board: Array(layoutCalled(O.STARTER.id).places).fill(null), banned: [], incoming: [],
    flips: {}, news: null, oldNews: [],
    drops: [], mail: null, market: null, result: null,
    keysets: [], worn: null, orders: [], shop: [],
    layout: O.STARTER.id, layouts: [O.STARTER.id], case: null, gear: [], mm: M.blank(),
    owned: [{ ...O.STARTER }, { ...O.STARTER_MAT }], mat: O.STARTER_MAT.id, basics: true, switch: null, known: [], met: {}, crew: DEAL, parted: {}, been: [], tables: null, ics: [], checks: [],
    stats: { ...NOTHING_YET },
    bag: true, threads: THREADS.length,
  };
  S.makers = lineUp(S);
  for (let i = 0; i < 2; i++) receive(S, makeCap(S, S.makers[S.makers.length - 1 - i], EDITIONS[0], true));
  startWeek(S);
  return S;
}

/** What a season counts. */
const NOTHING_YET = { entered: 0, won: 0, paid: 0, lapsed: 0, shortWeeks: 0, passed: 0, prizes: 0 };

/** Everything with a week on it, as the next season counts them. What is still in the post comes as many weeks from now as it would have. */
function turnBack(S, by = RULES.weeks) {
  const back = (list, ...what) => { for (const it of list ?? []) for (const k of what) if (it[k] !== undefined) it[k] -= by; };
  back(S.incoming, 'week');
  back(S.incoming.map((p) => p.cap), 'week');
  back(S.gear, 'week');
  back(S.orders, 'due');
  back(S.mm.parcels, 'week');
  back(S.ics, 'week', 'opens');
  back(S.checks, 'week');
  back([...S.caps, ...S.keysets, ...(S.helped ? [S.helped] : [])], 'week');
}

/**
 * The seed of the next season, which only depends on this one. Of a few, it is the one that takes you to the most places you haven't
 * been to yet, or not for longest.
 */
export function seedAfter(S) {
  const seen = [...S.been, ...S.tour], since = (id) => (seen.includes(id) ? seen.length - seen.lastIndexOf(id) : 99);
  return Array.from({ length: 16 }, (_, i) => 1 + (hash(`${S.seed}/next/${i}`) % 999999))
    .map((seed) => ({ seed, news: tourOf(seed).reduce((a, id) => a + since(id), 0) })).reduce((a, b) => (b.news > a.news ? b : a)).seed;
}

/**
 * The convention is over, and next week it all begins again: other makers, other places and a clean slate with everybody, but you keep
 * everything you have. The season is dealt from a seed of its own, as the first one was.
 */
export function nextSeason(S) {
  if (S.phase !== 'over') return false;
  goHome(S);
  turnBack(S);
  const seed = seedAfter(S), before = S.makers, mine = [...S.caps, ...onTheWay(S).map((p) => p.cap)];
  S.been = [...new Set([...S.been, ...S.tour].reverse())].reverse();
  Object.assign(S, { season: S.season + 1, seed, rng: seed | 0, week: 0, tour: tourOf(seed), banned: [], flips: {}, parted: {}, oldNews: [], news: null, stats: { ...NOTHING_YET } });
  // Colorways of seasons ago can be raffled again, but none that you have.
  S.seen = mine.map((c) => (c.cw.real === undefined ? c.name : `${c.sculpt}/${c.cw.real}`));
  S.makers = lineUp(S, before);
  S.phase = 'drops';
  delete S.finished;
  delete S.ending;
  startWeek(S);
  return true;
}

/** Your first two caps come in a blind bag. They are yours either way, but stay a surprise until it is open. */
export const openBag = (S) => { delete S.bag; };

const postage = (S) => RULES.shipping * (S.news?.id === 'customs' ? 2 : 1);

/** Every cap used to be 1u, and the big keys had no places. Now those have, and a cap that is on a key of the wrong size moves to one it fits, or to your spares. */
function seatAll(S) {
  const { places, seats } = layoutOf(S);
  // Nor did space bars of 6.5u, which nine of the real keyboards have. In a season from before, everything after one is a place further on now.
  if (S.board.length < places) seats.forEach((key, slot) => {
    if (key.w !== 6.5) return;
    if (slot <= S.board.length) S.board = [...S.board.slice(0, slot), null, ...S.board.slice(slot)];
    for (const p of S.incoming) if (p.seat >= slot) p.seat++;
  });
  if (S.board.length < places) S.board = [...S.board, ...Array(places - S.board.length).fill(null)];
  S.board.forEach((uid, slot) => {
    const cap = uid && capById(S, uid);
    if (!cap || goesOn(sizeOfCap(cap), seats[slot])) return;
    S.board[slot] = null;
    const free = freeSeat(S, cap);
    if (free >= 0) S.board[free] = uid;
  });
}

/** Caps remember where their colorway is in the list of its sculpt. The list may have grown since, and then it is found by its name again. */
function findAgain(it) {
  if (!it || typeof it !== 'object') return;
  const list = COLORWAYS[it.sculpt], at = it.cw?.real;
  if (list && at !== undefined && it.name !== undefined) {
    for (const [of, name] of [[it.cw, it.name], [it.was ?? {}, it.was?.name]]) {
      if (name === undefined || list[of.real]?.name === name) continue;
      // A few names are there twice. The nearest is the one it was.
      const named = list.flatMap((cw, i) => (cw.name === name ? [i] : [])).sort((a, b) => Math.abs(a - of.real) - Math.abs(b - of.real));
      if (named.length) of.real = named[0];
    }
  }
  for (const k in it) findAgain(it[k]);
}

/** Give a season saved by an older version of the game what it needs to go on in this one. You are `home` if the last meetup is over. */
export function upgrade(S, home = false) {
  S.tour ??= tourOf(S.seed, FIRST_EIGHT);                    // there used to be eight venues, and every season went to all of them
  findAgain(S);
  delete S.clout;                                            // you used to have three lives, which were called Clout at first,
  delete S.lives;
  S.season ??= 1;                                            // and a game was one season
  S.met ??= Object.fromEntries((S.known ?? []).map((name) => [name, { season: 1, week: 0, at: null, times: 1 }]));
  S.been ??= [];
  if (S.crew !== DEAL) {                                     // the regulars had other things, so the evening you are at begins again
    Object.assign(S, { parted: {}, crew: DEAL });
    if (S.phase === 'meetup' && S.tonight && canAdjust(S)) beginEvening(S);
  }
  if (!S.mm) {                                               // everybody used to start with Deskworks' own 75%
    Object.assign(S, { layout: FIRST, layouts: [FIRST], case: null, mm: M.blank() });
    if (S.phase === 'market') M.open(S, deal(S), { dark: S.news?.id === 'blackout' });
  }
  if (!S.keysets) {
    Object.assign(S, { keysets: [], worn: null, orders: [], shop: [] });
    if (S.phase === 'drops') S.shop = K.stockUp(S, { shipping: postage(S) });
  }
  S.ics ??= [];                                              // the forum had no interest checks,
  S.checks ??= [];                                           // and r/mechmarket no price check thread
  S.threads ??= 10;                                          // and ten newcomers asked everything there was to ask
  S.gear ??= [];                                             // keyboards and cases used to come at once
  if (!S.owned) {                                            // and there were no real ones to buy, no mats, and nobody to deal with at a meetup
    Object.assign(S, { owned: [], mat: null, known: [], tables: null });
    if (S.phase === 'market') setOutGear(S);
  }
  if (!S.basics) {                                           // everybody used to start without a mat
    S.basics = true;
    if (!O.ownedMats(S).length) { S.owned.push({ ...O.STARTER_MAT }); S.mat = O.STARTER_MAT.id; }
  }
  if (S.switch === undefined) {                              // then switches only came inside keyboards
    S.switch = null;
    const { gear } = S.market ?? {};
    if (S.phase === 'market' && !Object.values(gear).flat().some((l) => O.isSwitch(l.item))) O.openSwitches(S, gear, { dark: S.news?.id === 'blackout' });
  }
  if (S.phase === 'market' && !S.market.cases) setOutCases(S); // and only Deskworks had cases
  if (!S.layouts.includes(S.layout)) moveTo(S, bestLayout(S)); // whoever sold the keyboard they were using at a convention kept typing on it
  seatAll(S);
  if (S.door?.price) S.door = D.convert(S);                  // the raffle used to sell tickets
  if (S.phase === 'meetup' && !S.door) setOutPrizes(S);      // last, because a prize can be a keycap set
  if (S.phase === 'over' && !isLast(S)) goOn(S);             // you could be out of lives before the convention,
  // and once that was over there was nothing after it. What you won there is with your caps already.
  if (S.phase === 'over' && S.ending === undefined) { S.ending = !S.ended; if (S.door) S.door.taken = true; }
  // What you got at a meetup used to wait until you went home. If you can still use it tonight, here it is.
  if (!home && canAdjust(S)) {
    const late = D.wins(S.door).filter((p) => !p.given && !p.cash), owed = S.tables?.got.length || S.tables?.gone.length;
    if (owed) handOver(S);
    for (const p of late) takePrize(S, p);
    const thanks = S.tonight?.took === 'cap' && !S.tonight.given;
    if (thanks) giveThanks(S);
    if (owed || late.length || thanks) judgeAgain(S);
  }
  if (S.phase !== 'over') inTheEnd(S, home);
  return S;
}
/** What was in the post at the convention used to come in the next season. Now it all comes before the doors open. */
function inTheEnd(S, home) {
  const sooner = (list, what) => { for (const it of list ?? []) if (it[what] !== undefined) it[what] = inTime(it[what]); };
  for (const list of [S.incoming, S.gear, S.mm.parcels]) sooner(list, 'week');
  sooner(S.orders, 'due');
  sooner(S.shop, 'due');
  sooner(S.drops, 'arrives');
  const evening = !home && canAdjust(S);
  if (!isShow(S) || !(evening || ['mail', 'market'].includes(S.phase)) || !(S.incoming.length + S.gear.length + S.orders.length + S.mm.parcels.length)) return;
  takeIn(S);
  K.takeSets(S);
  M.takeParcels(S, deal(S));
  if (evening) judgeAgain(S);
}
/** Somebody who was out of lives goes on from where they were: on Mail Day, or after a meetup, which had already sent them home with what they won. */
function goOn(S) {
  delete S.finished;
  if (!S.result) { S.phase = 'mail'; return; }
  S.phase = 'meetup';
  leave(S);
  unmould(S);
  startWeek(S);
}

function startWeek(S) {
  upgrade(S, true);
  S.week++;
  S.phase = 'drops';
  S.hours = RULES.hours;
  S.result = null;
  if (S.week > 1 || S.season > 1) S.cash += RULES.payday;
  S.repaid = S.debt;
  S.cash -= S.debt;
  S.debt = 0;

  const news = tellNews(S);
  const post = postage(S), dearer = news === 'resin' ? 1.1 : 1;
  const dealt = new Set(), turn = turns(S, dealt);
  const drop = (kind, extra = {}, edition, sculpt = turn()) => {
    const cap = toFit(S, makeCap(S, sculpt, edition)), odds = Math.min(0.75, marketOf(cap.sculpt).odds * editionOf(cap).odds);
    return { id: S.nextId++, kind, cap, price: Math.round(cap.retail * dearer) + post, shipping: post, odds, entered: false, ...extra };
  };
  const count = RULES.raffles - (S.rep <= RULES.coldRep ? 2 : 0) + (news === 'halloween' ? 2 : 0);
  S.drops = Array.from({ length: count }, () => drop('raffle'));
  if (news === 'birthday') {
    const d = drop('raffle', {}, EDITIONS[3]);
    d.odds = Math.min(0.6, d.odds * 3);
    S.drops.push(d);
  }
  if (news === 'charity') S.drops.push(drop('raffle', { charity: true }, EDITIONS[2]));
  for (const d of S.drops) if (d.charity) { d.price = Math.round(d.cap.retail * 1.5) + post; d.odds = Math.min(0.6, d.odds * 1.5); }
  if (S.rep >= RULES.privateRep) {
    const d = drop('raffle', { private: true }, EDITIONS[rand(S) < 0.6 ? 1 : 2]);
    d.odds = Math.min(0.6, d.odds * 2);
    S.drops.push(d);
  }
  const flash = drop('flash', {}, EDITIONS[rand(S) < 0.6 ? 0 : 1], designBy(S, oneOf(S, S.makers.slice(1)), dealt));
  if (news === 'brand') flash.cap.value = Math.round(flash.cap.value * 1.3);
  S.drops.push(flash);
  if (S.week % 2 === 0 || news === 'closing') S.drops.push({ id: S.nextId++, kind: 'box', price: Math.round(RULES.box * (news === 'closing' ? 0.6 : 1)) });
  else S.drops.push(drop('group', { arrives: inTime(S.week + (news === 'customs' ? 4 : 2)) }, EDITIONS[0], groupOf(S)));
  const opening = I.settleCheck(S);
  S.shop = K.stockUp(S, { shipping: post, opening, held: I.askedAbout(S) });
  I.startCheck(S);
}

/** Some weeks bring news that changes the week. Nothing happens twice in a season. */
function tellNews(S) {
  S.news = null;
  if (S.week < 2 || S.week >= RULES.weeks || rand(S) >= RULES.news) return;
  S.oldNews ??= [];
  const id = oneOf(S, Object.keys(NEWS).filter((n) => !S.oldNews.includes(n)));
  S.oldNews.push(id);
  S.news = { id, ...NEWS[id] };
  if (id === 'rerun') {
    const cap = [...S.caps].filter((c) => c.edition > 1).sort((a, b) => b.value - a.value)[0];
    const own = [...S.keysets].filter((k) => !K.facts(k).generic).sort((a, b) => b.value - a.value)[0];
    if (own && own.value > (cap?.value ?? 0)) {
      own.value = Math.max(3, Math.round(own.value / 2));
      S.news.text = `${K.facts(own).name} is being made again, so yours has lost half its value.`;
    } else if (cap) {
      cap.value = Math.max(3, Math.round(cap.value / 2));
      S.news.text = `${cap.name} is being made again, so yours has lost half its value.`;
    } else S.news.text = 'An old favourite is being made again. You don’t own one, so nothing changes for you.';
  }
  return id;
}

/** The chance of catching a flash sale after waiting up for some hours. */
export const campOdds = (S, hours) => (RULES.camp[hours] ?? 0) * (S.news?.id === 'brand' ? 0.5 : 1);

// --- drops ------------------------------------------------------------------------------

export const isBanned = (S, drop) => !!drop.cap && S.banned.some((id) => SCULPTS[id].maker === makerOf(drop.cap));
const findDrop = (S, id) => (S.phase === 'drops' ? S.drops.find((d) => d.id === id) : undefined);

export function toggleEntry(S, id) {
  const d = findDrop(S, id);
  if (d?.kind !== 'raffle' || isBanned(S, d)) return false;
  if (!d.entered && S.hours < 1) return false;
  d.entered = !d.entered;
  S.hours += d.entered ? -1 : 1;
  return true;
}

/** The sizes that a maker sells this drop in, if there is more than one to choose from. Not once it is settled. */
export const sizesIn = (S, d) => (d.cap && ['raffle', 'flash', 'group'].includes(d.kind) ? sizesOf(d.cap) : []);
/** Say which size you want, by its colorway. The bigger ones cost more. */
export function chooseSize(S, id, real) {
  const d = findDrop(S, id);
  if (!d || (d.done && d.kind !== 'group') || isBanned(S, d) || d.cap?.cw.real === real || !sizesIn(S, d).some((s) => s.real === real)) return false;
  const each = (cap) => Math.round(cap.retail * (d.charity ? 1.5 : S.news?.id === 'resin' ? 1.1 : 1)) + d.shipping;
  d.cap = resized(d.cap, real);
  d.price = each(d.cap);
  if (d.kind === 'group') d.done = d.took?.includes(real) ? 'ordered' : undefined;
  S.seen.push(`${d.cap.sculpt}/${real}`);
  return true;
}

/** Wait up for a flash sale. You pay on the spot, so you must have the cash. It comes with this week's mail. */
export function camp(S, id, hours) {
  const d = findDrop(S, id);
  if (d?.kind !== 'flash' || d.done || isBanned(S, d) || S.hours < hours || S.cash < d.price || !RULES.camp[hours]) return false;
  S.hours -= hours;
  d.done = rand(S) < campOdds(S, hours) ? 'won' : 'missed';
  if (d.done === 'won') { S.cash -= d.price; ship(S, d.cap, 'flash'); }
  return true;
}

export function buy(S, id) {
  const d = findDrop(S, id);
  if (!['box', 'group'].includes(d?.kind) || d.done || isBanned(S, d) || S.cash < d.price) return false;
  S.cash -= d.price;
  d.done = 'ordered';
  if (d.kind === 'box') ship(S, strayCap(S), 'box');            // nobody knows what is in it until it comes
  else {
    // You can have one for each key, and they all come together.
    S.incoming.push({ cap: d.took ? { ...d.cap, uid: S.nextId++ } : d.cap, week: d.arrives, from: 'group' });
    d.took = [...(d.took ?? []), d.cap.cw.real];
  }
  return true;
}

/** What the current entries could cost, and how likely each outcome is. */
export function exposure(S, entries = S.drops.filter((d) => d.entered)) {
  let nothing = 0, covered = 0, short = 0;
  for (let mask = 0; mask < 1 << entries.length; mask++) {
    let p = 1, bill = 0;
    entries.forEach((d, i) => { if (mask & (1 << i)) { p *= d.odds; bill += d.price; } else p *= 1 - d.odds; });
    if (!bill) nothing += p; else if (bill <= S.cash) covered += p; else short += p;
  }
  return { worst: entries.reduce((a, d) => a + d.price, 0), nothing, covered, short };
}

export function closeDrops(S) {
  if (S.phase !== 'drops') return false;
  upgrade(S);
  const entered = S.drops.filter((d) => d.entered);
  S.stats.entered += entered.length;
  S.mail = {
    draws: entered.map((d) => ({ id: d.id, cap: d.cap, price: d.price, charity: d.charity, won: rand(S) < d.odds, open: false, status: 'due' })),
    ...takeIn(S),
    borrowed: false,
  };
  S.mail.keysets = K.setMail(S);
  S.mail.deals = M.mail(S, deal(S));
  S.phase = 'mail';
  if (!entered.length) noteBill(S);
  return true;
}

// --- mail day ----------------------------------------------------------------------------------

export const invoices = (S) => S.mail.draws.filter((d) => d.open && d.won);
export const amountDue = (S) => invoices(S).filter((d) => d.status === 'due').reduce((a, d) => a + d.price, 0);
export const unopened = (S) => S.mail.draws.filter((d) => !d.open).length;

function noteBill(S) {
  S.mail.bill = amountDue(S);
  S.mail.short = S.mail.bill > S.cash;
  S.stats.won += invoices(S).length;
  if (S.mail.short) S.stats.shortWeeks++;
}

/** Open result `id`, or the next one if that isn't sealed. */
export function openNext(S, id) {
  const shut = S.phase === 'mail' ? S.mail.draws.filter((x) => !x.open) : [], d = shut.find((x) => x.id === id) ?? shut[0];
  if (!d) return false;
  d.open = true;
  if (!unopened(S)) noteBill(S);
  return true;
}

const findInvoice = (S, id) => (S.phase === 'mail' && !unopened(S) ? invoices(S).find((d) => d.id === id && d.status === 'due') : undefined);

/**
 * What you pay for comes with next week's mail. In the week of the convention it comes by
 * express like everything else, and you have it straight away.
 */
export const postsWins = (S) => S.week < RULES.weeks;

export function pay(S, id) {
  const d = findInvoice(S, id);
  if (!d || S.cash < d.price) return false;
  S.cash -= d.price;
  d.status = 'paid';
  S.stats.paid++;
  if (postsWins(S)) S.incoming.push({ cap: { ...d.cap, raffle: true, week: S.week }, week: S.week + 1 });   // the weeks you have to keep it count from the win
  else receive(S, d.cap, true);
  if (d.charity) addRep(S, 2);
  return true;
}

/** Walk away from an invoice. That maker is done with you for the season, and word gets round, so it costs Rep. */
export function lapse(S, id) {
  const d = findInvoice(S, id);
  if (!d) return false;
  d.status = 'lapsed';
  S.stats.lapsed++;
  if (!S.banned.includes(d.cap.sculpt)) S.banned.push(d.cap.sculpt);
  addRep(S, -2);
  return true;
}

export const dumpPrice = (cap) => Math.round(cap.value * RULES.dump);

export function dump(S, uid) {
  const cap = capById(S, uid);
  if (S.phase !== 'mail' || !cap) return false;
  S.cash += dumpPrice(cap);
  remove(S, uid);
  return true;
}

/** Once a week. */
export const canBorrow = (S) => S.phase === 'mail' && !S.mail.borrowed;
export function borrow(S) {
  if (!canBorrow(S)) return false;
  S.mail.borrowed = true;
  S.cash += RULES.loan;
  S.debt = RULES.loanDue;
  return true;
}

export function finishMail(S) {
  if (S.phase !== 'mail' || unopened(S) || amountDue(S)) return false;
  upgrade(S);
  const inv = invoices(S);
  if (inv.length && inv.every((d) => d.status === 'paid')) addRep(S, 1);
  // Two sellers with caps by this season's makers, and one with something from anywhere.
  const listing = (cap) => ({ id: S.nextId++, cap, price: Math.round(cap.value * between(S, 0.95, 1.3)) });
  const dark = S.news?.id === 'blackout';
  S.market = { listings: dark ? [] : [listing(makeCap(S)), listing(makeCap(S)), listing(strayCap(S))], keysets: dark ? [] : K.secondHand(S), trade: null };
  // Nobody offers a maker's cap for one that you cast yourself.
  const wanted = S.caps.filter((c) => !c.cast);
  if (!dark && wanted.length > 2) {
    const mine = oneOf(S, wanted);
    S.market.trade = { give: mine.uid, cap: likeFor(S, mine) };
  }
  M.open(S, deal(S), { dark });
  S.phase = 'market';
  setOutGear(S);
  setOutCases(S);
  return true;
}

// --- market ----------------------------------------------------------------------------------------

/**
 * Makers sell below what a cap is worth and expect you to keep it. Selling a raffle
 * win within three weeks costs Rep. Do it twice to one maker and they ban you.
 */
export const isFlip = (S, cap) => !!cap.raffle && S.week - cap.week < RULES.flipWeeks;
const flipsOf = (S, cap) => S.flips?.[makerOf(cap)] ?? 0;
/** Would selling this cap get you banned by its maker? */
export const flipBans = (S, cap) => isFlip(S, cap) && flipsOf(S, cap) > 0;

/** Fees and haggling take 3% to 15%; collectors pay a trusted seller more. */
export const saleShare = (S) => (0.85 + 0.012 * S.rep) * (S.news?.id === 'boom' ? 1.15 : S.news?.id === 'blackout' ? 0.75 : 1);
export const salePrice = (S, cap) => Math.round(cap.value * saleShare(S));

/** Makers notice who sells what they have just won, wherever it is sold. */
function flip(S, cap) {
  if (!isFlip(S, cap)) return false;
  addRep(S, -1);
  if (flipBans(S, cap) && !S.banned.includes(cap.sculpt)) S.banned.push(cap.sculpt);
  S.flips = { ...S.flips, [makerOf(cap)]: flipsOf(S, cap) + 1 };
  return true;
}

export function sell(S, uid) {
  const cap = capById(S, uid);
  if (S.phase !== 'market' || !cap) return false;
  S.cash += salePrice(S, cap);
  flip(S, cap);
  remove(S, uid);
  return true;
}

export function buyListing(S, id) {
  const l = S.phase === 'market' && S.market.listings.find((x) => x.id === id && !x.sold);
  if (!l || S.cash < l.price) return false;
  S.cash -= l.price;
  l.sold = true;
  ship(S, l.cap, 'swapmeet');
  return true;
}

export function acceptTrade(S) {
  const t = S.phase === 'market' && S.market.trade;
  if (!t || t.done || !capById(S, t.give)) return false;
  t.gave = capById(S, t.give);
  t.done = true;
  exchange(S, t.give, t);
  addRep(S, 1);
  return true;
}

/** One of yours for `cap`, `set` or `gear`, both by post. Yours goes today, and theirs comes with the next mail, or today in the week of the convention. A cap goes to the place on the board that yours had. */
function exchange(S, id, { cap, set, gear }) {
  const seat = S.board.indexOf(id);
  letGo(S, id);
  if (cap) ship(S, cap, 'swap', seat); else if (set) K.sendSet(S, set, nextMail(S)); else O.sendGear(S, gear, nextMail(S));
  rush(S);
}

/** Something you own: a cap or a keyset by its uid, or a keyboard, a mat or a bag of switches by its id. */
export const yours = (S, id) => capById(S, id) ?? S.keysets?.find((k) => k.uid === id) ?? S.owned?.find((g) => g.id === id);
/** Is it the only keyboard you'll have when tonight's deals are done? Your caps have to be on something, so nobody can have that one. */
export const onlyBoard = (S, id) => S.layouts.includes(id) && !S.layouts.some((l) => l !== id && !S.tables?.gone.includes(l));
/** It is somebody else's now. Whatever was in use makes way for the best of your others. */
function letGo(S, id) {
  if (capById(S, id)) { remove(S, id); return; }
  if (S.keysets.some((k) => k.uid === id)) K.letGo(S, id); else part(S, id);
  M.gone(S, id);
}

// --- r/mechmarket and the Discord ------------------------------------------------------------------------
// The rules are in mechmarket.js. These say when each can happen, and lend it what it needs.

const deal = (S) => ({
  cap: (sculpt) => makeCap(S, sculpt), like: (cap) => makeCap(S, undefined, editionOf(cap)), stray: (cap) => strayCap(S, cap && editionOf(cap)), flip: (it) => !!it.sculpt && flip(S, it),
  receive: (cap) => receive(S, cap), send: (cap, from) => ship(S, cap, from), remove: (id) => letGo(S, id), exchange: (id, it) => exchange(S, id, it),
  mine: (id) => (onlyBoard(S, id) ? null : yours(S, id)), similar: (...a) => similar(S, ...a),
});
/**
 * What somebody in the chat would swap for a keyset, a keyboard, a mat or switches of yours: another one worth about as much, which nobody
 * else offered. If they have a `cap` too, it can be that instead, or one of another kind, unless those are worth far more or less.
 */
function similar(S, mine, others, cap) {
  const d = dice(hash(`${rand(S)}`)), not = others.map((it) => (it.set ?? it.gear)?.id).filter(Boolean), kinds = [
    { is: (it) => !!it.uid, one: () => { const set = K.setWorth(S, d, mine.value, not); return set && { set }; } },
    ...[O.isBoard, O.isMat, O.isSwitch].map((is) => ({ is: (it) => !it.uid && is(it.id), one: () => { const gear = O.gearWorth(S, d, is, mine.value, not); return gear && { gear }; } }))];
  const more = cap ? [{ cap }, ...kinds.filter((k) => !k.is(mine)).map((k) => k.one())].filter((it) => { const worth = (it?.cap ?? it?.set ?? it?.gear)?.value; return worth > mine.value / 2 && worth < mine.value * 2; }) : [];
  return more.length ? d.pick(more) : kinds.find((k) => k.is(mine)).one();
}
const trading = (S) => S.phase === 'market' && !!S.market.chat;

export const canPost = (S) => trading(S) && M.canPost(S);
export const orderPost = (S, id) => trading(S) && M.order(S, id, deal(S));
/** Post or offer something of yours, by its id as `yours` has it. */
export const postSale = (S, id, ask) => {
  if (!canPost(S) || onlyBoard(S, id) || (typeof ask === 'number' && !P.wasNamed(S, id, ask)) || !M.postSale(S, yours(S, id), ask)) return false;
  const check = P.askedNow(S);
  if (check?.id === id) check.top = S.mm.post.top;           // a trade since then may have made people trust you a little more
  return true;
};
/** Show something of yours in the price check thread, once a week. Not when Reddit is dark. */
export const canCheck = (S) => trading(S) && S.news?.id !== 'blackout';
export const checkPrice = (S, id) => canCheck(S) && !onlyBoard(S, id) && P.askThread(S, yours(S, id));
/** Fill in the form of this week's interest check: 'yes', 'small' or 'same'. */
export const fillIn = (S, say) => S.phase === 'drops' && I.fillIn(S, say, () => addRep(S, 1));
export const postSearch = (S, sculpt) => canPost(S) && M.postSearch(S, sculpt);
export const takeFound = (S, id) => S.phase === 'mail' && M.takeFound(S, id, deal(S));
export const buyChat = (S, id) => trading(S) && M.buyNow(S, id, deal(S));
export const haggle = (S, id) => trading(S) && M.haggle(S, id);
export const offerCap = (S, id) => trading(S) && !onlyBoard(S, id) && M.offer(S, yours(S, id), deal(S));
/** Have you got what they'd swap by now, or is it in the post? A second one would be lost, so they keep theirs. Of caps you can have as many as you like. */
export const haveOffered = (S, id) => { const it = S.market.offers?.list.find((l) => l.id === id); return !!it && T.haveThis(S, it); };
export const swapCap = (S, id) => trading(S) && !haveOffered(S, id) && M.swap(S, id, deal(S));

// --- keyboards, mats and cases ------------------------------------------------------------------------------
// The real keyboards and the mats are in deskgear.js. The game's own keyboards only have a layout.

const setOutGear = (S) => { S.market.gear = O.openGear(S, { dark: S.news?.id === 'blackout', topre: wantsTopre(S) }); };
/** Buy a keyboard, a mat or a bag of switches, from Deskworks, a post or the chat. */
export const buyGear = (S, id) => S.phase === 'market' && O.orderGear(S, id, nextMail(S)) && rush(S);
export const useMat = (S, id) => S.phase !== 'over' && O.useMat(S, id);
export const useSwitch = (S, id) => S.phase !== 'over' && O.useSwitch(S, id);
/** Sell one to another collector. If your caps were on it, they move to the best of your other keyboards. */
export const gearPrice = (S, own) => Math.round(own.value * (S.phase === 'mail' ? RULES.dump : saleShare(S)));
export function sellGear(S, id) {
  const own = ['mail', 'market'].includes(S.phase) && S.owned.find((g) => g.id === id);
  if (!own || onlyBoard(S, id)) return false;
  S.cash += gearPrice(S, own);
  letGo(S, id);
  return true;
}
function part(S, id) {
  if (S.case === id) { S.case = null; return; }
  if (S.layout === id) moveTo(S, bestLayout(S, id));
  O.dropGear(S, id);
}

/** Move to another keyboard you own. Caps keep to their zones, or to their key if it is in none, and the rest go wherever there is room. */
export const useLayout = (S, id) => S.phase !== 'over' && moveTo(S, id);
/** Which of your keyboards does best with your caps, without the one that goes. */
function bestLayout(S, gone) { const rest = S.layouts.filter((l) => l !== gone), worth = rest.map((l) => tidied(S, l)); return rest[worth.indexOf(Math.max(...worth))]; }
/** This also happens when the season is over: you may go home from the convention without the keyboard that you came with. */
function moveTo(S, id) {
  if (!S.layouts?.includes(id) || S.layout === id) return false;
  const from = layoutOf(S), to = layoutCalled(id), board = Array(to.places).fill(null), left = [], strays = [];
  S.board.forEach((uid, slot) => {
    if (!uid) return;
    const zone = from.zones[from.zoneOf[slot]], key = from.seats[slot];
    // One in a zone looks for the same place in it, and the others for the same key.
    const seat = zone.id === 'rest' ? to.seats.findIndex((k, i) => k.w === key.w && k.legend === key.legend && k.right === key.right && board[i] === null) : zone.id === 'big' ? to.seats.findIndex((k, i) => k.w === key.w && k.row === key.row && k.legend === key.legend && board[i] === null) : to.zones.find((z) => z.id === zone.id)?.slots[zone.slots.indexOf(slot)] ?? -1;
    if (!stemFits(sizeOfCap(capById(S, uid)), to)) return;
    if (seat >= 0) board[seat] = uid; else if (zone.id === 'rest') strays.push(uid); else left.push(uid);
  });
  // Fill what is free with the caps that had to move, then with your best spares.
  const spare = shelf(S).sort((a, b) => presenceOf(b) - presenceOf(a)).map((c) => c.uid);
  for (const uid of [...left, ...spare, ...strays]) { const free = freeSeat(S, capById(S, uid), -1, board, to, strays.includes(uid)); if (free >= 0) board[free] = uid; }
  S.layout = id;
  S.board = board;
  O.moveSwitches(S);
  return true;
}

/** The keyboard or case that is on its way to you, if `id` is. */
export const coming = (S, id) => S.gear?.find((g) => g.id === id);
/** You have one case at a time, so you can only wait for one. */
export const caseComing = (S) => S.gear?.find((g) => C.CASES[g.id]);

export function buyLayout(S, id) {
  const k = LAYOUTS[id];
  if (S.phase !== 'market' || !k?.price || S.layouts.includes(id) || coming(S, id) || S.cash < k.price) return false;
  S.cash -= k.price;
  S.gear.push({ id, week: nextMail(S) });
  return rush(S);
}

/** How much Clout you would gain on another keyboard, with your caps arranged as well as they can be on both. `has` is the switches in it, if it isn't yours yet. */
export function tryLayout(S, id, has) {
  const owned = has && !O.ownsGear(S, id) ? [...S.owned, { id, switch: has }] : S.owned;
  const best = (layout) => { const T = { ...S, phase: 'market', board: [...S.board], layouts: [S.layout, layout], owned }; useLayout(T, layout); arrange(T); return scoreBoard(T).flex; };
  return best(id) - best(S.layout);
}

/**
 * How much Clout a real keyboard would add with your caps arranged on it and the switches it `has`, or a mat under the one in use, or switches in it, against what you have now.
 * With null for `id` it is nothing at all, and `has` says where: no 'mat', or in place of your 'switch' the ones your keyboard came with.
 */
export function tryGear(S, id, has) {
  // What you don't have yet comes with the mail, so it is the meetup of that week that counts.
  const T = id === null || O.ownsGear(S, id) ? S : { ...S, week: nextMail(S) };
  return O.isBoard(id) ? tryLayout(T, id, has) : O.deskFlex({ ...T, [id === null ? has : O.isMat(id) ? 'mat' : 'switch']: id }).flex - O.deskFlex(T).flex;
}

/** Caps that are yours and still on their way, wherever you got them. Nobody knows yet what is in a blind box, so those are left out. */
export const onTheWay = (S) => [...S.incoming.filter((p) => p.from !== 'box'), ...S.mm.parcels];

/**
 * How much Clout a cap would add, with your caps arranged as well as they can be with and
 * without it. What comes with the next mail counts as yours, because it will be there too,
 * but not what is in a blind box: that would give it away.
 * `giving` is the uid of the cap you would swap for it.
 */
export function tryCap(S, cap, giving) {
  const mine = [...S.caps, ...onTheWay(S).filter((p) => p.week <= S.week + 1).map((p) => p.cap)].filter((c) => c.uid !== cap.uid);
  const T = { ...S, caps: mine, board: [...S.board] };
  arrange(T);
  const now = scoreBoard(T).flex, was = T.board.indexOf(giving);
  // From here it goes as it does when you get one: it takes the free place, and you tidy up.
  T.caps = [...mine.filter((c) => c.uid !== giving), cap];
  if (was >= 0) T.board[was] = null;
  const slot = freeSeat(T, cap, was);
  if (slot >= 0) T.board[slot] = cap.uid;
  arrange(T);
  return scoreBoard(T).flex - now;
}

/** The season again, to try something out on. */
const copyOf = (S) => ({ ...S, phase: 'market', mm: { ...S.mm }, market: { ...S.market }, caps: [...S.caps], keysets: [...S.keysets], board: [...S.board], layouts: [...S.layouts], owned: [...S.owned], tables: structuredClone(S.tables) });

/** The Clout you could show tonight without something of yours, or with all of it if you don't say what. What you swap leaves the same day. */
export function without(S, id) {
  const T = copyOf(S);
  if (id !== undefined) letGo(T, id);
  arrange(T);
  return scoreBoard(T).flex;
}

const setOutCases = (S) => { S.market.cases = C.openCases(S, { dark: S.news?.id === 'blackout' }); };
/** Buy a case, from Deskworks, a post or the chat. */
export const buyCase = (S, id) => S.phase === 'market' && !caseComing(S) && C.orderCase(S, id, nextMail(S)) && rush(S);
/** The case you paid for comes, and your old one goes back to Deskworks. Or whoever you paid never sent it, and you get your money back. */
function bringCase(S) {
  const g = S.gear.find((x) => C.CASES[x.id] && x.week <= S.week);
  if (!g) return null;
  if (!C.caseCame(S, g)) { S.cash += g.price; return { id: g.id, refund: g.price }; }
  if (g.from) S.mm.trades++;
  return { id: g.id, back: newCase(S, g.id) };
}
/** From now on you use this one, and Deskworks takes your old one back, if you still have it. What they give you for it. */
function newCase(S, id) {
  const back = C.caseBack(S);
  S.cash += back;
  S.case = id;
  return back;
}
/** How much Clout this case would add, with your caps arranged as well as they can be with and without it: the best of those on the other keys would go in it. */
export function tryCase(S, id) {
  const best = (box) => { const T = { ...S, case: box, board: [...S.board] }; arrange(T); return scoreBoard(T).flex; };
  return best(id) - best(S.case);
}

// --- keycap sets -----------------------------------------------------------------------------------------
// The rules are in setmarket.js. These say when each can happen.

/** How much Clout your board would gain, laid out as it is now, with another set around it. */
export const tryOn = (S, own) => scoreBoard({ ...S, keysets: [{ uid: 0, ...own }], worn: own.uid ?? 0, mix: undefined }).flex - scoreBoard(S).flex;
export const wearSet = (S, uid) => S.phase !== 'over' && K.wear(S, uid);
/** The same for only the letters, modifiers or accents of one of yours, or with null of the set that came with the keyboard. 'all' is the whole of it. */
export const wearKeys = (S, part, uid) => (part === 'all' ? wearSet(S, uid) : S.phase !== 'over' && K.wearPart(S, part, uid));
/** What that would add, or null if those keys have another shape than the ones they'd be next to. */
export const tryKeys = (S, part, uid) => { const T = { ...S, phase: 'market' }; return wearKeys(T, part, uid) ? scoreBoard(T).flex - scoreBoard(S).flex : null; };
export const joinRun = (S, id, shop) => S.phase === 'drops' && K.join(S, id, shop);
export const buySet = (S, id) => S.phase === 'drops' && K.buyStock(S, id);
export const buyUsedSet = (S, id) => S.phase === 'market' && K.buySecondHand(S, id, nextMail(S)) && rush(S);
export const setPrice = (S, own) => Math.round(own.value * (S.phase === 'mail' ? K.SET_RULES.dump : saleShare(S)));
export function sellSet(S, uid) {
  const own = ['mail', 'market'].includes(S.phase) && S.keysets?.find((k) => k.uid === uid);
  if (!own) return false;
  S.cash += setPrice(S, own);
  letGo(S, uid);
  return true;
}

// --- meetup --------------------------------------------------------------------------------------------

/** What the convention hopes for: more every season, but never by so much at once that you couldn't keep up. */
const bigShow = (season) => RULES.targets.at(-1) * Math.sqrt(season);
/** The Clout that each meetup of a season hopes for. */
export const targetsOf = (season = 1) => (season < 2 ? RULES.targets : RULES.climb.map((part) => 5 * Math.round((bigShow(season - 1) * RULES.ease * (1 - part) + bigShow(season) * part) / 5)));
export const target = (S) => targetsOf(S.season)[S.week - 1];
/** And what next week's will. */
export const nextTarget = (S) => targetsOf(S.season)[S.week] ?? targetsOf(S.season + 1)[0];
/** The last meetup is the convention. */
export const isLast = (S) => S.week >= RULES.weeks;

/** What they give you if your board has the Clout: more at the convention. */
export const prizeOf = (S) => RULES.prize * (isLast(S) ? 4 : 1);

/** How theirs.js deals the regulars their things. One more every time that changes, because a season in progress has other people at its tables then. */
const DEAL = 2;
/** Somebody whose table you have been to: when that was first, where, and how many meetups you've seen them at. It changes nothing else, and it doesn't have to. */
export function meet(S, name) {
  if (S.phase !== 'meetup' || !name) return false;
  const now = `${S.season}/${S.week}`, was = (S.met[name] ??= { season: S.season, week: S.week, at: venueOf(S), times: 0 });
  if (was.last === now) return false;
  Object.assign(was, { times: was.times + 1, last: now });
  return true;
}

/** The names of everybody you know, those you have seen most often first. */
export const peopleMet = (S) => Object.entries(S.met).sort(([, a], [, b]) => b.times - a.times || a.season - b.season || a.week - b.week).map(([name]) => name);

/** How your board goes down, as it is now. */
function judge(S) {
  const { flex } = scoreBoard(S), passed = flex >= target(S);
  if (passed) { S.cash += prizeOf(S); S.stats.passed++; }
  S.result = { flex, target: target(S), passed };
}

/** Can you still change something on your table? Until you have shown it, you can. */
export const canAdjust = (S) => S.phase === 'meetup' && !!S.result && !S.result.told;
/** You have changed something, so what they are going to say of it may be different. */
export function judgeAgain(S) {
  if (!canAdjust(S)) return false;
  if (S.result.passed) { S.cash -= prizeOf(S); S.stats.passed--; }
  judge(S);
  return true;
}

export function goToMeetup(S) {
  if (S.phase !== 'market') return false;
  judge(S);
  S.phase = 'meetup';
  setOutPrizes(S);
  beginEvening(S);
  return true;
}

// --- dealing at the meetup --------------------------------------------------------------------------------
// The rules are in tables.js. You shake on it, and until you have shown your board everything changes hands there and
// then, because you may want to use it tonight. After that it stays on show, yours and theirs, until you go home.

export const canDeal = (S) => S.phase === 'meetup';
/** The money you can spend. The prize for tonight may be in `S.cash` before anybody has told you, and it is gone again if your board changes. */
export const purseOf = (S) => S.cash - (canAdjust(S) && S.result.passed ? prizeOf(S) : 0);

/** Your case, as something to deal with. */
const myCase = (S) => (C.caseOf(S) ? [{ id: S.case, value: C.caseValue(S.case) }] : []);
/** Something of yours that nobody has spoken for tonight: what `yours` can find, or your case by its id. `who` doesn't take back what they gave you. */
const ofMine = (S, id, who) => { const it = yours(S, id) ?? myCase(S).find((g) => g.id === id); return it && !T.isGone(S, it) && !onlyBoard(S, id) && !T.fromThem(S, who, it) ? it : null; };
/** Everything you could put on their table, or on anybody's if you don't say whose. */
export const spareAt = (S, who) => [...S.caps, ...S.keysets, ...S.owned, ...myCase(S)].filter((it) => !T.isGone(S, it) && !onlyBoard(S, it.id) && !(who && T.fromThem(S, who, it)));

/** Theirs, as `tables` keeps it until you go home. */
const gotten = (what, { price, ...thing }) => ({ what, thing });

/** Something is yours in the middle of the evening. It lies with your spares, for you to put on your board, unless it goes on that `seat`. */
function setDown(S, cap, seat = -1) {
  S.caps.push({ ...cap, week: S.week, raffle: false });
  (S.fresh ??= []).push(cap.uid);
  if (seat >= 0 && freeSeat(S, cap, seat) === seat) S.board[seat] = cap.uid;
}
/**
 * What you have shaken on changes hands: what you parted with is theirs, and what you got is yours. A cap goes where the one was that you
 * gave for it. When you go `home` it can also go in any other place that is free.
 */
function handOver(S, home = false) {
  const night = S.tables, seats = new Map(night.gone.map((id) => [id, S.board.indexOf(id)])), had = [...(night.had ?? [])];
  for (const id of night.gone) letGo(S, id);
  for (const got of night.got) {
    const { set, gear, for: gave } = got, cap = got.cap && { ...got.cap, uid: S.nextId++ };
    if (cap) { if (home) receive(S, cap, false, S.week, seats.get(gave)); else setDown(S, cap, seats.get(gave)); } else if (set) K.getSet(S, set); else if (C.CASES[gear.id]) newCase(S, gear.id); else O.getGear(S, gear);
    had.push({ ...got, ...(cap && { cap }) });
  }
  Object.assign(night, { got: [], gone: [], had });
}
/** Shake on it. As long as nobody has seen your board it is done there and then. */
function strike(S, who, deal) {
  T.shake(S, who, deal);
  if (canAdjust(S)) { handOver(S); judgeAgain(S); }
}

/** `purse` is the money you know you have. Until the verdict that is less than `S.cash` if you passed, because the prize is in there already. */
export function buyFrom(S, who, what, purse = purseOf(S)) {
  const it = canDeal(S) && T.theirs(S, who, what);
  if (!it?.price || purse < it.price || T.haveThis(S, it)) return false;
  S.cash -= it.price;
  strike(S, who, { got: gotten(what, it) });
  return true;
}

/** Each of them buys one thing a night. */
export function sellTo(S, who, id) {
  const mine = canDeal(S) && !T.dealtWith(S, who).sold && ofMine(S, id, who);
  if (!mine) return false;
  S.cash += T.worthTo(S, who, mine).price;
  if (mine.sculpt) flip(S, mine);
  strike(S, who, { gone: id, how: 'sold' });
  return true;
}

/** And swaps one. `purse` is as it is for `buyFrom`. */
export function swapWith(S, who, what, id, purse = purseOf(S)) {
  const mine = canDeal(S) && !T.dealtWith(S, who).swapped && ofMine(S, id, who), extra = mine ? T.evenUp(S, who, what, mine) : null;
  if (extra === null || (extra > 0 && purse < extra)) return false;
  const it = T.theirs(S, who, what);
  S.cash -= extra;
  strike(S, who, { got: gotten(what, it), gone: id, how: 'swapped' });
  return true;
}

/** Go home: whatever is still on show changes hands, and whoever you dealt with will say a word for you. */
function leave(S) {
  const night = S.tables;
  if (S.tonight?.took === 'word') S.known = [...S.known, ...newFaces(S)];              // so do the three that you brought together, if that's what you asked for
  if (S.event?.word) S.known = [...new Set([...S.known, ...S.event.word])];              // and whoever said they would, because you found their cap
  if (!night) return;
  handOver(S, true);
  S.known = [...new Set([...S.known, ...Object.keys(night.with)])];
  // They don't have it any more when you see them again.
  S.parted = { ...S.parted };
  for (const { from, what, set, gear } of night.had) S.parted[from] = [...(S.parted[from] ?? []), [S.week, set?.id ?? gear?.id ?? what]];
  S.tables = null;
}

/** The season as it will be once you have it, if you make one more `deal` with `who`: tonight, or when you are home if they have seen your board. */
function atHome(S, who, deal) {
  const N = copyOf(S);
  if (deal) T.shake(N, who, deal);
  if (canAdjust(S)) { if (N.tables) handOver(N, true); return N; }
  leave(N);
  const due = [...onTheWay(S).filter((p) => p.week <= S.week + 1).map((p) => p.cap), ...(S.poured && !S.poured.out ? [S.poured] : []), ...(S.event?.later ?? []).flatMap((g) => g.cap ?? [])];
  N.week = Math.min(S.week + 1, RULES.weeks);             // it is next week's meetup that it is for
  N.caps = [...N.caps, ...due.filter((c) => !N.caps.some((o) => o.uid === c.uid))];
  return N;
}
const tidied = (N, layout) => { const own = { ...N, phase: 'market', board: [...N.board] }; if (layout) useLayout(own, layout); arrange(own); return scoreBoard(own).flex; };
/** The Clout you'd have then as things stand, arranged as well as it can be. */
export const homeFlex = (S) => tidied(atHome(S));
/**
 * And with one more deal: `what` of theirs, if anything, for `mine`, a uid or an id, or for cash. A keyboard counts as if you'd use it,
 * unless your own is better, and so do a mat, switches and a keyset.
 */
export function dealFlex(S, who, { what, mine }) {
  const it = what !== undefined && T.theirs(S, who, what);
  return inUse(atHome(S, who, { ...(it && { got: gotten(what, it) }), ...(mine !== undefined && { gone: mine, how: 'sold' }) }), it || {});
}
/** The Clout of a season `N` that has just got `gear` or a `set`, if anything. It is put to use if that is better. */
function inUse(N, { gear, set }) {
  if (O.isMat(gear?.id) && O.matFlex(gear.id, K.facts(K.wornSet(N))) > O.deskFlex(N).mat) N.mat = gear.id;
  if (O.isSwitch(gear?.id) && O.goesIn(N.layout, gear.id) && O.switchFlex(gear.id) > O.switchFlex(O.inside(N))) N.switch = gear.id;
  const worn = set && N.keysets.findLast((k) => k.id === set.id);
  return Math.max(tidied(N), O.isBoard(gear?.id) ? tidied(N, gear.id) : 0, worn ? tidied({ ...N, worn: worn.uid }) : 0);
}
/** What it does to your Clout to swap something of yours, by its id, for `cap`, `set` or `gear` in the chat, once theirs has come and is in use if that is better. */
export function trySwap(S, id, it) {
  const N = atHome(S), now = tidied(N), seat = N.board.indexOf(id);
  letGo(N, id);
  if (it.cap) receive(N, it.cap, false, N.week, seat); else if (it.set) K.getSet(N, it.set); else O.getGear(N, it.gear);
  return inUse(N, it) - now;
}

// --- the casting bench ------------------------------------------------------------------------------------
// The rules are in workshop.js. The lamp sets it in a minute, so until you have shown your board it can still go on it.

/** Is there a bench at tonight's meetup? */
export const hasBench = (S) => S.phase === 'meetup' && !!VENUES[venueOf(S)].tables.pour;
/** And is there still something you can do at it? Everybody gets one mould. */
export const canPour = (S) => hasBench(S) && !S.poured && purseOf(S) >= RESIN;

/** The cap you would get. `twist` is how the resin settles. */
export function pourOf(S, { mould, a, b, way, name }, twist = 0) {
  const m = marketOf(mould), cap = { uid: 0, sculpt: mould, cw: { seed: seedOf({ a, b, way }, twist) }, name: tidyName(S, name) };
  return { ...cap, colour: colourFamily(colorwayOf(cap)), edition: 10, cast: true, retail: RESIN, value: CASTING.worth, presence: Math.round(CASTING.presence * m.flex), tier: m.tier, hype: hypeOf(mould, '').label };
}
/** Pay for the resin and pour it. */
export function pourCap(S, how) {
  if (!canPour(S) || !canMake(S, how)) return false;
  S.cash -= RESIN;
  S.poured = { ...pourOf(S, how, twistOf(S)), uid: S.nextId++ };
  // It lies with your spares, for you to put on your board. Once they have seen that, it stays at the bench until you go home.
  if (canAdjust(S)) { S.caps.push({ ...S.poured, week: S.week, raffle: false }); S.poured.out = true; judgeAgain(S); }
  return true;
}
/** How much Clout a cap would add to your board tonight, arranged as well as it can be with and without it. */
export function addsTonight(S, cap) {
  const T = { ...S, caps: S.caps.filter((c) => c.uid !== cap.uid), board: S.board.map((uid) => (uid === cap.uid ? null : uid)) };
  return without({ ...T, caps: [...T.caps, cap] }) - without(T);
}
/** Home with it. If you left it with your spares, it goes where there is room for it now, unless somebody else has it. */
function unmould(S) {
  const { poured } = S, cap = poured?.out && capById(S, poured.uid), free = cap && !S.board.includes(cap.uid) ? freeSeat(S, cap) : -1;
  if (free >= 0) S.board[free] = cap.uid;
  if (poured && !poured.out) receive(S, poured);
  delete S.poured;
}

// --- the raffle at the meetup ----------------------------------------------------------------------------
// The rules are in raffle.js. What you win is yours at once if nobody has seen your board, and otherwise it comes home with you.

/** A cap from a run of that size that is worth `most` at most, if one turns up in a dozen. `L` is the season with chance of its own, so that the raffles it deals stay the same. */
function capWorth(S, L, run, most) {
  const edition = EDITIONS.find((e) => e.size === run), seen = [...S.seen];
  let best;
  for (let tries = 0; tries < 12 && !(best?.cap.value <= most); tries++) {
    L.seen = [...seen];                                  // the ones that are not picked can still turn up in a raffle
    const cap = rand(L) < 0.6 ? makeCap(L, undefined, edition) : strayCap(L, edition);
    if (!best || cap.value < best.cap.value) best = { cap, seen: L.seen };
  }
  S.seen = best.seen;
  return best.cap;
}
function setOutPrizes(S) {
  const L = { ...S, rng: hash(`${S.seed}/${S.week}/prizes`) | 0 };
  S.door = D.open(S, VENUES[venueOf(S)].size, { cap: (run, most) => capWorth(S, L, run, most * grander(S)), set: (most) => K.prizeSet(S, most * grander(S)) });
  S.nextId = L.nextId;
}
/** A cap or a set that you have won is yours, once. */
function takePrize(S, p) {
  if (p.given || p.cash) return;
  p.given = true;
  if (p.kind === 'cap') setDown(S, p.cap); else K.receivePrize(S, p);
}
export function drawPrize(S) {
  const p = D.draw(S);
  if (p?.mine && canAdjust(S)) { takePrize(S, p); judgeAgain(S); }
  return p;
}

// --- what else there is to do that evening ------------------------------------------------------------------
// evening.js says which it is: a card with things to find, from hunt.js, or a swap that goes round, from threeway.js.
// `people` are the keyboards at the meetup without yours, as meetup.js makes them, and `who` is one of them.

function beginEvening(S) {
  const what = eveningOf(S);
  beginEvent(S);
  delete S.tonight;
  if (what === 'card') S.tonight = { what, asked: {} };
  if (what === 'swap') {
    const L = { ...S, rng: hash(`${S.seed}/${S.week}/thanks`) | 0 }, cap = capWorth(S, L, 25, Trio.SWAP.most(S.week) * grander(S));
    S.tonight = { what, heard: {}, told: [], tries: Trio.SWAP.tries, cap };
    S.nextId = L.nextId;
  }
}
/** Ask somebody to sign your card for something. It may be worth a ticket. */
export function signCard(S, people, who, id) {
  const said = H.sign(S, people, who, id);
  for (let n = said?.tickets ?? 0; n > 0; n--) D.oneMore(S.door);
  return said;
}
/** Ask somebody the next thing about the cap they're after. */
export const askAbout = (S, who) => Trio.hear(S, who);
/** Bring three people together. If it works they want to give you something. */
export const bringTogether = (S, people, names) => Trio.introduce(S, people, names);
/** Which of the three don't vouch for you yet. */
export const newFaces = (S) => (S.tonight?.done ?? []).filter((name) => !S.known.includes(name));
/** What you can have for it: money between them, a cap, or that they vouch for you from next week. Without an answer it's the money. */
export function takeThanks(S, what) {
  if (S.phase !== 'meetup' || !S.tonight?.done || S.tonight.took || !['cash', 'cap', 'word'].includes(what) || (what === 'word' && !newFaces(S).length)) return false;
  S.tonight.took = what;
  if (what === 'cash') S.cash += Trio.SWAP.cash(S.week);
  if (what === 'cap' && canAdjust(S)) { giveThanks(S); judgeAgain(S); }
  return true;
}
/** The cap that you picked is yours, once. */
function giveThanks(S) {
  const { tonight } = S;
  if (tonight?.took !== 'cap' || tonight.given) return;
  tonight.given = true;
  setDown(S, tonight.cap);
}
/** What you take home for it, in a few words. Null if that's nothing, or if you have it already. */
export const thanksFor = ({ tonight, week, caps }) => (!tonight?.done || (tonight.given && !caps.some((c) => c.uid === tonight.cap.uid)) ? null : tonight.took === 'cap' ? `${tonight.cap.name} for your help` : tonight.took === 'word' ? 'three people\'s good word' : tonight.took ? null : `$${Trio.SWAP.cash(week)} for your help`);
// --- the places with something of their own to do ------------------------------------------------------------
// strays.js has the rules for the cat café, unclaimed.js for the shelf at The Sorting Office and fair.js for the funfair.
// Nothing there can go wrong: the worst that happens is that you get less.

/** Caps for an evening like that, each by another maker: `list` has how big a run each is from, and the most and the least that it's worth. `L` is the season with chance of its own. */
function capsLike(S, L, list) {
  const makers = new Set();
  return list.map(({ run, most, least = most * 0.4 }) => {
    const edition = EDITIONS.find((e) => e.size === run), seen = [...S.seen];
    let best;
    for (let tries = 0; tries < 60 && best?.off !== 0; tries++) {
      L.seen = [...seen];
      const cap = toFit(S, strayCap(L, edition)), off = (cap.value > most * grander(S) ? 2 : cap.value < least ? 1 : 0) + (makers.has(makerOf(cap)) ? 1 : 0) + (sizeOfCap(cap).u > 1.5 ? 1 : 0);
      if (!best || off < best.off || (off === best.off && cap.value < best.cap.value)) best = { cap, off, seen: L.seen };
    }
    S.seen = best.seen;
    makers.add(makerOf(best.cap));
    return best.cap;
  });
}
function beginEvent(S) {
  delete S.event;
  const what = VENUES[venueOf(S)].event;
  if (!what) return;
  const L = { ...S, rng: hash(`${S.seed}/${S.week}/event`) | 0 };
  if (what === 'strays') S.event = { what, back: [], no: {}, cap: capsLike(S, L, [{ run: 25, most: Cats.STRAYS.most }])[0] };
  if (what === 'post') S.event = { what, ...Shelf.dealt(S), caps: capsLike(S, L, Shelf.SENT), looked: {} };
  if (what === 'fair') {
    const caps = capsLike(S, L, [...Fair.CAUGHT, ...Fair.SHELF.filter((p) => p.kind === 'cap')]), prizes = caps.splice(Fair.CAUGHT.length), d = dice(hash(`${S.seed}/${S.week}/shelf`));
    // Neither what you have, nor what is in the raffle.
    const mats = Object.values(MATS).filter((m) => !T.haveIt(S, m.id) && m.price >= 20 && m.price <= 45), mat = mats.length ? d.pick(mats) : null, set = K.setWorth(S, d, Fair.SHELF.find((p) => p.kind === 'set').most * 0.7, S.door.prizes.flatMap((p) => p.set ?? []));
    const shelf = Fair.SHELF.map(({ kind, tokens }) => (kind === 'cap' ? { kind, tokens, cap: prizes.shift() } : kind === 'mat' ? mat && { kind, tokens, gear: { id: mat.id, value: Math.round(mat.price * 0.7) } } : set && { kind, tokens, set })).filter(Boolean);
    S.event = { what, tokens: Fair.FAIR.tokens, pit: Fair.pitOf(S), caps, caught: [], scale: Fair.onScale(S), guesses: [], trays: Fair.trays(S), felt: [], shelf };
  }
  S.nextId = L.nextId;
}
/** It is yours: a cap, a keyset or something for your desk. */
const hand = (S, { cap, set, gear }, home) => { if (cap) { if (home) receive(S, cap); else setDown(S, cap); } else if (set) K.getSet(S, set); else O.getGear(S, gear); };
/** Something you got that evening. If nobody has seen your board yet it is yours at once, and otherwise it comes home with you. `from` is where you got it. */
function award(S, it, from) {
  (S.event.got ??= []).push({ from, name: it.cap?.name ?? O.about(it.gear?.id)?.name ?? KEYSETS[it.set.id].name, ...(it.cap && { uid: it.cap.uid }) });
  if (canAdjust(S)) { hand(S, it); judgeAgain(S); } else (S.event.later ??= []).push(it);
}

/** Hold a cap from the basket out to somebody. Null if you can't, and otherwise whether it's theirs, how they thank you, and whether it got you a ticket for the raffle. */
export function giveBack(S, people, nth, name) {
  const yes = Cats.offer(S, people, nth, name);
  if (!yes) return yes === null ? null : { yes };
  // Somebody who vouches for you already can't do that twice.
  const { gives: way } = people.find((p) => p.name === name).lost, gives = way === 'word' && S.known.includes(name) ? 'cash' : way, ticket = Cats.flawless(S) && !S.door.drawn;
  (S.event.thanks ??= {})[name] = gives;
  if (gives === 'cash') S.cash += Cats.STRAYS.cash(S.week);
  if (gives === 'cap') award(S, { cap: S.event.cap }, 'for your help');
  if (gives === 'word') S.event.word = [name];
  if (ticket) D.oneMore(S.door);
  return { yes, gives, ticket };
}

/** What is in the post for you and comes next Mail Day, if tonight's meetup is where it gets sorted. Nobody can say yet when a group buy will come. */
export function inPost(S) {
  const due = (p) => p.week <= S.week + 1;
  return { caps: [...S.incoming, ...S.mm.parcels].filter(due), sets: S.orders.filter((o) => o.made && o.own && o.due <= S.week + 1), gear: S.gear.filter(due) };
}
/** Can you pick that up? Once they have seen your board it may as well come by post. */
export const canCollect = (S) => S.event?.what === 'post' && canAdjust(S) && Object.values(inPost(S)).some((list) => list.length);
/** Pick it all up. It goes as it would on Mail Day, and what nobody ever sent is paid back. */
export function collectPost(S) {
  if (!canCollect(S)) return false;
  const { sets, gear } = inPost(S), had = { caps: S.caps.length, sets: S.keysets.length }, here = [], back = [], next = S.week + 1;
  const own = (cap, seat) => { const free = freeSeat(S, cap, seat ?? -1); S.caps.push({ ...cap, week: cap.week ?? S.week, raffle: !!cap.raffle }); (S.fresh ??= []).push(cap.uid); if (seat >= 0 && free === seat) S.board[seat] = cap.uid; };
  for (const { cap, seat } of S.incoming.filter((p) => p.week <= next)) own(cap, seat);
  S.incoming = S.incoming.filter((p) => p.week > next);
  for (const p of M.fetchParcels(S, next, (cap) => own(cap))) back.push({ name: p.cap.name, refund: p.price });
  S.gear = S.gear.filter((g) => !gear.includes(g));
  for (const g of gear) {
    const box = !!C.CASES[g.id], came = LAYOUTS[g.id] ? true : box ? C.caseCame({ ...S, week: next }, g) : O.cameThrough({ ...S, week: next }, g);
    if (!came) { S.cash += g.price; back.push({ name: (LAYOUTS[g.id] ?? O.about(g.id)).name, refund: g.price }); continue; }
    if (box) { if (g.from) S.mm.trades++; newCase(S, g.id); } else if (LAYOUTS[g.id]) S.layouts.push(g.id); else O.getGear(S, g);
    here.push(g.id);
  }
  S.orders = S.orders.filter((o) => !sets.includes(o));
  for (const o of sets) K.getSet(S, { id: o.set, ...o.own });
  S.event.fetched = { caps: S.caps.slice(had.caps).map((c) => c.uid), sets: S.keysets.slice(had.sets).map((k) => k.uid), gear: here, back };
  judgeAgain(S);
  return true;
}
/** Keep one of the parcels that nobody came for. Gives the cap that was in it, or null. */
export function keepParcel(S, nth) {
  const { event } = S;
  if (!Shelf.canKeep(S) || event.order[nth] === undefined) return null;
  event.kept = nth;
  const cap = event.caps[event.order[nth]];
  award(S, { cap }, 'from the shelf');
  return cap;
}

/** Let the claw down at `x`. Gives the cap that it brings up, false if it is empty, or null if you can't. */
export function grabCap(S, x) {
  const at = Fair.grab(S, x);
  if (at === null || at < 0) return at === null ? null : false;
  award(S, { cap: S.event.caps[at] }, 'from the claw machine');
  return S.event.caps[at];
}
/** Spend tokens on one of the prizes. */
/** You may have the same mat or keyset by now, off somebody's table. Then it stays on the shelf. */
export const havePrize = (S, i) => T.haveThis(S, S.event.shelf[i]);
export const canBuyPrize = (S, i) => Fair.canBuy(S, i) && !havePrize(S, i);
export function buyPrize(S, i) {
  if (!canBuyPrize(S, i)) return false;
  const { tokens, cap, set, gear } = S.event.shelf[i];
  S.event.tokens -= tokens;
  S.event.shelf[i].sold = true;
  award(S, { cap, set, gear }, 'from the prize stall');
  return true;
}
/** What you take home from it, in a few words for each: what you still have, and the money for your last tokens. */
export function eventHaul(S) {
  const { got = [], later = [], tokens = 0, thanks } = S.event ?? {}, has = ({ uid }) => uid === undefined || !!capById(S, uid) || later.some((g) => g.cap?.uid === uid);
  const mine = got.filter(has), and = (all) => (all.length > 1 ? `${all.slice(0, -1).join(', ')} and ${all.at(-1)}` : all[0]);
  return [...[...new Set(mine.map((g) => g.from))].map((from) => `${and(mine.filter((g) => g.from === from).map((g) => g.name))} ${from}`), tokens && `$${tokens * Fair.FAIR.change} for your last tokens`, Object.values(thanks ?? {}).includes('word') && 'somebody\'s good word'].filter(Boolean);
}
function endEvent(S) {
  for (const it of S.event?.later ?? []) hand(S, it, true);
  S.cash += (S.event?.tokens ?? 0) * Fair.FAIR.change;
  delete S.event;
}

/** The end of it. */
function endEvening(S) {
  endEvent(S);
  const { done, took, cap, given } = S.tonight ?? {};
  if (done && !took) takeThanks(S, 'cash');
  if (took === 'cap' && !given) receive(S, cap);
  delete S.tonight;
}

/** Home from a meetup, with everything you won and swapped for. */
function goHome(S) {
  C.scuff(loose(S).filter((c) => c.uid !== S.poured?.uid && !S.fresh?.includes(c.uid)));      // what you got tonight goes home in its own little bag
  K.useSet(S);
  leave(S);
  // Whatever you left with your spares goes where there is room for it now, unless somebody else has it.
  for (const cap of (S.fresh ?? []).map((uid) => capById(S, uid))) if (cap && !S.board.includes(cap.uid)) { const free = freeSeat(S, cap); if (free >= 0) S.board[free] = cap.uid; }
  delete S.fresh;
  unmould(S);
  endEvening(S);
  for (const p of S.door?.taken ? [] : D.wins(S.door).filter((w) => !w.given)) if (p.kind === 'cap') receive(S, p.cap); else if (p.kind === 'set') K.receivePrize(S, p);
}

/** The caps you'll have once you are home from the meetup, without what you sold there and with what you won. */
export function capsAtHome(S) { const N = structuredClone(S); goHome(N); return N.caps; }

/** On to the next week. After the convention the season is over, and it stays that way, with your keyboard as it was scored, until you begin the next one. */
export function nextWeek(S) {
  if (S.phase !== 'meetup') return false;
  while (D.draw(S));                                       // whatever you haven't seen drawn is drawn without you
  S.stats.prizes = (S.stats.prizes ?? 0) + D.wins(S.door).length;
  if (isLast(S)) { Object.assign(S, { phase: 'over', finished: !!S.result?.passed, ending: !S.ended }); return true; }
  goHome(S);
  startWeek(S);
  return true;
}
/** The first convention closes the story that the blind bag opened, and it is only told once. */
export const closeStory = (S) => { S.ending = false; S.ended = true; };
