// Who says what, and when. The words are in sayings.js, and what people say about a place is
// with the place in venues.js.
//
// What somebody opens with at a meetup, and what the chat is about, follows from the season and
// the week, so it is the same after a reload. Lists are gone through in an order that belongs to the
// season, a few lines each week, so that a line doesn't come back until the others have been said.
// None of it touches the season's own dice. No DOM in here.

import { dice, hash } from '../../season/chance.js';
import { SCULPTS } from '../../caps/sculpts.js';
import { KEYSETS } from '../../gear/keysets/keysets.js';
import { sizeOfCap } from '../../caps/caps.js';
import { VENUES, venueOf } from '../hall/venues.js';
import * as W from './sayings.js';
import { REMARKS, REMARKS_AT, TO_YOU } from './chats-play.js';
import { SWITCHES } from '../../gear/switches/switches.js';
import { rigOf } from '../../gear/boards/realboards.js';

const { max, floor, random } = Math;

export const mixed = (d, list) => { const from = [...list]; return list.map(() => from.splice(d.int(0, from.length - 1), 1)[0]); };
/** Put what it is about into a line. */
export const fill = (line, about) => line.replace(/\{(\w+)\}/g, (_, what) => about[what]);

/** A list in the order that belongs to this season. */
const order = (S, name, list) => mixed(dice(hash(`talk/${S.seed}/${name}`)), list);
/** The same list, begun `by` further on. */
const from = (list, by) => { const at = list.length ? by % list.length : 0; return [...list.slice(at), ...list.slice(0, at)]; };
/** A list in this week's order, with the `n` lines first that no week before it had. It starts over when a season has been through them all. */
export const thisWeek = (S, name, list, n = 1) => from(order(S, name, list), (S.week - 1) * n);
/** One of a list, always the same one for the same thing. */
export const lineFor = (thing, list) => list[hash(`talk/${thing}`) % list.length];

const decks = new WeakMap();
/** Any one of a list, but none of them twice until all of them have been said. For things you can do over and over. */
export function another(list) {
  let deck = decks.get(list);
  if (!deck?.rest.length) decks.set(list, deck = { rest: [...list], last: deck?.last });
  let i = floor(random() * deck.rest.length);
  if (deck.rest[i] === deck.last) i = (i + 1) % deck.rest.length;                 // nor twice in a row when it starts over
  return (deck.last = deck.rest.splice(i, 1)[0]);
}

// --- behind a keyboard ----------------------------------------------------------------------------

const makerOf = (cap) => SCULPTS[cap.sculpt].maker;
/** What most of some caps have in common, if there are at least three and most of them do. */
function mostly(caps, of) {
  const n = new Map();
  for (const c of caps) n.set(of(c), (n.get(of(c)) ?? 0) + 1);
  const [what, many] = [...n].sort((a, b) => b[1] - a[1])[0] ?? [];
  return caps.length > 2 && many >= caps.length * 0.7 ? what : null;
}

/** Things that are true of the keyboard in front of somebody, for them to say. `deals` is whether anybody can still buy something. */
export function aboutTheirs(own, d, deals = true) {
  const on = own.board.map((uid) => uid && own.caps.find((c) => c.uid === uid)).filter(Boolean), colour = mostly(on, (c) => c.colour), maker = mostly(on, makerOf), set = KEYSETS[own.keysets?.find((k) => k.uid === own.worn)?.id];
  const lists = [
    ...(on.some((c) => c.edition === 1) ? [W.HAS_ONE] : []), ...(!on.length ? [W.NO_CAPS] : []), ...(colour === 'Neutral' ? [W.NO_COLOUR] : colour ? [W.ONE_COLOUR] : []), ...(maker ? [W.ONE_MAKER] : []),
    ...(set?.plain ? [W.PLAIN_KEYS] : []), ...(own.case ? (own.caps.length > on.length ? [W.IN_CASE] : []) : deals && own.spare?.length > 1 ? [W.SPARES] : []), ...(W.SIZED[own.layout] ? [W.SIZED[own.layout]] : []),
  ];
  return mixed(d, lists).flatMap((list, i) => mixed(d, list).slice(0, i ? 1 : 2)).map((line) => fill(line, { colour: colour?.toLowerCase(), maker }));
}

/**
 * What the owner of each of `tables` says, as three lines or so: one when you come over, and the others when you
 * come back. A table has a `name` and what they brought as `own`, and one of them is the `star`. `judged` is once
 * your own keyboard has been seen: null, 'passed' or 'failed'. Nobody says what somebody else has said that evening.
 */
export function atTables(S, tables, { judged = null, deals = true } = {}) {
  const d = dice(hash(`${S.seed}/${S.week}/here`)), said = new Set(), others = tables.filter((t) => !t.star), local = others.length > 6 ? 3 : 2;
  const lists = {
    here: order(S, 'here', VENUES[venueOf(S)].says), brag: thisWeek(S, 'brag', W.COLLECTORS, 11), known: thisWeek(S, 'known', W.KNOWN, 4), star: thisWeek(S, 'star', W.STAR, 2),
    now: mixed(d, [...(S.week === 1 && S.season > 1 ? W.AGAIN : W.WEEKS[S.week] ?? []), ...(W.NEWS_TALK[S.news?.id] ?? [])]), after: judged ? thisWeek(S, judged, W.AFTER[judged], 4) : [],
  };
  const take = (list) => { const line = list.find((l) => !said.has(l)); if (line) said.add(line); return line; };
  // Some talk about where they are, one about the week, and the rest about themselves and what they brought.
  const kinds = mixed(d, others.map((_, i) => (i < local ? 'here' : i === local ? 'now' : ['self', 'own', 'self', 'brag'][(i - local - 1) % 4])));
  const talks = new Map(), who = new Map(tables.map((t) => [t, { self: thisWeek(S, t.name, W.SELVES[t.name] ?? []), own: aboutTheirs(t.own, dice(hash(`${S.seed}/${S.week}/${t.name}/says`)), deals) }]));
  // Somebody you have never met says who they are first, and goes on doing so all evening.
  const met = S.met ?? {}, isNew = ({ name }) => W.INTROS[name] && (!met[name] || (!judged && met[name].season === S.season && met[name].week === S.week)) && !S.known?.includes(name);
  const greets = mixed(d, others).slice(0, judged ? 4 : 0);
  for (const t of tables) {
    const { self, own } = who.get(t), kind = kinds[others.indexOf(t)], friend = kind !== 'here' && S.known?.includes(t.name) && d.odds(0.7);
    const first = t.star ? take(lists.star) : greets.includes(t) ? take(lists.after) : friend ? take(lists.known) : take({ self, own }[kind] ?? lists[kind]);
    talks.set(t, [first ?? take(self) ?? take(lists.brag)]);
  }
  // Second and third, for whoever comes back.
  for (const t of tables) { const { self, own } = who.get(t); talks.get(t).push(...[t.star ? take(lists.star) : take(self), take(own) ?? take(lists.brag)].filter(Boolean)); }
  // By the time everybody has seen your board, you have heard how they begin.
  if (judged) for (const [t, lines] of talks) if (!greets.includes(t)) lines.push(lines.shift());
  for (const [t, lines] of talks) if (isNew(t)) lines.unshift(W.INTROS[t.name]);
  return talks;
}

/** What fits a cap itself, whoever has it. */
function special(cap, { only, three, many, wide, topre, wanted = [], unloved = [] }) {
  const { u, topre: stem } = sizeOfCap(cap);
  return [...(cap.edition === 1 ? only : cap.edition === 3 ? three : cap.edition === 25 ? many : []), ...(u !== 1 ? wide : []), ...(stem ? topre : []),
    ...(['Hyped', 'Wanted', 'Grail colorway'].includes(cap.hype) ? wanted : []), ...(['Unloved', 'Soft'].includes(cap.hype) ? unloved : [])];
}
/** One of the special things to say about one of somebody's `caps`, or else the next of the `rest`. Those in a case aren't among them. */
const either = (d, caps, cap, most, rest) => (most.length && d.odds(0.55) ? d.pick(most) : rest[(caps.includes(cap) ? caps.indexOf(cap) : caps.length + cap.uid) % rest.length]);

/** What somebody says about one of the caps in front of them. `price` is what they want for it, null if they would only swap it, and undefined if they are keeping it. */
export function aboutCap(S, stop, caps, cap, { yours = false, price } = {}) {
  if (yours) return lineFor(`${stop.name}/${cap.uid}`, W.ASKED_YOURS);
  const d = dice(hash(`talk/${S.seed}/${stop.name}/${cap.uid}`)), rest = mixed(dice(hash(`talk/${S.seed}/${S.week}/${stop.name}`)), W.ASKED);
  const deal = price === undefined ? W.ASKED_KEPT : price === null ? W.ASKED_SWAP : W.ASKED_SELL;
  if (d.odds(0.3)) return d.pick(deal);
  return either(d, caps, cap, special(cap, { only: W.ASKED_ONLY, three: W.ASKED_THREE, many: W.ASKED_MANY, wide: W.ASKED_WIDE, topre: W.ASKED_TOPRE, wanted: W.ASKED_WANTED, unloved: W.ASKED_UNLOVED }), rest);
}
/** The same for a maker, about something they made. */
export function aboutWork(S, stop, caps, cap) {
  const d = dice(hash(`talk/${S.seed}/${stop.name}/${cap.uid}`)), rest = mixed(dice(hash(`talk/${S.seed}/${S.week}/${stop.name}`)), W.THEIR_WORK);
  return either(d, caps, cap, special(cap, { only: W.THEIR_ONLY, three: W.THEIR_THREE, many: W.THEIR_MANY, wide: W.THEIR_WIDE, topre: W.THEIR_TOPRE }), rest);
}

/** Somebody hears you press their keys. The switch and the keyboard have a line of their own. */
export function aboutPress(inside, built) {
  const own = [inside?.says, built?.says].filter(Boolean), luck = random();
  if (own.length && luck < 0.25) return own[floor(random() * own.length)];
  return another((luck < 0.5 && W.TAPPED_KIND[inside?.kind]) || W.TAPPED);
}

// --- while you walk past -----------------------------------------------------------------------------

/**
 * What can be overheard this evening, each as what two people say in turn, in the order that it is heard.
 * `star` and `who` are names of people with a keyboard, `maker` has a stall and `cap` is the best one on your board.
 */
export function overheard(S, { judged = null, star, who, maker, cap }) {
  const d = dice(hash(`talk/${S.seed}/${S.week}/${judged}/overheard`)), A = W.OVERHEARD_ABOUT, about = { star, who, maker, cap };
  const local = mixed(d, W.OVERHEARD_AT[venueOf(S)] ?? []), now = [
    ...(judged ? [d.pick(A[judged]), ...(judged === 'passed' && cap ? [d.pick(A.cap)] : [])] : [d.pick(A.before)]), ...(star ? [d.pick(A.star)] : []), ...(who ? [d.pick(A.who)] : []), ...(maker ? [d.pick(A.maker)] : []),
  ];
  // The rest of the season's follow, and once this week's are through it goes on with the others.
  const rest = from(order(S, 'overheard', W.OVERHEARD), (S.week - 1) * 8 + (judged ? 4 : 0)), first = mixed(d, [...local, ...now]);
  const all = [];
  while (first.length || rest.length) { if (first.length) all.push(first.shift()); if (rest.length) all.push(rest.shift()); }
  return all.map((lines) => lines.map((line) => fill(line, about)));
}
/**
 * What somebody who walks round says on their own, as a function of where they are: the `stop` they are at, if any, whether you are `near`, and their
 * `name`. `list` has all the stops, `look` is how you look, and `friends(name)` whether they like you. It gives null if they'd rather say nothing.
 */
export function remarks(list, { judged = null, look, friends = () => false }) {
  const hat = TO_YOU.hat[look?.head?.[0]], facts = new Map();
  const about = (s) => {
    if (!facts.has(s)) {
      const { own } = s, cap = own?.board.map((uid) => uid && own.caps.find((c) => c.uid === uid)).filter(Boolean).sort((a, b) => b.value - a.value)[0], set = KEYSETS[own?.keysets?.find((k) => k.uid === own.worn)?.id];
      facts.set(s, { cap: cap?.name, maker: s.kind === 'maker' ? s.drops.length && s.name : cap && makerOf(cap), who: s.id !== 'you' && s.name, board: own && rigOf(own)?.built?.name, switch: own && SWITCHES[own.switch]?.name, set: set && !set.plain && set.name });
    }
    return facts.get(s);
  };
  return ({ stop, near, name }) => {
    if (near && random() < 0.6) return another((name && friends(name) && random() < 0.6 && TO_YOU.friend) || (hat && random() < 0.35 && hat) || (judged && random() < 0.7 && TO_YOU[judged]) || TO_YOU.any);
    const s = list.find((o) => o.id === stop), lines = s?.kind === 'board' ? REMARKS : REMARKS_AT[s?.kind] ?? REMARKS_AT.any;
    for (let i = 0; i < 8; i++) {
      const line = another(lines), has = s ? about(s) : {}, text = fill(line, has);
      if ([...line.matchAll(/\{(\w+)\}/g)].every(([, what]) => has[what]) && text.length < 64) return text;
    }
    return null;
  };
}
/** How long it takes to read, in seconds. */
export const readingTime = (line) => max(1.7, 0.9 + line.length * 0.055);

// --- the chat server ------------------------------------------------------------------------------------

/**
 * What the chat says this week, as { text } in order. An answer has `to`: it means nothing without the line before it.
 * `drops` has a `rare` and an `easy` raffle, each as { name, odds, pieces }, and whether there is a `flash` sale and a `private` raffle.
 */
export function chatLines(S, { rare, easy, flash, private: hidden }, last) {
  const one = (what, about = {}) => [{ text: fill(thisWeek(S, `chat/${what}`, W.CHAT[what])[0], about) }], [asks, says] = thisWeek(S, 'replies', W.REPLIES)[0];
  // The rarest first, and then whatever comes up. There is seldom room for all of it.
  const more = [
    [{ text: asks }, { text: says, to: true }], easy && one('easy', easy), S.news && one('news', { news: S.news.title }), flash && one('flash'), hidden && one('private'),
    last ? one('last') : one('meetup', { at: VENUES[venueOf(S)].at }), ...thisWeek(S, 'small', W.SMALL_TALK, 3).slice(0, 3).map((text) => [{ text }]),
  ].filter(Boolean);
  return [...(rare ? one('rare', rare) : []), ...mixed(dice(hash(`talk/${S.seed}/${S.week}/chat`)), more).flat()];
}
