// What the regulars own. Each of them has one keyboard for the season, that suits them, with the switches they
// like in it, and caps that they don't get rid of just because a week has gone by: there are more of them every
// time you see them, and better ones, and what had to make room goes in their case or is for sale. Keycaps and
// mats are what people swap about, so those change. What you bought from somebody they don't have any more.
// meetup.js says who turns up where. No DOM and no Math.random, so a season always goes the same way.

import * as G from '../season/season.js';
import { CREW, FROM_AFAR, PEOPLE } from './regulars.js';
import { dice, hash } from '../season/chance.js';
import { KEYSETS } from '../gear/keysets/keysets.js';
import { baseFlex } from '../season/setmarket.js';
import { loudAt } from './hall/venues.js';
import { REALS, worksOf } from '../gear/boards/realboards.js';
import { SWITCHES, going } from '../gear/switches/switches.js';
import { MATS } from '../gear/mats/deskmats.js';
import { STARTER_MAT, boardFlex, switchFlex } from '../gear/deskgear.js';
import { CASES, CASE_IDS, caseValue } from '../gear/cases.js';
import { mixed } from './talk/talk.js';

const { RULES } = G, { abs, ceil, floor, log, max, min, round } = Math;

const THEIRS = 1e6;
/** Enough caps for everyone's keyboards, dealt by a season nobody plays. It has other makers every week, because these people didn't all buy from the same six. In your later seasons they have better ones, too. */
function* dealt(seed, n, season) {
  const own = G.newSeason(seed, season), pool = [];
  while (pool.length < n) {
    yield;
    // Their numbers are far above those of your own caps, so that you can tell them apart when you buy one.
    // Most were won in raffles, and a few are from anywhere, such as the metal ones that are never raffled.
    pool.push(...[...own.drops.filter((d) => d.cap).map((d) => d.cap), G.strayCap(own), G.strayCap(own)].map((cap) => ({ ...cap, uid: THEIRS + cap.uid })));
    Object.assign(own, { phase: 'meetup', week: min(own.week, RULES.weeks - 2), seed: own.seed + 1, makers: G.lineUp(own) });
    G.nextWeek(own);
  }
  return pool;
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), apart = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
/** The mats a keyboard shows up on, whichever way up it is. A navy one on navy cloth is hard to see. */
const matsFor = ({ shell, base }, mats) => { const good = mats.filter((m) => [shell, base ?? shell].every((c) => apart(c, m.colours[0]) > 60)); return good.length ? good : mats; };

/** The most caps that somebody has in their case, by the week. */
const packs = (week) => 3 + 2 * week;
/** How far along everybody is, as a week of the first season. After that they have been at it as long as anybody. */
const stage = (S) => min(RULES.weeks, G.weeksIn(S));

/** How much Clout each of them goes for, next to what a meetup expects. A few of them have more than anybody. */
const SHARES = [0.55, 0.7, 0.82, 0.93, 1.02, 1.12, 1.25, 0.45], MOST = 1.6, KEEN = 4;
/** How many of them have a case with artisans in it beside their keyboard. The rest only have the artisans on it. */
const CASED = 0.46;
/** The first two meetups expect so little that a keyboard has to be a plain one: at most this much Clout. */
const EARLY = [16, 26];
/** One that still falls short on the first evening with switches and a cap on it. A small one counts every cap for more. */
const plainest = (b) => boardFlex(b.id) + (b.takes ? max(...b.takes.map(switchFlex)) : 5) + round(10 * b.layout.boost) < G.targetsOf(1)[0];

/**
 * Everybody as they are this season, dealt a little at a time: { name, share, plain, boards, switches, finish, cased, cases, sets, mats,
 * hoard, extra } for each. `boards`, `switches` and `cases` are in the order they'd have them, the second one for when you have bought
 * the first. `hoard` is the caps they are going to put on it, and `extra` those they only have with them. `loose` is what nobody has.
 */
export function* crewOf(S) {
  const d = dice(hash(`${S.seed}/crew`)), first = S.season < 2, all = [...CREW, ...FROM_AFAR], goals = G.targetsOf(S.season);
  const real = Object.values(REALS).sort((a, b) => boardFlex(a.id) - boardFlex(b.id) || (a.id < b.id ? -1 : 1)), suits = new Map(all.map((name) => [name, real.filter(PEOPLE[name].board)])), taken = new Set();
  // Two of them haven't got much yet, and who has the most is one of those with room for it.
  const roomy = (name) => suits.get(name).filter((b) => b.layout.small >= 11).length > 20 && !['budgetkeeb', 'barebones_bo'].includes(name);
  const keen = mixed(d, CREW.filter(roomy)).slice(0, KEEN), poor = ['budgetkeeb', ...mixed(d, CREW.filter((n) => !['budgetkeeb', 'moundsofcaps'].includes(n) && !keen.includes(n) && suits.get(n).some(plainest)))].slice(0, 3), shares = mixed(d, all.map((_, i) => SHARES[i % SHARES.length]).filter((s) => s > 0.5));
  // One of them has caps in heaps, and another has as little as possible.
  const cased = new Set(['moundsofcaps', keen[0], ...mixed(d, all.filter((n) => ![keen[0], keen[1], 'moundsofcaps', 'barebones_bo', ...poor].includes(n)))].slice(0, round(all.length * CASED)));
  const crew = mixed(d, all).map((name) => ({ name, likes: PEOPLE[name], share: keen.includes(name) ? MOST : poor.includes(name) ? 0.45 : name === 'moundsofcaps' ? 1.25 : name === 'barebones_bo' ? 0.7 : shares.pop() ?? 0.9, plain: poor.includes(name), keen: keen.includes(name), cased: cased.has(name) }));

  yield;

  // Whoever is hardest to please chooses first.
  const choose = (me) => {
    const able = suits.get(me.name).filter((b) => !taken.has(b.id) && (!me.keen || b.layout.small >= 11)), upTo = (n) => able.filter((b) => boardFlex(b.id) <= n);
    const list = !first ? able.filter((b) => boardFlex(b.id) <= 75).slice(me.share > 1.05 ? floor(able.length / 3) : 0) : me.plain ? able.filter(plainest) : upTo(me.keen ? 20 : me.share < 0.6 || d.odds(0.55) ? EARLY[0] : 45);
    const board = able.find((b) => b.name === me.likes.always) ?? d.pick(list.length ? list : able.length ? able.slice(0, 3) : suits.get(me.name).slice(0, 1));
    taken.add(board.id);
    return board;
  };
  const picky = [...crew].sort((a, b) => b.plain - a.plain || suits.get(a.name).length - suits.get(b.name).length);
  for (const me of picky) me.boards = [choose(me)];
  for (const me of picky) me.boards.push(choose(me));
  yield;
  const bags = going(dice(hash(`${S.seed}/crew/switches`)), 200);
  for (let i = 0; i < 2; i++) for (const me of crew) {
    const { likes, boards } = me, built = boards[0], kind = (id) => !likes.switches || SWITCHES[id].kind === likes.switches, cheap = (id) => switchFlex(id) <= (me.share < 0.8 && first ? 5 : 8);
    const list = [(id) => kind(id) && cheap(id), kind, () => true].map((is) => (built.takes ?? bags).filter(is)).find((l) => l.length), one = d.pick(list);
    if (!built.takes) bags.splice(bags.indexOf(one), 1);
    (me.switches ??= []).push(one);
  }
  yield;
  const deal = (list, what) => mixed(d, crew).forEach((me, i, { length }) => { me[what] = list.filter((_, k) => k % length === i); });
  deal(Object.values(KEYSETS).filter((k) => !k.plain).sort((a, b) => a.resale - b.resale), 'sets');
  deal(Object.values(MATS).sort((a, b) => a.price - b.price), 'mats');
  // Everybody with cases has a small one that they could have bought in the first week.
  const modest = (id) => CASES[id].places <= 6 && caseValue(id) <= 45, boxes = [...CASE_IDS].sort((a, b) => modest(b) - modest(a) || caseValue(a) - caseValue(b)), boxed = mixed(d, crew.filter((me) => me.cased));
  boxed.forEach((me, i) => { me.cases = mixed(d, boxes.filter((_, k) => k % boxed.length === i)); me.kept = d.in(0.16, 0.32); });

  // Then the caps, one each at a time, for the first week to the last.
  for (const me of crew) { const room = me.boards[0].layout.small; me.room = room; me.many = min(room, 15) + 7; me.more = me.cased ? 13 : 4; }
  const pool = mixed(d, yield* dealt(hash(`${S.seed}/crew/caps`) % 999983 + 1, crew.reduce((n, me) => n + me.many + me.more, 90), S.season)).map((cap) => ({ cap, worth: G.presenceOf(cap), of: G.makerOf(cap) }));
  const most = max(...crew.map((me) => me.many)), about = (me, week) => goals[min(RULES.weeks, ceil(week)) - 1] * me.share * (1 - (me.kept ?? 0));
  // The same sculpt on one table after another would be a dull evening, so the more there are of it, the less anybody wants one.
  const made = new Map(), draft = (me, near, dear = 0.55) => {
    const seat = { layout: me.boards[0].size, built: me.boards[0], board: [] }, { caps } = me.likes, like = (c) => (caps === 'any' ? true : caps === 'maker' ? c.of === (me.maker ??= c.of) : c.cap.colour === caps), far = (c) => abs(log(c.worth / near)) + (like(c) ? 0 : dear) + 0.45 * (made.get(c.cap.sculpt) ?? 0);
    let best = null, least = Infinity;
    for (const c of pool) { const f = far(c); if (f < least && G.fitsOn(seat, c.cap)) { best = c; least = f; } }
    if (best) { pool.splice(pool.indexOf(best), 1); made.set(best.cap.sculpt, (made.get(best.cap.sculpt) ?? 0) + 1); }
    return best?.cap;
  };
  for (let k = 0; k < most; k++) for (const me of (yield, crew)) if (k < me.many) { const cap = draft(me, max(4, about(me, 1 + (k * 7.5) / me.many) / me.room / 1.4)); if (cap) (me.hoard ??= []).push(cap); }
  for (let k = 0; k < 13; k++) for (const me of crew) if (k < me.more) { const cap = draft(me, max(6, 8 + k * (S.season + 1)), 0.9); if (cap) (me.extra ??= []).push(cap); }
  return { crew, loose: pool.map((c) => c.cap) };
}

/** What you have got from somebody this season by the time of `week`: the ids of caps, keysets and gear. */
const soldBy = (S, name, week) => new Set((S.parted?.[name] ?? []).filter(([when]) => when < week).map(([, what]) => what));

/** One more week of what somebody has, after what they had in the last one. */
function another(S, me, was, week) {
  const T = { week, season: S.season, tour: S.tour, seed: S.seed }, d = dice(hash(`${S.seed}/${week}/${me.name}/table`)), sold = soldBy(S, me.name, week), has = (c) => !sold.has(c.uid), target = G.target(T), first = S.season < 2;
  const built = me.boards.find((b) => !sold.has(b.id)) ?? me.boards.at(-1), room = built.layout.small, bag = me.boards[0] === built ? me.switches.find((id) => !sold.has(id)) ?? me.switches.at(-1) : built.takes ? d.pick(built.takes) : me.switches[1];
  const colour = (me.likes.named && built.colours.find((c) => me.likes.named.test(c.name))) || [...built.colours].sort((a, b) => apart(a.hex, me.likes.finish) - apart(b.hex, me.likes.finish))[0], works = worksOf(built, colour), basic = me.plain && first && week < 3;
  const all = me.share * target, used = new Set(was.used), take = (cap) => { used.add(cap.uid); return cap; };
  let stash = was.stash.filter(has);

  // Their case, which has more in it every week, and there may be a bigger one later in the season. In the first weeks that is only for those who have more than the others.
  let box = null;
  if (me.cased && !(first && week < 3 && me.share < 0.8)) {
    const goal = max(10, all * me.kept), at = stage(T), rest = me.extra.filter((c) => has(c) && !used.has(c.uid)), kept = (was.box?.caps ?? []).filter(has), can = kept.length + stash.length + rest.length;
    const holds = (id) => min(CASES[id].places, packs(at), can, max(2, round(goal / CASES[id].share / 9))), fits = me.cases.filter((id) => !sold.has(id) && caseValue(id) <= 45 + 40 * at && holds(id) >= min(2, CASES[id].places)), able = fits.filter((id) => holds(id) >= CASES[id].places * 0.35);
    const id = able.includes(was.box?.id) && !(week === 5 && d.odds(0.5)) ? was.box.id : able[0] ?? fits.sort((a, b) => CASES[a].places - CASES[b].places)[0];         // one with a lot of room left is better than none
    if (id) {
      const list = [...kept, ...stash, ...rest], caps = list.slice(0, holds(id));
      caps.forEach(take);
      stash = [...stash, ...kept].filter((c) => !caps.includes(c));
      box = { id, caps, flex: round(caps.reduce((sum, c) => sum + G.presenceOf(c), 0) * CASES[id].share) };
    }
  }

  // In the first weeks a keyboard is most of what anybody has. Those who are ahead have a cap to put on it, too.
  const goal = all + (first && week < 3 && me.share > 0.8 ? 12 : 0) - (box?.flex ?? 0);
  // The keycap set is only a part of it, and rare ones turn up later in the season. In the first weeks it leaves something for a cap. Whoever has the least still has the keycaps their keyboard came with.
  const sets = me.sets.filter((k) => !sold.has(k.id)), left = goal - boardFlex(built.id) - 4 - 6 * loudAt(T) - (first && week < 3 ? 10 : 0), fits = sets.filter((k) => baseFlex(k) < min(left, goal * 0.42) && (week > 2 || !first || k.resale < 190)), set = basic || !sets.length ? KEYSETS.stock : d.pick(fits.length ? fits : left < baseFlex(sets[0]) ? [KEYSETS.stock] : sets.slice(0, 2));
  const mats = me.mats.filter((m) => !sold.has(m.id)), low = mats.filter((m) => m.price <= 25), mat = basic || !mats.length ? MATS[STARTER_MAT.id] : d.pick(matsFor(works, fits.length || !low.length ? mats : low));
  const own = { week, tour: S.tour, layout: built.size, layouts: [built.size], built, colour: colour.name, shell: colour.hex, works, switch: bag, mat: mat.id, caps: [], board: Array(built.layout.places).fill(null), keysets: [{ uid: 1, id: set.id, value: set.resale ?? 0, shine: 1 }], worn: 1, case: null, orders: [], ...(basic && { owned: [{ ...STARTER_MAT }] }) };
  const on = was.on.filter((c) => has(c) && G.fitsOn(own, c)), limit = () => min(goal * (own.caps.length > 2 ? 1.3 : 1.5), target * 2.3 - (box?.flex ?? 0), basic ? target - 1 : Infinity);
  const put = (caps) => { own.caps = caps; own.board = own.board.map((uid) => (caps.some((c) => c.uid === uid) ? uid : null)); G.arrange(own); return own.board.filter(Boolean).length < caps.length ? -1 : G.scoreBoard(own).flex; };
  stash.push(...was.on.filter((c) => has(c) && !on.includes(c)));
  let flex = put(on);
  // What doesn't go with the rest of it this week is for sale.
  while ((flex < 0 || flex > limit()) && own.caps.length > 1) { const least = own.caps.reduce((a, b) => (G.presenceOf(b) < G.presenceOf(a) ? b : a)); stash.push(least); flex = put(own.caps.filter((c) => c !== least)); }
  // New ones, until they are where they want to be with most of the places filled. One that is far too good for this week stays at home. When there is no room, the least of them has to go.
  const each = max(4, goal / room / 1.4), far = (c) => abs(log(G.presenceOf(c) / each));
  let misses = 0;
  const few = min(room, 2 + floor((week + (week > 2)) / 2));                 // nobody has a full case beside a keyboard with nothing on it
  for (const cap of me.hoard.filter((c) => has(c) && !used.has(c.uid) && G.fitsOn(own, c)).sort((a, b) => far(a) - far(b))) {
    if ((flex >= goal && own.caps.length >= few) || misses > 8) break;
    const caps = own.caps, least = caps.length >= room ? caps.reduce((a, b) => (G.presenceOf(b) < G.presenceOf(a) ? b : a)) : null, now = put([...caps.filter((c) => c !== least), cap]);
    if (now > flex && now <= limit()) { flex = now; take(cap); if (least) stash.push(least); } else { put(caps); misses++; }
  }
  // Everybody has an artisan on it, if it's only the one. On Esc it would count twice, so if that is too much, it is somewhere else.
  const one = !own.caps.length && [...me.hoard, ...me.extra].filter((c) => has(c) && !used.has(c.uid) && G.fitsOn(own, c)).sort((a, b) => G.presenceOf(a) - G.presenceOf(b))[0];
  if (one) {
    put([take(one)]);
    const plain = built.layout.zones.find((z) => z.id !== 'esc' && z.id !== 'big').slots.find((slot) => slot < room);
    if (G.scoreBoard(own).flex > goal && plain !== undefined) G.place(own, one.uid, plain);
  }
  const next = { on: own.caps, box, used, stash, own };

  // And a few that they would part with, which most people could pay for by now. Whoever has a case has those in it.
  const cost = (c) => c.value > 12 && c.value < 45 + 28 * week, wants = 1 + (hash(`${S.seed}/${me.name}/sells`) % 3), spare = [];
  own.caps = [...own.caps];
  if (box) {
    own.case = box.id;
    // Nobody is far ahead of the evening because of what is in it.
    for (const cap of [...box.caps].sort((a, b) => cost(b) - cost(a))) { own.caps.push(cap); if (G.scoreBoard(own).flex > target * 2.35) own.caps.pop(); else if (cost(cap) && spare.length < wants) spare.push(cap); }
    // A cap that found no place in a full case stayed at home.
    const here = [...own.board, ...G.inCase(own).map((c) => c.uid)];
    own.caps = own.caps.filter((c) => here.includes(c.uid));
  } else {
    // The same ones as last week, for as long as nobody wants them.
    spare.push(...[...(was.spare ?? []), ...stash, ...me.extra].filter((c, i, list) => list.indexOf(c) === i && has(c) && !next.on.includes(c) && cost(c)).slice(0, wants));
    own.caps.push(...spare);
  }
  own.spare = spare.filter((c) => own.caps.includes(c)).map((c) => c.uid);
  next.spare = box ? [] : spare;
  next.flex = G.scoreBoard(own).flex;
  return next;
}

/** Go through one more of the weeks up to this one with somebody, if there are any left. */
export function onward(S, me) {
  const parted = JSON.stringify(S.parted?.[me.name] ?? []);
  if (me.parted !== parted) Object.assign(me, { parted, weeks: [{ on: [], box: null, used: [], stash: [] }] });
  if (me.weeks.length > S.week) return false;
  me.weeks.push(another(S, me, me.weeks.at(-1), me.weeks.length));
  return true;
}
/** What somebody has on their table this week: { own, flex, shell }, where season.js can score `own`. */
export function tableOf(S, me) {
  while (onward(S, me));
  const { own, flex } = me.weeks[S.week];
  return { own, flex, shell: own.shell };
}

/** Only a convention has more tables than this. */
const BIG = 16;
/** Who has a table this week, `n` of them. There is always somebody who has a lot and somebody who hasn't, somebody with a case and somebody without. */
export function turnout(S, crew, n) {
  const d = dice(hash(`${S.seed}/${S.week}/who`)), near = mixed(d, crew.filter((me) => !FROM_AFAR.includes(me.name))), most = S.season < 2 ? EARLY[S.week - 1] ?? Infinity : Infinity, flex = (me) => boardFlex(me.boards[0].id);
  const modest = near.filter((me) => me.keen || flex(me) <= most), rest = near.filter((me) => !modest.includes(me)).sort((a, b) => flex(a) - flex(b)), here = [], add = (me) => { if (me && !here.includes(me)) here.push(me); };
  add(modest.find((me) => me.keen));
  add((most < Infinity && (modest.find((me) => me.plain && plainest(me.boards[0])) ?? modest.find((me) => me.plain))) || modest.find((me) => me.share < 0.75));
  for (const has of [true, false]) if (!here.some((me) => me.cased === has)) add([...modest, ...rest].find((me) => me.cased === has && (S.week > 2 || S.season > 1 || !has || me.share >= 0.8)));
  // Two of those who live far away come to a convention, and not always the same two.
  const afar = mixed(d, crew.filter((me) => FROM_AFAR.includes(me.name)));
  if (n > BIG) afar.splice(0, 2).forEach(add);
  for (const me of [...modest.filter((me) => most === Infinity || !me.keen), ...rest, ...modest, ...afar]) if (here.length < n) add(me);
  return here.slice(0, n);
}
