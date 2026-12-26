// Your collection: a checklist of every artisan, keycap set, switch, keyboard, deskmat and artisan case there
// is to find, and how close you have come to each. The places where the meetups are have a list as well. It is
// kept apart from the season, so a season that ends, or is dealt again, takes nothing off it.
//
// 1  seen online       it was on a site that you opened
// 2  seen at a meetup  you leaned in over the table it was on
// 3  owned             it has been yours, even if you have sold it since
//
// Nobody sells a place, so those have two steps, which are kept as 2 and 3: you have been there, and your
// keyboard had the Clout that they expected of it.
//
// How far you've got with a thing is the highest of these, and each is noted by itself: something you
// bought unseen can still be found on a table. collectionscreen.js shows it. No DOM and no season
// rules in here.

import { SCULPTS, MODELLED } from '../caps/sculpts.js';
import { COLORWAYS } from '../caps/colorways/colorways.js';
import { KEYSETS } from '../gear/keysets/keysets.js';
import { SWITCHES, inBoards } from '../gear/switches/switches.js';
import { REALS } from '../gear/boards/realboards.js';
import { MATS } from '../gear/mats/deskmats.js';
import { marketOf } from '../season/market.js';
import { NAMELESS, RULES, canDeal } from '../season/season.js';
import { SITES } from '../season/community.js';
import { broughtBy } from '../meetup/meetup.js';
import { isBoard, isCase, isMat, isSwitch } from '../gear/deskgear.js';
import { CASE_IDS } from '../gear/cases.js';
import { PLACES } from '../meetup/hall/venues.js';
import { offersOf } from '../meetup/tables.js';

export const SAVE = 'resin-lyfe-collection';
export const ONLINE = 1, MEETUP = 2, OWNED = 3;
export const STEPS = [null, { name: 'Seen online', short: 'Online' }, { name: 'Seen at a meetup', short: 'Meetup' }, { name: 'Owned', short: 'Owned' }];
const VISITS = [null, null, { name: 'Been there', short: 'Been' }, { name: 'Beat the target', short: 'Beat it' }];
/** What the steps are called for a kind of thing. There is none where it says null. */
export const stepsOf = (kind) => (kind === 'place' ? VISITS : STEPS);

// --- what there is to find -------------------------------------------------------------------

const named = (id) => COLORWAYS[id].filter((cw) => !NAMELESS.test(cw.name));
/** Nobody ever lists a sculpt whose colorways have no names, unless its maker sells for a season. Those that never turn up are left off. */
const turnsUp = (id) => named(id).length > 0 || (['grail', 'flagship', 'high', 'solid', 'small'].includes(marketOf(id).tier) && (MODELLED.includes(id) || SCULPTS[id].count >= 12));

/** Every kind of thing, and the ids of all there is of it. `short` is for a phone. The keycaps that came with your keyboard were never found. */
export const KINDS = {
  cap: { name: 'Artisans', one: 'artisan', all: Object.keys(SCULPTS).filter(turnsUp) },
  set: { name: 'Keysets', one: 'keyset', all: Object.keys(KEYSETS).filter((id) => !KEYSETS[id].plain) },
  switch: { name: 'Switches', one: 'switch', all: Object.keys(SWITCHES) },
  board: { name: 'Keyboards', short: 'Boards', one: 'keyboard', all: Object.keys(REALS) },
  mat: { name: 'Deskmats', short: 'Mats', one: 'deskmat', all: Object.keys(MATS) },
  case: { name: 'Cases', one: 'case', all: CASE_IDS },
  place: { name: 'Places', one: 'place', all: PLACES },
};
const known = Object.fromEntries(Object.entries(KINDS).map(([kind, { all }]) => [kind, new Set(all)]));

/** The artisans of each maker, as [name, ids]. */
export const MAKERS = [...KINDS.cap.all.reduce((m, id) => m.set(SCULPTS[id].maker, [...(m.get(SCULPTS[id].maker) ?? []), id]), new Map())];

/** Things of a kind put together by `of`, as [name, ids]. Whoever has fewer than `few` is under `rest`. */
function together(kind, of, few = 1, rest = '') {
  const by = new Map(), small = [];
  for (const id of KINDS[kind].all) by.set(of(id), [...(by.get(of(id)) ?? []), id]);
  for (const [name, ids] of by) if (ids.length < few) { small.push(...ids); by.delete(name); }
  return small.length ? [...by, [rest, small]] : [...by];
}
const WIDE = [['40', '40% and smaller'], ['60', '60%'], ['65', '65%'], ['75', '75%'], ['tkl', 'Tenkeyless'], ['full', 'With a number pad'], ['alice', 'Alice and bent']], sizeOf = (b) => (b.size === 'tkl' && b.layout.w > 18.6 ? 'full' : b.size);
/** Each kind in parts, because there are too many of most things for one list, though not of cases and places: `one` and `many` are what a part is called, and `list` is [name, ids]. */
export const PARTS = {
  cap: { one: 'maker', many: 'makers', list: MAKERS },
  set: { one: 'maker', many: 'makers', list: together('set', (id) => KEYSETS[id].maker, 2, 'Other makers') },
  switch: { one: 'brand', many: 'brands', list: together('switch', (id) => SWITCHES[id].by.split(/ (?:and|with) |, /)[0], 3, 'Smaller brands') },
  board: { one: 'size', many: 'sizes', list: ((all) => WIDE.flatMap(([size, name]) => all.filter(([s]) => s === size).map(([, ids]) => [name, ids])))(together('board', (id) => sizeOf(REALS[id]))) },
  mat: { one: 'seller', many: 'sellers', list: together('mat', (id) => (MATS[id].seller ?? MATS[id].by).split(/ and |, /)[0], 3, 'Everyone else') },
};

const buyable = new Set([...inBoards(), ...Object.values(REALS).flatMap((b) => b.takes ?? [])]);
/** Some switches are neither sold loose nor in any keyboard that you can buy, so the switch tester is as near as you get to those. */
export const mostOf = (kind, id) => (kind === 'switch' && !buyable.has(id) ? MEETUP : OWNED);

const listed = new Map();
/** The colorways a sculpt has, by name. The ones that the game makes up when a sculpt has run out are not among them. */
export function colorwaysOf(id) {
  if (!listed.has(id)) listed.set(id, new Set(named(id).map((cw) => cw.name)));
  return listed.get(id);
}

// --- the record ----------------------------------------------------------------------------------

/**
 * seasons  the seeds of the seasons you have played, in order
 * found    by kind and id: `at`, which says when you got to each step as [season, week], and for a sculpt `cw`,
 *          the highest step for each of its colorways
 * fresh    what has moved up since you last looked, as "kind/id"
 * runs     how each season went, in order, which is what `record` keeps. Playing the same one again is another run
 */
export const blank = () => ({ version: 1, seasons: [], runs: [], found: { cap: {}, set: {}, switch: {}, board: {}, mat: {}, case: {}, place: {} }, fresh: [] });

/** Read a saved one. Anything that isn't one makes an empty one. */
export function read(text) {
  const book = blank();
  let was = null;
  try { was = JSON.parse(text); } catch { /* start again */ }
  if (was?.version !== 1) return book;
  if (Array.isArray(was.seasons)) book.seasons = was.seasons;
  if (Array.isArray(was.fresh)) book.fresh = was.fresh;
  for (const kind in book.found) for (const [id, one] of Object.entries(was.found?.[kind] ?? {})) if (Array.isArray(one?.at)) book.found[kind][id] = one;
  book.runs = Array.isArray(was.runs) ? was.runs.filter((r) => r && typeof r === 'object') : before(book);
  return book;
}
/** From before runs were kept, all there is to go by is the last week in which each season found something. */
function before(book) {
  const weeks = book.seasons.map(() => 1);
  for (const kind in book.found) for (const { at } of Object.values(book.found[kind])) for (const when of at) if (when && when[0] <= weeks.length) weeks[when[0] - 1] = Math.max(weeks[when[0] - 1], when[1]);
  return weeks.map((week, i) => ({ seed: book.seasons[i], at: 0, week }));
}

/** Another tab may have found things too. What either of them has goes in `book`. */
export function merge(book, other) {
  if (other.seasons.length > book.seasons.length) book.seasons = [...other.seasons];
  other.runs.forEach((run, i) => { if (!book.runs[i] || run.at > book.runs[i].at) book.runs[i] = run; });
  for (const kind in book.found) {
    for (const [id, one] of Object.entries(other.found[kind])) {
      const mine = (book.found[kind][id] ??= { at: [] });
      one.at.forEach((when, i) => { mine.at[i] ??= when; });
      for (const [name, step] of Object.entries(one.cw ?? {})) (mine.cw ??= {})[name] = Math.max(mine.cw[name] ?? 0, step);
    }
  }
  return book;
}

const has = (one, step) => !!one?.at[step - 1];
/** How far you've got with it: 0 if you have never seen it. */
export const stepOf = (book, kind, id) => { const one = book.found[kind][id]; return [OWNED, MEETUP, ONLINE].find((step) => has(one, step)) ?? 0; };
/** When you got to a step, as { season, week }, or null. */
export const whenOf = (book, kind, id, step) => { const when = book.found[kind][id]?.at[step - 1]; return when ? { season: when[0], week: when[1] } : null; };
/** The colorways of a sculpt that you have found, as [name, step], the ones you've had first. */
export const foundColorways = (book, id) => Object.entries(book.found.cap[id]?.cw ?? {}).sort((a, b) => b[1] - a[1]);

/** Which of your seasons this is, from 1. */
function seasonOf(book, S) {
  if (book.seasons.at(-1) !== S.seed) book.seasons.push(S.seed);
  return book.seasons.length;
}

/** Note that you have got to `step` with each of `things`, which are [kind, id, colorway, week]. Without a week it is this one. Returns whether anything is new. */
export function note(book, S, step, things) {
  let changed = false;
  for (const [kind, id, colorway, week = S.week] of things) {
    if (!known[kind].has(id)) continue;
    const was = stepOf(book, kind, id), one = (book.found[kind][id] ??= { at: [] });
    if (!has(one, step)) {
      for (let i = 0; i < step; i++) one.at[i] ??= null;
      one.at[step - 1] = [seasonOf(book, S), week];
      changed = true;
    }
    if (kind === 'cap' && colorwaysOf(id).has(colorway) && !((one.cw ??= {})[colorway] >= step)) { one.cw[colorway] = step; changed = true; }
    if (step > was && !book.fresh.includes(`${kind}/${id}`)) book.fresh.push(`${kind}/${id}`);
  }
  return changed;
}

// --- your seasons ----------------------------------------------------------------------------------

const PHASES = ['drops', 'mail', 'market', 'meetup', 'over'];
/**
 * Keep how this season is going. It starts to count when you open the bag, and a verdict only once you have been told.
 * Returns whether anything is different.
 *
 * at       how far along it was, so that a season that is back at the start is known to be another run
 * week     the last week you got to          ended   'made it' or 'lost'
 * met      meetups you showed your board at  passed  and how many of those went well
 * clout    the most your board had at one    best    your most valuable cap, as { name, sculpt, value }
 * entered, won, prizes                       raffles, the ones you won, and what you won at the meetups
 */
export function record(book, S) {
  if (S.bag) return false;
  const at = S.week * PHASES.length + PHASES.indexOf(S.phase), told = !!S.result && (S.result.told || S.phase === 'over'), last = book.runs.at(-1), { stats = {} } = S;
  const again = !last || last.seed !== S.seed || at < last.at || (last.ended && S.phase !== 'over'), was = again ? {} : last;
  const best = (S.caps ?? []).reduce((a, { name, sculpt, value }) => (value > (a?.value ?? 0) ? { name, sculpt, value } : a), was.best);
  const run = {
    seed: S.seed, at, week: Math.max(S.week, was.week ?? 0), met: S.week - (told ? 0 : 1), passed: (stats.passed ?? 0) - (S.result?.passed && !told ? 1 : 0),
    entered: stats.entered ?? 0, won: stats.won ?? 0, prizes: stats.prizes ?? 0,
    ...(told || was.clout ? { clout: Math.max(was.clout ?? 0, told ? S.result.flex : 0) } : {}), ...(best && { best }), ...(S.phase === 'over' && { ended: S.finished ? 'made it' : 'lost' }),
  };
  if (JSON.stringify(run) === JSON.stringify(last)) return false;
  if (again) book.runs.push(run); else book.runs[book.runs.length - 1] = run;
  return true;
}

/** All your seasons together. A season from before they were kept only counts as one, with the week it got to. */
export function career(book) {
  const { runs } = book, sum = (what) => runs.reduce((a, r) => a + (r[what] ?? 0), 0), most = (what) => runs.reduce((a, r) => Math.max(a, r[what] ?? 0), 0);
  return { seasons: runs.length, made: runs.filter((r) => r.ended === 'made it').length, week: Math.min(RULES.weeks, most('week')), met: sum('met'), passed: sum('passed'),
    entered: sum('entered'), won: sum('won'), prizes: sum('prizes'), clout: most('clout'), best: runs.reduce((a, r) => ((r.best?.value ?? 0) > (a?.value ?? 0) ? r.best : a), null) };
}

// --- how it's going --------------------------------------------------------------------------------

/** How many of a kind, or of some of its `ids`, are at each step: [not seen, online, meetup, owned], with `all` and `found`. */
export function tally(book, kind, ids = KINDS[kind].all) {
  const n = [0, 0, 0, 0];
  for (const id of ids) n[stepOf(book, kind, id)]++;
  return { n, all: ids.length, found: ids.length - n[0] };
}
/** The same for everything together. Nobody owns a place, so those are not in `n`: `places` is how many you have been to. */
export function total(book) {
  const each = Object.keys(KINDS).map((kind) => tally(book, kind)), places = tally(book, 'place');
  return { n: [0, 1, 2, 3].map((i) => each.reduce((a, t) => a + t.n[i], 0) - places.n[i]), all: each.reduce((a, t) => a + t.all, 0), found: each.reduce((a, t) => a + t.found, 0), places: places.found };
}
/** How many things you had never seen before the season you're in. */
export function newThisSeason(book, S) {
  const now = book.seasons.length;
  if (book.seasons.at(-1) !== S.seed) return 0;
  return Object.keys(KINDS).reduce((sum, kind) => sum + Object.entries(book.found[kind]).filter(([id, one]) => known[kind].has(id) && one.at.every((when) => !when || when[0] === now)).length, 0);
}

// --- what is in front of you -------------------------------------------------------------------------

/** One that was rolled or that you cast yourself has a name of its own, and even if that is the name of a real colorway, it isn't that one. */
const asFound = (cap) => ['cap', cap.sculpt, cap.cw?.seed === undefined ? cap.name : undefined];
const caps = (list) => (list ?? []).filter((x) => x?.cap).map(({ cap }) => asFound(cap));
const sets = (list) => (list ?? []).map(({ set }) => ['set', set]);
const kindOf = (id) => (isBoard(id) ? 'board' : isSwitch(id) ? 'switch' : isCase(id) ? 'case' : 'mat');
/** Keyboards, mats and switches that are listed. A listing for a keyboard says what switches are in it. */
const gear = (list) => (list ?? []).flatMap((l) => [[kindOf(l.item), l.item], ...(l.switch ? [['switch', l.switch]] : [])]);

/** What people would swap for something of yours. */
const offered = (list) => (list ?? []).flatMap((l) => (l.cap ? caps([l]) : l.set ? [['set', l.set.id]] : gear([{ item: l.gear.id, switch: l.gear.switch }])));

/** Everything on a site, by the id of its tab. `shelf` is what Deskworks is showing. It has a page for a case that is sold out, too, but only what is for sale counts. */
export function onSite(S, site, shelf) {
  if (S.phase === 'drops') return site === 'setlist' ? sets(S.shop) : caps(S.drops.filter(SITES.find((s) => s.id === site)?.holds ?? (() => false)));
  if (S.phase === 'mail') return caps([...S.mail.draws, ...(S.mail.deals ?? [])]);
  const m = S.market;
  if (S.phase !== 'market' || !m) return [];
  switch (site) {
    case 'sale': return caps(m.listings);
    case 'keysets': return sets(m.keysets);
    case 'mechmarket': return [...caps(m.posts), ...gear(m.gear?.reddit), ...gear(m.cases?.reddit)];
    case 'discord': return [...caps(m.chat), ...caps([m.trade]), ...offered(m.offers?.list), ...gear(m.gear?.discord), ...gear(m.cases?.discord)];
    case 'gear': return gear(shelf === 'cases' ? m.cases?.shop : (m.gear?.shop ?? []).filter((l) => ({ mats: isMat, switches: isSwitch }[shelf] ?? isBoard)(l.item)));
    default: return [];
  }
}

/** Everything on one of the tables at a meetup. `stop` is one of meetup.js's stops. Whoever has a case, or one to part with, has it beside their keyboard. */
export function onTable(stop, S) {
  const { id, own, drops, samples, kind } = stop, { door } = S, box = kind !== 'board' || id === 'you' ? null : own.case ?? (canDeal(S) ? offersOf(S, stop).case?.id : null);
  if (id === 'you') return [];
  if (kind === 'raffle') return [...caps(door?.prizes), ...sets(door?.prizes.filter((p) => p.set))];
  if (samples) return samples.map((s) => ['switch', s]);
  if (S.event) {
    const { event: e } = S, all = (list) => caps(list.map((cap) => ({ cap })));
    if (kind === 'strays') return all(stop.found.map((f) => f.cap));
    if (kind === 'parcels') return all(e.caps);
    if (kind === 'claw') return all(e.caps);
    if (kind === 'weigh') return e.scale.slice(0, e.guesses.length + 1).map((b) => ['board', b]);
    if (kind === 'feel') return e.felt.flatMap((_, i) => e.trays[i]).map((s) => ['switch', s]);          // you don't know which they are until you have guessed
    if (kind === 'prizes') return [...all(e.shelf.flatMap((p) => p.cap ?? [])), ...e.shelf.flatMap((p) => (p.set ? [['set', p.set.id]] : [])), ...gear(e.shelf.flatMap((p) => (p.gear ? { item: p.gear.id } : [])))];
  }
  if (!own) return caps(drops);
  return [...caps(broughtBy(own).map((cap) => ({ cap }))), ...own.keysets.map((k) => ['set', k.id]), ...(own.built ? [['board', own.built.id]] : []), ...(own.switch ? [['switch', own.switch]] : []), ...(own.mat ? [['mat', own.mat]] : []), ...(box ? [['case', box]] : [])];
}

/** Everything that is yours. The two caps you start with stay a secret until their bag is open. */
export function yours(S) {
  return [...(S.bag ? [] : S.caps.map(asFound)), ...(S.keysets ?? []).map((k) => ['set', k.id]),
    ...(S.owned ?? []).flatMap((g) => [[kindOf(g.id), g.id], ...(g.switch ? [['switch', g.switch]] : [])]), ...(S.case ? [['case', S.case]] : [])];
}

/** The places this season has taken you to so far. The first evening, before you open the bag, is where the first meetup is. */
export function been(S) {
  const weeks = S.week - (['meetup', 'over'].includes(S.phase) ? 0 : 1);
  return (S.tour ?? []).slice(0, Math.max(weeks, S.bag ? 0 : 1)).map((id, i) => ['place', id, undefined, i + 1]);
}
/** And the ones where your keyboard had the Clout for it. Tonight's only counts once you have been told. Of an earlier week a season doesn't say, unless all of them went well. */
export function beaten(S) {
  const won = !!S.result?.passed, before = S.week - 1, all = (S.stats?.passed ?? 0) - (won ? 1 : 0) >= before;
  return been(S).filter(([, , , week]) => (week === S.week ? won && S.result.told : week <= before && all));
}
