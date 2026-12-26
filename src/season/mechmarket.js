// Buying and trading with other collectors, in two places that really exist.
//
// r/mechmarket       a board of posts. Fair prices, but a new seller may never ship, and the
//                    answers to your own post take until next Mail Day
// MechMarket Discord live chat. Prices start high, but you can haggle, everybody ships, and you
//                    can offer something of yours and see what people would swap for it
//
// What you buy or swap for in either place comes next Mail Day. What you swap leaves today. You can post or
// offer a cap, a keyset, a keyboard, a mat or a bag of switches, all by the same rules. In the week
// of the convention everybody sends by express, and it comes the same day (express.js).
//
// The two share a name but are not run by the same people. How they work here follows
// what is known about them; the prices, the odds and everyone who posts are made up.
//
// season.js calls these at the right moments and lends `deal`, its own ways of making,
// giving and taking things, so that nothing here needs to know how a cap is made.

import { rand, between, dice, hash } from './chance.js';
import { marketOf } from './market.js';
import { inTime, isShow } from './express.js';

export const MM = {
  post: 1,               // hours it takes to write a post
  offer: 3,              // and to offer something in the chat and talk to whoever answers. Once a week
  // What you can ask for it, against what it is worth, and how often somebody pays it.
  asks: {
    quick: { name: 'Priced to sell', times: 1.02, odds: 0.85 },   // a little more than Swapmeet pays at any Rep, for the wait and the risk
    fair: { name: 'Fair price', times: 1.08, odds: 0.6 },
    high: { name: 'Hoping', times: 1.35, odds: 0.25 },
  },
  least: 0.75,           // somebody always pays this much of what it is worth,
  top: 1.6,              // and nobody ever pays this much
  fee: 0.03,             // the seller pays for buyer protection, so it comes off what you get
  flair: 0.03,           // each confirmed trade makes your posts this much likelier to work
  most: 5,               // up to this many
  wanted: 0.1,           // hyped colorways sell more easily, and unloved ones less
  search: { grail: 0.1, flagship: 0.2, high: 0.35, solid: 0.45, small: 0.4, entry: 0.6, mass: 0.7 },
  newcomer: 5,           // sellers with fewer trades than this
  ghost: 0.15,           // sometimes never ship. You get your money back, but not the week
  haggle: 0.15,          // what you ask off in the chat
  yes: 0.4,              // how often they agree. If they don't, they sell it to someone else
  perRep: 0.03,          // and how much each point of Rep helps
  posts: [0.96, 1.15],   // what sellers ask, against what a cap is worth
  cheap: [0.84, 0.95],   // newcomers have to ask less to get any answers
  chat: [1.05, 1.3],
  found: [1.08, 1.3],    // and what somebody asks who knows you are looking
  even: [1.06, 0.85],    // evening out a trade: what you add for a better cap, and what you get for a worse one
  toll: 0.15,            // on top of that, nobody swaps unless they come out a little ahead
};

export const SITE = { reddit: 'r/mechmarket', discord: 'MechMarket Discord' };

/** What a season has to remember about all this between weeks. */
export const blank = () => ({ trades: 0, post: null, parcels: [] });

/**
 * Do something with dice of its own, so that reading a page of listings never changes
 * the raffles and drops a season deals.
 */
function luck(S, what, f) {
  const kept = S.rng;
  S.rng = hash(`mechmarket/${S.seed}/${S.week}/${what}`) | 0;
  const out = f();
  S.rng = kept;
  return out;
}

/**
 * The same, for caps that only turn up because of something you did. Their colorways
 * are not crossed off as used, so the raffles can still have them. That means one of
 * them may turn up again.
 */
function aside(S, what, f) {
  const seen = [...S.seen], out = luck(S, what, f);
  S.seen = seen;
  return out;
}

/** What it is called by: a cap and a keyset have a number of their own, and of anything else you have only one. */
export const idOf = (it) => it.uid ?? it.id;
/** Something you own, said as what it is: `{ cap }`, `{ set }`, or `{ gear }` for a keyboard, a mat or switches. Letters and offers have it like this. */
export const as = (it) => (it.sculpt ? { cap: it } : it.uid ? { set: it } : { gear: it });

const clamp = (v) => Math.max(0.05, Math.min(0.95, v));
const lift = (S) => MM.flair * Math.min(MM.most, S.mm.trades);
const MOOD = { Unloved: -1, Soft: -1, Wanted: 1, Hyped: 1, 'Grail colorway': 1 };

/** What a post would bring in, and the chance that it does. */
export const askPrice = (cap, ask) => Math.round(cap.value * MM.asks[ask].times);
export const askTake = (cap, ask) => Math.round(askPrice(cap, ask) * (1 - MM.fee));
// For something cheap, two asks can round to the same price. Then they are the same post, and sell equally often.
const sameAsk = (cap, ask) => Object.keys(MM.asks).find((a) => askPrice(cap, a) === askPrice(cap, ask)) ?? ask;
export const askOdds = (S, cap, ask) => clamp(MM.asks[sameAsk(cap, ask)].odds + lift(S) + MM.wanted * (MOOD[cap.hype] ?? 0));

/**
 * The most that anybody would pay for it this week. Nobody tells you, but people in the price check thread
 * (pricecheck.js) may know. It is drawn so that each of the asks works as often as it says: a price sells when it isn't above this.
 */
export function topOf(S, it) {
  const luck = dice(hash(`mechmarket/${S.seed}/${S.week}/top/${idOf(it)}`)).next(), asks = Object.keys(MM.asks);
  const line = [[MM.least, 1], ...asks.map((ask) => [MM.asks[ask].times, askOdds(S, it, ask)]), [MM.top, 0]];
  const i = line.findIndex(([, odds]) => luck >= odds), [[from, more], [to, less]] = [line[i - 1], line[i]];
  let top = Math.round(it.value * (from + ((to - from) * (more - luck)) / (more - less)));
  // Whole dollars must not change which of the asks would sell.
  for (const ask of asks) if (luck >= askOdds(S, it, ask)) top = Math.min(top, askPrice(it, ask) - 1);
  for (const ask of asks) if (luck < askOdds(S, it, ask)) top = Math.max(top, askPrice(it, ask));
  return Math.max(1, top);
}

export const searchOdds = (S, sculpt) => clamp(MM.search[marketOf(sculpt).tier] + lift(S));
export const haggleOdds = (S) => clamp(MM.yes + MM.perRep * (S.rep - 5));

/** The sculpts worth asking for: those you already have some of, then the rest of this season's. */
export const searchable = (S) => {
  const own = new Map();
  for (const c of S.caps) own.set(c.sculpt, (own.get(c.sculpt) ?? 0) + 1);
  return [...new Set([...[...own.keys()].sort((a, b) => own.get(b) - own.get(a)), ...S.makers])];
};

// --- what is for sale this week ----------------------------------------------------------------

/** Fill both places for the week. When Reddit is dark, people are still talking on the Discord. */
export function open(S, deal, { dark }) {
  const forSale = (cap, low, high, extra) => ({ id: S.nextId++, cap, price: Math.round(cap.value * between(S, low, high)), ...extra });
  const posts = dark ? [] : luck(S, 'posts', () => [deal.cap(), deal.cap(), deal.stray()].map((cap) => {
    const trades = rand(S) < 0.35 ? Math.floor(rand(S) * MM.newcomer) : MM.newcomer + Math.floor(rand(S) * 90);
    return forSale(cap, ...(trades < MM.newcomer ? MM.cheap : MM.posts), { trades });
  }));
  const chat = luck(S, 'chat', () => [deal.cap(), deal.cap(), deal.stray()].map((cap) => forSale(cap, ...MM.chat)));
  Object.assign(S.market, { posts, chat, offers: null });
}

const find = (list, id) => list?.find((l) => l.id === id && !l.sold && !l.gone);
export const isNew = (post) => post.trades < MM.newcomer;

/** Buy from a post. You pay now, with buyer protection, and it comes next mail day, or today in the week of the convention. */
export function order(S, id, deal) {
  const l = find(S.market.posts, id);
  if (!l || S.cash < l.price) return false;
  S.cash -= l.price;
  l.sold = true;
  S.mm.parcels.push({ cap: l.cap, price: l.price, trades: l.trades, week: inTime(S.week + 1) });
  if (isShow(S)) takeParcels(S, deal);
  return true;
}

/** Buy in the chat. People here know each other, so it always comes. */
export function buyNow(S, id, deal) {
  const l = find(S.market.chat, id);
  if (!l || S.cash < l.price) return false;
  S.cash -= l.price;
  l.sold = true;
  S.mm.trades++;
  deal.send(l.cap, 'discord');
  return true;
}

export const haggled = (l) => Math.floor(l.price * (1 - MM.haggle));

/** Ask for a bit off, once. They either agree or stop answering. */
export function haggle(S, id) {
  const l = find(S.market.chat, id) ?? find(S.market.gear?.discord, id) ?? find(S.market.cases?.discord, id);
  if (!l || l.asked) return false;
  l.asked = true;
  if (luck(S, `haggle/${id}`, () => rand(S)) < haggleOdds(S)) l.price = haggled(l);
  else l.gone = true;
  return true;
}

// --- your own post on r/mechmarket -----------------------------------------------------------------

/** One post a week. */
export const canPost = (S) => !S.mm.post && S.hours >= MM.post && S.news?.id !== 'blackout';

/** Offer something for sale. It stays yours, and in use too, until somebody pays. `ask` is one of the asks, or a price in dollars that somebody named in the price check thread. */
export function postSale(S, it, ask) {
  const named = typeof ask === 'number';
  if (!it || !(named ? ask >= 1 : MM.asks[ask])) return false;
  S.hours -= MM.post;
  S.mm.post = { kind: 'sell', uid: idOf(it), ...(named ? { price: ask, take: Math.round(ask * (1 - MM.fee)) } : { ask, price: askPrice(it, ask), take: askTake(it, ask), odds: askOdds(S, it, ask) }), top: topOf(S, it) };
  return true;
}

/** Ask whether anyone will part with a sculpt. */
export function postSearch(S, sculpt) {
  if (!searchable(S).includes(sculpt)) return false;
  S.hours -= MM.post;
  S.mm.post = { kind: 'want', sculpt, odds: searchOdds(S, sculpt) };
  return true;
}

/** If what is in your post goes some other way, the post comes down. `id` is as `idOf` has it. */
export function gone(S, id) {
  if (S.mm?.post?.uid === id) S.mm.post = null;
}

/** Fetch the parcels for the Mail Day of `week` ahead of time, from where they are sorted. The ones that nobody ever sent are paid back, and those are what you get. */
export function fetchParcels(S, week, receive) {
  // Who never sent anything is the same as it would be on that Mail Day.
  const today = S.week;
  S.week = week;
  const never = aside(S, 'mail', () => {
    const lost = [], due = S.mm.parcels.filter((x) => x.week <= week);
    for (const p of due) if (isNew(p) && rand(S) < MM.ghost) { S.cash += p.price; lost.push(p); } else { S.mm.trades++; receive(p.cap); }
    S.mm.parcels = S.mm.parcels.filter((p) => !due.includes(p));
    return lost;
  });
  S.week = today;
  return never;
}

/** Everything that you ordered has come, and nobody let you down. */
export function takeParcels(S, deal) {
  for (const p of S.mm.parcels) { S.mm.trades++; deal.receive(p.cap); }
  S.mm.parcels = [];
}

/** Mail day: what you ordered, and what came of your post. */
export function mail(S, deal) {
  return aside(S, 'mail', () => {
    const letters = [], tell = (kind, it, extra) => letters.push({ id: S.nextId++, kind, cap: null, ...it, ...extra });
    for (const p of S.mm.parcels.filter((x) => x.week <= S.week)) {
      if (!isShow(S) && isNew(p) && rand(S) < MM.ghost) { S.cash += p.price; tell('ghosted', { cap: p.cap }, { refund: p.price }); } else {
        S.mm.trades++;
        deal.receive(p.cap);
        tell('shipped', { cap: p.cap });
      }
    }
    S.mm.parcels = S.mm.parcels.filter((p) => p.week > S.week);

    const post = S.mm.post;
    if (!post || S.news?.id === 'blackout') return letters;        // nobody can read it, so it stays up another week
    S.mm.post = null;
    const worked = post.top ? post.price <= post.top : rand(S) < post.odds;      // a search, or a post from before there was a top
    if (post.kind === 'sell') {
      const mine = deal.mine(post.uid);
      if (!mine) return letters;
      if (worked) {
        S.cash += post.take;
        S.mm.trades++;
        const flipped = deal.flip(mine);
        deal.remove(post.uid);
        tell('sold', as(mine), { price: post.price, take: post.take, flipped });
      } else tell('unsold', as(mine), { price: post.price });
    } else if (worked) {
      const cap = deal.cap(post.sculpt);
      tell('found', { cap }, { price: Math.round(cap.value * between(S, ...MM.found)) });
    } else tell('nothing', null, { sculpt: post.sculpt });
    return letters;
  });
}

/** Take up an answer to your search. The offer is only good for a day, and the cap comes next Mail Day, or today in the week of the convention. */
export function takeFound(S, id, deal) {
  const l = S.mail.deals?.find((x) => x.id === id && x.kind === 'found' && !x.bought);
  if (!l || S.cash < l.price) return false;
  S.cash -= l.price;
  S.mm.trades++;
  l.bought = true;
  deal.send(l.cap, 'found');
  return true;
}

// --- swapping in the chat -----------------------------------------------------------------------------

/** What has to be paid to make a swap even. Above zero you add cash, below zero they do. */
const evenUp = (mine, theirs) => {
  const gap = theirs.value - mine.value + theirs.value * MM.toll;
  return Math.round((gap > 0 ? gap * MM.even[0] : gap * MM.even[1]) / 5) * 5;
};

/** Say what you would let go. Three people answer, and you can take one of them up on it. */
export function offer(S, mine, deal) {
  if (!mine || S.market.offers || S.hours < MM.offer) return false;
  S.hours -= MM.offer;
  aside(S, `offer/${idOf(mine)}`, () => {
    const near = (make) => {
      let best = null;
      for (let i = 0; i < 4; i++) { const c = make(); if (!best || Math.abs(c.value - mine.value) < Math.abs(best.value - mine.value)) best = c; }
      return best;
    };
    // People swap like for like. For a cap you hear of caps from the same size of run: two of them follow this season's
    // makers, and one has something from anywhere. For anything else two have one of the same kind, and one may have something else.
    let list = [];
    if (mine.sculpt) list = [near(() => deal.like(mine)), near(() => deal.like(mine)), near(() => deal.stray(mine))].map((cap) => ({ cap }));
    else for (const cap of [null, null, near(() => deal.cap())]) { const it = deal.similar(mine, list, cap); if (it) list.push(it); }
    S.market.offers = { give: idOf(mine), list: list.map((it) => ({ id: S.nextId++, ...it, extra: evenUp(mine, it.cap ?? it.set ?? it.gear) })) };
  });
  return true;
}

export function swap(S, id, deal) {
  const o = S.market.offers, theirs = o && !o.taken && o.list.find((x) => x.id === id), mine = theirs && deal.mine(o.give);
  if (!mine || S.cash < theirs.extra) return false;
  S.cash -= theirs.extra;
  o.taken = id;
  o.gave = mine;
  S.mm.trades++;
  deal.exchange(o.give, theirs);
  return true;
}
