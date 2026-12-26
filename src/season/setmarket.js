// Keycap sets in a season: what the one on your keyboard adds, and how to get another.
//
// group buy    cheaper than buying later, but you pay now and wait weeks, if enough people join
// in stock     comes with this week's mail, but only plain sets and what shops have left over
// second-hand  any set ever made, sealed or used, for what people pay now. Comes with next week's
//
// All of them are there in time for the convention (express.js).
//
// season.js calls these at the right moments. `S` is its season; nothing here has side effects beyond it.

import { rand, between, oneOf, weighted, hash } from './chance.js';
import { inTime, isShow } from './express.js';
import { KEYSETS, PROFILES, MATERIALS, STARTER, SHELF, RUNNING, EXTRAS, SECONDHAND, familiesOf, supplyOf } from '../gear/keysets/keysets.js';

export const SET_RULES = {
  match: 0.35,           // share of its Presence added by a cap in one of the set's colours
  named: 1,              // the same for a cap whose colorway shares the set's name
  lift: 0.2,             // share of its Clout added to the zone the shape shows off
  dullest: 0.6,          // a shiny set never drops below this share of its own Clout
  opened: 0.85,          // what a sealed set is still worth once it has been used
  used: 0.8,             // what second-hand sets are worth next to sealed ones
  orders: 250,           // how many people have to join a group buy
  cheap: 0.8,            // what the cheaper shop charges
  shuts: 0.04,           // chance each week that it closes and keeps your money
  late: 0.3,             // chance that a set due this week needs another one
  latest: 2,             // but never more than this many times
  dump: 0.55,            // share of value when selling in a hurry on mail day
  small: 0.8,            // what a smaller base kit is worth next to a full one
  parts: { alpha: 0.5, mod: 0.35, accent: 0.15 },   // how much of a set's own Clout its letters, modifiers and accents each bring to a mix
};

// Invented shops. Real vendors are never the ones to let you down.
export const SHOPS = { steady: 'Old Reliable Keys', cheap: 'Bargain Bin Keys' };

// --- what a set adds ------------------------------------------------------------------

const STOCK = { uid: null, id: STARTER, value: 0, shine: 1 };

/** One of your sets, or with null the keys that came with the keyboard. */
const yours = (S, uid) => (uid === null ? STOCK : S.keysets?.find((k) => k.uid === uid));
/** Whose letters are on the keyboard. The set that came with it is always there to go back to. */
const lettersOn = (S) => yours(S, S.worn) ?? STOCK;
/** Keys of two sets only look right side by side if they have the same shape. */
export const canMix = (a, b) => facts(a).profile === facts(b).profile;
/** Whose keys are on one part of the keyboard: 'alpha', 'mod' or 'accent'. `S.mix` has the sets of the last two, if they aren't from the same one as the letters. */
export function partOn(S, part) {
  const own = lettersOn(S), other = S.mix && part !== 'alpha' ? yours(S, S.mix[part]) : null;
  return other && canMix(own, other) ? other : own;
}
/** The set on the keyboard. If it is a mix, `parts` has the other two. */
export function wornSet(S) {
  const own = lettersOn(S), mod = partOn(S, 'mod'), accent = partOn(S, 'accent');
  return mod === own && accent === own ? own : { ...own, parts: { mod, accent } };
}
/** The uids of all the sets that have keys on the keyboard. */
export const setsOn = (S) => [...new Set(['alpha', 'mod', 'accent'].map((part) => partOn(S, part).uid))];
/** For telling whether the keycaps have changed. */
export const keysOn = (S) => ['alpha', 'mod', 'accent'].map((part) => partOn(S, part).uid ?? 0).join('+');

/** The catalogue entry for a set you own, or for one on offer. */
export const facts = (own) => (own.parts ? mixed(own) : KEYSETS[own.set ?? own.id]);

/** An entry like that for a mix. `parts` is where each part's keys are from, and `shines` how shiny those are. It goes with a mat or a cap by the name of its letters. */
const mixes = new Map();
function mixed(own) {
  const { parts: { mod, accent }, shine = 1 } = own, of = { alpha: KEYSETS[own.set ?? own.id], mod: facts(mod), accent: facts(accent) }, shines = { alpha: shine, mod: mod.shine ?? 1, accent: accent.shine ?? 1 };
  const id = Object.keys(of).map((part) => `${of[part].id}@${shines[part]}`).join('+');
  if (!mixes.has(id)) {
    const { alpha: k } = of;
    if (mixes.size > 60) mixes.clear();
    mixes.set(id, { id, name: `${k.name}, mixed`, profile: k.profile, bottom: k.bottom, material: k.material, legends: k.legends, print: k.print, dots: k.dots, named: k.named, resale: k.resale, alpha: k.alpha, mod: of.mod.mod, accent: of.accent.accent, parts: of, shines, matches: familiesOf(of) });
  }
  return mixes.get(id);
}

/** Clout of its own, from what people pay for one: about 11 for a $40 set and 32 for a $400 one. */
export const baseFlex = (k) => (k.plain ? 0 : Math.round(2 + 1.5 * Math.sqrt(k.resale)));
export const ownFlex = (own) => Math.round(own.parts ? Object.entries({ alpha: { ...own, parts: null }, ...own.parts }).reduce((a, [part, o]) => a + SET_RULES.parts[part] * baseFlex(facts(o)) * (o.shine ?? 1), 0) : baseFlex(facts(own)) * (own.shine ?? 1));

/** Does this cap go with the set? By 'name' when it was made to, by 'colour' when it just looks right. */
export const goesWith = (k, cap) => (k.plain ? null : k.named?.test(cap.name) ? 'name' : k.matches.includes(cap.colour) ? 'colour' : null);
const SHARE = { name: SET_RULES.named, colour: SET_RULES.match };

/** What the set adds to one zone: something for each cap that goes with it, and more if its shape suits the zone. */
export function zoneExtra(k, zone, caps, flex, presenceOf) {
  let match = 0;
  for (const c of caps) match += presenceOf(c) * (SHARE[goesWith(k, c)] ?? 0);
  return { match: Math.round(match), lift: PROFILES[k.profile].lifts === zone ? Math.round(flex * SET_RULES.lift) : 0 };
}

// --- owning ------------------------------------------------------------------------------

/** Is it yours, or on its way? Then no shop sells you another, because a second one would add nothing. */
export const owns = (S, id) => S.keysets.some((k) => k.id === id) || S.orders.some((o) => o.set === id);

/** A set is yours. It goes on your keyboard if that only has the keys it came with. */
function receive(S, id, { value, shine = 1, sealed = true }) {
  const own = { uid: S.nextId++, id, value, shine, sealed, week: S.week };
  S.keysets.push(own);
  if (wornSet(S) === STOCK) wear(S, own.uid);
  return own;
}

/** Put on all of a set, or with null the keys that came with the keyboard. */
export function wear(S, uid) {
  if (!yours(S, uid)) return false;
  S.worn = uid;
  delete S.mix;
  return true;
}

/** Put on only the letters ('alpha'), the modifiers or the accents of a set. The other keys stay as they are. */
export function wearPart(S, part, uid) {
  const own = yours(S, uid), on = { alpha: lettersOn(S), mod: partOn(S, 'mod'), accent: partOn(S, 'accent') };
  if (!own || !on[part]) return false;
  on[part] = own;
  if (!canMix(on.alpha, on.mod) || !canMix(on.alpha, on.accent)) return false;
  wear(S, on.alpha.uid);
  if (on.mod !== on.alpha || on.accent !== on.alpha) S.mix = { mod: on.mod.uid, accent: on.accent.uid };
  return true;
}

/** It is somebody else's now. If it was the one in use, the best of your others goes on, or the keys that came with your keyboard. In a mix, the set of the letters takes the place of the other two. */
export function letGo(S, uid) {
  const letters = lettersOn(S).uid, rest = { mod: partOn(S, 'mod').uid, accent: partOn(S, 'accent').uid };
  S.keysets = S.keysets.filter((k) => k.uid !== uid);
  if (letters === uid) wear(S, [...S.keysets].sort((a, b) => ownFlex(b) - ownFlex(a))[0]?.uid ?? null);
  else for (const part in rest) if (rest[part] === uid) wearPart(S, part, letters);
}

/** An evening of other people typing on it. ABS goes shiny; nothing is sealed any more. */
export function useSet(S) {
  for (const uid of setsOn(S)) {
    const own = yours(S, uid);
    if (own === STOCK) continue;
    const loss = MATERIALS[facts(own).material].shine;
    if (own.sealed) own.value *= SET_RULES.opened;
    own.sealed = false;
    own.shine = Math.max(SET_RULES.dullest, Math.round((own.shine - loss) * 100) / 100);
    own.value = Math.max(3, Math.round(own.value * (1 - loss / 2)));
  }
}

// --- the shops ---------------------------------------------------------------------------------

/**
 * Sets have dice of their own for each week, so nothing you do with them changes
 * the season's raffles and drops, and the same seed still deals the same season.
 */
const luck = (S, what) => ({ rng: hash(`keysets/${S.seed}/${S.week}/${what}`) | 0 });

/** Sets come up by chance, but more often when they would suit something you own. */
const pick = (S, L, ids, weight = () => 1) => {
  const free = ids.filter((id) => !owns(S, id));
  return free.length ? weighted(L, free.map((id) => ({ id, weight: weight(KEYSETS[id]) * (S.caps.some((c) => goesWith(KEYSETS[id], c) === 'name') ? 8 : 1) }))).id : null;
};

/** The more people wanted a set, the surer it is to reach the number it needs. */
const oddsOf = (k) => (k.made ? Math.max(0.6, 1 - 0.3 * Math.sqrt(230 / k.made)) : 0.85);

export const cheapPrice = (offer) => Math.round((offer.price - offer.shipping) * SET_RULES.cheap) + offer.shipping;

/**
 * This week's group buys and shop stock. If the forum's interest check
 * (interest.js) has led to a group buy, `opening` is that one, and it takes the place of the last. `held` are the sets they are still asking about.
 */
export function stockUp(S, { shipping, opening = null, held = [] }) {
  const L = luck(S, 'shop'), offers = [], add = (kind, set, extra) => set && offers.push({ id: S.nextId++, kind, set, ...extra });
  const runs = [], off = [...held, opening?.set];
  for (let i = 0; i < 2; i++) {
    const set = pick(S, L, RUNNING.filter((id) => !runs.includes(id) && !off.includes(id)));
    if (!set) break;
    runs.push(set);
    add('run', set, { price: KEYSETS[set].buy + shipping, shipping, odds: oddsOf(KEYSETS[set]), due: inTime(S.week + 2 + Math.floor(rand(L) * 3)) });
  }
  if (opening && runs.length && !owns(S, opening.set)) {
    const { set, price, small } = opening;
    Object.assign(offers.at(-1), { set, price: price + shipping, odds: oddsOf(KEYSETS[set]), forum: true, ...(small && { small }) });
  }
  const plain = pick(S, L, SHELF), left = rand(L) < 0.6 && pick(S, L, EXTRAS.filter((id) => !off.includes(id)));
  add('stock', plain, { price: plain && KEYSETS[plain].buy });
  if (left) {
    const k = KEYSETS[left];
    add('stock', left, { price: Math.round(Math.min(k.buy * 0.95, k.resale * between(L, 1, 1.15))), extra: true });
  }
  return offers;
}

const findOffer = (S, id, kind) => S.shop?.find((o) => o.id === id && o.kind === kind && !o.done);

export function join(S, id, shop = 'steady') {
  const o = findOffer(S, id, 'run'), price = o && (shop === 'cheap' ? cheapPrice(o) : o.price);
  if (!o || !SHOPS[shop] || (shop === 'cheap' && S.shut) || S.cash < price || owns(S, o.set)) return false;
  S.cash -= price;
  o.done = shop;
  S.orders.push({ id: o.id, set: o.set, shop, price, odds: o.odds, due: o.due, slips: 0, made: false, ...(o.small && { small: true }) });
  return true;
}

/** Put a set that somebody has ready in the post. Unlike a group buy, it is never late. */
const post = (S, id, set, week, { value, shine = 1, sealed = true }) => { S.orders.push({ id, set, due: week, made: true, own: { value, shine, sealed } }); };

export function buyStock(S, id) {
  const o = findOffer(S, id, 'stock');
  if (!o || S.cash < o.price || owns(S, o.set)) return false;
  S.cash -= o.price;
  o.done = 'bought';
  post(S, o.id, o.set, S.week, { value: KEYSETS[o.set].resale });
  return true;
}

/** The set that an order brings. What one from a group buy is worth only shows when it is made. */
const asMade = (o, L) => o.own ?? { value: Math.round(KEYSETS[o.set].resale * between(L, 0.85, 1.1) * (o.small ? SET_RULES.small : 1)) };

/** What the post brings: news of group buys, and sometimes a set. */
export function setMail(S) {
  const L = luck(S, 'post'), news = [], tell = (kind, o, extra) => news.push({ id: S.nextId++, kind, set: o.set, shop: o.shop, ...extra });
  for (const o of S.orders.filter((x) => !x.made)) {
    o.made = rand(L) < o.odds;
    if (o.made) { if (o.due > S.week) tell('running', o, { due: o.due }); }        // one that comes today says so itself
    else { S.cash += o.price; tell('cancelled', o, { refund: o.price }); }
  }
  S.orders = S.orders.filter((o) => o.made);

  const risky = S.orders.filter((o) => o.shop === 'cheap');
  if (risky.length && !isShow(S) && rand(L) < SET_RULES.shuts) {
    S.shut = true;
    for (const o of risky) tell('shut', o, { lost: o.price });
    S.orders = S.orders.filter((o) => o.shop !== 'cheap');
  }

  for (const o of S.orders.filter((x) => x.due <= S.week)) {
    if (!isShow(S) && !o.own && o.slips < SET_RULES.latest && rand(L) < SET_RULES.late) {
      o.slips++;
      o.due = S.week + 1;
      tell('late', o, { due: o.due });
    } else {
      S.orders = S.orders.filter((x) => x !== o);
      const own = receive(S, o.set, asMade(o, L));
      tell('arrived', o, { uid: own.uid });
    }
  }
  return news;
}

/** Take in the sets that are ready and due, on a day without mail. */
export function takeSets(S) {
  const L = luck(S, 'express'), here = S.orders.filter((o) => o.made && o.due <= S.week);
  S.orders = S.orders.filter((o) => !here.includes(o));
  for (const o of here) receive(S, o.set, asMade(o, L));
}

/** A set worth no more than `most` that you don't have, to win at a meetup. */
export function prizeSet(S, most) {
  const L = luck(S, 'door'), set = pick(S, L, SECONDHAND.filter((x) => KEYSETS[x].resale <= most && KEYSETS[x].resale >= most * 0.4), supplyOf);
  return set && { set, sealed: true, shine: 1, value: Math.round(KEYSETS[set].resale * between(L, 0.92, 1.08)) };
}
export const receivePrize = (S, prize) => receive(S, prize.set, prize);
/** And one from somebody at a meetup, as tables.js has it. */
export const getSet = (S, own) => receive(S, own.id, own);

/** One of the sets that are worth about as much as `value`, as somebody in the chat has it. You don't have it, and it isn't one of `not`. */
export function setWorth(S, d, value, not = []) {
  const near = SECONDHAND.filter((id) => !owns(S, id) && !not.includes(id)).map((id) => ({ id, gap: Math.abs(KEYSETS[id].resale * SET_RULES.used - value) })).sort((a, b) => a.gap - b.gap).slice(0, 5);
  if (!near.length) return null;
  const { id } = d.pick(near), dull = MATERIALS[KEYSETS[id].material].shine * d.pick([0, 1, 2]);
  return { id, value: Math.max(5, Math.round(KEYSETS[id].resale * SET_RULES.used * d.in(0.92, 1.08) * (1 - dull / 2))), shine: Math.round((1 - dull) * 100) / 100, sealed: false };
}
/** Somebody has sent you theirs. */
export const sendSet = (S, own, week) => post(S, S.nextId++, own.id, week, own);

/** Three sets for sale by other collectors, one of them usually within reach. */
export function secondHand(S) {
  const L = luck(S, 'used'), found = [];
  for (const most of [130, Infinity, Infinity]) {
    const id = pick(S, L, SECONDHAND.filter((x) => KEYSETS[x].resale <= most && !found.includes(x)), supplyOf);
    if (id) found.push(id);
  }
  return found.map((set) => {
    const k = KEYSETS[set], sealed = rand(L) < 0.5, dull = sealed ? 0 : MATERIALS[k.material].shine * oneOf(L, [1, 2, 3]);
    const value = Math.round(k.resale * between(L, 0.92, 1.08) * (sealed ? 1 : SET_RULES.used) * (1 - dull / 2));
    return { id: S.nextId++, set, sealed, shine: Math.round((1 - dull) * 100) / 100, value, price: Math.round(value * between(L, 0.95, 1.25)) };
  });
}

export function buySecondHand(S, id, week) {
  const l = S.market.keysets?.find((x) => x.id === id && !x.sold);
  if (!l || S.cash < l.price || owns(S, l.set)) return false;
  S.cash -= l.price;
  l.sold = true;
  post(S, l.id, l.set, week, l);
  return true;
}
