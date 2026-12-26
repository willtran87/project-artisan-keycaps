// Real keyboards, switches and deskmats as things you can own: what they add to your Clout, what they
// are worth, and where they are for sale each week.
//
// Deskworks          a few of each, new and at full price. They always come
// r/mechmarket       used ones for less, but a new seller may never ship
// MechMarket Discord used ones for a bit more. You can haggle, and everybody ships
// a meetup           whatever people will part with. See tables.js
//
// The things themselves are real, and so is what each cost when it was new. What people ask for a
// used one here is made up. season.js calls these at the right moments. No DOM in here.

import { REALS } from './boards/realboards.js';
import { MATS } from './mats/deskmats.js';
import { SWITCHES, someOf } from './switches/switches.js';
import { dice, hash } from '../season/chance.js';
import { facts, wornSet } from '../season/setmarket.js';
import { MM, isNew } from '../season/mechmarket.js';
import { CASES } from './cases.js';
import { loudAt } from '../meetup/hall/venues.js';
import { isShow } from '../season/express.js';

export const DESK = {
  used: 0.85,            // what one is worth once its box is open, next to a new one. Fewer than `few` were made of some, and those hold their price
  few: 500,
  shop: 260,             // Deskworks sells nothing dearer than this. The rest only turn up used
  person: 4,             // Clout for each person who has dealt with you at a meetup
  trade: 2,              // and for each trade that went well online
  bag: 90,               // loose switches come in bags of this many, which is enough for most keyboards. On one with a number pad the last few keys keep theirs
  each: 0.65,            // what one costs if we could find no price for it, which is what most of them cost
};

/**
 * The keyboard everybody starts with, just as it came out of the box. `first` says that it is that one: it adds
 * nothing to your Clout, and neither do the switches it came with, because everybody at a meetup has had one.
 */
export const STARTER = { id: 'keychron-k2-v2', colour: 'Black', switch: 'gateron-ks9-pro-2.0-brown', value: 45, first: true };
/** And the mat under it, the cheapest one there is. That adds nothing either. */
export const STARTER_MAT = { id: 'cork-keyboard-pad-v2', value: 5, first: true };

export const isBoard = (id) => !!REALS[id];
export const isMat = (id) => !!MATS[id];
/** A bag of loose switches. The kinds that your keycaps don't fit on aren't sold loose: three come inside their own keyboards, and the rest are only on the switch tester. */
export const isSwitch = (id) => !!SWITCHES[id]?.mx;
/** A case for artisans. You have one at a time, as `S.case`: see cases.js. */
export const isCase = (id) => !!CASES[id];
/** What there is to know about one of them. */
export const about = (id) => REALS[id] ?? MATS[id] ?? CASES[id] ?? SWITCHES[id];
/** What it cost new, and for switches a whole bag. Two of the mats have no price that we could find, so those cost what most mats do. */
export const priceNew = (id) => Math.round(SWITCHES[id] ? (SWITCHES[id].price ?? DESK.each) * DESK.bag : about(id).price ?? 25);

// --- what they add ------------------------------------------------------------------

/** Clout of its own, from what it cost: about 9 for a $59 keyboard and 45 for a $650 one. */
export const boardFlex = (id) => Math.round(2 * Math.sqrt(priceNew(id)) - 6);

const bare = (name) => name.replace(/^(GMK|SA|KAT|MT3|DSA|DCS|NicePBT|ePBT) /, '').replace(/[:,].*$/, '').replace(/ [RV]?\d$/i, '').replace(/\++$/, '').toLowerCase();
/** Was this mat made to go with that keycap set? A later round of the same set is close enough. */
export const goesUnder = (id, k) => !k.plain && [MATS[id].for, MATS[id].name].some((name) => name && bare(name) === bare(k.name));

/** A mat adds 4 to 10, and twice that under the keycaps it was made for. */
export const matFlex = (id, k) => Math.round(Math.sqrt(priceNew(id))) * (goesUnder(id, k) ? 2 : 1);

/** Switches add 5 to 12, by what a bag of them costs, whether they came with the keyboard or you put them in. One very rare kind adds 31. */
export const switchFlex = (id) => (id ? Math.round(Math.sqrt(priceNew(id))) : 0);
/** Do loose switches go in that keyboard? A few keyboards only work with their own. */
export const goesIn = (layout, id) => isSwitch(id) && !REALS[layout]?.takes;
/** The ones your keyboard came with. Nobody asks what is in the game's own. */
export const cameWith = (S) => S.owned?.find((g) => g.id === S.layout)?.switch ?? null;
/** Is the keyboard in use the one you started with? */
export const onStarter = (S) => !S.built && !!S.owned?.find((g) => g.id === S.layout)?.first;
/** What a mat adds under your keyboard, with your keycaps on it. The one you started with adds nothing. */
export const underYours = (S, id) => (S.owned?.find((g) => g.id === id)?.first ? 0 : matFlex(id, facts(wornSet(S))));
/** What the switches add that your keyboard came with. */
const cameFlex = (S) => (onStarter(S) ? 0 : switchFlex(cameWith(S)));
/** What is in the keyboard: your own bag, `S.switch`, or else what it came with. Of somebody else's, `S.switch` is always what is in it. */
export const inside = (S) => (S.built ? S.switch : S.switch && goesIn(S.layout, S.switch) ? S.switch : cameWith(S)) ?? null;

/** What your name is worth: everybody who has dealt with you says a word for you. */
export const vouches = (S) => ({ people: S.known?.length ?? 0, trades: S.mm?.trades ?? 0 });
export const vouchFlex = (S) => { const { people, trades } = vouches(S); return DESK.person * people + DESK.trade * trades; };

/** The keyboard, the switches in it, what it lies on, and what people say of whoever built it. `S` can be somebody else's, too. Switches count for more in the recording studio. */
export function deskFlex(S) {
  const built = S.built?.id ?? (isBoard(S.layout) ? S.layout : null), board = built && !onStarter(S) ? boardFlex(built) : 0, bag = inside(S), switches = (bag && !S.built && bag !== S.switch ? cameFlex(S) : switchFlex(bag)) * loudAt(S), mat = isMat(S.mat) ? underYours(S, S.mat) : 0, word = vouchFlex(S);
  return { board, switches, mat, word, flex: board + switches + mat + word };
}

// --- owning -----------------------------------------------------------------------------

export const ownsGear = (S, id) => S.owned.some((g) => g.id === id);
export const ownedMats = (S) => S.owned.filter((g) => isMat(g.id));
export const ownedBoards = (S) => S.owned.filter((g) => isBoard(g.id));
/** Your bags of switches, the best first. */
export const ownedSwitches = (S) => S.owned.filter((g) => isSwitch(g.id)).sort((a, b) => switchFlex(b.id) - switchFlex(a.id));

/** Put the best you have in the keyboard, which may be the ones it came with. */
export function bestSwitches(S) {
  const best = ownedSwitches(S).find((g) => goesIn(S.layout, g.id))?.id ?? null;
  S.switch = switchFlex(best) > cameFlex(S) ? best : null;
}
/** You have moved to another keyboard. The switches you were using come with you, unless they don't fit or it has better ones. */
export function moveSwitches(S) {
  if (!S.switch || !goesIn(S.layout, S.switch) || switchFlex(S.switch) < cameFlex(S)) bestSwitches(S);
}

/** It is yours. The first mat you get goes straight under your keyboard, in place of the one you started with, and switches go in it if they're better than what it came with. */
export function getGear(S, { id, colour, switch: inside, value }) {
  if (ownsGear(S, id)) return;
  S.owned.push({ id, ...(isBoard(id) && { colour, switch: inside }), value });
  if (isBoard(id)) S.layouts.push(id); else if (isMat(id)) { if (!S.mat || !underYours(S, S.mat)) S.mat = id; } else if (!S.switch) bestSwitches(S);
}

/** It is somebody else's now. A mat or the switches you were using make way for the best of the others. */
export function dropGear(S, id) {
  S.owned = S.owned.filter((g) => g.id !== id);
  if (isBoard(id)) S.layouts = S.layouts.filter((l) => l !== id);
  else if (S.switch === id) bestSwitches(S);
  else if (S.mat === id) S.mat = ownedMats(S).sort((a, b) => underYours(S, b.id) - underYours(S, a.id))[0]?.id ?? null;
}

export function useMat(S, id) {
  if (id !== null && !(isMat(id) && ownsGear(S, id))) return false;
  S.mat = id;
  return true;
}

/** Put a bag of yours in the keyboard, or with null the ones it came with. */
export function useSwitch(S, id) {
  if (id === null ? !cameWith(S) : !(ownsGear(S, id) && goesIn(S.layout, id))) return false;
  S.switch = id;
  return true;
}

// --- what is for sale this week --------------------------------------------------------------

/** One of them, as somebody has it: in one of its colours, with switches in it. `fresh` is for one still in its box. */
export function made(d, id, fresh = false) {
  const b = REALS[id], kept = fresh || b?.units <= DESK.few ? 1 : DESK.used;
  return { id, ...(b && { colour: d.pick(b.colours).name, switch: d.pick(b.takes ?? someOf(d)) }), value: Math.max(3, Math.round(priceNew(id) * (fresh ? DESK.used : kept * d.in(0.92, 1.08)))) };
}

/** Can a shop still get one? Not when it was one of a few, and not when the only ones left are used. */
export const stillMade = (b) => !b.units && !(b.year < 1995) && !/used/.test(b.priceAbout ?? '');

/**
 * Set out the week's gear. It has dice of its own, so it changes nothing else that a season deals. Nobody
 * sells you what you have already. With `topre`, one of the keyboards at Deskworks is a Topre one, for somebody
 * with a cap that goes on nothing else.
 */
export function openGear(S, { dark, topre }) {
  const gear = { shop: [], reddit: [], discord: [] };
  const d = dice(hash(`gear/${S.seed}/${S.week}`)), out = new Set([...S.owned, ...S.gear].map((g) => g.id));
  const take = (ids) => { const left = ids.filter((id) => !out.has(id)), id = d.pick(left.length ? left : ids); out.add(id); return id; };
  const boards = Object.keys(REALS), mats = Object.keys(MATS), under = (most) => boards.filter((id) => priceNew(id) <= most), stock = under(DESK.shop).filter((id) => stillMade(REALS[id]));
  const list = (place, ids, more) => ids.map((id, i) => { const own = made(d, id, place === 'shop'); return { id: `${place}${S.week}-${i}`, item: id, ...own, ...more(own) }; });
  const asks = ({ value }, [low, high]) => Math.max(5, Math.round(value * d.in(low, high)));
  gear.shop = list('shop', [take(stock.filter((id) => priceNew(id) <= 140)), take(stock), take(topre ? stock.filter((id) => REALS[id].layout.topre) : stock), ...[0, 1, 2, 3, 4].map((i) => take(i < 3 ? mats.filter((id) => MATS[id].art) : mats))], ({ id }) => ({ price: priceNew(id) }));
  // One that most people can afford, one that they can't, and something to lie it on.
  if (!dark) gear.reddit = list('reddit', [take(under(200)), take(boards), take(mats)], (own) => { const trades = d.odds(0.35) ? d.int(0, MM.newcomer - 1) : d.int(MM.newcomer, 95); return { trades, price: asks(own, trades < MM.newcomer ? MM.cheap : MM.posts) }; });
  gear.discord = list('discord', [take(under(320)), take(mats), take(mats)], (own) => ({ price: asks(own, MM.chat) }));
  return openSwitches(S, gear, { dark });
}

/**
 * And the week's bags of switches: four at Deskworks, the first of them a cheap one, and two in each of the other places. These have
 * dice of their own again, so the keyboards and mats are the same as they'd be without.
 */
export function openSwitches(S, gear, { dark } = {}) {
  const d = dice(hash(`switches/${S.seed}/${S.week}`)), out = new Set([...S.owned, ...S.gear].map((g) => g.id));
  // Deskworks only has the ones that shops really sell. What people have can be anything.
  const stock = (most) => { for (;;) { const list = someOf(d).filter((id) => SWITCHES[id].price && priceNew(id) <= most); if (list.length) return list; } };
  const take = (ids) => { const left = ids.filter((id) => !out.has(id)), id = d.pick(left.length ? left : ids); out.add(id); return id; };
  const put = (place, ids, price) => ids.forEach((id) => { const own = made(d, id, place === 'shop'); gear[place].push({ item: id, ...own, ...price(own) }); });
  const asks = ({ value }, [low, high]) => Math.max(5, Math.round(value * d.in(low, high)));
  put('shop', [take(stock(36)), take(stock(DESK.shop)), take(stock(DESK.shop)), take(stock(DESK.shop))], ({ id }) => ({ price: priceNew(id) }));
  if (!dark) put('reddit', [take(someOf(d)), take(someOf(d))], (own) => { const trades = d.odds(0.35) ? d.int(0, MM.newcomer - 1) : d.int(MM.newcomer, 95); return { trades, price: asks(own, trades < MM.newcomer ? MM.cheap : MM.posts) }; });
  put('discord', [take(someOf(d)), take(someOf(d))], (own) => ({ price: asks(own, MM.chat) }));
  return gear;
}

/** A keyboard, a mat or switches, whichever `is` says, worth about as much as `value`, as somebody in the chat has it. You don't have it, and it isn't one of `not`. */
export function gearWorth(S, d, is, value, not = []) {
  const all = [...Object.keys(REALS), ...Object.keys(MATS), ...Object.keys(SWITCHES).filter(isSwitch)].filter((id) => is(id) && !ownsGear(S, id) && !S.gear.some((g) => g.id === id) && !not.includes(id));
  const near = all.map((id) => ({ id, gap: Math.abs(priceNew(id) * DESK.used - value) })).sort((a, b) => a.gap - b.gap).slice(0, 5);
  return near.length ? made(d, d.pick(near).id) : null;
}
/** Somebody has sent you theirs. */
export const sendGear = (S, own, week) => { S.gear.push({ ...own, week, from: 'swap', price: 0 }); };

const find = (S, id) => Object.entries(S.market.gear ?? {}).flatMap(([place, all]) => all.map((l) => ({ place, l }))).find(({ l }) => l.id === id && !l.sold && !l.gone);

/** Pay for one. It goes in the post, for the Mail Day of `week`. */
export function orderGear(S, id, week) {
  const { place, l } = find(S, id) ?? {};
  if (!l || S.cash < l.price || ownsGear(S, l.item) || S.gear.some((g) => g.id === l.item)) return false;
  S.cash -= l.price;
  l.sold = true;
  S.gear.push({ id: l.item, week, from: place, price: l.price, value: l.value, ...(l.colour && { colour: l.colour, switch: l.switch }), ...(place === 'reddit' && { trades: l.trades }) });
  if (place === 'discord') S.mm.trades++;                    // they always ship, so that is a trade gone well
  return true;
}

/** A parcel is due. False if whoever you paid on r/mechmarket never sent it, which nobody does to you before the convention. */
export function cameThrough(S, g) {
  if (g.from !== 'reddit') return true;
  if (!isShow(S) && isNew(g) && dice(hash(`gear/${S.seed}/${S.week}/${g.id}/ships`)).odds(MM.ghost)) return false;
  S.mm.trades++;
  return true;
}
