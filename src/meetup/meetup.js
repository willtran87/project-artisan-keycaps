// Who is at this week's meetup. theirs.js says what they have brought. Looking round costs
// nothing and changes nothing: season.js alone decides how your board goes down.
// No DOM and no Math.random, so the same week always has the same tables.

import * as G from '../season/season.js';
import { dice, hash } from '../season/chance.js';
import { facts, keysOn, wornSet } from '../season/setmarket.js';
import { layoutOf } from '../gear/boards/boards.js';
import { colorwayOf } from '../caps/caps.js';
import { planOf } from './hall/hall-map.js';
import { eventAt, loudAt, venueOf } from './hall/venues.js';
import { bodyOf } from './hall/hall-boards.js';
import { onTester } from '../gear/switches/switches.js';
import { MATS } from '../gear/mats/deskmats.js';
import { crewOf, onward, tableOf, turnout } from './theirs.js';
import { CAST, CASTERS, MAKERS, MAKERS_LAST, RAFFLER, SOLD_OUT, TESTER } from './talk/sayings.js';
import { atTables, mixed, thisWeek } from './talk/talk.js';
import { casterOf } from './stands/workshop.js';
import { eveningOf } from './evening.js';
import { basket, isBack, knockedOff } from './stands/strays.js';
import { EVENTS } from './talk/sayings.js';
import { wishes } from './threeway.js';

const { ceil } = Math;

/** The raffles that open next week, as season.js is going to deal them. At the convention those are the next season's. */
export function comingUp(S) {
  const open = (drops) => drops.filter((d) => d.kind === 'raffle' && !d.private);
  if (S.phase !== 'meetup') return open(S.drops);
  const next = structuredClone(S);
  G.nextWeek(next);
  if (next.phase === 'over') G.nextSeason(next);
  return open(next.drops);
}

/** This season's regulars as theirs.js deals them, and who is here this week. Both are worked out once. */
let season = { key: '' }, people = { key: '' };
/** What is being worked out ahead of time. It goes on from there when it is needed sooner. */
let ahead = null;
function* working(S, name) {
  const of = `${S.seed}/${S.season}`, key = `${S.seed}/${S.week}`;
  if (season.key !== of) season = { key: of, ...(yield* crewOf(S)) };
  const { crew, loose } = season, boards = planOf(venueOf(S)).boards.filter((b) => b.id !== 'you'), d = dice(hash(`${key}/hall`)), list = [];
  for (const me of turnout(S, crew, boards.length)) { do yield; while (onward(S, me)); list.push({ name: me.name, ...tableOf(S, me) }); }
  // Whoever has the most Clout gets the stand with the lights.
  const best = list.reduce((a, b) => (b.flex > a.flex ? b : a)), rest = mixed(d, list.filter((one) => one !== best));
  const here = boards.map((b) => ({ id: b.id, ...(b.id === 'star' ? best : rest.pop()) })).sort((a, b) => a.flex - b.flex);
  // On some evenings a few of them have a cap in their pocket as well, for a swap. It is nowhere on their table. The best table is busy enough.
  const wants = eveningOf(S) === 'swap' && wishes(dice(hash(`${key}/swap`)), here.filter((b) => b.id !== 'star').map((b) => b.name), loose, S.week);
  if (wants) for (const one of here) if (wants[one.name]) one.swap = wants[one.name];
  // And in one place the cats have been at them. The caps that are in the basket now are on nobody's keyboard.
  if (eventAt(S) === 'strays') {
    // Nobody has more Clout than the best table once theirs is back. If it would be too much there, or all those places are taken, it was on one of the letters.
    const places = (own) => (cap) => { const free = own.board.map((_, i) => i).filter((i) => G.freeSeat(own, cap, i, own.board, layoutOf(own), true) === i); return [G.freeSeat(own, cap, -1, own.board, layoutOf(own)), free.at(-1) ?? -1].find((i) => i >= 0 && G.scoreBoard(withCap(own, i, cap)).flex <= best.flex) ?? -1; };
    // What they have at home, which is where the next ones for their keyboard come from.
    const athome = ({ name, own }) => { const me = crew.find((one) => one.name === name), { used } = me.weeks[S.week], yours = new Set((S.parted?.[name] ?? []).filter(([when]) => when < S.week).map(([, what]) => what)); return [...(me.hoard ?? []), ...(me.extra ?? [])].filter((c) => !used.has(c.uid) && !yours.has(c.uid) && !own.caps.some((o) => o.uid === c.uid)); };
    const cat = dice(hash(`${key}/strays`)), there = here.filter((b) => b.id !== 'star').map((b) => ({ name: b.name, on: shownOn(b.own), places: places(b.own), caps: athome(b) }));
    // Not every three people can be told apart by what they have or by what is left over. Then it is one by a maker that they have already, with a number that nobody else's has.
    const more = () => { const own = { ...S, rng: hash(`${key}/more`) | 0, seen: [], nextId: 15e5 }; return [...new Set(there.flatMap((p) => p.on.map(G.makerOf)))].flatMap((maker) => G.capsBy(own, maker, 24)); };
    let lost = knockedOff(cat, there, loose, S.week);
    if (!lost) { const all = [...loose, ...more()]; for (const most of [300, Infinity]) lost ??= knockedOff(cat, there, all, S.week, most); }
    for (const one of here) if (lost?.[one.name]) { one.lost = lost[one.name]; one.own = { ...one.own, gap: one.lost.slot }; }
  }
  people = { key: name, list: here };
}
/** What you got from them in the weeks before makes a difference. */
const nameOf = (S) => `${S.seed}/${S.week}/${JSON.stringify(S.parted ?? {})}`, work = (S) => (ahead?.key === nameOf(S) ? ahead : (ahead = { key: nameOf(S), it: working(S, nameOf(S)) })).it;
/** Everyone else's keyboards this week. They don't depend on yours. */
function others(S) {
  if (people.key !== nameOf(S)) { const it = work(S); while (!it.next().done); ahead = null; }
  return people.list;
}

/** A keyboard as hall-boards.js paints it. Somebody else's lies on a mat of their own. */
export const painted = (own, shell, mat) => ({ layout: layoutOf(own), set: facts(wornSet(own)), shell, mat: MATS[own.mat]?.colours[0] ?? mat, caps: own.board.map((uid, slot) => { const cap = uid && G.capById(own, uid); return cap ? bodyOf(colorwayOf(cap)) : slot === own.gap ? '#1d1826' : null; }) });

/** Somebody's keyboard with one more cap on it. */
const withCap = (own, slot, cap) => ({ ...own, gap: undefined, caps: [...own.caps, cap], board: own.board.with(slot, cap.uid) });
/** Somebody has the cap back that the cats had, and it is on their keyboard again. */
function mended(S, stop) {
  if (!stop.lost || !isBack(S, stop.name)) return stop;
  const own = withCap(stop.own, stop.lost.slot, stop.lost.cap);
  return { ...stop, own, flex: G.scoreBoard(own).flex };
}
/**
 * One of the stops as it is once you have taken the caps you got there tonight. Only for looking at: what they'll deal in, and what
 * there is to find on their table, still goes by what they came with.
 */
export function lighter(S, was) {
  const stop = mended(S, was);
  const took = (S.tables?.had ?? []).filter((g) => g.cap && g.from === stop.name).map((g) => g.what), { own } = stop;
  if (!took.length || !own || stop.id === 'you') return stop;
  const left = { ...own, caps: own.caps.filter((c) => !took.includes(c.uid)), board: own.board.map((uid) => (took.includes(uid) ? null : uid)), spare: own.spare?.filter((uid) => !took.includes(uid)) };
  return { ...stop, own: left, flex: G.scoreBoard(left).flex };
}

/** The caps on a keyboard, the ones with the most Presence first. */
export const shownOn = (own) => own.board.map((uid) => uid && G.capById(own, uid)).filter(Boolean).sort((x, y) => G.presenceOf(y) - G.presenceOf(x));

/** Those, and then what is in their case, or the ones that they have brought to sell or swap. */
export const broughtBy = (own) => [...shownOn(own), ...(own.case ? G.inCase(own) : (own.spare ?? []).map((uid) => G.capById(own, uid)))];

let made = { key: '' };
/**
 * What there is to see at this week's venue, in the order of its plan's `stops`: { id, kind, name, line }. What they say
 * first is their `line`, and `lines` has that and what they say when you come back. talk.js knows what that is.
 * A keyboard also has `own`, which season.js can score, its `flex` and the colour of its `shell`.
 * A maker has `drops`, and `about` for when they are raffled. The raffle's prizes are in the season, as `S.door`.
 */
export function stops(S, { judged = false } = {}) {
  const key = `${nameOf(S)}/${S.phase}/${judged}/${S.board.join()}/${S.layout}/${keysOn(S)}/${S.mat}/${S.switch}/${S.result?.flex}/${S.tables?.got.length}/${S.tables?.gone.length}/${!!S.poured}/${S.event?.back?.length}`;
  if (made.key === key) return made.list;
  const last = G.isLast(S), drops = comingUp(S);
  // The makers with the most to show. If there are more tables than makers, whoever has the most needs two of them.
  const byMaker = drops.reduce((m, x) => m.set(G.makerOf(x.cap), [...(m.get(G.makerOf(x.cap)) ?? []), x]), new Map());
  const all = planOf(venueOf(S)).stops, tables = all.filter((s) => s.kind === 'maker').map((s) => s.id), caster = all.some((s) => s.kind === 'pour') ? casterOf(S) : null;
  if (byMaker.size > 1) byMaker.delete(caster);                            // nobody is behind two tables
  const makers = [...byMaker].sort((a, b) => b[1].length - a[1].length).slice(0, tables.length);
  while (makers.length && makers.length < tables.length) { const [name, own] = makers.reduce((a, b) => (b[1].length > a[1].length ? b : a)); makers.push([name, own.splice(ceil(own.length / 2))]); }
  const rest = others(S), talk = atTables(S, rest.map((r) => ({ ...r, star: r.id === 'star' })), { judged: judged ? (S.result?.passed ? 'passed' : 'failed') : null, deals: G.canDeal(S) }), linesOf = new Map([...talk].map(([t, lines]) => [t.id, lines]));
  // Each of the other tables has some lines a week to itself.
  const says = (lines) => ({ line: lines[0], lines }), some = (name, from, i = 0, n = 1) => { const all = thisWeek(S, name, from, n); return says([0, 1, 2].map((k) => all[(i + k * n) % all.length])); };
  const list = all.map(({ id, kind }) => {
    if (id === 'you') return { id, kind, name: 'Your table', own: S, flex: S.result?.flex ?? G.scoreBoard(S).flex, line: null };
    if (kind === 'switches') return { id, kind, name: 'Switch tester', ...some('tester', TESTER), ...((trays) => ({ trays, samples: trays[0] }))(onTester(dice(hash(`${S.seed}/${S.week}/tester`)))) };
    if (kind === 'pour') return { id, kind, name: caster, ...some('pour', S.poured ? CAST : CASTERS) };
    if (kind === 'raffle') return { id, kind, name: 'Raffle', ...some('raffle', RAFFLER) };
    if (EVENTS[kind]) return { id, kind, name: EVENTS[kind].name, ...some(kind, EVENTS[kind].says), ...(kind === 'strays' && { found: basket(rest) }) };
    if (kind === 'maker') { const i = tables.indexOf(id), [name, own] = makers[i] ?? ['A maker', []]; return { id, kind, name, drops: own.slice(0, 4), about: last ? 'In next season\'s raffles' : 'In next week\'s raffles', ...some(own.length ? 'makers' : 'sold out', !own.length ? SOLD_OUT : last ? MAKERS_LAST : MAKERS, i, tables.length) }; }
    const one = rest.find((r) => r.id === id);
    return { ...one, kind, star: id === 'star', ...says(linesOf.get(id)) };
  });
  made = { key, list };
  return list;
}
/** Work it out ahead of time. */
export const readyStops = (S) => others(S);
/** The same a little at a time, so that nothing stops moving meanwhile. True as long as there is more to do. */
export function readySome(S) {
  if (people.key === nameOf(S)) return false;
  if (!work(S).next().done) return true;
  ahead = null;
  return false;
}
