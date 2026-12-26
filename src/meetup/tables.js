// Dealing with people face to face at a meetup: what each of them will part with, what they
// would give you for something of yours, and what they'd swap.
//
// Until you have shown your board everything changes hands at once, so you can still use it tonight. After
// that it all stays where it is until the evening is over. Cash is paid at once. See `strike` in season.js.
//
// `who` is somebody at the meetup, as meetup.js makes them: their `name`, and what they have
// brought as `own`. season.js calls these at the right moments. No DOM in here.

import { dice, hash } from '../season/chance.js';
import { SCULPTS } from '../caps/sculpts.js';
import { ownsGear, isBoard, isCase, isMat, isSwitch, made } from '../gear/deskgear.js';
import { caseValue, usedCase } from '../gear/cases.js';
import { KEYSETS } from '../gear/keysets/keysets.js';
import { SET_RULES, owns } from '../season/setmarket.js';

export const TABLE = {
  spare: [0.65, 0.35],   // how often somebody sells a cap that they've brought along for it, or would only swap it
  shown: [0.18, 0.17],   // and one that is on their keyboard. Never the best of those
  most: 4,               // up to this many caps each
  board: 0.24,           // how often the keyboard itself is for sale, without what is on it
  mat: 0.4,              // and the mat under it
  switch: 0.3,           // and a spare bag of the switches that are in it, which stay in
  set: 0.25,             // and the keycaps on it. They go home and put on what came with their keyboard
  case: 0.25,            // how often somebody without a case in use has brought an empty one that they're done with
  cased: 0.3,            // and how often somebody sells the one that their caps are in. The caps go home in a bag
  asks: [0.98, 1.22],    // what they ask, against what a cap is worth
  gear: [0.84, 1.04],    // and against what anything else is worth, which nobody has to post
  star: 1.2,             // whoever has the lights knows it, and asks this much more
  keen: [1.02, 1.12],    // what they pay for a cap of the kind that they're after
  pays: [0.78, 0.9],     // for any other
  takes: [0.72, 0.86],   // and for a keyboard, a mat, a bag of switches, a keyset or a case
  colour: 0.6,           // how often what they're after is a colour, and not a maker who is selling this season
  purse: [70, 150],      // how much cash they have on them,
  richer: 25,            // and how much more each week
  friend: { like: 8, off: 0.1 },   // how much somebody has to like you to be a friend, and what they take off for one
};

const COLOURS = ['Neutral', 'Red', 'Gold', 'Green', 'Blue', 'Purple'];
const makerOf = (cap) => SCULPTS[cap.sculpt].maker;
const near = (n, to = 5) => Math.round(n / to) * to;
const kept = new Map();

/**
 * What somebody will part with tonight. `caps` has, for each cap they'd let go, its price, or null if they
 * would only swap it. Of the ones in a case those are the few they have in `spare`, and the rest stay. `board`, `mat`, `switch`, `set` and `case` are for sale if they are there. `likes` is what they are looking for, and `purse` what they can pay.
 */
export function offersOf(S, who) {
  const key = `${S.seed}/${S.week}/${who.name}`, was = kept.get(key);
  if (was) return was;
  const { own, star } = who, d = dice(hash(`${key}/table`)), times = star ? TABLE.star : 1, spare = own.spare ?? [], known = own.case ? own.caps.filter((c) => spare.includes(c.uid) || own.board.includes(c.uid)) : own.caps, best = known.filter((c) => !spare.includes(c.uid)).sort((a, b) => b.presence - a.presence || a.uid - b.uid)[0], caps = {};
  for (const c of [...known].sort((a, b) => spare.includes(b.uid) - spare.includes(a.uid))) {
    const [sells, swaps] = spare.includes(c.uid) ? TABLE.spare : TABLE.shown;
    const luck = d.next(), price = Math.max(5, Math.round(c.value * d.in(...TABLE.asks) * times));
    if (c === best || isClue(who, c) || Object.keys(caps).length >= TABLE.most) continue;
    if (luck < sells) caps[c.uid] = price; else if (luck < sells + swaps) caps[c.uid] = null;
  }
  const gear = (id, odds, more) => { const luck = d.next(), thing = { ...made(d, id), ...more }; return { ...thing, price: Math.max(5, Math.round(thing.value * d.in(...TABLE.gear) * times)), here: luck < odds }; };
  const board = own.built && gear(own.built.id, TABLE.board, { colour: own.colour, switch: own.switch }), mat = own.mat && gear(own.mat, TABLE.mat);
  // The case has dice of its own, so it changes nothing else that they'd part with.
  const b = dice(hash(`${key}/case`)), boxed = own.case ? (b.odds(TABLE.cased) ? own.case : null) : b.odds(TABLE.case) ? usedCase(b) : null, box = boxed && { id: boxed, value: caseValue(boxed), price: Math.max(5, Math.round(caseValue(boxed) * b.in(...TABLE.gear) * times)) };
  // And so do the switches. Some keyboards only take their own kind, which nobody sells loose.
  const s = dice(hash(`${key}/switches`)), more = isSwitch(own.switch) && s.odds(TABLE.switch) ? made(s, own.switch) : null, bag = more && { ...more, price: Math.max(5, Math.round(more.value * s.in(...TABLE.gear) * times)) };
  // And the keycaps, unless they came with the keyboard. They have been typed on, but well looked after.
  const k = dice(hash(`${key}/keycaps`)), on = own.keysets?.find((x) => x.uid === own.worn && !KEYSETS[x.id].plain), worth = on && k.odds(TABLE.set) ? Math.max(5, Math.round(KEYSETS[on.id].resale * SET_RULES.used * k.in(0.92, 1.08))) : 0;
  const set = worth ? { id: on.id, value: worth, shine: on.shine, sealed: false, price: Math.max(5, Math.round(worth * k.in(...TABLE.gear) * times)) } : null;
  const out = { caps, board: board?.here ? board : null, mat: mat?.here ? mat : null, switch: bag, set, case: box, likes: d.odds(TABLE.colour) ? { by: 'colour', is: d.pick(COLOURS) } : { by: 'maker', is: SCULPTS[d.pick(S.makers)].maker }, purse: near(d.in(...TABLE.purse) + TABLE.richer * S.week) };
  if (kept.size > 200) kept.clear();
  kept.set(key, out);
  return out;
}

/** Whoever has lost a cap to a cat keeps the ones on their keyboard that say whose it is: see strays.js. */
const isClue = ({ lost, own }, c) => !!lost && own.board.includes(c.uid) && (lost.by === 'maker' ? makerOf(c) === makerOf(lost.cap) : c.colour === lost.cap.colour);

/** What you have done with them tonight: what you got, as uids, 'board', 'mat', 'switch', 'set' and 'case', and what they took from you. */
export const dealtWith = (S, who) => S.tables?.with[who.name] ?? { got: [], sold: null, swapped: null };

/** Is this one of the kind they're after? */
export const isKeen = (likes, cap) => (likes.by === 'colour' ? cap.colour : makerOf(cap)) === likes.is;

/** What they would give you for one of your caps, or for a keyset, a keyboard, a mat, switches or a case that you own. They can't pay more than they have on them. */
export function worthTo(S, who, mine) {
  const { likes, purse } = offersOf(S, who), d = dice(hash(`${S.seed}/${S.week}/${who.name}/pays/${mine.uid ?? mine.id}`)), keen = !!mine.sculpt && isKeen(likes, mine);
  const fair = Math.max(2, Math.round(mine.value * d.in(...(!mine.sculpt ? TABLE.takes : keen ? TABLE.keen : TABLE.pays))));
  return { fair, price: Math.min(fair, purse), keen, short: fair > purse };
}

/** Whether you are friends, from what you have said to each other: see chatting.js. */
export const isFriend = (S, who) => (S.folk?.[who.name]?.like ?? 0) >= TABLE.friend.like;
const forFriends = (S, who, price) => (price && isFriend(S, who) ? Math.max(5, Math.round(price * (1 - TABLE.friend.off))) : price);

/** Something of theirs, by its uid, or 'board', 'mat', 'switch', 'set' or 'case': the thing itself, as `cap`, `set` or `gear`, and its price if it has one. Null if they are keeping it, or it is yours already. */
export function theirs(S, who, what) {
  const offers = offersOf(S, who), { caps } = offers;
  if (dealtWith(S, who).got.includes(what)) return null;
  if (what === 'set') return offers.set && { set: offers.set, price: forFriends(S, who, offers.set.price) };
  if (['board', 'mat', 'switch', 'case'].includes(what)) { const thing = offers[what]; return thing && { gear: thing, price: forFriends(S, who, thing.price) }; }
  const cap = what in caps && who.own.caps.find((c) => c.uid === what);
  return cap ? { cap, price: forFriends(S, who, caps[what]) } : null;
}

/** Is it already spoken for tonight? */
export const isGone = (S, mine) => !!S.tables?.gone.includes(mine.uid ?? mine.id);
/** Is there a case on its way to you, by post or because you shook on it tonight? You have one at a time, so it has to come first. */
export const caseDue = (S) => S.gear.some((g) => isCase(g.id)) || !!S.tables?.got.some((g) => g.gear && isCase(g.gear.id));
/** Or did you win it tonight, after everybody had seen your board? */
const comesHome = (S, is) => !!S.event?.later?.some(is);
/** You can't take home a second one of the same keyboard, mat or switches, or two cases. */
export const haveIt = (S, id) => (isCase(id) ? S.case === id || caseDue(S) : ownsGear(S, id) || S.gear.some((g) => g.id === id) || !!S.tables?.got.some((g) => g.gear?.id === id) || comesHome(S, (g) => g.gear?.id === id));
/** The same for a keyset. Some are called the same as a mat, so they need a list of their own. */
export const haveSet = (S, id) => owns(S, id) || !!S.tables?.got.some((g) => g.set?.id === id) || comesHome(S, (g) => g.set?.id === id);
/** And for anything you could get, as `theirs` gives it. Of caps you can have as many as you like. */
export const haveThis = (S, it) => (it.set ? haveSet(S, it.set.id) : !!it.gear && haveIt(S, it.gear.id));

/**
 * What you'd add to swap one of yours for one of theirs, or what they'd add if it is below zero. A cap goes for one from the same size
 * of run, as it does everywhere. For anything else they'd take anything, and the other way round. Null if they wouldn't.
 */
export function evenUp(S, who, what, mine) {
  const it = theirs(S, who, what);
  if (!it || isGone(S, mine) || (it.cap ? mine.sculpt && mine.edition !== it.cap.edition : haveThis(S, it))) return null;
  const gap = near((it.price ?? it.cap.value * 1.15) - worthTo(S, who, mine).fair);
  return Math.max(gap, -offersOf(S, who).purse);
}

/** What you have from somebody already: `what` it was on their table, with the `cap` as it is now that it's yours, or the `set` or `gear`. Null if you don't have it yet. */
export const hadFrom = (S, who, what) => S.tables?.had?.find((g) => g.from === who.name && g.what === what) ?? null;
/** Is this something that you got from them tonight? They don't take it back. */
export const fromThem = (S, who, mine) => !!S.tables?.had?.some((g) => g.from === who?.name && (g.cap ? g.cap.uid === mine.uid : (g.set ?? g.gear).id === mine.id));
/** Everything that you got at the tables tonight, without what you have passed on since. */
export const gotTonight = (S) => [...(S.tables?.had ?? []).filter((g) => (g.cap ? S.caps.some((c) => c.uid === g.cap.uid) : g.set ? owns(S, g.set.id) : S.case === g.gear.id || ownsGear(S, g.gear.id))), ...(S.tables?.got ?? [])];

/** Note a deal. They'll say a word for you from next week on: see `leave` in season.js. */
export function shake(S, who, { got, gone, how }) {
  const night = (S.tables ??= { got: [], gone: [], with: {} }), them = (night.with[who.name] ??= { got: [], sold: null, swapped: null });
  if (got) { night.got.push({ ...got.thing, what: got.what, from: who.name, ...(gone && { for: gone }) }); them.got.push(got.what); }
  if (gone) { night.gone.push(gone); them[how] = gone; }
}

/** What you are taking home, in a few words: "2 caps and a deskmat". */
export function bagOf(S) {
  const got = gotTonight(S), of = (is) => got.filter((g) => g.gear && is(g.gear.id)).length, n = [[got.filter((g) => g.cap).length, 'cap'], [got.filter((g) => g.set).length, 'keyset'], [of(isBoard), 'keyboard'], [of(isMat), 'deskmat'], [of(isSwitch), 'bag', ' of switches'], [of(isCase), 'case']];
  const words = n.filter(([many]) => many).map(([many, what, more = '']) => (many === 1 ? `a ${what}${more}` : `${many} ${what}s${more}`)), last = words.pop();
  return words.length ? `${words.join(', ')} and ${last}` : last ?? '';
}
